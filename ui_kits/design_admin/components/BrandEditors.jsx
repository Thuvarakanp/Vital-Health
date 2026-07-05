// Vital Design Studio — Brand pages
// Identity + Logo & marks

// ─── Vital logo, as inline SVG (animation-ready) ───
// Returns a configurable SVG of the brand mark
function VitalMark({ bg = "#16161A", fg = "#D4FF3F", size = 132, radius = 36, sparkle = true, idPrefix = "v" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="132" height="132" rx={radius} fill={bg}/>
      <path d="M55.5 35C57.1569 35 58.5 36.3431 58.5 38V63.5H63.4824L67.1768 54.4336L67.3193 54.1191C68.8464 51.0827 73.3022 51.2636 74.5781 54.4141L74.6953 54.7383L80.4385 72.9258L84.6621 63.1602C85.7481 60.6489 88.9556 59.9649 90.9707 61.7402L91.1621 61.9199L97.1211 67.8789C98.2927 69.0505 98.2927 70.9495 97.1211 72.1211C95.9495 73.2927 94.0505 73.2927 92.8789 72.1211L89 68.2422L83.8174 80.2295C82.3476 83.6283 77.4471 83.3777 76.332 79.8467L70.6416 61.8291L68.5322 67.0088C67.9186 68.5149 66.4535 69.5 64.8271 69.5H58.5V94C58.5 95.6569 57.1569 97 55.5 97C53.8431 97 52.5 95.6569 52.5 94V69.5H37C35.3431 69.5 34 68.1569 34 66.5C34 64.8431 35.3431 63.5 37 63.5H52.5V38C52.5 36.3431 53.8431 35 55.5 35Z"
        fill={fg}/>
      {sparkle && (
        <path d="M88 48.25C88.3137 48.25 88.5941 48.4452 88.7031 48.7393L88.998 49.5361C89.4084 50.645 89.5484 50.9761 89.7861 51.2139C90.0239 51.4516 90.3549 51.5916 91.4639 52.002L92.2607 52.2969C92.5548 52.4059 92.75 52.6863 92.75 53C92.75 53.3137 92.5548 53.5941 92.2607 53.7031L91.4639 53.998C90.355 54.4084 90.0239 54.5484 89.7861 54.7861C89.5484 55.0239 89.4084 55.355 88.998 56.4639L88.7031 57.2607C88.5941 57.5548 88.3137 57.75 88 57.75C87.6863 57.75 87.4059 57.5548 87.2969 57.2607L87.002 56.4639C86.5916 55.355 86.4516 55.0239 86.2139 54.7861C85.9761 54.5484 85.645 54.4084 84.5361 53.998L83.7393 53.7031C83.4452 53.5941 83.25 53.3137 83.25 53C83.25 52.6863 83.4452 52.4059 83.7393 52.2969L84.5361 52.002C85.6451 51.5916 85.9761 51.4516 86.2139 51.2139C86.4516 50.9761 86.5916 50.6451 87.002 49.5361L87.2969 48.7393L87.3457 48.6338C87.4767 48.3995 87.7256 48.25 88 48.25Z"
          fill={fg}/>
      )}
    </svg>
  );
}

// =================================================================
// IDENTITY PAGE
// =================================================================
function IdentityEditor() {
  return (
    <EditorShell
      title="Identity"
      subtitle="The brand at a glance — name, mark, voice, palette."
      actions={<button style={ghostBtn}>Download brand pack</button>}
    >
      {/* Hero — big lockup */}
      <div style={{
        background: "#16161A", color: "#FBF8F1", borderRadius: 28,
        padding: "40px 32px", marginBottom: 22,
        display: "grid", gridTemplateColumns: "auto 1fr", gap: 32, alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <VitalMark size={140}/>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 11, color: "#D4FF3F", letterSpacing: "0.18em",
            textTransform: "uppercase", fontWeight: 700 }}>
            Vital
          </div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 56,
            letterSpacing: "-0.03em", lineHeight: 0.95, marginTop: 12, color: "#FBF8F1" }}>
            Your health,<br/>
            <span style={{ color: "#D4FF3F" }}>always with you.</span>
          </div>
          <div style={{ fontSize: 14, color: "#B5B3AB", marginTop: 16, maxWidth: 480, lineHeight: 1.5 }}>
            One link, one scan, one tap — a person's full health story, ready when it matters.
          </div>
        </div>
        {/* Decorative glow */}
        <div style={{
          position: "absolute", right: -100, bottom: -100, width: 320, height: 320,
          borderRadius: 999, background: "radial-gradient(circle, rgba(212,255,63,0.18), transparent 60%)",
          pointerEvents: "none",
        }}/>
      </div>

      {/* Identity grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 22 }}>
        <IdentityCard label="Product name" value="Vital"
          hint={<>Single-word wordmark. Surfaces add a sub-label: <strong>HEALTHOS · MOBILE</strong>, <strong>HEALTHOS · STUDIO</strong>, etc.</>}/>
        <IdentityCard label="Wordmark"
          value={<span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 28,
            letterSpacing: "-0.025em" }}>Vital</span>}
          hint="Bricolage Grotesque, weight 800, tracking −0.025em"/>
        <IdentityCard label="Tagline" value="Your health, always with you."
          hint="Used on hero surfaces and the splash screen."/>
        <IdentityCard label="Mark"
          value={<VitalMark size={56} radius={14}/>}
          hint="The Plus crosses with a heartbeat line — life force meets clinical."/>
      </div>

      {/* Voice */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Voice — calm, clinical, direct</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 22 }}>
        <VoiceRow good="Penicillin · Severe · Avoid β-lactams"
          bad="🚨 DANGER: Patient is allergic to Penicillin!!!"/>
        <VoiceRow good="Your record is up to date."
          bad="Awesome! You're all caught up 🎉"/>
        <VoiceRow good="No allergies recorded yet."
          bad="Oops! Nothing here yet 😬"/>
        <VoiceRow good="Share emergency card →"
          bad="🚀 Get started by sharing your card now!"/>
      </div>

      {/* Brand palette accent strip */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Brand palette</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        <BrandSwatch label="Lime"   hex="#D4FF3F" role="Primary accent · CTAs · highlights"
          textOn={{ bg: "#D4FF3F", color: "#16161A" }} large/>
        <BrandSwatch label="Ink"    hex="#16161A" role="Primary surface · text on lime"
          textOn={{ bg: "#16161A", color: "#FBF8F1" }} large/>
        <BrandSwatch label="Paper"  hex="#FBF8F1" role="Soft backdrop · marketing surfaces"
          textOn={{ bg: "#FBF8F1", color: "#16161A" }} large/>
      </div>

      {/* Poster design guidelines */}
      <div style={{ ...groupLabel, marginBottom: 8, marginTop: 22 }}>Poster design guidelines</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        {/* Dark poster example */}
        <div style={{
          background: "#16161A", borderRadius: 22, padding: 28,
          display: "flex", flexDirection: "column", gap: 0,
          minHeight: 320, position: "relative", overflow: "hidden",
        }}>
          {/* Top — brand mark + name */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "auto" }}>
            <VitalMark size={32} radius={8}/>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13,
              color: "#FBF8F1", letterSpacing: "-0.01em" }}>Vital</span>
          </div>
          {/* Middle — big headline */}
          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 40,
              letterSpacing: "-0.03em", lineHeight: 0.95, color: "#FBF8F1" }}>
              Your health,<br/>
              <span style={{ color: "#D4FF3F" }}>one scan away.</span>
            </div>
          </div>
          {/* Bottom — CTA */}
          <div style={{ marginTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontSize: 11, color: "#6B6A63",
              letterSpacing: "0.06em", textTransform: "uppercase" }}>
              vitalhealth.app
            </div>
            <div style={{
              background: "#D4FF3F", color: "#16161A", padding: "8px 16px",
              borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 12,
            }}>
              Scan QR →
            </div>
          </div>
          {/* Decorative glow */}
          <div style={{
            position: "absolute", right: -60, top: "30%", width: 200, height: 200,
            borderRadius: 999, background: "radial-gradient(circle, rgba(212,255,63,0.12), transparent 60%)",
            pointerEvents: "none",
          }}/>
          <div style={{ position: "absolute", top: 8, right: 8, fontSize: 9,
            color: "#3A372F", fontFamily: "JetBrains Mono, monospace",
            background: "rgba(255,255,255,0.04)", padding: "2px 6px", borderRadius: 4 }}>
            Dark canvas
          </div>
        </div>

        {/* Light poster example */}
        <div style={{
          background: "#FBF8F1", borderRadius: 22, padding: 28,
          display: "flex", flexDirection: "column", gap: 0,
          minHeight: 320, position: "relative", overflow: "hidden",
          border: "1px solid #ECEAE4",
        }}>
          {/* Top — brand mark + name */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "auto" }}>
            <VitalMark size={32} radius={8}/>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13,
              color: "#16161A", letterSpacing: "-0.01em" }}>Vital</span>
          </div>
          {/* Middle — big headline */}
          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 40,
              letterSpacing: "-0.03em", lineHeight: 0.95, color: "#16161A" }}>
              Emergency<br/>
              <span style={{ background: "#16161A", color: "#D4FF3F", padding: "0 6px",
                borderRadius: 6 }}>profile.</span>
            </div>
          </div>
          {/* Bottom — CTA */}
          <div style={{ marginTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontSize: 11, color: "#A8A69D",
              letterSpacing: "0.06em", textTransform: "uppercase" }}>
              vitalhealth.app
            </div>
            <div style={{
              background: "#16161A", color: "#FBF8F1", padding: "8px 16px",
              borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 12,
            }}>
              Scan QR →
            </div>
          </div>
          <div style={{ position: "absolute", top: 8, right: 8, fontSize: 9,
            color: "#A8A69D", fontFamily: "JetBrains Mono, monospace",
            background: "rgba(14,14,12,0.04)", padding: "2px 6px", borderRadius: 4 }}>
            Paper canvas
          </div>
        </div>
      </div>

      {/* Poster rules */}
      <div style={{ background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 16, overflow: "hidden" }}>
        {[
          { rule: "Hierarchy", do: "Logo top-left · Headline center · CTA bottom", dont: "Center-stacking everything of equal weight" },
          { rule: "Headline", do: "1 big idea, <6 words. Display XL (56px+). Dark ink or lime.", dont: "Two headlines competing for attention" },
          { rule: "Color", do: "Ink on paper OR lime on ink. Max 2 surfaces per poster.", dont: "Pastels (mint, peach, sky) on poster canvas" },
          { rule: "Mark", do: "Always include the mark at 32–56px. Top-left or centered-vertical.", dont: "Placing mark <32px or off the poster canvas" },
          { rule: "Safe zone", do: "24px (var(--space-3)) minimum from all edges.", dont: "Text or elements inside 8px of edge" },
        ].map((r, i, arr) => (
          <div key={r.rule} style={{
            display: "grid", gridTemplateColumns: "100px 1fr 1fr",
            gap: 16, padding: "12px 18px", alignItems: "start",
            borderBottom: i < arr.length - 1 ? "1px solid #F2EFE8" : "none",
          }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13 }}>{r.rule}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ width: 16, height: 16, borderRadius: 999, background: "#2E8B5E",
                color: "#FFF", display: "grid", placeItems: "center", flexShrink: 0,
                fontSize: 9, fontWeight: 800, marginTop: 1 }}>✓</span>
              <span style={{ fontSize: 12.5, color: "#0E0E0C", lineHeight: 1.4 }}>{r.do}</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ width: 16, height: 16, borderRadius: 999, background: "#E14A3F",
                color: "#FFF", display: "grid", placeItems: "center", flexShrink: 0,
                fontSize: 9, fontWeight: 800, marginTop: 1 }}>×</span>
              <span style={{ fontSize: 12.5, color: "#6B6A63", lineHeight: 1.4 }}>{r.dont}</span>
            </div>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

function IdentityCard({ label, value, hint }) {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 16,
      padding: 18, display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{ fontSize: 10, fontWeight: 600, color: "#6B6A63",
        letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 20,
        letterSpacing: "-0.01em", display: "flex", alignItems: "center", gap: 12 }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: "#6B6A63", lineHeight: 1.4 }}>{hint}</div>
    </div>
  );
}

function VoiceRow({ good, bad }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{
        background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 12,
        padding: "10px 14px", display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{
          width: 18, height: 18, borderRadius: 999, background: "#2E8B5E", color: "#FFF",
          display: "grid", placeItems: "center", flexShrink: 0,
          fontSize: 10, fontWeight: 800,
        }}>✓</span>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13.5, color: "#0E0E0C" }}>{good}</span>
      </div>
      <div style={{
        background: "#FBE5E1", borderRadius: 12, padding: "10px 14px",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{
          width: 18, height: 18, borderRadius: 999, background: "#E14A3F", color: "#FFF",
          display: "grid", placeItems: "center", flexShrink: 0,
          fontSize: 10, fontWeight: 800,
        }}>×</span>
        <span style={{ fontSize: 13.5, color: "#5A1410", textDecoration: "line-through",
          textDecorationColor: "rgba(225,74,63,0.5)" }}>{bad}</span>
      </div>
    </div>
  );
}

function BrandSwatch({ label, hex, role, textOn, large }) {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 18,
      overflow: "hidden", display: "flex", flexDirection: "column",
    }}>
      <div style={{
        height: large ? 110 : 70, background: hex,
        position: "relative",
      }}>
        <div style={{
          position: "absolute", inset: 16, display: "flex",
          alignItems: "flex-end", justifyContent: "space-between",
          color: textOn.color,
        }}>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 26,
            letterSpacing: "-0.02em" }}>{label}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11,
            opacity: 0.8, fontWeight: 600 }}>{hex}</span>
        </div>
      </div>
      {role && (
        <div style={{ padding: "10px 14px", fontSize: 11.5, color: "#6B6A63", lineHeight: 1.4 }}>
          {role}
        </div>
      )}
    </div>
  );
}

// =================================================================
// LOGO & MARKS PAGE
// =================================================================
function LogoMarksEditor() {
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
      {/* Animated hero */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Animated mark</div>
      <div style={{
        background: "linear-gradient(135deg, #16161A 0%, #1F1F26 100%)",
        borderRadius: 22, padding: "48px 32px", marginBottom: 22,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 48,
        position: "relative", overflow: "hidden",
      }}>
        <AnimatedVitalMark size={180}/>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 10, color: "#D4FF3F", letterSpacing: "0.18em",
            textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>
            Loop · 4.8s
          </div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 28,
            letterSpacing: "-0.02em", color: "#FBF8F1", lineHeight: 1.1 }}>
            Vital<br/>
            <span style={{ color: "#D4FF3F" }}>in motion.</span>
          </div>
          <div style={{ fontSize: 12, color: "#B5B3AB", marginTop: 12, maxWidth: 280, lineHeight: 1.5 }}>
            Plus draws · heartbeat traces across · sparkle ignites. Same rhythm wherever it appears.
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
            <a href="../../assets/logo-animation.html" target="_blank" style={{
              background: "#D4FF3F", color: "#16161A", padding: "8px 14px",
              borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              Open full animation →
            </a>
            <button style={{
              background: "transparent", border: "1px solid #3A372F", color: "#FBF8F1",
              padding: "8px 14px", borderRadius: 999,
              fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12, cursor: "pointer",
            }}>Download MP4</button>
          </div>
        </div>
      </div>

      {/* Three backdrop variants */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Backdrops</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 22 }}>
        <LogoVariant title="On ink" bg="#16161A" fg="#D4FF3F"
          file="logo-mark-dark.svg" desc="Default — use on dark surfaces, navs, the NFC card."/>
        <LogoVariant title="On paper" bg="#FBF8F1" fg="#16161A"
          file="logo-mark-paper.svg" desc="Light surfaces, marketing pages, the cream backdrop."/>
        <LogoVariant title="On lime" bg="#D4FF3F" fg="#16161A"
          file="logo-mark-lime.svg" desc="Brand-forward — splash screen, hero overlays, swag."/>
      </div>

      {/* Lockups */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Lockups</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 22 }}>
        {/* Horizontal lockup */}
        <div style={{
          background: "#16161A", borderRadius: 18, padding: "32px 28px",
          display: "flex", alignItems: "center", gap: 16,
          position: "relative", overflow: "hidden",
        }}>
          <VitalMark size={48} radius={12}/>
          <div>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 22,
              letterSpacing: "-0.025em", color: "#FBF8F1", lineHeight: 1 }}>Vital</div>
            <div style={{ fontFamily: "Bricolage Grotesque", fontSize: 11, color: "#D4FF3F",
              letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 3, fontWeight: 600 }}>
              Health OS
            </div>
          </div>
          <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 10,
            color: "#3A372F", fontFamily: "JetBrains Mono, monospace" }}>horizontal</div>
        </div>

        {/* Vertical lockup */}
        <div style={{
          background: "#FBF8F1", borderRadius: 18, padding: "28px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
          position: "relative", overflow: "hidden",
          border: "1px solid #ECEAE4",
        }}>
          <VitalMark size={56} radius={14}/>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 20,
              letterSpacing: "-0.025em", color: "#16161A", lineHeight: 1 }}>Vital</div>
            <div style={{ fontSize: 10, color: "#6B6A63", letterSpacing: "0.1em",
              textTransform: "uppercase", marginTop: 3, fontWeight: 600 }}>
              Your health, always with you.
            </div>
          </div>
          <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 10,
            color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>vertical</div>
        </div>

        {/* Mark only (on lime) */}
        <div style={{
          background: "#D4FF3F", borderRadius: 18, padding: "28px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
          position: "relative",
        }}>
          <VitalMark size={64} radius={16} bg="#D4FF3F" fg="#16161A"/>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13,
            letterSpacing: "-0.01em", color: "#16161A" }}>Mark on lime</div>
          <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 10,
            color: "#16161A", fontFamily: "JetBrains Mono, monospace", opacity: 0.5 }}>icon-only</div>
        </div>

        {/* Wordmark only */}
        <div style={{
          background: "#FFFFFF", borderRadius: 18, padding: "28px",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          position: "relative", border: "1px solid #ECEAE4", gap: 6,
        }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 32,
            letterSpacing: "-0.03em", color: "#16161A" }}>
            Vital
          </div>
          <div style={{ fontSize: 10, color: "#6B6A63", letterSpacing: "0.1em",
            textTransform: "uppercase", fontWeight: 600 }}>wordmark only</div>
          <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 10,
            color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>text-only</div>
        </div>
      </div>

      {/* Sizing */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Sizes</div>
      <div style={{
        background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 16,
        padding: 24, display: "flex", alignItems: "flex-end", gap: 32, marginBottom: 22,
        flexWrap: "wrap",
      }}>
        {[
          { px: 24,  use: "favicon" },
          { px: 32,  use: "top-bar mark" },
          { px: 56,  use: "card hero" },
          { px: 88,  use: "splash" },
          { px: 132, use: "marketing" },
        ].map(s => (
          <div key={s.px} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <VitalMark size={s.px} radius={Math.round(s.px * 0.27)}/>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11 }}>{s.px}px</div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#6B6A63" }}>{s.use}</div>
          </div>
        ))}
      </div>

      {/* Don'ts */}
      <div style={{ ...groupLabel, marginBottom: 8 }}>Don't</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        <DontCard label="Stretch"      previewStyle={{ transform: "scaleX(1.4)" }}/>
        <DontCard label="Recolor mark" customFg="#E14A3F"/>
        <DontCard label="Drop sparkle" noSparkle/>
        <DontCard label="Tilt"          previewStyle={{ transform: "rotate(-12deg)" }}/>
      </div>
    </EditorShell>
  );
}

function LogoVariant({ title, bg, fg, file, desc }) {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 18,
      overflow: "hidden", display: "flex", flexDirection: "column",
    }}>
      <div style={{
        background: bg, padding: 32, display: "grid", placeItems: "center", minHeight: 180,
      }}>
        <VitalMark bg={bg} fg={fg} size={110}/>
      </div>
      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 14 }}>{title}</div>
          <a href={`../../assets/${file}`} download style={{
            marginLeft: "auto", fontSize: 11, color: "#6B6A63", textDecoration: "none",
            fontFamily: "Bricolage Grotesque", fontWeight: 600,
            background: "#F6F4EF", padding: "3px 10px", borderRadius: 6,
          }}>SVG ↓</a>
        </div>
        <div style={{ fontSize: 12, color: "#6B6A63", lineHeight: 1.4 }}>{desc}</div>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#A8A69D" }}>
          bg {bg} · fg {fg}
        </div>
      </div>
    </div>
  );
}

function DontCard({ label, previewStyle, customFg, noSparkle }) {
  return (
    <div style={{
      background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 14,
      padding: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ ...previewStyle, opacity: 0.55 }}>
        <VitalMark size={60} radius={16} fg={customFg || "#D4FF3F"} sparkle={!noSparkle}/>
      </div>
      {/* Strike-through bar */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(135deg, transparent calc(50% - 0.8px), rgba(225,74,63,0.65) calc(50% - 0.8px), rgba(225,74,63,0.65) calc(50% + 0.8px), transparent calc(50% + 0.8px))",
      }}/>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
        color: "#5A1410", position: "relative", zIndex: 1 }}>{label}</div>
    </div>
  );
}

// =================================================================
// ANIMATED MARK — for the Identity / Marks hero
// =================================================================
function AnimatedVitalMark({ size = 160 }) {
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 132 132" fill="none">
        {/* Background tile — subtle shimmer */}
        <rect width="132" height="132" rx="36" fill="#16161A">
          <animate attributeName="fill" values="#16161A;#1E1E24;#16161A" dur="4s" repeatCount="indefinite"/>
        </rect>

        {/* PLUS + HEARTBEAT — always visible, full opacity */}
        <path
          d="M55.5 35C57.1569 35 58.5 36.3431 58.5 38V63.5H63.4824L67.1768 54.4336L67.3193 54.1191C68.8464 51.0827 73.3022 51.2636 74.5781 54.4141L74.6953 54.7383L80.4385 72.9258L84.6621 63.1602C85.7481 60.6489 88.9556 59.9649 90.9707 61.7402L91.1621 61.9199L97.1211 67.8789C98.2927 69.0505 98.2927 70.9495 97.1211 72.1211C95.9495 73.2927 94.0505 73.2927 92.8789 72.1211L89 68.2422L83.8174 80.2295C82.3476 83.6283 77.4471 83.3777 76.332 79.8467L70.6416 61.8291L68.5322 67.0088C67.9186 68.5149 66.4535 69.5 64.8271 69.5H58.5V94C58.5 95.6569 57.1569 97 55.5 97C53.8431 97 52.5 95.6569 52.5 94V69.5H37C35.3431 69.5 34 68.1569 34 66.5C34 64.8431 35.3431 63.5 37 63.5H52.5V38C52.5 36.3431 53.8431 35 55.5 35Z"
          fill="#D4FF3F">
          {/* Subtle pulse — brightens on every beat */}
          <animate attributeName="opacity" values="1;0.85;1;1;0.9;1" dur="4.8s" repeatCount="indefinite"/>
        </path>

        {/* Sparkle — pops in, rotates, then fades; repeats */}
        <g>
          <path d="M88 48.25C88.3137 48.25 88.5941 48.4452 88.7031 48.7393L88.998 49.5361C89.4084 50.645 89.5484 50.9761 89.7861 51.2139C90.0239 51.4516 90.3549 51.5916 91.4639 52.002L92.2607 52.2969C92.5548 52.4059 92.75 52.6863 92.75 53C92.75 53.3137 92.5548 53.5941 92.2607 53.7031L91.4639 53.998C90.355 54.4084 90.0239 54.5484 89.7861 54.7861C89.5484 55.0239 89.4084 55.355 88.998 56.4639L88.7031 57.2607C88.5941 57.5548 88.3137 57.75 88 57.75C87.6863 57.75 87.4059 57.5548 87.2969 57.2607L87.002 56.4639C86.5916 55.355 86.4516 55.0239 86.2139 54.7861C85.9761 54.5484 85.645 54.4084 84.5361 53.998L83.7393 53.7031C83.4452 53.5941 83.25 53.3137 83.25 53C83.25 52.6863 83.4452 52.4059 83.7393 52.2969L84.5361 52.002C85.6451 51.5916 85.9761 51.4516 86.2139 51.2139C86.4516 50.9761 86.5916 50.6451 87.002 49.5361L87.2969 48.7393L87.3457 48.6338C87.4767 48.3995 87.7256 48.25 88 48.25Z"
            fill="#D4FF3F">
            <animateTransform attributeName="transform" type="rotate"
              from="0 88 53" to="360 88 53" dur="8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;1;0.6;1;0.8;1" dur="4.8s" repeatCount="indefinite"/>
          </path>
        </g>

        {/* ECG sweep dot — travels the heartbeat path */}
        <circle r="3.5" fill="#FFFFFF" opacity="0">
          <animate attributeName="opacity"
            values="0;0;1;1;0;0"
            keyTimes="0;0.20;0.25;0.55;0.60;1"
            dur="4.8s" repeatCount="indefinite"/>
          <animateMotion dur="4.8s" repeatCount="indefinite"
            keyTimes="0;0.20;0.55;1" keyPoints="0;0;1;1"
            calcMode="linear"
            path="M 37 66.5 L 60 66.5 L 70 56 L 76 80 L 82 60 L 90 70 L 97 66.5"/>
        </circle>
      </svg>

      {/* Outer lime glow that pulses in sync with the sparkle */}
      <div style={{
        position: "absolute", inset: -6, borderRadius: 40,
        pointerEvents: "none",
        animation: "vitalGlowFixed 4.8s cubic-bezier(0.22,1,0.36,1) infinite",
      }}/>
      <style>{`
        @keyframes vitalGlowFixed {
          0%, 40%, 100% { box-shadow: 0 0 0 0 rgba(212,255,63,0); }
          60%           { box-shadow: 0 0 0 20px rgba(212,255,63,0.22); }
          80%           { box-shadow: 0 0 0 8px rgba(212,255,63,0.08); }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { IdentityEditor, LogoMarksEditor, VitalMark, AnimatedVitalMark });
