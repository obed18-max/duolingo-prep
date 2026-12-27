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
    const d = A.day(); d.goal = true; d.nodes = (d.nodes || 0) + 1;
    const t = A.today();
    if (A.S.streak.last !== t) {
      A.S.streak.n = (A.S.streak.last === A.addDays(t, -1)) ? A.S.streak.n + 1 : 1;
      A.S.streak.last = t; A.confetti(); A.toast('🔥 Daily goal reached! Streak: ' + A.S.streak.n + ' day' + (A.S.streak.n > 1 ? 's' : ''));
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
      if (k === 'g') GRAMMAR.find(x => x.id === id).q.forEach(q => items.push({ q: q.s, o: q.o, a: q.a, w: q.w }));
      if (k === 'f') { const f = FAULTS.find(x => x.id === id); f.items.forEach(it => { if (f.choice) items.push({ q: it.q, o: it.opts, a: it.a, w: it.why }); else if (it.bad) items.push({ q: 'Which sentence is correct?', o: [fixSentence(it), it.s], a: 0, w: f.title }); }); }
      if (k === 'e') { if (id === 'paraphrase') ESKILL.paraphrase.forEach(p => items.push({ q: 'Best paraphrase of: "' + p.src + '"', o: p.o, a: p.a, w: p.w })); else ESKILL[id === 'apa' ? 'apa' : 'register'].forEach(q => items.push(q)); }
      if (k === 'c') CLESSON[id].q.forEach(q => items.push(q));
    });
    const lot = i % Math.ceil(VOCAB.length / 8), words = VOCAB.slice(lot * 8, lot * 8 + 8);
    A.pick(words, 3).forEach(w => items.push({ q: 'What does "' + w.w + '" mean?', o: [w.d].concat(A.pick(VOCAB.filter(v => v !== w), 3).map(v => v.d)), a: 0, w: w.w + ' = ' + w.d }));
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
        b.innerHTML = `<div class="instr">📘 ${esc(pages[p].h)}</div><div class="lesson">${pages[p].b}</div><p class="muted" style="text-align:center">${p + 1} / ${pages.length}</p>`;
        f.innerHTML = `<div class="btns">${p > 0 ? '<button class="btn sec" id="cB">Back</button>' : ''}<button class="btn" id="cN">${p < pages.length - 1 ? 'Next' : 'Finish the lesson'}</button></div>`;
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
          b.innerHTML = `<div style="text-align:center;margin-top:30px">${A.mascot(pass)}<h2>${pass ? 'Passed!' : 'Not yet'}</h2><div style="font-size:2.6em;font-weight:800;color:${pass ? 'var(--green)' : 'var(--red)'}">${pct}%</div><p class="muted">${ok}/${items.length} correct · you need ${o.pass}% to pass</p></div>
            ${pass ? '' : '<div class="card">Read the lesson again (the GUIDE button on the unit), then try again. Your mistakes will come back in Review.</div>'}`;
          f.innerHTML = `<button class="btn ${pass ? 'green' : ''}" id="qEnd">${pass ? 'Continue' : 'Close'}</button>`;
          A.$('#qEnd').onclick = () => { A.runner.close(true); onDone(pass, pct); };
          return;
        }
        const it = items[i], order = A.shuffle(it.o.map((_, j) => j));
        A.runner.progress(i / items.length);
        b.innerHTML = `<div class="instr">${esc(o.title)} · ${i + 1}/${items.length}</div><div class="card" style="font-size:1.05em"><b>${esc(it.q)}</b></div>${order.map(j => `<button class="choice" data-j="${j}">${esc(it.o[j])}</button>`).join('')}<div id="qF"></div>`;
        f.innerHTML = '';
        A.$$('.choice', b).forEach(x => x.onclick = () => {
          const j = +x.dataset.j, good = j === it.a;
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
    if (node.step === 'quiz') return quizRun(A.shuffle(quizItems(i)).slice(0, 8), { title: 'Quiz', pass: 80 }, (pass, pct) => { M.elip.lvl.add('A', pct, 'quiz'); if (pass) complete(node, pct); A.refresh(); });
    if (node.step === 'exam') {
      const prev = [i - 1, i - 2].filter(x => x >= 0).flatMap(x => A.pick(quizItems(x), 2));
      return quizRun(A.shuffle(A.pick(quizItems(i), 8).concat(prev)).slice(0, 10), { title: 'Unit exam', pass: 75, sec: 480 }, (pass, pct) => { M.elip.lvl.add('A', pct, 'exam'); if (pass) complete(node, pct); A.refresh(); });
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

  /* ---------- Learn page ---------- */
  function weekStickers() {
    const t = new Date(A.today() + 'T12:00'), dow = (t.getDay() + 6) % 7, out = [];
    for (let k = 0; k < 7; k++) {
      const d = A.addDays(A.today(), k - dow), on = !!(A.S.days[d] && A.S.days[d].goal), isT = d === A.today();
      out.push(`<div style="flex:1;text-align:center"><div style="font-size:1.6em;filter:${on ? 'none' : 'grayscale(1) opacity(.35)'};${isT ? 'transform:scale(1.15)' : ''}">🔥</div><small class="muted" style="${isT ? 'font-weight:800;color:var(--accent)' : ''}">${'MTWTFSS'[k]}</small></div>`);
    }
    return out.join('');
  }
  function quests() {
    const d = A.day(), qs = [['⚡', 'Earn 50 XP', Math.min(d.pts, 50), 50], ['📘', 'Complete 2 steps', Math.min(d.nodes || 0, 2), 2], ['🎯', 'Score 90% in a quiz or exam', Object.entries(C().best).some(([id, v]) => v >= 90 && C().done[id] === A.today()) ? 1 : 0, 1]];
    return qs.map(q => `<div style="display:flex;align-items:center;gap:10px;margin:8px 0"><span style="font-size:1.3em">${q[0]}</span><div style="flex:1"><b style="font-size:.9em">${q[1]}</b><div class="bar" style="margin:3px 0"><i style="width:${q[2] / q[3] * 100}%;background:#ffc800"></i></div></div><small class="muted">${q[2]}/${q[3]}</small></div>`).join('');
  }
  function render(el) {
    const all = nodes(), cur = current(), S = A.S, toStart = A.daysBetween(A.today(), ELIP.start);
    const streak = S.streak.last >= A.addDays(A.today(), -1) ? S.streak.n : 0;
    let html = `<h1>Learn</h1>
      <div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>🔥 ${streak} day streak</b><small class="muted">${A.day().goal ? '✓ Today\'s sticker is lit' : 'Complete 1 step to light today\'s sticker'}</small></div><div style="display:flex;margin-top:8px">${weekStickers()}</div></div>
      <div class="card"><b>Daily quests</b>${quests()}</div>
      <div class="countdown">${toStart > 0 ? `<b>${toStart} days</b> until ELIP 3 (February 22) · target <b>${ELIP.goal}%</b>` : '<b>ELIP 3</b> · target <b>' + ELIP.goal + '%</b>'}</div>`;
    CLEVELS.forEach(L => {
      html += `<div class="sect" style="margin-top:26px">LEVEL ${L.n} · ${esc(L.t.toUpperCase())} · ${esc(L.style)} · ${esc(L.weeks)}</div>`;
      CUNITS.forEach((u, i) => {
        if (u.lv !== L.n) return;
        const un = all.filter(n => n.unit === i && n.step !== 'test');
        html += `<div style="background:${L.color};color:#fff;border-radius:16px;padding:14px 16px;margin:16px 0 6px;display:flex;justify-content:space-between;align-items:center">
          <div><small style="opacity:.85;font-weight:700">LEVEL ${L.n}, UNIT ${i + 1}</small><div style="font-weight:800;font-size:1.1em">${esc(u.t)}</div></div>
          <button class="btn" data-guide="${i}" style="width:auto;min-height:40px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.5)">📘 GUIDE</button></div>`;
        html += '<div style="position:relative;padding:34px 0 10px">';
        un.forEach((n, k) => {
          const d = isDone(n.id), isCur = cur && cur.id === n.id, off = [0, 60, 90, 60, 0][k] - 45;
          html += `<div style="display:flex;justify-content:center;margin:10px 0"><div style="transform:translateX(${off}px);text-align:center;position:relative">
            ${isCur ? `<div class="startbub" style="color:${L.color}">START</div>` : ''}
            <button class="node" data-node="${n.id}" aria-label="${esc(n.name)}" style="background:${d || isCur ? L.color : 'var(--fill)'};box-shadow:0 6px 0 ${d || isCur ? 'rgba(0,0,0,.2)' : 'rgba(0,0,0,.08)'};${isCur ? 'outline:6px solid ' + L.color + '33' : ''}">${d ? '✓' : (isCur || unlocked(n.id)) ? n.icon : '🔒'}</button>
            <div style="font-size:.75em;font-weight:700;margin-top:6px;color:${d || isCur ? 'inherit' : 'var(--text2)'}">${n.name}${C().best[n.id] != null ? ' · ' + C().best[n.id] + '%' : ''}</div></div></div>`;
        });
        html += '</div>';
        const t = all.find(n => n.unit === i && n.step === 'test');
        if (t) { const d = isDone(t.id), isCur = cur && cur.id === t.id; html += `<div style="text-align:center;margin:14px 0 24px">${isCur ? `<div class="startbub" style="color:${L.color};position:relative;left:auto;transform:none;display:inline-block;margin-bottom:6px">START</div><br>` : ''}<button class="node" data-node="${t.id}" style="width:84px;height:84px;font-size:2em;background:${d || isCur ? '#ffc800' : 'var(--fill)'};box-shadow:0 6px 0 rgba(0,0,0,.15)">${d ? '👑' : isCur ? '👑' : '🔒'}</button><div style="font-weight:800;margin-top:6px">${esc(t.name)}<br><small class="muted">${esc(L.style)}</small></div></div>`; }
      });
    });
    el.innerHTML = html;
    A.$$('[data-node]', el).forEach(b => b.onclick = () => open(all.find(n => n.id === b.dataset.node)));
    A.$$('[data-guide]', el).forEach(b => b.onclick = () => guide(+b.dataset.guide));
    const c = A.$('.startbub', el); if (c) setTimeout(() => c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
  }

  M.course = { render, nodes, open, current, complete, lessonPages, quizItems, guide };
  A.pages.today = render;
})();
