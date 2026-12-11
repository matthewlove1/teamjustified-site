/* Team Justified Ministries · Example 13 · Magazine (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{display:flex!important;flex-direction:column!important;border-radius:0!important;padding:clamp(14px,3vh,26px) clamp(16px,3vw,40px)!important}html.mk-part .mk-root .numeral{display:none}html.mk-part .mk-root h2:focus{outline:none!important}";
  function pg(k, label, what, els) { return { root: "#pg-" + k, show: "FP.go('" + k + "',1)", label: label, what: what, elements: els || ["c13-page-turn-spreads"], isolateCSS: F, wait: 450 }; }
  MIXMAN.register({ id: "c13", name: "Magazine",
    shellWhat: "The site is a magazine: the home screen is its cover (the welcome video is the cover photo), Open turns it into two-page spreads with a real page-fold, arrows and spread thumbnails turn the pages, and a contents page jumps to any story.",
    sections: {
      home: { root: "#pg-home", show: "FP.go('home',1)", label: "Magazine cover", what: "A gold masthead, the welcome video as the cover photo, “Your past does not have to define your future” as the headline, and cover lines that jump to each story.", elements: ["c13-magazine-cover"], isolateCSS: F },
      why: pg("why", "Who we serve article", "Who we serve, step by step, set like a magazine page."),
      services: pg("services", "What we offer page", "What-we-offer chips; tapping one shows its picture and a short description."),
      about: pg("about", "About David page", "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission."),
      reviews: pg("reviews", "Stories page", "One story at a time (clearly marked samples) with dots and arrows."),
      gallery: pg("gallery", "Photo page", "One big photo at a time with a caption and a counter."),
      areas: pg("areas", "Where-we-are page", "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted."),
      faq: pg("faq", "Questions page", "Good questions (who, cost, house rules); one answer open at a time."),
      contact: pg("contact", "Contact page", "Call or text (317) 966-5432, Facebook, and the area served."),
      quote: pg("quote", "Apply page", "A short form that switches between applying to live here and referring a man; it opens a text."),
      extra: pg("extra", "Tools page", "One-tap helpers (call, text, apply, refer, share, save our number) and the send-off.", ["c13-page-turn-spreads", "c13-back-cover-sendoff"])
    }
  });
})();
