import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PAGE_FADE, PageTransition } from "@/components/PageTransition/PageTransition";
import { CaseCover } from "../_shared/CaseCover";
import { CaseResources } from "../_shared/CaseResources";
import { Factoids } from "../_shared/Factoids";
import { HypothesisCard } from "../_shared/HypothesisCard";
import { Flow } from "../_shared/Flow";
import { Toc } from "../_shared/Toc";
import styles from "../_shared/case.module.css";
import own from "./page.module.css";

export const metadata: Metadata = {
  title: "Кейс Budgera",
  description: "Редизайн веб-сервиса для учёта расходов и планирования бюджета",
};

const TOC_ITEMS = [
  { id: "about", label: "О проекте" },
  { id: "research", label: "Конкурентный анализ и проверка гипотез" },
  { id: "solution", label: "Проектирование решения" },
  { id: "operations", label: "Разбор операций" },
  { id: "limits", label: "Установка лимита" },
  { id: "expenses", label: "Контроль расходов" },
  { id: "ux-tests", label: "Повторный тест и результаты" },
  { id: "conclusion", label: "Что я изменю дальше" },
];

const FACTOIDS = [
  { value: "4 из 5", label: "разобрали операции без подсказок", note: "было 3 из 5" },
  { value: "3 из 5", label: "справились с планом самостоятельно", note: "было 2 из 5" },
  { value: "03:08", label: "среднее время работы с планом на тесте", note: "было 04:51" },
  { value: "5,6 из 7", label: "оценка лёгкости задания с планом (SEQ)", note: "было 4,2 из 7" },
];

const RESOURCES = [
  {
    title: "Ссылка на Storybook",
    links: [
      { label: "GitHub", href: "https://github.com/rybin-aleksey/budgera_ds_handoff.git" },
      { label: "Смотреть", href: "https://rybin-aleksey.github.io/budgera_ds_handoff/" },
    ],
  },
  {
    title: "Ссылка на прототип",
    links: [{ label: "Смотреть", href: "https://budgera-prototype.vercel.app/plans/all" }],
  },
  {
    title: "Презентация",
    links: [{ label: "Смотреть", href: "https://www.figma.com/proto/S20A4Bpy7gJFKUGZa9gsjx/Budgera-Redesign?page-id=21-158&node-id=224-186&starting-point-node-id=224-186&scaling=contain" }],
  },
];

function Card({ title, body, stat = false }: { title: string; body: string; stat?: boolean }) {
  return (
    <div className={own.card}>
      {stat ? <p className={styles.statValue}>{title}</p> : <h4>{title}</h4>}
      <p>{body}</p>
    </div>
  );
}

export default function BudgeraCasePage() {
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
            title="Budgera"
            description="Редизайн веб-сервиса для учёта расходов и планирования бюджета"
            tags={["Fintech", "B2C", "Web app"]}
            logo={{ src: "/images/cases/budgera/logo.png", width: 82, height: 82 }}
            screens={{
              src: "/images/cases/budgera/cover@2x.webp",
              alt: "Операция — без категории",
              width: 721,
              height: 452,
              left: 459,
              top: 78,
            }}
          />
          <Factoids items={FACTOIDS} label="Результаты в цифрах" />
          <CaseResources resources={RESOURCES} />
        </div>
        <div className={`${styles.content} ${own.content}`}>
          <aside className={styles.tocSlot}>
            <Toc items={TOC_ITEMS} />
          </aside>
          <section className={styles.wideSection} id="about">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>О проекте</h2>
              <p className={styles.body}>
                В Budgera можно вести учёт личных финансов и планировать расходы. Я взялся за два связанных сценария. Сначала человек разбирает покупки, которые загрузились из банка. Затем смотрит, сколько уже потратил по каждой категории и сколько ещё может себе позволить.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Моя роль</h3>
              <p className={styles.body}>
                Работал самостоятельно. Изучил обращения в Zendesk, сравнил сервисы учёта финансов, провёл UX-тесты и переработал веб-интерфейс.
              </p>
            </div>
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="research">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Конкурентный анализ и проверка гипотез</h2>
              <p className={styles.body}>
                Для пользователя я хотел сократить путь от загрузки операций до ответа на вопрос «Сколько ещё можно потратить?». Для продукта цель была в том, чтобы больше людей завершали настройку первого плана и возвращались к нему в течение месяца.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что я выяснил у конкурентов</h3>
              <Card
                title="На что опереться при выборе лимита"
                body="Чаще всего сумму нужно вводить вручную, а в части сервисов планирование доступно только по подписке. Я редко встречал подсказку, какой лимит поставить с учётом прошлых расходов."
              />
              <Card
                title="Как понять, что все покупки проверены"
                body="В большинстве сервисов новые записи приходится искать в общей ленте. В YNAB после разбора трёх покупок счётчик меняется с 30 до 27. Я увидел, зачем выделять разбор в отдельный режим с очередью и понятным завершением."
              />
              <Card
                title="Как перейти от цифр к действию"
                body="Одного сравнения плана с расходами мало. Важно видеть остаток и прогноз до конца месяца, найти покупки, из-за которых возник перерасход, и сразу решить, как скорректировать бюджет."
              />
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Где я ожидал трудностей в Budgera</h3>
              <p className={styles.body}>
                Я прошёл те же сценарии в Budgera. Покупки приходилось проверять по одной, и я не видел, сколько их осталось. Чтобы задать лимит, нужно было найти категорию в списке «Вне плана». История расходов за три месяца была под рукой, но стартовую сумму я всё равно рассчитывал сам.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Три гипотезы перед первым тестом</h3>
              <Card
                title="01  Управление планом"
                body="Если разрешить менять лимит, даты и категорию прямо в карточке плана, человек сможет скорректировать бюджет без переходов между экранами."
              />
              <Card
                title="02  Статус операции"
                body="Если у новой покупки будет статус «Требует проверки», а после подтверждения — «Проверено», человек сразу поймёт, какие записи ещё нужно разобрать."
              />
              <Card
                title="03  Срок действия лимита"
                body="Если рядом с лимитом вместо слова «Период» показать даты начала и окончания, человеку будет проще понять, за какое время посчитаны расходы и на какой срок рассчитан остаток."
              />
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Тест текущей версии</h3>
              <p className={styles.body}>
                До редизайна я провёл качественный юзабилити-тест текущей версии с пятью участниками. Чтобы проверить, где они столкнутся с теми же трудностями, что и я, предложил разобрать покупки с карты, внести расход и доход вручную, задать лимит на кафе и проверить, хватит ли денег до конца месяца.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что показал первый тест</h3>
              <p className={styles.body}>
                Трое из пяти разобрали покупки без подсказок. Чтобы отличить новые записи от проверенных, участники полагались на память и подпись «Без категории». Даже после создания плана оставались вопросы. Слово «Период» сбивало с толку, а объяснить, что делать при перерасходе, смогли только двое из пяти.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что я выбрал для редизайна</h3>
              <p className={styles.body}>
                Я ожидал, что повторный ввод операций будет мешать. Но четверо из пяти справились без помощи, и никто не допустил ошибки, которая исказила бы баланс. Поэтому я оставил форму как есть и сосредоточился на разборе покупок и контроле бюджета.
              </p>
            </div>
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="solution">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Проектирование решения</h2>
              <p className={styles.body}>
                После первого теста я связал два сценария через категорию. Покупка в «Кафе и ресторанах» меняет доступный остаток. Если сумма кажется неожиданной, из плана можно вернуться к покупкам и проверить расчёт.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что изменил после теста</h3>
              <p className={styles.body}>
                Для новых покупок я добавил фильтр «Не проверены», а для уже разобранных — галочку. Сумму лимита сделал доступной для редактирования прямо в таблице. В настройках плана показал конкретные даты, чтобы было понятно, за какой срок считаются расходы.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>User flow · Разбор покупок</h3>
              <p className={styles.body}>
                Для одной покупки я оставил короткий путь через карточку. Для нескольких похожих платежей добавил групповое действие и проверку перед сохранением.
              </p>
            </div>
            <Flow
              src="/images/cases/budgera/flow-operations@3x.png"
              alt="Разбор одной покупки или группы операций от фильтра до проверки результата"
              height={1538}
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>User flow · План расходов</h3>
              <p className={styles.body}>
                Начать можно с лимита на одну категорию. Когда расходы превысят лимит, человек сможет проверить покупки и решить, откуда взять недостающую сумму.
              </p>
            </div>
            <Flow
              src="/images/cases/budgera/flow-plan@3x.png"
              alt="Создание плана, проверка расходов и выбор действия при превышении лимита"
              height={1149}
            />
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="operations">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Разбор операций</h2>
              <p className={styles.body}>
                После синхронизации с банком в списке смешивались новые и уже разобранные покупки. Чтобы продолжить с того места, где остановился, приходилось просматривать список заново.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как отделить новые покупки</h3>
              <p className={styles.body}>
                Добавил фильтр «Не проверены». У разобранных операций появилась галочка. Теперь можно оставить на экране только те покупки, которым ещё нужно назначить категорию.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-1@2x.webp"
              alt="Операции · Не проверены"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Одна покупка, две категории</h3>
              <p className={styles.body}>
                В одном чеке могут быть продукты и бытовая химия. В меню «…» я добавил возможность разделить сумму между категориями. На тесте выяснилось, что этот способ находят не все.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-2@2x.webp"
              alt="Разделение покупки между категориями"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как разобрать несколько покупок за раз</h3>
              <p className={styles.body}>
                Если за неделю накопилось несколько платежей в одной кофейне, выбирать «Кафе и рестораны» для каждой строки долго. Я предусмотрел выбор группы операций, чтобы назначить категорию сразу всем.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-3@2x.webp"
              alt="Выбор группы операций"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что произойдёт с прежней категорией</h3>
              <p className={styles.body}>
                При массовом изменении легко затронуть уже разобранную покупку. Перед подтверждением я показываю, у скольких операций есть категории и как изменятся записи. Так можно проверить выбор до сохранения.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-4@2x.webp"
              alt="Предпросмотр массового изменения"
              width={2104}
              height={1386}
              unoptimized
            />
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="limits">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Установка лимита</h2>
              <p className={styles.body}>
                Я вынес «Планы» в боковое меню. В разделе «Расходы» собрал категории в таблицу, чтобы при выборе лимита человек видел и соседние статьи бюджета.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Редактирование в таблице</h3>
              <p className={styles.body}>
                Чтобы изменить сумму, достаточно выбрать ячейку в строке категории и ввести новое значение. При этом перед глазами остаются и план, и фактические расходы.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-5@2x.webp"
              alt="Планы · Ввод суммы"
              width={2104}
              height={1502}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Период, повтор и уведомления</h3>
              <p className={styles.body}>
                Вместо поля «Период» я показал конкретные даты. Если зарплата приходит 15-го числа, с этого дня можно начать месяц. Повтор плана и уведомление о приближении к лимиту включаются отдельно.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-6@2x.webp"
              alt="Настройки плана"
              width={2104}
              height={1386}
              unoptimized
            />
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="expenses">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Контроль расходов</h2>
              <p className={styles.body}>
                Когда сумма по категории оказывается выше ожидаемой, хочется понять, какие покупки к этому привели. Я связал график с операциями. При выборе периода под графиком появляются транзакции за эти даты.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-7@2x.webp"
              alt="Операции за период"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Какие категории проверить</h3>
              <p className={styles.body}>
                В представлении «Требуют внимания» собрал категории с отклонениями. Можно разобраться в тратах и решить, стоит ли скорректировать лимит или перераспределить деньги между категориями.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-8@2x.webp"
              alt="Планы · Требуют внимания"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как заметить перерасход</h3>
              <p className={styles.body}>
                В первой итерации трое из пяти затруднялись объяснить, что делать при отклонении от плана. Я разделил задачу на два шага. Сначала нужно понять размер перерасхода. В примере ниже на кафе и рестораны ушло на 500 ₽ больше запланированного.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-9@2x.webp"
              alt="Лимит превышен на 500 ₽"
              width={2104}
              height={1386}
              unoptimized
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как покрыть разницу</h3>
              <p className={styles.body}>
                Один из вариантов — перенести 500 ₽ из другой категории. До подтверждения показываю оба лимита. В одной категории сумма вырастет с 8 000 до 8 500 ₽, в другой уменьшится с 4 000 до 3 500 ₽. Общий бюджет останется прежним.
              </p>
            </div>
            <Image
              className={own.screen}
              src="/images/cases/budgera/screen-10@2x.webp"
              alt="Перенос 500 ₽ между категориями"
              width={2104}
              height={1386}
              unoptimized
            />
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="ux-tests">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Повторный тест и результаты</h2>
              <p className={styles.body}>
                После редизайна я повторил два задания на прототипе. В карточках слева показаны результаты теста исходной версии, справа — прототипа. В каждой итерации было пять участников. Настройку плана я оценивал до просмотра прогресса, а выбор действия при перерасходе проверял отдельно.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Разбор операций</h3>
              <p className={styles.body}>
                Во второй версии все пятеро отличили новые покупки от проверенных. Заминка возникла при разделении чека. Действие в меню «…» оказалось трудно найти.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.cards16}`}>
              <HypothesisCard
                title="Выбор категории"
                hypothesis="Человек сам найдёт покупки, которые нужно проверить, и назначит им категорию."
                result="Подтвердилась · 3/5 → 4/5"
                status="confirmed"
              />
              <HypothesisCard
                title="Проверка автокатегории"
                hypothesis="Человек отличит операции из банка от добавленных вручную и исправит ошибку в категории."
                result="Подтвердилась · 4/5 → 5/5"
                status="confirmed"
              />
              <HypothesisCard
                title="Лёгкость разбора"
                hypothesis="Человек оценит разбор покупок минимум на 6 из 7 по шкале лёгкости задания."
                result="Подтвердилась · 3/5 → 4/5"
                status="confirmed"
              />
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Создание и контроль плана</h3>
              <p className={styles.body}>
                Все пятеро нашли «Планы». Но когда расходы превысили лимит, только двое смогли объяснить, как поступят. Само по себе выделение суммы цветом не помогло выбрать действие.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.cards16}`}>
              <HypothesisCard
                title="Настройка плана"
                hypothesis="Человек найдёт «Планы», задаст категорию, сумму и период и увидит прогресс."
                result="Подтвердилась · 2/5 → 4/5"
                status="confirmed"
              />
              <HypothesisCard
                title="Действие при перерасходе"
                hypothesis="Человек поймёт, сколько уже потратил, и сможет объяснить, что делать при превышении лимита."
                result="Не подтвердилась · 2/5 → 2/5"
                status="rejected"
              />
              <HypothesisCard
                title="Польза плана"
                hypothesis="Человеку будет понятно, как с помощью плана контролировать расходы."
                result="Подтвердилась · 4/5 → 4/5"
                status="confirmed"
              />
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Результаты двух итераций</h3>
              <p className={styles.body}>
                Я сравнил, как участники выполняли одинаковые задания в исходной версии и в прототипе. Влияние редизайна на создание планов и возвращаемость пользователей ещё предстоит измерить в продукте.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.cards16}`}>
              <Card
                stat
                title="3 → 4 из 5"
                body="самостоятельно разобрали покупки. Среднее время сократилось с 3 мин 27 с до 2 мин 49 с."
              />
              <Card
                stat
                title="2 → 3 из 5"
                body="без подсказок создали план и проверили расходы. В среднем задание заняло 3 мин 08 с вместо 4 мин 51 с."
              />
              <Card
                stat
                title="15 → 7"
                body="некритических ошибок в задании с планом. При разборе покупок их число снизилось с 8 до 5."
              />
            </div>
          </section>
          <hr className={styles.divider} />
          <section className={styles.wideSection} id="conclusion">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Что я изменю дальше</h2>
              <p className={styles.body}>
                Вынесу «Разделить по категориям» из меню в карточку покупки. В плане рядом с суммой перерасхода покажу действие «Перенести 500 ₽» и остаток в категории, откуда можно взять деньги. Перед подтверждением человек увидит, как изменятся оба лимита.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как проверю эффект в продукте</h3>
              <p className={styles.body}>
                Сначала сравню долю тех, кто сохранил план среди начавших его создание. Затем проверю, сколько из них за семь дней вернулись к плану и открыли расходы по категории. При перерасходе отдельно прослежу путь от просмотра суммы до подтверждения переноса.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
