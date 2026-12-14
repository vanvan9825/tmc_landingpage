import type {
  AdminAuthStatus,
  CompanyInfo,
  ContactInquiry,
  InquiryStatus,
  NewsArticle,
  ProjectItem,
  PublicCmsData,
  ServiceItem,
  SiteImageAsset,
  SiteImageSlots,
} from '../types/cms';

async function parseJson<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Yêu cầu thất bại (mã ${res.status}).`);
  }
  return data;
}

function adminHeaders(token: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchPublicCms(): Promise<PublicCmsData> {
  const res = await fetch('/api/cms', { cache: 'no-store' });
  return parseJson<PublicCmsData>(res);
}

export async function postContactInquiry(payload: {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
  sourcePage: 'Trang chủ' | 'Trang liên hệ';
}): Promise<{ ok: boolean; id: string }> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<{ ok: boolean; id: string }>(res);
}

export async function fetchAdminAuthStatus(token: string | null): Promise<AdminAuthStatus> {
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch('/api/admin/auth-status', { headers, cache: 'no-store' });
  return parseJson<AdminAuthStatus>(res);
}

export async function setupAdminPassword(
  password: string,
): Promise<{ token: string; mode: 'claimed' }> {
  const res = await fetch('/api/admin/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson<{ token: string; mode: 'claimed' }>(res);
}

export async function loginAdmin(
  password: string,
): Promise<{ token: string; mode: 'env' | 'claimed' }> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson<{ token: string; mode: 'env' | 'claimed' }>(res);
}

export async function changeAdminPassword(
  token: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const res = await fetch('/api/admin/change-password', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function fetchAdminInquiries(token: string): Promise<ContactInquiry[]> {
  const res = await fetch('/api/admin/inquiries', {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  const data = await parseJson<{ inquiries: ContactInquiry[] }>(res);
  return data.inquiries;
}

export async function patchAdminInquiry(
  token: string,
  id: string,
  payload: { status?: InquiryStatus; adminNote?: string },
): Promise<ContactInquiry> {
  const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: adminHeaders(token),
    body: JSON.stringify(payload),
  });
  const data = await parseJson<{ inquiry: ContactInquiry }>(res);
  return data.inquiry;
}

export async function deleteAdminInquiry(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function putAdminCompany(
  token: string,
  companyInfo: CompanyInfo,
): Promise<CompanyInfo> {
  const res = await fetch('/api/admin/company', {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(companyInfo),
  });
  const data = await parseJson<{ companyInfo: CompanyInfo }>(res);
  return data.companyInfo;
}

export async function postAdminService(
  token: string,
  service: Omit<ServiceItem, 'id'>,
): Promise<ServiceItem> {
  const res = await fetch('/api/admin/services', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(service),
  });
  const data = await parseJson<{ service: ServiceItem }>(res);
  return data.service;
}

export async function putAdminService(
  token: string,
  id: string,
  service: Partial<ServiceItem>,
): Promise<ServiceItem> {
  const res = await fetch(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(service),
  });
  const data = await parseJson<{ service: ServiceItem }>(res);
  return data.service;
}

export async function deleteAdminService(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function postAdminProject(
  token: string,
  project: Omit<ProjectItem, 'id'>,
): Promise<ProjectItem> {
  const res = await fetch('/api/admin/projects', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(project),
  });
  const data = await parseJson<{ project: ProjectItem }>(res);
  return data.project;
}

export async function putAdminProject(
  token: string,
  id: string,
  project: Partial<ProjectItem>,
): Promise<ProjectItem> {
  const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(project),
  });
  const data = await parseJson<{ project: ProjectItem }>(res);
  return data.project;
}

export async function deleteAdminProject(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function postAdminNews(
  token: string,
  article: Omit<NewsArticle, 'id'>,
): Promise<NewsArticle> {
  const res = await fetch('/api/admin/news', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(article),
  });
  const data = await parseJson<{ article: NewsArticle }>(res);
  return data.article;
}

export async function putAdminNews(
  token: string,
  id: string,
  article: Partial<NewsArticle>,
): Promise<NewsArticle> {
  const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(article),
  });
  const data = await parseJson<{ article: NewsArticle }>(res);
  return data.article;
}

export async function deleteAdminNews(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function uploadAdminImageFile(token: string, file: File): Promise<string> {
  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh từ máy.'));
    reader.readAsDataURL(file);
  });

  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify({
      filename: file.name,
      mimeType: file.type,
      base64Data,
    }),
  });
  const data = await parseJson<{ url: string }>(res);
  return data.url;
}

export async function postAdminImage(
  token: string,
  asset: Omit<SiteImageAsset, 'id' | 'createdAt'>,
): Promise<SiteImageAsset> {
  const res = await fetch('/api/admin/images', {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(asset),
  });
  const data = await parseJson<{ image: SiteImageAsset }>(res);
  return data.image;
}

export async function putAdminImage(
  token: string,
  id: string,
  asset: Partial<SiteImageAsset>,
): Promise<SiteImageAsset> {
  const res = await fetch(`/api/admin/images/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(asset),
  });
  const data = await parseJson<{ image: SiteImageAsset }>(res);
  return data.image;
}

export async function deleteAdminImage(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/images/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await parseJson<{ ok: boolean }>(res);
}

export async function putAdminSiteSlots(
  token: string,
  siteSlots: Partial<SiteImageSlots>,
): Promise<SiteImageSlots> {
  const res = await fetch('/api/admin/site-slots', {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(siteSlots),
  });
  const data = await parseJson<{ siteSlots: SiteImageSlots }>(res);
  return data.siteSlots;
}
