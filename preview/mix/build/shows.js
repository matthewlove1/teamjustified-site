/* Watch Keys Build, Team Justified edition: plain pretend housing-program sites rebuilt into welcoming ones, step by step (Creative Dawn, Dec 11 2026).
   p = problems on the plain page (data-prob="n" spots), s = build steps, fin = finale. Steps that point at an example not built yet are skipped.
   Spoken by the computer voice when voice is on. */
window.BUILDS = [
 { id: "b1", name: "The free template", plain: "build/plain1.html", rec: "r1",
   intro: "Here's a pretend housing program's website, made from a typical free template. Let me show you what's wrong with it, then I'll rebuild it in Team Justified's style, right in front of you.",
   p: [ { n: 1, say: "Problem one. <b>“Welcome to our website”</b> tells a man coming home nothing. In three seconds he needs to know he's welcome and who to call." },
        { n: 2, say: "Problem two. <b>“Program three, other programs.”</b> Gray boxes that say image. Nobody can picture himself living there." },
        { n: 3, say: "Problem three. The <b>phone number is hiding</b> in the tiny footer. A man calling from a bus stop should never have to hunt." } ],
   s: [ { shell: "c00", say: "First, a better way to get around: <b>warm tiles with the Team Justified crew as the menu</b>. Keys, Gus the Gate, Pops the Bible. Every page is one tap away." },
        { go: "why", say: "<b>Who we serve</b> walks a man through coming home, step by step, in plain words." },
        { part: "faq", from: "c01", say: "<b>Good questions</b> answer what people are too shy to ask: who can live here, what it costs, the house rules." },
        { pal: "original", say: "Colors: <b>Team Justified Navy and Gold</b>. Steady navy, warm gold and a bright blue. Strong and readable." },
        { font: "sanctuary", say: "Last, <b>Safe Harbor letters</b>. Gracious headlines and easy reading." } ],
   fin: "Done! Drag the slider to see <b>before and after</b>. Same kind of program, completely different first impression. Your past does not have to define your future." },
 { id: "b2", name: "The 2009 housing site", plain: "build/plain2.html", rec: "r5",
   intro: "Oh my. This pretend housing site is straight out of 2009. Watch me turn it into something a man coming home would trust.",
   p: [ { n: 1, say: "Problem one. <b>Comic Sans and a rainbow banner.</b> The heart is right, but it looks like nobody's touched it since 2009." },
        { n: 2, say: "Problem two. <b>“Click here” buttons</b> that don't say where they go. A man can't tell how to apply, or how his family can refer him." },
        { n: 3, say: "Problem three. A <b>visitor counter</b> and \"office hours\" instead of a phone number. People want to reach you, not count themselves." } ],
   s: [ { shell: "c01", say: "Start with something beautiful: the <b>glass window</b>. Each pane is a part of the site, glowing with light." },
        { go: "quote", say: "Here's a real <b>Apply or Refer form</b>. It opens a text, ready to send. One switch, two kind jobs." },
        { part: "why", from: "c00", say: "<b>Who we serve</b> from the bento: plain steps of coming home, no exclamation points needed." },
        { pal: "harbor", say: "<b>Harbor Navy and Gold</b> colors. Steady and trustworthy instead of rainbow." },
        { font: "hymnal", say: "<b>Hearth letters.</b> Elegant headlines, easy reading." } ],
   fin: "Ta-da! From visitor counter to front porch light. <b>Drag the slider</b> and compare. Together, we can rebuild lives!" }
];
