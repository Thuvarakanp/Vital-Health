import type { CSSProperties, ReactNode } from "react";
import { VitalMark } from "@/components/brand/VitalMark";
import { EditorShell, ghostBtn, groupLabel, primaryBtn } from "./editor-shell";

// =================================================================
// IDENTITY PAGE
// =================================================================

interface IdentityCardProps {
  label: string;
  value: ReactNode;
  hint: ReactNode;
}

function IdentityCard({ label, value, hint }: IdentityCardProps) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 20, padding: 22,
      display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{
        fontSize: 10, fontWeight: 600, color: "var(--ink-2)",
        letterSpacing: "0.08em", textTransform: "uppercase",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20,
        letterSpacing: "-0.01em", display: "flex", alignItems: "center", gap: 12,
      }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.4 }}>{hint}</div>
    </div>
  );
}

function VoiceRow({ good, bad }: { good: string; bad: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 12, padding: "10px 14px",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{
          width: 18, height: 18, borderRadius: 999,
          background: "var(--healthy)", color: "var(--ink-inverse)",
          display: "grid", placeItems: "center", flexShrink: 0,
          fontSize: 10, fontWeight: 800,
        }}>
          ✓
        </span>
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5,
          color: "var(--ink-1)",
        }}>
          {good}
        </span>
      </div>
      <div style={{
        background: "var(--emergency-bg)", borderRadius: 12, padding: "10px 14px",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{
          width: 18, height: 18, borderRadius: 999,
          background: "var(--emergency)", color: "var(--ink-inverse)",
          display: "grid", placeItems: "center", flexShrink: 0,
          fontSize: 10, fontWeight: 800,
        }}>
          ×
        </span>
        <span style={{
          fontSize: 13.5, color: "var(--emergency-ink)",
          textDecoration: "line-through",
          textDecorationColor: "rgba(225,74,63,0.5)",
        }}>
          {bad}
        </span>
      </div>
    </div>
  );
}

interface BrandSwatchProps {
  label: string;
  hex: string;
  role?: string;
  textOn: { bg: string; color: string };
  large?: boolean;
}

function BrandSwatch({ label, hex, role, textOn, large }: BrandSwatchProps) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 18, overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ height: large ? 110 : 70, background: hex, position: "relative" }}>
        <div style={{
          position: "absolute", inset: 16, display: "flex",
          alignItems: "flex-end", justifyContent: "space-between",
          color: textOn.color,
        }}>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26,
            letterSpacing: "-0.02em",
          }}>
            {label}
          </span>
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.8, fontWeight: 600,
          }}>
            {hex}
          </span>
        </div>
      </div>
      {role && (
        <div style={{
          padding: "10px 14px", fontSize: 11.5, color: "var(--ink-2)", lineHeight: 1.4,
        }}>
          {role}
        </div>
      )}
    </div>
  );
}

export function IdentityEditor() {
  return (
    <EditorShell
      title="Identity"
      subtitle="The brand at a glance — name, mark, voice, palette."
      actions={<button style={ghostBtn}>Download brand pack</button>}
    >
      {/* Hero */}
      <div style={{
        background: "var(--brand-ink)", color: "var(--brand-paper)",
        borderRadius: 28, padding: "40px 32px", marginBottom: 22,
        display: "grid", gridTemplateColumns: "auto 1fr", gap: 32, alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <VitalMark size={140} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            fontSize: 11, color: "var(--brand-lime)", letterSpacing: "0.18em",
            textTransform: "uppercase", fontWeight: 700,
          }}>
            Vital
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 56,
            letterSpacing: "-0.03em", lineHeight: 0.95, marginTop: 12,
            color: "var(--brand-paper)",
          }}>
            Your health,<br />
            <span style={{ color: "var(--brand-lime)" }}>always with you.</span>
          </div>
          <div style={{
            fontSize: 14, color: "var(--ink-inverse-2)", marginTop: 16,
            maxWidth: 480, lineHeight: 1.5,
          }}>
            One link, one scan, one tap — a person's full health story, ready when it matters.
          </div>
        </div>
        <div style={{
          position: "absolute", right: -100, bottom: -100,
          width: 320, height: 320, borderRadius: 999,
          background: "radial-gradient(circle, rgba(212,255,63,0.18), transparent 60%)",
          pointerEvents: "none",
        }} />
      </div>

      {/* Identity grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 22,
      }}>
        <IdentityCard
          label="Product name"
          value="Vital"
          hint={
            <>
              Single-word wordmark. Surfaces add a sub-label:{" "}
              <strong>HEALTHOS · MOBILE</strong>, <strong>HEALTHOS · STUDIO</strong>, etc.
            </>
          }
        />
        <IdentityCard
          label="Wordmark"
          value={
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28,
              letterSpacing: "-0.025em",
            }}>
              Vital
            </span>
          }
          hint="Bricolage Grotesque, weight 800, tracking −0.025em"
        />
        <IdentityCard
          label="Tagline"
          value="Your health, always with you."
          hint="Used on hero surfaces and the splash screen."
        />
        <IdentityCard
          label="Mark"
          value={<VitalMark size={56} radius={14} />}
          hint="The Plus crosses with a heartbeat line — life force meets clinical."
        />
      </div>

      {/* Voice */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Voice — calm, clinical, direct</div>
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 22,
      }}>
        <VoiceRow good="Penicillin · Severe · Avoid β-lactams"
          bad="🚨 DANGER: Patient is allergic to Penicillin!!!" />
        <VoiceRow good="Your record is up to date."
          bad="Awesome! You're all caught up 🎉" />
        <VoiceRow good="No allergies recorded yet."
          bad="Oops! Nothing here yet 😬" />
        <VoiceRow good="Share emergency card →"
          bad="🚀 Get started by sharing your card now!" />
      </div>

      {/* Brand palette */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Brand palette</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        <BrandSwatch label="Lime"  hex="#D4FF3F" role="Primary accent · CTAs · highlights"
          textOn={{ bg: "#D4FF3F", color: "#16161A" }} large />
        <BrandSwatch label="Ink"   hex="#16161A" role="Primary surface · text on lime"
          textOn={{ bg: "#16161A", color: "#FBF8F1" }} large />
        <BrandSwatch label="Paper" hex="#FBF8F1" role="Soft backdrop · marketing surfaces"
          textOn={{ bg: "#FBF8F1", color: "#16161A" }} large />
      </div>
    </EditorShell>
  );
}

// =================================================================
// LOGO & MARKS PAGE
// =================================================================

interface LogoVariantProps {
  title: string;
  bg: string;
  fg: string;
  file: string;
  desc: string;
}

function LogoVariant({ title, bg, fg, file, desc }: LogoVariantProps) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 18, overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        background: bg, padding: 32, display: "grid", placeItems: "center", minHeight: 180,
      }}>
        <VitalMark bg={bg} fg={fg} size={110} />
      </div>
      <div style={{
        padding: 14, display: "flex", flexDirection: "column", gap: 8,
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>
            {title}
          </div>
          <span style={{
            marginLeft: "auto", fontSize: 11, color: "var(--ink-2)",
            fontFamily: "var(--font-display)", fontWeight: 600,
            background: "var(--canvas-sunk)", padding: "3px 10px", borderRadius: 6,
          }}>
            {file}
          </span>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.4 }}>{desc}</div>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink-3)",
        }}>
          bg {bg} · fg {fg}
        </div>
      </div>
    </div>
  );
}

interface DontCardProps {
  label: string;
  previewStyle?: CSSProperties;
  customFg?: string;
  noSparkle?: boolean;
}

function DontCard({ label, previewStyle, customFg, noSparkle }: DontCardProps) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 14, padding: 16,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ ...previewStyle, opacity: 0.55 }}>
        <VitalMark size={60} radius={16}
          fg={customFg ?? "#D4FF3F"} sparkle={!noSparkle} />
      </div>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background:
          "linear-gradient(135deg, transparent calc(50% - 0.8px), rgba(225,74,63,0.65) calc(50% - 0.8px), rgba(225,74,63,0.65) calc(50% + 0.8px), transparent calc(50% + 0.8px))",
      }} />
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
        color: "var(--emergency-ink)", position: "relative", zIndex: 1,
      }}>
        {label}
      </div>
    </div>
  );
}

export function LogoMarksEditor() {
  return (
    <EditorShell
      title="Logo & marks"
      subtitle="One mark, three backdrops. Use the one that best contrasts the surface it sits on."
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>Replace SVG</button>
          <button style={primaryBtn}>Download all</button>
        </div>
      }
    >
      {/* Backdrop variants */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Backdrops</div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 22,
      }}>
        <LogoVariant title="On ink"  bg="#16161A" fg="#D4FF3F"
          file="logo-mark-dark.svg"
          desc="Default — use on dark surfaces, navs, the NFC card." />
        <LogoVariant title="On paper" bg="#FBF8F1" fg="#16161A"
          file="logo-mark-paper.svg"
          desc="Light surfaces, marketing pages, the cream backdrop." />
        <LogoVariant title="On lime"  bg="#D4FF3F" fg="#16161A"
          file="logo-mark-lime.svg"
          desc="Brand-forward — splash screen, hero overlays, swag." />
      </div>

      {/* Sizes */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Sizes</div>
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 20, padding: 24,
        display: "flex", alignItems: "flex-end", gap: 32, marginBottom: 22,
        flexWrap: "wrap",
      }}>
        {[
          { px: 24,  use: "favicon" },
          { px: 32,  use: "top-bar mark" },
          { px: 56,  use: "card hero" },
          { px: 88,  use: "splash" },
          { px: 132, use: "marketing" },
        ].map(s => (
          <div key={s.px} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          }}>
            <VitalMark size={s.px} radius={Math.round(s.px * 0.27)} />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11 }}>
              {s.px}px
            </div>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink-2)",
            }}>
              {s.use}
            </div>
          </div>
        ))}
      </div>

      {/* Don'ts */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Don&apos;t</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        <DontCard label="Stretch"      previewStyle={{ transform: "scaleX(1.4)" }} />
        <DontCard label="Recolor mark" customFg="#E14A3F" />
        <DontCard label="Drop sparkle" noSparkle />
        <DontCard label="Tilt"          previewStyle={{ transform: "rotate(-12deg)" }} />
      </div>
    </EditorShell>
  );
}
