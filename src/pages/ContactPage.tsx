import { useEffect, useState, type FormEvent } from 'react';
import { postContactInquiry } from '../api/cmsClient';
import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';

interface ContactPageProps {
  preselectedService?: string;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const { cms } = useCms();
  const { companyInfo, services, siteSlots } = cms;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(preselectedService ?? '');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [alertState, setAlertState] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !service || !trimmedMessage) {
      setAlertState({
        type: 'error',
        text: 'Vui lòng điền đầy đủ các trường bắt buộc có dấu *.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setAlertState({
        type: 'error',
        text: 'Vui lòng nhập địa chỉ email hợp lệ.',
      });
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setAlertState({
        type: 'error',
        text: 'Vui lòng nhập số điện thoại hợp lệ.',
      });
      return;
    }

    setSubmitting(true);
    setAlertState(null);
    try {
      await postContactInquiry({
        fullName: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        service,
        location: location.trim(),
        message: trimmedMessage,
        sourcePage: 'Trang liên hệ',
      });
      setAlertState({
        type: 'success',
        text: 'Cảm ơn Quý khách! Yêu cầu của bạn đã được gửi tới hệ thống quản trị TMC. Đội ngũ kỹ sư sẽ liên hệ tư vấn trong thời gian sớm nhất.',
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setService('');
      setLocation('');
      setMessage('');
    } catch (err) {
      setAlertState({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể gửi yêu cầu. Vui lòng thử lại.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. Banner Liên hệ */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={siteSlots.contactBanner}
          alt="Liên hệ đội ngũ kỹ sư kiểm định TMC"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-mono-md text-primary-container">
              Tư vấn &amp; Báo giá
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Liên hệ TMC
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 text-pretty">
              Kết nối với đội ngũ kỹ sư TMC để nhận tư vấn kỹ thuật và báo giá thí nghiệm Nén tĩnh cọc, PDA, CHUM, PIT và thí nghiệm vật liệu tại phòng {companyInfo.labCode} (265/GCN-BXD).
            </p>
          </div>
        </div>
      </section>

      {/* 2. Thông tin trụ sở + Biểu mẫu liên hệ */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Thông tin trụ sở & phòng thí nghiệm */}
          <div className="lg:col-span-5 bg-surface rounded-lg border border-outline-variant p-6 md:p-8 shadow-sm flex flex-col gap-6">
            <div>
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Trụ sở &amp; Phòng thí nghiệm
              </span>
              <h2 className="font-headline text-headline-md text-primary mt-1">
                {companyInfo.fullName}
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">
                    Địa chỉ trụ sở chính
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {companyInfo.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    science
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">
                    Phòng thí nghiệm {companyInfo.labCode}
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {companyInfo.labAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">
                    Điện thoại / Zalo
                  </div>
                  <div className="font-body text-body-md text-on-surface tabular-nums">
                    {companyInfo.hotline}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    mail
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">Email</div>
                  <div className="font-body text-body-md text-on-surface">
                    {companyInfo.email}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    badge
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">Mã số thuế</div>
                  <div className="font-mono text-mono-md text-on-surface tabular-nums">
                    {companyInfo.taxCode}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant">
                    Giờ làm việc
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {companyInfo.workingHours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biểu mẫu gửi yêu cầu */}
          <div className="lg:col-span-7 bg-surface rounded-lg border border-outline-variant p-6 md:p-8 shadow-sm">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">
              Gửi yêu cầu tư vấn &amp; báo giá
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Quý khách vui lòng điền thông tin bên dưới, bộ phận kỹ thuật TMC sẽ phản hồi kèm phương án thí nghiệm và báo giá chi tiết.
            </p>

            {alertState && (
              <div
                role="alert"
                className={`mb-6 p-4 rounded border font-body text-body-md ${
                  alertState.type === 'error'
                    ? 'border-error bg-accent-container text-on-accent-container'
                    : 'border-success bg-primary-container text-on-primary-container'
                }`}
              >
                {alertState.text}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Họ và tên *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nhập họ và tên của bạn"
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Số điện thoại *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Nhập số điện thoại liên hệ"
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Email *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ten@congty.vn"
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">
                  Dịch vụ quan tâm *
                </span>
                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                >
                  <option value="">Chọn dịch vụ thí nghiệm...</option>
                  {services.map((opt) => (
                    <option key={opt.id} value={opt.name}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="md:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Địa điểm công trình</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Tỉnh / Thành phố / Tên dự án"
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="md:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Nội dung yêu cầu *</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mô tả loại cọc, đường kính, tải trọng dự kiến hoặc tiến độ thí nghiệm..."
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 disabled:opacity-60 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{submitting ? 'Đang gửi...' : 'Gửi yêu cầu'}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3. Bản đồ vị trí trụ sở TMC */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Vị trí trụ sở TMC
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {companyInfo.address}
              </p>
            </div>
            <a
              href={companyInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-primary text-primary bg-surface font-label text-label-lg hover:bg-primary-container transition-colors duration-150 self-start whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                directions
              </span>
              <span>Chỉ đường</span>
            </a>
          </div>

          {/* Khung bản đồ lưới kỹ thuật + Thẻ vị trí */}
          <div className="relative w-full h-80 rounded-lg border border-outline-variant bg-surface-container-low overflow-hidden flex items-center justify-center p-4">
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-35"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="tmc-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#C2C6D1"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#tmc-map-grid)" />
              <path
                d="M0 110 L1200 185 M240 0 L310 350 M780 0 L710 350"
                stroke="#2874B8"
                strokeWidth="2"
                strokeOpacity="0.3"
                fill="none"
              />
            </svg>

            <div className="relative bg-surface rounded-md border border-outline-variant shadow-md p-6 flex flex-col items-center text-center gap-2 max-w-sm">
              <div className="w-12 h-12 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  location_on
                </span>
              </div>
              <h3 className="font-title text-title-lg text-primary">Trụ sở chính TMC</h3>
              <p className="font-mono text-mono-md text-on-surface-variant">
                {companyInfo.coordinatesLabel}
              </p>
              <a
                href={companyInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-secondary hover:underline"
              >
                Mở trong Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
