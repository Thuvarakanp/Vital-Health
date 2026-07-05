"use client";

/* =============================================================
   RecordDetailModal — read-only detail view for any medical record.

   Layout: hero strip (icon badge + title + source pill) → body
   content cards → attachment preview → action bar.

   Action bar:
   - Edit  → opens the matching Edit modal (where Delete now lives).
   That's it. Delete is no longer part of the View modal.
   ============================================================= */

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { useToast } from "@/components/dashboard/feedback";
import type { RecordAttachment, RecordSource } from "@/lib/medical-history";

export interface RecordDetailModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Optional bold inline meta beside title (e.g. dose, year). */
  titleMeta?: string;
  /** Optional small subtitle under the title (e.g. category). */
  subtitle?: string;
  /** Optional left-side icon badge (uses the same palette pattern as item rows). */
  icon?: IconName;
  iconBg?: string;
  iconColor?: string;
  /** Body content — usually a list of structured key/value fields. */
  children: ReactNode;
  source?: RecordSource;
  sourceName?: string;
  recordedAt?: string;
  attachment?: RecordAttachment;
  onEdit?: () => void;
}

export function RecordDetailModal({
  open, onClose, title, titleMeta, subtitle,
  icon, iconBg = "var(--canvas-sunk)", iconColor = "var(--ink-1)",
  children, source = "patient", sourceName, recordedAt, attachment,
  onEdit,
}: RecordDetailModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock page scroll while the detail modal is open — keeps the
  // dashboard from drifting behind a tall record's scroll gesture.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadRight = body.style.paddingRight;
    const sbWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (sbWidth > 0) body.style.paddingRight = `${sbWidth}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadRight;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(14, 14, 12, 0.5)",
            display: "grid",
            placeItems: "center",
            /* 80px breathing room at top + bottom of the viewport. */
            padding: "80px 16px",
            zIndex: 60,
          }}
        >
          <motion.div
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "var(--surface)",
              borderRadius: 24,
              width: "100%",
              maxWidth: 560,
              /* Fill the gap left by 80px above + below the viewport. */
              maxHeight: "calc(100vh - 160px)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(14, 14, 12, 0.22)",
            }}
          >
            {/* ── HERO — pinned at top, never scrolls ──────────────── */}
            <div
              style={{
                position: "relative",
                padding: "20px 24px 18px",
                borderBottom: "1px solid var(--divider)",
                flexShrink: 0,
              }}
            >
              {/* Close button — floats top-right */}
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  border: "none",
                  background: "var(--canvas-sunk)",
                  color: "var(--ink-2)",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <Icon name="close" size={14} sw={2.2} />
              </button>

              <div style={{ display: "flex", gap: 14, alignItems: "center", paddingRight: 40 }}>
                {icon && (
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: iconBg,
                      color: iconColor,
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon name={icon} size={18} sw={1.9} />
                  </div>
                )}
                <div style={{ minWidth: 0, flex: 1 }}>
                  {subtitle && (
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--ink-3)",
                        marginBottom: 2,
                      }}
                    >
                      {subtitle}
                    </div>
                  )}
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 22,
                      letterSpacing: "-0.015em",
                      lineHeight: 1.15,
                      color: "var(--ink-1)",
                    }}
                  >
                    {title}
                    {titleMeta && (
                      <span
                        style={{
                          marginLeft: 10,
                          fontFamily: "var(--font-mono)",
                          fontWeight: 500,
                          fontSize: 15,
                          color: "var(--ink-2)",
                        }}
                      >
                        {titleMeta}
                      </span>
                    )}
                  </h2>
                </div>
              </div>

              {/* Source pill — modern inline chip */}
              <div style={{ marginTop: 12 }}>
                <SourcePill source={source} sourceName={sourceName} recordedAt={recordedAt} />
              </div>
            </div>

            {/* ── BODY (scrollable) ───────────────────────────────── */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                minHeight: 0,
              }}
            >
              {/* Detail fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {children}
              </div>

              {/* Attachment preview */}
              {attachment && <AttachmentPreview attachment={attachment} />}
            </div>

            {/* ── ACTION BAR — sticky bottom (Delete now lives in Edit modal). */}
            {onEdit && (
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  padding: "14px 20px",
                  borderTop: "1px solid var(--divider)",
                  background: "var(--surface)",
                  flexShrink: 0,
                }}
              >
                <div style={{ flex: 1 }} />
                <ActionButton
                  icon="edit"
                  label="Edit"
                  onClick={() => {
                    onClose();
                    onEdit();
                  }}
                  variant="primary"
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Modern source pill — inline, frosted-pastel ────────────────────── */
function SourcePill({
  source, sourceName, recordedAt,
}: {
  source: RecordSource;
  sourceName?: string;
  recordedAt?: string;
}) {
  const isHospital = source === "hospital" || source === "clinician";
  const palette = isHospital
    ? { bg: "var(--sky)", ink: "var(--sky-ink)", icon: "hospital" as IconName, label: "Hospital record" }
    : { bg: "var(--mint)", ink: "var(--mint-ink)", icon: "user" as IconName, label: "You added this" };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: palette.bg,
        color: palette.ink,
        padding: "6px 12px 6px 6px",
        borderRadius: 999,
        maxWidth: "100%",
      }}
    >
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.7)",
          color: palette.ink,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icon name={palette.icon} size={12} sw={2} />
      </div>
      <div style={{ minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 11.5,
            letterSpacing: "0.04em",
          }}
        >
          {palette.label}
        </span>
        {(sourceName || recordedAt) && (
          <span
            style={{
              fontSize: 11,
              opacity: 0.75,
              fontWeight: 500,
              marginTop: 1,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {[sourceName, recordedAt].filter(Boolean).join(" · ")}
          </span>
        )}
      </div>
    </div>
  );
}

/* ── Attachment preview — realistic image or document mockup ───────── */
function AttachmentPreview({ attachment }: { attachment: RecordAttachment }) {
  const { toast } = useToast();
  const isImage = attachment.kind === "image";

  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 16,
        overflow: "hidden",
        background: "var(--surface)",
      }}
    >
      {/* Preview canvas — much larger, realistic mockup */}
      <div
        style={{
          height: 240,
          background: "var(--canvas-sunk)",
          position: "relative",
          display: "grid",
          placeItems: "center",
          padding: 16,
        }}
      >
        {isImage ? <PhotoMock label={attachment.label} /> : <DocumentMock label={attachment.label} />}

        {/* Type badge top-left */}
        <span
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "var(--ink-1)",
            color: "var(--ink-inverse)",
            padding: "4px 9px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.08em",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <Icon name={isImage ? "layers" : "id"} size={10} sw={2.2} />
          {attachment.kind.toUpperCase()}
        </span>
      </div>

      {/* Meta + open */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 14px",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 13.5,
              color: "var(--ink-1)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {attachment.label}
          </div>
          {attachment.size && (
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--ink-3)",
                marginTop: 1,
              }}
            >
              {attachment.size}
            </div>
          )}
        </div>
        <button
          onClick={() => toast({
            title: "Opening attachment",
            description: attachment.label,
            tone: "info",
            icon: "upload",
          })}
          style={{
            background: "var(--ink-1)",
            color: "var(--ink-inverse)",
            border: "none",
            padding: "8px 14px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 12,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            flexShrink: 0,
          }}
        >
          <Icon name="upload" size={11} sw={2.2} /> Open
        </button>
      </div>
    </div>
  );
}

/* ── Realistic medical-document mock — looks like a real hospital PDF.
   Letterhead bar + patient row + structured body + signature footer. */
function DocumentMock({ label }: { label: string }) {
  return (
    <div
      style={{
        background: "var(--surface)",
        width: "100%",
        maxWidth: 280,
        aspectRatio: "1 / 1.3",
        borderRadius: 6,
        boxShadow:
          "0 1px 2px rgba(14, 14, 12, 0.06), 0 8px 24px rgba(14, 14, 12, 0.10)",
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        overflow: "hidden",
        transform: "rotate(-1.5deg)",
      }}
      aria-hidden="true"
    >
      {/* Letterhead bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          paddingBottom: 8,
          borderBottom: "1px solid var(--divider)",
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 4,
            background: "var(--brand-ink)",
            color: "var(--brand-lime)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: 10,
          }}
        >
          H
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ height: 5, width: "55%", background: "var(--ink-1)", borderRadius: 2, opacity: 0.7 }} />
          <div style={{ height: 3, width: "75%", background: "var(--ink-3)", borderRadius: 2 }} />
        </div>
      </div>

      {/* Title line */}
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 9,
          color: "var(--ink-1)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {label.split(" · ")[0] || "Medical record"}
      </div>

      {/* Patient row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ height: 3, width: "60%", background: "var(--ink-3)", borderRadius: 2 }} />
            <div style={{ height: 4, width: "85%", background: "var(--ink-2)", borderRadius: 2, opacity: 0.6 }} />
          </div>
        ))}
      </div>

      {/* Body paragraphs */}
      <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
        {[
          [96, 88, 70],
          [100, 92, 84, 60],
          [88, 95, 72],
        ].map((lines, p) => (
          <div key={p} style={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {lines.map((w, l) => (
              <div
                key={l}
                style={{
                  height: 3,
                  width: `${w}%`,
                  background: "var(--ink-2)",
                  borderRadius: 999,
                  opacity: 0.45,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Signature footer */}
      <div
        style={{
          paddingTop: 8,
          borderTop: "1px dashed var(--divider)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ height: 4, width: 64, background: "var(--ink-1)", borderRadius: 2, opacity: 0.75 }} />
          <div style={{ height: 3, width: 44, background: "var(--ink-3)", borderRadius: 2 }} />
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            border: "1.5px solid var(--emergency)",
            color: "var(--emergency)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 7,
            letterSpacing: "0.06em",
            opacity: 0.7,
            transform: "rotate(-12deg)",
          }}
        >
          SEAL
        </div>
      </div>
    </div>
  );
}

/* ── Realistic photo-like mock — pretends to be a phone-shot image
   (prescription label, reaction photo, etc.). Uses gradient + vignette
   + subtle subject hint to feel photographic. */
function PhotoMock({ label }: { label: string }) {
  // Guess the visual subject from the label so the mock feels intentional.
  const isPrescription = /prescription|rx|label|bottle/i.test(label);
  const isReaction = /reaction|swelling|rash|lip/i.test(label);
  const isScope = /scope|arthroscopy|endoscopy/i.test(label);

  const bg = isReaction
    ? "linear-gradient(135deg, #FFC8A8 0%, #F4937D 60%, #E07A6A 100%)"
    : isScope
    ? "radial-gradient(circle at 50% 50%, #6B4630 0%, #2E1A12 70%)"
    : "linear-gradient(135deg, #F3E8C8 0%, #E8D4A0 60%, #C9A876 100%)";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 320,
        aspectRatio: "4 / 3",
        borderRadius: 8,
        background: bg,
        overflow: "hidden",
        boxShadow:
          "0 1px 2px rgba(14, 14, 12, 0.06), 0 10px 28px rgba(14, 14, 12, 0.18)",
      }}
      aria-hidden="true"
    >
      {/* Subject hint — pseudo-photo content */}
      {isPrescription && <PrescriptionSubject />}
      {isReaction && <ReactionSubject />}
      {isScope && <ScopeSubject />}
      {!isPrescription && !isReaction && !isScope && <GenericPhotoSubject />}

      {/* Vignette overlay — gives the "phone camera" feel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0, 0, 0, 0.22) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Photo corner specs — top-right info pill */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          right: 10,
          background: "rgba(0, 0, 0, 0.5)",
          color: "rgba(255, 255, 255, 0.9)",
          padding: "3px 8px",
          borderRadius: 6,
          fontFamily: "var(--font-mono)",
          fontSize: 9,
          letterSpacing: "0.05em",
        }}
      >
        JPG · 1.6 MB
      </div>
    </div>
  );
}

/* Prescription pad-like content — rounded white card with text rows. */
function PrescriptionSubject() {
  return (
    <div
      style={{
        position: "absolute",
        inset: "12% 14%",
        background: "rgba(255, 255, 255, 0.95)",
        borderRadius: 6,
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        transform: "rotate(2deg)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 6,
          paddingBottom: 4,
          borderBottom: "1px solid #E5DDC8",
        }}
      >
        <div style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: "#3B3528", lineHeight: 1 }}>
          ℞
        </div>
        <div style={{ flex: 1, height: 3, background: "#3B3528", borderRadius: 999, opacity: 0.7 }} />
      </div>
      {[92, 78, 84, 68, 90].map((w, i) => (
        <div
          key={i}
          style={{
            height: 4,
            width: `${w}%`,
            background: "#3B3528",
            borderRadius: 999,
            opacity: 0.55,
          }}
        />
      ))}
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end" }}>
        <div
          style={{
            width: 56,
            height: 18,
            background: "transparent",
            borderBottom: "1.5px solid #3B3528",
            opacity: 0.4,
            transform: "rotate(-4deg)",
          }}
        />
      </div>
    </div>
  );
}

/* Reaction photo — pinkish skin tone gradient with subtle inflammation hint. */
function ReactionSubject() {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 45% 60%, rgba(255, 80, 60, 0.45) 0%, transparent 38%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 55% 45%, rgba(255, 220, 200, 0.35) 0%, transparent 50%)",
        }}
      />
    </>
  );
}

/* Scope photo — dark with red/pink tissue gradient. */
function ScopeSubject() {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 45% 55%, rgba(255, 120, 100, 0.55) 0%, transparent 35%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 60% 40%, rgba(220, 80, 80, 0.5) 0%, transparent 30%)",
        }}
      />
    </>
  );
}

/* Generic photo — light decorative shape. */
function GenericPhotoSubject() {
  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 64,
        height: 64,
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.3)",
      }}
    />
  );
}

/* ── Action button — variants for primary / secondary / danger ──────── */
function ActionButton({
  icon, label, onClick, variant = "secondary",
}: {
  icon: IconName;
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "ghost-danger" | "danger";
}) {
  const palette = {
    primary: {
      bg: "var(--surface-dark)",
      ink: "var(--canvas-warm)",
      border: "1px solid transparent",
    },
    secondary: {
      bg: "var(--canvas-sunk)",
      ink: "var(--ink-1)",
      border: "1px solid transparent",
    },
    "ghost-danger": {
      bg: "var(--surface)",
      ink: "var(--emergency)",
      border: "1px solid var(--border)",
    },
    danger: {
      bg: "var(--emergency)",
      ink: "var(--ink-inverse)",
      border: "1px solid var(--emergency)",
    },
  }[variant];

  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "9px 14px",
        borderRadius: 999,
        background: palette.bg,
        color: palette.ink,
        border: palette.border,
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 12.5,
        cursor: "pointer",
        transition: "background var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={icon} size={12} sw={2.2} />
      {label}
    </button>
  );
}

/* ── Helpers exported for use by row components ─────────────────────── */
export function DetailField({
  label, value, mono,
}: {
  label: string;
  value: ReactNode;
  mono?: boolean;
}) {
  if (value == null || value === "" || value === false) return null;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 120px) minmax(0, 1fr)",
        gap: 12,
        padding: "10px 0",
        borderBottom: "1px dashed var(--divider)",
        alignItems: "baseline",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--ink-3)",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: mono ? "var(--font-mono)" : "var(--font-display)",
          fontWeight: 500,
          fontSize: 14,
          color: "var(--ink-1)",
          lineHeight: 1.45,
        }}
      >
        {value}
      </div>
    </div>
  );
}
