/* Team Justified crew (Creative Dawn · Matthias Love, Dec 11 2026).
   The same talking crew as the site's own menu, offered as an optional corner host. Read by the Vision Board (Crew tab)
   and by mixkit.js inside the preview (the picked crew member waves from the corner and says a line when tapped).
   img paths are relative to the design page (the Vision Board adds "../"). Roasts are about the crew themselves, never about the men served. */
(function () {
  function svg(emoji) { return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="mg" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#ffd36b" stop-opacity=".55"/><stop offset="1" stop-color="#e8a92c" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="62" r="56" fill="url(#mg)"/><circle cx="60" cy="62" r="40" fill="#16264f" stroke="#e8a92c" stroke-width="4"/><text x="60" y="76" text-anchor="middle" font-size="40">' + emoji + '</text></svg>'; }
  function C(id, name, kind, img, emoji, line, says, poses) { return { id: id, name: name, kind: kind, img: img, poses: poses || null, svg: svg(emoji), line: line, says: says }; }
  window.FP_MASCOTS = [
    C("keys", "Keys", "House Key", "assets/cast/keys4.webp", "🔑", "Team Justified's lead guide: a four-armed brass house key in a navy cap with a gold cross. He opens doors for a living.",
      ["Welcome to Team Justified! I open doors for a living. Your past does not have to define your future.", "Just-if-I'd never sinned. That's what justified means. Say it slow. It hits different.", "Men's re-entry housing, right here in Indianapolis. Call or text (317) 966-5432.", "Roast time: I'm the only key in Indy that WANTS to get copied. Pass this site along."],
      { wave: "assets/cast/keys4.webp", point: "assets/cast/keys4b.webp", pray: "assets/cast/keys4.webp" }),
    C("gus", "Gus", "Open Gate", "assets/cast/gate.webp", "🚪", "The gate that stays open. Gus shows who Team Justified serves, one step at a time.",
      ["I'm Gus. I'm the gate that stays open.", "Men coming home from prison or jail who want a fresh start. That's who walks through me.", "Roast time: I used to keep people in. Career change. Now I let them home."]),
    C("buckle", "Buckle", "Tool Belt", "assets/cast/belt.webp", "🧰", "Carries what Team Justified hands a man: a place to live, resources and help, and mentoring.",
      ["I'm Buckle. A place to live, resources and help, and mentoring. That's the kit.", "Every man needs tools. We start with a bed, a key and somebody who believes in you.", "Roast time: I carry a wrench, a pencil and a tape measure. Still the least complicated thing in this house."]),
    C("pops", "Pops", "Bible", "assets/cast/bible.webp", "📖", "Old book, good news. Pops stands for what Team Justified is built on.",
      ["I'm Pops. Second Corinthians five seventeen: the old has gone, the new is here.", "Faith, not fear. Hope, not judgment.", "Roast time: Folks keep me on the shelf for years, then wonder why life feels unassembled. I'm the instructions, son."]),
    C("link", "Link", "Broken Chain", "assets/cast/chain.webp", "⛓️", "He used to hold men down. Then he snapped. Link keeps the stories.",
      ["I'm Link. I used to hold men down. Then I snapped. Best day of my life.", "Roast time: A chain is only as strong as its weakest link. Hi. I'm the weak link. You're welcome."]),
    C("frankie", "Frankie", "Picture Frame", "assets/cast/frame.webp", "🖼️", "Holds the pictures. Real photos of the houses are coming soon.",
      ["I'm Frankie. I hold the pictures.", "Roast time: Right now I'm framing placeholders. Basically I'm a very fancy empty promise. David, send photos."]),
    C("mapes", "Mapes", "Signpost", "assets/cast/sign.webp", "🪧", "Points the way: men coming home to Indianapolis.",
      ["I'm Mapes. I point the way. Team Justified serves men coming home to Indianapolis.", "House addresses are shared after a man is accepted. Safety first, for everybody."]),
    C("hank", "Hank", "Hammer", "assets/cast/hammer.webp", "🔨", "Nails down the answers: who can live here, what it costs, the house rules.",
      ["I'm Hank. I nail down the answers.", "Roast time: Everybody wants to talk about house rules till I show up. Then it's all yes sir."]),
    C("mac", "Mac", "Mailbox", "assets/cast/mailbox.webp", "📫", "Flag's up, so somebody's reaching out. Mac handles contact.",
      ["I'm Mac. Call or text (317) 966-5432.", "Families, case managers, chaplains, the men themselves. All mail welcome.", "Roast time: I ate a letter once. Don't worry, it was junk mail. Yours won't be."]),
    C("glow", "Glow", "Porch Light", "assets/cast/porch.webp", "💡", "We leave the light on. Glow handles Apply and Refer.",
      ["I'm Glow. We leave the light on. Apply for a room or refer a man.", "Roast time: Moths love me. Men coming home love me more."]),
    C("bricks", "Bricks", "Brick", "assets/cast/brick.webp", "🧱", "One brick doesn't build a house. You do. Bricks shows how to help.",
      ["I'm Bricks. Donate, volunteer, mentor, pray, or hire a man who's coming home.", "Roast time: I've been carrying this whole wall on my back. Grab a corner, would ya?"])
  ];
})();
/* picture with the drawing as a fallback (no broken-image boxes); base = path prefix for relative pictures */
window.FP_MASCOT_HTML = function (m, pose, base) {
  var src = (m.poses && pose && m.poses[pose]) || m.img; if (!src) return m.svg;
  if (!/^(https?:)?\/\//.test(src)) src = (base || "") + src;
  return '<img alt="" src="' + src + '" onerror="var s=this.nextElementSibling;if(s)s.hidden=false;this.remove()"><span class="fpm-fb" hidden>' + m.svg + '</span>';
};
