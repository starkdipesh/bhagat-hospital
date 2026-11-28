/**
 * FacilitiesSection.tsx  –  Section 6: World-Class Facilities
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    name: 'Advanced ICU',
    code: 'FA-01',
    desc: 'State-of-the-art intensive care with 24/7 monitoring and life support systems.',
    color: 'rgba(0,200,255,0.7)',
  },
  {
    name: 'Modular Operation Theatres',
    code: 'FA-02',
    desc: 'Laminar airflow OTs with robotic-assist capability and intraoperative imaging.',
    color: 'rgba(251,191,36,0.7)',
  },
  {
    name: 'Digital Diagnostics',
    code: 'FA-03',
    desc: 'High-resolution MRI, CT, PET scans and AI-powered pathology reporting.',
    color: 'rgba(167,139,250,0.7)',
  },
  {
    name: '24/7 Pharmacy',
    code: 'FA-04',
    desc: 'Full-service in-house pharmacy with automated dispensing and expert pharmacists.',
    color: 'rgba(52,211,153,0.7)',
  },
];

export const FacilitiesSection: React.FC = () => {
  const sectionRef  = useRef<HTMLElement>(null);
  const panelRef    = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(panelRef.current, { x: 60, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.fac-tab'),
        { x: -40, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.1, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const fac = facilities[active];

  return (
    <section ref={sectionRef} id="facilities" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px]"
          style={{ background: 'radial-gradient(circle, rgba(0,60,160,0.14) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,60 Q720,0 1440,60" stroke="rgba(0,200,255,0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-6 h-px bg-cyan-400" />
            OUR FACILITIES
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight max-w-2xl">
            World-Class Facilities<br />
            for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Well-being.</span>
          </h2>
          <p className="text-neutral-400 mt-4 text-base max-w-lg">Advanced infrastructure and modern technology for the best care experience.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Tabs list */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {facilities.map((f, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`fac-tab text-left p-5 rounded-2xl border transition-all group flex items-start gap-4 ${
                  active === i
                    ? 'glass-panel-glow border-cyan-400/40'
                    : 'glass-panel border-white/8 hover:border-white/20'
                }`}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: `${f.color.replace('0.7)', '0.1)')}`, border: `1px solid ${f.color.replace('0.7)', '0.3)')}` }}>
                  <span className="text-[11px] font-mono-hud font-bold" style={{ color: f.color }}>{i + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="font-display font-semibold text-white text-sm mb-1">{f.name}</div>
                  <div className="text-neutral-400 text-xs leading-relaxed line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className={`w-4 h-4 transition-all mt-1 flex-shrink-0 ${active === i ? 'translate-x-1' : ''}`}
                  style={{ color: active === i ? fac.color : 'rgba(100,100,120,0.6)' }} />
              </button>
            ))}
          </div>

          {/* Visual panel */}
          <div ref={panelRef} className="lg:col-span-3">
            <div className="relative rounded-3xl overflow-hidden h-full min-h-[420px]"
              style={{ border: `1.5px solid ${fac.color.replace('0.7)', '0.3)')}`, boxShadow: `0 0 60px ${fac.color.replace('0.7)', '0.15)')}` }}>
              {/* Inner content */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(145deg, rgba(3,10,25,0.98) 0%, rgba(5,18,42,0.95) 100%)' }} />

              {/* Scan line grid */}
              <div className="absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: 'linear-gradient(rgba(0,200,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,1) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

              <div className="relative p-8 h-full flex flex-col justify-between min-h-[420px]">
                {/* Top HUD */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[9px] font-mono-hud" style={{ color: fac.color }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: fac.color }} />
                    {fac.code} // OPERATIONAL
                  </div>
                  <div className="text-[9px] font-mono-hud text-neutral-500">SYS.NOMINAL</div>
                </div>

                {/* Central facility illustration */}
                <div className="flex-1 flex items-center justify-center py-8">
                  <svg viewBox="0 0 400 280" className="w-full max-w-sm opacity-90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {active === 0 && (
                      /* ICU */
                      <>
                        <rect x="40" y="60" width="320" height="180" rx="8" fill="rgba(0,10,30,0.8)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                        {/* Patient bed */}
                        <rect x="100" y="130" width="200" height="30" rx="4" fill="rgba(20,50,90,0.8)" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1" />
                        <rect x="85" y="120" width="30" height="50" rx="4" fill="rgba(0,120,200,0.4)" />
                        {/* Monitors */}
                        <rect x="55" y="80" width="80" height="55" rx="3" fill="rgba(0,10,30,0.9)" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1" />
                        <path d="M62,118 L72,100 L80,112 L88,95 L96,108 L104,98 L112,110 L127,110" stroke="#00f0ff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                        {/* IV line */}
                        <circle cx="310" cy="90" r="15" fill="rgba(0,120,200,0.3)" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1" />
                        <line x1="310" y1="105" x2="310" y2="145" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1.5" />
                        <line x1="310" y1="145" x2="285" y2="155" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1.5" />
                      </>
                    )}
                    {active === 1 && (
                      /* OT */
                      <>
                        <rect x="40" y="40" width="320" height="210" rx="10" fill="rgba(0,8,22,0.9)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                        <ellipse cx="200" cy="80" rx="60" ry="20" fill="rgba(255,255,255,0.08)" />
                        <ellipse cx="200" cy="80" rx="30" ry="10" fill="rgba(255,255,255,0.14)" />
                        <line x1="200" y1="60" x2="200" y2="40" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="2" />
                        <rect x="130" y="150" width="140" height="30" rx="5" fill="rgba(20,50,80,0.8)" stroke={fac.color.replace('0.7)', '0.5)')} strokeWidth="1" />
                        {/* surgeon silhouette */}
                        <ellipse cx="145" cy="145" rx="12" ry="12" fill="rgba(50,80,120,0.7)" />
                        <rect x="137" y="157" width="16" height="30" rx="4" fill="rgba(240,245,255,0.6)" />
                        <ellipse cx="255" cy="145" rx="12" ry="12" fill="rgba(50,80,120,0.7)" />
                        <rect x="247" y="157" width="16" height="30" rx="4" fill="rgba(240,245,255,0.6)" />
                      </>
                    )}
                    {active === 2 && (
                      /* Diagnostics */
                      <>
                        <rect x="100" y="40" width="200" height="220" rx="10" fill="rgba(0,8,22,0.9)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                        <rect x="120" y="55" width="160" height="10" rx="2" fill={fac.color.replace('0.7)', '0.4)')} />
                        {/* MRI-style cross-section rings */}
                        {[0,1,2,3].map(i => (
                          <ellipse key={i} cx="200" cy="170" rx={30 + i * 20} ry={30 + i * 20} stroke={fac.color.replace('0.7)', `${0.5 - i * 0.1})`)} strokeWidth="1" fill="none" />
                        ))}
                        <ellipse cx="200" cy="170" rx="15" ry="15" fill={fac.color.replace('0.7)', '0.3)')} />
                        {/* readout lines */}
                        {[0,1,2].map(i => (
                          <rect key={i} x="130" y={80 + i * 18} width={80 + i * 20} height="8" rx="2" fill={fac.color.replace('0.7)', `${0.15 + i * 0.05})`)} />
                        ))}
                      </>
                    )}
                    {active === 3 && (
                      /* Pharmacy */
                      <>
                        <rect x="40" y="50" width="320" height="200" rx="8" fill="rgba(0,8,22,0.9)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                        {/* shelves */}
                        {[0,1,2].map(row => (
                          <g key={row}>
                            <line x1="60" y1={80 + row * 55} x2="340" y2={80 + row * 55} stroke={fac.color.replace('0.7)', '0.2)')} strokeWidth="1" />
                            {[0,1,2,3,4,5,6].map(col => (
                              <rect key={col} x={68 + col * 38} y={85 + row * 55} width={22} height={35} rx="3"
                                fill={`rgba(${col % 2 === 0 ? '52,211,153' : '0,180,255'},0.3)`} stroke={fac.color.replace('0.7)', '0.3)')} strokeWidth="0.5" />
                            ))}
                          </g>
                        ))}
                        {/* counter */}
                        <rect x="100" y="225" width="200" height="20" rx="4" fill="rgba(20,50,90,0.8)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                        <rect x="160" y="210" width="80" height="18" rx="3" fill="rgba(0,10,30,0.9)" stroke={fac.color.replace('0.7)', '0.4)')} strokeWidth="1" />
                      </>
                    )}
                  </svg>
                </div>

                {/* Bottom info */}
                <div>
                  <h3 className="font-display font-bold text-white text-2xl mb-2">{fac.name}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-5">{fac.desc}</p>
                  <button className="flex items-center gap-2 text-[11px] font-mono-hud tracking-widest transition-all group" style={{ color: fac.color }}>
                    EXPLORE FACILITY <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
