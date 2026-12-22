import { useEffect, useRef, useState } from 'react';
import { getTechLogoUrl, type Project } from '../models/project';
import { CloseIcon, ExternalLinkIcon } from './Icons';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imageError, setImageError] = useState(false);
  const [brokenIcons, setBrokenIcons] = useState<Record<string, boolean>>({});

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
        aria-labelledby="project-modal-title"
        className="neu-modal-enter neu-raised-elevated w-full max-w-5xl max-h-[90dvh] overflow-y-auto rounded-[26px] p-6 sm:p-8 lg:p-10 relative"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="min-w-0">
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1">
              {project.subtitle}
            </p>
            <h2
              id="project-modal-title"
              className="font-display font-bold text-2xl sm:text-3xl leading-tight text-neu-ink"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neu-ink shrink-0"
          >
            <CloseIcon className="size-4 shrink-0" size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 neu-inset rounded-[20px] p-3 flex items-center justify-center min-h-55">
            {!imageError ? (
              <img
                src={project.detailImage}
                alt={`${project.title} preview`}
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="w-full h-auto max-h-[60dvh] object-contain rounded-[14px]"
              />
            ) : (
              <div className="py-16 px-6 text-center">
                <p className="font-display font-semibold text-base text-neu-ink mb-1">
                  Preview unavailable
                </p>
                <p className="text-sm text-neu-muted">
                  The detail screenshot for {project.title} could not be loaded.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
            <div>
              <h3 className="font-display font-semibold text-sm text-neu-ink mb-2">Overview</h3>
              <p className="text-sm sm:text-base text-neu-secondary leading-relaxed">
                {project.description}
              </p>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-neu-ink mb-3">
                Key Capabilities
              </h3>
              <ul className="list-disc pl-5 space-y-2 marker:text-neu-accent">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-sm text-neu-secondary leading-snug"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm text-neu-ink mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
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
                          onError={() =>
                            setBrokenIcons((prev) => ({
                              ...prev,
                              [tech]: true,
                            }))
                          }
                          className="size-3.5 object-contain"
                        />
                      </span>
                    )}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {(project.websiteUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3 mt-2">
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-accent-cta flex-1 min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base"
                  >
                    <span>Visit Website</span>
                    <ExternalLinkIcon className="size-4 shrink-0" size={16} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.websiteUrl ? 'neu-btn text-neu-ink' : 'neu-accent-cta'
                    } flex-1 min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base`}
                  >
                    <span>View Source on GitHub</span>
                    <ExternalLinkIcon className="size-4 shrink-0" size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
