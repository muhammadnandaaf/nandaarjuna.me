import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDownIcon, ExternalLinkIcon, LockIcon } from './Icons';

export type SystemAccent = 'gams' | 'hse' | 'efile' | 'axweb';

export interface SystemItem {
  id: string;
  title: string;
  shortTagline: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  techStack?: string[];
  logoUrl?: string;
  accent?: SystemAccent;
  websiteUrl?: string;
  isInternal?: boolean;
}

export interface ExpandableMorphingRowsProps {
  items: SystemItem[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  onPreviewClick?: (item: SystemItem) => void;
}

function getInitialOpenIds(items: SystemItem[], defaultOpenId?: string | null): string[] {
  if (defaultOpenId === null || items.length === 0) return [];
  if (defaultOpenId && items.some((item) => item.id === defaultOpenId)) {
    return [defaultOpenId];
  }
  return [items[0].id];
}

export function ExpandableMorphingRows({
  items,
  defaultOpenId,
  allowMultiple = false,
  onPreviewClick,
}: ExpandableMorphingRowsProps) {
  const [openIds, setOpenIds] = useState<string[]>(() => getInitialOpenIds(items, defaultOpenId));
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (items.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id);
      if (allowMultiple) {
        return isCurrentlyOpen ? prev.filter((openId) => openId !== id) : [...prev, id];
      }
      return isCurrentlyOpen ? [] : [id];
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % items.length;
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `morphing-system-panel-${item.id}`;
        const triggerId = `morphing-system-trigger-${item.id}`;
        const initials = item.title
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((word) => word[0]?.toUpperCase() ?? '')
          .join('');
        const showLogo = Boolean(item.logoUrl && !brokenLogos[item.id]);
        const displayTags = item.tags ?? item.techStack ?? [];

        return (
          <div
            key={item.id}
            className={`relative overflow-hidden rounded-2xl neu-raised-sm [contain:layout_style] transition-colors duration-200 motion-reduce:transition-none ${
              isOpen ? 'bg-neu-elevated!' : 'hover:bg-neu-elevated!'
            }`}
          >
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="w-full min-h-16 px-4 py-3.5 flex items-center justify-between gap-3 text-left rounded-2xl"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`size-10 rounded-full overflow-hidden shrink-0 bg-neu-icon-plate p-1 flex items-center justify-center transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? 'scale-105' : ''
                  }`}
                >
                  {showLogo ? (
                    <img
                      src={item.logoUrl}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      onError={() => setBrokenLogos((prev) => ({ ...prev, [item.id]: true }))}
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
                </span>

                <div className="min-w-0">
                  <span
                    className={`block font-display font-semibold text-sm sm:text-base leading-snug transition-colors duration-200 ${
                      isOpen ? 'text-neu-accent' : 'text-neu-ink'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="block text-xs sm:text-sm text-neu-muted truncate">
                    {item.shortTagline}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {displayTags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className={`hidden md:inline-flex text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neu-inset text-neu-secondary transition-opacity duration-150 motion-reduce:transition-none ${
                      isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  >
                    {tag}
                  </span>
                ))}

                <span
                  className={`size-8 rounded-full bg-neu-inset inline-flex items-center justify-center shrink-0 transition-colors duration-200 motion-reduce:transition-none ${
                    isOpen ? 'text-neu-accent' : 'text-neu-secondary'
                  }`}
                  aria-hidden="true"
                >
                  <ChevronDownIcon
                    className={`size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    size={16}
                  />
                </span>
              </div>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`px-4 pb-5 pt-1 sm:pl-[70px] space-y-4 transition-opacity duration-150 motion-reduce:transition-none ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="text-xs sm:text-sm text-neu-secondary leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-neu-secondary marker:text-neu-accent">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {displayTags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {displayTags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-neu-inset px-2.5 py-1 rounded-[10px] text-xs font-medium text-neu-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    {item.isInternal ? (
                      <span className="bg-neu-inset px-2.5 py-1 rounded-[10px] inline-flex items-center gap-1.5 text-xs font-medium text-neu-muted">
                        <LockIcon className="size-3.5 shrink-0" size={14} />
                        <span>Internal Portal</span>
                      </span>
                    ) : (
                      <span />
                    )}

                    <div className="flex flex-wrap items-center gap-2.5">
                      {onPreviewClick && (
                        <button
                          type="button"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => onPreviewClick(item)}
                          className="neu-btn min-h-11 px-4 rounded-[12px] inline-flex items-center justify-center font-display font-semibold text-xs text-neu-ink"
                        >
                          View Details
                        </button>
                      )}

                      {item.websiteUrl && (
                        <a
                          href={item.websiteUrl}
                          tabIndex={isOpen ? 0 : -1}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="neu-btn min-h-11 px-4 rounded-[12px] inline-flex items-center justify-center gap-1.5 font-display font-semibold text-xs text-neu-ink"
                        >
                          <span>Visit Website</span>
                          <ExternalLinkIcon className="size-3.5 shrink-0" size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
