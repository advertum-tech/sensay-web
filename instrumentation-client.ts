import { startAnalytics } from "./app/consent/analytics";

// PostHog starts only after the visitor accepts analytics cookies (see app/consent).
startAnalytics();
