/* Writing course — part 1: format, foundations, Task 1 */
window.WRITING_COURSE = {
  intro: 'Курс по шагам: от устройства экзамена и базовой грамматики до полного отчёта и эссе. Каждый урок — короткая теория, упражнения и письмо.',
  modules: [
    /* ======================= START ======================= */
    {
      id: 'start', label: 'Модуль 0', title: 'Как устроен Writing',
      desc: 'Формат, время и как экзаменатор ставит балл.',
      lessons: [
        {
          id: 'w-format', title: 'Формат и критерии оценки', minutes: 8,
          steps: [
            { type: 'text', title: 'Два задания за 60 минут', body: `
              <p>В Academic Writing <b>два задания</b> и <b>60 минут</b> на оба. Время между ними делите сами.</p>
              <div class="box"><h4>Task 1 — отчёт</h4>Описать график, таблицу, схему процесса или карту. <b>Минимум 150 слов</b>, примерно 20 минут.</div>
              <div class="box"><h4>Task 2 — эссе</h4>Ответить на вопрос на общую тему. <b>Минимум 250 слов</b>, примерно 40 минут.</div>
              <div class="box lime"><h4>Важно</h4>Task 2 весит <b>в 2 раза больше</b> Task 1. Многие начинают с Task 2, чтобы точно успеть его хорошо.</div>` },
            { type: 'text', title: 'Четыре критерия', body: `
              <p>Каждое задание оценивают по четырём критериям. Каждый — 25% балла.</p>
              <ol>
                <li><b>Task Achievement / Task Response</b> — ответили ли вы на <span class="mark">всё задание</span>.</li>
                <li><b>Coherence and Cohesion</b> — логика, абзацы, связки между мыслями.</li>
                <li><b>Lexical Resource</b> — словарный запас: точность и разнообразие.</li>
                <li><b>Grammatical Range and Accuracy</b> — разные конструкции и мало ошибок.</li>
              </ol>
              <p>Балл по каждому критерию — от 0 до 9. Итог считают как среднее.</p>` },
            { type: 'text', title: 'Что отличает 6.5 от 5.5', body: `
              <ul>
                <li>Ответ на <b>все части</b> вопроса, а не на одну.</li>
                <li>Понятная структура: вступление, основные абзацы, вывод.</li>
                <li>Есть <b>сложные предложения</b> (because, although, which…), и ошибки не мешают понимать.</li>
                <li>Есть менее простые слова — и они использованы правильно.</li>
              </ul>
              <div class="box"><h4>Частые причины низкого балла</h4>
                Меньше 150 / 250 слов · нет overview в Task 1 · нет чёткой позиции в Task 2 · списки с точками вместо абзацев · заученные шаблоны не по теме.</div>` },
            { type: 'quiz', title: 'Проверьте себя', questions: [
              { q: 'Минимум слов в Task 1:', options: ['100', '150', '200', '250'], a: 1, why: 'Task 1 — минимум 150 слов. Цель на практике — 160–190.' },
              { q: 'Минимум слов в Task 2:', options: ['150', '200', '250', '300'], a: 2, why: 'Task 2 — минимум 250 слов. Цель — 260–300.' },
              { q: 'Какое задание важнее для итогового балла?', options: ['Task 1', 'Task 2', 'Одинаково'], a: 1, why: 'Task 2 весит вдвое больше.' },
              { q: 'Можно ли писать ответ списком с точками (bullet points)?', options: ['Да', 'Нет, только абзацами'], a: 1, why: 'Нужен связный текст абзацами. Списки снижают балл.' },
              { q: 'Сколько критериев оценки?', options: ['3', '4', '5'], a: 1, why: 'Четыре критерия, по 25% каждый.' }
            ] }
          ]
        }
      ]
    },

    /* ======================= FOUNDATIONS ======================= */
    {
      id: 'base', label: 'Модуль 1', title: 'Основы письма',
      desc: 'Предложения, связки и грамматика, без которых не будет 6+.',
      lessons: [
        {
          id: 'w-sentences', title: 'Три типа предложений', minutes: 12,
          steps: [
            { type: 'text', title: 'Простое, сложносочинённое, сложноподчинённое', body: `
              <p>Для балла 6+ по грамматике нужна <span class="mark">смесь</span> простых и сложных предложений.</p>
              <div class="ex"><b>Simple:</b> Technology changes our lives.<span class="ru">Одна мысль: подлежащее + сказуемое.</span></div>
              <div class="ex"><b>Compound:</b> Many people work from home, <b>so</b> they save time.<span class="ru">Две мысли через and / but / so / or.</span></div>
              <div class="ex"><b>Complex:</b> <b>Although</b> online learning is flexible, some students lose motivation.<span class="ru">Главная + зависимая часть: because, although, when, if, which, who.</span></div>` },
            { type: 'text', title: 'Сложные предложения, которые нужны всегда', body: `
              <div class="ex"><b>because / since</b> — причина<br>Many families move to cities <b>because</b> there are more jobs.</div>
              <div class="ex"><b>although / even though</b> — уступка<br><b>Although</b> cars are convenient, they pollute the air.</div>
              <div class="ex"><b>if</b> — условие<br><b>If</b> governments invest in public transport, traffic will decrease.</div>
              <div class="ex"><b>who / which</b> — уточнение<br>Students <b>who</b> study abroad become more independent.<br>Solar energy, <b>which</b> is clean, is becoming cheaper.</div>
              <div class="box lime"><h4>Правило</h4>В каждом абзаце эссе — минимум одно сложное предложение.</div>` },
            { type: 'quiz', title: 'Выберите связку', questions: [
              { q: '___ the weather was bad, the match continued.', options: ['Because', 'Although', 'If'], a: 1, why: 'Противопоставление: погода плохая, но матч продолжился → Although.' },
              { q: 'Many people prefer cycling ___ it is cheap and healthy.', options: ['because', 'although', 'which'], a: 0, why: 'Причина → because.' },
              { q: 'Teachers ___ use technology make lessons more interesting.', options: ['which', 'who', 'what'], a: 1, why: 'Про людей → who.' },
              { q: 'The internet, ___ was invented decades ago, has changed education.', options: ['who', 'which', 'that'], a: 1, why: 'После запятой про предмет → which (that после запятой не ставят).' },
              { q: '___ people recycle more, there will be less waste.', options: ['If', 'Although', 'Because of'], a: 0, why: 'Условие → If.' }
            ] },
            { type: 'write', title: 'Соедините два предложения', prompt: `<p>Соедините в <b>одно сложное предложение</b>:</p><div class="ex">Cars are convenient. They cause air pollution.</div><div class="ex">Young people move to cities. Cities offer more jobs.</div>`,
              model: `<p><b>Although</b> cars are convenient, they cause air pollution.</p><p>Young people move to cities <b>because</b> they offer more jobs.</p><p>Или: Cities, <b>which</b> offer more jobs, attract many young people.</p>` }
          ]
        },
        {
          id: 'w-linking', title: 'Связки: как соединять мысли', minutes: 12,
          steps: [
            { type: 'phrases', title: 'Главные связки', items: [
              { group: 'Добавить мысль' },
              { en: 'Moreover, / In addition, / Furthermore,', ru: 'Более того, / Кроме того,' },
              { en: 'also, as well as', ru: 'также, а также' },
              { group: 'Противопоставить' },
              { en: 'However,', ru: 'Однако,' },
              { en: 'On the other hand,', ru: 'С другой стороны,' },
              { en: 'whereas / while', ru: 'тогда как, в то время как' },
              { group: 'Причина и следствие' },
              { en: 'As a result, / Therefore,', ru: 'В результате, / Поэтому,' },
              { en: 'because of / due to + noun', ru: 'из-за + существительное' },
              { group: 'Пример' },
              { en: 'For example, / For instance,', ru: 'Например,' },
              { en: 'such as', ru: 'такие как' },
              { group: 'Вывод' },
              { en: 'In conclusion, / To sum up,', ru: 'В заключение, / Подводя итог,' }
            ] },
            { type: 'text', title: 'Три правила', body: `
              <ol>
                <li><b>However, Moreover, Therefore</b> — в начале предложения, после них <b>запятая</b>.
                  <div class="ex">Online courses are cheap. <b>However,</b> they require self-discipline.</div></li>
                <li><b>because of / due to</b> + существительное, <b>because</b> + предложение.
                  <div class="ex">The flight was cancelled <b>due to</b> fog. / … <b>because</b> it was foggy.</div></li>
                <li><b>Не перегружайте.</b> Связка в каждом предложении звучит механически — экзаменатор это снижает. 1–2 на абзац достаточно.</li>
              </ol>` },
            { type: 'quiz', title: 'Выберите связку', questions: [
              { q: 'Public transport is cheap. ___, it reduces traffic.', options: ['However', 'Moreover', 'For example'], a: 1, why: 'Добавляем ещё один плюс → Moreover.' },
              { q: 'Fast food is convenient. ___, it is often unhealthy.', options: ['However', 'Therefore', 'In addition'], a: 0, why: 'Противопоставление → However.' },
              { q: 'Many roads were closed ___ the heavy snow.', options: ['because', 'due to', 'although'], a: 1, why: 'После пропуска существительное (the heavy snow) → due to.' },
              { q: 'Some countries, ___ Japan and Korea, invest heavily in education.', options: ['such as', 'for example,', 'however'], a: 0, why: 'Перед списком внутри предложения → such as.' },
              { q: 'Prices rose sharply. ___, many families spent less.', options: ['As a result', 'On the other hand', 'Whereas'], a: 0, why: 'Следствие → As a result.' },
              { q: 'Men spent 5 hours on sport, ___ women spent 3 hours.', options: ['whereas', 'moreover', 'therefore'], a: 0, why: 'Сравнение двух фактов в одном предложении → whereas.' }
            ] }
          ]
        },
        {
          id: 'w-grammar', title: 'Топ-5 грамматических ошибок', minutes: 15,
          steps: [
            { type: 'text', title: '1. Артикли', body: `
              <p>Самая частая ошибка русскоязычных студентов.</p>
              <div class="ex"><b>the</b> — конкретное, известное, единственное: <b>the</b> government, <b>the</b> internet, <b>the</b> number of, <b>the</b> highest</div>
              <div class="ex"><b>a / an</b> — одно из многих, впервые: <b>a</b> sharp increase, <b>an</b> important reason</div>
              <div class="ex"><b>без артикля</b> — в общем, во множественном числе: <b>Children</b> need exercise. <b>Technology</b> changes fast.</div>` },
            { type: 'text', title: '2. Согласование подлежащего и глагола', body: `
              <div class="ex"><b>The number of</b> students <b>has</b> increased.<span class="ru">the number — одно число → has</span></div>
              <div class="ex"><b>A number of</b> students <b>have</b> complained.<span class="ru">a number of = many → have</span></div>
              <div class="ex"><b>People are</b> … / <b>Everyone is</b> … / <b>The percentage was</b> …</div>` },
            { type: 'text', title: '3. Неисчисляемые слова', body: `
              <p>Эти слова <b>не имеют</b> множественного числа и не идут с a/an:</p>
              <div class="ex">information · advice · research · equipment · knowledge · progress · traffic · pollution · evidence</div>
              <p>Неправильно: <s>informations, a research</s>. Правильно: <b>much information</b>, <b>a piece of research</b>.</p>` },
            { type: 'text', title: '4. Времена в Task 1 и 5. Запятые', body: `
              <div class="box"><h4>Времена в Task 1</h4>
                Прошлые годы → <b>Past Simple</b>: Sales <b>rose</b> in 2010.<br>
                Прогноз → <b>is expected / predicted to</b>: Sales <b>are expected to rise</b> by 2030.<br>
                Без дат (процесс, таблица) → <b>Present Simple</b>: The glass <b>is washed</b>.</div>
              <div class="box"><h4>Нельзя соединять два предложения запятой</h4>
                <s>Prices rose, people complained.</s><br>
                Prices rose, <b>and</b> people complained. / Prices rose. <b>As a result,</b> people complained.</div>` },
            { type: 'quiz', title: 'Найдите правильный вариант', questions: [
              { q: 'Выберите правильное:', options: ['The number of tourists have grown.', 'The number of tourists has grown.', 'Number of tourists has grown.'], a: 1, why: 'The number of … + has.' },
              { q: 'Выберите правильное:', options: ['She gave me many useful advices.', 'She gave me a lot of useful advice.', 'She gave me an useful advice.'], a: 1, why: 'advice — неисчисляемое.' },
              { q: 'Выберите правильное:', options: ['Government should invest in education.', 'The government should invest in education.', 'A government should invest in education.'], a: 1, why: 'Правительство своей страны — конкретное → the government.' },
              { q: 'График за 2000–2020. Выберите правильное:', options: ['Sales increase sharply in 2005.', 'Sales increased sharply in 2005.', 'Sales have increased sharply in 2005.'], a: 1, why: 'Конкретный прошлый год → Past Simple.' },
              { q: 'Выберите правильное:', options: ['Pollution is increasing, it is a serious problem.', 'Pollution is increasing, which is a serious problem.', 'Pollution is increasing, this is a serious problem.'], a: 1, why: 'Запятой нельзя соединять два предложения. which спасает.' },
              { q: 'Выберите правильное:', options: ['Children need a regular exercise.', 'The children need exercise in general.', 'Children need regular exercise.'], a: 2, why: 'Дети вообще → без артикля; exercise (физкультура) — неисчисляемое.' }
            ] }
          ]
        }
      ]
    },

    /* ======================= TASK 1 ======================= */
    {
      id: 'task1', label: 'Модуль 2', title: 'Task 1 — отчёт по графику',
      desc: 'Структура, overview, язык трендов и все типы графиков.',
      lessons: [
        {
          id: 't1-structure', title: 'Структура отчёта из 4 абзацев', minutes: 10,
          steps: [
            { type: 'text', title: 'Что бывает в Task 1', body: `
              <p>Line graph · Bar chart · Pie chart · Table · Process diagram · Map. Иногда два графика вместе.</p>
              <p>Задача одна: <span class="mark">выбрать главное и сравнить</span>. Не нужно описывать каждую цифру и не нужно своё мнение.</p>` },
            { type: 'text', title: 'Четыре абзаца', body: `
              <div class="box"><h4>1. Introduction — 1 предложение</h4>Перефразируйте задание своими словами.</div>
              <div class="box lime"><h4>2. Overview — 1–2 предложения</h4>Главные тенденции <b>без цифр</b>. Самый важный абзац.</div>
              <div class="box"><h4>3. Body 1 — 2–3 предложения</h4>Детали и цифры первой группы данных.</div>
              <div class="box"><h4>4. Body 2 — 2–3 предложения</h4>Детали и цифры второй группы.</div>
              <p>Итого 160–190 слов. Заключение с мнением <b>не нужно</b>.</p>` },
            { type: 'text', title: 'Почему overview так важен', body: `
              <p>Без overview трудно получить больше 5 по Task Achievement, даже если все цифры верные.</p>
              <div class="ex"><b>Overview:</b> Overall, internet access rose in all three countries, and Kazakhstan saw the most dramatic growth.</div>
              <p>Начинайте его со слова <b>Overall,</b> — экзаменатор сразу видит его.</p>` },
            { type: 'order', title: 'Соберите отчёт', instruction: 'Нажмите на части в правильном порядке.', items: [
              'The bar chart compares how many hours young people spent on four leisure activities in 2010 and 2020.',
              'Overall, social media became by far the most popular activity, while time spent on all the others fell.',
              'In 2010, young people watched television for 14 hours a week, compared with only 6 hours on social media. By 2020, these figures had reversed: social media rose to 17 hours, and TV dropped to 7.',
              'Time spent on sport and reading also declined slightly, from 5 to 4 hours and from 4 to 2.5 hours respectively.'
            ] },
            { type: 'quiz', title: 'Проверьте себя', questions: [
              { q: 'Где должны быть главные тенденции без цифр?', options: ['Introduction', 'Overview', 'Conclusion'], a: 1 },
              { q: 'Нужно ли в Task 1 своё мнение?', options: ['Да, в конце', 'Нет'], a: 1, why: 'Task 1 — объективный отчёт.' },
              { q: 'Сколько слов писать на практике?', options: ['120–140', '160–190', '250+'], a: 1, why: 'Чуть больше минимума: хватает места для деталей, и остаётся время на Task 2.' }
            ] }
          ]
        },
        {
          id: 't1-intro', title: 'Вступление: перефразирование', minutes: 10,
          steps: [
            { type: 'text', title: 'Не копируйте задание', body: `
              <p>Скопированные слова экзаменатор <b>не засчитывает</b>. Меняйте слова и порядок.</p>
              <div class="ex"><b>Задание:</b> The graph below shows the number of tourists visiting three countries from 2000 to 2020.</div>
              <div class="ex"><b>Ваше:</b> The line graph <b>illustrates how many</b> tourists <b>travelled to</b> three countries <b>between 2000 and 2020</b>.</div>` },
            { type: 'phrases', title: 'Замены', items: [
              { group: 'Глагол' },
              { en: 'shows → illustrates / compares / gives information about', ru: 'показывает → иллюстрирует / сравнивает' },
              { group: 'Количество' },
              { en: 'the number of → how many', ru: 'для исчисляемых' },
              { en: 'the amount of → how much', ru: 'для неисчисляемых' },
              { en: 'the percentage of → the proportion of', ru: 'доля, процент' },
              { group: 'Время' },
              { en: 'from 2000 to 2020 → between 2000 and 2020', ru: 'с … по …' },
              { en: 'from 2000 to 2020 → over a 20-year period', ru: 'за 20 лет' },
              { group: 'Люди и места' },
              { en: 'in three countries → in Japan, Brazil and Canada', ru: 'можно назвать конкретно' },
              { en: 'people aged 16–24 → young people / those aged 16 to 24', ru: '' }
            ] },
            { type: 'quiz', title: 'Лучшее вступление', questions: [
              { q: 'Задание: «The chart shows the amount of money spent on food in four countries in 2020.»', options: [
                'The chart shows the amount of money spent on food in four countries in 2020.',
                'The bar chart compares how much money was spent on food in four countries in 2020.',
                'In this essay I will describe money and food.'], a: 1, why: 'Слова изменены, смысл сохранён. Первый — копия, третий — неточно и неформально.' },
              { q: 'Задание: «The table gives information about the percentage of students who passed exams from 2015 to 2022.»', options: [
                'The table illustrates the proportion of students who passed their exams between 2015 and 2022.',
                'The table gives information about the percentage of students who passed exams from 2015 to 2022.',
                'The table shows students.'], a: 0 }
            ] },
            { type: 'write', title: 'Ваша очередь', prompt: `<p>Перефразируйте задание в одно предложение:</p><div class="ex">The graph below shows the percentage of households with internet access in Canada, Mexico and Kazakhstan between 2005 and 2020.</div>`,
              model: `<p>The line graph <b>compares the proportion of homes that had</b> internet access in <b>three countries</b> — Canada, Mexico and Kazakhstan — <b>over a 15-year period from 2005</b>.</p>` }
          ]
        },
        {
          id: 't1-overview', title: 'Overview: главное в двух предложениях', minutes: 12,
          steps: [
            { type: 'text', title: 'Что искать', body: `
              <ul>
                <li><b>Общий тренд:</b> рост, падение, стабильность.</li>
                <li><b>Самое большое / маленькое</b> значение.</li>
                <li><b>Самое большое изменение.</b></li>
                <li><b>Процесс:</b> сколько этапов, с чего начинается и чем заканчивается.</li>
                <li><b>Карта:</b> главные изменения (стало больше домов, исчез лес).</li>
              </ul>
              <div class="box lime"><h4>Правило</h4>В overview <b>нет цифр</b>. Только 2 главные особенности.</div>` },
            { type: 'phrases', title: 'Фразы для overview', items: [
              { en: 'Overall, it is clear that …', ru: 'В целом очевидно, что …' },
              { en: 'Overall, … rose/fell over the period.', ru: 'В целом … вырос/упал за период.' },
              { en: 'The most striking feature is that …', ru: 'Самое заметное — что …' },
              { en: '… remained the most popular … throughout the period.', ru: '… оставался самым популярным весь период.' },
              { en: 'The process consists of eight stages, beginning with … and ending with …', ru: 'Процесс из восьми этапов: начинается с … и заканчивается …' }
            ] },
            { type: 'quiz', title: 'Выберите лучший overview', intro: 'Данные: в 2000 году 60% энергии страны давал уголь, 5% — солнце. В 2020: уголь 30%, солнце 25%.', questions: [
              { q: 'Какой overview лучший?', options: [
                'Overall, coal fell from 60% to 30%, and solar rose from 5% to 25%.',
                'Overall, the country relied much less on coal and much more on solar power by 2020, although coal remained the main source.',
                'Overall, energy is very important for every country.'], a: 1, why: 'Главные тенденции без цифр. Первый — это детали для body, третий не про данные.' }
            ] },
            { type: 'write', title: 'Напишите overview', prompt: `<p>Данные из урока выше (свободное время молодёжи):</p><div class="ex">2010: social media 6 ч, TV 14 ч, sport 5 ч, reading 4 ч<br>2020: social media 17 ч, TV 7 ч, sport 4 ч, reading 2.5 ч</div><p>Напишите overview в 1–2 предложения без цифр.</p>`,
              model: `<p><b>Overall,</b> social media replaced television as young people’s main leisure activity, and the time spent on every other activity decreased over the decade.</p>` }
          ]
        },
        {
          id: 't1-trends', title: 'Язык изменений: рост и падение', minutes: 15,
          steps: [
            { type: 'phrases', title: 'Глаголы и существительные', items: [
              { group: 'Рост' },
              { en: 'increase / rise / grow / climb', ru: 'an increase / a rise / growth' },
              { group: 'Падение' },
              { en: 'decrease / fall / drop / decline', ru: 'a decrease / a fall / a drop / a decline' },
              { group: 'Без изменений' },
              { en: 'remain stable / stay the same / level off', ru: 'оставаться стабильным / выровняться' },
              { group: 'Колебания и пики' },
              { en: 'fluctuate (around 20%)', ru: 'колебаться (около 20%)' },
              { en: 'peak at / reach a peak of 80%', ru: 'достичь пика в 80%' },
              { en: 'hit a low of 5%', ru: 'опуститься до минимума в 5%' }
            ] },
            { type: 'phrases', title: 'Насколько сильно', items: [
              { group: 'Наречие (с глаголом) → прилагательное (с существительным)' },
              { en: 'sharply → sharp', ru: 'резко' },
              { en: 'dramatically → dramatic', ru: 'очень резко' },
              { en: 'significantly → significant', ru: 'значительно' },
              { en: 'steadily → steady', ru: 'стабильно, равномерно' },
              { en: 'gradually → gradual', ru: 'постепенно' },
              { en: 'slightly → slight', ru: 'немного' }
            ] },
            { type: 'text', title: 'Две конструкции и предлоги', body: `
              <div class="ex">Sales <b>rose sharply</b> in 2010.<span class="ru">глагол + наречие</span></div>
              <div class="ex"><b>There was a sharp rise in</b> sales in 2010.<span class="ru">There was + прилагательное + существительное</span></div>
              <div class="box"><h4>Предлоги</h4>
                rose <b>to</b> 50% — до какого значения<br>
                rose <b>by</b> 10% — на сколько<br>
                rose <b>from</b> 40% <b>to</b> 50%<br>
                a rise <b>of</b> 10% · a rise <b>in</b> sales</div>
              <p>Чередуйте обе конструкции — это показывает разнообразие грамматики.</p>` },
            { type: 'quiz', title: 'Практика', questions: [
              { q: 'Unemployment fell ___ 8% to 5%.', options: ['from', 'by', 'of'], a: 0 },
              { q: 'Prices increased ___ 20%, from $10 to $12.', options: ['to', 'by', 'in'], a: 1, why: 'На сколько выросло → by.' },
              { q: 'There was a ___ increase in sales.', options: ['sharply', 'sharp', 'sharpness'], a: 1, why: 'Перед существительным — прилагательное.' },
              { q: 'The number of visitors grew ___ .', options: ['steady', 'steadily', 'steadiness'], a: 1, why: 'После глагола — наречие.' },
              { q: 'Sales reached a peak ___ 900 units in 2015.', options: ['at', 'of', 'to'], a: 1, why: 'reach a peak of; но peak at 900.' },
              { q: 'Coal production: 60 → 59 → 61 → 60. Как описать?', options: ['rose dramatically', 'remained stable', 'fell sharply'], a: 1 }
            ] },
            { type: 'write', title: 'Опишите тренд двумя способами', prompt: `<p>Данные: доля домов с интернетом в Казахстане выросла с 3% в 2005 до 88% в 2020.</p><p>Напишите <b>два</b> предложения: одно с глаголом + наречием, другое с <b>There was</b>.</p>`,
              model: `<p>The proportion of households with internet access in Kazakhstan <b>rose dramatically from</b> 3% in 2005 <b>to</b> 88% in 2020.</p><p><b>There was a dramatic rise in</b> internet access in Kazakhstan, <b>from</b> just 3% of homes <b>to</b> 88% over the period.</p>` }
          ]
        },
        {
          id: 't1-compare', title: 'Сравнение и числа', minutes: 12,
          steps: [
            { type: 'phrases', title: 'Сравнение', items: [
              { en: 'the highest / the lowest figure', ru: 'самый высокий / низкий показатель' },
              { en: 'higher than / lower than', ru: 'выше / ниже чем' },
              { en: 'twice as many … as / three times as much … as', ru: 'в два / три раза больше' },
              { en: 'X was similar to Y', ru: 'X был похож на Y' },
              { en: 'X, compared with Y', ru: 'X, по сравнению с Y' },
              { en: '…, while / whereas …', ru: '…, тогда как …' },
              { en: '… 5 and 3 hours respectively', ru: '… 5 и 3 часа соответственно' }
            ] },
            { type: 'phrases', title: 'Числа другими словами', items: [
              { en: '50% → half', ru: '' }, { en: '25% → a quarter', ru: '' }, { en: '33% → a third', ru: '' },
              { en: '75% → three quarters', ru: '' }, { en: '52% → just over half', ru: 'чуть больше половины' },
              { en: '48% → just under half / nearly half', ru: 'чуть меньше половины' },
              { en: '70–90% → the vast majority', ru: 'подавляющее большинство' },
              { en: '10–20% → a small minority', ru: 'небольшая часть' },
              { en: 'about / approximately / roughly 20', ru: 'примерно 20' }
            ] },
            { type: 'text', title: 'Как не перечислять цифры', body: `
              <p>Слабо: <s>Canada was 64%. Mexico was 9%. Kazakhstan was 3%.</s></p>
              <div class="ex">In 2005, almost two thirds of Canadian homes had internet access, <b>compared with</b> fewer than one in ten in Mexico and Kazakhstan.</div>
              <p>Группируйте похожие данные и сравнивайте в одном предложении.</p>` },
            { type: 'quiz', title: 'Практика', questions: [
              { q: 'Seoul: 7,200; Almaty: 45. Seoul’s metro carried ___ passengers.', options: ['much more', 'far more', 'more much'], a: 1, why: 'far more — естественное усиление. «much more passengers» — ошибка: passengers исчисляемое.' },
              { q: '26% of the budget ≈', options: ['a third', 'just over a quarter', 'nearly half'], a: 1 },
              { q: 'Men: 6 hours, women: 3 hours. Men spent ___ women.', options: ['twice as much time as', 'two times more time that', 'double time than'], a: 0 },
              { q: 'Sport and reading fell to 4 and 2.5 hours ___ .', options: ['respectively', 'relatively', 'responsibly'], a: 0 }
            ] }
          ]
        },
        {
          id: 't1-line-bar', title: 'Line graph и bar chart: разбор', minutes: 15,
          steps: [
            { type: 'text', title: 'Образец (line graph)', body: `
              <p>Задание «Интернет дома» (Canada, Mexico, Kazakhstan, 2005–2020). Прочитайте образец:</p>
              <div class="model">
                <p><span class="tag-label">Intro</span>The line graph compares the proportion of households with internet access in Canada, Mexico and Kazakhstan between 2005 and 2020.</p>
                <p><span class="tag-label">Overview</span>Overall, internet access rose steadily in all three countries. Canada had the highest level throughout, but Kazakhstan experienced by far the most dramatic growth.</p>
                <p><span class="tag-label">Body 1</span>In 2005, almost two thirds of Canadian homes (64%) were connected, compared with fewer than one in ten in Mexico and Kazakhstan (9% and 3% respectively). The Canadian figure then increased gradually, reaching 93% in 2020, which meant that almost every home in the country was online.</p>
                <p><span class="tag-label">Body 2</span>Kazakhstan, by contrast, saw a sharp rise from 2008 onwards, with its figure almost tripling in just three years. It overtook Mexico in 2011 and reached 88% by the end of the period, only slightly below Canada. Mexico also grew steadily, but at a slower pace. Its figure rose from 34% in 2014 to 60% in 2020, which was the lowest of the three countries at the end of the period.</p>
              </div>
              <p class="muted small" style="margin-top:10px">162 слова. Обратите внимание: цифры выбраны, а не перечислены все.</p>` },
            { type: 'text', title: 'Как делить данные на абзацы', body: `
              <ul>
                <li><b>Line graph:</b> по группам линий (кто вверху / кто растёт быстрее) или по периодам (до и после поворота).</li>
                <li><b>Bar chart:</b> по годам (2010 vs 2020) или по категориям (выросшие vs упавшие).</li>
                <li>Начало и конец периода + пики / пересечения — самые важные точки.</li>
              </ul>
              <div class="box lime"><h4>Совет</h4>Когда одна линия обгоняет другую — это отличная деталь: <b>overtook</b>, <b>surpassed</b>.</div>` },
            { type: 'quiz', title: 'Вопросы к образцу', questions: [
              { q: 'Какое слово показывает пересечение линий?', options: ['overtook', 'reached', 'compared with'], a: 0 },
              { q: 'Почему в overview нет 93% и 88%?', options: ['Забыли', 'В overview только главные тенденции без цифр', 'Цифры неверные'], a: 1 },
              { q: 'Что означает «by contrast»?', options: ['Кроме того', 'Напротив, в отличие от этого', 'В результате'], a: 1 }
            ] },
            { type: 'practice', title: 'Практика: bar chart', taskId: 't1-bar-leisure', body: '<p>Напишите полный отчёт по столбчатой диаграмме. Используйте структуру из 4 абзацев.</p>' }
          ]
        },
        {
          id: 't1-pie-table', title: 'Pie chart и table', minutes: 12,
          steps: [
            { type: 'text', title: 'Pie chart', body: `
              <ul>
                <li>Пироги показывают <b>доли</b>: a quarter, the largest share, the smallest proportion.</li>
                <li>Два пирога за разные годы = <b>изменения</b>. Пишите как про рост и падение.</li>
                <li>Похожие категории объединяйте.</li>
              </ul>
              <div class="ex">Staff salaries <b>accounted for</b> just over half of the budget in 2000.</div>
              <div class="ex">The share spent on technology <b>almost tripled</b>, from 6% to 17%.</div>
              <div class="ex">Spending on student services <b>remained unchanged at</b> 10%.</div>` },
            { type: 'phrases', title: 'Фразы для долей', items: [
              { en: 'account for / make up / represent 20%', ru: 'составлять 20%' },
              { en: 'the largest / smallest share of', ru: 'самая большая / маленькая доля' },
              { en: 'double / triple / halve', ru: 'удвоиться / утроиться / сократиться вдвое' },
              { en: 'remain unchanged at 10%', ru: 'остаться на уровне 10%' }
            ] },
            { type: 'text', title: 'Table', body: `
              <p>В таблице много цифр — ловушка: начать описывать каждую клетку.</p>
              <ol>
                <li>Найдите <b>максимум и минимум</b> в каждой колонке.</li>
                <li>Найдите <b>закономерность</b>: например, где больше метро, там дороже билет?</li>
                <li>Сгруппируйте строки: «два азиатских мегаполиса» vs «два других города».</li>
              </ol>
              <div class="ex">Seoul had by far the busiest metro, carrying 7.2 million passengers a day, whereas Almaty’s small system served only 45,000.</div>` },
            { type: 'practice', title: 'Практика: pie charts', taskId: 't1-pie-budget', body: '<p>Сравните два пирога: что выросло, что упало, что не изменилось.</p>' }
          ]
        },
        {
          id: 't1-process', title: 'Process diagram и пассивный залог', minutes: 15,
          steps: [
            { type: 'text', title: 'Процесс описывают в пассиве', body: `
              <p>Важно <b>что делается</b>, а не кто делает. Поэтому — пассив в Present Simple: <b>is/are + V3</b>.</p>
              <div class="ex">Workers collect the bottles. → The bottles <b>are collected</b>.</div>
              <div class="ex">The glass <b>is melted</b> at 1,500°C.</div>
              <div class="ex">After that, the liquid glass <b>is poured</b> into moulds.</div>` },
            { type: 'phrases', title: 'Последовательность', items: [
              { en: 'First, / To begin with,', ru: 'Сначала' },
              { en: 'Next, / Then, / After that,', ru: 'Затем, после этого' },
              { en: 'Once the glass has been washed, …', ru: 'После того как стекло вымыто, …' },
              { en: 'At the following stage, …', ru: 'На следующем этапе' },
              { en: 'Finally, / In the final stage, …', ru: 'Наконец, на последнем этапе' }
            ] },
            { type: 'quiz', title: 'Пассив', questions: [
              { q: 'The bottles ___ to a recycling plant.', options: ['transport', 'are transported', 'is transported'], a: 1 },
              { q: 'The glass ___ by colour.', options: ['is sorted', 'are sorted', 'sorts'], a: 0, why: 'glass — неисчисляемое, единственное число → is.' },
              { q: 'Once the pieces ___ , they are melted.', options: ['have been crushed', 'has crushed', 'crushing'], a: 0 }
            ] },
            { type: 'text', title: 'Образец: overview и начало', body: `
              <div class="model">
                <p><span class="tag-label">Intro</span>The diagram illustrates the process by which used glass bottles are recycled.</p>
                <p><span class="tag-label">Overview</span>Overall, there are eight stages in the process, beginning with the collection of used bottles and ending with the delivery of new ones to shops.</p>
                <p><span class="tag-label">Body 1</span>First, used glass bottles are collected from homes and transported to a recycling plant. There, the glass is sorted by colour and washed, before it is crushed into small pieces.</p>
              </div>
              <p class="muted small" style="margin-top:10px">Допишите Body 2 сами в практике.</p>` },
            { type: 'practice', title: 'Практика: процесс', taskId: 't1-process-glass', body: '<p>Напишите полный отчёт: 4 абзаца, пассив, слова последовательности.</p>' }
          ]
        },
        {
          id: 't1-map', title: 'Карты: описание изменений', minutes: 12,
          steps: [
            { type: 'text', title: 'Как описывать карту', body: `
              <ul>
                <li>Обычно две карты: <b>было → стало</b>. Время — <b>Past Simple</b> в пассиве.</li>
                <li>Overview: что изменилось сильнее всего (стало больше построек, исчезли поля и лес).</li>
                <li>Абзацы — по частям карты: север / юг, или что исчезло / что появилось.</li>
              </ul>` },
            { type: 'phrases', title: 'Фразы для карт', items: [
              { group: 'Изменения' },
              { en: 'was replaced by', ru: 'был заменён на' },
              { en: 'was demolished / cut down (trees)', ru: 'был снесён / вырублен' },
              { en: 'was built / constructed', ru: 'был построен' },
              { en: 'was converted into', ru: 'был превращён в' },
              { en: 'was expanded / extended', ru: 'был расширен' },
              { group: 'Место' },
              { en: 'in the north-west of the village', ru: 'на северо-западе деревни' },
              { en: 'to the east of the river', ru: 'к востоку от реки' },
              { en: 'next to / opposite / across', ru: 'рядом / напротив / через' }
            ] },
            { type: 'quiz', title: 'Практика', questions: [
              { q: 'Лес вырубили и построили дома:', options: ['The forest was cut down to make way for new houses.', 'The forest built houses.', 'The forest is replacing houses.'], a: 0 },
              { q: 'Школа стала больше:', options: ['The school was expanded.', 'The school expanded itself bigger.', 'The school is expanding in 2000.'], a: 0 },
              { q: 'Мост через реку:', options: ['A bridge was built across the river.', 'A bridge was built on the river side.', 'A bridge built the river.'], a: 0 }
            ] },
            { type: 'practice', title: 'Практика: карта', taskId: 't1-map-village', body: '<p>Опишите, как изменилась деревня Greenfield.</p>' }
          ]
        }
      ]
    }
  ]
};
