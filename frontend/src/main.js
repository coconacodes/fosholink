/* Hash router. Renders one screen into the phone frame. No network calls,
   no storage: refreshing the page resets the mockup. */
(function () {
  var routes = [
    { re: /^#\/plots$/,          n: 1, screen: 'plotList' },
    { re: /^#\/log$/,            n: 2, screen: 'visitLog' },
    { re: /^#\/confirm$/,        n: 3, screen: 'confirmation' },
    { re: /^#\/lot\/([\w-]+)$/,  n: 4, screen: 'lotVerdict', key: 'id' },
    { re: /^#\/exporter$/,       n: 5, screen: 'exporterList' },
    { re: /^#\/refusal$/,        n: 6, screen: 'refusal' }
  ];

  function parse(hash) {
    var parts = (hash || '').split('?');
    var params = {};
    (parts[1] || '').split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
    });
    return { path: parts[0], params: params };
  }

  function render() {
    var h = parse(window.location.hash);
    var route = null, m = null;
    for (var i = 0; i < routes.length; i++) {
      m = h.path.match(routes[i].re);
      if (m) { route = routes[i]; break; }
    }
    if (!route) { window.location.replace('#/plots'); return; }
    if (route.key) h.params[route.key] = m[1];

    var app = document.getElementById('app');
    var screen = FL.screens[route.screen];
    app.innerHTML = screen(h.params);
    app.scrollTop = 0; window.scrollTo(0, 0);
    if (screen.mount) screen.mount(h.params);
    FL.renderTour(route.n);
    document.documentElement.lang = route.n === 4 || route.n === 5 ? 'en' : 'bn';
  }

  window.addEventListener('hashchange', render);
  render();
})();
