/* Screen 4 · Lot verdict. The verdict is the first thing the eye hits;
   every reason comes with its source. No "safe", no certification language. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.screens.lotVerdict = function (q) {
  const l = FL.lot(q.id) || FL.lot('L-0390'), V = FL.V[l.verdict], c = FL.crop(l.crop), p = FL.plot(l.plot);
  const head = { hold: 'Don’t buy or ship this lot.', test: 'Send it to the lab before shipping.', clear: 'No problem in the record.' }[l.verdict];
  const reasons = l.reasons.map((r, i) => `
    <li class="rsn"><span class="rsn-n ${l.verdict}">${i + 1}</span>
      <div><p class="rsn-en">${r.en}</p><p class="rsn-bn">${r.bn}</p><p class="rsn-src">${FL.icon.doc(13)}${r.src}</p></div></li>`).join('');
  return `${FL.appBar({ title: `Lot ${l.id}`, sub: `${l.farmer} · ${c.en}`, back: '#/exporter', en: true })}
  <section class="pad verdict">
    <div class="vhero card ${l.verdict}">
      <div class="vhero-top">${FL.chip(l.verdict, true)}<span class="vhero-bn">${V.bn}</span></div>
      <p class="vhero-head">${head}</p>
      ${l.verdict === 'clear' ? '<p class="vhero-note">Not a lab result. Lowest testing priority.</p>' : `<p class="vhero-note">${V.actBn}</p>`}
    </div>
    <dl class="meta">
      <div><dt>Farmer</dt><dd>${l.farmer}</dd></div>
      <div><dt>Crop</dt><dd>${c.en} <span>· ${c.bn}</span></dd></div>
      <div><dt>Harvest</dt><dd>${FL.enDate(l.harvest)} 2026</dd></div>
      <div><dt>Plot</dt><dd>${p.id} · ${p.village}</dd></div>
    </dl>
    <p class="label">Why <span>· ${l.reasons.length} ${l.reasons.length === 1 ? 'reason' : 'reasons'}</span></p>
    <ol class="rsns">${reasons}</ol>
    <p class="cap rule-note">The verdict comes from fixed rules on the spray record: registration, crop, waiting period and record gaps. It sets testing priority; it is not a residue result.</p>
    ${FL.demoNote(true)}
  </section>
  <div class="dock"><button class="btn btn-primary" id="share" type="button">Share lot record <span class="en">with the buyer</span></button></div>`;
};
FL.screens.lotVerdict.mount = function () {
  document.getElementById('share').addEventListener('click', () => {
    const dev = document.getElementById('app'), t = document.createElement('div');
    t.innerHTML = `<div class="toast" role="status">${FL.icon.doc(16)}<span>Demo only: the real app shares a read-only link to this record.</span></div>`;
    dev.appendChild(t); setTimeout(() => t.remove(), 3700);
  });
};
