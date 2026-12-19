export type StudioModelId = 'nextlevel-core' | 'aura-monolith' | 'solaris-orrery';
export type StudioFinishId = 'titanium' | 'anodized-violet' | 'warm-brass' | 'obsidian';
export type StudioLightingId = 'studio' | 'warm-key' | 'cool-rim';
export type StudioCameraId = 'hero' | 'detail' | 'top' | 'low';

export interface StudioModelSpec {
  id: StudioModelId;
  code: string;
  name: string;
  subtitle: string;
  partsCount: number;
  defaultFinish: StudioFinishId;
}

export const STUDIO_MODELS: StudioModelSpec[] = [
  {
    id: 'nextlevel-core',
    code: '01',
    name: 'PetNest Product Ecosystem Core',
    subtitle: 'Modular product architecture balancing commerce, vet care, and AI workflows',
    partsCount: 10,
    defaultFinish: 'titanium',
  },
  {
    id: 'aura-monolith',
    code: '02',
    name: 'Mining Operations Strata Core',
    subtitle: 'Layered operational telemetry and business intelligence strata model',
    partsCount: 9,
    defaultFinish: 'obsidian',
  },
  {
    id: 'solaris-orrery',
    code: '03',
    name: 'AURELIS Energy Transition Orrery',
    subtitle: 'Interconnected global energy transition systems and orbital balance',
    partsCount: 11,
    defaultFinish: 'warm-brass',
  },
];

export const STUDIO_FINISHES: {
  id: StudioFinishId;
  label: string;
  swatch: string;
  primaryColor: number;
  secondaryColor: number;
  accentColor: number;
  metalness: number;
  roughness: number;
  clearcoat: number;
}[] = [
  {
    id: 'titanium',
    label: 'Titanium',
    swatch: '#9BA8B5',
    primaryColor: 0x9aa7b4,
    secondaryColor: 0x262b33,
    accentColor: 0xd7e2ea,
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.35,
  },
  {
    id: 'anodized-violet',
    label: 'Anodized',
    swatch: '#8B42B8',
    primaryColor: 0x6f2ca3,
    secondaryColor: 0x1d1a24,
    accentColor: 0xd96b27,
    metalness: 0.88,
    roughness: 0.26,
    clearcoat: 0.65,
  },
  {
    id: 'warm-brass',
    label: 'Brass',
    swatch: '#C59A5B',
    primaryColor: 0xc29553,
    secondaryColor: 0x24201c,
    accentColor: 0xf0d6a8,
    metalness: 0.94,
    roughness: 0.2,
    clearcoat: 0.4,
  },
  {
    id: 'obsidian',
    label: 'Obsidian',
    swatch: '#2A2D34',
    primaryColor: 0x262930,
    secondaryColor: 0x525a66,
    accentColor: 0xbbccd7,
    metalness: 0.65,
    roughness: 0.38,
    clearcoat: 0.85,
  },
];

export const STUDIO_LIGHTING: {
  id: StudioLightingId;
  label: string;
  keyColor: number;
  keyIntensity: number;
  rimColor: number;
  rimIntensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  exposure: number;
}[] = [
  {
    id: 'studio',
    label: 'Studio',
    keyColor: 0xfff0dd,
    keyIntensity: 2.6,
    rimColor: 0xa4c8ff,
    rimIntensity: 1.8,
    hemiSky: 0x8ea8c7,
    hemiGround: 0x1a171c,
    hemiIntensity: 0.85,
    exposure: 1.12,
  },
  {
    id: 'warm-key',
    label: 'Warm Key',
    keyColor: 0xffb876,
    keyIntensity: 3.1,
    rimColor: 0xc880ff,
    rimIntensity: 1.5,
    hemiSky: 0x6e7e99,
    hemiGround: 0x261712,
    hemiIntensity: 0.72,
    exposure: 1.16,
  },
  {
    id: 'cool-rim',
    label: 'Cool Rim',
    keyColor: 0xd9ecff,
    keyIntensity: 2.2,
    rimColor: 0x7eb8ff,
    rimIntensity: 2.7,
    hemiSky: 0x9ec4e8,
    hemiGround: 0x11151c,
    hemiIntensity: 0.95,
    exposure: 1.1,
  },
];

export const STUDIO_CAMERAS: {
  id: StudioCameraId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}[] = [
  { id: 'hero', label: 'Hero', position: [3.9, 2.35, 4.6], target: [0, 1.35, 0] },
  { id: 'detail', label: 'Detail', position: [2.1, 1.85, 2.55], target: [0, 1.4, 0] },
  { id: 'top', label: 'Top', position: [0.4, 5.8, 2.2], target: [0, 1.25, 0] },
  { id: 'low', label: 'Low', position: [-3.8, 0.95, 3.9], target: [0, 1.45, 0] },
];
