import { useEffect, useState, type FormEvent } from 'react';
import { postContactInquiry } from '../api/cmsClient';
import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';
import type { RouteMatch } from '../router';

interface HomePageProps {
  onNavigate: (route: RouteMatch) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { cms } = useCms();
  const { companyInfo, services, projects, news, siteSlots } = cms;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    docNumber: string;
    url: string;
    fileName: string;
  } | null>(null);

  useEffect(() => {
    if (!previewDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const officialDocuments = [
    {
      docNumber: 'Số 01/2026/CBNL-TMC · 14/12/2026',
      title: 'Công bố thông tin về năng lực hoạt động thí nghiệm chuyên ngành xây dựng',
      description:
        'Công bố công khai năng lực thử nghiệm hiện trường (Nén tĩnh TCVN 9393:2026, Siêu âm cọc TCVN 9396:2012, PDA TCVN 11321:2016 & ASTM D4945-26, PIT TCVN 9397:2012), danh mục 9 thiết bị kiểm định và 8 thí nghiệm viên.',
      url:
        companyInfo.capabilityDisclosurePdfUrl ||
        '/assets/aistudio/C_ng_b__n_ng_l_c_ho_t___ng_TN_chuy_n_ng_nh_x_y_d_ng_f79f5c69.pdf',
      fileName: 'Cong_bo_nang_luc_hoat_dong_TN_TMC.pdf',
      icon: 'fact_check',
    },
    {
      docNumber: 'Số 265/GCN-BXD · 30/06/2023 · Bộ Xây dựng',
      title: 'Quyết định & Giấy chứng nhận đủ điều kiện hoạt động thí nghiệm (LAS-XD 1381)',
      description:
        'Giấy chứng nhận do Bộ Xây dựng cấp cho mã số LAS-XD 1381 (hiệu lực 05 năm) cùng danh mục đầy đủ 50 phép thử xi măng, bê tông, cốt liệu, thép xây dựng, kiểm định cọc và hóa nước.',
      url:
        companyInfo.lasDecisionPdfUrl ||
        '/assets/aistudio/Quy_t___nh_ph_ng_LAS-XD_d329bdce.pdf',
      fileName: 'Quyet_dinh_GCN_LAS_XD_1381_TMC.pdf',
      icon: 'verified',
    },
  ];

  const competencies = [
    {
      title: 'Đội ngũ kỹ sư & thí nghiệm viên giàu kinh nghiệm',
      description:
        'Gồm Thạc sĩ kỹ thuật địa chất, các kỹ sư ĐCCT – Địa kỹ thuật, kỹ sư cầu đường trên 10 năm kinh nghiệm và đội ngũ thí nghiệm viên, vận hành máy lành nghề.',
      icon: 'engineering',
      image: siteSlots.competencyTeam,
      imageAlt: 'Đội ngũ kỹ sư và thí nghiệm viên TMC tại công trường',
      iconTone: 'bg-primary-container text-on-primary-container',
    },
    {
      title: 'Máy móc & thiết bị kiểm định hiện đại',
      description: companyInfo.fieldEquipmentSummary,
      icon: 'precision_manufacturing',
      image: siteSlots.competencyEquipment,
      imageAlt: 'Thiết bị thử động PDA-8G và siêu âm CHUM của TMC',
      iconTone: 'bg-primary-container text-on-primary-container',
    },
    {
      title: 'Thế mạnh Thí nghiệm nén tĩnh & kiểm định cọc',
      description:
        'Thực hiện chính xác thí nghiệm nén tĩnh cọc (TCVN 9393:12) song song với PDA, siêu âm CHUM và biến dạng nhỏ PIT cho công trình dân dụng, công nghiệp và giao thông.',
      icon: 'verified',
      image: siteSlots.competencyStaticLoad,
      imageAlt: 'Hệ thống thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh của TMC',
      iconTone: 'bg-accent-container text-on-accent-container',
    },
  ];

  const flaggedProjects = projects.filter((p) => p.featuredOnHome);
  const featuredProjects = (flaggedProjects.length > 0 ? flaggedProjects : projects).slice(0, 3);
  const latestNews = news.slice(0, 3);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !service || !trimmedMessage) {
      setFormStatus('error');
      setErrorMsg('Vui lòng điền đầy đủ các thông tin bắt buộc có dấu *.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormStatus('error');
      setErrorMsg('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setFormStatus('error');
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ.');
      return;
    }

    setSubmitting(true);
    setFormStatus('idle');
    setErrorMsg('');
    try {
      await postContactInquiry({
        fullName: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        service,
        location: location.trim(),
        message: trimmedMessage,
        sourcePage: 'Trang chủ',
      });
      setFormStatus('success');
      setFullName('');
      setPhone('');
      setEmail('');
      setService('');
      setLocation('');
      setMessage('');
    } catch (err) {
      setFormStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Không thể gửi yêu cầu. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. Phần mở đầu (Hero) */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={siteSlots.heroBanner}
          alt="Giàn nén tĩnh cọc và đội ngũ kỹ sư TMC tại công trường"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-3xl flex flex-col gap-6">
            <span className="font-mono text-mono-md text-primary-container tracking-wide">
              {companyInfo.heroBadge}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              {companyInfo.heroTitle}
            </h1>

            <p className="font-body text-body-lg text-on-primary/95 max-w-prose text-pretty">
              {companyInfo.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Yêu cầu báo giá</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'about-services', hash: 'services' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface text-primary font-label text-label-lg shadow-sm hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Xem dịch vụ thí nghiệm</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Công bố năng lực & Quyết định chứng nhận (2 PDF pháp lý ngay dưới banner) */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Văn bản pháp lý &amp; Chứng nhận công khai
              </span>
              <h2 className="font-headline text-headline-md text-on-surface text-balance">
                Công bố năng lực &amp; Quyết định phòng {companyInfo.labCode}
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Tra cứu và tải xuống hồ sơ năng lực thí nghiệm chuyên ngành xây dựng của TMC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {officialDocuments.map((doc) => (
              <article
                key={doc.fileName}
                className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col justify-between gap-5 shadow-sm hover:border-secondary transition-colors duration-150"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {doc.icon}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <span className="font-mono text-mono-md text-secondary tabular-nums">
                      {doc.docNumber}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface text-balance">
                      {doc.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      picture_as_pdf
                    </span>
                    <span>Xem tài liệu PDF</span>
                  </button>
                  <a
                    href={doc.url}
                    download={doc.fileName}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface text-primary font-label text-label-sm hover:bg-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      download
                    </span>
                    <span>Tải về máy</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Giới thiệu về TMC */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative">
            <ResilientImage
              src={siteSlots.aboutCompanyPhoto}
              alt="Đội ngũ kỹ sư TMC kiểm tra biểu đồ thí nghiệm cọc tại hiện trường"
              className="w-full h-80 md:h-96 object-cover rounded-lg shadow-md border border-outline-variant"
            />
            <div className="mt-4 md:mt-0 md:absolute md:-bottom-5 md:right-6 bg-primary text-on-primary px-6 py-4 rounded-md shadow-lg">
              <div className="font-mono text-mono-md text-primary-container">{companyInfo.labCert}</div>
              <div className="font-headline text-title-lg text-on-primary">
                {companyInfo.labCode}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Giới thiệu công ty
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Đối tác tin cậy trong kiểm định nền móng &amp; công trình xây dựng
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {companyInfo.aboutIntroParagraph1}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {companyInfo.aboutIntroParagraph2}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about-services' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-primary text-primary bg-surface font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Tìm hiểu thêm</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Năng lực cốt lõi */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Năng lực cốt lõi
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Nền tảng kỹ thuật &amp; thiết bị kiểm định
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Kết hợp chặt chẽ giữa kinh nghiệm nhân sự địa kỹ thuật, hệ thiết bị đo đạc kiểm định chuẩn xác và năng lực công bố đạt chuẩn Bộ Xây dựng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {competencies.map((item) => (
              <article
                key={item.title}
                className="bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <div
                    className={`w-10 h-10 rounded ${item.iconTone} flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dự án tiêu biểu */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Hợp đồng đã thực hiện
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Dự án tiêu biểu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>Xem tất cả dự án</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                onClick={() => onNavigate({ page: 'project-detail', slug: project.slug })}
                className="group bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md hover:border-secondary transition-all duration-150 cursor-pointer"
              >
                <div className="overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <div className="flex items-center gap-1.5 text-secondary font-label text-label-sm">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      location_on
                    </span>
                    <span>{project.location}</span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tin tức & Hoạt động */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Cập nhật mới nhất
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Tin tức &amp; Hoạt động
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'news' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>Xem tất cả tin tức</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {latestNews.map((article) => (
              <a
                key={article.slug}
                href={`/news/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'news-detail', slug: article.slug });
                }}
                className="group bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md hover:border-secondary transition-all duration-150"
              >
                <ResilientImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                    <span className="text-secondary">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-mono-md tabular-nums">{article.date}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {article.summary}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Biểu mẫu tư vấn & báo giá */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-primary text-on-primary rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-lg">
            {/* Thông tin liên hệ bên trái */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-primary-container tracking-wider">
                Tư vấn &amp; Báo giá
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Đăng ký tư vấn thí nghiệm &amp; nhận báo giá
              </h2>
              <p className="font-body text-body-lg text-on-primary/90 text-pretty">
                Gửi thông tin địa điểm công trình và hạng mục thí nghiệm. Đội ngũ kỹ sư TMC sẽ phản hồi nhanh chóng với phương án kỹ thuật và báo giá chi tiết.
              </p>

              <div className="pt-4 flex flex-col gap-4 border-t border-on-primary/20">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-container"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <div className="font-label text-label-sm text-primary-container">
                      Điện thoại / Zalo
                    </div>
                    <div className="font-body text-body-md text-on-primary tabular-nums">
                      {companyInfo.hotline}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-container"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div>
                    <div className="font-label text-label-sm text-primary-container">Email</div>
                    <div className="font-body text-body-md text-on-primary">
                      {companyInfo.email}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-container"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <div className="font-label text-label-sm text-primary-container">
                      Trụ sở chính
                    </div>
                    <div className="font-body text-body-md text-on-primary">
                      {companyInfo.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Biểu mẫu bên phải */}
            <div className="lg:col-span-7 bg-surface text-on-surface rounded-md p-6 md:p-8 shadow-sm">
              {formStatus === 'error' && (
                <div
                  role="alert"
                  className="mb-4 p-3 rounded border border-error bg-accent-container text-on-accent-container font-body text-body-md"
                >
                  {errorMsg}
                </div>
              )}
              {formStatus === 'success' && (
                <div
                  role="status"
                  className="mb-4 p-3 rounded border border-success bg-primary-container text-on-primary-container font-body text-body-md"
                >
                  Đã tiếp nhận yêu cầu và chuyển tới bộ phận quản trị TMC! Kỹ sư phụ trách sẽ liên hệ lại với Quý khách trong thời gian sớm nhất.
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
                    placeholder="tenban@congty.vn"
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
                    <option value="">Chọn dịch vụ...</option>
                    {services.map((opt) => (
                      <option key={opt.id} value={opt.name}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">
                    Địa điểm công trình
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Tỉnh / Thành phố / Khu công nghiệp"
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">Nội dung yêu cầu *</span>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mô tả loại cọc, kích thước, tải trọng thí nghiệm hoặc tiến độ dự kiến..."
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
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
        </div>
      </section>

      {/* Hộp thoại xem tài liệu PDF */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          onClick={() => setPreviewDoc(null)}
          className="fixed inset-0 z-50 bg-on-surface/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-lg border border-outline-variant shadow-xl w-full max-w-5xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="font-mono text-mono-md text-secondary block truncate">
                  {previewDoc.docNumber}
                </span>
                <h3 className="font-title text-title-md text-primary truncate">
                  {previewDoc.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewDoc.url}
                  download={previewDoc.fileName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-secondary whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Tải PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="px-3.5 py-2 rounded border border-outline-variant font-label text-label-sm text-on-surface hover:bg-surface-container-low whitespace-nowrap cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
            <div className="bg-surface-container-low h-[75vh] w-full">
              <iframe
                title={previewDoc.title}
                src={previewDoc.url}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
