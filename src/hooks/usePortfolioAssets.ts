import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AssetGalleryKey } from '../data/rachitData';
import {
  clearVault,
  DEFAULT_LINKS,
  deleteVaultFile,
  loadVaultState,
  putVaultFile,
  saveVaultLinks,
  type PortfolioLinks,
  type SingleAssetSlot,
  type StoredMediaFile,
} from '../store/assetVault';

export interface ResolvedMediaItem {
  id: string;
  slot: string;
  name: string;
  caption: string;
  mimeType: string;
  url: string;
  isPdf: boolean;
}

export interface PortfolioAssetsState {
  ready: boolean;
  links: PortfolioLinks;
  portrait: ResolvedMediaItem | null;
  resumePdf: ResolvedMediaItem | null;
  certFile: ResolvedMediaItem | null;
  galleries: Record<AssetGalleryKey, ResolvedMediaItem[]>;
  updateLinks: (patch: Partial<PortfolioLinks>) => Promise<void>;
  uploadSingle: (slot: SingleAssetSlot, file: File) => Promise<void>;
  addGalleryItem: (slot: AssetGalleryKey, file: File, caption?: string) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  resetVault: () => Promise<void>;
}

const EMPTY_GALLERIES: Record<AssetGalleryKey, ResolvedMediaItem[]> = {
  petnest: [],
  mining360: [],
  aurelis: [],
  medhavi: [],
  wheelpro: [],
  education: [],
};

export function usePortfolioAssets(): PortfolioAssetsState {
  const [ready, setReady] = useState(false);
  const [links, setLinks] = useState<PortfolioLinks>(DEFAULT_LINKS);
  const [rawFiles, setRawFiles] = useState<StoredMediaFile[]>([]);
  const urlCacheRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    let active = true;
    loadVaultState().then((data) => {
      if (!active) return;
      setLinks(data.links);
      setRawFiles(data.files);
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Revoke all object URLs on unmount
  useEffect(() => {
    const cache = urlCacheRef.current;
    return () => {
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  const resolvedFiles = useMemo(() => {
    const cache = urlCacheRef.current;
    const activeIds = new Set(rawFiles.map((f) => f.id));

    // Revoke stale URLs
    cache.forEach((url, id) => {
      if (!activeIds.has(id)) {
        URL.revokeObjectURL(url);
        cache.delete(id);
      }
    });

    return rawFiles
      .slice()
      .sort((a, b) => a.createdAt - b.createdAt)
      .map<ResolvedMediaItem>((item) => {
        let url = cache.get(item.id);
        if (!url) {
          url = URL.createObjectURL(item.blob);
          cache.set(item.id, url);
        }
        return {
          id: item.id,
          slot: item.slot,
          name: item.name,
          caption: item.caption || item.name,
          mimeType: item.mimeType,
          url,
          isPdf: item.mimeType === 'application/pdf' || item.name.toLowerCase().endsWith('.pdf'),
        };
      });
  }, [rawFiles]);

  const portrait = useMemo(
    () => resolvedFiles.find((f) => f.slot === 'portrait') ?? null,
    [resolvedFiles],
  );
  const resumePdf = useMemo(
    () => resolvedFiles.find((f) => f.slot === 'resumePdf') ?? null,
    [resolvedFiles],
  );
  const certFile = useMemo(
    () => resolvedFiles.find((f) => f.slot === 'certFile') ?? null,
    [resolvedFiles],
  );

  const galleries = useMemo(() => {
    const grouped: Record<AssetGalleryKey, ResolvedMediaItem[]> = {
      petnest: [],
      mining360: [],
      aurelis: [],
      medhavi: [],
      wheelpro: [],
      education: [],
    };
    for (const item of resolvedFiles) {
      if (item.slot in grouped) {
        grouped[item.slot as AssetGalleryKey].push(item);
      }
    }
    return grouped;
  }, [resolvedFiles]);

  const updateLinks = useCallback(
    async (patch: Partial<PortfolioLinks>) => {
      const next = { ...links, ...patch };
      setLinks(next);
      await saveVaultLinks(next);
    },
    [links],
  );

  const uploadSingle = useCallback(async (slot: SingleAssetSlot, file: File) => {
    const record: StoredMediaFile = {
      id: `single-${slot}`,
      slot,
      name: file.name,
      caption: file.name,
      mimeType: file.type || 'application/octet-stream',
      blob: file,
      createdAt: Date.now(),
    };
    // Force fresh URL on replace
    const existingUrl = urlCacheRef.current.get(record.id);
    if (existingUrl) {
      URL.revokeObjectURL(existingUrl);
      urlCacheRef.current.delete(record.id);
    }
    await putVaultFile(record);
    setRawFiles((prev) => [...prev.filter((f) => f.id !== record.id), record]);
  }, []);

  const addGalleryItem = useCallback(
    async (slot: AssetGalleryKey, file: File, caption?: string) => {
      const record: StoredMediaFile = {
        id: `${slot}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slot,
        name: file.name,
        caption: caption?.trim() || file.name.replace(/\.[^/.]+$/, ''),
        mimeType: file.type || 'image/png',
        blob: file,
        createdAt: Date.now(),
      };
      await putVaultFile(record);
      setRawFiles((prev) => [...prev, record]);
    },
    [],
  );

  const removeItem = useCallback(async (id: string) => {
    await deleteVaultFile(id);
    setRawFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const resetVault = useCallback(async () => {
    await clearVault();
    setLinks({ ...DEFAULT_LINKS });
    setRawFiles([]);
  }, []);

  return {
    ready,
    links,
    portrait,
    resumePdf,
    certFile,
    galleries: ready ? galleries : EMPTY_GALLERIES,
    updateLinks,
    uploadSingle,
    addGalleryItem,
    removeItem,
    resetVault,
  };
}
