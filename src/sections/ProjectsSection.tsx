import { useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Upload,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import {
  FEATURED_PROJECTS,
  type AssetGalleryKey,
  type ProjectCaseStudy,
} from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface ProjectsSectionProps {
  galleries: Record<AssetGalleryKey, ResolvedMediaItem[]>;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenAssetSlot: (slot: AssetGalleryKey) => void;
}

interface StackedProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  total: number;
  progress: MotionValue<number>;
  media: ResolvedMediaItem[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenAssetSlot: (slot: AssetGalleryKey) => void;
}

function StackedProjectCard({
  project,
  index,
  total,
  progress,
  media,
  isExpanded,
  onToggleExpand,
  onSelectProject,
  onOpenAssetSlot,
}: StackedProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });

  const imageMedia = media.filter((m) => !m.isPdf);

  // Smooth scroll-linked stacking: as subsequent cards scroll over this card,
  // it gently scales down and recedes into the stack. Scrolling back up reverses smoothly.
  const stepsRemaining = total - 1 - index;
  const targetScale = 1 - stepsRemaining * 0.045;
  const rangeStart = index / total;
  const rangeEnd = 1;

  const scale = useTransform(
    progress,
    [rangeStart, rangeEnd],
    [1, targetScale],
  );

  const dimOpacity = useTransform(
    progress,
    [rangeStart, Math.min(rangeStart + 1 / total, 1), 1],
    [0, stepsRemaining > 0 ? 0.24 : 0, Math.min(stepsRemaining * 0.16, 0.52)],
  );

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div
      className="sticky w-full"
      style={{
        top: `${68 + index * 18}px`,
        zIndex: index + 1,
        marginBottom: index === total - 1 ? 0 : '34vh',
      }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        className={`relative overflow-hidden rounded-[36px] border p-6 transition-[border-color,box-shadow] duration-300 will-change-transform sm:rounded-[44px] sm:p-8 md:p-10 ${
          isHovered
            ? 'border-[#B68CFF]/70 bg-[#141320] shadow-[0_32px_80px_rgba(0,0,0,0.65),0_0_50px_rgba(146,104,230,0.18)]'
            : 'border-[#D7E2EA]/22 bg-[#111319] shadow-[0_24px_64px_rgba(0,0,0,0.6)]'
        }`}
      >
        {/* Cursor-following Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(560px circle at ${spotPos.x}% ${spotPos.y}%, rgba(164, 124, 245, 0.15), transparent 65%)`,
          }}
        />

        {/* Scroll-driven subtle depth veil as newer cards stack above */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#07080B]"
        />

        <div className="relative z-10">
          {/* Top Header Row */}
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-start gap-4 sm:gap-6">
              <span
                className={`font-black leading-none tracking-tight tabular-nums transition-colors duration-200 ${
                  isHovered ? 'text-[#C8B2FF]' : 'text-[#D7E2EA]'
                }`}
                style={{ fontSize: 'clamp(2.25rem, 5.5vw, 72px)' }}
              >
                {project.number}
              </span>

              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/75">
                  {project.highlightBadge || project.category}
                </p>
                <h3
                  className="mt-1 font-black uppercase leading-tight tracking-tight text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2.35rem)' }}
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#BBCCD7] sm:text-base">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onToggleExpand}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/85 transition-colors hover:border-[#D7E2EA] hover:text-white"
              >
                <span>{isExpanded ? 'Collapse' : 'Enlarge Card'}</span>
                {isExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="contact-pill-btn inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] sm:px-6 sm:text-sm"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Core Summary & Preview Row */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#D7E2EA]/12 pt-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="flex flex-col justify-between gap-4">
              <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-base">
                {project.problemBody}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/85">
                    {project.conceptHeading}
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs font-light text-[#D7E2EA]/75 sm:text-sm">
                    {project.conceptBullets.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[#646973]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/85">
                    {project.contributionHeading}
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs font-light text-[#D7E2EA]/75 sm:text-sm">
                    {project.contributionBullets.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[#646973]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Authentic Media Preview / Editable Slot */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#D7E2EA]/15 bg-[#0B0C10] p-5">
              {imageMedia.length > 0 ? (
                <div>
                  <div className="overflow-hidden rounded-2xl border border-[#D7E2EA]/10">
                    <img
                      src={imageMedia[0].url}
                      alt={imageMedia[0].caption}
                      className="h-36 w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#D7E2EA]/70">
                    <span className="truncate">{imageMedia[0].caption}</span>
                    <span className="shrink-0 tabular-nums text-[#BBCCD7]">
                      {media.length} {media.length === 1 ? 'file' : 'files'}
                    </span>
                  </div>
                </div>
              ) : media.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                    Attached Documents
                  </p>
                  {media.slice(0, 2).map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-[#D7E2EA]/15 bg-[#121419] px-3 py-2 text-xs text-[#D7E2EA] hover:border-[#D7E2EA]/40"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                      <span className="truncate">{doc.caption}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/75">
                    Editable Evidence Slot
                  </p>
                  <p className="mt-2 text-xs font-light leading-relaxed text-[#D7E2EA]/60">
                    Attach real screenshots, Figma frames, dashboards, or slides:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs font-light text-[#D7E2EA]/55">
                    {project.assetChecklist.slice(0, 3).map((slotItem) => (
                      <li key={slotItem}>· {slotItem}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#D7E2EA]/10 pt-3">
                <button
                  type="button"
                  onClick={() => onOpenAssetSlot(project.assetSlot)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] hover:opacity-80"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{media.length > 0 ? 'Manage Media' : 'Upload Media'}</span>
                </button>

                <span className="text-[11px] font-medium uppercase tracking-widest text-[#646973] tabular-nums">
                  {project.number} / 0{total}
                </span>
              </div>
            </div>
          </div>

          {/* Smooth Inline Expandable Full Details */}
          <AnimatePresence initial={false}>
            {isExpanded ? (
              <motion.div
                key="expanded-extra"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-5 flex flex-col gap-4 border-t border-[#D7E2EA]/12 pt-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.conceptBullets.length > 3 ? (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/85">
                          Additional Highlights
                        </h4>
                        <ul className="mt-2 space-y-1 text-xs font-light text-[#D7E2EA]/75 sm:text-sm">
                          {project.conceptBullets.slice(3).map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[#646973]">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/85">
                        Key Takeaway
                      </h4>
                      <p className="mt-2 text-xs font-light leading-relaxed text-[#D7E2EA]/75 sm:text-sm">
                        {project.demonstrates[0]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7E2EA]/60">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="uppercase tracking-wider">{project.category}</span>
                      {project.teamMembers ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Team: {project.teamMembers.join(', ')}</span>
                        </>
                      ) : null}
                    </div>
                    {project.modelId ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="cursor-pointer font-medium uppercase tracking-wider text-[#C8B2FF] hover:underline"
                      >
                        Launch 3D Concept View
                      </button>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({
  galleries,
  onSelectProject,
  onOpenAssetSlot,
}: ProjectsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.25,
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-5 py-24 sm:px-8 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={36} className="mb-16 text-center sm:mb-20">
          <h2
            className="hero-heading section-heading-font font-bold"
            style={{ fontSize: 'clamp(2.8rem, 9.2vw, 122px)' }}
          >
            Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#D7E2EA]/70 sm:text-base">
            Scroll smoothly through each project card as the next stacks seamlessly over the previous one—or open any full Case Study &amp; 3D Concept modal.
          </p>
        </FadeIn>

        {/* Scroll-Driven Sticky Stacking Card Deck */}
        <div ref={stackRef} className="relative pb-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={FEATURED_PROJECTS.length}
              progress={smoothProgress}
              media={galleries[project.assetSlot] ?? []}
              isExpanded={expandedId === project.id}
              onToggleExpand={() =>
                setExpandedId((prev) => (prev === project.id ? null : project.id))
              }
              onSelectProject={onSelectProject}
              onOpenAssetSlot={onOpenAssetSlot}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
