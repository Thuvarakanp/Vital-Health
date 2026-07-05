"use client";

import { useState } from "react";
import {
  Field,
  Modal,
  Select,
  TextInput,
  useToast,
} from "./feedback";

// ------------------ Add allergy ------------------

export function AddAllergyModal({
  open,
  onClose,
  onAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAdded?: (name: string) => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [severity, setSeverity] = useState("Moderate");
  const [reaction, setReaction] = useState("");

  const submit = () => {
    if (!name.trim()) {
      toast({
        title: "Name required",
        description: "Add at least the substance name.",
        tone: "warning",
        icon: "alert",
      });
      return;
    }
    toast({
      title: `${name.trim()} added to allergies`,
      description: `${severity} · ${reaction.trim() || "no reaction noted"}`,
      tone: "success",
      icon: "alert",
    });
    onAdded?.(name.trim());
    setName("");
    setSeverity("Moderate");
    setReaction("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a drug allergy"
      description="What you record here shows on every shared card — severe entries even when private mode is on."
      primaryAction={{ label: "Add allergy", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Substance" hint="e.g. Penicillin, Aspirin, Sulfa drugs">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Penicillin"
            autoFocus
          />
        </Field>
        <Field label="Severity">
          <Select value={severity} onChange={e => setSeverity(e.target.value)}>
            <option>Mild</option>
            <option>Moderate</option>
            <option>Severe</option>
          </Select>
        </Field>
        <Field label="Reaction" hint="Plain language. Add the technical term beside it.">
          <TextInput
            value={reaction}
            onChange={e => setReaction(e.target.value)}
            placeholder="Anaphylaxis (severe reaction)"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ------------------ Add medication ------------------

export function AddMedicationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [strength, setStrength] = useState("");
  const [schedule, setSchedule] = useState("");

  const submit = () => {
    if (!name.trim()) {
      toast({
        title: "Name required",
        description: "Add the medication name first.",
        tone: "warning",
        icon: "alert",
      });
      return;
    }
    toast({
      title: `${name.trim()} added`,
      description: `${strength.trim() || "dose not set"} · ${schedule.trim() || "schedule not set"}`,
      tone: "success",
      icon: "pill",
    });
    setName("");
    setStrength("");
    setSchedule("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a medication"
      description="We'll alert you 7 days before supply runs out."
      primaryAction={{ label: "Add medication", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Medication name" hint="Use the brand on the bottle.">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Metformin"
            autoFocus
          />
        </Field>
        <Field label="Strength + form">
          <TextInput
            value={strength}
            onChange={e => setStrength(e.target.value)}
            placeholder="500 mg · tablet"
          />
        </Field>
        <Field label="Schedule" hint="When you take it, with or without food.">
          <TextInput
            value={schedule}
            onChange={e => setSchedule(e.target.value)}
            placeholder="2× daily · with meals"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ------------------ Add condition ------------------

export function AddConditionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [since, setSince] = useState("");
  const [icd, setIcd] = useState("");

  const submit = () => {
    if (!name.trim()) {
      toast({
        title: "Name required",
        description: "Add the condition name first.",
        tone: "warning",
        icon: "alert",
      });
      return;
    }
    toast({
      title: `${name.trim()} added`,
      description: icd.trim() ? `ICD-${icd.trim()} · ${since.trim() || "year not set"}` : since.trim() || "year not set",
      tone: "success",
      icon: "activity",
    });
    setName("");
    setSince("");
    setIcd("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a condition"
      description="Active diagnoses your clinician has confirmed. Skip past / resolved ones — those have their own list."
      primaryAction={{ label: "Add condition", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Condition name">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type 2 Diabetes"
            autoFocus
          />
        </Field>
        <Field label="Diagnosed">
          <TextInput
            value={since}
            onChange={e => setSince(e.target.value)}
            placeholder="2021"
          />
        </Field>
        <Field label="ICD-10 code" hint="Optional — your doctor can fill this in later.">
          <TextInput value={icd} onChange={e => setIcd(e.target.value)} placeholder="E11" />
        </Field>
      </div>
    </Modal>
  );
}

// ------------------ Add reading / vital ------------------

export function AddReadingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [kind, setKind] = useState("Blood pressure");
  const [value, setValue] = useState("");

  const submit = () => {
    if (!value.trim()) {
      toast({
        title: "Value required",
        description: "Add the reading value first.",
        tone: "warning",
        icon: "alert",
      });
      return;
    }
    toast({
      title: `${kind} reading saved`,
      description: `${value.trim()} · just now`,
      tone: "success",
      icon: "sparkles",
    });
    setValue("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a reading"
      description="Manual entry. Connected devices push automatically."
      primaryAction={{ label: "Save reading", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Reading type">
          <Select value={kind} onChange={e => setKind(e.target.value)}>
            <option>Blood pressure</option>
            <option>Resting heart rate</option>
            <option>Fasting glucose</option>
            <option>Weight</option>
            <option>Temperature</option>
            <option>Oxygen saturation</option>
          </Select>
        </Field>
        <Field label="Value" hint="Include units when needed (e.g. 118/76).">
          <TextInput
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="118/76"
            autoFocus
          />
        </Field>
      </div>
    </Modal>
  );
}

// ------------------ Add profile ------------------

export function AddProfileModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Family member");
  const [blood, setBlood] = useState("A+");

  const submit = () => {
    if (!name.trim()) {
      toast({
        title: "Name required",
        tone: "warning",
        icon: "alert",
      });
      return;
    }
    toast({
      title: `Profile created for ${name.trim()}`,
      description: `${role} · Blood ${blood}`,
      tone: "success",
      icon: "user",
    });
    setName("");
    setRole("Family member");
    setBlood("A+");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a profile"
      description="A separate Vital record for someone you look after. Each profile has its own emergency card."
      primaryAction={{ label: "Create profile", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Full name">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Priya G."
            autoFocus
          />
        </Field>
        <Field label="Relationship">
          <Select value={role} onChange={e => setRole(e.target.value)}>
            <option>Family member</option>
            <option>Sister</option>
            <option>Brother</option>
            <option>Mother</option>
            <option>Father</option>
            <option>Spouse</option>
            <option>Child</option>
          </Select>
        </Field>
        <Field label="Blood type">
          <Select value={blood} onChange={e => setBlood(e.target.value)}>
            {["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"].map(b => (
              <option key={b}>{b}</option>
            ))}
          </Select>
        </Field>
      </div>
    </Modal>
  );
}

// ------------------ Connect provider ------------------

export function ConnectProviderModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [type, setType] = useState("Hospital");

  const submit = () => {
    if (!name.trim()) {
      toast({ title: "Provider name required", tone: "warning", icon: "alert" });
      return;
    }
    toast({
      title: `Invite sent to ${name.trim()}`,
      description: `${type} · They have 7 days to accept.`,
      tone: "success",
      icon: "share",
    });
    setName("");
    setType("Hospital");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Connect a provider"
      description="They'll get an email or SMS invite. Once they accept, records sync automatically."
      primaryAction={{ label: "Send invite", onClick: submit }}
      secondaryAction={{ label: "Cancel", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Provider name">
          <TextInput
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Apollo Hospital · Bengaluru"
            autoFocus
          />
        </Field>
        <Field label="Type">
          <Select value={type} onChange={e => setType(e.target.value)}>
            <option>Hospital</option>
            <option>Lab</option>
            <option>Pharmacy</option>
            <option>Clinic</option>
            <option>Insurance</option>
          </Select>
        </Field>
      </div>
    </Modal>
  );
}
