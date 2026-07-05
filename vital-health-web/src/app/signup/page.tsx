"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AuthShell,
  AuthInput,
  AuthPrimaryButton,
  SocialButton,
} from "@/components/auth/AuthShell";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    // New users go through onboarding first.
    window.setTimeout(() => router.push("/onboarding"), 600);
  };

  return (
    <AuthShell
      title="Create your Vital account."
      description="One profile per person. You can manage family members later from the dashboard."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            style={{ color: "var(--ink-1)", fontWeight: 600, textDecoration: "none" }}
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit}>
        <AuthInput
          label="Full name"
          autoComplete="name"
          placeholder="Vithuran Ganeshan"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <AuthInput
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <AuthInput
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <label
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 8,
            fontSize: 12,
            color: "var(--ink-2)",
            marginBottom: 8,
            lineHeight: 1.5,
          }}
        >
          <input
            type="checkbox"
            checked={agree}
            onChange={e => setAgree(e.target.checked)}
            style={{ marginTop: 3 }}
            required
          />
          <span>
            I agree to the{" "}
            <a href="#" onClick={e => e.preventDefault()} style={{ color: "var(--ink-1)", fontWeight: 600 }}>
              terms
            </a>{" "}
            and{" "}
            <a href="#" onClick={e => e.preventDefault()} style={{ color: "var(--ink-1)", fontWeight: 600 }}>
              privacy policy
            </a>
            . My medical data is private by default.
          </span>
        </label>
        <AuthPrimaryButton type="submit" disabled={busy || !agree}>
          {busy ? "Creating account…" : "Create account"}
        </AuthPrimaryButton>
      </form>

      <Divider />

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <SocialButton brand="Google" label="Continue with Google" />
        <SocialButton brand="Apple" label="Continue with Apple" />
      </div>
    </AuthShell>
  );
}

function Divider() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        margin: "24px 0",
      }}
    >
      <span style={{ flex: 1, height: 1, background: "var(--border-strong)" }} />
      <span style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Or
      </span>
      <span style={{ flex: 1, height: 1, background: "var(--border-strong)" }} />
    </div>
  );
}
