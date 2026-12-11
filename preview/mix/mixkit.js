/* ==========================================================================
   MIXKIT — makes every Team Justified example design mixable (Creative Dawn, Matthias Love).
   Team Justified edition (Dec 11 2026): built from the Vision Board engine first made for an earlier client.
   Loaded at the end of every cNN.html (and by the Vision Board page itself, which only reads the option tables).
   With no URL settings it does NOTHING to a design, so each example looks and behaves exactly as built.

   URL settings it understands:
     ?part=<slot>   show ONLY that one section of this design, full frame (used inside the mixer)
     ?mix=<code>    this design is the "whole-page style"; sections listed in the code are
                    swapped for the same section from other designs (shown in place, live)
     ?st=<code>     style: colors, fonts, corners, buttons, motion, icons, picked helper tools (applied live)
   The mixer page can also send postMessage commands: {mk:'style',st}, {mk:'go',slot}, {mk:'mix',mix}.
   Each design describes its own sections in mix/man/cNN.js (MIXMAN.register({...})).
   ========================================================================== */
(function () {
  "use strict";
  var W = window, D = document;

  /* ---------- voice: the old recorded voice files are gone, so every voice request is silenced quietly ----------
     Anything that points an audio player at mix/voice/... gets a silent clip instead (no 404s), and play()
     pretends the line finished so the talking engines keep going with text bubbles only. */
  (function () { try {
    var P = W.HTMLMediaElement && W.HTMLMediaElement.prototype; if (!P || P.__fpQuiet) return; P.__fpQuiet = 1;
    var d = Object.getOwnPropertyDescriptor(P, "src"), play = P.play, SIL = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";
    if (d && d.set) Object.defineProperty(P, "src", { configurable: true, enumerable: d.enumerable, get: function () { return d.get.call(this); },
      set: function (v) { var q = /\/mix\/voice\/|(^|\/)voice\/[^\/]+\.mp3/.test(String(v)); this.__fpVoice = q; d.set.call(this, q ? SIL : v); } });
    P.play = function () { if (this.__fpVoice) { var a = this; setTimeout(function () { try { a.dispatchEvent(new Event("ended")); } catch (e) {} }, 60); return Promise.resolve(); } return play.apply(this, arguments); };
  } catch (e) {} })();

  /* ---------- option tables (the Vision Board reads these too, so labels and looks never drift apart) ---------- */
  /* 32 font sets: [id, name, note, headline font (Google spec, stack), body font (Google spec, stack)] */
  var FS = [
    ["sanctuary", "Safe Harbor", "Classic, warm and gracious", ["Cormorant+Garamond:wght@600;700", "'Cormorant Garamond',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["hymnal", "Hearth", "Elegant headlines, easy reading", ["Playfair+Display:wght@600;700;800", "'Playfair Display',serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]],
    ["chapel", "Carved Stone", "Carved-in-stone capitals", ["Cinzel:wght@600;700", "'Cinzel',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["oldbook", "Old Book", "Like a well-loved book", ["EB+Garamond:wght@600;700", "'EB Garamond',serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]],
    ["welcome", "Friendly Welcome", "Round, soft and kind", ["Nunito:wght@800;900", "'Nunito',sans-serif"], ["Nunito:wght@400;600;700", "'Nunito',sans-serif"]],
    ["family", "Cookout", "Cheerful and clear", ["Poppins:wght@600;700;800", "'Poppins',sans-serif"], ["Nunito:wght@400;600;700", "'Nunito',sans-serif"]],
    ["modern", "Modern Mission", "Clean and professional", ["Montserrat:wght@600;700;800", "'Montserrat',sans-serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["story", "Gentle Story", "Soft serif with a calm body", ["Lora:wght@600;700", "'Lora',serif"], ["Open+Sans:wght@400;600;700", "'Open Sans',sans-serif"]],
    ["boutique", "Boutique", "Upscale but simple", ["DM+Serif+Display", "'DM Serif Display',serif"], ["DM+Sans:wght@400;500;700", "'DM Sans',sans-serif"]],
    ["pulpit", "Podium", "Traditional and trustworthy", ["Libre+Baskerville:wght@700", "'Libre Baskerville',serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]],
    ["marble", "Marble Hall", "Roman and dignified", ["Marcellus", "'Marcellus',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["hymnsheet", "Song Sheet", "Bookish and readable", ["Crimson+Pro:wght@600;700", "'Crimson Pro',serif"], ["Nunito+Sans:wght@400;600;700", "'Nunito Sans',sans-serif"]],
    ["study", "Study Bible", "Sturdy serif for long reading", ["Merriweather:wght@700;900", "'Merriweather',serif"], ["Merriweather+Sans:wght@400;600;700", "'Merriweather Sans',sans-serif"]],
    ["airy", "Light & Airy", "Bright and spacious", ["Raleway:wght@600;700;800", "'Raleway',sans-serif"], ["Open+Sans:wght@400;600;700", "'Open Sans',sans-serif"]],
    ["lines", "Clean Lines", "Geometric and calm", ["Josefin+Sans:wght@600;700", "'Josefin Sans',sans-serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["hello", "Soft Hello", "Gentle and approachable", ["Quicksand:wght@600;700", "'Quicksand',sans-serif"], ["Nunito:wght@400;600;700", "'Nunito',sans-serif"]],
    ["quiet", "Quiet Reading", "Literary and peaceful", ["Spectral:wght@600;700", "'Spectral',serif"], ["Karla:wght@400;600;700", "'Karla',sans-serif"]],
    ["cathedral", "Grand Hall", "Tall, formal and beautiful", ["Prata", "'Prata',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["manuscript", "Manuscript", "Old-world scholarship", ["Cardo:wght@700", "'Cardo',serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]],
    ["plain", "Sturdy & Plain", "No-nonsense and dependable", ["Bitter:wght@600;700;800", "'Bitter',serif"], ["Open+Sans:wght@400;600;700", "'Open Sans',sans-serif"]],
    ["announce", "Bold Announcement", "Tall and confident", ["Oswald:wght@500;600;700", "'Oswald',sans-serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["youth", "Game Night", "Loud, tall headlines", ["Bebas+Neue", "'Bebas Neue',sans-serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]],
    ["note", "Handwritten Note", "A personal, written touch", ["Dancing+Script:wght@600;700", "'Dancing Script',cursive"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["storyteller", "Storyteller", "Warm book type, matched sans", ["Alegreya:wght@700;800", "'Alegreya',serif"], ["Alegreya+Sans:wght@400;500;700", "'Alegreya Sans',sans-serif"]],
    ["warmmodern", "Warm Modern", "Soft serif with a crisp body", ["Fraunces:wght@600;700", "'Fraunces',serif"], ["Inter:wght@400;500;600", "'Inter',sans-serif"]],
    ["engraved", "Engraved", "Small capitals, like a plaque", ["Cormorant+SC:wght@600;700", "'Cormorant SC',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["clear", "Simple & Clear", "One clean family, very readable", ["Work+Sans:wght@600;700;800", "'Work Sans',sans-serif"], ["Work+Sans:wght@400;500", "'Work Sans',sans-serif"]],
    ["foundation", "Strong Foundation", "Heavy and solid", ["Archivo+Black", "'Archivo Black',sans-serif"], ["Roboto:wght@400;500;700", "'Roboto',sans-serif"]],
    ["gallery", "Gallery", "Refined, museum-like", ["Tenor+Sans", "'Tenor Sans',sans-serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["headline", "Headline", "Dramatic newspaper display", ["Abril+Fatface", "'Abril Fatface',serif"], ["Lato:wght@400;700", "'Lato',sans-serif"]],
    ["bulletin", "Flyer", "Like a printed flyer", ["PT+Serif:wght@700", "'PT Serif',serif"], ["PT+Sans:wght@400;700", "'PT Sans',sans-serif"]],
    ["steady", "Steady", "Calm serif and sans twins", ["Source+Serif+4:wght@600;700", "'Source Serif 4',serif"], ["Source+Sans+3:wght@400;600;700", "'Source Sans 3',sans-serif"]]
  ];
  var FONTSETS = { original: null }, HEADS = {}, BODIES = {};
  function slug(s) { return s.replace(/'([^']+)'.*/, "$1").toLowerCase().replace(/[^a-z0-9]+/g, ""); }
  FS.forEach(function (f) { FONTSETS[f[0]] = { url: f[3][0] + (f[4][0] !== f[3][0] ? "&family=" + f[4][0] : ""), H: f[3][1], S: f[3][1], B: f[4][1], name: f[1], note: f[2] };
    HEADS[slug(f[3][1])] = [f[3][0], f[3][1]]; BODIES[slug(f[4][1])] = [f[4][0], f[4][1]]; });
  /* 20 corner styles: f = how much to scale the design's own rounding; sh = [top-left, top-right, bottom-right, bottom-left] shape */
  var CORNERS = [["original", "As built", 1], ["square", "Square", 0], ["sharp", "Sharp", .15], ["crisp", "Crisp", .35], ["subtle", "Subtle", .6], ["gentle", "Gentle", .8],
    ["warm", "Warm", 1.25], ["rounder", "Rounder", 1.6], ["round", "Round", 2], ["pillowy", "Pillowy", 2.8], ["bubble", "Bubble", 4.2],
    ["arch", "Chapel arch", 1, [3.2, 3.2, .35, .35]], ["softarch", "Soft arch", 1, [2, 2, .8, .8]], ["leaf", "Leaf", 1, [2.4, 0, 2.4, 0]], ["leafr", "Leaf (mirror)", 1, [0, 2.4, 0, 2.4]],
    ["tab", "Tab top", 1, [1.8, 1.8, 0, 0]], ["base", "Rounded base", 1, [0, 0, 1.8, 1.8]], ["scroll", "Scroll", 1, [2.2, .2, .2, 2.2]], ["page", "Page corner", 1, [.2, .2, 3, .2]], ["stone", "Fieldstone", 1, [2.4, .6, 1.9, .4]]];
  /* 20 button styles (the CSS lives in buttonCSS below) */
  var BUTTONS = [["original", "As built"], ["pill", "Pill"], ["block", "Chunky"], ["outline", "Outline glow"], ["soft", "Soft shadow"], ["square", "Square caps"], ["ghost", "Text link"],
    ["gradient", "Gold to blue"], ["glass", "Frosted glass"], ["emboss", "Embossed"], ["double", "Double line"], ["ribbon", "Ribbon"], ["halo", "Halo"], ["sweep", "Underline bar"],
    ["stamp", "Stamped"], ["elegant", "Elegant serif"], ["candle", "Candle glow"], ["lifted", "Lifted"], ["tag", "Tag"], ["capsule", "Split capsule"]];
  /* 15 motion styles: f = speed of the design's own animations (0 = stop), cv = background canvas strength, x = extra motion */
  var MOTION = [["original", "Lively (as built)", 1, 1], ["gentle", "Gentle", 1.9, .45], ["still", "Still", 0, 0], ["brisk", "Brisk", .6, 1], ["slow", "Slow & peaceful", 2.6, .6],
    ["calmbg", "No background sparkle", 1, 0], ["fade", "Fade in", 1, 1, "fade"], ["rise", "Rise up", 1, 1, "rise"], ["float", "Floating cards", 1, 1, "float"],
    ["breathe", "Breathing buttons", 1, 1, "breathe"], ["flicker", "Candle flicker", 1, 1, "flicker"], ["drift", "Slow hero drift", 1, 1, "drift"], ["glow", "Glowing headlines", 1, 1, "glow"],
    ["lift", "Lift on hover", 1, 1, "lift"], ["procession", "Procession (one by one)", 1, 1, "procession"]];
  /* 15 icon styles */
  var ICONS = [["original", "Full color"], ["tint", "Brand tint"], ["glow", "Soft glow"], ["mono", "Black & white"], ["soft", "Soft & faded"], ["goldleaf", "Gold leaf"], ["silver", "Silver"],
    ["candle", "Candlelit"], ["stained", "Glass panes"], ["circle", "Circle badges"], ["square", "Square badges"], ["outline", "Outlined"], ["chalk", "Chalk white"], ["big", "Bigger"], ["small", "Smaller"]];
  W.MK_TABLES = { fonts: FS, fontsets: FONTSETS, heads: HEADS, bodies: BODIES, corners: CORNERS, buttons: BUTTONS, motion: MOTION, icons: ICONS };

  var ID = (location.pathname.match(/((?:c|v)\d\d)\.html/) || [])[1];
  if (!ID) return;
  var Q = new URLSearchParams(location.search);
  var PART = Q.get("part"), MIX = dec(Q.get("mix")), ST = dec(Q.get("st"));
  var embedded = false; try { embedded = W.parent !== W && /\/mix\/|(?:c|v)\d\d\.html/.test(W.parent.location.pathname); } catch (e) {}
  // No settings and not inside the mixer: stay completely out of the way.
  if (!PART && !MIX && !ST && !embedded) return;

  function dec(s) { if (!s) return null; try { s = s.replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  W.MIXKIT_ENC = enc; W.MIXKIT_DEC = dec;
  function post(m) { if (embedded) try { m.mk = m.mk || "x"; m.id = ID; m.part = PART || null; W.parent.postMessage(m, "*"); } catch (e) {} }
  function man() { return (W.MIXMAN && W.MIXMAN.all && W.MIXMAN.all[ID]) || null; }
  function run(js) { if (!js) return; try { (new Function(js))(); } catch (e) { console.warn("mixkit show", e); } }

  /* ---------------- colour engine ----------------
     Team Justified edition: the designs are built on "Team Justified Navy & Gold" (deep navy / gold / bright blue).
     Every declared color is sorted into a family and moved to the same role in the picked palette:
       very dark colors -> background, golds/ambers -> main, reds/roses -> accent, blues/violets -> sky.
     Greys, whites, ivories and greens stay as built, so words stay readable. (Older navy/blue/gold designs map the same way.) */
  function hex2rgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); var n = parseInt(h.slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
  function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360 / 360; function f(p, q, t) { if (t < 0) t++; if (t > 1) t--; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
    if (!s) return [l * 255, l * 255, l * 255]; var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255]; }
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  function hsl(hex) { return rgb2hsl.apply(null, hex2rgb(hex)); }
  var REF = { bg: hsl("#0b1530"), main: hsl("#e8a92c"), acc: hsl("#d9534f"), sky: hsl("#2f6fe0") }; // Team Justified Navy & Gold
  var PAL = null, TGT = null;
  function setPal(p) {
    PAL = p && p.bg ? p : null; if (!PAL) { TGT = null; return; }
    var m = hsl(PAL.main);
    TGT = { bg: hsl(PAL.bg), main: m, acc: hsl(PAL.accent), sky: PAL.sky ? hsl(PAL.sky) : [m[0] + 160, .38, .66] };
  }
  function hd(a, b) { var d = ((a - b) % 360 + 540) % 360 - 180; return d; }
  function mapRGB(r, g, b) {
    if (!TGT) return null; var h = rgb2hsl(r, g, b), H = h[0], S = h[1], L = h[2];
    if (S < .1 || L > .94 || L < .012) return null;               // greys, whites, near-black stay
    var fam = null;
    if (L < .2) fam = "bg";
    else if (L > .86) return null;                                  // ivory / pale text stays readable
    else if (H >= 22 && H < 68) fam = "main";
    else if (H >= 300 || H < 22) fam = "acc";
    else if (H >= 165 && H < 300) fam = "sky";
    if (!fam) return null;
    var t = TGT[fam], ref = REF[fam], o;
    if (fam === "bg") o = hsl2rgb(t[0] + hd(H, ref[0]) * .15, cl(t[1] * (S / Math.max(.08, ref[1])) * .9, 0, .9), cl(L + (t[2] - ref[2]) * (1 - L / .2), .01, .26));
    else o = hsl2rgb(t[0] + hd(H, ref[0]) * .3, cl(t[1] * (S / Math.max(.1, ref[1])), 0, 1), cl(L + (t[2] - ref[2]) * (1 - Math.abs(L - ref[2]) * 1.2), .08, .92));
    return o.map(function (v) { return Math.round(cl(v, 0, 255)); });
  }
  var COLRX = /#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,\/]+([\d.]+%?))?\s*\)/gi;
  function recolorStr(v) {
    if (!TGT || !v) return v;
    return v.replace(COLRX, function (m, hx, r, g, b, a) {
      var rgb, al = null;
      if (hx) { if (hx.length === 4 || hx.length === 8) { al = hx.length === 4 ? parseInt(hx[3] + hx[3], 16) / 255 : parseInt(hx.slice(6), 16) / 255; hx = hx.length === 4 ? hx.slice(0, 3) : hx.slice(0, 6); } rgb = hex2rgb(hx); }
      else { rgb = [+r, +g, +b]; if (a != null) al = /%$/.test(a) ? parseFloat(a) / 100 : +a; }
      var n = mapRGB(rgb[0], rgb[1], rgb[2]); if (!n) return m;
      return al == null ? "rgb(" + n.join(",") + ")" : "rgba(" + n.join(",") + "," + (+al.toFixed(3)) + ")";
    });
  }
  function lumH(hex) { return hex2rgb(hex).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [.2126, .7152, .0722][i]; }, 0); }
  function inkOn(hex) { var l = lumH(hex); return (l + .05) / .055 > 1.05 / (l + .05) ? "#1a1208" : "#ffffff"; }
  function rgba(hex, a) { var c = hex2rgb(hex); return "rgba(" + c.join(",") + "," + a + ")"; }

  /* ---------------- style engine: rewrites declared CSS (and keeps originals to undo) ---------------- */
  function fontSet(st) { var fs = FONTSETS[st.font] || null, h = HEADS[st.head], b = BODIES[st.body];
    if (!h && !b) return fs; var o = fs ? { url: fs.url, H: fs.H, S: fs.S, B: fs.B } : { url: "", H: null, S: null, B: null };
    var urls = o.url ? [o.url] : []; if (h) { o.H = h[1]; o.S = h[1]; urls.push(h[0]); } if (b) { o.B = b[1]; urls.push(b[0]); } o.url = urls.join("&family=");
    if (!o.H) o.H = null; if (!o.B) o.B = null; return o; }
  /* font names the designs are built with, sorted into headline vs body roles (longest names first) */
  var KH = ["Cormorant Garamond", "Cormorant SC", "Cormorant", "Playfair Display", "DM Serif Display", "Libre Baskerville", "Merriweather", "EB Garamond", "Crimson Pro", "Crimson Text", "Source Serif 4", "Source Serif Pro",
    "Cinzel", "Marcellus", "Prata", "Cardo", "Spectral", "Fraunces", "Alegreya", "Abril Fatface", "Tenor Sans", "PT Serif", "Bitter", "Lora", "Orbitron", "Rajdhani", "Montserrat", "Poppins", "Bebas Neue", "Oswald",
    "Josefin Sans", "Raleway", "Archivo Black", "Dancing Script", "Great Vibes", "Fredoka", "Righteous", "Pacifico", "Baloo 2", "Chakra Petch", "Georgia"];
  var KB = ["Source Sans 3", "Source Sans Pro", "Merriweather Sans", "Nunito Sans", "Alegreya Sans", "Open Sans", "Work Sans", "DM Sans", "PT Sans", "Nunito", "Lato", "Inter", "Roboto", "Karla", "Quicksand", "Calibri", "Segoe UI"];
  function nameRx(list) { return new RegExp("(['\"]?)\\b(" + list.map(function (s) { return s.replace(/ /g, "\\s"); }).join("|") + ")\\b\\1(?![\\w-])", "gi"); }
  var RXH = nameRx(KH), RXB = nameRx(KB);
  var MOT = {}; MOTION.forEach(function (m) { MOT[m[0]] = m; });
  var COR = {}; CORNERS.forEach(function (c) { COR[c[0]] = c; });
  var ORIG = [];   // [{st:CSSStyleDeclaration, p:name, v:value, pr:priority}]
  var captured = false;
  function eachRule(list, fn) { for (var i = 0; i < list.length; i++) { var r = list[i]; if (r.style) fn(r.style); if (r.cssRules) eachRule(r.cssRules, fn); } }
  function capture() {
    if (captured) return; captured = true;
    for (var i = 0; i < D.styleSheets.length; i++) { var sh = D.styleSheets[i], rules; if (sh.ownerNode && /^mk-/.test(sh.ownerNode.id || "")) continue; try { rules = sh.cssRules; } catch (e) { continue; }
      eachRule(rules, function (st) { for (var j = 0; j < st.length; j++) { var p = st[j]; ORIG.push({ st: st, p: p, v: st.getPropertyValue(p), pr: st.getPropertyPriority(p) }); } }); }
    D.querySelectorAll("[style]").forEach(function (el) { el.__mko = el.getAttribute("style"); });
    D.querySelectorAll("svg [fill],svg [stroke],svg [stop-color]").forEach(function (el) { el.__mka = { fill: el.getAttribute("fill"), stroke: el.getAttribute("stroke"), stop: el.getAttribute("stop-color") }; });
  }
  function scaleLen(v, f) { return v.replace(/(-?[\d.]+)(px|rem|em)\b/g, function (m, n, u) { n = +n; if (u === "px" && n >= 99) return m; if (u !== "px" && n >= 6) return m; return (+(n * f).toFixed(3)) + u; }); }
  function scaleTime(v, f) { return v.replace(/([\d.]+)(ms|s)\b/g, function (m, n, u) { return f === 0 ? "0.01s" : (+(n * f).toFixed(3)) + u; }); }
  var CORNERP = { "border-top-left-radius": 0, "border-top-right-radius": 1, "border-bottom-right-radius": 2, "border-bottom-left-radius": 3 };
  function cornerVal(p, v, c) {
    if (!c || c[0] === "original") return v;
    if (!c[3]) return /%/.test(v) ? v : scaleLen(v, c[2]);
    if (/%|\//.test(v)) return v;
    var toks = v.trim().split(/\s+/), m = toks.map(function (t) { var x = t.match(/^(-?[\d.]+)(px|rem|em)$/); return x ? [+x[1], x[2]] : null; });
    if (m.some(function (x) { return !x; })) return v;
    var big = m.reduce(function (a, x) { return Math.max(a, x[0] * (x[1] === "px" ? 1 : 16)); }, 0);
    if (!big || big >= 99) return v;                                   // square stays square, pills/circles stay pills
    var r = Math.max(6, big);
    function out(k) { return Math.round(r * c[3][k] * 10) / 10 + "px"; }
    if (p === "border-radius") return [0, 1, 2, 3].map(out).join(" ");
    if (CORNERP.hasOwnProperty(p)) return out(CORNERP[p]);
    return v;
  }
  var BTN = ".btn,a.btn,button.btn,.button,a.button,.cta,a.cta,button.cta,[class*='btn-'],[class*='-btn'],[class*='btn-quote'],[data-cta],button[type=submit],input[type=submit]";
  function buttonCSS(k, A, B) {
    var ink = inkOn(A), S = "{", E = "}", sel = ":is(" + BTN + ")";
    var css = {
      pill: "border-radius:999px!important",
      block: "border-radius:8px!important;box-shadow:0 5px 0 rgba(0,0,0,.5)!important;text-transform:uppercase;letter-spacing:.04em",
      outline: "background:transparent!important;color:" + A + "!important;border:2px solid currentColor!important;box-shadow:0 0 14px " + rgba(A, .4) + "!important",
      soft: "border-radius:14px!important;background:" + A + "!important;color:" + ink + "!important;border:0!important;box-shadow:0 8px 22px rgba(0,0,0,.4)!important",
      square: "border-radius:0!important;text-transform:uppercase!important;letter-spacing:.14em!important;border:1px solid " + A + "!important",
      ghost: "background:transparent!important;border:0!important;box-shadow:none!important;color:" + A + "!important;text-decoration:underline!important;text-underline-offset:5px;text-decoration-thickness:2px",
      gradient: "background:linear-gradient(135deg," + A + "," + B + ")!important;color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.55);border:0!important;border-radius:999px!important",
      glass: "background:rgba(255,255,255,.12)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.4)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)!important",
      emboss: "background:linear-gradient(180deg," + A + "," + B + " 160%)!important;color:" + ink + "!important;border-radius:10px!important;border:0!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -3px 0 rgba(0,0,0,.25),0 3px 8px rgba(0,0,0,.45)!important",
      double: "background:transparent!important;border:4px double " + A + "!important;color:" + A + "!important;border-radius:6px!important;box-shadow:none!important",
      ribbon: "border-radius:0!important;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%);padding-right:calc(1.1em + 14px)!important",
      halo: "border-radius:999px!important;box-shadow:0 0 0 3px " + rgba(A, .35) + ",0 0 30px " + rgba(A, .75) + "!important",
      sweep: "background:transparent linear-gradient(" + A + "," + A + ") no-repeat 0 100%/100% 3px!important;border:0!important;border-radius:0!important;color:" + A + "!important;box-shadow:none!important",
      stamp: "background:transparent!important;border:2px dashed " + A + "!important;color:" + A + "!important;border-radius:8px!important;transform:rotate(-1.5deg);box-shadow:none!important",
      elegant: "background:transparent!important;color:" + A + "!important;border:1px solid " + A + "!important;border-radius:2px!important;font-style:italic!important;letter-spacing:.06em!important;font-family:Georgia,'Times New Roman',serif!important;box-shadow:none!important",
      candle: "background:radial-gradient(circle at 50% 130%,#ffe2a0," + A + " 55%," + B + ")!important;color:#1a1208!important;border:0!important;border-radius:12px!important;box-shadow:0 0 18px " + rgba(A, .6) + "!important;animation:mkcandle 2.8s ease-in-out infinite",
      lifted: "border-radius:12px!important;transform:translateY(-3px);box-shadow:0 12px 26px rgba(0,0,0,.55)!important;transition:transform .2s,box-shadow .2s",
      tag: "border-radius:0 8px 8px 0!important;clip-path:polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%);padding-left:calc(1em + 12px)!important",
      capsule: "background:" + A + "!important;color:" + ink + "!important;border:0!important;border-left:7px solid " + B + "!important;border-radius:4px 999px 999px 4px!important"
    }[k];
    if (!css) return "";
    var extra = k === "lifted" ? sel + ":hover{transform:translateY(-5px)!important}" : k === "sweep" ? sel + ":hover{background-size:100% 100%!important;color:" + ink + "!important}" : "";
    return sel + S + css + E + extra + "@keyframes mkcandle{0%,100%{box-shadow:0 0 16px " + rgba(A, .55) + "}45%{box-shadow:0 0 26px " + rgba(A, .85) + "}60%{box-shadow:0 0 12px " + rgba(A, .45) + "}}";
  }
  function motionCSS(x) {
    var SEC = "main section,main article,[class*='card'],[class*='tile']", CTA = ":is(" + BTN + ")", c = "";
    if (x === "fade") c = ":where(" + SEC + "){animation:mkfade 1.1s ease both}@keyframes mkfade{from{opacity:0}to{opacity:1}}";
    if (x === "rise") c = ":where(" + SEC + "){animation:mkrise .9s cubic-bezier(.2,.8,.3,1) both}@keyframes mkrise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}";
    if (x === "float") c = ":where([class*='card'],[class*='tile']):nth-child(odd){animation:mkfloat 6s ease-in-out infinite}:where([class*='card'],[class*='tile']):nth-child(even){animation:mkfloat 7s ease-in-out -2s infinite}@keyframes mkfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}";
    if (x === "breathe") c = CTA + "{animation:mkbreathe 3.2s ease-in-out infinite!important}@keyframes mkbreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}";
    if (x === "flicker") c = CTA + "{animation:mkflk 2.4s steps(1,end) infinite!important}@keyframes mkflk{0%{filter:brightness(1)}20%{filter:brightness(1.12)}30%{filter:brightness(.96)}55%{filter:brightness(1.18)}70%{filter:brightness(1.02)}}";
    if (x === "drift") c = "#dsu-hero video,#dsu-hero img,[class*='hero'] video,[class*='hero'] img{animation:mkdrift 22s ease-in-out infinite alternate!important;transform-origin:50% 40%}@keyframes mkdrift{from{transform:scale(1)}to{transform:scale(1.09) translate(-1.5%,-1%)}}";
    if (x === "glow") c = "h1,h2{animation:mkglow 4s ease-in-out infinite}@keyframes mkglow{0%,100%{text-shadow:0 0 0 transparent}50%{text-shadow:0 0 18px " + rgba(PAL ? PAL.main : "#d9a441", .55) + "}}";
    if (x === "lift") c = ":where([class*='card'],[class*='tile'],button,a){transition:transform .25s ease,box-shadow .25s ease}:where([class*='card'],[class*='tile']):hover{transform:translateY(-6px);box-shadow:0 16px 30px rgba(0,0,0,.45)}" + CTA + ":hover{transform:translateY(-3px)}";
    if (x === "procession") { c = "@keyframes mkproc{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}"; for (var i = 1; i <= 12; i++) c += ":where([class*='card'],[class*='tile'],li,nav button):nth-child(" + i + "){animation:mkproc .6s ease " + (i * .09).toFixed(2) + "s both}"; }
    return c ? "@media (prefers-reduced-motion:no-preference){" + c + "}" : "";
  }
  function iconCSS(k, A) {
    var I = ".mk-ico", mh = TGT ? TGT.main[0] : 39;
    return ({
      tint: I + "{filter:grayscale(1) sepia(1) saturate(4) hue-rotate(" + Math.round(mh - 50) + "deg) brightness(1.05)}",
      glow: I + "{filter:grayscale(1) brightness(1.6) drop-shadow(0 0 6px " + A + ")}",
      mono: I + "{filter:grayscale(1) contrast(1.1)}",
      soft: I + "{filter:saturate(.45);opacity:.72}",
      goldleaf: I + "{filter:grayscale(1) sepia(1) saturate(3.2) brightness(1.15) drop-shadow(0 0 3px rgba(217,164,65,.7))}",
      silver: I + "{filter:grayscale(1) brightness(1.35) contrast(.9) drop-shadow(0 0 3px rgba(200,215,235,.8))}",
      candle: I + "{filter:sepia(.8) saturate(1.6) drop-shadow(0 0 8px rgba(255,180,80,.85))}",
      stained: I + "{filter:saturate(2.2) contrast(1.15) drop-shadow(0 0 2px #000) drop-shadow(0 0 7px " + A + ")}",
      circle: I + "{display:inline-grid!important;place-items:center;width:1.9em;height:1.9em;border-radius:50%;background:" + rgba(A, .18) + ";border:1.5px solid " + A + ";line-height:1}",
      square: I + "{display:inline-grid!important;place-items:center;width:1.9em;height:1.9em;border-radius:6px;background:" + rgba(A, .16) + ";border:1.5px solid " + A + ";line-height:1}",
      outline: I + "{filter:drop-shadow(1px 0 0 " + A + ") drop-shadow(-1px 0 0 " + A + ") drop-shadow(0 1px 0 " + A + ") drop-shadow(0 -1px 0 " + A + ")}",
      chalk: I + "{filter:grayscale(1) brightness(0) invert(.94) drop-shadow(0 0 2px rgba(255,255,255,.4))}",
      big: I + "{font-size:1.3em;display:inline-block}",
      small: I + "{font-size:.82em;display:inline-block}"
    })[k] || "";
  }
  var CUR = {};
  function applyStyle(st) {
    st = st || {}; capture(); setPal(st.pal);
    var fs = fontSet(st), ts = +st.tsize || 1, cr = COR[st.corners] || null, mo = MOT[st.motion] || MOT.original, mf = mo[2];
    var FH = fs && fs.H ? fs.H.split(",")[0] : null, FB = fs && fs.B ? fs.B.split(",")[0] : null;
    ORIG.forEach(function (o) {
      var v = o.v, p = o.p;
      if (TGT) v = recolorStr(v);
      if ((FH || FB) && (p === "font-family" || p === "font" || p.indexOf("--") === 0) && /[a-z]/i.test(v)) { if (FH) v = v.replace(RXH, FH); if (FB) v = v.replace(RXB, FB); }
      if (ts !== 1 && p === "font-size") v = scaleLen(v, ts);
      if (cr && /radius/.test(p)) v = cornerVal(p, v, cr);
      if (mf !== 1 && /(animation|transition)-(duration|delay)$/.test(p)) v = scaleTime(v, mf);
      if (mf !== 1 && (p === "animation" || p === "transition")) v = scaleTime(v, mf);
      if (mf === 0 && p === "animation-iteration-count" && /infinite/.test(v)) v = "1";
      if (v !== o.st.getPropertyValue(p)) try { o.st.setProperty(p, v, o.pr); } catch (e) {}
    });
    D.querySelectorAll("[style]").forEach(function (el) { if (el.__mko == null) el.__mko = el.getAttribute("style"); var v = el.__mko; if (TGT) v = recolorStr(v); if (v !== el.getAttribute("style")) el.setAttribute("style", v); });
    D.querySelectorAll("svg [fill],svg [stroke],svg [stop-color]").forEach(function (el) { var a = el.__mka; if (!a) return;
      ["fill", "stroke", "stop"].forEach(function (k) { var orig = a[k]; if (orig == null) return; var nv = TGT ? recolorStr(orig) : orig; el.setAttribute(k === "stop" ? "stop-color" : k, nv); }); });
    // extra sheet for fonts / icons / buttons / motion / tools
    var css = "", A = PAL ? PAL.main : "#e8a92c", B = PAL ? PAL.accent : "#2f6fe0";
    if (fs && fs.url) { var L = D.getElementById("mk-font"); if (!L) { L = D.createElement("link"); L.id = "mk-font"; L.rel = "stylesheet"; D.head.appendChild(L); } L.href = "https://fonts.googleapis.com/css2?family=" + fs.url + "&display=swap"; }
    if (FH) css += "h1,h2,h3,h4,h5,h6{font-family:" + fs.H + "!important}";
    if (FB) css += "body{font-family:" + fs.B + "}";
    var CVS = "canvas:not(#dh-fx)" + (st.fx ? ":not(#fp-fx)" : "");   /* a background effect picked on purpose stays visible */
    if (mo[3] === 0) css += CVS + "{opacity:0!important}";
    else if (mo[3] < 1) css += CVS + "{opacity:" + mo[3] + "!important}";
    if (mf === 0) css += "*{scroll-behavior:auto!important}";
    if (mo[4]) css += motionCSS(mo[4]);
    if (st.icons && st.icons !== "original") css += iconCSS(st.icons, A);
    if (st.buttons && st.buttons !== "original") css += buttonCSS(st.buttons, A, B);
    var S2 = D.getElementById("mk-css"); if (!S2) { S2 = D.createElement("style"); S2.id = "mk-css"; D.head.appendChild(S2); } S2.textContent = css;
    if (st.icons && st.icons !== "original") tagIcons();
    bgFx(st.fx || "");
    if (!PART) mascot(st);   /* the small crew mascot shows on every design (data-nomz only blocked the old walking mascot) */
    if (!PART) toolDock(st.tools || []);
    CUR = st;
    frames().forEach(function (f) { try { f.contentWindow.postMessage({ mk: "style", st: st }, "*"); } catch (e) {} });
  }
  /* ---------- background effects (assets/fp-fx.js, Nov 8 2026): every design has its own; the Vision Board can swap in any of them ----------
     st.fx = an effect id from FPFX.list ("" = the design's own). A design without fp-fx.js gets the script added on the fly. */
  var FXS = { want: null, orig: undefined };
  function fxOwn() { var s = D.querySelector('script[src*="fp-fx.js"]:not([data-mk])'); return s ? (s.getAttribute("data-fx") || "motes") : ""; }
  function bgFx(id) {
    if (FXS.orig === undefined) FXS.orig = fxOwn();
    FXS.want = id; var cv = D.getElementById("fp-fx");
    if (W.FPFX && W.FPFX.set) {
      var go = id || FXS.orig;
      if (go) { if (W.FPFX.get && W.FPFX.get() !== go) W.FPFX.set(go); if (cv) cv.style.display = ""; }
      else if (cv) cv.style.display = "none";          /* the design had no effect of its own: switch ours off again */
      return; }
    if (!id || FXS.loading) return;
    FXS.loading = 1; var sc = D.createElement("script"); sc.setAttribute("data-mk", "1"); sc.setAttribute("data-fx", id);
    sc.src = "assets/fp-fx.js?v=1";   /* designs live next to the assets folder */
    sc.onload = function () { FXS.loading = 0; bgFx(FXS.want || ""); };
    sc.onerror = function () { FXS.loading = 0; };
    D.body.appendChild(sc); }
  /* ---------- picked helper tools: a slim "Helper tools" tab on the left edge of the site opens each tool's live demo ---------- */
  function toolDock(ids) {
    var T = W.parent !== W && W.parent.FP_TOOLS ? W.parent.FP_TOOLS : (W.FP_TOOLS || null), tab = D.getElementById("mk-tl");
    if (!ids.length) { if (tab) tab.remove(); var o0 = D.getElementById("mk-tlo"); if (o0) o0.remove(); return; }
    if (!D.getElementById("mk-tlcss")) { var c = D.createElement("style"); c.id = "mk-tlcss"; c.textContent =
      "#mk-tl{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147482500;writing-mode:vertical-rl;rotate:180deg;font:700 12px/1 Lato,Inter,Arial,sans-serif;letter-spacing:.06em;padding:12px 7px;border:1px solid #e8a92c;border-left:0;border-radius:10px 0 0 10px;background:rgba(11,21,48,.92);color:#f7f0e3;cursor:pointer;box-shadow:0 0 14px rgba(232,169,44,.35)}" +
      "#mk-tl:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
      "#mk-tlo{position:fixed;inset:0;z-index:2147483100;background:rgba(5,9,22,.72);display:flex;align-items:center;justify-content:center;padding:12px}" +
      "#mk-tlo .bx{position:relative;width:min(760px,100%);height:min(560px,100%);background:#0b1530;border:1px solid #e8a92c;border-radius:16px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6)}" +
      "#mk-tlo iframe{width:100%;height:100%;border:0;display:block}#mk-tlo .x{position:absolute;right:8px;top:8px;z-index:2;width:34px;height:34px;border-radius:50%;border:1px solid #e8a92c;background:#16264f;color:#f7f0e3;font:700 15px/1 Arial;cursor:pointer}";
      D.head.appendChild(c); }
    if (!tab) { tab = D.createElement("button"); tab.type = "button"; tab.id = "mk-tl"; D.body.appendChild(tab);
      tab.onclick = function () { var o = D.createElement("div"); o.id = "mk-tlo"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Helper tools");
        o.innerHTML = '<div class="bx"><button type="button" class="x" aria-label="Close">✕</button><iframe title="Helper tools" src="mix/tools/helper-tools.html?embed=1&only=' + encodeURIComponent((tab.dataset.ids || "")) + '"></iframe></div>';
        D.body.appendChild(o); o.querySelector(".x").onclick = function () { o.remove(); }; o.addEventListener("click", function (e) { if (e.target === o) o.remove(); }); o.querySelector(".x").focus(); }; }
    tab.dataset.ids = ids.join(","); tab.textContent = "✚ Helper tools (" + ids.length + ")"; tab.setAttribute("aria-label", "Open helper tools: " + ids.length + " picked" + (T ? "" : ""));
  }
  /* her picked mascot lives on her site: greets, can be tapped, cheers when a form is sent */
  /* ---------- Mascot host: her picked mascot hosts the site in its own voice (Oct 30 2026) ----------
     greets by time of day / returning visitor, talks on each page, jokes with the tool belt, reacts to the quote form,
     nudges after idling, and opens a tap menu (joke, what we clean, free quote, call, tour). Caps keep it from getting annoying.
     Oct 31 2026 (Matthias Love): the mascot is ALIVE now, not a still picture. Spritz (m01) is cut into moving parts
     (mix/mascots/rig/m01-*.webp: body, legs, waving hand, spray mist) plus eyelids drawn in code. A small animation
     engine runs every frame: breathing, blinking, walking on two legs across the bottom of the screen, leaning toward
     the visitor's finger/mouse, squash-and-stretch while talking (follows the real voice when voice is on), waving,
     pointing at the section it's talking about, spritzing mist + sparkles, fidgeting when idle, and a guided
     "Show me around" tour that walks visitors through every page. Other mascots get the same engine as one piece. */
  /* Audio made by the top page plays after any tap there (an iframe's own Audio needs a tap inside the iframe). */
  /* iPhones (Safari) only let a sound play if that same audio player was started during a tap. So every voice player is
     registered here, and the visitor's first tap anywhere (the film's Skip, the mixer, the site) "unlocks" each one with a
     tenth of a second of silence. After that, Spritz, Sudsy and the tools can talk on their own timers. */
  W.DSU_AUDIO = W.DSU_AUDIO || (function () { var P = W; try { if (W.parent !== W && W.parent.Audio) P = W.parent; } catch (e) {}
    var reg = P.__dsuAud = P.__dsuAud || [], SIL = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAykAWlpaWlpaWlpaWlpaWlpaWnt7e3t7e3t7e3t7e3t7e3t7nJycnJycnJycnJycnJycnL29vb29vb29vb29vb29vb293t7e3t7e3t7e3t7e3t7e3t7/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCowAAAAAAAAMpso+sIAAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";
    function unlock() { reg.forEach(function (a) { if (a.__ok) return; if (!a.paused) { a.__ok = 1; return; }
      try { a.src = SIL; var pr = a.play(); a.__ok = 1; var stop = function () { if (a.src === SIL) a.pause(); }; if (pr && pr.then) pr.then(stop, function () { a.__ok = 0; }); else stop(); } catch (e) {} }); }
    [D, P.document].forEach(function (d) { ["touchend", "pointerup", "click", "keydown"].forEach(function (ev) { try { d.addEventListener(ev, unlock, true); } catch (e) {} }); });
    return function () { var a = new P.Audio(); a.preload = "auto"; reg.push(a); return a; }; })();
  var MZ = { id: null, said: {}, lastAuto: 0, busy: 0, tour: 0 }, CUTS = { m01: 1, m02: 1, m12: 1 }, VOICED = { m01: 1, m02: 1, m12: 1 }, MZA = null;
  /* rigs: parts cut from the cutout (same 288x420 canvas). Percentages are of that canvas. */
  var RIGS = { m01: { parts: ["legl", "legr", "body", "hand", "mist"], hipL: "29% 82%", hipR: "47.5% 82%", shoulder: "59% 51%", nozzle: "59% 5%",
    eyes: [[21.9, 40.2, 15.3, 10.7], [40.6, 37.6, 13.9, 11.4]], lid: "linear-gradient(180deg,#0a5ccf,#2a80ea 80%)" } };
  /* Oct 31 2026 PM: realistic 3D video Spritz. Each move is a short see-through animated clip (mix/mascots/vid/<id>-<move>.webp).
     The life engine still walks/hops/leans him; the clip picks what his face and body do: idle, talk (while speaking), wave, point, spritz, laugh. */
  var VIDS = { m01: { ar: "282/300", loops: { idle: 1, talk: 1 }, len: { wave: 4.6, point: 4.6, spritz: 4.6, laugh: 4.6 } },
    m02: { ar: "305/280", loops: { idle: 1, talk: 1 }, len: { wave: 4.6, point: 4.6, spritz: 4.6, laugh: 4.6 } } };
  var PAGEKEY = { home: "home", video: "home", why: "why", services: "svc", svc: "svc", about: "fnd", fnd: "fnd", reviews: "rev", rev: "rev", faq: "faq", contact: "ct", ct: "ct", quote: "quote" };
  var TOUR = ["home", "why", "services", "about", "reviews", "faq", "contact", "quote"];
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function mzLines() { return (W.MZ_SCRIPTS && W.MZ_SCRIPTS[MZ.id] && W.MZ_SCRIPTS[MZ.id].lines) || null; }
  function mzMuted() { return ls("dsuMzMute") === "1"; }
  var RM = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- the life engine ---------------- */
  var R = { x: 0, tx: 0, ph: 0, lean: 0, leanT: null, amp: 0, talkTo: 0, hop: -9, wave: -9, point: null, puff: -9, blink: 0, nextBlink: 2, px: null, fid: 6, home: 0, raf: 0, last: 0, an: null, buf: null, ctx: null };
  function now() { return performance.now() / 1000; }
  function btnW() { var b = D.querySelector("#mk-mz .mk-b"); return b ? b.getBoundingClientRect().width || 90 : 90; }
  function homeCX() { return innerWidth - 8 - btnW() / 2; }
  function clampX(x) { return Math.max(btnW() / 2 + 8 - homeCX(), Math.min(0, x)); }
  function mzWalk(clientX) { R.tx = clampX(clientX - homeCX()); }
  function mzHome() { R.tx = 0; R.point = null; }
  function mzHop(cls) { var t = now(); if (cls === "wave") { R.wave = t; vidOne("wave"); } else R.hop = t; }
  function mzPuff(n, big) { R.puff = now(); if (big) vidOne("spritz"); var fx = D.querySelector("#mk-mz .mk-fx"); if (!fx || RM) return;
    for (var i = 0; i < (n || 6); i++) { var s = D.createElement("i"); s.textContent = i % 3 ? "✦" : "•"; var a = (-20 - Math.random() * 50) * Math.PI / 180, d = 40 + Math.random() * 70;
      s.style.cssText = "--dx:" + Math.round(Math.cos(a) * d) + "px;--dy:" + Math.round(Math.sin(a) * d) + "px;animation-delay:" + (i * 40) + "ms;font-size:" + (8 + Math.random() * 9) + "px;color:" + (i % 2 ? "#fff4d6" : "#d9a441");
      fx.appendChild(s); setTimeout(function (el) { el.remove(); }.bind(null, s), 1500); } }
  function mzPointAt(el) { var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null; if (!r || r.width < 30) return;
    var bw = btnW(), cx = r.left + r.width / 2, x;
    if (r.width > innerWidth * .7) x = innerWidth * (.55 + Math.random() * .25);            // full-width page: stroll a bit and gesture at it
    else if (r.right + bw + 16 < innerWidth) x = r.right + bw / 2 + 10;                      // stand just right of the panel
    else if (r.left - bw - 16 > 0) x = r.left - bw / 2 - 10;                                 // or just left of it
    else x = cx;
    mzWalk(x); R.point = { x: cx, y: r.top + r.height / 2, until: now() + 7 }; }
  function talkAmp(t) {
    if (MZA && !MZA.paused && !MZA.ended) {
      if (R.an) { R.an.getByteTimeDomainData(R.buf); var s = 0; for (var i = 0; i < R.buf.length; i++) { var v = (R.buf[i] - 128) / 128; s += v * v; } return Math.min(1, Math.sqrt(s / R.buf.length) * 5); }
      return .55 + .45 * Math.sin(t * 19) * Math.sin(t * 6.1);
    }
    if (t < R.talkTo) { var a = Math.abs(Math.sin(t * 15.5)) * (.55 + .45 * Math.sin(t * 4.7)); return t > R.talkTo - .25 ? a * (R.talkTo - t) * 4 : a; }
    return 0; }
  function frame() {
    R.raf = requestAnimationFrame(frame);
    var w = D.getElementById("mk-mz"); if (!w || !w.isConnected) return;
    var t = now(), dt = Math.min(.05, t - (R.last || t)); R.last = t;
    var rig = w.querySelector(".mk-rig"); if (!rig) return;
    if (rig.dataset.vid) vidTick(rig, t);
    /* walk */
    var dx = R.tx - R.x, walking = Math.abs(dx) > 1.5;
    if (walking) { var sp = Math.min(Math.abs(dx), (MZ.tour ? 260 : 150) * dt * (Math.abs(dx) > 40 ? 1 : .6)); R.x += dx > 0 ? sp : -sp; R.ph += dt * 10.5; }
    else if (R.ph) { var r0 = R.ph % Math.PI; R.ph = r0 < .2 || r0 > Math.PI - .2 ? 0 : R.ph + dt * 10.5; }
    w.style.transform = "translateX(" + R.x.toFixed(1) + "px)";
    var leftSide = (homeCX() + R.x) < innerWidth * .5; w.classList.toggle("lf", leftSide);
    /* talking amplitude (smoothed) */
    var a = talkAmp(t); R.amp += (a - R.amp) * Math.min(1, dt * 22);
    /* lean: walking direction > pointing target > visitor's pointer > gentle sway */
    var want = Math.sin(t * .9) * 1.2;
    if (R.px !== null && t - R.pxT < 4) want = Math.max(-5, Math.min(5, (R.px - (homeCX() + R.x)) / innerWidth * 14));
    if (R.point && t < R.point.until) want = R.point.x < homeCX() + R.x ? -7 : 7;
    if (walking) want = dx > 0 ? 7 : -7;
    if (t - R.look < 2.4) want = Math.sin((t - R.look) * 2.6) * 8;
    R.lean += (want - R.lean) * Math.min(1, dt * 5);
    /* hop (parabola with squash on take-off and landing) */
    var h = t - R.hop, hy = 0, sq = 0; if (h >= 0 && h < .62) { var k = h / .62; hy = Math.sin(k * Math.PI) * 26; sq = k < .12 ? (k / .12) * .1 : k > .88 ? ((1 - k) / .12) * .12 : -.06; }
    var bob = walking || R.ph ? Math.abs(Math.sin(R.ph)) * 5 : 0, breathe = Math.sin(t * 2.3) * .013;
    var sx = 1 + sq + R.amp * .035 - breathe * .4, sy = 1 - sq - R.amp * .045 + breathe + (walking ? Math.abs(Math.cos(R.ph)) * .02 : 0);
    rig.style.transform = "translateY(" + (-(hy + bob)).toFixed(1) + "px) rotate(" + R.lean.toFixed(2) + "deg) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")";
    /* legs: alternate steps while walking, little knee-bounce on landing */
    var L = rig.querySelector(".legl"), Rg = rig.querySelector(".legr");
    if (L && Rg) { var s1 = walking || R.ph ? Math.sin(R.ph) : 0, land = h > .5 && h < .7 ? Math.sin((h - .5) / .2 * Math.PI) * 4 : 0;
      L.style.transform = "translateY(" + (-Math.max(0, s1) * 5).toFixed(1) + "px) rotate(" + (s1 * 13 + land).toFixed(1) + "deg)";
      Rg.style.transform = "translateY(" + (-Math.max(0, -s1) * 5).toFixed(1) + "px) rotate(" + (-s1 * 13 - land).toFixed(1) + "deg)"; }
    else if (walking) rig.style.transform += " rotate(" + (Math.sin(R.ph) * 5).toFixed(1) + "deg)";
    /* hand: wave > point > talk gestures > idle drift */
    var hand = rig.querySelector(".hand");
    if (hand) { var wv = t - R.wave, ang = Math.sin(t * 1.4) * 3;
      if (R.amp > .05) ang += Math.sin(t * 7) * 9 * R.amp;
      if (R.point && t < R.point.until) ang = R.point.x < homeCX() + R.x ? -28 + Math.sin(t * 3) * 3 : 10 + Math.sin(t * 3) * 3;
      if (wv >= 0 && wv < 1.5) ang = Math.sin(wv * 13) * 18 * (1 - wv / 1.5) - 4;
      hand.style.transform = "rotate(" + ang.toFixed(1) + "deg)"; }
    /* mist: a puff out of the nozzle (also a soft puff every few seconds while talking) */
    var mist = rig.querySelector(".mist");
    if (mist) { if (R.amp > .3 && t - R.puff > 3.2) mzPuff(3); var p = t - R.puff, o = 0, sc = .3;
      if (p >= 0 && p < 1.1) { o = p < .12 ? p / .12 : 1 - (p - .12) / .98; sc = .35 + Math.min(1, p / .5) * .8; }
      mist.style.opacity = Math.max(0, o).toFixed(2); mist.style.transform = "scale(" + sc.toFixed(2) + ")"; }
    /* blink (sometimes a double blink); eyes squint a little on big words */
    var lids = rig.querySelectorAll(".lid");
    if (lids.length) { if (t > R.nextBlink) { R.blink = t; R.nextBlink = t + 2.2 + Math.random() * 3.6; if (Math.random() < .22) R.dbl = t + .32; }
      var b = Math.max(bl(t - R.blink), R.dbl ? bl(t - R.dbl) : 0), sqz = R.amp > .7 ? .12 : 0;
      for (var i = 0; i < lids.length; i++) lids[i].style.transform = "scaleY(" + Math.max(b, sqz).toFixed(2) + ")"; }
    /* idle fidgets so it never looks frozen */
    if (!walking && !MZ.tour && t > R.fid && Date.now() - MZ.busy > 5000 && !(R.point && t < R.point.until)) {
      R.fid = t + 7 + Math.random() * 8; var pick = Math.random();
      if (pick < .25) R.look = t; else if (pick < .45) mzHop("hop"); else if (pick < .6) mzPuff(4, 1); else if (pick < .75) mzHop("wave");
      else if (R.x > -20) { mzWalk(homeCX() - 60 - Math.random() * 120); R.home = t + 3; } else mzHome(); }
    if (R.home && t > R.home && !MZ.tour) { R.home = 0; if (Date.now() - MZ.busy > 3000) mzHome(); else R.home = t + 2; }
  }
  function vidPlay(rig, clip) { var id = rig.dataset.vid, imgs = rig.querySelectorAll(".vid"); if (imgs.length < 2) return;
    var front = rig.querySelector(".vid.on") || imgs[0], back = front === imgs[0] ? imgs[1] : imgs[0];
    R.vn = (R.vn || 0) + 1; var n = R.vn; R.clip = clip;
    back.onload = function () { if (n !== R.vn) return; back.classList.add("on"); front.classList.remove("on"); };
    back.src = "mix/mascots/vid/" + id + "-" + clip + ".webp?p=" + (VIDS[id].loops[clip] ? "l" : n); }
  function vidTick(rig, t) { var V = VIDS[rig.dataset.vid]; if (!V) return; var want, spk = t < R.talkTo || !!(MZA && !MZA.paused && !MZA.ended);
    if (R.point && t < R.point.until) want = "point";
    else if (spk) want = "talk";
    else if (R.one && t < R.one.until) want = R.one.clip;
    else want = "idle";
    if (R.pendLaugh && t > R.pendLaugh && !spk) { R.pendLaugh = 0; vidOne("laugh"); return; }
    if (want !== R.clip) { if ((want === "idle" || want === "talk") && R.clip && !V.loops[R.clip] && R.oneAt && t - R.oneAt < 1.2) return; vidPlay(rig, want); if (!V.loops[want]) R.oneAt = t; } }
  function vidOne(clip) { var rig = D.querySelector("#mk-mz .mk-rig"); if (!rig || !rig.dataset.vid) return; var V = VIDS[rig.dataset.vid]; R.one = { clip: clip, until: now() + (V.len[clip] || 4) }; }
  function bl(d) { return d >= 0 && d < .16 ? Math.sin(d / .16 * Math.PI) : 0; }
  function startLife() { if (R.raf || RM) return; R.look = -9; R.pxT = -9; R.last = 0; R.raf = requestAnimationFrame(frame);
    W.addEventListener("pointermove", function (e) { R.px = e.clientX; R.pxT = now(); }, { passive: true });
    W.addEventListener("resize", function () { R.tx = clampX(R.tx); R.x = clampX(R.x); }); }
  /* voice -> mouth: route the voice through an analyser after the first tap (browsers need a tap before audio graphs) */
  function hookAnalyser() { if (R.ctx || !MZA) return; try { var C = W.AudioContext || W.webkitAudioContext; if (!C) return; R.ctx = new C();
      var src = R.ctx.createMediaElementSource(MZA); R.an = R.ctx.createAnalyser(); R.an.fftSize = 512; R.buf = new Uint8Array(R.an.fftSize);
      src.connect(R.an); R.an.connect(R.ctx.destination); if (R.ctx.state === "suspended") R.ctx.resume(); } catch (e) { R.an = null; } }

  /* Browsers block sound until the first tap. If the greeting got blocked, say it out loud on the visitor's first tap anywhere (this page or the mixer around it). */
  var MZQ = null;
  function mzQueue(key) { if (MZQ) { MZQ = key; return; } MZQ = key; var fire = function () { try { var P = W.parent !== W ? W.parent : null; if (P && P.document.getElementById("intro")) { P.addEventListener("dsu:introdone", function () { setTimeout(fire, 400); }, { once: true }); return; } } catch (e) {} var k = MZQ; MZQ = null; [D, W.parent && W.parent !== W ? W.parent.document : null].forEach(function (d) { try { d && d.removeEventListener("pointerdown", fire, true); } catch (e) {} });
      if (k && !W.DSU_TOOL_BUSY && W.DSU_MZ_ON && W.DSU_MZ_ON()) setTimeout(function () { if (!W.DSU_TOOL_BUSY && !(MZA && !MZA.paused && !MZA.ended)) { var L = mzLines(); if (L && L[k]) mzSay(k, { hop: "wave" }); } }, 250); };
    [D, W.parent && W.parent !== W ? W.parent.document : null].forEach(function (d) { try { d && d.addEventListener("pointerdown", fire, true); } catch (e) {} }); }
  function mzA() { if (!MZA) { MZA = W.DSU_AUDIO(); MZA.addEventListener("ended", function () { MZ.busy = 0; }); } return MZA; }
  function mzVoice(key) { if (ls("dsuSnd") === "0" || W.DSU_TOOL_BUSY || mzMuted() || !VOICED[MZ.id]) return 0; try { mzA(); if (!MZA) { MZA = W.DSU_AUDIO(); MZA.addEventListener("ended", function () { MZ.busy = 0; }); }
      MZA.pause(); MZA.src = new URL("mix/voice/mz_" + MZ.id + "_" + key + ".mp3", D.baseURI).href; if (R.ctx && R.ctx.state === "suspended") R.ctx.resume(); var pr = MZA.play(); if (pr && pr.catch) pr.catch(function (e) { MZ.busy = 0; if (e && e.name === "NotAllowedError") mzQueue(key); }); return 1; } catch (e) { return 0; } }
  function mzBubble(html, ms) { var b = D.getElementById("mk-mzb"); if (!b) return; b.innerHTML = html; b.classList.add("on"); clearTimeout(MZ.t); if (ms) MZ.t = setTimeout(function () { b.classList.remove("on"); if (!MZ.tour && R.tx < 0 && !R.home) R.home = now() + 1.5; }, ms); }
  function mzEsc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mzSay(key, o) { o = o || {}; var L = mzLines(); if (!L || !L[key]) return; if (o.auto && mzMuted()) return;
    var t = L[key].replace(/\{first\}/g, o.first || "friend"); MZ.busy = Date.now(); MZ.last = key; var ms = Math.max(4200, t.length * 70);
    mzBubble(mzEsc(t), ms); mzHop(o.hop || "wave"); if (o.at) mzPointAt(o.at);
    if (!mzVoice(key)) R.talkTo = now() + Math.min(7, .6 + t.length * .055); return ms; }
  /* his natural rotation when tapped: hello, then a joke, a question, the free quote, a tip, how to call, another joke... */
  var ROT = ["greet", "j", "m_clean", "m_quote", "t", "j", "m_call", "t", "j"];
  function mzNext() { var L = mzLines(); if (!L) return; var n = +(ls("dsuMzRot") || 0); ls("dsuMzRot", String(n + 1)); var k = ROT[n % ROT.length];
    if (k === "greet") { var h = new Date().getHours(); mzSay(h < 12 ? "gm" : h < 17 ? "ga" : "ge", { hop: "wave" }); return; }
    if (k === "j") { var jn = +(ls("dsuMzJoke") || 0); ls("dsuMzJoke", String(jn + 1)); mzSay("j" + ((jn % 7) + 1), { hop: "hop" }); mzPuff(6); R.pendLaugh = now() + 1; return; }
    if (k === "t") { var tn = +(ls("dsuMzTip") || 0); ls("dsuMzTip", String(tn + 1)); mzSay("t" + ((tn % 4) + 1)); return; }
    mzSay(k, { hop: "hop" }); }
  W.DSU_MZ_TOURING = function () { return !!MZ.tour; };
  /* while the mixer is open, Keys runs the show: the mascot waves bye and steps away, then comes back when it closes */
  W.DSU_MZ_AWAY = function (on) { var w = D.getElementById("mk-mz"); if (!w) return;
    if (on) { if (w.style.display === "none") return; MZ.away = 1; mzStopTour(); if (MZA) MZA.pause(); R.talkTo = 0; mzBubble("Keys has got you from here. Bye for now!", 1300); mzHop("wave"); clearTimeout(MZ.awT); MZ.awT = setTimeout(function () { if (MZ.away) w.style.display = "none"; }, 1200); }
    else if (MZ.away) { MZ.away = 0; clearTimeout(MZ.awT); if (ls("dsuMzOff") !== "1") { w.style.display = ""; mzHop("wave"); var Lb = mzLines(); if (Lb && Lb.back) mzSay("back", { hop: "wave" }); else mzBubble("I'm back! Looking good.", 2500); } } };
  W.DSU_MZ_STOPTOUR = function () { mzStopTour(); if (MZA) MZA.pause(); R.talkTo = 0; };
  function mzMenu() { var L = mzLines(); if (!L) return; var name = (W.MZ_SCRIPTS[MZ.id] || {}).name || "me"; mzStopTour();
    var chips = [["snd", ls("dsuSnd") === "1" ? "🔇 Voice off" : "🔊 Talk out loud"], ["tour", "🗺️ Show me around"], ["joke", "😂 Tell me a joke"], ["clean", "🏠 Who do you serve?"], ["quote", "📝 Apply to live here"], ["call", "📞 Call Team Justified"], ["tip", "💡 A tip"], ["mute", mzMuted() ? "🔊 Talk more" : "🔇 Talk less"], ["hide", "🙈 Hide me"]];
    mzBubble('<b class="mk-mn">What can ' + mzEsc(name) + ' do for you?</b><span class="mk-chips">' + chips.map(function (c) { return '<button type="button" data-mz="' + c[0] + '">' + c[1] + '</button>'; }).join("") + '</span>', 12000); mzHop("wave");
    D.querySelectorAll("#mk-mzb [data-mz]").forEach(function (bt) { bt.addEventListener("click", function (e) { e.stopPropagation(); mzAct(bt.getAttribute("data-mz")); }); }); }
  function mzAct(a) {
    if (a === "hide") { mzOff(1); return; }
    if (a === "snd") { var on = ls("dsuSnd") !== "1"; ls("dsuSnd", on ? "1" : "0"); ls("dsuSfx", on ? "1" : "0"); try { W.dispatchEvent(new Event("dsu:snd")); } catch (e) {}
      if (on) mzSay(MZ.last && MZ.last.charAt(0) !== "j" ? MZ.last : "t1", { hop: "hop" }); else { if (MZA) MZA.pause(); R.talkTo = 0; mzBubble("Okay, I'll keep my voice down. I'll still pop up with tips.", 3500); } return; }
    if (a === "tour") mzTour();
    if (a === "joke") { var n = +(ls("dsuMzJoke") || 0), day = Math.floor(Date.now() / 864e5); var k = "j" + (((day + n) % 7) + 1); ls("dsuMzJoke", String(n + 1)); mzSay(k, { hop: "hop" }); mzPuff(8); R.pendLaugh = now() + 1; }
    if (a === "tip") { var m = +(ls("dsuMzTip") || 0); ls("dsuMzTip", String(m + 1)); mzSay("t" + ((m % 4) + 1)); }
    if (a === "clean") mzSay("m_clean");
    if (a === "quote") { mzSay("m_quote"); setTimeout(mzOpenQuote, 900); }
    if (a === "call") { mzSay("m_call"); setTimeout(function () { var t = D.querySelector('a[href^="tel:"]'); if (t) t.click(); else W.location.href = "tel:+17652880146"; }, 1600); }
    if (a === "mute") { ls("dsuMzMute", mzMuted() ? "0" : "1"); if (MZA) MZA.pause(); R.talkTo = 0; mzBubble(mzMuted() ? "Okay, I'll keep quiet. Tap me any time." : "Yay! I'll keep you company.", 3500); } }
  /* off switch: hides the mascot completely; a small pill brings it back. While hidden (or on "talk less"), the tool belt talks again. */
  function mzOff(off) { var w = D.getElementById("mk-mz"); ls("dsuMzOff", off ? "1" : "0"); mzStopTour(); if (MZA) MZA.pause(); R.talkTo = 0;
    if (w) w.style.display = off ? "none" : "";
    var p = D.getElementById("mk-back");
    var tgl = D.getElementById("mk-tog"); if (tgl) { tgl.classList.toggle("off", !!off); tgl.setAttribute("aria-pressed", off ? "false" : "true"); tgl.title = (off ? "Bring " : "Hide ") + ((((W.MZ_SCRIPTS || {})[MZ.id] || {}).name) || "the guide"); }
    if (off && !p && !tgl) { p = D.createElement("button"); p.id = "mk-back"; p.type = "button";
      p.style.cssText = "position:fixed;right:8px;bottom:" + (w ? w.style.bottom : "60px") + ";z-index:2147483000;font:700 12px/1 Inter,Arial,sans-serif;padding:7px 10px;border-radius:999px;border:1.5px solid #00b4ff;background:rgba(6,15,32,.85);color:#e8f4ff;cursor:pointer";
      p.textContent = "👋 Bring " + (((W.MZ_SCRIPTS || {})[MZ.id] || {}).name || "my guide") + " back"; p.onclick = function () { mzOff(0); mzHop("wave"); }; D.body.appendChild(p); }
    if (!off && p) p.remove();
    if (!off) { var tk = D.getElementById("talker"), x = tk && tk.querySelector(".tk-x"); if (tk && tk.classList.contains("show") && x) x.click();
      var b = D.getElementById("mk-mzb"); if (b) b.classList.remove("on"); } }
  W.DSU_MZ_SPEAK = function () { if (D.getElementById("mk-mz") && W.DSU_MZ_ON()) mzSay(MZ.last || "ga", { hop: "hop" }); };
  W.DSU_MZ_HUSH = function () { if (MZA) MZA.pause(); R.talkTo = 0; };
  W.DSU_MZ_ID = function () { return MZ.id; };
  W.DSU_MZ_ON = function () { var w = D.getElementById("mk-mz"); return !!(w && w.style.display !== "none"); };  /* "Talk less" only quiets the extra chatter; when she taps a tool, the mascot still tells her about that page */
  function mzOpenQuote() { var q = D.querySelector('.belt-tool[data-k="quote"],[data-open="quote"],.tool[data-k="quote"]'); if (q) { q.click(); return; }
    var m = man(); if (m && m.sections && m.sections.quote) run(m.sections.quote.show); }
  /* where a section is on screen right now (a swapped-in section from another design counts too) */
  function mzTarget(slot) { var f = OVER[slot]; if (f && f.style.display !== "none" && visRect(f)) return f;
    var m = man(), s = m && m.sections && m.sections[slot]; var el = s && D.querySelector(s.root); return visRect(el) ? el : null; }
  function mzPage(slot) { var pk = PAGEKEY[slot]; if (MZ.tour || !pk || MZ.said["p_" + pk]) return; if (Date.now() - MZ.busy < 6000) return; MZ.said["p_" + pk] = 1; mzSay("p_" + pk, { auto: 1, hop: "hop", at: mzTarget(slot) }); }
  W.DSU_MZ_PAGE = mzPage;
  /* guided tour: opens each page in order, walks over to it, points, and talks about it */
  function mzStopTour() { if (MZ.tour) { MZ.tour = 0; clearTimeout(MZ.tt); } }
  function mzTour() { var m = man(), L = mzLines(); if (!m || !L) return;
    var steps = TOUR.filter(function (s) { return m.sections[s] && L["p_" + PAGEKEY[s]]; }); if (!steps.length) return;
    var id = MZ.tour = Date.now(), i = 0;
    mzBubble("Follow me! I'll show you around.", 2600); mzHop("hop"); R.talkTo = now() + 1.4;
    var next = function () { if (MZ.tour !== id) return;
      if (i >= steps.length) { MZ.tour = 0; mzHome(); mzHop("hop"); mzPuff(10, 1); mzBubble("That's the tour! Tap me any time for a joke or a free quote.", 5000); R.talkTo = now() + 2.4; return; }
      var slot = steps[i++], bk = PAGEKEY[slot] === "home" ? "video" : PAGEKEY[slot], bt = D.querySelector('.belt-tool[data-k="' + bk + '"]'), br = bt && bt.getBoundingClientRect(), walkMs = 0;
      /* walking tour: he strolls over to that page's tool on the belt, points at it, and taps it open */
      if (br && br.width) { var bx = br.left + br.width / 2; walkMs = Math.min(2600, 500 + Math.abs(clampX(bx - homeCX()) - R.x) / 260 * 1000); mzWalk(bx); R.point = { x: bx, y: br.top, until: now() + walkMs / 1000 + 1.2 }; mzBubble(["This way!", "Over here!", "Follow me!", "Next stop!", "Come on!"][i % 5], walkMs + 600); }
      MZ.tt = setTimeout(function () { if (MZ.tour !== id) return; if (bt) { bt.classList.add("mk-tap"); setTimeout(function () { bt.classList.remove("mk-tap"); }, 500); } run(m.sections[slot].show);
      MZ.tt = setTimeout(function () { if (MZ.tour !== id) return; MZ.said["p_" + PAGEKEY[slot]] = 1;
        /* tool-belt designs: the page's own character pops up and tells you about its page, then it and the mascot trade a roast */
        if (W.dsuTalk && bt && PAGEKEY[slot] !== "home") { var t0 = Date.now() + 1800; R.point = null; mzHome(); var back = Math.min(1800, 250 + Math.abs(R.x) / 260 * 1000); MZ.tt = setTimeout(function () { if (MZ.tour !== id) return; W.dsuTalk(bk); MZ.tt = setTimeout(idle, 1200); }, back);   /* step back to his spot first so he never stands on the speech card */
          var idle = function () { if (MZ.tour !== id) return; var b = D.getElementById("mk-mzb");
            var busy = W.DSU_TOOL_BUSY || W.DSU_ROAST_PENDING || (MZA && !MZA.paused && !MZA.ended) || now() < R.talkTo || (b && b.classList.contains("on") && Date.now() - MZ.busy < 6000);
            if ((busy || Date.now() - t0 < 1500) && Date.now() - t0 < 45000) { MZ.tt = setTimeout(idle, 300); return; } MZ.tt = setTimeout(next, 700); };
          return; }
        var ms = mzSay("p_" + PAGEKEY[slot], { hop: "hop", at: mzTarget(slot) }) || 4200;
        var tg = mzTarget(slot), tr = tg && tg.getBoundingClientRect(); if (!tr || tr.width > innerWidth * .7) mzWalk(innerWidth * (i % 2 ? .22 + Math.random() * .12 : .6 + Math.random() * .12));   /* big page: cross to the other side to talk */
        var extra = ["j", "m_clean", "m_quote", "t", "m_call", "j"][i - 1], said2 = false;
        var wait = function () { if (MZ.tour !== id) return; if (MZA && !MZA.paused && !MZA.ended) { MZ.tt = setTimeout(wait, 300); return; }
          if (extra && !said2 && i % 2 === 0) { said2 = true; var L2 = mzLines(), k2 = extra === "j" ? "j" + (((+(ls("dsuMzJoke") || 0)) % 7) + 1) : extra === "t" ? "t" + (((+(ls("dsuMzTip") || 0)) % 4) + 1) : extra;
            if (extra === "j") { ls("dsuMzJoke", String((+(ls("dsuMzJoke") || 0)) + 1)); R.pendLaugh = now() + 1; } if (extra === "t") ls("dsuMzTip", String((+(ls("dsuMzTip") || 0)) + 1));
            var ms2 = mzSay(k2, { hop: "hop" }) || 3500; MZ.tt = setTimeout(wait, ms2); return; }
          MZ.tt = setTimeout(next, 900); };
        MZ.tt = setTimeout(wait, ms); }, (m.sections[slot].wait || 450) + 600); }, walkMs); };
    MZ.tt = setTimeout(next, 1800); }
  function mzWire(w) {
    w.querySelector(".mk-b").addEventListener("click", function () { hookAnalyser(); if (MZ.tour) { mzStopTour(); mzSay("ga", { hop: "wave" }); mzBubble("Okay! I'll let you look around. Tap me any time.", 3500); return; } mzNext(); });
    D.addEventListener("pointerdown", function () { if (MZA) hookAnalyser(); }, { capture: true, passive: true });
    D.addEventListener("submit", function () { mzStopTour(); mzSay("f_sent", { hop: "hop" }); mzPuff(12, 1); setTimeout(function () { mzHop("wave"); }, 700); }, true);
    D.addEventListener("focusin", function (e) { var f = e.target.closest && e.target.closest("form"); if (f && !f.__mz) { f.__mz = 1; mzSay("f_start", { auto: 1, at: f }); } }, true);
    D.addEventListener("change", function (e) { var t = e.target; if (t && /name/i.test((t.name || "") + (t.id || "")) && !/company/i.test(t.name || "") && t.value.trim() && !MZ.said.f_name) { MZ.said.f_name = 1; mzSay("f_name", { first: t.value.trim().split(/\s+/)[0].slice(0, 20) }); } }, true);
    D.addEventListener("invalid", function (e) { if (Date.now() - (MZ.miss || 0) > 8000) { MZ.miss = Date.now(); mzSay("f_miss", { hop: "hop", at: e.target }); } }, true);
    D.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#mk-mz")) return; if (e.target.closest && e.target.closest(".opener,.belt-tool,.tool,nav a,[data-open],.closer")) { if (MZ.tour && e.isTrusted) mzStopTour(); setTimeout(function () { mzHop("hop"); }, 250); } }, true);
    D.addEventListener("dsu:tooltalk", function () { if (MZA) MZA.pause(); R.talkTo = 0; var b = D.getElementById("mk-mzb"); if (b) b.classList.remove("on");
      /* the tool's speech card and the mascot never overlap: he steps to the other side of the screen while it talks */
      R.point = null; mzHome(); R.home = 0; });   /* the speech card keeps a lane open on the right, so he goes home there */
    D.addEventListener("dsu:toolpage", function (e) { if (MZ.tour) return; var k = e.detail, pk = PAGEKEY[k]; if (!pk) return;
      setTimeout(function () { var sl = { video: "home", svc: "services", fnd: "about", rev: "reviews", ct: "contact" }[k] || k, tg = mzTarget(sl) || D.querySelector("#bento .tile.on");
        if (!MZ.said["p_" + pk]) { MZ.said["p_" + pk] = 1; if (MZA) MZA.pause(); MZ.busy = 0; mzSay("p_" + pk, { hop: "hop", at: tg }); }
        else if (tg) mzPointAt(tg); }, 350); });
    /* roast: the tool just took a jab at the mascot, so the mascot fires back (and the normal comeback waits) */
    D.addEventListener("dsu:tooldone", function (e) { if (W.DSU_ROAST_PENDING !== e.detail) return; W.DSU_ROAST_PENDING = null; e.stopImmediatePropagation();
      if (!W.DSU_MZ_ON()) return; var L = mzLines(); if (!L || !L["c_" + e.detail]) return; R.pendLaugh = now() + .3;
      setTimeout(function () { if (MZA) MZA.pause(); MZ.busy = 0; mzSay("c_" + e.detail, { hop: "hop" }); }, 250); });
    D.addEventListener("dsu:tooldone", function (e) { if (MZ.tour || !W.DSU_MZ_ON()) return; var pk = PAGEKEY[e.detail]; if (!pk) return;
      if (MZ.said["b_" + pk]) { MZ.bc = (MZ.bc || 0) + 1; if (MZ.bc % 2 === 0) setTimeout(function () { if (!W.DSU_TOOL_BUSY) mzNext(); }, 500); } });
    D.addEventListener("dsu:tooldone", function (e) { if (MZ.tour || !W.DSU_MZ_ON()) return; var pk = PAGEKEY[e.detail]; if (pk && !MZ.said["b_" + pk]) { MZ.said["b_" + pk] = 1; setTimeout(function () { mzSay("b_" + pk, { auto: 1 }); }, 400); } });
    var idleT = 0, kick = function () { clearTimeout(idleT); idleT = setTimeout(function () { if (!MZ.tour && Date.now() - MZ.lastAuto > 120000 && Date.now() - MZ.busy > 20000) { MZ.lastAuto = Date.now(); mzSay("idle", { auto: 1, hop: "hop" }); } kick(); }, 35000); };
    ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (ev) { D.addEventListener(ev, kick, { passive: true, capture: true }); }); kick(); }
  /* the welcome film plays first; the mascot waits until it closes, then greets and gives the tour */
  /* The design page reloads whenever she switches layouts. Greet and tour once per sitting, not on every reload,
     and if the mixer is open when the page reloads, the mascot stays away (Keys has the floor). */
  /* kept on the mixer page itself (not in storage), so every fresh open or refresh of the Vision Board gets the greeting and tour again */
  function mzTop() { try { return W.parent !== W ? W.parent : W; } catch (e) { return W; } }
  function mzSeenSitting() { try { return !!mzTop().__dsuMzSit; } catch (e) { return false; } }
  function mzMarkSitting() { try { mzTop().__dsuMzSit = 1; } catch (e) {} }
  function mzParentDock() { try { return W.parent !== W && W.parent.document.body.classList.contains("dock"); } catch (e) { return false; } }
  function mzAfterIntro(fn) { try { var P = W.parent !== W ? W.parent : null; if (P && P.document.getElementById("intro")) { P.addEventListener("dsu:introdone", function () { setTimeout(fn, 600); }, { once: true }); return; } } catch (e) {} fn(); }
  function mzGreet() { var back = ls("dsuMzSeen"), h = new Date().getHours(), d = new Date().getDay();
    var key = back ? "back" : (h < 12 ? "gm" : h < 17 ? "ga" : "ge"); ls("dsuMzSeen", "1"); var gms = mzSay(key, { hop: "hop" }) || 4200;
    /* Matthias, Nov 1: the walking tour runs on every visit (like the welcome film) until he says otherwise */
    setTimeout(function () { var wt = function () { if (MZA && !MZA.paused && !MZA.ended) { setTimeout(wt, 300); return; } if (!MZ.tour && W.DSU_MZ_ON()) mzTour(); }; wt(); }, gms);
    if (ls("dsuSnd") === null) { var bb = D.getElementById("mk-mzb"); if (bb) { var hb = D.createElement("button"); hb.type = "button"; hb.textContent = "🔊 Hear me talk";
        hb.style.cssText = "display:block;margin-top:7px;font:800 13px/1 Inter,Arial,sans-serif;padding:8px 12px;border-radius:999px;border:0;background:#1565c0;color:#fff;cursor:pointer";
        hb.onclick = function (e) { e.stopPropagation(); mzAct("snd"); }; bb.appendChild(hb); clearTimeout(MZ.t); MZ.t = setTimeout(function () { bb.classList.remove("on"); }, 12000); } }
    var today = new Date().toDateString(); if ((d === 5 || d === 6 || d === 0) && ls("dsuMzFri") !== today) setTimeout(function () { if (Date.now() - MZ.busy > 7000) { ls("dsuMzFri", today); mzSay("fri", { auto: 1 }); } }, 14000); }
  function mzBuild(btn, id, cut) { var rg = RIGS[id], h = "";
    if (VIDS[id] && cut && !btn.dataset.novid) { btn.innerHTML = '<span class="mk-rig" data-vid="' + id + '"><img class="rl vid on" alt="" draggable="false" src="mix/mascots/vid/' + id + '-idle.webp?p=l"><img class="rl vid" alt="" draggable="false"><span class="mk-fx"></span></span>';
      btn.dataset.rig = id + "v"; btn.style.aspectRatio = VIDS[id].ar; R.clip = "idle";
      btn.querySelector(".vid").onerror = function () { btn.dataset.novid = 1; btn.style.aspectRatio = ""; mzBuild(btn, id, cut); }; return; }
    if (rg && cut) { rg.parts.forEach(function (p) { var o = p === "legl" ? rg.hipL : p === "legr" ? rg.hipR : p === "hand" ? rg.shoulder : p === "mist" ? rg.nozzle : "50% 100%";
        h += '<img class="rl ' + p + '" alt="" draggable="false" src="mix/mascots/rig/' + id + '-' + p + '.webp" style="transform-origin:' + o + '">';
        if (p === "body") rg.eyes.forEach(function (e) { h += '<i class="lid" style="left:' + e[0] + '%;top:' + e[1] + '%;width:' + e[2] + '%;height:' + e[3] + '%;background:' + rg.lid + '"></i>'; }); }); }
    else h = '<img class="rl one" alt="" draggable="false">';
    btn.innerHTML = '<span class="mk-rig">' + h + '<span class="mk-fx"></span></span>'; btn.dataset.rig = id + (cut ? "c" : "b");
    var one = btn.querySelector(".one"); if (one) { one.src = cut ? "mix/mascots/cut/" + id + ".webp" : "mix/mascots/" + id + ".webp";
      one.onerror = function () { if (cut) { btn.classList.add("badge"); one.onerror = null; one.src = "mix/mascots/" + id + ".webp"; } }; }
    else btn.querySelector(".body").onerror = function () { delete RIGS[id]; mzBuild(btn, id, cut); }; }
  /* ---------- Team Justified edition (Dec 11 2026): the picked crew member (mix/mascot/crew.js) waves from the bottom
     corner and says a kind line when tapped. Text only (no voice files). It never covers controls: small, tucked low, hideable. */
  var CM = { id: null, n: 0 };
  function mascot(st) { var id = st.mz, w = D.getElementById("mk-cm");
    if (!id) { if (w) w.remove(); CM.id = null; return; }
    var L = null, H = null; try { L = W.parent !== W && W.parent.FP_MASCOTS; H = W.parent !== W && W.parent.FP_MASCOT_HTML; } catch (e) {} L = L || W.FP_MASCOTS; H = H || W.FP_MASCOT_HTML; CM.H = H;
    if (!L) { if (!CM.loading) { CM.loading = 1; var sc = D.createElement("script"); sc.src = "mix/mascot/crew.js?v=1"; sc.onload = function () { mascot(st); }; D.head.appendChild(sc); } return; }
    var m = L.filter(function (x) { return x.id === id; })[0]; if (!m) { if (w) w.remove(); return; }
    if (!D.getElementById("mk-cmcss")) { var c = D.createElement("style"); c.id = "mk-cmcss"; c.textContent =
      "#mk-cm{position:fixed;right:10px;bottom:10px;z-index:2147482600;display:flex;align-items:flex-end;gap:6px;pointer-events:none;font:600 13px/1.35 Lato,Inter,Arial,sans-serif}" +
      "#mk-cm .cb{pointer-events:auto;width:clamp(58px,11vh,84px);height:clamp(58px,11vh,84px);padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));animation:mkcmbob 3.6s ease-in-out infinite;transform-origin:50% 100%}" +
      "#mk-cm .cb svg,#mk-cm .cb img{width:100%;height:100%;display:block;object-fit:contain}#mk-cm .fpm-fb{display:block;width:100%;height:100%}#mk-cm .fpm-fb[hidden]{display:none}#mk-cm .cb:focus-visible{outline:2px solid #e8a92c;outline-offset:3px;border-radius:12px}" +
      "#mk-cm .cbub{pointer-events:auto;max-width:min(240px,52vw);background:#fff8ec;color:#2a1d14;border:2px solid #e8a92c;border-radius:14px 14px 4px 14px;padding:8px 11px;box-shadow:0 10px 24px rgba(0,0,0,.45);opacity:0;transform:translateY(8px) scale(.9);transform-origin:100% 100%;transition:.28s cubic-bezier(.3,1.5,.5,1);visibility:hidden}" +
      "#mk-cm .cbub.on{opacity:1;transform:none;visibility:visible}#mk-cm .cbub b{display:block;color:#2f6fe0;font-size:12px}#mk-cm .cx{position:absolute;right:-4px;top:-6px;pointer-events:auto;width:20px;height:20px;border-radius:50%;border:1px solid #e8a92c;background:#0b1530;color:#f7f0e3;font:700 11px/1 Arial;cursor:pointer;padding:0}" +
      "#mk-cm.wave .cb{animation:mkcmwave .9s ease}@keyframes mkcmbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes mkcmwave{0%,100%{transform:rotate(0)}25%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}}" +
      "#mk-cm.min .cbub{display:none}#mk-cm.min .cb{width:40px;height:40px;opacity:.85}@media (prefers-reduced-motion:reduce){#mk-cm .cb{animation:none}}";
      D.head.appendChild(c); }
    if (!w) { w = D.createElement("div"); w.id = "mk-cm"; w.innerHTML = '<div class="cbub" role="status" aria-live="polite"></div><div style="position:relative"><button type="button" class="cb"></button><button type="button" class="cx" aria-label="Make the mascot smaller">–</button></div>'; D.body.appendChild(w);
      var bub = w.querySelector(".cbub");
      w.querySelector(".cb").onclick = function () { w.classList.remove("min"); var mm = CM.m; if (!mm) return; var ln = mm.says[CM.n++ % mm.says.length]; bub.innerHTML = "<b>" + mm.name + "</b>" + ln; bub.classList.add("on"); if (mm.poses && CM.H) w.querySelector(".cb").innerHTML = CM.H(mm, /pray/i.test(ln) ? "pray" : CM.n % 2 ? "point" : "wave", "");
        w.classList.remove("wave"); void w.offsetWidth; w.classList.add("wave"); clearTimeout(CM.t); CM.t = setTimeout(function () { bub.classList.remove("on"); }, 6500); };
      w.querySelector(".cx").onclick = function () { var on = !w.classList.contains("min"); w.classList.toggle("min", on); bub.classList.remove("on"); this.textContent = on ? "+" : "–"; this.setAttribute("aria-label", on ? "Make the mascot bigger" : "Make the mascot smaller"); }; }
    var place = function () { var top = innerHeight; [".belt", "#dsu-foot", "footer", "[class*='dock']", "nav[class*='bar']"].forEach(function (q) { var e = D.querySelector(q); if (!e || e.id === "mk-cm") return; var r = e.getBoundingClientRect(); if (r.height && r.height < innerHeight * .4 && r.bottom >= innerHeight - 90 && r.top > innerHeight * .45) top = Math.min(top, r.top); }); w.style.bottom = Math.max(10, innerHeight - top + 6) + "px"; };
    place(); if (!CM.pl) { CM.pl = 1; W.addEventListener("resize", place); setTimeout(place, 900); setTimeout(place, 2500); }
    var b = w.querySelector(".cb"); CM.m = m; b.setAttribute("aria-label", "Say hi to " + m.name + " the " + m.kind.toLowerCase());
    if (CM.id !== id) { b.innerHTML = H ? H(m, "wave", "") : m.svg; CM.id = id; CM.n = 1;
      var bb = w.querySelector(".cbub"); bb.innerHTML = "<b>" + m.name + "</b>" + m.says[0]; bb.classList.add("on"); w.classList.add("wave"); clearTimeout(CM.t); CM.t = setTimeout(function () { bb.classList.remove("on"); }, 5000); }
  }
  function mascotOldDSU(st) { var id = st.mz, name = st.mzn || "your mascot", w = D.getElementById("mk-mz");
    if (!id) { if (w) w.remove(); MZ.id = null; mzStopTour(); return; }
    if (!W.MZ_SCRIPTS && !MZ.loading) { MZ.loading = 1; var sc = D.createElement("script"); sc.src = "mix/mascot/scripts.js?v=3"; sc.onload = function () { MZ.id = null; mascot(st); }; D.head.appendChild(sc); }
    if (!w) { var css = D.createElement("style"); css.id = "mk-mzcss"; css.textContent =
        "#mk-mz{position:fixed;right:8px;bottom:60px;z-index:2147483000;pointer-events:none;font:600 clamp(12px,4.2vh,15px)/1.3 Inter,Arial,sans-serif;will-change:transform}" +
        "#mk-mz .mk-b{position:relative;display:block;pointer-events:auto;padding:0;border:0;background:none;cursor:pointer;height:clamp(70px,min(34vh,34vw),160px);aspect-ratio:288/420;-webkit-tap-highlight-color:transparent}" +
        "#mk-mz .mk-rig{position:absolute;inset:0;transform-origin:50% 100%;will-change:transform;filter:drop-shadow(0 8px 10px rgba(0,0,0,.5)) drop-shadow(0 0 12px rgba(0,229,255,.3))}" +
        "#mk-mz .rl{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}" +
        "#mk-mz .vid{opacity:0;object-fit:contain;object-position:50% 100%}#mk-mz .vid.on{opacity:1}" +
        "#mk-mz .mist{opacity:0}#mk-mz .lid{position:absolute;border-radius:50%;transform:scaleY(0);transform-origin:50% 0;box-shadow:inset 0 -2px 0 #06306e}" +
        "#mk-mz .mk-b::after{content:'';position:absolute;left:12%;right:12%;bottom:-4px;height:8px;border-radius:50%;background:radial-gradient(rgba(0,0,0,.45),transparent 70%);z-index:-1}" +
        "#mk-mz .mk-b.badge{height:clamp(56px,18vh,96px);aspect-ratio:1;border-radius:50%;border:3px solid #FFC107;background:#fff;overflow:hidden}#mk-mz .mk-b.badge .rl{object-fit:contain}#mk-mz .mk-b.badge::after{display:none}" +
        "#mk-mz .mk-fx{position:absolute;left:59%;top:5%;width:0;height:0}#mk-mz .mk-fx i{position:absolute;left:0;top:0;font-style:normal;text-shadow:0 0 6px currentColor;animation:mkspark 1.2s ease-out both}" +
        "@keyframes mkspark{0%{transform:translate(0,0) scale(.3);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.1) rotate(160deg);opacity:0}}" +
        "#mk-mzb{position:absolute;right:calc(100% + 2px);bottom:52%;width:max-content;pointer-events:auto;max-width:min(260px,44vw);background:#fff;color:#0a1628;border:3px solid #00b4ff;border-radius:16px 16px 4px 16px;padding:9px 12px;box-shadow:0 10px 30px rgba(0,0,0,.5);opacity:0;visibility:hidden;transform:translateY(10px) scale(.85);transform-origin:100% 100%;transition:.3s cubic-bezier(.3,1.6,.5,1)}" +
        "#mk-mz.lf #mk-mzb{right:auto;left:calc(100% + 2px);border-radius:16px 16px 16px 4px;transform-origin:0 100%}" +
        "#mk-mzb.on{opacity:1;visibility:visible;transform:none}#mk-mzb .mk-mn{display:block;margin-bottom:6px;color:#1565c0}" +
        "#mk-mzb .mk-chips{display:flex;flex-wrap:wrap;gap:5px}#mk-mzb .mk-chips button{font:700 clamp(11px,3.6vh,13px)/1.1 Inter,Arial,sans-serif;padding:7px 9px;border-radius:999px;border:1.5px solid #1565c0;background:#e8f4ff;color:#0a1628;cursor:pointer}"; D.head.appendChild(css);
      w = D.createElement("div"); w.id = "mk-mz"; w.innerHTML = '<button type="button" class="mk-b" aria-label="Talk to the mascot"></button><div id="mk-mzb" role="status" aria-live="polite"></div>'; D.body.appendChild(w); mzWire(w); mzA();
      R.x = RM ? 0 : 160; R.tx = 0; startLife(); if (ls("dsuMzOff") === "1") setTimeout(function () { mzOff(1); }, 50); }   /* walks in from the right edge */
    var place = function () { var top = innerHeight; ["#dsu-foot", ".belt", "footer"].forEach(function (q) { var e = D.querySelector(q); if (e) { var r = e.getBoundingClientRect(); if (r.height && r.bottom >= innerHeight - 140 && r.top > innerHeight * .25) top = Math.min(top, r.top); } }); w.style.bottom = Math.max(8, innerHeight - top - 4) + "px"; };
    place(); if (!MZ.pl) { MZ.pl = 1; W.addEventListener("resize", place); setTimeout(place, 900); }
    var btn = w.querySelector(".mk-b"), cut = CUTS[id];
    btn.classList.toggle("badge", !cut); if (btn.dataset.rig !== id + (cut ? (VIDS[id] && !btn.dataset.novid ? "v" : "c") : "b")) mzBuild(btn, id, cut);
    btn.setAttribute("aria-label", "Talk to " + name);
    /* on/off: a round face button that sits with the tools (or in the corner on designs without a tool belt) */
    var tg = D.getElementById("mk-tog");
    if (!tg) { tg = D.createElement("button"); tg.id = "mk-tog"; tg.type = "button"; tg.innerHTML = '<img alt=""><i aria-hidden="true">✕</i>';
      var tcss = D.createElement("style"); tcss.textContent = "#mk-tog{position:relative;flex:none;width:46px;height:46px;border-radius:50%;padding:0;border:2px solid #00b4ff;background:radial-gradient(circle at 50% 35%,#1d4fa8,#071a3a);cursor:pointer;box-shadow:0 0 12px rgba(0,180,255,.45);align-self:center;margin:0 4px}" +
        "#mk-tog img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;border-radius:50%;display:block}#mk-tog i{position:absolute;right:-3px;top:-3px;width:17px;height:17px;border-radius:50%;background:#e53935;color:#fff;font:900 10px/17px Inter,Arial,sans-serif;font-style:normal;text-align:center;display:none}" +
        "#mk-tog.off img{filter:grayscale(1) brightness(.7)}#mk-tog.off{border-color:#7a8899;box-shadow:none}#mk-tog:not(.off):hover i{display:block}" +
        "#mk-tog.float{position:fixed;left:8px;bottom:8px;z-index:2147483001}@media (max-width:760px){#mk-tog{width:38px;height:38px}}"; D.head.appendChild(tcss);
      tg.onclick = function (e) { e.stopPropagation(); var w2 = D.getElementById("mk-mz"), isOn = w2 && w2.style.display !== "none";
        if (isOn) { mzStopTour(); if (MZA) MZA.pause(); mzBubble("Bye for now! Tap my face down here to bring me back.", 1600); mzHop("wave"); setTimeout(function () { mzOff(1); }, 1100); }
        else { mzOff(0); mzHop("wave"); mzSay("back", { hop: "hop" }); } };
      var belt = D.querySelector(".belt"), sfx = belt && belt.querySelector(".sfx"); if (belt) belt.insertBefore(tg, sfx || null); else { tg.classList.add("float"); D.body.appendChild(tg); } }
    tg.querySelector("img").src = (VIDS[id] && cut ? "mix/mascots/vid/" + id + "-still.webp" : cut ? "mix/mascots/cut/" + id + ".webp" : "mix/mascots/" + id + ".webp");
    tg.querySelector("img").onerror = function () { this.onerror = null; this.src = "mix/mascots/" + id + ".webp"; };
    tg.title = "Hide " + name; tg.setAttribute("aria-label", "Show or hide " + name);
    W.DSU_MASCOT = { id: id, name: name, img: cut ? "mix/mascots/cut/" + id + ".webp" : "mix/mascots/" + id + ".webp" };
    if (MZ.id !== id && W.MZ_SCRIPTS) { var first = MZ.id === null && !MZ.greeted; MZ.id = id; MZ.said = {}; MZ.greeted = 1; setTimeout(function () { if (first) { if (mzParentDock()) { var aw = D.getElementById("mk-mz"); MZ.away = 1; if (aw) aw.style.display = "none"; return; } if (mzSeenSitting()) return; mzAfterIntro(function () { mzMarkSitting(); mzGreet(); }); } else mzSay("ga", { hop: "hop" }); }, first ? 1400 : 200); } }
  var EMO = /^[\s‍️]*(\p{Extended_Pictographic}[‍️\p{Emoji_Modifier}]*)+[\s]*$/u;
  function tagIcons() { var m = man(); var sel = (m && m.iconSel) || "span,i,b,div,em"; D.querySelectorAll(sel).forEach(function (el) { if (el.children.length === 0 && el.textContent.length < 9 && EMO.test(el.textContent)) el.classList.add("mk-ico"); }); }

  /* ---------------- part mode: one section, full frame ---------------- */
  function isolate(slot) {
    var m = man(), s = m && m.sections && m.sections[slot]; if (!s) { post({ mk: "missing", slot: slot }); return; }
    run(s.show);
    var go = function () {
      var root = D.querySelector(s.root); if (!root) { post({ mk: "missing", slot: slot }); return; }
      D.documentElement.classList.add("mk-part");
      root.classList.add("mk-root"); root.hidden = false; root.removeAttribute("inert"); root.setAttribute("aria-hidden", "false");
      for (var el = root.parentElement; el && el !== D.body; el = el.parentElement) { el.classList.add("mk-chain"); }
      var css = "html.mk-part,html.mk-part body{overflow:hidden!important;background:var(--bg,#0b1530)!important}" +
        "html.mk-part body *{visibility:hidden!important}" +
        "html.mk-part .mk-root,html.mk-part .mk-root *{visibility:visible!important}" +
        "html.mk-part .mk-chain{transform:none!important;filter:none!important;contain:none!important;perspective:none!important;opacity:1!important;display:block!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;animation:none!important}" +
        "html.mk-part .mk-root{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;z-index:2147483000!important;transform:none!important;opacity:1!important;box-sizing:border-box!important;overflow:hidden!important;background:var(--bg,#0b1530);clip-path:none!important;animation:none!important}" +
        (getComputedStyle(root).display === "none" ? "html.mk-part .mk-root{display:block!important}" : "") +
        "html.mk-part .mk-root [hidden]{visibility:hidden!important}" +
        (s.isolateCSS || "");
      var st = D.createElement("style"); st.id = "mk-part-css"; st.textContent = css; D.head.appendChild(st);
      W.dispatchEvent(new Event("resize")); if (W.refit) try { W.refit(root); } catch (e) {}
      post({ mk: "ready" });
    };
    setTimeout(go, s.wait || 450);
  }

  /* ---------------- shell mode: swap sections in place ---------------- */
  var OVER = {};
  function frames() { return Object.keys(OVER).map(function (k) { return OVER[k]; }); }
  function visRect(el) { if (!el) return null; var r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 40) return null; var cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity < .2) return null;
    if (r.right < 0 || r.bottom < 0 || r.left > innerWidth || r.top > innerHeight) return null; return r; }
  function shell(mix) {
    var m = man(); if (!m) return; var parts = (mix && mix.parts) || {};
    Object.keys(OVER).forEach(function (k) { if (!parts[k] || parts[k] === ID) { OVER[k].remove(); delete OVER[k]; } });
    Object.keys(parts).forEach(function (slot) {
      var from = parts[slot]; if (!from || from === ID || !m.sections[slot]) return;
      var f = OVER[slot], src = from + ".html?b=k10&part=" + slot + "&st=" + enc(CUR || {});
      if (!f) { f = D.createElement("iframe"); f.className = "mk-over"; f.title = slot + " section from design " + from; f.setAttribute("allow", "autoplay; fullscreen"); OVER[slot] = f; D.body.appendChild(f); }
      if (f.dataset.from !== from) { f.dataset.from = from; f.src = src; }
    });
    if (!D.getElementById("mk-over-css")) { var st = D.createElement("style"); st.id = "mk-over-css";
      st.textContent = ".mk-over{position:fixed;border:0;z-index:2147482000;background:var(--bg,#0b1530);display:none;border-radius:inherit;transition:opacity .25s}"; D.head.appendChild(st); }
  }
  var lastSlots = "", LASTGO = null;
  function rectFor(s, el) { var r = visRect(el); if (!r) return null;
    if (s.frameInset === "padding") { var cs = getComputedStyle(el), t = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0, l = parseFloat(cs.paddingLeft) || 0, rr = parseFloat(cs.paddingRight) || 0;
      r = { left: r.left + l, top: r.top + t, width: r.width - l - rr, height: r.height - t - b }; }
    return r; }
  function tick() {
    var m = man(); if (!m) return;
    var vis = [], spots = {};   // spots: one entry per on-screen element (several slots can share one panel)
    Object.keys(m.sections).forEach(function (slot) {
      var s = m.sections[slot], el = D.querySelector(s.frame || s.root), r = rectFor(s, el);
      if (!r) return; vis.push(slot);
      var key = s.frame || s.root; (spots[key] = spots[key] || { r: r, slots: [] }).slots.push(slot);
    });
    var showing = {};
    Object.keys(spots).forEach(function (k) { var sp = spots[k], sw = sp.slots.filter(function (x) { return OVER[x]; });
      if (!sw.length) return;
      // when slots share a panel, show the swap for the one she last opened; if that one isn't swapped, show the panel as built
      var pick = sp.slots.length > 1 ? (sp.slots.indexOf(LASTGO) > -1 ? (OVER[LASTGO] ? LASTGO : null) : sw[0]) : sw[0];
      if (pick) showing[pick] = sp.r; });
    Object.keys(OVER).forEach(function (slot) { var f = OVER[slot], r = showing[slot];
      if (r) { f.style.display = "block"; f.style.left = r.left + "px"; f.style.top = r.top + "px"; f.style.width = r.width + "px"; f.style.height = r.height + "px"; }
      else f.style.display = "none"; });
    var k = vis.join(","); if (k !== lastSlots) { lastSlots = k; post({ mk: "slots", slots: vis }); if (MZ.id && vis.length && !D.querySelector(".belt")) mzPage(vis[0]); }
  }

  /* ---------------- messages from the mixer ---------------- */
  W.addEventListener("message", function (e) {
    var d = e.data || {}; if (!d.mk) return;
    if (d.mk === "style") applyStyle(d.st);
    if (d.mk === "go") { var m = man(); LASTGO = d.slot; if (m && m.sections[d.slot]) run(m.sections[d.slot].show); }
    if (d.mk === "mix") { MIX = d.mix; shell(MIX); }
    if (d.mk === "ping") post({ mk: "pong" });
  });

  function start() {
    if (embedded) { var vh = D.createElement("style"); vh.textContent = ".vlabel{display:none!important}"; D.head.appendChild(vh); }
    if (!man()) { post({ mk: "noman" }); }
    if (ST || (MIX && MIX.st)) applyStyle(ST || MIX.st);
    if (PART) { isolate(PART); return; }
    if (MIX) shell(MIX);
    setInterval(tick, 180); tick();
    post({ mk: "ready" });
  }
  if (D.readyState === "complete") setTimeout(start, 60); else W.addEventListener("load", function () { setTimeout(start, 60); });
})();
