import posthog from "posthog-js";

// Sends a landing event to PostHog. No-op on the server, when analytics is disabled,
// and until PostHog is started by the visitor's consent (see app/consent/analytics.ts).
export function reachGoal(goal: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_DISABLE_ANALYTICS === "true") return;
  if (!posthog.__loaded) return;
  posthog.capture(goal, params);
}
