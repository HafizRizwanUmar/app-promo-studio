# App Promo & Store Assets Studio Rules

When the user asks to create, update, or export **intro videos, promotional videos, app previews, trailers, store screenshots, app icons, feature graphics, hero banners, or launch media kits** for any desktop, mobile (iOS/iPadOS/Android), or web app:

1. **Activate the Matching Skill First**:
   - Read and follow `promo-video-studio` when generating intro videos, promotional trailers, iOS App Previews, 9:16 Reels/Shorts/TikTok videos, 1:1 social videos, or GIF/WebM loops.
   - Read and follow `store-assets-studio` when generating store screenshots, app icons, feature graphics, hero art, promotional tiles, trailer thumbnails, or store bulk-import CSVs.
   - If the user asks for a full launch kit (both videos and static assets), read both skills and share a single Remotion project (`promo-video/` or `media-studio/`) so UI components, theme tokens, fonts, and device frames are reused across video scenes and static `<Still>` compositions.

2. **Ground Every Visual in the Real Codebase**:
   - Inspect the app's manifest, theme files, localization files, and screen implementations before designing any scene or screenshot.
   - Use the app's exact display name, publisher branding, color palette, typography, icons, and real feature set. Never invent features, currencies, pricing tiers, or UI tabs that do not exist in the app.

3. **Enforce Store Certification Guardrails**:
   - **Exact Pixel Dimensions**: Every exported PNG and MP4 must be programmatically checked against target store specifications (e.g., Apple App Store `1320x2868` / `1284x2778` / `2064x2752` & opaque `1024x1024` icon without alpha; Google Play `512x512` icon & `1024x500` feature graphic; Microsoft Store `1920x1080`, `2400x1200`, `1080x1080`, `720x1080`, `300x300`).
   - **Visual Inspection**: Always inspect rendered PNGs/stills with `read_file` to catch text clipping, card overlaps, unreadable contrast, or missing font glyphs before finishing, and re-render any flawed asset immediately.
   - **Platform Rules**: Keep Microsoft Store `1920x1080` Super Hero Art free of cluttered text overlays; ensure iOS `1024x1024` App Store icons have zero alpha transparency; ensure iOS App Preview videos include an audio track and run between 15 and 30 seconds.
