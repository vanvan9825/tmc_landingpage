import { useState, type ReactNode } from 'react';
import { COMPANY_INFO } from '../data/site';
import type { RouteMatch } from '../router';

interface LayoutProps {
  currentPage: RouteMatch['page'];
  onNavigate: (route: RouteMatch) => void;
  children: ReactNode;
}

function TmcLogoMark({ inverted = false }: { inverted?: boolean }) {
  const bg = inverted ? '#FFFFFF' : '#174A7E';
  const fg = inverted ? '#174A7E' : '#FFFFFF';
  return (
    <svg
      width={inverted ? 40 : 42}
      height={inverted ? 40 : 42}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="44" height="44" rx="8" fill={bg} />
      <path d="M8 14H24V18H18V32H14V18H8V14Z" fill={fg} />
      <path d="M22 32V14H26.5L31 23L35.5 14H40V32H36V20.5L31 30L26 20.5V32H22Z" fill={fg} />
      <rect x="8" y="34" width="28" height="3.5" rx="1.75" fill="#D7262E" />
    </svg>
  );
}

const NAV_ITEMS: Array<{ label: string; route: RouteMatch; activePages: RouteMatch['page'][] }> = [
  { label: 'Trang chủ', route: { page: 'home' }, activePages: ['home'] },
  {
    label: 'Giới thiệu & Dịch vụ',
    route: { page: 'about-services' },
    activePages: ['about-services'],
  },
  { label: 'Dự án', route: { page: 'projects' }, activePages: ['projects', 'project-detail'] },
  { label: 'Tin tức', route: { page: 'news' }, activePages: ['news', 'news-detail'] },
  { label: 'Liên hệ', route: { page: 'contact' }, activePages: ['contact'] },
];

export function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: RouteMatch) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Thanh điều hướng cố định — giữ đúng cấu trúc 3 vùng */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Vùng 1: Logo thương hiệu */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick({ page: 'home' });
            }}
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded"
          >
            <TmcLogoMark />
            <span className="font-headline text-title-lg text-primary leading-none whitespace-nowrap shrink-0">
              {COMPANY_INFO.shortName}
            </span>
          </a>

          {/* Vùng 2: Menu điều hướng */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const isActive = item.activePages.includes(currentPage);
              return (
                <a
                  key={item.label}
                  href={`/${item.route.page === 'home' ? '' : item.route.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                    isActive
                      ? 'text-primary border-b-2 border-accent'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Vùng 3: Nút CTA chính + Menu di động */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'contact' })}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Liên hệ ngay
            </button>

            <button
              type="button"
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container-low text-primary border border-outline-variant cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Ngăn kéo menu trên di động */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-outline-variant px-4 py-4">
            <nav className="flex flex-col gap-2" aria-label="Điều hướng di động">
              {NAV_ITEMS.map((item) => {
                const isActive = item.activePages.includes(currentPage);
                return (
                  <a
                    key={item.label}
                    href={`/${item.route.page === 'home' ? '' : item.route.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    className={`font-label text-label-lg px-4 py-2.5 rounded whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-primary bg-primary-container'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'contact' })}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg cursor-pointer"
              >
                Liên hệ ngay
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Nội dung trang */}
      <main className="flex-1">{children}</main>

      {/* Chân trang */}
      <footer className="bg-primary text-on-primary pt-14 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-on-primary/15">
            {/* Thông tin công ty */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <TmcLogoMark inverted />
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg text-on-primary leading-none">
                    {COMPANY_INFO.shortName}
                  </span>
                  <span className="font-label text-label-sm text-primary-container">
                    {COMPANY_INFO.slogan}
                  </span>
                </div>
              </div>
              <p className="font-body text-body-md text-on-primary/80">
                {COMPANY_INFO.fullName}. Chuyên thí nghiệm nén tĩnh cọc, kiểm tra cọc động PDA, siêu âm cọc khoan nhồi CHUM, PIT và thí nghiệm vật liệu xây dựng {COMPANY_INFO.labCode}.
              </p>
              <p className="font-mono text-mono-md text-primary-container">
                MST: {COMPANY_INFO.taxCode}
              </p>
            </div>

            {/* Liên kết nhanh */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-primary">Liên kết nhanh</h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-on-primary/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={`/${item.route.page === 'home' ? '' : item.route.page}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.route);
                      }}
                      className="hover:text-on-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dịch vụ chính */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-primary">Dịch vụ thí nghiệm</h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-on-primary/80">
                {[
                  'Thí nghiệm nén tĩnh cọc',
                  'Kiểm tra cọc động (PDA)',
                  'Siêu âm cọc khoan nhồi (CHUM)',
                  'Thí nghiệm biến dạng nhỏ (PIT)',
                  'Thí nghiệm VLXD LAS-XD 1381',
                ].map((serviceName) => (
                  <li key={serviceName}>
                    <a
                      href="/about-services#services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick({ page: 'about-services', hash: 'services' });
                      }}
                      className="hover:text-on-primary transition-colors"
                    >
                      {serviceName}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Thông tin trụ sở */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-primary">Trụ sở &amp; Liên hệ</h3>
              <p className="font-body text-body-md text-on-primary/80">{COMPANY_INFO.address}</p>
              <p className="font-body text-body-md text-on-primary/80 tabular-nums">
                Điện thoại: {COMPANY_INFO.hotline}
              </p>
              <p className="font-body text-body-md text-on-primary/80">
                Email: {COMPANY_INFO.email}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={COMPANY_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Liên hệ Zalo TMC"
                  className="px-3 py-1 rounded bg-on-primary/10 hover:bg-on-primary/20 font-label text-label-sm text-on-primary transition-colors whitespace-nowrap"
                >
                  Zalo
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'contact' })}
                  aria-label="Gửi yêu cầu báo giá"
                  className="px-3 py-1 rounded bg-on-primary/10 hover:bg-on-primary/20 font-label text-label-sm text-on-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Báo giá
                </button>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chỉ đường đến trụ sở TMC"
                  className="px-3 py-1 rounded bg-on-primary/10 hover:bg-on-primary/20 font-label text-label-sm text-on-primary transition-colors whitespace-nowrap"
                >
                  Chỉ đường
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-md text-on-primary/75">
            <span>© 2026 {COMPANY_INFO.fullName}.</span>
            <span className="font-mono text-mono-md">{COMPANY_INFO.labCode} · 265/GCN-BXD</span>
          </div>
        </div>
      </footer>

      {/* Nút liên hệ nhanh Zalo */}
      <a
        href={COMPANY_INFO.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin với TMC qua Zalo"
        title="Nhắn tin với TMC qua Zalo"
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-zalo-blue text-on-zalo-blue shadow-lg hover:scale-105 transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zalo-blue"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M16 3C8.82 3 3 8.15 3 14.5C3 18.08 4.86 21.28 7.77 23.38L6.5 28.5L11.86 25.72C13.18 26.06 14.57 26.25 16 26.25C23.18 26.25 29 21.1 29 14.75C29 8.4 23.18 3 16 3Z"
            fill="#FFFFFF"
          />
          <text
            x="16"
            y="18.5"
            textAnchor="middle"
            fill="#0068FF"
            fontFamily="Plus Jakarta Sans, Arial, sans-serif"
            fontWeight="700"
            fontSize="9.5"
          >
            Zalo
          </text>
        </svg>
      </a>
    </div>
  );
}
