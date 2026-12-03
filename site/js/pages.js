/* Onglets Parcours, Examen, Progrès, Plus (+ feuilles : nouveautés, idée, sauvegarde, réglages). */
(function () {
  'use strict';
  const A = App, esc = A.esc;
  const close = '<button class="btn sec" style="width:auto;min-height:36px" onclick="App.closeSheet()">Close</button>';
  const row = (icon, title, sub, attrs, bg) => `<button class="row" ${attrs}><span class="ic" style="background:${bg || 'var(--fill)'}">${icon}</span><span class="tx"><b>${title}</b>${sub ? `<small class="muted">${sub}</small>` : ''}</span><span class="chev">›</span></button>`;

  /* Practice / Exams / Progress tabs: see elip-pages.js */
  /* ---------- Plus ---------- */
  A.pages.more = el => {
    el.innerHTML = `<h1>More</h1>
      <div class="list">${row('✨', 'What\'s new', 'version ' + A.VERSION, 'data-a="news"', 'var(--purple);color:#fff')}
        ${row('💡', 'Idea / Problem', 'note for Claude', 'data-a="idea"', 'var(--orange);color:#fff')}
        ${row('💾', 'Backup', 'code to copy / restore', 'data-a="backup"', 'var(--green);color:#fff')}
        ${row('⚙️', 'Settings', 'theme, text, voice, sound, timer', 'data-a="settings"', '#8e8e93;color:#fff')}
</div>
      <div class="list">${row('🔄', 'Start over', 'keeps your voice settings', 'data-a="reset"', 'var(--red);color:#fff')}</div>
      <p class="muted" style="text-align:center">ELIP 3 Prep v${A.VERSION} · your progress stays in this browser; nothing is sent to a server.</p>`;
    const act = { news: A.pages.news, idea, backup, settings, mytest, reset };
    A.$$('[data-a]', el).forEach(b => b.onclick = act[b.dataset.a]);
  };
  A.pages.news = () => A.sheet(`<div class="shd"><h2>✨ What's new</h2>${close}</div>` + A.CHANGELOG.map(c => `<h3>Version ${c[0]} · ${c[1]}</h3><ul>${c[2].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join(''));

  function idea() {
    const scr = A.current();
    A.sheet(`<div class="shd"><h2>💡 Idea / Problem</h2>${close}</div>
      <p class="muted">Screen: ${esc(scr)} · version ${A.VERSION} · ${A.today()}</p>
      <textarea id="ideaTx" placeholder="What is wrong, or what you would like…"></textarea>
      <div class="btns" style="margin-top:10px"><button class="btn sec" id="ideaSave">Save</button><button class="btn" id="ideaCopy">Copy for Claude</button></div>
      ${A.S.notes.length ? `<h3>My notes</h3>${A.S.notes.slice().reverse().map(n => `<div class="card"><small class="muted">${esc(n.d)} · ${esc(n.screen)} · v${esc(n.v)}</small><p>${esc(n.text)}</p></div>`).join('')}` : ''}`, b => {
      const get = () => ({ d: A.today(), screen: scr, v: A.VERSION, text: A.$('#ideaTx', b).value.trim() });
      A.$('#ideaSave', b).onclick = () => { const n = get(); if (!n.text) return; A.S.notes.push(n); A.save(); A.toast('Note saved'); idea(); };
      A.$('#ideaCopy', b).onclick = async () => {
        const n = get(); if (n.text) { A.S.notes.push(n); A.save(); }
        const all = A.S.notes.map(x => `- [${x.d} · screen ${x.screen} · v${x.v}] ${x.text}`).join('\n');
        const txt = `ELIP 3 Prep v${A.VERSION} — my feedback:\n${all}`;
        try { await navigator.clipboard.writeText(txt); A.toast('Copied: paste it into Claude'); } catch (e) { A.$('#ideaTx', b).value = txt; A.$('#ideaTx', b).select(); A.toast('Selected: copy it'); }
      };
    });
  }

  function backup() {
    A.sheet(`<div class="shd"><h2>💾 Backup</h2>${close}</div>
      <p>Copy this code into your notes once a week. Paste it on another device to get your progress back.</p>
      <textarea id="bkTx" readonly style="font-family:ui-monospace,monospace;font-size:12px">Preparing the code…</textarea>
      <div class="btns" style="margin:10px 0"><button class="btn" id="bkCopy">Copy the code</button>${A.inClaude ? '' : '<button class="btn sec" id="bkDl">Download</button>'}</div>
      <h3>Restore</h3><textarea id="bkIn" placeholder="Paste a DETZ1:… code here"></textarea>
      <button class="btn sec" id="bkRestore" style="margin-top:10px">Restore this code</button>`, async b => {
      const code = await A.exportCode(); A.$('#bkTx', b).value = code;
      A.$('#bkCopy', b).onclick = async () => { try { await navigator.clipboard.writeText(code); A.toast('Code copied'); } catch (e) { A.$('#bkTx', b).select(); } };
      if (A.$('#bkDl', b)) A.$('#bkDl', b).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' })); a.download = 'elip-prep-' + A.today() + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
      A.$('#bkRestore', b).onclick = async () => {
        const v = A.$('#bkIn', b).value; if (!v.trim()) return;
        if (!(await A.ask('Replace your current progress with this code?', 'Replace', true))) return;
        try { await A.importCode(v); A.closeSheet(); A.toast('Progress restored'); } catch (e) { A.toast('Invalid code: ' + e.message); }
      };
    });
  }

  function settings() {
    const st = A.S.settings, vs = A.voices();
    const sw = (k, label) => `<div class="row"><span class="tx"><b>${label}</b></span><label class="sw"><input type="checkbox" data-s="${k}" ${st[k] ? 'checked' : ''}><span></span></label></div>`;
    A.sheet(`<div class="shd"><h2>⚙️ Settings</h2>${close}</div>
      <div class="sect">Appearance</div>
      <div class="card"><p>Theme</p>${[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(t => `<button class="chip ${st.theme === t[0] ? 'on' : ''}" data-theme="${t[0]}">${t[1]}</button>`).join('')}
        <p>Text size</p>${[['m', 'Normal'], ['l', 'Large'], ['xl', 'Extra large']].map(t => `<button class="chip ${st.size === t[0] ? 'on' : ''}" data-size="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="list">${sw('reread', '"Reread the sentence" step')}${sw('timer', 'Official timer')}${sw('sound', 'Sounds')}${sw('mascot', 'Mascot')}</div>
      <div class="sect">Voice</div>
      <div class="card"><select id="stVoice"><option value="">Automatic (en-US)</option>${vs.map(v => `<option ${v.name === st.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
        <p>Speed: <b id="stRateV">${st.rate}</b></p><input type="range" id="stRate" min="0.6" max="1.2" step="0.05" value="${st.rate}" style="width:100%">
        <button class="btn sec" id="stTest" style="margin-top:8px">▶ Test the voice</button></div>`, b => {
      A.$$('[data-theme]', b).forEach(c => c.onclick = () => { st.theme = c.dataset.theme; A.save(); A.applySettings(); settings(); });
      A.$$('[data-size]', b).forEach(c => c.onclick = () => { st.size = c.dataset.size; A.save(); A.applySettings(); settings(); });
      A.$$('[data-s]', b).forEach(c => c.onchange = () => { st[c.dataset.s] = c.checked; A.save(); });
      A.$('#stVoice', b).onchange = e => { st.voice = e.target.value; A.save(); };
      A.$('#stRate', b).oninput = e => { st.rate = +e.target.value; A.$('#stRateV', b).textContent = st.rate; A.save(); };
      A.$('#stTest', b).onclick = () => A.speak('Researchers are trying to solve the problem of plastic waste.');
    });
  }

  function mytest() {
    const p = A.S.profile;
    A.sheet(`<div class="shd"><h2>🎯 Mon test</h2>${close}</div>
      <div class="card"><p>Date du test</p><input type="text" id="mtDate" value="${p.testDate}" inputmode="numeric" placeholder="AAAA-MM-JJ">
        <p>Objectif</p><input type="text" id="mtGoal" value="${p.goal}" inputmode="numeric">
        <p class="muted">Tes tests : 6 oct. → 105 (L 95 · É 95 · O 105 · Éc 115) · 20 oct. → 100 (L 95 · É 105 · O 100 · Éc 100).</p>
        <button class="btn" id="mtSave">Enregistrer</button></div>`, b => {
      A.$('#mtSave', b).onclick = () => {
        const d = A.$('#mtDate', b).value.trim(), g = parseInt(A.$('#mtGoal', b).value, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return A.toast('Date au format 2026-11-22');
        p.testDate = d; if (g >= 10 && g <= 160) p.goal = g; A.save(); A.closeSheet(); A.refresh();
      };
    });
  }

  async function reset() {
    if (!(await A.ask('Start over? All your progress will be deleted (make a backup first).', 'Continue', true))) return;
    await new Promise(r => setTimeout(r, 350));
    if (!(await A.ask('Are you sure? This cannot be undone.', 'Delete everything', true))) return;
    A.reset(true); A.toast('Reset done'); A.show('today');
  }
})();
