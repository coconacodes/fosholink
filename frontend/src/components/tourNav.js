/* Screen switcher shown above the phone frame, for judges. */
window.FL = window.FL || {};

FL.tour = [
  { n: 1, label: 'Plot list',    hash: '#/plots' },
  { n: 2, label: 'Visit log',    hash: '#/log' },
  { n: 3, label: 'Confirm',      hash: '#/confirm' },
  { n: 4, label: 'Lot verdict',  hash: '#/lot/L-0390' },
  { n: 5, label: 'Exporter',     hash: '#/exporter' },
  { n: 6, label: 'Refusal',      hash: '#/refusal' }
];

FL.renderTour = function (activeN) {
  var el = document.getElementById('tour');
  el.innerHTML = FL.tour.map(function (t) {
    var on = t.n === activeN ? ' aria-current="page" class="on"' : '';
    return '<a href="' + t.hash + '"' + on + '><b>' + t.n + '</b>' + t.label + '</a>';
  }).join('');
};
