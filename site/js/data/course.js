/* Course path (Duolingo style): 4 levels × 6 units. Each unit = Lesson → Exercises → Practice → Quiz → Unit exam.
   Level 1 DET style (weeks 1–3) · Level 2 IELTS style (weeks 4–6) · Level 3 TOEFL/CAEL style (weeks 7–9) · Level 4 ELIP 3 (weeks 10–12). */
window.CLESSON = {
  essay: { t: 'Essay structure', pages: [
    { h: '1. The shape of an academic essay', b: '<ol><li><b>Introduction</b>: background sentence + <b>thesis</b> (your clear position).</li><li><b>Body paragraphs</b> (2–3): one idea each, starting with a <b>topic sentence</b>.</li><li><b>Counter-argument + rebuttal</b>: show the other side, then explain why your view is stronger.</li><li><b>Conclusion</b>: restate the thesis in new words, no new ideas.</li></ol>' },
    { h: '2. The thesis statement', b: '<p>The thesis is <b>one sentence</b> at the end of the introduction. It gives your position and, if possible, your reasons.</p><div class="card">✓ <i>Governments should invest more in public transport than in roads, because it reduces pollution, saves money and serves more people.</i></div><div class="card">✕ <i>In this essay I will talk about transport.</i> (no position)</div>' },
    { h: '3. Topic sentences and support', b: '<p>Each body paragraph follows <b>P-E-E-L</b>:</p><ul><li><b>P</b>oint: the topic sentence.</li><li><b>E</b>xplain: why it is true.</li><li><b>E</b>xample: data, a source, or a personal example.</li><li><b>L</b>ink: connect back to the thesis.</li></ul><div class="card"><b>First</b>, public transport reduces pollution. <b>This is because</b> one bus replaces about forty cars. <b>For example</b>, … <b>Therefore</b>, …</div>' }],
    q: [{ q: 'Where does the thesis statement usually go?', o: ['At the end of the introduction', 'In the conclusion only', 'In the middle of the second paragraph', 'In the title'], a: 0, w: 'The thesis ends the introduction.' },
      { q: 'What does a topic sentence do?', o: ['It gives the main idea of one paragraph', 'It gives a statistic', 'It repeats the title', 'It asks the reader a question'], a: 0, w: 'One paragraph = one idea, stated in the topic sentence.' },
      { q: 'Which is the best thesis?', o: ['Cities should limit cars in their centres because this improves health and local business.', 'Cars are a topic that many people discuss.', 'In this essay I will write about cars.', 'Do cars cause problems?'], a: 0, w: 'A thesis gives a clear position and reasons.' },
      { q: 'What should a conclusion NOT contain?', o: ['A completely new argument', 'A restatement of the thesis', 'A summary of the main points', 'A final recommendation'], a: 0, w: 'No new ideas in the conclusion.' },
      { q: 'What comes after a counter-argument?', o: ['A rebuttal', 'The title', 'A new introduction', 'Nothing'], a: 0, w: 'Show the other side, then rebut it.' }] },
  discussion: { t: 'Academic discussion: building on ideas', pages: [
    { h: '1. What instructors look for', b: '<p>In ELIP discussions you are graded on how you <b>interact</b>: you listen, refer to what others said, and add, qualify or politely disagree.</p>' },
    { h: '2. Useful phrases', b: '<table><tr><th>To agree and add</th><th>To qualify</th><th>To disagree politely</th></tr><tr><td>Building on what you said, …<br>To add to that, …</td><td>I partly agree, but …<br>That is true in some cases; however, …</td><td>I see your point, but …<br>I am not sure I agree, because …</td></tr></table><p>To check: <i>Could you clarify what you mean by …?</i></p>' },
    { h: '3. A good answer in 60 seconds', b: '<ol><li>Refer to the speaker: <i>As Maya said, …</i></li><li>Your position: <i>I partly agree.</i></li><li>Reason + example.</li><li>A question back: <i>What do others think about …?</i></li></ol>' }],
    q: [{ q: 'Which phrase builds on someone\'s idea?', o: ['To add to what you said, …', 'You are wrong.', 'Whatever.', 'Next question.'], a: 0, w: 'It refers to their idea and adds to it.' },
      { q: 'Which phrase disagrees politely?', o: ['I see your point, but …', 'That is stupid.', 'No.', 'You don\'t understand.'], a: 0, w: 'Acknowledge first, then disagree.' },
      { q: '"I partly agree" means:', o: ['I agree with some of it, not all', 'I completely agree', 'I don\'t understand', 'I refuse to answer'], a: 0, w: 'Partly = in part.' },
      { q: 'What should you do if you do not understand a classmate?', o: ['Ask: "Could you clarify what you mean by …?"', 'Stay silent', 'Change the topic', 'Laugh'], a: 0, w: 'Asking for clarification is good interaction.' },
      { q: 'What makes a discussion answer stronger?', o: ['A reason and an example', 'Speaking very fast', 'Using difficult words only', 'Repeating the question'], a: 0, w: 'Support your view.' }] },
  presentation: { t: 'Presentations: signposting', pages: [
    { h: '1. Structure', b: '<ol><li><b>Opening</b>: <i>Good morning. Today I am going to talk about …</i></li><li><b>Outline</b>: <i>I will cover three points: first …, then …, finally …</i></li><li><b>Body</b> with signposts.</li><li><b>Conclusion</b>: <i>To sum up, …</i></li><li><b>Questions</b>: <i>Thank you. Are there any questions?</i></li></ol>' },
    { h: '2. Signposting phrases', b: '<table><tr><th>Moving on</th><th>Example</th><th>Concluding</th></tr><tr><td>Moving on to …<br>Let\'s now look at …</td><td>For instance, …<br>To illustrate this, …</td><td>To sum up, …<br>In conclusion, …</td></tr></table>' },
    { h: '3. Delivery', b: '<ul><li>Look at the audience, not your notes.</li><li>Speak slowly and pause after each main point.</li><li>Use keywords on your slides, not full sentences.</li></ul>' }],
    q: [{ q: 'Which phrase introduces your outline?', o: ['I will cover three points.', 'Any questions?', 'To sum up,', 'For instance,'], a: 0, w: 'The outline tells the audience the plan.' },
      { q: 'Which phrase moves to the next point?', o: ['Moving on to …', 'Good morning.', 'Thank you.', 'In my opinion.'], a: 0, w: 'A signpost for transition.' },
      { q: 'Which phrase concludes?', o: ['To sum up, …', 'First of all, …', 'Let\'s start with …', 'For example, …'], a: 0, w: 'Concluding signpost.' },
      { q: 'What should slides contain?', o: ['Keywords', 'Full paragraphs', 'Nothing', 'Your whole script'], a: 0, w: 'Keywords help the audience follow.' },
      { q: 'During a presentation you should mostly look at:', o: ['the audience', 'your phone', 'the floor', 'your notes'], a: 0, w: 'Eye contact.' }] },
  listening: { t: 'Critical listening and note-taking', pages: [
    { h: '1. What to note', b: '<ul><li>The <b>main idea</b> of the lecture.</li><li>Each <b>point</b> and its <b>example</b>.</li><li>The lecturer\'s <b>attitude</b>: supportive, critical, cautious?</li><li>The <b>conclusion</b>.</li></ul>' },
    { h: '2. Write fast', b: '<p>Use symbols and short words:</p><table><tr><td>→ leads to</td><td>↑ increase</td><td>↓ decrease</td></tr><tr><td>= same as</td><td>≠ different</td><td>e.g. example</td></tr><tr><td>b/c because</td><td>w/ with</td><td>govt government</td></tr></table>' },
    { h: '3. Signal words', b: '<p>Lecturers signal important points: <i>The main point is…, However…, Let me be precise…, So my conclusion is…</i>. When you hear <b>however</b> or <b>but</b>, the lecturer is often giving their real opinion.</p>' }],
    q: [{ q: 'The symbol "↑" in notes means:', o: ['increase', 'decrease', 'because', 'example'], a: 0, w: '↑ = increase.' },
      { q: 'After "However, …" a lecturer usually gives:', o: ['a contrast or their real view', 'a joke', 'the date', 'a summary of the reading'], a: 0, w: 'However introduces a contrast.' },
      { q: 'Which is NOT important to note?', o: ['Every single word', 'The main idea', 'Examples', 'The conclusion'], a: 0, w: 'Note ideas, not every word.' },
      { q: 'A lecturer who says "it only works under certain conditions" is:', o: ['cautious', 'enthusiastic', 'hostile', 'confused'], a: 0, w: 'Conditions = caution.' },
      { q: '"b/c" in notes means:', o: ['because', 'before', 'between', 'business'], a: 0, w: 'b/c = because.' }] },
  research: { t: 'The research essay', pages: [
    { h: '1. Steps', b: '<ol><li>Choose a <b>narrow</b> question.</li><li>Find 3+ <b>reliable sources</b> (journals, books, official reports).</li><li>Take notes with the <b>reference</b> for each idea.</li><li>Write a <b>thesis</b> and an <b>outline</b>.</li><li>Draft, cite in APA, then revise.</li></ol>' },
    { h: '2. Reliable sources', b: '<table><tr><th>✓ Reliable</th><th>✕ Not reliable</th></tr><tr><td>Peer-reviewed journals<br>University or government reports<br>Academic books</td><td>Random blogs<br>Social media posts<br>Sites with no author or date</td></tr></table>' },
    { h: '3. Synthesis', b: '<p>Do not summarise sources one by one. <b>Synthesise</b>: group them by idea.</p><div class="card"><i>Several studies report lower pollution in car-free zones (Smith, 2021; Lee et al., 2020). However, Brown (2019) found that traffic moves to nearby roads.</i></div>' }],
    q: [{ q: 'Which source is most reliable?', o: ['A peer-reviewed journal article', 'An anonymous blog', 'A social media post', 'A forum comment'], a: 0, w: 'Peer-reviewed = checked by experts.' },
      { q: 'Synthesis means:', o: ['combining sources around the same idea', 'copying sources', 'listing sources one by one', 'using one source only'], a: 0, w: 'Group sources by idea.' },
      { q: 'A good research question is:', o: ['narrow and specific', 'very broad', 'a yes/no question about your opinion', 'without a topic'], a: 0, w: 'Narrow questions can be answered well.' },
      { q: 'When should you write down the reference?', o: ['When you take each note', 'At the very end', 'Never', 'Only for quotes'], a: 0, w: 'Avoid losing your sources.' },
      { q: 'Two sources in one bracket are separated by:', o: ['a semicolon (Smith, 2021; Lee, 2020)', 'a dash', 'the word "and"', 'nothing'], a: 0, w: 'APA uses a semicolon.' }] },
  strategy: { t: 'Exam strategy', pages: [
    { h: '1. Manage your time', b: '<ul><li>Read all instructions first.</li><li>Divide the time: plan (10%), write (80%), check (10%).</li><li>Never leave a question empty.</li></ul>' },
    { h: '2. Check your writing', b: '<p>Your personal checklist (from your own mistakes):</p><ul><li>Adjectives with no -s</li><li>Plural nouns after numbers</li><li>Capital letters (July, Canada, French)</li><li>That <b>is</b> why</li><li>raise vs rise · chance vs change</li></ul>' },
    { h: '3. Stay calm', b: '<p>If you do not know a word, describe it with simple words. If you lose time on one question, move on and come back.</p>' }],
    q: [{ q: 'How much time should you keep to check an essay?', o: ['About 10%', 'None', 'Half of the time', 'Only 10 seconds'], a: 0, w: 'Plan, write, check.' },
      { q: 'If you do not know an answer, you should:', o: ['make your best guess', 'leave it empty', 'stop the exam', 'write in French'], a: 0, w: 'An empty answer is always 0.' },
      { q: 'Which is correct?', o: ['That is why I chose engineering.', 'That why I chose engineering.', 'That why I choose engineering.', 'This why I chose engineering.'], a: 0, w: 'That IS why.' },
      { q: 'Which is correct?', o: ['different subjects', 'differents subjects', 'differents subject', 'different subject (plural meaning)'], a: 0, w: 'Adjectives never take -s.' },
      { q: 'Which is correct?', o: ['I arrived in July.', 'I arrived in july.', 'i arrived in July.', 'I arrived in JULY.'], a: 0, w: 'Months take a capital letter.' }] }
};

window.CLEVELS = [
  { n: 1, t: 'Foundations', style: 'Duolingo English Test style', weeks: 'Weeks 1–3', color: '#116EEE', dark: '#0B4FB3' },
  { n: 2, t: 'Intermediate', style: 'IELTS style', weeks: 'Weeks 4–6', color: '#0E7490', dark: '#164E63' },
  { n: 3, t: 'Upper-intermediate', style: 'TOEFL / CAEL style', weeks: 'Weeks 7–9', color: '#4F46E5', dark: '#312E81' },
  { n: 4, t: 'Advanced', style: 'ELIP 3 ready', weeks: 'Weeks 10–12', color: '#1E3A8A', dark: '#101D42' }
];

/* lesson: g = grammar id, f = fault family id, e = ELESSON key, c = CLESSON key. ex = exercise keys, pr = practice key */
window.CUNITS = [
  { lv: 1, t: 'Adjectives and plurals', lesson: ['f:adj-s', 'f:pluriel'], ex: ['fib', 'rs'], pr: 'wphoto' },
  { lv: 1, t: 'Present perfect: since, for, ago', lesson: ['g:g1'], ex: ['rac', 'ltype'], pr: 'sphoto' },
  { lv: 1, t: 'Capital letters and "that is why"', lesson: ['f:majuscule', 'f:that-is-why'], ex: ['fib', 'ltype'], pr: 'rts' },
  { lv: 1, t: 'Articles: the or nothing?', lesson: ['g:g5'], ex: ['rac', 'iread'], pr: 'wsample' },
  { lv: 1, t: 'Prepositions', lesson: ['g:g6'], ex: ['fib', 'ilisten'], pr: 'iwrite' },
  { lv: 1, t: 'Verb + -ing or to + verb', lesson: ['g:g8'], ex: ['rs', 'iread'], pr: 'ispeak' },
  { lv: 2, t: 'Conditionals', lesson: ['g:g2'], ex: ['read', 'ltype'], pr: 'para' },
  { lv: 2, t: 'The passive', lesson: ['g:g3'], ex: ['read', 'lect'], pr: 'disc' },
  { lv: 2, t: 'Relative clauses', lesson: ['g:g4'], ex: ['iread', 'lect'], pr: 'para' },
  { lv: 2, t: 'Academic register', lesson: ['e:register'], ex: ['read', 'reg'], pr: 'disc' },
  { lv: 2, t: 'Confusing words: chance/change, raise/rise', lesson: ['f:chance-change', 'f:raise-rise'], ex: ['read', 'ilisten'], pr: 'essay' },
  { lv: 2, t: 'Modals of nuance', lesson: ['g:g7'], ex: ['lect', 'read'], pr: 'disc' },
  { lv: 3, t: 'Essay structure', lesson: ['c:essay'], ex: ['read', 'lect'], pr: 'essay' },
  { lv: 3, t: 'Paraphrasing', lesson: ['e:paraphrase'], ex: ['paraph', 'read'], pr: 'int' },
  { lv: 3, t: 'APA citations', lesson: ['e:apa'], ex: ['apa', 'lect'], pr: 'int' },
  { lv: 3, t: 'Inversion', lesson: ['g:g9'], ex: ['read', 'lect'], pr: 'essay' },
  { lv: 3, t: 'French-style words', lesson: ['f:calques', 'f:remplissage'], ex: ['read', 'paraph'], pr: 'pres' },
  { lv: 3, t: 'The subjunctive and "wish"', lesson: ['g:g10'], ex: ['lect', 'read'], pr: 'int' },
  { lv: 4, t: 'Academic discussion', lesson: ['c:discussion'], ex: ['lect', 'read'], pr: 'disc' },
  { lv: 4, t: 'Critical listening', lesson: ['c:listening'], ex: ['lect', 'lect'], pr: 'int' },
  { lv: 4, t: 'Presentations', lesson: ['c:presentation'], ex: ['read', 'lect'], pr: 'pres' },
  { lv: 4, t: 'The research essay', lesson: ['c:research'], ex: ['apa', 'paraph'], pr: 'essay' },
  { lv: 4, t: 'Exam strategy', lesson: ['c:strategy'], ex: ['read', 'lect'], pr: 'int' },
  { lv: 4, t: 'Final review', lesson: ['c:strategy', 'e:apa'], ex: ['read', 'lect'], pr: 'essay' }
];
