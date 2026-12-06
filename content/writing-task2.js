/* Writing course — part 2: Task 2 essay */
window.WRITING_COURSE.modules.push({
  id: 'task2', label: 'Модуль 3', title: 'Task 2 — эссе',
  desc: 'Типы вопросов, план, абзацы, образцы и словарь по темам.',
  lessons: [
    {
      id: 't2-types', title: 'Пять типов вопросов', minutes: 12,
      steps: [
        { type: 'text', title: 'Сначала поймите, что спрашивают', body: `
          <p>Главная причина низкого Task Response — ответ <b>не на тот вопрос</b>. Последнее предложение задания говорит, что делать.</p>
          <div class="box"><h4>1. Opinion</h4><i>To what extent do you agree or disagree?</i><br>Чёткая позиция с начала до конца.</div>
          <div class="box"><h4>2. Discussion</h4><i>Discuss both views and give your own opinion.</i><br>Обе точки зрения + ваше мнение.</div>
          <div class="box"><h4>3. Advantages / Disadvantages</h4><i>Do the advantages outweigh the disadvantages?</i><br>Плюсы, минусы и что перевешивает.</div>
          <div class="box"><h4>4. Problem / Solution</h4><i>What problems does this cause? What can be done?</i><br>Проблемы (или причины) + решения.</div>
          <div class="box"><h4>5. Two-part question</h4><i>Why is this happening? Is it positive or negative?</i><br>Ответ на оба вопроса.</div>` },
        { type: 'quiz', title: 'Определите тип', questions: [
          { q: '«…Some think governments should limit the working week to four days. To what extent do you agree or disagree?»', options: ['Opinion', 'Discussion', 'Problem / Solution'], a: 0 },
          { q: '«…Some people think X, while others believe Y. Discuss both views and give your own opinion.»', options: ['Opinion', 'Discussion', 'Two-part'], a: 1 },
          { q: '«…Why is this the case? Is this a positive or negative development?»', options: ['Advantages / Disadvantages', 'Two-part question', 'Opinion'], a: 1 },
          { q: '«…What are the causes of this problem, and what measures can be taken to solve it?»', options: ['Problem / Solution', 'Discussion', 'Opinion'], a: 0 },
          { q: '«…Do the advantages of this development outweigh the disadvantages?»', options: ['Two-part', 'Advantages / Disadvantages', 'Discussion'], a: 1, why: 'Важно: здесь надо сказать, что перевешивает, а не просто перечислить.' }
        ] }
      ]
    },
    {
      id: 't2-plan', title: 'Разбор вопроса и план за 5 минут', minutes: 12,
      steps: [
        { type: 'text', title: 'Четыре шага', body: `
          <ol>
            <li><b>Подчеркните тему и задание.</b> Тема узкая: не «молодёжь», а «молодёжь переезжает из сёл в города».</li>
            <li><b>Решите позицию.</b> Выберите ту, для которой легче найти аргументы, а не «правильную».</li>
            <li><b>Две главные идеи</b> — по одной на абзац. Для каждой: причина + пример.</li>
            <li><b>Запишите план</b> в 4 строки. Пять минут на план экономят десять на переписывание.</li>
          </ol>
          <div class="box lime"><h4>Если нет идей</h4>Пройдитесь по сферам: <b>экономика · образование · здоровье · общество · экология · личная жизнь</b>.</div>` },
        { type: 'text', title: 'Пример плана', body: `
          <div class="ex"><b>Вопрос:</b> In many countries, young people are moving from villages to big cities. What problems does this cause for villages, and how can these problems be solved?</div>
          <div class="model">
            <p><b>Intro:</b> молодёжь уезжает → проблемы серьёзные, но решаемые.</p>
            <p><b>Body 1 — проблемы:</b> остаются пожилые, не хватает работников → школы и больницы закрываются (пример: в селе мало учеников, школу объединяют).</p>
            <p><b>Body 2 — решения:</b> рабочие места через интернет и местный бизнес + льготы молодым учителям и врачам (пример: программы с жильём для молодых специалистов).</p>
            <p><b>Conclusion:</b> проблемы → решения кратко.</p>
          </div>` },
        { type: 'write', title: 'Сделайте план', prompt: `<div class="ex">Many students find it difficult to concentrate on their studies because of social media. What problems does this cause, and what can be done to solve them?</div><p>Запишите план в 4 строки: Intro / Body 1 / Body 2 / Conclusion. Можно по-русски.</p>`,
          model: `<p><b>Intro:</b> соцсети отвлекают студентов → это вредит учёбе, но есть меры.</p><p><b>Body 1 — проблемы:</b> хуже концентрация и оценки; меньше сна из-за телефона ночью (пример: проверка уведомлений каждые несколько минут).</p><p><b>Body 2 — решения:</b> школы — правила для телефонов на уроках; сами студенты — режим «не беспокоить», приложения-таймеры.</p><p><b>Conclusion:</b> серьёзная проблема, решается правилами + самодисциплиной.</p>` }
      ]
    },
    {
      id: 't2-intro', title: 'Вступление', minutes: 10,
      steps: [
        { type: 'text', title: 'Два предложения', body: `
          <div class="box"><h4>1. Перефразированная тема</h4>Своими словами, о чём спор.</div>
          <div class="box lime"><h4>2. Thesis — ваш ответ</h4>Позиция или о чём будет эссе.</div>
          <div class="model"><p>Some people argue that the working week should be reduced to four days by law. <b>I partly agree with this idea: a shorter week would improve people’s health, but it should not be forced on every industry.</b></p></div>
          <p>40–60 слов. Не начинайте с пустых фраз вроде <s>Nowadays, with the development of society…</s> — экзаменатор видит их сотни раз.</p>` },
        { type: 'phrases', title: 'Фразы для thesis', items: [
          { en: 'I completely agree that …', ru: 'Полностью согласен, что …' },
          { en: 'I strongly disagree with this view because …', ru: 'Категорически не согласен, потому что …' },
          { en: 'I partly agree: …, but …', ru: 'Частично согласен: …, но …' },
          { en: 'In my opinion, the advantages clearly outweigh the disadvantages.', ru: 'По-моему, плюсы явно перевешивают минусы.' },
          { en: 'This essay will discuss both views before explaining why I believe …', ru: 'В эссе я рассмотрю обе стороны и объясню, почему считаю …' },
          { en: 'This essay will examine the main causes of … and suggest some solutions.', ru: 'В эссе я разберу причины … и предложу решения.' }
        ] },
        { type: 'quiz', title: 'Лучшее вступление', intro: 'Вопрос: «More and more people are doing their shopping online. Do the advantages of this development outweigh the disadvantages?»', questions: [
          { q: 'Какое вступление лучше?', options: [
            'Nowadays, the internet is very important in our life and it has many advantages and disadvantages.',
            'Online shopping is replacing visits to traditional shops for many people. In my view, its benefits, such as convenience and lower prices, outweigh its drawbacks.',
            'Shopping online is good and bad. I will write about it.'], a: 1, why: 'Есть перефразирование и чёткий ответ на вопрос «что перевешивает».' }
        ] },
        { type: 'write', title: 'Напишите вступление', prompt: `<div class="ex">Some people believe that students should be allowed to use their mobile phones in class for learning purposes. To what extent do you agree or disagree?</div><p>Два предложения: перефразирование + ваша позиция.</p>`,
          model: `<p>Some people think that pupils should be permitted to use smartphones during lessons as a learning tool. <b>Although phones can be distracting, I largely agree with this view, as long as teachers set clear rules for their use.</b></p>` }
      ]
    },
    {
      id: 't2-body', title: 'Основной абзац: метод PEEL', minutes: 15,
      steps: [
        { type: 'text', title: 'P · E · E · L', body: `
          <div class="box"><h4>P — Point</h4>Главная мысль абзаца в первом предложении (topic sentence).</div>
          <div class="box"><h4>E — Explain</h4>Почему это так? 1–2 предложения.</div>
          <div class="box"><h4>E — Example</h4>Пример: ситуация, страна, общий опыт.</div>
          <div class="box lime"><h4>L — Link</h4>Вернуться к вопросу: значит, …</div>
          <p>90–110 слов. <b>Одна идея — один абзац.</b> Это сразу поднимает Coherence.</p>` },
        { type: 'text', title: 'Образец', body: `
          <div class="model">
            <p><span class="tag-label">P</span>The main advantage of online shopping is convenience. <span class="tag-label">E</span>Customers can compare prices and order products at any time without leaving home, which saves both time and travel costs. This is especially important for people who live far from large shopping centres. <span class="tag-label">E</span>For example, a family in a small village can order books or electronics that are not sold locally and receive them within a few days. <span class="tag-label">L</span>Therefore, online shopping gives many people access to goods they could not easily buy before.</p>
          </div>` },
        { type: 'order', title: 'Соберите абзац', instruction: 'Расставьте предложения в порядке PEEL.', items: [
          'One major problem caused by young people leaving villages is the shortage of workers.',
          'When most young adults move away, mainly elderly residents remain, and local farms and businesses cannot find employees.',
          'For instance, in some rural areas schools have to close because there are too few children and teachers.',
          'As a result, villages become less attractive places to live, and even more people decide to leave.'
        ] },
        { type: 'write', title: 'Напишите абзац', prompt: `<div class="ex">Some people think that schools should teach students how to use artificial intelligence tools. To what extent do you agree or disagree?</div><p>Напишите <b>один</b> основной абзац «за» по схеме PEEL (80–110 слов).</p>`,
          model: `<p>The main reason to teach AI at school is that these skills are already needed in many jobs. Engineers, doctors and office workers increasingly use AI programs to analyse data, write reports and save time. If schools ignore these tools, students will leave education without skills that employers expect. For example, a graduate who knows how to give an AI assistant clear instructions can complete research tasks much faster than one who has never tried. Therefore, teaching AI gives young people a real advantage in the job market.</p>` }
      ]
    },
    {
      id: 't2-conclusion', title: 'Заключение', minutes: 8,
      steps: [
        { type: 'text', title: 'Коротко и без новых идей', body: `
          <ol>
            <li>Повторите позицию <b>другими словами</b>.</li>
            <li>Кратко напомните две главные причины.</li>
          </ol>
          <div class="model"><p><b>In conclusion,</b> although online shopping has some drawbacks, I believe its convenience and wider choice make it a positive development overall.</p></div>
          <div class="box"><h4>Нельзя</h4>Новые аргументы · новые примеры · другая позиция, чем во вступлении.</div>` },
        { type: 'quiz', title: 'Проверьте себя', questions: [
          { q: 'Можно ли в заключении добавить новый аргумент?', options: ['Да, если он сильный', 'Нет'], a: 1 },
          { q: 'Во вступлении: «I partly agree». В заключении:', options: ['I completely disagree.', 'Overall, I agree with this idea only to some extent.', 'I have no opinion.'], a: 1, why: 'Позиция должна совпадать во всём эссе.' },
          { q: 'Какой объём заключения?', options: ['1–2 предложения, 30–50 слов', '100+ слов', 'Одно слово'], a: 0 }
        ] }
      ]
    },
    {
      id: 't2-opinion', title: 'Opinion essay: полный образец', minutes: 15,
      steps: [
        { type: 'text', title: 'Образец эссе', body: `
          <div class="ex"><b>Question:</b> Some people think that schools should teach students how to use artificial intelligence tools. To what extent do you agree or disagree?</div>
          <div class="model">
            <p><span class="tag-label">Intro</span>Artificial intelligence tools, such as chatbots and translation programs, are quickly becoming part of everyday life. While some people believe that schools should stay away from this technology, I strongly agree that teaching students to use AI properly should be part of modern education.</p>
            <p><span class="tag-label">Body 1</span>The main reason for my view is that AI skills are already needed in many jobs. Engineers, doctors and office workers increasingly use AI programs to analyse data, write reports and save time. If schools ignore these tools, young people will leave education without the skills that employers expect. For example, a graduate who knows how to give an AI assistant clear instructions can complete research tasks much faster than one who has never tried. Therefore, schools that teach AI give their students a real advantage.</p>
            <p><span class="tag-label">Body 2</span>Another reason is that students will use AI anyway, so they need guidance. Many teenagers already ask chatbots to do their homework, often without checking whether the answers are correct. Without proper guidance, many of them simply trust whatever a machine tells them. Lessons on AI could teach them to evaluate information critically, notice mistakes and avoid copying. A teacher could, for instance, ask a class to compare an AI-generated answer with a textbook and find the errors. In this way, schools can turn a possible problem into a valuable learning opportunity.</p>
            <p><span class="tag-label">Conclusion</span>In conclusion, I firmly believe that schools should teach young people how to use artificial intelligence, because these skills are essential for future careers and because responsible use has to be learned. Ignoring AI would leave students less prepared for the modern world.</p>
          </div>` },
        { type: 'text', title: 'Почему это эссе сильное', body: `
          <ul>
            <li><b>Позиция</b> одинаковая во вступлении, абзацах и заключении (strongly agree).</li>
            <li><b>Две идеи</b> — две причины, каждая в своём абзаце по PEEL.</li>
            <li><b>Связки</b> не механические: The main reason, Another reason, For example, In this way.</li>
            <li><b>Сложные предложения:</b> If schools ignore…, who knows how to…, whether the answers are correct.</li>
            <li><b>Точные слова:</b> evaluate information critically, valuable learning opportunity, essential for future careers.</li>
          </ul>` },
        { type: 'quiz', title: 'Вопросы к образцу', questions: [
          { q: 'Где автор впервые называет свою позицию?', options: ['Во вступлении', 'Только в заключении', 'В Body 2'], a: 0 },
          { q: 'Что делает предложение «A teacher could, for instance, …»?', options: ['Point', 'Example', 'Link'], a: 1 },
          { q: '«evaluate information critically» означает:', options: ['критически оценивать информацию', 'быстро искать информацию', 'запоминать информацию'], a: 0 }
        ] },
        { type: 'practice', title: 'Практика: opinion essay', taskId: 't2-four-day-week', body: '<p>Напишите своё opinion-эссе: вступление с позицией, два абзаца PEEL, заключение.</p>' }
      ]
    },
    {
      id: 't2-discussion', title: 'Discussion essay', minutes: 12,
      steps: [
        { type: 'text', title: 'Структура', body: `
          <div class="box"><h4>Intro</h4>Тема + «this essay will discuss both views» + ваше мнение.</div>
          <div class="box"><h4>Body 1 — первая точка зрения</h4>Почему так думают её сторонники.</div>
          <div class="box"><h4>Body 2 — вторая точка зрения</h4>Обычно та, с которой согласны вы.</div>
          <div class="box lime"><h4>Conclusion</h4>Обе стороны в одном предложении + ваше мнение.</div>
          <p>Главная ошибка — забыть <b>своё мнение</b>. Это прямо снижает Task Response.</p>` },
        { type: 'phrases', title: 'Фразы', items: [
          { en: 'On the one hand, some people argue that …', ru: 'С одной стороны, некоторые утверждают, что …' },
          { en: 'Those who support this view believe that …', ru: 'Сторонники этой точки зрения считают …' },
          { en: 'On the other hand, others claim that …', ru: 'С другой стороны, другие заявляют …' },
          { en: 'Personally, I side with those who …', ru: 'Лично я на стороне тех, кто …' },
          { en: 'Having considered both sides, I believe …', ru: 'Рассмотрев обе стороны, считаю …' }
        ] },
        { type: 'quiz', title: 'Проверьте себя', questions: [
          { q: 'Где в discussion essay должно быть ваше мнение?', options: ['Только в заключении', 'Во вступлении и в заключении', 'Мнение не нужно'], a: 1, why: 'Если в вопросе есть «give your own opinion», заявите его во вступлении и повторите в выводе.' },
          { q: 'Сколько абзацев посвятить каждой стороне?', options: ['По одному', 'Три на свою сторону, ноль на другую'], a: 0 }
        ] },
        { type: 'practice', title: 'Практика: discussion', taskId: 't2-live-parents', body: '<p>Обе точки зрения и ваше мнение.</p>' }
      ]
    },
    {
      id: 't2-advprob', title: 'Плюсы/минусы и проблема/решение', minutes: 12,
      steps: [
        { type: 'text', title: 'Advantages / Disadvantages', body: `
          <p>Body 1 — плюсы, Body 2 — минусы. Если спрашивают <b>«outweigh?»</b> — во вступлении и выводе скажите, что перевешивает.</p>
          <div class="ex">One clear benefit of … is that … · A major drawback is that … · On balance, the benefits outweigh the drawbacks.</div>` },
        { type: 'text', title: 'Problem / Solution', body: `
          <p>Body 1 — проблемы (или причины), Body 2 — решения. Решение должно <b>отвечать</b> на проблему из Body 1.</p>
          <div class="ex">This leads to … · This results in … · One effective solution would be to … · Governments could … · This would help to …</div>
          <div class="box lime"><h4>Сила решений</h4>Конкретно: <b>кто</b> делает и <b>что</b> именно. Не «people should be better», а «city councils could introduce lower fares for public transport».</div>` },
        { type: 'phrases', title: 'Полезные фразы', items: [
          { en: 'One clear advantage of … is that …', ru: 'Одно явное преимущество … — то, что …' },
          { en: 'A significant drawback is …', ru: 'Существенный недостаток — …' },
          { en: 'On balance, …', ru: 'В итоге, взвесив все …' },
          { en: 'The main cause of this problem is …', ru: 'Главная причина проблемы — …' },
          { en: 'This leads to / results in …', ru: 'Это приводит к …' },
          { en: 'One effective solution would be to …', ru: 'Одним эффективным решением было бы …' },
          { en: 'If this were done, …', ru: 'Если бы это сделали, …' }
        ] },
        { type: 'practice', title: 'Практика: problem / solution', taskId: 't2-traffic-pollution', body: '<p>Причины загрязнения + конкретные решения.</p>' }
      ]
    },
    {
      id: 't2-vocab', title: 'Словарь по частым темам', minutes: 15,
      steps: [
        { type: 'phrases', title: 'Образование и технологии', items: [
          { group: 'Education' },
          { en: 'academic performance', ru: 'успеваемость' },
          { en: 'acquire knowledge / skills', ru: 'получать знания / навыки' },
          { en: 'tuition fees', ru: 'плата за обучение' },
          { en: 'distance learning', ru: 'дистанционное обучение' },
          { en: 'critical thinking', ru: 'критическое мышление' },
          { group: 'Technology' },
          { en: 'rapid technological progress', ru: 'быстрый технологический прогресс' },
          { en: 'have access to the internet', ru: 'иметь доступ к интернету' },
          { en: 'rely heavily on', ru: 'сильно зависеть от' },
          { en: 'screen time', ru: 'время у экрана' },
          { en: 'artificial intelligence (AI)', ru: 'искусственный интеллект' }
        ] },
        { type: 'phrases', title: 'Экология, здоровье, работа, общество', items: [
          { group: 'Environment' },
          { en: 'reduce carbon emissions', ru: 'сократить выбросы CO₂' },
          { en: 'renewable energy', ru: 'возобновляемая энергия' },
          { en: 'public transport', ru: 'общественный транспорт' },
          { group: 'Health' },
          { en: 'a sedentary lifestyle', ru: 'сидячий образ жизни' },
          { en: 'a balanced diet', ru: 'сбалансированное питание' },
          { en: 'mental health', ru: 'психическое здоровье' },
          { group: 'Work' },
          { en: 'job opportunities', ru: 'возможности трудоустройства' },
          { en: 'work-life balance', ru: 'баланс работы и жизни' },
          { en: 'unemployment rate', ru: 'уровень безработицы' },
          { group: 'Society & government' },
          { en: 'rural / urban areas', ru: 'сельская / городская местность' },
          { en: 'invest in infrastructure', ru: 'вкладывать в инфраструктуру' },
          { en: 'raise awareness of', ru: 'повышать осведомлённость о' }
        ] },
        { type: 'quiz', title: 'Подберите слово', questions: [
          { q: 'Many students cannot afford high ___ fees.', options: ['tuition', 'study', 'teaching'], a: 0 },
          { q: 'Sitting at a computer all day leads to a ___ lifestyle.', options: ['sedentary', 'passive-sitting', 'lazy'], a: 0, why: 'sedentary lifestyle — устойчивое академическое сочетание.' },
          { q: 'Governments should ___ in better roads and hospitals in villages.', options: ['invest', 'spend money for', 'pay'], a: 0 },
          { q: 'Wind and solar are examples of ___ energy.', options: ['renewable', 'repeated', 'renewed'], a: 0 },
          { q: 'Young people in ___ areas often have fewer job opportunities.', options: ['rural', 'urban', 'rurally'], a: 0 }
        ] }
      ]
    },
    {
      id: 't2-check', title: 'Самопроверка перед сдачей', minutes: 10,
      steps: [
        { type: 'text', title: 'Чек-лист на последние 3 минуты', body: `
          <ul>
            <li>Слов достаточно (150 / 250)?</li>
            <li>Ответил на <b>все части</b> вопроса?</li>
            <li>Task 2: позиция понятна и одинакова везде? Task 1: есть overview?</li>
            <li>4–5 абзацев, между ними видно разделение?</li>
            <li>Артикли: the government, the number of…</li>
            <li>Согласование: people <b>are</b>, the number <b>is</b>, -s у he/she/it.</li>
            <li>Нет сокращений: <s>don't, can't</s> → do not, cannot.</li>
            <li>Нет разговорных слов: <s>kids, a lot of, stuff, gonna</s>.</li>
          </ul>` },
        { type: 'phrases', title: 'Формально вместо разговорного', items: [
          { en: 'kids → children', ru: '' },
          { en: 'a lot of → many / much / a large number of', ru: '' },
          { en: 'get → obtain / receive / become', ru: 'по смыслу' },
          { en: 'big → significant / considerable', ru: '' },
          { en: 'good / bad → beneficial / harmful', ru: '' },
          { en: 'think about → consider', ru: '' },
          { en: 'can’t / don’t → cannot / do not', ru: 'без сокращений' }
        ] },
        { type: 'quiz', title: 'Формально или нет', questions: [
          { q: 'Какой вариант подходит для эссе?', options: ['Kids spend a lot of time online.', 'Children spend a considerable amount of time online.', 'Kids are online all the time lol.'], a: 1 },
          { q: 'Какой вариант подходит для эссе?', options: ['It doesn’t help.', 'It does not help.'], a: 1 },
          { q: 'Какой вариант подходит для эссе?', options: ['This is a big problem.', 'This is a serious problem.', 'This is a huge deal.'], a: 1 }
        ] },
        { type: 'text', title: 'Курс Writing пройден', body: `
          <p>Дальше — <b>практика</b>. План на каждую неделю:</p>
          <ul>
            <li>2 работы Task 1 разных типов.</li>
            <li>2 эссе Task 2 разных типов.</li>
            <li>Ошибки из проверки ИИ — выписывать и повторять.</li>
            <li>Раз в 2 недели — пробный экзамен на 60 минут.</li>
          </ul>` }
      ]
    }
  ]
});
