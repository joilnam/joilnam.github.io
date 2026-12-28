// ───────── 그리기 ─────────
const VI = '#2a1a55', S1 = mk(240, 260), S2 = mk(240, 260), MASK = [];
(() => { // 겁이 벗겨지는 얼룩 무늬
  const r = rng(77), pts = Array.from({ length: 90 }, () => [r() * 240, r() * 260, r()]);
  for (let L = 0; L <= 12; L++) { const m = mk(240, 260); m.fillStyle = '#000'; if (L < 12) for (const [x, y, v] of pts) { const s = (v * .5 + .75) * 30 * cl(1.15 - (L / 12) * (1.1 + v * .6), 0, 1); if (s > 1) el(m, x, y, s, s * .85, '#000', v * 3); } if (L === 0) m.fillRect(0, 0, 240, 260); MASK.push(m.canvas); }
})();
function drawThing(g, t) {
  const d = TH[t.id]; if (!d || t.hide) return; const x = t.x + (calm ? 0 : Math.sin(T * 64) * (t.warn * 1.5 + t.big)), y = FY + t.y, L = Math.round(cl(t.m) * 12);
  if (t.done || t.m > .98) { at(g, x, y, 0, g => d.real(g, T, t.o)); return; }
  if (L <= 0) { at(g, x, y, 0, g => d.fear(g, T, t.o)); return; }
  const oy = t.id === 'bell' ? 130 : 250, wide = t.id === 'bigdog' || t.id === 'moto' ? .92 : 1; // 두 모습을 겹쳐 얼룩으로 벗긴다
  for (const [S, f, op] of [[S1, d.real, 'destination-out'], [S2, d.fear, 'destination-in']]) { S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = 'source-over'; S.clearRect(0, 0, 240, 260); at(S, 112, oy, 0, g => f(g, T, t.o), wide, wide); S.globalCompositeOperation = op; S.drawImage(MASK[L], 0, 0); }
  g.drawImage(S1.canvas, Math.round(x - 112), Math.round(y - oy)); g.drawImage(S2.canvas, Math.round(x - 112), Math.round(y - oy));
}
function ring(g, x, y, r, c, w) { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 44; i++) { const a = i / 44 * TAU, q = r * (1 + (calm ? 0 : Math.sin(a * 5 + T * 1.7) * .014 * w + Math.sin(a * 3 - T * 1.1) * .012 * w)); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }
function warnRing(g, t) { // 노란 테두리: 바깥 줄이 곧 닿을 자리, 안쪽 줄이 거기까지 차오르면 움찔
  const x = t.x, y = FY + t.y - Math.min(60, (TH[t.id] ? TH[t.id].h : 80) * .42), r = reach(t) + t.w, q = t.warn, c = Math.abs(gap(t)) < reach(t) && gap(t) < reach(t) ? '#ff5a6e' : '#ffd34d'; g.save();
  g.strokeStyle = c; g.lineWidth = 2.6; g.globalAlpha = .55 + .45 * Math.abs(Math.sin(q * 9)); g.setLineDash([9, 7]); g.lineDashOffset = -T * 40; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
  g.setLineDash([]); g.globalAlpha = .9; g.lineWidth = 3.4; g.beginPath(); g.arc(x, y, Math.max(2, r * q), 0, TAU); g.stroke(); g.globalAlpha = .13; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
}
function tunnel(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.rect(0, 0, W, H); g.arc(x, y, r, 0, TAU, true); g.fill('evenodd'); }
function ribbon(g, x0, y0, x1, y1, c, seed = 0) { // 냄새 띠
  const n = 22, P = []; for (let i = 0; i <= n; i++) { const q = i / n, a = Math.sin(q * Math.PI); P.push(mix(x0, x1, q), mix(y0, y1, q) - a * 16 + Math.sin(q * 9 - T * 5 + seed) * 6 * a); }
  g.save(); g.setLineDash([13, 8]); g.lineDashOffset = -T * 46; ln(g, P, 4.6, c + '55'); ln(g, P, 2, c); g.restore();
}
function tag(g, s, x, y, c = '#2a1a55', al = 'center', k = 1) { // 글자 뒤에 둥근 바탕
  g.font = `${12 * k}px ${FONT}`; const w = Math.ceil(g.measureText(s).width) + 12, h = 17 * k, x0 = Math.round(al === 'left' ? x : x - w / 2), y0 = Math.round(y - h / 2); g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, w, h, 6); else g.rect(x0, y0, w, h); g.fill(); ptxt(g, s, x0 + 6, y0 + Math.round(h / 2) + 1, '#fff6ea', k, null, 'left'); return w;
}
const star = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, q = i % 2 ? r * .36 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
const heart = (g, x, y, s, c) => pa(g, `M${x} ${y + 3.4 * s} C${x - 6 * s} ${y - s} ${x - 3 * s} ${y - 4.6 * s} ${x} ${y - 1.6 * s} C${x + 3 * s} ${y - 4.6 * s} ${x + 6 * s} ${y - s} ${x} ${y + 3.4 * s} Z`, c);
const burrIcon = (g, x, y, on) => { const c = on ? '#8fb04a' : '#ffffff40'; g.fillStyle = c; g.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, q = i % 2 ? 4.6 : 7.6; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); if (on) { el(g, x, y + .6, 3.4, 3.2, '#7a4326'); el(g, x - 1, y - .6, 1.1, .8, '#c98a5a'); } };
function headIcon(g, x, y, s, who, p, bg) { g.save(); g.beginPath(); g.arc(x, y, 17, 0, TAU); g.fillStyle = bg; g.fill(); g.clip(); at(g, x - 9.6 + (p.shake || 0), y + 9.4, 0, g => dogHead(g, COAT[who], who, p), s, s); g.restore(); g.strokeStyle = '#fff6ea'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 17, 0, TAU); g.stroke(); }
const blink = q => (T * .37 + q) % 1 < .035;
function toriPose() {
  const f = fear.v, c = conf(), k = calm ? .35 : 1, pk = tori.prick > 0, pn = tori.face === 'panic', hp = tori.face === 'happy' || tori.eatT > 0 || tori.lean && f < 40, still = Math.abs(tori.v) < 6, tr = cl((f - 26) / 60), sn = pn || hp ? 0 : tori.snA || 0, ru = tori.runA || 0;
  return {
    x: tori.x, y: FY + tori.y - (calm ? 0 : tori.hop * 7), dir: tori.dir, ph: tori.ph, amp: cl(Math.abs(tori.v) / 44), sit: sc && sc.walk ? tori.sit || 0 : 0, wear: tori.wear, beret: tori.beret, lie: tori.lie || 0,
    // 킁킁하는 동안은 겁이 나도 몸을 접지 않는다. 꼬리를 꺼내고 목을 쭉 뺀다
    crouch: hp ? 0 : cl(tr * 1.05 + (1 - c) * .12) * (1 - .85 * sn) * (1 - .6 * ru), reach: sn, run: ru, sq: sn > .5 ? .1 + Math.sin(T * 15) * .16 : 0,
    ear: hp ? 1 : pn || f > 34 ? -1 : 1, earDeg: pk && !hp && !pn ? 98 : sn > .4 ? mix(108, 140, tr) + Math.sin(T * 15) * 3 : null, head: pk ? 3 : 0,
    tail: hp ? .8 : pn ? -1 : sn > .4 ? mix(.1, .75, c) * (1.05 - f / 160) : f > 42 && ru < .5 ? -1 : cl(mix(.06, 1, c) * (1.1 - f / 60)), wag: hp || (f < 14 && c > .35) ? Math.sin(T * 13) * .2 : sn > .4 && c > .2 ? Math.sin(T * 7) * .1 : 0,
    eye: hp ? 'happy' : pn ? 'wide' : f > 30 ? 'fear' : blink(0) ? 'closed' : 'open', mouth: hp ? 'smile' : pn || f > 50 ? 'wavy' : f > 28 ? 'calm' : c > .4 ? 'smile' : 'calm', brow: tr * 1.6, browT: -tr * .15, jit: Math.sin(T * 21) * tr,
    shake: Math.sin(T * 52) * tr * 1.35 * k, nose: tori.eatT > 0 ? .5 + Math.sin(T * 22) * .12 : tori.lean ? -.12 : mix(tr * .1, .15 + Math.sin(T * 15) * .05, sn), bow: tori.eatT > 0 ? cl(tori.eatT * 4) * .8 : 0, look: tori.stuck ? .6 : 0, paw: still && f > 40 && !tori.sniffing && !pn && !tori.lie ? 1 : 0,
  };
}
function songPose() { return { x: song.x, y: FY + song.y - song.seat, dir: song.dir, ph: song.ph, amp: cl(Math.abs(song.v) / 60), run: song.runA || 0, wear: song.wear, beret: song.beret, ear: song.ear, tail: song.tail, wag: song.mouth === 'smile' ? Math.sin(T * 12) * .16 : Math.sin(T * 2) * .05, eye: song.eye === 'open' && blink(.4) ? 'closed' : song.eye, mouth: song.mouth, crouch: song.crouch, shake: song.shake ? Math.sin(T * 50) * song.shake : 0, noShadow: song.seat > 0, lie: song.lie || 0, jit: song.shake ? Math.sin(T * 21) : 0, bow: song.bow ? .85 + Math.sin(T * 30) * .12 : 0, paw: song.bow ? Math.abs(Math.sin(T * 17)) : 0, nose: song.bow ? .5 : 0 }; }
function silhouette(who, p, col) { S1.setTransform(1, 0, 0, 1, 0, 0); S1.globalCompositeOperation = 'source-over'; S1.clearRect(0, 0, 240, 260); drawDog(S1, who, Object.assign({}, p, { x: 120, y: 240, noShadow: true })); S1.globalCompositeOperation = 'source-atop'; S1.fillStyle = col; S1.fillRect(0, 0, 240, 260); S1.globalCompositeOperation = 'source-over'; return S1.canvas; }

function draw() {
  const g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#1b1330'; g.fillRect(0, 0, W, H); if (!sc) return;
  const cx = Math.round(cam), sx = shakeT > 0 && !calm ? Math.round(Math.sin(T * 60) * Math.min(3, shakeT * 5)) : 0;
  if (sc.full) sc.full(g); else {
    for (const l of sc.layers) { const w = l.img.canvas.width; let x = -(cx * l.f) + (l.x || 0) + sx; if (l.wrap) { x = ((x % w) - w) % w; for (; x < W; x += w) g.drawImage(l.img.canvas, Math.round(x), 0); } else g.drawImage(l.img.canvas, Math.round(x), 0); }
    g.save(); g.translate(-cx + sx, 0);
    if (sc.under) sc.under(g); for (const t of sc.things) if (t.layer === 'back') drawThing(g, t);
    if (sc.night) { g.fillStyle = sc.night; g.fillRect(cx - 9, 0, W + 18, H); }
    const a0 = '#2a1a5524'; for (const t of sc.things) if (!t.done && !t.off && !t.quiet) { const r = rad(t) + t.w; for (const q of [1, .74, .5]) ring(g, t.x, FY + t.y - Math.min(60, (TH[t.id] ? TH[t.id].h : 80) * .42), r * q, a0, 1); }
    for (const t of sc.things) if (t.warn > 0 && !t.done && !t.off) warnRing(g, t);
    g.restore();
    const vx = tori.x - cx, vy = FY - 34, tr = cl((fear.v - 34) / 62), r0 = mix(Math.max(W, H) * .95, 84, tr * (hudOn ? 1 : 0)); if (r0 < Math.max(W, H) * .94) for (const q of [1, 1.3, 1.66]) tunnel(g, vx, vy, r0 * q, '#2a1a5548');
    g.save(); g.translate(-cx + sx, 0);
    for (const t of sc.things) if (t.layer !== 'back') drawThing(g, t);
    if (sc.mid) sc.mid(g);
    let hand = null; const list = []; if (man.on) list.push([man.y || 2, () => { hand = drawHuman(g, { x: man.x, y: FY + (man.y || 2), dir: man.dir, ph: man.ph, amp: cl(Math.abs(man.v) / 60), out: man.out, hand: man.hand, hx: man.hx, hy: man.hy, phone: man.phone, treat: man.treat, breathe: man.breathe }); }]);
    if (song.on && !song.hide) list.push([song.y - (song.seat ? 30 : 0), () => drawDog(g, 'song', songPose())]);
    if (!tori.hide) list.push([tori.y, () => { if (sc.behind) sc.behind(g); drawDog(g, 'tori', toriPose()); }]);
    if (fear.guard > 0 && song.on && hudOn) { const q = cl(fear.guard * 2), z = 1 + (calm ? 0 : Math.sin(T * 3) * .03), x = (tori.x + song.x) / 2, w = Math.abs(song.x - tori.x) / 2 + 62; g.globalAlpha = q; el(g, x, FY + 8, w * z, 15 * z, '#ffd34d3d'); el(g, x, FY + 8, w * .8 * z, 11 * z, '#ffe9a855'); g.globalAlpha = 1; }
    list.sort((a, b) => a[0] - b[0]); for (const q of list) q[1]();
    if (song.on && !song.hide && fear.was && hudOn && !busy) { const sx_ = cl(song.x + song.dir * 18, cx + 26, cx + W - 26), sy = FY + song.y - (song.seat || 0) - (song.lie ? 62 : 88) - Math.abs(Math.sin(T * 6)) * (calm ? 0 : 5); tag(g, '불러!', sx_, sy, '#c01f4b'); }
    if (man.on && man.out && hand && tori.wear && !sc.noLeash) for (const [d, D, w] of [[tori, DOG.tori, 1], [song, DOG.song, song.on && song.wear]]) if (w) { const x1 = d.x + 10 * d.dir, y1 = FY + d.y - D.h - D.r2 * .8 + (d === tori ? toriCr() * 7 : 0), x0 = hand[0], y0 = hand[1] - 4, s = Math.max(6, 78 - Math.abs(x1 - x0) * .4); cv(g, x0, y0, mix(x0, x1, .3), Math.max(y0, y1) + s * .5, mix(x0, x1, .7), Math.max(y0, y1) + s * .3, x1, y1, 2.6, '#b9a8d8'); cv(g, x0, y0 - .7, mix(x0, x1, .3), Math.max(y0, y1) + s * .5 - .7, mix(x0, x1, .7), Math.max(y0, y1) + s * .3 - .7, x1, y1 - .7, 1.4, '#e8defa'); }
    const ml = meal(); for (const t of treats) { treat(g, t.x, t.y); if (t.t > .5 && (hudOn || sc.walk) && !tori.lock) { const b = calm ? 0 : Math.abs(Math.sin(T * 6)) * 4, y = t.y - 34 - b; if (t === ml) tag(g, inp === 'touch' ? '먹기' : '먹기 ' + caps().act, t.x, y, fear.v < lv().eat ? '#c01f4b' : '#6b5a86'); else pa(g, `M${t.x - 6} ${y} L${t.x + 6} ${y} L${t.x} ${y + 7} Z`, '#ffd34d', '#7a4326', 1.2); } }
    const N = nose(), ny = FY + tori.y - 50 + toriCr() * 10 + (tori.sniffing ? 9 : 0);
    if (tori.sniffing) { if (tori.target) { const t = tori.target, h = TH[t.id] ? TH[t.id].h : 60; ribbon(g, t.x - Math.sign(t.x - N) * t.w * .5, FY + t.y - h * .4, N + tori.dir * 5, ny, t.k < .34 ? '#c3b4f0' : t.k < .7 ? '#ffd38a' : '#a6e3b8'); } for (const s of sc.scents) if (!s.got && Math.abs(s.x - N) < 120) ribbon(g, s.x, FY + tori.y - 4, N + tori.dir * 5, ny, s.c, s.x); }
    for (const s of sc.scents) if (!s.got) { const q = Math.sin(T * 2 + s.x) * 2; el(g, s.x, FY + tori.y, 7, 2, s.c + '44'); for (let i = 0; i < 2; i++) el(g, s.x + Math.sin(T * 1.7 + i * 2 + s.x) * 4, FY + tori.y - 6 - ((T * 9 + i * 9) % 18), 1.8, 1.8, s.c); }
    for (const t of sc.things) { if (t.done || t.off || t.nolabel) continue; const d = Math.abs(t.x - tori.x); if (d < 250) { const y = Math.max(74 + SAT, FY + t.y - (t.id === 'bell' ? 38 : TH[t.id].h) - 14); tag(g, t.k > .6 ? '…' + TH[t.id].name[0] + '?' : TH[t.id].scare, t.x, y); for (let i = 0; i < 3; i++) { const on = t.k >= STEP[i] - .005; el(g, t.x + (i - 1) * 11, y + 15, 3.8, 3.8, '#2a1a55'); el(g, t.x + (i - 1) * 11, y + 15, on ? 2.5 : 1.8, on ? 2.5 : 1.8, on ? '#ffd34d' : '#8f7ad0'); } } }
    for (const b of bits) { const q = b.t / b.d, al = cl(2 - q * 2); g.globalAlpha = al; if (b.k === 'heart') heart(g, b.x + Math.sin(b.t * 6) * 3, b.y, 1.3 * Math.min(1, b.t * 7), b.c); else if (b.k === 'star') star(g, b.x, b.y, 4.6 * (1 - q * .6), b.c); else if (b.k === 'puff') el(g, b.x, b.y, (b.s || 7) * (.6 + q), (b.s || 7) * (.6 + q) * .85, b.c); else if (b.k === 'leaf') at(g, b.x, b.y, b.t * 7, g => el(g, 0, 0, 4.4, 2.2, b.c)); else if (b.k === 'z') ptxt(g, 'z', b.x, b.y, '#fff'); g.globalAlpha = 1; }
    if (sc.over) sc.over(g);
    if (!tori.hide && hudOn) { const b = Math.sin(T * 4) * .8, lx = N + tori.dir * 9, ly = ny - 5 + b, r = tori.sniffing ? 5.6 : 3.8; el(g, lx, ly, r * 1.9, r * 1.9, '#ffe27a30'); star(g, lx, ly, r, '#fff0a8'); }
    for (const p of pops) { const q = p.t / p.d, s = q < .15 ? q / .15 * 1.25 : 1; g.globalAlpha = cl((1 - q) * 4); const w = p.s.length * 6 * p.k + 10; if (p.burst !== false && p.k > 1) { g.fillStyle = p.b; g.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, z = i % 2 ? .78 : 1.12; g[i ? 'lineTo' : 'moveTo'](p.x + Math.cos(a) * w * z * s, p.y + Math.sin(a) * (10 * p.k + 6) * z * s); } g.fill(); } if (p.k > 1 && p.burst !== false) ptxt(g, p.s, p.x + (calm ? 0 : Math.sin(T * 50) * (1 - q)), p.y - q * 6, p.c, p.k); else tag(g, p.s, p.x, p.y - q * 8, p.b, 'center', p.k); g.globalAlpha = 1; }
    g.restore();
  }
  if (sc.front) sc.front(g);
  if (flash > 0) { g.fillStyle = `rgba(240,240,255,${flash * (calm ? .12 : .42)})`; g.fillRect(0, 0, W, H); }
  if (black > 0) { g.fillStyle = `rgba(15,9,28,${black})`; g.fillRect(0, 0, W, H); if (black > .3 && !sc.noLight) { const x = cl(tori.x - cx + tori.dir * 54, 40, W - 40), y = sc.lightY || FY - 46, r = 5 + Math.sin(T * 5) * 1.2; g.globalAlpha = black; el(g, x, y, r * 3.4, r * 3.4, '#ffe27a18'); el(g, x, y, r * 2, r * 2, '#ffe27a30'); star(g, x, y, r + 1, '#fff0a8'); g.globalAlpha = 1; } }
  if (hudOn) { g.save(); g.translate(SAL, SAT); hud(g); g.restore(); } if (cutin) drawCutin(g);
  if (iris < 1) { const R = Math.hypot(W, H) * .62 * iris * iris, x = sc.irisX != null ? sc.irisX : tori.x - cx, y = sc.irisY || FY - 34; g.fillStyle = '#0f091c'; g.beginPath(); g.rect(0, 0, W, H); if (R > .5) g.arc(cl(x, 0, W), y, R, 0, TAU, true); g.fill('evenodd'); }
  if (card) { const q = card.t / card.d, a = cl(Math.min(q * 5, (1 - q) * 5)); g.globalAlpha = a; ptxt(g, card.a, W / 2, H * .4, '#e9a9c0', 1); ptxt(g, card.b, W / 2, H * .4 + 28, '#fff6ea', 2); if (card.c) ptxt(g, card.c, W / 2, H * .4 + 58, '#b9a8d8', 1); g.globalAlpha = 1; }
}
const toriCr = () => tori.face === 'happy' ? 0 : cl((fear.v - 26) / 57);
function hud(g) {
  const f = fear.v, L = lv(), p = toriPose(), j = calm ? 0 : Math.sin(T * 40) * cl((f - 40) / 50), Z = SPR.tori || {}, x = 47, w = Math.min(112, W * .27) | 0, y = 26, mx = x + Math.round(w * L.at / 100), gd = fear.guard > 0, has = !lockChance && !sc.onChance; p.earA = Z.ear || 116; p.beret = false;
  g.fillStyle = '#2a1a55d9'; g.beginPath(); if (g.roundRect) g.roundRect(22, 7, w + 34, 33, 9); else g.rect(22, 7, w + 34, 33); g.fill(); ptxt(g, '떨림', x, 16, '#fff6ea', 1, null, 'left'); g.fillStyle = gd ? '#ffd34d' : '#fff6ea'; g.fillRect(x - 1, y - 1, w + 2, 10); g.fillStyle = '#4a3a78'; g.fillRect(x, y, w, 8);
  if (has && burr > 0 && !gd) { g.fillStyle = '#7a5aa8'; g.fillRect(mx, y, x + w - mx, 8); } // 여기부터 찬스
  headIcon(g, 23, 23, .66, 'tori', p, f > 70 ? '#f08aa6' : f > 40 ? '#ffe0a0' : '#bfe6cf');
  if (gd) { g.strokeStyle = '#ffd34d'; g.lineWidth = 3; g.beginPath(); g.arc(23, 23, 18.6, -Math.PI / 2, -Math.PI / 2 + TAU * cl(fear.guard / L.guard)); g.stroke(); }
  const n = Math.round(w * f / 100), lo = Math.min(n, Math.round(w * cl((fear.lo || 0) / 100))); for (let i = 0; i < n; i += 2) { const o = Math.round(Math.sin(i * .9 + T * 30) * j * 1.6); g.fillStyle = f > 70 ? '#ff5a6e' : f > 40 ? '#ffc94a' : '#7fd0a0'; g.fillRect(x + i, y + Math.max(0, o), 2, 8 - Math.max(0, o)); }
  if (fear.load > 3) { g.fillStyle = '#7a2f5a66'; for (let i = 0; i < lo; i += 4) g.fillRect(x + i, y, 2, 8); } // 쌓인 놀람: 줄무늬 아래로는 잘 안 내려간다
  g.fillStyle = '#ffffff70'; g.fillRect(x, y + 1, n, 1.4);
  if (has) { const on = fear.was, by = 15 - (on && !calm ? Math.abs(Math.sin(T * 7)) * 3 : 0); if (burr > 0 && !gd) { g.fillStyle = '#fff6ea'; g.fillRect(mx - 1, y - 3, 2, 13); } for (let i = 0; i < L.burr; i++) burrIcon(g, mx + i * 17, by, i < burr); }
}
function drawCutin(g) { // 밤송이 찬스!
  const t = cutin.t, q = cl(t / .16), z = t > 1.1 ? cl((t - 1.1) / .2) : 0, y0 = H * .2, y1 = H * .66, o = (1 - q) * W - z * W, who = cutin.who;
  g.fillStyle = `rgba(27,19,48,${.45 * q * (1 - z)})`; g.fillRect(0, 0, W, H); g.save(); g.translate(o, 0); const P = new Path2D(`M-20 ${y0 + 20} L${W + 20} ${y0 - 14} L${W + 20} ${y1 - 14} L-20 ${y1 + 22} Z`); g.fillStyle = '#fff6ea'; g.fill(new Path2D(`M-20 ${y0 + 14} L${W + 20} ${y0 - 20} L${W + 20} ${y1 - 8} L-20 ${y1 + 28} Z`)); g.fillStyle = '#d9305f'; g.fill(P); g.save(); g.clip(P);
  g.fillStyle = '#f27aa4'; for (let i = -6; i < 40; i += 2) { const a = y0 - 30 + i * 13; g.beginPath(); g.moveTo(-20, a + 34); g.lineTo(W + 20, a); g.lineTo(W + 20, a + 13); g.lineTo(-20, a + 47); g.fill(); }
  g.fillStyle = '#ffffff66'; const r = rng(3); for (let i = 0; i < 12; i++) { const yy = mix(y0, y1, r()), xx = ((r() * W * 1.4 - (calm ? 0 : t * 420 * (0.6 + r()))) % (W * 1.4) + W * 1.4) % (W * 1.4) - 40; g.fillRect(xx, yy, 30 + r() * 40, 1.6); }
  const s = cl(W / 293, .9, 1.25) * 2.35, b = calm ? 0 : Math.sin(t * 9) * 1.4; drawDog(g, who, { id: 'cut' + who, x: W * .68 + 37 * s, dir: -1, y: y1 + (who === 'song' ? 60 : 50) + b, s, beret: true, ear: 1, tail: 1, wag: Math.sin(t * 16) * .15, mouth: 'smile', eye: t > .75 && t < .98 ? 'happy' : 'open', wear: cutin.wear || '', noShadow: true }); g.restore();
  const k = W > 380 ? 3 : 2; ptxt(g, cutin.s[0], 14, y0 + 40 + k * 4, '#fff6ea', k, '#4a1030', 'left'); ptxt(g, cutin.s[1], 14, y0 + 44 + k * 18, '#ffe27a', k, '#4a1030', 'left'); g.restore();
}
