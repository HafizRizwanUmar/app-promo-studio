---
name: promo-video-studio
description: >-
  End-to-end runbook for designing, scaffolding, scoring, and rendering multi-format
  app intro videos, promotional trailers, iOS App Store Previews, Google Play trailers,
  Microsoft Store trailers, 9:16 Reels/Shorts/TikTok videos, 1:1 social videos, and
  looping GIF/WebM demos using Remotion. Activate whenever the user asks to create,
  edit, expand, or re-format a promo video, intro video, app preview, or product tour
  for any desktop, mobile (iOS/iPadOS/Android), or web application.
---

# Promo Video Studio

Create studio-grade, codebase-authentic promotional and intro videos across **Desktop (Windows/macOS)**, **Mobile (iOS, iPadOS, Android)**, and **Social/Web** formats using Remotion (React + TypeScript + headless Chromium + FFmpeg).

---

## Phase 1: Codebase Brand & Feature Discovery

Before writing any Remotion code, extract the exact visual identity and real feature set from the workspace:

1. **Detect Stack & Target Platforms**:
   - **Flutter**: Read `pubspec.yaml` (`name`, `msix_config`, `flutter.assets`, `flutter.fonts`), `lib/theme.dart` (or theme provider), `lib/l10n/*.arb`, `STORE_LISTING.md`, and `lib/screens/*.dart`. Check `ios/`, `android/`, `windows/`, `macos/` folders.
   - **React Native / Expo**: Read `app.json` / `app.config.ts`, `package.json`, theme tokens, and screen components.
   - **Native iOS (SwiftUI / UIKit)**: Read `*.xcodeproj`, `Info.plist` (`CFBundleDisplayName`), `Assets.xcassets` (`AppIcon`, `AccentColor`), and SwiftUI views.
   - **Native Android (Jetpack Compose / XML)**: Read `build.gradle(.kts)`, `AndroidManifest.xml`, `ui/theme/Color.kt` or `res/values/colors.xml`, and `res/values/strings.xml`.
   - **Desktop / Web (Electron / Tauri / Next.js / Vite)**: Read `package.json`, `tauri.conf.json`, Tailwind/CSS tokens, and routes.
2. **Extract Authentic Assets**:
   - Copy real app icons, logos, `.ttf`/`.otf`/`.woff2` fonts, and product images/illustrations into `promo-video/public/` (`public/fonts/`, `public/images/`, `public/audio/`).
   - Record exact hex colors (`bg`, `surface`, `surface2`, `border`, `primary`, `accent`, `text`, `muted`, `success`, `warning`), exact app title casing, publisher name, and 3–5 hero workflows.
   - **Never invent features, currencies, tabs, or pricing models** not present in the codebase or store listing docs.

---

## Phase 2: Select Target Formats & Specs

Read [references/video-formats-and-specs.md](./references/video-formats-and-specs.md) for exact resolutions, frame rates, codecs, duration caps, and store certification rules.

Standard multi-format suite to offer or build:
- **`16:9` Master Landscape (`1920x1080`, 30fps, 30s MP4)** — Microsoft Store Trailer, Google Play YouTube Promo, Product Hunt, Website Hero (`--scale=2` yields `3840x2160` 4K).
- **`9:16` Vertical Social (`1080x1920`, 30fps, 15–30s MP4)** — TikTok, Instagram Reels, YouTube Shorts.
- **`iOS App Preview` (`886x1920` or `1080x1920` iPhone Portrait; `1200x1600` iPad Portrait, 30fps, 15–30s MP4)** — Strictly follows Apple App Store Connect rules (in-app UI footage/motion focus, mandatory stereo AAC audio track, 15s min / 30s max).
- **`1:1` Square Social (`1080x1080`, 30fps, 15–30s MP4)** — LinkedIn, X (Twitter), Instagram Feed.
- **`Looping Demo` (`1280x720`, 24fps, 8–12s `.webm` or `.gif`)** — GitHub `README.md` & documentation.

If the user says *"create promo videos in all formats"*, register separate Remotion `<Composition>` entries in `src/Root.tsx` sharing responsive scene components parameterized by `useVideoConfig()` (`width`, `height`, aspect ratio mode `'landscape' | 'vertical' | 'square' | 'ios-preview'`).

---

## Phase 3: Scaffold or Reuse `promo-video/`

1. If `promo-video/` already exists in the workspace, reuse its `node_modules` and `package.json` rather than reinstalling from scratch.
2. Otherwise, initialize `promo-video/` with:
   - `remotion`, `@remotion/cli`, `@remotion/bundler`, `@remotion/renderer`, `react`, `react-dom`, `typescript`, `@types/react` (pin matching exact Remotion versions, e.g. `4.0.286`, without `^` caret prefixes as required by Remotion).
3. Load local `@font-face` rules via `staticFile('fonts/...')` so headless Chromium renders exact brand typography offline without network flakiness. Include system CJK/Indic/Arabic fallback stacks (`'Segoe UI', 'Nirmala UI', 'Microsoft YaHei', 'Yu Gothic UI', sans-serif`) whenever showcasing multilingual features.

---

## Phase 4: Build Responsive Device Frames, Scenes & Audio

1. **Device Frames**: Read [references/device-frames-and-scaffolds.md](./references/device-frames-and-scaffolds.md) for drop-in React components:
   - `IPhoneProFrame` (Titanium bezel, Dynamic Island, status bar, home indicator)
   - `IPadProFrame` (13" narrow-bezel tablet frame)
   - `AndroidFlagshipFrame` (Punch-hole camera, Material status bar & gesture pill)
   - `Windows11WindowFrame` (Custom titlebar, live badge, minimize/maximize/close)
   - `MacOSWindowFrame` (Traffic lights, unified toolbar, vibrancy border)
   - Note: For **Apple App Store `iOS App Preview`** compositions (`AppPreview-iOS`), render full-bleed UI screens (or Apple-compliant UI motion) rather than angled 3D marketing phones, as App Store review rejects external marketing frames in App Preview slots (save 3D iPhone frames for `Reels-9x16`, `Promo-16x9`, and static screenshots!).
2. **5-Act Storyboard & Choreography**: Read [references/scene-blueprints-and-audio.md](./references/scene-blueprints-and-audio.md) for spring physics (`spring()` + `interpolate()`), staggered reveals, animated count-ups, SVG chart draws, and responsive layout switching (`isVertical = height > width`, `isSquare = width === height`).
3. **Synced Soundtrack & UI SFX**:
   - Run the bundled zero-dependency audio synthesizer [scripts/generate-ambient-audio.mjs](./scripts/generate-ambient-audio.mjs) (customizing tempo, root key/mood, duration, and frame-exact UI click/chime timestamps) to output `public/audio/soundtrack.wav`.
   - Mount `<Audio src={staticFile('audio/soundtrack.wav')} />` at the root composition. This also satisfies Apple App Store Connect's requirement that every uploaded `.mp4`/`.mov` contains a valid stereo audio track.
4. **Closed Captions (`.srt` & `.vtt`)**:
   - Export matching `.srt` and `.vtt` subtitle files alongside rendered videos (ready for Microsoft Partner Center `TrailerClosedCaption1`, YouTube, and LinkedIn autoplay).

---

## Phase 5: Visual Verification & Multi-Format Render

1. **Pre-Render Frame Audit (Mandatory)**:
   - Before rendering full 900-frame videos, render 1 representative still frame from each scene (e.g., frames `60`, `220`, `420`, `620`, `820`) across each aspect ratio (`16:9` and `9:16`) using `npx remotion still` or `@remotion/renderer`.
   - Inspect those PNGs with `read_file` to verify zero text overflow, zero overlapping popovers, high contrast, and crisp safe-zone margins. Fix any layout issue before video encoding.
2. **Encode Final Videos**:
   - Render H.264 MP4s (`--codec=h264 --pixel-format=yuv420p --audio-codec=aac`) into `promo-video/out/` (or `store-assets/videos/`):
     - `npx remotion render src/index.ts Promo16x9 out/app-promo-1920x1080.mp4`
     - `npx remotion render src/index.ts Reels9x16 out/app-reels-1080x1920.mp4`
     - `npx remotion render src/index.ts Square1x1 out/app-square-1080x1080.mp4`
     - `npx remotion render src/index.ts IOSAppPreview out/ios-app-preview-886x1920.mp4`
   - For README loops: `npx remotion render src/index.ts ReadmeLoop out/demo-loop.webm --codec=vp8` (or `--codec=gif`).
3. **Verify Output Files**:
   - Confirm non-zero file sizes, exact pixel dimensions, duration within platform limits (e.g. ≤ 30s for App Store Preview, < 60s recommended for Microsoft Store), and provide clickable `file:///` links to all generated videos and caption files.
