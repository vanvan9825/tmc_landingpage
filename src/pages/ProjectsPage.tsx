import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';
import { COMPANY_INFO, IMAGES } from '../data/site';
import type { RouteMatch } from '../router';

interface ProjectsPageProps {
  onNavigate: (route: RouteMatch) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={IMAGES.projectIndustrialPark}
          alt="TMC Completed Construction Testing Projects"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-mono-md text-primary-container">
              Portfolio &amp; Field Verification
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Our Projects
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 text-pretty">
              Representative construction testing, static pile load verification, and foundation inspection projects delivered by TMC across industrial, commercial, and infrastructure developments.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Projects Introduction */}
      <section className="bg-surface py-12 md:py-16 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Project Experience
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Proven Field Expertise in Pile Testing &amp; Inspection
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {COMPANY_INFO.fullName} partners with project owners, general contractors, and supervision consultants to verify deep foundation performance—prioritizing Static Pile Load Testing alongside PDA, CHUM, PIT, and {COMPANY_INFO.labCode} laboratory inspection.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-secondary">Flagship</span>
              <span className="font-title text-title-md text-primary">
                Static Pile Load Testing
              </span>
            </div>
            <div className="bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-secondary">Accredited</span>
              <span className="font-title text-title-md text-primary">
                {COMPANY_INFO.labCode} Lab
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Project Categories & Filters + 4. Projects Gallery */}
      <section className="bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          {/* Interactive Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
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
                  {category === 'all' ? 'All Projects' : category}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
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
                          project.category === 'Static Pile Load Testing'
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
                    <span>View Details</span>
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

      {/* 6. Contact CTA */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-primary text-on-primary rounded-lg p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
            <div className="max-w-2xl flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Looking for Professional Construction Testing Services?
              </h2>
              <p className="font-body text-body-lg text-on-primary/90 text-pretty">
                Contact TMC&apos;s engineering team to discuss Static Pile Load Testing, PDA, CHUM, PIT, or {COMPANY_INFO.labCode} laboratory testing for your project.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-150 shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Contact Us</span>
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
