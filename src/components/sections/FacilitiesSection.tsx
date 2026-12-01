/**
 * FacilitiesSection.tsx  –  Genuine Bhagat Hospital Facilities Gallery
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, ImageIcon } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const FacilitiesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const facilities = hospitalConfig.facilities;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { x: 45, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.fac-tab'),
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const fac = facilities[active];

  return (
    <section ref={sectionRef} id="facilities" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[400px]"
          style={{ background: 'radial-gradient(circle, rgba(0,60,160,0.14) 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,60 Q720,0 1440,60" stroke="rgba(0,200,255,0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-14">
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-6 h-px bg-cyan-400" />
            HOSPITAL FACILITIES
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight max-w-2xl">
            Prepared for Verified<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
              Hospital Photography.
            </span>
          </h2>
          <p className="text-neutral-400 mt-4 text-base max-w-lg">
            Dedicated gallery slots for genuine photographs of Bhagat Hospital’s consultation, waiting, and examination spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-3">
            {facilities.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(i)}
                className={`fac-tab text-left p-5 rounded-2xl border transition-all group flex items-start gap-4 ${
                  active === i
                    ? 'glass-panel-glow border-cyan-400/40'
                    : 'glass-panel border-white/10 hover:border-white/25'
                }`}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 bg-cyan-400/10 border border-cyan-400/30">
                  <span className="text-[11px] font-mono-hud font-bold text-cyan-300">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="font-display font-semibold text-white text-sm mb-1">{f.name}</div>
                  <div className="text-neutral-400 text-xs leading-relaxed line-clamp-2">{f.description}</div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 transition-all mt-1 flex-shrink-0 ${
                    active === i ? 'translate-x-1 text-cyan-400' : 'text-neutral-600'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div ref={panelRef} className="lg:col-span-3">
            <div
              className="relative rounded-3xl overflow-hidden h-full min-h-[380px] border border-cyan-400/30"
              style={{ boxShadow: '0 0 50px rgba(0,180,255,0.14)' }}
            >
              <div
                className="relative h-full min-h-[380px] p-8 flex flex-col justify-between"
                style={{ background: 'linear-gradient(145deg, rgba(3,10,25,0.96) 0%, rgba(5,18,42,0.92) 100%)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono-hud text-cyan-400 tracking-widest">
                    {fac.code} &middot; {fac.category.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-mono-hud text-neutral-500">
                    {active + 1} / {facilities.length}
                  </span>
                </div>

                {fac.imageSrc ? (
                  <div className="my-6 overflow-hidden rounded-2xl border border-white/10 aspect-[16/9]">
                    <img
                      src={fac.imageSrc}
                      alt={fac.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="my-6 flex-1 rounded-2xl border border-dashed border-cyan-400/30 bg-white/[0.02] flex flex-col items-center justify-center p-8 text-center">
                    <ImageIcon className="w-10 h-10 text-cyan-400/70 mb-3" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">Verified Photograph Pending</p>
                    <p className="mt-1.5 max-w-sm text-xs text-neutral-400 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="font-display font-bold text-xl text-white">{fac.name}</h3>
                  <p className="mt-1 text-xs text-neutral-400">{fac.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
