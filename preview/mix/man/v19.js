MIXMAN.register({ id: "v19", name: "Mess to Spotless Board",
  shellWhat: "A three-column board (Messy, Cleaning, Spotless) where every section is a card: drag it or tap its arrow, it gets scrubbed with foam, lands shiny in Spotless and opens; Back to the board closes it.",
  sections: {
    home: { root: ".side", show: "", isolateCSS: "html.mk-part .mk-root{display:flex!important;flex-direction:column!important;justify-content:center!important;padding:10px!important}html.mk-part .mk-root .tvbox{flex:1 1 auto!important;height:auto!important;min-height:0!important}", label: "Commercial screen", what: "Her commercial with the jingle under the DSU logo and phone number, beside the board." },
    services: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='services'))", wait: 1300, label: "Services kanban", what: "Six service cards sit in Messy; tap one and it slides through Cleaning into Spotless, where it opens with a photo and checklist.", elements: ["v19-services-kanban"] },
    why: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='why'))", wait: 900, label: "Progress-bar reasons", what: "Her four reasons as rows with bars that fill to DONE, beside The DSU Difference.", elements: ["v19-values-progress"] },
    reviews: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='reviews'))", wait: 900, label: "Sticky-note reviews", what: "Eight sticky notes with reviewer names; drag one (or tap it) into the Spotless frame to read the whole review.", elements: ["v19-reviews-stickies"] },
    about: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='about'))", wait: 900, label: "Founder ticket", what: "Stauncy's photo and story on a job ticket, with her numbers as filled progress rows.", elements: ["v19-values-progress"] },
    extra: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='values'))", wait: 900, label: "Values progress board", what: "Her four values as rows that fill to EVERY JOB, beside a crew photo.", elements: ["v19-values-progress"] },
    faq: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='faq'))", wait: 900, label: "FAQ swimlanes", what: "Four lanes (General, Pricing, Scheduling, Guarantees) of question tags; tap one to see the answer beside the lanes.", elements: ["v19-faq-swimlanes"] },
    areas: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='area'))", wait: 900, label: "Route ticket", what: "A job ticket listing her route (service area), hours, phone, email, map link and license status." },
    contact: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='area'))", wait: 900, label: "Contact ticket", what: "Phone, email, hours and map on the same job ticket as Area & Hours." },
    quote: { root: "#panel", show: "openCard(CARDS.find(c=>c.id==='quote'))", wait: 900, label: "Job-card quote form", what: "The quote form is a taped-on job card with a Messy to Spotless status track, beside what happens next.", elements: ["v19-quote-card"] }
  }
});
