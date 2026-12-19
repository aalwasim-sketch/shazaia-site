const $ = id => document.getElementById(id);
const j = async u => { try { const r = await fetch(u, {cache:'no-cache'}); return r.ok ? await r.json() : null } catch { return null } };
const esc = s => String(s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => { const t = d ? new Date(d) : null; return t && !isNaN(t.getTime()) ? t.toLocaleDateString('ar-SA',{year:'numeric',month:'long',day:'numeric'}) : '' };

function vid(id, title) {
  const b = document.createElement('button');
  b.className = 'vid'; b.type = 'button'; b.setAttribute('aria-label', 'تشغيل: ' + title);
  b.innerHTML = `<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg">`;
  b.onclick = () => {
    b.classList.add('on');
    b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  };
  return b;
}
function card(id, title, sub) {
  const c = document.createElement('article'); c.className = 'card';
  c.appendChild(vid(id, title));
  c.insertAdjacentHTML('beforeend', `<h3>${esc(title)}</h3><small>${esc(sub)}</small>`);
  return c;
}
const empty = (el, msg) => el.innerHTML = `<p class="empty">${msg}</p>`;

(async () => {
  const [cfg, v, a, c] = await Promise.all([j('data/config.json'), j('data/videos.json'), j('data/articles.json'), j('data/curated.json')]);
  if (cfg) {
    document.title = `${cfg.name} | سفر وسياحة`;
    $('siteName').textContent = cfg.name; $('tagline').textContent = cfg.tagline;
    $('ver').textContent = cfg.version; $('subBtn').href = cfg.channelUrl + '?sub_confirmation=1';
  }
  const vids = (v && v.videos) || [];
  if (vids.length) {
    const h = vids[0]; $('heroVideo').appendChild(vid(h.id, h.title));
    vids.forEach(x => $('myVideos').appendChild(card(x.id, x.title, fmt(x.published))));
  } else {
    $('heroVideo').innerHTML = '';
    empty($('myVideos'), 'ستظهر فيديوهاتك هنا بعد أول تشغيل للتحديث التلقائي.');
  }
  const arts = (a && a.articles) || [];
  const topics = ['الكل', ...new Set(arts.map(x => x.topic))];
  const draw = t => {
    const list = arts.filter(x => t === 'الكل' || x.topic === t);
    $('newsList').innerHTML = list.length ? list.map(x => `<li><a href="${esc(x.link)}" target="_blank" rel="noopener nofollow">${esc(x.title)}</a><small>${esc(x.source)} · ${fmt(x.date)}</small></li>`).join('') : '<li class="empty">لا توجد مقالات بعد.</li>';
  };
  if (arts.length) {
    topics.forEach((t, i) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = t; b.setAttribute('aria-pressed', i === 0);
      b.onclick = () => { [...$('chips').children].forEach(k => k.setAttribute('aria-pressed', k === b)); draw(t) }; $('chips').appendChild(b) });
  }
  draw('الكل');
  const items = ((c && c.items) || []).filter(x => /^[\w-]{11}$/.test(x.id));
  items.length ? items.forEach(x => $('curated').appendChild(card(x.id, x.title, x.author))) : empty($('curated'), 'لم تُضف مختارات بعد.');
})();
