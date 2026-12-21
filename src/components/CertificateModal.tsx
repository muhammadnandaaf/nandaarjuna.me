import { useEffect, useRef } from 'react';
import type { Certificate } from '../models/certificate';
import { CloseIcon, ExternalLinkIcon } from './Icons';

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const encodedPdfPath = encodeURI(certificate.pdfPath);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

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
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="neu-backdrop-enter fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'var(--neu-scrim)' }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        className="neu-modal-enter neu-raised-elevated w-full max-w-6xl h-[92dvh] max-h-[900px] flex flex-col overflow-hidden rounded-[26px] p-4 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 mb-4 shrink-0">
          <div className="min-w-0">
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1">
              {certificate.issuer} · {certificate.issueDate}
            </p>
            <h2
              id="certificate-modal-title"
              className="font-display font-bold text-xl sm:text-2xl leading-tight text-neu-ink"
            >
              {certificate.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neu-ink shrink-0"
          >
            <CloseIcon className="size-4 shrink-0" size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="neu-inset rounded-[18px] p-2 flex-1 min-h-0">
          <iframe
            src={`${encodedPdfPath}#page=1&view=Fit&navpanes=0&toolbar=0`}
            title={`${certificate.title} PDF preview`}
            width={1120}
            height={720}
            className="w-full h-full block rounded-[12px] bg-white border-0"
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-neu-muted">
            If the PDF preview does not display in your browser, open or download the file directly.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={encodedPdfPath}
              download
              className="neu-btn min-h-11 px-4 rounded-[14px] inline-flex items-center justify-center font-display font-semibold text-xs sm:text-sm text-neu-ink"
            >
              Download PDF
            </a>
            <a
              href={encodedPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-accent-cta min-h-11 px-4 rounded-[14px] inline-flex items-center justify-center gap-2 font-display font-semibold text-xs sm:text-sm"
            >
              <span>Open PDF in New Tab</span>
              <ExternalLinkIcon className="size-4 shrink-0" size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

