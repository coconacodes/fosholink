/* Screen 6 · The refusal. A made-up brand is searched; it is not on the list,
   so the lot is marked Test and can never become Clear. */
window.FL = window.FL || {};
FL.screens = FL.screens || {};

FL.screens.refusal = function () {
  var b = FL.seed.fakeBrand;
  return '' +
    FL.appBar({ title: 'পণ্য খুঁজুন', sub: 'Search DAE’s list', back: '#/log' }) +
    '<section class="screen refusal">' +
      '<div class="search">' + FL.icon.search() +
        '<input class="search-in" type="text" value="' + b.bn + '" aria-label="Product name" readonly></div>' +
      '<p class="search-count">DAE তালিকায় ০টি মিল · <span lang="en">0 matches on DAE’s list</span></p>' +
      '<div class="card card-miss refuse">' +
        '<p class="miss-title">তালিকায় নেই — পরীক্ষা করুন</p>' +
        '<p class="miss-en" lang="en">“' + b.en + '” matches no registered product by spelling or sound. No close names were found, so nothing is offered to pick.</p>' +
        '<div class="never">' + FL.icon.shield() +
          '<p><b>এই লট কখনো Clear হবে না</b><span lang="en">This lot can never be Clear.</span></p></div>' +
      '</div>' +
      '<p class="section-h">এরপর যা হবে <span lang="en">What happens next</span></p>' +
      '<ol class="steps-mini">' +
        '<li>নামটি যেমন বলা হয়েছে তেমনই রেকর্ডে থাকবে <span lang="en">The name is kept exactly as said.</span></li>' +
        '<li>লটটি Test হিসেবে চিহ্নিত হবে <span lang="en">The lot is marked Test.</span></li>' +
        '<li>প্যাকেটের ছবি চাওয়া হবে <span lang="en">The agent is asked for a photo of the packet.</span></li>' +
      '</ol>' +
      '<a class="btn btn-ghost" href="#/lot/L-0390">লটটি দেখুন <span lang="en">See the lot</span></a>' +
      FL.demoNote() +
    '</section>';
};
