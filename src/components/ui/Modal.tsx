import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { lockBackgroundScroll } from '../../animation/scrollFoundation';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  description?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  description,
  maxWidthClass = 'max-w-2xl',
  children,
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const unlockScroll = lockBackgroundScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    dialogRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
      previousActive?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1f1b16]/45 backdrop-blur-sm overscroll-contain"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative w-full ${maxWidthClass} max-h-[85vh] flex flex-col overflow-hidden rounded-xl bg-[#fdfbf7] border border-[#1f1b16]/12 shadow-lg outline-none`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#1f1b16]/8">
          <div>
            {subtitle && (
              <p className="text-xs font-medium text-[#0f766e] mb-1">
                {subtitle}
              </p>
            )}
            <h2 id={titleId} className="font-display font-normal text-2xl sm:text-3xl text-[#1f1b16] leading-tight">
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 text-sm text-[#5e554a] leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] flex items-center justify-center hover:bg-[#efe9df] transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div
          data-lenis-prevent
          className="px-6 py-5 overflow-y-auto overscroll-contain text-sm text-[#5e554a] leading-relaxed space-y-5"
        >
          {children}
        </div>
      </section>
    </div>
  );
};
