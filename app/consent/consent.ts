// Analytics consent for the English site: the stored choice, its expiry and change notifications.
// One mechanism for every analytics provider: PostHog and Google Analytics 4.

// Bump when the banner text, the purposes or the list of analytics providers change.
// A stored choice with another version is ignored and the banner asks again.
// 1: PostHog. 2: PostHog and Google Analytics.
export const CONSENT_VERSION = 2;
export const CONSENT_TTL_DAYS = 180;

// sensayapp.ru is built from the same code with NEXT_PUBLIC_SENSAY_LOCALE=ru (see app/locales).
// It has no banner and keeps its previous behaviour.
export const CONSENT_REQUIRED = (process.env.NEXT_PUBLIC_SENSAY_LOCALE || "en").toLowerCase() !== "ru";

const STORAGE_KEY = "sensay_consent";
const DAY_MS = 24 * 60 * 60 * 1000;

export type ConsentChoice = "granted" | "denied";

export type ConsentRecord = {
  choice: ConsentChoice;
  version: number;
  // ISO date and time of the choice.
  decidedAt: string;
};

export type ConsentSnapshot = {
  // "unset": no valid choice yet. "unavailable": the browser storage cannot be used.
  status: ConsentChoice | "unset" | "unavailable";
  record: ConsentRecord | null;
  // True while the banner is reopened from "Cookie settings".
  settingsOpen: boolean;
};

// Used on the server and for the first client render, so the banner is never in the server HTML.
const SERVER_SNAPSHOT: ConsentSnapshot = { status: "unavailable", record: null, settingsOpen: false };

let store: Storage | null | undefined;
let snapshot: ConsentSnapshot | undefined;
// Holds a choice for the current page only, when the browser storage cannot be used.
let memoryRecord: ConsentRecord | null = null;
const listeners = new Set<() => void>();

function storage(): Storage | null {
  if (store !== undefined) return store;
  try {
    const probe = STORAGE_KEY + "_probe";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    store = window.localStorage;
  } catch {
    store = null;
  }
  return store;
}

function isRecord(value: unknown): value is ConsentRecord {
  if (typeof value !== "object" || value === null) return false;
  const { choice, version, decidedAt } = value as Record<string, unknown>;
  return (choice === "granted" || choice === "denied") && typeof version === "number" && typeof decidedAt === "string";
}

function load(): Pick<ConsentSnapshot, "status" | "record"> {
  const s = storage();
  if (!s) return memoryRecord ? { status: memoryRecord.choice, record: memoryRecord } : { status: "unavailable", record: null };
  let record: ConsentRecord | null = null;
  let stored = false;
  try {
    const raw = s.getItem(STORAGE_KEY);
    stored = raw !== null;
    const parsed: unknown = JSON.parse(raw || "null");
    if (isRecord(parsed)) record = parsed;
  } catch {
    // A damaged value counts as no choice.
  }
  if (record) {
    const age = Date.now() - Date.parse(record.decidedAt);
    if (record.version === CONSENT_VERSION && age > -DAY_MS && age < CONSENT_TTL_DAYS * DAY_MS) {
      return { status: record.choice, record };
    }
  }
  // Expired, made under another version, or damaged: forget it and ask again.
  if (stored) {
    try {
      s.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to do: the choice is ignored anyway.
    }
  }
  return { status: "unset", record: null };
}

function update(next: Partial<ConsentSnapshot>) {
  snapshot = { ...getConsent(), ...next };
  listeners.forEach((listener) => listener());
}

// Another tab changed the choice.
function onStorage(event: StorageEvent) {
  if (event.key === null || event.key === STORAGE_KEY) update(load());
}

export function getConsent(): ConsentSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (!snapshot) {
    snapshot = { ...load(), settingsOpen: false };
    window.addEventListener("storage", onStorage);
  }
  return snapshot;
}

export function getServerConsent(): ConsentSnapshot {
  return SERVER_SNAPSHOT;
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Saves the choice with its date and the current version, then closes the banner.
export function setConsent(choice: ConsentChoice) {
  const record: ConsentRecord = { choice, version: CONSENT_VERSION, decidedAt: new Date().toISOString() };
  let saved = false;
  const s = storage();
  if (s) {
    try {
      s.setItem(STORAGE_KEY, JSON.stringify(record));
      saved = true;
    } catch {
      // Storage is full or blocked: keep the choice for this page only.
    }
  }
  memoryRecord = saved ? null : record;
  update({ status: choice, record, settingsOpen: false });
}

export function openConsentSettings() {
  update({ settingsOpen: true });
}

export function closeConsentSettings() {
  update({ settingsOpen: false });
}

// Consent Mode v2 signals for the Google tag (Google Analytics 4, Basic mode, see analytics.ts):
// the tag is loaded only after "granted", then receives these values through
// gtag("consent", "default", ...) and gtag("consent", "update", ...).
// Advertising signals stay denied: the site has no ads and no ad personalisation.
export function googleConsentSignals(status: ConsentSnapshot["status"]) {
  return {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: status === "granted" ? "granted" : "denied",
  } as const;
}
