import * as THREE from 'three';
import {
  STUDIO_FINISHES,
  type StudioFinishId,
  type StudioModelId,
} from '../data/portfolioData';
import type { ProceduralSurfaceMaps } from './proceduralTextures';

export interface ExplodablePart {
  object: THREE.Object3D;
  restPos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  spinAxis?: 'x' | 'y' | 'z';
  spinSpeed?: number;
}

export interface ProceduralSculptureBundle {
  group: THREE.Group;
  parts: ExplodablePart[];
}

export interface StudioMaterialPalette {
  primary: THREE.MeshPhysicalMaterial;
  secondary: THREE.MeshStandardMaterial;
  accent: THREE.MeshPhysicalMaterial;
  matteBase: THREE.MeshStandardMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  emissiveCore: THREE.MeshStandardMaterial;
  applyFinish: (finishId: StudioFinishId) => void;
}

export function createStudioMaterialPalette(
  maps: ProceduralSurfaceMaps,
  isSoftwareGl: boolean,
): StudioMaterialPalette {
  const primary = new THREE.MeshPhysicalMaterial({
    color: 0x9aa7b4,
    metalness: 0.92,
    roughness: 0.22,
    roughnessMap: maps.roughnessMap,
    bumpMap: maps.bumpMap,
    bumpScale: 0.015,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    anisotropy: 0.65,
    envMapIntensity: 1.25,
  });

  const secondary = new THREE.MeshStandardMaterial({
    color: 0x262b33,
    metalness: 0.38,
    roughness: 0.62,
    bumpMap: maps.bumpMap,
    bumpScale: 0.01,
    envMapIntensity: 0.95,
  });

  const accent = new THREE.MeshPhysicalMaterial({
    color: 0xd7e2ea,
    metalness: 0.96,
    roughness: 0.12,
    clearcoat: 0.7,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.45,
  });

  const matteBase = new THREE.MeshStandardMaterial({
    color: 0x17191e,
    metalness: 0.12,
    roughness: 0.82,
    envMapIntensity: 0.7,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: 0xd8ecff,
    metalness: 0.02,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.9,
    transparent: true,
    opacity: isSoftwareGl ? 0.32 : 1,
    ior: 1.65,
    thickness: 1.2,
    attenuationColor: new THREE.Color(0x95b8e8),
    attenuationDistance: 2.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    depthWrite: false,
    envMapIntensity: 1.35,
  });

  const emissiveCore = new THREE.MeshStandardMaterial({
    color: 0xbbccd7,
    emissive: 0x8d4bd8,
    emissiveIntensity: 1.35,
    metalness: 0.2,
    roughness: 0.25,
  });

  const applyFinish = (finishId: StudioFinishId) => {
    const spec = STUDIO_FINISHES.find((f) => f.id === finishId) ?? STUDIO_FINISHES[0];
    primary.color.setHex(spec.primaryColor);
    primary.metalness = spec.metalness;
    primary.roughness = spec.roughness;
    primary.clearcoat = spec.clearcoat;

    secondary.color.setHex(spec.secondaryColor);
    accent.color.setHex(spec.accentColor);

    if (finishId === 'warm-brass') {
      emissiveCore.emissive.setHex(0xd97324);
    } else if (finishId === 'anodized-violet') {
      emissiveCore.emissive.setHex(0xb600a8);
    } else if (finishId === 'obsidian') {
      emissiveCore.emissive.setHex(0x6c8bb8);
    } else {
      emissiveCore.emissive.setHex(0x7698d4);
    }
  };

  return {
    primary,
    secondary,
    accent,
    matteBase,
    opticalGlass,
    emissiveCore,
    applyFinish,
  };
}

function registerPart(
  parts: ExplodablePart[],
  object: THREE.Object3D,
  explodeOffset: [number, number, number],
  spinAxis?: 'x' | 'y' | 'z',
  spinSpeed?: number,
): void {
  parts.push({
    object,
    restPos: object.position.clone(),
    explodeOffset: new THREE.Vector3(...explodeOffset),
    spinAxis,
    spinSpeed,
  });
}

function enableShadows(obj: THREE.Object3D, cast = true, receive = true): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function createBeveledRingShape(outerR: number, innerR: number, sides = 8): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i <= sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

/**
 * Model 01: Nextlevel Kinetic Core (10 composite parts, grounded at y = 0)
 */
function buildNextlevelCore(palette: StudioMaterialPalette): ProceduralSculptureBundle {
  const group = new THREE.Group();
  const parts: ExplodablePart[] = [];

  // 1. Machined octagonal pedestal base (y = 0 flush)
  const baseShape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * 1.18;
    const y = Math.sin(a) * 1.18;
    if (i === 0) baseShape.moveTo(x, y);
    else baseShape.lineTo(x, y);
  }
  baseShape.closePath();
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  baseGeo.rotateX(-Math.PI / 2);
  baseGeo.translate(0, 0.04, 0);
  const baseMesh = new THREE.Mesh(baseGeo, palette.matteBase);
  enableShadows(baseMesh);
  group.add(baseMesh);
  registerPart(parts, baseMesh, [0, -0.25, 0]);

  // 2. Lathe-turned mounting collar
  const collarPoints = [
    new THREE.Vector2(0.01, 0.22),
    new THREE.Vector2(0.74, 0.22),
    new THREE.Vector2(0.68, 0.34),
    new THREE.Vector2(0.52, 0.38),
    new THREE.Vector2(0.46, 0.56),
    new THREE.Vector2(0.56, 0.62),
    new THREE.Vector2(0.32, 0.66),
    new THREE.Vector2(0.01, 0.66),
  ];
  const collarMesh = new THREE.Mesh(
    new THREE.LatheGeometry(collarPoints, 48),
    palette.secondary,
  );
  enableShadows(collarMesh);
  group.add(collarMesh);
  registerPart(parts, collarMesh, [0, -0.1, 0]);

  // 3. Outer beveled octagonal gimbal housing
  const gimbalShape = createBeveledRingShape(1.16, 0.86, 8);
  const gimbalGeo = new THREE.ExtrudeGeometry(gimbalShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 3,
  });
  gimbalGeo.center();
  const outerGimbal = new THREE.Mesh(gimbalGeo, palette.primary);
  outerGimbal.position.set(0, 1.52, 0);
  enableShadows(outerGimbal);
  group.add(outerGimbal);
  registerPart(parts, outerGimbal, [0, 0.25, 0.45], 'y', 0.22);

  // 4. Inner counter-rotating precision torus rotor
  const innerRotor = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.065, 24, 72),
    palette.accent,
  );
  innerRotor.position.set(0, 1.52, 0);
  innerRotor.rotation.x = Math.PI / 6;
  enableShadows(innerRotor);
  group.add(innerRotor);
  registerPart(parts, innerRotor, [0, 0.32, -0.4], 'x', 0.45);

  // 5. Left and Right beveled stator stabilizer fins
  const finShape = new THREE.Shape();
  finShape.moveTo(0, -0.58);
  finShape.lineTo(0.28, -0.4);
  finShape.lineTo(0.34, 0.42);
  finShape.lineTo(0.08, 0.62);
  finShape.lineTo(0, 0.45);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  finGeo.center();

  const leftFin = new THREE.Mesh(finGeo, palette.secondary);
  leftFin.position.set(-1.3, 1.46, 0);
  leftFin.rotation.y = Math.PI;
  enableShadows(leftFin);
  group.add(leftFin);
  registerPart(parts, leftFin, [-0.65, 0.15, 0]);

  const rightFin = new THREE.Mesh(finGeo, palette.secondary);
  rightFin.position.set(1.3, 1.46, 0);
  enableShadows(rightFin);
  group.add(rightFin);
  registerPart(parts, rightFin, [0.65, 0.15, 0]);

  // 6. Central faceted energy core + crystal shell
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 1.52, 0);
  const coreFacet = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.34, 0),
    palette.emissiveCore,
  );
  const coreShell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.46, 1),
    palette.opticalGlass,
  );
  coreShell.renderOrder = 3;
  coreGroup.add(coreFacet, coreShell);
  enableShadows(coreFacet);
  group.add(coreGroup);
  registerPart(parts, coreGroup, [0, 0.55, 0], 'y', -0.55);

  // 7 & 8. Twin curved conduit tubes connecting base to gimbal pivot
  const makeConduit = (side: 1 | -1) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.58, 0.34, 0),
      new THREE.Vector3(side * 1.02, 0.64, side * 0.12),
      new THREE.Vector3(side * 1.2, 1.15, 0),
      new THREE.Vector3(side * 1.08, 1.52, 0),
    ]);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 36, 0.055, 14, false),
      palette.primary,
    );
    enableShadows(tube);
    return tube;
  };
  const leftConduit = makeConduit(-1);
  const rightConduit = makeConduit(1);
  group.add(leftConduit, rightConduit);
  registerPart(parts, leftConduit, [-0.4, -0.05, 0.25]);
  registerPart(parts, rightConduit, [0.4, -0.05, -0.25]);

  // 9. Top crown telemetry bridge
  const crownCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, 2.35, 0),
    new THREE.Vector3(-0.32, 2.66, 0),
    new THREE.Vector3(0.32, 2.66, 0),
    new THREE.Vector3(0.78, 2.35, 0),
  ]);
  const crownBridge = new THREE.Mesh(
    new THREE.TubeGeometry(crownCurve, 32, 0.05, 14, false),
    palette.accent,
  );
  enableShadows(crownBridge);
  group.add(crownBridge);
  registerPart(parts, crownBridge, [0, 0.72, 0]);

  // 10. Instanced radial micro-bolts around outer bezel (24 instances)
  const boltGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.3, 10);
  boltGeo.rotateX(Math.PI / 2);
  const bolts = new THREE.InstancedMesh(boltGeo, palette.accent, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 0.99, 1.52 + Math.sin(angle) * 0.99, 0);
    dummy.rotation.set(0, 0, angle);
    dummy.updateMatrix();
    bolts.setMatrixAt(i, dummy.matrix);
  }
  bolts.instanceMatrix.needsUpdate = true;
  bolts.computeBoundingSphere();
  group.add(bolts);
  registerPart(parts, bolts, [0, 0.25, 0.78]);

  return { group, parts };
}

/**
 * Model 02: Aura Monolith Sculpture (9 composite parts, grounded at y = 0)
 */
function buildAuraMonolith(palette: StudioMaterialPalette): ProceduralSculptureBundle {
  const group = new THREE.Group();
  const parts: ExplodablePart[] = [];

  // 1. Stepped circular obsidian plinth
  const plinthPoints = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(1.12, 0),
    new THREE.Vector2(1.12, 0.12),
    new THREE.Vector2(0.96, 0.18),
    new THREE.Vector2(0.92, 0.28),
    new THREE.Vector2(0.01, 0.28),
  ];
  const plinthMesh = new THREE.Mesh(
    new THREE.LatheGeometry(plinthPoints, 56),
    palette.matteBase,
  );
  enableShadows(plinthMesh);
  group.add(plinthMesh);
  registerPart(parts, plinthMesh, [0, -0.25, 0]);

  // 2. Lathe-turned sculptural lower vessel
  const vesselPoints = [
    new THREE.Vector2(0.01, 0.28),
    new THREE.Vector2(0.68, 0.28),
    new THREE.Vector2(0.78, 0.56),
    new THREE.Vector2(0.72, 0.92),
    new THREE.Vector2(0.56, 1.18),
    new THREE.Vector2(0.62, 1.26),
    new THREE.Vector2(0.42, 1.26),
    new THREE.Vector2(0.42, 0.46),
    new THREE.Vector2(0.01, 0.46),
  ];
  const vesselMesh = new THREE.Mesh(
    new THREE.LatheGeometry(vesselPoints, 56),
    palette.secondary,
  );
  enableShadows(vesselMesh);
  group.add(vesselMesh);
  registerPart(parts, vesselMesh, [0, -0.05, 0]);

  // 3. Fluted metallic neck collar
  const collarPoints = [
    new THREE.Vector2(0.46, 1.26),
    new THREE.Vector2(0.66, 1.26),
    new THREE.Vector2(0.66, 1.44),
    new THREE.Vector2(0.56, 1.54),
    new THREE.Vector2(0.46, 1.54),
  ];
  const collarMesh = new THREE.Mesh(
    new THREE.LatheGeometry(collarPoints, 48),
    palette.primary,
  );
  enableShadows(collarMesh);
  group.add(collarMesh);
  registerPart(parts, collarMesh, [0, 0.22, 0]);

  // 4. Suspended beveled hexagonal prism core
  const prismShape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 0.34;
    const y = Math.sin(a) * 0.34;
    if (i === 0) prismShape.moveTo(x, y);
    else prismShape.lineTo(x, y);
  }
  prismShape.closePath();
  const prismGeo = new THREE.ExtrudeGeometry(prismShape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  prismGeo.rotateX(-Math.PI / 2);
  prismGeo.center();
  const prismMesh = new THREE.Mesh(prismGeo, palette.emissiveCore);
  prismMesh.position.set(0, 1.88, 0);
  enableShadows(prismMesh);
  group.add(prismMesh);
  registerPart(parts, prismMesh, [0, 0.56, 0], 'y', 0.42);

  // 5. Outer refractive optical crystal dome
  const domePoints = [
    new THREE.Vector2(0.58, 1.46),
    new THREE.Vector2(0.68, 1.75),
    new THREE.Vector2(0.62, 2.24),
    new THREE.Vector2(0.42, 2.54),
    new THREE.Vector2(0.01, 2.66),
  ];
  const domeMesh = new THREE.Mesh(
    new THREE.LatheGeometry(domePoints, 48),
    palette.opticalGlass,
  );
  domeMesh.renderOrder = 4;
  group.add(domeMesh);
  registerPart(parts, domeMesh, [0, 0.92, 0]);

  // 6, 7. Two angled concentric halo rings
  const haloA = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.036, 20, 80),
    palette.primary,
  );
  haloA.position.set(0, 1.72, 0);
  haloA.rotation.set(Math.PI / 2.6, 0.35, 0);
  enableShadows(haloA);
  group.add(haloA);
  registerPart(parts, haloA, [0.42, 0.36, 0.2], 'z', 0.25);

  const haloB = new THREE.Mesh(
    new THREE.TorusGeometry(0.88, 0.028, 20, 72),
    palette.accent,
  );
  haloB.position.set(0, 1.72, 0);
  haloB.rotation.set(-Math.PI / 3.1, -0.4, 0.3);
  enableShadows(haloB);
  group.add(haloB);
  registerPart(parts, haloB, [-0.42, 0.46, -0.2], 'y', -0.32);

  // 8. Four arched architectural tension ribs
  const ribsGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.88, 0.26, Math.sin(a) * 0.88),
      new THREE.Vector3(Math.cos(a) * 1.06, 1.02, Math.sin(a) * 1.06),
      new THREE.Vector3(Math.cos(a) * 0.72, 1.98, Math.sin(a) * 0.72),
      new THREE.Vector3(Math.cos(a) * 0.24, 2.74, Math.sin(a) * 0.24),
    ]);
    const rib = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, 0.028, 12, false),
      palette.primary,
    );
    enableShadows(rib);
    ribsGroup.add(rib);
  }
  group.add(ribsGroup);
  registerPart(parts, ribsGroup, [0, 0.35, 0]);

  // 9. Instanced crown micro-beads (24 instances around collar)
  const beadGeo = new THREE.SphereGeometry(0.026, 12, 12);
  const beads = new THREE.InstancedMesh(beadGeo, palette.accent, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.69, 1.35, Math.sin(a) * 0.69);
    dummy.updateMatrix();
    beads.setMatrixAt(i, dummy.matrix);
  }
  beads.instanceMatrix.needsUpdate = true;
  beads.computeBoundingSphere();
  group.add(beads);
  registerPart(parts, beads, [0, 0.62, 0]);

  return { group, parts };
}

/**
 * Model 03: Solaris Orbital Orrery (11 composite parts, grounded at y = 0)
 */
function buildSolarisOrrery(palette: StudioMaterialPalette): ProceduralSculptureBundle {
  const group = new THREE.Group();
  const parts: ExplodablePart[] = [];

  // 1. Astronomical turned base
  const basePoints = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(1.06, 0),
    new THREE.Vector2(1.06, 0.1),
    new THREE.Vector2(0.86, 0.16),
    new THREE.Vector2(0.54, 0.26),
    new THREE.Vector2(0.32, 0.44),
    new THREE.Vector2(0.24, 0.68),
    new THREE.Vector2(0.01, 0.68),
  ];
  const baseMesh = new THREE.Mesh(
    new THREE.LatheGeometry(basePoints, 56),
    palette.matteBase,
  );
  enableShadows(baseMesh);
  group.add(baseMesh);
  registerPart(parts, baseMesh, [0, -0.25, 0]);

  // 2. Beveled meridian cradle caliper arc
  const arcShape = new THREE.Shape();
  arcShape.absarc(0, 0, 1.24, -Math.PI * 0.85, Math.PI * 0.15, false);
  arcShape.absarc(0, 0, 1.08, Math.PI * 0.15, -Math.PI * 0.85, true);
  arcShape.closePath();
  const arcGeo = new THREE.ExtrudeGeometry(arcShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  arcGeo.translate(0, 0, -0.06);
  const meridianArc = new THREE.Mesh(arcGeo, palette.secondary);
  meridianArc.position.set(0, 1.56, 0);
  enableShadows(meridianArc);
  group.add(meridianArc);
  registerPart(parts, meridianArc, [-0.45, 0.1, 0]);

  // 3. Central solar dynamo core
  const sunCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 32, 32),
    palette.emissiveCore,
  );
  sunCore.position.set(0, 1.56, 0);
  enableShadows(sunCore);
  group.add(sunCore);
  registerPart(parts, sunCore, [0, 0.45, 0]);

  // 4. Equatorial flanged dynamo ring
  const flange = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.04, 18, 64),
    palette.accent,
  );
  flange.position.set(0, 1.56, 0);
  flange.rotation.x = Math.PI / 2;
  enableShadows(flange);
  group.add(flange);
  registerPart(parts, flange, [0, 0.65, 0], 'y', 0.6);

  // 5. Inner inclined orbital track + primary planet assembly
  const innerOrbitGroup = new THREE.Group();
  innerOrbitGroup.position.set(0, 1.56, 0);
  innerOrbitGroup.rotation.set(0.32, 0, 0.24);
  const innerTrack = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.024, 16, 72),
    palette.primary,
  );
  innerTrack.rotation.x = Math.PI / 2;
  const planetA = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 24, 24),
    palette.accent,
  );
  planetA.position.set(0.76, 0, 0);
  const planetARing = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.015, 12, 36),
    palette.primary,
  );
  planetARing.position.copy(planetA.position);
  planetARing.rotation.set(Math.PI / 2.3, 0.2, 0);
  innerOrbitGroup.add(innerTrack, planetA, planetARing);
  enableShadows(innerOrbitGroup);
  group.add(innerOrbitGroup);
  registerPart(parts, innerOrbitGroup, [0, 0.38, 0.35], 'y', 0.52);

  // 6. Mid orbital track + opposing satellite pair
  const midOrbitGroup = new THREE.Group();
  midOrbitGroup.position.set(0, 1.56, 0);
  midOrbitGroup.rotation.set(-0.28, 0.4, -0.18);
  const midTrack = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.026, 16, 84),
    palette.primary,
  );
  midTrack.rotation.x = Math.PI / 2;
  const sat1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), palette.primary);
  sat1.position.set(-1.06, 0, 0);
  const sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 20), palette.secondary);
  sat2.position.set(1.06, 0, 0);
  midOrbitGroup.add(midTrack, sat1, sat2);
  enableShadows(midOrbitGroup);
  group.add(midOrbitGroup);
  registerPart(parts, midOrbitGroup, [0, 0.2, -0.45], 'y', -0.34);

  // 7. Outer graduated horizon ring
  const horizonShape = createBeveledRingShape(1.38, 1.24, 32);
  const horizonGeo = new THREE.ExtrudeGeometry(horizonShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  horizonGeo.rotateX(-Math.PI / 2);
  horizonGeo.center();
  const horizonRing = new THREE.Mesh(horizonGeo, palette.primary);
  horizonRing.position.set(0, 1.56, 0);
  enableShadows(horizonRing);
  group.add(horizonRing);
  registerPart(parts, horizonRing, [0, -0.15, 0]);

  // 8, 9, 10. Three curved structural conduit struts from base to horizon ring
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.52, 0.24, Math.sin(a) * 0.52),
      new THREE.Vector3(Math.cos(a) * 1.15, 0.72, Math.sin(a) * 1.15),
      new THREE.Vector3(Math.cos(a) * 1.31, 1.54, Math.sin(a) * 1.31),
    ]);
    const strut = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 28, 0.032, 12, false),
      palette.secondary,
    );
    enableShadows(strut);
    group.add(strut);
    registerPart(parts, strut, [Math.cos(a) * 0.48, -0.12, Math.sin(a) * 0.48]);
  }

  // 11. Instanced 36 degree tick markers along horizon ring
  const tickGeo = new THREE.BoxGeometry(0.018, 0.025, 0.085);
  const ticks = new THREE.InstancedMesh(tickGeo, palette.accent, 36);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 1.31, 1.61, Math.sin(a) * 1.31);
    dummy.rotation.set(0, -a + Math.PI / 2, 0);
    dummy.updateMatrix();
    ticks.setMatrixAt(i, dummy.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;
  ticks.computeBoundingSphere();
  group.add(ticks);
  registerPart(parts, ticks, [0, 0.52, 0]);

  return { group, parts };
}

export function buildSculptureById(
  modelId: StudioModelId,
  palette: StudioMaterialPalette,
): ProceduralSculptureBundle {
  switch (modelId) {
    case 'aura-monolith':
      return buildAuraMonolith(palette);
    case 'solaris-orrery':
      return buildSolarisOrrery(palette);
    case 'nextlevel-core':
    default:
      return buildNextlevelCore(palette);
  }
}
