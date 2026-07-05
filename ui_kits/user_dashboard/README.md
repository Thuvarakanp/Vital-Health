# Vital · HealthOS Dashboard — UI Kit

The patient command center. A web dashboard where someone configures their entire Vital record: profiles, allergies, conditions, medications, lab reports, vitals, connections to hospitals/labs/insurance, share & privacy settings, and account.

## Files

- `index.html` — bootstraps React + Babel, single-page layout
- `components/Sidebar.jsx` — logo, profile switcher with **completion ring**, grouped nav (Overview, Health data, Network, Account), Pro card
- `components/Hero.jsx` — sticky top bar with global search, hero greeting block with KPIs and big completion ring
- `components/VitalsPanel.jsx` — four-tile vitals strip with **mini sparklines**; watch-state pulse dot
- `components/HealthPanels.jsx` — allergies (severity-driven), medications (refill alerts), conditions, labs; shared `PanelCard` chrome
- `components/SideAndPanels.jsx` — connections, profiles, share card (dark capsule with QR + per-section privacy toggles), recent activity timeline

## Layout

```
┌─────────┬──────────────────────────────────────────────────────┐
│         │  Top bar (search · Scan report · Share card)        │
│ Sidebar │  Hero (greeting · KPIs · completion ring)           │
│         │  Vitals strip (4 tiles)                              │
│         │ ┌────────────────────────┬──────────────────────────┐│
│  Pro    │ │ Allergies              │ My health card (dark)    ││
│  card   │ │ Medications            │ Profiles you manage      ││
│         │ │ Conditions │ Labs      │ Recent activity          ││
│         │ │ Connections            │                          ││
└─────────┴────────────────────────────────────────────────────────┘
```

## New design-system patterns introduced

- **Completion ring** (`CompletionRing` in `Sidebar.jsx`) — circular progress; ink → red → amber → green based on completeness
- **Vital tile with sparkline** (`VitalTile` in `VitalsPanel.jsx`) — pastel-tinted stat tile with last-7-points trend
- **Refill alert row** (`MedRow` in `HealthPanels.jsx`) — days-left counter turns red ≤ 7d
- **Connection row** (`ConnectionsPanel`) — logo-tile + status pill (connected / pending)
- **Privacy switch list** — section list inside dark capsule with public/private toggles
- **Activity timeline** — single-line "who did what when" with circular avatar

## Run

Open `index.html` directly in a browser. All browser-side React.
