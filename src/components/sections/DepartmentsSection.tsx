/**
 * DepartmentsSection.tsx  –  Consultant Physician Medical Services (Configurable)
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Stethoscope,
  ShieldCheck,
  Thermometer,
  Activity,
  HeartPulse,
  ClipboardCheck,
} from 'lucide-react';
import { hospitalConfig, type ServiceItem } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<ServiceItem['iconName'], React.ReactNode> = {
  stethoscope: <Stethoscope className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
  shield: <ShieldCheck className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
  thermometer: <Thermometer className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
  activity: <Activity className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
  heartPulse: <HeartPulse className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
  clipboard: <ClipboardCheck className="w-6 h-6 text-cyan-300" aria-hidden="true" />,
};

export const DepartmentsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.dept-card'),
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, rgba(0,80,180,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,60 Q720,0 1440,60" stroke="rgba(0,200,255,0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            MEDICAL SERVICES
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight">
            Focused Care by Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
              Consultant Physician.
            </span>
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-neutral-400">
            Consultations and ongoing medical guidance provided by {hospitalConfig.doctor.name} at {hospitalConfig.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitalConfig.services.map((service) => (
            <article
              key={service.id}
              className="dept-card glass-panel-glow rounded-3xl p-7 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                    {iconMap[service.iconName]}
                  </div>
                  <span className="text-[10px] font-mono-hud text-cyan-400/70 tracking-widest">
                    {service.code}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white">
                  {service.name}
                </h3>
                <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="pt-3 border-t border-white/8 text-[10px] font-mono-hud text-neutral-500 tracking-wider">
                CONSULTANT PHYSICIAN CARE
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
