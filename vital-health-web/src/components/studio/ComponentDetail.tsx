import { Icon, type IconName } from "@/components/primitives/Icon";
import {
  CATEGORY_META,
  COMPONENTS_LIB,
  usageCopy,
  type ComponentEntry,
} from "@/lib/components-lib";
import { ghostBtn, groupLabel } from "./editor-shell";

interface VariantPreview {
  file: string;
  height: number;
  scope: string;
}

const VARIANT_PREVIEWS: Record<string, VariantPreview> = {
  "btn-primary":     { file: "buttons-full.html",   height: 260, scope: "All sizes + variants + states" },
  "btn-secondary":   { file: "buttons-full.html",   height: 260, scope: "Variants row" },
  "btn-ghost":       { file: "buttons-full.html",   height: 260, scope: "Variants row" },
  "btn-destructive": { file: "buttons-full.html",   height: 260, scope: "Variants row" },
  "btn-emergency":   { file: "buttons-full.html",   height: 260, scope: "Variants row" },
  "btn-icon":        { file: "buttons-full.html",   height: 260, scope: "With-icon row" },

  "field-text":      { file: "text-fields.html",    height: 340, scope: "Default + focused + error + disabled" },
  "field-search":    { file: "text-fields.html",    height: 340, scope: "Search pill (bottom)" },
  "field-textarea":  { file: "text-fields.html",    height: 340, scope: "Multi-line (Reaction notes)" },
  "select":          { file: "select-dropdown.html", height: 300, scope: "Left column" },
  "dropdown-menu":   { file: "select-dropdown.html", height: 300, scope: "Right column" },
  "toggle-switch":   { file: "toggles.html",        height: 280, scope: "Switch row" },
  "checkbox":        { file: "toggles.html",        height: 280, scope: "Checkbox row" },
  "radio":           { file: "toggles.html",        height: 280, scope: "Radio row" },

  "blood-badge":   { file: "badges-chips.html",     height: 240, scope: "Top row" },
  "severity-chip": { file: "badges-chips.html",     height: 240, scope: "Bottom row" },
  "vital-tile":    { file: "vital-tiles.html",      height: 280, scope: "Both tiles" },

  "completion":    { file: "completion-rings.html", height: 220, scope: "All 4 ring sizes" },
  "sparkline":     { file: "vital-tiles.html",      height: 280, scope: "Inside each vital tile" },
  "progress-bar":  { file: "progress.html",         height: 280, scope: "Linear bars" },
  "stepper":       { file: "progress.html",         height: 280, scope: "Stepper row" },

  "card-white":  { file: "cards.html",              height: 260, scope: "Left card (white)" },
  "card-pastel": { file: "cards.html",              height: 260, scope: "Middle card (mint)" },
  "card-dark":   { file: "share-surfaces.html",     height: 240, scope: "Right (NFC card)" },

  "avatar":       { file: "avatars.html",           height: 380, scope: "Sizes + tones rows" },
  "avatar-stack": { file: "avatars.html",           height: 380, scope: "Stack row" },

  "nav-pill":       { file: "bottom-nav.html",      height: 240, scope: "Floating pill nav" },
  "nav-sidebar":    { file: "bottom-nav.html",      height: 240, scope: "Public/private segmented" },
  "tabs-underline": { file: "tabs.html",            height: 340, scope: "Underline tabs" },
  "tabs-segmented": { file: "tabs.html",            height: 340, scope: "Segmented / Pill tabs" },

  "toast":       { file: "toasts.html",             height: 360, scope: "All 4 toast variants" },
  "banner":      { file: "banners.html",            height: 320, scope: "Info / Success / Warning / Emergency" },
  "tooltip":     { file: "tooltips.html",           height: 200, scope: "Plain + rich + severity" },
  "modal":       { file: "modals.html",             height: 320, scope: "Destructive + consent" },
  "skeleton":    { file: "skeletons.html",          height: 280, scope: "4 variants" },
  "empty-state": { file: "empty-states.html",       height: 380, scope: "4 variants" },

  "fab-emergency": { file: "share-surfaces.html",   height: 240, scope: "Left FAB" },
  "hold-to-call":  { file: "buttons-full.html",     height: 260, scope: "Emergency button (variants row)" },
};

type Block =
  | { kind: "solo"; item: ComponentEntry }
  | { kind: "shared"; file: string; height: number; items: ComponentEntry[] };

export interface CategoryDetailProps {
  category: string;
}

export function CategoryDetail({ category }: CategoryDetailProps) {
  const meta = CATEGORY_META[category] ?? { icon: "layers" as IconName, description: "" };
  const items = COMPONENTS_LIB.filter(c => c.group === category);
  if (items.length === 0) return null;

  const filesShown = new Set<string>();
  const blocks: Block[] = [];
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
      <div style={{
        display: "flex", alignItems: "center", gap: 6, marginBottom: 14,
        fontSize: 12, color: "var(--ink-2)",
      }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}>Library</span>
        <Icon name="chev" size={10} sw={2} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--ink-1)" }}>
          {category}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "var(--ink-1)", color: "var(--ink-inverse)",
              display: "grid", placeItems: "center",
            }}>
              <Icon name={meta.icon} size={18} />
            </div>
            <h1 style={{
              margin: 0, fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: 30, letterSpacing: "-0.02em",
            }}>
              {category}
            </h1>
            <span style={{
              marginLeft: 8, fontFamily: "var(--font-mono)",
              fontSize: 12, color: "var(--ink-3)",
            }}>
              {items.length} {items.length === 1 ? "variant" : "variants"}
            </span>
          </div>
          {meta.description && (
            <div style={{
              color: "var(--ink-2)", fontSize: 14, marginTop: 10, maxWidth: 620,
            }}>
              {meta.description}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>+ Register variant</button>
        </div>
      </div>

      {blocks.map((block, bi) => (
        <div key={bi} style={{ marginBottom: 22 }}>
          {block.kind === "shared" ? (
            <div>
              <div style={{
                display: "flex", alignItems: "center", flexWrap: "wrap",
                gap: 6, marginBottom: 10,
              }}>
                <span style={groupLabel}>Variants in this preview ·</span>
                {block.items.map(it => (
                  <span key={it.id} style={{
                    background: "var(--surface)", border: "1px solid var(--border)",
                    padding: "4px 10px", borderRadius: 999,
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11.5,
                    color: "var(--ink-1)",
                  }}>
                    {it.name}
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: 10,
                      color: "var(--ink-3)", fontWeight: 400,
                    }}>
                      {it.uses}×
                    </span>
                    {it.status === "new" && (
                      <span style={{
                        background: "var(--healthy-bg)", color: "var(--healthy-ink)",
                        padding: "0 5px", borderRadius: 4, fontSize: 8, fontWeight: 700,
                        letterSpacing: "0.06em",
                      }}>
                        NEW
                      </span>
                    )}
                  </span>
                ))}
                <a
                  href={`/preview/${block.file}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    marginLeft: "auto", color: "var(--ink-2)", fontSize: 11,
                    textDecoration: "none",
                    fontFamily: "var(--font-display)", fontWeight: 600,
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}
                >
                  Open standalone <Icon name="arrow" size={10} sw={2} />
                </a>
              </div>
              <div style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 18, overflow: "hidden",
              }}>
                <iframe
                  src={`/preview/${block.file}`}
                  title={block.items.map(i => i.name).join(", ")}
                  style={{
                    width: "100%", height: block.height, border: "none", display: "block",
                  }}
                />
              </div>
              <div style={{
                marginTop: 10, background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 12, overflow: "hidden",
              }}>
                {block.items.map((it, i) => (
                  <div key={it.id} style={{
                    display: "grid", gridTemplateColumns: "1fr 140px 80px",
                    gap: 12, padding: "10px 14px", alignItems: "center",
                    borderBottom: i < block.items.length - 1 ? "1px solid #F2EFE8" : "none",
                  }}>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
                        display: "flex", alignItems: "center", gap: 6,
                      }}>
                        {it.name}
                        {it.status === "new" && (
                          <span style={{
                            background: "var(--healthy-bg)", color: "var(--healthy-ink)",
                            padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                            letterSpacing: "0.06em",
                          }}>
                            NEW
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>
                        {usageCopy(it.id, it.name)}
                      </div>
                    </div>
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)",
                    }}>
                      {it.id}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: 11,
                      color: "var(--ink-1)", fontWeight: 600,
                    }}>
                      {it.uses} usages
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: 14, padding: 14, fontSize: 13, color: "var(--ink-2)",
            }}>
              <strong style={{ color: "var(--ink-1)" }}>{block.item.name}</strong> — no preview
              file registered.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
