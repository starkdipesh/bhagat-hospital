/**
 * StatsSection.tsx  –  Section 4: Animated Hospital Statistics
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50, suffix: '+', label: 'Hospital Beds', sub: 'Full capacity inpatient care' },
  { value: 1, suffix: '+', label: 'Expert Doctors', sub: 'Across all specialties' },
  { value: 500,   suffix: '+', label: 'Happy Patients', sub: 'Lives touched since 2010' },
  { value: 25,  suffix: '+', label: 'Years of Excellence', sub: 'Decades of healing' },
];

function CountUp({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCurrent(Math.round(target * eased));
      if (elapsed < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, target]);

  return <>{current}{suffix}</>;
}

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => setStarted(true),
      });
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.stat-card'),
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stats" className="relative py-24 md:py-32 overflow-hidden">
      {/* BG gradient */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,20,60,0.4) 50%, transparent 100%)' }} />
        {/* Curved separator */}
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,0 Q360,60 720,30 Q1080,0 1440,50" stroke="rgba(0,200,255,0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            OUR ACHIEVEMENTS
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">
            Numbers That Define <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Excellence.</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card relative group">
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(0,200,255,0.12) 0%, transparent 70%)' }} />

              <div className="glass-panel-glow rounded-3xl p-8 text-center flex flex-col items-center gap-3 relative overflow-hidden">
                {/* Background number ghost */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
                  <span className="font-display font-black text-[10rem] text-white leading-none">{stat.value}</span>
                </div>

                <div className="relative">
                  <div className="font-display font-black text-5xl sm:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-300">
                    <CountUp target={stat.value} suffix={stat.suffix} started={started} />
                  </div>
                  {/* Underline glow */}
                  <div className="mt-2 mx-auto w-12 h-0.5 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.8), transparent)' }} />
                </div>

                <div className="font-display font-semibold text-white text-base">{stat.label}</div>
                <div className="text-[11px] font-mono-hud text-neutral-400 tracking-wider">{stat.sub}</div>

                {/* Scan line deco */}
                <div className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.3), transparent)' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom HUD bar */}
        <div className="mt-8 glass-panel rounded-2xl px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[10px] font-mono-hud text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ALL METRICS VERIFIED · NABL ACCREDITED
          </div>
          <div className="text-[10px] font-mono-hud text-cyan-400">BHAGATHOSPITAL · BHUJ, GUJARAT · EST. 1994</div>
          <div className="text-[10px] font-mono-hud text-neutral-500">DATA AS OF 2024</div>
        </div>
      </div>
    </section>
  );
};
