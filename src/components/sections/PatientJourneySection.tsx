/**
 * PatientJourneySection.tsx  –  Four-step Patient Healthcare Journey
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

export const PatientJourneySection: React.FC = () => {
  const { config: hospitalConfig } = useHospitalContent();
  const { sectionHeaders } = hospitalConfig;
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
              start: 'top 75%',
              end: 'center 55%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.journey-step-card'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="journey" className="relative overflow-x-clip py-12 md:py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/8">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{sectionHeaders.journeyEyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {sectionHeaders.journeyHeading}{' '}
            <span className="text-[#0f766e]">{sectionHeaders.journeyHeadingAccent}</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting hairline on desktop */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-12 right-12 h-px bg-[#1f1b16]/12"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hospitalConfig.patientJourney.map((item) => (
              <li
                key={item.step}
                className="journey-step-card min-w-0 rounded-xl p-5 bg-[#f7f4ee] border border-[#1f1b16]/8 relative flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 flex items-center justify-center font-mono text-xs font-medium text-[#0f766e]">
                  {item.step}
                </div>
                <h3 className="font-sans font-semibold text-base text-[#1f1b16]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5e554a] leading-relaxed">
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
