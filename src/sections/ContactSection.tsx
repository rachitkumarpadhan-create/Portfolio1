import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Mail,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { PROFILE } from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';
import type { PortfolioLinks } from '../store/assetVault';

interface ContactSectionProps {
  links: PortfolioLinks;
  resumePdf: ResolvedMediaItem | null;
  onOpenContactModal: () => void;
  onOpenAssetManager: (focusTab?: string) => void;
}

function LinkedInLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function ContactSection({
  links,
  resumePdf,
  onOpenContactModal,
  onOpenAssetManager,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onOpenContactModal();
    }
  };

  const handleResumeClick = () => {
    if (resumePdf) {
      const a = document.createElement('a');
      a.href = resumePdf.url;
      a.download = resumePdf.name || 'Rachit_Kumar_Padhan_Resume.pdf';
      a.click();
    } else {
      onOpenAssetManager('personal');
    }
  };

  const githubUrl = links.githubUrl || PROFILE.defaultGithubUrl;

  return (
    <section
      id="contact"
      className="relative w-full border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-6 pb-12 pt-24 sm:px-8 md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={36} className="text-center">
          <h2
            className="hero-heading section-heading-font font-bold"
            style={{ fontSize: 'clamp(2.5rem, 8.2vw, 106px)' }}
          >
            {PROFILE.contactHeading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base md:text-lg">
            {PROFILE.contactDescription}
          </p>
        </FadeIn>

        {/* Primary Action Row */}
        <FadeIn delay={0.12} y={24} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenContactModal}
            className="contact-pill-btn inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02] sm:px-10 sm:text-sm"
          >
            <Mail className="h-4 w-4" />
            <span>Send a Message</span>
          </button>

          {links.linkedinUrl ? (
            <a
              href={links.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:text-sm"
            >
              <LinkedInLogo className="h-4 w-4 text-[#0A66C2]" />
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAssetManager('personal')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:text-sm"
            >
              <LinkedInLogo className="h-4 w-4 text-[#0A66C2]" />
              <span>Connect on LinkedIn (Add URL)</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResumeClick}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/90 transition-colors hover:border-[#D7E2EA] hover:text-white sm:text-sm"
          >
            <FileDown className="h-4 w-4" />
            <span>Download Resume</span>
          </button>
        </FadeIn>

        {/* Direct Links Strip */}
        <FadeIn
          delay={0.2}
          y={20}
          className="mt-14 grid grid-cols-1 gap-6 rounded-[32px] border border-[#D7E2EA]/15 bg-[#101217] p-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Mail */}
          <div className="flex flex-col justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/75">
              <Mail className="h-4 w-4 text-[#EA4335]" />
              <span>Mail</span>
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="truncate text-sm font-medium text-[#D7E2EA] hover:underline"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-light uppercase tracking-wider text-[#BBCCD7] hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>

          {/* GitHub */}
          <div className="flex flex-col justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/75">
              <GitHubLogo className="h-4 w-4 text-white" />
              <span>GitHub</span>
            </span>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D7E2EA] hover:underline"
            >
              <span>GitHub Account</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
            <span className="text-xs font-light text-[#D7E2EA]/55">Code &amp; Repositories</span>
          </div>

          {/* LinkedIn */}
          <div className="flex flex-col justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/75">
              <LinkedInLogo className="h-4 w-4 text-[#0A66C2]" />
              <span>LinkedIn</span>
            </span>
            {links.linkedinUrl ? (
              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 truncate text-sm font-medium text-[#D7E2EA] hover:underline"
              >
                <span className="truncate">View Profile</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAssetManager('personal')}
                className="w-fit cursor-pointer text-left text-sm font-medium text-[#BBCCD7] hover:underline"
              >
                Add LinkedIn URL
              </button>
            )}
            <span className="text-xs font-light text-[#D7E2EA]/55">Professional Networking</span>
          </div>

          {/* Download Resume */}
          <div className="flex flex-col justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/75">
              <FileDown className="h-4 w-4 text-[#BBCCD7]" />
              <span>Resume</span>
            </span>
            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-[#D7E2EA] hover:underline"
            >
              <span>Download Resume</span>
            </button>
            <span className="text-xs font-light text-[#D7E2EA]/55">
              {resumePdf ? resumePdf.name : 'Upload PDF to enable download'}
            </span>
          </div>
        </FadeIn>

        {/* Quiet Editorial Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#D7E2EA]/12 pt-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#D7E2EA]">
              {PROFILE.fullName}
            </p>
            <p className="mt-0.5 text-xs font-light text-[#D7E2EA]/55">
              {PROFILE.coreIdentity}
            </p>
          </div>
          <p className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/45">
            IIT (ISM) Dhanbad · {PROFILE.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
