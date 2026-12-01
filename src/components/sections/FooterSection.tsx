/**
 * FooterSection.tsx  –  Bhagat Hospital Footer with Restored ECG Heartbeat & Subtle Particles
 */
import React, { useEffect, useRef } from 'react';
import { Activity, Phone, Mail, MapPin, ExternalLink, Heart, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Doctor', id: 'doctors' },
  { label: 'Patient Journey', id: 'journey' },
  { label: 'Facilities', id: 'facilities' },
];

const PARTICLES = [
  { id: 0, x: 11, y: 23, s: 2, c: 0 }, { id: 1, x: 84, y: 70, s: 1, c: 1 },
  { id: 2, x: 37, y: 51, s: 3, c: 2 }, { id: 3, x: 62, y: 14, s: 2, c: 0 },
  { id: 4, x: 93, y: 38, s: 1, c: 1 }, { id: 5, x: 24, y: 78, s: 2, c: 2 },
  { id: 6, x: 56, y: 32, s: 1, c: 0 }, { id: 7, x: 79, y: 59, s: 3, c: 1 },
  { id: 8, x: 18, y: 45, s: 2, c: 2 }, { id: 9, x: 44, y: 88, s: 1, c: 0 },
  { id: 10, x: 71, y: 25, s: 2, c: 1 }, { id: 11, x: 8, y: 62, s: 3, c: 2 },
  { id: 12, x: 48, y: 18, s: 1, c: 0 }, { id: 13, x: 90, y: 72, s: 2, c: 1 },
];

const pColors = [
  'rgba(0,200,255,0.55)',
  'rgba(255,255,255,0.28)',
  'rgba(0,120,220,0.45)',
];

export const FooterSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const footerRef = useRef<HTMLElement>(null);
  const ecgGroupRef = useRef<SVGGElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      if (ecgGroupRef.current) {
        gsap.fromTo(
          ecgGroupRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 2.0,
            ease: 'power2.out',
            scrollTrigger: { trigger: footer, start: 'top 90%', once: true },
          }
        );
      }

      if (brandRef.current) {
        gsap.to(brandRef.current, {
          filter: 'drop-shadow(0 0 18px rgba(0,200,255,0.65))',
          duration: 2.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          backgroundPositionY: '50px',
          ease: 'none',
          scrollTrigger: {
            trigger: footer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        });
      }

      footer.querySelectorAll<HTMLElement>('.footer-particle').forEach((el, i) => {
        gsap.to(el, {
          y: `${-10 - (i % 3) * 5}px`,
          x: `${((i % 5) - 2) * 4}px`,
          opacity: 0.45 + (i % 3) * 0.15,
          duration: 2.6 + (i % 4) * 0.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: (i * 0.25) % 3,
        });
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} id="footer" className="relative overflow-hidden text-neutral-400">
      {/* Seamless dissolve + Animated ECG Heartbeat Top Border */}
      <div
        className="relative pointer-events-none -mb-px"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(3,8,16,0.92) 70%, #030810 100%)' }}
        aria-hidden="true"
      >
        <svg className="w-full h-12 sm:h-14 md:h-16 lg:h-20 block" viewBox="0 0 1440 90" fill="none" preserveAspectRatio="none">
          <defs>
            <filter id="ecgGlow" x="-10%" y="-100%" width="120%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30 L1440,90 L0,90 Z"
            fill="#030810"
          />
          <g ref={ecgGroupRef}>
            <path
              d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30"
              stroke="rgba(0,200,255,0.32)"
              strokeWidth="5"
              vectorEffect="non-scaling-stroke"
              fill="none"
              strokeLinecap="round"
              filter="url(#ecgGlow)"
            />
            <path
              d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30"
              stroke="rgba(0,200,255,0.85)"
              strokeWidth="1.75"
              vectorEffect="non-scaling-stroke"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* Footer body with restored subtle grid parallax & floating particles */}
      <div className="relative bg-[#030810]">
        <div
          ref={gridRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,200,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="footer-particle absolute rounded-full opacity-25"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.s * 2}px`,
                height: `${p.s * 2}px`,
                backgroundColor: pColors[p.c],
                boxShadow: `0 0 ${p.s * 4}px ${pColors[p.c]}`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-24 md:pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="lg:col-span-4">
              <div ref={brandRef} className="inline-flex items-center gap-3">
                <span className="w-9 h-9 rounded-full flex items-center justify-center border border-cyan-400/40 bg-cyan-400/10">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
                    <rect x="10" y="4" width="4" height="16" rx="1.5" fill="#38e1ff" />
                    <rect x="4" y="10" width="16" height="4" rx="1.5" fill="#38e1ff" />
                  </svg>
                </span>
                <span className="font-display font-bold text-lg text-white tracking-[0.14em]">
                  {hospitalConfig.brandMark}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                {hospitalConfig.name} — {hospitalConfig.model} in {hospitalConfig.city}, led by{' '}
                {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}).
              </p>

              {/* Animated heartbeat sparkline */}
              <div className="relative h-7 overflow-hidden opacity-65 mt-3" aria-hidden="true">
                <svg viewBox="0 0 200 28" className="w-full h-full" fill="none">
                  <path
                    d="M0,14 L28,14 L36,4 L44,24 L52,8 L58,14 L78,14 L86,2 L94,26 L102,9 L108,14 L138,14 L146,5 L154,23 L162,10 L168,14 L200,14"
                    stroke="rgba(0,200,255,0.6)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    style={{ strokeDasharray: 300, animation: 'footer-ecg-march 2.5s linear infinite' }}
                  />
                </svg>
              </div>

              <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs leading-relaxed text-neutral-500">
                {hospitalConfig.emergencyDisclaimer}
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                NAVIGATION
              </h3>
              <ul className="space-y-3 text-xs">
                {quickLinks.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group w-full text-left"
                    >
                      <span className="w-3 h-px bg-neutral-700 group-hover:w-6 group-hover:bg-cyan-400 transition-all duration-300 flex-shrink-0" />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                CONSULTATION SERVICES
              </h3>
              <ul className="space-y-3 text-xs">
                {hospitalConfig.services.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection('services')}
                      className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group w-full text-left"
                    >
                      <span className="w-3 h-px bg-neutral-700 group-hover:w-6 group-hover:bg-cyan-400 transition-all duration-300 flex-shrink-0" />
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                CONTACT &amp; LOCATION
              </h3>
              <ul className="space-y-3.5 text-xs">
                <li>
                  <a
                    href={hospitalConfig.contact.phoneHref}
                    className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors group"
                  >
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <Phone className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    </span>
                    <span className="pt-1.5 text-white font-medium">{hospitalConfig.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-neutral-400 group">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    </span>
                    <div className="pt-1.5">
                      {hospitalConfig.contact.email ? (
                        <a href={`mailto:${hospitalConfig.contact.email}`} className="text-white hover:text-cyan-300 transition-colors break-all">
                          {hospitalConfig.contact.email}
                        </a>
                      ) : (
                        <span className="text-neutral-500">{hospitalConfig.contact.emailPlaceholder}</span>
                      )}
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-neutral-400 group">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    </span>
                    <span className="pt-1.5 text-neutral-500">{hospitalConfig.contact.timings}</span>
                  </div>
                </li>
                <li>
                  <a
                    href={hospitalConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-neutral-400 hover:text-cyan-300 transition-colors group"
                  >
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    </span>
                    <span className="pt-0.5 leading-relaxed">
                      {hospitalConfig.contact.addressLine1}, {hospitalConfig.contact.addressLine2}
                    </span>
                  </a>
                </li>
              </ul>

              <button
                type="button"
                onClick={onOpenBooking}
                className="mt-6 w-full py-3 rounded-xl relative overflow-hidden group font-mono-hud text-xs font-bold tracking-widest text-black transition-all hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,200,255,0.9) 0%, rgba(0,120,255,0.9) 100%)',
                  boxShadow: '0 0 24px rgba(0,200,255,0.3)',
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                  BOOK APPOINTMENT
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)',
                    animation: 'footer-shimmer 1.4s ease infinite',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10px] font-mono-hud text-neutral-500">
              <Activity className="w-3 h-3 text-cyan-400/50 flex-shrink-0" aria-hidden="true" />
              <span>&copy; {new Date().getFullYear()} {hospitalConfig.name.toUpperCase()}, BHUJ. ALL RIGHTS RESERVED.</span>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-5">
              {[
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms-and-conditions' },
                { label: 'Disclaimer', href: '/medical-disclaimer' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-[10px] font-mono-hud text-neutral-500 hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                >
                  {label}
                  <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Signature Developer Credit */}
          <div className="mt-4 text-center text-[10px] tracking-[0.12em] text-neutral-600">
            {hospitalConfig.developerCredit.prefix}{' '}
            <a
              href={hospitalConfig.developerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-cyan-400 transition-colors underline decoration-white/10 hover:decoration-cyan-400/60 underline-offset-4"
            >
              {hospitalConfig.developerCredit.name}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
