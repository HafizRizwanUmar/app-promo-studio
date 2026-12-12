# Mobile (iOS / Android) & Desktop Screenshot Composition Patterns

---

## 1. High-Converting 6-Slide Story Arc (Works Across iOS, Android & Desktop)

Design a cohesive 6-screenshot sequence where every slide communicates **one unmistakable benefit** in under 2 seconds:

1. **Slide 1 — Hero Value Prop**: Primary screen / live dashboard + bold top headline + key differentiator badge (e.g., multi-currency, real-time sync, AI engine).
2. **Slide 2 — Core Action / Output**: Main interactive tool + crisp pop-out output artifact (e.g., PDF invoice, exported chart, generated document) placed with at least `36px` separation so zero underlying UI text is obscured.
3. **Slide 3 — Secondary Power Tool**: Built-in converter, analytics breakdown, templates, or batch processor.
4. **Slide 4 — OS Integration / Always-There Mode**: iOS Home Screen / Lock Screen Widget, Android Widget, Windows Always-on-Top Mini Widget, or macOS Menu Bar popover + live notification toast.
5. **Slide 5 — Pro / Display / Collaboration Mode**: Tablet/TV mode, dark/light theme showcase, offline mode, or cloud sync.
6. **Slide 6 — Customization & Global Reach**: Preferences, custom rules/alerts, privacy/offline guarantee, and multilingual UI badges.

---

## 2. Mobile Screenshot Template (`1320 x 2868` iOS 6.9" & `1080 x 1920` Google Play)

Use a parameterized wrapper so the **exact same screen content** renders cleanly at `1320x2868` (iOS 6.9"), `1284x2778` (iOS 6.5"), `2064x2752` (iPad 13"), and `1080x1920` (Google Play):

```tsx
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';

export const MobileStoreSlide: React.FC<{
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  accentColor: string;
  bgColor: string;
  device: React.ReactNode;
}> = ({eyebrow, headlineTop, headlineAccent, accentColor, bgColor, device}) => {
  const {width, height} = useVideoConfig();
  const s = width / 1080; // Automatic proportional scaling from 1080w baseline to 1284w / 1320w!

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Top Marketing Copy Block */}
      <div
        style={{
          paddingTop: Math.round(110 * s),
          paddingLeft: Math.round(68 * s),
          paddingRight: Math.round(68 * s),
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: `${Math.round(8 * s)}px ${Math.round(24 * s)}px`,
            borderRadius: 999,
            border: `1.5px solid ${accentColor}`,
            color: accentColor,
            fontSize: Math.round(21 * s),
            fontWeight: 700,
            letterSpacing: 2.8 * s,
            textTransform: 'uppercase',
            marginBottom: Math.round(24 * s),
          }}
        >
          {eyebrow}
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: Math.round(68 * s),
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: -1.4 * s,
            color: '#F7F7FA',
          }}
        >
          {headlineTop}
          <br />
          <span style={{color: accentColor}}>{headlineAccent}</span>
        </h1>
      </div>

      {/* Centered Device Mockup anchored cleanly near bottom */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: height / width > 2.0 ? Math.round(85 * s) : Math.round(40 * s),
        }}
      >
        <div style={{transform: `scale(${s})`, transformOrigin: 'bottom center'}}>
          {device}
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

---

## 3. Google Play Feature Graphic (`1024 x 500`) Layout Rule

- Left `55%` (`x: 64..560`): Square App Icon medallion (`76x76`) + bold 2-line App Title (`44px`) + concise 1-line subtitle (`18px`) + 2–3 feature pills.
- Right `45%` (`x: 580..960`): Cropped upper portion of the hero phone/desktop UI card + floating 3D product visual with radial accent spotlight behind it.
- Keep a minimum `56px` margin from all four edges so Play Store badges never overlap text.

---

## 4. Full-Bleed App Store Icons (`1024x1024` iOS, `512x512` Google Play, `300x300` Microsoft Store)

- **Never include text** inside app icons (`1024x1024`, `512x512`, `300x300`, `150x150`, `71x71`) — small tile sizes become unreadable and stores penalize text-heavy icons.
- Fill `100%` of the square canvas with an opaque rich background gradient (`radial-gradient` + subtle specular sheen) and center the vector/high-res emblem occupying `~64%–70%` of the canvas width so automatic OS squircle/circle masks (`iOS` squircle, `Android` adaptive circle/squircle, `Windows` square tile) never clip the emblem!
