/**
 * AboutSection.tsx  –  Bhagat Hospital single-doctor philosophy & patient-first care
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ArrowUpRight, Stethoscope } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  'Direct consultation with one Consultant Physician',
  'Unhurried, patient-centered medical communication',
  'Careful clinical assessment and clear guidance',
  'Structured follow-up for ongoing well-being',
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const imageRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -45, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        imageRef.current,
        { x: 45, opacity: 0, scale: 0.96 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.12,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.pillar-item'),
        { x: -18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section transition curve top */}
      <div className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-8 sm:h-11 md:h-14 lg:h-[60px]">
          <path d="M0,0 Q720,60 1440,0 L1440,0 L0,0 Z" fill="rgba(0,10,25,0.4)" />
          <path d="M0,0 Q720,60 1440,0" stroke="rgba(0,200,255,0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      {/* Background accent */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full -translate-y-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(0,100,200,0.14) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text side */}
        <div ref={textRef} className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em]">
            <span className="w-6 h-px bg-cyan-400" />
            ABOUT BHAGAT HOSPITAL
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight">
            Personal Attention.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
              Trusted Guidance.
            </span>
          </h2>
          <p className="text-neutral-300 leading-relaxed text-base sm:text-lg max-w-lg">
            {hospitalConfig.name} is a {hospitalConfig.model.toLowerCase()} in {hospitalConfig.city}, lead by{' '}
            {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}). Every visit focuses on
            listening carefully, explaining clearly, and providing dependable medical guidance.
          </p>
          <ul className="flex flex-col gap-3">
            {pillars.map((p) => (
              <li key={p} className="pillar-item flex items-center gap-3 text-sm text-neutral-300">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href="#doctors"
            className="self-start flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-400/40 bg-cyan-400/5 text-cyan-300 font-mono-hud text-xs tracking-widest hover:bg-cyan-400/15 hover:border-cyan-400 transition-all group"
          >
            <span>MEET YOUR PHYSICIAN</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
          </a>
        </div>

        {/* Consultation Environment Visual Frame */}
        <div ref={imageRef} className="relative">
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              border: '1.5px solid rgba(0,200,255,0.3)',
              boxShadow: '0 0 60px rgba(0,180,255,0.18), inset 0 0 40px rgba(0,100,255,0.05)',
            }}
          >
            <div className="relative bg-gradient-to-br from-[#030d1a] via-[#071428] to-[#040c1c] min-h-[380px] p-8 flex flex-col items-center justify-center text-center overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(0,200,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="relative z-10 w-16 h-16 rounded-2xl border border-cyan-400/40 bg-cyan-400/10 flex items-center justify-center text-cyan-300 mb-5">
                <Stethoscope className="w-8 h-8" aria-hidden="true" />
              </div>
              <p className="relative z-10 text-xs font-mono-hud text-cyan-400 tracking-[0.2em]">
                CONSULTATION ENVIRONMENT
              </p>
              <h3 className="relative z-10 mt-2 font-display font-bold text-xl text-white">
                [Bhagat Hospital Interior Photograph Placeholder]
              </h3>
              <p className="relative z-10 mt-3 max-w-sm text-xs text-neutral-400 leading-relaxed">
                Replace with a verified photograph of the Bhagat Hospital consultation room or reception area at Ashirwad Plaza, Bhuj.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
