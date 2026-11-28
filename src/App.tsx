import React, { useEffect, useState } from 'react';
import { useMomentumScroll } from './animation/useMomentumScroll';
import { BackgroundCanvas } from './webgl/BackgroundCanvas';
import { CustomCursor } from './components/hud/CustomCursor';
import { ScrollProgressGauge } from './components/hud/ScrollProgressGauge';
import { AppointmentModal } from './components/sections/AppointmentModal';
import { ContactActions } from './components/sections/ContactActions';
import { setupCareChoreography, setupSectionReveals } from './animation/scrollFoundation';
import { SeoMetadata } from './components/SeoMetadata';
import { LegalPage } from './pages/LegalPages';
import { legalPages } from './pages/legalContent';
import { getAppPath, normalizeAppPath } from './utils/sitePaths';

// ── New premium sections ─────────────────────────────────────────────
import { HeroSectionV2 }        from './components/sections/HeroSectionV2';
import { AboutSection }         from './components/sections/AboutSection';
import { DepartmentsSection }   from './components/sections/DepartmentsSection';
import { StatsSection }         from './components/sections/StatsSection';
import { DoctorsSection }       from './components/sections/DoctorsSection';
import { FacilitiesSection }    from './components/sections/FacilitiesSection';
import { TestimonialsSection }  from './components/sections/TestimonialsSection';
import { CTASection }           from './components/sections/CTASection';
import { FooterSection }        from './components/sections/FooterSection';

// ── Premium v2 header (re-using existing FixedHeader but updating nav ids)
import { FixedHeaderV2 } from './components/hud/FixedHeaderV2';

const HospitalWebsite: React.FC = () => {
  const { progress, activeSection, scrollTo } = useMomentumScroll();
  const [isBookingOpen, setIsBookingOpen] = useState(false);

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
    <div className="relative min-h-screen bg-hospital-bg text-hospital-light selection:bg-hospital-cyan selection:text-white overflow-x-hidden">
      <CustomCursor />
      <BackgroundCanvas />

      <FixedHeaderV2 onOpenBooking={booking} onNavigate={nav} />

      <ScrollProgressGauge
        progress={progress}
        activeSection={activeSection}
        onNavigate={nav}
      />

      <main className="relative z-10">
        <HeroSectionV2    onOpenBooking={booking} onNavigate={nav} />
        <AboutSection />
        <DepartmentsSection />
        <StatsSection />
        <DoctorsSection   onOpenBooking={booking} />
        <FacilitiesSection />
        <TestimonialsSection />
        <CTASection       onOpenBooking={booking} />
        <FooterSection    onOpenBooking={booking} />
      </main>

      <AppointmentModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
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
        description="Find Bhagat Hospital in Bhuj, Gujarat. Learn about general consultations, care for fever and common illnesses, possible inpatient admission, and how to contact Dr. Ramesh Bhagat, Consultant Physician."
        includeStructuredData
      />
      <HospitalWebsite />
    </>
  );
};

export default App;
