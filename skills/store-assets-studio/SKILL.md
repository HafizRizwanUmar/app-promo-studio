---
name: store-assets-studio
description: >-
  End-to-end runbook for designing, batch-rendering, dimension-verifying, and packaging
  complete store listing visual assets (screenshots, app icons, feature graphics, hero
  banners, box art, trailer thumbnails, social cards, and store bulk-import CSVs) for
  Apple App Store (iOS, iPadOS, macOS), Google Play Store (Android, Tablet, TV),
  Microsoft Store (Partner Center), Product Hunt, and Open Graph. Activate whenever
  the user asks to create store assets, screenshots, store icons, feature graphics,
  promotional banners, or launch graphics for any desktop, mobile, or web app.
---

# Store Assets Studio

Produce studio-grade, pixel-exact store listing packs across **Apple App Store (iOS / iPadOS / macOS)**, **Google Play Store**, **Microsoft Store (Partner Center)**, and **Web / Social Launch Kits** in a single fast Remotion `<Still>` batch pass.

---

## Phase 1: Target Store & Codebase Audit

1. **Identify Target Stores**:
   - Check project files to see which platforms exist or were requested:
     - `listingData-*.csv`, `STORE_LISTING.md`, `msix_config`, `windows/` → **Microsoft Store (Partner Center)**
     - `ios/`, `*.xcodeproj`, `Runner.xcworkspace`, `Fastfile` → **Apple App Store (iOS & iPadOS)**
     - `macos/` → **Mac App Store**
     - `android/`, `build.gradle*` → **Google Play Store**
     - `web/`, `next.config.*`, `README.md` → **Web / Product Hunt / GitHub Social Preview**
   - If the user asks for *"all store assets"* without specifying a store, generate the primary target store(s) evident in the repo; if they ask for mobile/cross-platform packs, include iOS + Google Play + Desktop subfolders under `store-assets/`.
2. **Extract Real Brand & UI Details**:
   - Pull exact app name, publisher name, palette hex tokens, `.ttf`/`.otf` fonts, app icon, and real feature screens from the codebase.
   - Never fabricate features, pricing, or fake third-party logos.

---

## Phase 2: Exact Store Specifications & Rejection Guardrails

Read [references/store-dimensions-matrix.md](./references/store-dimensions-matrix.md) for the complete pixel-dimension matrix and platform certification rules. Critical non-negotiables:

- **Apple App Store (`store-assets/ios/` & `store-assets/macos/`)**:
  - **iPhone 6.9" Screenshots**: `1320 x 2868` (Portrait) or `2868 x 1320` (Landscape) — scales automatically in App Store Connect to smaller 6.7"/6.1" sizes! (Also support 6.5" `1284 x 2778` if requested).
  - **iPad Pro 13" Screenshots**: `2064 x 2752` (Portrait) or `2752 x 2064` (Landscape).
  - **Mac App Store Screenshots**: `2880 x 1800` (strict `16:10` ratio!).
  - **App Store Icon (`1024 x 1024` PNG)**: **MUST be 24-bit RGB opaque with ZERO alpha channel / transparency** (Apple rejects 32-bit RGBA icons!). Convert/flatten RGBA output to 24-bit RGB (`Format24bppRgb` / opaque canvas without alpha) and verify with `verify-dimensions.ps1`.
- **Google Play Store (`store-assets/google-play/`)**:
  - **Hi-Res Icon**: `512 x 512` PNG (< 1024 KB, full-bleed square — Google Play dynamically applies rounded corners, so **do not** bake transparent rounded outer corners!).
  - **Feature Graphic**: `1024 x 500` PNG (opaque, keep critical title & logo inside central safe area `824 x 380`).
  - **Phone Screenshots**: `1080 x 1920` PNG (4–8 screenshots, 9:16).
  - **7" & 10" Tablet Screenshots**: `1200 x 1920` (Portrait) or `1920 x 1200` (Landscape).
- **Microsoft Store (`store-assets/microsoft-store/` or `store-assets/`)**:
  - **Desktop Screenshots**: `1920 x 1080` PNG (4–6+ flat, razor-sharp screenshots — avoid heavy 3D tilt on text-dense desktop UIs so subpixel glyphs stay crisp).
  - **Store Logos**: `300 x 300` (App Tile), `1080 x 1080` (1:1 Box Art), `720 x 1080` (2:3 Poster Art), `150 x 150` & `71 x 71` overrides.
  - **Promotional Art**: `1920 x 1080` **Clean Super Hero Art** (text-free key visual so Microsoft Store's dynamic title/CTA overlay does not clash!), `1920 x 1080` Titled Hero, `2400 x 1200` Wide Banner, `1080 x 1080` Featured, `1000 x 800`, `584 x 800`, `358 x 358`, `414 x 180`, plus `1920 x 1080` Trailer Thumbnail.

---

## Phase 3: Build `<Still>` Compositions & Single-Bundle Batch Renderer

1. Read [references/mobile-and-desktop-templates.md](./references/mobile-and-desktop-templates.md) for modular `<Still>` composition layouts (iPhone Dynamic Island framed screenshots, panoramic split screenshots, Android flagship cards, Desktop crisp windows, and full-bleed icons/banners).
2. Register all `<Still>` compositions inside `<Folder>` groups in `promo-video/src/Root.tsx`.
3. **Never spawn `npx remotion still` 20 separate times** (which re-bundles Webpack 20 times). Instead, copy and adapt [scripts/batch-render-stills.mjs](./scripts/batch-render-stills.mjs) into `promo-video/render-store-assets.mjs` so `@remotion/bundler` bundles **once** and `@remotion/renderer`'s `renderStill()` renders all 15–30 PNGs in ~25 seconds!
4. Add `"render:assets": "node render-store-assets.mjs"` to `promo-video/package.json`.

---

## Phase 4: Automated Validation, Visual QA & Metadata Packaging

1. **Automated Dimension & Alpha Audit**:
   - Run [scripts/verify-dimensions.ps1](./scripts/verify-dimensions.ps1) against `store-assets/` to verify exact `Width x Height`, file size caps, and 24-bit opaque RGB compliance for `1024x1024` iOS icons.
2. **Mandatory Visual Inspection (`read_file`)**:
   - Inspect rendered screenshots, icons, and banners directly via `read_file`.
   - Check specifically for:
     - Pop-out cards or badges overlapping underlying numbers/labels
     - Multilingual script rendering (Arabic/Urdu RTL, Bengali, CJK, Cyrillic)
     - Icon contrast on both light and dark store backgrounds
   - Immediately adjust coordinates and re-render any asset with even minor overlap or clipping.
3. **Upload Guide & Bulk-Import CSVs**:
   - Generate `store-assets/README.md` mapping every file to its exact store console upload slot, resolution, and ready-to-paste localized captions (≤ 200 chars for Microsoft Store; ≤ 30 chars title / ≤ 80 chars short description for Google Play; ≤ 30 chars title / ≤ 30 chars subtitle / 100 chars keywords for Apple App Store).
   - If a Microsoft Partner Center `listingData-*.csv` exists in the repo, generate a pre-populated `store-assets/listingData-<ID>-with-assets.csv` with relative paths and captions filled in (preserving the original CSV untouched).
