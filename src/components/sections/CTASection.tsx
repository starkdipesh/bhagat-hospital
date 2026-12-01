/**
 * CTASection.tsx  –  Consultation Call-to-Action
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const CTASection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
      gsap.fromTo(
        heartRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="cta" className="relative py-20 sm:py-28 md:py-36 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(0,100,220,0.22) 0%, rgba(0,20,60,0.45) 50%, transparent 100%)' }}
        />
        <svg className="absolute top-0 left-0 w-full h-10 sm:h-14 md:h-16 lg:h-20" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0,80 Q360,20 720,60 Q1080,80 1440,30 L1440,0 L0,0 Z" fill="rgba(0,10,25,0.5)" />
          <path d="M0,80 Q360,20 720,60 Q1080,80 1440,30" stroke="rgba(0,200,255,0.25)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-8">
        <div ref={heartRef} className="relative w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-cyan-400/25" />
          <div className="absolute inset-3 rounded-full border border-dashed border-cyan-400/20" />
          <svg viewBox="0 0 80 80" className="relative w-16 h-16 drop-shadow-[0_0_20px_rgba(0,200,255,0.65)]" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(0,200,255,0.9)" />
                <stop offset="100%" stopColor="rgba(0,100,220,0.9)" />
              </linearGradient>
            </defs>
            <path
              d="M40 68 C40 68 10 50 10 28 C10 18 18 10 28 10 C34 10 39 13 40 17 C41 13 46 10 52 10 C62 10 70 18 70 28 C70 50 40 68 40 68Z"
              fill="url(#heartGrad)"
            />
            <path
              d="M12,38 L20,38 L24,28 L28,48 L32,34 L35,40 L38,38 L52,38 L56,30 L60,38 L68,38"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>
        </div>

        <div ref={textRef} className="mobile-readability-scrim mobile-text-shadow flex flex-col items-center gap-5">
          <div className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.28em]">
            YOUR HEALTH &middot; PERSONAL ATTENTION
          </div>
          <h2 className="font-display font-black text-[2.2rem] xs:text-5xl sm:text-6xl text-white leading-[1.02] tracking-tight">
            Schedule Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-white">
              Consultation.
            </span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-lg leading-relaxed">
            Request an appointment with {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}) at {hospitalConfig.name}, {hospitalConfig.city}.
          </p>
          <button
            type="button"
            onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
            onMouseEnter={() => medicalAudio.playHover()}
            className="group flex items-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-xs sm:text-sm font-black tracking-widest shadow-[0_0_36px_rgba(0,200,255,0.5)] hover:shadow-[0_0_60px_rgba(0,200,255,0.8)] transition-all hover:-translate-y-0.5"
          >
            BOOK APPOINTMENT
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
