"use client";

import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";

/* =============================================================
   Reusable card primitives — shared visual language across
   every dashboard card. Drop these in any panel for consistency.
     • CardHeader   — title + optional filter + arrow link + 3-dot menu
     • CardTabs     — in-card segmented tab navigation
     • TrendPill    — coloured % delta chip (positive / negative)
     • IconBadge    — pastel-tinted icon disc, used in stat tiles
   ============================================================= */

// =====================================================================
// CardHeader
// =====================================================================
export interface CardHeaderProps {
  icon?: IconName;
  iconBg?: string;
  iconColor?: string;
  title: string;
  filter?: ReactNode;
  onArrowClick?: () => void;
  onMenuClick?: () => void;
  rightSlot?: ReactNode;
}

export function CardHeader({
  icon,
  iconBg,
  iconColor,
  title,
  filter,
  onArrowClick,
  onMenuClick,
  rightSlot,
}: CardHeaderProps) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 16,
        flexWrap: "wrap",
      }}
    >
      {icon && (
        <IconBadge name={icon} bg={iconBg ?? "var(--canvas-sunk)"} ink={iconColor ?? "var(--ink-1)"} size={28} />
      )}
      <h3
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: "-0.005em",
          color: "var(--ink-1)",
          flex: 1,
          minWidth: 0,
        }}
      >
        {title}
      </h3>
      {filter && <div style={{ display: "inline-flex" }}>{filter}</div>}
      {rightSlot}
      {onArrowClick && (
        <RoundIconButton kind="dark" name="arrow" onClick={onArrowClick} aria-label="Open detail" />
      )}
      {onMenuClick && (
        <RoundIconButton kind="ghost" name="layers" onClick={onMenuClick} aria-label="More options" />
      )}
    </header>
  );
}

function RoundIconButton({
  kind,
  name,
  onClick,
  ...rest
}: {
  kind: "ghost" | "dark";
  name: IconName;
  onClick?: () => void;
} & React.AriaAttributes) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: 28,
        height: 28,
        borderRadius: 999,
        border: "none",
        background: kind === "dark" ? "var(--ink-1)" : "var(--canvas-sunk)",
        color: kind === "dark" ? "var(--ink-inverse)" : "var(--ink-2)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
      }}
      {...rest}
    >
      <Icon name={name} size={12} sw={2} />
    </button>
  );
}

// =====================================================================
// CardTabs — segmented pill, 1 active at a time
// =====================================================================
export interface CardTabsProps<T extends string> {
  tabs: Array<{ id: T; label: string; count?: number | string }>;
  active: T;
  onChange: (id: T) => void;
  size?: "sm" | "md";
}

export function CardTabs<T extends string>({
  tabs,
  active,
  onChange,
  size = "md",
}: CardTabsProps<T>) {
  return (
    <div
      role="tablist"
      style={{
        display: "inline-flex",
        background: "var(--canvas-sunk)",
        borderRadius: 999,
        padding: 4,
        gap: 2,
        marginBottom: 16,
        maxWidth: "100%",
        overflowX: "auto",
      }}
    >
      {tabs.map(t => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(t.id)}
            style={{
              padding: size === "sm" ? "5px 12px" : "7px 14px",
              borderRadius: 999,
              border: "none",
              background: isActive ? "var(--surface)" : "transparent",
              color: isActive ? "var(--ink-1)" : "var(--ink-2)",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: size === "sm" ? 12 : 13,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              whiteSpace: "nowrap",
              transition: "background var(--dur) var(--ease-out), color var(--dur) var(--ease-out)",
            }}
          >
            {t.label}
            {t.count != null && (
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  fontWeight: 600,
                  color: isActive ? "var(--ink-3)" : "var(--ink-3)",
                  background: isActive ? "var(--canvas-sunk)" : "transparent",
                  padding: "1px 6px",
                  borderRadius: 999,
                }}
              >
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// =====================================================================
// TrendPill — % delta chip
// =====================================================================
export interface TrendPillProps {
  delta: number; // positive or negative number; rendered with sign + % suffix
  /** Custom label override; defaults to formatted delta */
  label?: string;
  /** Show small arrow on the left */
  showArrow?: boolean;
}

export function TrendPill({ delta, label, showArrow = true }: TrendPillProps) {
  const isUp = delta >= 0;
  const text =
    label ??
    `${isUp ? "+" : ""}${delta.toFixed(Math.abs(delta) < 10 ? 1 : 0)}%`;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 3,
        padding: "2px 8px",
        borderRadius: 999,
        background: isUp ? "var(--healthy-bg)" : "var(--emergency-bg)",
        color: isUp ? "var(--healthy-ink)" : "var(--emergency-ink)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 11,
        lineHeight: 1.4,
      }}
    >
      {showArrow && (
        <span
          aria-hidden="true"
          style={{
            display: "inline-block",
            transform: isUp ? "rotate(-45deg)" : "rotate(45deg)",
            fontWeight: 800,
          }}
        >
          →
        </span>
      )}
      {text}
    </span>
  );
}

// =====================================================================
// IconBadge — coloured icon disc, used in CardHeader + StatTile
// =====================================================================
export function IconBadge({
  name,
  bg,
  ink,
  size = 32,
}: {
  name: IconName;
  bg: string;
  ink: string;
  size?: number;
}) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        background: bg,
        color: ink,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Icon name={name} size={Math.round(size * 0.55)} sw={1.75} />
    </span>
  );
}

// =====================================================================
// FilterPill — dropdown-style filter trigger ("This Months ▾")
// =====================================================================
export function FilterPill({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 12px",
        background: "var(--canvas-sunk)",
        border: "none",
        borderRadius: 999,
        cursor: "pointer",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 12,
        color: "var(--ink-1)",
      }}
    >
      {label}
      <Icon name="chevDown" size={11} sw={2} />
    </button>
  );
}

// =====================================================================
// Generic outer card wrapper (so panel code stops repeating the same box)
// =====================================================================
export interface CardShellProps {
  children: ReactNode;
  style?: CSSProperties;
}

export function CardShell({ children, style }: CardShellProps) {
  return (
    <section
      style={{
        background: "var(--surface)",
        border: "none",
        borderRadius: 16,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        height: "100%",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </section>
  );
}
