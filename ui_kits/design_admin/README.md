# Vital · HealthOS Studio — Design Studio (admin UI kit)

The admin's command surface. From here a designer/PM maintains:

- **Brand** identity (logo, name, tagline)
- **Design tokens** (colors, type, spacing, radii, shadows, motion)
- **Component library** (registry of every reusable piece, marked stable/new)
- **Profile schema** — the dynamic field definitions that drive the patient medical record on every surface
- **Admin panel schema** — the views and table columns the partner orgs see
- **Permissions** — role × view matrix (stubbed)
- **Release** — version history and environment targets (stubbed)

## Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  Logo · Design Studio · v3.4→v3.5-draft · Preview · Publish     │
├────────┬─────────────────────────────────────────────┬───────────┤
│ Brand  │                                             │           │
│ Tokens │       Center editor for active section      │   Live    │
│ Cpts   │           (Colors / Type / Schema)          │  preview  │
│ Schema │                                             │   pane    │
│ Release│                                             │           │
└────────┴─────────────────────────────────────────────┴───────────┘
```

The right pane shows a contextual mock: a phone mock for color/profile-schema edits, a tiny patient table for admin-schema, a type specimen for typography, components for the component library.

## Files

- `index.html` — bootstraps React + Babel, wires sections to the sidebar
- `components/StudioTopBar.jsx` — top bar with version, Preview, Discard, Publish
- `components/StudioSidebar.jsx` — grouped section nav, build-status pill
- `components/TokenEditors.jsx` — Colors, Typography, Components library editors
- `components/SchemaEditors.jsx` — Profile-fields and Admin-views editors (the "dynamic" parts)
- `components/PreviewPane.jsx` — right-side live preview surface

## Responsive

Preview pane hides under 1100px. Sidebar hides under 800px (would become a slide-in drawer in production).

## Sections wired but not built

`brand`, `logo`, `spacing`, `shadows`, `motion`, `content`, `permissions`, `history`, `deploys` are all sidebar links that route to a stub message. Build their editors next.
