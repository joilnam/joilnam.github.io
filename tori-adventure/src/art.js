// ───────── 그림 도구 (작은 화면에 그려서 크게 키운다) ─────────
const TAU = Math.PI * 2;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d'); };
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// 윤곽선은 도드라지지 않게: 칠한 색보다 조금 어두운 색으로 가늘게. '!#색'이면 그 색 그대로
const LW = 1.7, _soft = {};
const soft = (c, line) => { if (line[0] === '!') return line.slice(1); if (!c || c[0] !== '#') return line; if (_soft[c]) return _soft[c]; const h6 = c.length < 6 ? c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c.slice(1, 7), n = parseInt(h6, 16), k = .3, f = (v, d) => Math.round(v * (1 - k) + d * k); return _soft[c] = `rgb(${f(n >> 16, 70)},${f(n >> 8 & 255, 36)},${f(n & 255, 52)})`; };
const el = (g, x, y, rx, ry, c, rot = 0, line) => { if (line) el(g, x, y, rx + LW / 2, ry + LW / 2, soft(c, line), rot); g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); g.fill(); };
const pa = (g, d, c, line, lw) => { const p = new Path2D(d); if (line) { g.strokeStyle = c ? soft(c, line) : line.replace('!', ''); g.lineWidth = c ? Math.min(lw || LW, line[0] === '!' ? 9 : LW) : lw || LW; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } if (c) { g.fillStyle = c; g.fill(p); } return p; };
const ln = (g, pts, w, c, line) => { if (line) ln(g, pts, w + LW, soft(c, line)); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke(); };
const cv = (g, x0, y0, a, b, c, d, x1, y1, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(a, b, c, d, x1, y1); g.stroke(); };
const at = (g, x, y, r, f, sx = 1, sy = 1) => { g.save(); g.translate(x, y); if (r) g.rotate(r); if (sx !== 1 || sy !== 1) g.scale(sx, sy); f(g); g.restore(); };
const cut = (g, P, f) => { g.save(); g.clip(P); f(g); g.restore(); };
// 카툰 렌더링: 색은 두 단계, 그늘은 살짝 보랏빛, 외곽선 대신 왼쪽 위에 얇은 빛 테두리
const rim = (g, P, d, c = '#fff1cc88', dx = 1.5, dy = 1.9) => { const q = new Path2D(); q.rect(-400, -400, 800, 800); try { q.addPath(new Path2D(d), new DOMMatrix([1, 0, 0, 1, dx, dy])); } catch (e) { return; } g.save(); g.clip(P); g.fillStyle = c; g.fill(q, 'evenodd'); g.restore(); };
const box = (g, x, y, w, h, c, line, lw) => { if (line) { g.strokeStyle = soft(c, line); g.lineWidth = line[0] === '!' ? lw || 1.4 : 1.6; g.lineJoin = 'round'; g.strokeRect(x, y, w, h); } g.fillStyle = c; g.fillRect(x, y, w, h); };

// ───────── 토리와 밤송이 ─────────
const COAT = {
  tori: { base: '#e6aa5f', sh: '#c37a4b', dk: '#50312a', dk2: '#8f5a3c', far: '#a96645', white: '#fffaf0', whiteS: '#dccfdc', ear: '#8a5733', earD: '#4d3022', mask: '#2f2528', maskL: '#66555a', nose: '#120d0f', cream: '#fae6bf', brow: '#2f1f1c', mouth: '#dfb3a8', line: '#33201a' },
  song: { base: '#f8d193', sh: '#e3a678', dk: '#f8d193', dk2: '#f8d193', far: '#d1976c', white: '#fffdf7', whiteS: '#e2d6e2', ear: '#f0bd78', earD: '#d2954f', mask: '#fffdf7', maskL: '#fffdf7', nose: '#3a2424', cream: '#fff0d2', brow: null, mouth: '#7a4638', line: '#5a3626', inner: '#f2ab9c' },
};
const DOG = {
  // 통통한 토리, 다리 긴 밤송이. 등뼈를 휘게 해서 몸이 출렁인다
  tori: { r0: 17.5, r1: 18.6, r2: 18.2, bot: 1.06, h: 27, len: 19, w: 1.06, tail: 1, L: 17 },
  song: { r0: 11.6, r1: 11.4, r2: 13.6, bot: 1, h: 31, len: 19, w: .92, tail: 1.12, L: 21 },
};
const D2R = Math.PI / 180;
function blob(P) { const p = new Path2D(), n = P.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let q = m(P[n - 1], P[0]); p.moveTo(q[0], q[1]); for (let i = 0; i < n; i++) { const e = m(P[i], P[(i + 1) % n]); p.quadraticCurveTo(P[i][0], P[i][1], e[0], e[1]); } p.closePath(); return p; }
const paint = (g, p, c, line) => { if (line) { g.strokeStyle = soft(c, line); g.lineWidth = LW; g.lineJoin = 'round'; g.stroke(p); } g.fillStyle = c; g.fill(p); return p; };
function leafEar(g, x, y, deg, len, w, c, cd, K) { // 끝이 둥근 귀. 각도만 바꾸면 젖혀지고 펄럭인다
  at(g, x, y, deg * D2R, g => { const d = `M-5 ${-w * .5} C${len * .2} ${-w * 1.05} ${len * .72} ${-w * .95} ${len * .96} ${-w * .3} C${len * 1.08} ${w * .1} ${len * .98} ${w * .5} ${len * .8} ${w * .56} C${len * .5} ${w * .74} ${len * .16} ${w * .86} -5 ${w * .5} Z`, P = pa(g, d, c, K); cut(g, P, g => pa(g, `M-6 ${w} C${len * .3} ${w * .1} ${len * .7} ${w * .1} ${len * 1.2} ${-w * .5} L${len * 1.2} ${w * 1.4} L-6 ${w * 1.4} Z`, cd)); });
}
const WEAR = { // 옷. legs 가 있으면 다리까지 덮는다
  stripe: { c: '#f27aa4', far: '#c94a78', l: '#c01f4b', legs: 1, k: 'line' }, flower: { c: '#2b3c68', k: 'dot', d: ['#f28ab0', '#f7d35c', '#fff4e0', '#7fc3d8', '#e2556f'] },
  sky: { c: '#a8d0ea', k: 'dot', d: ['#fff', '#e2556f', '#f7d35c', '#fff', '#5b7fc0'] }, dusk: { c: '#f58f4f', far: '#b9563f', l: '#7d4a97', legs: 1, k: 'line' }, rain: { c: '#ffd23f', far: '#d39c1f', l: '#e0a81f', legs: 1, k: 'coat' },
  snow: { c: '#d8434d', far: '#9f2c3b', l: '#fff6ee', legs: 1, k: 'knit' }, night: { c: '#3f4c94', far: '#2a3268', l: '#ffd34d', legs: 1, k: 'star' },
};
function legIK(g, C, hx, hy, fx, fy, far, back, D, wear, lift) {
  const L = D.L * .5, dx = fx - hx, dy = fy - 3 - hy, d = Math.min(Math.hypot(dx, dy), L * 1.98), b = Math.sqrt(Math.max(0, L * L - d * d / 4)) * (back ? 1 : -.75), kx = (hx + fx) / 2 - dy / (d || 1) * -b * .9, ky = (hy + fy - 3) / 2 - dx / (d || 1) * b * .5;
  const col = wear ? (far ? wear.far : wear.c) : far ? C.far : C.base, q = soft(col, '#000'), a = (back ? 12.8 : 10.6) * D.w, w = 7.8 * D.w, wc = soft(C.white, '#000');
  ln(g, [hx, hy, kx, ky, fx, fy - 3.6], w + LW, q); ln(g, [hx, hy, kx, ky], a + LW, q);
  at(g, fx, fy, lift ? .5 * lift : 0, g => { el(g, 1.6, -3, 5.8 * D.w, 3.6, far ? C.whiteS : C.white, 0, C.line); if (!far) ln(g, [3.8, -2.4, 3.8, -1], .9, wc); });
  ln(g, [hx, hy, kx, ky], a, col); ln(g, [kx, ky, fx - .2, fy - 6.2], w, wear ? (far ? C.far : C.base) : col);
  if (wear) { ln(g, [mix(hx, kx, .1), mix(hy, ky, .1), mix(kx, fx, .2), mix(ky, fy - 6, .2)], a * .98, col); if (!far && (wear.k === 'line' || wear.k === 'knit')) for (let i = 0; i < 4; i++) { const t = i / 3.2, x = mix(hx, kx, t), y = mix(hy, ky, t), ux = kx - hx, uy = ky - hy, m = Math.hypot(ux, uy) || 1, h = a / 2 - .8; ln(g, [x - uy / m * h, y + ux / m * h, x + uy / m * h, y - ux / m * h], 1.7, wear.l); } }
}
const SPR = {}; // 귀, 머리, 꼬리의 관성
function spring(id, p) {
  const s = SPR[id] || (SPR[id] = { t: -9, ear: null, ev: 0, h: 0, hv: 0, bob: 0, x: p.x, cr: p.crouch, lean: 0, re: 0, tb: 0, tc: 0, ty: 0 }), now = typeof T === 'number' ? T : 0; let dt = now - s.t; if (dt < 0 || dt > .3 || s.ear === null) { s.ear = p.earT; s.ev = s.h = s.hv = 0; s.x = p.x; s.cr = p.crouch; s.re = p.reach; s.tb = p.tb; s.tc = p.tc; s.ty = p.ty; s.bob = p.bob; s.t = now; s.v = 0; return s; } s.t = now; if (dt === 0) return s; dt = Math.min(dt, .05);
  const v = (p.x - s.x) / dt * p.dir, acc = cl((v - s.v) / dt / 900, -1, 1), db = (p.bob - s.bob) / dt; s.x = p.x; s.v = cl(v, -400, 400); s.bob = p.bob;
  for (let k = 0; k < 2; k++) { const q = dt / 2; s.ev += ((p.earT + cl(-s.v * .1, -14, 10) - s.ear) * 150 - s.ev * 11 + db * 5) * q; s.ear += s.ev * q; s.hv += ((0 - s.h) * 190 - s.hv * 13 - db * 5.5 - acc * 60) * q; s.h += s.hv * q; }
  s.cr += (p.crouch - s.cr) * Math.min(1, dt * 9); s.lean += (cl(s.v / 130, -.6, 1) - s.lean) * Math.min(1, dt * 5); s.h = cl(s.h, -7, 7);
  const q = Math.min(1, dt * 9); s.re += (p.reach - s.re) * q; s.tb += (p.tb - s.tb) * q; s.tc += (p.tc - s.tc) * q; s.ty += (p.ty - s.ty) * q; return s;
}
function drawTail(g, C, T_, x, y, base, curl, wag, ph, k) {
  const R0 = [3.6, 5, 6.2, 6.8, 6.2, 4.4, 1.6], P = [[x, y]]; let a = base; const st = 5.4 * k; for (let i = 0; i < 6; i++) { a += curl + wag * Math.sin(ph - i * .75) * (.35 + i * .16); P.push([P[i][0] + Math.cos(a) * st, P[i][1] + Math.sin(a) * st]); }
  const A = [], B = []; for (let i = 0; i < 7; i++) { const p = P[i], n = P[Math.min(6, i + 1)], o = P[Math.max(0, i - 1)], tx = n[0] - o[0], ty = n[1] - o[1], m = Math.hypot(tx, ty) || 1, r = R0[i] * k; A.push([p[0] - ty / m * r, p[1] + tx / m * r]); B.unshift([p[0] + ty / m * r, p[1] - tx / m * r]); }
  const S = paint(g, blob([...A, ...B]), T_ ? C.dk2 : C.white, C.line); cut(g, S, g => { if (T_) { const Q = [...P.slice(2).map((p, i) => [p[0], p[1]])]; ln(g, Q.flat(), 9.5 * k, C.dk); } else ln(g, [P[0][0], P[0][1], P[1][0], P[1][1], P[2][0], P[2][1]], 9, C.base); });
}
function mouthLine(g, c, m, x, y) {
  if (m === 'smile') cv(g, x, y - 1.2, x - 2, y + 2.4, x - 7.4, y + 2.8, x - 11, y - 1.4, 1.4, c);
  else if (m === 'sad') cv(g, x - .4, y + .4, x - 3, y - 1.4, x - 6.4, y - .8, x - 9, y + 2.4, 1.4, c);
  else if (m === 'wavy') { cv(g, x, y - .4, x - 1.4, y + 1.8, x - 2.6, y - 1.6, x - 4.4, y + .4, 1.4, c); cv(g, x - 4.4, y + .4, x - 6.2, y + 2.2, x - 7, y - .6, x - 9.2, y + 1.6, 1.4, c); }
  else cv(g, x, y - .4, x - 2.4, y + 1.4, x - 6, y + 1.4, x - 9.4, y + .4, 1.4, c);
}
function dogHead(g, C, who, p) { // 원점은 목, 오른쪽을 본다
  const ear = p.ear, T = who === 'tori', K = C.line;
  // 먼 귀
  if (T) leafEar(g, 14, -24 - (ear > 1.4 ? 2 : 0), p.earA * .8 + 8, 17, 8, C.earD, C.earD, K); else at(g, 14, -22, p.earFar || 0, g => { pa(g, 'M-6 6 C-6 -5 1 -10.6 8 -10 C14 -9.4 16.6 -4 15.6 1.6 C10 2 6 1 1 7 Z', C.earD, K); });
  // 머리통: 둥근 이마, 짧은 주둥이
  const sk = T
    ? 'M-7 0 C-11 -9 -9 -21 0 -26 C8 -30.4 19 -29 23.4 -21.6 C25 -18.6 26.4 -17 29 -16 C33.8 -14.2 36.4 -11.4 36.2 -7.6 C36 -3.4 32.4 -1.2 28 -.2 C24 .8 22 3.4 17 5.6 C8 9.4 -3 9 -7 0 Z'
    : 'M-5 -1 C-9 -9 -7 -21 1.4 -25.6 C9 -29.6 19 -28 23 -21 C25 -17.6 28 -15.8 31.6 -14.6 C36.4 -12.8 38.4 -10.4 38.2 -7 C38 -3.2 34.4 -1.2 29.4 -.4 C25 .4 22 2.8 17 4.8 C9 7.8 -1.4 7.4 -5 -1 Z', S = pa(g, sk, C.base, K);
  cut(g, S, g => {
    pa(g, 'M-14 -12 C-6 -3 4 3 18 2 L16 12 L-14 12 Z', C.sh); // 볼 그늘
    if (T) {
      pa(g, 'M5 -31 C13 -31 19.4 -27 21.8 -19.6 C19 -19 16.4 -20.6 14.4 -22.8 C12 -25.4 8 -27 4 -27.6 Z', C.dk);
      el(g, 16, -9.6, 8.4, 6.8, C.cream);
      pa(g, 'M21.4 -21.6 C22.6 -17 22.4 -12.6 21.8 -9.6 C19 -6.4 16.6 -3.4 17.6 1 C23 3.6 40 3 41 -8 C40 -16 29 -20 21.4 -21.6 Z', C.mask);
      pa(g, 'M24.8 -15.2 C27.6 -14.8 31 -13.6 33 -12 C29.6 -11.8 26.2 -12.6 24.8 -15.2 Z', C.maskL);
      pa(g, 'M17 .4 C22 1.4 29 .6 35 -3 C35 2 27 8 15 7.4 Z', C.white);
    } else pa(g, 'M8 -31 C14 -29 19.6 -26 22 -19.6 C26 -16 42 -14 43 -7 C41 4 22 9 13 6.6 C14.6 1.6 17 -3 19 -7 C19.4 -13 16.6 -21 8 -26 Z', C.white);
  });
  rim(g, S, sk, '#fff3d28a', .8, 1.8);
  const nx = T ? 34.6 : 36.6;
  el(g, nx, -10, 3.8, 3.2, C.nose); el(g, nx - .6, -11.2, 1.4, .8, '#ffffff90');
  mouthLine(g, C.mouth, p.mouth, T ? 33.2 : 35, T ? -2.6 : -3.2);
  // 눈
  const lk = p.look || 0, up = p.up || 0, ex = T ? 16.4 : 18, ey = -14, eK = '#1b1112';
  if (p.eye === 'happy') cv(g, ex - 3.6, ey + 1.2, ex - 2, ey - 3, ex + 2, ey - 3, ex + 3.6, ey + 1.2, 1.8, eK);
  else if (p.eye === 'closed') cv(g, ex - 3.6, ey - .6, ex - 2, ey + 2.2, ex + 2, ey + 2.2, ex + 3.6, ey - .6, 1.7, eK);
  else {
    const k = (p.eye === 'wide' ? 1.22 : 1) * (T ? 1.1 : .96), fr = p.eye === 'wide' || p.eye === 'fear';
    if (fr) { // 겁먹은 눈: 크고 까맣고, 뒤쪽에 흰자가 살짝, 반짝임이 흔들린다
      const q = p.jit || 0; el(g, ex, ey, 4.4 * k, 5 * k, eK); pa(g, `M${ex - 3.8 * k} ${ey - 1.6 * k} C${ex - 4.4 * k} ${ey + 1.6 * k} ${ex - 2.8 * k} ${ey + 4 * k} ${ex - .6 * k} ${ey + 4.4 * k} C${ex - 2.4 * k} ${ey + 2.4 * k} ${ex - 2.9 * k} ${ey + .6 * k} ${ex - 3.8 * k} ${ey - 1.6 * k} Z`, '#fff6ee');
      el(g, ex + .9, ey + 1.9, 2 * k, 1.5 * k, '#8d5229'); el(g, ex - .4 + q * .4 + lk * .6, ey - 1.9 - up * .3, 1.8 * k, 1.8 * k, '#fff'); el(g, ex + 1.9 - q * .4, ey + 1.6, 1, 1, '#fff'); el(g, ex - 1 + q * .3, ey + 1.4, .7, .7, '#fff'); }
    else { el(g, ex, ey, 3.9 * k, 4.5 * k, eK); el(g, ex + .4 + lk * .5, ey + 1.6 - up * .4, 2 * k, 1.5 * k, '#8d5229'); el(g, ex - .9 + lk * .7, ey - 1.6 - up * .3, 1.5 * k, 1.6 * k, '#fff'); el(g, ex + 1.5 + lk * .5, ey + 1.6 - up * .3, .8, .8, '#fff'); }
    if (p.eye === 'sad') { el(g, ex, ey + 3.8, 3.3, 1.4, '#9fd0ff'); el(g, ex - 1, ey + 3.5, .8, .5, '#fff'); }
  }
  if (C.brow) at(g, ex + 1.4, -21.6 - (p.brow || 0), -.62 + (p.browT || 0), g => el(g, 0, 0, 3.4, 1.9, C.brow));
  // 가까운 귀
  if (T) leafEar(g, 2.5, -23.5 - (ear > 1.4 ? 3 : 0), p.earA, 27, 11.5, C.ear, C.earD, K);
  else at(g, 3, -23, p.earA * Math.PI / 180, g => {
    pa(g, 'M-8 6 C-12 -5 -13 -17 -8 -21.4 C-3 -24 6 -14 9 0 C6 5 -2 8 -8 6 Z', C.ear, K);
    pa(g, 'M-4.6 3 C-8 -5 -8.8 -13 -6.4 -16.4 C-2 -15.4 3 -8 4.4 0 C2 3 -2 4.4 -4.6 3 Z', C.inner);
    pa(g, 'M-9 7 C-4 9 5 7 9.4 1 C6 6 -2 5 -7 2 Z', C.ear);
  });
  if (p.beret) at(g, 8, -27.6, -.1, g => {
    const P = pa(g, 'M-16 4 C-19 -5 -8 -14 5 -14 C17 -14 23 -5.6 19 3 C11 8 -8 8.6 -16 4 Z', '#262b45', '#10121f'); cut(g, P, g => { pa(g, 'M-18 0 C-14 -10 -6 -14 4 -14.6 C-4 -11 -9 -6 -10 1 Z', '#465079'); pa(g, 'M-18 2 C-6 7 10 6 21 1 L20 10 L-18 10 Z', '#171a2c'); });
    el(g, 5, -15, 1.6, 1.8, '#262b45', 0, '#10121f');
  });
}
function frontFace(g, x, y, s, near, sn) { // 카메라에 코를 들이댄 토리. 가까울수록 코만 커진다
  const C = COAT.tori, K = C.line, z = 1 + near * .3; at(g, x, y, Math.sin(sn * .6) * .03, g => {
    for (const q of [-1, 1]) at(g, q * 21, -19, 0, g => { const P = pa(g, 'M-4 6 C-6 -6 2 -12 11 -10 C21 -7 24 6 21 18 C19 23 14 21 11 15 C7 8 3 6 -4 6 Z', C.ear, K); cut(g, P, g => pa(g, 'M8 -14 C14 -2 14 10 10 26 L30 26 L30 -14 Z', C.earD)); }, q, 1);
    const H = pa(g, 'M-29 0 C-31 -20 -17 -30 0 -30 C17 -30 31 -20 29 0 C28 15 17 24 0 24 C-17 24 -28 15 -29 0 Z', C.base, K); cut(g, H, g => { pa(g, 'M-34 6 C-16 20 16 20 34 6 L34 30 L-34 30 Z', C.sh); pa(g, 'M-6 -32 C-4 -20 -4 -14 -5 -8 L5 -8 C4 -14 4 -20 6 -32 Z', C.dk); for (const q of [-1, 1]) el(g, q * 15, -4, 10, 9, C.cream); });
    at(g, 0, 9 + near * 4, 0, g => { pa(g, 'M-15 0 C-16 -13 -8 -17 0 -17 C8 -17 16 -13 15 0 C15 10 9 13 0 13 C-9 13 -15 10 -15 0 Z', C.mask, K); pa(g, 'M-8 11 C-4 16 4 16 8 11 C5 9 -5 9 -8 11 Z', C.white); el(g, 0, -10, 6, 2.2, C.maskL); cv(g, 0, 0, 0, 4, 0, 5, 0, 6, 1.4, C.mouth); cv(g, 0, 6, -2, 9, -6, 9, -8, 6.4, 1.4, C.mouth); cv(g, 0, 6, 2, 9, 6, 9, 8, 6.4, 1.4, C.mouth);
      const w = 1 + Math.sin(sn * 2) * .07; el(g, 0, -4, 8.4 * w, 6.2, C.nose, 0, '!#4a3d42'); el(g, -3.4 * w, -2.6, 1.9, 1.5, '#4a3d42'); el(g, 3.4 * w, -2.6, 1.9, 1.5, '#4a3d42'); el(g, -2.4, -7.4, 2.8, 1.2, '#ffffffa0'); }, z, z);
    for (const q of [-1, 1]) { at(g, q * 13.6, -17, q * .5, g => el(g, 0, 0, 3.6, 2.1, C.brow)); const lx = -q * near * 1.5; el(g, q * 15.6, -7, 5.2, 5.9, '#1b1112'); el(g, q * 15.6 + .6 + lx, -4.4, 2.7, 2, '#8d5229'); el(g, q * 15.6 - 1.4 + lx, -9.4, 1.9, 2.1, '#fff'); el(g, q * 15.6 + 1.8 + lx, -4.2, 1, 1, '#fff'); }
  }, s, s);
}
function frontDog(g, x, y, s, near, sn, turn = 1) { // 정면을 보고 선 토리. 얼굴만 떠 있지 않게 몸이 늘 함께 커진다. (x, y)는 얼굴 가운데
  const C = COAT.tori, K = C.line, w = Math.sin(sn * 1.4) * 7; at(g, x, y, 0, g => {
    ln(g, [16, 50, 30 + w * .5, 42, 37 + w, 26], 10, C.dk2, K); ln(g, [30 + w * .5, 42, 37 + w, 26], 7, C.dk);
    for (const q of [-1, 1]) { el(g, q * 21, 53, 12.6, 14, q > 0 ? C.sh : C.base, 0, K); el(g, q * 25, 66, 8.4, 4.6, q > 0 ? C.whiteS : C.white, 0, K); }
    const d = 'M-19 8 C-29 24 -31 46 -23 62 C-12 67 12 67 23 62 C31 46 29 24 19 8 Z', B = pa(g, d, C.base, K); cut(g, B, g => { pa(g, 'M8 0 C20 20 22 44 14 70 L40 70 L40 0 Z', C.sh); pa(g, 'M-36 6 C-24 14 -23 32 -27 50 L-40 50 Z', C.dk2); pa(g, 'M36 6 C24 14 23 32 27 50 L40 50 Z', C.dk); pa(g, 'M-12 8 C-17 26 -13 44 0 51 C13 44 17 26 12 8 Z', C.white); pa(g, 'M4 8 C8 26 6 42 0 51 C13 44 17 26 12 8 Z', C.whiteS); });
    for (const q of [-1, 1]) { ln(g, [q * 9.4, 45, q * 9.8, 62], 12.4, C.base, K); el(g, q * 9.8, 65.6, 8.2, 5, C.white, 0, K); el(g, q * 9.4, 46, 6, 6, C.base); for (const z of [-2.4, 2.4]) ln(g, [q * 9.8 + z, 65.4, q * 9.8 + z, 68], 1, soft(C.white, '#000')); }
  }, s * mix(.72, 1, turn), s);
  frontFace(g, x, y, s, near, sn);
}
function drawDog(g, who, o = {}) {
  const p = Object.assign({ id: who, x: 0, y: 0, dir: 1, crouch: 0, ph: 0, amp: 0, head: 0, nose: 0, ear: 1, tail: .5, wag: 0, eye: 'open', mouth: 'calm', wear: '', beret: false, shake: 0, paw: 0, s: 1, sit: 0, bow: 0, run: 0, arch: 0, tilt: 0, lie: 0, sq: 0, reach: 0, earDeg: null }, o), C = COAT[who], D = DOG[who], T_ = who === 'tori', K = C.line, S = Math.sin, now = typeof T === 'number' ? T : 0;
  p.earT = p.earDeg != null ? p.earDeg : T_ ? (p.ear < 0 ? 166 : p.ear > 1.4 ? 84 : 116) : (p.ear < 0 ? -62 : p.ear > 1.4 ? 6 : -7);
  const tuck = p.tail < 0; p.tb = tuck ? 1.9 : T_ ? mix(2.75, 4.35, p.tail) : mix(3.3, 4.1, p.tail); p.tc = tuck ? -.34 : T_ ? mix(.1, .24, p.tail) : mix(.2, .5, p.tail); p.ty = tuck ? 9 : 0;
  const run = p.run, step2 = p.amp * (1 - run), breathe = S(now * (p.crouch > .5 ? 7 : 2.6)) * .5; p.bob = -Math.abs(S(p.ph)) * 2.4 * step2 - Math.max(0, S(p.ph * 1)) * 8 * run;
  const Z = p.still ? { ear: p.earT, h: 0, cr: p.crouch, lean: 0, re: p.reach, tb: p.tb, tc: p.tc, ty: p.ty } : spring(p.id, p), cr = Z.cr, re = Z.re; p.earA = Z.ear; p.earFar = (Z.ear + 7) * D2R * .5;
  // 등뼈: 엉덩이, 가운데, 가슴
  const gal = run * S(p.ph), low = cr * 7 + p.lie * (T_ ? 9.5 : 18), roll = S(p.ph * 2 + .6) * 1.3 * step2, sx = 1 + run * S(p.ph + 1.2) * .13 + p.sq * .1;
  const R = [-D.len * sx + 1 - p.sit * -3, -D.h + low + p.bob + roll + p.sit * 11 - p.bow * 5 + gal * 3.4], Q = [D.len * .84 * sx + re * 2, -D.h - 1 + low + p.bob - roll - p.sit * 4.5 + p.bow * 12 - gal * 3.4 + re * .8];
  const M = [(R[0] + Q[0]) / 2, (R[1] + Q[1]) / 2 + (T_ ? 1.4 : .6) - cr * 4.4 - p.arch * 7 + breathe * .5 + run * S(p.ph + 2.4) * 5.5], ct = [2 * M[0] - (R[0] + Q[0]) / 2, 2 * M[1] - (R[1] + Q[1]) / 2];
  const at_ = u => { const v = 1 - u, x = v * v * R[0] + 2 * v * u * ct[0] + u * u * Q[0], y = v * v * R[1] + 2 * v * u * ct[1] + u * u * Q[1], tx = 2 * v * (ct[0] - R[0]) + 2 * u * (Q[0] - ct[0]), ty = 2 * v * (ct[1] - R[1]) + 2 * u * (Q[1] - ct[1]), m = Math.hypot(tx, ty) || 1; return [x, y, ty / m, -tx / m]; };
  const rad_ = u => (u < .5 ? mix(D.r0, D.r1, u * 2) : mix(D.r1, D.r2, u * 2 - 1)) * (1 - p.sq * .06) + breathe * .35, off = (u, k) => { const a = at_(u), r = rad_(u) * (k < 0 ? D.bot : 1); return [a[0] + a[2] * r * k, a[1] + a[3] * r * k]; };
  g.save(); g.translate(p.x + p.shake, p.y); g.scale(p.dir * p.s, p.s); if (!p.noShadow) el(g, 0, .6, 33 - (p.bob < -3 ? 5 : 0), 3, '#2a183038'); if (p.tilt) g.rotate(p.tilt);
  // 발
  const F = (q, b, k = 1) => { const f = p.ph + q; return run > .5 ? [b + Math.cos(f) * 14, -Math.max(0, S(f)) * 9 + Math.min(0, p.bob * .55), Math.max(0, S(f))] : [b + Math.cos(f) * 7.4 * step2 * k, -Math.max(0, S(f)) * 5.4 * step2, Math.max(0, S(f)) * step2]; };
  const bx = -21 + cr * 4 + p.sit * 9 - re * 1, fx = 15 - cr + p.bow * 9 + re * 3.4, rr = run > .5, WR = WEAR[p.wear] || null, st1 = WR && WR.legs ? WR : null, hb = off(.1, -.42), hf = off(.93, -.45), fB = F(rr ? .5 : Math.PI, bx + 9), fF = F(rr ? Math.PI + .5 : 0, fx + 7.6), nB = F(0, bx), nF = p.paw ? [fx + 8 * p.paw, -8 * p.paw + S(now * 9) * .8, p.paw] : F(Math.PI, fx);
  if (!p.lie) { legIK(g, C, hb[0] + 5, hb[1] + 1, fB[0], fB[1], true, true, D, st1, fB[2]); legIK(g, C, hf[0] + 5, hf[1] + 1, fF[0], fF[1], true, false, D, st1, fF[2]); } else { ln(g, [22, -4, 34, -3.6], 6.4, C.far, K); el(g, 38, -3.4, 5, 3.2, C.whiteS, 0, K); }
  // 꼬리
  const tb = off(0, .35); drawTail(g, C, T_, tb[0] - D.r0 * .72, tb[1] + Z.ty, Z.tb - (tuck ? 0 : Z.lean * .33), Z.tc, p.wag * 1.5 + .05 + step2 * .1, now * (p.wag ? 14 : 2.6) + p.ph * .6, D.tail);
  // 몸통
  const top = [], bot = [], NN = 7; for (let i = 0; i <= NN; i++) { top.push(off(i / NN, 1)); bot.unshift(off(i / NN, -1)); }
  const cap = (c, r, a0, a1, n, rb) => { const L = []; for (let i = 1; i < n; i++) { const a = mix(a0, a1, i / n); L.push([c[0] + Math.cos(a) * r, c[1] + S(a) * r * (S(a) > 0 ? rb : 1)]); } return L; }, c0 = at_(0), c1 = at_(1), t0 = Math.atan2(c0[3], c0[2]), t1 = Math.atan2(c1[3], c1[2]);
  const B = paint(g, blob([...top, ...cap(c1, rad_(1), t1, t1 + Math.PI, 5, D.bot), ...bot, ...cap(c0, rad_(0), t0 + Math.PI, t0 + TAU, 5, D.bot)]), C.base, K);
  const band = (k0, k1, u0, u1, c) => { const P = []; for (let i = 0; i <= 8; i++) P.push(off(mix(u0, u1, i / 8), typeof k0 === 'function' ? k0(i / 8) : k0)); for (let i = 8; i >= 0; i--) P.push(off(mix(u0, u1, i / 8), typeof k1 === 'function' ? k1(i / 8) : k1)); paint(g, blob(P), c); };
  cut(g, B, g => {
    band(t => -.12 - t * -.02, -1.6, -.6, 1.5, C.sh);
    if (T_) { band(1.7, t => .16 + Math.sin(t * 9) * .05 + t * .34, -.75, .98, C.dk2); band(1.7, t => .46 + Math.sin(t * 8 + 1) * .06 + t * .3, -.75, .9, C.dk); }
    band(-.74, -1.7, .2, .86, C.cream); const q = at_(1); el(g, q[0] + D.r2 * .78, q[1] + 5, D.r2 * .62, D.r2 * 1.02, C.white, .25);
    if (WR) {
      const c = WR.c, r = rng(5); band(1.7, -1.7, -1, .88, c);
      if (WR.k === 'line') for (let i = -4; i < 7; i++) { const u = i * .142 + .02, a = off(u, 1.3), b = off(u, -1.3); cv(g, a[0], a[1], a[0] - 1.6, mix(a[1], b[1], .3), b[0] - 1.6, mix(a[1], b[1], .7), b[0], b[1], 2.2, WR.l); }
      else if (WR.k === 'dot') for (let i = 0; i < 58; i++) { const a = off(mix(-.4, .84, r()), mix(-.95, .95, r())); el(g, a[0], a[1], 1.7, 1.7, WR.d[r() * 5 | 0]); }
      else if (WR.k === 'knit') { for (const k of [.62, -.22]) { const L = []; for (let i = -7; i < 14; i++) L.push(...off(i * .07, k + (i & 1 ? .2 : -.14))); ln(g, L, 1.9, WR.l); } for (let i = -6; i < 13; i += 2) { const a = off(i * .07, .2); el(g, a[0], a[1], 1.5, 1.5, WR.l); } }
      else if (WR.k === 'star') for (let i = 0; i < 26; i++) { const a = off(mix(-.4, .84, r()), mix(-.9, .95, r())); if (i % 3) el(g, a[0], a[1], .9, .9, '#cdd6ff'); else star(g, a[0], a[1], 3.4, WR.l); }
      else { const a = off(.34, 1.3), b = off(.34, -1.3); cv(g, a[0], a[1], a[0] - 1, mix(a[1], b[1], .3), b[0] - 1, mix(a[1], b[1], .7), b[0], b[1], 1.6, WR.l); band(1.1, .62, -.6, .84, '#ffe88a'); for (const u of [.42, .56]) { const q = off(u, -.1); el(g, q[0], q[1], 1.5, 1.5, '#b06a1a'); } }
      band(-.36, -1.7, -1, .88, '#3a0f3a3a'); const s0 = off(.7, 1), s1 = off(.7, -1); cv(g, s0[0], s0[1], s0[0] + 3, mix(s0[1], s1[1], .3), s1[0] + 3, mix(s0[1], s1[1], .7), s1[0], s1[1], 2.8, '#3a5a92');
    }
  });
  if (p.lie) { const h = off(.08, -.3); el(g, h[0] + 3, -10, 12, 9, st1 ? WR.c : C.base, 0, K); el(g, h[0] + 13, -3.2, 7, 3.4, C.white, 0, K); ln(g, [16, -5.4, 28, -3.8], 7.4, st1 ? WR.c : C.base, K); el(g, 32, -3.6, 5.6, 3.6, C.white, 0, K); }
  else { legIK(g, C, hb[0], hb[1], nB[0], nB[1], false, true, D, st1, nB[2]); legIK(g, C, hf[0], hf[1], nF[0], nF[1], false, false, D, st1, nF[2]); if (!st1) { el(g, hb[0], hb[1] - 1.4, 6.6 * D.w, 6.4, WR ? WR.c : C.base); el(g, hf[0], hf[1] - 2, 5.2 * D.w, 5, WR ? WR.c : C.base); } }
  const hc = T_ ? '#b52a8b' : '#c2dd3a';
  // 목과 머리: 한 박자 늦게 따라온다
  const nk = off(.98, .86), hx = nk[0] + 1 + cr * 2.4 + Z.lean * 3 - p.sit * 2 + re * 5, hy = nk[1] + 2.4 + cr * 2.6 - p.head + Z.h * .8 + re * 1.6, nb = off(.72, .95), nf = [Q[0] + D.r2 * .92, Q[1] + 4], rot = p.nose + Z.h * .012 - Z.lean * .05;
  const NP = paint(g, blob([[nb[0] - 4, nb[1] + 1], [hx - 8, hy - 8], [hx + 2, hy - 10], [hx + 12, hy - 2], [nf[0] + 1, nf[1] - 8], [nf[0] - 1, nf[1] + 2], [nf[0] - 14, nf[1] + 3], [nb[0] + 6, nb[1] + 14]]), C.base, K); cut(g, NP, g => pa(g, `M${nb[0] - 8} ${nb[1] + 10} C${hx} ${hy + 4} ${hx + 8} ${hy + 5} ${hx + 18} ${hy + 3} L${hx + 22} ${hy + 40} L${nb[0] - 8} ${hy + 40} Z`, C.sh));
  paint(g, blob([[hx + 6, hy + 1], [hx + 14, hy - 1], [nf[0] + 1.4, nf[1] - 4], [nf[0], nf[1] + 6], [nf[0] - 6, nf[1] + 10], [nf[0] - 12, nf[1] + 4], [hx + 4, hy + 8]]), C.white);
  if (p.wear) { el(g, off(.8, 1)[0], off(.8, 1)[1] + .6, 5, 2.3, hc, .15, K); cv(g, off(.8, .96)[0], off(.8, .96)[1], hx + 1, hy + 9, hx + 8, hy + 12, nf[0] - 1, nf[1] - 3, 3.2, hc); }
  at(g, hx, hy, rot, g => dogHead(g, C, who, p)); g.restore();
}
