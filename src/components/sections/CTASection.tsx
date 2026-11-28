/**
 * CTASection.tsx  –  Section 8: Final CTA "Your Health, Our Priority."
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';

gsap.registerPlugin(ScrollTrigger);

export const CTASection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const heartRef   = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
      gsap.fromTo(heartRef.current, { scale: 0.6, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)', delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
      // Heartbeat pulse loop
      gsap.to(heartRef.current, {
        scale: 1.07, duration: 0.3, repeat: -1, yoyo: true, ease: 'power1.inOut',
        repeatDelay: 0.9,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="cta" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      {/* Cyan glow background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(0,100,220,0.28) 0%, rgba(0,20,60,0.5) 50%, transparent 100%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,180,255,0.2) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        {/* Top separator */}
        <svg className="absolute top-0 left-0 w-full h-10 sm:h-14 md:h-16 lg:h-20" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0,80 Q360,20 720,60 Q1080,80 1440,30 L1440,0 L0,0 Z" fill="rgba(0,10,25,0.6)" />
          <path d="M0,80 Q360,20 720,60 Q1080,80 1440,30" stroke="rgba(0,200,255,0.25)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-8">
        {/* Animated 3D Heart */}
        <div ref={heartRef} className="relative w-40 h-40 flex items-center justify-center">
          {/* Orbital rings */}
          <div className="absolute inset-0 rounded-full animate-spin"
            style={{ border: '1px solid rgba(0,200,255,0.2)', animationDuration: '10s' }} />
          <div className="absolute inset-4 rounded-full"
            style={{ border: '1px dashed rgba(0,200,255,0.15)', animation: 'spin 7s linear infinite reverse' }} />

          {/* Glow */}
          <div className="absolute inset-6 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(0,200,255,0.3) 0%, transparent 70%)', filter: 'blur(12px)' }} />

          {/* Heart SVG */}
          <svg viewBox="0 0 80 80" className="relative w-24 h-24 drop-shadow-[0_0_20px_rgba(0,200,255,0.8)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(0,200,255,0.9)" />
                <stop offset="100%" stopColor="rgba(0,100,220,0.9)" />
              </linearGradient>
            </defs>
            <path d="M40 68 C40 68 10 50 10 28 C10 18 18 10 28 10 C34 10 39 13 40 17 C41 13 46 10 52 10 C62 10 70 18 70 28 C70 50 40 68 40 68Z"
              fill="url(#heartGrad)" />
            {/* ECG line */}
            <path d="M12,38 L20,38 L24,28 L28,48 L32,34 L35,40 L38,38 L52,38 L56,30 L60,38 L68,38"
              stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
          </svg>
        </div>

        {/* Text */}
        <div ref={textRef} className="flex flex-col items-center gap-5">
          <div className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.3em]">YOUR HEALTH · OUR PRIORITY</div>
          <h2 className="font-display font-black text-[2.4rem] xs:text-5xl sm:text-6xl lg:text-[5rem] text-white leading-[0.95] tracking-tight">
            Your Health,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-white">Our Priority.</span>
          </h2>
          <p className="text-neutral-300 text-lg max-w-lg leading-relaxed">
            Take the first step towards better health today. Our team is ready to provide you with the best care possible.
          </p>
          <button
            onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
            onMouseEnter={() => medicalAudio.playHover()}
            className="group flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-sm font-black tracking-widest shadow-[0_0_40px_rgba(0,200,255,0.6)] hover:shadow-[0_0_70px_rgba(0,200,255,0.9)] transition-all hover:-translate-y-1"
          >
            BOOK APPOINTMENT
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Bottom metrics */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-4">
          {[['50+', 'Beds'], ['1+', 'Doctors'], ['24/7', 'Emergency'], ['500+', 'Patients']].map(([v, l]) => (
            <div key={l} className="flex flex-col items-center gap-1">
              <span className="font-display font-bold text-2xl text-white">{v}</span>
              <span className="text-[9px] font-mono-hud text-neutral-400 tracking-[0.2em]">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
