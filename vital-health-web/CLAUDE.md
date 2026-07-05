@AGENTS.md

# vital-health-web

Production Next.js port of the Vital UI kits (prototypes live one level up in `../ui_kits/`, `../preview/`, `../colors_and_type.css`).

## Stack

- **Next.js 16.2** (App Router, Turbopack default — no `--turbopack` flag needed)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4** — configured via `@import "tailwindcss"` + `@theme inline` blocks in `globals.css`. There is no `tailwind.config.ts`.
- Fonts: Bricolage Grotesque + JetBrains Mono via `next/font/google` (variables `--font-bricolage`, `--font-jetbrains-mono`, aliased to `--font-display`/`--font-mono` in `globals.css` so ported components keep working).

## Run

```
npm run dev      # http://localhost:3000
npm run build    # production build + TS check + static generation
npm start        # serve production build
```

## Structure

```
src/
├── app/
│   ├── layout.tsx              ← root layout + font setup
│   ├── globals.css             ← all design tokens + Tailwind @theme mapping
│   ├── page.tsx                ← landing — list of routes
│   ├── dashboard/page.tsx      ← /dashboard (patient surface)
│   ├── admin/page.tsx          ← /admin (partner surface, internal nav state)
│   └── studio/page.tsx         ← /studio (design system admin, internal nav state)
├── components/
│   ├── brand/                  ← VitalMark, BrandLockup
│   ├── primitives/             ← Icon, IconButton, BloodBadge, SeverityChip
│   ├── dashboard/              ← Sidebar, Hero, VitalsPanel, HealthPanels, SideAndPanels, PanelCard, CompletionRing
│   ├── admin/                  ← Sidebar, TopBar, Dashboard, Patients
│   └── studio/                 ← StudioTopBar, StudioSidebar, PreviewPane, editor-shell, BrandEditors, TokenEditors, FoundationsEditors, SchemaEditors, ComponentDetail
└── lib/
    ├── icons.tsx               ← IconName union + 27 hand-traced SVG paths
    └── components-lib.ts       ← COMPONENTS_LIB + CATEGORY_META + usageCopy (Studio data)

public/
├── preview/                    ← copied from ../preview/ — Studio Library iframes resolve to /preview/<file>
└── colors_and_type.css         ← copied so preview HTML files keep finding their tokens
```

## Patterns

- **Inline styles over Tailwind** by default. Every color is `var(--canvas-sunk)`, `var(--ink-2)` etc. — never a raw `#hex`. Tailwind utilities are set up but only worth reaching for in genuinely new components. The `@theme inline` block in `globals.css` exposes a subset of tokens as utilities (`bg-canvas-sunk`, `text-ink-2`, `border-border`) for that case.
- **Server components by default.** Components with `useState`/`useEffect`/event handlers carry `"use client"` at the top. Examples: `IconButton`, dashboard `Sidebar`, admin `Patients` (table + drawer state), Studio editors with sliders / search / tabs.
- **Internal nav state in `/admin` and `/studio`.** Both are single client pages with a `useState` switch on a section string — mirrors the original prototype `App` components. No route segments per section (yet); `/admin?nav=patients` style links would be a future refinement.

## When editing

- Token edits go in `globals.css` first (and ideally also in the prototype's `../colors_and_type.css` so both stay in sync). Both files have the same `:root` block.
- Icon set: edit `src/lib/icons.tsx` — every entry adds to the `IconName` union automatically via `satisfies Record<string, ReactNode>`.
- Studio component library: edit `src/lib/components-lib.ts` — both the grid view (`ComponentsEditor`) and the category detail (`CategoryDetail`) read from it.

## Brand rules (mirror of root CLAUDE.md)

- Wordmark is **Vital**, single word. Surfaces wear a sub-label: `HEALTHOS · DASHBOARD`, `HEALTHOS · ADMIN`, `HEALTHOS · STUDIO`. Use `<BrandLockup surface="…" />`.
- Identifier field is **"Vital ID"**, stamps use **`VTL`** prefix (e.g. `VTL · VTHRN · A+ · v3.5`).
- Sentence case for headings/buttons/labels. No emoji except 👋 on onboarding. No exclamation marks. No marketing hype words.
- Icons are Lucide stand-ins at 24×24, 1.75px stroke, round caps.
- 8px spacing grid with one 4px half-step (`--space-0_5`) for icon-text gaps only.
- No drop shadows except the floating dark bottom nav and the emergency-call FAB pulse.
