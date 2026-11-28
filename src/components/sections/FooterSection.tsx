/**
 * FooterSection.tsx  –  Section 9: Cinematic Animated Footer
 * Features: ECG sweep, animated grid, staggered GSAP reveals,
 * glowing brand, floating particles, magnetic link hovers
 */
import React, { useEffect, useRef } from 'react';
import { Activity, Phone, Mail, MapPin, ExternalLink, Heart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Home',          id: 'hero' },
  { label: 'About Us',      id: 'about' },
  { label: 'Departments',   id: 'departments' },
  { label: 'Doctors',       id: 'doctors' },
  { label: 'Facilities',    id: 'facilities' },
  { label: 'Contact',       id: 'footer' },
];

const services = [
  'Emergency Care',
  'Diagnostic Services',
  'Surgery',
  'Maternity Care',
  'Wellness Programs',
  'Telemedicine',
];

/* ── Particle node data (stable — no Math.random in render) ── */
const PARTICLES = [
  { id: 0,  x: 11, y: 23, s: 2, c: 0 }, { id: 1,  x: 84, y: 70, s: 1, c: 1 },
  { id: 2,  x: 37, y: 51, s: 3, c: 2 }, { id: 3,  x: 62, y: 14, s: 2, c: 0 },
  { id: 4,  x: 93, y: 38, s: 1, c: 1 }, { id: 5,  x: 24, y: 78, s: 2, c: 2 },
  { id: 6,  x: 56, y: 32, s: 1, c: 0 }, { id: 7,  x: 79, y: 59, s: 3, c: 1 },
  { id: 8,  x: 18, y: 45, s: 2, c: 2 }, { id: 9,  x: 44, y: 88, s: 1, c: 0 },
  { id: 10, x: 71, y: 25, s: 2, c: 1 }, { id: 11, x: 8,  y: 62, s: 3, c: 2 },
  { id: 12, x: 48, y: 18, s: 1, c: 0 }, { id: 13, x: 90, y: 72, s: 2, c: 1 },
  { id: 14, x: 33, y: 35, s: 1, c: 2 }, { id: 15, x: 67, y: 55, s: 3, c: 0 },
  { id: 16, x: 15, y: 82, s: 2, c: 1 }, { id: 17, x: 52, y: 44, s: 1, c: 2 },
];
const pColors = [
  'rgba(0,200,255,0.65)',
  'rgba(255,255,255,0.35)',
  'rgba(0,120,220,0.5)',
];

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 bg-white/5 text-neutral-400 hover:border-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/15 transition-all duration-300 hover:scale-110"
    >
      {children}
    </a>
  );
}

export const FooterSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const footerRef   = useRef<HTMLElement>(null);
  const ecgGroupRef = useRef<SVGGElement>(null);
  const brandRef    = useRef<HTMLDivElement>(null);
  const col1Ref    = useRef<HTMLDivElement>(null);
  const col2Ref    = useRef<HTMLDivElement>(null);
  const col3Ref    = useRef<HTMLDivElement>(null);
  const col4Ref    = useRef<HTMLDivElement>(null);
  const bottomRef  = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      /* ECG full-width sweep reveal (avoids strokeDasharray / non-scaling-stroke mismatch on wide screens) */
      if (ecgGroupRef.current) {
        gsap.fromTo(
          ecgGroupRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 2.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: footer, start: 'top 90%', once: true },
          }
        );
      }

      /* Staggered column reveals */
      const cols = [col1Ref.current, col2Ref.current, col3Ref.current, col4Ref.current];
      gsap.fromTo(cols,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, stagger: 0.13, ease: 'power3.out',
          scrollTrigger: { trigger: footer, start: 'top 82%', once: true },
        }
      );

      /* Brand glow pulse */
      if (brandRef.current) {
        gsap.to(brandRef.current, {
          filter: 'drop-shadow(0 0 22px rgba(0,200,255,0.7))',
          duration: 2.0, repeat: -1, yoyo: true, ease: 'sine.inOut',
        });
      }

      /* Bottom bar fade */
      if (bottomRef.current) {
        gsap.fromTo(bottomRef.current,
          { opacity: 0, y: 16 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: footer, start: 'top 82%', once: true },
          }
        );
      }

      /* Grid lines parallax scroll */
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

      /* Floating particles */
      footer.querySelectorAll<HTMLElement>('.footer-particle').forEach((el, i) => {
        gsap.to(el, {
          y: `${-10 - (i % 3) * 6}px`,
          x: `${((i % 5) - 2) * 5}px`,
          opacity: 0.5 + (i % 3) * 0.15,
          duration: 2.5 + (i % 4) * 0.7,
          repeat: -1, yoyo: true, ease: 'sine.inOut',
          delay: (i * 0.25) % 3,
        });
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} id="footer" className="relative overflow-hidden">

      {/* ── Animated ECG separator ── */}
      <div className="relative pointer-events-none -mb-px" aria-hidden>
        <svg className="w-full h-10 sm:h-14 md:h-16 lg:h-20 block" viewBox="0 0 1440 90" fill="none" preserveAspectRatio="none">
          <defs>
            <filter id="ecgGlow" x="-10%" y="-100%" width="120%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Seamless fill below the ECG curve matching #030810 footer body */}
          <path
            d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30 L1440,90 L0,90 Z"
            fill="#030810"
          />
          <g ref={ecgGroupRef}>
            {/* Glow echo */}
            <path
              d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30"
              stroke="rgba(0,200,255,0.28)" strokeWidth="5" vectorEffect="non-scaling-stroke" fill="none" strokeLinecap="round" filter="url(#ecgGlow)"
            />
            {/* Primary line */}
            <path
              d="M0,45 Q180,12 360,45 L415,45 L430,18 L447,68 L462,28 L476,50 L490,45 Q630,2 720,45 Q905,88 1080,45 L1138,45 L1153,20 L1170,70 L1185,30 L1198,50 L1212,45 Q1325,8 1440,30"
              stroke="rgba(0,200,255,0.75)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" fill="none" strokeLinecap="round" strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* ── Main body ── */}
      <div className="relative bg-[#030810]">

        {/* Animated grid */}
        <div ref={gridRef} className="absolute inset-0 pointer-events-none opacity-25" aria-hidden
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,200,255,0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,200,255,0.07) 1px, transparent 1px)
            `,
            backgroundSize: '56px 56px',
          }}
        />

        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-0 left-1/4 w-[600px] h-[300px] opacity-80"
            style={{ background: 'radial-gradient(ellipse, rgba(0,80,200,0.15) 0%, transparent 70%)', filter: 'blur(70px)' }} />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[250px]"
            style={{ background: 'radial-gradient(ellipse, rgba(0,180,255,0.1) 0%, transparent 70%)', filter: 'blur(55px)' }} />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {PARTICLES.map(p => (
            <div key={p.id} className="footer-particle absolute rounded-full"
              style={{
                left: `${p.x}%`, top: `${p.y}%`,
                width: `${p.s + 1}px`, height: `${p.s + 1}px`,
                background: pColors[p.c],
                opacity: 0.25,
                boxShadow: p.c === 0 ? '0 0 6px rgba(0,200,255,0.8)' : 'none',
              }}
            />
          ))}
          {/* Medical cross icons */}
          {[14, 40, 66, 85].map((x, i) => (
            <div key={`cr-${i}`} className="footer-particle absolute opacity-[0.08]"
              style={{ left: `${x}%`, top: `${18 + i * 16}%` }}>
              <svg viewBox="0 0 20 20" width="14" height="14" fill="rgba(0,200,255,0.8)">
                <rect x="8" y="2" width="4" height="16" rx="1" />
                <rect x="2" y="8" width="16" height="4" rx="1" />
              </svg>
            </div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-6">

          {/* ── Big brand marquee ── */}
          {/* <div className="mb-7 pb-6 border-b border-white/[0.06]">
            <div ref={brandRef}
              className="font-display font-black tracking-tighter leading-none text-center select-none"
              style={{
                fontSize: 'clamp(2.2rem, 6.5vw, 5.5rem)',
                background: 'linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(0,200,255,0.55) 50%, rgba(255,255,255,0.06) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              BHAGATHOSPITAL
            </div>
            <div className="flex items-center justify-center gap-3 mt-2">
              <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-cyan-400/30" />
              <span className="text-[9px] sm:text-[10px] font-mono-hud text-cyan-400/50 tracking-[0.25em] text-center">
                BHUJ, GUJARAT · EST. 1994 · ADVANCED CARE
              </span>
              <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-cyan-400/30" />
            </div>
          </div> */}

          {/* ── 4-column grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

            {/* Col 1: Brand + social */}
            <div ref={col1Ref} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-5 h-5 text-cyan-400" />
                </span>
                <div>
                  <div className="font-display font-bold text-white text-sm tracking-[0.14em]">BHAGATHOSPITAL</div>
                  <div className="text-[9px] font-mono-hud text-neutral-500 mt-0.5">Advanced Care. Brighter Tomorrow.</div>
                </div>
              </div>

              <p className="text-neutral-400 text-xs leading-relaxed">
                A premier multi-specialty hospital in Bhuj, Gujarat providing world-class medical care since 1994.
              </p>

              {/* Animated heartbeat sparkline */}
              <div className="relative h-7 overflow-hidden opacity-60">
                <svg viewBox="0 0 200 28" className="w-full h-full" fill="none">
                  <path
                    d="M0,14 L28,14 L36,4 L44,24 L52,8 L58,14 L78,14 L86,2 L94,26 L102,9 L108,14 L138,14 L146,5 L154,23 L162,10 L168,14 L200,14"
                    stroke="rgba(0,200,255,0.55)" strokeWidth="1.5" strokeLinecap="round"
                    style={{ strokeDasharray: 300, animation: 'footer-ecg-march 2.5s linear infinite' }}
                  />
                </svg>
              </div>

              <div className="flex gap-2 flex-wrap">
                <SocialIcon href="https://facebook.com" label="Facebook">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </SocialIcon>
                <SocialIcon href="https://instagram.com" label="Instagram">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </SocialIcon>
                <SocialIcon href="https://youtube.com" label="YouTube">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
                </SocialIcon>
                <SocialIcon href="https://linkedin.com" label="LinkedIn">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </SocialIcon>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div ref={col2Ref}>
              <h4 className="font-mono-hud text-[11px] text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                QUICK LINKS
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map(({ label, id }) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-neutral-400 text-xs hover:text-white transition-colors flex items-center gap-2 group w-full text-left"
                    >
                      <span className="w-3 h-px bg-neutral-700 group-hover:w-6 group-hover:bg-cyan-400 transition-all duration-300 flex-shrink-0" />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div ref={col3Ref}>
              <h4 className="font-mono-hud text-[11px] text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                OUR SERVICES
              </h4>
              <ul className="flex flex-col gap-3">
                {services.map(svc => (
                  <li key={svc}>
                    <span className="text-neutral-400 text-xs flex items-center gap-2 group">
                      <span className="w-3 h-px bg-neutral-700 group-hover:w-6 group-hover:bg-cyan-400 transition-all duration-300 flex-shrink-0" />
                      {svc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div ref={col4Ref}>
              <h4 className="font-mono-hud text-[11px] text-cyan-400 tracking-[0.2em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-cyan-400/60 flex-shrink-0" />
                CONTACT
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a href="tel:+917069232432" className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">+91 70692 32432</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                        <span className="text-[10px] text-emerald-400 font-mono-hud">24/7 EMERGENCY</span>
                      </div>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@bhagathospital.com" className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 transition-all">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    </span>
                    <div className="text-xs text-white break-all min-w-0">info@bhagathospital.com</div>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-neutral-400">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    </span>
                    <div>
                      <div className="text-xs text-white">Ashirwad Plaza</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">Bhuj, Gujarat 370001</div>
                    </div>
                  </div>
                </li>
              </ul>

              <button
                onClick={onOpenBooking}
                className="mt-6 w-full py-3 rounded-xl relative overflow-hidden group font-mono-hud text-xs font-bold tracking-widest text-black transition-all hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,200,255,0.9) 0%, rgba(0,120,255,0.9) 100%)',
                  boxShadow: '0 0 24px rgba(0,200,255,0.35)',
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Heart className="w-3.5 h-3.5" />
                  BOOK APPOINTMENT
                </span>
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)',
                    animation: 'footer-shimmer 1.4s ease infinite',
                  }}
                />
              </button>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div ref={bottomRef} className="mt-8 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10px] font-mono-hud text-neutral-600">
              <Activity className="w-3 h-3 text-cyan-400/40 flex-shrink-0" />
              <span>© 2026 BHAGATHOSPITAL. ALL RIGHTS RESERVED.</span>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-5">
              {[
                { label: 'Privacy Policy',     href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms-and-conditions' },
                { label: 'Disclaimer',         href: '/medical-disclaimer' },
              ].map(({ label, href }) => (
                <a key={label} href={href}
                  className="text-[10px] font-mono-hud text-neutral-600 hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                >
                  {label}
                  <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Location HUD ── */}
          <div className="mt-4 pt-4 border-t border-white/[0.04] flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-mono-hud text-[9px] text-neutral-700 tracking-widest">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/50 animate-pulse flex-shrink-0" />
              LAT 23.2420° N
            </span>
            <span className="text-white/10 hidden sm:inline">|</span>
            <span>LON 69.6669° E</span>
            <span className="text-white/10 hidden sm:inline">|</span>
            <span className="hidden sm:inline">ELEVATION 110M</span>
            <span className="text-white/10 hidden sm:inline">|</span>
            <span className="text-cyan-400/50">ALL SYSTEMS NOMINAL</span>
          </div>

          {/* ── Signature Developer Credit ── */}
          <div className="mt-3 text-center text-[10px] tracking-[0.12em] text-neutral-600">
            Designed &amp; Developed by{' '}
            <a
              href="https://dipesh-patel.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-cyan-400 transition-colors underline decoration-white/10 hover:decoration-cyan-400/60 underline-offset-4"
            >
              Dipesh Patel
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
