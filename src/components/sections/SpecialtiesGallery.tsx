import React, { useEffect, useRef, useState } from 'react';
import { 
  Heart, 
  Stethoscope, 
  Activity, 
  ShieldCheck, 
  BedDouble, 
  Microscope, 
  Check, 
  ArrowRight,
  Clock
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

interface SpecialtiesGalleryProps {
  onOpenBooking: () => void;
}

const specialties = [
  {
    id: 'general-medicine',
    num: '01',
    icon: Stethoscope,
    title: 'General Medicine & Chronic Care',
    tag: 'CHIEF CLINICAL PRACTICE',
    lead: 'Dr. Ramesh Bhagat · Consultant Physician',
    description: 'Expert diagnostic evaluation and ongoing medical management for hypertension, diabetes mellitus, complex fevers, and multi-system medical conditions.',
    timing: 'Morning 10:00 AM – 01:30 PM | Evening 05:30 PM – 08:30 PM',
    capabilities: [
      'Comprehensive medical assessment & clinical diagnosis',
      'Acute fever triage & infectious disease management',
      'Long-term diabetic & hypertensive optimization',
      'Direct physician consultation & admission coordination'
    ]
  },
  {
    id: 'cardiology',
    num: '02',
    icon: Heart,
    title: 'Cardiovascular Care & ECG Telemetry',
    tag: 'HEMODYNAMIC PRECISION',
    lead: 'Cardiac Triage & Monitoring Unit',
    description: 'Non-invasive cardiovascular assessment, high-resolution 12-lead ECG diagnostics, and emergency vascular stabilization protocols.',
    timing: '24/7 Immediate Emergency Triage',
    capabilities: [
      'High-precision 12-lead electrocardiography (ECG)',
      'Continuous cardiac rhythm & arrhythmia monitoring',
      'Hypertensive crisis management & vascular triage',
      'Post-coronary stabilization & outpatient recovery'
    ]
  },
  {
    id: 'minimal-surgery',
    num: '03',
    icon: Activity,
    title: 'Minimal Access & General Surgery',
    tag: 'SURGICAL STERILITY',
    lead: 'Department of Surgery',
    description: 'Modern laparoscopic and emergency surgical interventions conducted within HEPA Class 100 laminar flow operating theaters.',
    timing: 'Elective & Emergency Surgical Schedule',
    capabilities: [
      'Advanced laparoscopic surgical interventions',
      'Acute abdominal & emergency general surgery',
      'Laminar flow Class 100 cleanroom environments',
      'Comprehensive postoperative recovery protocols'
    ]
  },
  {
    id: 'orthopedics',
    num: '04',
    icon: ShieldCheck,
    title: 'Orthopedics & Polytrauma Care',
    tag: 'MOBILITY RESTORATION',
    lead: 'Orthopedic & Trauma Care Team',
    description: 'Urgent fracture management, acute joint reconstruction, spinal stabilization, and post-injury musculoskeletal rehabilitation.',
    timing: '24/7 Trauma Receiving Unit',
    capabilities: [
      'Emergency fracture reduction & internal fixation',
      'Joint arthritis therapy & degenerative care',
      'Acute sports trauma & tendon repair protocols',
      'Guided orthopedic physiotherapy rehabilitation'
    ]
  },
  {
    id: 'intensive-icu',
    num: '05',
    icon: BedDouble,
    title: '24/7 Apex Intensive Care Unit (ICU)',
    tag: 'CRITICAL CARE VIGILANCE',
    lead: 'Critical Care & Intensivist Collective',
    description: 'Fully equipped 24-bed high dependency intensive care unit featuring advanced ventilatory support and real-time hemodynamic telemetry.',
    timing: 'Continuous 24/7/365 Physician & Nursing Coverage',
    capabilities: [
      'Multi-para real-time vital telemetry consoles',
      'Invasive & non-invasive mechanical ventilation',
      'Dedicated 1:1 specialized critical nursing care',
      'Immediate bedside emergency resuscitation'
    ]
  },
  {
    id: 'pathology-lab',
    num: '06',
    icon: Microscope,
    title: 'Clinical Pathology & Diagnostics',
    tag: 'DIAGNOSTIC RIGOR',
    lead: 'Automated Diagnostic Laboratory',
    description: 'State-of-the-art automated biochemistry, hematology, and serological analysis providing high-precision turnaround for clinical decision-making.',
    timing: '24/7 Rapid Specimen Processing',
    capabilities: [
      'Automated hematology & complete blood profiling',
      'Renal, hepatic & cardiac biomarker assays',
      'In-house microbiology & rapid infectious panels',
      'Same-day verified clinical reporting'
    ]
  }
];

export const SpecialtiesGallery: React.FC<SpecialtiesGalleryProps> = ({
  onOpenBooking
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const emitServicesProgress = (progress: number, active: boolean) => {
    window.dispatchEvent(new CustomEvent<{ progress: number; active: boolean }>('bhagat:services-progress', {
      detail: { progress, active },
    }));
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 75%',
          end: 'bottom 25%',
          onUpdate: (self) => {
            emitServicesProgress(self.progress, true);
          },
          onLeave: () => emitServicesProgress(1, false),
          onLeaveBack: () => emitServicesProgress(0, false),
        });

        // Stagger cards entrance
        gsap.fromTo('.specialty-grid-card',
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              once: true,
            }
          }
        );
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
      emitServicesProgress(0, false);
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="services" 
      className="relative py-32 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Chapter header (Igloo style) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-4">
            <span className="w-2 h-2 rounded-full bg-hospital-brand" />
            <span>03 // CENTERS OF EXCELLENCE · THE CLINICAL ECOSYSTEM</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[0.98]">
            COMPREHENSIVE MEDICAL DISCIPLINES.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-light mt-4 max-w-3xl leading-relaxed">
            Multi-specialty clinical departments operating under synchronized diagnostic protocols and dedicated senior physician oversight.
          </p>
        </div>

        <button
          onClick={() => {
            medicalAudio.playClick();
            onOpenBooking();
          }}
          onMouseEnter={() => medicalAudio.playHover()}
          data-cursor="CONSULT"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-white font-mono-hud text-xs tracking-widest hover:border-hospital-brand hover:bg-white/10 transition-all shrink-0 backdrop-blur-md"
        >
          <span>REQUEST CLINICAL APPOINTMENT</span>
          <ArrowRight className="w-3.5 h-3.5 text-hospital-brand" />
        </button>
      </div>

      {/* Grid of Specialty Cards (Dark Frosted Glass, Igloo Refined Aesthetics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialties.map((spec, index) => {
          const Icon = spec.icon;
          const isSelected = activeTab === index;

          return (
            <div
              key={spec.id}
              onClick={() => {
                medicalAudio.playClick();
                setActiveTab(index);
              }}
              onMouseEnter={() => {
                medicalAudio.playHover();
                setActiveTab(index);
              }}
              data-cursor="INSPECT"
              className={`specialty-grid-card glass-panel p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                isSelected 
                  ? 'border-hospital-brand/60 bg-white/[0.06] shadow-[0_0_35px_-5px_rgba(56,189,248,0.25)]' 
                  : 'border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
              }`}
            >
              <div>
                {/* Top Card Bar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-hospital-brand group-hover:bg-hospital-brand/20 group-hover:border-hospital-brand/40 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono-hud text-hospital-brand tracking-widest px-2.5 py-1 rounded-full bg-hospital-brand/10 border border-hospital-brand/25">
                      {spec.tag}
                    </span>
                    <span className="text-xs font-mono-hud text-neutral-500">
                      {spec.num}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-hospital-brand transition-colors">
                  {spec.title}
                </h3>

                {/* Lead Doctor / Department */}
                <div className="text-xs font-mono-hud text-neutral-400 mb-4 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-hospital-brand/60" />
                  <span>{spec.lead}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-neutral-300 font-light leading-relaxed mb-6">
                  {spec.description}
                </p>

                {/* Capabilities list */}
                <ul className="space-y-2 mb-6 border-t border-white/5 pt-4">
                  {spec.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-400 font-light">
                      <Check className="w-3.5 h-3.5 text-hospital-brand shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer / Action */}
              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono-hud text-neutral-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-hospital-brand" />
                  <span>{spec.timing}</span>
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    medicalAudio.playClick();
                    onOpenBooking();
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-hospital-brand hover:text-black text-white transition-colors"
                  title="Book consultation"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
