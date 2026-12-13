import { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_INFO, IMAGES } from '../data/site';
import type { RouteMatch } from '../router';

interface AboutServicesPageProps {
  onNavigate: (route: RouteMatch) => void;
  hash?: string;
}

const GALLERY_ITEMS = [
  {
    src: IMAGES.heroPileTesting,
    alt: 'Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh tại công trường',
    caption: 'Thí nghiệm nén tĩnh cọc BTLT D500 (Ptn = 320T) — TCVN 9393:2012',
  },
  {
    src: IMAGES.labLasxd1381,
    alt: 'Phòng thí nghiệm VLXD và kiểm định công trình LAS-XD 1381',
    caption: 'Phòng thí nghiệm LAS-XD 1381 — Máy kéo nén vạn năng KN1000 & thử nghiệm VLXD',
  },
  {
    src: IMAGES.aboutTeamSite,
    alt: 'Kỹ sư địa kỹ thuật TMC kiểm tra số liệu cọc tại công trường',
    caption: 'Đội ngũ kỹ sư ĐCCT – Địa kỹ thuật kiểm soát số liệu hiện trường',
  },
  {
    src: IMAGES.projectBridgeInfra,
    alt: 'Kiểm định nền móng công trình giao thông và cầu đường',
    caption: 'Kiểm định cọc công trình giao thông — Tuyến ĐT 325B đi cầu Ngọc Tháp',
  },
];

function EngineerAvatar({ initials, accent = false }: { initials: string; accent?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-16 h-16 rounded-full shrink-0 flex items-center justify-center font-headline text-title-lg border ${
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
  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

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
    link.href = COMPANY_INFO.profilePdfUrl;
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
          src={IMAGES.labLasxd1381}
          alt="Phòng thí nghiệm LAS-XD 1381 và năng lực kiểm định TMC"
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
              {COMPANY_INFO.fullName} vận hành {COMPANY_INFO.labName} theo Giấy chứng nhận {COMPANY_INFO.labCert}, dẫn đầu với dịch vụ Thí nghiệm nén tĩnh cọc và kiểm tra chất lượng nền móng.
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
              {COMPANY_INFO.fullName}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Công ty TMC được thành lập ngày {COMPANY_INFO.foundedDate} bởi đội ngũ cán bộ có nhiều năm kinh nghiệm trong lĩnh vực địa chất, thí nghiệm xây dựng và thi công nền móng công trình, cùng đội ngũ công nhân kỹ thuật lành nghề và cộng tác viên chuyên môn cao.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Ngành nghề chính của công ty là Kiểm tra và phân tích kỹ thuật trong phòng thí nghiệm và tại hiện trường (mã ngành 7120), hoạt động tư vấn kỹ thuật liên quan (7110) và thi công nền móng công trình (4390). TMC luôn đổi mới, cập nhật công nghệ mới vào mọi hoạt động thi công, kiểm định.
            </p>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-primary">Thông tin pháp lý &amp; liên hệ</h3>
            <dl className="flex flex-col gap-3 font-body text-body-md">
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Tên doanh nghiệp
                </dt>
                <dd className="text-on-surface">{COMPANY_INFO.fullName}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Mã số thuế / ĐKDN
                </dt>
                <dd className="font-mono text-mono-md text-on-surface tabular-nums">
                  {COMPANY_INFO.taxCode} (Cấp ngày {COMPANY_INFO.foundedDate})
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Người đại diện pháp luật
                </dt>
                <dd className="text-on-surface">{COMPANY_INFO.legalRepresentative}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Phòng thí nghiệm
                </dt>
                <dd className="font-mono text-mono-md text-primary">
                  {COMPANY_INFO.labCode} · {COMPANY_INFO.labCert}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">Trụ sở chính</dt>
                <dd className="text-on-surface">{COMPANY_INFO.address}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Địa chỉ phòng LAS-XD 1381
                </dt>
                <dd className="text-on-surface">{COMPANY_INFO.labAddress}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Điện thoại &amp; Email
                </dt>
                <dd className="text-on-surface tabular-nums">
                  {COMPANY_INFO.hotline} · {COMPANY_INFO.email}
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
                Trở thành đơn vị tư vấn kiểm định xây dựng và thí nghiệm nền móng uy tín hàng đầu, được khách hàng tín nhiệm nhờ độ chuẩn xác kỹ thuật và tính khách quan.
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
                Cung cấp những sản phẩm kiểm định và số liệu thí nghiệm chất lượng tốt nhất, đúng tiến độ, góp phần bảo đảm an toàn kết cấu và tối ưu giải pháp nền móng công trình.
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
                Uy tín tạo dựng thành công — Khách quan trong từng phép thử, chuẩn xác trong hiệu chuẩn thiết bị, an toàn tại hiện trường và không ngừng đổi mới công nghệ.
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

          {/* Dịch vụ trọng tâm: Thí nghiệm nén tĩnh cọc */}
          <article className="bg-primary-container/40 rounded-lg border-2 border-primary p-6 md:p-8 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-5">
              <ResilientImage
                src={IMAGES.heroPileTesting}
                alt="Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh"
                className="w-full h-64 md:h-72 object-cover rounded-md shadow-sm"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-2 font-label text-label-sm">
                <span className="text-accent font-semibold">Dịch vụ chủ lực</span>
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
                <span className="font-mono text-mono-md text-primary">TCVN 9393:2012</span>
              </div>
              <h3 className="font-headline text-headline-md text-primary">
                01. Thí nghiệm nén tĩnh cọc
              </h3>
              <p className="font-body text-body-lg text-on-surface">
                Dịch vụ mũi nhọn của TMC giúp xác định trực tiếp sức chịu tải giới hạn và biểu đồ quan hệ tải trọng – độ lún của cọc BTCT, cọc BTLT và cọc khoan nhồi bằng tải trọng tĩnh ép dọc trục.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body text-body-md text-on-surface-variant">
                {[
                  'Hệ kích thủy lực KN800 (800T), KN500, KN350, KN300',
                  'Bộ dầm chính I & hệ đối trọng, cọc neo tiêu chuẩn',
                  '10 đồng hồ đo lún 0÷50mm & đồng hồ áp 0÷60MPa',
                  'Hồ sơ kết quả chuẩn phòng thí nghiệm LAS-XD 1381',
                ].map((bullet) => (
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
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'contact', preselectedService: 'Thí nghiệm nén tĩnh cọc' })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Yêu cầu báo giá nén tĩnh cọc</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* 3 Dịch vụ nòng cốt khác */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                title: '02. Kiểm tra cọc động (PDA)',
                service: 'Kiểm tra cọc động (PDA)' as const,
                image: IMAGES.equipmentPdaChum,
                alt: 'Thí nghiệm cọc bằng phương pháp biến dạng lớn PDA-8G',
                desc: 'Thí nghiệm cọc bằng phương pháp biến dạng lớn với thiết bị PDA-8G màn hình cảm ứng (Mỹ) theo TCVN 11321:2016 & ASTM D4945, đánh giá nhanh sức chịu tải và ứng suất đóng cọc.',
              },
              {
                title: '03. Siêu âm cọc khoan nhồi (CHUM)',
                service: 'Siêu âm cọc khoan nhồi (CHUM)' as const,
                image: IMAGES.aboutTeamSite,
                alt: 'Siêu âm cọc khoan nhồi bằng thiết bị CHUM',
                desc: 'Thí nghiệm cọc khoan nhồi bằng thiết bị siêu âm CHUM (Israel, tầm đo 0÷100m) theo TCVN 9396:2012, phát hiện khuyết tật rỗ bê tông, phân tầng hay co thắt thân cọc.',
              },
              {
                title: '04. Thí nghiệm biến dạng nhỏ (PIT)',
                service: 'Thí nghiệm biến dạng nhỏ (PIT)' as const,
                image: IMAGES.projectBridgeInfra,
                alt: 'Thí nghiệm cọc bằng phương pháp biến dạng nhỏ PIT',
                desc: 'Kiểm tra tính liên tục, chiều dài thực tế và độ toàn vẹn thân cọc đại trà bằng thiết bị PIT (Mỹ) theo tiêu chuẩn TCVN 9397:2012, triển khai nhanh gọn tại hiện trường.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'contact', preselectedService: item.service })}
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
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Nhân sự chủ chốt */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Nguồn nhân lực (15 nhân sự chuyên môn)
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Ban lãnh đạo &amp; Kỹ sư chủ chốt
            </h2>
            <div className="flex flex-col gap-4">
              <div className="bg-surface rounded-md border border-outline-variant p-4 flex items-center gap-4 shadow-sm">
                <EngineerAvatar initials="LT" />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Lê Hùng Trường</h3>
                  <p className="font-label text-label-sm text-secondary">
                    Giám đốc · Người đại diện theo pháp luật
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Điều hành hoạt động tư vấn kiểm định xây dựng và quản lý chất lượng dự án TMC.
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant p-4 flex items-center gap-4 shadow-sm">
                <EngineerAvatar initials="VT" accent />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Vũ Duy Tiến</h3>
                  <p className="font-label text-label-sm text-secondary">
                    Kỹ sư Địa chất công trình – Địa kỹ thuật (Hạng II)
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Chủ trì kỹ thuật khảo sát địa chất công trình &amp; kiểm định nền móng.
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant p-4 flex items-center gap-4 shadow-sm">
                <EngineerAvatar initials="PM" />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Phạm Đức Minh</h3>
                  <p className="font-label text-label-sm text-secondary">
                    Chuyên gia thí nghiệm hiện trường cọc (IBST)
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Phụ trách thí nghiệm kiểm tra độ toàn vẹn và sức chịu tải của cọc.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Máy móc & Thiết bị chủ yếu */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Trang thiết bị hiện đại
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Máy móc &amp; Thiết bị chủ yếu
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
                <ResilientImage
                  src={IMAGES.equipmentPdaChum}
                  alt="Thiết bị kiểm định cọc hiện trường PDA-8G, CHUM, PIT"
                  className="w-full h-40 object-cover"
                />
                <div className="p-4 flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-on-surface">
                    Thiết bị kiểm tra cọc hiện trường
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Kích thủy lực KN800 (800T), KN500, KN350, KN300, KN100; siêu âm CHUM (Israel, 0÷100m); PDA-8G &amp; PIT (Mỹ); máy toàn đạc Thụy Sĩ.
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
                <ResilientImage
                  src={IMAGES.labLasxd1381}
                  alt="Thiết bị phòng thí nghiệm LAS-XD 1381"
                  className="w-full h-40 object-cover"
                />
                <div className="p-4 flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-on-surface">
                    Thiết bị phòng {COMPANY_INFO.labCode}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Máy kéo nén vạn năng KN1000 (0÷1000kN), máy mài mòn Los Angeles, máy đo bọt khí bê tông 7L, tủ sấy 300°C, cân điện tử Nhật Bản &amp; bộ thí nghiệm xi măng – cốt liệu.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-surface rounded-md border border-outline-variant p-4 font-body text-body-md text-on-surface-variant">
              <strong className="text-primary font-semibold">Danh mục 50 phép thử LAS-XD 1381:</strong>{' '}
              Thử nghiệm cơ lý xi măng · Hỗn hợp bê tông &amp; bê tông nặng · Vật liệu cát, đá dăm, cấp phối · Kiểm tra thép xây dựng &amp; mối hàn · Thử nghiệm cọc hiện trường (Nén tĩnh, CHUM, PDA, PIT) · Phân tích hóa nước xây dựng.
            </div>
          </div>
        </div>
      </section>

      {/* 6. Hình ảnh hoạt động công ty */}
      <section id="gallery" className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-10 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Hình ảnh hiện trường &amp; phòng thí nghiệm
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Hoạt động thí nghiệm tiêu biểu
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_ITEMS.map((photo) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => setLightboxItem(photo)}
                className="group relative overflow-hidden rounded-md border border-outline-variant text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <ResilientImage
                  src={photo.src}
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
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="w-full max-h-[70vh] object-cover"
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
