import crypto from 'node:crypto';

const DAY = 864e5;
const key = () => process.env.ADMIN_PASSWORD || '';
const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const sign = s => crypto.createHmac('sha256', 'du-sesion:' + key()).update(s).digest('base64url');

export const configured = () => key().length >= 8;

export function passwordOk(p) {
  if (!configured() || typeof p !== 'string') return false;
  return crypto.timingSafeEqual(sha(p), sha(key()));
}

export function newSession(days = 30) {
  const body = String(Date.now() + days * DAY);
  return body + '.' + sign(body);
}

export function sessionOk(req) {
  if (!configured()) return false;
  const t = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const [body, sig] = t.split('.');
  if (!body || !sig || !(+body > Date.now())) return false;
  const good = sign(body);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

export const wait = ms => new Promise(r => setTimeout(r, ms));

export async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = '';
  for await (const c of req) { raw += c; if (raw.length > 600000) throw new Error('too_big'); }
  return JSON.parse(raw || '{}');
}
