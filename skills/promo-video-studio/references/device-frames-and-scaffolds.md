# Responsive Device Frames & Scaffolds (Remotion / React)

Drop-in, dependency-free React components for wrapping reconstructed or captured app UIs across **iOS (iPhone / iPad)**, **Android**, **Windows 11**, and **macOS**.

---

## 1. iPhone 16 Pro Frame (Dynamic Island + Titanium Bezel)

Ideal for `Reels9x16`, `Promo16x9`, `Square1x1`, and static iOS/Android store marketing screenshots.

```tsx
import React from 'react';

export const IPhoneProFrame: React.FC<{
  width?: number;
  height?: number;
  statusTime?: string;
  darkStatus?: boolean;
  accentGlow?: string;
  children: React.ReactNode;
}> = ({
  width = 430,
  height = 900,
  statusTime = '9:41',
  darkStatus = false,
  accentGlow = 'rgba(242, 179, 61, 0.22)',
  children,
}) => {
  const borderRadius = Math.round(width * 0.135);
  const bezel = Math.max(8, Math.round(width * 0.026));
  const islandW = Math.round(width * 0.29);
  const islandH = Math.round(width * 0.076);
  const statusColor = darkStatus ? '#111116' : '#F7F7FA';

  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        padding: bezel,
        background:
          'linear-gradient(145deg, #4A4A55 0%, #1F1F26 38%, #34343E 72%, #18181E 100%)',
        boxShadow: `0 40px 100px rgba(0,0,0,0.85), 0 0 70px ${accentGlow}, inset 0 0 2px rgba(255,255,255,0.4)`,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Inner OLED Screen */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: borderRadius - bezel + 2,
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: '#09090D',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* iOS Status Bar + Dynamic Island */}
        <div
          style={{
            height: Math.round(islandH * 1.55),
            padding: `0 ${Math.round(width * 0.075)}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 30,
            flexShrink: 0,
            color: statusColor,
            fontSize: Math.round(width * 0.034),
            fontWeight: 600,
          }}
        >
          <span>{statusTime}</span>
          {/* Dynamic Island Pill */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: Math.round(islandH * 0.28),
              transform: 'translateX(-50%)',
              width: islandW,
              height: islandH,
              borderRadius: 999,
              backgroundColor: '#000000',
              boxShadow: 'inset 0 0 2px rgba(255,255,255,0.14)',
            }}
          />
          <span style={{fontSize: Math.round(width * 0.03), letterSpacing: 1.5}}>
            5G ▮
          </span>
        </div>

        {/* App Viewport */}
        <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>
          {children}
        </div>

        {/* Home Indicator */}
        <div
          style={{
            height: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: Math.round(width * 0.34),
              height: 5,
              borderRadius: 999,
              backgroundColor: darkStatus
                ? 'rgba(0,0,0,0.35)'
                : 'rgba(255,255,255,0.38)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
```

---

## 2. Android Flagship Frame (Punch-Hole Camera + Material Bar)

```tsx
export const AndroidFlagshipFrame: React.FC<{
  width?: number;
  height?: number;
  accentGlow?: string;
  children: React.ReactNode;
}> = ({
  width = 430,
  height = 900,
  accentGlow = 'rgba(61, 220, 151, 0.2)',
  children,
}) => {
  const radius = Math.round(width * 0.095);
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        padding: 9,
        background: 'linear-gradient(145deg, #3A3D46 0%, #16181D 60%, #282A32 100%)',
        boxShadow: `0 40px 95px rgba(0,0,0,0.85), 0 0 65px ${accentGlow}`,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: radius - 7,
          overflow: 'hidden',
          backgroundColor: '#0A0B0F',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Status Bar + Punch Hole */}
        <div
          style={{
            height: 38,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#F3F4F8',
            fontSize: 13,
            fontWeight: 600,
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <span>10:08</span>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#000',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          />
          <span>5G 100%</span>
        </div>

        <div style={{flex: 1, overflow: 'hidden', position: 'relative'}}>
          {children}
        </div>

        <div
          style={{
            height: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 110,
              height: 4,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
```

---

## 3. iPad Pro 13" Tablet Frame

```tsx
export const IPadProFrame: React.FC<{
  width?: number;
  height?: number;
  children: React.ReactNode;
}> = ({width = 1120, height = 820, children}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 36,
      padding: 16,
      background: 'linear-gradient(135deg, #43444E 0%, #1B1C22 55%, #2E2F38 100%)',
      boxShadow: '0 45px 115px rgba(0,0,0,0.88)',
      display: 'flex',
    }}
  >
    <div
      style={{
        flex: 1,
        borderRadius: 22,
        overflow: 'hidden',
        backgroundColor: '#0A0A0F',
        position: 'relative',
      }}
    >
      {children}
    </div>
  </div>
);
```

---

## 4. macOS & Windows 11 Desktop Window Frames

- **Windows 11 Window**: `46px` header bar, app icon + app name on left, status pill & `—  ▢  ✕` controls on right, `18px–20px` rounded corners with `1.5px` subtle accent border.
- **macOS Window**: `42px` header bar with `#FF5F56`, `#FFBD2E`, `#27C93F` (`12px` circles, `8px` gap) on top-left, centered window title, `16px` rounded corners, and `0 40px 105px rgba(0,0,0,0.82)` elevation shadow.
