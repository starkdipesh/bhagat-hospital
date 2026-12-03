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
import { type ServiceItem } from '../../config/hospitalConfig';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<ServiceItem['iconName'], React.ReactNode> = {
  stethoscope: <Stethoscope className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
  shield: <ShieldCheck className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
  thermometer: <Thermometer className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
  activity: <Activity className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
  heartPulse: <HeartPulse className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
  clipboard: <ClipboardCheck className="w-4 h-4 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />,
};

export const DepartmentsSection: React.FC = () => {
  const { config: hospitalConfig } = useHospitalContent();
  const { sectionHeaders } = hospitalConfig;
  const activeServices = hospitalConfig.services.filter((s) => s.isActive !== false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.dept-card'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative overflow-x-clip py-12 md:py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/8">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{sectionHeaders.servicesEyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {sectionHeaders.servicesHeading}{' '}
            <span className="text-[#0f766e]">{sectionHeaders.servicesHeadingAccent}</span>
          </h2>
          <p className="mt-4 text-base text-[#5e554a]">
            {sectionHeaders.servicesSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeServices.map((service) => (
            <article
              key={service.id}
              className="dept-card min-w-0 rounded-xl p-5 bg-[#f7f4ee] border border-[#1f1b16]/8 hover:border-[#0f766e]/30 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/8 flex items-center justify-center">
                    {iconMap[service.iconName]}
                  </div>
                  <span className="font-mono text-xs text-[#7b7266]">
                    {service.code}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-lg text-[#1f1b16]">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm text-[#5e554a] leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#1f1b16]/8 text-xs text-[#7b7266]">
                Consultant physician care
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
