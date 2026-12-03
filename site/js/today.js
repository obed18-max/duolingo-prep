/* Plan du jour ELIP 3 : 4 étapes (≈ 50 min), qui suivent le programme de 12 semaines
   et ciblent le pilier le plus faible. */
(function () {
  'use strict';
  const A = App, esc = A.esc;
  const PREP_START = '2026-12-01';

  function week() { return Math.max(1, Math.min(12, Math.floor(A.daysBetween(PREP_START, A.today()) / 7) + 1)); }
  function plan() {
    const M = A.modules, E = M.elip, w = week(), weak = E.weakest();
    const dayN = Math.max(0, A.daysBetween(PREP_START, A.today()));
    const rc = M.review.counts(), fam = M.faults.nextFamily();
    const skills = [
      { name: 'My mistakes', icon: fam.icon, sub: fam.title, min: 6, run: d => E.wrapA(o => M.faults.family(fam, o), 'fautes')({ onDone: d }) },
      { name: 'C1 grammar', icon: '📐', sub: M.learn.nextGrammar().t, min: 8, run: d => E.wrapA(M.learn.grammar, 'grammaire')({ onDone: d }) },
      { name: 'APA citations', icon: '📚', sub: 'in-text, et al., references', min: 5, run: d => E.skillQuiz('apa', { onDone: d }) },
      { name: 'Paraphrasing without plagiarism', icon: '🔄', sub: 'choose, then write', min: 10, run: d => E.paraphrase({ onDone: d }) },
      { name: 'Academic register', icon: '🎩', sub: 'get → obtain, hedging', min: 5, run: d => E.skillQuiz('register', { onDone: d }) },
      { name: 'Academic vocabulary', icon: '📗', sub: 'set ' + ((A.S.seen.vocabLot || 0) + 1) + ': 8 words + quiz', min: 8, run: d => E.wrapA(M.learn.vocab, 'vocab')({ onDone: d }) }
    ];
    const skill = skills[dayN % skills.length];
    const input = (weak === 'L' || (dayN % 2 && weak !== 'R'))
      ? { name: 'Lecture', short: 'Listening', icon: '🎧', sub: 'heard once + notes + 5 questions', min: 10, run: d => E.lecture({ onDone: d }) }
      : { name: 'Analytical reading', short: 'Reading', icon: '📖', sub: 'academic text + 8 questions (TOEFL/IELTS)', min: 15, run: d => E.reading({ onDone: d }) };
    const prodList = w <= 4
      ? [['Argumentative paragraph', '📝', '15 min · 150 words', 15, d => E.essay({ para: true, onDone: d })], ['Academic discussion', '💬', 'build on a classmate\'s idea', 6, d => E.discussion({ onDone: d })]]
      : w <= 8
        ? [['Argumentative essay', '📝', '5 min planning + 40 min · 300 words', 45, d => E.essay({ onDone: d })], ['Academic discussion', '💬', 'building on', 6, d => E.discussion({ onDone: d })], ['Integrated essay', '🔗', 'reading + lecture (CAEL/TOEFL)', 30, d => E.integrated({ onDone: d })]]
        : [['Integrated essay', '🔗', 'reading + lecture', 30, d => E.integrated({ onDone: d })], ['Mini-presentation', '🎤', '2 min preparation + 3 min', 7, d => E.presentation({ onDone: d })], ['Argumentative essay', '📝', '45 min', 45, d => E.essay({ onDone: d })]];
    let pr = prodList[dayN % prodList.length];
    if (weak === 'S') pr = prodList.find(x => /Discussion|presentation/i.test(x[0])) || pr;
    if (weak === 'W') pr = prodList.find(x => /essay|paragraph/i.test(x[0])) || pr;
    return [
      { id: 'rev', icon: '🔁', name: 'Review', short: 'Review', sub: rc.total ? rc.total + ' items due' : 'mini-quiz of your mistakes', min: 5, run: d => M.review.start({ onDone: d }) },
      Object.assign({ id: 'skill', short: 'Skills' }, skill),
      Object.assign({ id: 'input' }, input),
      { id: 'prod', name: pr[0], short: /Discussion|presentation/i.test(pr[0]) ? 'Speaking' : 'Writing', icon: pr[1], sub: pr[2], min: pr[3], run: pr[4] }
    ];
  }
  function isComplete() { const d = A.day(); return plan().every(s => d.done[s.id]); }
  function runStep(s) { s.run(() => { A.markStep(s.id); A.refresh(); }); }

  function render(el) {
    const S = A.S, d = A.day(), steps = plan(), E = A.modules.elip;
    const done = steps.filter(s => d.done[s.id]).length, next = steps.find(s => !d.done[s.id]);
    const toStart = A.daysBetween(A.today(), ELIP.start), toEnd = A.daysBetween(A.today(), ELIP.end);
    const C = 2 * Math.PI * 42, off = C * (1 - done / steps.length), w = week(), P = EPROGRAM[w - 1];
    const mins = steps.filter(s => !d.done[s.id]).reduce((a, s) => a + s.min, 0);
    const mockThisWeek = (S.emocks || []).some(m => A.daysBetween(m.d, A.today()) < 7);
    el.innerHTML = `
      <h1>Today</h1>
      <div class="countdown">${toStart > 0 ? `<b>${toStart} days</b> until ELIP 3 (February 22) · target <b>${ELIP.goal}%</b>` : toEnd >= 0 ? `<b>ELIP 3 in progress</b> · ends April 16 · target <b>${ELIP.goal}%</b>` : '<b>ELIP 3 finished</b>'}<br><small>Week ${w}/12: ${esc(P.f)}</small></div>
      ${!S.profile.placement ? `<button class="card row" id="tPl" style="width:100%"><span class="ic" style="background:var(--green);color:#fff">🧭</span><span class="tx"><b>Start with the placement test</b><small class="muted">≈ 45 min · your starting level in the 5 pillars</small></span><span class="chev">›</span></button>` : ''}
      <div class="card"><div class="hero">
        <div class="ring"><svg width="96" height="96"><circle class="bg" cx="48" cy="48" r="42"/><circle class="fg" cx="48" cy="48" r="42" stroke-dasharray="${C}" stroke-dashoffset="${off}"/></svg><div class="lbl">${done}/${steps.length}</div></div>
        <div><h2 style="margin:0">${next ? (steps.length - done) + ' step' + (steps.length - done > 1 ? 's' : '') + ' today' : 'Plan complete! 🎉'}</h2><p class="muted">${next ? '≈ ' + mins + ' min' : 'Come back tomorrow.'}</p></div></div>
        <div class="steps">${steps.map(s => `<div class="step ${d.done[s.id] ? 'done' : s === next ? 'cur' : ''}"><div class="dot">${d.done[s.id] ? '✓' : s.icon}</div>${esc(s.short || s.name)}</div>`).join('')}</div>
        ${next ? `<button class="btn" id="tGo" style="margin-top:12px">Continue: ${esc(next.name)}</button>` : ''}</div>
      <div class="list">${steps.map((s, k) => `<button class="row" data-k="${k}"><span class="ic" style="background:${d.done[s.id] ? 'var(--green)' : 'var(--fill)'};color:${d.done[s.id] ? '#fff' : 'inherit'}">${d.done[s.id] ? '✓' : s.icon}</span><span class="tx"><b>${esc(s.name)}</b><small class="muted">${esc(s.sub)} · ${s.min} min</small></span><span class="chev">›</span></button>`).join('')}</div>
      ${S.profile.placement && !mockThisWeek ? `<button class="card row" id="tMock" style="width:100%"><span class="ic" style="background:var(--purple);color:#fff">🎓</span><span class="tx"><b>This week's mock exam</b><small class="muted">≈ 90 min · best done at the weekend</small></span><span class="chev">›</span></button>` : ''}
      ${E.dashboard()}
      <div class="card"><h3>This week: ${esc(P.f)}</h3><p class="muted">${esc(P.d)}</p></div>`;
    const b = A.$('#tGo', el); if (b) b.onclick = () => runStep(next);
    const pl = A.$('#tPl', el); if (pl) pl.onclick = () => E.placement();
    const mk = A.$('#tMock', el); if (mk) mk.onclick = () => E.mock();
    A.$$('.row[data-k]', el).forEach(r => r.onclick = () => runStep(steps[+r.dataset.k]));
  }
  A.today = Object.assign(A.today, { plan, isComplete, render, week });
  A.pages.today = render;
})();
