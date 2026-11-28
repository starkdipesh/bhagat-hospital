import React from 'react';

interface ScrollProgressGaugeProps {
  progress: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const sectionMap: Record<string, { index: string; label: string }> = {
  hero: { index: '01', label: 'MANIFESTO' },
  services: { index: '02', label: 'CENTERS' },
  doctor: { index: '03', label: 'PHYSICIAN' },
  nursing: { index: '04', label: 'INPATIENT' },
  tour: { index: '05', label: 'FACILITY' },
  stats: { index: '06', label: 'OUTCOMES' },
  location: { index: '07', label: 'TERMINAL' }
};

export const ScrollProgressGauge: React.FC<ScrollProgressGaugeProps> = ({
  progress,
  activeSection,
  onNavigate
}) => {
  const current = sectionMap[activeSection] || sectionMap.hero;

  return (
    <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-6 pointer-events-auto">

      {/* Progress Track */}
      <div className="relative w-1 h-36 bg-white/10 rounded-full overflow-hidden border border-white/15">
        <div
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-hospital-brand via-sky-400 to-white rounded-full transition-all duration-150"
          style={{ height: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />
      </div>

      {/* Section Indicator Ticker */}
      <div className="flex flex-col items-center gap-1 font-mono-hud text-center">
        <span className="text-hospital-brand font-bold text-xs tracking-wider">
          {current.index}
        </span>
        <span className="text-[9px] text-neutral-500 tracking-widest">
          / 07
        </span>
      </div>

      {/* Mini Section Quick Dots */}
      <div className="flex flex-col gap-2.5">
        {Object.entries(sectionMap).map(([id, item]) => {
          const isActive = id === activeSection;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              data-cursor={item.label}
              aria-label={`Jump to ${item.label}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-hospital-brand scale-150 shadow-[0_0_10px_#38bdf8]'
                  : 'bg-white/20 hover:bg-hospital-brand/60'
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
};
