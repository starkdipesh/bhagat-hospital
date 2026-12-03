/**
 * FixedHeaderV2.tsx  –  Bhagat Hospital navigation bar
 */
import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

interface FixedHeaderV2Props {
  onOpenBooking: () => void;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'hero',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'services',   label: 'Services' },
  { id: 'doctors',    label: 'Doctor' },
  { id: 'journey',    label: 'Journey' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'footer',     label: 'Contact' },
];

export const FixedHeaderV2: React.FC<FixedHeaderV2Props> = ({ onOpenBooking, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#1f1b16]/10'
          : 'bg-[#f7f4ee]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto h-16 px-6 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-left group min-w-0"
        >
          <span
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0f766e]/10 border border-[#0f766e]/20 overflow-hidden flex-shrink-0"
            aria-hidden="true"
          >
            <img src="/images/logo.png" alt="" className="w-full h-full object-contain" />
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-sans font-semibold text-sm text-[#1f1b16] tracking-tight leading-tight truncate">
              {hospitalConfig.name}
            </span>
            <span className="text-xs text-[#7b7266] hidden sm:block leading-tight truncate">
              {hospitalConfig.city} &middot; {hospitalConfig.doctor.designation}
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5e554a]">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="py-1.5 hover:text-[#1f1b16] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-[#1f1b16]"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <a
            href={hospitalConfig.contact.phoneHref}
            className="flex items-center gap-2 h-9 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-[#1f1b16] text-xs font-medium hover:bg-[#efe9df] transition-colors"
            aria-label={`Call Bhagat Hospital at ${hospitalConfig.contact.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#0f766e]" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline font-mono">{hospitalConfig.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] active:scale-[0.99] transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Book consultation</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { setMobileOpen(false); onNavigate(item.id); }}
              className="text-left px-3 py-2.5 text-sm font-medium text-[#1f1b16] hover:bg-[#efe9df] rounded-lg transition-colors flex items-center justify-between"
            >
              {item.label}
              <span className="text-[#7b7266] text-xs" aria-hidden="true">→</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => { setMobileOpen(false); onOpenBooking(); }}
            className="mt-2 w-full h-11 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] transition-colors"
          >
            Book appointment
          </button>
        </nav>
      )}
    </header>
  );
};
