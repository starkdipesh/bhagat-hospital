/**
 * DepartmentsSection.tsx  –  Section 3: Comprehensive Care. Under One Roof.
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const depts = [
  {
    name: 'General Medicine',
    code: 'GM-01',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="20" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
        <rect x="20" y="10" width="8" height="28" rx="2" fill="rgba(0,200,255,0.8)" />
        <rect x="10" y="20" width="28" height="8" rx="2" fill="rgba(0,200,255,0.8)" />
      </svg>
    ),
    desc: 'Comprehensive primary care & diagnosis',
  },
  {
    name: 'Cardiology',
    code: 'CA-02',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 40 C24 40 8 28 8 18 C8 13 12 9 17 9 C20 9 22.5 10.5 24 12.5 C25.5 10.5 28 9 31 9 C36 9 40 13 40 18 C40 28 24 40 24 40Z" fill="rgba(239,68,68,0.6)" stroke="rgba(255,120,120,0.8)" strokeWidth="1.5" />
        <path d="M4,22 L10,22 L14,15 L18,29 L22,19 L25,25 L28,22 L44,22" stroke="rgba(0,220,255,0.9)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    desc: 'Advanced heart care & interventional cardiology',
  },
  {
    name: 'Neurology',
    code: 'NE-03',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="24" cy="22" rx="14" ry="12" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" fill="rgba(0,100,200,0.15)" />
        <line x1="24" y1="10" x2="24" y2="34" stroke="rgba(0,200,255,0.6)" strokeWidth="1" />
        <line x1="10" y1="22" x2="38" y2="22" stroke="rgba(0,200,255,0.6)" strokeWidth="1" />
        <path d="M14,15 Q24,8 34,15" stroke="rgba(0,220,255,0.7)" strokeWidth="1.5" fill="none" />
        <path d="M14,29 Q24,36 34,29" stroke="rgba(0,220,255,0.7)" strokeWidth="1.5" fill="none" />
        <circle cx="24" cy="38" r="4" fill="rgba(0,180,255,0.4)" stroke="rgba(0,220,255,0.6)" strokeWidth="1" />
      </svg>
    ),
    desc: 'Brain & spine disorders, stroke management',
  },
  {
    name: 'Orthopedics',
    code: 'OR-04',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="6" width="4" height="36" rx="2" fill="rgba(0,200,255,0.7)" />
        <ellipse cx="24" cy="12" rx="8" ry="6" fill="rgba(0,120,200,0.4)" stroke="rgba(0,200,255,0.5)" strokeWidth="1" />
        <ellipse cx="24" cy="36" rx="8" ry="6" fill="rgba(0,120,200,0.4)" stroke="rgba(0,200,255,0.5)" strokeWidth="1" />
        <line x1="14" y1="24" x2="20" y2="24" stroke="rgba(0,200,255,0.6)" strokeWidth="2" />
        <line x1="28" y1="24" x2="34" y2="24" stroke="rgba(0,200,255,0.6)" strokeWidth="2" />
      </svg>
    ),
    desc: 'Joint replacement, fractures & sports medicine',
  },
  {
    name: 'Gynecology',
    code: 'GY-05',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="18" r="10" stroke="rgba(236,72,153,0.7)" strokeWidth="1.5" fill="rgba(236,72,153,0.1)" />
        <line x1="24" y1="28" x2="24" y2="38" stroke="rgba(236,72,153,0.6)" strokeWidth="2" />
        <line x1="18" y1="34" x2="30" y2="34" stroke="rgba(236,72,153,0.6)" strokeWidth="2" />
        <circle cx="24" cy="18" r="4" fill="rgba(236,72,153,0.5)" />
      </svg>
    ),
    desc: "Women's health, maternity & reproductive care",
  },
  {
    name: 'Pediatrics',
    code: 'PE-06',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="16" r="8" stroke="rgba(251,191,36,0.7)" strokeWidth="1.5" fill="rgba(251,191,36,0.1)" />
        <path d="M14,36 C14,30 18,26 24,26 C30,26 34,30 34,36" stroke="rgba(251,191,36,0.6)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.5" fill="rgba(251,191,36,0.8)" />
        <circle cx="28" cy="14" r="1.5" fill="rgba(251,191,36,0.8)" />
        <path d="M20,20 Q24,24 28,20" stroke="rgba(251,191,36,0.8)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    desc: 'Child healthcare from newborn to adolescence',
  },
  {
    name: 'Oncology',
    code: 'ON-07',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="12" stroke="rgba(167,139,250,0.7)" strokeWidth="1.5" fill="rgba(167,139,250,0.08)" />
        <circle cx="24" cy="24" r="6" stroke="rgba(167,139,250,0.9)" strokeWidth="1" fill="rgba(167,139,250,0.2)" />
        <line x1="24" y1="8" x2="24" y2="14" stroke="rgba(167,139,250,0.6)" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="34" x2="24" y2="40" stroke="rgba(167,139,250,0.6)" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="24" x2="14" y2="24" stroke="rgba(167,139,250,0.6)" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="24" x2="40" y2="24" stroke="rgba(167,139,250,0.6)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    desc: 'Comprehensive cancer diagnosis & treatment',
  },
];

export const DepartmentsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.dept-card'),
        { y: 50, opacity: 0, scale: 0.93 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="departments" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section BG decoration */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, rgba(0,80,180,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        {/* Top separator */}
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,60 Q720,0 1440,60" stroke="rgba(0,200,255,0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            OUR DEPARTMENTS
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight">
            Comprehensive Care.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Under One Roof.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {depts.map((dept, i) => (
            <div
              key={i}
              className="dept-card glass-panel-glow p-6 rounded-2xl flex flex-col gap-4 group cursor-pointer hover:-translate-y-1.5 transition-transform"
            >
              {/* Icon with glow halo */}
              <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(0,20,50,0.6)', border: '1px solid rgba(0,200,255,0.2)' }}>
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'radial-gradient(circle, rgba(0,200,255,0.2) 0%, transparent 70%)' }} />
                {dept.icon}
              </div>
              {/* Info */}
              <div>
                <div className="text-[9px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-1">{dept.code}</div>
                <h3 className="font-display font-semibold text-white text-lg leading-tight mb-2">{dept.name}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{dept.desc}</p>
              </div>
              {/* Hover indicator */}
              <div className="mt-auto flex items-center gap-1.5 text-[10px] font-mono-hud text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="w-4 h-px bg-cyan-400" />
                EXPLORE
              </div>
            </div>
          ))}

          {/* Span card: 3D human body teaser */}
          <div className="dept-card glass-panel col-span-1 sm:col-span-2 lg:col-span-4 rounded-2xl overflow-hidden relative h-32 flex items-center px-8 gap-6"
            style={{ background: 'linear-gradient(90deg, rgba(0,10,30,0.8) 0%, rgba(0,30,70,0.5) 50%, rgba(0,10,30,0.8) 100%)', border: '1px solid rgba(0,200,255,0.15)' }}>
            <div className="flex-1">
              <div className="text-[10px] font-mono-hud text-cyan-400 mb-1">MULTIDISCIPLINARY</div>
              <div className="font-display font-semibold text-white text-xl">Every specialty. One seamless experience.</div>
            </div>
            <div className="text-[10px] font-mono-hud text-neutral-500 hidden md:block">7 DEPARTMENTS · 200+ EXPERTS · 24/7 ACTIVE</div>
            {/* Scan line decoration */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
              style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,200,255,0.1) 3px, rgba(0,200,255,0.1) 4px)' }} />
          </div>
        </div>
      </div>
    </section>
  );
};
