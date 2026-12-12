# App Promo & Store Assets Studio (`app-promo-studio`)

An end-to-end Antigravity plugin for producing studio-grade **promotional & intro videos** and **multi-store visual asset packs** directly from any app codebase — supporting **Windows, macOS, iOS, iPadOS, Android, and Web**.

## Installation

Install directly via the Antigravity CLI:

```bash
agy plugin install https://github.com/HafizRizwanUmar/app-promo-studio
```

Or clone directly into your global plugins folder (`~/.gemini/config/plugins/app-promo-studio`) or workspace plugins folder (`.agents/plugins/app-promo-studio`).

## Included Customizations

### 1. `promo-video-studio` Skill
Builds and renders multi-format Remotion video suites grounded in your app's exact theme, fonts, icons, and screens:
- **16:9 Landscape (`1920x1080` & `3840x2160`)**: Microsoft Store Trailer, Google Play / YouTube Promo, Mac App Store, Product Hunt, Landing Pages
- **Apple App Store Previews (iOS & iPadOS)**: Portrait (`886x1920`, `1080x1920`, `1200x1600`) & Landscape (`1920x886`, `1600x1200`), 15–30s H.264 `.mp4` with required stereo audio track
- **9:16 Vertical Social (`1080x1920`)**: TikTok, Instagram Reels, YouTube Shorts
- **1:1 Square (`1080x1080`) & 4:5 Feed (`1080x1350`)**: LinkedIn, X/Twitter, Instagram Feed
- **Looping GIF & WebM (`1280x720`)**: GitHub READMEs & documentation
- **Procedural Audio & Captions**: Bundled zero-dependency Node WAV soundtrack + UI SFX synthesizer and `.srt` / `.vtt` subtitle generator

### 2. `store-assets-studio` Skill
Generates batch-rendered, dimension-verified static store graphics and bulk-import metadata:
- **Apple App Store (iOS, iPadOS, macOS)**: iPhone 6.9" (`1320x2868`), iPhone 6.5" (`1284x2778`), iPad 13" (`2064x2752`), Mac (`2880x1800` 16:10), and opaque `1024x1024` App Store Icon
- **Google Play Store (Android)**: `512x512` Hi-Res Icon, `1024x500` Feature Graphic, Phone (`1080x1920`), 7" & 10" Tablet (`1200x1920` / `1920x1200`), and Android TV (`1280x720`) screenshots
- **Microsoft Store (Partner Center)**: Desktop Screenshots (`1920x1080`), Store Logos (`300x300`, `1080x1080`, `720x1080`, `150x150`, `71x71`), Clean Super Hero (`1920x1080`), Titled Hero, `2400x1200` Banner, Supplemental Tiles (`1000x800`, `584x800`, `358x358`, `414x180`), Trailer Thumbnail, and pre-filled `listingData-*.csv`
- **Web & Launch Packs**: Open Graph (`1200x630`), Product Hunt Gallery (`1270x760`), GitHub Social Preview (`1280x640`)

### 3. Always-On Quality Guardrails (`rules/AGENTS.md`)
Ensures every asset matches the real app's codebase, passes automated dimension & alpha-channel checks, and undergoes visual inspection to eliminate clipping or overlap.
