/* Bütün şemalar burada SVG olarak üretilir. ciz(W) kutunun gerçek genişliğini alır; yazılar her ekranda aynı boyda kalır.
   Bir şemayı metne koymak için veri dosyasında ayrı satıra "@sema kimlik" yaz. */
(function (K) {
  const kac = K.kac;
  const yazi = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.b || 12.5}" ${o.a ? `text-anchor="${o.a}"` : ''} ${o.c ? `class="${o.c}"` : ''} ${o.k ? 'font-weight="600"' : ''}>${kac(s)}</text>`;
  const cizgi = (x1, y1, x2, y2, o = {}) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--${o.r || 'murekkep'})" stroke-width="${o.k || 1}" ${o.d ? `stroke-dasharray="${o.d}"` : ''} opacity="${o.o || 1}" fill="none"/>`;
  const kutu = (x, y, w, h, r = 'vurgu', o = 1) => `<rect x="${x}" y="${y}" width="${Math.max(1, w)}" height="${h}" fill="var(--${r})" opacity="${o}"/>`;
  const svg = (W, H, ic) => `<svg viewBox="0 0 ${W} ${H}" role="img">${ic}</svg>`;
  const S = {};

  /* Şerit çizici: her satır bir ses/katman. Blok: [başlangıç, süre, etiket, renk, saydamlık, perde(0-1)] */
  function rulo(W, satirlar, top, o = {}) {
    let c = '', y = 0; const x = v => v / top * W;
    
    for (const s of satirlar) {
      if (s.baslik) { c += yazi(0, y + 15, s.baslik, { k: 1, b: 13.5 }); y += 24; continue; }
      const h = s.h || 22; if (s.ad) { c += yazi(0, y + 12, s.ad, { c: 's' }); y += 17; }
      c += kutu(0, y, W, h, 'cizgi', .3);
      if (o.olcu) for (let i = 0; i <= top; i += o.olcu) c += cizgi(x(i), y - 3, x(i), y + h + 3, { o: .3 });
      for (const [b, u, e, r, p, pr] of s.b) {
        const bh = pr != null ? 6 : h, by = pr != null ? y + (h - 6) * (1 - pr) : y;
        c += kutu(x(b) + .75, by, x(u) - 1.5, bh, r || 'vurgu', p || 1);
        if (e) c += yazi(x(b + u / 2), by + h / 2 + 4.5, e, { a: 'middle', c: (p && p < .55) ? '' : 'k', b: 12, k: 1 });
      }
      y += h + (s.ara ?? 10);
    }
    return svg(W, y, c);
  }

  /* ---- Antik Çağ ---- */
  S.monokord = { ad: 'Tel bölünür, aralık doğar',
    ciz(W) { const t = [['Tam tel', 1, '1:1'], ['Oktav', 1 / 2, '2:1'], ['Tam beşli', 2 / 3, '3:2'], ['Tam dörtlü', 3 / 4, '4:3']]; let c = '';
      t.forEach(([a, l, o], i) => { const y = 34 + i * 48; c += yazi(0, y - 14, a, { k: 1 }) + yazi(W, y - 14, o, { a: 'end', c: 'v', k: 1 }) + cizgi(0, y, W, y, { r: 'cizgi', k: 2 }) + cizgi(0, y, W * l, y, { r: 'vurgu', k: 4 }) + `<path d="M${W * l - 6} ${y + 12}l6-12 6 12z" fill="var(--vurgu2)"/>`; });
      return svg(W, 192, c); },
    not: 'Eşit gerginlikteki tek telde titreşen bölüm kısaldıkça ses tizleşir. Tüm telin yarısı oktavı, üçte ikisi tam beşliyi, dörtte üçü tam dörtlüyü verir.',
    sesler: { 'Oktav': () => [{ f: 220 }, { f: 440, t: .6 }, ...K.akor([1, 2], 220, 1.3)], 'Beşli': () => [{ f: 220 }, { f: 330, t: .6 }, ...K.akor([1, 1.5], 220, 1.3)], 'Dörtlü': () => [{ f: 220 }, { f: 220 * 4 / 3, t: .6 }, ...K.akor([1, 4 / 3], 220, 1.3)] } };
  S.cinsler = { ad: 'Üç cins: dörtlünün içini doldurmanın yolları',
    ciz(W) { const t = [['Diatonik', [0, 200, 400, 500]], ['Kromatik', [0, 300, 400, 500]], ['Enarmonik', [0, 400, 450, 500]]]; let c = '';
      t.forEach(([a, p], i) => { const y = 40 + i * 56, x = v => 6 + v / 500 * (W - 12); c += yazi(0, y - 20, a, { k: 1 }) + cizgi(x(0), y, x(500), y, { r: 'cizgi', k: 2 }); p.forEach((v, j) => { const s = j === 0 || j === 3; c += `<circle cx="${x(v)}" cy="${y}" r="${s ? 6 : 5}" fill="var(--${s ? 'murekkep' : 'vurgu'})"/>`; }); [[0, 1], [1, 2], [2, 3]].forEach(([m, n]) => { const g = p[n] - p[m]; c += yazi(x((p[m] + p[n]) / 2), y + 19, g === 50 ? '¼' : g === 100 ? '½' : g / 200 + '', { a: 'middle', c: 's', b: 11.5 }); }); });
      return svg(W, 178, c); },
    not: 'Tetrakordun iki ucu (siyah) sabittir, içteki iki ses (renkli) cinsine göre yer değiştirir. Sayılar tam ses cinsinden aralıklardır; soldan sağa tizden peste inilir. Değerler Aristoksenos’un tipik bölünmelerinin sadeleştirilmiş hâlidir.',
    sesler: { 'Diatonik': () => K.dizi([500, 300, 100, 0], 293.66, .55), 'Kromatik': () => K.dizi([500, 200, 100, 0], 293.66, .55), 'Enarmonik': () => K.dizi([500, 100, 50, 0], 293.66, .55) } };

  /* ---- Orta Çağ ---- */
  S.guido = { ad: 'Ut–re–mi: bir ilahiden doğan hece merdiveni',
    ciz(W) { const h = ['ut', 're', 'mi', 'fa', 'sol', 'la']; let c = ''; for (let i = 0; i < 4; i++) c += cizgi(0, 30 + i * 18, W, 30 + i * 18, { o: .5 });
      h.forEach((a, i) => { const x = W * (i + .5) / 6, y = 93 - i * 9; c += kutu(x - 6, y - 6, 12, 12) + yazi(x, 128, a, { a: 'middle', k: 1, b: 15, c: 'v' }); if (i < 5) c += yazi(x + W / 12, 148, i === 2 ? 'yarım' : 'tam', { a: 'middle', c: 's', b: 11.5 }); });
      return svg(W, 154, c); },
    anahtar: [['Ut', 'queant laxis'], ['Re', 'sonare fibris'], ['Mi', 'ra gestorum'], ['Fa', 'muli tuorum'], ['Sol', 've polluti'], ['La', 'bii reatum']],
    not: 'Vaftizci Yahya ilahisinin her dizesi bir öncekinden bir basamak yukarıdan başlar. İlk heceler, içinde tek bir yarım ses (mi–fa) bulunan altı sesli hexachord’un adları olur.',
    sesler: { 'Heksakordu dinle': () => K.dizi([0, 200, 400, 500, 700, 900, 700, 500, 400, 200, 0], 196) } };
  const ezgi = (p, u, kaydir = 0, r, ot = 0) => { let t = 0; return p.map((v, i) => { const s = [t, u[i % u.length], '', r, 1, (v + ot) / 12]; t += u[i % u.length]; return s; }); };
  S.organum = { ad: 'Organumun üç evresi',
    ciz(W) { const e = [2, 3, 5, 3, 2, 0, 2, 3, 2, 0];
      return rulo(W, [{ baslik: 'Paralel organum (9.–10. yüzyıl)' }, { h: 46, b: [...ezgi(e, [1.6], 0, 'vurgu2', 0), ...ezgi(e, [1.6], 0, 'vurgu', 6)], ara: 16 },
        { baslik: 'Melizmatik organum (12. yüzyıl, Akitanya)' }, { h: 46, b: [[0, 8, '', 'vurgu2', 1, .1], [8, 8, '', 'vurgu2', 1, .25], ...ezgi([7, 8, 10, 9, 8, 7, 5, 7, 8, 10, 12, 10, 8, 7, 8, 7, 5, 7, 8, 10, 8, 7, 5, 4], [.667], 0, 'vurgu')], ara: 16 },
        { baslik: 'Notre Dame, modal ritimli üç ses (y. 1200)' }, { h: 60, b: [[0, 16, '', 'vurgu2', 1, .02], ...ezgi([5, 6, 7, 6, 5, 4, 5, 7, 8, 7, 5, 6], [.89, .445]), ...ezgi([10, 9, 8, 10, 12, 10, 9, 8, 7, 8, 10, 9], [.89, .445]).map(b => [b[0], b[1], '', 'murekkep', 1, b[5]])].concat([5, 6, 7, 6, 5, 4, 5, 7, 8, 7, 5, 6].map((v, i) => [8.01 + Math.floor(i / 2) * 1.335 + (i % 2 ? .89 : 0), i % 2 ? .445 : .89, '', 'vurgu', 1, (v + 1) / 12])).concat([10, 9, 8, 10, 12, 10, 9, 8, 7, 8, 10, 9].map((v, i) => [8.01 + Math.floor(i / 2) * 1.335 + (i % 2 ? .89 : 0), i % 2 ? .445 : .89, '', 'murekkep', 1, (v - 1) / 12])), ara: 0 }], 16); },
    anahtar: [['■', 'esas ezgi (ilahi)', 'vurgu2'], ['■', 'eklenen ses', 'vurgu'], ['■', 'üçüncü ses', 'murekkep']],
    not: 'Yatay eksen zaman, dikey eksen perde. Önce eklenen ses ilahiyi gölge gibi izler; sonra ilahi uzun seslere gerilip taşıyıcıya dönüşür, üst ses serbestleşir; Paris’te üst sesler ölçülü ritme bağlanır. Ezgiler temsilîdir.',
    sesler: { 'Paralel beşli organum': () => [0, 200, 300, 200, 0, -200, 0].flatMap((c, i) => K.akor([1, 1.5], 196 * 2 ** (c / 1200), i * .55, .55)) } };
  const KIP = [['1. mod (uzun–kısa)', [2, 1]], ['2. mod (kısa–uzun)', [1, 2]], ['3. mod (çok uzun–kısa–uzun)', [3, 1, 2]], ['4. mod (kısa–uzun–çok uzun)', [1, 2, 3]], ['5. mod (çok uzunlar)', [3]], ['6. mod (kısalar)', [1]]];
  const doldur = (p, n) => { const r = []; let t = 0, i = 0; while (t < n) { r.push([t, p[i % p.length]]); t += p[i++ % p.length]; } return r; };
  S.kipler = { ad: 'Altı ritmik mod', ciz: W => rulo(W, KIP.map(([a, p]) => ({ ad: a, h: 14, b: doldur(p, 12).map(([t, d]) => [t, d, '', d === 1 ? 'vurgu2' : 'vurgu']) })), 12, { olcu: 3 }),
    not: 'Notre Dame ritmi üçlü vuruşlara dayanır; üç sayısı kusursuzluğun ve Teslis’in simgesi sayılırdı. Dikey çizgiler üçer birimlik “perfectio”ları gösterir; kısa notalar ikinci renktedir.',
    sesler: Object.fromEntries(KIP.slice(0, 3).map(([a, p], i) => [`${i + 1}. mod`, () => doldur(p, 12).map(([t, d]) => ({ f: 330, t: t * .24, d: d * .22 }))])) };
  S.izoritim = { ad: 'İzoritim: ritim ile ezgi ayrı ayrı döner',
    ciz: W => rulo(W, [{ ad: 'Color (perde dizisi), iki kez', b: [[0, 18, 'Color I'], [18, 18, 'Color II', 'vurgu', .75]] }, { ad: 'Talea (ritim kalıbı), üç kez', b: [[0, 12, 'Talea I', 'vurgu2'], [12, 12, 'Talea II', 'vurgu2', .75], [24, 12, 'Talea III', 'vurgu2']] }, { ad: 'Tenorda duyulan', h: 40, b: [0, 12, 24].flatMap((o, k) => [[0, 4], [4, 2], [6, 1], [7, 1], [8, 4]].map(([t, d], i) => [o + t, d, '', 'murekkep', 1, [.2, .5, .8, .6, .35, .1, .7][(k * 5 + i) % 7]])), ara: 0 }], 36),
    not: 'On beş notalık bir tenorda ritim kalıbı üç kez, perde dizisi iki kez döner; ikisi ancak sonda birlikte biter. Bu gizli iskelet dinleyenden çok, eseri bilen icracıya ve Tanrı’ya hitap eder.' };
  S.menzural = { ad: 'Ars Nova’nın dört ölçüsü',
    ciz: W => rulo(W, [['Tempus perfectum, prolatio maior (3×3)', 3, 3], ['Tempus perfectum, prolatio minor (3×2)', 3, 2], ['Tempus imperfectum, prolatio maior (2×3)', 2, 3], ['Tempus imperfectum, prolatio minor (2×2)', 2, 2]].flatMap(([a, t, p]) => [{ ad: a, h: 13, ara: 2, b: Array.from({ length: t }, (_, i) => [i * 36 / t, 36 / t]) }, { h: 9, ara: 13, b: Array.from({ length: t * p }, (_, i) => [i * 36 / t / p, 36 / t / p, '', 'vurgu2']) }]), 36),
    not: 'Bir brevis (tam genişlik) ikiye ya da üçe, her semibrevis de (üst sıra) ikiye ya da üçe bölünerek minimaları (alt sıra) verir. Bugünkü 9/8, 3/4, 6/8 ve 2/4 ölçülerin atasıdır.' };

  /* ---- Rönesans ---- */
  S.cantusfirmus = { ad: 'Cantus firmus missa', ciz: W => rulo(W, [{ ad: 'Superius', h: 26, b: ezgi([8, 9, 11, 9, 8, 6, 8, 9, 6, 5, 6, 8, 9, 11, 12, 9], [1.5, .5, 1, 1]) }, { ad: 'Contratenor', h: 26, b: ezgi([5, 3, 5, 6, 8, 6, 5, 3, 1, 3, 5, 6, 5, 3, 5, 5], [1, 1, .5, 1.5]) }, { ad: 'Tenor: ödünç ezgi, uzun değerlerle', h: 26, b: [[0, 3, '', 'vurgu2', 1, .3], [3, 3, '', 'vurgu2', 1, .55], [6, 4, '', 'vurgu2', 1, .75], [10, 2, '', 'vurgu2', 1, .55], [12, 4, '', 'vurgu2', 1, .3]] }, { ad: 'Bassus', h: 26, b: ezgi([3, 5, 1, 3, 5, 6, 3, 0], [2]), ara: 0 }], 16),
    not: 'Missanın bütün bölümlerinde tenorda aynı ezgi yatar: kimi zaman bir ilahi, kimi zaman *L’homme armé* gibi bir sokak şarkısı. Beş ayrı dua metni ilk kez tek bir büyük müzik yapısına dönüşür.'.replace(/\*/g, '') };
  const T = [[0, 2], [2, 1], [3, 1], [4, 2]];
  S.taklit = { ad: 'Taklit: bir düşünce sesten sese dolaşır', ciz: W => rulo(W, ['Superius', 'Altus', 'Tenor', 'Bassus'].map((a, i) => ({ ad: a, h: 28, b: [...T.map(([t, d], j) => [i * 3 + t, d, '', 'vurgu', 1, [.2, .5, .7, .9][j]]), ...(i * 3 + 6 < 18 ? ezgi([6, 4, 5, 3, 6, 8, 5, 4, 6, 5, 3, 4], [1.5, .5]).map(b => [b[0] + i * 3 + 6, b[1], '', 'murekkep', .35, b[5]]).filter(b => b[0] + b[1] <= 18) : [])] })), 18),
    not: 'Renkli bölüm aynı ezgi başıdır; sesler onu sırayla devralır. Her yeni söz dizesi yeni bir taklit noktası açar. Hiçbir ses diğerinin eşlikçisi değildir.',
    sesler: { 'Taklit girişlerini dinle': () => [[0, 587.33], [1.35, 440], [2.7, 293.66], [4.05, 220]].flatMap(([t, f]) => [[0, .9, 0], [.9, .45, 300], [1.35, .45, 500], [1.8, .9, 700]].map(([a, d, c]) => ({ f: f * 2 ** (c / 1200), t: t + a, d, g: .1 }))) } };
  S.baski = { ad: 'İki baskı yöntemi',
    ciz(W) { let c = ''; const g = Math.min(150, (W - 40) / 3), diz = (x, y, w) => [0, 1, 2, 3, 4].map(i => cizgi(x, y + i * 7, x + w, y + i * 7, { o: .7 })).join(''), not_ = (x, y, w) => [.15, .38, .6, .85].map((a, i) => { const nx = x + w * a, ny = y + [21, 14, 7, 14][i]; return `<path d="M${nx} ${ny - 5}l5 5-5 5-5-5z" fill="var(--vurgu)"/>` + cizgi(nx, ny - 5, nx, ny - 22, { r: 'vurgu', k: 1.5 }); }).join('');
      c += yazi(0, 14, 'Petrucci, Venedik 1501: ayrı ayrı baskılar', { k: 1, b: 13.5 }); [0, 1, 2].forEach(i => { const x = i * (g + 20); c += `<rect x="${x + .5}" y="30.5" width="${g - 1}" height="74" fill="none" stroke="var(--cizgi)"/>`; if (i === 0) c += diz(x + 8, 52, g - 16); if (i === 1) c += yazi(x + g / 2, 97, 'O salutaris', { a: 'middle', b: 12 }); if (i === 2) c += diz(x + 8, 52, g - 16) + not_(x + 8, 52, g - 16) + yazi(x + g / 2, 97, 'O salutaris', { a: 'middle', b: 12 }); c += yazi(x + g / 2, 122, ['1. dizek', '2. söz', '3. nota'][i], { a: 'middle', c: 's' }); });
      c += yazi(0, 160, 'Attaingnant, Paris 1528: tek baskı', { k: 1, b: 13.5 }); const n = 8, k = Math.min(38, (W - 10) / n); for (let i = 0; i < n; i++) { const x = i * (k + 1.5); c += `<rect x="${x + .5}" y="172.5" width="${k - 1}" height="54" fill="none" stroke="var(--cizgi)"/>` + diz(x, 187, k); if (i % 3 !== 2) { const ny = 187 + [21, 14, 0, 7, 14, 0, 14, 21][i]; c += `<path d="M${x + k / 2} ${ny - 5}l5 5-5 5-5-5z" fill="var(--vurgu)"/>`; } }
      return svg(W, 232, c); },
    not: 'Petrucci’nin sayfaları kâğıdın presten birden çok kez geçmesiyle oluşuyordu: kusursuz ama pahalı. Attaingnant’ın hurufatında her nota kendi küçük dizek parçasını taşır; çizgilerde minik kesikler kalır ama tek baskı yeter.' };
  S.cokkoro = { ad: 'Cori spezzati: mekânda bölünmüş korolar', ciz: W => rulo(W, [{ ad: 'I. koro (sol galeri)', h: 30, b: [[0, 4, 'I'], [7, 3, 'I'], [12, 2, 'I'], [16, 8, 'I']] }, { ad: 'II. koro (sağ galeri)', h: 30, b: [[4, 3, 'II', 'vurgu2'], [10, 2, 'II', 'vurgu2'], [14, 2, 'II', 'vurgu2'], [16, 8, 'II', 'vurgu2']] }, { ad: 'Orglar ve üflemeliler', h: 14, b: [[0, 24, '', 'murekkep', .3]], ara: 0 }], 24),
    not: 'Korolar önce uzun cümlelerle, sonra giderek kısalan aralıklarla yanıtlaşır, sonunda birleşir. Karşıtlık ve gürlük, müziğin yapı taşı olur: Barok konçertonun tohumu.' };

  /* ---- Barok ---- */
  S.monodi = { ad: 'Eşit seslerden ezgi–bas kutuplaşmasına', ciz: W => rulo(W, [{ baslik: 'Prima pratica: dört eşit ses' }, ...[3, 1, 2, 0].map((k, i) => ({ h: 14, ara: 4, b: ezgi([5, 8, 6, 9, 7, 5, 8, 6].map(v => v + k - 1), [1, 1.5, .5, 1], 0, ['vurgu', 'murekkep', 'vurgu2', 'murekkep'][i]).map(b => [(b[0] + i * .5) % 8 * 2, Math.min(b[1] * 2, 16 - (b[0] + i * .5) % 8 * 2), '', b[3], .9, b[5]]) })), { baslik: 'Seconda pratica: söz egemen' }, { ad: 'Solo ses, konuşur gibi serbest', h: 34, b: ezgi([8, 8, 9, 11, 11, 8, 6, 5, 6, 8, 9, 5], [.6, .5, 1.5, 2.2, .4, 1.1, 1.7]).filter(b => b[0] + b[1] <= 16) }, { ad: 'Doğaçlanan akorlar (klavsen, lavta, theorbo)', h: 16, b: [[0, 4], [4, 3], [7, 5], [12, 4]].map(b => [...b, '', 'murekkep', .22]) }, { ad: 'Şifreli bas', h: 18, b: [[0, 4, '5'], [4, 3, '6'], [7, 5, '4–3'], [12, 4, '5']].map(b => [...b, 'vurgu2']), ara: 0 }], 16),
    not: 'Basın üstündeki rakamlar çalınacak akoru söyler, notalarını değil. Orta sesler yazılmaz, icracı doldurur.' };
  S.ritornello = { ad: 'Ritornello biçimi', ciz: W => rulo(W, [{ ad: 'Orkestra (tutti)', h: 34, b: [[0, 5, 'R'], [8, 2, 'R'], [14, 2, 'R'], [20, 2, 'R'], [27, 4, 'R']] }, { ad: 'Solist', h: 22, b: [[5, 3, '1', 'vurgu2'], [10, 4, '2', 'vurgu2'], [16, 4, '3', 'vurgu2'], [22, 5, '4', 'vurgu2']] }, { ad: 'Ton', h: 18, b: [[0, 5, 'ana'], [5, 9, 'gezinir', '', .3], [14, 8, 'uzak', '', .45], [22, 9, 'ana']], ara: 0 }], 31),
    not: 'Orkestranın dönüp gelen nakaratı (R) sütun, solistin serüvenleri (1–4) kemerdir. Dinlerken nakaratın her seferinde hangi tonda ve ne kadar kısaltılmış geldiğine kulak ver.' };
  S.fug = { ad: 'Dört sesli bir füg nasıl başlar?', ciz: W => rulo(W, [['Soprano', [[8, 4, 'K'], [12, 4, 'KK', 'vurgu2'], [16, 6, 'serbest', 'murekkep', .25]]], ['Alto', [[4, 4, 'C', 'vurgu', .72], [8, 4, 'KK', 'vurgu2'], [12, 10, 'serbest', 'murekkep', .25]]], ['Tenor', [[0, 4, 'K'], [4, 4, 'KK', 'vurgu2'], [8, 14, 'serbest', 'murekkep', .25]]], ['Bas', [[12, 4, 'C', 'vurgu', .72], [16, 4, 'KK', 'vurgu2'], [20, 2, '', 'murekkep', .25]]]].map(([a, b]) => ({ ad: a, b })), 22),
    anahtar: [['K', 'konu, ana tonda'], ['C', 'cevap, beşli yukarıda'], ['KK', 'karşı konu']], not: 'Konu bütün seslerde bir kez duyulunca serim biter; ardından ara bölümler ve yeni girişler gelir. Burada giriş sırası temsilîdir.' };
  S.koma = { ad: 'On iki beşli neden kapanmaz?',
    ciz(W) { const n = ['Do', 'Sol', 'Re', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯', 'Sol♯', 'Re♯', 'La♯', 'Mi♯', 'Si♯'], r = Math.min(W * .36, 135), cx = W / 2, cy = r + 34; let c = '', y = '';
      n.forEach((a, i) => { const t = -Math.PI / 2 + i * (2 * Math.PI + .28) / 12, q = r + i * 1.1, x = cx + q * Math.cos(t), z = cy + q * Math.sin(t); y += (i ? 'L' : 'M') + x + ' ' + z; const son = i === 12; c += `<circle cx="${x}" cy="${z}" r="${son || !i ? 7 : 4.5}" fill="var(--${son ? 'vurgu2' : 'vurgu'})"/>` + yazi(cx + (q + 22) * Math.cos(t) + (son ? 14 : i ? 0 : -8), cy + (q + 22) * Math.sin(t) + 5, a, { a: 'middle', k: son || !i, c: son ? 'v2' : '' }); });
      return svg(W, cy + r + 44, `<path d="${y}" fill="none" stroke="var(--cizgi)" stroke-width="2"/>` + c + yazi(cx, cy - 4, '12 saf beşli', { a: 'middle', b: 14 }) + yazi(cx, cy + 15, '= 7 oktav + 23,5 sent', { a: 'middle', c: 's' })); },
    not: 'Do’dan saf (3:2) beşlilerle on iki adım çıkınca yine Do’ya varmak gerekir; oysa Si♯ yaklaşık bir çeyrek yarım ses daha tizdir. Pisagor koması denen bu fazlalığı kimin sırtına yükleyeceğimiz, akort tarihinin ta kendisidir.',
    sesler: { 'Do ile “varılan Do”yu birlikte çal': () => [{ f: 261.63, d: 1 }, { f: 261.63 * 2 ** (23.46 / 1200), t: 1.1, d: 1 }, ...K.akor([1, 2 ** (23.46 / 1200)], 261.63, 2.3, 3)] } };

  /* ---- Klasik ---- */
  S.cumle = { ad: 'Galant cümle: soru ve cevap', ciz: W => rulo(W, [{ ad: 'Ezgi: 4 + 4 ölçü', h: 44, b: [[0, 1, 3], [1, 1, 5], [2, 2, 8], [4, 1, 7], [5, 1, 6], [6, 1, 5], [7, 1, 4], [8, 1, 3], [9, 1, 5], [10, 2, 8], [12, 1, 6], [13, 1, 4], [14, 2, 3]].map(([t, d, p]) => [t, d, '', t < 8 ? 'vurgu' : 'vurgu2', 1, p / 9]) }, { ad: 'Armoni', b: [[0, 4, 'I'], [4, 2, 'IV', '', .7], [6, 2, 'V', 'vurgu', .85], [8, 4, 'I'], [12, 2, 'V', 'vurgu', .85], [14, 2, 'I']], ara: 0 }], 16, { olcu: 2 }),
    not: 'İlk yarı V’te askıda kalır (soru), ikinci yarı I’e döner (cevap). Barok’un sonsuz örgüsünün yerini nefes alan, akılda kalan, simetrik cümleler alır.',
    sesler: { 'Soru': () => [[0, 1, 0], [1, 1, 400], [2, 2, 700], [4, 1, 600 - 100], [5, 1, 500], [6, 1, 400], [7, 1, 200]].map(([t, d, c]) => ({ f: 392 * 2 ** (c / 1200), t: t * .3, d: d * .3 })), 'Cevap': () => [[0, 1, 0], [1, 1, 400], [2, 2, 700], [4, 1, 500], [5, 1, 200], [6, 2, 0]].map(([t, d, c]) => ({ f: 392 * 2 ** (c / 1200), t: t * .3, d: d * .3 })) } };
  S.sonat = { ad: 'Sonat biçimi: iki tonun dramı', ciz: W => rulo(W, [{ ad: 'Bölüm', b: [[0, 12, 'Serim'], [12, 9, 'Gelişme', 'murekkep', .75], [21, 12, 'Yeniden serim'.slice(0, W < 430 ? 8 : 20)], [33, 3, W < 430 ? '' : 'Koda', 'murekkep', .5]] }, { ad: 'Temalar', b: [[0, 4, 'A'], [4, 2, '', 'murekkep', .2], [6, 6, 'B', 'vurgu2'], [12, 9, W < 430 ? 'A + B' : 'A ve B parçaları', 'murekkep', .2], [21, 4, 'A'], [25, 2, '', 'murekkep', .2], [27, 6, 'B', 'vurgu2'], [33, 3, 'A']] }, { ad: 'Ton', b: [[0, 6, 'I'], [6, 6, 'V', 'vurgu2'], [12, 9, 'dolaşır', 'murekkep', .2], [21, 15, 'I']], ara: 0 }], 36),
    not: 'Serimde iki tema iki ayrı tondadır; gelişmede çatışırlar; yeniden serimde ikinci tema da ana tona katılır. Gerilimi yaratan temaların kendisinden çok, tonların arasındaki bu uzaklık ve uzlaşmadır.' };
  S.orkestra = { ad: 'Orkestra nasıl büyüdü?',
    ciz(W) { const t = [['Esterházy sarayı, 1761', 15], ['Köthen sarayı, y. 1720', 17], ['Salomon konserleri, Londra 1791', 40], ['Bahar Ayini, 1913', 100], ['Bayreuth, Ring, 1876', 115], ['Mahler 8, ilk seslendiriliş, 1910', 171]]; let c = ''; t.forEach(([a, n], i) => { const y = i * 40, w = n / 171 * (W - 44); c += yazi(0, y + 13, a) + kutu(0, y + 19, w, 11) + yazi(w + 7, y + 29, '~' + n, { k: 1 }); }); return svg(W, 236, c); },
    not: 'Yaklaşık çalgıcı sayıları. Mahler’in Münih’teki ilk seslendirilişinde bunlara 850’den fazla koro sanatçısı ve solist eklenmişti; “Binler Senfonisi” adı buradan gelir.' };

  /* ---- Romantik ---- */
  S.idee = { ad: 'Bir sevgilinin beş yüzü: idée fixe', ciz: W => rulo(W, [['I. Düşler, tutkular', [[4, 5], [16, 3], [24, 2]]], ['II. Bir balo', [[10, 3], [25, 2]]], ['III. Kırlarda', [[13, 3]]], ['IV. İdam yürüyüşü', [[28.2, .8]]], ['V. Cadılar sabahı düşü', [[3, 3]]]].map(([a, b], i) => ({ ad: a, h: 16, b: [[0, 30, '', 'murekkep', .12], ...b.map(x => [...x, '', i === 4 ? 'vurgu2' : 'vurgu'])] })), 30),
    not: 'Renkli yerler sevgili ezgisinin belirdiği anlardır (konumlar yaklaşık). Aşkla başlar, valsin kalabalığında görünür, giyotin inmeden bir an akla gelir, son bölümde kaba bir dansa dönüşür.' };
  S.tristan = { ad: 'Tristan akoru: çözülmeyen özlem',
    ciz(W) { const y = m => 210 - (m - 51) * 9, k = [[W * .3, [53, 59, 63, 68], 'Tristan akoru', ['Fa', 'Si', 'Re♯', 'Sol♯']], [W * .72, [52, 56, 62, 71], 'Çözüm mü? Yine dominant', ['Mi', 'Sol♯', 'Re', 'Si']]]; let c = '';
      [[53, 52], [59, 56], [63, 62], [68, 71]].forEach(([a, b]) => c += `<path d="M${k[0][0] + 26} ${y(a)}L${k[1][0] - 26} ${y(b)}" stroke="var(--cizgi)" stroke-width="2"/>`);
      k.forEach(([x, m, a, n], j) => { m.forEach((p, i) => { c += kutu(x - 26, y(p) - 6, 52, 12, j ? 'vurgu2' : 'vurgu') + yazi(j ? x + 34 : x - 34, y(p) + 5, n[i], { a: j ? 'start' : 'end' }); }); c += yazi(x, 236, a, { a: 'middle', k: 1, b: W < 420 ? 11.5 : 13 }); });
      return svg(W, 244, c); },
    not: 'Prelüdün açılışındaki akor, bir başka gerilimli akora çözülür. Beklenen huzur dört saat boyunca ertelenir ve ancak operanın son ölçülerinde gelir.',
    sesler: { 'Akoru ve “çözümünü” dinle': () => [...[53, 59, 63, 68].map(m => ({ f: 440 * 2 ** ((m - 69) / 12), d: 2, g: .09 })), ...[52, 56, 62, 71].map(m => ({ f: 440 * 2 ** ((m - 69) / 12), t: 2.1, d: 2.4, g: .09 }))] } };

  /* ---- Modernizm ---- */
  const AD12 = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  function saatler(W, l) { const kol = W < 460 ? 1 : l.length, g = W / kol, r = Math.min(g * .3, 78), h = r * 2 + 78; let c = '';
    l.forEach(([a, gr], i) => { const cx = g * (i % kol) + g / 2, cy = Math.floor(i / kol) * h + r + 44; c += yazi(cx, cy - r - 28, a, { a: 'middle', k: 1, b: 13.5 }) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--cizgi)"/>`; const n = p => [cx + r * Math.sin(p * Math.PI / 6), cy - r * Math.cos(p * Math.PI / 6)];
      gr.forEach((s, j) => c += `<path d="M${s.map(p => n(p).join(' ')).join('L')}Z" fill="var(--${j ? 'vurgu2' : 'vurgu'})" fill-opacity=".16" stroke="var(--${j ? 'vurgu2' : 'vurgu'})" stroke-width="1.8"/>`);
      for (let p = 0; p < 12; p++) { const [x, y] = n(p), v = gr.findIndex(s => s.includes(p)); c += `<circle cx="${x}" cy="${y}" r="${v < 0 ? 2.5 : 5}" fill="var(--${v < 0 ? 'soluk' : v ? 'vurgu2' : 'vurgu'})"/>` + yazi(cx + (r + 15) * Math.sin(p * Math.PI / 6), cy - (r + 15) * Math.cos(p * Math.PI / 6) + 4, AD12[p], { a: 'middle', b: 10.5, c: v < 0 ? 's' : '' }); } });
    return svg(W, h * Math.ceil(l.length / kol), c); }
  S.diziler = { ad: 'Tonal yerçekiminden kaçış: üç dizi', ciz: W => saatler(W, [['Pentatonik', [[0, 2, 4, 7, 9]]], ['Tam ton', [[0, 2, 4, 6, 8, 10]]], ['Oktatonik', [[0, 1, 3, 4, 6, 7, 9, 10]]]]),
    not: 'On iki sesin saat kadranı. Majör ve minör dizilerin asimetrisi bize “ev”in neresi olduğunu söyler; tam ton ve oktatonik diziler simetriktir, hiçbir ses diğerinden daha çok ev değildir. Pentatonikte ise yarım ses, yani çekim gücü yoktur.',
    sesler: { 'Pentatonik': () => K.dizi([0, 200, 400, 700, 900, 1200]), 'Tam ton': () => K.dizi([0, 200, 400, 600, 800, 1000, 1200]), 'Oktatonik': () => K.dizi([0, 100, 300, 400, 600, 700, 900, 1000, 1200]) } };
  S.petruska = { ad: 'İki ton aynı anda: Do majör ile Fa♯ majör', ciz: W => saatler(W, [['Petruşka akoru', [[0, 4, 7], [6, 10, 1]]]]), not: 'Çemberin tam karşı uçlarındaki iki akor üst üste biner. Kukla Petruşka’nın yarı insan, yarı oyuncak hâli bu kaynaşmayan ikilikte duyulur.',
    sesler: { 'Tek tek, sonra birlikte': () => [...K.akor([1, 1.26, 1.498], 261.63, 0, 1), ...K.akor([1.414, 1.782, 2.119], 261.63, 1.1, 1), ...K.akor([1, 1.26, 1.498, 1.414, 1.782, 2.119], 261.63, 2.2, 2)] } };
  const DIZI = [4, 5, 7, 1, 6, 3, 8, 2, 11, 0, 9, 10], AK = ['Do', 'D♭', 'Re', 'M♭', 'Mi', 'Fa', 'G♭', 'Sol', 'L♭', 'La', 'S♭', 'Si'];
  S.onikises = { ad: 'On iki ses matrisi (Schoenberg, Op. 25)', ciz(W) { const g = Math.min(W / 12, 44); let c = ''; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const v = (DIZI[j] + DIZI[0] - DIZI[i] + 24) % 12, bas = i === 0 || j === 0; c += `<rect x="${j * g + .5}" y="${i * g + .5}" width="${g - 1}" height="${g - 1}" fill="var(--${bas ? (i ? 'vurgu2' : 'vurgu') : 'kagit'})" opacity="${bas ? 1 : .8}"/>` + yazi(j * g + g / 2, i * g + g / 2 + 4, AK[v], { a: 'middle', b: Math.min(12.5, g * .44), c: bas ? 'k' : '', k: bas }); } return svg(W, g * 12, c); },
    not: 'Satırlar soldan sağa dizinin kendisi, sağdan sola gerilemesi; sütunlar yukarıdan aşağı çevrimi, aşağıdan yukarı çevrimin gerilemesidir. Bütün eser bu 48 biçimden kurulur: hiçbir ses öne çıkmaz, yine de hiçbir şey rastgele değildir. (M♭, L♭, S♭: Mi, La, Si bemol; D♭, G♭: Re, Sol bemol.)',
    sesler: { 'Diziyi dinle': () => K.dizi(DIZI.map(p => p * 100), 261.63, .4), 'Gerilemesini dinle': () => K.dizi(DIZI.slice().reverse().map(p => p * 100), 261.63, .4) } };
  S.mobil = { ad: 'Açık biçim: her seferinde başka yol', ciz(W, z) { const n = 9, a = z || [0, 4, 7, 2, 6, 1], g = W / 3, h = 62; let c = '', y = ''; const m = i => [g * (i % 3) + g / 2, Math.floor(i / 3) * h + 32];
      a.forEach((i, k) => y += (k ? 'L' : 'M') + m(i).join(' ')); c += `<path d="${y}" fill="none" stroke="var(--vurgu2)" stroke-width="2.5"/>`; for (let i = 0; i < n; i++) { const [x, q] = m(i), s = a.indexOf(i); c += `<rect x="${x - 27}" y="${q - 17}" width="54" height="34" fill="var(--${s < 0 ? 'kagit' : 'vurgu'})" stroke="var(--cizgi)"/>` + yazi(x, q + 5, s < 0 ? 'ABCDEFGHI'[i] : `${'ABCDEFGHI'[i]} (${s + 1})`, { a: 'middle', c: s < 0 ? 's' : 'k', k: 1 }); } return svg(W, h * 3 + 4, c); },
    not: 'Besteci parçaları yazar, sırayı icracı ya da rastlantı belirler. Aynı eserin iki yorumu hiç aynı olmaz.',
    kur(el, yenile) { const b = document.createElement('div'); b.className = 'kaydir'; b.innerHTML = '<button class="dugme">Yeni bir yol seç</button>'; b.firstChild.onclick = () => { const l = [...Array(9).keys()]; for (let i = 8; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } yenile(l.slice(0, 5 + Math.floor(Math.random() * 4))); }; el.append(b); } };
  const FK = [1, 1, 0, 1, 0, 1, 0, 0]; /* yalnızca örnek kalıp; belirli bir eserden alınmadı */
  S.faz = { ad: 'Faz kayması: aynı kalıp, kayan ayna', ciz(W, z = 1) { const s = (k, r) => FK.concat(FK).map((_, i) => FK[(i + k) % 8] ? [i, 1, '', r] : null).filter(Boolean); return rulo(W, [{ ad: '1. çalgıcı: sabit', b: s(0, 'vurgu') }, { ad: `2. çalgıcı: ${z} birim kaymış`, b: s(z, 'vurgu2') }, { ad: 'Birlikte duyulan', b: Array.from({ length: 16 }, (_, i) => { const a = FK[i % 8], b = FK[(i + z) % 8]; return a || b ? [i, 1, '', 'murekkep', a && b ? 1 : .4] : null; }).filter(Boolean), ara: 0 }], 16, { olcu: 4 }); },
    not: 'Kaydırıcıyı oynat: iki yalın kalıbın arasından, kimsenin çalmadığı üçüncü bir ritim doğar. Minimalizmin sırrı budur; besteci yalnızca süreci başlatır.',
    kur(el, yenile) { let z = 1; const b = document.createElement('div'); b.className = 'kaydir'; b.innerHTML = '<label>Kayma <input type="range" min="0" max="7" value="1" aria-label="Kayma miktarı"></label><button class="dugme">Dinle</button>'; b.querySelector('input').oninput = e => { z = +e.target.value; yenile(z); }; b.querySelector('button').onclick = () => { const n = []; for (let i = 0; i < 32; i++) { if (FK[i % 8]) n.push({ f: 440, t: i * .15, d: .12 }); if (FK[(i + z) % 8]) n.push({ f: 587.33, t: i * .15, d: .12, g: .12 }); } K.cal(n); }; el.append(b); } };

  /* ---- Çağdaş ---- */
  S.spektrum = { ad: 'Bir sesin içindeki akor: doğuşkanlar',
    ciz(W) { const n = 16, g = W / n, ad = ['Mi', 'Mi', 'Si', 'Mi', 'Sol♯', 'Si', 'Re', 'Mi', 'Fa♯', 'Sol♯', 'La♯', 'Si', 'Do', 'Re', 'Re♯', 'Mi']; let c = ''; for (let i = 1; i <= n; i++) { const h = 150 / i ** .55, s = 1200 * Math.log2(i), f = Math.round(s - Math.round(s / 100) * 100), x = (i - 1) * g, ay = Math.abs(f) > 12; c += kutu(x + g * .18, 172 - h, g * .64, h, ay ? 'vurgu2' : 'vurgu') + yazi(x + g / 2, 188, i, { a: 'middle', c: 's', b: 11 }) + yazi(x + g / 2, 204, ad[i - 1], { a: 'middle', b: W < 420 ? 8.5 : 11.5 }) + (ay ? yazi(x + g / 2, 219, (f > 0 ? '+' : '−') + Math.abs(f), { a: 'middle', c: 'v2', b: W < 420 ? 8.5 : 11 }) : ''); } return svg(W, 224, c); },
    not: 'Trombonun pes Mi’sinin ilk 16 doğuşkanı. İkinci renktekiler piyanodaki en yakın sesten belirgin biçimde sapar (fark, sent olarak). Spektral besteci orkestrayı bu iç yapıya göre akort eder. Sütun boyları temsilîdir.',
    sesler: { 'Doğuşkanları sırayla dinle': () => Array.from({ length: 14 }, (_, i) => ({ f: 82.41 * (i + 1), t: i * .22, d: 3.6 - i * .2, g: .07 })) } };
  S.icice = { ad: 'İç içe geçen ritimler', ciz: W => rulo(W, [{ ad: 'Ölçü: 4 vuruş', b: [0, 15, 30, 45].map(t => [t, 15, '', 'murekkep', .4]) }, { ad: '4 yerine 5', b: [0, 12, 24, 36, 48].map(t => [t, 12]) }, { ad: 'Son üçünün içinde, 3 yerine 4', b: [[0, 12], [12, 12], ...[0, 1, 2, 3].map(i => [24 + i * 9, 9, '', 'vurgu2'])] }, { ad: 'Son ikisinin içinde, 4 yerine 7', b: [[0, 12], [12, 12], [24, 9, '', 'vurgu2'], [33, 9, '', 'vurgu2'], ...Array.from({ length: 7 }, (_, i) => [42 + i * 18 / 7, 18 / 7, '', 'murekkep'])], ara: 0 }], 60, { olcu: 15 }),
    not: 'Yeni Karmaşıklık’ta orantılar birbirinin içine yerleşir. Örnek temsilîdir ama sayfadaki gerçek yoğunluğun yalnızca başlangıcıdır.' };
  S.tintin = { ad: 'Tintinnabuli: adım ve çan', ciz(W) { const M = [57, 59, 60, 62, 64, 62, 60, 59, 57], tr = [52, 57, 60, 64, 69], t = M.map(m => tr.filter(x => x < m).pop()); const o = m => (m - 50) / 16; return rulo(W, [{ h: 110, b: M.flatMap((m, i) => [[i, .95, '', 'vurgu', 1, o(m)], [i, .95, '', 'vurgu2', 1, o(t[i])]]), ara: 0 }], 9); },
    anahtar: [['■', 'M sesi: dizide adım adım yürüyen ezgi', 'vurgu'], ['■', 'T sesi: hep en yakın La minör akor sesiyle eşlik eden çan', 'vurgu2']], not: 'Pärt’in 1976’da bulduğu yöntemin ilkesi. Kural basit, sonuç bir çanın içinde durmak gibi. Ezgi temsilîdir.',
    sesler: { 'İki sesi dinle': () => { const M = [57, 59, 60, 62, 64, 62, 60, 59, 57], tr = [52, 57, 60, 64, 69]; return M.flatMap((m, i) => [m, tr.filter(x => x < m).pop()].map(n => ({ f: 440 * 2 ** ((n - 57) / 12), t: i * .95, d: 1.5, g: .12 }))); } } };
  S.ornekleme = { ad: 'Sesin sayıya dönüşmesi', ciz(W, z = 24) { let c = cizgi(0, 80, W, 80, { r: 'cizgi' }), y = ''; const f = x => 80 - 48 * Math.sin(x * Math.PI * 4) - 18 * Math.sin(x * Math.PI * 10); for (let i = 0; i <= 200; i++) y += (i ? 'L' : 'M') + i / 200 * W + ' ' + f(i / 200); c += `<path d="${y}" fill="none" stroke="var(--vurgu)" stroke-width="2"/>`; for (let i = 0; i < z; i++) { const x = (i + .5) / z, q = Math.round(f(x) / 8) * 8; c += cizgi(x * W, 80, x * W, q, { r: 'vurgu2', k: 1.5 }) + `<circle cx="${x * W}" cy="${q}" r="3.2" fill="var(--vurgu2)"/>`; } return svg(W, 156, c); },
    not: 'Dalga (sürekli) belli aralıklarla ölçülür, her ölçüm en yakın basamağa yuvarlanır. CD bunu saniyede 44.100 kez, 65.536 basamakla yapar.',
    kur(el, yenile) { const b = document.createElement('div'); b.className = 'kaydir'; b.innerHTML = '<label>Örnek sayısı <input type="range" min="6" max="60" value="24" aria-label="Örnek sayısı"></label>'; b.querySelector('input').oninput = e => yenile(+e.target.value); el.append(b); } };

  /* ---- Doğu ---- */
  S.onyedi = { ad: 'Safiyüddin’in on yedi aralıklı oktavı', ciz(W) { const L = 90.225, k = 23.46, a = [L, L, k, L, L, k, L, L, L, k, L, L, k, L, L, L, k]; let t = 0, b = []; a.forEach(v => { b.push([t, v, '', v < 50 ? 'vurgu2' : 'vurgu', v < 50 ? 1 : .8]); t += v; }); return rulo(W, [{ ad: 'Geniş: bakiye ~90, ince: koma ~23 sent', h: 30, b }, { ad: 'Dörtlü + dörtlü + tam ses', b: [[0, 498, 'dörtlü', 'murekkep', .3], [498, 498, 'dörtlü', 'murekkep', .3], [996, 204, W < 420 ? '' : 'tam ses', 'murekkep', .15]] }, { ad: 'Bugünkü piyano: 12 eşit yarım ses', h: 14, b: Array.from({ length: 12 }, (_, i) => [i * 100, 100, '', 'murekkep', .4]), ara: 0 }], 1200); },
    not: 'Her tam ses “bakiye + bakiye + koma” olarak bölünür. Bu 13. yüzyıl sistemi yaklaşık üç yüz yıl boyunca İslam dünyasının ortak müzik kuramı oldu.' };
  const MK = { 'Rast': [9, 8, 5, 9, 9, 8, 5], 'Uşşak': [8, 5, 9, 9, 4, 9, 9], 'Hicaz (Hümâyun)': [5, 12, 5, 9, 4, 9, 9] }, kum = a => a.reduce((r, v) => [...r, r[r.length - 1] + v], [0]);
  S.koma53 = { ad: 'Makam dizileri koma cetvelinde', ciz: W => rulo(W, [...Object.entries(MK).map(([a, p]) => ({ ad: a, b: p.map((v, i) => [kum(p)[i], v, String(v), i % 2 ? 'vurgu2' : 'vurgu']) })), { ad: 'Piyanodaki majör dizi (2 ve 1 yarım ses)', b: [2, 2, 1, 2, 2, 2, 1].map((v, i, p) => [kum(p)[i] * 53 / 12, v * 53 / 12, '', 'murekkep', i % 2 ? .3 : .45]), ara: 0 }], 53),
    not: 'Arel–Ezgi–Uzdilek kuramında oktav 53 komaya, tam ses 9 komaya bölünür. Bu yalnızca kuramsal cetveldir: icrada Uşşak’ın ikinci derecesi yazılandan daha pes basılır. Makam ayrıca bir seyirdir, yani dizide nasıl gezineceğini de söyler.',
    sesler: Object.fromEntries(Object.entries(MK).map(([a, p]) => [a, () => K.dizi(kum(p).concat(kum(p).slice(0, -1).reverse()).map(k => k * 1200 / 53), a === 'Rast' ? 196 : 220, .4)])) };
  const US = { 'Sofyan, 4 zamanlı': [[2, 'düm'], [1, 'te'], [1, 'ke']], 'Düyek, 8 zamanlı': [[1, 'düm'], [2, 'tek'], [1, 'tek'], [2, 'düm'], [2, 'tek']], 'Aksak, 9 zamanlı': [[2, 'düm'], [1, 'te'], [1, 'ke'], [2, 'düm'], [2, 'tek'], [1, 'tek']] };
  const usb = u => { let t = 0; return u.map(([d, a]) => { const b = [t, d, a]; t += d; return b; }); };
  S.usul = { ad: 'Usûl: zamanın darpları', ciz: W => rulo(W, Object.entries(US).map(([a, u]) => ({ ad: a, h: 26, b: usb(u).map(([t, d, e]) => [t, d, e, e === 'düm' ? 'vurgu' : 'vurgu2']) })), 9, { olcu: 1 }), not: '“Düm” pes ve güçlü, “tek” tiz ve hafif vuruştur. Usûl yalnızca ölçü değil, gövdeye işlenen bir ezberdir: öğrenci eseri dizine vurarak meşk eder. Aksak gibi 2+2+2+3’lü kalıplar Anadolu ve Balkan müziğinin ortak imzasıdır.',
    sesler: Object.fromEntries(Object.entries(US).map(([a, u]) => [a.split(',')[0], () => [0, 1, 2].flatMap(k => usb(u).map(([t, , e]) => ({ f: e === 'düm' ? 98 : 392, t: (k * usb(u).reduce((s, x) => s + x[1], 0) + t) * .24, d: .16, g: e === 'düm' ? .3 : .13 })))])) };

  /* ---- Verilerden üretilenler ---- */
  const sar = (s, n) => { const r = ['']; for (const w of s.split(' ')) { if ((r[r.length - 1] + ' ' + w).trim().length > n) r.push(w); else r[r.length - 1] = (r[r.length - 1] + ' ' + w).trim(); } return r; };
  S.bag = { dinamik(el) { const d = K.donemler.find(x => x.id === el.dataset.d); return { ad: 'Bağlantı şeması', not: 'Solda bu dönemi besleyen, sağda ondan doğan damarlar.', ciz(W) {
      const orta = W < 460 ? 40 : 58, kol = (W - orta) / 2 - (W < 460 ? 14 : 48), n = Math.floor(kol / 6.4), sat = 16; const l = [d.baglar.once, d.baglar.sonra].map(a => a.map(s => sar(s, n))); const by = l.map(a => a.reduce((t, x) => t + x.length * sat + 18, 0)), H = Math.max(...by, 150); let c = '';
      l.forEach((a, j) => { let y = (H - by[j]) / 2 + 9; a.forEach(x => { const h = x.length * sat, my = y + h / 2, ux = j ? W - kol : kol, ox = W / 2 + (j ? orta / 2 : -orta / 2), oy = H / 2 + (my - H / 2) * .45; c += `<path d="M${j ? ox : ux + 5} ${j ? oy : my}C${W / 2 + (j ? 1 : -1) * (orta / 2 + (Math.abs(ux - ox)) / 2)} ${j ? oy : my} ${W / 2 + (j ? 1 : -1) * (orta / 2 + (Math.abs(ux - ox)) / 2)} ${j ? my : oy} ${j ? ux - 5 : ox} ${j ? my : oy}" fill="none" stroke="var(--${j ? 'vurgu2' : 'vurgu'})" stroke-width="2" opacity=".6"/>`; x.forEach((s, i) => c += yazi(j ? W - kol : kol, y + 12 + i * sat, s, { a: j ? 'start' : 'end' })); y += h + 18; }); });
      c += kutu(W / 2 - orta / 2, 0, orta, H) + `<text transform="translate(${W / 2 + 6} ${H / 2}) rotate(-90)" text-anchor="middle" font-size="${W < 460 ? 15 : 19}" class="k" style="font-family:var(--serif)">${kac(d.kisaAd || d.ad)}</text>`; return svg(W, H, c); } }; } };
  S.yasam = { dinamik(el) { const d = K.donemler.find(x => x.id === el.dataset.d), l = d.kisiler.filter(k => k.d).sort((a, b) => a.d - b.d); return { ad: 'Kim kiminle çağdaştı?', not: 'Her çubuk bir ömür. Kesikli çubukların tarihleri yaklaşıktır. Ada tıklayınca hikâyesi açılır.', ciz(W) {
      const a = Math.min(...l.map(k => k.d)), z = Math.max(...l.map(k => k.o || 2026)), x = v => (v - a) / (z - a) * W, H = l.length * 31 + 24, adim = [10, 20, 25, 50, 100, 200, 500].find(s => (z - a) / s <= W / 62) || 1000; let c = '';
      for (let y = Math.ceil(a / adim) * adim; y <= z; y += adim) c += cizgi(x(y), 0, x(y), H - 18, { o: .16 }) + (x(y) > 12 && x(y) < W - 12 ? yazi(x(y), H - 3, y < 0 ? `MÖ ${-y}` : y, { a: 'middle', c: 's', b: 11 }) : '');
      l.forEach((k, i) => { const y = i * 31, w = Math.max(3, x(k.o || 2026) - x(k.d)), yilsiz = k.ad.length * 7 + k.yil.length * 6.2 + 8 > W, gen = k.ad.length * 7 + (yilsiz ? 0 : k.yil.length * 6.2 + 8), nx = Math.max(0, Math.min(x(k.d), W - gen)); c += `<a href="#/kisi/${k.id}"><rect x="0" y="${y}" width="${W}" height="30" fill="transparent"/>` + `<path d="M${x(k.d)} ${y + 21}h${w}" stroke="var(--vurgu)" stroke-width="7" ${k.y ? 'stroke-dasharray="7 2.5"' : ''}/>` + `<text x="${nx}" y="${y + 13}" font-size="12.5">${kac(k.ad)}${yilsiz ? '' : ` <tspan class="s" font-size="11">${kac(k.yil)}</tspan>`}</text></a>`; });
      return svg(W, H, c); } }; } };

  /* ---- Yerleştirme ---- */
  K.semalar = S;
  const canli = new Map();
  K.semalariKur = kap => { canli.clear(); kap.querySelectorAll('.sema').forEach(el => {
    let s = S[el.dataset.sema]; if (!s) { el.remove(); return; } if (s.dinamik) s = s.dinamik(el);
    el.innerHTML = `<h4>${kac(s.ad)}</h4><div class="ciz"></div>` + (s.anahtar ? `<ul class="anahtar">${s.anahtar.map(([a, b, r]) => `<li><b${r ? ` style="color:var(--${r})"` : ''}>${kac(a)}</b>${kac(b)}</li>`).join('')}</ul>` : '');
    const k = el.querySelector('.ciz'); let durum;
    const ciz = z => { if (z !== undefined) durum = z; const W = Math.round(Math.min(760, k.clientWidth)); if (W < 50) return; k.style.maxWidth = '760px'; k.innerHTML = s.ciz(W, durum).replace('<svg ', `<svg aria-label="${kac(s.ad)}" `); };
    ciz(); canli.set(el, ciz); if (s.kur) s.kur(el, ciz);
    if (s.sesler) { const b = document.createElement('div'); b.className = 'sesler'; for (const [a, f] of Object.entries(s.sesler)) { const d = document.createElement('button'); d.className = 'dugme'; d.textContent = a; d.onclick = () => K.cal(f()); b.append(d); } el.append(b); }
    const c = document.createElement('figcaption'); c.textContent = s.not; el.append(c); }); };
  K.semalariYenile = () => canli.forEach(f => f());
})(window.Kronofoni);
