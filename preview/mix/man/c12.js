/* Team Justified Ministries · Example 12 · The Greeter (Creative Dawn · Matthias Love) */
(function () {
  var F = "html.mk-part .mk-root{padding:clamp(14px,3vh,28px) clamp(14px,3vw,36px)!important;border-radius:0!important;background:linear-gradient(180deg,#261b24,#14101a)!important}html.mk-part .mk-root h2:focus{outline:none!important}";
  function sec(k, label, what, els) { return { root: "#sec-" + k, show: "FP.go('" + k + "',1)", label: label, what: what, elements: els || ["c12-greeter-chat-nav"], isolateCSS: F, wait: 500 }; }
  MIXMAN.register({ id: "c12", name: "The Greeter",
    shellWhat: "A friendly greeter at the front door chats with you: tap an answer chip (or type a question) and the greeter types back and hands you that part of the site as a card in the conversation; earlier topics fold into chips at the top.",
    sections: {
      home: { root: "#sec-home", show: "FP.go('home',1)", label: "Greeter's welcome card", what: "The Team Justified welcome video beside the promise, the phone number and Apply to live here.", elements: ["c12-greeter-chat-nav"], isolateCSS: "html.mk-part .mk-root{display:grid!important;padding:12px!important;border-radius:0!important}" },
      why: sec("why", "Who we serve card", "Who we serve, step by step."),
      services: sec("services", "What we offer card", "What-we-offer chips; tapping one shows its picture and a short description."),
      about: sec("about", "About David card", "Tabs for founder David, what Team Justified stands on (2 Corinthians 5:17) and its mission."),
      reviews: sec("reviews", "Stories card", "One story at a time (clearly marked samples) with dots and arrows."),
      gallery: sec("gallery", "Photos card", "One big photo at a time with a caption and a counter."),
      areas: sec("areas", "Where-we-are card", "Indianapolis, Indiana (city only); house addresses are shared once a man is accepted."),
      faq: sec("faq", "Questions card", "Good questions (who, cost, house rules); one answer open at a time."),
      contact: sec("contact", "Contact card", "Call or text (317) 966-5432, Facebook, and the area served."),
      quote: sec("quote", "Apply card", "A short form that switches between applying to live here and referring a man; it opens a text."),
      extra: sec("extra", "Tools card", "One-tap helpers (call, text, apply, refer, share, save our number) and the send-off.", ["c12-greeter-chat-nav", "c12-ask-box"])
    }
  });
})();
