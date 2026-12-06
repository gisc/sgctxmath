// Teacher dashboard: class overview by section, per-student detail, class list (roster).
import { ALL_TOPICS, TRACKS } from './courses.js';
import { TOPICS } from './content/index.js';
import { starsFromCounts, scoreFrom, scoredQs } from './store.js';
import { progressBars } from './habitspage.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const topicsOf = track => ALL_TOPICS.filter(t => t.track === track && TOPICS[t.id]);
const TOPICS_BY = { pri: topicsOf('pri'), sec: topicsOf('sec') };
const totalQ = track => TOPICS_BY[track].reduce((a, t) => a + scoredQs(TOPICS[t.id]).length, 0);
const ago = ts => {
  if (!ts) return 'never';
  const m = Math.round((Date.now() / 1000 - ts) / 60);
  if (m < 2) return 'just now'; if (m < 60) return m + ' min ago';
  if (m < 1440) return Math.round(m / 60) + ' h ago'; return Math.round(m / 1440) + ' d ago';
};
async function api(method, url, body) {
  const r = await fetch(url, { method, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
const trackOf = s => (s.track === 'sec' ? 'sec' : 'pri');
function summarise(s) {
  let done = 0, first = 0, later = 0, shown = 0, stars = 0;
  for (const t of TOPICS_BY[trackOf(s)]) {
    const c = s.topics[t.id] || {};
    const sc = starsFromCounts(c, scoredQs(TOPICS[t.id]).length);
    done += sc.done; first += c.first || 0; later += c.later || 0; shown += c.shown || 0; stars += sc.stars;
  }
  return { done, first, later, shown, stars };
}
const TOPIC_NAME = Object.fromEntries(ALL_TOPICS.map(t => [t.id, `${t.level.toUpperCase()} ${t.feature ? t.title.replace(/^[^:]+: /, '') : 'Topic ' + t.n}`]));
const exName = x => { const [t, q] = x.split('/'); return TOPIC_NAME[t] ? TOPIC_NAME[t] + (q ? ' (' + q + ')' : '') : x; };
const trkTag = k => `<span class="trk ${k}">${TRACKS[k].label}</span>`;
let filter = 'all';

export async function renderAdmin(main) {
  main.innerHTML = '<div class="card"><p>Loading class overview…</p></div>';
  let data;
  try { data = await api('GET', '/api/admin/overview'); } catch (e) { main.innerHTML = `<div class="card"><h2>Teacher dashboard</h2><p>${esc(e.message)}</p></div>`; return; }
  const all = data.students.map(s => ({ s, m: summarise(s), k: trackOf(s) }));
  const rows = all.filter(r => filter === 'all' || r.k === filter);
  const week = rows.filter(r => r.s.lastActive && Date.now() / 1000 - r.s.lastActive < 7 * 86400).length;
  const heat = (s, t) => {
    const c = s.topics[t.id]; if (!c) return `<td class="h0" title="${esc(t.title)}: not started"></td>`;
    const n = scoredQs(TOPICS[t.id]).length;
    const sc = starsFromCounts(c, n);
    return `<td class="h${sc.stars}" title="${esc(t.title)}: ${sc.done}/${n} done, ${sc.stars} star${sc.stars === 1 ? '' : 's'}"></td>`;
  };
  const count = k => all.filter(r => k === 'all' || r.k === k).length;
  const heatLegend = filter === 'all' ? 'Topics in the student\'s section (grey = not started, ★ = 1 to 3 stars)' : 'Topics (grey = not started, ★ = 1 to 3 stars)';
  main.innerHTML = `
  <div class="card"><h1 style="margin-top:0">Teacher dashboard</h1>
    <p class="priv">Results are reported by each student's browser, which checks the answers. The server checks that every result is for a real question in the student's section and is consistent, but a determined student could still fake one. Use this to follow practice, not as an assessment mark.</p>
    <div class="sec-tabs" role="tablist">${['all', 'pri', 'sec'].map(k => `<button type="button" data-f="${k}" class="${filter === k ? 'on' : ''}">${k === 'all' ? 'All' : TRACKS[k].label} (${count(k)})</button>`).join('')}</div>
    <div class="stat-row">
      <div class="stat"><b>${rows.length}</b><span>students shown</span></div>
      <div class="stat"><b>${week}</b><span>active in the last 7 days</span></div>
      <div class="stat"><b>${totalQ('pri')}</b><span>Primary questions (P1 to P6)</span></div>
      <div class="stat"><b>${totalQ('sec')}</b><span>Secondary questions (S1)</span></div>
    </div>
    ${rows.length ? `<div style="overflow-x:auto"><table class="tbl admin-tbl"><thead><tr><th style="text-align:left">Student</th><th>Section</th><th>Last active</th><th>Done</th><th title="Solved on the first try with no hint">On own</th><th title="Solved after a hint or extra tries">With help</th><th title="Worked solution was shown">Solution seen</th><th>Stars</th><th class="heat-h">${heatLegend}</th></tr></thead><tbody>
    ${rows.map(({ s, m, k }) => `<tr data-email="${esc(s.email)}" class="srow"><td style="text-align:left"><a href="#/admin/${encodeURIComponent(s.email)}"><b>${esc(s.name || s.email)}</b></a><br><small>${esc(s.email)}</small></td><td data-l="Section">${trkTag(k)}</td><td data-l="Last active">${ago(s.lastActive)}</td><td data-l="Done">${m.done}/${totalQ(k)}</td><td data-l="On own">${m.first}</td><td data-l="With help">${m.later}</td><td data-l="Solution seen">${m.shown}</td><td data-l="Stars">${m.stars}</td><td class="heat-cell"><table class="heat"><tr>${TOPICS_BY[k].map(t => heat(s, t)).join('')}</tr></table></td></tr>`).join('')}
    </tbody></table></div>` : '<p>No students here yet. Add one below.</p>'}
  </div>
  <div class="card" style="margin-top:18px"><h2 style="margin-top:0">Class list</h2>
    <p>Only Google accounts on this list can sign in. Each student is assigned to <b>Primary</b> (P1 to P6) or <b>Secondary</b> (S1 for now) and sees only that section. Each student sees only their own progress. Teachers see everyone's.</p>
    <form id="addForm" class="add-form"><input id="addEmail" type="email" required placeholder="student Google e-mail" autocomplete="off"><input id="addName" type="text" placeholder="name (optional)" autocomplete="off"><select id="addTrack" aria-label="Section"><option value="pri">Primary</option><option value="sec">Secondary</option></select><button class="btn small" type="submit">Add student</button></form>
    <p id="addMsg" role="status"></p>
    <ul class="roster">${all.map(({ s, k }) => `<li><span>${esc(s.name || '')} <small>${esc(s.email)}</small></span><span><select class="trk-sel" data-email="${esc(s.email)}" aria-label="Section for ${esc(s.email)}"><option value="pri"${k === 'pri' ? ' selected' : ''}>Primary</option><option value="sec"${k === 'sec' ? ' selected' : ''}>Secondary</option></select> <button class="btn alt small rm" data-email="${esc(s.email)}" title="Blocks sign-in, keeps saved results">Remove</button> <button class="btn alt small del" data-email="${esc(s.email)}" title="Removes the student and deletes all their saved data">Remove and delete data</button></span></li>`).join('')}</ul>
    <details><summary>What is stored</summary><p>For each student: Google e-mail, name from Google, the section they are assigned to, the result of each question (on own, with help or solution seen, number of tries) and last active time. For Primary students, also a learning record of each hint, wrong try, worked solution, retry and solve (no typed answers), and any badges awarded. No photos, passwords, or free-text answers are stored. Changing a student's section keeps their saved results. Removing a student blocks sign-in and keeps their results; "Remove and delete data" erases everything stored about them. Students can also delete their own saved data from My Stars.</p></details>
  </div>`;
  main.querySelectorAll('.sec-tabs button').forEach(b => b.onclick = () => { filter = b.dataset.f; renderAdmin(main); });
  main.querySelector('#addForm').onsubmit = async e => {
    e.preventDefault();
    try { await api('POST', '/api/admin/roster', { email: main.querySelector('#addEmail').value, name: main.querySelector('#addName').value, track: main.querySelector('#addTrack').value }); renderAdmin(main); }
    catch (err) { main.querySelector('#addMsg').textContent = err.message; }
  };
  main.querySelectorAll('.trk-sel').forEach(sel => sel.onchange = async () => {
    try { await api('POST', '/api/admin/track', { email: sel.dataset.email, track: sel.value }); renderAdmin(main); }
    catch (err) { main.querySelector('#addMsg').textContent = err.message; }
  });
  main.querySelectorAll('.del').forEach(b => b.onclick = async () => {
    if (!confirm('Delete ' + b.dataset.email + ' and ALL their saved results? This cannot be undone.')) return;
    await api('DELETE', '/api/admin/student?email=' + encodeURIComponent(b.dataset.email)); renderAdmin(main);
  });
  main.querySelectorAll('.rm').forEach(b => b.onclick = async () => {
    if (!confirm('Remove ' + b.dataset.email + ' from the class list? They will no longer be able to sign in.')) return;
    await api('DELETE', '/api/admin/roster?email=' + encodeURIComponent(b.dataset.email)); renderAdmin(main);
  });
}

export async function renderStudent(main, email) {
  main.innerHTML = '<div class="card"><p>Loading…</p></div>';
  let d;
  try { d = await api('GET', '/api/admin/student?email=' + encodeURIComponent(email)); } catch (e) { main.innerHTML = `<div class="card"><p>${esc(e.message)}</p><p><a href="#/admin">Back</a></p></div>`; return; }
  const k = d.track === 'sec' ? 'sec' : 'pri';
  const lab = { first: ['on own', 'ok'], later: ['with help', 'help'], shown: ['solution seen', 'seen'] };
  const levelName = t => t.level.toUpperCase();
  main.innerHTML = `<div class="crumbs"><a href="#/admin">Teacher dashboard</a> › ${esc(email)}</div>
  <div class="card"><h1 style="margin-top:0">${esc(email)} ${trkTag(k)}</h1>
  <p class="priv">Question dots: <span class="dot ok"></span>on own, <span class="dot help"></span>with help, <span class="dot seen"></span>solution seen.</p>
  <div class="tbl-scroll"><table class="tbl detail-tbl" style="width:100%"><thead><tr><th style="text-align:left">Topic</th><th>Done</th><th>Stars</th><th style="text-align:left">Questions</th></tr></thead><tbody>
  ${TOPICS_BY[k].map((t, i) => {
    const recs = d.progress[t.id] || {}; const qs = scoredQs(TOPICS[t.id]); const sc = scoreFrom(recs, qs);
    const head = !i || TOPICS_BY[k][i - 1].level !== t.level ? `<tr class="lvl-row"><th colspan="4" style="text-align:left">${esc(levelName(t))}</th></tr>` : '';
    return head + `<tr><td style="text-align:left">${esc(t.feature ? t.title : `Topic ${t.n}: ${t.title}`)}</td><td data-l="Done">${sc.done}/${sc.total}</td><td data-l="Stars">${sc.stars}</td><td style="text-align:left" class="qdots">${qs.map((q, j) => { const r = recs[q.id]; return `<span class="dot ${r ? lab[r.status][1] : 'none'}" title="Q${j + 1}: ${r ? lab[r.status][0] + ', ' + r.tries + ' wrong tr' + (r.tries === 1 ? 'y' : 'ies') : 'not tried'}"></span>`; }).join('')}</td></tr>`;
  }).join('')}</tbody></table></div></div>
  ${k === 'pri' ? '<div class="card" id="habits" style="margin-top:18px"><p>Loading thinking habits…</p></div>' : ''}`;
  if (k === 'pri') renderHabitAwards(main.querySelector('#habits'), email);
}

// Thinking habits and badges for one Primary student. The server re-checks the rule before it signs a badge.
async function renderHabitAwards(box, email) {
  let h;
  try { h = await api('GET', '/api/admin/habits?email=' + encodeURIComponent(email)); } catch (e) { box.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  const aw = Object.fromEntries(h.awarded.filter(a => !a.revoked).map(a => [a.code, a]));
  const order = [...h.badges].sort((a, b) => (b.met - a.met) || (a.kind === b.kind ? 0 : a.kind === 'process' ? -1 : 1));
  box.innerHTML = `<h2 style="margin-top:0">Thinking habits and badges</h2>
    <p class="priv">From the learning record (${h.log.events} entries). A badge can be awarded once its rule (${esc(h.rules)}) is met; look at the evidence and award only what you have also seen in class. Awarded badges are signed Open Badges 3.0 credentials; withdrawing one marks it revoked for anyone who checks it.</p>
    <div class="tbl-scroll"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">Badge</th><th style="text-align:left">Evidence</th><th style="text-align:left">Examples</th><th></th></tr></thead><tbody>
    ${order.map(b => `<tr><td style="text-align:left"><b>${esc(b.name)}</b><br><small>${esc(b.criteria)}</small></td><td style="text-align:left;min-width:180px">${progressBars(b.progress)}</td><td style="text-align:left"><small>${esc((b.examples || []).map(exName).join(', '))}</small></td>
      <td>${aw[b.code] ? `<span class="trk pri">Awarded</span><br><button class="btn alt small rv" data-id="${esc(aw[b.code].id)}" type="button">Withdraw</button>` : b.met ? `<button class="btn small aw" data-code="${esc(b.code)}" type="button">Award</button>` : '<small>not yet</small>'}</td></tr>`).join('')}
    </tbody></table></div><p id="awMsg" role="status"></p>`;
  box.querySelectorAll('.aw').forEach(b => b.onclick = async () => {
    try { await api('POST', '/api/admin/award', { email, code: b.dataset.code }); renderHabitAwards(box, email); }
    catch (e) { box.querySelector('#awMsg').textContent = e.message; }
  });
  box.querySelectorAll('.rv').forEach(b => b.onclick = async () => {
    if (!confirm('Withdraw this badge? Anyone who checks it will see that it has been revoked.')) return;
    try { await api('POST', '/api/admin/revoke', { id: b.dataset.id }); renderHabitAwards(box, email); }
    catch (e) { box.querySelector('#awMsg').textContent = e.message; }
  });
}
