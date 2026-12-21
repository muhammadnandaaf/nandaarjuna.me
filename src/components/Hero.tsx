import { useState } from 'react';
import type { Profile } from '../models/profile';
import { MailIcon } from './Icons';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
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

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="neu-accent-cta min-h-12 px-7 py-3 rounded-[14px] inline-flex items-center justify-center font-display font-semibold text-sm sm:text-base"
            >
              View Selected Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="neu-interactive min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center justify-center gap-2.5 font-display font-semibold text-sm sm:text-base text-neu-ink"
            >
              <MailIcon className="size-4 text-neu-accent shrink-0" size={16} />
              <span>Send an Email</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="neu-raised rounded-[20px] p-4 sm:p-5 w-full max-w-[320px] sm:max-w-[350px]">
            <div className="neu-inset rounded-[14px] p-2 overflow-hidden aspect-[4/5] flex items-center justify-center">
              {!imageError ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt}
                  width={360}
                  height={450}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover rounded-[10px]"
                />
              ) : (
                <div
                  className="w-full h-full rounded-[10px] flex flex-col items-center justify-center gap-2 text-center px-4"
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
          </div>
        </div>
      </div>
    </section>
  );
}
