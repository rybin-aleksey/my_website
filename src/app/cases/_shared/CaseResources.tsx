import { PillLink } from "@/components/PillLink/PillLink";
import styles from "./CaseResources.module.css";

export type CaseResource = {
  title: string;
  links: { label: string; href: string | null }[];
};

// Строки «Ссылка на …» под обложкой. Строка без единого адреса не показывается,
// кнопка без адреса внутри строки — тоже.
export function CaseResources({
  resources,
  className,
}: {
  resources: CaseResource[];
  className?: string;
}) {
  const visible = resources
    .map(({ title, links }) => ({ title, links: links.filter((link) => link.href) }))
    .filter(({ links }) => links.length > 0);

  if (visible.length === 0) return null;

  return (
    <div className={`${styles.list} ${className ?? ""}`}>
      {visible.map(({ title, links }) => (
        <div key={title} className={styles.resource}>
          <p className={styles.title}>{title}</p>
          <div className={styles.links}>
            {links.map(({ label, href }) => (
              <PillLink
                key={label}
                href={href!}
                variant="secondary"
                size="M"
                external
                className={styles.link}
              >
                {label}
              </PillLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
