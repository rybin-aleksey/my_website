import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Goal } from "@/components/analytics/analytics";
import styles from "./PillLink.module.css";

type PillLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "L" | "M" | "Responsive";
  /** Иконка стрелки ↗ (в макете — только у primary-кнопок внешних ссылок). */
  withArrow?: boolean;
  /** Открывать в новой вкладке (внешние ссылки, PDF). */
  external?: boolean;
  /** Скачивать файл под этим именем (только вместе с external). */
  download?: string;
  /** Цель Яндекс Метрики, которая отправляется при клике. */
  goal?: Goal;
  className?: string;
};

// Button / Pill из UI-kit. Все кнопки в макетах — навигационные, поэтому это ссылка.
export function PillLink({
  href,
  children,
  variant = "primary",
  size = "L",
  withArrow = false,
  external = false,
  download,
  goal,
  className,
}: PillLinkProps) {
  const classes = [
    styles.pill,
    styles[variant],
    styles[`size${size}`],
    withArrow && styles.withArrow,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <Image
          src="/icons/arrow-up-right.svg"
          alt=""
          width={24}
          height={24}
          className={styles.icon}
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        download={download}
        data-goal={goal}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-goal={goal}>
      {content}
    </Link>
  );
}
