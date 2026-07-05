"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { BloodBadge } from "@/components/primitives/BloodBadge";
import { Icon, type IconName } from "@/components/primitives/Icon";
import {
  addAllergy,
  updateIdentity,
} from "@/lib/medical-history-store";
import type { BloodType } from "@/lib/medical-history";
import { shareUrlShort } from "@/lib/share-url";

/* =============================================================
   Onboarding — multi-step wizard to populate the patient record.
   Steps: Welcome → Identity → SL details → Allergies → Done.
   Every step writes into the medical-history-store so the dashboard
   reflects what the user typed here as soon as they land on it.
   ============================================================= */

const STEPS = [
  { id: "welcome",  label: "Welcome" },
  { id: "identity", label: "About you" },
  { id: "sl",       label: "Sri Lanka details" },
  { id: "allergy",  label: "Allergies" },
  { id: "done",     label: "All set" },
] as const;
type StepId = (typeof STEPS)[number]["id"];

const BLOODS: BloodType[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function OnboardingPage() {
  const router = useRouter();
  const [stepIdx, setStepIdx] = useState(0);

  // Form state — single object collected across steps
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<"Male" | "Female" | "Other">("Male");
  const [blood, setBlood] = useState<BloodType>("A+");
  const [nic, setNic] = useState("");
  const [languages, setLanguages] = useState<string[]>(["English"]);
  const [religion, setReligion] = useState("");
  const [knownAllergies, setKnownAllergies] = useState<string[]>([]);
  const [customAllergy, setCustomAllergy] = useState("");

  const step: StepId = STEPS[stepIdx].id;

  const toggleLanguage = (lang: string) =>
    setLanguages(L => (L.includes(lang) ? L.filter(l => l !== lang) : [...L, lang]));
  const toggleAllergy = (a: string) =>
    setKnownAllergies(A => (A.includes(a) ? A.filter(x => x !== a) : [...A, a]));

  const next = () => {
    if (stepIdx === 1) {
      // Save identity
      const ageNum = age.trim() ? parseInt(age, 10) : undefined;
      updateIdentity({
        name: name.trim() || "Vithuran G.",
        age: Number.isFinite(ageNum) ? ageNum : undefined,
        sex,
        blood,
      });
    }
    if (stepIdx === 2) {
      updateIdentity({
        nic: nic.trim() || undefined,
        languages: languages.length > 0 ? languages : undefined,
        religion: religion.trim() || undefined,
      });
    }
    if (stepIdx === 3) {
      [...knownAllergies, ...(customAllergy.trim() ? [customAllergy.trim()] : [])].forEach(
        sub =>
          addAllergy({
            category: "drug",
            substance: sub,
            reaction: "From onboarding — please add detail.",
            severity: "moderate",
            public: true,
          }),
      );
    }
    if (stepIdx === STEPS.length - 1) {
      router.push("/dashboard");
      return;
    }
    setStepIdx(i => Math.min(STEPS.length - 1, i + 1));
  };

  const back = () => setStepIdx(i => Math.max(0, i - 1));

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--canvas-sunk)",
        display: "grid",
        placeItems: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 540,
          background: "var(--surface)",
          borderRadius: 24,
          padding: 32,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <BrandLockup size={28} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
            Step {stepIdx + 1} of {STEPS.length}
          </span>
        </div>

        {/* Progress bar */}
        <div
          style={{
            position: "relative",
            height: 4,
            background: "var(--canvas-sunk)",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <motion.div
            initial={false}
            animate={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: "100%",
              background: "var(--ink-1)",
              borderRadius: 999,
            }}
          />
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ minHeight: 280, display: "flex", flexDirection: "column", gap: 16 }}
          >
            {step === "welcome" && (
              <WelcomeStep />
            )}

            {step === "identity" && (
              <IdentityStep
                name={name} setName={setName}
                age={age} setAge={setAge}
                sex={sex} setSex={setSex}
                blood={blood} setBlood={setBlood}
              />
            )}

            {step === "sl" && (
              <SLStep
                nic={nic} setNic={setNic}
                languages={languages} toggleLanguage={toggleLanguage}
                religion={religion} setReligion={setReligion}
              />
            )}

            {step === "allergy" && (
              <AllergyStep
                knownAllergies={knownAllergies}
                toggleAllergy={toggleAllergy}
                customAllergy={customAllergy}
                setCustomAllergy={setCustomAllergy}
              />
            )}

            {step === "done" && <DoneStep />}
          </motion.div>
        </AnimatePresence>

        {/* Nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          {stepIdx > 0 && stepIdx < STEPS.length - 1 ? (
            <button
              onClick={back}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--ink-2)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              ← Back
            </button>
          ) : (
            <span />
          )}
          <button
            onClick={next}
            style={{
              background: "var(--ink-1)",
              color: "var(--ink-inverse)",
              border: "none",
              padding: "12px 28px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {stepIdx === STEPS.length - 1 ? "Open dashboard" : stepIdx === 0 ? "Get started" : "Continue"}
            <Icon name="arrow" size={13} sw={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========================== Sub-steps ========================== */

function WelcomeStep() {
  return (
    <>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 999,
          background: "var(--emergency)",
          color: "var(--ink-inverse)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon name="sparkles" size={22} sw={2} />
      </div>
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: "-0.02em",
          color: "var(--ink-1)",
        }}
      >
        Hi! Let&apos;s set up your Vital card 👋
      </h2>
      <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>
        Four short questions to seed your record. You can add more from the dashboard
        anytime — what you enter here just makes your emergency card useful from day one.
      </p>
      <ul style={{ margin: 0, paddingLeft: 20, color: "var(--ink-2)", fontSize: 13.5, lineHeight: 1.7 }}>
        <li>Your name, age, sex and blood type</li>
        <li>Sri Lankan ID, languages, religion</li>
        <li>Any known drug allergies (critical)</li>
        <li>Done. You can scan a paper record to add more.</li>
      </ul>
    </>
  );
}

function IdentityStep({
  name, setName, age, setAge, sex, setSex, blood, setBlood,
}: {
  name: string; setName: (v: string) => void;
  age: string; setAge: (v: string) => void;
  sex: "Male" | "Female" | "Other"; setSex: (v: "Male" | "Female" | "Other") => void;
  blood: BloodType; setBlood: (v: BloodType) => void;
}) {
  return (
    <>
      <SectionTitle title="About you" subtitle="Basics that go on your card." />
      <OnboardingInput label="Full name" value={name} onChange={setName} placeholder="Vithuran Ganeshan" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <OnboardingInput label="Age" value={age} onChange={setAge} placeholder="32" inputMode="numeric" />
        <div>
          <label style={fieldLabel}>Sex</label>
          <select
            value={sex}
            onChange={e => setSex(e.target.value as typeof sex)}
            style={fieldInput}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label style={fieldLabel}>Blood type</label>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <BloodBadge type={blood} size={56} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, flex: 1 }}>
            {BLOODS.map(b => (
              <button
                key={b}
                type="button"
                onClick={() => setBlood(b)}
                style={{
                  padding: "8px 0",
                  borderRadius: 8,
                  border: blood === b ? "2px solid var(--emergency)" : "1px solid var(--border-strong)",
                  background: blood === b ? "var(--emergency-bg)" : "var(--surface)",
                  color: blood === b ? "var(--emergency-ink)" : "var(--ink-1)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const SL_LANGUAGES = ["English", "Sinhala", "Tamil"] as const;

function SLStep({
  nic, setNic, languages, toggleLanguage, religion, setReligion,
}: {
  nic: string; setNic: (v: string) => void;
  languages: string[]; toggleLanguage: (l: string) => void;
  religion: string; setReligion: (v: string) => void;
}) {
  return (
    <>
      <SectionTitle title="Sri Lanka details" subtitle="Helps Sri Lankan ER + hospital staff." />
      <OnboardingInput label="NIC" value={nic} onChange={setNic} placeholder="924220812V" />

      <div>
        <label style={fieldLabel}>Languages you speak (tap to select)</label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {SL_LANGUAGES.map(L => {
            const on = languages.includes(L);
            return (
              <button
                key={L}
                type="button"
                onClick={() => toggleLanguage(L)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  border: on ? "1px solid var(--emergency)" : "1px solid var(--border-strong)",
                  background: on ? "var(--emergency-bg)" : "var(--surface)",
                  color: on ? "var(--emergency-ink)" : "var(--ink-1)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {L}
              </button>
            );
          })}
        </div>
      </div>

      <OnboardingInput
        label="Religion"
        value={religion}
        onChange={setReligion}
        placeholder="Buddhist / Hindu / Christian / Muslim / Other"
        hint="Helps with blood-product and organ-donation consent in the ER."
      />
    </>
  );
}

const COMMON_DRUG_ALLERGIES = ["Penicillin", "Sulfa drugs", "Aspirin", "Ibuprofen"];

function AllergyStep({
  knownAllergies, toggleAllergy, customAllergy, setCustomAllergy,
}: {
  knownAllergies: string[]; toggleAllergy: (a: string) => void;
  customAllergy: string; setCustomAllergy: (v: string) => void;
}) {
  return (
    <>
      <SectionTitle
        title="Any drug allergies?"
        subtitle="Even one matters in the ER. You can add more detail from the dashboard later."
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {COMMON_DRUG_ALLERGIES.map(a => {
          const on = knownAllergies.includes(a);
          return (
            <PillToggle
              key={a}
              label={a}
              icon={"pill"}
              on={on}
              onClick={() => toggleAllergy(a)}
            />
          );
        })}
      </div>
      <OnboardingInput
        label="Anything else?"
        value={customAllergy}
        onChange={setCustomAllergy}
        placeholder="e.g. Latex, peanuts, Cephalosporins…"
      />
      <p style={{ margin: 0, fontSize: 12, color: "var(--ink-3)" }}>
        Severe entries (anaphylaxis) get a special treatment on the public card. We
        seed everything as moderate — you can promote to severe on the Health profile.
      </p>
    </>
  );
}

function DoneStep() {
  return (
    <>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 999,
          background: "var(--healthy-bg)",
          color: "var(--healthy-ink)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon name="shield" size={22} sw={2} />
      </div>
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: "-0.02em",
          color: "var(--ink-1)",
        }}
      >
        You&apos;re all set.
      </h2>
      <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>
        Your Vital card is live at <strong>{shareUrlShort("vthrn")}</strong>. Head to the dashboard to
        scan a paper record, add medications, or share your card.
      </p>
      <div
        style={{
          background: "var(--canvas-sunk)",
          borderRadius: 16,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <span style={fieldLabel}>Suggested next steps</span>
        <NextStep label="Scan or paste your medical book" icon="scan" />
        <NextStep label="Add an emergency contact" icon="phone" />
        <NextStep label="Order an NFC tap card" icon="nfc" />
      </div>
    </>
  );
}

function NextStep({ label, icon }: { label: string; icon: IconName }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-1)" }}>
      <Icon name={icon} size={14} sw={2} style={{ color: "var(--ink-2)" }} /> {label}
    </div>
  );
}

/* ========================== Field primitives ========================== */

const fieldLabel: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "var(--ink-2)",
  marginBottom: 6,
};
const fieldInput: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  border: "1px solid var(--border-strong)",
  borderRadius: 10,
  background: "var(--surface)",
  fontFamily: "var(--font-display)",
  fontSize: 13.5,
  color: "var(--ink-1)",
  outline: "none",
  boxSizing: "border-box",
};

function OnboardingInput({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: "numeric" | "text";
  hint?: string;
}) {
  return (
    <label style={{ display: "block" }}>
      <span style={fieldLabel}>{label}</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        style={fieldInput}
      />
      {hint && <span style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4, display: "block" }}>{hint}</span>}
    </label>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "-0.01em",
          color: "var(--ink-1)",
        }}
      >
        {title}
      </h2>
      <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--ink-2)" }}>{subtitle}</p>
    </div>
  );
}

function PillToggle({ label, icon, on, onClick }: { label: string; icon: IconName; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 14px",
        borderRadius: 999,
        border: on ? "1px solid var(--emergency)" : "1px solid var(--border-strong)",
        background: on ? "var(--emergency-bg)" : "var(--surface)",
        color: on ? "var(--emergency-ink)" : "var(--ink-1)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
      }}
    >
      <Icon name={icon} size={13} sw={2} /> {label}
    </button>
  );
}
