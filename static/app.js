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

// 표를 폰에서 카드로 보여 줄 때 쓸 열 이름 라벨
(function () {
  document.querySelectorAll('table.table').forEach((t) => {
    const heads = [...t.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    t.querySelectorAll('tbody tr').forEach((tr) => {
      const cells = [...tr.children];
      cells.forEach((td, i) => {
        td.dataset.l = heads[i] || '';
        if (!td.textContent.trim() && !td.querySelector('img,svg')) td.dataset.empty = '';
      });
      // 첫 열이 번호(#)면 숨기고, 그 다음 열을 카드 제목으로
      let lead = 0;
      if (heads[0] === '#') { cells[0] && cells[0].classList.add('num'); lead = 1; }
      cells[lead] && cells[lead].classList.add('lead');
    });
  });
})();
