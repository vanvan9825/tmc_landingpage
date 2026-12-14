import { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useCms } from '../context/CmsContext';
import type { RouteMatch } from '../router';

interface NewsPageProps {
  onNavigate: (route: RouteMatch) => void;
}

export function NewsPage({ onNavigate }: NewsPageProps) {
  const { cms } = useCms();
  const { news, siteSlots } = cms;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(news.map((a) => a.category)));
    return ['all', ...unique];
  }, [news]);

  const effectiveCategory =
    activeCategory === 'all' || categories.includes(activeCategory) ? activeCategory : 'all';

  const featuredArticle = news.find((a) => a.featured) ?? news[0];
  const gridCandidates = news.filter((article) => {
    if (effectiveCategory === 'all') {
      return featuredArticle ? article.slug !== featuredArticle.slug : true;
    }
    return article.category === effectiveCategory;
  });

  const visibleArticles =
    effectiveCategory === 'all' && !showAll ? gridCandidates.slice(0, 3) : gridCandidates;
  const hasMoreToLoad = effectiveCategory === 'all' && !showAll && gridCandidates.length > 3;

  return (
    <>
      {/* 1. Banner Tin tức */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={siteSlots.newsBanner}
          alt="Tin tức và hoạt động hiện trường của TMC"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-mono-md text-primary-container">
              TMC · Bản tin kỹ thuật
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Tin tức &amp; Hoạt động
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 text-pretty">
              Cập nhật hoạt động thí nghiệm cọc tại hiện trường, năng lực phòng thí nghiệm LAS-XD 1381 (265/GCN-BXD), tiêu chuẩn kỹ thuật xây dựng và tin tức công ty TMC.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Danh mục, Bài viết tiêu biểu & Danh sách tin tức */}
      <section className="bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          {/* Tab lọc danh mục */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Danh mục tin tức">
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
                  {category === 'all' ? 'Tất cả tin tức' : category}
                </button>
              );
            })}
          </div>

          {news.length === 0 ? (
            <div className="bg-surface rounded-md border border-outline-variant p-10 text-center font-body text-body-md text-on-surface-variant">
              Chưa có bài viết tin tức nào.
            </div>
          ) : (
            <>
              {/* Bài viết tiêu biểu */}
              {effectiveCategory === 'all' && featuredArticle && (
                <article className="bg-surface rounded-lg border border-outline-variant shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6">
                    <ResilientImage
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      className="w-full h-72 lg:h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                        <span className="text-accent font-semibold">Tiêu biểu</span>
                        <span aria-hidden="true" className="text-outline">
                          ·
                        </span>
                        <span className="text-secondary">{featuredArticle.category}</span>
                        <span aria-hidden="true" className="text-outline">
                          ·
                        </span>
                        <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                          {featuredArticle.date}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-md text-on-surface text-balance">
                        {featuredArticle.title}
                      </h2>
                      <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                        {featuredArticle.summary}
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'news-detail', slug: featuredArticle.slug })
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <span>Đọc tiếp</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Lưới bài viết */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {visibleArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-surface rounded-md border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between h-full"
                  >
                    <div>
                      <ResilientImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6 flex flex-col gap-2.5">
                        <div className="flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                          <span className="text-secondary">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-mono-md tabular-nums">{article.date}</span>
                        </div>
                        <h3 className="font-title text-title-lg text-on-surface">{article.title}</h3>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {article.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'news-detail', slug: article.slug })}
                        className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Đọc tiếp</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Xem thêm */}
              {hasMoreToLoad && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="px-6 py-3 rounded border border-primary text-primary bg-surface font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Xem thêm bài viết
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
