/* Kronofoni çekirdeği: veri dosyaları kendilerini bu nesneye kaydeder. */
window.Kronofoni = {
  donemler: [], zaman: [], sozluk: [], kaynaklar: [], kisiler: {},
  donem(d) {
    this.donemler.push(d);
    (d.kisiler || []).forEach(k => { k.donem = d.id; this.kisiler[k.id] = k; });
  },
  /* Türkçe aramada İ/ı/i, ş/s, â/a gibi farkları yok sayan sadeleştirme (uzunluğu korur). */
  sade(s) {
    const h = { 'ı':'i','İ':'i','I':'i','ş':'s','Ş':'s','ğ':'g','Ğ':'g','ç':'c','Ç':'c','ö':'o','Ö':'o','ü':'u','Ü':'u','â':'a','Â':'a','î':'i','Î':'i','û':'u','Û':'u','é':'e','É':'e','è':'e','ê':'e','ë':'e','á':'a','à':'a','ä':'a','å':'a','ã':'a','ó':'o','ô':'o','ò':'o','ø':'o','í':'i','ì':'i','ï':'i','ú':'u','ù':'u','ř':'r','š':'s','č':'c','ć':'c','ž':'z','ý':'y','ñ':'n','ń':'n','ł':'l','ā':'a','ō':'o','’':"'",'‘':"'" };
    let o = ''; for (const c of s) o += h[c] || (c.toLowerCase().length === 1 ? c.toLowerCase() : c); return o;
  }
};
