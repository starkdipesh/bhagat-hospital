import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin, Phone, ShieldCheck, Activity } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenBooking: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onNavigate
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroStage1Ref = useRef<HTMLDivElement | null>(null);
  const heroStage2Ref = useRef<HTMLDivElement | null>(null);
  const telemetryBottomRef = useRef<HTMLDivElement | null>(null);
  const ecgPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage1 = heroStage1Ref.current;
    const stage2 = heroStage2Ref.current;
    const ecgPath = ecgPathRef.current;
    if (!section || !stage1 || !stage2) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const emitHeroProgress = (progress: number) => {
        window.dispatchEvent(new CustomEvent<number>('bhagat:hero-progress', {
          detail: progress,
        }));
      };

      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        // Initial setup
        gsap.set(stage1, { opacity: 1, scale: 1, y: 0 });
        gsap.set(stage2, { opacity: 0, scale: 0.95, y: 40 });

        if (ecgPath) {
          const pathLength = ecgPath.getTotalLength();
          ecgPath.style.strokeDasharray = `${pathLength}`;
          ecgPath.style.strokeDashoffset = `${pathLength}`;
          gsap.to(ecgPath, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.out',
            delay: 0.2
          });
        }

        // Entrance animation for Stage 1 headline
        const titleLines = stage1.querySelectorAll('.hero-anim-line');
        gsap.fromTo(titleLines, 
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, stagger: 0.12, ease: 'power3.out', delay: 0.1 }
        );

        // Pinned scrub timeline
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3.2}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              emitHeroProgress(self.progress);
            },
          },
        });

        // Step 1: Stage 1 dissolves as user scrolls down
        timeline.to(stage1, {
          opacity: 0,
          scale: 0.92,
          y: -50,
          duration: 0.35,
          ease: 'power1.in',
        }, 0.08);

        // Step 2: Stage 2 (The Medical Manifesto) emerges smoothly in the same pinned viewport
        timeline.fromTo(stage2, 
          { opacity: 0, scale: 0.94, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: 'power2.out' },
          0.40
        );

        // Telemetry cards staggered reveal
        const telemetryCards = stage2.querySelectorAll('.telemetry-card');
        timeline.fromTo(telemetryCards,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.3, ease: 'power2.out' },
          0.52
        );

        // Hold Manifesto in view, then fade toward section exit
        timeline.to(stage2, {
          opacity: 0.15,
          scale: 1.04,
          duration: 0.2,
          ease: 'power1.out'
        }, 0.88);

        return () => {
          emitHeroProgress(0);
        };
      });

      media.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          invalidateOnRefresh: true,
          onUpdate: (self) => emitHeroProgress(self.progress),
        });

        return () => {
          trigger.kill();
          emitHeroProgress(0);
        };
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-section relative w-full min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 md:px-8"
    >
      {/* Dynamic Ambient Cyan Glow Filter */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-25 filter blur-[120px] bg-gradient-to-tr from-cyan-600 via-sky-400 to-transparent" 
        aria-hidden="true" 
      />

      {/* Main Content Area */}
      <div className="relative w-full max-w-7xl mx-auto h-full flex flex-col justify-center min-h-[85vh] py-16">
        
        {/* ======================================================== */}
        {/* STAGE 1: HERO MONOLITH (THE ARCHITECTURE OF HEALING)     */}
        {/* ======================================================== */}
        <div ref={heroStage1Ref} className="hero-stage-1 flex flex-col items-start max-w-3xl z-20">
          
          {/* Eyebrow badge */}
          <div className="hero-anim-line flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono-hud text-hospital-brand tracking-[0.2em] mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-hospital-brand animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-hospital-brand -ml-3.5" />
            <span>01 // APEX HEALTHCARE INSTITUTION · EST. 1994</span>
          </div>

          {/* Huge Monolithic Headline (Igloo Style) */}
          <div className="space-y-1 mb-8">
            <h1 className="hero-anim-line font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tight leading-[0.94]">
              THE APEX OF
            </h1>
            <h1 className="hero-anim-line font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.94] text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-hospital-brand">
              MODERN MEDICINE.
            </h1>
          </div>

          {/* Subtitle / Positioning copy */}
          <p className="hero-anim-line text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-2xl mb-10">
            Bhagat Hospital is a premier multi-specialty institution in Bhuj, Gujarat — pioneering precision diagnosis, acute fever triage, and 24/7 continuous inpatient care under Chief Physician <strong className="text-white font-medium">Dr. Ramesh Bhagat</strong>.
          </p>

          {/* Primary Action Buttons */}
          <div className="hero-anim-line flex flex-wrap items-center gap-4 mb-12">
            <button
              onClick={() => {
                medicalAudio.playClick();
                onOpenBooking();
              }}
              onMouseEnter={() => medicalAudio.playHover()}
              data-cursor="APPOINTMENT"
              className="px-6 py-3.5 rounded-full bg-white text-black font-mono-hud text-xs font-bold tracking-widest hover:bg-hospital-brand hover:text-black transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(56,189,248,0.6)] flex items-center gap-2 group"
            >
              <span>BOOK AN APPOINTMENT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <a
              href="tel:+917069232432"
              onClick={() => medicalAudio.playClick()}
              onMouseEnter={() => medicalAudio.playHover()}
              data-cursor="CALL"
              className="px-6 py-3.5 rounded-full bg-white/5 border border-white/15 text-white font-mono-hud text-xs tracking-widest hover:border-hospital-brand hover:bg-white/10 transition-all flex items-center gap-2.5 backdrop-blur-md"
            >
              <Phone className="w-3.5 h-3.5 text-hospital-brand" />
              <span>+91 70692 32432</span>
            </a>
          </div>

          {/* Quick Doctor & Facility Tagline */}
          <div className="hero-anim-line flex flex-wrap items-center gap-4 text-xs font-mono-hud text-neutral-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-hospital-brand" />
              <span>DR. RAMESH BHAGAT · CONSULTANT PHYSICIAN</span>
            </span>
            <span className="text-white/20">/</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-hospital-brand" />
              <span>ASHIRWAD PLAZA, BHUJ, GUJARAT</span>
            </span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* STAGE 2: THE MEDICAL MANIFESTO & CLINICAL TELEMETRY       */}
        {/* (Reveals seamlessly during scroll, Igloo disassembly)    */}
        {/* ======================================================== */}
        <div 
          ref={heroStage2Ref} 
          className="hero-stage-2 absolute inset-0 flex flex-col justify-center items-start max-w-4xl z-20 pointer-events-auto"
        >
          {/* Section Chapter Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-hospital-brand/30 text-[11px] font-mono-hud text-hospital-brand tracking-[0.2em] mb-6 backdrop-blur-md">
            <Activity className="w-3.5 h-3.5 text-hospital-brand animate-pulse" />
            <span>02 // THE CLINICAL MANIFESTO</span>
          </div>

          {/* Massive Typography Statement (Igloo Scrubbed Narrative) */}
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.02] mb-6">
            WHERE SURGICAL MASTERY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-hospital-brand via-sky-300 to-white">
              MEETS UNWAVERING EMPATHY.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-neutral-300 font-light max-w-3xl leading-relaxed mb-10">
            From acute outpatient diagnosis and fever triage to continuous high-dependency inpatient recovery — every heartbeat is safeguarded by 30+ years of dedicated clinical science.
          </p>

          {/* 4 Floating Telemetry HUD Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {[
              {
                idx: '01',
                metric: '30+ YEARS',
                label: 'CLINICAL HERITAGE',
                desc: 'Continuous physician care in Kutch'
              },
              {
                idx: '02',
                metric: '150,000+',
                label: 'LIVES RESTORED',
                desc: 'Documented patient consultations'
              },
              {
                idx: '03',
                metric: '99.4%',
                label: 'PRECISION INDEX',
                desc: 'Rigorous diagnostic accuracy'
              },
              {
                idx: '04',
                metric: '24/7/365',
                label: 'EMERGENCY APEX',
                desc: 'Active trauma & inpatient care'
              }
            ].map((stat) => (
              <div 
                key={stat.idx}
                className="telemetry-card glass-panel p-4 rounded-2xl border border-white/10 hover:border-hospital-brand/50 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between text-[10px] font-mono-hud text-neutral-400 mb-2">
                  <span>METRIC // {stat.idx}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-hospital-brand opacity-60 group-hover:opacity-100" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
                  {stat.metric}
                </div>
                <div className="text-[10px] font-mono-hud text-hospital-brand font-bold tracking-widest uppercase mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-neutral-400 leading-tight">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* BOTTOM TELEMETRY FOOTER HUD                              */}
      {/* ======================================================== */}
      <div 
        ref={telemetryBottomRef}
        className="absolute bottom-6 left-0 right-0 px-6 md:px-12 flex items-center justify-between pointer-events-none z-30 font-mono-hud text-[10px] text-neutral-400 tracking-widest"
      >
        <div className="hidden md:flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LAT 23.2420° N // LON 69.6669° E</span>
          <span className="text-white/20">|</span>
          <span>ELEVATION: 110M</span>
        </div>

        {/* Center Scroll Indicator Button */}
        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="pointer-events-auto flex flex-col items-center gap-2 hover:text-white transition-colors group cursor-pointer"
        >
          <span className="text-[9px] tracking-[0.25em] text-neutral-400 group-hover:text-hospital-brand transition-colors">
            SCROLL TO EXPLORE
          </span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-hospital-brand transition-colors">
            <span className="w-1 h-2 rounded-full bg-hospital-brand animate-bounce" />
          </div>
        </button>

        <div className="hidden md:flex items-center gap-3">
          <span>BHUJ, GUJARAT</span>
          <span className="text-white/20">|</span>
          <span className="text-hospital-brand font-bold">ALL SYSTEMS NOMINAL</span>
        </div>
      </div>
    </section>
  );
};
