import { useEffect, useState, type FormEvent } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_INFO, IMAGES, SERVICE_OPTIONS, type ServiceOption } from '../data/site';

interface ContactPageProps {
  preselectedService?: ServiceOption;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(preselectedService ?? '');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [alertState, setAlertState] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !service || !trimmedMessage) {
      setAlertState({
        type: 'error',
        text: 'Please fill in all required fields marked with *.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setAlertState({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setAlertState({
        type: 'error',
        text: 'Please enter a valid phone number.',
      });
      return;
    }

    setAlertState({
      type: 'success',
      text: 'Thank you! Your inquiry has been received. Our engineering team will contact you shortly.',
    });
    setFullName('');
    setPhone('');
    setEmail('');
    setService('');
    setLocation('');
    setMessage('');
  };

  return (
    <>
      {/* 1. Contact Banner */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={IMAGES.aboutTeamSite}
          alt="Contact TMC Engineering Team"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/75" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-mono text-mono-md text-primary-container">
              Consultation &amp; Quotation
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Contact TMC
            </h1>
            <p className="font-body text-body-lg text-on-primary/95 text-pretty">
              Reach out to TMC&apos;s engineering team for Static Pile Load Testing, PDA, CHUM, PIT, and {COMPANY_INFO.labCode} laboratory testing quotations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Company Contact Information + Contact Form */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Headquarters Info */}
          <div className="lg:col-span-5 bg-surface rounded-lg border border-outline-variant p-6 md:p-8 shadow-sm flex flex-col gap-6">
            <div>
              <span className="font-label text-label-sm text-secondary tracking-wider">
                Headquarters
              </span>
              <h2 className="font-headline text-headline-md text-primary mt-1">
                TMC – Construction Testing and Inspection Consulting JSC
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
                    Office Address
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {COMPANY_INFO.address}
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
                    Phone Number
                  </div>
                  <div className="font-body text-body-md text-on-surface tabular-nums">
                    {COMPANY_INFO.hotline}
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
                  <div className="font-label text-label-sm text-on-surface-variant">
                    Email Address
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {COMPANY_INFO.email}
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
                    Working Hours
                  </div>
                  <div className="font-body text-body-md text-on-surface">
                    {COMPANY_INFO.workingHours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-surface rounded-lg border border-outline-variant p-6 md:p-8 shadow-sm">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">
              Send an Inquiry
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Complete the form below and our technical team will get back to you with a consultation or quotation.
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
                  placeholder="Province / City / Project Site"
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="md:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Message *</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share pile specifications, quantity, or testing schedule..."
                  className="w-full px-4 py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <div className="md:col-span-2 pt-2">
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
      </section>

      {/* 3. Headquarters Map Section */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Headquarters Location
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {COMPANY_INFO.address}
              </p>
            </div>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-primary text-primary bg-surface font-label text-label-lg hover:bg-primary-container transition-colors duration-150 self-start whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                directions
              </span>
              <span>Get Directions</span>
            </a>
          </div>

          {/* Map Container with Architectural Grid + Marker Card */}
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
              <h3 className="font-title text-title-lg text-primary">TMC Headquarters</h3>
              <p className="font-mono text-mono-md text-on-surface-variant">
                {COMPANY_INFO.coordinatesLabel}
              </p>
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-secondary hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
