// "My Thinking Habits": what the learning-process record shows, for a signed-in Primary pupil.
// Badges describe how the pupil learns (keeping going, learning from help, steady practice, thinking habits),
// not marks. A badge becomes available when its published rule is met; a teacher decides to award it.
import { HABITS } from './habits.js';
import { leo, svg } from './art.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WHAT = { questions: 'questions', days: 'days', topics: 'topics', span: 'days from first to last', habits: 'habits', own: 'on your own' };
async function api(url) {
  const r = await fetch(url, { credentials: 'same-origin' });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Could not load');
  return d;
}
function save(text, name, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export const progressBars = p => Object.entries(p).map(([k, [have, need]]) => {
  const pct = Math.min(100, Math.round(100 * have / need));
  return `<div class="hb-bar" title="${have} of ${need} ${WHAT[k] || k}"><span>${WHAT[k] || k}</span><i><b style="width:${pct}%"></b></i><em>${Math.min(have, need)}/${need}</em></div>`;
}).join('');

function card(b, award) {
  const state = award ? (award.revoked ? 'revoked' : 'earned') : b.met ? 'ready' : 'working';
  const label = { earned: '★ Badge earned', ready: 'Ready: your teacher can award it', working: 'Keep going', revoked: 'Badge withdrawn' }[state];
  const icon = b.kind === 'habit' ? (HABITS[b.habit] ? '💭' : '•') : '🌱';
  return `<div class="hb-card ${state}"><div class="hb-top"><span class="hb-ic" aria-hidden="true">${icon}</span><div><h3>${esc(b.name.replace('Thinking habit: ', ''))}</h3><p>${esc(b.description)}</p></div></div>
    ${progressBars(b.progress)}
    <p class="hb-state">${label}</p>
    ${state === 'earned' ? `<p class="hb-act"><button class="btn small dl" data-id="${esc(award.id)}" data-code="${esc(b.code)}" type="button">Download badge</button> <button class="btn alt small chk" data-id="${esc(award.id)}" type="button">Check it</button></p>` : ''}</div>`;
}

export async function renderHabits(main, user) {
  document.title = 'My Thinking Habits · SG Maths Thinkers';
  if (!user) { main.innerHTML = '<div class="card"><h1>My Thinking Habits</h1><p>Sign in to see how you learn: which thinking habits you use and how you keep going. <a href="#/signin">Sign in</a></p></div>'; return; }
  if (user.role === 'student' && user.track === 'sec') { main.innerHTML = '<div class="card"><h1>My Thinking Habits</h1><p>Thinking habits and badges are for Primary 1 to 6 for now. Secondary is coming later.</p></div>'; return; }
  main.innerHTML = '<div class="card"><p>Loading…</p></div>';
  let d;
  try { d = await api('/api/me/habits'); } catch (e) { main.innerHTML = `<div class="card"><p>${esc(e.message)}</p></div>`; return; }
  const awarded = Object.fromEntries(d.awarded.map(a => [a.code, a]));
  const proc = d.badges.filter(b => b.kind === 'process');
  const hab = d.badges.filter(b => b.kind === 'habit');
  const earned = d.awarded.filter(a => !a.revoked).length;
  main.innerHTML = `<div class="card hb-hero"><div style="width:110px">${svg('-80 -70 160 200', leo({ pose: 'wave', mood: 'happy' }), 'Leo')}</div>
    <div><h1 style="margin:0">My Thinking Habits</h1>
    <p>These badges are about <b>how</b> you learn, not how many you get right. Getting it wrong, using a hint and trying again all count here. When you meet a badge's goal, your teacher can award it.</p>
    <p class="small">${earned ? `You have <b>${earned}</b> ${earned === 1 ? 'badge' : 'badges'}.` : 'No badges yet.'} Your record has <b>${d.log.events}</b> ${d.log.events === 1 ? 'entry' : 'entries'}.</p></div></div>
    <h2 class="hb-h">How I learn</h2><div class="hb-grid">${proc.map(b => card(b, awarded[b.code])).join('')}</div>
    <h2 class="hb-h">Thinking habits I use</h2><div class="hb-grid">${hab.map(b => card(b, awarded[b.code])).join('')}</div>
    <div class="card" style="margin-top:18px"><h2 style="margin-top:0">My learning record</h2>
    <p>Each hint, try, worked solution and correct answer is added to your record, and each entry is locked to the one before it, so it cannot be changed later. Once a day, a fingerprint of everyone's records is timestamped on the Bitcoin blockchain with <a href="https://opentimestamps.org" target="_blank" rel="noopener">OpenTimestamps</a>. Only that fingerprint leaves the server: nothing about you does.</p>
    <p><button class="btn small" id="bundle" type="button">Download my learning record</button> <a class="btn alt small" href="verify.html" target="_blank" rel="noopener">Check a badge or record</a></p>
    <p class="priv">Badges follow the Open Badges 3.0 standard, so you can keep them in other badge apps. They hold no name or e-mail: only a scrambled fingerprint that matches your e-mail. Rules: ${esc(d.rules)}. You can delete your record from My Stars; that also withdraws your badges.</p></div>`;
  main.querySelector('#bundle').onclick = async () => {
    const b = await api('/api/me/bundle');
    save(JSON.stringify(b, null, 1), 'my-learning-record.json');
  };
  main.querySelectorAll('.dl').forEach(btn => btn.onclick = async () => {
    const { jwt } = await api('/api/me/credential?id=' + encodeURIComponent(btn.dataset.id));
    save(jwt, `badge-${btn.dataset.code}.jwt`, 'application/vc+jwt');
  });
  main.querySelectorAll('.chk').forEach(btn => btn.onclick = async () => {
    const { jwt } = await api('/api/me/credential?id=' + encodeURIComponent(btn.dataset.id));
    window.open('verify.html#jwt=' + encodeURIComponent(jwt), '_blank', 'noopener');
  });
}
