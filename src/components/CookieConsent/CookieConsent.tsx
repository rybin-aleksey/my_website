"use client";

import Link from "next/link";
import { PAGE_FADE } from "@/components/PageTransition/PageTransition";
import { setConsent, useConsent } from "./consent";
import styles from "./CookieConsent.module.css";

export function CookieConsent() {
  const consent = useConsent();

  // undefined — решение ещё не прочитано, null — его нет: тогда и показываем баннер
  if (consent !== null) return null;

  return (
    <section className={styles.banner} aria-label="Уведомление о cookies">
      <div className={styles.text}>
        <p>Мы используем cookies, чтобы улучшать работу сайта.</p>
        <Link href="/privacy-policy/" transitionTypes={[PAGE_FADE]} className={styles.link}>
          Политика конфиденциальности
        </Link>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.accept} onClick={() => setConsent("accepted")}>
          Хорошо
        </button>
      </div>
    </section>
  );
}
