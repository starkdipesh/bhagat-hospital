import React from 'react';
import { Calendar, Clock3, MapPin, Navigation, Phone, ArrowUp } from 'lucide-react';
import { medicalAudio } from '../hud/AudioSynthesizer';
import { CreatorCredit } from '../CreatorCredit';
import { getAppPath } from '../../utils/sitePaths';

interface LocationFooterHUDProps {
  onOpenBooking: () => void;
}

const address = '1st Floor, Ashirwad Plaza, Near Reliance Mall, Mundra - Bhuj Rd, Aksha Nagar, Bhuj, Gujarat 370001';
const mapQuery = encodeURIComponent(`Bhagat Hospital, ${address}`);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

export const LocationFooterHUD: React.FC<LocationFooterHUDProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    medicalAudio.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="location" className="relative z-10 pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      
      {/* ======================================================== */}
      {/* 1. MASSIVE IGLOO-STYLE TYPOGRAPHIC MASTHEAD              */}
      {/* ======================================================== */}
      <div className="relative w-full border-b border-white/10 pb-16 mb-20 text-center select-none overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 blur-3xl bg-gradient-to-r from-hospital-brand via-sky-400 to-cyan-200 pointer-events-none" />
        
        <h1 className="font-display font-extrabold text-5xl sm:text-8xl lg:text-[10rem] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-700 leading-none">
          BHAGAT HOSPITAL
        </h1>

        <div className="mt-4 flex items-center justify-center gap-3 text-xs font-mono-hud text-hospital-brand tracking-[0.25em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-hospital-brand animate-ping" />
          <span>APEX HEALTHCARE DISPENSARY · BHUJ, GUJARAT · EST. 1994</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. LOCATION & COMMAND TERMINAL GRID                      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
        
        {/* Left Column: Hospital Coordinates & Timings (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono-hud text-hospital-brand uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-2 rounded-full bg-hospital-brand" />
              <span>TERMINAL TELEMETRY // VISIT US</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
              Direct Clinical Access in Bhuj.
            </h2>
            <p className="text-neutral-400 text-base font-light mt-3 leading-relaxed">
              Centrally situated in Bhuj, Kutch — accessible for urgent outpatient medical triage, general physician consultations, and hospital admissions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-hud text-hospital-brand">
                <MapPin className="w-4 h-4" />
                <span>PHYSICAL LOCATION</span>
              </div>
              <address className="not-italic text-sm text-neutral-300 font-light leading-relaxed">
                {address}
              </address>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-hud text-hospital-brand hover:underline pt-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>OPEN IN GOOGLE MAPS</span>
              </a>
            </div>

            {/* Timings Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-hud text-hospital-brand">
                <Clock3 className="w-4 h-4" />
                <span>OPD CONSULTATION HOURS</span>
              </div>
              <div className="space-y-1.5 text-sm text-neutral-300">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-neutral-400 text-xs">Morning Session</span>
                  <span className="font-mono-hud text-xs text-white">10:00 AM – 01:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="text-neutral-400 text-xs">Evening Session</span>
                  <span className="font-mono-hud text-xs text-white">05:30 PM – 08:30 PM</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-neutral-400 text-xs">Emergency &amp; Admissions</span>
                  <span className="font-mono-hud text-xs text-emerald-400 font-bold">24/7 ACTIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Hotline Banner */}
          <div className="glass-panel p-6 rounded-2xl border border-rose-500/30 bg-rose-500/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
              </span>
              <div>
                <span className="text-[10px] font-mono-hud text-rose-400 font-bold tracking-widest block">
                  EMERGENCY CLINICAL HOTLINE
                </span>
                <a 
                  href="tel:+917069232432"
                  className="text-xl sm:text-2xl font-mono-hud font-bold text-white hover:text-rose-400 transition-colors"
                >
                  +91 70692 32432
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+917069232432"
                onClick={() => medicalAudio.playClick()}
                className="px-5 py-2.5 rounded-full bg-rose-500 text-white font-mono-hud text-xs font-bold tracking-widest hover:bg-rose-600 transition-colors shadow-[0_0_20px_rgba(244,63,94,0.4)] flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>CALL NOW</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  medicalAudio.playClick();
                  onOpenBooking();
                }}
                className="px-5 py-2.5 rounded-full bg-white text-black font-mono-hud text-xs font-bold tracking-widest hover:bg-hospital-brand hover:text-black transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>BOOK CONSULT</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Embedded Map (5 Cols) */}
        <div className="lg:col-span-5 h-full">
          <div className="glass-panel rounded-3xl p-3 border border-white/10 h-full min-h-[380px] flex flex-col">
            <div className="relative w-full flex-1 rounded-2xl overflow-hidden border border-white/5 min-h-[340px]">
              <iframe
                title="Google Maps location for Bhagat Hospital, Bhuj"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0 filter invert-[0.9] hue-rotate-[180deg] contrast-[1.1] opacity-90"
              />
            </div>
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 3. TERMINAL BOTTOM BAR & LEGAL REPOSITORY                */}
      {/* ======================================================== */}
      <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono-hud text-neutral-400">
        
        {/* Copyright */}
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} BHAGAT HOSPITAL, BHUJ.</span>
          <span className="text-white/20">|</span>
          <span className="text-neutral-400">DR. RAMESH BHAGAT · CONSULTANT PHYSICIAN</span>
        </div>

        {/* Legal links */}
        <nav className="flex items-center gap-6" aria-label="Legal information">
          <a href={getAppPath('/privacy-policy')} className="hover:text-white transition-colors">
            PRIVACY POLICY
          </a>
          <a href={getAppPath('/terms-and-conditions')} className="hover:text-white transition-colors">
            TERMS OF SERVICE
          </a>
          <a href={getAppPath('/medical-disclaimer')} className="hover:text-white transition-colors">
            MEDICAL DISCLAIMER
          </a>
        </nav>

        {/* Return to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          data-cursor="TOP"
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white hover:border-hospital-brand hover:bg-white/10 transition-all group"
        >
          <span>RETURN TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-hospital-brand" />
        </button>
      </div>

      <div className="mt-8 text-center text-[10px] font-mono-hud text-neutral-600">
        <CreatorCredit />
      </div>

    </footer>
  );
};
