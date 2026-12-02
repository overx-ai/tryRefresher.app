---
slug: ru/kogerentnoe-dyhanie
final_url: https://tryrefresher.app/ru/kogerentnoe-dyhanie
judge: "84 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: когерентное дыхание
locale: ru
intent: how-to / definition (informational; the ru home page keeps the app query)
serp_format: "Captured 2026-12-02 (DuckDuckGo html, kl=ru-ru, plus the caller's Google capture; rank order not verified, no People Also Ask block captured): kp.ru 'Когерентное дыхание в 2026 году: что это, как оно работает, техника' (definition + step list + FAQ), b17.ru, replet.ru, help.welltory.com (help article), mentoday.ru (magazine explainer), and a subset of interactive trainers (respiranow.com/ru '5-5', anxietyaidtools.com/ru '6 вдохов в минуту', sobetskaya.ru, breathmate.app/ru 'около 5,5 вдоха в минуту', spoonapp.co/ru). Definition + how-to pages with an FAQ dominate; no App Store results, so no overlap with the home page."
angle: "Russian instructions give three paces (Welltory 6 s, KP 5 s, Men Today about five a minute). Explain where 6 and 5.5 a minute come from (Lehrer & Gevirtz 2014, Vaschillo in St. Petersburg), why 5.5 s is a starting value and not a rule, then the figure and voice that hold the tempo; honest about what the app shows (pulse at start and end on Apple Watch, HRV only as a 30-day trend)."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    supports: "Lehrer & Gevirtz 2014 (Front. Psychol. 5:756): 'This frequency varied from individual to individual, but was ∼0.1 Hz. (In later research we refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s; Vaschillo et al., 2002.)'; 'Working in St. Petersburg, Russia, Vaschillo systematically studied relationships between breathing and heart rate'; 'The maximum heart rate oscillations at respiratory frequency occurred at approximately 0.1 Hz (six breaths per minute)'; 'We have found that taller people and men, who have a greater blood supply than, respectively, shorter people and women, have lower resonance frequencies (Vaschillo et al., 2006).'"
    access_note: "pmc.ncbi.nlm.nih.gov answered WebFetch and curl with a 'Checking your browser' page on 2026-12-02. The same article (PMCID PMC4104929) was read in full through https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4104929/fullTextXML, and both key sentences were confirmed on the publisher page https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.00756/full. The PMC URL is kept to match the de and es pages; swap to the Frontiers URL if the judge needs a page that opens without a bot check."
  - url: https://www.kp.ru/doctor/zdorovyj-obraz-zhizni/kogerentnoe-dyhanie/
    supports: "(published 2026-09-08, modified 2026-11-13) «При когерентном дыхании человек сознательно задает более медленный ритм – около 5-6 дыхательных циклов в минуту. Например, один цикл может занимать 10 секунд: 5 секунд на вдох и 5 секунд на выдох, однако оптимальная частота может отличаться у разных людей»; «Для самостоятельного освоения для начинающих подойдет простой вариант: 5 секунд вдох – 5 секунд выдох. Получается примерно 6 циклов в минуту.»; «Классическая практика резонансного дыхания не требует длительных задержек.»; «Для первых занятий достаточно 5 минут.»; «Можно использовать приложение или анимацию, которая показывает момент вдоха и выдоха. Подойдет любая плавная анимация: расширяющийся круг, движущаяся полоса или волна.»; FAQ «Обязательно ли дышать ровно 6 раз в минуту?» «– Нет. 6 циклов в минуту – распространенный ориентир, но резонансная частота у каждого человека индивидуальна. В исследованиях HRV-биологической обратной связи применяются как фиксированный темп около 6 циклов в минуту, так и персональный подбор частоты»; «Если появляется головокружение или нехватка воздуха, упражнение следует остановить.»"
  - url: https://help.welltory.com/ru/articles/3973890
    supports: "(21 февраля 2023 г.; the short URL redirects to the Russian article) «Когерентное дыхание — это одна из форм медленного контролируемого дыхания с одинаковой продолжительностью вдоха и выдоха без задержки дыхания между ними.»; «Базовая техника подразумевает медленные вдохи и выдохи одинаковой продолжительности: 6 секунд на вдох и 6 секунд на выдох.»; «Рекомендация для начинающих: постарайтесь дышать не слишком глубоко — иначе вы можете почувствовать головокружение из-за гипервентиляции.»"
  - url: https://www.mentoday.ru/health/body/chto-takoe-kogerentnoe-dyhanie-i-kak-ono-pomozhet-pri-stresse/
    supports: "(25.03.2022, Анна Залесская) «Метод был описан ученым Стивеном Эллиоттом в книге «Новая наука о дыхании»»; «Когерентное дыхание — это осознанное размеренное дыхание с частотой около пяти дыхательных движений в минуту.»; «Вдыхайте медленно через нос, считая до пяти»"
product_facts_used:
  note: "Quoted from seo/product.md and the repo's copy rules so the judge can check without the files. Russian UI terms follow src/i18n/home/ru.ts (фигура на экране, раунд, сессия, замер, экран завершения, Apple Здоровье, ВСР, тренд за 30 дней, отслеживание пульса, 7 дней бесплатно)."
  items:
    - "Platforms: 'iOS: yes, 18.0+. iPhone and iPad, universal'; 'watchOS: yes, 10.0+, a companion Watch app (... requires the iPhone app to install; runs a session without the phone in range). Never call it standalone.'"
    - "Technique row: 'Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s'"
    - "'Box, 4-7-8 and coherent are free from the start and never level-gated.'"
    - "'Rounds: 1 to 200 on all three. Defaults: box 18 (4:48), 4-7-8 16 (5:04), coherent 27 (4:57). Round count is free for everyone.' (11 rounds x 11 s = 2:01, written as 'about two minutes'.)"
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5.' 'Sessions 1 to 5 are inside it; the 6th is not.' Qualifying session = at least 60 s."
    - "'Heart rate before and after a session, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it, and heartRateTrackingEnabled defaults off. Absent data renders as silence, never as a zero.'"
    - "'HRV as a 30-day TREND, not a delta ... Needs an Apple Watch, heartRateTrackingEnabled (defaults off), and ≥2 days of data.' Only sanctioned sentence: 'see your HRV alongside the days you practise'."
    - "'The completion card shows the latest HRV reading from Apple Health with its date ... never a session delta.'"
    - "'The 30-day HRV chart is inside the advanced-statistics gate: free through the 10th qualifying session, then Premium.'"
    - "'Voice guidance that counts each phase, in the user's language, and switchable off entirely'"
    - "Paid: 'Refresher Premium' ... '7-day free trial'. No price stated."
    - "Not written anywhere: prices, ratings, inventory counts, causal HRV, a per-session HRV number, zero-ceremony install, 'no trackers', 'standalone', 'resets to 5.5', an infinite-rounds claim."
experience_quoted:
  - "Coherent. The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does."
  - "HRV. Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one. The app charts 30 days of HRV straight from HealthKit, and the chart doesn't render at all until there are two days of data"
siblings: "None yet: this is the first ru article, so siblings is an empty array."
schema: "TechniqueLayout with the article prop emits Article, FAQPage (from faqs), HowTo (from howTo), BreadcrumbList; H1 = query prop; self-canonical, no hreflang. Not buildable until 'ru' is added to ArticleLocale (src/site-pages.ts), a ru block is added to src/layouts/technique-strings.ts and the page is registered in src/site-pages.ts."
---

## Page source (src/pages/ru/kogerentnoe-dyhanie.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="kogerentnoe-dyhanie"
  locale="ru"
  technique="coherent"
  crumb="Когерентное дыхание"
  query="Когерентное дыхание"
  title="Когерентное дыхание: как делать и почему 5,5 секунды"
  description="Когерентное дыхание: вдох 5,5 секунды, выдох 5,5, без задержек. Как его делать, откуда в инструкциях 5, 5,5 и 6 секунд и как держать темп без счёта."
  lede="5,5 секунды на вдох, 5,5 на выдох, без задержек. За минуту выходит около пяти с половиной вдохов. Запомнить схему легко, труднее пять минут подряд держать один и тот же темп."
  answer="Когерентным называют медленное ровное дыхание, в котором вдох и выдох равны по длине, а задержек нет. На фазу отводят 5, 5,5 или 6 секунд, то есть от пяти до шести вдохов в минуту. В Refresher по умолчанию стоит 5,5 секунды, и техника бесплатна на iPhone, iPad и Apple Watch."
  sections={[
    {
      h2: 'Что называют когерентным дыханием',
      paras: [
        "Фаз в когерентном дыхании всего две, вдох и выдох, и длятся они одинаково. Задержек нет ни после вдоха, ни после выдоха. При 5,5 секунды на фазу один цикл занимает 11 секунд, и за минуту вы успеваете сделать чуть больше пяти вдохов.",
        "Журнал Men Today связывает метод со Стивеном Эллиоттом и его книгой «Новая наука о дыхании» и называет частоту около пяти дыхательных движений в минуту. Ту же технику в русских текстах называют и резонансным дыханием.",
      ],
    },
    {
      h2: '5, 5,5 или 6 секунд на фазу',
      paras: [
        "Длина фазы в русских инструкциях разная. Справка Welltory задаёт 6 секунд на вдох и 6 на выдох, это пять вдохов в минуту. «Комсомольская правда» предлагает начинающим 5 секунд на вдох и 5 на выдох, примерно шесть циклов в минуту. Refresher начинает с 5,5 секунды.",
        "Шесть и пять с половиной вдохов в минуту приводит один и тот же обзор. В нём Пол Лерер и Ричард Гевирц (2014) рассказывают, как Вашилло, работавший в Санкт-Петербурге, изучал, как связаны дыхание и пульс, и нашёл самые большие колебания пульса около 0,1 Гц, то есть шести вдохов в минуту. Позже среднее уточнили до 0,09 Гц: это 5,5 вдоха в минуту при цикле длиной около 11 секунд. Такую частоту авторы называют резонансной.",
        "Число 5,5 в обзоре названо средним. Там же сказано, что частота меняется от человека к человеку и что у высоких людей и у мужчин она ниже. О шести циклах в минуту «Комсомольская правда» пишет похоже: это распространённый ориентир, а резонансная частота у каждого своя. Поэтому 5,5 секунды годятся как начальное значение, с которого можно сдвинуться.",
      ],
      aside: [
        "Я поставил по умолчанию 5,5 секунды на вдох и 5,5 на выдох, потому что Лерер и Гевирц оценивают среднюю резонансную частоту примерно в 5,5 вдоха в минуту. У разных людей она разная, поэтому ползунок идёт от 3 до 10 секунд с шагом в полсекунды. Он один на обе фазы, так что вдох и выдох всегда равны.",
        "В дыхании по квадрату и в 4-7-8 длина фаз закреплена, а здесь темп я сделал настраиваемым. Первые пять сессий длиной от минуты ползунок работает без Premium. С шестой он входит в Premium, а без Premium сессия идёт на 5,5 секунды. Число раундов бесплатно всегда.",
      ],
    },
    {
      h2: 'Как не считать секунды в уме',
      paras: [
        "Считать про себя можно, но полсекунды в уме не отсчитаешь. В одной из русских инструкций советуют приложение или плавную анимацию, например расширяющийся круг, который показывает момент вдоха и выдоха.",
        "Refresher показывает фигуру на экране: на вдохе она расширяется, на выдохе сжимается. Голос отсчитывает каждую фазу на вашем языке. Если он мешает, его можно выключить и дышать только по фигуре.",
        "Раундов можно задать от 1 до 200, и платить за это не нужно. По умолчанию их 27, то есть 4 минуты 57 секунд. Когда есть только две минуты, поставьте 11 раундов.",
      ],
    },
    {
      h2: 'С Apple Watch: пульс в начале и в конце сессии',
      paras: [
        "Если на руке Apple Watch и отслеживание пульса включено, приложение замеряет пульс в начале и в конце сессии, а разницу показывает на экране завершения. Когда данных не хватает, этой строки нет вовсе, и нуля вместо неё вы не увидите. В iPhone датчика пульса нет, а переключатель в Настройках изначально выключен.",
        "ВСР приложение показывает иначе: трендом за 30 дней из Apple Здоровье, рядом с днями ваших сессий. Графику нужны Apple Watch, включённое отслеживание пульса и хотя бы два дня данных. Он входит в расширенную статистику: первые десять сессий длиной от минуты она открыта, потом нужен Premium. На экране завершения видно последнее значение ВСР с датой.",
      ],
      aside: [
        "Числа ВСР «до и после» одной сессии я в приложение не добавил. Apple Watch записывают несколько значений ВСР за день, и честной разницы за пять минут из них не получить. Выдумывать её я не стал.",
      ],
    },
    {
      h2: 'Сколько дышать и когда остановиться',
      paras: [
        "Для первых занятий в одной из инструкций называют 5 минут. 27 раундов по 11 секунд занимают почти столько же. Сессия может быть и короче: число раундов вы выбираете сами.",
        "Глубоко дышать не нужно. Welltory предупреждает начинающих, что от слишком глубоких вдохов может закружиться голова. Если это случилось или воздуха не хватает, остановитесь.",
      ],
    },
  ]}
  howTo={{
    name: 'Когерентное дыхание по фигуре на экране',
    description: 'В раунде две фазы по 5,5 секунды. Refresher держит темп и считает раунды.',
    totalTime: 'PT4M57S',
    steps: [
      { name: 'Сядьте', text: 'Сядьте удобно. Откройте Refresher и выберите «Когерентное дыхание».' },
      { name: 'Вдох', seconds: 5.5, text: 'Вдыхайте носом, пока фигура расширяется. Спокойно, не до упора.' },
      { name: 'Выдох', seconds: 5.5, text: 'Выдыхайте ровно, пока фигура сжимается. Следующий вдох начинается сразу, без паузы.' },
      { name: 'Повторяйте', text: 'Приложение считает раунды до заданного числа. По умолчанию их 27, это 4 минуты 57 секунд.' },
    ],
  }}
  faqs={[
    {
      q: 'Как правильно делать когерентное дыхание?',
      a: 'Вдыхайте 5,5 секунды и выдыхайте 5,5 секунды, без задержек. Получается около 5,5 вдоха в минуту. Дышите носом и без усилия. Секунды можно не считать: смотрите на фигуру на экране или слушайте голос, который отсчитывает фазы.',
    },
    {
      q: 'Обязательно ли дышать ровно 6 раз в минуту?',
      a: 'Нет. В инструкциях встречаются 5, 5,5 и 6 вдохов в минуту. Средняя резонансная частота, по обзору 2014 года, близка к 5,5 вдоха в минуту и у разных людей разная. Длину фазы в Refresher можно менять с шагом в полсекунды: первые пять сессий длиной от минуты без Premium, дальше с ним.',
    },
    {
      q: 'Чем когерентное дыхание отличается от резонансного?',
      a: 'В популярных инструкциях это два названия одной техники: ровное дыхание пять-шесть раз в минуту без задержек. Слово «резонансное» отсылает к резонансной частоте, которая у каждого своя. В исследованиях с биологической обратной связью применяют и фиксированный темп около шести циклов в минуту, и персональный подбор частоты.',
    },
    {
      q: 'Сколько минут дышать?',
      a: 'Для первых занятий в одной из русских инструкций называют 5 минут. Сессия Refresher с раундами по умолчанию длится 4 минуты 57 секунд. Если времени меньше, поставьте 11 раундов, выйдет около двух минут.',
    },
    {
      q: 'Нужно ли специальное устройство?',
      a: 'Для самого дыхания нет, хватит метронома или приложения. Apple Watch нужны для замера пульса в начале и в конце сессии и для тренда ВСР: в iPhone датчика пульса нет. У Refresher есть приложение для часов, и сессию можно провести, даже если телефона нет рядом.',
    },
    {
      q: 'Когерентное дыхание в Refresher бесплатное?',
      a: 'Да, с первой сессии, и число раундов тоже. Ползунок темпа работает без Premium первые пять сессий длиной от минуты, потом входит в Premium. Premium можно пробовать 7 дней бесплатно.',
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: 'Лерер и Гевирц, 2014: наибольшие колебания пульса найдены около 0,1 Гц (шесть вдохов в минуту), позже среднее уточнено до 0,09 Гц, или 5,5 вдоха в минуту; частота разная у разных людей и ниже у высоких людей и у мужчин' },
    { url: 'https://www.kp.ru/doctor/zdorovyj-obraz-zhizni/kogerentnoe-dyhanie/', supports: '«Комсомольская правда», 2026: начинающим 5 секунд вдох и 5 секунд выдох, примерно шесть циклов в минуту; шесть циклов названы ориентиром; для первых занятий 5 минут; приложение или анимация с расширяющимся кругом' },
    { url: 'https://help.welltory.com/ru/articles/3973890', supports: 'справка Welltory, 2023: 6 секунд на вдох и 6 секунд на выдох; начинающим советуют дышать не слишком глубоко' },
    { url: 'https://www.mentoday.ru/health/body/chto-takoe-kogerentnoe-dyhanie-i-kak-ono-pomozhet-pri-stresse/', supports: 'Men Today, 2022: метод описал Стивен Эллиотт в книге «Новая наука о дыхании», частота около пяти дыхательных движений в минуту' },
  ]}
  closeH2="Счёт оставьте приложению."
  closeP="Откройте Refresher, выберите «Когерентное дыхание» и дышите по фигуре. Раундов можно поставить до 200, если нужна сессия длиннее."
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
