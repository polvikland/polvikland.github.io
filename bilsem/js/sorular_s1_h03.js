/* Polvikland BİLSEM v003 – 1. sınıf, 3. hafta (07.12.2026). Her gün 2 ısınma + 6 orta + 6 ZOR.
   Polvikland'ın ÖZGÜN soruları; resmî sınavdan alınmamıştır. Yeni: sayı örüntüleri (#), üst üste koyma tabloları,
   kâğıt katlama (yarikare = katlanmış kâğıt, kesikli çizgi = katlama yeri), eksik köşe (kesik + dik parça). */
window.PB = window.PB || {};
(function () {
  const S = [];
  const q = (id, b, z, tip, yon, g, o, a, ac, ek) => S.push(Object.assign({ id, b, z, tip, yon, g, o, a, ac }, ek || {}));
  const K = (r, ...m) => ["kare." + r + ".c"].concat(m).join("~");      // açık kâğıt / çerçeve kare
  const H = (r, ...m) => ["yarikare." + r + ".c"].concat(m).join("~");  // katlanmış kâğıt (sol yarı)
  const SIRA = "Sıradaki hangisi?", BOSYER = "Soru işaretinin yerine hangisi gelmeli?";
  const KAT = "Katlanmış kâğıdı kesikli çizgiden açarsak nasıl görünür?", EKS = "Şeklin eksik köşesini hangi parça tamamlar?";

  // ---------- PAZARTESİ · ÖRÜNTÜ ----------
  q("S1-ORU-029", "oruntu", 1, "dizi", SIRA, ["#1", "#2", "#3", "#4", "?"], ["#6", "#5", "#4", "#3"], 1, "Sayılar birer birer artıyor: 4'ten sonra 5 gelir.");
  q("S1-ORU-030", "oruntu", 1, "dizi", SIRA, ["daire.mavi", "daire.mavi.k", "daire.mavi.kk", "daire.mavi", "daire.mavi.k", "?"],
    ["daire.mavi", "daire.mavi.k", "daire.mavi.kk", "daire.mavi.c"], 2, "Büyük, orta, küçük diye tekrar ediyor. Ortadan sonra küçük daire gelir.");
  q("S1-ORU-031", "oruntu", 2, "dizi", SIRA, ["#2", "#4", "#6", "?"], ["#7", "#9", "#10", "#8"], 3, "Sayılar ikişer ikişer artıyor: 2, 4, 6, 8.");
  q("S1-ORU-032", "oruntu", 2, "dizi", SIRA, ["yarim.turuncu", "yarim.turuncu.90", "yarim.turuncu.180", "?"],
    ["yarim.turuncu.270", "yarim.turuncu", "yarim.turuncu.90", "yarim.turuncu.180"], 0, "Yarım daire her adımda saat yönünde çeyrek tur dönüyor: üst, sağ, alt… sonra sol.");
  q("S1-ORU-033", "oruntu", 2, "tablo", "Her satırda ilk iki şekil üst üste konunca üçüncüsü oluyor. Soru işaretine hangisi gelir?",
    ["daire.mavi.c", "yildiz.sari.kk", "daire.mavi.c~yildiz.sari.kk", "kare.yesil.c", "kalp.kirmizi.kk", "kare.yesil.c~kalp.kirmizi.kk", "ucgen.mor.c", "daire.turuncu.kk", "?"],
    ["ucgen.mor.c", "ucgen.mor.c~daire.turuncu.kk", "daire.turuncu.c~ucgen.mor.kk", "ucgen.turuncu.c~daire.mor.kk"], 1, "Mor üçgenin içine küçük turuncu daire konur.", { k: 3 });
  q("S1-ORU-034", "oruntu", 2, "dizi", SIRA, ["#10", "#8", "#6", "#4", "?"], ["#3", "#2", "#1", "#5"], 1, "Sayılar ikişer ikişer azalıyor: 10, 8, 6, 4, 2.");
  q("S1-ORU-035", "oruntu", 2, "dizi", SIRA, ["kalp.pembe", "kalp.pembe.c", "kalp.pembe.c", "kalp.pembe", "kalp.pembe.c", "kalp.pembe.c", "?"],
    ["kalp.pembe.c", "kalp.pembe.k", "kalp.pembe", "kalp.kirmizi"], 2, "Bir dolu, iki boş kalp tekrar ediyor. İki boştan sonra dolu pembe kalp gelir.");
  q("S1-ORU-036", "oruntu", 3, "dizi", SIRA, ["ok.mavi", "ok.mavi.90", "ok.mavi.90", "ok.mavi.180", "ok.mavi.180", "ok.mavi.180", "?"],
    ["ok.mavi.180", "ok.mavi", "ok.mavi.90", "ok.mavi.270"], 3, "Ok saat yönünde dönüyor ve her yön bir fazla tekrar ediyor: 1 sağ, 2 aşağı, 3 sol… Sırada yukarıyı gösteren ok başlar.");
  q("S1-ORU-037", "oruntu", 3, "tablo", BOSYER, ["#1", "#2", "#3", "#2", "#4", "#6", "#3", "#6", "?"], ["#8", "#9", "#7", "#12"], 1,
    "1. satır birer, 2. satır ikişer, 3. satır üçer artıyor: 3, 6, 9.", { k: 3 });
  q("S1-ORU-038", "oruntu", 3, "dizi", SIRA, ["zar1.mavi", "zar2.kirmizi", "zar3.mavi", "zar4.kirmizi", "?"],
    ["zar5.kirmizi", "zar4.mavi", "zar6.mavi", "zar5.mavi"], 3, "Noktalar birer artıyor, renk mavi–kırmızı diye değişiyor. Sırada 5 mavi nokta var.");
  q("S1-ORU-039", "oruntu", 3, "tablo", "Her satırda ilk iki kare üst üste konunca üçüncüsü oluyor. Soru işaretine hangisi gelir?",
    [K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur"),
     K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dl"),
     K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.dl"), "?"],
    [K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr")], 2,
    "Sağ alttaki nokta ile sol alttaki nokta birleşir: iki alt köşede nokta olur.", { k: 3 });
  q("S1-ORU-040", "oruntu", 3, "dizi", SIRA, ["ucgen.yesil", "kare.yesil", "daire.yesil", "ucgen.mavi", "kare.mavi", "?"],
    ["daire.yesil", "ucgen.mavi", "daire.mavi", "kare.mavi"], 2, "Şekiller üçgen, kare, daire diye dönüyor; her üç şekilde bir renk değişiyor. Mavi grubun sonuncusu mavi daire.");
  q("S1-ORU-041", "oruntu", 3, "dizi", SIRA, ["#1", "#2", "#4", "#7", "?"], ["#11", "#9", "#10", "#12"], 0,
    "Artış her seferinde büyüyor: 1 ekle, 2 ekle, 3 ekle… Şimdi 4 eklenir: 7 ve 4, 11 eder.");
  q("S1-ORU-042", "oruntu", 2, "dizi", SIRA, ["yildiz.sari", "yildiz.sari|yildiz.sari", "kalp.kirmizi", "kalp.kirmizi|kalp.kirmizi", "daire.mavi", "?"],
    ["daire.mavi", "daire.mavi|daire.mavi|daire.mavi", "kalp.kirmizi|kalp.kirmizi", "daire.mavi|daire.mavi"], 3, "Her şekil önce bir, sonra iki tane geliyor. Bir mavi daireden sonra iki mavi daire gelir.");

  // ---------- SALI · MANTIK ----------
  const FARK = "Farklı olan hangisi?", BENZ = "Birinci çift nasıl değiştiyse, ikinci çift de öyle değişmeli. Soru işaretine hangisi gelir?", GRUP = "Üstteki şekiller bir grup. Bu gruba hangisi girer?";
  q("S1-MNT-029", "mantik", 1, "farkli", FARK, [], ["kare.yesil", "kare.yesil", "kare.yesil.c", "kare.yesil"], 2, "Üç karenin içi dolu, birinin içi boş.");
  q("S1-MNT-030", "mantik", 1, "benzet", BENZ, ["daire.mavi", "daire.mavi.k", "yildiz.sari", "?"], ["yildiz.sari", "yildiz.sari.k", "yildiz.sari.c", "daire.sari.k"], 1, "Daire küçüldü. Yıldız da küçülür.");
  q("S1-MNT-031", "mantik", 2, "benzet", BENZ, ["#2", "#3", "#5", "?"], ["#6", "#4", "#7", "#5"], 0, "2'ye 1 eklenince 3 oldu. 5'e 1 eklenince 6 olur.");
  q("S1-MNT-032", "mantik", 2, "farkli", "Üçü aynı sayıyı gösteriyor. Farklı olan hangisi?", [], ["#4", "zar4.kirmizi", "kare.mavi|kare.mavi|kare.mavi|kare.mavi", "zar5.kirmizi"], 3,
    "Rakam 4, zarda 4 nokta, 4 kare: üçü 4'ü gösteriyor. Diğer zarda 5 nokta var.");
  q("S1-MNT-033", "mantik", 2, "grup", GRUP, ["yildiz.sari.k", "kalp.kirmizi.k", "daire.mavi.k"], ["kare.yesil", "ucgen.mor.k", "yildiz.sari", "daire.mavi.c"], 1,
    "Gruptakilerin hepsi küçük. Şıklarda küçük olan mor üçgen.");
  q("S1-MNT-034", "mantik", 2, "benzet", "Kırmızı nokta karşı köşeye gidiyor. Soru işaretine hangisi gelir?", [K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ur"), "?"],
    [K("mavi", "daire.kirmizi.kk.dr"), K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ur")], 2,
    "Sol üstten sağ alta, yani tam karşıya gitti. Sağ üstün karşısı sol alttır.");
  q("S1-MNT-035", "mantik", 2, "farkli", "Üçü aynı yöne bakıyor. Farklı olan hangisi?", [], ["ok.kirmizi.90", "ucgen.kirmizi.180", "ok.kirmizi.90.k", "ok.kirmizi.270"], 3,
    "İki ok ve ters üçgen aşağıyı gösteriyor. Bir ok yukarıyı gösteriyor.");
  q("S1-MNT-036", "mantik", 2, "benzet", BENZ, ["daire.kirmizi|kare.mavi", "kare.mavi|daire.kirmizi", "yildiz.sari|kalp.yesil", "?"],
    ["yildiz.sari|kalp.yesil", "kalp.yesil|yildiz.sari", "kalp.sari|yildiz.yesil", "yildiz.yesil|kalp.sari"], 1, "İki şekil yer değiştirdi; renkleri kendileriyle gitti. Yeşil kalp başa, sarı yıldız sona geçer.");
  q("S1-MNT-037", "mantik", 3, "benzet", BENZ, ["ucgen.mavi", "ucgen.mavi.180.c", "kalp.kirmizi", "?"],
    ["kalp.kirmizi.c", "kalp.kirmizi.180", "kalp.kirmizi.180.c", "kalp.mavi.180.c"], 2, "İki şey birden oldu: şekil ters döndü ve içi boşaldı. Kalp de ters döner ve içi boşalır; rengi kırmızı kalır.");
  q("S1-MNT-038", "mantik", 3, "farkli", "Ortadan katlayınca üçünün iki yarısı tam üst üste gelir. Hangisi GELMEZ?", [], ["kalp.pembe", "yildiz.sari", "el.mavi", "daire.yesil"], 2,
    "Kalp, yıldız ve daire ortadan katlanınca iki yarısı birbirinin aynısıdır. L şeklinin yarıları aynı değil.");
  q("S1-MNT-039", "mantik", 3, "grup", GRUP, ["kare.kirmizi~daire.sari.kk", "daire.mavi~yildiz.sari.kk", "kalp.yesil~kare.sari.kk"],
    ["yildiz.mor~daire.sari.kk", "kare.kirmizi~daire.mavi.kk", "daire.sari", "kalp.yesil.c"], 0, "Gruptakilerin hepsinin içinde küçük SARI bir şekil var. Mor yıldızın içinde de sarı daire var.");
  q("S1-MNT-040", "mantik", 3, "benzet", BENZ, ["kare.mavi|kare.mavi", "zar2.mavi", "kalp.kirmizi|kalp.kirmizi|kalp.kirmizi", "?"],
    ["zar3.mavi", "zar3.kirmizi", "zar2.kirmizi", "kalp.kirmizi|kalp.kirmizi"], 1, "2 mavi kare, 2 mavi noktalı zar oldu. 3 kırmızı kalp de 3 kırmızı noktalı zar olur.");
  q("S1-MNT-041", "mantik", 3, "grup", GRUP, ["ok.yesil.270", "ucgen.mavi", "ok.kirmizi.270.k"], ["ok.mor.90", "ucgen.sari.180", "ucgen.turuncu", "ok.mavi"], 2,
    "Gruptakilerin hepsi YUKARIYI gösteriyor. Şıklarda yukarıyı gösteren turuncu üçgen.");
  q("S1-MNT-042", "mantik", 3, "farkli", FARK, [], ["kalp.kirmizi|kalp.kirmizi", "yildiz.mavi|yildiz.mavi", "daire.sari|daire.sari", "kare.yesil|kare.mavi"], 3,
    "Üçünde iki şekil hem aynı biçim hem aynı renk. Birinde kareler farklı renkte.");

  // ---------- ÇARŞAMBA · UZAMSAL DÜŞÜNME (katlama + eksik parça) ----------
  q("S1-UZM-029", "uzamsal", 1, "eksik", EKS, ["kesik.mavi"], ["dik.mavi", "dik.mavi.180", "kare.mavi.k", "daire.mavi.k"], 1, "Eksik köşe sağ üstte. Köşesi sağ üstte olan üçgen parça onu tamamlar.");
  q("S1-UZM-030", "uzamsal", 1, "katla", KAT, [H("mavi", "daire.kirmizi.kk.ul")],
    [K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur"), K("mavi", "daire.kirmizi.kk.ul"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dl"), K("mavi", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dr")], 0,
    "Kâğıt açılınca nokta katlama çizgisinin öbür yanında da görünür: sol üstte ve sağ üstte.");
  q("S1-UZM-031", "uzamsal", 2, "katla", KAT, [H("yesil", "daire.kirmizi.kk.dl")],
    [K("yesil", "daire.kirmizi.kk.dl"), K("yesil", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.ul"), K("yesil", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.ur"), K("yesil", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr")], 3,
    "Nokta sol altta. Açılınca aynı yükseklikte, sağ altta da görünür.");
  q("S1-UZM-032", "uzamsal", 2, "eksik", EKS, ["kesik.turuncu.90"], ["dik.turuncu.90", "dik.turuncu.180", "dik.turuncu.270", "dik.turuncu"], 2, "Eksik köşe sağ altta. Köşesi sağ altta olan üçgen parça tamamlar.");
  q("S1-UZM-033", "uzamsal", 2, "dondur", "Yarım daire saat yönünde çeyrek tur dönerse hangisi olur?", ["yarim.mor"], ["yarim.mor.270", "yarim.mor.90", "yarim.mor.180", "yarim.mor"], 1,
    "Yukarı bakan kubbe saat yönünde çeyrek tur dönünce sağa bakar.");
  q("S1-UZM-034", "uzamsal", 2, "ayna", "Şeklin yanına bir ayna koyduk. Aynada nasıl görünür?", ["dik.kirmizi"], ["dik.kirmizi", "dik.kirmizi.90", "dik.kirmizi.180", "dik.kirmizi.a"], 3,
    "Dik köşe sol altta. Aynada sağ ile sol yer değiştirir, dik köşe sağ alta geçer.");
  q("S1-UZM-035", "uzamsal", 2, "parca", "Bu iki parça birleşince hangi şekil olur?", ["dik.mavi", "dik.mavi.180"], ["ucgen.mavi", "kare.mavi", "elmas.mavi", "dik.mavi"], 1,
    "İki üçgen uzun kenarlarından birleşince kare olur.");
  q("S1-UZM-036", "uzamsal", 3, "katla", "Bu kâğıt yukarı katlanmış. Kesikli çizgiden açarsak nasıl görünür?", ["yarikare.mor.c.90~yildiz.sari.kk.ul~daire.kirmizi.kk.ur"],
    [K("mor", "yildiz.sari.kk.ul", "yildiz.sari.kk.ur", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr"), K("mor", "yildiz.sari.kk.ul", "yildiz.sari.kk.dl", "daire.kirmizi.kk.ur", "daire.kirmizi.kk.dr"),
     K("mor", "yildiz.sari.kk.ul", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dr", "daire.kirmizi.kk.dl"), K("mor", "yildiz.sari.kk.ul", "daire.kirmizi.kk.ur")], 1,
    "Katlama çizgisi yatay. Açılınca yıldız aşağıya, sol alta; daire de sağ alta yansır.");
  q("S1-UZM-037", "uzamsal", 3, "katla", KAT, [H("turuncu", "daire.mavi.kk.ul", "kare.yesil.kk.dl")],
    [K("turuncu", "daire.mavi.kk.ul", "daire.mavi.kk.ur", "kare.yesil.kk.dl", "kare.yesil.kk.dr"), K("turuncu", "daire.mavi.kk.ul", "kare.yesil.kk.dl", "daire.mavi.kk.dr", "kare.yesil.kk.ur"),
     K("turuncu", "daire.mavi.kk.ul", "daire.mavi.kk.dl", "kare.yesil.kk.ur", "kare.yesil.kk.dr"), K("turuncu", "daire.mavi.kk.ul", "kare.yesil.kk.dl")], 0,
    "Her şekil kendi hizasında karşıya yansır: daireler üstte, kareler altta.");
  q("S1-UZM-038", "uzamsal", 2, "eksik", EKS, ["kesik.yesil.180"], ["dik.yesil.90", "dik.yesil.270", "dik.yesil.180", "dik.yesil"], 3, "Eksik köşe sol altta. Köşesi sol altta olan üçgen parça tamamlar.");
  q("S1-UZM-039", "uzamsal", 3, "dondur", "Kare saat yönünde çeyrek tur dönerse hangisi olur?", [K("sari", "daire.kirmizi.kk.ul", "kare.mavi.kk.ur", "yildiz.yesil.kk.dr")],
    [K("sari", "daire.kirmizi.kk.dl", "kare.mavi.kk.ul", "yildiz.yesil.kk.ur"), K("sari", "daire.kirmizi.kk.dr", "kare.mavi.kk.dl", "yildiz.yesil.kk.ul"),
     K("sari", "daire.kirmizi.kk.ur", "kare.mavi.kk.dr", "yildiz.yesil.kk.dl"), K("sari", "daire.kirmizi.kk.ur", "kare.mavi.kk.ul", "yildiz.yesil.kk.dl")], 2,
    "Her işaret saat yönünde bir köşe ilerler: daire sağ üste, kare sağ alta, yıldız sol alta.");
  q("S1-UZM-040", "uzamsal", 3, "ayna", "Şekillerin yanına bir ayna koyduk. Aynada nasıl görünür?", ["yarim.mavi.90|ok.kirmizi.270"],
    ["yarim.mavi.270|ok.kirmizi.270", "ok.kirmizi.270|yarim.mavi.270", "ok.kirmizi.270|yarim.mavi.90", "ok.kirmizi.90|yarim.mavi.270"], 1,
    "Aynada sıra değişir: ok başa geçer. Yukarı bakan ok yine yukarı bakar; sağa bakan kubbe sola bakar.");
  q("S1-UZM-041", "uzamsal", 3, "katla", KAT, [H("mavi", "ok.kirmizi.kk.ul")],
    [K("mavi", "ok.kirmizi.kk.ul", "ok.kirmizi.kk.ur"), K("mavi", "ok.kirmizi.kk.ul", "ok.kirmizi.180.kk.dl"), K("mavi", "ok.kirmizi.kk.ul", "ok.kirmizi.90.kk.ur"), K("mavi", "ok.kirmizi.kk.ul", "ok.kirmizi.180.kk.ur")], 3,
    "Açılınca ok sağ üste yansır ve yönü de ters döner: iki ok katlama çizgisine doğru bakar.");
  q("S1-UZM-042", "uzamsal", 3, "eksik", EKS, ["kesik.mor.270"], ["dik.mor.90", "dik.mor", "dik.mor.270", "dik.mor.180"], 0, "Eksik köşe sol üstte. Köşesi sol üstte olan üçgen parça tamamlar.");

  // ---------- PERŞEMBE · GÖRSEL ZEKÂ + DİKKAT VE HAFIZA ----------
  const GLG = "Bu şeklin gölgesi hangisi?", AYNI = "Üstteki resmin aynısı hangisi?", HAF = "Az önce hangisini gördün?";
  q("S1-GRS-015", "gorsel", 1, "golge", GLG, ["yildiz.mor"], ["yildiz.g", "kalp.g", "daire.g", "elmas.g"], 0, "Yıldızın gölgesi de yıldız biçimindedir.");
  q("S1-DKT-015", "dikkat", 1, "aynisi", AYNI, ["daire.mavi|yildiz.sari|kare.kirmizi"],
    ["daire.mavi|kare.kirmizi|yildiz.sari", "daire.mavi|yildiz.sari|kare.kirmizi", "daire.mavi|yildiz.sari|kare.mavi", "daire.sari|yildiz.sari|kare.kirmizi"], 1, "Mavi daire, sarı yıldız, kırmızı kare.");
  q("S1-GRS-016", "gorsel", 2, "golgeTers", "Bu gölge hangisinin?", ["dik.g.90"], ["dik.yesil", "dik.yesil.180", "dik.yesil.90", "dik.yesil.270"], 2, "Gölgede dik köşe sol üstte. Dik köşesi sol üstte olan üçgen C.");
  q("S1-GRS-017", "gorsel", 2, "golge", GLG, ["kalp.kirmizi|yarim.mavi.180"], ["kalp.g|yarim.g", "kalp.g|yarim.g.180", "yarim.g.180|kalp.g", "kalp.g.180|yarim.g.180"], 1,
    "Kalp dik duruyor, kubbe aşağı bakıyor. Sıra da aynı kalmalı.");
  q("S1-GRS-018", "gorsel", 2, "golge", GLG, ["elmas.turuncu~daire.mavi.kk"], ["daire.g", "kare.g", "elmas.g", "elmas.g.c"], 2, "İçteki daire gölgede görünmez. Gölge dolu bir elmastır.");
  q("S1-GRS-019", "gorsel", 3, "golge", GLG, ["ok.mavi.270|dik.kirmizi|bayrak.yesil.a"],
    ["ok.g.90|dik.g|bayrak.g.a", "ok.g.270|dik.g.270|bayrak.g.a", "ok.g.270|dik.g|bayrak.g", "ok.g.270|dik.g|bayrak.g.a"], 3,
    "Ok yukarıyı gösteriyor, üçgenin dik köşesi sol altta, bayrak sola dalgalanıyor. Üçünü de tek tek karşılaştır.");
  q("S1-GRS-020", "gorsel", 3, "aynisi", AYNI, [K("yesil", "daire.kirmizi.kk.ul", "yildiz.sari.kk.ur", "kare.mavi.kk.dr")],
    [K("yesil", "daire.kirmizi.kk.ul", "kare.mavi.kk.ur", "yildiz.sari.kk.dr"), K("yesil", "daire.kirmizi.kk.ul", "yildiz.sari.kk.ur", "kare.mavi.kk.dr"),
     K("yesil", "daire.kirmizi.kk.ul", "yildiz.sari.kk.ur", "kare.mavi.kk.dl"), K("yesil", "daire.kirmizi.kk.ur", "yildiz.sari.kk.ul", "kare.mavi.kk.dr")], 1,
    "Daire sol üstte, yıldız sağ üstte, kare sağ altta. Diğerlerinde iki şekil yer değiştirmiş ya da biri kaymış.");
  q("S1-GRS-021", "gorsel", 3, "golgeTers", "Bu gölge hangisinin?", ["kesik.g"], ["kare.mavi", "kesik.mavi.90", "kesik.mavi.270", "kesik.mavi"], 3,
    "Gölgede sağ üst köşe kesik. Köşesi aynı yerde kesik olan kare D.");
  q("S1-DKT-016", "dikkat", 2, "say", "Kaç tane YUKARIYI gösteren ok var?", ["ok.mavi.270", "ok.mavi", "ok.mavi.90", "ok.mavi.270", "ok.mavi.180", "ok.mavi.270", "ok.mavi", "ok.mavi.90",
      "ok.mavi.270", "ok.mavi.180", "ok.mavi", "ok.mavi.270"], ["#4", "#6", "#5", "#3"], 2, "Yukarıyı gösteren 5 ok var. Her satırı soldan sağa tek tek tara.", { k: 4 });
  q("S1-DKT-017", "dikkat", 2, "hafiza", HAF, ["zar2.kirmizi|zar5.mavi|zar3.yesil"],
    ["zar2.kirmizi|zar5.mavi|zar3.yesil", "zar2.kirmizi|zar4.mavi|zar3.yesil", "zar3.kirmizi|zar5.mavi|zar2.yesil", "zar2.mavi|zar5.kirmizi|zar3.yesil"], 0,
    "2 kırmızı, 5 mavi, 3 yeşil nokta vardı.", { sn: 5 });
  q("S1-DKT-018", "dikkat", 2, "aynisi", AYNI, ["ucgen.mavi.90|ucgen.mavi|ucgen.mavi.270"],
    ["ucgen.mavi.270|ucgen.mavi|ucgen.mavi.90", "ucgen.mavi.90|ucgen.mavi.180|ucgen.mavi.270", "ucgen.mavi.90|ucgen.mavi|ucgen.mavi.270", "ucgen.mavi.90|ucgen.mavi|ucgen.mavi.90"], 2,
    "Üçgenler sırayla sağı, yukarıyı, solu gösteriyor.");
  q("S1-DKT-019", "dikkat", 3, "say", "Kaç tane içinde KIRMIZI nokta olan KARE var?",
    ["kare.mavi.c~daire.kirmizi.kk", "kare.mavi.c", "daire.mavi.c~daire.kirmizi.kk", "kare.mavi.c~daire.kirmizi.kk", "kare.mavi.c~daire.mavi.kk", "kare.mavi.c~daire.kirmizi.kk", "kare.mavi.c", "daire.mavi.c~daire.kirmizi.kk",
     "kare.mavi.c~daire.kirmizi.kk", "kare.mavi.c", "kare.mavi.c~daire.mavi.kk", "daire.mavi.c~daire.kirmizi.kk", "kare.mavi.c~daire.kirmizi.kk", "kare.mavi.c", "kare.mavi.c~daire.kirmizi.kk", "daire.mavi.c~daire.kirmizi.kk"],
    ["#5", "#7", "#4", "#6"], 3, "İki şeye birden bakıyoruz: dışı kare VE içi kırmızı nokta. 6 tane var; daireler ve mavi noktalılar sayılmaz.", { k: 4 });
  q("S1-DKT-020", "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["ok.mavi.270|kalp.pembe|kesik.yesil|yildiz.sari|daire.mor"],
    ["kalp.pembe", "kare.yesil", "daire.mor", "yildiz.sari"], 1, "Yeşil kare vardı ama köşesi kesikti. Tam yeşil kare yoktu.", { sn: 6 });
  q("S1-DKT-021", "dikkat", 3, "hafiza", "Az önce hangisini gördün? Köşelere dikkat!", [K("mor", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dr", "yildiz.sari.kk.ur")],
    [K("mor", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dr", "yildiz.sari.kk.dl"), K("mor", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.ur", "yildiz.sari.kk.dr"),
     K("mor", "daire.kirmizi.kk.ul", "daire.kirmizi.kk.dr", "yildiz.sari.kk.ur"), K("mor", "daire.kirmizi.kk.dl", "daire.kirmizi.kk.dr", "yildiz.sari.kk.ur")], 2,
    "Noktalar sol üst ve sağ altta, yıldız sağ üstteydi.", { sn: 6 });

  // ---------- CUMA · 3. HAFTA MİNİ DENEME (15 soru, 6 zor) ----------
  q("S1-DNM-H03-01", "oruntu", 2, "dizi", SIRA, ["#3", "#5", "#7", "?"], ["#8", "#9", "#10", "#11"], 1, "Sayılar ikişer artıyor: 3, 5, 7, 9.");
  q("S1-DNM-H03-02", "oruntu", 3, "tablo", "Her satırda ilk iki şekil üst üste konunca üçüncüsü oluyor. Soru işaretine hangisi gelir?",
    ["kare.mavi.c", "daire.sari.kk", "kare.mavi.c~daire.sari.kk", "daire.yesil.c", "yildiz.kirmizi.kk", "daire.yesil.c~yildiz.kirmizi.kk", "kalp.mor.c", "kare.turuncu.kk", "?"],
    ["kare.turuncu.c~kalp.mor.kk", "kalp.mor.c", "kalp.mor.c~kare.turuncu.kk", "kalp.turuncu.c~kare.mor.kk"], 2, "Mor kalbin içine küçük turuncu kare konur.", { k: 3 });
  q("S1-DNM-H03-03", "oruntu", 2, "dizi", SIRA, ["yarim.kirmizi.270", "yarim.kirmizi", "yarim.kirmizi.90", "?"], ["yarim.kirmizi.270", "yarim.kirmizi", "yarim.kirmizi.90", "yarim.kirmizi.180"], 3,
    "Kubbe saat yönünde dönüyor: sol, üst, sağ… sonra alt.");
  q("S1-DNM-H03-04", "oruntu", 3, "dizi", SIRA, ["zar1.mavi", "zar2.mavi", "zar2.mavi", "zar3.mavi", "zar3.mavi", "zar3.mavi", "?"], ["zar4.mavi", "zar3.mavi", "zar5.mavi", "zar2.mavi"], 0,
    "1 bir kez, 2 iki kez, 3 üç kez geldi. Sırada 4 başlar.");
  q("S1-DNM-H03-05", "mantik", 2, "farkli", FARK, [], ["ucgen.yesil", "ucgen.yesil", "ucgen.yesil.k", "ucgen.yesil"], 2, "Üç üçgen büyük, biri küçük.");
  q("S1-DNM-H03-06", "mantik", 2, "benzet", BENZ, ["#4", "#5", "#7", "?"], ["#6", "#9", "#7", "#8"], 3, "1 eklendi. 7'ye 1 eklenince 8 olur.");
  q("S1-DNM-H03-07", "mantik", 3, "grup", GRUP, ["daire.mavi.c.k", "kare.kirmizi.c.k", "yildiz.yesil.c.k"], ["yildiz.sari.c", "kalp.mor.c.k", "kalp.mor.k", "daire.mavi.k"], 1,
    "Gruptakiler hem küçük hem içi boş. İkisini birden taşıyan yalnız küçük boş kalp.");
  q("S1-DNM-H03-08", "uzamsal", 2, "katla", KAT, [H("kirmizi", "daire.mavi.kk.ul")],
    [K("kirmizi", "daire.mavi.kk.ul", "daire.mavi.kk.ur"), K("kirmizi", "daire.mavi.kk.ul", "daire.mavi.kk.dl"), K("kirmizi", "daire.mavi.kk.ul", "daire.mavi.kk.dr"), K("kirmizi", "daire.mavi.kk.ul")], 0,
    "Açılınca nokta aynı hizada sağ üste de yansır.");
  q("S1-DNM-H03-09", "uzamsal", 2, "eksik", EKS, ["kesik.mavi.90"], ["dik.mavi.90", "dik.mavi.270", "dik.mavi", "dik.mavi.180"], 1, "Eksik köşe sağ altta; köşesi sağ altta olan parça tamamlar.");
  q("S1-DNM-H03-10", "uzamsal", 3, "dondur", "Kare yarım tur dönerse hangisi olur?", [K("yesil", "daire.kirmizi.kk.ur", "kare.mavi.kk.dr")],
    [K("yesil", "daire.kirmizi.kk.ul", "kare.mavi.kk.dl"), K("yesil", "daire.kirmizi.kk.dr", "kare.mavi.kk.dl"), K("yesil", "daire.kirmizi.kk.dl", "kare.mavi.kk.ur"), K("yesil", "daire.kirmizi.kk.dl", "kare.mavi.kk.ul")], 3,
    "Yarım turda her işaret karşı köşeye gider: daire sol alta, kare sol üste.");
  q("S1-DNM-H03-11", "gorsel", 2, "golge", GLG, ["dik.mor.180"], ["dik.g", "dik.g.180", "dik.g.90", "kare.g"], 1, "Dik köşe sağ üstte. Gölgede de sağ üstte olmalı.");
  q("S1-DNM-H03-12", "gorsel", 3, "golgeTers", "Bu gölge hangisinin?", ["kesik.g.180"], ["kesik.turuncu", "kesik.turuncu.90", "kesik.turuncu.180", "kare.turuncu"], 2, "Gölgede sol alt köşe kesik. Aynı köşesi kesik olan kare C.");
  q("S1-DNM-H03-13", "dikkat", 2, "say", "Kaç tane KÜÇÜK yıldız var?", ["yildiz.sari.k", "yildiz.sari", "yildiz.sari.k", "kalp.sari.k", "yildiz.sari", "yildiz.sari.k", "daire.sari.k", "yildiz.sari.k",
      "yildiz.sari", "kalp.sari.k", "yildiz.sari.k", "yildiz.sari"], ["#5", "#4", "#6", "#7"], 0, "Hem küçük hem yıldız olanlar 5 tane.", { k: 4 });
  q("S1-DNM-H03-14", "dikkat", 3, "hafizaYok", "Az önce gördüklerinden hangisi YOKTU?", ["kalp.kirmizi|dik.mavi|ok.yesil.90|zar4.mor"], ["dik.mavi", "ok.yesil.90", "zar3.mor", "kalp.kirmizi"], 2,
    "Zar vardı ama 4 noktalıydı. 3 noktalı zar yoktu.", { sn: 6 });
  q("S1-DNM-H03-15", "dikkat", 2, "aynisi", AYNI, ["ok.mor.90|ok.mor|ok.mor.90|ok.mor.270"],
    ["ok.mor.90|ok.mor|ok.mor.270|ok.mor.90", "ok.mor.90|ok.mor|ok.mor.90|ok.mor.270", "ok.mor.90|ok.mor.180|ok.mor.90|ok.mor.270", "ok.mor|ok.mor.90|ok.mor.90|ok.mor.270"], 1,
    "Oklar sırayla aşağı, sağ, aşağı, yukarı.");

  PB.SORULAR = (PB.SORULAR || []).concat(S);
  const ids = s => S.filter(x => x.id.startsWith(s)).map(x => x.id);
  PB.PROGRAM_S1[2] = { hafta: 3, ad: "Tanışma · katlama ve eksik parça", gunler: [
    { id: "h3g1", ad: "Örüntü", b: "oruntu", sorular: ids("S1-ORU-") },
    { id: "h3g2", ad: "Mantık", b: "mantik", sorular: ids("S1-MNT-") },
    { id: "h3g3", ad: "Uzamsal düşünme", b: "uzamsal", sorular: ids("S1-UZM-") },
    { id: "h3g4", ad: "Görsel zekâ + Dikkat", b: "gorsel", sorular: ["S1-GRS-015", "S1-DKT-015"].concat(ids("S1-GRS-").filter(x => x !== "S1-GRS-015"), ids("S1-DKT-").filter(x => x !== "S1-DKT-015")) },
    { id: "h3g5", ad: "Mini deneme", deneme: "S1-H03" } ] };
  PB.DENEMELER["S1-H03"] = { ad: "3. Hafta Mini Deneme", sinif: 1, sureDk: 18, sorular: ids("S1-DNM-H03-") };
})();
