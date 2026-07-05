"use client";

import { useState } from "react";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { AdminTopBar } from "@/components/admin/TopBar";
import { AdminDashboard } from "@/components/admin/Dashboard";
import { PatientsTable } from "@/components/admin/Patients";
import { RecordsView } from "@/components/admin/Records";
import { ClaimsView } from "@/components/admin/Claims";
import { SettingsView } from "@/components/admin/Settings";
import { MedicalHistoryView } from "@/components/medical/MedicalHistoryView";
import { ToasterProvider } from "@/components/dashboard/feedback";

const TITLES: Record<string, string> = {
  dashboard: "Overview",
  patients:  "Patients",
  history:   "Medical history",
  records:   "Records",
  claims:    "Insurance claims",
  settings:  "Settings",
};

export default function AdminPage() {
  const [nav, setNav] = useState("patients");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const content = () => {
    switch (nav) {
      case "dashboard": return <AdminDashboard />;
      case "patients":  return <PatientsTable />;
      case "history":   return <MedicalHistoryView mode="clinician" />;
      case "records":   return <RecordsView />;
      case "claims":    return <ClaimsView />;
      case "settings":  return <SettingsView />;
      default:          return <AdminDashboard />;
    }
  };

  return (
    <ToasterProvider>
      <div className="app-shell" style={{ background: "var(--surface)" }}>
        <AdminSidebar
          active={nav}
          onChange={setNav}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div
          className="app-overlay"
          data-open={sidebarOpen}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
        <main className="app-main">
          <AdminTopBar
            title={TITLES[nav]}
            onMenuClick={() => setSidebarOpen(true)}
          />
          {content()}
        </main>
      </div>
    </ToasterProvider>
  );
}
