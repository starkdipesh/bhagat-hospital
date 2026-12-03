/**
 * LocationSection.tsx  –  Clinic Location, Timings & Interactive Google Map
 */
import React from 'react';
import { Calendar, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';
import { toGoogleMapsEmbedUrl } from '../../utils/mapsEmbed';

export const LocationSection: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const { config: hospitalConfig } = useHospitalContent();
  const { contact, sectionHeaders } = hospitalConfig;

  const fullAddress = [contact.addressLine1, contact.addressLine2].filter(Boolean).join(', ');
  const mapEmbedUrl = toGoogleMapsEmbedUrl(contact.mapEmbedUrl, contact.mapsUrl, fullAddress);

  if (!mapEmbedUrl) return null;

  const timingsText = contact.timings.includes('Pending')
    ? 'Call for daily consultation hours'
    : contact.timings;

  return (
    <section
      id="location"
      className="relative overflow-x-clip py-12 md:py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
            <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
            <span>{sectionHeaders.locationEyebrow}</span>
          </div>
          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
            {sectionHeaders.locationHeading}{' '}
            <span className="text-[#0f766e]">{sectionHeaders.locationHeadingAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Clinic details card */}
          <div className="lg:col-span-5 rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#0f766e]/10 border border-[#0f766e]/20 text-[#0f766e] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1f1b16] mb-1">Address</div>
                  <p className="text-sm text-[#5e554a] leading-relaxed">
                    {contact.addressLine1}
                    {contact.addressLine2 && (
                      <>
                        <br />
                        {contact.addressLine2}
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#0f766e]/10 border border-[#0f766e]/20 text-[#0f766e] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1f1b16] mb-1">Consultation Hours</div>
                  <p className="text-sm text-[#5e554a]">{timingsText}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#0f766e]/10 border border-[#0f766e]/20 text-[#0f766e] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1f1b16] mb-1">Direct Desk</div>
                  <a
                    href={contact.phoneHref}
                    className="font-mono text-sm font-medium text-[#0f766e] hover:underline"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1f1b16]/8 flex flex-wrap gap-2.5">
              {contact.mapsUrl && (
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[150px] h-10 px-4 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-xs font-medium text-[#1f1b16] hover:bg-[#efe9df] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#5e554a]" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onOpenBooking}
                className="flex-1 min-w-[150px] h-10 px-4 rounded-lg bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-7 rounded-xl border border-[#1f1b16]/10 bg-[#efe9df] overflow-hidden min-h-[280px] sm:min-h-[340px]">
            <iframe
              title={`${hospitalConfig.name} Location Map`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[280px] sm:min-h-[340px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
