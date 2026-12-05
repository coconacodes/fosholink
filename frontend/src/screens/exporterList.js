/* Screen 5 · Exporter lot list. One bar shows the week at a glance; the
   segmented control filters; lots stay grouped by verdict. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.screens.exporterList = function (q) {
  const lots = FL.seed.lots, order = ['hold', 'test', 'clear'], only = q.v;
  const n = v => lots.filter(l => l.verdict === v).length;
  const seg = order.map(v => `<a class="seg${only === v ? ' on' : ''}" href="#/exporter${only === v ? '' : '?v=' + v}" ${only === v ? 'aria-current="true"' : ''}><span class="dot ${v}"></span>${FL.V[v].en}<b>${n(v)}</b></a>`).join('');
  const bar = order.map(v => `<span class="seg-${v}" style="flex:${n(v)}"></span>`).join('');
  const groups = order.filter(v => !only || only === v).map(v => `
    <div class="grp"><div class="grp-h"><p class="grp-name ${v}">${FL.V[v].en} <span>· ${FL.V[v].bn}</span></p><p class="grp-act">${FL.V[v].act}</p></div>
    <div class="card lots">${lots.filter(l => l.verdict === v).map(l => `
      <a class="lot pressable" href="#/lot/${l.id}">
        <div class="lot-main"><p class="lot-name">${l.farmer}</p><p class="lot-sub">${FL.crop(l.crop).en} · harvest ${FL.enDate(l.harvest)}</p><p class="lot-id">Lot ${l.id}</p></div>
        ${FL.chip(v)}<span class="prow-go">${FL.icon.chevron()}</span></a>`).join('')}</div></div>`).join('');
  return `${FL.appBar({ title: 'Lots this week', sub: `Exporter view · ${lots.length} lots from 5 plots`, en: true })}
  <section class="pad exporter">
    <div class="week card">
      <p class="card-h">${FL.icon.grid()}Testing priority this week</p>
      <div class="wbar" aria-hidden="true">${bar}</div>
      <p class="cap"><b>${n('hold') + n('test')} of ${lots.length}</b> lots need action before shipping. Lab money goes to the ${n('test')} Test lots.</p>
    </div>
    <nav class="segs" aria-label="Filter by verdict">${seg}</nav>
    ${groups}
    ${FL.demoNote(true)}
  </section>`;
};
