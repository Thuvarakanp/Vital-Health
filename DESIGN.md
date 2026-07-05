# DESIGN.md — the dynamic Vital system

This file is the contract between the **Design Studio admin** and the rest of the Vital product. Everything visible in the patient app, the partner admin panel, and the public emergency-profile web view is driven by data the admin maintains in one place. *(HealthOS is the underlying record system — the per-surface sub-label users see; Vital is the wordmark and brand.)*

> If you're a designer/PM: this is your map for what's editable, who edits it, and how a change propagates.
> If you're an engineer: treat this as the source-of-truth schema reference. The runtime reads these definitions; do not hard-code copies of anything documented here.

---

## The three things the admin maintains

| Surface | What the admin edits | Where it lives |
| --- | --- | --- |
| **Design system** | colors, typography, spacing, radii, shadows, motion, components, content rules, brand identity | `ui_kits/design_admin/` + `colors_and_type.css` |
| **Medical profile schema** | which fields exist on a patient record (name, blood, allergies, vaccinations, custom…), their types, required state, public/private visibility | Profile fields tab in the Studio |
| **Admin panel schema** | which views (Dashboard, Patients, Records, Claims, Consents…) appear in the partner admin, which columns appear in each table, role permissions | Admin views tab in the Studio |

The patient app, the partner admin, and the public emergency profile **read from these schemas at runtime**. Changes ship via Publish (versioned `v3.4 → v3.5-draft → v3.5`).

---

## File layout

```
.
├── DESIGN.md                          ← you are here
├── README.md                          ← brand + content + visual foundations
├── SKILL.md                           ← Agent Skill manifest
├── colors_and_type.css                ← CSS custom properties — the runtime token store
├── assets/
│   ├── logo.svg                       ← editable in Brand → Logo
│   ├── logo-lockup.svg
│   └── icons/                         ← Lucide stand-in; replace with bespoke set
├── preview/                           ← Design System card previews (registered in DS tab)
├── ui_kits/
│   ├── mobile_app/                    ← patient iOS/Android prototype
│   ├── emergency_profile/             ← public web view shown on QR/NFC scan
│   ├── user_dashboard/                ← patient web command center
│   ├── admin_panel/                   ← partner hospital/lab admin
│   └── design_admin/                  ← THIS admin — the Design Studio
└── slides/                            ← (none yet)
```

---

## The Design Studio (`ui_kits/design_admin/`)

The admin's command surface. Three-pane layout:

1. **Left sidebar** — nav grouped into *Brand*, *Tokens*, *Components*, *Dynamic schemas*, *Release*.
2. **Center editor** — context-aware for the selected section.
3. **Right live preview** — re-renders an affected surface as the admin edits.

Bottom-left "Unpublished" pill shows pending change count. Top-right "Publish v3.5 →" promotes the draft to production.

### Sections in the Studio

| Section | What it edits | Affects |
| --- | --- | --- |
| Brand → Identity | name, tagline | every header, the emergency profile brand strip |
| Brand → Logo & marks | logomark, wordmark, favicon | sidebars, brand strips, NFC card |
| Tokens → Colors | 19 named color tokens | every surface |
| Tokens → Typography | font family, scale, weights | every text element |
| Tokens → Spacing & radii | base-4 spacing scale, radius scale | every box |
| Tokens → Shadows | nav shadow, emergency-FAB shadow | nav, FAB |
| Tokens → Motion | easing curves, default durations | every transition |
| Components → Library | 21 named components, status (stable/new) | wherever they're used |
| Components → Content rules | tone, casing, units, emoji policy | every copy string |
| Dynamic schemas → Profile fields | medical-record schema | mobile app, dashboard, emergency profile, admin patient drawer |
| Dynamic schemas → Admin views | partner admin nav + table columns | admin panel |
| Dynamic schemas → Permissions | role → view/column matrix | admin panel |
| Release → Version history | published versions | log only |
| Release → Environments | dev / staging / prod targets | publish pipeline |

### Token storage

All tokens are CSS custom properties in `colors_and_type.css`. The Studio's "Publish" action rewrites this file. Engineers consuming the system should read from `var(--*)` exclusively — never hard-code hex or pixel values that exist as tokens. Hand-rolled exceptions belong in a code review, not in the tokens.

---

## How the medical profile is dynamic

The profile schema is a list of typed fields. Each field has:

| Property | Values | Purpose |
| --- | --- | --- |
| `id` | snake_case string | API key, never renames once published |
| `label` | string | user-facing field name (translatable) |
| `type` | `text` · `date` · `enum` · `image` · `list` · `contact` · `policy` · `files` | controls the input UI and the rendering |
| `required` | bool | enforced on profile save |
| `visibility` | `public` · `private` | governs what shows on the emergency web view by default |
| `group` | `Identity` · `Clinical` · `Contacts` · `Coverage` · `Records` · ... | section grouping in UI |
| `options` | string[] (for `enum` only) | enum values |
| `fields` | string[] (for `list` only) | sub-fields of each list item |

### The current v3.5-draft schema

| Group | Field | Type | Req | Visibility |
| --- | --- | --- | --- | --- |
| Identity | Full name | text | ✓ | public |
| Identity | Date of birth | date | ✓ | public |
| Identity | Sex | enum | ✓ | public |
| Identity | Blood type | enum | ✓ | public |
| Identity | Profile photo | image | — | public |
| Clinical | Drug allergies | list | — | public |
| Clinical | Conditions | list | — | public |
| Clinical | Medications | list | — | public |
| Clinical | Vaccinations | list | — | private (**new in v3.5**) |
| Contacts | Emergency contact | contact | ✓ | public |
| Contacts | General physician | contact | — | private |
| Coverage | Insurance policy | policy | — | private |
| Records | Lab reports | files | — | private |
| Records | Imaging files | files | — | private (**new in v3.5**) |

### Rules of changing the schema

- **Adding a field is non-breaking.** New fields appear empty on existing profiles.
- **Removing a field is soft.** The field hides everywhere but data persists for 90 days; restore by re-adding.
- **Changing a field's `type` is breaking** and requires a migration script. The Studio refuses the action without one.
- **Changing `visibility` from public→private** instantly hides that section on every active emergency profile link.
- **Renaming `label` is fine.** Renaming `id` is forbidden once published.

### How surfaces consume the schema

- **Mobile app `EmergencyProfileScreen`** — iterates fields in their group order, renders by `type`, hides `private` ones from public preview mode.
- **Public web `emergency_profile/index.html`** — server-renders only `visibility: public` fields. No JavaScript on the page; safe for any browser.
- **User dashboard** — every "Add / Edit ___" button on the dashboard maps to one field's editor. Completion ring percentage = fields with values ÷ fields with `required: true` plus a weighted count of optionals.
- **Admin panel patient drawer** — exposes the same fields, gated by clinician role permissions.

---

## How the admin panel is dynamic

The partner-org admin panel (used by hospitals, labs, insurance) is also schema-driven.

### Sidebar views

Each view has `id`, `icon`, `label`, `enabled` (toggle), `roles` (which staff roles can see it).

Current v3.5 views:

| View | Roles | Status |
| --- | --- | --- |
| Dashboard | All staff | Live |
| Patients | All staff | Live |
| Records / labs | Clinicians, Lab | Live |
| Insurance claims | Billing | Live |
| Patient consents | Admin | **New in v3.5** — disabled by default |

### Table columns

Each column in the Patients table is independently toggleable per org. Default columns: Avatar, Patient name, Vital ID, Blood type, Last sync, Linked doctor, Status. v3.5 introduces an optional Insurance column.

### Permissions matrix

Each role × view combination has `view` / `edit` / `none`. The Studio's *Permissions* tab is the canonical editor (stubbed for now). Engineers should never hand-roll role checks — read the matrix at sign-in and cache for the session.

---

## Publishing flow

1. Admin opens the Studio. Working draft is `v(current+1)-draft`.
2. They edit tokens, components, and/or schemas. Each unsaved edit increments the "Unpublished" counter in the sidebar.
3. **Preview** renders the affected surfaces against the draft. Engineers can also pull the draft URL onto staging.
4. **Publish v(N) →** writes the draft to production. The previous version is archived and rollback-able.
5. Patient apps and admin panels fetch the latest schema on next session (no force-update required for additive changes).

Breaking changes (type changes, field removals) require an *engineer ack* in the Studio modal before publish.

---

## What's NOT yet in the Studio

These are open to-dos:

- **Spacing & radii sliders** — currently stubs; intend to expose every CSS var in `colors_and_type.css`
- **Shadow editor** — same, plus a live shadow-stack preview
- **Motion** — easing curve picker + duration scrubber
- **Content rules** — a small CMS for tone, casing, banned words, voice examples
- **Permissions** — role × view × column matrix UI
- **Environments** — promotion pipeline (dev → staging → prod), per-env override
- **Audit log** — every change in version history is currently summarised; need full diff view
- **Translation** — `label` strings should be locale-aware

When you build these, register their preview cards in `preview/` and update this file.

---

## A word on the brand

Vital lives at the intersection of **clinical clarity** and **calm reassurance**. Every change in the Studio should be tested against the question: *would a panicking bystander reading this emergency card find what they need in under 2 seconds?* That trumps cleverness, every time.
