import { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { SKILL_GROUPS } from '../data/rachitData';

const SKILL_CARD_TONES = [
  '#FFFFFF',
  '#FAF8F5',
  '#F5EFE6',
  '#EFE6D8',
  '#E8DBC8',
  '#DFCFBA',
] as const;

export function SkillsSection() {
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative z-10 w-full border-t border-[#D7E2EA]/12 bg-transparent px-6 py-24 sm:px-8 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn
          delay={0}
          y={36}
          className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <h2
              className="hero-heading section-heading-font font-bold"
              style={{ fontSize: 'clamp(2.6rem, 8.6vw, 110px)' }}
            >
              Skills
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#D7E2EA]/65 sm:text-base">
            Hover over any capability card to enlarge and inspect all skills in that discipline.
          </p>
        </FadeIn>

        {/* Uniform Equal-Size Cards — Hover to Enlarge */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setHoveredCode(null)}
        >
          {SKILL_GROUPS.map((group, idx) => {
            const isHovered = hoveredCode === group.code;
            const isDimmed = hoveredCode !== null && !isHovered;
            const cardBg = SKILL_CARD_TONES[idx % SKILL_CARD_TONES.length];

            return (
              <motion.article
                key={group.code}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '40px', amount: 0.1 }}
                animate={{
                  scale: isHovered ? 1.05 : isDimmed ? 0.97 : 1,
                  y: isHovered ? -8 : 0,
                  opacity: isDimmed ? 0.65 : 1,
                }}
                transition={{
                  opacity: { duration: 0.35, delay: hoveredCode ? 0 : idx * 0.08 },
                  scale: { type: 'spring', stiffness: 300, damping: 24 },
                  y: { type: 'spring', stiffness: 300, damping: 24 },
                }}
                onMouseEnter={() => setHoveredCode(group.code)}
                onFocus={() => setHoveredCode(group.code)}
                onBlur={() => setHoveredCode(null)}
                tabIndex={0}
                style={{
                  zIndex: isHovered ? 20 : 1,
                  backgroundColor: cardBg,
                }}
                className={`font-inter relative flex h-full flex-col rounded-[28px] border p-7 outline-none transition-shadow duration-300 sm:p-8 ${
                  isHovered
                    ? 'border-black/25 shadow-[0_28px_64px_rgba(0,0,0,0.48)]'
                    : 'border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.24)]'
                }`}
              >
                <h3 className="flex min-h-[3rem] items-end border-b border-black/12 pb-3.5 text-base font-bold uppercase leading-snug tracking-wide text-[#0C0C0C] sm:text-[17px]">
                  {group.title}
                </h3>

                <ul className="mt-5 flex flex-1 flex-col justify-start space-y-2.5 text-sm font-normal leading-snug text-[#0C0C0C]/85">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[1px] font-bold text-[#0C0C0C]/45"
                      >
                        ·
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
