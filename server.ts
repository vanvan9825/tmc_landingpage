import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createDefaultPublicCmsData, DEFAULT_IMAGES } from './server/defaultCms.ts';
import type {
  CompanyInfo,
  ContactInquiry,
  ImageCategory,
  InquiryStatus,
  NewsArticle,
  ProjectItem,
  PublicCmsData,
  ServiceItem,
  SiteImageAsset,
  SiteImageSlots,
} from './src/types/cms.ts';

interface CmsDatabase extends PublicCmsData {
  adminUsername: string;
  adminPasswordHash: string | null;
  inquiries: ContactInquiry[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.resolve(DATA_DIR, 'cms-db.json');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

const DEFAULT_ADMIN_USERNAME = 'Admintmc';
const DEFAULT_ADMIN_PASSWORD_HASH =
  'da3c6269f881233a5d831f3ba12b3a0d:1f3914724f59617f2e3fc2fd47ace28573dbc3144cd51e6e02ce9a3828974ccad6e279237fa42de019e249281e5549f33718de5626708f83a5773d8dcd39b60c';

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_CATEGORIES = new Set<ImageCategory>([
  'Hiện trường',
  'Thiết bị',
  'Dự án',
  'Khác',
]);
const ALLOWED_INQUIRY_STATUSES = new Set<InquiryStatus>(['Mới', 'Đang xử lý', 'Đã phản hồi']);

let writeQueue: Promise<void> = Promise.resolve();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordScrypt(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function createSignedToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifySignedToken(token: string): boolean {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (!timingSafeCompareStrings(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || Date.now() > parsed.exp) return false;
    return true;
  } catch {
    return false;
  }
}

function extractBearerToken(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth || typeof auth !== 'string') return null;
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  return token.length > 0 ? token : null;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token || !verifySignedToken(token)) {
    res.status(401).json({ error: 'Phiên đăng nhập hết hạn hoặc chưa xác thực.' });
    return;
  }
  next();
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 1500) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeText(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function sanitizeStringList(val: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim().slice(0, maxLen) : ''))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

function slugifyVietnamese(input: string): string {
  const normalized = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
  return normalized || `item-${Date.now()}`;
}

function createInitialDb(): CmsDatabase {
  const defaults = createDefaultPublicCmsData();
  return {
    ...defaults,
    adminUsername: DEFAULT_ADMIN_USERNAME,
    adminPasswordHash: DEFAULT_ADMIN_PASSWORD_HASH,
    inquiries: [],
  };
}

function isDeprecatedStaticOrLabUrl(url: string | undefined): boolean {
  return Boolean(
    !url || url.includes('lab_lasxd_1381') || url.includes('hero_pile_testing'),
  );
}

function replaceLabImageUrl(url: string | undefined, fallback: string): string {
  if (isDeprecatedStaticOrLabUrl(url)) {
    return fallback;
  }
  return url as string;
}

function isDefaultAiSiteImage(url: string | undefined): boolean {
  return Boolean(
    !url ||
      url.includes('lab_lasxd_1381') ||
      url.includes('hero_pile_testing') ||
      url.includes('about_team_site') ||
      url.includes('project_bridge_infra') ||
      url.includes('project_industrial_park'),
  );
}

async function ensureStorage(): Promise<CmsDatabase> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
  try {
    const raw = await fsp.readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CmsDatabase> & {
      siteSlots?: Record<string, unknown>;
    };
    const defaults = createInitialDb();
    let needsPersist = false;

    const parsedCompany = { ...defaults.companyInfo, ...(parsed.companyInfo || {}) };
    if (!parsed.companyInfo?.capabilityDisclosurePdfUrl) {
      parsedCompany.capabilityDisclosurePdfUrl = defaults.companyInfo.capabilityDisclosurePdfUrl;
      needsPersist = true;
    }
    if (!parsed.companyInfo?.lasDecisionPdfUrl) {
      parsedCompany.lasDecisionPdfUrl = defaults.companyInfo.lasDecisionPdfUrl;
      needsPersist = true;
    }

    const defaultServiceMap = new Map(defaults.services.map((s) => [s.id, s]));
    const rawServices = Array.isArray(parsed.services) ? parsed.services : defaults.services;
    const services = rawServices.map((svc) => {
      if (isDeprecatedStaticOrLabUrl(svc.image)) {
        needsPersist = true;
        const fallbackSvc = defaultServiceMap.get(svc.id);
        return {
          ...svc,
          image: fallbackSvc?.image ?? DEFAULT_IMAGES.staticCraneFull,
          imageAlt: fallbackSvc?.imageAlt ?? svc.imageAlt,
        };
      }
      return svc;
    });

    const defaultProjectMap = new Map(defaults.projects.map((p) => [p.id, p]));
    const rawProjects = Array.isArray(parsed.projects) ? parsed.projects : defaults.projects;
    const missingStaticProjects = defaults.projects.some(
      (dp) => !rawProjects.some((rp) => rp.id === dp.id),
    );
    const projects: ProjectItem[] = rawProjects.map((prj): ProjectItem => {
      let changed = false;
      const defPrj = defaultProjectMap.get(prj.id);
      const isStaticCategory = prj.category === 'Thí nghiệm nén tĩnh cọc';
      let image = prj.image;
      let imageAlt = prj.imageAlt;
      let galleryImages = Array.isArray(prj.galleryImages) ? prj.galleryImages : [];

      if (isDeprecatedStaticOrLabUrl(image) || (missingStaticProjects && isStaticCategory && defPrj && isDefaultAiSiteImage(image))) {
        image = defPrj?.image ?? DEFAULT_IMAGES.staticCraneFull;
        if (defPrj?.imageAlt) imageAlt = defPrj.imageAlt;
        changed = true;
      }

      if (
        missingStaticProjects &&
        isStaticCategory &&
        defPrj &&
        galleryImages.every((g) => isDefaultAiSiteImage(g.src))
      ) {
        galleryImages = defPrj.galleryImages;
        changed = true;
      } else {
        galleryImages = galleryImages.map((g, idx) => {
          if (isDeprecatedStaticOrLabUrl(g.src)) {
            changed = true;
            return {
              ...g,
              src: defPrj?.galleryImages[idx]?.src ?? DEFAULT_IMAGES.staticDualJacks,
            };
          }
          return g;
        });
      }

      if (
        missingStaticProjects &&
        prj.id === 'prj-1' &&
        defPrj &&
        prj.relatedSlugs.includes('truong-quay-s1-dai-truyen-hinh-viet-nam')
      ) {
        changed = true;
      }

      if (changed) needsPersist = true;
      return {
        ...prj,
        image,
        imageAlt,
        galleryImages,
        relatedSlugs:
          missingStaticProjects && prj.id === 'prj-1' && defPrj
            ? defPrj.relatedSlugs
            : prj.relatedSlugs,
        featuredOnHome:
          missingStaticProjects && prj.id === 'prj-4' ? false : prj.featuredOnHome,
      };
    });

    for (const defPrj of defaults.projects) {
      if (!projects.some((p) => p.id === defPrj.id)) {
        projects.push(defPrj);
        needsPersist = true;
      }
    }

    const defaultNewsMap = new Map(defaults.news.map((n) => [n.id, n]));
    const rawNews = Array.isArray(parsed.news) ? parsed.news : defaults.news;
    const news = rawNews.map((art) => {
      let changed = false;
      const defArt = defaultNewsMap.get(art.id);
      let image = art.image;
      let imageAlt = art.imageAlt;
      if (
        isDeprecatedStaticOrLabUrl(image) ||
        (missingStaticProjects && defArt && image !== defArt.image && isDefaultAiSiteImage(image))
      ) {
        image = defArt?.image ?? DEFAULT_IMAGES.staticCraneFull;
        if (defArt?.imageAlt) imageAlt = defArt.imageAlt;
        changed = true;
      }
      let supportingImages = Array.isArray(art.supportingImages) ? art.supportingImages : [];
      if (
        missingStaticProjects &&
        defArt &&
        supportingImages.some((g) => isDeprecatedStaticOrLabUrl(g.src))
      ) {
        supportingImages = defArt.supportingImages;
        changed = true;
      } else {
        supportingImages = supportingImages.map((g, idx) => {
          if (isDeprecatedStaticOrLabUrl(g.src)) {
            changed = true;
            return {
              ...g,
              src: defArt?.supportingImages[idx]?.src ?? DEFAULT_IMAGES.staticEngineerLog,
            };
          }
          return g;
        });
      }
      if (changed) needsPersist = true;
      return { ...art, image, imageAlt, supportingImages };
    });

    const defaultMediaMap = new Map(defaults.mediaLibrary.map((m) => [m.id, m]));
    const rawMedia = Array.isArray(parsed.mediaLibrary)
      ? parsed.mediaLibrary
      : defaults.mediaLibrary;
    const mediaLibrary = rawMedia
      .filter((m) => {
        const isLab =
          m.url?.includes('lab_lasxd_1381') || (m.category as string) === 'Phòng thí nghiệm';
        if (isLab) needsPersist = true;
        return !isLab;
      })
      .map((m) => {
        const defMedia = defaultMediaMap.get(m.id);
        let next = {
          ...m,
          category: ALLOWED_IMAGE_CATEGORIES.has(m.category) ? m.category : ('Hiện trường' as const),
        };
        if (isDeprecatedStaticOrLabUrl(next.url) && defMedia) {
          needsPersist = true;
          next = defMedia;
        } else if (missingStaticProjects && defMedia && (m.id === 'img-3' || m.id === 'img-4' || m.id === 'img-6')) {
          needsPersist = true;
          next = defMedia;
        }
        return next;
      });

    for (const defMedia of defaults.mediaLibrary) {
      if (!mediaLibrary.some((m) => m.id === defMedia.id)) {
        mediaLibrary.push(defMedia);
        needsPersist = true;
      }
    }

    const parsedSlots: Record<string, unknown> =
      parsed.siteSlots && typeof parsed.siteSlots === 'object' ? parsed.siteSlots : {};
    if ('competencyLab' in parsedSlots || 'equipmentLabCard' in parsedSlots) {
      needsPersist = true;
    }
    const migrateSlot = (
      rawVal: unknown,
      fallback: string,
      upgradeFromAiOnStaticMigration = false,
    ): string => {
      const str = typeof rawVal === 'string' ? rawVal : undefined;
      if (isDeprecatedStaticOrLabUrl(str)) {
        needsPersist = true;
        return fallback;
      }
      if (missingStaticProjects && upgradeFromAiOnStaticMigration && isDefaultAiSiteImage(str)) {
        needsPersist = true;
        return fallback;
      }
      return str as string;
    };

    const siteSlots: SiteImageSlots = {
      heroBanner: migrateSlot(parsedSlots.heroBanner, defaults.siteSlots.heroBanner, true),
      aboutBanner: migrateSlot(parsedSlots.aboutBanner, defaults.siteSlots.aboutBanner, true),
      aboutCompanyPhoto: migrateSlot(
        parsedSlots.aboutCompanyPhoto,
        defaults.siteSlots.aboutCompanyPhoto,
        true,
      ),
      projectsBanner: migrateSlot(
        parsedSlots.projectsBanner,
        defaults.siteSlots.projectsBanner,
        true,
      ),
      newsBanner: migrateSlot(parsedSlots.newsBanner, defaults.siteSlots.newsBanner),
      contactBanner: migrateSlot(parsedSlots.contactBanner, defaults.siteSlots.contactBanner, true),
      competencyTeam: migrateSlot(
        parsedSlots.competencyTeam,
        defaults.siteSlots.competencyTeam,
        true,
      ),
      competencyEquipment: migrateSlot(
        parsedSlots.competencyEquipment,
        defaults.siteSlots.competencyEquipment,
      ),
      competencyStaticLoad: migrateSlot(
        parsedSlots.competencyStaticLoad,
        defaults.siteSlots.competencyStaticLoad,
        true,
      ),
      equipmentFieldCard: migrateSlot(
        parsedSlots.equipmentFieldCard,
        defaults.siteSlots.equipmentFieldCard,
      ),
    };

    const adminUsername =
      typeof parsed.adminUsername === 'string' && parsed.adminUsername.trim()
        ? parsed.adminUsername.trim()
        : DEFAULT_ADMIN_USERNAME;
    if (adminUsername !== parsed.adminUsername) {
      needsPersist = true;
    }

    const adminPasswordHash =
      typeof parsed.adminPasswordHash === 'string' && parsed.adminPasswordHash.includes(':')
        ? parsed.adminPasswordHash
        : DEFAULT_ADMIN_PASSWORD_HASH;
    if (adminPasswordHash !== parsed.adminPasswordHash) {
      needsPersist = true;
    }

    const legacyTeamNames = new Set(['Vũ Duy Tiến', 'Phạm Đức Minh']);
    const existingTeam = Array.isArray(parsed.companyInfo?.teamMembers)
      ? parsed.companyInfo.teamMembers
      : [];
    const hasLegacyTeam =
      existingTeam.length === 0 ||
      existingTeam.some(
        (m) =>
          legacyTeamNames.has(m?.name) ||
          m?.bio === 'Điều hành hoạt động tư vấn kiểm định xây dựng và quản lý chất lượng dự án TMC.',
      );
    const teamMembers = hasLegacyTeam ? defaults.companyInfo.teamMembers : existingTeam;
    if (hasLegacyTeam) {
      needsPersist = true;
    }

    const db: CmsDatabase = {
      companyInfo: {
        ...parsedCompany,
        teamMembers,
      },
      services,
      projects,
      news,
      mediaLibrary,
      siteSlots,
      adminUsername,
      adminPasswordHash,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };

    if (needsPersist) {
      await persistDbImmediate(db);
    }
    return db;
  } catch {
    const initial = createInitialDb();
    await persistDbImmediate(initial);
    return initial;
  }
}

async function persistDbImmediate(db: CmsDatabase): Promise<void> {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  const tempPath = path.resolve(DATA_DIR, `cms-db.${crypto.randomBytes(6).toString('hex')}.tmp`);
  await fsp.writeFile(tempPath, JSON.stringify(db, null, 2), 'utf8');
  await fsp.rename(tempPath, DB_FILE);
}

function persistDb(db: CmsDatabase): Promise<void> {
  writeQueue = writeQueue
    .catch(() => undefined)
    .then(() => persistDbImmediate(db));
  return writeQueue;
}

function toPublicCmsData(db: CmsDatabase): PublicCmsData {
  return {
    companyInfo: db.companyInfo,
    services: [...db.services].sort((a, b) => a.order - b.order),
    projects: db.projects,
    news: db.news,
    mediaLibrary: db.mediaLibrary,
    siteSlots: db.siteSlots,
  };
}

function detectImageExtension(buffer: Buffer, mimeType: string): '.png' | '.jpg' | '.webp' | '.gif' | null {
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return '.png';
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return '.jpg';
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return '.webp';
  }
  if (buffer.length >= 6) {
    const hdr = buffer.subarray(0, 6).toString('ascii');
    if (hdr === 'GIF87a' || hdr === 'GIF89a') {
      return '.gif';
    }
  }
  void mimeType;
  return null;
}

async function startServer() {
  const db = await ensureStorage();
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '8mb' }));

  // Serve safely uploaded images with strict path confinement
  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const filename = req.params.filename;
    if (!filename || !/^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|gif)$/i.test(filename)) {
      res.status(404).end();
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(403).end();
      return;
    }
    if (!fs.existsSync(resolved)) {
      res.status(404).end();
      return;
    }
    res.sendFile(resolved);
  });

  // Public CMS read
  app.get('/api/cms', (_req: Request, res: Response) => {
    res.json(toPublicCmsData(db));
  });

  // Public Contact Form submission -> stored for Admin
  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const fullName = sanitizeText(body.fullName, 120);
    const phone = sanitizeText(body.phone, 40);
    const email = sanitizeText(body.email, 150);
    const service = sanitizeText(body.service, 160);
    const location = sanitizeText(body.location, 240);
    const message = sanitizeText(body.message, 3000);
    const sourcePage =
      body.sourcePage === 'Trang chủ' || body.sourcePage === 'Trang liên hệ'
        ? body.sourcePage
        : 'Trang liên hệ';

    if (!fullName || !phone || !email || !service || !message) {
      res.status(400).json({ error: 'Vui lòng điền đầy đủ các thông tin bắt buộc.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Địa chỉ email không hợp lệ.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      res.status(400).json({ error: 'Số điện thoại không hợp lệ.' });
      return;
    }

    const now = new Date().toISOString();
    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      fullName,
      phone,
      email,
      service,
      location,
      message,
      sourcePage,
      status: 'Mới',
      adminNote: '',
      createdAt: now,
      updatedAt: now,
    };

    db.inquiries.unshift(inquiry);
    await persistDb(db);
    res.status(201).json({ ok: true, id: inquiry.id });
  });

  // Admin Auth Status
  app.get('/api/admin/auth-status', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    const authenticated = Boolean(token && verifySignedToken(token));
    const expectedUser = db.adminUsername || DEFAULT_ADMIN_USERNAME;
    res.json({
      mode: 'claimed',
      configured: true,
      authenticated,
      username: authenticated ? expectedUser : undefined,
    });
  });

  // Disabled self-setup route (account credentials are pre-configured via username + password)
  app.post('/api/admin/setup', (_req: Request, res: Response) => {
    res.status(410).json({
      error: 'Tài khoản quản trị đã được thiết lập sẵn. Vui lòng đăng nhập bằng tên đăng nhập và mật khẩu.',
    });
  });

  // Admin Login (requires username + password)
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    const now = Date.now();
    const attempt = loginAttempts.get(clientIp);
    if (attempt && now < attempt.resetAt && attempt.count >= 10) {
      res.status(429).json({ error: 'Thử đăng nhập quá nhiều lần. Vui lòng đợi ít phút.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (!username || !password) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.' });
      return;
    }

    const expectedUsername = db.adminUsername || DEFAULT_ADMIN_USERNAME;
    const usernameMatches = timingSafeCompareStrings(username, expectedUsername);
    const passwordMatches = db.adminPasswordHash
      ? verifyPasswordScrypt(password, db.adminPasswordHash)
      : false;

    if (!usernameMatches || !passwordMatches) {
      const nextCount = attempt && now < attempt.resetAt ? attempt.count + 1 : 1;
      loginAttempts.set(clientIp, { count: nextCount, resetAt: now + 5 * 60 * 1000 });
      res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không chính xác.' });
      return;
    }

    loginAttempts.delete(clientIp);
    const token = createSignedToken();
    res.json({ token, mode: 'claimed', username: expectedUsername });
  });

  // Change password (protected by requireAdmin)
  app.post('/api/admin/change-password', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword.trim() : '';
    const newPassword = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';

    if (!db.adminPasswordHash || !verifyPasswordScrypt(currentPassword, db.adminPasswordHash)) {
      res.status(401).json({ error: 'Mật khẩu hiện tại không đúng.' });
      return;
    }
    if (newPassword.length < 6 || newPassword.length > 128) {
      res.status(400).json({ error: 'Mật khẩu mới phải từ 6 đến 128 ký tự.' });
      return;
    }
    db.adminPasswordHash = hashPasswordScrypt(newPassword);
    await persistDb(db);
    res.json({ ok: true });
  });

  // === ADMIN: CONTACT INQUIRIES ===
  app.get('/api/admin/inquiries', requireAdmin, (_req: Request, res: Response) => {
    res.json({ inquiries: db.inquiries });
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const item = db.inquiries.find((i) => i.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu liên hệ.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    if (typeof body.status === 'string' && ALLOWED_INQUIRY_STATUSES.has(body.status as InquiryStatus)) {
      item.status = body.status as InquiryStatus;
    }
    if (typeof body.adminNote === 'string') {
      item.adminNote = sanitizeText(body.adminNote, 2000);
    }
    item.updatedAt = new Date().toISOString();
    await persistDb(db);
    res.json({ inquiry: item });
  });

  app.delete('/api/admin/inquiries/:id', requireAdmin, async (req: Request, res: Response) => {
    const idx = db.inquiries.findIndex((i) => i.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu liên hệ.' });
      return;
    }
    db.inquiries.splice(idx, 1);
    await persistDb(db);
    res.json({ ok: true });
  });

  // === ADMIN: COMPANY INFO (Update + Team Members CRUD) ===
  app.put('/api/admin/company', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Partial<CompanyInfo>;
    const current = db.companyInfo;

    const nextTeam = Array.isArray(body.teamMembers)
      ? body.teamMembers
          .slice(0, 30)
          .map((m, i) => ({
            id: sanitizeText(m?.id, 60) || `tm-${Date.now()}-${i}`,
            name: sanitizeText(m?.name, 120),
            initials: sanitizeText(m?.initials, 4) || 'TM',
            role: sanitizeText(m?.role, 160),
            bio: sanitizeText(m?.bio, 400),
            accent: Boolean(m?.accent),
          }))
          .filter((m) => m.name.length > 0)
      : current.teamMembers;

    const nextZalo = sanitizeText(body.zaloUrl, 300, current.zaloUrl);
    const nextMaps = sanitizeText(body.mapsUrl, 500, current.mapsUrl);
    const nextPdf = sanitizeText(body.profilePdfUrl, 500, current.profilePdfUrl);
    const nextCapPdf = sanitizeText(
      body.capabilityDisclosurePdfUrl,
      500,
      current.capabilityDisclosurePdfUrl,
    );
    const nextLasPdf = sanitizeText(body.lasDecisionPdfUrl, 500, current.lasDecisionPdfUrl);

    db.companyInfo = {
      shortName: sanitizeText(body.shortName, 40, current.shortName) || current.shortName,
      fullName: sanitizeText(body.fullName, 200, current.fullName) || current.fullName,
      englishName: sanitizeText(body.englishName, 200, current.englishName),
      slogan: sanitizeText(body.slogan, 160, current.slogan),
      taxCode: sanitizeText(body.taxCode, 40, current.taxCode),
      foundedDate: sanitizeText(body.foundedDate, 40, current.foundedDate),
      legalRepresentative: sanitizeText(
        body.legalRepresentative,
        160,
        current.legalRepresentative,
      ),
      labCode: sanitizeText(body.labCode, 60, current.labCode),
      labName: sanitizeText(body.labName, 200, current.labName),
      labCert: sanitizeText(body.labCert, 200, current.labCert),
      address: sanitizeText(body.address, 300, current.address),
      labAddress: sanitizeText(body.labAddress, 300, current.labAddress),
      bankAccount: sanitizeText(body.bankAccount, 240, current.bankAccount),
      hotline: sanitizeText(body.hotline, 60, current.hotline),
      zaloUrl: isSafeUrl(nextZalo) ? nextZalo : current.zaloUrl,
      email: sanitizeText(body.email, 150, current.email),
      workingHours: sanitizeText(body.workingHours, 160, current.workingHours),
      mapsUrl: isSafeUrl(nextMaps) ? nextMaps : current.mapsUrl,
      coordinatesLabel: sanitizeText(body.coordinatesLabel, 300, current.coordinatesLabel),
      profilePdfUrl: isSafeUrl(nextPdf) ? nextPdf : current.profilePdfUrl,
      capabilityDisclosurePdfUrl: isSafeUrl(nextCapPdf)
        ? nextCapPdf
        : current.capabilityDisclosurePdfUrl,
      lasDecisionPdfUrl: isSafeUrl(nextLasPdf) ? nextLasPdf : current.lasDecisionPdfUrl,
      heroBadge: sanitizeText(body.heroBadge, 240, current.heroBadge),
      heroTitle: sanitizeText(body.heroTitle, 240, current.heroTitle),
      heroSubtitle: sanitizeText(body.heroSubtitle, 600, current.heroSubtitle),
      aboutIntroParagraph1: sanitizeText(
        body.aboutIntroParagraph1,
        1200,
        current.aboutIntroParagraph1,
      ),
      aboutIntroParagraph2: sanitizeText(
        body.aboutIntroParagraph2,
        1200,
        current.aboutIntroParagraph2,
      ),
      visionText: sanitizeText(body.visionText, 600, current.visionText),
      missionText: sanitizeText(body.missionText, 600, current.missionText),
      coreValuesText: sanitizeText(body.coreValuesText, 600, current.coreValuesText),
      teamMembers: nextTeam,
      fieldEquipmentSummary: sanitizeText(
        body.fieldEquipmentSummary,
        800,
        current.fieldEquipmentSummary,
      ),
      labEquipmentSummary: sanitizeText(
        body.labEquipmentSummary,
        800,
        current.labEquipmentSummary,
      ),
      lasTestsSummary: sanitizeText(body.lasTestsSummary, 1000, current.lasTestsSummary),
    };

    await persistDb(db);
    res.json({ companyInfo: db.companyInfo });
  });

  // === ADMIN: SERVICES CRUD ===
  app.post('/api/admin/services', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 160);
    const shortDesc = sanitizeText(body.shortDesc, 800);
    const image = sanitizeText(body.image, 500) || db.siteSlots.heroBanner;
    if (!name || !shortDesc) {
      res.status(400).json({ error: 'Tên dịch vụ và mô tả không được để trống.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh không hợp lệ.' });
      return;
    }

    const nextOrder =
      typeof body.order === 'number' && Number.isFinite(body.order)
        ? body.order
        : db.services.length + 1;

    const service: ServiceItem = {
      id: `svc-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      code:
        sanitizeText(body.code, 10) ||
        String(db.services.length + 1).padStart(2, '0'),
      name,
      standardRef: sanitizeText(body.standardRef, 120) || 'LAS-XD 1381',
      featured: Boolean(body.featured),
      image,
      imageAlt: sanitizeText(body.imageAlt, 200) || name,
      shortDesc,
      highlights: sanitizeStringList(body.highlights, 12, 240),
      order: nextOrder,
    };

    db.services.push(service);
    await persistDb(db);
    res.status(201).json({ service });
  });

  app.put('/api/admin/services/:id', requireAdmin, async (req: Request, res: Response) => {
    const existing = db.services.find((s) => s.id === req.params.id);
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy dịch vụ.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 160, existing.name);
    const shortDesc = sanitizeText(body.shortDesc, 800, existing.shortDesc);
    const image = sanitizeText(body.image, 500, existing.image);

    if (!name || !shortDesc) {
      res.status(400).json({ error: 'Tên dịch vụ và mô tả không được để trống.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh không hợp lệ.' });
      return;
    }

    existing.code = sanitizeText(body.code, 10, existing.code);
    existing.name = name;
    existing.standardRef = sanitizeText(body.standardRef, 120, existing.standardRef);
    existing.featured =
      typeof body.featured === 'boolean' ? body.featured : existing.featured;
    existing.image = image;
    existing.imageAlt = sanitizeText(body.imageAlt, 200, existing.imageAlt) || name;
    existing.shortDesc = shortDesc;
    if (Array.isArray(body.highlights)) {
      existing.highlights = sanitizeStringList(body.highlights, 12, 240);
    }
    if (typeof body.order === 'number' && Number.isFinite(body.order)) {
      existing.order = body.order;
    }

    await persistDb(db);
    res.json({ service: existing });
  });

  app.delete('/api/admin/services/:id', requireAdmin, async (req: Request, res: Response) => {
    const idx = db.services.findIndex((s) => s.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy dịch vụ.' });
      return;
    }
    db.services.splice(idx, 1);
    await persistDb(db);
    res.json({ ok: true });
  });

  // === ADMIN: PROJECTS CRUD ===
  app.post('/api/admin/projects', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 220);
    const category = sanitizeText(body.category, 120);
    const location = sanitizeText(body.location, 220);
    const summary = sanitizeText(body.summary, 600);
    const image = sanitizeText(body.image, 500) || db.siteSlots.projectsBanner;

    if (!title || !category || !location || !summary) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ tên, danh mục, địa điểm và tóm tắt dự án.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh dự án không hợp lệ.' });
      return;
    }

    let slug = slugifyVietnamese(sanitizeText(body.slug, 100) || title);
    if (db.projects.some((p) => p.slug === slug)) {
      slug = `${slug}-${crypto.randomBytes(2).toString('hex')}`;
    }

    const galleryImages = Array.isArray(body.galleryImages)
      ? body.galleryImages
          .slice(0, 8)
          .map((g) => ({
            src: sanitizeText((g as Record<string, unknown>)?.src, 500),
            alt: sanitizeText((g as Record<string, unknown>)?.alt, 200) || title,
            caption: sanitizeText((g as Record<string, unknown>)?.caption, 240),
          }))
          .filter((g) => isSafeUrl(g.src))
      : [];

    const project: ProjectItem = {
      id: `prj-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      slug,
      title,
      category,
      serviceOption: sanitizeText(body.serviceOption, 160) || category,
      location,
      image,
      imageAlt: sanitizeText(body.imageAlt, 200) || title,
      galleryImages,
      summary,
      overview: sanitizeText(body.overview, 2500) || summary,
      scopeOfWork: sanitizeStringList(body.scopeOfWork, 15, 400),
      methodsUsed: sanitizeText(body.methodsUsed, 240) || category,
      pileSpec: sanitizeText(body.pileSpec, 240) || 'Theo hồ sơ thiết kế',
      maxTestLoad: sanitizeText(body.maxTestLoad, 200) || 'Theo tiêu chuẩn dự án',
      standardRef: sanitizeText(body.standardRef, 200) || 'LAS-XD 1381',
      relatedSlugs: sanitizeStringList(body.relatedSlugs, 4, 120),
      featuredOnHome: Boolean(body.featuredOnHome),
    };

    db.projects.unshift(project);
    await persistDb(db);
    res.status(201).json({ project });
  });

  app.put('/api/admin/projects/:id', requireAdmin, async (req: Request, res: Response) => {
    const existing = db.projects.find(
      (p) => p.id === req.params.id || p.slug === req.params.id,
    );
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy dự án.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 220, existing.title);
    const category = sanitizeText(body.category, 120, existing.category);
    const location = sanitizeText(body.location, 220, existing.location);
    const summary = sanitizeText(body.summary, 600, existing.summary);
    const image = sanitizeText(body.image, 500, existing.image);

    if (!title || !category || !location || !summary) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ thông tin dự án.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh dự án không hợp lệ.' });
      return;
    }

    existing.title = title;
    existing.category = category;
    existing.serviceOption = sanitizeText(body.serviceOption, 160, existing.serviceOption);
    existing.location = location;
    existing.image = image;
    existing.imageAlt = sanitizeText(body.imageAlt, 200, existing.imageAlt) || title;
    existing.summary = summary;
    existing.overview = sanitizeText(body.overview, 2500, existing.overview);
    existing.methodsUsed = sanitizeText(body.methodsUsed, 240, existing.methodsUsed);
    existing.pileSpec = sanitizeText(body.pileSpec, 240, existing.pileSpec);
    existing.maxTestLoad = sanitizeText(body.maxTestLoad, 200, existing.maxTestLoad);
    existing.standardRef = sanitizeText(body.standardRef, 200, existing.standardRef);
    existing.featuredOnHome =
      typeof body.featuredOnHome === 'boolean'
        ? body.featuredOnHome
        : existing.featuredOnHome;

    if (Array.isArray(body.scopeOfWork)) {
      existing.scopeOfWork = sanitizeStringList(body.scopeOfWork, 15, 400);
    }
    if (Array.isArray(body.galleryImages)) {
      existing.galleryImages = body.galleryImages
        .slice(0, 8)
        .map((g) => ({
          src: sanitizeText((g as Record<string, unknown>)?.src, 500),
          alt: sanitizeText((g as Record<string, unknown>)?.alt, 200) || title,
          caption: sanitizeText((g as Record<string, unknown>)?.caption, 240),
        }))
        .filter((g) => isSafeUrl(g.src));
    }
    if (Array.isArray(body.relatedSlugs)) {
      existing.relatedSlugs = sanitizeStringList(body.relatedSlugs, 4, 120);
    }

    await persistDb(db);
    res.json({ project: existing });
  });

  app.delete('/api/admin/projects/:id', requireAdmin, async (req: Request, res: Response) => {
    const idx = db.projects.findIndex(
      (p) => p.id === req.params.id || p.slug === req.params.id,
    );
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy dự án.' });
      return;
    }
    db.projects.splice(idx, 1);
    await persistDb(db);
    res.json({ ok: true });
  });

  // === ADMIN: NEWS CRUD ===
  app.post('/api/admin/news', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 240);
    const category = sanitizeText(body.category, 100) || 'Hoạt động công ty';
    const summary = sanitizeText(body.summary, 600);
    const image = sanitizeText(body.image, 500) || db.siteSlots.newsBanner;

    if (!title || !summary) {
      res.status(400).json({ error: 'Tiêu đề và tóm tắt bài viết không được để trống.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh bài viết không hợp lệ.' });
      return;
    }

    let slug = slugifyVietnamese(sanitizeText(body.slug, 100) || title);
    if (db.news.some((n) => n.slug === slug)) {
      slug = `${slug}-${crypto.randomBytes(2).toString('hex')}`;
    }

    const isFeatured = Boolean(body.featured);
    if (isFeatured) {
      db.news.forEach((n) => {
        n.featured = false;
      });
    }

    const supportingImages = Array.isArray(body.supportingImages)
      ? body.supportingImages
          .slice(0, 6)
          .map((g) => ({
            src: sanitizeText((g as Record<string, unknown>)?.src, 500),
            alt: sanitizeText((g as Record<string, unknown>)?.alt, 200) || title,
          }))
          .filter((g) => isSafeUrl(g.src))
      : [];

    const article: NewsArticle = {
      id: `news-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      slug,
      title,
      category,
      date: sanitizeText(body.date, 20) || new Date().toISOString().slice(0, 10),
      featured: isFeatured,
      image,
      imageAlt: sanitizeText(body.imageAlt, 200) || title,
      summary,
      paragraphs: sanitizeStringList(body.paragraphs, 20, 2000),
      subheading: sanitizeText(body.subheading, 240),
      secondaryParagraphs: sanitizeStringList(body.secondaryParagraphs, 20, 2000),
      supportingImages,
      relatedSlugs: sanitizeStringList(body.relatedSlugs, 4, 120),
    };

    if (article.paragraphs.length === 0) {
      article.paragraphs = [summary];
    }

    db.news.unshift(article);
    await persistDb(db);
    res.status(201).json({ article });
  });

  app.put('/api/admin/news/:id', requireAdmin, async (req: Request, res: Response) => {
    const existing = db.news.find(
      (n) => n.id === req.params.id || n.slug === req.params.id,
    );
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 240, existing.title);
    const summary = sanitizeText(body.summary, 600, existing.summary);
    const image = sanitizeText(body.image, 500, existing.image);

    if (!title || !summary) {
      res.status(400).json({ error: 'Tiêu đề và tóm tắt bài viết không được để trống.' });
      return;
    }
    if (!isSafeUrl(image)) {
      res.status(400).json({ error: 'Đường dẫn hình ảnh bài viết không hợp lệ.' });
      return;
    }

    if (typeof body.featured === 'boolean') {
      if (body.featured) {
        db.news.forEach((n) => {
          n.featured = false;
        });
      }
      existing.featured = body.featured;
    }

    existing.title = title;
    existing.category = sanitizeText(body.category, 100, existing.category);
    existing.date = sanitizeText(body.date, 20, existing.date);
    existing.image = image;
    existing.imageAlt = sanitizeText(body.imageAlt, 200, existing.imageAlt) || title;
    existing.summary = summary;
    existing.subheading = sanitizeText(body.subheading, 240, existing.subheading);

    if (Array.isArray(body.paragraphs)) {
      const nextParagraphs = sanitizeStringList(body.paragraphs, 20, 2000);
      existing.paragraphs = nextParagraphs.length > 0 ? nextParagraphs : [summary];
    }
    if (Array.isArray(body.secondaryParagraphs)) {
      existing.secondaryParagraphs = sanitizeStringList(body.secondaryParagraphs, 20, 2000);
    }
    if (Array.isArray(body.supportingImages)) {
      existing.supportingImages = body.supportingImages
        .slice(0, 6)
        .map((g) => ({
          src: sanitizeText((g as Record<string, unknown>)?.src, 500),
          alt: sanitizeText((g as Record<string, unknown>)?.alt, 200) || title,
        }))
        .filter((g) => isSafeUrl(g.src));
    }
    if (Array.isArray(body.relatedSlugs)) {
      existing.relatedSlugs = sanitizeStringList(body.relatedSlugs, 4, 120);
    }

    await persistDb(db);
    res.json({ article: existing });
  });

  app.delete('/api/admin/news/:id', requireAdmin, async (req: Request, res: Response) => {
    const idx = db.news.findIndex(
      (n) => n.id === req.params.id || n.slug === req.params.id,
    );
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }
    db.news.splice(idx, 1);
    await persistDb(db);
    res.json({ ok: true });
  });

  // === ADMIN: IMAGES & UPLOAD ===
  app.post('/api/admin/upload', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const rawData = typeof body.base64Data === 'string' ? body.base64Data : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType : '';

    if (!rawData) {
      res.status(400).json({ error: 'Thiếu dữ liệu tệp ảnh.' });
      return;
    }

    const base64Clean = rawData.includes(',') ? rawData.split(',')[1] || '' : rawData;
    const buffer = Buffer.from(base64Clean, 'base64');
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
      res.status(400).json({ error: 'Kích thước ảnh vượt quá giới hạn 5 MB hoặc không hợp lệ.' });
      return;
    }

    const ext = detectImageExtension(buffer, mimeType);
    if (!ext) {
      res.status(400).json({ error: 'Chỉ hỗ trợ tệp ảnh PNG, JPG, WEBP hoặc GIF hợp lệ.' });
      return;
    }

    const safeFileName = `tmc-${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
    const resolvedTarget = path.resolve(UPLOADS_DIR, safeFileName);
    if (!resolvedTarget.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Đường dẫn lưu tệp không hợp lệ.' });
      return;
    }

    await fsp.writeFile(resolvedTarget, buffer);
    res.status(201).json({ url: `/uploads/${safeFileName}` });
  });

  app.post('/api/admin/images', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 180);
    const url = sanitizeText(body.url, 500);
    if (!title || !url || !isSafeUrl(url)) {
      res.status(400).json({ error: 'Tiêu đề và đường dẫn ảnh hợp lệ là bắt buộc.' });
      return;
    }

    const category = ALLOWED_IMAGE_CATEGORIES.has(body.category as ImageCategory)
      ? (body.category as ImageCategory)
      : 'Hiện trường';

    const asset: SiteImageAsset = {
      id: `img-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      title,
      alt: sanitizeText(body.alt, 240) || title,
      caption: sanitizeText(body.caption, 280) || title,
      url,
      category,
      showInGallery: Boolean(body.showInGallery),
      createdAt: new Date().toISOString(),
    };

    db.mediaLibrary.unshift(asset);
    await persistDb(db);
    res.status(201).json({ image: asset });
  });

  app.put('/api/admin/images/:id', requireAdmin, async (req: Request, res: Response) => {
    const existing = db.mediaLibrary.find((img) => img.id === req.params.id);
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy hình ảnh.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const title = sanitizeText(body.title, 180, existing.title);
    const url = sanitizeText(body.url, 500, existing.url);
    if (!title || !isSafeUrl(url)) {
      res.status(400).json({ error: 'Tiêu đề hoặc đường dẫn ảnh không hợp lệ.' });
      return;
    }

    existing.title = title;
    existing.url = url;
    existing.alt = sanitizeText(body.alt, 240, existing.alt) || title;
    existing.caption = sanitizeText(body.caption, 280, existing.caption) || title;
    if (
      typeof body.category === 'string' &&
      ALLOWED_IMAGE_CATEGORIES.has(body.category as ImageCategory)
    ) {
      existing.category = body.category as ImageCategory;
    }
    if (typeof body.showInGallery === 'boolean') {
      existing.showInGallery = body.showInGallery;
    }

    await persistDb(db);
    res.json({ image: existing });
  });

  app.delete('/api/admin/images/:id', requireAdmin, async (req: Request, res: Response) => {
    const idx = db.mediaLibrary.findIndex((img) => img.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy hình ảnh.' });
      return;
    }
    db.mediaLibrary.splice(idx, 1);
    await persistDb(db);
    res.json({ ok: true });
  });

  app.put('/api/admin/site-slots', requireAdmin, async (req: Request, res: Response) => {
    const body = req.body as Partial<SiteImageSlots>;
    const slotKeys: Array<keyof SiteImageSlots> = [
      'heroBanner',
      'aboutBanner',
      'aboutCompanyPhoto',
      'projectsBanner',
      'newsBanner',
      'contactBanner',
      'competencyTeam',
      'competencyEquipment',
      'competencyStaticLoad',
      'equipmentFieldCard',
    ];

    const updatedSlots: SiteImageSlots = { ...db.siteSlots };
    for (const key of slotKeys) {
      const candidate = body[key];
      if (typeof candidate === 'string') {
        const cleaned = candidate.trim();
        if (!isSafeUrl(cleaned)) {
          res.status(400).json({ error: `Đường dẫn ảnh cho vị trí "${key}" không hợp lệ.` });
          return;
        }
        updatedSlots[key] = cleaned;
      }
    }

    db.siteSlots = updatedSlots;
    await persistDb(db);
    res.json({ siteSlots: db.siteSlots });
  });

  // Vite dev middleware or static production build
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`TMC Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start TMC server:', err);
  process.exit(1);
});
