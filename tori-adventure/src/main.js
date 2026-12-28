// ───────── 기기에 맞추기 ─────────
// inp 는 지금 쓰는 입력: 손가락이 닿으면 touch, 글쇠나 마우스면 key, 게임패드면 pad. 바뀌면 배치와 안내 글도 따라 바뀐다
const stage = $('stage'), root = document.documentElement, body = document.body;
let inp = matchMedia('(pointer: coarse)').matches ? 'touch' : 'key', scheme = 'arrow', brand = 'xbox', lay = '', PX = 1.33; // PX 는 화면 한 칸의 CSS 크기
const CAPS = {
  arrow: { L: '←', R: '→', run: 'Shift', sniff: 'Z', act: 'X', song: 'C', menu: 'Esc', ok: 'Enter' }, wasd: { L: 'A', R: 'D', run: 'Shift', sniff: 'J', act: 'K', song: 'L', menu: 'Esc', ok: 'Enter' },
  xbox: { L: '◀', R: '▶', run: 'X', sniff: 'A', act: 'B', song: 'Y', menu: '메뉴', ok: 'A' }, ps: { L: '◀', R: '▶', run: '□', sniff: '×', act: '○', song: '△', menu: '옵션', ok: '×' }, nin: { L: '◀', R: '▶', run: 'Y', sniff: 'B', act: 'A', song: 'X', menu: '+', ok: 'B' },
};
const caps = () => CAPS[inp === 'pad' ? brand : scheme];
// 안내 글 속의 ◀ ▶ 킁킁 같은 말 앞에 지금 기기의 글쇠를 붙인다
const TOK = /(▶|◀|≡|킁킁|기대기|먹기|앉아 있기|집에 가기|달리기|밤송이 찬스|토리 찬스|멍!)/, TOKK = { '▶': 'R', '◀': 'L', '≡': 'menu', '킁킁': 'sniff', '기대기': 'act', '먹기': 'act', '앉아 있기': 'act', '집에 가기': 'act', '달리기': 'run', '밤송이 찬스': 'song', '토리 찬스': 'song', '멍!': 'act' };
const cap = t => { const k = document.createElement('kbd'); k.textContent = t; return k; };
function rich(el, s) { if (inp === 'touch') { el.textContent = s; return; } el.textContent = ''; const c = caps(); for (const p of s.split(TOK)) { const k = TOKK[p]; if (k) el.append(cap(c[k])); if (p && !(k && p.length === 1)) el.append(p); } }
function labels() {
  const c = caps(); for (const k of document.querySelectorAll('kbd[data-k]')) k.textContent = c[k.dataset.k]; if ($('line').className === 's') rich($('line'), lineRaw); if (!$('tip').hidden) rich($('tip'), tipRaw);
  const H = $('help'), row = (ks, t) => { const li = document.createElement('li'); for (const k of ks) li.append(cap(k)); li.append(t); H.append(li); }; H.textContent = '';
  if (inp === 'touch') { for (const t of ['◀ ▶ 걷기', '달리기: ▶ 를 두 번 톡톡 눌러도 돼요', '킁킁: 꾹 눌러 냄새 맡기', '기대기: 꾹 눌러 떨림 가라앉히기', '먹기: 닭고기 앞에서 기대기 단추가 바뀌어요']) row([], t); }
  else if (inp === 'key') { row([c.L, c.R], '걷기 (두 번 톡톡 누르면 달리기)'); row([c.run], '달리기'); row([c.sniff], '킁킁'); row([c.act], '기대기, 먹기, 산책에서는 멍!'); row([c.song], '밤송이 찬스'); row(['Enter'], '대사 넘기기'); row(['Esc'], '메뉴'); row(['M'], '소리'); if (fullOK()) row(['F'], '전체 화면'); row([], scheme === 'arrow' ? 'A D 와 J K L 로도 돼요' : '← → 와 Z X C 로도 돼요'); }
  else { row(['스틱'], '걷기'); row([c.run], '달리기 (R 버튼도 돼요)'); row([c.sniff], '킁킁, 대사 넘기기'); row([c.act], '기대기, 먹기'); row([c.song], '밤송이 찬스'); row([c.menu], '메뉴'); }
}
function setIn(m) { if (m === inp) return; inp = m; for (const k in src) src[k] = {}; fingers.clear(); held.clear(); sync(); refit(true); labels(); }
function layout() {
  const w = innerWidth, h = innerHeight; let u;
  if (inp === 'touch') { lay = w > h * 1.08 ? 'wide' : 'tall'; u = lay === 'tall' ? cl(w / 390, .82, 1.5) : cl(Math.min(h / 390, w / 760), .8, 1.42); }
  else { lay = w >= 1160 || h < 520 ? 'bar' : 'pane'; u = cl(Math.min(w / 1240, h / 760), .9, 1.8); }
  body.dataset.in = inp; body.dataset.lay = lay; body.classList.toggle('slim', inp !== 'touch' && lay === 'bar' && w < 1160); root.style.setProperty('--u', u.toFixed(3)); root.style.setProperty('--t', cl(u, .9, 1.5).toFixed(3)); root.style.setProperty('--z', cl(u, 1, 1.35).toFixed(3)); root.style.setProperty('--tt', (inp === 'touch' ? cl(u, .9, 1.5) : cl(u * 1.25, 1.1, 1.9)).toFixed(3));
}
// 화면 한 칸을 기기 점 k개로 그린다. 세로 352칸, 가로 760칸을 넘지 않는 가장 작은 k. 세로로 긴 휴대폰은 가로가 280칸은 되도록 더 멀리서 본다
function fit() {
  layout(); const r = stage.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, dw = Math.max(200, r.width * dpr), dh = Math.max(140, r.height * dpr); let k = 1; while (k < 40 && (dh / k > 352 || dw / k > 760)) k++;
  while (k > 1 && dw / k < 280 && dh / (k - 1) <= (body.classList.contains('home') ? 680 : 500)) k--; const w = Math.ceil(dw / k), h = Math.ceil(dh / k), c = k / dpr, sf = getComputedStyle($('safe')); let fy = h - 46; PX = c; SAT = Math.round(parseFloat(sf.paddingTop) / c) || 0; SAL = Math.round(parseFloat(sf.paddingLeft) / c) || 0;
  if (lay === 'wide' && !body.classList.contains('home')) { const top = Math.min($('pad').getBoundingClientRect().top, $('right').getBoundingClientRect().top); if (top > r.top) fy = Math.min(fy, Math.floor((top - r.top) / c) - 16); } fy = Math.max(fy, 118);
  cvs.style.width = w * c + 'px'; cvs.style.height = h * c + 'px'; root.style.setProperty('--hud', (SAT + 43) * c + 'px'); if (w === W && h === H && fy === FY && cvs.width === w) return false; W = w; H = h; FY = fy; cvs.width = W; cvs.height = H; g0.imageSmoothingEnabled = false; return true;
}
// 창 크기가 바뀌거나 화면을 돌려도 이야기는 그대로 이어진다: 배경만 새 크기로 다시 그리고 자리를 맞춘다
function refit(force) {
  const w0 = W, h0 = H, f0 = FY; if (!fit() && !force) return; uiState = '';
  if (body.classList.contains('home')) titleScene(); else if (sc) { const d = FY - f0; if (sc.mk) sc.layers = sc.mk(); if (sc.fluid) sc.fluid(w0, h0); for (const l of [pops, bits]) for (const p of l) p.y += d; for (const t of treats) { t.y0 += d; t.y += d; } cam = sc.zoom ? tori.x - W * .4 : cl(camAt != null ? camAt - W / 2 : tori.x - W * .33, 0, Math.max(0, sc.LW - W)); }
  draw();
}
let rz = 0; const resized = () => { const r = stage.getBoundingClientRect(), s = Math.max(r.width / W, r.height / H); cvs.style.width = W * s + 'px'; cvs.style.height = H * s + 'px'; clearTimeout(rz); rz = setTimeout(refit, 120); }; // 바뀌는 동안에는 그림을 늘려 두었다가 멈추면 다시 그린다
new ResizeObserver(resized).observe(stage); addEventListener('resize', resized);
const fullOK = () => !!(document.fullscreenEnabled && root.requestFullscreen);
async function toggleFull() { try { if (document.fullscreenElement) await document.exitFullscreen(); else await root.requestFullscreen(); } catch (e) { $('bFull').hidden = true; } }
document.addEventListener('fullscreenchange', () => { $('bFull').textContent = document.fullscreenElement ? '전체 화면 끄기' : '전체 화면으로'; });

// ───────── 단추와 표시 ─────────
const bSong = $('bSong'), bAct = $('bAct'), bRun = $('bRun');
function songBtn(s, glow) { $('songName').textContent = s; faceIcon(glow ? 'tori' : 'song'); uiState = ''; }
function drawBurr() { uiState = ''; }
function faceIcon(who) { const c = $('songFace'), g = c.getContext('2d'); g.clearRect(0, 0, 44, 40); at(g, 9, 33, 0, g => dogHead(g, COAT[who], who, { ear: 1, earA: who === 'tori' ? 116 : -7, earFar: 0, eye: 'open', mouth: 'smile', beret: true }), .86, .86); }
// 밤송이 찬스가 지금 되는지, 안 되면 왜 안 되는지를 단추가 말해 준다
function songState() {
  const L = lv(); if (lockChance || !sc) return ['wait', '', 0]; if (sc.walk) return walkSongState(sc.walk);
  if (sc.onChance) return tori.beret ? (sc.used ? ['on', '밤송이 곁에 있어요', 100] : ['ready', '지금 누르세요!', 100]) : sc.asked ? ['out', '대답이 없어요', 0] : fear.v >= L.at ? ['ready', '켜졌어요! 누르세요', 100] : ['wait', '떨림이 차면 켜져요', fear.v / L.at * 100];
  if (cutin) return ['on', '달려오는 중!', 100]; if (fear.guard > 0) return ['on', `곁에 있어요 ${Math.ceil(fear.guard)}초`, fear.guard / L.guard * 100];
  if (burr <= 0) return ['out', '이 장면엔 다 썼어요', 0]; return chanceOK() ? ['ready', '켜졌어요! 누르세요', 100] : ['wait', '떨림이 차면 켜져요', cl(fear.v / L.at, 0, .99) * 100];
}
let uiState = '';
function ui() {
  const [st, tx, pc] = songState(), ml = sc && meal(), a = ml ? fear.v < lv().eat : sc && canLean() && !tori.lock || (sc && (sc.zoom || sc.walk)), lab = sc ? actLabel() : '기대기', num = lockChance || (sc && sc.onChance) ? '' : '×' + burr, br = sc && sc.zoom ? 100 : Math.round((tori.breath == null ? 1 : tori.breath) * 50) * 2, gs = !!tori.gasp, s = [st, tx, Math.round(pc / 2), a, !!ml, lab, num, hudOn, br, gs, recKey].join(); if (s === uiState) return; uiState = s;
  bSong.dataset.s = st; bSong.style.setProperty('--p', Math.round(pc)); if ($('songTxt').textContent !== tx) $('songTxt').textContent = tx; $('songNum').textContent = num;
  bRun.style.setProperty('--p', br); bRun.classList.toggle('gasp', gs); const rl = gs ? '헥헥…' : '달리기'; if ($('runTxt').textContent !== rl) $('runTxt').textContent = rl;
  const R_ = recKey ? recKey.split(' ') : []; for (const id in BTN) $(id).classList.toggle('rec', R_.includes(BTN[id])); bSong.classList.toggle('rec', R_.includes('song'));
  bAct.classList.toggle('dim', !a); bAct.classList.toggle('eat', !!ml && !!a); if ($('actTxt').textContent !== lab) $('actTxt').textContent = lab; $('known').hidden = !(hudOn || sc && sc.walk);
}
function drawKnown() { $('known').textContent = `알게 된 것 ${save.run.length}/${TOTAL.length}`; }

// ───────── 입력 ─────────
// 글쇠, 손가락, 게임패드가 따로 누른 것을 모아 key 하나로 만든다
const src = { kb: {}, ptr: {}, gp: {} }, held = new Map(), BTN = { bL: 'L', bR: 'R', bRun: 'run', bSniff: 'sniff', bAct: 'act' };
const taps = new Set(); // 화면이 한 번 그려지기도 전에 뗀 짧은 톡도 놓치지 않는다
function sync() { for (const k in key) { const v = src.kb[k] || src.ptr[k] || src.gp[k] ? 1 : 0; if (v && !key[k]) taps.add(k); key[k] = v; } for (const id in BTN) $(id).classList.toggle('on', !!key[BTN[id]]); }
function release() { for (const k in src) src[k] = {}; fingers.clear(); held.clear(); dash = false; sync(); }
for (const [id, k] of [['bSniff', 'sniff'], ['bAct', 'act']]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); snd.init(); try { b.setPointerCapture(e.pointerId); } catch (x) { } src.ptr[k] = 1; sync(); }); for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, () => { if (src.ptr[k]) { src.ptr[k] = 0; sync(); } }); }
$('app').addEventListener('contextmenu', e => e.preventDefault());
// 왼손 판: ◀ ▶ 달리기. 손가락을 떼지 않고 밀어서 옮겨 다녀도 되고, 화살표를 두 번 톡톡 누르면 달린다
const pad = $('pad'), fingers = new Map(), PADS = { bL: 'L', bR: 'R', bRun: 'run' }; let tapK = '', tapT = -1e9, dash = false;
const twice = k => { const t = performance.now(), ok = tapK === k && t - tapT < 300; tapK = k; tapT = t; return ok; };
const padAt = e => { for (const id in PADS) { const r = $(id).getBoundingClientRect(); if (e.clientX > r.left - 7 && e.clientX < r.right + 7 && e.clientY > r.top - 6 && e.clientY < r.bottom + 9) return PADS[id]; } return null; };
function padSync() { const v = src.ptr; v.L = v.R = v.run = 0; for (const f of fingers.values()) { if (f.d) v[f.d] = 1; if (f.run) v.run = 1; } sync(); }
function padMove(e, down) { const h = padAt(e), f = fingers.get(e.pointerId) || { d: null, run: 0 }; if (!h) return; if (h === 'run') f.run = 1; else if (down) { f.d = h; f.run = twice(h) ? 1 : 0; } else if (f.d !== h || f.up) { f.d = h; f.run = 0; } f.up = h === 'run'; fingers.set(e.pointerId, f); padSync(); }
pad.addEventListener('pointerdown', e => { e.preventDefault(); snd.init(); try { pad.setPointerCapture(e.pointerId); } catch (x) { } padMove(e, true); }); pad.addEventListener('pointermove', e => { if (fingers.has(e.pointerId)) padMove(e); });
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(ev, e => { if (fingers.delete(e.pointerId)) padSync(); });
bSong.addEventListener('pointerdown', e => { e.preventDefault(); snd.init(); chance(); }); bSong.addEventListener('click', e => { if (e.detail === 0 && !playing) chance(); });
addEventListener('pointerdown', e => setIn(e.pointerType === 'mouse' ? 'key' : 'touch'), true); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') body.classList.remove('nocur'); });

// 키보드: 글자가 아니라 글쇠 자리(e.code)로 읽는다. 한글 입력 상태에서도 Z X C 가 듣는다
const CODE = { ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'R', KeyD: 'R', ShiftLeft: 'run', ShiftRight: 'run', KeyZ: 'sniff', Space: 'sniff', KeyJ: 'sniff', KeyX: 'act', ArrowDown: 'act', KeyS: 'act', KeyK: 'act', KeyC: 'song', KeyL: 'song', Escape: 'menu', KeyP: 'menu', Enter: 'ok', NumpadEnter: 'ok', KeyF: 'full', KeyM: 'mute' };
const JAMO = { ㅁ: 'KeyA', ㅇ: 'KeyD', ㅋ: 'KeyZ', ㅓ: 'KeyJ', ㅌ: 'KeyX', ㄴ: 'KeyS', ㅏ: 'KeyK', ㅊ: 'KeyC', ㅣ: 'KeyL', ㅔ: 'KeyP', ㄹ: 'KeyF', ㅡ: 'KeyM', ' ': 'Space', Shift: 'ShiftLeft' };
const codeOf = e => e.code && e.code !== 'Unidentified' ? e.code : JAMO[e.key] || (e.key && e.key.length === 1 ? 'Key' + e.key.toUpperCase() : e.key);
function kbSync() { const v = src.kb = {}; for (const k of held.values()) v[k] = 1; if (!v.L && !v.R) dash = false; if (dash) v.run = 1; sync(); }
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) { held.clear(); kbSync(); return; } const c = codeOf(e), k = CODE[c], arrow = /^Arrow/.test(c); if (!k && !arrow) return;
  if (!e.repeat) { setIn('key'); const q = /^Key[ADJK]$/.test(c) ? 'wasd' : /^(Arrow(Left|Right)|Key[ZXC])$/.test(c) ? 'arrow' : scheme; if (q !== scheme) { scheme = q; labels(); } } wake(); snd.init();
  if (panelOpen() || !playing) { // 메뉴와 첫 화면
    if (arrow) { e.preventDefault(); nav(c === 'ArrowLeft' ? -1 : c === 'ArrowRight' ? 1 : 0, c === 'ArrowUp' ? -1 : c === 'ArrowDown' ? 1 : 0); } else if (k === 'menu') { if (panelOpen()) { e.preventDefault(); if (!e.repeat) back(); } } else if (k === 'ok' && !e.repeat && !(document.activeElement && document.activeElement.closest('button,a'))) { e.preventDefault(); press(); } return;
  }
  if (!k) { e.preventDefault(); return; } if (k === 'full' || k === 'mute' || k === 'menu' || k === 'song' || k === 'ok') { e.preventDefault(); if (e.repeat) return; if (k === 'full') { if (fullOK()) toggleFull(); } else if (k === 'mute') setMute(!save.mute); else if (k === 'menu') { snd.play('ui'); panel('menu'); } else if (k === 'song') chance(); else skip(); return; }
  e.preventDefault(); body.classList.add('nocur'); if (e.repeat) { if (!key[k] && held.has(c)) kbSync(); return; } if (k === 'sniff' && tori.lock && sayNow) skip(); if ((k === 'L' || k === 'R') && twice(k)) dash = true; held.set(c, k); kbSync();
});
addEventListener('keyup', e => { if (held.delete(codeOf(e))) kbSync(); });
// 다른 창을 보러 가면 멈춰서 기다린다 (키보드와 게임패드는 초점이 없으면 들리지 않는다)
addEventListener('blur', () => { release(); if (playing && inp !== 'touch' && !panelOpen()) { $('idle').hidden = false; paused = true; } });
function wake() { if ($('idle').hidden) return; $('idle').hidden = true; if (!panelOpen()) paused = false; }
addEventListener('focus', wake); $('idle').addEventListener('pointerdown', e => { e.stopPropagation(); wake(); });

// 메뉴 안에서 방향으로 옮겨 다니기
const picks_ = () => [...(panelOpen() ? document.querySelector('#panel section:not([hidden])') : $('title')).querySelectorAll('button:not(:disabled),a[href]')].filter(b => b.offsetParent);
function nav(dx, dy) {
  if (panelOpen() && dy && document.querySelector('#panel section[data-read]:not([hidden])')) { $('panel').scrollBy({ top: dy * 110 }); return; }
  const L = picks_(), cur = L.find(b => b === document.activeElement); if (!cur) { if (L[0]) L[0].focus(); return; }
  const r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let best = null, bd = 1e9; for (const b of L) { const q = b.getBoundingClientRect(), x = q.left + q.width / 2 - cx, y = q.top + q.height / 2 - cy, f = dx ? x * dx : y * dy, s = Math.abs(dx ? y : x); if (b === cur || f < 6 || dx && s > (r.height + q.height) * .3) continue; /* 옆으로는 같은 줄 안에서만 */ const d = f + s * (dx ? 3 : .5); if (d < bd) { bd = d; best = b; } }
  if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); }
}
const press = () => { const L = picks_(), b = L.find(b => b === document.activeElement) || L[0]; if (b) b.click(); };
function back() { snd.play('ui'); shut(); }

// 게임패드: 연결하고 아무 단추나 누르면 쓸 수 있다
let gpOn = false, gpWas = {}, gpNext = 0;
function pollPad(now) {
  let g = null; try { for (const q of navigator.getGamepads ? navigator.getGamepads() : []) if (q && q.connected && q.buttons.length > 3 && (!g || q.mapping === 'standard' && g.mapping !== 'standard')) g = q; } catch (e) { return; }
  if (!g) { if (gpOn) { gpOn = false; gpWas = {}; if (inp === 'pad') setIn(matchMedia('(pointer: coarse)').matches ? 'touch' : 'key'); } return; } gpOn = true;
  const b = i => !!g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > .5), ax = g.axes[0] || 0, ay = g.axes[1] || 0;
  const s = { L: b(14) || ax < -.4, R: b(15) || ax > .4, run: b(2) || b(5) || b(7), sniff: b(0), act: b(1) }, e = { ok: b(0), no: b(1), song: b(3), menu: b(9), up: b(12) || ay < -.6, down: b(13) || ay > .6, L: s.L, R: s.R }, hit = k => e[k] && !gpWas[k];
  if (Object.values(s).some(Boolean) || Object.values(e).some(Boolean)) { if (inp !== 'pad') { brand = /054c|playstation|dualsense|dualshock|^wireless controller/i.test(g.id) ? 'ps' : /057e|nintendo|joy-?con|switch/i.test(g.id) ? 'nin' : 'xbox'; setIn('pad'); gpWas = e; wake(); return; } wake(); }
  if (inp !== 'pad') return;
  if (panelOpen() || !playing) { if (Object.values(src.gp).some(Boolean)) { src.gp = {}; sync(); } const dx = e.R ? 1 : e.L ? -1 : 0, dy = e.down ? 1 : e.up ? -1 : 0; if (dx || dy) { if (now >= gpNext) { gpNext = now + (gpWas.up || gpWas.down || gpWas.L || gpWas.R ? 150 : 380); nav(dy ? 0 : dx, dy); } } else gpNext = 0; if (hit('ok')) press(); else if (panelOpen() && (hit('no') || hit('menu'))) back(); }
  else { if (hit('menu')) { snd.play('ui'); panel('menu'); } else { if (hit('song')) chance(); if (hit('ok') && tori.lock && sayNow) skip(); if (Object.keys(s).some(k => !!s[k] !== !!src.gp[k])) { src.gp = s; sync(); } } }
  gpWas = e;
}
$('sub').addEventListener('pointerdown', skip); stage.addEventListener('pointerdown', e => { if (!e.target.closest('button,a,section')) skip(); });
document.addEventListener('touchmove', e => { if (!e.target.closest('.panel')) e.preventDefault(); }, { passive: false }); document.addEventListener('dblclick', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());

// 진행
let playing = false, now = 0;
async function play(from, again) {
  if (again) { save.run = TOTAL.slice(0, PRE[from]); if (from === 0) { save.bark = save.sniff = save.song = 0; save.tips = []; } } else for (const k of TOTAL.slice(0, PRE[from])) if (!save.run.includes(k)) save.run.push(k); drawKnown();
  const me = ++run; playing = true; walking = null; body.classList.remove('walk'); body.classList.replace('home', 'play'); $('title').hidden = true; closePanel(); fit(); snd.playing = true; songBtn('밤송이 찬스'); tori.beret = false;
  for (now = from; now < CHAPTERS.length; now++) { save.ch = Math.max(save.ch, now); keep(); await CHAPTERS[now](me); if (me !== run) return; songBtn('밤송이 찬스'); }
}
function home() { run++; playing = false; walking = null; body.classList.remove('walk'); snd.playing = false; snd.rain(0); body.classList.remove('nocur'); body.classList.replace('play', 'home'); $('title').hidden = false; fit(); $('goTxt').textContent = save.ch > 0 || save.done ? (save.done ? '다시 하기' : `이어하기 · ${CH[Math.min(save.ch, 6)]}`) : '시작하기'; $('bPick').hidden = !(save.ch > 0 || save.done); { const a = save.done ? $('bWalk') : $('bGo'), z = save.done ? $('bGo') : $('bWalk'), k = $('goKey'); a.classList.remove('b'); z.classList.add('b'); a.append(k); $('title').firstElementChild.prepend(a); if (save.done) $('bPick').before(z); else $('bNote').before(z); } closePanel(); titleScene(); if (inp !== 'touch' && document.hasFocus()) (save.done ? $('bWalk') : $('bGo')).focus({ preventScroll: true }); }
function titleScene() { // 문턱 앞의 토리, 먼저 나가 뒤돌아보는 밤송이. 단추가 토리 발을 가리지 않게 바닥을 올린다
  const bt = ($('title').firstElementChild.getBoundingClientRect().top - stage.getBoundingClientRect().top) / PX, fl = Math.min(FY - 6, bt > 60 ? bt - 24 : 1e4);
  const L = floaty(12, LEAF); load({ hud: false, noLight: true, LW: W, full: g => {
    const dx = W * .5, dw = Math.min(170, W * .44), top = Math.max(H * .3, fl - 236); g.fillStyle = '#33264f'; g.fillRect(0, 0, W, H); g.fillStyle = '#2b2045'; for (let x = 0; x < W; x += 34) g.fillRect(x, 0, 14, fl - 20); g.fillStyle = '#4a3350'; g.fillRect(0, fl - 20, W, H); g.fillStyle = '#3d2a45'; for (let i = 0; i < 5; i++) g.fillRect(0, fl - 20 + i * i * 5 + i * 9, W, 1.4);
    const P = new Path2D(); P.rect(dx, top, dw, fl - 18 - top); g.save(); g.clip(P); g.fillStyle = '#ffe2a6'; g.fillRect(dx, top, dw, H); g.fillStyle = '#fff0cd'; g.fillRect(dx, fl - 90, dw, 60); const sway = Math.sin(T * .9) * 2; tree(g, dx + dw * .2 + sway * .4, fl - 26, 1.02, ORG, '#7a5140'); tree(g, dx + dw * .82 + sway * .6, fl - 22, 1.3, RED, '#5d3d30'); g.fillStyle = '#d9ae70'; g.fillRect(dx, fl - 34, dw, 40); const r = rng(6); for (let i = 0; i < 26; i++) el(g, dx + r() * dw, fl - 32 + r() * 16, 3.4, 1.6, LEAF[r() * 4 | 0], r() * 3); g.restore();
    pa(g, `M${dx} ${fl - 18} L${dx + dw} ${fl - 18} L${dx + dw - 30} ${H + 4} L${dx - 78} ${H + 4} Z`, '#ffe2a64a'); box(g, dx - 9, top - 9, 9, fl - top - 7, '#8d6f74', '#000'); box(g, dx + dw, top - 9, 9, fl - top - 7, '#6e5561', '#000'); box(g, dx - 9, top - 9, dw + 18, 9, '#8d6f74', '#000'); box(g, dx - 9, fl - 21, dw + 18, 6, '#b98a62', '#000');
    drawDog(g, 'song', { id: 'ts', x: dx + dw * .6, y: fl - 20, dir: -1, ear: 1, tail: .9, wag: Math.sin(T * 5) * .12, wear: 'flower', beret: true, mouth: 'smile', eye: blink(.4) ? 'closed' : 'open', noShadow: true });
    const out = save.done, all = save.nose.length === NIDS.length, tx = out ? dx + dw * .1 : dx - 58, tr = calm ? 0 : Math.sin(T * 50) * .8;
    if (out) { el(g, tx - 6, fl + 9, 44, 3.6, '#5a3d3a66'); drawDog(g, 'tori', { id: 'tt', x: tx, y: fl + 7, ear: 1, tail: .9, wag: calm ? 0 : Math.sin(T * 11) * .2, eye: blink(0) ? 'closed' : 'open', mouth: 'smile', wear: owns(save.wear) ? save.wear : 'stripe', beret: all, noShadow: true }); }
    else { el(g, tx - 20, fl + 21, 52, 4, '#1b1330aa'); drawDog(g, 'tori', { id: 'tt', x: tx, y: fl + 18, crouch: .62, ear: -1, tail: -1, eye: blink(0) ? 'closed' : 'fear', mouth: 'wavy', paw: (T % 6) < 3.4 ? 1 : 0, shake: tr, jit: Math.sin(T * 20), up: 1, noShadow: true }); } const lx = tx + 64, ly = fl - (out ? 58 : 40) + Math.sin(T * 3) * 2; el(g, lx, ly, 11, 11, '#ffe27a30'); star(g, lx, ly, 5.4, '#fff0a8');
    cam = 0; g.save(); const c = new Path2D(); c.rect(dx - 90, top, dw + 90, H - top); g.clip(c); L(g); g.restore();
    const k = cl(Math.min(Math.floor((W - 30) / 66), Math.floor(H / 72)), 2, 5), ty = Math.max(16 + SAT + k * 6, Math.min(top - k * 10, H * .13)); ptxt(g, '토리의', 16 + (calm ? 0 : Math.sin(T * 40) * .5), ty, '#fff6ea', k, null, 'left'); const w = g.measureText('토리의 ').width; ptxt(g, '모험', 16 + w, ty, '#ffd34d', k, null, 'left'); ptxt(g, out ? '궁금해! 그래서 나왔어.' : '무서워… 그치만 궁금해!', 17, ty + k * 7 + 12, '#cbb8ea', 1, null, 'left');
  } }); iris = irisTo = 1; hudOn = false;
}
$('bGo').onclick = () => { snd.init(); snd.play('ui'); if (save.done || !save.ch) play(0, true); else play(save.ch >= 6 ? 6 : save.ch); }; $('bPick').onclick = () => { snd.init(); snd.play('ui'); panel('pick'); }; $('bWalk').onclick = () => { snd.init(); snd.play('ui'); panel('walk'); }; $('bNote').onclick = () => { snd.init(); snd.play('ui'); panel('note'); }; $('bMenu').onclick = () => { snd.init(); snd.play('ui'); panel('menu'); };
const setMute = m => { save.mute = m; keep(); snd.mute(m); for (const b of document.querySelectorAll('[data-mute]')) b.textContent = m ? '소리 켜기' : '소리 끄기'; };

// 판 (메뉴, 일기, 노트)
const panelOpen = () => !$('panel').hidden; let paused = false, from_ = null, cur_ = '', stack = [];
// 닫기: 노는 중이면 게임으로, 아니면 바로 앞의 판이나 첫 화면으로
function shut() { if (playing) { closePanel(); return; } const p = stack.pop(); if (p) panel(p, true); else if (body.classList.contains('play')) home(); else closePanel(); }
function closePanel() { const was = panelOpen(); $('panel').hidden = true; paused = false; $('idle').hidden = true; if (!was) return; if (!playing && from_ && from_.isConnected && inp !== 'touch') from_.focus({ preventScroll: true }); else if (document.activeElement) document.activeElement.blur(); }
function panel(id, back_) { if (!panelOpen()) { from_ = document.activeElement; stack = []; } else if (!back_ && cur_ && cur_ !== id && cur_ !== 'menu') stack.push(cur_); cur_ = id; release(); body.classList.remove('nocur'); paused = true; $('idle').hidden = true; $('panel').hidden = false; $('bFull').hidden = !fullOK(); for (const s of document.querySelectorAll('#panel section')) s.hidden = s.id !== 'p-' + id; if (id === 'diary' || id === 'end') diary(id === 'end' ? 'endGrid' : 'diaryGrid'); if (id === 'pick') picks(); if (id === 'walk') walkPanel(); if (id === 'book') bookPanel(); $('panel').scrollTop = 0; const h = document.querySelector('#p-' + id + (inp === 'touch' || id === 'note' ? ' h2' : ' button:not(:disabled)')); if (h) h.focus({ preventScroll: true }); }
function picks() { const L = $('pickList'); L.textContent = ''; CH.forEach((n, i) => { const b = document.createElement('button'); b.className = 'row'; b.textContent = (i ? i + '장  ' : '') + n; b.disabled = i > save.ch && !save.done; b.onclick = () => { snd.play('ui'); play(i, true); }; L.append(b); }); }
function diary(id) {
  const G = $(id); G.textContent = ''; for (const k of TOTAL) { const ok = save.known.includes(k), c = document.createElement('article'), v = document.createElement('canvas'), h = document.createElement('h3'), p = document.createElement('p'); v.width = 150; v.height = 96; const g = v.getContext('2d'); g.fillStyle = ok ? '#ffe9c4' : '#33264f'; g.fillRect(0, 0, 150, 96); mini(g, k, ok); h.textContent = ok ? NAMES[k][1] : NAMES[k][0]; p.textContent = ok ? DIARY[k] : '아직 몰라…'; c.append(v, h, p); G.append(c); }
  $('smells').textContent = save.smells.length ? save.smells.join('  ') : '아직 없어.';
}
function mini(g, k, ok) { const o = { open: .7, no: '1', sit: 1, old: 1, hop: 0 }; if (k === 'thunder') { g.fillStyle = '#2a2f5a'; g.fillRect(0, 0, 150, 96); pa(g, 'M84 4 L58 48 L72 46 L56 90 L98 38 L82 40 L98 4 Z', ok ? '#ffe27a' : '#6b5aa8'); if (ok) { drawDog(g, 'song', { id: 'm1', still: 1, x: 112, y: 90, dir: -1, lie: 1, s: .62, eye: 'closed' }); drawDog(g, 'tori', { id: 'm2', still: 1, x: 40, y: 90, lie: 1, s: .62, eye: 'closed', beret: true }); } return; } if (k === 'cat') { at(g, 78, 86, 0, g => catDraw(g, 0, 0, ok ? 0 : 90, ok), 1.25, 1.25); if (!ok) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#2a1f4acc'; g.fillRect(0, 0, 150, 96); g.globalCompositeOperation = 'source-over'; } return; } const d = TH[k], s = Math.min(1.5, 86 / d.h * (k === 'lift' || k === 'door' ? .95 : 1), 66 / d.w), y = k === 'bell' ? 48 : 91; at(g, 75, y, 0, g => (ok ? d.real : d.fear)(g, 1.2, o), k === 'bell' ? 1.3 : s, k === 'bell' ? 1.3 : s); }
function ending() { playing = false; snd.level = 4; const m = save.sniff | 0; $('stats').textContent = `짖음 ${save.bark}번, 킁킁 ${m >= 60 ? (m / 60 | 0) + '분 ' : ''}${m % 60}초, 밤송이 찬스 ${save.song}번`; panel('end'); paused = false; }
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; snd.init(); snd.play('ui'); const a = b.dataset.go; if (a === 'close') shut(); else if (a === 'home') home(); else if (a === 'again') { if (walking) freeWalk(walking); else play(now, true); } else panel(a); });
function setLevel(id) { if (LEVELS[id]) save.level = id; keep(); uiState = ''; for (const b of document.querySelectorAll('[data-lv]')) b.setAttribute('aria-pressed', b.dataset.lv === save.level); for (const e of document.querySelectorAll('.lvSay')) e.textContent = { mild: '움찔하지 않고 떨림이 천천히 올라요.', mid: '무서운 것이 가끔 움찔하고, 놀람이 쌓여요.', hot: '자주 움찔하고, 밤송이 찬스는 장면마다 한 번뿐이에요.' }[save.level]; }
for (const b of document.querySelectorAll('[data-lv]')) b.addEventListener('click', () => { snd.init(); snd.play('ui'); setLevel(b.dataset.lv); if (playing) burr = Math.min(burr, lv().burr); });
for (const b of document.querySelectorAll('[data-mute]')) b.addEventListener('click', () => { snd.init(); setMute(!save.mute); }); $('bFull').onclick = toggleFull; const recTxt = () => { $('bRec').textContent = save.norec ? '단추 추천 켜기' : '단추 추천 끄기'; }; $('bRec').onclick = () => { save.norec = !save.norec; keep(); recTxt(); recKey = ''; recSay = null; uiState = ''; ui(); };

let last = 0;
function frame(t) { requestAnimationFrame(frame); pollPad(t); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (paused || document.hidden) { taps.clear(); return; } const q = [...taps].filter(k => !key[k]); taps.clear(); for (const k of q) key[k] = 1; step(dt); for (const k of q) key[k] = 0; draw(); }
function boot(d) {
  if (d && d.save) save = Object.assign(fresh(), d.save); if (!Array.isArray(save.nose)) save.nose = []; if (!OUTFIT[save.wear]) save.wear = 'stripe'; if (!save.run) save.run = save.known.slice(); if (!save.tips) save.tips = []; fit(); drawKnown(); setMute(!!save.mute); setLevel(save.level); faceIcon('song'); labels(); recTxt(); home(); if (d && d.at != null && d.at > 0) { save.ch = Math.max(save.ch, d.at); $('goTxt').textContent = `이어하기 · ${CH[Math.min(save.ch, 6)]}`; } if (location.hash !== '#test') requestAnimationFrame(frame);
}
try { window.claude?.hot?.snapshot?.(() => ({ save, at: playing && !walking ? now : null })); } catch (e) { }
const go = () => { const b = d => { try { boot(d); } catch (e) { console.error(e); } }; if (window.claude?.hot?.ready) window.claude.hot.ready(b); else b(window.claude?.hot?.data ?? {}); };
Promise.race([document.fonts ? Promise.all([document.fonts.load('12px Galmuri11', '토리'), document.fonts.load('bold 24px Galmuri11', '토리')]) : 0, new Promise(r => setTimeout(r, 2500))]).then(go, go);
window.TORI = { snd, LEVELS, cond: () => conds.length, tr: () => treats, step, draw, key, tori, song, man, fear, get save() { return save; }, play, chance, setLevel, reach, ready: chanceOK, songState, get slow() { return slow; }, get flash() { return flash; }, get burr() { return burr; }, home, panel, get sc() { return sc; }, get now() { return now; }, get T() { return T; }, get busy() { return busy; }, get W() { return W; }, get line() { return sayNow ? lineRaw : goalNow || ''; }, get shown() { return lineRaw; }, get rec() { return recKey; }, get inp() { return inp; }, setIn, get paused() { return paused; }, refit, pollPad, freeWalk, NOSE, get walking() { return walking; }, get FY() { return FY; }, get H() { return H; }, get lay() { return lay; } };
