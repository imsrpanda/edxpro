import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { COSMOS_OBJECTS } from '../data/cosmosData';
import {
  createCloudTexture,
  createGlowSpriteTexture,
  createProceduralTexture,
  createRingTexture,
} from '../utils/proceduralTextures';

// Fresnel atmospheric glow shader
const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ATMOSPHERE_FRAGMENT = `
  uniform vec3 glowColor;
  uniform float intensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(0.0, dot(vNormal, viewDir)), 2.8);
    gl_FragColor = vec4(glowColor, fresnel * intensity);
  }
`;

function createAtmosphereMesh(radius, colorHex, intensity = 0.85) {
  const geo = new THREE.SphereGeometry(radius * 1.12, 32, 32);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(colorHex || '#38bdf8') },
      intensity: { value: intensity },
    },
    vertexShader: ATMOSPHERE_VERTEX,
    fragmentShader: ATMOSPHERE_FRAGMENT,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

function createOrbitRing(radius, color = 0x38bdf8, opacity = 0.16) {
  const segments = 128;
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  return new THREE.LineLoop(geo, mat);
}

export default function CosmosCanvas({
  logScale,
  onLogScaleChange,
  selectedObject,
  onSelectObject,
  surfaceTarget,
  autoCruise,
  onMultiverseLoop,
}) {
  const containerRef = useRef(null);

  // Keep latest props accessible inside animation loop without re-mounting WebGL
  const stateRef = useRef({
    logScale,
    targetLogScale: logScale,
    selectedObject,
    surfaceTarget,
    autoCruise,
  });

  useEffect(() => {
    stateRef.current.targetLogScale = logScale;
  }, [logScale]);

  useEffect(() => {
    stateRef.current.selectedObject = selectedObject;
  }, [selectedObject]);

  useEffect(() => {
    stateRef.current.surfaceTarget = surfaceTarget;
  }, [surfaceTarget]);

  useEffect(() => {
    stateRef.current.autoCruise = autoCruise;
  }, [autoCruise]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#020308');

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.05,
      4000
    );
    camera.position.set(0, 26, 54);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Wheel controls logarithmic cosmic scale
    controls.enablePan = false;
    controls.rotateSpeed = 0.65;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x334155, 0.85);
    scene.add(ambientLight);
    const sunLight = new THREE.PointLight(0xfff4d6, 3.2, 600, 0.35);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.8);
    rimLight.position.set(40, 30, 50);
    scene.add(rimLight);

    // 2. Deep Background Parallax Starfield (InstancedMesh / Points)
    const bgStarCount = 3500;
    const bgGeo = new THREE.BufferGeometry();
    const bgPos = new Float32Array(bgStarCount * 3);
    const bgCol = new Float32Array(bgStarCount * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#c4b5fd'),
    ];
    for (let i = 0; i < bgStarCount; i++) {
      const r = 450 + Math.random() * 900;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      bgPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      bgPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      bgPos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      bgCol[i * 3] = c.r;
      bgCol[i * 3 + 1] = c.g;
      bgCol[i * 3 + 2] = c.b;
    }
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    bgGeo.setAttribute('color', new THREE.BufferAttribute(bgCol, 3));
    const bgStars = new THREE.Points(
      bgGeo,
      new THREE.PointsMaterial({
        size: 1.8,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      })
    );
    scene.add(bgStars);

    // 3. Scale Groups (1..7) + Surface Inspection Rig
    const scaleGroups = {
      solar: new THREE.Group(), // Scale 1 & 2
      neighborhood: new THREE.Group(), // Scale 3
      milkyWay: new THREE.Group(), // Scale 4
      localGroup: new THREE.Group(), // Scale 5
      cosmicWeb: new THREE.Group(), // Scale 6
      multiverse: new THREE.Group(), // Scale 7
      surface: new THREE.Group(), // Surface Inspection Mode
    };
    Object.values(scaleGroups).forEach((g) => scene.add(g));
    scaleGroups.surface.visible = false;

    const clickableMeshes = [];
    const animatedBodies = [];

    // Helper to build a celestial object mesh
    const buildBodyMesh = (obj, targetGroup, highDetail = false) => {
      const { visualConfig } = obj;
      const group = new THREE.Group();
      group.position.set(...obj.coordinates);

      const tex = createProceduralTexture(visualConfig, obj.id, highDetail);
      const geo = new THREE.SphereGeometry(visualConfig.radius, highDetail ? 64 : 32, highDetail ? 64 : 32);

      let mat;
      if (visualConfig.textureType === 'star') {
        mat = new THREE.MeshBasicMaterial({ map: tex });
      } else if (visualConfig.textureType === 'blackhole') {
        mat = new THREE.MeshBasicMaterial({ color: 0x020205 });
      } else {
        mat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: visualConfig.textureType === 'ice' ? 0.35 : 0.72,
          metalness: 0.08,
          emissive:
            visualConfig.textureType === 'volcanic'
              ? new THREE.Color('#ea580c')
              : new THREE.Color('#000000'),
          emissiveIntensity: visualConfig.textureType === 'volcanic' ? 0.35 : 0,
        });
      }

      const sphere = new THREE.Mesh(geo, mat);
      sphere.rotation.z = THREE.MathUtils.degToRad(visualConfig.axialTilt || 0);
      sphere.userData = { cosmosObject: obj };
      group.add(sphere);
      clickableMeshes.push(sphere);

      // Glow sprite for stars, black holes, galaxies, nebulae
      if (['star', 'blackhole', 'galaxy', 'nebula'].includes(visualConfig.textureType)) {
        const spriteMat = new THREE.SpriteMaterial({
          map: createGlowSpriteTexture(visualConfig.atmosphereColor || visualConfig.baseColor),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: visualConfig.textureType === 'star' ? 0.9 : 0.75,
        });
        const sprite = new THREE.Sprite(spriteMat);
        const s = visualConfig.radius * (visualConfig.textureType === 'galaxy' ? 4.4 : 3.6);
        sprite.scale.set(s, s, 1);
        group.add(sprite);
      } else if (visualConfig.atmosphereColor) {
        group.add(createAtmosphereMesh(visualConfig.radius, visualConfig.atmosphereColor, 0.55));
      }

      // Rings / Accretion disk
      if (visualConfig.hasRings) {
        const isAccretion = visualConfig.textureType === 'blackhole';
        const innerR = visualConfig.radius * (isAccretion ? 1.35 : 1.38);
        const outerR = visualConfig.radius * (isAccretion ? 2.85 : 2.35);
        const ringGeo = new THREE.RingGeometry(innerR, outerR, 64);
        // Remap UVs radially
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          const v3 = new THREE.Vector3().fromBufferAttribute(pos, i);
          const dist = (v3.length() - innerR) / (outerR - innerR);
          uv.setXY(i, dist, 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: createRingTexture(visualConfig.ringColor || '#d8c398', isAccretion),
          side: THREE.DoubleSide,
          transparent: true,
          depthWrite: false,
          blending: isAccretion ? THREE.AdditiveBlending : THREE.NormalBlending,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2 - THREE.MathUtils.degToRad(visualConfig.axialTilt || 18) * 0.4;
        group.add(ringMesh);
      }

      targetGroup.add(group);
      animatedBodies.push({ obj, group, sphere });
      return group;
    };

    // Populate Scale 1 & 2 (Solar System)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel <= 2).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.solar);
      if (obj.visualConfig.orbitRadius > 0) {
        scaleGroups.solar.add(
          createOrbitRing(
            obj.visualConfig.orbitRadius,
            obj.category === 'Dwarf Planet' ? 0xa78bfa : 0x38bdf8,
            obj.category === 'Moon' ? 0.05 : 0.16
          )
        );
      }
    });

    // Instanced Main Asteroid Belt + Kuiper Belt
    const buildInstancedBelt = (count, minR, maxR, ySpread, colorHex, sizeRange) => {
      const geo = new THREE.DodecahedronGeometry(1, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.85,
        metalness: 0.1,
      });
      const inst = new THREE.InstancedMesh(geo, mat, count);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < count; i++) {
        const r = minR + Math.random() * (maxR - minR);
        const angle = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * ySpread;
        const s = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);
        dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        dummy.scale.set(s, s * (0.7 + Math.random() * 0.6), s);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
      scaleGroups.solar.add(inst);
      return inst;
    };
    const asteroidBelt = buildInstancedBelt(1200, 25.5, 31.5, 1.8, '#94a3b8', [0.08, 0.22]);
    const kuiperBelt = buildInstancedBelt(1200, 74, 96, 5.0, '#7dd3fc', [0.1, 0.26]);

    // Populate Scale 3 (Solar Neighborhood & Exoplanets)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel === 3).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.neighborhood);
    });
    // Neighborhood starfield
    const nbCount = 1800;
    const nbGeo = new THREE.BufferGeometry();
    const nbPos = new Float32Array(nbCount * 3);
    const nbCol = new Float32Array(nbCount * 3);
    for (let i = 0; i < nbCount; i++) {
      nbPos[i * 3] = (Math.random() - 0.5) * 180;
      nbPos[i * 3 + 1] = (Math.random() - 0.5) * 90;
      nbPos[i * 3 + 2] = (Math.random() - 0.5) * 180;
      const c = palette[i % palette.length];
      nbCol[i * 3] = c.r;
      nbCol[i * 3 + 1] = c.g;
      nbCol[i * 3 + 2] = c.b;
    }
    nbGeo.setAttribute('position', new THREE.BufferAttribute(nbPos, 3));
    nbGeo.setAttribute('color', new THREE.BufferAttribute(nbCol, 3));
    scaleGroups.neighborhood.add(
      new THREE.Points(
        nbGeo,
        new THREE.PointsMaterial({
          size: 0.95,
          map: createGlowSpriteTexture('#ffffff'),
          vertexColors: true,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );

    // Populate Scale 4 (Milky Way Galaxy — 105,000 spiral-arm stars)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel === 4).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.milkyWay);
    });
    const mwStarCount = 105000;
    const mwGeo = new THREE.BufferGeometry();
    const mwPos = new Float32Array(mwStarCount * 3);
    const mwCol = new Float32Array(mwStarCount * 3);
    const coreColor = new THREE.Color('#fde68a');
    const armColor = new THREE.Color('#60a5fa');
    const outerColor = new THREE.Color('#c084fc');
    const arms = 4;
    for (let i = 0; i < mwStarCount; i++) {
      const r = Math.pow(Math.random(), 1.4) * 65;
      const spinAngle = r * 0.22;
      const branchAngle = ((i % arms) / arms) * Math.PI * 2;
      const spread = (Math.random() - 0.5) * (0.45 + r * 0.045);
      const y = (Math.random() - 0.5) * (3.2 * Math.exp(-r / 22) + 0.4);

      mwPos[i * 3] = Math.cos(branchAngle + spinAngle) * r + spread * 4;
      mwPos[i * 3 + 1] = y;
      mwPos[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * r + (Math.random() - 0.5) * 4;

      const t = r / 65;
      const col = t < 0.3 ? coreColor.clone().lerp(armColor, t / 0.3) : armColor.clone().lerp(outerColor, (t - 0.3) / 0.7);
      mwCol[i * 3] = col.r;
      mwCol[i * 3 + 1] = col.g;
      mwCol[i * 3 + 2] = col.b;
    }
    mwGeo.setAttribute('position', new THREE.BufferAttribute(mwPos, 3));
    mwGeo.setAttribute('color', new THREE.BufferAttribute(mwCol, 3));
    const milkyWayPoints = new THREE.Points(
      mwGeo,
      new THREE.PointsMaterial({
        size: 0.42,
        map: createGlowSpriteTexture('#ffffff'),
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scaleGroups.milkyWay.add(milkyWayPoints);

    // Populate Scale 5 (Local Group)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel === 5).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.localGroup);
    });

    // Populate Scale 6 (Laniakea & Cosmic Web filaments)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel === 6).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.cosmicWeb);
    });
    const nodeCount = 110;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 110,
          (Math.random() - 0.5) * 75,
          (Math.random() - 0.5) * 110
        )
      );
    }
    const filamentPts = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 26) {
          filamentPts.push(nodes[i], nodes[j]);
        }
      }
    }
    const webGeo = new THREE.BufferGeometry().setFromPoints(filamentPts);
    scaleGroups.cosmicWeb.add(
      new THREE.LineSegments(
        webGeo,
        new THREE.LineBasicMaterial({
          color: 0xc084fc,
          transparent: true,
          opacity: 0.36,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );

    // Populate Scale 7 (Observable Universe & Multiverse Bubbles)
    COSMOS_OBJECTS.filter((o) => o.scaleLevel === 7).forEach((obj) => {
      buildBodyMesh(obj, scaleGroups.multiverse);
    });
    const universeBubble = createAtmosphereMesh(24, '#34d399', 0.55);
    scaleGroups.multiverse.add(universeBubble);
    // Nested outer multiverse bubbles
    const bubbleOffsets = [
      [34, 12, -26],
      [-32, -16, -24],
      [28, -18, 30],
      [-26, 22, 24],
    ];
    bubbleOffsets.forEach(([bx, by, bz], idx) => {
      const b = createAtmosphereMesh(10 + idx * 1.5, idx % 2 === 0 ? '#38bdf8' : '#a78bfa', 0.45);
      b.position.set(bx, by, bz);
      scaleGroups.multiverse.add(b);
    });

    // Surface Inspection Rig (rebuilt dynamically when surfaceTarget changes)
    let currentSurfaceId = null;
    let surfaceCloudMesh = null;
    let surfaceBodyMesh = null;

    const rebuildSurfaceRig = (targetObj) => {
      while (scaleGroups.surface.children.length > 0) {
        scaleGroups.surface.remove(scaleGroups.surface.children[0]);
      }
      surfaceCloudMesh = null;
      surfaceBodyMesh = null;
      if (!targetObj) return;

      const { visualConfig } = targetObj;
      const r = 6.5;
      const hdTex = createProceduralTexture(visualConfig, targetObj.id, true);
      const geo = new THREE.SphereGeometry(r, 64, 64);

      const mat =
        visualConfig.textureType === 'star'
          ? new THREE.MeshBasicMaterial({ map: hdTex })
          : visualConfig.textureType === 'blackhole'
          ? new THREE.MeshBasicMaterial({ color: 0x020205 })
          : new THREE.MeshStandardMaterial({
              map: hdTex,
              roughness: visualConfig.textureType === 'ice' ? 0.3 : 0.68,
              metalness: 0.1,
              emissive:
                visualConfig.textureType === 'volcanic'
                  ? new THREE.Color('#ea580c')
                  : new THREE.Color('#000000'),
              emissiveIntensity: visualConfig.textureType === 'volcanic' ? 0.42 : 0,
            });

      surfaceBodyMesh = new THREE.Mesh(geo, mat);
      surfaceBodyMesh.rotation.z = THREE.MathUtils.degToRad(visualConfig.axialTilt || 0);
      scaleGroups.surface.add(surfaceBodyMesh);

      // Cloud layer for terrestrial / ice / gas worlds
      if (['terrestrial', 'ice'].includes(visualConfig.textureType)) {
        const cloudGeo = new THREE.SphereGeometry(r * 1.018, 48, 48);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: createCloudTexture(targetObj.id.length * 13),
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        });
        surfaceCloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        scaleGroups.surface.add(surfaceCloudMesh);
      }

      // Fresnel atmospheric glow
      if (visualConfig.atmosphereColor) {
        scaleGroups.surface.add(
          createAtmosphereMesh(r, visualConfig.atmosphereColor, 0.95)
        );
      }

      // Rings / accretion disk
      if (visualConfig.hasRings) {
        const isAccretion = visualConfig.textureType === 'blackhole';
        const innerR = r * (isAccretion ? 1.35 : 1.38);
        const outerR = r * (isAccretion ? 2.9 : 2.4);
        const ringGeo = new THREE.RingGeometry(innerR, outerR, 96);
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          const v3 = new THREE.Vector3().fromBufferAttribute(pos, i);
          const dist = (v3.length() - innerR) / (outerR - innerR);
          uv.setXY(i, dist, 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: createRingTexture(visualConfig.ringColor || '#d8c398', isAccretion),
          side: THREE.DoubleSide,
          transparent: true,
          depthWrite: false,
          blending: isAccretion ? THREE.AdditiveBlending : THREE.NormalBlending,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2 - 0.25;
        scaleGroups.surface.add(ringMesh);
      }

      camera.position.set(0, 3.5, 16.5);
      controls.target.set(0, 0, 0);
    };

    // 4. Wheel & Pinch-to-Zoom handlers
    const handleWheel = (e) => {
      if (stateRef.current.surfaceTarget) return; // OrbitControls handles surface zoom
      e.preventDefault();
      const delta = Math.sign(e.deltaY) * Math.min(0.28, Math.abs(e.deltaY) * 0.0018);
      let next = stateRef.current.targetLogScale + delta;
      if (next >= 8.55) {
        next = 0.45;
        onMultiverseLoop?.();
      } else if (next < 0) {
        next = 0;
      }
      stateRef.current.targetLogScale = next;
      onLogScaleChange(next);
    };

    let pinchDist = null;
    const handleTouchStart = (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDist = Math.hypot(dx, dy);
      }
    };
    const handleTouchMove = (e) => {
      if (e.touches.length === 2 && pinchDist !== null && !stateRef.current.surfaceTarget) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const newDist = Math.hypot(dx, dy);
        const diff = pinchDist - newDist;
        pinchDist = newDist;
        let next = stateRef.current.targetLogScale + diff * 0.008;
        if (next >= 8.55) {
          next = 0.45;
          onMultiverseLoop?.();
        } else if (next < 0) {
          next = 0;
        }
        stateRef.current.targetLogScale = next;
        onLogScaleChange(next);
      }
    };
    const handleTouchEnd = () => {
      pinchDist = null;
    };

    // 5. Raycasting Click-to-Inspect
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const handlePointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e) => {
      if (stateRef.current.surfaceTarget) return;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore drags

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const visibleMeshes = clickableMeshes.filter((m) => {
        let p = m.parent;
        while (p) {
          if (!p.visible) return false;
          p = p.parent;
        }
        return true;
      });

      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0) {
        const obj = hits[0].object.userData?.cosmosObject;
        if (obj) {
          onSelectObject(obj);
        }
      }
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('wheel', handleWheel, { passive: false });
    domElem.addEventListener('touchstart', handleTouchStart, { passive: true });
    domElem.addEventListener('touchmove', handleTouchMove, { passive: true });
    domElem.addEventListener('touchend', handleTouchEnd);
    domElem.addEventListener('pointerdown', handlePointerDown);
    domElem.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 6. Main 60 FPS Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const { surfaceTarget: sTarget, autoCruise: cruise } = stateRef.current;

      // Rebuild surface rig if target changed
      if ((sTarget?.id || null) !== currentSurfaceId) {
        currentSurfaceId = sTarget?.id || null;
        rebuildSurfaceRig(sTarget);
        controls.enableZoom = Boolean(sTarget);
        controls.minDistance = 9.5;
        controls.maxDistance = 32;
      }

      if (sTarget) {
        // Surface Inspection Mode
        Object.entries(scaleGroups).forEach(([k, g]) => {
          g.visible = k === 'surface';
        });
        if (surfaceBodyMesh) surfaceBodyMesh.rotation.y += dt * 0.14;
        if (surfaceCloudMesh) surfaceCloudMesh.rotation.y += dt * 0.19;
        bgStars.rotation.y += dt * 0.005;
      } else {
        scaleGroups.surface.visible = false;

        // Auto-Cruise cinematic tour
        if (cruise) {
          let next = stateRef.current.targetLogScale + dt * 0.14;
          if (next >= 8.55) {
            next = 0.45;
            onMultiverseLoop?.();
          }
          stateRef.current.targetLogScale = next;
          onLogScaleChange(next);
          camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.08);
        }

        // Smoothly damp logScale
        stateRef.current.logScale +=
          (stateRef.current.targetLogScale - stateRef.current.logScale) * Math.min(1, dt * 8);
        const s = stateRef.current.logScale;

        // LOD visibility & smooth scale-space mapping per band
        scaleGroups.solar.visible = s < 3.15;
        scaleGroups.neighborhood.visible = s >= 2.8 && s < 4.35;
        scaleGroups.milkyWay.visible = s >= 4.0 && s < 5.55;
        scaleGroups.localGroup.visible = s >= 5.2 && s < 6.55;
        scaleGroups.cosmicWeb.visible = s >= 6.2 && s < 7.55;
        scaleGroups.multiverse.visible = s >= 7.2;

        // Scale-appropriate group scaling so camera feels like continuous logarithmic zoom
        if (scaleGroups.solar.visible) {
          const factor = Math.pow(2.4, 2.0 - s);
          scaleGroups.solar.scale.setScalar(THREE.MathUtils.clamp(factor, 0.15, 3.8));
        }
        if (scaleGroups.neighborhood.visible) {
          const factor = Math.pow(2.3, 3.6 - s);
          scaleGroups.neighborhood.scale.setScalar(THREE.MathUtils.clamp(factor, 0.25, 3.5));
        }
        if (scaleGroups.milkyWay.visible) {
          const factor = Math.pow(2.3, 4.8 - s);
          scaleGroups.milkyWay.scale.setScalar(THREE.MathUtils.clamp(factor, 0.25, 3.5));
          milkyWayPoints.rotation.y = elapsed * 0.025;
        }
        if (scaleGroups.localGroup.visible) {
          const factor = Math.pow(2.3, 5.9 - s);
          scaleGroups.localGroup.scale.setScalar(THREE.MathUtils.clamp(factor, 0.25, 3.5));
        }
        if (scaleGroups.cosmicWeb.visible) {
          const factor = Math.pow(2.3, 6.9 - s);
          scaleGroups.cosmicWeb.scale.setScalar(THREE.MathUtils.clamp(factor, 0.25, 3.5));
          scaleGroups.cosmicWeb.rotation.y = elapsed * 0.015;
        }
        if (scaleGroups.multiverse.visible) {
          const factor = Math.pow(2.4, 7.9 - s);
          scaleGroups.multiverse.scale.setScalar(THREE.MathUtils.clamp(factor, 0.2, 4.0));
          scaleGroups.multiverse.rotation.y = elapsed * 0.02;
        }

        // Gentle orbital & axial animation
        asteroidBelt.rotation.y = elapsed * 0.02;
        kuiperBelt.rotation.y = elapsed * 0.008;

        animatedBodies.forEach(({ obj, group, sphere }) => {
          sphere.rotation.y += dt * 0.22;
          if (obj.visualConfig.orbitRadius > 0 && obj.visualConfig.orbitSpeed) {
            const baseAngle = Math.atan2(obj.coordinates[2], obj.coordinates[0]);
            const angle = baseAngle + elapsed * obj.visualConfig.orbitSpeed * 0.25;
            group.position.x = Math.cos(angle) * obj.visualConfig.orbitRadius;
            group.position.z = Math.sin(angle) * obj.visualConfig.orbitRadius;
          }
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('wheel', handleWheel);
      domElem.removeEventListener('touchstart', handleTouchStart);
      domElem.removeEventListener('touchmove', handleTouchMove);
      domElem.removeEventListener('touchend', handleTouchEnd);
      domElem.removeEventListener('pointerdown', handlePointerDown);
      domElem.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
