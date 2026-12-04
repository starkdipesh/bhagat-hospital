import React from 'react';
import { cn } from '../../utils/cn';

export type CardVariant = 'surface' | 'muted' | 'interactive';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

const variantClasses: Record<CardVariant, string> = {
  surface: 'rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7]',
  muted: 'rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee]',
  interactive:
    'rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] hover:border-[#0f766e]/35 transition-colors',
};

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-3.5 sm:p-4 space-y-3',
  md: 'p-5 sm:p-6 space-y-4',
  lg: 'p-6 sm:p-7 space-y-5',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'surface', padding = 'md', className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(variantClasses[variant], paddingClasses[padding], className)}
      {...rest}
    >
      {children}
    </div>
  )
);

Card.displayName = 'Card';
