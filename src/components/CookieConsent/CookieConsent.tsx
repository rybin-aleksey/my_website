"use client";

import Link from "next/link";
import { PAGE_FADE } from "@/components/PageTransition/PageTransition";
import { setConsent, useConsent, useConsentSettingsOpen } from "./consent";
import styles from "./CookieConsent.module.css";

export function CookieConsent() {
  const consent = useConsent();
  const settingsOpen = useConsentSettingsOpen();

  if (consent === undefined || (consent !== null && !settingsOpen)) return null;

  return (
    <section
      className={[styles.banner, consent !== null && styles.reopened].filter(Boolean).join(" ")}
      aria-label="Согласие на cookies"
    >
      <div className={styles.text}>
        <p>Мы используем cookies, чтобы улучшать работу сайта.</p>
        <Link href="/privacy-policy/" transitionTypes={[PAGE_FADE]} className={styles.link}>
          Политика конфиденциальности
        </Link>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.reject} onClick={() => setConsent("rejected")}>
          Отклонить
        </button>
        <button type="button" className={styles.accept} onClick={() => setConsent("accepted")}>
          Принять
        </button>
      </div>
    </section>
  );
}
