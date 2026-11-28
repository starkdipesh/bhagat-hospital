import React, { useEffect, useRef, useState } from 'react';
import { Building2, CheckCircle2, Stethoscope, BedDouble, Calendar, Phone, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

interface SeniorDoctorSpotlightProps {
  onOpenBooking: () => void;
  skewStyle: React.CSSProperties;
}

export const SeniorDoctorSpotlight: React.FC<SeniorDoctorSpotlightProps> = ({
  onOpenBooking,
  skewStyle
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const portrait = portraitRef.current;
    if (!section || !heading || !portrait) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(heading,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          },
        );

        gsap.fromTo(portrait,
          { y: 28, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: { trigger: portrait, start: 'top 82%', once: true },
          },
        );
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setCardTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setCardTilt({ x: 0, y: 0 });
  };

  return (
    <section ref={sectionRef} id="doctor" className="relative py-32 px-4 md:px-8 max-w-7xl mx-auto z-10">
      <div style={skewStyle} className="space-y-16">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-2 rounded-full bg-hospital-brand" />
              <span>04 // CHIEF MEDICAL PILLAR · CLINICAL LEADERSHIP</span>
            </div>
            <h2 ref={headingRef} className="doctor-heading text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[0.98]">
              DR. RAMESH BHAGAT
            </h2>
            <p className="text-hospital-brand text-sm sm:text-base font-mono-hud mt-2 tracking-widest uppercase">
              Consultant Physician &amp; Medical Director
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="glass-panel px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-hospital-brand" />
              <span className="text-[11px] font-mono-hud text-neutral-300 tracking-wider">BHUJ, GUJARAT</span>
            </div>

            <div className="glass-panel px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <BedDouble className="w-3.5 h-3.5 text-hospital-brand" />
              <span className="text-[11px] font-mono-hud text-neutral-300 tracking-wider">APEX INPATIENT ADMISSIONS</span>
            </div>
          </div>
        </div>

        {/* Doctor Grid: 3D Perspective Card + Detailed Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* 3D Depth Card Column */}
          <div
            ref={portraitRef}
            className="lg:col-span-5 perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="glass-panel-glow rounded-3xl p-8 border border-white/15 relative overflow-hidden transition-transform duration-200 ease-out shadow-2xl bg-black/40 backdrop-blur-2xl"
              style={{
                transform: `rotateX(${cardTilt.y}deg) rotateY(${cardTilt.x}deg)`,
                transformStyle: 'preserve-3d'
              }}
              data-cursor="DR. BHAGAT"
            >
              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-hospital-brand/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Doctor Avatar / Visual Framing */}
              <div className="relative w-full aspect-[4/5] rounded-2xl bg-gradient-to-b from-white/[0.05] to-black/60 border border-white/10 overflow-hidden flex flex-col items-center justify-between p-6 text-center group">
                
                {/* Visual Icon Art */}
                <div className="relative my-auto flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full border border-hospital-brand/30 flex items-center justify-center bg-hospital-brand/5 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                    <Stethoscope className="w-14 h-14 text-hospital-brand animate-pulse" />
                  </div>
                  <div className="mt-4 text-[10px] font-mono-hud text-neutral-400 tracking-widest uppercase">
                    30+ YEARS SENIOR CLINICAL PRACTICE
                  </div>
                </div>

                <div className="relative z-10 w-full rounded-xl bg-black/70 border border-white/10 p-4 backdrop-blur-md">
                  <h3 className="text-xl font-display font-bold text-white tracking-wide">
                    Dr. Ramesh Bhagat
                  </h3>
                  <p className="text-xs font-mono-hud text-hospital-brand tracking-wider mt-1">
                    MBBS, MD · CONSULTANT PHYSICIAN
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-2 font-light">
                    Direct clinical diagnosis, continuous fever triage &amp; inpatient ward admissions.
                  </p>
                </div>

                {/* Status Bar */}
                <div className="relative z-10 mt-3 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono-hud tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  OPD CONSULTATIONS ACTIVE IN BHUJ
                </div>
              </div>

              {/* Action Buttons within Card */}
              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={() => {
                    medicalAudio.playClick();
                    onOpenBooking();
                  }}
                  onMouseEnter={() => medicalAudio.playHover()}
                  data-cursor="CONSULT"
                  className="w-full py-3 rounded-full bg-white text-black font-mono-hud font-bold text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-hospital-brand hover:text-black transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>BOOK 1-ON-1 CONSULTATION</span>
                </button>

                <a
                  href="tel:+917069232432"
                  onClick={() => medicalAudio.playClick()}
                  data-cursor="CALL"
                  className="w-full py-2.5 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:border-hospital-brand font-mono-hud text-xs tracking-widest flex items-center justify-center gap-2 transition-all bg-white/5"
                >
                  <Phone className="w-3.5 h-3.5 text-hospital-brand" />
                  <span>DIRECT CLINIC: +91 70692 32432</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth Biography & Medical Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-hospital-brand text-[10px] font-mono-hud tracking-widest">
                SENIOR CONSULTANT PHYSICIAN · BHUJ, GUJARAT
              </div>

              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
                Pioneering evidence-based clinical medicine with personal patient compassion.
              </h3>

              <blockquote className="border-l-2 border-hospital-brand pl-5 py-2 text-neutral-300 text-base sm:text-lg font-light italic bg-white/[0.02] rounded-r-2xl">
                "Healing begins when medical science is delivered with genuine listening and clinical thoroughness. At Bhagat Hospital, every patient receives a comprehensive medical evaluation and prompt inpatient admission whenever their condition warrants intensive monitoring."
                <footer className="text-xs font-mono-hud text-hospital-brand mt-3 not-italic font-bold tracking-widest">
                  — DR. RAMESH BHAGAT, CONSULTANT PHYSICIAN
                </footer>
              </blockquote>

              <p className="text-sm text-neutral-400 font-light leading-relaxed">
                With over three decades of clinical practice in Kutch, Dr. Ramesh Bhagat has established an enduring legacy of diagnostic accuracy in treating complex infectious fevers, cardiovascular conditions, diabetes, and acute illnesses, backed by on-site hospital admission facilities.
              </p>
            </div>

            {/* Core Competencies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Comprehensive Medical OPD', desc: 'Detailed physical examination & symptom investigation' },
                { title: 'Acute Fever & Infection Triage', desc: 'Rapid diagnostic assessment & biomarker evaluation' },
                { title: 'Inpatient Hospital Admission', desc: 'Direct doctor-guided admission to clean recovery wards' },
                { title: 'Chronic Disease Protocols', desc: 'Structured management for hypertension & diabetes' }
              ].map((item, idx) => (
                <div key={idx} className="glass-panel p-4 rounded-2xl border border-white/10 space-y-1.5 hover:border-hospital-brand/40 transition-colors">
                  <div className="flex items-center gap-2 text-white font-mono-hud text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-hospital-brand" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* OPD Timings Banner */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-hospital-brand shrink-0" />
                <div>
                  <div className="text-xs font-mono-hud text-white font-bold tracking-wider">CONSULTATION SCHEDULE</div>
                  <div className="text-xs text-neutral-400 font-light">Morning: 10:00 AM – 01:30 PM | Evening: 05:30 PM – 08:30 PM</div>
                </div>
              </div>

              <button
                onClick={() => {
                  medicalAudio.playClick();
                  onOpenBooking();
                }}
                className="px-4 py-2 rounded-full bg-hospital-brand text-black font-mono-hud text-xs font-bold tracking-widest hover:bg-white transition-colors shrink-0"
              >
                REQUEST VISIT
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
