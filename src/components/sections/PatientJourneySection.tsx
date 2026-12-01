/**
 * PatientJourneySection.tsx  –  Four-step Patient Healthcare Journey
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const PatientJourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'center 52%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.journey-step-card'),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="journey" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,20,60,0.35) 50%, transparent 100%)' }}
        />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,0 Q360,60 720,30 Q1080,0 1440,50" stroke="rgba(0,200,255,0.14)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            PATIENT HEALTHCARE JOURNEY
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">
            Clear Steps From <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Visit to Follow-up.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Animated connecting line on desktop */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-12 right-12 h-px bg-gradient-to-r from-cyan-400/20 via-cyan-400/70 to-cyan-400/20"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hospitalConfig.patientJourney.map((item) => (
              <li
                key={item.step}
                className="journey-step-card glass-panel-glow rounded-3xl p-7 border border-white/10 relative flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/40 flex items-center justify-center font-mono-hud text-sm font-bold text-cyan-300 shadow-[0_0_20px_rgba(0,200,255,0.2)]">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
