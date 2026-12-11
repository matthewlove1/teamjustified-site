/* Team Justified Ministries · Example 15 · Broadcast Stage (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{display:flex!important;flex-direction:column!important;border-radius:0!important;background:radial-gradient(120% 100% at 20% 0%,#2b1f2a,#18121b 60%,#120e15)!important;padding:clamp(18px,4vh,32px) clamp(16px,3vw,40px) clamp(12px,3vh,22px)!important}html.mk-part .mk-root h2:focus{outline:none!important}";
  function ch(k, label, what, els) { return { root: "#ch-" + k, show: "FP.go('" + k + "',1)", label: label, what: what, elements: els || ["c15-chapter-rail"], isolateCSS: F, wait: 500 }; }
  MIXMAN.register({ id: "c15", name: "Broadcast Stage",
    shellWhat: "A broadcast layout: the Team Justified welcome video is the big stage; every part of the site is a numbered chapter in a side rail (and a segmented timeline), and picking one glides the video into a mini player while the stage cuts to that chapter. Play all tours every chapter on its own.",
    sections: {
      home: { root: "#player", show: "FP.go('home',1)", label: "Broadcast stage", what: "The Team Justified welcome video filling the big stage.", elements: ["c15-broadcast-stage"], isolateCSS: "html.mk-part .mk-root{display:grid!important;place-items:center!important;border-radius:0!important;background:#000!important}html.mk-part .mk-root #dsu-hero{width:min(100vw,calc(100vh * 1.4898))!important}" },
      why: ch("why", "Who we serve chapter", "Who we serve, step by step."),
      services: ch("services", "What we offer chapter", "What-we-offer chips; tapping one shows its picture and a short description."),
      about: ch("about", "About David chapter", "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission."),
      reviews: ch("reviews", "Stories chapter", "One story at a time (clearly marked samples) with dots and arrows."),
      gallery: ch("gallery", "Photos chapter", "One big photo at a time with a caption and a counter."),
      areas: ch("areas", "Where-we-are chapter", "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted."),
      faq: ch("faq", "Questions chapter", "Good questions (who, cost, house rules); one answer open at a time."),
      contact: ch("contact", "Contact chapter", "Call or text (317) 966-5432, Facebook, and the area served."),
      quote: ch("quote", "Apply chapter", "A short form that switches between applying to live here and referring a man; it opens a text."),
      extra: ch("extra", "Tools chapter", "One-tap helpers (call, text, apply, refer, share, save our number) and the send-off.", ["c15-chapter-rail", "c15-play-all"])
    }
  });
})();
