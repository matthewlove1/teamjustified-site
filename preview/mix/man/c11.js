/* Team Justified Ministries · Example 11 · Two Doors (Creative Dawn · Matthias Love) */
var C11F = "html.mk-part .mk-root.sec{display:block!important;padding:clamp(14px,3vw,30px)!important;background:linear-gradient(160deg,#261e2e,#13111c)!important}";
MIXMAN.register({ id: "c11", name: "Two Doors",
  shellWhat: "The home screen is two arched front doors, \"I'm new here\" and \"I'm family\". Pick one and its wooden doors swing open, light floods in, and you're inside a room with hallway signs that lead only to the sections meant for you (the doors button or Esc takes you back).",
  sections: {
    home: { root: ".foyer", show: "C11.doors()", label: "Video + two doors", what: "The welcome video beside the promise and the two front doors.", elements: ["c11-two-doors", "c11-door-swing", "c11-promise"], isolateCSS: "html.mk-part .mk-root.foyer{opacity:1!important;visibility:visible!important;filter:none!important}" },
    why: { root: ".sec[data-k=why]", show: "C11.open('new','why')", label: "Who we serve", what: "Four warm promises for a man coming home, beside a photo.", elements: ["c11-hall-signs"], isolateCSS: C11F },
    faq: { root: ".sec[data-k=faq]", show: "C11.open('new','faq')", label: "Good questions", what: "Questions on the left, the chosen answer on the right.", isolateCSS: C11F },
    services: { root: ".sec[data-k=services]", show: "C11.open('new','services')", label: "What-we-offer tabs", what: "What-we-offer tabs; each shows a photo and a short description.", isolateCSS: C11F },
    areas: { root: ".sec[data-k=areas]", show: "C11.open('new','areas')", label: "City map", what: "A drawn map of Indianapolis (city only, no pin); house addresses are shared once a man is accepted.", isolateCSS: C11F },
    quote: { root: ".sec[data-k=quote]", show: "C11.open('new','quote')", label: "Apply / refer", what: "One form to apply to live here or refer a man; it opens a text.", isolateCSS: C11F },
    about: { root: ".sec[data-k=about]", show: "C11.open('family','about')", label: "David, mission & what we stand on", what: "Three tabs: founder David, our mission, and what we stand on (2 Corinthians 5:17).", isolateCSS: C11F },
    reviews: { root: ".sec[data-k=reviews]", show: "C11.open('family','reviews')", label: "Story spotlight", what: "One big story at a time with arrows (clearly marked samples).", isolateCSS: C11F },
    beforeafter: { root: ".sec[data-k=beforeafter]", show: "C11.open('family','beforeafter')", label: "Life-change slider", what: "Drag the gold handle from 'before' to 'after' (sample story, not a real person).", isolateCSS: C11F },
    gallery: { root: ".sec[data-k=gallery]", show: "C11.open('family','gallery')", label: "Photo carousel", what: "One big photo at a time with arrows and captions (sample pictures).", isolateCSS: C11F },
    extra: { root: ".sec[data-k=extra]", show: "C11.open('family','extra')", label: "Help & verse", what: "Call, text, share, save our number, and a verse for today.", isolateCSS: C11F },
    contact: { root: ".sec[data-k=contact]", show: "C11.open('family','contact')", label: "Contact list", what: "Tap-to-call and text, Facebook and the area served, beside the promise.", isolateCSS: C11F }
  }
});
