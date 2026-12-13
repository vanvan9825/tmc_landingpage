import { ResilientImage } from '../components/ResilientImage';
import { NEWS_ARTICLES } from '../data/news';
import type { RouteMatch } from '../router';

interface NewsDetailPageProps {
  slug: string;
  onNavigate: (route: RouteMatch) => void;
}

export function NewsDetailPage({ slug, onNavigate }: NewsDetailPageProps) {
  const article = NEWS_ARTICLES.find((a) => a.slug === slug) ?? NEWS_ARTICLES[0];
  const relatedArticles = article.relatedSlugs
    .map((relSlug) => NEWS_ARTICLES.find((a) => a.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-surface">
      <article className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-6">
        {/* Quay lại Tin tức */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'news' })}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Quay lại Tin tức</span>
          </button>
        </div>

        {/* Article Header */}
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
            <span className="text-secondary font-semibold">{article.category}</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
              Ngày đăng: {article.date}
            </span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {article.title}
          </h1>
        </header>

        {/* Featured Image */}
        <figure>
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-80 md:h-96 object-cover rounded-lg border border-outline-variant shadow-sm"
          />
        </figure>

        {/* Full Article Content */}
        <div className="flex flex-col gap-4 font-body text-body-lg text-on-surface-variant max-w-prose">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-pretty">
              {paragraph}
            </p>
          ))}
          <h2 className="font-headline text-headline-md text-on-surface pt-2">
            {article.subheading}
          </h2>
          {article.secondaryParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Supporting Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {article.supportingImages.map((img) => (
            <ResilientImage
              key={img.alt}
              src={img.src}
              alt={img.alt}
              className="w-full h-56 object-cover rounded-md border border-outline-variant"
            />
          ))}
        </div>

        {/* Bài viết liên quan */}
        <section className="pt-10 mt-6 border-t border-outline-variant">
          <h2 className="font-headline text-headline-md text-on-surface mb-6">
            Bài viết liên quan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate({ page: 'news-detail', slug: rel.slug })}
                className="group text-left bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1.5 hover:border-secondary transition-colors duration-150 cursor-pointer"
              >
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {rel.date}
                </span>
                <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary">
                  {rel.title}
                </h3>
              </button>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
