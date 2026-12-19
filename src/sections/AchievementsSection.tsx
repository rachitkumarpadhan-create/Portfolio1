import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { ACHIEVEMENTS } from '../data/rachitData';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative z-10 -mt-10 w-full rounded-t-[40px] bg-[#0C0C0C] px-6 py-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={36} className="mb-16 sm:mb-20">
          <h2
            className="hero-heading section-heading-font font-bold"
            style={{ fontSize: 'clamp(2.5rem, 8.2vw, 108px)' }}
          >
            Achievements
          </h2>
        </FadeIn>

        {/* Prominent Editorial Achievement Wall */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const isHeroMilestone = idx === 0;
            return (
              <FadeIn
                key={item.number}
                delay={idx * 0.08}
                y={24}
              >
                <motion.article
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className={`flex h-full flex-col justify-between rounded-[32px] border p-7 transition-colors duration-200 sm:p-8 ${
                    isHeroMilestone
                      ? 'border-[#D7E2EA]/40 bg-gradient-to-br from-[#181B23] via-[#12141A] to-[#0C0C0C] hover:border-[#BBCCD7]'
                      : 'border-[#D7E2EA]/25 bg-[#101217] hover:border-[#D7E2EA]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-4xl font-black leading-none tracking-tight text-[#646973] tabular-nums sm:text-5xl">
                        {item.number}
                      </span>
                      <span className="text-right text-xs font-semibold uppercase tracking-widest text-[#BBCCD7] tabular-nums sm:text-sm">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold uppercase leading-snug tracking-tight text-[#D7E2EA] sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm font-light leading-relaxed text-[#D7E2EA]/75 sm:text-base">
                    {item.description}
                  </p>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
