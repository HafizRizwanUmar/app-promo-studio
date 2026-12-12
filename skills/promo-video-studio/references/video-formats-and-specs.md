# Video Formats & Store Trailer Specifications

Exact video requirements across app stores and social channels. Always use `--codec=h264` with `yuv420p` pixel format and `aac` stereo audio (`44.1 kHz` or `48 kHz`) for universal compatibility.

---

## 1. App Store Video Formats

### Apple App Store Connect — App Previews (iOS, iPadOS, macOS)
- **Duration**: Minimum **15 seconds**, Maximum **30 seconds** (`450` to `900` frames at `30 fps`). Videos outside `15.0s–30.0s` are rejected immediately on upload.
- **Frame Rate**: `30 fps` recommended (max `30 fps` in App Store Connect).
- **Audio Track (CRITICAL)**: **Mandatory stereo AAC audio track** (`2 channels, 44.1/48 kHz`). Even if silent or ambient, an MP4/MOV without an audio stream fails App Store Connect validation (`ERROR ITMS-90396` / media validation error).
- **Exact Accepted Resolutions**:
  - **iPhone 6.9" / 6.7" / 6.5" Portrait**: `886 x 1920` (9:19.5 native App Preview spec)
  - **iPhone 6.9" / 6.7" / 6.5" Landscape**: `1920 x 886`
  - **iPhone 5.5" (Legacy 16:9 Portrait/Landscape)**: `1080 x 1920` or `1920 x 1080`
  - **iPad Pro 13" / 12.9" Portrait**: `1200 x 1600` (3:4)
  - **iPad Pro 13" / 12.9" Landscape**: `1600 x 1200` (4:3)
  - **macOS App Preview**: `1920 x 1080` (16:9)
- **Apple Review Content Rule**: App Previews must showcase actual in-app UI experience (full-screen or clean UI transitions with subtle caption banners). Avoid floating 3D angled phones, live-action hands, or pricing/trial claims ("Free 3-day trial") inside the iOS App Preview video itself, as pricing varies by region and Apple rejects time-sensitive/price claims in App Previews.

### Microsoft Store (Partner Center — Trailers)
- **Resolution**: `1920 x 1080` (16:9 Full HD).
- **Format**: `.mp4` or `.mov` (H.264 + AAC), max **2 GB**.
- **Duration**: Recommended **30 to 60 seconds**.
- **Companion Assets**:
  - `TrailerThumbnail1`: `1920 x 1080` `.png` thumbnail image.
  - `TrailerClosedCaption1`: `.vtt` or `.srt` closed-captions file.
  - `TrailerTitle1`: Plain-text title (e.g., `<App Name> — Official Product Tour`).

### Google Play Console (Promo Video)
- **Delivery**: Hosted via YouTube URL (unlisted or public, non-monetized, no age restriction, landscape **16:9**).
- **Resolution**: `1920 x 1080` or `3840 x 2160` (`30` or `60 fps`), **30–45 seconds** ideal because Google Play autoplays the first **30 seconds** muted at the top of the store listing!
- **Design Tip**: Because Google Play autoplays muted, bold top/side kinetic typography callouts are essential so the value proposition is clear without sound.

---

## 2. Social, Marketing & Web Formats

| Format ID | Dimensions | Aspect | FPS | Recommended Length | Target Channels |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `Promo16x9` | `1920 x 1080` | `16:9` | `30` | `30s – 45s` | Microsoft Store, Google Play (YouTube), Product Hunt, Website Hero |
| `Promo4K` | `3840 x 2160` | `16:9` | `30/60` | `30s – 45s` | High-DPI YouTube / Press Kit (`render` with `--scale=2` on `1920x1080`) |
| `Reels9x16` | `1080 x 1920` | `9:16` | `30` | `15s – 30s` | YouTube Shorts, Instagram Reels, TikTok (keep bottom `240px` & right `140px` clear of platform UI overlays!) |
| `Square1x1` | `1080 x 1080` | `1:1` | `30` | `15s – 30s` | LinkedIn Feed, X (Twitter), Instagram Grid |
| `Feed4x5` | `1080 x 1350` | `4:5` | `30` | `15s – 30s` | High-attention Mobile Feed Ads (Meta, LinkedIn Mobile) |
| `ReadmeLoop` | `1280 x 720` | `16:9` | `24` | `8s – 12s` | Seamless loop (`.webm` / `.gif`) for GitHub `README.md` & docs |

---

## 3. Safe Zones Quick Reference

- **9:16 Reels / Shorts / TikTok (`1080 x 1920`)**:
  - Top safe padding: `150px`
  - Bottom safe padding: `260px` (caption/account/music ticker sits here)
  - Right safe padding: `130px` (like/comment/share buttons sit here)
  - Left safe padding: `64px`
- **16:9 Landscape (`1920 x 1080`)**:
  - Outer title-safe margin: `80px` horizontal, `48px` vertical.
