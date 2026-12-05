/* Screen 4 · Lot verdict, the core output. One lot, one chip,
   every reason with its source. No "safe", no certification language. */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.lotVerdict = function (params) {
  var lot = FL.seed.lots.filter(function (l) { return l.id === params.id; })[0] || FL.seed.lots[2];
  var t = FL.verdictText[lot.verdict];
  var subline = {
    hold: 'এই লট কিনবেন না বা পাঠাবেন না <span lang="en">Don’t buy or ship this lot.</span>',
    test: 'পাঠানোর আগে ল্যাবে পরীক্ষা করুন <span lang="en">Send it to the lab before shipping.</span>',
    clear: 'রেকর্ডে সমস্যা নেই — ল্যাব ফলাফল নয় <span lang="en">No problem in the record. This is not a lab result.</span>'
  }[lot.verdict];

  var reasons = lot.reasons.map(function (r, i) {
    return '<li class="reason">' +
      '<span class="reason-n">' + (i + 1) + '</span>' +
      '<div><p class="reason-en">' + r.en + '</p>' +
      '<p class="reason-bn">' + r.bn + '</p>' +
      '<p class="reason-src">Source: ' + r.src + '</p></div></li>';
  }).join('');

  return '' +
    FL.appBar({ title: 'Lot ' + lot.id, sub: lot.farmer + ' · ' + lot.crop, back: '#/exporter', lang: 'en' }) +
    '<section class="screen verdict verdict-' + lot.verdict + '">' +
      '<div class="v-head">' +
        FL.verdictChip(lot.verdict, 'lg') +
        '<p class="v-bn">' + t.bn + '</p>' +
      '</div>' +
      '<p class="v-sub">' + subline + '</p>' +
      '<dl class="lot-meta">' +
        '<div><dt>Farmer</dt><dd>' + lot.farmer + '</dd></div>' +
        '<div><dt>Crop</dt><dd>' + lot.crop + '</dd></div>' +
        '<div><dt>Harvest</dt><dd>' + lot.harvest + '</dd></div>' +
        '<div><dt>Plot</dt><dd>' + lot.plot + '</dd></div>' +
      '</dl>' +
      '<p class="section-h">' + (lot.reasons.length === 1 ? 'Why' : 'Why · ' + lot.reasons.length + ' reasons') + '</p>' +
      '<ol class="reasons">' + reasons + '</ol>' +
      '<p class="v-foot">The verdict comes from fixed rules on the spray record. It is a testing priority, not a residue result.</p>' +
      FL.demoNote() +
    '</section>';
};
