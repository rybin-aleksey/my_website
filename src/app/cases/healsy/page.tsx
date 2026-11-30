import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PAGE_FADE, PageTransition } from "@/components/PageTransition/PageTransition";
import { StarList } from "@/components/StarList/StarList";
import { CaseCover } from "../_shared/CaseCover";
import { type CaseResource, CaseResources } from "../_shared/CaseResources";
import { Factoids } from "../_shared/Factoids";
import { ImprovementHypothesis } from "../_shared/ImprovementHypothesis";
import { LoopVideo } from "../_shared/LoopVideo";
import { ScreensCarousel } from "../_shared/ScreensCarousel";
import { Toc } from "../_shared/Toc";
import styles from "../_shared/case.module.css";
import own from "./page.module.css";

export const metadata: Metadata = {
  title: "Кейс Healsy",
  description:
    "Healthtech-стартап, который помогает хранить анализы, следить за биомаркерами и понимать, что делать дальше.",
};

const TOC_ITEMS = [
  { id: "about", label: "О проекте" },
  { id: "goals", label: "Цели работы" },
  { id: "research", label: "Исследование" },
  { id: "hypotheses", label: "Продуктовые гипотезы" },
  { id: "solution", label: "Проектирование решения" },
  { id: "interface", label: "Интерфейс" },
  { id: "ux-tests", label: "UX-тестирование" },
  { id: "final", label: "Финальные макеты" },
];

// Строки со ссылками под обложкой. Без адреса строка или кнопка не показываются.
const RESOURCES: CaseResource[] = [
  {
    title: "Ссылка на Storybook",
    links: [
      { label: "GitHub", href: "https://github.com/rybin-aleksey/healsy_ds_handoff" },
      { label: "Смотреть", href: "https://rybin-aleksey.github.io/healsy_ds_handoff/" },
    ],
  },
  {
    title: "Ссылка на прототип",
    links: [{ label: "Смотреть", href: "https://healsy-prototype.vercel.app/" }],
  },
  {
    title: "Презентация",
    links: [
      {
        label: "Смотреть",
        href: "https://www.figma.com/design/6sKLERpyny3kZzIBYMr1Zd/Healsy-%E2%80%93-Startup-MVP?node-id=2336-7157&t=EUpDyudbZhT7hpOF-4",
      },
    ],
  },
];

const FACTOIDS = [
  { value: "4 из 5", label: "участников прошли ключевые сценарии", note: "было 2 из 5" },
  { value: "0,90", label: "средний Task Success Rate", note: "было 0,70" },
  {
    value: "−29%",
    label: "времени на сценарий анализа динамики",
    note: "было 04:11, стало 02:58",
  },
  { value: "0", label: "критических ошибок при анализе динамики", note: "было 2" },
];

const CAROUSEL = [
  { src: "/images/cases/healsy/carousel-1.webp", alt: "Экран «Ввод анализов» — ручной ввод" },
  { src: "/images/cases/healsy/carousel-2.webp", alt: "Экран «Проверка изображения»" },
  { src: "/images/cases/healsy/carousel-3.webp", alt: "Экран событий и обследований" },
  { src: "/images/cases/healsy/carousel-4.webp", alt: "Экран «Пакет анализов» со статусами биомаркеров" },
];

const VIDEO = "/videos/cases/healsy";

// Подраздел: заголовок H2 и текст через 16px
function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={own.block}>
      <h3 className={styles.h2}>{title}</h3>
      <div className={own.body}>{children}</div>
    </div>
  );
}

// Пункт с полужирным заголовком (Body/L-Strong) и пояснением через 8px
function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={own.point}>
      <p className={styles.strong}>{title}</p>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

// Иллюстрация 680×470 из макета
function Illustration({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={680}
      height={470}
      sizes="(min-width: 768px) 680px, 100vw"
      className={own.illustration}
    />
  );
}

function FinalVideo({ name, label, wide }: { name: string; label: string; wide?: boolean }) {
  return (
    <div className={`${styles.videoFrame} ${wide ? own.videoFrameWide : own.videoFrame}`}>
      <LoopVideo
        webm={`${VIDEO}/final-${name}.webm`}
        mp4={`${VIDEO}/final-${name}.mp4`}
        poster={`${VIDEO}/final-${name}-poster.webp`}
        width={518}
        height={1052}
        label={label}
        className={styles.video}
      />
    </div>
  );
}

export default function HealsyCasePage() {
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
        <div className={styles.scrollGoal} data-scroll-goal="case_scroll_75" aria-hidden="true" />
        <div className={styles.top}>
          <CaseCover
            title="Healsy"
            description="Healthtech-стартап — который помогает хранить анализы, следить за биомаркерами."
            tags={["Healthtech", "B2C", "Mobile app"]}
            logo={{ src: "/images/cases/healsy/logo-cover.png", width: 82, height: 82 }}
            screens={{
              src: "/images/cases/healsy/cover-screens.webp",
              alt: "Главный экран Healsy с индексом здоровья и задачами плана",
              width: 610.5,
              height: 530,
              left: 519.3,
              top: 0,
            }}
          />
          <Factoids items={FACTOIDS} label="Результаты в цифрах" />
        </div>

        {/* Ссылки — вне .content, чтобы оглавление начиналось на уровне «О проекте» */}
        <div className={own.resources}>
          <CaseResources resources={RESOURCES} />
        </div>

        <div className={`${styles.content} ${own.content}`}>
          <aside className={styles.tocSlot}>
            <Toc items={TOC_ITEMS} />
          </aside>

          {/* О проекте */}
          <section id="about" className={`${styles.narrow} ${styles.intro}`}>
            <div className={own.block}>
              <h2 className={styles.h2}>О&nbsp;проекте</h2>
              <div className={`${own.body} ${own.body12}`}>
                <p>
                  Healsy&nbsp;— healthtech-стартап, который помогает пользователям хранить
                  результаты медицинских анализов, отслеживать изменения биомаркеров
                  и&nbsp;формировать понимание, что делать дальше.
                </p>
                <p>
                  Продукт объединяет разрозненные данные о&nbsp;здоровье и&nbsp;превращает
                  их&nbsp;в&nbsp;понятную последовательность действий.
                </p>
                <p>
                  Основная идея продукта&nbsp;— стать «цифровым паспортом здоровья», который
                  не&nbsp;просто хранит медицинские данные, а&nbsp;помогает человеку понимать
                  текущее состояние организма и&nbsp;принимать обоснованные решения.
                </p>
              </div>
            </div>
            <Sub title="Проблема">
              <p>Люди регулярно сдают анализы, но&nbsp;не&nbsp;всегда понимают:</p>
              <StarList
                className={own.list}
                items={[
                  "что означают результаты;",
                  "как показатели меняются со временем;",
                  "насколько важны обнаруженные отклонения;",
                  "какие действия стоит предпринять дальше.",
                ]}
              />
              <p>
                Результаты хранятся в&nbsp;приложениях лабораторий, PDF-файлах, почте
                и&nbsp;скриншотах. Из-за этого пользователю сложно получить целостную картину
                здоровья и&nbsp;сравнить показатели в&nbsp;динамике.
              </p>
            </Sub>
            <Sub title="Потребность пользователя">
              <p>
                Получить понятную и&nbsp;персонализированную картину здоровья, объединяющую
                медицинские данные и&nbsp;показатели носимых устройств, а&nbsp;также конкретные
                рекомендации и&nbsp;следующие действия.
              </p>
            </Sub>
          </section>

          <hr className={styles.divider} />

          {/* Цели работы */}
          <section id="goals" className={`${styles.narrow} ${styles.section}`}>
            <div className={own.block}>
              <h2 className={styles.sectionTitle}>Цели работы</h2>
              <p className={styles.body}>
                Спроектировать MVP сервиса, который помогает пользователю пройти путь
                от&nbsp;загрузки анализа до&nbsp;понимания результата и&nbsp;дальнейших действий.
              </p>
            </div>
            <div className={own.block}>
              <h3 className={styles.h2}>Пользовательские цели</h3>
              <StarList
                className={own.list}
                items={[
                  "Хранить медицинские данные в одном месте.",
                  "Понимать результаты без самостоятельного поиска информации.",
                  "Видеть изменения показателей во времени.",
                  "Получать напоминания об анализах и обследованиях.",
                  "Раньше замечать потенциальные риски.",
                  "Снизить неопределённость при принятии решений о здоровье.",
                ]}
              />
            </div>
            <div className={own.block}>
              <h3 className={styles.h2}>Бизнес-цели</h3>
              <StarList
                className={own.list}
                items={[
                  "Повысить активацию после загрузки первого анализа.",
                  "Увеличить регулярность использования продукта.",
                  "Повысить Retention за счёт мониторинга здоровья.",
                  "Сформировать основу для подписки и дополнительных сервисов.",
                  "Создать долгосрочную экосистему управления здоровьем.",
                ]}
              />
            </div>
          </section>

          <hr className={styles.divider} />

          {/* Определение и подтверждение проблемы */}
          <section id="research" className={`${styles.narrow} ${own.section48}`}>
            <div className={own.block}>
              <h2 className={styles.sectionTitle}>Определение и&nbsp;подтверждение проблемы</h2>
              <div className={`${own.body} ${own.body16}`}>
                <p>
                  Чтобы проверить первоначальные предположения, я&nbsp;провёл конкурентный анализ
                  и&nbsp;шесть глубинных интервью.
                </p>
                <p>
                  Исследование было сосредоточено на&nbsp;том, как пользователи получают, хранят
                  и&nbsp;интерпретируют анализы, с&nbsp;какими трудностями сталкиваются и&nbsp;что
                  помогает им&nbsp;чувствовать контроль над своим здоровьем.
                </p>
              </div>
            </div>
            <div className={own.block}>
              <h3 className={styles.h2}>Конкурентный анализ</h3>
              <div className={`${own.body} ${own.body12}`}>
                <p>
                  Я&nbsp;изучил продукты, работающие с&nbsp;лабораторными анализами, биомаркерами
                  и&nbsp;данными носимых устройств: Healsens, InsideTracker, Function Health, Whoop,
                  Oura и&nbsp;другие.
                </p>
                <p>Анализ позволил определить три стандарта рынка.</p>
              </div>
            </div>
            <div className={own.points}>
              <Point title="Понятная оценка здоровья">
                <p>
                  Пользователям нужен не&nbsp;набор разрозненных показателей, а&nbsp;понятная
                  общая картина: статус здоровья, динамика и&nbsp;потенциальные риски.
                </p>
              </Point>
              <div className={own.block}>
                <Point title="Персональные рекомендации">
                  <p>Недостаточно показать отклонение. Продукт должен объяснить:</p>
                </Point>
                <StarList
                  className={own.list}
                  items={[
                    "что изменилось;",
                    "почему это могло произойти;",
                    "насколько это важно;",
                    "что делать дальше.",
                  ]}
                />
              </div>
              <Point title="Единая система данных">
                <p>
                  Наиболее комплексные решения объединяют результаты лабораторий, показатели
                  носимых устройств и&nbsp;данные HealthKit.
                </p>
              </Point>
            </div>
            <Sub title="Глубинные интервью">
              <p>
                Я&nbsp;провёл шесть глубинных интервью с&nbsp;людьми, которые периодически сдают
                анализы, используют приложения для&nbsp;здоровья и&nbsp;хотят лучше понимать своё
                состояние. В&nbsp;ходе интервью я&nbsp;проверял следующие предположения:
              </p>
              <StarList
                className={own.list}
                items={[
                  "Без симптомов пользователи откладывают профилактические обследования.",
                  "Непонятные результаты заставляют искать объяснения у врача или в интернете.",
                  "Большое количество шагов снижает вероятность повторной сдачи анализов.",
                  "Быстрый инсайт после загрузки помогает показать ценность продукта.",
                  "Интеграция с лабораториями повышает доверие.",
                  "Динамика показателей создаёт причину регулярно возвращаться в сервис.",
                ]}
              />
            </Sub>
            <div className={own.block}>
              <h3 className={styles.h2}>Результаты интервью</h3>
              <div className={own.points}>
                <p className={styles.body}>
                  В&nbsp;ходе исследования я&nbsp;выявил несколько явных потребностей.
                </p>
                <Point title="Единая история анализов">
                  <p>
                    Результаты распределены между лабораторными приложениями, почтой, PDF-файлами
                    и&nbsp;скриншотами. Пользователям сложно быстро найти нужный анализ
                    и&nbsp;восстановить историю изменений.
                  </p>
                </Point>
                <Point title="Понятная интерпретация">
                  <p>
                    Основная сложность&nbsp;— не&nbsp;получение результатов, а&nbsp;их&nbsp;понимание.
                    Значения без&nbsp;контекста и&nbsp;объяснений не&nbsp;дают ясной картины
                    состояния здоровья.
                  </p>
                </Point>
                <Point title="Динамика показателей">
                  <p>
                    Пользователи вручную сравнивают результаты разных периодов. Это занимает время
                    и&nbsp;не&nbsp;позволяет быстро определить улучшения или ухудшения.
                  </p>
                </Point>
                <Point title="Следующий шаг">
                  <p>
                    После получения анализа пользователю часто непонятно, нужно&nbsp;ли что‑то
                    менять, пересдавать анализ или обращаться к&nbsp;врачу.
                  </p>
                </Point>
                <Point title="Персональные напоминания">
                  <p>
                    Напоминания полезны, если учитывают личный контекст: предыдущие результаты,
                    назначения, периодичность обследований или менструальный цикл.
                  </p>
                </Point>
                <Point title="Прозрачность рекомендаций">
                  <p>
                    Пользователи скептически относятся к&nbsp;автоматическим советам. Доверие
                    появляется, когда сервис объясняет логику вывода и&nbsp;подкрепляет
                    рекомендации источниками.
                  </p>
                </Point>
              </div>
            </div>
          </section>

          <hr className={styles.divider} />

          {/* Генерация продуктовых гипотез */}
          <section id="hypotheses" className={`${styles.narrow} ${styles.section}`}>
            <div className={own.block}>
              <h2 className={styles.sectionTitle}>Генерация продуктовых гипотез</h2>
              <p className={styles.body}>
                На&nbsp;основе исследования я&nbsp;выделил две приоритетные продуктовые гипотезы.
              </p>
            </div>
            <div className={own.hypotheses}>
              <div className={own.block}>
                <h3 className={styles.strong}>Гипотеза 1. Персональный план профилактики</h3>
                <ImprovementHypothesis
                  context="Без&nbsp;симптомов пользователи откладывают профилактические обследования, а&nbsp;напоминания полезны, только если учитывают личный контекст."
                  hypothesis="Если сервис будет формировать персональный календарь анализов, объяснять периодичность обследований и&nbsp;напоминать о&nbsp;следующих действиях, пользователи будут чаще проходить профилактические обследования и&nbsp;возвращаться в&nbsp;продукт."
                  metrics={[
                    "Частота повторной сдачи анализов",
                    "Retention 30/90",
                    "Доля выполненных рекомендаций",
                    "Доля профилактических обследований",
                  ]}
                  improvements={[
                    "Персональный календарь анализов",
                    "Рекомендации с учётом пола, возраста и истории результатов",
                    "Напоминания о повторной сдаче",
                    "Объяснение, зачем и когда нужно повторить исследование",
                  ]}
                />
              </div>
              <div className={own.block}>
                <h3 className={styles.strong}>Гипотеза 2. Динамика биомаркеров</h3>
                <ImprovementHypothesis
                  context="Пользователи вручную сравнивают результаты разных периодов и&nbsp;не&nbsp;могут быстро понять, стало лучше или хуже."
                  hypothesis="Если показывать изменения показателей во&nbsp;времени и&nbsp;объяснять возможные причины этих изменений, пользователь будет воспринимать сервис как инструмент долгосрочного контроля здоровья, а&nbsp;не&nbsp;как архив анализов."
                  metrics={[
                    "Частота открытия аналитики",
                    "Время просмотра истории анализов",
                    "Количество повторных загрузок",
                    "Retention 30/90",
                  ]}
                  improvements={[
                    "Графики биомаркеров",
                    "Сравнение с предыдущими результатами",
                    "Выделение улучшений и ухудшений",
                    "Объяснение возможных причин изменений",
                    "Общий статус здоровья с отображением динамики",
                  ]}
                />
              </div>
            </div>
          </section>

          <hr className={styles.divider} />

          {/* Проектирование решения */}
          <section id="solution" className={styles.wideSection}>
            <div className={`${styles.narrow} ${own.block}`}>
              <h2 className={styles.sectionTitle}>Проектирование решения</h2>
              <div className={`${own.body} ${own.body16}`}>
                <p>
                  На&nbsp;основе результатов исследования я&nbsp;перешёл к&nbsp;проектированию
                  ключевых сценариев продукта: загрузки первого анализа, просмотра результатов,
                  отслеживания динамики и&nbsp;планирования дальнейших действий.
                </p>
                <p>В&nbsp;процессе работы я&nbsp;выделил три основные проектные задачи.</p>
              </div>
            </div>
            <div className={styles.narrow}>
              <Sub title="Как упростить загрузку анализа">
                <p>
                  Загрузка состоит не&nbsp;только из&nbsp;выбора файла. Пользователю необходимо
                  проверить изображение, убедиться, что данные распознаны правильно,
                  и&nbsp;понимать, что делать при&nbsp;ошибке. Поэтому я&nbsp;разделил сценарий
                  на&nbsp;последовательные этапы:
                </p>
                <StarList
                  className={own.list}
                  items={[
                    "Выбор или фотографирование документа.",
                    "Предварительный просмотр.",
                    "Проверка качества изображения.",
                    "Распознавание данных.",
                    "Подтверждение результата.",
                    "Возможность исправить ошибку или загрузить файл повторно.",
                  ]}
                />
                <p>
                  Так пользователь сохраняет контроль над процессом и&nbsp;понимает, что
                  происходит с&nbsp;его документом на&nbsp;каждом этапе.
                </p>
              </Sub>
            </div>
            <div
              className={styles.scrollable}
              tabIndex={0}
              role="region"
              aria-label="User flow: загрузка анализа"
            >
              <Image
                src="/images/cases/healsy/user-flow.webp"
                alt="User flow загрузки анализа: от&nbsp;выбора документа до&nbsp;подтверждения результата"
                width={1180}
                height={395}
                sizes="(min-width: 1260px) 1180px, 100vw"
                className={styles.userFlow}
              />
            </div>
            <div className={styles.narrow}>
              <Sub title="Как понятно показать статус биомаркера">
                <p>
                  Разделения на&nbsp;«норму» и&nbsp;«отклонение» оказалось недостаточно. Значение
                  может находиться у&nbsp;нижней или верхней границы нормы и&nbsp;требовать
                  внимания, не&nbsp;являясь критическим. Также исследование показало, что
                  пользователю важно видеть верхнюю и&nbsp;нижнюю границу нормы&nbsp;— из-за
                  болезненных состояний, беременности, менструального цикла и&nbsp;т.&nbsp;д.
                </p>
                <p>Поэтому для&nbsp;биомаркеров была разработана шкала из&nbsp;нескольких состояний:</p>
                <StarList
                  className={own.list}
                  items={["низкий;", "нижняя граница;", "оптимальный;", "верхняя граница;", "высокий."]}
                />
                <p>
                  При&nbsp;проектировании также потребовалось учитывать длинные названия
                  биомаркеров, разные единицы измерения и&nbsp;зависимость нормы от&nbsp;пола,
                  возраста и&nbsp;других факторов.
                </p>
              </Sub>
            </div>
            <Illustration
              src="/images/cases/healsy/biomarker-status.webp"
              alt="Карточка биомаркера «Витамин D» со&nbsp;шкалой нормы и&nbsp;набор статусов: от&nbsp;«Низкий» до&nbsp;«Высокий»"
            />
            <div className={styles.narrow}>
              <Sub title="Как показать не&nbsp;только результат, но&nbsp;и&nbsp;контекст">
                <p>
                  Один показатель не&nbsp;даёт пользователю полной картины. Например, витамин
                  D&nbsp;необходимо рассматривать вместе с&nbsp;кальцием, магнием и&nbsp;фосфором,
                  а&nbsp;некоторые показатели зависят от&nbsp;хронических заболеваний или изменений
                  в&nbsp;терапии. Поэтому я&nbsp;предусмотрел:
                </p>
                <StarList
                  className={own.list}
                  items={[
                    "Сравнение результатов во времени.",
                    "Отображение связанных биомаркеров.",
                    "Пояснения к изменениям на графике.",
                    "Отметки терапии и других значимых событий.",
                    "Сравнение результатов в одинаковом пользовательском контексте.",
                  ]}
                />
                <p>
                  Это позволило перейти от&nbsp;отображения отдельных значений к&nbsp;более
                  целостной картине здоровья.
                </p>
              </Sub>
            </div>
            <Illustration
              src="/images/cases/healsy/biomarker-context.webp"
              alt="График динамики биомаркера и&nbsp;экран с&nbsp;пояснениями к&nbsp;изменениям"
            />
          </section>

          <hr className={styles.divider} />

          {/* Переход к интерфейсу */}
          <section id="interface" className={styles.wideSection}>
            <div className={`${styles.narrow} ${own.block}`}>
              <h2 className={styles.sectionTitle}>Переход к&nbsp;интерфейсу</h2>
              <div className={`${own.body} ${own.body16}`}>
                <p>
                  После определения и&nbsp;подготовки ключевых сценариев я&nbsp;перешёл
                  к&nbsp;UI-дизайну и&nbsp;подготовке прототипа для&nbsp;UX-тестирования.
                </p>
                <p>
                  На&nbsp;этапе UI-дизайна я&nbsp;перевёл спроектированные сценарии в&nbsp;визуальную
                  систему&nbsp;— спокойную, понятную и&nbsp;достаточно нейтральную для&nbsp;работы
                  с&nbsp;медицинскими данными.
                </p>
                <p>
                  Основой интерфейса стали светлый фон, карточная структура, синий акцентный цвет
                  и&nbsp;семантические статусы показателей. Красный используется
                  для&nbsp;отклонений, зелёный&nbsp;— для&nbsp;нормы, а&nbsp;нейтральные оттенки
                  помогают сохранить визуальную иерархию без&nbsp;перегруза.
                </p>
              </div>
            </div>
            <Illustration
              src="/images/cases/healsy/color-tokens.webp"
              alt="Базовые и&nbsp;семантические цветовые токены интерфейса Healsy"
            />
            <div className={styles.narrow}>
              <Sub title="Первый анализ">
                <p>
                  Я&nbsp;спроектировал последовательный сценарий от&nbsp;загрузки документа
                  до&nbsp;получения пользы:
                </p>
                <StarList
                  className={own.list}
                  items={[
                    "Загрузка или ручной ввод анализа.",
                    "Проверка и редактирование изображения.",
                    "Просмотр распознанных биомаркеров.",
                    "Выделение показателей, требующих внимания.",
                    "Переход к рекомендациям и созданию плана.",
                  ]}
                />
                <p>
                  На&nbsp;каждом этапе пользователь понимает, что произошло с&nbsp;его данными
                  и&nbsp;какое действие доступно дальше.
                </p>
              </Sub>
            </div>
            <div className={own.carousel}>
              <ScreensCarousel screens={CAROUSEL} label="Экраны сценария первого анализа" />
            </div>
            <div className={styles.narrow}>
              <Sub title="Результаты и&nbsp;динамика">
                <p>
                  Чтобы не&nbsp;перегружать пользователя медицинской информацией, результаты
                  разделены по&nbsp;приоритету: сначала отображается общий статус
                  и&nbsp;отклонения, затем&nbsp;— подробные пояснения и&nbsp;связанные показатели.
                  Для&nbsp;анализа динамики я&nbsp;предусмотрел:
                </p>
                <StarList
                  className={own.list}
                  items={[
                    "Сравнение нескольких биомаркеров.",
                    "Настройку периода и состава графика.",
                    "Автоматическое выделение изменений.",
                    "Заключение по выбранным показателям.",
                    "Рекомендации с источниками.",
                  ]}
                />
                <p>
                  Так пользователь может начать с&nbsp;краткого вывода и&nbsp;при&nbsp;необходимости
                  постепенно перейти к&nbsp;подробной аналитике.
                </p>
              </Sub>
            </div>
            <Illustration
              src="/images/cases/healsy/results-dynamics.webp"
              alt="Экраны результатов анализа и&nbsp;динамики показателей"
            />
          </section>

          <hr className={styles.divider} />

          {/* Проверка решения */}
          <section id="ux-tests" className={`${styles.narrow} ${own.section48}`}>
            <div className={own.block}>
              <h2 className={styles.sectionTitle}>Проверка решения</h2>
              <div className={`${own.body} ${own.body16}`}>
                <p>
                  После подготовки интерактивного прототипа я&nbsp;проверил, насколько
                  пользователи могут самостоятельно пройти ключевой сценарий: загрузить анализ,
                  найти результаты, понять состояние показателя, разобраться в&nbsp;его динамике
                  и&nbsp;перейти к&nbsp;следующему действию.
                </p>
                <p>
                  Тестирование проводилось в&nbsp;двух итерациях по&nbsp;пять участников.
                  Во&nbsp;второй итерации проверялись обновлённые сценарии и&nbsp;интерфейсные
                  решения, появившиеся после анализа первой серии тестов.
                </p>
              </div>
            </div>
            <Sub title="Что показала первая итерация">
              <p>
                Пользователи в&nbsp;целом понимали ценность сервиса, но&nbsp;в&nbsp;ключевых точках
                возникали затруднения:
              </p>
              <StarList
                className={own.list}
                items={[
                  "Не всегда было очевидно, каким способом добавить анализ.",
                  "После обработки файла не хватало понятного перехода к результатам.",
                  "График требовал более ясного отображения зон нормы, дат и статуса показателя.",
                  "Пользователям было сложно интерпретировать изменение витамина D без текстового пояснения.",
                  "Переход от рекомендации к плану не давал однозначного понимания, создаётся ли новый план или действие добавляется в существующий.",
                ]}
              />
            </Sub>
            <Sub title="Что я&nbsp;изменил">
              <p>По&nbsp;результатам первой итерации я&nbsp;доработал сценарии и&nbsp;интерфейс:</p>
              <StarList
                className={own.list}
                items={[
                  "Разделил способы добавления анализа на «Сканировать», «Загрузить PDF» и «Ручной ввод».",
                  "Добавил явную кнопку «Открыть результаты» после обработки файла.",
                  "Усилил визуальное отображение зон нормы, дат и текущего статуса на графике.",
                  "Добавил контекстные блоки «Что могло повлиять» и «Остались вопросы?».",
                  "Разделил действия создания нового плана и добавления рекомендации в существующий.",
                ]}
              />
            </Sub>
            <div className={own.results}>
              <Sub title="Результаты второй итерации">
                <p>
                  Повторное тестирование показало улучшение самостоятельного выполнения
                  сценариев и&nbsp;снижение количества ошибок.
                </p>
              </Sub>
              <ul className={own.stats}>
                <li className={own.stat}>
                  <p className={own.statValue}>4 из&nbsp;5</p>
                  <p>участников самостоятельно прошли оба сценария (было 2&nbsp;из&nbsp;5)</p>
                </li>
                <li className={own.stat}>
                  <p className={own.statValue}>0,90</p>
                  <p>средний Task Success Rate (было 0,70)</p>
                </li>
                <li className={own.stat}>
                  <p className={own.statValue}>2&nbsp;→&nbsp;0</p>
                  <p>критических ошибок в&nbsp;сценарии динамики</p>
                </li>
              </ul>
            </div>
            <p className={styles.body}>
              Самостоятельное выполнение обоих заданий выросло с&nbsp;2&nbsp;до&nbsp;4&nbsp;участников
              из&nbsp;5. Средний Task Success Rate увеличился с&nbsp;0,70 до&nbsp;0,90. В&nbsp;сценарии
              анализа динамики критические ошибки удалось устранить.
            </p>
            <Sub title="Что подтвердили тесты">
              <StarList
                className={own.list}
                items={[
                  "Все участники нашли способ загрузить анализ и открыть результаты.",
                  "Все участники правильно определили дефицит витамина D.",
                  "График с зонами нормы и текстовым заключением помог всем участникам корректно понять снижение показателя с 43 до 14 нг/мл.",
                  "Контекстные пояснения о возможных факторах и блок вопросов помогли лучше понять результат и повысили воспринимаемую полезность сценария.",
                ]}
              />
              <p>
                При&nbsp;этом тесты выявили точки для&nbsp;дальнейшей работы: настройка графика
                «По&nbsp;количеству / За&nbsp;период» и&nbsp;выбор между созданием нового плана
                и&nbsp;добавлением действия в&nbsp;существующий.
              </p>
            </Sub>
            <div className={`${styles.block} ${styles.gap8}`}>
              <p className={styles.strong}>Вывод</p>
              <p className={styles.body}>
                Главный результат итераций&nbsp;— пользователи стали чаще самостоятельно проходить
                сценарии и&nbsp;точнее понимать динамику показателей. Следующий фокус&nbsp;—
                упростить настройки графика и&nbsp;сделать сохранение рекомендаций в&nbsp;план ещё
                более однозначным.
              </p>
            </div>
          </section>

          <hr className={styles.divider} />

          {/* Финальные макеты */}
          <section id="final" className={own.final} aria-labelledby="final-title">
            <h2 id="final-title" className={`${styles.narrow} ${styles.sectionTitle}`}>
              Финальные макеты
            </h2>
            <div className={own.finalRows}>
              <div className={styles.finalScreens}>
                <figure className={styles.finalCard}>
                  <FinalVideo
                    name="manual-input"
                    label="Видео: выбор способа добавления анализа и ручной ввод"
                  />
                  <figcaption className={styles.body}>
                    Выбор способа добавления анализа: «Сканировать», «Загрузить PDF» и&nbsp;«Ручной
                    ввод».
                  </figcaption>
                </figure>
                <figure className={styles.finalCard}>
                  <FinalVideo name="trend" label="Видео: результаты и динамика биомаркера" />
                  <figcaption className={styles.body}>
                    После распознавания пользователь сразу видит кнопку «Открыть результаты».
                  </figcaption>
                </figure>
              </div>
              <figure className={styles.finalCard}>
                <FinalVideo name="plan" label="Видео: создание плана из рекомендаций" wide />
                <figcaption className={styles.body}>
                  Создание нового плана и&nbsp;добавление рекомендации в&nbsp;существующий разведены
                  в&nbsp;разные действия.
                </figcaption>
              </figure>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </PageTransition>
  );
}
