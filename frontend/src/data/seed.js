/* Seeded, invented data. Every name, brand, registration number and plot
   below is made up for the mockup. Nothing here is read from a server. */
window.FL = window.FL || {};

FL.seed = {
  today: { bn: '১০ ডিসেম্বর ২০২৬, বৃহস্পতিবার', en: 'Thu, 10 Dec 2026' },
  agent: { bn: 'মাঠকর্মী: শাহিন', en: 'Field agent: Shahin' },

  plots: [
    { id: 'P-014', farmer: 'আব্দুল করিম', farmerEn: 'Abdul Karim', cropBn: 'পটল', cropEn: 'Pointed gourd',
      village: 'ঝিকরগাছা, যশোর', harvestBn: '১২ ডিসেম্বর', next: true },
    { id: 'P-021', farmer: 'রহিমা খাতুন', farmerEn: 'Rahima Khatun', cropBn: 'পটল', cropEn: 'Pointed gourd',
      village: 'ঝিকরগাছা, যশোর', harvestBn: '১৪ ডিসেম্বর' },
    { id: 'P-033', farmer: 'নাসরিন আক্তার', farmerEn: 'Nasrin Akter', cropBn: 'করলা', cropEn: 'Bitter gourd',
      village: 'চৌগাছা, যশোর', harvestBn: '১৫ ডিসেম্বর' },
    { id: 'P-047', farmer: 'মো. সেলিম', farmerEn: 'Md. Selim', cropBn: 'লাউ', cropEn: 'Bottle gourd',
      village: 'চৌগাছা, যশোর', harvestBn: '১৬ ডিসেম্বর' },
    { id: 'P-052', farmer: 'জাহিদ হাসান', farmerEn: 'Zahid Hasan', cropBn: 'ঝিঙা', cropEn: 'Ridge gourd',
      village: 'শার্শা, যশোর', harvestBn: '১৮ ডিসেম্বর' }
  ],

  /* A tiny demo copy of "DAE's list". Brands are invented. */
  products: [
    { id: 'demo-142', nameBn: 'ডেমোসাইপ ১০ ইসি', nameEn: 'Democyp 10 EC', reg: 'AP-DEMO-0142',
      company: 'ডেমো অ্যাগ্রো লি. (Demo Agro Ltd.)', ingredient: 'Cypermethrin (demo)',
      daeLine: 'পটল · ফল ছিদ্রকারী পোকা (Pointed gourd · fruit borer)',
      wait: '৭ দিন', waitEn: '7 days', source: 'DAE তালিকা, সারি ১৪২ (ডেমো কপি)' },
    { id: 'demo-207', nameBn: 'ক্রপগার্ড ৫০ ডব্লিউপি', nameEn: 'Cropguard 50 WP', reg: 'AP-DEMO-0207',
      company: 'নমুনা কেমিক্যালস (Sample Chemicals)', ingredient: 'Mancozeb (demo)',
      daeLine: 'লাউ · পাতায় দাগ (Bottle gourd · leaf spot)',
      wait: '১০ দিন', waitEn: '10 days', source: 'DAE তালিকা, সারি ২০৭ (ডেমো কপি)' }
  ],

  /* The brand used on the refusal screen. Not on the demo list. */
  fakeBrand: { bn: 'ফসলরাজা গোল্ড', en: 'Fosholraja Gold' },

  /* What the agent "said" in the simulated recording. */
  transcript: 'পরশু পটলে ডেমোসাইপ স্প্রে করেছি',

  lots: [
    { id: 'L-0381', verdict: 'hold', farmer: 'Rahima Khatun', crop: 'Pointed gourd', harvest: '6 Dec 2026', plot: 'P-021',
      reasons: [
        { en: 'Harvest logged on 6 Dec. Democyp 10 EC was sprayed on 2 Dec; its 7-day waiting period ends on 9 Dec.',
          bn: 'অপেক্ষার সময় শেষ হওয়ার আগে তোলা হয়েছে', src: 'DAE list, row 142 (demo) · visit log 2 Dec' }
      ] },
    { id: 'L-0377', verdict: 'hold', farmer: 'Md. Selim', crop: 'Bottle gourd', harvest: '8 Dec 2026', plot: 'P-047',
      reasons: [
        { en: 'A product on the cancelled-registration list was logged on 30 Nov.',
          bn: 'নিবন্ধন বাতিল হওয়া পণ্য', src: 'DAE cancelled list (demo) · visit log 30 Nov' }
      ] },
    { id: 'L-0390', verdict: 'test', farmer: 'Abdul Karim', crop: 'Pointed gourd', harvest: '12 Dec 2026', plot: 'P-014',
      reasons: [
        { en: 'Fosholraja Gold was logged on 9 Dec. It is not on DAE’s list.',
          bn: 'পণ্যটি DAE তালিকায় নেই', src: 'DAE list search (demo) · visit log 9 Dec' },
        { en: 'No visit logged between 22 Nov and 3 Dec, a gap of 11 days.',
          bn: 'রেকর্ডে ১১ দিনের ফাঁক', src: 'Visit log' }
      ] },
    { id: 'L-0392', verdict: 'test', farmer: 'Nasrin Akter', crop: 'Bitter gourd', harvest: '15 Dec 2026', plot: 'P-033',
      reasons: [
        { en: 'Cropguard 50 WP is registered for bottle gourd, not for bitter gourd.',
          bn: 'এই ফসলের জন্য নিবন্ধিত নয়', src: 'DAE list, row 207 (demo)' }
      ] },
    { id: 'L-0395', verdict: 'test', farmer: 'Zahid Hasan', crop: 'Ridge gourd', harvest: '18 Dec 2026', plot: 'P-052',
      reasons: [
        { en: 'The agent typed only an ingredient name, so the brand and its waiting period are unknown.',
          bn: 'ব্র্যান্ডের নাম জানা নেই', src: 'Visit log 7 Dec' }
      ] },
    { id: 'L-0386', verdict: 'clear', farmer: 'Rahima Khatun', crop: 'Pointed gourd', harvest: '14 Dec 2026', plot: 'P-021',
      reasons: [
        { en: 'Both logged products are on DAE’s list for pointed gourd.', bn: 'সব পণ্য তালিকায় আছে', src: 'DAE list, row 142 (demo)' },
        { en: 'The last spray was 3 Dec; the 7-day waiting period ended on 10 Dec, before harvest.', bn: 'অপেক্ষার সময় পার হয়েছে', src: 'DAE list, row 142 (demo) · visit log 3 Dec' },
        { en: 'Visits every 3–5 days, no gaps.', bn: 'রেকর্ডে ফাঁক নেই', src: 'Visit log' }
      ] },
    { id: 'L-0388', verdict: 'clear', farmer: 'Md. Selim', crop: 'Bottle gourd', harvest: '16 Dec 2026', plot: 'P-047',
      reasons: [
        { en: 'The agent recorded “nothing sprayed” on every visit since sowing.', bn: 'কোনো স্প্রে নেই, প্রতিটি ভিজিটে লেখা', src: 'Visit log' }
      ] }
  ]
};
