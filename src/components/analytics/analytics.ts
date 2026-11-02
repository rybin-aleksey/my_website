export const YM_COUNTER_ID = 114006993;
export const YM_SCRIPT_URL = "https://mc.webvisor.org/metrika/tag_ww.js?id=114006993";

/** Идентификаторы целей: такие же нужно завести в настройках счётчика. */
export type Goal =
  | "case_open"
  | "case_scroll_75"
  | "resume_click"
  | "email_click"
  | "telegram_click";

type Ym = {
  (...args: unknown[]): void;
  a?: unknown[][];
  l?: number;
};

declare global {
  interface Window {
    ym?: Ym;
  }
}

// Состояние модуля, а не компонента: переживает повторный запуск эффектов
// в Strict Mode и перемонтирование, но сбрасывается при загрузке документа.
let initialized = false;
let lastPage: string | null = null;
let lastHref: string | null = null;

/**
 * Создаёт функцию-очередь из кода вставки Метрики и ставит в неё init.
 * tag.js ищет window.ym один раз при запуске, поэтому очередь должна появиться
 * раньше него: вызывать в том же эффекте, где монтируется Script. Вызовы копятся
 * в ym.a, а при заблокированном скрипте просто остаются там.
 */
export function initCounter() {
  if (initialized) return;
  initialized = true;

  const queue: Ym = (...queued) => {
    (queue.a ??= []).push(queued);
  };
  queue.l = Date.now();
  window.ym = queue;

  // defer: просмотры отправляем сами через hit, включая первый, — иначе
  // счётчик посчитал бы первую страницу дважды. Параметра ssr из кода
  // вставки здесь нет намеренно: общий tag.js пропускает init с ssr: true
  queue(YM_COUNTER_ID, "init", {
    defer: true,
    webvisor: true,
    clickmap: true,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}

function ym(...args: unknown[]) {
  initCounter();
  window.ym?.(YM_COUNTER_ID, ...args);
}

// При переходе Next убирает старый <title> вместе со страницей, а новый
// вставляет позже, поэтому в момент смены маршрута заголовок бывает пустым.
function onTitleReady(callback: () => void) {
  if (document.title) {
    callback();
    return;
  }

  const observer = new MutationObserver(() => {
    if (!document.title) return;
    observer.disconnect();
    callback();
  });
  observer.observe(document.head, { childList: true, subtree: true });
}

/** Вызывать только на клиенте: читает location и document. */
export function trackPageView(pathname: string, search: string) {
  // Сравниваем путь и query без хеша: якоря оглавления — это не новый просмотр
  const page = `${pathname}?${search}`;
  if (page === lastPage) return;

  const href = window.location.href;
  const referer = lastHref ?? document.referrer;
  lastPage = page;
  lastHref = href;

  onTitleReady(() => {
    ym("hit", href, { title: document.title, referer });
    if (pathname.startsWith("/cases/")) reachGoal("case_open");
  });
}

/** Вызывать только на клиенте. */
export function reachGoal(goal: Goal) {
  ym("reachGoal", goal);
}

/** Удаляет cookies и записи Метрики в браузере: при отказе от аналитики. */
export function clearAnalyticsData() {
  const { hostname } = window.location;
  const labels = hostname.split(".");
  // Метрика ставит cookies на корневой домен, а удалить их можно только с ним же
  const domains = labels.slice(0, -1).map((_, index) => labels.slice(index).join("."));

  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ym")) continue;
    document.cookie = `${name}=; max-age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; max-age=0; path=/; domain=${domain}`;
    }
  }

  try {
    for (const storage of [localStorage, sessionStorage]) {
      Object.keys(storage)
        .filter((key) => key.startsWith("_ym"))
        .forEach((key) => storage.removeItem(key));
    }
  } catch {
    // Хранилище недоступно — значит, и Метрика ничего в нём не оставила
  }
}
