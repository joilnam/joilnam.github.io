// ───────── 화면과 상태 ─────────
const $ = i => document.getElementById(i);
const cvs = $('cv'), g0 = cvs.getContext('2d');
let W = 293, H = 340, FY = 294, T = 0, slow = 1, SAT = 0, SAL = 0; // SAT, SAL: 휴대폰 위쪽과 왼쪽에 가려지는 만큼
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'tori-adventure-1';
const fresh = () => ({ ch: 0, known: [], run: null, level: 'mid', tips: [], smells: [], bark: 0, sniff: 0, song: 0, mute: false, done: false, nose: [], wear: 'stripe', walks: 0, day: 'sun' });
let save = fresh();
try { save = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
if (!save.run) save.run = save.known.slice();
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } };

const FONT = 'Galmuri11, "DotGothic16", "Apple SD Gothic Neo", sans-serif';
function ptxt(g, s, x, y, c, k = 1, o, al = 'center') {
  g.font = `${k > 1 ? 'bold ' : ''}${12 * k}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; x |= 0; y |= 0;
  if (o) { g.fillStyle = o; const r = k > 1 ? 2 : 1; for (let a = -r; a <= r; a += r) for (let b = -r; b <= r; b += r) if (a || b) g.fillText(s, x + a, y + b); }
  g.fillStyle = c; g.fillText(s, x, y);
}

// ───────── 난이도 ─────────
// push 그늘이 떨림을 미는 힘, scare 놀람, calm 가라앉는 빠르기, sniff 냄새로 아는 빠르기, stack 쌓이는 놀람, slip 터졌을 때 잊는 만큼,
// at 밤송이 찬스가 켜지는 떨림, eat 이보다 떨리면 간식을 못 먹는다, tw 움찔하는 간격(0이면 안 한다), warn 테두리가 보이는 시간
const LEVELS = {
  mild: { name: '순한맛', push: 1, scare: 1, calm: 1, sniff: 1, nose: .55, stack: 0, top: 0, slip: .08, at: 52, guard: 9, burr: 2, eat: 78, tw: 0, warn: 1, jolt: 1, noise: 0 },
  mid: { name: '보통맛', push: 1.9, scare: 1.6, calm: .55, sniff: .5, nose: .8, stack: .5, top: 32, slip: .22, at: 55, guard: 8, burr: 2, eat: 72, tw: .72, warn: .95, jolt: 1, noise: 1 },
  hot: { name: '매운맛', push: 2.3, scare: 1.9, calm: .5, sniff: .45, nose: .85, stack: .6, top: 34, slip: .3, at: 58, guard: 7, burr: 1, eat: 68, tw: .6, warn: .8, jolt: 1.05, noise: 1.1 },
};
const lv = () => LEVELS[save.level] || LEVELS.mid;

// ───────── 장면, 인물 ─────────
const key = { L: 0, R: 0, run: 0, sniff: 0, act: 0 };
const TOTAL = ['laundry', 'vacuum', 'bell', 'door', 'parcel', 'lift', 'leaf', 'manhole', 'moto', 'cat', 'kid', 'bigdog', 'thunder'];
let sc = null, cam = 0, camAt = null, pops = [], bits = [], treats = [], timers = [], conds = [], sayNow = null;
let black = 0, blackTo = 0, iris = 0, irisTo = 0, card = null, cutin = null, flash = 0, shakeT = 0, hudOn = false, busy = false, lockChance = true, burr = 0;
const tori = {}, song = {}, man = {}, fear = { v: 20, guard: 0, warned: false, load: 0, was: false };
const PRE = [0, 0, 3, 6, 10, 12, 13]; // 장마다 이미 알고 시작하는 개수
const conf = () => sc && sc.walk ? 1 : save.run.length / TOTAL.length;
const isKnown = id => save.run.includes(id);
const know = id => { if (!save.run.includes(id)) save.run.push(id); if (!save.known.includes(id)) save.known.push(id); keep(); drawKnown(); };
// 처음 한 번만 뜨는 안내. 대사에 덮이지 않게 화면 위에 따로 띄운다
let tipQ = [], tipT = 0, tipRaw = '';
const tip = (id, s) => { if (save.tips.includes(id)) return false; save.tips.push(id); keep(); tipQ.push(s); return true; };
function tipTick(dt) { const b = $('tip'); if (tipT > 0) { tipT -= dt / Math.max(.2, slow); if (tipT <= 0) b.hidden = true; } else if (tipQ.length && !cutin && !card && black < .2) { rich(b, tipRaw = tipQ.shift()); b.hidden = false; tipT = 4.6; } }
const lamp = { on: 1 }; // 호기심 불빛: 한 번도 꺼지지 않는다

const wait = s => new Promise(r => timers.push({ t: T + s, r }));
const until = f => new Promise(r => conds.push({ f, r }));
const pop = (s, x, y, o = {}) => pops.push(Object.assign({ s, x, y, t: 0, d: 1, k: 2, c: '#fff', b: '#c01f4b' }, o));
const bit = (k, x, y, o = {}) => bits.push(Object.assign({ k, x, y, vx: 0, vy: 0, t: 0, d: 1, c: '#fff' }, o));
const hearts = (x, y, n = 3) => { for (let i = 0; i < n; i++) bit('heart', x + (i - (n - 1) / 2) * 12, y, { vy: -26 - Math.random() * 10, vx: (Math.random() - .5) * 12, d: 1.2 + i * .15, c: '#ff6f91' }); };
const sparks = (x, y, n = 10, c = '#ffe27a') => { for (let i = 0; i < n; i++) { const a = i / n * TAU; bit('star', x, y, { vx: Math.cos(a) * (40 + Math.random() * 40), vy: Math.sin(a) * (40 + Math.random() * 40), d: .7 + Math.random() * .4, c }); } };

// 자막. who: t 토리의 속마음, h 사람 말, s 안내
function say(s, who = 't', d) {
  if (sayNow) { const p = sayNow; sayNow = null; p.r(); }
  line(s, who); return new Promise(r => { sayNow = { t: T + (d || 1.5 + s.length * .075), r }; });
}
let lineRaw = '', lineT = 0, goalNow = null, goalT = 0;
function line(s, who) { const L = $('line'); L.className = who; lineRaw = s; $('sub').classList.toggle('none', !s); if (who === 's') rich(L, s); else L.textContent = s; }
const hint = s => { if (s !== goalNow) goalT = T; goalNow = s; if (!sayNow) line(s || '', 's'); }; // 지금 할 일. 대사가 끝나면 다시 보이고, hint(null) 이면 지워진다
const note = (s, d = 4) => say(s, 's', d); // 잠깐 보이는 안내
const skip = () => { if (sayNow && T > .2) { sayNow.t = Math.min(sayNow.t, T + .02); } if (card) card.t = Math.max(card.t, card.d - .25); };

const show = (id, v) => { const b = $(id); if (b) b.classList.toggle('off', !v); };
function setCast(o = {}) {
  Object.assign(tori, { x: 60, dir: 1, v: 0, ph: 0, y: 12, lock: false, wear: '', face: null, sniffing: false, lean: false, lie: 0, beret: false, hop: 0, pawT: 0, hide: false, breath: 1, gasp: false, running: false, runA: 0, snA: 0, prick: 0 }, o.tori);
  Object.assign(song, { x: -200, dir: 1, v: 0, ph: 2, y: 6, on: false, mode: 'stay', wear: '', beret: false, eye: 'open', mouth: 'calm', shake: 0, ear: 1, tail: .9, crouch: 0, seat: 0, goal: 0, runA: 0 }, o.song);
  Object.assign(man, { x: -300, dir: 1, ph: 0, v: 0, on: false, out: false, mode: 'stay', hand: 0, hx: 34, hy: -36, phone: 0, treat: 0, breathe: 0, goal: null }, o.man);
}
function load(o) { // 장면 바꾸기
  timers = []; conds = []; sayNow = null; pops = []; bits = []; treats = []; goalNow = null; camAt = null; cutin = null; card = null; flash = 0; busy = false; slow = 1; black = blackTo = 0; fear.guard = fear.load = 0; fear.warned = fear.was = false;
  sc = Object.assign({ LW: 900, layers: [], things: [], scents: [], lamps: [], noises: [], safe: 60, hud: true, music: 0, floor: 0 }, o); hudOn = sc.hud; setCast(o.cast); sc.mk = typeof o.layers === 'function' ? o.layers : null; if (sc.mk) sc.layers = sc.mk(); if (sc.fluid) sc.fluid(W, H); cam = cl(tori.x - W * .4, 0, Math.max(0, sc.LW - W)); lineRaw = $('line').textContent = ''; tipQ = []; tipT = 0; $('tip').hidden = true;
  snd.level = sc.music; snd.rain(0);
}
const thing = id => sc.things.find(t => t.id === id);
function addThing(id, x, o = {}) { const k = isKnown(id) && !o.fresh ? 1 : 0; const t = Object.assign({ id, x, y: -6, w: TH[id] ? TH[id].w : 20, R: 130, p: 34, k, m: k, done: !!k, o: {}, layer: 'mid', block: true, cap: 0, tw: null, tt: 0, warn: 0, big: 0 }, o); sc.things.push(t); return t; }

// ───────── 겁과 호기심 ─────────
const nose = () => tori.x + tori.dir * 47;
const gap = t => Math.abs(t.x - nose()) - t.w;
const GROW = 1.42;
const rad0 = t => t.R * (1 - .8 * t.k) * (t.shrink || 1), rad = t => rad0(t) * (1 + (GROW - 1) * (t.big || 0)), reach = t => rad0(t) * GROW;
function scare(n) { // 놀람. 기대고 있거나 밤송이가 곁에 있으면 덜하다. 일부는 바닥에 쌓인다
  const L = lv(); n *= L.scare; if (fear.guard > 0) n *= .35; else if (tori.lean) n *= .45;
  fear.v = Math.min(100, fear.v + n); fear.load = Math.min(L.top, fear.load + n * L.stack); shakeT = Math.max(shakeT, n / 90); if (fear.load > 17 && hudOn && !busy) tip('load', '떨림 막대의 줄무늬는 쌓인 놀람이에요. 사람 곁에서 기대면 풀려요.');
}
// 무서운 것은 가끔 움찔한다. 노란 테두리가 먼저 보이고, 다 차면 그늘이 거기까지 커진다
function twitch(dt) {
  const L = lv();
  for (const t of sc.things) {
    if (!t.tw || t.done || t.off || !L.tw) { t.warn = 0; t.big = Math.max(0, t.big - dt * 3); continue; }
    if (busy || tori.lock || Math.abs(t.x - tori.x) > t.R + 210) { t.warn = 0; t.big = Math.max(0, t.big - dt * 3); t.tt = Math.min(t.tt, t.tw.every * L.tw * .5); continue; }
    const every = t.tw.every * L.tw * (t.jit || 1), was = t.warn; t.tt += dt; t.warn = cl((t.tt - every) / L.warn);
    if (t.warn > 0 && !was) { snd.play('warn', cl(1.3 - Math.abs(t.x - tori.x) / 420, .2, 1)); if (gap(t) < reach(t) - 6 && tip('tw', '빨간 테두리 안에 있으면 깜짝 놀라요. ◀ 뒤로!')) { slow = .38; timers.push({ t: T + L.warn, r: () => { slow = 1; } }); } }
    if (t.warn >= 1) {
      t.tt = 0; t.warn = 0; t.big = 1; t.hold = .5; t.jit = .8 + Math.random() * .5; const h = TH[t.id] ? TH[t.id].h : 80, d = gap(t), r = reach(t);
      snd.play(t.tw.fx, t.tw.v || 1); pop(t.tw.s, t.x - t.w * .4, Math.max(96, FY + t.y - h * .62), { d: .8, k: 2, b: '#4a3a78' }); if (t.tw.on) t.tw.on(t);
      if (d < r) { scare(t.tw.jolt * L.jolt * (.6 + .4 * (1 - cl(d / r)))); tori.hop = .75; } else shakeT = Math.max(shakeT, .15);
    }
    if (t.hold > 0) t.hold -= dt; else t.big = Math.max(0, t.big - dt * 2.4);
  }
}
// 깜짝 소리: 귀가 먼저 쫑긋한다. 멈추면 덜 놀라고, 뛰고 있으면 더 놀란다
async function noise(n) {
  const L = lv(); if (!L.noise) return; tori.prick = 1.15; snd.play('prick'); pop('…?', tori.x + tori.dir * 26, FY - 92, { d: 1.1, k: 1, b: '#2a1a55' }); await wait(1.05); if (busy) return;
  const v = Math.abs(tori.v); snd.play(n.fx, n.v || 1); pop(n.s, cam + W * (n.at || .5), Math.max(100, FY - 176), { d: 1.1, b: '#4a3a78' }); scare(17 * L.noise * (tori.running ? 1.5 : v > 8 ? 1 : .5)); tori.hop = .7;
  tip('noise', '귀가 쫑긋하면 곧 소리가 나요. 멈추면 덜 놀라요.'); if (n.say && !sayNow) say(n.say, 't', 2.2);
}
const STEP = [.34, .68, .94];
function feel(dt) {
  const c = conf(), L = lv(), base = mix(27, 5, c) + (sc.dread || 0); let push = 0, in_ = null, best = null, bd = 1e9; const N = nose();
  for (const t of sc.things) {
    if (t.done || t.off) continue; const d = gap(t), r = rad(t);
    if (d < r && !t.quiet) { const q = 1 - Math.max(0, d) / r; push += t.p * (1 - .45 * t.k) * q; in_ = t; }
    const e = Math.abs(t.x - tori.x) - 47 - t.w; if (e < t.R + 95 && e < bd) { bd = e; best = t; } // 등을 돌리고 있어도 냄새 쪽으로 돌아본다
  }
  const away = in_ && Math.sign(tori.v) === -Math.sign(in_.x - tori.x) && Math.abs(tori.v) > 4;
  if (away) push *= .2; else if (tori.running && in_) push *= 1.9; if (tori.sniffing) push *= L.nose; if (fear.guard > 0) push *= .25; push *= L.push;
  const byMan = man.on && Math.abs(man.x - tori.x) < 62, bySong = song.on && song.mode !== 'gone' && Math.abs(song.x - tori.x) < 74;
  let calmR = push > 0 ? 0 : 7 + 9 * c; if (byMan) calmR += 3; if (bySong) calmR += 4; if (tori.sniffing) calmR += 7; if (tori.lean) calmR += 26; calmR *= L.calm;
  fear.load = Math.max(0, fear.load - dt * (tori.lean ? 8 : bySong || byMan ? 2 : push > 0 ? .3 : 1.2));
  if (!busy) { fear.v += push * dt; const lo = (tori.lean ? Math.min(base, 8) : base) + fear.load; fear.lo = lo; if (fear.v > lo) fear.v = Math.max(lo, fear.v - calmR * dt); else fear.v = Math.min(lo, fear.v + 6 * dt); }
  if (fear.guard > 0) { fear.guard -= dt; fear.v = Math.min(fear.v, 42); if (fear.guard <= 0) songBack(); }
  const rdy = chanceOK(); if (rdy && !fear.was) snd.play('ready'); fear.was = rdy;
  // 킁킁: 거리마다 알 수 있는 만큼이 다르다
  tori.target = null;
  if (tori.sniffing && !busy) {
    save.sniff += dt;
    if (best && !best.noSniff && fear.v < 84) {
      const t = best; tori.target = t; tori.dir = t.x > tori.x ? 1 : -1; const d = gap(t), cap = d > .62 * t.R ? STEP[0] : d > .28 * t.R ? STEP[1] : d > 12 ? STEP[2] : 1;
      if (t.k < cap) { t.k = Math.min(cap, t.k + (.17 + .2 * (1 - cl(d / (t.R + 95)))) * dt * L.sniff * (fear.guard > 0 ? 1.5 : 1)); t.cap = 0; }
      else { t.cap += dt; if (t.cap > .35 && !t.told && t.k < 1) { t.told = 1; if (!sayNow) say(['여기선 여기까지만 알겠어. 한 걸음만 더…!', '조금만… 조금만 더 가까이!', '코만 대면 알 것 같아!'][t.k < .5 ? 0 : t.k < .8 ? 1 : 2], 't', 2); setTimeout(() => { t.told = 0; }, 2600); } }
      if (t.k >= 1 && !t.done) learn(t);
    }
    for (const s of sc.scents) if (!s.got && Math.abs(s.x - N) < 46) { s.h = (s.h || 0) + dt; if (s.h > .7) { s.got = true; fear.v = Math.max(0, fear.v - 8); sparks(s.x, FY + tori.y - 14, 7, s.c); if (!save.smells.includes(s.s)) save.smells.push(s.s); keep(); if (!sayNow || $('line').className !== 's') say(s.s, 't', 2.6); if (s.f) s.f(); } }
  }
  for (const t of sc.things) { if (!t.done && !t.noTouch && gap(t) < 10 && t.k >= .9 && !busy) learn(t); t.m += ((t.done ? 1 : t.k * .72) - t.m) * Math.min(1, dt * 5); }
  if (fear.v > 86 && !busy && !lockChance && burr > 0 && !fear.warned && fear.guard <= 0) { fear.warned = true; slow = .22; timers.push({ t: T + .42, r: () => { slow = 1; } }); snd.play('heart', 1.4); }
  if (fear.v < 55) fear.warned = false;
  if (fear.v >= 99.5 && !busy) panic();
  // 혹시 모르는 것을 뒤에 두고 와 버렸으면 알려 준다
  const left = !busy && !tori.lock && sc.things.find(t => !t.done && !t.off && !t.noTouch && tori.x > t.x + 90); fear.lost = left ? (fear.lost || 0) + dt : 0; if (fear.lost > 3) { fear.lost = -6; note('◀ 뒤에 아직 모르는 게 남았어요'); }
}
async function learn(t) {
  if (t.done) return; t.done = true; t.k = 1; busy = true; tori.lock = true; fear.v = Math.min(fear.v, 40); fear.load = Math.max(0, fear.load - 12); tori.sniffing = false; key.sniff = 0; t.warn = t.big = 0; slow = 1; goalNow = null;
  pop('콕', nose() + 4, FY - 62, { d: .7, b: '#ffb347', k: 1 }); snd.play('poof'); await wait(.25);
  for (let i = 0; i < 14; i++) bit('puff', t.x + (Math.random() - .5) * t.w * 2, FY + t.y - Math.random() * (TH[t.id] ? TH[t.id].h : 60) * .8, { vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, d: .8 + Math.random() * .4, c: ['#3a2d60', '#5a4a86', '#fff'][i % 3], s: 6 + Math.random() * 7 });
  snd.play('known'); sparks(t.x, FY + t.y - 50, 14); know(t.id); tori.face = 'happy'; fear.v = Math.min(fear.v, 12);
  if (t.on) await t.on(t); else await wait(1);
  tori.face = null; tori.lock = false; busy = false;
}
const REFRAIN = ['무서워… 그치만 저거 뭐였지?', '무서웠어… 그치만 냄새는 괜찮던데?', '깜짝이야… 그치만 한 번만 더 볼래!', '으으… 그치만 아까보단 작았어!', '무서워… 그치만 궁금해!'];
let refrain = 0;
async function panic(o = {}) {
  if (busy && !o.force) return; busy = true; tori.lock = true; slow = 1; tori.sniffing = tori.lean = false; fear.v = 100; const c = conf(), small = c > .72;
  tori.face = 'panic'; shakeT = .8; const n = small ? 1 : c > .45 ? 2 : 3;
  for (let i = 0; i < n; i++) { snd.play('bark', 1.2 - i * .1); save.bark++; pop(small ? '…웡.' : ['멍!', '멍멍!', '멍!!'][i], tori.x + tori.dir * 62 + i * 6, FY - 66 - i * 16, { d: .75, k: small ? 1 : 2 }); tori.hop = 1; await wait(.3); }
  if (c < .5) { snd.play('whine'); pop('끼잉…', tori.x + tori.dir * 54, FY - 70, { d: .8, k: 1, b: '#4a3a78' }); await wait(.7); }
  blackTo = 1; await wait(.7); const th = sc.things.find(t => !t.done && !t.off && t.block && t.x > tori.x); tori.x = o.x != null ? o.x : Math.min(tori.x, Math.max(sc.safe, sc.back ? sc.back() : th ? Math.min(tori.x - 40, th.x - th.w - rad0(th) * (lv().tw ? GROW : 1) - 72) : tori.x - 90)); if (th && th.id === 'leaf') th.x = Math.max(th.x, Math.min(420, tori.x + 72 + th.w + rad0(th) * GROW)); // 다시 시작하는 자리는 움찔해도 닿지 않는 곳 tori.dir = 1; cam = cl(tori.x - W * .33, 0, Math.max(0, sc.LW - W)); tori.face = null; for (const t of sc.things) if (!t.done) { const keepK = save.level === 'hot' ? 0 : STEP.reduce((m, s) => t.k >= s - .01 ? s : m, 0); t.k = Math.max(keepK, t.k - lv().slip); t.tt = -1.5; /* 노란 점까지 알게 된 것은 잊지 않는다 (매운맛은 잊는다) */ t.warn = t.big = 0; }
  if (th && !o.force) { th.fails = (th.fails || 0) + 1; th.R = Math.max(th.R * .9, 84); }
  if (man.on && !sc.manFar) { man.x = Math.max(30, tori.x - 58); man.dir = 1; }
  if (o.lines) for (const s of o.lines) await say(s, 't', 1.7); else await say(REFRAIN[refrain++ % REFRAIN.length], 't', 1.9);
  if (th && th.fails === 3 && save.level !== 'mild') note('많이 어려우면 ≡ 메뉴에 순한맛도 있어요', 5);
  fear.v = 32; fear.load = Math.min(fear.load, 8); tori.breath = 1; tori.gasp = false; blackTo = 0; keep(); tori.lock = false; busy = false;
}

// ───────── 밤송이 찬스 ─────────
const chanceOK = () => !lockChance && burr > 0 && !busy && fear.v >= lv().at && fear.guard <= 0 && hudOn && !(sc && sc.onChance);
async function chance() {
  if (sc.onChance && sc.onChance()) return; if (!chanceOK()) return;
  busy = true; tori.lock = true; slow = 1; if (/찬스/.test(goalNow)) goalNow = null; burr--; save.song++; keep(); snd.play('chance'); cutin = { who: 'song', t: 0, s: ['밤송이', '찬스!'] }; await wait(1.35); cutin = null;
  const near = song.on && Math.abs(song.x - tori.x) < W * .7; if (!near) song.x = cam - 60; song.on = true; song.seat = 0; song.beret = true; song.mode = 'go'; song.goal = tori.x + 66; song.mouth = 'smile';
  await until(() => Math.abs(song.x - song.goal) < 5); song.dir = -1; hearts(tori.x + 34, FY - 66, 4); snd.play('happy'); fear.guard = lv().guard; fear.load = 0; const f0 = fear.v; for (let i = 0; i < 10; i++) { fear.v = mix(f0, 12, i / 9); await wait(.05); }
  say(['밤송이가 왔어! 심장이 천천히 뛰어.', '밤송이는 안 떨어. 그럼 나도 조금만 떨래.', '밤송이가 먼저 맡아 봐 준대!'][save.song % 3], 't', 2.6); await wait(.6); song.dir = 1;
  let b = null; for (const t of sc.things) if (!t.done && !t.off && !t.noSniff && Math.abs(t.x - tori.x) < 320) b = b || t; if (b) { b.k = Math.min(.92, b.k + .24 * lv().sniff); bit('puff', b.x, FY - 60, { d: .8, s: 9, c: '#5a4a86' }); }
  song.mode = 'with'; busy = false; tori.lock = false;
}
function songBack() { song.beret = false; song.mouth = 'calm'; song.mode = song.home || 'follow'; }

// ───────── 한 걸음 ─────────
function move(dt) {
  const c = conf(); let want = 0, pace = 1, runs = false; tori.stuck = false;
  if (!tori.lock) {
    want = (key.R ? 1 : 0) - (key.L ? 1 : 0); const lean = key.act && tori.actWas !== 2 && canLean(); tori.lean = !!lean; tori.sniffing = !lean && !!key.sniff && !sc.noSniff;
    if (lean) want = 0; else if (tori.sniffing) pace = .35; else if (key.run) { if (!want && !key.L && !key.R) want = tori.dir; runs = !!want && !tori.gasp; }
  } else { tori.sniffing = false; if (!tori.auto) tori.lean = !!tori.leanAuto; }
  if (key.act && !tori.actWas && meal()) { eat(); tori.actWas = 2; } if (tori.actWas !== 2 || !key.act) tori.actWas = key.act; if (tori.actWas === 2) tori.lean = false; // 먹은 다음에는 단추를 뗐다가 다시 눌러야 기댄다
  tori.eatT = Math.max(0, (tori.eatT || 0) - dt); if (tori.eatT > .2 && !tori.auto) want = 0;
  if (tori.auto) { const d = tori.auto - tori.x; if (Math.abs(d) < 3) { tori.auto = null; want = 0; } else want = Math.sign(d); }
  // 달리기: 숨만큼 뛴다. 자신감이 자라면 더 빨리, 더 오래
  tori.running = runs; if (runs) { tori.breath -= dt / mix(2.6, 5, c); if (tori.breath <= 0) { tori.breath = 0; tori.gasp = true; tori.running = runs = false; snd.play('pant'); pop('헥헥', tori.x + tori.dir * 40, FY - 84, { d: 1, k: 1, b: '#b8791f' }); tip('run', '숨이 찼어요. 단추가 다시 차면 또 뛸 수 있어요.'); } } else { tori.breath = Math.min(1, tori.breath + dt / 2.3); if (tori.gasp && tori.breath > .5) tori.gasp = false; }
  let max = (runs ? mix(108, 188, c) : mix(42, 84, c)) * pace * (tori.boost || 1); const f = fear.v / 100;
  if (want) { tori.dir = want; const t = sc.things.find(t => !t.done && !t.off && Math.sign(t.x - tori.x) === want && gap(t) < rad(t)); if (t) max *= 1 - (runs ? .3 : .55) * f; else if (f > .5) max *= 1.15; }
  tori.v += (want * max - tori.v) * Math.min(1, dt * (runs ? 6.5 : 9)); if (Math.abs(tori.v) < 1) tori.v = 0; let nx = tori.x + tori.v * dt;
  for (const t of sc.things) if (!t.done && !t.off && t.block && nx > tori.x && t.x > tori.x) { const lim = t.x - t.w - 47 - 4; if (nx > lim) { nx = Math.max(tori.x, Math.min(nx, lim)); tori.stuck = true; } } // 아직 모르는 것은 지나칠 수 없다
  const x0 = tori.x; tori.x = cl(nx, sc.minX || 24, (sc.maxX || sc.LW) - 40); if (want && Math.abs(tori.v) > 12 && Math.abs(tori.x - x0) < Math.abs(tori.v) * dt * .3) { tori.v = 0; tori.running = false; } // 막히면 제자리걸음 하지 않는다
  const av = Math.abs(tori.v), pd = av < 1 ? 0 : tori.runA > .5 ? (9 + av * .05) * dt : av * dt * .17; const op = tori.ph; tori.ph += pd; if (Math.floor(op / Math.PI) !== Math.floor(tori.ph / Math.PI)) { snd.play(sc.foot || (sc.leafy ? 'rustle' : 'step'), sc.leafy ? .45 : 1); if (tori.runA > .5 && !sc.leafy) bit('puff', tori.x - tori.dir * 26, FY + tori.y - 3, { vx: -tori.dir * 34, vy: -12, d: .45, s: 4, c: '#fff6ea' }); if (sc.leafy && Math.random() < .7) bit('leaf', tori.x - tori.dir * 10, FY + tori.y - 2, { vx: -tori.dir * 20 + (Math.random() - .5) * 40, vy: -40 - Math.random() * 30, d: .9, c: ['#e2524a', '#f08a3e', '#f3c044'][Math.random() * 3 | 0], g: 120 }); }
  // 사람: 줄은 늘 느슨하게, 앞서 가지 않는다
  if (man.on) { let mv = 0; if (man.goal != null) { const d = man.goal - man.x; if (Math.abs(d) < 4) { man.goal = null; } else mv = Math.sign(d) * 62; } else if (man.mode === 'follow') { const d = tori.x - 74 - man.x; if (d > 26) mv = Math.min(tori.runA > .3 || d > 120 ? 240 : 110, 30 + d * (d > 60 ? 1.7 : 1) + (tori.runA > .3 ? Math.max(0, tori.v) * .6 : 0)); else if (d < -70) mv = -46; } man.v += (mv - man.v) * Math.min(1, dt * 6); man.x += man.v * dt; if (Math.abs(man.v) > 6) man.dir = man.v > 0 ? 1 : -1; else if (tori.lean) man.dir = tori.x > man.x ? 1 : -1; man.ph += Math.abs(man.v) * dt * .055; const hand = tori.lean ? 1 : man.handTo || 0; man.hand += (hand - man.hand) * Math.min(1, dt * 7); if (tori.lean) { man.hx = cl(Math.abs(tori.x - man.x) / 1.32 - 4, 12, 40); man.hy = -39 + Math.sin(T * 5) * 2; } }
  if (song.on) { let mv = 0; if (song.mode === 'go') { const d = song.goal - song.x; mv = Math.abs(d) < 5 ? 0 : Math.sign(d) * 190; } else if (song.mode === 'with') { const d = tori.x + 66 - song.x; mv = Math.abs(d) < 8 ? 0 : cl(d * 3, -120, 120); } else if (song.mode === 'follow') { let q = tori.x + (sc.songLead || 100); const b = sc.things.find(t => !t.done && !t.off && t.block && t.x > tori.x && t.x - t.w - 40 < q); if (b) { q = b.x - b.w - 44; if (q < tori.x + 88) q = tori.x - 74; } const d = q - song.x; if (Math.abs(d) > (b ? 14 : 30)) song.go = 1; if (Math.abs(d) < 5) song.go = 0; mv = Math.abs(tori.v) > 30 && (tori.runA > .3 || !b) ? cl(tori.v + d * (tori.runA > .3 ? 3 : 1.6), -250, b ? 160 : 290) : song.go ? cl(d * 2.2, -120, d > 120 ? 250 : 130) : 0; } else if (song.mode === 'home') { const d = song.homeX - song.x; if (Math.abs(d) < 5) { song.mode = 'stay'; song.seat = song.homeSeat || 0; } else mv = Math.sign(d) * 80; } song.v += (mv - song.v) * Math.min(1, dt * 8); song.x += song.v * dt; if (Math.abs(song.v) > 8) song.dir = song.v > 0 ? 1 : -1; else if (song.mode === 'follow' && song.x < tori.x) song.dir = 1; song.runA += ((Math.abs(song.v) > 116 ? 1 : 0) - song.runA) * Math.min(1, dt * 9); song.ph += Math.abs(song.v) * dt * (song.runA > .5 ? .085 : .15); }
}
// 닭고기가 입 닿는 데 있으면 기대기 단추가 먹기 단추로 바뀐다
const meal = () => tori.lock || !(hudOn || sc.walk) ? null : treats.find(t => !t.eaten && t.t > .5 && (Math.abs(t.x - nose()) < 38 || Math.abs(t.x - tori.x) < 56));
function eat() {
  const t = meal(); if (!t) return; if (fear.v >= lv().eat) { if (T > (t.no || 0)) { t.no = T + 4; say('으으, 지금은 닭고기도 못 먹겠어… 잠깐만!', 't', 2.6); } return; }
  t.eaten = true; tori.dir = t.x >= tori.x ? 1 : -1; tori.eatT = .75; tori.v = 0; snd.play('treat'); pop('냠!', t.x + tori.dir * 10, FY - 44, { d: .7, k: 1, b: '#b8791f' }); hearts(tori.x + tori.dir * 30, FY - 58, 3); fear.v = Math.max(5, fear.v - 16); fear.load = Math.max(0, fear.load - 6); t.r();
}
const canLean = () => { if (meal()) return false; if (sc.act) { const a = sc.act(); if (a) return a.lean; } if (sc.rest && sc.rest.some(r => Math.abs(r.x - tori.x) < r.w)) return true; return (man.on && Math.abs(man.x - tori.x) < 70) || (song.on && song.mode !== 'go' && !song.seat && Math.abs(song.x - tori.x) < 60 && fear.v > 20); };
function actLabel() { if (meal()) return '먹기'; if (sc.act) { const a = sc.act(); if (a) return a.s; } return '기대기'; }

// ───────── 지금 누를 단추 추천 ─────────
// [단추들, 까닭]. 장면이 정한 것(sc.rec), 간식, 위험, 떨림, 냄새, 다음 길 순서로 고른다
const ARW = { L: '◀', R: '▶' }, toward = x => x < tori.x ? 'L' : 'R';
const shelters = () => [...(man.on && !sc.manFar ? [man.x] : []), ...(sc.rest || []).map(r => r.x)];
function restRec(why) { if (canLean()) return ['act', why + ' 기대기를 꾹']; const s = shelters().sort((a, b) => Math.abs(a - tori.x) - Math.abs(b - tori.x))[0]; if (s == null || Math.abs(s - tori.x) > 460) return ['L', why + ' ◀ 잠깐 물러나요']; const k = toward(s); return [k, why + ' ' + ARW[k] + (s === man.x ? ' 사람 곁으로' : ' 소파 옆으로')]; }
function fromGoal() { // 안내 글에 적힌 단추
  const g = goalNow || '', k = /찬스/.test(g) ? 'song' : /달리기/.test(g) ? 'run' : /멍!|앉아 있기/.test(g) ? 'act' : /킁킁/.test(g) ? 'sniff' : /▶/.test(g) ? 'R' : /◀/.test(g) ? 'L' : null; return k;
}
let resting = false, sprint = false;
// 남은 일이 없으면 다음 자리로. 길이 멀고 숨이 차 있으면 달리기도 같이
function way() { const left = (sc.maxX || sc.LW) - 40 - tori.x; if (left < 24) return null; sprint = !tori.gasp && left > (sprint ? 90 : 240) && tori.breath > (sprint ? .3 : .97) && (now > 1 || save.tips.includes('run0')); return [sprint ? 'R run' : 'R', null]; }
function suggest() {
  if (!sc || save.norec || card || cutin || iris < .6) return null; if (sc.walk) return walkRec(); if (!hudOn) { const k = sayNow ? null : fromGoal(); return k ? [k, null] : null; } if (tori.lock || busy) return null;
  const f = fear.v, gd = fear.guard > 0, w = gd ? null : sc.things.find(t => t.warn > .1 && !t.done && !t.off && gap(t) < reach(t) + 5);
  if (w) { const k = w.x > tori.x ? 'L' : 'R', d = k === 'L' ? -1 : 1; return [tori.dir === d ? k + ' run' : k, '테두리 밖으로! ' + ARW[k], 1]; }
  if (tori.prick > .08 && !gd) return ['', '귀가 쫑긋! 잠깐 멈춰요', 1];
  if (meal()) { resting = false; return f < lv().eat ? ['act', '닭고기다! 먹기를 눌러요'] : restRec('떨려서 못 먹겠대요.'); }
  if (T < (sc.give || 0)) return ['', null]; // 닭고기가 날아오는 동안에는 기다린다
  if (sc.rec) { const r = sc.rec(); if (r !== undefined) return r; }
  if (gd) resting = false; else if (f > 62) { if (chanceOK()) return ['song', '많이 떨려요. 밤송이 찬스!']; resting = true; } else if (f < 34 + fear.load * .5) resting = false; if (resting) return restRec('떨림부터 가라앉혀요.');
  const c = treats.find(t => !t.eaten && t.t > .5 && Math.abs(t.x - tori.x) < 240); if (c) { const k = toward(c.x); return [k, '닭고기 쪽으로 ' + ARW[k]]; }
  if (sc.to != null) { const d = sc.to - tori.x; if (Math.abs(d) > 14) return [d > 0 ? 'R' : 'L', null]; }
  let t = null; for (const q of sc.things) if (!q.done && !q.off && !q.noTouch && (!t || Math.abs(q.x - tori.x) < Math.abs(t.x - tori.x))) t = q;
  if (t && Math.abs(t.x - tori.x) < t.R + 330) {
    const k = toward(t.x), d = Math.abs(t.x - tori.x) - 47 - t.w, top = d > .62 * t.R ? STEP[0] : d > .28 * t.R ? STEP[1] : d > 12 ? STEP[2] : 1;
    if (d < t.R + 80 && t.k < top - .006 && !t.noSniff) return ['sniff', t.k < .02 ? '냄새가 닿아요. 킁킁을 꾹' : '킁킁을 꾹 누르고 있어요'];
    if (t.id === 'bigdog' && t.o.away < .6 && d < rad(t) + 34) return ['', '눈이 마주쳤어요. 가만히 있어요']; return [d > t.R + 200 ? k + ' run' : k, d < t.R + 80 ? '한 걸음 더 ' + ARW[k] : ARW[k] + ' 가까이 가 볼까요'];
  }
  const g = fromGoal(); if (g === 'act' || g === 'sniff' && !t) return [g, null]; return way();
}
let recKey = '', recSay = null, recNew = '', recAge = 0;
function recTick(dt) { // 깜박이지 않게, 급한 것이 아니면 잠깐 지켜보고 바꾼다
  const r = suggest(), k = r ? r[0] || '' : '', s = r ? r[1] : null, id = k + '|' + (s || ''); if (id !== recNew) { recNew = id; recAge = 0; } recAge += dt / Math.max(.2, slow);
  if ((r && r[2]) || recAge > .28) { recKey = k; recSay = s; }
}

function step(dt) {
  dt *= slow; T += dt;
  for (let i = timers.length - 1; i >= 0; i--) if (timers[i].t <= T) { const q = timers.splice(i, 1)[0]; q.r(); }
  for (let i = conds.length - 1; i >= 0; i--) if (conds[i] && conds[i].f()) { const q = conds.splice(i, 1)[0]; q.r(); }
  if (sayNow && sayNow.t <= T) { const q = sayNow; sayNow = null; lineT = T + .8; q.r(); }
  recTick(dt); if (!sayNow && T > lineT) { const q = recSay && !(goalNow && T < goalT + 3.4) ? recSay : goalNow || ''; if (lineRaw !== q) line(q, 's'); } // 지나간 대사가 다음 장면까지 남아 있지 않게
  if (!sc) return;
  move(dt); if (hudOn) { twitch(dt); feel(dt); for (const n of sc.noises) if (!n.hit && !sc.hush && !busy && !tori.lock && tori.x > n.x) { n.hit = 1; noise(n); } } if (sc.tick) sc.tick(dt);
  for (const t of treats) { t.t += dt; if (t.t < .45) { t.x = mix(t.x0, t.x1, t.t / .45); t.y = mix(t.y0, FY + tori.y, t.t / .45) - Math.sin(t.t / .45 * Math.PI) * 26; } else { t.x = t.x1; t.y = FY + tori.y; if (!t.eaten && t.t > 6 && Math.abs(t.x - tori.x) > 150) { t.eaten = true; if (!sayNow) say('앗, 내 닭고기! 밤송이가 먹었어!', 't', 2); t.r(); } } } // 두고 가 버리면 밤송이 차지
  treats = treats.filter(t => !t.eaten);
  for (const l of [pops, bits]) for (const p of l) { p.t += dt; if (p.vx != null && l === bits) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) p.vy += p.g * dt; } } pops = pops.filter(p => p.t < p.d); bits = bits.filter(p => p.t < p.d);
  black += cl(blackTo - black, -dt * 2.4, dt * 2.4); iris += cl(irisTo - iris, -dt * 1.9, dt * 1.9); flash = Math.max(0, flash - dt * 1.6); shakeT = Math.max(0, shakeT - dt); tori.hop = Math.max(0, tori.hop - dt * 4);
  if (card) { card.t += dt; if (card.t > card.d) { const c = card; card = null; c.r(); } } if (cutin) cutin.t += dt;
  const ra = tori.runA, sees = !tori.lock && sc.things.some(t => !t.done && !t.off && !t.hide && t.x > tori.x && t.x - tori.x < t.R + 130); tori.see = (tori.see || 0) + ((sees ? 1 : 0) - (tori.see || 0)) * Math.min(1, dt * 2.4); let tx = camAt != null ? camAt - W / 2 : tori.x - W * mix(tori.dir > 0 ? mix(.33, .26, ra) : mix(.5, .58, ra), W < 400 ? Math.max(.21, 58 / W) : .33, tori.see); if (sc.eye != null && camAt == null) tx = Math.max(tx, Math.min(sc.eye + 44 - W, tori.x - cl(W * .2, 40, 58))); cam += (cl(tx, 0, Math.max(0, sc.LW - W)) - cam) * Math.min(1, dt * (sc.zoom ? 16 : camAt != null ? 3 : mix(2.6, 4.4, ra)));
  tori.runA += ((tori.running || sc.zoom ? 1 : 0) - tori.runA) * Math.min(1, dt * 9); tori.prick = Math.max(0, tori.prick - dt);
  tori.snA = (tori.snA || 0) + ((tori.sniffing ? 1 : 0) - (tori.snA || 0)) * Math.min(1, dt * 11);
  tori.beat = (tori.beat || 0) + dt; if (fear.v > 46 && tori.beat > mix(1, .42, cl((fear.v - 46) / 54)) && hudOn) { tori.beat = 0; snd.play('heart', cl((fear.v - 30) / 90)); }
  if (tori.sniffing) { tori.sn = (tori.sn || 0) + dt; if (tori.sn > .42) { tori.sn = 0; snd.play('sniff'); } } else tori.sn = .4;
  snd.fear = hudOn ? fear.v : 0; snd.tick(); tipTick(dt); ui(dt);
}
const drop = (x, from) => new Promise(r => { const h = from || { x: man.on ? man.x + man.dir * 40 : x, y: FY - 130 }; treats.push({ x0: h.x, y0: h.y, x1: x, x: h.x, y: h.y, t: 0, r }); });
