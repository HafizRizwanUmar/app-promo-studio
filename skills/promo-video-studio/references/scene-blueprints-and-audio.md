# 5-Act Scene Blueprints, Responsive Layout & Audio Sync

---

## 1. Standard 30-Second (900 Frames @ 30fps) 5-Act Storyboard

Adapt durations proportionally for 15s (`450f`) or 45s (`1350f`) cuts:

| Act | Frames (30s) | Purpose | Choreography Pattern |
| :---: | :---: | :--- | :--- |
| **Act 1: Brand Hook** | `0 – 135` (`4.5s`) | App Icon/Crest reveal, bold title, 1-sentence value prop, key platform pills | `spring` scale-up on icon + specular shimmer sweep + floating 3D hero visual |
| **Act 2: Core Hero Screen** | `135 – 330` (`6.5s`) | Primary screen / live dashboard in action | Animated number count-up, live filter/currency/tab switch at mid-scene, SVG chart reveal |
| **Act 3: Workflow Deep-Dive** | `330 – 530` (`6.7s`) | Interactive input → instant output (e.g., calculator → PDF export, editor → AI result) | Stepwise field population (`step1..step4` springs every 12 frames) + pop-out result card |
| **Act 4: Differentiator Modes** | `530 – 750` (`7.3s`) | Special form factors (Widgets, Notifications, Dark/Light theme, Offline/Sync, TV/Watch/iPad) | Split transition halfway (`frame ~ 105` of scene) showcasing 2 distinct superpowers |
| **Act 5: Outro & Store CTA** | `750 – 900` (`5.0s`) | Brand lockup, feature checklist badges, Store CTA button (`Download on the App Store` / `Get it on Google Play` / `Get it on Microsoft Store`) | Staggered pill springs + pulsing CTA glow + clean fade out over final 15 frames |

---

## 2. Multi-Aspect Responsive Adapter Pattern

Write each scene so it adapts cleanly across `16:9`, `9:16`, `1:1`, and `iOS App Preview` using `useVideoConfig()`:

```tsx
import {useVideoConfig} from 'remotion';

export const useLayoutMode = () => {
  const {width, height} = useVideoConfig();
  const ratio = width / height;
  if (ratio < 0.75) return 'vertical' as const;   // 9:16 Reels/Shorts & iOS Portrait Preview
  if (ratio < 1.15) return 'square' as const;     // 1:1 & 4:5 Social Feeds
  return 'landscape' as const;                    // 16:9 Desktop / YouTube / Store Trailer
};
```

- **In `landscape` (`1920x1080`)**: Side-by-side layouts (left copy + right device, or centered wide desktop window `1500x840` with top `34px` headline strip).
- **In `vertical` (`1080x1920` / `886x1920`)**: Stacked vertical layout — top safe-zone (`top: 140px`) bold 2-line headline (`52px–60px`), centered large `IPhoneProFrame` (`width: 720..780` in `1080x1920`) or full-bleed mobile viewport (for Apple `IOSAppPreview`), and bottom `250px` safe margin for TikTok/Reels overlays.
- **In `square` (`1080x1080`)**: Compact top headline (`36px`) + zoomed focal card or cropped upper-75% device frame emerging from bottom edge (`bottom: -140px`).

---

## 3. Synced Procedural Audio & Captions

- Run `node scripts/generate-ambient-audio.mjs --out promo-video/public/audio/soundtrack.wav --duration 30 --mood luxury` (supports `--mood luxury | modern | upbeat` and `--cues 0,4.5,11.0,17.6,25.0`).
- Always generate a companion `out/<video-name>.vtt` WebVTT caption file matching the 5 acts:

```vtt
WEBVTT

00:00:00.200 --> 00:00:04.300
<App Name> — <Core Value Proposition>.

00:00:04.600 --> 00:00:10.800
<Act 2 Feature Highlight>.

00:00:11.100 --> 00:00:17.500
<Act 3 Workflow Highlight>.

00:00:17.800 --> 00:00:24.800
<Act 4 Special Modes / Widgets / Alerts>.

00:00:25.100 --> 00:00:29.800
Available now on <Target Store>.
```
