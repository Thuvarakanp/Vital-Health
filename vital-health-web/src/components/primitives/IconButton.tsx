"use client";

import type { CSSProperties, MouseEventHandler } from "react";
import { Icon, type IconName } from "./Icon";

export interface IconButtonProps {
  name: IconName;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  badge?: string | number;
  style?: CSSProperties;
  "aria-label"?: string;
}

export function IconButton({ name, onClick, badge, style, ...rest }: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={rest["aria-label"] ?? name}
      style={{
        width: 40,
        height: 40,
        borderRadius: 999,
        background: "var(--surface)",
        border: "1px solid var(--border-strong)",
        display: "grid",
        placeItems: "center",
        color: "var(--ink-1)",
        position: "relative",
        cursor: "pointer",
        ...style,
      }}
    >
      <Icon name={name} size={18} />
      {badge != null && (
        <span
          style={{
            position: "absolute",
            top: -4,
            right: -4,
            minWidth: 18,
            height: 18,
            padding: "0 5px",
            borderRadius: 999,
            background: "var(--emergency)",
            color: "var(--ink-inverse)",
            fontFamily: "var(--font-display)",
            fontSize: 11,
            fontWeight: 600,
            display: "grid",
            placeItems: "center",
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
