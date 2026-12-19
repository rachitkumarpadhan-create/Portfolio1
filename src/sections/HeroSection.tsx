import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  FolderUp,
  Menu,
  Upload,
  X,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { HeroAmbientCanvas } from '../components/HeroAmbientCanvas';
import { Magnet } from '../components/Magnet';
import { PROFILE } from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface HeroSectionProps {
  portrait: ResolvedMediaItem | null;
  resumePdf: ResolvedMediaItem | null;
  onOpenContact: () => void;
  onOpenAssetManager: (focusTab?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Projects', href: '#projects' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function HeroSection({
  portrait,
  resumePdf,
  onOpenContact,
  onOpenAssetManager,
}: HeroSectionProps) {
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSubtitleIdx((prev) => (prev + 1) % PROFILE.rotatingSubtitles.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeAction = () => {
    if (resumePdf) {
      const a = document.createElement('a');
      a.href = resumePdf.url;
      a.download = resumePdf.name || 'Rachit_Kumar_Padhan_Resume.pdf';
      a.click();
    } else {
      onOpenAssetManager('personal');
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Three.js ambient orbital geometry & spatial depth */}
      <HeroAmbientCanvas />

      {/* Top Navigation */}
      <FadeIn delay={0} y={-18} as="header" className="relative z-30 w-full">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-end gap-6 px-6 pt-6 md:px-10 md:pt-8 lg:justify-between">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/80 transition-opacity duration-200 hover:text-[#D7E2EA] hover:opacity-100 xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAssetManager('personal')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/85 transition-colors duration-200 hover:border-[#D7E2EA] hover:text-white"
            >
              <FolderUp className="h-3.5 w-3.5" />
              <span>Edit Assets</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Menu Drawer */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="mx-6 mt-4 flex flex-col gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-[#121318] p-5 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/85 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </FadeIn>

      {/* Main Hero Canvas */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-12 pt-8 md:px-10 md:pb-14 md:pt-6">
        {/* Massive Display Lockup */}
        <FadeIn delay={0.12} y={36} className="w-full overflow-hidden">
          <h1
            className="hero-heading hero-display-font w-full whitespace-nowrap font-extrabold leading-[0.98] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2.85rem, 11.4vw, 10.5rem)' }}
          >
            Hi, I&rsquo;m Rachit
          </h1>
        </FadeIn>

        {/* Rotating Positioning Subtitle */}
        <FadeIn delay={0.22} y={20} className="mt-4 min-h-[2.4rem] sm:mt-5 sm:min-h-[2.8rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={subtitleIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-medium tracking-wide text-[#BBCCD7]"
              style={{ fontSize: 'clamp(1.05rem, 2.2vw, 1.75rem)' }}
            >
              {PROFILE.rotatingSubtitles[subtitleIdx]}
            </motion.p>
          </AnimatePresence>
        </FadeIn>

        {/* Split Editorial Content: Identity & Actions + Magnetic Portrait Slot */}
        <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:mt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* Left Identity Column */}
          <div className="flex flex-col gap-6">
            <FadeIn delay={0.3} y={20}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/80 sm:text-sm">
                <span>IIT ISM Dhanbad</span>
              </div>
              <p className="mt-2 text-xs font-light uppercase tracking-widest text-[#BBCCD7]/75 sm:text-sm">
                Product and Strategy · Consulting · Analytics · Entrepreneurship
              </p>
            </FadeIn>

            <FadeIn delay={0.38} y={20}>
              <p className="max-w-2xl text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-base md:text-lg">
                {PROFILE.heroIntro}
              </p>
            </FadeIn>

            <FadeIn delay={0.46} y={20} className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="contact-pill-btn inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02] sm:px-9 sm:text-sm"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#experience')}
                className="cursor-pointer whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-7 sm:text-sm"
              >
                View Experience
              </button>

              <button
                type="button"
                onClick={handleResumeAction}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/30 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/90 transition-colors duration-200 hover:border-[#D7E2EA] hover:text-white sm:text-sm"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{resumePdf ? 'Download Resume' : 'Add / Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="cursor-pointer whitespace-nowrap px-3 py-3 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-sm"
              >
                Connect With Me
              </button>
            </FadeIn>
          </div>

          {/* Right Magnetic Real-Portrait Frame */}
          <FadeIn delay={0.5} y={28} className="flex justify-center lg:justify-end">
            <Magnet
              padding={120}
              strength={4}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="w-full max-w-[340px] sm:max-w-[380px]"
            >
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[40px] border-2 border-[#D7E2EA]/30 bg-[#121419]">
                {portrait ? (
                  <img
                    src={portrait.url}
                    alt="Rachit Kumar Padhan professional portrait"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#1A1D24] via-[#111318] to-[#0C0C0C] p-7">
                    <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/60">
                      <span>IIT (ISM) Dhanbad</span>
                      <span>2024–2028</span>
                    </div>

                    <div className="my-auto text-center">
                      <span className="hero-heading block text-7xl font-black uppercase tracking-tight sm:text-8xl">
                        {PROFILE.monogram}
                      </span>
                      <p className="mt-3 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/65">
                        Professional Portrait Slot
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenAssetManager('personal')}
                        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload Your Photo</span>
                      </button>
                    </div>

                    <div className="border-t border-[#D7E2EA]/12 pt-4 text-[11px] font-light uppercase tracking-wider text-[#D7E2EA]/55">
                      {PROFILE.coreIdentity}
                    </div>
                  </div>
                )}

                {portrait ? (
                  <button
                    type="button"
                    onClick={() => onOpenAssetManager('personal')}
                    className="absolute bottom-4 right-4 cursor-pointer rounded-full border border-[#D7E2EA]/40 bg-[#0C0C0C]/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA] opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus:opacity-100"
                  >
                    Replace Photo
                  </button>
                ) : null}
              </div>
            </Magnet>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
