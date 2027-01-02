// Reads the public YouTube feed and stores the uploads in data/uploads.json for the app to pick up.
// Runs in GitHub Actions (.github/workflows/sync-youtube.yml). No API key and no dependencies.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const CHANNEL = 'UCWeHq7CysBtkOcLPSfb9Fpg'; // youtube.com/@rimatsaniyah1864
const FILE = 'data/uploads.json';
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`;

const decode = s => s.replace(/&(lt|gt|quot|apos|#39|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", amp: '&' }[e]));
const pick = (xml, re) => decode((xml.match(re) || ['', ''])[1]).trim();

async function readFeed() {
  let last;
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise(r => setTimeout(r, 5000));
    try {
      const res = await fetch(FEED, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`YouTube answered HTTP ${res.status}`);
      return await res.text();
    } catch (e) { last = e; }
  }
  throw last;
}

try {
  const videos = (await readFeed()).split('<entry>').slice(1).map(e => ({
    id: pick(e, /<yt:videoId>([\w-]{11})</),
    title: pick(e, /<title>([^<]*)</),
    published: pick(e, /<published>([^<]*)</),
    short: /href="https:\/\/www\.youtube\.com\/shorts\//.test(e),
    about: pick(e, /<media:description>([^<]*)</).slice(0, 600)
  })).filter(v => v.id && v.title && !Number.isNaN(Date.parse(v.published)));
  if (!videos.length) throw new Error('The feed had no videos');

  // The feed lists only the 15 newest uploads, so keep the older ones already stored.
  const old = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{"videos":[]}')).videos;
  const fresh = new Set(videos.map(v => v.id));
  const all = [...videos, ...old.filter(v => !fresh.has(v.id))].sort((a, b) => Date.parse(b.published) - Date.parse(a.published)).slice(0, 200);
  await mkdir('data', { recursive: true });
  await writeFile(FILE, JSON.stringify({ videos: all }, null, 1) + '\n');
  console.log(`${videos.length} videos in the feed, ${all.length} stored`);
} catch (e) {
  console.log(`::warning::YouTube sync skipped: ${e.message}`);
  // An hourly run may miss; the next one catches up. Any other run should show the problem.
  if (process.env.GITHUB_EVENT_NAME !== 'schedule') process.exitCode = 1;
}
