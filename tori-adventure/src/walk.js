// ───────── 자유 산책: 이야기가 끝난 뒤. 다섯 가지 날, 냄새 서른 개 ─────────
const DAYS = ['sun', 'dusk', 'rain', 'snow', 'night'], DAYN = { sun: '맑은 날', dusk: '노을 질 때', rain: '비 갠 뒤', snow: '눈 오는 날', night: '별 뜬 밤' };
const OUTFIT = { stripe: ['분홍 줄무늬', null], sky: ['하늘색 조끼', 'sun'], dusk: ['노을 스웨터', 'dusk'], rain: ['노란 우비', 'rain'], snow: ['눈꽃 스웨터', 'snow'], night: ['별 잠옷', 'night'] };
// [이름, 찾는 법, 토리의 말]. g 길 위, p 더미 속(달려서 헤친다), d 땅속(밤송이가 판다), f 친구
const NOSE = {
  sun1: ['식빵 귀퉁이', 'g', '식빵이야. 참새 다섯이 한 입씩!'], sun2: ['야구공', 'g', '공이다! 아이 셋이 번갈아 던졌어.'], sun3: ['햇볕 든 돌', 'g', '돌이 따뜻해. 해가 오래 앉아 있었나 봐.'],
  sun4: ['고무 오리', 'p', '낙엽 속에 오리! 목욕하다 나왔나 봐.'], sun5: ['묻어 둔 껌', 'd', '땅속에 껌! 산이가 묻어 두고 잊었대.'], sun6: ['산이', 'f', '산이한테 햇볕 냄새가 나. 세 시간 치!'],
  dusk1: ['떡볶이 국물', 'g', '빨간 국물! 코가 매워. 그래도 한 번 더.'], dusk2: ['팝콘', 'g', '팝콘이 눅눅해. 슬픈 영화였나 봐.'], dusk3: ['바퀴 자국', 'g', '자전거야. 바다에서 왔나? 짠 냄새가 나.'],
  dusk4: ['진짜 밤송이', 'p', '밤송이다! …아니, 진짜 밤송이.'], dusk5: ['오래된 구슬', 'd', '유리구슬! 묻은 아이는 이제 어른 냄새겠지.'], dusk6: ['삑삑 신발 아이', 'f', '오늘은 딸기 말고 귤 냄새야!'],
  rain1: ['지렁이', 'g', '지렁이! 비가 오면 이사하는 애야.'], rain2: ['젖은 우산', 'g', '우산 하나를 둘이 썼어. 한쪽씩만 젖었네.'], rain3: ['씻은 흙', 'g', '흙이 방금 씻었어. 제일 좋은 냄새!'],
  rain4: ['웅덩이 속 하늘', 'p', '첨벙! 하늘이 여기까지 내려와 있었어.'], rain5: ['까먹은 감자', 'd', '감자야! 심은 사람만 까먹고, 감자는 안 까먹었어.'], rain6: ['택배 기사님', 'f', '상자는 하나도 안 젖었어. 기사님만 젖었어.'],
  snow1: ['장갑 한 짝', 'g', '장갑 한 짝! 다른 한 짝이 찾고 있을 텐데.'], snow2: ['군고구마', 'g', '군고구마! 품에 안고 뛰어간 사람이 있어.'], snow3: ['참새 발자국', 'g', '참새가 걷다가… 여기서 뚝. 날았구나!'],
  snow4: ['눈사람 코', 'p', '눈 속에 당근! 눈사람 코였나 봐.'], snow5: ['눈 밑의 봄', 'd', '눈 밑에서 초록 냄새가 나. 벌써 봄이 있어!'], snow6: ['길고양이', 'f', '안녕! 오늘은 내가 먼저 앉았어.'],
  night1: ['라면', 'g', '라면이야! 누가 창문을 열고 끓였어.'], night2: ['늦은 구두', 'g', '구두! 오늘 제일 늦게 온 사람이야. 고생했어.'], night3: ['나방의 춤', 'g', '나방이 여기서 춤췄어. 밤새 출 거래.'],
  night4: ['동그란 자리', 'p', '낙엽 속이 따뜻해. 누가 동그랗게 자고 갔어.'], night5: ['매미 아기', 'd', '매미 아기야. 여름까지 잔대. 쉿, 다시 덮어 줘.'], night6: ['마지막 치킨', 'f', '마지막 배달이래. 빈 상자도 좋은 냄새가 나.'],
};
const NIDS = Object.keys(NOSE), ofDay = d => NIDS.filter(k => k.startsWith(d)), gotOf = d => ofDay(d).filter(k => save.nose.includes(k)).length, owns = id => !OUTFIT[id][1] || gotOf(OUTFIT[id][1]) === 6;
const HIDE = { g: '길 위 어딘가', p: '더미 속', d: '땅속 깊이', f: '친구 곁' };
// 냄새 그림. 가운데가 0,0 이고 반지름이 13쯤
const ICON = {
  sun1: g => { pa(g, 'M-11 9 L-11 -3 C-15 -11 -4 -13 0 -12 C5 -13 15 -10 11 -3 L11 9 Z', '#c98842', LK); pa(g, 'M-8.6 6.6 L-8.6 -3 C-11 -8.6 -4 -10 0 -9.4 C4 -10 11 -8 8.6 -3 L8.6 6.6 Z', '#fff0cf'); el(g, 11, -9, 5, 5, '#fff6ea'); el(g, 6, -13, 4, 4, '#fff6ea'); },
  sun2: g => { el(g, 0, 0, 11, 11, '#fffdf7', 0, LK); cv(g, -8, -7, -2, -4, -2, 4, -8, 7, 1.5, '#e2524a'); cv(g, 8, -7, 2, -4, 2, 4, 8, 7, 1.5, '#e2524a'); },
  sun3: g => { for (let i = 0; i < 5; i++) { const a = -Math.PI * (.14 + i * .18); ln(g, [Math.cos(a) * 11, 2 + Math.sin(a) * 9, Math.cos(a) * 14.5, 2 + Math.sin(a) * 13], 2, '#ffb52e'); } pa(g, 'M-12 9 C-14 2 -8 -5 0 -5 C8 -6 14 1 12 9 Z', '#b3aaa6', LK); pa(g, 'M-7 2 C-5 -2 1 -3 4 -2 C1 0 -3 1 -7 2 Z', '#d8d0ca'); },
  sun4: g => { pa(g, 'M-13 2 C-10 4 -7 3 -5 1 C0 -1 7 -1 11 3 C12 9 6 12 -1 12 C-8 12 -13 8 -13 2 Z', '#ffd34d', LK); el(g, 4, -5, 7, 6.6, '#ffd34d', 0, LK); pa(g, 'M9 -6 L15.5 -4.4 L9.6 -1.6 Z', '#ff8f3d', LK); el(g, 5.6, -6.6, 1.4, 1.7, LK); cv(g, -6, 6, -3, 8, 1, 8, 4, 5, 1.5, '#dfa41e'); },
  sun5: g => at(g, 0, 0, -.5, g => { for (const s of [-1, 1]) for (const t of [-1, 1]) el(g, s * 9, t * 3.4, 4.2, 4, '#fff3d8', 0, LK); ln(g, [-8, 0, 8, 0], 6.4, '#fff3d8', LK); ln(g, [-7, 0, 7, 0], 6.4, '#fff3d8'); ln(g, [-6, -1.6, 5, -1.6], 1.2, '#fff'); }),
  sun6: g => { el(g, -9, -3, 5, 8, '#e3dcd4', .3, LK); el(g, 9, -3, 5, 8, '#e3dcd4', -.3, LK); el(g, 0, 0, 11, 10, '#fffdf7', 0, LK); cv(g, -7, -2, -6, 0, -3, 0, -2, -2, 1.6, LK); cv(g, 2, -2, 3, 0, 6, 0, 7, -2, 1.6, LK); el(g, 0, 3.4, 2.8, 2, LK); cv(g, -3, 6, -2, 7.4, 2, 7.4, 3, 6, 1.3, LK); },
  dusk1: g => { ln(g, [3, -4, 9, -15], 1.8, '#d9b27a', LK); pa(g, 'M-10 -4 L10 -4 L6.6 12 L-6.6 12 Z', '#fffdf7', LK); el(g, 0, -4, 10, 3.6, '#e2402f', 0, LK); ln(g, [-6, -5.4, -1, -4], 3.4, '#ff8a5c'); ln(g, [1, -3, 6, -4.6], 3.4, '#ff8a5c'); g.fillStyle = '#e2524a'; g.fillRect(-7, 3, 14, 2.4); },
  dusk2: g => { for (const [x, y, r] of [[-6, -6, 4], [0, -9, 5], [6, -6, 4.4], [-2, -5, 4], [4, -11, 3.4]]) el(g, x, y, r, r * .9, '#fff3c9', 0, LK); for (const [x, y] of [[-6, -6], [0, -9], [5, -6]]) el(g, x, y + 1, 1.8, 1.4, '#f3c86a'); const P = pa(g, 'M-10 -4 L10 -4 L7 12 L-7 12 Z', '#fffdf7', LK); cut(g, P, g => { g.fillStyle = '#e2524a'; for (const x of [-9, -2, 5]) g.fillRect(x, -5, 3.6, 18); }); },
  dusk3: g => { el(g, 0, 0, 12, 12, '#3a3f55', 0, LK); el(g, 0, 0, 9, 9, '#fff0dc'); for (let i = 0; i < 6; i++) ln(g, [0, 0, Math.cos(i * 1.047) * 9, Math.sin(i * 1.047) * 9], 1.1, '#8f97aa'); el(g, 0, 0, 2.6, 2.6, '#e2524a', 0, LK); },
  dusk4: g => { g.fillStyle = '#7f9f3f'; g.beginPath(); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, q = i % 2 ? 9 : 14; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } g.fill(); el(g, 0, 1, 7.6, 7, '#e9d9a0'); pa(g, 'M-6 2 C-6 -4 6 -4 6 2 C6 7 -6 7 -6 2 Z', '#7a4326', LK); el(g, -2, 0, 1.6, 1.1, '#c98a5c'); },
  dusk5: g => { el(g, 0, 0, 11, 11, '#8fd0e0', 0, LK); cv(g, -7, 3, -2, -8, 3, 8, 8, -3, 4.4, '#e2556f'); cv(g, -8, -1, -3, -9, 1, 5, 7, -6, 2, '#ffe29a'); el(g, -4, -5, 2.8, 2, '#ffffffd0', -.6); },
  dusk6: g => { el(g, 0, 2, 12, 10, '#ffa02e', 0, LK); el(g, -4, -1, 3.4, 2.2, '#ffc56e', -.4); ln(g, [0, -8, 0, -11], 2, '#6b4a2a'); pa(g, 'M0 -9 C4 -14 10 -13 11 -10 C8 -7 3 -7 0 -9 Z', '#6f9f54', LK); for (const [x, y] of [[4, 4], [-3, 6], [7, 0]]) el(g, x, y, .8, .8, '#d97a12'); },
  rain1: g => { const S = c => cv(g, -12, 6, -7, -10, -1, 14, 5, 0, c === LK ? 9 : 7, c === LK ? soft('#ee9a9a', '#000') : c); S(LK); S('#ee9a9a'); ln(g, [5, 0, 10, -6], 7, '#ee9a9a'); el(g, 10, -6, 4.6, 4.4, '#ee9a9a', 0, LK); el(g, 9, -7, 1, 1.4, LK); el(g, 12.4, -7, 1, 1.4, LK); cv(g, 9, -4, 10, -3, 11, -3, 12, -4, 1.1, LK); cv(g, -5, -1, -4, 1, -4, 2, -5, 4, 2, '#d97a84'); },
  rain2: g => { ln(g, [0, -8, 0, 9, 4, 12, 7, 9], 2.2, '#6b4a2a', LK); pa(g, 'M-14 0 C-13 -16 13 -16 14 0 C10 -3 8 -3 5 0 C2 -3 -2 -3 -5 0 C-8 -3 -10 -3 -14 0 Z', '#5b8fc4', LK); pa(g, 'M-5 0 C-5 -8 -2 -12 0 -13 C2 -12 5 -8 5 0 C2 -3 -2 -3 -5 0 Z', '#8fbbe0'); for (const x of [-10, 11]) el(g, x, 6, 1.6, 2.4, '#7fc3e8', 0, LK); },
  rain3: g => { pa(g, 'M-14 10 C-12 0 -5 -3 0 -3 C6 -3 13 1 14 10 Z', '#7f5236', LK); for (const [x, y] of [[-6, 5], [2, 3], [7, 7]]) el(g, x, y, 1.8, 1.2, '#a5744e'); for (const [x, y] of [[-6, -9], [2, -12], [8, -7]]) pa(g, `M${x} ${y - 4} C${x + 4} ${y + 1} ${x + 2} ${y + 4} ${x} ${y + 4} C${x - 2} ${y + 4} ${x - 4} ${y + 1} ${x} ${y - 4} Z`, '#8fd0f0', LK); },
  rain4: g => { el(g, 0, 3, 14, 8, '#7fbfe4', 0, LK); el(g, -4, 3, 5, 2.4, '#fff'); el(g, 0, 1.4, 4, 2.4, '#fff'); el(g, 7, 6, 3, 1.4, '#fff'); for (const [x, y] of [[-9, -8], [0, -11], [9, -8]]) el(g, x, y, 1.7, 2.6, '#7fbfe4', x * .05, LK); },
  rain5: g => { pa(g, 'M-12 2 C-13 -7 -3 -9 3 -8 C11 -8 14 0 11 6 C8 12 -2 11 -6 10 C-10 9 -12 7 -12 2 Z', '#d6a665', LK); for (const [x, y] of [[-5, 1], [3, 5], [6, -2]]) el(g, x, y, 1.6, 1, '#a87a3e'); ln(g, [-1, -8, -2, -13], 2, '#8cbb67', LK); el(g, -5, -13, 3, 1.8, '#8cbb67', .4, LK); el(g, 1.4, -14, 3, 1.8, '#8cbb67', -.5, LK); },
  rain6: g => { box(g, -11, -6, 22, 17, '#d9a566', LK); g.fillStyle = '#f3dcae'; g.fillRect(-2.4, -6, 5, 17); g.fillStyle = '#c28c4b'; g.fillRect(-11, 7, 22, 4); pa(g, 'M9 -15 C13 -10 11 -7 9 -7 C7 -7 5 -10 9 -15 Z', '#8fd0f0', LK); },
  snow1: g => { pa(g, 'M-8 5 L-8 -4 C-8 -13 7 -13 7 -4 L7 -2 C10 -6 15 -3 12 1 L7 6 Z', '#e2524a', LK); box(g, -9, 5, 17, 6, '#fffdf7', LK); star(g, -1, -4, 4.4, '#fff3d8'); },
  snow2: g => { at(g, 0, 3, -.35, g => { pa(g, 'M-14 0 C-9 -8 9 -8 14 0 C9 8 -9 8 -14 0 Z', '#a0466a', LK); pa(g, 'M0 -6.6 C7 -6 11 -3 14 0 C10 5 5 6.4 0 6.4 L-2 2 L1 -1 L-2 -4 Z', '#ffcb4d', LK); }); cv(g, -4, -8, -7, -11, -1, -12, -4, -15, 1.6, '#cbb8c0'); cv(g, 4, -9, 1, -12, 7, -13, 4, -16, 1.6, '#cbb8c0'); },
  snow3: g => { for (const [x, y, a] of [[-7, 8, .5], [2, 1, .7], [9, -8, .5]]) at(g, x, y, a, g => { ln(g, [0, 5, 0, -4], 1.9, '#6f86ad'); ln(g, [0, 1, -4, -3], 1.9, '#6f86ad'); ln(g, [0, 1, 4, -3], 1.9, '#6f86ad'); }); },
  snow4: g => at(g, 0, 0, .6, g => { ln(g, [-9, 0, -14, -4], 2.4, '#6f9f54', LK); ln(g, [-9, 0, -15, 1], 2.4, '#6f9f54', LK); pa(g, 'M-10 -5 C-4 -6 6 -3 14 0 C6 3 -4 6 -10 5 C-12 2 -12 -2 -10 -5 Z', '#ff8f3d', LK); for (const x of [-5, 0, 5]) ln(g, [x, -2.6, x + 1, .4], 1.2, '#d96a1c'); }),
  snow5: g => { ln(g, [0, 6, 0, -5], 2.6, '#6f9f54', LK); pa(g, 'M0 -4 C-3 -12 -11 -12 -13 -8 C-10 -3 -4 -2 0 -4 Z', '#8cc864', LK); pa(g, 'M0 -4 C3 -13 11 -13 13 -9 C10 -4 4 -2 0 -4 Z', '#a9dc80', LK); pa(g, 'M-14 11 C-12 3 -4 3 0 6 C5 2 13 4 14 11 Z', '#fff', LK); },
  snow6: g => { pa(g, 'M-11 -2 L-11 -14 L-3 -8 Z', '#e8a25a', LK); pa(g, 'M11 -2 L11 -14 L3 -8 Z', '#c97b4b', LK); el(g, 0, 1, 12, 10, '#e8a25a', 0, LK); el(g, 0, 5, 6, 4.4, '#fff6ea'); cv(g, -8, 0, -7, 2, -4, 2, -3, 0, 1.6, LK); cv(g, 3, 0, 4, 2, 7, 2, 8, 0, 1.6, LK); el(g, 0, 3.4, 1.4, 1, '#e08a8a'); cv(g, -2, 5.6, -1, 6.8, 1, 6.8, 2, 5.6, 1.1, LK); },
  night1: g => { cv(g, -4, -8, -7, -11, -1, -12, -4, -16, 1.6, '#c9bcd0'); cv(g, 4, -8, 1, -11, 7, -12, 4, -16, 1.6, '#c9bcd0'); pa(g, 'M-14 -4 L14 -4 C13 6 7 11 0 11 C-7 11 -13 6 -14 -4 Z', '#e2524a', LK); el(g, 0, -4, 14, 4, '#ffb35c', 0, LK); for (const x of [-7, -2, 3]) cv(g, x, -5, x + 1, -2.6, x + 4, -6.6, x + 5, -4, 1.6, '#ffe9a8'); ln(g, [2, -5, 13, -13], 1.6, '#a8743e'); },
  night2: g => { pa(g, 'M-13 8 L-13 -7 L-3 -7 C-2 -1 4 1 10 2 C14 3 14 6 14 8 Z', '#4a4f68', LK); g.fillStyle = '#2d3044'; g.fillRect(-13, 7, 27, 3.4); ln(g, [-2, -3, 2, -5], 1.3, '#cdd3e0'); ln(g, [1, 0, 5, -2.4], 1.3, '#cdd3e0'); },
  night3: g => { for (const s of [-1, 1]) { pa(g, `M0 -2 C${s * 5} -13 ${s * 15} -11 ${s * 14} -3 C${s * 13} 2 ${s * 6} 3 0 1 Z`, '#ecd9b4', LK); pa(g, `M0 1 C${s * 6} 2 ${s * 10} 6 ${s * 7} 10 C${s * 4} 11 ${s} 7 0 3 Z`, '#d9bd8c', LK); el(g, s * 8.6, -5.4, 2.4, 2.2, '#a8743e'); cv(g, s, -6, s * 2, -10, s * 4, -12, s * 6, -12, 1.2, LK); } el(g, 0, 0, 2.6, 7, '#8a6a4a', 0, LK); },
  night4: g => { el(g, 0, 3, 14, 9, '#d9692c', 0, LK); el(g, 0, 3, 8.4, 5, '#8f4a26'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; el(g, Math.cos(a) * 11, 3 + Math.sin(a) * 7, 3.4, 1.8, LEAF[i % 4], a + 1); } cv(g, -3, -9, -5, -11, 0, -12, -2, -15, 1.5, '#cbb8c0'); },
  night5: g => { el(g, 1, 2, 8, 10, '#c98b4a', 0, LK); for (const y of [1, 5, 8.6]) cv(g, -6, y, -2, y + 2, 4, y + 2, 8, y, 1.4, '#8f5a2a'); el(g, 1, -7, 6, 4.6, '#dba05c', 0, LK); cv(g, -3, -8, -2.4, -6.6, -.6, -6.6, 0, -8, 1.4, LK); cv(g, 2.4, -8, 3, -6.6, 4.8, -6.6, 5.4, -8, 1.4, LK); ln(g, [-6, 0, -11, -3], 1.8, '#8f5a2a'); ln(g, [8, 0, 13, -3], 1.8, '#8f5a2a'); ptxt(g, 'z', 12, -11, '#8f86b8', 1); },
  night6: g => { box(g, -12, -7, 24, 18, '#ffd34d', LK); g.fillStyle = '#e8463f'; g.fillRect(-12, -1, 24, 7); pa(g, 'M-13 -7 L-9 -13 L13 -13 L12 -7 Z', '#ffe48a', LK); heart(g, 0, 2.6, .9, '#fff6ea'); cv(g, -4, -15, -6, -17, -1, -18, -3, -21, 1.5, '#cbb8c0'); },
};

// ── 산책길 그림 ──
const TONE = { dusk: '#ffcdb0', rain: '#ccd9e7', night: '#5c67b4' }, WLW = 1760; // 하늘 밖의 그림에 곱하는 색
const LEAFS = D => D === 'snow' ? [['#a5b6cf', '#dbe5f1', '#fff'], ['#b0c0d6', '#e4ecf5', '#fff']] : [ORG, YEL, RED, ORG, YEL];
function tone(g, c) { if (!c) return g; const w = g.canvas.width, h = g.canvas.height, m = mk(w, h); m.drawImage(g.canvas, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.drawImage(m.canvas, 0, 0); g.restore(); return g; }
function daySky(W, H, fy, D) {
  const g = mk(W, H), b = fy - 26, B = { sun: ['#a4d9f1', '#bfe6f6', '#d9f2f9'], dusk: ['#7562a6', '#b0669f', '#ea8585', '#ffad78', '#ffd59b'], rain: ['#a6c1d5', '#c0d5e2', '#dce9ef'], snow: ['#bfd0e4', '#d2dfed', '#e8eff7'], night: ['#151943', '#1f265c', '#2d3678', '#434890'] }[D], n = B.length, R = rng(D.length * 7);
  g.fillStyle = B[n - 1]; g.fillRect(0, 0, W, H); for (let i = n - 2; i >= 0; i--) { g.fillStyle = B[i]; g.beginPath(); g.moveTo(-9, -9); g.lineTo(W + 9, -9); const y = b * (i + 1) / n * .96; for (let x = W + 12; x >= -12; x -= 12) g.lineTo(x, y + Math.sin(x * .031 + i * 2) * 5); g.fill(); }
  const cloud = (x, y, s, c) => { el(g, x, y, 30 * s, 9 * s, c); el(g, x + 12 * s, y - 8 * s, 18 * s, 12 * s, c); el(g, x - 12 * s, y - 4 * s, 14 * s, 9 * s, c); }, sx = W * .74;
  if (D === 'sun') { el(g, sx, b * .3, 30, 30, '#fff6cf66'); el(g, sx, b * .3, 19, 19, '#fff3b8'); cloud(W * .3, b * .4, 1, '#fff'); cloud(W * .9, b * .56, .7, '#fff'); cloud(W * .08, b * .68, .6, '#ffffffc0'); }
  if (D === 'dusk') { const y = b * .7; for (const [r, c] of [[62, '#ffe3a02a'], [46, '#ffe3a044'], [31, '#fff0c4']]) el(g, sx, y, r, r, c); for (const [x, q, s] of [[.2, .34, 1.1], [.55, .22, .8], [.95, .46, 1]]) { el(g, x * W, q * b, 46 * s, 4.6 * s, '#f7a08f'); el(g, x * W + 18 * s, q * b - 5 * s, 30 * s, 4 * s, '#ffc3a0'); } }
  if (D === 'rain') { cloud(W * .16, b * .26, 1.3, '#eef4f7'); cloud(W * .92, b * .2, 1.1, '#e4edf2'); g.save(); g.lineWidth = 5; ['#f08a8a', '#f7b26a', '#f7e07a', '#9fd68a', '#8ab8ea', '#b79ae0'].forEach((c, i) => { g.strokeStyle = c + '9c'; g.beginPath(); g.arc(W * .84, b + 16, b * .82 - i * 5, Math.PI, TAU); g.stroke(); }); g.restore(); }
  if (D === 'snow') { cloud(W * .22, b * .24, 1.4, '#f4f8fc'); cloud(W * .74, b * .36, 1.2, '#f4f8fc'); }
  if (D === 'night') { for (let i = 0; i < W * b / 1100; i++) { const x = R() * W, y = R() * b * .86, s = R(); if (s > .86) star(g, x, y, 3.2, '#fff6cf'); else el(g, x, y, .6 + s * .7, .6 + s * .7, s > .4 ? '#dfe4ff' : '#9aa3dd'); } const y = b * .3; el(g, sx, y, 34, 34, '#fff3c41c'); el(g, sx, y, 25, 25, '#fff3c42c'); el(g, sx, y, 16, 16, '#fff3c4'); el(g, sx + 7, y - 4, 14, 14, B[1]); }
  return g;
}
function farTown(W, H, fy, D) {
  const g = mk(W, H), r = rng(8), b = fy - 26, C = { sun: ['#d9dcea', '#c6cadd', '#b3bbd6'], dusk: ['#c98a9f', '#a96f94', '#ffd291'], rain: ['#b9c7d6', '#a4b5c9', '#dfeaf0'], snow: ['#c7d2e2', '#b1c0d6', '#f3f8fc'], night: ['#282e68', '#20265a', '#ffdd86'] }[D]; let x = -20;
  while (x < W) { const w = 74 + r() * 50, h = 108 + r() * 84; g.fillStyle = C[0]; g.fillRect(x, b - h, w, h); g.fillStyle = C[1]; g.fillRect(x + w * .74, b - h, w * .26, h); if (D === 'snow') { g.fillStyle = '#fff'; g.fillRect(x - 2, b - h - 3, w + 4, 6); } for (let j = 12; j < h - 10; j += 18) for (let i = 8; i < w * .7 - 8; i += 15) { const on = D !== 'night' && D !== 'dusk' || r() < .36; g.fillStyle = on ? C[2] : C[1]; g.fillRect(x + i, b - h + j, 8, 9); } x += w + 12 + r() * 44; }
  return g;
}
function farShore(W, H, fy, D) {
  const g = mk(W, H), r = rng(4), b = fy - 78, lf = LEAFS(D); for (let i = 0; i < W / 150 + 1; i++) el(g, i * 150 + r() * 60, b + 14, 120 + r() * 50, 46 + r() * 26, D === 'snow' ? '#e3ebf4' : '#a9bf8f'); for (let x = -10; x < W; x += 30) tree(g, x + r() * 16, b + 12, .46 + r() * .16, lf[r() * lf.length | 0], '#8a6a5c');
  g.globalAlpha = .4; g.globalCompositeOperation = 'source-atop'; g.fillStyle = { sun: '#d3eef8', dusk: '#ffb98a', rain: '#dce9ef', snow: '#e8eff7', night: '#7d88c8' }[D]; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; return tone(g, TONE[D]);
}
const snowCap = (g, x, y, w, q = 1) => pa(g, `M${x - 4} ${y + 4 * q} C${x - 7} ${y - 5 * q} ${x + w * .28} ${y - 8 * q} ${x + w * .5} ${y - 5 * q} C${x + w * .78} ${y - 9 * q} ${x + w + 7} ${y - 4 * q} ${x + w + 4} ${y + 4 * q} C${x + w * .8} ${y + 7 * q} ${x + w * .6} ${y + 2 * q} ${x + w * .4} ${y + 6 * q} C${x + w * .2} ${y + 8 * q} ${x + 6} ${y + 3 * q} ${x - 4} ${y + 4 * q} Z`, '#fff', '#8fa3c4');
function bushes(g, x0, x1, y, h, D) { hedge(g, x0, x1, y, h); if (D === 'snow') for (let x = x0; x < x1; x += 15) { el(g, x + 7, y - h * .86, 11, h * .22, '#fff'); el(g, x + 1, y - h * .68, 7, h * .13, '#e8eff7'); } }
function lampPost(g, x, b, h = 122) { ln(g, [x, b + 3, x, b - h], 4, '#56607e', '#000'); ln(g, [x - 5, b + 3, x + 5, b + 3], 5, '#454d68', '#000'); pa(g, `M${x - 9} ${b - h + 2} L${x + 9} ${b - h + 2} L${x + 6} ${b - h - 13} L${x - 6} ${b - h - 13} Z`, '#fff3c9', '#000'); pa(g, `M${x - 11} ${b - h - 12} L${x + 11} ${b - h - 12} L${x} ${b - h - 20} Z`, '#56607e', '#000'); }
const LAMPS = [[[379, 151], [706, 109], [1027, 151], [1399, 151], [1700, 123]], [[250, 123], [742, 123], [1128, 123], [1560, 123]]]; // [자리, 바닥에서 높이]
function alley(W, H, fy, D) { // 골목: 토리네, 붕어빵, 빨래방, 동네 극장, 치킨집
  const g = mk(W, H), b = fy - 26, K = '#000', sn = D === 'snow', lf = LEAFS(D), lit = [];
  const glass = (x, y, w, h, c = '#cbe4ee') => { box(g, x, y, w, h, c, K); pa(g, `M${x + w * .14} ${y + h} L${x + w * .42} ${y} L${x + w * .58} ${y} L${x + w * .3} ${y + h} Z`, '#ffffff66'); lit.push([x, y, w, h]); };
  const sign = (x, y, w, s, c, t) => { box(g, x, y, w, 21, c, K); ptxt(g, s, x + w / 2, y + 11, t || '#fffaf0', 1); };
  bushes(g, 86, 160, b + 2, 36, D); bushes(g, 296, 600, b + 2, 40, D); bushes(g, 846, 1036, b + 2, 40, D); bushes(g, 1290, 1420, b + 2, 36, D); bushes(g, 1620, W, b + 2, 42, D);
  [[128, .98], [418, 1.08], [545, .95], [930, 1.12], [1340, 1.06], [1668, 1.15]].forEach(([x, s], i) => tree(g, x, b + 3, s, lf[i % lf.length], sn ? '#6d5c60' : '#6b4636'));
  box(g, -16, b - 210, 96, 210, '#cfd3dd', K); box(g, 4, b - 150, 62, 150, '#fff3c9', K); lit.push([6, b - 134, 58, 134]); box(g, -26, b - 166, 122, 16, '#5f7c8f', K); ptxt(g, '토리네', 35, b - 157, '#fffaf0', 1); if (sn) snowCap(g, -26, b - 167, 122);
  // 붕어빵 수레
  ln(g, [174, b - 56, 174, b - 116], 4, '#8a5a3a', K); ln(g, [268, b - 56, 268, b - 116], 4, '#8a5a3a', K); el(g, 188, b - 3, 9, 9, '#3a3f55', 0, K); el(g, 254, b - 3, 9, 9, '#3a3f55', 0, K); box(g, 164, b - 60, 114, 50, '#e8743b', K); g.fillStyle = '#fff3df'; g.fillRect(165, b - 44, 112, 18); ptxt(g, '붕어빵', 221, b - 34, '#b23a1f', 1);
  for (const x of [184, 206, 228]) pa(g, `M${x} ${b - 66} C${x + 4} ${b - 73} ${x + 14} ${b - 73} ${x + 17} ${b - 66} L${x + 23} ${b - 71} L${x + 22} ${b - 60} L${x + 17} ${b - 64} C${x + 13} ${b - 59} ${x + 4} ${b - 59} ${x} ${b - 66} Z`, '#e0a24f', K);
  for (let i = 0; i < 9; i++) el(g, 160 + i * 15.3, b - 113, 8.4, 7, i & 1 ? '#fff3df' : '#ff8a3d', 0, K); pa(g, `M164 ${b - 138} L278 ${b - 138} L292 ${b - 113} L150 ${b - 113} Z`, '#ff9a4a', K); for (let i = 0; i < 5; i++) pa(g, `M${176 + i * 23} ${b - 138} L${187 + i * 23} ${b - 138} L${184 + i * 28 - 8} ${b - 113} L${169 + i * 28 - 8} ${b - 113} Z`, '#fff3df'); if (sn) snowCap(g, 164, b - 139, 114);
  // 빨래방
  box(g, 612, b - 214, 218, 214, '#e2ebf1', K); g.fillStyle = '#c3d1dc'; g.fillRect(613, b - 14, 216, 14); glass(622, b - 118, 198, 100, '#d3e8f0'); for (let i = 0; i < 3; i++) { const x = 634 + i * 60; box(g, x, b - 82, 52, 68, '#f7f9fb', K); el(g, x + 26, b - 44, 19, 19, '#93a8ba', 0, K); el(g, x + 26, b - 44, 14, 14, '#bfe0ee'); el(g, x + 22, b - 40, 7, 5, ['#f27aa4', '#ffd34d', '#7fb8e0'][i], .4); el(g, x + 30, b - 48, 5, 4, '#fff'); g.fillStyle = '#5f7c8f'; g.fillRect(x + 6, b - 76, 16, 4); } sign(626, b - 146, 90, '빨래방', '#4f8fb0'); if (sn) snowCap(g, 612, b - 214, 218);
  // 동네 극장: 토리의 모험 상영 중
  box(g, 1050, b - 214, 226, 214, '#8f4754', K); g.fillStyle = '#7a3946'; for (let y = b - 206; y < b; y += 14) g.fillRect(1051, y, 224, 1.4); box(g, 1190, b - 104, 70, 104, '#4f2733', K); glass(1196, b - 98, 27, 92, '#f6dfa8'); glass(1227, b - 98, 27, 92, '#f6dfa8');
  for (const [x, who, c, s] of [[1064, 'tori', '#ffd98a', '토리'], [1124, 'song', '#a9dcf2', '밤송이']]) { box(g, x, b - 102, 52, 74, '#2a1a55', K); g.fillStyle = c; g.fillRect(x + 4, b - 98, 44, 48); cut(g, (() => { const p = new Path2D(); p.rect(x + 4, b - 98, 44, 48); return p; })(), g => at(g, x + 14, b - 58, 0, g => dogHead(g, COAT[who], who, { ear: 1, earA: who === 'tori' ? 116 : -7, earFar: 0, eye: 'open', mouth: 'smile', beret: who === 'song' }), .95, .95)); ptxt(g, s, x + 26, b - 39, '#fff6ea', 1); }
  pa(g, `M1040 ${b - 142} L1286 ${b - 142} L1278 ${b - 116} L1048 ${b - 116} Z`, '#ffd34d', K); ptxt(g, '동네 극장  상영 중', 1163, b - 128, '#7a3946', 1); for (let i = 0; i < 17; i++) { el(g, 1050 + i * 14.2, b - 142, 2.6, 2.6, '#fff6c9', 0, K); el(g, 1054 + i * 13.7, b - 116, 2.6, 2.6, '#fff6c9', 0, K); } if (sn) snowCap(g, 1040, b - 145, 246);
  // 치킨집
  box(g, 1432, b - 214, 180, 214, '#f5d9a4', K); g.fillStyle = '#e0bd80'; g.fillRect(1433, b - 14, 178, 14); glass(1444, b - 96, 100, 74); box(g, 1556, b - 98, 44, 98, '#a5583c', K); glass(1562, b - 90, 32, 40); for (let i = 0; i < 12; i++) el(g, 1440 + i * 15, b - 108, 8.2, 7, i & 1 ? '#fffaf0' : '#e8463f', 0, K); g.fillStyle = '#e8463f'; g.fillRect(1430, b - 126, 184, 18); g.fillStyle = '#fffaf0'; for (let i = 0; i < 6; i++) g.fillRect(1447 + i * 30, b - 126, 15, 18); sign(1450, b - 152, 72, '치킨', '#e8463f'); if (sn) snowCap(g, 1430, b - 127, 184);
  // 전봇대와 전깃줄
  for (const x of [352, 1000, 1372]) { ln(g, [x, b + 4, x, -20], 7, '#9a94a0', K); ln(g, [x - 24, b - 196, x + 24, b - 196], 4, '#7f7986', K); ln(g, [x - 18, b - 178, x + 18, b - 178], 4, '#7f7986', K); ln(g, [x + 2, b - 146, x + 22, b - 156], 3, '#7f7986', K); pa(g, `M${x + 16} ${b - 150} C${x + 18} ${b - 161} ${x + 36} ${b - 161} ${x + 38} ${b - 150} Z`, '#56607e', K); el(g, x + 27, b - 150, 8, 3, '#fff3c9'); } for (const y of [196, 178]) for (const [a, c] of [[-80, 352], [352, 1000], [1000, 1372], [1372, 1900]]) cv(g, a, b - y, a + (c - a) * .3, b - y + 26, a + (c - a) * .7, b - y + 26, c, b - y, 1.2, '#5b5566');
  lit.push([1048, b - 141, 230, 24, .5], [1064, b - 102, 52, 74, .2], [1124, b - 102, 52, 74, .2], [1450, b - 152, 72, 21, .2], [626, b - 146, 90, 21, .2], [164, b - 74, 114, 62, .3]); lampPost(g, 706, b, 104); lampPost(g, 1700, b, 118);
  // 길
  g.fillStyle = sn ? '#e4ecf5' : '#c9b06a'; g.fillRect(0, b, W, 18); g.fillStyle = sn ? '#d3deec' : '#b89b55'; for (let x = 0; x < W; x += 7) g.fillRect(x, b + 4 + (x * 7 % 9), 3, 1.4); g.fillStyle = sn ? '#fff' : '#d6d6d9'; g.fillRect(0, b + 16, W, 6); const P = sn ? ['#eef3f9', '#dce5f0', '#f7fafd'] : ['#dcb48e', '#c69a74', '#d2a67e']; g.fillStyle = P[0]; g.fillRect(0, b + 22, W, H);
  for (let j = 0, y = b + 22; y < H; j++) { const h = 9 + j * 1.8; g.fillStyle = P[1]; g.fillRect(0, y, W, 1.3); for (let x = (j & 1) * 23; x < W; x += 46) { g.fillStyle = P[1]; g.fillRect(x, y, 1.3, h); if ((x * 13 + j * 7) % 11 < 4) { g.fillStyle = P[2]; g.fillRect(x + 1.3, y + 1.3, 44.7, h - 1.3); } } y += h; }
  if (!sn) leaves(g, 120, 0, W, b + 6, H - 4, 23); dye(g, D, lit); return g;
}
function dye(g, D, lit = []) { // 때에 맞는 색을 입힌다. 밤에는 창과 간판만 제 색으로 빛난다
  if (!TONE[D]) return; const w = g.canvas.width, h = g.canvas.height, raw = D === 'rain' ? null : mk(w, h); if (raw) raw.drawImage(g.canvas, 0, 0); tone(g, TONE[D]); if (D === 'night') { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#3346a040'; g.fillRect(0, 0, w, h); g.restore(); } if (!raw) return;
  const nt = D === 'night'; for (const [x, y, a, b, q = 1] of lit) { if (nt) for (const r of [12, 6]) { g.globalAlpha = .13 * q; g.fillStyle = '#ffd98a'; if (g.roundRect) { g.beginPath(); g.roundRect(x - r, y - r, a + r * 2, b + r * 2, r); g.fill(); } } g.globalAlpha = nt ? .86 : .5; g.drawImage(raw.canvas, x, y, a, b, x, y, a, b); g.globalAlpha = (nt ? .52 : .26) * q; g.fillStyle = nt ? '#ffbe48' : '#ffcf6e'; g.fillRect(x, y, a, b); } g.globalAlpha = 1;
}
function lake(W, H, fy, D) { // 호숫가
  const g = mk(W, H), b = fy - 26, K = '#000', sn = D === 'snow', lf = LEAFS(D), r = rng(12), top = b - 62;
  const C = sn ? ['#c9daea', '#e4eef7', '#f7fbfe'] : D === 'dusk' ? ['#f2a58a', '#ffd0a2', '#fff0cf'] : ['#86c5dd', '#a6d9ea', '#e2f5fa']; g.fillStyle = C[0]; g.fillRect(0, top, W, 66); g.fillStyle = C[1]; for (let i = 0; i < W / 9; i++) { const y = top + 3 + r() * 56, w = 8 + r() * 30; g.fillRect(r() * W, y, w, 1.6); } g.fillStyle = C[2]; for (let i = 0; i < W / 26; i++) g.fillRect(r() * W, top + 2 + r() * 52, 5 + r() * 14, 1.4); g.fillStyle = sn ? '#fff' : '#7fa06a'; g.fillRect(0, top - 2, W, 3);
  // 나무 다리
  for (const x of [872, 930, 988, 1046]) ln(g, [x, b - 6, x, b - 26], 5, '#8a6242', K); box(g, 852, b - 32, 214, 9, '#c69a6c', K); for (let i = 1; i < 14; i++) { g.fillStyle = '#a87c50'; g.fillRect(852 + i * 15.3, b - 32, 1.3, 9); } for (const x of [856, 908, 960, 1012, 1062]) ln(g, [x, b - 32, x, b - 62], 3.6, '#a87c50', K); ln(g, [852, b - 60, 1066, b - 60], 4, '#c69a6c', K); if (sn) snowCap(g, 852, b - 62, 214, .8);
  g.fillStyle = sn ? '#e4ecf5' : '#a9ab62'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, b - 6 + Math.sin(x * .021) * 3 + Math.sin(x * .057) * 1.6); g.lineTo(W, H); g.fill();
  for (const x of [34, 168, 420, 610, 806, 1100, 1290, 1420, 1640]) for (let i = 0; i < 8; i++) { const q = x + i * 4.4 + r() * 3, h = 20 + r() * 20, s = (r() - .4) * 9; ln(g, [q, b + 1, q + s * .4, b - h * .6, q + s, b - h], 1.5, sn ? '#c3b8a0' : i & 1 ? '#b8a25a' : '#8f9a4c'); if (i % 3 === 0) el(g, q + s, b - h - 3, 2, 5, sn ? '#fff' : '#8a5a3a', s * .04); }
  [[92, 1.2], [344, 1.3], [668, 1.18], [1208, 1.32], [1486, 1.22]].forEach(([x, s], i) => tree(g, x, b + 4, s, lf[(i + 1) % lf.length], sn ? '#6d5c60' : '#5d3d30'));
  g.fillStyle = sn ? '#eef3f9' : '#c79a62'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, b + 8 + Math.sin(x * .017 + 1) * 2.4); g.lineTo(W, H); g.fill(); for (let i = 0; i < W / 4; i++) el(g, r() * W, b + 12 + r() * (H - b), 14 + r() * 20, 2 + r() * 2.4, sn ? (i % 3 ? '#e2eaf4' : '#fff') : i % 3 ? '#bd8e56' : '#d8ae76'); if (!sn) for (let i = 0; i < W / 60; i++) el(g, i * 60 + r() * 40, b + 24 + r() * 34, 26 + r() * 20, 5 + r() * 4, '#ecc684');
  box(g, 486, b - 34, 92, 8, '#b98a62', K); box(g, 486, b - 52, 92, 7, '#b98a62', K); ln(g, [496, b - 52, 496, b + 4], 4, '#6f7689', K); ln(g, [568, b - 52, 568, b + 4], 4, '#6f7689', K); if (sn) { snowCap(g, 486, b - 35, 92, .7); snowCap(g, 486, b - 53, 92, .7); }
  ln(g, [196, b + 4, 196, b - 50], 4.6, '#8a6242', K); box(g, 168, b - 66, 56, 21, '#a87c50', K); ptxt(g, '호숫가', 196, b - 55, '#fff6ea', 1); if (sn) snowCap(g, 168, b - 67, 56, .7);
  for (const [x] of LAMPS[1]) lampPost(g, x, b, 118);
  const X = W - 66, lit = [[X + 2, b - 134, 58, 134]]; box(g, X - 20, b - 210, 110, 210, '#cfd3dd', K); box(g, X, b - 150, 62, 150, '#fff3c9', K); box(g, X - 32, b - 166, 122, 16, '#5f7c8f', K); if (sn) snowCap(g, X - 32, b - 167, 122); ln(g, [W - 142, b + 4, W - 142, b - 58], 4.6, '#8a6242', K); pa(g, `M${W - 174} ${b - 76} L${W - 122} ${b - 76} L${W - 110} ${b - 65} L${W - 122} ${b - 54} L${W - 174} ${b - 54} Z`, '#a87c50', K); ptxt(g, '토리네', W - 146, b - 64, '#fff6ea', 1);
  if (!sn) leaves(g, W / 3, 0, W, b + 8, H - 2, 31); dye(g, D, lit); return g;
}

// ── 산책 ──
let walking = null; // 지금 나와 있는 날. 이야기 중에는 null
const SLOT = [236, 420, 600, 790, 980, 1170, 1350, 1530], KC = { g: '#ffd38a', p: '#ffb37a', d: '#d9b48a', f: '#ffb3cf' };
const PAL = { sun6: [1, 1330], dusk6: [0, 330], rain6: [0, 900], snow6: [1, 720], night6: [0, 1420] }, NEAR = { sun6: 108, dusk6: 66, rain6: 80, snow6: 66, night6: 98 }; // 친구가 기다리는 곳, 냄새가 닿는 거리
const shuffle = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
function newWalk(day) { // 골목에 셋, 호숫가에 셋. 자리는 나갈 때마다 다르다
  const [fp, fx] = PAL[day + '6'], n = [0, 0], S = [], P = [], used = [[], []]; used[fp].push(fx); n[fp]++;
  S.push({ id: day + '6', k: 'f', part: fp, x: fx }); const spot = p => { const L = shuffle(SLOT.filter(x => used[p].every(u => Math.abs(u - x) > (u === fx && p === fp ? 170 : 130)))), x = (L[0] || 1000) + (Math.random() * 40 - 20 | 0); used[p].push(x); return x; };
  for (const id of shuffle([1, 2, 3, 4, 5].map(i => day + i))) { const k = NOSE[id][1], p = n[0] < 3 && (n[1] >= 3 || Math.random() < .5) ? 0 : 1; n[p]++; S.push({ id, k, part: p, x: spot(p) }); }
  for (const s of S) { Object.assign(s, { q: 0, got: false, old: save.nose.includes(s.id), know: false }); if (s.k === 'p') P.push({ x: s.x, part: s.part, s, flat: 0, sh: 0 }); }
  for (const p of [0, 1]) for (let i = 0; i < 2; i++) P.push({ x: spot(p), part: p, s: null, flat: 0, sh: 0 }); // 그냥 뛰어들고 싶은 더미
  return { day, S, P, part: 0, prints: [], fresh: [], met: [], barks: 0, dist: 0, hold: 0, bub: null, dir: null, dirT: -99, sn: 0, away: false, amb: false, ambP: Math.random() < .5 ? 0 : 1, out: null, pf: 0, ps: 0 };
}
const wIn = () => sc.walk.S.filter(s => s.part === sc.walk.part && !s.got), wNew = () => wIn().filter(s => !s.old), nearest = (L, x) => L.reduce((a, b) => !a || Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a, null);
const wHome = () => { const w = sc.walk; return w.away && (w.part ? tori.x > WLW - 150 : tori.x < 92); };
const HELLO = { sun: '해가 따뜻해! 어디부터 맡을까?', dusk: '하늘이 귤색이야. 먹어도 돼?', rain: '다 씻었네! 냄새가 새것이야.', snow: '하얘! …발밑이 뽀득거려.', night: '깜깜하네. 그치만 코는 밤에도 환해.' };
const AMB = { sun: ['까악!', 'crow', '까만 새, 안녕!'], dusk: ['따르릉!', 'ding', '자전거야. 먼저 가!'], rain: ['똑!', 'lamp', '앗 차가워! …물이네.'], snow: ['투두둑', 'thump', '나무가 눈을 털었어. 시원하겠다.'], night: ['왕왕!', 'bark', '옆 동네 개야. 너도 잘 자!'] };
const PALSAY = { sun6: '음…', dusk6: '꺄!', rain6: '토리구나!', snow6: '야옹', night6: '빵!' };

async function freeWalk(day) {
  const me = ++run, w = newWalk(day); walking = day; save.day = day; if (!owns(save.wear)) save.wear = 'stripe'; keep(); playing = true; body.classList.replace('home', 'play'); body.classList.add('walk'); $('title').hidden = true; closePanel(); fit(); snd.playing = true; songBtn('밤송이 찬스'); let side = 0;
  for (let first = true; ; first = false) { const r = await walkPart(w, side, first); if (me !== run) return; if (r === 'home') break; side = r < 0 ? 1 : 0; w.part += r; }
  walkEnd(w);
}
async function walkPart(w, side, first) {
  const D = w.day, p = w.part, x0 = side ? WLW - 110 : first ? 120 : 64, dir = side ? -1 : 1; tori.target = null; fear.v = 5;
  load({ LW: WLW, hud: false, walk: w, music: { sun: 4, dusk: 3, rain: 2, snow: 3, night: 1 }[D], leafy: D !== 'snow' && p === 1, foot: D === 'snow' ? 'snow' : null, layers: () => [{ img: handmade(daySky(W + 40, H, FY, D), 1), f: 0, x: -20 }, { img: handmade(p ? farShore(W + WLW * .3 | 0, H, FY, D) : farTown(W + WLW * .25 | 0, H, FY, D), 2, 3), f: p ? .28 : .22 }, { img: handmade((p ? lake : alley)(WLW, H, FY, D), 1.6), f: 1 }],
    cast: { tori: { x: x0, dir, wear: save.wear, beret: save.nose.length === NIDS.length }, man: { on: true, x: x0 - dir * 76, dir, out: true, mode: 'follow' }, song: { on: true, x: x0 + dir * 96, dir, wear: 'flower', mode: 'follow', home: 'follow', y: 18, mouth: 'smile' } }, songLead: 100,
    under: g => walkUnder(g, w), over: g => walkOver(g, w), front: g => walkFront(g, w), tick: dt => walkTick(w, dt), act: () => wHome() ? { s: '집에 가기', lean: false } : { s: '멍!', lean: false }, onChance: () => { walkSong(w); return true; } });
  lockChance = false; for (const b of ['bRun', 'bSniff', 'bAct', 'bSong']) show(b, 1); $('bSong').classList.remove('off'); drawNose(); fear.v = 5; iris = irisTo = 0; const go = new Promise(r => { w.out = r; }); w.hold = 0;
  if (first) { save.walks = (save.walks | 0) + 1; keep(); await title('산책', DAYN[D], '토리가 앞장서요'); }
  await open(); tori.lock = false; if (first) { say(HELLO[D], 't', 2.6); tip('w1', '킁킁을 꾹 누르면 냄새가 오는 쪽을 알 수 있어요.'); }
  const r = await go; tori.lock = true; hint(null); await close(); return r;
}
function walkTick(w, dt) {
  const N = nose(), L = wIn(), D = w.day; w.dist += Math.abs(tori.v) * dt; if (tori.x > 210 || w.part) w.away = true; fear.v = 5; if (w.bub && (w.bub.t += dt) > 3) w.bub = null;
  { const f = w.S.find(s => s.k === 'f' && s.part === w.part); sc.songLead = f && Math.abs(f.x - tori.x) < 170 ? -86 : 100; } tori.sitT = Math.max(0, (tori.sitT || 0) - dt); tori.sit = (tori.sit || 0) + ((tori.sitT > 0 && Math.abs(tori.v) < 6 ? 1 : 0) - (tori.sit || 0)) * Math.min(1, dt * 9);
  for (const [d, q] of [[tori, 'pf'], [song, 'ps']]) { const s = Math.floor(d.ph / Math.PI); if (s !== w[q]) { w[q] = s; if (D === 'snow' && Math.abs(d.v) > 6) { w.prints.push([w.part, d.x + (s & 1 ? 16 : -14) * d.dir, d.y + (s & 1 ? 1 : -3)]); if (w.prints.length > 260) w.prints.shift(); } if (D === 'rain' && Math.abs(d.v) > 60 && w.P.some(p => p.part === w.part && Math.abs(p.x - d.x) < 34)) splash(d.x, 3); } }
  // 킁킁: 가까우면 알아내고, 멀면 어느 쪽인지 안다
  if (tori.sniffing) {
    w.sn += dt; const c = nearest(L.filter(s => !s.know), N), d = c ? Math.abs(c.x - N) : 1e9, t = nearest(wNew(), N);
    if (c && d < (NEAR[c.id] || 44)) { c.q = Math.min(1, c.q + dt / (c.old ? .5 : .95)); if (c.q >= 1) { if (c.k === 'p' && !w.P.find(p => p.s === c).flat) { c.know = true; if (!c.old) { say(D === 'rain' ? '웅덩이 밑에 뭐가 있어!' : '이 안에 뭐가 있어!', 't', 1.8); tip('w2', D === 'rain' ? '웅덩이는 달리기로 첨벙 뛰어들어 봐요.' : '더미는 달리기로 뛰어들어 헤쳐 봐요.'); } } else if (c.k === 'd') { c.know = true; say('땅속이야! 밤송이는 땅을 잘 파.', 't', 2.2); tip('w3', '땅속 냄새는 밤송이 찬스로 파낼 수 있어요.'); } else found(w, c); } }
    if (t) { if (w.sn > .4) { w.dir = t; w.dirT = T; } } else if (w.sn > .7 && w.told !== w.part && !sayNow && !w.hold && !(c && d < 200)) { w.told = w.part; say(w.S.some(s => !s.got && !s.old) ? (w.part ? '여기는 다 맡았어. 골목에 남은 게 있어!' : '여기는 다 맡았어. 호숫가로 가자!') : '오늘 냄새는 다 알아!', 't', 2.2); }
  } else { w.sn = 0; for (const s of L) if (s.q < 1) s.q = Math.max(0, s.q - dt * .6); }
  // 더미: 뛰어들면 흩어진다
  for (const p of w.P) { if (p.part !== w.part || p.flat) continue; p.sh = Math.max(0, p.sh - dt); if (Math.abs(tori.x + tori.dir * 18 - p.x) < 34 && Math.abs(tori.v) > 20) { if (tori.runA > .5) burst(w, p); else if (!p.sh) { p.sh = .3; snd.play(D === 'rain' ? 'splash' : 'rustle', .6); if (D === 'rain') splash(tori.x + tori.dir * 20, 3); else for (let i = 0; i < 3; i++) pileBit(w, p); } } }
  // 멍!
  if (key.act && !w.held) { w.held = 1; if (tori.actWas === 2) ; else if (wHome()) { if (!w.hold) w.out('home'); } else if (!tori.lock) bark(w); } if (!key.act) w.held = 0;
  // 길가의 소리. 예전 같으면 짖었을 소리
  if (!w.amb && w.part === w.ambP && Math.abs(tori.x - 860) < 70 && !w.hold && !sayNow && !tori.lock) { w.amb = true; ambient(w); }
  // 길 끝
  if (!w.hold && !tori.lock) { if (!w.part && tori.x > WLW - 46) w.out(1); else if (w.part && tori.x < 27 && key.L) w.out(-1); }
}
async function ambient(w) { const [s, fx, line_] = AMB[w.day]; tori.prick = 1; snd.play('prick', .8); await wait(.8); snd.play(fx, .8); pop(s, cam + W * .5, Math.max(96, FY - 170), { d: 1, b: '#4a3a78' }); if (w.day === 'rain') { bit('puff', nose(), FY - 40, { d: .5, s: 4, c: '#bfe6f7' }); tori.hop = .4; } await wait(.7); if (!sayNow) say(line_, 't', 2.2); }
function splash(x, n) { for (let i = 0; i < n; i++) bit('puff', x + (Math.random() - .5) * 30, FY + 6, { vx: (Math.random() - .5) * 110, vy: -60 - Math.random() * 90, g: 330, d: .5 + Math.random() * .2, s: 2 + Math.random() * 2, c: Math.random() < .5 ? '#bfe6f7' : '#8fcdee' }); }
function pileBit(w, p, q = 1) { const sn = w.day === 'snow'; bit(sn ? 'puff' : 'leaf', p.x + (Math.random() - .5) * 60, FY - 4 - Math.random() * 14, { vx: (Math.random() - .5) * 150 * q + tori.v * .25, vy: (-50 - Math.random() * 110) * q, g: sn ? 260 : 170, d: .8 + Math.random() * .7, s: 2.5 + Math.random() * 3, c: sn ? '#fff' : LEAF[Math.random() * 4 | 0] }); }
function burst(w, p) { p.flat = 1; tori.hop = .8; if (w.day === 'rain') { snd.play('splash', 1.2); splash(p.x, 26); } else { snd.play(w.day === 'snow' ? 'poof' : 'rustle', w.day === 'snow' ? .6 : 3); snd.play('rustle', 3); for (let i = 0; i < 34; i++) pileBit(w, p, 1.3); } if (p.s && !p.s.got) { p.s.know = true; timers.push({ t: T + .3, r: () => found(w, p.s) }); } else if (Math.random() < .5 && !sayNow) say(w.day === 'rain' ? '첨벙! 또 할래!' : '우다다!', 't', 1.3); }
function bark(w) { w.barks++; tori.hop = .5; snd.play('happy', 1.2); pop('멍!', tori.x + tori.dir * 62, FY - 78, { d: .7, b: '#ff8f3d' }); timers.push({ t: T + .5, r: () => { if (song.mode === 'go') return; snd.play('happy', .8); pop('왕!', song.x + song.dir * 52, FY - 92, { d: .7, k: 1, b: '#5fae7a' }); } }); const f = w.S.find(s => s.k === 'f' && s.part === w.part); if (f && Math.abs(f.x - tori.x) < 190) timers.push({ t: T + .9, r: () => { f.joy = T; pop(PALSAY[f.id], f.x, FY - 118, { d: .9, k: 1, b: '#4f8fb0' }); hearts(f.x, FY - 104, 2); } }); }
const allDay = d => gotOf(d) === 6;
async function found(w, s) { // 알아냈다: 그림이 머리 위에 뜨고, 수첩에 붙는다
  if (s.got) return; s.got = s.know = true; w.hold++; const first = !save.nose.includes(s.id), had = save.nose.length; w.bub = { id: s.id, t: 0, first }; w.met.push(s.id); if (s.k === 'f') { s.joy = T; tori.sitT = 3; hearts(s.x, FY - 100, 4); }
  sparks(s.x, FY - 6, first ? 14 : 6, first ? '#ffe27a' : '#fff6ea'); if (first) { save.nose.push(s.id); w.fresh.push(s.id); keep(); snd.play('known'); } else snd.play('treat'); drawNose(); if (w.dir === s) w.dirT = -99;
  await say(NOSE[s.id][2], 't', 2.9);
  if (first && allDay(w.day)) { const id = GIFT(w.day); save.wear = id; keep(); snd.play('chance'); tori.wear = id; tori.hop = 1; sparks(tori.x, FY - 40, 18, '#ffb3cf'); hearts(tori.x, FY - 80, 4); await say(`${DAYN[w.day]} 냄새를 다 모았어요! 새 옷: ${OUTFIT[id][0]}`, 's', 3.6); if (save.nose.length === NIDS.length && had < NIDS.length) { snd.play('happy'); await say('서른 개! 내 코로 그린 동네 지도야.', 't', 3.2); tori.beret = true; tori.hop = 1; hearts(tori.x, FY - 90, 5); sparks(tori.x + 20, FY - 70, 14, '#8f9ad0'); snd.play('poof'); await say('밤송이가 모자를 나눠 줬어요. 이제 둘 다 베레모예요!', 's', 3.6); } else await give(); }
  w.hold--; if (!sayNow && !w.hold && !w.S.some(q => !q.got && !q.old) && w.fresh.length) hint(w.part ? '▶ 끝까지 가면 집이에요' : '▶ 호숫가를 지나면 집이에요');
}
const GIFT = d => Object.keys(OUTFIT).find(k => OUTFIT[k][1] === d);
async function walkSong(w) { // 밤송이 찬스: 땅속 냄새를 파 준다
  const s = nearest(wIn().filter(s => s.k === 'd' && s.know), tori.x); if (w.hold || tori.lock || song.mode === 'go') return; if (!s) { snd.play('happy', .8); song.dir = tori.x < song.x ? -1 : 1; pop('왕?', song.x + song.dir * 50, FY - 92, { d: .8, k: 1, b: '#5fae7a' }); hearts(song.x, FY - 80, 1); if (wNew().some(q => q.k === 'd')) note('킁킁으로 땅속 냄새를 먼저 찾아 주세요', 2.6); return; }
  w.hold++; tori.lock = true; snd.play('chance'); cutin = { who: 'song', t: 0, s: ['밤송이', '찬스!'] }; await wait(1.25); cutin = null; song.beret = true; song.mode = 'go'; song.goal = s.x - 42; tori.dir = s.x >= tori.x ? 1 : -1; if (Math.abs(tori.x - s.x) < 74) tori.auto = cl(s.x + (tori.x < s.x ? -112 : 84), 40, WLW - 60); await until(() => Math.abs(song.x - song.goal) < 6 && !tori.auto); song.v = 0; song.dir = 1; tori.dir = s.x >= tori.x ? 1 : -1; song.bow = 1; s.dug = .01;
  for (let i = 0; i < 9; i++) { snd.play('dig', .9); s.dug = (i + 1) / 9; for (let j = 0; j < 5; j++) bit('puff', s.x - 6, FY + 10, { vx: -50 - Math.random() * 120, vy: -70 - Math.random() * 90, g: 330, d: .6, s: 2.4 + Math.random() * 2.6, c: w.day === 'snow' ? (j & 1 ? '#fff' : '#a5815e') : j & 1 ? '#8a5a3a' : '#6d4630' }); await wait(.16); }
  song.bow = 0; song.mouth = 'smile'; song.beret = false; song.mode = 'follow'; tori.lock = false; w.hold--; found(w, s);
}
const drawNose = () => { $('known').textContent = `냄새 수첩 ${save.nose.length}/${NIDS.length}`; };

// 산책에서 단추 추천
function walkRec() {
  const w = sc.walk; if (tori.lock || w.hold > 0 && !meal()) return null; if (meal()) return ['act', '닭고기다! 먹기를 눌러요']; const tr = treats.find(t => !t.eaten && t.t > .5); if (tr) return [toward(tr.x), '닭고기 쪽으로 ' + ARW[toward(tr.x)]]; if (tori.prick > .1) return ['', null];
  const N = nose(), go = x => { const k = x < tori.x ? 'L' : 'R'; return Math.abs(x - tori.x) > 260 && !tori.gasp && tori.breath > (sprint ? .3 : .95) ? (sprint = true, k + ' run') : (sprint = false, k); }, F = wNew(), K = nearest(F.filter(s => s.know), tori.x);
  if (K && K.k === 'd') return ['song', '밤송이 찬스로 땅속 냄새를 파요']; if (K && K.k === 'p') { const k = Math.abs(K.x - tori.x) < 12 ? (tori.dir > 0 ? 'R' : 'L') : toward(K.x); return [k + ' run', (w.day === 'rain' ? '웅덩이로 달리기 ' : '더미로 달리기 ') + ARW[k]]; }
  const c = nearest(F, N); if (!c) { if (wHome()) return ['act', '다 맡았어요. 집에 가기']; const rest = w.S.some(s => !s.got && !s.old); return !w.part || !rest ? [go(WLW), rest ? '▶ 호숫가로' : '▶ 집으로'] : [go(0), '◀ 골목에 남은 냄새가 있어요']; }
  if (Math.abs(c.x - N) < (NEAR[c.id] - 10 || 38)) return ['sniff', '여기예요! 킁킁을 꾹']; if (w.dir && !w.dir.got && w.dir.part === w.part && T - w.dirT < 9) { const k = go(w.dir.x - tori.dir * 47 * (Math.abs(w.dir.x - tori.x) > 60 ? 1 : 0)); return [k, '냄새는 ' + ARW[k[0]] + ' 쪽이에요']; } return ['sniff', '킁킁을 꾹 눌러 냄새를 찾아요'];
}
function walkSongState(w) { const k = wIn().some(s => s.k === 'd' && s.know); return cutin || song.mode === 'go' ? ['on', '땅 파는 중!', 100] : k ? ['ready', '여기를 파 줘!', 100] : ['wait', '땅속 냄새에 써요', 0]; }

// ── 산책 그리기 ──
const duck = (g, x, y, d, ph) => at(g, x, y + (calm ? 0 : Math.sin(T * 1.6 + ph) * .9), 0, g => { el(g, 1, 3.6, 14, 2, '#ffffff40'); pa(g, 'M-12 -2 C-12 4 10 5 11 -1 C8 -5 2 -5 -2 -4 C-6 -7 -11 -6 -12 -2 Z', '#a5835e', '#000'); el(g, 9, -8, 4.6, 4.4, ph > 1 ? '#3f7f63' : '#a5835e', 0, '#000'); pa(g, 'M13 -9 L18.4 -7.2 L13.2 -6 Z', '#f0a83c', '#000'); el(g, 10.4, -9, .9, 1.2, LK); }, d, 1);
function drawPile(g, w, p) {
  const x = p.x + (p.sh > 0 && !calm ? Math.sin(T * 50) * 1.6 : 0), y = FY + 6, D = w.day, r = rng(p.x | 0);
  if (D === 'rain') { el(g, x, y + 3, 52, 9.6, '#5f93ae'); el(g, x, y + 3.6, 48, 8, '#a5d0e4'); el(g, x - 14, y + 2.6, 13, 2.8, '#f0f9fc'); el(g, x - 5, y + .8, 8, 2.6, '#f0f9fc'); el(g, x + 21, y + 6, 9, 1.5, '#f0f9fc'); if (!calm) for (let i = 0; i < 2; i++) { const q = (T * .5 + i * .5 + p.x) % 1; g.strokeStyle = `rgba(255,255,255,${.7 * (1 - q)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x + 14 - i * 26, y + 4, 4 + q * 15, 1 + q * 3.4, 0, 0, TAU); g.stroke(); } return; }
  if (D === 'snow') { if (p.flat) { for (let i = 0; i < 9; i++) el(g, x + (r() - .5) * 104, y + r() * 9, 8 + r() * 8, 3 + r() * 2, i & 1 ? '#fff' : '#dfe8f3'); return; } const P = pa(g, `M${x - 48} ${y + 6} C${x - 44} ${y - 12} ${x - 24} ${y - 27} ${x - 2} ${y - 28} C${x + 22} ${y - 28} ${x + 42} ${y - 13} ${x + 48} ${y + 6} Z`, '#fbfdff', '#7f94b8'); cut(g, P, g => pa(g, `M${x - 50} ${y + 8} C${x - 20} ${y - 2} ${x + 14} ${y - 4} ${x + 34} ${y - 20} L${x + 54} ${y - 20} L${x + 54} ${y + 10} Z`, '#d9e4f1')); return; }
  if (p.flat) { for (let i = 0; i < 26; i++) el(g, x + (r() - .5) * 126, y - 3 + r() * 16, 4.4, 2, LEAF[r() * 4 | 0], r() * 3); return; }
  pa(g, `M${x - 47} ${y + 5} C${x - 42} ${y - 12} ${x - 20} ${y - 26} ${x} ${y - 26} C${x + 20} ${y - 26} ${x + 42} ${y - 12} ${x + 47} ${y + 5} Z`, '#c65a2c', '#000'); for (let i = 0; i < 74; i++) { const u = r() * 2 - 1, h = (1 - u * u) * 29; el(g, x + u * 47, y + 5 - r() * h, 5.2, 2.7, LEAF[r() * 4 | 0], r() * 3); }
}
function drawPal(g, s) { const j = s.joy ? cl(2.4 - (T - s.joy)) : 0, h = calm ? 0 : Math.abs(Math.sin(T * 9)) * 4 * j; at(g, s.x, FY - 5, 0, g => { if (s.id === 'sun6') TH.bigdog.real(g, T, { old: 1, away: .12, sleepy: !j }); else if (s.id === 'dusk6') at(g, 0, -h, 0, g => TH.kid.real(g, T, { sit: 1 })); else if (s.id === 'rain6') TH.parcel.real(g, T); else if (s.id === 'snow6') catDraw(g, 0, 0, 0, true); else TH.moto.real(g, 0); }); }
function walkUnder(g, w) {
  const b = FY - 26, D = w.day, vis = x => x > cam - 120 && x < cam + W + 120;
  if (!w.part) for (let i = 0; i < 4; i++) { const q = calm ? i / 4 : (T * .34 + i / 4) % 1; el(g, 212 + Math.sin(T * 1.3 + i * 2) * 6, b - 74 - q * 52, 5 + q * 9, 4 + q * 7, `rgba(255,255,255,${.46 * (1 - q)})`); }
  else if (D !== 'snow') for (const [x, y, s, ph] of [[640, 28, 22, 0], [690, 46, 16, 2], [1330, 34, 19, 3]]) { const q = calm ? 0 : Math.sin(T * .09 + ph), d = Math.cos(T * .09 + ph) > 0 ? 1 : -1; duck(g, x + q * 70, b - y, d, ph); }
  for (const [p, x, y] of w.prints) if (p === w.part && vis(x)) el(g, x, FY + y, 3.6, 1.7, '#b4c5dc');
  for (const p of w.P) if (p.part === w.part && vis(p.x)) drawPile(g, w, p);
  for (const s of w.S) { if (s.part !== w.part || !vis(s.x)) continue; if (s.k === 'f') { drawPal(g, s); continue; }
    if (s.dug) { el(g, s.x, FY + 11, 23 * s.dug, 6 * s.dug, '#3a2419'); el(g, s.x, FY + 12.4, 18 * s.dug, 4 * s.dug, '#26160f'); el(g, s.x - 34, FY + 9, 16 * s.dug, 6 * s.dug, D === 'snow' ? '#e9e2dc' : '#8a5a3a', 0, '#000'); }
    if ((s.old || s.got) && (s.k !== 'p' || w.P.find(p => p.s === s).flat) && (s.k !== 'd' || s.dug)) at(g, s.x, FY + 1 + (s.got || calm ? 0 : Math.sin(T * 2 + s.x) * 1.6), 0, g => { if (!s.got) el(g, 0, 11, 11, 2, '#2a183030'); ICON[s.id](g); }, .82, .82);
    if (s.k === 'd' && s.know && !s.dug) { for (let i = -1; i < 2; i++) ln(g, [s.x + i * 12 - 5, FY + 8 + Math.abs(i) * 2, s.x + i * 12 + 5, FY + 11 - Math.abs(i) * 2], 1.8, '#6d4630'); const q = calm ? .5 : Math.abs(Math.sin(T * 4)); star(g, s.x - 16, FY - 4 - q * 5, 4.6, '#ffd34d'); star(g, s.x + 15, FY - 1 - q * 7, 3.6, '#fff0a8'); }
  }
}
function walkOver(g, w) {
  const D = w.day, N = nose(), ny = FY + tori.y - 50 + (tori.sniffing ? 9 : 0);
  if (tori.sniffing) { const t = nearest(wNew(), N); if (t) { const d = Math.abs(t.x - N), x = d > W * .8 ? N + Math.sign(t.x - N) * W * .8 : t.x, n = d < 130 ? 3 : d < 340 ? 2 : 1; g.save(); g.globalAlpha = cl(w.sn * 3) * mix(1, .5, cl(d / 900)); for (let i = 0; i < n; i++) ribbon(g, x, FY + 2 - i * 9, N + tori.dir * 5, ny + (i - n / 2) * 5, ['#ffd38a', '#ffb3cf', '#a6e3b8'][i], i * 2 + t.x); g.restore(); } }
  for (const s of wIn()) if (s.q > .02 && !s.know) { const y = FY - 34 - (s.k === 'f' ? 58 : 0); g.lineCap = 'round'; g.strokeStyle = '#2a1a55b0'; g.lineWidth = 7; g.beginPath(); g.arc(s.x, y, 13, 0, TAU); g.stroke(); g.strokeStyle = '#ffd34d'; g.lineWidth = 4; g.beginPath(); g.arc(s.x, y, 13, -Math.PI / 2, -Math.PI / 2 + TAU * s.q); g.stroke(); ptxt(g, '?', s.x, y + 1, '#fff6ea', 1, '#2a1a55'); }
  const Z = (i, k) => { const q = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return q - Math.floor(q); }, wrap = (v, m) => ((v % m) + m) % m;
  if (D === 'snow') for (let i = 0; i < 90; i++) { const s = .5 + Z(i, 1), x = wrap(Z(i, 2) * (W + 40) + Math.sin(T * .7 + i) * 14 - cam * (.4 + s * .5), W + 40) - 20 + cam, y = wrap(Z(i, 3) * H + T * (16 + 20 * s), H + 10) - 5; el(g, x, y, 1.1 + s * 1.2, 1.1 + s * 1.2, s > 1 ? '#fff' : '#f2f7fc'); }
  else for (let i = 0; i < (D === 'rain' ? 5 : 13); i++) { const s = .5 + Z(i, 4), x = wrap(Z(i, 5) * (W + 60) - cam * (.3 + s * .5) + Math.sin(T * s + i) * 18 - T * 9 * s, W + 60) - 30 + cam, y = wrap(Z(i, 6) * H + T * 17 * s, H + 20) - 10; at(g, x, y, Math.sin(T * 2 * s + i) * 1.4, g => el(g, 0, 0, 3.4 * s + 1.2, 1.7 * s + .6, LEAF[i % 4])); }
  if (D === 'dusk' || D === 'sun') for (let i = 0; i < 2; i++) { const x = cam + W * (.3 + i * .42) + Math.sin(T * .5 + i * 3) * 46 + Math.sin(T * 1.7 + i) * 10, y = FY - 128 - i * 26 + Math.sin(T * .8 + i * 2) * 14, d = Math.cos(T * .5 + i * 3) > 0 ? 1 : -1; at(g, x, y, 0, g => { const f = calm ? 1 : .55 + .45 * Math.abs(Math.sin(T * 34 + i)); for (const a of [-2.2, 3]) el(g, a, -3.4 * f, 2.2, 5.6 * f, '#ffffff96', a > 0 ? .5 : -.4); ln(g, [-11, 1, 3, 0], 1.9, '#d8432f'); el(g, 5, -.4, 2.5, 2.4, '#a32e22'); }, d, 1); } // 고추잠자리
  { const lx = N + tori.dir * 9, ly = ny - 5 + (calm ? 0 : Math.sin(T * 4) * .8), r = tori.sniffing ? 5.6 : 3.8; el(g, lx, ly, r * 1.9, r * 1.9, '#ffe27a30'); star(g, lx, ly, r, '#fff0a8'); }
  if (w.bub) { const t = w.bub.t, s = Math.min(1, t * 6) * (t < .3 ? 1 + Math.sin(t / .3 * Math.PI) * .18 : 1) * cl((3 - t) * 5), x = cl(tori.x + tori.dir * 34, cam + 34, cam + W - 34), y = Math.max(74 + SAT, FY - 122 + (calm ? 0 : Math.sin(T * 3) * 2)); el(g, tori.x + tori.dir * 26, y + 44, 3 * s, 3 * s, '#fff6ea'); el(g, tori.x + tori.dir * 30, y + 34, 5 * s, 5 * s, '#fff6ea'); at(g, x, y, 0, g => { el(g, 0, 1.6, 27, 27, '#2a1a5538'); el(g, 0, 0, 26, 26, '#fff6ea'); at(g, 0, 0, 0, ICON[w.bub.id], 1.28, 1.28); }, s, s); if (w.bub.first && t > .25 && t < 2.6) tag(g, '새 냄새!', x, y + 29, '#b8791f'); }
}
function walkFront(g, w) {
  const D = w.day; if (D === 'night' || D === 'dusk' || D === 'rain') { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = { night: '#d9ddf8', dusk: '#ffe4cc', rain: '#e9eff5' }[D]; g.fillRect(0, 0, W, H); g.restore(); }
  if (D === 'night') for (const [x, h] of LAMPS[w.part]) { const lx = x - Math.round(cam), ly = FY - 26 - h; if (lx < -90 || lx > W + 90) continue; pa(g, `M${lx - 8} ${ly + 3} L${lx + 8} ${ly + 3} L${lx + 62} ${FY + 13} L${lx - 62} ${FY + 13} Z`, '#ffe28a30'); el(g, lx, FY + 11, 66, 12, '#ffe28a48'); el(g, lx, FY + 11, 44, 8, '#ffe9a040'); el(g, lx, ly, 26, 26, '#ffe28a3c'); el(g, lx, ly, 13, 13, '#fff0b480'); el(g, lx, ly, 7, 4.6, '#fffbe6'); if (!calm) for (let i = 0; i < 2; i++) el(g, lx + Math.sin(T * 3.1 + i * 2 + x) * 14, ly + Math.cos(T * 4.3 + i * 3) * 9, 1.3, 1.3, '#fff6cf'); }
  g.save(); g.translate(SAL, SAT); const p = toriPose(), Z = SPR.tori || {}; p.earA = Z.ear || 116; g.fillStyle = '#2a1a55d9'; g.beginPath(); if (g.roundRect) g.roundRect(22, 7, 116, 33, 9); else g.rect(22, 7, 116, 33); g.fill(); ptxt(g, DAYN[D], 47, 16, '#fff6ea', 1, null, 'left');
  ofDay(D).forEach((k, i) => { const x = 53 + i * 14; if (save.nose.includes(k)) star(g, x, 30, 6.6 + (w.fresh.includes(k) && !calm ? Math.sin(T * 5 + i) * .6 : 0), '#ffd34d'); else { el(g, x, 30, 3.8, 3.8, '#8f7ad0'); el(g, x, 30, 2.2, 2.2, '#2a1a55'); } }); headIcon(g, 23, 23, .66, 'tori', p, '#bfe6cf'); g.restore();
}

// ── 판: 어떤 날, 옷, 수첩, 다녀온 뒤 ──
const canvas_ = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g); return c; }, node = (t, s, c) => { const e = document.createElement(t); if (s != null) e.textContent = s; if (c) e.className = c; return e; };
function dayCard(g, D) {
  g.drawImage(daySky(150, 110, 108, D).canvas, 0, 0); const sn = D === 'snow', lf = LEAFS(D), m = mk(150, 110); el(m, 30, 96, 80, 22, sn ? '#e9f0f7' : '#9fb06a'); m.fillStyle = sn ? '#f7fafd' : '#c79a62'; m.fillRect(0, 88, 150, 30); tree(m, 122, 90, .62, lf[0], sn ? '#6d5c60' : '#5d3d30'); tree(m, 92, 88, .44, lf[2 % lf.length], sn ? '#6d5c60' : '#5d3d30'); if (!sn) leaves(m, 16, 0, 150, 91, 107, 5); if (D === 'rain') { el(m, 104, 99, 26, 4, '#a5d0e4'); el(m, 98, 98.4, 7, 1.4, '#fff'); } dye(m, D); g.drawImage(m.canvas, 0, 0);
  if (D === 'night') { ln(g, [74, 90, 74, 48], 2.4, '#39406e'); pa(g, 'M70 48 L78 48 L104 98 L44 98 Z', '#ffe89630'); el(g, 74, 47, 5, 4, '#fff3c0'); } drawDog(g, 'tori', { id: 'c' + D, still: 1, x: 44, y: 101, s: .74, wear: owns(save.wear) ? save.wear : 'stripe', ear: 1, tail: .9, mouth: 'smile', beret: save.nose.length === NIDS.length }); if (sn) for (let i = 0; i < 24; i++) el(g, i * 67 % 150, i * 41 % 92, 1.5, 1.5, '#fff');
}
function walkPanel() {
  $('walkSay').textContent = save.done ? '날마다 다른 냄새가 여섯 개씩 숨어 있어요. 다 모으면 토리에게 새 옷이 생겨요.' : '이야기를 끝까지 본 다음에 나가면 더 좋아요. 그래도 먼저 나가 볼 수 있어요.'; const G = $('dayList'); G.textContent = '';
  for (const D of DAYS) { const n = gotOf(D), b = node('button', null, 'day'), s = node('span', '★'.repeat(n) + '☆'.repeat(6 - n), 'stars'); s.setAttribute('aria-label', `냄새 여섯 개 중 ${n}개`); b.append(canvas_(150, 110, g => dayCard(g, D)), node('b', DAYN[D]), s); b.onclick = () => { snd.init(); snd.play('ui'); freeWalk(D); }; G.append(b); }
  const L = $('wearList'); L.textContent = ''; for (const id in OUTFIT) { const ok = owns(id), b = node('button', null, 'day'); b.disabled = !ok; b.setAttribute('aria-pressed', save.wear === id); b.append(canvas_(110, 78, g => { g.fillStyle = ok ? '#ffe2b8' : '#e8cfa4'; g.fillRect(0, 0, 110, 78); if (ok) drawDog(g, 'tori', { id: 'w' + id, still: 1, x: 50, y: 70, s: .82, wear: id, ear: 1, tail: .9, mouth: 'smile' }); else { g.drawImage(silhouette('tori', { id: 'w' + id, still: 1, wear: id, ear: 1, tail: .9 }, '#b99b70'), -48, -127, 197, 213); ptxt(g, '?', 46, 44, '#fff6ea', 2); } }), node('b', ok ? OUTFIT[id][0] : '아직 없어요'), node('span', ok ? '' : `${DAYN[OUTFIT[id][1]]} 냄새 여섯 개`)); b.onclick = () => { snd.init(); snd.play('ready'); save.wear = id; keep(); if (sc.walk) tori.wear = id; walkPanel(); const q = [...L.children].find(x => x.getAttribute('aria-pressed') === 'true'); if (q && inp !== 'touch') q.focus({ preventScroll: true }); }; L.append(b); }
}
const smellCard = (k, ok) => { const c = node('article'); c.append(canvas_(96, 60, g => { g.fillStyle = ok ? '#fff6ea' : '#e9cfa2'; g.fillRect(0, 0, 96, 60); if (ok) at(g, 48, 31, 0, ICON[k], 1.6, 1.6); else ptxt(g, '?', 48, 31, '#b99b70', 2); }), node('h3', ok ? NOSE[k][0] : '아직 몰라'), node('p', ok ? NOSE[k][2] : HIDE[NOSE[k][1]])); return c; };
function bookPanel() { const n = save.nose.length; $('bookSay').textContent = n === NIDS.length ? '서른 개를 다 모았어요. 토리의 코로 그린 동네 지도예요.' : `서른 개 중 ${n}개를 모았어요.`; const B = $('bookList'); B.textContent = ''; for (const D of DAYS) { const G = node('div', null, 'grid'); for (const k of ofDay(D)) G.append(smellCard(k, save.nose.includes(k))); B.append(node('h3', `${DAYN[D]}  ${gotOf(D)}/6`, 'bk'), G); } }
function walkEnd(w) {
  playing = false; snd.level = 1; const f = w.fresh.length; $('weSay').textContent = `${f ? `새 냄새 ${f}개를 찾았어요.` : w.met.length ? `아는 냄새 ${w.met.length}개와 다시 인사했어요.` : '오늘은 그냥 걸었어요. 그것도 산책이에요.'} ${Math.round(w.dist / 22)}걸음 걷고, ${w.barks}번 멍! 했어요.`; const G = $('weGrid'); G.textContent = ''; for (const k of f ? w.fresh : w.met) G.append(smellCard(k, true));
  const d = DAYS.filter(d => gotOf(d) < 6).sort((a, b) => gotOf(a) - gotOf(b))[0]; $('weNext').textContent = !d ? '냄새 서른 개를 다 알아요. 이제 아무 날이나 그냥 나가면 돼요.' : d === w.day ? `${DAYN[d]}에 아직 ${6 - gotOf(d)}개가 남았어요.` : `다음에는 ‘${DAYN[d]}’ 어때요? 냄새 ${6 - gotOf(d)}개가 기다려요.`; panel('walkend'); paused = false;
}
