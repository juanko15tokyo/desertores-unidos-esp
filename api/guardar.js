import { put } from '@vercel/blob';
import { sessionOk, readJson } from './_auth.js';

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!sessionOk(req)) return res.status(401).json({ error: 'sesion' });
  let d;
  try { d = await readJson(req); } catch { return res.status(400).json({ error: 'json' }); }
  if (!isObj(d) || !isObj(d.club) || !isObj(d.conv) || !isObj(d.jugadores) || !isObj(d.partidos))
    return res.status(400).json({ error: 'formato' });
  const json = JSON.stringify({ club: d.club, conv: d.conv, jugadores: d.jugadores, partidos: d.partidos }, null, 1);
  if (json.length > 500000) return res.status(413).json({ error: 'grande' });
  try {
    await put('datos.json', json, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: 'almacen', detalle: String(e && e.message || e).slice(0, 200) });
  }
}
