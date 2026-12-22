# Kronofoni

Tarih öncesinden bugüne, çevrimdışı çalışan Türkçe müzik tarihi atlası. Dış yazı tipi, görsel, kütüphane ya da ağ isteği yoktur.

## Açmak

`index.html` dosyasına çift tıkla. Sunucu ya da kurulum gerekmez. GitHub Pages'te yayımlamak için depoyu olduğu gibi yükleyip Pages'i açmak yeterlidir.

## Dosyalar

| Yer | İçerik |
| --- | --- |
| `veri/01-…` – `veri/09-…` | Her dönem ayrı bir dosya: giriş, bölümler, kişiler |
| `veri/zaman.js` | Zaman çizelgesindeki bütün olaylar |
| `veri/sozluk.js` | Sözlük |
| `veri/kaynaklar.js` | Kaynaklar ve yöntem sayfası |
| `js/semalar.js` | SVG şemalar |
| `js/motif.js` | Dönem başlıklarındaki nota yazısı motifleri |
| `js/bicim.js`, `js/arama.js`, `js/ses.js`, `js/uygulama.js` | İşaretleme, arama, tonlar, sayfa düzeni |
| `css/stil.css` | Dönem renkleri ve iki tema dahil bütün görünüm |
| `araclar/denetle.mjs` | İçerik denetimi |

## Metin düzenlemek

`veri/` dosyalarındaki metinler sade bir işaretleme kullanır:

```
Paragraflar boş satırla ayrılır. *italik*, **kalın**
### Ara başlık
- madde
> Alıntı || Kaynak
[[kisi:bach|Bach]]   [[terim:fug|füg]]   [[bolum:barok/bach|bölüme bağ]]
@kisi bach           kişi kartını buraya koyar (her kişi bir kez)
@sema fug            şemayı buraya koyar

::dinle Başlık       kutu türleri: dinle, dunya, efsane, not
Kutu metni
::
```

Metnin içinde ters tırnak kullanma. Değişiklikten sonra denetimi çalıştır (Node.js gerekir):

```
node araclar/denetle.mjs
```

Kırık bağlantı, eksik alan, kapanmamış kutu ve dış kaynak izi arar.

## Yeni bölüm ya da kişi eklemek

İlgili dönem dosyasında `altlar` listesine `{ id, ad, yil, ozet, metin, kopru: { once, sonra } }`, `kisiler` listesine `{ id, ad, yil, d, o, y, yer, rol, kisa, hami, catisma, eserler, metin }` ekle. `d` ve `o` doğum ve ölüm yılıdır (yaşayanlarda `o` yazılmaz), `y: 1` tarihin yaklaşık olduğunu belirtir. Menü, arama, zaman şeridi ve kişi sayfaları kendiliğinden güncellenir.
