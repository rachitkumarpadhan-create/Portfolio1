import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  applyRoomEnvironment,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneHierarchy,
  scheduleAfterDraw,
} from '../three/webglUtils';

const _targetRot = new THREE.Vector2();

export function HeroAmbientCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(isSoftwareGl, true);
    } catch {
      return;
    }

    renderer.setClearColor(0x0c0c0c, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0c0c, 0.075);

    const envTexture = applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60,
    );
    camera.position.set(0, 0.25, 8.8);

    // Subtle warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0x88a2bd, 0x16121b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffead2, 2.2);
    keyLight.position.set(6, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9a64d6, 1.5);
    rimLight.position.set(-7, -2, -5);
    scene.add(rimLight);

    // Composite floating orbital sculpture positioned behind portrait silhouette
    const sculpture = new THREE.Group();
    sculpture.position.set(0, -0.15, -1.6);

    const outerRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b424d,
      metalness: 0.9,
      roughness: 0.24,
      clearcoat: 0.5,
      envMapIntensity: 1.15,
    });
    const accentRingMat = new THREE.MeshStandardMaterial({
      color: 0x737e8e,
      metalness: 0.85,
      roughness: 0.32,
      envMapIntensity: 1.0,
    });
    const darkSleeveMat = new THREE.MeshStandardMaterial({
      color: 0x1c1f26,
      metalness: 0.35,
      roughness: 0.68,
    });

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.042, 20, 96), outerRingMat);
    ringOuter.rotation.set(Math.PI / 3.1, 0.25, 0.15);

    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.028, 18, 84), accentRingMat);
    ringMid.rotation.set(-Math.PI / 2.7, -0.35, 0.2);

    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.022, 16, 72), darkSleeveMat);
    ringInner.rotation.set(Math.PI / 2.2, 0.6, -0.4);

    // Sculpted orbiting micro-capsules along outer ring
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeA = new THREE.Mesh(nodeGeo, accentRingMat);
    nodeA.position.set(3.25, 0, 0);
    const nodeB = new THREE.Mesh(nodeGeo, outerRingMat);
    nodeB.position.set(-3.25, 0, 0);
    ringOuter.add(nodeA, nodeB);

    sculpture.add(ringOuter, ringMid, ringInner);
    scene.add(sculpture);

    // Instanced ambient spatial dust motes (72 instances)
    const moteCount = 72;
    const moteGeo = new THREE.OctahedronGeometry(0.032, 0);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0x9eb2c4,
      metalness: 0.7,
      roughness: 0.35,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < moteCount; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 5.4;
      dummy.position.set(Math.cos(theta) * r, y, (Math.random() - 0.5) * 4.5 - 2.0);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const scale = 0.65 + Math.random() * 0.9;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      motes.setMatrixAt(i, dummy.matrix);

      color.setHSL(0.58 + (Math.random() - 0.5) * 0.14, 0.22, 0.52 + Math.random() * 0.25);
      motes.setColorAt(i, color);
    }
    motes.instanceMatrix.needsUpdate = true;
    if (motes.instanceColor) motes.instanceColor.needsUpdate = true;
    motes.computeBoundingSphere();
    scene.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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

    const onPointerMove = (e: MouseEvent) => {
      _targetRot.x = ((e.clientY / window.innerHeight) - 0.5) * 0.24;
      _targetRot.y = ((e.clientX / window.innerWidth) - 0.5) * 0.32;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const renderFrame = () => {
      if (disposed) return;

      if (!isVisible) {
        timerId = window.setTimeout(renderFrame, 250);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      if (!prefersReducedMotion) {
        ringOuter.rotation.z += delta * 0.12;
        ringMid.rotation.y -= delta * 0.16;
        ringInner.rotation.x += delta * 0.14;
        motes.rotation.y += delta * 0.03;

        sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, _targetRot.x, 4, delta);
        sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, _targetRot.y, 4, delta);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, renderFrame, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      disposeSceneHierarchy(scene);
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  );
}
