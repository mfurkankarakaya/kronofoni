/* Yönlendirme, sayfa çizimi ve arayüz davranışları. */
(function (K) {
  const $ = s => document.querySelector(s), kok = document.documentElement, ana = $('#icerik'), kac = K.kac;
  const depo = { al(k, v) { try { return JSON.parse(localStorage.getItem('kronofoni-' + k)) ?? v; } catch (e) { return v; } }, koy(k, v) { try { localStorage.setItem('kronofoni-' + k, JSON.stringify(v)); } catch (e) {} } };
  const dar = matchMedia('(max-width:60rem)');

  /* Kronolojik zincir: dönem sayfası → alt dönemler → sonraki dönem */
  const zincir = K.donemler.flatMap(d => [{ git: `#/${d.id}`, ad: d.ad, yil: d.yil, d }, ...d.altlar.map(a => ({ git: `#/${d.id}/${a.id}`, ad: a.ad, yil: a.yil, d, a }))]);
  const okunan = new Set(depo.al('okunan', []));

  /* ---------- sabit parçalar ---------- */
  function agac() {
    $('#agac').innerHTML = '<ol>' + K.donemler.map(d => `<li><details data-d="${d.id}" data-renk="${d.id}"><summary>${kac(d.kisaAd || d.ad)}<small>${kac(d.kisaYil || d.yil)}</small></summary><ul>
      <li><a href="#/${d.id}">Döneme genel bakış</a></li>${d.altlar.map(a => `<li><a href="#/${d.id}/${a.id}">${kac(a.ad)}</a></li>`).join('')}</ul></details></li>`).join('') +
      `</ol><div class="ek"><a href="#/">Ana sayfa</a><a href="#/zaman">Zaman çizelgesi</a><a href="#/kisiler">Kişiler</a><a href="#/semalar">Şemalar</a><a href="#/sozluk">Sözlük</a><a href="#/kaynaklar">Kaynaklar ve yöntem</a></div>`;
  }
  function serit() {
    $('#serit').innerHTML = K.donemler.map(d => `<a href="#/${d.id}" data-renk="${d.id}" style="--pay:${d.pay || 1}" title="${kac(d.ad)} (${kac(d.yil)})"><b>${kac(d.kisaAd || d.ad)}</b><span>${kac(d.kisaYil || d.yil)}</span><i></i></a>`).join('');
  }

  /* ---------- sayfalar ---------- */
  const komsu = g => { const i = zincir.findIndex(x => x.git === g); return [zincir[i - 1], zincir[i + 1]]; };
  const zincirHtml = g => { const [o, s] = komsu(g); return `<nav class="zincir" aria-label="Önceki ve sonraki bölüm">${o ? `<a href="${o.git}" data-renk="${o.d.id}"><small>Önceki, ${kac(o.yil)}</small><b>${kac(o.ad)}</b></a>` : ''}${s ? `<a class="sag" href="${s.git}" data-renk="${s.d.id}"><small>Sonraki, ${kac(s.yil)}</small><b>${kac(s.ad)}</b></a>` : ''}</nav>`; };
  const kopru = k => k ? `<div class="kopruler"><div><h4>Öncekinden ne devraldı, neyi yıktı?</h4><p>${K.satir(k.once)}</p></div><div><h4>Sonrasına nasıl zemin hazırladı?</h4><p>${K.satir(k.sonra)}</p></div></div>` : '';
  const dip = '<footer class="dip"><p>Kronofoni tamamen çevrimdışı çalışır: dış yazı tipi, görsel ya da betik yüklemez. <a href="#/kaynaklar">Kaynaklar ve yöntem</a></p><p class="imza">© 2026 Mahmut Furkan KARAKAYA</p></footer>';
  const yilYaz = y => y < 0 ? `MÖ ${(-y).toLocaleString('tr-TR', { useGrouping: y <= -10000 })}` : String(y);

  const YAPI = [['ezgi', 'Ezgi'], ['ritim', 'Ritim'], ['doku', 'Armoni ve doku'], ['bicim', 'Biçimler'], ['calgi', 'Çalgılar'], ['nota', 'Nota yazısı']];

  function anaSayfa() {
    const s = depo.al('son', null), kayit = s && zincir.find(x => x.git === s.git);
    const bati = K.donemler.filter(d => d.id !== 'dogu'), dogu = K.donemler.find(d => d.id === 'dogu');
    const hucre = (d, w, sinif = '') => `<a href="#/${d.id}" data-renk="${d.id}" class="${sinif}"><strong>${kac(d.ad)}</strong><small>${kac(d.yil)}</small>${K.motif(d.id, w)}<p>${K.satir(d.slogan)}</p></a>`;
    return { ad: '', html: `<section class="acilis"><h1>Müziğin bütün zamanları</h1>
      <p>Kırk bin yıllık bir hikâye: kemik flütten yapay zekâya, saraydan stüdyoya. Kronofoni her çağın müziğini o çağın iktidarı, parası, bilimi ve inançlarıyla birlikte anlatır. Baştan sona da okunur, rastgele bir yerinden de.</p>
      ${kayit ? `<a class="devam" href="${s.git}" data-surdur="${s.oran}">Kaldığın yerden sürdür: ${kac(kayit.ad)}</a>` : `<a class="devam" href="#/antik">Baştan başla</a>`}</section>
      <div class="partisyon">${bati.map(d => hucre(d, 240)).join('')}${dogu ? hucre(dogu, dar.matches ? 480 : 960, 'koda') : ''}</div>
      <div class="yollar"><section><h2><a href="#/zaman">Zaman çizelgesi</a></h2><p>Batı, Doğu ve dünya tarihi yan yana. Bach Leipzig’e giderken İstanbul’da ne çalınıyordu?</p></section>
      <section><h2><a href="#/kisiler">Kişiler</a></h2><p>${Object.keys(K.kisiler).length} hayat hikâyesi: kimin için çalıştılar, neyle çatıştılar, geriye ne bıraktılar.</p></section>
      <section><h2><a href="#/semalar">Şemalar</a></h2><p>Organumdan spektral armoniye, müziğin nasıl kurulduğunu gösteren ve dinleten çizimler.</p></section></div>
      <div class="genis">${dip}</div>` };
  }

  const karsi = d => `<h2 style="font-size:1.65rem;margin:3rem 0 .4rem">Aynı anda, iki kıyıda</h2><div class="cizelge" data-renk="${d.id}"><div class="bas-satir"><span>Yıl</span><span class="b">Batı</span><span class="d">Doğu ve Anadolu</span><span class="w">Ortak soru</span></div>${d.karsilastirma.map(([y, b, g, o]) => `<div class="satir"><time>${y}</time><div class="b" data-ad="Batı"><p>${K.satir(b)}</p></div><div class="d" data-ad="Doğu ve Anadolu"><p>${K.satir(g)}</p></div><div class="w" data-ad="Ortak soru"><p>${K.satir(o)}</p></div></div>`).join('')}</div>`;

  function donemSayfasi(d) {
    const kisiler = d.kisiler.filter(k => k.d);
    const t = K.zaman.filter(z => z.g && z.g.split('/')[0] === d.id || (z.s === 'w' && d.aralik && z.y >= d.aralik[0] && z.y <= d.aralik[1]));
    return { ad: d.ad, donem: d.id, html: `<div class="genis"><header class="donem-bas"><p class="yer">${kac(d.yil)}</p><h1>${kac(d.ad)}</h1>${K.motif(d.id, dar.matches ? 420 : 1000)}</header></div>
      <div class="genis"><div class="sayfa" style="padding-top:1.8rem"><p class="on" style="margin:0 0 1.6rem">${K.satir(d.ozet)}</p><div class="metin">${K.cevir(d.giris)}</div></div>
      <div class="mercek">${d.mercek.map(([a, b]) => `<section><h3>${kac(a)}</h3><p>${K.satir(b)}</p></section>`).join('')}</div>
      <div class="sayfa" style="max-width:56rem"><h2>Müziğin yapısı</h2><ul class="tarihler yapi">${YAPI.map(([a, b]) => `<li><time>${b}</time><span>${K.satir(d.anatomi[a])}</span></li>`).join('')}</ul></div>
      <figure class="sema" data-sema="bag" data-d="${d.id}"></figure>
      <div class="sayfa" style="max-width:56rem"><h2>Bölümler</h2><ol class="bolumler">${d.altlar.map(a => `<li><a href="#/${d.id}/${a.id}"><span class="y">${kac(a.yil)}</span><span><b>${kac(a.ad)}</b><span>${K.satir(a.ozet)}</span></span></a></li>`).join('')}</ol></div>
      <div class="sayfa" style="max-width:56rem"><h2>Nereden dinlemeye başlamalı?</h2><ol class="liste">${d.baslangic.map(([a, b]) => `<li><b>${K.satir(a)}</b> <span>${K.satir(b)}</span></li>`).join('')}</ol></div>
      ${kisiler.length > 1 ? `<figure class="sema" data-sema="yasam" data-d="${d.id}"></figure>` : ''}
      ${d.karsilastirma ? karsi(d) : ''}
      <div class="sayfa"><h2>Dönemin takvimi</h2><ul class="tarihler">${t.map(z => `<li class="${z.s}"><time>${z.e || ''}${yilYaz(z.y)}</time><span>${K.satir(z.m)}</span></li>`).join('')}</ul></div>
      <div class="sayfa">${kopru(d.kopru)}${zincirHtml(`#/${d.id}`)}${dip}</div></div>` };
  }

  function altSayfa(d, a) {
    const dk = Math.max(2, Math.round((K.duz(a.metin).split(/\s+/).length + (a.metin.match(/^@kisi (\S+)/gm) || []).reduce((t, x) => t + K.kisiler[x.slice(6).trim()].metin.split(/\s+/).length, 0)) / 190));
    return { ad: a.ad, donem: d.id, okuma: true, html: `<div class="iki"><article><header class="bas"><p class="yer"><a href="#/${d.id}">${kac(d.ad)}</a>, ${kac(a.yil)}, yaklaşık ${dk} dakikalık okuma</p><h1>${kac(a.ad)}</h1><p class="on">${K.satir(a.ozet)}</p></header>
      <div class="metin">${K.cevir(a.metin)}</div>${kopru(a.kopru)}${zincirHtml(`#/${d.id}/${a.id}`)}${dip}</article><aside class="icinde" id="icinde" aria-label="Bu sayfada"></aside></div>` };
  }

  function kisilerSayfasi() {
    const l = Object.values(K.kisiler).sort((a, b) => (a.d ?? a.o - 60) - (b.d ?? b.o - 60));
    return { ad: 'Kişiler', html: `<div class="genis"><header class="bas"><h1>Kişiler</h1><p class="on">Doğum sırasına göre ${l.length} portre. Ada, role ya da döneme göre süz.</p></header>
      <div class="suzgec"><input type="search" id="kisiKutu" placeholder="Ad, meslek ya da eser" aria-label="Kişilerde ara"></div>
      <div class="suzgec" id="kisiSuz"><button aria-pressed="true" data-d="">Hepsi</button>${K.donemler.map(d => `<button aria-pressed="false" data-d="${d.id}">${kac(d.kisaAd || d.ad)}</button>`).join('')}</div>
      <ul class="kisi-liste">${l.map(k => `<li data-d="${k.donem}" data-ara="${kac(K.sade([k.ad, k.rol, k.eserler, k.kisa].join(' ')))}"><a href="#/kisi/${k.id}" data-renk="${k.donem}"><b>${kac(k.ad)}</b><small>${kac(k.yil)}</small><span>${K.satir(k.kisa)}</span></a></li>`).join('')}</ul><p id="kisiYok" hidden>Bu süzgece uyan kişi yok. Başka bir ad dene ya da “Hepsi”ni seç.</p>${dip}</div>`,
      kur() {
        let d = ''; const uygula = () => { const s = K.sade($('#kisiKutu').value.trim()); let n = 0; document.querySelectorAll('.kisi-liste li').forEach(x => { x.hidden = !((!d || x.dataset.d === d) && (!s || x.dataset.ara.includes(s))); n += !x.hidden; }); $('#kisiYok').hidden = n > 0; };
        $('#kisiKutu').oninput = uygula;
        $('#kisiSuz').onclick = e => { const b = e.target.closest('button'); if (!b) return; d = b.dataset.d; document.querySelectorAll('#kisiSuz button').forEach(x => x.setAttribute('aria-pressed', x === b)); uygula(); };
      } };
  }
  function kisiSayfasi(k) {
    const yer = zincir.filter(x => x.a && x.a.metin.includes('@kisi ' + k.id + '\n'));
    const ani = zincir.filter(x => x.a && !yer.includes(x) && new RegExp(`\\[\\[kisi:${k.id}[\\]|]`).test(x.a.metin));
    return { ad: k.ad, donem: k.donem, html: `<div class="sayfa" style="padding-top:1.4rem">${K.kisiKarti(k.id)}<h2>Bağlamı içinde oku</h2><ul>${yer.concat(ani).map(x => `<li><a href="${x.git}">${kac(x.ad)}</a> (${kac(x.yil)})</li>`).join('')}</ul><p><a href="#/kisiler">Tüm kişiler</a></p>${dip}</div>` };
  }

  function zamanSayfasi() {
    const adlar = { b: 'Batı', d: 'Doğu, Anadolu ve Türk müziği', w: 'Dünya' };
    const olaylar = K.zaman.slice().sort((a, b) => a.y - b.y); let c = '', cag = -1;
    const bati = K.donemler.filter(d => d.id !== 'dogu');
    for (let i = 0; i < olaylar.length;) {
      const y = olaylar[i].y, g = []; while (i < olaylar.length && olaylar[i].y === y) g.push(olaylar[i++]);
      let n = 0; bati.forEach((d, j) => { if (y >= d.bas) n = j; });
      if (n !== cag) { cag = n; c += `<h2 class="cag" data-renk="${bati[n].id}"><a href="#/${bati[n].id}">${kac(bati[n].ad)}</a></h2>`; }
      c += `<div class="satir" data-renk="${bati[n].id}"><time>${g[0].e || ''}${yilYaz(y)}</time>${['b', 'd', 'w'].map(s => { const x = g.filter(o => o.s === s); return x.length ? `<div class="${s}" data-ad="${adlar[s]}">${x.map(o => `<p>${K.satir(o.m)}${o.g ? ` <a href="#/${o.g}" aria-label="İlgili bölüme git">oku</a>` : ''}</p>`).join('')}</div>` : ''; }).join('')}</div>`;
    }
    return { ad: 'Zaman çizelgesi', html: `<div class="genis"><header class="bas"><h1>Zaman çizelgesi</h1><p class="on">Batı müziği, Doğu ve Anadolu, bir de dünya tarihi: üç sütun, tek takvim.</p></header>
      <div class="suzgec" id="zamanSuz"><button data-s="" aria-pressed="true">Hepsi yan yana</button>${Object.entries(adlar).map(([a, b]) => `<button data-s="${a}" aria-pressed="false">${b}</button>`).join('')}</div>
      <div class="cizelge" id="cizelge"><div class="bas-satir"><span>Yıl</span><span class="b">Batı</span><span class="d">Doğu, Anadolu ve Türk müziği</span><span class="w">Dünya</span></div>${c}</div>${dip}</div>`,
      kur() {
        $('#zamanSuz').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = b.dataset.s, z = $('#cizelge');
          document.querySelectorAll('#zamanSuz button').forEach(x => x.setAttribute('aria-pressed', x === b));
          if (s) z.dataset.tek = s; else delete z.dataset.tek;
          z.querySelectorAll('.satir').forEach(r => { r.querySelectorAll(':scope>div').forEach(x => x.hidden = !!s && !x.classList.contains(s)); r.hidden = !!s && !r.querySelector('.' + s); });
          z.querySelectorAll('.bas-satir .b,.bas-satir .d,.bas-satir .w').forEach(x => x.hidden = !!s && !x.classList.contains(s)); };
      } };
  }
  function sozlukSayfasi(id) {
    const l = K.sozluk.slice().sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    return { ad: 'Sözlük', html: `<div class="sayfa"><header class="bas"><h1>Sözlük</h1><p class="on">Metinlerde noktalı altı çizili geçen kavramlar, kısa ve sade.</p></header>
      <dl class="sozluk">${l.map(t => `<div id="terim-${t.id}"><dt>${kac(t.ad)}</dt><dd>${K.satir(t.tanim)}</dd></div>`).join('')}</dl>${dip}</div>`, hedef: id && `terim-${id}` };
  }
  function semalarSayfasi() {
    const l = zincir.flatMap(x => x.a ? [...x.a.metin.matchAll(/^@sema (\S+)$/gm)].map(m => [m[1], x]) : []);
    return { ad: 'Şemalar', html: `<div class="sayfa"><header class="bas"><h1>Şemalar</h1><p class="on">Metinlerdeki bütün çizimler, kronolojik sırayla. Kiminin altında dinleme düğmesi var.</p></header>
      ${l.map(([s, x]) => `<figure class="sema" data-sema="${s}"></figure><p class="yer">Geçtiği bölüm: <a href="${x.git}">${kac(x.ad)}</a></p>`).join('')}${dip}</div>` };
  }
  const kaynakSayfasi = () => ({ ad: 'Kaynaklar ve yöntem', html: `<div class="sayfa"><header class="bas"><h1>Kaynaklar ve yöntem</h1></header><div class="metin">${K.cevir(K.kaynakMetni)}</div>${dip}</div>` });
  const yokSayfasi = () => ({ ad: 'Sayfa bulunamadı', html: `<div class="sayfa"><header class="bas"><h1>Bu adreste bir sayfa yok</h1><p class="on">Bağlantı eski olabilir. <a href="#/">Ana sayfaya dön</a> ya da yukarıdan ara.</p></header>${dip}</div>` });

  /* ---------- yönlendirme ---------- */
  function coz() {
    const [a, b] = decodeURI(location.hash.replace(/^#\/?/, '')).split('/');
    if (!a) return anaSayfa();
    if (a === 'zaman') return zamanSayfasi(); if (a === 'kisiler') return kisilerSayfasi();
    if (a === 'sozluk') return sozlukSayfasi(b); if (a === 'kaynaklar') return kaynakSayfasi(); if (a === 'semalar') return semalarSayfasi();
    if (a === 'kisi') return K.kisiler[b] ? kisiSayfasi(K.kisiler[b]) : yokSayfasi();
    const d = K.donemler.find(x => x.id === a); if (!d) return yokSayfasi();
    if (!b) return donemSayfasi(d);
    const alt = d.altlar.find(x => x.id === b); return alt ? altSayfa(d, alt) : yokSayfasi();
  }

  /* Kaydırma: yeni bağlantıda baştan, geri/ileri tuşunda kalınan yerden. Kendiliğinden kaydırma yoktur. */
  const konum = {}; let yeni = false, surdur = null, simdi = null, sayfa = null, cizim = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const enCok = () => Math.max(1, kok.scrollHeight - innerHeight);
  const git = y => scrollTo({ top: y, behavior: 'instant' });

  function ciz() {
    const adres = '#/' + location.hash.replace(/^#\/?/, '');
    cizim = true; sayfa = coz(); simdi = adres; balonKapat(); aramaKapat(); cekmece(false);
    ana.innerHTML = sayfa.html;
    kok.dataset.donem = sayfa.donem || 'ana';
    document.title = sayfa.ad ? `${sayfa.ad} · Kronofoni` : 'Kronofoni · Bütünsel Müzik Tarihi Atlası';
    document.querySelectorAll('.agac a,.ust-bag a').forEach(a => { const e = a.getAttribute('href') === adres; e ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (okunan.has(a.getAttribute('href'))) a.classList.add('okundu'); });
    document.querySelectorAll('.agac details').forEach(x => { if (x.dataset.d === sayfa.donem) x.open = true; });
    const d = sayfa.donem && K.donemler.find(x => x.id === sayfa.donem), ai = d ? d.altlar.findIndex(a => adres.endsWith('/' + a.id)) : -1;
    document.querySelectorAll('.serit a').forEach(a => { const e = a.dataset.renk === sayfa.donem; e ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); a.querySelector('i').style.width = e && ai >= 0 ? `${(ai + 1) / d.altlar.length * 100}%` : '0'; });
    const [o, s] = zincir.some(x => x.git === adres) ? komsu(adres) : [null, adres === '#/' ? zincir[0] : null];
    [['#altOnce', o], ['#altSonra', s]].forEach(([q, x]) => { const e = $(q); x ? (e.href = x.git, e.removeAttribute('aria-disabled')) : (e.href = adres, e.setAttribute('aria-disabled', 'true')); });
    K.semalariKur(ana); if (sayfa.kur) sayfa.kur(); icindekiler();
    if (surdur != null) git(surdur * enCok());
    else if (sayfa.hedef && yeni && document.getElementById(sayfa.hedef)) git(document.getElementById(sayfa.hedef).getBoundingClientRect().top + scrollY - 130);
    else git(yeni ? 0 : (konum[adres] || 0));
    if (yeni) ana.focus({ preventScroll: true });
    yeni = false; surdur = null; cizim = false; olc();
  }
  function icindekiler() {
    const k = $('#icinde'); if (!k) return; const h = [...ana.querySelectorAll('article>.metin>h3')]; if (h.length < 2) return;
    k.innerHTML = '<h2>Bu sayfada</h2><ul>' + h.map((x, i) => `<li><button data-i="${i}">${x.innerHTML.replace(/<[^>]+>/g, '')}</button></li>`).join('') + '</ul>';
    k.onclick = e => { const b = e.target.closest('button'); if (b) h[b.dataset.i].scrollIntoView({ block: 'start', behavior: 'instant' }); };
  }
  let bekle = 0;
  function olc() {
    if (cizim) return; const o = Math.min(1, scrollY / enCok());
    $('#ilerleme').style.transform = `scaleX(${sayfa && sayfa.donem ? o : 0})`;
    konum[simdi] = scrollY;
    clearTimeout(bekle); bekle = setTimeout(() => {
      try { sessionStorage.setItem('kronofoni-konum', JSON.stringify([simdi, scrollY])); } catch (e) {}
      if (sayfa && sayfa.okuma) { depo.koy('son', { git: simdi, oran: +o.toFixed(4) }); if (o > .9 && !okunan.has(simdi)) { okunan.add(simdi); depo.koy('okunan', [...okunan]); const a = document.querySelector(`.agac a[href="${simdi}"]`); if (a) a.classList.add('okundu'); } }
    }, 250);
  }
  addEventListener('scroll', olc, { passive: true });
  addEventListener('hashchange', ciz);

  /* ---------- etkileşim ---------- */
  const agacDugme = $('#agacDugme');
  function agacDurum(acik) { kok.classList.toggle('agac-kapali', !acik); agacDugme.setAttribute('aria-expanded', acik); }
  agacDugme.onclick = () => { const a = kok.classList.contains('agac-kapali'); agacDurum(a); depo.koy('agac', a); K.semalariYenile(); };
  function cekmece(a) { kok.classList.toggle('cekmece', a); $('#perde').hidden = !a; }
  $('#altMenu').onclick = () => cekmece(!kok.classList.contains('cekmece'));
  $('#perde').onclick = () => cekmece(false);
  $('#temaDugme').onclick = () => { const t = kok.dataset.tema === 'koyu' ? 'acik' : 'koyu'; kok.dataset.tema = t; try { localStorage.setItem('kronofoni-tema', t); } catch (e) {} };
  $('#boyDugme').onclick = () => { const s = ['kucuk', 'orta', 'buyuk'], b = s[(s.indexOf(kok.dataset.boy) + 1) % 3], o = scrollY / enCok(); kok.dataset.boy = b; try { localStorage.setItem('kronofoni-boy', b); } catch (e) {} K.semalariYenile(); git(o * enCok()); };

  const balon = $('#balon'); function balonKapat() { balon.hidden = true; }
  document.addEventListener('click', e => {
    const at = e.target.closest('[data-atla]'); if (at) { e.preventDefault(); ana.focus(); return; }
    const t = e.target.closest('.terim');
    if (t) { const s = K.sozluk.find(x => x.id === t.dataset.terim); if (!s) return;
      balon.innerHTML = `<b>${kac(s.ad)}</b>${K.satir(s.tanim)}`; balon.hidden = false;
      const r = t.getBoundingClientRect(), g = balon.offsetWidth, h = balon.offsetHeight;
      balon.style.left = Math.max(16, Math.min(r.left, kok.clientWidth - g - 16)) + 'px';
      balon.style.top = scrollY + (r.bottom + h + 70 > innerHeight && r.top > h + 110 ? r.top - h - 8 : r.bottom + 8) + 'px'; return; }
    if (!e.target.closest('.balon')) balonKapat();
    if (!e.target.closest('.arama')&&!e.target.closest('#altAra')) aramaKapat();
    const a = e.target.closest('a[href^="#/"]');
    if (a) { if (a.dataset.surdur) surdur = +a.dataset.surdur; else yeni = true; if (a.getAttribute('href') === simdi) { yeni = false; cekmece(false); aramaKapat(); git(0); } }
  });

  /* arama kutusu */
  const kutu = $('#aramaKutu'), panel = $('#aramaPanel'), cevap = $('#aramaSonuc'); let tur = '', sec = -1;
  function ara() {
    const q = kutu.value; if (q.trim().length < 2) { panel.hidden = !dar.matches; $('#aramaSuz').innerHTML = ''; cevap.innerHTML = '<p>En az iki harf yaz: “organum”, “Haydn”, “matbaa”…</p>'; return; }
    const { sonuc, say, sozler } = K.ara(q, tur); panel.hidden = false; sec = -1;
    $('#aramaSuz').innerHTML = [['', 'Hepsi', Object.values(say).reduce((a, b) => a + b, 0)], ...Object.entries(K.aramaTur).map(([a, b]) => [a, b, say[a] || 0])].map(([a, b, n]) => `<button data-t="${a}" aria-pressed="${a === tur}">${b} ${n}</button>`).join('');
    cevap.innerHTML = sonuc.length ? sonuc.map(e => `<a href="${e.git}"><b>${kac(e.ad)}</b><small>${kac(e.ek)}</small><span>${K.parca(e, sozler)}</span></a>`).join('') : `<p>“${kac(q)}” için sonuç yok. Daha kısa bir sözcük ya da başka bir yazım dene.</p>`;
  }
  function aramaAc() { $('#arama').classList.add('acik'); cekmece(false); kutu.focus(); ara(); }
  function aramaKapat() { $('#arama').classList.remove('acik'); panel.hidden = true; tur = ''; }
  kutu.oninput = ara; kutu.onfocus = () => { if (kutu.value) ara(); };
  $('#aramaSuz').onclick = e => { const b = e.target.closest('button'); if (b) { e.stopPropagation(); tur = b.dataset.t; ara(); } };
  $('#altAra').onclick = aramaAc; $('#aramaKapat').onclick = aramaKapat;
  kutu.onkeydown = e => { const l = [...cevap.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!l.length) return; sec = (sec + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length; l.forEach((a, i) => a.classList.toggle('secili', i === sec)); const r = l[sec]; if (r.offsetTop < panel.scrollTop + 60) panel.scrollTop = r.offsetTop - 60; else if (r.offsetTop + r.offsetHeight > panel.scrollTop + panel.clientHeight) panel.scrollTop = r.offsetTop + r.offsetHeight - panel.clientHeight; }
    if (e.key === 'Enter' && l.length) l[Math.max(0, sec)].click(); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { aramaKapat(); cekmece(false); balonKapat(); }
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); dar.matches ? aramaAc() : kutu.focus(); }
  });

  let gen = innerWidth; addEventListener('resize', () => { if (innerWidth !== gen) { gen = innerWidth; K.semalariYenile(); } });

  agac(); serit(); agacDurum(depo.al('agac', true));
  try { const [h, y] = JSON.parse(sessionStorage.getItem('kronofoni-konum')) || []; if (h) konum[h] = y; } catch (e) {}
  ciz();
})(window.Kronofoni);
