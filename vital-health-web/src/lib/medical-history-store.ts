"use client";

/* =============================================================
   Medical history client store.

   Single in-memory source of truth shared across /dashboard and
   /admin so a patient add or doctor edit appears on both surfaces.
   Mutations are module-level functions so components don't have
   to thread a context — they call addPmh(...) directly.

   ─── DB swap point ──────────────────────────────────────────
   When the backend lands, swap:
     - useMedicalHistory()   → useSWR / react-query against /api
     - addPmh / addPsh / ... → POST mutations
     - togglePmhPublic / ... → PATCH mutations
   The view + modal code stays unchanged.
   ============================================================= */

import { useSyncExternalStore } from "react";
import {
  DEFAULT_HISTORY,
  DEFAULT_IDENTITY_PRIVACY,
  type AllergyRecord,
  type ConditionRecord,
  type DrugRecord,
  type FamilyRecord,
  type IdentityField,
  type LabResult,
  type MedicalHistory,
  type PatientIdentity,
  type SurgeryRecord,
} from "./medical-history";

// --- Singleton state ---
// Bumped v1 → v2 when every record gained source + attachment provenance.
// Bumped v2 → v3 when identity gained a profile photo URL.
// Old snapshots are abandoned and one-time re-seeded from DEFAULT_HISTORY.
const STORAGE_KEY = "vital-medical-history-v3";
const LEGACY_STORAGE_KEYS = ["vital-medical-history-v1", "vital-medical-history-v2"];

function loadInitial(): MedicalHistory {
  if (typeof window === "undefined") return structuredClone(DEFAULT_HISTORY);
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as MedicalHistory;
      return migrateMissingFields(parsed);
    }
    // Sweep up legacy keys so they don't keep eating quota.
    LEGACY_STORAGE_KEYS.forEach(k => window.localStorage.removeItem(k));
  } catch {
    // ignore; fall through to default
  }
  return structuredClone(DEFAULT_HISTORY);
}

/**
 * Forward-compatible migration — if a stored snapshot pre-dates a new field,
 * backfill the missing value from DEFAULT_HISTORY rather than forcing every
 * user to clear localStorage. Add a clause here whenever a new optional
 * field on identity / sub-record is introduced.
 */
function migrateMissingFields(stored: MedicalHistory): MedicalHistory {
  let next = stored;
  if (next.identity.photo == null && DEFAULT_HISTORY.identity.photo != null) {
    next = {
      ...next,
      identity: { ...next.identity, photo: DEFAULT_HISTORY.identity.photo },
    };
  }
  return next;
}

let state: MedicalHistory = loadInitial();
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore (quota, private mode, etc.)
  }
}

function update(fn: (s: MedicalHistory) => MedicalHistory) {
  state = fn(state);
  listeners.forEach(l => l());
  persist();
}

/** Reset the record to the seeded default (e.g. for onboarding restart). */
export function resetMedicalHistory() {
  state = structuredClone(DEFAULT_HISTORY);
  listeners.forEach(l => l());
  persist();
}

// --- Reactive hook ---
export function useMedicalHistory(): MedicalHistory {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

// --- ID helper ---
let _counter = 1000;
export function newId(prefix: string): string {
  _counter += 1;
  return `${prefix}-${_counter}`;
}

// =====================================================================
// Toggles
// =====================================================================
export function togglePmhPublic(id: string) {
  update(s => ({ ...s, pmh: s.pmh.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}
export function togglePshPublic(id: string) {
  update(s => ({ ...s, psh: s.psh.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}
export function toggleFhPublic(id: string) {
  update(s => ({ ...s, fh: s.fh.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}
export function toggleAllergyPublic(id: string) {
  update(s => ({ ...s, allergies: s.allergies.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}
export function toggleDrugPublic(id: string) {
  update(s => ({ ...s, drugs: s.drugs.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}
export function toggleLabPublic(id: string) {
  update(s => ({ ...s, labs: s.labs.map(x => x.id === id ? { ...x, public: !x.public } : x) }));
}

// =====================================================================
// Section-level privacy — set every item in a section to public/private
// in one call. Powers the Share & privacy view's category toggles.
// =====================================================================
export function setPmhPublic(value: boolean) {
  update(s => ({ ...s, pmh: s.pmh.map(x => ({ ...x, public: value })) }));
}
export function setPshPublic(value: boolean) {
  update(s => ({ ...s, psh: s.psh.map(x => ({ ...x, public: value })) }));
}
export function setFhPublic(value: boolean) {
  update(s => ({ ...s, fh: s.fh.map(x => ({ ...x, public: value })) }));
}
export function setAllergiesPublic(value: boolean) {
  update(s => ({ ...s, allergies: s.allergies.map(x => ({ ...x, public: value })) }));
}
export function setDrugsPublic(value: boolean) {
  update(s => ({ ...s, drugs: s.drugs.map(x => ({ ...x, public: value })) }));
}
export function setLabsPublic(value: boolean) {
  update(s => ({ ...s, labs: s.labs.map(x => ({ ...x, public: value })) }));
}
export function setContactPublic(value: boolean) {
  update(s => ({ ...s, emergencyContact: { ...s.emergencyContact, public: value } }));
}

// Medications-tab specific: refill a prescription (resets supply counters).
export function refillDrug(id: string) {
  update(s => ({
    ...s,
    drugs: s.drugs.map(x =>
      x.id === id
        ? {
            ...x,
            daysLeft: 30,
            pillsRemaining: 30,
            refillsLeft: Math.max(0, (x.refillsLeft ?? 0) - 1),
          }
        : x,
    ),
  }));
}
export function toggleContactPublic() {
  update(s => ({ ...s, emergencyContact: { ...s.emergencyContact, public: !s.emergencyContact.public } }));
}

// Generic toggles for nested sections
export function toggleSocialPublic(key: "smoking" | "alcohol" | "occupation" | "diet") {
  update(s => {
    if (!s.social) return s;
    const next = { ...s.social };
    if (key === "smoking" && next.smoking)
      next.smoking = { ...next.smoking, public: !next.smoking.public };
    if (key === "alcohol" && next.alcohol)
      next.alcohol = { ...next.alcohol, public: !next.alcohol.public };
    if (key === "occupation" && next.occupation)
      next.occupation = { ...next.occupation, public: !next.occupation.public };
    if (key === "diet" && next.diet)
      next.diet = { ...next.diet, public: !next.diet.public };
    return { ...s, social: next };
  });
}
export function toggleImmunizationPublic(key: "epiComplete" | "bcg" | "tetanusLast" | "covid") {
  update(s => {
    if (!s.immunization) return s;
    const next = { ...s.immunization };
    if (key === "epiComplete" && next.epiComplete)
      next.epiComplete = { ...next.epiComplete, public: !next.epiComplete.public };
    if (key === "bcg" && next.bcg)
      next.bcg = { ...next.bcg, public: !next.bcg.public };
    if (key === "tetanusLast" && next.tetanusLast)
      next.tetanusLast = { ...next.tetanusLast, public: !next.tetanusLast.public };
    if (key === "covid" && next.covid)
      next.covid = { ...next.covid, public: !next.covid.public };
    return { ...s, immunization: next };
  });
}

// =====================================================================
// Adders — each takes the field-level data and assigns an id
// =====================================================================
export function addPmh(item: Omit<ConditionRecord, "id">) {
  update(s => ({ ...s, pmh: [...s.pmh, { ...item, id: newId("pmh") }] }));
}
export function addPsh(item: Omit<SurgeryRecord, "id">) {
  update(s => ({ ...s, psh: [...s.psh, { ...item, id: newId("psh") }] }));
}
export function addFh(item: Omit<FamilyRecord, "id">) {
  update(s => ({ ...s, fh: [...s.fh, { ...item, id: newId("fh") }] }));
}
export function addAllergy(item: Omit<AllergyRecord, "id">) {
  update(s => ({ ...s, allergies: [...s.allergies, { ...item, id: newId("al") }] }));
}
export function addDrug(item: Omit<DrugRecord, "id">) {
  update(s => ({ ...s, drugs: [...s.drugs, { ...item, id: newId("dr") }] }));
}
export function addLab(item: Omit<LabResult, "id">) {
  update(s => ({ ...s, labs: [...s.labs, { ...item, id: newId("lab") }] }));
}

// =====================================================================
// Updates — replace the record with matching id, leave the rest alone.
// Used by inline-edit flows on Health profile.
// =====================================================================
export function updatePmh(id: string, patch: Omit<ConditionRecord, "id">) {
  update(s => ({
    ...s,
    pmh: s.pmh.map(x => (x.id === id ? { ...patch, id } : x)),
  }));
}
export function updatePsh(id: string, patch: Omit<SurgeryRecord, "id">) {
  update(s => ({
    ...s,
    psh: s.psh.map(x => (x.id === id ? { ...patch, id } : x)),
  }));
}
export function updateFh(id: string, patch: Omit<FamilyRecord, "id">) {
  update(s => ({
    ...s,
    fh: s.fh.map(x => (x.id === id ? { ...patch, id } : x)),
  }));
}
export function updateAllergy(id: string, patch: Omit<AllergyRecord, "id">) {
  update(s => ({
    ...s,
    allergies: s.allergies.map(x => (x.id === id ? { ...patch, id } : x)),
  }));
}
export function updateDrug(id: string, patch: Omit<DrugRecord, "id">) {
  update(s => ({
    ...s,
    drugs: s.drugs.map(x => (x.id === id ? { ...patch, id } : x)),
  }));
}

// Deletes — remove a record by id
export function deletePmh(id: string) {
  update(s => ({ ...s, pmh: s.pmh.filter(x => x.id !== id) }));
}
export function deletePsh(id: string) {
  update(s => ({ ...s, psh: s.psh.filter(x => x.id !== id) }));
}
export function deleteFh(id: string) {
  update(s => ({ ...s, fh: s.fh.filter(x => x.id !== id) }));
}
export function deleteAllergy(id: string) {
  update(s => ({ ...s, allergies: s.allergies.filter(x => x.id !== id) }));
}
export function deleteDrug(id: string) {
  update(s => ({ ...s, drugs: s.drugs.filter(x => x.id !== id) }));
}

// Identity — patient can edit their own card details.
// Slug + stamp are derived and not editable from this entry point.
export function updateIdentity(patch: Partial<Omit<PatientIdentity, "slug" | "stamp">>) {
  update(s => ({ ...s, identity: { ...s.identity, ...patch } }));
}

// Identity per-field privacy — flip what shows on the public profile.
export function toggleIdentityFieldPublic(field: IdentityField) {
  update(s => {
    const current = s.identityPrivacy ?? DEFAULT_IDENTITY_PRIVACY;
    return {
      ...s,
      identityPrivacy: { ...current, [field]: !current[field] },
    };
  });
}
export function setIdentityFieldPublic(field: IdentityField, value: boolean) {
  update(s => {
    const current = s.identityPrivacy ?? DEFAULT_IDENTITY_PRIVACY;
    return {
      ...s,
      identityPrivacy: { ...current, [field]: value },
    };
  });
}
