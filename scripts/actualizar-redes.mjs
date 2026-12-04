// Actualiza las cifras de src/data/redes.json con las APIs oficiales.
// Lo ejecuta GitHub Actions (.github/workflows/redes.yml). Cada red solo se
// consulta si su secreto existe; si una falla, se conservan sus cifras anteriores.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/redes.json', import.meta.url);
const YT_CHANNEL = 'UCerIzE45MzwNOd2ELJnB6Lw';
const env = process.env;

async function json(url, init) {
  const r = await fetch(url, init);
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${r.status} ${JSON.stringify(body).slice(0, 200)}`);
  return body;
}

const sources = {
  async youtube() {
    if (!env.YT_API_KEY) return null;
    const d = await json(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${YT_CHANNEL}&key=${env.YT_API_KEY}`);
    const s = d.items?.[0]?.statistics;
    if (!s) throw new Error('canal no encontrado');
    return { followers: s.hiddenSubscriberCount ? null : Number(s.subscriberCount), videos: Number(s.videoCount) };
  },
  async instagram() {
    if (!env.IG_TOKEN) return null;
    const d = await json(`https://graph.instagram.com/me?fields=followers_count,media_count&access_token=${env.IG_TOKEN}`);
    return { followers: d.followers_count, videos: d.media_count };
  },
  async personal() {
    const { TIKTOK_CLIENT_KEY: key, TIKTOK_CLIENT_SECRET: secret, TIKTOK_REFRESH_TOKEN: refresh } = env;
    if (!key || !secret || !refresh) return null;
    const t = await json('https://open.tiktokapis.com/v2/oauth/token/', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_key: key, client_secret: secret, grant_type: 'refresh_token', refresh_token: refresh }),
    });
    const d = await json('https://open.tiktokapis.com/v2/user/info/?fields=follower_count,likes_count,video_count', {
      headers: { authorization: `Bearer ${t.access_token}` },
    });
    const u = d.data?.user ?? {};
    return { followers: u.follower_count, likes: u.likes_count, videos: u.video_count };
  },
};

const data = JSON.parse(await readFile(FILE, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
let changed = false;

for (const [id, get] of Object.entries(sources)) {
  const acc = data.accounts.find((a) => a.id === id);
  if (!acc) continue;
  try {
    const nums = await get();
    if (!nums) { console.log(`${id}: sin credenciales, se omite`); continue; }
    for (const [k, v] of Object.entries(nums)) if (typeof v === 'number' || v === null) acc[k] = v;
    acc.updated = today;
    changed = true;
    console.log(`${id}: ${JSON.stringify(nums)}`);
  } catch (e) {
    console.log(`${id}: error, se mantienen las cifras anteriores (${e.message})`);
  }
}

if (changed) await writeFile(FILE, JSON.stringify(data, null, 2) + '\n');
