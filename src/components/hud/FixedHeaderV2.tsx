/**
 * FixedHeaderV2.tsx  –  BHAGATHOSPITAL floating navigation bar
 */
import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { medicalAudio } from './AudioSynthesizer';
import { hospitalConfig } from '../../config/hospitalConfig';

interface FixedHeaderV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'hero',       label: 'HOME' },
  { id: 'about',      label: 'ABOUT' },
  { id: 'services',   label: 'SERVICES' },
  { id: 'doctors',    label: 'DOCTOR' },
  { id: 'journey',    label: 'JOURNEY' },
  { id: 'facilities', label: 'FACILITIES' },
  { id: 'footer',     label: 'CONTACT' },
];

export const FixedHeaderV2: React.FC<FixedHeaderV2Props> = ({ onOpenBooking, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-3 sm:py-4'
      } px-3 sm:px-4 md:px-8 pointer-events-none`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between rounded-full px-3 sm:px-5 py-2.5 sm:py-3 pointer-events-auto transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'glass-panel shadow-[0_0_30px_rgba(0,180,255,0.18)]'
            : 'bg-navy-950/40 backdrop-blur-sm'
        } border border-white/10`}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => { medicalAudio.playClick(); onNavigate('hero'); }}
          onMouseEnter={() => medicalAudio.playHover()}
          className="flex items-center gap-2 sm:gap-3 group text-left"
        >
          <span
            className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0"
            style={{ background: 'rgba(0,200,255,0.1)', border: '1.5px solid rgba(0,200,255,0.4)' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" aria-hidden="true">
              <rect x="10" y="4" width="4" height="16" rx="1.5" fill="rgba(0,200,255,0.9)" />
              <rect x="4" y="10" width="16" height="4" rx="1.5" fill="rgba(0,200,255,0.9)" />
            </svg>
            <span className="absolute inset-0 rounded-full bg-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
          <span className="flex flex-col">
            <span className="font-display font-bold text-xs sm:text-sm text-white tracking-[0.14em] sm:tracking-[0.18em]">
              {hospitalConfig.brandMark}
            </span>
            <span className="text-[8px] sm:text-[9px] font-mono-hud text-neutral-400 tracking-wider hidden xs:block">
              {hospitalConfig.city.toUpperCase()} &middot; {hospitalConfig.doctor.designation.toUpperCase()}
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 font-mono-hud text-[10px] tracking-[0.18em] text-neutral-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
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
          <button
            type="button"
            className="lg:hidden p-2 rounded-full border border-white/10 bg-white/5 text-white"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <a
            href={hospitalConfig.contact.phoneHref}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 font-mono-hud text-[9px] sm:text-[10px] tracking-widest hover:bg-cyan-400/20 transition-all"
            aria-label={`Call Bhagat Hospital at ${hospitalConfig.contact.phoneDisplay}`}
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">{hospitalConfig.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => { medicalAudio.playClick(); onOpenBooking(); }}
            onMouseEnter={() => medicalAudio.playHover()}
            className="hidden sm:flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-mono-hud text-[9px] sm:text-[10px] font-bold tracking-widest hover:shadow-[0_0_20px_rgba(0,200,255,0.5)] transition-all"
          >
            <Calendar className="w-3 h-3" aria-hidden="true" />
            BOOK CONSULT
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden mt-2 mx-auto max-w-7xl pointer-events-auto glass-panel rounded-2xl border border-white/10 p-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { medicalAudio.playClick(); setMobileOpen(false); onNavigate(item.id); }}
              className="text-left px-4 py-2.5 font-mono-hud text-xs tracking-widest text-neutral-200 hover:text-white hover:bg-white/5 rounded-xl transition-all flex items-center justify-between"
            >
              {item.label}
              <span className="text-cyan-400 text-[9px]" aria-hidden="true">→</span>
            </button>
          ))}
          <button
            type="button"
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
