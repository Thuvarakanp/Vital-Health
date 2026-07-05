import type { CSSProperties } from "react";

export const primaryBtn: CSSProperties = {
  background: "var(--surface-dark)",
  color: "var(--canvas-warm)",
  border: "none",
  padding: "8px 14px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
};

export const ghostBtn: CSSProperties = {
  background: "var(--canvas-sunk)",
  color: "var(--ink-1)",
  border: "none",
  padding: "8px 16px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

/**
 * Standard surface card. 8x grid: 24px padding (uniform), 24px radius.
 */
export const cardSurface: CSSProperties = {
  background: "var(--surface)",
  border: "none",
  borderRadius: 24,
  padding: 24,
};

/**
 * Outlined item card — the inner row treatment used inside Section cards.
 * Pair with `className="health-item-card"` to inherit the hover lift.
 * 8x grid: 16px uniform padding, 16px radius.
 */
export const itemCard: CSSProperties = {
  background: "transparent",
  border: "1px solid var(--border)",
  borderRadius: 16,
  padding: 16,
};

/* ── Section header trio — matches the Health profile pattern ───────── */
export const sectionHeader: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: 16,
  marginBottom: 24,
};
export const sectionTitle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-display)",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: 1.15,
  letterSpacing: "-0.02em",
  color: "var(--ink-1)",
};
export const sectionSummary: CSSProperties = {
  margin: "8px 0 0",
  fontSize: 14,
  color: "var(--ink-2)",
  lineHeight: 1.5,
};
export const addPill: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "var(--canvas-sunk)",
  color: "var(--ink-1)",
  border: "none",
  padding: "8px 16px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  flexShrink: 0,
};

export const sectionLabel: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--ink-2)",
};

export const meta: CSSProperties = {
  fontSize: 11,
  color: "var(--ink-3)",
  fontFamily: "var(--font-mono)",
};
