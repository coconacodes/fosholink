/* Top bar: back, title in two languages, and the offline pill that is always on. */
window.FL = window.FL || {};
FL.appBar = o => `
<header class="bar${o.back ? '' : ' bar-no-back'}">
  ${o.back ? `<a class="icon-btn" href="${o.back}" aria-label="ফিরে যান · Back">${FL.icon.back()}</a>` : ''}
  <div class="bar-title"><p class="bar-main">${o.title}</p>${o.sub ? `<p class="bar-sub"${o.en ? '' : ' lang="en"'}>${o.sub}</p>` : ''}</div>
  <span class="offline" title="Saved on the phone; syncs when there is signal"><i></i>${o.en ? 'Offline' : 'অফলাইন'}</span>
</header>`;
FL.watchBar = () => {
  const v = document.querySelector('.view'), b = document.querySelector('.bar');
  if (v && b) v.addEventListener('scroll', () => b.classList.toggle('scrolled', v.scrollTop > 4), { passive: true });
};
