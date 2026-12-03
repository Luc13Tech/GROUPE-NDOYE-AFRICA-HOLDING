// Comptage anonyme des visites, inscription express et envoi des demandes vers l'administration.
import { API_BASE_URL } from './api';

const VID_KEY = 'gnah_vid';
const PROFILE_KEY = 'gnah_profile';

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* navigation privée : sans conséquence */ } },
};

/** Identifiant aléatoire du navigateur (aucune donnée personnelle). */
function visitorId() {
  let id = store.get(VID_KEY);
  if (!id || !/^[A-Za-z0-9-]{8,64}$/.test(id)) {
    id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    store.set(VID_KEY, id);
  }
  return id;
}

let lastPath = '';
/** Signale une page vue (une fois par changement de page). */
export function trackPage(path, lang) {
  if (!path || path === lastPath || path.startsWith('/admin')) return;
  lastPath = path;
  // Pas de comptage pendant le développement local ni pour les robots déclarés.
  if (/^(localhost|127\.)/.test(window.location.hostname) || navigator.webdriver) return;
  let ref = '';
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== window.location.host) ref = `${r.protocol}//${r.host}/`;
  } catch { /* référent illisible */ }
  const body = JSON.stringify({
    vid: visitorId(),
    path: path.replace(/[^A-Za-z0-9/_-]/g, '').slice(0, 120) || '/',
    ref,
    lang,
    tz: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })(),
    w: window.innerWidth || 0,
  });
  fetch(`${API_BASE_URL}/api/track`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true, credentials: 'omit' }).catch(() => {});
}

/** Profil mémorisé après l'inscription express (préremplit les formulaires suivants). */
export function readProfile() {
  try {
    const p = JSON.parse(store.get(PROFILE_KEY) || 'null');
    return p && typeof p.email === 'string' && p.email ? p : null;
  } catch {
    return null;
  }
}
export function saveProfile(p) { store.set(PROFILE_KEY, JSON.stringify({ name: p.name, email: p.email, phone: p.phone || '', country: p.country || '' })); }
export function clearProfile() { try { localStorage.removeItem(PROFILE_KEY); } catch { /* sans conséquence */ } }

// Appels à l'API : le cookie de l'espace client (httpOnly, posé par l'API) accompagne chaque appel.
async function call(path, { method = 'GET', body } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'include',
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Erreur ${res.status}`);
      err.status = res.status;
      err.details = data.details;
      throw err;
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}
const post = (path, payload) => call(path, { method: 'POST', body: payload });

export const registerUser = (contact, lang) => post('/api/client/register', { contact, consent: true, lang, website: '' });
export const postRequest = (payload) => post('/api/requests', { ...payload, website: '' });

// Espace client (connexion par code reçu par e-mail).
export const clientMe = () => call('/api/client/me');
export const requestCode = (email, lang) => post('/api/client/code', { email, lang });
export const verifyCode = (email, code) => post('/api/client/verify', { email, code });
export const updateMe = (data) => call('/api/client/me', { method: 'PATCH', body: data });
export const logoutClient = () => post('/api/client/logout', {});
