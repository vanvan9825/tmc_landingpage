import { useState, type FormEvent } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { NEWS_ARTICLES } from '../data/news';
import { PROJECTS } from '../data/projects';
import { COMPANY_INFO, IMAGES, SERVICE_OPTIONS } from '../data/site';
import type { RouteMatch } from '../router';

interface HomePageProps {
  onNavigate: (route: RouteMatch) => void;
}

const COMPETENCIES = [
  {
    title: 'Professional Engineering Team',
    description:
      'Qualified geotechnical and structural engineers certified in field pile testing and construction quality inspection.',
    icon: 'engineering',
    image: IMAGES.aboutTeamSite,
    imageAlt: 'TMC Professional Engineering Team on construction site',
    iconTone: 'bg-primary-container text-on-primary-container',
  },
  {
    title: 'Specialized Testing Equipment',
    description:
      'Calibrated hydraulic load systems, PDA analyzers, ultrasonic CHUM probes, and PIT integrity sensors.',
    icon: 'precision_manufacturing',
    image: IMAGES.equipmentPdaChum,
    imageAlt: 'PDA and CHUM specialized testing equipment',
    iconTone: 'bg-primary-container text-on-primary-container',
  },
  {
    title: 'LAS-XD 1381 Laboratory',
    description:
      'Accredited construction testing laboratory conducting standardized material, concrete, steel, and soil testing.',
    icon: 'science',
    image: IMAGES.labLasxd1381,
    imageAlt: 'LAS-XD 1381 accredited material testing laboratory',
    iconTone: 'bg-primary-container text-on-primary-container',
  },
  {
    title: 'Testing & Inspection Expertise',
    description:
      'Prioritizing Static Pile Load Testing alongside PDA, CHUM, and PIT for comprehensive foundation assurance.',
    icon: 'verified',
    image: IMAGES.heroPileTesting,
    imageAlt: 'Static pile load testing rig and counterweight blocks',
    iconTone: 'bg-accent-container text-on-accent-container',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const featuredProjects = [PROJECTS[0], PROJECTS[2], PROJECTS[3]];
  const latestNews = NEWS_ARTICLES.slice(0, 3);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !service || !trimmedMessage) {
      setFormStatus('error');
      setErrorMsg('Please fill in all required fields marked with *.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setFormStatus('success');
    setErrorMsg('');
    setFullName('');
    setPhone('');
    setEmail('');
    setService('');
    setLocation('');
    setMessage('');
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={IMAGES.heroPileTesting}
          alt="Static pile load testing rig and engineering team on construction site"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-3xl flex flex-col gap-6">
            <span className="font-mono text-mono-md text-primary-container tracking-wide">
              LAS-XD 1381 Accredited Laboratory
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Professional Construction Testing &amp; Inspection Solutions
            </h1>

            <p className="font-body text-body-lg text-on-primary/95 max-w-prose text-pretty">
              {COMPANY_INFO.fullName} delivers reliable Static Pile Load Testing, PDA, CHUM, PIT, and certified laboratory inspection for infrastructure, industrial, and high-rise projects.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Contact Us</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'about-services', hash: 'services' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface text-primary font-label text-label-lg shadow-sm hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Explore Our Services</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction Section */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative">
            <ResilientImage
              src={IMAGES.aboutTeamSite}
              alt="TMC engineers reviewing pile load testing data on site"
              className="w-full h-80 md:h-96 object-cover rounded-lg shadow-md border border-outline-variant"
            />
            <div className="mt-4 md:mt-0 md:absolute md:-bottom-5 md:right-6 bg-primary text-on-primary px-6 py-4 rounded-md shadow-lg">
              <div className="font-mono text-mono-md text-primary-container">Certified Testing</div>
              <div className="font-headline text-title-lg text-on-primary">
                {COMPANY_INFO.labCode}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              About TMC
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Trusted Partner in Foundation &amp; Structural Testing
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {COMPANY_INFO.fullName} specializes in geotechnical and structural verification, with Static Pile Load Testing as our flagship service alongside PDA, CHUM, and PIT diagnostics.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Backed by calibrated testing machinery, an accredited {COMPANY_INFO.labCode} laboratory, and experienced civil engineers, TMC helps investors, consultants, and contractors verify foundation safety and compliance with national standards.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about-services' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-primary text-primary bg-surface font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Competencies Section */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Core Capabilities
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Core Competencies
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Integrated engineering expertise, specialized field instrumentation, and accredited laboratory verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {COMPETENCIES.map((item) => (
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

      {/* 4. Featured Projects Section */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Representative Work
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Featured Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>View All Projects</span>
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

      {/* 5. News & Activities Section */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Latest Updates
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                News &amp; Activities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'news' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>View All News</span>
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

      {/* 6. Contact CTA & Contact Form Section */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-primary text-on-primary rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-lg">
            {/* Left CTA Info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-primary-container tracking-wider">
                Consultation &amp; Quotation
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Request Testing Consultation &amp; Quotation
              </h2>
              <p className="font-body text-body-lg text-on-primary/90 text-pretty">
                Share your project location and testing requirements. TMC&apos;s engineering team will respond promptly with a technical plan and quotation.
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
                    <div className="font-label text-label-sm text-primary-container">Hotline</div>
                    <div className="font-body text-body-md text-on-primary">
                      {COMPANY_INFO.hotline}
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
                      {COMPANY_INFO.email}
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
                      Headquarters
                    </div>
                    <div className="font-body text-body-md text-on-primary">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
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
                  Inquiry received. Our engineering team will contact you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">Phone Number *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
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
                    placeholder="you@company.vn"
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">
                    Service of Interest *
                  </span>
                  <select
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  >
                    <option value="">Select a service...</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">Project Location</span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Province / City / Industrial Park"
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="md:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">Message *</span>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe pile type, test load requirements, or schedule..."
                    className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </label>

                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Send Inquiry</span>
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
    </>
  );
}
