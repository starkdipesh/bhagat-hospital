import React from 'react';
import { cn } from '../../utils/cn';

export const CONTROL_BASE_CLASS =
  'w-full rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-sm text-[#1f1b16] placeholder:text-[#7b7266] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 disabled:opacity-60 transition-colors';
export const INPUT_CLASS = `${CONTROL_BASE_CLASS} h-10 px-3`;
export const TEXTAREA_CLASS = `${CONTROL_BASE_CLASS} p-3`;
export const LABEL_CLASS = 'block text-xs font-medium text-[#5e554a] mb-1.5';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...rest }, ref) => (
  <input ref={ref} className={cn(INPUT_CLASS, className)} {...rest} />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...rest }, ref) => (
  <textarea ref={ref} className={cn(TEXTAREA_CLASS, className)} {...rest} />
));
Textarea.displayName = 'Textarea';

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...rest }, ref) => (
  <select ref={ref} className={cn(INPUT_CLASS, className)} {...rest}>
    {children}
  </select>
));
Select.displayName = 'Select';

export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({
  label,
  hint,
  error,
  htmlFor,
  className,
  children,
}) => (
  <div className={className}>
    <label htmlFor={htmlFor} className={LABEL_CLASS}>
      {label}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-[11px] text-[#7b7266]">{hint}</p>}
    {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
  </div>
);
