/* UI layer v4: icons (Lucide, ISC licence), shared components, Home dashboard, Vocabulary, Achievements,
   analytics additions, writing aids and feedback. All numbers come from the saved progress (no invented data). */
(function () {
  'use strict';
  const A = App, esc = A.esc, M = A.modules;

  /* ---------- icons ---------- */
  const P = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
    library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
    menu: '<path d="M4 12h16M4 6h16M4 18h16"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    play: '<path d="m6 3 14 9-14 9V3z"/>',
    chevdown: '<path d="m6 9 6 6 6-6"/>', chevright: '<path d="m9 18 6-6-6-6"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    grad: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 0-1 1v3c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zM5 20h14"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
    list: '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
  };
  A.iconPaths = n => P[n] || '';
  A.icon = (n, size) => `<svg class="i${size ? ' ' + size : ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  function hydrate(root = document) { A.$$('svg[data-ico]', root).forEach(s => { s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = P[s.dataset.ico] || ''; }); }

  /* ---------- components ---------- */
  A.ring = (pct, label, sub, size = 96, color) => {
    const r = 40, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, pct || 0));
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - v / 100)}"${color ? ` style="stroke:${color}"` : ''}/></svg><div class="lbl"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span></div></div>`;
  };
  const bar = (pct, color) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, pct || 0))}%${color ? ';background:' + color : ''}"></i></div>`;

  /* ---------- skill statistics (grammar, vocabulary, APA) ---------- */
  A.skillAdd = (k, pct) => { if (!k || isNaN(pct)) return; const S = A.S.sk || (A.S.sk = { grammar: [], vocab: [], apa: [] }); (S[k] = S[k] || []).push({ d: A.today(), p: Math.round(pct) }); if (S[k].length > 200) S[k].shift(); A.save(); };
  const skillGet = k => { const a = ((A.S.sk || {})[k] || []).slice(-8); if (!a.length) return null; let s = 0, w = 0; a.forEach((x, i) => { s += x.p * (i + 1); w += i + 1; }); return Math.round(s / w); };
  const SKILLS = [
    ['Reading', 'file', '#116EEE', () => M.elip.lvl.get('R')], ['Writing', 'pen', '#7C3AED', () => M.elip.lvl.get('W')],
    ['Listening', 'headphones', '#0891B2', () => M.elip.lvl.get('L')], ['Speaking', 'mic', '#16A34A', () => M.elip.lvl.get('S')],
    ['Grammar', 'type', '#F59E0B', () => skillGet('grammar')], ['Vocabulary', 'library', '#DB2777', () => skillGet('vocab')], ['APA 7', 'quote', '#101D42', () => skillGet('apa')]
  ];
  A.skillList = () => SKILLS.map(s => ({ name: s[0], icon: s[1], color: s[2], v: s[3]() }));
  function skillRows() {
    return A.skillList().map(s => `<div class="skill"><span class="ic" style="background:color-mix(in srgb,${s.color} 13%,transparent);color:${s.color}">${A.icon(s.icon, 'sm')}</span>
      <div class="tx"><div><span>${s.name}</span><span style="color:${s.v == null ? 'var(--text2)' : M.elip.col(s.v)}">${s.v == null ? 'Not measured yet' : s.v + '%'}</span></div>${bar(s.v, s.color)}</div></div>`).join('');
  }

  /* ---------- streaks, time ---------- */
  const active = d => { const x = A.S.days[d]; return !!(x && (x.goal || x.pts > 0)); };
  function streakNow() { return A.S.streak.last >= A.addDays(A.today(), -1) ? A.S.streak.n : 0; }
  function longest() {
    const ds = Object.keys(A.S.days).filter(active).sort(); let best = 0, run = 0, prev = null;
    ds.forEach(d => { run = prev && A.addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return Math.max(best, A.S.streak.best || 0, streakNow());
  }
  const mins = d => Math.round(((A.S.days[d] || {}).sec || 0) / 60);
  function weekDays() { const t = new Date(A.today() + 'T12:00'), dow = (t.getDay() + 6) % 7; return Array.from({ length: 7 }, (_, k) => A.addDays(A.today(), k - dow)); }

  /* ---------- quests & weekly challenges ---------- */
  function quests() {
    const d = A.day(), rc = (A.S.recent || []).filter(r => r.d === A.today()), wk = weekDays();
    const wxp = wk.reduce((a, x) => a + ((A.S.days[x] || {}).pts || 0), 0), wact = (A.S.recent || []).filter(r => wk.includes(r.d)).length;
    return [
      ['zap', 'Earn 50 XP today', Math.min(d.pts, 50), 50], ['book', 'Complete 2 course activities', Math.min(rc.length, 2), 2],
      ['target', 'Score 90% or more in a quiz or exam', rc.some(r => r.p >= 90) ? 1 : 0, 1], ['clock', 'Study 30 minutes today', Math.min(mins(A.today()), 30), 30],
      ['trophy', 'Weekly challenge: 300 XP this week', Math.min(wxp, 300), 300], ['calendar', 'Weekly challenge: 10 activities this week', Math.min(wact, 10), 10]
    ];
  }
  const questHtml = q => `<div class="quest${q[2] >= q[3] ? ' done' : ''}"><span class="ic">${A.icon(q[2] >= q[3] ? 'check' : q[0], 'sm')}</span><div class="tx"><b><span>${q[1]}</span><small class="muted">${q[2]}/${q[3]}</small></b>${bar(q[2] / q[3] * 100)}</div></div>`;

  /* ---------- achievements (computed from real data) ---------- */
  function awardList() {
    const S = A.S, st = M.course.stats(), best = Object.values((S.course || {}).best || {}), lg = longest();
    const lvDone = n => M.course.isDone('lv' + n + ':test'), W = M.elip.lvl.n('W'), Sp = M.elip.lvl.n('S');
    return [
      ['first', 'book', 'First step', 'Complete your first activity', Math.min(st.done, 1), 1],
      ['u1', 'layers', 'Unit complete', 'Finish a whole unit', Math.min((S.recent || []).filter(r => /:exam$/.test(r.id)).length, 1), 1],
      ['s3', 'flame', '3-day streak', 'Study 3 days in a row', Math.min(lg, 3), 3], ['s7', 'flame', 'One week strong', '7-day streak', Math.min(lg, 7), 7],
      ['s14', 'flame', 'Two weeks', '14-day streak', Math.min(lg, 14), 14], ['s30', 'flame', 'Unstoppable', '30-day streak', Math.min(lg, 30), 30],
      ['x100', 'zap', '100 XP', 'Earn 100 XP', Math.min(S.points, 100), 100], ['x1000', 'zap', '1,000 XP', 'Earn 1,000 XP', Math.min(S.points, 1000), 1000],
      ['x5000', 'zap', '5,000 XP', 'Earn 5,000 XP', Math.min(S.points, 5000), 5000],
      ['ace', 'star', 'Top score', 'Score 90%+ in a quiz or exam', best.some(v => v >= 90) ? 1 : 0, 1], ['perfect', 'star', 'Perfect', 'Score 100% in a quiz or exam', best.some(v => v >= 100) ? 1 : 0, 1],
      ['writer', 'pen', 'Writer', 'Submit 5 graded writing tasks', Math.min(W, 5), 5], ['speaker', 'mic', 'Speaker', 'Complete 5 speaking tasks', Math.min(Sp, 5), 5],
      ['place', 'target', 'Baseline', 'Take the placement test', S.profile.placement ? 1 : 0, 1], ['mock', 'clipboard', 'Exam ready', 'Complete an ELIP mock exam', Math.min((S.emocks || []).length, 1), 1],
      ['l1', 'crown', 'Level 1', 'Pass the Level 1 test', lvDone(1) ? 1 : 0, 1], ['l2', 'crown', 'Level 2', 'Pass the Level 2 test', lvDone(2) ? 1 : 0, 1],
      ['l3', 'crown', 'Level 3', 'Pass the Level 3 test', lvDone(3) ? 1 : 0, 1], ['l4', 'grad', 'ELIP 3 ready', 'Pass the Level 4 test', lvDone(4) ? 1 : 0, 1],
      ['h10', 'clock', '10 hours', 'Study 10 hours in total', Math.min(Math.round(Object.values(S.days).reduce((a, x) => a + (x.sec || 0), 0) / 3600), 10), 10]
    ].map(a => ({ id: a[0], icon: a[1], t: a[2], d: a[3], v: a[4], n: a[5], on: a[4] >= a[5] }));
  }
  function checkAwards() {
    if (!M.course || !M.elip) return;
    const got = A.S.awards || (A.S.awards = {}), first = !A.S.awardsInit; let fresh = [];
    awardList().forEach(a => { if (a.on && !got[a.id]) { got[a.id] = A.today(); fresh.push(a); } });
    if (first) { A.S.awardsInit = 1; A.save(); return; } // existing progress: no flood of celebrations
    if (fresh.length) { A.save(); setTimeout(() => { A.confetti(); A.toast('Achievement unlocked: ' + fresh[0].t); }, 400); }
  }

  /* ---------- chrome (sidebar footer, theme button) ---------- */
  A.renderChrome = () => {
    const f = A.$('#sideFoot'); if (f && M.elip) { const toS = A.daysBetween(A.today(), ELIP.start); f.innerHTML = `<b>${Math.max(0, toS)} days</b>until ELIP 3 · target ${ELIP.goal}%`; }
    const t = A.$('#themeBtn'); if (t) t.innerHTML = A.icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon', 'sm');
    checkAwards();
  };

  /* ---------- Home ---------- */
  A.pages.home = el => {
    const S = A.S, E = M.elip, st = M.course.stats(), cur = st.cur, toS = A.daysBetween(A.today(), ELIP.start);
    const wk = weekDays(), wm = wk.map(mins), maxM = Math.max(30, ...wm), lvlO = E.lvl.overall();
    const h = new Date().getHours(), hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const upcoming = st.all.filter(n => !M.course.isDone(n.id) && ['quiz', 'exam', 'test'].includes(n.step)).slice(0, 3);
    const rc = (S.recent || []).slice(-5).reverse();
    const due = Object.values(S.srs || {}).filter(x => x.due && x.due <= A.today()).length;
    const weak = A.skillList().filter(s => s.v != null).sort((a, b) => a.v - b.v)[0], unmeasured = A.skillList().filter(s => s.v == null);
    const recs = [];
    if (cur) recs.push(['play', 'Continue your course', cur.name + ' · Unit ' + (cur.unit + 1), `data-go="learn"`]);
    if (due) recs.push(['rotate', 'Review ' + due + ' item' + (due > 1 ? 's' : '') + ' due today', 'Spaced repetition keeps them in memory', 'data-a="review"']);
    if (weak && weak.v < ELIP.goal) recs.push([weak.icon, 'Strengthen ' + weak.name, 'Your lowest measured skill: ' + weak.v + '%', 'data-go="path"']);
    if (!S.profile.placement) recs.push(['target', 'Take the placement test', 'Measures all skills in about 45 minutes', 'data-go="exam"']);
    else if (unmeasured.length) recs.push([unmeasured[0].icon, 'Measure your ' + unmeasured[0].name, 'No score yet for this skill', 'data-go="path"']);
    el.innerHTML = `<div class="grid dash">
      <div>
        <div class="welcome"><h1>${hello}, Obed!</h1><p>${toS > 0 ? 'Every session brings you closer to 85% in ELIP 3.' : 'ELIP 3 has started. Keep going!'}</p>
          <div class="cd"><div><b>${Math.max(0, toS)}</b><small>days to ELIP 3</small></div><div><b>${ELIP.goal}%</b><small>target score</small></div><div><b>${lvlO == null ? '—' : lvlO + '%'}</b><small>estimated level</small></div></div>
          ${cur ? `<button class="btn" data-go="learn">${A.icon('play', 'sm')} Continue learning</button><div class="next">Level ${CUNITS[cur.unit].lv} · Unit ${cur.unit + 1}: ${esc(CUNITS[cur.unit].t)} · next: ${esc(cur.name)}</div>` : '<b>Course complete 🎓</b>'}</div>
        <div class="stats">
          <div class="stat"><span class="eyebrow">${A.icon('layers', 'sm')} Course</span><b>${Math.round(st.done / st.all.length * 100)}%</b><small class="muted">${st.done}/${st.all.length} activities</small></div>
          <div class="stat"><span class="eyebrow">${A.icon('zap', 'sm')} Total XP</span><b>${S.points.toLocaleString('en')}</b><small class="muted">${A.day().pts} today</small></div>
          <div class="stat"><span class="eyebrow">${A.icon('flame', 'sm')} Streak</span><b>${streakNow()} day${streakNow() === 1 ? '' : 's'}</b><small class="muted">longest: ${longest()}</small></div>
          <div class="stat"><span class="eyebrow">${A.icon('clock', 'sm')} Today</span><b>${mins(A.today())} min</b><small class="muted">time in exercises</small></div></div>
        <div class="grid g2">
          <div class="card"><div class="eyebrow">This week</div><h3 style="margin:2px 0 0">${wm.reduce((a, b) => a + b, 0)} min of study</h3>
            <div class="week">${wk.map((d, k) => `<div class="d${active(d) ? ' on' : ''}${d === A.today() ? ' today' : ''}" title="${d}: ${wm[k]} min"><i style="height:${Math.max(4, wm[k] / maxM * 80)}px"></i><small>${'MTWTFSS'[k]}</small></div>`).join('')}</div>
            <small class="muted">Blue = a day with activity.</small></div>
          <div class="card"><div class="eyebrow">Daily quests</div>${quests().slice(0, 4).map(questHtml).join('')}</div>
        </div>
        <div class="card"><div class="eyebrow">Recommended for you today</div>${recs.length ? `<div class="list" style="box-shadow:none;margin:8px -4px 0;border:0">${recs.map(r => `<button class="row" ${r[3]}><span class="ic">${A.icon(r[0], 'sm')}</span><span class="tx"><b>${esc(r[1])}</b><small class="muted">${esc(r[2])}</small></span>${A.icon('chevright', 'sm')}</button>`).join('')}</div>` : '<p class="muted">You are up to date.</p>'}</div>
      </div>
      <div>
        <div class="card"><div class="eyebrow">Skills</div><p class="muted" style="margin:2px 0 6px">From your latest results · target ${ELIP.goal}%</p>${skillRows()}</div>
        <div class="card"><div class="eyebrow">Coming up</div>${upcoming.length ? upcoming.map(n => `<div class="recent"><span class="ic" style="color:var(--primary)">${A.icon(n.step === 'test' ? 'crown' : n.step === 'exam' ? 'clipboard' : 'list', 'sm')}</span><span style="flex:1"><b>${esc(n.name)}</b><br><small class="muted">Unit ${n.unit + 1} · ${esc(CUNITS[n.unit].t)}</small></span></div>`).join('') : '<p class="muted">Nothing left.</p>'}</div>
        <div class="card"><div class="eyebrow">Recently completed</div>${rc.length ? rc.map(r => `<div class="recent"><span style="color:var(--green)">${A.icon('check', 'sm')}</span><span style="flex:1"><b>${esc(r.n)}</b><br><small class="muted">${esc(r.u)} · ${r.d}</small></span>${r.p != null ? `<span class="tag ${r.p >= 85 ? 'green' : r.p >= 75 ? 'amber' : 'red'}">${r.p}%</span>` : `<span class="tag blue">+${r.xp} XP</span>`}</div>`).join('') : '<p class="muted">Your completed course activities will appear here.</p>'}</div>
      </div></div>`;
    A.$$('[data-go]', el).forEach(b => b.onclick = () => A.show(b.dataset.go));
    A.$$('[data-a="review"]', el).forEach(b => b.onclick = () => M.review && M.review.start ? M.review.start() : A.show('path'));
  };

  /* ---------- Vocabulary ---------- */
  A.pages.vocab = el => {
    const lots = Math.ceil(VOCAB.length / 8), my = Object.keys(A.S.mywords || {}), v = skillGet('vocab');
    el.innerHTML = `<div class="eyebrow">Word bank</div><h1>Vocabulary</h1>
      <div class="stats"><div class="stat"><span class="eyebrow">Academic words</span><b>${VOCAB.length}</b><small class="muted">${lots} sets of 8</small></div>
        <div class="stat"><span class="eyebrow">My words</span><b>${my.length}</b><small class="muted">saved from texts</small></div>
        <div class="stat"><span class="eyebrow">Vocabulary score</span><b>${v == null ? '—' : v + '%'}</b><small class="muted">recent quizzes</small></div>
        <div class="stat"><span class="eyebrow">Collocations</span><b>${typeof COLLOCS !== 'undefined' ? COLLOCS.length : '—'}</b><small class="muted">key pairs</small></div></div>
      <div class="btns"><button class="btn" id="vStudy">${A.icon('play', 'sm')} Study the next set</button><button class="btn sec" id="vSets">All sets</button></div>
      <div class="card" style="margin-top:14px"><input type="text" id="vQ" placeholder="Search a word or a definition…" aria-label="Search vocabulary"><div id="vRes"></div></div>
      ${my.length ? `<div class="sect">My words</div><div class="card">${my.map(w => `<button class="chip tw" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>` : ''}`;
    const list = q => { const r = VOCAB.filter(x => !q || x.w.includes(q) || x.d.toLowerCase().includes(q)).slice(0, q ? 40 : 12); A.$('#vRes').innerHTML = r.map(x => `<div class="recent"><button class="icbtn" data-say="${esc(x.w)}" aria-label="Listen">${A.icon('volume', 'sm')}</button><span style="flex:1"><b>${esc(x.w)}</b> · ${esc(x.d)}<br><small class="muted"><i>${esc(x.ex)}</i> · French: ${esc(x.fr)}</small></span></div>`).join('') || '<p class="muted">No match.</p>'; };
    list(''); A.$('#vQ').oninput = e => list(e.target.value.trim().toLowerCase());
    A.$('#vStudy').onclick = () => M.elip.wrapA(M.learn.vocab, 'vocabulaire')({}); A.$('#vSets').onclick = () => M.learn.vocabList();
  };

  /* ---------- Achievements ---------- */
  A.pages.awards = el => {
    const L = awardList(), on = L.filter(a => a.on).length, S = A.S, best = Object.values((S.course || {}).best || {});
    el.innerHTML = `<div class="eyebrow">Motivation</div><h1>Achievements</h1>
      <div class="stats"><div class="stat"><span class="eyebrow">Badges</span><b>${on}/${L.length}</b><small class="muted">unlocked</small></div>
        <div class="stat"><span class="eyebrow">Longest streak</span><b>${longest()} days</b><small class="muted">personal record</small></div>
        <div class="stat"><span class="eyebrow">Best day</span><b>${Math.max(0, ...Object.values(S.days).map(d => d.pts || 0))} XP</b><small class="muted">personal record</small></div>
        <div class="stat"><span class="eyebrow">Best quiz/exam</span><b>${best.length ? Math.max(...best) + '%' : '—'}</b><small class="muted">course</small></div></div>
      <div class="card"><div class="eyebrow">Quests and weekly challenges</div>${quests().map(questHtml).join('')}</div>
      <div class="sect">Badges</div><div class="badges">${L.map(a => `<div class="bdg${a.on ? '' : ' off'}"><div class="md">${A.icon(a.icon)}</div><b>${esc(a.t)}</b><small>${esc(a.d)}</small>${a.on ? `<small style="color:var(--green);font-weight:600">${(S.awards || {})[a.id] ? 'Unlocked ' + S.awards[a.id] : 'Unlocked'}</small>` : bar(a.v / a.n * 100) + `<small>${a.v}/${a.n}</small>`}</div>`).join('')}</div>`;
  };

  /* ---------- Profile & settings: extra links ---------- */
  const more0 = A.pages.more;
  A.pages.more = el => {
    more0(el);
    el.insertAdjacentHTML('afterbegin', `<div class="card" style="display:flex;align-items:center;gap:14px"><span class="avatar" style="width:52px;height:52px;font-size:1.1em">OM</span><div><b>Obed</b><br><small class="muted">ELIP 3 · University of Windsor · starts February 22, 2027 · target ${ELIP.goal}%</small></div></div>
      <div class="list">${[['vocab', 'library', 'Vocabulary'], ['exam', 'clipboard', 'Exams'], ['awards', 'award', 'Achievements']].map(r => `<button class="row" data-go="${r[0]}"><span class="ic">${A.icon(r[1], 'sm')}</span><span class="tx"><b>${r[2]}</b></span>${A.icon('chevright', 'sm')}</button>`).join('')}</div>`);
    const h1 = A.$('h1', el); if (h1) h1.textContent = 'Profile & settings';
    A.$$('[data-go]', el).forEach(b => b.onclick = () => A.show(b.dataset.go));
  };

  /* ---------- Exams: summary cards ---------- */
  const exam0 = A.pages.exam;
  A.pages.exam = el => {
    exam0(el);
    const S = A.S, C = S.course || { best: {}, done: {} }, ms = (S.emocks || []).map(m => m.r.o).filter(x => x != null);
    const nodes = M.course.stats().all.filter(n => n.step === 'exam' || n.step === 'test');
    const card = (ic, t, meta, best, last, btn) => `<div class="card" style="margin:0"><div style="display:flex;gap:12px;align-items:center"><span class="ic" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--primary-soft);color:var(--primary)">${A.icon(ic)}</span><div style="flex:1"><b>${t}</b><br><small class="muted">${meta}</small></div></div>
      <div style="display:flex;gap:8px;margin:12px 0;flex-wrap:wrap">${best != null ? `<span class="tag ${best >= 85 ? 'green' : best >= 75 ? 'amber' : 'red'}">Best ${best}%</span>` : '<span class="tag">Not taken yet</span>'}${last != null ? `<span class="tag">Last ${last}%</span>` : ''}</div>${btn}</div>`;
    const pl = S.profile.placement;
    el.insertAdjacentHTML('afterbegin', `<div class="eyebrow">Assessment</div><h1>Exams</h1>
      <div class="grid g2" style="margin:14px 0">
        ${card('target', 'Placement test', '≈ 45 min · all skills · starting level', pl ? pl.o : null, null, '<button class="btn sm" data-x="pl">' + (pl ? 'Retake' : 'Start') + '</button>')}
        ${card('grad', 'ELIP mock exam', '≈ 90 min · reading, lecture, integrated essay, discussion', ms.length ? Math.max(...ms) : null, ms.length ? ms[ms.length - 1] : null, '<button class="btn sm" data-x="mock">Start</button>')}
      </div>
      <div class="card"><div class="eyebrow">Course exams</div>${nodes.map(n => { const b = C.best[n.id], d = C.done[n.id]; return `<div class="recent"><span style="color:${d ? 'var(--green)' : 'var(--text2)'}">${A.icon(d ? 'check' : n.step === 'test' ? 'crown' : 'clipboard', 'sm')}</span><span style="flex:1"><b>${esc(n.name)}</b> <small class="muted">· Unit ${n.unit + 1}</small></span>${b != null ? `<span class="tag ${b >= 85 ? 'green' : b >= 75 ? 'amber' : 'red'}">${b}%</span>` : d ? '<span class="tag green">Done</span>' : '<span class="tag">—</span>'}</div>`; }).join('')}</div>`);
    // hide the old title + duplicate rows of the legacy page
    const legacyH1 = A.$$('h1', el)[1]; if (legacyH1) legacyH1.remove();
    const legacyList = A.$$('.list', el)[0]; if (legacyList && legacyList.querySelector('[data-a="pl"]')) legacyList.remove();
    A.$('[data-x="pl"]', el).onclick = () => M.elip.placement(); A.$('[data-x="mock"]', el).onclick = () => M.elip.mock();
  };

  /* ---------- Progress: analytics ---------- */
  const prog0 = A.pages.progress;
  A.pages.progress = el => {
    prog0(el);
    const S = A.S, days = Array.from({ length: 84 }, (_, i) => A.addDays(A.today(), i - 83));
    const lvl = d => { const m = mins(d), p = (S.days[d] || {}).pts || 0; return m >= 30 || p >= 100 ? 3 : m >= 15 || p >= 50 ? 2 : m > 0 || p > 0 ? 1 : 0; };
    const last14 = days.slice(-14), xp = last14.map(d => (S.days[d] || {}).pts || 0), mx = Math.max(10, ...xp);
    const sk = A.skillList(), meas = sk.filter(s => s.v != null).sort((a, b) => b.v - a.v);
    const totalMin = Object.values(S.days).reduce((a, x) => a + (x.sec || 0), 0) / 60;
    const st = M.course.stats(), best = Object.values((S.course || {}).best || {}), avg = best.length ? Math.round(best.reduce((a, b) => a + b, 0) / best.length) : null;
    const wsc = ((S.lvl || {}).W || []).slice(-12);
    el.querySelector('h1') && el.querySelector('h1').remove();
    el.insertAdjacentHTML('afterbegin', `<div class="eyebrow">Analytics</div><h1>Progress</h1>
      <div class="stats"><div class="stat"><span class="eyebrow">Course</span><b>${Math.round(st.done / st.all.length * 100)}%</b><small class="muted">${st.done}/${st.all.length} activities</small></div>
        <div class="stat"><span class="eyebrow">Study time</span><b>${totalMin >= 60 ? (totalMin / 60).toFixed(1) + ' h' : Math.round(totalMin) + ' min'}</b><small class="muted">since time tracking began</small></div>
        <div class="stat"><span class="eyebrow">Quiz/exam average</span><b>${avg == null ? '—' : avg + '%'}</b><small class="muted">${best.length} scored activities</small></div>
        <div class="stat"><span class="eyebrow">Streak</span><b>${streakNow()} / ${longest()}</b><small class="muted">current / longest</small></div></div>
      <div class="grid g2">
        <div class="card" style="margin:0"><div class="eyebrow">Skills compared</div>${skillRows()}
          ${meas.length ? `<p class="muted" style="margin-top:8px">Strongest: <b>${meas[0].name}</b> (${meas[0].v}%) · weakest: <b>${meas[meas.length - 1].name}</b> (${meas[meas.length - 1].v}%)</p>` : '<p class="muted">Complete exercises to see your skill levels.</p>'}</div>
        <div class="card" style="margin:0"><div class="eyebrow">XP · last 14 days</div>
          <svg class="chart" viewBox="0 0 280 120">${xp.map((v, i) => `<rect x="${i * 20 + 3}" y="${100 - v / mx * 88}" width="14" height="${Math.max(1, v / mx * 88)}" rx="4" fill="var(--primary)" opacity="${last14[i] === A.today() ? 1 : .55}"><title>${last14[i]}: ${v} XP</title></rect><text x="${i * 20 + 10}" y="114" text-anchor="middle">${+last14[i].slice(8)}</text>`).join('')}</svg>
          <div class="eyebrow" style="margin-top:12px">Activity · 12 weeks</div><div class="heat" style="margin-top:8px">${days.map(d => `<i class="l${lvl(d)}" title="${d}: ${mins(d)} min, ${(S.days[d] || {}).pts || 0} XP"></i>`).join('')}</div>
          ${wsc.length ? `<div class="eyebrow" style="margin-top:14px">Writing scores</div><svg class="chart" viewBox="0 0 280 70"><line x1="0" x2="280" y1="${66 - 85 * .6}" y2="${66 - 85 * .6}" stroke="var(--green)" stroke-dasharray="4 3"/><polyline fill="none" stroke="var(--purple)" stroke-width="2.5" stroke-linejoin="round" points="${wsc.map((x, i) => `${wsc.length === 1 ? 140 : i * (270 / (wsc.length - 1)) + 5},${66 - x.p * .6}`).join(' ')}"/>${wsc.map((x, i) => `<circle cx="${wsc.length === 1 ? 140 : i * (270 / (wsc.length - 1)) + 5}" cy="${66 - x.p * .6}" r="3" fill="var(--purple)"><title>${x.d}: ${x.p}%</title></circle>`).join('')}</svg><small class="muted">Green dashed line = 85% target.</small>` : ''}</div>
      </div>`);
  };


  /* ---------- Practice & settings: line icons instead of emojis ---------- */
  const PI = { read: 'file', fib: 'type', rac: 'file', iread: 'list', lect: 'headphones', ltype: 'pen', ilisten: 'message', essay: 'pen', para: 'pen', int: 'layers', typing: 'type',
    disc: 'message', pres: 'mic', rts: 'mic', shadow: 'rotate', call: 'mic', lapa: 'book', apa: 'quote', lpara: 'book', lreg: 'book', paraph: 'rotate', reg: 'grad', gram: 'type', voc: 'library', faults: 'target', col: 'layers',
    news: 'star', idea: 'bulb', backup: 'clipboard', settings: 'settings', reset: 'rotate' };
  const EMO = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu;
  function deEmoji(el) {
    A.$$('.row', el).forEach(r => { const ic = A.$('.ic', r), k = r.dataset.a; if (ic && EMO.test(ic.textContent)) { ic.innerHTML = A.icon(PI[k] || 'chevright', 'sm'); ic.style.cssText = k === 'reset' ? 'background:color-mix(in srgb,var(--red) 12%,transparent);color:var(--red)' : ''; } EMO.lastIndex = 0; });
    A.$$('.sect, h1', el).forEach(x => { x.textContent = x.textContent.replace(EMO, '').trim(); });
    A.$$('.row .chev', el).forEach(c => c.innerHTML = A.icon('chevright', 'sm'));
  }
  const path0 = A.pages.path; A.pages.path = el => { path0(el); deEmoji(el); el.insertAdjacentHTML('afterbegin', '<div class="eyebrow">Free practice</div>'); };
  const more1 = A.pages.more; A.pages.more = el => { more1(el); deEmoji(el); };

  /* ---------- reading text size ---------- */
  A.textSize = root => A.$$('[data-ts]', root).forEach(b => b.onclick = () => { const o = ['m', 'l', 'xl'], k = o.indexOf(A.S.settings.size); A.S.settings.size = o[Math.max(0, Math.min(2, k + (b.dataset.ts === '+' ? 1 : -1)))]; A.applySettings(); A.save(); });

  /* ---------- writing aids ---------- */
  A.writingAids = () => `<details><summary>Linking words and transitions</summary>${['Furthermore,', 'Moreover,', 'In addition,', 'However,', 'Nevertheless,', 'On the other hand,', 'Consequently,', 'As a result,', 'For instance,', 'In contrast,', 'Admittedly,', 'To conclude,'].map(x => `<button class="chip" data-st="${x}">${x}</button>`).join('')}</details>
    <details><summary>Academic vocabulary</summary>${['significant', 'evidence', 'approach', 'contribute to', 'a key factor', 'it could be argued that', 'this suggests that', 'in terms of', 'a growing number of', 'to a large extent'].map(x => `<button class="chip" data-st="${x}">${x}</button>`).join('')}</details>
    <details><summary>Structure guide</summary><ol style="margin:6px 0;padding-left:20px"><li><b>Introduction</b>: background + thesis (your position).</li><li><b>Body</b>: topic sentence → explanation → example → link.</li><li><b>Counter-argument</b> + rebuttal.</li><li><b>Conclusion</b>: restate the thesis, no new idea.</li></ol><p class="muted">For ONE paragraph: topic sentence, explanation, example, concluding sentence.</p></details>
    <details><summary>APA 7 reminder</summary><p>Paraphrase: (Smith, 2021). Quotation: (Smith, 2021, p. 14). Narrative: Smith (2021) argues that… Two authors: (Brown &amp; Davis, 2019). Three or more: (Lee et al., 2020).</p><p class="muted">Cite only sources you really used: never invent a reference.</p></details>`;

  /* ---------- AI writing feedback ---------- */
  A.feedbackHtml = (ai, pct) => {
    const cr = ai.criteres || [], er = (ai.erreurs || []).slice(0, 15);
    return `<div class="card"><div class="score-big">${A.ring(pct, pct, '/100', 96, M.elip.col(pct))}<div><div class="eyebrow">ELIP rubric · graded by Claude</div><h2 style="margin:4px 0">${pct >= ELIP.goal ? 'Above your target' : pct >= ELIP.pass ? 'Pass level: aim for 85%' : 'Below the 75% pass mark'}</h2><small class="muted">Pass ${ELIP.pass}% · target ${ELIP.goal}%</small></div></div>
      ${cr.map(c => `<div class="crit"><div class="top"><span>${esc(c.nom)}</span><span>${c.note}/${c.sur}</span></div>${bar(c.sur ? c.note / c.sur * 100 : 0, c.sur && c.note / c.sur >= .85 ? 'var(--green)' : c.sur && c.note / c.sur >= .75 ? 'var(--orange)' : 'var(--red)')}
        <p>${esc(c.commentaire || '')}</p>${c.force ? `<p><b style="color:var(--green)">Strength:</b> ${esc(c.force)}</p>` : ''}${c.faiblesse ? `<p><b style="color:var(--red)">Weakness:</b> ${esc(c.faiblesse)}</p>` : ''}${c.conseil ? `<p><b style="color:var(--primary)">Next step:</b> ${esc(c.conseil)}</p>` : ''}</div>`).join('')}
      ${ai.priorite ? `<div class="fb warn"><b>Priority improvement:</b> ${esc(ai.priorite)}</div>` : ''}</div>
      ${er.length ? `<div class="card"><div class="eyebrow">Corrections (${er.length})</div>${er.map(e => `<div class="corr"><span><s>${esc(e.faux)}</s> → <ins>${esc(e.juste)}</ins></span><small class="muted">${esc(e.pourquoi || '')}</small><span><span class="tag">${esc(e.type || 'grammar')}</span></span></div>`).join('')}</div>` : ''}`;
  };

  /* ---------- theme switch, icons ---------- */
  function boot2() {
    hydrate();
    const t = A.$('#themeBtn');
    if (t) t.onclick = () => { const dark = document.documentElement.dataset.theme === 'dark'; A.S.settings.theme = dark ? 'light' : 'dark'; A.save(); A.applySettings(); A.renderChrome(); };
    A.renderHeader();
  }
  const b0 = A.boot; A.boot = () => { b0(); boot2(); };
})();
