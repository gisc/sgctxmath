// Google sign-in (Google Identity Services). The server checks the Google token and the class list.
import { useAccount, pullAndMerge, loadGuest, clearGuest } from './store.js';

export const auth = { user: null, enabled: false, clientId: '' };

async function get(url) { const r = await fetch(url, { credentials: 'same-origin' }); return r.ok ? r.json() : null; }

// Redirect sign-in: a full-page trip to Google that always shows the account chooser, so a learner or teacher
// can pick any account (or add one). Works on phones where the one-tap button sticks to the default account.
export function googleRedirectUrl(clientId) {
  const rnd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
  const nonce = rnd(), state = rnd();
  sessionStorage.setItem('sgx-oauth', JSON.stringify({ nonce, state }));
  const p = new URLSearchParams({ client_id: clientId, redirect_uri: location.origin + '/', response_type: 'id_token',
    scope: 'openid email profile', nonce, state, prompt: 'select_account' });
  return 'https://accounts.google.com/o/oauth2/v2/auth?' + p;
}
// If we just came back from Google, finish the sign-in. Returns {user} | {error} | null.
export async function finishRedirect() {
  const h = new URLSearchParams(location.hash.replace(/^#/, ''));
  if (!h.get('id_token') && !h.get('error')) return null;
  history.replaceState(null, '', location.pathname + '#/');
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('sgx-oauth') || '{}'); sessionStorage.removeItem('sgx-oauth'); } catch { /* ignore */ }
  if (h.get('error')) return { error: 'Google sign-in was cancelled. Please try again.' };
  if (!saved.state || h.get('state') !== saved.state) return { error: 'That sign-in link expired. Please try again.' };
  const r = await fetch('/api/login', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential: h.get('id_token'), nonce: saved.nonce }) });
  const d = await r.json().catch(() => ({}));
  if (r.status === 403 && d.error === 'not_on_class_list') return { error: `${d.email} is not on the class list yet. Ask your teacher to add this Google account, or try a different account.` };
  if (!r.ok) return { error: 'Sign-in did not work. Please try again.' };
  return { user: d.user };
}

export async function initAuth() {
  try {
    const cfg = await get('/api/config');
    if (!cfg) return auth;
    auth.enabled = true; auth.clientId = cfg.clientId || ''; auth.gated = !!cfg.gated;
    const back = await finishRedirect();
    if (back && back.error) auth.flash = back.error;
    const me = await get('/api/me');
    if (me && me.user) { auth.user = me.user; useAccount(me.user.email); await pullAndMerge().catch(() => {}); }
  } catch { auth.enabled = false; }
  return auth;
}

function loadGsi() {
  return new Promise((res, rej) => {
    if (window.google && window.google.accounts) return res();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = res; s.onerror = () => rej(new Error('Could not load Google sign-in'));
    document.head.append(s);
  });
}

// Draws the sign-in button into `el`. It always opens Google's account chooser.
export async function mountSignIn(el, onDone, onMsg) {
  if (!auth.clientId) { onMsg('Sign-in is not set up on this server yet.'); return; }
  if (auth.flash) { onMsg(auth.flash); auth.flash = ''; }
  el.innerHTML = '<a class="btn" id="gsign" style="display:inline-flex;gap:10px;align-items:center;text-decoration:none">Sign in with Google</a><div style="width:100%;font-size:13px;color:#5b6777;margin-top:8px">You will choose your account on the next screen.</div>';
  el.style.flexDirection = 'column'; el.style.alignItems = 'center';
  el.querySelector('#gsign').href = googleRedirectUrl(auth.clientId);
}

export async function signOut() {
  await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
  auth.user = null; useAccount(null);
  try { window.google?.accounts.id.disableAutoSelect(); } catch { /* ignore */ }
}
