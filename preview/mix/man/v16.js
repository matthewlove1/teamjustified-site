/* v16: six vertical slats (.col) fill the room; the tabs/slats open one (data-tab) and it widens to show its .pane. */
var V16S = function (i) { return "var b=document.querySelector('.tabs [data-tab=\"" + i + "\"]');if(b)b.click();"; };
var V16C = "html.mk-part .mk-root{opacity:1!important;visibility:visible!important;border:0!important;transition:none!important}html.mk-part .mk-root h2:focus{outline:none!important}";
MIXMAN.register({ id: "v16", name: "Window Blinds",
  shellWhat: "Six tall slats like real vertical blinds fill the screen, one per section; hover or tap a slat (or its tab) and it tilts open to show that section, and the beaded pull cord opens every blind at once.",
  sections: {
    home: { root: "#view", show: "", label: "Window view hero", what: "'We clean, so you can live' with her trust badges and buttons beside the commercial, seen through the open window.", isolateCSS: "html.mk-part #view{filter:none!important;opacity:1!important}" },
    why: { root: "#pane-why", show: V16S(0), wait: 1100, isolateCSS: V16C, label: "Slat-reveal promises", what: "Her promises told in short chapters over photos that are revealed through closing and opening slats.", elements: ["v16-slat-story"] },
    services: { root: "#pane-services", show: V16S(1), wait: 1100, isolateCSS: V16C, label: "Service slats", what: "Each service is its own small window slat; tilt one open (hover or tap) and it widens to show what's included.", elements: ["v16-mini-blinds-services"] },
    about: { root: "#pane-story", show: V16S(2), wait: 1100, isolateCSS: V16C, label: "Slat-reveal story", what: "Her story from 2014 to today in short chapters over photos revealed through opening slats.", elements: ["v16-slat-story"] },
    reviews: { root: "#pane-reviews", show: V16S(3), wait: 1100, isolateCSS: V16C, label: "Quote blinds", what: "A big client quote sits behind slats that snap shut and reopen to reveal the next review.", elements: ["v16-quote-blinds"] },
    faq: { root: "#pane-faq", show: V16S(4), wait: 1100, isolateCSS: V16C, label: "Expanding FAQ panels", what: "Tall numbered panels stand side by side; tap one and it widens to show the question and answer.", elements: ["v16-faq-panels"] },
    quote: { root: "#pane-quote", show: V16S(5), wait: 1100, isolateCSS: V16C, label: "Quote slat", what: "The free-quote form beside her phone, email, service area and hours." },
    contact: { root: "#pane-quote", show: V16S(5), wait: 1100, isolateCSS: V16C + "@media (max-width:760px){html.mk-part #pane-quote .qf{display:none!important}html.mk-part #pane-quote .cpanel{display:block!important}}", label: "Quote-slat contact", what: "Phone, email, service area and hours share the last slat with the quote form." }
  }
});
