import type { Platform } from "@/app/hooks/usePlatform";
import { trackEvent, type EventParams } from "@/app/consent/analytics";
import { downloadFormat } from "@/app/utils/downloads";

// Sends a site event to PostHog and Google Analytics. No-op on the server, when analytics is
// disabled, and until the visitor accepts analytics (see app/consent/analytics.ts).
export function reachGoal(goal: string, params?: EventParams): void {
  trackEvent(goal, params);
}

// Where on the site the control that started the download is placed.
export type DownloadLocation =
  | "hero_button" // main button of the first screen on desktop
  | "pricing_button" // wide button in the pricing block of the landing page
  | "pricing_picker" // platform picker opened from the pricing block
  | "header_picker" // platform picker opened from the header button
  | "article_picker" // platform picker opened from the block that closes an article
  | "picker" // platform picker opened from any other button
  | "download_page_button" // wide button on /download
  | "download_page_list" // list of files on /download
  | "old_landing_button" // main button of /old-landing
  | "old_landing_list"; // list of files in the dialog of /old-landing

// One click that starts the download of one installer file. Call it only from a link to a file:
// opening the platform picker is not a download. Both systems add the page address themselves.
export function trackDownloadClick(platform: Platform, url: string, location: DownloadLocation): void {
  const name = platform.replace(/-/g, "_");
  const format = downloadFormat(url);
  trackEvent(
    "click_download_button",
    { download_platform: name, download_format: format, button_location: location },
    // What PostHog received before these parameters existed, kept so that older and newer events
    // can be read together.
    { platform: { [name]: true }, format },
  );
}
