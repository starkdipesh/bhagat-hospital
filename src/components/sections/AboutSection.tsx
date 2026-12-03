/**
 * AboutSection.tsx  –  Bhagat Hospital single-doctor philosophy & patient-first care
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ArrowUpRight, Stethoscope } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const { config: hospitalConfig } = useHospitalContent();
  const { about } = hospitalConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const imageRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );
      gsap.fromTo(
        imageRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: 0.1,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative overflow-x-clip py-12 md:py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/8">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Text side */}
        <div ref={textRef} className="lg:col-span-6 min-w-0 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e]">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{about.eyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {about.heading}<br />
            <span className="text-[#0f766e]">{about.headingAccent}</span>
          </h2>
          <p className="text-[#5e554a] leading-relaxed text-base sm:text-lg max-w-lg">
            {about.description}
          </p>
          <ul className="flex flex-col gap-3 pt-1">
            {about.pillars.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-[#1f1b16]">
                <CheckCircle2 className="w-4 h-4 text-[#0f766e] flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <a
            href="#doctors"
            className="self-start mt-2 inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] text-[#1f1b16] text-sm font-medium hover:bg-[#efe9df] transition-colors"
          >
            <span>{about.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 text-[#0f766e]" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        {/* Consultation Environment Frame */}
        <div ref={imageRef} className="lg:col-span-6 min-w-0">
          {about.environmentImageSrc ? (
            <div className="rounded-xl border border-[#1f1b16]/10 bg-[#efe9df] overflow-hidden min-h-[260px] sm:min-h-[300px] flex flex-col">
              <img
                src={about.environmentImageSrc}
                alt={about.environmentImageAlt || about.environmentTitle}
                loading="lazy"
                className="w-full h-56 sm:h-64 object-cover"
              />
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#0f766e]">{about.environmentEyebrow}</p>
                <h3 className="mt-1 font-display font-normal text-2xl text-[#1f1b16]">
                  {about.environmentTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#5e554a] leading-relaxed">
                  {about.environmentDescription}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#1f1b16]/10 bg-[#efe9df] min-h-[260px] sm:min-h-[300px] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-lg border border-[#1f1b16]/10 bg-[#fdfbf7] flex items-center justify-center text-[#0f766e] mb-4">
                <Stethoscope className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="text-xs font-medium text-[#0f766e]">
                {about.environmentEyebrow}
              </p>
              <h3 className="mt-2 font-display font-normal text-2xl text-[#1f1b16]">
                {about.environmentTitle}
              </h3>
              <p className="mt-2 max-w-sm text-sm text-[#5e554a] leading-relaxed">
                {about.environmentDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
