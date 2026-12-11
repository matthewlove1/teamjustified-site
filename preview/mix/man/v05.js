MIXMAN.register({ id: "v05", name: "Cleaning Cart",
  shellWhat: "A janitor cart where every tool is a menu button. Pick a tool and it cleans first: the sprayer mists, the vacuum rolls, the bucket bubbles over, then the page opens.",
  sections: {
    home: { root: "#p-home", show: "document.querySelector('.tool[data-k=home]').click()", label: "Commercial screen", what: "Her 35-second commercial with the jingle, framed like a TV on the cart." },
    why: { root: "#p-why", show: "document.querySelector('.tool[data-k=why]').click()", label: "Self-ticking checklist", what: "Her promises tick themselves off one row at a time, like a finished job.", elements: ["v05-why-ticklist"] },
    services: { root: "#p-services", show: "document.querySelector('.tool[data-k=services]').click()", label: "Tool tabs", what: "A rail of metal tool tabs; one service at a time with what it includes and a quote button.", elements: ["v05-services-tooltabs"] },
    about: { root: "#p-about", show: "document.querySelector('.tool[data-k=about]').click()", label: "Founder card", what: "Stauncy's photo and story beside her four values." },
    reviews: { root: "#p-reviews", show: "document.querySelector('.tool[data-k=reviews]').click()", label: "3D review showroom", what: "Review cards stand in a 3D row; the front one is readable, arrows bring the next.", elements: ["v05-reviews-coverflow"] },
    faq: { root: "#p-faq", show: "document.querySelector('.tool[data-k=faq]').click()", label: "Search-as-you-type FAQ", what: "Type a word like price or pets and the questions filter themselves.", elements: ["v05-faq-search"] },
    contact: { root: "#p-contact", show: "document.querySelector('.tool[data-k=contact]').click()", label: "Contact card", what: "Phone, email, hours and her service area in one card." },
    quote: { root: "#p-quote", show: "document.querySelector('.tool[data-k=quote]').click()", label: "Quote form", what: "The free-quote form, sent straight to her email." }
  }
});
