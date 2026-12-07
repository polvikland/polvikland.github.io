/* Polvikland BİLSEM v003 – 1. sınıf, 4. hafta (07.12.2026): deneme haftası. Pzt–Per 12'şer soru (2 ısınma + 5 orta + 5 ZOR),
   Cuma 1. BÜYÜK DENEME (25 soru, 30 dk, 10 zor). Polvikland'ın ÖZGÜN hazırlık soruları; resmî sınavın kopyası değildir. */
window.PB = window.PB || {};
(function () {
  const S = [];
  const q = (id, b, z, tip, yon, g, o, a, ac, ek) => S.push(Object.assign({ id, b, z, tip, yon, g, o, a, ac }, ek || {}));
  const K = (r, ...m) => ["kare." + r + ".c"].concat(m).join("~");
  const H = (r, ...m) => ["yarikare." + r + ".c"].concat(m).join("~");
  const SIRA = "Sıradaki hangisi?", BOSYER = "Soru işaretinin yerine hangisi gelmeli?";
  const KAT = "Katlanmış kâğıdı kesikli çizgiden açarsak nasıl görünür?", EKS = "Şeklin eksik köşesini hangi parça tamamlar?";
  const FARK = "Farklı olan hangisi?", BENZ = "Birinci çift nasıl değiştiyse, ikinci çift de öyle değişmeli. Soru işaretine hangisi gelir?", GRUP = "Üstteki şekiller bir grup. Bu gruba hangisi girer?";
  const GLG = "Bu şeklin gölgesi hangisi?", AYNI = "Üstteki resmin aynısı hangisi?", HAF = "Az önce hangisini gördün?", AYN = "Şeklin yanına bir ayna koyduk. Aynada nasıl görünür?";

  // ---------- PAZARTESİ · ÖRÜNTÜ ----------
  q("S1-ORU-043", "oruntu", 1, "dizi", SIRA, ["kare.kirmizi", "daire.kirmizi", "kare.kirmizi", "daire.kirmizi", "?"], ["daire.kirmizi", "kare.kirmizi", "kare.mavi", "ucgen.kirmizi"], 1, "Kare, daire sırayla geliyor. Daireden sonra kırmızı kare.");
  q("S1-ORU-044", "oruntu", 1, "dizi", SIRA, ["#5", "#6", "#7", "?"], ["#9", "#7", "#8", "#10"], 2, "Birer artıyor: 5, 6, 7, 8.");
  q("S1-ORU-045", "oruntu", 2, "dizi", SIRA, ["ucgen.sari", "ucgen.sari.90", "ucgen.sari.180", "?"], ["ucgen.sari.270", "ucgen.sari.90", "ucgen.sari", "ucgen.sari.180"], 0,
    "Üçgenin ucu saat yönünde dönüyor: yukarı, sağ, aşağı… sonra sol.");
  q("S1-ORU-046", "oruntu", 2, "dizi", SIRA, ["#9", "#7", "#5", "?"], ["#4", "#2", "#3", "#1"], 2, "İkişer azalıyor: 9, 7, 5, 3.");
  q("S1-ORU-047", "oruntu", 2, "tablo", BOSYER, ["kalp.kirmizi", "kalp.kirmizi.k", "kalp.kirmizi.kk", "yildiz.sari", "yildiz.sari.k", "yildiz.sari.kk", "kare.mavi", "kare.mavi.k", "?"],
    ["kare.mavi.k", "kare.sari.kk", "kare.mavi.c", "kare.mavi.kk"], 3, "Her satırda şekil büyük, orta, küçük oluyor. Son satıra en küçük mavi kare gelir.", { k: 3 });
  q("S1-ORU-048", "oruntu", 2, "dizi", SIRA, [K("yesil", "daire.kirmizi.kk.ul"), K("yesil", "daire.kirmizi.kk.ur"), K("yesil", "daire.kirmizi.kk.ul"), K("yesil", "daire.kirmizi.kk.ur"), "?"],
    [K("yesil", "daire.kirmizi.kk.ur"), K("yesil", "daire.kirmizi.kk.ul"), K("yesil", "daire.kirmizi.kk.dl"), K("yesil", "daire.kirmizi.kk.dr")], 1, "Nokta sol üst ile sağ üst arasında gidip geliyor. Sırada sol üst var.");
  q("S1-ORU-049", "oruntu", 2, "dizi", SIRA, ["el.mor", "el.mor.a", "el.mor", "el.mor.a", "?"], ["el.mor.a", "el.mor.90", "el.mor", "el.mor.180"], 2, "Şekil bir düz, bir ters çevrilmiş geliyor. Sırada düz olanı var.");
  q("S1-ORU-050", "oruntu", 3, "dizi", SIRA, ["zar6.kirmizi", "zar5.mavi", "zar4.kirmizi", "zar3.mavi", "?"], ["zar2.mavi", "zar1.kirmizi", "zar3.kirmizi", "zar2.kirmizi"], 3,
    "Noktalar birer azalıyor, renk kırmızı–mavi diye değişiyor. Sırada 2 kırmızı nokta.");
  q("S1-ORU-051", "oruntu", 3, "tablo", BOSYER, ["#1", "#2", "#3", "#2", "#3", "#5", "#3", "#4", "?"], ["#6", "#7", "#8", "#5"], 1,
    "Her satırda ilk iki sayı toplanınca üçüncüsü çıkıyor: 1 ve 2, 3 eder; 3 ve 4, 7 eder.", { k: 3 });
  q("S1-ORU-052", "oruntu", 3, "dizi", SIRA, ["ok.yesil", "ok.yesil.c", "ok.yesil.90", "ok.yesil.90.c", "ok.yesil.180", "?"], ["ok.yesil.270", "ok.yesil.180", "ok.yesil.180.c", "ok.yesil.270.c"], 2,
    "Her yön önce dolu, sonra boş geliyor; sonra ok çeyrek tur dönüyor. Dolu sola bakan oktan sonra boş sola bakan ok gelir.");
  q("S1-ORU-053", "oruntu", 3, "tablo", "Her satırda ve her sütunda her şekil ve her renk birer kez var. Soru işaretine hangisi gelir?",
    ["daire.kirmizi", "kare.mavi", "ucgen.sari", "kare.sari", "ucgen.kirmizi", "daire.mavi", "ucgen.mavi", "daire.sari", "?"],
    ["kare.mavi", "kare.kirmizi", "daire.kirmizi", "ucgen.kirmizi"], 1, "Son satırda kare eksik; son sütunda da kırmızı eksik. Kırmızı kare gelir.", { k: 3 });
  q("S1-ORU-054", "oruntu", 3, "dizi", SIRA, ["#1", "#10", "#2", "#9", "#3", "#8", "?"], ["#7", "#4", "#5", "#3"], 1,
    "İki dizi iç içe: 1, 2, 3 artıyor; 10, 9, 8 azalıyor. Sıra artan dizide: 4.");

  // ---------- SALI · MANTIK ----------
  q("S1-MNT-043", "mantik", 1, "farkli", FARK, [], ["yildiz.mor", "yildiz.mor", "yildiz.mor", "yildiz.turuncu"], 3, "Üç yıldız mor, biri turuncu.");
  q("S1-MNT-044", "mantik", 1, "benzet", BENZ, ["kare.yesil", "kare.yesil.c", "daire.kirmizi", "?"], ["daire.kirmizi.c", "daire.kirmizi", "daire.kirmizi.k", "kare.kirmizi.c"], 0, "Kare boşaldı. Daire de boşalır.");
  q("S1-MNT-045", "mantik", 2, "grup", GRUP, ["kalp.mavi", "daire.mavi.k", "ok.mavi.180"], ["kalp.kirmizi", "yildiz.mavi", "daire.yesil.k", "ok.sari.180"], 1, "Gruptakilerin hepsi mavi. Mavi yıldız gruba girer.");
  q("S1-MNT-046", "mantik", 2, "farkli", FARK, [], ["zar6.yesil", "zar6.yesil", "zar5.yesil", "zar6.yesil"], 2, "Üç zarda 6 nokta, birinde 5 nokta var.");
  q("S1-MNT-047", "mantik", 2, "benzet", BENZ, ["ok.turuncu", "ok.turuncu.180", "ucgen.mavi", "?"], ["ucgen.mavi.90", "ucgen.mavi", "ucgen.mavi.270", "ucgen.mavi.180"], 3,
    "Ok yarım tur döndü. Üçgen de yarım tur dönünce ucu aşağı bakar.");
  q("S1-MNT-048", "mantik", 2, "benzet", BENZ, ["daire.mavi", "daire.mavi~yildiz.sari.kk", "kare.kirmizi", "?"],
    ["kare.kirmizi~yildiz.sari.kk", "yildiz.sari~kare.kirmizi.kk", "kare.kirmizi", "kare.sari~yildiz.kirmizi.kk"], 0, "Şeklin içine küçük sarı yıldız kondu. Kırmızı karenin içine de sarı yıldız konur.");
  q("S1-MNT-049", "mantik", 2, "farkli", FARK, [], ["daire.yesil.k|daire.yesil.k", "kare.mor.k|kare.mor.k", "ucgen.sari.k|ucgen.sari.k", "yildiz.mavi.k|yildiz.mavi"], 3,
    "Üçünde iki şekil aynı boyda. Birinde yıldızlardan biri büyük.");
  q("S1-MNT-050", "mantik", 3, "benzet", BENZ, ["zar2.mavi|zar3.mavi", "zar5.mavi", "zar1.kirmizi|zar3.kirmizi", "?"], ["zar3.kirmizi", "zar4.kirmizi", "zar5.kirmizi", "zar4.mavi"], 1,
    "İki zarın noktaları toplandı: 2 ve 3, 5 eder. 1 ve 3, 4 eder; renk kırmızı kalır.");
  q("S1-MNT-051", "mantik", 3, "grup", GRUP, ["daire.kirmizi|daire.mavi", "kare.sari|kare.yesil", "kalp.mor|kalp.pembe"],
    ["yildiz.sari|yildiz.sari", "daire.mavi|kare.mavi", "ucgen.mavi|ucgen.kirmizi", "kalp.kirmizi"], 2, "Gruptakilerin hepsinde AYNI şekil, FARKLI renkte iki kez var. Mavi ve kırmızı üçgen uyar.");
  q("S1-MNT-052", "mantik", 3, "farkli", "Üçü aynı bayrağın döndürülmüş hali. Hangisi ters çevrilmiş?", [], ["bayrak.yesil.90", "bayrak.yesil.270", "bayrak.yesil.a", "bayrak.yesil.180"], 2,
    "Döndürünce bayrak hep direğin sağında kalır gibi döner. C'de bayrak aynadaki gibi direğin öbür yanına geçmiş.");
  q("S1-MNT-053", "mantik", 3, "benzet", BENZ, ["daire.kirmizi", "daire.mavi|daire.mavi", "kare.kirmizi", "?"], ["kare.mavi|kare.mavi", "kare.kirmizi|kare.kirmizi", "kare.mavi", "daire.mavi|daire.mavi"], 0,
    "İki şey oldu: renk maviye döndü ve şekil iki tane oldu. Kare de iki mavi kare olur.");
  q("S1-MNT-054", "mantik", 3, "grup", GRUP, ["zar2.yesil", "#2", "kalp.kirmizi|kalp.kirmizi"], ["zar3.yesil", "#4", "daire.mavi", "yildiz.sari|yildiz.sari"], 3,
    "Gruptakilerin hepsi 2'yi gösteriyor. İki sarı yıldız da 2'dir.");

  // ---------- ÇARŞAMBA · UZAMSAL DÜŞÜNME ----------
  q("S1-UZM-043", "uzamsal", 1, "katla", KAT, [H("sari", "kalp.kirmizi.kk.ul")],
    [K("sari", "kalp.kirmizi.kk.ul", "kalp.kirmizi.kk.dl"), K("sari", "kalp.kirmizi.kk.ul", "kalp.kirmizi.kk.ur"), K("sari", "kalp.kirmizi.kk.ul"), K("sari", "kalp.kirmizi.kk.ul", "kalp.kirmizi.kk.dr")], 1,
    "Açılınca kalp aynı hizada sağ üste de yansır.");
  q("S1-UZM-044", "uzamsal", 1, "eksik", EKS, ["kesik.kirmizi"], ["dik.kirmizi.90", "dik.kirmizi", "dik.kirmizi.180", "dik.kirmizi.270"], 2, "Eksik köşe sağ üstte. Köşesi sağ üstte olan parça tamamlar.");
  q("S1-UZM-045", "uzamsal", 2, "dondur", "Ok saat yönünde YARIM tur dönerse hangisi olur?", ["ok.mor"], ["ok.mor.90", "ok.mor.270", "ok.mor", "ok.mor.180"], 3, "Yarım turda sağı gösteren ok solu gösterir.");
  q("S1-UZM-046", "uzamsal", 2, "ayna", AYN, ["bayrak.turuncu"], ["bayrak.turuncu.a", "bayrak.turuncu.180", "bayrak.turuncu.90", "bayrak.turuncu"], 0, "Aynada bayrak direğin sol yanına geçer; yukarıda kalır.");
  q("S1-UZM-047", "uzamsal", 2, "katla", "Bu kâğıt yukarı katlanmış. Kesikli çizgiden açarsak nasıl görünür?", ["yarikare.yesil.c.90~daire.mavi.kk.ur"],
    [K("yesil", "daire.mavi.kk.ur", "daire.mavi.kk.ul"), K("yesil", "daire.mavi.kk.ur", "daire.mavi.kk.dr"), K("yesil", "daire.mavi.kk.ur", "daire.mavi.kk.dl"), K("yesil", "daire.mavi.kk.ur")], 1,
    "Katlama çizgisi yatay. Açılınca nokta tam altına, sağ alta yansır.");
  q("S1-UZM-048", "uzamsal", 2, "parca", "Bu iki parça birleşince hangi şekil olur?", ["dik.yesil.90", "dik.yesil.270"], ["ucgen.yesil", "dik.yesil", "daire.yesil", "kare.yesil"], 3,
    "İki üçgen uzun kenarlarından birleşince kare olur.");
  q("S1-UZM-049", "uzamsal", 2, "dondur", "Kare saat yönünde çeyrek tur dönerse kırmızı nokta nereye gelir?", [K("mavi", "daire.kirmizi.kk.dr")],
    [K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.dr")], 0, "Saat yönünde çeyrek turda sağ alt köşe sol alta gelir.");
  q("S1-UZM-050", "uzamsal", 3, "katla", KAT, [H("mor", "ok.mavi.270.kk.dl")],
    [K("mor", "ok.mavi.270.kk.dl", "ok.mavi.90.kk.dr"), K("mor", "ok.mavi.270.kk.dl", "ok.mavi.270.kk.ur"), K("mor", "ok.mavi.270.kk.dl", "ok.mavi.270.kk.dr"), K("mor", "ok.mavi.270.kk.dl", "ok.mavi.90.kk.ur")], 2,
    "Ok sağ alta yansır. Yukarıyı gösteren ok aynada da yukarıyı gösterir.");
  q("S1-UZM-051", "uzamsal", 3, "dondur", "Bu kare saat yönünde çeyrek tur dönerse hangisi olur?", ["kesik.mavi"], ["kesik.mavi.270", "kesik.mavi.90", "kesik.mavi.180", "kesik.mavi"], 1,
    "Sağ üstteki kesik köşe, saat yönünde çeyrek turda sağ alta gelir.");
  q("S1-UZM-052", "uzamsal", 3, "ayna", AYN, [K("turuncu", "daire.mavi.kk.ul", "ok.kirmizi.kk.dr")],
    [K("turuncu", "daire.mavi.kk.ur", "ok.kirmizi.kk.dl"), K("turuncu", "daire.mavi.kk.ur", "ok.kirmizi.180.kk.dl"), K("turuncu", "daire.mavi.kk.ul", "ok.kirmizi.180.kk.dr"), K("turuncu", "daire.mavi.kk.dl", "ok.kirmizi.180.kk.ur")], 1,
    "Aynada daire sağ üste, ok sol alta geçer; sağı gösteren ok solu gösterir.");
  q("S1-UZM-053", "uzamsal", 3, "dondur", "Bayrak YARIM tur dönerse hangisi olur?", ["bayrak.mavi.a"], ["bayrak.mavi.180", "bayrak.mavi", "bayrak.mavi.a.90", "bayrak.mavi.a.180"], 3,
    "Ters çevrilmiş bayrak dönünce de ters kalır. Yarım turda baş aşağı olur: D.");
  q("S1-UZM-054", "uzamsal", 3, "katla", "Kâğıdı kesikli çizgiden açarsak kaç yıldız görürüz?", [H("kirmizi", "yildiz.sari.kk.ul", "yildiz.sari.kk.dl")], ["#2", "#3", "#4", "#6"], 2,
    "Katlı kâğıtta 2 yıldız var. Açılınca her biri karşıya yansır: 2 ve 2, 4 eder.");

  // ---------- PERŞEMBE · GÖRSEL ZEKÂ + DİKKAT VE HAFIZA ----------
  q("S1-GRS-022", "gorsel", 1, "golge", GLG, ["ok.yesil.90"], ["ok.g", "ok.g.90", "ok.g.270", "kare.g"], 1, "Ok aşağıyı gösteriyor; gölgesi de aşağıyı gösterir.");
  q("S1-DKT-022", "dikkat", 1, "aynisi", AYNI, ["kalp.mavi|daire.sari"], ["daire.sari|kalp.mavi", "kalp.mavi|daire.mavi", "kalp.mavi|daire.sari", "kalp.sari|daire.sari"], 2, "Önce mavi kalp, sonra sarı daire.");
  q("S1-GRS-023", "gorsel", 2, "golge", GLG, ["yarim.kirmizi.270"], ["yarim.g.90", "yarim.g.270", "yarim.g", "daire.g"], 1, "Kubbe sola bakıyor; gölgesi de sola bakar.");
  q("S1-GRS-024", "gorsel", 2, "golgeTers", "Bu gölge hangisinin?", ["bayrak.g.a"], ["bayrak.mor", "bayrak.mor.180", "bayrak.mor.a.180", "bayrak.mor.a"], 3, "Gölgede bayrak direğin solunda ve yukarıda. D de öyle.");
  q("S1-GRS-025", "gorsel", 3, "golge", GLG, ["daire.mavi~kare.sari.k|ucgen.kirmizi.180|kesik.yesil"],
    ["daire.g|ucgen.g.180|kesik.g", "kare.g|ucgen.g.180|kesik.g", "daire.g|ucgen.g|kesik.g", "daire.g|ucgen.g.180|kare.g"], 0,
    "İçteki kare gölgede görünmez: daire. Üçgen ters, karenin köşesi kesik.");
  q("S1-GRS-026", "gorsel", 3, "aynisi", AYNI, ["dik.mor|dik.mor.90|dik.mor.180|dik.mor.270"],
    ["dik.mor|dik.mor.90|dik.mor.270|dik.mor.180", "dik.mor.90|dik.mor|dik.mor.180|dik.mor.270", "dik.mor|dik.mor.90|dik.mor.180|dik.mor.270", "dik.mor|dik.mor.180|dik.mor.180|dik.mor.270"], 2,
    "Dik köşeler sırayla sol alt, sol üst, sağ üst, sağ alt. Her parçayı tek tek karşılaştır.");
  q("S1-GRS-027", "gorsel", 3, "golgeTers", "Bu gölge hangisinin?", ["dik.g.270|ok.g.180"],
    ["dik.sari.270|ok.mavi.180", "dik.sari.90|ok.mavi.180", "dik.sari.270|ok.mavi", "ok.mavi.180|dik.sari.270"], 0, "Önce dik köşesi sağ altta olan üçgen, sonra solu gösteren ok.");
  q("S1-DKT-023", "dikkat", 2, "say", "Kaç tane içi BOŞ kalp var?", ["kalp.kirmizi.c", "kalp.kirmizi", "daire.kirmizi.c", "kalp.kirmizi.c", "kalp.kirmizi", "kalp.kirmizi.c", "yildiz.kirmizi.c", "kalp.kirmizi",
      "kalp.kirmizi.c", "kalp.kirmizi", "daire.kirmizi.c", "kalp.kirmizi"], ["#4", "#5", "#3", "#6"], 0, "Hem kalp hem içi boş olanlar 4 tane.", { k: 4 });
  q("S1-DKT-024", "dikkat", 2, "hafiza", HAF, ["ucgen.kirmizi.180|kare.mavi|ok.yesil"],
    ["ucgen.kirmizi|kare.mavi|ok.yesil", "ucgen.kirmizi.180|kare.mavi|ok.yesil.180", "ucgen.kirmizi.180|kare.mavi|ok.yesil", "ucgen.kirmizi.180|kare.yesil|ok.yesil"], 2,
    "Ters kırmızı üçgen, mavi kare, sağı gösteren yeşil ok vardı.", { sn: 5 });
  q("S1-DKT-025", "dikkat", 3, "say", "Kaç tane hem MAVİ hem KÜÇÜK şekil var?", ["daire.mavi.k", "daire.mavi", "kare.mavi.k", "kare.kirmizi.k", "yildiz.mavi", "yildiz.mavi.k", "kalp.kirmizi.k", "kalp.mavi.k",
      "ucgen.mavi", "daire.kirmizi.k", "ucgen.mavi.k", "kare.mavi", "daire.mavi.k", "yildiz.kirmizi.k", "kalp.mavi", "kare.mavi.k"], ["#6", "#7", "#8", "#5"], 1,
    "İki şeye birden bakıyoruz: mavi VE küçük. 7 tane var.", { k: 4 });
  q("S1-DKT-026", "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["zar5.mavi|kesik.kirmizi|yarim.yesil.90|ok.mor.270|kalp.sari"],
    ["yarim.yesil.90", "kalp.sari", "ok.mor.270", "zar6.mavi"], 3, "Zar vardı ama 5 noktalıydı. 6 noktalı zar yoktu.", { sn: 6 });
  q("S1-DKT-027", "dikkat", 3, "hafiza", "Az önce hangisini gördün? Yönlere ve köşelere dikkat!", [K("yesil", "yildiz.sari.kk.ul", "ok.kirmizi.90.kk.ur", "daire.mavi.kk.dr")],
    [K("yesil", "yildiz.sari.kk.ul", "ok.kirmizi.kk.ur", "daire.mavi.kk.dr"), K("yesil", "yildiz.sari.kk.ul", "ok.kirmizi.90.kk.ur", "daire.mavi.kk.dl"),
     K("yesil", "yildiz.sari.kk.ul", "ok.kirmizi.90.kk.ur", "daire.mavi.kk.dr"), K("yesil", "daire.mavi.kk.ul", "ok.kirmizi.90.kk.ur", "yildiz.sari.kk.dr")], 2,
    "Yıldız sol üstte, aşağıyı gösteren ok sağ üstte, daire sağ alttaydı.", { sn: 6 });

  // ---------- CUMA · 1. BÜYÜK DENEME (25 soru, 30 dk) ----------
  const D = n => "S1-DNM-B01-" + String(n).padStart(2, "0");
  q(D(1), "oruntu", 1, "dizi", SIRA, ["ucgen.mavi", "ucgen.kirmizi", "ucgen.mavi", "ucgen.kirmizi", "?"], ["ucgen.kirmizi", "ucgen.mavi", "kare.mavi", "ucgen.mavi.180"], 1, "Mavi, kırmızı sırayla geliyor.");
  q(D(2), "oruntu", 2, "dizi", SIRA, ["#4", "#6", "#8", "?"], ["#9", "#12", "#11", "#10"], 3, "İkişer artıyor: 4, 6, 8, 10.");
  q(D(3), "oruntu", 2, "dizi", SIRA, [K("mor", "daire.kirmizi.kk.ul"), K("mor", "daire.kirmizi.kk.ur"), K("mor", "daire.kirmizi.kk.dr"), "?"],
    [K("mor", "daire.kirmizi.kk.dl"), K("mor", "daire.kirmizi.kk.ul"), K("mor", "daire.kirmizi.kk.ur"), K("mor", "daire.kirmizi.kk.dr")], 0, "Nokta saat yönünde dolaşıyor: sağ alttan sonra sol alt.");
  q(D(4), "oruntu", 3, "tablo", BOSYER, ["#1", "#3", "#4", "#2", "#2", "#4", "#3", "#2", "?"], ["#6", "#5", "#4", "#1"], 1, "Her satırda ilk iki sayı toplanınca üçüncüsü çıkıyor: 3 ve 2, 5 eder.", { k: 3 });
  q(D(5), "oruntu", 3, "dizi", SIRA, ["ok.turuncu.270", "ok.turuncu.k", "ok.turuncu.90", "ok.turuncu.180.k", "?"], ["ok.turuncu.270.k", "ok.turuncu", "ok.turuncu.270", "ok.turuncu.180"], 2,
    "Ok saat yönünde dönüyor ve bir büyük, bir küçük geliyor. Sırada büyük, yukarıyı gösteren ok var.");
  q(D(6), "mantik", 1, "farkli", FARK, [], ["elmas.yesil", "elmas.yesil", "elmas.mavi", "elmas.yesil"], 2, "Üç elmas yeşil, biri mavi.");
  q(D(7), "mantik", 2, "benzet", BENZ, ["kalp.pembe", "kalp.pembe.k", "kare.turuncu.c", "?"], ["kare.turuncu.c.k", "kare.turuncu.k", "kare.turuncu.c", "kare.pembe.c.k"], 0, "Şekil küçüldü. Boş kare de küçülür; boş kalır.");
  q(D(8), "mantik", 2, "grup", GRUP, ["ucgen.mavi.c", "ucgen.kirmizi", "ucgen.sari.k"], ["kare.mavi.c", "daire.kirmizi", "yildiz.sari.k", "ucgen.yesil.180"], 3, "Gruptakilerin hepsi üçgen. Ters yeşil üçgen de üçgendir.");
  q(D(9), "mantik", 3, "farkli", "Üçü aynı şeklin döndürülmüş hali. Hangisi ters çevrilmiş?", [], ["el.kirmizi.90", "el.kirmizi.180", "el.kirmizi.a.90", "el.kirmizi.270"], 2,
    "C aynadaki gibi ters çevrilmiş; döndürerek ötekilere benzetilemez.");
  q(D(10), "mantik", 3, "grup", GRUP, [K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dr"), K("yesil", "daire.kirmizi.kk.ur", "daire.kirmizi.kk.dl"), K("mor", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur")],
    [K("sari", "daire.kirmizi.kk.ul"), K("turuncu", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur", "daire.kirmizi.kk.dr"), "kare.mavi.c"], 1,
    "Gruptaki karelerin hepsinde 2 nokta var; yerleri önemli değil. B'de de 2 nokta var.");
  q(D(11), "uzamsal", 1, "ayna", AYN, ["ok.mavi.180"], ["ok.mavi.180", "ok.mavi", "ok.mavi.90", "ok.mavi.270"], 1, "Solu gösteren ok aynada sağı gösterir.");
  q(D(12), "uzamsal", 2, "katla", KAT, [H("yesil", "yildiz.sari.kk.dl")],
    [K("yesil", "yildiz.sari.kk.dl", "yildiz.sari.kk.ul"), K("yesil", "yildiz.sari.kk.dl"), K("yesil", "yildiz.sari.kk.dl", "yildiz.sari.kk.ur"), K("yesil", "yildiz.sari.kk.dl", "yildiz.sari.kk.dr")], 3,
    "Yıldız aynı hizada, sağ alta yansır.");
  q(D(13), "uzamsal", 2, "eksik", EKS, ["kesik.sari.270"], ["dik.sari.180", "dik.sari", "dik.sari.90", "dik.sari.270"], 2, "Eksik köşe sol üstte. Köşesi sol üstte olan parça tamamlar.");
  q(D(14), "uzamsal", 3, "dondur", "Kare saat yönünde çeyrek tur dönerse hangisi olur?", [K("mavi", "daire.kirmizi.kk.ul", "kare.yesil.kk.dr")],
    [K("mavi", "daire.kirmizi.kk.ur", "kare.yesil.kk.dl"), K("mavi", "daire.kirmizi.kk.dl", "kare.yesil.kk.ur"), K("mavi", "daire.kirmizi.kk.dr", "kare.yesil.kk.ul"), K("mavi", "daire.kirmizi.kk.ur", "kare.yesil.kk.dr")], 0,
    "Her işaret saat yönünde bir köşe ilerler: daire sağ üste, kare sol alta.");
  q(D(15), "uzamsal", 3, "katla", "Bu kâğıt yukarı katlanmış. Kesikli çizgiden açarsak nasıl görünür?", ["yarikare.kirmizi.c.90~daire.mavi.kk.ul~kare.yesil.kk.ur"],
    [K("kirmizi", "daire.mavi.kk.ul", "daire.mavi.kk.ur", "kare.yesil.kk.dl", "kare.yesil.kk.dr"), K("kirmizi", "daire.mavi.kk.ul", "kare.yesil.kk.ur", "kare.yesil.kk.dl", "daire.mavi.kk.dr"),
     K("kirmizi", "daire.mavi.kk.ul", "daire.mavi.kk.dl", "kare.yesil.kk.ur", "kare.yesil.kk.dr"), K("kirmizi", "daire.mavi.kk.ul", "kare.yesil.kk.ur")], 2,
    "Katlama çizgisi yatay: daire tam altına, kare de tam altına yansır.");
  q(D(16), "gorsel", 1, "golge", GLG, ["kare.pembe"], ["kare.g", "daire.g", "ucgen.g", "kare.g.c"], 0, "Karenin gölgesi dolu bir karedir.");
  q(D(17), "gorsel", 2, "golge", GLG, ["ucgen.turuncu.90"], ["ucgen.g.270", "ucgen.g", "ucgen.g.90", "ucgen.g.180"], 2, "Üçgenin ucu sağı gösteriyor; gölgesi de.");
  q(D(18), "gorsel", 2, "golgeTers", "Bu gölge hangisinin?", ["el.g.180"], ["el.yesil.a.180", "el.yesil.180", "el.yesil", "el.yesil.90"], 1, "Gölge şeklin durduğu gibidir: B.");
  q(D(19), "gorsel", 3, "golge", GLG, ["kalp.mor~yildiz.sari.kk|dik.mavi.90"], ["yildiz.g|dik.g.90", "kalp.g|dik.g", "dik.g.90|kalp.g", "kalp.g|dik.g.90"], 3,
    "Yıldız kalbin içinde, gölgede görünmez. Sonra dik köşesi sol üstte olan üçgen.");
  q(D(20), "gorsel", 3, "aynisi", AYNI, [K("turuncu", "kalp.kirmizi.kk.ul", "daire.mavi.kk.dl", "yildiz.sari.kk.dr")],
    [K("turuncu", "kalp.kirmizi.kk.ul", "daire.mavi.kk.dl", "yildiz.sari.kk.dr"), K("turuncu", "kalp.kirmizi.kk.ul", "yildiz.sari.kk.dl", "daire.mavi.kk.dr"),
     K("turuncu", "kalp.kirmizi.kk.ur", "daire.mavi.kk.dl", "yildiz.sari.kk.dr"), K("turuncu", "kalp.kirmizi.kk.ul", "daire.mavi.kk.dl", "yildiz.sari.kk.ur")], 0,
    "Kalp sol üstte, daire sol altta, yıldız sağ altta.");
  q(D(21), "dikkat", 1, "aynisi", AYNI, ["zar4.kirmizi|zar2.mavi"], ["zar2.mavi|zar4.kirmizi", "zar4.kirmizi|zar3.mavi", "zar4.mavi|zar2.kirmizi", "zar4.kirmizi|zar2.mavi"], 3, "4 kırmızı nokta, sonra 2 mavi nokta.");
  q(D(22), "dikkat", 2, "say", "Kaç tane SOLU gösteren ok var?", ["ok.yesil.180", "ok.yesil", "ok.yesil.180", "ok.yesil.270", "ok.yesil", "ok.yesil.180", "ok.yesil.90", "ok.yesil.180",
      "ok.yesil", "ok.yesil.270", "ok.yesil.180", "ok.yesil"], ["#4", "#6", "#5", "#3"], 2, "Solu gösteren 5 ok var.", { k: 4 });
  q(D(23), "dikkat", 2, "hafiza", HAF, ["kalp.sari|ucgen.mavi.180|kare.kirmizi"],
    ["kalp.sari|ucgen.mavi|kare.kirmizi", "kalp.sari|ucgen.mavi.180|kare.kirmizi", "kalp.kirmizi|ucgen.mavi.180|kare.sari", "kalp.sari|kare.kirmizi|ucgen.mavi.180"], 1,
    "Sarı kalp, ters mavi üçgen, kırmızı kare vardı.", { sn: 5 });
  q(D(24), "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["daire.mavi.k|yildiz.kirmizi|kesik.mor|zar2.yesil|ok.sari.90"], ["yildiz.kirmizi", "daire.mavi.k", "zar2.yesil", "ok.sari.270"], 3,
    "Sarı ok vardı ama aşağıyı gösteriyordu. Yukarıyı gösteren ok yoktu.", { sn: 6 });
  q(D(25), "dikkat", 3, "say", "Kaç tane köşesi KESİK kare var?", ["kesik.mavi", "kare.mavi", "kesik.mavi.90", "kare.mavi", "kesik.mavi.180", "dik.mavi", "kare.mavi", "kesik.mavi.270",
      "kare.mavi", "kesik.mavi", "dik.mavi.180", "kare.mavi", "kesik.mavi.90", "kare.mavi", "dik.mavi.90", "kesik.mavi"], ["#6", "#7", "#8", "#5"], 1,
    "Köşesi kesik kareler 7 tane. Tam kareler ve üçgenler sayılmaz.", { k: 4 });

  PB.SORULAR = (PB.SORULAR || []).concat(S);
  const ids = s => S.filter(x => x.id.startsWith(s)).map(x => x.id);
  PB.PROGRAM_S1[3] = { hafta: 4, ad: "Tanışma · 1. büyük deneme", gunler: [
    { id: "h4g1", ad: "Örüntü", b: "oruntu", sorular: ids("S1-ORU-") },
    { id: "h4g2", ad: "Mantık", b: "mantik", sorular: ids("S1-MNT-") },
    { id: "h4g3", ad: "Uzamsal düşünme", b: "uzamsal", sorular: ids("S1-UZM-") },
    { id: "h4g4", ad: "Görsel zekâ + Dikkat", b: "gorsel", sorular: ["S1-GRS-022", "S1-DKT-022"].concat(ids("S1-GRS-").filter(x => x !== "S1-GRS-022"), ids("S1-DKT-").filter(x => x !== "S1-DKT-022")) },
    { id: "h4g5", ad: "1. Büyük Deneme", deneme: "S1-B01" } ] };
  PB.DENEMELER["S1-B01"] = { ad: "1. Büyük Deneme (1. ay)", sinif: 1, sureDk: 30, buyuk: true, sorular: ids("S1-DNM-B01-") };
})();
