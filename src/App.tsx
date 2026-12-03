import React, { useEffect, useState } from 'react';
import { useMomentumScroll } from './animation/useMomentumScroll';
import { AppointmentModal } from './components/sections/AppointmentModal';
import { ContactActions } from './components/sections/ContactActions';
import { setupCareChoreography, setupSectionReveals } from './animation/scrollFoundation';
import { SeoMetadata } from './components/SeoMetadata';
import { LegalPage } from './pages/LegalPages';
import { legalPages } from './pages/legalContent';
import { Modal } from './components/ui/Modal';
import { hospitalConfig } from './config/hospitalConfig';
import { getAppPath, normalizeAppPath } from './utils/sitePaths';

// ── Active hospital sections ────────────────────────────────────────
import { HeroSectionV2 }        from './components/sections/HeroSectionV2';
import { AboutSection }         from './components/sections/AboutSection';
import { DepartmentsSection }   from './components/sections/DepartmentsSection';
import { PatientJourneySection } from './components/sections/PatientJourneySection';
import { DoctorsSection }       from './components/sections/DoctorsSection';
import { FacilitiesSection }    from './components/sections/FacilitiesSection';
import { TestimonialsSection }  from './components/sections/TestimonialsSection';
import { CTASection }           from './components/sections/CTASection';
import { FooterSection }        from './components/sections/FooterSection';

// ── Premium v2 header (re-using existing FixedHeader but updating nav ids)
import { FixedHeaderV2 } from './components/hud/FixedHeaderV2';

const HospitalWebsite: React.FC = () => {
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

  return (
    <div className="relative min-h-screen w-full max-w-full bg-[#f7f4ee] text-[#1f1b16] selection:bg-[#0f766e] selection:text-white overflow-x-clip">
      <FixedHeaderV2 onOpenBooking={booking} onNavigate={nav} />

      <main className="relative z-10">
        <HeroSectionV2    onOpenBooking={booking} onNavigate={nav} />
        <AboutSection />
        <DepartmentsSection />
        <DoctorsSection   onOpenBooking={booking} />
        <PatientJourneySection />
        <FacilitiesSection />
        <TestimonialsSection />
        <CTASection       onOpenBooking={booking} />
        <FooterSection    onOpenBooking={booking} onOpenLegal={(path) => setActiveLegalPath(path)} />
      </main>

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

export const App: React.FC = () => {
  const [pathname, setPathname] = useState(() => normalizeAppPath(window.location.pathname));

  useEffect(() => {
    const handleNavigation = () => setPathname(normalizeAppPath(window.location.pathname));
    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);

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
          title="Page not found | Bhagat Hospital, Bhuj"
          description="The requested page could not be found."
          path={pathname}
          indexable={false}
        />
        <main className="legal-page legal-not-found">
          <h1>Page not found</h1>
          <p>This page may have moved or is not available.</p>
          <a className="legal-home-link" href={getAppPath('/')}>Return to Bhagat Hospital</a>
        </main>
      </>
    );
  }

  return (
    <>
      <SeoMetadata
        title="Bhagat Hospital | Dr. Ramesh Bhagat, Consultant Physician | Bhuj"
        description="Bhagat Hospital in Bhuj, Gujarat — a single-doctor hospital lead by Consultant Physician Dr. Ramesh Bhagat, offering personalised consultations and attentive medical care."
        includeStructuredData
      />
      <HospitalWebsite />
    </>
  );
};

export default App;
