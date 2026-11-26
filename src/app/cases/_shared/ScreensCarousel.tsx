"use client";

import Image from "next/image";
import { useRef } from "react";
import { useMarquee } from "@/lib/useMarquee";
import styles from "./ScreensCarousel.module.css";

type Screen = { src: string; alt: string };

// Скорость движения, px в секунду
const SPEED = 28;

// Бесконечная лента экранов приложения (см. useMarquee)
export function ScreensCarousel({
  screens,
  label = "Экраны приложения",
}: {
  screens: Screen[];
  label?: string;
}) {
  // Две копии, чтобы лента была заметно шире любого экрана
  const items = [...screens, ...screens];
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  useMarquee(rootRef, trackRef, SPEED);

  return (
    <section
      ref={rootRef}
      className={styles.carousel}
      aria-label={label}
      tabIndex={0}
    >
      <ul ref={trackRef} className={styles.track}>
        {items.map((screen, index) => {
          const isCopy = index >= screens.length;
          return (
            <li
              key={index}
              className={`${styles.item} ${isCopy ? styles.copy : ""}`}
              aria-hidden={isCopy || undefined}
            >
              <Image
                src={screen.src}
                alt={isCopy ? "" : screen.alt}
                width={201.75}
                height={417.5}
                sizes="202px"
                loading="eager"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
