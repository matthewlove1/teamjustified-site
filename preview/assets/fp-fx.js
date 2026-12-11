/* fp-fx.js — Team Justified background effects library (Creative Dawn · Matthias Love)
   One fixed canvas behind the page (pointer-events:none, z-index below content).
   Use:   <script src="assets/fp-fx.js?v=1" data-fx="glory"></script>   (before </body>)
          optional data-fx-z="-1" to change the canvas z-index.
   URL:   ?fx=<id> overrides data-fx (the Vision Board preview iframe uses this).
   API:   window.FPFX = { list:[{id,name,verse?,spirit?,desc}], set(id), get() }
          also accepts window.postMessage({fpfx:'<id>'}) from a parent page.
   Light: <= ~150 particles, requestAnimationFrame, pauses when the tab is hidden,
          DPR-aware, resizes, prefers-reduced-motion -> one still frame. */
(function () {
  'use strict';
  if (window.FPFX) return;
  var SCRIPT = document.currentScript || document.querySelector('script[src*="fp-fx.js"]');

  var LIST = [
    { id: 'leaves',   name: 'Falling leaves',        desc: 'Autumn leaves tumbling on a soft breeze — a season of change.' },
    { id: 'feathers', name: 'Dove feathers',         verse: 'Psalm 91:4',          desc: 'Soft white feathers drifting down, slow and quiet.' },
    { id: 'fire',     name: 'Tongues of fire',       verse: 'Acts 2:3',            spirit: true, desc: 'Small flames resting over the room, like the Day of Pentecost.' },
    { id: 'wind',     name: 'Rushing mighty wind',   verse: 'Acts 2:2',            spirit: true, desc: 'Soft streaks of light sweeping through, carrying a few feathers along.' },
    { id: 'dove',     name: 'The Spirit descending', verse: 'Matthew 3:16',        spirit: true, desc: 'A glowing dove coming down slowly in a beam of light.' },
    { id: 'glory',    name: 'Glory light',           verse: '2 Chronicles 5:14',   spirit: true, desc: 'Slow rays of light turning from above — the glory filling the house.' },
    { id: 'water',    name: 'Living water',          verse: 'John 7:38',           spirit: true, desc: 'Gentle light moving like sunlight through water.' },
    { id: 'oil',      name: 'Anointing oil',         verse: 'Psalm 23:5',          spirit: true, desc: 'Slow golden drops with a quiet shimmer.' },
    { id: 'embers',   name: 'Candle embers',         verse: 'Psalm 141:2',         desc: 'Embers rising like prayers going up.' },
    { id: 'stars',    name: 'Night sky',             verse: 'Genesis 15:5',        desc: 'A sky full of stars — count them, if you can.' },
    { id: 'snow',     name: 'Quiet snow',            verse: 'Psalm 51:7',          desc: 'Soft snowfall — washed whiter than snow.' },
    { id: 'petals',   name: 'Rose petals',           desc: 'Rose petals drifting down, a welcome for every guest.' },
    { id: 'rain',     name: 'Showers of blessing',   verse: 'Ezekiel 34:26',       desc: 'A gentle rain, landing softly.' },
    { id: 'wheat',    name: 'Harvest field',         verse: 'John 4:35',           desc: 'A field of wheat swaying along the bottom of the page.' },
    { id: 'chains',   name: 'Chains to wings',       verse: '2 Corinthians 5:17',  desc: 'Broken chain links drift up and turn into birds in flight — set free.' },
    { id: 'keys',     name: 'Brass keys',            desc: 'Little brass house keys drifting up through warm light.' },
    { id: 'sunrise',  name: 'Sunrise through the gate', desc: 'Soft gold rays rising from below, with floating light.' },
    { id: 'motes',    name: 'Warm light motes',      desc: 'Warm motes of light drifting upward — the default glow.' }
  ];

  var TAU = Math.PI * 2;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[(Math.random() * a.length) | 0]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function N(S, base, cap) { return Math.min(cap || 150, Math.max(6, Math.round(base * S.k))); }
  function mkCanvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function sprite(w, h, draw) { var c = mkCanvas(w, h); draw(c.getContext('2d'), w, h); return c; }

  /* ---------- cached sprites ---------- */
  var CACHE = {};
  function glowSpr(rgb, soft) {
    var key = 'g' + rgb + (soft ? 's' : '');
    if (CACHE[key]) return CACHE[key];
    return (CACHE[key] = sprite(64, 64, function (g) {
      var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      if (soft) { gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.45, 'rgba(' + rgb + ',.75)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); }
      else { gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.18, 'rgba(' + rgb + ',.6)'); gr.addColorStop(0.5, 'rgba(' + rgb + ',.14)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); }
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    }));
  }
  function featherSpr() {
    if (CACHE.feather) return CACHE.feather;
    return (CACHE.feather = sprite(60, 180, function (g) {
      g.translate(30, 0);
      var gr = g.createLinearGradient(0, 0, 0, 180);
      gr.addColorStop(0, 'rgba(255,253,247,.96)'); gr.addColorStop(0.65, 'rgba(250,243,230,.88)'); gr.addColorStop(1, 'rgba(247,240,227,.2)');
      g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, 6);
      g.bezierCurveTo(-21, 28, -27, 96, -7, 150); g.lineTo(0, 158); g.lineTo(5, 150);
      g.bezierCurveTo(21, 100, 17, 30, 0, 6); g.closePath(); g.fill();
      /* downy fluff at the base */
      for (var i = 0; i < 14; i++) {
        g.strokeStyle = 'rgba(250,243,230,' + (0.25 + Math.random() * 0.25) + ')'; g.lineWidth = 1;
        var s = i % 2 ? 1 : -1, y0 = 128 + Math.random() * 22;
        g.beginPath(); g.moveTo(0, y0); g.quadraticCurveTo(s * 8, y0 + 4, s * (10 + Math.random() * 9), y0 + 12 + Math.random() * 8); g.stroke();
      }
      /* barb texture */
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 0.7;
      for (var y = 18; y < 148; y += 3.2) {
        g.strokeStyle = 'rgba(0,0,0,.22)';
        g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(-9, y + 5, -26, y + 15); g.stroke();
        g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(9, y + 5, 22, y + 15); g.stroke();
      }
      /* two natural splits in the vane */
      g.strokeStyle = 'rgba(0,0,0,.95)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-3, 70); g.quadraticCurveTo(-12, 77, -28, 86); g.stroke();
      g.beginPath(); g.moveTo(3, 104); g.quadraticCurveTo(11, 110, 24, 118); g.stroke();
      g.globalCompositeOperation = 'source-over';
      /* shaft */
      g.strokeStyle = 'rgba(226,212,188,.95)'; g.lineWidth = 1.7;
      g.beginPath(); g.moveTo(0, 9); g.quadraticCurveTo(2, 92, 0, 178); g.stroke();
    }));
  }
  function leafSpr(c1, c2, wide) {
    var key = 'l' + c1 + c2 + wide;
    if (CACHE[key]) return CACHE[key];
    return (CACHE[key] = sprite(64, 64, function (g) {
      g.translate(32, 32);
      var gr = g.createLinearGradient(-18, -26, 18, 26); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr;
      var w = wide ? 22 : 17;
      g.beginPath(); g.moveTo(0, -28);
      g.bezierCurveTo(w, -18, w + 2, 10, 0, 25);
      g.bezierCurveTo(-w - 2, 10, -w, -18, 0, -28); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(70,28,10,.45)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 31); g.stroke();
      g.lineWidth = 0.8; g.strokeStyle = 'rgba(70,28,10,.3)';
      for (var i = 0; i < 4; i++) {
        var y = -14 + i * 9;
        g.beginPath(); g.moveTo(0, y + 4); g.lineTo(w * 0.55, y - 3); g.moveTo(0, y + 4); g.lineTo(-w * 0.55, y - 3); g.stroke();
      }
      g.fillStyle = 'rgba(255,240,210,.12)';
      g.beginPath(); g.ellipse(-5, -8, 4, 11, 0.3, 0, TAU); g.fill();
    }));
  }
  function petalSpr(c1, c2) {
    var key = 'p' + c1 + c2;
    if (CACHE[key]) return CACHE[key];
    return (CACHE[key] = sprite(48, 48, function (g) {
      g.translate(24, 24);
      var gr = g.createRadialGradient(0, 16, 1, 0, 4, 30); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, 20);
      g.bezierCurveTo(-21, 10, -17, -18, -6, -20);
      g.quadraticCurveTo(0, -15, 6, -20);
      g.bezierCurveTo(17, -18, 21, 10, 0, 20); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,225,230,.18)'; g.lineWidth = 0.8;
      g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(-3, 0, -2, -14); g.moveTo(0, 18); g.quadraticCurveTo(5, 2, 6, -12); g.stroke();
    }));
  }
  function drawSpr(x, spr, px, py, w, h, rot, sx, sy, a) {
    x.save(); x.globalAlpha = a; x.translate(px, py); x.rotate(rot); x.scale(sx, sy);
    x.drawImage(spr, -w / 2, -h / 2, w, h); x.restore();
  }

  /* ================= EFFECTS ================= */
  var FX = {};

  /* ---- motes: warm light motes drifting up (default) ---- */

  /* ---- Team Justified: chain links that rise, break open and become birds ---- */
  FX.chains = {
    init: function (S) { S.ps = []; var n = N(S, 14, 18); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) { return { x: rnd(0.05, 0.95) * S.W, y: start ? rnd(0.3, 1.1) * S.H : S.H + rnd(20, 120), vy: rnd(18, 34), s: rnd(10, 16), ph: rnd(0, TAU), rot: rnd(-0.6, 0.6), turn: rnd(0.32, 0.55), vx: rnd(-14, 14), o: rnd(0.45, 0.8) }; },
    frame: function (S, dt, t, x) {
      var d = dt / 1000; x.lineCap = 'round'; x.lineJoin = 'round';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i]; p.y -= p.vy * d; var h = p.y / S.H;
        if (p.y < -60) { S.ps[i] = p = this.mk(S, false); continue; }
        x.save(); x.translate(p.x, p.y);
        if (h > p.turn) {               /* still a chain: two links, opening as they rise */
          var open = clamp((1 - h) / (1 - p.turn), 0, 1) * 0.9;
          x.rotate(p.rot + Math.sin(t * 0.8 + p.ph) * 0.25); x.globalAlpha = p.o; x.strokeStyle = 'rgba(232,169,44,0.95)'; x.lineWidth = 2.2;
          x.beginPath(); x.ellipse(-p.s * 0.55 - open * 6, 0, p.s * 0.75, p.s * 0.42, -open * 0.5, 0, TAU); x.stroke();
          x.strokeStyle = 'rgba(200,210,230,0.9)'; x.beginPath(); x.ellipse(p.s * 0.55 + open * 6, 0, p.s * 0.75, p.s * 0.42, open * 0.5, 0, TAU); x.stroke();
          if (open > 0.6) { x.globalAlpha = (open - 0.6) * 2.4 * p.o; x.fillStyle = '#ffd36b'; x.beginPath(); x.arc(0, 0, 2 + open * 2, 0, TAU); x.fill(); }
        } else {                         /* now a bird: a flapping gold V drifting up and sideways */
          p.x += p.vx * d; var f = Math.sin(t * 9 + p.ph), w = p.s * 1.2;
          x.globalAlpha = p.o; x.strokeStyle = '#ffe3a1'; x.lineWidth = 2;
          x.beginPath(); x.moveTo(-w, -f * w * 0.55); x.quadraticCurveTo(-w * 0.45, -w * 0.15, 0, 0); x.quadraticCurveTo(w * 0.45, -w * 0.15, w, -f * w * 0.55); x.stroke();
        }
        x.restore();
      }
      x.globalAlpha = 1;
    }
  };
  /* ---- Team Justified: little brass keys drifting up ---- */
  FX.keys = {
    init: function (S) { S.ps = []; var n = N(S, 16, 22); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) { return { x: Math.random() * S.W, y: start ? Math.random() * S.H : S.H + rnd(10, 80), vy: rnd(10, 22), s: rnd(8, 14), r: rnd(0, TAU), vr: rnd(-0.6, 0.6), o: rnd(0.35, 0.7), ph: rnd(0, TAU) }; },
    frame: function (S, dt, t, x) {
      var d = dt / 1000;
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i]; p.y -= p.vy * d; p.r += p.vr * d; p.x += Math.sin(t * 0.7 + p.ph) * 0.2;
        if (p.y < -30) { S.ps[i] = p = this.mk(S, false); continue; }
        var k = p.s; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = p.o * (0.7 + 0.3 * Math.sin(t * 1.4 + p.ph));
        x.strokeStyle = '#e8a92c'; x.fillStyle = '#e8a92c'; x.lineWidth = 2;
        x.beginPath(); x.arc(-k, 0, k * 0.45, 0, TAU); x.stroke();
        x.fillRect(-k * 0.55, -1, k * 1.7, 2); x.fillRect(k * 0.75, 0, 2, k * 0.4); x.fillRect(k * 0.4, 0, 2, k * 0.3);
        x.restore();
      }
      x.globalAlpha = 1;
    }
  };
  /* ---- Team Justified: sunrise rays from below plus floating light ---- */
  FX.sunrise = {
    init: function (S) { FX.motes.init(S); },
    frame: function (S, dt, t, x) {
      var cx = S.W / 2, cy = S.H * 1.05; x.save(); x.globalCompositeOperation = 'lighter';
      for (var i = 0; i < 9; i++) { var a = -Math.PI / 2 + (i - 4) * 0.2 + Math.sin(t * 0.15 + i) * 0.04, L = S.H * 1.2;
        var g = x.createLinearGradient(cx, cy, cx + Math.cos(a) * L, cy + Math.sin(a) * L); g.addColorStop(0, 'rgba(255,211,107,0.10)'); g.addColorStop(1, 'rgba(255,211,107,0)');
        x.fillStyle = g; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a - 0.05) * L, cy + Math.sin(a - 0.05) * L); x.lineTo(cx + Math.cos(a + 0.05) * L, cy + Math.sin(a + 0.05) * L); x.closePath(); x.fill(); }
      x.restore(); FX.motes.frame(S, dt, t, x);
    }
  };
  FX.motes = {
    init: function (S) {
      S.ps = []; var n = N(S, 62, 90);
      for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true));
    },
    mk: function (S, start) {
      return { x: Math.random() * S.W, y: start ? Math.random() * S.H : S.H + rnd(5, 40), r: rnd(1, 3.3), vy: rnd(8, 26), ph: rnd(0, TAU), o: rnd(0.25, 0.7), cr: Math.random() < 0.07 };
    },
    frame: function (S, dt, t, x) {
      var g = glowSpr('255,214,140'); x.globalCompositeOperation = 'lighter';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.y -= p.vy * dt / 1000; p.x += Math.sin(t * 0.6 + p.ph) * 0.18 * dt / 16;
        if (p.y < -20) S.ps[i] = p = this.mk(S, false);
        var a = p.o * (0.6 + 0.4 * Math.sin(t * 1.3 + p.ph)), s = p.r * 7;
        x.globalAlpha = a; x.drawImage(g, p.x - s / 2, p.y - s / 2, s, s);
        if (p.cr) {
          x.globalAlpha = a * 0.8; x.strokeStyle = '#fff4d6'; x.lineWidth = 1;
          x.beginPath(); x.moveTo(p.x, p.y - 5); x.lineTo(p.x, p.y + 6); x.moveTo(p.x - 3.5, p.y - 1.5); x.lineTo(p.x + 3.5, p.y - 1.5); x.stroke();
        }
      }
    }
  };

  /* ---- embers: candle embers rising ---- */
  FX.embers = {
    init: function (S) { S.ps = []; var n = N(S, 75, 110); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) {
      var top = S.H * (1 - rnd(0.25, 0.85)); /* height where this ember fades out */
      return { x: Math.random() * S.W, y: start ? rnd(top, S.H) : S.H + rnd(2, 30), top: top,
        vy: rnd(22, 60), vx: rnd(-6, 6), r: rnd(0.8, 2.3), ph: rnd(0, TAU), fl: rnd(6, 13) };
    },
    frame: function (S, dt, t, x) {
      var g = glowSpr('255,150,60'), core = glowSpr('255,236,190', true); x.globalCompositeOperation = 'lighter';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i], d = dt / 1000;
        p.y -= p.vy * d; p.x += (p.vx + Math.sin(t * 1.7 + p.ph) * 14) * d;
        var life = (S.H - p.y) / (S.H - p.top + 1);
        if (life > 1 || p.y < -10) { S.ps[i] = this.mk(S, false); continue; }
        var a = (1 - life) * (0.65 + 0.35 * Math.sin(t * p.fl + p.ph)) * 0.95;
        if (a <= 0) continue;
        var s = p.r * 9; x.globalAlpha = a * 0.8; x.drawImage(g, p.x - s / 2, p.y - s / 2, s, s);
        s = p.r * 2.6; x.globalAlpha = a; x.drawImage(core, p.x - s / 2, p.y - s / 2, s, s);
      }
    }
  };

  /* ---- stars: night sky with twinkle and the occasional shooting star ---- */
  FX.stars = {
    init: function (S) {
      S.ps = []; var n = N(S, 140, 140);
      var cols = ['255,255,255', '255,240,214', '214,228,255', '255,226,180'];
      for (var i = 0; i < n; i++) {
        var r = 0.35 + Math.pow(Math.random(), 3) * 1.6;
        S.ps.push({ x: Math.random() * S.W, y: Math.random() * S.H, r: r, c: pick(cols), tw: rnd(0.6, 2.2), ph: rnd(0, TAU), o: rnd(0.35, 0.95), dz: rnd(0.3, 1) });
      }
      S.shoot = null; S.next = rnd(3, 7);
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H;
      /* faint nebula washes */
      var n1 = x.createRadialGradient(W * 0.25, H * 0.3, 0, W * 0.25, H * 0.3, Math.max(W, H) * 0.55);
      n1.addColorStop(0, 'rgba(127,167,201,.07)'); n1.addColorStop(1, 'rgba(127,167,201,0)');
      x.fillStyle = n1; x.fillRect(0, 0, W, H);
      var n2 = x.createRadialGradient(W * 0.78, H * 0.62, 0, W * 0.78, H * 0.62, Math.max(W, H) * 0.5);
      n2.addColorStop(0, 'rgba(142,43,63,.07)'); n2.addColorStop(1, 'rgba(142,43,63,0)');
      x.fillStyle = n2; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.x += p.dz * 1.6 * dt / 1000; if (p.x > W + 4) p.x = -4;
        var a = p.o * (0.55 + 0.45 * Math.sin(t * p.tw + p.ph));
        x.globalAlpha = a; x.fillStyle = 'rgb(' + p.c + ')';
        if (p.r < 0.9) { x.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6); continue; }
        var s = p.r * 8; x.drawImage(glowSpr(p.c), p.x - s / 2, p.y - s / 2, s, s);
        if (p.r > 1.3) {
          x.globalAlpha = a * 0.55; x.strokeStyle = 'rgb(' + p.c + ')'; x.lineWidth = 0.7;
          var L = p.r * 6 * (0.8 + 0.2 * Math.sin(t * 2 + p.ph));
          x.beginPath(); x.moveTo(p.x - L, p.y); x.lineTo(p.x + L, p.y); x.moveTo(p.x, p.y - L); x.lineTo(p.x, p.y + L); x.stroke();
        }
      }
      /* shooting star */
      if (!S.shoot && t > S.next && dt > 0) {
        var ang = rnd(0.35, 0.6);
        S.shoot = { x: rnd(W * 0.1, W * 0.7), y: rnd(0, H * 0.35), vx: Math.cos(ang) * 520, vy: Math.sin(ang) * 520, life: 1 };
      }
      if (S.shoot) {
        var sh = S.shoot; sh.x += sh.vx * dt / 1000; sh.y += sh.vy * dt / 1000; sh.life -= dt / 1100;
        if (sh.life <= 0) { S.shoot = null; S.next = t + rnd(6, 12); }
        else {
          var tx = sh.x - sh.vx * 0.22, ty = sh.y - sh.vy * 0.22;
          var gr = x.createLinearGradient(tx, ty, sh.x, sh.y);
          gr.addColorStop(0, 'rgba(255,240,214,0)'); gr.addColorStop(1, 'rgba(255,248,230,' + (0.8 * sh.life) + ')');
          x.globalAlpha = 1; x.strokeStyle = gr; x.lineWidth = 1.6; x.lineCap = 'round';
          x.beginPath(); x.moveTo(tx, ty); x.lineTo(sh.x, sh.y); x.stroke();
        }
      }
    }
  };

  /* ---- snow ---- */
  FX.snow = {
    init: function (S) { S.ps = []; var n = N(S, 115, 140); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) {
      var r = 0.7 + Math.pow(Math.random(), 2) * 3.2;
      return { x: Math.random() * S.W, y: start ? Math.random() * S.H : -rnd(4, 30), r: r, vy: 14 + r * 13, amp: rnd(8, 26), f: rnd(0.4, 1), ph: rnd(0, TAU), o: rnd(0.45, 0.9) };
    },
    frame: function (S, dt, t, x) {
      var g = glowSpr('255,255,255', true), d = dt / 1000;
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.y += p.vy * d; p.x += (Math.cos(t * p.f + p.ph) * p.amp * p.f + 6) * d;
        if (p.y > S.H + 8) S.ps[i] = p = this.mk(S, false);
        if (p.x > S.W + 8) p.x = -8;
        var s = p.r * 3.4; x.globalAlpha = p.o * (p.r > 2.5 ? 0.7 : 1);
        x.drawImage(g, p.x - s / 2, p.y - s / 2, s, s);
      }
    }
  };

  /* ---- rain: gentle rain of blessing ---- */
  FX.rain = {
    init: function (S) { S.ps = []; S.sp = []; var n = N(S, 95, 120); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) {
      var z = rnd(0.45, 1);
      return { x: rnd(-S.W * 0.1, S.W), y: start ? Math.random() * S.H : -rnd(10, 120), z: z, len: 10 + z * 16, vy: 300 + z * 300, o: 0.1 + z * 0.2, gy: S.H * rnd(0.8, 1.02) };
    },
    frame: function (S, dt, t, x) {
      var d = dt / 1000, slant = 0.13;
      x.lineCap = 'round';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.y += p.vy * d; p.x += p.vy * slant * d;
        if (p.y > p.gy) {
          if (S.sp.length < 34 && p.z > 0.6) S.sp.push({ x: p.x, y: p.gy, r: 1, life: 1, z: p.z });
          S.ps[i] = p = this.mk(S, false);
        }
        x.globalAlpha = p.o; x.strokeStyle = 'rgb(205,222,240)'; x.lineWidth = 0.6 + p.z * 0.7;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.len * slant, p.y - p.len); x.stroke();
      }
      x.lineWidth = 0.8;
      for (var j = S.sp.length - 1; j >= 0; j--) {
        var s = S.sp[j]; s.life -= d * 1.6; s.r += d * 26 * s.z;
        if (s.life <= 0) { S.sp.splice(j, 1); continue; }
        x.globalAlpha = s.life * 0.35; x.strokeStyle = 'rgb(215,230,245)';
        x.beginPath(); x.ellipse(s.x, s.y, s.r, s.r * 0.3, 0, 0, TAU); x.stroke();
      }
    }
  };

  /* ---- leaves ---- */
  FX.leaves = {
    init: function (S) {
      var sets = [['#e0a548', '#a8521f', 0], ['#d9a441', '#8e5a1c', 1], ['#c8692c', '#7a2d18', 0], ['#b8432f', '#6e1f22', 1], ['#a8432a', '#8e2b3f', 0], ['#cf8a3a', '#6b3a14', 1]];
      S.spr = sets.map(function (s) { return leafSpr(s[0], s[1], s[2]); });
      S.ps = []; var n = N(S, 28, 34);
      for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true));
    },
    mk: function (S, start) {
      return { x: rnd(-S.W * 0.1, S.W), y: start ? Math.random() * S.H : -rnd(20, 90), s: rnd(16, 32), vy: rnd(26, 58), rot: rnd(0, TAU), vr: rnd(-0.9, 0.9),
        f: rnd(0.6, 1.3), ph: rnd(0, TAU), amp: rnd(18, 44), spr: pick(S.spr), o: rnd(0.6, 0.85) };
    },
    frame: function (S, dt, t, x) {
      var d = dt / 1000;
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.y += p.vy * d; p.x += (Math.sin(t * p.f + p.ph) * p.amp + 12) * d; p.rot += p.vr * d;
        if (p.y > S.H + 40 || p.x > S.W + 50) S.ps[i] = p = this.mk(S, false);
        var sx = Math.cos(t * p.f * 1.4 + p.ph); sx = (sx < 0 ? -1 : 1) * Math.max(0.18, Math.abs(sx));
        drawSpr(x, p.spr, p.x, p.y, p.s, p.s, p.rot, sx, 1, p.o);
      }
    }
  };

  /* ---- petals ---- */
  FX.petals = {
    init: function (S) {
      S.spr = [petalSpr('#f3b7bf', '#b8475d'), petalSpr('#e79aa6', '#8e2b3f'), petalSpr('#d77486', '#6e1f33'), petalSpr('#fbd3d6', '#c9677a')];
      S.ps = []; var n = N(S, 30, 38);
      for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true));
    },
    mk: function (S, start) {
      return { x: rnd(-S.W * 0.2, S.W), y: start ? Math.random() * S.H : -rnd(20, 80), s: rnd(12, 24), vy: rnd(22, 44), vx: rnd(10, 30), rot: rnd(0, TAU), vr: rnd(-1.2, 1.2),
        f: rnd(0.8, 1.8), ph: rnd(0, TAU), spr: pick(S.spr), o: rnd(0.65, 0.9) };
    },
    frame: function (S, dt, t, x) {
      var d = dt / 1000;
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.y += (p.vy + Math.sin(t * p.f + p.ph) * 10) * d; p.x += (p.vx + Math.cos(t * p.f * 0.7 + p.ph) * 18) * d; p.rot += p.vr * d;
        if (p.y > S.H + 30 || p.x > S.W + 30) S.ps[i] = p = this.mk(S, false);
        var sy = Math.cos(t * p.f + p.ph * 2); sy = (sy < 0 ? -1 : 1) * Math.max(0.22, Math.abs(sy));
        drawSpr(x, p.spr, p.x, p.y, p.s, p.s, p.rot, 1, sy, p.o);
      }
    }
  };

  /* ---- feathers: drifting dove feathers (pendulum fall) ---- */
  FX.feathers = {
    init: function (S) { S.ps = []; var n = N(S, 16, 20); for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true)); },
    mk: function (S, start) {
      return { x0: Math.random() * S.W, y: start ? Math.random() * S.H : -rnd(60, 160), h: rnd(34, 68), vy: rnd(12, 24), f: rnd(0.35, 0.6), ph: rnd(0, TAU),
        sw: rnd(20, 46), tilt: rnd(-0.5, 0.5), o: rnd(0.5, 0.78), dx: rnd(-4, 6) };
    },
    frame: function (S, dt, t, x) {
      var spr = featherSpr(), d = dt / 1000;
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i], u = Math.sin(t * p.f + p.ph), c = Math.cos(t * p.f + p.ph);
        p.y += p.vy * (0.45 + 0.55 * Math.abs(c)) * d; p.x0 += p.dx * d;
        if (p.y > S.H + p.h) S.ps[i] = p = this.mk(S, false);
        var px = p.x0 + u * p.sw, rot = p.tilt + u * 0.55;
        drawSpr(x, spr, px, p.y, p.h / 3, p.h, rot, 1, 1, p.o);
      }
    }
  };

  /* ---- fire: Pentecost tongues of fire resting near the top, gently flickering ---- */
  FX.fire = {
    init: function (S) {
      var n = S.W < 700 ? 6 : S.W < 1100 ? 8 : 10, seg = S.W / n;
      S.fl = []; S.sp = [];
      for (var i = 0; i < n; i++) {
        var dur = rnd(10, 17);
        S.fl.push({ i: i, seg: seg, x: seg * (i + rnd(0.2, 0.8)), y: S.H * rnd(0.07, 0.24), s: rnd(18, 30) * (S.W < 700 ? 0.85 : 1), ph: rnd(0, TAU), dur: dur, st: -rnd(0, dur) });
      }
    },
    flame: function (x, cx, cy, h, w, sway, a, inner) {
      var gr = x.createRadialGradient(cx, cy + h * 0.05, 0, cx, cy - h * 0.25, h * 1.05);
      if (inner) { gr.addColorStop(0, 'rgba(255,255,245,' + a + ')'); gr.addColorStop(0.5, 'rgba(255,236,170,' + (a * 0.8) + ')'); gr.addColorStop(1, 'rgba(255,200,110,0)'); }
      else { gr.addColorStop(0, 'rgba(255,246,214,' + a + ')'); gr.addColorStop(0.28, 'rgba(255,208,110,' + (a * 0.92) + ')'); gr.addColorStop(0.6, 'rgba(236,124,48,' + (a * 0.62) + ')'); gr.addColorStop(1, 'rgba(160,36,40,0)'); }
      x.fillStyle = gr;
      x.beginPath(); x.moveTo(cx + sway, cy - h);
      x.bezierCurveTo(cx + w * 0.25 + sway * 0.5, cy - h * 0.55, cx + w, cy - h * 0.28, cx + w * 0.86, cy + h * 0.04);
      x.bezierCurveTo(cx + w * 0.7, cy + h * 0.34, cx - w * 0.7, cy + h * 0.34, cx - w * 0.86, cy + h * 0.04);
      x.bezierCurveTo(cx - w, cy - h * 0.28, cx - w * 0.25 + sway * 0.5, cy - h * 0.55, cx + sway, cy - h);
      x.fill();
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H;
      var band = x.createLinearGradient(0, 0, 0, H * 0.42);
      band.addColorStop(0, 'rgba(255,170,80,.075)'); band.addColorStop(1, 'rgba(255,170,80,0)');
      x.fillStyle = band; x.fillRect(0, 0, W, H * 0.42);
      x.globalCompositeOperation = 'lighter';
      var glow = glowSpr('255,170,80');
      for (var i = 0; i < S.fl.length; i++) {
        var f = S.fl[i], age = t - f.st;
        if (age > f.dur) { f.st = t; f.dur = rnd(10, 17); f.x = f.seg * (f.i + rnd(0.2, 0.8)); f.y = H * rnd(0.07, 0.24); f.ph = rnd(0, TAU); age = 0; }
        var a = Math.min(1, age / 2.5, (f.dur - age) / 2.5); if (a <= 0) continue;
        a = a * a * (3 - 2 * a);
        var h = f.s * (1 + 0.1 * Math.sin(t * 4.3 + f.ph) + 0.05 * Math.sin(t * 9.1 + f.ph * 2));
        var w = f.s * 0.4 * (1 + 0.05 * Math.sin(t * 6.2 + f.ph));
        var sway = Math.sin(t * 2.2 + f.ph) * f.s * 0.12;
        var cy = f.y + Math.sin(t * 0.5 + f.ph) * 3;
        x.globalAlpha = a * 0.55; var gs = f.s * 5; x.drawImage(glow, f.x - gs / 2, cy - f.s * 0.4 - gs / 2, gs, gs);
        x.globalAlpha = 1;
        this.flame(x, f.x, cy, h, w, sway, 0.82 * a, false);
        this.flame(x, f.x, cy + h * 0.02, h * 0.55, w * 0.5, sway * 0.6, 0.9 * a, true);
        if (dt > 0 && Math.random() < 0.025 * a && S.sp.length < 40) S.sp.push({ x: f.x + sway, y: cy - h * 0.7, vx: rnd(-8, 8), vy: -rnd(14, 32), life: 1 });
      }
      var core = glowSpr('255,214,140');
      for (var j = S.sp.length - 1; j >= 0; j--) {
        var s = S.sp[j], d = dt / 1000; s.x += s.vx * d; s.y += s.vy * d; s.life -= d * 0.7;
        if (s.life <= 0) { S.sp.splice(j, 1); continue; }
        x.globalAlpha = s.life * 0.8; x.drawImage(core, s.x - 4, s.y - 4, 8, 8);
      }
    }
  };

  /* ---- wind: rushing mighty wind — soft sweeping light streaks with a few feathers ---- */
  FX.wind = {
    init: function (S) {
      S.ps = []; var n = N(S, 15, 18);
      for (var i = 0; i < n; i++) S.ps.push(this.mk(S, true));
      S.fe = []; var m = S.W < 700 ? 3 : 5;
      for (var j = 0; j < m; j++) S.fe.push(this.mkF(S, true));
    },
    mk: function (S, start) {
      var len = rnd(0.28, 0.6) * S.W;
      return { y: rnd(0.08, 0.92), len: len, x: start ? rnd(-len, S.W) : -len - rnd(0, S.W * 0.6), sp: rnd(0.16, 0.32) * Math.max(S.W, 600),
        amp: rnd(10, 38), wl: rnd(0.6, 1.5), ph: rnd(0, TAU), o: rnd(0.09, 0.2), w: rnd(0.8, 2.2), rise: rnd(-0.04, 0.01) };
    },
    mkF: function (S, start) {
      return { x: start ? rnd(0, S.W) : -rnd(40, S.W * 0.5), y: rnd(0.15, 0.85) * S.H, vx: rnd(0.1, 0.18) * Math.max(S.W, 600), h: rnd(26, 42), rot: rnd(0, TAU), vr: rnd(0.8, 1.6), ph: rnd(0, TAU), o: rnd(0.45, 0.7) };
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H, d = dt / 1000;
      x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; x.lineJoin = 'round';
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i];
        p.x += p.sp * d; p.y += p.rise * d * 0.2;
        if (p.x > W + 10) S.ps[i] = p = this.mk(S, false);
        var gr = x.createLinearGradient(p.x, 0, p.x + p.len, 0);
        gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(0.65, 'rgba(255,238,205,' + p.o + ')'); gr.addColorStop(1, 'rgba(255,240,210,0)');
        x.strokeStyle = gr;
        x.beginPath();
        for (var k = 0; k <= 22; k++) {
          var px = p.x + (k / 22) * p.len, py = p.y * H + Math.sin((px / W) * p.wl * TAU + t * 1.1 + p.ph) * p.amp;
          if (k) x.lineTo(px, py); else x.moveTo(px, py);
        }
        x.globalAlpha = 0.35; x.lineWidth = p.w * 5; x.stroke();
        x.globalAlpha = 1; x.lineWidth = p.w; x.stroke();
      }
      x.globalCompositeOperation = 'source-over';
      var spr = featherSpr();
      for (var j = 0; j < S.fe.length; j++) {
        var f = S.fe[j];
        f.x += f.vx * d; f.rot += f.vr * d;
        var fy = f.y + Math.sin(t * 1.3 + f.ph) * 26;
        if (f.x > W + 60) S.fe[j] = this.mkF(S, false);
        drawSpr(x, spr, f.x, fy, f.h / 3, f.h, f.rot, 1, Math.max(0.3, Math.abs(Math.cos(t * 1.1 + f.ph))), f.o);
      }
    }
  };

  /* ---- dove: the Spirit descending like a dove in a beam of light ---- */
  FX.dove = {
    P: 17,
    init: function (S) {
      S.ps = []; var n = N(S, 26, 30);
      for (var i = 0; i < n; i++) S.ps.push({ u: Math.random(), v: Math.random(), sp: rnd(0.012, 0.035), r: rnd(1, 2.6), ph: rnd(0, TAU) });
    },
    shape: function (x, f) {
      /* head-down dove, wings raised; unit ~ 140 wide, f = wing lift */
      x.beginPath(); x.ellipse(0, 0, 9, 23, 0, 0, TAU);
      x.moveTo(8.5, 26); x.arc(0, 26, 8.5, 0, TAU);
      x.moveTo(-2.4, 33); x.lineTo(0, 41); x.lineTo(2.4, 33);
      x.moveTo(-6, -16); x.lineTo(-14, -47); x.quadraticCurveTo(0, -55, 14, -47); x.lineTo(6, -16);
      for (var s = -1; s <= 1; s += 2) {
        var tx = 68 * s, ty = -50 * f - 4, bx = 7 * s, by = 10;
        x.moveTo(5 * s, -9);
        x.bezierCurveTo(18 * s, -26 * f - 8, 40 * s, -52 * f - 6, tx, ty);
        var dx = bx - tx, dy = by - ty, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * s * -1, ny = dx / L * s * -1;
        if (ny < 0) { nx = -nx; ny = -ny; }
        var px = tx, py = ty;
        for (var k = 1; k <= 6; k++) {
          var qx = tx + dx * k / 6, qy = ty + dy * k / 6;
          x.quadraticCurveTo((px + qx) / 2 + nx * 7, (py + qy) / 2 + ny * 7, qx, qy);
          px = qx; py = qy;
        }
        x.lineTo(5 * s, -9);
      }
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H, bx = W * 0.5;
      var breathe = 0.85 + 0.15 * Math.sin(t * 0.5);
      /* beam: nested trapezoids for soft edges */
      x.globalCompositeOperation = 'lighter';
      for (var b = 0; b < 8; b++) {
        var tw = W * (0.03 + b * 0.012), bw = Math.max(W * 0.16, 180) * (0.4 + b * 0.12);
        var gr = x.createLinearGradient(0, 0, 0, H * 0.95);
        gr.addColorStop(0, 'rgba(255,240,205,' + (0.036 * breathe) + ')'); gr.addColorStop(0.6, 'rgba(255,232,190,' + (0.017 * breathe) + ')'); gr.addColorStop(1, 'rgba(255,232,190,0)');
        x.fillStyle = gr;
        x.beginPath(); x.moveTo(bx - tw, 0); x.lineTo(bx + tw, 0); x.lineTo(bx + bw, H * 0.95); x.lineTo(bx - bw, H * 0.95); x.closePath(); x.fill();
      }
      /* motes drifting down the beam */
      var g = glowSpr('255,236,200');
      for (var i = 0; i < S.ps.length; i++) {
        var p = S.ps[i]; p.v += p.sp * dt / 1000; if (p.v > 1) { p.v = 0; p.u = Math.random(); }
        var half = (W * 0.035) + (Math.max(W * 0.16, 180) * 0.7 - W * 0.035) * p.v;
        var px = bx + (p.u * 2 - 1) * half * 0.8 + Math.sin(t * 0.8 + p.ph) * 6, py = p.v * H * 0.92;
        x.globalAlpha = 0.5 * Math.sin(p.v * Math.PI) * (0.6 + 0.4 * Math.sin(t * 1.5 + p.ph));
        var s = p.r * 7; x.drawImage(g, px - s / 2, py - s / 2, s, s);
      }
      /* the dove */
      var u = (t % this.P) / this.P, k = clamp(u / 0.82, 0, 1);
      var ease = 0.5 - 0.5 * Math.cos(k * Math.PI);
      var a = Math.min(1, k / 0.14, (1 - k) / 0.3); if (u > 0.82) a = 0;
      if (a > 0) {
        var sc = clamp(Math.min(W, H) * 0.11, 44, 104) / 100;
        var dy = (-0.1 + ease * 0.62) * H, dx = bx + Math.sin(t * 0.45) * W * 0.012;
        var flap = 0.78 + 0.22 * Math.sin(t * 1.5);
        x.globalAlpha = a * 0.7; var hs = 330 * sc; x.drawImage(glowSpr('255,236,190'), dx - hs / 2, dy - hs / 2, hs, hs);
        x.globalCompositeOperation = 'source-over';
        x.save(); x.translate(dx, dy); x.scale(sc, sc); x.rotate(Math.sin(t * 0.6) * 0.05);
        x.globalAlpha = a * 0.92;
        x.shadowColor = 'rgba(255,232,180,.95)'; x.shadowBlur = 26 * sc * S.dpr;
        var fg = x.createLinearGradient(0, -55, 0, 42); fg.addColorStop(0, 'rgba(255,252,242,.95)'); fg.addColorStop(1, 'rgba(255,240,205,.9)');
        x.fillStyle = fg; this.shape(x, flap); x.fill('nonzero');
                x.restore();
      }
    }
  };

  /* ---- glory: slow rotating rays of light from above ---- */
  FX.glory = {
    init: function (S) {
      S.rays = []; var n = 30;
      for (var i = 0; i < n; i++) S.rays.push({ a: (i / n) * TAU + rnd(-0.05, 0.05), w: rnd(0.025, 0.075), o: rnd(0.45, 1), ph: rnd(0, TAU), f: rnd(0.2, 0.5) });
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H, ox = W * 0.5, oy = -H * 0.14, R = Math.sqrt(W * W + H * H) * 1.15;
      var rot = t * 0.022;
      var gr = x.createRadialGradient(ox, oy, 0, ox, oy, R);
      gr.addColorStop(0, 'rgba(255,240,205,.24)'); gr.addColorStop(0.3, 'rgba(255,226,165,.085)'); gr.addColorStop(0.75, 'rgba(255,214,140,.02)'); gr.addColorStop(1, 'rgba(255,214,140,0)');
      x.globalCompositeOperation = 'lighter'; x.fillStyle = gr;
      for (var i = 0; i < S.rays.length; i++) {
        var r = S.rays[i], a = r.a + rot;
        var s = Math.sin(a); if (s < -0.1) continue; /* points up, off-screen */
        x.globalAlpha = r.o * (0.55 + 0.45 * Math.sin(t * r.f + r.ph));
        x.beginPath(); x.moveTo(ox, oy);
        x.lineTo(ox + Math.cos(a - r.w) * R, oy + Math.sin(a - r.w) * R);
        x.lineTo(ox + Math.cos(a + r.w) * R, oy + Math.sin(a + r.w) * R);
        x.closePath(); x.fill();
      }
      var c = x.createRadialGradient(ox, 0, 0, ox, 0, Math.max(W, H) * 0.45);
      c.addColorStop(0, 'rgba(255,236,190,' + (0.16 + 0.04 * Math.sin(t * 0.4)) + ')'); c.addColorStop(1, 'rgba(255,236,190,0)');
      x.globalAlpha = 1; x.fillStyle = c; x.fillRect(0, 0, W, H * 0.6);
    }
  };

  /* ---- water: living-water caustic light + slow ripples ---- */
  FX.water = {
    init: function (S) {
      var cw = Math.round(clamp(S.W / 8, 56, 170)), ch = Math.round(clamp(cw * S.H / S.W, 40, 150));
      S.off = mkCanvas(cw, ch); S.oc = S.off.getContext('2d'); S.img = S.oc.createImageData(cw, ch);
      S.cw = cw; S.ch = ch; S.n = 0; S.rip = []; S.nextRip = 0;
      S.sx = 1.3 * S.W / S.H; S.sy = 1.3;
      if (S.sx < 1.3) { S.sy = 1.3 * S.H / S.W; S.sx = 1.3; }
    },
    compute: function (S, time) {
      var cw = S.cw, ch = S.ch, d = S.img.data, inten = 0.005, k = 0;
      for (var y = 0; y < ch; y++) {
        for (var xx = 0; xx < cw; xx++) {
          var px = (xx / cw) * S.sx * TAU - 250, py = (y / ch) * S.sy * TAU - 250, ix = px, iy = py, c = 1;
          for (var n = 0; n < 4; n++) {
            var t2 = time * (1 - 3.5 / (n + 1));
            var nx = px + Math.cos(t2 - ix) + Math.sin(t2 + iy), ny = py + Math.sin(t2 - iy) + Math.cos(t2 + ix);
            ix = nx; iy = ny;
            var ax = px / (Math.sin(ix + t2) / inten), ay = py / (Math.cos(iy + t2) / inten);
            c += 1 / Math.sqrt(ax * ax + ay * ay);
          }
          c /= 4; c = 1.17 - Math.pow(c, 1.4);
          var v = Math.pow(Math.abs(c), 8); if (v > 1) v = 1;
          d[k] = 150 + 105 * v; d[k + 1] = 214 + 41 * v; d[k + 2] = 236 + 19 * v; d[k + 3] = v * 150;
          k += 4;
        }
      }
      S.oc.putImageData(S.img, 0, 0);
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H;
      if (dt === 0 || (S.n++ % 2) === 0) this.compute(S, t * 0.32 + 23);
      var tint = x.createLinearGradient(0, 0, 0, H);
      tint.addColorStop(0, 'rgba(70,140,170,.03)'); tint.addColorStop(1, 'rgba(70,140,170,.09)');
      x.fillStyle = tint; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter'; x.imageSmoothingEnabled = true; x.globalAlpha = 0.55;
      x.drawImage(S.off, 0, 0, W, H);
      /* ripples */
      if (t > S.nextRip && S.rip.length < 6) { S.rip.push({ x: rnd(0.1, 0.9) * W, y: rnd(0.2, 0.9) * H, r: 0, m: rnd(70, 150) }); S.nextRip = t + rnd(1.8, 3.4); }
      x.lineWidth = 1.2;
      for (var i = S.rip.length - 1; i >= 0; i--) {
        var r = S.rip[i]; r.r += dt / 1000 * 34;
        var life = 1 - r.r / r.m; if (life <= 0) { S.rip.splice(i, 1); continue; }
        for (var j = 0; j < 3; j++) {
          var rr = r.r - j * 13; if (rr <= 0) continue;
          x.globalAlpha = life * 0.22 * (1 - j * 0.3); x.strokeStyle = 'rgb(190,228,240)';
          x.beginPath(); x.ellipse(r.x, r.y, rr, rr * 0.42, 0, 0, TAU); x.stroke();
        }
      }
    }
  };

  /* ---- oil: slow golden anointing drops + quiet shimmer ---- */
  FX.oil = {
    init: function (S) {
      S.dr = []; var n = S.W < 700 ? 6 : 10;
      for (var i = 0; i < n; i++) S.dr.push(this.mk(S, true));
      S.tw = []; var m = N(S, 48, 60);
      for (var j = 0; j < m; j++) S.tw.push({ x: Math.random() * S.W, y: Math.random() * S.H, ph: rnd(0, TAU), f: rnd(0.5, 1.3), r: rnd(1, 2.4) });
    },
    mk: function (S, start) {
      var r = rnd(4.5, 7.5);
      return { x: rnd(0.04, 0.96) * S.W, y0: rnd(0.02, 0.45) * S.H, r: r, age: start ? rnd(0, 9) : -rnd(0, 3), grow: rnd(2.2, 3.5), dist: rnd(0.22, 0.45) * S.H, trail: [] };
    },
    drop: function (x, cx, cy, r, a, stretch) {
      var gr = x.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r * 1.25);
      gr.addColorStop(0, 'rgba(255,248,215,' + a + ')'); gr.addColorStop(0.35, 'rgba(240,196,95,' + (a * 0.9) + ')'); gr.addColorStop(1, 'rgba(150,96,24,' + (a * 0.6) + ')');
      x.fillStyle = gr;
      var top = cy - r * (1.6 + stretch);
      x.beginPath(); x.moveTo(cx, top);
      x.bezierCurveTo(cx + r * 0.35, cy - r * 1.0, cx + r, cy - r * 0.55, cx + r, cy);
      x.arc(cx, cy, r, 0, Math.PI, false);
      x.bezierCurveTo(cx - r, cy - r * 0.55, cx - r * 0.35, cy - r * 1.0, cx, top);
      x.fill();
      x.fillStyle = 'rgba(255,255,250,' + (a * 0.85) + ')';
      x.beginPath(); x.ellipse(cx - r * 0.38, cy - r * 0.3, r * 0.22, r * 0.36, -0.5, 0, TAU); x.fill();
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H, d = dt / 1000;
      /* slow golden sheen band */
      var bp = ((t * 0.04) % 1.6) - 0.3;
      var sg = x.createLinearGradient(W * (bp - 0.3), 0, W * (bp + 0.3), H);
      sg.addColorStop(0, 'rgba(217,164,65,0)'); sg.addColorStop(0.5, 'rgba(240,200,110,.06)'); sg.addColorStop(1, 'rgba(217,164,65,0)');
      x.fillStyle = sg; x.fillRect(0, 0, W, H);
      /* twinkles */
      x.globalCompositeOperation = 'lighter';
      var g = glowSpr('255,214,140');
      for (var j = 0; j < S.tw.length; j++) {
        var p = S.tw[j], s0 = Math.sin(t * p.f + p.ph); if (s0 <= 0) continue;
        var a0 = Math.pow(s0, 6); x.globalAlpha = a0 * 0.8; var s = p.r * 9;
        x.drawImage(g, p.x - s / 2, p.y - s / 2, s, s);
        if (a0 > 0.6) { x.globalAlpha = (a0 - 0.6) * 1.2; x.strokeStyle = '#fff4d6'; x.lineWidth = 0.7; var L = p.r * 4;
          x.beginPath(); x.moveTo(p.x - L, p.y); x.lineTo(p.x + L, p.y); x.moveTo(p.x, p.y - L); x.lineTo(p.x, p.y + L); x.stroke(); }
      }
      /* drops */
      for (var i = 0; i < S.dr.length; i++) {
        var o = S.dr[i]; o.age += d; if (o.age < 0) continue;
        var form = Math.min(1, o.age / o.grow), fall = Math.max(0, o.age - o.grow);
        var dy = 7 * fall * fall + 4 * fall; if (dy > o.dist) { S.dr[i] = this.mk(S, false); continue; }
        var cy = o.y0 + dy, prog = dy / o.dist, a = Math.min(form, 1 - prog * prog) * 0.9;
        if (fall > 0 && dt > 0) { o.trail.push(cy); if (o.trail.length > 70) o.trail.shift(); }
        if (o.trail.length > 1) {
          var tg = x.createLinearGradient(0, o.trail[0], 0, cy);
          tg.addColorStop(0, 'rgba(217,164,65,0)'); tg.addColorStop(1, 'rgba(240,200,110,' + (0.32 * a) + ')');
          x.globalCompositeOperation = 'lighter'; x.globalAlpha = 1; x.strokeStyle = tg; x.lineWidth = o.r * 0.45;
          x.beginPath(); x.moveTo(o.x, o.trail[0] - o.r); x.lineTo(o.x, cy - o.r); x.stroke();
        }
        x.globalCompositeOperation = 'lighter'; x.globalAlpha = a * 0.55; var gs = o.r * 10;
        x.drawImage(g, o.x - gs / 2, cy - gs / 2, gs, gs);
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
        this.drop(x, o.x, cy, o.r * (0.35 + 0.65 * form), a, fall > 0 ? Math.min(0.8, fall * 0.3) : 0.2);
      }
    }
  };

  /* ---- wheat: harvest field swaying along the bottom ---- */
  FX.wheat = {
    init: function (S) {
      var n = Math.round(clamp(S.W / 15, 26, 95)); S.st = [];
      var hmax = clamp(S.H * 0.17, 64, 140);
      for (var i = 0; i < n; i++) {
        var back = i % 3 === 0;
        S.st.push({ x: rnd(-10, S.W + 10), h: hmax * rnd(back ? 0.8 : 0.6, back ? 1.05 : 0.9), lean: rnd(-0.08, 0.1), ph: rnd(0, TAU), back: back });
      }
      S.st.sort(function (a, b) { return (b.back ? 1 : 0) - (a.back ? 1 : 0); });
      S.hmax = hmax; S.ch = [];
      for (var j = 0; j < 18; j++) S.ch.push({ x: Math.random() * S.W, y: S.H - Math.random() * hmax * 2, vx: rnd(8, 20), vy: rnd(-6, -2), ph: rnd(0, TAU), r: rnd(1, 2) });
    },
    layer: function (S, x, t, back) {
      var H = S.H, stems = new Path2D(), grains = new Path2D(), awns = new Path2D();
      for (var i = 0; i < S.st.length; i++) {
        var s = S.st[i]; if (s.back !== back) continue;
        var ang = s.lean + 0.07 * Math.sin(t * 0.9 - s.x * 0.006) + 0.025 * Math.sin(t * 2.1 + s.ph);
        var sn = Math.sin(ang), cs = Math.cos(ang), tx = s.x + sn * s.h, ty = H + 4 - cs * s.h;
        stems.moveTo(s.x, H + 4); stems.quadraticCurveTo(s.x + sn * s.h * 0.35, H + 4 - s.h * 0.55, tx, ty);
        var L = s.h * 0.2, gw = clamp(s.h * 0.022, 1.3, 2.4), gh = gw * 1.9;
        for (var k = 0; k < 7; k++) {
          var along = k / 7 * L + gh * 0.6, side = k % 2 ? 1 : -1;
          var lx = side * gw * 0.95, ly = -along;
          var gx = tx + lx * cs - ly * sn, gy = ty + lx * sn + ly * cs;
          grains.moveTo(gx + gh, gy); grains.ellipse(gx, gy, gw, gh, ang + side * 0.42, 0, TAU);
          if (k > 3) { var ax = gx + Math.sin(ang + side * 0.5) * gh * 3.2, ay = gy - Math.cos(ang + side * 0.5) * gh * 3.2; awns.moveTo(gx, gy); awns.lineTo(ax, ay); }
        }
        var topx = tx + sn * (L + gh * 1.6), topy = ty - cs * (L + gh * 1.6);
        grains.moveTo(topx + gw * 0.8, topy); grains.ellipse(topx, topy, gw * 0.8, gh * 0.9, ang, 0, TAU);
        awns.moveTo(topx, topy); awns.lineTo(topx + sn * gh * 4, topy - cs * gh * 4);
      }
      x.globalAlpha = back ? 0.28 : 0.55;
      x.strokeStyle = back ? 'rgb(140,104,48)' : 'rgb(196,150,70)'; x.lineWidth = back ? 1.1 : 1.5; x.stroke(stems);
      x.fillStyle = back ? 'rgb(176,132,58)' : 'rgb(226,180,88)'; x.fill(grains);
      x.strokeStyle = back ? 'rgba(200,160,90,.5)' : 'rgba(240,206,130,.7)'; x.lineWidth = 0.6; x.stroke(awns);
    },
    frame: function (S, dt, t, x) {
      var W = S.W, H = S.H;
      var band = x.createLinearGradient(0, H - S.hmax * 1.6, 0, H);
      band.addColorStop(0, 'rgba(217,164,65,0)'); band.addColorStop(1, 'rgba(217,164,65,.09)');
      x.fillStyle = band; x.fillRect(0, H - S.hmax * 1.6, W, S.hmax * 1.6);
      this.layer(S, x, t, true); this.layer(S, x, t, false);
      x.globalCompositeOperation = 'lighter'; var g = glowSpr('255,214,140'), d = dt / 1000;
      for (var i = 0; i < S.ch.length; i++) {
        var c = S.ch[i]; c.x += c.vx * d; c.y += (c.vy + Math.sin(t + c.ph) * 4) * d;
        if (c.x > W + 10 || c.y < H - S.hmax * 2.6) { c.x = -10; c.y = H - Math.random() * S.hmax * 1.5; }
        x.globalAlpha = 0.5 * (0.6 + 0.4 * Math.sin(t * 1.4 + c.ph)); var s = c.r * 7;
        x.drawImage(g, c.x - s / 2, c.y - s / 2, s, s);
      }
    }
  };

  /* ================= ENGINE ================= */
  var cv, ctx, W = 0, H = 0, DPR = 1, S = null, cur = null, curId = null, raf = 0, last = 0, t0 = 0, reduce = false, mq = null, rzT = 0;

  function bgOpaque(cs) { return (cs.backgroundImage && cs.backgroundImage !== 'none') || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor); }
  /* If both <html> and <body> paint a background, body's would cover a z-index:-1 canvas.
     Move body's background up to <html> (looks identical: both are full-height). */
  function fixBg() {
    try {
      var h = document.documentElement, b = document.body, hs = getComputedStyle(h), bs = getComputedStyle(b);
      var z = parseInt(cv.style.zIndex, 10); if (!(z < 0)) return;
      if (bgOpaque(bs) && bgOpaque(hs)) {
        h.style.backgroundColor = bs.backgroundColor;
        if (bs.backgroundImage !== 'none') { h.style.backgroundImage = bs.backgroundImage; h.style.backgroundSize = bs.backgroundSize; h.style.backgroundPosition = bs.backgroundPosition; h.style.backgroundRepeat = bs.backgroundRepeat; }
        b.style.background = 'transparent';
      }
    } catch (e) {}
  }
  function size() {
    W = window.innerWidth; H = window.innerHeight; DPR = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  function newState() { return { W: W, H: H, dpr: DPR, k: clamp((W * H) / (1366 * 700), 0.42, 1.15) }; }
  function draw(dt, t) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.shadowBlur = 0; ctx.clearRect(0, 0, W, H);
    try { cur.frame(S, dt, t, ctx); } catch (e) { stop(); if (window.console) console.warn('fp-fx', e); }
  }
  function loop(now) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(50, now - last); last = now;
    draw(dt, (now - t0) / 1000);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function start() {
    stop(); if (!cur) return;
    if (reduce) { draw(0, 6.5); return; }
    if (document.hidden) return;
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function set(id) {
    if (!FX[id]) id = 'motes';
    curId = id; cur = FX[id];
    if (!cv) return id;
    S = newState(); t0 = performance.now(); cur.init(S);
    cv.setAttribute('data-fx', id);
    start();
    try { window.dispatchEvent(new CustomEvent('fpfx', { detail: { id: id } })); } catch (e) {}
    return id;
  }
  function boot() {
    cv = document.createElement('canvas'); cv.id = 'fp-fx'; cv.setAttribute('aria-hidden', 'true'); cv.setAttribute('role', 'presentation');
    var z = (SCRIPT && SCRIPT.getAttribute('data-fx-z')) || '-1';
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;z-index:' + z + ';';
    document.body.insertBefore(cv, document.body.firstChild);
    ctx = cv.getContext('2d');
    if (!ctx) return;
    fixBg(); size();
    mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    reduce = !!(mq && mq.matches);
    if (mq) { var onMq = function () { reduce = mq.matches; set(curId); }; if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq); }
    var q = null; try { q = new URLSearchParams(location.search).get('fx'); } catch (e) {}
    set((q && FX[q]) ? q : (curId || (SCRIPT && SCRIPT.getAttribute('data-fx')) || 'motes'));
    window.addEventListener('resize', function () {
      clearTimeout(rzT);
      rzT = setTimeout(function () {
        var ow = W, oh = H; size();
        if (Math.abs(W - ow) > 2 || Math.abs(H - oh) > 140) set(curId);
        else { S.W = W; S.H = H; S.dpr = DPR; if (reduce) draw(0, 6.5); }
      }, 140);
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    window.addEventListener('message', function (e) { var d = e && e.data; if (d && typeof d === 'object' && typeof d.fpfx === 'string') set(d.fpfx); });
  }

  window.FPFX = {
    list: LIST,
    set: function (id) { return set(String(id || '')); },
    get: function () { return curId; }
  };
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
