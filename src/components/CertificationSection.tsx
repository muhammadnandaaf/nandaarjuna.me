import { useEffect, useRef, useState } from 'react';
import type { Certificate } from '../models/certificate';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from './Icons';

interface CertificationSectionProps {
  certificates: readonly Certificate[];
  onSelectCertificate: (certificate: Certificate, triggerEl: HTMLElement) => void;
  isModalOpen: boolean;
}

const AUTO_SCROLL_PX_PER_SEC = 42;
const STEP_FALLBACK_PX = 360;

function readReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function IssuerLogo({ src, issuer }: { src: string; issuer: string }) {
  const [failed, setFailed] = useState(false);
  const initials = issuer
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="neu-inset-sm h-14 w-24 rounded-[14px] px-2.5 py-2 flex items-center justify-center shrink-0">
      {!failed ? (
        <img
          src={src}
          alt={`${issuer} logo`}
          width={80}
          height={40}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="font-display font-bold text-sm text-neu-accent" aria-hidden="true">
          {initials}
        </span>
      )}
    </div>
  );
}

function CertificateCard({
  cert,
  onSelect,
  isClone = false,
}: {
  cert: Certificate;
  onSelect: (certificate: Certificate, triggerEl: HTMLElement) => void;
  isClone?: boolean;
}) {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : undefined}
      onClick={(event) => onSelect(cert, event.currentTarget)}
      className="w-[280px] sm:w-[330px] lg:w-[356px] shrink-0 text-left neu-interactive rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-6 group"
    >
      <div className="w-full flex items-start justify-between gap-4">
        <IssuerLogo src={cert.logoUrl} issuer={cert.issuer} />
        <div className="text-right shrink-0">
          <span className="block text-xs font-semibold text-neu-muted">{cert.issueDate}</span>
          <span className="mt-1.5 inline-flex items-center neu-inset-sm px-2.5 py-1 rounded-[8px] text-xs font-semibold text-neu-accent">
            Preview PDF
          </span>
        </div>
      </div>

      <div className="min-w-0">
        <h3 className="font-display font-bold text-lg leading-snug text-neu-ink group-hover:text-neu-accent transition-colors mb-1.5">
          {cert.title}
        </h3>
        <p className="text-xs sm:text-sm text-neu-secondary leading-snug line-clamp-2">
          {cert.issuer}
        </p>
      </div>
    </button>
  );
}

export function CertificationSection({
  certificates,
  onSelectCertificate,
  isModalOpen,
}: CertificationSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const programmaticScrollRef = useRef(false);
  const steppingTimerRef = useRef<number | null>(null);
  const isSteppingRef = useRef(false);

  const [isPaused, setIsPaused] = useState(readReducedMotion);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPaused(true);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    return () => {
      if (steppingTimerRef.current !== null) {
        window.clearTimeout(steppingTimerRef.current);
      }
    };
  }, []);

  const shouldAutoScroll =
    certificates.length > 1 &&
    !isPaused &&
    !isHovered &&
    !isFocused &&
    !isTouching &&
    !isModalOpen;

  useEffect(() => {
    if (!shouldAutoScroll) return;

    const track = trackRef.current;
    if (!track) return;

    offsetRef.current = track.scrollLeft;
    let lastTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const loopWidth = firstSetRef.current?.offsetWidth ?? 0;
      if (loopWidth > 0 && !isSteppingRef.current) {
        const deltaMs = Math.min(now - lastTime, 50);
        offsetRef.current += (AUTO_SCROLL_PX_PER_SEC * deltaMs) / 1000;
        if (offsetRef.current >= loopWidth) {
          offsetRef.current -= loopWidth;
        }
        programmaticScrollRef.current = true;
        track.scrollLeft = offsetRef.current;
      }
      lastTime = now;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [shouldAutoScroll]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    if (programmaticScrollRef.current) {
      programmaticScrollRef.current = false;
      return;
    }

    const loopWidth = firstSetRef.current?.offsetWidth ?? 0;
    if (loopWidth > 0 && !isSteppingRef.current && track.scrollLeft >= loopWidth) {
      programmaticScrollRef.current = true;
      track.scrollLeft -= loopWidth;
    }
    offsetRef.current = track.scrollLeft;
  };

  const stepCarousel = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    const loopWidth = firstSet.offsetWidth;
    if (loopWidth === 0) return;

    const firstCard = firstSet.firstElementChild as HTMLElement | null;
    const stride = firstCard ? firstCard.offsetWidth + 24 : STEP_FALLBACK_PX;

    isSteppingRef.current = true;
    if (steppingTimerRef.current !== null) {
      window.clearTimeout(steppingTimerRef.current);
    }

    if (direction === -1 && track.scrollLeft < stride) {
      programmaticScrollRef.current = true;
      track.scrollLeft += loopWidth;
    } else if (direction === 1 && track.scrollLeft >= loopWidth) {
      programmaticScrollRef.current = true;
      track.scrollLeft -= loopWidth;
    }

    offsetRef.current = track.scrollLeft;
    track.scrollBy({ left: direction * stride, behavior: 'smooth' });

    steppingTimerRef.current = window.setTimeout(() => {
      isSteppingRef.current = false;
      offsetRef.current = track.scrollLeft;
    }, 450);
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      aria-roledescription="carousel"
      className="scroll-mt-24 overflow-x-clip py-14 sm:py-20 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-6 sm:mb-8">
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-neu-accent mb-2">
              Credentials &amp; Training
            </p>
            <h2
              id="certifications-heading"
              className="font-display font-bold text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight tracking-tight text-neu-ink"
            >
              Certifications
            </h2>
            <p className="text-sm text-neu-muted mt-1.5">
              {certificates.length} PDF certificates · click any card to preview
            </p>
          </div>

          {certificates.length > 1 && (
            <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous certifications"
                className="neu-btn size-11 rounded-[14px] inline-flex items-center justify-center text-neu-ink"
              >
                <ChevronLeftIcon className="size-5 shrink-0" size={20} />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={
                  isPaused ? 'Play certification carousel' : 'Pause certification carousel'
                }
                className="neu-btn min-h-11 px-4 rounded-[14px] inline-flex items-center gap-2 font-display font-semibold text-xs sm:text-sm text-neu-ink"
              >
                {isPaused ? (
                  <>
                    <PlayIcon className="size-4 text-neu-accent shrink-0" size={16} />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <PauseIcon className="size-4 text-neu-accent shrink-0" size={16} />
                    <span>Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next certifications"
                className="neu-btn size-11 rounded-[14px] inline-flex items-center justify-center text-neu-ink"
              >
                <ChevronRightIcon className="size-5 shrink-0" size={20} />
              </button>
            </div>
          )}
        </div>

        {certificates.length === 0 ? (
          <div className="neu-inset rounded-[20px] p-10 text-center">
            <p className="font-display font-semibold text-lg text-neu-ink mb-1">
              No certifications available
            </p>
            <p className="text-sm text-neu-secondary">
              Certificate PDFs will appear here once added to the model.
            </p>
          </div>
        ) : (
          <div className="neu-carousel-mask -mx-5 sm:-mx-3">
            <div
              ref={trackRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsFocused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsFocused(false);
                }
              }}
              onTouchStart={() => setIsTouching(true)}
              onTouchEnd={() => setIsTouching(false)}
              onTouchCancel={() => setIsTouching(false)}
              onScroll={handleScroll}
              className="flex overflow-x-auto scrollbar-hide py-6 px-5 sm:px-3"
            >
              <div ref={firstSetRef} className="flex shrink-0 gap-5 sm:gap-6 pr-5 sm:pr-6">
                {certificates.map((cert) => (
                  <CertificateCard
                    key={`primary-${cert.id}`}
                    cert={cert}
                    onSelect={onSelectCertificate}
                  />
                ))}
              </div>

              {certificates.length > 1 && (
                <div aria-hidden="true" className="flex shrink-0 gap-5 sm:gap-6 pr-5 sm:pr-6">
                  {certificates.map((cert) => (
                    <CertificateCard
                      key={`clone-${cert.id}`}
                      cert={cert}
                      onSelect={onSelectCertificate}
                      isClone
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
