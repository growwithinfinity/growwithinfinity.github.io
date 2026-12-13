/* Recognisable logo tiles for every service, shared by the demos and the services page. */
(function () {
  const W = (bg, svg, fg) => `<span class="lg" style="background:${bg};color:${fg || "#fff"}">${svg}</span>`;
  const st = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const L = {
    google: W("#fff", '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>'),
    instagram: W("radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)", st('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>')),
    whatsapp: W("#25D366", '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 1.8a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3.3 3.6c-.2 0-.5.1-.7.4-.3.3-1 .9-1 2.2s1 2.6 1.1 2.8c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5h-.5z"/></svg>'),
    maps: W("#fff", '<svg viewBox="0 0 24 24"><path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>'),
    wifi: W("#1a73e8", st('<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/>')),
    upi: W("#fff", '<svg viewBox="0 0 40 24"><text x="1" y="17" font-family="Arial,sans-serif" font-weight="900" font-style="italic" font-size="15" fill="#4b4b4b">UPI</text><path d="M31 4l5 8-5 8z" fill="#f37021"/><path d="M27 4l5 8-5 8z" fill="#108040"/></svg>'),
    menu: W("#f57c00", st('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>')),
    order: W("#f57c00", st('<path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7z"/><path d="M9 7a3 3 0 0 1 6 0"/>')),
    book: W("#e53935", st('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')),
    game: W("conic-gradient(#f44336 0 60deg,#ff9800 0 120deg,#ffeb3b 0 180deg,#4caf50 0 240deg,#2196f3 0 300deg,#9c27b0 0)", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="#fff"/></svg>'),
    stamp: W("#8d5524", st('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>')),
    feedback: W("#7e57c2", st('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>')),
    call: W("#34a853", '<svg viewBox="0 0 24 24"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'),
    list: W("#455a64", st('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>')),
    plans: W("#0f766e", st('<path d="M6 4h12v16l-6-3-6 3z"/>')),
    bmi: W("#00897b", st('<path d="M4 18a8 8 0 0 1 16 0"/><path d="M12 18l4-6"/>')),
    clean: W("#00acc1", st('<path d="M14 3l-1.5 7M8 21l1.5-8h6l1.5 8M7 21h12"/>')),
    cab: W("#fbc02d", st('<path d="M4 16v-4l2-5h12l2 5v4z"/><circle cx="8" cy="16.5" r="1.6"/><circle cx="16" cy="16.5" r="1.6"/>'), "#1d1a15"),
    room: W("#6d4c41", st('<path d="M3 20V9l9-5 9 5v11"/><path d="M9 20v-6h6v6"/>')),
    spa: W("#43a047", st('<path d="M12 20c-5 0-8-3-8-7 3 0 6 1 8 4 2-3 5-4 8-4 0 4-3 7-8 7z"/><path d="M12 17c-2-3-2-7 0-11 2 4 2 8 0 11z"/>')),
    yoga: W("#ab47bc", st('<circle cx="12" cy="5" r="2"/><path d="M5 11l7-2 7 2M12 9v6l-4 5M12 15l4 5"/>')),
    clock: W("#5c6bc0", st('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>')),
    trainer: W("#ef6c00", st('<path d="M3 12h3M18 12h3M6 8v8M18 8v8M9 10v4M15 10v4M9 12h6"/>')),
    card: W("#37474f", st('<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M14 10h4M14 13h3"/>')),
    web: W("#3949ab", st('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.5 3.6 8.5s-1 5.9-3.6 8.5c-2.6-2.6-3.6-5.5-3.6-8.5s1-5.9 3.6-8.5z"/>')),
    link: W("#263238", st('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')),
    hotel: W("#8c3b22", st('<path d="M3 20V8h18v12M3 14h18M7 11h2"/>')),
    software: W("#1d6f86", st('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 13l3-3 2 2 4-4"/>')),
    star: W("#f5b301", st('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>'))
  };
  /* which logo a service type uses by default */
  const BY = { review: "google", insta: "instagram", whatsapp: "whatsapp", map: "maps", wifi: "wifi", pay: "upi", menu: "order", book: "book", game: "game", stamp: "stamp", feedback: "feedback", call: "call", list: "list", requests: "clean", bmi: "bmi" };
  window.LOGO = (name) => L[name] || L.list;
  window.LOGO_FOR = (s) => L[s.logo] || L[BY[s.k]] || L.list;
})();
