/* Retours des coureurs : un message par fichier, dans un stockage privé relié au projet. Lecture et suppression avec un code, connu du seul propriétaire.
   Rien d'autre que le message, le prénom s'il est donné, la version et le type de téléphone. L'adresse IP sert à limiter les envois, en mémoire, et n'est jamais enregistrée. */
import { createHash, timingSafeEqual, randomUUID } from 'node:crypto';
import { put, list, get, del } from '@vercel/blob';
const APPS = ['https://elliotvnd-dotcom.github.io', 'https://relais-suivi-sante.vercel.app'], TYPES = ['bug', 'idee', 'coach', 'autre'], DOSSIER = 'retours/', NOM = /^retours\/[\w.-]{10,80}\.json$/;
const entetes = o => ({ 'Access-Control-Allow-Origin': APPS.includes(o) ? o : APPS[0], 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST, PUT, OPTIONS', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store', Vary: 'Origin' });
const dit = (d, corps, statut = 200) => Response.json(corps, { status: statut, headers: entetes(d.headers.get('origin')) });
const passages = new Map();
function trop(cle, max, minutes) { const t = Date.now(), L = (passages.get(cle) || []).filter(x => t - x < minutes * 6e4); if (passages.size > 5000) passages.clear(); if (L.length >= max) return true; L.push(t); passages.set(cle, L); return false; }
const bloque = (cle, max) => (passages.get(cle) || []).filter(x => Date.now() - x < 9e5).length >= max;
const pret = () => !!(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN), h = s => createHash('sha256').update(s).digest();
const net = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, n) : '';
const ip = d => (d.headers.get('x-forwarded-for') || '').split(',')[0].trim() || '?';

export const OPTIONS = d => new Response(null, { status: 204, headers: entetes(d.headers.get('origin')) });
export async function POST(d) {
  if (!APPS.includes(d.headers.get('origin'))) return dit(d, { erreur: 'origine' }, 403);
  const brut = await d.text(); if (brut.length > 12000) return dit(d, { erreur: 'long' }, 413);
  const envoi = trop('e' + ip(d), 5, 10) || trop('tous', 60, 60); if (envoi) return dit(d, { erreur: 'trop' }, 429);
  let m; try { m = JSON.parse(brut); } catch { return dit(d, { erreur: 'demande' }, 400); }
  const texte = net(m?.texte, 2000); if (texte.length < 3 || !TYPES.includes(m.type)) return dit(d, { erreur: 'demande' }, 400);
  if (!pret()) return dit(d, { erreur: 'stockage' }, 503);
  const date = new Date().toISOString();
  try { await put(`${DOSSIER}${date.replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}.json`, JSON.stringify({ date, type: m.type, texte, prenom: net(m.prenom, 40), version: net(m.version, 40), appareil: net(m.appareil, 40) }), { access: 'private', contentType: 'application/json', addRandomSuffix: false }); return dit(d, { ok: true }); }
  catch (e) { console.error('retours, écriture :', e?.name); return dit(d, { erreur: 'stockage' }, 503); }
}
/* Lecture et suppression : même adresse, avec le code dans le corps de la demande */
export async function PUT(d) {
  if (d.headers.get('origin') !== APPS[1]) return dit(d, { erreur: 'origine' }, 403);
  const code = process.env.RETOURS_CODE || ''; if (code.length < 12) return dit(d, { erreur: 'sans-code' }, 503);
  let m; try { m = await d.json(); } catch { return dit(d, { erreur: 'demande' }, 400); }
  const rate = 'c' + ip(d); if (bloque(rate, 8) || bloque('codes', 100)) return dit(d, { erreur: 'trop' }, 429);
  if (!timingSafeEqual(h(String(m?.code ?? '')), h(code))) { trop(rate, 99, 15); trop('codes', 999, 15); return dit(d, { erreur: 'code' }, 401); }
  if (!pret()) return dit(d, { erreur: 'stockage' }, 503);
  try {
    if (m.supprime) { if (!NOM.test(m.supprime)) return dit(d, { erreur: 'demande' }, 400); await del(m.supprime); return dit(d, { ok: true }); }
    let L = [], cursor; do { const r = await list({ prefix: DOSSIER, limit: 1000, cursor }); L.push(...r.blobs); cursor = r.hasMore ? r.cursor : null; } while (cursor && L.length < 5000);
    const noms = L.map(b => b.pathname).sort().reverse(), R = [];
    for (let i = 0; i < Math.min(300, noms.length); i += 20) R.push(...await Promise.all(noms.slice(i, Math.min(300, i + 20)).map(async id => { try { const r = await get(id, { access: 'private' }); return r?.statusCode === 200 ? { id, ...await new Response(r.stream).json() } : null; } catch { return null; } })));
    return dit(d, { total: noms.length, illisibles: R.filter(x => !x).length, retours: R.filter(Boolean) });
  } catch (e) { console.error('retours, lecture :', e?.name); return dit(d, { erreur: 'stockage' }, 503); }
}
