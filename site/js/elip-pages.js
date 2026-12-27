/* Onglets ELIP 3 : Parcours (5 piliers + programme), Examen (placement, examens blancs, infos ELIP), Progrès (niveau en %). */
(function () {
  'use strict';
  const A = App, esc = A.esc;
  const row = (icon, title, sub, attrs, bg) => `<button class="row" ${attrs}><span class="ic" style="background:${bg || 'var(--fill)'}">${icon}</span><span class="tx"><b>${title}</b>${sub ? `<small class="muted">${sub}</small>` : ''}</span><span class="chev">›</span></button>`;
  const close = '<button class="btn sec" style="width:auto;min-height:36px" onclick="App.closeSheet()">Close</button>';
  const lv = p => { const v = A.modules.elip.lvl.get(p); return v == null ? 'not measured yet' : 'level ' + v + '%'; };

  A.pages.path = el => {
    const M = A.modules, E = M.elip, w = A.today.week();
    el.innerHTML = `<h1>Practice</h1>
      <div class="sect">📖 Reading · ${lv('R')}</div><div class="list">
        ${row('📖', 'Analytical reading', EREAD.length + ' academic texts · 8 questions (TOEFL/IELTS)', 'data-a="read"')}
        ${row('✍️', 'Words in context (DET)', 'Fill in the Blanks · 20 s', 'data-a="fib"')}
        ${row('📄', 'Complete the paragraph (DET)', 'Read and Complete · 3 min', 'data-a="rac"')}
        ${row('📑', 'Interactive Reading (DET)', '5 tasks · 7 min 30 s', 'data-a="iread"')}</div>
      <div class="sect">🎧 Listening · ${lv('L')}</div><div class="list">
        ${row('🎧', 'Lecture + notes', ELECT.length + ' lectures · heard once (TOEFL/CAEL)', 'data-a="lect"')}
        ${row('⌨️', 'Dictation (Listen and Type)', 'accuracy: small words, punctuation', 'data-a="ltype"')}
        ${row('💬', 'Conversation (Interactive Listening)', 'complete, respond, summarise', 'data-a="ilisten"')}</div>
      <div class="sect">📝 Writing · ${lv('W')}</div><div class="list">
        ${row('📝', 'Argumentative essay', '5 min planning + 40 min · 300 words (IELTS Task 2)', 'data-a="essay"')}
        ${row('🧱', 'Argumentative paragraph', '15 min · 150 words', 'data-a="para"')}
        ${row('🔗', 'Integrated essay: reading + lecture', '20 min · 220 words (CAEL / TOEFL)', 'data-a="int"')}
        ${row('⌨️', 'Typing speed', '1 minute', 'data-a="typing"')}</div>
      <div class="sect">🎙️ Speaking · ${lv('S')}</div><div class="list">
        ${row('💬', 'Academic discussion', 'build on a classmate\'s idea', 'data-a="disc"')}
        ${row('🎤', 'Mini-presentation', '2 min preparation + 3 min', 'data-a="pres"')}
        ${row('🗣️', 'Argued response (IELTS/DET)', '20 s + 90 s', 'data-a="rts"')}
        ${row('🔁', 'Shadowing', 'listen, repeat, compare', 'data-a="shadow"')}
        ${row('📞', 'Live call', A.ai && A.ai.sample ? 'with Claude' : 'in the Claude version', 'data-a="call"')}</div>
      <div class="sect">🎓 Academic skills · ${lv('A')}</div><div class="list">
        ${row('📘', 'Lesson: APA 7 citations', 'read the course (5 min)', 'data-a="lapa"')}
        ${row('📚', 'APA 7 citations', 'lesson + questions', 'data-a="apa"')}
        ${row('📘', 'Lesson: paraphrasing', 'read the course (5 min)', 'data-a="lpara"')}
        ${row('📘', 'Lesson: academic register', 'read the course (5 min)', 'data-a="lreg"')}
        ${row('🔄', 'Paraphrasing without plagiarism', 'detects copied word groups', 'data-a="paraph"')}
        ${row('🎩', 'Academic register', 'get → obtain, hedging, no contractions', 'data-a="reg"')}
        ${row('📐', 'C1 grammar', GRAMMAR.length + ' lessons', 'data-a="gram"')}
        ${row('📗', 'Academic vocabulary', VOCAB.length + ' words', 'data-a="voc"')}
        ${row('🎯', 'My mistakes (from your own writing)', FAULTS.length + ' types', 'data-a="faults"')}
        ${row('🔗', 'Key collocations', '', 'data-a="col"')}</div>
      <div class="sect">Programme · week ${w}/12 until February 22</div>
      <div class="list">${EPROGRAM.map(p => `<div class="row" style="${p.w === w ? 'background:color-mix(in srgb,var(--accent) 10%,var(--card))' : ''}"><span class="ic" style="background:${p.w < w ? 'var(--green)' : p.w === w ? 'var(--accent)' : 'var(--fill)'};color:${p.w <= w ? '#fff' : 'inherit'}">${p.w < w ? '✓' : p.w}</span><span class="tx"><b>${esc(p.f)}</b><small class="muted">${esc(p.d)}</small></span></div>`).join('')}</div>`;
    const E2 = E, wA = E.wrapA;
    const act = {
      read: () => E.reading(), fib: () => M.ctest.fib(), rac: () => M.ctest.rac({ n: 1 }), iread: () => M.ireading.run(),
      lect: () => E.lecture(), ltype: () => M.listening.listenType(), ilisten: () => M.listening.interactive(),
      essay: () => E.essay(), para: () => E.essay({ para: true }), int: () => E.integrated(), typing: () => M.writing.typing(),
      disc: () => E.discussion(), pres: () => E.presentation(), rts: () => M.speaking.readThenSpeak(), shadow: () => M.speaking.shadowing(), call: () => M.extras.call(),
      apa: () => E.skillQuiz('apa'), lapa: () => E.lesson('apa'), lpara: () => E.lesson('paraphrase'), lreg: () => E.lesson('register'), paraph: () => E.paraphrase(), reg: () => E.skillQuiz('register'),
      gram: () => wA(M.learn.grammar, 'grammaire')({}), voc: () => M.learn.vocabList(), faults: faultsPick, col: () => M.lessons.collocs()
    };
    A.$$('[data-a]', el).forEach(b => b.onclick = act[b.dataset.a]);
  };
  function faultsPick() {
    A.sheet(`<div class="shd"><h2>🎯 My mistakes</h2>${close}</div><div class="list">${FAULTS.map((f, k) => { const s = A.modules.faults.familyScore(f); return row(f.icon, esc(f.title), `${s.seen}/${s.n} seen${s.lap ? ' · ' + s.lap + ' missed' : ''}`, 'data-f="' + k + '"'); }).join('')}${row('🎲', 'Mix of all my mistakes', '', 'data-f="mix"')}</div>`,
      b => A.$$('[data-f]', b).forEach(x => x.onclick = () => { A.closeSheet(); const wA = A.modules.elip.wrapA; if (x.dataset.f === 'mix') wA(A.modules.faults.mixed, 'fautes')({}); else wA(o => A.modules.faults.family(FAULTS[+x.dataset.f], o), 'fautes')({}); }));
  }

  A.pages.exam = el => {
    const E = A.modules.elip, S = A.S;
    el.innerHTML = `<h1>Exams</h1>
      <div class="list">${row('🧭', 'Placement test', '≈ 45 min · starting level' + (S.profile.placement ? ' · taken on ' + S.profile.placement.d : ''), 'data-a="pl"', 'var(--green);color:#fff')}
        ${row('🎓', 'ELIP mock exam', '≈ 90 min · reading, lecture, integrated essay, discussion, skills', 'data-a="mock"', 'var(--purple);color:#fff')}</div>
      ${(S.emocks || []).length ? `<div class="sect">My mock exams</div><div class="list">${S.emocks.slice().reverse().map(m => `<div class="row"><span class="tx"><b style="color:${E.col(m.r.o)}">${m.r.o ?? '—'} %</b><small class="muted">${m.d} · R ${m.r.R ?? '—'} · L ${m.r.L ?? '—'} · W ${m.r.W ?? '—'} · S ${m.r.S ?? '—'} · A ${m.r.A ?? '—'}</small></span></div>`).join('')}</div>` : ''}
      <div class="sect">ELIP 3 · what you need to know</div>
      <div class="card"><p><b>Classes:</b> February 22 → April 16, 2027, in person, 20 hours a week for 8 weeks.</p>
        <p><b>Pass:</b> a final grade of 75% (the official requirement for master's programs). <b>Your target: 85%.</b></p>
        <p><b>Safety net:</b> with 70–74%, a 3-week "ELIP 3 Upgrade" lets you earn up to 10% more.</p>
        <p class="muted">The exact grade breakdown (essays, presentations, exams) is not public: ask for the course syllabus on the first day.</p></div>
      <details open><summary>🎯 What you will be assessed on (ELIP 3 learning outcomes)</summary>${ELIP.outcomes.map(o => `<p><b>${esc(o[0])} :</b> ${esc(o[1])}</p>`).join('')}</details>
      <details><summary>📝 Writing rubric used in the app</summary>${ERUBRIC.writing.map(r => `<p><b>${esc(r[0])}</b> (${r[1]} %) : ${esc(r[2])}</p>`).join('')}</details>
      <details><summary>🎙️ Speaking rubric used in the app</summary>${ERUBRIC.speaking.map(r => `<p><b>${esc(r[0])}</b> (${r[1]} %) : ${esc(r[2])}</p>`).join('')}</details>
      <details><summary>✅ Before you leave for Windsor</summary><div class="card">${[['fees', 'ELIP fees paid in full (admission depends on it)'], ['visa', 'Study permit / visa'], ['flight', 'Plane ticket (arrive before February 22)'], ['house', 'Accommodation in Windsor'], ['ins', 'Health insurance'], ['laptop', 'Laptop ready for classes']].map(c => `<label class="check"><input type="checkbox" data-c="${c[0]}" ${S.checklist[c[0]] ? 'checked' : ''}><span>${esc(c[1])}</span></label>`).join('')}</div></details>
      <p class="muted">Sources: University of Windsor (ELIP, Graduate Studies), your ELIP Winter 2027 acceptance letter.</p>`;
    A.$('[data-a="pl"]', el).onclick = () => E.placement();
    A.$('[data-a="mock"]', el).onclick = () => E.mock();
    A.$$('[data-c]', el).forEach(c => c.onchange = () => { S.checklist[c.dataset.c] = c.checked; A.save(); });
  };

  A.pages.progress = el => {
    const E = A.modules.elip, S = A.S, days = [];
    for (let i = 27; i >= 0; i--) days.push(A.addDays(A.today(), -i));
    const line = (p, c) => { const pts = days.map((d, i) => { const a = ((S.lvl || {})[p] || []).filter(x => x.d === d); return a.length ? [i * 10.7 + 4, 58 - a.reduce((s, x) => s + x.p, 0) / a.length * .52] : null; }).filter(Boolean); return `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${pts.map(x => x.join(',')).join(' ')}"/>${pts.map(x => `<circle cx="${x[0]}" cy="${x[1]}" r="3" fill="${c}"/>`).join('')}`; };
    const cats = A.topErrors(10), last = S.errors.slice(-40).reverse();
    el.innerHTML = `<h1>Progress</h1>${E.dashboard()}
      <div class="card"><h3>Trend (4 weeks)</h3><svg viewBox="0 0 300 62" style="width:100%"><line x1="0" x2="300" y1="${58 - 75 * .52}" y2="${58 - 75 * .52}" stroke="var(--red)" stroke-dasharray="4 3"/><line x1="0" x2="300" y1="${58 - 85 * .52}" y2="${58 - 85 * .52}" stroke="var(--green)" stroke-dasharray="4 3"/>
        ${line('R', '#007aff')}${line('L', '#af52de')}${line('W', '#ff9500')}${line('S', '#34c759')}${line('A', '#5ac8fa')}</svg>
        <p class="muted"><span style="color:#007aff">● Reading</span> <span style="color:#af52de">● Listening</span> <span style="color:#ff9500">● Writing</span> <span style="color:#34c759">● Speaking</span> <span style="color:#5ac8fa">● Skills</span></p></div>
      <div class="kpis"><div class="kpi"><b>🔥 ${S.streak.last >= A.addDays(A.today(), -1) ? S.streak.n : 0}</b><small class="muted">streak</small></div><div class="kpi"><b>${S.points}</b><small class="muted">points</small></div><div class="kpi"><b>${S.errors.length}</b><small class="muted">mistakes logged</small></div></div>
      <div class="sect">My mistakes by type</div>
      <div class="card">${cats.length ? cats.map(([c, n]) => `<div style="display:flex;justify-content:space-between"><span>${(A.CATS[c] || ['', '•'])[1]} ${esc((A.CATS[c] || [c])[0])}</span><b>${n}</b></div><div class="bar"><i style="width:${n / cats[0][1] * 100}%;background:var(--red)"></i></div>`).join('') : '<p class="muted">No mistakes logged yet.</p>'}</div>
      <div class="sect">Mistake log (latest)</div>
      <div class="list">${last.length ? last.map(e => `<div class="row"><span class="ic" style="background:var(--fill)">${(A.CATS[e.cat] || ['', '•'])[1]}</span><span class="tx"><b><s style="color:var(--red);font-weight:400">${esc(String(e.wrong).slice(0, 80))}</s> → ${esc(String(e.right).slice(0, 80))}</b><small class="muted">${esc((e.ctx || '').slice(0, 100))}</small></span></div>`).join('') : '<div class="row"><span class="tx muted">Empty for now.</span></div>'}</div>`;
  };
})();
