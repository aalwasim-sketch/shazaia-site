(() => {
  const s = document.currentScript, base = new URL('.', s.src).href, n = +s.dataset.count || 4;
  fetch(base + 'data/videos.json').then(r => r.json()).then(d => {
    const host = document.createElement('div'); s.after(host);
    const root = host.attachShadow({mode:'open'});
    const e = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const items = (d.videos || []).slice(0, n).map(v => `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg" alt=""><span>${e(v.title)}</span></a>`).join('');
    root.innerHTML = `<style>
      .w{direction:rtl;font-family:Tajawal,system-ui,sans-serif;border:1px solid #C9962E;border-radius:14px;padding:12px;background:#102030;color:#E8EEF5}
      .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
      a{color:inherit;text-decoration:none;font-size:14px}img{width:100%;border-radius:8px;display:block}span{display:block;padding-top:4px}
      .m{display:block;text-align:center;margin-top:10px;color:#C9962E;font-weight:700}</style>
      <div class="w"><div class="g">${items}</div><a class="m" href="${base}" target="_blank" rel="noopener">المزيد في الموقع</a></div>`;
  }).catch(() => {});
})();
