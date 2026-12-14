import { useState, type FormEvent } from 'react';
import { loginAdmin, setupAdminPassword } from '../../api/cmsClient';
import type { AdminAuthStatus } from '../../types/cms';

interface AdminLoginProps {
  authStatus: AdminAuthStatus | null;
  onAuthenticated: (token: string) => void;
  onBackHome: () => void;
}

export function AdminLogin({
  authStatus,
  onAuthenticated,
  onBackHome,
}: AdminLoginProps) {
  const isUnclaimed = authStatus?.mode === 'unclaimed';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = password.trim();
    if (!trimmed) {
      setError('Vui lòng nhập mật khẩu quản trị.');
      return;
    }

    if (isUnclaimed) {
      if (trimmed.length < 6) {
        setError('Mật khẩu quản trị phải có tối thiểu 6 ký tự.');
        return;
      }
      if (trimmed !== confirmPassword.trim()) {
        setError('Xác nhận mật khẩu chưa khớp.');
        return;
      }
    }

    setSubmitting(true);
    setError('');
    try {
      const res = isUnclaimed
        ? await setupAdminPassword(trimmed)
        : await loginAdmin(trimmed);
      onAuthenticated(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xác thực không thành công.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-surface rounded-lg border border-outline-variant shadow-sm p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-mono-md text-secondary">
            TMC · Hệ thống Quản trị Nội dung
          </span>
          <h1 className="font-headline text-headline-md text-primary">
            {isUnclaimed ? 'Thiết lập mật khẩu Quản trị' : 'Đăng nhập Trang Quản trị'}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {isUnclaimed
              ? 'Đây là lần đầu truy cập. Vui lòng tạo mật khẩu quản trị để bảo vệ quyền chỉnh sửa nội dung và xem danh sách liên hệ khách hàng.'
              : 'Nhập mật khẩu quản trị để quản lý thông tin công ty, dịch vụ, dự án, tin tức, hình ảnh và yêu cầu liên hệ.'}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded border border-error bg-accent-container text-on-accent-container font-body text-body-md"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface">
              {isUnclaimed ? 'Mật khẩu quản trị mới *' : 'Mật khẩu quản trị *'}
            </span>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isUnclaimed ? 'Tối thiểu 6 ký tự' : 'Nhập mật khẩu quản trị'}
              className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
            />
          </label>

          {isUnclaimed && (
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">
                Xác nhận mật khẩu *
              </span>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>
              {submitting
                ? 'Đang xử lý...'
                : isUnclaimed
                  ? 'Lưu mật khẩu & Vào trang Admin'
                  : 'Đăng nhập'}
            </span>
          </button>
        </form>

        <div className="pt-4 border-t border-outline-variant flex justify-between items-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-secondary hover:text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Quay lại website TMC</span>
          </button>
        </div>
      </div>
    </div>
  );
}
