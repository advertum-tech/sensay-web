"use client";

import type { ReactNode } from "react";
import { openConsentSettings } from "./consent";

// Reopens the consent bar so the visitor can change the choice at any time.
// ph-no-capture: clicks on consent controls are never sent to analytics.
export default function CookieSettingsButton({ className = "", children = "Cookie settings" }: {
  className?: string; children?: ReactNode;
}) {
  return <button type="button" className={`ph-no-capture ${className}`} onClick={openConsentSettings}>{children}</button>;
}
