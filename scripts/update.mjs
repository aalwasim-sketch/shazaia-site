// يسحب فيديوهاتك من يوتيوب وعناوين مقالات السفر، ويحفظها في مجلد data
import { readFile, writeFile } from 'node:fs/promises';

const cfg = JSON.parse(await readFile('data/config.json', 'utf8'));
const dec = s => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? dec(m[1]) : ''; };
const get = async u => { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (site-updater)' } }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); };
const save = (f, o) => writeFile(f, JSON.stringify(o, null, 1) + '\n');

const extractIds = html => [...new Set(html.match(/watch\?v=([\w-]{11})/g)?.map(m => m.split('=')[1]) || [])];

const fetchVideos = async () => {
  try {
    const xml = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${cfg.channelId}`);
    return xml.split('<entry>').slice(1).map(e => ({ id: tag(e, 'yt:videoId'), title: tag(e, 'title'), published: tag(e, 'published') })).filter(v => v.id);
  } catch (e) {
    console.error('YouTube RSS failed:', e.message);
    try {
      const html = await get(cfg.channelUrl + '/videos');
      return extractIds(html).map(id => ({ id, title: '', published: new Date().toISOString() })).slice(0, 20);
    } catch (e2) {
      console.error('YouTube fallback failed:', e2.message);
      return null;
    }
  }
};

try {
  const videos = await fetchVideos();
  if (videos && videos.length) { await save('data/videos.json', { updated: new Date().toISOString(), videos }); console.log('videos:', videos.length); }
  else if (!videos) { console.error('videos failed, keeping old data.'); }
} catch (e) { console.error('videos failed, keeping old data:', e.message); }

try {
  const all = [];
  for (const { topic, q } of cfg.queries) {
    try {
      const xml = await get(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=ar&gl=SA&ceid=SA:ar`);
      for (const it of xml.split('<item>').slice(1, 21)) {
        const source = tag(it, 'source');
        let title = tag(it, 'title'); if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
        all.push({ topic, title, source, link: tag(it, 'link'), date: new Date(tag(it, 'pubDate')).toISOString() });
      }
    } catch (e) { console.error('query failed:', q, e.message); }
  }
  const seen = new Set();
  const articles = all.filter(a => a.title && a.link && !seen.has(a.title) && seen.add(a.title)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 90);
  if (articles.length) { await save('data/articles.json', { updated: new Date().toISOString(), articles }); console.log('articles:', articles.length); }
} catch (e) { console.error('articles failed:', e.message); }
