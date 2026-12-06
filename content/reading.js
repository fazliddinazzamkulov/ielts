/* Reading — course + full test (original texts) */
window.READING_COURSE = {
  skill: 'reading', title: 'Reading',
  intro: 'Три текста, 40 вопросов, 60 минут. Учимся быстро находить ответы и не попадаться в ловушки.',
  modules: [{
    id: 'r-main', label: 'Модуль 1', title: 'Стратегии и типы вопросов',
    desc: 'Формат, skimming и scanning, разбор каждого типа вопросов.',
    lessons: [
      {
        id: 'r-format', title: 'Формат Reading и стратегия', minutes: 10,
        steps: [
          { type: 'text', title: 'Как устроен Reading', body: `
            <ul>
              <li><b>60 минут</b>, 3 текста, <b>40 вопросов</b>. Дополнительного времени на перенос ответов нет.</li>
              <li>Тексты становятся сложнее: Passage 3 — самый трудный.</li>
              <li>Ответы на вопросы одного типа обычно идут <b>по порядку текста</b> (кроме заданий на заголовки и поиск информации).</li>
            </ul>
            <div class="box lime"><h4>Время</h4>~17 минут на Passage 1, ~20 на Passage 2, ~23 на Passage 3.</div>` },
          { type: 'text', title: 'Skimming и scanning', body: `
            <div class="box"><h4>Skimming — понять общую идею</h4>Читайте заголовок, первое предложение каждого абзаца и последнее предложение текста. 2–3 минуты.</div>
            <div class="box"><h4>Scanning — найти конкретное</h4>Ищите глазами <b>имена, цифры, даты, слова с большой буквы</b> из вопроса. Не читайте каждое слово.</div>
            <p>Порядок работы: прочитать вопросы одного блока → найти место в тексте → прочитать это место <b>внимательно</b>.</p>` },
          { type: 'text', title: 'Главный секрет: перефразирование', body: `
            <p>В вопросах почти никогда нет тех же слов, что в тексте. Ищите <span class="mark">синонимы</span>.</p>
            <div class="ex"><b>Вопрос:</b> Some cities <b>prohibited</b> the machine.<br><b>Текст:</b> … some cities <b>banned</b> the machines altogether.</div>
            <div class="ex"><b>Вопрос:</b> <b>wealthy</b> young men<br><b>Текст:</b> <b>rich</b> / <b>well-off</b> / <b>affluent</b></div>
            <p>Поэтому раздел «Словарь» с синонимами напрямую поднимает Reading.</p>` },
          { type: 'quiz', title: 'Проверьте себя', questions: [
            { q: 'Сколько вопросов в Reading?', options: ['30', '40', '50'], a: 1 },
            { q: 'Есть ли дополнительное время, чтобы перенести ответы?', options: ['Да, 10 минут', 'Нет'], a: 1, why: 'В Reading всё время — 60 минут, включая ответы.' },
            { q: 'Что ищут при scanning?', options: ['Общую идею текста', 'Имена, числа, даты, ключевые слова', 'Каждое слово по порядку'], a: 1 }
          ] }
        ]
      },
      {
        id: 'r-tfng', title: 'TRUE / FALSE / NOT GIVEN', minutes: 15,
        steps: [
          { type: 'text', title: 'Три ответа — три разных смысла', body: `
            <div class="box"><h4>TRUE</h4>Текст говорит <b>то же самое</b> (другими словами).</div>
            <div class="box"><h4>FALSE</h4>Текст говорит <b>противоположное</b>.</div>
            <div class="box lime"><h4>NOT GIVEN</h4>В тексте <b>нет информации</b>, чтобы сказать да или нет.</div>
            <p><b>YES / NO / NOT GIVEN</b> — то же самое, но про <b>мнение автора</b>, а не факты.</p>` },
          { type: 'text', title: 'Ловушки', body: `
            <ul>
              <li><b>Слова-ограничители:</b> all, only, always, never, most, some. «Some people» ≠ «all people» → FALSE.</li>
              <li><b>Сравнения:</b> «cheaper than before» — если текст не сравнивает с прошлым → NOT GIVEN.</li>
              <li><b>Не используйте свои знания.</b> Только текст.</li>
            </ul>
            <div class="ex"><b>Текст:</b> The machine became fashionable among wealthy young men.<br>
            «It was popular with all social classes.» → <b>FALSE</b><br>
            «It was cheap to buy.» → <b>NOT GIVEN</b></div>` },
          { type: 'quiz', title: 'Практика', intro: 'Текст: <i>Many cities have begun to encourage cycling again as a response to traffic congestion. Copenhagen and Amsterdam are often cited as models.</i>', questions: [
            { q: 'Some cities now support cycling to reduce traffic.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 0 },
            { q: 'Copenhagen has more cyclists than any other city in the world.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 2, why: 'Текст называет Копенгаген примером, но не сравнивает со всеми городами.' },
            { q: 'All cities have stopped encouraging cycling.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 1 },
            { q: 'Amsterdam is mentioned as an example for other cities.', options: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 0, why: '«cited as models» = приводят в пример.' }
          ] }
        ]
      },
      {
        id: 'r-headings', title: 'Matching headings и поиск информации', minutes: 12,
        steps: [
          { type: 'text', title: 'Matching headings', body: `
            <p>Нужно подобрать заголовок к каждому абзацу. Заголовок = <b>главная идея</b>, а не одна деталь.</p>
            <ol>
              <li>Сначала прочитайте все заголовки.</li>
              <li>Читайте абзац: первое, последнее предложение и общий смысл.</li>
              <li>Бойтесь заголовков, где есть <b>одно слово из абзаца</b> — часто это ловушка.</li>
              <li>Заголовков всегда больше, чем абзацев.</li>
            </ol>` },
          { type: 'text', title: 'Matching information', body: `
            <p>«Which paragraph contains…» — ищем конкретную деталь: пример, причину, сравнение, число. Ответы <b>не по порядку</b>, одна буква может повторяться.</p>
            <div class="box lime"><h4>Совет</h4>Делайте это задание последним в блоке: пока решаете другие вопросы, вы уже узнаете текст.</div>` },
          { type: 'quiz', title: 'Выберите заголовок', intro: 'Абзац: <i>During a typical night, the brain moves through several cycles, each lasting roughly 90 minutes. Each cycle contains lighter sleep, deep sleep and REM sleep.</i>', questions: [
            { q: 'Лучший заголовок:', options: ['The stages that make up a night’s sleep', 'Why we need 90 minutes of exercise', 'The meaning of dreams'], a: 0 }
          ] }
        ]
      },
      {
        id: 'r-gaps', title: 'Заполнение пропусков и Multiple choice', minutes: 12,
        steps: [
          { type: 'text', title: 'Пропуски: читайте инструкцию', body: `
            <div class="ex">Choose <b>ONE WORD ONLY</b> from the passage.<br>Choose <b>NO MORE THAN TWO WORDS AND/OR A NUMBER</b>.</div>
            <ul>
              <li>Превысили лимит слов — ответ неверный, даже если смысл правильный.</li>
              <li>Слово берите <b>из текста</b>, в той же форме. Проверьте орфографию.</li>
              <li>Подумайте, какая <b>часть речи</b> нужна: существительное, глагол, число.</li>
            </ul>` },
          { type: 'text', title: 'Multiple choice', body: `
            <ul>
              <li>Найдите место в тексте по вопросу, а не по вариантам.</li>
              <li>Неправильные варианты часто содержат <b>слова из текста</b>, но меняют смысл.</li>
              <li>Вычёркивайте варианты, которые точно неверны.</li>
            </ul>` },
          { type: 'quiz', title: 'Лимит слов', intro: 'Инструкция: <b>ONE WORD ONLY</b>. Текст: <i>… a chain that transferred power from the pedals to the rear wheel.</i>', questions: [
            { q: 'Power went from the pedals to the rear wheel through a ___ .', options: ['chain', 'a chain', 'metal chain'], a: 0, why: '«a chain» — уже два слова. Артикль тоже считается.' }
          ] },
          { type: 'practice', title: 'Попробуйте настоящий текст', link: '#/test/reading-1/practice/0', label: 'Reading · Passage 1 — история велосипеда', body: '<p>Откроется в экзаменационном интерфейсе, без жёсткого таймера.</p>' }
        ]
      }
    ]
  }]
};

window.READING_TESTS = [{
  id: 'reading-1', kind: 'reading', title: 'Reading Test 1', minutes: 60,
  parts: [
    /* ---------------- PASSAGE 1 ---------------- */
    {
      title: 'Part 1', instruction: 'Read the text and answer questions 1–13.',
      passage: {
        title: 'From running machine to rush-hour rival: a short history of the bicycle',
        paragraphs: [
          'The bicycle is so familiar today that it is easy to forget how recent an invention it is. Unlike the wheel, which has existed for thousands of years, a practical two-wheeled machine powered by its rider appeared only in the nineteenth century, and it took several decades of experiment before it reached the form we recognise today.',
          'The first important step came in 1817, when Karl von Drais, a German civil servant, presented his ‘running machine’ in the city of Mannheim. It consisted of a wooden frame, two wheels of equal size and a simple steering bar, but it had no pedals: riders sat on the frame and pushed themselves along the ground with their feet. Drais claimed that his machine allowed a person to travel considerably faster than on foot, and for a short time it became fashionable among wealthy young men in Germany, France and Britain. However, the wooden wheels made the ride uncomfortable on rough roads, and when riders moved onto pavements to find a smoother surface, several cities banned the machines altogether.',
          'Pedals arrived in the 1860s in France, where they were attached directly to the front wheel. The resulting machine, often called the velocipede, enjoyed a period of popularity, but because it had a heavy frame and iron tyres, it earned the English nickname ‘boneshaker’. Since the pedals turned the front wheel directly, the only way to travel further with each turn of the pedals was to make that wheel larger.',
          'This logic led to the high-wheeler of the 1870s, later known in Britain as the penny-farthing, after the large and small coins of the time. Its front wheel could be well over a metre in diameter. The machine was fast, and its large wheel softened some of the bumps in the road, but it was difficult to get on, and a sudden stop could throw the rider forwards over the handlebars. As a result, cycling during this period was largely a sport for athletic young men who were prepared to risk serious falls.',
          'The design that solved these problems became known as the ‘safety bicycle’. The most influential version was the Rover, produced in England by John Kemp Starley in 1885. It had two wheels of similar size, a chain that transferred power from the pedals to the rear wheel, and a frame that placed the rider much closer to the ground. Because the chain allowed the rear wheel to turn faster than the pedals, a giant front wheel was no longer necessary. A few years later, in 1888, the Scottish-born inventor John Boyd Dunlop developed a practical air-filled tyre, which made riding far more comfortable.',
          'With these two improvements, the bicycle became accessible to a much wider range of people. Prices fell as factories produced machines in large numbers, and by the 1890s cycling had become a craze in Europe and North America. The bicycle had a particularly significant effect on the lives of women, who gained a new degree of independence; it also encouraged changes in women’s clothing, as long, heavy skirts were impractical for riding.',
          'In the twentieth century, the bicycle’s popularity declined in many wealthy countries as cars became affordable. Yet it never disappeared, and in recent decades many cities have begun to encourage cycling again as a response to traffic congestion, air pollution and concerns about public health. Cities such as Copenhagen and Amsterdam, where a large proportion of daily journeys are made by bike, are often cited as models. Two centuries after Drais pushed his wooden machine through the streets of Mannheim, his invention is once again shaping the way people move around cities.'
        ]
      },
      groups: [
        { type: 'tfng', from: 1, to: 7,
          instruction: 'Do the following statements agree with the information given in the text? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
          items: [
            { n: 1, q: 'Riders of Drais’s machine moved it by pushing against the ground with their feet.', a: 'TRUE', loc: 'Абзац 2: pushed themselves along the ground with their feet' },
            { n: 2, q: 'Drais designed his machine because horses had become too expensive to keep.', a: 'NOT GIVEN', loc: 'Причина изобретения в тексте не названа' },
            { n: 3, q: 'The running machine was popular with people from all social classes.', a: 'FALSE', loc: 'Абзац 2: fashionable among wealthy young men' },
            { n: 4, q: 'Some cities did not allow the running machine to be used.', a: 'TRUE', loc: 'Абзац 2: several cities banned the machines' },
            { n: 5, q: 'The first pedals were fixed to the rear wheel.', a: 'FALSE', loc: 'Абзац 3: attached directly to the front wheel' },
            { n: 6, q: 'The penny-farthing was named after the person who designed it.', a: 'FALSE', loc: 'Абзац 4: after the large and small coins' },
            { n: 7, q: 'The Rover cost more to buy than the penny-farthing.', a: 'NOT GIVEN', loc: 'Цены моделей не сравниваются' }
          ] },
        { type: 'gap', from: 8, to: 13,
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          title: 'Early bicycles',
          template: `<p><b>The velocipede (1860s)</b></p>
            <ul><li>first produced in [[8]]</li><li>called the ‘boneshaker’ because of its heavy frame and [[9]] tyres</li></ul>
            <p><b>The penny-farthing (1870s)</b></p>
            <ul><li>its name came from two [[10]]</li><li>riders could be thrown over the [[11]] if it stopped suddenly</li></ul>
            <p><b>The safety bicycle (1885 onwards)</b></p>
            <ul><li>a [[12]] connected the pedals to the rear wheel</li><li>Dunlop’s air-filled [[13]] made the ride more comfortable</li></ul>`,
          items: [
            { n: 8, a: ['france'], loc: 'Абзац 3' }, { n: 9, a: ['iron'], loc: 'Абзац 3' }, { n: 10, a: ['coins'], loc: 'Абзац 4' },
            { n: 11, a: ['handlebars'], loc: 'Абзац 4' }, { n: 12, a: ['chain'], loc: 'Абзац 5' }, { n: 13, a: ['tyre', 'tire', 'tyres'], loc: 'Абзац 5' }
          ] }
      ]
    },

    /* ---------------- PASSAGE 2 ---------------- */
    {
      title: 'Part 2', instruction: 'Read the text and answer questions 14–26.',
      passage: {
        title: 'Why sleep matters for learning',
        labelled: true,
        paragraphs: [
          'For much of history, sleep was regarded as a passive state, a period in which the body and brain simply switched off to rest. Over the past few decades, however, scientists have built up a very different picture. Using recordings of brain activity, they have shown that the sleeping brain is highly active, and that some of this activity appears to play an essential role in learning and memory.',
          'Sleep is not a single, uniform state. During a typical night, the brain moves through several cycles, each lasting roughly 90 minutes. Each cycle contains periods of lighter sleep, deep or ‘slow-wave’ sleep, and rapid eye movement (REM) sleep, the stage most closely associated with vivid dreams. Slow-wave sleep tends to dominate the early part of the night, while REM periods become longer towards the morning. This means that someone who wakes up two hours early does not lose a random portion of their sleep, but a disproportionate share of their REM sleep.',
          'One of the most consistent findings in sleep research is that sleep helps to stabilise new memories, a process known as consolidation. In a typical experiment, volunteers learn a list of word pairs or a sequence of finger movements in the evening and are tested the next morning. Those who sleep normally between learning and testing usually remember more than those who are kept awake for the same length of time. Some studies have even found that performance on movement tasks improves after sleep without any additional practice.',
          'Researchers believe that during slow-wave sleep, the brain ‘replays’ patterns of activity from the day. Information that was first stored in the hippocampus, a region important for forming new memories, appears to be gradually transferred to the cortex, where it can be kept for longer and connected to existing knowledge. REM sleep, meanwhile, has been linked to emotional memory and to the ability to find creative solutions to problems, although this area of research is less settled.',
          'Sleep before learning seems to matter as much as sleep afterwards. When people are deprived of sleep, their ability to form new memories the following day is reduced, partly because the hippocampus does not function as effectively. For students, this suggests that staying up all night to revise is a poor strategy: the hours gained for study may be outweighed by the loss of the brain’s capacity to absorb new material.',
          'These findings have prompted debate about school schedules. During adolescence, the body’s internal clock typically shifts later, so many teenagers find it difficult to fall asleep early in the evening. When schools begin early in the morning, these students may regularly get less sleep than they need. In several places where start times have been moved later, researchers have reported improvements in attendance and in students’ alertness, although the size of the effect on exam results varies between studies.'
        ]
      },
      groups: [
        { type: 'match', from: 14, to: 19,
          instruction: 'The text has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
          optionsTitle: 'List of Headings',
          options: [
            { k: 'i', t: 'Why revising all night may be counterproductive' },
            { k: 'ii', t: 'A change in how scientists understand sleep' },
            { k: 'iii', t: 'The stages that make up a night’s sleep' },
            { k: 'iv', t: 'Evidence that sleep strengthens what we learn' },
            { k: 'v', t: 'Possible processes inside the sleeping brain' },
            { k: 'vi', t: 'The link between dreams and intelligence' },
            { k: 'vii', t: 'Adjusting education to teenagers’ sleep patterns' },
            { k: 'viii', t: 'The risks of using sleeping pills' }
          ],
          items: [
            { n: 14, q: 'Paragraph A', a: 'ii' }, { n: 15, q: 'Paragraph B', a: 'iii' }, { n: 16, q: 'Paragraph C', a: 'iv' },
            { n: 17, q: 'Paragraph D', a: 'v' }, { n: 18, q: 'Paragraph E', a: 'i' }, { n: 19, q: 'Paragraph F', a: 'vii' }
          ] },
        { type: 'mcq', from: 20, to: 23, instruction: 'Choose the correct letter, A, B, C or D.',
          items: [
            { n: 20, q: 'According to paragraph B, a person who wakes up two hours early mainly loses', options: ['deep sleep.', 'REM sleep.', 'light sleep.', 'all stages of sleep equally.'], a: 'B', loc: 'Абзац B: a disproportionate share of their REM sleep' },
            { n: 21, q: 'In the experiments described in paragraph C, volunteers who slept normally', options: ['practised more the next morning.', 'remembered more than those who stayed awake.', 'forgot the word pairs more quickly.', 'improved at movement tasks but not word pairs.'], a: 'B', loc: 'Абзац C' },
            { n: 22, q: 'The writer describes the hippocampus as', options: ['the place where memories are kept permanently.', 'a region important for forming new memories.', 'the part of the brain responsible for dreams.', 'inactive during slow-wave sleep.'], a: 'B', loc: 'Абзац D' },
            { n: 23, q: 'What does the writer say about research on REM sleep and creativity?', options: ['It has been proved beyond doubt.', 'It is less certain than other findings.', 'It has been abandoned.', 'It only applies to children.'], a: 'B', loc: 'Абзац D: this area of research is less settled' }
          ] },
        { type: 'gapselect', from: 24, to: 26,
          instruction: 'Complete the summary using the list of words, A–H, below.',
          title: 'Sleep, studying and schools',
          template: '<p>Being short of sleep makes it harder to form new [[24]] the following day. For this reason, studying through the night is likely to be a poor [[25]]. In some places, later school start times have led to better attendance and [[26]], although the effect on exam results is not consistent.</p>',
          options: [
            { k: 'A', t: 'memories' }, { k: 'B', t: 'dreams' }, { k: 'C', t: 'strategy' }, { k: 'D', t: 'alertness' },
            { k: 'E', t: 'schedules' }, { k: 'F', t: 'habit' }, { k: 'G', t: 'results' }, { k: 'H', t: 'teachers' }
          ],
          items: [{ n: 24, a: 'A', loc: 'Абзац E' }, { n: 25, a: 'C', loc: 'Абзац E' }, { n: 26, a: 'D', loc: 'Абзац F' }] }
      ]
    },

    /* ---------------- PASSAGE 3 ---------------- */
    {
      title: 'Part 3', instruction: 'Read the text and answer questions 27–40.',
      passage: {
        title: 'Will artificial intelligence make education fairer?',
        paragraphs: [
          'Few technologies have arrived in classrooms as quickly as generative artificial intelligence. Within a short period, millions of students began using AI chatbots to explain difficult ideas, check their writing and, in some cases, complete their homework for them. Supporters argue that these tools could finally offer every learner something that has always been reserved for the privileged: a patient personal tutor. Critics fear the opposite — that AI will widen existing gaps. In my view, both sides are partly right, and the outcome will depend less on the technology itself than on the decisions made by schools and governments.',
          'The case for optimism is easy to understand. Private tutoring is expensive, and in many countries families who can afford it give their children a significant advantage in national examinations. An AI tutor, by contrast, can be available at any hour for little or no cost. It does not become impatient when a student asks the same question three times, and it can adjust its explanations to the learner’s level. For a student in a remote village whose school lacks specialist teachers, this could be transformative.',
          'Yet access to a tool is not the same as benefiting from it. Research on earlier educational technologies, from television to laptops, suggests that the students who gain most are often those who already have strong reading skills, good study habits and adults at home who can guide them. There is little reason to believe that AI will be different. A motivated student may use a chatbot to explore a topic in depth; a struggling one may simply ask it to produce the answers. If this happens on a large scale, AI could reinforce rather than reduce inequality.',
          'There are also practical barriers. AI tools require reliable internet connections and suitable devices, which are still unevenly distributed, particularly in rural areas. Moreover, most AI systems perform best in widely spoken languages such as English, while their accuracy in smaller languages is often lower. Students who learn in these languages may therefore receive explanations of poorer quality — an irony, given that they are frequently the very students the technology is supposed to help.',
          'None of this means that schools should ban AI, as some initially attempted to do. Bans are difficult to enforce, and they risk leaving students unprepared for a world in which these tools are common. A more promising approach is to teach students explicitly how to use AI well: how to ask good questions, how to check answers against reliable sources and how to recognise when a response is wrong. Teachers, too, need training and time to design tasks that cannot simply be handed over to a machine, such as projects based on local investigation or work produced in class.',
          'Perhaps the most important point is that AI cannot replace the human relationships at the centre of education. Students who feel that a teacher believes in them are more likely to persist when work becomes difficult. An AI system can provide information and feedback, but it cannot, at least for now, offer this kind of encouragement in the same way. The real danger is not that machines will take over classrooms, but that governments will see AI as a cheap alternative to investing in teachers. If that happens, the students with the fewest resources will once again be the ones who lose out.'
        ]
      },
      groups: [
        { type: 'ynng', from: 27, to: 32,
          instruction: 'Do the following statements agree with the claims of the writer in the text? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
          items: [
            { n: 27, q: 'The effect of AI on fairness in education will depend mainly on human decisions.', a: 'YES', loc: 'Абзац 1: depend less on the technology itself than on the decisions…' },
            { n: 28, q: 'Private tutoring has become cheaper in recent years.', a: 'NOT GIVEN', loc: 'Изменение цен не обсуждается' },
            { n: 29, q: 'Students with strong reading skills tend to benefit most from new educational technologies.', a: 'YES', loc: 'Абзац 3' },
            { n: 30, q: 'AI systems are equally accurate in all languages.', a: 'NO', loc: 'Абзац 4: accuracy in smaller languages is often lower' },
            { n: 31, q: 'Schools that banned AI saw their exam results improve.', a: 'NOT GIVEN', loc: 'О результатах после запретов ничего нет' },
            { n: 32, q: 'AI can currently encourage students in the same way that teachers can.', a: 'NO', loc: 'Абзац 6: it cannot, at least for now, offer this kind of encouragement' }
          ] },
        { type: 'mcq', from: 33, to: 36, instruction: 'Choose the correct letter, A, B, C or D.',
          items: [
            { n: 33, q: 'Why does the writer mention a student in a remote village in paragraph 2?', options: ['to show how expensive private tutors are', 'to illustrate how AI could help learners without specialist teachers', 'to argue that rural schools should close', 'to explain why AI becomes impatient'], a: 'B', loc: 'Абзац 2' },
            { n: 34, q: 'What does the writer say about earlier technologies such as television and laptops?', options: ['They failed in every country.', 'They benefited all students equally.', 'They often helped students who were already advantaged.', 'They were more effective than AI.'], a: 'C', loc: 'Абзац 3' },
            { n: 35, q: 'The writer calls the situation in paragraph 4 ‘an irony’ because', options: ['English is difficult to learn.', 'the students AI is meant to help may receive worse explanations.', 'rural areas have better internet connections.', 'AI tools are too expensive for schools.'], a: 'B', loc: 'Абзац 4' },
            { n: 36, q: 'What is the writer’s opinion of banning AI in schools?', options: ['It is the best solution.', 'It is not a wise approach.', 'It should apply only to homework.', 'It has already succeeded.'], a: 'B', loc: 'Абзац 5' }
          ] },
        { type: 'match', from: 37, to: 40,
          instruction: 'Complete each sentence with the correct ending, A–G, below.',
          optionsTitle: 'Endings',
          options: [
            { k: 'A', t: 'treat AI as a cheap substitute for teachers.' },
            { k: 'B', t: 'have training and time to design suitable tasks.' },
            { k: 'C', t: 'ban all digital devices from classrooms.' },
            { k: 'D', t: 'use AI to explore a topic in depth.' },
            { k: 'E', t: 'receive better explanations in smaller languages.' },
            { k: 'F', t: 'be more likely to persist when work becomes difficult.' },
            { k: 'G', t: 'replace examinations with projects.' }
          ],
          items: [
            { n: 37, q: 'A motivated student may', a: 'D', loc: 'Абзац 3' },
            { n: 38, q: 'Teachers need to', a: 'B', loc: 'Абзац 5' },
            { n: 39, q: 'Students who feel that a teacher believes in them will', a: 'F', loc: 'Абзац 6' },
            { n: 40, q: 'The writer fears that governments might', a: 'A', loc: 'Абзац 6' }
          ] }
      ]
    }
  ]
}];
