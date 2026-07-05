import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { VitalMark } from "@/components/brand/VitalMark";

// Posters render at a fixed *display* size in the Studio (~240px wide).
// In production they'd export at 1080×1080 (feed) / 1080×1920 (story) /
// 1080×1350 (4:5). The compositions scale faithfully.

const W = 240;

function frame(extra: CSSProperties): CSSProperties {
  return {
    width: W,
    height: W,
    borderRadius: 18,
    overflow: "hidden",
    position: "relative",
    boxShadow: "0 6px 18px rgba(14,14,12,0.06)",
    ...extra,
  };
}

const corner: CSSProperties = {
  position: "absolute",
  top: 14,
  left: 14,
  display: "flex",
  alignItems: "center",
  gap: 6,
};

const footer: CSSProperties = {
  position: "absolute",
  bottom: 14,
  left: 14,
  right: 14,
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: 8,
};

const handle: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 9,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};

// =====================================================================
// 1. Bold statement — paper
// =====================================================================
export function PosterBoldPaper({
  hook = "Your health, always with you.",
  cta = "vital.app",
}: {
  hook?: string;
  cta?: string;
}) {
  return (
    <div
      style={frame({
        background: "var(--brand-paper)",
        padding: 16,
      })}
    >
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11 }}>
          Vital
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "44px 16px 44px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            color: "var(--brand-ink)",
          }}
        >
          {hook}
        </div>
      </div>
      <div style={footer}>
        <span style={{ ...handle, color: "var(--ink-3)" }}>@vital.healthos</span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10,
            color: "var(--brand-ink)",
          }}
        >
          {cta} →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 2. Bold statement — ink
// =====================================================================
export function PosterBoldInk({
  hook = "When seconds matter.",
  highlight = "Tap to call.",
  cta = "vital.app",
}: {
  hook?: string;
  highlight?: string;
  cta?: string;
}) {
  return (
    <div
      style={frame({
        background: "var(--brand-ink)",
        padding: 16,
        color: "var(--brand-paper)",
      })}
    >
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 11,
            color: "var(--brand-paper)",
          }}
        >
          Vital
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "44px 16px 44px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 26,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          {hook}
          <br />
          <span style={{ color: "var(--brand-lime)" }}>{highlight}</span>
        </div>
      </div>
      <div style={footer}>
        <span style={{ ...handle, color: "var(--ink-inverse-2)" }}>@vital.healthos</span>
        <span
          style={{
            background: "var(--brand-lime)",
            color: "var(--brand-ink)",
            padding: "4px 9px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10,
          }}
        >
          {cta} →
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          right: -40,
          top: -40,
          width: 140,
          height: 140,
          borderRadius: 999,
          background: "radial-gradient(circle, rgba(212,255,63,0.16), transparent 60%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

// =====================================================================
// 3. Stat card
// =====================================================================
export function PosterStat({
  number = "4 of 5",
  context = "can't recall their blood type in an emergency.",
  bg = "var(--butter)",
  ink = "var(--butter-ink)",
}: {
  number?: string;
  context?: string;
  bg?: string;
  ink?: string;
}) {
  return (
    <div style={frame({ background: bg, color: ink, padding: 16 })}>
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 11,
            color: ink,
          }}
        >
          Vital
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "48px 16px 44px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 54,
            letterSpacing: "-0.03em",
            lineHeight: 0.9,
          }}
        >
          {number}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: 13,
            lineHeight: 1.3,
          }}
        >
          {context}
        </div>
      </div>
      <div style={footer}>
        <span style={{ ...handle, color: ink, opacity: 0.6 }}>@vital.healthos</span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10,
            color: ink,
          }}
        >
          vital.app →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 4. Quote card
// =====================================================================
export function PosterQuote({
  quote = "Half my ER intake is spent extracting basic history that should already be in front of me.",
  attribution = "Dr. K. Iyer",
  role = "Apollo Hospital, Chennai",
}: {
  quote?: string;
  attribution?: string;
  role?: string;
}) {
  return (
    <div
      style={frame({
        background: "var(--brand-paper)",
        padding: 16,
        color: "var(--brand-ink)",
      })}
    >
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11 }}>
          Vital
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "48px 18px 56px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <div
          aria-hidden
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 40,
            color: "var(--brand-lime-deep)",
            lineHeight: 0.6,
          }}
        >
          “
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 15,
            lineHeight: 1.3,
            letterSpacing: "-0.005em",
          }}
        >
          {quote}
        </div>
      </div>
      <div style={footer}>
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 11,
              color: "var(--brand-ink)",
            }}
          >
            — {attribution}
          </div>
          <div style={{ ...handle, color: "var(--ink-3)" }}>{role}</div>
        </div>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10,
            color: "var(--brand-ink)",
          }}
        >
          vital.app →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 5. Product spotlight — features a mini product UI mock
// =====================================================================
export function PosterFeature({
  hook = "Three ways to share.",
  body = "NFC card · QR · link. Same record, same controls.",
}: {
  hook?: string;
  body?: string;
}) {
  return (
    <div
      style={frame({
        background: "var(--brand-paper)",
        padding: 16,
        color: "var(--brand-ink)",
      })}
    >
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11 }}>
          Vital
        </span>
      </div>

      {/* Mini product mock — emergency profile capsule */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 16,
          right: 16,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: 10,
          display: "flex",
          gap: 8,
          alignItems: "center",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <div style={{ fontSize: 7, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>
            Patient
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 11,
              marginTop: 2,
            }}
          >
            Vithuran G.
          </div>
          <div style={{ fontSize: 8, color: "var(--ink-2)", marginTop: 2 }}>32 · Male</div>
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: "var(--emergency-bg)",
            color: "var(--emergency)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 16,
          }}
        >
          A+
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 44,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 19,
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          {hook}
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 6, lineHeight: 1.4 }}>
          {body}
        </div>
      </div>

      <div style={footer}>
        <span style={{ ...handle, color: "var(--ink-3)" }}>@vital.healthos</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 10 }}>
          vital.app →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 6. Card hero — NFC card centre stage on lime
// =====================================================================
export function PosterCardHero({
  caption = "Tap. Show. Done.",
}: {
  caption?: string;
}) {
  return (
    <div style={frame({ background: "var(--brand-lime)", padding: 16 })}>
      <div style={corner}>
        <VitalMark size={20} radius={5} bg="var(--brand-lime)" fg="var(--brand-ink)" />
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 11,
            color: "var(--brand-ink)",
          }}
        >
          Vital
        </span>
      </div>

      {/* Card mock — the NFC card */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -55%) rotate(-6deg)",
          width: 150,
          height: 95,
          background: "var(--brand-ink)",
          color: "var(--brand-paper)",
          borderRadius: 11,
          padding: 11,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 16px 36px rgba(14,14,12,0.32)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <VitalMark size={18} radius={4} />
          <Icon name="nfc" size={14} sw={1.6} style={{ color: "var(--ink-inverse-2)" }} />
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12 }}>
            Vithuran G.
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 7,
              color: "var(--ink-inverse-2)",
              letterSpacing: "0.1em",
              marginTop: 2,
            }}
          >
            VTL · VTHRN · A+
          </div>
        </div>
      </div>

      <div style={footer}>
        <span
          style={{
            ...handle,
            color: "var(--brand-ink)",
            opacity: 0.7,
          }}
        >
          @vital.healthos
        </span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 12,
            color: "var(--brand-ink)",
            letterSpacing: "-0.01em",
          }}
        >
          {caption}
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 7. Family scenario — peach + paper two-tone
// =====================================================================
export function PosterFamily({
  hook = "For the people you look after.",
  sub = "One account. Up to five profiles.",
}: {
  hook?: string;
  sub?: string;
}) {
  return (
    <div style={frame({ background: "var(--brand-paper)" })}>
      {/* Peach top half */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "52%",
          background: "var(--peach)",
        }}
      />
      <div style={{ ...corner, color: "var(--peach-ink)" }}>
        <VitalMark size={20} radius={5} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11 }}>
          Vital
        </span>
      </div>

      {/* Floating avatar trio */}
      <div
        style={{
          position: "absolute",
          top: "26%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: -6,
        }}
      >
        {[
          { initials: "GV", bg: "var(--emergency-bg)", fg: "var(--emergency-ink)" },
          { initials: "PG", bg: "var(--mint)",        fg: "var(--mint-ink)" },
          { initials: "AM", bg: "var(--sky)",         fg: "var(--sky-ink)" },
        ].map((a, i) => (
          <div
            key={a.initials}
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: a.bg,
              color: a.fg,
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 16,
              border: "3px solid var(--brand-paper)",
              marginLeft: i === 0 ? 0 : -12,
            }}
          >
            {a.initials}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 48,
          color: "var(--brand-ink)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 17,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
          }}
        >
          {hook}
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 6, lineHeight: 1.4 }}>
          {sub}
        </div>
      </div>

      <div style={{ ...footer, color: "var(--brand-ink)" }}>
        <span style={{ ...handle, color: "var(--ink-3)" }}>@vital.healthos</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 10 }}>
          vital.app →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// 8. How it works — 3 numbered steps
// =====================================================================
export function PosterHow({
  steps = [
    { n: "01", icon: "edit" as IconName,  text: "Add your details" },
    { n: "02", icon: "qr" as IconName,    text: "Get your card" },
    { n: "03", icon: "share" as IconName, text: "Share in one tap" },
  ],
  headline = "Set up in 90 seconds.",
}: {
  steps?: { n: string; icon: IconName; text: string }[];
  headline?: string;
}) {
  return (
    <div style={frame({ background: "var(--brand-paper)", padding: 16 })}>
      <div style={corner}>
        <VitalMark size={20} radius={5} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11 }}>
          Vital
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 42,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: "var(--brand-ink)",
          }}
        >
          {headline}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 86,
          display: "flex",
          flexDirection: "column",
          gap: 9,
        }}
      >
        {steps.map(s => (
          <div
            key={s.n}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "8px 10px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                fontWeight: 700,
                color: "var(--brand-lime-deep)",
                width: 18,
              }}
            >
              {s.n}
            </span>
            <Icon name={s.icon} size={13} sw={2} style={{ color: "var(--brand-ink)" }} />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 11.5,
                color: "var(--brand-ink)",
              }}
            >
              {s.text}
            </span>
          </div>
        ))}
      </div>

      <div style={footer}>
        <span style={{ ...handle, color: "var(--ink-3)" }}>@vital.healthos</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 10 }}>
          vital.app →
        </span>
      </div>
    </div>
  );
}

// =====================================================================
// Registry — id → renderer
// =====================================================================
export const POSTER_RENDERERS: Record<string, () => React.JSX.Element> = {
  "bold-paper": () => <PosterBoldPaper />,
  "bold-ink":   () => <PosterBoldInk />,
  "stat":       () => <PosterStat />,
  "quote":      () => <PosterQuote />,
  "feature":    () => <PosterFeature />,
  "card-hero":  () => <PosterCardHero />,
  "family":     () => <PosterFamily />,
  "how":        () => <PosterHow />,
};
