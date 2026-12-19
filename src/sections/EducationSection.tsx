import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BookOpen, Compass, GraduationCap } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { EDUCATION_DATA } from '../data/rachitData';

type EduTab = 'overview' | 'academic' | 'interdisciplinary';

export function EducationSection() {
  const [activeTab, setActiveTab] = useState<EduTab>('overview');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isCardHovered, setIsCardHovered] = useState(false);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <section
      id="education"
      className="relative w-full border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-6 py-24 sm:px-8 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={36} className="mb-14">
          <h2
            className="hero-heading section-heading-font font-bold"
            style={{ fontSize: 'clamp(2.6rem, 8.6vw, 110px)' }}
          >
            Education
          </h2>
        </FadeIn>

        <div>
          {/* Interactive IIT (ISM) Dhanbad Card */}
          <FadeIn delay={0.08} y={24}>
            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
              whileHover={{ y: -6, scale: 1.012 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative h-full overflow-hidden rounded-[36px] border border-[#D7E2EA]/25 bg-[#101218] p-7 transition-colors duration-300 hover:border-[#BBCCD7]/55 sm:p-10"
            >
              {/* Subtle cursor-following radial spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isCardHovered ? 1 : 0,
                  background: `radial-gradient(480px circle at ${glowPos.x}% ${glowPos.y}%, rgba(187, 204, 215, 0.12), transparent 65%)`,
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D7E2EA]/12 pb-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/75">
                        <GraduationCap className="h-4 w-4" />
                        <span>Undergraduate Engineering · {EDUCATION_DATA.years}</span>
                      </div>
                      <h3 className="mt-2.5 text-2xl font-black uppercase tracking-tight text-[#D7E2EA] sm:text-4xl">
                        {EDUCATION_DATA.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#BBCCD7] sm:text-lg">
                        {EDUCATION_DATA.degree}
                      </p>
                    </div>

                    <span className="text-2xl font-black tracking-tight text-[#646973] tabular-nums sm:text-3xl">
                      {EDUCATION_DATA.years}
                    </span>
                  </div>

                  {/* Interactive Tab Switcher inside Card */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'overview', label: 'Overview', icon: BookOpen },
                        { id: 'academic', label: 'Academic Focus (7)', icon: Compass },
                        { id: 'interdisciplinary', label: 'Interdisciplinary (6)', icon: Award },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => {
                      const isActive = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveTab(id)}
                          className={`relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                            isActive
                              ? 'text-[#0C0C0C]'
                              : 'border border-[#D7E2EA]/15 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/40 hover:text-white'
                          }`}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="education-active-tab"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-[#D7E2EA]"
                            />
                          ) : null}
                          <Icon className="relative z-10 h-3.5 w-3.5" />
                          <span className="relative z-10">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Tab Body */}
                  <div className="mt-6 min-h-[140px]">
                    <AnimatePresence mode="wait">
                      {activeTab === 'overview' ? (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                        >
                          <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-base">
                            {EDUCATION_DATA.overview}
                          </p>
                          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/75">
                            Click the tabs above to explore coursework &amp; interdisciplinary tracks
                          </p>
                        </motion.div>
                      ) : activeTab === 'academic' ? (
                        <motion.ul
                          key="academic"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          {EDUCATION_DATA.academicInterests.map((item, i) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C]/70 px-3.5 py-2.5 text-sm font-light text-[#D7E2EA]/90"
                            >
                              <span className="text-xs font-bold text-[#646973] tabular-nums">
                                0{i + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </motion.ul>
                      ) : (
                        <motion.ul
                          key="interdisciplinary"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          {EDUCATION_DATA.interdisciplinary.map((item, i) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C]/70 px-3.5 py-2.5 text-sm font-light text-[#D7E2EA]/90"
                            >
                              <span className="text-xs font-bold text-[#BBCCD7] tabular-nums">
                                0{i + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
