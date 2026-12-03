/**
 * FooterSection.tsx  –  Bhagat Hospital Footer
 */
import React from 'react';
import { Phone, Mail, MapPin, ExternalLink, Clock, Calendar } from 'lucide-react';
import { hospitalConfig } from '../../config/hospitalConfig';

const quickLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Doctor', id: 'doctors' },
  { label: 'Patient Journey', id: 'journey' },
  { label: 'Facilities', id: 'facilities' },
];

export const FooterSection: React.FC<{
  onOpenBooking: () => void;
  onOpenLegal: (path: string) => void;
}> = ({ onOpenBooking, onOpenLegal }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="footer" className="relative overflow-x-clip bg-[#efe9df] text-[#1f1b16] border-t border-[#1f1b16]/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-10 pb-20 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 min-w-0">
            <div className="inline-flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0f766e]/10 border border-[#0f766e]/20 overflow-hidden"
                aria-hidden="true"
              >
                <img src="/images/logo.png" alt="" className="w-full h-full object-contain" />
              </span>
              <span className="font-sans font-semibold text-base text-[#1f1b16]">
                {hospitalConfig.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5e554a]">
              {hospitalConfig.name} — {hospitalConfig.model} in {hospitalConfig.city}, led by{' '}
              {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}).
            </p>
            <p className="mt-4 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee] p-3.5 text-xs leading-relaxed text-[#5e554a]">
              {hospitalConfig.emergencyDisclaimer}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 min-w-0">
            <h3 className="text-xs font-semibold text-[#1f1b16] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-[#5e554a] hover:text-[#0f766e] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 min-w-0">
            <h3 className="text-xs font-semibold text-[#1f1b16] mb-4">
              Consultation services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {hospitalConfig.services.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="text-[#5e554a] hover:text-[#0f766e] transition-colors text-left"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 min-w-0">
            <h3 className="text-xs font-semibold text-[#1f1b16] mb-4">
              Contact &amp; location
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={hospitalConfig.contact.phoneHref}
                  className="flex items-start gap-3 text-[#5e554a] hover:text-[#0f766e] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0f766e] mt-0.5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-xs text-[#1f1b16] font-medium pt-0.5">{hospitalConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              {hospitalConfig.contact.email && (
                <li>
                  <a
                    href={`mailto:${hospitalConfig.contact.email}`}
                    className="flex items-start gap-3 text-[#5e554a] hover:text-[#0f766e] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#0f766e] mt-0.5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-xs">{hospitalConfig.contact.email}</span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3 text-[#5e554a]">
                <Clock className="w-4 h-4 text-[#0f766e] mt-0.5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-xs">
                  {hospitalConfig.contact.timings.includes('Pending')
                    ? 'Call for daily consultation hours'
                    : hospitalConfig.contact.timings}
                </span>
              </li>
              <li>
                <a
                  href={hospitalConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#5e554a] hover:text-[#0f766e] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#0f766e] mt-0.5 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    {hospitalConfig.contact.addressLine1}, {hospitalConfig.contact.addressLine2}
                  </span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-5 w-full h-11 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] active:scale-[0.99] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Book appointment</span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-5 border-t border-[#1f1b16]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7b7266]">
          <div>
            &copy; {new Date().getFullYear()} {hospitalConfig.name}, Bhuj. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center sm:justify-end gap-5">
            {[
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms & Conditions', href: '/terms-and-conditions' },
              { label: 'Disclaimer', href: '/medical-disclaimer' },
            ].map(({ label, href }) => (
              <button
                key={label}
                type="button"
                onClick={() => onOpenLegal(href)}
                className="hover:text-[#1f1b16] transition-colors inline-flex items-center gap-1"
              >
                {label}
                <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Developer Credit */}
        <div className="mt-4 text-center text-xs text-[#7b7266]">
          {hospitalConfig.developerCredit.prefix}{' '}
          <a
            href={hospitalConfig.developerCredit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5e554a] hover:text-[#0f766e] transition-colors underline underline-offset-4"
          >
            {hospitalConfig.developerCredit.name}
          </a>
        </div>
      </div>
    </footer>
  );
};
