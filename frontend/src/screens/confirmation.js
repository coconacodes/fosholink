/* Screen 3 · Confirmation. Every parsed field on one screen, editable.
   Two states: found on the list, or not on the list (?state=notfound). */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.confirmation = function (params) {
  var notFound = params.state === 'notfound';
  var p = FL.seed.products[0];
  var said = notFound ? 'গতকাল পটলে ' + FL.seed.fakeBrand.bn + ' দিয়েছি' : FL.seed.transcript;

  var product = notFound
    ? '<div class="card card-miss">' +
        '<p class="card-h">' + FL.icon.packet() + 'পণ্য <span lang="en">Product</span></p>' +
        '<p class="miss-title">তালিকায় নেই — পরীক্ষা করুন</p>' +
        '<p class="miss-en" lang="en">“' + FL.seed.fakeBrand.en + '” is not on DAE’s list. It is saved as said, and the lot is marked Test.</p>' +
        '<a class="link" href="#/refusal">কেন? <span lang="en">Why this lot can never be Clear</span></a>' +
      '</div>'
    : '<div class="card">' +
        '<p class="card-h">' + FL.icon.packet() + 'পণ্য <span lang="en">Product</span></p>' +
        '<p class="prod-name">' + p.nameBn + ' <span lang="en">' + p.nameEn + '</span></p>' +
        '<dl class="kv">' +
          '<dt>নিবন্ধন নং <span lang="en">Reg. no.</span></dt><dd>' + p.reg + '</dd>' +
          '<dt>কোম্পানি <span lang="en">Company</span></dt><dd>' + p.company + '</dd>' +
          '<dt>DAE লাইন <span lang="en">DAE line used</span></dt><dd>' + p.daeLine + '</dd>' +
          '<dt>অপেক্ষার সময় <span lang="en">Waiting period</span></dt><dd><b>' + p.wait + '</b> · <span lang="en">' + p.waitEn + '</span>' +
            '<span class="src">সূত্র: ' + p.source + '</span></dd>' +
        '</dl>' +
      '</div>';

  var date = notFound
    ? '<div class="card"><p class="card-h">' + FL.icon.calendar() + 'তারিখ <span lang="en">Date</span></p>' +
        '<p class="date-big">৯ ডিসেম্বর ২০২৬, বুধবার</p>' +
        '<p class="date-how">“গতকাল” → আজ (১০ ডিসেম্বর) থেকে ১ দিন আগে</p></div>'
    : '<div class="card"><p class="card-h">' + FL.icon.calendar() + 'তারিখ <span lang="en">Date</span></p>' +
        '<p class="date-big">৮ ডিসেম্বর ২০২৬, মঙ্গলবার</p>' +
        '<p class="date-how">“পরশু” + অতীত কাল (“করেছি”) → আজ (১০ ডিসেম্বর) থেকে ২ দিন আগে</p>' +
        '<p class="date-how" lang="en">“Porshu” with a past-tense verb means two days ago.</p></div>';

  return '' +
    FL.appBar({ title: 'মিলিয়ে দেখুন', sub: 'Check before saving', back: '#/log' }) +
    '<section class="screen confirm">' +
      '<div class="card card-said">' +
        '<p class="card-h">যা বলা হয়েছে <span lang="en">What was said</span></p>' +
        '<textarea class="said" rows="2" aria-label="Transcript, editable">' + said + '</textarea>' +
        '<p class="said-note">ভুল থাকলে এখানেই ঠিক করুন <span lang="en">Fix it here if anything is wrong</span></p>' +
      '</div>' +
      product + date +
      '<div class="confirm-actions">' +
        '<a class="btn btn-primary" href="' + (notFound ? '#/lot/L-0390' : '#/plots?saved=1') + '">সংরক্ষণ করুন <span lang="en">Save</span></a>' +
        '<a class="link link-edit" href="#/log">' + FL.icon.edit() + 'সম্পাদনা <span lang="en">Edit</span></a>' +
      '</div>' +
      '<p class="state-switch">অন্য অবস্থা দেখুন: ' +
        (notFound ? '<a href="#/confirm">তালিকায় আছে</a>' : '<a href="#/confirm?state=notfound">তালিকায় নেই</a>') + '</p>' +
      FL.demoNote() +
    '</section>';
};
