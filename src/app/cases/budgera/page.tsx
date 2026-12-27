import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { PAGE_FADE, PageTransition } from "@/components/PageTransition/PageTransition";
import { CaseCover } from "../_shared/CaseCover";
import { CaseResources } from "../_shared/CaseResources";
import { Factoids } from "../_shared/Factoids";
import { Toc } from "../_shared/Toc";
import styles from "../_shared/case.module.css";
import own from "./page.module.css";

export const metadata: Metadata = {
  title: "Кейс Budgera",
  description: "Редизайн веб-сервиса для учёта расходов и планирования бюджета",
};

const TOC_ITEMS = [
  { id: "about", label: "О проекте" },
  { id: "research", label: "Исследование" },
  { id: "first-test", label: "Первая итерация" },
  { id: "operations", label: "Разбор операций" },
  { id: "limits", label: "Установка лимита" },
  { id: "expenses", label: "Контроль расходов" },
  { id: "ux-tests", label: "UX-тестирование" },
  { id: "conclusion", label: "Что осталось решить" },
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

function Results({ label, rows }: { label: string; rows: string[][] }) {
  const [columns, ...data] = rows;
  return (
    <div className={own.results}>
      <table aria-label={label}>
        <thead>
          <tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>
          {data.map(([metric, ...values]) => (
            <tr key={metric}>
              <th scope="row">{metric}</th>
              {values.map((value, i) => <td key={columns[i + 1]}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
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

          <section className={styles.wideSection} id="research">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Исследование</h2>
              <p className={styles.body}>
                На первом тесте я попросил участников открыть «Планы» и задать лимит расходов на категорию. Затруднения начались ещё до ввода суммы.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Где терялись участники</h3>
              <p className={styles.body}>
                Пункты навигации дублировались, а на первом плане была аналитика прошлых трат. Даже найдя нужный раздел, участникам приходилось пройти несколько вложенных уровней, чтобы указать лимит.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Откуда берутся суммы в плане</h3>
              <p className={styles.body}>
                Расходы попадают в план из операций. Если покупку отнести не к той категории, остаток по ней будет неверным. Поэтому я начал с того, как человек проверяет загруженные покупки.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что я сравнивал у конкурентов</h3>
              <p className={styles.body}>
                В Wallet и Lunch Money я смотрел, как найти покупки без категории, изменить несколько строк за раз и разделить одну транзакцию. В Дребеденьгах и Toshl Finance изучал, как связаны учёт расходов и планирование бюджета.
              </p>
            </div>
          </section>

          <section className={styles.wideSection} id="first-test">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Первая итерация</h2>
              <p className={styles.body}>
                Я провёл модерируемый тест с пятью участниками. Просил их рассуждать вслух и записывал экран. Так я мог вернуться к моменту, когда человек остановился, и сопоставить его ожидания с тем, что он видел.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Три задания из повседневной жизни</h3>
              <p className={styles.body}>
                Сначала я предложил разобрать покупки, которые загрузились с карты. Затем — внести наличный расход в кафе и доход от подработки. В конце попросил ограничить траты на кафе и рестораны на месяц и проверить, хватает ли денег до конца месяца.
              </p>
            </div>
            <Results
              label="Три задания из повседневной жизни"
              rows={[
                ["Показатель", "Операции", "Ручной ввод", "План"],
                ["Без подсказок", "3 из 5", "4 из 5", "2 из 5"],
                ["Выполнение шагов", "83%", "98%", "74%"],
                ["Среднее время, мин:с", "03:27", "02:03", "04:51"],
                ["Медианное время, мин:с", "03:22", "01:46", "05:24"],
                ["Некритические ошибки", "8", "1", "15"],
                ["Лёгкость задания, SEQ из 7", "5,8", "6,4", "4,2"],
                ["Воспринимаемая полезность", "4,0", "4,75", "3,75"],
              ]}
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Почему я отложил ручной ввод</h3>
              <p className={styles.body}>
                Все пятеро нашли, где добавить операцию, и увидели новые записи в списке. На всё задание пришлась одна некритическая ошибка. Во второй итерации я решил потратить больше времени на два сценария, где участникам чаще требовалась помощь.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Почему начал с навигации и подписей</h3>
              <p className={styles.body}>
                Трое из пяти с трудом нашли создание плана. Четверых запутали слово «период» и подпись «Свободно на конец периода». Было неясно, к чему относится сумма на экране и за какие даты её посчитали.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как читать результаты</h3>
              <p className={styles.body}>
                После каждого задания я просил оценить его лёгкость по шкале от 1 до 7 и полезность по шкале от 1 до 5. В первой итерации численную оценку полезности дали четверо. Проценты в таблицах отражают выполнение шагов по шкале теста. Самостоятельное выполнение я считал отдельно, по людям.
              </p>
            </div>
          </section>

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
              <h3 className={styles.h2}>Когда начинается месяц</h3>
              <p className={styles.body}>
                Если зарплата приходит 15-го числа, удобнее планировать расходы с этой даты. За основу я взял месячный цикл и дал возможность выбрать день начала. Для регулярных расходов предусмотрел повтор плана.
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

          <section className={styles.wideSection} id="ux-tests">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Повторный UX-тест</h2>
              <p className={styles.body}>
                Во второй итерации пять участников проверили обновлённые сценарии. Я сравнил, где им требовалась помощь, сколько времени заняло каждое задание и на каких шагах остались трудности.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что изменил после первой итерации</h3>
              <p className={styles.body}>
                Сделал вход в «Планы» заметнее. Вместо абстрактного «Периода» показал частоту повтора и конкретные даты. В настройки добавил предупреждение о приближении к лимиту.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Разбор операций</h3>
              <p className={styles.body}>
                В среднем участники разбирали покупки на 38 секунд быстрее. Все пятеро отличили новые операции от проверенных. Труднее было понять, сохранилась ли выбранная категория.
              </p>
            </div>
            <Results
              label="Разбор операций"
              rows={[
                ["Показатель", "Итерация 1", "Итерация 2"],
                ["Без подсказок", "3 из 5", "4 из 5"],
                ["Выполнение шагов", "83%", "93%"],
                ["Среднее время, мин:с", "03:27", "02:49"],
                ["Медианное время, мин:с", "03:22", "02:40"],
                ["Некритические ошибки", "8", "5"],
                ["Лёгкость задания, SEQ из 7", "5,8", "6,4"],
                ["Воспринимаемая полезность", "4,0", "4,6"],
              ]}
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что изменилось в списке</h3>
              <p className={styles.body}>
                Оценка шага «Найти операции без категории» выросла с 80 до 100%. На шаге «Убедиться, что изменения сохранились» результат вырос с 60 до 80%. Само назначение категории осталось на уровне 90%.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Создание и контроль плана</h3>
              <p className={styles.body}>
                На задание уходило в среднем на 1 минуту 43 секунды меньше. Все пятеро нашли раздел «Планы», но двоим ещё понадобилась помощь, чтобы пройти сценарий до конца.
              </p>
            </div>
            <Results
              label="Создание и контроль плана"
              rows={[
                ["Показатель", "Итерация 1", "Итерация 2"],
                ["Без подсказок", "2 из 5", "3 из 5"],
                ["Выполнение шагов", "74%", "86%"],
                ["Среднее время, мин:с", "04:51", "03:08"],
                ["Медианное время, мин:с", "05:24", "02:52"],
                ["Некритические ошибки", "15", "7"],
                ["Лёгкость задания, SEQ из 7", "4,2", "5,6"],
                ["Воспринимаемая полезность", "3,75", "4,4"],
              ]}
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>На каком шаге остались трудности</h3>
              <p className={styles.body}>
                Я разложил задание по шагам. После изменений все участники нашли прогресс и поняли статус. Но когда я спросил, как поступить при перерасходе, однозначного ответа по-прежнему не было.
              </p>
            </div>
            <Results
              label="На каком шаге остались трудности"
              rows={[
                ["Шаг задания", "Итерация 1", "Итерация 2"],
                ["Найти раздел", "70%", "100%"],
                ["Создать план", "70%", "80%"],
                ["Найти прогресс", "100%", "100%"],
                ["Определить статус", "90%", "100%"],
                ["Выбрать действие при отклонении", "60%", "50%"],
              ]}
            />
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Как я интерпретирую эти цифры</h3>
              <p className={styles.body}>
                В обеих итерациях я не зафиксировал критических ошибок. При этом подсказки всё ещё требовались. На пяти участниках разницу в одного человека я использую как ориентир для следующей проверки. По этим тестам нельзя судить о конверсии после запуска.
              </p>
            </div>
          </section>

          <section className={styles.wideSection} id="conclusion">
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h2 className={styles.sectionTitle}>Что осталось решить</h2>
              <p className={styles.body}>
                Найти перерасход оказалось проще, чем решить, что с ним делать. Следующим шагом я бы проверил, помогает ли действие рядом со статусом категории перейти к покупкам или изменить лимит.
              </p>
            </div>
            <div className={`${styles.narrow} ${styles.block} ${styles.gap16}`}>
              <h3 className={styles.h2}>Что я вынес из проекта</h3>
              <p className={styles.body}>
                Я начал с вопроса, как быстрее ввести сумму. Разобрав путь от банковской операции до остатка по категории, понял, насколько важен предыдущий шаг. Даже удобная таблица не поможет принять решение, если человек не понимает, какие покупки попали в расчёт.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
