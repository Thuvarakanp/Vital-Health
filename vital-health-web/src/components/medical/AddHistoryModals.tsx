"use client";

import { useEffect, useState } from "react";
import {
  Field,
  Modal,
  Select,
  TextInput,
  useToast,
} from "@/components/dashboard/feedback";
import {
  addAllergy,
  addDrug,
  addFh,
  addPmh,
  addPsh,
  updateAllergy,
  updateDrug,
  updateFh,
  updatePmh,
  updatePsh,
  updateIdentity,
  useMedicalHistory,
} from "@/lib/medical-history-store";
import type {
  AllergyCategory,
  AllergyRecord,
  BloodType,
  ConditionRecord,
  Control,
  DrugCategory,
  DrugRecord,
  FamilyRecord,
  PatientIdentity,
  PmhCode,
  Severity,
  SurgeryRecord,
} from "@/lib/medical-history";

// =====================================================================
// Shared seed types — pre-filled by the scan-wizard's stub OCR.
// Every field is optional; modals open with these defaults if provided.
// =====================================================================
export interface PmhSeed { code?: PmhCode; name?: string; details?: string; diagnosedYear?: number; control?: Control; public?: boolean }
export interface PshSeed { procedure?: string; year?: number; hospital?: string; complications?: string; public?: boolean }
export interface FhSeed { condition?: string; relation?: string; ageAtEvent?: number; notes?: string; public?: boolean }
export interface AllergySeed { category?: AllergyCategory; substance?: string; reaction?: string; severity?: Severity; notes?: string; public?: boolean }
export interface DrugSeed { category?: DrugCategory; name?: string; dose?: string; frequency?: string; reason?: string; practitioner?: string; public?: boolean }

// =====================================================================
// PRIVACY radio — shared between modals
// =====================================================================
function PrivacyRadio({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Field label="Visibility" hint="Public items show on your card. Private stays behind your passcode.">
      <div style={{ display: "flex", gap: 8 }}>
        <PrivacyOption isActive={value} onClick={() => onChange(true)} label="Public" />
        <PrivacyOption isActive={!value} onClick={() => onChange(false)} label="Private" />
      </div>
    </Field>
  );
}

function PrivacyOption({
  isActive,
  onClick,
  label,
}: {
  isActive: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        flex: 1,
        padding: "10px 12px",
        borderRadius: "var(--r-md)",
        border: isActive ? "1px solid var(--emergency)" : "1px solid var(--border-strong)",
        background: isActive ? "var(--emergency-bg)" : "var(--surface)",
        color: isActive ? "var(--emergency-ink)" : "var(--ink-1)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: "var(--t-label)",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

// =====================================================================
// PMH — chronic conditions
// =====================================================================
const PMH_OPTIONS: Array<{ code: PmhCode; name: string; shortName?: string }> = [
  { code: "diabetes",     name: "Diabetes",            shortName: "DM" },
  { code: "hypertension", name: "Hypertension",        shortName: "HT" },
  { code: "ihd",          name: "Ischaemic heart disease", shortName: "IHD" },
  { code: "stroke",       name: "Stroke / CVA",        shortName: "CVA" },
  { code: "epilepsy",     name: "Epilepsy" },
  { code: "asthma",       name: "Bronchial asthma",    shortName: "BA" },
  { code: "cancer",       name: "Cancer" },
  { code: "ckd",          name: "Chronic kidney disease", shortName: "CKD" },
  { code: "tb",           name: "Tuberculosis",        shortName: "TB" },
  { code: "dengue",       name: "Dengue fever",        shortName: "DF" },
  { code: "thyroid",      name: "Thyroid disorder" },
  { code: "mentalHealth", name: "Mental health" },
  { code: "other",        name: "Other (free text)" },
];

export function AddPmhModal({
  open, onClose, seed, editId, onDelete,
}: {
  open: boolean;
  onClose: () => void;
  seed?: PmhSeed;
  editId?: string;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const isEditing = !!editId;
  const [code, setCode] = useState<PmhCode>(seed?.code ?? "diabetes");
  const [name, setName] = useState(seed?.name ?? "");
  const [year, setYear] = useState<string>(seed?.diagnosedYear?.toString() ?? "");
  const [control, setControl] = useState<Control>(seed?.control ?? "controlled");
  const [details, setDetails] = useState(seed?.details ?? "");
  const [isPublic, setIsPublic] = useState(seed?.public ?? true);

  useEffect(() => {
    if (open && seed) {
      if (seed.code) setCode(seed.code);
      if (seed.name) setName(seed.name);
      if (seed.diagnosedYear) setYear(seed.diagnosedYear.toString());
      if (seed.control) setControl(seed.control);
      if (seed.details) setDetails(seed.details);
      if (seed.public != null) setIsPublic(seed.public);
    }
  }, [open, seed]);

  const option = PMH_OPTIONS.find(o => o.code === code);

  const submit = () => {
    const displayName = name.trim() || option?.name || "Untitled condition";
    const yearNum = year.trim() ? parseInt(year, 10) : undefined;
    const payload = {
      code,
      name: displayName,
      shortName: option?.shortName,
      diagnosedYear: Number.isFinite(yearNum) ? yearNum : undefined,
      control,
      details: details.trim() || undefined,
      public: isPublic,
    };
    if (isEditing && editId) {
      updatePmh(editId, payload);
    } else {
      addPmh(payload);
    }
    toast({
      title: `${displayName} ${isEditing ? "updated" : "added"}`,
      description: "Visible in your medical history.",
      tone: "success",
      icon: "activity",
    });
    if (!isEditing) reset();
    onClose();
  };

  const reset = () => {
    setCode("diabetes"); setName(""); setYear("");
    setControl("controlled"); setDetails(""); setIsPublic(true);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit past medical condition" : "Add past medical condition"}
      description="Sri Lankan history format — pick a common condition or free-text."
      primaryAction={{ label: isEditing ? "Save changes" : "Add condition", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      dangerAction={isEditing && onDelete ? { label: "Delete", onClick: () => { onDelete(); onClose(); } } : undefined}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Condition">
          <Select value={code} onChange={e => setCode(e.target.value as PmhCode)}>
            {PMH_OPTIONS.map(o => (
              <option key={o.code} value={o.code}>{o.name}</option>
            ))}
          </Select>
        </Field>
        {code === "other" && (
          <Field label="Condition name">
            <TextInput
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Sarcoidosis"
              autoFocus
            />
          </Field>
        )}
        <Field label="Diagnosed (year)" hint="Optional. Helps clinicians judge duration.">
          <TextInput
            value={year}
            onChange={e => setYear(e.target.value)}
            placeholder="2021"
            inputMode="numeric"
            maxLength={4}
          />
        </Field>
        <Field label="Current control">
          <Select value={control} onChange={e => setControl(e.target.value as Control)}>
            <option value="controlled">Controlled</option>
            <option value="partial">Partial</option>
            <option value="uncontrolled">Uncontrolled</option>
          </Select>
        </Field>
        <Field label="Details" hint="Treatment, dose, last value, complications.">
          <TextInput
            value={details}
            onChange={e => setDetails(e.target.value)}
            placeholder="On Metformin 500 mg BD. HbA1c 6.4%."
          />
        </Field>
        <PrivacyRadio value={isPublic} onChange={setIsPublic} />
      </div>
    </Modal>
  );
}

// =====================================================================
// PSH — surgeries
// =====================================================================
export function AddPshModal({
  open, onClose, seed, editId, onDelete,
}: {
  open: boolean;
  onClose: () => void;
  seed?: PshSeed;
  editId?: string;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const isEditing = !!editId;
  const [procedure, setProcedure] = useState(seed?.procedure ?? "");
  const [year, setYear] = useState(seed?.year?.toString() ?? "");
  const [hospital, setHospital] = useState(seed?.hospital ?? "");
  const [complications, setComplications] = useState(seed?.complications ?? "");
  const [isPublic, setIsPublic] = useState(seed?.public ?? false);

  useEffect(() => {
    if (open && seed) {
      if (seed.procedure) setProcedure(seed.procedure);
      if (seed.year) setYear(seed.year.toString());
      if (seed.hospital) setHospital(seed.hospital);
      if (seed.complications) setComplications(seed.complications);
      if (seed.public != null) setIsPublic(seed.public);
    }
  }, [open, seed]);

  const submit = () => {
    if (!procedure.trim()) {
      toast({ title: "Procedure required", tone: "warning", icon: "alert" });
      return;
    }
    const yearNum = year.trim() ? parseInt(year, 10) : undefined;
    const payload = {
      procedure: procedure.trim(),
      year: Number.isFinite(yearNum) ? yearNum : undefined,
      hospital: hospital.trim() || undefined,
      complications: complications.trim() || undefined,
      public: isPublic,
    };
    if (isEditing && editId) updatePsh(editId, payload);
    else addPsh(payload);
    toast({ title: `${procedure.trim()} ${isEditing ? "updated" : "added"}`, tone: "success", icon: "hospital" });
    if (!isEditing) {
      setProcedure(""); setYear(""); setHospital(""); setComplications(""); setIsPublic(false);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit past surgery" : "Add past surgery"}
      primaryAction={{ label: isEditing ? "Save changes" : "Add surgery", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      dangerAction={isEditing && onDelete ? { label: "Delete", onClick: () => { onDelete(); onClose(); } } : undefined}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Procedure">
          <TextInput value={procedure} onChange={e => setProcedure(e.target.value)} placeholder="Appendicectomy" autoFocus />
        </Field>
        <Field label="Year">
          <TextInput value={year} onChange={e => setYear(e.target.value)} placeholder="2018" inputMode="numeric" maxLength={4} />
        </Field>
        <Field label="Hospital" hint="Where it was done.">
          <TextInput value={hospital} onChange={e => setHospital(e.target.value)} placeholder="Apollo Hospital, Colombo" />
        </Field>
        <Field label="Complications" hint="Leave blank if uneventful.">
          <TextInput value={complications} onChange={e => setComplications(e.target.value)} placeholder="None" />
        </Field>
        <PrivacyRadio value={isPublic} onChange={setIsPublic} />
      </div>
    </Modal>
  );
}

// =====================================================================
// Family history
// =====================================================================
const FH_CONDITIONS = [
  "Diabetes",
  "Hypertension",
  "Ischaemic heart disease",
  "Stroke",
  "Cancer",
  "Sudden cardiac death",
  "Mental health",
  "Other",
];

const FH_RELATIONS = [
  "Father", "Mother",
  "Brother", "Sister",
  "Paternal grandfather", "Paternal grandmother",
  "Maternal grandfather", "Maternal grandmother",
  "Paternal uncle", "Paternal aunt",
  "Maternal uncle", "Maternal aunt",
  "Other",
];

export function AddFhModal({
  open, onClose, seed, editId, onDelete,
}: {
  open: boolean;
  onClose: () => void;
  seed?: FhSeed;
  editId?: string;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const isEditing = !!editId;
  const [condition, setCondition] = useState(seed?.condition ?? "Diabetes");
  const [relation, setRelation] = useState(seed?.relation ?? "Father");
  const [ageAtEvent, setAgeAtEvent] = useState(seed?.ageAtEvent?.toString() ?? "");
  const [notes, setNotes] = useState(seed?.notes ?? "");
  const [isPublic, setIsPublic] = useState(seed?.public ?? true);

  useEffect(() => {
    if (open && seed) {
      if (seed.condition) setCondition(seed.condition);
      if (seed.relation) setRelation(seed.relation);
      if (seed.ageAtEvent) setAgeAtEvent(seed.ageAtEvent.toString());
      if (seed.notes) setNotes(seed.notes);
      if (seed.public != null) setIsPublic(seed.public);
    }
  }, [open, seed]);

  const submit = () => {
    const ageNum = ageAtEvent.trim() ? parseInt(ageAtEvent, 10) : undefined;
    const payload = {
      condition: condition.trim(),
      relation: relation.trim(),
      ageAtEvent: Number.isFinite(ageNum) ? ageNum : undefined,
      notes: notes.trim() || undefined,
      public: isPublic,
    };
    if (isEditing && editId) updateFh(editId, payload);
    else addFh(payload);
    toast({ title: `${condition} (${relation}) ${isEditing ? "updated" : "added"}`, tone: "success", icon: "user" });
    if (!isEditing) {
      setCondition("Diabetes"); setRelation("Father"); setAgeAtEvent(""); setNotes(""); setIsPublic(true);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit family history" : "Add family history"}
      description="Same conditions as past medical, plus sudden cardiac death."
      primaryAction={{ label: isEditing ? "Save changes" : "Add", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      dangerAction={isEditing && onDelete ? { label: "Delete", onClick: () => { onDelete(); onClose(); } } : undefined}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Condition">
          <Select value={condition} onChange={e => setCondition(e.target.value)}>
            {FH_CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </Select>
        </Field>
        <Field label="Relation">
          <Select value={relation} onChange={e => setRelation(e.target.value)}>
            {FH_RELATIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </Select>
        </Field>
        <Field label="Age at event" hint="For sudden cardiac death — age at death is clinically important.">
          <TextInput value={ageAtEvent} onChange={e => setAgeAtEvent(e.target.value)} placeholder="62" inputMode="numeric" maxLength={3} />
        </Field>
        <Field label="Notes">
          <TextInput value={notes} onChange={e => setNotes(e.target.value)} placeholder="No known prior cardiac diagnosis." />
        </Field>
        <PrivacyRadio value={isPublic} onChange={setIsPublic} />
      </div>
    </Modal>
  );
}

// =====================================================================
// Allergy
// =====================================================================
const AL_CATEGORIES: Array<{ value: AllergyCategory; label: string }> = [
  { value: "drug",          label: "Drug" },
  { value: "food",          label: "Food" },
  { value: "plaster",       label: "Plaster (adhesive)" },
  { value: "environmental", label: "Environmental" },
  { value: "other",         label: "Other" },
];

export function AddAllergyHistoryModal({
  open, onClose, seed, editId, onDelete,
}: {
  open: boolean;
  onClose: () => void;
  seed?: AllergySeed;
  editId?: string;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const isEditing = !!editId;
  const [category, setCategory] = useState<AllergyCategory>(seed?.category ?? "drug");
  const [substance, setSubstance] = useState(seed?.substance ?? "");
  const [reaction, setReaction] = useState(seed?.reaction ?? "");
  const [severity, setSeverity] = useState<Severity>(seed?.severity ?? "moderate");
  const [notes, setNotes] = useState(seed?.notes ?? "");
  const [isPublic, setIsPublic] = useState(seed?.public ?? true);

  useEffect(() => {
    if (open && seed) {
      if (seed.category) setCategory(seed.category);
      if (seed.substance) setSubstance(seed.substance);
      if (seed.reaction) setReaction(seed.reaction);
      if (seed.severity) setSeverity(seed.severity);
      if (seed.notes) setNotes(seed.notes);
      if (seed.public != null) setIsPublic(seed.public);
    }
  }, [open, seed]);

  const submit = () => {
    if (!substance.trim()) {
      toast({ title: "Substance required", tone: "warning", icon: "alert" });
      return;
    }
    const payload = {
      category,
      substance: substance.trim(),
      reaction: reaction.trim() || "Not specified",
      severity,
      notes: notes.trim() || undefined,
      public: isPublic,
    };
    if (isEditing && editId) updateAllergy(editId, payload);
    else addAllergy(payload);
    toast({
      title: `${substance.trim()} (${category}) ${isEditing ? "updated" : "added"}`,
      description: `${severity} severity`,
      tone: "success",
      icon: "alert",
    });
    if (!isEditing) {
      setCategory("drug"); setSubstance(""); setReaction(""); setSeverity("moderate"); setNotes(""); setIsPublic(true);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit allergy" : "Add allergy"}
      description="Food, drug, or plaster — the three doctor categories. Severe drug allergies always pop on emergency cards."
      primaryAction={{ label: isEditing ? "Save changes" : "Add allergy", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      dangerAction={isEditing && onDelete ? { label: "Delete", onClick: () => { onDelete(); onClose(); } } : undefined}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Category">
          <Select value={category} onChange={e => setCategory(e.target.value as AllergyCategory)}>
            {AL_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </Select>
        </Field>
        <Field label="Substance">
          <TextInput
            value={substance}
            onChange={e => setSubstance(e.target.value)}
            placeholder={category === "drug" ? "Penicillin" : category === "food" ? "Peanuts" : "Adhesive plaster"}
            autoFocus
          />
        </Field>
        <Field label="Reaction" hint="Plain language. Add the technical term beside it.">
          <TextInput
            value={reaction}
            onChange={e => setReaction(e.target.value)}
            placeholder="Anaphylaxis (severe reaction)"
          />
        </Field>
        <Field label="Severity">
          <Select value={severity} onChange={e => setSeverity(e.target.value as Severity)}>
            <option value="mild">Mild</option>
            <option value="moderate">Moderate</option>
            <option value="severe">Severe</option>
          </Select>
        </Field>
        <Field label="Notes">
          <TextInput value={notes} onChange={e => setNotes(e.target.value)} placeholder="Avoid all β-lactams." />
        </Field>
        <PrivacyRadio value={isPublic} onChange={setIsPublic} />
      </div>
    </Modal>
  );
}

// =====================================================================
// Drug
// =====================================================================
const DRUG_CATEGORIES: Array<{ value: DrugCategory; label: string }> = [
  { value: "prescription", label: "Prescription" },
  { value: "otc",          label: "Over the counter" },
  { value: "ayurvedic",    label: "Ayurvedic / traditional" },
  { value: "recent",       label: "Recently taken" },
];

export function AddDrugHistoryModal({
  open, onClose, seed, editId, onDelete,
}: {
  open: boolean;
  onClose: () => void;
  seed?: DrugSeed;
  editId?: string;
  onDelete?: () => void;
}) {
  const { toast } = useToast();
  const isEditing = !!editId;
  const [category, setCategory] = useState<DrugCategory>(seed?.category ?? "prescription");
  const [name, setName] = useState(seed?.name ?? "");
  const [dose, setDose] = useState(seed?.dose ?? "");
  const [frequency, setFrequency] = useState(seed?.frequency ?? "");
  const [reason, setReason] = useState(seed?.reason ?? "");
  const [practitioner, setPractitioner] = useState(seed?.practitioner ?? "");
  const [isPublic, setIsPublic] = useState(seed?.public ?? true);

  useEffect(() => {
    if (open && seed) {
      if (seed.category) setCategory(seed.category);
      if (seed.name) setName(seed.name);
      if (seed.dose) setDose(seed.dose);
      if (seed.frequency) setFrequency(seed.frequency);
      if (seed.reason) setReason(seed.reason);
      if (seed.practitioner) setPractitioner(seed.practitioner);
      if (seed.public != null) setIsPublic(seed.public);
    }
  }, [open, seed]);

  const submit = () => {
    if (!name.trim()) {
      toast({ title: "Drug name required", tone: "warning", icon: "alert" });
      return;
    }
    const payload = {
      category,
      name: name.trim(),
      dose: dose.trim() || undefined,
      frequency: frequency.trim() || undefined,
      reason: reason.trim() || undefined,
      practitioner: category === "ayurvedic" && practitioner.trim() ? practitioner.trim() : undefined,
      public: isPublic,
    };
    if (isEditing && editId) updateDrug(editId, payload);
    else addDrug(payload);
    toast({ title: `${name.trim()} ${isEditing ? "updated" : "added"}`, tone: "success", icon: "pill" });
    if (!isEditing) {
      setCategory("prescription"); setName(""); setDose(""); setFrequency(""); setReason(""); setPractitioner(""); setIsPublic(true);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit drug" : "Add drug"}
      description="Includes Ayurvedic / traditional medicine — please record everything you take."
      primaryAction={{ label: isEditing ? "Save changes" : "Add drug", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
      dangerAction={isEditing && onDelete ? { label: "Delete", onClick: () => { onDelete(); onClose(); } } : undefined}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Category">
          <Select value={category} onChange={e => setCategory(e.target.value as DrugCategory)}>
            {DRUG_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </Select>
        </Field>
        <Field label="Name">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={category === "ayurvedic" ? "Triphala churna" : "Metformin"}
            autoFocus
          />
        </Field>
        <Field label="Dose">
          <TextInput value={dose} onChange={e => setDose(e.target.value)} placeholder="500 mg" />
        </Field>
        <Field label="Frequency">
          <TextInput value={frequency} onChange={e => setFrequency(e.target.value)} placeholder="BD (after meals)" />
        </Field>
        <Field label="Reason / indication">
          <TextInput value={reason} onChange={e => setReason(e.target.value)} placeholder="T2DM" />
        </Field>
        {category === "ayurvedic" && (
          <Field label="Practitioner" hint="Who prescribed / sold it.">
            <TextInput
              value={practitioner}
              onChange={e => setPractitioner(e.target.value)}
              placeholder="Local Ayurvedic vaidya, Colombo 04"
            />
          </Field>
        )}
        <PrivacyRadio value={isPublic} onChange={setIsPublic} />
      </div>
    </Modal>
  );
}

// =====================================================================
// Edit identity — name, NIC, blood, languages, religion, etc.
// =====================================================================
const BLOOD_TYPES: BloodType[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function EditIdentityModal({
  open, onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const id = record.identity;

  const [name, setName] = useState(id.name);
  const [nic, setNic] = useState(id.nic ?? "");
  const [dob, setDob] = useState(id.dob ?? "");
  const [age, setAge] = useState<string>(id.age?.toString() ?? "");
  const [sex, setSex] = useState<PatientIdentity["sex"]>(id.sex);
  const [blood, setBlood] = useState<BloodType>(id.blood);
  const [organDonor, setOrganDonor] = useState(id.organDonor ?? false);
  const [languages, setLanguages] = useState((id.languages ?? []).join(", "));
  const [religion, setReligion] = useState(id.religion ?? "");
  const [address, setAddress] = useState(id.address ?? "");

  // Sync form state with store when modal re-opens
  useEffect(() => {
    if (open) {
      setName(id.name);
      setNic(id.nic ?? "");
      setDob(id.dob ?? "");
      setAge(id.age?.toString() ?? "");
      setSex(id.sex);
      setBlood(id.blood);
      setOrganDonor(id.organDonor ?? false);
      setLanguages((id.languages ?? []).join(", "));
      setReligion(id.religion ?? "");
      setAddress(id.address ?? "");
    }
  }, [open, id]);

  const submit = () => {
    if (!name.trim()) {
      toast({ title: "Name required", tone: "warning", icon: "alert" });
      return;
    }
    const ageNum = age.trim() ? parseInt(age, 10) : undefined;
    const langArr = languages
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);

    updateIdentity({
      name: name.trim(),
      nic: nic.trim() || undefined,
      dob: dob.trim() || undefined,
      age: Number.isFinite(ageNum) ? ageNum : undefined,
      sex,
      blood,
      organDonor,
      languages: langArr.length > 0 ? langArr : undefined,
      religion: religion.trim() || undefined,
      address: address.trim() || undefined,
    });
    toast({
      title: "Identity updated",
      description: "Your card preview reflects the new details.",
      tone: "success",
      icon: "user",
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit identity"
      description="The details that appear on your card. NIC, languages, and religion help Sri Lankan ER staff."
      primaryAction={{ label: "Save", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Full name">
          <TextInput value={name} onChange={e => setName(e.target.value)} placeholder="Vithuran G." autoFocus />
        </Field>
        <Field label="NIC" hint="Sri Lankan National Identity Card.">
          <TextInput value={nic} onChange={e => setNic(e.target.value)} placeholder="924220812V" />
        </Field>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <Field label="Date of birth">
            <TextInput
              type="date"
              value={dob}
              onChange={e => setDob(e.target.value)}
            />
          </Field>
          <Field label="Age">
            <TextInput
              value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="32"
              inputMode="numeric"
              maxLength={3}
            />
          </Field>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <Field label="Sex">
            <Select value={sex} onChange={e => setSex(e.target.value as PatientIdentity["sex"])}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </Field>
          <Field label="Blood type">
            <Select value={blood} onChange={e => setBlood(e.target.value as BloodType)}>
              {BLOOD_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
            </Select>
          </Field>
        </div>
        <Field label="Languages" hint="Comma-separated. ER staff see this and pick a language to attempt first.">
          <TextInput
            value={languages}
            onChange={e => setLanguages(e.target.value)}
            placeholder="English, Tamil, Sinhala"
          />
        </Field>
        <Field label="Religion" hint="Affects consent rules around blood products and organ donation.">
          <TextInput value={religion} onChange={e => setReligion(e.target.value)} placeholder="Hindu" />
        </Field>
        <Field label="Address">
          <TextInput value={address} onChange={e => setAddress(e.target.value)} placeholder="Wellawatte, Colombo 06" />
        </Field>
        <Field label="Organ donor">
          <div style={{ display: "flex", gap: 8 }}>
            <PrivacyOption isActive={organDonor} onClick={() => setOrganDonor(true)} label="Yes" />
            <PrivacyOption isActive={!organDonor} onClick={() => setOrganDonor(false)} label="No" />
          </div>
        </Field>
      </div>
    </Modal>
  );
}
