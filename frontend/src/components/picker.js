/* Screen picker for judges: a sheet listing the six screens. */
window.FL = window.FL || {};
FL.tour = [
  { n: 1, label: 'Plot list', bn: 'প্লটের তালিকা', hash: '#/plots' },
  { n: 2, label: 'Visit log', bn: 'ভিজিট লেখা', hash: '#/log?plot=P-014' },
  { n: 3, label: 'Confirm', bn: 'মিলিয়ে দেখা', hash: '#/confirm?plot=P-014&src=voice' },
  { n: 4, label: 'Lot verdict', bn: 'লটের সিদ্ধান্ত', hash: '#/lot/L-0390' },
  { n: 5, label: 'Exporter', bn: 'রপ্তানিকারকের লট', hash: '#/exporter' },
  { n: 6, label: 'Refusal', bn: 'বানানো নাম', hash: '#/refusal' }
];
FL.renderTour = n => {
  document.getElementById('tour').innerHTML = FL.tour.map(t => `<a href="${t.hash}"${t.n === n ? ' class="on" aria-current="page"' : ''}><b>${t.n}</b>${t.label}</a>`).join('');
  const p = document.getElementById('pickerCount'); if (p) p.textContent = n + ' / 6';
};
FL.openPicker = () => {
  const dev = document.getElementById('app');
  const wrap = document.createElement('div');
  wrap.innerHTML = `<div class="scrim" data-close></div><div class="sheet" role="dialog" aria-label="Screens in this mockup"><div class="grab"></div>
    <p class="card-h" style="margin-bottom:var(--s2)">Screens in this mockup</p>
    ${FL.tour.map(t => `<a class="pick" href="${t.hash}" data-close><b>${t.n}</b>${FL.bi(t.bn, t.label)}${FL.icon.chevron()}</a>`).join('')}</div>`;
  dev.appendChild(wrap);
  wrap.addEventListener('click', e => { if (e.target.closest('[data-close]')) wrap.remove(); });
};
