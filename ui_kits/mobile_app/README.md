# Vital · HealthOS Mobile — UI Kit

Patient-facing iOS/Android prototype. Three click-through screens demo the core flow:

1. **Home** — Nixtio-style greeting, four action tiles (Scan · Edit · Share · Ask AI), emergency-profile shortcut, list of saved profiles
2. **Emergency profile** — the screen drawn in the founder's sketch: logo bar, profile hero with blood badge, red drug-allergies card, chronic-conditions card, current medications, public/private toggle, emergency-call FAB with pulse
3. **Share** — segmented control for QR / Link / NFC, plus a per-section public/private control list

## Files

- `index.html` — bootstraps React + Babel and provides a top-right screen-switcher
- `ios-frame.jsx` — iOS device bezel (starter component)
- `components/Shared.jsx` — `Icon`, `VitalMark`, `BrandLockup`, `IconButton`, `BloodBadge`, `SeverityChip`
- `components/BottomDock.jsx` — floating dark pill nav + add FAB
- `components/HomeScreen.jsx`
- `components/EmergencyProfileScreen.jsx`
- `components/ShareScreen.jsx`

## Run

Open `index.html` directly — everything is browser-side React (no build step).

## Reused tokens

All colors, type, radii, and shadows live in `../../colors_and_type.css`. The components reference inline-styled values that match those tokens (kept inline so each component is self-contained; swap to CSS-var refs when porting to production).
