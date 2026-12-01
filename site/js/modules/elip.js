/* ELIP 3 Prep — exercices par pilier et niveau en %.
   Piliers : R lecture · L écoute · W écriture · S oral · A compétences académiques.
   Le niveau est une ESTIMATION (grilles de type ELIP), pas une note officielle. */
(function () {
  'use strict';
  const A = App, esc = A.esc, M = A.modules;
  const PIL = { R: ['Lecture', '📖'], L: ['Écoute', '🎧'], W: ['Écriture', '📝'], S: ['Oral', '🎙️'], A: ['Compétences', '🎓'] };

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
    return `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>${label}</span><b style="color:${col(v)}">${v == null ? '—' : v + ' %'}</b></div>
      <div class="bar" style="position:relative;height:12px"><i style="width:${v || 0}%;background:${col(v)}"></i>
      <span style="position:absolute;left:${ELIP.pass}%;top:-3px;bottom:-3px;border-left:2px solid var(--red)"></span><span style="position:absolute;left:${ELIP.goal}%;top:-3px;bottom:-3px;border-left:2px solid var(--green)"></span></div></div>`;
  }
  function dashboard() {
    const o = lvl.overall();
    return `<div class="card"><div style="display:flex;align-items:center;gap:14px"><div style="font-size:2.6em;font-weight:800;color:${col(o)}">${o == null ? '—' : o + '%'}</div>
      <div><b>Niveau estimé ELIP 3</b><br><small class="muted">réussite ${ELIP.pass} % · objectif ${ELIP.goal} %</small></div></div>
      ${Object.entries(PIL).map(([k, v]) => gauge(k, v[1] + ' ' + v[0] + (lvl.n(k) ? '' : ' <small class="muted">(pas encore mesuré)</small>'))).join('')}
      <p class="muted" style="font-size:.78em">Trait rouge = 75 % (réussite) · trait vert = 85 % (ton objectif). Estimation à partir de tes 8 derniers exercices par pilier, avec des grilles de type ELIP : ta vraie note sera donnée par tes professeurs.</p></div>`;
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
  const nextBtn = (f, label = 'Continuer') => new Promise(r => { f.innerHTML = `<button class="btn" id="eN">${label}</button>`; A.$('#eN').onclick = r; });
  function run(steps, opts) { A.runner.open({ dirty: () => true, async render(b, f) { for (let i = 0; i < steps.length; i++) { A.runner.progress(i / steps.length); await steps[i](b, f); } A.runner.close(true); if (opts && opts.onDone) opts.onDone(); } }); }
  const passageHtml = R => R.p.map(x => `<p>${M.learn.tappable(x)}</p>`).join('');

  // Questions à choix (une par écran), retourne le nombre juste
  function askQs(b, f, qs, o) {
    return new Promise(res => {
      let i = 0, ok = 0;
      const show = () => {
        if (i >= qs.length) return res(ok);
        const q = qs[i], order = q.k === 'tfng' ? [0, 1, 2] : A.shuffle(q.o.map((_, j) => j));
        b.innerHTML = `<div class="instr">${esc(o.title)} · ${i + 1}/${qs.length}</div>${o.reread ? `<details><summary>Relire</summary>${o.reread}</details>` : ''}
          ${q.k === 'tfng' ? '<p class="muted">True / False / Not Given (IELTS)</p>' : ''}<div class="card" style="font-size:1.05em"><b>${esc(q.q)}</b></div>
          ${order.map(j => `<button class="choice" data-j="${j}">${esc(q.o[j])}</button>`).join('')}<div id="qF"></div>`;
        f.innerHTML = '';
        A.$$('.choice', b).forEach(x => x.onclick = () => {
          const j = +x.dataset.j, good = j === q.a;
          A.$$('.choice', b).forEach(c => { c.disabled = true; if (+c.dataset.j === q.a) c.classList.add('ok'); }); if (!good) x.classList.add('ko');
          if (good) { ok++; A.beep(true); A.addPoints(5); } else { A.beep(false); A.logError({ cat: o.cat || 'sens', src: o.src, wrong: q.o[j], right: q.o[q.a], ctx: q.q, why: q.w || '' }); }
          A.$('#qF').innerHTML = q.w ? `<div class="fb ${good ? 'ok' : 'ko'}"><p>${esc(q.w)}</p></div>` : '';
          f.innerHTML = '<button class="btn" id="qN">Continuer</button>'; A.$('#qN').onclick = () => { i++; show(); };
        });
      };
      show();
    });
  }
  async function result(b, f, p, pct, title, extra = '') {
    A.runner.timer(null);
    lvl.add(p, pct, 'ex');
    b.innerHTML = `<div style="text-align:center;margin-top:20px">${A.mascot(pct >= ELIP.goal ? true : pct < ELIP.pass ? false : null)}<h2>${esc(title)}</h2>
      <div style="font-size:2.4em;font-weight:800;color:${col(pct)}">${pct} %</div><p class="muted">${pct >= ELIP.goal ? 'Au-dessus de ton objectif de 85 %' : pct >= ELIP.pass ? 'Réussite (75 %), vise 85 %' : 'Sous la barre de 75 % : on retravaille ça'}</p></div>
      ${gauge(p, PIL[p][1] + ' ' + PIL[p][0] + ' (moyenne récente)')}${extra}`;
    await nextBtn(f, 'Terminer');
  }

  /* ---------- LECTURE ---------- */
  function reading(opts = {}) {
    const R = opts.id ? EREAD.find(x => x.id === opts.id) : pick(EREAD, 'eread');
    let t0;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">📖 ${esc(R.t)}</div><div class="card muted">Lis le texte en entier (≈ 6 min), puis 8 questions : idée principale, détail, Vrai/Faux/Non mentionné, vocabulaire, inférence, intention de l'auteur. Touche un mot pour sa traduction.</div><div class="passage" style="line-height:1.6">${passageHtml(R)}</div>`;
        f.innerHTML = '<button class="btn" id="go">J\'ai lu, aux questions</button>'; t0 = Date.now(); A.runner.timer(opts.exam ? 1200 : null); A.$('#go').onclick = r;
      }),
      async (b, f) => { const ok = await askQs(b, f, R.q, { title: 'Questions', src: 'lecture', reread: passageHtml(R) }); R._ok = ok; },
      (b, f) => result(b, f, 'R', Math.round(R._ok / R.q.length * 100), 'Lecture analytique', `<p class="muted" style="text-align:center">${R._ok}/${R.q.length} · ${Math.round((Date.now() - t0) / 60000)} min</p>`)
    ], opts);
  }

  /* ---------- ÉCOUTE ---------- */
  function lecture(opts = {}) {
    const L = opts.id ? ELECT.find(x => x.id === opts.id) : pick(ELECT, 'elect');
    let notes = '', player = null;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">🎧 ${esc(L.t)}</div><div class="card muted">Cours magistral (≈ 1 min 30), écouté <b>une seule fois</b>, comme en classe. Prends des notes : idée principale, 3 arguments, exemples, conclusion du professeur.</div>
          <button class="btn sec" id="lp">▶ Lancer le cours</button><textarea id="ln" placeholder="Tes notes…" style="min-height:180px;margin-top:10px" spellcheck="false"></textarea>`;
        f.innerHTML = '<button class="btn" id="go" disabled>Aux questions</button>';
        A.$('#lp').onclick = () => { A.$('#lp').disabled = true; A.$('#lp').textContent = '🔊 Écoute en cours…'; player = sayLong(L.text, () => { A.$('#lp').textContent = '✓ Cours terminé'; A.$('#go').disabled = false; }); setTimeout(() => { if (A.$('#go')) A.$('#go').disabled = false; }, 20000); };
        A.$('#go').onclick = () => { notes = A.$('#ln').value; if (player) player.stop(); r(); };
      }),
      async (b, f) => { L._ok = await askQs(b, f, L.q, { title: 'Questions', src: 'ecoute', reread: notes ? '<p style="white-space:pre-wrap">' + esc(notes) + '</p>' : '<p class="muted">Pas de notes.</p>' }); },
      async (b, f) => {
        b.innerHTML = `<div class="instr">Transcription</div><div class="card">${M.learn.tappable(L.text)}</div><button class="btn sec" id="rp">▶ Réécouter</button>`;
        A.$('#rp').onclick = () => sayLong(L.text); await nextBtn(f, 'Voir le score');
      },
      (b, f) => result(b, f, 'L', Math.round(L._ok / L.q.length * 100), 'Écoute critique')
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
      return await A.ai.sample.json(`Tu es professeur d'ELIP 3 (University of Windsor, anglais académique, niveau B2+/C1, réussite 75 %). Évalue ce travail d'Obed (francophone) avec cette grille :\n${rub}\nTâche : ${prompt}\nRéponse${kind === 'oral' ? ' (transcription de l\'oral)' : ''} : """${text}"""\nSois exigeant et réaliste. Réponds UNIQUEMENT en JSON : {"criteres":[{"nom":"...","note":n,"sur":n,"commentaire":"en français, 1 phrase"}],"total":pourcentage entier,"priorite":"la chose n°1 à améliorer, en français","amelioree":"le même texte réécrit au niveau ELIP 3 réussi à 85 %, en gardant ses idées","erreurs":[{"faux":"...","juste":"...","type":"grammaire|orthographe|majuscule|pluriel|adj-s|calque|collocation|ponctuation|registre","pourquoi":"en français"}]}`, { modelTier: 'default' });
    } catch (e) { return null; }
  }
  async function correctWriting(b, f, o) {
    A.runner.timer(null);
    const auto = autoScore(o.text, o.kind, o.target);
    const rep = M.prod.report(o.text, o.target, { src: 'ecrit' });
    b.innerHTML = `<div class="instr">Correction</div><div class="card"><p class="muted">${esc(o.q)}</p><p style="white-space:pre-wrap">${esc(o.text) || '<i>(vide)</i>'}</p></div>
      <div id="aiBox"><div class="card"><h3>Grille (estimation automatique) : ${auto.pct} %</h3>${auto.crit.map(c => `<div style="display:flex;justify-content:space-between"><span>${esc(c[0])}</span><b>${c[1]}/${c[2]}</b></div>`).join('')}
      <p class="muted">${A.ai && A.ai.sample ? '🤖 Claude corrige avec la grille complète…' : 'La copie de l\'app dans Claude note avec la grille complète (arguments, nuances, sources). Ici : longueur, structure, exactitude, vocabulaire, connecteurs.'}</p></div></div>${rep.html}
      ${o.model ? `<details><summary>📗 Essai modèle</summary><p style="white-space:pre-wrap">${esc(o.model)}</p></details>` : ''}`;
    f.innerHTML = '<button class="btn" id="eN" disabled>…</button>';
    let pct = auto.pct, improved = null;
    const ai = await aiRubric('ecrit', o.q, o.text);
    if (ai && ai.total != null) {
      pct = Math.round(ai.total); improved = ai.amelioree;
      (ai.erreurs || []).slice(0, 15).forEach(e => A.logError({ cat: A.CATS[e.type] ? e.type : 'grammaire', src: 'ia-ecrit', wrong: e.faux, right: e.juste, ctx: o.text.slice(0, 120), why: e.pourquoi }));
      A.$('#aiBox').innerHTML = `<div class="card"><h3>🤖 Grille ELIP (Claude) : ${pct} %</h3>${(ai.criteres || []).map(c => `<p><b>${esc(c.nom)}</b> ${c.note}/${c.sur}<br><small class="muted">${esc(c.commentaire)}</small></p>`).join('')}<div class="fb warn"><b>Priorité :</b> ${esc(ai.priorite || '')}</div>
        ${(ai.erreurs || []).length ? ai.erreurs.slice(0, 15).map(e => `<p><s style="color:var(--red)">${esc(e.faux)}</s> → <b style="color:var(--green)">${esc(e.juste)}</b><br><small class="muted">${esc(e.pourquoi)}</small></p>`).join('') : ''}</div>`;
    }
    f.innerHTML = '<button class="btn" id="eN">Continuer</button>';
    await new Promise(r => A.$('#eN').onclick = r);
    if (improved || o.model) {
      b.innerHTML = `<div class="instr">Réécris en mieux</div><div class="card"><p class="muted">${improved ? 'Ta version améliorée (Claude)' : 'Essai modèle'}</p><p style="white-space:pre-wrap">${esc(improved || o.model)}</p></div>
        <p>Réécris <b>ton introduction</b> (ou ton paragraphe) en t'en inspirant :</p><textarea id="rw" spellcheck="false" style="min-height:140px"></textarea>`;
      f.innerHTML = '<div class="btns"><button class="btn sec" id="sk">Passer</button><button class="btn" id="ok">Valider</button></div>';
      await new Promise(r => { A.$('#sk').onclick = r; A.$('#ok').onclick = () => { const iss = M.prod.check(A.$('#rw').value); A.toast(iss.length ? iss.length + ' faute(s) habituelle(s) : ' + iss[0].wrong : '✓ Propre'); A.addPoints(10); r(); }; });
    }
    A.record('writing', Math.min(auto.n, o.target), o.target);
    await result(b, f, 'W', pct, o.title);
  }

  /* ---------- ÉCRITURE : tâches ---------- */
  function planScreen(b, f, q) {
    return new Promise(r => {
      b.innerHTML = `<div class="instr">Plan (5 min)</div><div class="card"><b>${esc(q)}</b></div>
        <p class="muted">Un bon essai ELIP : thèse claire → 2–3 arguments avec exemple → contre-argument + réfutation → conclusion.</p>
        <input type="text" id="p1" placeholder="Ta thèse (1 phrase)"><input type="text" id="p2" placeholder="Argument 1 + exemple" style="margin-top:6px"><input type="text" id="p3" placeholder="Argument 2 + exemple" style="margin-top:6px"><input type="text" id="p4" placeholder="Contre-argument → ta réfutation" style="margin-top:6px">`;
      f.innerHTML = '<button class="btn" id="go">Écrire</button>'; A.runner.timer(300, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
    });
  }
  function essay(opts = {}) {
    const P = pick(EARG, 'earg'), para = opts.para;
    const target = para ? 150 : 300, sec = para ? 900 : 2400;
    let r0;
    run([
      (b, f) => para ? Promise.resolve() : planScreen(b, f, P.q),
      async (b, f) => { r0 = await M.writing.writeScreen(b, f, { instr: para ? 'Écris UN paragraphe argumentatif : phrase-clé, explication, exemple, phrase de conclusion.' : 'Écris un essai argumentatif (4–5 paragraphes, séparés par une ligne vide).', promptHtml: `<div class="card"><b>${esc(P.q)}</b></div>`, sec, target, tall: true, starters: true }); },
      (b, f) => correctWriting(b, f, Object.assign({}, r0, { q: P.q, kind: para ? 'para' : 'arg', target, title: para ? 'Paragraphe argumentatif' : 'Essai argumentatif', model: P.id === EMODEL.id ? EMODEL.text : (para ? null : EMODEL.text) }))
    ], opts);
  }
  function integrated(opts = {}) {
    const L = pick(ELECT, 'eint'), R = EREAD.find(x => x.id === L.pair);
    let notes = '', r0;
    run([
      (b, f) => new Promise(r => { b.innerHTML = `<div class="instr">Essai intégré · 1/3 Lire (3 min)</div><div class="passage" style="line-height:1.6">${passageHtml(R)}</div>`; f.innerHTML = '<button class="btn" id="go">Écouter le cours</button>'; A.runner.timer(180, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); }; }),
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">2/3 Écouter et prendre des notes</div><button class="btn sec" id="lp">▶ Lancer le cours</button><textarea id="ln" placeholder="Notes : en quoi le cours répond-il au texte ?" style="min-height:180px;margin-top:10px" spellcheck="false"></textarea>`;
        f.innerHTML = '<button class="btn" id="go" disabled>Écrire</button>';
        A.$('#lp').onclick = () => { A.$('#lp').disabled = true; sayLong(L.text, () => { A.$('#go').disabled = false; }); setTimeout(() => { if (A.$('#go')) A.$('#go').disabled = false; }, 20000); };
        A.$('#go').onclick = () => { notes = A.$('#ln').value; try { speechSynthesis.cancel(); } catch (e) { } r(); };
      }),
      async (b, f) => { r0 = await M.writing.writeScreen(b, f, { instr: 'Summarize the points made in the lecture and explain how they challenge or qualify the points in the reading.', promptHtml: `<details><summary>Le texte</summary>${passageHtml(R)}</details><details open><summary>Tes notes</summary><p style="white-space:pre-wrap">${esc(notes)}</p></details><div class="card muted">Cite les deux sources : « The reading claims… However, the lecturer argues… ».</div>`, sec: 1200, target: 220, tall: true, starters: true }); },
      (b, f) => correctWriting(b, f, Object.assign({}, r0, { q: 'Integrated essay: ' + R.t + ' / ' + L.t, kind: 'int', target: 220, title: 'Essai intégré (texte + cours)' }))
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
      async (b, f) => { mc = await askQs(b, f, items.map(it => ({ q: 'Original : « ' + it.src + ' » — meilleure paraphrase ?', o: it.o, a: it.a, w: it.w })), { title: 'Paraphrase (choisir)', src: 'paraphrase', cat: 'calque' }); },
      ...own.map((s, k) => (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">Paraphrase ${k + 1}/2 (écrire)</div><div class="card"><b>${esc(s)}</b></div><p class="muted">Change les mots ET la structure, garde le sens. Pas plus de 3 mots à la suite de l'original.</p><textarea id="pw" spellcheck="false" style="min-height:120px"></textarea><div id="pf"></div>`;
        f.innerHTML = '<button class="btn" id="pv">Vérifier</button>';
        A.$('#pv').onclick = () => {
          const v = A.$('#pw').value.trim(); if (!v) return;
          const ov = overlap(s, v), ratio = words(v) / words(s);
          const sc = Math.round(Math.max(0, Math.min(100, 100 - ov * 160 - (ratio < .6 ? 25 : 0) - M.prod.check(v).length * 8)));
          wr.push(sc);
          A.$('#pf').innerHTML = `<div class="fb ${ov < .2 ? 'ok' : ov < .4 ? 'warn' : 'ko'}"><h3>${ov < .2 ? '✓ Vraie paraphrase' : ov < .4 ? '⚠️ Encore trop proche' : '✕ Trop proche = risque de plagiat'}</h3><p>Groupes de 3 mots identiques : ${Math.round(ov * 100)} %${ratio < .6 ? ' · trop court : as-tu gardé tout le sens ?' : ''}</p><p class="muted">Le détecteur vérifie la copie de mots, pas le sens : relis pour vérifier que tu as gardé la même idée. N'oublie pas la citation : (Auteur, année).</p><div id="pai"></div></div>`;
          if (A.ai && A.ai.sample) A.ai.sample.json(`Original: "${s}"\nParaphrase by a student: "${v}"\nIn French, judge: does the paraphrase keep the same meaning, and is it different enough to avoid plagiarism? Reply ONLY JSON {"sens":true|false,"commentaire":"1-2 phrases en français","meilleure":"a model paraphrase in English"}`, { modelTier: 'quick' }).then(j => { if (!j) return; if (j.sens === false) wr[wr.length - 1] = Math.min(wr[wr.length - 1], 45); A.$('#pai') && (A.$('#pai').innerHTML = `<p>🤖 ${j.sens ? '✓ Même sens.' : '✕ Le sens a changé.'} ${esc(j.commentaire || '')}</p><p class="muted">Exemple : ${esc(j.meilleure || '')}</p>`); }).catch(() => { });
          if (ov >= .4) A.logError({ cat: 'calque', src: 'paraphrase', wrong: v, right: '(reformuler davantage)', ctx: s, why: 'Paraphrase trop proche de l\'original' });
          f.innerHTML = '<button class="btn" id="pn">Continuer</button>'; A.$('#pn').onclick = r;
        };
      })),
      (b, f) => result(b, f, 'A', Math.round((mc / items.length * 100 + wr.reduce((a, x) => a + x, 0)) / (1 + wr.length)), 'Paraphrase et plagiat')
    ], opts);
  }
  function skillQuiz(kind, opts = {}) {
    const set = kind === 'apa' ? ESKILL.apa : ESKILL.register;
    const qs = A.pick(set, opts.n || 6);
    let ok;
    run([
      async (b, f) => { ok = await askQs(b, f, qs, { title: kind === 'apa' ? 'APA 7' : 'Registre académique', src: kind, cat: kind === 'apa' ? 'grammaire' : 'calque' }); },
      (b, f) => result(b, f, 'A', Math.round(ok / qs.length * 100), kind === 'apa' ? 'Citations APA' : 'Registre académique')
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
    b.innerHTML = `<div class="instr">Correction</div>${M.prod.oralReport(res, o.target)}
      <div class="card"><h3>Estimation : ${sc.pct} %</h3>${sc.partial ? '<p class="muted">Pas de transcription sur ce navigateur : estimation sur le temps seulement (utilise Chrome sur ordinateur ou la copie Claude).</p>' : `<p>${o.kind === 'disc' ? 'Expressions « building on » : ' + sc.bo : 'Mots de structure (first, in conclusion…) : ' + sc.sig} · ${sc.wpm} mots/min</p>`}</div><div id="oai"></div>`;
    f.innerHTML = '<button class="btn" id="eN" disabled>…</button>';
    let pct = sc.pct;
    const ai = await aiRubric('oral', o.q, res.text);
    if (ai && ai.total != null) { pct = Math.round(ai.total); A.$('#oai').innerHTML = `<div class="card"><h3>🤖 Grille ELIP (Claude) : ${pct} %</h3>${(ai.criteres || []).map(c => `<p><b>${esc(c.nom)}</b> ${c.note}/${c.sur}<br><small class="muted">${esc(c.commentaire)}</small></p>`).join('')}<div class="fb warn"><b>Priorité :</b> ${esc(ai.priorite || '')}</div>${ai.amelioree ? `<details><summary>Version améliorée</summary><p>${esc(ai.amelioree)}</p></details>` : ''}</div>`; }
    f.innerHTML = '<button class="btn" id="eN">Continuer</button>'; await new Promise(r => A.$('#eN').onclick = r);
    A.record('speaking', Math.min(res.sec || 0, o.target), o.target);
    lvl.add('S', pct, sc.partial && !(ai && ai.total != null) ? 'partiel' : 'ex');
    b.innerHTML = `<div style="text-align:center;margin-top:20px"><h2>${esc(o.title)}</h2><div style="font-size:2.4em;font-weight:800;color:${col(pct)}">${pct} %</div></div>${gauge('S', '🎙️ Oral (moyenne récente)')}`;
    await nextBtn(f, 'Terminer');
  }
  function discussion(opts = {}) {
    const D = pick(EDISC, 'edisc'); let res;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">💬 Discussion · ${esc(D.topic)}</div><div class="card"><small class="muted">Un camarade dit :</small><p><i>${esc(D.peer)}</i></p><button class="btn sec" id="pp">▶ Écouter</button></div>
          <div class="card"><b>Ta mission (60–90 s) :</b> reprends son idée, nuance-la ou contredis-la poliment, avec une raison et un exemple.<p>${BUILDON.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</p></div>`;
        A.$('#pp').onclick = () => A.speak(D.peer, { rate: 1 }); setTimeout(() => A.speak(D.peer, { rate: 1 }), 300);
        f.innerHTML = '<button class="btn" id="go">Préparé (30 s)</button>'; A.runner.timer(30, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
      }),
      async (b, f) => { res = await M.speaking.recScreen(b, f, { instr: 'Réponds à ton camarade (60–90 s).', promptHtml: `<div class="card"><i>${esc(D.peer)}</i></div>`, sec: 95, recSec: 90 }); },
      (b, f) => correctOral(b, f, res, { target: 75, kind: 'disc', q: 'Respond to a classmate: ' + D.peer, title: 'Discussion académique' })
    ], opts);
  }
  function presentation(opts = {}) {
    const P = pick(EPRES, 'epres'); let res;
    run([
      (b, f) => new Promise(r => {
        b.innerHTML = `<div class="instr">🎤 Mini-présentation (3 min)</div><div class="card"><b>${esc(P.t)}</b></div>
          <div class="card muted">Structure : <b>Intro</b> (Today I will talk about… I will cover three points) → <b>3 points</b> (First… Moving on to… Finally…) → <b>Conclusion</b> (To sum up… Thank you, any questions?).</div>
          <textarea id="pl" placeholder="Ton plan en mots-clés" style="min-height:120px"></textarea>`;
        f.innerHTML = '<button class="btn" id="go">Je suis prêt (2 min)</button>'; A.runner.timer(120, r); A.$('#go').onclick = () => { A.runner.stopTimer(); r(); };
      }),
      async (b, f) => { res = await M.speaking.recScreen(b, f, { instr: 'Présente (jusqu\'à 3 min).', promptHtml: `<div class="card"><b>${esc(P.t)}</b></div>`, sec: 190, recSec: 180 }); },
      (b, f) => correctOral(b, f, res, { target: 150, kind: 'pres', q: 'Academic mini-presentation: ' + P.t, title: 'Présentation' })
    ], opts);
  }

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
    if (!(await A.ask('Test de placement (≈ 45 min) : lecture, écoute, compétences, un paragraphe écrit et une réponse orale. Il donne ton niveau de départ dans les 5 piliers. On commence ?', 'Commencer'))) return;
    chain([d => reading({ onDone: d }), d => lecture({ onDone: d }), d => skillQuiz('apa', { n: 4, onDone: () => skillQuiz('register', { n: 4, onDone: d }) }), d => essay({ para: true, onDone: d }), d => discussion({ onDone: d })],
      () => { A.S.profile.placement = { d: A.today(), o: lvl.overall() }; A.save(); showLevel('Ton niveau de départ'); });
  }
  async function mock() {
    if (!(await A.ask('Examen blanc ELIP (≈ 90 min) : lecture, cours magistral, essai intégré, discussion, compétences académiques. Mets-toi au calme. On commence ?', 'Commencer'))) return;
    const o0 = {}; Object.keys(PIL).forEach(p => o0[p] = lvl.n(p));
    chain([d => reading({ exam: true, onDone: d }), d => lecture({ onDone: d }), d => integrated({ onDone: d }), d => discussion({ onDone: d }), d => skillQuiz('apa', { n: 4, onDone: () => skillQuiz('register', { n: 4, onDone: d }) })],
      () => {
        const r = {}; Object.keys(PIL).forEach(p => { const a = (A.S.lvl[p] || []).slice(o0[p]); r[p] = a.length ? Math.round(a.reduce((s, x) => s + x.p, 0) / a.length) : null; });
        const v = Object.values(r).filter(x => x != null); r.o = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
        (A.S.emocks || (A.S.emocks = [])).push({ d: A.today(), r }); A.save(); showLevel('Examen blanc · ' + (r.o ?? '—') + ' %', r);
      });
  }
  function showLevel(title, r) {
    A.runner.open({ dirty: () => false, render(b, f) {
      A.runner.timer(null); A.runner.progress(1);
      b.innerHTML = `<div class="instr">${esc(title)}</div>${r ? `<div class="card">${Object.entries(PIL).map(([k, v]) => `<div style="display:flex;justify-content:space-between"><span>${v[1]} ${v[0]}</span><b style="color:${col(r[k])}">${r[k] ?? '—'} %</b></div>`).join('')}</div>` : ''}${dashboard()}
        <div class="card">Ton plan du jour va maintenant cibler en priorité le pilier le plus faible.</div>`;
      f.innerHTML = '<button class="btn" id="x">Terminer</button>'; A.$('#x').onclick = () => A.runner.close(true);
    } });
  }
  function weakest() { const v = Object.keys(PIL).map(p => [p, lvl.get(p)]); const unk = v.find(x => x[1] == null); if (unk) return unk[0]; return v.sort((a, b) => a[1] - b[1])[0][0]; }

  M.elip = { PIL, lvl, gauge, dashboard, col, reading, lecture, essay, integrated, paraphrase, skillQuiz, discussion, presentation, placement, mock, wrapA, weakest, sayLong, overlap, autoScore, scoreOral };
})();
