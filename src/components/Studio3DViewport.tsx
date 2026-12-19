import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  STUDIO_CAMERAS,
  STUDIO_LIGHTING,
  type StudioCameraId,
  type StudioFinishId,
  type StudioLightingId,
  type StudioModelId,
} from '../data/portfolioData';
import {
  buildSculptureById,
  createStudioMaterialPalette,
  type ExplodablePart,
} from '../three/proceduralModels';
import { createProceduralSurfaceMaps } from '../three/proceduralTextures';
import {
  applyRoomEnvironment,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneHierarchy,
  scheduleAfterDraw,
} from '../three/webglUtils';

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _desiredPartPos = new THREE.Vector3();

export interface Studio3DViewportProps {
  modelId: StudioModelId;
  finishId: StudioFinishId;
  lightingId: StudioLightingId;
  cameraId: StudioCameraId;
  cameraNonce: number;
  exploded: number;
  autoRotate: boolean;
}

export function Studio3DViewport({
  modelId,
  finishId,
  lightingId,
  cameraId,
  cameraNonce,
  exploded,
  autoRotate,
}: Studio3DViewportProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  const stateRef = useRef({
    modelId,
    finishId,
    lightingId,
    cameraId,
    cameraNonce,
    exploded,
    autoRotate,
  });

  useEffect(() => {
    stateRef.current = {
      modelId,
      finishId,
      lightingId,
      cameraId,
      cameraNonce,
      exploded,
      autoRotate,
    };
  }, [modelId, finishId, lightingId, cameraId, cameraNonce, exploded, autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(isSoftwareGl, false);
    } catch {
      setContextLost(true);
      return;
    }

    renderer.setClearColor(0x0c0c0c, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0c0c);
    scene.fog = new THREE.FogExp2(0x0c0c0c, 0.048);

    const envTexture = applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      80,
    );
    const initialCam =
      STUDIO_CAMERAS.find((c) => c.id === stateRef.current.cameraId) ?? STUDIO_CAMERAS[0];
    camera.position.set(...initialCam.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.3;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.14;
    controls.target.set(...initialCam.target);
    controls.update();

    // 3-point lighting rig (warm key + cool hemisphere fill + crisp rim)
    const hemiLight = new THREE.HemisphereLight(0x8ea8c7, 0x1a171c, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0dd, 2.6);
    keyLight.position.set(4.5, 6.8, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 3.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa4c8ff, 1.8);
    rimLight.position.set(-5.2, 3.6, -4.6);
    scene.add(rimLight);

    // Studio softbox area lights on hardware GPUs
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const leftSoftbox = new THREE.RectAreaLight(0xeef5ff, 3.2, 3.5, 2.2);
      leftSoftbox.position.set(-4.6, 3.2, 2.2);
      leftSoftbox.lookAt(0, 1.4, 0);
      scene.add(leftSoftbox);

      const rightSoftbox = new THREE.RectAreaLight(0xffe7cf, 2.4, 3.2, 2.0);
      rightSoftbox.position.set(4.8, 2.8, -1.8);
      rightSoftbox.lookAt(0, 1.4, 0);
      scene.add(rightSoftbox);
    }

    // Procedural maps & shared PBR material palette
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const surfaceMaps = createProceduralSurfaceMaps(maxAniso);
    const palette = createStudioMaterialPalette(surfaceMaps, isSoftwareGl);

    // Studio floor & grounded circular turntable plinth
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0c0c0c,
      roughness: 0.92,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.09;
    floor.receiveShadow = true;
    scene.add(floor);

    const plinthMat = new THREE.MeshStandardMaterial({
      map: surfaceMaps.plinthMap,
      roughness: 0.65,
      metalness: 0.25,
    });
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.48, 0.08, 72), plinthMat);
    plinth.position.y = -0.04;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: surfaceMaps.contactShadowMap,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), contactShadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.004;
    scene.add(contactShadow);

    // Sculpture container
    const modelHost = new THREE.Group();
    scene.add(modelHost);

    let currentModelId: StudioModelId | null = null;
    let currentFinishId: StudioFinishId | null = null;
    let currentLightingId: StudioLightingId | null = null;
    let lastCameraKey = `${stateRef.current.cameraId}:${stateRef.current.cameraNonce}`;
    let cameraAnimating = false;
    let activeParts: ExplodablePart[] = [];
    let currentExploded = stateRef.current.exploded;

    const mountModel = (id: StudioModelId) => {
      while (modelHost.children.length > 0) {
        const prev = modelHost.children[0];
        modelHost.remove(prev);
        // Dispose geometries only (palette materials are shared across models)
        prev.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.geometry) {
            obj.geometry.dispose();
          }
        });
      }
      const built = buildSculptureById(id, palette);
      modelHost.add(built.group);
      activeParts = built.parts;
      currentModelId = id;
    };

    const applyLighting = (id: StudioLightingId) => {
      const preset = STUDIO_LIGHTING.find((l) => l.id === id) ?? STUDIO_LIGHTING[0];
      keyLight.color.setHex(preset.keyColor);
      keyLight.intensity = preset.keyIntensity;
      rimLight.color.setHex(preset.rimColor);
      rimLight.intensity = preset.rimIntensity;
      hemiLight.color.setHex(preset.hemiSky);
      hemiLight.groundColor.setHex(preset.hemiGround);
      hemiLight.intensity = preset.hemiIntensity;
      renderer.toneMappingExposure = preset.exposure;
      currentLightingId = id;
    };

    palette.applyFinish(stateRef.current.finishId);
    currentFinishId = stateRef.current.finishId;
    applyLighting(stateRef.current.lightingId);
    mountModel(stateRef.current.modelId);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onControlStart = () => {
      cameraAnimating = false;
    };
    controls.addEventListener('start', onControlStart);

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;

      if (!isVisible) {
        timerId = window.setTimeout(tick, 220);
        return;
      }

      const s = stateRef.current;
      const delta = Math.min(clock.getDelta(), 0.05);

      // Sync declarative React props via refs without tearing down WebGL
      if (s.modelId !== currentModelId) {
        mountModel(s.modelId);
      }
      if (s.finishId !== currentFinishId) {
        palette.applyFinish(s.finishId);
        currentFinishId = s.finishId;
      }
      if (s.lightingId !== currentLightingId) {
        applyLighting(s.lightingId);
      }

      const camKey = `${s.cameraId}:${s.cameraNonce}`;
      if (camKey !== lastCameraKey) {
        const preset = STUDIO_CAMERAS.find((c) => c.id === s.cameraId) ?? STUDIO_CAMERAS[0];
        _targetCamPos.set(...preset.position);
        _targetLookAt.set(...preset.target);
        cameraAnimating = true;
        lastCameraKey = camKey;
      }

      // Smooth damped camera preset transition
      if (cameraAnimating) {
        const dampAlpha = 1 - Math.exp(-6.5 * delta);
        camera.position.lerp(_targetCamPos, dampAlpha);
        controls.target.lerp(_targetLookAt, dampAlpha);
        if (
          camera.position.distanceToSquared(_targetCamPos) < 0.0005 &&
          controls.target.distanceToSquared(_targetLookAt) < 0.0005
        ) {
          camera.position.copy(_targetCamPos);
          controls.target.copy(_targetLookAt);
          cameraAnimating = false;
        }
      }

      // Damped exploded-view separation + ambient kinetic spin
      currentExploded = THREE.MathUtils.damp(currentExploded, s.exploded, 7.5, delta);
      for (let i = 0; i < activeParts.length; i++) {
        const part = activeParts[i];
        _desiredPartPos
          .copy(part.restPos)
          .addScaledVector(part.explodeOffset, currentExploded);
        part.object.position.copy(_desiredPartPos);

        if (part.spinAxis && part.spinSpeed) {
          part.object.rotation[part.spinAxis] += delta * part.spinSpeed;
        }
      }

      if (s.autoRotate && !isSoftwareGl) {
        modelHost.rotation.y += delta * 0.24;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      io.disconnect();
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      disposeSceneHierarchy(scene);
      surfaceMaps.roughnessMap.dispose();
      surfaceMaps.bumpMap.dispose();
      surfaceMaps.plinthMap.dispose();
      surfaceMaps.contactShadowMap.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0C0C0C] text-center text-[#D7E2EA]">
        <div className="max-w-sm px-6">
          <p className="text-lg font-semibold uppercase tracking-wider">3D Viewport Unavailable</p>
          <p className="mt-2 text-sm font-light text-[#D7E2EA]/70">
            WebGL rendering is currently paused in this browser session. Reload or enable hardware acceleration to inspect interactive 3D models.
          </p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />;
}
