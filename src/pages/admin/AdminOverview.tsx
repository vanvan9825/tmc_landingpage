import { useState, type FormEvent } from 'react';
import { changeAdminPassword } from '../../api/cmsClient';
import { useCms } from '../../context/CmsContext';
import type { AdminTab } from '../../router';

interface AdminOverviewProps {
  onSelectTab: (tab: AdminTab) => void;
}

export function AdminOverview({ onSelectTab }: AdminOverviewProps) {
  const { cms, inquiries, authStatus, adminToken } = useCms();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMessage, setPwMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );
  const [savingPw, setSavingPw] = useState(false);

  const newInquiriesCount = inquiries.filter((i) => i.status === 'Mới').length;
  const recentInquiries = inquiries.slice(0, 5);

  const stats = [
    {
      label: 'Yêu cầu liên hệ mới',
      value: newInquiriesCount,
      sub: `Tổng ${inquiries.length} yêu cầu`,
      tab: 'inquiries' as AdminTab,
      icon: 'mark_email_unread',
      accent: newInquiriesCount > 0,
    },
    {
      label: 'Dịch vụ đang hiển thị',
      value: cms.services.length,
      sub: 'Quản lý CRUD dịch vụ',
      tab: 'services' as AdminTab,
      icon: 'engineering',
      accent: false,
    },
    {
      label: 'Dự án đã đăng',
      value: cms.projects.length,
      sub: 'Quản lý hồ sơ dự án',
      tab: 'projects' as AdminTab,
      icon: 'apartment',
      accent: false,
    },
    {
      label: 'Tin tức & Bài viết',
      value: cms.news.length,
      sub: `${cms.mediaLibrary.length} hình ảnh thư viện`,
      tab: 'news' as AdminTab,
      icon: 'newspaper',
      accent: false,
    },
  ];

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setSavingPw(true);
    setPwMessage(null);
    try {
      await changeAdminPassword(adminToken, currentPassword, newPassword);
      setPwMessage({ type: 'success', text: 'Đã cập nhật mật khẩu quản trị thành công.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể đổi mật khẩu.',
      });
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelectTab(item.tab)}
            className="text-left bg-surface rounded-md border border-outline-variant p-5 flex flex-col gap-3 hover:border-secondary transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                {item.label}
              </span>
              <span
                className={`material-symbols-outlined text-title-lg ${
                  item.accent ? 'text-accent' : 'text-primary'
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
            </div>
            <div className="font-headline text-headline-lg text-on-surface tabular-nums">
              {item.value}
            </div>
            <div className="font-body text-body-md text-secondary">{item.sub}</div>
          </button>
        ))}
      </div>

      {/* Yêu cầu liên hệ gần đây */}
      <div className="bg-surface rounded-md border border-outline-variant overflow-hidden min-w-0">
        <div className="px-6 py-4 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-title text-title-lg text-on-surface">
              Yêu cầu liên hệ mới nhất từ khách hàng
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Mọi biểu mẫu khách hàng điền trên Trang chủ và Trang Liên hệ đều được chuyển về đây.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('inquiries')}
            className="px-4 py-2 rounded border border-primary text-primary font-label text-label-sm hover:bg-primary-container whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem tất cả
          </button>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="p-8 text-center font-body text-body-md text-on-surface-variant">
            Chưa có yêu cầu liên hệ nào từ khách hàng. Khi khách hàng gửi form, thông tin sẽ hiển thị ngay tại đây.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                  <th className="py-3 px-4 whitespace-nowrap">Khách hàng</th>
                  <th className="py-3 px-4 whitespace-nowrap">Số điện thoại</th>
                  <th className="py-3 px-4 whitespace-nowrap">Dịch vụ quan tâm</th>
                  <th className="py-3 px-4 whitespace-nowrap">Nguồn</th>
                  <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-md">
                {recentInquiries.map((inq) => (
                  <tr
                    key={inq.id}
                    onClick={() => onSelectTab('inquiries')}
                    className="hover:bg-surface-container-low/60 cursor-pointer"
                  >
                    <td className="py-3 px-4 font-medium text-on-surface max-w-[180px] truncate">
                      {inq.fullName}
                    </td>
                    <td className="py-3 px-4 tabular-nums text-on-surface whitespace-nowrap">
                      {inq.phone}
                    </td>
                    <td className="py-3 px-4 text-on-surface-variant max-w-[220px] truncate">
                      {inq.service}
                    </td>
                    <td className="py-3 px-4 text-on-surface-variant whitespace-nowrap">
                      {inq.sourcePage}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`font-label text-label-sm ${
                          inq.status === 'Mới'
                            ? 'text-accent'
                            : inq.status === 'Đang xử lý'
                              ? 'text-secondary'
                              : 'text-success'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap">
                      {new Date(inq.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Đổi mật khẩu quản trị (khi dùng chế độ claimed) */}
      {authStatus?.mode === 'claimed' && (
        <div className="bg-surface rounded-md border border-outline-variant p-6 max-w-xl flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-on-surface">
            Bảo mật &amp; Đổi mật khẩu quản trị
          </h2>
          {pwMessage && (
            <div
              role="alert"
              className={`p-3 rounded border font-body text-body-md ${
                pwMessage.type === 'error'
                  ? 'border-error bg-accent-container text-on-accent-container'
                  : 'border-success bg-primary-container text-on-primary-container'
              }`}
            >
              {pwMessage.text}
            </div>
          )}
          <form onSubmit={handlePasswordChange} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Mật khẩu hiện tại
              </span>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Mật khẩu mới
              </span>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
              />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={savingPw}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-secondary cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {savingPw ? 'Đang cập nhật...' : 'Đổi mật khẩu'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
