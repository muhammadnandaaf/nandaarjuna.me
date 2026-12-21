import type { Profile } from '../models/profile';
import { ExternalLinkIcon, MailIcon, SocialIcon } from './Icons';

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="neu-raised rounded-[20px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0">
            <p className="font-display font-semibold text-sm text-neu-accent mb-2">Contact</p>
            <h2
              id="contact-heading"
              className="font-display font-bold text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight tracking-tight text-neu-ink mb-4"
            >
              Let&apos;s work together
            </h2>
            <p className="text-base text-neu-secondary leading-relaxed max-w-lg mb-7">
              Open to fullstack web engineering, machine learning systems, and data analytics
              opportunities. Send a message directly by email or reach out on the platforms here.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="neu-accent-cta min-h-12 px-6 py-3 rounded-[14px] inline-flex items-center gap-2.5 font-display font-semibold text-sm sm:text-base max-w-full"
            >
              <MailIcon className="size-4 shrink-0" size={16} />
              <span className="wrap-anywhere">Email {profile.email}</span>
            </a>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-interactive min-h-16 p-4 rounded-[14px] flex items-center gap-3.5 min-w-0 group"
              >
                <span className="neu-inset-sm size-11 rounded-[10px] flex items-center justify-center text-neu-accent shrink-0">
                  <SocialIcon id={social.id} className="size-5" size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-semibold text-sm text-neu-ink group-hover:text-neu-accent transition-colors">
                    {social.name}
                  </span>
                  <span className="block text-xs text-neu-muted truncate">{social.handle}</span>
                </span>
                <ExternalLinkIcon
                  className="size-4 text-neu-muted group-hover:text-neu-accent shrink-0 transition-colors"
                  size={16}
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neu-muted px-2">
          <p>
            © {profile.copyrightYear} {profile.fullName}. All rights reserved.
          </p>
          <a
            href="#about"
            className="min-h-11 px-3 inline-flex items-center rounded-[10px] font-medium text-neu-muted hover:text-neu-accent transition-colors"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

