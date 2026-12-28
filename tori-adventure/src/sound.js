// ───────── 소리: 전부 코드로 만든다 ─────────
const snd = (() => {
  let ac = null, out, mus, lp, nb, rainG, next = 0, stepN = 0, on = true;
  const api = { level: 0, playing: false, fear: 0 };
  api.init = () => {
    try {
      if (ac) { ac.resume(); return; }
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      ac = new A(); out = ac.createGain(); out.gain.value = on ? .55 : 0;
      const cmp = ac.createDynamicsCompressor(); out.connect(cmp); cmp.connect(ac.destination);
      mus = ac.createGain(); mus.gain.value = .2; lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; mus.connect(lp); lp.connect(out);
      nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const r = ac.createBufferSource(); r.buffer = nb; r.loop = true; const rf = ac.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 1100; rainG = ac.createGain(); rainG.gain.value = 0; r.connect(rf); rf.connect(rainG); rainG.connect(out); r.start();
      next = ac.currentTime + .1; ac.resume();
    } catch (e) { ac = null; }
  };
  api.mute = m => { on = !m; if (ac) out.gain.setTargetAtTime(on ? .55 : 0, ac.currentTime, .03); };
  api.rain = v => { if (ac) rainG.gain.setTargetAtTime(v, ac.currentTime, .4); };
  const tone = (f, at, d, o = {}) => { const t = ac.currentTime + at, s = ac.createOscillator(), g = ac.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v || .2, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(g); g.connect(o.dst || out); s.start(t); s.stop(t + d + .03); };
  const noise = (at, d, o = {}) => { const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d); f.Q.value = o.q || 1; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v || .2, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(f); f.connect(g); g.connect(o.dst || out); s.start(t, Math.random()); s.stop(t + d + .03); };
  const FX = {
    bark: v => { tone(560, 0, .15, { type: 'sawtooth', to: 220, v: .55 * v }); noise(0, .12, { f: 1100, v: .6 * v }); },
    happy: v => { tone(660, 0, .14, { type: 'triangle', to: 430, v: .6 * v }); noise(0, .08, { f: 1500, v: .25 * v }); },
    whine: v => { tone(980, 0, .42, { to: 640, v: .15 * v, a: .05 }); },
    sniff: v => { for (let i = 0; i < 2; i++) noise(i * .13, .09, { f: 3300, to: 2300, q: 1.2, v: .26 * v, a: .02 }); },
    step: v => noise(0, .04, { f: 2500, q: 1.4, v: .16 * v }),
    bell: v => { for (const [f, t] of [[987.8, 0], [784, .42]]) { tone(f, t, 1.1, { v: .26 * v }); tone(f * 2, t, .5, { v: .08 * v }); tone(f * 3.01, t, .25, { v: .04 * v }); } },
    ding: v => { tone(1568, 0, 1, { v: .14 * v }); tone(3136, 0, .4, { v: .04 * v }); },
    thump: v => { tone(110, 0, .45, { to: 38, v: .6 * v }); noise(0, .16, { type: 'lowpass', f: 420, v: .34 * v }); },
    beep: v => { tone(1180, 0, .09, { type: 'square', v: .16 * v }); tone(1480, .13, .12, { type: 'square', v: .16 * v }); },
    moto: v => { tone(74, 0, 2.1, { type: 'sawtooth', to: 118, v: .16 * v, a: .8 }); tone(149, 0, 2.1, { type: 'square', to: 92, v: .05 * v, a: .8 }); noise(0, 2.1, { type: 'lowpass', f: 700, to: 260, v: .16 * v, a: .8 }); },
    thunder: v => { noise(0, 2.6, { type: 'lowpass', f: 420, to: 60, v: .75 * v, a: .05 }); noise(.35, 2.2, { type: 'lowpass', f: 200, to: 50, v: .5 * v, a: .12 }); tone(56, 0, 1.8, { to: 30, v: .3 * v, a: .06 }); },
    rustle: v => { noise(0, .16, { type: 'highpass', f: 3600, v: .06 * v, a: .02 }); noise(.07, .12, { type: 'highpass', f: 5200, v: .04 * v, a: .02 }); },
    squeak: v => { tone(1350, 0, .06, { to: 2150, v: .1 * v }); tone(2150, .06, .08, { to: 1300, v: .09 * v }); },
    heart: v => { tone(62, 0, .16, { to: 42, v: .5 * v }); tone(54, .19, .16, { to: 38, v: .34 * v }); },
    treat: v => { tone(880, 0, .12, { type: 'triangle', v: .16 * v }); tone(1174.7, .09, .2, { type: 'triangle', v: .16 * v }); },
    known: v => { [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, i * .09, .5, { type: 'triangle', v: .17 * v })); },
    chance: v => { [392, 523.3, 659.3, 784, 1046.5].forEach((f, i) => { tone(f, i * .075, i === 4 ? .7 : .16, { type: 'square', v: .06 * v }); tone(f / 2, i * .075, i === 4 ? .7 : .16, { type: 'triangle', v: .16 * v }); }); },
    lamp: v => { tone(1900, 0, .05, { type: 'square', v: .12 * v }); noise(0, .04, { f: 4000, v: .24 * v }); },
    ui: v => tone(660, 0, .07, { type: 'triangle', to: 880, v: .28 * v }),
    poof: v => { noise(0, .3, { type: 'lowpass', f: 1800, to: 300, v: .5 * v, a: .02 }); },
    pant: v => { for (let i = 0; i < 4; i++) noise(i * .17, .1, { f: i % 2 ? 1700 : 2300, q: .9, v: .22 * v, a: .03 }); },
    warn: v => { tone(740, 0, .09, { type: 'triangle', to: 988, v: .2 * v }); tone(740, .16, .09, { type: 'triangle', to: 1108, v: .2 * v }); },
    ready: v => { [784, 1046.5, 1318.5].forEach((f, i) => tone(f, i * .07, .22, { type: 'triangle', v: .2 * v })); },
    prick: v => { tone(1200, 0, .1, { type: 'triangle', to: 1700, v: .22 * v }); tone(1700, .09, .14, { type: 'triangle', to: 2100, v: .16 * v }); },
    flap: v => { noise(0, .22, { type: 'bandpass', f: 500, to: 1500, v: .7 * v, a: .03 }); noise(.16, .24, { type: 'bandpass', f: 1300, to: 400, v: .6 * v, a: .03 }); },
    vac: v => { tone(150, 0, .8, { type: 'sawtooth', to: 420, v: .2 * v, a: .1 }); noise(0, .8, { type: 'bandpass', f: 900, to: 2200, q: .7, v: .34 * v, a: .1 }); },
    rattle: v => { for (let i = 0; i < 4; i++) { tone(150 - i * 8, i * .08, .09, { type: 'square', to: 90, v: .16 * v }); noise(i * .08, .06, { f: 1500, v: .3 * v }); } },
    steam: v => noise(0, .7, { type: 'highpass', f: 2200, to: 4200, v: .3 * v, a: .04 }),
    sneeze: v => { noise(0, .3, { f: 700, to: 1500, v: .2 * v, a: .2 }); noise(.32, .22, { type: 'highpass', f: 1500, to: 700, v: .36 * v }); tone(240, .32, .2, { type: 'sawtooth', to: 110, v: .3 * v }); },
    squeal: v => { tone(900, 0, .42, { type: 'triangle', to: 1500, v: .26 * v, a: .05 }); tone(1350, .05, .4, { to: 1900, v: .12 * v, a: .05 }); },
    honk: v => { for (const f of [392, 494]) tone(f, 0, .42, { type: 'square', v: .11 * v, a: .02 }); },
    crow: v => { for (let i = 0; i < 2; i++) { tone(620, i * .3, .22, { type: 'sawtooth', to: 430, v: .15 * v, a: .02 }); noise(i * .3, .2, { f: 1500, q: 2, v: .22 * v, a: .02 }); } },
    dig: v => { for (let i = 0; i < 2; i++) noise(i * .08, .08, { f: 800 + i * 300, q: .8, v: .34 * v }); }, splash: v => { noise(0, .3, { f: 2200, to: 600, q: .7, v: .34 * v, a: .01 }); tone(520, 0, .12, { to: 190, v: .1 * v }); }, snow: v => { noise(0, .07, { type: 'highpass', f: 2600, v: .11 * v, a: .015 }); noise(.05, .06, { type: 'highpass', f: 1900, v: .08 * v, a: .015 }); },
    hum: v => tone(70, 0, 1.5, { type: 'triangle', to: 62, v: .3 * v, a: .3 }),
  };
  api.play = (n, v = 1) => { if (!ac || !on || !FX[n]) return; try { FX[n](v); } catch (e) { } };
  // 토리의 노래: 자신감이 자랄수록 한 음씩 더 멀리 간다
  const hz = m => 440 * 2 ** ((m - 69) / 12), _ = 0;
  const MEL = [[60, _, 62, _, _, _, _, _], [60, _, 62, _, 64, _, _, _], [60, _, 62, _, 64, _, 69, _], [67, _, _, _, _, _, 62, _], [64, _, 67, _, 72, _, _, _], [71, _, 67, _, 64, _, _, _], [69, _, 72, _, 69, _, 65, _], [67, _, 62, _, 60, _, _, _]];
  const BASS = [48, 45, 41, 43, 48, 40, 41, 43], CH = [[60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67], [60, 64, 67], [59, 64, 67], [57, 60, 65], [59, 62, 67]], REACH = [2, 3, 5, 8, 8, 8], BARS = [2, 3, 4, 6, 8, 8];
  api.tick = () => {
    if (!ac || !api.playing) return;
    lp.frequency.setTargetAtTime(mix(3600, 260, cl(api.fear / 90)), ac.currentTime, .2);
    const sp = mix(.36, .27, cl(api.level / 5)); if (next < ac.currentTime) next = ac.currentTime + .05;
    while (next < ac.currentTime + .16) {
      const L = cl(api.level, 0, 5) | 0, bar = (stepN >> 3) % 8, i = stepN & 7, at = next - ac.currentTime, use = bar % BARS[L];
      const n = MEL[use][i]; if (n && i < REACH[L] + 2) { tone(hz(n + 12), at, .8, { type: 'triangle', v: .34, dst: mus, a: .012 }); if (L > 3) tone(hz(n + 24), at, .4, { v: .1, dst: mus }); }
      if (L > 0 && i === 0) tone(hz(BASS[bar]), at, sp * 6, { type: 'triangle', v: .34, dst: mus, a: .02 });
      if (L > 2 && i === 4) tone(hz(BASS[bar] + 7), at, sp * 3, { type: 'triangle', v: .2, dst: mus, a: .02 });
      if (L > 1 && (i & 1)) tone(hz(CH[bar][(i >> 1) % 3] + 12), at, .3, { v: .13, dst: mus });
      if (L > 3 && (i === 2 || i === 6)) noise(at, .05, { type: 'highpass', f: 6000, v: .07, dst: mus });
      if (L > 4 && (i === 0 || i === 4)) tone(120, at, .12, { to: 50, v: .4, dst: mus });
      next += sp; stepN++;
    }
  };
  return api;
})();
