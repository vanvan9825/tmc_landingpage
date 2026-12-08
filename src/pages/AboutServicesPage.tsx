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
    alt: 'Static pile load testing on site',
    caption: 'Static Pile Load Testing — Axial Compression Kentledge Setup',
  },
  {
    src: IMAGES.labLasxd1381,
    alt: 'LAS-XD 1381 laboratory testing',
    caption: 'LAS-XD 1381 Laboratory — Concrete Compression & Material Testing',
  },
  {
    src: IMAGES.aboutTeamSite,
    alt: 'TMC engineers inspecting piles',
    caption: 'Field Engineering Team — Bored Pile Inspection & Data Review',
  },
  {
    src: IMAGES.projectBridgeInfra,
    alt: 'Bridge foundation inspection',
    caption: 'Infrastructure Verification — Viaduct & Bridge Pier Foundations',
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
    const profileContent = [
      'TMC — CONSTRUCTION TESTING AND INSPECTION CONSULTING JOINT STOCK COMPANY',
      '========================================================================',
      `Accredited Laboratory Code: ${COMPANY_INFO.labCode}`,
      `Headquarters: ${COMPANY_INFO.address}`,
      `Hotline: ${COMPANY_INFO.hotline}`,
      `Email: ${COMPANY_INFO.email}`,
      '',
      'CORE TESTING & INSPECTION SERVICES',
      '1. Static Pile Load Testing (Axial Compression, Tension & Lateral)',
      '   - Kentledge counterweight systems up to 1,200 tons & anchor reaction frames up to 2,000 tons',
      '   - Standards: TCVN 9393:2012, ASTM D1143',
      '2. PDA Dynamic Pile Testing (High-Strain Dynamic Testing & CAPWAP)',
      '   - Standards: TCVN 11321:2016, ASTM D4945',
      '3. Crosshole Sonic Logging (CHUM)',
      '   - Standards: TCVN 9396:2012, ASTM D6760',
      '4. Pile Integrity Testing (PIT)',
      '   - Standards: TCVN 9397:2012, ASTM D5882',
      '5. LAS-XD 1381 Construction Materials & Soil Laboratory Testing',
      '   - Concrete compression, steel tensile/bend, aggregate gradation, soil shear & compaction',
    ].join('\n');

    const blob = new Blob([profileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'TMC_LAS-XD_1381_Company_Profile.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadedNotice(true);
  };

  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={IMAGES.labLasxd1381}
          alt="TMC Laboratory and Engineering Capabilities"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-mono-md text-primary-container">
              About TMC &amp; Testing Services
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Engineering Precision &amp; Certified Inspection
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 max-w-prose text-pretty">
              {COMPANY_INFO.fullName} operates {COMPANY_INFO.labCode} laboratory and specialized field testing teams led by Static Pile Load Testing.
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
                <span>Download Company Profile</span>
              </button>
              {downloadedNotice && (
                <span role="status" className="font-body text-body-md text-primary-container">
                  Profile downloaded (TMC_LAS-XD_1381_Company_Profile.txt).
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Overview Section */}
      <section className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Company Overview
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              TMC – Construction Testing &amp; Inspection Consulting JSC
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Established to serve Vietnam&apos;s civil, industrial, and transport infrastructure sectors, TMC delivers independent construction testing, foundation verification, and engineering consulting.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Our main business sectors encompass Static Pile Load Testing, PDA Dynamic Pile Testing, Crosshole Sonic Logging (CHUM), Pile Integrity Testing (PIT), and accredited laboratory testing under {COMPANY_INFO.labCode}.
            </p>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-primary">Corporate Information</h3>
            <dl className="flex flex-col gap-3 font-body text-body-md">
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">Company Name</dt>
                <dd className="text-on-surface">{COMPANY_INFO.fullName}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Laboratory Code
                </dt>
                <dd className="font-mono text-mono-md text-primary">{COMPANY_INFO.labCode}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">Office Address</dt>
                <dd className="text-on-surface">{COMPANY_INFO.address}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  Hotline &amp; Email
                </dt>
                <dd className="text-on-surface">
                  {COMPANY_INFO.hotline} · {COMPANY_INFO.email}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Vision, Mission & Core Values */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Guiding Principles
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Vision, Mission &amp; Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  visibility
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Vision</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                To be a leading construction testing and foundation inspection partner recognized for technical accuracy, objectivity, and engineering integrity.
              </p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  flag
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Mission</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Delivering reliable field testing and laboratory data that safeguard structural safety, optimize foundation design, and keep construction schedules on track.
              </p>
            </article>

            <article className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3 shadow-sm h-full">
              <div className="w-11 h-11 rounded bg-accent-container text-on-accent-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  shield
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">Core Values</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Objectivity in every test result, calibrated precision in equipment, workplace safety on every site, and responsive client service.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Featured Services Section (Static Pile Load Testing Prominent) */}
      <section id="services" className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Professional Expertise
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Featured Testing &amp; Inspection Services
            </h2>
          </div>

          {/* Primary Prominent Service: Static Pile Load Testing */}
          <article className="bg-primary-container/40 rounded-lg border-2 border-primary p-6 md:p-8 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-5">
              <ResilientImage
                src={IMAGES.heroPileTesting}
                alt="Static Pile Load Testing"
                className="w-full h-64 md:h-72 object-cover rounded-md shadow-sm"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-2 font-label text-label-sm">
                <span className="text-accent font-semibold">Primary Service</span>
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
                <span className="font-mono text-mono-md text-primary">Static Load Verification</span>
              </div>
              <h3 className="font-headline text-headline-md text-primary">
                01. Static Pile Load Testing
              </h3>
              <p className="font-body text-body-lg text-on-surface">
                TMC&apos;s flagship service providing direct, reliable verification of actual pile bearing capacity and load-settlement behavior under axial compression, tension, and lateral loading.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body text-body-md text-on-surface-variant">
                {[
                  'Kentledge & reaction pile setups',
                  'Calibrated hydraulic jacks & gauges',
                  'Bored & driven concrete piles',
                  'Certified LAS-XD 1381 reporting',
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
                    onNavigate({ page: 'contact', preselectedService: 'Static Pile Load Testing' })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Request Static Load Quote</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* Other 3 Core Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                title: '02. PDA Dynamic Pile Testing',
                service: 'PDA Dynamic Pile Testing' as const,
                image: IMAGES.equipmentPdaChum,
                alt: 'PDA Dynamic Pile Testing',
                desc: 'High-strain dynamic testing to evaluate pile bearing capacity, hammer energy transfer, and shaft integrity rapidly on site.',
              },
              {
                title: '03. Crosshole Sonic Logging (CHUM)',
                service: 'Crosshole Sonic Logging (CHUM)' as const,
                image: IMAGES.aboutTeamSite,
                alt: 'Crosshole Sonic Logging (CHUM)',
                desc: 'Ultrasonic pulse velocity testing through access tubes to detect concrete defects, necking, or honeycombing in bored piles.',
              },
              {
                title: '04. Pile Integrity Testing (PIT)',
                service: 'Pile Integrity Testing (PIT)' as const,
                image: IMAGES.projectBridgeInfra,
                alt: 'Pile Integrity Testing (PIT)',
                desc: 'Low-strain sonic echo testing to assess pile length, continuity, and cross-sectional consistency across driven and cast-in-situ piles.',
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
                    <span>Request Quote</span>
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

      {/* 5. Key Personnel & Machinery/Equipment */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Key Personnel */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Leadership &amp; Engineers
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">Key Personnel</h2>
            <div className="flex flex-col gap-4">
              <div className="bg-surface rounded-md border border-outline-variant p-4 flex items-center gap-4 shadow-sm">
                <EngineerAvatar initials="MD" />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Nguyen Minh Duc, M.Sc.
                  </h3>
                  <p className="font-label text-label-sm text-secondary">
                    General Director · Civil Engineering
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    18 years in geotechnical &amp; foundation load testing leadership.
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant p-4 flex items-center gap-4 shadow-sm">
                <EngineerAvatar initials="TH" accent />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Tran Thu Huong, Eng.
                  </h3>
                  <p className="font-label text-label-sm text-secondary">
                    Head of {COMPANY_INFO.labCode} Laboratory
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Certified pile diagnostics &amp; construction materials specialist.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Machinery & Equipment */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Technical Assets
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Machinery &amp; Equipment
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
                <ResilientImage
                  src={IMAGES.equipmentPdaChum}
                  alt="PDA and CHUM Field Instruments"
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-title text-title-md text-on-surface">
                    PDA &amp; CHUM Analyzers
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    PDA-8G dynamic systems, 4-channel ultrasonic CHUM winches, and low-strain PIT sensors.
                  </p>
                </div>
              </div>
              <div className="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm">
                <ResilientImage
                  src={IMAGES.labLasxd1381}
                  alt="LAS-XD 1381 Compression Machine"
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-title text-title-md text-on-surface">
                    {COMPANY_INFO.labCode} Lab Instruments
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    2,000 kN digital compression frames, tensile testers, and calibrated 1,200-ton kentledge rigs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Company Activities & Gallery */}
      <section id="gallery" className="bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-10 flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary tracking-wider">
              Field &amp; Lab Gallery
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Company Activities &amp; Gallery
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

      {/* Gallery Lightbox Modal */}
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
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
