# Vital — HealthOS Design System

> One link. One scan. One tap. A person's full health story, ready when it matters.

**Vital** is a portable personal health record platform. The underlying record system is called **HealthOS** — surfaces wear the sub-label `HEALTHOS · MOBILE`, `HEALTHOS · STUDIO`, etc. A person's medical profile travels with them as a shareable link, a printable QR code, or an NFC card — so allergies, blood type, medications, conditions, hospital records, lab results, and insurance details are one tap away in an ER, at a clinic, or in a routine doctor visit.

## Products in this system

| Surface | Audience | What it does |
| --- | --- | --- |
| **Mobile App** (iOS / Android) | Patient | Manage profiles, build emergency card, scan QR / share link, view labs, connect insurance, lock private card with passcode |
| **Admin Panel** (Web) | Hospital / lab / insurance partner | Push records into a patient's Vital profile, verify shared links, manage org-wide patient roster |
| **Emergency Profile** (Public Web view) | First responders, ER doctors | A no-login, scan-to-view card with the critical-care essentials: blood type, allergies, conditions, emergency contact, medication list |

A free tier covers the emergency card + one profile. Pro adds multi-profile, hospital sync, lab integrations, NFC card, and private (passcode-locked) sections.

## Sources used to build this system

- **Hand sketch by the founder** — `uploads/WhatsApp Image 2026-05-26 at 11.38.30.jpeg` — emergency profile screen showing logo, profile image, blood badge, drug allergies (red card), chronic conditions, public/private toggle, emergency-call FAB
- **Visual reference 1 — Nixtio** — `uploads/WhatsApp Image 2026-05-26 at 11.37.56.jpeg` — sets the cream canvas, heavy display type, generous whitespace, dark circular nav direction
- **Visual reference 2 — Task Management App (2023)** — `uploads/WhatsApp Image 2026-05-26 at 11.38.23.jpeg` — sets the pastel content-card palette (mint, butter, peach), pill bottom-nav, mixed-tone playful layout

No codebase or Figma was provided — this system is built from the sketch + visual references, and is intended to be iterated as production code lands.

## Index

| File | What's in it |
| --- | --- |
| `colors_and_type.css` | Color tokens + typography tokens (CSS custom properties) |
| `fonts/` | Webfont files (or Google Fonts imports — see notes) |
| `assets/` | Logo, brand marks, illustration placeholders, icon sprite |
| `preview/` | Design-system cards (rendered in the Design System tab) |
| `ui_kits/mobile_app/` | Mobile app UI kit — JSX components + interactive index.html |
| `ui_kits/admin_panel/` | Admin panel UI kit — JSX components + interactive index.html |
| `ui_kits/emergency_profile/` | Public emergency-card web view UI kit |
| `SKILL.md` | Agent Skill manifest — load this system as a Claude Code Skill |

---

## Content fundamentals

Vital copy lives at the intersection of **clinical clarity** and **calm reassurance**. A panicking bystander reading an emergency card needs to find blood type in under a second; a patient setting up their profile needs to feel that their data is in safe hands.

### Tone

- **Direct, second-person.** "Add your allergies." "Share your card." Never "users can…" — we talk to one person.
- **Calm, not alarming.** Emergency surfaces use color and iconography to convey urgency — copy stays steady. "Drug allergies — 2 recorded." not "⚠️ DANGER: critical allergens!".
- **Plain medical language with the technical term beside it.** "Anaphylaxis (severe reaction)" — never just one or the other.
- **Verbs over nouns.** "Scan card", "Share profile", "Lock private section" — labels are actions.
- **Sentence case everywhere.** Headings, buttons, labels. Only proper medical names (Penicillin, Type 2 Diabetes) get title case.
- **No exclamation marks.** Ever. This is health software.
- **No marketing hype.** No "revolutionize", "seamless", "powerful". Describe what it does.

### Voice examples

| Surface | Good | Avoid |
| --- | --- | --- |
| Empty state | "No allergies recorded yet." | "Oops! Looks like you haven't added anything 😢" |
| CTA | "Share emergency card" | "🚀 Get started now!" |
| Alert | "This profile is public when shared." | "WARNING: Anyone can see this!" |
| Notification | "Apollo Hospital added a lab report." | "🎉 New report just dropped!" |
| Section heading | "Drug allergies" | "Your Drug Allergies & Reactions" |
| Pro upsell | "Unlock NFC card and hospital sync." | "Upgrade now to supercharge your health!" |

### Numbers, dates, units

- Blood types: `A+`, `O-`, `AB+` (no spaces, plus/minus sign attached)
- Dates: `12 Oct 2026` in the UI, `12.10.26` in the compact emergency card
- Times: `10:32` (24h) on emergency surfaces, `10:32 AM` in normal app flows
- Counts: "2 recorded", "5 active", "Since 2021"
- Severity: `Mild` / `Moderate` / `Severe` — never "kinda bad"

### Emoji

**Almost never.** Emergency, medical, and admin surfaces use **no emoji**. The only place emoji are permitted is the patient-facing onboarding welcome screen, where a single 👋 may be used in a greeting. Everywhere else, use the icon set in `assets/icons/`.

---

## Visual foundations

### Vibe

Warm, paper-like canvas. Bold editorial type. Pastel content blocks that feel hand-arranged. Medical-semantic accents (red, green, amber, blue) reserved for state, never decoration. A health record should feel like a beautifully designed notebook — not a hospital portal.

### Color

- **Canvas** — `#FFFFFF` pure white. The whole app sits on this. Clean and modern.
- **Canvas sunk** — `#F6F4EF` subtle warm tint, used for sidebars and nested wells where slight depth is needed.
- **Canvas warm** — `#F4F2EC` the prior cream, reserved for "paper" callouts where the warm-paper feel is wanted (e.g. a notes panel).
- **Surface** — `#FFFFFF` foreground cards, defined by `1px #ECEAE4` border (no shadow on cream-canvas era).
- **Ink** — deep warm black `#0E0E0C` for primary text, `#6B6A63` for secondary, `#A8A69D` for tertiary / hint.
- **Pastel content surfaces** — mint, peach, butter, sky, lilac. Used for content cards (e.g. a Stats card, a Tip card). Each pastel has a corresponding `-ink` color (dark version of the same hue) for legible text on top.
- **Semantic** — Emergency Red `#E14A3F`, Healthy Green `#2E8B5E`, Info Blue `#2F6FCE`, Warning Amber `#D69A1B`. Always paired with a tinted background (e.g. red on `#FBE5E1`).
- **Dark capsule** — `#161512` for floating bottom nav and primary buttons.

### Type

- **Display + body — Bricolage Grotesque** (Google Fonts). Variable family with optical sizing — heavy weights for display, regular for body, looks editorial without being precious.
- **Mono — JetBrains Mono** for lab values, blood type chip, IDs.
- **Hierarchy:**
  - `display-xl` 56/56 weight 700 — onboarding hero
  - `display-lg` 44/48 weight 700 — emergency profile name, screen titles
  - `display-md` 32/36 weight 700 — section header in pastel cards
  - `title` 22/28 weight 600 — card titles
  - `body` 16/24 weight 400 — paragraphs, list items
  - `label` 13/16 weight 500 uppercase letter-spacing 0.06em — chip labels, eyebrow
  - `meta` 12/16 weight 400 — timestamps, "Last update", "Since 2021"
- The "Hi Name," / "How can I help" pattern from the reference: the greeting is rendered at `display-md` in tertiary ink, the headline immediately below at `display-lg` in primary ink. Two-line pattern reused across product.

### Spacing

**8px base grid.** Every spacing value is a multiple of 8. A single 4px half-step (`--space-0_5`) is reserved for icon-text gaps and dot/chip alignment — everywhere else, snap to 8.

```
4 (½) · 8 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128
```

- **Card padding** uses `--space-3` (24px)
- **Section gap** uses `--space-4` (32px)
- **Screen edges** use `--space-3` (24px) on mobile, `--space-5` (40px) on tablet, `--space-8` (64px) on desktop

The 8px grid keeps layouts mathematically consistent — when in doubt, double or halve, never improvise.

### Backgrounds

- The cream canvas is the workhorse — full-bleed, no patterns.
- Pastel cards sit directly on the canvas with no shadow — only the cream behind them defines them.
- No gradients except: the **profile photo halo** (subtle radial cream-to-white behind a profile picture) and the **emergency-call FAB pulse**.
- No photographic backgrounds.

### Borders & radii

Radii snap to the 8px grid (with a single deliberate exception):

- **`sm` 8px** — chips, badges, small pills
- **`md` 16px** — buttons, fields, inner elements inside cards
- **`lg` 20px** — *(off-grid)* blood badge gets a slightly warmer corner
- **`xl` 24px** — standard card
- **`2xl` 32px** — hero card, emergency profile, dashboard hero
- **`3xl` 40px** — full surfaces, oversized hero
- **`pill` 999px** — bottom nav, chips, segmented controls

Border weight: `1px` solid `#ECEAE4` on white cards. Pastel cards have no border.

### Shadows

The system avoids drop shadows on the canvas. Two exceptions:
- **Floating nav** — `0 8px 24px rgba(14,14,12,0.12)` under the dark pill nav.
- **Emergency FAB** — `0 12px 28px rgba(225,74,63,0.32)` red-tinted shadow signaling urgency.

Everything else uses border or color contrast for separation.

### Motion

- All transitions `cubic-bezier(0.22, 1, 0.36, 1)` (gentle ease-out) at `220ms` default, `400ms` for screen changes.
- **Hover** — opacity step from 1.0 → 0.85 on dark elements; on cream cards, the border darkens from `#E8E4D8` → `#D9D2C0`.
- **Press** — scale `0.97` + 80ms duration. No color flash.
- **Emergency FAB** — slow 2.4s scale pulse `1.0 → 1.04 → 1.0` with red shadow expanding/contracting. Pauses on hover.
- **Screen transitions** — fade + 8px vertical slide. No horizontal swipes between primary screens (only within a stacked flow).
- **Skeletons** — cream-to-white-to-cream shimmer at 1.4s loop. Never spinner.

### Transparency & blur

- The bottom nav uses `backdrop-filter: blur(20px)` over `rgba(22,21,18,0.86)` so the cream canvas tints through.
- Modal overlays: `rgba(14,14,12,0.40)` plain (no blur, to preserve cream warmth behind).
- Profile-photo halos use a 24% opacity cream-white gradient.

### Layout rules

- **Fixed top bar:** 56px tall on mobile, sits inside the screen padding, only contains a help-icon (left) + notification bell (right). Title sits BELOW the top bar, never inside it.
- **Fixed bottom nav:** floating pill, 64px from screen bottom, 20px from edges, centered.
- **Single-column on mobile.** Two-column tile grid for action shortcuts only.
- **No carousels** for primary content.

### Imagery

- Profile photos: circular, 56–88px in lists, up to 160px in profile hero.
- Photographic imagery is warm-toned, slightly desaturated (vintage paper feel), never high-contrast clinical stock.
- No illustrations of hospitals, doctors, or anatomy.

---

## Iconography

Vital uses **Lucide** as its icon system (`https://unpkg.com/lucide-static`). Lucide's friendly-round-stroke 24×24 line icons fit the warm-paper aesthetic better than Heroicons (too crisp) or Material (too dense). All icons are stroked, never filled, at `1.75px` stroke weight to match Bricolage Grotesque's stroke contrast.

> **Substitution flag:** A bespoke Vital icon set has not been designed yet. We use Lucide as a stand-in. When the brand commissions custom icons, they should follow the same 24×24, 1.75px-stroke, round-cap convention so swap is one-to-one.

- Icons appear in: top-bar (help, bell), bottom-nav (layers, profile, plus), card headers (allergies → alert-triangle, conditions → activity, contacts → phone), shortcut tiles (scan-line, edit, sliders, sparkles).
- Icon color follows ink color of its container. Emergency-red icons sit only inside the red allergy card.
- Emoji is NOT used in place of icons. Unicode glyphs (•, ›, ↗) are used for separators and external-link affordances.

The **Vital logo mark** (`assets/logo.svg`) is a rounded square with the lime "V + sparkle" graphic — the plus of healthcare reimagined as the letter V, with a small sparkle marking the moment of insight. Renders on dark by default; lime-on-dark and dark-on-lime variants live in `assets/logo-mark-*.svg`. Used at 32px in app top bars, 80px on the emergency card, and as a 24×24 favicon.

---

## Notes & flags for the founder

- **Fonts:** Bricolage Grotesque is loaded from Google Fonts. If you commission a custom display family later, swap the `--font-display` and `--font-body` variables in `colors_and_type.css` — every component picks it up.
- **Icons:** Lucide is a stand-in. See ICONOGRAPHY note above.
- **Logo:** I drafted a soft-plus-in-circle mark as a starter. Replace `assets/logo.svg` with your final mark when ready.
- **Sample photography:** The profile-photo slots in the UI kits use neutral placeholders. Real patient photos should follow the warm-tone, mid-contrast guidance in Visual Foundations → Imagery.
