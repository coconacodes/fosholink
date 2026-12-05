/* Top bar: optional back link, title, and the always-on offline pill. */
window.FL = window.FL || {};

FL.appBar = function (opts) {
  var back = opts.back
    ? '<a class="bar-back" href="' + opts.back + '" aria-label="Back · ফিরে যান">' + FL.icon.back() + '</a>'
    : '<span class="bar-spacer"></span>';
  var lang = opts.lang === 'en' ? 'Offline' : 'অফলাইন';
  return '' +
    '<div class="bar">' + back +
      '<div class="bar-title"><p class="bar-main">' + opts.title + '</p>' +
      (opts.sub ? '<p class="bar-sub">' + opts.sub + '</p>' : '') + '</div>' +
      '<span class="offline" title="The mockup has no network, so this is always shown">' +
        FL.icon.cloudOff() + lang + '</span>' +
    '</div>';
};
