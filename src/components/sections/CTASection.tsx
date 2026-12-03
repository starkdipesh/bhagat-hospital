/**
 * CTASection.tsx  –  Consultation Call-to-Action
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const CTASection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="cta" className="relative overflow-x-clip py-12 sm:py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/8">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div ref={textRef} className="flex flex-col items-center gap-4">
          <div className="text-xs font-medium text-[#0f766e]">
            Your health &middot; Personal attention
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl md:text-6xl text-[#1f1b16] leading-[1.06] tracking-tight">
            Schedule your{' '}
            <span className="text-[#0f766e]">consultation.</span>
          </h2>
          <p className="text-[#5e554a] text-base sm:text-lg max-w-lg leading-relaxed">
            Request an appointment with {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}) at {hospitalConfig.name}, {hospitalConfig.city}.
          </p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="mt-2 inline-flex items-center gap-2 h-12 px-7 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] active:scale-[0.99] transition-colors"
          >
            <span>Book appointment</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
