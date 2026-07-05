// Component library data — single source of truth for the Studio.
// Drives Library nav, ComponentsEditor grid, and CategoryDetail pages.

import type { IconName } from "./icons";

export type ComponentStatus = "stable" | "new";

export interface ComponentEntry {
  id: string;
  name: string;
  group: string;
  uses: number;
  status: ComponentStatus;
}

export const COMPONENTS_LIB: ComponentEntry[] = [
  { id: "btn-primary",     name: "Primary button",     group: "Buttons",  uses: 47, status: "stable" },
  { id: "btn-secondary",   name: "Secondary button",   group: "Buttons",  uses: 32, status: "stable" },
  { id: "btn-ghost",       name: "Ghost button",       group: "Buttons",  uses: 18, status: "stable" },
  { id: "btn-destructive", name: "Destructive button", group: "Buttons",  uses:  6, status: "new" },
  { id: "btn-emergency",   name: "Emergency button",   group: "Buttons",  uses:  4, status: "stable" },
  { id: "btn-icon",        name: "Icon button",        group: "Buttons",  uses: 22, status: "stable" },

  { id: "field-text",      name: "Text field",         group: "Forms",    uses: 24, status: "stable" },
  { id: "field-search",    name: "Search field",       group: "Forms",    uses:  5, status: "stable" },
  { id: "field-textarea",  name: "Textarea",           group: "Forms",    uses:  3, status: "new" },
  { id: "select",          name: "Select",             group: "Forms",    uses: 11, status: "new" },
  { id: "dropdown-menu",   name: "Dropdown menu",      group: "Forms",    uses:  7, status: "new" },
  { id: "toggle-switch",   name: "Toggle switch",      group: "Forms",    uses: 14, status: "stable" },
  { id: "checkbox",        name: "Checkbox",           group: "Forms",    uses:  9, status: "new" },
  { id: "radio",           name: "Radio",              group: "Forms",    uses:  5, status: "new" },

  { id: "blood-badge",     name: "Blood badge",        group: "Health",   uses: 12, status: "stable" },
  { id: "severity-chip",   name: "Severity chip",      group: "Health",   uses: 18, status: "stable" },
  { id: "vital-tile",      name: "Vital tile",         group: "Health",   uses:  4, status: "stable" },
  { id: "completion",      name: "Completion ring",    group: "Charts",   uses:  6, status: "stable" },
  { id: "sparkline",       name: "Sparkline",          group: "Charts",   uses:  4, status: "stable" },
  { id: "progress-bar",    name: "Progress bar",       group: "Charts",   uses:  3, status: "new" },
  { id: "stepper",         name: "Stepper",            group: "Charts",   uses:  2, status: "new" },

  { id: "card-white",      name: "Card (white)",       group: "Cards",    uses: 64, status: "stable" },
  { id: "card-pastel",     name: "Card (pastel)",      group: "Cards",    uses: 28, status: "stable" },
  { id: "card-dark",       name: "Card (capsule)",     group: "Cards",    uses:  6, status: "stable" },
  { id: "card-item-outline", name: "Item card (outlined)", group: "Cards", uses: 22, status: "new" },
  { id: "section-card",    name: "Section card",       group: "Cards",    uses: 19, status: "new" },
  { id: "section-header",  name: "Section header",     group: "Cards",    uses: 19, status: "new" },

  { id: "avatar",          name: "Avatar",             group: "Identity", uses: 38, status: "new" },
  { id: "avatar-stack",    name: "Avatar stack",       group: "Identity", uses:  3, status: "new" },

  { id: "nav-pill",        name: "Pill nav (dark)",    group: "Nav",      uses:  3, status: "stable" },
  { id: "nav-sidebar",     name: "Sidebar",            group: "Nav",      uses:  4, status: "stable" },
  { id: "tabs-underline",  name: "Underline tabs",     group: "Nav",      uses:  4, status: "new" },
  { id: "tabs-segmented",  name: "Segmented control",  group: "Nav",      uses:  6, status: "stable" },

  { id: "toast",           name: "Toast",              group: "Feedback", uses:  9, status: "new" },
  { id: "banner",          name: "Banner / alert",     group: "Feedback", uses:  7, status: "new" },
  { id: "tooltip",         name: "Tooltip",            group: "Feedback", uses: 14, status: "new" },
  { id: "modal",           name: "Modal / dialog",     group: "Feedback", uses:  5, status: "new" },
  { id: "skeleton",        name: "Skeleton loader",    group: "Feedback", uses:  8, status: "new" },
  { id: "empty-state",     name: "Empty state",        group: "Feedback", uses: 11, status: "new" },

  { id: "fab-emergency",   name: "Emergency FAB",      group: "Action",   uses:  2, status: "stable" },
  { id: "hold-to-call",    name: "Hold-to-call",       group: "Action",   uses:  2, status: "stable" },
];

export interface CategoryMeta {
  icon: IconName;
  description: string;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  "Buttons":  { icon: "plus",     description: "Every action begins as a button. Sized, scoped, and styled by intent." },
  "Forms":    { icon: "edit",     description: "Inputs the user fills in. Default to gentle borders; reserve color for state." },
  "Health":   { icon: "alert",    description: "Components specific to clinical data — designed for instant scannability." },
  "Charts":   { icon: "activity", description: "Lightweight data viz — sparklines, progress, completion. No heavy charting library." },
  "Cards":    { icon: "layers",   description: "Container surfaces. White on cream is default; pastel marks a content type." },
  "Identity": { icon: "user",     description: "Visual identity for people and orgs — avatars, stacks, status." },
  "Nav":      { icon: "layers",   description: "Navigation primitives — sidebar, pill, tabs, segmented." },
  "Feedback": { icon: "bell",     description: "Communicating system state — toast, banner, modal, tooltip, skeleton, empty." },
  "Action":   { icon: "phone",    description: "Specialised affordances reserved for high-stakes actions." },
};

// Per-component usage copy shown in CategoryDetail
const USAGE_COPY: Record<string, string> = {
  "btn-primary":     "Highest-priority action — one per surface.",
  "btn-secondary":   "Adjacent actions sharing weight with primary.",
  "btn-ghost":       "Tertiary actions or when chrome should disappear.",
  "btn-destructive": "Pair with a destructive-confirm modal.",
  "btn-emergency":   "Reserved for the one-tap emergency call.",
  "btn-icon":        "Square 32–40px icon-only button.",
  "field-text":      "Standard text input. Label above, helper below.",
  "field-search":    "Pill-shaped search with leading icon + ⌘K hint.",
  "field-textarea":  "Multi-line input. Min height 60px.",
  "select":          "Single-value picker for predefined enums.",
  "dropdown-menu":   "Action menu with sections, shortcuts, danger items.",
  "toggle-switch":   "Boolean state — applies on click.",
  "checkbox":        "Multi-select within a group.",
  "radio":           "Single-select within 2–5 options.",
  "blood-badge":     "The single most-scanned datum on emergency profile.",
  "severity-chip":   "Mild / Moderate / Severe semantic chip.",
  "vital-tile":      "Vital reading + 7-point trend + watch pulse.",
  "completion":      "Profile setup progress — red → amber → green → ink.",
  "sparkline":       "7-point trend chart inside a vital tile.",
  "progress-bar":    "Linear progress — semantic color when state-driven.",
  "stepper":         "Multi-step onboarding indicator.",
  "card-white":      "Default container — border on white canvas.",
  "card-pastel":     "Content-type card with paired pastel/ink palette.",
  "card-dark":       "Dark capsule — NFC card, share panel.",
  "card-item-outline": "Outlined row card (1px border) that fills cream + lifts 1px on hover. Used inside Section cards.",
  "section-card":    "Outer surface card — 28px padding, 24px radius, no border, no shadow. The canonical container.",
  "section-header":  "Big bold title (24px) + muted summary line + ghost Add pill. Pairs with section-card.",
  "avatar":          "Initials by default, tone follows palette.",
  "avatar-stack":    "Group of profiles, max 4 + overflow.",
  "nav-pill":        "Floating dark pill nav.",
  "nav-sidebar":     "Persistent left nav with groups.",
  "tabs-underline":  "Underline tabs with optional counts.",
  "tabs-segmented":  "Light segmented (3 options) or dark pill.",
  "toast":           "Ephemeral feedback. Bottom-right desktop, bottom-center mobile.",
  "banner":          "Persistent inline alert — acknowledged, not dismissed.",
  "tooltip":         "Hover/focus reveal — one short line ideally.",
  "modal":           "Block flow only for consent or destructive actions.",
  "skeleton":        "Fetch-state placeholder. Match the final layout shape.",
  "empty-state":     "Direct user to the action that fills the void.",
  "fab-emergency":   "Single floating action — the emergency call.",
  "hold-to-call":    "1.2s dwell-time confirmation to prevent misdials.",
};

export function usageCopy(id: string, name: string): string {
  return USAGE_COPY[id] ?? `${name} component.`;
}
