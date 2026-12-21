import * as THREE from 'three';

const textureCache = new Map();

// Fast deterministic hash & 2D value noise for procedural terrain
function hash2(x, y, seed = 1337) {
  let n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, seed = 1, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * smoothNoise(x * freq, y * freq, seed + i * 19);
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function lerpColor(c1, c2, t) {
  const k = Math.max(0, Math.min(1, t));
  return {
    r: Math.round(c1.r + (c2.r - c1.r) * k),
    g: Math.round(c1.g + (c2.g - c1.g) * k),
    b: Math.round(c1.b + (c2.b - c1.b) * k),
  };
}

/**
 * Generates a procedural equirectangular planet/star/nebula texture.
 */
export function createProceduralTexture(visualConfig, id = 'body', highDetail = false) {
  const width = highDetail ? 512 : 256;
  const height = highDetail ? 256 : 128;
  const cacheKey = `${id}-${visualConfig.textureType}-${highDetail ? 'hd' : 'sd'}`;

  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  const base = hexToRgb(visualConfig.baseColor || '#38bdf8');
  const sec = hexToRgb(visualConfig.secondaryColor || '#1e293b');
  const seed = id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 17);

  for (let y = 0; y < height; y++) {
    const v = y / height;
    const lat = Math.abs(v - 0.5) * 2; // 0 at equator, 1 at poles

    for (let x = 0; x < width; x++) {
      const u = x / width;
      const idx = (y * width + x) * 4;

      // Seamless horizontal wrapping via cylindrical projection
      const angle = u * Math.PI * 2;
      const nx = Math.cos(angle) * 2.2 + 4.0;
      const nz = Math.sin(angle) * 2.2 + 4.0;
      const ny = v * 4.4;

      let col = base;

      if (visualConfig.textureType === 'gas_giant') {
        const turb = fbm(nx * 1.4, ny * 2.2 + nz * 0.4, seed, 4);
        const band = Math.sin(v * Math.PI * 13 + turb * 3.8) * 0.5 + 0.5;
        const storm = Math.exp(-((u - 0.62) ** 2 * 48 + (v - 0.62) ** 2 * 140));
        col = lerpColor(sec, base, band * 0.85 + turb * 0.15);
        if (storm > 0.12) {
          col = lerpColor(col, { r: 224, g: 98, b: 62 }, Math.min(1, storm * 1.3));
        }
      } else if (visualConfig.textureType === 'volcanic') {
        const n = fbm(nx * 2.4, ny * 2.4 + nz * 0.8, seed, 4);
        const crack = Math.abs(n - 0.5) * 2;
        if (crack < 0.16) {
          // Glowing magma fissures
          col = lerpColor({ r: 255, g: 220, b: 90 }, { r: 249, g: 72, b: 22 }, crack / 0.16);
        } else {
          col = lerpColor(sec, base, Math.min(1, (crack - 0.16) * 1.2));
        }
      } else if (visualConfig.textureType === 'ice') {
        const n = fbm(nx * 2.0, ny * 2.5 + nz * 0.7, seed, 4);
        const lineae = Math.abs(Math.sin((nx + ny) * 5.2 + n * 4.5));
        const t = n * 0.65 + (lineae < 0.08 ? 0.35 : 0);
        col = lerpColor(base, sec, lineae < 0.08 ? 0.8 : t * 0.5);
        if (lat > 0.82) {
          col = lerpColor(col, { r: 240, g: 248, b: 255 }, (lat - 0.82) * 5);
        }
      } else if (visualConfig.textureType === 'star') {
        const gran = fbm(nx * 4.2, ny * 4.2 + nz * 1.2, seed, 4);
        const flare = Math.pow(gran, 1.5);
        col = lerpColor(base, sec, flare);
      } else if (visualConfig.textureType === 'blackhole') {
        const swirl = fbm(nx * 3.0, ny * 3.0, seed, 3);
        col = lerpColor(base, sec, swirl * 0.6);
      } else {
        // Terrestrial (rocky / Earth-like / cratered)
        const n = fbm(nx * 1.8, ny * 2.1 + nz * 0.8, seed, highDetail ? 5 : 4);
        if (visualConfig.isEarth) {
          if (lat > 0.84 - n * 0.08) {
            col = { r: 240, g: 246, b: 255 }; // Polar ice
          } else if (n < 0.49) {
            // Ocean depth
            col = lerpColor({ r: 10, g: 45, b: 120 }, { r: 30, g: 120, b: 215 }, n / 0.49);
          } else {
            // Continents + mountains
            col = lerpColor({ r: 44, g: 148, b: 86 }, { r: 168, g: 142, b: 96 }, (n - 0.49) / 0.51);
          }
        } else {
          const crater = Math.sin(n * 24) * 0.12;
          col = lerpColor(sec, base, Math.max(0, Math.min(1, n + crater)));
          if (lat > 0.88) {
            col = lerpColor(col, { r: 226, g: 232, b: 240 }, (lat - 0.88) * 6);
          }
        }
      }

      data[idx] = col.r;
      data[idx + 1] = col.g;
      data[idx + 2] = col.b;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a wispy translucent cloud layer texture for surface inspection mode.
 */
export function createCloudTexture(seed = 42) {
  const key = `clouds-${seed}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const width = 256;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  for (let y = 0; y < height; y++) {
    const v = y / height;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const angle = u * Math.PI * 2;
      const nx = Math.cos(angle) * 2.5 + 5.0;
      const nz = Math.sin(angle) * 2.5 + 5.0;
      const n = fbm(nx * 1.9, v * 4.5 + nz * 0.6, seed, 4);
      const alpha = n > 0.48 ? Math.min(220, Math.floor((n - 0.48) * 540)) : 0;
      const idx = (y * width + x) * 4;
      data[idx] = 245;
      data[idx + 1] = 250;
      data[idx + 2] = 255;
      data[idx + 3] = alpha;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates concentric planetary ring texture (Saturn, Uranus, Accretion Disks).
 */
export function createRingTexture(ringColor = '#d8c398', isAccretion = false) {
  const key = `ring-${ringColor}-${isAccretion}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const rgb = hexToRgb(ringColor);

  for (let x = 0; x < size; x++) {
    const t = x / size;
    let alpha = 0;
    if (t > 0.15 && t < 0.96) {
      if (isAccretion) {
        alpha = Math.sin(((t - 0.15) / 0.81) * Math.PI) * (0.65 + 0.35 * Math.sin(t * 48));
      } else {
        // Cassini division gap around 0.64–0.69
        const cassini = t > 0.63 && t < 0.69 ? 0.08 : 1.0;
        const bands = 0.55 + 0.45 * Math.sin(t * 72) * Math.cos(t * 23);
        const edgeFade = Math.sin(((t - 0.15) / 0.81) * Math.PI);
        alpha = Math.max(0, Math.min(1, cassini * bands * edgeFade * 0.9));
      }
    }
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(3)})`;
    ctx.fillRect(x, 0, 1, 32);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a soft radial additive-blended glow sprite texture.
 */
export function createGlowSpriteTexture(colorHex = '#ffffff') {
  const key = `glow-${colorHex}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rgb = hexToRgb(colorHex);

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(255, 255, 255, 1)`);
  grad.addColorStop(0.22, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.85)`);
  grad.addColorStop(0.55, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25)`);
  grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
