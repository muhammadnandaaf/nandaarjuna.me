'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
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

const WHEEL_COOLDOWN_MS = 260;
const WHEEL_THRESHOLD = 20;
const DRAG_THRESHOLD_PX = 42;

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
  onSelect,
}: FannedCardStackProps) {
  const safeInitial =
    items.length > 0 ? Math.min(Math.max(initialIndex, 0), items.length - 1) : 0;

  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [isCompact, setIsCompact] = useState(readIsCompact);
  const [isDragging, setIsDragging] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string | number, boolean>>({});

  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelLockUntilRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const itemCount = items.length;

  const moveBy = useCallback(
    (delta: -1 | 1) => {
      if (itemCount <= 1) return;
      setActiveIndex((prev) => (prev + delta + itemCount) % itemCount);
    },
    [itemCount],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const handleChange = (event: MediaQueryListEvent) => setIsCompact(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || itemCount <= 1) return;

    const handleWheel = (event: WheelEvent) => {
      const primaryDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;

      if (Math.abs(primaryDelta) < WHEEL_THRESHOLD) return;

      event.preventDefault();
      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;

      wheelLockUntilRef.current = now + WHEEL_COOLDOWN_MS;
      moveBy(primaryDelta > 0 ? 1 : -1);
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [itemCount, moveBy]);

  if (itemCount === 0) return null;

  const clampedIndex = activeIndex % itemCount;
  const activeItem = items[clampedIndex];

  const handleDeckKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveBy(-1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (itemCount <= 1 || event.button !== 0) return;
    dragStartXRef.current = event.clientX;
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = event.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) >= DRAG_THRESHOLD_PX) {
      didDragRef.current = true;
      moveBy(deltaX < 0 ? 1 : -1);
      dragStartXRef.current = event.clientX;
    }
  };

  const handlePointerEnd = () => {
    dragStartXRef.current = null;
    setIsDragging(false);
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleDeckKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project showcase deck, scroll, drag, or use left and right arrow keys to browse"
      className="relative overflow-x-clip py-4 sm:py-6 text-neu-ink rounded-[22px]"
    >
      {/* Fanned arc card stage directly on page background */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        style={{ touchAction: 'pan-y' }}
        className={`relative z-10 h-[240px] sm:h-[320px] md:h-[345px] flex items-center justify-center select-none ${
          itemCount > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        }`}
      >
        {items.map((item, index) => {
          const offset = getCircularOffset(index, clampedIndex, itemCount);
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
                if (didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                if (isActive) {
                  onSelect?.(item);
                } else {
                  setActiveIndex(index);
                }
              }}
              style={style}
              className={`absolute w-[170px] h-[170px] sm:w-[290px] sm:h-[235px] md:w-[330px] md:h-[250px] rounded-2xl overflow-hidden bg-neu-inset transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? 'pointer-events-auto' : 'pointer-events-none'
              } ${isActive ? 'neu-raised-elevated' : 'neu-raised-sm'}`}
            >
              {!isBroken ? (
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-neu-inset">
                  <span className="font-display font-semibold text-sm text-neu-ink">
                    {item.title}
                  </span>
                  <span className="text-xs text-neu-muted mt-1">Preview unavailable</span>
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

      {/* Active card title and Before / Next controls */}
      <div className="relative z-10 mt-6 sm:mt-8 flex flex-col items-center text-center gap-4">
        <div className="max-w-xl px-2">
          {activeItem.subtitle && (
            <p className="font-display font-semibold text-xs sm:text-sm text-neu-accent mb-1">
              {activeItem.subtitle}
            </p>
          )}
          <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl leading-snug text-neu-ink">
            {activeItem.title}
          </h3>
        </div>

        {itemCount > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => moveBy(-1)}
              aria-label="Previous project"
              className="neu-btn size-11 rounded-[14px] inline-flex items-center justify-center text-neu-ink"
            >
              <ChevronLeftIcon className="size-5 shrink-0" size={20} />
            </button>

            <span className="neu-inset-sm px-4 py-2 rounded-[12px] text-xs sm:text-sm font-display font-semibold text-neu-secondary tabular-nums">
              {clampedIndex + 1} / {itemCount}
            </span>

            <button
              type="button"
              onClick={() => moveBy(1)}
              aria-label="Next project"
              className="neu-btn size-11 rounded-[14px] inline-flex items-center justify-center text-neu-ink"
            >
              <ChevronRightIcon className="size-5 shrink-0" size={20} />
            </button>
          </div>
        )}

        <p className="text-xs font-medium text-neu-muted">
          Click center card for details · scroll, drag, or use arrow keys
        </p>
      </div>
    </div>
  );
}
