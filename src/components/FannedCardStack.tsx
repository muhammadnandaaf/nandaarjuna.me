'use client';

import { useEffect, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export interface FannedCardItem {
  id: string | number;
  title: string;
  image: string;
  subtitle?: string;
  href?: string;
}

export interface FannedCardStackProps {
  items: FannedCardItem[];
  initialIndex?: number;
  ctaLabel?: string;
  onSelect?: (item: FannedCardItem) => void;
}

function readIsCompact(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 639px)').matches;
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function getCardPresentation(
  offset: number,
  isCompact: boolean,
): { visible: boolean; style: CSSProperties } {
  const absOffset = Math.abs(offset);
  const maxVisible = isCompact ? 1 : 2;

  if (absOffset > maxVisible) {
    return {
      visible: false,
      style: {
        transform: `translateX(${offset < 0 ? -360 : 360}px) translateY(96px) scale(0.65) rotate(${offset < 0 ? -20 : 20}deg)`,
        opacity: 0,
        zIndex: 0,
      },
    };
  }

  const spacing = isCompact ? 100 : 175;
  const translateX = offset * spacing;

  if (absOffset === 0) {
    return {
      visible: true,
      style: {
        transform: 'translateX(0px) translateY(0px) scale(1) rotate(0deg)',
        opacity: 1,
        zIndex: 30,
      },
    };
  }

  if (absOffset === 1) {
    return {
      visible: true,
      style: {
        transform: `translateX(${translateX}px) translateY(18px) scale(0.87) rotate(${offset * 8}deg)`,
        opacity: 0.8,
        zIndex: 20,
      },
    };
  }

  return {
    visible: true,
    style: {
      transform: `translateX(${translateX}px) translateY(72px) scale(0.74) rotate(${offset * 16}deg)`,
      opacity: 0.4,
      zIndex: 10,
    },
  };
}

export function FannedCardStack({
  items,
  initialIndex = 0,
  ctaLabel = 'Inspect Project',
  onSelect,
}: FannedCardStackProps) {
  const safeInitial =
    items.length > 0 ? Math.min(Math.max(initialIndex, 0), items.length - 1) : 0;

  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [isCompact, setIsCompact] = useState(readIsCompact);
  const [brokenImages, setBrokenImages] = useState<Record<string | number, boolean>>({});

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const handleChange = (event: MediaQueryListEvent) => setIsCompact(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (items.length === 0) return null;

  const clampedIndex = activeIndex % items.length;
  const activeItem = items[clampedIndex];

  const moveBy = (delta: -1 | 1) => {
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const handleDeckKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveBy(-1);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleDeckKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project showcase deck, use left and right arrow keys to browse"
      className="relative overflow-hidden rounded-[22px] bg-zinc-950 text-white px-4 py-10 sm:px-8 sm:py-12 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-neu-accent"
    >
      {/* Ambient blurred backdrop synced to active center card */}
      {!brokenImages[activeItem.id] && (
        <img
          src={activeItem.image}
          alt=""
          aria-hidden="true"
          width={640}
          height={400}
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-3xl opacity-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-zinc-950/65 via-zinc-950/25 to-zinc-950/95"
      />

      {/* Fanned arc card stage */}
      <div className="relative z-10 h-[220px] sm:h-[310px] md:h-[330px] flex items-center justify-center">
        {items.map((item, index) => {
          const offset = getCircularOffset(index, clampedIndex, items.length);
          const { visible, style } = getCardPresentation(offset, isCompact);
          const isActive = offset === 0;
          const isBroken = Boolean(brokenImages[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              tabIndex={visible ? 0 : -1}
              aria-hidden={!visible}
              aria-current={isActive ? 'true' : undefined}
              aria-label={
                isActive ? `Open details for ${item.title}` : `Focus project ${item.title}`
              }
              onClick={() => {
                if (isActive) {
                  onSelect?.(item);
                } else {
                  setActiveIndex(index);
                }
              }}
              style={style}
              className={`absolute w-[170px] h-[170px] sm:w-[290px] sm:h-[235px] md:w-[330px] md:h-[250px] rounded-2xl overflow-hidden bg-zinc-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? 'pointer-events-auto' : 'pointer-events-none'
              } ${
                isActive
                  ? 'border border-white/35 shadow-2xl shadow-black/60'
                  : 'border border-white/15 hover:border-white/30'
              }`}
            >
              {!isBroken ? (
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-zinc-900">
                  <span className="font-display font-semibold text-sm text-white">
                    {item.title}
                  </span>
                  <span className="text-xs text-zinc-400 mt-1">Preview unavailable</span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/80 via-black/35 to-transparent"
              />
              <span className="pointer-events-none absolute inset-x-3 bottom-3 text-left font-display font-semibold text-xs sm:text-sm text-white truncate">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active card info, deck controls, and high-contrast pill CTA */}
      <div className="relative z-10 mt-6 sm:mt-8 flex flex-col items-center text-center gap-4">
        <div className="max-w-xl px-2">
          {activeItem.subtitle && (
            <p className="font-display font-semibold text-xs sm:text-sm text-zinc-300 mb-1">
              {activeItem.subtitle}
            </p>
          )}
          <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl leading-snug text-white">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => moveBy(-1)}
              aria-label="Previous project"
              className="size-11 rounded-full border border-white/20 bg-zinc-900/80 text-white hover:bg-zinc-800 active:scale-95 inline-flex items-center justify-center transition-all"
            >
              <ChevronLeftIcon className="size-5 shrink-0" size={20} />
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelect?.(activeItem)}
            className="min-h-12 pl-6 pr-2.5 py-2 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 active:scale-95 inline-flex items-center gap-3 font-display font-semibold text-sm sm:text-base transition-all"
          >
            <span>{ctaLabel}</span>
            <span
              className="size-8 rounded-full bg-zinc-950 text-white inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                width={15}
                height={15}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={() => moveBy(1)}
              aria-label="Next project"
              className="size-11 rounded-full border border-white/20 bg-zinc-900/80 text-white hover:bg-zinc-800 active:scale-95 inline-flex items-center justify-center transition-all"
            >
              <ChevronRightIcon className="size-5 shrink-0" size={20} />
            </button>
          )}
        </div>

        {items.length > 1 && (
          <p className="text-xs font-medium text-zinc-400 tabular-nums">
            {clampedIndex + 1} / {items.length} · click side cards or press arrow keys
          </p>
        )}
      </div>
    </div>
  );
}

