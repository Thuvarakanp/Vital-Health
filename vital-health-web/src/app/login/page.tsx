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

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    // No backend yet — simulate a brief wait and route to the dashboard.
    window.setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <AuthShell
      title="Welcome back."
      description="Sign in to your Vital account to see your health card, manage privacy, and add records."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            style={{ color: "var(--ink-1)", fontWeight: 600, textDecoration: "none" }}
          >
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={submit}>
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
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <label style={{ fontSize: 12, color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" /> Remember me
          </label>
          <a
            href="#"
            onClick={e => e.preventDefault()}
            style={{ fontSize: 12, color: "var(--ink-1)", fontWeight: 600 }}
          >
            Forgot password?
          </a>
        </div>
        <AuthPrimaryButton type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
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
