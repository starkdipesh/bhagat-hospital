import React from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-[#0f766e] text-white hover:bg-[#115e59] border border-transparent',
  secondary:
    'border border-[#1f1b16]/12 bg-[#fdfbf7] text-[#1f1b16] hover:bg-[#f7f4ee]',
  ghost:
    'border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] hover:bg-[#efe9df]',
  danger:
    'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-2.5 text-xs',
  md: 'h-9 px-3.5 text-xs',
  lg: 'h-10 px-4 text-xs',
  icon: 'w-8 h-8 p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'secondary',
      size = 'md',
      loading = false,
      icon,
      className,
      disabled,
      type = 'button',
      children,
      ...rest
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99]',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        icon
      )}
      {children}
    </button>
  )
);

Button.displayName = 'Button';
