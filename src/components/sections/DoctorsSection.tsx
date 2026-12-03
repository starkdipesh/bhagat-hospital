/**
 * DoctorsSection.tsx  –  Single-Doctor Profile (Dr. Ramesh Bhagat)
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CalendarCheck, FileBadge2, UserRound } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';

gsap.registerPlugin(ScrollTrigger);

export const DoctorsSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { config: hospitalConfig } = useHospitalContent();
  const { doctor, sectionHeaders } = hospitalConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: 0.1,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="doctors" className="relative overflow-x-clip py-12 md:py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/8">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{sectionHeaders.doctorsEyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {sectionHeaders.doctorsHeading}{' '}
            <span className="text-[#0f766e]">{sectionHeaders.doctorsHeadingAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Portrait Frame */}
          <div ref={cardRef} className="lg:col-span-5 min-w-0 flex">
            <div className="w-full min-h-[260px] sm:min-h-[320px] rounded-xl overflow-hidden bg-[#efe9df] border border-[#1f1b16]/10 flex items-center justify-center">
              {doctor.imageSrc ? (
                <img
                  src={doctor.imageSrc}
                  alt={doctor.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full border border-[#1f1b16]/12 bg-[#fdfbf7] flex items-center justify-center text-[#0f766e] mb-4">
                    <UserRound className="w-7 h-7" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="text-base font-medium text-[#1f1b16]">
                    {doctor.name}
                  </p>
                  <p className="mt-1 text-xs text-[#7b7266]">
                    {doctor.designation}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Credentials & Bio */}
          <div ref={textRef} className="lg:col-span-7 min-w-0 bg-[#fdfbf7] rounded-xl p-6 sm:p-8 border border-[#1f1b16]/8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#1f1b16]/8">
                <div>
                  <p className="text-xs font-medium text-[#0f766e]">
                    {doctor.designation}
                  </p>
                  <h3 className="mt-1 font-display font-normal text-3xl text-[#1f1b16]">
                    {doctor.name}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md border border-[#1f1b16]/10 bg-[#f7f4ee] font-mono text-xs text-[#5e554a]">
                  {doctor.code}
                </span>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg border border-[#1f1b16]/8 bg-[#f7f4ee] p-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7b7266]">
                    <Award className="w-3.5 h-3.5 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Qualifications</span>
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1f1b16] font-medium">
                    {doctor.qualifications.includes('Pending') ? 'Consultant Physician (MD)' : doctor.qualifications}
                  </dd>
                </div>
                <div className="rounded-lg border border-[#1f1b16]/8 bg-[#f7f4ee] p-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7b7266]">
                    <CalendarCheck className="w-3.5 h-3.5 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Practice model</span>
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1f1b16] font-medium">
                    {doctor.experience.includes('Pending') ? 'Single-doctor clinic' : doctor.experience}
                  </dd>
                </div>
                <div className="rounded-lg border border-[#1f1b16]/8 bg-[#f7f4ee] p-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7b7266]">
                    <FileBadge2 className="w-3.5 h-3.5 text-[#0f766e]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1f1b16] font-medium">
                    {doctor.registration.includes('Pending') ? hospitalConfig.city : doctor.registration}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-sm sm:text-base text-[#5e554a] leading-relaxed border-l-2 border-[#0f766e]/40 pl-4">
                {doctor.bio}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-medium text-[#7b7266] mb-3">
                  Areas of clinical practice
                </h4>
                <div className="flex flex-wrap gap-2">
                  {doctor.clinicalServices.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-md border border-[#1f1b16]/10 bg-[#f7f4ee] text-xs text-[#1f1b16]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1f1b16]/8">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] active:scale-[0.99] transition-colors"
              >
                <span>Request consultation</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
