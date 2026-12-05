/* Screen 3 · Confirmation. Everything that was understood, on one screen,
   before anything is saved. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.screens.confirmation = function (q) {
  const p = FL.plot(q.plot), c = FL.crop(p.crop), today = FL.seed.today;
  const d = FL.state.draft && FL.state.draft.plot === p.id ? FL.state.draft : (q.src === 'none' ? { none: true } : { text: q.src === 'notfound' ? `গতকাল পটলে ${FL.seed.fakeBrand.bn} দিয়েছি` : FL.seed.transcript, src: q.src === 'typed' ? 'typed' : 'voice' });
  const voice = d.src === 'voice' || (!d.src && !d.none);
  const text = d.text || '';
  const m = d.none ? null : FL.match(text);
  const ok = m && m.crops.includes(p.crop);
  // date: "পরশু" + past tense = two days ago; "গতকাল" = yesterday; otherwise today
  let date = today, how = 'কোনো দিন বলা হয়নি, তাই আজকের তারিখ', howEn = 'No day was said, so today is used.';
  if (/পরশু/.test(text)) { date = FL.addDays(today, -2); how = '“পরশু” + অতীত কাল (“করেছি”) → আজ থেকে ২ দিন আগে'; howEn = '“Porshu” with a past-tense verb means two days ago.'; }
  else if (/গতকাল/.test(text)) { date = FL.addDays(today, -1); how = '“গতকাল” → আজ থেকে ১ দিন আগে'; howEn = '“Gotokal” means yesterday.'; }
  const fromDate = ok ? FL.addDays(date, m.wait) : null;

  let product;
  if (d.none) product = `<div class="card cbox"><p class="card-h">${FL.icon.packet()}পণ্য <span lang="en">· Product</span></p>${FL.bi('কিছু দেওয়া হয়নি', 'Nothing sprayed · zero entry')}</div>`;
  else if (!m) product = `<div class="card cbox state-test">
      <p class="card-h">${FL.icon.packet()}পণ্য <span lang="en">· Product</span></p>
      <p class="big-bn">তালিকায় নেই — পরীক্ষা করুন</p>
      <p class="cap" lang="en">The name is saved exactly as said, and this lot is marked Test.</p>
      <p class="never">${FL.icon.lock(16)}${FL.bi('এই লট কখনো Clear হবে না', 'This lot can never be Clear.')}</p></div>`;
  else product = `<div class="card cbox${ok ? '' : ' state-test'}">
      <p class="card-h">${FL.icon.packet()}পণ্য <span lang="en">· Product</span>${ok ? `<span class="tick">${FL.icon.check(14)}DAE তালিকায় আছে</span>` : ''}</p>
      <p class="big-bn">${m.bn}</p><p class="cap" lang="en">${m.en} · ${m.ingredient}</p>
      ${ok ? '' : `<p class="warnline">${c.bn}-এর জন্য নিবন্ধিত নয় — পরীক্ষা করুন <span lang="en">· Not registered for ${c.en.toLowerCase()}</span></p>`}
      <dl class="kv">
        <div><dt>${FL.bi('নিবন্ধন নং', 'Reg. no.')}</dt><dd>${m.reg}</dd></div>
        <div><dt>${FL.bi('কোম্পানি', 'Company')}</dt><dd lang="en">${m.company}</dd></div>
        <div><dt>${FL.bi('DAE লাইন', 'DAE line used')}</dt><dd>${FL.crop(m.crops[0]).bn} · ${m.use}</dd></div>
        <div><dt>${FL.bi('অপেক্ষার সময়', 'Waiting period')}</dt><dd><b>${FL.bn(m.wait)} দিন</b> <span lang="en">· ${m.wait} days</span><span class="src">${FL.icon.doc(13)}সূত্র: DAE তালিকা, সারি ${FL.bn(m.row)} (ডেমো)</span></dd></div>
      </dl></div>`;

  const outcome = d.none ? FL.bi('এই ভিজিটে স্প্রে নেই — অপেক্ষার সময় লাগবে না', 'No spray this visit, so no waiting period starts.')
    : ok ? FL.bi(`রপ্তানির জন্য তোলা যাবে ${FL.bnDate(fromDate)} থেকে`, `Harvestable for export from ${FL.enDate(fromDate)} (${FL.enDate(date)} + ${m.wait} days)`)
    : FL.bi('লটটি Test হিসেবে চিহ্নিত হবে', 'The lot will be marked Test.');

  return `${FL.appBar({ title: 'মিলিয়ে দেখুন', sub: `Check before saving · ${p.farmerEn}`, back: `#/log?plot=${p.id}` })}
  <section class="pad confirm">
    ${d.none ? '' : `<div class="card cbox said">
      <p class="card-h">${voice ? FL.icon.mic(16) : FL.icon.edit()}${voice ? 'যা বলা হয়েছে' : 'যা লেখা হয়েছে'} <span lang="en">· ${voice ? 'What was said' : 'What was typed'}</span></p>
      <textarea class="said-text" rows="2" aria-label="Transcript, editable">${FL.esc(text)}</textarea>
      <p class="cap">ভুল থাকলে এখানেই ঠিক করুন <span lang="en">· Fix it here if anything is wrong</span></p></div>`}
    ${product}
    <div class="card cbox">
      <p class="card-h">${FL.icon.calendar()}স্প্রের তারিখ <span lang="en">· Spray date</span></p>
      <p class="big-bn">${FL.bnDate(date, true)}</p>
      <p class="cap">${how}</p><p class="cap" lang="en">${howEn}</p>
    </div>
    <div class="outcome ${ok || d.none ? 'ok' : 'test'}">${ok || d.none ? FL.icon.leaf(18) : FL.icon.flask(18)}${outcome}</div>
    ${FL.demoNote()}
  </section>
  <div class="dock dock-2">
    <button class="btn btn-primary" id="save" type="button">সংরক্ষণ করুন <span class="en" lang="en">Save</span></button>
    <a class="link" href="#/log?plot=${p.id}">${FL.icon.edit()}সম্পাদনা <span lang="en">· Edit</span></a>
  </div>`;
};

FL.screens.confirmation.mount = function (q) {
  const save = document.getElementById('save'), p = FL.plot(q.plot);
  save.addEventListener('click', async () => {
    if (save.dataset.busy) return; save.dataset.busy = '1';
    save.classList.add('pressed');
    save.innerHTML = `<span>সংরক্ষণ হচ্ছে…</span>`; save.insertAdjacentHTML('beforeend', '<div class="btn-prog"><i></i></div>');
    await FL.wait(700);
    FL.state.saved[p.id] = true; FL.state.draft = null;
    const dev = document.getElementById('app'), w = document.createElement('div');
    w.innerHTML = `<div class="scrim"></div><div class="sheet done" role="dialog" aria-label="Saved"><div class="grab"></div>
      <svg class="done-mark" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="M20 33l8 8 16-17" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <p class="display" style="text-align:center">সংরক্ষিত হয়েছে</p>
      <p class="cap" style="text-align:center" lang="en">Saved to this visit. In the real app it syncs when there is signal.</p>
      <a class="btn btn-quiet" href="#/plots?saved=1" style="margin-top:var(--s5)">প্লটের তালিকায় ফিরুন <span class="en" lang="en">Back to plots</span></a></div>`;
    dev.appendChild(w);
    const go = () => { w.remove(); };
    w.querySelector('a').addEventListener('click', go);
  });
};
