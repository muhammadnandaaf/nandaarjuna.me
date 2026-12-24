import { useEffect, useRef, useState } from 'react';
import type { WorkExperienceItem } from '../models/experience';
import { getTechLogoUrl } from '../models/project';
import { CloseIcon, ExternalLinkIcon } from './Icons';

interface WorkExperienceModalProps {
  experience: WorkExperienceItem;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function WorkExperienceModal({ experience, onClose }: WorkExperienceModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [logoFailed, setLogoFailed] = useState(false);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});
  const [brokenIcons, setBrokenIcons] = useState<Record<string, boolean>>({});
  const [brokenSystemLogos, setBrokenSystemLogos] = useState<Record<string, boolean>>({});

  const activePhoto = experience.photos[activePhotoIndex] ?? experience.photos[0];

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
        aria-labelledby="experience-modal-title"
        className="neu-modal-enter neu-raised-elevated w-full max-w-5xl max-h-[90dvh] overflow-y-auto rounded-[26px] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
            {!logoFailed && (
              <div className="neu-inset-sm rounded-[14px] p-2 shrink-0 self-start">
                <div className="bg-neu-icon-plate rounded-[10px] px-3 py-1.5 h-12 w-44 flex items-center justify-center">
                  <img
                    src={experience.logoUrl}
                    alt={`${experience.company} logo`}
                    width={176}
                    height={48}
                    decoding="async"
                    onError={() => setLogoFailed(true)}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            <div className="min-w-0">
              <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1">
                {experience.role} · {experience.period}
              </p>
              <h2
                id="experience-modal-title"
                className="font-display font-bold text-2xl sm:text-3xl leading-tight text-neu-ink"
              >
                {experience.company}
              </h2>
              <p className="text-xs sm:text-sm text-neu-muted mt-0.5">{experience.industry}</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close work experience details"
            className="neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neu-ink shrink-0"
          >
            <CloseIcon className="size-4 shrink-0" size={16} />
            <span>Close</span>
          </button>
        </div>

        <p className="text-sm sm:text-base text-neu-secondary leading-relaxed mb-8 max-w-3xl">
          {experience.summary}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
            <div>
              <h3 className="font-display font-semibold text-sm text-neu-ink mb-3">
                Key Systems &amp; Achievements
              </h3>
              <ul className="space-y-3">
                {experience.highlights.map((item) => {
                  const initials = item.name
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((word) => word[0]?.toUpperCase() ?? '')
                    .join('');
                  const showLogo = Boolean(item.logoUrl && !brokenSystemLogos[item.name]);

                  return (
                    <li
                      key={item.name}
                      className="neu-inset-sm rounded-[14px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="size-11 rounded-full overflow-hidden shrink-0 bg-neu-icon-plate p-1 flex items-center justify-center">
                          {showLogo ? (
                            <img
                              src={item.logoUrl}
                              alt={`${item.name} logo`}
                              width={36}
                              height={36}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setBrokenSystemLogos((prev) => ({ ...prev, [item.name]: true }))
                              }
                              className="w-full h-full object-contain rounded-full"
                            />
                          ) : (
                            <span
                              className="font-display font-bold text-xs text-zinc-900"
                              aria-hidden="true"
                            >
                              {initials}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="font-display font-semibold text-sm text-neu-ink mb-0.5">
                            {item.name}
                          </p>
                          <p className="text-xs sm:text-sm text-neu-secondary leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="neu-btn min-h-11 px-3.5 rounded-[12px] inline-flex items-center justify-center gap-1.5 font-display font-semibold text-xs text-neu-ink self-start sm:self-center shrink-0"
                        >
                          <span>Visit Website</span>
                          <ExternalLinkIcon className="size-3.5 shrink-0" size={14} />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-neu-ink mb-3">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {experience.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="neu-inset-sm px-2.5 py-1.5 rounded-[10px] inline-flex items-center gap-2 text-xs font-medium text-neu-secondary"
                  >
                    {!brokenIcons[tech] && (
                      <span className="size-5 rounded-[6px] bg-neu-icon-plate inline-flex items-center justify-center shrink-0">
                        <img
                          src={getTechLogoUrl(tech)}
                          alt=""
                          aria-hidden="true"
                          width={14}
                          height={14}
                          loading="lazy"
                          decoding="async"
                          onError={() => setBrokenIcons((prev) => ({ ...prev, [tech]: true }))}
                          className="size-3.5 object-contain"
                        />
                      </span>
                    )}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {experience.photos.length > 0 && activePhoto && (
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="neu-inset rounded-[18px] p-2.5 overflow-hidden aspect-4/5 flex items-center justify-center">
                {!brokenPhotos[activePhoto.src] ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={480}
                    height={600}
                    decoding="async"
                    onError={() =>
                      setBrokenPhotos((prev) => ({ ...prev, [activePhoto.src]: true }))
                    }
                    className="w-full h-full object-cover object-top rounded-[12px]"
                  />
                ) : (
                  <p className="text-xs text-neu-muted px-4 text-center">{activePhoto.caption}</p>
                )}
              </div>

              <p className="text-xs font-medium text-center text-neu-muted">
                {activePhoto.caption}
              </p>

              {experience.photos.length > 1 && (
                <div className="grid grid-cols-3 gap-2.5">
                  {experience.photos.map((photo, index) => {
                    const isCurrent = index === activePhotoIndex;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIndex(index)}
                        aria-pressed={isCurrent}
                        aria-label={`View photo: ${photo.caption}`}
                        className={`rounded-[12px] p-1.5 transition-all ${
                          isCurrent ? 'neu-inset-sm' : 'neu-btn'
                        }`}
                      >
                        <div className="aspect-4/3 overflow-hidden rounded-[8px]">
                          <img
                            src={photo.src}
                            alt=""
                            aria-hidden="true"
                            width={140}
                            height={105}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

