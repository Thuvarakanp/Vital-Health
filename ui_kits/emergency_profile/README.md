# Vital · HealthOS Emergency — Public Web View

This is the no-login web page a responder, ER doctor, or family member lands on when they scan a Vital QR code or tap the NFC card. It's the user-facing "API" of the whole product, so the bar for clarity is highest here.

## Files

- `index.html` — single static page, pure HTML + CSS using `colors_and_type.css` tokens

## Design choices

- **Single column on mobile, two-column grid above 600px** — laid out so the most critical info (drug allergies) is full-width and the supporting info (conditions, meds) sits below.
- **Blood badge is oversized** (96px) — scannable from across an ambulance.
- **Fixed dark CTA pill** in the lower-center contains a one-tap red "Call <emergency contact>" button so a responder never has to scroll to find help.
- **No login, no chrome, no scripts.** Loads instantly, prints cleanly, works offline once cached. The page exposes only what the patient has marked Public.
- **`VTL · VTHRN · A+ · v3.5`** footer string is the canonical compact identity stamp — also matches the QR caption.
