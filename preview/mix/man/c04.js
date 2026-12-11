/* Team Justified Ministries · Example 04 · Folded Flyer (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root .pg{opacity:1!important}html.mk-part .mk-root.sec,html.mk-part #pb.mk-root{background:#f3e9d4!important}html.mk-part #cover{display:none!important}html.mk-part .pc{transform-style:flat!important}html.mk-part .pc>.face{overflow:visible!important;backface-visibility:visible!important;-webkit-backface-visibility:visible!important}";
  MIXMAN.register({ id: "c04", name: "Folded Flyer",
    shellWhat: "The site is a folded flyer on a warm wooden table: the cover swings open and the panels unfold. The left panel is the list of pages; tap one and it gets circled in ink while the right panel folds shut and unfolds again with that page printed on it.",
    sections: {
      home: { root: "#pb", show: "FP.go('home',1)", label: "Welcome panel", what: "The flyer's welcome panel: the Team Justified video framed like a printed photo, the promise and the phone number.", elements: ["c04-bulletin-unfold", "c04-this-week"], isolateCSS: F + "html.mk-part .mk-root .herobox #dsu-hero{width:min(100%,calc((100vh - 230px) * 1.49))}", wait: 600 },
      why: { root: "#sec-why", show: "FP.go('why',1)", label: "Who We Serve panel", what: "Who we serve, step by step, printed on cream paper.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      services: { root: "#sec-services", show: "FP.go('services',1)", label: "What we offer panel", what: "What-we-offer chips; tapping one shows its picture and a short description.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      about: { root: "#sec-about", show: "FP.go('about',1)", label: "About David panel", what: "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      reviews: { root: "#sec-reviews", show: "FP.go('reviews',1)", label: "Stories panel", what: "One story at a time (clearly marked samples) with dots and arrows.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      gallery: { root: "#sec-gallery", show: "FP.go('gallery',1)", label: "Fellowship photos panel", what: "One big photo at a time with a caption and a counter.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      areas: { root: "#sec-areas", show: "FP.go('areas',1)", label: "Directions panel", what: "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      faq: { root: "#sec-faq", show: "FP.go('faq',1)", label: "Questions panel", what: "Good questions (who, cost, house rules); one answer open at a time.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      contact: { root: "#sec-contact", show: "FP.go('contact',1)", label: "Contact panel", what: "Call or text (317) 966-5432, Facebook, and the area served.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      quote: { root: "#sec-quote", show: "FP.go('quote',1)", label: "Apply panel", what: "A short form that switches between applying to live here and referring a man; it opens a text.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 },
      extra: { root: "#sec-extra", show: "FP.go('extra',1)", label: "Helper tools panel", what: "One-tap ways to help, and the send-off: Together, we can rebuild lives.", elements: ["c04-panel-refold"], isolateCSS: F, wait: 600 }
    }
  });
})();
