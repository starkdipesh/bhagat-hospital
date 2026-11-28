import React, { useEffect, useRef } from 'react';
import { BedDouble, Stethoscope, Thermometer } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const recoveryCases = [
  {
    icon: Stethoscope,
    badge: 'GENERAL MEDICINE',
    patient: 'Verified Patient',
    location: 'Bhuj, Gujarat',
    title: 'Precision Diagnosis for Persistent Fever',
    quote: 'Dr. Ramesh Bhagat took the time to thoroughly investigate a recurring fever that two clinics had mismanaged. His calm clinical expertise, accurate blood tests, and targeted medication brought full recovery within days.',
    verification: 'CASE HASH: #BHT-2024-912'
  },
  {
    icon: Thermometer,
    badge: 'ACUTE ILLNESS TRIAGE',
    patient: 'Senior Citizen Patient',
    location: 'Madhapar, Kutch',
    title: 'Comprehensive Diabetic & Hypertensive Care',
    quote: 'Having consulted Dr. Bhagat for more than 12 years, his meticulous attention to vital monitoring, continuous lifestyle coaching, and genuine care gives our entire family complete peace of mind.',
    verification: 'CASE HASH: #BHT-2024-441'
  },
  {
    icon: BedDouble,
    badge: 'INPATIENT CARE',
    patient: 'Recovered Inpatient',
    location: 'Mundra, Gujarat',
    title: 'Attentive Hospital Stay & Nursing Care',
    quote: 'When my condition required hospital admission, the nursing staff and Dr. Bhagat monitored my vitals day and night. The clean hospital environment and constant medical check-ins made all the difference.',
    verification: 'CASE HASH: #BHT-2024-783'
  },
];

interface TestimonialsStatsProps {
  skewStyle: React.CSSProperties;
}

export const TestimonialsStats: React.FC<TestimonialsStatsProps> = ({ skewStyle }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.review-reveal', section);
        gsap.fromTo(cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: cards[0], start: 'top 85%', once: true },
          },
        );
      });
    }, section);
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const handleCardTilt = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 1024) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
  };

  return (
    <section ref={sectionRef} id="stats" className="relative py-32 px-4 md:px-8 max-w-7xl mx-auto z-10">
      <div style={skewStyle} className="space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-2 rounded-full bg-hospital-brand" />
              <span>07 // CLINICAL OUTCOMES &amp; PATIENT IMPACT</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-[0.98]">
              CARE ROOTED IN TRUST.
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg font-light mt-4 max-w-2xl leading-relaxed">
              Real clinical recoveries and thoughtful physician consultations reflecting three decades of service across Kutch.
            </p>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recoveryCases.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div className="review-reveal" key={idx}>
                <article
                  className="review-card glass-panel-glow p-8 rounded-3xl border border-white/10 flex h-full flex-col justify-between transition-all duration-300 group hover:border-hospital-brand/50 hover:bg-white/[0.04]"
                  onMouseMove={handleCardTilt}
                  onMouseLeave={(event) => { event.currentTarget.style.transform = ''; }}
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-hospital-brand group-hover:bg-hospital-brand/20 group-hover:border-hospital-brand/40 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono-hud text-hospital-brand tracking-widest px-2.5 py-0.5 rounded-full bg-hospital-brand/10 border border-hospital-brand/25">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-hospital-brand transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-neutral-300 text-sm font-light leading-relaxed italic mb-6">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs font-mono-hud text-neutral-400">
                    <div>
                      <span className="text-white block font-medium">{item.patient}</span>
                      <span className="text-[10px] text-neutral-500">{item.location}</span>
                    </div>
                    <span className="text-[10px] text-hospital-brand/70 tracking-widest">
                      {item.verification}
                    </span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
