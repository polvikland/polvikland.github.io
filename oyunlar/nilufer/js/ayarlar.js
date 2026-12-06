/* Polvikland · Nilüfer Zıplama v002 – oyun ayarları ve seviyeler.
   İçerik buradan değişir; oyun kodu (oyun.js) değişmeden yeni seviye eklenebilir.
   KURAL: sorular sabit sırada (rastgele yok); toplam ≤ 10; başlangıç ≤ 6 (beş nilüferde en büyük sayı ≤ 10). */
window.PV = window.PV || {};
PV.AYAR = {
  surum: "0.9.0",
  oyunKimligi: "polvikland.nilufer-ziplama",
  // Ücretli bölüm kilidi. false = tüm seviyeler açık (şimdilik ödeme yok).
  // Üyelik sistemi bağlanınca true yapılır; "ucretsiz: false" seviyeler uyelik.js'e sorulur.
  KILIT_AKTIF: false,
  MAX_TOPLAM: 10,
  seviyeler: [
    { id: "s1", no: 1, ad: "Bir Adım, Çift Zıpla", hamle: "+1 ve +2", ucretsiz: true,
      sorular: [[2, 1], [4, 2], [5, 1], [3, 2], [6, 2], [1, 1]] },
    { id: "s2", no: 2, ad: "Çift Zıpla, Bir Adım!", hamle: "+3", ucretsiz: true,
      sorular: [[3, 3], [5, 3], [2, 3], [6, 3], [4, 3], [1, 3]] },
    { id: "s3", no: 3, ad: "Bir Daha Çift Zıpla!", hamle: "+4", ucretsiz: false,
      sorular: [[2, 4], [4, 4], [6, 4], [3, 4], [5, 4], [1, 4]] },
    { id: "s4", no: 4, ad: "Nilüfer Ustası", hamle: "karışık", ucretsiz: false,
      sorular: [[6, 2], [3, 4], [5, 3], [4, 1], [2, 4], [6, 3], [5, 2], [1, 3]] }
  ],
  // Hamle tarifleri (videodaki dil)
  tarif: { 1: "Bir adım!", 2: "Çift zıpla!", 3: "Çift zıpla, bir adım!", 4: "Çift zıpla, bir daha çift zıpla!" }
};
// Kendi kendini denetleme
PV.AYAR.seviyeler.forEach(s => s.sorular.forEach(([a, b]) => {
  if (!(a >= 0 && a <= 6 && b >= 1 && b <= 4 && a + b <= PV.AYAR.MAX_TOPLAM)) throw new Error("Hatalı soru " + s.id + " " + a + "+" + b);
}));
