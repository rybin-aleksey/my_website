// Сквозная аналитика Битрикс24 (модуль CRM-трекинга портала).
// Скрипт состоит из двух частей:
// - guest — сквозная аналитика: метка посетителя, UTM, источник перехода
//   и последние страницы в localStorage (ключи b24_crm_guest_*);
// - tracker — коллтрекинг: по настройкам портала подменяет телефоны и e-mail
//   на странице. Настройки вшиты в сам скрипт и меняются в портале без нас,
//   поэтому подмену отключаем здесь, на сайте (см. blockContactReplacement).
export const B24_SCRIPT_URL = "https://cdn-ru.bitrix24.ru/b39685720/crm/tag/call.tracker.js";
const SCRIPT_ID = "b24-crm-tracker";

type Tracker = {
  Manager?: unknown;
  guest?: unknown;
};

declare global {
  interface Window {
    b24Tracker?: Tracker;
  }
}

// Состояние модуля: переживает Strict Mode и перемонтирование,
// сбрасывается только новой загрузкой документа
let loaded = false;

// Конфиг, с которым трекер запускается вхолостую: run() сразу выходит,
// не ищет и не подменяет контакты и не вешает обработчики кликов.
// Ресурсы визуального редактора портала тоже не грузим.
function neutralize(config: unknown) {
  const source = config && typeof config === "object" ? config : {};
  return { ...source, enabled: false, sites: [], sources: [], editor: { resources: [] } };
}

// Пустышка на случай, если устройство скрипта поменяется: лучше потерять
// проверку установки из портала, чем допустить подмену контактов
const inertManager = { Instance: { load() {} } };

/**
 * Скрипт проверяет `if (b24Tracker.Manager) return`, затем присваивает
 * Manager и вызывает Manager.Instance.load(config). Перехватываем
 * присваивание и подменяем load так, чтобы конфиг всегда был выключен.
 * Проверка установки из портала (postMessage в window.opener) продолжает
 * работать: она выполняется в load до проверки enabled.
 */
function blockContactReplacement() {
  const tracker = (window.b24Tracker ??= {});
  if (Object.getOwnPropertyDescriptor(tracker, "Manager")) return;

  let manager: unknown;
  Object.defineProperty(tracker, "Manager", {
    configurable: true,
    enumerable: true,
    get: () => manager,
    set(value: unknown) {
      const proto = (value as { prototype?: { load?: unknown } } | null)?.prototype;
      const load = proto?.load;
      if (!proto || typeof load !== "function") {
        manager = inertManager;
        return;
      }
      proto.load = function (this: unknown, config: unknown) {
        return load.call(this, neutralize(config));
      };
      manager = value;
    },
  });
}

/** Загружает скрипт один раз за жизнь документа. Вызывать только на клиенте. */
export function loadBitrix24() {
  if (loaded || document.getElementById(SCRIPT_ID)) return;
  loaded = true;

  blockContactReplacement();

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  // Как в коде вставки Битрикс24: метка меняется раз в минуту, чтобы изменения
  // настроек в портале доходили до сайта, несмотря на кеш CDN
  script.src = `${B24_SCRIPT_URL}?${Math.floor(Date.now() / 60000)}`;
  document.head.appendChild(script);
}

const PAGES_KEY = "b24_crm_guest_pages";
const PAGES_MAX = 5;

/**
 * Скрипт записывает страницу в историю гостя только при своей загрузке,
 * а переходы внутри Next.js страницу не перезагружают. Дописываем их сами
 * в том же формате, что и скрипт: [url, unix-время, заголовок до 40 символов],
 * без повторов, не больше 5 последних. Пока скрипт не загрузился, ничего
 * не делаем — текущую страницу он запишет сам.
 */
export function recordBitrix24Page() {
  if (!window.b24Tracker?.guest) return;

  const heading = document.body.querySelector("h1")?.textContent?.trim() || document.title.trim();
  const href = window.location.href;

  try {
    const stored: unknown = JSON.parse(localStorage.getItem(PAGES_KEY) ?? "null");
    const pages = (Array.isArray(stored) ? stored : []).filter(
      (page) => !(Array.isArray(page) && page[0] === href),
    );
    while (pages.length >= PAGES_MAX) pages.shift();
    pages.push([href, Math.round(Date.now() / 1000), heading.substring(0, 40)]);
    localStorage.setItem(PAGES_KEY, JSON.stringify(pages));
  } catch {
    // Хранилище недоступно — скрипт тоже ничего не сохранит
  }
}

/** Удаляет записи Битрикс24 в браузере: при отказе от аналитики. */
export function clearBitrix24Data() {
  const isB24 = (name: string) => name.startsWith("b24");

  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    // Cookies скрипт ставит, только если localStorage недоступен
    if (isB24(name)) document.cookie = `${name}=; max-age=0; path=/`;
  }

  try {
    for (const storage of [localStorage, sessionStorage]) {
      Object.keys(storage)
        .filter(isB24)
        .forEach((key) => storage.removeItem(key));
    }
  } catch {
    // Хранилище недоступно — значит, и скрипт ничего в нём не оставил
  }
}
