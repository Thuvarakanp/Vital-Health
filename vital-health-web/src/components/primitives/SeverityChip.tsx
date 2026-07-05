export type Severity = "Mild" | "Moderate" | "Severe";

const STYLES: Record<Severity, { bg: string; fg: string; dot: string }> = {
  Mild:     { bg: "var(--healthy-bg)",   fg: "var(--healthy-ink)",   dot: "var(--healthy)" },
  Moderate: { bg: "var(--warning-bg)",   fg: "var(--warning-ink)",   dot: "var(--warning)" },
  Severe:   { bg: "var(--emergency-bg)", fg: "var(--emergency-ink)", dot: "var(--emergency)" },
};

export interface SeverityChipProps {
  level?: Severity;
}

export function SeverityChip({ level = "Mild" }: SeverityChipProps) {
  const s = STYLES[level];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 9px",
        borderRadius: 999,
        background: s.bg,
        color: s.fg,
        fontSize: 12,
        fontWeight: 500,
      }}
    >
      <span
        style={{ width: 6, height: 6, borderRadius: 999, background: s.dot }}
      />
      {level}
    </span>
  );
}
