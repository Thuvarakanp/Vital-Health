// Vital Design Studio — Foundations editors
// IconLibrary · Shadows · Spacing & radii · Motion

// =================================================================
// ICON LIBRARY
// =================================================================
const ICON_GROUPS = [
  { name: "Navigation", icons: [
    { id: "layers",    uses: 8  },
    { id: "user",      uses: 14 },
    { id: "settings",  uses: 6  },
    { id: "chev",      uses: 22 },
    { id: "chevDown",  uses: 7  },
    { id: "help",      uses: 3  },
    { id: "bell",      uses: 5  },
    { id: "search",    uses: 4  },
  ]},
  { name: "Health", icons: [
    { id: "alert",     uses: 12 },
    { id: "activity",  uses: 9  },
    { id: "pill",      uses: 11 },
    { id: "syringe",   uses: 2,  isNew: true },
    { id: "hospital",  uses: 4  },
    { id: "flask",     uses: 6  },
    { id: "shield",    uses: 3  },
  ]},
  { name: "Action", icons: [
    { id: "plus",      uses: 9  },
    { id: "edit",      uses: 5  },
    { id: "share",     uses: 7  },
    { id: "phone",     uses: 3  },
    { id: "scan",      uses: 4  },
    { id: "qr",        uses: 5  },
    { id: "nfc",       uses: 2  },
    { id: "close",     uses: 6  },
  ]},
  { name: "State", icons: [
    { id: "globe",     uses: 4  },
    { id: "lock",      uses: 6  },
    { id: "crown",     uses: 3  },
    { id: "sparkles",  uses: 8  },
    { id: "arrow",     uses: 5  },
  ]},
];

function IconLibraryEditor() {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(null);

  const filtered = ICON_GROUPS.map(g => ({
    ...g,
    icons: g.icons.filter(i => i.id.toLowerCase().includes(query.toLowerCase())),
  })).filter(g => g.icons.length);
  const total = ICON_GROUPS.reduce((s,g) => s + g.icons.length, 0);

  return (
    <EditorShell
      title="Icon library"
      subtitle={`${total} icons drawn from Lucide. 24×24 grid · 1.75 stroke · round caps.`}
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>Export sprite</button>
          <button style={primaryBtn}>+ Register icon</button>
        </div>
      }
    >
      {/* Search + status */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <div style={{
          flex: 1, position: "relative", background: "#FFF", border: "1px solid #ECEAE4",
          borderRadius: 999, padding: "8px 14px 8px 36px",
          display: "flex", alignItems: "center",
        }}>
          <Icon name="search" size={14} sw={2} style={{ position: "absolute", left: 12, color: "#6B6A63" }}/>
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search icons by name..."
            style={{ border: "none", outline: "none", background: "transparent", flex: 1,
              fontFamily: "Bricolage Grotesque", fontSize: 13 }}/>
        </div>
        <div style={{
          background: "#F6F4EF", border: "1px solid #ECEAE4", borderRadius: 999,
          padding: "8px 14px", display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 11, color: "#6B6A63", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>Source</span>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13 }}>Lucide</span>
          <span style={{ fontSize: 10, background: "#F8E5A1", color: "#5A4308",
            padding: "2px 8px", borderRadius: 6, fontWeight: 700, letterSpacing: "0.06em" }}>STAND-IN</span>
        </div>
      </div>

      {filtered.map(g => (
        <div key={g.name} style={{ marginBottom: 22 }}>
          <div style={{ ...groupLabel, marginBottom: 10 }}>
            {g.name} · <span style={{ opacity: 0.5 }}>{g.icons.length}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
            {g.icons.map(ic => (
              <button key={ic.id} onClick={() => setSelected(ic.id)} style={{
                all: "unset", cursor: "pointer",
                background: "#FFF",
                border: selected === ic.id ? "2px solid #0E0E0C" : "1px solid #ECEAE4",
                borderRadius: 14, padding: "14px 10px",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                position: "relative",
              }}>
                {ic.isNew && (
                  <span style={{ position: "absolute", top: 6, right: 6,
                    background: "#DCEDD7", color: "#1F4A2C", padding: "1px 5px", borderRadius: 5,
                    fontSize: 8, fontWeight: 700, letterSpacing: "0.06em" }}>NEW</span>
                )}
                <Icon name={ic.id} size={22} sw={1.75}/>
                <div style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                  color: "#0E0E0C", whiteSpace: "nowrap", overflow: "hidden",
                  textOverflow: "ellipsis", maxWidth: "100%" }}>
                  {ic.id}
                </div>
                <div style={{ fontSize: 9, color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>
                  {ic.uses}×
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}

      <div style={{
        background: "#FFF8E4", color: "#5A4308", borderRadius: 14,
        padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, marginTop: 8,
      }}>
        <Icon name="alert" size={16} sw={2}/>
        <div style={{ flex: 1, fontSize: 13 }}>
          <strong>Stand-in flag:</strong> Lucide is used as a placeholder. A bespoke set must follow 24×24, 1.75px stroke, round caps for a 1:1 swap.
        </div>
      </div>
    </EditorShell>
  );
}

// =================================================================
// SHADOWS EDITOR
// =================================================================
const SHADOW_TOKENS = [
  { id: "card-rest",      label: "Card · rest",        value: "0 0 0 1px #ECEAE4",
    sample: { bg: "#FFFFFF" }, role: "Default card frame on white canvas" },
  { id: "card-hover",     label: "Card · hover",       value: "0 6px 18px rgba(14,14,12,0.06)",
    sample: { bg: "#FFFFFF" }, role: "Lift on cursor interaction" },
  { id: "nav-float",      label: "Nav · floating",     value: "0 8px 24px rgba(14,14,12,0.12)",
    sample: { bg: "#161512" }, role: "Floating pill nav on dark capsule" },
  { id: "fab-emergency",  label: "FAB · emergency",    value: "0 12px 28px rgba(225,74,63,0.32)",
    sample: { bg: "#E14A3F" }, role: "Red emergency call FAB", changed: true },
  { id: "popover",        label: "Popover",            value: "0 16px 32px rgba(14,14,12,0.18)",
    sample: { bg: "#FFFFFF" }, role: "Menus, popovers, modal", isNew: true },
  { id: "modal-overlay",  label: "Modal scrim",        value: "rgba(14,14,12,0.40)",
    sample: { bg: "#0E0E0C", overlay: true }, role: "Modal backdrop (full screen)" },
];

function ShadowsEditor() {
  return (
    <EditorShell
      title="Shadows"
      subtitle="The system avoids ambient drop shadows on the canvas. These are the curated exceptions."
      actions={<button style={primaryBtn}>+ Add shadow</button>}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {SHADOW_TOKENS.map(s => (
          <div key={s.id} style={{
            background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 18, padding: 18,
            display: "flex", flexDirection: "column", gap: 14,
          }}>
            {/* Title row */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 14 }}>
                {s.label}
              </div>
              {s.isNew && (
                <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                  padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700, letterSpacing: "0.06em" }}>NEW</span>
              )}
              {s.changed && (
                <span style={{ width: 6, height: 6, borderRadius: 999, background: "#D69A1B" }}/>
              )}
              <span style={{ marginLeft: "auto", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D" }}>
                {s.id}
              </span>
            </div>

            {/* Live sample */}
            <div style={{
              background: "#F6F4EF", borderRadius: 14, padding: 28,
              display: "grid", placeItems: "center", minHeight: 120,
            }}>
              <div style={{
                width: 92, height: 60, borderRadius: 12,
                background: s.sample.bg,
                boxShadow: s.id === "card-rest" ? s.value : s.value,
                opacity: s.sample.overlay ? 0.4 : 1,
                border: s.id === "card-rest" ? "none" : "none",
              }}/>
            </div>

            <div style={{ fontSize: 12, color: "#6B6A63" }}>{s.role}</div>

            {/* Value input */}
            <div style={{
              background: "#F6F4EF", border: "1px solid #ECEAE4",
              borderRadius: 10, padding: "10px 12px",
              display: "flex", alignItems: "center", gap: 10,
              fontFamily: "JetBrains Mono, monospace", fontSize: 12,
            }}>
              <span style={{ color: "#A8A69D" }}>box-shadow:</span>
              <span style={{ color: "#0E0E0C", flex: 1, overflow: "hidden",
                textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.value}</span>
              <button style={{
                background: "transparent", border: "none", color: "#6B6A63",
                cursor: "pointer", fontSize: 12, fontFamily: "Bricolage Grotesque", fontWeight: 600,
              }}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

// =================================================================
// SPACING & RADII EDITOR
// =================================================================
const DEFAULT_SPACING = [
  { name: "0.5", px: 4,  half: true },
  { name: "1",  px: 8  }, { name: "2",  px: 16 }, { name: "3",  px: 24 },
  { name: "4",  px: 32 }, { name: "5",  px: 40 }, { name: "6",  px: 48 },
  { name: "8",  px: 64 }, { name: "10", px: 80 }, { name: "12", px: 96 },
  { name: "16", px: 128 },
];

const DEFAULT_RADII = [
  { name: "sm",   px: 8,   role: "Pills, small chips" },
  { name: "md",   px: 16,  role: "Inline buttons, fields" },
  { name: "lg",   px: 20,  role: "Blood badge, inner element" },
  { name: "xl",   px: 24,  role: "Standard card" },
  { name: "2xl",  px: 32,  role: "Hero card, big surfaces" },
  { name: "pill", px: 999, role: "Bottom nav, chips, segmented", locked: true },
];

const SPACING_MAX = 160;
const RADIUS_MAX = 64;

function onGrid(px, isHalf) {
  if (isHalf) return px === 4;
  return px > 0 && px % 8 === 0;
}

function SpacingEditor() {
  const [spacing, setSpacing] = React.useState(() => DEFAULT_SPACING.map(s => ({ ...s })));
  const [radii,   setRadii]   = React.useState(() => DEFAULT_RADII.map(r => ({ ...r })));

  const spacingDirty = spacing.filter((s, i) => s.px !== DEFAULT_SPACING[i].px).length;
  const radiiDirty   = radii.filter((r, i) => r.px !== DEFAULT_RADII[i].px).length;
  const dirty = spacingDirty + radiiDirty;

  const updateSpacing = (idx, px) =>
    setSpacing(prev => prev.map((row, i) => i === idx ? { ...row, px } : row));
  const updateRadius = (idx, px) =>
    setRadii(prev => prev.map((row, i) => i === idx ? { ...row, px } : row));

  const resetAll = () => {
    setSpacing(DEFAULT_SPACING.map(s => ({ ...s })));
    setRadii(DEFAULT_RADII.map(r => ({ ...r })));
  };

  // Values for the live-preview block (mirrors `var(--space-3)`, `var(--space-4)`, `var(--r-xl)`)
  const space3 = spacing.find(s => s.name === "3")?.px ?? 24;
  const space4 = spacing.find(s => s.name === "4")?.px ?? 32;
  const rXl    = radii.find(r => r.name === "xl")?.px ?? 24;
  const rSm    = radii.find(r => r.name === "sm")?.px ?? 8;

  return (
    <EditorShell
      title="Spacing & radii"
      subtitle={<><strong style={{color:"#0E0E0C"}}>8px base grid.</strong> Every spacing token is a multiple of 8. A single 4px half-step is reserved for icon-text gaps and dots.</>}
      actions={<DirtyPill count={dirty} onReset={resetAll}/>}
    >
      {/* 8px grid hero */}
      <div style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F6F4EF 100%)",
        border: "1px solid #ECEAE4", borderRadius: 18, padding: 22, marginBottom: 22,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.5, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(to right, rgba(14,14,12,0.04) 1px, transparent 1px),"+
            "linear-gradient(to bottom, rgba(14,14,12,0.04) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}/>
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{
              background: "#161512", color: "#FFFFFF", padding: "3px 10px",
              borderRadius: 6, fontFamily: "JetBrains Mono, monospace",
              fontSize: 11, fontWeight: 600,
            }}>8px</span>
            <span style={{ fontSize: 11, color: "#6B6A63", letterSpacing: "0.08em",
              textTransform: "uppercase", fontWeight: 600 }}>
              Base grid unit
            </span>
          </div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 24,
            letterSpacing: "-0.015em", maxWidth: 520, lineHeight: 1.2 }}>
            Every dimension snaps to 8px — padding, gap, margin, sizing. Math gets boring,
            layouts stay tight.
          </div>
        </div>
      </div>

      {/* Spacing scale — interactive */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
          <div style={groupLabel}>Spacing scale</div>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D" }}>
            · {spacing.length} steps · drag to edit
          </span>
        </div>

        <div style={{ background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 16, overflow: "hidden" }}>
          {spacing.map((s, i) => (
            <SpacingRow
              key={s.name}
              row={s}
              isLast={i === spacing.length - 1}
              defaultPx={DEFAULT_SPACING[i].px}
              onChange={px => updateSpacing(i, px)}
            />
          ))}
        </div>

        <LegendBar/>
      </div>

      {/* Live preview — re-renders with current values */}
      <div style={{ marginBottom: 28 }}>
        <div style={groupLabel}>Live preview</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 10 }}>
          <PreviewTile
            name="Card padding"
            token={`var(--space-3) · ${space3}px`}
            warn={!onGrid(space3, false)}
          >
            <div style={{
              background: "#F6F4EF", borderRadius: rSm, padding: space3, height: 88, boxSizing: "border-box",
            }}>
              <div style={{ background: "#161512", borderRadius: 6, height: "100%", width: "100%" }}/>
            </div>
          </PreviewTile>
          <PreviewTile
            name="Section gap"
            token={`var(--space-4) · ${space4}px`}
            warn={!onGrid(space4, false)}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: space4, height: 88, justifyContent: "center" }}>
              <div style={{ background: "#161512", borderRadius: 6, height: 14 }}/>
              <div style={{ background: "#161512", borderRadius: 6, height: 14, opacity: 0.55 }}/>
            </div>
          </PreviewTile>
          <PreviewTile
            name="Card radius"
            token={`var(--r-xl) · ${rXl}px`}
            warn={!onGrid(rXl, false)}
          >
            <div style={{
              background: "#F6F4EF", borderRadius: rXl, border: "1px solid #ECEAE4",
              height: 88, display: "grid", placeItems: "center",
            }}>
              <Icon name="activity" size={20} style={{ color: "#6B6A63" }}/>
            </div>
          </PreviewTile>
        </div>
      </div>

      {/* Radii — interactive */}
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
          <div style={groupLabel}>Corner radii</div>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D" }}>
            · {radii.length} steps · pill is locked
          </span>
        </div>
        <div style={{ background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 16, overflow: "hidden" }}>
          {radii.map((r, i) => (
            <RadiusRow
              key={r.name}
              row={r}
              isLast={i === radii.length - 1}
              defaultPx={DEFAULT_RADII[i].px}
              onChange={px => updateRadius(i, px)}
            />
          ))}
        </div>
      </div>
    </EditorShell>
  );
}

function DirtyPill({ count, onReset }) {
  if (!count) {
    return (
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        background: "#F6F4EF", border: "1px solid #ECEAE4",
        padding: "6px 12px", borderRadius: 999, color: "#6B6A63",
        fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: "#A8A69D" }}/>
        Matches defaults
      </span>
    );
  }
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 10,
      background: "#FFF8E4", border: "1px solid #F0DDA1",
      padding: "6px 6px 6px 12px", borderRadius: 999, color: "#5A4308",
      fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: "#D69A1B" }}/>
      {count} unsaved
      <button onClick={onReset} style={{
        background: "#FFFFFF", border: "1px solid #E8E4D8", color: "#0E0E0C",
        padding: "4px 10px", borderRadius: 999, cursor: "pointer",
        fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
      }}>Reset</button>
    </span>
  );
}

function SpacingRow({ row, isLast, defaultPx, onChange }) {
  const changed = row.px !== defaultPx;
  const valid = onGrid(row.px, row.half);
  const swatchSize = Math.min(Math.max(row.px, 4), 56);
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "100px 64px 1fr 90px 16px",
      gap: 14, padding: "10px 18px", alignItems: "center",
      borderBottom: isLast ? "none" : "1px solid #F2EFE8",
      background: changed ? "#FFF8E4" : "#FFF",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 600 }}>
          --space-{row.name.replace(".", "_")}
        </span>
        {row.half && <span style={{ color: "#D69A1B", fontSize: 11 }}>½</span>}
      </div>
      <div style={{
        background: row.half
          ? "repeating-linear-gradient(45deg, #161512 0 3px, #FFFFFF 3px 6px)"
          : "#161512",
        border: row.half ? "1px solid #161512" : "none",
        borderRadius: 4,
        width: swatchSize, height: swatchSize,
        justifySelf: "end",
      }}/>
      <input
        type="range" min={0} max={SPACING_MAX} step={1}
        value={Math.min(row.px, SPACING_MAX)}
        onChange={e => onChange(parseInt(e.target.value, 10))}
        style={{ width: "100%", accentColor: changed ? "#D69A1B" : "#161512" }}
      />
      <PxInput value={row.px} onChange={onChange} max={400}/>
      <ValidationDot valid={valid}/>
    </div>
  );
}

function RadiusRow({ row, isLast, defaultPx, onChange }) {
  const changed = row.px !== defaultPx;
  const valid = onGrid(row.px, false);
  const previewRadius = Math.min(row.px, 28);
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "100px 64px 1fr 90px 16px",
      gap: 14, padding: "10px 18px", alignItems: "center",
      borderBottom: isLast ? "none" : "1px solid #F2EFE8",
      background: changed ? "#FFF8E4" : "#FFF",
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 600 }}>
          --r-{row.name}
        </span>
        <span style={{ fontSize: 10.5, color: "#A8A69D" }}>{row.role}</span>
      </div>
      <div style={{
        width: 56, height: 36, background: "#F6F4EF", border: "1px solid #ECEAE4",
        borderRadius: previewRadius, justifySelf: "end",
      }}/>
      {row.locked ? (
        <div style={{
          fontSize: 11, color: "#6B6A63", fontStyle: "italic",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <Icon name="lock" size={12} sw={2} style={{ color: "#A8A69D" }}/>
          Pill radius (∞) — fixed by token contract
        </div>
      ) : (
        <input
          type="range" min={0} max={RADIUS_MAX} step={1}
          value={Math.min(row.px, RADIUS_MAX)}
          onChange={e => onChange(parseInt(e.target.value, 10))}
          style={{ width: "100%", accentColor: changed ? "#D69A1B" : "#161512" }}
        />
      )}
      {row.locked ? (
        <span style={{
          fontFamily: "JetBrains Mono, monospace", fontSize: 12,
          background: "#F6F4EF", padding: "3px 9px", borderRadius: 6, justifySelf: "start",
        }}>∞</span>
      ) : (
        <PxInput value={row.px} onChange={onChange} max={RADIUS_MAX}/>
      )}
      {row.locked
        ? <Icon name="lock" size={12} style={{ color: "#A8A69D" }}/>
        : <ValidationDot valid={valid}/>}
    </div>
  );
}

function PxInput({ value, onChange, max }) {
  return (
    <div style={{
      background: "#F6F4EF", border: "1px solid #ECEAE4",
      padding: "4px 8px", borderRadius: 8,
      display: "flex", alignItems: "center", gap: 4, justifySelf: "start",
    }}>
      <input
        type="number" min={0} max={max} value={value}
        onChange={e => {
          const n = parseInt(e.target.value, 10);
          if (Number.isFinite(n)) onChange(Math.max(0, Math.min(max, n)));
        }}
        style={{
          border: "none", background: "transparent", outline: "none",
          width: 44, fontFamily: "JetBrains Mono, monospace", fontSize: 12, fontWeight: 600,
          textAlign: "right",
        }}
      />
      <span style={{ fontSize: 10, color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>px</span>
    </div>
  );
}

function ValidationDot({ valid }) {
  return (
    <span title={valid ? "On the 8px grid" : "Off-grid"} style={{
      width: 8, height: 8, borderRadius: 999,
      background: valid ? "#2E8B5E" : "#D69A1B",
      boxShadow: valid ? "0 0 0 2px #DCEDD7" : "0 0 0 2px #F8E5A1",
    }}/>
  );
}

function LegendBar() {
  return (
    <div style={{
      marginTop: 10, padding: "10px 14px",
      background: "#F6F4EF", border: "1px solid #ECEAE4", borderRadius: 12,
      fontSize: 11, color: "#6B6A63", display: "flex", gap: 18, flexWrap: "wrap",
    }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#2E8B5E",
          boxShadow: "0 0 0 2px #DCEDD7" }}/>
        On the 8px grid
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#D69A1B",
          boxShadow: "0 0 0 2px #F8E5A1" }}/>
        Off-grid — flagged
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <span style={{
          width: 12, height: 12,
          background: "repeating-linear-gradient(45deg, #161512 0 3px, #FFFFFF 3px 6px)",
          border: "1px solid #161512",
        }}/>
        Half-step (4px only)
      </span>
    </div>
  );
}

// =================================================================
// MOTION EDITOR
// =================================================================
const EASINGS = [
  { id: "out",      label: "Ease out (default)", curve: "cubic-bezier(0.22, 1, 0.36, 1)",
    cps: [0.22, 1, 0.36, 1], role: "Page transitions, reveals" },
  { id: "spring",   label: "Spring",             curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    cps: [0.34, 1.56, 0.64, 1], role: "Card lift, FAB press" },
  { id: "in-out",   label: "Ease in-out",        curve: "cubic-bezier(0.65, 0, 0.35, 1)",
    cps: [0.65, 0, 0.35, 1], role: "Mode switches" },
  { id: "linear",   label: "Linear",             curve: "linear",
    cps: [0, 0, 1, 1], role: "Progress, scrubbing" },
];

const DURATIONS = [
  { id: "fast", label: "Fast",   ms: 120, role: "Hover state · press feedback" },
  { id: "med",  label: "Default", ms: 220, role: "Most transitions" },
  { id: "slow", label: "Slow",   ms: 400, role: "Page-level reveal" },
  { id: "live", label: "Live pulse", ms: 1800, role: "Status indicator breathing" },
  { id: "amb",  label: "Ambient",  ms: 4000, role: "Blood-tile glow, background washes" },
];

function MotionEditor() {
  const [tickKey, setTickKey] = React.useState(0);
  React.useEffect(() => {
    const i = setInterval(() => setTickKey(k => k + 1), 2400);
    return () => clearInterval(i);
  }, []);

  return (
    <EditorShell
      title="Motion"
      subtitle="Easing curves and durations. Pre-baked animations that surfaces opt into."
      actions={<button style={ghostBtn}>Replay all</button>}
    >
      {/* Easings */}
      <div style={{ marginBottom: 28 }}>
        <div style={groupLabel}>Easing curves</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
          {EASINGS.map(e => (
            <div key={e.id} style={{
              background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 14, padding: 16,
              display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center",
            }}>
              <BezierViz cps={e.cps} key={tickKey + e.id}/>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13 }}>{e.label}</div>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63", marginTop: 4,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.curve}</div>
                <div style={{ fontSize: 12, color: "#A8A69D", marginTop: 6 }}>{e.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Durations */}
      <div style={{ marginBottom: 28 }}>
        <div style={groupLabel}>Durations</div>
        <div style={{ background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 16, overflow: "hidden", marginTop: 10 }}>
          {DURATIONS.map((d, i, arr) => (
            <div key={d.id} style={{
              display: "grid", gridTemplateColumns: "100px 80px 1fr 200px",
              gap: 14, padding: "12px 18px", alignItems: "center",
              borderBottom: i < arr.length - 1 ? "1px solid #F2EFE8" : "none",
            }}>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13 }}>{d.label}</div>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12,
                background: "#F6F4EF", padding: "3px 9px", borderRadius: 6, justifySelf: "start" }}>
                {d.ms} ms
              </span>
              <span style={{ fontSize: 12, color: "#6B6A63" }}>{d.role}</span>
              <DurationBar ms={d.ms} key={tickKey + d.id}/>
            </div>
          ))}
        </div>
      </div>

      {/* Pre-baked animations */}
      <div>
        <div style={groupLabel}>Pre-baked animations</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 10 }}>
          <AnimDemo title="LIVE pulse" anim="hosLiveDemo" color="#2E8B5E">
            <span style={{ width: 14, height: 14, borderRadius: 999, background: "#2E8B5E",
              animation: "hosLiveDemo 1.8s cubic-bezier(0.22,1,0.36,1) infinite",
              boxShadow: "0 0 0 0 rgba(46,139,94,0.55)" }}/>
          </AnimDemo>
          <AnimDemo title="Heartbeat" anim="hosHeartDemo" color="#E14A3F">
            <span style={{ width: 14, height: 14, borderRadius: 999, background: "#E14A3F",
              animation: "hosHeartDemo 0.9s cubic-bezier(0.22,1,0.36,1) infinite" }}/>
          </AnimDemo>
          <AnimDemo title="Shockwave" anim="hosShock" color="#E14A3F">
            <div style={{ position: "relative", width: 36, height: 36 }}>
              <span style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#E14A3F" }}/>
              <span style={{ position: "absolute", inset: 0, borderRadius: 999, border: "1.5px solid rgba(225,74,63,0.45)",
                animation: "hosShock 2.4s cubic-bezier(0.22,1,0.36,1) infinite" }}/>
            </div>
          </AnimDemo>
        </div>
      </div>

      <style>{`
        @keyframes hosLiveDemo {
          0%   { box-shadow: 0 0 0 0 rgba(46,139,94,0.55); }
          70%  { box-shadow: 0 0 0 12px rgba(46,139,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(46,139,94,0); }
        }
        @keyframes hosHeartDemo {
          0%, 30%, 60%, 100% { transform: scale(1); }
          15%, 45%           { transform: scale(1.5); }
        }
        @keyframes hosShock {
          0%   { transform: scale(1);   opacity: 0.8; }
          100% { transform: scale(2.0); opacity: 0; }
        }
        @keyframes hosDurBar {
          0%   { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </EditorShell>
  );
}

function BezierViz({ cps }) {
  const [x1, y1, x2, y2] = cps;
  const W = 72, H = 72, P = 8;
  // Map control points (y is inverted: y=0 at top in SVG, but at bottom in bezier semantics)
  const sx = v => P + v * (W - 2 * P);
  const sy = v => H - P - v * (H - 2 * P);
  const c1 = [sx(x1), sy(y1)];
  const c2 = [sx(x2), sy(y2)];
  const start = [sx(0), sy(0)];
  const end = [sx(1), sy(1)];
  return (
    <svg width={W} height={H} style={{ background: "#F6F4EF", borderRadius: 10, flexShrink: 0 }}>
      <line x1={start[0]} y1={start[1]} x2={c1[0]} y2={c1[1]} stroke="#D9D2C0" strokeWidth="1"/>
      <line x1={end[0]} y1={end[1]} x2={c2[0]} y2={c2[1]} stroke="#D9D2C0" strokeWidth="1"/>
      <path d={`M ${start[0]} ${start[1]} C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${end[0]} ${end[1]}`}
        fill="none" stroke="#0E0E0C" strokeWidth="2" strokeLinecap="round"/>
      <circle cx={c1[0]} cy={c1[1]} r="3" fill="#E14A3F"/>
      <circle cx={c2[0]} cy={c2[1]} r="3" fill="#E14A3F"/>
    </svg>
  );
}

function DurationBar({ ms }) {
  return (
    <div style={{ background: "#F6F4EF", borderRadius: 999, height: 6, overflow: "hidden",
      position: "relative", justifySelf: "stretch" }}>
      <div style={{
        position: "absolute", inset: 0, background: "#161512",
        transformOrigin: "left",
        animation: `hosDurBar ${ms}ms cubic-bezier(0.22,1,0.36,1) infinite alternate`,
      }}/>
    </div>
  );
}

function AnimDemo({ title, children }) {
  return (
    <div style={{
      background: "#FFF", border: "1px solid #ECEAE4", borderRadius: 14,
      padding: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, minHeight: 110,
    }}>
      <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
        {children}
      </div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12 }}>{title}</div>
    </div>
  );
}

Object.assign(window, {
  IconLibraryEditor, ShadowsEditor, SpacingEditor, MotionEditor,
  BezierViz, DurationBar, AnimDemo,
});
