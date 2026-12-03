import React, { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMomentumScroll } from './animation/useMomentumScroll';
import { AppointmentModal } from './components/sections/AppointmentModal';
import { ContactActions } from './components/sections/ContactActions';
import { setupCareChoreography, setupSectionReveals } from './animation/scrollFoundation';
import { SeoMetadata } from './components/SeoMetadata';
import { LegalPage } from './pages/LegalPages';
import { AdminDashboard } from './pages/AdminDashboard';
import { Modal } from './components/ui/Modal';
import { getAppPath, normalizeAppPath } from './utils/sitePaths';
import { CmsProvider, useHospitalContent } from './context/CmsContext';
import { defaultSectionLayout, type SectionKey } from './config/hospitalConfig';

// ── Active hospital sections ────────────────────────────────────────
import { HeroSectionV2 }        from './components/sections/HeroSectionV2';
import { AboutSection }         from './components/sections/AboutSection';
import { DepartmentsSection }   from './components/sections/DepartmentsSection';
import { PatientJourneySection } from './components/sections/PatientJourneySection';
import { DoctorsSection }       from './components/sections/DoctorsSection';
import { FacilitiesSection }    from './components/sections/FacilitiesSection';
import { TestimonialsSection }  from './components/sections/TestimonialsSection';
import { LocationSection }      from './components/sections/LocationSection';
import { CTASection }           from './components/sections/CTASection';
import { FooterSection }        from './components/sections/FooterSection';

// ── Premium v2 header ───────────────────────────────────────────────
import { FixedHeaderV2 } from './components/hud/FixedHeaderV2';

const HospitalWebsite: React.FC = () => {
  const { config: hospitalConfig, legalPages, isPreview } = useHospitalContent();
  const { scrollTo } = useMomentumScroll();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeLegalPath, setActiveLegalPath] = useState<string | null>(null);

  useEffect(() => {
    const cleanupReveals = setupSectionReveals(document);
    const cleanupCareChoreography = setupCareChoreography(document);
    return () => {
      cleanupCareChoreography();
      cleanupReveals();
    };
  }, []);

  const booking = () => setIsBookingOpen(true);
  const nav     = (id: string) => scrollTo(`#${id}`);
  const { announcementBanner } = hospitalConfig;

  const sectionLayout = hospitalConfig.sectionLayout?.length
    ? hospitalConfig.sectionLayout
    : defaultSectionLayout;

  useEffect(() => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [sectionLayout]);

  const sectionRegistry: Record<SectionKey, () => React.ReactNode> = {
    hero: () => <HeroSectionV2 key="hero" onOpenBooking={booking} onNavigate={nav} />,
    about: () => <AboutSection key="about" />,
    services: () => <DepartmentsSection key="services" />,
    doctors: () => <DoctorsSection key="doctors" onOpenBooking={booking} />,
    journey: () => <PatientJourneySection key="journey" />,
    facilities: () => <FacilitiesSection key="facilities" />,
    testimonials: () => <TestimonialsSection key="testimonials" />,
    location: () => <LocationSection key="location" onOpenBooking={booking} />,
    cta: () => <CTASection key="cta" onOpenBooking={booking} />,
    footer: () => (
      <FooterSection
        key="footer"
        onOpenBooking={booking}
        onOpenLegal={(path) => setActiveLegalPath(path)}
      />
    ),
  };

  const visibleSections = sectionLayout.filter((item) => item.visible !== false);
  const mainSections = visibleSections.filter((item) => item.id !== 'footer');
  const footerSection = visibleSections.find((item) => item.id === 'footer');

  return (
    <div className="relative min-h-screen w-full max-w-full bg-[#f7f4ee] text-[#1f1b16] selection:bg-[#0f766e] selection:text-white overflow-x-clip">
      {isPreview && (
        <div className="fixed bottom-4 left-4 z-50 rounded-lg bg-[#1f1b16] px-3 py-1.5 text-xs font-medium text-white shadow-lg">
          CMS Draft Preview Mode
        </div>
      )}

      {announcementBanner.enabled && announcementBanner.text && (
        <div className="relative z-50 bg-[#0f766e] text-white text-xs sm:text-sm py-2 px-4 text-center">
          <span>{announcementBanner.text}</span>
          {announcementBanner.ctaLabel && announcementBanner.ctaHref && (
            <a
              href={announcementBanner.ctaHref}
              className="ml-2 underline underline-offset-2 font-medium hover:text-white/90"
            >
              {announcementBanner.ctaLabel}
            </a>
          )}
        </div>
      )}

      <FixedHeaderV2 onOpenBooking={booking} onNavigate={nav} />

      <main className="relative z-10">
        {mainSections.map((item) => sectionRegistry[item.id]?.())}
      </main>
      {footerSection && sectionRegistry.footer()}

      <AppointmentModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {(() => {
        const activeLegal = activeLegalPath ? legalPages[activeLegalPath] : null;
        return (
          <Modal
            isOpen={Boolean(activeLegal)}
            onClose={() => setActiveLegalPath(null)}
            subtitle={`${hospitalConfig.name} · ${hospitalConfig.city}`}
            title={activeLegal ? activeLegal.title.split(' |')[0] : ''}
            description={activeLegal?.description}
          >
            {activeLegal && (
              <>
                {activeLegal.sections.map((section) => (
                  <section key={section.heading} className="space-y-2">
                    <h3 className="font-sans font-semibold text-base text-[#1f1b16]">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm text-[#5e554a] leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
                <div className="pt-4 border-t border-[#1f1b16]/8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#7b7266]">
                  <span>
                    {hospitalConfig.name} &middot;{' '}
                    <a href={hospitalConfig.contact.phoneHref} className="font-mono text-[#0f766e] hover:underline">
                      {hospitalConfig.contact.phoneDisplay}
                    </a>
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: 'Privacy Policy', path: '/privacy-policy' },
                      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
                      { label: 'Disclaimer', path: '/medical-disclaimer' },
                    ].map((tab) => (
                      <button
                        key={tab.path}
                        type="button"
                        onClick={() => setActiveLegalPath(tab.path)}
                        className={`transition-colors ${
                          activeLegalPath === tab.path
                            ? 'text-[#0f766e] font-medium'
                            : 'text-[#7b7266] hover:text-[#1f1b16]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </Modal>
        );
      })()}
      <ContactActions onOpenBooking={booking} />
    </div>
  );
};

const AppRoutes: React.FC = () => {
  const { config, legalPages } = useHospitalContent();
  const [pathname, setPathname] = useState(() => normalizeAppPath(window.location.pathname));

  useEffect(() => {
    const handleNavigation = () => setPathname(normalizeAppPath(window.location.pathname));
    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <>
        <SeoMetadata
          title={`CMS Admin | ${config.name}`}
          description="Bhagat Hospital Content Management System"
          path={pathname}
          indexable={false}
        />
        <AdminDashboard />
      </>
    );
  }

  const legalPage = legalPages[pathname];
  if (legalPage) {
    return (
      <>
        <SeoMetadata
          title={legalPage.title}
          description={legalPage.description}
          path={legalPage.path}
        />
        <LegalPage page={legalPage} />
      </>
    );
  }

  if (pathname !== '/') {
    return (
      <>
        <SeoMetadata
          title={`Page not found | ${config.name}, ${config.city}`}
          description="The requested page could not be found."
          path={pathname}
          indexable={false}
        />
        <main className="legal-page legal-not-found">
          <h1>Page not found</h1>
          <p>This page may have moved or is not available.</p>
          <a className="legal-home-link" href={getAppPath('/')}>Return to {config.name}</a>
        </main>
      </>
    );
  }

  return (
    <>
      <SeoMetadata
        title={config.seo.homeTitle}
        description={config.seo.homeDescription}
        includeStructuredData
      />
      <HospitalWebsite />
    </>
  );
};

export const App: React.FC = () => (
  <CmsProvider>
    <Toaster
      position="top-right"
      duration={3500}
      closeButton
      toastOptions={{
        classNames: {
          toast:
            'bg-[#fdfbf7] text-[#1f1b16] border border-[#1f1b16]/12 shadow-lg rounded-xl font-sans text-xs',
          title: 'font-medium text-[#1f1b16]',
          description: 'text-[#5e554a]',
          closeButton:
            'bg-[#f7f4ee] border-[#1f1b16]/12 text-[#5e554a] hover:bg-[#efe9df]',
          success: '!border-[#0f766e]/30 !bg-[#fdfbf7] [&_[data-icon]]:text-[#0f766e]',
          error: '!border-red-200 !bg-red-50 !text-red-900 [&_[data-icon]]:text-red-700',
        },
      }}
    />
    <AppRoutes />
  </CmsProvider>
);

export default App;
