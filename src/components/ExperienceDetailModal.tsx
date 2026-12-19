import { useEffect } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import type { AssetGalleryKey, ExperienceItem } from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface ExperienceDetailModalProps {
  experience: ExperienceItem | null;
  media: ResolvedMediaItem[];
  onClose: () => void;
  onOpenAssetSlot: (slot: AssetGalleryKey) => void;
}

export function ExperienceDetailModal({
  experience,
  media,
  onClose,
  onOpenAssetSlot,
}: ExperienceDetailModalProps) {
  useEffect(() => {
    if (!experience) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${experience.organization} experience details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-[#D7E2EA]/25 bg-[#0E0F13] p-6 text-[#D7E2EA] shadow-2xl sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close experience details"
          className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70">
            <span>Experience {experience.number}</span>
            <span aria-hidden="true">·</span>
            <span>{experience.period}</span>
          </div>

          <h3 className="hero-heading mt-2 text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl">
            {experience.organization}
          </h3>
          <p className="mt-2 text-base font-medium text-[#D7E2EA] sm:text-lg">
            {experience.role}
          </p>
          <p className="mt-1 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/55">
            {experience.domain}
          </p>
        </div>

        {/* Summary */}
        <p className="mt-6 border-t border-[#D7E2EA]/12 pt-6 text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-base">
          {experience.summary}
        </p>

        {/* Responsibility Groups */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {experience.responsibilityGroups.map((group) => (
            <div
              key={group.heading}
              className="rounded-2xl border border-[#D7E2EA]/12 bg-[#13151B] p-5"
            >
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                {group.heading}
              </h4>
              <ul className="mt-3 space-y-2 text-sm font-light leading-relaxed text-[#D7E2EA]/80">
                {group.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-[#646973]">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Key Outcomes */}
        {experience.outcomes && experience.outcomes.length > 0 ? (
          <div className="mt-8 border-t border-[#D7E2EA]/12 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
              Key Outcomes
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {experience.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="rounded-xl border border-[#D7E2EA]/15 bg-[#121419] px-4 py-3 text-sm font-medium text-[#D7E2EA]"
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Why this experience matters (Tata Steel) */}
        {experience.whyItMatters ? (
          <div className="mt-8 border-t border-[#D7E2EA]/12 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
              Why This Experience Matters
            </h4>
            <p className="mt-2 text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
              {experience.whyItMatters}
            </p>
          </div>
        ) : null}

        {/* Skills Demonstrated */}
        <div className="mt-8 border-t border-[#D7E2EA]/12 pt-6">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
            Skills Demonstrated
          </h4>
          <p className="mt-2 text-sm font-light leading-relaxed text-[#D7E2EA]/80">
            {experience.skills.join(' · ')}
          </p>
        </div>

        {/* Editable Real Media Evidence Slot */}
        {experience.assetSlot ? (
          <div className="mt-8 border-t border-[#D7E2EA]/12 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  Supporting Artifacts &amp; Screenshots
                </h4>
                <p className="mt-1 text-xs font-light text-[#D7E2EA]/55">
                  {experience.assetPromptLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const slot = experience.assetSlot!;
                  onClose();
                  onOpenAssetSlot(slot);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{media.length > 0 ? 'Manage Media' : 'Upload Artifacts'}</span>
              </button>
            </div>

            {media.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {media.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#121419]"
                  >
                    {item.isPdf ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 p-4 text-sm text-[#D7E2EA] hover:bg-[#D7E2EA]/5"
                      >
                        <FileText className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
                        <span className="truncate">{item.caption}</span>
                      </a>
                    ) : (
                      <div>
                        <img
                          src={item.url}
                          alt={item.caption}
                          className="h-44 w-full object-cover"
                        />
                        <p className="px-3.5 py-2 text-xs font-light text-[#D7E2EA]/75">
                          {item.caption}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-[#D7E2EA]/20 bg-[#111318] p-6 text-center text-xs font-light text-[#D7E2EA]/55">
                No verified screenshots uploaded yet — use &ldquo;Upload Artifacts&rdquo; to attach authentic work samples.
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
