// 최신 동향 필터 + 기법 문서 목차
(function () {
  const items = document.getElementById('items');
  if (items) {
    const $ = (id) => document.getElementById(id);
    const params = new URLSearchParams(location.search);
    if (params.get('tag')) $('tag').value = params.get('tag');
    if (params.get('kind')) $('kind').value = params.get('kind');
    if (params.get('q')) $('q').value = params.get('q');
    const cards = Array.from(items.querySelectorAll('.item'));
    function apply() {
      const q = $('q').value.trim().toLowerCase();
      const kind = $('kind').value, tag = $('tag').value, src = $('source').value;
      const onlySum = $('summarized').checked;
      let n = 0;
      for (const c of cards) {
        const ok = (!q || c.dataset.text.includes(q)) &&
          (!kind || c.dataset.kind === kind) &&
          (!tag || c.dataset.tags.split(' ').includes(tag)) &&
          (!src || c.dataset.source === src) &&
          (!onlySum || c.querySelector('.verify.ok'));
        c.style.display = ok ? '' : 'none';
        if (ok) n++;
      }
      $('count').textContent = `${n}개 항목`;
      const p = new URLSearchParams();
      if (tag) p.set('tag', tag); if (kind) p.set('kind', kind); if (q) p.set('q', q);
      try { history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname); } catch (e) { /* 샌드박스 등 */ }
    }
    ['q', 'kind', 'tag', 'source', 'summarized'].forEach((id) => $(id).addEventListener('input', apply));
    apply();
  }
  const toc = document.getElementById('toc');
  if (toc) {
    document.querySelectorAll('.prose h2, .refs h2').forEach((h, i) => {
      if (!h.id) h.id = 'sec-' + i;
      const a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      toc.appendChild(a);
    });
  }
})();
