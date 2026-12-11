/* Team Justified Ministries · Example 14 · Hope Wall (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{display:flex!important;flex-direction:column!important;border-radius:0!important;padding:clamp(26px,5vh,40px) clamp(16px,3vw,40px) clamp(14px,3vh,24px)!important}html.mk-part .mk-root .shut{display:none!important}html.mk-part .mk-root>.pin{top:8px!important}html.mk-part .mk-root h2:focus{outline:none!important}";
  function sh(k, label, what, els) { return { root: "#sh-" + k, show: "FP.go('" + k + "',1)", label: label, what: what, elements: els || ["c14-ledge-tabs"], isolateCSS: F, wait: 450 }; }
  MIXMAN.register({ id: "c14", name: "Hope Wall",
    shellWhat: "The home is a warm cork hope wall (the welcome video pinned up like a photo, the promise card, hope cards and a Pin-a-note card); every other part of the site is a tab standing on the wall's wooden ledge, and tapping one raises that page from the ledge and pins it over the wall.",
    sections: {
      home: { root: "#wallgrid", show: "FP.go('home',1)", label: "The hope wall", what: "The welcome video pinned like a photo, the promise card, sample hope cards with 'I prayed for this' buttons, and a working Pin-a-note card.", elements: ["c14-help-wall-home", "c14-pin-a-help"], isolateCSS: "html.mk-part .mk-root{border-radius:0!important;background:radial-gradient(120% 90% at 50% 0%,#4a3326 0%,#33241c 50%,#251a15 100%)!important}" },
      why: sh("why", "Who we serve page", "Who we serve, step by step, pinned over the wall."),
      services: sh("services", "What we offer page", "What-we-offer chips; tapping one shows its picture and a short description."),
      about: sh("about", "About David page", "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission."),
      reviews: sh("reviews", "Stories page", "One story at a time (clearly marked samples) with dots and arrows."),
      gallery: sh("gallery", "Photos page", "One big photo at a time with a caption and a counter."),
      areas: sh("areas", "Where-we-are page", "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted."),
      faq: sh("faq", "Questions page", "Good questions (who, cost, house rules); one answer open at a time."),
      contact: sh("contact", "Contact page", "Call or text (317) 966-5432, Facebook, and the area served."),
      quote: sh("quote", "Apply page", "A short form that switches between applying to live here and referring a man; it opens a text."),
      extra: sh("extra", "Tools page", "One-tap helpers (call, text, apply, refer, share, save our number) and the send-off.")
    }
  });
})();
