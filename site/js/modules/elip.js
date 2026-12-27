/* ELIP 3 Prep — exercices par pilier et niveau en %.
   Piliers : R lecture · L écoute · W écriture · S oral · A compétences académiques.
   Le niveau est une ESTIMATION (grilles de type ELIP), pas une note officielle. */
(function () {
  'use strict';
  const A = App, esc = A.esc, M = A.modules;
  const PIL = { R: ['Reading', '📖'], L: ['Listening', '🎧'], W: ['Writing', '📝'], S: ['Speaking', '🎙️'], A: ['Academic skills', '🎓'] };

  /* ---------- niveau ---------- */
  const lvl = {
    add(p, pct, k) { const L = A.S.lvl || (A.S.lvl = { R: [], L: [], W: [], S: [], A: [] }); L[p].push({ d: A.today(), p: Math.round(Math.max(0, Math.min(100, pct))), k }); if (L[p].length > 200) L[p].shift(); A.save(); },
    get(p) { const a = ((A.S.lvl || {})[p] || []).slice(-8); if (!a.length) return null; let s = 0, w = 0; a.forEach((x, i) => { const wt = (i + 1) * (x.k === 'partiel' ? .4 : 1); s += x.p * wt; w += wt; }); return Math.round(s / w); },
    overall() { const v = Object.keys(PIL).map(p => lvl.get(p)).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; },
    n(p) { return ((A.S.lvl || {})[p] || []).length; },
    hist(p, days = 28) { const lim = A.addDays(A.today(), -days); return ((A.S.lvl || {})[p] || []).filter(x => x.d >= lim); }
  };
  const col = v => v == null ? 'var(--text2)' : v >= ELIP.goal ? 'var(--green)' : v >= ELIP.pass ? 'var(--orange)' : 'var(--red)';
  function gauge(p, label) {
    const v = p ? lvl.get(p) : lvl.overall();
    return `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>${label}</span><b style="color:${col(v)}">${v == null ? '—' : v + '%'}</b></div>
      <div class="bar" style="position:relative;height:12px"><i style="width:${v || 0}%;background:${col(v)}"></i>
      <span style="position:absolute;left:${ELIP.pass}%;top:-3px;bottom:-3px;border-left:2px solid var(--red)"></span><span style="position:absolute;left:${ELIP.goal}%;top:-3px;bottom:-3px;border-left:2px solid var(--green)"></span></div></div>`;
  }
  function dashboard() {
    const o = lvl.overall();
    return `<div class="card"><div style="display:flex;align-items:center;gap:14px"><div style="font-size:2.6em;font-weight:800;color:${col(o)}">${o == null ? '—' : o + '%'}</div>
      <div><b>Estimated ELIP 3 level</b><br><small class="muted">pass ${ELIP.pass}% · target ${ELIP.goal}%</small></div></div>
      ${Object.entries(PIL).map(([k, v]) => gauge(k, v[1] + ' ' + v[0] + (lvl.n(k) ? '' : ' <small class="muted">(not measured yet)</small>'))).join('')}
      <p class="muted" style="font-size:.78em">Red line = 75% (pass) · green line = 85% (your target). Estimated from your last 8 exercises per pillar, using ELIP-style rubrics: your real grade will come from your instructors.</p></div>`;
  }

  /* ---------- utilitaires ---------- */
  const words = t => M.prod.words(t);
  function sayLong(text, onend, voice) {
    const parts = text.match(/[^.!?]+[.!?]+/g) || [text]; let i = 0, stop = false;
    const next = () => { if (stop) return; if (i >= parts.length) return onend && onend(); A.speak(parts[i++].trim(), { rate: A.S.settings.rate, voice, onend: next }); };
    next();
    return { stop() { stop = true; try { speechSynthesis.cancel(); } catch (e) { } } };
  }
  const pick = (arr, key) => M.writing.pickBy(arr, key);
  const nextBtn = (f, label = 'Continue') => new Promise(r => { f.innerHTML = `<button class="btn" id="eN">${label}</button>`; A.$('#eN').onclick = r; });
  function run(steps, opts) { A.runner.open({ dirty: () => true, async render(b, f) { for (let i = 0; i < steps.length; i++) { A.runner.progress(i / steps.length); await steps[i](b, f); } A.runner.close(true); if (opts && opts.onDone) opts.onDone(); } }); }
  const passageHtml = R => R.p.map(x => `<p>${M.learn.tappable(x)}</p>`).join('');

  // Questions à choix (une par écran), retourne le nombre juste
  function askQs(b, f, qs, o) {
    return new Promise(res => {
      let i = 0, ok = 0;
      const show = () => {
        if (i >= qs.length) { if (A.skillAdd && o.src === 'apa' && qs.length) A.skillAdd('apa', ok / qs.length * 100); return res(ok); }
        const q = qs[i], order = q.k === 'tfng' ? [0, 1, 2] : A.shuffle(q.o.map((_, j) => j));
        const qh = `<div class="qnum">${esc(o.title)} · Question ${i + 1} of ${qs.length}</div>${o.reread ? `<details class="qmob"><summary>Show the text again</summary>${o.reread}</details>` : ''}
          ${q.k === 'tfng' ? '<p class="muted">True / False / Not Given (IELTS)</p>' : ''}<div class="card" style="font-size:1.05em"><b>${esc(q.q)}</b></div>
          <div>${order.map(j => `<button class="choice" data-j="${j}">${esc(q.o[j])}</button>`).join('')}</div><div id="qF"></div>`;
        b.innerHTML = o.reread ? `<div class="qsplit"><aside class="qside"><div class="eyebrow" style="margin-bottom:8px">Source</div>${o.reread}</aside><div>${qh}</div></div>` : qh;
        f.innerHTML = '';
        A.$$('.choice', b).forEach(x => x.onclick = () => {
          const j = +x.dataset.j, good = j === q.a;
          A.$$('.choice', b).forEach(c => { c.disabled = true; if (+c.dataset.j === q.a) c.classList.add('ok'); }); if (!good) x.classList.add('ko');
          if (good) { ok++; A.beep(true); A.addPoints(5); } else { A.beep(false); A.logError({ cat: o.cat || 'sens', src: o.src, wrong: q.o[j], right: q.o[q.a], ctx: q.q, why: q.w || '' }); }
          A.$('#qF').innerHTML = q.w ? `<div class="fb ${good ? 'ok' : 'ko'}"><p>${esc(q.w)}</p></div>` : '';
          f.innerHTML = '<button class="btn" id="qN">Continue</button>'; A.$('#qN').onclick = () => { i++; show(); };
        });
      };
      show();
    });
  }
  async function result(b, f, p, pct, title, extra = '') {
    A.runner.timer(null);
    lvl.add(p, pct, 'ex');
    b.innerHTML = `<div style="text-align:center;margin-top:20px">${A.mascot(pct >= ELIP.goal ? true : pct < ELIP.pass ? false : null)}<h2>${esc(title)}</h2>
      <div style="font-size:2.4em;font-weight:800;color:${col(pct)}">${pct}%</div><p class="muted">${pct >= ELIP.goal ? 'Above your 85% target' : pct >= ELIP.pass ? 'Pass level (75%), aim for 85%' : 'Below 75%: let\'s work on this'}</p></div>
      ${gauge(p, PIL[p][1] + ' ' + PIL[p][0] + ' (recent average)')}${extra}`;
    await nextBtn(f, 'Finish');
  }

  /* ---------- LECTURE ---------- */
  function reading(opts = {}) {
    const R = opts.id ? EREAD.find(x => x.id === opts.id) : pick(EREAD, 'eread');
    let t0;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="textsize"><button data-ts="-" aria-label="Smaller text">A−</button><button data-ts="+" aria-label="Bigger text">A+</button></div><div class="instr">${esc(R.t)}</div><div class="card soft muted">Read the whole text (≈ 6 min), then answer 8 questions: main idea, detail, True/False/Not Given, vocabulary, inference, author's purpose. Tap a word to see its translation.</div><div class="passage" style="line-height:1.6">${passageHtml(R)}</div>`;
        f.innerHTML = '<button class="btn" id="go">I have read it: go to the questions</button>'; t0 = Date.now(); A.runner.timer(opts.exam ? 1200 : null); A.$('#go').onclick = r; if (A.textSize) A.textSize(b);
      }),
      async (b, f) => { const ok = await askQs(b, f, R.q, { title: 'Questions', src: 'reading', reread: passageHtml(R) }); R._ok = ok; },
      (b, f) => result(b, f, 'R', Math.round(R._ok / R.q.length * 100), 'Analytical reading', `<p class="muted" style="text-align:center">${R._ok}/${R.q.length} · ${Math.round((Date.now() - t0) / 60000)} min</p>`)
    ], opts);
  }

  /* ---------- ÉCOUTE ---------- */
  function lecture(opts = {}) {
    const L = opts.id ? ELECT.find(x => x.id === opts.id) : pick(ELECT, 'elect');
    let notes = '', player = null;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">🎧 ${esc(L.t)}</div><div class="card muted">Lecture (≈ 1 min 30 s), heard <b>only once</b>, as in class. Take notes: main idea, 3 arguments, examples, the professor's conclusion.</div>
          <button class="btn sec" id="lp">▶ Start the lecture</button><textarea id="ln" placeholder="Your notes…" style="min-height:180px;margin-top:10px" spellcheck="false"></textarea>`;
        f.innerHTML = '<button class="btn" id="go" disabled>Go to the questions</button>';
        A.$('#lp').onclick = () => { A.$('#lp').disabled = true; A.$('#lp').textContent = '🔊 Listening…'; player = sayLong(L.text, () => { A.$('#lp').textContent = '✓ Lecture finished'; A.$('#go').disabled = false; }); setTimeout(() => { if (A.$('#go')) A.$('#go').disabled = false; }, 20000); };
        A.$('#go').onclick = () => { notes = A.$('#ln').value; if (player) player.stop(); r(); };
      }),
      async (b, f) => { L._ok = await askQs(b, f, L.q, { title: 'Questions', src: 'listening', reread: notes ? '<p style="white-space:pre-wrap">' + esc(notes) + '</p>' : '<p class="muted">No notes.</p>' }); },
      async (b, f) => {
        b.innerHTML = `<div class="instr">Transcript</div><div class="card">${M.learn.tappable(L.text)}</div><button class="btn sec" id="rp">▶ Listen again</button>`;
        A.$('#rp').onclick = () => sayLong(L.text); await nextBtn(f, 'See my score');
      },
      (b, f) => result(b, f, 'L', Math.round(L._ok / L.q.length * 100), 'Critical listening')
    ], opts);
  }

  /* ---------- ÉCRITURE : correction ---------- */
  function autoScore(text, kind, target) {
    const n = words(text), paras = text.split(/\n\s*\n/).filter(x => x.trim()).length;
    const len = Math.min(1, n / target);
    const struct = kind === 'para' ? (/^[^.]{10,}\./.test(text.trim()) ? 1 : .6) : paras >= 4 ? 1 : paras === 3 ? .75 : paras === 2 ? .5 : .3;
    const con = M.prod.connectors(text).length, conS = Math.min(1, con / (kind === 'para' ? 3 : 6));
    const faults = M.prod.check(text).length, acc = Math.max(0, 1 - faults / Math.max(1, n / 100) * .15);
    const first = text.split(/\n\s*\n/)[0] || text;
    const thesis = /\b(in my view|i (strongly )?believe|this essay|i (would )?argue|i (partly )?(agree|disagree)|should|in my opinion)\b/i.test(first) ? 1 : .5;
    const src = Math.min(1, ((text.match(/\b(the (reading|lecture|lecturer|author|speaker|professor|passage)|according to|\([A-Z][A-Za-z]+(,| et al\.,)? \d{4}\))/gi) || []).length) / 3);
    const awl = new Set(VOCAB.map(v => v.w.toLowerCase())); const used = new Set((text.toLowerCase().match(/[a-z]+/g) || []).filter(w => awl.has(w)));
    const voc = Math.min(1, used.size / (kind === 'para' ? 3 : 7));
    const c = [(.5 * len + .5 * thesis), struct, acc, voc, kind === 'int' ? src : (.5 + .5 * src)];
    const raw = (30 * c[0] + 20 * c[1] + 25 * c[2] + 15 * c[3] + 10 * c[4]) * (.6 + .4 * len);
    const pct = Math.round(Math.max(25, Math.min(92, raw)));
    return { pct, crit: ERUBRIC.writing.map((r, i) => [r[0], Math.round(c[i] * r[1]), r[1]]), n, faults, con, paras };
  }
  async function aiRubric(kind, prompt, text) {
    if (!(A.ai && A.ai.sample) || !text) return null;
    const rub = (kind === 'oral' ? ERUBRIC.speaking : ERUBRIC.writing).map(r => `${r[0]} (/${r[1]}) : ${r[2]}`).join('\n');
    try {
      return await A.ai.sample.json(`You are an ELIP 3 instructor (University of Windsor, academic English, B2+/C1 level, pass mark 75%). Assess this work by Obed (a French speaker) with this rubric:\n${rub}\nTask: ${prompt}\nResponse${kind === 'oral' ? ' (speech transcript)' : ''}: """${text}"""\nBe demanding and realistic. Respect the task instructions: if the task asks for ONE paragraph, do not penalise the absence of several paragraphs. Never invent sources or references. Write all comments in simple English. Reply ONLY with JSON: {"criteres":[{"nom":"criterion name","note":n,"sur":n,"commentaire":"1 sentence","force":"one strength","faiblesse":"one weakness","conseil":"one practical recommendation"}],"total":integer percentage,"priorite":"the number 1 thing to improve","amelioree":"the same text rewritten at an 85% ELIP 3 level, keeping his ideas","erreurs":[{"faux":"...","juste":"...","type":"grammaire|orthographe|majuscule|pluriel|adj-s|calque|collocation|ponctuation|registre","pourquoi":"short explanation"}]}`, { modelTier: 'default' });
    } catch (e) { return null; }
  }
  async function correctWriting(b, f, o) {
    A.runner.timer(null);
    const auto = autoScore(o.text, o.kind, o.target);
    const rep = M.prod.report(o.text, o.target, { src: 'ecrit' });
    b.innerHTML = `<div class="instr">Feedback</div><div class="card"><p class="muted">${esc(o.q)}</p><p style="white-space:pre-wrap">${esc(o.text) || '<i>(empty)</i>'}</p></div>
      <div id="aiBox"><div class="card"><div class="eyebrow">Automatic estimate</div><h2 style="margin:4px 0 8px">${auto.pct}<small class="muted">/100</small></h2>${auto.crit.map(c => `<div class="crit"><div class="top"><span>${esc(c[0])}</span><span>${c[1]}/${c[2]}</span></div><div class="bar"><i style="width:${c[1] / c[2] * 100}%"></i></div></div>`).join('')}
      <p class="muted">${A.ai && A.ai.sample ? '🤖 Claude is grading with the full rubric…' : 'The Claude version of the app grades with the full rubric (arguments, nuance, sources). Here: length, structure, accuracy, vocabulary, linking words.'}</p></div></div>${rep.html}
      ${o.model ? `<details><summary>📗 Model essay</summary><p style="white-space:pre-wrap">${esc(o.model)}</p></details>` : ''}`;
    f.innerHTML = '<button class="btn" id="eN" disabled>…</button>';
    let pct = auto.pct, improved = null;
    const ai = await aiRubric('ecrit', o.q, o.text);
    if (ai && ai.total != null) {
      pct = Math.round(ai.total); improved = ai.amelioree;
      (ai.erreurs || []).slice(0, 15).forEach(e => A.logError({ cat: A.CATS[e.type] ? e.type : 'grammaire', src: 'ia-ecrit', wrong: e.faux, right: e.juste, ctx: o.text.slice(0, 120), why: e.pourquoi }));
      A.$('#aiBox').innerHTML = A.feedbackHtml ? A.feedbackHtml(ai, pct) : `<div class="card"><h3>ELIP rubric (Claude): ${pct}%</h3></div>`;
    }
    f.innerHTML = '<button class="btn" id="eN">Continue</button>';
    await new Promise(r => A.$('#eN').onclick = r);
    if (improved || o.model) {
      b.innerHTML = `<div class="instr">Rewrite it better</div><div class="card"><p class="muted">${improved ? 'Your improved version (Claude)' : 'Model essay'}</p><p style="white-space:pre-wrap">${esc(improved || o.model)}</p></div>
        <p>Rewrite <b>your introduction</b> (or your paragraph) using this as a guide:</p><textarea id="rw" spellcheck="false" style="min-height:140px"></textarea>`;
      f.innerHTML = '<div class="btns"><button class="btn sec" id="sk">Skip</button><button class="btn" id="ok">Check</button></div>';
      await new Promise(r => { A.$('#sk').onclick = r; A.$('#ok').onclick = () => { const iss = M.prod.check(A.$('#rw').value); A.toast(iss.length ? iss.length + ' usual mistake(s): ' + iss[0].wrong : '✓ Clean'); A.addPoints(10); r(); }; });
    }
    A.record('writing', Math.min(auto.n, o.target), o.target);
    await result(b, f, 'W', pct, o.title);
  }

  /* ---------- ÉCRITURE : tâches ---------- */
  function planScreen(b, f, q) {
    return new Promise(r => {
      b.innerHTML = `<div class="instr">Plan (5 min)</div><div class="card"><b>${esc(q)}</b></div>
        <p class="muted">A good ELIP essay: clear thesis → 2–3 arguments with examples → counter-argument + rebuttal → conclusion.</p>
        <input type="text" id="p1" placeholder="Your thesis (1 sentence)"><input type="text" id="p2" placeholder="Argument 1 + example" style="margin-top:6px"><input type="text" id="p3" placeholder="Argument 2 + example" style="margin-top:6px"><input type="text" id="p4" placeholder="Counter-argument → your rebuttal" style="margin-top:6px">`;
      f.innerHTML = '<button class="btn" id="go">Start writing</button>'; A.runner.timer(300, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
    });
  }
  function essay(opts = {}) {
    const P = pick(EARG, 'earg'), para = opts.para;
    const target = para ? 150 : 300, sec = para ? 900 : 2400;
    let r0;
    run([
      (b, f) => para ? Promise.resolve() : planScreen(b, f, P.q),
      async (b, f) => { r0 = await M.writing.writeScreen(b, f, { instr: para ? 'Write ONE argumentative paragraph: topic sentence, explanation, example, concluding sentence.' : 'Write an argumentative essay (4–5 paragraphs, separated by a blank line).', promptHtml: `<div class="card"><b>${esc(P.q)}</b></div>`, sec, target, tall: true, starters: true }); },
      (b, f) => correctWriting(b, f, Object.assign({}, r0, { q: P.q, kind: para ? 'para' : 'arg', target, title: para ? 'Argumentative paragraph' : 'Argumentative essay', model: P.id === EMODEL.id ? EMODEL.text : (para ? null : EMODEL.text) }))
    ], opts);
  }
  function integrated(opts = {}) {
    const L = pick(ELECT, 'eint'), R = EREAD.find(x => x.id === L.pair);
    let notes = '', r0;
    run([
      (b, f) => new Promise(r => { b.innerHTML = `<div class="instr">Integrated essay · 1/3 Read (3 min)</div><div class="passage" style="line-height:1.6">${passageHtml(R)}</div>`; f.innerHTML = '<button class="btn" id="go">Listen to the lecture</button>'; A.runner.timer(180, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); }; }),
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">2/3 Listen and take notes</div><button class="btn sec" id="lp">▶ Start the lecture</button><textarea id="ln" placeholder="Notes: how does the lecture respond to the reading?" style="min-height:180px;margin-top:10px" spellcheck="false"></textarea>`;
        f.innerHTML = '<button class="btn" id="go" disabled>Start writing</button>';
        A.$('#lp').onclick = () => { A.$('#lp').disabled = true; sayLong(L.text, () => { A.$('#go').disabled = false; }); setTimeout(() => { if (A.$('#go')) A.$('#go').disabled = false; }, 20000); };
        A.$('#go').onclick = () => { notes = A.$('#ln').value; try { speechSynthesis.cancel(); } catch (e) { } r(); };
      }),
      async (b, f) => { r0 = await M.writing.writeScreen(b, f, { instr: 'Summarize the points made in the lecture and explain how they challenge or qualify the points in the reading.', promptHtml: `<details><summary>The reading</summary>${passageHtml(R)}</details><details open><summary>Your notes</summary><p style="white-space:pre-wrap">${esc(notes)}</p></details><div class="card muted">Refer to both sources: "The reading claims… However, the lecturer argues…".</div>`, sec: 1200, target: 220, tall: true, starters: true }); },
      (b, f) => correctWriting(b, f, Object.assign({}, r0, { q: 'Integrated essay: ' + R.t + ' / ' + L.t, kind: 'int', target: 220, title: 'Integrated essay (reading + lecture)' }))
    ], opts);
  }
  // Paraphrase : choisir puis écrire, avec détecteur de plagiat (3-grammes communs)
  function overlap(a, b) {
    const g = t => { const w = t.toLowerCase().match(/[a-z']+/g) || []; const s = new Set(); for (let i = 0; i + 2 < w.length; i++) s.add(w.slice(i, i + 3).join(' ')); return s; };
    const x = g(a), y = g(b); if (!y.size) return 0; let c = 0; y.forEach(v => { if (x.has(v)) c++; }); return c / y.size;
  }
  function paraphrase(opts = {}) {
    const items = A.shuffle(ESKILL.paraphrase).slice(0, 3);
    const srcs = EREAD.flatMap(R => R.p.join(' ').match(/[^.]{50,160}\./g) || []);
    const own = A.pick(srcs, 2).map(s => s.trim());
    let mc = 0, wr = [];
    run([
      lessonScreens('paraphrase'),
      async (b, f) => { mc = await askQs(b, f, items.map(it => ({ q: 'Original: "' + it.src + '" — which is the best paraphrase?', o: it.o, a: it.a, w: it.w })), { title: 'Paraphrase (choose)', src: 'paraphrase', cat: 'calque' }); },
      ...own.map((s, k) => (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">Paraphrase ${k + 1}/2 (write)</div><div class="card"><b>${esc(s)}</b></div><p class="muted">Change the words AND the structure, keep the meaning. No more than 3 words in a row from the original.</p><textarea id="pw" spellcheck="false" style="min-height:120px"></textarea><div id="pf"></div>`;
        f.innerHTML = '<button class="btn" id="pv">Check</button>';
        A.$('#pv').onclick = () => {
          const v = A.$('#pw').value.trim(); if (!v) return;
          const ov = overlap(s, v), ratio = words(v) / words(s);
          const sc = Math.round(Math.max(0, Math.min(100, 100 - ov * 160 - (ratio < .6 ? 25 : 0) - M.prod.check(v).length * 8)));
          wr.push(sc);
          A.$('#pf').innerHTML = `<div class="fb ${ov < .2 ? 'ok' : ov < .4 ? 'warn' : 'ko'}"><h3>${ov < .2 ? '✓ Real paraphrase' : ov < .4 ? '⚠️ Still too close' : '✕ Too close = plagiarism risk'}</h3><p>Identical 3-word groups: ${Math.round(ov * 100)}%${ratio < .6 ? ' · too short: did you keep the full meaning?' : ''}</p><p class="muted">The checker detects copied words, not meaning: reread to make sure you kept the same idea. Don't forget the citation: (Author, year).</p><div id="pai"></div></div>`;
          if (A.ai && A.ai.sample) A.ai.sample.json(`Original: "${s}"\nParaphrase by a student: "${v}"\nIn simple English, judge: does the paraphrase keep the same meaning, and is it different enough to avoid plagiarism? Reply ONLY JSON {"sens":true|false,"commentaire":"1-2 sentences","meilleure":"a model paraphrase"}`, { modelTier: 'quick' }).then(j => { if (!j) return; if (j.sens === false) wr[wr.length - 1] = Math.min(wr[wr.length - 1], 45); A.$('#pai') && (A.$('#pai').innerHTML = `<p>🤖 ${j.sens ? '✓ Same meaning.' : '✕ The meaning has changed.'} ${esc(j.commentaire || '')}</p><p class="muted">Example: ${esc(j.meilleure || '')}</p>`); }).catch(() => { });
          if (ov >= .4) A.logError({ cat: 'calque', src: 'paraphrase', wrong: v, right: '(rephrase more)', ctx: s, why: 'Paraphrase too close to the original' });
          f.innerHTML = '<button class="btn" id="pn">Continue</button>'; A.$('#pn').onclick = r;
        };
      })),
      (b, f) => result(b, f, 'A', Math.round((mc / items.length * 100 + wr.reduce((a, x) => a + x, 0)) / (1 + wr.length)), 'Paraphrasing and plagiarism')
    ], opts);
  }
  function skillQuiz(kind, opts = {}) {
    const set = kind === 'apa' ? ESKILL.apa : ESKILL.register;
    const qs = A.pick(set, opts.n || 6);
    let ok;
    run([
      ...(opts.noLesson ? [] : [lessonScreens(kind === 'apa' ? 'apa' : 'register')]),
      async (b, f) => { ok = await askQs(b, f, qs, { title: kind === 'apa' ? 'APA 7' : 'Academic register', src: kind, cat: kind === 'apa' ? 'grammaire' : 'calque' }); },
      (b, f) => result(b, f, 'A', Math.round(ok / qs.length * 100), kind === 'apa' ? 'APA citations' : 'Academic register')
    ], opts);
  }

  /* ---------- ORAL ---------- */
  function scoreOral(res, targetSec, kind) {
    const n = words(res.text || ''), wpm = res.sec ? n / res.sec * 60 : 0;
    const time = Math.min(1, (res.sec || 0) / targetSec);
    if (!res.text) return { pct: Math.round(30 + 40 * time), partial: true };
    const bo = (res.text.match(/\b(building on|i see your point|fair point|i partly agree|to add to|i'm not sure i agree|i am not sure i agree|another way to look|as you said|you mentioned|i agree with you|i disagree)\b/gi) || []).length;
    const sig = (res.text.match(/\b(today i|first(ly)?|second(ly)?|next|finally|in conclusion|to sum up|let me|moving on|for example)\b/gi) || []).length;
    const acc = Math.max(0, 1 - M.prod.check(res.text).filter(i => i.cat !== 'majuscule').length / Math.max(1, n / 60) * .2);
    const flu = wpm >= 100 && wpm <= 165 ? 1 : wpm >= 80 ? .75 : .5;
    const inter = kind === 'disc' ? Math.min(1, bo / 2) : Math.min(1, sig / 4);
    return { pct: Math.round(Math.max(25, Math.min(92, 30 * (.6 * time + .4 * Math.min(1, n / (targetSec * 1.6))) + 20 * inter + 20 * flu + 20 * acc + 10 * .7))), partial: false, bo, sig, wpm: Math.round(wpm) };
  }
  async function correctOral(b, f, res, o) {
    A.runner.timer(null);
    const sc = scoreOral(res, o.target, o.kind);
    b.innerHTML = `<div class="instr">Feedback</div>${M.prod.oralReport(res, o.target)}
      <div class="card"><h3>Estimate: ${sc.pct}%</h3>${sc.partial ? '<p class="muted">No transcript in this browser: estimate based on time only (use Chrome on a computer or the Claude version).</p>' : `<p>${o.kind === 'disc' ? '"Building on" phrases: ' + sc.bo : 'Signposting words (first, in conclusion…): ' + sc.sig} · ${sc.wpm} words/min</p>`}</div><div id="oai"></div>`;
    f.innerHTML = '<button class="btn" id="eN" disabled>…</button>';
    let pct = sc.pct;
    const ai = await aiRubric('oral', o.q, res.text);
    if (ai && ai.total != null) { pct = Math.round(ai.total); A.$('#oai').innerHTML = `<div class="card"><h3>🤖 ELIP rubric (Claude): ${pct}%</h3>${(ai.criteres || []).map(c => `<p><b>${esc(c.nom)}</b> ${c.note}/${c.sur}<br><small class="muted">${esc(c.commentaire)}</small></p>`).join('')}<div class="fb warn"><b>Priority:</b> ${esc(ai.priorite || '')}</div>${ai.amelioree ? `<details><summary>Improved version</summary><p>${esc(ai.amelioree)}</p></details>` : ''}</div>`; }
    f.innerHTML = '<button class="btn" id="eN">Continue</button>'; await new Promise(r => A.$('#eN').onclick = r);
    A.record('speaking', Math.min(res.sec || 0, o.target), o.target);
    lvl.add('S', pct, sc.partial && !(ai && ai.total != null) ? 'partiel' : 'ex');
    b.innerHTML = `<div style="text-align:center;margin-top:20px"><h2>${esc(o.title)}</h2><div style="font-size:2.4em;font-weight:800;color:${col(pct)}">${pct}%</div></div>${gauge('S', '🎙️ Speaking (recent average)')}`;
    await nextBtn(f, 'Finish');
  }
  function discussion(opts = {}) {
    const D = pick(EDISC, 'edisc'); let res;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">💬 Discussion · ${esc(D.topic)}</div><div class="card"><small class="muted">A classmate says:</small><p><i>${esc(D.peer)}</i></p><button class="btn sec" id="pp">▶ Listen</button></div>
          <div class="card"><b>Your task (60–90 s):</b> build on their idea, qualify it or politely disagree, with a reason and an example.<p>${BUILDON.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p></div>`;
        A.$('#pp').onclick = () => A.speak(D.peer, { rate: 1 }); setTimeout(() => A.speak(D.peer, { rate: 1 }), 300);
        f.innerHTML = '<button class="btn" id="go">Ready (30 s)</button>'; A.runner.timer(30, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
      }),
      async (b, f) => { res = await M.speaking.recScreen(b, f, { instr: 'Respond to your classmate (60–90 s).', promptHtml: `<div class="card"><i>${esc(D.peer)}</i></div>`, sec: 95, recSec: 90 }); },
      (b, f) => correctOral(b, f, res, { target: 75, kind: 'disc', q: 'Respond to a classmate: ' + D.peer, title: 'Academic discussion' })
    ], opts);
  }
  function presentation(opts = {}) {
    const P = pick(EPRES, 'epres'); let res;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">🎤 Mini-presentation (3 min)</div><div class="card"><b>${esc(P.t)}</b></div>
          <div class="card muted">Structure: <b>Introduction</b> (Today I will talk about… I will cover three points) → <b>3 points</b> (First… Moving on to… Finally…) → <b>Conclusion</b> (To sum up… Thank you, any questions?).</div>
          <textarea id="pl" placeholder="Your plan in keywords" style="min-height:120px"></textarea>`;
        f.innerHTML = '<button class="btn" id="go">I\'m ready (2 min)</button>'; A.runner.timer(120, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
      }),
      async (b, f) => { res = await M.speaking.recScreen(b, f, { instr: 'Present (up to 3 min).', promptHtml: `<div class="card"><b>${esc(P.t)}</b></div>`, sec: 190, recSec: 180 }); },
      (b, f) => correctOral(b, f, res, { target: 150, kind: 'pres', q: 'Academic mini-presentation: ' + P.t, title: 'Presentation' })
    ], opts);
  }


  /* ---------- Leçon avant le quiz ---------- */
  function lessonScreens(key) {
    const L = ELESSON[key], seen = A.S.seen.lesson || (A.S.seen.lesson = {});
    return (b, f) => new Promise(res => {
      let i = -1;
      const show = () => {
        if (i < 0) {
          b.innerHTML = `<div class="instr">📘 ${esc(L.t)}</div><div class="card"><p>This short lesson (${L.pages.length} pages, about 5 minutes) explains everything you need. Then you will answer a few questions.</p></div>`;
          f.innerHTML = seen[key] ? '<div class="btns"><button class="btn sec" id="lsSkip">I know it: go to the questions</button><button class="btn" id="lsGo">Read the lesson</button></div>' : '<button class="btn" id="lsGo">Start the lesson</button>';
          A.$('#lsGo').onclick = () => { i = 0; show(); };
          if (A.$('#lsSkip')) A.$('#lsSkip').onclick = res;
          return;
        }
        if (i >= L.pages.length) { seen[key] = A.today(); A.save(); return res(); }
        const pg = L.pages[i];
        A.runner.progress(i / L.pages.length * .5);
        b.innerHTML = `<div class="instr">📘 ${esc(pg.h)}</div><div class="lesson">${pg.b}</div><p class="muted" style="text-align:center">${i + 1} / ${L.pages.length}</p>`;
        f.innerHTML = `<div class="btns">${i > 0 ? '<button class="btn sec" id="lsBack">Back</button>' : ''}<button class="btn" id="lsNext">${i < L.pages.length - 1 ? 'Next' : 'Start the questions'}</button></div>`;
        A.$('#lsNext').onclick = () => { i++; show(); b.scrollTop = 0; A.$('#rBody').scrollTop = 0; };
        if (A.$('#lsBack')) A.$('#lsBack').onclick = () => { i--; show(); };
      };
      show();
    });
  }
  function lesson(key) { run([lessonScreens(key), (b, f) => new Promise(r => { b.innerHTML = '<div class="fb ok"><h3>✓ Lesson finished</h3><p>You can read it again any time from the Practice tab.</p></div>'; f.innerHTML = '<button class="btn" id="x">Finish</button>'; A.$('#x').onclick = r; })], {}); }

  /* ---------- Compétences : leçons existantes comptées dans le pilier A ---------- */
  function wrapA(fn, label) {
    return (opts = {}) => {
      const e0 = A.S.errors.length, h0 = A.S.hist.length;
      fn(Object.assign({}, opts, { onDone: () => {
        const h = A.S.hist.slice(h0), n = h.reduce((a, x) => a + x.n, 0), ok = h.reduce((a, x) => a + x.ok, 0);
        const err = A.S.errors.length - e0;
        const pct = n ? Math.round(ok / n * 100) : Math.max(40, 100 - err * 12);
        lvl.add('A', pct, label);
        if (opts.onDone) opts.onDone();
      } }));
    };
  }

  /* ---------- Test de placement et examen blanc ---------- */
  function chain(fns, done) { const go = k => k >= fns.length ? done() : fns[k](() => setTimeout(() => go(k + 1), 80)); go(0); }
  async function placement() {
    if (!(await A.ask('Placement test (≈ 45 min): reading, listening, skills, a written paragraph and a spoken response. It gives your starting level in the 5 pillars. Shall we start?', 'Start'))) return;
    chain([d => reading({ onDone: d }), d => lecture({ onDone: d }), d => skillQuiz('apa', { n: 4, noLesson: true, onDone: () => skillQuiz('register', { n: 4, noLesson: true, onDone: d }) }), d => essay({ para: true, onDone: d }), d => discussion({ onDone: d })],
      () => { A.S.profile.placement = { d: A.today(), o: lvl.overall() }; A.save(); showLevel('Your starting level'); });
  }
  async function mock() {
    if (!(await A.ask('ELIP mock exam (≈ 90 min): reading, lecture, integrated essay, discussion, academic skills. Find a quiet place. Shall we start?', 'Start'))) return;
    const o0 = {}; Object.keys(PIL).forEach(p => o0[p] = lvl.n(p));
    chain([d => reading({ exam: true, onDone: d }), d => lecture({ onDone: d }), d => integrated({ onDone: d }), d => discussion({ onDone: d }), d => skillQuiz('apa', { n: 4, noLesson: true, onDone: () => skillQuiz('register', { n: 4, noLesson: true, onDone: d }) })],
      () => {
        const r = {}; Object.keys(PIL).forEach(p => { const a = (A.S.lvl[p] || []).slice(o0[p]); r[p] = a.length ? Math.round(a.reduce((s, x) => s + x.p, 0) / a.length) : null; });
        const v = Object.values(r).filter(x => x != null); r.o = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
        (A.S.emocks || (A.S.emocks = [])).push({ d: A.today(), r }); A.save(); showLevel('Mock exam · ' + (r.o ?? '—') + '%', r);
      });
  }
  function showLevel(title, r) {
    A.runner.open({ dirty: () => false, render(b, f) {
      A.runner.timer(null); A.runner.progress(1);
      b.innerHTML = `<div class="instr">${esc(title)}</div>${r ? `<div class="card">${Object.entries(PIL).map(([k, v]) => `<div style="display:flex;justify-content:space-between"><span>${v[1]} ${v[0]}</span><b style="color:${col(r[k])}">${r[k] ?? '—'}%</b></div>`).join('')}</div>` : ''}${dashboard()}
        <div class="card">Your daily plan will now focus first on your weakest pillar.</div>`;
      f.innerHTML = '<button class="btn" id="x">Finish</button>'; A.$('#x').onclick = () => A.runner.close(true);
    } });
  }
  function weakest() { const v = Object.keys(PIL).map(p => [p, lvl.get(p)]); const unk = v.find(x => x[1] == null); if (unk) return unk[0]; return v.sort((a, b) => a[1] - b[1])[0][0]; }

  M.elip = { lesson, PIL, lvl, gauge, dashboard, col, reading, lecture, essay, integrated, paraphrase, skillQuiz, discussion, presentation, placement, mock, wrapA, weakest, sayLong, overlap, autoScore, scoreOral };
})();
