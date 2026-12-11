/* Team Justified Ministries · Example 19 · Bright Tiles (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{display:block!important;position:relative!important;padding:16px!important;border-radius:0!important;background:linear-gradient(180deg,#2b1d2c,#14101a)!important}";
  function sec(k, label, what, els) { return { root: "#p-" + k, show: "FP_GO('" + k + "')", label: label, what: what, elements: els || ["c19-tile-board", "c19-grow-open"], isolateCSS: F, wait: 500 }; }
  MIXMAN.register({ id: "c19", name: "Bright Tiles",
    shellWhat: "The whole site is one board of big, bright, rounded tiles (the welcome video tile is biggest, with “Your past does not have to define your future” beside it). Tap a tile and its colour bursts open into a full page with a matching bar: 'All tiles' shrinks it back; arrows step to the next tile.",
    sections: {
      home: { root: "#p-home", show: "FP_GO('home')", label: "Welcome tile", what: "The Team Justified welcome video beside the promise “Your past does not have to define your future,” with call, text and Apply to live here buttons.", elements: ["c19-tile-board", "c19-grow-open"], isolateCSS: F, wait: 500 },
      why: sec("why", "Who we serve tile", "A photo beside numbered steps of coming home: who we serve, one step at a time."),
      services: sec("services", "What we offer tile", "Photo tiles for what we offer: a place to live, resources and help, mentoring and second chances."),
      about: sec("about", "David tile", "About founder David (photo coming) beside what Team Justified stands on."),
      reviews: sec("reviews", "Stories tile", "Clearly labeled sample stories, waiting for real stories from the men."),
      gallery: sec("gallery", "Photos tile", "A big photo with a grid of twelve thumbnails to swap it."),
      areas: sec("areas", "Where-we-are tile", "An Indianapolis skyline photo; house addresses are shared once a man is accepted."),
      faq: sec("faq", "Questions tile", "Good questions (who can live here, cost, house rules) as a list; the chosen answer shows large beside it."),
      contact: sec("contact", "Call-or-text tile", "Tap-to-call, text and Facebook cards and the area served, beside a porch photo."),
      quote: sec("quote", "Apply tile", "A short apply-or-refer form that opens a text to Team Justified.", ["c19-plan-visit"]),
      extra: sec("extra", "Help tile", "Ways to help: give items, volunteer, partner, or share the page.", ["c19-help-candle"])
    }
  });
})();
