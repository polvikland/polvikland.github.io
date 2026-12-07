/* Polvikland · Köprüden Geri Dönüyoruz v001 – seviyeler. Kitap 2 Tema 4f "Eldeli Çıkarma" (s.72–83) ile birebir.
   SABİT SIRA (kitap s.72): ① Birlikleri Bul → ② Parçala → ③ 10'a Geri Dön → ④ Kalanı Çıkar → ⑤ Sonuç
   14 − 6: 14 = 10 + 4 · 6 = 4 + 2 · 14 − 4 = 10 · 10 − 2 = 8.  "Önce birlikleri bul! Sayıyı parçala, 10'a geri dön, kalanı çıkar!"
   Soru biçimi: [tur, a, b]  (a − b)
     bul    = s.74 Parçalıyorum: yalnız ①②
     ornek  = s.73 ÖRNEK (Köpük yapar, yarıda kalmaz)
     rehber = s.73 SIRA SENDE / s.75–77 Bol Örnek: 4 adım, her adımda yönerge + Köpük sesi
     kendim = s.78–79 Kendim Yapıyorum: yönerge yalnız yanlışta
     zihin  = s.80–82 Zihinden / Hız Kazanıyorum: yalnız sonuç (1–9), süre + rekor
   KURAL: sorular sabit (kitaptan), rastgele yok; cevap söylenmez; saydırma yok. */
window.PV = window.PV || {};
PV.AYAR = {
  surum: "0.1.0",
  oyunKimligi: "polvikland.kopruden-geri-donuyoruz",
  KILIT_AKTIF: false,
  seviyeler: [
    { id: "d1", no: 1, ad: "Birlikleri Bul, Parçala", alt: "Kaç birlik var?", ucretsiz: true,
      sorular: [["bul", 11, 3], ["bul", 12, 4], ["bul", 13, 5], ["bul", 14, 7], ["bul", 15, 8], ["bul", 16, 8], ["bul", 17, 9], ["bul", 13, 8]] },
    { id: "d2", no: 2, ad: "Bak ve Yap", alt: "Köpük gösterir, sen yaparsın", ucretsiz: true,
      sorular: [["ornek", 12, 5], ["rehber", 13, 6]] },
    { id: "d3", no: 3, ad: "Bol Örnek", alt: "Adım adım geri dön", ucretsiz: false,
      sorular: [["rehber", 11, 4], ["rehber", 14, 8], ["rehber", 15, 7], ["rehber", 17, 8], ["rehber", 13, 9], ["rehber", 16, 9]] },
    { id: "d4", no: 4, ad: "Kendim Yapıyorum", alt: "4 adım senden!", ucretsiz: false,
      sorular: [["kendim", 11, 5], ["kendim", 12, 7], ["kendim", 13, 7], ["kendim", 15, 6], ["kendim", 16, 7], ["kendim", 11, 8], ["kendim", 14, 9], ["kendim", 15, 9]] },
    { id: "d5", no: 5, ad: "Geri Dönüş Ustası", alt: "Zihinden · süre tut", ucretsiz: false, sure: true,
      sorular: [["zihin", 13, 4], ["zihin", 11, 3], ["zihin", 15, 6], ["zihin", 12, 4], ["zihin", 17, 8], ["zihin", 14, 6], ["zihin", 16, 7], ["zihin", 15, 7],
                ["zihin", 13, 6], ["zihin", 11, 5], ["zihin", 14, 7], ["zihin", 12, 6], ["zihin", 15, 8], ["zihin", 11, 7], ["zihin", 13, 7], ["zihin", 12, 5]] }
  ],
  adimlar: ["Birlikleri Bul", "Parçala", "10'a Geri Dön", "Kalanı Çıkar", "Sonuç"],
  ekI: { 1: "'i", 2: "'yi", 3: "'ü", 4: "'ü", 5: "'i", 6: "'yı", 7: "'yi", 8: "'i", 9: "'u" },
  ekDe: { 11: "'de", 12: "'de", 13: "'te", 14: "'te", 15: "'te", 16: "'da", 17: "'de", 18: "'de" }
};
// doğrulama: a 11–18, b 2–9, eldeli (b > birlikler), sonuç 1–9
PV.AYAR.seviyeler.forEach(s => s.sorular.forEach(q => {
  const [t, a, b] = q, h = m => { throw new Error("Hatalı soru " + s.id + " " + JSON.stringify(q) + " " + m); };
  if (!["bul", "ornek", "rehber", "kendim", "zihin"].includes(t)) h("tür");
  if (!(a >= 11 && a <= 18 && b >= 2 && b <= 9)) h("aralık");
  if (!(b > a - 10)) h("eldeli değil");
  if (!(a - b >= 1 && a - b <= 9)) h("sonuç");
}));
