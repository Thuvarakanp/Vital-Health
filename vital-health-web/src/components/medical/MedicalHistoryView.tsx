"use client";

import { Children, useState, type CSSProperties, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { PatientAvatar } from "@/components/primitives/PatientAvatar";
import { useToast } from "@/components/dashboard/feedback";
import {
  DEFAULT_IDENTITY_PRIVACY,
  type AllergyCategory,
  type AllergyRecord,
  type ConditionRecord,
  type DrugCategory,
  type DrugRecord,
  type FamilyRecord,
  type IdentityField,
  type Immunization,
  type MedicalHistory,
  type PatientIdentity,
  type RecordSource,
  type SocialHistory,
  type SurgeryRecord,
} from "@/lib/medical-history";
import {
  useMedicalHistory,
  togglePmhPublic,
  togglePshPublic,
  toggleFhPublic,
  toggleAllergyPublic,
  toggleDrugPublic,
  toggleContactPublic,
  toggleSocialPublic,
  toggleImmunizationPublic,
  toggleIdentityFieldPublic,
  deletePmh,
  deleteDrug,
  deletePsh,
  deleteFh,
  deleteAllergy,
} from "@/lib/medical-history-store";
import {
  AddAllergyHistoryModal,
  AddDrugHistoryModal,
  AddFhModal,
  AddPmhModal,
  AddPshModal,
  EditIdentityModal,
  type AllergySeed,
  type DrugSeed,
  type FhSeed,
  type PmhSeed,
  type PshSeed,
} from "./AddHistoryModals";
import { ScanRecordWizard } from "./ScanRecordWizard";
import { RecordDetailModal, DetailField } from "./RecordDetailModal";
import { useRegisterPageHeader } from "@/lib/page-header-store";

// =====================================================================
// Public API
// =====================================================================
export type MedicalHistoryMode = "patient" | "clinician";

export interface MedicalHistoryViewProps {
  mode: MedicalHistoryMode;
}

type ModalKind = "pmh" | "psh" | "fh" | "allergy" | "drug" | "scan" | "identity" | null;

// =====================================================================
// Shared styles — text-first, generous whitespace, no shadows
// =====================================================================
const card: CSSProperties = {
  background: "var(--surface)",
  border: "none",
  borderRadius: 24,
  padding: 24,
};

const fieldLabel: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--ink-3)",
};

const sectionTitle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-display)",
  fontSize: 24,
  lineHeight: 1.15,
  fontWeight: 700,
  color: "var(--ink-1)",
  letterSpacing: "-0.02em",
};

const sectionSummary: CSSProperties = {
  margin: "8px 0 0",
  fontSize: 14,
  color: "var(--ink-2)",
  lineHeight: 1.5,
};

const addButton: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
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
};

// =====================================================================
// View
// =====================================================================
/** Discriminated union holding the row being edited (id + pre-fill seed). */
type EditState =
  | { kind: "pmh"; id: string; seed: PmhSeed }
  | { kind: "psh"; id: string; seed: PshSeed }
  | { kind: "fh"; id: string; seed: FhSeed }
  | { kind: "allergy"; id: string; seed: AllergySeed }
  | { kind: "drug"; id: string; seed: DrugSeed }
  | null;

export function MedicalHistoryView({ mode }: MedicalHistoryViewProps) {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const [modal, setModal] = useState<ModalKind>(null);
  const [edit, setEdit] = useState<EditState>(null);
  /* Detail-view modal — tracks which record is being inspected.
     Covers every section of the Health profile EXCEPT identity
     (identity has inline per-field privacy + an Edit Profile button). */
  const [view, setView] = useState<
    | { kind: "pmh";              item: ConditionRecord }
    | { kind: "psh";              item: SurgeryRecord }
    | { kind: "fh";               item: FamilyRecord }
    | { kind: "allergy";          item: AllergyRecord }
    | { kind: "drug";             item: DrugRecord }
    | { kind: "social-smoking" }
    | { kind: "social-alcohol" }
    | { kind: "social-occupation" }
    | { kind: "social-diet" }
    | { kind: "imm-epi" }
    | { kind: "imm-bcg" }
    | { kind: "imm-tetanus" }
    | { kind: "imm-covid" }
    | { kind: "contact" }
    | null
  >(null);

  /* ----------------------------- toggle UX --------------------------- */

  const togglePrivacyToast = (kind: string, nowPublic: boolean) =>
    toast({
      title: nowPublic ? `${kind} is now public` : `${kind} is now private`,
      description: nowPublic
        ? "Anyone scanning your card will see this."
        : "Hidden from scanners — only visible behind your passcode.",
      tone: nowPublic ? "info" : "success",
      icon: nowPublic ? "globe" : "lock",
    });

  const editToast = (what: string) =>
    toast({
      title: `Edit ${what}`,
      description: "Inline edit will open here.",
      tone: "info",
      icon: "edit",
    });

  /* ----------------------------- edit handlers ---------------------- */

  const openEditPmh = (c: ConditionRecord) =>
    setEdit({
      kind: "pmh",
      id: c.id,
      seed: {
        code: c.code,
        name: c.name,
        details: c.details,
        diagnosedYear: c.diagnosedYear,
        control: c.control,
        public: c.public,
      },
    });
  const openEditPsh = (s: SurgeryRecord) =>
    setEdit({
      kind: "psh",
      id: s.id,
      seed: {
        procedure: s.procedure,
        year: s.year,
        hospital: s.hospital,
        complications: s.complications,
        public: s.public,
      },
    });
  const openEditFh = (f: FamilyRecord) =>
    setEdit({
      kind: "fh",
      id: f.id,
      seed: {
        condition: f.condition,
        relation: f.relation,
        ageAtEvent: f.ageAtEvent,
        notes: f.notes,
        public: f.public,
      },
    });
  const openEditAllergy = (a: AllergyRecord) =>
    setEdit({
      kind: "allergy",
      id: a.id,
      seed: {
        category: a.category,
        substance: a.substance,
        reaction: a.reaction,
        severity: a.severity,
        notes: a.notes,
        public: a.public,
      },
    });
  const openEditDrug = (d: DrugRecord) =>
    setEdit({
      kind: "drug",
      id: d.id,
      seed: {
        category: d.category,
        name: d.name,
        dose: d.dose,
        frequency: d.frequency,
        reason: d.reason,
        practitioner: d.practitioner,
        public: d.public,
      },
    });
  const closeEdit = () => setEdit(null);

  useRegisterPageHeader({
    eyebrow: mode === "clinician" ? "Clinician · editable" : "My health profile",
    title: "Health profile",
    description: "Your full medical record.",
  });

  return (
    <div
      className="app-content medical-history-print"
      style={{ display: "flex", flexDirection: "column", gap: 20 }}
    >
      {/* ============== Identity (top of page) ============== */}
      <IdentityCard identity={record.identity} mode={mode} onEdit={() => setModal("identity")} />

      {/* ============== Past Medical History ============== */}
      <Section
        title="Past medical history"
        subtitle="Active chronic conditions clinicians need to know about"
        count={record.pmh.length}
        mode={mode}
        onAdd={() => setModal("pmh")}
      >
        {record.pmh.map(c => (
          <ConditionRow
            key={c.id}
            item={c}
            mode={mode}
            onToggle={() => {
              togglePmhPublic(c.id);
              togglePrivacyToast(c.name, !c.public);
            }}
            onEdit={() => openEditPmh(c)}
            onView={() => setView({ kind: "pmh", item: c })}
          />
        ))}
      </Section>

      {/* ============== Past Surgical History ============== */}
      <Section
        title="Past surgical history"
        subtitle="Operations on record · year, hospital, complications"
        count={record.psh.length}
        mode={mode}
        onAdd={() => setModal("psh")}
      >
        {record.psh.map(s => (
          <SurgeryRow
            key={s.id}
            item={s}
            mode={mode}
            onToggle={() => {
              togglePshPublic(s.id);
              togglePrivacyToast(s.procedure, !s.public);
            }}
            onEdit={() => openEditPsh(s)}
            onView={() => setView({ kind: "psh", item: s })}
          />
        ))}
      </Section>

      {/* ============== Family History ============== */}
      <Section
        title="Family history"
        subtitle="Same conditions as past medical, plus sudden cardiac death"
        count={record.fh.length}
        mode={mode}
        onAdd={() => setModal("fh")}
      >
        {record.fh.map(f => (
          <FamilyRow
            key={f.id}
            item={f}
            mode={mode}
            onToggle={() => {
              toggleFhPublic(f.id);
              togglePrivacyToast(f.condition, !f.public);
            }}
            onEdit={() => openEditFh(f)}
            onView={() => setView({ kind: "fh", item: f })}
          />
        ))}
      </Section>

      {/* ============== Allergies (by category) ============== */}
      <Section
        title="Allergy history"
        subtitle="Food · Drug · Plaster · Other"
        count={record.allergies.length}
        mode={mode}
        onAdd={() => setModal("allergy")}
      >
        {(["drug", "food", "plaster", "environmental", "other"] as AllergyCategory[]).map(cat => {
          const items = record.allergies.filter(a => a.category === cat);
          if (items.length === 0) return null;
          return (
            <CategoryGroup key={cat} label={ALLERGY_CATEGORY_LABEL[cat]}>
              {items.map(a => (
                <AllergyRow
                  key={a.id}
                  item={a}
                  mode={mode}
                  onToggle={() => {
                    toggleAllergyPublic(a.id);
                    togglePrivacyToast(a.substance, !a.public);
                  }}
                  onEdit={() => openEditAllergy(a)}
                  onView={() => setView({ kind: "allergy", item: a })}
                />
              ))}
            </CategoryGroup>
          );
        })}
      </Section>

      {/* ============== Drugs (by category) ============== */}
      <Section
        title="Drug history"
        subtitle="Prescription · OTC · Ayurvedic / traditional · Recent"
        count={record.drugs.length}
        mode={mode}
        onAdd={() => setModal("drug")}
      >
        {(["prescription", "otc", "ayurvedic", "recent"] as DrugCategory[]).map(cat => {
          const items = record.drugs.filter(d => d.category === cat);
          if (items.length === 0) return null;
          return (
            <CategoryGroup key={cat} label={DRUG_CATEGORY_LABEL[cat]}>
              {items.map(d => (
                <DrugRow
                  key={d.id}
                  item={d}
                  mode={mode}
                  onToggle={() => {
                    toggleDrugPublic(d.id);
                    togglePrivacyToast(d.name, !d.public);
                  }}
                  onEdit={() => openEditDrug(d)}
                  onView={() => setView({ kind: "drug", item: d })}
                />
              ))}
            </CategoryGroup>
          );
        })}
      </Section>

      {/* ============== Social ============== */}
      {record.social && (
        <SocialCard
          social={record.social}
          mode={mode}
          onEdit={(k) => editToast(k)}
          onToggle={(key) => {
            toggleSocialPublic(key);
            togglePrivacyToast(key, true);
          }}
          onView={(key) => setView({ kind: `social-${key}` as
            "social-smoking" | "social-alcohol" | "social-occupation" | "social-diet" })}
        />
      )}

      {/* ============== Immunization ============== */}
      {record.immunization && (
        <ImmunizationCard
          imm={record.immunization}
          mode={mode}
          onEdit={(k) => editToast(k)}
          onToggle={(key) => {
            toggleImmunizationPublic(key);
            togglePrivacyToast(key, true);
          }}
          onView={(key) => {
            const map = {
              epiComplete: "imm-epi",
              bcg: "imm-bcg",
              tetanusLast: "imm-tetanus",
              covid: "imm-covid",
            } as const;
            setView({ kind: map[key] });
          }}
        />
      )}

      {/* ============== Emergency contact ============== */}
      <Section
        title="Emergency contact"
        subtitle="Who responders should call if your card is scanned"
        count={1}
        mode={mode}
      >
        <ContactRow
          contact={record.emergencyContact}
          mode={mode}
          onToggle={() => {
            toggleContactPublic();
            togglePrivacyToast(record.emergencyContact.name, !record.emergencyContact.public);
          }}
          onEdit={() => editToast(record.emergencyContact.name)}
          onView={() => setView({ kind: "contact" })}
        />
      </Section>

      {/* ============== Footer meta ============== */}
      <footer
        style={{
          fontSize: "var(--t-meta)",
          color: "var(--ink-3)",
          fontFamily: "var(--font-mono)",
          textAlign: "center",
          paddingTop: "var(--space-2)",
        }}
      >
        Last updated {record.updatedAt}
        {record.updatedBy ? ` · ${record.updatedBy}` : ""}
      </footer>

      {/* Print styles — hide topbar/sidebar, expand layout */}
      <style>{`
        @media print {
          .app-topbar, .app-sidebar, .app-menu-btn,
          .app-page-header-actions { display: none !important; }
          .medical-history-print { padding: 0 !important; }
          body { background: white !important; }
        }
      `}</style>

      {/* ============== Modals ============== */}
      <EditIdentityModal open={modal === "identity"} onClose={() => setModal(null)} />
      <AddPmhModal
        open={modal === "pmh" || edit?.kind === "pmh"}
        onClose={() => { setModal(null); closeEdit(); }}
        seed={edit?.kind === "pmh" ? edit.seed : undefined}
        editId={edit?.kind === "pmh" ? edit.id : undefined}
        onDelete={edit?.kind === "pmh" ? () => { deletePmh(edit.id); toast({ title: "Condition deleted", tone: "success", icon: "trash" }); } : undefined}
      />
      <AddPshModal
        open={modal === "psh" || edit?.kind === "psh"}
        onClose={() => { setModal(null); closeEdit(); }}
        seed={edit?.kind === "psh" ? edit.seed : undefined}
        editId={edit?.kind === "psh" ? edit.id : undefined}
        onDelete={edit?.kind === "psh" ? () => { deletePsh(edit.id); toast({ title: "Surgery deleted", tone: "success", icon: "trash" }); } : undefined}
      />
      <AddFhModal
        open={modal === "fh" || edit?.kind === "fh"}
        onClose={() => { setModal(null); closeEdit(); }}
        seed={edit?.kind === "fh" ? edit.seed : undefined}
        editId={edit?.kind === "fh" ? edit.id : undefined}
        onDelete={edit?.kind === "fh" ? () => { deleteFh(edit.id); toast({ title: "Family record deleted", tone: "success", icon: "trash" }); } : undefined}
      />
      <AddAllergyHistoryModal
        open={modal === "allergy" || edit?.kind === "allergy"}
        onClose={() => { setModal(null); closeEdit(); }}
        seed={edit?.kind === "allergy" ? edit.seed : undefined}
        editId={edit?.kind === "allergy" ? edit.id : undefined}
        onDelete={edit?.kind === "allergy" ? () => { deleteAllergy(edit.id); toast({ title: "Allergy deleted", tone: "success", icon: "trash" }); } : undefined}
      />
      <AddDrugHistoryModal
        open={modal === "drug" || edit?.kind === "drug"}
        onClose={() => { setModal(null); closeEdit(); }}
        seed={edit?.kind === "drug" ? edit.seed : undefined}
        editId={edit?.kind === "drug" ? edit.id : undefined}
        onDelete={edit?.kind === "drug" ? () => { deleteDrug(edit.id); toast({ title: "Drug deleted", tone: "success", icon: "trash" }); } : undefined}
      />
      <ScanRecordWizard open={modal === "scan"}   onClose={() => setModal(null)} />

      {/* ── Detail view modals — PMH + Drug ── */}
      {view?.kind === "pmh" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={view.item.name}
          subtitle="Active condition"
          titleMeta={view.item.shortName}
          icon="activity"
          iconBg="var(--mint)"
          iconColor="var(--mint-ink)"
          source={view.item.source}
          sourceName={view.item.sourceName}
          recordedAt={view.item.recordedAt}
          attachment={view.item.attachment}
          onEdit={() => {
            setView(null);
            openEditPmh(view.item);
          }}
        >
          <DetailField label="Diagnosed" value={view.item.diagnosedYear ? `${view.item.diagnosedYear}` : undefined} mono />
          <DetailField label="Control" value={view.item.control ? view.item.control.charAt(0).toUpperCase() + view.item.control.slice(1) : undefined} />
          <DetailField label="Episodes" value={view.item.episodes != null ? `${view.item.episodes} on record` : undefined} mono />
          <DetailField label="Notes" value={view.item.details} />
        </RecordDetailModal>
      )}

      {view?.kind === "drug" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={view.item.name}
          subtitle={
            view.item.category === "prescription" ? "Prescription"
            : view.item.category === "ayurvedic" ? "Ayurvedic"
            : view.item.category === "otc" ? "Over the counter"
            : "Recent medication"
          }
          titleMeta={view.item.dose}
          icon="pill"
          iconBg={view.item.category === "ayurvedic" ? "var(--mint)" : "var(--sky)"}
          iconColor={view.item.category === "ayurvedic" ? "var(--mint-ink)" : "var(--sky-ink)"}
          source={view.item.source}
          sourceName={view.item.sourceName}
          recordedAt={view.item.recordedAt}
          attachment={view.item.attachment}
          onEdit={() => {
            setView(null);
            openEditDrug(view.item);
          }}
        >
          <DetailField label="Frequency" value={view.item.frequency} />
          <DetailField label="For" value={view.item.reason} />
          <DetailField label="Since" value={view.item.since} mono />
          <DetailField label="Prescriber" value={view.item.prescriber} />
          <DetailField label="Pharmacy" value={view.item.pharmacy} />
          <DetailField label="Practitioner" value={view.item.practitioner} />
          <DetailField
            label="Supply"
            value={
              view.item.daysLeft != null
                ? `${view.item.daysLeft} days left · ${view.item.pillsRemaining ?? 0} pills · ${view.item.refillsLeft ?? 0} refills`
                : undefined
            }
            mono
          />
        </RecordDetailModal>
      )}

      {view?.kind === "psh" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={view.item.procedure}
          subtitle="Past surgery"
          titleMeta={view.item.year ? String(view.item.year) : undefined}
          icon="hospital"
          iconBg="var(--lilac)"
          iconColor="var(--lilac-ink)"
          source={view.item.source}
          sourceName={view.item.sourceName}
          recordedAt={view.item.recordedAt}
          attachment={view.item.attachment}
          onEdit={() => {
            setView(null);
            openEditPsh(view.item);
          }}
        >
          <DetailField label="Year" value={view.item.year != null ? String(view.item.year) : undefined} mono />
          <DetailField label="Hospital" value={view.item.hospital} />
          <DetailField label="Complications" value={view.item.complications} />
          <DetailField label="Notes" value={view.item.notes} />
        </RecordDetailModal>
      )}

      {view?.kind === "fh" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={view.item.condition}
          subtitle="Family history"
          titleMeta={view.item.ageAtEvent != null ? `age ${view.item.ageAtEvent}` : undefined}
          icon="user"
          iconBg="var(--mint)"
          iconColor="var(--mint-ink)"
          source={view.item.source}
          sourceName={view.item.sourceName}
          recordedAt={view.item.recordedAt}
          attachment={view.item.attachment}
          onEdit={() => {
            setView(null);
            openEditFh(view.item);
          }}
        >
          <DetailField label="Relation" value={view.item.relation} />
          <DetailField label="Age at event" value={view.item.ageAtEvent != null ? `${view.item.ageAtEvent}` : undefined} mono />
          <DetailField label="Notes" value={view.item.notes} />
        </RecordDetailModal>
      )}

      {view?.kind === "allergy" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={view.item.substance}
          subtitle={`${view.item.severity[0].toUpperCase()}${view.item.severity.slice(1)} ${view.item.category} allergy`}
          icon={ALLERGY_META[view.item.category].icon}
          iconBg={ALLERGY_META[view.item.category].bg}
          iconColor={ALLERGY_META[view.item.category].ink}
          source={view.item.source}
          sourceName={view.item.sourceName}
          recordedAt={view.item.recordedAt}
          attachment={view.item.attachment}
          onEdit={() => {
            setView(null);
            openEditAllergy(view.item);
          }}
        >
          <DetailField label="Substance" value={view.item.substance} />
          <DetailField label="Reaction" value={view.item.reaction} />
          <DetailField label="Severity" value={`${view.item.severity[0].toUpperCase()}${view.item.severity.slice(1)}`} />
          <DetailField label="Category" value={ALLERGY_CATEGORY_LABEL[view.item.category]} />
          <DetailField label="Notes" value={view.item.notes} />
        </RecordDetailModal>
      )}

      {/* ── Social history detail modals ────────────────────────── */}
      {view?.kind === "social-smoking" && record.social?.smoking && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="Smoking"
          subtitle="Social history"
          titleMeta={record.social.smoking.status}
          icon="alert"
          iconBg="var(--canvas-warm)"
          iconColor="var(--ink-2)"
          source={record.social.smoking.source}
          sourceName={record.social.smoking.sourceName}
          recordedAt={record.social.smoking.recordedAt}
          attachment={record.social.smoking.attachment}
        >
          <DetailField label="Status" value={record.social.smoking.status} />
          <DetailField label="Pack-years" value={record.social.smoking.packYears != null ? `${record.social.smoking.packYears}` : undefined} mono />
          <DetailField label="Quit year" value={record.social.smoking.quitYear != null ? `${record.social.smoking.quitYear}` : undefined} mono />
        </RecordDetailModal>
      )}

      {view?.kind === "social-alcohol" && record.social?.alcohol && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="Alcohol"
          subtitle="Social history"
          titleMeta={record.social.alcohol.status}
          icon="alert"
          iconBg="var(--canvas-warm)"
          iconColor="var(--ink-2)"
          source={record.social.alcohol.source}
          sourceName={record.social.alcohol.sourceName}
          recordedAt={record.social.alcohol.recordedAt}
          attachment={record.social.alcohol.attachment}
        >
          <DetailField label="Status" value={record.social.alcohol.status} />
          <DetailField label="Units" value={record.social.alcohol.units} />
        </RecordDetailModal>
      )}

      {view?.kind === "social-occupation" && record.social?.occupation && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="Occupation"
          subtitle="Social history"
          icon="user"
          iconBg="var(--lilac)"
          iconColor="var(--lilac-ink)"
          source={record.social.occupation.source}
          sourceName={record.social.occupation.sourceName}
          recordedAt={record.social.occupation.recordedAt}
          attachment={record.social.occupation.attachment}
        >
          <DetailField label="Title" value={record.social.occupation.title} />
        </RecordDetailModal>
      )}

      {view?.kind === "social-diet" && record.social?.diet && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="Diet"
          subtitle="Social history"
          titleMeta={record.social.diet.type}
          icon="layers"
          iconBg="var(--mint)"
          iconColor="var(--mint-ink)"
          source={record.social.diet.source}
          sourceName={record.social.diet.sourceName}
          recordedAt={record.social.diet.recordedAt}
          attachment={record.social.diet.attachment}
        >
          <DetailField label="Type" value={record.social.diet.type} />
          <DetailField label="Restrictions" value={record.social.diet.restrictions} />
        </RecordDetailModal>
      )}

      {/* ── Immunization detail modals ──────────────────────────── */}
      {view?.kind === "imm-epi" && record.immunization?.epiComplete && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="EPI complete"
          subtitle="Immunization"
          icon="shield"
          iconBg="var(--mint)"
          iconColor="var(--mint-ink)"
          source={record.immunization.epiComplete.source}
          sourceName={record.immunization.epiComplete.sourceName}
          recordedAt={record.immunization.epiComplete.recordedAt}
          attachment={record.immunization.epiComplete.attachment}
        >
          <DetailField label="Status" value={record.immunization.epiComplete.value ? "Complete" : "Incomplete"} />
        </RecordDetailModal>
      )}

      {view?.kind === "imm-bcg" && record.immunization?.bcg && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="BCG"
          subtitle="Immunization"
          titleMeta={record.immunization.bcg.year ? String(record.immunization.bcg.year) : undefined}
          icon="syringe"
          iconBg="var(--sky)"
          iconColor="var(--sky-ink)"
          source={record.immunization.bcg.source}
          sourceName={record.immunization.bcg.sourceName}
          recordedAt={record.immunization.bcg.recordedAt}
          attachment={record.immunization.bcg.attachment}
        >
          <DetailField label="Scar present" value={record.immunization.bcg.value ? "Yes" : "No"} />
          <DetailField label="Year" value={record.immunization.bcg.year != null ? `${record.immunization.bcg.year}` : undefined} mono />
        </RecordDetailModal>
      )}

      {view?.kind === "imm-tetanus" && record.immunization?.tetanusLast && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="Tetanus"
          subtitle="Immunization"
          titleMeta={String(record.immunization.tetanusLast.year)}
          icon="syringe"
          iconBg="var(--butter)"
          iconColor="var(--butter-ink)"
          source={record.immunization.tetanusLast.source}
          sourceName={record.immunization.tetanusLast.sourceName}
          recordedAt={record.immunization.tetanusLast.recordedAt}
          attachment={record.immunization.tetanusLast.attachment}
        >
          <DetailField label="Last dose" value={`${record.immunization.tetanusLast.year}`} mono />
        </RecordDetailModal>
      )}

      {view?.kind === "imm-covid" && record.immunization?.covid && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title="COVID-19"
          subtitle="Immunization"
          titleMeta={`${record.immunization.covid.doses} doses`}
          icon="syringe"
          iconBg="var(--lilac)"
          iconColor="var(--lilac-ink)"
          source={record.immunization.covid.source}
          sourceName={record.immunization.covid.sourceName}
          recordedAt={record.immunization.covid.recordedAt}
          attachment={record.immunization.covid.attachment}
        >
          <DetailField label="Doses" value={`${record.immunization.covid.doses}`} mono />
          <DetailField label="Last dose" value={record.immunization.covid.lastDose} mono />
        </RecordDetailModal>
      )}

      {/* ── Emergency contact detail modal ──────────────────────── */}
      {view?.kind === "contact" && (
        <RecordDetailModal
          open
          onClose={() => setView(null)}
          title={record.emergencyContact.name}
          subtitle="Emergency contact"
          titleMeta={record.emergencyContact.relation}
          icon="phone"
          iconBg="var(--emergency-bg)"
          iconColor="var(--emergency)"
          source={record.emergencyContact.source}
          sourceName={record.emergencyContact.sourceName}
          recordedAt={record.emergencyContact.recordedAt}
          attachment={record.emergencyContact.attachment}
        >
          <DetailField label="Relation" value={record.emergencyContact.relation} />
          <DetailField label="Phone" value={record.emergencyContact.phone} mono />
        </RecordDetailModal>
      )}
    </div>
  );
}

// =====================================================================
// Sub-components
// =====================================================================

function Section({
  title,
  subtitle,
  count,
  mode: _mode,
  onAdd,
  children,
}: {
  title: string;
  subtitle?: string;
  count?: number;
  mode: MedicalHistoryMode;
  onAdd?: () => void;
  children: ReactNode;
}) {
  // Detect whether the section actually has any visible rows. Callers often
  // pass `null` (e.g. `items.length === 0 ? null : <Group/>`), and we want to
  // collapse the rows wrapper + show a "No data" placeholder when so.
  // Children.toArray already strips null/false/undefined and assigns keys.
  const filteredChildren = Children.toArray(children);
  const hasChildren = filteredChildren.length > 0;

  // Compose the secondary line under the title. Match the inspiration's
  // "value or 'No data'" pattern: when empty, fall through to placeholder.
  let summary: string | undefined = subtitle;
  if (count != null) {
    const countText = `${count} ${count === 1 ? "entry" : "entries"}`;
    summary = subtitle ? `${countText} · ${subtitle}` : countText;
  }

  return (
    <section style={card}>
      <header
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: hasChildren ? 20 : 16,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={sectionTitle}>{title}</h2>
          {summary && <p style={sectionSummary}>{summary}</p>}
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            style={addButton}
            aria-label={`Add to ${title}`}
          >
            <Icon name="plus" size={12} sw={2.2} />
            Add
          </button>
        )}
      </header>
      {hasChildren ? (
        <div className="health-section-rows">{filteredChildren}</div>
      ) : (
        <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>
          No data
        </p>
      )}
    </section>
  );
}

function CategoryGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p
        style={{
          margin: 0,
          padding: "20px 0 8px",
          fontFamily: "var(--font-display)",
          fontSize: 11,
          fontWeight: 600,
          color: "var(--ink-3)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </p>
      <div className="health-section-rows">{children}</div>
    </div>
  );
}

function PrivacyChip({ isPublic, onClick }: { isPublic: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPublic ? "Make private" : "Make public"}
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
        cursor: "pointer",
        transition: "background var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={isPublic ? "globe" : "lock"} size={10} />
      {isPublic ? "Public" : "Private"}
    </button>
  );
}

function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Edit"
      style={{
        width: 28,
        height: 28,
        borderRadius: 999,
        background: "var(--canvas-sunk)",
        border: "none",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        color: "var(--ink-2)",
      }}
    >
      <Icon name="edit" size={12} />
    </button>
  );
}

function ItemShell({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  isPublic,
  onToggle,
  onEdit,
  onView,
  hasAttachment,
  source,
  sourceName,
  trailing,
}: {
  icon: IconName;
  iconBg: string;
  iconColor: string;
  title: ReactNode;
  subtitle?: ReactNode;
  mode?: MedicalHistoryMode;
  isPublic: boolean;
  onToggle: () => void;
  onEdit?: () => void;
  /** When provided, renders an eye icon that opens the detail modal. */
  onView?: () => void;
  /** Decorates the view button with a small dot if this row has an attachment. */
  hasAttachment?: boolean;
  /** Provenance — drives the small corner badge on the row icon. */
  source?: RecordSource;
  sourceName?: string;
  trailing?: ReactNode;
}) {
  return (
    <article className="health-item-card">
      <div
        className="health-item-icon"
        style={{
          background: iconBg,
          color: iconColor,
          position: "relative",
          overflow: "visible",
        }}
        title={sourceTitle(source, sourceName)}
      >
        <Icon name={icon} size={16} sw={1.9} />
        <SourceCornerBadge source={source} />
      </div>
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
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 13,
              color: "var(--ink-2)",
              marginTop: 4,
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </div>
        )}
        {trailing}
      </div>
      <div
        style={{
          display: "flex",
          gap: 6,
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <PrivacyChip isPublic={isPublic} onClick={onToggle} />
        {onView && <ViewButton onClick={onView} hasAttachment={hasAttachment} />}
        {onEdit && <EditButton onClick={onEdit} />}
      </div>
    </article>
  );
}

/* Tooltip-friendly label for the corner badge (no visible text). */
function sourceTitle(source: RecordSource | undefined, sourceName: string | undefined) {
  if (!source) return undefined;
  if (source === "patient") return sourceName ? `Added by you · ${sourceName}` : "Added by you";
  return sourceName ? `From ${sourceName}` : "Hospital record";
}

/* Small circular badge anchored to the bottom-right of the row icon.
   - Hospital / clinician → sky badge with hospital icon
   - Patient              → mint badge with user icon
   Sits visually like a status pip on a chat avatar — no label. */
function SourceCornerBadge({ source }: { source?: RecordSource }) {
  if (!source) return null;
  const isHospital = source === "hospital" || source === "clinician";
  const palette = isHospital
    ? { bg: "var(--sky)", ink: "var(--sky-ink)", icon: "hospital" as IconName }
    : { bg: "var(--mint)", ink: "var(--mint-ink)", icon: "user" as IconName };
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        right: -4,
        bottom: -4,
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: palette.bg,
        color: palette.ink,
        display: "grid",
        placeItems: "center",
        boxShadow: "0 0 0 2px var(--surface)",
      }}
    >
      <Icon name={palette.icon} size={9} sw={2.2} />
    </span>
  );
}

function ViewButton({ onClick, hasAttachment }: { onClick: () => void; hasAttachment?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="View details"
      style={{
        position: "relative",
        width: 28,
        height: 28,
        borderRadius: 999,
        background: "var(--canvas-sunk)",
        border: "none",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        color: "var(--ink-2)",
      }}
    >
      <Icon name="eye" size={12} />
      {hasAttachment && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 3,
            right: 3,
            width: 6,
            height: 6,
            borderRadius: 999,
            background: "var(--emergency)",
            border: "1.5px solid var(--surface)",
          }}
        />
      )}
    </button>
  );
}

// ------ Identity ------
function IdentityCard({
  identity,
  mode: _mode,
  onEdit,
}: {
  identity: PatientIdentity;
  mode: MedicalHistoryMode;
  onEdit: () => void;
}) {
  const record = useMedicalHistory();
  const privacy = record.identityPrivacy ?? DEFAULT_IDENTITY_PRIVACY;

  // Right-column detail rows — icon + label + value + per-field privacy.
  // Blood lives here too, treated identically to NIC/DOB/etc.
  interface Detail {
    field: IdentityField;
    icon: IconName;
    label: string;
    value: string | undefined;
    mono?: boolean;
  }
  const details: Detail[] = [
    { field: "nic",       icon: "id",       label: "NIC",           value: identity.nic, mono: true },
    { field: "blood",     icon: "flask",    label: "Blood group",   value: identity.blood },
    { field: "dob",       icon: "calendar", label: "Date of birth", value: identity.dob },
    { field: "age",       icon: "user",     label: "Age",           value: identity.age != null ? `${identity.age} yrs` : undefined },
    { field: "languages", icon: "globe",    label: "Languages",     value: identity.languages?.join(", ") },
    { field: "address",   icon: "pin",      label: "Address",       value: identity.address },
  ];

  const handle = `@${identity.slug.toUpperCase()}`;

  return (
    <section style={card}>
      {/* ─── Hero row: avatar, name, handle, edit ─── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
          marginBottom: 24,
        }}
      >
        <PatientAvatar name={identity.name} size={96} variant="cool" photo={identity.photo} />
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
              {identity.name}
            </h2>
            <FieldPrivacyChip
              field="name"
              isPublic={privacy.name}
              onToggle={() => toggleIdentityFieldPublic("name")}
            />
          </div>
          <p
            style={{
              margin: "6px 0 0",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              color: "var(--ink-2)",
              letterSpacing: "0.04em",
            }}
          >
            {handle} · {identity.stamp}
          </p>
        </div>
        <button
          onClick={onEdit}
          aria-label="Edit identity"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 999,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--ink-1)",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Icon name="edit" size={12} sw={2.2} /> Edit Profile
        </button>
      </header>

      {/* ─── Detail grid — modern card-per-field layout ─── */}
      <h3
        style={{
          margin: "0 0 12px",
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--ink-3)",
        }}
      >
        Personal details
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 8,
        }}
      >
        {details
          .filter(d => d.value != null && d.value !== "")
          .map(d => (
            <IdentityDetailCard
              key={d.field}
              icon={d.icon}
              label={d.label}
              value={d.value!}
              mono={d.mono}
              isPublic={privacy[d.field]}
              onToggle={() => toggleIdentityFieldPublic(d.field)}
            />
          ))}
      </div>
    </section>
  );
}

function IdentityDetailCard({
  icon,
  label,
  value,
  mono,
  isPublic,
  onToggle,
}: {
  icon: IconName;
  label: string;
  value: string;
  mono?: boolean;
  isPublic: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className="health-item-card"
      style={{
        gridTemplateColumns: "auto minmax(0, 1fr) auto",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: "var(--canvas-sunk)",
          color: "var(--ink-2)",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icon name={icon} size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 11,
            color: "var(--ink-3)",
            marginBottom: 3,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: mono ? "var(--font-mono)" : "var(--font-display)",
            fontWeight: 600,
            fontSize: 14.5,
            color: "var(--ink-1)",
            lineHeight: 1.35,
            wordBreak: "break-word",
          }}
        >
          {value}
        </div>
      </div>
      <FieldPrivacyChip
        field={label}
        isPublic={isPublic}
        onToggle={onToggle}
      />
    </article>
  );
}

function FieldPrivacyChip({
  field,
  isPublic,
  onToggle,
}: {
  field: string;
  isPublic: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${field}: ${isPublic ? "public, click to make private" : "private, click to make public"}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 9px",
        borderRadius: 999,
        border: "none",
        background: isPublic ? "var(--healthy-bg)" : "var(--canvas-sunk)",
        color: isPublic ? "var(--healthy-ink)" : "var(--ink-2)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 11,
        cursor: "pointer",
        flexShrink: 0,
        transition: "background var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={isPublic ? "globe" : "lock"} size={9} />
      {isPublic ? "Public" : "Private"}
    </button>
  );
}

// ------ PMH ------
const PMH_ICONS: Record<ConditionRecord["code"], { icon: IconName; bg: string; ink: string }> = {
  diabetes:     { icon: "pill",     bg: "var(--sky)",          ink: "var(--sky-ink)" },
  hypertension: { icon: "activity", bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  ihd:          { icon: "activity", bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  stroke:       { icon: "alert",    bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  epilepsy:     { icon: "sparkles", bg: "var(--lilac)",        ink: "var(--lilac-ink)" },
  asthma:       { icon: "activity", bg: "var(--sky)",          ink: "var(--sky-ink)" },
  cancer:       { icon: "shield",   bg: "var(--peach)",        ink: "var(--peach-ink)" },
  ckd:          { icon: "flask",    bg: "var(--butter)",       ink: "var(--butter-ink)" },
  tb:           { icon: "flask",    bg: "var(--butter)",       ink: "var(--butter-ink)" },
  dengue:       { icon: "alert",    bg: "var(--peach)",        ink: "var(--peach-ink)" },
  thyroid:      { icon: "activity", bg: "var(--mint)",         ink: "var(--mint-ink)" },
  mentalHealth: { icon: "user",     bg: "var(--lilac)",        ink: "var(--lilac-ink)" },
  other:        { icon: "layers",   bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
};

function ConditionRow({
  item, mode, onToggle, onEdit, onView,
}: {
  item: ConditionRecord;
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  const meta = PMH_ICONS[item.code];
  const title = (
    <>
      {item.name}
      {item.shortName && (
        <span style={{ fontFamily: "var(--font-mono)", fontWeight: 500, color: "var(--ink-3)", marginLeft: 8, fontSize: 12 }}>
          {item.shortName}
        </span>
      )}
      {item.diagnosedYear && (
        <span style={{ marginLeft: 8, color: "var(--ink-3)", fontWeight: 500, fontSize: 13 }}>
          · since {item.diagnosedYear}
        </span>
      )}
      {item.control && <ControlChip control={item.control} />}
    </>
  );
  return (
    <ItemShell
      icon={meta.icon} iconBg={meta.bg} iconColor={meta.ink}
      title={title}
      subtitle={item.details}
      mode={mode}
      isPublic={item.public}
      onToggle={onToggle}
      onEdit={onEdit}
      onView={onView}
      hasAttachment={item.attachment != null}
      source={item.source}
      sourceName={item.sourceName}
      trailing={
        item.episodes != null ? (
          <div style={{ marginTop: 6, fontSize: 12.5, color: "var(--ink-2)" }}>
            <strong style={{ color: "var(--emergency)" }}>{item.episodes}</strong> recorded episodes
          </div>
        ) : null
      }
    />
  );
}

function ControlChip({ control }: { control: ConditionRecord["control"] }) {
  if (!control) return null;
  const colorMap = {
    controlled:   { bg: "var(--healthy-bg)", ink: "var(--healthy-ink)",   label: "Controlled" },
    partial:      { bg: "var(--butter)",     ink: "var(--butter-ink)",    label: "Partial" },
    uncontrolled: { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", label: "Uncontrolled" },
  } as const;
  const c = colorMap[control];
  return (
    <span
      style={{
        marginLeft: 8, padding: "2px 9px", borderRadius: 999,
        background: c.bg, color: c.ink, fontSize: 11.5, fontWeight: 600,
      }}
    >
      {c.label}
    </span>
  );
}

// ------ PSH ------
function SurgeryRow({
  item, mode, onToggle, onEdit, onView,
}: {
  item: SurgeryRecord;
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  return (
    <ItemShell
      icon="hospital" iconBg="var(--lilac)" iconColor="var(--lilac-ink)"
      title={
        <>
          {item.procedure}
          {item.year && (
            <span style={{ marginLeft: 8, color: "var(--ink-3)", fontWeight: 500, fontSize: 13 }}>
              · {item.year}
            </span>
          )}
        </>
      }
      subtitle={
        <>
          {item.hospital && <span>{item.hospital}</span>}
          {item.complications && (
            <span style={{ marginLeft: 8, color: "var(--ink-2)" }}>
              · {item.complications}
            </span>
          )}
          {item.notes && <span style={{ display: "block" }}>{item.notes}</span>}
        </>
      }
      mode={mode} isPublic={item.public} onToggle={onToggle} onEdit={onEdit}
      onView={onView}
      hasAttachment={item.attachment != null}
      source={item.source}
      sourceName={item.sourceName}
    />
  );
}

// ------ FH ------
function FamilyRow({
  item, mode, onToggle, onEdit, onView,
}: {
  item: FamilyRecord;
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  return (
    <ItemShell
      icon="user" iconBg="var(--mint)" iconColor="var(--mint-ink)"
      title={
        <>
          {item.condition}
          {item.ageAtEvent != null && (
            <span style={{ marginLeft: 8, color: "var(--emergency)", fontWeight: 600, fontSize: 13 }}>
              · age {item.ageAtEvent}
            </span>
          )}
        </>
      }
      subtitle={
        <>
          <strong style={{ color: "var(--ink-1)" }}>{item.relation}</strong>
          {item.notes && <> · {item.notes}</>}
        </>
      }
      mode={mode} isPublic={item.public} onToggle={onToggle} onEdit={onEdit}
      onView={onView}
      hasAttachment={item.attachment != null}
      source={item.source}
      sourceName={item.sourceName}
    />
  );
}

// ------ Allergy ------
const ALLERGY_CATEGORY_LABEL: Record<AllergyCategory, string> = {
  food: "Food",
  drug: "Drug",
  plaster: "Plaster",
  environmental: "Environmental",
  other: "Other",
};

const ALLERGY_META: Record<AllergyCategory, { icon: IconName; bg: string; ink: string }> = {
  food:          { icon: "sparkles", bg: "var(--butter)",       ink: "var(--butter-ink)" },
  drug:          { icon: "pill",     bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  plaster:       { icon: "shield",   bg: "var(--peach)",        ink: "var(--peach-ink)" },
  environmental: { icon: "globe",    bg: "var(--sky)",          ink: "var(--sky-ink)" },
  other:         { icon: "alert",    bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
};

function AllergyRow({
  item, mode, onToggle, onEdit, onView,
}: {
  item: AllergyRecord;
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  const meta = ALLERGY_META[item.category];
  return (
    <ItemShell
      icon={meta.icon} iconBg={meta.bg} iconColor={meta.ink}
      title={
        <>
          {item.substance}
          <SeverityPill severity={item.severity} />
        </>
      }
      subtitle={
        <>
          {item.reaction}
          {item.notes && <span style={{ display: "block" }}>{item.notes}</span>}
        </>
      }
      mode={mode} isPublic={item.public} onToggle={onToggle} onEdit={onEdit}
      onView={onView}
      hasAttachment={item.attachment != null}
      source={item.source}
      sourceName={item.sourceName}
    />
  );
}

function SeverityPill({ severity }: { severity: AllergyRecord["severity"] }) {
  const map = {
    severe:   { bg: "var(--emergency)",    ink: "var(--ink-inverse)" },
    moderate: { bg: "var(--butter)",       ink: "var(--butter-ink)" },
    mild:     { bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
  } as const;
  const m = map[severity];
  return (
    <span
      style={{
        marginLeft: 8, padding: "2px 9px", borderRadius: 999,
        background: m.bg, color: m.ink, fontSize: 11.5, fontWeight: 600,
        textTransform: "capitalize",
      }}
    >
      {severity}
    </span>
  );
}

// ------ Drugs ------
const DRUG_CATEGORY_LABEL: Record<DrugCategory, string> = {
  prescription: "Prescription",
  otc: "Over the counter",
  ayurvedic: "Ayurvedic / traditional",
  recent: "Recently taken",
};

const DRUG_META: Record<DrugCategory, { icon: IconName; bg: string; ink: string }> = {
  prescription: { icon: "pill",     bg: "var(--sky)",          ink: "var(--sky-ink)" },
  otc:          { icon: "pill",     bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
  ayurvedic:    { icon: "sparkles", bg: "var(--mint)",         ink: "var(--mint-ink)" },
  recent:       { icon: "syringe",  bg: "var(--butter)",       ink: "var(--butter-ink)" },
};

function DrugRow({
  item, mode, onToggle, onEdit, onView,
}: {
  item: DrugRecord;
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  const meta = DRUG_META[item.category];
  return (
    <ItemShell
      icon={meta.icon} iconBg={meta.bg} iconColor={meta.ink}
      title={
        <>
          {item.name}
          {item.dose && (
            <span style={{ marginLeft: 8, fontFamily: "var(--font-mono)", color: "var(--ink-2)", fontSize: 13, fontWeight: 500 }}>
              {item.dose}
            </span>
          )}
          {item.frequency && (
            <span style={{ marginLeft: 8, color: "var(--ink-3)", fontSize: 13, fontWeight: 500 }}>
              · {item.frequency}
            </span>
          )}
        </>
      }
      subtitle={
        <>
          {item.reason && <span>For {item.reason}</span>}
          {item.since && <span style={{ marginLeft: 8 }}>· since {item.since}</span>}
          {item.practitioner && <span style={{ display: "block" }}>Prescribed by {item.practitioner}</span>}
        </>
      }
      mode={mode} isPublic={item.public} onToggle={onToggle} onEdit={onEdit}
      onView={onView}
      hasAttachment={item.attachment != null}
      source={item.source}
      sourceName={item.sourceName}
    />
  );
}

// ------ Social ------
function SocialCard({
  social,
  mode,
  onToggle,
  onEdit,
  onView,
}: {
  social: SocialHistory;
  mode: MedicalHistoryMode;
  onToggle: (key: "smoking" | "alcohol" | "occupation" | "diet") => void;
  onEdit: (key: string) => void;
  onView: (key: "smoking" | "alcohol" | "occupation" | "diet") => void;
}) {
  return (
    <Section
      title="Social history"
      subtitle="Smoking · Alcohol · Occupation · Diet — clinician-relevant lifestyle context"
      mode={mode}
    >
      {social.smoking && (
        <ItemShell
          icon="alert" iconBg="var(--canvas-warm)" iconColor="var(--ink-2)"
          title={<>Smoking <span style={{ fontWeight: 500, color: "var(--ink-2)", fontSize: 13 }}>· {social.smoking.status}</span></>}
          subtitle={social.smoking.packYears ? `${social.smoking.packYears} pack-years` : undefined}
          mode={mode} isPublic={social.smoking.public}
          onToggle={() => onToggle("smoking")}
          onEdit={() => onEdit("smoking")}
          onView={() => onView("smoking")}
          hasAttachment={social.smoking.attachment != null}
          source={social.smoking.source}
          sourceName={social.smoking.sourceName}
        />
      )}
      {social.alcohol && (
        <ItemShell
          icon="alert" iconBg="var(--canvas-warm)" iconColor="var(--ink-2)"
          title={<>Alcohol <span style={{ fontWeight: 500, color: "var(--ink-2)", fontSize: 13 }}>· {social.alcohol.status}</span></>}
          subtitle={social.alcohol.units}
          mode={mode} isPublic={social.alcohol.public}
          onToggle={() => onToggle("alcohol")}
          onEdit={() => onEdit("alcohol")}
          onView={() => onView("alcohol")}
          hasAttachment={social.alcohol.attachment != null}
          source={social.alcohol.source}
          sourceName={social.alcohol.sourceName}
        />
      )}
      {social.occupation && (
        <ItemShell
          icon="user" iconBg="var(--lilac)" iconColor="var(--lilac-ink)"
          title="Occupation"
          subtitle={social.occupation.title}
          mode={mode} isPublic={social.occupation.public}
          onToggle={() => onToggle("occupation")}
          onEdit={() => onEdit("occupation")}
          onView={() => onView("occupation")}
          hasAttachment={social.occupation.attachment != null}
          source={social.occupation.source}
          sourceName={social.occupation.sourceName}
        />
      )}
      {social.diet && (
        <ItemShell
          icon="layers" iconBg="var(--mint)" iconColor="var(--mint-ink)"
          title={<>Diet <span style={{ fontWeight: 500, color: "var(--ink-2)", fontSize: 13 }}>· {social.diet.type}</span></>}
          subtitle={social.diet.restrictions}
          mode={mode} isPublic={social.diet.public}
          onToggle={() => onToggle("diet")}
          onEdit={() => onEdit("diet")}
          onView={() => onView("diet")}
          hasAttachment={social.diet.attachment != null}
          source={social.diet.source}
          sourceName={social.diet.sourceName}
        />
      )}
    </Section>
  );
}

// ------ Immunization ------
function ImmunizationCard({
  imm,
  mode,
  onToggle,
  onEdit,
  onView,
}: {
  imm: Immunization;
  mode: MedicalHistoryMode;
  onToggle: (key: "epiComplete" | "bcg" | "tetanusLast" | "covid") => void;
  onEdit: (key: string) => void;
  onView: (key: "epiComplete" | "bcg" | "tetanusLast" | "covid") => void;
}) {
  return (
    <Section title="Immunization" subtitle="Sri Lanka EPI baseline" mode={mode}>
      {imm.epiComplete && (
        <ItemShell
          icon="shield" iconBg="var(--mint)" iconColor="var(--mint-ink)"
          title="EPI complete"
          subtitle={imm.epiComplete.value ? "All childhood doses received" : "Incomplete — review with clinician"}
          mode={mode} isPublic={imm.epiComplete.public}
          onToggle={() => onToggle("epiComplete")}
          onEdit={() => onEdit("epiComplete")}
          onView={() => onView("epiComplete")}
          hasAttachment={imm.epiComplete.attachment != null}
          source={imm.epiComplete.source}
          sourceName={imm.epiComplete.sourceName}
        />
      )}
      {imm.bcg && (
        <ItemShell
          icon="syringe" iconBg="var(--sky)" iconColor="var(--sky-ink)"
          title="BCG"
          subtitle={imm.bcg.value ? `Scar present${imm.bcg.year ? ` · ${imm.bcg.year}` : ""}` : "No scar"}
          mode={mode} isPublic={imm.bcg.public}
          onToggle={() => onToggle("bcg")}
          onEdit={() => onEdit("bcg")}
          onView={() => onView("bcg")}
          hasAttachment={imm.bcg.attachment != null}
          source={imm.bcg.source}
          sourceName={imm.bcg.sourceName}
        />
      )}
      {imm.tetanusLast && (
        <ItemShell
          icon="syringe" iconBg="var(--butter)" iconColor="var(--butter-ink)"
          title="Tetanus"
          subtitle={`Last dose ${imm.tetanusLast.year}`}
          mode={mode} isPublic={imm.tetanusLast.public}
          onToggle={() => onToggle("tetanusLast")}
          onEdit={() => onEdit("tetanusLast")}
          onView={() => onView("tetanusLast")}
          hasAttachment={imm.tetanusLast.attachment != null}
          source={imm.tetanusLast.source}
          sourceName={imm.tetanusLast.sourceName}
        />
      )}
      {imm.covid && (
        <ItemShell
          icon="syringe" iconBg="var(--lilac)" iconColor="var(--lilac-ink)"
          title="COVID-19"
          subtitle={`${imm.covid.doses} doses${imm.covid.lastDose ? ` · last ${imm.covid.lastDose}` : ""}`}
          mode={mode} isPublic={imm.covid.public}
          onToggle={() => onToggle("covid")}
          onEdit={() => onEdit("covid")}
          onView={() => onView("covid")}
          hasAttachment={imm.covid.attachment != null}
          source={imm.covid.source}
          sourceName={imm.covid.sourceName}
        />
      )}
    </Section>
  );
}

// ------ Emergency contact ------
function ContactRow({
  contact, mode, onToggle, onEdit, onView,
}: {
  contact: MedicalHistory["emergencyContact"];
  mode: MedicalHistoryMode;
  onToggle: () => void;
  onEdit: () => void;
  onView: () => void;
}) {
  return (
    <ItemShell
      icon="phone" iconBg="var(--emergency-bg)" iconColor="var(--emergency)"
      title={<>{contact.name} <span style={{ fontWeight: 500, color: "var(--ink-2)" }}>· {contact.relation}</span></>}
      subtitle={contact.phone}
      mode={mode} isPublic={contact.public} onToggle={onToggle} onEdit={onEdit}
      onView={onView}
      hasAttachment={contact.attachment != null}
      source={contact.source}
      sourceName={contact.sourceName}
    />
  );
}
