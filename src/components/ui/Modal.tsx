import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { lockBackgroundScroll } from '../../animation/scrollFoundation';
import { Button } from './Button';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  description?: string;
  maxWidthClass?: string;
  initialFocus?: 'dialog' | 'first-focusable';
  closeLabel?: string;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  description,
  maxWidthClass = 'max-w-2xl',
  initialFocus = 'dialog',
  closeLabel,
  children,
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const previousActive =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const unlockScroll = lockBackgroundScroll();

    const getFocusable = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);

    if (initialFocus === 'first-focusable') {
      const firstInputOrControl = getFocusable().find((el) => !el.hasAttribute('data-modal-close'));
      (firstInputOrControl ?? getFocusable()[0] ?? dialogRef.current)?.focus();
    } else {
      dialogRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
      previousActive?.focus?.();
    };
  }, [isOpen, initialFocus]);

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
        className={`relative w-full ${maxWidthClass} max-h-[88vh] flex flex-col overflow-hidden rounded-xl bg-[#fdfbf7] border border-[#1f1b16]/12 shadow-lg outline-none`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#1f1b16]/8 shrink-0">
          <div className="min-w-0">
            {subtitle && (
              <p className="text-xs font-medium text-[#0f766e] mb-1">
                {subtitle}
              </p>
            )}
            <h2
              id={titleId}
              className="font-display font-normal text-2xl sm:text-3xl text-[#1f1b16] leading-tight"
            >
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
            data-modal-close="true"
            onClick={onClose}
            aria-label={closeLabel ?? `Close ${title}`}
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

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  busy?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'primary',
  busy = false,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={() => {
      if (!busy) onClose();
    }}
    title={title}
    maxWidthClass="max-w-md"
    initialFocus="first-focusable"
  >
    <p className="text-sm text-[#5e554a] leading-relaxed">{description}</p>
    <div className="flex items-center justify-end gap-2.5 pt-2">
      <Button variant="ghost" disabled={busy} onClick={onClose}>
        {cancelLabel}
      </Button>
      <Button
        variant={tone === 'danger' ? 'danger' : 'primary'}
        loading={busy}
        onClick={() => void onConfirm()}
        className={tone === 'danger' ? 'bg-red-700 text-white border-transparent hover:bg-red-800' : undefined}
      >
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);
