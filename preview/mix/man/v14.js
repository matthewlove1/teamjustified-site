/* v14: every section is stored in #store and moved into one paper dialog (#sheet) when its fridge item is tapped.
   So the isolated root is the dialog, and the frame (what the mixer covers in a page) is that section itself. */
var V14S = function (k) { return "var b=document.querySelector('[data-sheet=" + k + "]');if(b)b.click();"; };
var V14C = "html.mk-part .mk-root h2:focus{outline:none!important}html.mk-part .mk-root .paper{border-radius:0!important;clip-path:none!important}html.mk-part .mk-root .flap{display:none!important}html.mk-part .mk-root .paper>.sc{opacity:1!important}";
MIXMAN.register({ id: "v14", name: "Fridge Door",
  shellWhat: "The whole site is a fridge door covered in sticky notes, a photo, a business card, a kid's drawing and a to-do list; tap one and it unfolds into a full paper sheet for that section.",
  sections: {
    home: { root: ".hpol", show: "", isolateCSS: "html.mk-part .mk-root.hpol{background:#f7f7f2!important;display:flex!important;flex-direction:column;justify-content:center}", label: "Polaroid commercial", what: "Her commercial with the jingle, pinned to the fridge like a big polaroid with 'We clean, so you can live' written underneath." },
    why: { root: "#sheet", frame: "#sc-why", show: V14S("why"), wait: 1350, isolateCSS: V14C, label: "Fridge calendar", what: "A wall calendar on the fridge listing her milestones and promises from 2014 to today.", elements: ["v14-fridge-calendar"] },
    services: { root: "#sheet", frame: "#sc-services", show: V14S("services"), wait: 1350, isolateCSS: V14C, label: "Today's-job magnets", what: "Each service is a round fridge magnet; drag or tap one onto the TODAY'S JOB slot to see what it includes.", elements: ["v14-magnet-services"] },
    about: { root: "#sheet", frame: "#sc-founder", show: V14S("founder"), wait: 1350, isolateCSS: V14C, label: "Founder polaroid", what: "Stauncy's photo and her story, unfolded from the 'Meet Stauncy' polaroid." },
    extra: { root: "#sheet", frame: "#sc-values", show: V14S("values"), wait: 1350, isolateCSS: V14C, label: "Kid's-drawing values", what: "What we believe: her four values, opened from a child's crayon drawing on the fridge." },
    reviews: { root: "#sheet", frame: "#sc-reviews", show: V14S("reviews"), wait: 1350, isolateCSS: V14C, label: "Postcard reviews", what: "Client reviews as postcards pinned to the fridge, a few at a time; tap one to flip it and read the message.", elements: ["v14-postcard-reviews"] },
    faq: { root: "#sheet", frame: "#sc-faq", show: V14S("faq"), wait: 1350, isolateCSS: V14C + "html.mk-part .mk-root .open .note p{display:block!important}html.mk-part .mk-root .open .note h3{font-size:24px}", label: "Folded-note FAQ", what: "Questions are folded paper slips; tap one and it unfolds into a full note with the answer.", elements: ["v14-folded-faq"] },
    contact: { root: "#sheet", frame: "#sc-contact", show: V14S("contact"), wait: 1350, isolateCSS: V14C, label: "Business card", what: "Her business card opened up: phone, email, hours, service area and socials." },
    quote: { root: "#sheet", frame: "#sc-todo", show: V14S("todo"), wait: 1350, isolateCSS: V14C, label: "To-do list quote", what: "The free-quote form written on a lined to-do notepad; the first item gets checked off when it sends.", elements: ["v14-todo-quote"] }
  }
});
