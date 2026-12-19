import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import {
  EXPERIENCES,
  type AssetGalleryKey,
  type ExperienceItem,
} from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface ExperienceSectionProps {
  galleries: Record<AssetGalleryKey, ResolvedMediaItem[]>;
  onSelectExperience: (exp: ExperienceItem) => void;
}

export function ExperienceSection({
  galleries,
  onSelectExperience,
}: ExperienceSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.72'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative w-full rounded-t-[40px] bg-white px-5 pb-28 pt-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pb-36 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pb-44 md:pt-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn delay={0} y={36} className="mb-14 text-center sm:mb-20 md:mb-24">
          <h2
            className="section-heading-font font-bold text-[#0C0C0C]"
            style={{ fontSize: 'clamp(2.8rem, 9.2vw, 122px)' }}
          >
            Experience
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#0C0C0C]/65 sm:text-base">
            Hover any milestone along the timeline to enlarge, or click to inspect full responsibilities, verified outcomes, and uploaded artifacts.
          </p>
        </FadeIn>

        {/* Scroll-Animated Vertical Timeline + Warm Amber/Copper Hover-Enlarge Cards */}
        <div
          ref={timelineRef}
          className="relative pl-8 sm:pl-12"
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-6 w-[2px] bg-[#0C0C0C]/10 sm:left-[15px]"
          />

          {/* Scroll-Driven Animated Copper Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute bottom-6 left-[11px] top-6 w-[2px] bg-gradient-to-b from-[#B45309] via-[#D97706] to-[#EA580C] sm:left-[15px]"
          />

          <div className="flex flex-col gap-6">
            {EXPERIENCES.map((exp, index) => {
              const mediaCount = exp.assetSlot ? galleries[exp.assetSlot]?.length ?? 0 : 0;
              const isHovered = hoveredId === exp.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <div key={exp.id} className="relative">
                  {/* Animated Timeline Node */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      scale: isHovered ? 1.45 : 1,
                      backgroundColor: isHovered ? '#D97706' : '#FFFFFF',
                      borderColor: isHovered ? '#B45309' : 'rgba(180, 83, 9, 0.55)',
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="absolute -left-[29px] top-10 z-20 h-4 w-4 rounded-full border-2 sm:-left-[41px]"
                  />

                  <motion.article
                    initial={{ opacity: 0, x: -24, y: 24 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '40px', amount: 0.1 }}
                    animate={{
                      scale: isHovered ? 1.035 : isDimmed ? 0.975 : 1,
                      y: isHovered ? -6 : 0,
                      opacity: isDimmed ? 0.68 : 1,
                    }}
                    transition={{
                      opacity: { duration: 0.35, delay: hoveredId ? 0 : index * 0.09 },
                      scale: { type: 'spring', stiffness: 300, damping: 24 },
                      y: { type: 'spring', stiffness: 300, damping: 24 },
                      x: { duration: 0.55, delay: index * 0.09 },
                    }}
                    onMouseEnter={() => setHoveredId(exp.id)}
                    onFocus={() => setHoveredId(exp.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => onSelectExperience(exp)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectExperience(exp);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    style={{ zIndex: isHovered ? 20 : 1 }}
                    className={`group relative flex min-h-[210px] cursor-pointer flex-col gap-5 rounded-[30px] border p-6 outline-none transition-colors duration-300 sm:flex-row sm:items-start sm:gap-8 sm:p-8 ${
                      isHovered
                        ? 'border-[#D97706] bg-[#FFF8F0] shadow-[0_24px_60px_rgba(180,83,9,0.16)]'
                        : 'border-[#0C0C0C]/14 bg-[#FAFAFB]'
                    }`}
                  >
                    {/* Index & Period */}
                    <div className="flex shrink-0 items-baseline justify-between sm:w-[140px] sm:flex-col md:w-[165px]">
                      <span
                        className={`font-black leading-none tracking-tight tabular-nums transition-colors duration-200 ${
                          isHovered ? 'text-[#B45309]' : 'text-[#0C0C0C]'
                        }`}
                        style={{ fontSize: 'clamp(2.5rem, 6.5vw, 84px)' }}
                      >
                        {exp.number}
                      </span>
                      <span className="mt-2 text-xs font-medium uppercase tracking-wider text-[#0C0C0C]/60">
                        {exp.period}
                      </span>
                    </div>

                    {/* Role Details */}
                    <div className="flex flex-1 flex-col gap-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-widest text-[#B45309]/85">
                            {exp.domain}
                          </p>
                          <h3
                            className="mt-1 font-bold uppercase leading-tight tracking-tight text-[#0C0C0C]"
                            style={{ fontSize: 'clamp(1.25rem, 2.3vw, 2rem)' }}
                          >
                            {exp.organization}
                          </h3>
                          <p className="text-sm font-medium text-[#0C0C0C]/80 sm:text-base">
                            {exp.role}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors duration-200 ${
                            isHovered
                              ? 'border-[#B45309] bg-[#B45309] text-white'
                              : 'border-[#0C0C0C]/25 text-[#0C0C0C]'
                          }`}
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <p className="max-w-2xl text-sm font-light leading-relaxed text-[#0C0C0C]/72 sm:text-base">
                        {exp.summary}
                      </p>

                      {exp.outcomes && exp.outcomes.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#7C2D12] sm:text-sm">
                          {exp.outcomes.slice(0, 2).map((outcome) => (
                            <span key={outcome}>— {outcome}</span>
                          ))}
                        </div>
                      ) : null}

                      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-[#0C0C0C]/10 pt-3 text-xs text-[#0C0C0C]/55">
                        <span className="font-light">{exp.skills.join(' · ')}</span>
                        {mediaCount > 0 ? (
                          <span className="font-medium uppercase tracking-wider text-[#B45309] tabular-nums">
                            {mediaCount} uploaded {mediaCount === 1 ? 'artifact' : 'artifacts'}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
