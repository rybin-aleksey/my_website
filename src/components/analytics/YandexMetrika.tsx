"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { Suspense, useEffect } from "react";
import { useConsent } from "@/components/CookieConsent/consent";
import { type Goal, initCounter, reachGoal, trackPageView, YM_SCRIPT_URL } from "./analytics";

// useSearchParams при статическом экспорте требует границы Suspense
function PageViewTracker() {
  const pathname = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    trackPageView(pathname, search);
  }, [pathname, search]);

  // Цель по прокрутке: метка data-scroll-goal закрывает часть содержимого
  // от нужного процента до конца. Она тянется до конца, чтобы цель сработала
  // и при прыжке вниз, минуя начало метки. Новый просмотр — новый наблюдатель.
  useEffect(() => {
    const mark = document.querySelector<HTMLElement>("[data-scroll-goal]");
    if (!mark) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      reachGoal(mark.dataset.scrollGoal as Goal);
    });

    observer.observe(mark);
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

// Клики ловим одним обработчиком по атрибуту data-goal: ссылки остаются
// в серверных компонентах и не тянут за собой клиентский код.
function MetrikaCounter() {
  useEffect(() => {
    initCounter();

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-goal]");
      if (link?.dataset.goal) reachGoal(link.dataset.goal as Goal);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script src={YM_SCRIPT_URL} strategy="afterInteractive" />
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}

// Счётчик монтируется только после согласия. Пикселя в noscript нет намеренно:
// без JS спросить согласие нельзя, а пиксель сразу обратился бы к Метрике.
export function YandexMetrika() {
  const consent = useConsent();
  return consent === "accepted" ? <MetrikaCounter /> : null;
}
