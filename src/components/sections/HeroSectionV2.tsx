/**
 * HeroSectionV2.tsx  –  BHAGATHOSPITAL single-doctor cinematic hero
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play, ShieldCheck, MapPin, UserCheck, Stethoscope } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

interface HeroV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const factualHighlights = [
  { icon: <UserCheck className="w-5 h-5" />, title: 'Single-Doctor', sub: 'Dedicated Practice' },
  { icon: <Stethoscope className="w-5 h-5" />, title: 'Consultant', sub: 'Physician Care' },
  { icon: <MapPin className="w-5 h-5" />, title: 'Bhuj', sub: 'Gujarat, India' },
  { icon: <ShieldCheck className="w-5 h-5" />, title: 'Direct', sub: 'Patient Attention' },
];

export const HeroSectionV2: React.FC<HeroV2Props> = ({ onOpenBooking, onNavigate }) => {
  const sectionRef  = useRef<HTMLElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const subRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const cardsRef    = useRef<HTMLDivElement>(null);
  const crossRef    = useRef<HTMLDivElement>(null);
  const buildingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current!.querySelectorAll('.hero2-line'),
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, stagger: 0.14, ease: 'power4.out', delay: 0.15, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        subRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', delay: 0.5, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', delay: 0.7, clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        cardsRef.current!.querySelectorAll('.float-card'),
        { y: 36, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out', delay: 0.85, clearProps: 'transform,opacity' }
      );
      if (crossRef.current) {
        gsap.to(crossRef.current, {
          boxShadow: '0 0 52px 16px rgba(0,220,255,0.45), 0 0 100px 32px rgba(0,160,255,0.2)',
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        onUpdate: (s) => {
          if (buildingRef.current) {
            gsap.set(buildingRef.current, { y: s.progress * -50 });
          }
          window.dispatchEvent(new CustomEvent<number>('bhagat:hero-progress', { detail: s.progress }));
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden z-10 pt-24 sm:pt-28 pb-16"
    >
      {/* Ambient radial glows & bottom curve */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute top-[-10%] left-[30%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,180,255,0.16) 0%, transparent 68%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute bottom-0 right-[5%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,80,200,0.2) 0%, transparent 68%)', filter: 'blur(80px)' }}
        />
        <svg className="absolute bottom-0 left-0 w-full h-10 sm:h-14 md:h-16 lg:h-20" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0,40 Q360,0 720,40 Q1080,80 1440,40 L1440,80 L0,80 Z" fill="rgba(0,20,40,0.55)" />
          <path d="M0,40 Q360,0 720,40 Q1080,80 1440,40" stroke="rgba(0,200,255,0.3)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* LEFT: headline + CTAs */}
        <div className="mobile-readability-scrim mobile-text-shadow flex flex-col gap-5 lg:gap-8">
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] flex-wrap">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
            {hospitalConfig.brandMark} &middot; {hospitalConfig.city.toUpperCase()} &middot; SINGLE-DOCTOR HOSPITAL
          </div>

          <div ref={headRef} className="space-y-1 overflow-hidden">
            <h1 className="hero2-line font-display font-bold tracking-tight leading-[0.94] text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.8rem] text-white">
              {hospitalConfig.heroHeadlineTop}
            </h1>
            <p className="hero2-line font-display font-bold tracking-tight leading-[0.94] text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.8rem] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-white">
              {hospitalConfig.heroHeadlineBottom}
            </p>
          </div>

          <p ref={subRef} className="text-neutral-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
            {hospitalConfig.tagline}
            <br />
            <span className="text-neutral-400 text-xs sm:text-sm">
              {hospitalConfig.heroSubheadline}
            </span>
          </p>

          <div ref={ctaRef} className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
              onMouseEnter={() => medicalAudio.playHover()}
              className="group flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-[10px] sm:text-xs font-bold tracking-widest shadow-[0_0_30px_rgba(0,200,255,0.45)] hover:shadow-[0_0_50px_rgba(0,200,255,0.7)] transition-all hover:-translate-y-0.5"
            >
              <span>BOOK APPOINTMENT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="group flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-mono-hud text-[10px] sm:text-xs tracking-widest hover:border-cyan-400 hover:bg-white/10 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" aria-hidden="true" />
              <span>EXPLORE SERVICES</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Stylized hospital emblem & factual highlights */}
        <div className="relative flex flex-col items-center justify-center min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
          <div ref={buildingRef} className="relative w-full max-w-[400px] sm:max-w-[440px] mx-auto">
            <div
              className="glass-panel-glow rounded-3xl p-8 sm:p-10 flex flex-col items-center text-center border border-cyan-400/30"
              style={{ boxShadow: '0 0 60px rgba(0,180,255,0.16)' }}
            >
              <div
                ref={crossRef}
                className="w-20 h-20 rounded-2xl flex items-center justify-center bg-cyan-400/10 border border-cyan-400/40 mb-6"
              >
                <svg viewBox="0 0 32 32" className="w-10 h-10" fill="none" aria-hidden="true">
                  <rect x="13" y="5" width="6" height="22" rx="2" fill="#38e1ff" />
                  <rect x="5" y="13" width="22" height="6" rx="2" fill="#38e1ff" />
                </svg>
              </div>
              <p className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.2em]">
                {hospitalConfig.model.toUpperCase()}
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">
                {hospitalConfig.doctor.name}
              </h2>
              <p className="mt-1 text-sm text-cyan-200/90 font-medium">
                {hospitalConfig.doctor.designation}
              </p>
              <p className="mt-4 text-xs text-neutral-400 leading-relaxed max-w-xs">
                {hospitalConfig.contact.addressLine1}, {hospitalConfig.contact.addressLine2}
              </p>
            </div>
          </div>

          {/* Factual highlight cards */}
          <div ref={cardsRef} className="mt-6 w-full grid grid-cols-2 sm:grid-cols-4 gap-3">
            {factualHighlights.map((c) => (
              <div
                key={c.title}
                className="float-card glass-panel rounded-2xl p-3.5 border border-white/10 flex flex-col gap-1.5"
              >
                <span className="text-cyan-400" aria-hidden="true">{c.icon}</span>
                <span className="font-display font-bold text-sm text-white leading-tight">{c.title}</span>
                <span className="text-[10px] font-mono-hud text-neutral-400">{c.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
