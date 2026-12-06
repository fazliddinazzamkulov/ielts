/* Listening — course + full test (original scripts, read by the browser voice) */
window.LISTENING_COURSE = {
  skill: 'listening', title: 'Listening',
  intro: 'Четыре части, 40 вопросов, около 30 минут. Учимся предугадывать ответы, ловить цифры и буквы и не попадаться на ловушки.',
  modules: [{
    id: 'l-main', label: 'Модуль 1', title: 'Стратегии Listening',
    desc: 'Формат, орфография и числа, ловушки, типы заданий.',
    lessons: [
      {
        id: 'l-format', title: 'Формат Listening', minutes: 8,
        steps: [
          { type: 'text', title: 'Четыре части', body: `
            <div class="box"><h4>Part 1</h4>Бытовой диалог: бронирование, запись, анкета. Обычно заполнение формы.</div>
            <div class="box"><h4>Part 2</h4>Монолог на бытовую тему: экскурсия, объявление, рассказ о месте.</div>
            <div class="box"><h4>Part 3</h4>Диалог студентов (и преподавателя) об учёбе, проекте.</div>
            <div class="box"><h4>Part 4</h4>Академическая лекция. Обычно заполнение конспекта. Самая трудная часть.</div>
            <div class="box lime"><h4>Запись звучит один раз</h4>На компьютерном экзамене в конце дают 2 минуты на проверку ответов.</div>` },
          { type: 'text', title: 'Перед каждой частью — время на вопросы', body: `
            <p>Используйте его, чтобы <b>предсказать ответ</b>:</p>
            <ul>
              <li>Какая часть речи нужна: число, имя, существительное, прилагательное?</li>
              <li>Какие слова могут прозвучать вместо слов из вопроса?</li>
            </ul>
            <div class="ex">Monthly cost: £ ____ → нужно <b>число</b>.<br>Main activity: ____ → <b>существительное</b> (swimming, tennis…)</div>` },
          { type: 'quiz', title: 'Проверьте себя', questions: [
            { q: 'Сколько раз звучит запись?', options: ['Один', 'Два', 'Сколько захотите'], a: 0 },
            { q: 'Какая часть обычно — академическая лекция?', options: ['Part 1', 'Part 3', 'Part 4'], a: 2 },
            { q: 'Что делать в паузе перед частью?', options: ['Отдыхать', 'Читать вопросы и предсказывать ответы', 'Проверять Part 1'], a: 1 }
          ] }
        ]
      },
      {
        id: 'l-spelling', title: 'Буквы, числа и даты', minutes: 15,
        steps: [
          { type: 'text', title: 'Где теряют баллы', body: `
            <ul>
              <li><b>Буквы:</b> A / E / I, G / J, B / V, M / N. «Double L» = LL.</li>
              <li><b>Числа:</b> thirteen / thirty, fifteen / fifty — ударение на конце (thir<b>TEEN</b>) или в начале (<b>THIR</b>ty).</li>
              <li><b>Телефон:</b> «oh» = 0, «double seven» = 77.</li>
              <li><b>Даты:</b> the third of May = 3 May.</li>
              <li><b>Орфография</b> ответов должна быть правильной — ошибка = неверный ответ.</li>
            </ul>` },
          { type: 'dictation', title: 'Диктант: слушайте и пишите', intro: 'Нажмите на кнопку, послушайте и напишите, что услышали. Можно слушать несколько раз.', items: [
            { say: 'K. O. W. A. L. S. K. I.', a: ['kowalski'], hint: 'фамилия по буквам' },
            { say: 'Fifty. Fifteen.', a: ['50 15', '50, 15', 'fifty fifteen'], hint: 'два числа через пробел' },
            { say: 'Oh seven seven, double four, nine one.', a: ['0774491', '077 4491', '077 44 91'], hint: 'номер телефона, только цифры' },
            { say: 'The twenty-third of March.', a: ['23 march', '23rd march', 'march 23', '23 mar'], hint: 'дата' },
            { say: 'Accommodation.', a: ['accommodation'], hint: 'одно слово — частая ошибка в написании' },
            { say: 'Thirteen pounds fifty.', a: ['13.50', '£13.50', '13,50'], hint: 'цена в фунтах' }
          ] },
          { type: 'phrases', title: 'Слова, которые часто пишут с ошибкой', items: [
            { en: 'accommodation', ru: 'жильё (две c, две m)' }, { en: 'environment', ru: 'окружающая среда' },
            { en: 'government', ru: 'правительство' }, { en: 'necessary', ru: 'необходимый (одна c, две s)' },
            { en: 'Wednesday', ru: 'среда' }, { en: 'February', ru: 'февраль' },
            { en: 'library', ru: 'библиотека' }, { en: 'equipment', ru: 'оборудование' },
            { en: 'questionnaire', ru: 'анкета' }, { en: 'temperature', ru: 'температура' }
          ] }
        ]
      },
      {
        id: 'l-traps', title: 'Ловушки и сигнальные слова', minutes: 12,
        steps: [
          { type: 'text', title: 'Как вас обманывают', body: `
            <div class="box"><h4>Исправление</h4>«The class is on Tuesday… <b>actually, no</b>, that one is full. Thursday.» → ответ Thursday.</div>
            <div class="box"><h4>Отказ от варианта</h4>«Pilates is full, <b>but</b> we have yoga.» → ответ yoga.</div>
            <div class="box"><h4>Все варианты звучат</h4>В Multiple choice обычно упоминают все три варианта. Правильный — тот, который подтверждают, а не первый услышанный.</div>` },
          { type: 'phrases', title: 'Сигнальные слова', items: [
            { en: 'actually / in fact / sorry, I mean', ru: 'сейчас будет исправление' },
            { en: 'but / however / unfortunately', ru: 'смысл поворачивается' },
            { en: 'firstly / next / finally', ru: 'переход к следующему пункту' },
            { en: 'the main reason / most importantly', ru: 'ключевая информация' },
            { en: 'so / that means', ru: 'вывод — часто это ответ' }
          ] },
          { type: 'quiz', title: 'Где ответ?', questions: [
            { q: '«We have a slot at 9 o’clock or at 10.30.» — «9 is a bit early for me. Let’s say 10.30.» Время записи:', options: ['9.00', '10.30'], a: 1 },
            { q: '«Full membership is £45… you might prefer off-peak… It’s £28.» Он выбрал off-peak. Стоимость:', options: ['£45', '£28', '£73'], a: 1 },
            { q: '«Our tutor did suggest energy use, but after what we saw in the canteen, I wanted to look at plastic.» Почему выбрали тему?', options: ['Посоветовал преподаватель', 'Увидели много пластика в столовой'], a: 1 }
          ] },
          { type: 'practice', title: 'Попробуйте Part 1', link: '#/test/listening-1/practice/0', label: 'Listening · Part 1 — запись в спортивный центр', body: '<p>В практике запись можно повторить и открыть текст после проверки.</p>' }
        ]
      }
    ]
  }]
};

window.LISTENING_TESTS = [{
  id: 'listening-1', kind: 'listening', title: 'Listening Test 1',
  parts: [
    /* ---------------- PART 1 ---------------- */
    {
      title: 'Part 1', instruction: 'Listen and answer questions 1–10.',
      script: [
        { s: 'N', t: 'Part 1. You will hear a telephone conversation between a receptionist at a sports centre and a man who wants to become a member. First, you have some time to look at questions 1 to 5.' },
        { pause: 20 },
        { s: 'F1', t: 'Good morning, Riverside Sports Centre. How can I help you?' },
        { s: 'M1', t: 'Hi. I’m thinking of joining the centre, and I wanted to ask a few questions about membership.' },
        { s: 'F1', t: 'Of course. I can take some details now, if you like, and then explain the options.' },
        { s: 'M1', t: 'That would be great.' },
        { s: 'F1', t: 'Can I have your name, please?' },
        { s: 'M1', t: 'Yes, it’s Daniel Kowalski.' },
        { s: 'F1', t: 'Could you spell your surname for me?' },
        { s: 'M1', t: 'Sure. It’s K. O. W. A. L. S. K. I.' },
        { s: 'F1', t: 'Thank you. And your address?' },
        { s: 'M1', t: 'It’s 27 Harbour Street. That’s H. A. R. B. O. U. R.' },
        { s: 'F1', t: 'Lovely. Now, we have two main types of membership. Full membership lets you use the centre at any time, and that’s 45 pounds a month.' },
        { s: 'M1', t: 'Hmm, that’s a bit more than I wanted to pay.' },
        { s: 'F1', t: 'Then you might prefer off-peak membership. You can come in any time before 4 p.m. on weekdays, and all day at weekends.' },
        { s: 'M1', t: 'That sounds perfect, actually. I work late shifts, so I’m usually free in the mornings. How much is that one?' },
        { s: 'F1', t: 'It’s 28 pounds a month.' },
        { s: 'M1', t: 'Great. I’ll go for off-peak, then.' },
        { s: 'F1', t: 'There’s normally a joining fee of 20 pounds, but if you sign up before the end of May, we don’t charge it.' },
        { s: 'M1', t: 'Oh, good. I’ll make sure I join this month, then.' },
        { s: 'N', t: 'Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.' },
        { pause: 15 },
        { s: 'F1', t: 'So, what are you mainly interested in doing at the centre?' },
        { s: 'M1', t: 'Mostly swimming. I used to swim at school, and I’d like to get back into it.' },
        { s: 'F1', t: 'Our pool opens at 7 in the morning. Is there anything else you’d like to try?' },
        { s: 'M1', t: 'Well, my doctor said I should do something for my back, so I was thinking about pilates.' },
        { s: 'F1', t: 'I’m afraid our pilates course is full until September. But we do have yoga classes, which are very good for back problems.' },
        { s: 'M1', t: 'OK, I’ll try yoga, then. When are the classes?' },
        { s: 'F1', t: 'There’s one on Tuesday evenings, but that’s for advanced students. The beginners’ class is on Thursday evenings, at 6.30.' },
        { s: 'M1', t: 'Thursday is fine.' },
        { s: 'F1', t: 'Now, when you come in to collect your membership card, please bring a recent photo. We print it on the card.' },
        { s: 'M1', t: 'No problem. Do I need to bring any ID?' },
        { s: 'F1', t: 'No, that’s not necessary. And finally, all new members have an induction session with an instructor, who’ll show you how to use the equipment safely. Could you come this Saturday?' },
        { s: 'M1', t: 'Yes, Saturday’s good. What time?' },
        { s: 'F1', t: 'We have a slot at 9 o’clock or at 10.30.' },
        { s: 'M1', t: '9 is a bit early for me. Let’s say 10.30.' },
        { s: 'F1', t: 'Perfect. Just come to the main reception, and the instructor will meet you there.' },
        { s: 'M1', t: 'Great. Thank you very much.' },
        { s: 'N', t: 'That is the end of Part 1.' }
      ],
      groups: [
        { type: 'gap', from: 1, to: 10,
          instruction: 'Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.',
          title: 'Riverside Sports Centre — New member form',
          template: `<table class="form-table">
            <tr><td>Surname:</td><td>[[1]]</td></tr>
            <tr><td>Address:</td><td>27 [[2]] Street</td></tr>
            <tr><td>Membership type:</td><td>[[3]] (before 4 p.m. on weekdays)</td></tr>
            <tr><td>Monthly cost:</td><td>£ [[4]]</td></tr>
            <tr><td>Joining fee:</td><td>none if he joins before the end of [[5]]</td></tr>
            <tr><td>Main activity:</td><td>[[6]]</td></tr>
            <tr><td>Will also try:</td><td>[[7]] classes</td></tr>
            <tr><td>Beginners’ class:</td><td>[[8]] evenings at 6.30</td></tr>
            <tr><td>Must bring:</td><td>a recent [[9]]</td></tr>
            <tr><td>Induction:</td><td>Saturday at [[10]]</td></tr></table>`,
          items: [
            { n: 1, a: ['kowalski'] }, { n: 2, a: ['harbour', 'harbor'] }, { n: 3, a: ['off-peak', 'off peak', 'offpeak'] },
            { n: 4, a: ['28'] }, { n: 5, a: ['may'] }, { n: 6, a: ['swimming'] }, { n: 7, a: ['yoga'] },
            { n: 8, a: ['thursday'] }, { n: 9, a: ['photo', 'photograph'] }, { n: 10, a: ['10.30', '10:30', '1030', '10.30am', '10.30 am'] }
          ] }
      ]
    },

    /* ---------------- PART 2 ---------------- */
    {
      title: 'Part 2', instruction: 'Listen and answer questions 11–20.',
      script: [
        { s: 'N', t: 'Part 2. You will hear a guide talking to a group of visitors at an open-air museum. First, you have some time to look at questions 11 to 14.' },
        { pause: 20 },
        { s: 'M2', t: 'Good morning, everyone, and welcome to Millbrook Open-Air Museum. My name’s Peter, and I’ll be giving you a short introduction before you explore on your own.' },
        { s: 'M2', t: 'The museum was started about fifty years ago by a group of local teachers. They were worried that the old buildings of the region were disappearing, and they wanted children to be able to see how people used to live. The city council only became involved much later, when the museum had already grown quite large.' },
        { s: 'M2', t: 'Almost all of the buildings you’ll see today weren’t built here. They were taken apart, piece by piece, in villages across the region, and then carefully rebuilt on this site. Only the windmill is in its original position. It was already standing here when the museum opened.' },
        { s: 'M2', t: 'Now, the site is quite big, so let me suggest a route. A lot of visitors head straight for the windmill, because you can see it from the entrance, but it gets very crowded in the morning. I’d recommend starting at the schoolhouse, which is just on your left, and then following the path around the lake.' },
        { s: 'M2', t: 'You may have noticed that our little train isn’t running today. That’s not because of the weather, although it does look like rain! It’s because one of the engines is being repaired. It should be back in service next week.' },
        { s: 'N', t: 'Now look at questions 15 to 20.' },
        { pause: 15 },
        { s: 'M2', t: 'Let me tell you a little about some of the buildings. First, the farmhouse. This is one of our oldest buildings, and everything inside, the tables, the beds, even the kitchen cupboards, is original. Please don’t touch anything, though, as some of it is very fragile.' },
        { s: 'M2', t: 'Next to it is the bakery. Unfortunately, our oven doesn’t meet modern safety rules, so we can’t bake there any more. However, you can go in and taste bread made from a traditional recipe, which a local baker brings in every morning.' },
        { s: 'M2', t: 'At the blacksmith’s, our blacksmith, Tom, gives a demonstration every hour, showing how horseshoes and tools were made. It’s quite noisy, so be careful with small children.' },
        { s: 'M2', t: 'In the schoolhouse, which I mentioned earlier, children, and adults too if they like, can dress up in old-fashioned school clothes and sit at the original desks. It’s very popular for photos.' },
        { s: 'M2', t: 'The barn is home to our farm animals. We have sheep, goats and two very friendly horses. Feeding the animals is not allowed, I’m afraid, as they’re on a special diet.' },
        { s: 'M2', t: 'And finally, when you get hungry, the old railway station has been turned into a café, where you can have lunch. The gift shop, by the way, is at the main entrance, so you can buy souvenirs on your way out.' },
        { s: 'M2', t: 'Right. Enjoy your visit.' },
        { s: 'N', t: 'That is the end of Part 2.' }
      ],
      groups: [
        { type: 'mcq', from: 11, to: 14, instruction: 'Choose the correct letter, A, B or C.',
          items: [
            { n: 11, q: 'Who started the museum?', options: ['a group of local teachers', 'the city council', 'a group of farmers'], a: 'A' },
            { n: 12, q: 'What is true about most of the buildings?', options: ['They were built on this site.', 'They were moved from other places.', 'They are modern copies.'], a: 'B' },
            { n: 13, q: 'Where does the guide suggest starting the visit?', options: ['the windmill', 'the schoolhouse', 'the lake'], a: 'B' },
            { n: 14, q: 'Why is the train not running today?', options: ['because of the weather', 'because there are not enough staff', 'because an engine is being repaired'], a: 'C' }
          ] },
        { type: 'match', from: 15, to: 20,
          instruction: 'What can visitors do at each of the following places? Choose SIX answers from the box and write the correct letter, A–H, next to questions 15–20.',
          optionsTitle: 'Activities',
          options: [
            { k: 'A', t: 'taste traditional bread' }, { k: 'B', t: 'watch a demonstration' }, { k: 'C', t: 'see original furniture' },
            { k: 'D', t: 'buy souvenirs' }, { k: 'E', t: 'wear old-fashioned clothes' }, { k: 'F', t: 'see farm animals' },
            { k: 'G', t: 'have lunch' }, { k: 'H', t: 'feed the animals' }
          ],
          items: [
            { n: 15, q: 'the farmhouse', a: 'C' }, { n: 16, q: 'the bakery', a: 'A' }, { n: 17, q: 'the blacksmith’s', a: 'B' },
            { n: 18, q: 'the schoolhouse', a: 'E' }, { n: 19, q: 'the barn', a: 'F' }, { n: 20, q: 'the old railway station', a: 'G' }
          ] }
      ]
    },

    /* ---------------- PART 3 ---------------- */
    {
      title: 'Part 3', instruction: 'Listen and answer questions 21–30.',
      script: [
        { s: 'N', t: 'Part 3. You will hear two students, Maya and Tom, discussing a presentation for their environmental studies course. First, you have some time to look at questions 21 to 25.' },
        { pause: 20 },
        { s: 'F2', t: 'So, Tom, shall we go through what we’ve got so far for the presentation?' },
        { s: 'M1', t: 'Sure. I still think plastic waste on campus was a good choice of topic.' },
        { s: 'F2', t: 'Definitely. Our tutor did suggest looking at energy use, but after what we saw in the canteen last term, all those bins full of plastic, I really wanted to look at this.' },
        { s: 'M1', t: 'Me too. It felt more personal. Anyway, the survey. We sent it to two hundred students in the end, didn’t we?' },
        { s: 'F2', t: 'Yes, and we got a hundred and twenty replies, which is better than I expected.' },
        { s: 'M1', t: 'What surprised me most was where the waste actually comes from. I assumed it would mostly be plastic bottles.' },
        { s: 'F2', t: 'So did I. But it’s the takeaway coffee cups from the café that make up the largest part. Most people don’t realise those cups have a plastic lining.' },
        { s: 'M1', t: 'Exactly. Though I’m a bit worried about one part of the data. Question seven, the one about how often people recycle. I think some people misunderstood it.' },
        { s: 'F2', t: 'You mean because we didn’t say whether we meant at home or on campus?' },
        { s: 'M1', t: 'Yes. The wording wasn’t clear, so I don’t think we can rely on those answers. We should mention that as a limitation.' },
        { s: 'F2', t: 'Good idea. So, for our recommendation, are we still going with more recycling bins?' },
        { s: 'M1', t: 'I’m not sure that’s enough. The survey showed most students would bring their own cup if they got something for it. What about asking the café to give a discount for reusable cups?' },
        { s: 'F2', t: 'Yes, that’s more practical than banning plastic completely. Let’s make that our main recommendation.' },
        { s: 'N', t: 'Now look at questions 26 to 30.' },
        { pause: 15 },
        { s: 'M1', t: 'OK, let’s divide up the tasks. I don’t mind doing the slides. I enjoy designing them.' },
        { s: 'F2', t: 'Great, you’re much better at that than me. I’ll contact the café manager, then, to ask if she’d consider the discount idea. I know her a little from my part-time job.' },
        { s: 'M1', t: 'Perfect. What about the introduction?' },
        { s: 'F2', t: 'I think we should write that together, so it sounds like both of us.' },
        { s: 'M1', t: 'Agreed. And the charts from the survey?' },
        { s: 'F2', t: 'I’ve already started them in a spreadsheet, so I’ll finish those.' },
        { s: 'M1', t: 'OK. Then I’ll book a room, so we can practise the presentation next week.' },
        { s: 'F2', t: 'Brilliant. I think we’re in good shape.' },
        { s: 'N', t: 'That is the end of Part 3.' }
      ],
      groups: [
        { type: 'mcq', from: 21, to: 25, instruction: 'Choose the correct letter, A, B or C.',
          items: [
            { n: 21, q: 'Why did the students choose plastic waste as their topic?', options: ['Their tutor recommended it.', 'They had seen a lot of plastic in the canteen.', 'The data was easy to find.'], a: 'B' },
            { n: 22, q: 'How many students answered the survey?', options: ['120', '200', '320'], a: 'A' },
            { n: 23, q: 'What surprised the students most?', options: ['Students rarely recycle bottles.', 'Coffee cups are the largest source of waste.', 'The café uses no plastic.'], a: 'B' },
            { n: 24, q: 'What problem do they mention with the data?', options: ['Too few students replied.', 'One question was unclear.', 'Some answers were lost.'], a: 'B' },
            { n: 25, q: 'What is their main recommendation?', options: ['more recycling bins', 'a complete ban on plastic', 'a discount for reusable cups'], a: 'C' }
          ] },
        { type: 'match', from: 26, to: 30,
          instruction: 'Who will do each task? Choose the correct letter, A, B or C.',
          optionsTitle: 'People',
          options: [{ k: 'A', t: 'Maya' }, { k: 'B', t: 'Tom' }, { k: 'C', t: 'both Maya and Tom' }],
          items: [
            { n: 26, q: 'design the slides', a: 'B' }, { n: 27, q: 'contact the café manager', a: 'A' },
            { n: 28, q: 'write the introduction', a: 'C' }, { n: 29, q: 'finish the charts', a: 'A' }, { n: 30, q: 'book a room', a: 'B' }
          ] }
      ]
    },

    /* ---------------- PART 4 ---------------- */
    {
      title: 'Part 4', instruction: 'Listen and answer questions 31–40.',
      script: [
        { s: 'N', t: 'Part 4. You will hear a lecture about green roofs. First, you have some time to look at questions 31 to 40.' },
        { pause: 30 },
        { s: 'F1', t: 'Good afternoon. Today I’m going to talk about green roofs, which are becoming an increasingly common feature of modern cities.' },
        { s: 'F1', t: 'A green roof is simply a roof that is partly or completely covered with vegetation, growing in a layer of soil above a waterproof barrier.' },
        { s: 'F1', t: 'People have grown plants on roofs for centuries, but the modern green roof was developed in Germany in the 1960s and 70s, when engineers created new lightweight materials and waterproof systems.' },
        { s: 'F1', t: 'There are two main types. Extensive green roofs have a thin layer of soil, usually just a few centimetres deep, and are planted with hardy plants such as grasses and mosses. Their big advantage is that they need very little maintenance.' },
        { s: 'F1', t: 'Intensive green roofs, on the other hand, have much deeper soil and can support bushes and even small trees. They can be used as gardens, but because they’re so heavy, the building needs a stronger structure to support them.' },
        { s: 'F1', t: 'So why are cities interested? Firstly, green roofs help to reduce what is known as the urban heat island effect. Cities are often several degrees warmer than the surrounding countryside, because concrete and dark roofs absorb heat. Plants, by contrast, keep surfaces cooler.' },
        { s: 'F1', t: 'Secondly, green roofs absorb rainwater. Instead of running straight into drains, much of the water is held by the soil and plants, which reduces the risk of flooding during heavy storms.' },
        { s: 'F1', t: 'Thirdly, they provide a habitat for wildlife. Many species of insects have been recorded on green roofs, including bees, which are important for pollinating plants in urban gardens.' },
        { s: 'F1', t: 'And finally, a green roof improves a building’s insulation. It keeps the building warmer in winter and cooler in summer, so the owners can save money on energy bills.' },
        { s: 'F1', t: 'Of course, there are some disadvantages. The main one is the high initial cost. A green roof is considerably more expensive to install than a conventional one.' },
        { s: 'F1', t: 'There is also a risk of leaks if the waterproof layer is damaged, for example by plant roots, and repairs can be difficult, because the soil has to be removed first.' },
        { s: 'F1', t: 'Despite these problems, many cities now offer financial support to building owners who install green roofs.' },
        { s: 'N', t: 'That is the end of the listening test.' }
      ],
      groups: [
        { type: 'gap', from: 31, to: 40,
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          title: 'Green roofs',
          template: `<p><b>Definition</b></p><ul><li>a roof covered with [[31]] growing above a waterproof layer</li><li>modern design developed in [[32]] in the 1960s–70s</li></ul>
            <p><b>Types</b></p><ul><li>Extensive: thin soil; needs little [[33]]</li><li>Intensive: deep soil; the building needs a stronger [[34]]</li></ul>
            <p><b>Benefits</b></p><ul><li>reduces the urban heat [[35]] effect</li><li>absorbs [[36]], so there is less flooding</li><li>habitat for insects, e.g. [[37]]</li><li>better [[38]], so energy bills are lower</li></ul>
            <p><b>Disadvantages</b></p><ul><li>high initial [[39]]</li><li>possible [[40]] if the waterproof layer is damaged</li></ul>`,
          items: [
            { n: 31, a: ['vegetation', 'plants'] }, { n: 32, a: ['germany'] }, { n: 33, a: ['maintenance'] }, { n: 34, a: ['structure'] },
            { n: 35, a: ['island'] }, { n: 36, a: ['rainwater', 'rain', 'water'] }, { n: 37, a: ['bees'] }, { n: 38, a: ['insulation'] },
            { n: 39, a: ['cost', 'costs'] }, { n: 40, a: ['leaks', 'leaking', 'leak'] }
          ] }
      ]
    }
  ]
}];
