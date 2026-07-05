# Vital · HealthOS Admin — UI Kit

Web-based panel used by partner hospitals, labs, and insurance staff. Two views are fully mocked; the rest are nav placeholders so the structure reads.

## Files

- `index.html` — bootstraps React + Babel, sidebar-driven view router
- `browser-window.jsx` — desktop window chrome (starter component)
- `components/Sidebar.jsx` — org switcher, primary nav, Pro upsell card
- `components/TopBar.jsx` — page title, ⌘K search, "Add patient" CTA, bell, user avatar
- `components/PatientsView.jsx` — filter chips, patient table with avatar/ID/blood/sync columns, **patient drawer** with stats + allergies + recent activity
- `components/DashboardView.jsx` — greeting hero, 4-pastel-tile stat row, activity feed, awaiting-consent list

## Run

Open `index.html` directly — all browser-side.

## Notes

- The Admin Panel reuses `Shared.jsx` from the mobile UI kit for icons + `BloodBadge` etc — keeps the system coherent. If you fork either side, keep these in lockstep.
- Records / Claims / Settings views are intentionally blank with a disclaimer; fill them in as those product surfaces are designed.
