/* Polvikland · Sihirli Onluk Köprüsü v001 – seviyeler. Kitap 2 Tema 4d "Sihirli Onluk Köprüsü" (s.59–66) ile birebir:
   parmak  = Kanka Kartları (s.60: iki el 10 parmak, sayı kadar parmağı kapat, açık kalan = kanka)
   kopru   = köprünün boş ucu (s.59 Sen Söyle + s.62/3)          ["kopru", verilen, "sag"|"sol"]  (boş uç sağda/solda)
   yon     = Kankalık İki Yönlü (s.60 alt): "a'nın kankası b → b'nin kankası ☐"   ["yon", a, b]  cevap a
   eslestir= Kankaları Buluştur (s.62/1–2)                        ["eslestir", [yeşiller], [kırmızılar]]
   balon   = Kanka Balonları (s.63): toplamı 10 olanları bul       ["balon", [[a,b] × 6]]
   zihin   = Kanka Şampiyonu (s.65): "5 + ☐ = 10", "☐ + 2 = 10", "10 = 7 + ☐"   ["zihin", "a+?"|"?+a"|"10=a+?", a]
   KURAL: sorular sabit (rastgele yok), kitaptaki sırayla; cevap her zaman 10 − verilen. */
window.PV = window.PV || {};
PV.AYAR = {
  surum: "0.1.0",
  oyunKimligi: "polvikland.kanka-koprusu",
  KILIT_AKTIF: false,
  seviyeler: [
    { id: "k1", no: 1, ad: "Kanka Kartları", alt: "İki el, 10 parmak", ucretsiz: true,
      sorular: [["parmak", 1], ["parmak", 2], ["parmak", 3], ["parmak", 4], ["parmak", 5], ["parmak", 6], ["parmak", 7], ["parmak", 8], ["parmak", 9]] },
    { id: "k2", no: 2, ad: "Köprünün Boş Ucu", alt: "Onluk Köprüsü", ucretsiz: true,
      sorular: [["kopru", 6, "sag"], ["kopru", 7, "sag"], ["kopru", 8, "sag"], ["kopru", 9, "sag"], ["kopru", 3, "sag"], ["kopru", 2, "sol"], ["kopru", 1, "sag"], ["kopru", 6, "sol"]] },
    { id: "k3", no: 3, ad: "Kankaları Buluştur", alt: "Buluştur · İki yönlü", ucretsiz: false,
      sorular: [["eslestir", [1, 3, 5, 7, 9], [3, 5, 9, 1, 7]], ["yon", 2, 8], ["yon", 3, 7], ["yon", 1, 9],
                ["eslestir", [2, 4, 6, 8, 9], [6, 1, 2, 8, 4]], ["yon", 4, 6], ["yon", 6, 4], ["yon", 7, 3]] },
    { id: "k4", no: 4, ad: "Kanka Balonları", alt: "9 ya da 11 kandırıyor!", ucretsiz: false,
      sorular: [["balon", [[4, 8], [6, 4], [8, 1], [9, 2], [4, 6], [2, 9]]], ["balon", [[1, 9], [5, 4], [4, 8], [6, 3], [9, 1], [7, 3]]],
                ["balon", [[9, 3], [5, 5], [4, 6], [6, 2], [1, 9], [2, 7]]], ["balon", [[8, 4], [7, 3], [3, 7], [9, 1], [2, 6], [5, 6]]]] },
    { id: "k5", no: 5, ad: "Kanka Şampiyonu", alt: "Zihinden · süre tut", ucretsiz: false, sure: true,
      sorular: [["zihin", "a+?", 5], ["zihin", "?+a", 2], ["zihin", "10=a+?", 7], ["zihin", "a+?", 3], ["zihin", "?+a", 1], ["zihin", "10=a+?", 8],
                ["zihin", "a+?", 9], ["zihin", "?+a", 6], ["zihin", "10=a+?", 4], ["zihin", "a+?", 1], ["zihin", "?+a", 8], ["zihin", "10=a+?", 3],
                ["zihin", "a+?", 6], ["zihin", "?+a", 9], ["zihin", "10=a+?", 5], ["zihin", "a+?", 4]] }
  ],
  // "2'nin kankası", "3'ün kankası" … (ilgi hâli eki)
  ekIn: { 1: "'in", 2: "'nin", 3: "'ün", 4: "'ün", 5: "'in", 6: "'nın", 7: "'nin", 8: "'in", 9: "'un", 10: "'un" },
  // teknik adları, ilk hatırlatma (cevap içermez) ve kitaptaki ipucu cümleleri (s.59 Polvik, s.60 Maya, s.63 Maya, s.65 Köpük)
  teknik: {
    parmak: { ad: "Kanka Kartları", ilk: "Sayı kadar parmağını kapat!", ipucu: "İki elini aç: 10 parmak! Sayı kadar parmağını kapat. Açık kalan parmaklar onun kankası." },
    kopru: { ad: "Onluk Köprüsü", ilk: "Köprünün iki ucu birlikte 10 eder!", ipucu: "Toplamı 10 olan iki sayı birbirinin kankasıdır. Köprünün iki ucunda dururlar, birlikte 10 ederler." },
    yon: { ad: "İki Yönlü", ilk: "Birini biliyorsan öbürü hazır!", ipucu: "Kankalık iki yönlü: birini biliyorsan öbürü hazır!" },
    eslestir: { ad: "Kankaları Buluştur", ilk: "Bir yeşile, sonra kankasına dokun!", ipucu: "Toplamı 10 olan iki sayı birbirinin kankasıdır. Birlikte 10 ederler." },
    balon: { ad: "Kanka Balonları", ilk: "Toplamı 10 olan balonlara dokun!", ipucu: "Toplamı 10 olan balonları bul. Dikkat: 9 ya da 11 eden balonlar kandırıyor!" },
    zihin: { ad: "Kanka Şampiyonu", ilk: "Ellerini arkana sakla, zihninden söyle!", ipucu: "İki elini aç: 10 parmak! Sayı kadar parmağını kapat. Açık kalan parmaklar onun kankası." }
  }
};
// doğrulama: her soru kitap kuralına uyar, eşleştirmelerde her yeşilin kankası kırmızılarda tam bir kez var, her balon turunda en az 2 kanka
PV.AYAR.seviyeler.forEach(s => s.sorular.forEach(q => {
  const [t] = q, h = m => { throw new Error("Hatalı soru " + s.id + " " + JSON.stringify(q) + " " + m); };
  if (!PV.AYAR.teknik[t]) h("tür");
  if (t === "parmak" && !(q[1] >= 1 && q[1] <= 9)) h("n");
  if (t === "kopru" && !(q[1] >= 1 && q[1] <= 9 && (q[2] === "sag" || q[2] === "sol"))) h("uç");
  if (t === "yon" && !(q[1] + q[2] === 10 && q[1] >= 1 && q[2] >= 1)) h("toplam");
  if (t === "eslestir") { if (q[1].length !== 5 || q[2].length !== 5) h("5"); q[1].forEach(a => { if (q[2].filter(b => a + b === 10).length !== 1) h("eş " + a); }); }
  if (t === "balon") { if (q[1].length !== 6) h("6"); if (q[1].filter(([a, b]) => a + b === 10).length < 2) h("kanka<2"); }
  if (t === "zihin" && !(["a+?", "?+a", "10=a+?"].includes(q[1]) && q[2] >= 1 && q[2] <= 9)) h("biçim");
}));
