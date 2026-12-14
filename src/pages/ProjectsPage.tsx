import { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';
import type { RouteMatch } from '../router';

interface ProjectsPageProps {
  onNavigate: (route: RouteMatch) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const { cms } = useCms();
  const { companyInfo, projects, siteSlots } = cms;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['all', ...unique];
  }, [projects]);

  const effectiveCategory =
    activeCategory === 'all' || categories.includes(activeCategory) ? activeCategory : 'all';

  const filteredProjects =
    effectiveCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === effectiveCategory);

  return (
    <>
      {/* 1. Banner Dự án */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={siteSlots.projectsBanner}
          alt="Các dự án thí nghiệm và kiểm định xây dựng TMC đã thực hiện"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-mono-md text-primary-container">
              Hồ sơ dự án &amp; Hợp đồng tiêu biểu
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Dự án đã thực hiện
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 text-pretty">
              Các dự án thí nghiệm nén tĩnh cọc, kiểm tra cọc động PDA, siêu âm cọc CHUM, PIT và kiểm định chất lượng nền móng tiêu biểu do Công ty TMC triển khai thực hiện.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Giới thiệu năng lực thực tế */}
      <section className="bg-surface py-12 md:py-16 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Kinh nghiệm thực tiễn
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Năng lực thi công thí nghiệm trên đa dạng loại hình công trình
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {companyInfo.fullName} đồng hành cùng các Chủ đầu tư, Ban quản lý dự án và Tổng thầu trên khắp Hà Nội, Phú Thọ, Hòa Bình, Yên Bái, Vĩnh Phúc, Bắc Giang, Bắc Ninh và Hưng Yên — từ trường học, khu đô thị đến nhà máy khu công nghiệp và công trình giao thông.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-secondary">Mũi nhọn</span>
              <span className="font-title text-title-md text-primary">
                Thí nghiệm nén tĩnh cọc
              </span>
            </div>
            <div className="bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-secondary">Chứng nhận</span>
              <span className="font-title text-title-md text-primary">
                Phòng {companyInfo.labCode}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bộ lọc danh mục & Danh sách dự án */}
      <section className="bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          {/* Tab lọc danh mục */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Danh mục dự án">
            {categories.map((category) => {
              const isSelected = effectiveCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {category === 'all' ? 'Tất cả dự án' : category}
                </button>
              );
            })}
          </div>

          {/* Lưới dự án */}
          {filteredProjects.length === 0 ? (
            <div className="bg-surface rounded-md border border-outline-variant p-10 text-center font-body text-body-md text-on-surface-variant">
              Chưa có dự án nào trong danh mục này.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between h-full hover:shadow-md hover:border-secondary transition-all duration-150"
                >
                  <div>
                    <div className="overflow-hidden">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2.5">
                      <div className="font-label text-label-sm text-secondary flex items-center gap-1.5">
                        <span
                          className={
                            project.category === 'Thí nghiệm nén tĩnh cọc'
                              ? 'text-accent font-semibold'
                              : 'text-secondary font-semibold'
                          }
                        >
                          {project.category}
                        </span>
                      </div>
                      <h3 className="font-title text-title-md text-on-surface">{project.title}</h3>
                      <div className="flex items-center gap-1 text-on-surface-variant font-label text-label-sm">
                        <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
                          location_on
                        </span>
                        <span>{project.location}</span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'project-detail', slug: project.slug })}
                      className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <span>Xem chi tiết</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Kêu gọi liên hệ */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-primary text-on-primary rounded-lg p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
            <div className="max-w-2xl flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Cần tư vấn thí nghiệm &amp; kiểm định cho công trình của bạn?
              </h2>
              <p className="font-body text-body-lg text-on-primary/90 text-pretty">
                Liên hệ đội ngũ kỹ sư TMC để nhận phương án kỹ thuật và báo giá nhanh cho dịch vụ Nén tĩnh cọc, PDA, CHUM, PIT hoặc thí nghiệm {companyInfo.labCode}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-150 shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Liên hệ ngay</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
