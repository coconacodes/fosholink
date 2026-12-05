/* Screen 5 · Exporter lot list. Segmented Hold · Test · Clear, lots grouped by verdict. */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.exporterList = function (params) {
  var only = params.v;
  var order = ['hold', 'test', 'clear'];
  var lots = FL.seed.lots;

  var seg = order.map(function (v) {
    var n = lots.filter(function (l) { return l.verdict === v; }).length;
    var on = only === v;
    return '<a class="seg seg-' + v + (on ? ' on' : '') + '" href="#/exporter' + (on ? '' : '?v=' + v) + '"' +
      (on ? ' aria-current="true"' : '') + '><span class="chip-dot"></span>' + FL.verdictText[v].en + ' <b>' + n + '</b></a>';
  }).join('');

  var groups = order.filter(function (v) { return !only || only === v; }).map(function (v) {
    var rows = lots.filter(function (l) { return l.verdict === v; }).map(function (l) {
      return '<a class="lot" href="#/lot/' + l.id + '">' +
        '<div class="lot-main"><p class="lot-farmer">' + l.farmer + '</p>' +
        '<p class="lot-sub">' + l.crop + ' · harvest ' + l.harvest + '</p>' +
        '<p class="lot-id">Lot ' + l.id + '</p></div>' +
        FL.verdictChip(v) + '</a>';
    }).join('');
    return '<p class="group-h group-' + v + '">' + FL.verdictText[v].en + ' <span>' + FL.verdictText[v].bn + '</span></p>' + rows;
  }).join('');

  return '' +
    FL.appBar({ title: 'Lots this week', sub: 'Exporter view · ' + lots.length + ' lots', lang: 'en' }) +
    '<section class="screen exporter">' +
      '<nav class="segs" aria-label="Filter by verdict">' + seg + '</nav>' +
      (only ? '<a class="link seg-reset" href="#/exporter">Show all lots</a>' : '') +
      '<div class="lots">' + groups + '</div>' +
      FL.demoNote() +
    '</section>';
};
