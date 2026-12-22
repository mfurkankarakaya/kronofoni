Kronofoni.donem({
id: 'modern', ad: '20. Yüzyıl ve Modernizm', kisaAd: 'Modernizm', yil: 'y. 1900 – 1975', kisaYil: '1900–1975', bas: 1900, aralik: [1900, 1974], pay: 1,
slogan: 'Eski dil çöktü. Herkes yeni bir dil icat ediyor.',
ozet: 'İki dünya savaşı, atom bombası, radyo, plak ve bilgisayar. Yetmiş beş yılda müzik, önceki bin yılda sorduğundan daha çok soru sordu: ton gerekli mi, nota gerekli mi, *ses* gerekli mi?',
giris: `
Önceki dönemlerin adı tekildi; bu çağın adı çoğul. Aynı yıl, 1913’te, Paris’te *Bahar Ayini* ayaklanma çıkarıyor, Viyana’da Schoenberg’in konserinde tokatlar atılıyor, New Orleans’ta caz filizleniyor, İtalya’da bir ressam gürültünün müzik olduğunu ilan ediyordu.

Ortak bir üslup yok, ortak bir durum var: miras alınan dil artık kendiliğinden inandırıcı değil. Kimi onu daha da ileri itti, kimi yıktı, kimi köye, kimi 18. yüzyıla, kimi laboratuvara gitti. Bu dönemi okumanın en iyi yolu “hangisi haklıydı?” diye değil, “hangi soruya cevap veriyordu?” diye sormaktır.
`,
mercek: [
['Güç', 'Totaliter rejimler müziği denetler: Naziler “yozlaşmış müzik” sergisi açar (1938), Stalin besteci azarlar. Soğuk Savaş’ta avangart ile toplumcu gerçekçilik iki bloğun kültür silahına dönüşür; radyolar ve vakıflar yeni hamilerdir.'],
['Para ve dinleyici', 'Plak, radyo ve sinema müziği kitle malına çevirir; caz, blues ve rock küresel dil olur. “Ciddi” müzik ile popüler olan arasında uçurum açılır. Yeni müziği artık üniversite, devlet radyosu ve festival besler.'],
['Bilim, felsefe, sanat', 'Freud’un bilinçdışı, Einstein’ın göreli zamanı, soyut resim, varoluşçuluk, Zen. Manyetik bant ve osilatör, bestecinin ilk kez notayı ve icracıyı atlayıp sesin kendisini yapmasına izin verir.'],
['Müziğin dili', 'Tonalite ya eritilir ya terk edilir ya da tırnak içine alınır. Ritim armoninin önüne geçer. On iki ses dizisi, rastlantı, ses kütlesi, bant, tekrar: her kuşak müziğin temel birimini baştan tanımlar.']
],
anatomi: {
ezgi: 'Parçalanır (Webern), konuşmaya yaklaşır (*Sprechstimme*), halk ezgisinden damıtılır (Bartók) ya da tümüyle silinir (Ligeti).',
ritim: 'Sürekli değişen ölçüler, düzensiz vurgular, çokritim; kimi yerde hiç nabız yok, kimi yerde yalnızca nabız var.',
doku: 'Çoktonluluk, atonalite, dizisellik, dörtlü akorlar, ses kümeleri, nokta nokta dokular, kütleler. Tını başlı başına biçim öğesidir.',
bicim: 'Eski biçimlerin ironik kullanımı; açık biçim, süreç, kolaj, bant eseri. Süre üç saniyeden altı saate uzanır.',
calgi: 'Vurmalılar öne çıkar; hazırlanmış piyano, theremin ve Ondes Martenot, bant kayıt aygıtı, osilatör, sintisayzır. Mikrofon ve hoparlör de çalgıdır.',
nota: 'Grafik nota, saniyeyle ölçülen süre, sözlü yönerge, yeni çalım işaretleri. Elektronik eserde nota hiç olmayabilir.' },
baslangic: [['Debussy, *Faune*', 'Kapı buradan açılır.'], ['Stravinsky, *Bahar Ayini*', 'Otuz üç dakikalık deprem.'], ['Bartók, Orkestra Konçertosu', 'Modernizmin en konuksever yüzü.'], ['Berg, Keman Konçertosu', 'On iki sesin de ağlayabildiğinin kanıtı.'], ['Şostakoviç, 8. Yaylı Dörtlü', 'Yirmi dakikada bir hayat.'], ['Ligeti, *Atmosphères*', 'Bulutun içinde.'], ['Reich, *Music for 18 Musicians*', 'Bir saatlik parıltı.']],
baglar: { once: ['Wagner’in kromatizmi', 'Mussorgski’nin yalınlığı', 'Cava gamelanı ve dünya sergileri', 'Fonograf ve radyo'], sonra: ['Spektral müzik', 'Elektronik dans müziği', 'Film ve oyun sesi', 'Örnekleme (sampling)'] },
kopru: { once: 'Ortak tonal dili ve “ilerleme” inancının doğallığını yıktı. Konser salonunu, orkestrayı ve notayı devraldı, üçünü de tartışmaya açtı.', sonra: '1970’lerde “en ileri olan haklıdır” düşüncesi yoruldu. Minimalizm kapıyı araladı; [[bolum:cagdas/postmodern|bir sonraki kuşak]] bütün geçmişi yeniden kullanıma açtı.' },
altlar: [
{ id: 'empresyonizm', ad: 'Empresyonizm: Renk Serbest Kalıyor', yil: 'y. 1890 – 1920', ozet: 'Bir flüt, bir sıcak öğleden sonra ve hiçbir yere varmak zorunda olmayan akorlar.',
metin: `
1889 yazında Paris’te Evrensel Sergi vardı. Eiffel Kulesi yeni bitmişti, ama yirmili yaşlarındaki bir besteci saatlerini kulenin altında değil, Cava köyünden getirilen müzisyenlerin önünde geçirdi. Bronz gonglar, iç içe geçen döngüler, bir yere *gitmeyen* ama yerinde ışıldayan bir müzik. Yıllar sonra yazdığına göre Cava müziğinin kontrpuanı yanında Palestrina’nınki çocuk oyuncağıydı.

@kisi debussy

### Varmak zorunda olmayan armoni

Klasik armonide akorlar gerilir ve çözülür, cümle gibi bir amaca yürür. Debussy akorları **renk** olarak kullandı. Bir dokuzlu akoru alır ve paralel kaydırır; çözmez, tadına bakar. Bunun için eski ve uzak diziler seçti.

@sema diziler

“Empresyonizm” adını ressamlardan ödünç alan eleştirmenlerdi. Debussy bu sözcüğü sevmezdi ve kendini simgeci şairlere, Mallarmé ile Verlaine’e daha yakın bulurdu. Yine de sözcük kaldı.

::dinle Debussy, *Prélude à l’après-midi d’un faune* (1894)
Tek flüt, eşliksiz. Ezgi iner çıkar ve tam ton aralığında bir belirsizlik bırakır. Hangi tondayız? Cevap gelmez; arp ve kornolar yalnızca ışığı değiştirir. Flüt ezgisi her dönüşünde altında *başka bir akor* bulur. Boulez, modern müziğin bu flütle nefes almaya başladığını söylemişti.
::

@kisi ravel

### Satie: eksiltmenin dehası

Erik Satie (1866–1925) birbirinin tıpatıp aynı kadife takımlardan bir dolap dolusu aldı, notalarına “diş ağrısı çeken bülbül gibi” türünden talimatlar yazdı, Montmartre kabarelerinde piyano çaldı. Şakanın altında köktenci bir düşünce vardı. *Gymnopédie*’ler (1888) hiçbir şey kanıtlamaya çalışmaz. *Vexations*’ın başında, parçanın 840 kez tekrarlanabileceğine dair bir not bulunur; 1963’te John Cage ve arkadaşları bunu gerçekten yaptı ve on sekiz saati aştı. “Döşeme müziği” kavramı ise bugünkü arka plan listelerinin ironik atasıdır.

::dunya 1890 – 1920
- Dreyfus Davası Fransa’yı böler (1894–1906).
- Lumière kardeşler sinemayı başlatır (1895).
- Picasso *Avignonlu Kızlar*’ı boyar (1907).
- Birinci Dünya Savaşı (1914–1918). Debussy, Paris Alman topçusunun ateşi altındayken ölür.
::
`,
kopru: { once: 'Wagner’in büyüsünden doğdu ve ona karşı büyüdü. Mussorgski’den kuralsız armoniyi, Asya’dan zamanın döngüsünü öğrendi.', sonra: 'Tınıyı biçimin temeli yaptı. Bu düşünce Varèse’e, Messiaen’e, Boulez’e ve sonunda [[bolum:cagdas/spektralizm|spektralistlere]] ulaşacak; caz armonisi ve film müziği de ona çok şey borçlu.' } },

{ id: 'disavurumculuk', ad: 'Dışavurumculuk ve On İki Ses', yil: 'y. 1908 – 1945', ozet: 'Viyana’da üç adam güzelliğin sigortasını söktü, ardından enkazdan yeni bir yasa çıkardı.',
metin: `
31 Mart 1913, Viyana. Schoenberg kendi öğrencilerinin eserlerini yönetiyor. Alban Berg’in kartpostal metinleri üzerine şarkılarında on iki sesin tamamını taşıyan bir akor duyulunca salon karışıyor. Bağırışlar, kahkahalar, sonra tokatlar. Polis çağrılıyor, konser yarıda kalıyor. Mahkemede tanıklık eden bir operet bestecisi, tokadın gecenin en uyumlu sesi olduğunu söylüyor.

### Sigortasız müzik

Yüzyıl başında Viyana, yüzeyin altına bakmayı öğreniyordu. Freud düşleri, Schiele çarpılmış bedenleri, Kokoschka çıplak sinirleri gösteriyordu. Dışavurumcu müzik dünyayı değil, dünyanın içeride bıraktığı yarayı anlatır. Tonalitenin “eve dönüş” güvencesi burada yalan gibi duruyordu.

@kisi schoenberg

::dinle Schoenberg, *Pierrot lunaire* Op. 21 (1912)
Bir kadın sesi, beş çalgıcı, yirmi bir küçük şiir. Şarkıcı ne söyler ne konuşur: *Sprechstimme*’de notaya dokunur ve hemen bırakır. Ay ışığı, kan, kabare, mide bulantısı, özlem. Güzel mi diye sorma; **kim konuşuyor** diye sor. Yüz yıl sonra hâlâ bir kâbusun içinden arayan bir ses gibi.
::

### On iki ses: yeni bir yasa

Tonalite kalkınca uzun bir eser nasıl ayakta durur? Schoenberg 1920’lerin başında bir yöntem kurdu. Oktavdaki on iki ses belli bir sıraya dizilir. Bu [[terim:dizi|dizi]] düz, geriye doğru, ters ve tersinin geriye doğru hâliyle kullanılır; dizi bitmeden hiçbir ses öne çıkmaz.

@sema onikises

Soğuk bir matematik gibi durur, ama kurucusu onu bir “kompozisyon yöntemi” saydı, üslup değil. İki öğrencisi aynı yöntemden iki ayrı evren çıkardı.

@kisi berg

@kisi webern

### Yozlaşmış müzik

1933’te Naziler iktidara gelince Schoenberg görevden atıldı, Paris’te Yahudiliğe resmen döndü ve Amerika’ya göç etti. 1938’de Düsseldorf’ta açılan “Yozlaşmış Müzik” sergisi, cazı, Yahudi bestecileri ve atonal müziği aynı afişte aşağıladı. Terezín (Theresienstadt) kampında Viktor Ullmann, Gideon Klein, Pavel Haas gibi besteciler son günlerine kadar yazdı; çoğu 1944 ekiminde Auschwitz’e gönderildi. Bir kuşak ya öldürüldü ya dağıldı ya sustu.

::dunya 1908 – 1945
- Osmanlı, Avusturya-Macaristan, Rusya ve Almanya imparatorlukları yıkılır.
- Joyce *Ulysses*’i, Kafka *Dava*’yı yazar; Wittgenstein susulması gerekeni tanımlar.
- Büyük Bunalım (1929); Hitler iktidarda (1933).
- İkinci Dünya Savaşı ve Holokost (1939–1945).
::
`,
kopru: { once: 'Brahms’tan motif işçiliğini, Wagner ve Mahler’den kromatik yoğunluğu aldı ve kendi deyişiyle geleneği sürdürdü. Çoğunluk ise yalnızca yıkımı duydu.', sonra: 'Webern’in kristal yapıları, 1945 sonrasında süreyi, gürlüğü ve tınıyı da diziye bağlayan [[bolum:modern/avangart|toplam serializmin]] başlangıç noktası oldu.' } },

{ id: 'stravinsky', ad: 'Bahar Ayini’nden Neoklasisizme', yil: 'y. 1910 – 1945', ozet: 'Önce ritmin volkanı patladı. Savaştan sonra aynı besteci pudralı bir peruk taktı.',
metin: `
29 Mayıs 1913, Paris, Champs-Élysées Tiyatrosu. Bir fagot, alışılmadık kadar tiz bir Litvanya ezgisiyle başlıyor. Birkaç dakika sonra perde açılıyor ve yaylılar aynı sert akoru, vurguları rastgele düşen darbelerle dövmeye başlıyor. Dansçılar içe dönük ayaklarla zıplıyor. Salon ıslık, bağırış ve alkışla ikiye bölünüyor. Koreograf Nijinski kuliste bir sandalyeye çıkıp dansçılara sayıları haykırıyor, çünkü orkestrayı duyamıyorlar.

@kisi stravinsky

@sema petruska

::efsane *Bahar Ayini* “ayaklanması”
Gecenin gürültülü geçtiği kesin. Ama polisin geldiği, kavgaların çıktığı gibi ayrıntılar yıllar sonra süslendi. Tepkinin ne kadarının müziğe, ne kadarının koreografiye yöneldiği de belirsiz; müzik çoğu an zaten duyulmuyordu. Aynı topluluk eseri sonraki gecelerde de oynadı ve ertesi yıl konser biçimi zaferle karşılandı.
::

::dinle *Bahar Ayini*, “Baharın Habercileri”
Aynı akor onlarca kez tekrarlanır, değişmez. Değişen yalnızca vurgudur. Elinle sayarak vurguyu tahmin etmeye çalış ve sürekli yanıl. Armoni durmuş, ritim başkahraman olmuştur. Bugün metal de, film kovalamacaları da bu iki sayfanın torunudur.
::

### Düzene çağrı

Savaş on milyona yakın askeri öldürdü. Taşkınlık artık kahramanca değil, ayıp geliyordu. 1920’lerde besteciler Romantizmin sisini dağıtmak için 18. yüzyılın berraklığına döndü. Buna [[terim:neoklasisizm|neoklasisizm]] dendi, ama basit bir geri dönüş değildi. Eski biçimler yanlış notalarla, kaymış vurgularla, ironiyle geri geliyordu; Picasso’nun aynı yıllarda klasik figürler çizmesi gibi.

Paris’te Jean Cocteau’nun çevresindeki genç besteciler, “Altılar”, sis ve büyü yerine sirk, caz ve müzikhol istiyordu: Poulenc, Milhaud, Honegger, Tailleferre, Auric, Durey. Almanya’da Paul Hindemith, müziğin toplum için işe yarar olması gerektiğini savundu; Kurt Weill ile Brecht *Üç Kuruşluk Opera*’da (1928) şarkıyı kapitalizmin yüzüne tuttu.

@kisi boulanger

::dunya 1910 – 1945
- Rus Devrimi (1917); Osmanlı’nın sonu ve Türkiye Cumhuriyeti (1923).
- Bauhaus açılır (1919); radyo yayını yaygınlaşır (1920’ler).
- İspanya İç Savaşı (1936–39); Picasso *Guernica*’yı boyar (1937).
- Paul Hindemith, Ankara’da konservatuvarın kuruluşu için rapor yazar (1935–36).
::
`,
kopru: { once: 'Rus halk müziğini ve Rimski-Korsakov’un orkestrasını aldı; Romantik “ben”i ise kapı dışarı etti.', sonra: 'Neoklasisizm geçmişi bir malzeme deposu gibi kullanmanın mümkün olduğunu gösterdi. Yarım yüzyıl sonra [[bolum:cagdas/postmodern|postmodernler]] aynı depoya daha geniş bir kamyonla girecek.' } },

{ id: 'halk-ve-iktidar', ad: 'Köy, Kent, İktidar: Ulusal Modernizmler', yil: 'y. 1905 – 1960', ozet: 'Fonografla köy köy gezen bir Macar, Stalin’in gölgesinde iki anlamlı senfoniler, New York’ta caz ile klasiğin evliliği.',
metin: `
1904 yazında genç bir piyanist, Macar kırsalında bir pansiyonda bir hizmetçi kızın mırıldandığı şarkıyı duydu. Kentte “Macar müziği” diye bildiği hiçbir şeye benzemiyordu. İki yıl sonra sırtında bir Edison fonografıyla köy yollarındaydı.

@kisi bartok

::dinle Bartók, Yaylılar, Vurmalılar ve Çelesta için Müzik (1936), III. bölüm
Bir ksilofon tek notayı hızlanarak ve yavaşlayarak vurur, timpani kayar, yaylılar böcek sürüsü gibi fısıldar. Bartók’un “gece müziği” budur: insanın olmadığı bir doğa. Kubrick bunu *The Shining*’de kullandı.
::

### Köyden başka yollar

Leoš Janáček (1854–1928) Moravya’da insanların konuşma ezgilerini saat ve yer belirterek deftere geçirdi ve altmış yaşından sonra dünya çapında operalar yazdı. İngiltere’de Vaughan Williams halk ezgilerini derledi; Manuel de Falla Endülüs’ün derin şarkısını, Villa-Lobos Bach ile Brezilya’yı bir araya getirdi. Türkiye’de Bartók’un yolu genç bir besteciyle, [[kisi:saygun|Ahmed Adnan Saygun]] ile kesişti: 1936 kasımında birlikte Osmaniye çevresinde Yörük türküleri derlediler.

### Diktatörün locası

@kisi sostakovic

Sergey Prokofyev (1891–1953) dünya çapında bir yıldızken 1936’da ülkesine döndü ve kapana kısıldı. *Romeo ve Jülyet* bu yılların ürünüdür. Stalin’le aynı gün, 5 Mart 1953’te öldü; Moskova’da bütün çiçekler diktatöre gittiği için cenazesinde çiçek bulunamadığı anlatılır.

### Amerika kendini dinliyor

Sigortacı Charles Ives (1874–1954) hafta sonları, iki bandonun aynı anda iki ayrı marş çaldığı eserler yazdı ve neredeyse kimse duymadı. Aynı yıllarda kölelerin torunları, New Orleans’ta Avrupa çalgılarıyla Afrika’dan gelen ritim ve çağrı–yanıt düşüncesini birleştiriyordu. [[terim:caz|Caz]], yirminci yüzyılın dünyaya en çok yayılan sanat müziği oldu. Louis Armstrong solisti kahraman yaptı, Duke Ellington orkestrayı bir palete çevirdi, Charlie Parker 1940’larda bebop’la hızın ve armoninin sınırını zorladı.

12 Şubat 1924’te New York’ta “Modern Müzikte Bir Deneme” başlıklı konserde George Gershwin *Rhapsody in Blue*’yu çaldı ve iki dünya arasındaki kapıyı ardına kadar açtı. Aaron Copland *Appalachian Spring*’de (1944) dört ve beşlilerden oluşan açık akorlarla “Amerikan ufku”nun sesini buldu; Brooklyn’li bir Yahudi göçmen çocuğunun bulduğu bu sesi bugün her kovboy filminde duyarız.

::dunya 1905 – 1960
- Türkiye’de Dârülelhan ve ardından konservatuvar ekipleri Anadolu’dan türkü derler (1926’dan başlayarak).
- Leningrad kuşatması (1941–1944); Hiroşima (1945).
- Hindistan bağımsız olur (1947); sömürge imparatorlukları çözülür.
- Uzunçalar plak piyasaya çıkar (1948).
::
`,
kopru: { once: '19. yüzyıl ulusalcılığının kartpostalını yırttı ve yerine bilimsel derlemeyi koydu.', sonra: 'Bartók’un asimetrik ritimleri ve simetrik yapıları Ligeti’ye geçti. Caz ise bütün popüler müziğin omurgası oldu. “Halk müziği kimin?” sorusu bugün örnekleme tartışmalarında sürüyor.' } },

{ id: 'avangart', ad: 'Sıfır Saati: Dizi, Rastlantı, Bant', yil: '1945 – y. 1970', ozet: 'Yıkılmış Avrupa’da genç besteciler baştan başlamak istedi. Biri her şeyi denetledi, öteki hiçbir şeyi; üçüncüsü trenleri kaydetti.',
metin: `
1945’te Almanya’da kentlerin yarısı moloz yığınıydı. O güzelim müzik geleneği toplama kamplarını engelleyememişti; hatta kamplarda orkestra çalmıştı. Yirmili yaşlarındaki besteciler için sonuç açıktı: eskiden ne kaldıysa şüphelidir. 1946’da Darmstadt’ta, yıkık kentin kenarında bir yaz kursu açıldı ve on yıl içinde yeni müziğin başkenti oldu.

@kisi messiaen

### Her şeyin denetimi

Messiaen’in 1949 tarihli bir piyano etüdünde her notanın kendine ait süresi, gürlüğü ve vuruşu vardı. Öğrencisi Pierre Boulez (1925–2016) bu düşünceyi sistemleştirdi: diziyi yalnızca perdeye değil, sesin bütün boyutlarına uyguladı. *Toplam serializm* denen bu yöntemde, *Structures Ia* (1952) gibi eserler neredeyse kendi kendini yazar. İronik bir şey oldu: her şeyi denetleyen müzik, kulağa rastgele geliyordu. Boulez birkaç yıl sonra *Le Marteau sans maître*’de (1955) sistemi esnetip şiire geri döndü.

### Hiçbir şeyin denetimi

@kisi cage

@sema mobil

::efsane *4′33″* bir şaka mı?
29 Ağustos 1952’de Woodstock yakınlarında piyanist David Tudor, klavyenin kapağını kapattı, süre tuttu ve üç bölüm boyunca hiçbir şey çalmadı. Cage bunu dört yıldan uzun süre düşünmüştü ve en önemli eseri sayardı. Sessizlik diye bir şey olmadığını, Harvard’daki ses yalıtımlı odada kendi bedeninin iki sesini duyunca kavradığını anlatır. Birinci bölümde dışarıda rüzgâr, ikincisinde çatıda yağmur, üçüncüsünde kalkıp giden dinleyiciler duyuldu. Parça tam da buydu.
::

### Bant: sesin kendisini bestelemek

5 Ekim 1948’de Fransız radyosunda mühendis Pierre Schaeffer (1910–1995) *Gürültü Konseri*’ni yayımladı: tren düdükleri, tekerlekler, tencere kapakları. Buna [[terim:somut|somut müzik]] (*musique concrète*) dedi, çünkü besteci soyut notadan değil, somut sesten başlıyordu. Ondan dört yıl önce Kahire’de Halim El-Dabh telli kayıt aygıtıyla bir zar töreninin seslerini yankılarla işlemişti.

Köln radyosunun 1950’lerin başında kurulan stüdyosu ise karşı yolu seçti: sesi osilatörden, sıfırdan üretmek. İki yol kısa sürede birleşti.

@kisi stockhausen

Varèse’in *Poème électronique*’i 1958 Brüksel Fuarı’nda, mimar-besteci Xenakis’in Le Corbusier için tasarladığı kıvrımlı pavyonda yüzlerce hoparlörden aktı ve yaklaşık iki milyon kişi dinledi. İstanbullu Bülent Arel (1919–1990) ile İlhan Mimaroğlu (1926–2012), New York’taki Columbia-Princeton Elektronik Müzik Merkezi’nin önemli adları oldu.

::dinle Stockhausen, *Gesang der Jünglinge* (1956)
Bir çocuğun sesi parçalanır, çoğalır, elektronik tonlara karışır. Söz bir an anlaşılır, bir an saf sese döner. Beş kanallı hoparlör için tasarlandı, bu yüzden kulaklıkla dinle. The Beatles, Stockhausen’in fotoğrafını *Sgt. Pepper* albümünün kapağına koydu: stüdyonun artık bir çalgı olduğunu anlamışlardı.
::

### Bulutlar ve kütleler

Iannis Xenakis (1922–2001) Yunan direnişinde bir gözünü yitirdi, idama mahkûm edildi, Paris’e kaçtı. Protesto yürüyüşünde sloganın bir uçtan ötekine yayılıp kurşun sesleriyle dağılmasını unutmadı ve bunu olasılık hesabıyla orkestraya çevirdi (*Metastaseis*, 1955). Polonya’da Penderecki’nin *Hiroşima Kurbanlarına Ağıt*’ı (1960–61) elli iki yaylıyı siren gibi haykırttı. (Eser önce süresiyle, *8′37″* diye anılıyordu; adı sonradan kondu.)

@kisi ligeti

::dunya 1945 – 1970
- Birleşmiş Milletler (1945); Soğuk Savaş ve nükleer silahlanma.
- Küba Devrimi (1959); Berlin Duvarı (1961); insan Ay’da (1969).
- Moog ve Buchla ilk gerilim denetimli sintisayzırları yapar (1964 dolayları).
- TRT kurulur (1964). 1968’de öğrenciler Paris’ten İstanbul’a sokaktadır.
::
`,
kopru: { once: 'Webern’den diziyi, Varèse ve Satie’den sesin özgürlüğünü aldı; duygunun, tekrarın ve ezginin üzerini çizdi.', sonra: 'Elektronik stüdyo pop müziğin mutfağı oldu. Avangardın karmaşıklığı ise bazı gençlere hava bırakmadı: New York’ta ve Kaliforniya’da birileri tek bir akora dönmek üzereydi.' } },

{ id: 'minimalizm', ad: 'Minimalizm: Az, Uzun, Aynı', yil: 'y. 1958 – 1976', ozet: 'Çatı katlarında ve galerilerde, bir vuruş ve birkaç nota. Yüzyılın en çok dinlenen “yeni müziği” böyle başladı.',
metin: `
New York, 1960’lar. Konser salonları seri müziğe ve üniversite profesörlerine kapılarını açmış, ama genç bir taksi şoförü ile bir nakliyeci müziklerini çatı katlarında, sanat galerilerinde çalıyor. Dinleyiciler minderlere uzanmış. Aynı kalıp yirmi dakikadır dönüyor ve hiçbir şey olmuyor. Sonra fark ediyorlar ki her şey oluyor, yalnızca çok yavaş.

### Uzun sesler, döngüler

La Monte Young (d. 1935) 1958’de birkaç notayı dakikalarca uzatan bir yaylı üçlü yazdı. Çocukken Idaho’da rüzgârın kütük kulübede ve elektrik direklerinde çıkardığı uğultuyu dinlemişti. Terry Riley (d. 1935) ise *In C*’yi (4 Kasım 1964, San Francisco) tek sayfaya sığdırdı: elli üç kısa kalıp, istenen sayıda çalgıcı, herkes her kalıbı dilediği kadar tekrarlar ve ilerler. Bir partisyondan çok bir topluluk kuralıdır.

Bu müziğin arkasında Batı’nın kendi dışına bakması vardı: Young ve Riley Hint ustası Pandit Pran Nath’ın, Reich Ganalı davulcuların, Glass ise Ravi Şankar’ın öğrencisi oldu.

@kisi reich

@sema faz

@kisi glass

::dinle Reich, *Music for 18 Musicians* (1976)
Bir nabız ve on bir akor. İlk beş dakikada akorların hepsi art arda duyulur, sonra her biri kendi bölümünü açar. Müziği yöneten bir şef yoktur; bölüm değişimlerini vibrafon işaret eder. Bas klarnetin nefes kadar gelip giden atımlarını izle. Çalarken, temizlik yaparken, yürürken de dinlenir, ama bir kez hiçbir şey yapmadan dinle.
::

### Dinlemenin kendisi

Pauline Oliveros (1932–2016) akordeonu ve bant makineleriyle uzun sesler üretti, kadın topluluklarıyla “derin dinleme” çalışmaları yaptı; onun için müzik, önce bir dikkat biçimiydi. Paris’te Éliane Radigue (1932–2026) sintisayzırla, değişimi fark etmenin bile sabır istediği saatler süren sesler kurdu.

Minimalizm terimini besteciler sevmedi. Yine de adı ressamlarla birlikte anıldı, çünkü Reich ve Glass’ın ilk konserleri Sol LeWitt ve Richard Serra gibi sanatçıların dünyasındaydı.

::dunya 1958 – 1976
- Sivil haklar hareketi; Martin Luther King öldürülür (1968).
- Vietnam Savaşı (1975’te biter); petrol krizi (1973).
- The Beatles, Miles Davis’in *Kind of Blue*’su (1959), James Brown’ın tekrara dayalı funk’ı.
- Türkiye’de Anadolu pop ve arabesk doğar.
::
`,
kopru: { once: 'Avangardın “süreç” düşüncesini aldı, onu duyulur kıldı. Tonaliteyi ve nabzı suçluluk duymadan geri getirdi.', sonra: 'David Bowie ve Brian Eno Berlin’de bu müziği dinledi; tekno ve ambient oradan beslendi. John Adams minimalizmi senfoni orkestrasına taşıdı. “Yeni müzik dinleyicisiz olur” kuralı bozulmuştu.' } }
],
kisiler: [
{ id: 'debussy', ad: 'Claude Debussy', yil: '1862 – 1918', d: 1862, o: 1918, yer: 'Saint-Germain-en-Laye, Paris', rol: 'Besteci, eleştirmen', kisa: 'Akoru görevden alıp renge dönüştüren kural tanımaz.', hami: 'Yayıncısı Durand; konservatuvarın Roma Ödülü (1884)', catisma: 'Akademi; Wagnercilik; ikinci evliliği sırasında çıkan skandal', eserler: '*Prélude à l’après-midi d’un faune* (1894), *Pelléas et Mélisande* (1902), *La mer* (1905), iki kitap *Préludes*, *Études* (1915)',
metin: `
Yoksul bir ailenin oğluydu; babası Paris Komünü’ne katıldığı için hapis yattı. Konservatuvara on yaşında girdi ve hocalarını çıldırttı. Hangi kurala uyduğunu soran hocasına “Kendi zevkime” dediği anlatılır.

Bayreuth’a iki kez gitti, *Tristan*’a âşık oldu ve sonra ondan kurtulması gerektiğini anladı: Wagner’i, şafak sanılmış güzel bir **günbatımı** diye tanımladı. *Pelléas et Mélisande*’da kimse haykırmaz; aşk itirafı orkestranın tamamen sustuğu anda, neredeyse fısıltıyla gelir.

*La mer* denizi resmetmez, denizin *davranışını* besteler: motifler kabarır, kırılır, başka biçimde geri döner. Eserin ilk seslendirilişinde bir eleştirmen denizi ne gördüğünü ne duyduğunu ne de kokladığını yazdı. Son yıllarında kanserle ve savaşla boğuştu; son sonatlarını yalnızca “Fransız müzisyen” diye imzaladı. Mart 1918’de, bombardıman altındaki Paris’te birkaç kişinin ardında gömüldü.
` },
{ id: 'ravel', ad: 'Maurice Ravel', yil: '1875 – 1937', d: 1875, o: 1937, yer: 'Ciboure, Paris, Montfort-l’Amaury', rol: 'Besteci, orkestrasyon ustası', kisa: 'İsviçre saati titizliğinde büyü; duyguyu maskenin arkasında saklayan usta.', hami: 'Yayıncısı Durand; Ida Rubinstein ve Diaghilev siparişleri', catisma: 'Roma Ödülü jürisi: 1905’te elenmesi skandal oldu ve konservatuvar müdürünü götürdü', eserler: '*Gaspard de la nuit* (1908), *Daphnis et Chloé* (1912), *Le Tombeau de Couperin* (1917), *Boléro* (1928), Sol Majör Konçerto (1931)',
metin: `
Babası İsviçreli bir mühendis, annesi Basklı bir balıkçı ailesindendi; oğul ikisini de taşıdı: makine sevgisi ve İspanya düşü. Debussy ile hep birlikte anılır, oysa ayrı insanlardır. Debussy’de sınırlar bulanır, Ravel’de her çizgi ince uçlu kalemle çekilmiştir.

Savaşta boyu ve kilosu yüzünden reddedilince ısrar etti ve cephede kamyon şoförlüğü yaptı. *Le Tombeau de Couperin*’in her bölümünü ölen bir dostuna adadı. Neden bu kadar hafif bir müzik yazdığı sorulduğunda, ölülerin yeterince kederli olduğunu söylediği aktarılır.

*Boléro* bir deneydi: tek ezgi, tek ritim, on beş dakikalık tek bir büyüme. Başyapıtının bu olduğunu, ama ne yazık ki içinde müzik bulunmadığını söylerdi. Son yıllarında beynindeki bir hastalık yüzünden kafasındaki müziği yazamaz oldu; 1937’de ameliyattan sonra öldü.
` },
{ id: 'schoenberg', ad: 'Arnold Schoenberg', yil: '1874 – 1951', d: 1874, o: 1951, yer: 'Viyana, Berlin, Los Angeles', rol: 'Besteci, öğretmen, ressam, kuramcı', kisa: 'Kendini devrimci değil, geleneğin mecbur kalmış mirasçısı sayan adam.', hami: 'Prusya Sanatlar Akademisi (1933’e kadar); Kaliforniya Üniversitesi', catisma: 'Viyana dinleyicisi; Nazi rejimi', eserler: '*Verklärte Nacht* Op. 4 (1899), Yaylı Dörtlü No. 2 Op. 10 (1908), *Pierrot lunaire* Op. 21 (1912), Süit Op. 25, *Moses und Aron*, *A Survivor from Warsaw* (1947)',
metin: `
Ayakkabıcı bir babanın oğluydu, bankada çalıştı ve müziği neredeyse tümüyle kendi kendine öğrendi. *Verklärte Nacht* hâlâ Wagner ile Brahms’ın aynı odada soluk alıp verdiği bir gece müziğidir. 1908’de İkinci Yaylı Dörtlü’nün sonunda bir soprano Stefan George’nin dizesini söyledi: “Başka gezegenlerin havasını hissediyorum.” O anda ton işareti ortadan kalktı.

Bunu keyfinden yapmadığını hep anlattı. Askerde bir subay “şu ünlü Schoenberg siz misiniz?” diye sorunca, birinin olması gerekiyordu, kimse istemedi, o zaman ben oldum, demişti. Öğrencilerine kendi yöntemini değil, Bach ve Brahms’ı öğretti.

1921’de on iki ses yöntemini bulduğunda bir öğrencisine, Alman müziğinin üstünlüğünü yüz yıl daha güvence altına aldığını söylediği aktarılır. On iki yıl sonra Almanya onu kovdu. Los Angeles’ta Gershwin’le tenis oynadı, üniversitede armoniye giriş dersi verdi. On üç sayısından korkardı ve 13 Temmuz 1951’de, bir ayın on üçünde, gece yarısına az kala öldü.
` },
{ id: 'berg', ad: 'Alban Berg', yil: '1885 – 1935', d: 1885, o: 1935, yer: 'Viyana', rol: 'Besteci', kisa: 'On iki sesle ağlatmayı başaran öğrenci.', hami: 'Yayıncısı Universal Edition', catisma: 'Nazilerin eserlerini yasaklaması', eserler: '*Wozzeck* (ilk temsil 1925), Lirik Süit (1926), *Lulu* (bitmemiş), Keman Konçertosu (1935)',
metin: `
Savaşta askerlik yaptı ve kendini Büchner’in ezilmiş askeri Wozzeck’te buldu. 14 Aralık 1925’te Berlin’de oynanan operası, yoksul bir askerin üstleri, doktoru ve kıskançlığı tarafından delirtilmesini anlatır. Her sahne gizli bir klasik biçim üzerine kuruludur (süit, passacaglia, sonat), ama Berg, seyircinin bunu fark etmemesini, yalnızca Wozzeck’i düşünmesini istedi. Annesi öldürülmüş çocuk, sonda sopadan atıyla “hop hop” diye zıplar.

Keman Konçertosu, on sekiz yaşında çocuk felcinden ölen Manon Gropius için, “bir meleğin anısına” yazıldı. Dizisi öyle kurulmuştur ki içinden majör ve minör akorlar çıkar; sonunda Bach’ın *Es ist genug* koralı diziyle kaynaşır. Bu, Berg’in kendi ağıtı da oldu. Bir böcek sokmasının yol açtığı kan zehirlenmesinden, elli yaşında, Noel arifesinde öldü.
` },
{ id: 'webern', ad: 'Anton Webern', yil: '1883 – 1945', d: 1883, o: 1945, yer: 'Viyana, Mittersill', rol: 'Besteci, şef, müzikolog', kisa: 'Bütün hayatı üç dört CD’ye sığan sessizlik mimarı.', hami: 'Viyana işçi koroları ve radyosu; sonra yayıncı düzeltmenliği', catisma: 'Yalnızlık; Nazizme kısmen inanıp onun tarafından susturulmak', eserler: 'Altı Bagatel Op. 9, Senfoni Op. 21 (1928), Piyano Çeşitlemeleri Op. 27, Kantatlar Op. 29 ve 31',
metin: `
Doktora tezini Rönesans ustası Isaac’ın müziği üzerine yaptı ve kanon sevgisini hiç bırakmadı. Op. 9 bagatellerinin bazıları yarım dakika sürer. Schoenberg onlara yazdığı ön sözde, bir romanın tek bir jestte, bir mutluluğun tek bir nefeste anlatıldığını söyler.

Eserlerinde her ses bir kar tanesi gibi havada durur: bir nota arpta, ikincisi kornoda, üçüncüsü çelloda. Aralarındaki sessizlik, notalar kadar yazılmıştır. Siyasi olarak ağır biçimde yanıldı ve Alman ordularının ilerleyişine sevindi; öte yandan eserleri aynı rejimce yasaklandı, oğlu cephede öldü.

15 Eylül 1945’te savaş bitmişti. Damadının evinin önüne torunlarını uyandırmamak için sigara içmeye çıktı. Kaçakçılık baskını yapan bir Amerikan askeri karanlıkta onu vurdu. On yıl sonra bütün genç Avrupalı besteciler onu başlangıç noktaları sayacaktı.
` },
{ id: 'stravinsky', ad: 'İgor Stravinsky', yil: '1882 – 1971', d: 1882, o: 1971, yer: 'Petersburg yakınları, İsviçre, Paris, Hollywood, New York', rol: 'Besteci, şef', kisa: 'Üç kez üslup değiştirip her seferinde kendisi kalan bukalemun.', hami: 'Diaghilev’in Ballets Russes’ü; prenses de Polignac; Amerikan orkestraları', catisma: '1913 seyircisi; Rus Devrimi ile kaybettiği yurt ve servet', eserler: '*Ateş Kuşu* (1910), *Petruşka* (1911), *Bahar Ayini* (1913), *Pulcinella* (1920), Mezmurlar Senfonisi (1930), *The Rake’s Progress* (1951), *Agon* (1957)',
metin: `
Babası Petersburg Operası’nda ünlü bir bastı. Hukuk okurken Rimski-Korsakov’dan özel ders aldı. 1909’da, menajer Sergey Diaghilev genç müzisyenin bir parçasını duydu ve Paris’teki balesi için bir eser ısmarladı. *Ateş Kuşu* onu bir gecede ünlü yaptı. *Petruşka*’da iki tonu üst üste koydu; *Bahar Ayini*’nde baharın gelişi için kurban edilen bir genç kızın ölüm dansını, daha önce hiçbir orkestradan çıkmamış bir ritimle yazdı.

Devrim onu yurtsuz bıraktı. Savaş sonrasında Diaghilev önüne Pergolesi’ye ait sanılan eski notalar koydu; onlara “aşkla bakıp” *Pulcinella*’yı yaptı. Sonradan bunu geçmişi keşfi ve geç dönem eserlerini mümkün kılan aydınlanma diye anacaktı. Müziğin *kendisinden başka* hiçbir şeyi ifade etmeye gücü yetmediğini söyleyerek herkesi kızdırdı.

Yetmişine geldiğinde, Schoenberg’in ölümünden sonra, yıllarca karşı çıktığı diziselliğe geçti ve yine kendisi gibi tınladı. Venedik’te, Diaghilev’den birkaç adım ötede yatıyor.
` },
{ id: 'boulanger', ad: 'Nadia Boulanger', yil: '1887 – 1979', d: 1887, o: 1979, yer: 'Paris, Fontainebleau', rol: 'Öğretmen, şef, orgcu', kisa: 'Yüzyılın yarısına armoni öğreten kadın.', hami: 'Fontainebleau Amerikan Konservatuvarı; özel öğrencileri', catisma: 'Kadın şeflere kapalı orkestralar', eserler: 'Öğrencileri: Copland, Carter, Glass, Piazzolla, Quincy Jones, İdil Biret…',
metin: `
Kız kardeşi Lili 1913’te Roma Ödülü’nü müzikte kazanan ilk kadın oldu ve yirmi dört yaşında öldü. Nadia ondan sonra besteciliği bıraktı ve başka insanların müziğini büyütmeye karar verdi. Paris’teki evinin salonunda çarşamba öğleden sonraları, yaklaşık yetmiş yıl boyunca ders verdi.

Öğrencilerine bir üslup değil, **kulak** ve ahlak öğretti: Bach’ı ezberle, iç sesleri duy, bir notayı neden yazdığını bil. Kendisine tango geçmişini utanarak anlatan genç Astor Piazzolla’ya bandoneonunu çaldırdı ve gerçek Piazzolla’nın bu olduğunu, onu asla bırakmamasını söyledi. Boston, New York ve Londra’nın büyük orkestralarını yöneten ilk kadınlardandı. Bir kadın olarak kürsüde ne hissettiği sorulunca, elli yıldan uzun süredir kadın olduğunu ve ilk şaşkınlığını atlattığını söyledi.
` },
{ id: 'bartok', ad: 'Béla Bartók', yil: '1881 – 1945', d: 1881, o: 1945, yer: 'Nagyszentmiklós, Budapeşte, New York', rol: 'Besteci, piyanist, halk müziği araştırmacısı', kisa: 'Köylünün müziğini kaydedip onunla geleceği kuran bilim insanı.', hami: 'Budapeşte Müzik Akademisi ve Bilimler Akademisi', catisma: 'Milliyetçiler (komşu halkları da derlediği için); faşizm', eserler: 'Altı yaylı dörtlü, *Mavi Sakal’ın Şatosu* (1918), *Mikrokosmos*, Yaylılar, Vurmalılar ve Çelesta için Müzik (1936), Orkestra Konçertosu (1943)',
metin: `
Zoltán Kodály ile birlikte binlerce ezgi topladı: Macar, Rumen, Slovak, Ruten, Arap, Türk. Silindire kaydetti, en küçük süslemeyi bile notaya geçirdi, akrabalıklarını sınıflandırdı. Bulduğu şey siyasi olarak sakıncalıydı: halk müziğinde **ırk saflığı** yoktu; güzellik komşudan komşuya geçerek, karışarak zenginleşiyordu. Bunu 1942’de, savaşın ortasında, bir makalede açıkça savundu.

Köy müziğini süs olarak değil, gramer olarak kullandı. Eski diziler, Bulgar ritmi dediği 2+2+2+3 gibi aksak ölçüler, vuran bir piyano, simetrik yapılar. Folklor alıntılamadan da folklorun mantığıyla yazabiliyordu.

1936 kasımında Türkiye’ye geldi; Ankara’da konferans verdi, Adana ve Osmaniye çevresinde Yörüklerden derleme yaptı ve eski Macar ezgileriyle akrabalıklar buldu. Nazizmin yükselişi üzerine Almanya’da çalmayı reddetti; eserleri “Yozlaşmış Müzik” sergisine alınmayınca alınmasını istediği anlatılır. 1940’ta Amerika’ya göçtü ve orada lösemiden öldü. Son konçertosunun son on yedi ölçüsünü öğrencisi Tibor Serly tamamladı.
` },
{ id: 'sostakovic', ad: 'Dmitri Şostakoviç', yil: '1906 – 1975', d: 1906, o: 1975, yer: 'Petersburg/Leningrad, Moskova', rol: 'Besteci, piyanist', kisa: 'Kapının önünde bavuluyla bekleyen senfonici.', hami: 'Sovyet devleti: hem ödüllendiren hem tehdit eden', catisma: 'Stalin; 1936 ve 1948 kınamaları', eserler: 'On beş senfoni, on beş yaylı dörtlü, *Mtsensk’li Lady Macbeth* (1934), 24 Prelüd ve Füg',
metin: `
On dokuz yaşında yazdığı Birinci Senfoni ile dünyaca ünlendi. 26 Ocak 1936’da Stalin, iki yıldır başarıyla oynanan *Lady Macbeth*’i izlemeye geldi ve sonunu beklemeden çıktı. İki gün sonra *Pravda*’da imzasız bir yazı yayımlandı: “Müzik Yerine Kargaşa.” Yazı, bunun kötü sonuçlanabilecek bir oyun olduğunu söylüyordu. Büyük Terör başlıyordu; dostları birer birer kayboldu. Tutuklanırsa ailesi uyanmasın diye geceleri asansörün yanında, çantası hazır beklediği anlatılır.

Dördüncü Senfoni’sini provadan geri çekti ve 1937’de Beşinci’yi verdi. Finali zaferle biter. İnsanlar ağır bölümde açıkça ağladı, sonunda yarım saati aşkın alkışladı. Zafer gerçek miydi, zorla gülümsetilen birinin sevinci mi? Müziğinin en büyük gizi budur: aynı ses iki ayrı dinleyiciye iki ayrı şey söyler.

Yedinci Senfoni 9 Ağustos 1942’de kuşatma altındaki Leningrad’da, açlıktan ayakta zor duran müzisyenlerce çalındı ve hoparlörlerle Alman siperlerine kadar duyuruldu. 1948’de yeniden kınandı, 1960’ta partiye girmeye zorlandı. Sekizinci Yaylı Dörtlü’sü adının harflerinden (D–Es–C–H: re, mi bemol, do, si) kurulmuştur.

::efsane *Tanıklık* kitabı
1979’da Solomon Volkov’un yayımladığı ve Şostakoviç’in “gerçek” anıları diye sunulan *Testimony*, onu gizli bir muhalif olarak gösterir. Araştırmacılar, imzalı sayfaların bazılarının daha önce basılmış eski yazılar olduğunu gösterdi. Kitabın güvenilirliği tartışmalıdır. Hayatının korkuyla geçtiği ise başka kaynaklardan bellidir.
::
` },
{ id: 'messiaen', ad: 'Olivier Messiaen', yil: '1908 – 1992', d: 1908, o: 1992, yer: 'Avignon, Paris', rol: 'Besteci, orgcu, kuş gözlemcisi, öğretmen', kisa: 'Sesleri renk olarak gören, kuşları en büyük müzisyenler sayan Katolik.', hami: 'Paris Sainte-Trinité Kilisesi (altmış yıl orgcu); Konservatuvar', catisma: 'Savaş esirliği; hem tutucuların hem öğrencilerinin eleştirileri', eserler: '*Quatuor pour la fin du temps* (1941), *Turangalîla-Symphonie* (1948), *Catalogue d’oiseaux* (1958), *Saint François d’Assise* (1983)',
metin: `
15 Ocak 1941, Görlitz yakınındaki Stalag VIII-A savaş esiri kampı. Dondurucu bir barakada, birkaç yüz tutsağın ve subayın önünde dört müzisyen (klarnet, keman, çello, piyano) *Zamanın Sonu için Dörtlü*’yü çaldı. Bir kampta bir araya gelebilen çalgılar bunlardı. Messiaen, eserinin hiç bu kadar dikkatle ve anlayışla dinlenmediğini söylerdi. (Beş bin dinleyici ve üç telli çello anlatısı sonradan büyütülmüştür; çellist çellosunun dört teli olduğunu belirtmiştir.)

Sesleri gerçekten renkli görürdü: belli akorlar için “mavi-turuncu” gibi ayrıntılı tarifler yazardı. Hint ve Yunan ritimlerini, kendi bulduğu simetrik dizileri ve doğada notaya geçirdiği kuş seslerini bir araya getirdi. Müziğinde zaman akmaz, *durur*; o bunu sonsuzluğun tadı sayıyordu.

Konservatuvardaki sınıfından Boulez, Stockhausen, Xenakis, Grisey ve Murail geçti. Xenakis ona armoni çalışması gerekip gerekmediğini sorduğunda hayır, dedi: siz mimarsınız ve matematik biliyorsunuz, müziğinizi bunlarla yapın.
` },
{ id: 'cage', ad: 'John Cage', yil: '1912 – 1992', d: 1912, o: 1992, yer: 'Los Angeles, New York', rol: 'Besteci, yazar, mantar uzmanı', kisa: 'Müziği kapıları açık bırakmak olarak yeniden tanımlayan gülümseyen anarşist.', hami: 'Dansçı Merce Cunningham’ın topluluğu; dostları', catisma: 'Müziğin sanatçının kendini ifadesi olduğu inancı', eserler: '*Sonatas and Interludes* (1948), *Music of Changes* (1951), *4′33″* (1952), *Organ²/ASLSP*',
metin: `
Bir mucidin oğluydu. Schoenberg’den ders aldı; hocası armoni duygusu olmadığını, bunun önüne bir duvar gibi çıkacağını söyleyince Cage ömrünü o duvara kafasını vurarak geçireceğini söyledi. Schoenberg sonradan ona besteci değil, dâhi bir **mucit** dedi.

1940’ta küçük bir sahneye vurmalı topluluğu sığmayınca piyanonun tellerinin arasına vida, lastik, tahta sıkıştırdı: *hazırlanmış piyano*. Zen dersleri ve Çin kehanet kitabı *Yi Çing* ile tanışınca bir adım daha attı: notaları yazı tura atarak seçti. Amaç kaos değildi, kendi beğenisinin hapishanesinden çıkmaktı. Sesler, besteci onlara bir şey söyletmese de ilginçti.

Mantarlar hakkındaki bilgisiyle İtalyan televizyonunda ödül kazandı. *Organ²/ASLSP*’nin (olabildiğince yavaş) Halberstadt’taki yorumu 2001’de başladı ve 2640’ta bitecek; ses değişimlerini görmek için insanlar yıllar öncesinden bilet alıyor.
` },
{ id: 'stockhausen', ad: 'Karlheinz Stockhausen', yil: '1928 – 2007', d: 1928, o: 2007, yer: 'Mödrath, Köln, Kürten', rol: 'Besteci, elektronik müzik öncüsü', kisa: 'Mekânı, elektriği ve helikopteri partisyona alan kâhin.', hami: 'Batı Alman Radyosu (WDR)', catisma: 'Her yıl değiştiği için eski yandaşları; 11 Eylül hakkındaki sözleri', eserler: '*Gesang der Jünglinge* (1956), *Gruppen* (1957), *Kontakte* (1960), *Stimmung* (1968), yedi operalık *Licht*',
metin: `
Annesi ruhsal hastalığı nedeniyle Nazilerin öldürme programında katledildi, babası cepheden dönmedi. On altı yaşında askerî hastanede yaralı taşıdı. Savaştan sonra radyoda geceleri duyduğu marşların ritmine karşı ömür boyu bir tiksinti duydu: müziğinde düzenli vuruş yoktur.

*Gruppen*’de seyircinin çevresine üç ayrı orkestra, üç ayrı şef yerleştirdi; bir akor bir orkestradan ötekine salonda *döner*. Köln stüdyosunda sinüs dalgalarını elle birbirine ekleyerek yeni tınılar kurdu. Öğrencileri arasında Kraftwerk çevresinden müzisyenlere yol gösterenler ve Can grubunun kurucuları vardı.

1977–2003 arasında haftanın yedi gününe yedi opera yazdı. Birinin bir sahnesinde bir yaylı dörtlünün üyeleri dört ayrı helikopterden çalar. Kimine göre peygamber, kimine göre megalomandı; ikisi birden de olabilir.
` },
{ id: 'ligeti', ad: 'György Ligeti', yil: '1923 – 2006', d: 1923, o: 2006, yer: 'Transilvanya, Budapeşte, Viyana, Hamburg', rol: 'Besteci', kisa: 'İki diktatörlükten kaçan, sesi buluta, saate ve kahkahaya çeviren hayalci.', hami: 'Köln radyosu; Hamburg Müzik Yüksekokulu', catisma: 'Naziler ve Stalinizm; her türlü “okul”', eserler: '*Atmosphères* (1961), *Lux aeterna* (1966), *Le Grand Macabre* (1978), Piyano Etütleri (1985–2001)',
metin: `
Transilvanyalı bir Macar Yahudisiydi. Zorunlu çalışma taburundan sağ çıktı; babası ve kardeşi kamplarda öldürüldü. 1956’da Sovyet tankları Budapeşte’ye girince karısıyla birlikte sınırı gece, çamurun içinde geçti. Köln’de Stockhausen’in evinde kaldı, yeni müziği öğrendi ve hiçbir tarikata katılmadı.

*Atmosphères*’de ezgi, ritim, armoni yoktur. Onlarca ses, aralarında tek tek seçilemeyecek kadar sık örülür: **mikropolifoni**. Tek duyduğun, yavaşça renk değiştiren bir buluttur. Stanley Kubrick bu müziği *2001: Bir Uzay Destanı*’nda kullandı; Ligeti bunu filmi sinemada izlerken öğrendiğini anlatır.

Sonra yine yön değiştirdi. Piyano etütlerinde Orta Afrika çokritimliliği, Chopin, caz ve kaos kuramı aynı on parmakta buluşur. Bir şeyi bulunca tekrarlamak istemezdi; bu yüzden müziği her on yılda bir gençleşti.
` },
{ id: 'reich', ad: 'Steve Reich', yil: 'd. 1936', d: 1936, yer: 'New York', rol: 'Besteci, vurmalı çalgı icracısı', kisa: 'İki teybin birbirinden kaymasını dinleyip yeni bir müzik bulan New Yorklu.', hami: 'Kendi topluluğu; sonra dünya festivalleri', catisma: 'Üniversite serializmi', eserler: '*It’s Gonna Rain* (1965), *Piano Phase* (1967), *Drumming* (1971), *Music for 18 Musicians* (1976), *Different Trains* (1988)',
metin: `
Felsefe okudu, davul çaldı, taksi sürdü. 1965’te San Francisco’da bir meydanda, tufanı anlatan genç bir vaizin sesini kaydetti. Aynı cümlenin iki kopyasını iki teypte çalarken makinelerden biri azıcık hızlı döndü. Reich sesin yavaş yavaş kendinden ayrıldığını, yankıya, ritme, sonra kanona dönüştüğünü duydu. **Faz kayması** böyle doğdu.

1970’te Gana’ya gidip Ewe davulunu çalıştı, ardından Bali gamelanı öğrendi. Süreci saklamak istemiyordu: “Müzik olarak kademeli süreç” yazısında, dinleyenin olup biteni duyabilmesini istediğini söyler.

*Different Trains*’de çocukken annesi ile babası arasında trenle Amerika’yı kat ettiğini hatırlar ve aynı yıllarda Avrupa’da olsaydı bir Yahudi çocuk olarak başka trenlere bineceğini düşünür. Tanıkların konuşma ezgisi yaylı dörtlünün notalarına dönüşür. Belgesel ve müzik tek bir nesne olur.
` },
{ id: 'glass', ad: 'Philip Glass', yil: 'd. 1937', d: 1937, yer: 'Baltimore, Paris, New York', rol: 'Besteci, piyanist', kisa: 'Musluk tamir ederken operalar yazan, sonra sinemaların sesi olan adam.', hami: 'Kendi topluluğu; tiyatro ve film yapımcıları', catisma: '“Bozuk plak” diye alay eden eleştirmenler', eserler: '*Music in Twelve Parts* (1974), *Einstein on the Beach* (1976), *Satyagraha* (1980), *Akhnaten* (1984), *Koyaanisqatsi* (1982)',
metin: `
Paris’te Nadia Boulanger’dan sıkı bir kontrpuan eğitimi aldı. Aynı günlerde Ravi Şankar’ın film müziğini notaya geçirme işini üstlendi ve bir aydınlanma yaşadı: Batı müziği zamanı pasta gibi böler, Hint müziği ise küçük birimleri **toplayarak** uzatır. Kendi yöntemi buradan doğdu: kalıba bir nota ekle, bir nota çıkar.

Kırkına kadar tesisatçılık ve taksi şoförlüğü yaptı. Bir gün SoHo’da bulaşık makinesi takarken evin sahibi, ünlü bir sanat eleştirmeni, onu tanıyıp şaşkına döndü. 1976’da yönetmen Robert Wilson’la yaptığı, konusu, arası ve alışılmış şarkıları olmayan beş saatlik *Einstein on the Beach* önce Avignon’da, sonra Metropolitan Operası’nda kapalı gişe oynadı. Ertesi gün yeniden taksiye bindi.

Gandhi, Einstein ve Akhenaton üzerine üç “portre opera” yazdı. Dönen arpejleri o kadar tanındı ki reklam ve film müziğinin ortak diline karıştı; kimi zaman kendi kendisinin taklidine benzetildi. O ise bundan rahatsız görünmedi.
` }
]
});
