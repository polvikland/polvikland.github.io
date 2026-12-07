/* Polvikland · Köprüden Geçiyoruz v001 – seviyeler. Kitap 2 Tema 4e "Eldeli Toplama" (s.67–71) ile birebir.
   SABİT SIRA (kullanıcı 06.12): ① Büyük sayı → ② Kankasını Bul → ③ Parçala → ④ Köprüye Gönder → ⑤ Kalanı Ekle → ⑥ Sonuç
   KURAL: "önce BÜYÜĞÜN kankasını sor" (yer değiştirme yok) · "8'in kankası 2" · "boş" denmez · saydırma yok · rastgele rakam yok.
   Soru biçimi: [tur, a, b]  (a + b işlemi, yazıldığı sırada)
     bul    = s.67: büyük sayıya dokun → büyüğü ona tamamlayan kankası (yalnız ①②)
     ornek  = s.68 ÖRNEK: Köpük 6 adımı kendisi yapar (yarıda kalmaz)
     rehber = s.68 SIRA SENDE / s.69 Birlikte: 6 adım çocukta, her adımda yönerge cümlesi + Köpük sesi
     kendim = s.70 Kendim yapıyorum: 6 adım çocukta, yönerge yalnız yanlışta
     zihin  = Köprü Ustası: yalnız sonuç (11–18), süre + rekor */
window.PV = window.PV || {};
PV.AYAR = {
  surum: "0.1.0",
  oyunKimligi: "polvikland.kopruden-geciyoruz",
  KILIT_AKTIF: false,
  seviyeler: [
    { id: "g1", no: 1, ad: "Büyüğü Bul, Kankasını Bul", alt: "Önce büyüğün kankası!", ucretsiz: true,
      sorular: [["bul", 7, 8], ["bul", 9, 3], ["bul", 4, 7], ["bul", 6, 5], ["bul", 2, 9], ["bul", 8, 4], ["bul", 5, 7], ["bul", 9, 6]] },
    { id: "g2", no: 2, ad: "Bak ve Yap", alt: "Köpük gösterir, sen yaparsın", ucretsiz: true,
      sorular: [["ornek", 6, 9], ["rehber", 5, 8]] },
    { id: "g3", no: 3, ad: "Birlikte Yapıyoruz", alt: "Adım adım köprüden geç", ucretsiz: false,
      sorular: [["rehber", 9, 4], ["rehber", 3, 8], ["rehber", 7, 5], ["rehber", 6, 8]] },
    { id: "g4", no: 4, ad: "Kendim Yapıyorum", alt: "6 adım senden!", ucretsiz: false,
      sorular: [["kendim", 6, 5], ["kendim", 4, 8], ["kendim", 7, 6], ["kendim", 5, 9], ["kendim", 8, 7], ["kendim", 9, 7]] },
    { id: "g5", no: 5, ad: "Köprü Ustası", alt: "Zihinden · süre tut", ucretsiz: false, sure: true,
      sorular: [["zihin", 9, 2], ["zihin", 3, 8], ["zihin", 7, 4], ["zihin", 5, 6], ["zihin", 9, 5], ["zihin", 4, 8], ["zihin", 7, 9], ["zihin", 6, 8],
                ["zihin", 9, 3], ["zihin", 5, 7], ["zihin", 8, 6], ["zihin", 2, 9], ["zihin", 7, 5], ["zihin", 9, 8], ["zihin", 4, 9], ["zihin", 8, 5]] }
  ],
  adimlar: ["Büyük sayı", "Kankasını Bul", "Parçala", "Köprüye Gönder", "Kalanı Ekle", "Sonuç"],
  // "8'in kankası" (ilgi hâli) · "8'i ona tamamlayan", "5'i parçala" (belirtme hâli)
  ekIn: { 1: "'in", 2: "'nin", 3: "'ün", 4: "'ün", 5: "'in", 6: "'nın", 7: "'nin", 8: "'in", 9: "'un", 10: "'un" },
  ekI: { 1: "'i", 2: "'yi", 3: "'ü", 4: "'ü", 5: "'i", 6: "'yı", 7: "'yi", 8: "'i", 9: "'u", 10: "'u" }
};
// doğrulama: iki sayı 2–9, farklı, toplam 11–18 (eldeli); örnek/rehber/kendim/bul/zihin dışında tür yok
PV.AYAR.seviyeler.forEach(s => s.sorular.forEach(q => {
  const [t, a, b] = q, h = m => { throw new Error("Hatalı soru " + s.id + " " + JSON.stringify(q) + " " + m); };
  if (!["bul", "ornek", "rehber", "kendim", "zihin"].includes(t)) h("tür");
  if (!(a >= 2 && a <= 9 && b >= 2 && b <= 9)) h("2–9");
  if (a === b) h("eşit sayı yok");
  if (!(a + b > 10 && a + b <= 18)) h("toplam 11–18");
}));
