/* Polvikland BİLSEM v001 – 1. sınıf, 1. hafta (Tanışma) soruları. Polvikland'ın ÖZGÜN soruları; resmî sınavdan alınmamıştır.
   Soru: {id, b: beceri, z: zorluk 1–3, tip, yon: yönerge, g: görsel belirteçleri, o: şıklar, a: doğru şık (0'dan), ac: açıklama, sn: hafıza süresi}
   tip: dizi · tablo(k=sütun) · benzet · parca · farkli · golge · golgeTers · dondur · ayna · aynisi · hafiza · hafizaYok · say
   KURAL: rastgele yok; her soru elle yazıldı; doğru şık konumları dağıtıldı. */
window.PB = window.PB || {};
(function () {
  const S = [];
  const q = (id, b, z, tip, yon, g, o, a, ac, ek) => S.push(Object.assign({ id, b, z, tip, yon, g, o, a, ac }, ek || {}));
  const SIRA = "Sıradaki şekil hangisi?", BOSYER = "Soru işaretinin yerine hangisi gelmeli?";

  // ---------- PAZARTESİ · ÖRÜNTÜ ----------
  q("S1-ORU-001", "oruntu", 1, "dizi", SIRA, ["daire.kirmizi", "kare.mavi", "daire.kirmizi", "kare.mavi", "daire.kirmizi", "?"],
    ["daire.kirmizi", "kare.mavi", "ucgen.yesil", "kare.kirmizi"], 1, "Kırmızı daire ve mavi kare sırayla geliyor. Kırmızı daireden sonra hep mavi kare var.");
  q("S1-ORU-002", "oruntu", 1, "dizi", SIRA, ["yildiz.sari", "yildiz.sari", "kalp.kirmizi", "yildiz.sari", "yildiz.sari", "?"],
    ["yildiz.sari", "kalp.mavi", "kalp.kirmizi", "daire.kirmizi"], 2, "İki sarı yıldız, sonra bir kırmızı kalp tekrar ediyor. İki yıldızdan sonra kırmızı kalp gelir.");
  q("S1-ORU-003", "oruntu", 1, "dizi", SIRA, ["ucgen.yesil", "ucgen.yesil.k", "ucgen.yesil", "ucgen.yesil.k", "ucgen.yesil", "?"],
    ["ucgen.yesil.k", "ucgen.yesil", "kare.yesil.k", "ucgen.mavi.k"], 0, "Büyük, küçük, büyük, küçük… Büyük yeşil üçgenden sonra küçük yeşil üçgen gelir.");
  q("S1-ORU-004", "oruntu", 1, "dizi", SIRA, ["ok.mavi", "ok.mavi.90", "ok.mavi.180", "ok.mavi.270", "ok.mavi", "?"],
    ["ok.mavi.180", "ok.mavi.270", "ok.mavi.90", "ok.mavi"], 2, "Ok her adımda saat yönünde çeyrek tur dönüyor: sağ, aşağı, sol, yukarı. Sağı gösteren oktan sonra aşağıyı gösteren ok gelir.");
  q("S1-ORU-005", "oruntu", 1, "dizi", SIRA, ["daire.kirmizi", "daire.sari", "daire.mavi", "daire.kirmizi", "daire.sari", "?"],
    ["daire.kirmizi", "daire.yesil", "daire.sari", "daire.mavi"], 3, "Renkler kırmızı, sarı, mavi sırasıyla tekrar ediyor. Sarıdan sonra mavi gelir.");
  q("S1-ORU-006", "oruntu", 1, "dizi", SIRA, ["zar1.mavi", "zar2.mavi", "zar3.mavi", "zar4.mavi", "?"],
    ["zar5.mavi", "zar6.mavi", "zar4.mavi", "zar3.mavi"], 0, "Her adımda bir nokta artıyor. 4 noktadan sonra 5 nokta gelir.");
  q("S1-ORU-007", "oruntu", 1, "dizi", SIRA, ["kare.mor", "kare.mor|kare.mor", "kare.mor|kare.mor|kare.mor", "?"],
    ["kare.mor|kare.mor", "kare.mor|kare.mor|kare.mor|kare.mor", "kare.mor|kare.mor|kare.mor", "daire.mor|daire.mor|daire.mor|daire.mor"], 1, "Her adımda bir kare ekleniyor: 1, 2, 3… Sonra 4 mor kare gelir.");
  q("S1-ORU-008", "oruntu", 1, "tablo", BOSYER, ["daire.kirmizi", "kare.kirmizi", "daire.mavi", "?"],
    ["kare.kirmizi", "daire.mavi", "kare.mavi", "ucgen.mavi"], 2, "Her satırda önce daire, sonra kare var. Alt satırın rengi mavi, yani mavi kare gelir.", { k: 2 });
  q("S1-ORU-009", "oruntu", 1, "dizi", BOSYER, ["ucgen.turuncu", "daire.turuncu", "kare.turuncu", "ucgen.turuncu", "?", "kare.turuncu"],
    ["kare.turuncu", "daire.turuncu", "ucgen.turuncu", "daire.mavi"], 1, "Üçgen, daire, kare sırası tekrar ediyor. Üçgenden sonra daire gelir.");
  q("S1-ORU-010", "oruntu", 1, "dizi", SIRA, ["yildiz.mavi", "yildiz.mavi.c", "yildiz.mavi", "yildiz.mavi.c", "?"],
    ["yildiz.mavi", "yildiz.mavi.c", "yildiz.sari", "daire.mavi"], 0, "Dolu yıldız, boş yıldız sırayla geliyor. Boş yıldızdan sonra dolu mavi yıldız gelir.");
  q("S1-ORU-011", "oruntu", 2, "dizi", SIRA, ["daire.sari~yildiz.kirmizi.k", "daire.sari~kalp.kirmizi.k", "daire.sari~yildiz.kirmizi.k", "daire.sari~kalp.kirmizi.k", "?"],
    ["daire.sari~kalp.kirmizi.k", "daire.sari~yildiz.kirmizi.k", "daire.mavi~yildiz.kirmizi.k", "kare.sari~yildiz.kirmizi.k"], 1, "Sarı dairenin içinde sırayla yıldız ve kalp var. Kalpten sonra yıldız gelir; daire yine sarı.");
  q("S1-ORU-012", "oruntu", 1, "dizi", BOSYER, ["zar6.yesil", "zar5.yesil", "zar4.yesil", "?", "zar2.yesil"],
    ["zar1.yesil", "zar2.yesil", "zar5.yesil", "zar3.yesil"], 3, "Her adımda bir nokta azalıyor: 6, 5, 4… Boş yere 3 nokta gelir.");
  q("S1-ORU-013", "oruntu", 3, "dizi", SIRA, ["daire.kirmizi", "kare.mavi", "ucgen.kirmizi", "daire.mavi", "kare.kirmizi", "?"],
    ["ucgen.kirmizi", "daire.mavi", "ucgen.mavi", "kare.mavi"], 2, "İki şey birlikte değişiyor: şekiller daire–kare–üçgen, renkler kırmızı–mavi sırasıyla. Kareden sonra üçgen, kırmızıdan sonra mavi: mavi üçgen.");
  q("S1-ORU-014", "oruntu", 3, "tablo", BOSYER, ["daire.kirmizi", "kare.kirmizi", "ucgen.kirmizi", "kare.mavi", "ucgen.mavi", "daire.mavi", "ucgen.yesil", "daire.yesil", "?"],
    ["kare.mavi", "ucgen.yesil", "daire.yesil", "kare.yesil"], 3, "Her satırda daire, kare ve üçgen birer kez var; rengi satır belirliyor. Son satırda kare eksik ve satır yeşil.", { k: 3 });

  // ---------- SALI · MANTIK ----------
  const FARK = "Farklı olan hangisi?", BENZ = "Birinci çift nasıl değiştiyse, ikinci çift de öyle değişmeli. Soru işaretine hangisi gelir?";
  q("S1-MNT-001", "mantik", 1, "farkli", FARK, [], ["daire.kirmizi", "daire.kirmizi", "kare.kirmizi", "daire.kirmizi"], 2, "Üçü daire, biri kare.");
  q("S1-MNT-002", "mantik", 1, "farkli", FARK, [], ["yildiz.sari", "yildiz.mavi", "yildiz.sari", "yildiz.sari"], 1, "Hepsi yıldız ama biri mavi, diğerleri sarı.");
  q("S1-MNT-003", "mantik", 1, "farkli", FARK, [], ["ucgen.yesil.k", "ucgen.yesil", "ucgen.yesil", "ucgen.yesil"], 0, "Hepsi yeşil üçgen ama biri küçük.");
  q("S1-MNT-004", "mantik", 1, "farkli", FARK, [], ["ok.mavi", "ok.mavi", "ok.mavi", "ok.mavi.180"], 3, "Üç ok sağı, biri solu gösteriyor.");
  q("S1-MNT-005", "mantik", 1, "farkli", FARK, [], ["zar3.kirmizi", "zar3.kirmizi", "zar4.kirmizi", "zar3.kirmizi"], 2, "Üçünde 3 nokta, birinde 4 nokta var.");
  q("S1-MNT-006", "mantik", 1, "farkli", FARK, [], ["kalp.pembe.c", "kalp.pembe.c", "kalp.pembe.c", "kalp.pembe"], 3, "Üç kalp boş, biri dolu.");
  q("S1-MNT-007", "mantik", 2, "farkli", FARK, [], ["daire.mor", "kare.mor", "ucgen.mor", "elmas.mor"], 0, "Kare, üçgen ve elmasın köşeleri var. Dairenin hiç köşesi yok.");
  q("S1-MNT-008", "mantik", 2, "farkli", FARK, [], ["kare.mavi|kare.mavi", "ucgen.mavi|ucgen.mavi|ucgen.mavi", "daire.mavi|daire.mavi", "yildiz.mavi|yildiz.mavi"], 1, "Üçünde 2 şekil var, birinde 3 şekil var.");
  q("S1-MNT-009", "mantik", 1, "benzet", BENZ, ["daire.kirmizi", "daire.kirmizi.k", "kare.mavi", "?"],
    ["kare.mavi", "kare.mavi.k", "daire.mavi.k", "kare.kirmizi.k"], 1, "Kırmızı daire küçüldü. Mavi kare de küçülür: küçük mavi kare.");
  q("S1-MNT-010", "mantik", 1, "benzet", BENZ, ["kare.sari", "kare.sari.c", "yildiz.yesil", "?"],
    ["yildiz.yesil", "yildiz.sari.c", "kare.yesil.c", "yildiz.yesil.c"], 3, "Dolu kare boşaldı. Yeşil yıldız da boşalır: boş yeşil yıldız.");
  q("S1-MNT-011", "mantik", 2, "benzet", BENZ, ["ok.mavi", "ok.mavi.180", "ok.kirmizi.90", "?"],
    ["ok.kirmizi.270", "ok.kirmizi.90", "ok.kirmizi", "ok.mavi.270"], 0, "Ok ters yöne çevrildi. Aşağıyı gösteren kırmızı ok da ters dönünce yukarıyı gösterir.");
  q("S1-MNT-012", "mantik", 1, "benzet", BENZ, ["daire.yesil", "daire.yesil|daire.yesil", "ucgen.turuncu", "?"],
    ["ucgen.turuncu", "ucgen.turuncu|ucgen.turuncu|ucgen.turuncu", "ucgen.turuncu|ucgen.turuncu", "daire.turuncu|daire.turuncu"], 2, "Bir daire iki daire oldu. Bir üçgen de iki üçgen olur.");
  q("S1-MNT-013", "mantik", 3, "farkli", FARK, [], ["kare.mavi~kare.sari.kk", "daire.mavi~daire.sari.kk", "yildiz.mavi~yildiz.sari.kk", "elmas.mavi~kare.sari.kk"], 3, "Üçünde içteki küçük şekil dıştakiyle aynı. Elmasın içinde ise kare var.");
  q("S1-MNT-014", "mantik", 3, "benzet", BENZ, ["kare.kirmizi", "kare.kirmizi.k.c", "kalp.mor", "?"],
    ["kalp.mor.k", "kalp.mor.c", "kalp.mor.k.c", "kare.mor.k.c"], 2, "İki şey birden değişti: kare hem küçüldü hem boşaldı. Mor kalp de küçülür ve boşalır.");

  // ---------- ÇARŞAMBA · UZAMSAL DÜŞÜNME ----------
  const DON = "Bu şekli döndürürsek hangisi olur? (Çevirmek yok, yalnız döndürmek!)", AYN = "Şeklin yanına bir ayna koyduk. Aynada nasıl görünür?", PRC = "Bu iki parça birleşince hangi şekil olur?";
  q("S1-UZM-001", "uzamsal", 1, "dondur", DON, ["el.mavi"], ["el.mavi.a", "el.mavi.90", "el.mavi.a.90", "el.mavi.a.180"], 1,
    "Döndürülen şekil aynı şekil kalır. Diğerleri aynadaki gibi ters çevrilmiş.");
  q("S1-UZM-002", "uzamsal", 1, "dondur", "Sağı gösteren ok, saat yönünde çeyrek tur dönerse nereyi gösterir?", ["ok.kirmizi"],
    ["ok.kirmizi.90", "ok.kirmizi.180", "ok.kirmizi.270", "ok.kirmizi"], 0, "Saatin akrebi gibi çeyrek tur dönen ok, sağdan aşağıya döner.");
  q("S1-UZM-003", "uzamsal", 1, "dondur", DON, ["bayrak.yesil"], ["bayrak.yesil.a", "bayrak.yesil.a.90", "bayrak.yesil.180", "bayrak.yesil.a.270"], 2,
    "Bayrak yarım tur dönünce baş aşağı olur. Diğerleri aynadaki gibi ters çevrilmiş.");
  q("S1-UZM-004", "uzamsal", 1, "ayna", AYN, ["el.turuncu"], ["el.turuncu.90", "el.turuncu", "el.turuncu.180", "el.turuncu.a"], 3,
    "Aynada sağ ve sol yer değiştirir. Sağa uzanan ayak aynada sola uzanır.");
  q("S1-UZM-005", "uzamsal", 1, "ayna", AYN, ["bayrak.kirmizi"], ["bayrak.kirmizi", "bayrak.kirmizi.180", "bayrak.kirmizi.90", "bayrak.kirmizi.a"], 3,
    "Bayrak sağa doğru dalgalanıyor. Aynada sola doğru dalgalanır; direk de sağa geçer.");
  q("S1-UZM-006", "uzamsal", 1, "dondur", DON, ["el.mor"], ["el.mor.a.90", "el.mor.a", "el.mor.270", "el.mor.a.270"], 2,
    "Şekil saatin tersine çeyrek tur dönmüş. Diğerleri ters çevrilmiş.");
  q("S1-UZM-007", "uzamsal", 1, "dondur", "Aşağıyı gösteren ok yarım tur dönerse nereyi gösterir?", ["ok.mavi.90"],
    ["ok.mavi", "ok.mavi.270", "ok.mavi.90", "ok.mavi.180"], 1, "Yarım tur dönen ok tam tersini gösterir: aşağıdan yukarıya.");
  q("S1-UZM-008", "uzamsal", 1, "parca", PRC, ["yarim.sari", "yarim.sari.180"], ["daire.sari", "kare.sari", "ucgen.sari", "kalp.sari"], 0,
    "İki yarım daire birleşince tam daire olur.");
  q("S1-UZM-009", "uzamsal", 1, "parca", PRC, ["dik.mavi", "dik.mavi.180"], ["ucgen.mavi", "elmas.mavi", "kare.mavi", "daire.mavi"], 2,
    "Üçgenlerden biri döndürülüp diğerinin üstüne konunca kare olur.");
  q("S1-UZM-010", "uzamsal", 2, "dondur", DON, ["bayrak.turuncu.90"], ["bayrak.turuncu.a.90", "bayrak.turuncu.a", "bayrak.turuncu.a.180", "bayrak.turuncu"], 3,
    "Yatan bayrak döndürülünce dik durur ve sağa doğru dalgalanır. Diğerleri ters çevrilmiş.");
  q("S1-UZM-011", "uzamsal", 2, "ayna", AYN, ["el.yesil.90"], ["el.yesil.270", "el.yesil.a.90", "el.yesil.a.270", "el.yesil.90"], 2,
    "Aynada sağ ve sol yer değiştirir; yukarı ve aşağı aynı kalır.");
  q("S1-UZM-012", "uzamsal", 2, "ayna", AYN, ["bayrak.mor.180"], ["bayrak.mor.a.180", "bayrak.mor", "bayrak.mor.180", "bayrak.mor.a"], 0,
    "Baş aşağı bayrak aynada da baş aşağı kalır, ama dalgalanma yönü sağ–sol değiştirir.");
  q("S1-UZM-013", "uzamsal", 3, "dondur", "Şekil saat yönünde çeyrek tur, sonra bir çeyrek tur daha dönerse hangisi olur?", ["el.kirmizi"],
    ["el.kirmizi.90", "el.kirmizi.a.180", "el.kirmizi.270", "el.kirmizi.180"], 3, "İki çeyrek tur, yarım tur eder. Şekil baş aşağı olur ama ters çevrilmez.");
  q("S1-UZM-014", "uzamsal", 3, "dondur", DON, ["bayrak.yesil.a"], ["bayrak.yesil.270", "bayrak.yesil.a.270", "bayrak.yesil.90", "bayrak.yesil"], 1,
    "Sola dalgalanan bayrak döndürülünce de 'sola dalgalanan bayrak' olarak kalır. Diğerleri sağa dalgalanan bayraklar.");

  // ---------- PERŞEMBE · GÖRSEL ZEKÂ + DİKKAT VE HAFIZA ----------
  const GLG = "Bu şeklin gölgesi hangisi?", AYNI = "Üstteki resmin aynısı hangisi?", HAF = "Az önce hangisini gördün?";
  q("S1-GRS-001", "gorsel", 1, "golge", GLG, ["yildiz.sari"], ["kalp.g", "daire.g", "yildiz.g", "elmas.g"], 2, "Yıldızın gölgesi de yıldız biçimindedir.");
  q("S1-GRS-002", "gorsel", 1, "golge", GLG, ["el.mavi"], ["el.g.a", "el.g", "el.g.90", "kare.g"], 1, "Gölge şekille aynı yöne bakar. Ayak sağa uzanıyorsa gölgede de sağa uzanır.");
  q("S1-GRS-003", "gorsel", 1, "golge", GLG, ["daire.kirmizi|kare.mavi"], ["kare.g|daire.g", "daire.g|daire.g", "daire.g|ucgen.g", "daire.g|kare.g"], 3, "Solda daire, sağda kare var. Gölgede de sıra aynıdır.");
  q("S1-GRS-004", "gorsel", 1, "golgeTers", "Bu gölge hangisinin?", ["bayrak.g"], ["bayrak.kirmizi.a", "bayrak.kirmizi.180", "el.kirmizi", "bayrak.kirmizi"], 3, "Gölgedeki bayrak sağa doğru dalgalanıyor ve dik duruyor.");
  q("S1-GRS-005", "gorsel", 1, "aynisi", AYNI, ["kare.mavi~yildiz.sari.kk"], ["kare.mavi~yildiz.sari.kk", "kare.mavi~kalp.sari.kk", "kare.mavi~yildiz.kirmizi.kk", "daire.mavi~yildiz.sari.kk"], 0,
    "Mavi karenin içinde sarı yıldız var. Diğerlerinde ya şekil ya renk değişmiş.");
  q("S1-GRS-006", "gorsel", 2, "golge", GLG, ["yildiz.mor|kalp.pembe|daire.turuncu"], ["yildiz.g|kalp.g|daire.g", "yildiz.g|daire.g|kalp.g", "kalp.g|yildiz.g|daire.g", "yildiz.g|kalp.g|kare.g"], 0,
    "Sıra yıldız, kalp, daire. Gölgede de aynı sırayla olmalı.");
  q("S1-GRS-007", "gorsel", 3, "golge", GLG, ["el.turuncu.90"], ["el.g", "el.g.a.90", "el.g.90", "el.g.270"], 2, "Gölge, şeklin durduğu gibi durur. Şekil yatıyorsa gölgesi de aynı biçimde yatar.");
  q("S1-DKT-001", "dikkat", 1, "aynisi", AYNI, ["daire.kirmizi|kare.mavi|ucgen.yesil"],
    ["daire.kirmizi|ucgen.yesil|kare.mavi", "kare.kirmizi|kare.mavi|ucgen.yesil", "daire.kirmizi|kare.mavi|ucgen.yesil", "daire.kirmizi|kare.mavi|ucgen.sari"], 2, "Sırayla kırmızı daire, mavi kare, yeşil üçgen. Diğerlerinde bir şey değişmiş.");
  q("S1-DKT-002", "dikkat", 1, "say", "Kaç tane yıldız var?", ["yildiz.sari", "daire.mavi", "yildiz.sari", "kare.kirmizi", "kalp.pembe", "yildiz.sari", "daire.mavi", "ucgen.yesil", "yildiz.sari", "kare.kirmizi", "yildiz.sari", "kalp.pembe"],
    ["#4", "#5", "#6", "#3"], 1, "Sarı yıldızlara tek tek bakınca 5 tane olduğunu görürüz.", { k: 4 });
  q("S1-DKT-003", "dikkat", 1, "hafiza", HAF, ["kalp.kirmizi|yildiz.mavi"],
    ["yildiz.mavi|kalp.kirmizi", "kalp.kirmizi|yildiz.mavi", "kalp.mavi|yildiz.kirmizi", "kalp.kirmizi|yildiz.sari"], 1, "Önce kırmızı kalp, sonra mavi yıldız vardı.", { sn: 4 });
  q("S1-DKT-004", "dikkat", 2, "hafiza", HAF, ["daire.yesil|kare.turuncu|ucgen.mor"],
    ["daire.yesil|ucgen.mor|kare.turuncu", "daire.yesil|kare.mor|ucgen.turuncu", "kare.yesil|kare.turuncu|ucgen.mor", "daire.yesil|kare.turuncu|ucgen.mor"], 3, "Yeşil daire, turuncu kare, mor üçgen sırasıyla vardı.", { sn: 5 });
  q("S1-DKT-005", "dikkat", 2, "say", "Kaç tane mavi şekil var?", ["daire.mavi", "kare.kirmizi", "ucgen.mavi", "yildiz.sari", "kalp.mavi", "daire.kirmizi", "kare.mavi", "elmas.yesil", "ucgen.kirmizi"],
    ["#5", "#3", "#6", "#4"], 3, "Mavi olanlar: daire, üçgen, kalp ve kare. Toplam 4 mavi şekil.", { k: 3 });
  q("S1-DKT-006", "dikkat", 3, "aynisi", AYNI, ["ok.mavi|ok.mavi.90|ok.mavi"],
    ["ok.mavi|ok.mavi.90|ok.mavi", "ok.mavi|ok.mavi.270|ok.mavi", "ok.mavi|ok.mavi.90|ok.mavi.180", "ok.mavi.90|ok.mavi.90|ok.mavi"], 0, "Oklar: sağ, aşağı, sağ. Her okun yönüne tek tek bakmak gerekir.");
  q("S1-DKT-007", "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["yildiz.sari|daire.mavi|kalp.kirmizi|kare.yesil"],
    ["daire.mavi", "ucgen.mor", "kalp.kirmizi", "kare.yesil"], 1, "Sarı yıldız, mavi daire, kırmızı kalp ve yeşil kare vardı. Mor üçgen yoktu.", { sn: 6 });

  // ---------- CUMA · 1. HAFTA MİNİ DENEME (karışık, ayrı sorular) ----------
  q("S1-DNM-H01-01", "oruntu", 1, "dizi", SIRA, ["kare.yesil", "kare.yesil", "daire.sari", "kare.yesil", "kare.yesil", "?"], ["kare.yesil", "daire.yesil", "daire.sari", "ucgen.sari"], 2, "İki yeşil kare, bir sarı daire tekrar ediyor.");
  q("S1-DNM-H01-02", "oruntu", 1, "dizi", SIRA, ["elmas.mor", "elmas.mor.k", "elmas.mor", "elmas.mor.k", "?"], ["elmas.mor", "elmas.mor.k", "kare.mor", "elmas.mavi"], 0, "Büyük ve küçük elmas sırayla geliyor. Küçükten sonra büyük gelir.");
  q("S1-DNM-H01-03", "oruntu", 1, "dizi", SIRA, ["zar2.kirmizi", "zar3.kirmizi", "zar4.kirmizi", "zar5.kirmizi", "?"], ["zar4.kirmizi", "zar1.kirmizi", "zar3.kirmizi", "zar6.kirmizi"], 3, "Her adımda bir nokta artıyor. 5'ten sonra 6 nokta.");
  q("S1-DNM-H01-04", "oruntu", 2, "tablo", BOSYER, ["daire.mavi", "daire.mavi.k", "kare.mavi", "?"], ["kare.mavi", "kare.mavi.k", "daire.mavi.k", "kare.kirmizi.k"], 1, "Her satırda önce büyük, sonra küçük şekil var. Alt satır kare: küçük mavi kare.", { k: 2 });
  q("S1-DNM-H01-05", "mantik", 1, "farkli", FARK, [], ["kalp.kirmizi", "kalp.kirmizi", "kalp.kirmizi.180", "kalp.kirmizi"], 2, "Üç kalp dik duruyor, biri ters dönmüş.");
  q("S1-DNM-H01-06", "mantik", 2, "farkli", FARK, [], ["yildiz.mavi|yildiz.mavi|yildiz.mavi", "kare.mavi|kare.mavi|kare.mavi", "daire.mavi|daire.mavi", "ucgen.mavi|ucgen.mavi|ucgen.mavi"], 2, "Üçünde 3 şekil, birinde 2 şekil var.");
  q("S1-DNM-H01-07", "mantik", 1, "benzet", BENZ, ["kare.kirmizi", "kare.mavi", "daire.kirmizi", "?"], ["daire.kirmizi", "daire.mavi", "kare.mavi", "daire.mavi.k"], 1, "Kırmızı kare maviye döndü. Kırmızı daire de mavi olur.");
  q("S1-DNM-H01-08", "uzamsal", 2, "dondur", DON, ["el.kirmizi"], ["el.kirmizi.a", "el.kirmizi.a.90", "el.kirmizi.a.180", "el.kirmizi.180"], 3, "Şekil yarım tur dönmüş. Diğerleri ters çevrilmiş.");
  q("S1-DNM-H01-09", "uzamsal", 1, "ayna", AYN, ["bayrak.mavi"], ["bayrak.mavi.a", "bayrak.mavi.90", "bayrak.mavi", "bayrak.mavi.270"], 0, "Aynada bayrak sola doğru dalgalanır.");
  q("S1-DNM-H01-10", "uzamsal", 1, "parca", PRC, ["yarim.yesil", "yarim.yesil.180"], ["kare.yesil", "ucgen.yesil", "daire.yesil", "elmas.yesil"], 2, "İki yarım daire bir tam daire eder.");
  q("S1-DNM-H01-11", "gorsel", 1, "golge", GLG, ["kalp.kirmizi|yildiz.sari"], ["kalp.g|yildiz.g", "yildiz.g|kalp.g", "kalp.g|kalp.g", "kalp.g|daire.g"], 0, "Solda kalp, sağda yıldız. Gölgede de sıra aynı.");
  q("S1-DNM-H01-12", "gorsel", 2, "golge", GLG, ["bayrak.turuncu.90"], ["bayrak.g", "bayrak.g.270", "bayrak.g.a.90", "bayrak.g.90"], 3, "Gölge, bayrağın durduğu gibi yatar.");
  q("S1-DNM-H01-13", "dikkat", 1, "aynisi", AYNI, ["yildiz.kirmizi|kalp.mavi|daire.sari"],
    ["yildiz.kirmizi|kalp.mavi|daire.kirmizi", "yildiz.kirmizi|kalp.mavi|daire.sari", "kalp.mavi|yildiz.kirmizi|daire.sari", "yildiz.mavi|kalp.mavi|daire.sari"], 1, "Kırmızı yıldız, mavi kalp, sarı daire.");
  q("S1-DNM-H01-14", "dikkat", 1, "say", "Kaç tane kalp var?", ["kalp.pembe", "daire.sari", "kalp.pembe", "yildiz.mavi", "kare.yesil", "kalp.pembe", "ucgen.mor", "daire.sari", "kalp.pembe", "yildiz.mavi", "kare.yesil", "ucgen.mor"],
    ["#3", "#5", "#4", "#6"], 2, "Pembe kalpler 4 tane.", { k: 4 });
  q("S1-DNM-H01-15", "dikkat", 2, "hafiza", HAF, ["ucgen.mavi|yildiz.sari|kare.kirmizi"],
    ["ucgen.mavi|kare.kirmizi|yildiz.sari", "ucgen.mavi|yildiz.sari|kare.kirmizi", "ucgen.sari|yildiz.mavi|kare.kirmizi", "daire.mavi|yildiz.sari|kare.kirmizi"], 1, "Mavi üçgen, sarı yıldız, kırmızı kare vardı.", { sn: 5 });

  PB.SORULAR = (PB.SORULAR || []).concat(S);
  const ids = s => S.filter(x => x.id.startsWith(s)).map(x => x.id);
  PB.PROGRAM_S1 = [{ hafta: 1, ad: "Tanışma", gunler: [
    { id: "h1g1", ad: "Örüntü", b: "oruntu", sorular: ids("S1-ORU-") },
    { id: "h1g2", ad: "Mantık", b: "mantik", sorular: ids("S1-MNT-") },
    { id: "h1g3", ad: "Uzamsal düşünme", b: "uzamsal", sorular: ids("S1-UZM-") },
    { id: "h1g4", ad: "Görsel zekâ + Dikkat", b: "gorsel", sorular: ids("S1-GRS-").concat(ids("S1-DKT-")) },
    { id: "h1g5", ad: "Mini deneme", deneme: "S1-H01" } ] }];
  for (let h = 2; h <= 12; h++) PB.PROGRAM_S1.push({ hafta: h, ad: h <= 4 ? "Tanışma" : h <= 8 ? "Güçlenme" : "Sınav provası", yakinda: true });
  PB.DENEMELER = Object.assign(PB.DENEMELER || {}, {
    "S1-H01": { ad: "1. Hafta Mini Deneme", sinif: 1, sureDk: 15, sorular: ids("S1-DNM-H01-") }
  });
})();
