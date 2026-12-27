/* Learn tab: a Duolingo-style path. Each unit = Lesson → Exercises → Practice → Quiz → Unit exam.
   A level test closes each level. A daily sticker lights up when you complete at least one step. */
(function () {
  'use strict';
  const A = App, esc = A.esc, M = A.modules;
  const STEPS = [['lesson', '📘', 'Lesson', 10], ['ex', '✏️', 'Exercises', 15], ['pr', '🏋️', 'Practice', 20], ['quiz', '❓', 'Quiz', 15], ['exam', '🏆', 'Unit exam', 25]];
  const C = () => A.S.course || (A.S.course = { done: {}, best: {} });

  /* ---------- order of all nodes ---------- */
  function nodes() {
    const out = [];
    CUNITS.forEach((u, i) => {
      STEPS.forEach(s => out.push({ id: 'u' + (i + 1) + ':' + s[0], unit: i, step: s[0], icon: s[1], name: s[2], xp: s[3] }));
      if ((i + 1) % 6 === 0) out.push({ id: 'lv' + u.lv + ':test', unit: i, step: 'test', icon: '👑', name: 'Level ' + u.lv + ' test', xp: 50 });
    });
    return out;
  }
  const isDone = id => !!C().done[id];
  function current() { return nodes().find(n => !isDone(n.id)); }
  function unlocked(id) { const all = nodes(); const k = all.findIndex(n => n.id === id); return all.slice(0, k).every(n => isDone(n.id)); }

  /* ---------- streak & daily goal ---------- */
  function complete(node, pct) {
    const c = C();
    if (pct != null) c.best[node.id] = Math.max(pct, c.best[node.id] || 0);
    const first = !c.done[node.id];
    c.done[node.id] = c.done[node.id] || A.today();
    A.addPoints(node.xp + (pct >= 90 ? 5 : 0));
    const rc = A.S.recent || (A.S.recent = []); rc.push({ d: A.today(), t: Date.now(), id: node.id, n: node.name, u: CUNITS[node.unit].t, p: pct == null ? null : pct, xp: node.xp }); if (rc.length > 60) rc.shift();
    const d = A.day(); d.goal = true; d.nodes = (d.nodes || 0) + 1;
    const t = A.today();
    if (A.S.streak.last !== t) {
      A.S.streak.n = (A.S.streak.last === A.addDays(t, -1)) ? A.S.streak.n + 1 : 1;
      A.S.streak.last = t; A.S.streak.best = Math.max(A.S.streak.best || 0, A.S.streak.n); A.confetti(); A.toast('🔥 Daily goal reached! Streak: ' + A.S.streak.n + ' day' + (A.S.streak.n > 1 ? 's' : ''));
    } else if (first) A.toast('+' + node.xp + ' XP');
    A.save();
  }

  /* ---------- lesson content ---------- */
  function lessonPages(u, i) {
    const pages = [];
    CUNITS[i].lesson.forEach(spec => {
      const [k, id] = spec.split(':');
      if (k === 'g') { const g = GRAMMAR.find(x => x.id === id); pages.push({ h: g.t, b: `<p>${g.expl}</p><div class="card" style="border-left:4px solid var(--red)"><b>Common traps</b><br>${esc(g.trap)}</div><p><b>Examples</b></p>${g.ex.map(e => `<div class="card"><button class="icbtn" data-say="${esc(e)}" style="background:var(--fill);display:inline-grid;min-height:34px;min-width:34px">▶</button> ${esc(e)}</div>`).join('')}` }); }
      if (k === 'f') { const f = FAULTS.find(x => x.id === id); pages.push({ h: f.title, b: `<p>${f.rule}</p>${f.ex ? `<table><tr><th>✕ Wrong</th><th>✓ Right</th></tr>${f.ex.map(e => `<tr><td style="color:var(--red)">${esc(e[0])}</td><td style="color:var(--green);font-weight:600">${esc(e[1])}</td></tr>`).join('')}</table>` : ''}` }); }
      if (k === 'e') ELESSON[id].pages.forEach(p => pages.push(p));
      if (k === 'c') CLESSON[id].pages.forEach(p => pages.push(p));
    });
    const lot = i % Math.ceil(VOCAB.length / 8), words = VOCAB.slice(lot * 8, lot * 8 + 8);
    pages.push({ h: 'New words', b: `<p>Learn these 8 academic words. Tap ▶ to hear them.</p>${words.map(w => `<div class="card"><button class="icbtn" data-say="${esc(w.w)}" style="background:var(--fill);display:inline-grid;min-height:34px;min-width:34px">▶</button> <b>${esc(w.w)}</b>: ${esc(w.d)}<br><small class="muted"><i>${esc(w.ex)}</i> · French: ${esc(w.fr)}</small></div>`).join('')}` });
    return pages;
  }
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-say]'); if (t) A.speak(t.dataset.say); });

  /* ---------- quiz items ---------- */
  function fixSentence(it) {
    if (it.ok) return it.ok;
    const strip = w => w.replace(/[^A-Za-z'’]/g, '');
    return it.s.split(' ').map(t => strip(t) === strip(it.bad) ? t.replace(strip(it.bad), it.fix) : t).join(' ');
  }
  function quizItems(i) {
    const items = [];
    CUNITS[i].lesson.forEach(spec => {
      const [k, id] = spec.split(':');
      if (k === 'g') GRAMMAR.find(x => x.id === id).q.forEach(q => items.push({ q: q.s, o: q.o, a: q.a, w: q.w, c: 'grammar' }));
      if (k === 'f') { const f = FAULTS.find(x => x.id === id); f.items.forEach(it => { if (f.choice) items.push({ q: it.q, o: it.opts, a: it.a, w: it.why, c: 'grammar' }); else if (it.bad) items.push({ q: 'Which sentence is correct?', o: [fixSentence(it), it.s], a: 0, w: f.title, c: 'grammar' }); }); }
      if (k === 'e') { if (id === 'paraphrase') ESKILL.paraphrase.forEach(p => items.push({ q: 'Best paraphrase of: "' + p.src + '"', o: p.o, a: p.a, w: p.w })); else ESKILL[id === 'apa' ? 'apa' : 'register'].forEach(q => items.push(Object.assign({ c: id === 'apa' ? 'apa' : 'vocab' }, q))); }
      if (k === 'c') CLESSON[id].q.forEach(q => items.push(q));
    });
    const lot = i % Math.ceil(VOCAB.length / 8), words = VOCAB.slice(lot * 8, lot * 8 + 8);
    A.pick(words, 3).forEach(w => items.push({ q: 'What does "' + w.w + '" mean?', o: [w.d].concat(A.pick(VOCAB.filter(v => v !== w), 3).map(v => v.d)), a: 0, w: w.w + ' = ' + w.d, c: 'vocab' }));
    return items;
  }

  /* ---------- screens ---------- */
  function lessonRun(i, onDone) {
    const pages = lessonPages(CUNITS[i], i); let p = 0;
    A.runner.open({
      dirty: () => p > 0 && p < pages.length,
      render(b, f) {
        A.runner.timer(null);
        if (p >= pages.length) { A.runner.close(true); return onDone(); }
        A.runner.progress(p / pages.length);
        b.innerHTML = `<div class="qnum">Unit ${i + 1} · ${esc(CUNITS[i].t)} · Lesson ${p + 1} of ${pages.length}</div>${p === 0 ? `<div class="card soft" style="margin-top:10px"><b>Learning objectives</b><ul style="margin:6px 0 0;padding-left:18px">${objectives(i).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}<div class="lhead"><span class="ic">${A.icon('book')}</span><h2 style="margin:0">${esc(pages[p].h)}</h2></div><div class="lesson">${pages[p].b}</div>${p === pages.length - 1 ? `<div class="keyt"><b>Key takeaways</b><ul style="margin:6px 0 0;padding-left:18px">${pages.slice(0, -1).map(x => `<li>${esc(x.h)}</li>`).join('')}<li>8 new academic words</li></ul></div>` : ''}`;
        f.innerHTML = `<div class="btns">${p > 0 ? '<button class="btn sec" id="cB">Back</button>' : ''}<button class="btn" id="cN">${p < pages.length - 1 ? 'Next' : 'Finish and continue to exercises'}</button></div>`;
        A.$('#cN').onclick = () => { p++; this.render(b, f); A.$('#rBody').scrollTop = 0; };
        if (A.$('#cB')) A.$('#cB').onclick = () => { p--; this.render(b, f); };
      }
    });
  }
  function quizRun(items, o, onDone) {
    let i = 0, ok = 0;
    A.runner.open({
      dirty: () => i > 0 && i < items.length,
      render(b, f) {
        if (i >= items.length) {
          A.runner.timer(null); A.runner.progress(1);
          const pct = Math.round(ok / items.length * 100), pass = pct >= o.pass;
          if (!this._st) { this._st = 1; const by = {}; items.forEach(x => { if (x.c && x._r != null) { (by[x.c] = by[x.c] || [0, 0])[0] += x._r; by[x.c][1]++; } }); Object.entries(by).forEach(([c, v]) => A.skillAdd && A.skillAdd(c, v[0] / v[1] * 100)); }
          const wrong = items.filter(x => x._r === 0);
          b.innerHTML = `<div style="text-align:center;margin-top:30px">${A.mascot(pass)}<h2>${pass ? 'Passed!' : 'Not yet'}</h2><div style="font-size:2.6em;font-weight:800;color:${pass ? 'var(--green)' : 'var(--red)'}">${pct}%</div><p class="muted">${ok}/${items.length} correct · you need ${o.pass}% to pass</p></div>
            ${pass ? '' : '<div class="card soft">Read the lesson again (the Guide button on the unit), then try again. Your mistakes will come back in Review.</div>'}
            ${wrong.length ? `<details><summary>Review incorrect answers (${wrong.length})</summary>${wrong.map(x => `<div class="corr"><b>${esc(x.q)}</b><span><s>${esc(x.o[x._j])}</s> → <ins>${esc(x.o[x.a])}</ins></span>${x.w ? `<small class="muted">${esc(x.w)}</small>` : ''}</div>`).join('')}</details>` : ''}`;
          f.innerHTML = `<button class="btn ${pass ? 'green' : ''}" id="qEnd">${pass ? 'Continue' : 'Close'}</button>`;
          A.$('#qEnd').onclick = () => { A.runner.close(true); onDone(pass, pct); };
          return;
        }
        const it = items[i], order = A.shuffle(it.o.map((_, j) => j));
        A.runner.progress(i / items.length);
        b.innerHTML = `<div class="qnum">${esc(o.title)} · Question ${i + 1} of ${items.length}</div><div class="card" style="font-size:1.05em;margin-top:10px"><b>${esc(it.q)}</b></div><div>${order.map(j => `<button class="choice" data-j="${j}">${esc(it.o[j])}</button>`).join('')}</div><div id="qF"></div>`;
        f.innerHTML = '';
        A.$$('.choice', b).forEach(x => x.onclick = () => {
          const j = +x.dataset.j, good = j === it.a; it._r = good ? 1 : 0; it._j = j;
          A.$$('.choice', b).forEach(c => { c.disabled = true; if (+c.dataset.j === it.a) c.classList.add('ok'); }); if (!good) x.classList.add('ko');
          if (good) { ok++; A.beep(true); } else { A.beep(false); A.logError({ cat: 'grammaire', src: 'course', wrong: it.o[j], right: it.o[it.a], ctx: it.q, why: it.w || '' }); }
          A.$('#qF').innerHTML = it.w ? `<div class="fb ${good ? 'ok' : 'ko'}"><p>${good ? '✓ ' : '✕ '}${esc(it.w)}</p></div>` : '';
          f.innerHTML = '<button class="btn" id="qN">Continue</button>'; A.$('#qN').onclick = () => { i++; this.render(b, f); };
        });
      }
    });
    if (o.sec) A.runner.timer(o.sec, () => { i = items.length; A.runner.active && A.runner.active.render(A.$('#rBody'), A.$('#rFoot')); });
  }
  function chain(fns, done) { const go = k => k >= fns.length ? done() : fns[k](() => setTimeout(() => go(k + 1), 80)); go(0); }
  const EX = {
    fib: d => M.ctest.fib({ n: 6, onDone: d }), rac: d => M.ctest.rac({ n: 1, onDone: d }), rs: d => M.cognates.readSelect({ n: 10, onDone: d }),
    ltype: d => M.listening.listenType({ n: 4, onDone: d }), iread: d => M.ireading.run({ onDone: d }), ilisten: d => M.listening.interactive({ onDone: d }),
    read: d => M.elip.reading({ onDone: d }), lect: d => M.elip.lecture({ onDone: d }), paraph: d => M.elip.paraphrase({ onDone: d }),
    apa: d => M.elip.skillQuiz('apa', { noLesson: true, onDone: d }), reg: d => M.elip.skillQuiz('register', { noLesson: true, onDone: d }),
    wphoto: d => M.writing.photo({ onDone: d }), sphoto: d => M.speaking.photo({ onDone: d }), rts: d => M.speaking.readThenSpeak({ onDone: d }),
    wsample: d => M.writing.sample({ onDone: d }), iwrite: d => M.writing.interactive({ onDone: d }), ispeak: d => M.speaking.interactive({ onDone: d }),
    para: d => M.elip.essay({ para: true, onDone: d }), essay: d => M.elip.essay({ onDone: d }), int: d => M.elip.integrated({ onDone: d }),
    disc: d => M.elip.discussion({ onDone: d }), pres: d => M.elip.presentation({ onDone: d })
  };
  const EXNAME = { fib: 'Fill in the Blanks', rac: 'Read and Complete', rs: 'Read and Select', ltype: 'Listen and Type', iread: 'Interactive Reading', ilisten: 'Interactive Listening', read: 'Analytical reading', lect: 'Lecture', paraph: 'Paraphrasing', apa: 'APA questions', reg: 'Register questions', wphoto: 'Write About the Photo', sphoto: 'Speak About the Photo', rts: 'Read, Then Speak', wsample: 'Writing Sample', iwrite: 'Interactive Writing', ispeak: 'Interactive Speaking', para: 'Argumentative paragraph', essay: 'Argumentative essay', int: 'Integrated essay', disc: 'Academic discussion', pres: 'Mini-presentation' };
  const LEVELTEST = {
    1: ['rs', 'fib', 'rac', 'ltype', 'wphoto', 'sphoto'],
    2: ['read', 'lect', 'para', 'disc'],
    3: ['read', 'lect', 'int', 'pres'],
    4: ['read', 'lect', 'int', 'disc', 'apa']
  };

  function open(node) {
    if (!unlocked(node.id)) { A.toast('🔒 Finish the steps before this one first'); return; }
    const i = node.unit, done = () => { complete(node); A.refresh(); };
    if (node.step === 'lesson') return lessonRun(i, done);
    if (node.step === 'ex') return chain(CUNITS[i].ex.map(k => EX[k]), done);
    if (node.step === 'pr') return EX[CUNITS[i].pr](done);
    if (node.step === 'quiz') return quizRun(A.shuffle(quizItems(i)).slice(0, 8).map(x => Object.assign({}, x)), { title: 'Quiz', pass: 80 }, (pass, pct) => { M.elip.lvl.add('A', pct, 'quiz'); if (pass) complete(node, pct); A.refresh(); });
    if (node.step === 'exam') {
      const prev = [i - 1, i - 2].filter(x => x >= 0).flatMap(x => A.pick(quizItems(x), 2));
      return quizRun(A.shuffle(A.pick(quizItems(i), 8).concat(prev)).slice(0, 10).map(x => Object.assign({}, x)), { title: 'Unit exam', pass: 75, sec: 480 }, (pass, pct) => { M.elip.lvl.add('A', pct, 'exam'); if (pass) complete(node, pct); A.refresh(); });
    }
    if (node.step === 'test') {
      const lv = CUNITS[i].lv;
      A.ask('Level ' + lv + ' test (' + CLEVELS[lv - 1].style + '): ' + LEVELTEST[lv].map(k => EXNAME[k]).join(', ') + '. Find a quiet place. Start?', 'Start').then(ok => { if (ok) chain(LEVELTEST[lv].map(k => EX[k]), () => { complete(node); A.refresh(); A.toast('👑 Level ' + lv + ' complete!'); }); });
    }
  }
  function guide(i) {
    const pages = lessonPages(CUNITS[i], i);
    A.sheet(`<div class="shd"><h2>📘 Unit ${i + 1} guide</h2><button class="btn sec" style="width:auto;min-height:36px" onclick="App.closeSheet()">Close</button></div>${pages.map(p => `<h3>${esc(p.h)}</h3><div class="lesson">${p.b}</div>`).join('')}`);
  }

  /* ---------- Learn page (structured course) ---------- */
  const MIN = { lesson: 8, ex: 12, pr: 15, quiz: 6, exam: 10, test: 35 };
  const ICO = { lesson: 'book', ex: 'pen', pr: 'dumbbell', quiz: 'list', exam: 'clipboard', test: 'crown' };
  const DESC = { lesson: 'Rules, examples, common mistakes, 8 new words', quiz: '8 questions · pass mark 80%', exam: 'Timed (8 min) · includes earlier units · pass mark 75%' };
  function objectives(i) {
    const u = CUNITS[i], heads = lessonPages(u, i).slice(0, -1).map(p => p.h.replace(/^\d+\.\s*/, ''));
    return heads.slice(0, 3).concat(['Practise with ' + u.ex.map(k => EXNAME[k]).join(' and '), 'Apply it in: ' + EXNAME[u.pr]]);
  }
  function unitStats(i) {
    const ns = nodes().filter(n => n.unit === i && n.step !== 'test'), d = ns.filter(n => isDone(n.id)).length;
    return { ns, d, pct: Math.round(d / ns.length * 100), min: ns.reduce((a, n) => a + MIN[n.step], 0), xp: ns.reduce((a, n) => a + n.xp, 0) };
  }
  function actDesc(n) {
    const u = CUNITS[n.unit];
    if (n.step === 'ex') return u.ex.map(k => EXNAME[k]).join(' + ');
    if (n.step === 'pr') return EXNAME[u.pr];
    if (n.step === 'test') return LEVELTEST[u.lv].map(k => EXNAME[k]).join(', ');
    return DESC[n.step];
  }
  function actRow(n, cur) {
    const d = isDone(n.id), un = unlocked(n.id), best = C().best[n.id], isNext = cur && cur.id === n.id;
    const cls = d ? 'done' : isNext ? 'next avail' : un ? 'avail' : 'locked';
    const failed = !d && best == null && false;
    const label = d ? (best != null && best < 100 && (n.step === 'quiz' || n.step === 'exam') ? 'Retry' : 'Review') : isNext ? (C().started && C().started[n.id] ? 'Continue' : 'Start') : un ? 'Start' : '';
    return `<div class="act ${cls}${n.step === 'test' ? ' test' : ''}"><span class="ic">${A.icon(d ? 'check' : un ? ICO[n.step] : 'lock')}</span>
      <span class="tx"><b>${esc(n.name)}</b><small>${esc(actDesc(n))}</small><br><small>${A.icon('clock', 'sm')} ${MIN[n.step]} min · ${A.icon('zap', 'sm')} ${n.xp} XP${best != null ? ' · best ' + best + '%' : ''}${d ? ' · completed' : ''}</small></span>
      ${label ? `<button class="btn sm ${isNext ? '' : 'sec'}" data-node="${n.id}">${label}</button>` : `<span class="tag">${A.icon('lock', 'sm')} Locked</span>`}</div>`;
  }
  const open_ = {};
  function render(el) {
    const all = nodes(), cur = current(), done = all.filter(n => isDone(n.id)).length;
    const curUnit = cur ? cur.unit : CUNITS.length - 1;
    let html = `<div class="eyebrow">Your course</div><h1>ELIP 3 Academic English</h1>
      <div class="card"><div class="hero">${A.ring ? A.ring(done / all.length * 100, Math.round(done / all.length * 100) + '%', 'complete', 84) : ''}
        <div style="flex:1"><b>${cur ? 'Next: ' + esc(cur.name) : 'Course complete'}</b><br><small class="muted">${cur ? 'Level ' + CUNITS[cur.unit].lv + ' · Unit ' + (cur.unit + 1) + ' · ' + esc(CUNITS[cur.unit].t) : 'Every unit and level test is done.'}</small>
        ${cur ? `<button class="btn sm" style="margin-top:10px" data-node="${cur.id}">${A.icon('play', 'sm')} Continue learning</button>` : ''}</div></div></div>`;
    CLEVELS.forEach(L => {
      const lu = CUNITS.map((u, i) => i).filter(i => CUNITS[i].lv === L.n);
      const ln = all.filter(n => lu.includes(n.unit)), ld = ln.filter(n => isDone(n.id)).length;
      const locked = !unlocked(ln[0].id);
      html += `<div class="level${locked ? ' locked' : ''}" style="background:linear-gradient(135deg,${L.color},${L.dark})"><div class="eyebrow">Level ${L.n} · ${esc(L.weeks)}</div><h2>${esc(L.t)}</h2><p>${esc(L.style)} · ${lu.length} units + level test</p>
        <div class="bar"><i style="width:${ld / ln.length * 100}%"></i></div><small style="color:rgba(255,255,255,.85)">${ld}/${ln.length} activities${locked ? ' · unlocks after Level ' + (L.n - 1) : ''}</small></div>`;
      lu.forEach(i => {
        const u = CUNITS[i], st = unitStats(i), isCur = i === curUnit && cur && cur.unit === i, isOpen = open_[i] != null ? open_[i] : isCur;
        const status = st.d === st.ns.length ? '<span class="tag green">' + A.icon('check', 'sm') + ' Completed</span>' : st.d ? '<span class="tag blue">In progress</span>' : unlocked(st.ns[0].id) ? '<span class="tag blue">Available</span>' : '<span class="tag">' + A.icon('lock', 'sm') + ' Locked</span>';
        html += `<div class="unit${isOpen ? ' open' : ''}${isCur ? ' cur' : ''}${st.d === st.ns.length ? ' done' : ''}" data-u="${i}">
          <button class="uh" data-tog="${i}" aria-expanded="${isOpen}"><span class="num">${st.d === st.ns.length ? A.icon('check') : i + 1}</span>
            <span class="tx"><b>Unit ${i + 1} · ${esc(u.t)}</b><small>${st.pct}% complete · ${st.min} min · ${st.xp} XP</small><div class="bar"><i style="width:${st.pct}%"></i></div></span>
            ${status}<svg class="i caret" data-ico="chevdown">${A.iconPaths('chevdown')}</svg></button>
          <div class="ub"><div class="obj"><b style="color:var(--text)">You will learn to</b><ul>${objectives(i).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="meta"><button class="btn sm ghost" data-guide="${i}">${A.icon('book', 'sm')} Unit guide</button></div>
            ${st.ns.map(n => actRow(n, cur)).join('')}</div></div>`;
        const t = all.find(n => n.unit === i && n.step === 'test');
        if (t) html += `<div class="unit${cur && cur.id === t.id ? ' cur open' : ' open'}"><div class="ub" style="display:block;border:0">${actRow(t, cur)}</div></div>`;
      });
    });
    el.innerHTML = html;
    A.$$('[data-node]', el).forEach(b => b.onclick = e => { e.stopPropagation(); const n = all.find(x => x.id === b.dataset.node); (C().started || (C().started = {}))[n.id] = 1; open(n); });
    A.$$('[data-guide]', el).forEach(b => b.onclick = () => guide(+b.dataset.guide));
    A.$$('[data-tog]', el).forEach(b => b.onclick = () => { const i = +b.dataset.tog, u = b.parentElement; const o = !u.classList.contains('open'); open_[i] = o; u.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
    const c = A.$('.unit.cur', el); if (c && !render._scrolled) { render._scrolled = 1; setTimeout(() => window.scrollTo({ top: Math.max(0, c.getBoundingClientRect().top + scrollY - 120), behavior: 'smooth' }), 200); }
  }
  function stats() { const all = nodes(); return { all, done: all.filter(n => isDone(n.id)).length, cur: current(), MIN }; }

  M.course = { render, nodes, open, current, complete, lessonPages, quizItems, guide, stats, objectives, isDone, EXNAME };
  A.pages.learn = render;
})();
