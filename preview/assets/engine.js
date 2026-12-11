/* Vault engine: dust, voice, sound, passkey door, holographic vault.
   One engine, two configs: the real Lovo vault and the Tidehold demo. */
(() => {
'use strict';
const C = window.VAULT;
const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};

/* ====================================================================
   SOUND: procedural score + effects (Web Audio), voice clips (HTML audio)
   ==================================================================== */
const S = {
  ctx: null, master: null, music: null, fx: null, delay: null, on: true, padNodes: [], humNodes: null, bellTimer: null,
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { this.on = false; return; }
    const ctx = this.ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 3;
    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    this.master.connect(comp); comp.connect(ctx.destination);
    this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
    this.fx = ctx.createGain(); this.fx.gain.value = 0.8; this.fx.connect(this.master);
    // shared space: two feedback delays as a cheap reverb
    const mk = (t, fb) => { const d = ctx.createDelay(2); d.delayTime.value = t; const g = ctx.createGain(); g.gain.value = fb; d.connect(g); g.connect(d); return [d, g]; };
    const [d1, g1] = mk(0.37, 0.42), [d2, g2] = mk(0.53, 0.38);
    const wet = ctx.createGain(); wet.gain.value = 0.55;
    this.delay = ctx.createGain();
    this.delay.connect(d1); this.delay.connect(d2); g1.connect(wet); g2.connect(wet); wet.connect(this.master);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const ch = this.noise.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  },
  resume() { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); },
  now() { return this.ctx ? this.ctx.currentTime : 0; },
  setOn(v) { this.on = v; if (this.master) this.master.gain.setTargetAtTime(v ? 0.9 : 0, this.now(), 0.08); Voice.mute(!v); },
  musicTo(v, t = 2) { if (this.music) this.music.gain.setTargetAtTime(v, this.now(), t / 3); },
  startScore() {
    if (!this.ctx || this.padNodes.length) return;
    const ctx = this.ctx, t = this.now();
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = 0.7;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05; const lfoG = ctx.createGain(); lfoG.gain.value = 420;
    lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start(t);
    const pg = ctx.createGain(); pg.gain.value = 0.11; lp.connect(pg); pg.connect(this.music); pg.connect(this.delay);
    (C.score || [55, 110, 164.81, 246.94, 261.63]).forEach((f, i) => {
      for (const det of [-6, 6]) {
        const o = ctx.createOscillator(); o.type = i === 0 ? 'sine' : 'sawtooth';
        o.frequency.value = f; o.detune.value = det + rnd(-3, 3);
        const g = ctx.createGain(); g.gain.value = i === 0 ? 0.9 : 0.16 / (1 + i * 0.25);
        o.connect(g); g.connect(lp); o.start(t); this.padNodes.push(o);
      }
    });
    this.padNodes.push(lfo);
    const bells = C.bells || [440, 523.25, 587.33, 659.25, 783.99, 880, 987.77];
    const ring = () => {
      if (!this.ctx) return;
      const f = bells[(Math.random() * bells.length) | 0] * (Math.random() < 0.3 ? 2 : 1);
      this.bell(f, 0.05, 3.5);
      this.bellTimer = setTimeout(ring, rnd(1700, 3600));
    };
    this.bellTimer = setTimeout(ring, 1200);
  },
  bell(f, vol = 0.05, dec = 3) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2.01;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.music); g.connect(this.delay);
    o.start(t); o2.start(t); o.stop(t + dec); o2.stop(t + dec);
  },
  burst(dur, freq, q, vol, dest) {
    const ctx = this.ctx, t = this.now();
    const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g); g.connect(dest || this.fx);
    src.start(t, rnd(0, 1.5)); src.stop(t + dur + 0.02);
    return { bp, g, t };
  },
  crackle(n = 10, spread = 0.6, vol = 0.18) {
    if (!this.ctx) return;
    for (let i = 0; i < n; i++) setTimeout(() => {
      this.burst(rnd(0.006, 0.03), rnd(2500, 7000), rnd(0.8, 3), vol * rnd(0.4, 1));
      if (Math.random() < 0.25) this.zap();
    }, rnd(0, spread * 1000));
  },
  zap(from = rnd(1600, 2600), to = rnd(200, 420), dur = 0.07, vol = 0.05) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3500;
    o.connect(lp); lp.connect(g); g.connect(this.fx); o.start(t); o.stop(t + dur + 0.02);
  },
  tick() { if (this.ctx) this.burst(0.012, 5200, 6, 0.12); },
  whoosh(dur = 2.5, vol = 0.22) {
    if (!this.ctx) return;
    const b = this.burst(dur, 300, 0.7, vol);
    b.g.gain.cancelScheduledValues(b.t);
    b.g.gain.setValueAtTime(0, b.t); b.g.gain.linearRampToValueAtTime(vol, b.t + dur * 0.5); b.g.gain.exponentialRampToValueAtTime(0.0001, b.t + dur);
    b.bp.frequency.setValueAtTime(180, b.t); b.bp.frequency.exponentialRampToValueAtTime(2400, b.t + dur * 0.6); b.bp.frequency.exponentialRampToValueAtTime(400, b.t + dur);
  },
  boom(vol = 0.6) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.4);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 1.7);
    this.burst(0.6, 900, 0.5, 0.25);
  },
  rise(dur = 1.6, vol = 0.12) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(80, t); o.frequency.exponentialRampToValueAtTime(880, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(5000, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.3);
    o.connect(lp); lp.connect(g); g.connect(this.fx); g.connect(this.delay); o.start(t); o.stop(t + dur + 0.4);
  },
  hum(on) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    if (on && !this.humNodes) {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.14, t + 2);
      const trem = ctx.createOscillator(); trem.frequency.value = 5.5; const tg = ctx.createGain(); tg.gain.value = 0.04; trem.connect(tg); tg.connect(g.gain);
      const os = [55, 110.4, 165].map((f, i) => { const o = ctx.createOscillator(); o.type = i ? 'sawtooth' : 'sine'; o.frequency.value = f; o.connect(lp); o.start(t); return o; });
      trem.start(t); lp.connect(g); g.connect(this.fx);
      this.humNodes = { g, os: [...os, trem] };
    } else if (!on && this.humNodes) {
      const h = this.humNodes; this.humNodes = null;
      h.g.gain.setTargetAtTime(0, t, 0.4); setTimeout(() => h.os.forEach(o => { try { o.stop(); } catch (e) {} }), 2500);
    }
  },
  alarm(secs = 2.6) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = this.now();
    const o = ctx.createOscillator(); o.type = 'square';
    for (let i = 0; i < secs / 0.25; i++) o.frequency.setValueAtTime(i % 2 ? 660 : 880, t + i * 0.25);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.13, t + 0.05); g.gain.setValueAtTime(0.13, t + secs - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + secs);
    o.connect(lp); lp.connect(g); g.connect(this.fx); o.start(t); o.stop(t + secs + 0.05);
  },
};

const Voice = {
  clips: {}, cur: null, muted: false,
  load() {
    for (const [k, url] of Object.entries(C.voice || {})) {
      const a = new Audio(); a.preload = 'auto'; a.src = url; a.crossOrigin = null; this.clips[k] = a;
    }
  },
  unlock() { // iOS: touch each element inside the first tap so later play() calls are allowed
    for (const a of Object.values(this.clips)) { try { a.muted = true; const p = a.play(); if (p) p.then(() => { a.pause(); a.currentTime = 0; a.muted = this.muted; }).catch(() => { a.muted = this.muted; }); } catch (e) {} }
  },
  mute(m) { this.muted = m; for (const a of Object.values(this.clips)) a.muted = m; },
  stop() { if (this.cur) { try { this.cur.pause(); } catch (e) {} this.cur = null; } },
  play(k, fallbackMs = 1500) {
    const a = this.clips[k];
    return new Promise((res) => {
      if (!a) return setTimeout(res, fallbackMs);
      this.stop(); this.cur = a; a.currentTime = 0; a.muted = this.muted;
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      a.onended = fin; a.onerror = () => setTimeout(fin, fallbackMs);
      const p = a.play(); if (p) p.catch(() => setTimeout(fin, fallbackMs));
      const max = (isFinite(a.duration) && a.duration > 0 ? a.duration * 1000 : fallbackMs * 4) + 1200;
      setTimeout(fin, max);
    });
  },
};

/* ====================================================================
   CANVAS: stars, watchers, dust
   ==================================================================== */
const cv = $('#fx'), g = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
const pointer = { x: 0.5, y: 0.5, px: 0, py: 0, moved: 0 };
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0);
  pointer.px = pointer.x * W; pointer.py = pointer.y * H;
  if (Dust.ami) Dust.retarget();
}
addEventListener('resize', resize);
const onPoint = (x, y) => { pointer.x = x / W; pointer.y = y / H; pointer.px = x; pointer.py = y; pointer.moved = performance.now(); };
addEventListener('pointermove', e => onPoint(e.clientX, e.clientY), { passive: true });
addEventListener('touchmove', e => { const t = e.touches[0]; if (t) onPoint(t.clientX, t.clientY); }, { passive: true });

const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const MACH = hex(C.colors.machine), HUM = hex(C.colors.human), ALM = hex(C.colors.alarm || '#ff2846');
const BUCKETS = 10;

const Stars = {
  list: [], speed: 0.02, target: 0.02,
  init(n) { this.list = Array.from({ length: n }, () => ({ x: rnd(-1, 1), y: rnd(-1, 1), z: rnd(0.05, 1), b: rnd(0.3, 1) })); },
  draw(dt) {
    this.speed = lerp(this.speed, this.target, 0.03);
    const cx = W / 2, cy = H * 0.46, f = Math.max(W, H) * 0.6;
    g.lineCap = 'round';
    for (const s of this.list) {
      const pz = s.z; s.z -= this.speed * dt * 0.06;
      if (s.z <= 0.03) { s.x = rnd(-1, 1); s.y = rnd(-1, 1); s.z = 1; continue; }
      const x = cx + (s.x / s.z) * f * 0.5, y = cy + (s.y / s.z) * f * 0.5;
      if (x < -50 || x > W + 50 || y < -50 || y > H + 50) { s.z = 1; s.x = rnd(-1, 1); s.y = rnd(-1, 1); continue; }
      const a = clamp((1 - s.z) * 1.2, 0, 1) * s.b;
      if (this.speed > 0.08) {
        const ox = cx + (s.x / pz) * f * 0.5, oy = cy + (s.y / pz) * f * 0.5;
        g.strokeStyle = `rgba(170,190,255,${a})`; g.lineWidth = clamp((1 - s.z) * 2.2, 0.3, 2.4);
        g.beginPath(); g.moveTo(ox, oy); g.lineTo(x, y); g.stroke();
      } else {
        g.fillStyle = `rgba(190,205,255,${a * 0.8})`;
        const r = clamp((1 - s.z) * 1.6, 0.3, 1.8); g.fillRect(x, y, r, r);
      }
    }
  },
};

const Watchers = {
  eyes: [], alpha: 0,
  init() {
    const n = W < 700 ? 14 : 24; this.eyes = [];
    for (let i = 0; i < n; i++) {
      let x, y, tries = 0;
      do { x = rnd(0.06, 0.94) * W; y = rnd(0.08, 0.9) * H; tries++; } while (tries < 40 && Math.hypot((x - W / 2) / W, (y - H / 2) / H) < 0.18);
      this.eyes.push({ x, y, s: rnd(9, 22) * (W < 700 ? 0.8 : 1), open: 0, want: 0, at: rnd(0, 2600), blink: rnd(2000, 6000) });
    }
  },
  wake(t0) { this.eyes.forEach(e => { e.want = 0; e.wakeAt = t0 + e.at; }); this.alpha = 1; },
  draw(now) {
    if (this.alpha <= 0.01) return;
    for (const e of this.eyes) {
      if (e.wakeAt && now > e.wakeAt && !e.awake) { e.awake = true; e.want = 1; S.tick(); }
      if (e.awake && now > (e.nextBlink || 0)) { e.blinkUntil = now + 140; e.nextBlink = now + e.blink + rnd(0, 3000); }
      const tgt = e.awake && !(e.blinkUntil > now) ? e.want : 0;
      e.open = lerp(e.open, tgt, 0.12);
      if (e.open < 0.02) continue;
      const a = this.alpha * clamp(e.open, 0, 1);
      const w = e.s * 1.7, h = e.s * 0.85 * e.open;
      g.save(); g.translate(e.x, e.y);
      g.globalAlpha = a;
      g.shadowColor = C.colors.machine; g.shadowBlur = 18;
      g.strokeStyle = 'rgba(140,170,255,.9)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, -h * 1.6, w, 0); g.quadraticCurveTo(0, h * 1.6, -w, 0); g.closePath();
      g.fillStyle = 'rgba(8,12,40,.85)'; g.fill(); g.stroke();
      g.clip();
      const dx = clamp((pointer.px - e.x) / W * 3, -1, 1) * w * 0.4, dy = clamp((pointer.py - e.y) / H * 3, -1, 1) * h * 0.5;
      const rg = g.createRadialGradient(dx, dy, 0, dx, dy, e.s * 0.75);
      rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.18, C.colors.human); rg.addColorStop(0.55, C.colors.machine); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(dx, dy, e.s * 0.75, 0, Math.PI * 2); g.fill();
      g.restore();
    }
  },
};


/* ====================================================================
   LIVING CAST (video): Ami and the Watchers are filmed beings, not dots.
   Black-background clips are composited with mix-blend-mode:screen.
   ==================================================================== */
const V = C.video || null;
const AmiV = {
  on: !!(V && V.amiIdle), el: null, v: {}, state: null,
  init() {
    if (!this.on) return;
    const el = this.el = document.createElement('div'); el.id = 'ami'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = ['form', 'idle', 'raise'].map(k => `<video data-k="${k}" muted playsinline preload="auto"${k === 'idle' ? ' loop' : ''}></video>`).join('');
    document.body.appendChild(el);
    el.querySelectorAll('video').forEach(v => { const k = v.dataset.k; this.v[k] = v; v.src = V['ami' + k[0].toUpperCase() + k.slice(1)] || V.amiIdle; });
  },
  only(k) { for (const [n, v] of Object.entries(this.v)) v.classList.toggle('on', n === k); },
  play(k) { const v = this.v[k]; if (!v) return; try { v.currentTime = 0; } catch (e) {} this.only(k); const p = v.play(); if (p) p.catch(() => {}); },
  form() { if (!this.on) return; this.state = 'form'; this.play('form'); this.v.form.onended = () => { if (this.state === 'form') { this.state = 'idle'; this.play('idle'); } }; },
  idle() { if (!this.on || this.state === 'idle' || this.state === 'form') return; this.state = 'idle'; this.play('idle'); },
  raise() { if (!this.on) return; this.state = 'raise'; this.play('raise'); this.v.raise.onended = () => { if (this.state === 'raise') { this.state = 'held'; } }; },
  place(cx, cy, scale) {
    if (!this.on || !this.el) return;
    const h = Math.min(H * 0.66, W * 1.15) * scale * 1.18;
    this.el.style.left = (cx * 100) + '%'; this.el.style.top = (cy * 100) + '%'; this.el.style.height = h + 'px';
    const w = h * 9 / 16; this.box = { left: cx * W - w * 0.36, right: cx * W + w * 0.36, top: cy * H - h / 2, bottom: cy * H + h / 2, width: w };
  },
  reset() { this.state = null; for (const v of Object.values(this.v)) { try { v.pause(); } catch (e) {} v.classList.remove('on'); } },
  tick(now) {
    if (!this.on || !this.el) return;
    this.el.style.opacity = Dust.amiAlpha.toFixed(3);
    const hue = (Dust.H - 0.05) * 48, glow = 1 + Dust.speak * (0.12 + 0.1 * Math.sin(now / 85));
    this.el.style.filter = `hue-rotate(${hue.toFixed(1)}deg) brightness(${glow.toFixed(2)}) saturate(${(1.05 + Dust.speak * 0.2).toFixed(2)})`;
  },
};

const EyesV = {
  on: !!(V && V.eyes && V.eyes.length), wrap: null, list: [], kinds: ['follow', 'shy', 'drift', 'curious', 'watcher', 'twitch'],
  init() {
    if (!this.on) return;
    if (!this.wrap) { this.wrap = document.createElement('div'); this.wrap.id = 'eyes'; this.wrap.setAttribute('aria-hidden', 'true'); document.body.appendChild(this.wrap); }
    this.wrap.innerHTML = ''; this.list = [];
    const n = Math.min(V.eyes.length, W < 700 ? 5 : 8), mob = W < 700;
    const pts = [];
    const order = V.eyes.map((u, i) => i).sort(() => Math.random() - 0.5).slice(0, n);
    for (let k = 0; k < n; k++) {
      const size = mob ? rnd(64, 104) : rnd(90, 170);
      let x, y, ok, tries = 0;
      do {
        x = rnd(0.07, 0.93) * W; y = rnd(0.1, 0.86) * H; tries++;
        ok = Math.hypot((x - W / 2) / W, (y - H * 0.5) / H) > 0.2 && pts.every(p => Math.hypot(p[0] - x, p[1] - y) > (p[2] + size) * 0.62);
      } while (!ok && tries < 80);
      pts.push([x, y, size]);
      const el = document.createElement('div'); el.className = 'eye';
      el.style.width = el.style.height = size + 'px'; el.style.left = (x - size / 2) + 'px'; el.style.top = (y - size / 2) + 'px';
      const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
      v.src = V.eyes[order[k]]; v.playbackRate = rnd(0.75, 1.15);
      el.appendChild(v); this.wrap.appendChild(el);
      this.list.push({ el, v, x, y, size, kind: this.kinds[k % this.kinds.length], seed: rnd(1000), ox: 0, oy: 0, sc: 1, rot: rnd(-12, 12), nextBlink: performance.now() + rnd(2500, 7000), open: false });
    }
  },
  wake(stagger = 380) {
    if (!this.on) return;
    this.list.forEach((e, i) => setTimeout(() => this.openEye(e), i * stagger + rnd(0, 260)));
  },
  openEye(e) { if (e.open) return; e.open = true; e.el.classList.add('open'); try { e.v.currentTime = rnd(0, 2); } catch (x) {} const p = e.v.play(); if (p) p.catch(() => {}); S.tick(); },
  closeEye(e) { e.open = false; e.el.classList.remove('open'); setTimeout(() => { if (!e.open) try { e.v.pause(); } catch (x) {} }, 700); },
  sleep(stagger = 160) { if (!this.on) return; [...this.list].sort(() => Math.random() - 0.5).forEach((e, i) => setTimeout(() => this.closeEye(e), i * stagger)); },
  // a few eyes gather around the door to keep watch
  guard(count = 4) {
    if (!this.on) return;
    this.init();
    const r = Math.min(W * 0.76, 600, H * 0.86) / 2;
    // keep clear of the seal (top-left) and Ami (right side), and stay on screen
    const keepOut = [];
    // the seal's companion spot is fixed by CSS; Ami's is her target box (her element may still be gliding there)
    const sw = W < 700 ? 84 : Math.min(Math.min(W, H) * 0.24, 170), sl = W < 700 ? 46 : Math.max(70, W * 0.09), stp = H * (W < 700 ? 0.09 : 0.12);
    keepOut.push({ left: sl - sw / 2, right: sl + sw / 2, top: stp, bottom: stp + sw * 1.25 });
    if (AmiV.box) keepOut.push(AmiV.box);
    const sz0 = W < 700 ? 70 : 120;
    const hits = (x, y, s) => keepOut.some(b => x + s / 2 > b.left - 8 && x - s / 2 < b.right + 8 && y + s / 2 > b.top - 8 && y - s / 2 < b.bottom + 8);
    const cands = [];
    for (const pad of [0.55, 0.2, -0.1]) for (let k = 0; k < 36; k++) {
      const ang = -Math.PI + k * Math.PI / 18;
      const x = W / 2 + Math.cos(ang) * (r + sz0 * pad), y = H * 0.47 + Math.sin(ang) * (r + sz0 * pad * 0.8);
      if (x < sz0 / 2 + 6 || x > W - sz0 / 2 - 6 || y < sz0 / 2 + 40 || y > H - sz0 / 2 - 90) continue;
      if (hits(x, y, sz0)) continue;
      cands.push({ ang, x, y });
    }
    // pick spread-out spots: greedy farthest-point
    const spots = [];
    const pref = [-0.75, 2.5, -2.4, 0.65];
    for (const p of pref) { if (spots.length >= count) break; const c = cands.slice().sort((a, b) => Math.abs(a.ang - p) - Math.abs(b.ang - p))[0]; if (c && !spots.some(s => Math.hypot(s.x - c.x, s.y - c.y) < sz0 * 1.6)) spots.push(c); }
    while (spots.length < count && cands.length) {
      let best = null, bd = -1;
      for (const c of cands) { const d = Math.min(...spots.map(s => Math.hypot(s.x - c.x, s.y - c.y)), 1e9); if (d > bd) { bd = d; best = c; } }
      if (!best || bd < sz0 * 1.2) break; spots.push(best);
    }
    count = Math.min(count, spots.length);
    this.list.slice(0, count).forEach((e, i) => {
      const sz = Math.min(e.size, sz0);
      const { x, y } = spots[i];
      Object.assign(e, { x, y, size: sz }); e.el.style.width = e.el.style.height = sz + 'px'; e.el.style.left = (x - sz / 2) + 'px'; e.el.style.top = (y - sz / 2) + 'px';
      setTimeout(() => this.openEye(e), 600 + i * 450);
    });
    this.list.slice(count).forEach(e => e.el.remove());
    this.list = this.list.slice(0, count);
  },
  alarm(on) { if (!this.on) return; this.list.forEach(e => { e.el.classList.toggle('alarm', on); if (on) this.openEye(e); }); },
  hideAll() { if (!this.on) return; this.list.forEach(e => this.closeEye(e)); },
  tick(now) {
    if (!this.on) return;
    const t = now / 1000;
    for (const e of this.list) {
      if (!e.open) continue;
      const dx = pointer.px - e.x, dy = pointer.py - e.y, d = Math.hypot(dx, dy) || 1, near = clamp(1 - d / 420, 0, 1);
      let tx = 0, ty = 0, sc = 1, rot = e.rot;
      switch (e.kind) {
        case 'follow': tx = dx / d * 14 * (1 - near * 0.3); ty = dy / d * 10; rot = e.rot + dx / W * 10; break;
        case 'shy': tx = -dx / d * 34 * near; ty = -dy / d * 26 * near; sc = 1 - near * 0.35; break;
        case 'drift': tx = Math.sin(t * 0.4 + e.seed) * 18; ty = Math.cos(t * 0.33 + e.seed) * 14; rot = e.rot + Math.sin(t * 0.2 + e.seed) * 8; break;
        case 'curious': sc = 1 + near * 0.35; tx = dx / d * 8 * near; ty = dy / d * 8 * near; break;
        case 'watcher': tx = dx / d * 6; ty = dy / d * 4; sc = 1 + Math.sin(t * 0.9 + e.seed) * 0.03; break;
        case 'twitch': if (Math.random() < 0.012) { e.jx = rnd(-14, 14); e.jy = rnd(-10, 10); } tx = e.jx || 0; ty = e.jy || 0; break;
      }
      e.ox = lerp(e.ox, tx, 0.06); e.oy = lerp(e.oy, ty, 0.06); e.sc = lerp(e.sc, sc, 0.08);
      e.el.style.transform = `translate(${e.ox.toFixed(1)}px,${e.oy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${e.sc.toFixed(3)})`;
      if (now > e.nextBlink) { // each one blinks on its own clock
        e.el.classList.add('blink'); setTimeout(() => e.el.classList.remove('blink'), e.kind === 'twitch' ? 90 : 160);
        e.nextBlink = now + (e.kind === 'shy' ? rnd(1500, 3500) : e.kind === 'watcher' ? rnd(7000, 12000) : rnd(3000, 8000));
      }
    }
  },
};

/* --- shape sampling --- */
function sampleCanvas(draw, w, h, n, probFn) {
  const oc = document.createElement('canvas'); oc.width = w; oc.height = h;
  const o = oc.getContext('2d'); draw(o);
  const d = o.getImageData(0, 0, w, h).data, pts = [];
  let guard = 0;
  while (pts.length < n && guard < n * 400) {
    guard++;
    const x = (Math.random() * w) | 0, y = (Math.random() * h) | 0;
    if (d[(y * w + x) * 4 + 3] > 120 && (!probFn || Math.random() < probFn(x, y))) pts.push([x, y]);
  }
  while (pts.length < n && pts.length) pts.push(pts[(Math.random() * pts.length) | 0]);
  return pts;
}
function figure(o, pose) {
  o.fillStyle = '#fff'; o.strokeStyle = '#fff'; o.lineCap = 'round'; o.lineJoin = 'round';
  o.beginPath(); o.arc(100, 46, 25, 0, Math.PI * 2); o.fill();
  o.fillRect(91, 66, 18, 20);
  o.beginPath(); o.moveTo(46, 100); o.quadraticCurveTo(100, 78, 154, 100); o.lineTo(140, 212); o.quadraticCurveTo(100, 226, 60, 212); o.closePath(); o.fill();
  o.lineWidth = 17;
  o.beginPath(); o.moveTo(50, 106); o.lineTo(36, 206); o.stroke();
  if (pose === 'raise') { o.beginPath(); o.moveTo(150, 104); o.lineTo(176, 50); o.lineTo(190, 6); o.stroke(); o.beginPath(); o.arc(191, 4, 11, 0, Math.PI * 2); o.fill(); }
  else if (pose === 'reach') { o.beginPath(); o.moveTo(150, 104); o.lineTo(196, 120); o.lineTo(232, 108); o.stroke(); o.beginPath(); o.arc(236, 107, 10, 0, Math.PI * 2); o.fill(); }
  else { o.beginPath(); o.moveTo(150, 106); o.lineTo(164, 206); o.stroke(); }
  o.lineWidth = 22;
  o.beginPath(); o.moveTo(80, 214); o.lineTo(76, 300); o.stroke();
  o.beginPath(); o.moveTo(120, 214); o.lineTo(124, 300); o.stroke();
}
const shapeCache = {};
function amiShape(pose, n) {
  const key = pose + n;
  if (!shapeCache[key]) shapeCache[key] = sampleCanvas(o => figure(o, pose), 250, 310, n, (x, y) => (y < 205 ? 1 : clamp(1 - (y - 205) / 95, 0.04, 1) ** 1.6));
  return shapeCache[key];
}
function glyphShape(ch, n) {
  const key = 'g' + ch + n;
  if (!shapeCache[key]) shapeCache[key] = sampleCanvas(o => {
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.font = `700 ${ch.length > 1 ? 120 : 170}px ${C.glyphFont || 'Cinzel'}, Georgia, serif`;
    o.fillText(ch, 100 * Math.max(1, ch.length * 0.6), 105);
  }, 200 * Math.max(1, Math.ceil(ch.length * 0.6)), 200, n);
  return shapeCache[key];
}
function ringShape(n, r1, r2) { return Array.from({ length: n }, () => { const a = rnd(Math.PI * 2), r = rnd(r1, r2); return [Math.cos(a) * r, Math.sin(a) * r]; }); }
function rectShape(n, w, h) {
  return Array.from({ length: n }, () => { const s = rnd(2 * (w + h)); if (s < w) return [s - w / 2, -h / 2]; if (s < w + h) return [w / 2, s - w - h / 2]; if (s < 2 * w + h) return [w / 2 - (s - w - h), h / 2]; return [-w / 2, h / 2 - (s - 2 * w - h)]; });
}

/* --- the dust --- */
const Dust = {
  n: 0, A: 0, x: null, y: null, vx: null, vy: null, tx: null, ty: null, has: null, seed: null, size: null,
  H: 0.05, Ht: 0.05, speak: 0, ami: null, amiPose: 'idle', amiCX: 0.5, amiCY: 0.6, amiScale: 1, amiAlpha: 0, freeMode: 'drift', alarm: 0, breath: 0,
  init() {
    const n = this.n = reduce ? 900 : (W < 700 ? 1500 : 2600);
    this.A = Math.floor(n * (AmiV.on ? 0.2 : 0.62));
    const F = (k) => new Float32Array(n);
    this.x = F(); this.y = F(); this.vx = F(); this.vy = F(); this.tx = F(); this.ty = F(); this.has = new Uint8Array(n); this.seed = F(); this.size = F();
    for (let i = 0; i < n; i++) { this.x[i] = rnd(W); this.y[i] = rnd(H); this.vx[i] = rnd(-0.2, 0.2); this.vy[i] = rnd(-0.2, 0.2); this.seed[i] = Math.random(); this.size[i] = rnd(0.8, 2.1); }
  },
  setAmi(pose, cx, cy, scale) {
    if (pose) this.amiPose = pose; if (cx !== undefined) this.amiCX = cx; if (cy !== undefined) this.amiCY = cy; if (scale !== undefined) this.amiScale = scale;
    this.ami = true; this.retarget();
    if (AmiV.on) { AmiV.place(this.amiCX, this.amiCY, this.amiScale); if (this.amiPose === 'raise') AmiV.raise(); else AmiV.idle(); }
  },
  retarget() {
    if (!this.ami) return;
    const pts = amiShape(this.amiPose, this.A);
    const hgt = Math.min(H * 0.56, W * 0.95) * this.amiScale, s = hgt / 310;
    const ox = this.amiCX * W - 125 * s, oy = this.amiCY * H - 155 * s;
    for (let i = 0; i < this.A; i++) { this.tx[i] = ox + pts[i][0] * s; this.ty[i] = oy + pts[i][1] * s; this.has[i] = 1; }
  },
  releaseAmi() { AmiV.reset(); this.ami = null; for (let i = 0; i < this.A; i++) { this.has[i] = 0; this.vx[i] += rnd(-2, 2); this.vy[i] += rnd(-2, 2); } },
  // free dust (indices A..n) toward a shape centred at (cx,cy) in px with scale s
  freeTo(pts, cx, cy, s, from = this.A, count = this.n - this.A) {
    for (let k = 0; k < count; k++) { const i = from + k, p = pts[k % pts.length]; this.tx[i] = cx + p[0] * s; this.ty[i] = cy + p[1] * s; this.has[i] = 1; }
  },
  freeRelease(from = this.A, count = this.n - this.A, kick = 3) { for (let k = 0; k < count; k++) { const i = from + k; this.has[i] = 0; this.vx[i] += rnd(-kick, kick); this.vy[i] += rnd(-kick, kick); } },
  emitFromHand(from, count) { // teleport some free dust to Ami's hand so streams flow out of it
    const hgt = Math.min(H * 0.56, W * 0.95) * this.amiScale, s = hgt / 310;
    const hx = this.amiCX * W - 125 * s + (this.amiPose === 'reach' ? 236 : this.amiPose === 'raise' ? 191 : 164) * s;
    const hy = this.amiCY * H - 155 * s + (this.amiPose === 'reach' ? 107 : this.amiPose === 'raise' ? 4 : 206) * s;
    for (let k = 0; k < count; k++) { const i = from + k; this.x[i] = hx + rnd(-6, 6); this.y[i] = hy + rnd(-6, 6); this.vx[i] = rnd(-1, 1); this.vy[i] = rnd(-1, 1); }
  },
  step(dt, now) {
    this.H = lerp(this.H, this.Ht, 0.02);
    const n = this.n, A = this.A, t = now * 0.001;
    const jit = 0.35 + this.speak * 1.6;
    for (let i = 0; i < n; i++) {
      let ax = 0, ay = 0;
      if (this.has[i]) {
        let tx = this.tx[i], ty = this.ty[i];
        if (i < A) { // Ami: alive, breathing, unfinished
          tx += Math.sin(t * 1.3 + this.seed[i] * 40) * jit; ty += Math.cos(t * 1.1 + this.seed[i] * 31) * jit + Math.sin(t * 0.8) * 2;
          if (this.seed[i] > 0.985) ty -= ((t * 40 + this.seed[i] * 900) % 120); // flakes lifting off
        }
        ax = (tx - this.x[i]) * 0.012; ay = (ty - this.y[i]) * 0.012;
        this.vx[i] = this.vx[i] * 0.86 + ax * dt * 0.06; this.vy[i] = this.vy[i] * 0.86 + ay * dt * 0.06;
      } else {
        const sw = Stars.speed > 0.06;
        this.vx[i] += Math.sin(t * 0.3 + this.seed[i] * 50) * 0.003; this.vy[i] += Math.cos(t * 0.27 + this.seed[i] * 70) * 0.003 + (sw ? 0 : -0.0006);
        this.vx[i] *= 0.985; this.vy[i] *= 0.985;
        if (sw) { const dx = this.x[i] - W / 2, dy = this.y[i] - H * 0.46; this.vx[i] += dx * 0.0004 * Stars.speed * 10; this.vy[i] += dy * 0.0004 * Stars.speed * 10; }
      }
      this.x[i] += this.vx[i] * dt * 0.06; this.y[i] += this.vy[i] * dt * 0.06;
      if (!this.has[i]) { if (this.x[i] < -20) this.x[i] = W + 10; else if (this.x[i] > W + 20) this.x[i] = -10; if (this.y[i] < -20) this.y[i] = H + 10; else if (this.y[i] > H + 20) this.y[i] = -10; }
    }
  },
  draw(now) {
    const n = this.n, A = this.A, H0 = this.H, al = this.alarm;
    const bins = Array.from({ length: BUCKETS + 1 }, () => []);
    for (let i = 0; i < n; i++) {
      let b;
      if (al > 0.05 && Math.random() < al) b = BUCKETS;
      else { const hv = clamp(H0 * 1.35 - this.seed[i] * 0.35 + (i < A ? 0 : -0.15), 0, 1); b = Math.round(hv * (BUCKETS - 1)); }
      bins[b].push(i);
    }
    g.globalCompositeOperation = 'lighter';
    const amiA = AmiV.on ? 0 : this.amiAlpha;
    for (let b = 0; b <= BUCKETS; b++) {
      const list = bins[b]; if (!list.length) continue;
      const c = b === BUCKETS ? ALM : [0, 1, 2].map(k => Math.round(lerp(MACH[k], HUM[k], b / (BUCKETS - 1))));
      g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
      for (const i of list) {
        const isAmi = i < A && this.has[i];
        const a = isAmi ? amiA * (0.55 + this.speak * 0.45) : (this.has[i] ? 0.9 : 0.35 + this.seed[i] * 0.3);
        if (a <= 0.02) continue;
        g.globalAlpha = a;
        const s = this.size[i] * (isAmi ? 1.15 : 1);
        g.fillRect(this.x[i], this.y[i], s, s);
      }
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};

/* --- main loop --- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last); last = now;
  g.fillStyle = 'rgba(3,4,10,0.38)'; g.fillRect(0, 0, W, H);
  Stars.draw(dt);
  Watchers.draw(now);
  AmiV.tick(now); EyesV.tick(now); Meter.tick();
  Dust.step(dt, now);
  Dust.draw(now);
  trackEyes();
  requestAnimationFrame(frame);
}

/* ====================================================================
   DOM pieces: seal (logo), door, captions, holo
   ==================================================================== */
const seal = $('#seal'), door = $('#door'), cap = $('#cap'), holo = $('#holo'), hud = $('#hud'), gate = $('#gate'), flash = $('#flash'), alarmglow = $('#alarmglow'), doorlink = $('#doorlink');
/* the L.O.V.E.-O wordmark: metal letters, gem dots, and the hyphen as a bar of light */
function wordmark(sub) {
  const parts = 'L.O.V.E.-O'.split('').map((ch, i) => ch === '.' ? `<i class="wd" style="--k:${i}"></i>` : ch === '-' ? '<i class="wh"></i>' : `<b style="--k:${i}">${ch}</b>`).join('');
  return `<span class="wm" role="img" aria-label="L.O.V.E.-O"><span class="wl">${parts}</span>${sub ? `<small>${sub}</small>` : ''}</span>`;
}
window.WORDMARK = wordmark;
const wmText = (html) => C.wordmark ? html.replace(/L\.O\.V\.E\.-O/g, wordmark()) : html;
seal.innerHTML = C.logo();
if (C.wordmark) $('#brandmark').innerHTML = wordmark();
const irisEls = () => document.querySelectorAll('[data-iris]');
function trackEyes() {
  for (const el of irisEls()) {
    const r = el.ownerSVGElement && el.ownerSVGElement.getBoundingClientRect(); if (!r || !r.width) continue;
    const cx = r.left + r.width * (+el.dataset.cx || 0.5), cy = r.top + r.height * (+el.dataset.cy || 0.44);
    const dx = pointer.px - cx, dy = pointer.py - cy, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 260) * (+el.dataset.max || 14);
    el.setAttribute('transform', `translate(${(dx / d * m).toFixed(1)} ${(dy / d * m * 0.6).toFixed(1)})`);
  }
}
function caption(lines, who = C.guide) {
  cap.innerHTML = (who ? `<span class="who">${who}</span>` : '') + lines.map(l => `<span class="ln">${l}</span>`).join(' ');
  return [...cap.querySelectorAll('.ln')];
}
function clearCap() { cap.innerHTML = ''; }

/* The machined door: real artwork underneath, and a dozen parts on top that each live on their own clock. */
const DOORHUD = { t: null };
function buildDoorMachine() {
  const c = C.colors, D = C.door;
  door.classList.add('machine');
  if (D.square) door.classList.add('square');
  if (D.filter) door.style.setProperty('--dfilter', D.filter);
  // a chosen door style can carry its own colors (scoped to the door only) and geometry
  if (D.machine) door.style.setProperty('--machine', D.machine);
  if (D.human) door.style.setProperty('--human', D.human);
  const BR = D.boltR || 262, PAD = D.pad || 0;
  const runes = 'ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ ◇ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ◇ ᛖ ᛗ ᛚ ᛜ ᛞ ᛟ ◇ ';
  const bolts = Array.from({ length: 8 }, (_, i) => {
    const a = i * 45, rad = (a - 90) * Math.PI / 180, x = 300 + Math.cos(rad) * BR, y = 300 + Math.sin(rad) * BR;
    return `<g class="bl" style="--i:${i};--bp:${(1.3 + (i * 0.37) % 1.1).toFixed(2)}s"><circle class="halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13"/><circle class="core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/></g>`;
  }).join('');
  const ticks = Array.from({ length: 72 }, (_, i) => `<line x1="300" y1="6" x2="300" y2="${i % 6 ? 12 : 20}" transform="rotate(${i * 5} 300 300)"/>`).join('');
  const segs = Array.from({ length: 24 }, (_, i) => `<path d="M ${300 + 222 * Math.cos((i * 15 - 90) * Math.PI / 180)} ${300 + 222 * Math.sin((i * 15 - 90) * Math.PI / 180)} A 222 222 0 0 1 ${300 + 222 * Math.cos((i * 15 - 84) * Math.PI / 180)} ${300 + 222 * Math.sin((i * 15 - 84) * Math.PI / 180)}" style="--k:${i}"/>`).join('');
  door.innerHTML = `
<div class="dglow"></div>
<div class="dhalf l" style="background-image:url('${D.img}')"></div>
<div class="dhalf r" style="background-image:url('${D.img}')"></div>
${D.idle ? `<video class="didle" muted loop playsinline autoplay preload="auto" poster="${D.img}" src="${D.idle}"></video>` : ''}
${D.open ? `<video class="dopen" muted playsinline preload="auto" src="${D.open}"></video>` : ''}
<svg class="dov" viewBox="0 0 600 600" aria-hidden="true">
  <defs><path id="rp" d="M300 300 m-291 0 a291 291 0 1 1 582 0 a291 291 0 1 1 -582 0"/>
  <filter id="dgl"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <g class="o-ticks">${ticks}</g>
  <g class="o-runes"><text><textPath href="#rp" textLength="1820">${runes.repeat(4)}</textPath></text></g>
  <g class="o-segs" filter="url(#dgl)">${segs}</g>
  <g class="o-sweep"><path d="M300 300 L300 40 A260 260 0 0 1 430 75 Z"/></g>
  <g class="o-bolts" filter="url(#dgl)">${bolts}</g>
  <g class="o-reticle"><circle cx="300" cy="300" r="${PAD ? (PAD * 3.6).toFixed(0) : 118}"/><path d="M300 170v22M300 408v22M170 300h22M408 300h22"/></g>
  <circle class="o-prog" cx="300" cy="300" r="${PAD ? (PAD * 3.3).toFixed(0) : 108}" pathLength="100"/>
</svg>
<div id="pad"${PAD ? ` style="width:${PAD}%"` : ''}>
  <div class="scan"><div class="grid"></div><div class="radar"></div><div class="laser"></div></div>
  <button class="key" id="keybtn" type="button">
    <svg class="print" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="M20 14a18 18 0 0 1 24 0"/><path d="M14 24a22 22 0 0 1 36 0"/><path d="M22 52c-3-6-4-12-2-18a12 12 0 0 1 24 4c0 6-1 10-3 14"/><path d="M32 30c-3 0-5 3-5 6 0 7 2 12 6 16"/><path d="M38 38c0 6-1 10-3 14"/>
    </svg>
    <span class="lbl" id="keylbl">Unlock</span>
    <span class="sub" id="keysub">Face or fingerprint</span>
  </button>
  <div class="readout" id="readout">BIOMETRIC · STANDBY</div>
</div>
<div class="dpan l"><b>SEAL</b><span data-h="seal">100%</span><b>LOCKS</b><span data-h="locks">8 / 8</span><b>CORE</b><span data-h="core">2.71 K</span><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="dpan r"><b>${esc(C.doorText || 'VAULT')}</b><pre data-h="hex"></pre></div>
<div class="dtext">${esc(C.doorText || 'VAULT · SEALED')}</div>`;
  clearInterval(DOORHUD.t);
  const hex = () => Array.from({ length: 6 }, () => Array.from({ length: 4 }, () => Math.floor(Math.random() * 65536).toString(16).toUpperCase().padStart(4, '0')).join(' ')).join('\n');
  DOORHUD.t = setInterval(() => {
    if (!door.classList.contains('show')) return;
    const q = (k) => door.querySelector(`[data-h="${k}"]`);
    const h = q('hex'); if (h) h.textContent = hex();
    const co = q('core'); if (co && !door.classList.contains('alarm')) co.textContent = (2.6 + Math.random() * 0.25).toFixed(2) + ' K';
    door.querySelectorAll('.dpan .bars i').forEach(b => (b.style.height = (20 + Math.random() * 80).toFixed(0) + '%'));
  }, 420);
}
function doorRead(t, cls) { const r = $('#readout'); if (r) { r.textContent = t; r.className = 'readout ' + (cls || ''); } }
async function doorUnlockSeq() {
  if (!door.classList.contains('machine')) { await sleep(1300, true); return; }
  doorRead('MATCH · ACCESS GRANTED', 'ok'); door.classList.add('granted');
  const bl = [...door.querySelectorAll('.o-bolts .bl')];
  for (let i = 0; i < bl.length; i++) { bl[i].classList.add('free'); S.zap(900 + i * 90, 300, 0.05, 0.05); S.crackle(3, 0.12, 0.08); const lk = door.querySelector('[data-h="locks"]'); if (lk) lk.textContent = `${bl.length - i - 1} / ${bl.length}`; await sleep(110, true); }
  S.rise(1, 0.12);
  const ov = door.querySelector('.dopen');
  if (ov && ov.readyState >= 2) {
    // the filmed opening: rings turn, the iris splits, light pours out
    try { ov.currentTime = 0.6; ov.playbackRate = 1.3; await ov.play(); } catch (e) {}
    door.classList.add('filmopen'); S.whoosh(2.4, 0.14);
    await sleep(1500, true); S.boom(0.5); S.crackle(20, 1, 0.16);
    await sleep(1100, true);
  } else {
    door.classList.add('split'); S.whoosh(1.6, 0.16); S.boom(0.5);
    await sleep(1150, true);
  }
}

function buildDoor() {
  if (C.door && C.door.img) return buildDoorMachine();
  const c = C.colors;
  const bolts = Array.from({ length: 12 }, (_, i) => { const a = i * 30; return `<g transform="rotate(${a} 300 300)"><rect class="bolt tintf" x="292" y="34" width="16" height="34" rx="4" fill="${c.machine}" opacity=".85"/></g>`; }).join('');
  const ticks = Array.from({ length: 120 }, (_, i) => `<line class="tint" x1="300" y1="14" x2="300" y2="${i % 10 ? 22 : 32}" stroke="${c.machine}" stroke-width="${i % 10 ? 1 : 2}" transform="rotate(${i * 3} 300 300)" opacity=".7"/>`).join('');
  const traces = Array.from({ length: 16 }, (_, i) => { const a = i * 22.5; return `<path class="trace tint" d="M300 120 L300 150 L${i % 2 ? 318 : 282} 168 L${i % 2 ? 318 : 282} 190" stroke="${c.human}" stroke-width="1.6" fill="none" transform="rotate(${a} 300 300)"/>`; }).join('');
  door.innerHTML = `
<svg viewBox="0 0 600 600" aria-hidden="true">
  <defs>
    <radialGradient id="dg" cx="50%" cy="45%"><stop offset="0" stop-color="#1a2150"/><stop offset=".7" stop-color="#070a1c"/><stop offset="1" stop-color="#03040c"/></radialGradient>
    <linearGradient id="dm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4380"/><stop offset=".5" stop-color="#11163a"/><stop offset="1" stop-color="#2c3270"/></linearGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <circle cx="300" cy="300" r="296" fill="url(#dg)" stroke="url(#dm)" stroke-width="6"/>
  <g class="r1" filter="url(#glow)">${ticks}</g>
  <circle class="tint" cx="300" cy="300" r="262" fill="none" stroke="${c.machine}" stroke-width="2" opacity=".6"/>
  <g filter="url(#glow)">${bolts}</g>
  <g class="r2"><circle class="tint" cx="300" cy="300" r="228" fill="none" stroke="${c.human}" stroke-width="10" stroke-dasharray="40 18 6 18" opacity=".55"/></g>
  <g class="r3">${traces}<circle class="tint" cx="300" cy="300" r="196" fill="none" stroke="${c.machine}" stroke-width="1.2" stroke-dasharray="2 6"/></g>
  <circle cx="300" cy="300" r="160" fill="#05071a" stroke="url(#dm)" stroke-width="4"/>
  <circle class="tint" cx="300" cy="300" r="150" fill="none" stroke="${c.machine}" stroke-width="1.5" opacity=".8"/>
  <text x="300" y="560" text-anchor="middle" fill="${c.human}" font-family="Rajdhani,sans-serif" font-size="13" letter-spacing="6" opacity=".7">${C.doorText || 'VAULT · SEALED'}</text>
</svg>
<div id="pad">
  <div class="scan"></div>
  <button class="key" id="keybtn" type="button">
    <svg class="print" viewBox="0 0 64 64" fill="none" stroke="${c.human}" stroke-width="2.4" stroke-linecap="round">
      <path d="M20 14a18 18 0 0 1 24 0"/><path d="M14 24a22 22 0 0 1 36 0"/><path d="M22 52c-3-6-4-12-2-18a12 12 0 0 1 24 4c0 6-1 10-3 14"/><path d="M32 30c-3 0-5 3-5 6 0 7 2 12 6 16"/><path d="M38 38c0 6-1 10-3 14"/>
    </svg>
    <span class="lbl" id="keylbl">Unlock</span>
    <span class="sub" id="keysub">Face or fingerprint</span>
  </button>
</div>`;
}

/* ====================================================================
   PASSKEYS (real vault) / demo key
   ==================================================================== */
const b64u = {
  enc(buf) { const b = new Uint8Array(buf); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; },
};
async function api(action, body = {}) {
  const r = await fetch(C.api, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Lovo': '1' }, body: JSON.stringify({ action, ...body }) });
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok) { const err = new Error(j.error || ('HTTP ' + r.status)); err.status = r.status; throw err; }
  return j;
}
const inviteToken = (() => { const m = location.hash.match(/invite=([A-Za-z0-9_\-]+)/); return m ? m[1] : null; })();

async function passkeyLogin() {
  const o = await api('login_options');
  const pk = o.publicKey; pk.challenge = b64u.dec(pk.challenge); pk.allowCredentials = [];
  const cred = await navigator.credentials.get({ publicKey: pk });
  const r = cred.response;
  return api('login_verify', { rawId: b64u.enc(cred.rawId), clientDataJSON: b64u.enc(r.clientDataJSON), authenticatorData: b64u.enc(r.authenticatorData), signature: b64u.enc(r.signature), userHandle: r.userHandle ? b64u.enc(r.userHandle) : null });
}
async function passkeyRegister(token) {
  const o = await api('reg_options', { token });
  const pk = o.publicKey;
  pk.challenge = b64u.dec(pk.challenge); pk.user.id = b64u.dec(pk.user.id);
  pk.excludeCredentials = (pk.excludeCredentials || []).map(c => ({ ...c, id: b64u.dec(c.id) }));
  const cred = await navigator.credentials.create({ publicKey: pk });
  const r = cred.response;
  if (!r.getPublicKey || !r.getAuthenticatorData) throw new Error('This browser is too old for passkeys. Update it and try again.');
  const spki = r.getPublicKey(); if (!spki) throw new Error('This key type is not supported.');
  const label = /iPhone|iPad/.test(navigator.userAgent) ? 'iPhone / iPad' : /Android/.test(navigator.userAgent) ? 'Android' : /Mac/.test(navigator.userAgent) ? 'Mac' : /Windows/.test(navigator.userAgent) ? 'Windows' : 'Passkey';
  return api('reg_verify', { rawId: b64u.enc(cred.rawId), clientDataJSON: b64u.enc(r.clientDataJSON), authenticatorData: b64u.enc(r.getAuthenticatorData()), publicKey: b64u.enc(spki), alg: r.getPublicKeyAlgorithm(), label });
}

let session = null; // {name, role}
let busy = false;
async function onKey(kind) {
  if (busy) return; busy = true;
  const pad = $('#pad'); pad.classList.add('scanning'); doorRead('SCANNING · HOLD STILL', 'scan'); S.crackle(6, 0.4, 0.12); S.rise(1.2, 0.06);
  try {
    if (C.mode === 'demo') {
      await sleep(1500, true);
      if (kind === 'wrong') throw new Error('demo-wrong');
      session = { name: 'Demo keeper', role: 'founder' };
    } else if (inviteToken && kind !== 'login') {
      const res = await passkeyRegister(inviteToken);
      session = { name: res.name, role: res.role || 'founder' };
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
    } else {
      const res = await passkeyLogin();
      session = { name: res.name, role: res.role };
    }
    pad.classList.remove('scanning');
    await openVault();
  } catch (e) {
    pad.classList.remove('scanning');
    const why = (e && (e.name || e.message)) || 'unknown';
    if (C.mode !== 'demo' && e && e.status !== 429) { try { await api('fail', { reason: why }); } catch (x) {} }
    await raiseAlarm(e && e.status === 429 ? 'Too many tries. The door is resting.' : (e && e.message && /too old|not supported/.test(e.message) ? e.message : null));
  } finally { busy = false; }
}
async function raiseAlarm(msg) {
  door.classList.add('alarm'); doorRead('UNKNOWN KEY · SEALED', 'bad'); alarmglow.classList.remove('on'); void alarmglow.offsetWidth; alarmglow.classList.add('on');
  Dust.alarm = 0.85; EyesV.alarm(true); S.alarm(2.8); S.crackle(16, 1, 0.22);
  const ln = caption([msg ? esc(msg) : C.lines.denied]); ln.forEach(l => l.classList.add('on'));
  await Voice.play('denied', 2500);
  await sleep(600, true);
  door.classList.remove('alarm'); Dust.alarm = 0; EyesV.alarm(false);
  setDoorLabel();
}
function setDoorLabel() {
  const lbl = $('#keylbl'), sub = $('#keysub');
  doorRead('BIOMETRIC · STANDBY');
  if (C.mode === 'demo') { lbl.textContent = 'Demo key'; sub.textContent = 'Tap to unlock'; return; }
  if (!window.PublicKeyCredential) { lbl.textContent = 'Unsupported'; sub.textContent = 'This browser can’t use passkeys'; return; }
  if (inviteToken) { lbl.textContent = 'Register key'; sub.textContent = inviteName ? `Invite for ${inviteName}` : 'Use your face or fingerprint'; }
  else { lbl.textContent = 'Unlock'; sub.textContent = 'Face or fingerprint'; }
}
let inviteName = null;

/* ====================================================================
   VAULT INTERIOR: a showroom of page patterns. Nothing scrolls the page;
   every room fits the screen and moves its own way.
   ==================================================================== */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let content = null, current = null, rooms = [], ctl = null, tour = null;
const KIND = { hook: 'The pitch', problem: 'The problem', solution: 'The solution', how: 'How it runs', money: 'How it makes money', proof: 'Proof so far', market: 'The market', edge: 'Why us', ask: 'What it needs next', future: 'The future' };
const kname = (s) => KIND[s.kind] || s.kind || '';
const pad2 = (n) => String(n).padStart(2, '0');

/* text that always fits: shrink the font until the box stops overflowing */
function fit(el, min = 0.56, max) {
  if (!el || !el.isConnected) return;
  if (max == null) max = +(el.dataset.max || (el.classList.contains('sb') ? 1.55 : 1.2));
  let f = max, n = 0; el.style.setProperty('--fs', f.toFixed(2)); el.classList.remove('tight');
  if (!el.clientHeight) return;
  if (el.classList.contains('has-v')) { // wide card: film on the right. tall card: film on top.
    const w = el.clientWidth, h = el.clientHeight, side = w / h > 1.25 && w > 560;
    el.classList.toggle('vside', side); el.classList.toggle('vtop', !side);
    el.style.setProperty('--vh', side ? '0px' : Math.round(Math.min(h * 0.42, w * 0.5625)) + 'px');
  }
  while ((el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) && f > min && n++ < 40) { f -= 0.04; el.style.setProperty('--fs', f.toFixed(2)); }
  if (el.scrollHeight > el.clientHeight + 2) el.classList.add('tight'); // last resort on tiny phones: this one box may scroll
}
const fitAll = (root) => root && root.querySelectorAll('.fit').forEach(e => fit(e));
const later = (fn, ms = 0) => setTimeout(() => requestAnimationFrame(fn), ms);

const kindH = (s, i, n) => `<div class="kind">${esc(kname(s))}<span>${pad2(i + 1)} / ${pad2(n)}</span></div>`;
const ptsH = (s) => s.points && s.points.length ? `<ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '';
const numsH = (s) => s.numbers && s.numbers.length ? `<div class="nums">${s.numbers.map(x => `<div class="num"><b>${esc(x.value)}</b><span>${esc(x.label)}</span>${x.note ? `<i>${esc(x.note)}</i>` : ''}</div>`).join('')}</div>` : '';
const sayH = (s) => s.say ? `<p class="say"><span>${esc(C.guide)}</span>${esc(s.say)}</p>` : '';
/* every card can carry its own short film: a moving picture of what the guide is saying */
const vidH = (s) => s.clip ? `<figure class="sv" aria-hidden="true"><video class="cv" muted loop playsinline preload="none" data-src="${esc(s.clip)}"></video><i class="svs"></i></figure>` : '';
const hv = (s) => (s.clip ? ' has-v' : '');
const slideBody = (s, i, n) => `<div class="sb fit${hv(s)}">${vidH(s)}${kindH(s, i, n)}<h3>${esc(s.title)}</h3>${ptsH(s)}${numsH(s)}${sayH(s)}</div>`;
/* play only the clips on cards you can see; everything else sleeps */
function syncVids(root) {
  if (!root) return;
  root.querySelectorAll('video.cv').forEach(v => {
    const card = v.closest('.pg,.cfc,.sc,.ap,.tile');
    const on = !card || card.classList.contains('on') || (card.classList.contains('tile') && !card.closest('.bzoom'));
    if (on) {
      if (!v.src) { v.src = v.dataset.src; }
      const p = v.play(); if (p && p.catch) p.catch(() => {});
      v.closest('.sv') && v.addEventListener('playing', () => v.closest('.sv').classList.add('live'), { once: true });
    } else if (!v.paused) v.pause();
  });
}
function fx() { S.crackle(6, 0.3, 0.07); S.zap(1300, 650, 0.04, 0.02); }
function arrows(el, st) {
  el.querySelectorAll('.prev').forEach(b => b.onclick = () => st.go(st.i - 1));
  el.querySelectorAll('.next').forEach(b => b.onclick = () => st.go(st.i + 1));
}
function swipe(el, onSwipe) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.max(Math.abs(dx), Math.abs(dy)) > 45) onSwipe(dx, dy); }, { passive: true });
}
function controller(n, render) {
  const st = { i: 0, n, go(i, quiet) { if (!n) return; i = clamp(i, 0, n - 1); const was = st.i; st.i = i; render(i, was, quiet); if (!quiet) fx(); } };
  return st;
}

/* ---------- the eleven layouts ---------- */
const LAYOUTS = {
  pager: { label: 'Full-page pager', desc: 'One slide fills the room. Wheel, swipe or use the rail to move up and down.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="pg-win"><div class="pg-track" style="height:${n * 100}%">${sl.map((s, i) => `<section class="pg" style="height:${100 / n}%">${slideBody(s, i, n)}</section>`).join('')}</div></div>
<div class="pg-rail">${sl.map((s, i) => `<button type="button" data-i="${i}"><i></i><span>${esc(kname(s))}</span></button>`).join('')}</div>`;
    const tr = el.querySelector('.pg-track'), rail = [...el.querySelectorAll('.pg-rail button')];
    const secs = [...el.querySelectorAll('.pg')];
    const st = controller(n, (i) => { tr.style.transform = `translateY(${-i * 100 / n}%)`; rail.forEach((b, j) => b.classList.toggle('on', j === i)); secs.forEach((x, j) => x.classList.toggle('on', j === i)); });
    rail.forEach(b => b.onclick = () => st.go(+b.dataset.i));
    let lock = 0; el.addEventListener('wheel', (e) => { e.preventDefault(); const t = performance.now(); if (t - lock < 650 || Math.abs(e.deltaY) < 8) return; lock = t; st.go(st.i + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
    swipe(el, (dx, dy) => { if (Math.abs(dy) > Math.abs(dx)) st.go(st.i + (dy < 0 ? 1 : -1)); });
    st.vertical = true; st.go(0, true); later(() => fitAll(el)); st.refit = () => fitAll(el); return st;
  } },

  coverflow: { label: '3D coverflow', desc: 'Cards fan out in 3D; the middle one is in focus. Tap a side card to pull it forward.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="cf">${sl.map((s, i) => `<article class="cfc" data-i="${i}">${slideBody(s, i, n)}</article>`).join('')}</div>
<button type="button" class="na side prev" aria-label="Previous">‹</button><button type="button" class="na side next" aria-label="Next">›</button>`;
    const cards = [...el.querySelectorAll('.cfc')];
    const st = controller(n, (i) => cards.forEach((cd, j) => {
      const d = j - i, a = Math.abs(d);
      cd.style.transform = `translate(-50%,-50%) perspective(1400px) translateX(${d * 36}%) translateZ(${-a * 140}px) rotateY(${d ? (d > 0 ? -42 : 42) : 0}deg) scale(${a ? 0.8 : 1})`;
      cd.style.zIndex = 50 - a; cd.style.opacity = a > 3 ? 0 : a ? 0.5 : 1; cd.classList.toggle('on', !a);
    }));
    cards.forEach(cd => cd.onclick = () => st.go(+cd.dataset.i));
    arrows(el, st); swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); later(() => fitAll(el)); st.refit = () => fitAll(el); return st;
  } },

  book: { label: 'Turning book', desc: 'A two-page spread. The page turns like paper, left to right.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="book"><div class="pgL"></div><div class="pgR"></div><div class="spine"></div></div>
<div class="bnav"><button type="button" class="na prev">‹ Turn back</button><span class="folio"></span><button type="button" class="na next">Turn the page ›</button></div>`;
    const bk = el.querySelector('.book'), L = el.querySelector('.pgL'), R = el.querySelector('.pgR'), fo = el.querySelector('.folio');
    const left = (s, i) => `<div class="sb fit${hv(s)}">${vidH(s)}${kindH(s, i, n)}<h3>${esc(s.title)}</h3>${sayH(s)}</div>`;
    const right = (s, i) => { const b = ptsH(s) + numsH(s); return `<div class="sb fit">${b || `<p class="drop">${esc(s.say || s.title)}</p>`}<div class="pno">${i * 2 + 2}</div></div>`; };
    const st = controller(n, (i, was, quiet) => {
      if (!quiet && i !== was) {
        const fwd = i > was, leaf = document.createElement('div');
        leaf.className = 'leaf ' + (fwd ? 'fwd' : 'back'); leaf.innerHTML = (fwd ? R : L).innerHTML;
        bk.appendChild(leaf); setTimeout(() => leaf.remove(), 950); S.whoosh(0.5, 0.06);
      }
      L.innerHTML = left(sl[i], i); R.innerHTML = right(sl[i], i); fo.textContent = `Page ${i * 2 + 1}–${i * 2 + 2} of ${n * 2}`;
      later(() => { fit(L.firstElementChild); fit(R.firstElementChild); });
    });
    arrows(el, st); swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); st.refit = () => { fit(L.firstElementChild); fit(R.firstElementChild); }; return st;
  } },

  bento: { label: 'Bento grid', desc: 'Every slide is a tile on one screen. Tap a tile and it grows to fill the room.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="bento">${sl.map((s, i) => `<button type="button" class="tile${s.clip ? ' tv' : ''}" data-i="${i}">${s.clip ? `<video class="cv" muted loop playsinline preload="none" data-src="${esc(s.clip)}"></video>` : ''}<span class="kind">${esc(kname(s))}</span><b>${esc(s.title)}</b>${s.numbers && s.numbers[0] ? `<em>${esc(s.numbers[0].value)}</em>` : ''}</button>`).join('')}</div>
<div class="bzoom"><button type="button" class="bx">✕ All tiles</button><div class="bzc"></div><div class="bznav"><button type="button" class="na prev">‹</button><button type="button" class="na next">›</button></div></div>`;
    const tiles = [...el.querySelectorAll('.tile')], z = el.querySelector('.bzoom'), zc = el.querySelector('.bzc');
    const st = controller(n, (i, was, quiet) => {
      tiles.forEach((t, j) => t.classList.toggle('on', j === i));
      if (quiet) return;
      const r = tiles[i].getBoundingClientRect(), b = el.getBoundingClientRect();
      z.style.setProperty('--ox', ((r.left + r.width / 2 - b.left) / b.width * 100).toFixed(1) + '%');
      z.style.setProperty('--oy', ((r.top + r.height / 2 - b.top) / b.height * 100).toFixed(1) + '%');
      zc.innerHTML = slideBody(sl[i], i, n); z.classList.remove('open'); void z.offsetWidth; z.classList.add('open');
      later(() => fit(zc.firstElementChild));
    });
    tiles.forEach(t => t.onclick = () => st.go(+t.dataset.i));
    z.querySelector('.bx').onclick = () => z.classList.remove('open');
    arrows(z, st);
    st.go(0, true); later(() => tiles.forEach(t => fit(t, 0.5))); st.refit = () => { tiles.forEach(t => fit(t, 0.5)); fit(zc.firstElementChild); };
    st.close = () => z.classList.remove('open'); return st;
  } },

  bays: { label: 'Roll-up bay doors', desc: 'Each slide waits behind its own shop door. Pick a bay and the door rolls up.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="bayrow">${sl.map((s, i) => `<button type="button" class="bay" data-i="${i}"><span class="bn">BAY ${pad2(i + 1)}</span><span class="bl">${esc(kname(s))}</span><i class="lamp"></i></button>`).join('')}</div>
<div class="bigbay"><div class="bcontent"></div><div class="shutter up"><span>BAY <b>01</b></span></div></div>`;
    const bays = [...el.querySelectorAll('.bay')], bc = el.querySelector('.bcontent'), sh = el.querySelector('.shutter'), shn = sh.querySelector('b');
    let t = null;
    const st = controller(n, (i, was, quiet) => {
      bays.forEach((b, j) => b.classList.toggle('on', j === i));
      const put = () => { bc.innerHTML = slideBody(sl[i], i, n); shn.textContent = pad2(i + 1); later(() => fit(bc.firstElementChild)); };
      clearTimeout(t);
      if (quiet) { put(); return; }
      sh.classList.remove('up'); S.rise(0.35, 0.03);
      t = setTimeout(() => { put(); sh.classList.add('up'); S.whoosh(0.7, 0.07); }, 420);
    });
    bays.forEach(b => b.onclick = () => st.go(+b.dataset.i));
    swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); st.refit = () => fit(bc.firstElementChild); return st;
  } },

  stack: { label: 'Swipe card stack', desc: 'Cards pile up like a dealt hand. Drag the top card away, or tap Next, to see the one under it.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="stk">${sl.map((s, i) => `<article class="sc" data-i="${i}">${slideBody(s, i, n)}</article>`).join('')}</div>
<div class="snav"><button type="button" class="na prev">‹ Bring it back</button><span class="cnt"></span><button type="button" class="na next">Swipe away ›</button></div>`;
    const cards = [...el.querySelectorAll('.sc')], cnt = el.querySelector('.cnt'); let dir = -1;
    const st = controller(n, (i) => {
      cards.forEach((cd, j) => {
        const d = j - i; cd.style.transition = '';
        if (d < 0) { cd.style.transform = `translateX(${dir * 135}%) rotate(${dir * 16}deg)`; cd.style.opacity = 0; cd.style.zIndex = 60; cd.style.pointerEvents = 'none'; }
        else { const k = Math.min(d, 3); cd.style.transform = `translateY(${k * 16}px) scale(${1 - k * 0.05})`; cd.style.opacity = d > 3 ? 0 : 1 - k * 0.18; cd.style.zIndex = 40 - d; cd.style.pointerEvents = d ? 'none' : 'auto'; }
        cd.classList.toggle('on', d === 0);
      });
      cnt.textContent = `${i + 1} of ${n}`;
    });
    const nextG = st.go; st.go = (i, q) => { if (i > st.i) dir = dir; nextG(i, q); };
    cards.forEach(cd => {
      let x0 = null, dx = 0;
      cd.addEventListener('pointerdown', e => { if (+cd.dataset.i !== st.i) return; x0 = e.clientX; dx = 0; cd.setPointerCapture(e.pointerId); cd.style.transition = 'none'; });
      cd.addEventListener('pointermove', e => { if (x0 == null) return; dx = e.clientX - x0; cd.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; });
      const up = () => { if (x0 == null) return; x0 = null; cd.style.transition = ''; if (Math.abs(dx) > 90 && st.i < n - 1) { dir = dx > 0 ? 1 : -1; st.go(st.i + 1); } else st.go(st.i, true); };
      cd.addEventListener('pointerup', up); cd.addEventListener('pointercancel', up);
    });
    arrows(el, st);
    st.go(0, true); later(() => fitAll(el)); st.refit = () => fitAll(el); return st;
  } },

  accordion: { label: 'Expanding panels', desc: 'Slim side-by-side panels. The one you open stretches wide; the rest fold into labels.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="acc">${sl.map((s, i) => `<section class="ap" data-i="${i}"><button type="button" class="aplab"><b>${pad2(i + 1)}</b><span>${esc(kname(s))}</span></button><div class="apbody">${slideBody(s, i, n)}</div></section>`).join('')}</div>`;
    const ps = [...el.querySelectorAll('.ap')]; let t = null;
    const st = controller(n, (i) => { ps.forEach((p, j) => p.classList.toggle('on', j === i)); clearTimeout(t); t = setTimeout(() => fit(ps[i].querySelector('.sb')), 560); });
    ps.forEach(p => p.querySelector('.aplab').onclick = () => st.go(+p.dataset.i));
    swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); st.refit = () => fit(ps[st.i].querySelector('.sb')); return st;
  } },

  flash: { label: 'Flip flashcards', desc: 'One big card at a time: the headline on the front. Flip it for the details, then deal the next card.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="fl"><div class="flc"><div class="ff front"></div><div class="ff back"></div></div></div>
<div class="snav"><button type="button" class="na prev">‹</button><button type="button" class="na flipb">↻ Flip the card</button><span class="cnt"></span><button type="button" class="na next">Deal next ›</button></div>`;
    const card = el.querySelector('.flc'), F = el.querySelector('.front'), B = el.querySelector('.back'), cnt = el.querySelector('.cnt');
    const st = controller(n, (i, was, quiet) => {
      const s = sl[i]; card.classList.remove('flipped');
      F.innerHTML = `<div class="sb fit${hv(s)}">${vidH(s)}${kindH(s, i, n)}<h3 class="big">${esc(s.title)}</h3>${s.say ? `<p class="hint">${esc(s.say)}</p>` : ''}<span class="tap">Tap to flip</span></div>`;
      B.innerHTML = `<div class="sb fit">${kindH(s, i, n)}${ptsH(s)}${numsH(s) || (ptsH(s) ? '' : sayH(s))}</div>`;
      cnt.textContent = `Card ${i + 1} of ${n}`;
      if (!quiet) { card.classList.remove('deal'); void card.offsetWidth; card.classList.add('deal'); }
      later(() => { fit(F.firstElementChild); fit(B.firstElementChild); });
    });
    st.reveal = () => { card.classList.add('flipped'); S.whoosh(0.4, 0.05); };
    card.onclick = () => { card.classList.toggle('flipped'); S.whoosh(0.4, 0.05); };
    el.querySelector('.flipb').onclick = () => card.onclick();
    arrows(el, st); swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); st.refit = () => { fit(F.firstElementChild); fit(B.firstElementChild); }; return st;
  } },

  terminal: { label: 'Command line', desc: 'Each slide is a file. Pick one and the vault types it out, like a hacker terminal.', build(el, sl, c) {
    const n = sl.length, files = sl.map((s, i) => `${pad2(i + 1)}_${kname(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.txt`);
    el.innerHTML = `<div class="term"><div class="tbar"><i></i><i></i><i></i><span>${esc(c.key)}@vault:~/pitch</span></div>
<div class="tbody"><div class="tls"><div class="tdim">$ ls</div>${files.map((f, i) => `<button type="button" data-i="${i}">${esc(f)}</button>`).join('')}</div><div class="tout fit"></div></div></div>`;
    const out = el.querySelector('.tout'), ls = [...el.querySelectorAll('.tls button')]; let typer = null;
    const lines = (s) => [`# ${s.title}`, '', ...(s.points || []).map(p => `- ${p}`), ...((s.numbers || []).length ? [''] : []), ...(s.numbers || []).map(x => `  [${x.value}]  ${x.label}${x.note ? '  (' + x.note + ')' : ''}`), ...(s.say ? ['', `> ${C.guide}: ${s.say}`] : [])].join('\n');
    const st = controller(n, (i, was, quiet) => {
      ls.forEach((b, j) => b.classList.toggle('on', j === i));
      const txt = lines(sl[i]); clearInterval(typer);
      out.innerHTML = `${vidH(sl[i])}<div class="cmd">$ cat ${esc(files[i])}</div><pre></pre><span class="cur"></span>`; out.classList.toggle('has-v', !!sl[i].clip);
      const pre = out.querySelector('pre'); pre.textContent = txt; fit(out); // size for the full text first
      if (quiet || reduce) return;
      let k = 0; pre.textContent = '';
      typer = setInterval(() => { k += 4; pre.textContent = txt.slice(0, k); if (k >= txt.length) clearInterval(typer); if (k % 24 === 0) S.zap(2400, 1800, 0.01, 0.006); }, 12);
    });
    ls.forEach(b => b.onclick = () => st.go(+b.dataset.i));
    st.go(0, true); later(() => fit(out)); st.refit = () => fit(out); return st;
  } },

  filmstrip: { label: 'Cinema + film strip', desc: 'A big letterboxed screen with a strip of frames under it. Pick a frame and the projector shows it.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="screen"><div class="frame"></div><div class="beam"></div></div>
<div class="strip"><div class="sprk">${sl.map((s, i) => `<button type="button" class="fr" data-i="${i}"><span>${pad2(i + 1)}</span><b>${esc(kname(s))}</b></button>`).join('')}</div></div>`;
    const fr = el.querySelector('.frame'), sp = el.querySelector('.sprk'), frs = [...el.querySelectorAll('.fr')], scr = el.querySelector('.screen');
    const st = controller(n, (i, was, quiet) => {
      frs.forEach((b, j) => b.classList.toggle('on', j === i));
      const w = frs[0].offsetWidth + 10; sp.style.transform = `translateX(calc(50% - ${i * w + w / 2}px))`;
      fr.innerHTML = slideBody(sl[i], i, n);
      if (!quiet) { scr.classList.remove('flick'); void scr.offsetWidth; scr.classList.add('flick'); }
      later(() => fit(fr.firstElementChild));
    });
    frs.forEach(b => b.onclick = () => st.go(+b.dataset.i));
    swipe(el, (dx) => st.go(st.i + (dx < 0 ? 1 : -1)));
    st.go(0, true); st.refit = () => { st.go(st.i, true); }; return st;
  } },

  orbit: { label: 'Orbit dial', desc: 'Ideas circle a core like moons. Spin the dial; the moon at the top opens in the middle.', build(el, sl) {
    const n = sl.length;
    el.innerHTML = `<div class="orw"><div class="ring">${sl.map((s, i) => `<button type="button" class="moon" data-i="${i}" style="--a:${(i * 360 / n).toFixed(2)}deg"><span>${esc(kname(s))}</span></button>`).join('')}</div><div class="core"></div></div>`;
    const ring = el.querySelector('.ring'), core = el.querySelector('.core'), ms = [...el.querySelectorAll('.moon')];
    const setR = () => { const mw = (ms[0] && ms[0].offsetWidth) || 70, R = ring.clientWidth / 2 - mw / 2 - 4; ring.style.setProperty('--R', R + 'px'); ring.style.setProperty('--mi', (mw / 2 + 4) + 'px'); };
    const st = controller(n, (i) => {
      setR(); ring.style.setProperty('--spin', `${(-i * 360 / n).toFixed(2)}deg`);
      ms.forEach((m, j) => m.classList.toggle('on', j === i));
      core.innerHTML = slideBody(sl[i], i, n); later(() => fit(core.firstElementChild));
    });
    ms.forEach(m => m.onclick = () => st.go(+m.dataset.i));
    swipe(el, (dx) => st.go((st.i + (dx < 0 ? 1 : -1) + n) % n));
    st.go(0, true); later(setR); st.refit = () => { setR(); fit(core.firstElementChild); }; return st;
  } },
};
const LAYOUT_BY_KEY = { lovo: 'pager', umattery: 'coverflow', bc: 'book', fullway: 'bento', gag: 'bays', webuilders: 'stack', mastersbest: 'accordion', tf: 'flash', cd: 'terminal', mmh: 'filmstrip',
  tidehold: 'orbit', meridian: 'bento', driftlight: 'stack', coralforge: 'book', saltwind: 'flash', deepline: 'terminal', waterline: 'filmstrip' };
const LAYOUT_ORDER = Object.keys(LAYOUTS);
const layoutFor = (c, idx) => (LAYOUTS[c.layout] ? c.layout : LAYOUT_BY_KEY[c.key] || LAYOUT_ORDER[idx % LAYOUT_ORDER.length]);

/* ---------- the frame ---------- */
function guideSay(t, talk) {
  const g = $('#gline'); if (g) { g.textContent = t; g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); }
  const gd = $('#guide'); if (gd) gd.classList.toggle('talk', !!talk);
}
function renderHolo() {
  const isMaster = session && session.role === 'master' && C.mode !== 'demo';
  rooms = [];
  if (content.plan) rooms.push({ k: '__plan', name: 'Business plan', role: 'Quick view or full detail', color: C.colors.accent, moves: 'Dashboard' });
  content.companies.forEach((c, i) => rooms.push({ k: c.key, name: c.name, role: c.role, color: c.color, status: c.status, moves: LAYOUTS[layoutFor(c, i)].label }));
  const room = C.room || {};
  holo.innerHTML = `<div class="hbg">${room.video ? `<video muted loop playsinline autoplay preload="auto" poster="${esc(room.img || '')}" src="${esc(room.video)}"></video>` : room.img ? `<img src="${esc(room.img)}" alt="">` : ''}</div>
<div class="hgrid"></div><div class="hscan"></div><i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>
<header class="htop">
  <button type="button" class="hhome${C.mark ? ' hasmark' : ''}" id="homebtn" aria-label="Vault home">${C.mark ? `<img src="${esc(C.mark)}" alt="">` : '<svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>'}</button>
  <div class="htitle"><b>${wmText(esc(content.title)).replace(/(<\/span><\/span>)([^<]+)$/, '$1<em class="trest">$2</em>')}</b><span id="crumb">Vault home</span></div>
  <span class="sp"></span>
  <span class="who"><i></i>${esc(session ? session.name : '')}</span>
  ${isMaster ? '<button type="button" class="hb" id="keysbtn">Keys</button>' : ''}
  <button type="button" class="hb" id="replaybtn2">Replay intro</button>
  <button type="button" class="hb lock" id="lockbtn">Lock</button>
</header>
<main id="vmain" class="room" tabindex="-1"></main>
<nav class="dock" aria-label="Vault rooms"><button type="button" data-k="__home" style="--c:${esc(C.colors.human)}"><i></i><span>Home</span></button>${rooms.map(r => `<button type="button" data-k="${esc(r.k)}" style="--c:${esc(r.color)}" title="${esc(r.name)} · ${esc(r.moves)}"><i></i><span>${esc(r.name)}</span></button>`).join('')}</nav>
<aside class="guide" id="guide" aria-live="polite">
  <div class="gpod">${V ? `<video muted loop playsinline autoplay preload="auto" src="${esc(V.amiIdle)}"></video>` : '<div class="orb"></div>'}<div class="wave"><i></i><i></i><i></i><i></i><i></i></div></div>
  <div class="gtxt"><b>${esc(C.guide)}</b><span id="gline"></span></div>
</aside>
<div class="cinema" id="cinema" aria-hidden="true"><div class="cbox"><div class="cbars"></div><video id="cvid" muted playsinline preload="none"></video><div class="cbar"><span id="ctitle"></span><button type="button" id="cskip">Skip ›</button></div></div></div>`;
  holo.querySelectorAll('.dock button').forEach(b => b.addEventListener('click', () => { openRoom(b.dataset.k); fx(); }));
  $('#homebtn').onclick = () => { showHome(); fx(); };
  $('#lockbtn').addEventListener('click', lockVault);
  $('#replaybtn2').addEventListener('click', () => { stopAll(); closeHolo(); start(true); });
  if (isMaster) $('#keysbtn').addEventListener('click', showAdmin);
  showHome();
}
function openRoom(k) { if (k === '__home') showHome(); else if (k === '__plan') showPlan(); else show(k); }
function setRoom(k, crumbText) {
  current = k; holo.querySelectorAll('.dock button').forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-current', on ? 'true' : 'false'); if (on) try { b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); } catch (e) {} });
  const cr = $('#crumb'); if (cr) cr.textContent = crumbText;
  const m = $('#vmain'); m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter');
}
function showHome() {
  stopAll(); ctl = null; setRoom('__home', 'Vault home');
  const m = $('#vmain'); m.className = 'room r-home enter'; m.style.setProperty('--c', C.colors.human);
  m.innerHTML = `<div class="homehead"><div><div class="eyebrow">${rooms.length} vaults · sealed · ${wmText(esc(C.brand))}</div><h2>Choose a vault</h2></div>${content.notice ? `<p class="note fit">${esc(content.notice)}</p>` : ''}</div>
<div class="drawers">${rooms.map((r, i) => `<button type="button" class="drawer" data-k="${esc(r.k)}" style="--c:${esc(r.color)};--d:${i * 45}ms"><span class="plate">VAULT ${pad2(i + 1)}</span><span class="numeral">${pad2(i + 1)}</span><b>${esc(r.name)}</b><small>${esc(r.role || '')}</small><em>Moves like · ${esc(r.moves)}</em><span class="led"></span><span class="handle"></span></button>`).join('')}</div>`;
  m.querySelectorAll('.drawer').forEach(d => d.onclick = () => { d.classList.add('out'); S.rise(0.4, 0.06); S.crackle(10, 0.4, 0.1); setTimeout(() => openRoom(d.dataset.k), 430); });
  later(() => { fitAll(m); m.querySelectorAll('.drawer').forEach(d => fit(d, 0.6)); });
  guideSay(`Welcome in. Every vault opens a different way. Pick one and I’ll walk you through it.`);
}
function show(k) {
  const idx = content.companies.findIndex(x => x.key === k), c = content.companies[idx]; if (!c) return;
  stopAll(); setRoom(k, c.name);
  const lay = layoutFor(c, idx), L = LAYOUTS[lay];
  const m = $('#vmain'); m.className = `room r-co look-${c.look || 'aurora'} lay-${lay} enter`; m.style.setProperty('--c', c.color);
  m.innerHTML = `<div class="cohead">
  <div class="coid"><div class="eyebrow">${esc(c.role)}</div><h2>${esc(c.name)}</h2><div class="status">${esc(c.status)}</div></div>
  <div class="coact"><span class="moves" title="${esc(L.desc)}">Moves like · <b>${esc(L.label)}</b></span>
  ${c.film ? `<button type="button" class="cb" id="filmbtn">▶ Watch the film</button>` : ''}
  <button type="button" class="cb hot" id="amibtn">◉ Play with ${esc(C.guide)}</button></div></div>
<div class="lay" id="lay"></div>`;
  ctl = L.build($('#lay'), c.slides || [], c);
  { const lay = $('#lay'), g0 = ctl.go; ctl.go = (i, q) => { g0(i, q); syncVids(lay); later(() => syncVids(lay), 40); }; later(() => syncVids(lay), 60); }
  $('#amibtn').onclick = () => (tour ? stopAll() : walkThrough(c));
  if (c.film) $('#filmbtn').onclick = () => { stopAll(); const me = tour = { stop: false }; playFilm(c, me).then(() => { if (tour === me) tour = null; }); };
  guideSay(c.tagline ? `“${c.tagline}”` : `${c.name}. Press play and I’ll walk you through it.`);
}
addEventListener('keydown', (e) => {
  if (!holo.classList.contains('show') || !ctl || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return;
  if (e.key === 'ArrowRight' || (ctl.vertical && e.key === 'ArrowDown')) { e.preventDefault(); ctl.go(ctl.i + 1); }
  if (e.key === 'ArrowLeft' || (ctl.vertical && e.key === 'ArrowUp')) { e.preventDefault(); ctl.go(ctl.i - 1); }
  if (e.key === 'Escape' && ctl.close) ctl.close();
});
let refitT = null;
addEventListener('resize', () => { clearTimeout(refitT); refitT = setTimeout(() => { if (holo.classList.contains('show')) { if (ctl && ctl.refit) ctl.refit(); fitAll($('#vmain')); } }, 200); });

/* ---------- film + Ami's walkthrough ---------- */
const narr = new Audio(); narr.preload = 'none';
function setAmiBtn(on) { const b = $('#amibtn'); if (b) { b.textContent = on ? '■ Stop' : current === '__plan' ? `◉ Play the plan with ${C.guide}` : `◉ Play with ${C.guide}`; b.classList.toggle('live', on); } }
function stopAll() {
  if (tour) { tour.stop = true; if (tour.fin) tour.fin(); tour = null; }
  try { narr.pause(); } catch (e) {}
  const cin = $('#cinema'); if (cin && cin.classList.contains('on')) { cin.classList.remove('on'); const v = $('#cvid'); try { v.pause(); } catch (e) {} }
  setAmiBtn(false); Dust.speak = 0; const gd = $('#guide'); if (gd) gd.classList.remove('talk');
  if (S.ctx) S.musicTo(0.45, 1.5);
}
function playFilm(c, me) {
  return new Promise((res) => {
    const cin = $('#cinema'), v = $('#cvid'); if (!c.film || !cin) return res();
    $('#ctitle').textContent = `${c.name} · the film`;
    let done = false; const fin = () => { if (done) return; done = true; cin.classList.remove('on'); cin.setAttribute('aria-hidden', 'true'); try { v.pause(); } catch (e) {} res(); };
    me.fin = fin;
    v.src = c.film; v.currentTime = 0; v.playbackRate = 0.85; v.onended = fin; v.onerror = () => setTimeout(fin, 600);
    cin.classList.add('on'); cin.removeAttribute('aria-hidden'); S.whoosh(1.2, 0.1); S.boom(0.3);
    $('#cskip').onclick = fin;
    guideSay(`${c.name}. Watch.`, false);
    const p = v.play(); if (p) p.catch(() => setTimeout(fin, 800));
    setTimeout(fin, 14000);
  });
}
async function walkThrough(c) {
  stopAll(); const me = tour = { stop: false }; setAmiBtn(true);
  if (c.film) { await playFilm(c, me); me.fin = null; if (me.stop) return; }
  const sl = c.slides || []; if (!sl.length || !ctl) { if (tour === me) stopAll(); return; }
  if (ctl.close) ctl.close();
  S.musicTo(0.16, 1); Dust.speak = 1;
  const nr = c.narr, say = (k) => guideSay(sl[k].say || sl[k].title, true);
  if (nr && nr.src && nr.cues && nr.cues.length) {
    narr.src = nr.src; narr.muted = Voice.muted; narr.currentTime = 0;
    await new Promise((res) => {
      me.fin = res; let cur = -1, rv = null;
      const tick = () => {
        if (me.stop) return res();
        const t = narr.currentTime; let k = 0; for (let j = 0; j < nr.cues.length; j++) if (t >= nr.cues[j] - 0.08) k = j;
        k = Math.min(k, sl.length - 1);
        if (k !== cur) {
          cur = k; ctl.go(k); say(k); clearTimeout(rv);
          if (ctl.reveal) { const end = nr.cues[k + 1] || (isFinite(narr.duration) ? narr.duration : t + 4); rv = setTimeout(() => { if (!me.stop && cur === k) ctl.reveal(); }, Math.max(900, (end - nr.cues[k]) * 450)); }
        }
        if (narr.ended) return res();
        requestAnimationFrame(tick);
      };
      narr.onerror = () => res();
      const p = narr.play(); if (p) p.then(() => requestAnimationFrame(tick)).catch(() => res()); else requestAnimationFrame(tick);
    });
  } else {
    for (let k = ctl.i; k < sl.length; k++) {
      if (me.stop) return; ctl.go(k); say(k);
      const txt = sl[k].say || sl[k].title, ms = Math.max(3500, txt.length * 62);
      if (ctl.reveal) setTimeout(() => { if (!me.stop) ctl.reveal(); }, ms * 0.45);
      await new Promise(r => { me.fin = r; setTimeout(r, ms); });
    }
  }
  if (tour === me) { stopAll(); guideSay(`That’s ${c.name}. Pick another vault from the dock below.`); }
}

/* ---------- business plan: a no-scroll dashboard ---------- */
const money = (n) => n >= 1e9 ? '$' + (n / 1e9).toFixed(n >= 1e10 ? 1 : 2).replace(/\.0+$/, '') + 'B' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : '$' + Math.round(n).toLocaleString();
const people = (n) => n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n);
function pager(host, items, per, render, label) {
  let pg = 0; const pages = Math.max(1, Math.ceil(items.length / per));
  host.innerHTML = `<div class="pgv"></div><div class="pgnav"><button type="button" class="na prev">‹</button><span></span><button type="button" class="na next">›</button></div>`;
  const v = host.querySelector('.pgv'), sp = host.querySelector('.pgnav span');
  const draw = () => { v.innerHTML = render(items.slice(pg * per, pg * per + per), pg * per); sp.textContent = `${label} ${pg + 1} / ${pages}`; v.classList.remove('pin'); void v.offsetWidth; v.classList.add('pin'); later(() => fitAll(v)); };
  host.querySelector('.prev').onclick = () => { pg = (pg - 1 + pages) % pages; draw(); fx(); };
  host.querySelector('.next').onclick = () => { pg = (pg + 1) % pages; draw(); fx(); };
  swipe(v, (dx) => { pg = (pg + (dx < 0 ? 1 : -1) + pages) % pages; draw(); });
  draw();
}
let planApi = null;
const PTABS = [['quick', '60-second view', '⚡'], ['money', 'Follow the money', '$'], ['spread', 'Pioneers spread', '✦'], ['growth', 'The climb', '▲'], ['comps', 'Who did it before', '◎'], ['valuation', 'The storyline number', '◆'], ['full', 'Full plan', '☰'], ['sources', 'Sources', '↗']];
const ptabs = (p) => PTABS.filter(([k]) => k !== 'spread' || p.spread).map(([k, l, ic]) => [k, (k === 'money' && p.money && p.money.tab) || (k === 'spread' && p.spread && p.spread.tab) || l, ic]);
function showPlan(tab = 'quick') {
  const p = content.plan; if (!p) return; stopAll(); ctl = null; setRoom('__plan', 'Business plan');
  const m = $('#vmain'); m.className = 'room r-plan enter'; m.style.setProperty('--c', C.colors.accent);
  m.innerHTML = `<div class="cohead"><div class="coid"><div class="eyebrow">Business plan</div><h2>${esc(p.title)}</h2><div class="status plabel">${esc(p.label || '')}</div></div>
<div class="coact"><span class="moves">Moves like · <b>Living dashboard</b></span>
${p.film ? `<button type="button" class="cb" id="filmbtn">▶ Watch the film</button>` : ''}
${p.tour && p.tour.length ? `<button type="button" class="cb hot" id="amibtn">◉ Play the plan with ${esc(C.guide)}</button>` : ''}
${p.deck && p.deck.length ? `<button type="button" class="cb" id="presbtn">▣ ${esc(C.guide)} presents (slideshow)</button>` : ''}
${p.podcast ? `<button type="button" class="cb hot" id="podbtn">🎙 Podcast · ask anytime</button>` : ''}
${p.ask && p.ask.length ? `<button type="button" class="cb" id="askbtn" aria-expanded="false">? Ask ${esc(C.guide)}</button>` : ''}</div></div>
<div class="dash"><div class="dtabs" role="tablist">${ptabs(p).map(([k, l, ic]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${k === tab}"><i>${ic}</i><span>${l}</span></button>`).join('')}</div><div class="dpanel" id="ptab"></div></div>${p.ask && p.ask.length ? `<div class="askpop" id="askpop" hidden><div class="askhd"><b>Ask ${esc(C.guide)}</b><button type="button" class="askx" aria-label="Close">✕</button></div><form class="askf" autocomplete="off"><label class="sr" for="askin">Type any question</label><input id="askin" type="text" maxlength="140" placeholder="Type any question about the plan…"><button type="submit" class="cb">Ask</button></form><div class="askqs">${p.ask.map((a, i) => `<button type="button" data-q="${i}">◉ ${esc(a.q)}</button>`).join('')}</div><p class="aska" aria-live="polite"></p><div class="askrel"></div></div>` : ''}`;
  wireAsk(p);
  m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (tour) stopAll(); planGo(b.dataset.t); fx(); });
  const ab = $('#amibtn'); if (ab) ab.onclick = () => (tour ? stopAll() : planTour());
  const fb = $('#filmbtn'); if (fb) fb.onclick = () => { stopAll(); const me = tour = { stop: false }; playFilm({ film: p.film, name: 'The plan' }, me).then(() => { if (tour === me) tour = null; }); };
  planGo(tab);
  const pb = $('#presbtn'); if (pb) pb.onclick = () => { fx(); presentPlan(0); };
  const pdb = $('#podbtn'); if (pdb) pdb.onclick = () => { fx(); podcastPlan(0); };
  guideSay(p.tour && p.tour.length ? `The plan. Press play and I’ll walk you through all of it, or explore on your own.` : 'The plan. Start with the sixty-second view, then go as deep as you like. Nothing here is a promise.');
}
function planGo(t) {
  const m = $('#vmain'); if (!m) return;
  m.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-selected', x.dataset.t === t));
  planTab(t);
}
function planTab(t) {
  const p = content.plan, el = $('#ptab'); if (!el) return;
  el.className = 'dpanel t-' + t; el.classList.remove('pin'); void el.offsetWidth; el.classList.add('pin');
  planApi = { t };
  const W2 = el.clientWidth, H2 = el.clientHeight;
  if (t === 'quick') {
    el.innerHTML = `<div class="qgrid">${(p.quick || []).map((q, i) => `<div class="qcard${q.clip ? ' qv' : ''}" data-i="${i}" style="--d:${i * 50}ms">${q.clip ? `<video class="cv" muted loop playsinline preload="none" data-src="${esc(q.clip)}"></video>` : ''}<div class="qtxt fit"><b>${esc(q.h)}</b><p>${esc(q.text)}</p></div></div>`).join('')}</div>`;
    const cards = [...el.querySelectorAll('.qcard')];
    const wake = (cd) => { const v = cd.querySelector('video'); if (!v) return; if (!v.src) v.src = v.dataset.src; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); };
    cards.forEach(cd => { cd.onmouseenter = () => wake(cd); cd.onclick = () => { planApi.focus(+cd.dataset.i); fx(); }; });
    later(() => { el.querySelectorAll('.qtxt').forEach(x => fit(x)); cards.forEach(wake); });
    planApi.focus = (i) => { el.querySelector('.qgrid').classList.add('focus'); cards.forEach((cd, j) => cd.classList.toggle('on', j === i)); wake(cards[i]); };
  } else if (t === 'money') {
    buildMoney(el, p);
  } else if (t === 'spread') {
    buildSpread(el, p);
  } else if (t === 'growth') {
    buildClimb(el, p);
  } else if (t === 'comps') {
    buildHall(el, p);
  } else if (t === 'valuation') {
    const v = p.valuation || {}, steps = v.steps || [];
    const bars = v.bars || [['2×', 15, 'Planet Fitness-level'], ['6.7×', 50, 'the storyline number'], ['15×', 112, 'Shopify-level']], bmax = Math.max(...bars.map(b => b[1])), bu = v.barUnit || 'B';
    el.innerHTML = `<div class="val"><div class="vl fit"><div class="vlabel">${esc(v.label || p.label || '')}</div><div class="vtarget">${esc(v.target || '')}</div><p>${esc(v.method || '')}</p>
<div class="vbars">${bars.map(([x, b, l], i) => `<div class="vb${i === 1 ? ' hot' : ''}" style="--w:${(b / bmax * 100).toFixed(1)}%;--d:${i * 180}ms"><span>${x} ${esc(v.barOf || 'dues')}</span><i></i><b>$${b}${bu}</b><em>${l}</em></div>`).join('')}</div>
${v.caveats && v.caveats.length ? '<button type="button" class="cb warnb">⚠ Read before you believe it</button>' : ''}</div>
<div class="vr"><div class="vsteps"></div><div class="pgnav"><button type="button" class="na prev">‹</button><span></span><button type="button" class="na next">›</button></div></div></div>`;
    const box = el.querySelector('.vsteps'), sp = el.querySelector('.vr .pgnav span'), wb = el.querySelector('.warnb'); let k = 0;
    const draw = () => { box.innerHTML = `<div class="vstep fit"><div class="eyebrow">Step ${k + 1} of ${steps.length}</div><h3>${esc(steps[k].h)}</h3><p>${esc(steps[k].text)}</p></div>`; sp.textContent = `Step ${k + 1} / ${steps.length}`; box.classList.remove('pin'); void box.offsetWidth; box.classList.add('pin'); if (wb) wb.classList.remove('on'); later(() => fitAll(box)); };
    const warn = () => { if (!wb) return; wb.classList.add('on'); box.innerHTML = `<div class="vstep warn fit"><h3>Read before you believe it</h3><ul>${v.caveats.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>`; later(() => fitAll(box)); };
    el.querySelector('.vr .prev').onclick = () => { k = (k - 1 + steps.length) % steps.length; draw(); fx(); };
    el.querySelector('.vr .next').onclick = () => { k = (k + 1) % steps.length; draw(); fx(); };
    if (wb) wb.onclick = () => { if (wb.classList.contains('on')) draw(); else warn(); };
    planApi.step = (i) => { k = clamp(i, 0, steps.length - 1); draw(); }; planApi.warn = warn;
    draw(); later(() => fitAll(el));
  } else if (t === 'full') {
    const ch = p.chapters || [];
    el.innerHTML = `<div class="chap"><div class="chl">${ch.map((c, i) => `<button type="button" data-i="${i}"><b>${pad2(i + 1)}</b><span>${esc(c.title)}</span></button>`).join('')}</div><div class="chv"></div></div>`;
    const chv = el.querySelector('.chv'), bs = [...el.querySelectorAll('.chl button')];
    const open = (i) => { bs.forEach((b, j) => b.classList.toggle('on', j === i)); const c = ch[i]; const secs = c.sections || [];
      pager(chv, secs, 1, (it) => `<div class="chsec fit"><div class="eyebrow">Chapter ${i + 1} · ${esc(c.title)}</div>${c.summary ? `<p class="muted">${esc(c.summary)}</p>` : ''}<h3>${esc(it[0] ? it[0].h : '')}</h3><ul>${((it[0] && it[0].items) || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`, 'Section'); };
    bs.forEach(b => b.onclick = () => { open(+b.dataset.i); fx(); });
    open(0); planApi.open = open; planApi.count = ch.length;
  } else if (t === 'sources') {
    const per = Math.max(4, Math.floor((H2 - 70) / 44));
    pager(el, p.sources || [], per, (items, o) => `<ol class="srcs" start="${o + 1}">${items.map(s => `<li><a href="${/^https:\/\//.test(s.url || '') ? esc(s.url) : '#'}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ol>`, 'Page');
  }
}

/* ---------- Ami presents the plan: a narrated, full-room slideshow ---------- */
function presentPlan(start = 0) {
  const d = (content.plan && content.plan.deck) || []; if (!d.length) return;
  stopAll(); const me = tour = { stop: false };
  const old = $('#pres'); if (old) old.remove();
  const P = document.createElement('div'); P.id = 'pres'; P.className = 'pres'; P.setAttribute('role', 'dialog'); P.setAttribute('aria-modal', 'true'); P.setAttribute('aria-label', `${C.guide} presents the plan`); const prevF = document.activeElement;
  P.innerHTML = `<div class="pimg"><img alt=""><img alt=""></div><div class="pshade"></div>
<div class="ptxt" aria-live="polite"><div class="eyebrow pe"></div><div class="pbig"></div><h3 class="ph"></h3><p class="ps"></p></div>
<div class="pbar"><button type="button" class="pbtn" data-a="prev" aria-label="Previous">‹</button><button type="button" class="pbtn" data-a="play" aria-label="Pause">❚❚</button><button type="button" class="pbtn" data-a="next" aria-label="Next">›</button>
<div class="pdots">${d.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div><span class="pwave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="pcount"></span><button type="button" class="pbtn px" data-a="exit">Exit ✕</button></div>`;
  holo.appendChild(P); requestAnimationFrame(() => P.classList.add('on'));
  const imgs = P.querySelectorAll('.pimg img'), dots = [...P.querySelectorAll('.pdots i')], q = (sel) => P.querySelector(sel);
  let i = -1, flip = 0, playing = true, adv = null;
  const A = presA; A.preload = 'auto'; A.onended = A.onerror = null; Meter.attach(A);
  const next = () => { if (i < d.length - 1) go(i + 1); else end(true); };
  const go = (k) => {
    if (me.stop) return; clearTimeout(adv); i = Math.max(0, Math.min(d.length - 1, k)); const s = d[i];
    flip ^= 1; const im = imgs[flip], om = imgs[flip ^ 1];
    im.src = s.img || ''; im.classList.remove('kb'); void im.offsetWidth; im.classList.add('kb', 'on'); om.classList.remove('on');
    q('.pe').textContent = s.eyebrow || ''; countText(q('.pbig'), s.big || ''); q('.ph').textContent = s.head || ''; q('.ps').textContent = s.sub || '';
    const t = q('.ptxt'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in');
    dots.forEach((x, j) => { x.classList.toggle('on', j === i); x.classList.toggle('done', j < i); });
    q('.pcount').textContent = `${i + 1} / ${d.length}`;
    guideSay(s.line || s.head || '', true); Dust.speak = 1;
    if (d[i + 1] && d[i + 1].img) { const pre = new Image(); pre.src = d[i + 1].img; }
    try { A.pause(); } catch (e) {}
    if (s.audio) { A.src = s.audio; A.muted = Voice.muted; A.currentTime = 0; if (playing) { const p = A.play(); if (p) p.catch(() => { adv = setTimeout(() => { if (playing) next(); }, 7000); }); } }
    else if (playing) adv = setTimeout(next, Math.max(5000, (s.sub || '').length * 55));
  };
  A.onended = () => { if (playing && !me.stop) adv = setTimeout(next, 900); };
  A.onerror = () => { if (playing && !me.stop && A.src) adv = setTimeout(next, 6000); };
  const setPlay = (on) => {
    playing = on; const b = q('[data-a="play"]'); b.textContent = on ? '❚❚' : '▶'; b.setAttribute('aria-label', on ? 'Pause' : 'Play');
    if (on) { if (A.src && A.currentTime > 0 && !A.ended) A.play().catch(() => {}); else go(i); } else { clearTimeout(adv); try { A.pause(); } catch (e) {} }
  };
  const key = (e) => {
    if (!P.isConnected) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(i - 1); }
    else if (e.key === 'Escape') { e.stopPropagation(); end(false); }
    else if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); setPlay(!playing); }
  };
  const end = (finished) => {
    if (P.dataset.done) return; P.dataset.done = '1'; me.stop = true; clearTimeout(adv);
    try { A.pause(); } catch (e) {} A.removeAttribute('src');
    removeEventListener('keydown', key, true); P.classList.remove('on'); setTimeout(() => P.remove(), 500); try { if (prevF && prevF.isConnected && prevF.focus) prevF.focus({ preventScroll: true }); } catch (e) {}
    Dust.speak = 0; const gd = $('#guide'); if (gd) gd.classList.remove('talk'); if (S.ctx) S.musicTo(0.45, 1.5);
    if (tour === me) tour = null;
    guideSay(finished ? 'That’s the whole plan. Open any tab to go deeper.' : 'Presentation closed. Press the purple button any time to start again.');
  };
  me.fin = () => end(false);
  addEventListener('keydown', key, true);
  q('.pbar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]'), dt = e.target.closest('.pdots i'); fx();
    if (dt) return go(+dt.dataset.i); if (!b) return;
    const a = b.dataset.a; if (a === 'prev') go(i - 1); else if (a === 'next') next(); else if (a === 'play') setPlay(!playing); else if (a === 'exit') end(false);
  });
  swipe(q('.ptxt'), (dx) => (dx < 0 ? next() : go(i - 1)));
  if (S.ctx) S.musicTo(0.12, 1);
  go(start); setTimeout(() => { const b = q('[data-a="play"]'); if (b && P.isConnected) b.focus({ preventScroll: true }); }, 60);
}

/* ---------- Inside the Vault: an interactive podcast. Two hosts talk the plan through;
   listeners jump in with a tapped or typed question, the co-host answers from the plan, then the show resumes. ---------- */
function podcastPlan(startCh = 0) {
  const pod = content.plan && content.plan.podcast; if (!pod || !pod.chapters || !pod.chapters.length) return;
  stopAll(); const me = tour = { stop: false };
  const old = $('#podx'); if (old) old.remove();
  const ch = pod.chapters, H = pod.hosts || { H: 'Host', A: C.guide }, R = pod.roles || {}, bank = pod.qa || [];
  const X = document.createElement('div'); X.id = 'podx'; X.className = 'podx'; X.setAttribute('role', 'dialog'); X.setAttribute('aria-modal', 'true'); X.setAttribute('aria-label', `${pod.title} · podcast`); const prevF = document.activeElement;
  const host = (w) => `<div class="phost h-${w}" data-w="${w}"><div class="porb"><span>${esc((H[w] || '?')[0])}</span><i></i></div><b>${esc(H[w] || '')}</b><em>${esc(R[w] || '')}</em></div>`;
  X.innerHTML = `<div class="pdhd"><div><div class="eyebrow">🎙 Podcast · ${esc(pod.title)}</div><h3>${esc(pod.ep || '')}</h3></div><button type="button" class="pbtn px" data-a="exit">Exit ✕</button></div>
<div class="pdbody"><ol class="pdch" aria-label="Chapters">${ch.map((c, i) => `<li><button type="button" data-c="${i}"><b>${pad2(i + 1)}</b><span>${esc(c.t)}<em>${esc(c.s || '')}</em></span></button></li>`).join('')}</ol>
<div class="pdstage"><div class="pdhosts">${host('H')}<div class="pdmid"><span class="pwave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>${host('A')}</div>
<div class="pdtx" aria-live="polite"></div></div>
<div class="pdask"><div class="eyebrow">Jump in · ask ${esc(H.A || C.guide)}</div><div class="pdqs"></div>
<form class="pdf" autocomplete="off"><label class="sr" for="pdin">Type your own question</label><input id="pdin" type="text" maxlength="140" placeholder="Or type your own question…"><button type="submit" class="cb">Ask</button></form>
<div class="pdans" aria-live="polite"></div><p class="pdnote">${esc(pod.note || '')}</p></div></div>
<div class="pbar pdbar"><button type="button" class="pbtn" data-a="prev" aria-label="Previous line">‹</button><button type="button" class="pbtn" data-a="play" aria-label="Pause">❚❚</button><button type="button" class="pbtn" data-a="next" aria-label="Next line">›</button>
<div class="pdprog">${ch.map((c, i) => `<i data-c="${i}" style="--n:${c.lines.length}"><u></u></i>`).join('')}</div><span class="pcount"></span></div>`;
  holo.appendChild(X); requestAnimationFrame(() => X.classList.add('on'));
  const q = (s) => X.querySelector(s), tx = q('.pdtx'), ansEl = q('.pdans'), A = presA;
  A.preload = 'auto'; A.onended = A.onerror = null; Meter.attach(A);
  let ci = clamp(startCh, 0, ch.length - 1), li = 0, playing = true, mode = 'show', tmr = null, hist = [], curW = null, seq = 0, chipsFor = -1;
  const speak = (w) => { X.querySelectorAll('.phost').forEach(h => h.classList.toggle('on', h.dataset.w === w)); Dust.speak = w ? 1 : 0; };
  const drawTx = (line, kind) => {
    const rows = hist.slice(-2).map(h => `<p class="old w-${h.w}"><b>${esc(H[h.w] || '')}</b>${esc(h.t)}</p>`).join('');
    tx.innerHTML = `${rows}<p class="now w-${line.w}${kind ? ' ' + kind : ''}"><b>${esc(H[line.w] || '')}</b>${esc(line.t)}</p>`;
    const n = tx.querySelector('.now'); n.classList.remove('in'); void n.offsetWidth; n.classList.add('in');
  };
  const drawCh = () => {
    X.querySelectorAll('.pdch button').forEach((b, j) => { b.classList.toggle('on', j === ci); b.setAttribute('aria-current', j === ci ? 'true' : 'false'); });
    X.querySelectorAll('.pdprog i').forEach((b, j) => { b.classList.toggle('done', j < ci); b.classList.toggle('on', j === ci); b.style.setProperty('--p', j < ci ? 1 : j === ci ? (li + 1) / ch[j].lines.length : 0); });
    if (chipsFor !== ci) { chipsFor = ci; const qs = ch[ci].q || []; q('.pdqs').innerHTML = qs.map(s => `<button type="button" data-ask="${esc(s)}">◉ ${esc(s)}</button>`).join(''); }
    q('.pcount').textContent = `Chapter ${ci + 1} / ${ch.length} · ${ch[ci].t}`;
  };
  const playSrc = (src, w, text, after) => {
    clearTimeout(tmr); try { A.pause(); } catch (e) {}
    const tok = ++seq; curW = w; speak(w); if (S.ctx) S.musicTo(0.1, 0.6);
    const live = () => !me.stop && tok === seq;
    const fin = () => { if (!live()) return; A.onended = A.onerror = null; after(); };
    const fallback = () => { if (!live()) return; clearTimeout(tmr); tmr = setTimeout(fin, Math.max(2500, text.length * 62)); };
    if (!src) return fallback();
    A.onended = () => { if (live()) tmr = setTimeout(fin, 350); }; A.onerror = () => { if (!live()) return; A.onerror = null; fallback(); };
    A.src = src; A.muted = Voice.muted; A.currentTime = 0;
    const pr = A.play(); if (pr) pr.catch(() => { if (!live() || !playing) return; fallback(); });
  };
  const line = () => {
    if (me.stop) return; mode = 'show'; const L = ch[ci].lines[li]; drawCh(); drawTx(L);
    if (!playing) { seq++; clearTimeout(tmr); try { A.pause(); } catch (e) {} A.onended = A.onerror = null; A.removeAttribute('src'); speak(null); return; }
    playSrc(L.src, L.w, L.t, () => { hist.push(L); hist = hist.slice(-4); step(1); });
  };
  const step = (d) => {
    if (d > 0) { if (li < ch[ci].lines.length - 1) li++; else if (ci < ch.length - 1) { ci++; li = 0; } else return endShow(); }
    else { if (li > 0) li--; else if (ci > 0) { ci--; li = ch[ci].lines.length - 1; } }
    line();
  };
  const endShow = () => {
    mode = 'end'; playing = false; setBtn(); speak(null); if (S.ctx) S.musicTo(0.3, 1.2);
    tx.innerHTML = `<p class="now in w-A"><b>${esc(H.A || '')}</b>That’s the episode. Every question on the right still works: tap one, or type your own.</p>`;
    chipsFor = -2; q('.pdqs').innerHTML = bank.slice(0, 8).map(e => `<button type="button" data-ask="${esc(e.q)}">◉ ${esc(e.q)}</button>`).join('');
  };
  const setBtn = () => { const b = q('[data-a="play"]'); b.textContent = playing ? '❚❚' : '▶'; b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); };
  const setPlay = (on) => {
    if (mode === 'end' && on) { ci = 0; li = 0; hist = []; }
    playing = on; setBtn();
    if (on) { if (A.src && A.currentTime > 0 && !A.ended && mode !== 'end' && A.paused && A.onended) { speak(curW); A.play().catch(() => {}); } else line(); }
    else { clearTimeout(tmr); try { A.pause(); } catch (e) {} speak(null); }
  };
  /* ---- jump in ---- */
  const STOP = new Set('what the this that how who does are for and with about many much its can will would should could you your our they them there their have has had was were been being not but any all get got from into out his her she him which when where why tell me explain mean meaning'.split(' '));
  const stem = (w) => w.replace(/(ing|es|s)$/, '');
  const words = (t) => (String(t).toLowerCase().match(/[a-z0-9$]+/g) || []).filter(w => w.length > 2 && !STOP.has(w)).map(stem);
  const score = (qw, e) => {
    const kw = (e.k || words(e.q)).map(stem), ka = (e.ka || []).map(stem); let n = 0;
    qw.forEach(w => { if (kw.includes(w)) n += 2; else if (w.length > 3 && kw.some(k => k.length > 3 && (k.startsWith(w) || w.startsWith(k)))) n += 1.5; else if (ka.includes(w)) n += 0.5; });
    return n;
  };
  const answer = (e) => {
    if (!e) return; fx(); const wasShow = mode === 'show' || mode === 'end' ? mode : 'show';
    clearTimeout(tmr); try { A.pause(); } catch (err) {}
    if (wasShow !== 'end') { playing = true; setBtn(); }
    mode = 'answer'; X.querySelectorAll('[data-ask]').forEach(b => b.classList.toggle('on', b.dataset.ask === e.q));
    ansEl.innerHTML = `<div class="pdqa in"><b>${esc(e.q)}</b><p>${esc(e.a)}</p></div>`;
    drawTx({ w: 'A', t: e.a }, 'ans'); const sh = tx.querySelector('.now.ans'); if (sh) sh.insertAdjacentHTML('beforeend', `<span class="pdsoon">is answering below ↓</span>`);
    const resume = () => {
      if (wasShow === 'end') { mode = 'end'; speak(null); return; }
      const B = pod.back; mode = 'back';
      if (B) { drawTx(B); playSrc(B.src, B.w, B.t, () => line()); } else line();
    };
    playSrc(e.audio, 'A', e.a, resume);
  };
  X.addEventListener('click', (ev) => {
    const a = ev.target.closest('[data-ask]'); if (a) { answer(bank.find(x => x.q === a.dataset.ask)); return; }
    const c = ev.target.closest('[data-c]'); if (c) { fx(); ci = +c.dataset.c; li = 0; hist = []; ansEl.innerHTML = ''; playing = true; setBtn(); line(); return; }
    const b = ev.target.closest('[data-a]'); if (!b) return; fx();
    const k = b.dataset.a; if (k === 'exit') end(false); else if (k === 'play') setPlay(!playing); else if (k === 'next') { if (mode === 'end') return; step(1); } else if (k === 'prev') { if (mode === 'end') { mode = 'show'; } step(-1); }
  });
  q('.pdf').onsubmit = (ev) => {
    ev.preventDefault(); const inp = q('#pdin'), qw = words(inp.value); if (!qw.length) return;
    const ranked = bank.map(e => [score(qw, e), e]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]);
    if (ranked.length && ranked[0][0] >= 2) { answer(ranked[0][1]); inp.value = ''; }
    else {
      clearTimeout(tmr); try { A.pause(); } catch (e) {} playing = false; setBtn(); speak(null); mode = mode === 'end' ? 'end' : 'show';
      const sug = (ranked.length ? ranked.map(x => x[1]) : bank).slice(0, 3);
      ansEl.innerHTML = `<div class="pdqa miss in"><p>I don’t have that one in the plan yet. Try one of these, or ask it another way, then press ▶ to keep listening.</p>${sug.map(e => `<button type="button" data-ask="${esc(e.q)}">${esc(e.q)}</button>`).join('')}</div>`;
    }
  };
  const key = (e) => {
    if (!X.isConnected) return; const typing = e.target && e.target.id === 'pdin';
    if (e.key === 'Escape') { e.stopPropagation(); if (typing) e.target.blur(); else end(); return; }
    if (e.key === 'Tab') { const f = [...X.querySelectorAll('button,input')].filter(x => x.offsetParent !== null); if (f.length) { const i0 = f.indexOf(document.activeElement); if (e.shiftKey && i0 <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i0 === f.length - 1 || i0 < 0)) { e.preventDefault(); f[0].focus(); } } return; }
    if (typing) return;
    if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); setPlay(!playing); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); if (mode !== 'end') step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); step(-1); }
  };
  const end = (quiet) => {
    if (X.dataset.done) return; X.dataset.done = '1'; me.stop = true; seq++; clearTimeout(tmr);
    try { A.pause(); } catch (e) {} A.onended = A.onerror = null; A.removeAttribute('src');
    removeEventListener('keydown', key, true); X.classList.remove('on'); setTimeout(() => X.remove(), 450);
    try { if (prevF && prevF.isConnected && prevF.focus) prevF.focus({ preventScroll: true }); } catch (e) {}
    Dust.speak = 0; if (S.ctx) S.musicTo(0.45, 1.5); if (tour === me) tour = null;
    if (quiet !== true) guideSay('Podcast closed. Press 🎙 any time to pick it back up.');
  };
  me.fin = () => end(true);
  addEventListener('keydown', key, true);
  line(); setTimeout(() => { const b = q('[data-a="play"]'); if (b && X.isConnected) b.focus({ preventScroll: true }); }, 60);
}

/* ---- Follow the money: a coin drops, splits, and builds something ---- */
const MONEY0 = { tab: 'Follow the money', coin: '$10', per: 12, a: ['$5', 'to people'], b: ['$5', 'to the work'], a1: ['$3', 'direct help'], a2: ['$2', 'a fund'], build: 'The first build',
  stat: ['dues a year', 'to people a year', 'toward the work a year', 'people served'], split: [0.5, 0.5], div: 12, start: 12000,
  company: [['10%', 'charity partner'], ['10%', 'IP licensing']], companyLabel: 'Company money · never dues',
  text: { drop: ['One member. One payment.', 'Dues drop in. Every dollar has a job.'], person: ['Half to people', 'Direct help plus a fund, for the people served.'], center: ['Half to the work', 'Operations and the first build.'], company: ['Company money is separate', 'Company income, never dues.'], slide: ['Watch it grow', 'Drag the members.'] } };
function buildMoney(el, p) {
  const M = Object.assign({}, MONEY0, p.money || {}); M.text = Object.assign({}, MONEY0.text, (p.money && p.money.text) || {});
  const W = el.clientWidth, H = el.clientHeight, tall = W < 700;
  // node positions in a viewBox; portrait on phones
  const vb = tall ? [520, 620] : [760, 520];
  const N = tall ? { coin: [260, 60], person: [130, 210], ops: [390, 210], comm: [65, 360], fund: [195, 360], center: [390, 390] }
                 : { coin: [380, 62], person: [190, 200], ops: [570, 200], comm: [85, 360], fund: [295, 360], center: [570, 375] };
  const cv = (a, b) => `M${a[0]},${a[1] + 34} C${a[0]},${(a[1] + b[1]) / 2} ${b[0]},${(a[1] + b[1]) / 2} ${b[0]},${b[1] - 34}`;
  const paths = { person: cv(N.coin, N.person), ops: cv(N.coin, N.ops), comm: cv(N.person, N.comm), fund: cv(N.person, N.fund), center: cv(N.ops, N.center) };
  const node = (k, cls, big, small, w = 170) => `<g class="mn ${cls}" transform="translate(${N[k][0]},${N[k][1]})"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="12"/><text class="mb" y="-4">${big}</text><text class="ms" y="20">${small}</text></g>`;
  const flow = (k, n, dur) => Array.from({ length: n }, (_, i) => `<circle r="4.5" class="fd"><animateMotion dur="${dur}s" begin="${(i * dur / n).toFixed(2)}s" repeatCount="indefinite" path="${paths[k]}"/></circle>`).join('');
  const bricks = Array.from({ length: 24 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); return `<rect class="bk" style="--i:${i}" x="${-66 + c * 22}" y="${34 - r * 16}" width="20" height="14" rx="2"/>`; }).join('');
  el.innerHTML = `<div class="money${tall ? ' tall' : ''}"><div class="msvg"><svg viewBox="0 0 ${vb[0]} ${vb[1]}" preserveAspectRatio="xMidYMid meet" aria-label="${esc('How ' + M.coin + ' moves')}">
<defs><radialGradient id="mcoin" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6d0"/><stop offset=".45" stop-color="#ffcf5a"/><stop offset="1" stop-color="#9a6400"/></radialGradient></defs>
${Object.entries(paths).map(([k, d]) => `<path class="mp p-${k}" d="${d}"/>`).join('')}
<g class="flows f-person">${flow('person', 4, 2.2)}</g><g class="flows f-ops">${flow('ops', 4, 2.2)}</g><g class="flows f-comm">${flow('comm', 3, 1.8)}</g><g class="flows f-fund">${flow('fund', 3, 1.8)}</g><g class="flows f-center">${flow('center', 4, 2)}</g>
<g class="coin" transform="translate(${N.coin[0]},${N.coin[1]})"><g class="cin"><circle r="40" fill="url(#mcoin)"/><circle r="33" class="cring"/><text y="9">${esc(M.coin)}</text></g></g>
${node('person', 'n-person', esc(M.a[0]), esc(M.a[1]), 190)}${node('ops', 'n-ops', esc(M.b[0]), esc(M.b[1]), 190)}
${node('comm', 'n-comm', esc(M.a1[0]), esc(M.a1[1]), tall ? 120 : 150)}${node('fund', 'n-fund', esc(M.a2[0]), esc(M.a2[1]), tall ? 120 : 150)}
<g class="mn n-center" transform="translate(${N.center[0]},${N.center[1]})"><text class="ms" y="-74">${esc(M.build)}</text><g class="bricks">${bricks}</g><path class="roof" d="M-76,-16 L0,-58 L76,-16" /></g>
</svg></div>
<div class="mside"><div class="mstage fit"><div class="eyebrow">${esc(M.tab)}</div><h3 class="mh">${esc(M.text.drop[0])}</h3><p class="mt">${esc(M.text.drop[1])}</p></div>
<div class="mcalc"><label>Members <b class="mval"></b></label><input type="range" min="0" max="1000" value="0" class="mslide" aria-label="Members">
<div class="mstats">${M.stat.map((l, i) => `<div><b class="${['s-yr', 's-pp', 's-op', 's-car'][i]}"></b><span>${esc(l)}</span></div>`).join('')}</div></div>
<div class="mco"><div class="eyebrow">${esc(M.companyLabel)}</div><div class="mcorow">${M.company.map(([a, b]) => `<span><b>${esc(a)}</b> ${esc(b)}</span>`).join('')}</div></div></div></div>`;
  const box = el.querySelector('.money'), sl = el.querySelector('.mslide');
  const lo = Math.log10(1000), hi = Math.log10(12000000);
  const setM = (n) => {
    if (!sl.isConnected) return;
    n = Math.max(1000, Math.round(n));
    const yr = n * parseFloat(String(M.coin).replace(/[^\d.]/g, '')) * M.per;
    el.querySelector('.mval').textContent = n.toLocaleString();
    el.querySelector('.s-yr').textContent = money(yr); el.querySelector('.s-pp').textContent = money(yr * M.split[0]);
    el.querySelector('.s-op').textContent = money(yr * M.split[1]); el.querySelector('.s-car').textContent = Math.floor(n / M.div).toLocaleString();
    sl.value = Math.round((Math.log10(n) - lo) / (hi - lo) * 1000);
  };
  sl.oninput = () => setM(Math.pow(10, lo + (hi - lo) * sl.value / 1000));
  setM(M.start);
  const text = M.text;
  const order = ['drop', 'person', 'center', 'company', 'slide'];
  const stage = (s) => {
    const k = order.indexOf(s); order.forEach((o, j) => box.classList.toggle('s-' + o, j <= k));
    el.querySelector('.mh').textContent = text[s][0]; el.querySelector('.mt').textContent = text[s][1]; later(() => fit(el.querySelector('.mstage')));
    if (s === 'drop') S.boom && S.boom(0.25);
    if (s === 'slide') { let n = 1000, t0 = performance.now(); const run = (t) => { const f = Math.min(1, (t - t0) / 2600); setM(Math.pow(10, lo + (Math.log10(M.start) - lo) * f)); if (f < 1 && planApi && planApi.t === 'money') requestAnimationFrame(run); }; requestAnimationFrame(run); }
  };
  planApi.stage = stage;
  // on its own (no tour), it plays through by itself
  if (!tour) { let i = 0; const nx = () => { if (!planApi || planApi.t !== 'money' || tour) return; stage(order[i]); if (++i < order.length - 1) setTimeout(nx, 1300); else setTimeout(() => planApi && planApi.t === 'money' && !tour && box.classList.add('s-slide'), 1300); }; setTimeout(nx, 350); }
}

/* ---- The climb: lights spread across the country from Indiana ---- */
const US = [[-124.7,48.4],[-123.2,49],[-95.2,49],[-95.2,49.4],[-89.6,48],[-88,48.2],[-84.6,46.5],[-82.5,45.3],[-82.4,43],[-79.8,43.3],[-76.5,44.2],[-75,45],[-71.5,45],[-70,46.7],[-69.2,47.4],[-67.8,47.1],[-67,44.8],[-70.6,43.1],[-70,41.8],[-71.9,41.3],[-74,40.6],[-74.9,38.9],[-75.9,37.2],[-75.5,35.2],[-77.9,33.9],[-79.2,33.2],[-80.9,32],[-81.4,30.4],[-80,26.8],[-80.4,25.2],[-81.8,26],[-82.7,27.9],[-83,29.1],[-84.3,30],[-86.5,30.4],[-88,30.6],[-89.6,30.2],[-89.4,29.1],[-90.8,29],[-93.8,29.7],[-94.8,29.3],[-97.2,27.6],[-97.4,25.9],[-99.1,26.4],[-100.3,28.2],[-101.4,29.8],[-103,29],[-104.5,29.6],[-106.5,31.8],[-108.2,31.3],[-111,31.3],[-114.8,32.5],[-117.1,32.5],[-118.5,34],[-120.6,34.6],[-121.9,36.6],[-122.5,37.8],[-123.8,39.4],[-124.2,40.4],[-124.2,42],[-124.1,44],[-124,46.3]];
const IND = [-86.15, 39.77];
const camHome = { x: -96, y: 37, z: 1 };
function inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
const usDotsBy = {};
function makeDots(pilot = IND) {
  const key = pilot.join(','); if (usDotsBy[key]) return usDotsBy[key];
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const d = []; while (d.length < 4200) { const x = -125 + r() * 58, y = 24.5 + r() * 25; if (inPoly(x, y, US)) { const dx = (x - pilot[0]) * 0.79, dy = y - pilot[1]; d.push({ x, y, k: Math.hypot(dx, dy) + r() * 9, s: 0.6 + r() * 1.4, tw: r() * 6.28 }); } }
  d.sort((a, b) => a.k - b.k); return (usDotsBy[key] = d);
}
function buildClimb(el, p) {
  const st = (p.growth && p.growth.stages) || [];
  el.innerHTML = `<div class="gw"><div class="gmap"><canvas></canvas><div class="gcount"><b>0</b><span>members</span></div><div class="gchips">${st.map((s, i) => `<button type="button" class="step" data-i="${i}"><b>${people(s.members)}</b><span>${esc(s.label)}</span></button>`).join('')}</div></div>
<div class="gside"><div class="gtog"><button type="button" class="on" data-g="dream">The dream</button><button type="button" data-g="ground">The grounded path</button></div><div class="gdet fit"></div></div></div>`;
  const cvs = el.querySelector('canvas'), g = cvs.getContext('2d'), wrap = el.querySelector('.gmap'), det = el.querySelector('.gdet'), steps = [...el.querySelectorAll('.step')], cnt = el.querySelector('.gcount b');
  const dots = makeDots((p.map && p.map.pilot) || IND), targets = st.length === 4 ? [70, 1300, 2300, 4200] : st.map((_, i) => Math.round(70 + 4130 * Math.pow(i / Math.max(1, st.length - 1), 1.3))); let lit = 0, want = 0, shown = 0, goal = 0, raf = 0;
  const MP = Object.assign({ pilot: IND, label: 'THE PILOT', note: 'Dues = members × dues per year. Lights are not to scale.', ground: 3000 }, p.map || {});
  const cam = Object.assign({}, camHome), camT = Object.assign({}, camHome); let camK = 0.05;
  const fly = (to, k = 0.05) => { Object.assign(camT, to); camK = k; };
  el.querySelector('.gchips').style.gridTemplateColumns = `repeat(${Math.max(1, st.length)},1fr)`;
  const size = () => { const r = wrap.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cvs.width = r.width * dpr; cvs.height = r.height * dpr; cvs.style.width = r.width + 'px'; cvs.style.height = r.height + 'px'; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const proj = () => { const r = wrap.getBoundingClientRect(), W = r.width, H = r.height - 56; const sx = 58 * 0.79, sy = 25; const k = Math.min(W / sx, H / sy) * 0.94; const ox = (W - sx * k) / 2, oy = (H - sy * k) / 2 + 4;
    const B = (x, y) => [ox + (x + 125) * 0.79 * k, oy + (49.5 - y) * k], [ca, cb] = B(cam.x, cam.y), cx = W / 2, cy = H / 2 + 4;
    return (x, y) => { const [a, b] = B(x, y); return [cx + (a - ca) * cam.z, cy + (b - cb) * cam.z]; }; };
  let P = proj();
  const draw = (t) => {
    if (!cvs.isConnected) return cancelAnimationFrame(raf);
    const r = wrap.getBoundingClientRect(); g.clearRect(0, 0, r.width, r.height);
    cam.x += (camT.x - cam.x) * camK; cam.y += (camT.y - cam.y) * camK; cam.z += (camT.z - cam.z) * camK * 0.8; P = proj();
    lit += (want - lit) * 0.04; shown += (goal - shown) * 0.05; cnt.textContent = people(Math.round(shown)) === '0' ? '0' : Math.round(shown).toLocaleString();
    g.beginPath(); US.forEach(([x, y], i) => { const [a, b] = P(x, y); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.closePath();
    g.fillStyle = 'rgba(40,46,110,.22)'; g.fill(); g.strokeStyle = 'rgba(159,180,255,.35)'; g.lineWidth = 1; g.stroke();
    const n = Math.floor(lit);
    for (let i = 0; i < dots.length; i++) { const d = dots[i], [a, b] = P(d.x, d.y);
      if (i < n) { const tw = 0.65 + 0.35 * Math.sin(t / 700 + d.tw); g.fillStyle = i % 9 ? `rgba(255,207,90,${0.85 * tw})` : `rgba(180,140,255,${tw})`; g.beginPath(); g.arc(a, b, d.s * (i < 70 ? 1.6 : 1), 0, 6.283); g.fill(); }
      else if (i % 3 === 0) { g.fillStyle = 'rgba(120,130,200,.12)'; g.fillRect(a, b, 1, 1); } }
    const [ix, iy] = P(MP.pilot[0], MP.pilot[1]); const pul = 6 + 4 * Math.sin(t / 400);
    g.strokeStyle = 'rgba(255,244,214,.9)'; g.lineWidth = 1.5; g.beginPath(); g.arc(ix, iy, pul, 0, 6.283); g.stroke(); g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(ix, iy, 2.6, 0, 6.283); g.fill();
    g.font = '600 11px Rajdhani, sans-serif'; g.fillStyle = 'rgba(255,244,214,.85)'; g.fillText(MP.label, ix + 10, iy - 8);
    raf = requestAnimationFrame(draw);
  };
  const pick = (i) => { steps.forEach((s, j) => s.classList.toggle('on', j === i)); el.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('on', x.dataset.g === 'dream')); want = targets[i] || 70; goal = st[i].members; const s = st[i];
    det.innerHTML = `<h3>${esc(s.label)} · ${people(s.members)} members</h3><p class="big">${money(s.dues_per_year || s.members * 624)} a year in dues</p><p>${esc(s.story || '')}</p>${s.when ? `<p class="muted">${esc(s.when)}</p>` : ''}<p class="muted">${esc(MP.note)}</p>`; later(() => fit(det)); S.zap && S.zap(900 + i * 300, 500, 0.05, 0.03);
    if (i === 0) { Object.assign(cam, { x: -117, y: 42, z: 1.9 }); fly({ x: MP.pilot[0], y: MP.pilot[1], z: 3.2 }, 0.022); }
    else fly(camHome, 0.03); };
  const ground = () => { el.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('on', x.dataset.g === 'ground')); steps.forEach(s => s.classList.remove('on')); want = 30; goal = MP.ground; fly({ x: MP.pilot[0], y: MP.pilot[1], z: 3.6 }, 0.03);
    det.innerHTML = `<h3>The grounded path</h3><div class="timeline">${(p.realistic || []).map(r => `<div><b>${esc(r.when)}</b><span>${esc(r.target)}</span></div>`).join('')}</div>`; later(() => fit(det)); };
  steps.forEach(s => s.onclick = () => { pick(+s.dataset.i); fx(); });
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => (b.dataset.g === 'ground' ? ground() : pick(0)));
  later(() => { size(); P = proj(); raf = requestAnimationFrame(draw); pick(0); });
  const onRz = () => { if (cvs.isConnected) { size(); P = proj(); } else removeEventListener('resize', onRz); }; addEventListener('resize', onRz);
  planApi.pick = pick; planApi.ground = ground;
}

/* ---- Who did it before: a hall of plaques ---- */
function buildHall(el, p) {
  const cs = p.comps || [], yr = (c) => { const y = ((c.growth || '').match(/\b(1[89]\d\d|20[0-2]\d)\b/) || [])[0] || ''; return +y && +y < 2010 ? y : ''; };
  const mono = (n) => n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  el.innerHTML = `<div class="hall"><div class="plaques">${cs.map((c, i) => `<button type="button" class="plq" data-i="${i}" style="--d:${i * 40}ms;--h:${(i * 47) % 360}deg"><i>${esc(mono(c.name))}</i><b>${esc(c.name)}</b><span>${yr(c) ? 'since ' + yr(c) : ''}</span></button>`).join('')}</div><div class="hdet fit"></div></div>`;
  const ps = [...el.querySelectorAll('.plq')], det = el.querySelector('.hdet');
  const show = (i) => { ps.forEach((b, j) => b.classList.toggle('on', j === i)); const c = cs[i];
    det.innerHTML = `<div class="eyebrow">Who did it before · ${i + 1} of ${cs.length}</div><h3>${esc(c.name)}</h3><p class="what">${esc(c.what)}</p><p><b>How fast:</b> ${esc(c.growth)}</p><p><b>How:</b> ${esc(c.how)}</p><p class="lesson"><b>What we borrow:</b> ${esc(c.lesson)}</p>${/^https:\/\//.test(c.source || '') ? `<a href="${esc(c.source)}" target="_blank" rel="noopener">Source ↗</a>` : ''}`;
    det.classList.remove('pin'); void det.offsetWidth; det.classList.add('pin'); later(() => fit(det)); };
  ps.forEach(b => b.onclick = () => { show(+b.dataset.i); fx(); });
  show(0);
  planApi.show = (name) => { const i = cs.findIndex(c => c.name === name); if (i >= 0) show(i); };
}

/* ---- Ami walks the whole plan ---- */
async function planTour() {
  const p = content.plan, beats = p.tour || []; if (!beats.length) return;
  stopAll(); const me = tour = { stop: false }; setAmiBtn(true);
  const b0 = $('#amibtn'); if (b0) b0.textContent = '■ Stop';
  if (p.film) { await playFilm({ film: p.film, name: 'The plan' }, me); me.fin = null; if (me.stop) return; }
  S.musicTo(0.16, 1); Dust.speak = 1;
  for (let i = 0; i < beats.length; i++) {
    if (me.stop) return;
    const b = beats[i], [tab, arg] = String(b.act || '').split(':');
    const T = { quick: 'quick', money: 'money', spread: 'spread', growth: 'growth', comps: 'comps', val: 'valuation', full: 'full' }[tab];
    if (T && (!planApi || planApi.t !== T)) { planGo(T); await sleep(450, true); }
    try {
      if (tab === 'quick' && planApi.focus) planApi.focus(+arg || 0);
      else if (tab === 'money' && planApi.stage) planApi.stage(arg);
      else if (tab === 'spread' && planApi.sstage) planApi.sstage(arg);
      else if (tab === 'growth') { if (arg === 'ground') planApi.ground(); else planApi.pick(+arg || 0); }
      else if (tab === 'comps' && planApi.show) planApi.show(arg);
      else if (tab === 'val') { if (arg === 'warn') planApi.warn(); else planApi.step(+arg || 0); }
      else if (tab === 'full' && planApi.open) { const n = planApi.count || 1; for (let c = 0; c < n; c++) setTimeout(() => { if (!me.stop && planApi && planApi.open) planApi.open(c); }, c * 700); }
    } catch (e) {}
    guideSay(b.cap || '', true); fx();
    await new Promise((res) => {
      me.fin = res; let done = false; const end = () => { if (done) return; done = true; res(); };
      const est = Math.max(3200, (b.cap || '').length * 62);
      if (b.src) { Meter.attach(narr); narr.src = b.src; narr.muted = Voice.muted; narr.currentTime = 0; narr.onended = () => setTimeout(end, 350); narr.onerror = () => setTimeout(end, est); const pr = narr.play(); if (pr) pr.catch(() => setTimeout(end, est)); setTimeout(end, est + 9000); }
      else setTimeout(end, est);
    });
  }
  if (tour === me) { stopAll(); guideSay('That’s the plan. Every vision needs a keeper. Pick any tab to go deeper.'); }
}

/* ---------- wow: voice meter, count-up, Ask, greeting, the spread map ---------- */
const presA = new Audio();
const Meter = {
  an: null, buf: null, lvl: 0,
  attach(el) {
    if (!el || el._mtr || !S.ctx || S.ctx.state !== 'running') return;
    try {
      if (!this.an) { this.an = S.ctx.createAnalyser(); this.an.fftSize = 512; this.buf = new Uint8Array(this.an.fftSize); this.an.connect(S.master); }
      S.ctx.createMediaElementSource(el).connect(this.an); el._mtr = 1;
    } catch (e) {}
  },
  tick() {
    const root = document.documentElement;
    const live = (narr._mtr && !narr.paused) || (presA._mtr && !presA.paused);
    if (!this.an || Dust.speak <= 0 || !live) { if (this.lvl) { this.lvl = 0; root.style.setProperty('--vl', '0'); } return; }
    this.an.getByteTimeDomainData(this.buf); let sum = 0;
    for (let i = 0; i < this.buf.length; i++) { const v = (this.buf[i] - 128) / 128; sum += v * v; }
    const r = Math.min(1, Math.sqrt(sum / this.buf.length) * 5.5);
    this.lvl += (r - this.lvl) * (r > this.lvl ? 0.45 : 0.18);
    Dust.speak = 0.25 + this.lvl * 1.35;
    root.style.setProperty('--vl', this.lvl.toFixed(3));
  },
};
function countText(el, text, ms = 1300) {
  if (!el) return; clearInterval(el._ct);
  const m = /(\$?)(\d[\d,]*(?:\.\d+)?)/.exec(text);
  const num = m ? parseFloat(m[2].replace(/,/g, '')) : NaN;
  if (!m || !(num >= 10) || (/^\d{4}$/.test(m[2]) && num > 1900 && num < 2100) || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
  if (/^:/.test(text.slice(m.index + m[0].length)) || m.index > 1) { el.textContent = text; return; }
  const dec = (m[2].split('.')[1] || '').length, comma = m[2].includes(','), pre = text.slice(0, m.index + m[1].length), post = text.slice(m.index + m[0].length);
  const fmt = (v) => { const t = dec ? v.toFixed(dec) : String(Math.round(v)); return comma ? Number(t).toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec }) : t; };
  const t0 = performance.now(); let lastTick = 0;
  el.textContent = pre + fmt(0) + post;
  el._ct = setInterval(() => {
    if (!el.isConnected) return clearInterval(el._ct);
    const f = Math.min(1, (performance.now() - t0) / ms), e = 1 - Math.pow(1 - f, 3);
    el.textContent = pre + fmt(num * e) + post;
    if (f - lastTick > 0.09 && f < 1) { lastTick = f; S.tick && S.tick(); }
    if (f >= 1) { clearInterval(el._ct); el.textContent = text; }
  }, 40);
}
function countTo(el, to, ms = 1300, suffix = '') {
  if (!el) return; clearInterval(el._ct);
  const from = parseFloat((el.dataset.v || '0')), t0 = performance.now(); let lastTick = 0; el.dataset.v = to;
  el._ct = setInterval(() => {
    if (!el.isConnected) return clearInterval(el._ct);
    const f = Math.min(1, (performance.now() - t0) / ms), e = 1 - Math.pow(1 - f, 3);
    el.textContent = Math.round(from + (to - from) * e).toLocaleString() + suffix;
    if (f - lastTick > 0.1 && f < 1) { lastTick = f; S.tick && S.tick(); }
    if (f >= 1) clearInterval(el._ct);
  }, 40);
}
function wireAsk(p) {
  const btn = $('#askbtn'), pop = $('#askpop'); if (!btn || !pop) return;
  const ans = pop.querySelector('.aska');
  const close = () => { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.onclick = () => { fx(); const open = pop.hidden; pop.hidden = !open; btn.setAttribute('aria-expanded', String(open)); if (open) { const f = pop.querySelector('[data-q]'); if (f) f.focus(); } };
  pop.querySelector('.askx').onclick = close;
  pop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); btn.focus(); } });
  const bank = [...p.ask.map((a, i) => ({ ...a, i })), ...(p.faq || [])], rel = pop.querySelector('.askrel');
  const STOP = new Set('what the this that how who does are for and with about many much its can will would should could you your our they them there their have has had was were been being not but any all get got from into out his her she him which when where why tell me explain mean meaning'.split(' '));
  const words = (t) => (String(t).toLowerCase().match(/[a-z0-9$]+/g) || []).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/(ing|es|s)$/, ''));
  const score = (qw, e) => { const kw = (e.k || words(e.q)).filter(w => !STOP.has(w)).map(w => w.replace(/(ing|es|s)$/, '')); let n = 0; qw.forEach(w => { if (kw.includes(w)) n += 2; else if (w.length > 3 && kw.some(k => k.length > 3 && (k.startsWith(w) || w.startsWith(k)))) n += 1; }); return n; };
  const say = (a, btn) => {
    stopAll(); fx(); pop.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x === btn));
    ans.textContent = a.a; guideSay(a.a, true); Dust.speak = 1; S.musicTo && S.musicTo(0.16, 0.6);
    const done = () => { Dust.speak = 0; const gd = $('#guide'); if (gd) gd.classList.remove('talk'); S.musicTo && S.musicTo(0.45, 1.5); };
    if (a.audio) { Meter.attach(narr); narr.src = a.audio; narr.muted = Voice.muted; narr.currentTime = 0; narr.onended = done; narr.onerror = done; const pr = narr.play(); if (pr) pr.catch(done); }
    else setTimeout(done, Math.max(3000, a.a.length * 60));
  };
  pop.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { rel.innerHTML = ''; say(p.ask[+b.dataset.q], b); });
  const relDraw = (list, head) => { rel.innerHTML = list.length ? `<span>${esc(head)}</span>${list.map(e => `<button type="button" data-r="${esc(e.q)}">${esc(e.q)}</button>`).join('')}` : '';
    rel.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const e = bank.find(x => x.q === b.dataset.r); if (e) { say(e); relDraw(bank.filter(x => x !== e).sort((x, y) => score(words(e.q + ' ' + (e.k || []).join(' ')), y) - score(words(e.q + ' ' + (e.k || []).join(' ')), x)).slice(0, 3), 'Also asked'); } }); };
  pop.querySelector('.askf').onsubmit = (ev) => {
    ev.preventDefault(); const inp = pop.querySelector('#askin'), qw = words(inp.value); if (!qw.length) return;
    const ranked = bank.map(e => [score(qw, e), e]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]);
    if (ranked.length && ranked[0][0] >= 2) { say(ranked[0][1]); relDraw(ranked.slice(1, 4).map(x => x[1]), 'Related'); }
    else { stopAll(); ans.textContent = `I don’t have that one in the plan yet. Try one of these, or ask it another way.`; guideSay(ans.textContent, false); relDraw((ranked.length ? ranked.map(x => x[1]) : bank).slice(0, 4), 'Try'); }
  };
}
function greetByName() {
  const gr = content && content.plan && content.plan.greet; if (!gr || !session || !session.name) return;
  const first = String(session.name).trim().split(/\s+/)[0], src = gr[first.toLowerCase()]; if (!src) return;
  setTimeout(() => {
    if (tour || !holo.classList.contains('show')) return;
    Meter.attach(narr); narr.src = src; narr.muted = Voice.muted; narr.currentTime = 0;
    guideSay(`Welcome back, ${first}.`, true); Dust.speak = 1;
    const done = () => { if (tour) return; Dust.speak = 0; const gd = $('#guide'); if (gd) gd.classList.remove('talk'); };
    narr.onended = done; narr.onerror = done; const pr = narr.play(); if (pr) pr.catch(done);
  }, 1500);
}
function buildSpread(el, p) {
  const s = p.spread, m = s.map, stg = s.stages || [];
  const dot = (q, c, d) => `<circle class="${c}" cx="${q[0]}" cy="${q[1]}" r="${{ r: 7, o: 5, r2: 4.2, o2: 3.4 }[c]}" style="--d:${d}ms"/>`;
  el.innerHTML = `<div class="spread"><div class="smap"><svg viewBox="0 0 ${m.vb[0]} ${m.vb[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(s.mapLabel || '')}">
<g class="szs">${m.zones.map((z, i) => `<path class="sz" data-i="${i}" tabindex="0" role="button" aria-label="${esc(z.name)}" style="--d:${i * 45}ms;--h:${(i * 137) % 360}" d="${z.d}"><title>${esc(z.name)}</title></path>`).join('')}</g>
<path class="sout" d="${m.outline}"/>
<g class="sd r60">${m.zones.map((z, i) => dot(z.res[0], 'r', 200 + i * 55)).join('')}</g>
<g class="sd o60">${m.open30.map((q, i) => dot(q, 'o', 1900 + i * 40)).join('')}</g>
<g class="sd r240">${m.zones.map((z, i) => z.team.map((q, j) => dot(q, 'r2', i * 34 + j * 9)).join('')).join('')}</g>
<g class="sd o240">${m.open120.map((q, i) => dot(q, 'o2', 1100 + i * 9)).join('')}</g></svg>
<div class="scount"><b class="sc-n">0</b><span class="sc-l"></span></div>
<div class="slegend"><span><i class="lr"></i>${esc(s.legend[0])}</span><span><i class="lo"></i>${esc(s.legend[1])}</span></div>
<div class="szname" aria-live="polite">${esc(s.hint || '')}</div></div>
<div class="sside"><div class="sstage fit"><div class="eyebrow">${esc(s.eyebrow || '')}</div><h3 class="sh"></h3><p class="st"></p><ul class="slist"></ul></div>
<div class="schips">${stg.map((x, i) => `<button type="button" data-k="${esc(x.k)}"><b>${esc(x.chip)}</b></button>`).join('')}</div></div></div>`;
  const box = el.querySelector('.spread'), n = el.querySelector('.sc-n'), nl = el.querySelector('.sc-l'), zn = el.querySelector('.szname');
  el.querySelectorAll('.sz').forEach(z => { const show = () => { const Z = m.zones[+z.dataset.i]; el.querySelectorAll('.sz.hov').forEach(x => x.classList.remove('hov')); z.classList.add('hov');
    zn.textContent = `${Z.name} · about ${Number(Z.pop).toLocaleString()} people${Z.counties.length > 1 ? ` · ${Z.counties.length} ${s.unitWord || 'counties'}: ${Z.counties.join(', ')}` : ''}`; };
    z.addEventListener('mouseenter', show); z.addEventListener('click', show); z.addEventListener('focus', show);
    z.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } }); });
  let auto = !tour;
  const vis = { pioneers: 'v60', zones: 'zl v60', find: 'zl v60 v240', churches: 'zl v60 v240 calm', pioneersget: 'zl v60 v240 calm' };
  const stage = (k) => {
    const x = stg.find(y => y.k === k) || stg[0]; if (!x) return;
    el.querySelectorAll('.schips button').forEach(b => b.classList.toggle('on', b.dataset.k === x.k));
    box.className = 'spread'; void box.offsetWidth; box.className = 'spread ' + (vis[x.k] || 'zl v60 v240');
    el.querySelector('.sh').textContent = x.h; el.querySelector('.st').textContent = x.t || '';
    el.querySelector('.slist').innerHTML = (x.list || []).map((li, i) => `<li style="--d:${i * 90}ms">${esc(li)}</li>`).join('');
    nl.textContent = x.nl || ''; n.dataset.v = 0; if (x.n) countTo(n, x.n, x.k === 'zones' ? 2200 : 1600); else n.textContent = '';
    if (x.then) setTimeout(() => { if (box.isConnected && el.querySelector('.schips .on') && el.querySelector('.schips .on').dataset.k === x.k) { nl.textContent = x.then[1]; countTo(n, x.then[0], 1500); } }, x.k === 'find' ? 2600 : 2400);
    later(() => fit(el.querySelector('.sstage')));
  };
  el.querySelectorAll('.schips button').forEach(b => b.onclick = () => { auto = false; stage(b.dataset.k); fx(); });
  planApi.sstage = (k) => { auto = false; stage(k); };
  stage(stg[0] && stg[0].k);
  if (auto) { const order = ['zones', 'find']; let i = 0; const nx = () => { if (!auto || !planApi || planApi.t !== 'spread' || tour || !box.isConnected) return; stage(order[i]); if (++i < order.length) setTimeout(nx, 5200); }; setTimeout(nx, 3200); }
}

/* ---------- keys (master only) ---------- */
async function showAdmin() {
  stopAll(); ctl = null; setRoom('__keys', 'Keys');
  const m = $('#vmain'); m.style.setProperty('--c', C.colors.human); m.className = 'room r-keys enter';
  m.innerHTML = '<div class="cohead"><div class="coid"><div class="eyebrow">Master key</div><h2>Keys</h2></div></div><p class="muted">Loading…</p>';
  let d; try { d = await api('admin'); } catch (e) { m.innerHTML += `<p class="muted">Couldn’t load: ${esc(e.message)}</p>`; return; }
  const when = (t) => t ? new Date(t * 1000).toLocaleString() : 'never';
  m.innerHTML = `<div class="cohead"><div class="coid"><div class="eyebrow">Master key</div><h2>Keys</h2><div class="status">Invite links work once and expire in 7 days.</div></div><div class="coact"><span class="moves">Moves like · <b>Control panel</b></span></div></div>
<div class="admin"><div class="acol"><h3 class="eyebrow">Invite someone</h3><p class="muted">They open the link on their own phone and register their face or fingerprint.</p>
<label for="invname">Name</label><input id="invname" maxlength="40" placeholder="Their full name">
<div style="margin-top:.6rem"><button class="cb" type="button" id="invgo">Create invite link</button></div><div id="invout"></div></div>
<div class="acol"><div class="atabs"><button type="button" data-a="u" class="on">Key holders</button><button type="button" data-a="i">Open invites</button><button type="button" data-a="l">Activity</button></div><div class="abox" id="abox"></div></div></div>`;
  const lists = {
    u: d.users.map(u => `<div class="row"><span class="grow"><b>${esc(u.name)}</b> <span class="muted">· ${esc(u.role)} · ${u.keys} key${u.keys === 1 ? '' : 's'} · last opened ${esc(when(u.last))}</span></span><button class="cb sm" type="button" data-reinvite="${esc(u.id)}">New phone? Re-invite</button>${u.role !== 'master' ? `<button class="cb sm" type="button" data-remove="${esc(u.id)}">Remove</button>` : ''}</div>`),
    i: d.invites.map(i => `<div class="row"><span class="grow">${esc(i.name)} <span class="muted">· expires ${esc(when(i.expires))}${i.replace ? ' · replaces old keys' : ''}</span></span><button class="cb sm" type="button" data-revoke="${esc(i.id)}">Cancel</button></div>`),
    l: d.log.map(l => `<div class="row"><span class="grow muted">${esc(when(l.t))} · ${esc(l.event)}${l.who ? ' · ' + esc(l.who) : ''}${l.why ? ' · ' + esc(l.why) : ''}</span></div>`),
  };
  const out = $('#invout'), box = $('#abox');
  const showLink = (r) => { const url = `${location.origin}${location.pathname}#invite=${r.token}`; out.innerHTML = `<div class="linkbox">${esc(url)}</div><button class="cb" type="button" id="copyinv" style="margin-top:.5rem">Copy link</button><p class="muted" style="margin-top:.4rem">Send it to ${esc(r.name)} privately. Anyone holding this link can register a key until it’s used.</p>`; $('#copyinv').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(url); $('#copyinv').textContent = 'Copied'; }; };
  const wire = () => {
    box.querySelectorAll('[data-reinvite]').forEach(b => b.onclick = async () => { try { showLink(await api('invite_create', { name: 'x', replace_user: b.dataset.reinvite })); } catch (e) { out.innerHTML = `<p class="muted">${esc(e.message)}</p>`; } });
    box.querySelectorAll('[data-revoke]').forEach(b => b.onclick = async () => { await api('invite_revoke', { id: b.dataset.revoke }); showAdmin(); });
    box.querySelectorAll('[data-remove]').forEach(b => b.onclick = async () => { if (confirm('Remove this person and all their keys?')) { await api('user_remove', { id: b.dataset.remove }); showAdmin(); } });
  };
  const tab = (k) => { m.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === k)); const per = Math.max(3, Math.floor((box.clientHeight - 60) / 58)); pager(box, lists[k].length ? lists[k] : ['<p class="muted">None yet.</p>'], per, (it) => it.join(''), 'Page'); wire(); box.querySelectorAll('.prev,.next').forEach(b => b.addEventListener('click', wire)); };
  m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => tab(b.dataset.a));
  tab('u');
  $('#invgo').onclick = async () => { const name = $('#invname').value.trim(); if (!name) return; try { showLink(await api('invite_create', { name })); } catch (e) { out.innerHTML = `<p class="muted">${esc(e.message)}</p>`; } };
}

async function lockVault() {
  if (C.mode !== 'demo') { try { await api('logout'); } catch (e) {} }
  session = null; closeHolo();
  S.boom(0.35); door.classList.remove('opening', 'opened', 'granted', 'split', 'filmopen', 'alarm'); { const ov = door.querySelector('.dopen'); if (ov) { try { ov.pause(); ov.currentTime = 0; } catch (e) {} } } door.querySelectorAll('.bl.free').forEach(b => b.classList.remove('free')); door.classList.add('show'); doorlink.classList.add('on');
  setDoorLabel(); Dust.setAmi('idle', 0.84, 0.66, 0.5); Dust.amiAlpha = 1; S.hum(true);
}
function closeHolo() { stopAll(); document.body.classList.remove('invault'); holo.classList.remove('show'); holo.setAttribute('aria-hidden', 'true'); }

async function openVault() {
  doorlink.classList.remove('on');
  door.classList.add('opening'); EyesV.hideAll(); S.rise(1.4, 0.14); S.crackle(20, 1.2, 0.18);
  if (C.mode === 'demo') content = C.content;
  else content = await api('content');
  const ln = caption([C.lines.welcome]); ln.forEach(l => l.classList.add('on'));
  Voice.play('welcome', 2500);
  await doorUnlockSeq();
  flash.classList.add('on'); S.boom(0.7); S.hum(false);
  await sleep(160);
  door.classList.add('opened'); door.classList.remove('show');
  Stars.target = 0.18; setTimeout(() => (Stars.target = 0.015), 1400);
  flash.classList.remove('on');
  await sleep(1400);
  // inside: void, Ami raises a hand and the vault page materialises out of dust
  seal.classList.add('indoor');
  Dust.setAmi('raise', 0.86, 0.66, 0.42); Dust.amiAlpha = 1; Dust.Ht = 0.9;
  Dust.emitFromHand(Dust.A, Dust.n - Dust.A);
  const hw = Math.min(1100, W * 0.94), hh = Math.min(720, H * 0.86);
  Dust.freeTo(rectShape(800, hw, hh), W / 2, H / 2, 1);
  S.crackle(24, 1.4, 0.16); S.rise(1.2, 0.08);
  await sleep(1300);
  renderHolo(); if (C.room && C.room.filter) holo.style.setProperty('--rfilter', C.room.filter); document.body.classList.add('invault'); holo.classList.add('show'); holo.removeAttribute('aria-hidden');
  Dust.freeRelease(Dust.A, Dust.n - Dust.A, 1.5);
  clearCap();
  Dust.setAmi('idle', 0.92, 0.72, 0.32); Dust.amiAlpha = 0;
  setTimeout(() => $('#vmain') && $('#vmain').focus({ preventScroll: true }), 900);
  greetByName();
}

/* ====================================================================
   THE SEQUENCE
   ==================================================================== */
let runId = 0;
class Cancel extends Error {}
function sleep(ms, ignoreCancel) { const id = runId; return new Promise((res, rej) => setTimeout(() => (!ignoreCancel && id !== runId ? rej(new Cancel()) : res()), ms)); }
const guard = (id) => { if (id !== runId) throw new Cancel(); };

function resetStage() {
  EyesV.hideAll();
  Voice.stop(); clearCap();
  seal.className = ''; door.className = ''; doorlink.classList.remove('on'); closeHolo();
  Dust.releaseAmi(); Dust.freeRelease(); Dust.amiAlpha = 0; Dust.Ht = 0.05; Dust.speak = 0; Dust.alarm = 0;
  Stars.target = 0.015; S.hum(false);
}

async function intro(id, full) {
  // 1 · The Watchers
  if (EyesV.on) { EyesV.init(); EyesV.wake(); } else { Watchers.init(); Watchers.wake(performance.now()); }
  S.musicTo(0.55, 4);
  await sleep(full ? 3600 : 1600); guard(id);
  // 2 · Ami gathers from the dust
  Dust.setAmi('idle', 0.5, 0.6, 1); AmiV.form(); EyesV.sleep(); S.crackle(30, 2.4, 0.15); S.whoosh(2.4, 0.12);
  const fadeEyes = setInterval(() => { Watchers.alpha = Math.max(0, Watchers.alpha - 0.04); if (Watchers.alpha <= 0) clearInterval(fadeEyes); }, 60);
  for (let k = 0; k <= 20; k++) { Dust.amiAlpha = k / 20; await sleep(60); guard(id); }
  if (!full) return;
  await sleep(1400); guard(id);
  // 3 · Greeting
  const ln = caption(C.greet.map(x => x[1]));
  Dust.speak = 1; S.musicTo(0.32, 1);
  const total = C.greet.reduce((a, x) => a + x[0], 0);
  const vp = Voice.play('greet', total);
  let acc = 0;
  for (let i = 0; i < ln.length; i++) {
    ln.forEach(l => l.classList.remove('on')); ln[i].classList.add('on');
    Dust.Ht = 0.08 + 0.55 * (i + 1) / ln.length; // Ami warms toward human as it speaks
    acc += C.greet[i][0]; await sleep(C.greet[i][0]); guard(id);
  }
  await vp; guard(id); Dust.speak = 0;
  // 4 · The logo, letter by letter, built out of dust from Ami's hand
  Dust.setAmi('reach', 0.3, 0.68, 0.62);
  const L = C.letters, per = Math.floor((Dust.n - Dust.A) / L.length);
  const span = Math.min(W * 0.86, 820), cell = span / L.length, size = Math.min(cell * 0.9, H * 0.2), y0 = H * 0.27;
  for (let i = 0; i < L.length; i++) {
    const from = Dust.A + i * per;
    Dust.emitFromHand(from, per);
    Dust.freeTo(glyphShape(L[i].ch, per), W / 2 - span / 2 + cell * (i + 0.5) - size / 2, y0 - size / 2, size / 200, from, per);
    S.crackle(10, 0.5, 0.16); S.zap();
    const l2 = caption([`<b style="font-family:var(--serif);letter-spacing:.2em">${L[i].ch}</b> · ${L[i].word || ''}`]); l2[0].classList.add('on');
    Dust.speak = 1; await Voice.play(L[i].voice, C.letterMs || 900); Dust.speak = 0; guard(id);
    Dust.Ht = Math.min(0.95, Dust.Ht + 0.05);
  }
  // finale: the letters collapse into the seal, which locks in with a glow
  Dust.setAmi('idle', 0.5, 0.7, 0.62);
  const sr = Math.min(W * 0.46, 360) * 0.42;
  Dust.freeTo(ringShape(600, sr * 0.9, sr), W / 2, H * 0.06 + sr * 1.1, 1);
  S.rise(1.4, 0.1);
  await sleep(900); guard(id);
  seal.classList.add('show'); Dust.freeRelease(Dust.A, Dust.n - Dust.A, 4); S.boom(0.55); S.bell(880, 0.08, 4); S.bell(1318.5, 0.05, 4);
  seal.classList.add('locked'); Dust.Ht = 0.95;
  const lf = caption([C.lines.finale]); lf[0].classList.add('on');
  Dust.speak = 1; await Voice.play('love', 1800); Dust.speak = 0; guard(id);
  await sleep(700); guard(id);
}

async function walk(id) {
  // 5 · The walk through the void; the seal becomes a companion and watches you
  seal.classList.add('show', 'companion'); seal.classList.remove('locked');
  Dust.setAmi('idle', 0.62, 0.62, 0.55);
  const lw = caption([C.lines.walk]); lw[0].classList.add('on');
  Voice.play('walk', 900);
  S.musicTo(0.45, 2); S.whoosh(4.5, 0.18);
  Stars.target = 0.16;
  for (let i = 0; i < 45; i++) { Dust.amiCY = 0.62 + Math.sin(i / 3) * 0.008; Dust.retarget(); await sleep(100); guard(id); }
  Stars.target = 0.02; clearCap();
  // 6 · Ami raises a hand and speaks the word; the vault room materialises
  Dust.setAmi('raise', 0.84, 0.64, 0.5);
  await sleep(500); guard(id);
  const la = caption([`<i style="font-family:var(--serif);letter-spacing:.3em">${C.latin.word}</i> <span style="opacity:.6">(“${C.latin.means}”)</span>`]); la[0].classList.add('on');
  Voice.play('appare', 1200);
  Dust.emitFromHand(Dust.A, Dust.n - Dust.A);
  const dr = Math.min(W * 0.86, 640, H * 0.86) / 2;
  Dust.freeTo(ringShape(900, dr * 0.5, dr), W / 2, H * 0.48, 1);
  S.crackle(40, 1.8, 0.2); S.rise(1.8, 0.12);
  await sleep(1600); guard(id);
  buildDoor(); setDoorLabel();
  $('#keybtn').addEventListener('click', () => onKey());
  door.classList.add('show'); S.boom(0.6); S.hum(true); EyesV.guard(4);
  Dust.freeRelease(Dust.A, Dust.n - Dust.A, 3);
  Dust.setAmi('idle', 0.86, 0.66, 0.5);
  await sleep(900); guard(id);
  const ld = caption([C.lines.door]); ld[0].classList.add('on');
  doorlink.classList.add('on');
  await Voice.play('door', 2500);
}

async function start(full) {
  const id = ++runId;
  resetStage();
  hud.classList.add('on'); $('#brandmark').classList.add('on');
  $('#skipbtn').hidden = false;
  try {
    await intro(id, full);
    store.set(C.seenKey, '1');
    await walk(id);
  } catch (e) { if (!(e instanceof Cancel)) console.error(e); return; }
  if (id === runId) $('#skipbtn').hidden = true;
}
async function skipToDoor() {
  const id = ++runId; resetStage();
  store.set(C.seenKey, '1');
  $('#skipbtn').hidden = true;
  Watchers.alpha = 0;
  Dust.setAmi('idle', 0.84, 0.66, 0.5); Dust.amiAlpha = 1; Dust.Ht = 0.9;
  seal.classList.add('show', 'companion');
  buildDoor(); setDoorLabel(); $('#keybtn').addEventListener('click', () => onKey());
  door.classList.add('show'); S.hum(true); S.musicTo(0.45, 2); EyesV.guard(4);
  doorlink.classList.add('on');
  try { const ld = caption([C.lines.door]); ld[0].classList.add('on'); await Voice.play('door', 2500); guard(id); } catch (e) {}
}

/* ====================================================================
   BOOT
   ==================================================================== */
async function boot() {
  resize(); Stars.init(W < 700 ? 180 : 360); AmiV.init(); Dust.init();
  requestAnimationFrame(frame);
  Voice.load();
  if (C.mode !== 'demo' && inviteToken) {
    try { const r = await api('invite_check', { token: inviteToken }); inviteName = r.name; } catch (e) { inviteName = null; }
  }
  const seen = store.get(C.seenKey) === '1';
  $('#gatesub').textContent = seen ? 'Welcome back' : 'Sound on';
  const go = async () => {
    S.init(); S.resume(); Voice.unlock(); S.startScore();
    gate.classList.add('gone');
    if (document.fonts && document.fonts.load) { try { await Promise.race([document.fonts.load(`700 120px ${C.glyphFont || 'Cinzel'}`), sleep(1500, true)]); } catch (e) {} }
    start(!seen);
  };
  $('#gatebtn').addEventListener('click', go, { once: true });
  $('#skipbtn').addEventListener('click', skipToDoor);
  $('#replaybtn').addEventListener('click', () => { S.resume(); start(true); });
  $('#soundbtn').addEventListener('click', () => { S.setOn(!S.on); $('#soundbtn').textContent = S.on ? 'Sound on' : 'Sound off'; });
  const login = $('#loginbtn'); if (login) login.addEventListener('click', () => onKey('login'));
  const wrong = $('#wrongbtn'); if (wrong) wrong.addEventListener('click', () => onKey('wrong'));
  if (C.mode !== 'demo' && login) login.hidden = !inviteToken; // "already have a key" only matters on an invite link
  // already signed in this session? go straight to the vault after the gate
  if (C.mode !== 'demo') {
    try { const st = await api('state'); if (st.signedIn) { session = { name: st.name, role: st.role }; $('#gatesub').textContent = 'Vault unlocked'; } } catch (e) {}
  }
  $('#gatebtn').addEventListener('click', async () => {
    if (session && C.mode !== 'demo') { await sleep(200, true); ++runId; resetStage(); seal.classList.add('show', 'companion'); hud.classList.add('on'); $('#brandmark').classList.add('on'); $('#skipbtn').hidden = true; buildDoor(); setDoorLabel(); door.classList.add('show'); await sleep(600, true); openVault(); }
  }, { once: true });
}
window.__vault = { onKey, skipToDoor, start, get session() { return session; } };
boot();
})();
