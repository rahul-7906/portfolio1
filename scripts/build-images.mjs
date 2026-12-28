// Builds optimized transparent portrait WebP assets + social share card (og-image.jpg)
// from source-assets/rahul-portrait.jpg (which has a clean white background).
// Uses edge-connected BFS flood-fill + soft alpha feathering + subtle color decontamination
// so Rahul's white shirt collar, glasses highlights, and eyes stay 100% solid.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'source-assets/rahul-portrait.jpg';
const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const img = sharp(SRC).rotate();
const { data: rgb, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const total = width * height;

// Helper: measure how "white/near-white" a pixel is (0 = pure white, higher = darker/more colorful)
const whitenessDist = (i) => {
  const r = rgb[i * channels];
  const g = rgb[i * channels + 1];
  const b = rgb[i * channels + 2];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  const lum = (255 - r) * 0.299 + (255 - g) * 0.587 + (255 - b) * 0.114;
  return lum + sat * 1.15;
};

// Flood-fill from outer borders (top, left, right, and bottom corners) through near-white pixels.
const bg = new Uint8Array(total);
const queue = new Int32Array(total);
let head = 0;
let tail = 0;

const THRESH = 44; // catches JPEG compression halos near pure white without eating skin/blazer/hair

const trySeed = (x, y) => {
  const idx = y * width + x;
  if (!bg[idx] && whitenessDist(idx) < THRESH) {
    bg[idx] = 1;
    queue[tail++] = idx;
  }
};

for (let x = 0; x < width; x++) {
  trySeed(x, 0);
  trySeed(x, height - 1);
}
for (let y = 0; y < height; y++) {
  trySeed(0, y);
  trySeed(width - 1, y);
}

while (head < tail) {
  const idx = queue[head++];
  const x = idx % width;
  const y = (idx - x) / width;

  if (x > 0) {
    const n = idx - 1;
    if (!bg[n] && whitenessDist(n) < THRESH) {
      bg[n] = 1;
      queue[tail++] = n;
    }
  }
  if (x < width - 1) {
    const n = idx + 1;
    if (!bg[n] && whitenessDist(n) < THRESH) {
      bg[n] = 1;
      queue[tail++] = n;
    }
  }
  if (y > 0) {
    const n = idx - width;
    if (!bg[n] && whitenessDist(n) < THRESH) {
      bg[n] = 1;
      queue[tail++] = n;
    }
  }
  if (y < height - 1) {
    const n = idx + width;
    if (!bg[n] && whitenessDist(n) < THRESH) {
      bg[n] = 1;
      queue[tail++] = n;
    }
  }
}

// Compute initial alpha mask (0 for background, 255 for foreground)
const rawAlpha = Buffer.alloc(total);
for (let i = 0; i < total; i++) {
  rawAlpha[i] = bg[i] ? 0 : 255;
}

// Smoothly feather the 1-channel alpha mask (explicitly extract channel 0 so libvips never expands to 3ch)
const { data: blurredAlpha, info: alphaInfo } = await sharp(rawAlpha, { raw: { width, height, channels: 1 } })
  .blur(1.15)
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });

if (blurredAlpha.length !== total || alphaInfo.channels !== 1) {
  throw new Error(`Unexpected alpha buffer shape: len=${blurredAlpha.length} expected=${total} ch=${alphaInfo.channels}`);
}

// Apply soft edge curve + subtle RGB decontamination on semi-transparent border pixels
const rgba = Buffer.alloc(total * 4);
for (let i = 0; i < total; i++) {
  let a = blurredAlpha[i];
  if (bg[i]) {
    a = 0;
  } else if (a < 252) {
    a = Math.max(0, Math.min(255, Math.round((a - 50) * 1.45)));
  }

  let r = rgb[i * channels];
  let g = rgb[i * channels + 1];
  let b = rgb[i * channels + 2];

  // Decontaminate white fringe on edge pixels
  if (a > 0 && a < 240) {
    const af = a / 255;
    r = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - af)) / Math.max(af, 0.3))));
    g = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - af)) / Math.max(af, 0.3))));
    b = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - af)) / Math.max(af, 0.3))));
  }

  // Gently soften any bright JPEG halo pixels right next to removed background
  const x = i % width;
  const y = (i - x) / width;
  if (a > 0 && x > 1 && x < width - 2 && y > 1 && y < height - 2) {
    const touchesBg = bg[i - 1] || bg[i + 1] || bg[i - width] || bg[i + width];
    if (touchesBg) {
      const dist = whitenessDist(i);
      if (dist < 105) {
        a = Math.round(a * Math.max(0.15, (dist - 25) / 80));
        r = Math.round(r * 0.68);
        g = Math.round(g * 0.68);
        b = Math.round(b * 0.68);
      }
    }
  }

  rgba[i * 4] = r;
  rgba[i * 4 + 1] = g;
  rgba[i * 4 + 2] = b;
  rgba[i * 4 + 3] = a;
}

// Gentle studio contrast + color grade so the blazer/skin pop crisply on obsidian #07070a
const cutout = await sharp(rgba, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 10 })
  .modulate({ brightness: 0.96, saturation: 1.06 })
  .linear(1.06, -4)
  .png()
  .toBuffer();

for (const w of [1100, 720, 420]) {
  await sharp(cutout)
    .resize({ width: w, withoutEnlargement: w > 960 })
    .webp({ quality: 90, alphaQuality: 95 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on matte obsidian with subtle burnished brass accent
const ogPortrait = await sharp(cutout).resize({ height: 590 }).modulate({ saturation: 0.85, brightness: 0.96 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#0a0a0b' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g" cx="76%" cy="44%" r="48%">
            <stop offset="0" stop-color="#c9a156" stop-opacity="0.16"/>
            <stop offset="1" stop-color="#c9a156" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#g)"/>
        <line x1="72" y1="385" x2="118" y2="385" stroke="#c9a156" stroke-width="2" stroke-opacity="0.8"/>
      </svg>`),
    },
    { input: ogPortrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="256" font-family="Impact, 'Arial Narrow', sans-serif" font-size="96" fill="#f4f3ef" letter-spacing="4">RAHUL</text>
        <text x="72" y="346" font-family="Impact, 'Arial Narrow', sans-serif" font-size="96" fill="#f4f3ef" letter-spacing="4">MELKANI</text>
        <text x="132" y="392" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#e2c27e" letter-spacing="8">THE JOURNEY JUST BEGAN</text>
        <text x="72" y="454" font-family="Helvetica, Arial, sans-serif" font-weight="500" font-size="16" fill="#a3a3ac" letter-spacing="2">WEB &amp; SOFTWARE DEVELOPER • B.TECH CSE 1ST YEAR (2026–2030)</text>
        <text x="72" y="488" font-family="Helvetica, Arial, sans-serif" font-weight="400" font-size="14" fill="#6e6e77" letter-spacing="2">GRAPHIC ERA HILL UNIVERSITY • HALDWANI</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 90 })
  .toFile(`${OUT}/og-image.jpg`);

// Preview composite on dark ink to double-check cutout quality
await sharp({ create: { width: 800, height: 800, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="rg" cx="50%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="800" height="800" fill="url(#rg)"/>
      </svg>`),
    },
    { input: await sharp(cutout).resize({ height: 740 }).png().toBuffer(), gravity: 'south' },
  ])
  .jpeg({ quality: 85 })
  .toFile('source-assets/cutout-preview.jpg');

console.log('images built');
