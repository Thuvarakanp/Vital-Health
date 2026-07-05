"use client";

import { useState } from "react";
import { StudioTopBar } from "@/components/studio/StudioTopBar";
import { StudioSidebar } from "@/components/studio/StudioSidebar";
import { PreviewPane } from "@/components/studio/PreviewPane";
import { IdentityEditor, LogoMarksEditor } from "@/components/studio/BrandEditors";
import { ColorEditor, TypeEditor, ComponentsEditor } from "@/components/studio/TokenEditors";
import {
  IconLibraryEditor,
  ShadowsEditor,
  SpacingEditor,
  MotionEditor,
} from "@/components/studio/FoundationsEditors";
import {
  ProfileSchemaEditor,
  AdminSchemaEditor,
} from "@/components/studio/SchemaEditors";
import { CategoryDetail } from "@/components/studio/ComponentDetail";
import { MarketingEditor } from "@/components/studio/MarketingEditor";

function StubSection({ section }: { section: string }) {
  const title = section.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  return (
    <div style={{ padding: 48 }}>
      <h1 style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28,
        letterSpacing: "-0.02em", margin: 0,
      }}>
        {title}
      </h1>
      <p style={{ color: "var(--ink-2)", fontSize: 14 }}>
        This section is wired into the sidebar but the editor isn&apos;t built in this kit yet —
        drop in the matching editor when ready.
      </p>
    </div>
  );
}

export default function StudioPage() {
  const [section, setSection] = useState("brand");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const main = () => {
    if (section.startsWith("cat:")) {
      return <CategoryDetail category={section.slice(4)} />;
    }
    switch (section) {
      case "brand":          return <IdentityEditor />;
      case "logo":           return <LogoMarksEditor />;
      case "colors":         return <ColorEditor />;
      case "type":           return <TypeEditor />;
      case "icons":          return <IconLibraryEditor />;
      case "shadows":        return <ShadowsEditor />;
      case "spacing":        return <SpacingEditor />;
      case "motion":         return <MotionEditor />;
      case "components":     return <ComponentsEditor onSelect={cat => setSection(`cat:${cat}`)} />;
      case "profile-schema": return <ProfileSchemaEditor />;
      case "admin-schema":   return <AdminSchemaEditor />;
      case "marketing":      return <MarketingEditor />;
      default:               return <StubSection section={section} />;
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      background: "var(--surface)",
    }}>
      <StudioTopBar onMenuClick={() => setSidebarOpen(true)} />
      <div className="app-shell" style={{ flex: 1, minHeight: 0 }}>
        <StudioSidebar
          active={section}
          onChange={setSection}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div
          className="app-overlay"
          data-open={sidebarOpen}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
        <main className="app-main" style={{ overflowY: "auto", background: "var(--surface)" }}>
          {main()}
        </main>
        <div className="studio-preview">
          <PreviewPane context={section} />
        </div>
      </div>
    </div>
  );
}
