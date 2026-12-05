/* Inline SVG icons, 1.5px stroke, drawn for this app. */
window.FL = window.FL || {};
(function () {
  const svg = (b, s) => `<svg class="ic" width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  FL.icon = {
    back: () => svg('<path d="M15 5l-7 7 7 7"/>', 22),
    chevron: () => svg('<path d="M9 6l6 6-6 6"/>', 18),
    plus: () => svg('<path d="M12 5v14M5 12h14"/>', 22),
    mic: s => svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>', s || 32),
    stop: s => svg('<rect x="7" y="7" width="10" height="10" rx="2"/>', s || 28),
    search: () => svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
    calendar: s => svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', s || 16),
    packet: s => svg('<path d="M7 3h10l1 4v14H6V7z"/><path d="M6 7h12M10 11h4M10 15h4"/>', s || 16),
    leaf: s => svg('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/>', s || 16),
    pin: s => svg('<path d="M12 21s-6-5.3-6-10.5A6 6 0 0 1 18 10.5C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>', s || 16),
    check: s => svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', s || 18),
    lock: s => svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', s || 18),
    camera: s => svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', s || 20),
    flask: s => svg('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>', s || 20),
    grid: s => svg('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>', s || 16),
    edit: s => svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', s || 16),
    doc: s => svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>', s || 16)
  };
})();
