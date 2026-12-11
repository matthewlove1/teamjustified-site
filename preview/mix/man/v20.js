MIXMAN.register({ id: "v20", name: "Spray & Reveal",
  shellWhat: "A big spray bottle beside the screen is the whole menu: squeeze its trigger (click, tap or the space bar) and it mists the screen, the fog thickens, then clears in droplets that run down to reveal the next section; turn the nozzle between Stream, Mist and Foam (three sections each, each with its own spray pattern) to jump straight to any section, while a pull counter shows where you are.",
  sections: {
    home: { root: "#stage", show: "", label: "Commercial before the spray", what: "Her commercial with the jingle and the DSU logo, waiting for the first squeeze of the trigger.", elements: ["v20-nav"] },
    why: { frameInset: "padding", root: "#scenes > .scene:nth-child(2)", show: "go(1)", wait: 1700, label: "Sprayed-in reasons", what: "Her four reasons and her numbers as water drops, revealed as the mist clears from a glass pane photo." },
    services: { frameInset: "padding", root: "#scenes > .scene:nth-child(3)", show: "go(2)", wait: 1700, label: "Services sprayed into view", what: "A small picker lists the six services; choosing one fogs its glass pane, which clears in droplets to show that service's photo and checklist.", elements: ["v20-services-spray"] },
    about: { frameInset: "padding", root: "#scenes > .scene:nth-child(4)", show: "go(3)", wait: 1700, label: "Founder on glass", what: "Stauncy's photo on a glass pane that clears out of the spray, with her story and numbers." },
    extra: { frameInset: "padding", root: "#scenes > .scene:nth-child(5)", show: "go(4)", wait: 1700, label: "Values on glass", what: "Her four values beside a crew photo revealed out of the mist." },
    reviews: { frameInset: "padding", root: "#scenes > .scene:nth-child(6)", show: "go(5)", wait: 1700, label: "Reviews that bead out", what: "Two reviews at a time on glass that clears droplet by droplet; arrows page through all eight.", elements: ["v20-reviews-beads"] },
    faq: { frameInset: "padding", root: "#scenes > .scene:nth-child(7)", show: "go(6)", wait: 1700, label: "FAQ droplets", what: "Pick a topic, then tap a water droplet holding a question; the answer forms on a glass pane.", elements: ["v20-faq-droplets"] },
    areas: { frameInset: "padding", root: "#scenes > .scene:nth-child(8)", show: "go(7)", wait: 1700, label: "Area & hours pane", what: "Her service area, hours, phone, email and map link beside a photo cleared out of the spray." },
    contact: { frameInset: "padding", root: "#scenes > .scene:nth-child(8)", show: "go(7)", wait: 1700, label: "Contact pane", what: "Phone, email, hours and map on the same pane as Area & Hours." },
    quote: { frameInset: "padding", root: "#scenes > .scene:nth-child(9)", show: "go(8)", wait: 1700, label: "Bottle-label quote form", what: "The free-quote form printed like a spray-bottle label (Free Quote Formula) with the next steps as its directions.", elements: ["v20-label-quote"] }
  }
});
