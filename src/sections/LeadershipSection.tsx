import { motion } from 'framer-motion';
import { FileText, Upload } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LEADERSHIP_ROLES, type AssetGalleryKey } from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface LeadershipSectionProps {
  educationMedia: ResolvedMediaItem[];
  onOpenAssetManager: (focusTab?: string | AssetGalleryKey) => void;
}

const LEADERSHIP_CARD_THEMES = [
  {
    bg: '#14233C',
    border: 'rgba(147, 197, 253, 0.28)',
    hoverShadow: '0 24px 56px rgba(37, 99, 235, 0.24)',
    accent: '#93C5FD',
    number: 'rgba(147, 197, 253, 0.45)',
    divider: 'rgba(147, 197, 253, 0.16)',
  },
  {
    bg: '#102B27',
    border: 'rgba(110, 231, 183, 0.28)',
    hoverShadow: '0 24px 56px rgba(16, 185, 129, 0.22)',
    accent: '#6EE7B7',
    number: 'rgba(110, 231, 183, 0.45)',
    divider: 'rgba(110, 231, 183, 0.16)',
  },
  {
    bg: '#2E1B16',
    border: 'rgba(253, 186, 116, 0.28)',
    hoverShadow: '0 24px 56px rgba(234, 88, 12, 0.22)',
    accent: '#FDBA74',
    number: 'rgba(253, 186, 116, 0.45)',
    divider: 'rgba(253, 186, 116, 0.16)',
  },
  {
    bg: '#241936',
    border: 'rgba(216, 180, 254, 0.28)',
    hoverShadow: '0 24px 56px rgba(168, 85, 247, 0.24)',
    accent: '#D8B4FE',
    number: 'rgba(216, 180, 254, 0.45)',
    divider: 'rgba(216, 180, 254, 0.16)',
  },
  {
    bg: '#301622',
    border: 'rgba(253, 164, 175, 0.28)',
    hoverShadow: '0 24px 56px rgba(225, 29, 72, 0.22)',
    accent: '#FDA4AF',
    number: 'rgba(253, 164, 175, 0.45)',
    divider: 'rgba(253, 164, 175, 0.16)',
  },
  {
    bg: '#102833',
    border: 'rgba(103, 232, 249, 0.28)',
    hoverShadow: '0 24px 56px rgba(6, 182, 212, 0.22)',
    accent: '#67E8F9',
    number: 'rgba(103, 232, 249, 0.45)',
    divider: 'rgba(103, 232, 249, 0.16)',
  },
] as const;

export function LeadershipSection({
  educationMedia,
  onOpenAssetManager,
}: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="relative w-full border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-6 py-24 sm:px-8 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={30} className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              className="hero-heading section-heading-font font-bold"
              style={{ fontSize: 'clamp(2.2rem, 6.4vw, 84px)' }}
            >
              Leadership and Responsibility
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenAssetManager('education')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/85 transition-colors hover:border-[#D7E2EA] hover:text-white"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload Event Photos &amp; Certificates</span>
          </button>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP_ROLES.map((item, idx) => {
            const theme = LEADERSHIP_CARD_THEMES[idx % LEADERSHIP_CARD_THEMES.length];
            return (
              <FadeIn key={item.number} delay={idx * 0.08} y={24}>
                <motion.article
                  whileHover={{ y: -6, scale: 1.02, boxShadow: theme.hoverShadow }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                  }}
                  className="flex h-full flex-col justify-between rounded-[28px] border p-6 shadow-[0_14px_36px_rgba(0,0,0,0.34)] sm:p-7"
                >
                  <div>
                    <div
                      className="flex items-baseline justify-between gap-3 border-b pb-3.5"
                      style={{ borderColor: theme.divider }}
                    >
                      <span
                        className="text-3xl font-black leading-none tabular-nums"
                        style={{ color: theme.number }}
                      >
                        {item.number}
                      </span>
                      <span
                        className="text-xs font-semibold uppercase tracking-widest"
                        style={{ color: theme.accent }}
                      >
                        {item.role}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                      {item.organization}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm font-light leading-relaxed text-white/82">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span style={{ color: theme.accent }}>—</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>

        {educationMedia.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {educationMedia.map((media) => (
              <div
                key={media.id}
                className="overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#101217]"
              >
                {media.isPdf ? (
                  <a
                    href={media.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-5 text-sm text-[#D7E2EA] hover:bg-[#D7E2EA]/5"
                  >
                    <FileText className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
                    <span className="truncate">{media.caption}</span>
                  </a>
                ) : (
                  <div>
                    <img
                      src={media.url}
                      alt={media.caption}
                      className="h-44 w-full object-cover"
                    />
                    <p className="px-4 py-2.5 text-xs font-light text-[#D7E2EA]/75">
                      {media.caption}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
