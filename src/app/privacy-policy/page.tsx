import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PAGE_FADE, PageTransition } from "@/components/PageTransition/PageTransition";
import { StarList } from "@/components/StarList/StarList";
import { EMAIL } from "@/lib/contacts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как сайт-портфолио Алексея Рыбина обрабатывает данные посетителей и cookies.",
};

const emailLink = (
  <a href={`mailto:${EMAIL}`} data-goal="email_click">
    {EMAIL}
  </a>
);

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <Header
        className={styles.header}
        start={
          <Link href="/" transitionTypes={[PAGE_FADE]} className={styles.backLink}>
            <Image src="/icons/back.svg" alt="" width={24} height={24} />
            <span className={styles.backLabel}>На&nbsp;главную</span>
          </Link>
        }
      />

      <main className={styles.main}>
        <article className={styles.content}>
          <header className={styles.intro}>
            <h1 className={styles.title}>Политика конфиденциальности</h1>
            <div className={styles.body}>
              <p>Редакция от&nbsp;1&nbsp;декабря 2026&nbsp;года.</p>
            </div>
          </header>

          <section className={styles.section}>
            <h2 className={styles.heading}>Общие положения</h2>
            <div className={styles.body}>
              <p>
                Политика описывает, как обрабатываются данные посетителей этого сайта-портфолио.
                Она составлена в&nbsp;соответствии с&nbsp;Федеральным законом №&nbsp;152-ФЗ
                «О&nbsp;персональных данных».
              </p>
              <p>
                Оператор данных&nbsp;— Алексей Рыбин (далее&nbsp;— оператор). Связаться
                с&nbsp;оператором можно по&nbsp;адресу {emailLink}.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Какие данные обрабатываются</h2>
            <div className={styles.body}>
              <p>
                На&nbsp;сайте нет регистрации, форм и&nbsp;оплаты. Пользоваться им&nbsp;можно,
                не&nbsp;сообщая о&nbsp;себе никаких сведений.
              </p>
              <p>Если вы&nbsp;согласились на&nbsp;аналитические cookies, Яндекс Метрика собирает:</p>
              <StarList
                items={[
                  "cookies и другие идентификаторы браузера;",
                  "IP-адрес, сведения о браузере, устройстве и операционной системе;",
                  "адреса просмотренных страниц, адрес источника перехода, дату и время посещения;",
                  "действия на страницах: клики, прокрутку и движения курсора, включая запись сеанса в Вебвизоре.",
                ]}
              />
              <p>
                После согласия также загружается скрипт сквозной аналитики Битрикс24. Сервер,
                с&nbsp;которого он&nbsp;загружается, получает IP-адрес, сведения о&nbsp;браузере
                и&nbsp;адрес страницы. Скрипт сохраняет в&nbsp;браузере:
              </p>
              <StarList
                items={[
                  "метки рекламной кампании (UTM) и адрес сайта, с которого вы перешли;",
                  "адреса и заголовки последних просмотренных страниц и время их просмотра;",
                  "историю до пяти предыдущих посещений: источник перехода, тип устройства и идентификатор браузера в Яндекс Метрике.",
                ]}
              />
              <p>
                Эти сведения передаются в&nbsp;CRM Битрикс24 только вместе с&nbsp;обращением,
                отправленным через форму или чат Битрикс24. Сейчас таких форм на&nbsp;сайте нет.
                Сайт не&nbsp;подменяет телефоны и&nbsp;адреса электронной почты в&nbsp;зависимости
                от&nbsp;источника перехода.
              </p>
              <p>
                Если вы&nbsp;напишете оператору в&nbsp;Telegram или по&nbsp;электронной почте, он
                получит ваше имя или адрес, указанные в&nbsp;этом сервисе, и&nbsp;текст сообщения.
                Оператор может внести эти сведения в&nbsp;CRM Битрикс24, чтобы вести учёт обращений.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Цели и&nbsp;основания обработки</h2>
            <div className={styles.body}>
              <p>
                Данные аналитики нужны, чтобы понимать, как посетители пользуются сайтом,
                из&nbsp;каких источников приходят обращения, и&nbsp;улучшать сайт. Они
                обрабатываются только на&nbsp;основании вашего согласия: без него Яндекс Метрика
                и&nbsp;Битрикс24 не&nbsp;загружаются.
              </p>
              <p>
                Данные из&nbsp;сообщений используются только для ответа, дальнейшего общения
                по&nbsp;вашему обращению и&nbsp;учёта обращений.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Cookies и&nbsp;хранение в&nbsp;браузере</h2>
            <div className={styles.body}>
              <p>
                Cookies&nbsp;— это небольшие файлы, которые сайт сохраняет в&nbsp;браузере. Сайт
                использует:
              </p>
              <StarList
                items={[
                  "запись о вашем решении в локальном хранилище браузера: она нужна, чтобы не спрашивать о нём повторно, и хранится, пока вы её не удалите;",
                  "аналитические cookies и записи Яндекс Метрики, например _ym_uid и _ym_d со сроком хранения 1 год: они появляются только после вашего согласия;",
                  "записи Битрикс24 в локальном хранилище браузера, их названия начинаются с b24_: метки кампании и адрес источника перехода хранятся до 28 дней, история страниц и посещений обновляется при новых посещениях. Они тоже появляются только после вашего согласия.",
                ]}
              />
              <p>
                Полный перечень приведён в{" "}
                <a
                  href="https://yandex.ru/support/metrica/general/cookie-usage.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  справке Яндекс Метрики
                </a>
                .
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Передача данных</h2>
            <div className={styles.body}>
              <p>
                Аналитику обеспечивает сервис Яндекс Метрика: ООО «ЯНДЕКС» обрабатывает данные
                по&nbsp;поручению оператора на&nbsp;условиях{" "}
                <a
                  href="https://yandex.ru/legal/metrica_termsofuse/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  использования сервиса
                </a>{" "}
                и{" "}
                <a
                  href="https://yandex.ru/legal/confidential/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  политики конфиденциальности Яндекса
                </a>
                .
              </p>
              <p>
                Сквозную аналитику и&nbsp;учёт обращений обеспечивает сервис Битрикс24:
                ООО «1С-Битрикс» обрабатывает данные по&nbsp;поручению оператора на&nbsp;условиях{" "}
                <a
                  href="https://www.bitrix24.ru/about/dpa_pers.php"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  поручения на&nbsp;обработку персональных данных
                </a>{" "}
                и{" "}
                <a
                  href="https://www.bitrix24.ru/about/personal-data.php"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  политики обработки персональных данных Битрикс24
                </a>
                .
              </p>
              <p>
                Оператор не&nbsp;продаёт данные и&nbsp;не&nbsp;передаёт их&nbsp;другим лицам, кроме
                случаев, предусмотренных законом. Telegram и&nbsp;другие внешние сервисы,
                на&nbsp;которые ведут ссылки с&nbsp;сайта, работают по&nbsp;собственным правилам.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Сроки обработки и&nbsp;отзыв согласия</h2>
            <div className={styles.body}>
              <p>
                Данные обрабатываются до&nbsp;достижения целей обработки или до&nbsp;отзыва
                согласия. Данные в&nbsp;Яндекс Метрике и&nbsp;Битрикс24 хранятся по&nbsp;правилам
                этих сервисов.
              </p>
              <p>
                Отозвать согласие можно в&nbsp;любой момент: удалите cookies и&nbsp;данные этого
                сайта в&nbsp;настройках браузера. После этого Яндекс Метрика и&nbsp;Битрикс24
                перестанут работать, а&nbsp;уведомление о&nbsp;cookies появится снова.
                Пока вы&nbsp;не&nbsp;нажмёте в&nbsp;нём «Хорошо», они не&nbsp;загружаются,
                а&nbsp;сайт работает без&nbsp;ограничений.
              </p>
              <p>
                Отозвать согласие можно и&nbsp;письмом оператору на&nbsp;адрес {emailLink}.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Ваши права</h2>
            <div className={styles.body}>
              <p>Вы&nbsp;можете:</p>
              <StarList
                items={[
                  "получить сведения об обработке ваших данных;",
                  "потребовать уточнить, заблокировать или удалить данные;",
                  "отозвать согласие;",
                  "обжаловать действия оператора в Роскомнадзоре или в суде.",
                ]}
              />
              <p>Запрос можно отправить на&nbsp;адрес {emailLink}.</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>Изменение политики</h2>
            <div className={styles.body}>
              <p>
                Новая редакция публикуется на&nbsp;этой странице. При&nbsp;существенных изменениях
                сайт снова покажет уведомление о&nbsp;cookies.
              </p>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </PageTransition>
  );
}
