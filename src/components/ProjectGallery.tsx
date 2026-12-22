import { useRef, useState, type KeyboardEvent } from 'react';
import type { ImagePreview } from '../controllers/usePortfolioController';
import type { AcademicMilestone, Project, ProjectCategory } from '../models/project';
import { FannedCardStack, type FannedCardItem } from './FannedCardStack';
import { ExternalLinkIcon } from './Icons';

interface ProjectGalleryProps {
  categories: readonly { id: ProjectCategory; label: string }[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  projects: readonly Project[];
  academicMilestone: AcademicMilestone;
  categoryCounts: Record<ProjectCategory, number>;
  onSelectProject: (project: Project, triggerEl?: HTMLElement | null) => void;
  onPreviewImage: (image: ImagePreview, triggerEl: HTMLElement) => void;
}

function AcademicMilestoneCard({
  milestone,
  onPreviewImage,
}: {
  milestone: AcademicMilestone;
  onPreviewImage: (image: ImagePreview, triggerEl: HTMLElement) => void;
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [journalFailed, setJournalFailed] = useState(false);

  return (
    <article className="neu-raised rounded-[24px] p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <div className="neu-inset-sm size-16 sm:size-20 rounded-[16px] p-1.5 overflow-hidden flex items-center justify-center shrink-0">
            {!logoFailed ? (
              <img
                src={milestone.logoUrl}
                alt={`${milestone.university} logo`}
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                onError={() => setLogoFailed(true)}
                className="w-full h-full object-cover object-center rounded-[11px]"
              />
            ) : (
              <span className="font-display font-bold text-lg text-neu-accent" aria-hidden="true">
                UM
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1">
              Graduated {milestone.graduated}
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-neu-ink">
              {milestone.university}
            </h3>
            <p className="text-xs sm:text-sm text-neu-muted mt-1">{milestone.degree}</p>
          </div>
        </div>

        <div className="neu-inset-sm rounded-[16px] px-5 py-3 self-start sm:self-auto shrink-0">
          <span className="block text-xs font-medium text-neu-muted">Grade (GPA)</span>
          <span className="font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-neu-accent">
            {milestone.gpa}
          </span>
        </div>
      </div>

      <p className="text-sm sm:text-base text-neu-secondary leading-relaxed max-w-4xl">
        {milestone.summary}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
          <button
            type="button"
            onClick={(event) =>
              onPreviewImage(
                {
                  src: milestone.imageUrl,
                  alt: milestone.imageAlt,
                  title: milestone.journal,
                  subtitle: milestone.accreditation,
                },
                event.currentTarget,
              )
            }
            aria-label={`Preview publication screenshot from ${milestone.journal}`}
            className="group w-full neu-interactive rounded-[20px] p-3 text-left"
          >
            <div className="neu-inset rounded-[14px] p-2 overflow-hidden aspect-16/11 flex items-center justify-center">
              {!journalFailed ? (
                <img
                  src={milestone.imageUrl}
                  alt={milestone.imageAlt}
                  width={720}
                  height={495}
                  loading="lazy"
                  decoding="async"
                  onError={() => setJournalFailed(true)}
                  className="w-full h-full object-cover object-top rounded-[10px]"
                />
              ) : (
                <div className="px-4 py-12 text-center">
                  <p className="font-display font-semibold text-sm text-neu-ink">
                    {milestone.journal}
                  </p>
                  <p className="text-xs text-neu-muted mt-1">Preview unavailable</p>
                </div>
              )}
            </div>
            <span className="mt-2.5 block text-center text-xs font-medium text-neu-muted group-hover:text-neu-accent transition-colors">
              Click to preview publication page
            </span>
          </button>

          <div className="grid grid-cols-2 gap-4">
            {milestone.metrics.map((metric) => (
              <div key={metric.label} className="neu-inset-sm rounded-[14px] p-4">
                <span className="block text-xs font-medium text-neu-muted mb-1">
                  {metric.label}
                </span>
                <span className="font-display font-bold text-2xl tabular-nums text-neu-ink">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
          <div>
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1.5">
              {milestone.journal} · {milestone.accreditation}
            </p>
            <h4 className="font-display font-bold text-xl sm:text-2xl leading-snug text-neu-ink">
              &ldquo;{milestone.publicationTitle}&rdquo;
            </h4>
          </div>

          <div className="neu-inset-sm rounded-[14px] p-4 space-y-3">
            <div>
              <p className="font-display font-semibold text-xs text-neu-accent mb-1">Key Focus</p>
              <p className="text-sm text-neu-secondary leading-relaxed">{milestone.keyFocus}</p>
            </div>
            <div>
              <p className="font-display font-semibold text-xs text-neu-accent mb-1">
                Benchmark Result
              </p>
              <p className="text-sm text-neu-secondary leading-relaxed">
                {milestone.resultSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {milestone.keywords.map((keyword) => (
              <span
                key={keyword}
                className="neu-inset-sm px-3 py-1.5 rounded-[10px] text-xs font-medium text-neu-secondary"
              >
                {keyword}
              </span>
            ))}
          </div>

          <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={milestone.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-accent-cta min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base"
            >
              <span>Read Publication (DOI)</span>
              <ExternalLinkIcon className="size-4 shrink-0" size={16} />
            </a>
            <span className="text-xs text-neu-muted wrap-anywhere">DOI: {milestone.doiLabel}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectGallery({
  categories,
  activeCategory,
  onSelectCategory,
  projects,
  academicMilestone,
  categoryCounts,
  onSelectProject,
  onPreviewImage,
}: ProjectGalleryProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % categories.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + categories.length) % categories.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = categories.length - 1;
    else return;

    event.preventDefault();
    onSelectCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const fallbackCategory = categories.find((category) => category.id !== activeCategory);

  const fannedItems: FannedCardItem[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    image: project.imageUrl,
    subtitle: project.subtitle,
    href: project.websiteUrl ?? project.githubUrl,
  }));

  const handleSelectFannedItem = (item: FannedCardItem) => {
    const matched = projects.find((project) => project.id === item.id);
    if (!matched) return;
    const triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    onSelectProject(matched, triggerEl);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-14 sm:py-20 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-neu-accent mb-2">
              Selected Project
            </p>
            <h2
              id="projects-heading"
              className="font-display font-bold text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight tracking-tight text-neu-ink"
            >
              Projects &amp; Case Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="neu-inset p-1.5 rounded-[16px] inline-flex flex-wrap gap-1.5 self-start md:self-auto"
          >
            {categories.map((category, index) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectCategory(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`min-h-11 px-4 sm:px-5 rounded-[12px] font-display font-semibold text-sm inline-flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'neu-raised-sm text-neu-accent'
                      : 'text-neu-secondary hover:text-neu-ink'
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-[8px] ${
                      isSelected ? 'neu-inset-sm text-neu-accent' : 'text-neu-muted'
                    }`}
                  >
                    {categoryCounts[category.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
        >
          {activeCategory === 'academic' ? (
            <AcademicMilestoneCard
              milestone={academicMilestone}
              onPreviewImage={onPreviewImage}
            />
          ) : fannedItems.length === 0 ? (
            <div className="neu-inset rounded-[20px] p-10 text-center">
              <p className="font-display font-semibold text-lg text-neu-ink mb-2">
                No projects listed in this category yet
              </p>
              <p className="text-sm text-neu-secondary mb-6">
                Switch to another track to review available builds and case studies.
              </p>
              {fallbackCategory && (
                <button
                  type="button"
                  onClick={() => onSelectCategory(fallbackCategory.id)}
                  className="neu-btn min-h-11 px-5 rounded-[14px] font-display font-semibold text-sm text-neu-ink"
                >
                  View {fallbackCategory.label}
                </button>
              )}
            </div>
          ) : (
            <div className="neu-raised rounded-[26px] p-2 sm:p-2.5">
              <FannedCardStack
                key={activeCategory}
                items={fannedItems}
                initialIndex={0}
                ctaLabel="Inspect Project Details"
                onSelect={handleSelectFannedItem}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
