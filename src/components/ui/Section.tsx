import React from 'react';
import { cn } from '../../utils/cn';

export interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  tone?: 'canvas' | 'surface';
}

export const SectionShell = React.forwardRef<HTMLElement, SectionShellProps>(
  ({ tone = 'canvas', className, children, ...rest }, ref) => (
    <section
      ref={ref}
      className={cn(
        'relative overflow-x-clip py-12 md:py-16 border-b border-[#1f1b16]/8',
        tone === 'surface' ? 'bg-[#fdfbf7]' : 'bg-[#f7f4ee]',
        className
      )}
      {...rest}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">{children}</div>
    </section>
  )
);

SectionShell.displayName = 'SectionShell';

export interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  accent?: string;
  description?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  accent,
  description,
  className,
}) => (
  <div className={cn('max-w-2xl mb-8', className)}>
    <div className="flex items-center gap-2.5 text-xs font-medium text-[#0f766e] mb-3">
      <span className="w-5 h-px bg-[#0f766e]" aria-hidden="true" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#1f1b16] leading-[1.06] tracking-tight">
      {heading}{' '}
      {accent && <span className="text-[#0f766e]">{accent}</span>}
    </h2>
    {description && (
      <p className="text-[#5e554a] mt-3 text-base leading-relaxed">{description}</p>
    )}
  </div>
);
