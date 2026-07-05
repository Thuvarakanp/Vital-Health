/* =============================================================
   Medical history — typed schema + default record
   Source of truth for the patient's medical record.
   Consumed by:
     - /dashboard → MedicalHistoryView (patient toggles public/private)
     - /admin     → MedicalHistoryView (clinician edits content)
     - /c/[slug]  → public emergency profile (reads public items)

   Schema follows the Sri Lankan clinical history format:
     Past Medical History (PMH), Past Surgical History (PSH),
     Family History (FH), Allergy History, Drug History,
     Social History, Immunization.
   ============================================================= */

export type BloodType =
  | "A+" | "A-" | "B+" | "B-"
  | "AB+" | "AB-" | "O+" | "O-";

export type Severity = "mild" | "moderate" | "severe";
export type Control = "controlled" | "partial" | "uncontrolled";

/** Every record carries its own public/private flag. */
export interface Privacy { public: boolean }

/* ============================================================
   Provenance & attachments — common shape across record types.
   Drives the detail-view UI: what gets shown, what can be deleted,
   and which actions the patient is allowed to take.
   ============================================================ */
export type RecordSource = "patient" | "hospital" | "clinician";

export interface RecordProvenance {
  /** Who added this row. Defaults to "patient" if missing. */
  source?: RecordSource;
  /** Display name of the source (e.g. "Asiri Central · Colombo 10"). */
  sourceName?: string;
  /** ISO-ish date string for when the row was recorded. */
  recordedAt?: string;
}

export interface RecordAttachment {
  /** image = png/jpg upload (prescription photo); pdf = hospital doc. */
  kind: "image" | "pdf";
  /** Stable label shown above the preview. */
  label: string;
  /** Asset URL — placeholder string for MVP demo. */
  url?: string;
  /** Approximate size for the preview meta line. */
  size?: string;
}

// ============================================================
// Patient identity
// ============================================================
export interface PatientIdentity {
  slug: string;
  name: string;
  /** Sri Lankan National Identity Card — universal SL identifier. */
  nic?: string;
  dob?: string;
  age?: number;
  sex: "Male" | "Female" | "Other";
  blood: BloodType;
  organDonor?: boolean;
  /** Languages spoken — paramedics need to know which to attempt first. */
  languages?: string[];
  /** Religion is clinically relevant for blood / organ consent. */
  religion?: string;
  address?: string;
  /** "Vithuran G." identifier shown on the QR card. */
  stamp: string;
  /** Profile photo URL — falls back to monogram if missing or fails to load. */
  photo?: string;
}

// ============================================================
// Past Medical History (PMH) — chronic conditions
// Sri Lankan endemic conditions called out explicitly so the
// clinician picker can offer them as a first-class choice.
// ============================================================
export type PmhCode =
  | "diabetes"
  | "hypertension"
  | "ihd"           // ischaemic heart disease
  | "stroke"        // CVA — common SL comorbidity with HT + DM
  | "epilepsy"
  | "asthma"
  | "cancer"
  | "ckd"           // chronic kidney disease — SL has world-leading CKDu rates
  | "tb"            // tuberculosis — still endemic
  | "dengue"        // endemic in SL; multiple episodes raise haemorrhagic risk
  | "thyroid"
  | "mentalHealth"
  | "other";

export interface ConditionRecord extends Privacy, RecordProvenance {
  id: string;
  code: PmhCode;
  /** Human name (e.g. "Type 2 Diabetes"). */
  name: string;
  /** Short code shown in chips (e.g. "T2DM", "HT"). */
  shortName?: string;
  diagnosedYear?: number;
  control?: Control;
  /** Free-text notes: type, stage, complications, current management. */
  details?: string;
  /** For dengue: total recorded episodes (clinically meaningful). */
  episodes?: number;
  /** Discharge summary, imaging, or scanned prescription. */
  attachment?: RecordAttachment;
}

// ============================================================
// Past Surgical History (PSH)
// ============================================================
export interface SurgeryRecord extends Privacy, RecordProvenance {
  id: string;
  procedure: string;
  year?: number;
  hospital?: string;
  complications?: string;
  notes?: string;
  /** Operative report, discharge note, or scar photo. */
  attachment?: RecordAttachment;
}

// ============================================================
// Family History (FH) — same conditions as PMH + sudden cardiac death
// ============================================================
export interface FamilyRecord extends Privacy, RecordProvenance {
  id: string;
  condition: string;          // free text (or matches PmhCode names)
  relation: string;           // "Father", "Maternal uncle", etc.
  /** For sudden cardiac death: age at death. */
  ageAtEvent?: number;
  notes?: string;
  /** Optional supporting attachment — genetics report, family-tree doc. */
  attachment?: RecordAttachment;
}

// ============================================================
// Allergy History — three clinical categories
// ============================================================
export type AllergyCategory =
  | "food"
  | "drug"
  | "plaster"           // adhesive plaster — common cause of skin reaction
  | "environmental"
  | "other";

export interface AllergyRecord extends Privacy, RecordProvenance {
  id: string;
  category: AllergyCategory;
  substance: string;
  reaction: string;
  severity: Severity;
  notes?: string;
  /** Skin-test photo, allergy panel PDF, ER discharge from a reaction. */
  attachment?: RecordAttachment;
}

// ============================================================
// Drug History — including Ayurvedic / traditional medicines
// (Sri Lankan patients frequently take these alongside Western drugs
// and often don't volunteer the information.)
// ============================================================
export type DrugCategory =
  | "prescription"
  | "otc"
  | "ayurvedic"        // SL: very common, ask explicitly
  | "recent";          // taken in last 2 weeks, no longer continuing

export interface DrugRecord extends Privacy, RecordProvenance {
  id: string;
  category: DrugCategory;
  name: string;
  dose?: string;
  frequency?: string;
  reason?: string;
  since?: string;
  /** For ayurvedic: practitioner / source. */
  practitioner?: string;

  // ---- Optional supply tracking — for the Medications tab. Populated for
  // active prescriptions; left undefined for ad-hoc OTC / Ayurvedic / past.
  prescriber?: string;
  pharmacy?: string;
  daysLeft?: number;
  pillsRemaining?: number;
  refillsLeft?: number;

  /** Scanned prescription image (patient upload) or e-Rx PDF (hospital push). */
  attachment?: RecordAttachment;
}

// ============================================================
// Lab results — populated by Apollo Diagnostics push or manual upload.
// Each row is a single value (HbA1c = 5.8% on 12 Oct) so we can filter
// + group flexibly. A future LabReport groups multiple LabResults by
// upload bundle, but per-value is fine for MVP.
// ============================================================
export type LabStatus = "normal" | "watch" | "low" | "high";

export interface LabResult extends Privacy {
  id: string;
  name: string;        // e.g. "HbA1c"
  value: string;       // "5.8"
  unit: string;        // "%"
  ref: string;         // "<6.0"
  status: LabStatus;
  date: string;        // "12 Oct 2026"
  source: string;      // "Apollo Diagnostics"
  category: string;    // "Metabolic", "Lipid", "Renal", "Endocrine", "Nutrition", "Hematology"
}

// ============================================================
// Provenance bundle — any sub-record can carry source + proof.
// Used by Social, Immunization, and Contact entries so every row
// in the Health profile (other than identity) has a source tag.
// ============================================================
type ProvenanceBundle = RecordProvenance & { attachment?: RecordAttachment };

// ============================================================
// Social History (SL-relevant)
// ============================================================
export interface SocialHistory {
  smoking?: {
    status: "never" | "ex" | "current";
    packYears?: number;
    quitYear?: number;
  } & Privacy & ProvenanceBundle;
  alcohol?: {
    status: "never" | "social" | "regular" | "former";
    units?: string;
  } & Privacy & ProvenanceBundle;
  occupation?: { title: string } & Privacy & ProvenanceBundle;
  diet?: { type: string; restrictions?: string } & Privacy & ProvenanceBundle;
}

// ============================================================
// Immunization (SL EPI baseline)
// ============================================================
export interface Immunization {
  epiComplete?: { value: boolean } & Privacy & ProvenanceBundle;
  bcg?: { value: boolean; year?: number } & Privacy & ProvenanceBundle;
  tetanusLast?: { year: number } & Privacy & ProvenanceBundle;
  covid?: { doses: number; lastDose?: string } & Privacy & ProvenanceBundle;
}

// ============================================================
// Emergency contact
// ============================================================
export interface ContactRecord extends Privacy, ProvenanceBundle {
  name: string;
  relation: string;
  phone: string;
  initials: string;
}

// ============================================================
// Identity privacy — per-field visibility on the public profile.
// Defaults are clinically pragmatic: anything the ER actually
// needs (name, blood, age, languages, religion, organ donor)
// defaults to public; identifiers + non-clinical fields default
// to private. Patient can flip any field in Health profile.
// ============================================================
export type IdentityField =
  | "name"
  | "nic"
  | "dob"
  | "age"
  | "sex"
  | "blood"
  | "organDonor"
  | "languages"
  | "religion"
  | "address";

export type IdentityPrivacy = Record<IdentityField, boolean>;

export const DEFAULT_IDENTITY_PRIVACY: IdentityPrivacy = {
  name: true,        // ER needs to know who the patient is
  blood: true,       // life-saving in a transfusion
  age: true,         // affects dosing
  sex: true,         // medically relevant
  organDonor: true,  // organ-recovery decision
  languages: true,   // paramedic communication
  religion: true,    // consent for blood / organ donation
  nic: false,        // identifier — keep private by default
  dob: false,        // age is enough; DOB is more sensitive
  address: false,    // not medically relevant for emergency
};

// ============================================================
// Top-level
// ============================================================
export interface MedicalHistory {
  identity: PatientIdentity;
  /** Per-field visibility for identity. Defaults applied if absent. */
  identityPrivacy: IdentityPrivacy;
  pmh: ConditionRecord[];
  psh: SurgeryRecord[];
  fh: FamilyRecord[];
  allergies: AllergyRecord[];
  drugs: DrugRecord[];
  labs: LabResult[];
  social?: SocialHistory;
  immunization?: Immunization;
  emergencyContact: ContactRecord;
  updatedAt: string;
  updatedBy?: string;
}

// =====================================================================
// Default record — Vithuran G. (the demo patient)
// Realistic Sri Lankan profile: T2DM + HT + 2× dengue episodes,
// appendectomy, family CAD + SCD, drug + plaster allergies,
// Western + Ayurvedic drugs, Buddhist vegetarian, EPI complete.
// =====================================================================
export const DEFAULT_HISTORY: MedicalHistory = {
  identity: {
    slug: "vthrn",
    name: "Vithuran G.",
    nic: "924220812V",
    dob: "1992-08-08",
    age: 32,
    sex: "Male",
    blood: "A+",
    organDonor: true,
    languages: ["English", "Tamil", "Sinhala"],
    religion: "Hindu",
    address: "Wellawatte, Colombo 06",
    stamp: "VTL · VTHRN · v3.5",
    photo: "/patient-avatar.jpg",
  },
  identityPrivacy: DEFAULT_IDENTITY_PRIVACY,

  pmh: [
    {
      id: "pmh-1",
      code: "hypertension",
      name: "Hypertension",
      shortName: "HT",
      diagnosedYear: 2021,
      control: "controlled",
      details: "On Amlodipine 5 mg OD. Last BP 128/82.",
      public: true,
      source: "hospital",
      sourceName: "Asiri Central · Colombo 10",
      recordedAt: "12 Oct 2026",
      attachment: { kind: "pdf", label: "Discharge summary · Asiri Central", size: "412 KB" },
    },
    {
      id: "pmh-2",
      code: "diabetes",
      name: "Type 2 Diabetes",
      shortName: "T2DM",
      diagnosedYear: 2021,
      control: "controlled",
      details: "Diet + Metformin 500 mg BD. Last HbA1c 6.4%.",
      public: true,
      source: "hospital",
      sourceName: "Lanka Hospital · Colombo 05",
      recordedAt: "8 Oct 2026",
      attachment: { kind: "pdf", label: "Endocrinology consult · Dr. R. Menon", size: "284 KB" },
    },
    {
      id: "pmh-3",
      code: "dengue",
      name: "Dengue fever",
      shortName: "DF",
      details: "Two prior episodes — 2019, 2023. Both without warning signs.",
      episodes: 2,
      public: true,
      source: "patient",
      sourceName: "Self-reported · phone upload",
      recordedAt: "Added by patient · 14 Sep 2023",
      attachment: { kind: "image", label: "NS1 antigen rapid test · 2023 episode", size: "1.1 MB" },
    },
  ],

  psh: [
    {
      id: "psh-1",
      procedure: "Appendicectomy",
      year: 2018,
      hospital: "Apollo Hospital, Colombo",
      complications: "None",
      public: false,
      source: "hospital",
      sourceName: "Apollo Hospital · Colombo 03",
      recordedAt: "14 May 2018",
      attachment: { kind: "pdf", label: "Operative report · Apollo Hospital", size: "568 KB" },
    },
    {
      id: "psh-2",
      procedure: "Right knee arthroscopy",
      year: 2022,
      hospital: "Asiri Central, Colombo",
      complications: "None",
      public: false,
      source: "hospital",
      sourceName: "Asiri Central · Colombo 10",
      recordedAt: "9 Jul 2022",
      attachment: { kind: "image", label: "Arthroscopy scope photo", size: "2.4 MB" },
    },
  ],

  fh: [
    {
      id: "fh-1",
      condition: "Sudden cardiac death",
      relation: "Maternal grandfather",
      ageAtEvent: 62,
      notes: "No known prior cardiac diagnosis.",
      public: true,
      source: "patient",
      sourceName: "Self-reported · family interview",
      recordedAt: "Added by patient · 2 Jan 2024",
      attachment: { kind: "image", label: "Family tree sketch · phone upload", size: "1.0 MB" },
    },
    {
      id: "fh-2",
      condition: "Type 2 Diabetes + Hypertension",
      relation: "Father",
      notes: "Diagnosed in his 50s. Both controlled.",
      public: true,
      source: "hospital",
      sourceName: "Asiri Central · Family screening",
      recordedAt: "12 Oct 2026",
      attachment: { kind: "pdf", label: "Family history intake form", size: "188 KB" },
    },
    {
      id: "fh-3",
      condition: "Breast cancer",
      relation: "Mother",
      notes: "Diagnosed 2019, currently in remission post-surgery.",
      public: false,
      source: "hospital",
      sourceName: "Asiri Surgical · Colombo 05",
      recordedAt: "22 Aug 2019",
      attachment: { kind: "pdf", label: "Oncology summary · Dr. S. Wijesinghe", size: "496 KB" },
    },
  ],

  allergies: [
    {
      id: "al-1",
      category: "drug",
      substance: "Penicillin",
      reaction: "Anaphylaxis — needs epinephrine on contact.",
      severity: "severe",
      notes: "Avoid all β-lactams.",
      public: true,
      source: "hospital",
      sourceName: "Lanka Hospital · ED notes",
      recordedAt: "3 Jun 2019",
      attachment: { kind: "pdf", label: "ED discharge · anaphylaxis episode", size: "412 KB" },
    },
    {
      id: "al-2",
      category: "drug",
      substance: "Aspirin",
      reaction: "GI bleed, 2023.",
      severity: "moderate",
      public: true,
      source: "hospital",
      sourceName: "Nawaloka Hospital · Colombo 02",
      recordedAt: "18 Mar 2023",
      attachment: { kind: "pdf", label: "Gastroenterology consult note", size: "276 KB" },
    },
    {
      id: "al-3",
      category: "food",
      substance: "Peanuts",
      reaction: "Lip swelling, urticaria. No anaphylaxis history.",
      severity: "mild",
      public: true,
      source: "patient",
      sourceName: "Self-reported · phone upload",
      recordedAt: "Added by patient · 4 Feb 2024",
      attachment: { kind: "image", label: "Reaction photo · lip swelling", size: "1.8 MB" },
    },
    {
      id: "al-4",
      category: "plaster",
      substance: "Adhesive plaster",
      reaction: "Contact dermatitis after 24 h of wear.",
      severity: "mild",
      notes: "Use paper tape instead.",
      public: true,
      source: "patient",
      sourceName: "Self-reported · phone upload",
      recordedAt: "Added by patient · 12 Aug 2024",
      attachment: { kind: "image", label: "Forearm rash photo · 24h post-removal", size: "1.4 MB" },
    },
  ],

  drugs: [
    {
      id: "dr-1",
      category: "prescription",
      name: "Metformin",
      dose: "500 mg",
      frequency: "BD (after meals)",
      reason: "T2DM",
      since: "2021",
      prescriber: "Dr. K. Iyer",
      pharmacy: "Apollo Pharmacy · Colombo 06",
      daysLeft: 4,
      pillsRemaining: 8,
      refillsLeft: 1,
      public: true,
      source: "hospital",
      sourceName: "Lanka Hospital · e-Rx push",
      recordedAt: "8 Oct 2026",
      attachment: { kind: "pdf", label: "e-Prescription · Dr. K. Iyer", size: "96 KB" },
    },
    {
      id: "dr-2",
      category: "prescription",
      name: "Amlodipine",
      dose: "5 mg",
      frequency: "OD (morning)",
      reason: "Hypertension",
      since: "2021",
      prescriber: "Dr. K. Iyer",
      pharmacy: "Apollo Pharmacy · Colombo 06",
      daysLeft: 18,
      pillsRemaining: 18,
      refillsLeft: 3,
      public: true,
      source: "patient",
      sourceName: "Scanned prescription",
      recordedAt: "Added by patient · 22 Sep 2026",
      attachment: { kind: "image", label: "Prescription scan · Dr. K. Iyer", size: "1.6 MB" },
    },
    {
      id: "dr-3",
      category: "ayurvedic",
      name: "Triphala churna",
      dose: "1 tsp",
      frequency: "OD (bedtime)",
      reason: "Digestion",
      since: "2024",
      practitioner: "Local Ayurvedic vaidya, Colombo 04",
      public: true,
      source: "patient",
      sourceName: "Photo of label",
      recordedAt: "Added by patient",
      attachment: { kind: "image", label: "Pill bottle label · phone upload", size: "1.2 MB" },
    },
    {
      id: "dr-4",
      category: "otc",
      name: "Paracetamol",
      dose: "500 mg",
      frequency: "PRN for headache",
      public: false,
      source: "patient",
      sourceName: "Self-reported",
      recordedAt: "Added by patient · 5 May 2026",
      attachment: { kind: "image", label: "Box photo · purchased at Cargills", size: "0.9 MB" },
    },
  ],

  labs: [
    { id: "lab-1",  name: "HbA1c",             value: "5.8",  unit: "%",      ref: "<6.0",      status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Metabolic",  public: false },
    { id: "lab-2",  name: "Fasting glucose",   value: "112",  unit: "mg/dL",  ref: "<100",      status: "watch",  date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Metabolic",  public: false },
    { id: "lab-3",  name: "Total cholesterol", value: "182",  unit: "mg/dL",  ref: "<200",      status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Lipid",      public: false },
    { id: "lab-4",  name: "LDL cholesterol",   value: "108",  unit: "mg/dL",  ref: "<100",      status: "watch",  date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Lipid",      public: false },
    { id: "lab-5",  name: "HDL cholesterol",   value: "58",   unit: "mg/dL",  ref: ">40",       status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Lipid",      public: false },
    { id: "lab-6",  name: "Triglycerides",     value: "138",  unit: "mg/dL",  ref: "<150",      status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Lipid",      public: false },
    { id: "lab-7",  name: "Creatinine",        value: "0.9",  unit: "mg/dL",  ref: "0.7–1.3",   status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Renal",      public: false },
    { id: "lab-8",  name: "eGFR",              value: "98",   unit: "mL/min", ref: ">60",       status: "normal", date: "12 Oct 2026", source: "Apollo Diagnostics", category: "Renal",      public: false },
    { id: "lab-9",  name: "TSH",               value: "2.1",  unit: "mIU/L",  ref: "0.4–4.0",   status: "normal", date: "8 Oct 2026",  source: "Apollo Diagnostics", category: "Endocrine",  public: false },
    { id: "lab-10", name: "Vitamin D",         value: "22",   unit: "ng/mL",  ref: "30–100",    status: "low",    date: "28 Sep 2026", source: "Apollo Diagnostics", category: "Nutrition",  public: false },
    { id: "lab-11", name: "Vitamin B12",       value: "412",  unit: "pg/mL",  ref: "200–900",   status: "normal", date: "28 Sep 2026", source: "Apollo Diagnostics", category: "Nutrition",  public: false },
    { id: "lab-12", name: "Hemoglobin",        value: "14.6", unit: "g/dL",   ref: "13.5–17.5", status: "normal", date: "28 Sep 2026", source: "Apollo Diagnostics", category: "Hematology", public: false },
  ],

  social: {
    smoking: {
      status: "never",
      public: true,
      source: "patient",
      sourceName: "Self-reported",
      recordedAt: "Added by patient · 12 Mar 2024",
    },
    alcohol: {
      status: "social",
      units: "≤ 2 units / week",
      public: false,
      source: "hospital",
      sourceName: "Lanka Hospital · annual screening",
      recordedAt: "8 Oct 2026",
      attachment: { kind: "pdf", label: "Lifestyle screening form · Lanka Hospital", size: "224 KB" },
    },
    occupation: {
      title: "Software engineer",
      public: false,
      source: "patient",
      sourceName: "Self-reported",
      recordedAt: "Added by patient · 14 Jan 2024",
      attachment: { kind: "image", label: "Employee ID card · phone upload", size: "1.3 MB" },
    },
    diet: {
      type: "Vegetarian",
      restrictions: "No beef, no pork",
      public: true,
      source: "patient",
      sourceName: "Self-reported",
      recordedAt: "Added by patient · 4 Feb 2024",
    },
  },

  immunization: {
    epiComplete: {
      value: true,
      public: true,
      source: "hospital",
      sourceName: "MOH · Wellawatte",
      recordedAt: "1992 – 1997 schedule",
      attachment: { kind: "pdf", label: "Child Health Development Record · EPI page", size: "612 KB" },
    },
    bcg: {
      value: true,
      year: 1992,
      public: true,
      source: "hospital",
      sourceName: "MOH · Wellawatte",
      recordedAt: "12 Aug 1992",
      attachment: { kind: "image", label: "BCG scar · left deltoid", size: "0.8 MB" },
    },
    tetanusLast: {
      year: 2019,
      public: true,
      source: "hospital",
      sourceName: "Asiri Central · trauma visit",
      recordedAt: "6 Nov 2019",
      attachment: { kind: "pdf", label: "Tetanus toxoid administration slip", size: "184 KB" },
    },
    covid: {
      doses: 3,
      lastDose: "2023-01",
      public: true,
      source: "hospital",
      sourceName: "MoH · Health Promotion Bureau",
      recordedAt: "14 Jan 2023",
      attachment: { kind: "pdf", label: "COVID-19 vaccination certificate · 3 doses", size: "344 KB" },
    },
  },

  emergencyContact: {
    name: "Priya G.",
    relation: "Sister",
    phone: "+94 77 123 4567",
    initials: "PG",
    public: true,
    source: "patient",
    sourceName: "Self-added",
    recordedAt: "Added by patient · 4 Jun 2026",
    attachment: { kind: "image", label: "Saved contact card · phone upload", size: "0.6 MB" },
  },

  updatedAt: "2026-06-04",
  updatedBy: "Vithuran G. (self)",
};

// =====================================================================
// Lookup helper — for the public emergency route.
// =====================================================================
export const RECORDS: Record<string, MedicalHistory> = {
  vthrn: DEFAULT_HISTORY,
};

export function getRecord(slug: string): MedicalHistory | null {
  return RECORDS[slug.toLowerCase()] ?? null;
}
