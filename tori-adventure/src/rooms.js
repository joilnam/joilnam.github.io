// ───────── 집 안 ─────────
function sofa(g, x, y) { // 검은 파이핑이 둘러진 흰 소파
  const K = '!#4b4150', c = '#fbf6ef', d = '#e7ddd2';
  el(g, x + 118, y + 1, 130, 4, '#2a183026');
  pa(g, `M${x + 8} ${y - 78} C${x + 8} ${y - 90} ${x + 18} ${y - 92} ${x + 26} ${y - 92} L${x + 212} ${y - 92} C${x + 224} ${y - 92} ${x + 230} ${y - 88} ${x + 230} ${y - 76} L${x + 230} ${y - 20} L${x + 8} ${y - 20} Z`, d, K, 1.6);
  at(g, x + 60, y - 68, -.2, g => { pa(g, 'M-24 -24 C-10 -27 10 -27 24 -24 C27 -8 27 8 24 24 C10 27 -10 27 -24 24 C-27 8 -27 -8 -24 -24 Z', '#fffdf8', K, 1.3); for (const [a, b] of [[-14, -13], [5, -15], [17, -3], [-5, 2], [-17, 10], [10, 13]]) { for (let i = 0; i < 5; i++) el(g, a + Math.cos(i * TAU / 5) * 2.8, b + Math.sin(i * TAU / 5) * 2.8, 2.1, 2.1, '#3a3240'); el(g, a, b, 1.4, 1.4, '#fffdf8'); } });
  at(g, x + 182, y - 66, .14, g => { pa(g, 'M-23 -23 C-10 -26 10 -26 23 -23 C26 -8 26 8 23 23 C10 26 -10 26 -23 23 C-26 8 -26 -8 -23 -23 Z', '#fffdf8', K, 1.3); for (let i = -2; i < 3; i++) { ln(g, [i * 9, -21, i * 9, 21], 1.2, '#4a7bc4'); const q = (i & 1) ? 4 : -9; el(g, i * 9 - 2.6, q, 2.4, 1.5, '#4a7bc4', .5); el(g, i * 9 + 2.6, q, 2.4, 1.5, '#4a7bc4', -.5); } });
  box(g, x + 18, y - 50, 202, 44, c, K, 1.6); ln(g, [x + 18, y - 28, x + 220, y - 28], 1, '#4b4150'); g.fillStyle = d; g.fillRect(x + 20, y - 14, 200, 8);
  const B = pa(g, `M${x + 100} ${y - 54} C${x + 124} ${y - 57} ${x + 160} ${y - 57} ${x + 206} ${y - 53} L${x + 204} ${y - 27} C${x + 190} ${y - 22} ${x + 176} ${y - 30} ${x + 160} ${y - 24} C${x + 142} ${y - 19} ${x + 120} ${y - 29} ${x + 102} ${y - 24} Z`, '#a6dab7', K, 1.3); cut(g, B, g => pa(g, `M${x + 96} ${y - 38} C${x + 130} ${y - 34} ${x + 170} ${y - 40} ${x + 210} ${y - 34} L${x + 210} ${y - 16} L${x + 96} ${y - 16} Z`, '#7fbd96'));
  for (const a of [0, 208]) { const A = pa(g, `M${x + a} ${y - 2} L${x + a} ${y - 62} C${x + a} ${y - 70} ${x + a + 4} ${y - 71} ${x + a + 14} ${y - 71} C${x + a + 25} ${y - 71} ${x + a + 28} ${y - 69} ${x + a + 28} ${y - 62} L${x + a + 28} ${y - 2} Z`, c, K, 1.6); cut(g, A, g => { g.fillStyle = d; g.fillRect(x + a + 19, y - 72, 10, 72); }); }
}
function walls(W, H, fy, wall, wallS, line) {
  const g = mk(W, H);
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  g.fillStyle = wallS; for (let x = 0; x < W; x += 34) g.fillRect(x, 0, 14, fy - 26);
  g.fillStyle = '#d9a566'; g.fillRect(0, fy - 26, W, H);
  for (let j = 0, y = fy - 26; y < H; j++) { const h = 8 + j * 4; if (j & 1) { g.fillStyle = '#cf985a'; g.fillRect(0, y, W, h); } g.fillStyle = '#a8713c'; g.fillRect(0, y | 0, W, 1.2); for (let x = (j * 57) % 90 - 90; x < W; x += 96 + (j % 3) * 22) g.fillRect(x | 0, y | 0, 1.2, h); y += h; }
  box(g, -4, fy - 37, W + 8, 11, '#fffaf3', line, 1.6);
  return g;
}
function windowDay(g, x, y, w, h, night) {
  const K = '#6a5048'; box(g, x - 6, y - 6, w + 12, h + 12, '#fffaf3', K, 2);
  const P = new Path2D(`M${x} ${y} h${w} v${h} h${-w} Z`);
  cut(g, P, g => {
    g.fillStyle = night ? '#2a2f5a' : '#aee0f4'; g.fillRect(x, y, w, h);
    if (!night) { for (const [a, b, s] of [[.28, .3, 1], [.8, .2, .7]]) { el(g, x + w * a, y + h * b, 13 * s, 5 * s, '#fff'); el(g, x + w * a + 7 * s, y + h * b - 4 * s, 8 * s, 6 * s, '#fff'); el(g, x + w * a - 5 * s, y + h * b - 2 * s, 7 * s, 5 * s, '#fff'); } }
    for (const [a, b, r, c] of [[.12, .86, 18, '#f0a93e'], [.42, .96, 20, '#e8743b'], [.74, .84, 20, '#d9483b'], [1, .94, 18, '#f0a93e']]) el(g, x + w * a, y + h * b, r, r * .8, night ? '#1c2044' : c, 0, night ? '#141736' : '#a5382c');
  });
  pa(g, `M${x} ${y} h${w} v${h} h${-w} Z`, null, K, 1.6); box(g, x + w / 2 - 2, y, 4, h, '#fffaf3', K, 1.2);
}
function livingRoom(W, H, fy, night) {
  const g = walls(W, H, fy, '#eee4dc', '#e8dcd3', '#6a5048'), base = fy - 27;
  windowDay(g, 74, base - 150, 108, 104, night);
  for (const [x, f] of [[56, 1], [200, -1]]) at(g, x, base - 168, 0, g => { const C = pa(g, 'M-12 0 L16 0 C14 40 18 80 12 142 L-10 142 C-14 96 -8 40 -12 0 Z', '#ffe9c9', '#6a5048', 2.2); cut(g, C, g => { pa(g, 'M-6 0 L0 0 L-2 150 L-8 150 Z', '#f2d1a3'); pa(g, 'M7 0 L12 0 L10 150 L4 150 Z', '#f2d1a3'); }); }, f);
  ln(g, [36, base - 169, 220, base - 169], 3.4, '#b98a62', '#6a5048');
  if (!night) pa(g, `M100 ${fy - 26} L190 ${fy - 26} L226 ${H} L108 ${H} Z`, '#ffedb040');
  for (const [x, len, c] of [[290, 60, '#ffb05e'], [780, 74, '#a6dab7']]) { ln(g, [x, 0, x, Math.max(20, base - 262 + len)], 1.6, '#6a5048'); const y = Math.max(24, base - 262 + len); pa(g, `M${x - 26} ${y + 22} C${x - 24} ${y} ${x + 24} ${y} ${x + 26} ${y + 22} Z`, c, '#000'); el(g, x, y + 23, 9, 4, night ? '#6b6a86' : '#fff6cf'); }
  box(g, 470, base - 186, 150, 7, '#b98a62', '#000'); for (const [x, w, h, c] of [[478, 9, 32, '#d9483b'], [488, 7, 28, '#6d86c9'], [496, 10, 35, '#f3c044'], [507, 7, 30, '#5fae7a'], [515, 9, 26, '#f27aa4']]) box(g, x, base - 186 - h, w, h, c, '#000'); box(g, 548, base - 204, 20, 18, '#e8743b', '#000'); for (const [a, b, r] of [[-7, -30, -.6], [0, -36, 0], [8, -30, .6], [-3, -26, -.2]]) el(g, 558 + a, base - 174 + b - 8, 4.6, 12, '#6fae62', r, '#000'); el(g, 598, base - 197, 11, 10, '#bfe3ff', 0, '#000');
  box(g, 868, base - 188, 62, 74, '#fffaf3', '#000'); g.fillStyle = '#d9483b'; g.fillRect(868, base - 188, 62, 14); g.fillStyle = '#c9bfb8'; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) g.fillRect(873 + i * 9, base - 166 + j * 12, 5, 5); g.fillStyle = '#f27aa4'; g.fillRect(873 + 27, base - 142, 6, 6);
  box(g, 318, base - 144, 76, 54, '#2f2733', '#1c1820', 2); g.fillStyle = '#e9e6e4'; g.fillRect(323, base - 139, 66, 44); el(g, 344, base - 113, 13, 7, '#8b8790'); el(g, 368, base - 109, 18, 9, '#a9a5ac'); g.fillStyle = '#c4c0c4'; g.fillRect(323, base - 109, 66, 14); el(g, 374, base - 128, 4.4, 4.4, '#ffffff');
  return g;
}
// ───────── 현관과 복도 ─────────
function entrance(W, H, fy) {
  const g = walls(W, H, fy, '#eee4dc', '#e8dcd3', '#6a5048'), b = fy - 26;
  g.fillStyle = '#c9c2bd'; g.fillRect(250, fy - 26, W, H); g.fillStyle = '#b7aea8'; for (let j = 0; j < 5; j++) g.fillRect(250, fy - 26 + j * 17, W, 1.4); for (let x = 250; x < W; x += 58) g.fillRect(x, fy - 26, 1.4, H); g.fillStyle = '#a99e97'; g.fillRect(246, fy - 26, 5, H);
  box(g, 70, b - 118, 104, 118, '#fffaf3', '#000', 1.6); for (let i = 0; i < 2; i++) { box(g, 74 + i * 50, b - 114, 46, 110, '#f6ecdf', '#000'); el(g, i ? 130 : 114, b - 60, 2.2, 2.2, '#b98a62'); }
  box(g, 92, b - 140, 24, 22, '#8fd3a8', '#000'); for (const [x, y, r] of [[96, -150, -.5], [104, -156, 0], [112, -150, .5]]) el(g, x, b + y, 5, 12, '#5fae7a', r, '#000'); el(g, 150, b - 124, 13, 6, '#ffd34d', 0, '#000');
  box(g, 196, b - 150, 36, 100, '#d9eef4', '!#b98a62', 4); pa(g, `M200 ${b - 146} L216 ${b - 146} L202 ${b - 100} Z`, '#ffffff90');
  for (const [x, c] of [[268, '#ff8fb0'], [292, '#6d86c9']]) { pa(g, `M${x} ${fy - 14} C${x} ${fy - 22} ${x + 10} ${fy - 23} ${x + 18} ${fy - 16} L${x + 18} ${fy - 14} Z`, c, '#000'); }
  return g;
}
function corridor(W, H, fy) {
  const g = mk(W, H), b = fy - 26;
  g.fillStyle = '#e4eedd'; g.fillRect(0, 0, W, H); g.fillStyle = '#c2d6bf'; g.fillRect(0, b - 74, W, 80); g.fillStyle = '#a9c0a7'; g.fillRect(0, b - 76, W, 4);
  g.fillStyle = '#c4c9d3'; g.fillRect(0, b, W, H); g.fillStyle = '#b2b8c5'; for (let j = 0, y = b; y < H; j++, y += 10 + j * 4) g.fillRect(0, y, W, 1.4); for (let x = -40; x < W; x += 74) pa(g, `M${x} ${b} L${x + 1.6} ${b} L${x - 40} ${H} L${x - 43} ${H} Z`, '#b2b8c5');
  g.fillStyle = '#f7fbf3'; g.fillRect(0, b - 7, W, 7);
  for (const [x, n, c] of [[110, '우리집', '#5f7c8f'], [430, '옆집', '#8f6f5f']]) {
    box(g, x - 48, b - 186, 96, 186, '#b7a99c', '#000'); box(g, x - 40, b - 178, 80, 178, c, '#000'); g.fillStyle = '#00000018'; g.fillRect(x + 18, b - 178, 22, 178); box(g, x - 24, b - 160, 48, 50, '#ffffff22', null); box(g, x - 24, b - 94, 48, 74, '#ffffff22', null); box(g, x + 25, b - 100, 8, 24, '#2d3044', '#000'); el(g, x + 29, b - 93, 1.6, 1.6, '#7fe0a0');
    ptxt(g, n, x, b - 194, '#6f7d6c', 1);
  }
  at(g, 430, b - 118, 0, g => { for (let i = 0; i < 12; i++) el(g, Math.cos(i / 12 * TAU) * 15, Math.sin(i / 12 * TAU) * 15, 5.4, 5.4, i % 2 ? '#5fae7a' : '#7cc494', 0, '#000'); for (const i of [1, 4, 7, 10]) el(g, Math.cos(i / 12 * TAU) * 15, Math.sin(i / 12 * TAU) * 15, 2.4, 2.4, '#e8463f'); });
  box(g, 262, b - 44, 18, 44, '#e8463f', '#000'); box(g, 266, b - 52, 10, 9, '#3a3f55', '#000'); g.fillStyle = '#fff6ea'; g.fillRect(264, b - 30, 14, 12);
  ln(g, [545, b, 545, b - 20], 3, '#8f97aa'); box(g, 530, b - 34, 30, 34, '#8f97aa', '#000'); ln(g, [540, b - 32, 534, b - 78], 3, '#e8743b', '#000'); ln(g, [550, b - 32, 555, b - 84], 3, '#5d6fb0', '#000');
  return g;
}
// ───────── 바깥 ─────────
function tree(g, x, y, s, cs, trunk = '#6b4636') {
  ln(g, [x, y, x - 2 * s, y - 46 * s, x + 2 * s, y - 80 * s], 9 * s, trunk, '#000'); ln(g, [x - 1, y - 44 * s, x - 22 * s, y - 74 * s], 5 * s, trunk); ln(g, [x, y - 52 * s, x + 24 * s, y - 82 * s], 5 * s, trunk);
  const B = [[-30, -88, 24], [28, -92, 26], [0, -112, 30], [-22, -118, 20], [24, -122, 20], [0, -84, 24]];
  for (const [a, b, r] of B) el(g, x + a * s, y + b * s, r * s, r * .86 * s, cs[0], 0, '#000'); for (const [a, b, r] of B) el(g, x + (a - 3) * s, y + (b - 4) * s, r * .84 * s, r * .66 * s, cs[1]); for (const [a, b, r] of [[-28, -98, 10], [18, -106, 12], [-6, -124, 12], [30, -126, 7]]) el(g, x + a * s, y + b * s, r * s, r * .7 * s, cs[2]);
}
const RED = ['#c93a34', '#e2524a', '#f27c66'], ORG = ['#d9692c', '#f08a3e', '#ffb05e'], YEL = ['#dba02a', '#f3c044', '#ffdd7a'], GRN = ['#6f9f54', '#8cbb67', '#aed58a'];
function sky(W, H, a, b, clouds) { const g = mk(W, H); g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; g.fillRect(0, H * .42, W, H); for (const [x, y, s] of clouds || []) { el(g, x * W, y * H, 30 * s, 9 * s, '#fff'); el(g, x * W + 12 * s, y * H - 8 * s, 18 * s, 12 * s, '#fff'); el(g, x * W - 12 * s, y * H - 4 * s, 14 * s, 9 * s, '#fff'); } return g; }
function apts(W, H, fy, c, c2, win) {
  const g = mk(W, H), r = rng(8), b = fy - 26; let x = -20;
  while (x < W) { const w = 74 + r() * 50, h = 110 + r() * 90; g.fillStyle = c; g.fillRect(x, b - h, w, h); g.fillStyle = c2; g.fillRect(x + w * .74, b - h, w * .26, h); g.fillStyle = win; for (let j = 12; j < h - 10; j += 18) for (let i = 8; i < w * .7 - 8; i += 15) g.fillRect(x + i, b - h + j, 8, 9); x += w + 12 + r() * 44; }
  return g;
}
function hedge(g, x0, x1, y, h) { for (let x = x0; x < x1; x += 15) el(g, x + 7, y - h * .55, 13, h * .56, '#5f8f4c', 0, '#000'); for (let x = x0; x < x1; x += 15) el(g, x + 5, y - h * .7, 10, h * .34, '#7fb062'); const r = rng(x0 | 0); for (let x = x0; x < x1; x += 9) el(g, x + r() * 9, y - r() * h * .9, 2.6, 1.6, r() < .4 ? '#e8743b' : '#a8d184', r() * 3); }
function leaves(g, n, x0, x1, y0, y1, seed) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = mix(x0, x1, r()), y = mix(y0, y1, r()); el(g, x, y, 3.6 + r() * 2, 1.9 + r(), ['#e2524a', '#f08a3e', '#f3c044', '#c96a3a', '#b9543a'][r() * 5 | 0], r() * 3); } }
function street(W, H, fy) {
  const g = mk(W, H), b = fy - 26;
  hedge(g, -10, 860, b + 2, 40); hedge(g, 1130, W, b + 2, 40);
  for (const [x, c] of [[60, ORG], [250, YEL], [520, RED], [760, ORG], [1180, YEL], [1420, RED], [1610, ORG]]) tree(g, x, b + 2, 1.05, c);
  // 벽돌길과 잔디
  g.fillStyle = '#c9b06a'; g.fillRect(0, b, W, 18); g.fillStyle = '#b89b55'; for (let x = 0; x < W; x += 7) g.fillRect(x, b + 4 + (x * 7 % 9), 3, 1.4);
  g.fillStyle = '#d6d6d9'; g.fillRect(0, b + 16, W, 6); g.fillStyle = '#e39a80'; g.fillRect(0, b + 22, W, H);
  for (let j = 0, y = b + 22; y < H; j++) { const h = 8 + j * 1.6; g.fillStyle = '#c97b62'; g.fillRect(0, y, W, 1.3); for (let x = (j & 1) * 17; x < W; x += 34) { g.fillStyle = '#c97b62'; g.fillRect(x, y, 1.3, h); if ((x * 13 + j * 7) % 11 < 3) { g.fillStyle = '#d58a70'; g.fillRect(x + 1.3, y + 1.3, 32.7, h - 1.3); } } y += h; }
  // 찻길
  g.fillStyle = '#7d8398'; g.fillRect(870, b - 6, 250, 28); g.fillStyle = '#d6d6d9'; g.fillRect(862, b - 8, 8, 30); g.fillRect(1120, b - 8, 8, 30); g.fillStyle = '#f7f4ee'; for (let i = 0; i < 6; i++) g.fillRect(884 + i * 40, b + 5, 22, 4);
  // 공동현관
  box(g, -60, b - 210, 96, 210, '#cfd3dd', '#000'); box(g, -40, b - 150, 62, 150, '#fff3c9', '#000'); box(g, -70, b - 166, 122, 16, '#5f7c8f', '#000'); ptxt(g, '토리네', 0, b - 156, '#fffaf0', 1);
  leaves(g, 150, 0, W, b + 6, H - 4, 21);
  return g;
}
function parkBack(W, H, fy) { const g = mk(W, H), b = fy - 26, r = rng(4); for (let x = -20; x < W; x += 52) tree(g, x + r() * 20, b + 2, .8 + r() * .2, [RED, ORG, YEL, ORG, GRN][r() * 5 | 0].map(c => c), '#8a6a5c'); g.globalAlpha = .42; g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#ffe9c4'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; return g; }
function park(W, H, fy) {
  const g = mk(W, H), b = fy - 26, r = rng(9);
  hedge(g, -10, 210, b + 2, 34); hedge(g, 520, 700, b + 2, 34); hedge(g, 1500, W, b + 2, 34);
  for (const [x, c, s] of [[70, RED, 1.25], [290, ORG, 1.2], [470, YEL, 1.15], [700, RED, 1.35], [960, ORG, 1.2], [1200, RED, 1.3], [1440, YEL, 1.25], [1680, ORG, 1.3]]) tree(g, x, b + 4, s, c, '#5d3d30');
  g.fillStyle = '#c79a62'; g.fillRect(0, b, W, H); g.fillStyle = '#b98a52'; for (let i = 0; i < W / 4; i++) el(g, r() * W, b + 6 + r() * (H - b), 14 + r() * 20, 2 + r() * 2.4, i % 3 ? '#bd8e56' : '#d8ae76');
  for (let i = 0; i < W / 60; i++) el(g, i * 60 + r() * 40, b + 20 + r() * 34, 26 + r() * 20, 5 + r() * 4, '#f2cf8d');
  leaves(g, W / 2.4, 0, W, b + 2, H - 2, 31);
  box(g, 560, b - 34, 92, 8, '#b98a62', '#000'); box(g, 560, b - 52, 92, 7, '#b98a62', '#000'); ln(g, [570, b - 52, 570, b + 2], 4, '#6f7689', '#000'); ln(g, [642, b - 52, 642, b + 2], 4, '#6f7689', '#000');
  return g;
}
// ───────── 침실 (홈캠) ─────────
function bedroom(W, H, m, y = H * .62) { // m: 0 회색빛 낮, 1 아침
  const g = mk(W, H); const c = m ? ['#f3e6d6', '#fbf1e4', '#e9d5bd'] : ['#b9b6bb', '#c4c1c6', '#a5a2a9'];
  g.fillStyle = c[0]; g.fillRect(0, 0, W, H); pa(g, `M0 0 L${W * .17} 0 L${W * .16} ${y} L0 ${y + 26} Z`, c[2]); pa(g, `M${W * .84} 0 L${W} 0 L${W} ${H} L${W * .87} ${H} Z`, m ? '#ffe2b0' : '#d6bfb4'); ln(g, [W * .84, 0, W * .868, H], 2, m ? '#c9a883' : '#8f8a93');
  box(g, W * .69, H * .17, 12, 19, '#fbfaf8', '#000'); box(g, W * .75, H * .17, 12, 19, '#fbfaf8', '#000'); g.fillStyle = '#8fb8a4'; g.fillRect(W * .69 + 2, H * .17 + 3, 8, 6); g.fillStyle = '#5d6780'; g.fillRect(W * .75 + 3, H * .17 + 4, 6, 8);
  const q = m ? ['#fffdf8', '#efe4d6', '#fff'] : ['#dfe0e6', '#c9cad3', '#eeeef2'];
  pa(g, `M-10 ${y + 14} C${W * .3} ${y + 2} ${W * .7} ${y + 2} ${W + 10} ${y + 6} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, q[0], '#000'); for (let i = 0; i < 12; i++) cv(g, i * W / 11, y + 10, i * W / 11 - 4, y + 30, i * W / 11 + 6, H - 20, i * W / 11 - 2, H + 4, 1.4, q[1]);
  pa(g, `M${W * .5} ${y + 12} C${W * .54} ${y - 24} ${W * .64} ${y - 30} ${W * .7} ${y - 20} C${W * .78} ${y - 34} ${W * .9} ${y - 22} ${W * .92} ${y + 10} C${W * .8} ${y + 24} ${W * .6} ${y + 24} ${W * .5} ${y + 12} Z`, q[2], '#000'); cv(g, W * .6, y - 8, W * .66, y + 2, W * .72, y - 6, W * .78, y + 6, 1.4, q[1]);
  return g;
}

// 자로 그은 선을 손으로 그린 것처럼 살짝 흔든다
function handmade(g, a = 1.5, sd = 0) {
  const c = g.canvas, w = c.width, h = c.height, t = mk(w, h), base = mk(w, h); base.drawImage(c, 0, 0); t.imageSmoothingEnabled = true; t.drawImage(c, 0, 0);
  for (let x = 0; x < w; x += 2) t.drawImage(c, x, 0, 2, h, x, a * (Math.sin(x * .041 + sd) * .8 + Math.sin(x * .0173 + sd * 2) * .9 + Math.sin(x * .113) * .25), 2, h);
  g.imageSmoothingEnabled = true; g.clearRect(0, 0, w, h); g.drawImage(t.canvas, 0, 0);
  for (let y = 0; y < h; y += 2) g.drawImage(t.canvas, 0, y, w, 2, a * (Math.sin(y * .047 + sd) * .9 + Math.sin(y * .021 + 1) * .9), y, w, 2);
  return g;
}
