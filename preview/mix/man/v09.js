MIXMAN.register({ id: "v09", name: "Before & After",
  shellWhat: "The whole screen is one big before-and-after photo split by a glowing squeegee you drag; a glass panel on top holds each section, and the dots and arrows at the bottom step through them.",
  sections: {
    home: { root: "#p-home", show: "document.querySelector('.dot[data-go=\"0\"]').click()", label: "Glass-pane commercial", what: "Her commercial on a frosted glass pane floating over the before-and-after photo." },
    why: { root: "#p-why", show: "document.querySelector('.dot[data-go=\"1\"]').click()", label: "Big-number facts", what: "Huge numbers like 12+, 100% and 5.0 stars wipe on, each with one short line.", elements: ["v09-facts"] },
    services: { root: "#p-services", show: "document.querySelector('.dot[data-go=\"2\"]').click()", label: "Slide-clean service tabs", what: "Six service tabs; each has its own small before-and-after photo you slide clean, with its checklist underneath.", elements: ["v09-services"] },
    about: { root: "#p-about", show: "document.querySelector('.dot[data-go=\"3\"]').click()", label: "Founder facts", what: "Stauncy's mini profile with big founding facts and her values in a short list.", elements: ["v09-facts"], isolateCSS: "@media (max-width:640px){html.mk-part #p-about .vals{grid-template-columns:1fr 1fr!important;gap:.35rem .9rem!important}}" },
    reviews: { root: "#p-reviews", show: "document.querySelector('.dot[data-go=\"4\"]').click()", label: "Crossfading quote", what: "One review at a time over a photo, fading to the next every 6 seconds with a progress bar, dots and pause.", elements: ["v09-reviews"] },
    faq: { root: "#p-faq", show: "document.querySelector('.dot[data-go=\"5\"]').click()", label: "Dusty flip tiles", what: "Each question is a dusty tile; tap it and it flips over clean to show the answer, sorted into four topic tabs.", elements: ["v09-faq"] },
    quote: { root: "#p-quote", show: "document.querySelector('.dot[data-go=\"6\"]').click()", label: "One-pane quote form", what: "The whole quote form on one glass pane, with phone, email, hours and area on a line underneath.", elements: ["v09-quote"] },
    contact: { root: "#p-quote", show: "document.querySelector('.dot[data-go=\"6\"]').click()", label: "Contact line under quote", what: "Phone, email, hours and service area share the quote pane, on one line under the form.", elements: ["v09-quote"] },
    beforeafter: { root: "#stage", frame: "#ba", show: "", label: "Full-screen squeegee", what: "A glowing squeegee splits the whole screen into a dusty before photo and a sparkling after photo; drag it to clean.", elements: ["v09-nav"],
      isolateCSS: "html.mk-part #panels,html.mk-part .steps,html.mk-part .top,html.mk-part #toast{display:none!important}" }
  }
});
