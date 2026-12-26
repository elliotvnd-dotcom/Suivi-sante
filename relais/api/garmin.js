/* Relais entre l'application et Garmin Connect. Il transmet la demande et la réponse, sans rien enregistrer ni écrire dans les journaux.
   La clé Garmin reste sur le téléphone : elle est jointe à chaque demande et n'est jamais conservée ici. */
const GARMIN = 'https://personal.connectapi.garmin.com', APPS = ['https://elliotvnd-dotcom.github.io', 'https://relais-suivi-sante.vercel.app'];
const JOUR = '\\d{4}-\\d{2}-\\d{2}', JETON = '/personalapitoken-service/personal-api/personal-api-key/token';
const PERMIS = [
  `/sleep-service/sleep/dailySleepSummariesByDate\\?startDate=${JOUR}&endDate=${JOUR}`,
  `/usersummary-service/usersummary/daily\\?calendarDate=${JOUR}`,
  `/activitylist-service/activities/search/activities\\?startDate=${JOUR}&endDate=${JOUR}&start=\\d{1,5}&limit=\\d{1,2}`,
  '/download-service/files/activity/\\d{1,20}',
  '/biometric-service/heartRateZones/v2',
].map(m => new RegExp(`^${m}$`));
const entetes = { 'Access-Control-Allow-Origin': APPS[0], 'Access-Control-Allow-Headers': 'authorization, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Expose-Headers': 'retry-after', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store', Vary: 'Origin' };
const refus = (statut, erreur) => Response.json({ erreur }, { status: statut, headers: entetes });

export const OPTIONS = () => new Response(null, { status: 204, headers: entetes });
export const GET = () => new Response('Relais en service.', { headers: { ...entetes, 'Content-Type': 'text/plain; charset=utf-8' } });
export async function POST(demande) {
  if (!APPS.includes(demande.headers.get('origin'))) return refus(403, 'origine');
  const cle = demande.headers.get('authorization') || '';
  let chemin; try { ({ chemin } = await demande.json()); } catch { return refus(400, 'demande'); }
  const jeton = chemin === JETON;
  if (typeof chemin !== 'string' || !(jeton || PERMIS.some(m => m.test(chemin)))) return refus(403, 'chemin');
  if (!(jeton ? /^ApiKey \S{8,4000}$/ : /^Bearer \S{8,8000}$/).test(cle)) return refus(401, 'cle');
  try {
    const r = await fetch(GARMIN + chemin, { method: jeton ? 'POST' : 'GET', redirect: 'error', signal: AbortSignal.timeout(25000), headers: { Authorization: cle, Accept: chemin.startsWith('/download') ? 'application/x-zip-compressed' : jeton ? '*/*' : 'application/json' } });
    const h = { ...entetes, 'Content-Type': r.headers.get('content-type') || 'application/octet-stream' };
    if (r.headers.get('retry-after')) h['Retry-After'] = r.headers.get('retry-after');
    return new Response(r.status === 204 ? null : r.body, { status: r.status, headers: h });
  } catch { return refus(502, 'garmin'); }
}
