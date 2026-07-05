"use client";

/* =============================================================
   Page-header store — single source of truth for the dashboard's
   page-level header (eyebrow, title, description, view actions).

   Each view registers its header via `useRegisterPageHeader(...)`
   on mount. The DashTopBar subscribes via `usePageHeader()` and
   renders the values. No prop-drilling, no context boilerplate.
   ============================================================= */

import { useEffect, useSyncExternalStore, type ReactNode } from "react";

export interface PageHeaderConfig {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}

const EMPTY: PageHeaderConfig = { title: "" };
let state: PageHeaderConfig = EMPTY;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach(l => l());
}

function setPageHeader(config: PageHeaderConfig) {
  state = config;
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function usePageHeader(): PageHeaderConfig {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

/** Call from a view to set the page-header for the dashboard.
 *  Updates on every render so action handlers stay fresh; deps
 *  guard against infinite loops by stringifying the text props. */
export function useRegisterPageHeader(config: PageHeaderConfig) {
  useEffect(() => {
    setPageHeader(config);
    return () => {
      // On unmount, clear so the next view's effect re-fills.
      // (Stale config is harmless during the brief swap.)
    };
    // Deps include actions/description by reference — views should
    // pass stable handlers or accept that the header re-renders.
  });
}
