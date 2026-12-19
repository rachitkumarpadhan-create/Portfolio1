import type { AssetGalleryKey } from '../data/rachitData';

export interface StoredMediaFile {
  id: string;
  slot: string;
  name: string;
  caption: string;
  mimeType: string;
  blob: Blob;
  createdAt: number;
}

export interface PortfolioLinks {
  linkedinUrl: string;
  githubUrl: string;
  certCompletionDate: string;
  certVerificationUrl: string;
}

const DB_NAME = 'rachit-portfolio-asset-vault';
const DB_VERSION = 1;
const STORE_FILES = 'files';
const STORE_META = 'meta';

export const DEFAULT_LINKS: PortfolioLinks = {
  linkedinUrl: '',
  githubUrl: 'https://github.com/rachitkumarpadhan-create/Team-AURELIS',
  certCompletionDate: '',
  certVerificationUrl: '',
};

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadVaultState(): Promise<{
  links: PortfolioLinks;
  files: StoredMediaFile[];
}> {
  try {
    const db = await openVaultDb();
    const tx = db.transaction([STORE_META, STORE_FILES], 'readonly');

    const linksPromise = new Promise<PortfolioLinks>((resolve) => {
      const req = tx.objectStore(STORE_META).get('links');
      req.onsuccess = () => {
        const val = req.result?.value as Partial<PortfolioLinks> | undefined;
        resolve({ ...DEFAULT_LINKS, ...(val ?? {}) });
      };
      req.onerror = () => resolve({ ...DEFAULT_LINKS });
    });

    const filesPromise = new Promise<StoredMediaFile[]>((resolve) => {
      const req = tx.objectStore(STORE_FILES).getAll();
      req.onsuccess = () => resolve((req.result as StoredMediaFile[]) ?? []);
      req.onerror = () => resolve([]);
    });

    const [links, files] = await Promise.all([linksPromise, filesPromise]);
    db.close();
    return { links, files };
  } catch {
    return { links: { ...DEFAULT_LINKS }, files: [] };
  }
}

export async function saveVaultLinks(links: PortfolioLinks): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_META, 'readwrite');
    tx.objectStore(STORE_META).put({ key: 'links', value: links });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function putVaultFile(file: StoredMediaFile): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).put(file);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function deleteVaultFile(id: string): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function clearVault(): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_FILES, STORE_META], 'readwrite');
    tx.objectStore(STORE_FILES).clear();
    tx.objectStore(STORE_META).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export type SingleAssetSlot = 'portrait' | 'resumePdf' | 'certFile';
export type AnyAssetSlot = SingleAssetSlot | AssetGalleryKey;
