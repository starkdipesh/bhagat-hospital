/**
 * TestimonialsSection.tsx  –  Section 7: Stories of Hope & Healing
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Pooja Patel',
    role: 'Patient · Cardiac Care',
    text: 'The care and support at BHAGATHOSPITAL was exceptional. Dr. Bhagat and the entire team made me feel at ease during a very difficult time. Truly grateful!',
    rating: 5,
    date: 'Oct 2024',
  },
  {
    name: 'Amit Shah',
    role: 'Patient · Orthopedics',
    text: 'Professional team, modern facilities and kind treatment. Highly recommended. The post-operative care was world-class and I recovered faster than expected.',
    rating: 5,
    date: 'Sep 2024',
  },
  {
    name: 'Sneha Mehta',
    role: 'Patient · Maternity',
    text: 'A hospital that really cares. The nursing staff was incredibly attentive and Dr. Desai guided us through every step. Thank you for everything!',
    rating: 5,
    date: 'Nov 2024',
  },
];

function AvatarSVG({ name, index }: { name: string; index: number }) {
  const colors = ['rgba(0,200,255,0.8)', 'rgba(251,191,36,0.8)', 'rgba(236,72,153,0.8)'];
  const color = colors[index % colors.length];
  const initials = name.split(' ').map(n => n[0]).join('');
  return (
    <div className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
      style={{ background: `${color.replace('0.8)', '0.15)')}`, border: `1.5px solid ${color.replace('0.8)', '0.5)')}`, color: color.replace('0.8)', '1)') }}>
      {initials}
    </div>
  );
}

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current!.querySelectorAll('.testi-card'),
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.14, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] -translate-y-1/2 translate-x-1/3"
          style={{ background: 'radial-gradient(circle, rgba(0,80,200,0.12) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <svg className="absolute top-0 left-0 w-full h-8 sm:h-11 md:h-14 lg:h-[60px]" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0,0 Q720,60 1440,0" stroke="rgba(0,200,255,0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono-hud text-cyan-400 tracking-[0.22em] mb-4">
            <span className="w-8 h-px bg-cyan-400" />
            PATIENT STORIES
            <span className="w-8 h-px bg-cyan-400" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">
            Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">Hope & Healing.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testi-card glass-panel-glow rounded-3xl p-7 flex flex-col gap-5 relative overflow-hidden group hover:-translate-y-1.5 transition-transform">
              {/* Quote glyph */}
              <div className="absolute top-5 right-5 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-cyan-300" />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-neutral-300 text-sm leading-relaxed flex-1">"{t.text}"</p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                <AvatarSVG name={t.name} index={i} />
                <div>
                  <div className="font-display font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-[10px] font-mono-hud text-neutral-400 tracking-wider">{t.role}</div>
                </div>
                <div className="ml-auto text-[9px] font-mono-hud text-neutral-600">{t.date}</div>
              </div>

              {/* Bottom glow */}
              <div className="absolute bottom-0 left-6 right-6 h-px opacity-30"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.8), transparent)' }} />
            </div>
          ))}
        </div>

        {/* Rating summary bar */}
        <div className="mt-8 glass-panel rounded-2xl px-8 py-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-5xl font-display font-black text-white">4.9</div>
            <div>
              <div className="flex gap-1 mb-1">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div>
              <div className="text-[10px] font-mono-hud text-neutral-400">BASED ON 2,400+ REVIEWS</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 flex-1 max-w-xs">
            {[5, 4, 3].map(stars => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-[10px] font-mono-hud text-neutral-400 w-4">{stars}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full" style={{
                    width: stars === 5 ? '88%' : stars === 4 ? '9%' : '3%',
                    background: 'linear-gradient(90deg, rgba(0,200,255,0.8), rgba(0,120,255,0.8))',
                  }} />
                </div>
                <span className="text-[10px] font-mono-hud text-neutral-500 w-8">
                  {stars === 5 ? '88%' : stars === 4 ? '9%' : '3%'}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-[10px] font-mono-hud text-cyan-400">GOOGLE · PRACTO · JUSTDIAL</div>
            <div className="text-[10px] font-mono-hud text-neutral-500">VERIFIED PATIENT REVIEWS</div>
          </div>
        </div>
      </div>
    </section>
  );
};
