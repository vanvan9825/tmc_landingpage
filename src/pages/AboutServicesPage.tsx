import { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';
import type { RouteMatch } from '../router';
import type { SiteImageAsset } from '../types/cms';

interface AboutServicesPageProps {
  onNavigate: (route: RouteMatch) => void;
  hash?: string;
}

function EngineerAvatar({ initials, accent = false }: { initials: string; accent?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center font-headline text-title-md border ${
        accent
          ? 'bg-accent-container text-on-accent-container border-accent/25'
          : 'bg-primary-container text-on-primary-container border-primary/20'
      }`}
    >
      {initials}
    </div>
  );
}

export function AboutServicesPage({ onNavigate, hash }: AboutServicesPageProps) {
  const { cms } = useCms();
  const { companyInfo, services, mediaLibrary, siteSlots } = cms;

  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<SiteImageAsset | null>(null);

  const featuredServices = services.filter((s) => s.featured);
  const regularServices = services.filter((s) => !s.featured);
  const galleryItems = mediaLibrary.filter((m) => m.showInGallery);

  useEffect(() => {
    if (hash === 'services') {
      const el = document.getElementById('services');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const handleDownloadProfile = () => {
    const link = document.createElement('a');
    link.href = companyInfo.profilePdfUrl;
    link.download = 'Ho_so_nang_luc_TMC.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadedNotice(true);
  };

  return (
    <>
      {/* 1. Banner Giới thiệu & Dịch vụ */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={siteSlots.aboutBanner}
          alt="Năng lực thí nghiệm hiện trường và kiểm định xây dựng TMC"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-mono-md text-primary-container">
              Giới thiệu TMC &amp; Dịch vụ kiểm định
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Năng lực Thí nghiệm Chuẩn xác &amp; Kiểm định Đạt chuẩn
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 max-w-prose text-pretty">
              {companyInfo.fullName} vận hành {companyInfo.labName} theo Giấy chứng nhận {companyInfo.labCert}, dẫn đầu với dịch vụ Thí nghiệm nén tĩnh cọc và kiểm tra chất lượng nền móng.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDownloadProfile}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Tải Hồ sơ năng lực (PDF)</span>
              </button>
              {downloadedNotice && (
                <span role="status" className="font-body text-body-md text-primary-container">
                  Đang tải xuống Hồ sơ năng lực TMC (Ho_so_nang_luc_TMC.pdf).
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Thông tin chung về công ty */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Giới thiệu khái quát
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              {companyInfo.fullName}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {companyInfo.aboutIntroParagraph1}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {companyInfo.aboutIntroParagraph2}
            </p>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-primary">Thông tin pháp lý &amp; liên hệ</h3>
            <dl className="flex flex-col gap-3 font-body text-body-md">
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Tên doanh nghiệp
                </dt>
                <dd className="text-on-surface">{companyInfo.fullName}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Mã số thuế / ĐKDN
                </dt>
                <dd className="font-mono text-mono-md text-on-surface tabular-nums">
                  {companyInfo.taxCode} (Cấp ngày {companyInfo.foundedDate})
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Người đại diện pháp luật
                </dt>
                <dd className="text-on-surface">{companyInfo.legalRepresentative}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Phòng thí nghiệm
                </dt>
                <dd className="font-mono text-mono-md text-primary">
                  {companyInfo.labCode} · {companyInfo.labCert}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">Trụ sở chính</dt>
                <dd className="text-on-surface">{companyInfo.address}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Địa chỉ phòng {companyInfo.labCode}
                </dt>
                <dd className="text-on-surface">{companyInfo.labAddress}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Điện thoại &amp; Email
                </dt>
                <dd className="text-on-surface tabular-nums">
                  {companyInfo.hotline} · {companyInfo.email}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Tầm nhìn, Sứ mệnh & Giá trị cốt lõi */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Định hướng phát triển
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Tầm nhìn, Sứ mệnh &amp; Giá trị cốt lõi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  visibility
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Tầm nhìn</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {companyInfo.visionText}
              </p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  flag
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Sứ mệnh</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {companyInfo.missionText}
              </p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-accent-container text-on-accent-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  shield
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Giá trị cốt lõi</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {companyInfo.coreValuesText}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Dịch vụ Thí nghiệm & Kiểm định tiêu biểu */}
      <section id="services" className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Lĩnh vực chuyên môn
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Dịch vụ Thí nghiệm &amp; Kiểm định Xây dựng
            </h2>
          </div>

          {/* Dịch vụ trọng tâm */}
          {featuredServices.map((svc) => (
            <article
              key={svc.id}
              className="bg-primary-container/40 rounded-lg border-2 border-primary p-6 md:p-8 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm"
            >
              <div className="lg:col-span-5">
                <ResilientImage
                  src={svc.image}
                  alt={svc.imageAlt}
                  className="w-full h-64 md:h-72 object-cover rounded-md shadow-sm"
                />
              </div>
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center gap-2 font-label text-label-sm">
                  <span className="text-accent font-semibold">Dịch vụ chủ lực</span>
                  <span aria-hidden="true" className="text-outline">
                    ·
                  </span>
                  <span className="font-mono text-mono-md text-primary">{svc.standardRef}</span>
                </div>
                <h3 className="font-headline text-headline-md text-primary">
                  {svc.code ? `${svc.code}. ` : ''}
                  {svc.name}
                </h3>
                <p className="font-body text-body-lg text-on-surface">{svc.shortDesc}</p>
                {svc.highlights.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body text-body-md text-on-surface-variant">
                    {svc.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-title-md text-primary shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'contact', preselectedService: svc.name })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Yêu cầu báo giá {svc.name.toLowerCase()}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Các dịch vụ nòng cốt khác */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {regularServices.map((item) => (
              <article
                key={item.id}
                className="bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-mono text-mono-md text-secondary">
                      {item.standardRef}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface">
                      {item.code ? `${item.code}. ` : ''}
                      {item.name}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'contact', preselectedService: item.name })
                    }
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Nhận tư vấn &amp; báo giá</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Nguồn nhân lực & Máy móc thiết bị */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
          {/* Nhân sự chủ chốt */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div>
                <span className="font-label text-label-sm text-secondary tracking-wider">
                  Nguồn nhân lực chuyên môn · Danh mục thí nghiệm viên
                </span>
                <h2 className="font-headline text-headline-md text-on-surface mt-1">
                  Ban lãnh đạo &amp; Kỹ sư chủ chốt
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Đội ngũ {companyInfo.teamMembers.length} cán bộ quản lý &amp; thí nghiệm viên hiện trường chuẩn {companyInfo.labCode}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {companyInfo.teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-surface rounded-md border border-outline-variant p-5 flex items-start gap-4 shadow-sm"
                >
                  <EngineerAvatar initials={member.initials} accent={member.accent} />
                  <div className="min-w-0 flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-on-surface">{member.name}</h3>
                    <p className="font-label text-label-sm text-secondary">{member.role}</p>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Máy móc & Thiết bị chủ yếu */}
          <div className="pt-10 border-t border-outline-variant flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Trang thiết bị hiện đại
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Máy móc &amp; Thiết bị chủ yếu
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
                <ResilientImage
                  src={siteSlots.equipmentFieldCard}
                  alt="Thiết bị kiểm định cọc hiện trường PDA-8G, CHUM, PIT"
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-on-surface">
                    Thiết bị kiểm tra cọc hiện trường
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {companyInfo.fieldEquipmentSummary}
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col justify-between gap-4 shadow-sm">
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded bg-primary-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      fact_check
                    </span>
                  </div>
                  <span className="font-mono text-mono-md text-secondary">
                    {companyInfo.labCert}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    Năng lực chỉ tiêu {companyInfo.labCode}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {companyInfo.labEquipmentSummary}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex flex-wrap gap-3">
                  <a
                    href={companyInfo.capabilityDisclosurePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:text-secondary"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      picture_as_pdf
                    </span>
                    <span>Công bố năng lực</span>
                  </a>
                  <a
                    href={companyInfo.lasDecisionPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:text-secondary"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      verified
                    </span>
                    <span>Quyết định LAS-XD</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-surface rounded-md border border-outline-variant p-4 font-body text-body-md text-on-surface-variant">
              <strong className="text-primary font-semibold">
                Danh mục 50 phép thử {companyInfo.labCode}:
              </strong>{' '}
              {companyInfo.lasTestsSummary}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Hình ảnh hoạt động công ty */}
      <section id="gallery" className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-10 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Hình ảnh hiện trường &amp; dự án tiêu biểu
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Hoạt động thí nghiệm tiêu biểu
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryItems.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxItem(photo)}
                className="group relative overflow-hidden rounded-md border border-outline-variant text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <ResilientImage
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Hộp thoại xem ảnh phóng to */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-on-surface/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-lg max-w-3xl w-full overflow-hidden shadow-xl border border-outline-variant"
          >
            <ResilientImage
              src={lightboxItem.url}
              alt={lightboxItem.alt}
              className="w-full max-h-[75vh] object-contain bg-surface-container-low"
            />
            <div className="p-4 flex items-center justify-between gap-4">
              <p className="font-body text-body-md text-on-surface">{lightboxItem.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="px-4 py-2 rounded border border-outline-variant font-label text-label-sm text-on-surface hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
