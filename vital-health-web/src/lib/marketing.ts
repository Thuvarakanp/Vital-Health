// Vital — 30-day Instagram launch campaign.
// Built around content-pillar repetition rather than novelty-per-post.
// All copy obeys the brand bible: no exclamation marks, sentence case,
// no marketing hype ("revolutionise", "seamless"), no emoji.

import type { IconName } from "./icons";

// =====================================================================
// BRAND VOICE — bio, profile, founder pitch
// =====================================================================

export const BRAND_VOICE = {
  handle: "@vital.healthos",
  displayName: "Vital · HealthOS",
  bio: [
    "Your health, always with you.",
    "Emergency-ready medical profile. One link, one scan, one tap.",
    "Built with Apollo Hospital · Chennai",
    "↓ Get your free card",
  ],
  link: "vital.app/start",
  // Profile picture spec — what should sit in the circle
  profileImage: {
    background: "var(--brand-ink)",
    mark: "VitalMark (lime variant)",
    safeArea: "120px circle inside 320px square",
    note: "Solid ink with the lime V centered. Avoid the sparkle at this size — illegible under 88px.",
  },
  founderPitch:
    "Vital is the medical profile that travels with you — a scannable card with your blood type, allergies, conditions and meds, ready when it matters. Built so a stranger in an emergency can find what saves your life in under five seconds.",
  oneLiner: "The medical profile that travels with you.",
} as const;

// =====================================================================
// CONTENT PILLARS — the 6 themes the campaign rotates through
// =====================================================================

export interface Pillar {
  id: string;
  name: string;
  description: string;
  /** Pastel surface for visual identity in the calendar + posters. */
  swatch: string;
  ink: string;
  icon: IconName;
  /** Approx target percentage of monthly posts. */
  share: number;
  /** Voice notes — how the pillar is written. */
  voice: string;
  hashtags: string[];
}

export const PILLARS: Pillar[] = [
  {
    id: "emergency",
    name: "Emergency-ready",
    description:
      "The hook. When seconds matter — blood type, allergies, contacts in plain sight on the lock screen.",
    swatch: "var(--emergency-bg)",
    ink: "var(--emergency-ink)",
    icon: "alert",
    share: 25,
    voice: "Direct. Specific. Never alarmist — calm authority over panic.",
    hashtags: ["#EmergencyReady", "#MedicalID", "#FirstAid", "#HealthTech"],
  },
  {
    id: "family",
    name: "Family first",
    description:
      "Manage parents, kids, siblings — one app, multiple profiles. Especially powerful for the elderly-parent angle in India.",
    swatch: "var(--mint)",
    ink: "var(--mint-ink)",
    icon: "user",
    share: 18,
    voice: "Warm. Domestic. 'Looking after the people you love.'",
    hashtags: ["#FamilyHealth", "#ParentCare", "#CaregiverLife", "#HealthRecords"],
  },
  {
    id: "doctor-trust",
    name: "Doctor-trusted",
    description:
      "Apollo partnership, verified clinicians, direct lab sync. Builds credibility this category needs.",
    swatch: "var(--sky)",
    ink: "var(--sky-ink)",
    icon: "hospital",
    share: 15,
    voice: "Quiet authority. Cite, don't claim. Real names, real institutions.",
    hashtags: ["#HealthcareIndia", "#DigitalHealth", "#ApolloHospital", "#Telemedicine"],
  },
  {
    id: "the-card",
    name: "The card",
    description:
      "Tactile, visual, novel. The NFC card and the QR code — what makes Vital instantly demoable.",
    swatch: "var(--brand-lime)",
    ink: "var(--brand-ink)",
    icon: "qr",
    share: 14,
    voice: "Product-first. Show, don't tell. Tactile language — tap, snap, scan.",
    hashtags: ["#NFC", "#QRCode", "#WearableTech", "#HealthcareInnovation"],
  },
  {
    id: "plain-truth",
    name: "Plain truth",
    description:
      "Health literacy. Decode lab values, explain ICD codes, demystify medical jargon — earn trust by teaching.",
    swatch: "var(--butter)",
    ink: "var(--butter-ink)",
    icon: "sparkles",
    share: 16,
    voice: "Teacher mode. Short. Specific. One idea per post.",
    hashtags: ["#HealthLiteracy", "#KnowYourNumbers", "#PatientEducation", "#WellnessIndia"],
  },
  {
    id: "your-data",
    name: "You own your data",
    description:
      "Ownership, privacy, export anytime. Differentiates Vital from hospital-locked records.",
    swatch: "var(--lilac)",
    ink: "var(--lilac-ink)",
    icon: "lock",
    share: 12,
    voice: "Confident. Calm. Privacy as a feature, not a fear-button.",
    hashtags: ["#HealthData", "#PrivacyMatters", "#DataOwnership", "#DigitalRights"],
  },
];

// =====================================================================
// POSTER TEMPLATES — 8 reusable layouts
// =====================================================================

export interface PosterTemplate {
  id: string;
  name: string;
  /** Aspect ratio class — square for feed, vertical for stories. */
  aspect: "1:1" | "9:16" | "4:5";
  surface: "paper" | "ink" | "lime" | "pastel";
  /** Which pillars suit this template. */
  worksFor: string[];
  use: string;
}

export const POSTER_TEMPLATES: PosterTemplate[] = [
  {
    id: "bold-paper",
    name: "Bold statement · paper",
    aspect: "1:1",
    surface: "paper",
    worksFor: ["emergency", "plain-truth", "your-data"],
    use: "One big editorial line on cream paper. Use when the copy is the whole idea.",
  },
  {
    id: "bold-ink",
    name: "Bold statement · ink",
    aspect: "1:1",
    surface: "ink",
    worksFor: ["the-card", "doctor-trust", "your-data"],
    use: "Same as paper but inverted — lime accent on dark. Punchier, scrolls-stopping.",
  },
  {
    id: "stat",
    name: "Stat card",
    aspect: "1:1",
    surface: "pastel",
    worksFor: ["plain-truth", "doctor-trust", "the-card"],
    use: "Single big number + 1-line context. Best for facts that surprise.",
  },
  {
    id: "quote",
    name: "Quote card",
    aspect: "1:1",
    surface: "paper",
    worksFor: ["doctor-trust", "family", "emergency"],
    use: "Doctor / customer quote with attribution. Trust signal.",
  },
  {
    id: "feature",
    name: "Product spotlight",
    aspect: "4:5",
    surface: "paper",
    worksFor: ["the-card", "plain-truth"],
    use: "Mock product UI + 3-line value prop. Show, don't tell.",
  },
  {
    id: "card-hero",
    name: "Card hero",
    aspect: "1:1",
    surface: "lime",
    worksFor: ["the-card"],
    use: "The physical NFC card center stage on lime. Most ownable visual.",
  },
  {
    id: "family",
    name: "Family scenario",
    aspect: "4:5",
    surface: "pastel",
    worksFor: ["family", "emergency"],
    use: "Two-tone with peach + paper. Scenario over feature.",
  },
  {
    id: "how",
    name: "How it works · 3 steps",
    aspect: "1:1",
    surface: "paper",
    worksFor: ["plain-truth", "the-card"],
    use: "Three numbered steps with icons. Educational.",
  },
];

// =====================================================================
// 30-DAY CALENDAR
// =====================================================================

export interface CalendarPost {
  day: number;
  weekday: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  pillarId: string;
  templateId: string;
  format: "Feed" | "Story" | "Carousel" | "Reel";
  hook: string;
  caption: string;
  cta?: string;
}

// Helper: indices cycle through the week as we go through 30 days starting Monday
const WEEKDAYS: CalendarPost["weekday"][] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function day(
  d: number,
  pillarId: string,
  templateId: string,
  format: CalendarPost["format"],
  hook: string,
  caption: string,
  cta?: string,
): CalendarPost {
  return { day: d, weekday: WEEKDAYS[(d - 1) % 7], pillarId, templateId, format, hook, caption, cta };
}

export const CALENDAR: CalendarPost[] = [
  // ===== Week 1 — Launch & emergency hook =====
  day(1, "the-card", "card-hero", "Feed",
    "Meet Vital.",
    "Your blood type, allergies and emergency contacts on one card. Tap, scan, or share the link. Built so a stranger in an emergency can help you in under five seconds.",
    "Tap the link to set yours up — free."),
  day(2, "emergency", "bold-paper", "Feed",
    "When seconds matter.",
    "An ER doctor needs three things in the first 30 seconds: blood type, allergies, what you're already taking. Vital puts all three on a scannable card you can share before you even speak.",
    "vital.app/start"),
  day(3, "plain-truth", "stat", "Feed",
    "4 out of 5 people can't recall their blood type in an emergency.",
    "Not a problem you should have to solve under pressure. Set it once on Vital, and it travels with you wherever you go.",
    "Set your card →"),
  day(4, "doctor-trust", "quote", "Feed",
    "What clinicians say.",
    "\"Half my ER intake is spent extracting basic history that should already be in front of me.\" — Dr. K. Iyer, Apollo Hospital, Chennai. Vital fixes that one missing minute."),
  day(5, "the-card", "feature", "Carousel",
    "Three ways to share — one source of truth.",
    "Slide 1: NFC card · Slide 2: QR scan · Slide 3: shareable link. Same data, same privacy controls, same instant access. Choose what fits the moment.",
    "Slide through →"),
  day(6, "your-data", "bold-ink", "Feed",
    "Your record. Your control.",
    "Public sections show on every scan. Private sections need your passcode. Toggle any time — it updates the next person who scans, instantly.",
    ""),
  day(7, "family", "family", "Story",
    "Sunday check-in.",
    "If your parents needed an ambulance today, would the responders find their medications list? One Vital profile per person, all managed from your phone.",
    "Add a family profile →"),

  // ===== Week 2 — Family + doctor trust =====
  day(8, "family", "bold-paper", "Feed",
    "For the people you look after.",
    "Manage up to five profiles on one Vital account. Your parents' meds, your child's allergies, your own card — all in one calm place.",
    ""),
  day(9, "doctor-trust", "stat", "Feed",
    "12,000+ Apollo network hospitals · 0 setup forms.",
    "Vital syncs directly with Apollo. Walk into any branch and your record is already there — no forms, no faxes, no waiting room paperwork.",
    "How sync works →"),
  day(10, "plain-truth", "how", "Carousel",
    "How to read your HbA1c.",
    "Slide 1: what HbA1c measures. Slide 2: what your number means. Slide 3: what to ask your doctor next visit. We translate the chart so you can have the conversation."),
  day(11, "the-card", "card-hero", "Reel",
    "30 seconds. One tap.",
    "Open phone. Tap NFC card. Profile loads. That's the whole demo. Reel script: hands-only, no voiceover, single tap close-up.",
    "Order yours — included with Pro."),
  day(12, "emergency", "quote", "Feed",
    "Customer story.",
    "\"My mother had a fall in Coimbatore. The ER had her insulin dose and her cardiologist's name from her Vital card before we landed.\" — Anitha R., Chennai."),
  day(13, "family", "feature", "Feed",
    "One screen. The whole family.",
    "A single dashboard showing every profile you manage with completion rings and recent activity. Built so checking in takes a glance, not a sitting.",
    "See the dashboard →"),
  day(14, "your-data", "bold-paper", "Story",
    "What happens to your record if you stop using Vital?",
    "You export it. Full FHIR-compliant JSON + a printable PDF. Take it to any other platform — or print it for your wallet. Your record stays yours.",
    "Export anytime →"),

  // ===== Week 3 — Card spotlight + education =====
  day(15, "the-card", "card-hero", "Feed",
    "The NFC card.",
    "Wallet-sized. Battery-free. Lasts a decade. Tap any iPhone or Android to your card and the responder sees your emergency profile, no app install required.",
    "Order yours →"),
  day(16, "plain-truth", "stat", "Feed",
    "73% of Indians don't have a written list of their medications.",
    "Not because they don't care — because the list keeps changing. Vital updates it the moment your prescription is renewed.",
    ""),
  day(17, "doctor-trust", "feature", "Carousel",
    "What your doctor sees.",
    "Slide 1: the admin panel. Slide 2: lab results timeline. Slide 3: medication history. Built with clinicians, not against them — they get more useful data faster.",
    ""),
  day(18, "emergency", "bold-ink", "Feed",
    "Lock screen ready.",
    "Your blood type, allergies and emergency contact, visible without unlocking your phone. Set up in 90 seconds. Updates automatically.",
    "Set it up →"),
  day(19, "family", "quote", "Feed",
    "From a Vital user.",
    "\"My dad refuses to use apps. He carries his Vital card in his wallet. When his cardiologist changed his beta-blocker last week, the card updated. He didn't have to do anything.\" — Praveen K."),
  day(20, "your-data", "bold-paper", "Feed",
    "Encrypted. End-to-end. Yours.",
    "Vital records are encrypted on your device and on our servers. We can't read them. Only people you've granted access can — and you can revoke access in one tap.",
    "Privacy notes →"),
  day(21, "the-card", "how", "Reel",
    "Adding your first allergy.",
    "Reel script: 6-second screen recording, no voiceover, captions only. Open Vital → tap Allergies → search 'Penicillin' → set severity → done.",
    ""),

  // ===== Week 4 — Stories, social proof, recap =====
  day(22, "emergency", "feature", "Feed",
    "The card a stranger can use.",
    "No app to install. No login. Tap your NFC card to any phone or scan the QR — they see exactly what you've marked public. Nothing else. Designed for the worst day, by people thinking about it on the best.",
    ""),
  day(23, "doctor-trust", "bold-ink", "Feed",
    "Built with Apollo Hospital.",
    "Vital records are designed in partnership with practising clinicians at Apollo Chennai. The fields, the formats, the workflow — all reviewed by the people who actually use them in the ER.",
    "Read the partnership note →"),
  day(24, "plain-truth", "stat", "Feed",
    "12 fields. 90 seconds. A complete emergency profile.",
    "Name, age, blood type, four allergies, three meds, two conditions, two contacts. The minimum a paramedic needs to act safely. Most users finish setup in under two minutes.",
    "Start now →"),
  day(25, "family", "bold-paper", "Story",
    "Tag the person who looks after everyone.",
    "Tag a sibling. Tag the cousin who remembers Amma's appointments. Tag yourself if it's you. Vital takes some of the weight off the family caregiver.",
    "Share →"),
  day(26, "the-card", "feature", "Carousel",
    "From phone to card to scanner.",
    "Slide 1: the dashboard you build it on. Slide 2: the QR code on your screen. Slide 3: the NFC card in a wallet. Slide 4: a paramedic's phone reading it. Same data, four formats.",
    ""),
  day(27, "your-data", "quote", "Feed",
    "A note on AI.",
    "We don't train models on your medical record. We don't sell it. We don't use it for ads. You set what's public on your card. Everything else stays encrypted, on your terms.",
    "Privacy policy →"),
  day(28, "emergency", "card-hero", "Feed",
    "The card in your wallet that could save your life.",
    "Slim. Tappable. Always with you. Order yours with Pro — or build a free QR-only card to start.",
    "Compare plans →"),
  day(29, "plain-truth", "how", "Carousel",
    "Decoding your blood report.",
    "Slide 1: HbA1c. Slide 2: lipid panel. Slide 3: creatinine + eGFR. We explain the four most common values your doctor looks at first — and what to do if yours are off.",
    ""),
  day(30, "the-card", "bold-ink", "Feed",
    "30 days in.",
    "Thank you for following along. If Vital has helped you or someone you love this month, share your card or tell a friend. The next emergency will catch someone unprepared — make sure it isn't you.",
    "vital.app/start"),
];

// =====================================================================
// CAPTION LIBRARY — reusable copy patterns
// =====================================================================

export interface CaptionEntry {
  id: string;
  pillarId: string;
  text: string;
  cta: string;
  /** Where this fits best. */
  best: "Feed" | "Story" | "Carousel" | "Reel" | "Any";
}

export const CAPTIONS: CaptionEntry[] = [
  // Emergency
  { id: "em-1", pillarId: "emergency", best: "Feed",
    text: "An ER doctor has 30 seconds to know three things: blood type, allergies, current medications. Vital puts those three things on a scannable card.",
    cta: "Get your card →" },
  { id: "em-2", pillarId: "emergency", best: "Story",
    text: "If you collapsed on the street today, would the person who calls for help know what to tell them?",
    cta: "Build a profile in 90s" },
  { id: "em-3", pillarId: "emergency", best: "Feed",
    text: "Your wallet has your name and your blood group. Vital adds the part that matters — what you're allergic to and what you're taking.",
    cta: "Get yours →" },
  { id: "em-4", pillarId: "emergency", best: "Reel",
    text: "The minute a stranger can act on your behalf, you become safer. Vital is that minute.",
    cta: "Set up free →" },

  // Family
  { id: "fa-1", pillarId: "family", best: "Feed",
    text: "If your parents had to call an ambulance today, would the responders find their medication list? Vital lets you keep theirs up to date from your phone.",
    cta: "Add a family profile" },
  { id: "fa-2", pillarId: "family", best: "Story",
    text: "One account. Up to five profiles. Yours, theirs, your kids'.",
    cta: "Compare plans" },
  { id: "fa-3", pillarId: "family", best: "Carousel",
    text: "The hidden job of being the family caregiver: remembering everyone's medications. Vital does the remembering so you can be the family.",
    cta: "" },
  { id: "fa-4", pillarId: "family", best: "Feed",
    text: "Tag the sibling who keeps the family medical history in their head. Show them the easier way.",
    cta: "" },

  // Doctor trust
  { id: "dt-1", pillarId: "doctor-trust", best: "Feed",
    text: "Vital was designed with clinicians at Apollo Hospital. The fields, the formats and the workflow are theirs. We just built the software around them.",
    cta: "Read the partnership note" },
  { id: "dt-2", pillarId: "doctor-trust", best: "Feed",
    text: "Your lab results, your prescriptions, your doctor's notes — synced directly from Apollo, in your pocket, in real time.",
    cta: "How sync works" },
  { id: "dt-3", pillarId: "doctor-trust", best: "Story",
    text: "Verified Apollo clinicians can push reports straight to your Vital card. No more PDF email chains.",
    cta: "" },
  { id: "dt-4", pillarId: "doctor-trust", best: "Feed",
    text: "We don't write our own medical guidance. Vital surfaces what your real doctor put on your record. That's the only kind that should matter.",
    cta: "" },

  // The card
  { id: "tc-1", pillarId: "the-card", best: "Reel",
    text: "Tap. Profile loads. That's the demo.",
    cta: "Order yours" },
  { id: "tc-2", pillarId: "the-card", best: "Feed",
    text: "The NFC card is wallet-sized, battery-free, lasts a decade. Tap any phone to it and your emergency profile loads — no app required.",
    cta: "Compare plans" },
  { id: "tc-3", pillarId: "the-card", best: "Feed",
    text: "Three ways to share, one record: NFC card, QR code, shareable link. Pick the one that fits the moment.",
    cta: "See all three" },
  { id: "tc-4", pillarId: "the-card", best: "Carousel",
    text: "What's on the card: blood type, allergies, conditions, medications, emergency contact. What's not on the card: anything you marked private.",
    cta: "" },

  // Plain truth
  { id: "pt-1", pillarId: "plain-truth", best: "Carousel",
    text: "Reading your blood test: HbA1c is the average over three months. LDL is the cholesterol that clogs. eGFR is how well your kidneys filter. The other lines are context for these three.",
    cta: "Read the full guide" },
  { id: "pt-2", pillarId: "plain-truth", best: "Feed",
    text: "ICD-10 codes look like jargon because they are jargon. Vital translates them into plain language on your record — and keeps the code for your doctor.",
    cta: "" },
  { id: "pt-3", pillarId: "plain-truth", best: "Story",
    text: "Did you know your blood type can change after major surgery? It shouldn't, but it does happen. Vital flags it for review.",
    cta: "" },
  { id: "pt-4", pillarId: "plain-truth", best: "Feed",
    text: "Severe, moderate, mild. The three words a paramedic needs to triage an allergy. Make sure yours uses them.",
    cta: "Check your card" },

  // Your data
  { id: "yd-1", pillarId: "your-data", best: "Feed",
    text: "Your record is encrypted on your device and on our servers. We can't read it. Only people you've granted access can — and you can revoke access in one tap.",
    cta: "Privacy notes" },
  { id: "yd-2", pillarId: "your-data", best: "Story",
    text: "Export your full record at any time. FHIR-compliant JSON for engineers, PDF for everyone else. Take it to any other platform — or print it for your wallet.",
    cta: "" },
  { id: "yd-3", pillarId: "your-data", best: "Feed",
    text: "We don't train models on your medical record. We don't sell it. We don't use it for ads. The business model is the subscription, not the data.",
    cta: "Read why" },
  { id: "yd-4", pillarId: "your-data", best: "Feed",
    text: "Public on every scan. Private behind your passcode. Toggle any time — it updates the next person who scans, instantly.",
    cta: "See the toggles" },
];

// =====================================================================
// HASHTAG SETS
// =====================================================================

export interface HashtagSet {
  id: string;
  name: string;
  tags: string[];
  use: string;
}

export const HASHTAG_SETS: HashtagSet[] = [
  {
    id: "core",
    name: "Brand core",
    tags: ["#Vital", "#VitalHealth", "#HealthOS", "#YourHealthAlwaysWithYou"],
    use: "Use on every post. Builds brand search recall.",
  },
  {
    id: "emergency",
    name: "Discovery · emergency",
    tags: ["#EmergencyReady", "#MedicalID", "#FirstAid", "#HealthTech", "#ICEContact"],
    use: "Mix with core when the post leads on the emergency angle.",
  },
  {
    id: "family",
    name: "Discovery · family",
    tags: ["#FamilyHealth", "#ParentCare", "#CaregiverLife", "#HealthRecords", "#SeniorCare"],
    use: "Reach the caregiver audience — usually the daughter / son in their 30s.",
  },
  {
    id: "geo",
    name: "Geo · India",
    tags: ["#HealthcareIndia", "#WellnessIndia", "#ChennaiHealth", "#ApolloHospital", "#StartupIndia"],
    use: "Geo-discoverability. Drop ApolloHospital where the partnership is on-brief.",
  },
  {
    id: "education",
    name: "Education",
    tags: ["#HealthLiteracy", "#KnowYourNumbers", "#PatientEducation", "#LabResults", "#PreventiveCare"],
    use: "Plain-truth pillar. Avoid mixing with #FirstAid / emergency tags.",
  },
];

// =====================================================================
// ASSET CHECKLIST — what to commission / generate
// =====================================================================

export interface AssetEntry {
  id: string;
  kind: "Photography" | "Product UI" | "Illustration" | "Video";
  title: string;
  use: string;
  /** Prompt that can be pasted into Midjourney, Firefly, Imagen. */
  prompt: string;
  status: "Needed" | "In progress" | "Have it";
}

export const ASSETS: AssetEntry[] = [
  {
    id: "card-in-hand",
    kind: "Photography",
    title: "Hand holding the NFC card",
    use: "Card hero posters · NFC explainers · About page",
    prompt:
      "Editorial close-up photograph of a hand holding a wallet-sized white card with a small dark logo, on a warm cream paper background, soft natural window light from upper left, mid-contrast, no overlay text, shallow depth of field, hand belongs to a 30-year-old South Indian person, candid not posed, evokes calm and trust — not corporate stock. Aspect 1:1, 4096px.",
    status: "Needed",
  },
  {
    id: "tap-moment",
    kind: "Photography",
    title: "Tap moment — card to phone",
    use: "Reels · how-it-works carousels · the-card pillar",
    prompt:
      "Editorial photograph of an NFC card being tapped to the back of a modern smartphone on a warm wooden desk, top-down angle, natural window light, shows hand-to-card-to-phone interaction, no UI visible on phone screen (will composite later), warm-paper aesthetic, slightly desaturated, no harsh shadows. Aspect 1:1, 4096px.",
    status: "Needed",
  },
  {
    id: "family-moment",
    kind: "Photography",
    title: "Parent-and-child quiet moment",
    use: "Family-first pillar · Sunday check-in posts",
    prompt:
      "Editorial photograph of a middle-aged South Indian woman seated at a kitchen table with her elderly father, both looking at a phone she is holding, warm afternoon light, candid not posed, both clothed simply in everyday Indian wear, mid-contrast, warm-paper tones, evokes care and competence — not sentimentality. Aspect 4:5, 4096px.",
    status: "Needed",
  },
  {
    id: "doctor-scene",
    kind: "Photography",
    title: "Clinician with tablet",
    use: "Doctor-trust pillar · partnership posts",
    prompt:
      "Editorial photograph of a South Indian doctor in scrubs reviewing a tablet, in a softly-lit clinic corridor, mid-30s, professional but warm expression, no stethoscope cliché, no patient visible, no Apollo branding (we'll add the trust signal in copy), mid-contrast, natural lighting. Aspect 1:1, 4096px.",
    status: "Needed",
  },
  {
    id: "card-on-desk",
    kind: "Photography",
    title: "Card flat-lay on paper desk",
    use: "Product photography for Pro upsell · email assets",
    prompt:
      "Top-down editorial photograph of a white NFC card centered on a warm cream paper background, beside a fountain pen and a stethoscope tip, soft window light, mid-contrast, generous negative space, minimal composition, evokes a doctor's desk circa 1960s. Aspect 1:1, 4096px.",
    status: "Needed",
  },
  {
    id: "product-dashboard",
    kind: "Product UI",
    title: "Dashboard hero screenshot",
    use: "Product spotlight posters · feature carousels",
    prompt:
      "Screen capture of /dashboard at 1440px viewport — the hero greeting, vitals strip, and allergies panel visible. Already production-ready in vital-health-web. Export as PNG with transparent background or crop tightly.",
    status: "Have it",
  },
  {
    id: "product-card",
    kind: "Product UI",
    title: "My health card screen",
    use: "Card hero · NFC explainers",
    prompt:
      "Screen capture of /dashboard My health card section — the dark capsule with big QR + Vithuran G. + VTL identity stamp. Crop to the dark capsule with 32px padding around it.",
    status: "Have it",
  },
  {
    id: "product-emergency",
    kind: "Product UI",
    title: "Emergency profile (public web view)",
    use: "Emergency-ready pillar · how-it-works",
    prompt:
      "Screen capture of ui_kits/emergency_profile/index.html at 414px viewport (mobile). Show the brand strip, blood badge, allergies, conditions. This is what a paramedic actually sees.",
    status: "Have it",
  },
  {
    id: "anim-tap",
    kind: "Illustration",
    title: "Tap-to-view illustration loop",
    use: "Reels intro · website hero animation",
    prompt:
      "Looping vector illustration of a hand tapping an NFC card against a phone, ink + lime + paper palette only, 2-second loop, line-art style matching Lucide stroke weight (1.75px), warm paper background, no realism — geometric and confident. Output as Lottie JSON or animated SVG.",
    status: "Needed",
  },
  {
    id: "video-explainer",
    kind: "Video",
    title: "60-second product explainer",
    use: "Pinned post · website hero · paid ads",
    prompt:
      "60-second narrated video covering: (1) the problem in 10s — an ER scene shot mostly hands and ceiling, (2) the product in 30s — screen recording of the mobile app, (3) the card in 15s — close-up of NFC tap, (4) the CTA in 5s — type-only on cream. Editorial, mid-contrast, warm tones, calm voiceover (Indian English). Bricolage Grotesque type, JetBrains Mono for stats.",
    status: "Needed",
  },
];
