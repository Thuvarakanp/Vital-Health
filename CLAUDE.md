# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

The **Vital** design system, with three parallel implementations that share the same brand tokens and content rules:

1. **Prototype UI kits** (`ui_kits/`, `preview/`, `colors_and_type.css`, `assets/`) — static `index.html` files loading React 18 UMD + `@babel/standalone` from unpkg. No build step, no module system. The design-system source of truth — edit here first when iterating on visuals.
2. **Production web app** (`vital-health-web/`) — Next 16 + React 19 + TypeScript + Tailwind v4. Wired routes: `/` (landing), `/login`, `/signup`, `/onboarding` (auth flow); `/dashboard` (patient), `/c/[slug]` (public emergency profile, e.g. `/c/vthrn`), `/admin` (partner hospital panel), `/studio` (design system admin). The `/dashboard` page is a single client component that uses `useState` section routing (no URL segments) — sections wired so far: `overview`, `share`, `history` (Health profile), `medications`, `labs`, `appointments`, `hospitals`, `insurance`, `people`, `settings`. See [vital-health-web/CLAUDE.md](vital-health-web/CLAUDE.md) for project-specific guidance.
3. **Production mobile app** (`vital-health-mobile/`) — Expo SDK 56 + Expo Router + React Native 0.85 + TypeScript. Two screens: Home, Emergency profile. See [vital-health-mobile/CLAUDE.md](vital-health-mobile/CLAUDE.md).

Vital is the wordmark; **HealthOS** is the underlying record system, surfaced as a per-surface sub-label (`HEALTHOS · MOBILE`, `HEALTHOS · DASHBOARD`, `HEALTHOS · ADMIN`, `HEALTHOS · EMERGENCY`, `HEALTHOS · STUDIO`). The five surfaces are: patient mobile app, patient web dashboard, partner admin panel, public emergency-profile web view, and the Design Studio (admin for the design system itself).

MVP scope is **HealthOS Dashboard + Emergency profile (web & mobile) + Admin/Hospital Dashboard + Studio**. Other patient-side ideas (Share screen, etc.) were intentionally cut.

## Token sync — non-obvious

The same `:root`/theme block lives in **three places**, and they must stay in sync:

- `colors_and_type.css` — prototype (CSS custom properties)
- `vital-health-web/src/app/globals.css` — production web (CSS custom properties + Tailwind `@theme inline`)
- `vital-health-mobile/src/theme/index.ts` — production mobile (JS object — React Native has no CSS variables)

When you add a color or change a value, touch all three. The mobile theme uses camelCase keys (e.g. `colors.ink1`) where CSS uses kebab-case (`--ink-1`); otherwise the values are identical by contract.

## Versioned docs convention

Both `vital-health-web/AGENTS.md` and `vital-health-mobile/AGENTS.md` flag that Next 16 and Expo SDK 56 have **breaking changes from training data**. The expected workflow before writing in either project:

- Web: consult `vital-health-web/node_modules/next/dist/docs/` (App Router + Server Components docs ship inside the package)
- Mobile: consult `https://docs.expo.dev/versions/v56.0.0/` (no bundled docs, so use WebFetch when a specific API is unclear)

## Running

### Production web app — `vital-health-web/`

```
cd vital-health-web
npm run dev      # http://localhost:3000  (/, /login, /signup, /onboarding, /dashboard, /c/vthrn, /admin, /studio)
npm run build    # production build + TS check + static prerender
npm start        # serve production build
```

`npm run build` is the canonical TypeScript verification — it runs `tsc` as part of the build and fails on any error.

### Production mobile app — `vital-health-mobile/`

```
cd vital-health-mobile
npm start              # Expo dev server — scan QR with Expo Go app
npm run android        # Android emulator / connected device
npm run ios            # macOS only
npm run web            # web preview (partial fidelity)
npx tsc --noEmit       # standalone TS check
npx expo-doctor        # validate Expo + native module versions
```

### Static prototype kits — repo root

Chromium browsers block `@babel/standalone` from `fetch()`ing JSX files under `file://`, so the pages render blank. Serve over HTTP from the repo root:

```
py -m http.server 8765
```

Then open `http://127.0.0.1:8765/ui_kits/<kit>/index.html`. Kits:

- `ui_kits/mobile_app/index.html` — 3 click-through screens, top-right switcher
- `ui_kits/user_dashboard/index.html`
- `ui_kits/admin_panel/index.html`
- `ui_kits/emergency_profile/index.html` — pure HTML+CSS, also works under `file://`
- `ui_kits/design_admin/index.html` — Studio (offline-capable via `vendor/`; `index-local.html` is the offline variant)
- `preview/*.html` — one specimen page per design-system element

## Architecture

### Tokens are load-bearing

`colors_and_type.css` is the source of truth for colors, typography, spacing, radii, shadows, and motion as CSS custom properties. `DESIGN.md` documents the runtime contract: the Design Studio's Publish action conceptually rewrites this file, and every other surface reads from `var(--*)`. The web and mobile projects mirror these tokens (see "Token sync" above). Do not hard-code hex values or pixel sizes that exist as tokens.

### The product is schema-driven (conceptually)

`DESIGN.md` describes the data model: a profile-fields schema (`Identity`, `Clinical`, `Contacts`, `Coverage`, `Records` groups with typed fields and `public`/`private` visibility) and an admin-views schema drive every surface. The current UI kits and production apps hard-code the v3.5-draft schema for prototyping, but new editors/views should consume it as data, not duplicate it. Schema-change rules (additive = non-breaking, type change = breaking + migration, `id` rename forbidden after publish) are the source of truth.

### Prototypes: shared module is cross-imported

`ui_kits/mobile_app/components/Shared.jsx` defines `Icon` / `HOSIcons` (the `HOS` prefix is a legacy identifier kept to avoid a high-blast-radius rename; the brand is Vital), `VitalMark`, `BrandLockup`, `IconButton`, `BloodBadge`, `SeverityChip`. The **admin panel and design studio `index.html` files load this file from the mobile_app path** rather than duplicating it. If you fork or move `Shared.jsx`, update every kit's `<script>` tags. Keep the icon set, blood-badge, and severity-chip semantics in lockstep across kits — coherence depends on it.

Each kit is a single-file React app: `index.html` loads React + ReactDOM + Babel from unpkg, `<script>`-tags each JSX file in order (Shared first, then layout chrome, then views, then the `App` component inline at the bottom). State lives in `React.useState` inside `App`; navigation is a `switch` on a section string. No router, no bundler, no module system — globals from earlier `<script>` tags are the dependency mechanism.

### Production apps: see project-specific docs

Both production projects have their own CLAUDE.md with stack details, structure, and edit patterns. Link from this file rather than duplicating. Three non-obvious details worth knowing at the root level:

1. **`/dashboard`, `/admin`, and `/studio` use internal `useState` section routing**, not URL segments — the sidebar swaps a section string and renders the matching view. Deep-linkable `/admin/[section]` URLs would be a future refinement. The exception is `/c/[slug]` (the public emergency profile), which is a real Next.js dynamic route — `"use client"`, slug-driven via `useParams()`, renders an in-page `NotFound` for unknown slugs.
2. **Responsive shell is utility-class-based** — `vital-health-web/src/app/globals.css` defines a small set of `.app-*` classes (`.app-shell`, `.app-sidebar`, `.app-overlay`, `.app-main`, `.app-topbar`, `.app-menu-btn`, `.app-search`, `.app-cta-label`, `.app-content`, plus `.grid-2`, `.grid-main-aside`, `.studio-preview`) that drive sidebar drawer behavior, search/label collapse, and content padding. Breakpoints align with Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). Sidebars are persistent at `lg`, slide-in drawer below. **Don't redefine media queries inline** — extend these classes if a new responsive behavior is needed.
3. **Client state is module-level singletons, not Context** — `vital-health-web/src/lib/medical-history-store.ts` holds the entire patient record (`MedicalHistory`: identity + PMH/PSH/FH/allergies/drugs/labs/social/immunization/contact + per-field privacy maps) in a single mutable object, exposes it via `useMedicalHistory()` (`useSyncExternalStore`), and mutates via direct module exports (`addPmh`, `togglePmhPublic`, `setLabsPublic`, `updateIdentity`, `toggleIdentityFieldPublic`, …). Persisted to `localStorage` under `vital-medical-history-v1`. This means **every surface that touches patient data — `/dashboard` views, the floating SharePopup, the iframed `PhonePreview`, and `/c/[slug]` — reads from the same in-memory record**, and any edit propagates instantly without prop-drilling or a Context provider. A second store at `src/lib/page-header-store.ts` follows the same pattern for the topbar's title/description/actions row (views call `useRegisterPageHeader({…})` to set it, the topbar consumes via `usePageHeader()`). When adding a new patient-facing field: extend the type in `src/lib/medical-history.ts`, add the mutation to `medical-history-store.ts`, and every surface picks it up. When you need a real share URL: import `shareUrl(slug)` / `shareUrlShort(slug)` from `src/lib/share-url.ts` — it resolves to `window.location.origin` at runtime (the `vital.app` domain is a brand placeholder, not a registered host).
4. **Section card visual rhythm is centralized in `src/components/dashboard/styles.ts`** — `cardSurface`, `itemCard`, `sectionHeader`, `sectionTitle`, `sectionSummary`, `addPill` are exported as `CSSProperties` and consumed by every view (Health profile, Medications, Hospitals, Appointments, People, Overview panels via `PanelCard`). The contract is: outer cards use `cardSurface` (24px padding, 24px radius, no border), inner row items use `className="health-item-card"` (outlined + hover lift, defined in `globals.css` under `.health-item-card` / `.health-section-rows`). The Section "header pattern" is title (24px) + summary line + ghost `+ Add` pill in the top-right — this is the canonical shape every clinical card follows. Touch these tokens to retune the whole app's spacing; do not redefine card paddings in individual views.
5. **The dashboard's `PhonePreview` is hoisted to the layout, not per-view** — `src/app/dashboard/page.tsx` mounts a single `<PhonePreview>` in `position: fixed` only on the `overview`, `share`, and `history` sections (`SECTIONS_WITH_PREVIEW`). The preview iframes `/c/[slug]?preview=1` and refreshes via a fingerprint hash in `src/components/share/PhonePreview.tsx` that covers every field that affects the public render (identity name/blood, all category list lengths, per-item public flags for allergies/PMH/PSH/FH/drugs/labs, identity privacy, contact privacy, social/immunization privacy). Gated `@media (min-width: 1440px)`; below that it's `display: none` and `.app-main` content gets no right-padding shim. When adding a new sectioned data type that affects the public profile: extend the fingerprint string AND consume the data in `/c/[slug]/page.tsx`.
6. **The patient identity avatar across surfaces is `<PatientAvatar name=… size=… variant=…/>`** in `src/components/primitives/PatientAvatar.tsx` — a rounded-square monogram with `borderRadius: size * 0.22`. Variants: `warm` (peach→butter→mint) and `cool` (mint→sky). Used in Health profile hero, Share & privacy hero, and People own-profile hero so the same patient identity reads identically across the app. Do not inline new initials-avatars; import this primitive.

The Studio (`/studio`) has these sections wired: Brand (Identity, Logo & marks), Tokens (Colors, Typography, Icons, Spacing & radii, Shadows, Motion), Components Library (with category drill-down), Dynamic schemas (Profile fields, Admin views), and **Marketing** (a 30-day Instagram launch campaign with 6 content pillars, 8 live-rendered poster templates, caption library, and asset checklist — data lives in `vital-health-web/src/lib/marketing.ts`).

### `preview/` cards register design-system elements

When you add a new token category, component, or pattern, add a corresponding `preview/<name>.html` specimen page using `colors_and_type.css`. The Design Studio's component library iframes resolve these. The web app keeps a copy at `vital-health-web/public/preview/` for the same reason.

## Brand and content rules

`README.md` is the brand bible. The non-obvious constraints that matter when generating UI text or components:

- **Brand wordmark is "Vital"** (single word). Every surface that shows brand uses `<BrandLockup surface="…"/>` — the sub-label varies by surface (`HEALTHOS · MOBILE`, `HEALTHOS · DASHBOARD`, `HEALTHOS · ADMIN`, `HEALTHOS · EMERGENCY`, `HEALTHOS · STUDIO`). Do not invent new wordmarks ("Vital Health", "HealthOS by Vital", etc.) or reuse the legacy `HOSLogo` (retired).
- **Identity stamps use `VTL`** as the brand initials (e.g. `VTL · VTHRN · A+ · v3.5`). The patient identifier field is **"Vital ID"**, not "HealthOS ID".
- **No emoji** anywhere except a single `👋` permitted on the patient onboarding welcome screen. This applies to marketing copy too — the Instagram bio and captions in the Studio's Marketing section deliberately avoid emoji to differentiate the brand on a noisy platform.
- **No exclamation marks**, ever. No marketing hype words ("revolutionize", "seamless", "powerful"). No dramatic claims ("save your life", "never lose"). The brand tagline is **"One link. One scan. One tap."** — calm, factual, in that voice.
- **Sentence case** for headings, buttons, labels. Proper medical names (Penicillin, Type 2 Diabetes) keep title case.
- **Verbs over nouns** for actions: "Scan card", "Share profile", "Lock private section".
- **Plain medical term + technical term together**: "Anaphylaxis (severe reaction)".
- **8px spacing grid** with one 4px half-step (`--space-0_5`) for icon-text gaps only.
- **No drop shadows** except the floating dark bottom nav and the emergency-call FAB pulse — separation is by border or color contrast.
- **No carousels** for primary content; **no horizontal swipes** between primary screens.
- **Icons are Lucide stand-ins** at 24×24, 1.75px stroke, round caps. Never use emoji in place of icons.
- **Sri Lanka market context** — Vital is positioned for Sri Lanka. Use `Rs.` (Sri Lankan Rupee), not `₹` (Indian Rupee). Hospital and clinic seed data uses real Colombo institutions (Asiri Central, Lanka Hospital, Nawaloka, Durdans, Apollo Colombo). Phone numbers use `+94` prefix. Addresses use Colombo ward format (e.g. "Wellawatte, Colombo 06", "Norris Canal Rd, Colombo 10"). Languages on identity default to English / Tamil / Sinhala. Pricing reference points: standalone NFC card `Rs. 1,499` one-time, Vital Pro Family subscription `Rs. 2,499 / year`. When seeding new demo data, default to Sri Lanka unless explicitly told otherwise.

## When generating new design artifacts

`SKILL.md` declares this repo as a Claude Code Skill (`vital-design`). For throwaway prototypes / mocks / slides, copy assets out and produce static HTML using the tokens in `colors_and_type.css`. For production-leaning work, edit the relevant project (web or mobile) directly and follow its CLAUDE.md. New visuals should land in the prototype first (`ui_kits/` or `preview/`) only when the work is primarily exploratory.
