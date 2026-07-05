"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { PatientAvatar } from "@/components/primitives/PatientAvatar";
import { useMedicalHistory } from "@/lib/medical-history-store";
import { DEFAULT_IDENTITY_PRIVACY } from "@/lib/medical-history";
import { shareUrlShort } from "@/lib/share-url";
import type {
  AllergyRecord,
  MedicalHistory,
} from "@/lib/medical-history";

// Demo passcode for unlocking the private view. In production this would
// validate against a per-patient passcode stored server-side.
const DEMO_PASSCODE = "1234";

type ViewMode = "public" | "private";


// =====================================================================
// Page (client) — reads live from the medical-history store so
// edits made in /dashboard show up after a refresh thanks to the
// localStorage-backed singleton.
// =====================================================================
export default function EmergencyProfilePage() {
  const params = useParams<{ slug: string }>();
  const search = useSearchParams();
  const isPreview = search?.get("preview") === "1";
  const slug = (params?.slug ?? "").toLowerCase();
  const record = useMedicalHistory();
  const [mode, setMode] = useState<ViewMode>("public");
  const [passcodeOpen, setPasscodeOpen] = useState(false);

  // Mark the body when rendered inside the dashboard's PhonePreview iframe
  // so we can hide scrollbars + tighten layout via CSS.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isPreview) {
      document.body.classList.add("vital-preview");
      return () => document.body.classList.remove("vital-preview");
    }
  }, [isPreview]);

  // Only `vthrn` is wired in MVP — any other slug shows a friendly empty state.
  if (slug !== record.identity.slug) return <NotFound slug={slug} />;
  const r = record;

  // In public mode only items marked public render. In private mode (after
  // passcode unlock) everything is visible — what the patient + saved contacts see.
  const isPublic = mode === "public";
  const allergies = isPublic ? r.allergies.filter(a => a.public) : r.allergies;
  const conditions = isPublic ? r.pmh.filter(c => c.public) : r.pmh;
  const surgeries = isPublic ? r.psh.filter(s => s.public) : r.psh;
  const family = isPublic ? r.fh.filter(f => f.public) : r.fh;
  const drugs = isPublic ? r.drugs.filter(d => d.public) : r.drugs;
  const labs = isPublic ? r.labs.filter(l => l.public) : r.labs;
  const showContact = isPublic ? r.emergencyContact.public : true;

  // Social + immunization sections — each sub-item has its own public flag.
  const social = r.social ?? {};
  const immunization = r.immunization ?? {};
  const socialItems = [
    social.smoking      && (!isPublic || social.smoking.public)      ? { key: "smoking",   label: "Smoking",   value: social.smoking.status   + (social.smoking.packYears ? ` · ${social.smoking.packYears}py` : "") } : null,
    social.alcohol      && (!isPublic || social.alcohol.public)      ? { key: "alcohol",   label: "Alcohol",   value: social.alcohol.status   + (social.alcohol.units ? ` · ${social.alcohol.units}` : "") } : null,
    social.occupation   && (!isPublic || social.occupation.public)   ? { key: "occupation",label: "Occupation",value: social.occupation.title } : null,
    social.diet         && (!isPublic || social.diet.public)         ? { key: "diet",      label: "Diet",      value: social.diet.type        + (social.diet.restrictions ? ` · ${social.diet.restrictions}` : "") } : null,
  ].filter(Boolean) as { key: string; label: string; value: string }[];
  const immItems = [
    immunization.epiComplete && (!isPublic || immunization.epiComplete.public) ? { key: "epi", label: "EPI complete", value: immunization.epiComplete.value ? "Yes" : "Incomplete" } : null,
    immunization.bcg         && (!isPublic || immunization.bcg.public)         ? { key: "bcg", label: "BCG",          value: immunization.bcg.value ? `Scar present${immunization.bcg.year ? ` · ${immunization.bcg.year}` : ""}` : "No scar" } : null,
    immunization.tetanusLast && (!isPublic || immunization.tetanusLast.public) ? { key: "tet", label: "Tetanus",      value: `Last ${immunization.tetanusLast.year}` } : null,
    immunization.covid       && (!isPublic || immunization.covid.public)       ? { key: "cov", label: "COVID-19",     value: `${immunization.covid.doses} doses${immunization.covid.lastDose ? ` · ${immunization.covid.lastDose}` : ""}` } : null,
  ].filter(Boolean) as { key: string; label: string; value: string }[];

  // Severe drug allergies bubble to the top — life-critical
  const severeDrug = allergies.filter(a => a.category === "drug" && a.severity === "severe");
  const otherAllergies = allergies.filter(a => !(a.category === "drug" && a.severity === "severe"));

  const requestMode = (next: ViewMode) => {
    if (next === "private" && mode !== "private") {
      setPasscodeOpen(true);
      return;
    }
    setMode(next);
  };

  const onPasscodeOk = () => {
    setMode("private");
    setPasscodeOpen(false);
  };

  const phoneHref = `tel:${r.emergencyContact.phone.replace(/\s/g, "")}`;

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "var(--ink-1)",
        background: "var(--surface)",
      }}
    >
      <div
        className="emergency-shell"
        style={{
          width: "100%",
          maxWidth: 580,
          margin: "0 auto",
          padding: "16px 16px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* PATIENT ID strip — big name + blood + demographics */}
        <PatientIdStrip
          record={r}
          isPublic={isPublic}
        />

        {/* SEVERE drug allergy alerts — read before anything else */}
        {severeDrug.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {severeDrug.map(a => (
              <SevereAllergy key={a.id} allergy={a} />
            ))}
          </div>
        )}

        {/* ── Medical-chart sections — single column, hairline-separated,
             scannable top-to-bottom by an emergency responder ── */}

        {conditions.length > 0 && (
          <ChartSection
            label="Active conditions"
            count={conditions.length}
            icon="activity"
            accent="var(--mint-ink)"
            accentBg="var(--mint)"
          >
            {conditions.map(c => (
              <ChartRow
                key={c.id}
                primary={c.name}
                secondary={[c.diagnosedYear && `since ${c.diagnosedYear}`, c.control]
                  .filter(Boolean)
                  .join(" · ")}
              />
            ))}
          </ChartSection>
        )}

        {drugs.length > 0 && (
          <ChartSection
            label="Active medications"
            count={drugs.length}
            icon="pill"
            accent="var(--sky-ink)"
            accentBg="var(--sky)"
          >
            {drugs.map(d => (
              <ChartRow
                key={d.id}
                primary={d.name}
                primaryMeta={d.dose}
                secondary={[d.frequency, d.category === "ayurvedic" ? "Ayurvedic" : null]
                  .filter(Boolean)
                  .join(" · ")}
              />
            ))}
          </ChartSection>
        )}

        {otherAllergies.length > 0 && (
          <ChartSection
            label="Allergies"
            count={otherAllergies.length}
            icon="alert"
            accent="var(--warning-ink)"
            accentBg="var(--butter)"
          >
            {otherAllergies.map(a => (
              <ChartRow
                key={a.id}
                primary={a.substance}
                secondary={a.reaction}
                tag={a.severity}
                tagTone={a.severity === "severe" ? "alert" : a.severity === "moderate" ? "warn" : "muted"}
              />
            ))}
          </ChartSection>
        )}

        {surgeries.length > 0 && (
          <ChartSection
            label="Past surgeries"
            count={surgeries.length}
            icon="hospital"
            accent="var(--lilac-ink)"
            accentBg="var(--lilac)"
          >
            {surgeries.map(s => (
              <ChartRow
                key={s.id}
                primary={s.procedure}
                primaryMeta={s.year ? String(s.year) : undefined}
                secondary={s.hospital}
              />
            ))}
          </ChartSection>
        )}

        {family.length > 0 && (
          <ChartSection
            label="Family history"
            count={family.length}
            icon="user"
            accent="var(--lilac-ink)"
            accentBg="var(--lilac)"
          >
            {family.map(f => (
              <ChartRow
                key={f.id}
                primary={f.condition}
                secondary={[f.relation, f.ageAtEvent != null ? `age ${f.ageAtEvent}` : null]
                  .filter(Boolean)
                  .join(" · ")}
              />
            ))}
          </ChartSection>
        )}

        {socialItems.length > 0 && (
          <ChartSection
            label="Social history"
            count={socialItems.length}
            icon="sparkles"
            accent="var(--ink-2)"
            accentBg="var(--canvas-warm)"
          >
            {socialItems.map(item => (
              <ChartRow key={item.key} primary={item.label} secondary={item.value} />
            ))}
          </ChartSection>
        )}

        {immItems.length > 0 && (
          <ChartSection
            label="Immunization"
            count={immItems.length}
            icon="syringe"
            accent="var(--mint-ink)"
            accentBg="var(--mint)"
          >
            {immItems.map(item => (
              <ChartRow key={item.key} primary={item.label} secondary={item.value} />
            ))}
          </ChartSection>
        )}

        {labs.length > 0 && (
          <ChartSection
            label="Recent labs"
            count={labs.length}
            icon="flask"
            accent="var(--sky-ink)"
            accentBg="var(--sky)"
          >
            {labs.slice(0, 5).map(l => (
              <ChartRow
                key={l.id}
                primary={l.name}
                primaryMeta={`${l.value} ${l.unit}`}
                secondary={l.date}
                tag={l.status === "normal" ? undefined : l.status}
                tagTone={l.status === "watch" ? "warn" : l.status !== "normal" ? "alert" : "muted"}
              />
            ))}
          </ChartSection>
        )}

        {/* ── Emergency contact — featured at the bottom, massive call CTA ── */}
        {showContact && (
          <div>
            <a
              href={`tel:${r.emergencyContact.phone.replace(/\s/g, "")}`}
              style={{
                display: "block",
                padding: "20px 20px 16px",
                background: "var(--ink-1)",
                color: "var(--ink-inverse)",
                borderRadius: 24,
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: "rgba(255, 255, 255, 0.12)",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "var(--ink-inverse)",
                  }}
                >
                  {r.emergencyContact.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: "var(--ink-inverse)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {r.emergencyContact.name}
                  </p>
                  <p
                    style={{
                      margin: "2px 0 0",
                      fontSize: 12.5,
                      color: "var(--ink-inverse)",
                      opacity: 0.65,
                    }}
                  >
                    {r.emergencyContact.relation} · {r.emergencyContact.phone}
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "14px 16px",
                  background: "var(--emergency)",
                  color: "var(--ink-inverse)",
                  borderRadius: 14,
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: "0.02em",
                }}
              >
                <Icon name="phone" size={14} sw={2.2} />
                Tap to call
              </div>
            </a>
          </div>
        )}

        {/* Footer — minimal, document-style */}
        <footer
          style={{
            marginTop: 8,
            paddingTop: 16,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            alignItems: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              color: "var(--ink-3)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {shareUrlShort(r.identity.slug)} · updated {r.updatedAt}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 11,
              color: "var(--ink-3)",
              textAlign: "center",
              maxWidth: 320,
              lineHeight: 1.4,
            }}
          >
            {isPublic
              ? "Public sections only. Locked items require the patient’s passcode."
              : "Private view · all sections visible."}
          </p>
        </footer>

        {/* Extra space at bottom so the floating FABs don't overlap the last card */}
        {!isPreview && <div style={{ height: 96 }} aria-hidden="true" />}
      </div>

      {/* Floating mode toggle (bottom-left) — uses design-system tokens.
          Hidden in iframe preview: the controls live in the dashboard. */}
      {!isPreview && <ModeToggle mode={mode} onChange={requestMode} />}

      {/* Floating emergency call FAB (bottom-right) — coral pulse,
          the one drop-shadow + gradient allowed by the brand bible.
          Hidden in iframe preview: it'd overlap the small phone frame. */}
      {!isPreview && (
        <EmergencyFab phoneHref={phoneHref} name={r.emergencyContact.name} />
      )}

      {/* Passcode modal — gates the private view */}
      <PasscodeModal
        open={passcodeOpen}
        onClose={() => setPasscodeOpen(false)}
        onUnlock={onPasscodeOk}
      />

      <style>
        {`
          /* Medical-chart layout — single-column, document-style.
             Responsive by virtue of the constrained max-width on the shell. */
          /* ── Mobile / phone-preview optimisations ──────────────────
             Targets the 296px PhonePreview iframe inside the dashboard
             and any real phone under 480px. Aligns gaps to a clean 16px
             rhythm and steps fonts down to mobile-typography sizing
             (iOS HIG / Material body-large ≈ 16px, headline ≈ 22px). */
          @media (max-width: 480px) {
            /* Shell — 16px page padding + 16px between cards */
            .emergency-shell {
              padding: 16px !important;
              gap: 16px !important;
            }
            /* All white cards — 16px inner padding so content has room
               on a 296px viewport. Outer cards keep their borders. */
            .emergency-shell > section,
            .emergency-shell > div > a {
              padding: 16px !important;
            }
            /* Patient ID card — keep extra top padding for the avatar */
            .emergency-shell > section:first-of-type {
              padding: 24px 16px 20px !important;
            }
            /* Mobile typography — step down from desktop sizes */
            .emergency-shell h1 { font-size: 22px !important; line-height: 1.15 !important; }
            .emergency-shell h2 { font-size: 15px !important; }
            /* Section header icon badge — slightly smaller */
            .emergency-shell > section header > div:first-child {
              width: 32px !important;
              height: 32px !important;
            }
            /* SEVERE allergy alert */
            .emergency-shell .vital-severe-allergy {
              padding: 16px !important;
            }
            .emergency-shell .vital-severe-allergy p:first-of-type {
              font-size: 20px !important;
              padding-right: 64px !important;
            }
          }
          /* PhonePreview iframe — hide scrollbars on every scroll container
             and run momentum-style smooth scroll so the mobile preview
             reads like a real phone, not a webpage in a window. */
          body.vital-preview,
          body.vital-preview * {
            scrollbar-width: none;
          }
          body.vital-preview::-webkit-scrollbar,
          body.vital-preview *::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }
          html:has(body.vital-preview),
          body.vital-preview {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            overscroll-behavior: contain;
          }
          /* Trim the inner shell's bottom padding inside the preview —
             the dashboard frame already holds the bottom safe area. */
          body.vital-preview .emergency-shell {
            padding-bottom: 0 !important;
          }
          @media print {
            .emergency-shell { max-width: 100% !important; padding: 0 !important; }
            body { background: white !important; }
            .vital-fab, .vital-mode-toggle { display: none !important; }
          }
          @keyframes vitalFabPulse {
            0%   { box-shadow: 0 0 0 0 rgba(225,74,63,0.55), var(--shadow-fab-emergency); }
            70%  { box-shadow: 0 0 0 18px rgba(225,74,63,0), var(--shadow-fab-emergency); }
            100% { box-shadow: 0 0 0 0 rgba(225,74,63,0), var(--shadow-fab-emergency); }
          }
        `}
      </style>
    </div>
  );
}

// =====================================================================
// Floating mode toggle — public ↔ private. Uses the same pill/segment
// pattern as the dashboard's privacy chips for visual consistency.
// =====================================================================
function ModeToggle({
  mode,
  onChange,
}: {
  mode: ViewMode;
  onChange: (next: ViewMode) => void;
}) {
  return (
    <div
      className="vital-mode-toggle"
      style={{
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 30,
      }}
    >
      <div
        role="tablist"
        aria-label="View mode"
        style={{
          display: "inline-flex",
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--r-pill)",
          padding: 4,
          gap: 4,
        }}
      >
        <ModeButton
          isActive={mode === "public"}
          icon="globe"
          label="Public"
          onClick={() => onChange("public")}
        />
        <ModeButton
          isActive={mode === "private"}
          icon="lock"
          label="Private"
          onClick={() => onChange("private")}
        />
      </div>
    </div>
  );
}

function ModeButton({
  isActive,
  icon,
  label,
  onClick,
}: {
  isActive: boolean;
  icon: IconName;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-0_5)",
        padding: "8px 14px",
        borderRadius: "var(--r-pill)",
        border: "none",
        cursor: "pointer",
        background: isActive ? "var(--ink-1)" : "transparent",
        color: isActive ? "var(--ink-inverse)" : "var(--ink-1)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: "var(--t-label)",
        transition: "background var(--dur) var(--ease-out), color var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={icon} size={12} />
      {label}
    </button>
  );
}

// =====================================================================
// Emergency Call FAB — coral, pulsing, calls the patient's emergency
// contact via the OS dialer. The pulse + shadow are explicit brand
// exceptions for this single element.
// =====================================================================
function EmergencyFab({ phoneHref, name }: { phoneHref: string; name: string }) {
  return (
    <a
      className="vital-fab"
      href={phoneHref}
      aria-label={`Call ${name} — emergency contact`}
      title={`Call ${name}`}
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 30,
        width: 64,
        height: 64,
        borderRadius: "var(--r-pill)",
        background:
          "radial-gradient(circle at 30% 30%, #FFB47C, var(--emergency))",
        color: "var(--ink-inverse)",
        display: "grid",
        placeItems: "center",
        textDecoration: "none",
        animation: "vitalFabPulse 2.4s var(--ease-out) infinite",
      }}
    >
      <Icon name="phone" size={26} sw={2.2} />
    </a>
  );
}

// =====================================================================
// Passcode modal — minimal lockscreen-style 4-digit entry. In MVP,
// any non-empty entry unlocks (we accept the demo passcode 1234).
// =====================================================================
function PasscodeModal({
  open,
  onClose,
  onUnlock,
}: {
  open: boolean;
  onClose: () => void;
  onUnlock: () => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const submit = () => {
    if (code === DEMO_PASSCODE) {
      setCode("");
      setError(false);
      onUnlock();
      return;
    }
    setError(true);
    window.setTimeout(() => setError(false), 1200);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(14,14,12,0.5)",
            display: "grid",
            placeItems: "center",
            padding: 16,
            zIndex: 40,
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "var(--surface)",
              borderRadius: "var(--r-xl)",
              padding: 28,
              width: "100%",
              maxWidth: 360,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "var(--r-pill)",
                background: "var(--ink-1)",
                color: "var(--ink-inverse)",
                display: "grid",
                placeItems: "center",
                marginBottom: 16,
              }}
            >
              <Icon name="lock" size={20} sw={2} />
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontSize: "var(--t-title)",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: "var(--ink-1)",
              }}
            >
              Enter passcode
            </h2>
            <p
              style={{
                margin: "8px 0 16px",
                fontSize: "var(--t-small)",
                color: "var(--ink-2)",
                lineHeight: 1.5,
              }}
            >
              Private items (labs, insurance, anything you locked) only show with the
              patient&apos;s 4-digit code. Demo code:{" "}
              <code style={{ fontFamily: "var(--font-mono)", color: "var(--ink-1)" }}>1234</code>
            </p>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={4}
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
              onKeyDown={e => e.key === "Enter" && submit()}
              placeholder="••••"
              autoFocus
              style={{
                width: "100%",
                padding: "16px",
                fontFamily: "var(--font-mono)",
                fontSize: 28,
                textAlign: "center",
                letterSpacing: "0.4em",
                border: error
                  ? "2px solid var(--emergency)"
                  : "1px solid var(--border-strong)",
                borderRadius: "var(--r-md)",
                background: error ? "var(--emergency-bg)" : "var(--surface)",
                color: "var(--ink-1)",
                outline: "none",
                boxSizing: "border-box",
                transition: "border var(--dur), background var(--dur)",
              }}
            />
            {error && (
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: "var(--t-meta)",
                  color: "var(--emergency)",
                }}
              >
                Wrong passcode. Try again.
              </p>
            )}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginTop: 20,
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={onClose}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--ink-2)",
                  padding: "10px 16px",
                  borderRadius: "var(--r-pill)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={submit}
                disabled={code.length < 4}
                style={{
                  background: code.length < 4 ? "var(--canvas-sunk)" : "var(--ink-1)",
                  color: code.length < 4 ? "var(--ink-3)" : "var(--ink-inverse)",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "var(--r-pill)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: code.length < 4 ? "not-allowed" : "pointer",
                }}
              >
                Unlock
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// =====================================================================
// Sub-components
// =====================================================================

/* =============================================================
   PatientIdStrip — top of the medical chart.
   Big name, demographic strip, blood badge to the right (the single
   most-scanned datum), then identity meta rows underneath.
   ============================================================= */
function PatientIdStrip({
  record, isPublic,
}: {
  record: MedicalHistory;
  isPublic: boolean;
}) {
  const { identity } = record;
  const p = record.identityPrivacy ?? DEFAULT_IDENTITY_PRIVACY;
  const can = (field: keyof typeof p) => !isPublic || p[field];

  const demoParts: string[] = [];
  if (can("age") && identity.age != null) demoParts.push(`${identity.age} yrs`);
  if (can("sex")) demoParts.push(identity.sex);
  if (can("organDonor") && identity.organDonor) demoParts.push("Organ donor");

  const metaPills: Array<{ icon: IconName; value: string; bg: string; ink: string; mono?: boolean }> = [];
  if (can("languages") && identity.languages?.length)
    metaPills.push({ icon: "globe",  value: identity.languages.join(", "), bg: "var(--sky)",          ink: "var(--sky-ink)" });
  if (can("religion") && identity.religion)
    metaPills.push({ icon: "shield", value: identity.religion,             bg: "var(--lilac)",        ink: "var(--lilac-ink)" });
  if (can("address") && identity.address)
    metaPills.push({ icon: "pin",    value: identity.address,              bg: "var(--mint)",         ink: "var(--mint-ink)" });
  if (can("nic") && identity.nic)
    metaPills.push({ icon: "id",     value: identity.nic,                  bg: "var(--butter)",       ink: "var(--butter-ink)", mono: true });

  const bloodShown = can("blood");
  const nameShown = can("name") ? identity.name : "Private";

  return (
    <section
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 28,
        padding: "32px 28px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Profile avatar — photo (falls back to monogram) at the top */}
      <PatientAvatar name={nameShown} size={104} variant="warm" photo={identity.photo} />

      {/* Name */}
      <h1
        style={{
          margin: "20px 0 0",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
          color: "var(--ink-1)",
          wordBreak: "break-word",
        }}
      >
        {nameShown}
      </h1>

      {/* Demographics + blood inline — comma-separated for scannability */}
      {(demoParts.length > 0 || bloodShown) && (
        <p
          style={{
            margin: "8px 0 0",
            fontSize: 14.5,
            color: "var(--ink-2)",
            fontWeight: 500,
          }}
        >
          {[...demoParts, bloodShown ? `Blood ${identity.blood}` : null]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}

      {/* Identity meta pills — pastel chips with paired ink */}
      {metaPills.length > 0 && (
        <div
          style={{
            marginTop: 20,
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            justifyContent: "center",
          }}
        >
          {metaPills.map((pill, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: pill.bg,
                color: pill.ink,
                padding: "6px 12px",
                borderRadius: 999,
                fontFamily: pill.mono ? "var(--font-mono)" : "var(--font-display)",
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <Icon name={pill.icon} size={12} sw={2} />
              {pill.value}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

/* =============================================================
   SectionLabel — small-caps medical-chart section heading.
   ChartSection — hairline divider + label row + content underneath.
   ChartRow — single entry: primary (+ mono meta), secondary, optional tag.
   ============================================================= */
function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-display)",
        fontSize: 11,
        fontWeight: 700,
        color: "var(--ink-3)",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}

function ChartSection({
  label, count, icon, accent, accentBg, children,
}: {
  label: string;
  count?: number;
  icon: IconName;
  accent: string;
  accentBg: string;
  children: ReactNode;
}) {
  return (
    <section
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 24,
        padding: 24,
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: accentBg,
            color: accent,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <Icon name={icon} size={15} sw={1.9} />
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 17,
            lineHeight: 1.2,
            color: "var(--ink-1)",
            letterSpacing: "-0.01em",
            flex: 1,
          }}
        >
          {label}
        </h2>
        {count != null && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--ink-3)",
              letterSpacing: "0.04em",
            }}
          >
            {count}
          </span>
        )}
      </header>
      <div>{children}</div>
    </section>
  );
}

function ChartRow({
  primary, primaryMeta, secondary, tag, tagTone,
}: {
  primary: string;
  primaryMeta?: string;
  secondary?: string;
  tag?: string;
  tagTone?: "alert" | "warn" | "muted";
}) {
  const tagPalette = {
    alert: { bg: "var(--emergency)",    ink: "var(--ink-inverse)" },
    warn:  { bg: "var(--butter)",       ink: "var(--butter-ink)" },
    muted: { bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
  }[tagTone ?? "muted"];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 12,
        alignItems: "baseline",
        padding: "12px 0",
        borderBottom: "1px dashed var(--divider)",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 15.5,
            color: "var(--ink-1)",
            lineHeight: 1.35,
          }}
        >
          {primary}
          {primaryMeta && (
            <span
              style={{
                marginLeft: 8,
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                fontSize: 13,
                color: "var(--ink-2)",
              }}
            >
              {primaryMeta}
            </span>
          )}
        </div>
        {secondary && (
          <div
            style={{
              marginTop: 4,
              fontSize: 12.5,
              color: "var(--ink-2)",
              lineHeight: 1.45,
            }}
          >
            {secondary}
          </div>
        )}
      </div>
      {tag && (
        <span
          style={{
            background: tagPalette.bg,
            color: tagPalette.ink,
            padding: "3px 9px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            flexShrink: 0,
            alignSelf: "center",
          }}
        >
          {tag}
        </span>
      )}
    </div>
  );
}

function SevereAllergy({ allergy }: { allergy: AllergyRecord }) {
  return (
    <div
      className="vital-severe-allergy"
      style={{
        background: "var(--emergency-bg)",
        borderRadius: "var(--r-lg)",
        padding: "var(--space-2)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient radial wash — the static prototype's signature SEVERE treatment */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: -50,
          background:
            "radial-gradient(circle at 80% 110%, rgba(225,74,63,0.18), transparent 50%)",
          animation: "hosBreathe 5s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "var(--space-2)",
          right: "var(--space-2)",
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-0_5)",
          background: "var(--emergency)",
          padding: "4px var(--space-1)",
          borderRadius: "var(--r-pill)",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "var(--t-meta)",
          letterSpacing: "0.08em",
          color: "var(--ink-inverse)",
          zIndex: 1,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "var(--r-pill)",
            background: "var(--ink-inverse)",
            animation: "hosHeart 0.9s cubic-bezier(0.22,1,0.36,1) infinite",
          }}
          aria-hidden="true"
        />
        SEVERE
      </div>
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "var(--t-display-md)",
          lineHeight: "var(--t-display-md-lh)",
          letterSpacing: "-0.02em",
          color: "var(--emergency-ink)",
          paddingRight: 96,
          position: "relative",
          zIndex: 1,
        }}
      >
        {allergy.substance}
      </p>
      <p
        style={{
          margin: 0,
          marginTop: "var(--space-1)",
          fontSize: "var(--t-small)",
          lineHeight: "var(--t-small-lh)",
          color: "var(--emergency-ink)",
          opacity: 0.78,
          maxWidth: 320,
          position: "relative",
          zIndex: 1,
        }}
      >
        {allergy.reaction}
        {allergy.notes ? ` ${allergy.notes}` : ""}
      </p>
    </div>
  );
}

function NotFound({ slug }: { slug: string }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--canvas-sunk)",
        display: "grid",
        placeItems: "center",
        padding: "var(--space-3)",
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: "var(--r-xl)",
          padding: "var(--space-4)",
          textAlign: "center",
          maxWidth: 400,
        }}
      >
        <BrandLockup surface="Emergency" size={28} />
        <h1
          style={{
            margin: "24px 0 8px",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "var(--t-title)",
            color: "var(--ink-1)",
          }}
        >
          Profile not found
        </h1>
        <p style={{ margin: 0, fontSize: "var(--t-small)", color: "var(--ink-2)" }}>
          No public Vital card exists at{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>{shareUrlShort(slug)}</code>.
        </p>
      </div>
    </div>
  );
}
