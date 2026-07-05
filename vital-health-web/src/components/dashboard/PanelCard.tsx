"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { addPill, sectionHeader, sectionSummary, sectionTitle } from "./styles";

export interface PanelCardProps {
  title: string;
  /** Short summary line under the title (e.g. "5 entries"). */
  summary?: string;
  addLabel?: string;
  onAdd?: () => void;
  /** Custom header-action slot. Renders in the top-right INSTEAD of the
   *  default Add pill. Use for things like "View all →". */
  headerAction?: ReactNode;
  /** Icon + iconColor are accepted for back-compat but no longer rendered —
   *  the Health profile section style is text-first. */
  icon?: IconName;
  iconColor?: string;
  /** Legacy: shown after the title as mono count. Use `summary` for the new style. */
  count?: string | number;
  children: ReactNode;
}

export function PanelCard({
  title,
  summary,
  count,
  addLabel,
  onAdd,
  headerAction,
  children,
}: PanelCardProps) {
  // Derive a summary line when the caller passes the legacy `count` prop.
  const summaryLine =
    summary ??
    (count != null
      ? `${count} ${String(count) === "1" ? "entry" : "entries"}`
      : undefined);

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--surface)",
        border: "none",
        borderRadius: 24,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <header style={sectionHeader}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={sectionTitle}>{title}</h2>
          {summaryLine && <p style={sectionSummary}>{summaryLine}</p>}
        </div>
        {headerAction
          ?? (addLabel && (
            <button onClick={onAdd} style={addPill} aria-label={addLabel}>
              <Icon name="plus" size={12} sw={2.2} /> Add
            </button>
          ))}
      </header>
      {children}
    </motion.section>
  );
}

// Shared status-pill palette for labs, connections, etc.

export type StatusKey = "normal" | "watch" | "low" | "high";

export const STATUS_PALETTE: Record<StatusKey, { bg: string; ink: string; label: string }> = {
  normal: { bg: "var(--healthy-bg)",   ink: "var(--healthy-ink)",   label: "in range" },
  watch:  { bg: "var(--warning-bg)",   ink: "var(--warning-ink)",   label: "watch" },
  low:    { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", label: "low" },
  high:   { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", label: "high" },
};

export function statusPill(status: StatusKey): CSSProperties {
  const p = STATUS_PALETTE[status];
  return {
    background: p.bg,
    color: p.ink,
    padding: "3px 10px",
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
  };
}
