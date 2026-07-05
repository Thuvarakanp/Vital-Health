// Vital Design Studio — Token editors
// Color, Typography, Spacing, Component library, Content rules

// =================================================================
// COLOR EDITOR
// =================================================================
const COLOR_GROUPS = [
  { name: "Canvas & surface", tokens: [
    { id: "canvas",        label: "Canvas",        hex: "#F4F2EC", role: "Backdrop" },
    { id: "canvas-sunk",   label: "Canvas sunk",   hex: "#ECE9E1", role: "Nested well" },
    { id: "surface",       label: "Surface",       hex: "#FFFFFF", role: "Cards" },
    { id: "surface-dark",  label: "Capsule",       hex: "#161512", role: "Nav, button" },
  ]},
  { name: "Ink", tokens: [
    { id: "ink-1",  label: "Ink 1", hex: "#0E0E0C", role: "Primary text" },
    { id: "ink-2",  label: "Ink 2", hex: "#6B6A63", role: "Secondary" },
    { id: "ink-3",  label: "Ink 3", hex: "#A8A69D", role: "Hint" },
  ]},
  { name: "Semantic", tokens: [
    { id: "emergency", label: "Emergency", hex: "#E14A3F", role: "SOS, allergies", changed: true },
    { id: "healthy",   label: "Healthy",   hex: "#2E8B5E", role: "Confirmed" },
    { id: "info",      label: "Info",      hex: "#2F6FCE", role: "Tips, links" },
    { id: "warning",   label: "Warning",   hex: "#D69A1B", role: "Pending" },
  ]},
  { name: "Pastel content", tokens: [
    { id: "mint",   label: "Mint",   hex: "#DCEDD7", role: "Conditions" },
    { id: "peach",  label: "Peach",  hex: "#FDD9C4", role: "Highlight" },
    { id: "butter", label: "Butter", hex: "#F8E5A1", role: "Warning bg" },
    { id: "sky",    label: "Sky",    hex: "#CDE7F1", role: "Meds bg" },
    { id: "lilac",  label: "Lilac",  hex: "#DCD3F0", role: "Decorative" },
  ]},
];

function ColorEditor() {
  const [selected, setSelected] = React.useState("emergency");
  return (
    <EditorShell
      title="Colors"
      subtitle="19 tokens across canvas, ink, semantic, and pastel content surfaces."
      actions={<button style={ghostBtn}>+ Add token</button>}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {COLOR_GROUPS.map(g => (
          <div key={g.name}>
            <div style={groupLabel}>{g.name}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 10 }}>
              {g.tokens.map(t => (
                <button key={t.id} onClick={() => setSelected(t.id)} style={{
                  all: "unset", cursor: "pointer", display: "flex", flexDirection: "column",
                  background: "#FFF", border: selected === t.id ? "2px solid #0E0E0C" : "1px solid #E8E4D8",
                  borderRadius: 14, overflow: "hidden", padding: 0,
                  position: "relative",
                }}>
                  <div style={{ height: 56, background: t.hex }}/>
                  {t.changed && (
                    <span style={{
                      position: "absolute", top: 6, right: 6,
                      width: 7, height: 7, borderRadius: 999, background: "#D69A1B",
                      boxShadow: "0 0 0 2px rgba(255,255,255,0.85)",
                    }}/>
                  )}
                  <div style={{ padding: "8px 10px" }}>
                    <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12 }}>{t.label}</div>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10.5, color: "#6B6A63", marginTop: 1 }}>
                      {t.hex}
                    </div>
                    <div style={{ fontSize: 10, color: "#A8A69D", marginTop: 1 }}>{t.role}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

// =================================================================
// TYPOGRAPHY EDITOR
// =================================================================
const TYPE_SCALE = [
  { id: "display-xl", label: "Display XL", size: 56, lh: 56, weight: 700, sample: "How can I help" },
  { id: "display-lg", label: "Display LG", size: 44, lh: 48, weight: 700, sample: "Emergency profile" },
  { id: "display-md", label: "Display MD", size: 32, lh: 36, weight: 700, sample: "Good morning, Vithuran" },
  { id: "title",      label: "Title",      size: 22, lh: 28, weight: 600, sample: "Drug allergies" },
  { id: "body",       label: "Body",       size: 16, lh: 24, weight: 400, sample: "Severe reaction to penicillin · anaphylaxis recorded." },
  { id: "label",      label: "Label",      size: 13, lh: 16, weight: 500, sample: "BLOOD TYPE", upper: true },
];

function TypeEditor() {
  return (
    <EditorShell
      title="Typography"
      subtitle="Bricolage Grotesque for display & body, JetBrains Mono for monospace."
      actions={<button style={ghostBtn}>Browse fonts</button>}
    >
      {/* Font family pickers */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        <FontPicker label="Display + body" current="Bricolage Grotesque" source="Google Fonts"/>
        <FontPicker label="Monospace" current="JetBrains Mono" source="Google Fonts"/>
      </div>

      <div style={groupLabel}>Scale · 6 sizes</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
        {TYPE_SCALE.map(t => (
          <div key={t.id} style={{
            display: "grid", gridTemplateColumns: "180px 1fr 240px",
            gap: 16, padding: "12px 16px", alignItems: "center",
            background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 14,
          }}>
            <div>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13 }}>{t.label}</div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63", marginTop: 2 }}>
                {t.size} / {t.lh} · {t.weight}
              </div>
            </div>
            <div style={{
              fontFamily: "Bricolage Grotesque", fontSize: t.size > 28 ? 22 : t.size,
              lineHeight: 1.1, fontWeight: t.weight, letterSpacing: t.size > 28 ? "-0.01em" : "normal",
              textTransform: t.upper ? "uppercase" : "none",
              color: "#0E0E0C", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {t.sample}
            </div>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <NumberInput label="size" value={t.size}/>
              <NumberInput label="lh" value={t.lh}/>
              <NumberInput label="w" value={t.weight}/>
            </div>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

function FontPicker({ label, current, source }) {
  return (
    <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 14, padding: 14 }}>
      <div style={{ fontSize: 11, color: "#6B6A63", textTransform: "uppercase",
        letterSpacing: "0.06em", fontWeight: 500, marginBottom: 6 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 18 }}>{current}</span>
        <Icon name="chevDown" size={14} style={{ color: "#A8A69D" }}/>
      </div>
      <div style={{ fontSize: 11, color: "#A8A69D", marginTop: 4 }}>{source}</div>
    </div>
  );
}

function NumberInput({ label, value }) {
  return (
    <div style={{
      background: "#F4F2EC", padding: "4px 8px", borderRadius: 8,
      display: "flex", alignItems: "center", gap: 6,
    }}>
      <span style={{ fontSize: 9, color: "#6B6A63", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</span>
      <input value={value} readOnly style={{
        border: "none", background: "transparent", outline: "none",
        width: 28, fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 600,
      }}/>
    </div>
  );
}

// =================================================================
// COMPONENT LIBRARY
// =================================================================
const COMPONENTS_LIB = [
  { id: "btn-primary",     name: "Primary button",     group: "Buttons",  uses: 47, status: "stable"  },
  { id: "btn-secondary",   name: "Secondary button",   group: "Buttons",  uses: 32, status: "stable"  },
  { id: "btn-ghost",       name: "Ghost button",       group: "Buttons",  uses: 18, status: "stable"  },
  { id: "btn-destructive", name: "Destructive button", group: "Buttons",  uses:  6, status: "new"     },
  { id: "btn-emergency",   name: "Emergency button",   group: "Buttons",  uses:  4, status: "stable"  },
  { id: "btn-icon",        name: "Icon button",        group: "Buttons",  uses: 22, status: "stable"  },

  { id: "field-text",      name: "Text field",         group: "Forms",    uses: 24, status: "stable"  },
  { id: "field-search",    name: "Search field",       group: "Forms",    uses:  5, status: "stable"  },
  { id: "field-textarea",  name: "Textarea",           group: "Forms",    uses:  3, status: "new"     },
  { id: "select",          name: "Select",             group: "Forms",    uses: 11, status: "new"     },
  { id: "dropdown-menu",   name: "Dropdown menu",      group: "Forms",    uses:  7, status: "new"     },
  { id: "toggle-switch",   name: "Toggle switch",      group: "Forms",    uses: 14, status: "stable"  },
  { id: "checkbox",        name: "Checkbox",           group: "Forms",    uses:  9, status: "new"     },
  { id: "radio",           name: "Radio",              group: "Forms",    uses:  5, status: "new"     },

  { id: "blood-badge",     name: "Blood badge",        group: "Health",   uses: 12, status: "stable"  },
  { id: "severity-chip",   name: "Severity chip",      group: "Health",   uses: 18, status: "stable"  },
  { id: "vital-tile",      name: "Vital tile",         group: "Health",   uses:  4, status: "stable" },
  { id: "completion",      name: "Completion ring",    group: "Charts",   uses:  6, status: "stable"  },
  { id: "sparkline",       name: "Sparkline",          group: "Charts",   uses:  4, status: "stable"  },
  { id: "progress-bar",    name: "Progress bar",       group: "Charts",   uses:  3, status: "new"     },
  { id: "stepper",         name: "Stepper",            group: "Charts",   uses:  2, status: "new"     },

  { id: "card-white",      name: "Card (white)",       group: "Cards",    uses: 64, status: "stable"  },
  { id: "card-pastel",     name: "Card (pastel)",      group: "Cards",    uses: 28, status: "stable"  },
  { id: "card-dark",       name: "Card (capsule)",     group: "Cards",    uses:  6, status: "stable"  },

  { id: "avatar",          name: "Avatar",             group: "Identity", uses: 38, status: "new"     },
  { id: "avatar-stack",    name: "Avatar stack",       group: "Identity", uses:  3, status: "new"     },

  { id: "nav-pill",        name: "Pill nav (dark)",    group: "Nav",      uses:  3, status: "stable"  },
  { id: "nav-sidebar",     name: "Sidebar",            group: "Nav",      uses:  4, status: "stable"  },
  { id: "tabs-underline",  name: "Underline tabs",     group: "Nav",      uses:  4, status: "new"     },
  { id: "tabs-segmented",  name: "Segmented control",  group: "Nav",      uses:  6, status: "stable"  },

  { id: "toast",           name: "Toast",              group: "Feedback", uses:  9, status: "new"     },
  { id: "banner",          name: "Banner / alert",     group: "Feedback", uses:  7, status: "new"     },
  { id: "tooltip",         name: "Tooltip",            group: "Feedback", uses: 14, status: "new"     },
  { id: "modal",           name: "Modal / dialog",     group: "Feedback", uses:  5, status: "new"     },
  { id: "skeleton",        name: "Skeleton loader",    group: "Feedback", uses:  8, status: "new"     },
  { id: "empty-state",     name: "Empty state",        group: "Feedback", uses: 11, status: "new"     },

  { id: "fab-emergency",   name: "Emergency FAB",      group: "Action",   uses:  2, status: "stable"  },
  { id: "hold-to-call",    name: "Hold-to-call",       group: "Action",   uses:  2, status: "stable" },
];

function ComponentsEditor({ onSelect = () => {} }) {
  const groups = [...new Set(COMPONENTS_LIB.map(c => c.group))];
  return (
    <EditorShell
      title="Component library"
      subtitle={`${groups.length} categories · ${COMPONENTS_LIB.length} variants. Click a category to see all variants together.`}
      actions={<button style={ghostBtn}>+ Register variant</button>}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {groups.map(g => {
          const items = COMPONENTS_LIB.filter(c => c.group === g);
          const newCount = items.filter(c => c.status === "new").length;
          const usesTotal = items.reduce((s, c) => s + c.uses, 0);
          const meta = (typeof CATEGORY_META !== "undefined" && CATEGORY_META[g]) || { icon: "layers", description: "" };
          return (
            <button key={g} onClick={() => onSelect(g)} style={{
              all: "unset", cursor: "pointer",
              background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 16,
              padding: 18, display: "flex", flexDirection: "column", gap: 12,
              transition: "border-color 0.15s, transform 0.15s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10, background: "#0E0E0C", color: "#FFFFFF",
                  display: "grid", placeItems: "center",
                }}>
                  <Icon name={meta.icon} size={15} sw={1.75}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16,
                    letterSpacing: "-0.005em" }}>{g}</div>
                  <div style={{ fontSize: 11, color: "#6B6A63", fontFamily: "JetBrains Mono, monospace",
                    marginTop: 2 }}>
                    {items.length} variants · {usesTotal} usages
                  </div>
                </div>
                {newCount > 0 && (
                  <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                    padding: "2px 7px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                    letterSpacing: "0.06em" }}>{newCount} NEW</span>
                )}
              </div>
              {meta.description && (
                <div style={{ fontSize: 12.5, color: "#6B6A63", lineHeight: 1.4 }}>
                  {meta.description}
                </div>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: "auto" }}>
                {items.slice(0, 4).map(c => (
                  <span key={c.id} style={{
                    fontSize: 10, fontFamily: "JetBrains Mono, monospace",
                    background: "#F6F4EF", color: "#6B6A63",
                    padding: "2px 7px", borderRadius: 4,
                  }}>{c.name}</span>
                ))}
                {items.length > 4 && (
                  <span style={{
                    fontSize: 10, color: "#A8A69D", fontFamily: "Bricolage Grotesque",
                    padding: "2px 4px",
                  }}>+{items.length - 4} more</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </EditorShell>
  );
}

// =================================================================
// EditorShell
// =================================================================
function EditorShell({ title, subtitle, actions, children }) {
  return (
    <div style={{ padding: "20px 28px 80px", maxWidth: 920 }}>
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700,
            fontSize: 30, letterSpacing: "-0.02em" }}>{title}</h1>
          <div style={{ color: "#6B6A63", fontSize: 13, marginTop: 6 }}>{subtitle}</div>
        </div>
        <div>{actions}</div>
      </div>
      {children}
    </div>
  );
}

const groupLabel = {
  fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
  letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B6A63",
};

const ghostBtn = {
  background: "#FFF", color: "#0E0E0C", border: "1px solid #E8E4D8",
  padding: "8px 14px", borderRadius: 999,
  fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12, cursor: "pointer",
};

Object.assign(window, { ColorEditor, TypeEditor, ComponentsEditor, EditorShell, groupLabel, ghostBtn, NumberInput, COMPONENTS_LIB });
