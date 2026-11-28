/**
 * DoctorsSection.tsx  –  Section 5: Meet Our Expert Doctors
 *
 * DATA  : Single doctor – Dr. Ramesh Bhagat, Consultant Physician
 * IMAGES: Drop a real photo at imageSrc (e.g. '/images/dr-ramesh-bhagat.webp')
 *         The <img> tag will render it automatically.
 *         The SVG fallback disappears the moment imageSrc is set.
 *         The dark overlay + glowing border are designed to complement
 *         any real hospital photo (warm-toned or clinical white).
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Star, Award, Clock, Stethoscope } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

/* ================================================================
   DOCTOR DATA  –  update imageSrc with the real photo path later
   ================================================================ */
const DOCTOR = {
  name:     'Dr. Ramesh Bhagat',
  spec:     'Consultant Physician',
  qual:     'MBBS, MD (General Medicine)',
  exp:      '30+ Years',
  code:     'MD-01',
  reg:      'GMC-GJ-12345',                    // update with real registration
  accentColor: 'rgba(0,200,255,0.9)',
  tags:     ['General Medicine', 'Fever & Infections', 'Acute Illness', 'Inpatient Care'],
  bio:      'Dr. Ramesh Bhagat is a highly experienced Consultant Physician with over 30 years of dedicated service in Bhuj, Gujarat. Specialising in acute fever management, medical diagnosis and continuous inpatient care, he has treated over 1,50,000 patients across Kutch region.',
  rating:   5,
  reviews:  2400,
  // ── IMAGE SLOT ───────────────────────────────────────────────────
  // Set this to your real doctor photo path, e.g. '/images/dr-ramesh-bhagat.webp'
  // Leave empty ('') to show the illustrated SVG fallback.
  imageSrc: '',
};

/* ================================================================
   ILLUSTRATED FALLBACK AVATAR (hides when imageSrc is set)
   ================================================================ */
function DoctorIllustration() {
  return (
    <svg viewBox="0 0 320 420" className="absolute inset-0 w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background wash */}
      <rect width="320" height="420" fill="rgba(4,12,30,0.0)" />

      {/* Scan-line grid overlay */}
      {[...Array(14)].map((_, r) => (
        <line key={r} x1="0" y1={r * 30} x2="320" y2={r * 30}
          stroke="rgba(0,200,255,0.03)" strokeWidth="1" />
      ))}

      {/* Glow halo behind head */}
      <ellipse cx="160" cy="120" rx="80" ry="80" fill="rgba(0,180,255,0.07)" />
      <ellipse cx="160" cy="120" rx="55" ry="55" fill="rgba(0,220,255,0.06)" />

      {/* White-coat torso (body) */}
      <path d="M60,230 L100,210 L160,230 L220,210 L260,230 L268,420 L52,420 Z"
        fill="rgba(240,245,255,0.92)" />
      {/* Collar shadow */}
      <path d="M100,210 L160,255 L220,210" fill="rgba(0,10,30,0.18)" />
      {/* Pocket */}
      <rect x="90" y="275" width="40" height="30" rx="3"
        fill="rgba(0,10,30,0.05)" stroke="rgba(0,200,255,0.2)" strokeWidth="0.8" />
      <line x1="102" y1="280" x2="102" y2="300" stroke="rgba(0,200,255,0.4)" strokeWidth="1" />
      <line x1="110" y1="280" x2="110" y2="300" stroke="rgba(0,200,255,0.3)" strokeWidth="1" />

      {/* Stethoscope */}
      <path d="M135,230 Q118,265 122,290 Q128,315 160,315 Q192,315 198,290 Q202,265 185,230"
        stroke="rgba(0,200,255,0.9)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="160" cy="315" r="10" fill="rgba(0,180,255,0.7)"
        stroke="rgba(0,220,255,0.9)" strokeWidth="1.5" />

      {/* ID badge */}
      <rect x="140" y="260" width="40" height="28" rx="3"
        fill="rgba(0,8,22,0.8)" stroke="rgba(0,200,255,0.5)" strokeWidth="1" />
      <text x="160" y="272" textAnchor="middle" fill="rgba(0,200,255,0.9)"
        fontSize="6" fontFamily="monospace" letterSpacing="1">MD-01</text>
      <text x="160" y="282" textAnchor="middle" fill="rgba(255,255,255,0.5)"
        fontSize="5" fontFamily="monospace">BHAGAT HOSPITAL</text>

      {/* Neck */}
      <rect x="143" y="183" width="34" height="30" rx="8" fill="rgba(215,175,135,0.75)" />

      {/* Head */}
      <ellipse cx="160" cy="140" rx="52" ry="56" fill="rgba(215,175,135,0.85)" />

      {/* Hair */}
      <ellipse cx="160" cy="96" rx="52" ry="28" fill="rgba(55,38,22,0.9)" />
      <path d="M108,110 Q160,88 212,110" fill="rgba(55,38,22,0.9)" />

      {/* Eyes */}
      <ellipse cx="142" cy="136" rx="7" ry="8" fill="rgba(35,22,12,0.95)" />
      <ellipse cx="178" cy="136" rx="7" ry="8" fill="rgba(35,22,12,0.95)" />
      <ellipse cx="144" cy="134" rx="2.5" ry="2.5" fill="rgba(255,255,255,0.9)" />
      <ellipse cx="180" cy="134" rx="2.5" ry="2.5" fill="rgba(255,255,255,0.9)" />
      <ellipse cx="145" cy="133" rx="1.2" ry="1.2" fill="rgba(0,0,0,0.6)" />
      <ellipse cx="181" cy="133" rx="1.2" ry="1.2" fill="rgba(0,0,0,0.6)" />

      {/* Eyebrows */}
      <path d="M133,122 Q142,117 152,121" stroke="rgba(55,38,22,0.9)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M168,121 Q178,117 187,122" stroke="rgba(55,38,22,0.9)" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M157,148 Q155,160 160,164 Q165,160 163,148" stroke="rgba(180,130,90,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Confident slight smile */}
      <path d="M148,174 Q160,183 172,174" stroke="rgba(170,110,75,0.8)" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Frame corner decoration */}
      <line x1="0" y1="0" x2="20" y2="0" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
      <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
      <line x1="300" y1="0" x2="320" y2="0" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
      <line x1="320" y1="0" x2="320" y2="20" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
    </svg>
  );
}

/* ================================================================
   MAIN SECTION
   ================================================================ */
export const DoctorsSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef    = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current, { x: -60, opacity: 0, scale: 0.95 }, {
        x: 0, opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
      gsap.fromTo(textRef.current, { x: 60, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.0, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.tag-pill'),
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power2.out', delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="doctors" className="relative py-24 md:py-32 overflow-hidden">
      {/* BG accent */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px]"
          style={{ background: 'radial-gradient(ellipse, rgba(0,80,200,0.11) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,0 Q720,60 1440,0" stroke="rgba(0,200,255,0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Section label */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            OUR SPECIALIST
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white leading-tight tracking-tight">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Expert Doctor.</span>
          </h2>
          <p className="text-neutral-400 mt-3 text-sm max-w-md mx-auto">Experienced. Dedicated. Always by your side.</p>
        </div>

        {/* ── Full-width premium doctor card ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">

          {/* LEFT: Photo / Illustration */}
          <div ref={cardRef} className="relative group">
            {/* Main frame */}
            <div className="relative overflow-hidden rounded-3xl h-full min-h-[480px]"
              style={{
                border: '1.5px solid rgba(0,200,255,0.3)',
                boxShadow: '0 0 60px rgba(0,180,255,0.18), inset 0 0 40px rgba(0,100,255,0.04)',
                background: 'linear-gradient(145deg, rgba(3,10,28,0.98) 0%, rgba(5,18,45,0.96) 100%)',
              }}>
              {/* Inner glowing border ring */}
              <div className="absolute inset-[6px] rounded-[22px] pointer-events-none z-10"
                style={{ border: '1px solid rgba(255,255,255,0.05)' }} />

              {/* ── REAL IMAGE (renders when imageSrc is set) ───────────────
                  The image fills the entire frame with object-cover.
                  The gradient overlay at the bottom blends it into the card's
                  dark background so text below reads cleanly regardless of
                  the photo's colour temperature (warm indoor lighting or
                  clinical white). ──────────────────────────────────────── */}
              {DOCTOR.imageSrc ? (
                <>
                  <img
                    src={DOCTOR.imageSrc}
                    alt={`${DOCTOR.name} – ${DOCTOR.spec}`}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                  {/* Bottom gradient so the glow-frame doesn't clash with photo */}
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(3,10,28,0.72) 0%, transparent 55%)' }} />
                </>
              ) : (
                /* Illustrated fallback */
                <div className="absolute inset-0">
                  {/* Scan-line background */}
                  <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(0,200,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,1) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                  <DoctorIllustration />
                </div>
              )}

              {/* HUD overlay — always visible */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 text-[8px] font-mono-hud text-cyan-400 opacity-70 z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {DOCTOR.code} // VERIFIED SPECIALIST
              </div>
              <div className="absolute top-4 right-4 flex gap-0.5 z-20">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Qualification ribbon */}
              <div className="absolute bottom-4 left-4 right-4 z-20 glass-panel rounded-xl px-4 py-3 flex items-center gap-3">
                <Stethoscope className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-white text-xs font-semibold">{DOCTOR.qual}</div>
                  <div className="text-[9px] font-mono-hud text-neutral-400">REG: {DOCTOR.reg}</div>
                </div>
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="absolute -bottom-5 -right-5 glass-panel-glow px-5 py-4 rounded-2xl text-center z-30"
              style={{ boxShadow: '0 0 30px rgba(0,200,255,0.2)' }}>
              <div className="font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-300">
                {DOCTOR.exp}
              </div>
              <div className="text-[9px] font-mono-hud text-neutral-400 mt-0.5">EXPERIENCE</div>
            </div>
          </div>

          {/* RIGHT: Info panel */}
          <div ref={textRef} className="glass-panel-glow rounded-3xl p-8 flex flex-col gap-6 justify-between">
            {/* Name & designation */}
            <div>
              <div className="text-[10px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-2">
                BHAGATHOSPITAL · BHUJ
              </div>
              <h3 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight mb-1">
                {DOCTOR.name}
              </h3>
              <p className="text-cyan-300 font-mono-hud text-sm tracking-wider">{DOCTOR.spec}</p>
            </div>

            {/* Bio */}
            <p className="text-neutral-300 text-sm leading-relaxed">{DOCTOR.bio}</p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Clock className="w-4 h-4 text-cyan-400" />, value: '30+', label: 'Years Exp.' },
                { icon: <Award className="w-4 h-4 text-yellow-400" />, value: '1,50,000+', label: 'Patients' },
                { icon: <Star  className="w-4 h-4 text-yellow-400 fill-yellow-400" />, value: `${DOCTOR.rating}.0 / 5`, label: `${DOCTOR.reviews.toLocaleString()} Reviews` },
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center p-3 rounded-xl"
                  style={{ background: 'rgba(0,20,50,0.4)', border: '1px solid rgba(0,200,255,0.1)' }}>
                  {s.icon}
                  <div className="font-display font-bold text-white text-sm mt-1">{s.value}</div>
                  <div className="text-[9px] font-mono-hud text-neutral-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Speciality tags */}
            <div className="flex flex-wrap gap-2">
              {DOCTOR.tags.map((tag, i) => (
                <span key={i} className="tag-pill text-[10px] font-mono-hud px-3 py-1.5 rounded-full"
                  style={{
                    background: 'rgba(0,200,255,0.08)',
                    border: '1px solid rgba(0,200,255,0.25)',
                    color: 'rgba(0,220,255,0.9)',
                  }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
              onMouseEnter={() => medicalAudio.playHover()}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-mono-hud text-sm font-bold tracking-widest text-black transition-all hover:-translate-y-0.5 group"
              style={{
                background: 'linear-gradient(90deg, rgba(0,200,255,1) 0%, rgba(0,140,255,1) 100%)',
                boxShadow: '0 0 30px rgba(0,200,255,0.4)',
              }}
            >
              BOOK APPOINTMENT WITH DR. BHAGAT
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Emergency note */}
            <p className="text-center text-[10px] font-mono-hud text-neutral-500">
              24/7 EMERGENCY LINE ·{' '}
              <a href="tel:+917069232432" className="text-cyan-400 hover:text-white transition-colors">
                +91 70692 32432
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
