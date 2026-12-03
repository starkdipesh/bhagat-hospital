/**
 * HeroSectionV2.tsx  –  Bhagat Hospital editorial hero
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ShieldCheck, MapPin, UserCheck, Stethoscope } from 'lucide-react';
import { type HighlightIconName } from '../../config/hospitalConfig';
import { useHospitalContent } from '../../context/CmsContext';

interface HeroV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const highlightIconMap: Record<HighlightIconName, React.ReactNode> = {
  userCheck: <UserCheck className="w-4 h-4" strokeWidth={1.5} />,
  stethoscope: <Stethoscope className="w-4 h-4" strokeWidth={1.5} />,
  mapPin: <MapPin className="w-4 h-4" strokeWidth={1.5} />,
  shieldCheck: <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />,
};

export const HeroSectionV2: React.FC<HeroV2Props> = ({ onOpenBooking, onNavigate }) => {
  const { config: hospitalConfig } = useHospitalContent();
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const subRef     = useRef<HTMLParagraphElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);
  const cardRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current!.querySelectorAll('.hero2-line'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.08, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        subRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', delay: 0.25, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.35, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        cardRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.3, clearProps: 'transform,opacity' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex flex-col justify-center overflow-hidden bg-[#f7f4ee] pt-20 sm:pt-24 pb-12 sm:pb-16 border-b border-[#1f1b16]/8"
    >
      {/* Studio-lit stethoscope backdrop blended into warm clinical paper */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src={hospitalConfig.heroBackdropSrc || '/images/hero-stethoscope.jpg'}
          alt=""
          className="w-full h-full object-cover object-right opacity-90 sm:opacity-100"
          {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #f7f4ee 0%, rgba(247,244,238,0.94) 40%, rgba(247,244,238,0.55) 68%, rgba(247,244,238,0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(to top, #f7f4ee 0%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
        {/* LEFT: headline + CTAs */}
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-4 sm:gap-5">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#5e554a]">
            <span className="w-2 h-2 rounded-full bg-[#0f766e] flex-shrink-0" aria-hidden="true" />
            <span>{hospitalConfig.name} &middot; {hospitalConfig.city} &middot; {hospitalConfig.model}</span>
          </div>

          <div ref={headRef} className="space-y-1">
            <h1 className="hero2-line font-display font-normal tracking-tight leading-[1.02] text-[3rem] sm:text-6xl lg:text-[4.5rem] text-[#1f1b16]">
              {hospitalConfig.heroHeadlineTop}
            </h1>
            <p className="hero2-line font-display font-normal tracking-tight leading-[1.02] text-[3rem] sm:text-6xl lg:text-[4.5rem] text-[#0f766e]">
              {hospitalConfig.heroHeadlineBottom}
            </p>
          </div>

          <p ref={subRef} className="text-[#5e554a] text-base sm:text-lg leading-relaxed max-w-xl">
            {hospitalConfig.tagline}{' '}
            <span className="text-[#5e554a]">
              {hospitalConfig.heroSubheadline}
            </span>
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] active:scale-[0.99] transition-colors"
            >
              <span>{hospitalConfig.heroPrimaryCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7]/90 text-[#1f1b16] text-sm font-medium hover:bg-[#efe9df] transition-colors"
            >
              <span>{hospitalConfig.heroSecondaryCtaLabel}</span>
            </button>
          </div>

          {/* Factual highlight strip */}
          <div className="mt-4 pt-6 border-t border-[#1f1b16]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
            {hospitalConfig.heroHighlights.map((c) => (
              <div key={c.title} className="flex flex-col gap-1">
                <span className="text-[#0f766e]" aria-hidden="true">{highlightIconMap[c.iconName]}</span>
                <span className="font-sans font-medium text-sm text-[#1f1b16] leading-tight">{c.title}</span>
                <span className="text-xs text-[#7b7266]">{c.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Quiet clinical overview card */}
        <div className="lg:col-span-5 min-w-0 flex lg:justify-end">
          <div
            ref={cardRef}
            className="w-full max-w-sm bg-[#fdfbf7]/95 backdrop-blur-sm rounded-xl p-6 border border-[#1f1b16]/10 shadow-sm"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#1f1b16]/8">
              <span className="text-xs font-medium text-[#0f766e]">
                {hospitalConfig.model}
              </span>
              <span className="font-mono text-xs text-[#7b7266]">
                {hospitalConfig.doctor.code}
              </span>
            </div>
            <h2 className="mt-4 font-display font-normal text-2xl text-[#1f1b16]">
              {hospitalConfig.doctor.name}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#5e554a]">
              {hospitalConfig.doctor.designation}
            </p>
            <p className="mt-4 text-xs text-[#7b7266] leading-relaxed">
              {hospitalConfig.contact.addressLine1}, {hospitalConfig.contact.addressLine2}
            </p>
            <div className="mt-5 pt-4 border-t border-[#1f1b16]/8 flex items-center justify-between text-xs">
              <span className="text-[#7b7266]">Direct helpline</span>
              <a
                href={hospitalConfig.contact.phoneHref}
                className="font-mono font-medium text-[#0f766e] hover:underline"
              >
                {hospitalConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
