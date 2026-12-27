/* ELIP 3 Prep — contenus. Les textes et cours sont écrits pour l'app.
   Chaque texte de lecture a un cours magistral « jumeau » (même sujet, autre point de vue) pour l'essai intégré (style TOEFL/CAEL). */
window.ELIP = {
  start: '2027-02-22', end: '2027-04-16', pass: 75, goal: 85,
  outcomes: [
    ['Reading', 'Understand and analyze a variety of texts across a range of academic topics.'],
    ['Writing', 'Evaluate significant issues and write persuasively on professional and academic topics.'],
    ['Listening', 'Understand extended spoken information on academic topics and critically evaluate points for use in argumentation.'],
    ['Speaking', 'Discuss academic and professional topics, assessing and building on others\' ideas while conveying precise meaning.'],
    ['Academic skills', 'Fluent, accurate language, awareness of diverse perspectives, and strategic use of academic skills (including APA).']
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
      { k: 'main', q: 'What is the main purpose of the passage?', o: ['To present the arguments in favour of car-free city centres', 'To explain how Oslo designed its parking system', 'To compare pollution levels in European cities', 'To criticise shop owners who oppose new policies'], a: 0, w: 'The text presents 3 benefits and concludes that it is a model: it supports the idea.' },
      { k: 'detail', q: 'According to paragraph 2, why does cleaner air matter?', o: ['It reduces illness and pressure on health systems', 'It attracts more tourists', 'It lowers the price of housing', 'It makes public transport faster'], a: 0, w: 'Sentence: "fewer cases of asthma and heart disease… reduces pressure on public health systems".' },
      { k: 'tfng', q: 'Pedestrians spend more money per visit than drivers.', o: ['True', 'False', 'Not Given'], a: 1, w: 'False: each visit is SMALLER ("even if each visit is smaller"); they spend more over a month.' },
      { k: 'tfng', q: 'Ghent introduced its zones before Oslo removed its parking spaces.', o: ['True', 'False', 'Not Given'], a: 2, w: 'The text does not give the order of events: Not Given.' },
      { k: 'vocab', q: 'In paragraph 4, the word "dominated" is closest in meaning to:', o: ['controlled', 'decorated', 'avoided', 'repaired'], a: 0, w: 'dominated by traffic = controlled, taken over by traffic.' },
      { k: 'infer', q: 'What can be inferred about shop owners?', o: ['Their fears about losing customers may not be justified', 'They all support car-free zones', 'They prefer customers who drive', 'They organise most public events'], a: 0, w: '"research suggests the opposite" of their fear: it is probably not justified.' },
      { k: 'purpose', q: 'Why does the author mention children in paragraph 4?', o: ['To illustrate how life becomes safer and more independent', 'To show that schools are moving to city centres', 'To argue that children cause traffic', 'To introduce a new topic about education'], a: 0, w: 'A concrete example of a better quality of life.' },
      { k: 'summary', q: 'Complete: Supporters claim car-free centres improve air quality, help local ______ and make streets more pleasant.', o: ['businesses', 'drivers', 'factories', 'hospitals'], a: 0, w: 'Paragraph 3: local shops.' }] },
  { id: 'R2', t: 'The Case for a Four-Day Working Week', topic: 'work',
    p: [
      'In several countries, companies have recently tested a four-day working week in which employees work thirty-two hours for the same salary. The results of these trials have attracted considerable attention.',
      'In a large trial in the United Kingdom, most participating companies reported that productivity remained stable or even increased. Employees said they felt less stressed and took fewer sick days. Because staff were happier, fewer of them resigned, which saved companies the high cost of recruiting and training new workers.',
      'The policy may also benefit the environment. With one fewer day of commuting, employees use their cars less, and offices consume less energy. Some economists also believe that a shorter week could distribute work more fairly, creating opportunities for people who are currently unemployed.',
      'Critics, however, point out that the trials mainly involved office-based companies that chose to take part, which may have made success more likely. Whether the model would work in hospitals, factories or schools remains an open question.',
      'Despite these doubts, the evidence so far suggests that working fewer hours does not necessarily mean producing less.'],
    q: [
      { k: 'main', q: 'Which statement best expresses the main idea?', o: ['Early evidence suggests a four-day week can work, although questions remain', 'A four-day week reduces salaries', 'Hospitals have already adopted a four-day week', 'Recruiting new workers is expensive'], a: 0, w: 'Positive results + limitations (paragraph 4) + a cautious conclusion.' },
      { k: 'detail', q: 'According to the passage, why did companies save money?', o: ['Fewer employees resigned', 'Salaries were reduced', 'Offices were closed permanently', 'Taxes were lower'], a: 0, w: '"fewer of them resigned, which saved companies the high cost of recruiting".' },
      { k: 'tfng', q: 'In the UK trial, all companies reported higher productivity.', o: ['True', 'False', 'Not Given'], a: 1, w: '"most… stable or even increased": not all, and not always higher.' },
      { k: 'tfng', q: 'Employees in the trial took fewer sick days.', o: ['True', 'False', 'Not Given'], a: 0, w: 'Stated directly in paragraph 2.' },
      { k: 'infer', q: 'Why might the critics\' point weaken the results?', o: ['The companies were not a representative sample', 'The trial lasted too long', 'Employees lied about stress', 'The trial took place only in hospitals'], a: 0, w: 'Volunteer, office-based companies = not a representative sample (selection bias).' },
      { k: 'vocab', q: '"distribute work more fairly" — "fairly" means:', o: ['in a just and equal way', 'quite', 'quickly', 'with beauty'], a: 0, w: 'fairly = in a just way here (≠ fairly = quite, as in "fairly good").' },
      { k: 'purpose', q: 'What is the function of paragraph 4?', o: ['To present a limitation of the evidence', 'To give a new advantage', 'To describe the UK trial in detail', 'To conclude the passage'], a: 0, w: '"Critics, however": a limitation / counter-argument.' },
      { k: 'summary', q: 'Complete: Shorter weeks could reduce commuting and energy use, and may create jobs for the ______.', o: ['unemployed', 'managers', 'critics', 'students'], a: 0, w: '"opportunities for people who are currently unemployed".' }] },
  { id: 'R3', t: 'Lithium Mining and the Energy Transition', topic: 'mining',
    p: [
      'The global shift towards electric vehicles has created an enormous demand for lithium, a light metal used in rechargeable batteries. Most of the world\'s lithium comes from Australia, where it is mined from rock, and from the salt flats of Chile and Argentina, where it is extracted from underground water.',
      'In the salt flats, water rich in lithium is pumped into large ponds and left to evaporate for many months. This method is relatively cheap, but it uses vast quantities of water in some of the driest regions on Earth. Local farmers and indigenous communities have complained that their water supplies are shrinking.',
      'Mining companies argue that new technologies, known as direct lithium extraction, could solve this problem by removing lithium from water and then returning the water to the ground. However, these technologies are still expensive and have not yet been used on a large scale.',
      'Another solution is recycling. Old batteries contain significant amounts of lithium, cobalt and nickel. If recycling rates increase, the need for new mining could fall considerably in the coming decades.',
      'The energy transition therefore faces a paradox: technologies designed to protect the environment depend on materials whose extraction can harm it.'],
    q: [
      { k: 'main', q: 'What paradox does the author describe?', o: ['Green technologies rely on mining that can damage the environment', 'Lithium is both light and heavy', 'Recycling is cheaper than mining', 'Farmers use more water than mines'], a: 0, w: 'Last paragraph: the central contradiction of the text.' },
      { k: 'detail', q: 'Why is the evaporation method criticised?', o: ['It consumes a lot of water in very dry areas', 'It is too expensive', 'It produces too little lithium', 'It is only used in Australia'], a: 0, w: '"uses vast quantities of water in some of the driest regions".' },
      { k: 'tfng', q: 'Direct lithium extraction is already widely used.', o: ['True', 'False', 'Not Given'], a: 1, w: '"have not yet been used on a large scale".' },
      { k: 'tfng', q: 'Australia produces more lithium than Chile.', o: ['True', 'False', 'Not Given'], a: 2, w: 'The text does not compare quantities.' },
      { k: 'vocab', q: '"shrinking" in paragraph 2 means:', o: ['becoming smaller', 'becoming dirty', 'becoming expensive', 'becoming frozen'], a: 0, w: 'shrink = become smaller.' },
      { k: 'infer', q: 'What does the author imply about recycling?', o: ['It could reduce future mining if more batteries are recycled', 'It is already sufficient', 'It is dangerous', 'It only recovers lithium'], a: 0, w: '"If recycling rates increase, the need for new mining could fall".' },
      { k: 'purpose', q: 'Why does the author mention farmers and indigenous communities?', o: ['To show who is affected by water loss', 'To explain how lithium is sold', 'To praise mining companies', 'To describe battery recycling'], a: 0, w: 'An example of people affected by the loss of water.' },
      { k: 'summary', q: 'Complete: Proposed solutions include new extraction technologies and battery ______.', o: ['recycling', 'evaporation', 'exports', 'pricing'], a: 0, w: 'Paragraph 4.' }] },
  { id: 'R4', t: 'Online Learning in Higher Education', topic: 'online',
    p: [
      'Since 2020, universities around the world have expanded their online courses. Many administrators now believe that online learning should become a permanent part of higher education.',
      'Its most obvious advantage is flexibility. Students who work, care for family members or live far from campus can follow lectures at times that suit them. Recorded lectures can also be replayed, which helps students who study in a second language to review difficult explanations.',
      'Online courses can also reduce costs. Universities spend less on classrooms and energy, and students save on transport and accommodation. In theory, these savings could make education more accessible to people from lower-income families.',
      'In addition, online platforms produce detailed data on how students learn. Instructors can see which videos are watched, where students stop, and which quiz questions cause difficulty, and can adapt their teaching accordingly.',
      'For these reasons, supporters argue that online learning is not simply an emergency solution, but a more efficient and inclusive model for the future of universities.'],
    q: [
      { k: 'main', q: 'What is the author\'s position on online learning?', o: ['It should become a permanent, efficient model', 'It was only useful during the pandemic', 'It is too expensive for universities', 'It should replace all exams'], a: 0, w: 'Conclusion: "not simply an emergency solution, but a more efficient and inclusive model".' },
      { k: 'detail', q: 'How do recorded lectures help second-language students?', o: ['They can replay difficult explanations', 'They receive translations', 'They take fewer exams', 'They pay lower fees'], a: 0, w: 'Paragraph 2.' },
      { k: 'tfng', q: 'Online courses have already made universities cheaper for all students.', o: ['True', 'False', 'Not Given'], a: 1, w: '"In theory… could make": it is not an established fact.' },
      { k: 'tfng', q: 'Instructors can see where students stop watching videos.', o: ['True', 'False', 'Not Given'], a: 0, w: 'Paragraph 4.' },
      { k: 'vocab', q: '"accordingly" in paragraph 4 means:', o: ['in a way that matches what they observe', 'immediately', 'without data', 'for this reason only'], a: 0, w: 'accordingly = in a way that fits what they observe.' },
      { k: 'infer', q: 'Which word shows that the cost argument is not yet proven?', o: ['In theory', 'obvious', 'detailed', 'permanent'], a: 0, w: '"In theory" = the author is being cautious (hedging).' },
      { k: 'purpose', q: 'Paragraph 4 mainly serves to:', o: ['present an additional advantage based on data', 'criticise instructors', 'describe a limitation', 'summarise the passage'], a: 0, w: '"In addition": an extra advantage.' },
      { k: 'summary', q: 'Complete: Supporters see online learning as flexible, cheaper and more ______.', o: ['inclusive', 'traditional', 'difficult', 'expensive'], a: 0, w: 'Last sentence: "efficient and inclusive".' }] }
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
  writing: [['Content and argument', 30, 'Clear thesis, developed arguments with examples/evidence, counter-argument rebutted'], ['Organisation', 20, 'Introduction with thesis, paragraphs with topic sentences, transitions, conclusion'], ['Language accuracy', 25, 'Grammar, agreement, punctuation, capital letters, complete sentences'], ['Academic vocabulary', 15, 'Precise words, formal register, collocations, no repetition'], ['Sources and APA', 10, 'Source ideas paraphrased and cited (Author, year)']],
  speaking: [['Content and relevance', 30, 'Answers the question, developed ideas, examples'], ['Interaction (building on)', 20, 'Picks up the other person\'s idea, agrees, qualifies or politely disagrees'], ['Fluency and organisation', 20, 'Steady pace, few hesitations, linking words'], ['Language accuracy', 20, 'Grammar, tenses, agreement'], ['Pronunciation', 10, 'Clear, word stress, word endings']]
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
    { q: 'Which in-text citation follows APA 7 for one author?', o: ['(Smith, 2021)', '(Smith 2021, p.)', '[Smith, 2021]', '(2021, Smith)'], a: 0, w: 'APA: (Surname, year) with a comma.' },
    { q: 'A source with three or more authors (Lee, Kim and Park, 2020) is cited in the text as:', o: ['(Lee et al., 2020)', '(Lee, Kim, & Park, 2020)', '(Lee and others, 2020)', '(Lee, 2020)'], a: 0, w: 'APA 7: three or more authors → first author + et al. from the first citation.' },
    { q: 'For a direct quotation, APA requires:', o: ['author, year and page number', 'only the author', 'only the year', 'the title of the book'], a: 0, w: 'Direct quotation: (Smith, 2021, p. 14).' },
    { q: 'How is the reference list ordered?', o: ['Alphabetically by the first author\'s surname', 'By date', 'In the order the sources appear', 'By importance'], a: 0, w: 'Reference list: alphabetical order.' },
    { q: 'Which is a correct narrative citation?', o: ['Smith (2021) argues that…', 'Smith argues (2021, Smith) that…', '(Smith) 2021 argues that…', 'Smith, 2021, argues that…'], a: 0, w: 'Narrative citation: Surname (year) + verb.' },
    { q: 'Two authors in a parenthetical citation:', o: ['(Brown & Davis, 2019)', '(Brown and Davis 2019)', '(Brown, Davis, 2019)', '(Brown et al., 2019)'], a: 0, w: 'In brackets: & between two authors; in the sentence: "and".' },
    { q: 'In a reference list entry, the journal title and volume are:', o: ['in italics', 'in bold', 'in quotation marks', 'underlined'], a: 0, w: 'Journal title and volume in italics.' },
    { q: 'Which reporting verb is most appropriate for a cautious claim?', o: ['suggests', 'proves', 'shows clearly', 'confirms absolutely'], a: 0, w: 'suggests = cautious; proves = too strong for most studies.' }],
  paraphrase: [
    { src: 'Road traffic is one of the largest sources of nitrogen dioxide in cities.', o: ['Cars and trucks are a major cause of nitrogen dioxide pollution in urban areas.', 'Road traffic is one of the biggest sources of nitrogen dioxide in cities.', 'Nitrogen dioxide is in cities.', 'Cities have many roads and much traffic.'], a: 0, w: 'The near-copy keeps the structure and almost all the words = plagiarism. The short options lose the meaning.' },
    { src: 'Employees said they felt less stressed and took fewer sick days.', o: ['According to staff, stress levels fell and absences due to illness decreased.', 'Employees said they felt less stressed and took less sick days.', 'Employees were sick.', 'Stress is bad for employees.'], a: 0, w: 'Good paraphrase: different words + different structure + same meaning.' },
    { src: 'These technologies are still expensive and have not yet been used on a large scale.', o: ['Such methods remain costly and have only been tested in limited settings.', 'These technologies are still costly and have not been used on a large scale yet.', 'The technologies are cheap and common.', 'Large technologies are expensive.'], a: 0, w: 'The near-copy only changes two words: too close to the original.' },
    { src: 'Recorded lectures can be replayed, which helps students who study in a second language.', o: ['Because recordings can be watched again, they are particularly useful for non-native speakers.', 'Recorded lectures can be played again, which helps students who study in a second language.', 'Students study in a second language.', 'Lectures are recorded.'], a: 0, w: 'The best answer changes the structure (because…) and the vocabulary.' }],
  register: [
    { q: 'Choose the most academic option: "The results ___ that the policy works."', o: ['indicate', 'kind of show', 'say', 'tell us'], a: 0, w: 'indicate = academic register.' },
    { q: 'Replace "a lot of": "___ students work part-time."', o: ['A considerable number of', 'Loads of', 'Tons of', 'Lots and lots of'], a: 0, w: 'Avoid "a lot of" in academic writing.' },
    { q: 'Formal equivalent of "get": "Students must ___ a visa."', o: ['obtain', 'get hold of', 'grab', 'pick up'], a: 0, w: 'get → obtain / receive / acquire.' },
    { q: 'Which sentence avoids contractions?', o: ['It is not clear whether the policy works.', 'It\'s not clear whether the policy works.', 'It isn\'t clear if it works.', 'Dunno if it works.'], a: 0, w: 'No contractions in academic writing.' },
    { q: 'Formal equivalent of "think about": "We must ___ the long-term effects."', o: ['consider', 'think about', 'look at', 'check out'], a: 0, w: 'Phrasal verbs → Latin-based verbs: consider, examine, investigate.' },
    { q: 'Which is the best academic hedge?', o: ['This may suggest that…', 'This 100% proves that…', 'Everybody knows that…', 'It is obvious that…'], a: 0, w: 'Hedging: may, might, appears to, tends to, suggests.' },
    { q: 'Replace "big": "There was a ___ increase in sales."', o: ['substantial', 'huge big', 'super', 'massive massive'], a: 0, w: 'big → significant / substantial / considerable.' },
    { q: 'Avoid "you" in academic writing: "___ can see that prices rose."', o: ['It can be seen', 'You', 'Ya', 'We all'], a: 0, w: 'Impersonal: It can be seen / The data show.' },
    { q: 'Which conclusion opener is academic?', o: ['In conclusion,', 'So yeah,', 'To wrap it up guys,', 'Anyway,'], a: 0, w: 'In conclusion / Overall / To sum up.' },
    { q: 'Formal equivalent of "find out": "Researchers wanted to ___ the cause."', o: ['determine', 'find out', 'figure out', 'dig up'], a: 0, w: 'find out → determine / establish / identify.' }]
};

/* ---------- PROGRAMME : 1er déc. 2026 → 22 févr. 2027 (12 semaines) ---------- */
window.EPROGRAM = [
  { w: 1, f: 'Placement and foundations', d: 'Placement test, your usual mistakes, paragraphs with topic sentences.' },
  { w: 2, f: 'Accuracy', d: 'Agreement, plurals, capital letters, complete sentences (comma splices). Basic paraphrasing.' },
  { w: 3, f: 'Analytical reading', d: 'Main idea, inference, True/False/Not Given, author\'s purpose.' },
  { w: 4, f: 'APA and sources', d: 'Citations (Author, year), reference list, paraphrasing without plagiarism.' },
  { w: 5, f: 'Building an argument', d: 'Thesis, arguments, counter-argument + rebuttal. A full argumentative essay.' },
  { w: 6, f: 'Critical listening', d: 'Lectures, note-taking, the lecturer\'s attitude.' },
  { w: 7, f: 'Integrated essay', d: 'Reading + lecture: compare two points of view with citations (CAEL / TOEFL).' },
  { w: 8, f: 'Academic discussion', d: 'Build on others\' ideas, qualify, disagree politely.' },
  { w: 9, f: 'Presentations', d: 'Structure, signposting, 3–5 minutes, audience questions.' },
  { w: 10, f: 'Research essay', d: 'Outline, thesis, 3 sources, 1,000 words in stages.' },
  { w: 11, f: 'Mock exams', d: 'A full mock exam + correcting your most frequent mistakes.' },
  { w: 12, f: 'Final stretch', d: 'Targeted review, mock exam, getting ready for travel and classes.' }
];

/* ---------- LEÇONS (avant les quiz) : APA, registre académique, paraphrase ---------- */
window.ELESSON = {
  apa: { t: 'APA 7: how to cite your sources', pages: [
    { h: '1. Why do we cite?', b: '<p>In academic writing, every time you use <b>someone else\'s idea, number or words</b>, you must say where it comes from. If you don\'t, it is <b>plagiarism</b>, even if it was an accident.</p><p>At the University of Windsor (and in ELIP), the citation style is usually <b>APA 7</b> (American Psychological Association, 7th edition).</p><p>APA has <b>two parts</b> that always go together:</p><ol><li>a short citation <b>in your text</b>: (Smith, 2021)</li><li>the full reference in a list at the <b>end</b>, called <b>References</b>.</li></ol>' },
    { h: '2. In-text citation: (Author, Year)', b: '<p>In your sentence, write the author\'s <b>surname</b>, a <b>comma</b>, and the <b>year</b>, in brackets:</p><div class="card">Car-free zones can reduce air pollution <b>(Smith, 2021)</b>.</div><p>You can also put the name inside your sentence. This is called a <b>narrative citation</b>. Then only the year goes in brackets:</p><div class="card"><b>Smith (2021)</b> argues that car-free zones reduce air pollution.</div><p>✕ Wrong: (2021, Smith) · [Smith, 2021] · (Smith 2021) without the comma.</p>' },
    { h: '3. One, two, or three or more authors', b: '<table><tr><th>Authors</th><th>In brackets</th><th>In your sentence</th></tr><tr><td>1</td><td>(Smith, 2021)</td><td>Smith (2021)</td></tr><tr><td>2</td><td>(Brown <b>&amp;</b> Davis, 2019)</td><td>Brown <b>and</b> Davis (2019)</td></tr><tr><td>3 or more</td><td>(Lee <b>et al.</b>, 2020)</td><td>Lee <b>et al.</b> (2020)</td></tr></table><p><b>et al.</b> means "and others". In APA 7 you use it from the <b>first</b> citation when there are 3 or more authors.</p><p>Remember: <b>&amp;</b> inside brackets, <b>and</b> in your sentence.</p>' },
    { h: '4. Quotation or paraphrase?', b: '<p><b>Direct quotation</b> = you copy the author\'s <b>exact words</b>. Use quotation marks and add the <b>page number</b>:</p><div class="card">The authors describe the policy as "a model that other cities should follow" <b>(Smith, 2021, p. 14)</b>.</div><p><b>Paraphrase</b> = you explain the idea <b>in your own words</b>. No quotation marks, but you still cite:</p><div class="card">Many planners now see car-free centres as an example for other cities <b>(Smith, 2021)</b>.</div><p>💡 In ELIP essays, <b>paraphrase most of the time</b> and quote only when the exact words matter.</p>' },
    { h: '5. The reference list', b: '<p>At the end of your essay, on a new page, write the title <b>References</b>. Put every source in <b>alphabetical order by the first author\'s surname</b>.</p><p><b>Journal article:</b></p><div class="card">Smith, J. A. (2021). Car-free city centres and air quality. <i>Journal of Urban Studies, 45</i>(3), 112–130.</div><p>The <b>journal title</b> and the <b>volume number</b> (45) are in <i>italics</i>. The issue number (3) is not.</p><p><b>Book:</b></p><div class="card">Brown, L., &amp; Davis, M. (2019). <i>Sustainable cities</i>. Routledge.</div><p>The <b>book title</b> is in <i>italics</i>. Never use bold, underlining or quotation marks for titles in APA.</p>' },
    { h: '6. Reporting verbs', b: '<p>To introduce a source, use a <b>reporting verb</b>. Choose it carefully: it shows how strong the claim is.</p><table><tr><th>Cautious</th><th>Neutral</th><th>Strong</th></tr><tr><td>suggests<br>indicates<br>proposes</td><td>states<br>explains<br>argues</td><td>shows<br>demonstrates<br>proves</td></tr></table><div class="card">The data <b>suggest</b> that pollution fell. (careful, academic)<br>The data <b>prove</b> that pollution fell. (very strong: rarely true)</div><p>💡 Most studies only <b>suggest</b> something. "Proves" is almost always too strong.</p>' },
    { h: 'Summary', b: '<div class="card"><p>✓ In text: <b>(Surname, Year)</b> or <b>Surname (Year)</b></p><p>✓ 2 authors: <b>&amp;</b> in brackets, <b>and</b> in the sentence</p><p>✓ 3+ authors: <b>et al.</b></p><p>✓ Exact words: quotation marks + <b>p. number</b></p><p>✓ References: <b>alphabetical</b>, titles and volume in <i>italics</i></p><p>✓ Cautious verbs: <b>suggests, indicates</b></p></div><p>Now let\'s check what you remember.</p>' }
  ] },
  register: { t: 'Academic register: writing formally', pages: [
    { h: '1. What is academic register?', b: '<p><b>Register</b> = the style of your language. With friends, you speak informally. In an essay, you must write <b>formally</b>: precise, neutral and impersonal.</p><div class="card">✕ Informal: <i>Lots of people think cars are a big problem, so we gotta do something.</i><br>✓ Academic: <i>Many people consider cars a significant problem; therefore, action is needed.</i></div>' },
    { h: '2. Words to replace', b: '<table><tr><th>✕ Informal</th><th>✓ Academic</th></tr><tr><td>a lot of / lots of</td><td>many, a large number of, considerable</td></tr><tr><td>big</td><td>significant, substantial, major</td></tr><tr><td>get</td><td>obtain, receive, become</td></tr><tr><td>find out</td><td>determine, discover, identify</td></tr><tr><td>look at</td><td>examine, consider, analyse</td></tr><tr><td>think about</td><td>consider</td></tr><tr><td>show (strongly)</td><td>indicate, suggest</td></tr><tr><td>so</td><td>therefore, as a result</td></tr><tr><td>but</td><td>however (at the start of a sentence)</td></tr></table><p>💡 Many phrasal verbs (find out, look at, go up) have a one-word academic equivalent (determine, examine, increase).</p>' },
    { h: '3. Rules of academic style', b: '<ol><li><b>No contractions</b>: it is (not it\'s), do not (not don\'t).</li><li><b>Avoid "you"</b>: write <i>It can be seen that…</i> or <i>The data show…</i> instead of <i>You can see…</i></li><li><b>No slang or emotional words</b>: not <i>super, awesome, crazy</i>.</li><li><b>No questions to the reader</b>: not <i>Why is this important?</i></li><li><b>Formal linking words</b>: however, in addition, therefore, overall, in conclusion.</li></ol>' },
    { h: '4. Hedging: be careful with your claims', b: '<p>In academic writing, you rarely say something is 100% true. You use <b>hedging</b> words to be careful:</p><div class="card"><b>may, might, could</b> · <b>appears to, tends to, seems to</b> · <b>suggests, indicates</b> · <b>it is likely that</b> · <b>possibly, probably</b></div><div class="card">✕ <i>Online learning is better for everyone.</i><br>✓ <i>Online learning <b>may be</b> more effective for some students.</i></div><p>✕ Avoid: <i>Everybody knows that…</i>, <i>It is obvious that…</i>, <i>This 100% proves…</i></p>' },
    { h: 'Summary', b: '<div class="card"><p>✓ Formal words: many, significant, obtain, determine</p><p>✓ No contractions, no "you", no slang</p><p>✓ Formal linking words: however, therefore</p><p>✓ Hedging: may, suggests, appears to</p></div><p>Now let\'s practise.</p>' }
  ] },
  paraphrase: { t: 'Paraphrasing without plagiarism', pages: [
    { h: '1. What is a paraphrase?', b: '<p>A <b>paraphrase</b> expresses an author\'s idea <b>in your own words and your own sentence structure</b>, with the <b>same meaning</b>, and with a <b>citation</b>.</p><p>If you only change a few words and keep the same structure, it is called <b>patchwriting</b>, and it counts as <b>plagiarism</b>, even with a citation.</p>' },
    { h: '2. An example', b: '<div class="card"><b>Original:</b> <i>Road traffic is one of the largest sources of nitrogen dioxide in cities.</i></div><div class="card" style="border-left:4px solid var(--red)">✕ <b>Patchwriting:</b> <i>Road traffic is one of the biggest sources of nitrogen dioxide in cities.</i><br><small class="muted">Only one word changed: this is plagiarism.</small></div><div class="card" style="border-left:4px solid var(--green)">✓ <b>Paraphrase:</b> <i>In urban areas, cars and trucks are a major cause of nitrogen dioxide pollution (Smith, 2021).</i><br><small class="muted">New words, new structure, same meaning, with a citation.</small></div>' },
    { h: '3. Five steps', b: '<ol><li><b>Read</b> the sentence until you understand it fully.</li><li><b>Cover</b> the original (do not look at it).</li><li><b>Write</b> the idea from memory, as if you were explaining it to a friend, then make it formal.</li><li><b>Compare</b>: no more than 3 words in a row should be the same as the original (except technical terms like "nitrogen dioxide").</li><li><b>Cite</b> the source: (Author, Year).</li></ol>' },
    { h: '4. Techniques', b: '<table><tr><th>Technique</th><th>Example</th></tr><tr><td>Synonyms</td><td>largest → major · cities → urban areas</td></tr><tr><td>Change the word form</td><td>"to reduce" → "a reduction in"</td></tr><tr><td>Change the structure</td><td>active ↔ passive · start with a different part of the sentence</td></tr><tr><td>Change the linking</td><td>"because" → "as a result of"</td></tr></table><p>💡 Use <b>several</b> techniques together. Synonyms alone are not enough.</p>' },
    { h: 'Summary', b: '<div class="card"><p>✓ Same meaning, new words AND new structure</p><p>✓ Maximum 3 identical words in a row</p><p>✓ Always add (Author, Year)</p><p>✕ Changing only one or two words = plagiarism</p></div><p>Now let\'s practise: first you choose, then you write.</p>' }
  ] }
};
