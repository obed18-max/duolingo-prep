/* Mes fautes — les 8 familles relevées dans les copies d'Obed (6 semaines de corrections).
   Exercice « trouve la faute » : bad = le mot fautif (null = phrase correcte), fix = la bonne forme. */
window.FAULTS = [
  {
    id: 'adj-s', cat: 'adj-s', icon: '🅰️', title: 'Adjectives never take -s', seen: '4 times in your writing',
    rule: 'In English, adjectives <b>never change</b>: no gender, no plural. We say <i>different subjects</i>, <i>male students</i>, <i>long buildings</i>. Careful with <i>its own</i>: <b>own</b> never takes -s (<i>its own factories</i>).',
    ex: [['differents subjects', 'different subjects'], ['males students', 'male students'], ['longs buildings', 'long buildings'], ['its owns factories', 'its own factories']],
    items: [
      { s: 'We studied differents subjects in the first year.', bad: 'differents', fix: 'different' },
      { s: 'The class had more males students than female students.', bad: 'males', fix: 'male' },
      { s: 'The city is famous for its longs buildings near the river.', bad: 'longs', fix: 'long' },
      { s: 'The company runs its owns factories in three countries.', bad: 'owns', fix: 'own' },
      { s: 'Importants decisions are made by the board.', bad: 'Importants', fix: 'Important' },
      { s: 'They visited several historicals sites during the trip.', bad: 'historicals', fix: 'historical' },
      { s: 'The engineers proposed two news solutions.', bad: 'news', fix: 'new' },
      { s: 'My parents are very differents from each other.', bad: 'differents', fix: 'different' },
      { s: 'Electric cars are becoming more popular in many countries.', bad: null },
      { s: 'Young people often have different priorities from older people.', bad: null },
      { s: 'The government offers frees courses for unemployed adults.', bad: 'frees', fix: 'free' },
      { s: 'These machines are expensives to repair.', bad: 'expensives', fix: 'expensive' }
    ]
  },
  {
    id: 'pluriel', cat: 'pluriel', icon: '➕', title: 'Plural goes on the noun', seen: 'several times',
    rule: 'After a number (<i>two, three</i>) or a plural word (<i>many, several, places like</i>), the <b>noun</b> takes -s: <i>two software engineers</i>, <i>two motorbikes</i>, <i>send messages</i>, <i>places like museums</i>. Your rule: the adjective never changes, so the noun carries the plural.',
    ex: [['two software engineer', 'two software engineers'], ['two motobike', 'two motorbikes'], ['send message', 'send messages'], ['visiting place like museum', 'visiting places like museums']],
    items: [
      { s: 'There are two software engineer in my team.', bad: 'engineer', fix: 'engineers' },
      { s: 'My brother bought two motorbike last year.', bad: 'motorbike', fix: 'motorbikes' },
      { s: 'Many student work part-time to pay their rent.', bad: 'student', fix: 'students' },
      { s: 'I enjoy visiting places like museum and art galleries.', bad: 'museum', fix: 'museums' },
      { s: 'Several study show that sleep improves memory.', bad: 'study', fix: 'studies' },
      { s: 'People use their phones to send message to their friends.', bad: 'message', fix: 'messages' },
      { s: 'The factory employs three hundred worker.', bad: 'worker', fix: 'workers' },
      { s: 'One of my friend lives in Canada.', bad: 'friend', fix: 'friends' },
      { s: 'Both of my sisters live in Cyprus.', bad: null },
      { s: 'The two companies signed an agreement in March.', bad: null },
      { s: 'There are many reason why I want to study abroad.', bad: 'reason', fix: 'reasons' },
      { s: 'I have visited five country in Africa.', bad: 'country', fix: 'countries' }
    ]
  },
  {
    id: 'majuscule', cat: 'majuscule', icon: '🔠', title: 'Capitals: months, cities, countries, nationalities, languages', seen: '3 times',
    rule: 'In English, these take a <b>capital letter</b>: months (<i>July, September</i>), days (<i>Monday</i>), cities and countries (<i>Windsor, Canada, Cyprus</i>), nationalities and languages (<i>French, English, Congolese</i>). And always <b>I</b>.',
    ex: [['in july', 'in July'], ['in windsor', 'in Windsor'], ['I speak french', 'I speak French'], ['from cyprus to canada', 'from Cyprus to Canada']],
    items: [
      { s: 'I will move to windsor next year.', bad: 'windsor', fix: 'Windsor' },
      { s: 'The semester starts in september.', bad: 'september', fix: 'September' },
      { s: 'My first language is french.', bad: 'french', fix: 'French' },
      { s: 'I studied engineering in cyprus.', bad: 'cyprus', fix: 'Cyprus' },
      { s: 'Many students dream of studying in canada.', bad: 'canada', fix: 'Canada' },
      { s: 'The project ended in july.', bad: 'july', fix: 'July' },
      { s: 'We have a meeting every monday morning.', bad: 'monday', fix: 'Monday' },
      { s: 'My friend and i went to the museum.', bad: 'i', fix: 'I' },
      { s: 'He learned english at school.', bad: 'english', fix: 'English' },
      { s: 'I arrived in Nicosia in October.', bad: null },
      { s: 'Many congolese engineers work in mining.', bad: 'congolese', fix: 'Congolese' },
      { s: 'She speaks Spanish and Portuguese.', bad: null }
    ]
  },
  {
    id: 'chance-change', cat: 'confusion', icon: '🔀', title: 'chance ≠ change', seen: '2 times',
    rule: '<b>chance</b> = opportunity, possibility (<i>a chance to study abroad</i>). <b>change</b> = a difference / to make different (<i>climate change</i>, <i>change my plans</i>). Check: if you can say "opportunity", it is <i>chance</i>; if you can say "difference", it is <i>change</i>.',
    ex: [['a big chance in my life', 'a big change in my life'], ['the change to study', 'the chance to study']],
    items: [
      { s: 'Moving to Canada will be a big chance in my life.', bad: 'chance', fix: 'change' },
      { s: 'I hope to have the change to study abroad.', bad: 'change', fix: 'chance' },
      { s: 'Climate chance affects every country.', bad: 'chance', fix: 'change' },
      { s: 'This internship is a great chance to gain experience.', bad: null },
      { s: 'The company decided to chance its strategy.', bad: 'chance', fix: 'change' },
      { s: 'Nobody gave him a second change.', bad: 'change', fix: 'chance' },
      { s: 'The new manager made many changes in the factory.', bad: null },
      { s: 'There is a good chance that it will rain tomorrow.', bad: null }
    ]
  },
  {
    id: 'raise-rise', cat: 'confusion', icon: '📈', title: 'raise ≠ rise', seen: '2 times',
    rule: '<b>raise</b> + object = make something higher (<i>raise prices, raise awareness, raise your hand</i>). <b>rise</b> with no object = go up by itself (<i>prices rise, the sun rises</i>). Forms: raise/raised/raised; rise/rose/risen.',
    ex: [['prices raised', 'prices rose'], ['rise awareness', 'raise awareness']],
    items: [
      { s: 'The campaign aims to rise awareness about recycling.', bad: 'rise', fix: 'raise' },
      { s: 'House prices raised by ten percent last year.', bad: 'raised', fix: 'rose' },
      { s: 'The government decided to rise taxes on fuel.', bad: 'rise', fix: 'raise' },
      { s: 'Temperatures continue to rise every summer.', bad: null },
      { s: 'The university raised its fees for international students.', bad: null },
      { s: 'The number of electric cars has raised quickly.', bad: 'raised', fix: 'risen' },
      { s: 'If you have a question, rise your hand.', bad: 'rise', fix: 'raise' },
      { s: 'The sun rises earlier in summer.', bad: null }
    ]
  },
  {
    id: 'that-is-why', cat: 'grammaire', icon: '📐', title: 'That is why (never "that why")', seen: '1 time',
    rule: 'To say "that is the reason", write <b>That is why</b> (or <i>That\'s why</i>, <i>This is why</i>). "That why" has no verb: it is an incomplete sentence. Academic alternatives: <b>For this reason,</b> / <b>As a result,</b>',
    ex: [['That why I chose engineering.', 'That is why I chose engineering.']],
    items: [
      { s: 'I love solving problems. That why I chose engineering.', bad: 'why', fix: 'is why' },
      { s: 'The city is very polluted, that why many people use bicycles.', bad: 'why', fix: 'is why' },
      { s: 'My brother lives in Canada. That is why I want to study there.', bad: null },
      { s: 'Prices are high. This why many students share flats.', bad: 'why', fix: 'is why' },
      { s: 'The roads were flooded. As a result, the schools closed.', bad: null }
    ]
  },
  {
    id: 'calques', cat: 'calque', icon: '🇫🇷', title: 'French-style words', seen: '11 words found',
    rule: 'These words look like French but do not exist in English, or do not have this meaning. Learn the correct form by heart.',
    ex: [['responsability', 'responsibility'], ['certitude', 'certainty'], ['planification', 'planning'], ['acceptation', 'acceptance'], ['relaxe', 'relaxed'], ['transfert', 'transfer'], ['visite (nom)', 'visit'], ['to vehicle the message', 'to convey the message'], ['in the past time', 'in the past'], ['Directly at the same time', 'At the same time'], ['as usually', 'as usual']],
    items: [
      { s: 'Managing a team is a big responsability.', bad: 'responsability', fix: 'responsibility' },
      { s: 'I can say with certitude that this method works.', bad: 'certitude', fix: 'certainty' },
      { s: 'Good planification is the key to a successful project.', bad: 'planification', fix: 'planning' },
      { s: 'The acceptation of new ideas takes time.', bad: 'acceptation', fix: 'acceptance' },
      { s: 'After the exam, I felt very relaxe.', bad: 'relaxe', fix: 'relaxed' },
      { s: 'The transfert of technology helps developing countries.', bad: 'transfert', fix: 'transfer' },
      { s: 'Our visite to the factory was very interesting.', bad: 'visite', fix: 'visit' },
      { s: 'Art is a powerful way to vehicle a message.', bad: 'vehicle', fix: 'convey' },
      { s: 'In the past time, people travelled on foot.', bad: 'time', fix: '(delete)', ok: 'In the past, people travelled on foot.' },
      { s: 'As usually, the bus was late.', bad: 'usually', fix: 'usual' },
      { s: 'In the past, cars were much less safe.', bad: null },
      { s: 'At the same time, the company reduced its costs.', bad: null }
    ]
  },
  {
    id: 'remplissage', cat: 'remplissage', icon: '🫧', title: 'No announcement sentence', seen: '15 words lost out of 92',
    rule: 'In timed writing, time is short: <b>start directly with your answer</b>. "In the following part we will see…" adds no idea and costs you 15 words. First sentence = your position or direct answer. Example: <i>In my view, studying abroad is the best investment a young engineer can make.</i>',
    choice: true,
    items: [
      { q: 'Question: "Do you prefer working alone or in a team?" Which is the best first sentence?', opts: ['In the following part, we will see the advantages and disadvantages of both.', 'I prefer working in a team, because complex projects need different skills.', 'This is a very interesting question that many people ask.'], a: 1, why: 'It answers directly and already gives the reason.' },
      { q: 'Question: "Describe a place you enjoyed visiting." Best first sentence?', opts: ['In this essay I am going to talk about a place.', 'There are many places in the world that people like.', 'One place I really enjoyed visiting is the car museum at Near East University in Cyprus.'], a: 2, why: 'Concrete and personal from the first word: that is your strength, use it straight away.' },
      { q: 'Question: "Should university education be free?" Best first sentence?', opts: ['In my view, university education should be free, because talent should matter more than money.', 'Nowadays, education is a very important topic in our society.', 'Firstly, I will explain my opinion and secondly I will give examples.'], a: 0, why: 'A clear position + a reason in one sentence. "Nowadays… very important topic" is an empty sentence.' },
      { q: 'Question: "What technology has changed your life the most?" Best first sentence?', opts: ['Technology is everywhere in our modern world.', 'The smartphone has changed my life more than any other technology.', 'There are a lot of technologies and I will talk about one of them.'], a: 1, why: 'It names the technology immediately: the reader knows what you are talking about.' }
    ]
  }
];

/* Amorces de phrases à mémoriser (pour écrire plus vite) */
window.STARTERS = [
  ['Giving your opinion', ['In my view,', 'I strongly believe that', 'From my experience,']],
  ['Adding an idea', ['In addition,', 'What is more,', 'Another reason is that']],
  ['Giving an example', ['For example, when I', 'A good example of this is', 'This was the case when']],
  ['Explaining a cause', ['This is mainly because', 'The main reason is that', 'This is due to']],
  ['Giving a consequence', ['As a result,', 'That is why', 'For this reason,']],
  ['Contrasting', ['However,', 'On the other hand,', 'Although']],
  ['Concluding', ['Overall,', 'All in all,', 'For these reasons,']]
];
