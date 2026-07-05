"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DashSidebar } from "@/components/dashboard/Sidebar";
import { DashTopBar } from "@/components/dashboard/Hero";
import { ToasterProvider } from "@/components/dashboard/feedback";
import { PhonePreview } from "@/components/share/PhonePreview";

import { OverviewView } from "@/components/dashboard/views/Overview";
import { HealthCardView } from "@/components/dashboard/views/HealthCard";
import { MedicalHistoryView } from "@/components/medical/MedicalHistoryView";
import { MedicationsView } from "@/components/dashboard/views/Medications";
import { LabsView } from "@/components/dashboard/views/Labs";
import { AppointmentsView } from "@/components/dashboard/views/Appointments";
import { HospitalsView } from "@/components/dashboard/views/Hospitals";
import { InsuranceView } from "@/components/dashboard/views/Insurance";
import { PeopleView } from "@/components/dashboard/views/People";
import { SettingsView } from "@/components/dashboard/views/Settings";

// Sections that get the always-visible left phone preview.
const SECTIONS_WITH_PREVIEW = new Set(["overview", "share", "history"]);

export default function DashboardPage() {
  const [section, setSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Restore + persist collapse state across reloads
  useEffect(() => {
    const saved = localStorage.getItem("vital-sidebar-collapsed");
    if (saved !== null) setCollapsed(saved === "true");
  }, []);
  useEffect(() => {
    localStorage.setItem("vital-sidebar-collapsed", String(collapsed));
  }, [collapsed]);

  const content = () => {
    switch (section) {
      case "overview":    return <OverviewView onNavigate={setSection} />;
      case "share":       return <HealthCardView />;
      case "history":     return <MedicalHistoryView mode="patient" />;
      case "medications": return <MedicationsView />;
      case "labs":         return <LabsView />;
      case "appointments": return <AppointmentsView />;
      case "hospitals":    return <HospitalsView />;
      case "insurance":   return <InsuranceView />;
      case "people":      return <PeopleView />;
      case "settings":    return <SettingsView />;
      default:            return <OverviewView onNavigate={setSection} />;
    }
  };

  const showPreview = SECTIONS_WITH_PREVIEW.has(section);

  return (
    <ToasterProvider>
      <div className="app-shell">
        <DashSidebar
          active={section}
          onChange={setSection}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed(c => !c)}
        />
        <div
          className="app-overlay"
          data-open={sidebarOpen}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />

        <main className="app-main">
          <DashTopBar onMenuClick={() => setSidebarOpen(true)} />
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              data-has-preview={showPreview ? "1" : "0"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {content()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Sticky right phone preview — only on the relevant sections, and
            only visible on desktop widths (CSS-gated via .dash-phone-aside). */}
        {showPreview && (
          <aside className="dash-phone-aside" aria-label="Public profile preview">
            <PhonePreview />
          </aside>
        )}
      </div>
    </ToasterProvider>
  );
}
