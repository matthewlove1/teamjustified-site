/* Team Justified Ministries · Example 03 · Candle Row (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root .pg{opacity:1!important}html.mk-part .mk-root.sec{border-radius:0!important;clip-path:none!important;filter:none!important}";
  MIXMAN.register({ id: "c03", name: "Candle Row",
    shellWhat: "A row of unlit candles sits along the bottom on a brass rail, one for each part of the site. Tap a candle and it lights; its section blooms open above it in a widening circle of light, and the room grows warmer with every candle you've lit.",
    sections: {
      home: { root: "#sec-home", show: "FP.go('home',1)", label: "Welcome candle", what: "The Team Justified welcome video in candlelight beside the promise and a hint to light a candle.", elements: ["c03-candle-row-nav", "c03-room-warms"], isolateCSS: F + "html.mk-part .mk-root .herobox #dsu-hero{width:min(100%,calc((100vh - 60px) * 1.49))}", wait: 600 },
      why: { root: "#sec-why", show: "FP.go('why',1)", label: "Welcome candle", what: "Who we serve, step by step.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      services: { root: "#sec-services", show: "FP.go('services',1)", label: "What we offer candle", what: "What-we-offer chips; tapping one shows its picture and a short description.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      about: { root: "#sec-about", show: "FP.go('about',1)", label: "About candle", what: "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      reviews: { root: "#sec-reviews", show: "FP.go('reviews',1)", label: "Stories candle", what: "One story at a time (clearly marked samples) with dots and arrows.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      gallery: { root: "#sec-gallery", show: "FP.go('gallery',1)", label: "Photos candle", what: "One big photo at a time with a caption and a counter.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      areas: { root: "#sec-areas", show: "FP.go('areas',1)", label: "Where We Are candle", what: "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      faq: { root: "#sec-faq", show: "FP.go('faq',1)", label: "Questions candle", what: "Good questions (who, cost, house rules); one answer open at a time.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      contact: { root: "#sec-contact", show: "FP.go('contact',1)", label: "Contact candle", what: "Call or text (317) 966-5432, Facebook, and the area served.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      quote: { root: "#sec-quote", show: "FP.go('quote',1)", label: "Apply candle", what: "A short form that switches between applying to live here and referring a man; it opens a text.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 },
      extra: { root: "#sec-extra", show: "FP.go('extra',1)", label: "Tools candle", what: "One-tap ways to help, and the send-off: Together, we can rebuild lives.", elements: ["c03-candlelight-reveal"], isolateCSS: F, wait: 600 }
    }
  });
})();
