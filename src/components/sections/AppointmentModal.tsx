import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  LoaderCircle,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useHospitalContent } from '../../context/CmsContext';
import { lockBackgroundScroll } from '../../animation/scrollFoundation';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RequestForm {
  patientName: string;
  phone: string;
  service: string;
  date: string;
  consent: boolean;
}

type SubmissionState = 'idle' | 'loading' | 'whatsapp-ready' | 'backend-success' | 'error';

const today = () => {
  const date = new Date();
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
};

const normalizeIndianPhone = (value: string) => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const isValidIndianPhone = (value: string) => /^[6-9]\d{9}$/.test(normalizeIndianPhone(value));

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const { config: hospitalConfig } = useHospitalContent();
  const defaultService = hospitalConfig.services[0]?.name || 'General Physician Consultation';
  const [form, setForm] = useState<RequestForm>({
    patientName: '',
    phone: '',
    service: defaultService,
    date: today(),
    consent: false,
  });
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [validationMessage, setValidationMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const modalRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    setSubmissionState('idle');
    setValidationMessage('');
    setErrorMessage('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const unlockScroll = lockBackgroundScroll();
    const getFocusable = () =>
      Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])'
        ) ?? []
      );
    getFocusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
      previousFocus?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const { appointmentApiUrl, whatsappNumber, phoneDisplay, phoneHref } = hospitalConfig.contact;
  const cleanWhatsapp = whatsappNumber.replace(/\D/g, '');
  const buildWhatsappHref = () => {
    const message = [
      `Hello ${hospitalConfig.name},`,
      'I would like to request a consultation appointment.',
      `Patient Name: ${form.patientName.trim()}`,
      `Mobile: ${normalizeIndianPhone(form.phone)}`,
      `Consultation: ${form.service}`,
      `Preferred Date: ${form.date}`,
    ].join('\n');
    return `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionState === 'loading') return;

    setValidationMessage('');
    setErrorMessage('');

    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      setValidationMessage('Enter the patient’s full name (at least 2 characters).');
      return;
    }
    if (!isValidIndianPhone(form.phone)) {
      setValidationMessage('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!form.service) {
      setValidationMessage('Choose a consultation service.');
      return;
    }
    if (!form.date || form.date < today()) {
      setValidationMessage('Choose today or a future date.');
      return;
    }
    if (!form.consent) {
      setValidationMessage('Please agree to be contacted about this appointment request.');
      return;
    }

    // Mode A: Real backend endpoint when configured
    if (appointmentApiUrl) {
      setSubmissionState('loading');
      try {
        const response = await fetch(appointmentApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            patientName: form.patientName.trim(),
            phone: normalizeIndianPhone(form.phone),
            service: form.service,
            preferredDate: form.date,
          }),
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setSubmissionState('backend-success');
      } catch {
        setErrorMessage(
          `Unable to submit your request right now. Please call ${phoneDisplay} or send your request via WhatsApp.`
        );
        setSubmissionState('error');
      }
      return;
    }

    // Mode B: Verified WhatsApp workflow
    if (cleanWhatsapp) {
      window.open(buildWhatsappHref(), '_blank', 'noopener,noreferrer');
      setSubmissionState('whatsapp-ready');
      return;
    }

    // Mode C: Honest unconfigured state
    setErrorMessage(
      `Online booking is not configured. Please call ${phoneDisplay} directly to request an appointment.`
    );
    setSubmissionState('error');
  };

  return (
    <div
      data-lenis-prevent
      className="appointment-modal-backdrop overscroll-contain"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={modalRef}
        data-lenis-prevent
        className="appointment-modal glass-panel-glow overscroll-contain"
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-title"
      >
        <div data-lenis-prevent className="appointment-modal-scroll">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment request"
          className="appointment-close"
        >
          <X aria-hidden="true" />
        </button>

        <div className="appointment-heading">
          <p>{hospitalConfig.name} &middot; {hospitalConfig.city}</p>
          <h2 id="appointment-title">Request an appointment</h2>
          <p>
            Consultation with {hospitalConfig.doctor.name} ({hospitalConfig.doctor.designation}).
            {appointmentApiUrl
              ? ' Submit your request below.'
              : ' Submitting opens WhatsApp with your prefilled request.'}
          </p>
        </div>

        {submissionState === 'backend-success' ? (
          <div className="appointment-state" role="status">
            <CheckCircle className="appointment-state-icon" aria-hidden="true" />
            <h3>Appointment request received</h3>
            <p>
              Your request has been sent to {hospitalConfig.name}. Staff will contact you at{' '}
              {normalizeIndianPhone(form.phone)} to confirm your consultation slot.
            </p>
            <button type="button" className="appointment-text-button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : submissionState === 'whatsapp-ready' ? (
          <div className="appointment-state" role="status">
            <CheckCircle className="appointment-state-icon" aria-hidden="true" />
            <h3>Press Send in WhatsApp</h3>
            <p>
              WhatsApp has opened with your prefilled details. Please press <strong>Send</strong>{' '}
              in WhatsApp to deliver your request. Your appointment is confirmed only after hospital
              staff respond.
            </p>
            <div className="appointment-state-actions">
              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-button"
              >
                <MessageCircle aria-hidden="true" /> Re-open WhatsApp
              </a>
              <a href={phoneHref} className="contact-action-button">
                <Phone aria-hidden="true" /> Call {phoneDisplay}
              </a>
            </div>
            <button type="button" className="appointment-text-button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="appointment-form" onSubmit={(event) => void handleSubmit(event)} noValidate>
            <label>
              Patient name
              <input
                autoComplete="name"
                required
                value={form.patientName}
                onChange={(event) => setForm({ ...form, patientName: event.target.value })}
              />
            </label>

            <label>
              Phone number
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                required
                value={form.phone}
                aria-describedby="appointment-phone-help"
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
              />
              <span id="appointment-phone-help" className="appointment-field-help">
                Enter a valid 10-digit Indian mobile number.
              </span>
            </label>

            <label>
              Consultation / Service
              <select
                required
                value={form.service}
                onChange={(event) => setForm({ ...form, service: event.target.value })}
              >
                {hospitalConfig.services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Preferred date
              <span className="appointment-date-field">
                <input
                  type="date"
                  required
                  min={today()}
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                />
                <Calendar aria-hidden="true" />
              </span>
            </label>

            <label className="appointment-consent">
              <input
                type="checkbox"
                required
                checked={form.consent}
                onChange={(event) => setForm({ ...form, consent: event.target.checked })}
              />
              <span>
                I agree to be contacted about this appointment request. Please avoid sharing
                sensitive medical history here.
              </span>
            </label>

            {(validationMessage || errorMessage) && (
              <p className="appointment-message appointment-message-error" role="alert">
                <AlertCircle aria-hidden="true" /> {validationMessage || errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submissionState === 'loading'}
              className="appointment-submit-button"
            >
              {submissionState === 'loading' ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden="true" /> Sending Request...
                </>
              ) : appointmentApiUrl ? (
                'Send Appointment Request'
              ) : (
                'Continue via WhatsApp'
              )}
            </button>
          </form>
        )}
        </div>
      </section>
    </div>
  );
};
