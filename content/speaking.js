/* Speaking — course + question bank (original) */
window.SPEAKING_COURSE = {
  skill: 'speaking', title: 'Speaking',
  intro: 'Разговор с экзаменатором 11–14 минут, три части. Учимся отвечать развёрнуто, говорить без длинных пауз и звучать естественно.',
  modules: [{
    id: 's-main', label: 'Модуль 1', title: 'Три части Speaking',
    desc: 'Формат и критерии, техника ответа для каждой части, беглость.',
    lessons: [
      {
        id: 's-format', title: 'Формат и критерии', minutes: 8,
        steps: [
          { type: 'text', title: 'Три части', body: `
            <div class="box"><h4>Part 1 — 4–5 минут</h4>Вопросы о вас: учёба, работа, дом, привычки. Ответ 2–3 предложения.</div>
            <div class="box"><h4>Part 2 — 3–4 минуты</h4>Карточка с темой. <b>1 минута</b> на подготовку, затем говорите <b>до 2 минут</b> без перерыва.</div>
            <div class="box"><h4>Part 3 — 4–5 минут</h4>Обсуждение общих вопросов по теме Part 2. Нужно мнение с причинами.</div>` },
          { type: 'text', title: 'Четыре критерия', body: `
            <ol>
              <li><b>Fluency and Coherence</b> — говорите без долгих пауз и логично.</li>
              <li><b>Lexical Resource</b> — разнообразные и точные слова, устойчивые выражения.</li>
              <li><b>Grammatical Range and Accuracy</b> — разные времена и сложные предложения.</li>
              <li><b>Pronunciation</b> — вас легко понять: звуки, ударение, интонация.</li>
            </ol>
            <div class="box lime"><h4>Акцент — не проблема</h4>Оценивают, насколько легко вас понять, а не британский ли у вас акцент.</div>` },
          { type: 'quiz', title: 'Проверьте себя', questions: [
            { q: 'Сколько времени на подготовку в Part 2?', options: ['30 секунд', '1 минута', '2 минуты'], a: 1 },
            { q: 'Сколько говорить в Part 2?', options: ['до 1 минуты', 'до 2 минут', '5 минут'], a: 1 },
            { q: 'Снижают ли балл за акцент?', options: ['Да, всегда', 'Нет, если вас легко понять'], a: 1 }
          ] }
        ]
      },
      {
        id: 's-part1', title: 'Part 1: ответ + причина + пример', minutes: 10,
        steps: [
          { type: 'text', title: 'Не отвечайте одним словом', body: `
            <div class="ex"><b>Q:</b> Do you like cooking?<br><s>Yes, I do.</s></div>
            <div class="ex"><b>Ответ</b> Yes, I really enjoy it. <b>Причина</b> It helps me relax after a long day at school. <b>Пример</b> Last weekend, for example, I made plov for my whole family.</div>
            <p>2–3 предложения, 15–25 секунд. Не надо длинной речи — это Part 1.</p>` },
          { type: 'phrases', title: 'Полезные фразы', items: [
            { en: 'To be honest, …', ru: 'Честно говоря, …' },
            { en: 'I’m really into … / I’m a big fan of …', ru: 'Я очень увлекаюсь …' },
            { en: 'It depends. On weekdays …, but at weekends …', ru: 'Зависит. В будни …, а в выходные …' },
            { en: 'Not really. I prefer …', ru: 'Не особо. Я предпочитаю …' },
            { en: 'I used to …, but now …', ru: 'Раньше я …, а теперь …' }
          ] },
          { type: 'write', title: 'Подготовьте ответ', prompt: '<div class="ex">Do you work or are you a student?</div><p>Напишите ответ по схеме «ответ + причина/деталь + пример». Потом прочитайте вслух.</p>',
            model: '<p>I work as a teacher. I teach physics and computer science at a private school in a village in the south of Kazakhstan. What I like most is when students finally understand a difficult idea — you can see it in their faces.</p>' }
        ]
      },
      {
        id: 's-part2', title: 'Part 2: карточка и 2 минуты речи', minutes: 12,
        steps: [
          { type: 'text', title: 'Минута подготовки', body: `
            <ul>
              <li>Пишите <b>ключевые слова</b>, а не предложения.</li>
              <li>По одной строке на каждый пункт карточки + одна деталь о чувствах.</li>
              <li>Выберите тему, о которой <b>легко рассказать</b>. Можно немного придумать.</li>
            </ul>
            <div class="ex"><b>Карточка:</b> Describe a teacher who influenced you.<br><b>Заметки:</b> Mr Karimov — maths — 9th grade — patient, jokes — olympiad — confidence → became teacher</div>` },
          { type: 'text', title: 'Структура речи', body: `
            <ol>
              <li><b>Вступление:</b> I’d like to talk about…</li>
              <li><b>Пункты карточки по порядку</b> — по 20–30 секунд.</li>
              <li><b>Последний пункт</b> (обычно «explain why…») — самый важный, говорите о нём дольше.</li>
              <li>Если время осталось — добавьте историю или пример.</li>
            </ol>
            <div class="box lime"><h4>Говорите до 2 минут</h4>Экзаменатор сам остановит вас. Замолчать через минуту — потерять баллы за Fluency.</div>` },
          { type: 'phrases', title: 'Фразы для Part 2', items: [
            { en: 'I’d like to talk about …', ru: 'Я хотел бы рассказать о …' },
            { en: 'This happened when I was …', ru: 'Это было, когда я …' },
            { en: 'What I remember most is …', ru: 'Больше всего мне запомнилось …' },
            { en: 'The reason why it was so special is that …', ru: 'Особенным это было, потому что …' },
            { en: 'Looking back, I realise that …', ru: 'Оглядываясь назад, я понимаю, что …' }
          ] },
          { type: 'practice', title: 'Попробуйте с таймером', link: '#/speaking/part2', label: 'Speaking · Part 2 — карточка с таймером и записью', body: '<p>1 минута подготовки, 2 минуты записи, затем проверка ИИ.</p>' }
        ]
      },
      {
        id: 's-part3', title: 'Part 3: мнение и аргументы', minutes: 10,
        steps: [
          { type: 'text', title: 'Как отвечать в Part 3', body: `
            <p>Вопросы общие и абстрактные: про общество, а не про вас. Схема:</p>
            <div class="ex"><b>Мнение</b> I think … <b>Причина</b> because … <b>Пример</b> For instance, in my country … <b>Другая сторона</b> On the other hand, …</div>
            <p>4–6 предложений, 30–50 секунд.</p>` },
          { type: 'phrases', title: 'Фразы', items: [
            { en: 'That’s an interesting question. Let me think…', ru: 'Интересный вопрос. Дайте подумать…' },
            { en: 'I’d say that … / In my view, …', ru: 'Я бы сказал, что … / На мой взгляд, …' },
            { en: 'One reason is that …', ru: 'Одна из причин в том, что …' },
            { en: 'Take … for example.', ru: 'Возьмём, например, …' },
            { en: 'Having said that, …', ru: 'При этом / Тем не менее …' },
            { en: 'It’s hard to say, but I suppose …', ru: 'Сложно сказать, но, полагаю, …' }
          ] },
          { type: 'write', title: 'Ответ на Part 3', prompt: '<div class="ex">Do you think technology has made education better?</div><p>Напишите ответ по схеме: мнение → причина → пример → другая сторона.</p>',
            model: '<p>In my view, it has mostly made education better. One reason is that students can now find information on almost any topic in seconds. Take online courses, for example: a student in a small village can learn programming from a top university for free. Having said that, technology can also be distracting, so teachers need to show students how to use it wisely.</p>' }
        ]
      },
      {
        id: 's-fluency', title: 'Беглость и произношение', minutes: 8,
        steps: [
          { type: 'text', title: 'Как звучать увереннее', body: `
            <ul>
              <li><b>Не учите ответы наизусть</b> — экзаменатор это слышит и снижает балл.</li>
              <li><b>Паузы заполняйте фразами:</b> «Well…», «Let me see…», а не «э-э-э».</li>
              <li><b>Исправлять себя можно:</b> «He go… sorry, he went».</li>
              <li><b>Говорите фразами</b> (chunks), а не по одному слову: <i>as far as I know</i>, <i>to be honest</i>.</li>
              <li><b>Ударение в словах:</b> phoTOgraphy, eCOnomy, deVElopment.</li>
            </ul>
            <div class="box lime"><h4>Ежедневная практика</h4>Записывайте себя 2 минуты на любую тему и слушайте. Это самая быстрая тренировка Speaking.</div>` },
          { type: 'practice', title: 'Полный симулятор', link: '#/speaking/full', label: 'Speaking · полный тест (Part 1–3) с проверкой ИИ', body: '<p>Экзаменатор задаёт вопросы голосом, вы отвечаете в микрофон.</p>' }
        ]
      }
    ]
  }]
};

window.SPEAKING_BANK = {
  part1: [
    { topic: 'Work or studies', q: ['Do you work or are you a student?', 'What do you like most about your job?', 'Is there anything you would like to change about your work?', 'Do you plan to continue doing this job in the future?'] },
    { topic: 'Hometown', q: ['Where is your hometown?', 'What do you like about living there?', 'Has your hometown changed much in recent years?', 'Would you like to live there in the future?'] },
    { topic: 'Free time', q: ['What do you usually do in your free time?', 'Do you prefer spending free time alone or with others?', 'Did you have the same hobbies when you were a child?', 'Is there a new hobby you would like to try?'] },
    { topic: 'Technology', q: ['How often do you use your phone?', 'What apps do you use most?', 'Do you think you spend too much time online?', 'What piece of technology would you find it hardest to live without?'] },
    { topic: 'Food', q: ['What kind of food do you like?', 'Do you often cook at home?', 'Is there any food you didn’t like as a child but enjoy now?', 'Do people in your country often eat out?'] },
    { topic: 'Weather', q: ['What’s the weather like where you live?', 'What is your favourite season?', 'Does the weather affect your mood?', 'Do you check the weather forecast often?'] },
    { topic: 'Reading', q: ['Do you like reading?', 'What kind of books do you prefer?', 'Do you prefer paper books or e-books?', 'Did you read a lot when you were younger?'] },
    { topic: 'Sport', q: ['Do you do any sport?', 'What sports are popular in your country?', 'Did you play sports at school?', 'Do you prefer watching sport or playing it?'] }
  ],
  part2: [
    { card: 'Describe a teacher who influenced you.', bullets: ['who this teacher was', 'what subject he or she taught', 'what was special about this teacher', 'and explain how this teacher influenced you.'],
      part3: ['What makes a good teacher?', 'Do you think teachers should be paid more?', 'How has the role of teachers changed with technology?', 'Can students learn as well online as in a classroom?'] },
    { card: 'Describe a useful piece of technology you own.', bullets: ['what it is', 'when you got it', 'how often you use it', 'and explain why it is useful to you.'],
      part3: ['How has technology changed the way people communicate?', 'Do older people find it hard to use new technology?', 'Are there any disadvantages of relying on technology?', 'What technology do you think will be important in the future?'] },
    { card: 'Describe a place in your country that you would recommend to visitors.', bullets: ['where it is', 'how you know about it', 'what visitors can do there', 'and explain why you would recommend it.'],
      part3: ['Why do people like to travel?', 'What are the advantages of tourism for a country?', 'Can tourism cause problems for local people?', 'How will travel change in the future?'] },
    { card: 'Describe a skill you would like to learn.', bullets: ['what the skill is', 'why you want to learn it', 'how you would learn it', 'and explain how this skill would help you.'],
      part3: ['What skills are most important for young people today?', 'Is it better to learn skills at school or from experience?', 'Why do some adults stop learning new things?', 'Should employers pay for workers’ training?'] },
    { card: 'Describe a time when you helped someone.', bullets: ['who you helped', 'what the situation was', 'how you helped', 'and explain how you felt about it.'],
      part3: ['Why do some people enjoy helping others?', 'Should children be taught to help others at school?', 'Do people help their neighbours less than in the past?', 'What kind of volunteer work is common in your country?'] },
    { card: 'Describe a book or film that made you think.', bullets: ['what it was', 'when you read or watched it', 'what it was about', 'and explain why it made you think.'],
      part3: ['Do young people read less than before?', 'What are the benefits of reading fiction?', 'Should films be used in education?', 'Why are some films popular all over the world?'] },
    { card: 'Describe an important decision you made.', bullets: ['what the decision was', 'when you made it', 'how you made it', 'and explain why it was important.'],
      part3: ['What decisions do young people find most difficult?', 'Should parents make important decisions for their children?', 'Is it better to make decisions quickly or slowly?', 'Do people make better decisions as they get older?'] },
    { card: 'Describe a goal you want to achieve in the next few years.', bullets: ['what the goal is', 'why you chose it', 'what you are doing to achieve it', 'and explain how you will feel when you achieve it.'],
      part3: ['Why is it important to set goals?', 'Do people today have different goals from their parents?', 'Should schools teach students how to plan their future?', 'Is success mainly a result of hard work or luck?'] }
  ]
};
