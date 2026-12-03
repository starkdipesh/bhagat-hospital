/**
 * TestimonialsSection.tsx  –  Hidden unless authentic, authorised patient reviews are supplied
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialsSection: React.FC = () => {
  const { config: hospitalConfig } = useHospitalContent();
  const { sectionHeaders } = hospitalConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = hospitalConfig.testimonials.filter(
    (t) => t.isPublished !== false && t.consentVerified !== false && Boolean(t.text?.trim())
  );
  const isScrollable = testimonials.length > 3;

  useEffect(() => {
    if (!testimonials.length || !sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
          scrollTrigger: { trigger: sectionRef.current, start: 'top 92%', once: true },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [testimonials.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !isScrollable || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isScrollable]);

  useEffect(() => {
    if (!isScrollable || !isVisible || isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isScrollable, isVisible, isPaused, testimonials.length]);

  useEffect(() => {
    if (!isScrollable) return;
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[activeIndex] as HTMLElement | undefined;
    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, [activeIndex, isScrollable]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Do not display unverified or fabricated patient reviews
  if (!testimonials.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="relative overflow-x-clip py-12 md:py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
              <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
              <span>{sectionHeaders.testimonialsEyebrow}</span>
            </div>
            <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
              {sectionHeaders.testimonialsHeading}{' '}
              <span className="text-[#0f766e]">{sectionHeaders.testimonialsHeadingAccent}</span>
            </h2>
          </div>

          {isScrollable && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] flex items-center justify-center hover:bg-[#efe9df] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] flex items-center justify-center hover:bg-[#efe9df] transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className={
            isScrollable
              ? 'flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1'
              : 'grid grid-cols-1 md:grid-cols-3 gap-5'
          }
        >
          {testimonials.map((t, i) => (
            <article
              key={t.id ?? i}
              className={`testi-card min-w-0 rounded-xl p-6 bg-[#f7f4ee] border border-[#1f1b16]/8 flex flex-col gap-4 relative ${
                isScrollable
                  ? 'w-[86%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.5px)] shrink-0 snap-start'
                  : ''
              }`}
            >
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
