import type { AssetGalleryKey } from './rachitData';

export interface StaticMediaItem {
  id: string;
  name: string;
  caption: string;
  url: string;
  isPdf: boolean;
}

export interface SiteLinks {
  linkedinUrl: string;
  githubUrl: string;
}

/**
 * Direct static links compiled into the hosted site.
 * Update linkedinUrl here whenever you want visitors to click through directly.
 */
export const SITE_LINKS: SiteLinks = {
  linkedinUrl: 'https://www.linkedin.com/in/rachit-kumar-padhan-7a573631a/',
  githubUrl: 'https://github.com/rachitkumarpadhan-create',
};

/**
 * Drop your real files directly into src/assets/ and rebuild/redeploy:
 * - Portrait photo:   src/assets/profile/portrait.(jpg|jpeg|png|webp|avif)
 * - Resume PDF:       src/assets/resume/resume.pdf
 * - Project media:    src/assets/projects/<petnest|aurelis|mining360|medhavi|wheelpro>/*.(png|jpg|jpeg|webp|pdf)
 * - Leadership media: src/assets/leadership/*.(png|jpg|jpeg|webp|pdf)
 *
 * Vite bundles these files straight into your hosted website with zero uploads or external storage needed.
 */
function formatCaption(filePath: string): string {
  const filename = filePath.split('/').pop() ?? filePath;
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function toMediaItems(
  modules: Record<string, string>,
  prefix: string,
): StaticMediaItem[] {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url], idx) => {
      const name = path.split('/').pop() ?? `${prefix}-${idx + 1}`;
      return {
        id: `${prefix}-${idx}`,
        name,
        caption: formatCaption(path),
        url,
        isPdf: name.toLowerCase().endsWith('.pdf'),
      };
    });
}

const profileModules = import.meta.glob<string>(
  '../assets/profile/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' },
);

const resumeModules = import.meta.glob<string>(
  '../assets/resume/*.{pdf,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const petnestModules = import.meta.glob<string>(
  '../assets/projects/petnest/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const aurelisModules = import.meta.glob<string>(
  '../assets/projects/aurelis/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const mining360Modules = import.meta.glob<string>(
  '../assets/projects/mining360/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const medhaviModules = import.meta.glob<string>(
  '../assets/projects/medhavi/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const wheelproModules = import.meta.glob<string>(
  '../assets/projects/wheelpro/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const leadershipModules = import.meta.glob<string>(
  '../assets/leadership/*.{png,jpg,jpeg,webp,avif,pdf,PNG,JPG,JPEG,WEBP,AVIF,PDF}',
  { eager: true, query: '?url', import: 'default' },
);

const portraitItems = toMediaItems(profileModules, 'portrait');
const resumeItems = toMediaItems(resumeModules, 'resume');

const DEFAULT_PORTRAIT: StaticMediaItem = {
  id: 'portrait-primary',
  name: 'Rachit_Kumar_Padhan_Portrait.jpeg',
  caption: 'Rachit Kumar Padhan',
  url: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_7.33.12_PM_8dc79bb2.jpeg',
  isPdf: false,
};

const DEFAULT_RESUME: StaticMediaItem = {
  id: 'resume-primary',
  name: 'Rachit_Kumar_Padhan_Resume.pdf',
  caption: 'Rachit Kumar Padhan — Resume',
  url: '/assets/aistudio/Rachit_Kumar_Padhan_Resume_2a86df80.pdf',
  isPdf: true,
};

export const SITE_ASSETS: {
  links: SiteLinks;
  portrait: StaticMediaItem | null;
  resumePdf: StaticMediaItem | null;
  galleries: Record<AssetGalleryKey, StaticMediaItem[]>;
} = {
  links: SITE_LINKS,
  portrait: portraitItems[0] ?? DEFAULT_PORTRAIT,
  resumePdf: resumeItems[0] ?? DEFAULT_RESUME,
  galleries: {
    petnest: toMediaItems(petnestModules, 'petnest'),
    aurelis: toMediaItems(aurelisModules, 'aurelis'),
    mining360: toMediaItems(mining360Modules, 'mining360'),
    medhavi: toMediaItems(medhaviModules, 'medhavi'),
    wheelpro: toMediaItems(wheelproModules, 'wheelpro'),
    education: toMediaItems(leadershipModules, 'leadership'),
  },
};
