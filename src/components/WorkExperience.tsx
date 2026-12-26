import { useState } from 'react';
import { formatExperienceDuration, type WorkExperienceItem } from '../models/experience';

interface WorkExperienceProps {
  experiences: readonly WorkExperienceItem[];
  onSelectExperience: (experience: WorkExperienceItem, triggerEl: HTMLElement) => void;
}

function CompanyLogo({ src, company }: { src: string; company: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="neu-inset rounded-[18px] p-3 flex items-center justify-center w-full lg:w-72 shrink-0">
      {!failed ? (
        <div className="bg-neu-icon-plate rounded-[12px] px-4 py-3 w-full h-24 sm:h-28 flex items-center justify-center">
          <img
            src={src}
            alt={`${company} logo`}
            width={260}
            height={80}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <span className="font-display font-bold text-lg text-neu-accent py-6">{company}</span>
      )}
    </div>
  );
}

export function WorkExperience({ experiences, onSelectExperience }: WorkExperienceProps) {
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
          <div className="space-y-6">
            {experiences.map((exp) => {
              const duration = formatExperienceDuration(exp.startDate, exp.endDate);

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={(event) => onSelectExperience(exp, event.currentTarget)}
                  className="w-full text-left neu-interactive rounded-[22px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8 group"
                >
                  <CompanyLogo src={exp.logoUrl} company={exp.company} />

                  <div className="flex-1 min-w-0 flex flex-col gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-sm text-neu-accent mb-1">
                          {exp.role}
                        </p>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-neu-ink group-hover:text-neu-accent transition-colors">
                          {exp.company}
                        </h3>
                        <p className="text-xs sm:text-sm text-neu-muted mt-0.5">{exp.industry}</p>
                      </div>

                      <span className="neu-inset-sm px-3.5 py-2 rounded-[12px] font-display font-semibold text-xs sm:text-sm text-neu-ink shrink-0 inline-flex flex-wrap items-center gap-1.5">
                        <span>{exp.period}</span>
                        {duration && (
                          <span className="text-neu-muted font-medium tabular-nums">
                            · {duration}
                          </span>
                        )}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-neu-secondary leading-relaxed max-w-2xl">
                      {exp.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((system) => (
                          <span
                            key={system.id}
                            className="neu-inset-sm px-2.5 py-1 rounded-[10px] text-xs font-medium text-neu-secondary"
                          >
                            {system.shortName}
                          </span>
                        ))}
                      </div>

                      <span className="font-display font-semibold text-sm text-neu-accent shrink-0">
                        Inspect business workflows ({exp.highlights.length} systems)
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
