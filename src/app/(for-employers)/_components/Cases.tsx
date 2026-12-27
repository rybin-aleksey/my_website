import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PAGE_FADE } from "@/components/PageTransition/PageTransition";
import { Tag, TagList } from "@/components/Tag/Tag";
import styles from "./Cases.module.css";

type CaseCardData = {
  href: string;
  name: string;
  description: string;
  tags: string[];
  logo: { src: string; width: number; height: number; background?: string };
  /** Иллюстрация прижата к правому нижнему углу карточки 980×431. */
  screens: { src: string; width: number; height: number; right: number };
};

const CASES: CaseCardData[] = [
  {
    href: "/cases/budgera",
    name: "Budgera",
    description: "Редизайн веб-сервиса для учёта расходов и планирования бюджета",
    tags: ["Fintech", "B2C", "Web app"],
    logo: { src: "/images/cases/budgera/logo.png", width: 64, height: 64 },
    screens: { src: "/images/cases/budgera/card@2x.webp", width: 531, height: 344, right: 0 },
  },
  {
    href: "/cases/healsy",
    name: "Healsy",
    description: "Приложение, которое помогает хранить анализы, следить за биомаркерами.",
    tags: ["Healthtech", "B2C", "Mobile"],
    logo: { src: "/images/cases/healsy/logo.png", width: 64, height: 64 },
    screens: { src: "/images/cases/healsy/card-screens.webp", width: 538, height: 424, right: 23 },
  },
  {
    href: "/cases/world-class",
    name: "World Class",
    description: "Редизайн мобильного приложения премиальной сети фитнес-клубов",
    tags: ["Fintech", "B2C", "Web"],
    logo: {
      src: "/images/cases/world-class/logo.svg",
      width: 70.25,
      height: 70.24,
      background: "var(--brand-world-class)",
    },
    screens: {
      src: "/images/cases/world-class/card-screens.webp",
      width: 486,
      height: 356,
      right: 44,
    },
  },
];

export function Cases() {
  return (
    <section className={styles.section} aria-labelledby="cases-title">
      <h2 id="cases-title" className={styles.title}>
        Продуктовые кейсы
      </h2>
      <div className={styles.list}>
        {CASES.map((item) => (
          <article key={item.href} className={styles.card}>
            <Image
              src="/images/cases/card-grid.svg"
              alt=""
              width={1524}
              height={296}
              className={styles.grid}
            />
            <Image
              src={item.screens.src}
              alt=""
              width={item.screens.width}
              height={item.screens.height}
              sizes={`${item.screens.width}px`}
              className={styles.screens}
              style={{ "--right": `${item.screens.right}px` } as CSSProperties}
            />
            <div className={styles.content}>
              <div className={styles.top}>
                <div
                  className={`${styles.logo} ${item.logo.background ? styles.logoTile : ""}`}
                  style={item.logo.background ? { background: item.logo.background } : undefined}
                >
                  <Image
                    src={item.logo.src}
                    alt=""
                    width={item.logo.width}
                    height={item.logo.height}
                  />
                </div>
                <div className={styles.info}>
                  <div className={styles.text}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.description}>{item.description}</p>
                  </div>
                  <TagList className={styles.tags}>
                    {item.tags.map((tag) => (
                      <Tag key={tag} size="sm">
                        {tag}
                      </Tag>
                    ))}
                  </TagList>
                </div>
              </div>
              <Link href={item.href} transitionTypes={[PAGE_FADE]} className={styles.link}>
                <span className={styles.linkLabel}>Смотреть кейс</span>
                <span className="visually-hidden"> {item.name}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
