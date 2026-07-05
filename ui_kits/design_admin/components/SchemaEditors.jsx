// Vital Design Studio — Dynamic Schema Editors
// Profile Schema: defines what fields exist on a medical profile
// Admin Schema: defines which views and columns exist in the admin panel

// =================================================================
// PROFILE SCHEMA — what fields appear on the patient's medical record
// =================================================================
const PROFILE_SCHEMA = [
  { id: "name",          label: "Full name",       type: "text",       required: true,  visibility: "public",  group: "Identity" },
  { id: "dob",           label: "Date of birth",   type: "date",       required: true,  visibility: "public",  group: "Identity" },
  { id: "sex",           label: "Sex",             type: "enum",       required: true,  visibility: "public",  group: "Identity",
    options: ["Male", "Female", "Other"] },
  { id: "blood",         label: "Blood type",      type: "enum",       required: true,  visibility: "public",  group: "Identity",
    options: ["A+","A−","B+","B−","AB+","AB−","O+","O−"] },
  { id: "photo",         label: "Profile photo",   type: "image",      required: false, visibility: "public",  group: "Identity" },

  { id: "allergies",     label: "Drug allergies",  type: "list",       required: false, visibility: "public",  group: "Clinical",
    fields: ["name", "reaction", "severity", "since"] },
  { id: "conditions",    label: "Conditions",      type: "list",       required: false, visibility: "public",  group: "Clinical" },
  { id: "meds",          label: "Medications",     type: "list",       required: false, visibility: "public",  group: "Clinical" },
  { id: "vaccinations",  label: "Vaccinations",    type: "list",       required: false, visibility: "private", group: "Clinical", changed: true },

  { id: "emergency",     label: "Emergency contact", type: "contact",  required: true,  visibility: "public",  group: "Contacts" },
  { id: "gp",            label: "General physician", type: "contact",  required: false, visibility: "private", group: "Contacts" },

  { id: "insurance",     label: "Insurance policy", type: "policy",    required: false, visibility: "private", group: "Coverage" },
  { id: "labs",          label: "Lab reports",      type: "files",     required: false, visibility: "private", group: "Records" },
  { id: "imaging",       label: "Imaging files",    type: "files",     required: false, visibility: "private", group: "Records",
    changed: true, isNew: true },
];

function ProfileSchemaEditor() {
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
          <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 14, overflow: "hidden" }}>
            <div style={{
              display: "grid", gridTemplateColumns: "auto 1fr 110px 100px 110px 30px",
              gap: 12, padding: "8px 14px", background: "#F4F2EC",
              fontSize: 10, fontWeight: 600, letterSpacing: "0.08em",
              textTransform: "uppercase", color: "#6B6A63",
            }}>
              <div></div><div>Field</div><div>Type</div><div>Required</div><div>Visibility</div><div></div>
            </div>
            {PROFILE_SCHEMA.filter(f => f.group === g).map((f, i, arr) => (
              <SchemaRow key={f.id} field={f} last={i === arr.length - 1}/>
            ))}
          </div>
        </div>
      ))}

      <div style={{
        background: "#F8E5A1", color: "#5A4308", borderRadius: 14, padding: "12px 16px",
        display: "flex", alignItems: "center", gap: 10, marginTop: 8,
      }}>
        <Icon name="alert" size={16} sw={2}/>
        <div style={{ flex: 1, fontSize: 13 }}>
          Adding fields is non-breaking. Removing fields will hide data on existing profiles but won't delete it.
        </div>
        <button style={{
          background: "#5A4308", color: "#F8E5A1", border: "none",
          padding: "5px 12px", borderRadius: 999, fontWeight: 600, fontSize: 11, cursor: "pointer",
        }}>Read more</button>
      </div>
    </EditorShell>
  );
}

function SchemaRow({ field, last }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr 110px 100px 110px 30px",
      gap: 12, padding: "10px 14px", alignItems: "center",
      borderBottom: last ? "none" : "1px solid #ECE9E1",
      background: field.changed ? "#FFF8E4" : "#FFF",
    }}>
      <span style={{ cursor: "grab", color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>⋮⋮</span>
      <div>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
          display: "flex", alignItems: "center", gap: 6 }}>
          {field.label}
          {field.isNew && (
            <span style={{ background: "#DCEDD7", color: "#1F4A2C",
              padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
              letterSpacing: "0.06em" }}>NEW</span>
          )}
        </div>
        <div style={{ fontSize: 11, color: "#6B6A63", fontFamily: "JetBrains Mono, monospace" }}>
          {field.id}
        </div>
      </div>
      <TypePill type={field.type}/>
      <span style={{ fontSize: 12, color: field.required ? "#0E0E0C" : "#A8A69D", fontWeight: field.required ? 600 : 400 }}>
        {field.required ? "Required" : "Optional"}
      </span>
      <VisibilityPill state={field.visibility}/>
      <Icon name="chev" size={13} style={{ color: "#A8A69D" }}/>
    </div>
  );
}

function TypePill({ type }) {
  const palette = {
    text:    { bg: "#F4F2EC", ink: "#0E0E0C" },
    date:    { bg: "#CDE7F1", ink: "#14425A" },
    enum:    { bg: "#DCD3F0", ink: "#341A6E" },
    image:   { bg: "#FDD9C4", ink: "#6E2B0E" },
    list:    { bg: "#DCEDD7", ink: "#1F4A2C" },
    contact: { bg: "#F8E5A1", ink: "#5A4308" },
    policy:  { bg: "#FBE5E1", ink: "#5A1410" },
    files:   { bg: "#ECE9E1", ink: "#6B6A63" },
  };
  const p = palette[type] || palette.text;
  return (
    <span style={{
      background: p.bg, color: p.ink, padding: "3px 9px", borderRadius: 6,
      fontFamily: "JetBrains Mono, monospace", fontSize: 11, fontWeight: 600,
      width: "fit-content",
    }}>{type}</span>
  );
}

function VisibilityPill({ state }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 9px", borderRadius: 999,
      background: state === "public" ? "#DCEDD7" : "#ECE9E1",
      color: state === "public" ? "#1F4A2C" : "#6B6A63",
      fontSize: 11, fontWeight: 600, width: "fit-content",
    }}>
      <Icon name={state === "public" ? "globe" : "lock"} size={10} sw={2}/>
      {state === "public" ? "Public" : "Private"}
    </span>
  );
}

// =================================================================
// ADMIN SCHEMA — configure the partner admin panel
// =================================================================
const ADMIN_VIEWS = [
  { id: "dashboard", icon: "activity", label: "Dashboard",          enabled: true,  roles: "All staff" },
  { id: "patients",  icon: "user",     label: "Patients",           enabled: true,  roles: "All staff" },
  { id: "records",   icon: "flask",    label: "Records / labs",     enabled: true,  roles: "Clinicians, Lab" },
  { id: "claims",    icon: "shield",   label: "Insurance claims",   enabled: true,  roles: "Billing" },
  { id: "consents",  icon: "lock",     label: "Patient consents",   enabled: false, roles: "Admin", isNew: true },
];

const PATIENT_COLUMNS = [
  { id: "avatar",    label: "Avatar",        enabled: true  },
  { id: "name",      label: "Patient name",  enabled: true  },
  { id: "id",        label: "Vital ID",      enabled: true  },
  { id: "blood",     label: "Blood type",    enabled: true  },
  { id: "last",      label: "Last sync",     enabled: true  },
  { id: "clinician", label: "Linked doctor", enabled: true  },
  { id: "status",    label: "Status",        enabled: true  },
  { id: "policy",    label: "Insurance",     enabled: false, isNew: true },
];

function AdminSchemaEditor() {
  return (
    <EditorShell
      title="Admin views"
      subtitle="Configure which views and columns partner organisations see in their admin panel."
      actions={<button style={primaryBtn}>+ Add view</button>}
    >
      <div style={groupLabel}>Sidebar views</div>
      <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 14, overflow: "hidden", marginTop: 8, marginBottom: 24 }}>
        {ADMIN_VIEWS.map((v, i, arr) => (
          <div key={v.id} style={{
            display: "grid", gridTemplateColumns: "auto 1fr 200px 60px 30px",
            gap: 12, padding: "12px 14px", alignItems: "center",
            borderBottom: i < arr.length - 1 ? "1px solid #ECE9E1" : "none",
            background: v.isNew ? "#FFF8E4" : "#FFF",
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 10,
              background: v.enabled ? "#161512" : "#ECE9E1",
              color: v.enabled ? "#F4F2EC" : "#A8A69D",
              display: "grid", placeItems: "center" }}>
              <Icon name={v.icon} size={14} sw={1.75}/>
            </div>
            <div>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13.5,
                display: "flex", gap: 6, alignItems: "center" }}>
                {v.label}
                {v.isNew && (
                  <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                    padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700,
                    letterSpacing: "0.06em" }}>NEW</span>
                )}
              </div>
              <div style={{ fontSize: 11, color: "#6B6A63", fontFamily: "JetBrains Mono, monospace" }}>{v.id}</div>
            </div>
            <span style={{ fontSize: 12, color: "#6B6A63" }}>{v.roles}</span>
            <ToggleSwitch on={v.enabled}/>
            <Icon name="chev" size={13} style={{ color: "#A8A69D" }}/>
          </div>
        ))}
      </div>

      <div style={groupLabel}>Patient table columns</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginTop: 8 }}>
        {PATIENT_COLUMNS.map(c => (
          <div key={c.id} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
            background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 12,
          }}>
            <span style={{ cursor: "grab", color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>⋮⋮</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
                display: "flex", alignItems: "center", gap: 6 }}>
                {c.label}
                {c.isNew && (
                  <span style={{ background: "#DCEDD7", color: "#1F4A2C",
                    padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 700 }}>NEW</span>
                )}
              </div>
              <div style={{ fontSize: 11, color: "#6B6A63", fontFamily: "JetBrains Mono, monospace" }}>{c.id}</div>
            </div>
            <ToggleSwitch on={c.enabled}/>
          </div>
        ))}
      </div>
    </EditorShell>
  );
}

function ToggleSwitch({ on }) {
  return (
    <div style={{
      width: 36, height: 22, borderRadius: 999, position: "relative",
      background: on ? "#2E8B5E" : "#D9D2C0",
      transition: "background 0.18s ease",
    }}>
      <span style={{
        position: "absolute", top: 2, left: on ? 16 : 2,
        width: 18, height: 18, borderRadius: 999, background: "#FFF",
        transition: "left 0.18s cubic-bezier(0.22,1,0.36,1)",
      }}/>
    </div>
  );
}

const primaryBtn = {
  background: "#161512", color: "#F4F2EC", border: "none",
  padding: "8px 14px", borderRadius: 999,
  fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12, cursor: "pointer",
};

Object.assign(window, { ProfileSchemaEditor, AdminSchemaEditor, ToggleSwitch, primaryBtn });
