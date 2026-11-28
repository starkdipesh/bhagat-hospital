import React, { useEffect, useRef } from 'react';
import { Heart, Clock, ShieldCheck, Users, Activity, Sparkles, AlertCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NursingCollectiveSectionProps {
  skewStyle: React.CSSProperties;
}

export const NursingCollectiveSection: React.FC<NursingCollectiveSectionProps> = ({ skewStyle }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const careModelRef = useRef<HTMLDivElement | null>(null);
  const pillarsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const careModel = careModelRef.current;
    const pillars = pillarsRef.current;
    if (!section || !heading || !careModel || !pillars) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(heading,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          },
        );

        gsap.fromTo(careModel,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: careModel, start: 'top 86%', once: true },
          },
        );

        gsap.fromTo(pillars.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: pillars, start: 'top 86%', once: true },
          },
        );
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="nursing" className="relative py-32 px-4 md:px-8 max-w-7xl mx-auto z-10">
      <div style={skewStyle} className="space-y-16">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-2 rounded-full bg-hospital-brand" />
              <span>05 // INPATIENT CARE MATRIX · 24/7 RECOVERY</span>
            </div>
            <h2 ref={headingRef} className="text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[0.98]">
              THE NURSING COLLECTIVE.
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg font-light mt-4 max-w-2xl leading-relaxed">
              Attentive 24/7 nursing supervision, real-time vitals tracking, and a compassionate healing environment for inpatient recovery.
            </p>
          </div>

          <div className="glass-panel px-4 py-2.5 rounded-full border border-white/10 flex items-center gap-3">
            <Users className="w-4 h-4 text-hospital-brand" />
            <div>
              <span className="text-[11px] font-mono-hud font-bold text-white block">INPATIENT MONITORING</span>
              <span className="text-[10px] text-hospital-brand font-mono-hud">CONTINUOUS 24/7 COVERAGE</span>
            </div>
          </div>
        </div>

        {/* Care model card */}
        <div ref={careModelRef} className="glass-panel-glow p-8 md:p-12 rounded-3xl border border-white/15 relative overflow-hidden bg-black/40 backdrop-blur-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-hospital-brand text-[10px] font-mono-hud tracking-widest">
                <Heart className="w-3 h-3 fill-hospital-brand" />
                <span>PATIENT-FIRST CARE PROTOCOL</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                "Compassionate hospital care engineered with medical precision."
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                When health conditions require intensive clinical monitoring or intravenous therapy, our nursing collective ensures round-the-clock administration of physician orders, immediate symptom response, and comfortable inpatient recovery in Bhuj.
              </p>
            </div>

            {/* Inpatient Telemetry Metrics */}
            <div className="lg:col-span-4 flex flex-col gap-3 font-mono-hud text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <span className="text-neutral-400">Vitals telemetry</span>
                <span className="text-hospital-brand font-bold">REAL-TIME MULTI-PARA</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <span className="text-neutral-400">Admission status</span>
                <span className="text-white font-bold">DOCTOR ASSESSED</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <span className="text-neutral-400">Bed availability</span>
                <span className="text-emerald-400 font-bold">ACTIVE WARD MONITORING</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars of Inpatient Care */}
        <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Activity,
              badge: 'PROTOCOL 01',
              title: 'Continuous Vital Vigilance',
              description: 'Systematic hourly monitoring of blood pressure, SpO2, heart rate, and temperature with digitized charting.'
            },
            {
              icon: Clock,
              badge: 'PROTOCOL 02',
              title: '24/7 Medication Accuracy',
              description: 'Precise intravenous and oral drug delivery adhering strictly to Dr. Ramesh Bhagat’s therapeutic protocols.'
            },
            {
              icon: ShieldCheck,
              badge: 'PROTOCOL 03',
              title: 'Cleanroom Hygiene Standards',
              description: 'Sterile hospital environment, daily disinfection regimes, and controlled air sanitation for rapid healing.'
            },
            {
              icon: Sparkles,
              badge: 'PROTOCOL 04',
              title: 'Transparent Family Guidance',
              description: 'Regular clinical status briefings for family members, clear discharge instructions, and recovery follow-up.'
            }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-hospital-brand/50 transition-all group hover:-translate-y-1 cursor-default"
                data-cursor="CARE"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-hospital-brand group-hover:bg-hospital-brand/20 group-hover:border-hospital-brand/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono-hud text-hospital-brand tracking-widest px-2.5 py-0.5 rounded-full bg-hospital-brand/10 border border-hospital-brand/20">
                    {pillar.badge}
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-2 group-hover:text-hospital-brand transition-colors">
                  {pillar.title}
                </h4>

                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Patient Assurance Quote */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4 text-xs font-mono-hud text-neutral-400">
          <AlertCircle className="w-5 h-5 text-hospital-brand shrink-0" />
          <span>
            Hospital admissions and round-the-clock nursing care are determined by physician clinical assessment. Emergency triage and patient admission services remain available 24 hours daily.
          </span>
        </div>
      </div>
    </section>
  );
};
