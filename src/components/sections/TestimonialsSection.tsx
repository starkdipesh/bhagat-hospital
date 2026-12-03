/**
 * TestimonialsSection.tsx  –  Hidden unless authentic, authorised patient reviews are supplied
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const testimonials = hospitalConfig.testimonials;

  useEffect(() => {
    if (!testimonials.length || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.testi-card'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [testimonials.length]);

  // Do not display unverified or fabricated patient reviews
  if (!testimonials.length) {
    return null;
  }

  return (
    <section ref={sectionRef} id="testimonials" className="relative overflow-x-clip py-12 md:py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/8">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>Patient feedback</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            Verified patient <span className="text-[#0f766e]">experiences.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <article key={i} className="testi-card min-w-0 rounded-xl p-6 bg-[#f7f4ee] border border-[#1f1b16]/8 flex flex-col gap-4 relative">
              <Quote className="w-5 h-5 text-[#0f766e]/40" strokeWidth={1.5} aria-hidden="true" />

              {t.rating && (
                <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5`}>
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-[#0f766e] text-[#0f766e]" aria-hidden="true" />
                  ))}
                </div>
              )}

              <p className="text-[#5e554a] text-sm leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#1f1b16]/8">
                <div>
                  <div className="font-sans font-semibold text-[#1f1b16] text-sm">{t.name}</div>
                  <div className="text-xs text-[#7b7266]">{t.role}</div>
                </div>
                {t.date && <div className="font-mono text-xs text-[#7b7266]">{t.date}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
