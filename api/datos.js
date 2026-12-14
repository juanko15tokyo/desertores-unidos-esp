import { head } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const b = await head('datos.json');
    const r = await fetch(b.url + '?v=' + new Date(b.uploadedAt).getTime(), { cache: 'no-store' });
    if (!r.ok) throw new Error('fetch');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).send(await r.text());
  } catch {
    return res.status(404).json({ error: 'sin_datos' }); // la web usa datos.json del repositorio
  }
}
