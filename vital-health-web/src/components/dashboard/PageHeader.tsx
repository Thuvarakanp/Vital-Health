import type { ReactNode } from "react";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  count?: string | number;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  count,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        gap: "var(--space-2)",
        marginBottom: "var(--space-3)",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        {eyebrow && (
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "var(--ink-3)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            {eyebrow}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: "-0.02em",
              color: "var(--ink-1)",
            }}
          >
            {title}
          </h1>
          {count != null && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                color: "var(--ink-3)",
              }}
            >
              {count}
            </span>
          )}
        </div>
        {description && (
          <p
            style={{
              margin: "8px 0 0",
              fontSize: 14,
              color: "var(--ink-2)",
              maxWidth: 640,
              lineHeight: 1.5,
            }}
          >
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="app-page-header-actions">{actions}</div>
      )}
    </header>
  );
}

// Reusable shell for a single dashboard view — padding, layout, slot for the
// scroll content. Pages compose this around their own content.
export interface ViewShellProps {
  children: ReactNode;
}

export function ViewShell({ children }: ViewShellProps) {
  return (
    <div
      className="app-content"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {children}
    </div>
  );
}
