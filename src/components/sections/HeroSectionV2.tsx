/**
 * HeroSectionV2.tsx  –  BHAGATHOSPITAL premium cinematic hero
 * Section 1: "CARE, REIMAGINED."
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play, ShieldCheck, Clock, Users, Heart } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

interface HeroV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const floatCards = [
  { icon: <Users className="w-5 h-5" />, title: '1+', sub: 'Expert Doctors' },
  { icon: <ShieldCheck className="w-5 h-5" />, title: '50+', sub: 'Hospital Beds' },
  { icon: <Clock className="w-5 h-5" />, title: '24 / 7', sub: 'Emergency Care' },
  { icon: <Heart className="w-5 h-5" />, title: '500+', sub: 'Happy Patients' },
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
      // Initial entrance
      gsap.fromTo(
        headRef.current!.querySelectorAll('.hero2-line'),
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.14, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.85 });
      gsap.fromTo(
        cardsRef.current!.querySelectorAll('.float-card'),
        { y: 40, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.4)', delay: 1.0 }
      );
      // Cross pulsing glow
      gsap.to(crossRef.current, {
        boxShadow: '0 0 60px 20px rgba(0,240,255,0.55), 0 0 120px 40px rgba(0,180,255,0.25)',
        duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
      // Building parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: (s) => {
          gsap.set(buildingRef.current, { y: s.progress * -60 });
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
      {/* ── ambient radial glows ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute top-[-10%] left-[30%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,180,255,0.18) 0%, transparent 68%)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 right-[5%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,80,200,0.22) 0%, transparent 68%)', filter: 'blur(80px)' }} />
        {/* Curved separator line */}
        <svg className="absolute bottom-0 left-0 w-full h-10 sm:h-14 md:h-16 lg:h-20" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,40 Q360,0 720,40 Q1080,80 1440,40 L1440,80 L0,80 Z" fill="rgba(0,20,40,0.6)" />
          <path d="M0,40 Q360,0 720,40 Q1080,80 1440,40" stroke="rgba(0,200,255,0.3)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* ── LEFT: headline + CTAs ── */}
        <div className="flex flex-col gap-5 lg:gap-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] flex-wrap">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
            BHAGATHOSPITAL · BHUJ, GUJARAT · EST. 1994
          </div>

          {/* Main headline */}
          <div ref={headRef} className="space-y-1 overflow-hidden">
            <h1 className="hero2-line font-display font-bold tracking-tight leading-[0.92] text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[5.2rem] text-white">
              CARE,
            </h1>
            <h1 className="hero2-line font-display font-bold tracking-tight leading-[0.92] text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[5.2rem] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-white">
              REIMAGINED.
            </h1>
          </div>

          {/* Subtitle */}
          <p ref={subRef} className="text-neutral-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
            Advanced Care. Human Connection. A Healthier Tomorrow.<br />
            <span className="text-neutral-500 text-xs sm:text-sm">
              Multi-specialty precision medicine under Chief Physician Dr. Ramesh Bhagat.
            </span>
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
            <button
              onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
              onMouseEnter={() => medicalAudio.playHover()}
              className="group flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-[10px] sm:text-xs font-bold tracking-widest shadow-[0_0_30px_rgba(0,200,255,0.5)] hover:shadow-[0_0_50px_rgba(0,200,255,0.75)] transition-all hover:-translate-y-0.5"
            >
              <span>BOOK APPOINTMENT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="group flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-mono-hud text-[10px] sm:text-xs tracking-widest hover:border-cyan-400 hover:bg-white/10 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
              <span>EXPLORE</span>
            </button>
          </div>
        </div>

        {/* ── RIGHT: 3D hospital + cross glow + float cards ── */}
        <div className="relative flex flex-col items-center justify-center min-h-[320px] sm:min-h-[400px] lg:min-h-[480px]">
          {/* Hospital building illustration */}
          <div ref={buildingRef} className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px] mx-auto">
            {/* Glow base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-20 sm:h-24 rounded-full"
              style={{ background: 'radial-gradient(ellipse, rgba(0,200,255,0.35) 0%, transparent 70%)', filter: 'blur(24px)' }} />

            {/* SVG Hospital Building */}
            <svg viewBox="0 0 540 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-[0_0_40px_rgba(0,180,255,0.4)]">
              <ellipse cx="270" cy="80" rx="200" ry="60" fill="rgba(0,160,255,0.08)" />
              <rect x="80" y="140" width="380" height="260" rx="8" fill="rgba(8,20,40,0.95)" />
              <rect x="80" y="140" width="380" height="260" rx="8" stroke="rgba(0,200,255,0.3)" strokeWidth="1.5" />
              <rect x="190" y="60" width="160" height="90" rx="6" fill="rgba(10,25,50,0.95)" stroke="rgba(0,200,255,0.4)" strokeWidth="1.5" />
              <rect x="230" y="20" width="80" height="50" rx="4" fill="rgba(5,15,30,0.95)" stroke="rgba(0,200,255,0.5)" strokeWidth="1" />
              <circle cx="270" cy="38" r="14" fill="none" stroke="rgba(0,220,255,0.6)" strokeWidth="1.5" />
              <line x1="270" y1="27" x2="270" y2="49" stroke="rgba(0,220,255,0.6)" strokeWidth="1.5" />
              <line x1="259" y1="38" x2="281" y2="38" stroke="rgba(0,220,255,0.6)" strokeWidth="1.5" />
              {[...Array(5)].map((_, row) =>
                [...Array(8)].map((_, col) => (
                  <rect key={`w${row}-${col}`} x={96 + col * 46} y={158 + row * 46} width={28} height={22} rx="2"
                    fill={(row + col) % 3 !== 0 ? 'rgba(0,180,255,0.18)' : 'rgba(0,100,180,0.08)'}
                    stroke="rgba(0,200,255,0.2)" strokeWidth="0.5" />
                ))
              )}
              {[...Array(2)].map((_, row) =>
                [...Array(4)].map((_, col) => (
                  <rect key={`tw${row}-${col}`} x={202 + col * 36} y={72 + row * 32} width={22} height={18} rx="2"
                    fill="rgba(0,180,255,0.22)" stroke="rgba(0,220,255,0.3)" strokeWidth="0.5" />
                ))
              )}
              <rect x="200" y="360" width="140" height="40" rx="2" fill="rgba(0,10,25,0.9)" stroke="rgba(0,200,255,0.25)" strokeWidth="1" />
              <line x1="80" y1="400" x2="460" y2="400" stroke="rgba(0,200,255,0.2)" strokeWidth="1" />
              <text x="270" y="135" textAnchor="middle" fill="rgba(0,220,255,0.7)" fontSize="11" fontFamily="monospace" letterSpacing="4">BHAGATHOSPITAL</text>
              {[...Array(8)].map((_, i) => (
                <line key={`sl${i}`} x1="80" y1={160 + i * 30} x2="460" y2={160 + i * 30}
                  stroke="rgba(0,200,255,0.03)" strokeWidth="0.5" />
              ))}
            </svg>

            {/* Medical cross glow orb */}
            <div ref={crossRef} className="absolute top-[10%] right-[-6%] sm:right-[-8%] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(0,20,50,0.8)',
                border: '1.5px solid rgba(0,220,255,0.6)',
                boxShadow: '0 0 30px 10px rgba(0,200,255,0.4)',
              }}
            >
              <svg viewBox="0 0 32 32" className="w-6 h-6 sm:w-8 sm:h-8" fill="none">
                <rect x="13" y="4" width="6" height="24" rx="2" fill="rgba(0,220,255,0.9)" />
                <rect x="4" y="13" width="24" height="6" rx="2" fill="rgba(0,220,255,0.9)" />
              </svg>
            </div>

            {/* Orbit rings */}
            <div className="absolute top-[8%] right-[-10%] sm:right-[-12%] w-24 h-24 sm:w-28 sm:h-28 rounded-full"
              style={{ border: '1px solid rgba(0,200,255,0.2)', animation: 'spin 12s linear infinite' }} />
            <div className="absolute top-[14%] right-[-4%] sm:right-[-6%] w-14 h-14 sm:w-16 sm:h-16 rounded-full"
              style={{ border: '1px dashed rgba(0,200,255,0.15)', animation: 'spin 8s linear infinite reverse' }} />
          </div>

          {/* Float cards row */}
          <div ref={cardsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-[420px] sm:max-w-[520px] mt-5 sm:mt-6">
            {floatCards.map((card, i) => (
              <div key={i} className="float-card glass-panel-glow p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl flex flex-col items-center gap-1 sm:gap-1.5 text-center cursor-default">
                <span className="text-cyan-400">{card.icon}</span>
                <span className="font-display font-bold text-white text-base sm:text-lg leading-tight">{card.title}</span>
                <span className="text-[9px] sm:text-[10px] font-mono-hud text-neutral-400">{card.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-20" onClick={() => onNavigate('about')}>
        <span className="text-[9px] font-mono-hud text-cyan-400 tracking-[0.3em]">SCROLL</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <span className="w-1 h-2 rounded-full bg-cyan-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
