import { configured, passwordOk, newSession, sessionOk, wait, readJson } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!configured()) return res.status(503).json({ error: 'sin_configurar' });
  if (req.method === 'GET') return res.status(sessionOk(req) ? 200 : 401).json({ ok: sessionOk(req) });
  if (req.method !== 'POST') return res.status(405).end();
  let body = {};
  try { body = await readJson(req); } catch { return res.status(400).json({ error: 'json' }); }
  if (!passwordOk(body.password)) { await wait(1200); return res.status(401).json({ error: 'clave' }); }
  return res.status(200).json({ token: newSession(body.mantener ? 30 : 1) });
}
