/**
 * DoctorsSection.tsx  –  Single-Doctor Profile (Dr. Ramesh Bhagat)
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CalendarCheck, FileBadge2, UserRound } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';
import { hospitalConfig } from '../../config/hospitalConfig';

gsap.registerPlugin(ScrollTrigger);

export const DoctorsSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { doctor } = hospitalConfig;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { x: -45, opacity: 0, scale: 0.96 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
      gsap.fromTo(
        textRef.current,
        { x: 45, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.1,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.tag-pill'),
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          delay: 0.25,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 74%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="doctors" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full translate-x-1/3"
          style={{ background: 'radial-gradient(circle, rgba(0,160,255,0.14) 0%, transparent 70%)', filter: 'blur(70px)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-6 h-px bg-cyan-400" />
            MEET YOUR PHYSICIAN
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight tracking-tight">
            Single-Doctor <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Continuity.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait Card */}
          <div ref={cardRef} className="lg:col-span-5 flex justify-center">
            <div
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl overflow-hidden glass-panel-glow border border-cyan-400/30 p-5 flex items-center justify-center"
              style={{ boxShadow: '0 0 50px rgba(0,180,255,0.18)' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-cyan-400/25"
              />
              {doctor.imageSrc ? (
                <img
                  src={doctor.imageSrc}
                  alt={doctor.imageAlt}
                  loading="lazy"
                  className="relative z-10 w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <div className="relative z-10 w-full h-full rounded-2xl border border-dashed border-cyan-400/30 bg-[#040d1c]/80 p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full border border-cyan-400/40 bg-cyan-400/10 flex items-center justify-center text-cyan-300 mb-5">
                    <UserRound className="w-10 h-10" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-mono-hud text-cyan-400 tracking-[0.18em]">
                    PORTRAIT PLACEHOLDER
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {doctor.name}
                  </p>
                  <p className="mt-1.5 text-xs text-neutral-400 max-w-[220px] leading-relaxed">
                    Supply verified physician portrait in{' '}
                    <code className="text-cyan-300">src/config/hospitalConfig.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Credentials & Bio */}
          <div ref={textRef} className="lg:col-span-7 glass-panel-glow rounded-3xl p-7 sm:p-10 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-mono-hud text-cyan-400 tracking-[0.2em]">
                  {doctor.designation.toUpperCase()}
                </p>
                <h3 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-white">
                  {doctor.name}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-[10px] font-mono-hud text-cyan-300 tracking-widest">
                {doctor.code}
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <dt className="flex items-center gap-2 text-[10px] font-mono-hud text-cyan-400 tracking-wider">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  QUALIFICATIONS
                </dt>
                <dd className="mt-2 text-sm text-neutral-200 font-medium">
                  {doctor.qualifications}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <dt className="flex items-center gap-2 text-[10px] font-mono-hud text-cyan-400 tracking-wider">
                  <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  EXPERIENCE
                </dt>
                <dd className="mt-2 text-sm text-neutral-200 font-medium">
                  {doctor.experience}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <dt className="flex items-center gap-2 text-[10px] font-mono-hud text-cyan-400 tracking-wider">
                  <FileBadge2 className="w-3.5 h-3.5" aria-hidden="true" />
                  REGISTRATION
                </dt>
                <dd className="mt-2 text-sm text-neutral-200 font-medium">
                  {doctor.registration}
                </dd>
              </div>
            </dl>

            <p className="mt-6 text-sm sm:text-base text-neutral-300 leading-relaxed border-l-2 border-cyan-400/50 pl-4">
              {doctor.bio}
            </p>

            <div className="mt-6">
              <h4 className="text-[10px] font-mono-hud text-cyan-400 tracking-[0.2em] mb-3">
                AREAS OF CLINICAL PRACTICE
              </h4>
              <div className="flex flex-wrap gap-2">
                {doctor.clinicalServices.map((tag) => (
                  <span
                    key={tag}
                    className="tag-pill px-3.5 py-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/5 text-xs text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
                onMouseEnter={() => medicalAudio.playHover()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-xs font-bold tracking-widest hover:shadow-[0_0_30px_rgba(0,200,255,0.5)] transition-all hover:-translate-y-0.5 group"
              >
                <span>REQUEST CONSULTATION</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
