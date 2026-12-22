/* Çevrimdışı tam metin arama. Dizin ilk aramada bellekte kurulur. */
(function (K) {
  let dizin;
  const TUR = { bolum: 'Bölümler', kisi: 'Kişiler', terim: 'Kavramlar', metin: 'Metin içinde' };
  function kur() {
    dizin = [];
    const ekle = (tur, ad, ek, git, ham, metin = K.duz(ham)) => dizin.push({ tur, ad, ek, git, metin, a: K.sade(ad), m: K.sade(metin || '') });
    for (const d of K.donemler) {
      ekle('bolum', d.ad, d.yil, `#/${d.id}`, d.ozet);
      for (const a of d.altlar) {
        ekle('bolum', a.ad, a.yil, `#/${d.id}/${a.id}`, a.ozet);
        let bas = '';
        const govde = a.metin.replace(/^::\w*\s*/gm, '\n').replace(/^@\w+ \S+$/gm, '');
        for (const p of govde.split(/\n\s*\n|\n(?=### )/)) { const t = p.trim(); if (!t) continue; if (/^### /.test(t)) bas = K.duz(t.split('\n')[0]); const y = K.duz(t); if (y.length > 40) ekle('metin', a.ad, bas || d.ad, `#/${d.id}/${a.id}`, y.replace(/\n/g, ' ')); }
      }
    }
    for (const k of Object.values(K.kisiler)) ekle('kisi', k.ad, k.yil, `#/kisi/${k.id}`, k.rol + '. ' + K.duz(k.metin).replace(/\n+/g, ' '));
    for (const t of K.sozluk) ekle('terim', t.ad, 'Sözlük', `#/sozluk/${t.id}`, t.tanim);
  }
  K.ara = (q, tur) => {
    if (!dizin) kur();
    const s = K.sade(q.trim()).split(/\s+/).filter(Boolean); if (!s.length) return { sonuc: [], say: {} };
    const say = {}, r = [];
    for (const e of dizin) {
      let p = 0;
      for (const k of s) {
        const i = e.a.indexOf(k), j = e.m.indexOf(k);
        if (e.tur === 'metin') { if (j < 0) { p = 0; break; } p += 1; }
        else if (i >= 0) p += i === 0 ? 14 : (/[\s'(-]/.test(e.a[i - 1]) ? 11 : 6);
        else if (j >= 0) p += 1.5; else { p = 0; break; }
      }
      if (!p) continue;
      say[e.tur] = (say[e.tur] || 0) + 1;
      if (!tur || tur === e.tur) r.push([p + { bolum: 1, kisi: 1.2, terim: .8, metin: 0 }[e.tur], e]);
    }
    r.sort((a, b) => b[0] - a[0]);
    return { say, sonuc: r.slice(0, 40).map(x => x[1]), sozler: s };
  };
  K.aramaTur = TUR;
  /* Eşleşen yeri ortalayan, vurgulu kısa parça */
  K.parca = (e, sozler) => {
    let i = -1; for (const s of sozler) { i = e.m.indexOf(s); if (i >= 0) break; }
    let b = Math.max(0, i - 60); if (b) { const g = e.metin.indexOf(' ', b); if (g > 0 && g < i) b = g + 1; } const t = e.metin.slice(b, b + 170), m = e.m.slice(b, b + 170);
    const isaret = new Uint8Array(t.length);
    for (const s of sozler) for (let j = m.indexOf(s); j >= 0; j = m.indexOf(s, j + 1)) isaret.fill(1, j, j + s.length);
    let o = b ? '… ' : '', acik = 0;
    for (let j = 0; j < t.length; j++) { if (isaret[j] !== acik) { o += isaret[j] ? '<mark>' : '</mark>'; acik = isaret[j]; } o += K.kac(t[j]); }
    return o + (acik ? '</mark>' : '') + (b + 170 < e.metin.length ? ' …' : '');
  };
})(window.Kronofoni);
