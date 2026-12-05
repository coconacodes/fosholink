/* Screen 6 · The refusal. A made-up brand is searched; nothing matches, so
   the lot is marked Test and can never become Clear. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.screens.refusal = function () {
  return `${FL.appBar({ title: 'DAE তালিকায় খুঁজুন', sub: 'Search DAE’s list', back: '#/log?plot=P-014' })}
  <section class="pad refusal">
    <div class="search">${FL.icon.search()}<input id="q" class="search-in" type="text" readonly aria-label="Product name" value=""></div>
    <div id="out"><div class="checking"><p class="cap">DAE তালিকায় খোঁজা হচ্ছে <span lang="en">· Searching</span></p><div class="prog" style="--dur:1100ms"><i></i></div></div></div>
    ${FL.demoNote()}
  </section>
  <div class="dock dock-2"><button class="btn btn-primary" id="photo" type="button">${FL.icon.camera()}প্যাকেটের ছবি তুলুন <span class="en" lang="en">Photo of the packet</span></button>
  <a class="link" href="#/lot/L-0390">লটটি দেখুন <span lang="en">· See the lot</span>${FL.icon.chevron()}</a></div>`;
};
FL.screens.refusal.mount = async function () {
  const q = document.getElementById('q'), out = document.getElementById('out'), name = FL.seed.fakeBrand;
  for (const ch of Array.from(name.bn)) { q.value += ch; await FL.wait(45); if (!document.body.contains(q)) return; }
  await FL.wait(650); if (!document.body.contains(out)) return;
  out.innerHTML = `
    <p class="count">${FL.bi('০টি মিল · কাছাকাছি কোনো নামও নেই', '0 matches by spelling or sound, and no close names')}</p>
    <div class="card refuse">
      <div class="refuse-top">${FL.chip('test')}<span class="cap" lang="en">“${name.en}”</span></div>
      <p class="big-bn">তালিকায় নেই — পরীক্ষা করুন</p>
      <p class="cap" lang="en">Not on DAE’s list. Test this lot.</p>
      <div class="never">${FL.icon.lock(20)}${FL.bi('এই লট কখনো Clear হবে না', 'This lot can never be Clear.')}</div>
    </div>
    <p class="label">এরপর যা হবে <span lang="en">· What happens next</span></p>
    <ol class="steps">
      <li>${FL.bi('নামটি যেমন বলা হয়েছে তেমনই রেকর্ডে থাকবে', 'The name is kept exactly as said.')}</li>
      <li>${FL.bi('লটটি Test হিসেবে চিহ্নিত হবে', 'The lot is marked Test for the exporter.')}</li>
      <li>${FL.bi('প্যাকেটের ছবি চাওয়া হবে', 'The agent is asked for a photo of the packet.')}</li>
    </ol>`;
  document.getElementById('photo').addEventListener('click', () => {
    const t = document.createElement('div');
    t.innerHTML = `<div class="toast" role="status">${FL.icon.camera(16)}<span>ডেমো: আসল অ্যাপে ক্যামেরা খুলবে <span style="opacity:.75">· Demo only</span></span></div>`;
    document.getElementById('app').appendChild(t); setTimeout(() => t.remove(), 3700);
  });
};
