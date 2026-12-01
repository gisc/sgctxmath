// Progress for one learner. Kept on this device (localStorage) per account, and, when signed in,
// synced with the server so a teacher can follow it. A guest (not signed in) stays on this device only.
const BASE = 'sgctxmath:v2:';
const RANK = { shown: 1, later: 2, first: 3 };
let owner = 'guest';
let signedIn = false;
let mem = {};
let queue = [];
let timer = null;

const key = () => BASE + owner;
function load() { try { const s = localStorage.getItem(key()); return s ? JSON.parse(s) : {}; } catch { return mem; } }
function save(d) { mem = d; try { localStorage.setItem(key(), JSON.stringify(d)); } catch { /* private mode etc. */ } }
const note = state => window.dispatchEvent(new CustomEvent('sgx-sync', { detail: state }));

export function loadGuest() { try { const s = localStorage.getItem(BASE + 'guest'); return s ? JSON.parse(s) : {}; } catch { return {}; } }
export function clearGuest() { try { localStorage.removeItem(BASE + 'guest'); } catch { /* ignore */ } }
export function useAccount(email) { owner = email || 'guest'; signedIn = !!email; queue = []; }

// record: { status: 'first'|'later'|'shown', tries, help }
export function getQ(topicId, qid) { return (load()[topicId] || {})[qid]; }
export function setQ(topicId, qid, rec) {
  const d = load(); d[topicId] = d[topicId] || {}; d[topicId][qid] = rec; save(d);
  if (signedIn) push([{ topic: topicId, qid, ...rec }]);
}

async function api(method, url, body) {
  const r = await fetch(url, { method, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 401) { note('expired'); throw new Error('signed out'); }
  if (!r.ok) throw new Error('server ' + r.status);
  return r.json();
}
// Every marked question on a page: the follow-ups under each type card, then the topic practice.
// Self-check proof questions carry no stars and are kept on this device only.
export const scoredQs = topic => [...(topic.types || []).flatMap(x => x.practice || []), ...(topic.practice || [])].filter(q => q.type !== 'proof');
// The app tells the store which topic/question ids exist, so a stale local result can never block a whole upload.
let isValid = () => true;
export function setValidator(fn) { isValid = fn; }
function push(items) {
  items = items.filter(i => i.status !== 'proof' && isValid(i.topic, i.qid));
  if (!items.length) return;
  queue.push(...items);
  clearTimeout(timer);
  timer = setTimeout(flush, 600);
}
async function flush() {
  if (!queue.length) return;
  const items = queue.splice(0, 400);
  try { await api('PUT', '/api/progress', { items }); note('saved'); }
  catch (e) {
    if (/server 4(00|03)/.test(String(e.message))) { note('rejected'); return; } // the server refused these results; retrying cannot help
    queue.unshift(...items); note('offline'); setTimeout(flush, 15000);
  }
}
// Merge server and device records: the better result per question wins; anything better here is uploaded.
export async function pullAndMerge(extra) {
  const remote = (await api('GET', '/api/progress')).progress || {};
  const local = load();
  const up = [];
  const merge = src => {
    for (const [t, qs] of Object.entries(src)) for (const [id, r] of Object.entries(qs)) {
      const cur = (local[t] || {})[id];
      if (!cur || RANK[r.status] > RANK[cur.status]) { (local[t] = local[t] || {})[id] = r; }
    }
  };
  merge(remote);
  if (extra) merge(extra);
  for (const [t, qs] of Object.entries(local)) for (const [id, r] of Object.entries(qs)) {
    const rr = (remote[t] || {})[id];
    if (r.status !== 'proof' && (!rr || RANK[r.status] > RANK[rr.status])) up.push({ topic: t, qid: id, ...r });
  }
  save(local);
  if (up.length) push(up);
  note('saved');
}

// ---- learning-process events (Primary 1 to 6) ----
// Every hint, wrong try, worked solution, retry and solve is sent to the server, which keeps an append-only,
// hash-chained log per pupil. Signed-out use sends nothing. The app says which topics are logged.
let logTopic = () => false;
export function setEventFilter(fn) { logTopic = fn; }
let evq = [], evTimer = null;
export function logEvent(topic, qid, act, status) {
  if (!signedIn || !logTopic(topic) || !isValid(topic, qid)) return;
  evq.push(status ? { topic, qid, act, status } : { topic, qid, act });
  clearTimeout(evTimer);
  evTimer = setTimeout(flushEvents, 800);
}
async function flushEvents() {
  if (!evq.length) return;
  const items = evq.splice(0, 50);
  try { await api('POST', '/api/events', { items }); }
  catch (e) {
    if (/server 4(00|03)/.test(String(e.message))) return; // refused; retrying cannot help
    evq.unshift(...items); setTimeout(flushEvents, 15000);
  }
  if (evq.length) flushEvents();
}

export function topicScore(topic) { return scoreFrom((load()[topic.id] || {}), scoredQs(topic)); }
export function scoreFrom(recs, qs) {
  let pts = 0, done = 0, first = 0, later = 0, shown = 0;
  for (const q of qs) {
    const r = recs[q.id]; if (!r) continue;
    done++;
    if (r.status === 'first') { pts += 1; first++; } else if (r.status === 'later') { pts += 0.6; later++; } else shown++;
  }
  const pct = qs.length ? pts / qs.length : 0;
  const stars = !pts ? 0 : pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;
  return { pts, done, first, later, shown, total: qs.length, pct, stars };
}
export function starsFromCounts(c, total) {
  const done = (c.first || 0) + (c.later || 0) + (c.shown || 0);
  const pts = (c.first || 0) + 0.6 * (c.later || 0);
  const pct = total ? pts / total : 0;
  return { done, pts, stars: !pts ? 0 : pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1 };
}
export function resetTopic(topicId) {
  const d = load(); delete d[topicId]; save(d);
  if (signedIn) api('DELETE', '/api/progress?topic=' + encodeURIComponent(topicId)).catch(() => note('offline'));
}
export function resetAll() {
  save({});
  if (signedIn) api('DELETE', '/api/progress?topic=*').catch(() => note('offline'));
}
