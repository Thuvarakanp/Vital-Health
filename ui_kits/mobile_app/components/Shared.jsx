// Vital shared bits — icons, logo, blood badge, chips, cards
// All icons inherit currentColor.

const HOSIcon = ({ d, size = 20, sw = 1.75, fill = "none", style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d={d} />
  </svg>
);

// Lucide-style icon paths (hand-traced subset — Lucide is the source of truth)
const HOSIcons = {
  help:        <g><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></g>,
  bell:        <g><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></g>,
  scan:        <g><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></g>,
  edit:        <g><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></g>,
  share:       <g><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></g>,
  sparkles:    <g><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></g>,
  layers:      <g><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></g>,
  user:        <g><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>,
  plus:        <g><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></g>,
  alert:       <g><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></g>,
  activity:    <g><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></g>,
  phone:       <g><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></g>,
  globe:       <g><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></g>,
  lock:        <g><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></g>,
  hospital:    <g><path d="M12 6v4M8 8h8M9 17v-5h6v5M5 21V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13"/><path d="M3 21h18"/></g>,
  flask:       <g><path d="M9 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L15 8V2"/><path d="M8 2h8"/><path d="M7 15h10"/></g>,
  shield:      <g><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></g>,
  search:      <g><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></g>,
  arrow:       <g><path d="M7 17 17 7"/><path d="M7 7h10v10"/></g>,
  chev:        <g><path d="m9 18 6-6-6-6"/></g>,
  chevDown:    <g><path d="m6 9 6 6 6-6"/></g>,
  crown:       <g><path d="m2 7 5 5 5-8 5 8 5-5-2 12H4z"/></g>,
  nfc:         <g><path d="M2 12s3-5.5 10-5.5S22 12 22 12"/><path d="M5 12s2.5-3 7-3 7 3 7 3"/><path d="M8 12s1.5-1 4-1 4 1 4 1"/></g>,
  qr:          <g><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h2v2h-2zM18 14h3M14 18v3M18 18h3v3"/></g>,
  pill:        <g><rect x="2" y="9" width="20" height="6" rx="3"/><line x1="12" y1="9" x2="12" y2="15"/></g>,
  syringe:     <g><path d="m18 2 4 4-2 2-1-1-5 5 1 1-2 2-1-1L4 22H2v-2l10-10-1-1 2-2 1 1 5-5-1-1Z"/></g>,
  close:       <g><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></g>,
  settings:    <g><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></g>,
};

const Icon = ({ name, size = 20, sw = 1.75, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {HOSIcons[name]}
  </svg>
);

// (Legacy HOSLogo retired — use <VitalMark/> as the canonical brand mark.)

// Reusable: round icon button (top-bar style)
const IconButton = ({ name, onClick, badge, style }) => (
  <button onClick={onClick} style={{
    width: 40, height: 40, borderRadius: 999, background: "#FFF", border: "1px solid #E8E4D8",
    display: "grid", placeItems: "center", color: "#0E0E0C", position: "relative", cursor: "pointer",
    ...style,
  }}>
    <Icon name={name} size={18}/>
    {badge != null && (
      <span style={{
        position: "absolute", top: -4, right: -4, minWidth: 18, height: 18, padding: "0 5px",
        borderRadius: 999, background: "#E14A3F", color: "#FFF",
        fontFamily: "Bricolage Grotesque, sans-serif", fontSize: 11, fontWeight: 600,
        display: "grid", placeItems: "center",
      }}>{badge}</span>
    )}
  </button>
);

// Blood-type badge
const BloodBadge = ({ type = "A+", tone = "emergency", size = 64 }) => {
  const tones = {
    emergency: { bg: "#FBE5E1", fg: "#E14A3F" },
    healthy:   { bg: "#DCEDD7", fg: "#1F4A2C" },
    sky:       { bg: "#CDE7F1", fg: "#14425A" },
  };
  const t = tones[tone] || tones.emergency;
  return (
    <div style={{
      width: size, height: size, borderRadius: 18, background: t.bg, color: t.fg,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "Bricolage Grotesque, sans-serif", fontWeight: 800, letterSpacing: "-0.02em",
      fontSize: size * 0.42, lineHeight: 1,
    }}>
      <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.1em", opacity: 0.7, marginBottom: 2 }}>BLOOD</span>
      {type}
    </div>
  );
};

// Severity chip
const SeverityChip = ({ level = "Mild" }) => {
  const styles = {
    Mild:     { bg: "#DCEDD7", fg: "#1F4A2C", dot: "#2E8B5E" },
    Moderate: { bg: "#F8E5A1", fg: "#5A4308", dot: "#D69A1B" },
    Severe:   { bg: "#FBE5E1", fg: "#5A1410", dot: "#E14A3F" },
  };
  const s = styles[level] || styles.Mild;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 9px", borderRadius: 999, background: s.bg, color: s.fg,
      fontSize: 12, fontWeight: 500,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot }}/>
      {level}
    </span>
  );
};

const VitalMark = ({ bg = "#16161A", fg = "#D4FF3F", size = 132, radius = 36, sparkle = true }) => (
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

// Canonical brand lockup: mark + "Vital" wordmark + "HEALTHOS · SURFACE" sub-label.
// `surface` varies per kit ("Mobile", "Dashboard", "Admin", "Studio", "Emergency").
const BrandLockup = ({
  surface = "",
  size = 32,
  bg,
  fg,
  align = "horizontal",   // "horizontal" | "stacked"
  invert = false,         // light wordmark/sub on dark surfaces
}) => {
  const wordmarkColor = invert ? "#F4F2EC" : "#0E0E0C";
  const subColor      = invert ? "#B5B3AB" : "#6B6A63";
  const sub = surface ? `HEALTHOS · ${surface.toUpperCase()}` : "HEALTHOS";
  return (
    <div style={{
      display: "flex",
      flexDirection: align === "stacked" ? "column" : "row",
      alignItems: align === "stacked" ? "flex-start" : "center",
      gap: align === "stacked" ? 8 : 10,
    }}>
      <VitalMark size={size} bg={bg} fg={fg} radius={Math.round(size * 0.27)}/>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
        <span style={{
          fontFamily: "Bricolage Grotesque", fontWeight: 700,
          fontSize: Math.round(size * 0.5), letterSpacing: "-0.01em",
          color: wordmarkColor,
        }}>Vital</span>
        <span style={{
          fontFamily: "Bricolage Grotesque", fontWeight: 600,
          fontSize: Math.max(9, Math.round(size * 0.28)),
          letterSpacing: "0.08em", textTransform: "uppercase",
          color: subColor, marginTop: 3,
        }}>{sub}</span>
      </div>
    </div>
  );
};

Object.assign(window, { Icon, IconButton, BloodBadge, SeverityChip, VitalMark, BrandLockup });
