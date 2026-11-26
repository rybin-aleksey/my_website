"use client";

import { useEffect, useRef } from "react";

type LoopVideoProps = {
  /** WebM (VP9) с прозрачным фоном. */
  webm: string;
  /** MP4 (H.264) с фоном, залитым цветом карточки, — для Safari/WebKit. */
  mp4: string;
  /** Первый кадр с прозрачным фоном: до загрузки и при prefers-reduced-motion. */
  poster: string;
  width: number;
  height: number;
  label: string;
  className?: string;
};

// Safari и все браузеры на iOS (WebKit) не показывают альфа-канал VP9:
// прозрачные области становятся чёрными. Для них — MP4 с фоном карточки.
function isWebKit() {
  const ua = navigator.userAgent;
  const iosBrowser = /CriOS|FxiOS|EdgiOS/.test(ua);
  const safari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|Android/.test(ua);
  return iosBrowser || safari;
}

// Беззвучное зацикленное видео экрана: играет, только когда видно на экране.
export function LoopVideo({ webm, mp4, poster, width, height, label, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    video.src = isWebKit() ? mp4 : webm;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [webm, mp4]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
