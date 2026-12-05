/* Screen 1 · Plot list (agent view). Four to six plots, no search, no filters. */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.plotList = function (params) {
  var s = FL.seed;
  var saved = params && params.saved
    ? '<p class="toast" role="status">ভিজিট সংরক্ষিত হয়েছে <span lang="en">Visit saved</span></p>' : '';
  var rows = s.plots.map(function (p) {
    return '' +
      '<a class="plot' + (p.next ? ' plot-next' : '') + '" href="#/log?plot=' + p.id + '">' +
        (p.next ? '<p class="plot-flag">পরের ভিজিট · Next visit</p>' : '') +
        '<div class="plot-main">' +
          '<p class="plot-farmer">' + p.farmer + '</p>' +
          '<p class="plot-crop">' + p.cropBn + ' · <span lang="en">' + p.cropEn + '</span></p>' +
          '<p class="plot-meta">' + p.village + ' · প্লট ' + FL.bnNum(p.id.slice(2)) + '</p>' +
          '<p class="plot-harvest">' + FL.icon.calendar() +
            '<span>রপ্তানির জন্য তোলা যাবে ' + p.harvestBn + ' থেকে</span></p>' +
        '</div>' +
        '<span class="plot-go">' + FL.icon.chevron() + '</span>' +
      '</a>';
  }).join('');

  return '' +
    FL.appBar({ title: 'আমার প্লট', sub: s.agent.bn }) +
    '<section class="screen">' + saved +
      '<p class="kicker">' + s.today.bn + '</p>' +
      '<h1 class="h1">আজ ' + FL.bnNum(s.plots.length) + 'টি প্লট<span class="h1-en" lang="en">' + s.plots.length + ' plots today</span></h1>' +
      '<div class="plots">' + rows + '</div>' +
      FL.demoNote() +
    '</section>' +
    '<a class="fab" href="#/log">' + FL.icon.plus() + '<span>নতুন ভিজিট</span><span class="fab-en" lang="en">New visit</span></a>';
};
