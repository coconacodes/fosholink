/* Hand-drawn inline SVG icons, 1.5px stroke. No icon library. */
window.FL = window.FL || {};

(function () {
  function svg(body, size) {
    var s = size || 20;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body + '</svg>';
  }
  FL.icon = {
    back: function () { return svg('<path d="M15 5l-7 7 7 7"/>'); },
    chevron: function () { return svg('<path d="M9 5l7 7-7 7"/>', 18); },
    plus: function () { return svg('<path d="M12 5v14M5 12h14"/>'); },
    mic: function (s) { return svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>', s || 34); },
    cloudOff: function () { return svg('<path d="M3 3l18 18"/><path d="M8 7.3A5 5 0 0 1 16.6 10H17a4 4 0 0 1 2.8 6.8M16 19H7a4.5 4.5 0 0 1-1.3-8.8"/>', 16); },
    search: function () { return svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'); },
    edit: function () { return svg('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>', 16); },
    leaf: function () { return svg('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/>', 18); },
    calendar: function () { return svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', 18); },
    packet: function () { return svg('<path d="M6 4h12v16H6z"/><path d="M9 9h6M9 13h6M9 17h3"/>', 18); },
    shield: function () { return svg('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12h6"/>', 18); }
  };
})();
