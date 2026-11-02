import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent/CookieSettingsButton";
import { PAGE_FADE } from "@/components/PageTransition/PageTransition";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026, Алексей Рыбин</p>
        <div className={styles.links}>
          <CookieSettingsButton className={styles.link} />
          <Link href="/privacy-policy/" transitionTypes={[PAGE_FADE]} className={styles.link}>
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
