/* Screen 1 · Plot list (agent). The verdict for each plot is visible here,
   so a judge sees what the product is for without tapping. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.harvestLine = (p, lot) => {
  const today = FL.seed.today;
  if (lot.verdict === 'hold') return FL.bi('এই লট আটকে রাখা আছে', 'This lot is on hold');
  if (!p.harvest) return FL.bi('যেকোনো দিন রপ্তানির জন্য তোলা যাবে', 'Harvestable for export any day');
  if (p.harvest <= today) return FL.bi('আজ থেকেই রপ্তানির জন্য তোলা যাবে', 'Harvestable for export from today');
  return FL.bi(`রপ্তানির জন্য তোলা যাবে ${FL.bnDate(p.harvest)} থেকে`, `Harvestable for export from ${FL.enDate(p.harvest)}`);
};

FL.screens.plotList = function (q) {
  const s = FL.seed, plots = s.plots;
  const lots = plots.map(p => FL.lot(p.lot));
  const count = v => lots.filter(l => l.verdict === v).length;
  const next = plots.find(p => p.next), rest = plots.filter(p => !p.next);
  const savedMark = p => FL.state.saved[p.id] ? `<span class="saved">${FL.icon.check(14)}আজ ভিজিট হয়েছে</span>` : '';
  const crop = p => FL.crop(p.crop);
  const row = p => { const l = FL.lot(p.lot); return `
    <a class="prow pressable" href="#/log?plot=${p.id}">
      <div class="prow-main">
        <div class="prow-top"><p class="prow-name">${p.farmer}</p>${FL.chip(l.verdict)}</div>
        <p class="prow-crop">${crop(p).bn} <span lang="en">· ${crop(p).en}</span> <span class="sep">·</span> ${p.village}</p>
        <div class="prow-harvest">${FL.icon.calendar(14)}${FL.harvestLine(p, l)}</div>
        ${savedMark(p)}
      </div>
      <span class="prow-go">${FL.icon.chevron()}</span>
    </a>`; };
  const nl = FL.lot(next.lot);
  const toast = q.saved ? `<div class="toast" role="status">${FL.icon.check(18)}<span>ভিজিট সংরক্ষিত হয়েছে <span style="opacity:.75">· Visit saved</span></span></div>` : '';

  return `${FL.appBar({ title: 'আজকের ভিজিট', sub: 'Today’s visits · Field agent Shahin' })}${toast}
  <section class="pad">
    <p class="eyebrow">${FL.bnDate(s.today, true)}</p>
    <h1 class="display">আজ ${FL.bn(plots.length)}টি প্লট</h1>
    <div class="tally" aria-label="Verdicts across today’s plots">
      <span class="t hold"><i></i>${FL.bn(count('hold'))} <span>আটকে</span></span>
      <span class="t test"><i></i>${FL.bn(count('test'))} <span>টেস্ট</span></span>
      <span class="t clear"><i></i>${FL.bn(count('clear'))} <span>ঠিক আছে</span></span>
    </div>

    <p class="label">পরের ভিজিট <span lang="en">· Next visit</span></p>
    <a class="next card pressable" href="#/log?plot=${next.id}">
      <div class="next-top">
        <div><p class="next-name">${next.farmer}</p><p class="next-crop">${crop(next).bn} <span lang="en">· ${crop(next).en}</span></p></div>
        ${FL.chip(nl.verdict)}
      </div>
      <p class="next-where">${FL.icon.pin(14)}${next.village}, যশোর · প্লট ${FL.bn(next.id.slice(2))}</p>
      <div class="next-harvest">${FL.icon.calendar(16)}${FL.harvestLine(next, nl)}</div>
      <div class="next-why">${FL.bi('কেন: ' + nl.reasons[0].bn, FL.V[nl.verdict].act)}</div>
      ${savedMark(next)}
    </a>

    <p class="label">বাকি প্লট <span lang="en">· Other plots</span></p>
    <div class="plist card">${rest.map(row).join('')}</div>
    ${FL.demoNote()}
  </section>
  <div class="fab-wrap"><a class="fab" href="#/log?plot=${next.id}">${FL.icon.plus()}<span>নতুন ভিজিট</span><span class="fab-en" lang="en">New visit</span></a></div>`;
};
