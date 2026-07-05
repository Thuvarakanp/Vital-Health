import { VitalMark } from "./VitalMark";

/**
 * Canonical Vital brand lockup: mark + "Vital" wordmark + "HEALTHOS · SURFACE" sub-label.
 * `surface` varies per surface ("Mobile", "Dashboard", "Admin", "Studio", "Emergency").
 */
export interface BrandLockupProps {
  surface?: string;
  size?: number;
  /** Mark background. Defaults to brand-ink. */
  bg?: string;
  /** Mark foreground. Defaults to brand-lime. */
  fg?: string;
  align?: "horizontal" | "stacked";
  /** Light wordmark/sub on dark surfaces. */
  invert?: boolean;
}

export function BrandLockup({
  surface = "",
  size = 32,
  bg,
  fg,
  align = "horizontal",
  invert = false,
}: BrandLockupProps) {
  const wordmarkColor = invert ? "var(--canvas-warm)" : "var(--ink-1)";
  const subColor      = invert ? "var(--ink-inverse-2)" : "var(--ink-2)";
  const sub = surface ? `HEALTHOS · ${surface.toUpperCase()}` : "HEALTHOS";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: align === "stacked" ? "column" : "row",
        alignItems: align === "stacked" ? "flex-start" : "center",
        gap: align === "stacked" ? 8 : 10,
      }}
    >
      <VitalMark size={size} bg={bg} fg={fg} radius={Math.round(size * 0.27)} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: Math.round(size * 0.5),
            letterSpacing: "-0.01em",
            color: wordmarkColor,
          }}
        >
          Vital
        </span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: Math.max(9, Math.round(size * 0.28)),
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: subColor,
            marginTop: 3,
          }}
        >
          {sub}
        </span>
      </div>
    </div>
  );
}
