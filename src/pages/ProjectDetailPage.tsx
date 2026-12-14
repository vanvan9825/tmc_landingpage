import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';
import type { RouteMatch } from '../router';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (route: RouteMatch) => void;
}

export function ProjectDetailPage({ slug, onNavigate }: ProjectDetailPageProps) {
  const { cms } = useCms();
  const { companyInfo, projects } = cms;
  const project = projects.find((p) => p.slug === slug) ?? projects[0];

  if (!project) {
    return (
      <div className="bg-surface max-w-4xl mx-auto px-4 md:px-6 py-16 text-center flex flex-col items-center gap-4">
        <p className="font-body text-body-lg text-on-surface-variant">
          Hiện chưa có dự án nào được đăng tải.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'projects' })}
          className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
        >
          Quay lại danh sách dự án
        </button>
      </div>
    );
  }

  const relatedProjects = project.relatedSlugs
    .map((relSlug) => projects.find((p) => p.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-8">
        {/* Quay lại danh sách dự án */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Quay lại danh sách dự án</span>
          </button>
        </div>

        {/* Tiêu đề dự án */}
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
            <span className="text-accent font-semibold">{project.category}</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-secondary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span>{project.location}</span>
            </span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {project.title}
          </h1>
        </header>

        {/* Ảnh chính dự án */}
        <figure>
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-80 md:h-96 object-cover rounded-lg border border-outline-variant shadow-sm"
          />
        </figure>

        {/* Tổng quan, Phạm vi công việc & Thông số kỹ thuật */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <section className="flex flex-col gap-3">
              <h2 className="font-headline text-headline-md text-primary">Tổng quan dự án</h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {project.overview}
              </p>
            </section>

            {project.scopeOfWork.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-md text-primary">
                  Phạm vi công việc TMC thực hiện
                </h2>
                <ul className="flex flex-col gap-3 font-body text-body-md text-on-surface-variant">
                  {project.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Hình ảnh thi công thực tế */}
            {project.galleryImages.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="font-headline text-headline-md text-primary">
                  Hình ảnh thi công thực tế
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.galleryImages.map((photo, idx) => (
                    <figure key={`${photo.src}-${idx}`} className="flex flex-col gap-2">
                      <ResilientImage
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-52 object-cover rounded-md border border-outline-variant"
                      />
                      {photo.caption && (
                        <figcaption className="font-body text-body-md text-on-surface-variant">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Thông số kỹ thuật */}
          <aside className="lg:col-span-5 bg-surface-container-low rounded-lg border border-outline-variant p-6 md:p-8 flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-primary">Thông số kỹ thuật</h2>
            <dl className="flex flex-col gap-3 font-body text-body-md">
              <div className="flex flex-col pb-3 border-b border-outline-variant">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Phương pháp thí nghiệm
                </dt>
                <dd className="text-on-surface">{project.methodsUsed}</dd>
              </div>
              <div className="flex flex-col pb-3 border-b border-outline-variant">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Loại cọc &amp; Kích thước
                </dt>
                <dd className="text-on-surface tabular-nums">{project.pileSpec}</dd>
              </div>
              <div className="flex flex-col pb-3 border-b border-outline-variant">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Tải trọng thí nghiệm lớn nhất
                </dt>
                <dd className="text-on-surface tabular-nums">{project.maxTestLoad}</dd>
              </div>
              <div className="flex flex-col pb-3 border-b border-outline-variant">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Tiêu chuẩn áp dụng
                </dt>
                <dd className="font-mono text-mono-md text-on-surface">{project.standardRef}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Mã phòng thí nghiệm
                </dt>
                <dd className="font-mono text-mono-md text-primary">
                  {companyInfo.labCode} · 265/GCN-BXD
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'contact', preselectedService: project.serviceOption })
              }
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>Yêu cầu thí nghiệm tương tự</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </aside>
        </div>

        {/* Dự án liên quan */}
        {relatedProjects.length > 0 && (
          <section className="pt-10 border-t border-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Dự án liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'project-detail', slug: rel.slug })}
                  className="group text-left bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1.5 hover:border-secondary transition-colors duration-150 cursor-pointer"
                >
                  <span className="font-label text-label-sm text-secondary">{rel.category}</span>
                  <h3 className="font-title text-title-md text-on-surface group-hover:text-primary">
                    {rel.title}
                  </h3>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
