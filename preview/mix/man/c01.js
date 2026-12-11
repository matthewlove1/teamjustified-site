/* Team Justified Ministries · Example 01 · Glass Window (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root h2:focus{outline:none!important}html.mk-part .mk-root.sec{inset:0!important;border-radius:0!important;transform:none!important;opacity:1!important}html.mk-part .mk-root .pg{opacity:1!important}";
  function S(k) { return "FP.go('" + k + "')"; }
  function sec(k, label, what, els) { return { root: "#sec-" + k, show: S(k), label: label, what: what, elements: els || ["c01-pane-opens-in-place"], isolateCSS: F, wait: 900 }; }
  MIXMAN.register({ id: "c01", name: "Glass Window",
    shellWhat: "The screen is a tall glass window: the welcome video glows in the center light, and each colored glass pane around it is a part of the site. Tap a pane and it flares with light, then its glass fills the whole window with that section (Back or Esc returns).",
    sections: {
      home: { root: ".lancet.mid", show: "FP.go('home')", label: "Center window light", what: "The Team Justified welcome video in the tall center light of the window, with the promise and a slowly turning rose window above it.", elements: ["c01-glass-window-nav", "c01-rose-window"], isolateCSS: "html.mk-part .mk-root{display:flex!important;justify-content:center;padding:12px!important;border-radius:0!important}html.mk-part .mk-root .herobox{max-width:calc((100vh - 130px) * 1.49)}" },
      why: sec("why", "Welcome pane", "Who we serve, step by step, inside a glowing glass pane."),
      services: sec("services", "What we offer pane", "What-we-offer chips; tapping one shows its picture and a short description in emerald glass."),
      about: sec("about", "About David pane", "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission."),
      reviews: sec("reviews", "Stories pane", "One story at a time (clearly marked samples) with dots and arrows."),
      gallery: sec("gallery", "Photos pane", "One big photo at a time with a caption and a counter."),
      areas: sec("areas", "Where-we-are pane", "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted."),
      faq: sec("faq", "Questions pane", "Good questions (who, cost, house rules); one answer open at a time."),
      contact: sec("contact", "Contact pane", "Call or text (317) 966-5432, Facebook, and the area served."),
      quote: sec("quote", "Apply pane", "A short form that switches between applying to live here and referring a man; it opens a text."),
      extra: sec("extra", "Tools pane", "One-tap helpers (call, text, apply, refer, share, save our number) and the send-off.")
    }
  });
})();
