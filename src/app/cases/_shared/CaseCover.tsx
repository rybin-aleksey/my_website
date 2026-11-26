import Image from "next/image";
import type { CSSProperties } from "react";
import { Tag, TagList } from "@/components/Tag/Tag";
import styles from "./CaseCover.module.css";

type CaseCoverProps = {
  title: string;
  description: string;
  tags: string[];
  logo: {
    src: string;
    width: number;
    height: number;
    /**
     * Плитка с фоном (World Class): картинка шире плитки и сдвинута,
     * как в макете. Без фона логотип уже скруглён и показывается целиком.
     */
    background?: string;
  };
  /** Иллюстрация справа: позиция и размер — в координатах обложки 1180×530. */
  screens: {
    src: string;
    alt: string;
    width: number;
    height: number;
    left: number;
    top: number;
  };
};

// Обложка кейса. Десктоп — по макету 1920; на планшете иллюстрация под текстом;
// на мобильных — компактная карточка без иллюстрации (макет 375).
export function CaseCover({ title, description, tags, logo, screens }: CaseCoverProps) {
  return (
    <section className={styles.cover} aria-labelledby="case-title">
      <Image
        src="/images/cases/cover-grid.webp"
        alt=""
        width={1180}
        height={275}
        sizes="1180px"
        className={styles.grid}
        preload
      />
      <div
        className={`${styles.logo} ${logo.background ? styles.logoTile : ""}`}
        style={logo.background ? { background: logo.background } : undefined}
      >
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} />
      </div>
      <div className={styles.info}>
        <div className={styles.titleGroup}>
          <h1 id="case-title" className={styles.title}>
            {title}
          </h1>
          <p className={styles.description}>{description}</p>
        </div>
        <TagList className={styles.tags}>
          {tags.map((tag) => (
            <Tag key={tag} size="lg">
              {tag}
            </Tag>
          ))}
        </TagList>
      </div>
      <Image
        src={screens.src}
        alt={screens.alt}
        width={screens.width}
        height={screens.height}
        sizes={`${Math.round(screens.width)}px`}
        preload
        className={styles.screens}
        style={
          {
            "--left": `${screens.left}px`,
            "--top": `${screens.top}px`,
            "--width": `${screens.width}px`,
          } as CSSProperties
        }
      />
    </section>
  );
}
