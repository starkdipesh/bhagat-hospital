import React from 'react';
import { cn } from '../../utils/cn';

export type BadgeTone = 'teal' | 'amber' | 'danger' | 'neutral';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  teal: 'bg-[#0f766e]/10 text-[#0f766e]',
  amber: 'bg-amber-50 text-amber-800 border border-amber-200',
  danger: 'bg-red-50 text-red-700 border border-red-200',
  neutral: 'bg-[#1f1b16]/6 text-[#5e554a]',
};

export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  className,
  children,
  ...rest
}) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium shrink-0',
      toneClasses[tone],
      className
    )}
    {...rest}
  >
    {children}
  </span>
);
