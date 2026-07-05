"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { COMPONENTS_LIB, CATEGORY_META } from "@/lib/components-lib";
import {
  EditorShell,
  NumberInput,
  ghostBtn,
  groupLabel,
} from "./editor-shell";

// =================================================================
// COLOR EDITOR
// =================================================================
interface ColorToken {
  id: string;
  label: string;
  hex: string;
  role: string;
  changed?: boolean;
}

interface ColorGroup {
  name: string;
  tokens: ColorToken[];
}

const COLOR_GROUPS: ColorGroup[] = [
  { name: "Canvas & surface", tokens: [
    { id: "canvas",       label: "Canvas",       hex: "#F4F2EC", role: "Backdrop" },
    { id: "canvas-sunk",  label: "Canvas sunk",  hex: "#ECE9E1", role: "Nested well" },
    { id: "surface",      label: "Surface",      hex: "#FFFFFF", role: "Cards" },
    { id: "surface-dark", label: "Capsule",      hex: "#161512", role: "Nav, button" },
  ]},
  { name: "Ink", tokens: [
    { id: "ink-1", label: "Ink 1", hex: "#0E0E0C", role: "Primary text" },
    { id: "ink-2", label: "Ink 2", hex: "#6B6A63", role: "Secondary" },
    { id: "ink-3", label: "Ink 3", hex: "#A8A69D", role: "Hint" },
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

export function ColorEditor() {
  const [selected, setSelected] = useState("emergency");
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
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 10,
            }}>
              {g.tokens.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  style={{
                    all: "unset", cursor: "pointer", display: "flex", flexDirection: "column",
                    background: "var(--surface)",
                    border: selected === t.id
                      ? "2px solid var(--ink-1)"
                      : "1px solid var(--border-strong)",
                    borderRadius: 14, overflow: "hidden", padding: 0,
                    position: "relative",
                  }}
                >
                  <div style={{ height: 56, background: t.hex }} />
                  {t.changed && (
                    <span style={{
                      position: "absolute", top: 6, right: 6,
                      width: 7, height: 7, borderRadius: 999, background: "var(--warning)",
                      boxShadow: "0 0 0 2px rgba(255,255,255,0.85)",
                    }} />
                  )}
                  <div style={{ padding: "8px 10px" }}>
                    <div style={{
                      fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
                    }}>
                      {t.label}
                    </div>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: 10.5,
                      color: "var(--ink-2)", marginTop: 1,
                    }}>
                      {t.hex}
                    </div>
                    <div style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 1 }}>{t.role}</div>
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
interface TypeSpec {
  id: string;
  label: string;
  size: number;
  lh: number;
  weight: number;
  sample: string;
  upper?: boolean;
}

const TYPE_SCALE: TypeSpec[] = [
  { id: "display-xl", label: "Display XL", size: 56, lh: 56, weight: 700, sample: "How can I help" },
  { id: "display-lg", label: "Display LG", size: 44, lh: 48, weight: 700, sample: "Emergency profile" },
  { id: "display-md", label: "Display MD", size: 32, lh: 36, weight: 700, sample: "Good morning, Vithuran" },
  { id: "title",      label: "Title",      size: 22, lh: 28, weight: 600, sample: "Drug allergies" },
  { id: "body",       label: "Body",       size: 16, lh: 24, weight: 400, sample: "Severe reaction to penicillin · anaphylaxis recorded." },
  { id: "label",      label: "Label",      size: 13, lh: 16, weight: 500, sample: "BLOOD TYPE", upper: true },
];

function FontPicker({ label, current, source }: { label: string; current: string; source: string }) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border-strong)",
      borderRadius: 14, padding: 14,
    }}>
      <div style={{
        fontSize: 11, color: "var(--ink-2)", textTransform: "uppercase",
        letterSpacing: "0.06em", fontWeight: 500, marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>
          {current}
        </span>
        <Icon name="chevDown" size={14} style={{ color: "var(--ink-3)" }} />
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>{source}</div>
    </div>
  );
}

export function TypeEditor() {
  return (
    <EditorShell
      title="Typography"
      subtitle="Bricolage Grotesque for display & body, JetBrains Mono for monospace."
      actions={<button style={ghostBtn}>Browse fonts</button>}
    >
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24,
      }}>
        <FontPicker label="Display + body" current="Bricolage Grotesque" source="Google Fonts" />
        <FontPicker label="Monospace" current="JetBrains Mono" source="Google Fonts" />
      </div>

      <div style={groupLabel}>Scale · 6 sizes</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
        {TYPE_SCALE.map(t => (
          <div key={t.id} style={{
            display: "grid", gridTemplateColumns: "180px 1fr 240px",
            gap: 16, padding: "12px 16px", alignItems: "center",
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 14,
          }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13 }}>
                {t.label}
              </div>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", marginTop: 2,
              }}>
                {t.size} / {t.lh} · {t.weight}
              </div>
            </div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: t.size > 28 ? 22 : t.size,
              lineHeight: 1.1, fontWeight: t.weight,
              letterSpacing: t.size > 28 ? "-0.01em" : "normal",
              textTransform: t.upper ? "uppercase" : "none",
              color: "var(--ink-1)",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {t.sample}
            </div>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <NumberInput label="size" value={t.size} />
              <NumberInput label="lh"   value={t.lh} />
              <NumberInput label="w"    value={t.weight} />
            </div>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

// =================================================================
// COMPONENT LIBRARY
// =================================================================
export interface ComponentsEditorProps {
  onSelect?: (group: string) => void;
}

export function ComponentsEditor({ onSelect = () => {} }: ComponentsEditorProps) {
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
          const meta = CATEGORY_META[g] ?? { icon: "layers" as const, description: "" };
          return (
            <button
              key={g}
              onClick={() => onSelect(g)}
              style={{
                all: "unset", cursor: "pointer",
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 20, padding: 22,
                display: "flex", flexDirection: "column", gap: 12,
                transition: "border-color 0.15s, transform 0.15s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: "var(--ink-1)", color: "var(--ink-inverse)",
                  display: "grid", placeItems: "center",
                }}>
                  <Icon name={meta.icon} size={15} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16,
                    letterSpacing: "-0.005em",
                  }}>
                    {g}
                  </div>
                  <div style={{
                    fontSize: 11, color: "var(--ink-2)", fontFamily: "var(--font-mono)", marginTop: 2,
                  }}>
                    {items.length} variants · {usesTotal} usages
                  </div>
                </div>
                {newCount > 0 && (
                  <span style={{
                    background: "var(--healthy-bg)", color: "var(--healthy-ink)",
                    padding: "2px 7px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}>
                    {newCount} NEW
                  </span>
                )}
              </div>
              {meta.description && (
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.4 }}>
                  {meta.description}
                </div>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: "auto" }}>
                {items.slice(0, 4).map(c => (
                  <span key={c.id} style={{
                    fontSize: 10, fontFamily: "var(--font-mono)",
                    background: "var(--canvas-sunk)", color: "var(--ink-2)",
                    padding: "2px 7px", borderRadius: 4,
                  }}>
                    {c.name}
                  </span>
                ))}
                {items.length > 4 && (
                  <span style={{
                    fontSize: 10, color: "var(--ink-3)",
                    fontFamily: "var(--font-display)", padding: "2px 4px",
                  }}>
                    +{items.length - 4} more
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </EditorShell>
  );
}
