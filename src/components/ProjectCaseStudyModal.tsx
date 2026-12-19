import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  ExternalLink,
  FileText,
  Images,
  Upload,
  X,
} from 'lucide-react';
import { Studio3DViewport } from './Studio3DViewport';
import {
  STUDIO_FINISHES,
  STUDIO_MODELS,
  type StudioCameraId,
  type StudioFinishId,
} from '../data/portfolioData';
import type { AssetGalleryKey, ProjectCaseStudy } from '../data/rachitData';
import type { ResolvedMediaItem } from '../hooks/usePortfolioAssets';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  media: ResolvedMediaItem[];
  onClose: () => void;
  onOpenAssetSlot: (slot: AssetGalleryKey) => void;
  onDiscussProject: (project: ProjectCaseStudy) => void;
}

export function ProjectCaseStudyModal({
  project,
  media,
  onClose,
  onOpenAssetSlot,
  onDiscussProject,
}: ProjectCaseStudyModalProps) {
  const [tab, setTab] = useState<'evidence' | '3d'>('evidence');
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);
  const [finishId, setFinishId] = useState<StudioFinishId>('titanium');
  const [exploded, setExploded] = useState(0);
  const [cameraId, setCameraId] = useState<StudioCameraId>('hero');
  const [cameraNonce, setCameraNonce] = useState(0);

  useEffect(() => {
    if (!project) return;
    setSelectedMediaIdx(0);
    setExploded(0);
    setCameraId('hero');
    setCameraNonce((n) => n + 1);
    const hasUploadedImages = media.some((m) => !m.isPdf);
    setTab(hasUploadedImages || !project.modelId ? 'evidence' : '3d');
    if (project.modelId) {
      const spec = STUDIO_MODELS.find((m) => m.id === project.modelId);
      setFinishId(spec?.defaultFinish ?? 'titanium');
    }
  }, [project, media]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  const activeMedia = media[selectedMediaIdx] ?? null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[32px] border border-[#D7E2EA]/25 bg-[#0E0F13] text-[#D7E2EA] shadow-2xl lg:grid lg:grid-cols-[1.1fr_1fr]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/95 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Stage: Real Uploaded Media OR Conceptual 3D Viewer */}
        <div className="relative flex min-h-[340px] flex-col bg-[#0C0C0C] sm:min-h-[420px] lg:min-h-[620px]">
          <div className="absolute left-4 top-4 z-20 flex items-center gap-1 rounded-xl border border-[#D7E2EA]/18 bg-[#101116]/95 p-1">
            <button
              type="button"
              onClick={() => setTab('evidence')}
              className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                tab === 'evidence'
                  ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                  : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
              }`}
            >
              <Images className="h-3.5 w-3.5" />
              <span>Artifacts ({media.length})</span>
            </button>

            {project.modelId ? (
              <button
                type="button"
                onClick={() => setTab('3d')}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                  tab === '3d'
                    ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                    : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D Concept</span>
              </button>
            ) : null}
          </div>

          {tab === '3d' && project.modelId ? (
            <>
              <div className="h-full w-full flex-1">
                <Studio3DViewport
                  modelId={project.modelId}
                  finishId={finishId}
                  lightingId="studio"
                  cameraId={cameraId}
                  cameraNonce={cameraNonce}
                  exploded={exploded}
                  autoRotate
                />
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D7E2EA]/18 bg-[#101116]/95 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/60">
                    Explode
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={exploded}
                    onChange={(e) => setExploded(parseFloat(e.target.value))}
                    className="studio-range w-24 cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  {STUDIO_FINISHES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFinishId(f.id)}
                      title={f.label}
                      aria-label={`Apply ${f.label} finish`}
                      className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-transform ${
                        finishId === f.id ? 'scale-110 border-white' : 'border-white/20'
                      }`}
                      style={{ backgroundColor: f.swatch }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCameraId('hero');
                    setCameraNonce((n) => n + 1);
                  }}
                  className="cursor-pointer whitespace-nowrap text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/75 hover:text-[#D7E2EA]"
                >
                  Reset View
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-1 flex-col justify-between p-5 pt-16">
              {activeMedia ? (
                <>
                  <div className="flex flex-1 items-center justify-center overflow-hidden rounded-2xl border border-[#D7E2EA]/12 bg-[#121419]">
                    {activeMedia.isPdf ? (
                      <div className="flex flex-col items-center gap-4 p-8 text-center">
                        <FileText className="h-12 w-12 text-[#BBCCD7]" />
                        <p className="text-sm font-medium text-[#D7E2EA]">{activeMedia.caption}</p>
                        <a
                          href={activeMedia.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-[#D7E2EA] px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                        >
                          Open Document
                        </a>
                      </div>
                    ) : (
                      <img
                        src={activeMedia.url}
                        alt={activeMedia.caption}
                        className="max-h-[420px] w-full object-contain"
                      />
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-light text-[#D7E2EA]/75">{activeMedia.caption}</p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAssetSlot(project.assetSlot);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] hover:underline"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Manage Files</span>
                    </button>
                  </div>

                  {media.length > 1 ? (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {media.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedMediaIdx(idx)}
                          className={`h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 ${
                            idx === selectedMediaIdx
                              ? 'border-[#D7E2EA]'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          {item.isPdf ? (
                            <div className="flex h-full w-full items-center justify-center bg-[#151820] text-[10px] uppercase tracking-wider text-[#BBCCD7]">
                              PDF
                            </div>
                          ) : (
                            <img
                              src={item.url}
                              alt={item.caption}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D7E2EA]/20 bg-[#111318] p-8 text-center">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                    Authentic Media Slot — {project.title}
                  </p>
                  <p className="mt-2 max-w-sm text-sm font-light leading-relaxed text-[#D7E2EA]/65">
                    No fabricated screenshots are shown. Upload your actual project materials to display them here:
                  </p>
                  <ul className="mt-4 space-y-1 text-xs font-light text-[#D7E2EA]/60">
                    {project.assetChecklist.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAssetSlot(project.assetSlot);
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/40 px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Project Media</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Full Case Study Narrative */}
        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:max-h-[92vh]">
          <div>
            <div className="pr-10 text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/75">
              Project {project.number} · {project.category}
            </div>

            <h3 className="hero-heading mt-2 text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#D7E2EA]/85 sm:text-base">
              {project.subtitle}
            </p>

            <div className="mt-6 space-y-5 border-t border-[#D7E2EA]/12 pt-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  {project.problemHeading}
                </h4>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-[#D7E2EA]/80">
                  {project.problemBody}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  {project.conceptHeading}
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm font-light text-[#D7E2EA]/80">
                  {project.conceptBullets.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-[#646973]">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  {project.contributionHeading}
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm font-light text-[#D7E2EA]/80">
                  {project.contributionBullets.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-[#646973]">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  Key Takeaway
                </h4>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#D7E2EA]">
                  {project.demonstrates[0]}
                </p>
              </div>

              {project.teamMembers ? (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                    Team AURELIS
                  </h4>
                  <p className="mt-1 text-sm font-light text-[#D7E2EA]/80">
                    {project.teamMembers.join(' · ')}
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D7E2EA]/12 pt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] hover:underline"
              >
                <span>View Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs font-light uppercase tracking-wider text-[#D7E2EA]/50">
                {project.modelLabel || 'Case Study Overview'}
              </span>
            )}

            <button
              type="button"
              onClick={() => onDiscussProject(project)}
              className="contact-pill-btn inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-7 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Discuss This Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
