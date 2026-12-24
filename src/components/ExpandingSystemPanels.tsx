'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDownIcon, ExternalLinkIcon } from './Icons';

export type SystemAccent = 'blue' | 'emerald' | 'cyan' | 'rose';

export interface SystemItem {
  id: string;
  shortName: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  logoUrl?: string;
  accent: SystemAccent;
  websiteUrl?: string;
  isInternal?: boolean;
  highlights?: string[];
}

export interface ExpandingSystemPanelsProps {
  items: SystemItem[];
  defaultActiveId?: string;
  onPreviewClick?: (item: SystemItem) => void;
}

interface AccentTheme {
  topBar: string;
  cornerGlow: string;
  activeBorder: string;
  inactiveHoverBorder: string;
  activeRing: string;
  pill: string;
  indexHover: string;
  bullet: string;
  ctaHover: string;
}

const ACCENT_THEMES: Readonly<Record<SystemAccent, AccentTheme>> = {
  blue: {
    topBar: 'bg-blue-600',
    cornerGlow: 'bg-linear-to-br from-blue-600/12 via-blue-500/5 to-transparent',
    activeBorder: 'border-blue-500/30',
    inactiveHoverBorder: 'hover:border-blue-400/50',
    activeRing: 'ring-2 ring-blue-500/20',
    pill: 'bg-blue-50 text-blue-700 border-blue-200/70',
    indexHover: 'group-hover:text-blue-600',
    bullet: 'marker:text-blue-600',
    ctaHover: 'hover:bg-blue-600',
  },
  emerald: {
    topBar: 'bg-linear-to-r from-emerald-500 to-green-600',
    cornerGlow: 'bg-linear-to-br from-emerald-500/12 via-green-500/6 to-transparent',
    activeBorder: 'border-emerald-500/30',
    inactiveHoverBorder: 'hover:border-emerald-400/50',
    activeRing: 'ring-2 ring-emerald-500/20',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    indexHover: 'group-hover:text-emerald-600',
    bullet: 'marker:text-emerald-600',
    ctaHover: 'hover:bg-emerald-600',
  },
  cyan: {
    topBar: 'bg-[#3498DB]',
    cornerGlow: 'bg-linear-to-br from-[#3498DB]/15 via-[#3498DB]/5 to-transparent',
    activeBorder: 'border-[#3498DB]/35',
    inactiveHoverBorder: 'hover:border-[#3498DB]/50',
    activeRing: 'ring-2 ring-[#3498DB]/20',
    pill: 'bg-[#3498DB]/10 text-[#1F74AD] border-[#3498DB]/30',
    indexHover: 'group-hover:text-[#1F74AD]',
    bullet: 'marker:text-[#1F74AD]',
    ctaHover: 'hover:bg-[#1F74AD]',
  },
  rose: {
    topBar: 'bg-[#FF7962]',
    cornerGlow: 'bg-linear-to-br from-[#FF7962]/15 via-[#FF7962]/5 to-transparent',
    activeBorder: 'border-[#FF7962]/35',
    inactiveHoverBorder: 'hover:border-[#FF7962]/50',
    activeRing: 'ring-2 ring-[#FF7962]/20',
    pill: 'bg-[#FF7962]/10 text-[#C4422D] border-[#FF7962]/30',
    indexHover: 'group-hover:text-[#C4422D]',
    bullet: 'marker:text-[#C4422D]',
    ctaHover: 'hover:bg-[#C4422D]',
  },
};

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function SystemLogoBadge({
  logoUrl,
  shortName,
  broken,
  onError,
  ringClass = '',
}: {
  logoUrl?: string;
  shortName: string;
  broken: boolean;
  onError: () => void;
  ringClass?: string;
}) {
  const initials = shortName.slice(0, 2).toUpperCase();

  return (
    <span
      className={`size-11 rounded-full bg-white shadow-sm border border-slate-100 p-1 overflow-hidden inline-flex items-center justify-center shrink-0 transition-transform duration-300 motion-reduce:transition-none ${ringClass}`}
    >
      {logoUrl && !broken ? (
        <img
          src={logoUrl}
          alt=""
          aria-hidden="true"
          width={36}
          height={36}
          loading="lazy"
          decoding="async"
          onError={onError}
          className="w-full h-full object-contain rounded-full"
        />
      ) : (
        <span className="font-display font-bold text-xs text-slate-700" aria-hidden="true">
          {initials}
        </span>
      )}
    </span>
  );
}

export function ExpandingSystemPanels({
  items,
  defaultActiveId,
  onPreviewClick,
}: ExpandingSystemPanelsProps) {
  const initialId =
    items.find((item) => item.id === defaultActiveId)?.id ?? items[0]?.id ?? '';

  const [activeId, setActiveId] = useState(initialId);
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});
  const desktopTriggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileTriggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (items.length === 0) return null;

  const currentActiveId = items.some((item) => item.id === activeId) ? activeId : items[0].id;

  const handleDesktopKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    setActiveId(items[nextIndex].id);
    window.requestAnimationFrame(() => {
      desktopTriggerRefs.current[nextIndex]?.focus();
    });
  };

  const handleMobileKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % items.length;
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    setActiveId(items[nextIndex].id);
    mobileTriggerRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="rounded-[20px] bg-slate-100/95 border border-slate-200/80 p-3 text-slate-900">
      {/* Desktop Expanding Horizontal Panels (lg+) */}
      <div className="hidden lg:flex flex-row gap-3 w-full min-h-[360px]">
        {items.map((item, index) => {
          const isActive = item.id === currentActiveId;
          const theme = ACCENT_THEMES[item.accent];
          const panelId = `desktop-system-panel-${item.id}`;
          const isLogoBroken = Boolean(brokenLogos[item.id]);

          return (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border transition-[flex-grow,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isActive
                  ? `flex-[4.5] bg-white ${theme.activeBorder} shadow-lg shadow-slate-900/5`
                  : `flex-[1] min-w-[88px] bg-white/65 hover:bg-white border-slate-200/70 ${theme.inactiveHoverBorder}`
              }`}
            >
              {/* Subtle top accent bar & corner tint on active panel */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-1 transition-opacity duration-300 motion-reduce:transition-none ${theme.topBar} ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${theme.cornerGlow} ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Collapsed trigger strip */}
              <button
                ref={(el) => {
                  if (!isActive) desktopTriggerRefs.current[index] = el;
                }}
                type="button"
                tabIndex={isActive ? -1 : 0}
                aria-hidden={isActive}
                aria-expanded={false}
                aria-controls={panelId}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => handleDesktopKeyDown(event, index)}
                className={`absolute inset-0 z-10 w-full h-full py-5 px-2 flex flex-col items-center justify-between rounded-2xl transition-opacity duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-900 ${
                  isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
                }`}
              >
                <SystemLogoBadge
                  logoUrl={item.logoUrl}
                  shortName={item.shortName}
                  broken={isLogoBroken}
                  onError={() => setBrokenLogos((prev) => ({ ...prev, [item.id]: true }))}
                  ringClass="group-hover:scale-105"
                />

                <span className="[writing-mode:vertical-rl] rotate-180 tracking-wide font-display font-semibold text-sm text-slate-700 select-none">
                  {item.shortName}
                </span>

                <span
                  className={`font-mono text-xs text-slate-500 transition-colors ${theme.indexHover}`}
                >
                  {formatIndex(index)}
                </span>
              </button>

              {/* Expanded content layer with fixed min-width to prevent text jitter */}
              <div
                id={panelId}
                aria-hidden={!isActive}
                className={`relative z-20 h-full p-6 flex flex-col justify-between min-w-[420px] transition-all duration-300 motion-reduce:transition-none ${
                  isActive
                    ? 'opacity-100 translate-y-0 delay-150 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      ref={(el) => {
                        if (isActive) desktopTriggerRefs.current[index] = el;
                      }}
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      aria-expanded={true}
                      aria-controls={panelId}
                      onKeyDown={(event) => handleDesktopKeyDown(event, index)}
                      className="flex items-center gap-3.5 text-left rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    >
                      <SystemLogoBadge
                        logoUrl={item.logoUrl}
                        shortName={item.shortName}
                        broken={isLogoBroken}
                        onError={() => setBrokenLogos((prev) => ({ ...prev, [item.id]: true }))}
                        ringClass={theme.activeRing}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">{item.category}</p>
                        <h4 className="font-display font-bold text-lg leading-snug text-slate-900">
                          {item.title}
                        </h4>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.isInternal && (
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                          Internal Portal
                        </span>
                      )}
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {formatIndex(index)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul
                      className={`list-disc pl-4 space-y-1 text-xs text-slate-600 ${theme.bullet}`}
                    >
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-medium px-2.5 py-1 rounded-full border ${theme.pill}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    Click a side strip or use arrow keys to switch
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    {onPreviewClick && (
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onPreviewClick(item)}
                        className={`min-h-10 bg-slate-900 text-white ${theme.ctaHover} rounded-full px-5 py-2 text-sm font-medium inline-flex items-center gap-2 transition-colors`}
                      >
                        <span>View Details</span>
                      </button>
                    )}

                    {item.websiteUrl && (
                      <a
                        href={item.websiteUrl}
                        tabIndex={isActive ? 0 : -1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-10 bg-slate-900 text-white ${theme.ctaHover} rounded-full px-5 py-2 text-sm font-medium inline-flex items-center gap-2 transition-colors`}
                      >
                        <span>Visit Website</span>
                        <ExternalLinkIcon className="size-3.5 shrink-0" size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Vertical Accordion (< lg) */}
      <div className="flex lg:hidden flex-col gap-3 w-full">
        {items.map((item, index) => {
          const isActive = item.id === currentActiveId;
          const theme = ACCENT_THEMES[item.accent];
          const mobilePanelId = `mobile-system-panel-${item.id}`;
          const isLogoBroken = Boolean(brokenLogos[item.id]);

          return (
            <div
              key={item.id}
              className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 motion-reduce:transition-none ${
                isActive
                  ? `bg-white ${theme.activeBorder} shadow-md shadow-slate-900/5`
                  : `bg-white/75 border-slate-200/70 ${theme.inactiveHoverBorder}`
              }`}
            >
              {isActive && (
                <>
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${theme.topBar}`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${theme.cornerGlow}`}
                  />
                </>
              )}

              <button
                ref={(el) => {
                  mobileTriggerRefs.current[index] = el;
                }}
                type="button"
                aria-expanded={isActive}
                aria-controls={mobilePanelId}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => handleMobileKeyDown(event, index)}
                className="relative z-10 w-full min-h-14 px-4 py-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SystemLogoBadge
                    logoUrl={item.logoUrl}
                    shortName={item.shortName}
                    broken={isLogoBroken}
                    onError={() => setBrokenLogos((prev) => ({ ...prev, [item.id]: true }))}
                    ringClass={isActive ? theme.activeRing : ''}
                  />
                  <div className="min-w-0">
                    <span className="block font-display font-bold text-sm sm:text-base text-slate-900 truncate">
                      {item.title}
                    </span>
                    <span className="block text-xs text-slate-500 truncate">{item.category}</span>
                  </div>
                </div>

                <ChevronDownIcon
                  className={`size-5 text-slate-500 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                    isActive ? 'rotate-180 text-slate-900' : ''
                  }`}
                  size={20}
                />
              </button>

              <div
                id={mobilePanelId}
                className={`relative z-10 grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pt-1 space-y-3.5">
                    {item.isInternal && (
                      <span className="inline-block text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                        Internal Portal
                      </span>
                    )}

                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul
                        className={`list-disc pl-4 space-y-1 text-xs text-slate-600 ${theme.bullet}`}
                      >
                        {item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${theme.pill}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {onPreviewClick && (
                        <button
                          type="button"
                          onClick={() => onPreviewClick(item)}
                          className={`min-h-11 bg-slate-900 text-white ${theme.ctaHover} rounded-full px-5 py-2 text-sm font-medium inline-flex items-center gap-2 transition-colors`}
                        >
                          <span>View Details</span>
                        </button>
                      )}

                      {item.websiteUrl && (
                        <a
                          href={item.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`min-h-11 bg-slate-900 text-white ${theme.ctaHover} rounded-full px-5 py-2 text-sm font-medium inline-flex items-center gap-2 transition-colors`}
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
          );
        })}
      </div>
    </div>
  );
}
