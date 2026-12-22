import { useState } from 'react';
import type { ImagePreview } from '../controllers/usePortfolioController';
import type { ExperiencePhoto, WorkExperienceItem } from '../models/experience';
import { getTechLogoUrl } from '../models/project';
import { ExternalLinkIcon } from './Icons';

interface WorkExperienceProps {
  experiences: readonly WorkExperienceItem[];
  onPreviewPhoto: (image: ImagePreview, triggerEl: HTMLElement) => void;
}

function StackChip({ tech }: { tech: string }) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <span className="neu-inset-sm px-2.5 py-1.5 rounded-[10px] inline-flex items-center gap-2 text-xs font-medium text-neu-secondary">
      {!iconFailed && (
        <span className="size-5 rounded-[6px] bg-neu-icon-plate inline-flex items-center justify-center shrink-0">
          <img
            src={getTechLogoUrl(tech)}
            alt=""
            aria-hidden="true"
            width={14}
            height={14}
            loading="lazy"
            decoding="async"
            onError={() => setIconFailed(true)}
            className="size-3.5 object-contain"
          />
        </span>
      )}
      <span>{tech}</span>
    </span>
  );
}

function WorkPhotoButton({
  photo,
  company,
  aspectClass,
  width,
  height,
  onPreview,
}: {
  photo: ExperiencePhoto;
  company: string;
  aspectClass: string;
  width: number;
  height: number;
  onPreview: (image: ImagePreview, triggerEl: HTMLElement) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={(event) =>
        onPreview(
          {
            src: photo.src,
            alt: photo.alt,
            title: photo.caption,
            subtitle: company,
          },
          event.currentTarget,
        )
      }
      aria-label={`Preview photo: ${photo.caption}`}
      className="group w-full neu-interactive rounded-[18px] p-2.5 text-left"
    >
      <div
        className={`neu-inset rounded-[14px] p-1.5 overflow-hidden relative flex items-center justify-center ${aspectClass}`}
      >
        {!failed ? (
          <>
            <img
              src={photo.src}
              alt={photo.alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="neu-portrait-img w-full h-full object-cover object-top rounded-[10px]"
            />
            <span
              className="neu-portrait-vignette pointer-events-none absolute inset-1.5 rounded-[10px]"
              aria-hidden="true"
            />
          </>
        ) : (
          <span className="text-xs text-neu-muted px-3 text-center">{photo.caption}</span>
        )}
      </div>
      <span className="mt-2 block text-center text-xs font-medium text-neu-muted group-hover:text-neu-accent transition-colors truncate">
        {photo.caption}
      </span>
    </button>
  );
}

export function WorkExperience({ experiences, onPreviewPhoto }: WorkExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-14 sm:py-20 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <p className="font-display font-semibold text-sm text-neu-accent mb-2">
            Career &amp; Impact
          </p>
          <h2
            id="experience-heading"
            className="font-display font-bold text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight tracking-tight text-neu-ink"
          >
            Work Experience
          </h2>
        </div>

        {experiences.length === 0 ? (
          <div className="neu-inset rounded-[20px] p-10 text-center">
            <p className="font-display font-semibold text-lg text-neu-ink mb-1">
              No work experience listed yet
            </p>
            <p className="text-sm text-neu-secondary">
              Professional roles will appear here once added to the model.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {experiences.map((exp) => {
              const [leadPhoto, ...galleryPhotos] = exp.photos;
              return (
                <article
                  key={exp.id}
                  className="neu-raised rounded-[24px] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-sm text-neu-accent mb-1">
                          {exp.role}
                        </p>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-neu-ink">
                          {exp.company}
                        </h3>
                        <p className="text-xs sm:text-sm text-neu-muted mt-1">{exp.industry}</p>
                      </div>

                      <span className="neu-inset-sm px-3.5 py-2 rounded-[12px] font-display font-semibold text-xs sm:text-sm text-neu-ink shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-neu-secondary leading-relaxed">
                      {exp.summary}
                    </p>

                    <div>
                      <h4 className="font-display font-semibold text-sm text-neu-ink mb-3">
                        Key Systems &amp; Achievements
                      </h4>
                      <ul className="space-y-3">
                        {exp.highlights.map((item) => (
                          <li
                            key={item.name}
                            className="neu-inset-sm rounded-[14px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="font-display font-semibold text-sm text-neu-ink mb-0.5">
                                {item.name}
                              </p>
                              <p className="text-xs sm:text-sm text-neu-secondary leading-relaxed">
                                {item.summary}
                              </p>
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
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-display font-semibold text-sm text-neu-ink mb-3">
                        Core Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map((tech) => (
                          <StackChip key={tech} tech={tech} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {exp.photos.length > 0 && (
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      {leadPhoto && (
                        <WorkPhotoButton
                          photo={leadPhoto}
                          company={exp.company}
                          aspectClass="aspect-4/5"
                          width={480}
                          height={600}
                          onPreview={onPreviewPhoto}
                        />
                      )}

                      {galleryPhotos.length > 0 && (
                        <div className="grid grid-cols-2 gap-4">
                          {galleryPhotos.map((photo) => (
                            <WorkPhotoButton
                              key={photo.src}
                              photo={photo}
                              company={exp.company}
                              aspectClass="aspect-4/3"
                              width={320}
                              height={240}
                              onPreview={onPreviewPhoto}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

