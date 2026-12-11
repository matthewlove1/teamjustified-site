/* v15: sections ride a conveyor; the station buttons along the top ([data-goto]) roll a panel in, then the wash arch cleans it.
   In part mode we force the "clean" (washed) look so the panel isn't left grey. */
var V15S = function (i) { return "var b=document.querySelector('.stops [data-goto=\"" + i + "\"]');if(b)b.click();"; };
var V15C = "html.mk-part .track,html.mk-part .lane{will-change:auto!important;transition:none!important}html.mk-part .mk-root .grime{display:none!important}html.mk-part .mk-root .pin{filter:none!important}html.mk-part .mk-root{border-radius:0!important}html.mk-part .mk-root h2:focus,html.mk-part .mk-root h1:focus{outline:none!important}";
MIXMAN.register({ id: "v15", name: "Conveyor Belt",
  shellWhat: "Each section rides a moving conveyor belt across the screen and gets washed by a spray-and-squeegee arch as it arrives; Back/Next, arrow keys, swipes or the station names along the top move the belt.",
  sections: {
    home: { root: "#p-welcome", show: V15S(0), wait: 1700, isolateCSS: V15C, label: "Welcome panel", what: "Her commercial with the jingle on the first panel of the conveyor." },
    why: { root: "#p-why", show: V15S(1), wait: 1700, isolateCSS: V15C, label: "How a clean works", what: "Her four promises are stations on a little assembly line that light up in order as a crate rides past.", elements: ["v15-how-a-clean-works"] },
    services: { root: "#p-services", show: V15S(2), wait: 1700, isolateCSS: V15C, label: "Filmstrip services", what: "Services ride a strip of film frames, each with a photo and its checklist; arrows advance the film.", elements: ["v15-filmstrip-services"] },
    reviews: { root: "#p-reviews", show: V15S(3), wait: 1700, isolateCSS: V15C, label: "Ticker-tape reviews", what: "Every review runs along two paper ticker tapes that crawl across the panel and pause on hover or with a button.", elements: ["v15-tape-reviews"] },
    about: { root: "#p-about", show: V15S(4), wait: 1700, isolateCSS: V15C, label: "About station", what: "Founded in 2014 by Stauncy Urban: her story, numbers and four values." },
    faq: { root: "#p-faq", show: V15S(5), wait: 1700, isolateCSS: V15C, label: "Numbered question carousel", what: "Questions numbered 01–10 on a track; each slides in with its answer and the arrows move to the next.", elements: ["v15-faq-steps"] },
    quote: { root: "#p-quote", show: V15S(6), wait: 1700, isolateCSS: V15C + "@media (max-width:760px){html.mk-part #p-quote .qw{grid-template-columns:1fr!important}}", label: "Final-station quote", what: "The free-quote form beside her phone, email, service area and hours." },
    contact: { root: "#p-quote", show: V15S(6), wait: 1700, isolateCSS: V15C + "@media (max-width:760px){html.mk-part #p-quote .qw{grid-template-columns:1fr!important}html.mk-part #p-quote .qf,html.mk-part #p-quote .morehint{display:none!important}html.mk-part #p-quote .cpanel{display:block!important}}", label: "Final-station contact", what: "Phone, email, service area and hours share the last panel with the quote form." }
  }
});
