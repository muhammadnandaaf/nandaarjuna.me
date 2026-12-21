import { useRef, useState, type KeyboardEvent } from 'react';
import { getTechLogoUrl, type Project, type ProjectCategory } from '../models/project';

interface ProjectGalleryProps {
  categories: readonly { id: ProjectCategory; label: string }[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  projects: readonly Project[];
  categoryCounts: Record<ProjectCategory, number>;
  onSelectProject: (project: Project, triggerEl: HTMLElement) => void;
}

function TechChip({ tech }: { tech: string }) {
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

function ProjectThumbnail({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="neu-inset rounded-[14px] p-2 overflow-hidden aspect-[16/10] flex items-center justify-center">
      {!failed ? (
        <img
          src={src}
          alt={`${title} screenshot`}
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover rounded-[10px]"
        />
      ) : (
        <div className="px-4 text-center">
          <p className="font-display font-semibold text-sm text-neu-ink">{title}</p>
          <p className="text-xs text-neu-muted mt-1">Preview unavailable</p>
        </div>
      )}
    </div>
  );
}

export function ProjectGallery({
  categories,
  activeCategory,
  onSelectCategory,
  projects,
  categoryCounts,
  onSelectProject,
}: ProjectGalleryProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [featured, ...rest] = projects;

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
              Selected Work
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
          {projects.length === 0 ? (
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
                  className="neu-interactive min-h-11 px-5 rounded-[14px] font-display font-semibold text-sm text-neu-ink"
                >
                  View {fallbackCategory.label}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {featured && (
                <button
                  key={featured.id}
                  type="button"
                  onClick={(event) => onSelectProject(featured, event.currentTarget)}
                  className="w-full text-left neu-interactive rounded-[20px] p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center group"
                >
                  <div className="lg:col-span-7 min-w-0">
                    <ProjectThumbnail src={featured.imageUrl} title={featured.title} />
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
                    <div>
                      <p className="text-xs font-semibold text-neu-accent mb-1.5">
                        {featured.subtitle}
                      </p>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-neu-ink group-hover:text-neu-accent transition-colors">
                        {featured.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-neu-secondary leading-relaxed line-clamp-3">
                      {featured.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {featured.techStack.map((tech) => (
                        <TechChip key={tech} tech={tech} />
                      ))}
                    </div>

                    <span className="pt-2 font-display font-semibold text-sm text-neu-accent inline-flex items-center">
                      Inspect project details
                    </span>
                  </div>
                </button>
              )}

              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {rest.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={(event) => onSelectProject(project, event.currentTarget)}
                      className="w-full text-left neu-interactive rounded-[20px] p-5 sm:p-6 flex flex-col gap-5 group min-w-0"
                    >
                      <ProjectThumbnail src={project.imageUrl} title={project.title} />

                      <div className="flex-1 flex flex-col gap-3 min-w-0">
                        <div>
                          <p className="text-xs font-semibold text-neu-accent mb-1">
                            {project.subtitle}
                          </p>
                          <h3 className="font-display font-bold text-xl leading-snug text-neu-ink group-hover:text-neu-accent transition-colors">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-sm text-neu-secondary leading-relaxed line-clamp-2">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1 mt-auto">
                          {project.techStack.map((tech) => (
                            <TechChip key={tech} tech={tech} />
                          ))}
                        </div>

                        <span className="pt-2 font-display font-semibold text-sm text-neu-accent">
                          Inspect project details
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
