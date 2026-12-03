import React from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  defaultSectionLayout,
  type HospitalConfig,
  type HighlightIconName,
  type ServiceIconName,
} from '../../config/hospitalConfig';
import type { LegalPageContent } from '../../pages/legalContent';
import type { MediaAsset } from '../../api/cmsClient';
import { extractIframeSrc } from '../../utils/mapsEmbed';
import { ImageField } from './ImageField';

export type ContentTabId =
  | 'global'
  | 'layout'
  | 'navigation'
  | 'hero_about'
  | 'doctor'
  | 'services_journey'
  | 'facilities_testimonials'
  | 'contact_seo'
  | 'legal';

interface ContentEditorsProps {
  tab: ContentTabId;
  config: HospitalConfig;
  legalPages: Record<string, LegalPageContent>;
  onConfigChange: (next: HospitalConfig) => void;
  onLegalChange: (next: Record<string, LegalPageContent>) => void;
  mediaAssets: MediaAsset[];
  onMediaAdded: (asset: MediaAsset) => void;
}

const inputCls =
  'w-full h-10 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-sm text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors';
const textareaCls =
  'w-full p-3 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-sm text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors';
const labelCls = 'block text-xs font-medium text-[#5e554a] mb-1.5';
const cardCls = 'rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] p-5 sm:p-6 space-y-4';

function moveItem<T>(arr: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [removed] = copy.splice(index, 1);
  copy.splice(target, 0, removed);
  return copy;
}

export const ContentEditors: React.FC<ContentEditorsProps> = ({
  tab,
  config,
  legalPages,
  onConfigChange,
  onLegalChange,
  mediaAssets,
  onMediaAdded,
}) => {
  if (tab === 'global') {
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">Hospital Identity &amp; Brand</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Hospital Name</label>
              <input
                className={inputCls}
                value={config.name}
                onChange={(e) => onConfigChange({ ...config, name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Brand Mark</label>
              <input
                className={inputCls}
                value={config.brandMark}
                onChange={(e) => onConfigChange({ ...config, brandMark: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Practice Model</label>
              <input
                className={inputCls}
                value={config.model}
                onChange={(e) => onConfigChange({ ...config, model: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>City &amp; State</label>
              <input
                className={inputCls}
                value={config.city}
                onChange={(e) => onConfigChange({ ...config, city: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Tagline</label>
              <input
                className={inputCls}
                value={config.tagline}
                onChange={(e) => onConfigChange({ ...config, tagline: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Emergency Disclaimer</label>
              <textarea
                rows={3}
                className={textareaCls}
                value={config.emergencyDisclaimer}
                onChange={(e) => onConfigChange({ ...config, emergencyDisclaimer: e.target.value })}
              />
            </div>
          </div>

          <ImageField
            label="Hospital Logo"
            value={config.logoSrc}
            alt={config.logoAlt}
            onChange={(url, nextAlt) =>
              onConfigChange({ ...config, logoSrc: url, logoAlt: nextAlt ?? config.logoAlt })
            }
            onAltChange={(alt) => onConfigChange({ ...config, logoAlt: alt })}
            mediaAssets={mediaAssets}
            onMediaAdded={onMediaAdded}
          />
        </div>

        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl text-[#1f1b16]">Announcement Banner</h3>
              <p className="text-xs text-[#7b7266]">
                Display a clinic notice (holiday timings, health camp, OPD updates) at the top of the page.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1f1b16] cursor-pointer">
              <input
                type="checkbox"
                checked={config.announcementBanner.enabled}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    announcementBanner: { ...config.announcementBanner, enabled: e.target.checked },
                  })
                }
              />
              <span>Enabled</span>
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelCls}>Banner Message</label>
              <input
                className={inputCls}
                value={config.announcementBanner.text}
                placeholder="e.g. Clinic closed this Sunday for maintenance."
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    announcementBanner: { ...config.announcementBanner, text: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Optional Link Label</label>
              <input
                className={inputCls}
                value={config.announcementBanner.ctaLabel ?? ''}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    announcementBanner: { ...config.announcementBanner, ctaLabel: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Optional Link URL</label>
              <input
                className={inputCls}
                value={config.announcementBanner.ctaHref ?? ''}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    announcementBanner: { ...config.announcementBanner, ctaHref: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'layout') {
    const sections = config.sectionLayout?.length ? config.sectionLayout : defaultSectionLayout;
    const moveSection = (idx: number, dir: -1 | 1) => {
      const target = idx + dir;
      if (target < 0 || target >= sections.length) return;
      const next = [...sections];
      [next[idx], next[target]] = [next[target], next[idx]];
      onConfigChange({ ...config, sectionLayout: next });
    };

    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl text-[#1f1b16]">Page Sections (Order &amp; Visibility)</h3>
              <p className="text-xs text-[#7b7266]">
                Reorder how sections appear on the website and toggle individual sections on or off.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onConfigChange({ ...config, sectionLayout: defaultSectionLayout })}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-xs font-medium text-[#1f1b16] hover:bg-[#efe9df] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#5e554a]" />
              <span>Reset Default</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {sections.map((sec, idx) => {
              const isVisible = sec.visible !== false;
              return (
                <div
                  key={sec.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-md bg-[#fdfbf7] border border-[#1f1b16]/10 font-mono text-[11px] text-[#5e554a] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#1f1b16] truncate">{sec.label}</div>
                      <div className="text-[11px] font-mono text-[#7b7266]">#{sec.id}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                        isVisible
                          ? 'bg-[#0f766e]/10 text-[#0f766e]'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {isVisible ? 'Visible' : 'Hidden'}
                    </span>
                    <button
                      type="button"
                      disabled={idx === 0 || sec.id === 'footer'}
                      onClick={() => moveSection(idx, -1)}
                      aria-label={`Move ${sec.label} up`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-[#1f1b16] hover:bg-[#efe9df] disabled:opacity-40 transition-colors"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sections.length - 1 || sec.id === 'footer' || sections[idx + 1]?.id === 'footer'}
                      onClick={() => moveSection(idx, 1)}
                      aria-label={`Move ${sec.label} down`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-[#1f1b16] hover:bg-[#efe9df] disabled:opacity-40 transition-colors"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...sections];
                        next[idx] = { ...sec, visible: !isVisible };
                        onConfigChange({ ...config, sectionLayout: next });
                      }}
                      aria-label={isVisible ? `Hide ${sec.label}` : `Show ${sec.label}`}
                      className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-xs font-medium transition-colors ${
                        isVisible
                          ? 'border-[#0f766e]/25 bg-[#0f766e]/10 text-[#0f766e] hover:bg-[#0f766e]/15'
                          : 'border-[#1f1b16]/12 bg-[#fdfbf7] text-[#5e554a] hover:bg-[#efe9df]'
                      }`}
                    >
                      {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{isVisible ? 'Shown' : 'Hidden'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'navigation') {
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">Top Navbar Controls</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-2 text-sm text-[#1f1b16]">
              <input
                type="checkbox"
                checked={config.navbar.showPhoneButton}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    navbar: { ...config.navbar, showPhoneButton: e.target.checked },
                  })
                }
              />
              <span>Show Phone Button</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-[#1f1b16]">
              <input
                type="checkbox"
                checked={config.navbar.showBookButton}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    navbar: { ...config.navbar, showBookButton: e.target.checked },
                  })
                }
              />
              <span>Show Book Button</span>
            </label>
            <div>
              <label className={labelCls}>Book Button Label</label>
              <input
                className={inputCls}
                value={config.navbar.bookButtonLabel}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    navbar: { ...config.navbar, bookButtonLabel: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className={labelCls}>Navbar Links (Rename, Reorder, or Hide/Unhide)</label>
            {config.navbar.items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex flex-wrap items-center gap-2 p-2.5 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee]"
              >
                <input
                  className="flex-1 min-w-[140px] h-9 px-3 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] text-sm"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...config.navbar.items];
                    next[idx] = { ...item, label: e.target.value };
                    onConfigChange({ ...config, navbar: { ...config.navbar, items: next } });
                  }}
                />
                <span className="font-mono text-xs text-[#7b7266] px-2">#{item.id}</span>
                <button
                  type="button"
                  onClick={() => {
                    const next = [...config.navbar.items];
                    next[idx] = { ...item, visible: !item.visible };
                    onConfigChange({ ...config, navbar: { ...config.navbar, items: next } });
                  }}
                  className={`inline-flex items-center gap-1 h-9 px-3 rounded-lg text-xs font-medium border ${
                    item.visible
                      ? 'bg-[#0f766e]/10 border-[#0f766e]/30 text-[#0f766e]'
                      : 'bg-[#efe9df] border-[#1f1b16]/15 text-[#7b7266]'
                  }`}
                >
                  {item.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{item.visible ? 'Visible' : 'Hidden'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onConfigChange({
                      ...config,
                      navbar: { ...config.navbar, items: moveItem(config.navbar.items, idx, -1) },
                    })
                  }
                  className="p-2 rounded-lg border border-[#1f1b16]/10 bg-[#fdfbf7] hover:bg-[#efe9df]"
                  title="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onConfigChange({
                      ...config,
                      navbar: { ...config.navbar, items: moveItem(config.navbar.items, idx, 1) },
                    })
                  }
                  className="p-2 rounded-lg border border-[#1f1b16]/10 bg-[#fdfbf7] hover:bg-[#efe9df]"
                  title="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">Footer Quick Links</h3>
          <div className="space-y-2">
            {config.footerQuickLinks.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex flex-wrap items-center gap-2 p-2.5 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee]"
              >
                <input
                  className="flex-1 min-w-[140px] h-9 px-3 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] text-sm"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...config.footerQuickLinks];
                    next[idx] = { ...item, label: e.target.value };
                    onConfigChange({ ...config, footerQuickLinks: next });
                  }}
                />
                <span className="font-mono text-xs text-[#7b7266] px-2">#{item.id}</span>
                <button
                  type="button"
                  onClick={() => {
                    const next = [...config.footerQuickLinks];
                    next[idx] = { ...item, visible: !item.visible };
                    onConfigChange({ ...config, footerQuickLinks: next });
                  }}
                  className={`inline-flex items-center gap-1 h-9 px-3 rounded-lg text-xs font-medium border ${
                    item.visible
                      ? 'bg-[#0f766e]/10 border-[#0f766e]/30 text-[#0f766e]'
                      : 'bg-[#efe9df] border-[#1f1b16]/15 text-[#7b7266]'
                  }`}
                >
                  {item.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{item.visible ? 'Visible' : 'Hidden'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'hero_about') {
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">Hero Section</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Headline Top</label>
              <input
                className={inputCls}
                value={config.heroHeadlineTop}
                onChange={(e) => onConfigChange({ ...config, heroHeadlineTop: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Headline Bottom (Accent)</label>
              <input
                className={inputCls}
                value={config.heroHeadlineBottom}
                onChange={(e) => onConfigChange({ ...config, heroHeadlineBottom: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Hero Subheadline</label>
              <textarea
                rows={2}
                className={textareaCls}
                value={config.heroSubheadline}
                onChange={(e) => onConfigChange({ ...config, heroSubheadline: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Primary CTA Label</label>
              <input
                className={inputCls}
                value={config.heroPrimaryCtaLabel}
                onChange={(e) => onConfigChange({ ...config, heroPrimaryCtaLabel: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Secondary CTA Label</label>
              <input
                className={inputCls}
                value={config.heroSecondaryCtaLabel}
                onChange={(e) => onConfigChange({ ...config, heroSecondaryCtaLabel: e.target.value })}
              />
            </div>
          </div>

          <ImageField
            label="Hero Backdrop Image"
            value={config.heroBackdropSrc}
            onChange={(url) => onConfigChange({ ...config, heroBackdropSrc: url })}
            mediaAssets={mediaAssets}
            onMediaAdded={onMediaAdded}
          />

          <div className="space-y-2">
            <label className={labelCls}>Hero Highlight Strip (4 items)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {config.heroHighlights.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-2">
                  <select
                    className={inputCls}
                    value={item.iconName}
                    onChange={(e) => {
                      const next = [...config.heroHighlights];
                      next[idx] = { ...item, iconName: e.target.value as HighlightIconName };
                      onConfigChange({ ...config, heroHighlights: next });
                    }}
                  >
                    <option value="userCheck">User Check</option>
                    <option value="stethoscope">Stethoscope</option>
                    <option value="mapPin">Map Pin</option>
                    <option value="shieldCheck">Shield Check</option>
                  </select>
                  <input
                    className={inputCls}
                    value={item.title}
                    placeholder="Title"
                    onChange={(e) => {
                      const next = [...config.heroHighlights];
                      next[idx] = { ...item, title: e.target.value };
                      onConfigChange({ ...config, heroHighlights: next });
                    }}
                  />
                  <input
                    className={inputCls}
                    value={item.sub}
                    placeholder="Subtitle"
                    onChange={(e) => {
                      const next = [...config.heroHighlights];
                      next[idx] = { ...item, sub: e.target.value };
                      onConfigChange({ ...config, heroHighlights: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">About Section</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Eyebrow</label>
              <input
                className={inputCls}
                value={config.about.eyebrow}
                onChange={(e) =>
                  onConfigChange({ ...config, about: { ...config.about, eyebrow: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>CTA Label</label>
              <input
                className={inputCls}
                value={config.about.ctaLabel}
                onChange={(e) =>
                  onConfigChange({ ...config, about: { ...config.about, ctaLabel: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input
                className={inputCls}
                value={config.about.heading}
                onChange={(e) =>
                  onConfigChange({ ...config, about: { ...config.about, heading: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Heading Accent</label>
              <input
                className={inputCls}
                value={config.about.headingAccent}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    about: { ...config.about, headingAccent: e.target.value },
                  })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={textareaCls}
                value={config.about.description}
                onChange={(e) =>
                  onConfigChange({ ...config, about: { ...config.about, description: e.target.value } })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Pillars (one per line)</label>
              <textarea
                rows={4}
                className={textareaCls}
                value={config.about.pillars.join('\n')}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    about: { ...config.about, pillars: e.target.value.split('\n').filter(Boolean) },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Environment Card Title</label>
              <input
                className={inputCls}
                value={config.about.environmentTitle}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    about: { ...config.about, environmentTitle: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Environment Card Eyebrow</label>
              <input
                className={inputCls}
                value={config.about.environmentEyebrow}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    about: { ...config.about, environmentEyebrow: e.target.value },
                  })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Environment Card Description</label>
              <textarea
                rows={2}
                className={textareaCls}
                value={config.about.environmentDescription}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    about: { ...config.about, environmentDescription: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <ImageField
            label="Consultation Environment Photo (Optional)"
            value={config.about.environmentImageSrc}
            alt={config.about.environmentImageAlt}
            onChange={(url, nextAlt) =>
              onConfigChange({
                ...config,
                about: {
                  ...config.about,
                  environmentImageSrc: url,
                  environmentImageAlt: nextAlt ?? config.about.environmentImageAlt,
                },
              })
            }
            onAltChange={(alt) =>
              onConfigChange({
                ...config,
                about: { ...config.about, environmentImageAlt: alt },
              })
            }
            mediaAssets={mediaAssets}
            onMediaAdded={onMediaAdded}
          />
        </div>
      </div>
    );
  }

  if (tab === 'doctor') {
    const { doctor } = config;
    return (
      <div className={cardCls}>
        <h3 className="font-display text-xl text-[#1f1b16]">Doctor Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Doctor Name</label>
            <input
              className={inputCls}
              value={doctor.name}
              onChange={(e) => onConfigChange({ ...config, doctor: { ...doctor, name: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>Designation</label>
            <input
              className={inputCls}
              value={doctor.designation}
              onChange={(e) =>
                onConfigChange({ ...config, doctor: { ...doctor, designation: e.target.value } })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Doctor Code</label>
            <input
              className={inputCls}
              value={doctor.code}
              onChange={(e) => onConfigChange({ ...config, doctor: { ...doctor, code: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>Qualifications</label>
            <input
              className={inputCls}
              value={doctor.qualifications}
              onChange={(e) =>
                onConfigChange({ ...config, doctor: { ...doctor, qualifications: e.target.value } })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Experience</label>
            <input
              className={inputCls}
              value={doctor.experience}
              onChange={(e) =>
                onConfigChange({ ...config, doctor: { ...doctor, experience: e.target.value } })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Medical Registration / Location</label>
            <input
              className={inputCls}
              value={doctor.registration}
              onChange={(e) =>
                onConfigChange({ ...config, doctor: { ...doctor, registration: e.target.value } })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Biography</label>
            <textarea
              rows={3}
              className={textareaCls}
              value={doctor.bio}
              onChange={(e) => onConfigChange({ ...config, doctor: { ...doctor, bio: e.target.value } })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Clinical Practice Tags (comma-separated)</label>
            <input
              className={inputCls}
              value={doctor.clinicalServices.join(', ')}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  doctor: {
                    ...doctor,
                    clinicalServices: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                })
              }
            />
          </div>
        </div>

        <ImageField
          label="Doctor Portrait Photo"
          value={doctor.imageSrc}
          alt={doctor.imageAlt}
          onChange={(url, nextAlt) =>
            onConfigChange({
              ...config,
              doctor: { ...doctor, imageSrc: url, imageAlt: nextAlt ?? doctor.imageAlt },
            })
          }
          onAltChange={(alt) =>
            onConfigChange({ ...config, doctor: { ...doctor, imageAlt: alt } })
          }
          mediaAssets={mediaAssets}
          onMediaAdded={onMediaAdded}
        />
      </div>
    );
  }

  if (tab === 'services_journey') {
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-[#1f1b16]">Medical Services</h3>
            <button
              type="button"
              onClick={() =>
                onConfigChange({
                  ...config,
                  services: [
                    ...config.services,
                    {
                      id: `service-${Date.now()}`,
                      code: `CS-0${config.services.length + 1}`,
                      name: 'New Medical Service',
                      description: 'Describe the consultation or clinical service.',
                      iconName: 'stethoscope',
                      isActive: true,
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0f766e] text-white text-xs font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Service</span>
            </button>
          </div>

          <div className="space-y-3">
            {config.services.map((service, idx) => (
              <div key={service.id} className="p-4 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#0f766e] font-semibold">{service.code}</span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={service.isActive !== false}
                        onChange={(e) => {
                          const next = [...config.services];
                          next[idx] = { ...service, isActive: e.target.checked };
                          onConfigChange({ ...config, services: next });
                        }}
                      />
                      <span>Active</span>
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onConfigChange({ ...config, services: moveItem(config.services, idx, -1) })
                      }
                      className="p-1.5 rounded border border-[#1f1b16]/10 bg-[#fdfbf7]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onConfigChange({ ...config, services: moveItem(config.services, idx, 1) })
                      }
                      className="p-1.5 rounded border border-[#1f1b16]/10 bg-[#fdfbf7]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onConfigChange({
                          ...config,
                          services: config.services.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 rounded border border-red-200 bg-red-50 text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    className={inputCls}
                    value={service.code}
                    placeholder="Code"
                    onChange={(e) => {
                      const next = [...config.services];
                      next[idx] = { ...service, code: e.target.value };
                      onConfigChange({ ...config, services: next });
                    }}
                  />
                  <input
                    className={inputCls}
                    value={service.name}
                    placeholder="Service Name"
                    onChange={(e) => {
                      const next = [...config.services];
                      next[idx] = { ...service, name: e.target.value };
                      onConfigChange({ ...config, services: next });
                    }}
                  />
                  <select
                    className={inputCls}
                    value={service.iconName}
                    onChange={(e) => {
                      const next = [...config.services];
                      next[idx] = { ...service, iconName: e.target.value as ServiceIconName };
                      onConfigChange({ ...config, services: next });
                    }}
                  >
                    <option value="stethoscope">Stethoscope</option>
                    <option value="shield">Shield</option>
                    <option value="thermometer">Thermometer</option>
                    <option value="activity">Activity</option>
                    <option value="heartPulse">Heart Pulse</option>
                    <option value="clipboard">Clipboard</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={service.description}
                  onChange={(e) => {
                    const next = [...config.services];
                    next[idx] = { ...service, description: e.target.value };
                    onConfigChange({ ...config, services: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-[#1f1b16]">Patient Journey Steps</h3>
            <button
              type="button"
              onClick={() =>
                onConfigChange({
                  ...config,
                  patientJourney: [
                    ...config.patientJourney,
                    {
                      step: `0${config.patientJourney.length + 1}`,
                      title: 'New Step',
                      description: 'Describe this stage of the patient visit.',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0f766e] text-white text-xs font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Step</span>
            </button>
          </div>
          <div className="space-y-3">
            {config.patientJourney.map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    className={inputCls}
                    value={step.step}
                    onChange={(e) => {
                      const next = [...config.patientJourney];
                      next[idx] = { ...step, step: e.target.value };
                      onConfigChange({ ...config, patientJourney: next });
                    }}
                  />
                  <input
                    className={`${inputCls} sm:col-span-2`}
                    value={step.title}
                    onChange={(e) => {
                      const next = [...config.patientJourney];
                      next[idx] = { ...step, title: e.target.value };
                      onConfigChange({ ...config, patientJourney: next });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onConfigChange({
                        ...config,
                        patientJourney: config.patientJourney.filter((_, i) => i !== idx),
                      })
                    }
                    className="h-10 px-3 rounded-lg border border-red-200 bg-red-50 text-red-700 text-xs font-medium"
                  >
                    Remove
                  </button>
                </div>
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={step.description}
                  onChange={(e) => {
                    const next = [...config.patientJourney];
                    next[idx] = { ...step, description: e.target.value };
                    onConfigChange({ ...config, patientJourney: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'facilities_testimonials') {
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-[#1f1b16]">Facilities Gallery</h3>
            <button
              type="button"
              onClick={() =>
                onConfigChange({
                  ...config,
                  facilities: [
                    ...config.facilities,
                    {
                      id: `fac-${Date.now()}`,
                      code: `BH-0${config.facilities.length + 1}`,
                      name: 'New Facility',
                      category: 'Clinical Space',
                      description: 'Describe this facility.',
                      imageSrc: '',
                      alt: 'Hospital facility photograph',
                      isPublished: true,
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0f766e] text-white text-xs font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Facility</span>
            </button>
          </div>

          <div className="space-y-4">
            {config.facilities.map((fac, idx) => (
              <div key={fac.id} className="p-4 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#0f766e] font-semibold">{fac.code}</span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={fac.isPublished !== false}
                        onChange={(e) => {
                          const next = [...config.facilities];
                          next[idx] = { ...fac, isPublished: e.target.checked };
                          onConfigChange({ ...config, facilities: next });
                        }}
                      />
                      <span>Published</span>
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onConfigChange({
                          ...config,
                          facilities: config.facilities.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 rounded border border-red-200 bg-red-50 text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    className={inputCls}
                    value={fac.code}
                    placeholder="Code"
                    onChange={(e) => {
                      const next = [...config.facilities];
                      next[idx] = { ...fac, code: e.target.value };
                      onConfigChange({ ...config, facilities: next });
                    }}
                  />
                  <input
                    className={inputCls}
                    value={fac.name}
                    placeholder="Facility Name"
                    onChange={(e) => {
                      const next = [...config.facilities];
                      next[idx] = { ...fac, name: e.target.value };
                      onConfigChange({ ...config, facilities: next });
                    }}
                  />
                  <input
                    className={inputCls}
                    value={fac.category}
                    placeholder="Category"
                    onChange={(e) => {
                      const next = [...config.facilities];
                      next[idx] = { ...fac, category: e.target.value };
                      onConfigChange({ ...config, facilities: next });
                    }}
                  />
                </div>
                <textarea
                  rows={2}
                  className={textareaCls}
                  value={fac.description}
                  onChange={(e) => {
                    const next = [...config.facilities];
                    next[idx] = { ...fac, description: e.target.value };
                    onConfigChange({ ...config, facilities: next });
                  }}
                />
                <ImageField
                  label="Facility Photograph"
                  value={fac.imageSrc}
                  alt={fac.alt}
                  onChange={(url, nextAlt) => {
                    const next = [...config.facilities];
                    next[idx] = { ...fac, imageSrc: url, alt: nextAlt ?? fac.alt };
                    onConfigChange({ ...config, facilities: next });
                  }}
                  onAltChange={(alt) => {
                    const next = [...config.facilities];
                    next[idx] = { ...fac, alt };
                    onConfigChange({ ...config, facilities: next });
                  }}
                  mediaAssets={mediaAssets}
                  onMediaAdded={onMediaAdded}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl text-[#1f1b16]">Verified Patient Testimonials</h3>
              <p className="text-xs text-[#7b7266]">
                Only reviews with both &ldquo;Consent Verified&rdquo; and &ldquo;Published&rdquo; checked appear publicly.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onConfigChange({
                  ...config,
                  testimonials: [
                    ...config.testimonials,
                    {
                      id: `rev-${Date.now()}`,
                      name: 'Patient Name',
                      role: 'Outpatient Consultation',
                      text: '',
                      rating: 5,
                      date: new Date().toISOString().slice(0, 10),
                      consentVerified: false,
                      isPublished: false,
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0f766e] text-white text-xs font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Testimonial</span>
            </button>
          </div>
          {config.testimonials.length === 0 ? (
            <p className="text-sm text-[#7b7266]">No testimonials added yet. Section stays hidden on public site.</p>
          ) : (
            <div className="space-y-3">
              {config.testimonials.map((t, idx) => {
                const isVisibleOnSite =
                  Boolean(t.consentVerified) && Boolean(t.isPublished) && Boolean(t.text?.trim());
                return (
                <div key={t.id ?? idx} className="p-4 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded font-medium text-[11px] ${
                          isVisibleOnSite
                            ? 'bg-[#0f766e]/10 text-[#0f766e]'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {isVisibleOnSite ? 'Visible on site' : 'Hidden (needs Consent + Published + text)'}
                      </span>
                      <label className="inline-flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={Boolean(t.consentVerified)}
                          onChange={(e) => {
                            const next = [...config.testimonials];
                            next[idx] = { ...t, consentVerified: e.target.checked };
                            onConfigChange({ ...config, testimonials: next });
                          }}
                        />
                        <span>Consent Verified</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={Boolean(t.isPublished)}
                          onChange={(e) => {
                            const next = [...config.testimonials];
                            next[idx] = { ...t, isPublished: e.target.checked };
                            onConfigChange({ ...config, testimonials: next });
                          }}
                        />
                        <span>Published</span>
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onConfigChange({
                          ...config,
                          testimonials: config.testimonials.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 rounded border border-red-200 bg-red-50 text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      className={inputCls}
                      value={t.name}
                      placeholder="Patient Name"
                      onChange={(e) => {
                        const next = [...config.testimonials];
                        next[idx] = { ...t, name: e.target.value };
                        onConfigChange({ ...config, testimonials: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      value={t.role}
                      placeholder="Visit Type / Role"
                      onChange={(e) => {
                        const next = [...config.testimonials];
                        next[idx] = { ...t, role: e.target.value };
                        onConfigChange({ ...config, testimonials: next });
                      }}
                    />
                    <input
                      type="number"
                      min={1}
                      max={5}
                      className={inputCls}
                      value={t.rating ?? 5}
                      onChange={(e) => {
                        const next = [...config.testimonials];
                        next[idx] = { ...t, rating: Number(e.target.value) };
                        onConfigChange({ ...config, testimonials: next });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={t.text}
                    placeholder="Verified patient feedback..."
                    onChange={(e) => {
                      const next = [...config.testimonials];
                      next[idx] = { ...t, text: e.target.value };
                      onConfigChange({ ...config, testimonials: next });
                    }}
                  />
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (tab === 'contact_seo') {
    const { contact, cta, seo } = config;
    return (
      <div className="space-y-6">
        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">Contact, Timings &amp; Location</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Phone Display</label>
              <input
                className={inputCls}
                value={contact.phoneDisplay}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, phoneDisplay: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Phone Link (tel:...)</label>
              <input
                className={inputCls}
                value={contact.phoneHref}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, phoneHref: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>WhatsApp Number (digits only)</label>
              <input
                className={inputCls}
                value={contact.whatsappNumber}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, whatsappNumber: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Hospital Email</label>
              <input
                className={inputCls}
                value={contact.email}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, email: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Address Line 1</label>
              <input
                className={inputCls}
                value={contact.addressLine1}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, addressLine1: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Address Line 2</label>
              <input
                className={inputCls}
                value={contact.addressLine2}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, addressLine2: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Consultation Timings</label>
              <input
                className={inputCls}
                value={contact.timings}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, timings: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Google Maps URL (Directions Link)</label>
              <input
                className={inputCls}
                value={contact.mapsUrl}
                onChange={(e) =>
                  onConfigChange({ ...config, contact: { ...contact, mapsUrl: e.target.value } })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Google Maps Embed URL (or paste &lt;iframe&gt; code)</label>
              <input
                className={inputCls}
                value={contact.mapEmbedUrl ?? ''}
                placeholder="https://www.google.com/maps/embed?pb=..."
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    contact: { ...contact, mapEmbedUrl: extractIframeSrc(e.target.value) },
                  })
                }
              />
              <p className="mt-1 text-[11px] text-[#7b7266]">
                Paste either the Google Maps Embed URL or the full &lt;iframe&gt; embed code; the src URL is extracted automatically.
              </p>
            </div>
            <div>
              <label className={labelCls}>Location Section Eyebrow</label>
              <input
                className={inputCls}
                value={config.sectionHeaders.locationEyebrow}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    sectionHeaders: { ...config.sectionHeaders, locationEyebrow: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Location Section Heading</label>
              <input
                className={inputCls}
                value={config.sectionHeaders.locationHeading}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    sectionHeaders: { ...config.sectionHeaders, locationHeading: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Location Heading Accent</label>
              <input
                className={inputCls}
                value={config.sectionHeaders.locationHeadingAccent}
                onChange={(e) =>
                  onConfigChange({
                    ...config,
                    sectionHeaders: {
                      ...config.sectionHeaders,
                      locationHeadingAccent: e.target.value,
                    },
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className={cardCls}>
          <h3 className="font-display text-xl text-[#1f1b16]">CTA Section &amp; SEO Metadata</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>CTA Heading</label>
              <input
                className={inputCls}
                value={cta.heading}
                onChange={(e) => onConfigChange({ ...config, cta: { ...cta, heading: e.target.value } })}
              />
            </div>
            <div>
              <label className={labelCls}>CTA Heading Accent</label>
              <input
                className={inputCls}
                value={cta.headingAccent}
                onChange={(e) =>
                  onConfigChange({ ...config, cta: { ...cta, headingAccent: e.target.value } })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>CTA Description</label>
              <input
                className={inputCls}
                value={cta.description}
                onChange={(e) =>
                  onConfigChange({ ...config, cta: { ...cta, description: e.target.value } })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>SEO Page Title</label>
              <input
                className={inputCls}
                value={seo.homeTitle}
                onChange={(e) => onConfigChange({ ...config, seo: { ...seo, homeTitle: e.target.value } })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>SEO Meta Description</label>
              <textarea
                rows={2}
                className={textareaCls}
                value={seo.homeDescription}
                onChange={(e) =>
                  onConfigChange({ ...config, seo: { ...seo, homeDescription: e.target.value } })
                }
              />
            </div>
          </div>

          <ImageField
            label="Social Share (OG) Image"
            value={seo.ogImageSrc}
            onChange={(url) => onConfigChange({ ...config, seo: { ...seo, ogImageSrc: url } })}
            mediaAssets={mediaAssets}
            onMediaAdded={onMediaAdded}
          />
        </div>
      </div>
    );
  }

  // Legal pages
  return (
    <div className="space-y-6">
      {Object.entries(legalPages).map(([path, page]) => (
        <div key={path} className={cardCls}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-[#1f1b16]">{page.title}</h3>
            <span className="font-mono text-xs text-[#0f766e]">{path}</span>
          </div>
          <div>
            <label className={labelCls}>Page Title</label>
            <input
              className={inputCls}
              value={page.title}
              onChange={(e) =>
                onLegalChange({ ...legalPages, [path]: { ...page, title: e.target.value } })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Meta Description</label>
            <input
              className={inputCls}
              value={page.description}
              onChange={(e) =>
                onLegalChange({ ...legalPages, [path]: { ...page, description: e.target.value } })
              }
            />
          </div>
          {page.sections.map((sec, sIdx) => (
            <div key={sIdx} className="p-3 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-2">
              <input
                className={inputCls}
                value={sec.heading}
                onChange={(e) => {
                  const sections = [...page.sections];
                  sections[sIdx] = { ...sec, heading: e.target.value };
                  onLegalChange({ ...legalPages, [path]: { ...page, sections } });
                }}
              />
              <textarea
                rows={3}
                className={textareaCls}
                value={sec.paragraphs.join('\n\n')}
                onChange={(e) => {
                  const sections = [...page.sections];
                  sections[sIdx] = {
                    ...sec,
                    paragraphs: e.target.value.split('\n\n').filter(Boolean),
                  };
                  onLegalChange({ ...legalPages, [path]: { ...page, sections } });
                }}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
