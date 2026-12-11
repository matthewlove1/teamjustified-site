var V13F = "html.mk-part .mk-root h2:focus{outline:none!important}";
MIXMAN.register({ id: "v13", name: "Bento Dashboard",
  shellWhat: "Every part of the site sits on one screen as a grid of tiles; tap a tile and it grows to fill the screen while the others shrink into a side rail (Esc or Back returns).",
  sections: {
    home: { root: ".tile.t-video", show: "", label: "Commercial tile", what: "Her commercial with the jingle as the big first tile of the dashboard." },
    reviews: { root: ".tile.t-rev", show: "document.querySelector('.tile[data-k=rev] .opener').click()", label: "Reviews spotlight", what: "One large client quote at a time, with round initial buttons and arrows to switch between all eight reviews.", elements: ["v13-review-spotlight"], isolateCSS: V13F },
    services: { root: ".tile.t-svc", show: "document.querySelector('.tile[data-k=svc] .opener').click()", label: "Featured-tile services", what: "One big featured tile shows a service's details; tap any small tile to swap it into the featured spot.", elements: ["v13-featured-services"], isolateCSS: V13F },
    why: { root: ".tile.t-why", show: "document.querySelector('.tile[data-k=why] .opener').click()", label: "Stats band & promises", what: "A bold band of her numbers (12+ years, 2014, 100%, 5.0) above a short story and her four promises.", elements: ["v13-stats-story"], isolateCSS: V13F },
    about: { root: ".tile.t-fnd", show: "document.querySelector('.tile[data-k=fnd] .opener').click()", label: "Founder tile", what: "Meet Stauncy Urban: her photo, story, numbers and four values.", isolateCSS: V13F + "@media (max-width:760px){html.mk-part .mk-root .fsplit{grid-template-rows:auto auto!important;align-content:start!important}html.mk-part .mk-root .fsplit img{height:200px!important}}" },
    faq: { root: ".tile.t-faq", show: "document.querySelector('.tile[data-k=faq] .opener').click()", label: "FAQ topic switch", what: "A pill-shaped topic switch with the questions on the left and the chosen answer on the right.", elements: ["v13-faq-segmented"], isolateCSS: V13F },
    contact: { root: ".tile.t-ct", show: "document.querySelector('.tile[data-k=ct] .opener').click()", label: "Contact & area tile", what: "Phone, email, service area, hours and socials, plus what happens after you reach out.", isolateCSS: V13F },
    quote: { root: ".tile.t-quote", show: "document.querySelector('.tile[data-k=quote] .opener').click()", label: "Quote tile", what: "The free-quote form inside its own full tile.", isolateCSS: V13F + "@media (max-width:760px){html.mk-part .mk-root .qwrap{grid-template-columns:1fr!important;gap:12px}html.mk-part .mk-root .qf{grid-template-columns:1fr 1fr!important}}" }
  }
});
