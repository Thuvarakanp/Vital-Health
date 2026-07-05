// Vital Design Studio — Library category detail
// Shows ALL variants in a group on a single page

const CATEGORY_META = {
  "Buttons": {
    icon: "plus",
    description: "Every action begins as a button. Sized, scoped, and styled by intent.",
  },
  "Forms": {
    icon: "edit",
    description: "Inputs the user fills in. Default to gentle borders; reserve color for state.",
  },
  "Health": {
    icon: "alert",
    description: "Components specific to clinical data — designed for instant scannability.",
  },
  "Charts": {
    icon: "activity",
    description: "Lightweight data viz — sparklines, progress, completion. No heavy charting library.",
  },
  "Cards": {
    icon: "layers",
    description: "Container surfaces. White on cream is default; pastel marks a content type.",
  },
  "Identity": {
    icon: "user",
    description: "Visual identity for people and orgs — avatars, stacks, status.",
  },
  "Nav": {
    icon: "layers",
    description: "Navigation primitives — sidebar, pill, tabs, segmented.",
  },
  "Feedback": {
    icon: "bell",
    description: "Communicating system state — toast, banner, modal, tooltip, skeleton, empty.",
  },
  "Action": {
    icon: "phone",
    description: "Specialised affordances reserved for high-stakes actions.",
  },
};

// Each variant: which preview file + what portion to show + min height
const VARIANT_PREVIEWS = {
  // BUTTONS — all live in buttons-full.html
  "btn-primary":     { file: "buttons-full.html", height: 260, scope: "All sizes + variants + states" },
  "btn-secondary":   { file: "buttons-full.html", height: 260, scope: "Variants row" },
  "btn-ghost":       { file: "buttons-full.html", height: 260, scope: "Variants row" },
  "btn-destructive": { file: "buttons-full.html", height: 260, scope: "Variants row" },
  "btn-emergency":   { file: "buttons-full.html", height: 260, scope: "Variants row" },
  "btn-icon":        { file: "buttons-full.html", height: 260, scope: "With-icon row" },

  // FORMS
  "field-text":      { file: "text-fields.html",     height: 340, scope: "Default + focused + error + disabled" },
  "field-search":    { file: "text-fields.html",     height: 340, scope: "Search pill (bottom)" },
  "field-textarea":  { file: "text-fields.html",     height: 340, scope: "Multi-line (Reaction notes)" },
  "select":          { file: "select-dropdown.html", height: 300, scope: "Left column" },
  "dropdown-menu":   { file: "select-dropdown.html", height: 300, scope: "Right column" },
  "toggle-switch":   { file: "toggles.html",         height: 280, scope: "Switch row" },
  "checkbox":        { file: "toggles.html",         height: 280, scope: "Checkbox row" },
  "radio":           { file: "toggles.html",         height: 280, scope: "Radio row" },

  // HEALTH
  "blood-badge":   { file: "badges-chips.html", height: 240, scope: "Top row" },
  "severity-chip": { file: "badges-chips.html", height: 240, scope: "Bottom row" },
  "vital-tile":    { file: "vital-tiles.html",  height: 280, scope: "Both tiles" },

  // CHARTS
  "completion":    { file: "completion-rings.html", height: 220, scope: "All 4 ring sizes" },
  "sparkline":     { file: "vital-tiles.html",      height: 280, scope: "Inside each vital tile" },
  "progress-bar":  { file: "progress.html",         height: 280, scope: "Linear bars" },
  "stepper":       { file: "progress.html",         height: 280, scope: "Stepper row" },

  // CARDS
  "card-white":  { file: "cards.html",          height: 260, scope: "Left card (white)" },
  "card-pastel": { file: "cards.html",          height: 260, scope: "Middle card (mint)" },
  "card-dark":   { file: "share-surfaces.html", height: 240, scope: "Right (NFC card)" },

  // IDENTITY
  "avatar":       { file: "avatars.html", height: 380, scope: "Sizes + tones rows" },
  "avatar-stack": { file: "avatars.html", height: 380, scope: "Stack row" },

  // NAV
  "nav-pill":       { file: "bottom-nav.html", height: 240, scope: "Floating pill nav" },
  "nav-sidebar":    { file: "bottom-nav.html", height: 240, scope: "Public/private segmented" },
  "tabs-underline": { file: "tabs.html",       height: 340, scope: "Underline tabs" },
  "tabs-segmented": { file: "tabs.html",       height: 340, scope: "Segmented / Pill tabs" },

  // FEEDBACK
  "toast":       { file: "toasts.html",       height: 360, scope: "All 4 toast variants" },
  "banner":      { file: "banners.html",      height: 320, scope: "Info / Success / Warning / Emergency" },
  "tooltip":     { file: "tooltips.html",     height: 200, scope: "Plain + rich + severity" },
  "modal":       { file: "modals.html",       height: 320, scope: "Destructive + consent" },
  "skeleton":    { file: "skeletons.html",    height: 280, scope: "4 variants" },
  "empty-state": { file: "empty-states.html", height: 380, scope: "4 variants" },

  // ACTION
  "fab-emergency": { file: "share-surfaces.html", height: 240, scope: "Left FAB" },
  "hold-to-call":  { file: "buttons-full.html",  height: 260, scope: "Emergency button (variants row)" },
};

function CategoryDetail({ category }) {
  const meta = CATEGORY_META[category] || { icon: "layers", description: "" };
  const items = COMPONENTS_LIB.filter(c => c.group === category);
  if (items.length === 0) return null;

  // Dedupe by file — if multiple variants share a preview, show one big preview and list all variants under it
  const filesShown = new Set();
  const blocks = [];
  for (const c of items) {
    const v = VARIANT_PREVIEWS[c.id];
    if (!v) {
      blocks.push({ kind: "solo", item: c });
      continue;
    }
    if (filesShown.has(v.file)) {
      const last = blocks[blocks.length - 1];
      if (last && last.kind === "shared" && last.file === v.file) {
        last.items.push(c);
        continue;
      }
    }
    filesShown.add(v.file);
    blocks.push({ kind: "shared", file: v.file, height: v.height, items: [c] });
  }

  return (
    <div style={{ padding: "20px 28px 80px", maxWidth: 920 }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14,
        fontSize: 12, color: "#6B6A63" }}>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 500 }}>Library</span>
        <Icon name="chev" size={10} sw={2}/>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, color: "#0E0E0C" }}>{category}</span>
      </div>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12, background: "#0E0E0C", color: "#FFFFFF",
              display: "grid", placeItems: "center",
            }}>
              <Icon name={meta.icon} size={18} sw={1.75}/>
            </div>
            <h1 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700,
              fontSize: 30, letterSpacing: "-0.02em" }}>{category}</h1>
            <span style={{ marginLeft: 8, fontFamily: "JetBrains Mono, monospace",
              fontSize: 12, color: "#A8A69D" }}>
              {items.length} {items.length === 1 ? "variant" : "variants"}
            </span>
          </div>
          {meta.description && (
            <div style={{ color: "#6B6A63", fontSize: 14, marginTop: 10, maxWidth: 620 }}>
              {meta.description}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>+ Register variant</button>
        </div>
      </div>

      {/* All variants in this category */}
      {blocks.map((block, bi) => (
        <div key={bi} style={{ marginBottom: 22 }}>
          {block.kind === "shared" ? (
            <div>
              {/* Variant chips heading — shows everything inside this preview */}
              <div style={{
                display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 10,
              }}>
                <span style={groupLabel}>Variants in this preview ·</span>
                {block.items.map(it => (
                  <span key={it.id} style={{
                    background: "#FFFFFF", border: "1px solid #ECEAE4",
                    padding: "4px 10px", borderRadius: 999,
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11.5,
                    color: "#0E0E0C",
                  }}>
                    {it.name}
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10,
                      color: "#A8A69D", fontWeight: 400 }}>{it.uses}×</span>
                    {it.status === "new" && (
                      <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                        padding: "0 5px", borderRadius: 4, fontSize: 8, fontWeight: 700,
                        letterSpacing: "0.06em" }}>NEW</span>
                    )}
                  </span>
                ))}
                <a href={`../../preview/${block.file}`} target="_blank" style={{
                  marginLeft: "auto",
                  color: "#6B6A63", fontSize: 11, textDecoration: "none",
                  fontFamily: "Bricolage Grotesque", fontWeight: 600,
                  display: "inline-flex", alignItems: "center", gap: 4,
                }}>
                  Open standalone <Icon name="arrow" size={10} sw={2}/>
                </a>
              </div>
              {/* Live preview iframe */}
              <div style={{
                background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 18,
                overflow: "hidden",
              }}>
                <iframe src={`../../preview/${block.file}`}
                  title={block.items.map(i => i.name).join(", ")}
                  style={{ width: "100%", height: block.height, border: "none", display: "block" }}/>
              </div>
              {/* Variant table */}
              <div style={{ marginTop: 10, background: "#FFFFFF", border: "1px solid #ECEAE4",
                borderRadius: 12, overflow: "hidden" }}>
                {block.items.map((it, i) => (
                  <div key={it.id} style={{
                    display: "grid", gridTemplateColumns: "1fr 140px 80px",
                    gap: 12, padding: "10px 14px", alignItems: "center",
                    borderBottom: i < block.items.length - 1 ? "1px solid #F2EFE8" : "none",
                  }}>
                    <div>
                      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
                        display: "flex", alignItems: "center", gap: 6 }}>
                        {it.name}
                        {it.status === "new" && (
                          <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                            padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                            letterSpacing: "0.06em" }}>NEW</span>
                        )}
                      </div>
                      <div style={{ fontSize: 12, color: "#6B6A63", marginTop: 2 }}>
                        {usageCopy(it.id, it.name)}
                      </div>
                    </div>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                      color: "#A8A69D" }}>{it.id}</span>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                      color: "#0E0E0C", fontWeight: 600 }}>{it.uses} usages</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 14,
              padding: 14, fontSize: 13, color: "#6B6A63" }}>
              <strong style={{ color: "#0E0E0C" }}>{block.item.name}</strong> — no preview file registered.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function usageCopy(id, name) {
  const map = {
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
  return map[id] || `${name} component.`;
}

Object.assign(window, { CategoryDetail, CATEGORY_META });
