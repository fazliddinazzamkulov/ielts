/* Writing practice tasks — original prompts, invented data for practice */
window.TASK1_INSTRUCTION = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.';
window.TASK2_INSTRUCTION = 'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.';

window.WRITING_TASKS = [
  /* ---------------- TASK 1 ---------------- */
  {
    id: 't1-line-internet', type: 't1', kind: 'line', title: 'Интернет дома', kindRu: 'Line graph',
    prompt: 'The graph below shows the percentage of households with internet access in Canada, Mexico and Kazakhstan between 2005 and 2020.',
    data: {
      x: [2005, 2008, 2011, 2014, 2017, 2020], unit: '%', yLabel: 'Households (%)', yMax: 100, yStep: 20,
      series: [
        { name: 'Canada', values: [64, 73, 80, 85, 90, 93] },
        { name: 'Mexico', values: [9, 14, 23, 34, 51, 60] },
        { name: 'Kazakhstan', values: [3, 11, 30, 55, 76, 88] }
      ]
    }
  },
  {
    id: 't1-bar-leisure', type: 't1', kind: 'bar', title: 'Свободное время молодёжи', kindRu: 'Bar chart',
    prompt: 'The chart below shows the average number of hours per week that young people aged 16–24 in one country spent on four leisure activities in 2010 and 2020.',
    data: {
      categories: ['Social media', 'Television', 'Sport', 'Reading'], unit: 'hours', yLabel: 'Hours per week', yMax: 20, yStep: 5,
      series: [
        { name: '2010', values: [6, 14, 5, 4] },
        { name: '2020', values: [17, 7, 4, 2.5] }
      ]
    }
  },
  {
    id: 't1-pie-budget', type: 't1', kind: 'pie', title: 'Бюджет университета', kindRu: 'Pie charts',
    prompt: 'The pie charts below show how a university’s annual budget was spent in 2000 and 2020.',
    data: {
      categories: ['Staff salaries', 'Buildings', 'Research', 'Technology', 'Student services'],
      pies: [
        { label: '2000', values: [52, 20, 12, 6, 10] },
        { label: '2020', values: [45, 10, 18, 17, 10] }
      ]
    }
  },
  {
    id: 't1-table-transport', type: 't1', kind: 'table', title: 'Общественный транспорт', kindRu: 'Table',
    prompt: 'The table below gives information about public transport use and average ticket prices in four cities in 2022.',
    data: {
      columns: ['City', 'Metro (thousand passengers per day)', 'Bus (thousand passengers per day)', 'Average ticket price (US$)'],
      rows: [
        ['Almaty', '45', '950', '0.40'],
        ['Istanbul', '2,100', '3,800', '0.55'],
        ['Seoul', '7,200', '4,600', '1.10'],
        ['Berlin', '1,500', '1,200', '3.20']
      ]
    }
  },
  {
    id: 't1-process-glass', type: 't1', kind: 'process', title: 'Переработка стекла', kindRu: 'Process diagram',
    prompt: 'The diagram below shows how glass bottles are recycled.',
    data: {
      steps: ['Collection from homes', 'Transport to recycling plant', 'Sorting by colour', 'Washing',
        'Crushing into small pieces', 'Melting at 1,500°C', 'Moulding into new bottles', 'Filling and delivery to shops']
    }
  },
  {
    id: 't1-map-village', type: 't1', kind: 'map', title: 'Деревня Greenfield', kindRu: 'Maps',
    prompt: 'The maps below show the village of Greenfield in 2000 and in 2025.',
    data: {
      maps: [
        { label: '2000', features: [
          { k: 'river', x: 248, y: 0, w: 16, h: 220, t: 'River' },
          { k: 'houses', x: 20, y: 18, w: 100, h: 66, t: 'Houses' },
          { k: 'forest', x: 135, y: 18, w: 100, h: 66, t: 'Forest' },
          { k: 'road', x: 0, y: 96, w: 248, h: 14, t: 'Main road' },
          { k: 'school', x: 20, y: 124, w: 60, h: 46, t: 'School' },
          { k: 'farm', x: 92, y: 124, w: 143, h: 80, t: 'Farmland' }
        ] },
        { label: '2025', features: [
          { k: 'river', x: 248, y: 0, w: 16, h: 220, t: 'River' },
          { k: 'houses', x: 20, y: 18, w: 100, h: 66, t: 'Houses' },
          { k: 'houses', x: 135, y: 18, w: 100, h: 66, t: 'New houses' },
          { k: 'road', x: 0, y: 96, w: 300, h: 14, t: 'Main road' },
          { k: 'bridge', x: 243, y: 92, w: 26, h: 22, t: '' },
          { k: 'school', x: 20, y: 124, w: 100, h: 80, t: 'School (larger)' },
          { k: 'shop', x: 132, y: 124, w: 103, h: 34, t: 'Supermarket' },
          { k: 'sport', x: 132, y: 166, w: 103, h: 38, t: 'Sports centre' }
        ] }
      ],
      notes: 'In 2025 a bridge carries the main road across the river.'
    }
  },
  {
    id: 't1-line-energy', type: 't1', kind: 'line', title: 'Производство электроэнергии', kindRu: 'Line graph + прогноз',
    prompt: 'The graph below shows electricity production from four sources in one country between 1990 and 2020, with projections to 2030.',
    data: {
      x: [1990, 2000, 2010, 2020, 2030], unit: 'TWh', yLabel: 'Terawatt hours (TWh)', yMax: 70, yStep: 10, projectedFrom: 2020,
      series: [
        { name: 'Coal', values: [60, 55, 45, 30, 15] },
        { name: 'Gas', values: [20, 28, 33, 35, 30] },
        { name: 'Wind', values: [0, 2, 8, 18, 28] },
        { name: 'Solar', values: [0, 0, 3, 12, 27] }
      ]
    }
  },

  /* ---------------- TASK 2 ---------------- */
  { id: 't2-ai-schools', type: 't2', qtype: 'opinion', title: 'ИИ в школах',
    prompt: 'Some people think that schools should teach students how to use artificial intelligence tools. To what extent do you agree or disagree?' },
  { id: 't2-phones-class', type: 't2', qtype: 'opinion', title: 'Телефоны на уроках',
    prompt: 'Some people believe that students should be allowed to use their mobile phones in class for learning purposes. To what extent do you agree or disagree?' },
  { id: 't2-four-day-week', type: 't2', qtype: 'opinion', title: 'Четырёхдневная неделя',
    prompt: 'In many countries, people are working longer hours than in the past. Some think that governments should limit the working week to four days. To what extent do you agree or disagree?' },
  { id: 't2-live-parents', type: 't2', qtype: 'discussion', title: 'Жить с родителями',
    prompt: 'Some people think that young adults should live with their parents until they get married, while others believe they should become independent as early as possible. Discuss both views and give your own opinion.' },
  { id: 't2-free-university', type: 't2', qtype: 'discussion', title: 'Бесплатный университет',
    prompt: 'Some people believe that university education should be free for everyone, while others think that students should pay for their own studies. Discuss both views and give your own opinion.' },
  { id: 't2-rural-investment', type: 't2', qtype: 'discussion', title: 'Деньги сёлам или городам',
    prompt: 'Some argue that governments should invest more money in rural areas than in cities. Others believe that cities need this investment more. Discuss both views and give your own opinion.' },
  { id: 't2-online-shopping', type: 't2', qtype: 'advdis', title: 'Покупки онлайн',
    prompt: 'More and more people are doing their shopping online rather than in shops. Do the advantages of this development outweigh the disadvantages?' },
  { id: 't2-self-employed', type: 't2', qtype: 'advdis', title: 'Работать на себя',
    prompt: 'Many young people now choose to work for themselves rather than for a company. What are the advantages and disadvantages of this choice?' },
  { id: 't2-online-courses', type: 't2', qtype: 'advdis', title: 'Онлайн-курсы для взрослых',
    prompt: 'Online courses are replacing traditional classroom learning for many adults. Do the advantages of this outweigh the disadvantages?' },
  { id: 't2-traffic-pollution', type: 't2', qtype: 'problem', title: 'Загрязнение от транспорта',
    prompt: 'Many people in large cities suffer from air pollution caused by traffic. What are the causes of this problem, and what measures can be taken to solve it?' },
  { id: 't2-social-media-study', type: 't2', qtype: 'problem', title: 'Соцсети мешают учёбе',
    prompt: 'Many students find it difficult to concentrate on their studies because of social media. What problems does this cause, and what can be done to solve them?' },
  { id: 't2-village-migration', type: 't2', qtype: 'problem', title: 'Молодёжь уезжает из сёл',
    prompt: 'In many countries, young people are moving from villages to big cities. What problems does this cause for villages, and how can these problems be solved?' },
  { id: 't2-online-news', type: 't2', qtype: 'twopart', title: 'Новости в интернете',
    prompt: 'Nowadays, many people prefer to read the news on the internet rather than in newspapers. Why is this the case? Is this a positive or negative development?' },
  { id: 't2-cooking', type: 't2', qtype: 'twopart', title: 'Люди перестают готовить',
    prompt: 'Fewer people today are learning to cook at home. Why is this happening? What can be done to change this situation?' }
];

window.QTYPES = {
  opinion: 'Opinion',
  discussion: 'Discussion',
  advdis: 'Advantages / Disadvantages',
  problem: 'Problem / Solution',
  twopart: 'Two-part question'
};
