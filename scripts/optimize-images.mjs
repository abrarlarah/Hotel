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

  await fs.copyFile(LOGO_SOURCE, path.join(OUTPUT_DIR, 'irman-logo.png'));
  console.log('irman-logo.png copied to public/images/irman-logo.png');
}

optimizeAll().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
