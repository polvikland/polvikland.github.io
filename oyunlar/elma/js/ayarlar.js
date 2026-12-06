/* Polvikland · Elma Tabağı v001 – seviyeler. Kitap 2 Tema 4 "Parçalama" (s.17–44) ile birebir:
   tepsi = Elma Tabağı (2×5 tepsi, yeşil elmalar verilen parça) · parmak = Parmak Zıplatma · sakla = Saklambaç · ayna = Ayna Kuralı.
   Her soru [tür, bütün n, verilen parça p]; cevap HER ZAMAN n − p (diğer parça).
   KURAL: sorular sabit sırada (rastgele yok); 1 ≤ p ≤ n−1; 2 ≤ n ≤ 9. */
window.PV = window.PV || {};
PV.AYAR = {
  surum: "0.4.0",
  oyunKimligi: "polvikland.elma-tabagi",
  KILIT_AKTIF: false,
  seviyeler: [
    { id: "e1", no: 1, ad: "2 ve 3'ü Parçala", alt: "Tabak · Parmak · Ayna", ucretsiz: true,
      sorular: [["tepsi", 2, 1], ["tepsi", 3, 1], ["tepsi", 3, 2], ["parmak", 3, 1], ["ayna", 3, 1], ["sakla", 2, 1], ["sakla", 3, 2]] },
    { id: "e2", no: 2, ad: "4 ve 5'i Parçala", alt: "Dört teknik birden", ucretsiz: true,
      sorular: [["tepsi", 4, 1], ["tepsi", 4, 3], ["parmak", 4, 2], ["ayna", 4, 1], ["tepsi", 5, 2], ["parmak", 5, 4], ["ayna", 5, 3], ["sakla", 5, 2]] },
    { id: "e3", no: 3, ad: "6 ve 7'yi Parçala", alt: "Bir el dolu + …", ucretsiz: false,
      sorular: [["tepsi", 6, 2], ["parmak", 6, 1], ["ayna", 6, 4], ["sakla", 6, 3], ["tepsi", 7, 2], ["parmak", 7, 4], ["ayna", 7, 1], ["sakla", 7, 5]] },
    { id: "e4", no: 4, ad: "8 ve 9'u Parçala", alt: "Büyük sayılar", ucretsiz: false,
      sorular: [["tepsi", 8, 3], ["parmak", 8, 6], ["ayna", 8, 2], ["sakla", 8, 5], ["tepsi", 9, 4], ["parmak", 9, 7], ["ayna", 9, 1], ["sakla", 9, 6]] },
    { id: "e5", no: 5, ad: "Parçalama Şampiyonu", alt: "Hepsi karışık", ucretsiz: false,
      sorular: [["tepsi", 7, 3], ["sakla", 9, 2], ["parmak", 6, 4], ["ayna", 8, 3], ["tepsi", 9, 5], ["sakla", 5, 1], ["parmak", 8, 3], ["ayna", 7, 2]] }
  ],
  // Türkçe belirtme eki: "7'yi", "3'ü", "5'i" …
  ek: { 1: "'i", 2: "'yi", 3: "'ü", 4: "'ü", 5: "'i", 6: "'yı", 7: "'yi", 8: "'i", 9: "'u", 10: "'u" },
  // teknik adları + kitaptaki ipucu cümleleri (kitap s.18, 28, 29, 30)
  teknik: {
    tepsi: { ad: "Elma Tabağı", ipucu: "Yeşil elmalar verilen parça. Kırmızılara bak, cevap orada!" },
    parmak: { ad: "Parmak Zıplatma", ipucu: "İki elinle göster, parçayı zıplat. Kalan, cevaptır!" },
    sakla: { ad: "Saklambaç", ipucu: "İki elinle bütünü göster, gördüğün parmakları kapat. Açık kalanlar saklananlar!" },
    ayna: { ad: "Ayna Kuralı", ipucu: "Birini bulursan aynası hazır!" }
  }
};
PV.AYAR.seviyeler.forEach(s => s.sorular.forEach(([t, n, p]) => {
  if (!(PV.AYAR.teknik[t] && n >= 2 && n <= 9 && p >= 1 && p <= n - 1)) throw new Error("Hatalı soru " + s.id + " " + t + " " + n + "/" + p);
}));
