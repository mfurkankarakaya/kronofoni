/* Veri dosyalarındaki sade işaretlemeyi HTML'e çevirir. Sözdizimi README.md içinde anlatılır. */
(function (K) {
  const kac = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const KUTU = { dunya: 'O sırada dünyada neler oluyordu?', dinle: 'Nasıl dinlemeli?', efsane: 'Tarihsel not / Efsane', not: '' };

  function satir(s) {
    return kac(s)
      .replace(/\[\[(kisi|terim|bolum):([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, tur, id, ad) => {
        if (tur === 'kisi') return `<a class="kisi" href="#/kisi/${id}">${ad || kac(K.kisiler[id] ? K.kisiler[id].ad : id)}</a>`;
        if (tur === 'terim') return `<button type="button" class="terim" data-terim="${id}">${ad || id}</button>`;
        return `<a href="#/${id}">${ad || id}</a>`;
      })
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }
  const duz = s => s.replace(/\[\[(kisi|terim|bolum):([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, t, id, ad) => ad || (t === 'kisi' && K.kisiler[id] ? K.kisiler[id].ad : id))
    .replace(/\*+/g, '').replace(/^(::\w*|@\w+ \S+|#+|>|-)\s?/gm, '').trim();

  function bloklar(m) {
    let c = '';
    for (const b of m.trim().split(/\n\s*\n/)) {
      const t = b.trim(); if (!t) continue;
      if (/^- /.test(t)) c += '<ul>' + t.split(/\n(?=- )/).map(x => `<li>${satir(x.slice(2).replace(/\n/g, ' '))}</li>`).join('') + '</ul>';
      else c += `<p>${satir(t.replace(/\n/g, ' '))}</p>`;
    }
    return c;
  }

  function cevir(m) {
    let c = '', birikim = [], n = 0;
    const bosalt = () => { if (birikim.length) { c += bloklar(birikim.join('\n')); birikim = []; } };
    const s = m.replace(/\r/g, '').split('\n');
    for (let i = 0; i < s.length; i++) {
      const l = s[i].trim(); let e;
      if ((e = l.match(/^::(\w+)\s*(.*)$/))) {
        bosalt(); const ic = [];
        while (++i < s.length && s[i].trim() !== '::') ic.push(s[i].trim());
        const ad = KUTU[e[1]];
        const bas = ad ? `<small>${ad}</small>${satir(e[2])}` : satir(e[2]);
        c += `<aside class="kutu ${e[1]}"><h4>${bas}</h4>${bloklar(ic.join('\n'))}</aside>`;
      } else if ((e = l.match(/^@kisi (\S+)$/))) { bosalt(); c += K.kisiKarti(e[1]); }
      else if ((e = l.match(/^@sema (\S+)$/))) { bosalt(); c += `<figure class="sema" data-sema="${e[1]}"></figure>`; }
      else if ((e = l.match(/^### (.+)$/))) { bosalt(); c += `<h3 id="bas-${++n}">${satir(e[1])}</h3>`; }
      else if (l.startsWith('> ')) { bosalt(); const [a, k] = l.slice(2).split('||'); c += `<blockquote>${satir(a.trim())}${k ? `<cite>${satir(k.trim())}</cite>` : ''}</blockquote>`; }
      else birikim.push(l);
    }
    bosalt(); return c;
  }

  K.kisiKarti = id => {
    const k = K.kisiler[id]; if (!k) return '';
    const bilgi = [['Kimin için çalıştı', k.hami], ['Neyle çatıştı', k.catisma], ['Başlıca eserler', k.eserler]].filter(x => x[1]);
    return `<article class="kisi-kart" data-renk="${k.donem}"><span class="harf" aria-hidden="true">${kac(k.ad.replace(/\s*\(.*\)/, '').split(' ').pop()[0])}</span>
      <header><h3>${kac(k.ad)}</h3><p>${kac(k.yil)}, ${kac(k.yer)}<br>${kac(k.rol)}</p></header>
      <dl>${bilgi.map(([a, b]) => `<dt>${a}</dt><dd>${satir(b)}</dd>`).join('')}</dl>
      <div class="metin">${cevir(k.metin)}</div></article>`;
  };
  Object.assign(K, { kac, satir, cevir, duz });
})(window.Kronofoni);
