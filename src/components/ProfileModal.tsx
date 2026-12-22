import { useEffect, useRef, useState } from 'react';
import type { ImagePreview } from '../controllers/usePortfolioController';
import { CloseIcon } from './Icons';

interface ProfileModalProps {
  image: ImagePreview;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProfileModal({ image, onClose }: ProfileModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imageError, setImageError] = useState(false);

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
        aria-labelledby="image-modal-title"
        className="neu-modal-enter neu-raised-elevated w-full max-w-3xl max-h-[92dvh] flex flex-col overflow-hidden rounded-[26px] p-5 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 mb-4 shrink-0">
          <div className="min-w-0">
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-0.5">
              {image.subtitle}
            </p>
            <h2
              id="image-modal-title"
              className="font-display font-bold text-xl sm:text-2xl leading-tight text-neu-ink"
            >
              {image.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neu-ink shrink-0"
          >
            <CloseIcon className="size-4 shrink-0" size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="neu-inset rounded-[18px] p-2.5 flex items-center justify-center overflow-hidden">
          {!imageError ? (
            <img
              src={image.src}
              alt={image.alt}
              width={960}
              height={720}
              decoding="async"
              onError={() => setImageError(true)}
              className="w-full h-auto max-h-[72dvh] object-contain rounded-[14px]"
            />
          ) : (
            <div
              className="py-20 px-6 flex flex-col items-center justify-center gap-2 text-center"
              role="img"
              aria-label={image.alt}
            >
              {image.fallbackInitials && (
                <span className="font-display font-bold text-5xl text-neu-accent">
                  {image.fallbackInitials}
                </span>
              )}
              <span className="text-sm text-neu-muted">Photo unavailable</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
