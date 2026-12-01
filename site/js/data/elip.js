/* ELIP 3 Prep — contenus. Les textes et cours sont écrits pour l'app.
   Chaque texte de lecture a un cours magistral « jumeau » (même sujet, autre point de vue) pour l'essai intégré (style TOEFL/CAEL). */
window.ELIP = {
  start: '2027-02-22', end: '2027-04-16', pass: 75, goal: 85,
  outcomes: [
    ['Lecture', 'Comprendre et analyser des textes variés sur des sujets académiques.'],
    ['Écriture', 'Évaluer des questions importantes et écrire de façon persuasive sur des sujets académiques et professionnels.'],
    ['Écoute', 'Comprendre de longs exposés oraux et évaluer les arguments de façon critique pour les utiliser dans une argumentation.'],
    ['Oral', 'Discuter de sujets académiques en évaluant les idées des autres et en s\'appuyant dessus, avec un sens précis.'],
    ['Compétences académiques', 'Langue fluide et précise, conscience des points de vue différents, usage stratégique des compétences académiques (dont APA).']
  ]
};

/* ---------- LECTURE : textes académiques + questions (TOEFL / IELTS / CAEL) ---------- */
window.EREAD = [
  { id: 'R1', t: 'Should Cities Ban Cars from Their Centres?', topic: 'urban',
    p: [
      'Over the past two decades, a growing number of European cities have restricted or completely banned private cars in their historic centres. Oslo, for example, removed most parking spaces from its downtown area, while Ghent divided its centre into zones that cars cannot cross. Supporters argue that these policies bring three main benefits.',
      'The first benefit is cleaner air. Road traffic is one of the largest sources of nitrogen dioxide in cities, and several studies have recorded significant drops in pollution after car-free zones were introduced. Cleaner air is associated with fewer cases of asthma and heart disease, which reduces pressure on public health systems.',
      'The second benefit is economic. Although shop owners often fear that they will lose customers who arrive by car, research in several cities suggests the opposite. Pedestrians and cyclists tend to visit local shops more frequently, and they spend more money over a month than drivers, even if each visit is smaller.',
      'Finally, car-free centres can improve the quality of urban life. Streets that were once dominated by traffic become spaces for cafés, markets and public events. Residents report feeling safer, and children can move around more independently.',
      'For these reasons, many urban planners now regard car-free centres not as an experiment, but as a model that other cities should follow.'],
    q: [
      { k: 'main', q: 'What is the main purpose of the passage?', o: ['To present the arguments in favour of car-free city centres', 'To explain how Oslo designed its parking system', 'To compare pollution levels in European cities', 'To criticise shop owners who oppose new policies'], a: 0, w: 'Le texte présente 3 avantages et conclut que c\'est un modèle : c\'est un texte favorable.' },
      { k: 'detail', q: 'According to paragraph 2, why does cleaner air matter?', o: ['It reduces illness and pressure on health systems', 'It attracts more tourists', 'It lowers the price of housing', 'It makes public transport faster'], a: 0, w: 'Phrase : « fewer cases of asthma and heart disease… reduces pressure on public health systems ».' },
      { k: 'tfng', q: 'Pedestrians spend more money per visit than drivers.', o: ['True', 'False', 'Not Given'], a: 1, w: 'Faux : chaque visite est plus PETITE (« even if each visit is smaller »), c\'est sur un mois qu\'ils dépensent plus.' },
      { k: 'tfng', q: 'Ghent introduced its zones before Oslo removed its parking spaces.', o: ['True', 'False', 'Not Given'], a: 2, w: 'Le texte ne donne pas l\'ordre chronologique : Not Given.' },
      { k: 'vocab', q: 'In paragraph 4, the word "dominated" is closest in meaning to:', o: ['controlled', 'decorated', 'avoided', 'repaired'], a: 0, w: 'dominated by traffic = contrôlé, occupé par la circulation.' },
      { k: 'infer', q: 'What can be inferred about shop owners?', o: ['Their fears about losing customers may not be justified', 'They all support car-free zones', 'They prefer customers who drive', 'They organise most public events'], a: 0, w: '« research suggests the opposite » de leur crainte : elle n\'est probablement pas justifiée.' },
      { k: 'purpose', q: 'Why does the author mention children in paragraph 4?', o: ['To illustrate how life becomes safer and more independent', 'To show that schools are moving to city centres', 'To argue that children cause traffic', 'To introduce a new topic about education'], a: 0, w: 'Exemple concret de l\'amélioration de la qualité de vie.' },
      { k: 'summary', q: 'Complete: Supporters claim car-free centres improve air quality, help local ______ and make streets more pleasant.', o: ['businesses', 'drivers', 'factories', 'hospitals'], a: 0, w: 'Paragraphe 3 : les commerces locaux (local shops).' }] },
  { id: 'R2', t: 'The Case for a Four-Day Working Week', topic: 'work',
    p: [
      'In several countries, companies have recently tested a four-day working week in which employees work thirty-two hours for the same salary. The results of these trials have attracted considerable attention.',
      'In a large trial in the United Kingdom, most participating companies reported that productivity remained stable or even increased. Employees said they felt less stressed and took fewer sick days. Because staff were happier, fewer of them resigned, which saved companies the high cost of recruiting and training new workers.',
      'The policy may also benefit the environment. With one fewer day of commuting, employees use their cars less, and offices consume less energy. Some economists also believe that a shorter week could distribute work more fairly, creating opportunities for people who are currently unemployed.',
      'Critics, however, point out that the trials mainly involved office-based companies that chose to take part, which may have made success more likely. Whether the model would work in hospitals, factories or schools remains an open question.',
      'Despite these doubts, the evidence so far suggests that working fewer hours does not necessarily mean producing less.'],
    q: [
      { k: 'main', q: 'Which statement best expresses the main idea?', o: ['Early evidence suggests a four-day week can work, although questions remain', 'A four-day week reduces salaries', 'Hospitals have already adopted a four-day week', 'Recruiting new workers is expensive'], a: 0, w: 'Résultats positifs + limites (paragraphe 4) + conclusion prudente.' },
      { k: 'detail', q: 'According to the passage, why did companies save money?', o: ['Fewer employees resigned', 'Salaries were reduced', 'Offices were closed permanently', 'Taxes were lower'], a: 0, w: '« fewer of them resigned, which saved companies the high cost of recruiting ».' },
      { k: 'tfng', q: 'In the UK trial, all companies reported higher productivity.', o: ['True', 'False', 'Not Given'], a: 1, w: '« most… stable or even increased » : pas toutes, et pas toujours plus haute.' },
      { k: 'tfng', q: 'Employees in the trial took fewer sick days.', o: ['True', 'False', 'Not Given'], a: 0, w: 'Écrit tel quel au paragraphe 2.' },
      { k: 'infer', q: 'Why might the critics\' point weaken the results?', o: ['The companies were not a representative sample', 'The trial lasted too long', 'Employees lied about stress', 'The trial took place only in hospitals'], a: 0, w: 'Entreprises volontaires et de bureau = échantillon non représentatif (biais de sélection).' },
      { k: 'vocab', q: '"distribute work more fairly" — "fairly" means:', o: ['in a just and equal way', 'quite', 'quickly', 'with beauty'], a: 0, w: 'fairly = équitablement ici (≠ fairly = assez dans « fairly good »).' },
      { k: 'purpose', q: 'What is the function of paragraph 4?', o: ['To present a limitation of the evidence', 'To give a new advantage', 'To describe the UK trial in detail', 'To conclude the passage'], a: 0, w: '« Critics, however » : limite / contre-argument.' },
      { k: 'summary', q: 'Complete: Shorter weeks could reduce commuting and energy use, and may create jobs for the ______.', o: ['unemployed', 'managers', 'critics', 'students'], a: 0, w: '« opportunities for people who are currently unemployed ».' }] },
  { id: 'R3', t: 'Lithium Mining and the Energy Transition', topic: 'mining',
    p: [
      'The global shift towards electric vehicles has created an enormous demand for lithium, a light metal used in rechargeable batteries. Most of the world\'s lithium comes from Australia, where it is mined from rock, and from the salt flats of Chile and Argentina, where it is extracted from underground water.',
      'In the salt flats, water rich in lithium is pumped into large ponds and left to evaporate for many months. This method is relatively cheap, but it uses vast quantities of water in some of the driest regions on Earth. Local farmers and indigenous communities have complained that their water supplies are shrinking.',
      'Mining companies argue that new technologies, known as direct lithium extraction, could solve this problem by removing lithium from water and then returning the water to the ground. However, these technologies are still expensive and have not yet been used on a large scale.',
      'Another solution is recycling. Old batteries contain significant amounts of lithium, cobalt and nickel. If recycling rates increase, the need for new mining could fall considerably in the coming decades.',
      'The energy transition therefore faces a paradox: technologies designed to protect the environment depend on materials whose extraction can harm it.'],
    q: [
      { k: 'main', q: 'What paradox does the author describe?', o: ['Green technologies rely on mining that can damage the environment', 'Lithium is both light and heavy', 'Recycling is cheaper than mining', 'Farmers use more water than mines'], a: 0, w: 'Dernier paragraphe : la contradiction centrale du texte.' },
      { k: 'detail', q: 'Why is the evaporation method criticised?', o: ['It consumes a lot of water in very dry areas', 'It is too expensive', 'It produces too little lithium', 'It is only used in Australia'], a: 0, w: '« uses vast quantities of water in some of the driest regions ».' },
      { k: 'tfng', q: 'Direct lithium extraction is already widely used.', o: ['True', 'False', 'Not Given'], a: 1, w: '« have not yet been used on a large scale ».' },
      { k: 'tfng', q: 'Australia produces more lithium than Chile.', o: ['True', 'False', 'Not Given'], a: 2, w: 'Le texte ne compare pas les quantités.' },
      { k: 'vocab', q: '"shrinking" in paragraph 2 means:', o: ['becoming smaller', 'becoming dirty', 'becoming expensive', 'becoming frozen'], a: 0, w: 'shrink = rétrécir, diminuer.' },
      { k: 'infer', q: 'What does the author imply about recycling?', o: ['It could reduce future mining if more batteries are recycled', 'It is already sufficient', 'It is dangerous', 'It only recovers lithium'], a: 0, w: '« If recycling rates increase, the need for new mining could fall ».' },
      { k: 'purpose', q: 'Why does the author mention farmers and indigenous communities?', o: ['To show who is affected by water loss', 'To explain how lithium is sold', 'To praise mining companies', 'To describe battery recycling'], a: 0, w: 'Exemple de personnes touchées par la baisse d\'eau.' },
      { k: 'summary', q: 'Complete: Proposed solutions include new extraction technologies and battery ______.', o: ['recycling', 'evaporation', 'exports', 'pricing'], a: 0, w: 'Paragraphe 4.' }] },
  { id: 'R4', t: 'Online Learning in Higher Education', topic: 'online',
    p: [
      'Since 2020, universities around the world have expanded their online courses. Many administrators now believe that online learning should become a permanent part of higher education.',
      'Its most obvious advantage is flexibility. Students who work, care for family members or live far from campus can follow lectures at times that suit them. Recorded lectures can also be replayed, which helps students who study in a second language to review difficult explanations.',
      'Online courses can also reduce costs. Universities spend less on classrooms and energy, and students save on transport and accommodation. In theory, these savings could make education more accessible to people from lower-income families.',
      'In addition, online platforms produce detailed data on how students learn. Instructors can see which videos are watched, where students stop, and which quiz questions cause difficulty, and can adapt their teaching accordingly.',
      'For these reasons, supporters argue that online learning is not simply an emergency solution, but a more efficient and inclusive model for the future of universities.'],
    q: [
      { k: 'main', q: 'What is the author\'s position on online learning?', o: ['It should become a permanent, efficient model', 'It was only useful during the pandemic', 'It is too expensive for universities', 'It should replace all exams'], a: 0, w: 'Conclusion : « not simply an emergency solution, but a more efficient and inclusive model ».' },
      { k: 'detail', q: 'How do recorded lectures help second-language students?', o: ['They can replay difficult explanations', 'They receive translations', 'They take fewer exams', 'They pay lower fees'], a: 0, w: 'Paragraphe 2.' },
      { k: 'tfng', q: 'Online courses have already made universities cheaper for all students.', o: ['True', 'False', 'Not Given'], a: 1, w: '« In theory… could make » : ce n\'est pas un fait établi.' },
      { k: 'tfng', q: 'Instructors can see where students stop watching videos.', o: ['True', 'False', 'Not Given'], a: 0, w: 'Paragraphe 4.' },
      { k: 'vocab', q: '"accordingly" in paragraph 4 means:', o: ['in a way that matches what they observe', 'immediately', 'without data', 'for this reason only'], a: 0, w: 'accordingly = en conséquence, de façon adaptée.' },
      { k: 'infer', q: 'Which word shows that the cost argument is not yet proven?', o: ['In theory', 'obvious', 'detailed', 'permanent'], a: 0, w: '« In theory » = prudence de l\'auteur (hedging).' },
      { k: 'purpose', q: 'Paragraph 4 mainly serves to:', o: ['present an additional advantage based on data', 'criticise instructors', 'describe a limitation', 'summarise the passage'], a: 0, w: '« In addition » : avantage supplémentaire.' },
      { k: 'summary', q: 'Complete: Supporters see online learning as flexible, cheaper and more ______.', o: ['inclusive', 'traditional', 'difficult', 'expensive'], a: 0, w: 'Dernière phrase : « efficient and inclusive ».' }] }
];

/* ---------- ÉCOUTE : cours magistraux (TTS) + questions. Chacun répond au texte jumeau. ---------- */
window.ELECT = [
  { id: 'L1', pair: 'R1', t: 'Lecture: Car-free centres — a closer look',
    text: 'Today I want to look more critically at car-free city centres. The reading you did presents them as a clear success, but the picture is more complicated. First, air quality. Yes, pollution falls inside the car-free zone. But several studies show that traffic simply moves to the surrounding roads, so pollution increases in nearby neighbourhoods, which are often poorer. Second, the economic argument. The cities that report higher spending are mostly wealthy tourist cities. In smaller towns, some shops that depended on drivers, for example furniture or hardware stores, actually closed. Third, accessibility. Older people and people with disabilities may find it much harder to reach the centre without a car, especially when public transport is limited. So my point is not that car-free zones are bad. My point is that they only work when cities invest seriously in public transport and pay attention to who wins and who loses.',
    q: [
      { q: 'What is the lecturer\'s main purpose?', o: ['To challenge the reading by showing the complexity of car-free zones', 'To support the reading completely', 'To explain how to build a tram', 'To describe the history of Oslo'], a: 0 },
      { q: 'According to the lecturer, what happens to traffic?', o: ['It moves to surrounding roads', 'It disappears completely', 'It moves to the centre at night', 'It is replaced by trucks'], a: 0 },
      { q: 'Which shops does the lecturer say may close?', o: ['Shops that depend on drivers, such as furniture stores', 'Cafés', 'Tourist shops', 'Markets'], a: 0 },
      { q: 'What condition does the lecturer give for success?', o: ['Serious investment in public transport', 'Banning bicycles', 'Lower taxes for shops', 'More parking spaces'], a: 0 },
      { q: 'What is the lecturer\'s attitude towards car-free zones?', o: ['Cautious: useful only under certain conditions', 'Completely negative', 'Enthusiastic', 'Indifferent'], a: 0 }] },
  { id: 'L2', pair: 'R2', t: 'Lecture: Who benefits from a four-day week?',
    text: 'Let\'s return to the four-day week. The trials are encouraging, but I want you to think about three problems. The first is the sample. Companies volunteered, and most of them were small office-based firms whose managers already believed in the idea. That is not a random sample, so we cannot generalise. The second problem is measurement. Productivity in an office is hard to measure. Many trials relied on what managers and employees said, rather than on objective data. The third problem is the sectors that were left out. In a hospital, you cannot simply close on Fridays. To give nurses a four-day week, a hospital would need to hire more staff, which costs money. So the real question is not whether a four-day week can work, but where, and who pays for it.',
    q: [
      { q: 'Why does the lecturer say the results cannot be generalised?', o: ['The companies were volunteers, not a random sample', 'The trial was too short', 'The salaries were too high', 'The employees were students'], a: 0 },
      { q: 'What does the lecturer say about measuring productivity?', o: ['Trials often relied on what people said, not objective data', 'It was measured by computers', 'It was measured only in hospitals', 'It is easy in offices'], a: 0 },
      { q: 'Why would hospitals face a cost?', o: ['They would need to hire more staff', 'They would close permanently', 'Nurses would earn less', 'Patients would pay more'], a: 0 },
      { q: 'How does the lecturer reframe the debate?', o: ['From "can it work" to "where, and who pays"', 'From "where" to "when"', 'From salaries to holidays', 'From offices to schools'], a: 0 },
      { q: 'How does the lecture relate to the reading?', o: ['It develops the critics\' doubts mentioned briefly in the reading', 'It repeats the same advantages', 'It is unrelated', 'It proves the reading wrong with new trials'], a: 0 }] },
  { id: 'L3', pair: 'R3', t: 'Lecture: Can recycling replace mining?',
    text: 'The reading mentioned recycling as a solution to lithium mining. I want to be precise about what recycling can and cannot do. Today, only a small share of lithium-ion batteries is recycled, partly because recovering lithium is more expensive than recovering cobalt or nickel. Also, electric car batteries last ten to fifteen years. That means the batteries we could recycle today were made when far fewer electric cars existed. Even with perfect recycling, there would not be enough old batteries to meet current demand for many years. So recycling is essential in the long term, but in the short term we will still need mining. The real challenge, then, is to make mining less harmful: to use less water, to respect local communities, and to share the benefits with the regions where the metal is extracted.',
    q: [
      { q: 'Why is little lithium recycled today?', o: ['Recovering lithium is more expensive than other metals', 'Batteries contain no lithium', 'It is illegal', 'Batteries are too small'], a: 0 },
      { q: 'Why can\'t recycling meet current demand?', o: ['Too few old batteries exist yet, because batteries last 10–15 years', 'Recycling plants are closed', 'People prefer new batteries', 'Lithium disappears when recycled'], a: 0 },
      { q: 'What does the lecturer conclude?', o: ['Mining will still be needed, so it must become less harmful', 'Mining should stop immediately', 'Recycling is useless', 'Electric cars should be banned'], a: 0 },
      { q: 'Which is NOT one of the lecturer\'s goals for mining?', o: ['Increasing prices', 'Using less water', 'Respecting local communities', 'Sharing benefits with regions'], a: 0 },
      { q: 'How does the lecture relate to the reading?', o: ['It qualifies the reading\'s optimism about recycling', 'It agrees completely', 'It is about a different metal', 'It rejects electric cars'], a: 0 }] },
  { id: 'L4', pair: 'R4', t: 'Lecture: The hidden costs of online learning',
    text: 'The reading was very positive about online learning, so let me add some evidence from the other side. First, completion rates. In fully online courses, many more students drop out than in classroom courses, especially students who are already struggling. Flexibility helps motivated students, but it can leave others behind. Second, costs. Good online courses are not cheap. They require video production, software licences and technical staff, so the savings are often much smaller than expected. Third, the data argument. Yes, platforms collect data, but this raises questions of privacy. Students are rarely asked whether they agree to be monitored so closely. My conclusion is that online learning is a useful tool, especially in combination with in-person teaching, but it is not automatically more efficient or more inclusive.',
    q: [
      { q: 'What does the lecturer say about completion rates?', o: ['More students drop out of fully online courses', 'Online students always finish', 'Completion is the same', 'Only rich students drop out'], a: 0 },
      { q: 'Why are savings smaller than expected?', o: ['Quality online courses need video, software and staff', 'Students pay less', 'Classrooms are free', 'Teachers earn more'], a: 0 },
      { q: 'What concern does the lecturer raise about data?', o: ['Privacy: students are rarely asked for consent', 'Data is too expensive', 'Data is always wrong', 'Teachers cannot read data'], a: 0 },
      { q: 'What model does the lecturer prefer?', o: ['Online learning combined with in-person teaching', 'Fully online universities', 'No online learning at all', 'Only recorded lectures'], a: 0 },
      { q: 'Which word best describes the lecturer\'s view?', o: ['Balanced', 'Enthusiastic', 'Hostile', 'Confused'], a: 0 }] }
];

/* ---------- ÉCRITURE ---------- */
window.EARG = [
  { id: 'A1', q: 'Some people believe that governments should invest more in public transport than in building new roads. To what extent do you agree or disagree?' },
  { id: 'A2', q: 'Universities should require all students to take at least one course in ethics, regardless of their field of study. Discuss.' },
  { id: 'A3', q: 'Developing countries should prioritise economic growth over environmental protection. To what extent do you agree?' },
  { id: 'A4', q: 'Artificial intelligence will do more harm than good in the workplace. Evaluate this statement.' },
  { id: 'A5', q: 'Companies that sell batteries and electronic devices should be legally responsible for recycling them. Do you agree?' },
  { id: 'A6', q: 'International students contribute more to their host country than they receive from it. Discuss both views and give your opinion.' },
  { id: 'A7', q: 'Should engineering students be required to complete an industrial internship before graduating? Argue your position.' },
  { id: 'A8', q: 'Working from home should become the default option for office jobs. To what extent do you agree?' }
];
window.EMODEL = { id: 'A5', text: `Every year, millions of phones, laptops and batteries are thrown away, and a large share of them end up in landfills or are exported to countries with weak environmental rules. In my view, the companies that sell these products should be legally responsible for recycling them, because this would reduce pollution, encourage better design and distribute costs more fairly.

First, legal responsibility would reduce environmental damage. Electronic waste contains toxic substances such as lead and mercury, which can contaminate soil and water when devices are not treated properly. If manufacturers had to collect and recycle their products, far fewer devices would be dumped. The European Union's rules on electronic waste suggest that collection rates rise when producers are made responsible.

Second, such a law would encourage companies to design products that are easier to repair and recycle. At present, many devices are glued together, which makes it difficult to recover valuable metals. When companies pay for recycling, they have a financial incentive to use fewer materials and simpler designs.

Critics may argue that this policy would increase prices for consumers. This concern is understandable; however, the cost of pollution is already paid by society through health problems and environmental clean-up. A recycling obligation would simply make the true cost visible and place it on those who profit from the products.

In conclusion, making companies responsible for recycling is a fair and effective way to reduce electronic waste. Governments should introduce clear targets and penalties to ensure that this responsibility is respected.` };

/* Rubrique d'évaluation (type ELIP : grille analytique en %) */
window.ERUBRIC = {
  writing: [['Contenu et argumentation', 30, 'Thèse claire, arguments développés avec exemples/preuves, contre-argument réfuté'], ['Organisation', 20, 'Introduction avec thèse, paragraphes avec phrase-clé, transitions, conclusion'], ['Exactitude de la langue', 25, 'Grammaire, accords, ponctuation, majuscules, phrases complètes'], ['Vocabulaire académique', 15, 'Mots précis, registre formel, collocations, pas de répétition'], ['Sources et APA', 10, 'Idées des sources paraphrasées et citées (Auteur, année)']],
  speaking: [['Contenu et pertinence', 30, 'Répond à la question, idées développées, exemples'], ['Interaction (« building on »)', 20, 'Reprend l\'idée de l\'autre, accepte, nuance ou contredit poliment'], ['Fluidité et organisation', 20, 'Débit régulier, peu d\'hésitations, connecteurs'], ['Exactitude de la langue', 20, 'Grammaire, temps, accords'], ['Prononciation', 10, 'Compréhensible, accent de mot, fins de mots']]
};

/* ---------- ORAL ---------- */
window.EDISC = [
  { id: 'D1', topic: 'Public transport', peer: 'I think cities should make public transport completely free. If buses are free, everyone will stop using their cars, and pollution will disappear.' },
  { id: 'D2', topic: 'AI in education', peer: 'Honestly, students should be allowed to use AI tools for all their assignments. It\'s the future, so banning them makes no sense.' },
  { id: 'D3', topic: 'Exams', peer: 'I believe final exams are the fairest way to evaluate students, because everyone answers the same questions under the same conditions.' },
  { id: 'D4', topic: 'Mining', peer: 'Mining companies bring jobs and money to poor regions, so governments should not create too many environmental rules for them.' },
  { id: 'D5', topic: 'Social media', peer: 'Social media is the main reason why young people feel more anxious today. Governments should ban it for anyone under sixteen.' },
  { id: 'D6', topic: 'Studying abroad', peer: 'Studying abroad is a waste of money. You can get the same education online from your home country.' },
  { id: 'D7', topic: 'Working hours', peer: 'A four-day week sounds nice, but people would just become lazy. Companies would lose money.' },
  { id: 'D8', topic: 'Electric cars', peer: 'Electric cars are the perfect solution to climate change. Once everyone drives one, the problem will be solved.' }
];
window.EPRES = [
  { id: 'P1', t: 'Explain one Lean or Six Sigma tool and how it improves a process.' },
  { id: 'P2', t: 'Present the main causes and consequences of electronic waste, and one solution.' },
  { id: 'P3', t: 'Compare two ways of producing electricity in your home country.' },
  { id: 'P4', t: 'Describe a problem in a factory or organisation you know, and propose an improvement.' },
  { id: 'P5', t: 'Should universities use online learning permanently? Present a balanced view and your recommendation.' },
  { id: 'P6', t: 'Present the advantages and risks of lithium mining for the countries where it takes place.' }
];
window.BUILDON = ['Building on what you said, …', 'I see your point, but …', 'That\'s a fair point; however, …', 'I partly agree with you, because …', 'To add to your idea, …', 'I\'m not sure I agree, since …', 'Could you clarify what you mean by …?', 'Another way to look at it is …'];

/* ---------- COMPÉTENCES ACADÉMIQUES ---------- */
window.ESKILL = {
  apa: [
    { q: 'Which in-text citation follows APA 7 for one author?', o: ['(Smith, 2021)', '(Smith 2021, p.)', '[Smith, 2021]', '(2021, Smith)'], a: 0, w: 'APA : (Nom, année) avec une virgule.' },
    { q: 'A source with three or more authors (Lee, Kim and Park, 2020) is cited in the text as:', o: ['(Lee et al., 2020)', '(Lee, Kim, & Park, 2020)', '(Lee and others, 2020)', '(Lee, 2020)'], a: 0, w: 'APA 7 : 3 auteurs ou plus → premier auteur + et al. dès la 1re citation.' },
    { q: 'For a direct quotation, APA requires:', o: ['author, year and page number', 'only the author', 'only the year', 'the title of the book'], a: 0, w: 'Citation directe : (Smith, 2021, p. 14).' },
    { q: 'How is the reference list ordered?', o: ['Alphabetically by the first author\'s surname', 'By date', 'In the order the sources appear', 'By importance'], a: 0, w: 'Liste des références : ordre alphabétique.' },
    { q: 'Which is a correct narrative citation?', o: ['Smith (2021) argues that…', 'Smith argues (2021, Smith) that…', '(Smith) 2021 argues that…', 'Smith, 2021, argues that…'], a: 0, w: 'Citation narrative : Nom (année) + verbe.' },
    { q: 'Two authors in a parenthetical citation:', o: ['(Brown & Davis, 2019)', '(Brown and Davis 2019)', '(Brown, Davis, 2019)', '(Brown et al., 2019)'], a: 0, w: 'Parenthèse : & entre deux auteurs ; dans la phrase : « and ».' },
    { q: 'In a reference list entry, the journal title and volume are:', o: ['in italics', 'in bold', 'in quotation marks', 'underlined'], a: 0, w: 'Titre de revue et volume en italique.' },
    { q: 'Which reporting verb is most appropriate for a cautious claim?', o: ['suggests', 'proves', 'shows clearly', 'confirms absolutely'], a: 0, w: 'suggests = prudent ; proves = trop fort pour la plupart des études.' }],
  paraphrase: [
    { src: 'Road traffic is one of the largest sources of nitrogen dioxide in cities.', o: ['Cars and trucks are a major cause of nitrogen dioxide pollution in urban areas.', 'Road traffic is one of the biggest sources of nitrogen dioxide in cities.', 'Nitrogen dioxide is in cities.', 'Cities have many roads and much traffic.'], a: 0, w: 'B garde la structure et presque tous les mots = plagiat. C et D perdent le sens.' },
    { src: 'Employees said they felt less stressed and took fewer sick days.', o: ['According to staff, stress levels fell and absences due to illness decreased.', 'Employees said they felt less stressed and took less sick days.', 'Employees were sick.', 'Stress is bad for employees.'], a: 0, w: 'Bonne paraphrase : autres mots + autre structure + même sens.' },
    { src: 'These technologies are still expensive and have not yet been used on a large scale.', o: ['Such methods remain costly and have only been tested in limited settings.', 'These technologies are still costly and have not been used on a large scale yet.', 'The technologies are cheap and common.', 'Large technologies are expensive.'], a: 0, w: 'B ne change que deux mots : trop proche de l\'original.' },
    { src: 'Recorded lectures can be replayed, which helps students who study in a second language.', o: ['Because recordings can be watched again, they are particularly useful for non-native speakers.', 'Recorded lectures can be played again, which helps students who study in a second language.', 'Students study in a second language.', 'Lectures are recorded.'], a: 0, w: 'A change la structure (because…) et le vocabulaire.' }],
  register: [
    { q: 'Choose the most academic option: "The results ___ that the policy works."', o: ['indicate', 'kind of show', 'say', 'tell us'], a: 0, w: 'indicate = registre académique.' },
    { q: 'Replace "a lot of": "___ students work part-time."', o: ['A considerable number of', 'Loads of', 'Tons of', 'Lots and lots of'], a: 0, w: 'Évite « a lot of » à l\'écrit académique.' },
    { q: 'Formal equivalent of "get": "Students must ___ a visa."', o: ['obtain', 'get hold of', 'grab', 'pick up'], a: 0, w: 'get → obtain / receive / acquire.' },
    { q: 'Which sentence avoids contractions?', o: ['It is not clear whether the policy works.', 'It\'s not clear whether the policy works.', 'It isn\'t clear if it works.', 'Dunno if it works.'], a: 0, w: 'Pas de contractions à l\'écrit académique.' },
    { q: 'Formal equivalent of "think about": "We must ___ the long-term effects."', o: ['consider', 'think about', 'look at', 'check out'], a: 0, w: 'Verbes phrasaux → verbes d\'origine latine : consider, examine, investigate.' },
    { q: 'Which is the best academic hedge?', o: ['This may suggest that…', 'This 100% proves that…', 'Everybody knows that…', 'It is obvious that…'], a: 0, w: 'Hedging : may, might, appears to, tends to, suggests.' },
    { q: 'Replace "big": "There was a ___ increase in sales."', o: ['substantial', 'huge big', 'super', 'massive massive'], a: 0, w: 'big → significant / substantial / considerable.' },
    { q: 'Avoid "you" in academic writing: "___ can see that prices rose."', o: ['It can be seen', 'You', 'Ya', 'We all'], a: 0, w: 'Impersonnel : It can be seen / The data show.' },
    { q: 'Which conclusion opener is academic?', o: ['In conclusion,', 'So yeah,', 'To wrap it up guys,', 'Anyway,'], a: 0, w: 'In conclusion / Overall / To sum up.' },
    { q: 'Formal equivalent of "find out": "Researchers wanted to ___ the cause."', o: ['determine', 'find out', 'figure out', 'dig up'], a: 0, w: 'find out → determine / establish / identify.' }]
};

/* ---------- PROGRAMME : 1er déc. 2026 → 22 févr. 2027 (12 semaines) ---------- */
window.EPROGRAM = [
  { w: 1, f: 'Placement et fondations', d: 'Test de placement, tes fautes habituelles, paragraphes avec phrase-clé.' },
  { w: 2, f: 'Exactitude', d: 'Accords, pluriels, majuscules, phrases complètes (comma splices). Paraphrase de base.' },
  { w: 3, f: 'Lecture analytique', d: 'Idée principale, inférence, Vrai/Faux/Non mentionné, intention de l\'auteur.' },
  { w: 4, f: 'APA et sources', d: 'Citations (Auteur, année), liste de références, paraphrase sans plagiat.' },
  { w: 5, f: 'Argumenter', d: 'Thèse, arguments, contre-argument + réfutation. Essai argumentatif complet.' },
  { w: 6, f: 'Écoute critique', d: 'Cours magistraux, prise de notes, attitude du conférencier.' },
  { w: 7, f: 'Essai intégré', d: 'Texte + cours : comparer deux points de vue avec citations (CAEL / TOEFL).' },
  { w: 8, f: 'Discussion académique', d: 'Reprendre l\'idée de l\'autre (building on), nuancer, contredire poliment.' },
  { w: 9, f: 'Présentations', d: 'Structure, signposting, 3–5 minutes, questions du public.' },
  { w: 10, f: 'Essai de recherche', d: 'Plan, thèse, 3 sources, 1 000 mots en étapes.' },
  { w: 11, f: 'Examens blancs', d: 'Un examen blanc complet + correction de tes erreurs les plus fréquentes.' },
  { w: 12, f: 'Dernière ligne droite', d: 'Révision ciblée, examen blanc, préparation au voyage et aux cours.' }
];
