import { Icon, type IconName } from "@/components/primitives/Icon";
import { EditorShell, ghostBtn, groupLabel, primaryBtn } from "./editor-shell";

// =================================================================
// PROFILE SCHEMA — fields on the patient's medical record
// =================================================================
type FieldType = "text" | "date" | "enum" | "image" | "list" | "contact" | "policy" | "files";

interface ProfileField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  visibility: "public" | "private";
  group: string;
  options?: string[];
  fields?: string[];
  changed?: boolean;
  isNew?: boolean;
}

const PROFILE_SCHEMA: ProfileField[] = [
  { id: "name",          label: "Full name",          type: "text",    required: true,  visibility: "public",  group: "Identity" },
  { id: "dob",           label: "Date of birth",      type: "date",    required: true,  visibility: "public",  group: "Identity" },
  { id: "sex",           label: "Sex",                type: "enum",    required: true,  visibility: "public",  group: "Identity",  options: ["Male", "Female", "Other"] },
  { id: "blood",         label: "Blood type",         type: "enum",    required: true,  visibility: "public",  group: "Identity",  options: ["A+","A−","B+","B−","AB+","AB−","O+","O−"] },
  { id: "photo",         label: "Profile photo",      type: "image",   required: false, visibility: "public",  group: "Identity" },

  { id: "allergies",     label: "Drug allergies",     type: "list",    required: false, visibility: "public",  group: "Clinical",  fields: ["name", "reaction", "severity", "since"] },
  { id: "conditions",    label: "Conditions",         type: "list",    required: false, visibility: "public",  group: "Clinical" },
  { id: "meds",          label: "Medications",        type: "list",    required: false, visibility: "public",  group: "Clinical" },
  { id: "vaccinations",  label: "Vaccinations",       type: "list",    required: false, visibility: "private", group: "Clinical", changed: true },

  { id: "emergency",     label: "Emergency contact",  type: "contact", required: true,  visibility: "public",  group: "Contacts" },
  { id: "gp",            label: "General physician",  type: "contact", required: false, visibility: "private", group: "Contacts" },

  { id: "insurance",     label: "Insurance policy",   type: "policy",  required: false, visibility: "private", group: "Coverage" },
  { id: "labs",          label: "Lab reports",        type: "files",   required: false, visibility: "private", group: "Records" },
  { id: "imaging",       label: "Imaging files",      type: "files",   required: false, visibility: "private", group: "Records",  changed: true, isNew: true },
];

const TYPE_PALETTE: Record<FieldType, { bg: string; ink: string }> = {
  text:    { bg: "var(--canvas-warm)",   ink: "var(--ink-1)" },
  date:    { bg: "var(--sky)",           ink: "var(--sky-ink)" },
  enum:    { bg: "var(--lilac)",         ink: "var(--lilac-ink)" },
  image:   { bg: "var(--peach)",         ink: "var(--peach-ink)" },
  list:    { bg: "var(--mint)",          ink: "var(--mint-ink)" },
  contact: { bg: "var(--butter)",        ink: "var(--butter-ink)" },
  policy:  { bg: "var(--emergency-bg)",  ink: "var(--emergency-ink)" },
  files:   { bg: "var(--canvas-sunk)",   ink: "var(--ink-2)" },
};

function TypePill({ type }: { type: FieldType }) {
  const p = TYPE_PALETTE[type];
  return (
    <span style={{
      background: p.bg, color: p.ink, padding: "3px 9px", borderRadius: 6,
      fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
      width: "fit-content",
    }}>
      {type}
    </span>
  );
}

function VisibilityPill({ state }: { state: "public" | "private" }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 9px", borderRadius: 999,
      background: state === "public" ? "var(--healthy-bg)" : "var(--canvas-sunk)",
      color:      state === "public" ? "var(--healthy-ink)" : "var(--ink-2)",
      fontSize: 11, fontWeight: 600, width: "fit-content",
    }}>
      <Icon name={state === "public" ? "globe" : "lock"} size={10} sw={2} />
      {state === "public" ? "Public" : "Private"}
    </span>
  );
}

function SchemaRow({ field, last }: { field: ProfileField; last: boolean }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr 110px 100px 110px 30px",
      gap: 12, padding: "10px 14px", alignItems: "center",
      borderBottom: last ? "none" : "1px solid #ECE9E1",
      background: field.changed ? "#FFF8E4" : "var(--surface)",
    }}>
      <span style={{
        cursor: "grab", color: "var(--ink-3)", fontFamily: "var(--font-mono)",
      }}>⋮⋮</span>
      <div>
        <div style={{
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          {field.label}
          {field.isNew && (
            <span style={{
              background: "var(--healthy-bg)", color: "var(--healthy-ink)",
              padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
              letterSpacing: "0.06em",
            }}>
              NEW
            </span>
          )}
        </div>
        <div style={{
          fontSize: 11, color: "var(--ink-2)", fontFamily: "var(--font-mono)",
        }}>
          {field.id}
        </div>
      </div>
      <TypePill type={field.type} />
      <span style={{
        fontSize: 12,
        color: field.required ? "var(--ink-1)" : "var(--ink-3)",
        fontWeight: field.required ? 600 : 400,
      }}>
        {field.required ? "Required" : "Optional"}
      </span>
      <VisibilityPill state={field.visibility} />
      <Icon name="chev" size={13} style={{ color: "var(--ink-3)" }} />
    </div>
  );
}

export function ProfileSchemaEditor() {
  const groups = [...new Set(PROFILE_SCHEMA.map(f => f.group))];
  return (
    <EditorShell
      title="Profile fields"
      subtitle="Define what data lives on every patient's medical profile. Changes apply to all profiles after publish."
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>Import schema</button>
          <button style={primaryBtn}>+ Add field</button>
        </div>
      }
    >
      {groups.map(g => (
        <div key={g} style={{ marginBottom: 22 }}>
          <div style={{ ...groupLabel, marginBottom: 8 }}>{g}</div>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 14, overflow: "hidden",
          }}>
            <div style={{
              display: "grid", gridTemplateColumns: "auto 1fr 110px 100px 110px 30px",
              gap: 12, padding: "8px 14px", background: "var(--canvas-warm)",
              fontSize: 10, fontWeight: 600, letterSpacing: "0.08em",
              textTransform: "uppercase", color: "var(--ink-2)",
            }}>
              <div></div><div>Field</div><div>Type</div>
              <div>Required</div><div>Visibility</div><div></div>
            </div>
            {PROFILE_SCHEMA.filter(f => f.group === g).map((f, i, arr) => (
              <SchemaRow key={f.id} field={f} last={i === arr.length - 1} />
            ))}
          </div>
        </div>
      ))}

      <div style={{
        background: "var(--butter)", color: "var(--warning-ink)",
        borderRadius: 14, padding: "12px 16px",
        display: "flex", alignItems: "center", gap: 10, marginTop: 8,
      }}>
        <Icon name="alert" size={16} sw={2} />
        <div style={{ flex: 1, fontSize: 13 }}>
          Adding fields is non-breaking. Removing fields will hide data on existing profiles
          but won&apos;t delete it.
        </div>
        <button style={{
          background: "var(--warning-ink)", color: "var(--butter)", border: "none",
          padding: "5px 12px", borderRadius: 999, fontWeight: 600, fontSize: 11, cursor: "pointer",
        }}>
          Read more
        </button>
      </div>
    </EditorShell>
  );
}

// =================================================================
// ADMIN SCHEMA — partner admin views + columns
// =================================================================
interface AdminView {
  id: string;
  icon: IconName;
  label: string;
  enabled: boolean;
  roles: string;
  isNew?: boolean;
}

const ADMIN_VIEWS: AdminView[] = [
  { id: "dashboard", icon: "activity", label: "Dashboard",        enabled: true,  roles: "All staff" },
  { id: "patients",  icon: "user",     label: "Patients",         enabled: true,  roles: "All staff" },
  { id: "records",   icon: "flask",    label: "Records / labs",   enabled: true,  roles: "Clinicians, Lab" },
  { id: "claims",    icon: "shield",   label: "Insurance claims", enabled: true,  roles: "Billing" },
  { id: "consents",  icon: "lock",     label: "Patient consents", enabled: false, roles: "Admin", isNew: true },
];

interface PatientColumn {
  id: string;
  label: string;
  enabled: boolean;
  isNew?: boolean;
}

const PATIENT_COLUMNS: PatientColumn[] = [
  { id: "avatar",    label: "Avatar",        enabled: true },
  { id: "name",      label: "Patient name",  enabled: true },
  { id: "id",        label: "Vital ID",      enabled: true },
  { id: "blood",     label: "Blood type",    enabled: true },
  { id: "last",      label: "Last sync",     enabled: true },
  { id: "clinician", label: "Linked doctor", enabled: true },
  { id: "status",    label: "Status",        enabled: true },
  { id: "policy",    label: "Insurance",     enabled: false, isNew: true },
];

function ToggleSwitch({ on }: { on: boolean }) {
  return (
    <div style={{
      width: 36, height: 22, borderRadius: 999, position: "relative",
      background: on ? "var(--healthy)" : "var(--border-strong)",
      transition: "background 0.18s ease",
    }}>
      <span style={{
        position: "absolute", top: 2, left: on ? 16 : 2,
        width: 18, height: 18, borderRadius: 999, background: "var(--surface)",
        transition: "left 0.18s cubic-bezier(0.22,1,0.36,1)",
      }} />
    </div>
  );
}

export function AdminSchemaEditor() {
  return (
    <EditorShell
      title="Admin views"
      subtitle="Configure which views and columns partner organisations see in their admin panel."
      actions={<button style={primaryBtn}>+ Add view</button>}
    >
      <div style={groupLabel}>Sidebar views</div>
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border-strong)",
        borderRadius: 14, overflow: "hidden", marginTop: 8, marginBottom: 24,
      }}>
        {ADMIN_VIEWS.map((v, i) => (
          <div key={v.id} style={{
            display: "grid", gridTemplateColumns: "auto 1fr 200px 60px 30px",
            gap: 12, padding: "12px 14px", alignItems: "center",
            borderBottom: i < ADMIN_VIEWS.length - 1 ? "1px solid #ECE9E1" : "none",
            background: v.isNew ? "#FFF8E4" : "var(--surface)",
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: v.enabled ? "var(--surface-dark)" : "var(--canvas-sunk)",
              color: v.enabled ? "var(--canvas-warm)" : "var(--ink-3)",
              display: "grid", placeItems: "center",
            }}>
              <Icon name={v.icon} size={14} />
            </div>
            <div>
              <div style={{
                fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5,
                display: "flex", gap: 6, alignItems: "center",
              }}>
                {v.label}
                {v.isNew && (
                  <span style={{
                    background: "var(--healthy-bg)", color: "var(--healthy-ink)",
                    padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}>
                    NEW
                  </span>
                )}
              </div>
              <div style={{
                fontSize: 11, color: "var(--ink-2)", fontFamily: "var(--font-mono)",
              }}>
                {v.id}
              </div>
            </div>
            <span style={{ fontSize: 12, color: "var(--ink-2)" }}>{v.roles}</span>
            <ToggleSwitch on={v.enabled} />
            <Icon name="chev" size={13} style={{ color: "var(--ink-3)" }} />
          </div>
        ))}
      </div>

      <div style={groupLabel}>Patient table columns</div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginTop: 8,
      }}>
        {PATIENT_COLUMNS.map(c => (
          <div key={c.id} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 12,
          }}>
            <span style={{
              cursor: "grab", color: "var(--ink-3)", fontFamily: "var(--font-mono)",
            }}>⋮⋮</span>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
                display: "flex", alignItems: "center", gap: 6,
              }}>
                {c.label}
                {c.isNew && (
                  <span style={{
                    background: "var(--healthy-bg)", color: "var(--healthy-ink)",
                    padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                  }}>
                    NEW
                  </span>
                )}
              </div>
              <div style={{
                fontSize: 11, color: "var(--ink-2)", fontFamily: "var(--font-mono)",
              }}>
                {c.id}
              </div>
            </div>
            <ToggleSwitch on={c.enabled} />
          </div>
        ))}
      </div>
    </EditorShell>
  );
}
