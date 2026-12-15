import { useEffect, useState } from 'react';
import { useCms } from '../../context/CmsContext';
import type { AdminTab, RouteMatch } from '../../router';
import { AdminCompanyTab } from './AdminCompanyTab';
import { AdminImagesTab } from './AdminImagesTab';
import { AdminInquiriesTab } from './AdminInquiriesTab';
import { AdminLogin } from './AdminLogin';
import { AdminNewsTab } from './AdminNewsTab';
import { AdminOverview } from './AdminOverview';
import { AdminProjectsTab } from './AdminProjectsTab';
import { AdminServicesTab } from './AdminServicesTab';

interface AdminPageProps {
  activeTab: AdminTab;
  onNavigate: (route: RouteMatch) => void;
}

const ADMIN_MENU: Array<{ id: AdminTab; label: string; icon: string }> = [
  { id: 'overview', label: 'Tổng quan', icon: 'dashboard' },
  { id: 'inquiries', label: 'Yêu cầu liên hệ', icon: 'mail' },
  { id: 'company', label: 'Thông tin công ty', icon: 'business' },
  { id: 'services', label: 'Dịch vụ', icon: 'engineering' },
  { id: 'projects', label: 'Dự án', icon: 'apartment' },
  { id: 'news', label: 'Tin tức', icon: 'newspaper' },
  { id: 'images', label: 'Hình ảnh website', icon: 'photo_library' },
];

export function AdminPage({ activeTab, onNavigate }: AdminPageProps) {
  const {
    cms,
    adminToken,
    setAdminToken,
    authStatus,
    refreshAuthStatus,
    inquiries,
    refreshInquiries,
    logoutAdmin,
  } = useCms();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const status = await refreshAuthStatus(adminToken);
        if (active && status.authenticated && adminToken) {
          await refreshInquiries(adminToken);
        }
      } catch {
        // Handled by authStatus/login screen
      } finally {
        if (active) setCheckingAuth(false);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, [adminToken, refreshAuthStatus, refreshInquiries]);

  const handleAuthenticated = async (token: string) => {
    setAdminToken(token);
    await refreshAuthStatus(token);
    await refreshInquiries(token);
  };

  if (checkingAuth && !authStatus) {
    return (
      <div className="min-h-screen bg-surface-container-low flex items-center justify-center p-6 font-body text-body-lg text-on-surface-variant">
        Đang kiểm tra trạng thái xác thực quản trị...
      </div>
    );
  }

  if (!adminToken || !authStatus?.authenticated) {
    return (
      <AdminLogin
        onAuthenticated={(token) => void handleAuthenticated(token)}
        onBackHome={() => onNavigate({ page: 'home' })}
      />
    );
  }

  const newInquiriesCount = inquiries.filter((i) => i.status === 'Mới').length;
  const currentMenu = ADMIN_MENU.find((m) => m.id === activeTab) ?? ADMIN_MENU[0];

  const selectTab = (tab: AdminTab) => {
    setSidebarOpen(false);
    onNavigate({ page: 'admin', tab });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview onSelectTab={selectTab} />;
      case 'inquiries':
        return <AdminInquiriesTab />;
      case 'company':
        return <AdminCompanyTab />;
      case 'services':
        return <AdminServicesTab />;
      case 'projects':
        return <AdminProjectsTab />;
      case 'news':
        return <AdminNewsTab />;
      case 'images':
        return <AdminImagesTab />;
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-low text-on-surface font-body flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:w-64 shrink-0 bg-surface border-r border-outline-variant flex-col justify-between">
        <div>
          <div className="h-16 px-5 border-b border-outline-variant flex items-center justify-between gap-2">
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-primary leading-tight truncate">
                {cms.companyInfo.shortName} Admin
              </span>
              <span className="font-mono text-mono-md text-on-surface-variant truncate">
                {authStatus.username || cms.companyInfo.labCode}
              </span>
            </div>
          </div>

          <nav className="p-3 flex flex-col gap-1" aria-label="Menu quản trị">
            {ADMIN_MENU.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-md font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.id === 'inquiries' && newInquiriesCount > 0 && (
                    <span
                      className={`font-mono text-mono-md tabular-nums ${
                        active ? 'text-primary-container' : 'text-accent font-semibold'
                      }`}
                    >
                      {newInquiriesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-outline-variant flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-outline-variant bg-surface hover:bg-surface-container-low font-label text-label-sm text-primary whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              public
            </span>
            <span>Xem website chính</span>
          </button>
          <button
            type="button"
            onClick={logoutAdmin}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-error/40 text-error hover:bg-accent-container font-label text-label-sm whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              logout
            </span>
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-on-surface/50 flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-72 bg-surface h-full border-r border-outline-variant flex flex-col justify-between p-4"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="font-headline text-title-lg text-primary">
                  {cms.companyInfo.shortName} Admin
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 rounded border border-outline-variant cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {ADMIN_MENU.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-md font-label text-label-lg whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.id === 'inquiries' && newInquiriesCount > 0 && (
                        <span className="font-mono text-mono-md tabular-nums">
                          {newInquiriesCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="flex flex-col gap-2 pt-4 border-t border-outline-variant">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="w-full px-3 py-2 rounded border border-outline-variant font-label text-label-sm text-primary cursor-pointer"
              >
                Xem website chính
              </button>
              <button
                type="button"
                onClick={logoutAdmin}
                className="w-full px-3 py-2 rounded border border-error/40 text-error font-label text-label-sm cursor-pointer"
              >
                Đăng xuất
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-surface border-b border-outline-variant px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Mở menu quản trị"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-primary cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
            <div className="flex items-center gap-2 text-body-md truncate">
              <span className="text-on-surface-variant hidden sm:inline">Quản trị TMC</span>
              <span className="text-outline hidden sm:inline">/</span>
              <h1 className="font-title text-title-md text-primary truncate">
                {currentMenu.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline-variant bg-surface hover:bg-surface-container-low font-label text-label-sm text-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
              <span className="hidden sm:inline">Xem trang web</span>
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
