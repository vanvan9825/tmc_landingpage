import { useState, type FormEvent } from 'react';
import { loginAdmin } from '../../api/cmsClient';

interface AdminLoginProps {
  onAuthenticated: (token: string) => void;
  onBackHome: () => void;
}

export function AdminLogin({ onAuthenticated, onBackHome }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();
    if (!trimmedUser || !trimmedPass) {
      setError('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await loginAdmin(trimmedUser, trimmedPass);
      onAuthenticated(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập không thành công.');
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
            Đăng nhập Trang Quản trị
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Đăng nhập bằng tài khoản quản trị viên để cập nhật thông tin công ty, dịch vụ, dự án, tin tức, hình ảnh và quản lý yêu cầu liên hệ.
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
            <span className="font-label text-label-lg text-on-surface">Tên đăng nhập *</span>
            <input
              type="text"
              required
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập tên đăng nhập"
              className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface">Mật khẩu *</span>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                className="w-full pl-4 pr-11 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{submitting ? 'Đang xác thực...' : 'Đăng nhập'}</span>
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
