/* Screen 2 · Visit log. Voice first, typing as the fallback, and an explicit
   "nothing sprayed" entry. The recording is simulated: no microphone opens,
   no speech is processed. Suggestions appear only after the agent types or
   speaks; the app never recommends a product. */
window.FL = window.FL || {}; FL.screens = FL.screens || {};

FL.screens.visitLog = function (q) {
  const p = FL.plot(q.plot), c = FL.crop(p.crop);
  const bars = Array.from({ length: 28 }, (_, i) => `<i style="--i:${i};--h:${[6,10,14,9,18,12,22,16,10,20,26,14,8,18,24,12,16,22,10,14,20,9,16,12,8,14,10,6][i]}px"></i>`).join('');
  return `${FL.appBar({ title: 'নতুন ভিজিট', sub: `${p.farmerEn} · ${c.en} · ${p.id}`, back: '#/plots' })}
  <section class="pad log">
    <div class="ctx"><span class="ctx-av">${p.farmer.slice(0, 1)}</span>${FL.bi(p.farmer, `${c.bn} · ${p.village}`, true)}</div>
    <h1 class="display">কী স্প্রে করেছেন?</h1><p class="sub-en" lang="en">What was sprayed?</p>

    <div class="voice">
      <button class="mic" id="mic" type="button" aria-pressed="false" aria-label="বলুন · Speak">${FL.icon.mic(30)}</button>
      <div class="wave" id="wave" aria-hidden="true">${bars}</div>
      <p class="voice-status" id="vstat">${FL.bi('চাপ দিয়ে প্যাকেটের নাম বলুন', 'Tap and say the packet name')}</p>
    </div>

    <div class="or"><span>অথবা লিখুন <span lang="en">· or type</span></span></div>
    <label class="flabel" for="pname">${FL.bi('প্যাকেটের নাম লিখুন বা বলুন', 'Type or say the packet name')}</label>
    <input class="field" id="pname" type="text" autocomplete="off" spellcheck="false" placeholder="প্যাকেটে যা লেখা আছে">
    <div id="result" class="result">
      <div class="empty">${FL.icon.search()}${FL.bi('নাম লিখলে বা বললে এখানে DAE তালিকার মিল দেখাবে', 'Matches from DAE’s list appear here. Fosholink never suggests a product.')}</div>
    </div>

    <label class="switch" style="margin-top:var(--s4)">
      <input type="checkbox" id="none"><span class="track" aria-hidden="true"></span>
      ${FL.bi('কিছু দেননি', 'Nothing sprayed. Saved as a zero entry, not a blank.')}
    </label>
    ${FL.demoNote()}
  </section>
  <div class="dock"><a class="btn btn-primary" id="next" href="#/confirm?plot=${p.id}&src=typed" aria-disabled="true">পরের ধাপ <span class="en" lang="en">Next</span></a></div>`;
};

FL.screens.visitLog.mount = function (q) {
  const p = FL.plot(q.plot);
  const $ = id => document.getElementById(id);
  const mic = $('mic'), wave = $('wave'), vstat = $('vstat'), input = $('pname'), result = $('result'), none = $('none'), next = $('next');
  let src = 'typed', timer = null, seq = 0;
  const setNext = (on, href, label) => {
    next.setAttribute('aria-disabled', on ? 'false' : 'true');
    if (href) next.href = href;
    next.innerHTML = label || 'পরের ধাপ <span class="en" lang="en">Next</span>';
  };
  const showEmpty = () => { result.innerHTML = `<div class="empty">${FL.icon.search()}${FL.bi('নাম লিখলে বা বললে এখানে DAE তালিকার মিল দেখাবে', 'Matches from DAE’s list appear here. Fosholink never suggests a product.')}</div>`; };
  const check = async () => {
    const my = ++seq, v = input.value.trim();
    FL.state.draft = { plot: p.id, text: v, src, none: false };
    if (!v) { showEmpty(); setNext(false); return; }
    result.innerHTML = `<div class="checking"><p class="cap">DAE তালিকায় মেলানো হচ্ছে <span lang="en">· Checking DAE’s list</span></p><div class="prog" style="--dur:520ms"><i></i></div></div>`;
    await FL.wait(560); if (my !== seq) return;
    const m = FL.match(v);
    if (m) {
      const ok = m.crops.includes(p.crop);
      result.innerHTML = `<div class="hit card">
        <span class="hit-ic ${ok ? '' : 'warn'}">${ok ? FL.icon.check(16) : '!'}</span>
        <div class="hit-main">${FL.bi(m.bn, `${m.en} · ${m.reg}`)}
        ${ok ? '' : `<p class="hit-warn">${FL.crop(p.crop).bn}-এর জন্য নিবন্ধিত নয় <span lang="en">· Not registered for ${FL.crop(p.crop).en.toLowerCase()}</span></p>`}</div></div>`;
    } else {
      result.innerHTML = `<div class="miss">${FL.bi('তালিকায় নেই — পরীক্ষা করুন', `“${FL.esc(v)}” is not on DAE’s list. The lot will be marked Test.`)}<a class="link" href="#/refusal">কেন? <span lang="en">Why</span>${FL.icon.chevron()}</a></div>`;
    }
    setNext(true, `#/confirm?plot=${p.id}&src=${src}`);
  };
  let deb; input.addEventListener('input', () => { src = 'typed'; clearTimeout(deb); deb = setTimeout(check, 300); });

  mic.addEventListener('click', async () => {
    if (mic.classList.contains('on') || none.checked) return;
    mic.classList.add('on'); wave.classList.add('on'); mic.setAttribute('aria-pressed', 'true');
    let t = 0; vstat.innerHTML = FL.bi('শুনছি… ০:০০', 'Listening (simulated)');
    timer = setInterval(() => { t++; vstat.querySelector('.bi-bn').textContent = 'শুনছি… ০:০' + FL.bn(t); }, 1000);
    await FL.wait(2600); clearInterval(timer);
    mic.classList.remove('on'); wave.classList.remove('on'); mic.setAttribute('aria-pressed', 'false');
    vstat.innerHTML = `<div class="skel" style="height:14px;width:180px"></div><div class="skel" style="height:10px;width:120px;margin-top:6px"></div>`;
    await FL.wait(800);
    vstat.innerHTML = FL.bi('লেখা হয়েছে — দরকার হলে ঠিক করুন', 'Written down. Edit it if anything is wrong.');
    input.value = FL.seed.transcript; src = 'voice'; check();
  });

  none.addEventListener('change', () => {
    input.disabled = none.checked; mic.disabled = none.checked; seq++;
    if (none.checked) {
      FL.state.draft = { plot: p.id, none: true };
      result.innerHTML = `<div class="zero">${FL.icon.check(16)}${FL.bi('শূন্য এন্ট্রি হিসেবে রাখা হবে', 'Recorded as “nothing sprayed” for this visit')}</div>`;
      setNext(true, `#/confirm?plot=${p.id}&src=none`);
    } else check();
  });
  next.addEventListener('click', e => { if (next.getAttribute('aria-disabled') === 'true') e.preventDefault(); });
};
