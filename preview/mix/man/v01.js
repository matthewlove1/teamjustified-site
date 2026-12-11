MIXMAN.register({ id: "v01", name: "Squeegee Window",
  shellWhat: "The whole screen is a foggy window with tabs on the sill below; pick a tab and the glass fogs up, then a squeegee wipes it clean to show that pane.",
  sections: {
    home: { root: "#p-home", show: "document.querySelector('#t-home').click()", label: "Commercial on glass", what: "Her commercial on the clean glass next to her name, badges and quote button.", elements: ["v01-hero"], wait: 700 },
    why: { root: "#p-story", show: "document.querySelector('#t-story').click()", label: "Droplet timeline", what: "A numbered timeline from 2014 to today, with her photo and the four reasons to choose DSU as stops along the way.", elements: ["v01-story"], wait: 700 },
    about: { root: "#p-story", show: "document.querySelector('#t-story').click()", label: "Droplet timeline", what: "A numbered timeline from 2014 to today, with her photo and the four reasons to choose DSU as stops along the way.", elements: ["v01-story"], wait: 700 },
    services: { root: "#p-services", show: "document.querySelector('#t-services').click()", label: "Services carousel", what: "A sideways carousel of the six services, three at a time, with arrows and dots.", elements: ["v01-services"], wait: 700 },
    reviews: { root: "#p-reviews", show: "document.querySelector('#t-reviews').click()", label: "Auto-sliding review", what: "One big review at a time that fades to the next, with a progress bar, pause button, arrows and dots.", elements: ["v01-reviews"], wait: 700, isolateCSS: "html.mk-part .mk-root .rv-q:not(.on),html.mk-part .mk-root .rv-q:not(.on) *{visibility:hidden!important}" },
    faq: { root: "#p-faq", show: "document.querySelector('#t-faq').click()", label: "Two-column FAQ", what: "Topic buttons and questions on the left; tap a question and its answer wipes clean on the right.", elements: ["v01-faq"], wait: 700 },
    quote: { root: "#p-quote", show: "document.querySelector('#t-quote').click()", label: "Quote with contact card", what: "The quote form beside her phone, email, hours, service area and the four next steps.", elements: ["v01-quote"], wait: 700 },
    contact: { root: "#p-quote", show: "document.querySelector('#t-quote').click()", label: "Quote with contact card", what: "The quote form beside her phone, email, hours, service area and the four next steps.", elements: ["v01-quote"], wait: 700 }
  }
});
