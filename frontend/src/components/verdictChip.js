/* Hold / Test / Clear chip. Colour is never the only signal: the word is always shown. */
window.FL = window.FL || {};

FL.verdictText = {
  hold:  { en: 'Hold',  bn: 'আটকে রাখুন' },
  test:  { en: 'Test',  bn: 'আগে ল্যাব টেস্ট' },
  clear: { en: 'Clear', bn: 'রেকর্ডে সমস্যা নেই' }
};

FL.verdictChip = function (v, size) {
  var t = FL.verdictText[v];
  return '<span class="chip chip-' + v + (size === 'lg' ? ' chip-lg' : '') + '">' +
    '<span class="chip-dot"></span>' + t.en + '</span>';
};
