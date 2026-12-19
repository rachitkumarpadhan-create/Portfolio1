import * as THREE from 'three';

export interface ProceduralSurfaceMaps {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  plinthMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
}

export function createProceduralSurfaceMaps(maxAnisotropy: number): ProceduralSurfaceMaps {
  // 1. Brushed linear grain roughness map (linear data space)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#969696';
  rCtx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y++) {
    const shade = 115 + Math.floor(Math.sin(y * 0.27) * 18 + (Math.random() - 0.5) * 42);
    rCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    rCtx.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 40 + Math.random() * 140;
    const v = 90 + Math.floor(Math.random() * 90);
    rCtx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    rCtx.fillRect(x, y, w, 1);
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.anisotropy = maxAnisotropy;

  // 2. Micro-machined bump map (linear data space)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const v = 120 + Math.floor((Math.random() - 0.5) * 32);
    bCtx.fillStyle = `rgb(${v},${v},${v})`;
    bCtx.fillRect(0, y, 512, 1);
  }
  bCtx.strokeStyle = 'rgba(210,210,210,0.22)';
  bCtx.lineWidth = 1;
  for (let i = 0; i < 32; i++) {
    const y = i * 16;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(512, y);
    bCtx.stroke();
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = maxAnisotropy;

  // 3. Studio turntable plinth calibration surface (sRGB color space)
  const plinthCanvas = document.createElement('canvas');
  plinthCanvas.width = 1024;
  plinthCanvas.height = 1024;
  const pCtx = plinthCanvas.getContext('2d')!;
  const radGrad = pCtx.createRadialGradient(512, 512, 40, 512, 512, 512);
  radGrad.addColorStop(0, '#1C1F26');
  radGrad.addColorStop(0.65, '#13151A');
  radGrad.addColorStop(1, '#0C0C0C');
  pCtx.fillStyle = radGrad;
  pCtx.fillRect(0, 0, 1024, 1024);

  // Subtle radial calibration rings
  pCtx.strokeStyle = 'rgba(187, 204, 215, 0.14)';
  pCtx.lineWidth = 1.5;
  for (const radius of [180, 310, 430, 488]) {
    pCtx.beginPath();
    pCtx.arc(512, 512, radius, 0, Math.PI * 2);
    pCtx.stroke();
  }

  // Fine radial degree ticks
  pCtx.strokeStyle = 'rgba(187, 204, 215, 0.2)';
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180;
    const inner = deg % 30 === 0 ? 430 : 458;
    const outer = 486;
    pCtx.lineWidth = deg % 30 === 0 ? 2 : 1;
    pCtx.beginPath();
    pCtx.moveTo(512 + Math.cos(rad) * inner, 512 + Math.sin(rad) * inner);
    pCtx.lineTo(512 + Math.cos(rad) * outer, 512 + Math.sin(rad) * outer);
    pCtx.stroke();
  }

  const plinthMap = new THREE.CanvasTexture(plinthCanvas);
  plinthMap.colorSpace = THREE.SRGBColorSpace;
  plinthMap.anisotropy = maxAnisotropy;

  // 4. Soft radial contact shadow map (sRGB)
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 512;
  shadowCanvas.height = 512;
  const sCtx = shadowCanvas.getContext('2d')!;
  const shadowGrad = sCtx.createRadialGradient(256, 256, 20, 256, 256, 250);
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  shadowGrad.addColorStop(0.45, 'rgba(0, 0, 0, 0.42)');
  shadowGrad.addColorStop(0.8, 'rgba(0, 0, 0, 0.12)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = shadowGrad;
  sCtx.fillRect(0, 0, 512, 512);

  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);
  contactShadowMap.colorSpace = THREE.SRGBColorSpace;

  return { roughnessMap, bumpMap, plinthMap, contactShadowMap };
}
