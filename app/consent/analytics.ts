import posthog from "posthog-js";
import { CONSENT_REQUIRED, getConsent, subscribeConsent } from "./consent";

// Kill switch: NEXT_PUBLIC_DISABLE_ANALYTICS=true keeps analytics off whatever the visitor chose.
const disabled = process.env.NEXT_PUBLIC_DISABLE_ANALYTICS === "true";
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const posthogConfig = { api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST, defaults: "2026-08-30" } as const;

// Options the library adds to every fetch() it makes. An aborted signal put here cancels each
// PostHog request of this tab before it is sent, including retries of requests that failed earlier.
const fetchOptions: { cache?: RequestCache; signal?: AbortSignal } = {};

// PostHog keeps its data under "ph_" and its own opt-out flag under "__ph_opt_in_out_".
const POSTHOG_DATA = "ph_";
const POSTHOG_OPT_OUT_FLAG = "__ph_opt_in_out_";

type AnalyticsProvider = {
  // Called when the visitor has accepted analytics cookies. Safe to call again.
  start(): void;
  // Called when the visitor rejects or withdraws consent: stop collecting, delete what was stored.
  stop(): void;
};

// Deletes cookies and browser storage entries whose names start with one of the prefixes.
function removeStored(prefixes: string[]) {
  const match = (name: string) => prefixes.some((prefix) => name.startsWith(prefix));
  try {
    // A cookie is removed only when the domain matches the one it was set with, so try every level.
    const labels = window.location.hostname.split(".");
    const domains = [""];
    for (let i = 0; i < labels.length - 1; i++) domains.push("; domain=." + labels.slice(i).join("."));
    for (const pair of document.cookie.split(";")) {
      const name = pair.split("=")[0].trim();
      if (!match(name)) continue;
      for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  } catch {
    // Cookies are blocked: nothing was stored.
  }
  for (const getStore of [() => window.localStorage, () => window.sessionStorage]) {
    try {
      const store = getStore();
      const names: string[] = [];
      for (let i = 0; i < store.length; i++) {
        const name = store.key(i);
        if (name && match(name)) names.push(name);
      }
      names.forEach((name) => store.removeItem(name));
    } catch {
      // Storage is blocked: nothing was stored.
    }
  }
}

const posthogProvider: AnalyticsProvider = {
  start() {
    if (!token) return;
    if (!posthog.__loaded) {
      // A flag left by an earlier withdrawal would keep the library silent.
      removeStored([POSTHOG_OPT_OUT_FLAG]);
      posthog.init(token, {
        ...posthogConfig,
        // opt_out_capturing() then also deletes what the library keeps in the browser.
        opt_out_persistence_by_default: true,
        // Send each event at once. With batching an event can wait up to 3 seconds in a queue
        // and would leave the browser after the visitor has withdrawn consent.
        request_batching: false,
        fetch_options: fetchOptions,
      });
      return;
    }
    if (posthog.has_opted_out_capturing()) {
      // Consent given again on the same page: let requests through again and continue under
      // a new anonymous identity. The page view of this page was already sent, the library
      // does not send it twice.
      delete fetchOptions.signal;
      posthog.reset(true);
      posthog.opt_in_capturing({ captureEventName: false });
    }
  },
  stop() {
    if (posthog.__loaded) {
      if (!posthog.has_opted_out_capturing()) posthog.opt_out_capturing();
      // The library retries requests that failed (ad blocker, network) and does not stop on opt-out.
      const cancelled = new AbortController();
      cancelled.abort();
      fetchOptions.signal = cancelled.signal;
      // The opt-out flag must stay while the library is in memory: it is what keeps it silent.
      removeStored([POSTHOG_DATA]);
    } else {
      removeStored([POSTHOG_DATA, POSTHOG_OPT_OUT_FLAG]);
    }
  },
};

// Google Analytics 4 joins this list later as one more provider (Consent Mode v2, Basic):
// start() loads the Google tag and sends googleConsentSignals() from ./consent,
// stop() sends the denied signals and deletes the "_ga" cookies with removeStored().
const providers: AnalyticsProvider[] = [posthogProvider];

function apply() {
  if (disabled) return;
  if (!CONSENT_REQUIRED) {
    // sensayapp.ru, unchanged: PostHog starts whenever a token is configured.
    if (token && !posthog.__loaded) posthog.init(token, posthogConfig);
    return;
  }
  const { status } = getConsent();
  if (status === "granted") providers.forEach((provider) => provider.start());
  // No answer yet: nothing starts, nothing stored earlier is read or deleted.
  else if (status === "denied" || posthog.__loaded) providers.forEach((provider) => provider.stop());
}

// Runs once from instrumentation-client.ts, before the page becomes interactive.
export function startAnalytics() {
  apply();
  if (CONSENT_REQUIRED) subscribeConsent(apply);
}
