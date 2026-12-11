/* Team Justified Ministries · Example 00 · Bento + Talking Crew (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root h2:focus{outline:none!important}";
  function O(k) { return "var t=document.querySelector('.tile[data-k=" + k + "]');if(t&&!t.classList.contains('on'))t.querySelector('.opener').click()"; }
  function sec(cls, k, label, what, els, css) { return { root: ".tile." + cls, show: O(k), label: label, what: what, elements: els, isolateCSS: F + (css || "") }; }
  MIXMAN.register({ id: "c00", name: "Bento + Talking Crew",
    shellWhat: "Every part of the site sits on one screen as a grid of warm tiles, with the eleven talking Team Justified crew (Keys the House Key, Gus the Gate, Buckle the Tool Belt, Pops the Bible and more) as the menu along the bottom. Tap a tile or a crew member and that page grows to fill the screen with a soft sweep of golden light (Back or Esc returns).",
    sections: {
      home: { root: ".tile.t-video", show: "", label: "Welcome film tile", what: "The Team Justified welcome film as the big first tile, with the promise: your past does not have to define your future.", elements: ["c00-bento-zoom", "c00-light-motes"] },
      why: sec("t-why", "why", "Coming-home steps", "Five numbered steps of coming home, each with a picture and a plain sentence.", ["c00-visit-steps"]),
      services: sec("t-svc", "svc", "Featured offer tile", "One big offer card with a photo; tap any small card to swap it in.", ["c00-offer-feature"]),
      about: sec("t-fnd", "fnd", "Founder, beliefs & mission tabs", "A three-way switch between founder David, what Team Justified stands on, and its mission.", ["c00-belief-tabs"]),
      reviews: sec("t-rev", "rev", "Story spotlight", "One story at a time in large type with numbered buttons (clearly marked samples until the men share theirs).", ["c00-story-spotlight"]),
      gallery: sec("t-gal", "gal", "Photo viewer", "A big photo with arrows and a strip of small pictures underneath.", ["c00-photo-viewer"]),
      areas: sec("t-areas", "areas", "Where we are card", "An Indianapolis photo beside one-tap call and text buttons; house addresses are shared once a man is accepted.", ["c00-directions-card"]),
      faq: sec("t-faq", "faq", "Question switch", "Topics on top, questions on the left and a kind answer on the right.", ["c00-faq-switch"]),
      contact: sec("t-ct", "ct", "Contact tile", "Call, text and Facebook, each one tap away.", []),
      quote: sec("t-quote", "quote", "Apply or refer form", "One form that switches between applying to live here and referring a man; it opens a text.", ["c00-visit-help-form"]),
      extra: sec("t-extra", "extra", "Helper tools board", "Cards for call, text, apply, refer, share, give, volunteer and partner, with the send-off.", ["c00-helper-tools"])
    }
  });
})();
