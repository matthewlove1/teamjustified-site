/* Team Justified Ministries · Example 20 · Scripture Slides (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{display:block!important;position:relative!important;padding:16px!important;border-radius:0!important;background:radial-gradient(80% 60% at 60% 0%,#241a26,#120e17 70%)!important}";
  function sec(k, label, what, els) { return { root: "#p-" + k, show: "FP_GO('" + k + "')", label: label, what: what, elements: els || ["c20-verse-intro", "c20-reference-rail"], isolateCSS: F, wait: 500 }; }
  MIXMAN.register({ id: "c20", name: "Scripture Slides",
    shellWhat: "Simple and elegant, verse by verse: each part of the site opens with one King James verse fading in word by word, then the verse settles into a quiet line above the page. A slim gold rail of scripture references (phones: a bottom bar with an index) moves between parts.",
    sections: {
      home: { root: "#p-home", show: "FP_GO('home')", label: "Matthias 11:28 · Welcome", what: "The Team Justified welcome video beside the promise “Your past does not have to define your future,” with call, text and Apply to live here buttons.", elements: ["c20-verse-intro", "c20-reference-rail"], isolateCSS: F, wait: 500 },
      why: sec("why", "Psalm 122:1 · Who we serve", "A photo beside numbered steps of coming home: who we serve, one step at a time."),
      services: sec("services", "1 Peter 4:10 · What we offer", "Photo tiles for what we offer: a place to live, resources and help, mentoring and second chances."),
      about: sec("about", "Jeremiah 3:15 · About David", "About founder David (photo coming) beside what Team Justified stands on."),
      reviews: sec("reviews", "Psalm 107:2 · Stories", "Clearly labeled sample stories, waiting for real stories from the men."),
      gallery: sec("gallery", "Psalm 133:1 · Photos", "A big photo with a grid of twelve thumbnails to swap it."),
      areas: sec("areas", "Matthias 5:14 · Where we are", "An Indianapolis skyline photo; house addresses are shared once a man is accepted."),
      faq: sec("faq", "Matthias 7:7 · Questions", "Good questions (who can live here, cost, house rules) as a list; the chosen answer shows large beside it."),
      contact: sec("contact", "Jeremiah 33:3 · Contact", "Tap-to-call, text and Facebook cards and the area served, beside a porch photo."),
      quote: sec("quote", "Hebrews 10:25 · Apply or refer", "A short apply-or-refer form that opens a text to Team Justified.", ["c20-plan-visit"]),
      extra: sec("extra", "1 Thessalonians 5:17 · Ways to help", "Ways to help: give items, volunteer, partner, or share the page.", ["c20-help-candle"])
    }
  });
})();
