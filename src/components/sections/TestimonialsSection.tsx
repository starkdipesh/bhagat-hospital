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
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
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
    <section ref={sectionRef} id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            PATIENT FEEDBACK
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">
            Verified Patient <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Experiences.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <article key={i} className="testi-card glass-panel-glow rounded-3xl p-7 flex flex-col gap-5 relative overflow-hidden">
              <div className="absolute top-5 right-5 opacity-10" aria-hidden="true">
                <Quote className="w-16 h-16 text-cyan-300" />
              </div>

              {t.rating && (
                <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5`}>
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </div>
              )}

              <p className="text-neutral-300 text-sm leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/8">
                <div>
                  <div className="font-display font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-[10px] font-mono-hud text-neutral-400 tracking-wider">{t.role}</div>
                </div>
                {t.date && <div className="text-[9px] font-mono-hud text-neutral-500">{t.date}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
