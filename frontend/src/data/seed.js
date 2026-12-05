/* Seeded, invented data. Every farmer, plot, brand, company and registration
   number here is made up for the mockup. Nothing is read from a server. */
window.FL = window.FL || {};

FL.seed = {
  today: '2026-12-10',
  agent: { bn: 'মাঠকর্মী শাহিন', en: 'Field agent · Shahin' },

  /* DAE's registered list, demo copy. crops = crops it is registered for. */
  products: [
    { id: 'democyp', bn: 'ডেমোসাইপ ১০ ইসি', en: 'Democyp 10 EC', reg: 'AP-DEMO-0142', company: 'Demo Agro Ltd.',
      ingredient: 'Cypermethrin', crops: ['pointed'], use: 'ফল ছিদ্রকারী পোকা', useEn: 'fruit borer',
      wait: 7, row: 142, keys: ['ডেমোসাইপ', 'democyp', 'ডেমো'] },
    { id: 'cropguard', bn: 'ক্রপগার্ড ৫০ ডব্লিউপি', en: 'Cropguard 50 WP', reg: 'AP-DEMO-0207', company: 'Sample Chemicals',
      ingredient: 'Mancozeb', crops: ['bottle'], use: 'পাতায় দাগ', useEn: 'leaf spot',
      wait: 10, row: 207, keys: ['ক্রপগার্ড', 'cropguard', 'ক্রপ'] }
  ],
  crops: {
    pointed: { bn: 'পটল', en: 'Pointed gourd' },
    bitter: { bn: 'করলা', en: 'Bitter gourd' },
    bottle: { bn: 'লাউ', en: 'Bottle gourd' },
    ridge: { bn: 'ঝিঙা', en: 'Ridge gourd' }
  },
  fakeBrand: { bn: 'ফসলরাজা গোল্ড', en: 'Fosholraja Gold' },
  transcript: 'পরশু পটলে ডেমোসাইপ স্প্রে করেছি',

  plots: [
    { id: 'P-014', farmer: 'আব্দুল করিম', farmerEn: 'Abdul Karim', crop: 'pointed', village: 'ঝিকরগাছা', lot: 'L-0390',
      harvest: '2026-12-15', lastVisit: '2026-12-09', next: true },
    { id: 'P-021', farmer: 'রহিমা খাতুন', farmerEn: 'Rahima Khatun', crop: 'pointed', village: 'ঝিকরগাছা', lot: 'L-0386',
      harvest: '2026-12-10', lastVisit: '2026-12-08' },
    { id: 'P-033', farmer: 'নাসরিন আক্তার', farmerEn: 'Nasrin Akter', crop: 'bitter', village: 'চৌগাছা', lot: 'L-0392',
      harvest: '2026-12-15', lastVisit: '2026-12-07' },
    { id: 'P-047', farmer: 'মো. সেলিম', farmerEn: 'Md. Selim', crop: 'bottle', village: 'চৌগাছা', lot: 'L-0388',
      harvest: null, lastVisit: '2026-12-08' },
    { id: 'P-052', farmer: 'জাহিদ হাসান', farmerEn: 'Zahid Hasan', crop: 'ridge', village: 'শার্শা', lot: 'L-0395',
      harvest: '2026-12-18', lastVisit: '2026-12-05' }
  ],

  lots: [
    { id: 'L-0395', verdict: 'hold', plot: 'P-052', farmer: 'Zahid Hasan', crop: 'ridge', harvest: '2026-12-18',
      reasons: [{ en: 'Oldkill 20 EC (AP-DEMO-0099) was logged on 5 Dec. Its registration was cancelled in 2025.',
        bn: 'নিবন্ধন বাতিল হওয়া পণ্য দেওয়া হয়েছে', src: 'DAE cancelled list, row 99 (demo) · visit log 5 Dec' }] },
    { id: 'L-0381', verdict: 'hold', plot: 'P-021', farmer: 'Rahima Khatun', crop: 'pointed', harvest: '2026-12-06',
      reasons: [{ en: 'Picked on 6 Dec. Democyp 10 EC was sprayed on 2 Dec, and its 7-day waiting period ran until 9 Dec.',
        bn: 'অপেক্ষার সময় শেষ হওয়ার আগে তোলা', src: 'DAE list, row 142 (demo) · visit log 2 Dec' }] },
    { id: 'L-0390', verdict: 'test', plot: 'P-014', farmer: 'Abdul Karim', crop: 'pointed', harvest: '2026-12-15',
      reasons: [
        { en: 'Fosholraja Gold was logged on 9 Dec. It is not on DAE’s list.', bn: 'পণ্যটি DAE তালিকায় নেই', src: 'DAE list search (demo) · visit log 9 Dec' },
        { en: 'No visit was logged between 22 Nov and 3 Dec, a gap of 11 days.', bn: 'রেকর্ডে ১১ দিনের ফাঁক', src: 'Visit log' }] },
    { id: 'L-0392', verdict: 'test', plot: 'P-033', farmer: 'Nasrin Akter', crop: 'bitter', harvest: '2026-12-15',
      reasons: [{ en: 'Cropguard 50 WP is registered for bottle gourd, not bitter gourd.', bn: 'এই ফসলের জন্য নিবন্ধিত নয়', src: 'DAE list, row 207 (demo)' }] },
    { id: 'L-0377', verdict: 'test', plot: 'P-047', farmer: 'Md. Selim', crop: 'bottle', harvest: '2026-12-08',
      reasons: [{ en: 'Only an ingredient (mancozeb) was logged on 30 Nov, so the brand and its waiting period are unknown.',
        bn: 'ব্র্যান্ডের নাম জানা নেই', src: 'Visit log 30 Nov' }] },
    { id: 'L-0386', verdict: 'clear', plot: 'P-021', farmer: 'Rahima Khatun', crop: 'pointed', harvest: '2026-12-14',
      reasons: [
        { en: 'Every logged product is on DAE’s list for pointed gourd.', bn: 'সব পণ্য তালিকায় আছে', src: 'DAE list, row 142 (demo)' },
        { en: 'Last spray 3 Dec; the 7-day waiting period ended on 10 Dec, before harvest.', bn: 'অপেক্ষার সময় পার হয়েছে', src: 'DAE list, row 142 (demo) · visit log 3 Dec' },
        { en: 'Visits every 3–5 days, with no gaps.', bn: 'রেকর্ডে ফাঁক নেই', src: 'Visit log' }] },
    { id: 'L-0388', verdict: 'clear', plot: 'P-047', farmer: 'Md. Selim', crop: 'bottle', harvest: '2026-12-16',
      reasons: [{ en: '“Nothing sprayed” was recorded at every visit since 1 Dec.', bn: 'প্রতিটি ভিজিটে “কিছু দেননি” লেখা', src: 'Visit log' }] }
  ]
};

/* In-memory state for this visit only. Refreshing the page resets it. */
FL.state = { saved: {}, draft: null };
