// Vital — Emergency Profile (v2 — modern + animated)
// Reordered for ER glance: BLOOD + ALLERGIES dominate. Name supports.
// Stagger-in on mount. Hold-to-call CTA prevents accidental dials.

function EmergencyProfileScreen({ onBack, onCall }) {
  const [mode, setMode] = React.useState("public");
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  // Pre-baked stagger style helper
  const reveal = (i) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0px)" : "translateY(14px)",
    transition: `opacity 480ms cubic-bezier(0.22,1,0.36,1) ${i * 70}ms, transform 520ms cubic-bezier(0.22,1,0.36,1) ${i * 70}ms`,
  });

  return (
    <div style={{ padding: "0 18px 130px", display: "flex", flexDirection: "column", gap: 14 }}>

      {/* Top bar — just back + share, leaves room for iOS Dynamic Island */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, ...reveal(0) }}>
        <IconButton name="chev" onClick={onBack} style={{ transform: "rotate(180deg)" }}/>
        <IconButton name="share"/>
      </div>

      {/* Eyebrow + LIVE chip on one row */}
      <div style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "space-between", ...reveal(1) }}>
        <div style={{
          fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 12,
          color: "#6B6A63", textTransform: "uppercase", letterSpacing: "0.08em",
        }}>If found, this person needs:</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#FFF", border: "1px solid #E8E4D8",
          padding: "4px 10px", borderRadius: 999 }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999, background: "#2E8B5E",
            boxShadow: "0 0 0 0 rgba(46,139,94,0.55)",
            animation: "hosLive 1.8s cubic-bezier(0.22,1,0.36,1) infinite",
          }}/>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 10,
            letterSpacing: "0.06em", color: "#1F4A2C", whiteSpace: "nowrap" }}>LIVE</span>
        </div>
      </div>

      {/* HERO — Blood type DOMINANT */}
      <div style={{
        background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 26, padding: 18,
        display: "flex", flexDirection: "column", gap: 16, ...reveal(2),
      }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 14 }}>
          {/* Left — patient compact */}
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 500, color: "#A8A69D", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Patient
              </div>
              <div style={{
                fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 22,
                letterSpacing: "-0.01em", lineHeight: 1.15, marginTop: 4, color: "#0E0E0C",
              }}>
                Vithuran G.
              </div>
              <div style={{ fontSize: 12, color: "#6B6A63", marginTop: 4 }}>
                32 · Male · O.D.
              </div>
            </div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#A8A69D", letterSpacing: "0.04em" }}>
              HOS · VTHRN · v3.4
            </div>
          </div>

          {/* Right — MASSIVE blood badge */}
          <BigBloodBadge type="A+"/>
        </div>
      </div>

      {/* DRUG ALLERGIES — severity-driven, severe goes full-bleed dramatic */}
      <div style={{ ...reveal(3) }}>
        <SectionLabel ink="#5A1410" count="2">Drug allergies</SectionLabel>

        {/* SEVERE — loud, full-bleed */}
        <div style={{
          background: "#FBE5E1", borderRadius: 22, padding: 18,
          position: "relative", overflow: "hidden",
        }}>
          <span style={{
            position: "absolute", top: 18, right: 18,
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "#E14A3F", color: "#FFF", padding: "5px 11px",
            borderRadius: 999, fontFamily: "Bricolage Grotesque",
            fontWeight: 700, fontSize: 11, letterSpacing: "0.04em",
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: 999, background: "#FFF",
              animation: "hosHeart 0.9s cubic-bezier(0.22,1,0.36,1) infinite",
            }}/>
            SEVERE
          </span>
          <div style={{
            fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 36,
            letterSpacing: "-0.02em", color: "#5A1410", lineHeight: 1,
          }}>
            Penicillin
          </div>
          <div style={{ fontSize: 13, color: "#5A1410", opacity: 0.78, marginTop: 8, maxWidth: 280 }}>
            Anaphylaxis — needs epinephrine on contact. Avoid all β-lactams.
          </div>

          {/* Slow ambient wash */}
          <div style={{
            position: "absolute", inset: -50, pointerEvents: "none",
            background: "radial-gradient(circle at 80% 110%, rgba(225,74,63,0.18), transparent 50%)",
            animation: "hosBreathe 5s ease-in-out infinite",
          }}/>
        </div>

        {/* MODERATE — quieter row */}
        <div style={{
          background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 16, padding: "12px 14px",
          marginTop: 8, display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#D69A1B" }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, color: "#0E0E0C" }}>
              Aspirin
            </div>
            <div style={{ fontSize: 11, color: "#6B6A63" }}>GI bleed history · 2023</div>
          </div>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            background: "#F8E5A1", color: "#5A4308",
            padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
          }}>Moderate</span>
        </div>
      </div>

      {/* CONDITIONS + MEDS paired row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, ...reveal(4) }}>
        <div style={{ background: "#DCEDD7", borderRadius: 20, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <Icon name="activity" size={14} style={{ color: "#1F4A2C" }} sw={2}/>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13, color: "#1F4A2C" }}>
              Conditions
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, color: "#1F4A2C" }}>Hypertension</div>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, color: "#1F4A2C" }}>Type 2 Diabetes</div>
          </div>
          <div style={{ fontSize: 11, color: "#1F4A2C", opacity: 0.65, marginTop: 8 }}>Since 2021</div>
        </div>

        <div style={{ background: "#CDE7F1", borderRadius: 20, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <Icon name="pill" size={14} style={{ color: "#14425A" }} sw={2}/>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13, color: "#14425A" }}>
              Active meds
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { n: "Metformin",  d: "500mg×2" },
              { n: "Amlodipine", d: "5mg AM" },
            ].map(m => (
              <div key={m.n} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "#14425A" }}>
                <span style={{ fontWeight: 600 }}>{m.n}</span>
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, opacity: 0.85 }}>{m.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* EMERGENCY CONTACT — hold-to-call surface */}
      <div style={{ ...reveal(5) }}>
        <SectionLabel ink="#5A4308">Emergency contact</SectionLabel>
        <HoldToCall onConfirm={onCall} name="Priya G." relation="Sister" phone="+91 98XXX 12345"/>
      </div>

      {/* Public / Private preview toggle */}
      <div style={{ ...reveal(6), display: "flex", alignItems: "center", justifyContent: "space-between",
        marginTop: 8, padding: "0 4px" }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: "#A8A69D",
          textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Previewing as
        </div>
        <div style={{ display: "inline-flex", background: "#161512", borderRadius: 999, padding: 4, gap: 2 }}>
          {[
            { id: "public",  icon: "globe", label: "Public"  },
            { id: "private", icon: "lock",  label: "Private" },
          ].map(s => (
            <button key={s.id} onClick={() => setMode(s.id)} style={{
              display: "inline-flex", alignItems: "center", gap: 5, border: "none",
              padding: "7px 12px", borderRadius: 999, cursor: "pointer",
              background: mode === s.id ? "#F4F2EC" : "transparent",
              color: mode === s.id ? "#0E0E0C" : "#B5B3AB",
              fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
              transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
            }}>
              <Icon name={s.icon} size={12} sw={2}/>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Global keyframes */}
      <style>{`
        @keyframes hosLive {
          0%   { box-shadow: 0 0 0 0 rgba(46,139,94,0.55); }
          70%  { box-shadow: 0 0 0 8px rgba(46,139,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(46,139,94,0); }
        }
        @keyframes hosHeart {
          0%, 100% { transform: scale(1); }
          15%      { transform: scale(1.35); }
          30%      { transform: scale(1); }
          45%      { transform: scale(1.25); }
          60%      { transform: scale(1); }
        }
        @keyframes hosBreathe {
          0%, 100% { opacity: 0.6; }
          50%      { opacity: 1; }
        }
        @keyframes hosShockwave {
          0%   { transform: scale(0.95); opacity: 0.7; }
          100% { transform: scale(1.6);  opacity: 0; }
        }
        @keyframes hosGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(225,74,63,0.0), inset 0 0 0 0 rgba(225,74,63,0.0); }
          50%      { box-shadow: 0 12px 32px rgba(225,74,63,0.18), inset 0 0 36px rgba(225,74,63,0.08); }
        }
      `}</style>
    </div>
  );
}

// --------------------------------------------------------------
// Components used above

function SectionLabel({ children, ink = "#6B6A63", count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 4px", marginBottom: 8 }}>
      <div style={{
        fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
        letterSpacing: "0.08em", textTransform: "uppercase", color: ink, opacity: 0.85,
        whiteSpace: "nowrap",
      }}>{children}</div>
      {count != null && (
        <div style={{
          fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: ink, opacity: 0.55,
          whiteSpace: "nowrap",
        }}>· {count} recorded</div>
      )}
    </div>
  );
}

function BigBloodBadge({ type = "A+" }) {
  return (
    <div style={{
      width: 132, height: 132, borderRadius: 26, flexShrink: 0,
      background: "#FBE5E1", color: "#E14A3F", position: "relative",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      animation: "hosGlow 3.6s ease-in-out infinite",
    }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.18em", opacity: 0.7 }}>BLOOD</div>
      <div style={{
        fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64,
        letterSpacing: "-0.04em", lineHeight: 1, marginTop: 2,
      }}>{type}</div>
      <div style={{
        position: "absolute", bottom: 10, right: 14,
        fontFamily: "JetBrains Mono, monospace", fontSize: 9, color: "#E14A3F", opacity: 0.5,
      }}>Rh+</div>
    </div>
  );
}

function HoldToCall({ onConfirm, name, relation, phone }) {
  const [progress, setProgress] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const rafRef = React.useRef(null);
  const startRef = React.useRef(null);

  const DURATION = 1100;

  const start = () => {
    if (done) return;
    startRef.current = performance.now();
    const tick = (t) => {
      const elapsed = t - startRef.current;
      const p = Math.min(1, elapsed / DURATION);
      setProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDone(true);
        onConfirm && onConfirm();
        setTimeout(() => { setDone(false); setProgress(0); }, 1400);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };
  const cancel = () => {
    cancelAnimationFrame(rafRef.current);
    if (!done) setProgress(0);
  };

  const R = 30;
  const C = 2 * Math.PI * R;

  return (
    <div style={{
      background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 22,
      padding: 14, marginTop: 8, display: "flex", alignItems: "center", gap: 12,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 14, background: "#F8E5A1", color: "#5A4308",
        display: "grid", placeItems: "center",
        fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 15,
      }}>PG</div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, color: "#0E0E0C" }}>
          {name}
          <span style={{ fontWeight: 400, color: "#6B6A63" }}> · {relation}</span>
        </div>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63", marginTop: 2 }}>{phone}</div>
        <div style={{ fontSize: 10, color: "#A8A69D", marginTop: 4, letterSpacing: "0.02em" }}>
          {done ? "Calling…" : "Hold the button to call"}
        </div>
      </div>

      {/* Hold button */}
      <button
        onMouseDown={start} onMouseUp={cancel} onMouseLeave={cancel}
        onTouchStart={(e) => { e.preventDefault(); start(); }} onTouchEnd={cancel}
        style={{
          width: 72, height: 72, borderRadius: 999, border: "none",
          background: done ? "#2E8B5E" : "#E14A3F", color: "#FFF",
          display: "grid", placeItems: "center", cursor: "pointer",
          boxShadow: "0 12px 28px rgba(225,74,63,0.30)",
          position: "relative", flexShrink: 0,
          transition: "background 0.3s ease, transform 0.15s ease",
          transform: progress > 0 && !done ? "scale(0.96)" : "scale(1)",
        }}
      >
        {/* Progress ring */}
        <svg width="72" height="72" viewBox="0 0 72 72" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <circle cx="36" cy="36" r={R} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="3"/>
          <circle cx="36" cy="36" r={R} fill="none" stroke="#FFF" strokeWidth="3"
            strokeLinecap="round" strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            style={{ transform: "rotate(-90deg)", transformOrigin: "36px 36px", transition: progress === 0 ? "stroke-dashoffset 0.3s ease" : "none" }}/>
        </svg>
        {/* Shockwave rings when idle */}
        {progress === 0 && !done && (
          <>
            <span style={{
              position: "absolute", inset: 0, borderRadius: 999, pointerEvents: "none",
              border: "1.5px solid rgba(225,74,63,0.35)",
              animation: "hosShockwave 2.4s cubic-bezier(0.22,1,0.36,1) infinite",
            }}/>
            <span style={{
              position: "absolute", inset: 0, borderRadius: 999, pointerEvents: "none",
              border: "1.5px solid rgba(225,74,63,0.20)",
              animation: "hosShockwave 2.4s cubic-bezier(0.22,1,0.36,1) 0.8s infinite",
            }}/>
          </>
        )}
        <Icon name={done ? "shield" : "phone"} size={26} sw={2.2}/>
      </button>
    </div>
  );
}

Object.assign(window, { EmergencyProfileScreen, BigBloodBadge, HoldToCall, SectionLabel });
