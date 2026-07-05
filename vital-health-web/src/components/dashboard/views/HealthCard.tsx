"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { PatientAvatar } from "@/components/primitives/PatientAvatar";
import { SharePopup } from "@/components/share/SharePopup";
import { ViewShell } from "../PageHeader";
import { useToast } from "../feedback";
import {
  useMedicalHistory,
  setAllergiesPublic,
  setPmhPublic,
  setDrugsPublic,
  setLabsPublic,
  setContactPublic,
} from "@/lib/medical-history-store";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import { shareUrl, shareUrlShort } from "@/lib/share-url";

// =====================================================================
// Deterministic mock QR — same on server and client
// =====================================================================
const QR_N = 25;
const QR_CELLS: number[] = (() => {
  let s = 0x42c0ffee;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
  const arr: number[] = [];
  for (let y = 0; y < QR_N; y++) {
    for (let x = 0; x < QR_N; x++) {
      const inFinder =
        (x < 7 && y < 7) ||
        (x >= QR_N - 7 && y < 7) ||
        (x < 7 && y >= QR_N - 7);
      if (inFinder) {
        const lx = x >= QR_N - 7 ? x - (QR_N - 7) : x;
        const ly = y >= QR_N - 7 ? y - (QR_N - 7) : y;
        const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const inner = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        arr.push(border || inner ? 1 : 0);
      } else {
        arr.push(rnd() > 0.5 ? 1 : 0);
      }
    }
  }
  return arr;
})();

function BigQR({ size = 200 }: { size?: number }) {
  return (
    <div
      style={{
        width: size + 16,
        height: size + 16,
        background: "var(--surface)",
        padding: "var(--space-1)",
        borderRadius: "var(--r-lg)",
        border: "none",
        display: "grid",
        gridTemplateColumns: `repeat(${QR_N}, 1fr)`,
        gridTemplateRows: `repeat(${QR_N}, 1fr)`,
      }}
      aria-hidden="true"
    >
      {QR_CELLS.map((v, i) => (
        <div key={i} style={{ background: v ? "var(--ink-1)" : "transparent" }} />
      ))}
    </div>
  );
}


// =====================================================================
// Privacy matrix — derived live from the medical-history store so any
// add/edit/toggle elsewhere in the app updates this view instantly.
// =====================================================================
type SectionId = "blood" | "allergies" | "conditions" | "meds" | "labs" | "contact";

interface PrivacyRow {
  id: SectionId;
  label: string;
  state: "public" | "private";
  count: { public: number; total: number } | null;  // null = single-item or always-on
  description: string;
  readonly?: boolean;
}

interface ScanRow {
  who: string;
  where: string;
  when: string;
  icon: IconName;
}

const SCAN_HISTORY: ScanRow[] = [
  { who: "Apollo ER",          where: "Chennai",   when: "12 Oct, 10:34", icon: "hospital" },
  { who: "Dr. K. Iyer",        where: "Apollo GP", when: "8 Oct, 16:02",  icon: "user" },
  { who: "Anonymous scan",     where: "QR",        when: "4 Oct, 11:18",  icon: "qr" },
  { who: "Apollo Diagnostics", where: "Lab desk",  when: "2 Oct, 09:45",  icon: "flask" },
  { who: "Anonymous scan",     where: "NFC tap",   when: "28 Sep, 21:08", icon: "nfc" },
];

// =====================================================================
// Shared styles — warm-paper aesthetic, brand-compliant
// (No drop shadows, no gradients, 8px grid, 1.75px icon stroke)
// =====================================================================
const card: CSSProperties = {
  position: "relative",
  background: "var(--surface)",
  border: "none",
  borderRadius: 24,
  padding: 24,
  overflow: "hidden",
};

const pillBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--space-0_5)",
  padding: "var(--space-1) var(--space-2)",
  borderRadius: "var(--r-pill)",
  border: "none",
  background: "var(--surface)",
  color: "var(--ink-1)",
  fontFamily: "var(--font-display)",
  fontWeight: 500,
  fontSize: "var(--t-label)",
  lineHeight: "var(--t-label-lh)",
  cursor: "pointer",
  transition: "background var(--dur) var(--ease-out)",
};

const cardTitle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-display)",
  fontSize: 24,
  lineHeight: 1.15,
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: "var(--ink-1)",
};

// Match the Health profile section header trio.
const sectionHeader: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: 16,
  marginBottom: 20,
};
const sectionTitleStyle: CSSProperties = cardTitle;
const sectionSummaryStyle: CSSProperties = {
  margin: "8px 0 0",
  fontSize: 14,
  color: "var(--ink-2)",
  lineHeight: 1.5,
};

// =====================================================================
// View
// =====================================================================
export function HealthCardView() {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const [shareOpen, setShareOpen] = useState(false);

  // Derive each row's public/private state + count from the live record.
  const allergyTotal = record.allergies.length;
  const allergyPublic = record.allergies.filter(a => a.public).length;
  const conditionTotal = record.pmh.length;
  const conditionPublic = record.pmh.filter(c => c.public).length;
  const drugTotal = record.drugs.length;
  const drugPublic = record.drugs.filter(d => d.public).length;
  const labTotal = record.labs.length;
  const labPublic = record.labs.filter(l => l.public).length;

  const privacy: PrivacyRow[] = [
    {
      id: "blood",
      label: "Blood type",
      state: "public",
      count: null,
      description: "Always shown — required in an emergency.",
      readonly: true,
    },
    {
      id: "allergies",
      label: "Drug allergies",
      state: allergyPublic > 0 ? "public" : "private",
      count: { public: allergyPublic, total: allergyTotal },
      description: "Severity, reaction, what to avoid.",
    },
    {
      id: "conditions",
      label: "Conditions",
      state: conditionPublic > 0 ? "public" : "private",
      count: { public: conditionPublic, total: conditionTotal },
      description: "Active chronic conditions (Diabetes, Hypertension, etc.).",
    },
    {
      id: "meds",
      label: "Medications",
      state: drugPublic > 0 ? "public" : "private",
      count: { public: drugPublic, total: drugTotal },
      description: "Names + dosages, including Ayurvedic.",
    },
    {
      id: "labs",
      label: "Lab reports",
      state: labPublic > 0 ? "public" : "private",
      count: { public: labPublic, total: labTotal },
      description: "Most sensitive — defaults to private.",
    },
    {
      id: "contact",
      label: "Emergency contact",
      state: record.emergencyContact.public ? "public" : "private",
      count: null,
      description: "Name + phone of who to call.",
    },
  ];

  const publicCount = privacy.filter(p => p.state === "public").length;

  // Section toggle handler — flips every item in the category at once.
  const toggleRow = (row: PrivacyRow) => {
    if (row.readonly) return;
    const goPublic = row.state !== "public";
    switch (row.id) {
      case "allergies": setAllergiesPublic(goPublic); break;
      case "conditions": setPmhPublic(goPublic); break;
      case "meds": setDrugsPublic(goPublic); break;
      case "labs": setLabsPublic(goPublic); break;
      case "contact": setContactPublic(goPublic); break;
      default: return;
    }
    toast({
      title: `${row.label} ${goPublic ? "shared" : "hidden"}`,
      description: goPublic
        ? "Now visible on your public emergency card."
        : "Hidden from scanners — still in your Health profile.",
      tone: goPublic ? "info" : "success",
      icon: goPublic ? "globe" : "lock",
    });
  };

  const copyLink = () => {
    const url = shareUrl(record.identity.slug);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    toast({
      title: "Link copied to clipboard",
      description: shareUrlShort(record.identity.slug),
      tone: "success",
      icon: "share",
    });
  };

  const downloadPdf = () =>
    toast({
      title: "PDF exported",
      description: "vthrn-card.pdf · saved to Downloads",
      tone: "success",
      icon: "upload",
    });

  const viewAllScans = () =>
    toast({
      title: "Full scan history",
      description: "Includes anonymous scans, location estimate, and dwell time.",
      tone: "info",
      icon: "qr",
    });

  useRegisterPageHeader({
    eyebrow: "Share",
    title: "Share & privacy",
    description: "What scanners see when they tap your card.",
  });
  return (
    <ViewShell>

      {/* ====================== HERO CARD ====================== */}
      <section style={card}>
        {/* Hero row — avatar, name, live pill, actions. No marginBottom
            since nothing follows it inside the card. */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <PatientAvatar name={record.identity.name} size={96} variant="warm" photo={record.identity.photo} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 26,
                  letterSpacing: "-0.02em",
                  color: "var(--ink-1)",
                  lineHeight: 1.15,
                }}
              >
                {record.identity.name}
              </h2>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "var(--healthy-bg)",
                  color: "var(--healthy-ink)",
                  padding: "4px 11px",
                  borderRadius: 999,
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 10.5,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: "var(--healthy)",
                    boxShadow: "0 0 0 3px rgba(46,139,94,0.18)",
                  }}
                />
                Live
              </span>
            </div>
            {/* Compact URL + Copy under the name */}
            <div
              style={{
                marginTop: 8,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "4px 4px 4px 10px",
                borderRadius: 999,
                background: "var(--canvas-sunk)",
                maxWidth: "100%",
              }}
            >
              <Icon name="globe" size={12} sw={2} style={{ color: "var(--ink-2)", flexShrink: 0 }} />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 12.5,
                  color: "var(--ink-1)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  minWidth: 0,
                }}
              >
                {shareUrlShort(record.identity.slug)}
              </span>
              <button
                onClick={copyLink}
                aria-label="Copy public link"
                style={{
                  background: "var(--ink-1)",
                  color: "var(--ink-inverse)",
                  border: "none",
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 11.5,
                  cursor: "pointer",
                  flexShrink: 0,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <Icon name="share" size={10} sw={2} /> Copy
              </button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button
              onClick={downloadPdf}
              aria-label="Download as PDF"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 16px",
                borderRadius: 999,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--ink-1)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              <Icon name="upload" size={12} sw={2.2} /> Download PDF
            </button>
            <button
              onClick={() => setShareOpen(true)}
              aria-label="Share card"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 16px",
                borderRadius: 999,
                border: "none",
                background: "var(--ink-1)",
                color: "var(--ink-inverse)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              <Icon name="share" size={12} sw={2.2} /> Share card
            </button>
          </div>
        </header>

      </section>

      {/* ====================== HEALTH NFC PROMO ====================== */}
      <NfcPromoCard
        name={record.identity.name}
        url={shareUrlShort(record.identity.slug)}
        onOrder={() =>
          toast({
            title: "Health NFC card",
            description: "Rs. 1,499 · ships in 3–5 days · lifetime re-encode included.",
            tone: "info",
            icon: "nfc",
          })
        }
      />

      {/* ====================== WHAT SCANNERS SEE ====================== */}
      <section style={card}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitleStyle}>What scanners see</h2>
            <p style={sectionSummaryStyle}>
              {publicCount} of {privacy.length} sections public · per-item control lives on Health profile
            </p>
          </div>
        </header>
        <div className="health-section-rows">
          {privacy.map((row) => (
            <SectionToggle key={row.id} row={row} onToggle={toggleRow} />
          ))}
        </div>
      </section>

      {/* ====================== SCAN HISTORY ====================== */}
      <section style={card}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitleStyle}>Scan history</h2>
            <p style={sectionSummaryStyle}>
              Last {SCAN_HISTORY.length} scans of your public card
            </p>
          </div>
          <button
            onClick={viewAllScans}
            style={{
              background: "var(--canvas-sunk)",
              color: "var(--ink-1)",
              border: "none",
              padding: "8px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            View all <Icon name="arrow" size={12} sw={2.2} />
          </button>
        </header>
        <div className="health-section-rows">
          {SCAN_HISTORY.map((s, i) => (
            <ScanRowItem key={`${s.who}-${i}`} s={s} />
          ))}
        </div>
      </section>
      <SharePopup open={shareOpen} onClose={() => setShareOpen(false)} />
    </ViewShell>
  );
}

// =====================================================================
// Sub-components
// =====================================================================

function SectionToggle({
  row,
  onToggle,
}: {
  row: PrivacyRow;
  onToggle: (row: PrivacyRow) => void;
}) {
  const isPublic = row.state === "public";
  const isMixed =
    row.count != null && row.count.public > 0 && row.count.public < row.count.total;
  const isEmpty = row.count != null && row.count.total === 0;
  return (
    <article
      className="health-item-card"
      style={{ alignItems: "center" }}
    >
      <div
        className="health-item-icon"
        style={{
          background: isPublic ? "var(--healthy-bg)" : "var(--canvas-sunk)",
          color: isPublic ? "var(--healthy-ink)" : "var(--ink-2)",
        }}
      >
        <Icon name={isPublic ? "globe" : "lock"} size={14} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
              lineHeight: 1.3,
            }}
          >
            {row.label}
          </span>
          {row.count != null && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: isMixed ? "var(--warning)" : "var(--ink-3)",
              }}
            >
              {row.count.public}/{row.count.total}
              {isMixed && " · mixed"}
            </span>
          )}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
          {row.description}
        </div>
      </div>
      <PrivacyToggleChip
        isPublic={isPublic}
        disabled={row.readonly || isEmpty}
        label={row.label}
        onClick={() => onToggle(row)}
      />
    </article>
  );
}

function PrivacyToggleChip({
  isPublic, disabled, label, onClick,
}: {
  isPublic: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPublic}
      aria-label={`${label}: ${isPublic ? "public, click to make private" : "private, click to make public"}`}
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 10px",
        borderRadius: 999,
        border: "none",
        background: isPublic ? "var(--healthy-bg)" : "var(--canvas-sunk)",
        color: isPublic ? "var(--healthy-ink)" : "var(--ink-2)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 11.5,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        flexShrink: 0,
        transition: "background var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={isPublic ? "globe" : "lock"} size={10} />
      {isPublic ? "Public" : "Private"}
    </button>
  );
}

function ScanRowItem({ s }: { s: ScanRow }) {
  return (
    <article
      className="health-item-card"
      style={{ alignItems: "center" }}
    >
      <div
        className="health-item-icon"
        style={{ background: "var(--peach)", color: "var(--peach-ink)" }}
      >
        <Icon name={s.icon} size={14} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 15.5,
            color: "var(--ink-1)",
            lineHeight: 1.3,
          }}
        >
          {s.who}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
          {s.where}
        </div>
      </div>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--ink-3)",
        }}
      >
        {s.when}
      </span>
    </article>
  );
}

/* =============================================================
   NfcPromoCard — premium lime-on-ink promo with a real-looking
   NFC card mockup featuring the patient's actual name + stamp.
   ============================================================= */
function NfcPromoCard({
  name, url, onOrder,
}: {
  name: string;
  url: string;
  onOrder: () => void;
}) {
  return (
    <section
      style={{
        position: "relative",
        borderRadius: 24,
        padding: 24,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 18% 20%, #E8FF6A 0%, transparent 55%), linear-gradient(135deg, var(--brand-lime) 0%, var(--brand-lime-deep) 100%)",
        color: "var(--brand-ink)",
        boxShadow: "0 14px 38px rgba(184, 224, 40, 0.28)",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 28,
        alignItems: "center",
        minHeight: 280,
      }}
    >
      {/* Soft white orb for premium card sheen */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -100,
          right: -80,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Left column — eyebrow, headline, price, CTA ── */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            alignSelf: "flex-start",
            background: "var(--brand-ink)",
            color: "var(--brand-lime)",
            padding: "5px 11px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10.5,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <Icon name="crown" size={11} sw={2} /> Vital pro
        </div>

        <div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              color: "var(--brand-ink)",
            }}
          >
            Health NFC card
          </h2>
          <p
            style={{
              margin: "8px 0 0",
              fontSize: 14.5,
              color: "var(--brand-ink)",
              opacity: 0.78,
              lineHeight: 1.5,
              maxWidth: 380,
            }}
          >
            One tap with any phone opens your emergency card.
            Always in your wallet — even when your phone isn&rsquo;t.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: "-0.02em",
                lineHeight: 1,
                color: "var(--brand-ink)",
              }}
            >
              Rs. 1,499
            </span>
            <span
              style={{
                fontSize: 11.5,
                opacity: 0.7,
                fontWeight: 500,
                color: "var(--brand-ink)",
              }}
            >
              one-time · ships in 3–5d
            </span>
          </div>
          <button
            onClick={onOrder}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "11px 18px",
              borderRadius: 999,
              border: "none",
              background: "var(--brand-ink)",
              color: "var(--brand-lime)",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              boxShadow: "0 6px 16px rgba(22, 22, 26, 0.25)",
            }}
          >
            <Icon name="nfc" size={13} sw={2} /> Order yours
          </button>
        </div>
      </div>

      {/* ── Right column — real NFC card mockup with name + URL + QR ── */}
      <NfcCardMockup name={name} url={url} />
    </section>
  );
}

/* Realistic NFC card mockup — credit-card proportions, brand-ink body,
   slight tilt for a "floating" feel. Layout: Vital lockup top-left,
   contactless waves top-right corner, embossed name + public URL bottom-left,
   modern QR code anchored to the right side. */
function NfcCardMockup({ name, url }: { name: string; url: string }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: 320,
        height: 200,
        borderRadius: 16,
        background:
          "linear-gradient(135deg, #1F1F25 0%, var(--brand-ink) 60%, #0F0F14 100%)",
        color: "var(--brand-paper)",
        padding: 16,
        boxShadow:
          "0 16px 40px rgba(22, 22, 26, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.06)",
        transform: "rotate(-4deg)",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      {/* Soft lime sheen in the top-right */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -40,
          right: -30,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212, 255, 63, 0.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* NFC contactless symbol — pinned to the top-right corner */}
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          color: "var(--brand-paper)",
          opacity: 0.85,
        }}
      >
        <ContactlessWaves />
      </div>

      {/* Modern QR code — pinned to the right side, vertically centered */}
      <div
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
          width: 72,
          height: 72,
          background: "var(--brand-paper)",
          borderRadius: 8,
          padding: 6,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "grid",
            gridTemplateColumns: `repeat(${QR_N}, 1fr)`,
            gridTemplateRows: `repeat(${QR_N}, 1fr)`,
          }}
        >
          {QR_CELLS.map((v, i) => (
            <div
              key={i}
              style={{ background: v ? "var(--brand-ink)" : "transparent" }}
            />
          ))}
        </div>
      </div>

      {/* Left column — brand lockup + name + URL */}
      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingRight: 96 /* clear the QR */,
        }}
      >
        {/* Brand lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "var(--brand-lime)",
              color: "var(--brand-ink)",
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: "-0.02em",
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 15,
                color: "var(--brand-paper)",
                letterSpacing: "-0.01em",
              }}
            >
              Vital
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 9,
                color: "var(--brand-lime)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginTop: 3,
              }}
            >
              HealthOS
            </span>
          </div>
        </div>

        {/* Embossed name + URL */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              color: "var(--brand-paper)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.1,
            }}
          >
            {name}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
              fontSize: 11,
              color: "var(--brand-lime)",
              opacity: 0.85,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {url}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactlessWaves() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--brand-paper)"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      style={{ transform: "rotate(90deg)" }}
    >
      <path d="M5 8a10 10 0 0 1 0 8" />
      <path d="M9 10a6 6 0 0 1 0 4" />
      <path d="M13 12a2 2 0 0 1 0 0" />
    </svg>
  );
}
