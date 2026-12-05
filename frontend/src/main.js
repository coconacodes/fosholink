/* Hash router with a short enter transition. No network, no storage. */
(function () {
  const routes = [
    { re: /^#\/plots$/, n: 1, s: 'plotList' },
    { re: /^#\/log$/, n: 2, s: 'visitLog' },
    { re: /^#\/confirm$/, n: 3, s: 'confirmation' },
    { re: /^#\/lot\/([\w-]+)$/, n: 4, s: 'lotVerdict', key: 'id' },
    { re: /^#\/exporter$/, n: 5, s: 'exporterList' },
    { re: /^#\/refusal$/, n: 6, s: 'refusal' }
  ];
  const parse = h => { const [path, qs] = (h || '').split('?'); const q = {}; (qs || '').split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); }); return { path, q }; };
  function render() {
    const { path, q } = parse(location.hash); let r, m;
    for (const x of routes) { m = path.match(x.re); if (m) { r = x; break; } }
    if (!r) { location.replace('#/plots'); return; }
    if (r.key) q[r.key] = m[1];
    const app = document.getElementById('app');
    app.innerHTML = `<div class="view enter">${FL.screens[r.s](q)}</div>`;
    FL.watchBar();
    if (FL.screens[r.s].mount) FL.screens[r.s].mount(q);
    FL.renderTour(r.n);
    document.documentElement.lang = (r.n === 4 || r.n === 5) ? 'en' : 'bn';
  }
  window.addEventListener('hashchange', render);
  document.getElementById('picker').addEventListener('click', FL.openPicker);
  render();
})();
