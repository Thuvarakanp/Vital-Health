"use client";

import { motion } from "framer-motion";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { Icon } from "@/components/primitives/Icon";
import type { ReactNode } from "react";

/* =============================================================
   AuthShell — shared layout for /login + /signup.
   Two-column on desktop (form on left, marketing on right).
   Stacks on mobile.
   ============================================================= */

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--canvas-sunk)",
        display: "grid",
        gridTemplateColumns: "1fr",
      }}
    >
      <style>{`
        @media (min-width: 1024px) {
          .auth-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      <div
        className="auth-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        {/* Form column */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 32,
            background: "var(--surface)",
          }}
        >
          <div style={{ padding: "0 0 32px" }}>
            <BrandLockup size={32} />
          </div>

          <div style={{ maxWidth: 380, width: "100%", margin: "0 auto" }}>
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: "-0.02em",
                color: "var(--ink-1)",
                lineHeight: 1.15,
              }}
            >
              {title}
            </h1>
            <p
              style={{
                margin: "12px 0 32px",
                fontSize: 14,
                color: "var(--ink-2)",
                lineHeight: 1.5,
              }}
            >
              {description}
            </p>
            {children}
            {footer && (
              <p
                style={{
                  margin: "24px 0 0",
                  fontSize: 13,
                  color: "var(--ink-2)",
                  textAlign: "center",
                }}
              >
                {footer}
              </p>
            )}
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: "var(--ink-3)",
              fontFamily: "var(--font-mono)",
              padding: "32px 0 0",
            }}
          >
            © Vital · HealthOS v3.5
          </p>
        </motion.div>

        {/* Marketing column — only renders on desktop via CSS grid above */}
        <div
          style={{
            display: "none",
            background: "var(--ink-1)",
            color: "var(--ink-inverse)",
            padding: 48,
            position: "relative",
            overflow: "hidden",
          }}
          className="auth-marketing"
        >
          <style>{`
            @media (min-width: 1024px) {
              .auth-marketing { display: flex !important; flex-direction: column; justify-content: space-between; }
            }
          `}</style>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: -120,
              right: -80,
              width: 380,
              height: 380,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at center, rgba(212,255,63,0.32) 0%, transparent 65%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: 999,
                fontSize: 11,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--brand-lime)",
              }}
            >
              <Icon name="sparkles" size={11} sw={2} /> Trusted in 12 Sri Lankan hospitals
            </span>
          </div>
          <div style={{ position: "relative", zIndex: 1, maxWidth: 480 }}>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 36,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                color: "var(--canvas-warm)",
              }}
            >
              Your medical record, ready when it matters.
            </p>
            <p
              style={{
                margin: "20px 0 0",
                fontSize: 15,
                color: "var(--ink-inverse-2)",
                lineHeight: 1.55,
              }}
            >
              One link. One scan. One tap. ER staff see what they need; the rest stays
              behind your passcode.
            </p>
          </div>
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <Stat label="Patients" value="48k" />
            <Stat label="Avg scan time" value="2.1s" />
            <Stat label="Partner hospitals" value="12" />
            <Stat label="Languages" value="3" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 16,
        padding: "16px 20px",
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: "-0.02em",
          color: "var(--brand-lime)",
        }}
      >
        {value}
      </p>
      <p
        style={{
          margin: "4px 0 0",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--ink-inverse-2)",
        }}
      >
        {label}
      </p>
    </div>
  );
}

export function AuthInput({
  label,
  type = "text",
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      <span
        style={{
          display: "block",
          fontSize: 12,
          fontWeight: 600,
          color: "var(--ink-2)",
          marginBottom: 6,
        }}
      >
        {label}
      </span>
      <input
        type={type}
        {...props}
        style={{
          width: "100%",
          padding: "12px 16px",
          border: "1px solid var(--border-strong)",
          borderRadius: 12,
          background: "var(--surface)",
          fontFamily: "var(--font-display)",
          fontSize: 14,
          color: "var(--ink-1)",
          outline: "none",
          transition: "border var(--dur) var(--ease-out)",
          boxSizing: "border-box",
        }}
        onFocus={e => (e.currentTarget.style.borderColor = "var(--ink-1)")}
        onBlur={e => (e.currentTarget.style.borderColor = "var(--border-strong)")}
      />
    </label>
  );
}

export function AuthPrimaryButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      style={{
        width: "100%",
        background: "var(--ink-1)",
        color: "var(--ink-inverse)",
        border: "none",
        borderRadius: 12,
        padding: "14px 16px",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14,
        cursor: "pointer",
        marginTop: 8,
        ...props.style,
      }}
    />
  );
}

export function SocialButton({
  brand,
  label,
}: {
  brand: "Google" | "Apple";
  label: string;
}) {
  return (
    <button
      style={{
        width: "100%",
        background: "var(--surface)",
        border: "1px solid var(--border-strong)",
        borderRadius: 12,
        padding: "12px 16px",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
        color: "var(--ink-1)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <BrandGlyph brand={brand} />
      {label}
    </button>
  );
}

function BrandGlyph({ brand }: { brand: "Google" | "Apple" }) {
  if (brand === "Google") {
    return (
      <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
      </svg>
    );
  }
  return (
    <svg width="14" height="16" viewBox="0 0 384 512" aria-hidden="true" fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}
