// Checks an SG Maths Thinkers badge (Open Badges 3.0, signed RS256 as a VC-JWT) and a pupil's learning record.
// Runs entirely in the browser with the built-in Web Crypto API; nothing is sent anywhere except requests for
// the issuer's public key and revocation list. Not part of app.bundle.js: this page is public.
const $ = s => document.querySelector(s);
const enc = new TextEncoder();
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const b64uBytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
const b64uJSON = s => JSON.parse(new TextDecoder().decode(b64uBytes(s)));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const fromHex = h => Uint8Array.from(h.match(/../g).map(x => parseInt(x, 16)));
const sha256 = async (...parts) => {
  const bytes = parts.map(p => typeof p === 'string' ? enc.encode(p) : p);
  const all = new Uint8Array(bytes.reduce((n, b) => n + b.length, 0)); let o = 0;
  for (const b of bytes) { all.set(b, o); o += b.length; }
  return hex(await crypto.subtle.digest('SHA-256', all));
};
const canon = v => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v);

function row(ok, title, detail = '') {
  const cls = ok === true ? 'ok' : ok === false ? 'bad' : 'note';
  const icon = ok === true ? '✓' : ok === false ? '✗' : 'i';
  return `<li class="${cls}"><span class="ic">${icon}</span><div><b>${esc(title)}</b>${detail ? `<div class="d">${detail}</div>` : ''}</div></li>`;
}

async function getKey(kid) {
  const r = await fetch(kid, { cache: 'no-store' });
  if (!r.ok) throw new Error('could not fetch the issuer key (' + r.status + ')');
  const jwk = await r.json();
  if (jwk.d) throw new Error('the published key contains private material');
  return { jwk, key: await crypto.subtle.importKey('jwk', { kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']) };
}
async function verifyJWT(token, key) {
  const [h, p, s] = token.trim().split('.');
  const good = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64uBytes(s), enc.encode(h + '.' + p));
  return { good, header: b64uJSON(h), payload: b64uJSON(p) };
}
async function statusBit(encoded, i) {
  const gz = b64uBytes(encoded.slice(1));
  const raw = new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return (raw[i >> 3] >> (7 - (i & 7))) & 1;
}

async function checkBadge(text) {
  const out = $('#badgeOut');
  out.innerHTML = '<p>Checking…</p>';
  let token = text.trim();
  try { const j = JSON.parse(token); token = j.jwt || j.proof?.jwt || token; } catch { /* a bare JWT */ }
  const rows = [];
  try {
    if (token.split('.').length !== 3) throw new Error('this is not a signed badge (a VC-JWT has three parts separated by dots)');
    const header = b64uJSON(token.split('.')[0]);
    if (header.alg !== 'RS256') throw new Error('unexpected signing algorithm ' + header.alg);
    const { key } = await getKey(header.kid);
    const { good, payload: vc } = await verifyJWT(token, key);
    rows.push(row(good, good ? 'The signature is genuine' : 'The signature does NOT match', `Signed with the key at <code>${esc(header.kid)}</code>.`));
    const issuerId = vc.issuer?.id || vc.issuer;
    const sameSite = new URL(header.kid).origin === new URL(issuerId).origin;
    rows.push(row(sameSite, sameSite ? 'The key belongs to the issuer' : 'The key is NOT on the issuer\'s site', `Issuer: <code>${esc(issuerId)}</code>`));
    const claimsOk = vc.iss === issuerId && vc.jti === vc.id && vc.sub === vc.credentialSubject?.id;
    rows.push(row(claimsOk, claimsOk ? 'The token\'s claims match the badge' : 'The token\'s claims do not match the badge'));
    const now = Date.now() / 1000;
    const timeOk = (!vc.nbf || vc.nbf <= now + 300) && (!vc.exp || vc.exp > now);
    rows.push(row(timeOk, timeOk ? 'Within its valid dates' : 'Outside its valid dates', 'Issued ' + esc(vc.validFrom)));
    const st = vc.credentialStatus;
    if (st?.type === 'BitstringStatusListEntry') {
      const r = await fetch(st.statusListCredential, { cache: 'no-store' });
      const listTok = await r.text();
      const lst = await verifyJWT(listTok, key);
      const bit = await statusBit(lst.payload.credentialSubject.encodedList, +st.statusListIndex);
      rows.push(row(lst.good && bit === 0, !lst.good ? 'The revocation list is not signed by the issuer' : bit ? 'This badge has been REVOKED' : 'Not revoked', 'Checked just now against the issuer\'s signed revocation list.'));
    } else rows.push(row(null, 'No revocation status in this badge'));
    const a = vc.credentialSubject?.achievement || {};
    const ev = (vc.evidence || []).map(e => `<li><b>${esc(e.name)}.</b> ${esc(e.narrative || e.description)}</li>`).join('');
    const allOk = rows.every(r => !r.includes('class="bad"'));
    out.innerHTML = `<div class="badge ${allOk ? 'good' : 'warn'}"><div class="medal">${allOk ? '★' : '!'}</div><div>
      <h3>${esc(vc.name || a.name)}</h3><p>${esc(a.description)}</p>
      <p class="small"><b>Criteria:</b> ${esc(a.criteria?.narrative)}</p>
      <p class="small"><b>Issued by</b> ${esc(vc.issuer?.name || issuerId)} on ${esc((vc.validFrom || '').slice(0, 10))}</p></div></div>
      <ul class="checks">${rows.join('')}</ul>
      ${ev ? `<h4>Evidence</h4><ul class="ev">${ev}</ul>` : ''}
      <details class="who"><summary>Is this badge someone's? Check an e-mail address</summary>
        <p class="small">The badge holds only a salted fingerprint of the pupil's e-mail. Type the address the pupil gave you; it stays on this page.</p>
        <input id="whoEmail" type="email" placeholder="pupil@example.com"> <button id="whoBtn" type="button">Check</button> <span id="whoOut"></span></details>`;
    const ids = vc.credentialSubject?.identifier || [];
    $('#whoBtn').onclick = async () => {
      const email = $('#whoEmail').value.trim().toLowerCase();
      const hit = await Promise.all(ids.map(async i => 'sha256$' + await sha256(email + (i.salt || '')) === i.identityHash));
      $('#whoOut').innerHTML = hit.some(Boolean) ? '<b class="okc">✓ Matches this badge</b>' : '<b class="badc">✗ Does not match</b>';
    };
  } catch (e) {
    out.innerHTML = `<ul class="checks">${rows.join('')}${row(false, 'Could not check this badge', esc(e.message))}</ul>`;
  }
}

async function checkRecord(text) {
  const out = $('#recOut');
  out.innerHTML = '<p>Checking…</p>';
  const rows = [];
  try {
    const b = JSON.parse(text);
    if (b.format !== 'sgctxmath-learning-record/1') throw new Error('this is not an SG Maths Thinkers learning record');
    let prev = '0'.repeat(64), chainOk = true;
    const heads = {};
    for (const e of b.events) {
      const ev = { seq: e.seq, ts: e.ts, topic: e.topic, qid: e.qid, act: e.act, status: e.status };
      const h = await sha256(prev + '|' + canon(ev));
      if (e.prev !== prev || e.h !== h) { chainOk = false; break; }
      heads[e.seq] = h; prev = h;
    }
    rows.push(row(chainOk, chainOk ? `The log of ${b.events.length} entries is intact` : 'The log has been changed', 'Each entry is hashed onto the one before it.'));
    const commit = b.learner?.salt ? await sha256(fromHex(b.learner.salt), b.learner.email.trim().toLowerCase()) : null;
    rows.push(row(commit && commit === b.learner.commit, 'The pseudonym belongs to ' + esc(b.learner?.email), 'Pseudonym = SHA-256 of the pupil\'s secret salt and e-mail.'));
    const counts = {};
    for (const e of b.events) counts[e.act] = (counts[e.act] || 0) + 1;
    rows.push(row(null, 'What the log shows', Object.entries(counts).map(([k, v]) => `${v} × ${esc(k)}`).join(', ') || 'no entries yet'));
    for (const a of b.anchors || []) {
      const leafOk = a.leaf === await sha256(new Uint8Array([0]), 'sgx-leaf|' + commit + '|' + heads[a.seq] + '|' + a.seq);
      let h = a.leaf;
      for (const [side, sib] of a.path) h = await sha256(new Uint8Array([1]), side === 'L' ? fromHex(sib) : fromHex(h), side === 'L' ? fromHex(h) : fromHex(sib));
      const pathOk = leafOk && h === a.root;
      const files = a.ots ? `<button type="button" data-root="${a.root}" data-ots="${a.ots}" class="dl">Download root.bin and root.bin.ots</button>` : '';
      rows.push(row(pathOk, pathOk ? `Entries 1 to ${a.seq} are in the anchor of ${esc(a.at.slice(0, 10))}` : `Anchor of ${esc(a.at.slice(0, 10))} does not match`,
        `Merkle root <code>${a.root}</code>. OpenTimestamps proof: <b>${esc(a.otsState)}</b>. ${a.ots ? 'To check it against Bitcoin, download both files and drop them on <a href="https://opentimestamps.org" target="_blank" rel="noopener">opentimestamps.org</a>, or run <code>ots verify -f root.bin root.bin.ots</code>. ' : ''}${files}`));
    }
    if (!(b.anchors || []).length) rows.push(row(null, 'Not anchored yet', 'The server anchors new entries once a day.'));
    out.innerHTML = `<ul class="checks">${rows.join('')}</ul>`;
    out.querySelectorAll('.dl').forEach(btn => btn.onclick = () => {
      save(new Blob([fromHex(btn.dataset.root)]), 'root.bin');
      save(new Blob([Uint8Array.from(atob(btn.dataset.ots), c => c.charCodeAt(0))]), 'root.bin.ots');
    });
  } catch (e) {
    out.innerHTML = `<ul class="checks">${rows.join('')}${row(false, 'Could not check this record', esc(e.message))}</ul>`;
  }
}
function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

function wire(area, file, btn, fn) {
  $(btn).onclick = () => fn($(area).value);
  $(file).onchange = async e => { const f = e.target.files[0]; if (f) { const t = await f.text(); $(area).value = t; fn(t); } };
}
wire('#badgeIn', '#badgeFile', '#badgeBtn', checkBadge);
wire('#recIn', '#recFile', '#recBtn', checkRecord);
const pre = new URLSearchParams(location.hash.slice(1)).get('jwt');
if (pre) { $('#badgeIn').value = pre; checkBadge(pre); }
