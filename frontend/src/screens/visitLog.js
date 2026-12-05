/* Screen 2 · Visit log. Voice first, typing as fallback, and an explicit
   "nothing sprayed" entry. The recording is simulated: no microphone is
   opened and no speech is processed. */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.visitLog = function () {
  var plot = FL.seed.plots[0];
  return '' +
    FL.appBar({ title: 'নতুন ভিজিট', sub: plot.farmer + ' · ' + plot.cropBn + ' · প্লট ' + FL.bnNum(plot.id.slice(2)), back: '#/plots' }) +
    '<section class="screen log">' +
      '<p class="kicker">কী স্প্রে করেছেন? <span lang="en">What was sprayed?</span></p>' +
      '<div class="rec-wrap">' +
        '<button class="rec" id="rec" type="button" aria-pressed="false" aria-label="বলুন · Hold to speak">' +
          FL.icon.mic(34) + '</button>' +
        '<div class="wave" id="wave" aria-hidden="true">' +
          Array.apply(null, Array(19)).map(function (_, i) { return '<i style="--i:' + i + '"></i>'; }).join('') +
        '</div>' +
        '<p class="rec-hint" id="recHint">চাপ দিয়ে বলুন <span lang="en">Tap and speak</span></p>' +
      '</div>' +
      '<label class="field-label" for="pname">প্যাকেটের নাম লিখুন বা বলুন <span lang="en">Type or say the packet name</span></label>' +
      '<input class="field" id="pname" type="text" autocomplete="off" placeholder="যেমন: প্যাকেটে যা লেখা আছে">' +
      '<div id="suggest" class="suggest"></div>' +
      '<label class="toggle">' +
        '<input type="checkbox" id="none">' +
        '<span class="toggle-ui" aria-hidden="true"></span>' +
        '<span><b>কিছু দেননি</b><span class="toggle-en" lang="en">Nothing sprayed. Saved as a zero entry, not left blank.</span></span>' +
      '</label>' +
      '<a class="btn btn-primary is-off" id="next" href="#/confirm" aria-disabled="true">পরের ধাপ <span lang="en">Next</span></a>' +
      FL.demoNote() +
    '</section>';
};

FL.screens.visitLog.mount = function () {
  var rec = document.getElementById('rec');
  var wave = document.getElementById('wave');
  var hint = document.getElementById('recHint');
  var input = document.getElementById('pname');
  var box = document.getElementById('suggest');
  var none = document.getElementById('none');
  var next = document.getElementById('next');

  function setNext(href, on) {
    next.href = href;
    next.classList.toggle('is-off', !on);
    next.setAttribute('aria-disabled', on ? 'false' : 'true');
  }

  /* Suggestions appear only after the agent types or speaks.
     The app never recommends a product. Plain string match on seeded data. */
  function suggest() {
    var q = input.value.trim().toLowerCase();
    if (!q) { box.innerHTML = ''; setNext('#/confirm', false); return; }
    var hits = FL.seed.products.filter(function (p) {
      return p.nameBn.indexOf(q) > -1 || p.nameEn.toLowerCase().indexOf(q) > -1 ||
        q.indexOf(p.nameBn.split(' ')[0]) > -1 || q.indexOf(p.nameEn.split(' ')[0].toLowerCase()) > -1;
    });
    if (hits.length) {
      box.innerHTML = '<p class="suggest-h">তালিকায় পাওয়া গেছে · <span lang="en">Found on DAE’s list</span></p>' +
        hits.map(function (p) {
          return '<a class="sug" href="#/confirm"><b>' + p.nameBn + '</b><span>' + p.nameEn + ' · ' + p.reg + '</span></a>';
        }).join('');
      setNext('#/confirm', true);
    } else {
      box.innerHTML = '<a class="sug sug-miss" href="#/refusal"><b>তালিকায় নেই — পরীক্ষা করুন</b>' +
        '<span lang="en">“' + FL.esc(input.value.trim()) + '” is not on DAE’s list. The lot will be marked Test.</span></a>';
      setNext('#/confirm?state=notfound', true);
    }
  }
  input.addEventListener('input', suggest);

  rec.addEventListener('click', function () {
    if (rec.classList.contains('on')) return;
    rec.classList.add('on'); wave.classList.add('on');
    rec.setAttribute('aria-pressed', 'true');
    hint.innerHTML = 'শুনছি… <span lang="en">Listening (simulated)</span>';
    setTimeout(function () {
      rec.classList.remove('on'); wave.classList.remove('on');
      rec.setAttribute('aria-pressed', 'false');
      hint.innerHTML = 'আবার বলতে চাপ দিন <span lang="en">Tap to say it again</span>';
      input.value = FL.seed.transcript;
      suggest();
    }, 2200);
  });

  none.addEventListener('change', function () {
    input.disabled = none.checked; rec.disabled = none.checked;
    if (none.checked) { box.innerHTML = ''; setNext('#/plots', true); next.innerHTML = 'শূন্য এন্ট্রি সংরক্ষণ <span lang="en">Save zero entry</span>'; }
    else { next.innerHTML = 'পরের ধাপ <span lang="en">Next</span>'; suggest(); }
  });

  next.addEventListener('click', function (e) {
    if (next.classList.contains('is-off')) e.preventDefault();
  });
};
