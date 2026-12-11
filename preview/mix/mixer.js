/* Team Justified's Vision Board — mix-and-match engine + Keys guide (Creative Dawn, Matthias Love).
   Team Justified edition, Dec 11 2026 (first built Oct 28 2026 for an earlier client). The live preview is one of the example designs (the "whole-page style") with sections swapped in from other designs
   by mixkit.js inside the frame. Everything here is state + UI; no page scrolling anywhere (lists page instead). */
(function () {
"use strict";
var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var MAN = (window.MIXMAN && MIXMAN.all) || {};
var IDS = Object.keys(MAN).sort();
var F = window.FLICK;
var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function dec(s) { try { s = s.replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { if (k === "on") Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); }); else if (attrs[k] != null) e.setAttribute(k, attrs[k]); }); if (html != null) e.innerHTML = html; return e; }
var decks = {};
function line(key, sub) { var arr = sub ? (F[key] && F[key][sub]) : F[key]; if (!arr || !arr.length) return ""; var k = key + "." + (sub || ""); var d = decks[k];
  if (!d || !d.length) { d = decks[k] = arr.slice().sort(function () { return Math.random() - .5; }); } return d.pop(); }
function live(t) { $("#live").textContent = t; }

/* ---------- what each part is called ---------- */
var SLOTS = ["home", "why", "services", "about", "reviews", "beforeafter", "gallery", "areas", "faq", "contact", "quote", "extra"];
var SLOTNAME = { shell: "Whole-page style", home: "Top of the page", why: "Who we serve", services: "What we offer", about: "About David & what we stand on", reviews: "Stories", beforeafter: "Life change story", gallery: "Photos", areas: "Where we are", faq: "Good questions", contact: "Contact", quote: "Apply / Refer a man", extra: "Get involved", colors: "Colors", fonts: "Letter style", tools: "Helper tools", fx: "Background effect" };
var SLOTICON = { shell: "🧭", home: "🏠", why: "🚪", services: "🧰", about: "📖", reviews: "💬", beforeafter: "🌅", gallery: "🖼️", areas: "📍", faq: "❓", contact: "📞", quote: "💡", extra: "🧱", colors: "🎨", fonts: "🔤", tools: "🧰", fx: "🌟" };
function exNo(id) { return "example " + String(id).slice(1); }

/* ---------- Keys' reading of each example design ([INFERENCE] tags by Creative Dawn; used only to rank suggestions) ---------- */
var TRAITS = {
  c00: { warm: 3, newcomer: 2, prayer: 1, media: 1, visit: 2, fav: 4 },
  c01: { calm: 2, prayer: 2, warm: 1 }, c02: { bold: 2, media: 2, unique: 1 }, c03: { warm: 2, family: 2, visit: 1 },
  c04: { calm: 2, newcomer: 2, visit: 1 }, c05: { bold: 2, family: 1, unique: 2 }, c06: { warm: 2, prayer: 2, calm: 1 },
  c07: { media: 2, bold: 1, newcomer: 1 }, c08: { family: 2, warm: 1, visit: 2 }, c09: { calm: 2, unique: 2, prayer: 1 },
  c10: { bold: 2, newcomer: 2, media: 1, fav: 1 }, c11: { warm: 2, visit: 2, family: 1 }, c12: { calm: 1, media: 2, unique: 1 },
  c13: { prayer: 2, calm: 2 }, c14: { family: 2, bold: 1, unique: 1 }, c15: { warm: 2, newcomer: 1, prayer: 1 },
  c16: { bold: 2, media: 1, visit: 1 }, c17: { calm: 2, newcomer: 2, unique: 1 }, c18: { warm: 1, family: 2, media: 1 },
  c19: { unique: 2, bold: 1, prayer: 1 }, c20: { warm: 2, visit: 2, newcomer: 1, fav: 1 }
};
/* ---------- 64 palettes, all checked for easy reading by guard() below. sky = the quiet third color ---------- */
var PALS = [{ id: "original", name: "Team Justified Navy & Gold (as built)", g: "Team Justified", pal: null, chips: ["#0b1530", "#e8a92c", "#2f6fe0", "#ffd36b"] }];
[["Team Justified", [
  ["tjbright", "Navy & Bright Blue", "#0b1530", "#ffd36b", "#2f6fe0", "#5b8ff0"], ["tjporch", "Porch Light", "#101d3f", "#ffd36b", "#e8a92c", "#5b8ff0"]]],
 ["Gold & light", [
  ["ivory", "Warm Ivory", "#17140f", "#efe3c8", "#c9a24a", "#9fb7cf"], ["white", "Clean White", "#12151b", "#f4f1ea", "#b8c7d9", "#d9a441"], ["morning", "Morning Light", "#151826", "#f2c879", "#e58f6b", "#9cc3e6"],
  ["lamp", "Evening Lamp", "#1a120b", "#f0b35a", "#c4623f", "#8aa6c1"], ["candle", "Candlelight", "#160f0a", "#ffcf7a", "#d0703c", "#a7b6c6"], ["goldhour", "Golden Hour", "#1b1209", "#f5b942", "#e07a4f", "#88b3d6"],
  ["brass", "Brass Lamp", "#131210", "#d8b25a", "#c25a52", "#8fa7b8"], ["wheat", "Harvest Wheat", "#18140b", "#e8c873", "#c46f35", "#9fc0a8"], ["halo", "Soft Halo", "#10121a", "#fbe7a6", "#e9b949", "#b3c8ef"],
  ["glory", "Glory Light", "#120f08", "#ffe08a", "#f2a65a", "#c9d6ea"]]],
 ["Blue & water", [
  ["jordan", "Jordan River", "#071a22", "#8fd3e8", "#e6c160", "#4fa3c7"], ["living", "Living Water", "#06171f", "#7fd6d0", "#f0c46a", "#9bc4e8"], ["galilee", "Sea of Galilee", "#0a1526", "#9cc0ff", "#f2c14e", "#6fa8dc"],
  ["still", "Still Waters", "#0d1a1f", "#b9dde4", "#d9a441", "#7fb2c0"], ["heaven", "Heaven Blue", "#0b1222", "#cfe0ff", "#f3c766", "#8fb4ff"], ["baptism", "River Teal", "#041a1a", "#6fe0cf", "#f4d06f", "#9fd8ef"],
  ["nightsky", "Night Sky", "#070b1a", "#e9e3c4", "#8fa6ff", "#c9a24a"], ["seaglass", "Sea Glass", "#0a1a18", "#a8e6d4", "#e7b96a", "#8fc3d9"], ["harbor", "Harbor Navy & Gold", "#0b1426", "#f2e6c9", "#d9a441", "#7fa7c9"],
  ["mist", "Morning Mist", "#121820", "#dbe7f2", "#e8b86b", "#9db7cf"]]],
 ["Green & garden", [
  ["olive", "Olive Branch", "#12160c", "#d5d9a0", "#c99a3f", "#8fb0a8"], ["garden", "New Garden", "#0d160f", "#b8e0b0", "#f0d27a", "#8fbfd0"], ["lily", "Lily of the Valley", "#10160f", "#eef0dc", "#9fcf8a", "#d9b56a"],
  ["mustard", "Mustard Seed", "#131409", "#e7c548", "#8fb35a", "#a7c3c9"], ["vine", "The Vine", "#0f1610", "#a7d68b", "#d9a441", "#b39fd6"], ["pastures", "Green Pastures", "#0b1a10", "#9fe0a6", "#f5d58a", "#8fc0e0"],
  ["evergreen", "Evergreen", "#08140f", "#e6dcc0", "#4fa77a", "#9cc0c8"], ["sage", "Sage Kitchen", "#121712", "#cfe0c6", "#c7a35c", "#9fb7c9"], ["hyssop", "Hyssop", "#101712", "#b7d7c4", "#b48ad6", "#e3c27a"],
  ["olives", "Mount of Olives", "#11140d", "#c9cf8f", "#b08fd8", "#d9a441"]]],
 ["Purple & royal", [
  ["robe", "Royal Purple Robe", "#150b22", "#e3c26a", "#a66bdb", "#8fa6e0"], ["gethsemane", "Gethsemane Night", "#0c0a1c", "#c9b8ff", "#e1b04f", "#7f93d6"], ["lavender", "Lavender Prayer", "#171222", "#dccbff", "#f1b9cf", "#a9c6ee"],
  ["crown", "King's Crown", "#140a1e", "#f2cf62", "#c25b9a", "#9db0e6"], ["amethyst", "Amethyst", "#170d24", "#d2a8ff", "#f0c46a", "#8fd0e0"], ["passion", "Passion Violet", "#160b1c", "#f0b0d8", "#9b6cf0", "#e8c77a"],
  ["twilight", "Twilight", "#121025", "#e8d9b5", "#8b7fe0", "#c48ab3"], ["plum", "Plum & Gold", "#1c0b22", "#e6c27a", "#c98bff", "#f6b9a8"], ["indigo", "Regal Indigo", "#0d0c22", "#b8c0ff", "#e9b949", "#a98ad6"],
  ["wisteria", "Wisteria", "#15121f", "#c7b6e8", "#e7a3b9", "#9fc3d9"]]],
 ["Earth & wood", [
  ["cedar", "Cedar & Brass", "#14100b", "#d9b36c", "#7fae78", "#9fb6b0"], ["timber", "Rugged Timber", "#18110b", "#e2c08f", "#c46a3d", "#9fb0bf"], ["carpenter", "Carpenter's Shop", "#17110a", "#e8c79b", "#c2853a", "#9ab5bf"],
  ["sand", "Wilderness Sand", "#1a140c", "#f0d9a8", "#d07a4a", "#8fb6cf"], ["clay", "Clay Jar", "#1a0f0b", "#f2b48f", "#d9a441", "#9fbfc9"], ["pew", "Walnut Table", "#140d09", "#d8b48a", "#c0754e", "#a7b5a0"],
  ["copper", "Copper Kettle", "#170e09", "#f0a86a", "#c8963e", "#8fb0c8"], ["bread", "Bread of Life", "#19120a", "#f1d29a", "#c4884a", "#9cb3a6"], ["stone", "Stone Wall", "#121314", "#d8d2c4", "#b8945a", "#9aaab8"],
  ["linen", "Fine Linen", "#15130f", "#ece4cf", "#b49660", "#93a9b8"]]],
 ["Night & candle", [
  ["vigil", "Midnight Watch", "#0a0a12", "#f0d48a", "#d0754f", "#7f93c0"], ["star", "Bethlehem Star", "#0b0d1a", "#f7e7b0", "#9fb8ff", "#d9a441"], ["altar", "Campfire", "#140906", "#ffb15c", "#e35a42", "#e8d9b5"],
  ["pentecost", "Bright Flame", "#170806", "#ffc04d", "#ff6a3d", "#ffd9a0"], ["watch", "Watch Night", "#0b0f14", "#cfd8e3", "#e7b04d", "#8fa6bf"], ["lantern", "Lantern Glow", "#120e0a", "#f5c463", "#b07a42", "#8fa3b8"],
  ["charcoal", "Charcoal & Gold", "#141416", "#f2b544", "#c9625a", "#9fb0c8"], ["ebony", "Ebony & Ivory", "#0c0c0c", "#f3ead6", "#c9a24a", "#9aa9b8"], ["lights", "Glory Lights", "#071318", "#9ff0c8", "#b48cff", "#f0d27a"],
  ["dawn", "New Dawn", "#1a1018", "#ffd29a", "#f08aa0", "#9fc0f0"], ["jerusalem", "New Jerusalem", "#0e1018", "#f6e3a1", "#7fd3e8", "#c9b0ff"], ["unstoppable", "Unstoppable", "#100c14", "#ffcf5a", "#e8584f", "#8fb4e0"]]]
].forEach(function (grp) { grp[1].forEach(function (p) { PALS.push({ id: p[0], name: p[1], g: grp[0], pal: { bg: p[2], main: p[3], accent: p[4], sky: p[5] } }); }); });
PALS.forEach(function (p) { if (!p.chips) p.chips = [p.pal.bg, p.pal.main, p.pal.accent, p.pal.sky]; });
var MKT = window.MK_TABLES || { fonts: [], corners: [["original", "As built"]], buttons: [["original", "As built"]], motion: [["original", "Lively"]], icons: [["original", "Full color"]] };
var STYLE_OPTS = {
  font: [["original", "As built"]].concat(MKT.fonts.map(function (f) { return [f[0], f[1]]; })),
  corners: MKT.corners.map(function (c) { return [c[0], c[1]]; }),
  buttons: MKT.buttons.map(function (c) { return [c[0], c[1]]; }),
  motion: MKT.motion.map(function (c) { return [c[0], c[1]]; }),
  icons: MKT.icons.map(function (c) { return [c[0], c[1]]; })
};
var STYLE_LABEL = { font: "Letter style", corners: "Corners", buttons: "Buttons", motion: "Motion", icons: "Icons" };

/* ---------- state ---------- */
var KEY = "tjVB1";
var DEF = { shell: MAN.c00 ? "c00" : IDS[0], mascot: "keys", parts: {}, st: { pal: null, font: "original", corners: "original", buttons: "original", motion: "original", icons: "original", fx: "" }, palId: "original", tools: [], hearts: {}, burns: {}, answers: {}, step: 0, saved: null };
var S;
function clone(o) { return JSON.parse(JSON.stringify(o)); }
var VOTER = false;
function persist() { if (VOTER) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} try { history.replaceState(null, "", location.pathname + location.search + "#s=" + enc(pack())); } catch (e) {} }
function pack() { return { shell: S.shell, parts: S.parts, st: S.st, palId: S.palId, tools: S.tools || [], mascot: S.mascot || "" }; }
function load() {
  S = clone(DEF);
  var h = (location.hash.match(/#s=([^&]+)/) || [])[1], fromHash = h && dec(h);
  var ls = null; try { ls = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  if (ls && MAN[ls.shell]) S = Object.assign(S, ls);
  if (fromHash && MAN[fromHash.shell]) Object.assign(S, fromHash);
  S.st = Object.assign(clone(DEF.st), S.st || {}); if (!Array.isArray(S.tools)) S.tools = []; if (S.st.fx && !fxOK(S.st.fx)) S.st.fx = ""; S.tools = S.tools.filter(function (id) { return (window.FP_TOOLS || []).some(function (t) { return t.id === id; }); }); if (S.mascot && !mascotOf(S.mascot)) S.mascot = "keys";
  Object.keys(S.parts || {}).forEach(function (k) { if (!MAN[S.parts[k]] || !(MAN[S.parts[k]].sections || {})[k]) delete S.parts[k]; });
  try { if (!localStorage.getItem("tjStart1") && MAN.c00) { S.shell = "c00"; localStorage.setItem("tjStart1", "1"); } } catch (e) {}
}
function shellMan() { return MAN[S.shell] || {}; }
function shellSlots() { var s = shellMan().sections || {}; return SLOTS.filter(function (k) { return s[k]; }); }
function partFrom(slot) { return S.parts[slot] || S.shell; }

/* ---------- live preview ---------- */
var fA = $("#fA"), fB = $("#fB"), curShell = null, shownSlot = null;
var TRY = { shell: null, slot: null, id: null };
function effShell() { return TRY.shell || S.shell; }
function effParts() { var o = Object.assign({}, S.parts); if (TRY.slot) { if (TRY.id === effShell()) delete o[TRY.slot]; else o[TRY.slot] = TRY.id; } if (TRY.shell) Object.keys(o).forEach(function (k) { if (!(MAN[TRY.shell].sections || {})[k]) delete o[k]; }); return o; }
function untry() { if (TRY.shell || TRY.slot) { TRY = { shell: null, slot: null, id: null }; render({ quiet: true }); } }
var BUILD = "tj1"; // bump when the design pages or mixkit change, so phones fetch fresh copies
function frameURL(shell, withMix) { return "../" + shell + ".html?b=" + BUILD + (withMix ? "&mix=" + enc({ parts: effParts(), st: styleNow() }) : ""); }
function sendA(m) { try { fA.contentWindow.postMessage(m, "*"); } catch (e) {} }
function render(opts) {
  opts = opts || {};
  var sh = effShell(), fresh = curShell !== sh || opts.reload;
  if (fresh) { curShell = sh; fA.src = frameURL(sh, true); }
  else { sendA({ mk: "style", st: styleNow() }); sendA({ mk: "mix", mix: { parts: effParts(), st: styleNow() } }); }
  if (opts.go) setTimeout(function () { sendA({ mk: "go", slot: opts.go }); }, fresh ? 1700 : 40);
  if (!opts.quiet) dust();
  if (S.st.fx) setTimeout(function () { fxApply(0); }, fresh ? 900 : 60);
  drawJump(); persist();
  if (compareOn) loadB();
}
var showOrig = false;
function styleNow() { var st = clone(S.st); if (showOrig) st.pal = null; st.tools = (S.tools || []).slice(); var mz = mascotOf(S.mascot); if (mz) { st.mz = mz.id; st.mzn = mz.name; } return st; }
function mascotOf(id) { return id ? (window.FP_MASCOTS || []).filter(function (m) { return m.id === id; })[0] || null : null; }
window.addEventListener("message", function (e) {
  var d = e.data || {}; if (!d.mk) return;
  if (e.source === fA.contentWindow && d.mk === "slots") { shownSlot = (d.slots || [])[0] || null; drawJump(d.slots || []); }
});
function drawJump(vis) {
  var j = $("#jump"); j.innerHTML = "";
  var big = el("button", { type: "button", "class": "bigbtn", "aria-pressed": document.body.classList.contains("big") }, document.body.classList.contains("big") ? "✕ Back to mixing" : "⤢ Big view");
  big.onclick = function () { if (document.body.classList.contains("big")) { endTour(); fullOff(); } else bigTour(0); }; j.appendChild(big);
  var fb = el("button", { type: "button", "class": "flkbtn", "aria-pressed": FLOFF ? "false" : "true", title: "Show or hide Keys" }, FLOFF ? "🔑 Keys: off" : "🔑 Keys: on");
  fb.onclick = function () { flickSet(!FLOFF); }; j.appendChild(fb);
  if (document.body.classList.contains("big")) { var cb = el("button", { type: "button", "class": "chgbtn" }, document.body.classList.contains("dock") ? "✕ Hide controls" : "🎛️ Change things");
    cb.onclick = function () { if (window.setDock) setDock(!document.body.classList.contains("dock")); drawJump(vis); }; j.insertBefore(cb, j.firstChild.nextSibling); }
  if (true) return; /* Nov 1: the tools are the menu now; no Jump-to row */
  j.appendChild(el("span", { "class": "lbl" }, "Jump to"));
  var prev = el("button", { type: "button", "class": "jarrow", "aria-label": "More sections, back" }, "◀"), track = el("div", { "class": "jtrack" }), next = el("button", { type: "button", "class": "jarrow", "aria-label": "More sections" }, "▶");
  shellSlots().forEach(function (k) { var b = el("button", { type: "button", "class": vis && vis.indexOf(k) > -1 ? "on" : null, title: SLOTNAME[k] }, SLOTICON[k] + " " + esc(SLOTNAME[k]));
    b.addEventListener("click", function () { sendA({ mk: "go", slot: k }); }); track.appendChild(b); });
  j.appendChild(prev); j.appendChild(track); j.appendChild(next);
  function arrows() { prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    prev.hidden = next.hidden = track.scrollWidth <= track.clientWidth + 2; }
  prev.onclick = function () { track.scrollLeft -= track.clientWidth * .8; setTimeout(arrows, 50); };
  next.onclick = function () { track.scrollLeft += track.clientWidth * .8; setTimeout(arrows, 50); };
  track.scrollLeft = window.__jumpX || 0; track.addEventListener("scroll", function () { window.__jumpX = track.scrollLeft; });
  requestAnimationFrame(arrows);
}

/* ---------- build effect: light motes, little brass keys, small crosses and gold sparks gather into the new site ---------- */
var dustRAF = 0;
function dust() {
  if (reduce) return; var c = $("#dust"), st = $("#stage"), r = st.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  c.width = r.width * dpr; c.height = r.height * dpr; var x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  var P = [], N = Math.min(150, Math.round(r.width * r.height / 4200)), cx = r.width / 2, cy = r.height / 2;
  var COL = ["255,236,190", "232,169,44", "255,211,107", "91,143,240"];
  for (var i = 0; i < N; i++) { var a = Math.random() * 6.283, d = Math.max(r.width, r.height) * (.55 + Math.random() * .4), k = Math.random();
    P.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, tx: cx + (Math.random() - .5) * r.width * .8, ty: cy + (Math.random() - .5) * r.height * .8, s: 1 + Math.random() * 2.2,
      t: k < .55 ? "mote" : k < .72 ? "key" : k < .86 ? "cross" : "spark", c: COL[i % COL.length], rot: Math.random() * 6.283, sp: (Math.random() - .5) * 3 }); }
  var t0 = performance.now(); cancelAnimationFrame(dustRAF);
  (function f(now) { var t = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - t, 3); x.clearRect(0, 0, r.width, r.height);
    P.forEach(function (p) { var px = p.x + (p.tx - p.x) * e, py = p.y + (p.ty - p.y) * e + Math.sin(t * 6 + p.rot) * 4, al = (t < .7 ? .75 : (1 - t) / .3 * .75), sz = p.s * (1 - e * .4);
      x.save(); x.translate(px, py); x.rotate(p.rot + p.sp * t); x.globalAlpha = al; x.shadowColor = "rgba(" + p.c + ",.9)"; x.shadowBlur = 8;
      x.fillStyle = "rgba(" + p.c + ",1)"; x.strokeStyle = "rgba(" + p.c + ",1)";
      if (p.t === "mote") { x.beginPath(); x.arc(0, 0, sz * 1.1, 0, 6.283); x.fill(); }
      else if (p.t === "key") { x.lineWidth = Math.max(1, sz * .6); x.strokeStyle = "rgba(232,169,44,1)"; x.beginPath(); x.arc(0, -sz * 2.2, sz * 1.2, 0, 6.283); x.moveTo(0, -sz); x.lineTo(0, sz * 3.6); x.moveTo(0, sz * 2.4); x.lineTo(sz * 1.3, sz * 2.4); x.moveTo(0, sz * 3.4); x.lineTo(sz * 1, sz * 3.4); x.stroke(); }
      else if (p.t === "cross") { x.lineWidth = Math.max(1, sz * .7); x.lineCap = "round"; x.beginPath(); x.moveTo(0, -sz * 3); x.lineTo(0, sz * 3.4); x.moveTo(-sz * 1.9, -sz * .9); x.lineTo(sz * 1.9, -sz * .9); x.stroke(); }
      else { x.fillStyle = "rgba(255,190,90,1)"; x.beginPath(); x.moveTo(0, -sz * 2.4); x.quadraticCurveTo(sz, 0, 0, sz * 1.2); x.quadraticCurveTo(-sz, 0, 0, -sz * 2.4); x.fill(); }
      x.restore(); });
    if (t < 1) dustRAF = requestAnimationFrame(f); else x.clearRect(0, 0, r.width, r.height); })(t0);
}

/* ---------- Keys (the guide) ---------- */
var fv = $("#fv"), idleT = 0;
var FCLIP = { idle: "../assets/cast/keys4.webp", talk: "../assets/cast/keys4.webp", wave: "../assets/cast/keys4.webp", point: "../assets/cast/keys4b.webp", laugh: "../assets/cast/keys4b.webp", fire: "../assets/cast/keys4b.webp" };
var SH_STILL = "../assets/cast/keys4.webp", SH_TALK = "../assets/cast/keys4.webp";
function shPose(k){ return FCLIP[k] || FCLIP.idle; }
function clip(name) { if (fv.dataset.clip === name) return; fv.dataset.clip = name; fv.src = shPose(name); }
fv.onerror = function () { fv.onerror = null; fv.src = SH_STILL; };
var FLOFF = false; try { FLOFF = localStorage.getItem("tjKeysOff") === "1"; } catch (e) {}
document.body.classList.toggle("flickoff", FLOFF);
function flickSet(off) { if (off && document.body.classList.contains("dock") && window.DSU_SETDOCK) { FLOFF = true; try { localStorage.setItem("tjKeysOff", "1"); } catch (e) {} window.DSU_SETDOCK(false); }   /* closing Keys while the mixer is out closes the mixer too, and the mascot comes back */
  FLOFF = !!off; try { localStorage.setItem("tjKeysOff", off ? "1" : "0"); } catch (e) {} document.body.classList.toggle("flickoff", FLOFF);
  if (off) { try { if (CO) coachEnd(); voStop(); flyHide(); } catch (e) {} } else say("I'm back! Tap <b>Show me how this works</b> any time for the full tour.", "wave"); drawJump(); }
function say(t, mood) { $("#say").innerHTML = t; clip(mood || "talk"); clearTimeout(idleT); idleT = setTimeout(function () { clip("idle"); }, Math.min(9000, 1800 + t.length * 45)); }

/* ---------- pager: fills the box, never scrolls ---------- */
var PAGEMEM = {};
function paged(box, items, pagerEl, keep) {
  var key = typeof keep === "string" ? keep : null;
  var pages = [], cur = [], page = key ? (PAGEMEM[key] || 0) : (keep && box.__page || 0), lastH = -1;
  function build() {
    lastH = box.clientHeight;
    pages = []; cur = []; box.innerHTML = "";
    if (items[0]) { box.classList.remove("compact"); box.appendChild(items[0]); if (box.scrollHeight > box.clientHeight + 1) box.classList.add("compact"); box.innerHTML = ""; }
    items.forEach(function (it) { box.appendChild(it); if (box.scrollHeight > box.clientHeight + 1 && cur.length) { box.removeChild(it); pages.push(cur); cur = []; box.innerHTML = ""; box.appendChild(it); } cur.push(it); });
    if (cur.length) pages.push(cur); if (!pages.length) pages = [[]];
    page = Math.min(page, pages.length - 1); show();
  }
  function show() { box.innerHTML = ""; pages[page].forEach(function (it) { box.appendChild(it); }); box.__page = page; if (key) PAGEMEM[key] = page;
    if (pagerEl) { pagerEl.style.visibility = pages.length < 2 ? "hidden" : "visible"; pagerEl.innerHTML = ""; var a = el("button", { type: "button", "aria-label": "Previous" }, "◀"), b = el("button", { type: "button", "aria-label": "Next" }, "▶");
      a.disabled = page === 0; b.disabled = page === pages.length - 1; a.onclick = function () { page--; show(); }; b.onclick = function () { page++; show(); };
      pagerEl.appendChild(a); pagerEl.appendChild(el("span", null, "Page " + (page + 1) + " of " + pages.length)); pagerEl.appendChild(b); } }
  requestAnimationFrame(build); box.__rebuild = build;
  if (window.ResizeObserver) { if (box.__ro) box.__ro.disconnect(); var t = 0; box.__ro = new ResizeObserver(function () { if (Math.abs(box.clientHeight - lastH) < 2) return; clearTimeout(t); t = setTimeout(build, 60); }); box.__ro.observe(box); }
}
var rz = 0; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { $$(".list").forEach(function (l) { if (l.__rebuild && l.offsetParent) l.__rebuild(); }); $$(".panel").forEach(function (p) { if (p.__squeeze && !p.hidden) p.__squeeze(); }); fitPhone(); }, 150); });

/* ---------- ranking ---------- */
function score(id, slot) {
  var t = TRAITS[id] || {}, A = S.answers, s = (t.fav || 0) * .6;
  if (A.feel) s += (t[A.feel] || 0) * 1.4;
  if (A.who && A.who !== "both") s += (t[A.who] || 0); else s += ((t.family || 0) + (t.newcomer || 0)) * .4;
  if (A.goal) s += (t[A.goal] || 0) * ((slot === "quote" && (A.goal === "visit" || A.goal === "prayer")) || (slot === "home" && A.goal === "media") ? 2 : 1.2);
  if (S.hearts[id]) s += 1.5;
  return s + (((id.charCodeAt(1) + id.charCodeAt(2)) * 7 + (slot || "s").length) % 10) / 100;
}
function bestTrait(id) { var t = TRAITS[id] || {}, A = S.answers, c = [];
  if (t.fav) c.push(["fav", 3]); [A.feel, A.who, A.goal].forEach(function (k) { if (k && k !== "both" && t[k]) c.push([k, t[k]]); });
  Object.keys(t).forEach(function (k) { if (k !== "fav") c.push([k, t[k] * .5]); }); c.sort(function (a, b) { return b[1] - a[1]; }); return (c[0] || ["unique"])[0]; }
function options(slot) {
  var ids = slot === "shell" ? IDS.slice() : IDS.filter(function (id) { return MAN[id].sections && MAN[id].sections[slot]; });
  var burned = S.burns[slot] || [];
  ids = ids.filter(function (id) { return burned.indexOf(id) < 0; });
  return ids.sort(function (a, b) { return score(b, slot) - score(a, slot); });
}

/* ---------- choice cards (heart / burn) ---------- */
/* a picture of the part if one exists; otherwise a warm placeholder with the example number (never an empty box) */
function thumb(src, id) { return '<img alt="" loading="lazy" src="' + src + '" onerror="this.outerHTML=\'<span class=thph>' + esc(String(id).slice(1)) + '</span>\'">'; }
function card(slot, id, onPick) {
  var m = MAN[id], s = slot === "shell" ? null : m.sections[slot], picked = slot === "shell" ? S.shell === id : partFrom(slot) === id;
  var title = slot === "shell" ? m.name : (s.label || m.name), why = F.reason[bestTrait(id)];
  var reason = why ? why[(id.charCodeAt(2) + slot.length) % why.length] : "";
  var c = el("div", { "class": "choice" + (picked ? " picked" : ""), role: "group", "aria-label": title });
  var img = slot === "shell" ? "thumbs/" + id + ".jpg" : "thumbs/" + id + "-" + slot + ".jpg";
  c.innerHTML = thumb(img, id) + '<b>' + esc(title) + '</b><span class="from">from ' + exNo(id) + " · " + esc(m.name) + '</span><p>' + esc(reason) + "</p>" +
    '<div class="ctl"><button type="button" class="try">👀 Try it</button><button type="button" class="heart" aria-pressed="' + picked + '">♥ ' + (picked ? "Picked" : "Pick it") + '</button><button type="button" class="burn" aria-label="Pass on this option so it never shows again">✋ Pass</button></div>';
  $(".try", c).onclick = function () { preview(slot, id); $$(".choice").forEach(function (x) { x.classList.remove("on"); }); c.classList.add("on"); say(esc(title) + ": " + esc(slot === "shell" ? m.shellWhat || "" : s.what || ""), "point"); };
  $(".heart", c).onclick = function () { pick(slot, id); say(line("heart"), "laugh"); if (onPick) onPick(); };
  $(".burn", c).onclick = function (ev) { burn(c, slot, id, ev); };
  return c;
}
function preview(slot, id) {
  if (slot === "shell") { TRY = { shell: id, slot: null, id: null }; render(); return; }
  TRY = { shell: TRY.shell, slot: slot, id: id }; render({ go: slot });
}
function pick(slot, id) {
  TRY = { shell: null, slot: null, id: null };
  if (slot === "shell") { S.shell = id; Object.keys(S.parts).forEach(function (k) { if (!(MAN[id].sections || {})[k]) delete S.parts[k]; }); }
  else { if (id === S.shell) delete S.parts[slot]; else S.parts[slot] = id; }
  S.hearts[id] = (S.hearts[id] || 0) + 1; render({ go: slot === "shell" ? null : slot }); live(SLOTNAME[slot] + " set to " + exNo(id));
}
function burn(c, slot, id, ev) {
  if (c.classList.contains("burning")) return;
  var cv = el("canvas", { "class": "fire", "aria-hidden": "true" }); c.appendChild(cv);
  var r = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr;
  var x = cv.getContext("2d"); x.scale(dpr, dpr);
  var ox = ev && ev.clientX ? ev.clientX - r.left : r.width * .8, oy = ev && ev.clientY ? ev.clientY - r.top : r.height * .7, t0 = performance.now(), sparks = [];
  for (var i = 0; i < 60; i++) sparks.push({ a: Math.random() * 6.283, v: 20 + Math.random() * 90, s: 1 + Math.random() * 2.5 });
  clip("fire"); c.classList.add("burning");
  if (!reduce) (function f(now) { var t = Math.max(0, (now - t0) / 1000), R = t * Math.max(r.width, r.height) * 1.3; x.clearRect(0, 0, r.width, r.height);
    var g = x.createRadialGradient(ox, oy, Math.max(0, R * .55), ox, oy, Math.max(1, R + 1)); g.addColorStop(0, "rgba(20,8,0,.92)"); g.addColorStop(.7, "rgba(255,90,20,.85)"); g.addColorStop(.9, "rgba(255,200,60,.9)"); g.addColorStop(1, "rgba(255,200,60,0)");
    x.fillStyle = g; x.beginPath(); x.arc(ox, oy, Math.max(1, R + 1), 0, 6.283); x.fill();
    sparks.forEach(function (p) { var d = p.v * t * 1.6; x.fillStyle = "rgba(255," + (160 + Math.random() * 90 | 0) + ",60," + Math.max(0, 1 - t) + ")"; x.fillRect(ox + Math.cos(p.a) * (R * .9 + d), oy + Math.sin(p.a) * (R * .9 + d) - t * 30, p.s, p.s); });
    if (t < 1.05) requestAnimationFrame(f); })(t0);
  (S.burns[slot] = S.burns[slot] || []).push(id); persist();
  setTimeout(function () {
    if (!options(slot).length) { S.burns[slot] = []; say(line("burnLast"), "laugh"); } else say(line("burn"), "fire");
    if (c.__redraw) c.__redraw(); else if (current.redraw) current.redraw();
  }, reduce ? 50 : 1100);
}

/* ---------- squeeze: a panel that doesn't fit gets tighter instead of scrolling ---------- */
function squeeze(p) { function go() { p.classList.remove("tight", "tighter");
  if (p.scrollHeight > p.clientHeight + 1) p.classList.add("tight");
  if (p.scrollHeight > p.clientHeight + 1) p.classList.add("tighter"); }
  requestAnimationFrame(go); setTimeout(go, 450); p.__squeeze = go; }
/* ---------- tabs ---------- */
var current = {};
function tab(name) {
  untry();
  $$(".tabs [role=tab]").forEach(function (t) { var on = t.id === "t-" + name; t.setAttribute("aria-selected", on); });
  $$(".panel").forEach(function (p) { p.hidden = p.id !== "p-" + name; });
  ({ flick: drawGuide, parts: drawParts, colors: drawColors, text: drawText, tools: drawTools, mascot: drawMascot, style: drawStyle, fx: drawFx, votes: drawVotes, ask: drawAsk })[name]();
}
$$(".tabs [role=tab]").forEach(function (t) { t.addEventListener("click", function () { tab(t.id.slice(2)); }); });
$(".tabs").addEventListener("keydown", function (e) { var tabs = $$(".tabs [role=tab]"), i = tabs.indexOf(document.activeElement); if (i < 0) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); } });


/* ---------- Helper tools tab: simple Team Justified helpers, each with a working demo; ✚ puts it on the site ---------- */
function drawTools() { var p = $("#p-tools"); if (!p) return; p.innerHTML = ""; var T = window.FP_TOOLS || [];
  p.appendChild(el("h2", { "class": "h" }, "🧰 Helper tools<small>" + (S.tools || []).length + " on your site · " + T.length + " to pick from</small>"));
  var list = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var items = T.map(function (t) { var on = S.tools.indexOf(t.id) > -1;
    var c = el("div", { "class": "tool" + (on ? " picked" : ""), role: "group", "aria-label": t.name });
    c.innerHTML = '<span class="ti" aria-hidden="true">' + t.icon + '</span><b>' + esc(t.name) + '</b><p>' + esc(t.what) + '</p><p class="why"><i>Why it helps:</i> ' + esc(t.why) + '</p>' +
      '<div class="ctl"><button type="button" class="try">▶ Try the demo</button><button type="button" class="heart" aria-pressed="' + on + '">' + (on ? "✓ On my site" : "✚ Add to my site") + '</button></div>';
    $(".try", c).onclick = function () { toolDemo(t); };
    $(".heart", c).onclick = function () { var i = S.tools.indexOf(t.id); if (i > -1) S.tools.splice(i, 1); else S.tools.push(t.id); persist(); render({ quiet: true });
      say(i > -1 ? "Took <b>" + esc(t.name) + "</b> off your site. No hard feelings." : "<b>" + esc(t.name) + "</b> is on your site now. Look for the <b>✚ Helper tools</b> tab on the left edge of your site and tap it.", i > -1 ? "talk" : "laugh"); drawTools(); };
    return c; });
  paged(list, items, pg, "tools");
  say("These are simple helpers for Team Justified: apply by text, refer a man, a volunteer list and a share button. <b>▶ Try the demo</b> to play with one, <b>✚ Add</b> to put it on your site.", "point"); }
function toolDemo(t) { var f = el("iframe", { "class": "tooldemo", title: t.name + " demo", src: "tools/helper-tools.html?embed=1&t=" + encodeURIComponent(t.id) }); modal(t.icon + " " + t.name, f); }

/* ---------- Crew tab: the Team Justified crew as an optional corner host; the pick waves from the corner of the site and says a kind line when tapped ---------- */
function drawMascot() { var p = $("#p-mascot"); if (!p) return; p.innerHTML = ""; var M = window.FP_MASCOTS || [], cur = S.mascot || "", c = mascotOf(cur);
  p.appendChild(el("h2", { "class": "h" }, "🔑 Crew<small>" + M.length + " crew members · optional</small>"));
  var now = el("div", { "class": "mz-now" }); now.innerHTML = c ? '<span class="mzsvg">' + window.FP_MASCOT_HTML(c, "wave", "../") + '</span><div><small>On your site right now</small><b>' + esc(c.name) + '</b><span>' + esc(c.line) + '</span></div>'
    : '<span class="mzsvg mz0" aria-hidden="true">＋</span><div><small>No mascot yet</small><b>Pick a crew member</b><span>A mascot is optional. Your pick waves from the corner of the site and says something kind when a visitor taps it.</span></div>';
  p.appendChild(now);
  var list = el("div", { "class": "list mzlist" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var items = M.map(function (m) { var on = m.id === cur;
    var b = el("button", { type: "button", "class": "mz-card" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false" }, '<span class="mzsvg">' + window.FP_MASCOT_HTML(m, "wave", "../") + '</span><b>' + esc(m.name) + '</b><small>' + esc(m.kind) + '</small>' + (on ? '<i>✓ On site</i>' : ''));
    b.onclick = function () { S.mascot = on ? "" : m.id; persist(); render({ quiet: true });
      say(on ? "Took " + esc(m.name) + " off your site. The corner is quiet again." : "<b>" + esc(m.name) + "</b> the " + esc(m.kind.toLowerCase()) + "! " + esc(m.line) + " Look in the bottom corner of your site and tap " + esc(m.name) + " to hear a hello.", on ? "talk" : "laugh"); drawMascot(); };
    return b; });
  var none = el("button", { type: "button", "class": "mz-card" + (!cur ? " on" : ""), "aria-pressed": !cur ? "true" : "false" }, '<span class="mzsvg mz0" aria-hidden="true">∅</span><b>No mascot</b><small>Keep it simple</small>');
  none.onclick = function () { S.mascot = ""; persist(); render({ quiet: true }); say("No mascot. Clean and simple. You can always add one later.", "talk"); drawMascot(); };
  paged(list, items.concat([none]), pg, "mascot");
  say("Want a friendly face on the site? This is the whole Team Justified crew, from me, <b>Keys the House Key</b>, to <b>Gus the Gate</b>, <b>Pops the Bible</b> and <b>Bricks the Brick</b>. It's optional.", "point"); }

/* ---------- Text tab: 32 font sets, headline and body letters picked separately, and a size dial. Pages, never scrolls ---------- */
function famName(stack) { return String(stack).replace(/^'([^']+)'.*$/, "$1"); }
var HEADF = [["", "As built", "inherit"]].concat(Object.keys(MKT.heads || {}).map(function (k) { return [k, famName(MKT.heads[k][1]), MKT.heads[k][1]]; }));
var BODYF = [["", "As built", "inherit"]].concat(Object.keys(MKT.bodies || {}).map(function (k) { return [k, famName(MKT.bodies[k][1]), MKT.bodies[k][1]]; }));
var TSIZES = [[0.92, "Smaller"], [1, "Normal"], [1.12, "Bigger"], [1.25, "Biggest"]];
function fFace(list, id) { var f = list.filter(function (x) { return x[0] === id; })[0]; return f ? f[2] : "inherit"; }
function fName(list, id) { var f = list.filter(function (x) { return x[0] === id; })[0]; return f ? f[1] : id; }
function setText(o, msg) { Object.keys(o).forEach(function (k) { S.st[k] = o[k]; }); persist(); render({ quiet: true, go: shownSlot }); if (msg) say(msg, "point"); drawText(); }
function drawText() { var p = $("#p-text"); p.innerHTML = ""; var h = S.st.head || "", b = S.st.body || "", ts = +S.st.tsize || 1, fs = (MKT.fontsets || {})[S.st.font] || null;
  var hf = h ? fFace(HEADF, h) : fs ? fs.H : "inherit", bf = b ? fFace(BODYF, b) : fs ? fs.B : "inherit";
  p.appendChild(el("h2", { "class": "h" }, "🔤 Letters<small>" + (MKT.fonts || []).length + " sets</small>"));
  var now = el("div", { "class": "tx-now" }); now.innerHTML = '<b style="font-family:' + hf + '">Welcome home.</b><span style="font-family:' + bf + '">Your past does not have to define your future. Men\'s re-entry housing in Indianapolis.</span>'; p.appendChild(now);
  var sz = el("div", { "class": "tx-size" }); TSIZES.forEach(function (t) { var x = el("button", { type: "button", "class": "btn" + (Math.abs(ts - t[0]) < .01 ? " pri" : ""), "aria-pressed": Math.abs(ts - t[0]) < .01 ? "true" : "false" }, '<span style="font-size:' + (t[0] * 100) + '%">A</span> ' + t[1]);
    x.onclick = function () { setText({ tsize: t[0] }, t[0] > 1 ? "Bigger letters are kinder to everybody's eyes, especially on a small or cracked phone screen." : "Got it. Your call."); }; sz.appendChild(x); }); p.appendChild(sz);
  var list = el("div", { "class": "list txlist" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var items = [el("b", { "class": "swh" }, "⭐ Font sets · headline + reading letters")];
  (MKT.fonts || []).forEach(function (f) { var on = S.st.font === f[0] && !h && !b;
    var c = el("button", { type: "button", "class": "tx-card" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false" }, '<b style="font-family:' + f[3][1] + '">' + esc(f[1]) + '</b><span style="font-family:' + f[4][1] + '">' + esc(f[2]) + '</span><small>' + famName(f[3][1]) + " + " + famName(f[4][1]) + '</small>');
    c.onclick = function () { setText({ font: f[0], head: "", body: "" }, "<b>" + esc(f[1]) + ".</b> " + esc(f[2]) + ". One special font for headlines, one plain font for reading. That's the whole trick."); }; items.push(c); });
  items.push(el("b", { "class": "swh" }, "Headline letters only"));
  HEADF.forEach(function (f) { var c = el("button", { type: "button", "class": "tx-card sm" + (f[0] === h ? " on" : "") }, '<b style="font-family:' + f[2] + '">Team Justified</b><small>' + esc(f[1]) + '</small>');
    c.onclick = function () { setText({ head: f[0] }, "<b>" + esc(f[1]) + "</b> for headlines. Headlines can have personality. Reading letters should stay easy."); }; items.push(c); });
  items.push(el("b", { "class": "swh" }, "Reading letters only"));
  BODYF.forEach(function (f) { var c = el("button", { type: "button", "class": "tx-card sm" + (f[0] === b ? " on" : "") }, '<span style="font-family:' + f[2] + '">Together, we can rebuild lives.</span><small>' + esc(f[1]) + '</small>');
    c.onclick = function () { setText({ body: f[0] }, "<b>" + esc(f[1]) + "</b> for reading. Plain and calm, so nobody squints."); }; items.push(c); });
  var rs = el("button", { type: "button", "class": "btn" }, "↺ Back to the letters as built"); rs.onclick = function () { setText({ head: "", body: "", tsize: 1, font: "original" }, "Back to the original letters."); }; items.push(rs);
  paged(list, items, pg, "text"); say(line("slotIntro", "fonts"), "talk"); }

/* ---------- Ask Keys: researched answer bank; anything he can't answer goes to Matthias ---------- */
var ASKSTOP = "a an the i my me you your is are am be to of for on in it its it's do does did can could would should will what how why when where who which this that there here and or so if just about any with get have has was we our us please tell know want need like whats hows gonna wanna im dont till ill id ive thats theres got going be".split(" ");
var ASKSYN = { colour: "color", colours: "colors", cost: "price", costs: "price", pay: "price", money: "price", expensive: "price", charge: "price", fee: "price", fees: "price", website: "site", webpage: "site", web: "site", page: "site", rank: "ranking", ranked: "ranking", search: "google",
  font: "letters", fonts: "letters", typeface: "letters", email: "email", emails: "email", mail: "email", picture: "photo", pictures: "photos", pics: "photos", images: "photos", image: "photo", phone: "phone", mobile: "phone", cell: "phone", iphone: "phone", android: "phone", review: "reviews", stars: "reviews", domain: "address", url: "address", dsuclean: "address", long: "time", weeks: "time", done: "finished", mascots: "mascot" };
function askTok(t) { return String(t).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(function (w) { return w && ASKSTOP.indexOf(w) < 0; }).map(function (w) { w = ASKSYN[w] || w; if (w.length > 5) w = w.replace(/(ing|ed)$/, ""); if (w.length > 3 && /[^s]s$/.test(w)) w = w.slice(0, -1); return w; }); }
var ASKIDX = null;
function askIndex() { if (ASKIDX) return ASKIDX; ASKIDX = (window.ASK_QA || []).map(function (x) { var forms = [x.q].concat((x.k || "").split("|")); return { x: x, forms: forms.map(function (f) { return { raw: f.toLowerCase(), tok: askTok(f) }; }) }; }); return ASKIDX; }
function askMatch(q) { var qt = askTok(q), ql = q.toLowerCase().replace(/[’']/g, ""); if (!qt.length) return [];
  return askIndex().map(function (e) { var best = 0; e.forms.forEach(function (f) { if (!f.tok.length) return; var hit = 0; qt.forEach(function (w) { if (f.tok.indexOf(w) > -1) hit++; else if (w.length > 4 && f.tok.some(function (t) { return t.indexOf(w) === 0 || w.indexOf(t) === 0 && t.length > 4; })) hit += .6; });
      var sc = hit / Math.max(qt.length, f.tok.length * .7); if (f.raw.length > 3 && ql.indexOf(f.raw) > -1) sc += .5 * Math.min(1, f.tok.length / qt.length); if (sc > best) best = sc; }); return { x: e.x, s: best }; })
    .filter(function (r) { return r.s > .25; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4); }
function askSend(q, matched, why) { return api("ask", { q: q, matched: matched || "", why: why || "unknown", mix: S.saved || "" }); }
var ASKST = { topic: null, last: null };
function drawAsk() { var p = $("#p-ask"); if (!p) return; p.innerHTML = "";
  p.appendChild(el("h2", { "class": "h" }, "❓ Ask Keys"));
  var f = el("form", { "class": "ask-f", autocomplete: "off" }); f.innerHTML = '<input type="text" class="ask-in" maxlength="300" placeholder="Type any question about your site…" aria-label="Your question" enterkeyhint="send"><button type="submit" class="btn pri">Ask</button>'; p.appendChild(f);
  p.appendChild(el("p", { "class": "sub ask-tip" }, "Tip: tap the 🎤 on your phone's keyboard to just say it."));
  var out = el("div", { "class": "ask-out", "aria-live": "polite" }); p.appendChild(out);
  var tp = el("div", { "class": "ask-topics" }); p.appendChild(tp);
  f.onsubmit = function (e) { e.preventDefault(); var v = $(".ask-in", f).value.trim(); if (v) askAnswer(v, out); };
  function topics() { tp.innerHTML = ""; tp.appendChild(el("div", { "class": "swh" }, ASKST.topic ? "Questions about this" : "Or tap a topic"));
    var lst = el("div", { "class": "list ask-list" + (ASKST.topic ? "" : " ask-tg") }), pgr = el("div", { "class": "pager" }); tp.appendChild(lst); tp.appendChild(pgr); var items = [];
    if (ASKST.topic) { var bk = el("button", { type: "button", "class": "btn" }, "◀ All topics"); bk.onclick = function () { ASKST.topic = null; topics(); }; items.push(bk);
      (window.ASK_QA || []).filter(function (x) { return x.t === ASKST.topic; }).forEach(function (x) { var b = el("button", { type: "button", "class": "ask-q" }, esc(x.q)); b.onclick = function () { askShow(x, out); }; items.push(b); }); }
    else (window.ASK_TOPICS || []).forEach(function (t) { var n = (window.ASK_QA || []).filter(function (x) { return x.t === t[0]; }).length; var b = el("button", { type: "button", "class": "ask-t" }, esc(t[1]) + " <small>" + n + "</small>"); b.onclick = function () { ASKST.topic = t[0]; topics(); }; items.push(b); });
    paged(lst, items, pgr, ASKST.topic ? "askq-" + ASKST.topic : "askt"); }
  topics(); if (ASKST.last) askShow(ASKST.last, out, true);
  say("Ask me anything about Team Justified's new site: how this board works, applying by text, the crew, Google, the web address, anything. If I don't know, I'll send it to Matthias.", "wave"); }
function askAnswer(q, out) { var r = askMatch(q);
  if (r.length && r[0].s >= .55) { askShow(r[0].x, out, false, r.slice(1, 3)); return; }
  if (r.length) { out.innerHTML = ""; var c = el("div", { "class": "ask-card" }); c.appendChild(el("p", null, "Hmm, did you mean one of these?")); r.slice(0, 3).forEach(function (m) { var b = el("button", { type: "button", "class": "ask-q" }, esc(m.x.q)); b.onclick = function () { askShow(m.x, out); }; c.appendChild(b); });
    var no = el("button", { type: "button", "class": "btn" }, "None of these: ask Matthias"); no.onclick = function () { askUnknown(q, out, r[0].x.q); }; c.appendChild(no); out.appendChild(c); say("Hmm, did you mean one of these? If not, I'll send your question to Matthias.", "point"); return; }
  askUnknown(q, out); }
function askUnknown(q, out, closest) { out.innerHTML = ""; var c = el("div", { "class": "ask-card ask-m" });
  c.innerHTML = '<p><b>Good one!</b> That\'s not in my database yet. We\'ll have to ask Matthias.</p><p class="ask-st">📨 Sending it to Matthias…</p>'; out.appendChild(c);
  say("Good one! That's not in my database yet. We'll have to ask Matthias. I'm sending it to him now.", "talk"); if (VO.on) voPlay("voice/ask_unknown.mp3", null, "Good one! That's not in my database yet. We'll have to ask Matthias. I'm sending it to him now.");
  askSend(q, closest, "unknown").then(function (r) { $(".ask-st", c).innerHTML = r && r.ok ? "✓ Sent to Matthias. He'll get back to you." : "I couldn't send it just now. Please text Matthias your question, or try again in a minute."; }); }
function askShow(x, out, quiet, more) { ASKST.last = x; out.innerHTML = ""; var c = el("div", { "class": "ask-card" });
  c.innerHTML = '<small>You asked</small><b class="ask-qq">' + esc(x.q) + '</b><p>' + esc(x.a) + '</p>'; var row = el("div", { "class": "ask-row" });
  if (x.go && $(x.go)) { var sh = el("button", { type: "button", "class": "btn" }, "👉 Show me"); sh.onclick = function () { askPoint(x.go); }; row.appendChild(sh); }
  if (x.m) { var mm = el("button", { type: "button", "class": "btn pri" }, "📨 Ask Matthias too"); mm.onclick = function () { mm.disabled = true; mm.textContent = "Sending…"; askSend(x.q, x.q, "followup").then(function (r) { mm.textContent = r && r.ok ? "✓ Sent to Matthias" : "Couldn't send. Text Matthias"; }); }; row.appendChild(mm); }
  c.appendChild(row);
  if (more && more.length) { c.appendChild(el("small", { "class": "ask-more" }, "Related:")); more.forEach(function (m) { var b = el("button", { type: "button", "class": "ask-q sm" }, esc(m.x.q)); b.onclick = function () { askShow(m.x, out); }; c.appendChild(b); }); }
  out.appendChild(c);
  if (!quiet) { say(esc(x.a), "talk"); if (VO.on) voPlay("voice/q_" + x.id + ".mp3", null, x.a); } }
function askPoint(sel) { var tg = $(sel); if (!tg) return; tg.classList.add("askglow"); setTimeout(function () { tg.classList.remove("askglow"); }, 3500);
  var f = flyEl(); f.hidden = false; f.classList.remove("gone"); fly({ pose: "point" }, tg, $("#p-ask .ask-card") || $("#p-ask")); setTimeout(function () { if (!CO && !BS) flyHide(); }, 4200); }
/* chooser panel used by Keys steps and the Parts tab */
function chooser(panel, slot, head, after) {
  panel.innerHTML = ""; panel.appendChild(head);
  var list = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }), all = false;
  var more = el("button", { type: "button", "class": "btn more" });
  panel.appendChild(list); panel.appendChild(pg); panel.appendChild(more);
  more.onclick = function () { all = !all; draw(false); if (all) say("Here's every option, best matches first. Page through with the arrows.", "point"); };
  function draw(keep) { var ops = options(slot), top = all ? ops : ops.slice(0, 3);
    more.hidden = ops.length <= 3; more.textContent = all ? "◂ Just Keys' top 3" : "See all " + ops.length + " choices ▸";
    var items = top.map(function (id) { var c = card(slot, id, after); c.__redraw = function () { draw(true); }; return c; });
    paged(list, items, pg, keep ? "ch-" + slot + (all ? "-all" : "") : false); }
  current.redraw = function () { draw(true); }; draw(false);
}


/* ---------- Keys tab: questions, then part by part ---------- */
var QS = [
  { k: "feel", opts: [["calm", "🌅", "Calm & steady", "Quiet, peaceful, easy on the eyes"], ["warm", "🤗", "Warm & welcoming", "Like a handshake at the front door"], ["bold", "🔥", "Bold & full of life", "Second-chance energy, hard to forget"]] },
  { k: "who", opts: [["newcomer", "🚪", "Men coming home", "Men reaching out from inside or just released"], ["family", "👨‍👩‍👧", "Families & case managers", "People reaching out for a man they love or serve"], ["both", "🤝", "Everybody", "Men, families, volunteers and partners"]] },
  { k: "goal", opts: [["visit", "🏠", "Get men applying", "Apply or refer by text, fast"], ["prayer", "🙏", "Faith & mentoring", "Show the faith and accountability behind it"], ["media", "🎬", "Tell the story", "The welcome video and the mission up front"]] }
];
function flickSteps() { return ["intro", "feel", "who", "goal", "shell"].concat(shellSlots(), ["colors", "fonts", "done"]); }
function stepBar(i, n) { var b = el("div", { "class": "steps", "aria-hidden": "true" }); for (var k = 0; k < n; k++) b.appendChild(el("i", { "class": k < i ? "done" : k === i ? "now" : null })); return b; }
function drawGuide() {
  var p = $("#p-flick"), steps = flickSteps(); S.step = Math.min(S.step || 0, steps.length - 1); var st = steps[S.step];
  function go(n) { untry(); S.step = Math.max(0, Math.min(steps.length - 1, n)); persist(); drawGuide(); }
  var nav = el("div", { "class": "row" });
  var back = el("button", { type: "button", "class": "btn" }, "◀ Back"); back.onclick = function () { go(S.step - 1); };
  var skip = el("button", { type: "button", "class": "btn" }, "Skip ▶"); skip.onclick = function () { go(S.step + 1); };
  if (S.step > 0) nav.appendChild(back); nav.appendChild(el("span", { "class": "grow" })); if (st !== "done") nav.appendChild(skip);
  p.innerHTML = ""; p.appendChild(stepBar(S.step, steps.length));
  if (st === "intro") {
    say(line("intro"), "wave");
    p.appendChild(el("h2", { "class": "h" }, "Let's build your site"));
    p.appendChild(el("p", { "class": "sub" }, "Every man walks a different road home, and every visitor likes a different look. That's why this board has so many choices: " + IDS.length + " example designs, " + PALS.length + " color sets, " + (MKT.fonts || []).length + " letter styles and more. Keys asks 3 quick questions, then shows his best 3 picks for each part. ♥ keeps one, 🔥 passes on one. The site rebuilds itself as you go."));
    var row = el("div", { "class": "qopts" });
    var a = el("button", { type: "button" }, '<span>🔑</span><span>Walk me through it<small>3 questions, then the best picks for each part</small></span>'); a.onclick = function () { go(1); };
    var b = el("button", { type: "button" }, '<span>⚡</span><span>Keys, pick for me<small>' + RECS.length + ' whole sites, each with a reason</small></span>'); b.onclick = function () { drawRecs(p); };
    var c = el("button", { type: "button" }, '<span>🧩</span><span>I\'ll mix it myself<small>Every part, every example</small></span>'); c.onclick = function () { tab("parts"); };
    var h = el("button", { type: "button" }, '<span>💡</span><span>Show me how this works<small>2 minutes. I light up every button and explain it, from the very beginning</small></span>'); h.onclick = function () { coach(0); };
    var wb = el("button", { type: "button", id: "wbBtn" }, '<span>🛠️</span><span>Watch Keys build<small>I turn a plain housing site into a welcoming one, step by step</small></span>'); wb.onclick = function () { watchBuild(0); };
    row.classList.add("list"); var ipg = el("div", { "class": "pager" }); p.appendChild(row); p.appendChild(ipg);
    paged(row, [h, wb, b, a, c, el("p", { "class": "sub" }, line("tips"))], ipg, "intro"); return;
  }
  if (st === "feel" || st === "who" || st === "goal") {
    var q = QS.filter(function (x) { return x.k === st; })[0]; say(line("q", st), "point");
    p.appendChild(el("h2", { "class": "h" }, ({ feel: "How should it feel?", who: "Who is the site mostly for?", goal: "What's the site's main job?" })[st]));
    var g = el("div", { "class": "qopts", role: "group" });
    q.opts.forEach(function (o) { var bt = el("button", { type: "button", "aria-pressed": S.answers[st] === o[0] }, "<span>" + o[1] + "</span><span>" + o[2] + "<small>" + o[3] + "</small></span>");
      bt.onclick = function () { S.answers[st] = o[0]; go(S.step + 1); }; g.appendChild(bt); });
    p.appendChild(g); p.appendChild(el("div", { "class": "grow" })); p.appendChild(nav); squeeze(p); return;
  }
  if (st === "colors") { say(line("slotIntro", "colors"), "talk"); colorsUI(p, true); p.appendChild(nav); return; }
  if (st === "fonts") { say(line("slotIntro", "fonts"), "talk");
    p.appendChild(el("h2", { "class": "h" }, SLOTICON.fonts + " Letters, buttons & corners")); var fl = el("div", { "class": "list stgrid" }), fpg = el("div", { "class": "pager" }); p.appendChild(fl); p.appendChild(fpg); paged(fl, styleTiles(["font", "buttons", "corners"]), fpg, "flickstyle");
    var nx = el("button", { type: "button", "class": "btn pri" }, "Looks good ▶"); nx.onclick = function () { go(S.step + 1); }; nav.appendChild(nx); p.appendChild(nav); return; }
  if (st === "done") {
    say("That's the whole site! Look around the preview. When you love it, tap <b>This is the one</b>. Want a second opinion? <b>Share for votes</b>.", "laugh");
    p.appendChild(el("h2", { "class": "h" }, "🎉 Your mix is ready"));
    p.appendChild(summaryList());
    var r2 = el("div", { "class": "row donerow" }); var s1 = el("button", { type: "button", "class": "btn" }, "💬 Share for votes"); s1.onclick = share;
    var s2 = el("button", { type: "button", "class": "btn gold" }, "✓ This is the one"); s2.onclick = finalDlg; r2.appendChild(s1); r2.appendChild(s2); p.appendChild(r2); p.appendChild(nav); squeeze(p); return;
  }
  // a part step
  say(line("slotIntro", st === "shell" ? "shell" : st) || ("Let's pick your " + SLOTNAME[st] + "."), "point");
  var head = el("div"); head.appendChild(el("h2", { "class": "h" }, SLOTICON[st] + " " + esc(SLOTNAME[st]) + "<small>👀 try · ♥ keep · 🔥 burn</small>"));
  var holder = el("div", { "class": "list", style: "flex:1;display:flex;flex-direction:column;gap:8px;min-height:0" });
  p.appendChild(head); p.appendChild(holder); p.appendChild(nav);
  chooser(holder, st, el("span"), function () { setTimeout(function () { say(line("next"), "talk"); go(S.step + 1); }, 700); });
  if (st !== "shell") sendA({ mk: "go", slot: st });
}
function summaryList() {
  var box = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }), wrap = el("div", { style: "flex:1;display:flex;flex-direction:column;gap:8px;min-height:0" });
  var items = [["shell", MAN[S.shell].name]].concat(shellSlots().map(function (k) { var id = partFrom(k); return [k, (MAN[id].sections[k].label || "") + " · " + exNo(id)]; }));
  items.push(["colors", (PALS.filter(function (x) { return x.id === S.palId; })[0] || { name: "Your own colors" }).name]);
  items.push(["fonts", labelOf("font", S.st.font)]);
  items.push(["fx", fxName(S.st.fx)]);
  var fp = window.__flickPick;
  var els = items.map(function (it) { var why = "";
    if (fp && it[0] !== "colors" && it[0] !== "fonts" && it[0] !== "fx") { var id = it[0] === "shell" ? S.shell : partFrom(it[0]), r = F.reason[bestTrait(id)]; why = r ? r[(id.charCodeAt(2) + it[0].length) % r.length] : ""; }
    if (fp && it[0] === "colors") why = "Warm, readable, and it fits the feel you picked.";
    var b = el("button", { type: "button", "class": "slot" }, '<span class="ic">' + SLOTICON[it[0]] + "</span><span><b>" + esc(SLOTNAME[it[0]]) + "</b><small>" + esc(it[1]) + (why ? " · " + esc(why) : "") + '</small></span><span class="go">›</span>');
    b.onclick = function () { if (it[0] === "colors") tab("colors"); else if (it[0] === "fonts") tab("text"); else if (it[0] === "fx") tab("fx"); else openSlot(it[0]); }; return b; });
  wrap.appendChild(box); wrap.appendChild(pg); paged(box, els, pg); return wrap;
}
function labelOf(k, v) { var o = (STYLE_OPTS[k] || []).filter(function (x) { return x[0] === v; })[0]; return o ? o[1] : v; }

/* ---------- Parts tab ---------- */
function drawParts() { var p = $("#p-parts"); p.innerHTML = ""; p.appendChild(el("h2", { "class": "h" }, "🧩 Every part<small>tap one to swap it</small>")); p.appendChild(summaryList()); say(line("tips"), "idle"); }
function openSlot(slot) {
  tab("parts"); var p = $("#p-parts"), head = el("div", { "class": "row" });
  var bk = el("button", { type: "button", "class": "btn" }, "◀ All parts"); bk.onclick = function () { untry(); drawParts(); };
  head.appendChild(bk); head.appendChild(el("h2", { "class": "h grow" }, SLOTICON[slot] + " " + esc(SLOTNAME[slot])));
  p.innerHTML = ""; var holder = el("div", { style: "flex:1;display:flex;flex-direction:column;gap:8px;min-height:0" }); p.appendChild(head); p.appendChild(holder);
  var inner = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }); holder.appendChild(inner); holder.appendChild(pg);
  function draw(keep) { var items = options(slot).map(function (id) { var c = card(slot, id, function () { draw(true); }); c.__redraw = function () { draw(true); }; return c; }); paged(inner, items, pg, keep); }
  current.redraw = function () { draw(true); }; draw(false);
  say(line("slotIntro", slot) || "Pick one.", "point"); if (slot !== "shell") sendA({ mk: "go", slot: slot });
}

/* ---------- colors ---------- */
function lum(h) { var c = h.replace("#", ""); c = c.length === 3 ? c.replace(/./g, "$&$&") : c; return [0, 2, 4].map(function (i) { var v = parseInt(c.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [.2126, .7152, .0722][i]; }, 0); }
function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function hexAdj(h, dl) { var c = h.replace("#", ""), r = parseInt(c.substr(0, 2), 16) / 255, g = parseInt(c.substr(2, 2), 16) / 255, b = parseInt(c.substr(4, 2), 16) / 255;
  var mx = Math.max(r, g, b), mn = Math.min(r, g, b), H = 0, S2 = 0, L = (mx + mn) / 2, d = mx - mn;
  if (d) { S2 = L > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H /= 6; }
  L = Math.max(0, Math.min(1, L + dl)); function f(p, q, t) { if (t < 0) t++; if (t > 1) t--; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
  var q = L < .5 ? L * (1 + S2) : L + S2 - L * S2, p = 2 * L - q, o = S2 ? [f(p, q, H + 1 / 3), f(p, q, H), f(p, q, H - 1 / 3)] : [L, L, L];
  return "#" + o.map(function (v) { return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join(""); }
var palNotes = [];
function guard(pal) { // keeps words readable: white text on bg, main/accent as text on bg
  var notes = [], p = clone(pal);
  var i = 0; while (lum(p.bg) > .045 && i++ < 40) p.bg = hexAdj(p.bg, -.02); if (i > 1) notes.push("background darkened so white words stay readable");
  ["main", "accent"].forEach(function (k) { var j = 0; while (contrast(p[k], p.bg) < 4.5 && j++ < 40) p[k] = hexAdj(p[k], .02); if (j > 1) notes.push((k === "main" ? "main" : "accent") + " color brightened for contrast"); });
  return { pal: p, notes: notes, ratio: Math.min(contrast(p.main, p.bg), contrast(p.accent, p.bg), contrast("#ffffff", p.bg)) };
}
function setPal(id, pal, notes) { S.palId = id; S.st.pal = pal; palNotes = notes || []; showOrig = false; render({ go: shownSlot }); }
function colorsUI(p, inGuide) {
  p.appendChild(el("h2", { "class": "h" }, "🎨 Colors<small>whole site changes live</small>"));
  var sw = [];
  var lastG = null; PALS.forEach(function (x) { if (x.g !== lastG) { lastG = x.g; sw.push(el("b", { "class": "swh", style: "grid-column:1/-1" }, "🎨 " + esc(x.g) + (x.g === "Team Justified" ? " · Team Justified's own look" : ""))); } var b = el("button", { type: "button", "class": "sw" + (S.palId === x.id ? " on" : ""), "aria-pressed": S.palId === x.id }, '<span class="chips">' + x.chips.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + "</span><b>" + esc(x.name) + "</b>");
    b.onclick = function () { var g0 = x.pal ? guard(x.pal) : null; setPal(x.id, g0 ? g0.pal : null, g0 ? g0.notes : []); say(x.id === "original" ? line("original") : line("colorsOK"), "talk"); redrawColors(); }; sw.push(b); });
  var list = el("div", { "class": "list swatches" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var own = el("button", { type: "button", "class": "sw" + (S.palId === "own" ? " on" : "") }, '<span class="chips"><i style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"></i></span><b>🎨 Make my own</b>');
  own.onclick = ownDlg; var lab = el("button", { type: "button", "class": "sw lab" }, '<span class="chips"><i style="background:conic-gradient(#ffc107,#ff5d5d,#c98bff,#00b4ff,#2fd1c5,#5fd897,#ffc107)"></i></span><b>🧪 Keys\' Color Lab</b><small>what goes together, and why</small>'); lab.onclick = colorLab;
  var g = S.st.pal ? guard(S.st.pal) : { ratio: Math.min(contrast("#e8a92c", "#0b1530"), contrast("#f7f0e3", "#0b1530")), notes: [] };
  var meter = el("div", { "class": "meter " + (palNotes.length ? "fix" : "ok") }, (palNotes.length ? "🛠️ I fixed it: " + esc(palNotes.join("; ")) : "✅ Easy to read") + " · contrast " + g.ratio.toFixed(1) + " to 1 (needs 4.5)");
  var orig = el("button", { type: "button", "class": "btn", "aria-pressed": showOrig }, showOrig ? "👁 Showing original · tap to go back" : "👁 Show me the original");
  orig.onclick = function () { showOrig = !showOrig; render({ quiet: true }); if (showOrig) say(line("original"), "point"); redrawColors(); };
  [meter, orig].forEach(function (x) { x.style.gridColumn = "1/-1"; });
  paged(list, [lab, own].concat(sw, [meter, orig]), pg, "colors");
  function ownDlg() {
    var box = el("div", { style: "display:flex;flex-direction:column;gap:10px" }), cur = S.st.pal || { bg: "#0b1530", main: "#e8a92c", accent: "#2f6fe0" };
    box.appendChild(el("p", { "class": "sub" }, "Pick 3 colors. Your site changes as you go. If a color would make words hard to read, I'll nudge it and tell you."));
    var row = el("div", { "class": "own" }), vals = { bg: cur.bg, main: cur.main, accent: cur.accent }, msg = el("div", { "class": "meter ok" }, "✅ Easy to read");
    [["bg", "Background"], ["main", "Main (gold)"], ["accent", "Accent"]].forEach(function (k) { var lab = el("label", null, k[1]); var inp = el("input", { type: "color", value: vals[k[0]], "aria-label": k[1] + " color" });
      inp.addEventListener("input", function () { vals[k[0]] = inp.value; var gg = guard(vals); setPal("own", gg.pal, gg.notes);
        msg.className = "meter " + (gg.notes.length ? "fix" : "ok"); msg.innerHTML = gg.notes.length ? "🛠️ I fixed it: " + esc(gg.notes.join("; ")) : "✅ Easy to read";
        if (gg.notes.length) say(line("colorsFix"), "talk"); }); lab.appendChild(inp); row.appendChild(lab); });
    box.appendChild(row); box.appendChild(msg);
    var done = el("button", { type: "button", "class": "btn pri" }, "Done"); done.onclick = function () { closeModal(); redrawColors(); }; box.appendChild(done);
    modal("Make your own colors", box);
  }
  function redrawColors() { if (inGuide) drawGuide(); else drawColors(); }
}

/* ---------- Keys' Color Lab: a color chart, five matches for any color, and why they work ---------- */
function hsl2hex(h, s, l) { h = ((h % 360) + 360) % 360; s /= 100; l /= 100; var k = function (n) { return (n + h / 30) % 12; }, a = s * Math.min(l, 1 - l), f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); };
  return "#" + [f(0), f(8), f(4)].map(function (x) { return Math.round(x * 255).toString(16).padStart(2, "0"); }).join(""); }
function hex2hue(hex) { var n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return Math.round(h * 60 + 360) % 360; }
var LAB_START = [["#e8a92c", "Team Justified gold"], ["#2f6fe0", "Bright blue"], ["#16264f", "Deep navy"], ["#e53935", "Red"], ["#ff7a3d", "Orange"], ["#ffd23f", "Yellow"], ["#7bd84a", "Lime"], ["#2e9e5b", "Green"],
  ["#22c7b8", "Teal"], ["#3d7bff", "Royal blue"], ["#7c5cff", "Violet"], ["#b05cff", "Purple"], ["#ff4fa3", "Pink"], ["#ff8e8e", "Coral"], ["#8a5a3c", "Brown"], ["#7a8794", "Slate"]];
var LAB_SCHEMES = [["opp", "Opposites", "Colors straight across the color wheel. They make each other pop. Great for a button that grabs attention.", [0, 0, 180]],
  ["nbr", "Neighbors", "Colors side by side on the wheel. Calm and smooth, like a freshly made bed.", [-30, 0, 30]],
  ["tri", "Three-way", "Three colors evenly spaced around the wheel. Lively and fun, but still balanced.", [0, 120, 240]],
  ["mono", "One color, many shades", "Light and dark versions of one color. Simple and classy.", [0, 0, 0]],
  ["split", "Split opposites", "Like opposites, but softer. The pop color is still bright without fighting.", [0, 150, 210]]];
var LAB_PAIRS = [["Navy & gold", "#0b1530", "#f7f0e3", "#e8a92c", "Team Justified's own look. Steady, warm, readable."], ["Navy & bright blue", "#0b1530", "#ffd36b", "#5b8ff0", "Trust plus energy. Clear and hopeful."],
  ["Brick & cream", "#1a100c", "#f3e3c3", "#d0703c", "Warm like a fixed-up house. Solid and welcoming."], ["Royal purple & gold", "#150b22", "#e3c26a", "#a66bdb", "Majesty without shouting."],
  ["Forest & cream", "#0b1b12", "#f2e6c9", "#e3b552", "Green pastures. Calm and natural."], ["Teal & sunshine", "#04171a", "#6fe0cf", "#f4d06f", "Living water. Fresh and hopeful."],
  ["Charcoal & candle", "#141416", "#f3ead6", "#f2b544", "Simple and strong, like a lit candle in a dark room."], ["Plum & blush", "#1c0b22", "#f6d7e3", "#e7a3b9", "Soft and caring."]];
var LAB_LESSONS = [["l1", "60-30-10 rule", "Here's the designer's secret: sixty percent background, thirty percent main color, ten percent pop color. The pop color goes on buttons, so people know where to tap."],
  ["l2", "The pop color", "Your pop color is the loudest one, and it goes on buttons like Apply to live here. If everything is loud, nothing stands out."],
  ["l3", "Warm vs. cool", "Warm colors like gold, orange and red feel friendly and full of life. Cool colors like blue, teal and most purples feel calm and peaceful. Mix one of each and they balance."],
  ["l4", "Easy to read", "Words need strong contrast to be easy to read. I keep backgrounds dark and brighten colors until the words pass the readability standard of four and a half to one."],
  ["l5", "The color wheel", "Colors across from each other on the wheel pop. Colors next to each other feel calm. Three evenly spaced colors feel lively."]];
function labScheme(hue, sc) { var o = sc[3];
  if (sc[0] === "mono") return { bg: hsl2hex(hue, 40, 8), main: hsl2hex(hue, 55, 76), accent: hsl2hex(hue, 95, 56) };
  return { bg: hsl2hex(hue + o[0], 38, 8), main: hsl2hex(hue + o[1], 65, 66), accent: hsl2hex(hue + o[2], 92, 58) }; }
function labCard(name, why, pal, onTry) { var g = guard(pal), r1 = contrast(pal.main, pal.bg), ok = !g.notes.length;
  var c = el("div", { "class": "lab-card" });
  c.innerHTML = '<div class="lab-mock" style="background:' + pal.bg + '"><b style="color:' + pal.main + '">Welcome home.</b><span style="color:#fff">Men\'s re-entry housing · Indianapolis</span><i style="background:' + pal.accent + ';color:' + (contrast("#111111", pal.accent) > contrast("#ffffff", pal.accent) ? "#111" : "#fff") + '">Apply</i></div>' +
    '<div class="lab-meta"><b>' + esc(name) + '</b><small>' + esc(why) + '</small><span class="lab-chips">' + [pal.bg, pal.main, pal.accent].map(function (h, i) { return '<i title="' + ["60% background", "30% main", "10% pop"][i] + '" style="background:' + h + '"></i>'; }).join("") + '<em>60 · 30 · 10</em></span>' +
    '<span class="lab-read ' + (ok ? "ok" : "fix") + '">' + (ok ? "✅ Easy to read · " + r1.toFixed(1) + " to 1" : "🛠️ I'll brighten it so it's easy to read") + '</span></div>';
  var t = el("button", { type: "button", "class": "btn pri" }, "Try on my site"); t.onclick = function () { onTry(g); }; $(".lab-meta", c).appendChild(t); return c; }
function colorLab() { var box = el("div", { "class": "lab" }), sel = S.labHex || "#e8a92c";
  function tryPal(g, name) { setPal("lab", g.pal, g.notes); say("<b>" + esc(name) + "</b> is on your site now. Tap <b>✕</b> to look at it, or keep exploring.", "point"); }
  function draw() { box.innerHTML = "";
    var les = el("div", { "class": "lab-les" }); les.appendChild(el("b", { "class": "swh" }, "📚 Quick lessons (tap one)"));
    LAB_LESSONS.forEach(function (l) { var b = el("button", { type: "button", "class": "ask-t" }, esc(l[1])); b.onclick = function () { $(".lab-said", box).innerHTML = "🔑 " + esc(l[2]); say(esc(l[2]), "talk"); if (VO.on) voPlay("voice/lab_" + l[0] + ".mp3", null, l[2]); }; les.appendChild(b); });
    box.appendChild(les); box.appendChild(el("p", { "class": "lab-said" }, "🔑 Tap any color below and I'll show you five ways to match it, and why each one works."));
    box.appendChild(el("b", { "class": "swh" }, "🎨 Pick a starting color"));
    var st = el("div", { "class": "lab-start" }); LAB_START.forEach(function (c) { var b = el("button", { type: "button", "class": "lab-dot" + (c[0] === sel ? " on" : ""), "aria-label": c[1], title: c[1] }, '<i style="background:' + c[0] + '"></i><small>' + esc(c[1]) + '</small>');
      b.onclick = function () { sel = c[0]; S.labHex = sel; draw(); say("Here are five ways to match <b>" + esc(c[1]) + "</b>. Each card shows the 60-30-10 split and whether words will be easy to read.", "point"); }; st.appendChild(b); });
    var pk = el("label", { "class": "lab-dot any" }, '<input type="color" value="' + sel + '" aria-label="Any color"><small>Any color</small>'); $("input", pk).addEventListener("change", function (e) { sel = e.target.value; S.labHex = sel; draw(); }); st.appendChild(pk); box.appendChild(st);
    var hue = hex2hue(sel); box.appendChild(el("b", { "class": "swh" }, "✨ Five matches for your color"));
    var gr = el("div", { "class": "lab-grid" }); LAB_SCHEMES.forEach(function (sc) { gr.appendChild(labCard(sc[1], sc[2], labScheme(hue, sc), function (g) { tryPal(g, sc[1]); })); }); box.appendChild(gr);
    box.appendChild(el("b", { "class": "swh" }, "🏆 Proven pairs designers love"));
    var pp = el("div", { "class": "lab-grid" }); LAB_PAIRS.forEach(function (q) { pp.appendChild(labCard(q[0], q[4], { bg: q[1], main: q[2], accent: q[3] }, function (g) { tryPal(g, q[0]); })); }); box.appendChild(pp); }
  draw(); modal("🧪 Keys' Color Lab", box); say("Welcome to my Color Lab! Tap any color and I'll show you five ways to match it, and why each one works.", "wave"); if (VO.on) voPlay("voice/lab_intro.mp3", null, "Welcome to my Color Lab! Tap any color and I'll show you five ways to match it, and why each one works."); }
function drawColors() { var p = $("#p-colors"); p.innerHTML = ""; colorsUI(p, false); }

/* ---------- style ---------- */
function segUI(k) { var box = el("div", { "class": "seg" }); box.appendChild(el("b", null, STYLE_LABEL[k])); var row = el("div", { role: "group", "aria-label": STYLE_LABEL[k] });
  STYLE_OPTS[k].forEach(function (o) { var b = el("button", { type: "button", "aria-pressed": S.st[k] === o[0] }, o[1]); b.onclick = function () { S.st[k] = o[0]; render({ go: shownSlot, quiet: true }); $$("button", row).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }; row.appendChild(b); });
  box.appendChild(row); return box; }
/* style grid: every option is its own small tile with a preview, headers between groups, and the list pages (never scrolls) */
var STYLE_NOTE = { buttons: "how every button is shaped and lit", corners: "how round every card and photo is", motion: "how things move", icons: "how the little pictures look", font: "headline + reading letters" };
function cornerPrev(c) { var r = 7; if (!c || c[0] === "original") return "border-radius:7px"; if (c[3]) return "border-radius:" + c[3].map(function (k) { return Math.round(r * k) + "px"; }).join(" "); return "border-radius:" + Math.round(r * c[2]) + "px"; }
function styleTiles(keys, keyName) { var items = [], corn = {}; (MKT.corners || []).forEach(function (c) { corn[c[0]] = c; });
  keys.forEach(function (k) { items.push(el("b", { "class": "swh", style: "grid-column:1/-1" }, esc(STYLE_LABEL[k]) + " <small>" + STYLE_OPTS[k].length + " · " + STYLE_NOTE[k] + "</small>"));
    STYLE_OPTS[k].forEach(function (o) { var on = S.st[k] === o[0] || (!S.st[k] && o[0] === "original");
      var pv = k === "corners" ? '<i class="stp" style="' + cornerPrev(corn[o[0]]) + '"></i>' : k === "buttons" ? '<i class="stp stb sb-' + o[0] + '">Apply</i>' : k === "icons" ? '<i class="stp sti si-' + o[0] + '">🔑</i>' : k === "motion" ? '<i class="stp stm sm-' + o[0] + '"></i>' : "";
      var b = el("button", { type: "button", "class": "st-tile" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false" }, pv + "<span>" + esc(o[1]) + "</span>");
      b.onclick = function () { S.st[k] = o[0]; if (k === "font") { S.st.head = ""; S.st.body = ""; } persist(); render({ go: shownSlot, quiet: true }); var par = b.parentNode; if (par) [].forEach.call(par.querySelectorAll(".st-tile"), function (x) { if (x.__k === k) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); } });
        say("<b>" + esc(STYLE_LABEL[k]) + ": " + esc(o[1]) + ".</b> Look at the site. It changed everywhere at once.", "point"); };
      b.__k = k; items.push(b); }); });
  return items; }
function drawStyle() { var p = $("#p-style"); p.innerHTML = ""; p.appendChild(el("h2", { "class": "h" }, "✨ Style<small>applies to every part</small>"));
  var list = el("div", { "class": "list stgrid" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var tx = el("button", { type: "button", "class": "btn", style: "grid-column:1/-1" }, "🔤 Letters have their own tab: " + (MKT.fonts || []).length + " font sets ›"); tx.onclick = function () { tab("text"); };
  paged(list, [tx].concat(styleTiles(["buttons", "corners", "motion", "icons"])), pg, "style"); say("Buttons, corners, motion and icons. " + (STYLE_OPTS.buttons.length + STYLE_OPTS.corners.length + STYLE_OPTS.motion.length + STYLE_OPTS.icons.length) + " ways to dress the same site. Tap one and watch the whole site change.", "talk"); }

/* ---------- Effects tab (Nov 8 2026): the moving background behind the whole site, from assets/fp-fx.js ----------
   The list comes from the live preview (FPFX.list) when it's there; this copy is the fallback so the tab never comes up empty.
   Picking one sets S.st.fx: it rides along in the mix code, the share link and the final send to Matthias. */
var FX_FALLBACK = [
  { id: "chains", name: "Chains to wings", verse: "2 Corinthians 5:17", desc: "Broken chain links drift up and turn into birds in flight, set free." },
  { id: "keys", name: "Brass keys", desc: "Little brass house keys drifting up through warm light." },
  { id: "sunrise", name: "Sunrise through the gate", desc: "Soft gold rays rising from below, with floating light." },
  { id: "leaves", name: "Falling leaves", desc: "Autumn leaves tumbling on a soft breeze, a season of change." },
  { id: "fire", name: "Tongues of fire", verse: "Acts 2:3", spirit: true, desc: "Small flames resting over the room." },
  { id: "wind", name: "Rushing mighty wind", verse: "Acts 2:2", spirit: true, desc: "Soft streaks of light sweeping through the page." },
  { id: "glory", name: "Glory light", verse: "2 Chronicles 5:14", spirit: true, desc: "Slow rays of light turning from above, the glory filling the house." },
  { id: "water", name: "Living water", verse: "John 7:38", spirit: true, desc: "Gentle light moving like sunlight through water." },
  { id: "oil", name: "Anointing oil", verse: "Psalm 23:5", spirit: true, desc: "Slow golden drops with a quiet shimmer." },
  { id: "embers", name: "Candle embers", verse: "Psalm 141:2", desc: "Embers rising like prayers going up." },
  { id: "stars", name: "Night sky", verse: "Genesis 15:5", desc: "A sky full of stars. Count them, if you can." },
  { id: "snow", name: "Quiet snow", verse: "Psalm 51:7", desc: "Soft snowfall, washed whiter than snow." },
  { id: "petals", name: "Rose petals", desc: "Rose petals drifting down, a welcome for every man coming home." },
  { id: "rain", name: "Showers of blessing", verse: "Ezekiel 34:26", desc: "A gentle rain, landing softly." },
  { id: "wheat", name: "Harvest field", verse: "John 4:35", desc: "A field of wheat swaying along the bottom of the page." },
  { id: "motes", name: "Warm light motes", desc: "Warm motes of light drifting upward, the default glow." }];
var FX_ICON = { chains: "⛓️", keys: "🔑", sunrise: "🌅", leaves: "🍂", fire: "🔥", wind: "🌬️", glory: "✨", water: "💧", oil: "🏺", embers: "🕯️", stars: "⭐", snow: "❄️", petals: "🌹", rain: "🌧️", wheat: "🌾", motes: "🌟" };
/* Team Justified edition: only the effects listed in FX_ICON are offered (anything else from the live preview's list is left out) */
var FX_DESC = { wind: "Soft streaks of light sweeping through the page.", fire: "Small flames resting over the room.", petals: "Rose petals drifting down, a welcome for every man coming home." };
function fxOK(id) { return Object.prototype.hasOwnProperty.call(FX_ICON, id); }
function fxClean(L) { return L.filter(function (x) { return x && fxOK(x.id); }).map(function (x) { return FX_DESC[x.id] ? Object.assign({}, x, { desc: FX_DESC[x.id] }) : x; }); }
function fxList() { var L = null; try { L = fA.contentWindow.FPFX && fA.contentWindow.FPFX.list; } catch (e) {} return fxClean((L && L.length) ? L : FX_FALLBACK); }
function fxOf(id) { return id ? fxList().concat(FX_FALLBACK).filter(function (x) { return x.id === id; })[0] || null : null; }
function fxName(id) { var f = fxOf(id); return f ? f.name : "As built (each example's own)"; }
/* switch the effect in the live preview right away (mixkit inside the design does the same from the mix code, so a fresh load keeps it) */
function fxApply(tries) { var w = null; try { w = fA.contentWindow; } catch (e) {} if (!w || !w.document || !w.document.body) return;
  var want = S.st.fx || "", F = w.FPFX; if (want && !fxOK(want)) { want = ""; S.st.fx = ""; }
  if (!want) return;                                   /* "as built": mixkit puts each design's own effect back */
  if (F && F.set) { if (!F.get || F.get() !== want) F.set(want); var cv = w.document.getElementById("fp-fx"); if (cv) cv.style.display = ""; return; }
  if (!w.document.querySelector('script[src*="fp-fx.js"]')) { var sc = w.document.createElement("script"); sc.setAttribute("data-mk", "1"); sc.setAttribute("data-fx", want); sc.src = "assets/fp-fx.js?v=1"; w.document.body.appendChild(sc); }
  if ((tries || 0) < 12) setTimeout(function () { fxApply((tries || 0) + 1); }, 250); }
function drawFx() { var p = $("#p-fx"); if (!p) return; p.innerHTML = ""; var L = fxList(), cur = S.st.fx || "", c = fxOf(cur);
  p.appendChild(el("h2", { "class": "h" }, "🌟 Effects<small>" + L.length + " moving backgrounds</small>"));
  var now = el("div", { "class": "fx-now", title: c ? c.desc || "" : "" }); now.innerHTML = '<span class="fx-ic" aria-hidden="true">' + (c ? FX_ICON[c.id] || "✨" : "🏠") + '</span><div><small>On your site now</small><b>' + esc(c ? c.name : "As built (each example's own)") + (c && c.verse ? ' <em>' + esc(c.verse) + '</em>' : '') + '</b></div>';
  p.appendChild(now);
  var list = el("div", { "class": "list fxgrid" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  function tile(f) { var id = f ? f.id : "", on = id === cur;
    var b = el("button", { type: "button", "class": "fx-tile" + (on ? " on" : "") + (f && f.spirit ? " sp" : ""), "aria-pressed": on ? "true" : "false", title: f ? (f.desc || "") : "Each example's own background" },
      '<span class="fx-ic" aria-hidden="true">' + (f ? FX_ICON[f.id] || "✨" : "🏠") + '</span><span class="fx-t"><b>' + esc(f ? f.name : "As built") + '</b><small>' + (f ? (f.verse ? esc(f.verse) : "&nbsp;") + (f.spirit ? ' · <i>Spirit</i>' : "") : "each example's own") + '</small></span>');
    b.onclick = function () { S.st.fx = id; persist(); render({ quiet: true }); fxApply(0);
      say(f ? "<b>" + esc(f.name) + "</b>" + (f.verse ? " <i>(" + esc(f.verse) + ")</i>" : "") + ". " + esc(f.desc || "") + "" : "Back to each example's own background.", f && f.spirit ? "talk" : "point");
      drawFx(); };
    return b; }
  paged(list, [tile(null)].concat(L.map(tile)), pg, "fx");
  if (!cur) say("A soft moving background behind the whole site. The ones marked <b>Spirit</b> each come with their verse. Try <b>Chains to wings</b> or <b>Brass keys</b>.", "point"); }

/* ---------- saving, sharing, votes, final ---------- */
function api(a, body, q) { return fetch("api.php?a=" + a + (q || ""), body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: "network" }; }); }
function summaryText() { var L = ["TEAM JUSTIFIED VISION BOARD", "Whole-page style: " + MAN[S.shell].name + " (" + exNo(S.shell) + ")"];
  shellSlots().forEach(function (k) { var id = partFrom(k); L.push(SLOTNAME[k] + ": " + (MAN[id].sections[k].label || "") + " (" + exNo(id) + ")"); });
  L.push("Colors: " + ((PALS.filter(function (x) { return x.id === S.palId; })[0] || { name: "their own" }).name) + (S.st.pal ? " " + JSON.stringify(S.st.pal) : ""));
  ["font", "buttons", "corners", "motion", "icons"].forEach(function (k) { L.push(STYLE_LABEL[k] + ": " + labelOf(k, S.st[k])); });
  if (S.st.head || S.st.body) L.push("Letters picked separately: headline " + (S.st.head || "as built") + ", reading " + (S.st.body || "as built"));
  if (+S.st.tsize && +S.st.tsize !== 1) L.push("Text size: " + S.st.tsize);
  L.push("Background effect: " + fxName(S.st.fx) + (S.st.fx ? " (" + S.st.fx + ")" : ""));
  var mz = mascotOf(S.mascot); L.push("Mascot: " + (mz ? mz.name + " (" + mz.kind + ")" : "none"));
  L.push("Helper tools: " + ((S.tools || []).length ? S.tools.map(function (id) { var t = (window.FP_TOOLS || []).filter(function (x) { return x.id === id; })[0]; return t ? t.name : id; }).join(", ") : "none picked"));
  if (Object.keys(S.answers).length) L.push("Their answers: " + JSON.stringify(S.answers));
  return L.join("\n"); }
function save() { return api("save", { mix: pack() }).then(function (r) { if (r.ok) { S.saved = r.id; persist(); } return r; }); }
function shareURL(id) { return location.origin + location.pathname + "?m=" + id + "&v=1"; }
function modal(title, body) { $("#mTitle").textContent = title; var b = $("#mBody"); b.innerHTML = ""; if (typeof body === "string") b.innerHTML = body; else b.appendChild(body); $("#modal").hidden = false; setTimeout(function () { var f = $("#mBody button,#mBody input,#mBody textarea"); (f || $("#mClose")).focus(); }, 30); }
function closeModal() { $("#modal").hidden = true; }
$("#mClose").onclick = closeModal; $("#modal").addEventListener("click", function (e) { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#modal").hidden) closeModal(); });
function share() {
  say(line("share"), "point"); modal("Share for votes", "<p class='sub'>Saving your mix…</p>");
  save().then(function (r) {
    if (!r.ok) { modal("Share for votes", "<p class='sub'>Couldn't save right now (" + esc(r.error || "") + "). Check your connection and try again.</p>"); return; }
    var u = shareURL(r.id), box = el("div", { style: "display:flex;flex-direction:column;gap:10px" });
    box.innerHTML = "<p class='sub'>Text this link to volunteers, mentors, partner churches, anyone you trust. They'll see the mix and can tap ♥ or suggest a change. Votes show up in the <b>Votes</b> tab.</p>";
    var lb = el("div", { "class": "linkbox" }), inp = el("input", { type: "text", readonly: "", value: u, "aria-label": "Share link" }), cp = el("button", { type: "button", "class": "btn pri" }, "Copy");
    cp.onclick = function () { inp.select(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { cp.textContent = "Copied ✓"; }, function () { document.execCommand("copy"); cp.textContent = "Copied ✓"; }); };
    lb.appendChild(inp); lb.appendChild(cp); box.appendChild(lb);
    var row = el("div", { "class": "row" }); row.appendChild(el("a", { "class": "btn", href: "sms:?&body=" + encodeURIComponent("Help pick the new Team Justified Ministries website! Tap to see it and vote: " + u) }, "📱 Text it"));
    if (navigator.share) { var sh = el("button", { type: "button", "class": "btn" }, "↗ Share…"); sh.onclick = function () { navigator.share({ title: "Team Justified's Vision Board", url: u }).catch(function () {}); }; row.appendChild(sh); }
    box.appendChild(row); modal("Share for votes", box); drawVotes();
  });
}
function drawVotes() {
  var p = $("#p-votes"); if (p.hidden) return; p.innerHTML = ""; p.appendChild(el("h2", { "class": "h" }, "🗳️ Votes"));
  if (!S.saved) { p.appendChild(el("p", { "class": "sub" }, "No votes yet. Tap <b>Share for votes</b> to get a link you can text to people you trust.")); var b = el("button", { type: "button", "class": "btn pri" }, "💬 Share for votes"); b.onclick = share; p.appendChild(b); return; }
  var t = el("div", { "class": "tally" }, "<div><b>…</b>♥ love it</div><div><b>…</b>✏️ change something</div>"); p.appendChild(t);
  var list = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var again = el("button", { type: "button", "class": "btn" }, "↻ Refresh · link: " + S.saved); again.onclick = drawVotes; p.appendChild(again);
  api("votes", null, "&id=" + S.saved).then(function (r) { if (!r.ok) { t.innerHTML = "<div>Couldn't load votes right now.</div>"; return; }
    t.innerHTML = "<div><b>" + r.love + "</b>♥ love it</div><div><b>" + r.change + "</b>✏️ change something</div>";
    paged(list, (r.notes || []).map(function (n) { return el("div", { "class": "note" }, (n.love ? "♥ " : "✏️ ") + (n.part ? "<b>" + esc(SLOTNAME[n.part] || n.part) + ":</b> " : "") + esc(n.note) + " <small>— " + esc(n.name || "someone") + "</small>"); }), pg); });
}
function finalDlg() {
  say(line("final"), "talk"); var box = el("div", { style: "display:flex;flex-direction:column;gap:10px" });
  box.innerHTML = "<p class='sub'>This saves the mix and sends it to Matthias Love at Creative Dawn, so he can build the real Team Justified site. Nothing goes out to the public. You can still change things afterward.</p>";
  var ta = el("textarea", { rows: "3", placeholder: "Anything you want Matthias to know? (optional)", "aria-label": "Note to Matthias" }); box.appendChild(ta);
  box.appendChild(el("p", { "class": "sendoff" }, "“Together, we can rebuild lives.”<small>— Team Justified Ministries</small>"));
  var go = el("button", { type: "button", "class": "btn gold" }, "✓ Send my mix"); box.appendChild(go);
  go.onclick = function () { go.disabled = true; go.textContent = "Sending…";
    save().then(function (r) { if (!r.ok) throw r; return api("final", { id: r.id, note: ta.value, summary: summaryText() }); }).then(function (r) {
      if (!r || !r.ok) throw r; say(line("done"), "laugh"); dust();
      modal("Sent! 🎉", "<p class='sub'>The mix is saved and on its way to Matthias at Creative Dawn" + (r.mailed ? "" : ". It's saved, but the email didn't go out, so please also text Matthias") + ".</p><p class='sendoff'>“Together, we can rebuild lives.”<small>— Team Justified Ministries</small></p><p class='sub'>Your mix's link: <a href='" + esc(location.pathname + "?m=" + S.saved) + "'>open my saved mix</a></p>");
    }).catch(function () { go.disabled = false; go.textContent = "✓ Send my mix"; var er = $(".senderr", box); if (!er) { er = el("p", { "class": "sub senderr" }); box.appendChild(er); } er.innerHTML = "Couldn't send right now. Check your connection and try again, or text Matthias."; }); };
  modal("This is the one?", box);
}

/* ---------- Keys, pick for me ---------- */
/* ---------- recommended mixes: whole Team Justified sites Keys put together from the 21 examples (any example not built yet is skipped) ---------- */
var RECS = [
  { id: "r1", name: "Welcome home", tag: "Keys' favorite", why: "The bento tiles with the talking Team Justified crew as the menu, in Navy & Gold. Warm, easy, and every page is one tap away.", shell: "c00", parts: {}, palId: "original", font: "sanctuary", fx: "chains" },
  { id: "r2", name: "Light through the window", tag: "Hopeful", why: "The glass window leads, with the bento's coming-home steps for men reaching out. Bright blue glass and classic letters.", shell: "c01", parts: { why: "c00" }, palId: "tjbright", font: "hymnal", fx: "sunrise" },
  { id: "r3", name: "First call", tag: "For men coming home", why: "Built for a man reaching out for the first time: who we serve first, plain answers to nervous questions, and Apply by text.", shell: "c00", parts: { faq: "c01", quote: "c00" }, palId: "white", font: "welcome", fx: "keys" },
  { id: "r4", name: "Porch light on", tag: "Apply first", why: "Apply and Refer front and center, because a text is the fastest way to a room. Warm lamp colors, quiet motion.", shell: "c06", parts: { quote: "c00" }, palId: "tjporch", font: "oldbook", fx: "embers" },
  { id: "r5", name: "Second-chance fire", tag: "Full of life", why: "Bold flame colors and tall headlines for a ministry that doesn't quit on anybody. Big energy without being loud.", shell: "c11", parts: { reviews: "c00" }, palId: "pentecost", font: "announce", fx: "fire" },
  { id: "r6", name: "Family can call", tag: "For families", why: "Friendly letters, Refer a man up front, and the photo viewer so families can see where he'll live.", shell: "c16", parts: { gallery: "c00" }, palId: "goldhour", font: "family", fx: "leaves" },
  { id: "r7", name: "Living water", tag: "Calm & fresh", why: "River teal and gold, gentle motion, and the about tabs that explain 2 Corinthians 5:17 simply.", shell: "c01", parts: { about: "c00" }, palId: "baptism", font: "story", fx: "water" },
  { id: "r8", name: "See it first", tag: "Video first", why: "For folks who check things out quietly online first: the welcome video big, then the story behind it.", shell: "c00", parts: { extra: "c01" }, palId: "nightsky", font: "modern", fx: "stars" },
  { id: "r9", name: "Royal welcome", tag: "Dignified", why: "Royal purple and gold with engraved capitals. Every man treated like he matters, still easy on a phone.", shell: "c06", parts: { why: "c00" }, palId: "robe", font: "chapel", fx: "glory" },
  { id: "r10", name: "Old rugged cross", tag: "Traditional", why: "Walnut, brass and book-page letters. Comfortable for older volunteers, inviting for everybody.", shell: "c11", parts: { about: "c01" }, palId: "pew", font: "pulpit" },
  { id: "r11", name: "Green pastures", tag: "Peaceful", why: "Soft greens and cream, slow and peaceful motion, and the story spotlight to let stories breathe.", shell: "c16", parts: { reviews: "c00" }, palId: "pastures", font: "quiet" },
  { id: "r12", name: "Harbor", tag: "Call fast", why: "Call and text never more than a tap away, in harbor navy and gold.", shell: "c00", parts: { areas: "c01" }, palId: "harbor", font: "steady" },
  { id: "r13", name: "Fixed-up house", tag: "Homey", why: "Brick, timber and a handwritten touch. Feels like a house somebody cared enough to fix.", shell: "c01", parts: { contact: "c00" }, palId: "timber", font: "note" },
  { id: "r14", name: "Game night", tag: "Bold & young", why: "Tall headlines, bright colors and lively motion, still clean enough for a case manager to trust.", shell: "c11", parts: { services: "c00" }, palId: "lights", font: "youth" },
  { id: "r15", name: "Morning light", tag: "Fresh start", why: "Morning colors, a soft hello font, and the apply form ready to go. Mercies are new every morning.", shell: "c06", parts: { faq: "c00" }, palId: "morning", font: "hello", fx: "sunrise" },
  { id: "r16", name: "Bread of life", tag: "Homey", why: "Warm bread-and-wheat colors with storyteller letters. Feels like a cookout in the backyard.", shell: "c16", parts: { why: "c01" }, palId: "bread", font: "storyteller" },
  { id: "r17", name: "Night watch", tag: "Quiet strength", why: "Steel and candle gold, crisp corners and calm motion. Steady and trustworthy.", shell: "c00", parts: { reviews: "c01" }, palId: "watch", font: "plain", fx: "keys" },
  { id: "r18", name: "New Jerusalem", tag: "Heavenly", why: "Gold, sky and violet, glowing headlines and halo buttons. All things are become new.", shell: "c01", parts: { gallery: "c00" }, palId: "jerusalem", font: "cathedral" },
  { id: "r19", name: "Chains to wings", tag: "Set free", why: "Deep night and gold with broken chains turning into birds behind every page. Hope, not judgment.", shell: "c06", parts: { services: "c00" }, palId: "vigil", font: "boutique", fx: "chains" },
  { id: "r20", name: "Justified", tag: "Their own words", why: "\"Your past does not have to define your future,\" in navy and gold. Confident, warm and ready for the next man coming home.", shell: "c11", parts: { quote: "c00", why: "c00" }, palId: "original", font: "foundation", fx: "chains" }
].filter(function (r) { return MAN[r.shell]; });
function applyRec(r) {
  S.shell = r.shell; S.parts = {};
  Object.keys(r.parts).forEach(function (k) { if ((MAN[r.shell].sections || {})[k] && MAN[r.parts[k]] && (MAN[r.parts[k]].sections || {})[k]) S.parts[k] = r.parts[k]; });
  var pal = PALS.filter(function (x) { return x.id === r.palId; })[0]; S.palId = pal ? pal.id : "original"; S.st.pal = pal && pal.pal ? guard(pal.pal).pal : null; palNotes = [];
  S.st.font = r.font || "original"; S.st.head = ""; S.st.body = ""; S.st.fx = r.fx || ""; render({ reload: true }); live("Loaded the " + r.name + " mix");
}
function drawRecs(p) {
  p.innerHTML = ""; var head = el("div", { "class": "row" });
  var bk = el("button", { type: "button", "class": "btn" }, "◀ Back"); bk.onclick = function () { S.step = 0; drawGuide(); };
  head.appendChild(bk); head.appendChild(el("h2", { "class": "h grow" }, "🔑 Keys' " + RECS.length + " picks")); p.appendChild(head);
  p.appendChild(el("p", { "class": "sub" }, RECS.length + " whole sites I built from the examples, each with a reason. Tap Big view tour to see one full size while I walk you through every part."));
  var list = el("div", { "class": "list" }), pg = el("div", { "class": "pager" }); p.appendChild(list); p.appendChild(pg);
  var items = RECS.map(function (r) {
    var parts = Object.keys(r.parts).map(function (k) { return SLOTNAME[k] + " from " + MAN[r.parts[k]].name; }).join(" · ");
    var c = el("div", { "class": "choice" + (S.shell === r.shell && S.palId === r.palId ? " picked" : "") });
    c.innerHTML = '<img alt="" loading="lazy" src="thumbs/' + r.shell + '.jpg" onerror="this.outerHTML=\'<span class=thph>' + r.shell.slice(1) + '</span>\'"><b>' + esc(r.name) + '</b><span class="from">' + esc(r.tag) + " · built on " + esc(MAN[r.shell].name) + "</span><p>" + esc(r.why) + (parts ? " <i>(" + esc(parts) + ")</i>" : "") + '</p><div class="ctl"><button type="button" class="try">👀 Show me</button><button type="button" class="tourb">⤢ Big view tour</button><button type="button" class="heart">♥ Start from this</button></div>';
    $(".try", c).onclick = function () { applyRec(r); say("<b>" + esc(r.name) + ".</b> " + esc(r.why) + " <b>Tip:</b> tap <b>⤢ Big view tour</b> and I'll walk you through every part full size.", "point"); };
    $(".tourb", c).onclick = function () { applyRec(r); setTimeout(function () { bigTour(0, r); }, 900); };
    $(".heart", c).onclick = function () { applyRec(r); S.hearts[r.shell] = (S.hearts[r.shell] || 0) + 1; say("Good pick! It's your starting point now. Change any part in the <b>Parts</b> tab, or tap <b>This is the one</b> when it's right.", "laugh"); tab("parts"); };
    return c; });
  paged(list, items, pg, "recs"); say("Here are " + RECS.length + " whole sites I built from the examples, each with a reason. Best way to judge one: tap <b>⤢ Big view tour</b>. I'll show it full size and walk you through every part.", "wave");
}
/* ---------- Big view tour: the site full size, Keys walks her through every part ---------- */
var TOUR = null;
function tourSteps() { return ["shell"].concat(shellSlots()); }
function bigTour(i, rec) {
  untry(); document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30);
  var steps = tourSteps(); i = Math.max(0, Math.min(steps.length - 1, i || 0)); TOUR = { i: i, rec: rec || TOUR && TOUR.rec };
  var box = $("#tour"); if (!box) { box = el("div", { id: "tour", "class": "tour", role: "dialog", "aria-label": "Keys' tour of your site" }); $("#stage").appendChild(box); }
  var k = steps[i], id = k === "shell" ? S.shell : partFrom(k), m = MAN[id], sec = k === "shell" ? null : m.sections[k];
  var title = k === "shell" ? "How people get around: " + m.name : SLOTNAME[k] + ": " + (sec.label || "");
  var what = k === "shell" ? (m.shellWhat || "") : (sec.what || "");
  var intro = "";
  if (k === "shell" && TOUR.rec) { what = TOUR.rec.why; title = TOUR.rec.name; }
  if (what.length > 190) what = what.slice(0, what.lastIndexOf(" ", 185)) + "…";
  box.innerHTML = '<img class="tcam" src="' + SH_TALK + '" alt=""><div class="tbody"><small>Part ' + (i + 1) + " of " + steps.length + (k === "shell" ? "" : " · from " + exNo(id) + " · " + esc(m.name)) + '</small><b class="tt">' + esc(title) + '</b><p>' + intro + esc(what) + (k === "shell" ? " Tap around the page, then hit Next." : " It's on screen now. Tap around it.") + '</p><div class="tctl"><button type="button" class="btn tprev">◀</button><button type="button" class="btn tchg">✏️ Change this part</button><button type="button" class="btn pri tnext">' + (i === steps.length - 1 ? "Done ✓" : "Next part ▶") + '</button><button type="button" class="btn tx" aria-label="End tour">✕</button></div></div>';
  $(".tprev", box).disabled = i === 0;
  $(".tprev", box).onclick = function () { bigTour(i - 1); };
  $(".tnext", box).onclick = function () { if (i === steps.length - 1) { endTour(); tab("flick"); say("That's the whole site! Love it? Tap <b>This is the one</b>. Want to swap a part? Open <b>Parts</b>. Want another? Try a different one of my picks.", "laugh"); } else bigTour(i + 1); };
  $(".tchg", box).onclick = function () { endTour(); if (k === "shell") openSlot("shell"); else openSlot(k); };
  $(".tx", box).onclick = endTour;
  if (k !== "shell") sendA({ mk: "go", slot: k }); else sendA({ mk: "go", slot: "home" });
  live(title);
}
function endTour() { document.body.classList.remove("dock"); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {}); TOUR = null; var b = $("#tour"); if (b) b.remove(); document.body.classList.remove("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30); }
document.addEventListener("keydown", function (e) { if (!$("#tour")) return; if (e.key === "Escape") endTour(); if (e.key === "ArrowRight") $("#tour .tnext").click(); if (e.key === "ArrowLeft" && !$("#tour .tprev").disabled) $("#tour .tprev").click(); });
function pickForMe() {
  if (!S.answers.feel) S.answers = { feel: "warm", who: "both", goal: "visit" };
  var shells = options("shell"); S.shell = shells[0]; S.parts = {}; var used = {}; used[S.shell] = 1;
  shellSlots().forEach(function (k) { var ops = options(k).sort(function (a, b) { return (score(b, k) - (used[b] || 0) * .9) - (score(a, k) - (used[a] || 0) * .9); }); var id = ops[0] || S.shell; if (id !== S.shell) S.parts[k] = id; used[id] = (used[id] || 0) + 1; });
  var palBy = { calm: "still", warm: "original", bold: "pentecost" }, fontBy = { calm: "sanctuary", warm: "hymnal", bold: "announce" };
  var pal = PALS.filter(function (x) { return x.id === palBy[S.answers.feel]; })[0] || PALS[0]; S.palId = pal.id; S.st.pal = pal.pal ? guard(pal.pal).pal : null; S.st.font = fontBy[S.answers.feel] || "original"; S.st.buttons = S.answers.feel === "warm" ? "candle" : "original";
  window.__flickPick = clone(pack()); render({ reload: true });
  S.step = flickSteps().indexOf("done"); tab("flick"); say(line("pickIntro") + " Whole-page style: <b>" + esc(MAN[S.shell].name) + "</b>. " + esc((F.reason[bestTrait(S.shell)] || F.reason.unique)[0]), "laugh");
}

/* ---------- compare + phone ---------- */
var compareOn = false, phoneOn = false;
function loadB() { var v = $("#cmpWhich").value; if (v === "flick" && window.__flickPick) { var fp = window.__flickPick; fB.src = "../" + fp.shell + ".html?b=" + BUILD + "&mix=" + enc({ parts: fp.parts, st: fp.st }); } else fB.src = "../" + (v === "flick" ? S.shell : v) + ".html?b=" + BUILD; }
function fillCmp() { var s = $("#cmpWhich"); s.innerHTML = ""; s.appendChild(el("option", { value: S.shell }, "Original: " + esc(MAN[S.shell].name)));
  s.appendChild(el("option", { value: "flick" }, "Keys' pick")); IDS.forEach(function (id) { if (id !== S.shell) s.appendChild(el("option", { value: id }, "Example " + id.slice(1) + ": " + esc(MAN[id].name))); }); }
$("#cmpWhich").addEventListener("change", loadB);
$("#a-compare").onclick = function () { compareOn = !compareOn; this.setAttribute("aria-pressed", compareOn); $("#paneB").hidden = !compareOn; $("#frames").classList.toggle("cmp", compareOn); if (compareOn) { fillCmp(); loadB(); say(line("compare"), "point"); } else fB.removeAttribute("src"); fitPhone(); };
$("#a-phone").onclick = function () { phoneOn = !phoneOn; this.setAttribute("aria-pressed", phoneOn); $("#frames").classList.toggle("phone", phoneOn); setTimeout(fitPhone, 20); if (phoneOn) say(line("phone"), "point"); };
function fitPhone() { $$(".device iframe").forEach(function (f) {
    var b = f.parentElement.getBoundingClientRect(); f.style.margin = ""; f.style.transformOrigin = "0 0";
    if (phoneOn) { var k = Math.min(1, (b.width - 8) / 410, (b.height - 8) / 864);
      f.style.width = "390px"; f.style.height = "844px"; f.style.left = Math.max(0, (b.width - 410 * k) / 2) + "px"; f.style.top = Math.max(0, (b.height - 864 * k) / 2) + "px"; f.style.transform = "scale(" + k + ")"; return; }
    f.style.left = "0"; f.style.top = "0";
    // laptop-size render only on wide panes; on phones, foldables and sideways phones the site draws at real size so nothing is tiny
    var VW = 1366; if (innerWidth < 761 || b.width >= VW || b.width < 1000) { f.style.width = ""; f.style.height = ""; f.style.transform = ""; return; }
    var k2 = b.width / VW; f.style.width = VW + "px"; f.style.height = (b.height / k2) + "px"; f.style.transform = "scale(" + k2 + ")"; }); }
/* Full screen: the site fills the whole phone, turned sideways when the phone allows it */
function fullOn() { endTour && $("#tour") && endTour(); document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30);
  var de = document.documentElement, rq = de.requestFullscreen || de.webkitRequestFullscreen;
  if (rq) { try { var pr = rq.call(de); if (pr && pr.then) pr.then(function () { try { screen.orientation.lock("landscape").catch(function () {}); } catch (e) {} }).catch(function () {}); } catch (e) {} }
  say("Full screen! Turn your phone sideways for the biggest view. Tap <b>✕ Back to mixing</b> at the bottom when you're done.", "point"); }
function fullOff() { document.body.classList.remove("big", "dock"); try { screen.orientation.unlock(); } catch (e) {} setTimeout(function () { fitPhone(); drawJump(); }, 30); }
document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement) fullOff(); });
document.addEventListener("webkitfullscreenchange", function () { if (!document.webkitFullscreenElement) fullOff(); });
$("#a-full").onclick = fullOn;
$("#a-pick").onclick = function () { tab("flick"); drawRecs($("#p-flick")); }; $("#a-share").onclick = share; $("#a-final").onclick = finalDlg;

/* ---------- voter mode (friends opening a shared link) ---------- */
function voterMode(id) {
  VOTER = true; document.body.classList.add("voter"); var p = $("#p-flick"); tab("flick"); p.innerHTML = "";
  say(line("voter"), "wave");
  p.appendChild(el("h2", { "class": "h" }, "What do you think?"));
  var love = el("button", { type: "button", "class": "btn gold" }, "♥ Love it"), chg = el("button", { type: "button", "class": "btn" }, "✏️ Change something");
  var row = el("div", { "class": "row" }); row.appendChild(love); row.appendChild(chg); p.appendChild(row);
  var form = el("div", { style: "display:flex;flex-direction:column;gap:8px" }); form.hidden = true;
  var parts = el("div", { "class": "seg" }); parts.appendChild(el("b", null, "Which part?")); var pr = el("div"); var chosen = "";
  ["shell"].concat(shellSlots()).forEach(function (k) { var b = el("button", { type: "button", "aria-pressed": "false" }, SLOTICON[k] + " " + esc(SLOTNAME[k])); b.onclick = function () { chosen = k; $$("button", pr).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); sendA({ mk: "go", slot: k }); }; pr.appendChild(b); });
  parts.appendChild(pr); form.appendChild(parts);
  var note = el("textarea", { rows: "2", placeholder: "What would you change?", "aria-label": "Your suggestion" }), nm = el("input", { type: "text", placeholder: "Your first name (optional)", "aria-label": "Your first name" });
  form.appendChild(note); form.appendChild(nm); var send = el("button", { type: "button", "class": "btn pri" }, "Send"); form.appendChild(send); p.appendChild(form);
  function vote(isLove) { api("vote", { id: id, love: isLove, part: chosen, note: note.value, name: nm.value }).then(function (r) { p.innerHTML = ""; p.appendChild(el("h2", { "class": "h" }, r.ok ? "Thank you! 💜" : "Hmm, that didn't send"));
    say(r.ok ? line("thanks") : "The internet hiccuped. Try again in a moment?", r.ok ? "laugh" : "talk"); }); }
  love.onclick = function () { form.hidden = false; note.placeholder = "Anything you especially like? (optional)"; send.textContent = "Send my ♥"; send.onclick = function () { vote(true); }; };
  chg.onclick = function () { form.hidden = false; note.placeholder = "What would you change?"; send.textContent = "Send suggestion"; send.onclick = function () { vote(false); }; };
}

/* ---------- start ---------- */
var Q = new URLSearchParams(location.search), mid = Q.get("m");
/* ?fresh=1 restarts the tutorial and the voice question on this device. Her mix, colors, letters and mascot are kept. */
if (Q.get("fresh") === "1") { try { ["tjCoach1", "tjVoice"].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {} try { history.replaceState(null, "", location.pathname); } catch (e) {} }
VOTER = Q.get("v") === "1" && !!mid;
load();
/* ---------- Coach: Keys lights up each real button and explains it (watch, then do it) ---------- */
var COACH = [
  { v: "f01", t: "#flickBox", pose: "wave", say: "Hi! I'm Keys, Team Justified's house key. I open doors for a living. Give me two minutes and I'll show you how this board works. Whatever I light up, I'll explain. When I say <b>your turn</b>, tap the glowing thing yourself." },
  { v: "f02", t: "#stage", say: "This is <b>Team Justified's website</b>, live. Anything you pick shows up here right away. Tap around in it like a real site: the crew along the bottom is its menu." },
  { v: "f04", t: ".jump .bigbtn", say: "<b>Big view</b> shows the site full screen, and I walk you through each part. It's the best way to judge a design." },
  { v: "f05", t: "#a-pick", say: "<b>Keys' picks</b> are whole sites I put together from the examples, each with a reason. Fastest way to start." },
  { v: "c20", t: "#wbBtn", before: function () { S.step = 0; tab("flick"); }, say: "<b>🛠️ Watch Keys build</b> takes a plain housing website and rebuilds it into a welcoming one, one step at a time, and tells you why." },
  { v: "f06", t: "#t-parts", say: "<b>Your turn:</b> tap <b>Parts</b>. That's where you swap any single piece of the site.", doIt: true, then: function () { tab("parts"); } },
  { v: "f07", t: "#p-parts .slot", before: function () { tab("parts"); }, say: "Every part of the site is listed here: who we serve, what we offer, about David, stories and more. <b>Your turn:</b> tap one to see the choices for it.", doIt: true },
  { v: "f08", t: "#p-parts .choice", before: function () { if (!$("#p-parts .choice")) openSlot("services"); }, say: "Each card is one way to do that part, borrowed from one of the example designs. Here's what the three buttons do:" },
  { v: "f09", t: "#p-parts .choice .try", say: "<b>👀 Try it</b> puts it on the site so you can look. Nothing is saved yet." },
  { v: "f10", t: "#p-parts .choice .heart", say: "<b>♥ Pick it</b> keeps it. The site rebuilds with it, with a little shower of light." },
  { v: "f11", t: "#p-parts .choice .burn", say: "<b>✋ Pass</b> sets an option aside so you never see it again. You can always bring them all back. Second chances.", pose: "laugh" },
  { v: "f12", t: "#t-colors", say: "<b>Your turn:</b> tap <b>Colors</b>.", doIt: true, then: function () { tab("colors"); } },
  { v: "f13", t: "#p-colors .swatches", before: function () { tab("colors"); }, say: "Over sixty color sets, from <b>Team Justified Navy &amp; Gold</b> to <b>Harbor Navy</b> and <b>Living Water</b>. <b>Make my own</b> lets you pick any colors. I won't let anybody pick colors that are hard to read." },
  { v: "c21", t: "#p-colors .sw.lab", before: function () { tab("colors"); }, say: "This is my <b>🧪 Color Lab</b>. Tap any color and I'll show you five colors that go with it, and why." },
  { v: "c22", t: "#t-text", then: function () { tab("text"); }, say: "The <b>Text</b> tab is for letters: over thirty font sets, or pick headline and reading letters separately. There's a size dial too, kind to tired eyes." },
  { v: "f14", t: "#t-style", say: "<b>Style</b> changes the buttons, corners, motion and icons across the whole site." },
  { v: "c23", t: "#t-mascot", say: "The <b>Crew</b> tab puts one of the Team Justified crew in the corner of the site: me, Gus the Gate, Pops the Bible and the rest. It's optional." },
  { v: "c26", t: "#t-tools", say: "<b>Tools</b> has simple helpers: apply by text, refer a man, a volunteer list and a share button. Try any demo, then add the ones you want." },
  { v: "c24", t: "#t-ask", say: "Got a question? Tap <b>Ask</b>. Anything I don't know, I send straight to Matthias." },
  { v: "f15", t: "#a-phone", say: "<b>Phone view</b> shows the site the way most people see it: on their phone." },
  { v: "f16", t: "#a-compare", say: "<b>Compare</b> puts the mix side by side with any of the examples." },
  { v: "f17", t: "#a-share", say: "<b>Share for votes</b> gives you a link to text to people you trust. Their votes show up in the <b>Votes</b> tab." },
  { v: "f18", t: "#a-final", say: "And when you love it, tap <b>This is the one</b>. The mix goes to Matthias to build for real. Nothing goes public." },
  { v: "f19", t: "#flickBox", say: "That's everything! Every man walks a different road home, so there are lots of choices. Have fun, and replay this any time from <b>Show me how this works</b>.", last: true, pose: "laugh" }
];

/* ---------- Keys in motion: a cut-out Keys flies to each lit-up button, points at it, and talks (voice optional) ---------- */
/* Team Justified edition: Keys talks with the computer voice (speechSynthesis). voice-map.js (window.FP_VOICE) can map a line id to a real
   recording; any line without one is read by the computer voice. Voice is ON unless she turned it off before. */
function voUrl(path) { var k = String(path).replace(/^voice\//, '').replace(/\.mp3$/, ''); return (window.FP_VOICE || {})[k] || null; }
var VO = { on: true, a: null, unlocked: false, played: false }; try { if (localStorage.getItem("tjVoice") === "0") VO.on = false; } catch (e) {}
function voMk() { if (VO.a) return VO.a; VO.a = new Audio(); VO.a.preload = "auto"; VO.a.addEventListener("playing", function () { VO.played = true; var g = $("#cflick"); if (g) g.classList.add("talking"); }); ["ended", "pause"].forEach(function (ev) { VO.a.addEventListener(ev, function () { var g = $("#cflick"); if (g) g.classList.remove("talking"); }); }); return VO.a; }
function voSet(on, quiet) { VO.on = !!on; if (!quiet) { try { localStorage.setItem("tjVoice", VO.on ? "1" : "0"); } catch (e) {} }
  var o = $("#coach"); if (o) { o.classList.toggle("asked", true); var b = $(".c-vo", o); if (b) { b.textContent = VO.on ? "🔊 Voice on" : "🔇 Voice off"; b.setAttribute("aria-pressed", VO.on ? "true" : "false"); } }
  if (typeof bsVo === "function") bsVo(); if (!VO.on) voStop(); }
function voStop() { try { if (TTS) TTS.cancel(); } catch (e) {} clearTimeout(VO.tt); if (VO.a) { try { VO.a.pause(); } catch (e) {} } var f = $("#cflick"); if (f) f.classList.remove("talking"); }
function voGo(url, done) { var a = voMk(); a.src = url; a.onended = done || null; VO.played = true; var p; try { p = a.play(); } catch (e) { p = null; } if (p && p.catch) p.catch(function () { if (done) setTimeout(done, 1500); }); return true; }
/* the computer voice: strips the markup, picks an English voice, and calls done when the line ends (with a safety timer) */
var TTS = window.speechSynthesis || null, TTSV = null;
function voText(h) { var d = document.createElement("div"); d.innerHTML = String(h || ""); return (d.textContent || "").replace(/\s+/g, " ").trim(); }
function ttsVoice() { if (!TTS) return null; if (TTSV) return TTSV; var L = []; try { L = TTS.getVoices() || []; } catch (e) {}
  TTSV = L.filter(function (v) { return /^en[-_]US/i.test(v.lang) && /david|guy|daniel|alex|fred|male|aaron|christopher/i.test(v.name); })[0] || L.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] || L.filter(function (v) { return /^en/i.test(v.lang); })[0] || null; return TTSV; }
try { if (TTS && TTS.addEventListener) TTS.addEventListener("voiceschanged", function () { TTSV = null; }); } catch (e) {}
function voSpeak(text, done) { if (!TTS || !window.SpeechSynthesisUtterance) return false; var t = voText(text); if (!t) return false;
  var fin = false, f = $("#cflick"); function end() { if (fin) return; fin = true; clearTimeout(VO.tt); var g = $("#cflick"); if (g) g.classList.remove("talking"); if (done) done(); }
  try { TTS.cancel(); var u = new SpeechSynthesisUtterance(t), v = ttsVoice(); if (v) u.voice = v; u.lang = (v && v.lang) || "en-US"; u.rate = 1.02; u.pitch = 1.05;
    u.onstart = function () { VO.played = true; var g = $("#cflick"); if (g) g.classList.add("talking"); }; u.onend = end; u.onerror = end;
    TTS.speak(u); VO.played = true; if (f) f.classList.add("talking"); clearTimeout(VO.tt); VO.tt = setTimeout(end, 2500 + t.length * 75); return true; } catch (e) { return false; } }
function voSay(i) { if (FLOFF) return; voStop(); var f = $("#cflick"); if (i === -99) { if (VO.on) voMk(); return; }
  var url = VO.on ? voUrl((COACH[i] && COACH[i].v) || ("f" + (i < 9 ? "0" : "") + (i + 1))) : null;
  if (!url && VO.on && COACH[i] && voSpeak(COACH[i].say, null)) return;
  if (!url) { if (f) { f.classList.add("talking"); clearTimeout(VO.t); VO.t = setTimeout(function () { f.classList.remove("talking"); }, 1600); } return; }
  voGo(url, null); }
function voPlay(src, done, text) { if (FLOFF || !VO.on) return false; var url = voUrl(src); voStop(); if (url) return voGo(url, done); return text ? voSpeak(text, done) : false; }
/* first tap anywhere unlocks audio; if a recording exists for the first coach line and nothing else started talking, Keys says it */
(function () { function unlock() { if (VO.unlocked) return; VO.unlocked = true; removeEventListener("pointerdown", unlock, true); removeEventListener("keydown", unlock, true);
  if (!VO.on || FLOFF) return; var a = voMk(); try { a.muted = true; var p = a.play(); if (p && p.catch) p.catch(function () {}); a.pause(); a.muted = false; } catch (e) { a.muted = false; }
  setTimeout(function () { if (VO.on && !FLOFF && !VO.played && voUrl("f01")) voGo(voUrl("f01"), null); }, 450); }
  addEventListener("pointerdown", unlock, true); addEventListener("keydown", unlock, true); })();
var FL = { x: null, y: null };
function flyEl() { var f = $("#cflick"); if (f) return f;
  f = el("div", { id: "cflick", "aria-hidden": "true" }); f.innerHTML = '<div class="fi"><img alt="" src="' + FCLIP.wave + '"></div>';
  ["point", "talk", "laugh"].forEach(function (k) { var im = new Image(); im.src = shPose(k); });
  document.body.appendChild(f); return f; }
function flyHide() { var f = $("#cflick"); if (f) { f.classList.add("gone"); setTimeout(function () { if (!CO) f.hidden = true; }, 500); } }
function flySize() { return Math.round(Math.max(84, Math.min(150, Math.min(innerWidth, innerHeight) * 0.26))); }
function rx(a, b) { var w = Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)), h = Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t)); return w * h; }
function fly(st, tg0, bub0) { var tg = tg0 || (CO && CO.tg); if (!tg) return; var f = flyEl(); f.hidden = false; f.classList.remove("gone");
  var fw = flySize(); f.style.width = fw + "px"; var fh = Math.round(fw * 1.02);
  var r = tg.getBoundingClientRect(), be = bub0 || $("#coach .c-bub"), bl = parseFloat(be.style.left) || 0, bt = parseFloat(be.style.top) || 0, B = { l: bl - 6, t: bt - 6, r: bl + be.offsetWidth + 6, b: bt + be.offsetHeight + 6 };
  if (bub0) { var q = bub0.getBoundingClientRect(); B = { l: q.left - 6, t: q.top - 6, r: q.right + 6, b: q.bottom + 6 }; }
  var big = r.width > innerWidth * 0.55 && r.height > innerHeight * 0.45, cy = r.top + r.height / 2, cx = r.left + r.width / 2, C = [];
  if (big) { C.push([r.left + 14, r.bottom - fh - 14], [r.right - fw - 14, r.bottom - fh - 14], [r.left + 14, r.top + 14], [r.right - fw - 14, r.top + 14]); }
  else { C.push([r.left - fw - 4, cy - fh / 2], [r.right + 4, cy - fh / 2], [cx - fw / 2, r.top - fh - 6], [cx - fw / 2, r.bottom + 6], [r.left - fw - 4, r.top - fh * 0.7], [r.right + 4, r.top - fh * 0.7], [B.l - fw - 2, B.t - fh * 0.15], [B.r + 2, B.t - fh * 0.15]); }
  var best = null, bs = 1e12;
  C.forEach(function (c, k) { var x = Math.max(4, Math.min(innerWidth - fw - 4, c[0])), y = Math.max(4, Math.min(innerHeight - fh - 4, c[1])), A = { l: x, t: y, r: x + fw, b: y + fh };
    var sc = rx(A, B) * 50 + (big ? 0 : rx(A, { l: r.left, t: r.top, r: r.right, b: r.bottom }) * 2) + Math.abs(x - c[0]) * 40 + Math.abs(y - c[1]) * 40 + Math.hypot(x + fw / 2 - cx, y + fh / 2 - cy) * 20 + k;
    if (sc < bs) { bs = sc; best = [x, y]; } });
  var x = best[0], y = best[1], first = FL.x === null;
  var pose = st.pose || (st.doIt ? "point" : (st.t === "#flickBox" || big) ? "talk" : "point");
  var img = $("img", f); if (img.getAttribute("src") !== shPose(pose)) img.setAttribute("src", shPose(pose));
  f.classList.toggle("flip", cx < x + fw / 2 - 10 && !big);
  if (first) { f.style.transition = "none"; f.style.transform = "translate(" + (innerWidth + 40) + "px," + (y - 60) + "px) rotate(-12deg)"; void f.offsetWidth; f.style.transition = ""; }
  var dist = first ? 400 : Math.hypot(x - FL.x, y - FL.y);
  if (dist > 30) { f.classList.remove("fly"); void f.offsetWidth; f.classList.add("fly"); trail(f, 900); }
  var tilt = first ? 0 : Math.max(-14, Math.min(14, (x - FL.x) / 30));
  f.style.transform = "translate(" + x + "px," + y + "px) rotate(" + tilt + "deg)";
  clearTimeout(FL.tt); FL.tt = setTimeout(function () { f.style.transform = "translate(" + x + "px," + y + "px)"; }, 700);
  FL.x = x; FL.y = y; }
function trail(f, ms) { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; var t0 = Date.now();
  var iv = setInterval(function () { if (Date.now() - t0 > ms) { clearInterval(iv); return; } var b = f.getBoundingClientRect();
    for (var n = 0; n < 2; n++) { var s = el("i", { class: "fspark" }); s.style.left = (b.left + b.width * (0.3 + Math.random() * 0.4)) + "px"; s.style.top = (b.top + b.height * (0.4 + Math.random() * 0.4)) + "px"; s.style.setProperty("--dx", (Math.random() * 40 - 20) + "px"); document.body.appendChild(s); setTimeout(function (q) { return function () { q.remove(); }; }(s), 900); } }, 55); }
addEventListener("resize", function () { if (CO && CO.tg) { FL.x = null; fly(COACH[CO.i]); } else if (BS) { FL.x = null; bsPlace(); } });

/* ---------- Watch Keys Build: a plain starting point rebuilt into a winner, step by step, then a before/after slider ---------- */
var BS = null;
function bsVoice(key) { return "voice/" + key + ".mp3"; }
function bsSteps(b) { var L = [{ k: "intro", say: b.intro, v: b.id + "_00" }];
  b.p.forEach(function (x, i) { L.push({ k: "prob", n: x.n, say: x.say, v: b.id + "_p" + (i + 1) }); });
  b.s.forEach(function (x, i) { L.push(Object.assign({ k: "step", v: b.id + "_s" + (i + 1) }, x)); });
  L.push({ k: "fin", say: b.fin, v: b.id + "_fin" }); return L; }
function watchBuild(bi) {
  if (CO) coachEnd(); if ($("#tour")) endTour(); untry();
  var B = window.BUILDS || []; bi = ((bi || 0) % B.length + B.length) % B.length;
  if (!BS) BS = { keep: clone(S) }; BS.bi = bi; BS.b = B[bi]; BS.L = bsSteps(B[bi]).filter(function (x) { if (x.shell && !MAN[x.shell]) return false; if (x.part && !(MAN[x.from] && (MAN[x.from].sections || {})[x.part] && (MAN[S.shell] || {}).sections)) return false; if (x.go && x.go !== "home" && !Object.keys(MAN).some(function (k) { return (MAN[k].sections || {})[x.go]; })) return false; return true; }); BS.i = -1; BS.auto = true; BS.ready = false;
  document.body.classList.add("big", "bshowing"); setTimeout(function () { fitPhone(); drawJump(); }, 30);
  var dev = $("#devA"), bp = $("#bplain");
  if (!bp) { bp = el("div", { id: "bplain" }, '<iframe title="Plain starting point" tabindex="-1"></iframe><b class="bp-tag">BEFORE · pretend program</b>'); dev.appendChild(bp); }
  bp.hidden = false; bp.className = ""; bp.style.clipPath = "";
  var fr = $("iframe", bp); fr.onload = function () { if (!BS) return; BS.ready = true; fitPhone(); if (BS.i < 0) bsGo(0); }; fr.src = B[bi].plain + "?v=2";
  var sl = $("#bslide"); if (sl) sl.remove();
  var box = $("#bshow"); if (!box) { box = el("div", { id: "bshow", role: "dialog", "aria-label": "Keys builds a site in front of you" }); $("#stage").appendChild(box); }
  box.innerHTML = '<div class="bs-top"><small class="bs-n"></small><button type="button" class="c-vo bs-vo"></button></div><div class="bs-dots"></div><p class="bs-say"></p><div class="bs-ctl"></div>';
  $(".bs-vo", box).onclick = function () { voSet(!VO.on); bsVo(); if (VO.on) bsSay(); };
  bsVo(); flyEl(); var f = $("#cflick"); f.hidden = false; f.classList.remove("gone");
}
function bsVo() { var b = $("#bshow .bs-vo"); if (b) { b.textContent = VO.on ? "🔊 Voice on" : "🔇 Voice off"; b.setAttribute("aria-pressed", VO.on ? "true" : "false"); } }
function bsGo(i) { if (!BS) return; clearTimeout(BS.t); BS.i = Math.max(0, Math.min(BS.L.length - 1, i)); var st = BS.L[BS.i], b = BS.b, box = $("#bshow");
  $(".bs-n", box).textContent = "🛠️ Watch Keys build · " + (BS.bi + 1) + " of " + (window.BUILDS.length) + ": " + b.name;
  var d = $(".bs-dots", box); d.innerHTML = ""; BS.L.forEach(function (x, k) { d.appendChild(el("i", { "class": (k < BS.i ? "done" : k === BS.i ? "on" : "") + (x.k === "prob" ? " pr" : "") })); });
  $(".bs-say", box).innerHTML = st.say; bsRings(null);
  var bp = $("#bplain"), ctl = $(".bs-ctl", box); ctl.innerHTML = "";
  if (st.k === "fin") { bsFinale(); }
  else { var back = el("button", { type: "button", "class": "btn" }, "◀"); back.disabled = BS.i === 0; back.onclick = function () { bsGo(BS.i - 1); };
    var pz = el("button", { type: "button", "class": "btn" }, BS.auto ? "⏸ Pause" : "▶ Play"); pz.onclick = function () { BS.auto = !BS.auto; pz.textContent = BS.auto ? "⏸ Pause" : "▶ Play"; if (BS.auto) bsNext(); else { clearTimeout(BS.t); voStop(); } };
    var nx = el("button", { type: "button", "class": "btn pri" }, "Next ▶"); nx.onclick = function () { bsGo(BS.i + 1); };
    var x = el("button", { type: "button", "class": "btn" }, "✕"); x.setAttribute("aria-label", "Stop the build show"); x.onclick = function () { bsEnd(false); };
    [back, pz, nx, x].forEach(function (q) { ctl.appendChild(q); }); }
  if (st.k === "intro" || st.k === "prob") { bp.hidden = false; bp.classList.remove("wipe", "slide"); bp.style.clipPath = ""; if (BS.i === 0) { S.shell = BS.keep.shell; } }
  if (st.k === "step") bsApply(st);
  bsPlace(); bsSay(); }
function bsApply(st) { var bp = $("#bplain");
  // rebuild S up to (and including) this step, so Back works too
  var b = BS.b, r = RECS.filter(function (x) { return x.id === b.rec; })[0];
  S.parts = {}; S.palId = "original"; S.st = clone(DEF.st);
  var upto = BS.L.slice(0, BS.i + 1).filter(function (x) { return x.k === "step"; });
  upto.forEach(function (x) { if (x.shell) S.shell = x.shell; if (x.part) S.parts[x.part] = x.from;
    if (x.pal) { var pal = PALS.filter(function (p) { return p.id === x.pal; })[0]; if (pal) { S.palId = pal.id; S.st.pal = pal.pal ? guard(pal.pal).pal : null; } }
    if (x.font) S.st.font = x.font; });
  if (st.shell) { render({ reload: true, quiet: true }); if (!bp.hidden && !bp.classList.contains("wipe")) { bp.classList.add("wipe"); dust(); setTimeout(function () { bp.hidden = true; bp.classList.remove("wipe"); }, 1300); } else bp.hidden = true; }
  else { bp.hidden = true; render({ go: st.go || st.part || null }); }
  if (st.go) setTimeout(function () { sendA({ mk: "go", slot: st.go }); }, 300); }
function bsTarget() { var st = BS && BS.L[BS.i]; if (!st) return null; if (st.k === "prob") { var r = $(".bp-ring"); if (r) return r; } return $("#devA"); }
function bsPlace() { var st = BS && BS.L[BS.i]; if (!st) return; if (st.k === "prob") bsRings(st.n);
  setTimeout(function () { var tg = bsTarget(); if (tg) fly({ pose: st.k === "fin" ? "laugh" : st.k === "intro" ? "wave" : st.k === "prob" ? "point" : "point" }, tg, $("#bshow")); }, st.k === "prob" ? 120 : 30); }
function bsRings(n) { $$(".bp-ring").forEach(function (r) { r.remove(); }); if (!n) return; var fr = $("#bplain iframe"); if (!fr) return;
  try { var e = fr.contentDocument.querySelector('[data-prob="' + n + '"]'); if (!e) return; var fb = fr.getBoundingClientRect(), k = fb.width / (fr.offsetWidth || fb.width), r = e.getBoundingClientRect();
    var L = fb.left + r.left * k, T = fb.top + r.top * k, W = r.width * k, H = Math.min(r.height * k, fb.bottom - T - 4);
    var ring = el("div", { "class": "bp-ring" }, "<b>" + n + "</b>"); ring.style.cssText = "left:" + (L - 4) + "px;top:" + (T - 4) + "px;width:" + (W + 8) + "px;height:" + (H + 8) + "px";
    document.body.appendChild(ring); } catch (err) {} }
function bsSay() { if (!BS) return; var st = BS.L[BS.i], i0 = BS.i; clearTimeout(BS.t);
  var next = function () { if (BS && BS.i === i0 && BS.auto && st.k !== "fin") BS.t = setTimeout(function () { if (BS && BS.i === i0) bsNext(); }, 900); };
  var played = VO.on ? voPlay(bsVoice(st.v), next, st.say) : false;
  if (!played) { var f = $("#cflick"); if (f) { f.classList.add("talking"); setTimeout(function () { f.classList.remove("talking"); }, 1800); }
    if (BS.auto && st.k !== "fin") BS.t = setTimeout(function () { if (BS && BS.i === i0) bsNext(); }, 2600 + st.say.replace(/<[^>]+>/g, "").length * 52); } }
function bsNext() { if (BS && BS.i < BS.L.length - 1) bsGo(BS.i + 1); }
function bsFinale() { var box = $("#bshow"), ctl = $(".bs-ctl", box), bp = $("#bplain"), dev = $("#devA");
  bp.hidden = false; bp.classList.add("slide"); var sl = $("#bslide"); if (!sl) { sl = el("div", { id: "bslide", role: "slider", tabindex: "0", "aria-label": "Before and after: drag to compare", "aria-valuemin": "0", "aria-valuemax": "100" }, '<span class="bs-h"><i>◀ ▶</i></span><b class="bs-a">AFTER</b>'); dev.appendChild(sl); }
  function setX(pct) { pct = Math.max(0, Math.min(100, pct)); bp.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)"; $(".bs-h", sl).style.left = pct + "%"; sl.setAttribute("aria-valuenow", Math.round(pct)); BS.x = pct; }
  var drag = false; function at(e) { var r = dev.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100); }
  sl.onpointerdown = function (e) { drag = true; try { sl.setPointerCapture(e.pointerId); } catch (er) {} at(e); }; sl.onpointermove = function (e) { if (drag) at(e); }; sl.onpointerup = sl.onpointercancel = function () { drag = false; };
  sl.onkeydown = function (e) { if (e.key === "ArrowLeft") setX(BS.x - 5); if (e.key === "ArrowRight") setX(BS.x + 5); };
  // a little demo sweep so she sees it moves
  var t0 = performance.now(); (function sw(now) { var t = Math.min(1, (now - t0) / 1800); setX(50 + Math.sin(t * Math.PI * 2) * 30 * (1 - t)); if (t < 1 && !drag) requestAnimationFrame(sw); else if (!drag) setX(50); })(t0);
  var keep = el("button", { type: "button", "class": "btn pri" }, "♥ Start from this one"); keep.onclick = function () { bsEnd(true); };
  var more = el("button", { type: "button", "class": "btn" }, "▶ Show me another"); more.onclick = function () { watchBuild(BS.bi + 1); };
  var again = el("button", { type: "button", "class": "btn" }, "↺ Watch again"); again.onclick = function () { watchBuild(BS.bi); };
  var x = el("button", { type: "button", "class": "btn" }, "✕ Close"); x.onclick = function () { bsEnd(false); };
  [keep, more, again, x].forEach(function (q) { ctl.appendChild(q); }); }
function bsEnd(keep) { if (!BS) return; clearTimeout(BS.t); voStop(); bsRings(null); var name = BS.b.name, rec = BS.b.rec;
  if (!keep) { var k = BS.keep; S = Object.assign(S, k); S.st = Object.assign(clone(DEF.st), k.st || {}); }
  BS = null; ["#bshow", "#bslide"].forEach(function (q) { var e = $(q); if (e) e.remove(); }); var bp = $("#bplain"); if (bp) { bp.hidden = true; $("iframe", bp).src = "about:blank"; }
  flyHide(); document.body.classList.remove("bshowing"); endTour(); render({ reload: true });
  if (keep) { S.hearts[S.shell] = (S.hearts[S.shell] || 0) + 1; persist(); tab("parts"); say("It's yours now! This is your starting point. Change any part in <b>Parts</b>, or tap <b>This is the one</b> when it's right.", "laugh"); }
  else { tab("flick"); say("Want to see another? Tap <b>🛠️ Watch Keys build</b> any time.", "wave"); } }

/* ---------- Floating dock: change things while the site stays full size ---------- */
(function () {
  var btn = el("button", { type: "button", id: "dockBtn", "aria-expanded": "false", "aria-controls": "drawer" }, "🎛️ <span>Change things</span>");
  document.body.appendChild(btn);
  var hide = el("button", { type: "button", id: "dockHide", "aria-label": "Hide the controls" }, "✕ Hide");
  $("#drawer").insertBefore(hide, $("#drawer").firstChild);
  function setDock(on) { document.body.classList.toggle("dock", on); setTimeout(function () { drawJump(); }, 0); try { fA.contentWindow.DSU_MZ_AWAY && fA.contentWindow.DSU_MZ_AWAY(!!on); } catch (e) {} document.body.classList.toggle("flickoff", on ? false : FLOFF); btn.setAttribute("aria-expanded", on ? "true" : "false"); $("span", btn).textContent = on ? "Hide controls" : "Change things";
    if (on) { var t = $(".tabs [aria-selected=true]"); setTimeout(function () { tab(t ? t.id.slice(2) : "parts"); }, 40); say("I'll take it from here! The site stays full size behind me. Pick a tab, change anything, and watch it happen live. Tap <b>✕ Close mixer</b> when you're done.", "point"); } }
  btn.onclick = function () { setDock(!document.body.classList.contains("dock")); };
  window.DSU_SETDOCK = setDock;
  hide.onclick = function () { setDock(false); };
  window.setDock = setDock;
})();
var CO = null;
function coachEl() { var o = $("#coach"); if (o) return o;
  o = el("div", { id: "coach", "aria-live": "polite" }); o.innerHTML = '<div class="c-hole"></div><div class="c-bub" role="dialog" aria-label="Keys shows you how it works"><div><small class="c-n"></small><button type="button" class="c-vo" aria-pressed="false">🔇 Voice off</button><p class="c-say"></p><div class="c-ask"><b>Want me to talk out loud?</b><button type="button" class="btn pri c-yes">🔊 Yes, talk to me</button><button type="button" class="btn c-no">📝 Text only</button></div><div class="c-ctl"><button type="button" class="btn c-back">◀</button><button type="button" class="btn pri c-next">Next ▶</button><button type="button" class="btn c-skip">Skip tour</button></div></div></div>';
  document.body.appendChild(o); $(".c-back", o).onclick = function () { coach(CO.i - 1); }; $(".c-next", o).onclick = function () { coachNext(); }; $(".c-skip", o).onclick = coachEnd;
  $(".c-vo", o).onclick = function () { voSet(!VO.on); if (VO.on && CO) voSay(CO.i); };
  $(".c-yes", o).onclick = function () { voSet(true); if (CO) voSay(CO.i); };
  $(".c-no", o).onclick = function () { voSet(false); };
  addEventListener("resize", function () { if (CO) place(); }); voSet(VO.on, true); return o; }
function coachNext() { var st = COACH[CO.i]; if (st && st.then) try { st.then(); } catch (e) {} if (st && st.last) { coachEnd(); return; } coach(CO.i + 1); }
function coach(i) {
  if ($("#tour")) endTour(); closeModal && $("#modal") && ($("#modal").hidden = true);
  i = Math.max(0, Math.min(COACH.length - 1, i)); var st = COACH[i]; if (st.before) try { st.before(); } catch (e) {}
  CO = { i: i }; var o = coachEl(); o.hidden = false;
  setTimeout(function () { var tg = $(st.t); if (!tg || !tg.getClientRects().length) { if (i < COACH.length - 1) { coach(i + 1); } return; }
    CO.tg = tg; $(".c-say", o).innerHTML = st.say; $(".c-n", o).textContent = "Step " + (i + 1) + " of " + COACH.length;
    $(".c-back", o).disabled = i === 0; var nx = $(".c-next", o); nx.textContent = st.last ? "Let's go! ✓" : st.doIt ? "Skip this ▶" : "Next ▶";
    o.classList.toggle("doit", !!st.doIt); clip(st.doIt ? "point" : "talk"); place(); fly(st); voSay(i);
    if (CO.off) CO.off(); if (st.doIt) { var h = function () { setTimeout(function () { if (CO && CO.i === i) coachNext(); }, 350); }; tg.addEventListener("click", h, { once: true }); CO.off = function () { tg.removeEventListener("click", h); }; }
    try { tg.focus({ preventScroll: true }); } catch (e) {} }, st.before ? 450 : 60);
}
function place() { var o = $("#coach"), tg = CO && CO.tg; if (!o || !tg) return; var r = tg.getBoundingClientRect(), pad = 6, hole = $(".c-hole", o), bub = $(".c-bub", o);
  var L = Math.max(2, r.left - pad), T = Math.max(2, r.top - pad), W = Math.min(innerWidth - L - 2, r.width + pad * 2), H = Math.min(innerHeight - T - 2, r.height + pad * 2);
  hole.style.cssText = "left:" + L + "px;top:" + T + "px;width:" + W + "px;height:" + H + "px";
  var bw = Math.min(400, innerWidth - 16); bub.style.width = bw + "px"; var bh = bub.offsetHeight || 150;
  var x = Math.min(innerWidth - bw - 8, Math.max(8, r.left + r.width / 2 - bw / 2)), y;
  if (r.bottom + bh + 16 < innerHeight) y = r.bottom + 12; else if (r.top - bh - 16 > 0) y = r.top - bh - 12; else { y = Math.max(8, innerHeight - bh - 8); x = r.left > innerWidth / 2 ? 8 : innerWidth - bw - 8; }
  bub.style.left = x + "px"; bub.style.top = y + "px"; }
function coachEnd() { if (CO && CO.off) CO.off(); CO = null; voStop(); flyHide(); var o = $("#coach"); if (o) o.hidden = true; try { localStorage.setItem("tjCoach1", "1"); } catch (e) {} tab("flick"); document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30); }
function boot() { fitPhone(); render({ reload: true, quiet: true }); fillCmp(); if (Q.get("v") === "1" && mid) voterMode(mid); else { tab("flick"); document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30);
    var seen = null; try { seen = localStorage.getItem("tjCoach1"); } catch (e) {} if (!seen) setTimeout(welcome, 1500); } }
/* Nov 1: the screen is her site. A gold Mix tab slides the mixer out; a ☰ menu holds everything else. */
(function () {
  var mt = el("button", { type: "button", id: "mixTab", "aria-controls": "drawer" }, "🎛️ Mix"); document.body.appendChild(mt);
  mt.onclick = function () { closeVM(); if (!document.body.classList.contains("big")) { document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30); }
    setDock(!document.body.classList.contains("dock")); };
  new MutationObserver(function () { mt.textContent = document.body.classList.contains("dock") ? "✕ Close mixer" : "🎛️ Mix"; }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  var mb = el("button", { type: "button", id: "vmBtn", "aria-expanded": "false", "aria-controls": "vmMenu" }, "☰ Menu"); document.body.appendChild(mb);
  var mm = el("div", { id: "vmMenu", role: "menu" }); mm.hidden = true; document.body.appendChild(mm);
  function closeVM() { mm.hidden = true; mb.setAttribute("aria-expanded", "false"); }
  function item(lbl, fn) { var b = el("button", { type: "button", role: "menuitem" }, lbl); b.onclick = function () { closeVM(); fn(); }; mm.appendChild(b); }
  function fill() { mm.innerHTML = "";
    item("🎬 Watch the Team Justified commercial", function () { if (window.DSU_INTRO) window.DSU_INTRO(); });
    item("🔑 Keys' picks", function () { fullOff(); $("#a-pick").click(); });
    item("💡 Show me how this works", function () { flickSet(false); fullOff(); setTimeout(function () { coach(0); }, 300); });
    item(FLOFF ? "🔑 Keys: off (tap to turn on)" : "🔑 Keys: on (tap to turn off)", function () { flickSet(!FLOFF); });
    item("◧ Compare two designs", function () { fullOff(); $("#a-compare").click(); });
    item("📱 Phone view", function () { fullOff(); $("#a-phone").click(); });
    item("💬 Share for votes", function () { $("#a-share").click(); });
    item("✓ This is the one", function () { $("#a-final").click(); });
    item(document.body.classList.contains("big") ? "⤡ Show the mixer beside my site" : "⤢ My site full screen", function () { if (document.body.classList.contains("big")) fullOff(); else { document.body.classList.add("big"); setTimeout(function () { fitPhone(); drawJump(); }, 30); } }); }
  mb.onclick = function (e) { e.stopPropagation(); if (mm.hidden) { fill(); mm.hidden = false; mb.setAttribute("aria-expanded", "true"); } else closeVM(); };
  document.addEventListener("click", function (e) { if (!mm.hidden && !mm.contains(e.target) && e.target !== mb) closeVM(); });
  window.closeVM = closeVM;
})();
/* first visit: her site is already full screen; Keys asks one question, then gets out of the way if she wants */
function welcome() { if ($("#welcome")) return; var w = el("div", { id: "welcome", role: "dialog", "aria-label": "Welcome" });
  w.innerHTML = '<img alt="" src="' + FCLIP.wave + '"><div><h3>Hi! I\'m Keys.</h3><p>This is a preview of Team Justified\'s new website. Want me to walk you through how to change it, or would you rather look around on your own first?</p>' +
    '<div class="w-row"><button type="button" class="btn pri w-walk">🔑 Walk me through it</button><button type="button" class="btn w-own">👀 Let me look around</button></div>' +
    '<small>You can bring me back or send me away any time with the <b>🔑 Keys</b> button at the bottom.</small></div>';
  document.body.appendChild(w);
  $(".w-walk", w).onclick = function () { var v = false; w.remove(); try { fA.contentWindow.DSU_MZ_STOPTOUR && fA.contentWindow.DSU_MZ_STOPTOUR(); } catch (e) {} flickSet(false); if (v) voSet(true); fullOff(); setTimeout(function () { coach(0); }, 350); };
  $(".w-own", w).onclick = function () { w.remove(); try { localStorage.setItem("tjCoach1", "1"); } catch (e) {} flickSet(true); }; }
if (mid && /^[a-z0-9]{8}$/.test(mid)) api("get", null, "&id=" + mid).then(function (r) { if (r.ok && r.mix && MAN[r.mix.shell]) { Object.assign(S, r.mix); S.st = Object.assign(clone(DEF.st), r.mix.st || {}); if (Q.get("v") !== "1") S.saved = mid; } boot(); });
else boot();
})();
