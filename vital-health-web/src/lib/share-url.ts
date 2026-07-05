/**
 * Build the real public-profile URL for a patient slug.
 *
 * In dev this resolves to `http://localhost:3000/c/vthrn`.
 * In production it resolves to whatever origin the app is deployed on.
 * Falls back to the `vital.app` brand URL during SSR / static build —
 * client code re-renders with the real origin immediately on hydration.
 */
export function shareUrl(slug: string): string {
  if (typeof window === "undefined") return `https://vital.app/c/${slug}`;
  return `${window.location.origin}/c/${slug}`;
}

/** Short version for display (drops the protocol). */
export function shareUrlShort(slug: string): string {
  return shareUrl(slug).replace(/^https?:\/\//, "");
}
