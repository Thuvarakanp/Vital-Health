import type { CSSProperties, ReactNode } from "react";

export interface EditorShellProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}

export function EditorShell({ title, subtitle, actions, children }: EditorShellProps) {
  return (
    <div style={{ padding: "20px 28px 80px", maxWidth: 920 }}>
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{
            margin: 0, fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: 30, letterSpacing: "-0.02em",
          }}>
            {title}
          </h1>
          {subtitle && (
            <div style={{ color: "var(--ink-2)", fontSize: 13, marginTop: 6 }}>
              {subtitle}
            </div>
          )}
        </div>
        <div>{actions}</div>
      </div>
      {children}
    </div>
  );
}

export const groupLabel: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--ink-2)",
};

/**
 * Standard Studio editor surface — matches the Health profile card style
 * but with the Studio's own 1px outline so cards read as editor panels
 * rather than dashboard content.
 */
export const studioCard: CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 20,
  padding: 22,
};

export const ghostBtn: CSSProperties = {
  background: "var(--surface)",
  color: "var(--ink-1)",
  border: "1px solid var(--border-strong)",
  padding: "8px 14px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 12,
  cursor: "pointer",
};

export const primaryBtn: CSSProperties = {
  background: "var(--surface-dark)",
  color: "var(--canvas-warm)",
  border: "none",
  padding: "8px 14px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 12,
  cursor: "pointer",
};

export interface NumberInputProps {
  label: string;
  value: number | string;
}

export function NumberInput({ label, value }: NumberInputProps) {
  return (
    <div style={{
      background: "var(--canvas-warm)",
      padding: "4px 8px",
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      gap: 6,
    }}>
      <span style={{
        fontSize: 9, color: "var(--ink-2)", fontWeight: 600,
        textTransform: "uppercase", letterSpacing: "0.06em",
      }}>
        {label}
      </span>
      <input
        value={value}
        readOnly
        style={{
          border: "none", background: "transparent", outline: "none",
          width: 28, fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 600,
        }}
      />
    </div>
  );
}
