/**
 * AboutSection.tsx  –  Section 2: Trusted Healthcare for a Healthier Life
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  'Precision Diagnostic Technology',
  'Compassionate Patient-Centered Care',
  '30+ Years of Clinical Excellence',
  'Round-the-Clock Emergency Response',
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const imageRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { x: -60, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
      gsap.fromTo(imageRef.current, { x: 60, opacity: 0, scale: 0.95 }, {
        x: 0, opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.pillar-item'),
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', once: true }, delay: 0.3 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section transition curve top */}
      <div className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden leading-none" aria-hidden>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-8 sm:h-11 md:h-14 lg:h-[60px]">
          <path d="M0,0 Q720,60 1440,0 L1440,0 L0,0 Z" fill="rgba(0,10,25,0.4)" />
          <path d="M0,0 Q720,60 1440,0" stroke="rgba(0,200,255,0.2)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      {/* Background accent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full -translate-y-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(0,100,200,0.14) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text side */}
        <div ref={textRef} className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em]">
            <span className="w-6 h-px bg-cyan-400" />
            ABOUT US
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.6rem] text-white leading-tight tracking-tight">
            Trusted Healthcare<br />
            for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Healthier Life.</span>
          </h2>
          <p className="text-neutral-300 leading-relaxed text-base sm:text-lg max-w-lg">
            At BHAGATHOSPITAL, we are committed to providing world-class medical care with compassion,
            innovation and excellence. Our state-of-the-art infrastructure combined with an expert team
            of doctors ensures every patient receives the finest care.
          </p>
          <ul className="flex flex-col gap-3">
            {pillars.map((p, i) => (
              <li key={i} className="pillar-item flex items-center gap-3 text-sm text-neutral-300">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
          <button className="self-start flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-400/40 bg-cyan-400/5 text-cyan-300 font-mono-hud text-xs tracking-widest hover:bg-cyan-400/15 hover:border-cyan-400 transition-all group">
            <span>KNOW MORE</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Image side */}
        <div ref={imageRef} className="relative">
          {/* Animated glowing frame */}
          <div className="relative rounded-3xl overflow-hidden"
            style={{ border: '1.5px solid rgba(0,200,255,0.3)', boxShadow: '0 0 60px rgba(0,180,255,0.2), inset 0 0 40px rgba(0,100,255,0.05)' }}>
            {/* Inner glowing border */}
            <div className="absolute inset-[6px] rounded-[20px] pointer-events-none z-10"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }} />

            {/* Surgical room SVG illustration */}
            <div className="relative bg-gradient-to-br from-[#030d1a] via-[#071428] to-[#040c1c] h-[420px] flex items-center justify-center overflow-hidden">
              {/* OR room background grid */}
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'linear-gradient(rgba(0,200,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

              {/* OR SVG */}
              <svg viewBox="0 0 500 380" className="w-full max-w-[480px] opacity-90" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Room walls */}
                <rect x="10" y="10" width="480" height="360" rx="6" fill="rgba(5,15,35,0.8)" stroke="rgba(0,160,220,0.2)" strokeWidth="1" />
                {/* Ceiling lights */}
                <ellipse cx="250" cy="30" rx="80" ry="12" fill="rgba(255,255,255,0.08)" />
                <ellipse cx="250" cy="30" rx="40" ry="6" fill="rgba(255,255,255,0.15)" />
                {/* OR table */}
                <rect x="150" y="200" width="200" height="40" rx="6" fill="rgba(20,50,90,0.8)" stroke="rgba(0,180,255,0.4)" strokeWidth="1.5" />
                <rect x="220" y="240" width="12" height="60" fill="rgba(0,120,200,0.5)" />
                <rect x="268" y="240" width="12" height="60" fill="rgba(0,120,200,0.5)" />
                {/* Monitor screens */}
                <rect x="60" y="120" width="100" height="70" rx="4" fill="rgba(0,10,30,0.9)" stroke="rgba(0,200,255,0.4)" strokeWidth="1" />
                <path d="M70,170 L80,145 L90,165 L100,138 L110,158 L120,145 L130,155 L150,155" stroke="#00f0ff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                {/* Monitor 2 */}
                <rect x="340" y="120" width="100" height="70" rx="4" fill="rgba(0,10,30,0.9)" stroke="rgba(0,200,255,0.4)" strokeWidth="1" />
                <rect x="355" y="135" width="70" height="10" rx="2" fill="rgba(0,180,255,0.2)" />
                <rect x="355" y="150" width="50" height="8" rx="2" fill="rgba(0,180,255,0.15)" />
                <rect x="355" y="163" width="60" height="8" rx="2" fill="rgba(0,180,255,0.1)" />
                {/* Overhead surgical light */}
                <ellipse cx="250" cy="80" rx="55" ry="22" fill="rgba(0,180,255,0.1)" stroke="rgba(0,200,255,0.4)" strokeWidth="1.5" />
                <ellipse cx="250" cy="80" rx="30" ry="12" fill="rgba(255,255,255,0.12)" />
                <line x1="250" y1="58" x2="250" y2="30" stroke="rgba(0,200,255,0.3)" strokeWidth="2" />
                {/* IV stand */}
                <line x1="420" y1="300" x2="420" y2="150" stroke="rgba(100,180,220,0.4)" strokeWidth="2" />
                <ellipse cx="420" cy="148" rx="20" ry="8" fill="rgba(0,120,200,0.3)" stroke="rgba(0,180,255,0.3)" strokeWidth="1" />
                {/* Floor reflection */}
                <rect x="10" y="300" width="480" height="70" fill="rgba(0,10,30,0.4)" />
                <line x1="250" y1="300" x2="250" y2="370" stroke="rgba(0,180,255,0.1)" strokeWidth="80" />
              </svg>

              {/* Corner HUD elements */}
              <div className="absolute top-4 left-4 text-[9px] font-mono-hud text-cyan-400 opacity-60">
                OR-01 // STERILE FIELD ACTIVE
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[9px] font-mono-hud text-emerald-400 opacity-60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEMS NOMINAL
              </div>
            </div>
          </div>

          {/* Floating stat badge */}
          <div className="absolute -bottom-6 -left-6 glass-panel-glow px-5 py-4 rounded-2xl">
            <div className="text-2xl font-display font-bold text-white">25+</div>
            <div className="text-[10px] font-mono-hud text-cyan-400">YEARS OF EXCELLENCE</div>
          </div>

          {/* Top-right floating badge */}
          <div className="absolute -top-4 -right-4 glass-panel-glow px-4 py-3 rounded-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono-hud text-white">NABL ACCREDITED</span>
          </div>
        </div>
      </div>
    </section>
  );
};
