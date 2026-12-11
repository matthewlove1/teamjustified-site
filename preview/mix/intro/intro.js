/* Welcome film, Team Justified edition (Creative Dawn, Dec 11 2026): Team Justified's short commercial with its own jingle
   (61 s film v2 with the real-logo opening, with sound). Shows once on a device's first visit with Play and Skip; nothing plays until Play is tapped.
   Replay any time from the ☰ menu (window.DSU_INTRO). Add ?nointro to skip it. */
(function () {
  var D = document, KEY = "tjIntro1";
  var VID = "../assets/tj-film-v2.mp4?v=1",
      POSTER = "../assets/tj-film-v2-poster-logo.jpg";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var css = D.createElement("style");
  css.textContent = "#intro{position:fixed;inset:0;z-index:2147483600;background:radial-gradient(800px 400px at 50% 30%,#16264f,#0b1530 70%);display:flex;align-items:center;justify-content:center;opacity:1;transition:opacity .5s}" +
    "#intro.bye{opacity:0;pointer-events:none}#intro video{width:100%;height:100%;object-fit:contain;background:transparent}" +
    "#intro .ib{position:absolute;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;left:16px;right:16px;bottom:max(18px,env(safe-area-inset-bottom))}" +
    "#intro button{font:700 15px/1 Lato,system-ui,sans-serif;border-radius:999px;padding:13px 20px;cursor:pointer;border:1.5px solid #e8a92c;color:#f7f0e3;background:rgba(11,21,48,.75);backdrop-filter:blur(6px)}" +
    "#intro button.go{background:linear-gradient(135deg,#ffd36b,#e8a92c);color:#1a1208;border-color:transparent;font-size:17px;padding:15px 26px;box-shadow:0 0 24px rgba(232,169,44,.55)}" +
    "#intro .it{position:absolute;top:max(14px,env(safe-area-inset-top));left:16px;right:16px;text-align:center;font:italic 600 clamp(16px,3.4vh,22px)/1.35 'Cormorant Garamond',Georgia,serif;color:#f7f0e3;text-shadow:0 1px 6px #000}" +
    "#intro .it small{display:block;font:600 13px/1.4 Lato,sans-serif;font-style:normal;color:#e9d9b8;margin-top:4px}" +
    "#intro.playing .go,#intro.playing .it{display:none}#intro.playing .ib{left:auto;right:12px;bottom:auto;top:max(12px,env(safe-area-inset-top))}#intro.playing button{padding:9px 14px;font-size:14px}#intro button:focus-visible{outline:3px solid #fff4d6;outline-offset:2px}";
  D.head.appendChild(css);
  function show(auto) {
    if (D.getElementById("intro")) return;
    var w = D.createElement("div"); w.id = "intro"; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "Team Justified commercial");
    w.innerHTML = '<video playsinline preload="none" poster="' + POSTER + '"><source src="' + VID + '" type="video/mp4"></video>' +
      '<div class="it">“Your past does not have to define your future.”<small>Team Justified Ministries · men\'s re-entry housing, Indianapolis · a short commercial with our own jingle</small></div>' +
      '<div class="ib"><button type="button" class="go">▶ Play our commercial</button><button type="button" class="sk">' + (auto ? "Skip to the Vision Board ›" : "Close ✕") + '</button></div>';
    D.body.appendChild(w);
    var v = w.querySelector("video"), go = w.querySelector(".go"), sk = w.querySelector(".sk");
    function done() { ls(KEY, "1"); try { v.pause(); } catch (e) {} w.classList.add("bye"); setTimeout(function () { w.remove(); try { window.dispatchEvent(new Event("dsu:introdone")); } catch (e) {} }, 550); }
    go.onclick = function () { w.classList.add("playing"); v.controls = true; var p = v.play(); if (p && p.catch) p.catch(function () { w.classList.remove("playing"); }); sk.textContent = "Skip ›"; };
    sk.onclick = done; v.addEventListener("ended", done);
    D.addEventListener("keydown", function k(e) { if (e.key === "Escape" && D.getElementById("intro")) { done(); D.removeEventListener("keydown", k); } });
    go.focus();
  }
  window.DSU_INTRO = function () { show(false); };
  var q = location.search + location.hash;
  if (!ls(KEY) && !/[?&#]nointro/.test(q) && !/[?&]v=1/.test(q)) show(true);
})();
