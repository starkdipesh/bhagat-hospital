/**
 * FacilitiesSection.tsx  –  Bhagat Hospital Facilities
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 4500;

export const FacilitiesSection: React.FC = () => {
  const { config: hospitalConfig } = useHospitalContent();
  const { sectionHeaders } = hospitalConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const facilities = hospitalConfig.facilities.filter((f) => f.isPublished !== false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.fac-tab'),
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused || hasInteracted || facilities.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % facilities.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, hasInteracted, facilities.length]);

  useEffect(() => {
    const list = tabListRef.current;
    if (!list) return;
    const activeTab = list.children[active] as HTMLElement | undefined;
    if (!activeTab) return;

    const targetLeft = activeTab.offsetLeft - (list.clientWidth - activeTab.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [active]);

  const safeActive = facilities.length > 0 ? Math.min(active, facilities.length - 1) : 0;
  const fac = facilities[safeActive];
  if (!fac) return null;
  const selectIndex = (index: number) => {
    setHasInteracted(true);
    setActive(index);
  };
  const goPrev = () => selectIndex((safeActive - 1 + facilities.length) % facilities.length);
  const goNext = () => selectIndex((safeActive + 1) % facilities.length);

  return (
    <section
      ref={sectionRef}
      id="facilities"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="relative overflow-x-clip py-12 md:py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-6 lg:mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{sectionHeaders.facilitiesEyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {sectionHeaders.facilitiesHeading}{' '}
            <span className="text-[#0f766e]">{sectionHeaders.facilitiesHeadingAccent}</span>
          </h2>
          <p className="text-[#5e554a] mt-3 text-base">
            Consultation, waiting, and examination spaces at {hospitalConfig.name}, {hospitalConfig.city}.
          </p>
        </div>

        {/* Mobile horizontal tabs */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Hospital facilities"
          className="flex lg:hidden w-full gap-2 overflow-x-auto no-scrollbar pb-3"
        >
          {facilities.map((f, i) => {
            const isActive = active === i;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectIndex(i)}
                className={`flex-shrink-0 inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#0f766e] border-[#0f766e] text-white'
                    : 'bg-[#fdfbf7] border-[#1f1b16]/10 text-[#1f1b16] hover:bg-[#efe9df]'
                }`}
              >
                <span className={`font-mono text-[11px] ${isActive ? 'text-white/80' : 'text-[#7b7266]'}`}>
                  0{i + 1}
                </span>
                <span>{f.name}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Desktop vertical list */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-3">
            {facilities.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => selectIndex(i)}
                className={`fac-tab text-left p-5 rounded-xl border transition-colors flex items-start gap-4 ${
                  active === i
                    ? 'bg-[#fdfbf7] border-[#0f766e]/40 shadow-sm'
                    : 'bg-[#fdfbf7]/60 border-[#1f1b16]/8 hover:bg-[#fdfbf7]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                    active === i
                      ? 'bg-[#0f766e] border-[#0f766e] text-white'
                      : 'bg-[#f7f4ee] border-[#1f1b16]/10 text-[#5e554a]'
                  }`}
                >
                  <span className="font-mono text-xs font-medium">{i + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-sans font-semibold text-[#1f1b16] text-sm mb-1">{f.name}</div>
                  <div className="text-[#5e554a] text-xs leading-relaxed line-clamp-2">{f.description}</div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 transition-transform mt-1 flex-shrink-0 ${
                    active === i ? 'translate-x-0.5 text-[#0f766e]' : 'text-[#7b7266]'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div ref={panelRef} className="lg:col-span-3 min-w-0">
            <div className="rounded-xl h-full min-h-[280px] sm:min-h-[340px] p-5 sm:p-6 bg-[#fdfbf7] border border-[#1f1b16]/10 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1f1b16]/8">
                <span className="font-mono text-xs text-[#0f766e]">
                  {fac.code} &middot; {fac.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#7b7266]">
                    {active + 1} / {facilities.length}
                  </span>
                  <div className="flex lg:hidden items-center gap-1">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous facility"
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] flex items-center justify-center hover:bg-[#efe9df] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next facility"
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] flex items-center justify-center hover:bg-[#efe9df] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {fac.imageSrc ? (
                <div className="my-5 overflow-hidden rounded-lg border border-[#1f1b16]/8 aspect-[16/9]">
                  <img
                    src={fac.imageSrc}
                    alt={fac.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="my-5 flex-1 rounded-lg bg-[#efe9df] border border-[#1f1b16]/8 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
                  <ImageIcon className="w-7 h-7 text-[#7b7266] mb-3" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-sm font-medium text-[#1f1b16]">{fac.name}</p>
                  <p className="mt-1.5 max-w-sm text-xs text-[#5e554a] leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              )}

              <div>
                <h3 className="font-display font-normal text-2xl text-[#1f1b16]">{fac.name}</h3>
                <p className="mt-1 text-sm text-[#5e554a]">{fac.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
