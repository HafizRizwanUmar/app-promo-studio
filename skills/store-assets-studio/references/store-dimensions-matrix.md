# Complete Multi-Store Asset Dimensions & Certification Matrix

---

## 1. Apple App Store Connect (iOS, iPadOS, macOS)

| Asset Slot | Exact Dimensions (px) | Aspect | Format & Strict Rules |
| :--- | :---: | :---: | :--- |
| **App Store Icon** | `1024 x 1024` | `1:1` | **24-bit opaque PNG (NO alpha channel / transparency!)**, sRGB, full-bleed square (Apple masks corners automatically). |
| **iPhone 6.9" Display** *(Primary — scales to 6.7"/6.1")* | `1320 x 2868` (Portrait)<br>`2868 x 1320` (Landscape) | `~9:19.5` | PNG or JPEG, RGB, 1–10 screenshots (4–6 recommended). Also accepts `1290 x 2796`. |
| **iPhone 6.5" Display** *(Fallback)* | `1284 x 2778` or `1242 x 2688` | `~9:19.5` | PNG or JPEG, RGB, no alpha transparency. |
| **iPhone 5.5" Display** *(Legacy 16:9)* | `1242 x 2208` | `9:16` | Optional if 6.9"/6.5" auto-scaling is enabled in App Store Connect. |
| **iPad Pro 13" Display** *(Primary — scales to 11")* | `2064 x 2752` (Portrait)<br>`2752 x 2064` (Landscape) | `3:4` / `4:3` | PNG or JPEG, RGB, no alpha transparency. Also accepts `2048 x 2732`. |
| **Mac App Store Desktop** | `2880 x 1800` *(or `2560 x 1600`, `1440 x 900`)* | **`16:10`** | **Strict 16:10 aspect ratio!** (`1920x1080` 16:9 is rejected by Mac App Store!). |

> **Apple Alpha Trap**: Headless Chromium `renderStill()` outputs 32-bit `Format32bppArgb` PNGs by default. For Apple App Store Icons (`1024x1024`) and iOS screenshots if strict RGB is needed, convert to 24-bit RGB without alpha (included in `verify-dimensions.ps1 -StripAlphaForIOS`).

---

## 2. Google Play Console (Android, Tablet, Chromebook, TV)

| Asset Slot | Exact Dimensions (px) | Aspect | Format & Strict Rules |
| :--- | :---: | :---: | :--- |
| **Hi-Res App Icon** | `512 x 512` | `1:1` | 32-bit PNG, max **1024 KB**. **Full-bleed square** (Google Play applies a `20%` corner radius mask + drop shadow dynamically; never pre-round outer corners!). |
| **Feature Graphic** *(Mandatory)* | `1024 x 500` | `~2.05:1` | PNG or 24-bit JPEG, max 15 MB. No alpha. Keep key branding away from outer `100px` left/right and `60px` top/bottom edges. |
| **Phone Screenshots** | `1080 x 1920` *(or `1440 x 2560`)* | `9:16` | PNG or JPEG, 2–8 screenshots (minimum 4 at `1080p+` required for Google Play Featured eligibility!). |
| **7-inch Tablet Screenshots** | `1200 x 1920` (P) / `1920 x 1200` (L) | `10:16` / `16:10` | PNG or JPEG, 4–8 screenshots for Tablet quality badge. |
| **10-inch Tablet Screenshots** | `1600 x 2560` (P) / `2560 x 1600` (L) | `10:16` / `16:10` | PNG or JPEG (or reuse `1920 x 1200`). |
| **Chromebook Screenshots** | `1920 x 1080` | `16:9` | Landscape `16:9` PNG, 4–8 screenshots. |
| **Android TV Banner** *(TV apps only)* | `1280 x 720` | `16:9` | Opaque PNG. |

---

## 3. Microsoft Partner Center (Microsoft Store — Windows)

| Partner Center Slot | CSV Field Name | Exact Dimensions (px) | Rules & Best Practices |
| :--- | :--- | :---: | :--- |
| **Desktop Screenshots** | `DesktopScreenshot1..10` | `1920 x 1080` *(or `3840 x 2160`)* | `.png` only, < 50 MB. Min 1 required, 4–6+ recommended. Captions ≤ 200 chars (`DesktopScreenshotCaption1..10`). |
| **App Tile Icon (1:1)** | `StoreLogo300x300` | `300 x 300` | `.png`, full-bleed square icon tile. |
| **Box Art (1:1)** | `StoreLogo1080x1080` | `1080 x 1080` | `.png`, square store poster art. |
| **Poster / Box Art (2:3)** | `StoreLogo720x1080` | `720 x 1080` | `.png`, vertical 2:3 store poster art. |
| **Win10 Tile Overrides** | `StoreLogoOverride150x150`<br>`StoreLogoOverride71x71` | `150 x 150`<br>`71 x 71` | Optional `.png` overrides. |
| **16:9 Super Hero Art** | `PromoImage1920x1080` | `1920 x 1080` | `.png`. **Keep text-free!** Microsoft Store dynamically overlays app title & Get/Buy CTA over the left side; put focal key visual slightly right of center (`x ~ 60%`). |
| **16:9 Titled Hero Banner** | `XboxTitledHero1920x1080` | `1920 x 1080` | `.png`, full branded hero banner with title lockup. |
| **2:1 Promotional Banner** | `PromoImage2400x1200` | `2400 x 1200` | `.png`, wide storefront feature banner. |
| **1:1 Featured Promo** | `XboxFeaturedPromo1080x1080` | `1080 x 1080` | `.png`, square feature showcase card. |
| **Supplemental Promo Tiles** | `OptionalPromo1000x800`<br>`XboxBrandedKeyArt584x800`<br>`OptionalPromo358x358`<br>`OptionalPromo414x180` | `1000 x 800`<br>`584 x 800`<br>`358 x 358`<br>`414 x 180` | Optional `.png` promotional slots in Partner Center. |
| **Trailer Thumbnail** | `TrailerThumbnail1` | `1920 x 1080` | `.png` thumbnail paired with `Trailer1` (`1920x1080` MP4). |

---

## 4. Social, Web & Product Launch Graphics

| Asset | Dimensions (px) | Purpose |
| :--- | :---: | :--- |
| **Open Graph / X Card** (`og-image.png`) | `1200 x 630` | Website link previews on X, LinkedIn, Slack, Discord, WhatsApp |
| **Product Hunt Gallery** | `1270 x 760` | Crisp `1270x760` launch carousel cards + `240 x 240` thumbnail |
| **GitHub Social Preview** | `1280 x 640` | Repository social card (`64px` outer safe margin required by GitHub) |
