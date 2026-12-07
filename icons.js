'use strict';
/* Symbol-Icons im Stil von SF Symbols (24er-Raster, Linien mit runden Enden) */
const Icons = (() => {
  const D = '<circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>';
  const P = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    cards: '<rect x="3.5" y="6.5" width="13" height="14" rx="2.5"/><path d="M8 3.5h9a3 3 0 0 1 3 3v11"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>' + D,
    book: '<path d="M12 6.5C10.3 5 7.8 4.5 4 4.5v14c3.8 0 6.3.5 8 2 1.7-1.5 4.2-2 8-2v-14c-3.8 0-6.3.5-8 2zM12 6.5v14"/>',
    person: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.8-3.8 3.6-6 7.2-6s6.4 2.2 7.2 6"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.5-5.3 3.7-8.3.4 1.9 1.4 3 2.5 3.6C12 6.8 13.5 4.4 15.6 3c-.4 3.2 2.9 5.6 2.9 10.4 0 4.6-2.6 7.6-6.5 7.6z"/><path d="M12 21c-1.8 0-3-1.3-3-3 0-2 1.6-2.9 2.3-4.6.9 1.4 3.7 2.5 3.7 4.8 0 1.6-1.2 2.8-3 2.8z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M7.5 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" fill="currentColor"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/>',
    puzzle: '<path d="M9.5 4.5a2 2 0 0 1 4 0V6H18a1 1 0 0 1 1 1v4.5h-1.5a2 2 0 0 0 0 4H19V19a1 1 0 0 1-1 1h-4.5v-1.5a2 2 0 0 0-4 0V20H5a1 1 0 0 1-1-1v-4.5h1.5a2 2 0 0 0 0-4H4V7a1 1 0 0 1 1-1h4.5z"/>',
    ear: '<path d="M7 9a5.5 5.5 0 0 1 11 0c0 3.4-3 4.4-3.6 7.2-.4 2.2-1.8 3.8-4 3.8-1.7 0-3-1-3.4-2.4"/><path d="M10 9.5a2.5 2.5 0 0 1 5 0c0 1.3-1.3 1.8-1.7 3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    turtle: '<path d="M4 15.5c0-4 3.2-7 7.5-7s7.5 3 7.5 7z"/><path d="M19 13.5h1.5a1.5 1.5 0 0 0 0-3H18M7 15.5V18M16 15.5V18M8.5 9.5l3 6 3-6"/>',
    pencil: '<path d="M4 20l1-4.2L15.6 5.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20zM14 6.8l3.2 3.2"/>',
    chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17h0A2.5 2.5 0 0 1 4 14.5z"/>',
    bolt: '<path d="M13.5 3 5.5 13.5H12L10.5 21l8-10.5H12z"/>',
    quote: '<path d="M6 17.5c-1.4-1-2-2.6-2-4.5 0-3.4 2-6 5-7M15 17.5c-1.4-1-2-2.6-2-4.5 0-3.4 2-6 5-7"/><circle cx="7" cy="15" r="2.5"/><circle cx="16" cy="15" r="2.5"/>',
    warn: '<path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    xmark: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/>',
    undo: '<path d="M9 14 4.5 9.5 9 5M4.5 9.5H14a5.5 5.5 0 0 1 0 11h-3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 5.2A10 10 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.3-2.3 3.5M6.6 6.6C4.6 7.9 3.2 10 2.5 12c1 2.5 4.5 7 9.5 7 1.8 0 3.4-.6 4.7-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    sync: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4.5v4h-4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    external: '<path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 14v4a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2H10"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
    chevRight: '<path d="M9.5 6l6 6-6 6"/>',
    chevLeft: '<path d="M14.5 6l-6 6 6 6"/>',
    doc: '<path d="M6.5 3.5h7l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M13.5 3.5V8H18M8.5 12.5h7M8.5 16h5"/>',
    clipboard: '<rect x="5" y="5" width="14" height="16" rx="2.5"/><path d="M9 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M9 11h6M9 15h4"/>',
    sparkles: '<path d="M10 3.5l1.7 4.8 4.8 1.7-4.8 1.7L10 16.5l-1.7-4.8L3.5 10l4.8-1.7zM18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2L15 17l2.2-.8z"/>'
  };
  function svg(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }
  function hydrate(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(el => {
      if (!el.querySelector('.ic')) el.insertAdjacentHTML('afterbegin', svg(el.dataset.icon));
    });
  }
  return { svg, hydrate };
})();
