import { useSyncExternalStore } from "react";
import { clearAnalyticsData } from "@/components/analytics/analytics";

export type Consent = "accepted" | "rejected";

// Поднять при существенном изменении политики: решения со старой версией
// не учитываются, Метрика не запускается, а баннер показывается снова.
const CONSENT_VERSION = 1;
const STORAGE_KEY = "cookie-consent";

const listeners = new Set<() => void>();
// undefined — хранилище ещё не читали, null — решения нет
let consent: Consent | null | undefined;
let settingsOpen = false;

function readStored(): Consent | null {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (stored?.version !== CONSENT_VERSION) return null;
    return stored.status === "accepted" || stored.status === "rejected" ? stored.status : null;
  } catch {
    return null;
  }
}

function getConsent() {
  if (consent === undefined) {
    consent = readStored();
    // tag.js дописывает данные при уходе со страницы, уже после отзыва согласия
    if (consent === "rejected") clearAnalyticsData();
  }
  return consent;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function apply(next: Consent | null) {
  const revoked = getConsent() === "accepted" && next !== "accepted";
  consent = next;
  settingsOpen = false;

  if (next === "rejected") clearAnalyticsData();
  // Запущенный tag.js со страницы не выгрузить: Вебвизор и счётчик
  // останавливает только новая загрузка документа
  if (revoked) {
    window.location.reload();
    return;
  }
  emit();
}

// Решение, принятое в другой вкладке
function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) apply(readStored());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function setConsent(status: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, version: CONSENT_VERSION }));
  } catch {
    // Хранилище недоступно: решение действует до закрытия страницы
  }
  apply(status);
}

export function openConsentSettings() {
  settingsOpen = true;
  emit();
}

/** undefined на сервере и при гидратации: решение ещё неизвестно. */
export function useConsent() {
  return useSyncExternalStore(subscribe, getConsent, () => undefined);
}

export function useConsentSettingsOpen() {
  return useSyncExternalStore(
    subscribe,
    () => settingsOpen,
    () => false,
  );
}
