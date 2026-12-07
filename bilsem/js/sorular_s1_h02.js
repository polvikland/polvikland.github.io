/* Polvikland BİLSEM v002 – 1. sınıf, 2. hafta. Kullanıcı 07.12: "zor sorular da olsun" → her gün 2 ısınma + 6 orta + 6 ZOR.
   Polvikland'ın ÖZGÜN soruları; resmî sınavdan alınmamıştır. Biçim: sorular_s1_h01.js ile aynı. Yeni tip: grup (bu gruba hangisi girer?).
   Köşe işaretleri: "kare.mavi.c~daire.kirmizi.kk.ul" (ul sol üst · ur sağ üst · dl sol alt · dr sağ alt). */
window.PB = window.PB || {};
(function () {
  const S = [];
  const q = (id, b, z, tip, yon, g, o, a, ac, ek) => S.push(Object.assign({ id, b, z, tip, yon, g, o, a, ac }, ek || {}));
  const K = (r, ...m) => ["kare." + r + ".c"].concat(m).join("~");   // çerçeve kare + köşe işaretleri
  const SIRA = "Sıradaki şekil hangisi?", BOSYER = "Soru işaretinin yerine hangisi gelmeli?";

  // ---------- PAZARTESİ · ÖRÜNTÜ ----------
  q("S1-ORU-015", "oruntu", 1, "dizi", SIRA, ["kalp.kirmizi", "kalp.kirmizi.c", "kalp.kirmizi", "kalp.kirmizi.c", "?"],
    ["kalp.kirmizi.c", "kalp.kirmizi", "kalp.pembe", "daire.kirmizi"], 1, "Dolu kalp, boş kalp sırayla geliyor. Boş kalpten sonra dolu kırmızı kalp gelir.");
  q("S1-ORU-016", "oruntu", 1, "dizi", SIRA, ["ucgen.mavi", "ucgen.mavi.180", "ucgen.mavi", "ucgen.mavi.180", "?"],
    ["ucgen.mavi.180", "ucgen.mavi.90", "kare.mavi", "ucgen.mavi"], 3, "Üçgen bir dik, bir ters duruyor. Ters üçgenden sonra dik üçgen gelir.");
  q("S1-ORU-017", "oruntu", 2, "dizi", SIRA, ["zar1.kirmizi", "zar2.kirmizi", "zar1.kirmizi", "zar3.kirmizi", "zar1.kirmizi", "?"],
    ["zar4.kirmizi", "zar1.kirmizi", "zar5.kirmizi", "zar2.kirmizi"], 0, "Her iki adımdan birinde 1 nokta geliyor; aradakiler 2, 3 diye artıyor. Sırada 4 nokta var.");
  q("S1-ORU-018", "oruntu", 2, "dizi", SIRA, [K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ul"), "?"],
    [K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ur")], 3,
    "Kırmızı nokta karenin köşelerinde saat yönünde dolaşıyor: sol üst, sağ üst, sağ alt, sol alt… Sol üstten sonra sağ üste gider.");
  q("S1-ORU-019", "oruntu", 2, "dizi", SIRA, ["ucgen.yesil", "ucgen.mavi|ucgen.mavi", "ucgen.yesil|ucgen.yesil|ucgen.yesil", "?"],
    ["ucgen.yesil|ucgen.yesil|ucgen.yesil|ucgen.yesil", "ucgen.mavi|ucgen.mavi|ucgen.mavi", "ucgen.mavi|ucgen.mavi|ucgen.mavi|ucgen.mavi", "ucgen.mavi|ucgen.yesil|ucgen.mavi|ucgen.yesil"], 2,
    "Her adımda bir üçgen ekleniyor ve renk yeşil–mavi diye değişiyor. 3 yeşilden sonra 4 mavi üçgen gelir.");
  q("S1-ORU-020", "oruntu", 2, "tablo", BOSYER, ["daire.kirmizi", "daire.mavi", "daire.sari", "kare.kirmizi", "kare.mavi", "kare.sari", "yildiz.kirmizi", "?", "yildiz.sari"],
    ["yildiz.sari", "kare.mavi", "yildiz.mavi", "yildiz.kirmizi"], 2, "Satırda şekil aynı, sütunda renk aynı. Son satır yıldız, orta sütun mavi: mavi yıldız.", { k: 3 });
  q("S1-ORU-021", "oruntu", 2, "dizi", SIRA, ["ok.yesil", "ok.yesil.270", "ok.yesil.180", "ok.yesil.90", "?"],
    ["ok.yesil", "ok.yesil.270", "ok.yesil.90", "ok.yesil.180"], 0, "Ok her adımda saatin tersine çeyrek tur dönüyor: sağ, yukarı, sol, aşağı… Aşağıdan sonra yine sağa döner.");
  q("S1-ORU-022", "oruntu", 3, "dizi", SIRA, ["kalp.kirmizi", "yildiz.sari", "kalp.mavi", "yildiz.kirmizi", "kalp.sari", "?"],
    ["kalp.mavi", "yildiz.kirmizi", "yildiz.mavi", "yildiz.sari"], 2, "Şekiller kalp–yıldız diye, renkler kırmızı–sarı–mavi diye ayrı ayrı dönüyor. Kalpten sonra yıldız, sarıdan sonra mavi: mavi yıldız.");
  q("S1-ORU-023", "oruntu", 3, "tablo", BOSYER, ["daire.kirmizi", "daire.kirmizi|daire.kirmizi", "daire.kirmizi|daire.kirmizi|daire.kirmizi",
      "kare.mavi|kare.mavi", "kare.mavi|kare.mavi|kare.mavi", "kare.mavi", "ucgen.yesil|ucgen.yesil|ucgen.yesil", "ucgen.yesil", "?"],
    ["ucgen.yesil", "ucgen.yesil|ucgen.yesil", "ucgen.yesil|ucgen.yesil|ucgen.yesil", "kare.yesil|kare.yesil"], 1,
    "Her satırda 1, 2 ve 3 tane birer kez var. Son satırda 3 ve 1 var, eksik olan 2 yeşil üçgen.", { k: 3 });
  q("S1-ORU-024", "oruntu", 3, "dizi", SIRA, ["ok.kirmizi", "ok.mavi.90", "ok.kirmizi.180", "ok.mavi.270", "?"],
    ["ok.mavi", "ok.kirmizi.90", "ok.kirmizi", "ok.mavi.270"], 2, "Ok saat yönünde çeyrek tur dönüyor, rengi de kırmızı–mavi diye değişiyor. Sırada sağı gösteren kırmızı ok var.");
  q("S1-ORU-025", "oruntu", 3, "dizi", SIRA, ["zar1.yesil", "zar3.yesil", "zar2.yesil", "zar4.yesil", "zar3.yesil", "?"],
    ["zar4.yesil", "zar2.yesil", "zar6.yesil", "zar5.yesil"], 3, "İki ileri, bir geri: 1, 3, 2, 4, 3… Sonra iki ileri: 5 nokta.");
  q("S1-ORU-026", "oruntu", 3, "tablo", BOSYER, ["el.kirmizi", "el.kirmizi.90", "bayrak.mavi", "?"],
    ["bayrak.mavi.90", "bayrak.mavi.180", "bayrak.mavi.a", "el.mavi.90"], 0, "Üst satırda şekil saat yönünde çeyrek tur döndü. Bayrak da aynı şekilde çeyrek tur döner.", { k: 2 });
  q("S1-ORU-027", "oruntu", 3, "dizi", SIRA, ["yildiz.sari", "yildiz.sari|kalp.kirmizi", "yildiz.sari|kalp.kirmizi|yildiz.sari", "?"],
    ["yildiz.sari|kalp.kirmizi|yildiz.sari|yildiz.sari", "yildiz.sari|kalp.kirmizi|kalp.kirmizi|yildiz.sari", "kalp.kirmizi|yildiz.sari|kalp.kirmizi|yildiz.sari", "yildiz.sari|kalp.kirmizi|yildiz.sari|kalp.kirmizi"], 3,
    "Her adımda sona bir şekil ekleniyor ve yıldız–kalp sırası bozulmuyor. Yıldızdan sonra kalp eklenir.");
  q("S1-ORU-028", "oruntu", 3, "tablo", BOSYER, ["kalp.pembe", "kalp.pembe.c", "kalp.pembe.k", "elmas.mavi", "elmas.mavi.c", "elmas.mavi.k", "yildiz.turuncu", "?", "yildiz.turuncu.k"],
    ["yildiz.turuncu.k", "yildiz.turuncu.c", "elmas.turuncu.c", "yildiz.turuncu"], 1, "Satırda şekil aynı; sütunlar dolu, boş, küçük. Son satırın ortasına boş turuncu yıldız gelir.", { k: 3 });

  // ---------- SALI · MANTIK ----------
  const FARK = "Farklı olan hangisi?", BENZ = "Birinci çift nasıl değiştiyse, ikinci çift de öyle değişmeli. Soru işaretine hangisi gelir?", GRUP = "Üstteki şekiller bir grup. Bu gruba hangisi girer?";
  q("S1-MNT-015", "mantik", 1, "farkli", FARK, [], ["daire.sari.k", "daire.sari", "daire.sari.k", "daire.sari.k"], 1, "Üç daire küçük, biri büyük.");
  q("S1-MNT-016", "mantik", 1, "benzet", BENZ, ["yildiz.mavi", "yildiz.mavi.c", "kalp.kirmizi", "?"],
    ["kalp.kirmizi.c", "kalp.kirmizi", "kalp.mavi.c", "yildiz.kirmizi.c"], 0, "Dolu yıldız boşaldı. Kırmızı kalp de boşalır.");
  q("S1-MNT-017", "mantik", 2, "farkli", FARK, [], ["ucgen.mavi", "ucgen.mavi.180", "ucgen.mavi.90", "kare.mavi"], 3, "Üçü döndürülmüş üçgen, biri kare. Döndürmek şekli değiştirmez.");
  q("S1-MNT-018", "mantik", 2, "farkli", FARK, [], ["zar2.mavi", "kare.mavi|kare.mavi", "daire.mavi|daire.mavi", "ucgen.mavi|ucgen.mavi|ucgen.mavi"], 3,
    "Üçünde 2 tane var: zarda 2 nokta, 2 kare, 2 daire. Birinde 3 üçgen var.");
  q("S1-MNT-019", "mantik", 2, "benzet", BENZ, ["ok.mor", "ok.mor.90", "ok.yesil.180", "?"],
    ["ok.yesil.90", "ok.yesil.270", "ok.yesil", "ok.mor.270"], 1, "Ok saat yönünde çeyrek tur döndü. Solu gösteren yeşil ok çeyrek tur dönünce yukarıyı gösterir.");
  q("S1-MNT-020", "mantik", 2, "benzet", BENZ, ["zar2.kirmizi", "zar4.kirmizi", "zar3.mavi", "?"],
    ["zar4.mavi", "zar6.mavi", "zar5.mavi", "zar5.kirmizi"], 2, "2 noktaya 2 nokta eklendi, 4 oldu. 3 noktaya da 2 eklenince 5 olur; renk mavi kalır.");
  q("S1-MNT-021", "mantik", 2, "farkli", FARK, [], ["kare.kirmizi", "ucgen.kirmizi", "yildiz.kirmizi", "daire.mavi"], 3, "Şekillerin hepsi farklı ama üçü kırmızı. Mavi daire farklı.");
  q("S1-MNT-022", "mantik", 3, "benzet", "İçteki ile dıştaki yer değiştiriyor. Soru işaretine hangisi gelir?", ["daire.sari~kare.kirmizi.kk", "kare.kirmizi~daire.sari.kk", "kare.mavi~yildiz.yesil.kk", "?"],
    ["yildiz.yesil~kare.mavi.kk", "kare.mavi~yildiz.yesil.kk", "yildiz.mavi~kare.yesil.kk", "kare.yesil~yildiz.mavi.kk"], 0, "İçteki yeşil yıldız dışarı çıkıp büyür, dıştaki mavi kare içeri girip küçülür. Renkler şekillerle birlikte gider.");
  q("S1-MNT-023", "mantik", 3, "farkli", FARK, [], ["yildiz.sari|kalp.sari", "daire.kirmizi|daire.kirmizi", "kare.mavi|kare.mavi", "ucgen.yesil|ucgen.yesil"], 0,
    "Üçünde iki aynı şekil var. Birinde yıldız ile kalp, yani iki farklı şekil var.");
  q("S1-MNT-024", "mantik", 3, "benzet", BENZ, ["bayrak.kirmizi", "bayrak.mavi.180", "el.kirmizi", "?"],
    ["el.mavi", "el.kirmizi.180", "el.mavi.180", "el.mavi.a"], 2, "İki şey birden oldu: renk maviye döndü ve şekil yarım tur döndü. El de mavi olur ve yarım tur döner.");
  q("S1-MNT-025", "mantik", 3, "farkli", FARK, [], ["el.turuncu.a", "el.turuncu", "el.turuncu.90", "el.turuncu.180"], 0, "Üçü aynı şeklin döndürülmüş hali. Biri ise aynadaki gibi ters çevrilmiş.");
  q("S1-MNT-026", "mantik", 2, "grup", GRUP, ["ucgen.kirmizi", "ucgen.mavi.180", "ucgen.yesil.90"],
    ["kare.kirmizi", "ucgen.sari.270", "daire.mavi", "elmas.yesil"], 1, "Gruptakilerin hepsi üçgen; rengi ve yönü önemli değil. Sarı üçgen de gruba girer.");
  q("S1-MNT-027", "mantik", 3, "grup", GRUP, ["kare.mavi.c", "kalp.kirmizi.c", "yildiz.sari.c"],
    ["daire.yesil", "kalp.pembe", "ucgen.mor.c", "yildiz.sari"], 2, "Gruptakilerin hepsinin içi boş. Şıklarda içi boş olan yalnız mor üçgen.");
  q("S1-MNT-028", "mantik", 3, "grup", GRUP, ["kare.kirmizi|kare.kirmizi|kare.kirmizi", "zar3.mavi", "ucgen.yesil|daire.yesil|kalp.yesil"],
    ["yildiz.sari|yildiz.sari", "kalp.pembe|kalp.pembe|kalp.pembe", "zar4.mor", "daire.mavi"], 1, "Gruptakilerin hepsinde 3 tane var: 3 kare, 3 nokta, 3 şekil. Gruba 3 kalp girer.");

  // ---------- ÇARŞAMBA · UZAMSAL DÜŞÜNME ----------
  const DON = "Bu şekli döndürürsek hangisi olur? (Çevirmek yok, yalnız döndürmek!)", AYN = "Şeklin yanına bir ayna koyduk. Aynada nasıl görünür?";
  q("S1-UZM-015", "uzamsal", 1, "dondur", DON, ["bayrak.kirmizi"], ["bayrak.kirmizi.a.90", "bayrak.kirmizi.270", "bayrak.kirmizi.a", "bayrak.kirmizi.a.180"], 1,
    "Bayrak saatin tersine çeyrek tur dönmüş. Diğerleri ters çevrilmiş.");
  q("S1-UZM-016", "uzamsal", 1, "ayna", AYN, ["ok.yesil"], ["ok.yesil", "ok.yesil.90", "ok.yesil.180", "ok.yesil.270"], 2, "Aynada sağ ve sol yer değiştirir. Sağı gösteren ok aynada solu gösterir.");
  q("S1-UZM-017", "uzamsal", 2, "dondur", "Kare saat yönünde çeyrek tur dönerse kırmızı nokta nereye gelir?", [K("mavi", "daire.kirmizi.kk.ul")],
    [K("mavi", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ul")], 0, "Saat yönünde çeyrek turda sol üst köşe sağ üste gelir.");
  q("S1-UZM-018", "uzamsal", 2, "dondur", "Kare yarım tur dönerse kırmızı nokta nereye gelir?", [K("mor", "daire.kirmizi.kk.ur")],
    [K("mor", "daire.kirmizi.kk.ul"), K("mor", "daire.kirmizi.kk.ur"), K("mor", "daire.kirmizi.kk.dr"), K("mor", "daire.kirmizi.kk.dl")], 3, "Yarım turda köşe tam karşı köşeye gider: sağ üstten sol alta.");
  q("S1-UZM-019", "uzamsal", 2, "ayna", AYN, [K("yesil", "daire.kirmizi.kk.ul", "kare.mavi.kk.dr")],
    [K("yesil", "daire.kirmizi.kk.ul", "kare.mavi.kk.dr"), K("yesil", "daire.kirmizi.kk.dr", "kare.mavi.kk.ul"), K("yesil", "daire.kirmizi.kk.ur", "kare.mavi.kk.dl"), K("yesil", "daire.kirmizi.kk.dl", "kare.mavi.kk.ur")], 2,
    "Aynada sağ ve sol yer değiştirir, üst ve alt aynı kalır. Kırmızı nokta sağ üste, mavi kare sol alta geçer.");
  q("S1-UZM-020", "uzamsal", 2, "parca", "Bu iki parça birleşince hangi şekil olur?", ["yarim.mor.270", "yarim.mor.90"], ["elmas.mor", "daire.mor", "kalp.mor", "kare.mor"], 1,
    "Sol yarım ve sağ yarım daire birleşince tam daire olur.");
  q("S1-UZM-021", "uzamsal", 2, "dondur", DON, ["el.mavi.180"], ["el.mavi.a", "el.mavi.a.90", "el.mavi.a.270", "el.mavi.90"], 3, "Şekil çeyrek tur dönmüş. Diğerleri ters çevrilmiş.");
  q("S1-UZM-022", "uzamsal", 3, "dondur", "Kare saat yönünde çeyrek tur dönerse hangisi olur?", [K("mor", "daire.kirmizi.kk.ul", "kare.yesil.kk.ur")],
    [K("mor", "daire.kirmizi.kk.dr", "kare.yesil.kk.dl"), K("mor", "daire.kirmizi.kk.ur", "kare.yesil.kk.ul"), K("mor", "daire.kirmizi.kk.dl", "kare.yesil.kk.ul"), K("mor", "daire.kirmizi.kk.ur", "kare.yesil.kk.dr")], 3,
    "Çeyrek turda her işaret bir köşe ilerler: kırmızı sol üstten sağ üste, yeşil sağ üstten sağ alta.");
  q("S1-UZM-023", "uzamsal", 3, "ayna", AYN, ["el.kirmizi.180"], ["el.kirmizi.a.180", "el.kirmizi", "el.kirmizi.a", "el.kirmizi.90"], 0, "Ters duran şekil aynada da ters durur; yalnız sağ ve sol yer değiştirir.");
  q("S1-UZM-024", "uzamsal", 3, "dondur", "Bayrak saatin TERSİNE çeyrek tur dönerse hangisi olur?", ["bayrak.sari"],
    ["bayrak.sari.90", "bayrak.sari.180", "bayrak.sari.a.270", "bayrak.sari.270"], 3, "Saatin tersine dönünce direğin üstü sola yatar, bayrak yukarıyı gösterir.");
  q("S1-UZM-025", "uzamsal", 3, "dondur", "Kare yarım tur dönerse hangisi olur?", [K("turuncu", "daire.kirmizi.kk.ul", "kare.mavi.kk.dl")],
    [K("turuncu", "daire.kirmizi.kk.dr", "kare.mavi.kk.ur"), K("turuncu", "daire.kirmizi.kk.ur", "kare.mavi.kk.ul"), K("turuncu", "daire.kirmizi.kk.dl", "kare.mavi.kk.ul"), K("turuncu", "daire.kirmizi.kk.dl", "kare.mavi.kk.dr")], 0,
    "Yarım turda her işaret karşı köşeye gider: kırmızı sol üstten sağ alta, mavi sol alttan sağ üste.");
  q("S1-UZM-026", "uzamsal", 3, "ayna", AYN, ["ok.kirmizi|ok.mavi.90"],
    ["ok.kirmizi.180|ok.mavi.90", "ok.mavi.90|ok.kirmizi.180", "ok.mavi.270|ok.kirmizi.180", "ok.kirmizi|ok.mavi.90"], 1,
    "Aynada sağdaki sola geçer: mavi ok başa gelir. Sağı gösteren kırmızı ok sola döner; aşağı bakan ok aşağı bakmaya devam eder.");
  q("S1-UZM-027", "uzamsal", 3, "ayna", AYN, [K("mavi", "daire.kirmizi.kk.dl", "kare.yesil.kk.ur")],
    [K("mavi", "daire.kirmizi.kk.dl", "kare.yesil.kk.ur"), K("mavi", "daire.kirmizi.kk.ur", "kare.yesil.kk.dl"), K("mavi", "daire.kirmizi.kk.dr", "kare.yesil.kk.ul"), K("mavi", "daire.kirmizi.kk.ul", "kare.yesil.kk.dr")], 2,
    "Aynada sol alttaki kırmızı nokta sağ alta, sağ üstteki yeşil kare sol üste geçer.");
  q("S1-UZM-028", "uzamsal", 3, "dondur", DON, ["el.yesil.a"], ["el.yesil.a.90", "el.yesil.90", "el.yesil.270", "el.yesil"], 0,
    "Ters çevrilmiş şekil döndürülünce de ters kalır. Şıklarda ters çevrilmiş olan yalnız A.");

  // ---------- PERŞEMBE · GÖRSEL ZEKÂ + DİKKAT VE HAFIZA ----------
  const GLG = "Bu şeklin gölgesi hangisi?", AYNI = "Üstteki resmin aynısı hangisi?", HAF = "Az önce hangisini gördün?";
  q("S1-GRS-008", "gorsel", 1, "golge", GLG, ["kalp.pembe"], ["kalp.g.180", "kalp.g", "daire.g", "yildiz.g"], 1, "Kalbin gölgesi de dik duran bir kalptir.");
  q("S1-DKT-008", "dikkat", 1, "aynisi", AYNI, ["kalp.kirmizi|kalp.mavi"], ["kalp.mavi|kalp.kirmizi", "kalp.kirmizi|kalp.kirmizi", "kalp.kirmizi|kalp.mavi.c", "kalp.kirmizi|kalp.mavi"], 3, "Önce kırmızı kalp, sonra dolu mavi kalp.");
  q("S1-GRS-009", "gorsel", 2, "golge", GLG, ["daire.sari~yildiz.kirmizi.k"], ["yildiz.g", "kare.g", "daire.g", "kalp.g"], 2, "Yıldız dairenin içinde kaldığı için gölgede görünmez. Gölge yalnız daire olur.");
  q("S1-GRS-010", "gorsel", 2, "golgeTers", "Bu gölge hangisinin?", ["el.g.90"], ["el.mavi.a.90", "el.mavi.270", "el.mavi", "el.mavi.90"], 3, "Gölge, şeklin durduğu yönde olur. D şıkkındaki şekil gölgeyle aynı yönde yatıyor; A ters çevrilmiş, diğerleri başka yöne dönmüş.");
  q("S1-GRS-011", "gorsel", 3, "golge", GLG, ["ok.yesil|bayrak.mor.a"], ["ok.g|bayrak.g", "ok.g.180|bayrak.g.a", "ok.g|bayrak.g.a", "bayrak.g.a|ok.g"], 2, "Ok sağı gösteriyor, bayrak sola dalgalanıyor. Gölgede de sıra ve yönler aynı.");
  q("S1-GRS-012", "gorsel", 3, "aynisi", AYNI, [K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dl")],
    [K("mavi", "daire.kirmizi.kk.ul", "yildiz.sari.kk.dl"), K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dr"), K("mavi", "daire.sari.kk.ur", "yildiz.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dl")], 3,
    "Kırmızı nokta sağ üstte, sarı yıldız sol altta. Diğerlerinde bir yer ya da renk değişmiş.");
  q("S1-GRS-013", "gorsel", 3, "golge", GLG, ["kare.kirmizi|ucgen.mavi.180|kalp.yesil"],
    ["kare.g|ucgen.g|kalp.g", "kare.g|ucgen.g.180|kalp.g", "kare.g|kalp.g|ucgen.g.180", "daire.g|ucgen.g.180|kalp.g"], 1, "Ortadaki üçgen ters duruyor. Gölgede de kare, ters üçgen, kalp sırası olmalı.");
  q("S1-GRS-014", "gorsel", 3, "golge", GLG, ["kare.sari~daire.mavi.k"], ["kare.g", "daire.g", "elmas.g", "kare.g.c"], 0, "Daire karenin içinde, gölgede görünmez. Gölge dolu bir karedir; içi boş olmaz.");
  q("S1-DKT-009", "dikkat", 2, "say", "Kaç tane KIRMIZI ÜÇGEN var?", ["ucgen.kirmizi", "kare.kirmizi", "ucgen.mavi", "ucgen.kirmizi", "daire.kirmizi", "ucgen.kirmizi", "ucgen.mavi", "kare.kirmizi",
      "ucgen.mavi", "ucgen.kirmizi", "kare.mavi", "daire.kirmizi", "ucgen.kirmizi", "ucgen.mavi", "kare.kirmizi", "ucgen.yesil"],
    ["#4", "#6", "#5", "#7"], 2, "Hem kırmızı hem üçgen olanlara bakıyoruz: 5 tane var. Mavi üçgenler ve kırmızı kareler sayılmaz.", { k: 4 });
  q("S1-DKT-010", "dikkat", 2, "hafiza", HAF, ["yildiz.mavi|kalp.sari|daire.kirmizi|kare.mor"],
    ["yildiz.mavi|daire.kirmizi|kalp.sari|kare.mor", "yildiz.sari|kalp.mavi|daire.kirmizi|kare.mor", "yildiz.mavi|kalp.sari|daire.kirmizi|kare.yesil", "yildiz.mavi|kalp.sari|daire.kirmizi|kare.mor"], 3,
    "Mavi yıldız, sarı kalp, kırmızı daire, mor kare vardı.", { sn: 5 });
  q("S1-DKT-011", "dikkat", 3, "aynisi", AYNI, ["ok.kirmizi.270|ok.kirmizi|ok.kirmizi.90|ok.kirmizi.180"],
    ["ok.kirmizi.270|ok.kirmizi|ok.kirmizi.270|ok.kirmizi.180", "ok.kirmizi.270|ok.kirmizi.180|ok.kirmizi.90|ok.kirmizi", "ok.kirmizi.270|ok.kirmizi|ok.kirmizi.90|ok.kirmizi.180", "ok.kirmizi.90|ok.kirmizi|ok.kirmizi.90|ok.kirmizi.180"], 2,
    "Oklar sırayla yukarı, sağ, aşağı, sol. Her oka tek tek bakmak gerekir.");
  q("S1-DKT-012", "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["kalp.pembe|ucgen.yesil|yildiz.mavi|daire.turuncu|kare.kirmizi"],
    ["ucgen.mavi", "yildiz.mavi", "kare.kirmizi", "daire.turuncu"], 0, "Üçgen vardı ama yeşildi. Mavi üçgen yoktu.", { sn: 6 });
  q("S1-DKT-013", "dikkat", 3, "say", "Kaç tane içi BOŞ yıldız var?", ["yildiz.sari", "yildiz.sari.c", "daire.sari.c", "yildiz.sari.c", "yildiz.sari", "kalp.sari.c", "yildiz.sari.c", "yildiz.sari",
      "yildiz.sari.c", "kare.sari.c", "yildiz.sari", "yildiz.sari.c"],
    ["#6", "#5", "#4", "#7"], 1, "Hem yıldız hem içi boş olanlar 5 tane. Boş daire, kalp ve kare sayılmaz.", { k: 4 });
  q("S1-DKT-014", "dikkat", 3, "hafiza", "Az önce hangisini gördün? Köşelere dikkat!", [K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dl")],
    [K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dl"), K("mavi", "daire.kirmizi.kk.ul", "yildiz.sari.kk.dr"), K("mavi", "daire.kirmizi.kk.dl", "yildiz.sari.kk.ur"), K("mavi", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dr")], 0,
    "Kırmızı nokta sağ üstte, sarı yıldız sol alttaydı.", { sn: 5 });

  // ---------- CUMA · 2. HAFTA MİNİ DENEME (15 soru, 6 zor) ----------
  q("S1-DNM-H02-01", "oruntu", 2, "dizi", SIRA, ["kalp.mavi", "kalp.mavi", "kalp.mavi.c", "kalp.mavi", "kalp.mavi", "?"], ["kalp.mavi", "kalp.mavi.c", "kalp.kirmizi.c", "daire.mavi.c"], 1, "İki dolu kalp, bir boş kalp tekrar ediyor.");
  q("S1-DNM-H02-02", "oruntu", 3, "dizi", SIRA, [K("turuncu", "daire.mavi.kk.ul"), K("turuncu", "daire.mavi.kk.dl"), K("turuncu", "daire.mavi.kk.dr"), K("turuncu", "daire.mavi.kk.ur"), K("turuncu", "daire.mavi.kk.ul"), "?"],
    [K("turuncu", "daire.mavi.kk.ur"), K("turuncu", "daire.mavi.kk.dr"), K("turuncu", "daire.mavi.kk.dl"), K("turuncu", "daire.mavi.kk.ul")], 2, "Mavi nokta saatin tersine dolaşıyor: sol üst, sol alt, sağ alt, sağ üst… Sol üstten sonra sol alta gider.");
  q("S1-DNM-H02-03", "oruntu", 2, "tablo", BOSYER, ["kalp.kirmizi", "kalp.yesil", "kalp.mavi", "elmas.kirmizi", "elmas.yesil", "elmas.mavi", "?", "daire.yesil", "daire.mavi"],
    ["daire.yesil", "elmas.kirmizi", "kalp.kirmizi", "daire.kirmizi"], 3, "Satırda şekil aynı, sütunda renk aynı. Son satır daire, ilk sütun kırmızı.", { k: 3 });
  q("S1-DNM-H02-04", "oruntu", 3, "dizi", SIRA, ["zar2.mor", "zar4.mor", "zar3.mor", "zar5.mor", "zar4.mor", "?"], ["zar6.mor", "zar5.mor", "zar3.mor", "zar4.mor"], 0, "İki ileri, bir geri: 2, 4, 3, 5, 4… sonra 6.");
  q("S1-DNM-H02-05", "mantik", 2, "farkli", "Farklı olan hangisi?", [], ["ucgen.kirmizi.90", "ucgen.kirmizi.90", "ucgen.kirmizi.270", "ucgen.kirmizi.90"], 2, "Üç üçgenin ucu sağı, birinin ucu solu gösteriyor.");
  q("S1-DNM-H02-06", "mantik", 2, "benzet", BENZ, ["kalp.sari", "kalp.sari.180", "ok.mavi.90", "?"], ["ok.mavi.270", "ok.mavi", "ok.mavi.90", "ok.mavi.180"], 0, "Şekil yarım tur döndü. Aşağıyı gösteren ok yarım tur dönünce yukarıyı gösterir.");
  q("S1-DNM-H02-07", "mantik", 3, "grup", GRUP, ["kare.mavi", "kare.kirmizi.c", "kare.yesil.k"], ["daire.mavi.c", "kare.mor", "ucgen.yesil.k", "kalp.kirmizi"], 1, "Gruptakilerin hepsi kare; büyük, küçük, dolu ya da boş olabilir. Mor kare gruba girer.");
  q("S1-DNM-H02-08", "uzamsal", 2, "dondur", DON, ["bayrak.mor.180"], ["bayrak.mor.a", "bayrak.mor.90", "bayrak.mor.a.270", "bayrak.mor.a.180"], 1, "Şekil çeyrek tur dönmüş. Diğerleri ters çevrilmiş.");
  q("S1-DNM-H02-09", "uzamsal", 3, "dondur", "Kare saat yönünde çeyrek tur dönerse kırmızı nokta nereye gelir?", [K("yesil", "daire.kirmizi.kk.dl")],
    [K("yesil", "daire.kirmizi.kk.dr"), K("yesil", "daire.kirmizi.kk.ur"), K("yesil", "daire.kirmizi.kk.dl"), K("yesil", "daire.kirmizi.kk.ul")], 3, "Saat yönünde çeyrek turda sol alt köşe sol üste gelir.");
  q("S1-DNM-H02-10", "uzamsal", 2, "ayna", AYN, ["el.mavi.90"], ["el.mavi.a.270", "el.mavi.270", "el.mavi.90", "el.mavi.a.90"], 0, "Aynada sağ ve sol yer değiştirir; yukarı ve aşağı aynı kalır.");
  q("S1-DNM-H02-11", "gorsel", 2, "golge", GLG, ["kalp.kirmizi~yildiz.sari.kk"], ["yildiz.g", "kalp.g.180", "daire.g", "kalp.g"], 3, "Yıldız kalbin içinde, gölgede görünmez. Gölge dik duran bir kalptir.");
  q("S1-DNM-H02-12", "gorsel", 3, "golge", GLG, ["bayrak.yesil.a|el.mavi"], ["bayrak.g|el.g", "bayrak.g.a|el.g.a", "bayrak.g.a|el.g", "el.g|bayrak.g.a"], 2, "Bayrak sola dalgalanıyor, el ayağı sağa uzanıyor. Gölgede de aynı.");
  q("S1-DNM-H02-13", "dikkat", 2, "say", "Kaç tane MAVİ KARE var?", ["kare.mavi", "kare.kirmizi", "daire.mavi", "kare.mavi", "ucgen.mavi", "kare.mavi", "kare.yesil", "daire.mavi", "kare.mavi", "kare.kirmizi", "ucgen.mavi", "kare.sari"],
    ["#3", "#5", "#4", "#6"], 2, "Hem mavi hem kare olanlar 4 tane.", { k: 4 });
  q("S1-DNM-H02-14", "dikkat", 3, "hafiza", HAF, ["daire.mor|ok.yesil.90|kalp.kirmizi|yildiz.sari"],
    ["daire.mor|ok.yesil|kalp.kirmizi|yildiz.sari", "daire.mor|ok.yesil.90|kalp.kirmizi|yildiz.sari", "daire.mor|ok.yesil.90|yildiz.sari|kalp.kirmizi", "daire.mavi|ok.yesil.90|kalp.kirmizi|yildiz.sari"], 1,
    "Mor daire, aşağıyı gösteren yeşil ok, kırmızı kalp, sarı yıldız vardı.", { sn: 6 });
  q("S1-DNM-H02-15", "dikkat", 2, "aynisi", AYNI, ["zar3.kirmizi|zar5.mavi"], ["zar5.mavi|zar3.kirmizi", "zar3.kirmizi|zar4.mavi", "zar3.mavi|zar5.kirmizi", "zar3.kirmizi|zar5.mavi"], 3, "Önce 3 kırmızı nokta, sonra 5 mavi nokta.");

  PB.SORULAR = (PB.SORULAR || []).concat(S);
  const ids = s => S.filter(x => x.id.startsWith(s)).map(x => x.id);
  PB.PROGRAM_S1[1] = { hafta: 2, ad: "Tanışma · zor sorular", gunler: [
    { id: "h2g1", ad: "Örüntü", b: "oruntu", sorular: ids("S1-ORU-") },
    { id: "h2g2", ad: "Mantık", b: "mantik", sorular: ids("S1-MNT-") },
    { id: "h2g3", ad: "Uzamsal düşünme", b: "uzamsal", sorular: ids("S1-UZM-") },
    { id: "h2g4", ad: "Görsel zekâ + Dikkat", b: "gorsel", sorular: ["S1-GRS-008", "S1-DKT-008"].concat(ids("S1-GRS-").filter(x => x !== "S1-GRS-008"), ids("S1-DKT-").filter(x => x !== "S1-DKT-008")) },
    { id: "h2g5", ad: "Mini deneme", deneme: "S1-H02" } ] };
  PB.DENEMELER["S1-H02"] = { ad: "2. Hafta Mini Deneme", sinif: 1, sureDk: 18, sorular: ids("S1-DNM-H02-") };
})();
