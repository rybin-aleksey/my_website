"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useConsent } from "@/components/CookieConsent/consent";
import { loadBitrix24, recordBitrix24Page } from "./crmTracking";

function Bitrix24Tracker() {
  const pathname = usePathname();

  // Скрипт вставляется вручную, а не через next/script: защита от подмены
  // контактов должна встать раньше, чем он выполнится
  useEffect(() => {
    loadBitrix24();
  }, []);

  // Клиентские переходы: скрипт не перезапускается, страницу дописываем сами
  useEffect(() => {
    recordBitrix24Page();
  }, [pathname]);

  return null;
}

// Как и Метрика, монтируется только после согласия на аналитические cookies
export function Bitrix24() {
  const consent = useConsent();
  return consent === "accepted" ? <Bitrix24Tracker /> : null;
}
