"use client";

/* =============================================================
   Appointments view — upcoming visits, 6-month checkup reminder,
   and connected clinics. Sri Lanka context: Asiri, Lanka Hospital,
   Nawaloka, Durdans, Apollo (also operates in SL).
   ============================================================= */

import { useState } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import { useToast } from "../feedback";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import {
  addPill,
  cardSurface,
  primaryBtn,
  sectionHeader,
  sectionSummary,
  sectionTitle,
} from "../styles";

type AppointmentStatus = "upcoming" | "today" | "tomorrow" | "past";

interface Appointment {
  id: string;
  doctor: string;
  specialty: string;
  hospital: string;
  date: string; // human readable
  time: string;
  status: AppointmentStatus;
  reason: string;
  bookingRef?: string;
}

interface Clinic {
  id: string;
  name: string;
  type: "Hospital" | "Lab" | "Clinic";
  city: string;
  phone: string;
  preferred?: boolean;
  swatch: string;
  ink: string;
}

interface ReminderRule {
  id: string;
  label: string;
  cadence: string;
  nextDue: string;
  status: "due" | "scheduled" | "overdue";
}

const APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    doctor: "Dr. K. Iyer",
    specialty: "GP · Diabetes follow-up",
    hospital: "Asiri Central · Colombo 10",
    date: "Tomorrow · 6 Jun",
    time: "10:30 AM",
    status: "tomorrow",
    reason: "Quarterly HbA1c review + Metformin renewal",
    bookingRef: "ASI-784221",
  },
  {
    id: "apt-2",
    doctor: "Dr. R. Menon",
    specialty: "Cardiology",
    hospital: "Lanka Hospital · Colombo 05",
    date: "18 Jun",
    time: "3:00 PM",
    status: "upcoming",
    reason: "Annual ECG + BP review",
    bookingRef: "LH-2026-1145",
  },
  {
    id: "apt-3",
    doctor: "Dental Hygienist",
    specialty: "Routine cleaning",
    hospital: "Nawaloka · Colombo 02",
    date: "2 Jul",
    time: "11:15 AM",
    status: "upcoming",
    reason: "6-monthly cleaning + check",
  },
];

const REMINDERS: ReminderRule[] = [
  {
    id: "rem-1",
    label: "Full check-up",
    cadence: "Every 6 months",
    nextDue: "Due in 18 days",
    status: "due",
  },
  {
    id: "rem-2",
    label: "Blood work (HbA1c, lipids)",
    cadence: "Every 3 months · Diabetic",
    nextDue: "Scheduled · 18 Jun with Dr. Menon",
    status: "scheduled",
  },
  {
    id: "rem-3",
    label: "Eye check",
    cadence: "Yearly · Diabetic retinopathy screen",
    nextDue: "Overdue by 2 months",
    status: "overdue",
  },
  {
    id: "rem-4",
    label: "Dental check",
    cadence: "Every 6 months",
    nextDue: "Scheduled · 2 Jul",
    status: "scheduled",
  },
];

const CLINICS: Clinic[] = [
  {
    id: "asiri",
    name: "Asiri Central",
    type: "Hospital",
    city: "Norris Canal Rd, Colombo 10",
    phone: "+94 11 466 5500",
    preferred: true,
    swatch: "var(--emergency-bg)",
    ink: "var(--emergency-ink)",
  },
  {
    id: "lanka-hospital",
    name: "Lanka Hospital",
    type: "Hospital",
    city: "Elvitigala Mw, Colombo 05",
    phone: "+94 11 553 0000",
    swatch: "var(--sky)",
    ink: "var(--sky-ink)",
  },
  {
    id: "nawaloka",
    name: "Nawaloka Hospital",
    type: "Hospital",
    city: "Deshamanya HK Dharmadasa Mw, Colombo 02",
    phone: "+94 11 555 7777",
    swatch: "var(--mint)",
    ink: "var(--mint-ink)",
  },
  {
    id: "asiri-labs",
    name: "Asiri Labs",
    type: "Lab",
    city: "Multiple branches · Western Province",
    phone: "+94 11 452 3300",
    swatch: "var(--butter)",
    ink: "var(--butter-ink)",
  },
];

export function AppointmentsView() {
  const { toast } = useToast();
  const [openBook, setOpenBook] = useState(false);

  useRegisterPageHeader({
    eyebrow: "Care",
    title: "Appointments",
    description: "Upcoming visits, routine checkup reminders, and your clinics.",
    actions: (
      <button
        onClick={() => {
          setOpenBook(true);
          toast({
            title: "Book appointment",
            description: "Pick a clinic, doctor, date — confirmation by SMS.",
            tone: "info",
            icon: "calendar",
          });
        }}
        style={primaryBtn}
      >
        <Icon name="plus" size={13} sw={2.2} /> Book appointment
      </button>
    ),
  });

  const upcoming = APPOINTMENTS.filter(a => a.status !== "past");
  const dueReminders = REMINDERS.filter(r => r.status === "due" || r.status === "overdue");

  return (
    <ViewShell>
      {/* ── Needs attention banner — soonest upcoming or overdue ── */}
      {dueReminders.length > 0 && (
        <section
          style={{
            background:
              "linear-gradient(135deg, var(--emergency-bg) 0%, var(--peach) 100%)",
            borderRadius: 24,
            padding: 20,
            display: "grid",
            gridTemplateColumns: "auto minmax(0, 1fr) auto",
            gap: 14,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "var(--emergency)",
              color: "var(--ink-inverse)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <Icon name="alert" size={18} sw={2} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 15,
                color: "var(--emergency-ink)",
              }}
            >
              {dueReminders.length} routine check
              {dueReminders.length === 1 ? "" : "s"} due
            </div>
            <div style={{ fontSize: 12.5, color: "var(--emergency-ink)", opacity: 0.8 }}>
              {dueReminders.map(r => r.label).join(" · ")}
            </div>
          </div>
          <button
            onClick={() => setOpenBook(true)}
            style={{
              background: "var(--emergency)",
              color: "var(--ink-inverse)",
              border: "none",
              padding: "9px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 12.5,
              cursor: "pointer",
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            Book now
          </button>
        </section>
      )}

      {/* ── Upcoming appointments ── */}
      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Upcoming visits</h2>
            <p style={sectionSummary}>
              {upcoming.length === 0
                ? "Nothing scheduled."
                : `${upcoming.length} ${upcoming.length === 1 ? "appointment" : "appointments"} on the calendar`}
            </p>
          </div>
          <button onClick={() => setOpenBook(true)} style={addPill}>
            <Icon name="plus" size={12} sw={2.2} /> Add
          </button>
        </header>
        {upcoming.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <div className="health-section-rows">
            {upcoming.map(a => (
              <AppointmentRow key={a.id} appointment={a} />
            ))}
          </div>
        )}
      </section>

      {/* ── Reminders / 6-month rhythm ── */}
      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Care reminders</h2>
            <p style={sectionSummary}>
              Routine checks set up for your conditions and age — Vital nudges you when due.
            </p>
          </div>
        </header>
        <div className="health-section-rows">
          {REMINDERS.map(r => (
            <ReminderRow key={r.id} reminder={r} />
          ))}
        </div>
      </section>

      {/* ── Connected clinics ── */}
      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Your clinics</h2>
            <p style={sectionSummary}>
              {CLINICS.length} hospitals & labs synced — tap any to call or get directions.
            </p>
          </div>
        </header>
        <div className="health-section-rows">
          {CLINICS.map(c => (
            <ClinicRow key={c.id} clinic={c} />
          ))}
        </div>
      </section>
    </ViewShell>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

function AppointmentRow({ appointment }: { appointment: Appointment }) {
  const { toast } = useToast();
  const tonePalette =
    appointment.status === "today"
      ? { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", icon: "alert" as IconName }
      : appointment.status === "tomorrow"
      ? { bg: "var(--butter)", ink: "var(--butter-ink)", icon: "calendar" as IconName }
      : { bg: "var(--sky)", ink: "var(--sky-ink)", icon: "calendar" as IconName };

  return (
    <article className="health-item-card" style={{ alignItems: "flex-start" }}>
      <div
        className="health-item-icon"
        style={{ background: tonePalette.bg, color: tonePalette.ink }}
      >
        <Icon name={tonePalette.icon} size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
            }}
          >
            {appointment.doctor}
          </span>
          <span
            style={{
              fontSize: 12.5,
              color: "var(--ink-2)",
            }}
          >
            {appointment.specialty}
          </span>
        </div>
        <div
          style={{
            marginTop: 4,
            fontSize: 12.5,
            color: "var(--ink-2)",
            lineHeight: 1.5,
          }}
        >
          {appointment.hospital}
        </div>
        <div
          style={{
            marginTop: 6,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: tonePalette.bg,
            color: tonePalette.ink,
            padding: "3px 9px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          <Icon name="calendar" size={10} sw={2.2} />
          {appointment.date} · {appointment.time}
        </div>
        {appointment.reason && (
          <div
            style={{
              marginTop: 8,
              fontSize: 12.5,
              color: "var(--ink-2)",
              lineHeight: 1.5,
            }}
          >
            {appointment.reason}
          </div>
        )}
        {appointment.bookingRef && (
          <div
            style={{
              marginTop: 4,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--ink-3)",
            }}
          >
            Ref · {appointment.bookingRef}
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0 }}>
        <button
          onClick={() => toast({
            title: "Reschedule",
            description: `${appointment.doctor} · ${appointment.hospital}`,
            tone: "info",
            icon: "calendar",
          })}
          style={{
            background: "var(--canvas-sunk)",
            color: "var(--ink-1)",
            border: "none",
            padding: "6px 12px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 12,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Reschedule
        </button>
      </div>
    </article>
  );
}

function ReminderRow({ reminder }: { reminder: ReminderRule }) {
  const palette =
    reminder.status === "overdue"
      ? { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", dot: "var(--emergency)" }
      : reminder.status === "due"
      ? { bg: "var(--butter)", ink: "var(--butter-ink)", dot: "var(--warning)" }
      : { bg: "var(--healthy-bg)", ink: "var(--healthy-ink)", dot: "var(--healthy)" };
  return (
    <article className="health-item-card" style={{ alignItems: "center" }}>
      <div
        className="health-item-icon"
        style={{ background: palette.bg, color: palette.ink }}
      >
        <Icon name="activity" size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 15.5,
            color: "var(--ink-1)",
          }}
        >
          {reminder.label}
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 3 }}>
          {reminder.cadence}
        </div>
      </div>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: palette.bg,
          color: palette.ink,
          padding: "4px 10px",
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      >
        <span
          aria-hidden="true"
          style={{ width: 6, height: 6, borderRadius: 999, background: palette.dot }}
        />
        {reminder.nextDue}
      </span>
    </article>
  );
}

function ClinicRow({ clinic }: { clinic: Clinic }) {
  const { toast } = useToast();
  return (
    <article className="health-item-card" style={{ alignItems: "center" }}>
      <div
        className="health-item-icon"
        style={{
          background: clinic.swatch,
          color: clinic.ink,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 13,
        }}
      >
        {clinic.name
          .split(" ")
          .map(s => s[0])
          .slice(0, 2)
          .join("")}
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
            }}
          >
            {clinic.name}
          </span>
          {clinic.preferred && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                background: "var(--healthy-bg)",
                color: "var(--healthy-ink)",
                padding: "2px 8px",
                borderRadius: 999,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Preferred
            </span>
          )}
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 3 }}>
          {clinic.type} · {clinic.city}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
          {clinic.phone}
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <a
          href={`tel:${clinic.phone.replace(/\s/g, "")}`}
          aria-label={`Call ${clinic.name}`}
          style={{
            background: "var(--ink-1)",
            color: "var(--ink-inverse)",
            padding: "8px 10px",
            borderRadius: 999,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            textDecoration: "none",
          }}
        >
          <Icon name="phone" size={12} sw={2} />
        </a>
        <button
          onClick={() => toast({
            title: `Book at ${clinic.name}`,
            description: `Pick a doctor, see slots, confirm via SMS.`,
            tone: "info",
            icon: "calendar",
          })}
          style={{
            background: "var(--canvas-sunk)",
            color: "var(--ink-1)",
            border: "none",
            padding: "8px 12px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 12,
            cursor: "pointer",
          }}
        >
          Book
        </button>
      </div>
    </article>
  );
}
