"use client";

import { useEffect, useRef } from "react";
import { useMedicalHistory } from "@/lib/medical-history-store";
import { shareUrl } from "@/lib/share-url";

/* =============================================================
   PhonePreview — phone-frame iframe of /c/[slug], so the
   patient sees exactly what scanners see. Any privacy toggle
   anywhere in the dashboard reflects here instantly (the iframe
   reloads naturally on the next render of the parent).
   ============================================================= */

export function PhonePreview() {
  const record = useMedicalHistory();
  const src = `${shareUrl(record.identity.slug)}?preview=1`;
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Soft-refresh the iframe whenever the store record changes so privacy
  // toggles made elsewhere reflect inside the preview. We compare a small
  // hash of "what matters for rendering" so we don't reload on every keypress.
  // Fingerprint covers every field that might affect what the public page
  // renders — name, blood, all category lists (count + per-item public state),
  // identity field privacy, social/immunization/contact privacy.
  const social = record.social ?? {};
  const imm = record.immunization ?? {};
  const fingerprint =
    `${record.identity.name}|${record.identity.blood}|` +
    `${record.allergies.length}|${record.pmh.length}|${record.psh.length}|` +
    `${record.fh.length}|${record.drugs.length}|${record.labs.length}|` +
    `${record.allergies.map(a => +a.public).join("")}|` +
    `${record.pmh.map(p => +p.public).join("")}|` +
    `${record.psh.map(p => +p.public).join("")}|` +
    `${record.fh.map(f => +f.public).join("")}|` +
    `${record.drugs.map(d => +d.public).join("")}|` +
    `${record.labs.map(l => +l.public).join("")}|` +
    `${Object.values(record.identityPrivacy ?? {}).map(b => +b).join("")}|` +
    `${+(record.emergencyContact?.public ?? 0)}|` +
    `${+(social.smoking?.public ?? 0)}${+(social.alcohol?.public ?? 0)}${+(social.occupation?.public ?? 0)}${+(social.diet?.public ?? 0)}|` +
    `${+(imm.epiComplete?.public ?? 0)}${+(imm.bcg?.public ?? 0)}${+(imm.tetanusLast?.public ?? 0)}${+(imm.covid?.public ?? 0)}`;

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    // Replace the URL in place — same as a soft reload, doesn't trigger
    // the browser's loading indicator. The query timestamp invalidates
    // any cached state inside the iframe.
    try {
      win.location.replace(`${src}#t=${Date.now()}`);
    } catch {
      // Fallback (cross-origin / sandbox edge cases): just refresh src
      if (iframeRef.current) iframeRef.current.src = `${src}#t=${Date.now()}`;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fingerprint]);

  return (
    <div
      style={{
        // Phone outer chassis — dark with subtle rim highlight
        position: "relative",
        width: 296,
        height: 600,
        background: "var(--ink-1)",
        borderRadius: 40,
        padding: 10,
        boxShadow:
          "0 24px 48px rgba(14,14,12,0.18), inset 0 0 0 1px rgba(255,255,255,0.05)",
        margin: "0 auto",
      }}
    >
      {/* Dynamic Island — iPhone 15 Pro style. Wider pill with the camera
          sensor cluster on the right. Sits floating at the very top of
          the inner screen with the status bar split around it. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: 108,
          height: 30,
          background: "#0A0A0A",
          borderRadius: 999,
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingRight: 8,
          boxShadow: "inset 0 0 0 0.5px rgba(40, 40, 50, 0.9)",
        }}
      >
        {/* Front-facing camera lens (subtle ring + dark pupil) */}
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 30%, rgba(60, 70, 95, 0.6) 0%, #050505 60%)",
            boxShadow: "inset 0 0 0 0.5px rgba(60, 70, 90, 0.8)",
          }}
        />
      </div>

      {/* Status bar — split around the Dynamic Island.
          BLACK text/glyphs on the light safe area below. SF-style font. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 24,
          left: 26,
          right: 26,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "var(--ink-1)",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: "-0.01em",
          lineHeight: 1,
          zIndex: 4,
          pointerEvents: "none",
        }}
      >
        <span style={{ paddingLeft: 4 }}>9:41</span>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center", paddingRight: 2 }}>
          <SignalBars />
          <Wifi />
          <Battery />
        </span>
      </div>

      {/* Inner screen — light "safe area" at the top so the BLACK status bar
          text and Dynamic Island read crisply, then iframe below. */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 32,
          overflow: "hidden",
          background: "var(--surface)",
        }}
      >
        <iframe
          ref={iframeRef}
          src={src}
          title="Health card preview"
          style={{
            position: "absolute",
            top: 54,
            left: 0,
            right: 0,
            bottom: 16,
            width: "100%",
            height: "calc(100% - 70px)",
            border: "none",
            background: "var(--surface)",
          }}
          // sandbox skipped on purpose: same-origin so the inner page can
          // still read its own store + localStorage.
        />
        {/* Home indicator — dark on the light safe area at the bottom */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 6,
            left: "50%",
            transform: "translateX(-50%)",
            width: 108,
            height: 4,
            borderRadius: 999,
            background: "var(--ink-1)",
            opacity: 0.85,
            zIndex: 2,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- iPhone status bar glyphs (SVG, hand-traced to iOS spec) ---------- */

/** Signal — 4 bars ascending in height, all filled (full signal). */
function SignalBars() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" fill="none" aria-hidden="true">
      <rect x="0"  y="7" width="3" height="4"  rx="0.75" fill="currentColor" />
      <rect x="4.5" y="5" width="3" height="6"  rx="0.75" fill="currentColor" />
      <rect x="9"   y="3" width="3" height="8"  rx="0.75" fill="currentColor" />
      <rect x="13.5" y="0" width="3" height="11" rx="0.75" fill="currentColor" />
    </svg>
  );
}

/** Wi-Fi — 3 stacked arcs + dot, the classic iOS fan. */
function Wifi() {
  return (
    <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true">
      <path
        d="M0.6 3.6A10.3 10.3 0 0 1 7.5 1c2.7 0 5.1 1 6.9 2.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M2.7 6.1A7 7 0 0 1 7.5 4.2c1.8 0 3.5.7 4.8 1.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.9 8.5a3.6 3.6 0 0 1 5.2 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="10.4" r="0.85" fill="currentColor" />
    </svg>
  );
}

/** Battery — rounded rect outline + inner fill + nub on the right. */
function Battery() {
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true">
      {/* outline */}
      <rect
        x="0.5"
        y="0.5"
        width="22"
        height="12"
        rx="3.5"
        ry="3.5"
        stroke="currentColor"
        strokeOpacity="0.5"
        fill="none"
      />
      {/* nub */}
      <rect x="24" y="4" width="2" height="5" rx="1" fill="currentColor" fillOpacity="0.5" />
      {/* fill — ~85% */}
      <rect x="2" y="2" width="19" height="9" rx="2" ry="2" fill="currentColor" />
    </svg>
  );
}
