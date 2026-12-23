/* Custom icon set. Service icons: 32×32 grid, 1.5 stroke, round joins, currentColor.
   UI icons: 24×24 grid, same stroke style. Colour comes from CSS (currentColor). */
(function () {
  const wrap = (box, body, cls = "") =>
    `<svg class="icon ${cls}" viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  const svc = (d) => wrap(32, d);
  const ui = (d) => wrap(24, d);

  window.Icons = {
    // Services (keys match config/site.js → services.list[].icon)
    architecture: svc('<path d="M5 5v22h22L5 5z"/><path d="M10 21v-6l6 6z"/><path d="M5 11h3M5 16h3M5 21h3"/>'),
    planning: svc('<rect x="4" y="5" width="24" height="22" rx="2"/><path d="M4 14h10M14 5v9M14 20v7M14 20h14M21 20v7"/><path d="M14 14a5 5 0 0 1 5 5" stroke-dasharray="2 2"/>'),
    interior: svc('<path d="M7 13v-3a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3"/><path d="M4 17a3 3 0 0 1 6 0v2h12v-2a3 3 0 0 1 6 0v6H4z"/><path d="M8 23v3M24 23v3"/>'),
    materials: svc('<rect x="4.5" y="4.5" width="10" height="10" rx="2"/><rect x="17.5" y="4.5" width="10" height="10" rx="2"/><rect x="4.5" y="17.5" width="10" height="10" rx="2"/><circle cx="22.5" cy="22.5" r="5"/>'),
    residential: svc('<path d="M4 15L16 5l12 10"/><path d="M7 13v14h18V13"/><path d="M13 27v-8h6v8"/>'),
    commercial: svc('<path d="M8 28V5h16v23"/><path d="M4 28h24"/><path d="M12 10h2M18 10h2M12 15h2M18 15h2M12 20h2M18 20h2"/><path d="M14 28v-4h4v4"/>'),
    viz3d: svc('<path d="M16 4l11 6v12l-11 6-11-6V10z"/><path d="M5 10l11 6 11-6M16 16v12"/>'),
    consult: svc('<path d="M5 8a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H14l-6 5v-5a3 3 0 0 1-3-3z"/><path d="M11 11h10M11 15h6"/>'),
    // UI
    whatsapp: ui('<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>'),
    mail: ui('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
    phone: ui('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    arrow: ui('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    back: ui('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    briefcase: ui('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>'),
    download: ui('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'),
    chair: ui('<path d="M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"/><path d="M5 11h14v4H5zM7 15v5M17 15v5"/>'),
    lamp: ui('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    tree: ui('<path d="M12 21v-6"/><path d="M12 15a5 5 0 0 1-3.5-8.6A4.5 4.5 0 0 1 12 3a4.5 4.5 0 0 1 3.5 3.4A5 5 0 0 1 12 15z"/>'),
    close: ui('<path d="M6 6l12 12M18 6L6 18"/>'),
    prev: ui('<path d="M15 5l-7 7 7 7"/>'),
    next: ui('<path d="M9 5l7 7-7 7"/>'),
    external: ui('<path d="M7 17L17 7M9 7h8v8"/>'),
    pencil: ui('<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>'),
    globe: ui('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
    pin: ui('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    check: ui('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),
    // Platform marks (simplified outline glyphs, same stroke system)
    linkedin: ui('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5V16M8 7.6v.01M12 16v-5.5M12 13a2.6 2.6 0 0 1 5 0.3V16"/>'),
    behance: ui('<path d="M2.5 6.5v11h5.3a3 3 0 0 0 0-6H2.5M2.5 11.5h4.3a2.7 2.7 0 0 0 0-5H2.5"/><path d="M14 7h6.5"/><path d="M14.5 15h6.5a3.5 3.5 0 1 0-1.2 2.6"/>'),
    himalayas: ui('<path d="M2 19l6.5-11 4 6.5L15 11l7 8z"/><path d="M6.7 11.2l1.8-3.2 1.7 2.8"/>'),
    drive: ui('<path d="M8.5 3h7l6 10.5-3.5 6H6l-3.5-6z"/><path d="M8.5 3l6 10.5H21.5M15.5 3l-6.8 11.9L6 19.5M2.5 13.5h12"/>'),
  };
})();
