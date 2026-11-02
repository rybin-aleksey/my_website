"use client";

import { openConsentSettings } from "./consent";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsentSettings}>
      Настройки cookies
    </button>
  );
}
