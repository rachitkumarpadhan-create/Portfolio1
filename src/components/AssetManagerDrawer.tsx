import { useEffect, useState } from 'react';
import {
  Check,
  FileText,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ASSET_GALLERY_META,
  type AssetGalleryKey,
} from '../data/rachitData';
import type { PortfolioAssetsState } from '../hooks/usePortfolioAssets';

interface AssetManagerDrawerProps {
  isOpen: boolean;
  initialFocus: string | null;
  assets: PortfolioAssetsState;
  onClose: () => void;
}

export function AssetManagerDrawer({
  isOpen,
  initialFocus,
  assets,
  onClose,
}: AssetManagerDrawerProps) {
  const [activeTab, setActiveTab] = useState<'personal' | 'projects'>('personal');
  const [selectedGallery, setSelectedGallery] = useState<AssetGalleryKey>('petnest');
  const [captionInput, setCaptionInput] = useState('');

  // Editable link fields
  const [linkedinUrl, setLinkedinUrl] = useState(assets.links.linkedinUrl);
  const [githubUrl, setGithubUrl] = useState(assets.links.githubUrl);
  const [certDate, setCertDate] = useState(assets.links.certCompletionDate);
  const [certUrl, setCertUrl] = useState(assets.links.certVerificationUrl);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setLinkedinUrl(assets.links.linkedinUrl);
    setGithubUrl(assets.links.githubUrl);
    setCertDate(assets.links.certCompletionDate);
    setCertUrl(assets.links.certVerificationUrl);
    setConfirmReset(false);

    if (initialFocus && initialFocus !== 'personal') {
      const validKeys = ASSET_GALLERY_META.map((m) => m.key);
      if (validKeys.includes(initialFocus as AssetGalleryKey)) {
        setActiveTab('projects');
        setSelectedGallery(initialFocus as AssetGalleryKey);
      } else {
        setActiveTab('personal');
      }
    } else {
      setActiveTab('personal');
    }
  }, [isOpen, initialFocus, assets.links]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveLinks = async () => {
    await assets.updateLinks({
      linkedinUrl: linkedinUrl.trim(),
      githubUrl: githubUrl.trim(),
      certCompletionDate: certDate.trim(),
      certVerificationUrl: certUrl.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const currentMeta =
    ASSET_GALLERY_META.find((m) => m.key === selectedGallery) ?? ASSET_GALLERY_META[0];
  const currentItems = assets.galleries[selectedGallery] ?? [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Editable Portfolio Asset Manager"
      className="fixed inset-0 z-50 flex justify-end bg-black/78"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col border-l border-[#D7E2EA]/20 bg-[#0E0F13] text-[#D7E2EA] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D7E2EA]/12 p-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70">
              Local Asset Vault (Saved in Browser)
            </p>
            <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-[#D7E2EA]">
              Manage Real Portfolio Assets
            </h3>
            <p className="mt-1 text-xs font-light text-[#D7E2EA]/65">
              Upload your actual portrait, Resume PDF, LinkedIn URL, and verified project screenshots — stored locally with zero fabricated imagery.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close asset manager"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex gap-2 border-b border-[#D7E2EA]/12 px-6 py-3">
          <button
            type="button"
            onClick={() => setActiveTab('personal')}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
              activeTab === 'personal'
                ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
            }`}
          >
            Personal, Resume &amp; Links
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
              activeTab === 'projects'
                ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
            }`}
          >
            Projects &amp; Certificates
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {activeTab === 'personal' ? (
            <>
              {/* Portrait Upload */}
              <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#12141A] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                      Professional Portrait
                    </h4>
                    <p className="mt-1 text-xs font-light text-[#D7E2EA]/60">
                      JPG, PNG, or WebP displayed in the magnetic Hero portrait frame.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{assets.portrait ? 'Replace' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) assets.uploadSingle('portrait', file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {assets.portrait ? (
                  <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] p-3">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <img
                        src={assets.portrait.url}
                        alt="Uploaded portrait preview"
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <span className="truncate text-xs text-[#D7E2EA]">{assets.portrait.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => assets.removeItem(assets.portrait!.id)}
                      className="cursor-pointer p-2 text-[#D7E2EA]/60 hover:text-rose-400"
                      aria-label="Remove portrait"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Resume PDF Upload */}
              <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#12141A] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                      Latest Resume PDF
                    </h4>
                    <p className="mt-1 text-xs font-light text-[#D7E2EA]/60">
                      Powers the &ldquo;Download Resume&rdquo; and &ldquo;View My Resume&rdquo; buttons across the portfolio.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{assets.resumePdf ? 'Replace PDF' : 'Upload PDF'}</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) assets.uploadSingle('resumePdf', file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {assets.resumePdf ? (
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] p-3">
                    <a
                      href={assets.resumePdf.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 truncate text-xs font-medium text-[#BBCCD7] hover:underline"
                    >
                      <FileText className="h-4 w-4 shrink-0" />
                      <span className="truncate">{assets.resumePdf.name}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => assets.removeItem(assets.resumePdf!.id)}
                      className="cursor-pointer p-1.5 text-[#D7E2EA]/60 hover:text-rose-400"
                      aria-label="Remove resume PDF"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Links & Certificate Details */}
              <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#12141A] p-5 space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                  Profile URLs &amp; Certification Verification
                </h4>

                <div>
                  <label
                    htmlFor="asset-linkedin"
                    className="block text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/65"
                  >
                    LinkedIn Profile URL
                  </label>
                  <input
                    id="asset-linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://www.linkedin.com/in/your-handle"
                    className="mt-1.5 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="asset-github"
                    className="block text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/65"
                  >
                    GitHub Profile / Repository URL
                  </label>
                  <input
                    id="asset-github"
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/rachitkumarpadhan-create/Team-AURELIS"
                    className="mt-1.5 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="asset-cert-date"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/65"
                    >
                      Stanford / DeepLearning.AI Date
                    </label>
                    <input
                      id="asset-cert-date"
                      type="text"
                      value={certDate}
                      onChange={(e) => setCertDate(e.target.value)}
                      placeholder="e.g. January 2026"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="asset-cert-url"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/65"
                    >
                      Certificate Verification URL
                    </label>
                    <input
                      id="asset-cert-url"
                      type="url"
                      value={certUrl}
                      onChange={(e) => setCertUrl(e.target.value)}
                      placeholder="https://coursera.org/verify/..."
                      className="mt-1.5 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D7E2EA]/10 pt-4">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] hover:underline">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {assets.certFile
                        ? `Replace Certificate (${assets.certFile.name})`
                        : 'Attach Certificate File (PDF / Image)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) assets.uploadSingle('certFile', file);
                        e.target.value = '';
                      }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleSaveLinks}
                    className="contact-pill-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
                  >
                    {savedNotice ? <Check className="h-3.5 w-3.5" /> : null}
                    <span>{savedNotice ? 'Saved' : 'Save Details'}</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Project / Evidence Slot Picker */}
              <div className="flex flex-wrap gap-2">
                {ASSET_GALLERY_META.map((meta) => {
                  const active = meta.key === selectedGallery;
                  const count = assets.galleries[meta.key]?.length ?? 0;
                  return (
                    <button
                      key={meta.key}
                      type="button"
                      onClick={() => setSelectedGallery(meta.key)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#D7E2EA] bg-[#D7E2EA] text-[#0C0C0C]'
                          : 'border-[#D7E2EA]/20 bg-[#12141A] text-[#D7E2EA]/75 hover:border-[#D7E2EA]/45'
                      }`}
                    >
                      {meta.title} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Active Gallery Uploader */}
              <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#12141A] p-5">
                <h4 className="text-sm font-bold uppercase tracking-wide text-[#D7E2EA]">
                  {currentMeta.title}
                </h4>
                <p className="mt-1 text-xs font-light text-[#D7E2EA]/65">{currentMeta.helper}</p>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={captionInput}
                    onChange={(e) => setCaptionInput(e.target.value)}
                    placeholder="Optional caption (e.g. Power BI KPI Dashboard)"
                    className="flex-1 rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
                  />

                  <label className="contact-pill-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload File</span>
                    <input
                      type="file"
                      accept="image/*,application/pdf,.pdf"
                      className="sr-only"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          await assets.addGalleryItem(selectedGallery, file, captionInput);
                          setCaptionInput('');
                        }
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {/* Uploaded Items */}
                <div className="mt-5 space-y-2.5">
                  {currentItems.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#D7E2EA]/15 p-5 text-center text-xs font-light text-[#D7E2EA]/50">
                      No real screenshots or documents uploaded for {currentMeta.title} yet.
                    </p>
                  ) : (
                    currentItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] p-3"
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          {item.isPdf ? (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#181B24] text-[#BBCCD7]">
                              <FileText className="h-5 w-5" />
                            </div>
                          ) : (
                            <img
                              src={item.url}
                              alt={item.caption}
                              className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                          )}
                          <div className="overflow-hidden">
                            <p className="truncate text-xs font-medium text-[#D7E2EA]">
                              {item.caption}
                            </p>
                            <p className="truncate text-[11px] font-light text-[#D7E2EA]/50">
                              {item.name}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => assets.removeItem(item.id)}
                          aria-label={`Remove ${item.caption}`}
                          className="cursor-pointer p-2 text-[#D7E2EA]/55 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-4 border-t border-[#D7E2EA]/12 p-5">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-300">Clear all local uploads?</span>
              <button
                type="button"
                onClick={async () => {
                  await assets.resetVault();
                  setConfirmReset(false);
                }}
                className="cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-white"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-lg border border-[#D7E2EA]/20 px-3 py-1.5 text-xs text-[#D7E2EA]/80"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="cursor-pointer text-xs font-light uppercase tracking-wider text-[#D7E2EA]/55 hover:text-rose-300"
            >
              Reset Local Vault
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#D7E2EA] px-6 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
