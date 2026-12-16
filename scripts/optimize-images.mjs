import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = path.resolve(process.cwd(), 'images');
const OUTPUT_DIR = path.resolve(process.cwd(), 'public', 'images');
const LOGO_SOURCE = path.resolve(process.cwd(), 'IRman Logo.png');

const IMAGE_MANIFEST = [
  { source: 'hotel front look.jpeg', slug: 'hotel-exterior', maxWidth: 1920 },
  { source: 'hotel reception.jpeg', slug: 'hotel-reception', maxWidth: 1440 },
  { source: 'hotel lobby.jpeg', slug: 'hotel-corridor', maxWidth: 1440 },
  { source: 'hotel dinning area.jpeg', slug: 'hotel-restaurant', maxWidth: 1600 },
  { source: 'hotel washroom.jpeg', slug: 'hotel-bathroom', maxWidth: 1440 },
  { source: 'bedrooms__-.jpeg', slug: 'room-pine-view', maxWidth: 1440 },
  { source: 'bedrooms-.jpeg', slug: 'room-timber-truss', maxWidth: 1440 },
  { source: 'bedrooms.jpeg', slug: 'room-contemporary', maxWidth: 1440 },
  { source: 'bedrooms__=.jpeg', slug: 'room-snow-vista', maxWidth: 1920 },
  { source: 'bedroomss.jpeg', slug: 'room-mirror-lounge', maxWidth: 1440 },
  { source: 'bedrooms__.jpeg', slug: 'room-timber-console', maxWidth: 1440 },
  { source: 'bedrooms__--.jpeg', slug: 'room-timber-angle', maxWidth: 1440 },
];

/**
 * Converts solid white background in IRman Logo.png into clean anti-aliased transparency
 * with white-halo decontamination, plus generates a light-ink variant for dark backgrounds.
 */
async function buildTransparentLogos() {
  const { data, info } = await sharp(LOGO_SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const darkBgData = Buffer.from(data);
  const lightInkData = Buffer.from(data);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const chroma = maxC - minC;

    // Pure / near-white neutral pixels become fully transparent
    if (minC >= 242 && chroma <= 18) {
      darkBgData[i + 3] = 0;
      lightInkData[i + 3] = 0;
      continue;
    }

    // Smooth anti-aliased transition band between solid ink and white background
    let alpha = 255;
    if (minC > 165 && chroma < 60) {
      const t = (242 - minC) / (242 - 165);
      alpha = Math.max(0, Math.min(255, Math.round(t * 255)));
    }

    if (alpha === 0) {
      darkBgData[i + 3] = 0;
      lightInkData[i + 3] = 0;
      continue;
    }

    // Un-premultiply white halo from semi-transparent edge pixels
    const aNorm = alpha / 255;
    const fgR = Math.max(0, Math.min(255, Math.round((r - (1 - aNorm) * 255) / aNorm)));
    const fgG = Math.max(0, Math.min(255, Math.round((g - (1 - aNorm) * 255) / aNorm)));
    const fgB = Math.max(0, Math.min(255, Math.round((b - (1 - aNorm) * 255) / aNorm)));

    darkBgData[i] = fgR;
    darkBgData[i + 1] = fgG;
    darkBgData[i + 2] = fgB;
    darkBgData[i + 3] = alpha;

    // For dark forest backgrounds: preserve warm orange chinar/maple leaf colors,
    // shift dark navy ink pixels to Warm Ivory (#F8F6F0)
    const isWarmLeaf = fgR > fgB + 45 && fgR > 130;
    if (isWarmLeaf) {
      lightInkData[i] = fgR;
      lightInkData[i + 1] = fgG;
      lightInkData[i + 2] = fgB;
    } else {
      lightInkData[i] = 248;
      lightInkData[i + 1] = 246;
      lightInkData[i + 2] = 240;
    }
    lightInkData[i + 3] = alpha;
  }

  const rawMeta = {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  };

  await sharp(darkBgData, rawMeta)
    .trim({ threshold: 5 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUTPUT_DIR, 'irman-logo.png'));

  await sharp(lightInkData, rawMeta)
    .trim({ threshold: 5 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUTPUT_DIR, 'irman-logo-light.png'));

  console.log('Generated transparent irman-logo.png and irman-logo-light.png');
}

async function optimizeAll() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  for (const item of IMAGE_MANIFEST) {
    const inputPath = path.join(SOURCE_DIR, item.source);
    const webpOut = path.join(OUTPUT_DIR, `${item.slug}.webp`);
    const jpgOut = path.join(OUTPUT_DIR, `${item.slug}.jpg`);

    const pipeline = sharp(inputPath)
      .rotate()
      .resize({
        width: item.maxWidth,
        withoutEnlargement: true,
        fit: 'inside',
      });

    await pipeline
      .clone()
      .webp({ quality: 84, effort: 5 })
      .toFile(webpOut);

    await pipeline
      .clone()
      .jpeg({ quality: 84, progressive: true, mozjpeg: true })
      .toFile(jpgOut);

    const [srcStat, webpStat, jpgStat] = await Promise.all([
      fs.stat(inputPath),
      fs.stat(webpOut),
      fs.stat(jpgOut),
    ]);

    console.log(
      `${item.slug}: ${(srcStat.size / 1024).toFixed(0)}KB -> WebP ${(webpStat.size / 1024).toFixed(0)}KB / JPG ${(jpgStat.size / 1024).toFixed(0)}KB`
    );
  }

  await buildTransparentLogos();
}

optimizeAll().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
