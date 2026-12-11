/* Team Justified Ministries · Example 02 · Open Bible (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root.spread{display:grid!important}html.mk-part .mk-root .pg{opacity:1!important}";
  MIXMAN.register({ id: "c02", name: "Open Bible",
    shellWhat: "The site is an open Bible on a lamplit desk: every part of the site is a chapter. Tap a chapter on the contents page, a thumb-index tab on the book's edge, or the page-corner arrows, and a real page turns on the spine to that chapter (swipe or arrow keys work too).",
    sections: {
      home: { root: "#sp-home", show: "FP.go('home',1)", label: "Title page & contents", what: "The welcome video as an illuminated plate on the left page; the promise and the chapter contents on the right.", elements: ["c02-contents-page", "c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      why: { root: "#sp-why", show: "FP.go('why',1)", label: "Chapter I · Welcome", what: "Who we serve, step by step, on parchment.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      services: { root: "#sp-services", show: "FP.go('services',1)", label: "Chapter II · What we offer", what: "What-we-offer chips on the right page; each shows its picture and a short description.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      about: { root: "#sp-about", show: "FP.go('about',1)", label: "Chapter III · About David", what: "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      reviews: { root: "#sp-reviews", show: "FP.go('reviews',1)", label: "Chapter IV · Stories", what: "One story at a time (clearly marked samples) with dots and arrows.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      gallery: { root: "#sp-gallery", show: "FP.go('gallery',1)", label: "Chapter V · Photos", what: "One big photo at a time with a caption and a counter.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      areas: { root: "#sp-areas", show: "FP.go('areas',1)", label: "Chapter VI · Where We Are", what: "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      faq: { root: "#sp-faq", show: "FP.go('faq',1)", label: "Chapter VII · Questions", what: "Good questions (who, cost, house rules); one answer open at a time.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      contact: { root: "#sp-contact", show: "FP.go('contact',1)", label: "Chapter VIII · Contact", what: "Call or text (317) 966-5432, Facebook, and the area served.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      quote: { root: "#sp-quote", show: "FP.go('quote',1)", label: "Chapter IX · Apply", what: "A short form that switches between applying to live here and referring a man; it opens a text.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 },
      extra: { root: "#sp-extra", show: "FP.go('extra',1)", label: "Chapter X · Tools", what: "One-tap ways to help, and the send-off: Together, we can rebuild lives.", elements: ["c02-open-bible-spreads"], isolateCSS: F, wait: 700 }
    }
  });
})();
