import posthog from "posthog-js";
import { CONSENT_REQUIRED, getConsent, googleConsentSignals, subscribeConsent } from "./consent";

// Kill switch: NEXT_PUBLIC_DISABLE_ANALYTICS=true keeps analytics off whatever the visitor chose.
const disabled = process.env.NEXT_PUBLIC_DISABLE_ANALYTICS === "true";
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
// Google Analytics 4 measurement ID, "G-...". Without it Google Analytics stays off.
const googleId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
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

// What the Google tag reads from window: its command queue and the "ga-disable-<ID>" switch.
const googleGlobals = () => window as unknown as { dataLayer?: unknown[] } & Record<string, unknown>;

// Queues a command for the Google tag. The tag expects the `arguments` object itself, not an array.
const gtag: (...command: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  googleGlobals().dataLayer?.push(arguments);
};

// The Google tag script was added to this page.
let googleTagAdded = false;
// The visitor's consent is in force for Google Analytics right now.
let googleCollecting = false;

// The Google tag holds some events for a few seconds before it sends them and has no command to
// drop them. While consent is withdrawn, requests of this tab to Google Analytics are answered
// here and do not leave the browser. The wrappers are installed once, at the first withdrawal,
// and pass every other request through unchanged.
let googleRequestsBlocked = false;
let googleGuardInstalled = false;

function blockGoogleRequests() {
  googleRequestsBlocked = true;
  if (googleGuardInstalled) return;
  googleGuardInstalled = true;
  const toGoogleAnalytics = (target: unknown) => {
    if (!googleRequestsBlocked) return false;
    try {
      const url = typeof target === "string" ? target : target instanceof URL ? target.href : (target as Request).url;
      return /(^|\.)(google-analytics\.com|analytics\.google\.com)$/.test(new URL(url, window.location.href).hostname);
    } catch {
      return false;
    }
  };
  const originalFetch = window.fetch;
  window.fetch = (input, init) =>
    toGoogleAnalytics(input) ? Promise.resolve(new Response(null, { status: 204 })) : originalFetch.call(window, input, init);
  if (typeof navigator.sendBeacon === "function") {
    const originalBeacon = navigator.sendBeacon;
    navigator.sendBeacon = (url, data) => (toGoogleAnalytics(url) ? true : originalBeacon.call(navigator, url, data));
  }
}

// Google Analytics 4 through gtag.js with Consent Mode v2 in Basic mode: the Google tag is not
// loaded before consent, so nothing reaches Google until then. Page views, also on navigation
// inside the site, are sent by the tag itself (Enhanced measurement of the GA4 web stream).
const googleProvider: AnalyticsProvider = {
  start() {
    if (!googleId) return;
    const w = googleGlobals();
    googleCollecting = true;
    googleRequestsBlocked = false;
    w[`ga-disable-${googleId}`] = false;
    if (googleTagAdded) {
      // Consent given again on the same page. The page view of this page was already sent.
      gtag("consent", "update", googleConsentSignals("granted"));
      return;
    }
    googleTagAdded = true;
    w.dataLayer = w.dataLayer || [];
    // Order from Google's guide: default state, then the visitor's choice, then the tag config.
    gtag("consent", "default", googleConsentSignals("denied"));
    gtag("consent", "update", googleConsentSignals("granted"));
    // No Google signals and no ad personalisation: the site has no ads.
    gtag("set", "allow_google_signals", false);
    gtag("set", "allow_ad_personalization_signals", false);
    gtag("js", new Date());
    gtag("config", googleId);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(googleId);
    document.head.appendChild(script);
  },
  stop() {
    if (!googleId) return;
    googleCollecting = false;
    if (googleTagAdded) {
      // Google's own switch: with it the tag creates no new events and writes no cookies.
      googleGlobals()[`ga-disable-${googleId}`] = true;
      // Events the tag already holds would still be sent within a few seconds.
      blockGoogleRequests();
      gtag("consent", "update", googleConsentSignals("denied"));
    }
    // _ga and _ga_<container id>.
    removeStored(["_ga"]);
  },
};

const providers: AnalyticsProvider[] = [posthogProvider, googleProvider];

// Providers were started on this page.
let running = false;

function apply() {
  if (disabled) return;
  if (!CONSENT_REQUIRED) {
    // sensayapp.ru, unchanged: PostHog starts whenever a token is configured. No Google Analytics.
    if (token && !posthog.__loaded) posthog.init(token, posthogConfig);
    return;
  }
  const { status } = getConsent();
  if (status === "granted") {
    providers.forEach((provider) => provider.start());
    running = true;
  } else if (status === "denied" || running) {
    // No answer yet and nothing running: nothing stored earlier is read or deleted.
    providers.forEach((provider) => provider.stop());
    running = false;
  }
}

// Runs once from instrumentation-client.ts, before the page becomes interactive.
export function startAnalytics() {
  apply();
  if (CONSENT_REQUIRED) subscribeConsent(apply);
}

// Parameters of a site event. Google Analytics takes only plain values.
export type EventParams = Record<string, string | number>;

// Sends one site event, with the same name and parameters, to every analytics system that is
// collecting on this page. Before the visitor accepts and after consent is withdrawn nothing is
// sent and nothing is queued for later. `posthogOnly` holds properties for PostHog alone.
export function trackEvent(name: string, params: EventParams = {}, posthogOnly: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || disabled) return;
  // After a withdrawal the library is still loaded, and drops the event itself.
  if (posthog.__loaded) posthog.capture(name, { ...params, ...posthogOnly });
  if (googleCollecting) gtag("event", name, params);
}
