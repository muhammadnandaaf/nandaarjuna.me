import { useState } from 'react';
import type { Certificate } from '../models/certificate';
import { ExternalLinkIcon } from './Icons';

interface CertificationSectionProps {
  certificates: readonly Certificate[];
  totalCount: number;
  hasMore: boolean;
  showAll: boolean;
  onToggleShowAll: () => void;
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
    <div className="neu-inset-sm size-14 rounded-[14px] p-2 flex items-center justify-center shrink-0">
      {!failed ? (
        <span className="w-full h-full rounded-[8px] bg-neu-icon-plate flex items-center justify-center p-1">
          <img
            src={src}
            alt={`${issuer} logo`}
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain"
          />
        </span>
      ) : (
        <span className="font-display font-bold text-sm text-neu-accent" aria-hidden="true">
          {initials}
        </span>
      )}
    </div>
  );
}

export function CertificationSection({
  certificates,
  totalCount,
  hasMore,
  showAll,
  onToggleShowAll,
}: CertificationSectionProps) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-24 py-14 sm:py-20 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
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
              Showing {certificates.length} of {totalCount} PDF certificates
            </p>
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={onToggleShowAll}
              aria-expanded={showAll}
              className="neu-interactive min-h-11 px-5 rounded-[14px] font-display font-semibold text-sm text-neu-ink self-start sm:self-auto"
            >
              {showAll ? 'Show fewer certifications' : `Show all ${totalCount} certifications`}
            </button>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-interactive rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-6 group min-w-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <IssuerLogo src={cert.logoUrl} issuer={cert.issuer} />
                  <div className="text-right shrink-0">
                    <span className="block text-xs font-semibold text-neu-muted">
                      {cert.issueDate}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1 neu-inset-sm px-2.5 py-1 rounded-[8px] text-xs font-semibold text-neu-accent">
                      <span>PDF</span>
                      <ExternalLinkIcon className="size-3.5 shrink-0" size={14} />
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
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
