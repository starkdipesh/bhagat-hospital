/**
 * FixedHeaderV2.tsx  –  Premium BHAGATHOSPITAL nav for the redesigned site
 */
import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { medicalAudio } from './AudioSynthesizer';

interface FixedHeaderV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'hero',         label: 'HOME' },
  { id: 'about',        label: 'ABOUT' },
  { id: 'departments',  label: 'DEPARTMENTS' },
  { id: 'doctors',      label: 'DOCTORS' },
  { id: 'facilities',   label: 'FACILITIES' },
  { id: 'testimonials', label: 'GALLERY' },
  { id: 'footer',       label: 'CONTACT' },
];

export const FixedHeaderV2: React.FC<FixedHeaderV2Props> = ({ onOpenBooking, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-3 sm:py-4'
      } px-3 sm:px-4 md:px-8 pointer-events-none`}
    >
      <div className={`max-w-7xl mx-auto flex items-center justify-between rounded-full px-3 sm:px-5 py-2.5 sm:py-3 pointer-events-auto transition-all duration-500 ${
        scrolled
          ? 'glass-panel shadow-[0_0_30px_rgba(0,180,255,0.15)]'
          : 'bg-transparent'
      } border border-white/8`}>

        {/* Brand */}
        <button
          type="button"
          onClick={() => { medicalAudio.playClick(); onNavigate('hero'); }}
          onMouseEnter={() => medicalAudio.playHover()}
          className="flex items-center gap-2 sm:gap-3 group"
        >
          <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0"
            style={{ background: 'rgba(0,200,255,0.1)', border: '1.5px solid rgba(0,200,255,0.4)' }}>
            <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
              <rect x="10" y="4" width="4" height="16" rx="1.5" fill="rgba(0,200,255,0.9)" />
              <rect x="4" y="10" width="16" height="4" rx="1.5" fill="rgba(0,200,255,0.9)" />
            </svg>
            <span className="absolute inset-0 rounded-full bg-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
          <span className="flex flex-col">
            <span className="font-display font-bold text-xs sm:text-sm text-white tracking-[0.14em] sm:tracking-[0.18em]">BHAGATHOSPITAL</span>
            <span className="text-[8px] sm:text-[9px] font-mono-hud text-neutral-500 tracking-wider hidden xs:block">BHUJ, GUJARAT · EST. 1994</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 font-mono-hud text-[10px] tracking-[0.18em] text-neutral-400">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { medicalAudio.playClick(); onNavigate(item.id); }}
              onMouseEnter={() => medicalAudio.playHover()}
              className="relative py-1 hover:text-white transition-colors group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-full border border-white/10 bg-white/5 text-white"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* Emergency */}
          <a
            href="tel:+917069232432"
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/8 text-rose-400 font-mono-hud text-[9px] sm:text-[10px] tracking-widest hover:bg-rose-500/20 transition-all"
          >
            <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500" />
            </span>
            <Phone className="w-3 h-3" />
            <span className="hidden sm:inline">+91 70692 32432</span>
          </a>

          {/* Book CTA */}
          <button
            onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
            onMouseEnter={() => medicalAudio.playHover()}
            className="hidden sm:flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-[9px] sm:text-[10px] font-bold tracking-widest hover:shadow-[0_0_20px_rgba(0,200,255,0.5)] transition-all"
          >
            <Calendar className="w-3 h-3" />
            BOOK CONSULT
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden mt-2 mx-auto max-w-7xl pointer-events-auto glass-panel rounded-2xl border border-white/8 p-3 flex flex-col gap-1">
          {navItems.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => { medicalAudio.playClick(); setMobileOpen(false); onNavigate(item.id); }}
              className="text-left px-4 py-2.5 font-mono-hud text-xs tracking-widest text-neutral-300 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
            >
              {item.label}
              <span className="text-cyan-400 text-[9px]">→</span>
            </button>
          ))}
          <button
            onClick={() => { medicalAudio.playClick(); setMobileOpen(false); onOpenBooking(); }}
            className="mt-1 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-xs font-bold tracking-widest"
          >
            BOOK APPOINTMENT
          </button>
        </nav>
      )}
    </header>
  );
};
