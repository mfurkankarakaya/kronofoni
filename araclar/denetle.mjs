// İçerik denetimi: node araclar/denetle.mjs
// Kırık iç bağlantı, eksik alan, yerleştirilmemiş kişi/şema, kapanmamış kutu ve TODO arar.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const kok = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), oku = p => fs.readFileSync(path.join(kok, p), 'utf8');
const w = {}; w.window = w; vm.createContext(w);
const veri = fs.readdirSync(path.join(kok, 'veri')).filter(f => f.endsWith('.js')).sort();
for (const f of ['js/cekirdek.js', ...veri.map(f => 'veri/' + f), 'js/bicim.js', 'js/semalar.js']) vm.runInContext(oku(f), w, { filename: f });
const K = w.Kronofoni, hata = [], H = (...a) => hata.push(a.join(' '));
const bolum = new Set(['']); K.donemler.forEach(d => { bolum.add(d.id); d.altlar.forEach(a => bolum.add(d.id + '/' + a.id)); });
const terim = new Set(K.sozluk.map(t => t.id)), kullanilan = new Set();
function metin(yer, m) {
  if (!m || !m.trim()) return H(yer, 'boş metin');
  if (/\b(TODO|FIXME|XXX)\b|lorem ipsum|undefined|\$\{/.test(m)) H(yer, 'yer tutucu kalmış');
  for (const [, t, id] of m.matchAll(/\[\[(\w+):([^\]|]+)/g)) {
    if (t === 'kisi' ? !K.kisiler[id] : t === 'terim' ? !terim.has(id) : t === 'bolum' ? !bolum.has(id) : true) H(yer, 'kırık bağlantı', t + ':' + id);
  }
  if ((m.match(/\[\[/g) || []).length !== (m.match(/\]\]/g) || []).length) H(yer, 'köşeli ayraç dengesiz');
  let acik = 0; for (const s of m.split('\n')) { if (/^::\w/.test(s.trim())) { if (acik) H(yer, 'iç içe kutu'); acik = 1; } else if (s.trim() === '::') { if (!acik) H(yer, 'fazladan ::'); acik = 0; } }
  if (acik) H(yer, 'kapanmamış kutu');
  for (const p of m.split(/\n\s*\n|\n/)) if ((p.replace(/\*\*/g, '').match(/\*/g) || []).length % 2) H(yer, 'tek yıldız:', p.slice(0, 70));
}
const yerlesen = {};
for (const d of K.donemler) {
  for (const a of ['ad', 'kisaAd', 'yil', 'kisaYil', 'slogan', 'ozet', 'giris', 'mercek', 'anatomi', 'baslangic', 'baglar', 'kopru', 'altlar', 'kisiler']) if (!d[a]) H(d.id, 'eksik alan', a);
  metin(d.id, d.giris); [d.ozet, d.slogan, d.kopru.once, d.kopru.sonra, ...d.mercek.map(m => m[1])].forEach(m => metin(d.id, m));
  for (const a of ['ezgi', 'ritim', 'doku', 'bicim', 'calgi', 'nota']) metin(d.id + ' yapı ' + a, d.anatomi[a]); d.baslangic.flat().forEach(m => metin(d.id + ' liste', m));
  (d.karsilastirma || []).flat().forEach(m => metin(d.id + ' tablo', m));
  for (const a of d.altlar) {
    const y = d.id + '/' + a.id; for (const x of ['ad', 'yil', 'ozet', 'metin', 'kopru']) if (!a[x]) H(y, 'eksik alan', x);
    metin(y, a.metin); metin(y, a.ozet); metin(y, a.kopru.once); metin(y, a.kopru.sonra);
    if (!/^::dinle/m.test(a.metin)) H(y, 'dinleme rehberi yok'); if (!/^::dunya/m.test(a.metin)) H(y, '"o sırada dünyada" kutusu yok');
    for (const [, id] of a.metin.matchAll(/^@kisi (\S+)$/gm)) { if (!K.kisiler[id]) H(y, 'kişi yok', id); (yerlesen[id] ||= []).push(y); }
    for (const [, id] of a.metin.matchAll(/^@sema (\S+)$/gm)) { if (!K.semalar[id]) H(y, 'şema yok', id); kullanilan.add(id); }
  }
}
for (const k of Object.values(K.kisiler)) { for (const a of ['ad', 'yil', 'yer', 'rol', 'kisa', 'hami', 'eserler', 'metin']) if (!k[a]) H('kişi', k.id, 'eksik', a); metin('kişi ' + k.id, k.metin); [k.kisa, k.eserler, k.hami].forEach(m => metin('kişi ' + k.id, m)); if ((yerlesen[k.id] || []).length !== 1) H('kişi', k.id, 'bir kez yerleşmeli:', (yerlesen[k.id] || []).join(',') || 'yok'); if (k.d && k.o && k.d >= k.o) H('kişi', k.id, 'tarih ters'); }
for (const id of Object.keys(K.semalar)) if (!kullanilan.has(id) && !K.semalar[id].dinamik) H('kullanılmayan şema', id);
for (const z of K.zaman) { metin('zaman ' + z.y, z.m); if (z.s !== 'w' && !z.g) H('zaman', z.y, 'bölüm bağı yok'); if (z.g && !bolum.has(z.g)) H('zaman', z.y, 'kırık', z.g); }
K.sozluk.forEach(t => metin('sözlük ' + t.id, t.tanim)); metin('kaynaklar', K.kaynakMetni);
for (const f of ['index.html', 'css/stil.css', ...fs.readdirSync(path.join(kok, 'js')).map(f => 'js/' + f), ...veri.map(f => 'veri/' + f)]) { const s = oku(f).replace(/http:\/\/www\.w3\.org\/2000\/svg/g, ''); if (/https?:\/\/|@import|\bfetch\(|url\((?!#)/.test(s)) H(f, 'dış kaynak izi'); }
const say = Object.values(K.kisiler).map(k => k.metin).concat(K.donemler.flatMap(d => [d.giris, ...d.altlar.map(a => a.metin)])).join(' ').split(/\s+/).length;
console.log(`${K.donemler.length} dönem, ${bolum.size - 1 - K.donemler.length} alt bölüm, ${Object.keys(K.kisiler).length} kişi, ${kullanilan.size} şema, ${K.zaman.length} olay, ${terim.size} terim, ~${say} sözcük`);
if (hata.length) { console.error(hata.join('\n')); process.exit(1); } console.log('Sorun bulunmadı.');
