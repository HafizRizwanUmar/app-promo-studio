#!/usr/bin/env node
/**
 * Single-bundle batch renderer template for Remotion <Still> store assets.
 * Bundles Webpack ONCE and renders 20+ PNG store assets in a single headless Chromium pass.
 *
 * Copy into `<workspace>/promo-video/render-store-assets.mjs` and populate `ASSETS`.
 */
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUT_ROOT = path.resolve(__dirname, '..', 'store-assets');

// Map Remotion <Still id="..."> to target output path relative to store-assets/
const ASSETS = [
  // Example entries — customize per target platform(s):
  // { id: 'IOS69Slide1',       relPath: 'ios/iphone-6.9/01-hero.png' },
  // { id: 'IOSAppIcon1024',    relPath: 'ios/icon/app-store-icon-1024x1024.png' },
  // { id: 'PlayIcon512',       relPath: 'google-play/icon-512x512.png' },
  // { id: 'PlayFeature1024',   relPath: 'google-play/feature-graphic-1024x500.png' },
  // { id: 'PlayPhoneSlide1',   relPath: 'google-play/phone/01-hero.png' },
  // { id: 'MSDesktopSlide1',   relPath: 'microsoft-store/screenshots/01-hero.png' },
  // { id: 'MSStoreLogo300',    relPath: 'microsoft-store/logos/store-logo-300x300.png' },
];

async function main() {
  if (ASSETS.length === 0) {
    console.error('Populate the ASSETS array with your composition IDs and output paths.');
    process.exit(1);
  }

  console.log('Bundling Remotion project once...');
  const entryPoint = path.resolve(__dirname, 'src', 'index.ts');
  const bundleLocation = await bundle({
    entryPoint,
    publicDir: path.resolve(__dirname, 'public'),
  });

  const compositions = await getCompositions(bundleLocation);
  const compMap = new Map(compositions.map((c) => [c.id, c]));

  for (const item of ASSETS) {
    const comp = compMap.get(item.id);
    if (!comp) {
      throw new Error(`Composition "${item.id}" not found in src/Root.tsx`);
    }
    const outPath = path.join(OUT_ROOT, item.relPath);
    fs.mkdirSync(path.dirname(outPath), {recursive: true});

    console.log(`[${comp.width}x${comp.height}] ${item.id} -> ${item.relPath}`);
    await renderStill({
      composition: comp,
      serveUrl: bundleLocation,
      output: outPath,
      imageFormat: 'png',
    });
  }

  console.log(`Rendered ${ASSETS.length} store assets to ${OUT_ROOT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
