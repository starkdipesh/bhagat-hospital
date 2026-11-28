import React, { useState } from 'react';
import { Activity, Phone, VolumeX, Calendar, Menu, X } from 'lucide-react';
import { medicalAudio } from './AudioSynthesizer';

interface FixedHeaderProps {
  onOpenBooking: () => void;
  onNavigate: (sectionId: string) => void;
}

export const FixedHeader: React.FC<FixedHeaderProps> = ({ onOpenBooking, onNavigate }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'hero', num: '01', label: 'MANIFESTO' },
    { id: 'services', num: '02', label: 'CENTERS' },
    { id: 'doctor', num: '03', label: 'PHYSICIAN' },
    { id: 'nursing', num: '04', label: 'INPATIENT' },
    { id: 'tour', num: '05', label: 'FACILITY' },
    { id: 'stats', num: '06', label: 'OUTCOMES' },
    { id: 'location', num: '07', label: 'TERMINAL' }
  ];

  const toggleSound = () => {
    const muted = medicalAudio.toggleMute();
    setIsMuted(muted);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-4 transition-all duration-300 pointer-events-none"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsMobileMenuOpen(false);
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel rounded-full px-5 py-3 border border-white/10 shadow-2xl pointer-events-auto">
        {/* Brand & Telemetry Status */}
        <button
          type="button"
          className="header-brand flex items-center gap-3 cursor-pointer group text-left"
          onClick={() => {
            medicalAudio.playClick();
            onNavigate('hero');
          }}
          data-cursor="BHAGAT"
        >
          <span className="relative w-8 h-8 rounded-full bg-hospital-brand/10 border border-hospital-brand/40 flex items-center justify-center overflow-hidden">
            <Activity className="w-4 h-4 text-hospital-brand animate-pulse" aria-hidden="true" />
            <span className="absolute inset-0 bg-hospital-brand/20 group-hover:bg-hospital-brand/40 transition-colors" />
          </span>

          <span className="flex flex-col">
            <span className="flex items-center gap-2">
              <span className="font-display font-bold text-sm tracking-[0.2em] text-white">
                BHAGAT
              </span>
              <span className="text-[10px] font-mono-hud text-hospital-brand tracking-widest px-1.5 py-0.5 rounded-full border border-hospital-brand/30 bg-hospital-brand/5">
                APEX CARE
              </span>
            </span>
            <span className="text-[10px] font-mono-hud text-neutral-400 tracking-wider">
              DR. RAMESH BHAGAT // BHUJ
            </span>
          </span>
        </button>

        {/* Center Navigation - Desktop (Igloo-style monospace bracketed items) */}
        <nav className="hidden lg:flex items-center gap-5 font-mono-hud text-[11px] tracking-[0.16em] text-neutral-400">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                medicalAudio.playClick();
                onNavigate(item.id);
              }}
              onMouseEnter={() => medicalAudio.playHover()}
              data-cursor={item.label}
              className="hover:text-white transition-colors relative py-1 group flex items-center gap-1.5"
            >
              <span className="text-hospital-brand/70 text-[9px]">{item.num}</span>
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-hospital-brand transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Header actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="mobile-menu-toggle lg:hidden p-2 rounded-full border border-white/10 text-white bg-white/5"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* Emergency Hotline Beacon */}
          <a
            href="tel:+917069232432"
            onClick={() => medicalAudio.playClick()}
            onMouseEnter={() => medicalAudio.playHover()}
            data-cursor="EMERGENCY"
            className="header-emergency flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition-all text-[11px] font-mono-hud tracking-widest group shadow-[0_0_15px_-3px_rgba(244,63,94,0.3)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <Phone className="w-3 h-3 group-hover:rotate-12 transition-transform" />
            <span className="hidden md:inline">+91 70692 32432</span>
          </a>

          {/* Audio Synthesizer Equalizer Toggle */}
          <button
            onClick={toggleSound}
            data-cursor={isMuted ? 'UNMUTE' : 'MUTE'}
            aria-label="Toggle Heartbeat Sound"
            className="header-audio-toggle flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:border-hospital-brand/60 hover:text-white transition-all text-[10px] font-mono-hud tracking-widest"
            title="Toggle Ambient Medical Sound"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                <span className="hidden sm:inline text-neutral-500">AUDIO OFF</span>
              </>
            ) : (
              <>
                <div className="flex items-end gap-[2px] h-3">
                  <span className="w-[2px] h-3 bg-hospital-brand animate-pulse" />
                  <span className="w-[2px] h-1.5 bg-hospital-brand animate-pulse" style={{ animationDelay: '150ms' }} />
                  <span className="w-[2px] h-2.5 bg-hospital-brand animate-pulse" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="hidden sm:inline text-hospital-brand font-bold">AUDIO ON</span>
              </>
            )}
          </button>

          {/* Book Appointment CTA Pill */}
          <button
            onClick={() => {
              medicalAudio.playClick();
              onOpenBooking();
            }}
            onMouseEnter={() => medicalAudio.playHover()}
            data-cursor="APPOINTMENT"
            className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-black font-mono-hud text-[11px] font-bold tracking-widest hover:bg-hospital-brand hover:text-black transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]"
          >
            <Calendar className="w-3 h-3" />
            <span>BOOK CONSULT</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <nav
        id="mobile-primary-navigation"
        className="mobile-primary-navigation lg:hidden mt-2 p-3 glass-panel rounded-2xl border border-white/10 flex flex-col gap-1 pointer-events-auto"
        aria-label="Primary"
        hidden={!isMobileMenuOpen}
      >
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="px-3 py-2 text-left font-mono-hud text-xs tracking-widest text-neutral-300 hover:text-white hover:bg-white/5 rounded-lg flex items-center justify-between"
            onClick={() => {
              medicalAudio.playClick();
              setIsMobileMenuOpen(false);
              onNavigate(item.id);
            }}
          >
            <span>{item.label}</span>
            <span className="text-hospital-brand text-[10px]">{item.num}</span>
          </button>
        ))}
      </nav>
    </header>
  );
};
