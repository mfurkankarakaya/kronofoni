/* Şemalardaki "dinle" düğmeleri: yalnızca tıklanınca çalışan, tarayıcının kendi ürettiği sade tonlar. */
(function (K) {
  let b, son = [];
  /* notalar: [{f: Hz, t: başlangıç sn, d: süre sn, g: güç}] */
  K.cal = notalar => {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    b = b || new A(); b.resume();
    son.forEach(o => { try { o.stop(); } catch (e) {} }); son = [];
    const t0 = b.currentTime + .05;
    for (const n of notalar) {
      const o = b.createOscillator(), g = b.createGain(), t = t0 + (n.t || 0), d = n.d || .6;
      o.type = 'triangle'; o.frequency.value = n.f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(n.g || .16, t + .02);
      g.gain.setTargetAtTime(0, t + Math.max(.05, d - .12), .06);
      o.connect(g).connect(b.destination); o.start(t); o.stop(t + d + .35); son.push(o);
    }
  };
  /* sent (cent) listesinden dizi çalar */
  K.dizi = (sentler, kok = 261.63, d = .42) => sentler.map((c, i) => ({ f: kok * 2 ** (c / 1200), t: i * d, d }));
  K.akor = (oranlar, kok = 220, t = 0, d = 1.6) => oranlar.map(r => ({ f: kok * r, t, d, g: .11 }));
})(window.Kronofoni);
