// ============================================================
// ACCOUNT — optional Supabase Auth + cloud saves.
// Passwords are handled only by Supabase Auth. The game keeps a local save for
// offline play and mirrors it to a private game_saves row after sign-in.
// ============================================================
const ACCOUNT_CONFIG = {
  url: window.SLOPTROPICA_SUPABASE_URL || 'https://zoxwdrnclcnjjcqzgpnp.supabase.co',
  key: window.SLOPTROPICA_SUPABASE_ANON_KEY || 'sb_publishable_6SwM74GPe30naTjobSxOmg_ZHCROS9u',
};
const ACCOUNT_KEY = 'sloptropica-auth-v1';
const ACCOUNT = { session: null, user: null, busy: false, error: '', saveTimer: null, ready: false };

function accountConfigured() { return !!(ACCOUNT_CONFIG.url && ACCOUNT_CONFIG.key); }
function accountHeaders(accessToken) {
  return { apikey: ACCOUNT_CONFIG.key, Authorization: `Bearer ${accessToken || ACCOUNT_CONFIG.key}`, 'Content-Type': 'application/json' };
}
async function accountFetch(path, options = {}, accessToken) {
  const res = await fetch(`${ACCOUNT_CONFIG.url}${path}`, { ...options, headers: { ...accountHeaders(accessToken), ...(options.headers || {}) } });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.msg || body?.message || body?.error_description || 'Account request failed');
  return body;
}
function accountRemember() {
  try { if (ACCOUNT.session) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(ACCOUNT.session)); else localStorage.removeItem(ACCOUNT_KEY); } catch (e) { }
}
function accountReadSession() { try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || 'null'); } catch (e) { return null; } }
function accountLabel() { return ACCOUNT.user ? (ACCOUNT.user.user_metadata?.username || ACCOUNT.user.email || 'Account') : 'Account'; }
function accountStatus() { return ACCOUNT.user ? `Signed in as ${accountLabel()}` : 'Play offline or sign in to sync your save.'; }
function accountSetSession(session) {
  ACCOUNT.session = session || null; ACCOUNT.user = session?.user || null; ACCOUNT.ready = true; accountRemember();
  if (typeof updateHud === 'function') updateHud();
}
async function accountRefresh() {
  const old = accountReadSession();
  if (!old?.refresh_token) return false;
  try { const next = await accountFetch('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: old.refresh_token }) }); accountSetSession(next); return true; }
  catch (e) { accountSetSession(null); return false; }
}
async function accountInit() {
  if (!accountConfigured()) { ACCOUNT.ready = true; return; }
  const old = accountReadSession();
  if (!old?.access_token) { ACCOUNT.ready = true; return; }
  try { const user = await accountFetch('/auth/v1/user', {}, old.access_token); accountSetSession({ ...old, user }); }
  catch (e) { await accountRefresh(); }
}
async function accountSignUp({ email, username, password }) {
  const data = await accountFetch('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email, password, data: { username } }) });
  if (data.access_token) { accountSetSession(data); await accountUpsertProfile(username); }
  else ACCOUNT.error = 'Check your email to confirm your account, then sign in.';
  return data;
}
async function accountSignOut() { accountSetSession(null); ACCOUNT.error = ''; }
function accountQueueSave(save) {
  if (!ACCOUNT.user || !save || ACCOUNT.busy) return;
  clearTimeout(ACCOUNT.saveTimer);
  ACCOUNT.saveTimer = setTimeout(() => { void accountPushSave(save); }, 1000);
}
async function accountPushSave(save) {
  if (!ACCOUNT.user || !ACCOUNT.session?.access_token) return;
  try {
    ACCOUNT.busy = true;
    const payload = { user_id: ACCOUNT.user.id, save, updated_at: save.updatedAt || new Date().toISOString() };
    try { await accountFetch('/rest/v1/game_saves?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(payload) }, ACCOUNT.session.access_token); }
    catch (tableError) {
      const data = await accountFetch('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ data: { ...(ACCOUNT.user.user_metadata || {}), game_save: save, game_save_updated_at: payload.updated_at } }) }, ACCOUNT.session.access_token);
      if (data?.user) ACCOUNT.user = data.user;
    }
  } catch (e) { ACCOUNT.error = e.message; }
  finally { ACCOUNT.busy = false; }
}
async function accountPullSave() {
  if (!ACCOUNT.user || !ACCOUNT.session?.access_token || typeof newSave !== 'function') return;
  try {
    let remote = null, remoteUpdatedAt = '';
    try {
      const rows = await accountFetch(`/rest/v1/game_saves?select=save,updated_at&user_id=eq.${encodeURIComponent(ACCOUNT.user.id)}&limit=1`, {}, ACCOUNT.session.access_token);
      remote = rows?.[0]?.save || null; remoteUpdatedAt = rows?.[0]?.updated_at || '';
    } catch (tableError) { remote = ACCOUNT.user.user_metadata?.game_save || null; remoteUpdatedAt = ACCOUNT.user.user_metadata?.game_save_updated_at || ''; }
    const local = typeof loadGame === 'function' ? loadGame() : null;
    if (!remote) { if (local) await accountPushSave(local); return; }
    const rt = Date.parse(remote.updatedAt || remoteUpdatedAt) || 0;
    const lt = Date.parse(local?.updatedAt || '') || 0;
    if (rt > lt && typeof window.__slopApplyRemoteSave === 'function') window.__slopApplyRemoteSave({ ...newSave(remote.name, remote.look), ...remote });
  } catch (e) { ACCOUNT.error = e.message; }
}
async function accountUpsertProfile(username) {
  if (!ACCOUNT.user || !ACCOUNT.session?.access_token || !accountValidUsername(username)) return;
  try { await accountFetch('/rest/v1/game_profiles?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: ACCOUNT.user.id, username }) }, ACCOUNT.session.access_token); }
  catch (e) { ACCOUNT.error = e.message; }
}
function accountErrorMessage() { return ACCOUNT.error ? `<p class="account-error">${esc(ACCOUNT.error)}</p>` : ''; }
function accountClose() { const wasTitle = mode === 'title'; closeModal(); if (wasTitle && typeof showTitle === 'function') showTitle(); }

function accountUsername(value) { return String(value || '').trim().toLowerCase(); }
function accountEmail(value) { return String(value || '').trim().toLowerCase(); }
function accountValidUsername(value) { return /^[a-z][a-z0-9_-]{2,15}$/.test(accountUsername(value)); }
function accountValidPassword(value) { return String(value || '').length >= 8; }
function accountApplyRemoteSave(save) {
  if (!save || typeof newSave !== 'function') return;
  S = save; saveDue = false;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { }
  if (typeof updateHud === 'function') updateHud();
  if (typeof toast === 'function') toast('Cloud save loaded. Your adventure is ready.');
  if (mode === 'title' && typeof showTitle === 'function' && !modalOpen()) showTitle();
}
window.__slopApplyRemoteSave = accountApplyRemoteSave;
function accountShowForm(kind = 'signin') {
  const signup = kind === 'signup';
  openModal(`<div class="account-panel"><div class="panel-head"><div><p class="eyebrow">Sloptropica account</p><h2>${signup ? 'Create your captain' : 'Welcome back'}</h2></div><button class="btn small" id="bAccountClose">Close</button></div>
    <p class="account-lede">${signup ? 'Save your character and island progress across devices.' : 'Continue your cloud-saved adventure.'}</p>
    <form id="accountForm" class="auth-form" novalidate>
      ${signup ? '<label>Username<input id="accountUsername" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="captain_starfish" required></label><label>Email<input id="accountEmail" type="email" autocomplete="email" placeholder="you@example.com" required></label>' : '<label>Email<input id="accountEmail" type="email" autocomplete="email" placeholder="you@example.com" required></label>'}
      <label>Password<input id="accountPassword" type="password" minlength="8" autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="8 or more characters" required></label>
      ${signup ? '<p class="account-hint">Usernames use letters, numbers, underscores or dashes. Passwords are secured by Supabase.</p>' : ''}
      <button class="btn big primary" id="bAccountSubmit" type="submit">${signup ? 'Create account' : 'Sign in'}</button>
    </form>${accountErrorMessage()}
    <div class="account-switch"><span>${signup ? 'Already have an account?' : 'New to Sloptropica?'}</span><button class="btn small" id="bAccountSwitch" type="button">${signup ? 'Sign in' : 'Create account'}</button></div>
  </div>`, 'account-modal');
  $('bAccountClose').onclick = accountClose;
  $('bAccountSwitch').onclick = () => accountShowForm(signup ? 'signin' : 'signup');
  $('accountForm').onsubmit = async (event) => {
    event.preventDefault(); if (ACCOUNT.busy) return;
    const username = signup ? accountUsername($('accountUsername').value) : '', email = accountEmail($('accountEmail').value), password = $('accountPassword').value;
    ACCOUNT.error = '';
    if (signup && !accountValidUsername(username)) { ACCOUNT.error = 'Use 3–16 characters starting with a letter.'; accountShowForm(kind); return; }
    if (!email.includes('@')) { ACCOUNT.error = 'Enter a valid email address.'; accountShowForm(kind); return; }
    if (!accountValidPassword(password)) { ACCOUNT.error = 'Use a password with at least 8 characters.'; accountShowForm(kind); return; }
    ACCOUNT.busy = true; $('bAccountSubmit').disabled = true; $('bAccountSubmit').textContent = signup ? 'Creating…' : 'Signing in…';
    try {
      if (signup) await accountSignUp({ username, password, email });
      else await accountSignIn({ password, email });
      if (ACCOUNT.user) accountShowSignedIn(); else accountShowForm(kind);
    } catch (e) { ACCOUNT.error = e.message; accountShowForm(kind); }
    finally { ACCOUNT.busy = false; }
  };
}
async function accountSignIn(args) { return accountSignInInner(args); }
async function accountSignInInner({ email, password }) {
  const data = await accountFetch('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) });
  accountSetSession(data); await accountUpsertProfile(ACCOUNT.user?.user_metadata?.username || ''); await accountPullSave(); return data;
}
function accountShowSignedIn() {
  openModal(`<div class="account-panel"><div class="panel-head"><div><p class="eyebrow">Sloptropica account</p><h2>${esc(accountLabel())}</h2></div><button class="btn small" id="bAccountClose">Close</button></div>
    <p class="account-lede">${esc(accountStatus())}</p><div class="account-card"><span class="cloud-dot"></span><strong>Cloud save connected</strong><span>Your progress syncs after each safe save.</span></div>
    ${accountErrorMessage()}<div class="row left"><button class="btn primary" id="bAccountSync">Sync now</button><button class="btn" id="bAccountSignOut">Sign out</button></div>
    <details class="account-password"><summary>Change password</summary><form id="accountPasswordForm" class="auth-form"><label>New password<input id="accountNewPassword" type="password" minlength="8" autocomplete="new-password"></label><button class="btn small primary" type="submit">Update password</button></form></details>
  </div>`, 'account-modal');
  $('bAccountClose').onclick = accountClose;
  $('bAccountSync').onclick = async () => { if (S) { saveNow(); await accountPushSave(S); toast('Cloud save synced.'); } };
  $('bAccountSignOut').onclick = async () => { await accountSignOut(); closeModal(); if (typeof showTitle === 'function' && mode === 'title') showTitle(); };
  $('accountPasswordForm').onsubmit = async (e) => { e.preventDefault(); const password = $('accountNewPassword').value; if (!accountValidPassword(password)) { ACCOUNT.error = 'Use a password with at least 8 characters.'; accountShowSignedIn(); return; } try { await accountFetch('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ password }) }, ACCOUNT.session.access_token); toast('Password updated.'); } catch (err) { ACCOUNT.error = err.message; accountShowSignedIn(); } };
}
function openAccountModal() {
  if (!accountConfigured()) { openModal('<div class="account-panel"><div class="panel-head"><h2>Accounts are being prepared</h2><button class="btn small" id="bAccountClose">Close</button></div><p>Cloud accounts are not configured on this build yet. Your progress is still safe on this device.</p><button class="btn primary" id="bAccountClose2">Okay</button></div>', 'account-modal'); $('bAccountClose').onclick = accountClose; $('bAccountClose2').onclick = accountClose; return; }
  if (ACCOUNT.user) accountShowSignedIn(); else accountShowForm('signin');
}
function accountBoot() { void accountInit().then(() => { if (typeof updateHud === 'function') updateHud(); }); }
