---
name: vital-design
description: Use this skill to generate well-branded interfaces and assets for Vital (the portable personal-health-record platform; the underlying record system is HealthOS, surfaced as the sub-label HEALTHOS · MOBILE / · STUDIO / · EMERGENCY). For production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for the mobile app, user dashboard, partner admin panel, public emergency-profile web view, and the Design Studio.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## What's in this skill

- `README.md` — full brand description, content fundamentals, visual foundations
- `colors_and_type.css` — drop-in CSS variables + utility classes (Bricolage Grotesque + JetBrains Mono via Google Fonts)
- `assets/` — logomark (`logo.svg`), wordmark lockup, iconography notes (Lucide-based)
- `preview/` — 16 design-system card HTML files (palettes, type specimens, components)
- `ui_kits/mobile_app/` — React/JSX mobile app UI kit with 3 click-through screens (Home, Emergency Profile, Share)
- `ui_kits/admin_panel/` — React/JSX hospital/lab admin panel (sidebar + patients table + drawer + dashboard)
- `ui_kits/emergency_profile/` — single-page public web view shown when scanning a Vital QR / NFC
