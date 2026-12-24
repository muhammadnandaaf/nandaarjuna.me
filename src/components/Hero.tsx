import { useState } from 'react';
import type { Profile } from '../models/profile';
import { DownloadIcon, MailIcon } from './Icons';

interface HeroProps {
  profile: Profile;
  onPreviewAvatar: (triggerEl: HTMLElement) => void;
}

export function Hero({ profile, onPreviewAvatar }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-10 lg:gap-14">
        <div className="md:col-span-7 min-w-0">
          <p className="font-display font-semibold text-sm sm:text-base text-neu-accent tracking-wide mb-3">
            {profile.role}
          </p>

          <h1
            id="hero-heading"
            className="font-display font-extrabold text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.05] tracking-tight text-neu-ink mb-6"
          >
            {profile.firstName}{' '}
            <span className="block text-neu-secondary">{profile.lastName}</span>
          </h1>

          <p className="max-w-xl text-base text-neu-secondary leading-relaxed mb-8">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#projects"
              className="neu-accent-cta min-h-12 px-7 py-3 rounded-[14px] inline-flex items-center justify-center font-display font-semibold text-sm sm:text-base"
            >
              View Selected Work
            </a>
            <a
              href={profile.cvUrl}
              download="Muhammad-Nandaarjuna-F-CV.pdf"
              className="neu-btn min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base text-neu-ink"
            >
              <DownloadIcon className="size-4 text-neu-accent shrink-0" size={16} />
              <span>Download CV</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="neu-btn min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base text-neu-ink"
            >
              <MailIcon className="size-4 text-neu-accent shrink-0" size={16} />
              <span>Send an Email</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <button
            type="button"
            onClick={(event) => onPreviewAvatar(event.currentTarget)}
            aria-label={`Preview portrait of ${profile.fullName}`}
            className="group neu-interactive rounded-[24px] p-4 sm:p-5 w-full max-w-80 sm:max-w-[350px] text-left"
          >
            <div className="neu-inset rounded-[18px] p-2 overflow-hidden aspect-4/5 relative flex items-center justify-center">
              {!imageError ? (
                <>
                  <img
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt}
                    width={360}
                    height={450}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="neu-portrait-img w-full h-full object-cover object-top rounded-[14px]"
                  />
                  <span
                    className="neu-portrait-vignette pointer-events-none absolute inset-2 rounded-[14px]"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div
                  className="w-full h-full rounded-[14px] flex flex-col items-center justify-center gap-2 text-center px-4"
                  role="img"
                  aria-label={profile.avatarAlt}
                >
                  <span className="font-display font-bold text-4xl text-neu-accent">
                    {profile.initials}
                  </span>
                  <span className="text-xs text-neu-muted">{profile.fullName}</span>
                </div>
              )}
            </div>
            <span className="mt-3 block text-center text-xs font-medium text-neu-muted group-hover:text-neu-accent transition-colors">
              Click photo to preview
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
