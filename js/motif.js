/* Her çağın nota yazısından türetilmiş dönem motifleri: harf notasından ses dalgasına.
   motif(id) 240×96'lık bir ölçü çizer; dönem başlığında geniş hâli kullanılır. */
(function (K) {
  const L = (y, w, x = '') => `<path d="M0 ${y}H${w}" stroke="currentColor" stroke-width="1" ${x}/>`;
  const yan = (x, y, r = 5.2, dolu = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .74}" transform="rotate(-20 ${x} ${y})" fill="${dolu ? 'currentColor' : 'var(--kagit)'}" stroke="currentColor" stroke-width="1.6"/>`;
  const sap = (x, y1, y2, k = 1.4) => `<path d="M${x} ${y1}V${y2}" stroke="currentColor" stroke-width="${k}"/>`;
  const bes = w => [28, 38, 48, 58, 68].map(y => L(y, w, 'opacity=".45"')).join('');
  const C = {
    antik(w) { // Yunan harf notası, tek tel
      let s = L(66, w, 'opacity=".6"'); const h = ['C', 'Z', 'Z', 'K', 'I', 'Z', 'I', 'K', 'I', 'Z', 'I', 'K', 'O', 'C', 'O', 'Φ'];
      for (let i = 0, x = 22; x < w - 12; i++, x += 28) s += `<g class="ses"><text x="${x}" y="48" font-size="21" text-anchor="middle" fill="currentColor" font-family="Georgia,serif">${h[i % 16]}</text>${i % 3 ? '' : `<path d="M${x - 8} 26h16" stroke="currentColor" stroke-width="1.8"/>`}<circle cx="${x}" cy="66" r="2.6" fill="currentColor"/></g>`;
      return s;
    },
    ortacag(w) { // Dört çizgi, kare neumalar
      let s = [30, 41, 52, 63].map(y => L(y, w, 'opacity=".5"')).join('') + '<path d="M10 24h9M10 24v13h9" stroke="currentColor" stroke-width="4" fill="none"/>';
      const n = [[1, [52]], [1, [46, 35]], [0, [41]], [1, [35, 46, 52]], [0, [57]], [1, [52, 41]], [0, [46]], [1, [41, 46, 57]]];
      for (let i = 0, x = 40; x < w - 26; i++) { const p = n[i % 8]; s += '<g class="ses">'; p[1].forEach((y, j) => { s += `<rect x="${x}" y="${y - 4.5}" width="9" height="9" fill="currentColor"/>`; if (j < p[1].length - 1) s += `<path d="M${x + 8.4} ${y}V${p[1][j + 1]}" stroke="currentColor" stroke-width="1.3"/>`; x += 9; }); s += '</g>'; x += 13; }
      return s;
    },
    ronesans(w) { // Beyaz menzural: içi boş eşkenar dörtgenler
      let s = bes(w); const y0 = [58, 48, 43, 48, 53, 38, 43, 48, 58, 63];
      for (let i = 0, x = 20; x < w - 12; i++, x += i % 3 ? 22 : 33) { const y = y0[i % 10]; s += `<g class="ses"><path d="M${x} ${y - 6.5}l6 6.5-6 6.5-6-6.5z" fill="${i % 5 === 3 ? 'currentColor' : 'var(--kagit)'}" stroke="currentColor" stroke-width="1.8"/>${i % 4 ? sap(x, y - 6, y - 27) : ''}</g>`; }
      return s;
    },
    barok(w) { // Kesintisiz onaltılıklar
      let s = bes(w); const y = [63, 48, 43, 48, 38, 48, 43, 48];
      for (let x = 16, k = 0; x < w - 46; x += 58, k++) { const d = [0, -5, 5, 0][k % 4]; s += '<g class="ses">'; for (let j = 0; j < 4; j++) { const yy = y[(j + k * 4) % 8] + d; s += yan(x + j * 13, yy, 4.2) + sap(x + j * 13 + 3.8, yy - 1, 16 + d * .4, 1.2); } s += `<path d="M${x + 3.2} ${17 + d * .4}h40.2M${x + 3.2} ${23 + d * .4}h40.2" stroke="currentColor" stroke-width="3.4"/></g>`; }
      return s;
    },
    klasik(w) { // Soru–cevap: simetrik cümleler
      let s = bes(w); const y = [58, 48, 38, 43, 43, 38, 48, 53];
      for (let k = 0, x = 18; x + 90 < w; k++, x += 112) { s += '<g class="ses">'; for (let j = 0; j < 4; j++) { const yy = y[(k % 2) * 4 + j]; s += yan(x + j * 24, yy, 5, j < 3) + sap(x + j * 24 + 4.6, yy - 1, yy - 27); } s += `<path d="M${x} ${74}Q${x + 36} 90 ${x + 72} 74" fill="none" stroke="currentColor" stroke-width="1.8"/></g>`; }
      return s;
    },
    romantik(w) { // Geniş yay, dolgun akor, büyüyen gürlük
      let s = bes(w);
      for (let x = 24, k = 0; x + 62 < w; x += 108, k++) { s += '<g class="ses">'; [[0, [63, 53, 43]], [34, [53, 43, 33]], [64, [43, 33, 23]]].forEach(([dx, ys]) => { ys.forEach(yy => s += yan(x + dx, yy, 5)); s += sap(x + dx + 4.6, ys[0] - 1, ys[2] - 14); }); s += `<path d="M${x - 8} 40C${x + 4} 2 ${x + 58} -4 ${x + 74} 14C${x + 56} 1 ${x + 8} 8 ${x - 8} 40z" fill="currentColor"/><path d="M${x + 66} 80L${x - 6} 86L${x + 66} 92" fill="none" stroke="currentColor" stroke-width="1.5"/></g>`; }
      return s;
    },
    modern(w) { // On iki ses, kopuk noktalar
      let s = bes(w); const p = [[18, 63], [36, 23], [52, 78], [70, 43], [90, 88], [104, 33], [126, 58], [142, 13], [160, 73], [178, 48], [200, 18], [220, 68]];
      for (let o = 0; o < w; o += 240) p.forEach(([x, y], i) => { if (x + o < w - 6) s += `<g class="ses">${y > 72 || y < 24 ? `<path d="M${x + o - 9} ${y > 72 ? 78 : 18}h18" stroke="currentColor" opacity=".5"/>` : ''}<circle cx="${x + o}" cy="${y}" r="${[5, 3, 6.5, 4][i % 4]}" fill="currentColor"/>${i % 3 ? '' : `<path d="M${x + o} ${y}L${x + o + 16} ${y - 16}" stroke="currentColor" stroke-width="1.4"/>`}</g>`; });
      return s;
    },
    cagdas(w) { // Dalga biçimi
      let s = ''; for (let x = 8; x < w - 4; x += 6) { const h = 4 + Math.abs(Math.sin(x * .043) * Math.sin(x * .017 + .6) * 36 + Math.sin(x * .31) * 7); s += `<path class="ses" d="M${x} ${48 - h}V${48 + h}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`; }
      return s;
    },
    dogu(w) { // Usul darpları ve seyir eğrisi
      let s = L(70, w, 'opacity=".5"') + `<path d="M0 44`; for (let x = 20; x <= w + 20; x += 20) s += ` Q${x - 10} ${44 - 24 * Math.sin((x - 10) / 46) - 6} ${x} ${44 - 20 * Math.sin(x / 46)}`; s += '" fill="none" stroke="currentColor" stroke-width="2"/>';
      const u = [[1, 30], [0, 18], [0, 30], [1, 18], [0, 24], [0, 18]];
      for (let i = 0, x = 16; x < w - 8; x += u[i % 6][1] + 8, i++) s += `<g class="ses"><circle cx="${x}" cy="70" r="${u[i % 6][0] ? 7 : 4}" fill="${u[i % 6][0] ? 'currentColor' : 'var(--kagit)'}" stroke="currentColor" stroke-width="1.8"/></g>`;
      return s;
    }
  };
  K.motif = (id, w = 240) => `<svg class="motif" viewBox="0 0 ${w} 96" aria-hidden="true" fill="none">${C[id] ? C[id](w) : ''}</svg>`;
})(window.Kronofoni);
