type Tone = "emergency" | "healthy" | "sky";

const TONES: Record<Tone, { bg: string; fg: string }> = {
  emergency: { bg: "var(--emergency-bg)", fg: "var(--emergency)" },
  healthy:   { bg: "var(--healthy-bg)",   fg: "var(--healthy-ink)" },
  sky:       { bg: "var(--sky)",          fg: "var(--sky-ink)" },
};

export interface BloodBadgeProps {
  type?: string;
  tone?: Tone;
  size?: number;
}

export function BloodBadge({ type = "A+", tone = "emergency", size = 64 }: BloodBadgeProps) {
  const t = TONES[tone];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--r-lg)",
        background: t.bg,
        color: t.fg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        letterSpacing: "-0.02em",
        fontSize: size * 0.42,
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontSize: 9,
          fontWeight: 600,
          letterSpacing: "0.1em",
          opacity: 0.7,
          marginBottom: 2,
        }}
      >
        BLOOD
      </span>
      {type}
    </div>
  );
}
