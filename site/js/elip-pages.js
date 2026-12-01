/* Onglets ELIP 3 : Parcours (5 piliers + programme), Examen (placement, examens blancs, infos ELIP), Progrès (niveau en %). */
(function () {
  'use strict';
  const A = App, esc = A.esc;
  const row = (icon, title, sub, attrs, bg) => `<button class="row" ${attrs}><span class="ic" style="background:${bg || 'var(--fill)'}">${icon}</span><span class="tx"><b>${title}</b>${sub ? `<small class="muted">${sub}</small>` : ''}</span><span class="chev">›</span></button>`;
  const close = '<button class="btn sec" style="width:auto;min-height:36px" onclick="App.closeSheet()">Fermer</button>';
  const lv = p => { const v = A.modules.elip.lvl.get(p); return v == null ? 'pas encore mesuré' : 'niveau ' + v + ' %'; };

  A.pages.path = el => {
    const M = A.modules, E = M.elip, w = A.today.week();
    el.innerHTML = `<h1>Parcours</h1>
      <div class="sect">📖 Lecture · ${lv('R')}</div><div class="list">
        ${row('📖', 'Lecture analytique', EREAD.length + ' textes académiques · 8 questions (TOEFL/IELTS)', 'data-a="read"')}
        ${row('✍️', 'Mots en contexte (DET)', 'Fill in the Blanks · 20 s', 'data-a="fib"')}
        ${row('📄', 'Paragraphe à compléter (DET)', 'Read and Complete · 3 min', 'data-a="rac"')}
        ${row('📑', 'Interactive Reading (DET)', '5 tâches · 7 min 30', 'data-a="iread"')}</div>
      <div class="sect">🎧 Écoute · ${lv('L')}</div><div class="list">
        ${row('🎧', 'Cours magistral + notes', ELECT.length + ' cours · écoute unique (TOEFL/CAEL)', 'data-a="lect"')}
        ${row('⌨️', 'Dictée (Listen and Type)', 'précision : petits mots, ponctuation', 'data-a="ltype"')}
        ${row('💬', 'Conversation (Interactive Listening)', 'compléter, répondre, résumer', 'data-a="ilisten"')}</div>
      <div class="sect">📝 Écriture · ${lv('W')}</div><div class="list">
        ${row('📝', 'Essai argumentatif', '5 min de plan + 40 min · 300 mots (IELTS Task 2)', 'data-a="essay"')}
        ${row('🧱', 'Paragraphe argumentatif', '15 min · 150 mots', 'data-a="para"')}
        ${row('🔗', 'Essai intégré : texte + cours', '20 min · 220 mots (CAEL / TOEFL)', 'data-a="int"')}
        ${row('⌨️', 'Vitesse de frappe', '1 minute', 'data-a="typing"')}</div>
      <div class="sect">🎙️ Oral · ${lv('S')}</div><div class="list">
        ${row('💬', 'Discussion académique', 'reprendre l\'idée d\'un camarade (building on)', 'data-a="disc"')}
        ${row('🎤', 'Mini-présentation', '2 min de préparation + 3 min', 'data-a="pres"')}
        ${row('🗣️', 'Réponse argumentée (IELTS/DET)', '20 s + 90 s', 'data-a="rts"')}
        ${row('🔁', 'Shadowing', 'écoute, répète, compare', 'data-a="shadow"')}
        ${row('📞', 'Appel en direct', A.ai && A.ai.sample ? 'avec Claude' : 'dans la copie Claude', 'data-a="call"')}</div>
      <div class="sect">🎓 Compétences académiques · ${lv('A')}</div><div class="list">
        ${row('📚', 'Citations APA 7', '', 'data-a="apa"')}
        ${row('🔄', 'Paraphrase sans plagiat', 'détecteur de groupes de mots copiés', 'data-a="paraph"')}
        ${row('🎩', 'Registre académique', 'get → obtain, hedging, pas de contractions', 'data-a="reg"')}
        ${row('📐', 'Grammaire C1', GRAMMAR.length + ' leçons', 'data-a="gram"')}
        ${row('📗', 'Vocabulaire académique', VOCAB.length + ' mots', 'data-a="voc"')}
        ${row('🎯', 'Mes fautes (tirées de tes copies)', FAULTS.length + ' familles', 'data-a="faults"')}
        ${row('🔗', 'Collocations clés', '', 'data-a="col"')}</div>
      <div class="sect">Programme · semaine ${w}/12 jusqu'au 22 février</div>
      <div class="list">${EPROGRAM.map(p => `<div class="row" style="${p.w === w ? 'background:color-mix(in srgb,var(--accent) 10%,var(--card))' : ''}"><span class="ic" style="background:${p.w < w ? 'var(--green)' : p.w === w ? 'var(--accent)' : 'var(--fill)'};color:${p.w <= w ? '#fff' : 'inherit'}">${p.w < w ? '✓' : p.w}</span><span class="tx"><b>${esc(p.f)}</b><small class="muted">${esc(p.d)}</small></span></div>`).join('')}</div>`;
    const E2 = E, wA = E.wrapA;
    const act = {
      read: () => E.reading(), fib: () => M.ctest.fib(), rac: () => M.ctest.rac({ n: 1 }), iread: () => M.ireading.run(),
      lect: () => E.lecture(), ltype: () => M.listening.listenType(), ilisten: () => M.listening.interactive(),
      essay: () => E.essay(), para: () => E.essay({ para: true }), int: () => E.integrated(), typing: () => M.writing.typing(),
      disc: () => E.discussion(), pres: () => E.presentation(), rts: () => M.speaking.readThenSpeak(), shadow: () => M.speaking.shadowing(), call: () => M.extras.call(),
      apa: () => E.skillQuiz('apa'), paraph: () => E.paraphrase(), reg: () => E.skillQuiz('register'),
      gram: () => wA(M.learn.grammar, 'grammaire')({}), voc: () => M.learn.vocabList(), faults: faultsPick, col: () => M.lessons.collocs()
    };
    A.$$('[data-a]', el).forEach(b => b.onclick = act[b.dataset.a]);
  };
  function faultsPick() {
    A.sheet(`<div class="shd"><h2>🎯 Mes fautes</h2>${close}</div><div class="list">${FAULTS.map((f, k) => { const s = A.modules.faults.familyScore(f); return row(f.icon, esc(f.title), `${s.seen}/${s.n} vues${s.lap ? ' · ' + s.lap + ' ratées' : ''}`, 'data-f="' + k + '"'); }).join('')}${row('🎲', 'Mélange de toutes mes fautes', '', 'data-f="mix"')}</div>`,
      b => A.$$('[data-f]', b).forEach(x => x.onclick = () => { A.closeSheet(); const wA = A.modules.elip.wrapA; if (x.dataset.f === 'mix') wA(A.modules.faults.mixed, 'fautes')({}); else wA(o => A.modules.faults.family(FAULTS[+x.dataset.f], o), 'fautes')({}); }));
  }

  A.pages.exam = el => {
    const E = A.modules.elip, S = A.S;
    el.innerHTML = `<h1>Examen</h1>
      <div class="list">${row('🧭', 'Test de placement', '≈ 45 min · niveau de départ' + (S.profile.placement ? ' · fait le ' + S.profile.placement.d : ''), 'data-a="pl"', 'var(--green);color:#fff')}
        ${row('🎓', 'Examen blanc ELIP', '≈ 90 min · lecture, cours, essai intégré, discussion, compétences', 'data-a="mock"', 'var(--purple);color:#fff')}</div>
      ${(S.emocks || []).length ? `<div class="sect">Mes examens blancs</div><div class="list">${S.emocks.slice().reverse().map(m => `<div class="row"><span class="tx"><b style="color:${E.col(m.r.o)}">${m.r.o ?? '—'} %</b><small class="muted">${m.d} · L ${m.r.R ?? '—'} · É ${m.r.L ?? '—'} · Éc ${m.r.W ?? '—'} · O ${m.r.S ?? '—'} · C ${m.r.A ?? '—'}</small></span></div>`).join('')}</div>` : ''}
      <div class="sect">ELIP 3 · ce qu'il faut savoir</div>
      <div class="card"><p><b>Cours :</b> 22 février → 16 avril 2027, en présentiel, 20 h par semaine pendant 8 semaines.</p>
        <p><b>Réussite :</b> 75 % de note finale (exigence officielle pour les masters). <b>Ton objectif : 85 %.</b></p>
        <p><b>Filet de sécurité :</b> entre 70 et 74 %, un « ELIP 3 Upgrade » de 3 semaines permet de gagner jusqu'à 10 %.</p>
        <p class="muted">La répartition exacte des notes (essais, présentations, examens) n'est pas publique : demande le plan de cours (syllabus) le premier jour.</p></div>
      <details open><summary>🎯 Ce sur quoi tu seras évalué (résultats attendus ELIP 3)</summary>${ELIP.outcomes.map(o => `<p><b>${esc(o[0])} :</b> ${esc(o[1])}</p>`).join('')}</details>
      <details><summary>📝 Grille d'écriture utilisée dans l'app</summary>${ERUBRIC.writing.map(r => `<p><b>${esc(r[0])}</b> (${r[1]} %) : ${esc(r[2])}</p>`).join('')}</details>
      <details><summary>🎙️ Grille d'oral utilisée dans l'app</summary>${ERUBRIC.speaking.map(r => `<p><b>${esc(r[0])}</b> (${r[1]} %) : ${esc(r[2])}</p>`).join('')}</details>
      <details><summary>✅ Avant de partir à Windsor</summary><div class="card">${[['fees', 'Frais ELIP payés en entier (l\'admission en dépend)'], ['visa', 'Permis d\'études / visa'], ['flight', 'Billet d\'avion (arriver avant le 22 février)'], ['house', 'Logement à Windsor'], ['ins', 'Assurance santé'], ['laptop', 'Ordinateur portable prêt pour les cours']].map(c => `<label class="check"><input type="checkbox" data-c="${c[0]}" ${S.checklist[c[0]] ? 'checked' : ''}><span>${esc(c[1])}</span></label>`).join('')}</div></details>
      <p class="muted">Sources : University of Windsor (ELIP, Graduate Studies), ta lettre d'admission ELIP Winter 2027.</p>`;
    A.$('[data-a="pl"]', el).onclick = () => E.placement();
    A.$('[data-a="mock"]', el).onclick = () => E.mock();
    A.$$('[data-c]', el).forEach(c => c.onchange = () => { S.checklist[c.dataset.c] = c.checked; A.save(); });
  };

  A.pages.progress = el => {
    const E = A.modules.elip, S = A.S, days = [];
    for (let i = 27; i >= 0; i--) days.push(A.addDays(A.today(), -i));
    const line = (p, c) => { const pts = days.map((d, i) => { const a = ((S.lvl || {})[p] || []).filter(x => x.d === d); return a.length ? [i * 10.7 + 4, 58 - a.reduce((s, x) => s + x.p, 0) / a.length * .52] : null; }).filter(Boolean); return `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${pts.map(x => x.join(',')).join(' ')}"/>${pts.map(x => `<circle cx="${x[0]}" cy="${x[1]}" r="3" fill="${c}"/>`).join('')}`; };
    const cats = A.topErrors(10), last = S.errors.slice(-40).reverse();
    el.innerHTML = `<h1>Progrès</h1>${E.dashboard()}
      <div class="card"><h3>Évolution (4 semaines)</h3><svg viewBox="0 0 300 62" style="width:100%"><line x1="0" x2="300" y1="${58 - 75 * .52}" y2="${58 - 75 * .52}" stroke="var(--red)" stroke-dasharray="4 3"/><line x1="0" x2="300" y1="${58 - 85 * .52}" y2="${58 - 85 * .52}" stroke="var(--green)" stroke-dasharray="4 3"/>
        ${line('R', '#007aff')}${line('L', '#af52de')}${line('W', '#ff9500')}${line('S', '#34c759')}${line('A', '#5ac8fa')}</svg>
        <p class="muted"><span style="color:#007aff">● Lecture</span> <span style="color:#af52de">● Écoute</span> <span style="color:#ff9500">● Écriture</span> <span style="color:#34c759">● Oral</span> <span style="color:#5ac8fa">● Compétences</span></p></div>
      <div class="kpis"><div class="kpi"><b>🔥 ${S.streak.last >= A.addDays(A.today(), -1) ? S.streak.n : 0}</b><small class="muted">série</small></div><div class="kpi"><b>${S.points}</b><small class="muted">points</small></div><div class="kpi"><b>${S.errors.length}</b><small class="muted">erreurs notées</small></div></div>
      <div class="sect">Mes erreurs par type</div>
      <div class="card">${cats.length ? cats.map(([c, n]) => `<div style="display:flex;justify-content:space-between"><span>${(A.CATS[c] || ['', '•'])[1]} ${esc((A.CATS[c] || [c])[0])}</span><b>${n}</b></div><div class="bar"><i style="width:${n / cats[0][1] * 100}%;background:var(--red)"></i></div>`).join('') : '<p class="muted">Pas encore d\'erreur notée.</p>'}</div>
      <div class="sect">Carnet d'erreurs (dernières)</div>
      <div class="list">${last.length ? last.map(e => `<div class="row"><span class="ic" style="background:var(--fill)">${(A.CATS[e.cat] || ['', '•'])[1]}</span><span class="tx"><b><s style="color:var(--red);font-weight:400">${esc(String(e.wrong).slice(0, 80))}</s> → ${esc(String(e.right).slice(0, 80))}</b><small class="muted">${esc((e.ctx || '').slice(0, 100))}</small></span></div>`).join('') : '<div class="row"><span class="tx muted">Vide pour l\'instant.</span></div>'}</div>`;
  };
})();
