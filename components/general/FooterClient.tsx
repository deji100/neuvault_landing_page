"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Pages that are a single image or frame (the store banner) show no footer. */
export function FooterGate({ children }: { children: ReactNode }) {
  return usePathname() === "/banner" ? null : children;
}

export function AnalyticsPreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("neuvault:analytics-preferences"))}>
      Analytics preferences
    </button>
  );
}
