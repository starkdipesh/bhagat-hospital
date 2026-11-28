import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, MapPin, Activity, BedDouble, Stethoscope, Microscope } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

const zones = [
  {
    id: 'consultation',
    name: 'Physician Consultation Suite',
    icon: Stethoscope,
    tag: 'CHIEF CLINICAL SUITE',
    description: 'Private clinical chambers dedicated to comprehensive medical consultations, diagnostic reviews, and direct patient examinations under Dr. Ramesh Bhagat.',
    specs: 'Acoustic Soundproofing · Digital ECG Terminal · Electronic Health Records'
  },
  {
    id: 'diagnostic-lab',
    name: 'Automated Pathology Laboratory',
    icon: Microscope,
    tag: 'MOLECULAR & HEMATOLOGY',
    description: 'Equipped with fully automated biochemistry analyzers, centrifuges, and microscopic workstations ensuring rapid clinical specimen diagnosis.',
    specs: 'Automated Hematology 5-Part · Electrolyte Analyzers · Sterile Specimen Handling'
  },
  {
    id: 'icu-ward',
    name: '24-Bed High Dependency ICU',
    icon: Activity,
    tag: 'CRITICAL CARE WARD',
    description: 'Specialized intensive care unit offering invasive ventilatory support, real-time hemodynamic multi-para monitoring, and immediate bedside emergency intervention.',
    specs: 'Dedicated Oxygen Delivery · Syringe Infusion Pumps · Defibrillation Console'
  },
  {
    id: 'recovery-rooms',
    name: 'Sterile Inpatient Recovery Ward',
    icon: BedDouble,
    tag: 'HEALING SANCTUARY',
    description: 'Cleanroom inpatient suites designed with HEPA laminar air circulation, ergonomic motorized patient beds, and round-the-clock nursing call alarms.',
    specs: 'Laminar Air Filtration · Central Suction · 24/7 Bedside Nursing Call'
  },
] as const;

const emitFacilityProgress = (progress: number) => {
  window.dispatchEvent(new CustomEvent<number>('bhagat:facility-progress', {
    detail: progress,
  }));
};

export const VirtualTour3D: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const zoneButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const facilityWindow = windowRef.current;
    const progressBar = progressRef.current;
    if (!section || !facilityWindow || !progressBar) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        let lastZone = -1;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * 2.8}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextZone = Math.min(zones.length - 1, Math.floor(self.progress * zones.length));
              if (nextZone !== lastZone) {
                lastZone = nextZone;
                setSelectedZone(nextZone);
              }
              progressBar.style.transform = `scaleX(${self.progress})`;
              emitFacilityProgress(self.progress);
            },
            onLeave: () => emitFacilityProgress(1),
            onLeaveBack: () => emitFacilityProgress(0),
          },
        });

        timeline.fromTo(
          facilityWindow,
          {
            clipPath: 'inset(8% 5% round 32px)',
            scale: 0.96,
          },
          {
            clipPath: 'inset(0% 0% round 0px)',
            scale: 1,
            duration: 0.35,
            ease: 'none',
          },
          0,
        );

        return () => {
          progressBar.style.transform = 'scaleX(0)';
          emitFacilityProgress(0);
        };
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
      emitFacilityProgress(0);
    };
  }, []);

  useEffect(() => {
    const title = titleRef.current;
    const description = descriptionRef.current;
    if (
      !title
      || !description
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    gsap.fromTo(
      [title, description],
      { y: 10, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out', overwrite: true },
    );
  }, [selectedZone]);

  const selectZone = (index: number, focus = false) => {
    medicalAudio.playClick();
    setSelectedZone(index);
    if (focus) zoneButtonRefs.current[index]?.focus();
  };

  const handleZoneKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % zones.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + zones.length) % zones.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = zones.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectZone(nextIndex, true);
    }
  };

  const currentZone = zones[selectedZone];
  const CurrentIcon = currentZone.icon;

  return (
    <section ref={sectionRef} id="tour" className="facility-section relative z-10 py-32 max-w-7xl mx-auto px-4 md:px-8">
      <div ref={windowRef} className="facility-window glass-panel-glow rounded-3xl p-8 md:p-12 border border-white/15 bg-black/40 backdrop-blur-2xl shadow-2xl">
        
        {/* Header */}
        <header className="facility-header flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-8">
          <div className="facility-heading-copy">
            <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-2 rounded-full bg-hospital-brand" />
              <span>06 // CLINICAL INFRASTRUCTURE &amp; FACILITY TELEMETRY</span>
            </div>
            <h2 className="facility-title text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[0.98]">
              THE HEALING SANCTUARY.
            </h2>
            <p className="facility-intro text-neutral-400 text-base sm:text-lg font-light mt-3 max-w-2xl leading-relaxed">
              Engineered spaces designed for precision clinical diagnosis, aseptic surgery, and continuous inpatient monitoring.
            </p>
          </div>

          <div className="facility-address flex items-center gap-2 text-xs font-mono-hud text-neutral-400 glass-panel px-4 py-2 rounded-full border border-white/10">
            <MapPin className="w-4 h-4 text-hospital-brand" aria-hidden="true" />
            <span>1ST FLOOR, ASHIRWAD PLAZA, BHUJ</span>
          </div>
        </header>

        {/* Content Explorer Grid */}
        <div className="facility-content grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Tabs (Left 5 Cols) */}
          <nav className="facility-zones lg:col-span-5 flex flex-col gap-3" aria-label="Facility zones">
            <p className="text-xs font-mono-hud text-neutral-400 tracking-widest uppercase mb-2">
              SELECT CLINICAL ZONE
            </p>
            <div className="flex flex-col gap-2.5" role="tablist" aria-label="Facility areas">
              {zones.map((zone, index) => {
                const Icon = zone.icon;
                const isActive = selectedZone === index;

                return (
                  <button
                    key={zone.id}
                    ref={(element) => { zoneButtonRefs.current[index] = element; }}
                    id={`facility-tab-${zone.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`facility-panel-${zone.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectZone(index)}
                    onKeyDown={(event) => handleZoneKeyDown(event, index)}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between group ${
                      isActive
                        ? 'border-hospital-brand/60 bg-white/[0.08] text-white shadow-[0_0_25px_-5px_rgba(56,189,248,0.3)]'
                        : 'border-white/10 hover:border-white/20 bg-white/[0.02] text-neutral-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono-hud font-bold text-hospital-brand">
                        0{index + 1}
                      </span>
                      <Icon className={`w-4 h-4 ${isActive ? 'text-hospital-brand' : 'text-neutral-500 group-hover:text-neutral-300'}`} />
                      <span className="font-display font-medium text-sm">
                        {zone.name}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-hospital-brand translate-x-1' : 'text-neutral-500'}`} />
                  </button>
                );
              })}
            </div>
            
            <p className="text-xs font-mono-hud text-neutral-400 tracking-widest mt-4">
              ACTIVE ZONE: <span className="text-hospital-brand font-bold">0{selectedZone + 1} / 04</span>
            </p>
          </nav>

          {/* Active Panel Viewport (Right 7 Cols) */}
          <div
            id={`facility-panel-${currentZone.id}`}
            role="tabpanel"
            aria-labelledby={`facility-tab-${currentZone.id}`}
            className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-white/10 flex flex-col justify-between min-h-[340px] bg-white/[0.02]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono-hud text-hospital-brand tracking-[0.2em] px-3 py-1 rounded-full bg-hospital-brand/10 border border-hospital-brand/25">
                  {currentZone.tag}
                </span>
                <span className="text-xs font-mono-hud text-neutral-500">
                  SECTOR 0{selectedZone + 1}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-hospital-brand/10 border border-hospital-brand/30 flex items-center justify-center text-hospital-brand">
                  <CurrentIcon className="w-5 h-5" />
                </div>
                <h3 ref={titleRef} className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  {currentZone.name}
                </h3>
              </div>

              <p ref={descriptionRef} className="text-neutral-300 font-light text-base leading-relaxed mb-6">
                {currentZone.description}
              </p>
            </div>

            {/* Hardware Specifications Footer */}
            <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-hud text-neutral-400">
              <span className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-hospital-brand" />
                <span>{currentZone.specs}</span>
              </span>
              <span className="text-hospital-brand font-bold text-[10px] uppercase">
                STATUS: VERIFIED OPERATIONAL
              </span>
            </div>
          </div>

        </div>

        {/* Scroll Progress Bar at Bottom of Window */}
        <div className="mt-8 h-1 w-full bg-white/10 rounded-full overflow-hidden" aria-hidden="true">
          <div 
            ref={progressRef} 
            className="h-full bg-gradient-to-r from-hospital-brand via-sky-400 to-white origin-left transition-transform duration-100" 
            style={{ transform: 'scaleX(0)' }} 
          />
        </div>

      </div>
    </section>
  );
};
