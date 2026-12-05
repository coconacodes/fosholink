/* Small helpers. No network, no storage. */
window.FL = window.FL || {};

FL.esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};

FL.go = function (hash) { window.location.hash = hash; };

FL.demoNote = function () {
  return '<p class="demo-note">ডেমো ডেটা · Invented data for the mockup</p>';
};

/* Bangla digits for Bangla-first screens. */
FL.bnNum = function (n) {
  return String(n).replace(/[0-9]/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; });
};
