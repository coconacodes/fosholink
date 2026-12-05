/* Verdict chip. The word is always shown; colour never carries meaning alone. */
window.FL = window.FL || {};
FL.V = {
  hold:  { en: 'Hold',  bn: 'আটকে রাখুন', act: 'Don’t buy or ship this lot.', actBn: 'এই লট কিনবেন না বা পাঠাবেন না' },
  test:  { en: 'Test',  bn: 'আগে ল্যাব টেস্ট', act: 'Send it to the lab before shipping.', actBn: 'পাঠানোর আগে ল্যাবে পরীক্ষা করান' },
  clear: { en: 'Clear', bn: 'রেকর্ডে সমস্যা নেই', act: 'No problem in the record. Not a lab result.', actBn: 'রেকর্ডে সমস্যা নেই — এটি ল্যাব ফলাফল নয়' }
};
FL.chip = (v, lg) => `<span class="chip ${v}${lg ? ' lg' : ''}"><span class="dot"></span>${FL.V[v].en}</span>`;
