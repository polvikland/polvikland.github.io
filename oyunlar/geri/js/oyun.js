/* Polvikland · Köprüden Geri Dönüyoruz v001 – oyun akışı. Kitap 2 Tema 4f (s.72–83) eldeli çıkarma.
   SABİT SIRA: ① Birlikleri Bul → ② Parçala → ③ 10'a Geri Dön → ④ Kalanı Çıkar → ⑤ Sonuç
   Görsel = kitap s.72: köprüde 10 MAVİ taş (onluk) + TURUNCU kristaller (birlikler). Sayı ağacı: kök kırmızı = çıkaracağımız sayı,
   dallar "önce" (turuncu, birlikler) ve "sonra" (mavi). ③'te kristallere ✕, ④'te köprünün sonundaki taşlara ✕.
   KURALLAR: rakamlar sabit (ayarlar.js); yanlışta cevap söylenmez/gösterilmez; saydırma yok; örnek yarıda kalmaz. */
(function () {
  "use strict";
  const A = PV.AYAR, $ = id => document.getElementById(id), K = PV.Kopuk;
  const sahne = $("sahne"), balon = $("balon"), gorsel = $("gorsel");

  // ---------- ekrana sığdırma ----------
  let dikeyKabul = false;
  function sigdir() {
    const vv = window.visualViewport, w = vv ? vv.width : innerWidth, h = vv ? vv.height : innerHeight;
    sahne.style.transform = `scale(${Math.min(w / 1672, h / 941)})`;
    $("cevir").classList.toggle("gizli", !(h > w && w < 900) || dikeyKabul);
  }
  addEventListener("resize", sigdir); addEventListener("orientationchange", () => setTimeout(sigdir, 200));
  if (window.visualViewport) visualViewport.addEventListener("resize", sigdir);
  $("btnDikey").onclick = () => { dikeyKabul = true; sigdir(); };
  $("gol").src = (Math.max(screen.width, screen.height) * (devicePixelRatio || 1) > 1700) ? "gorsel/gol_1672.jpg" : "gorsel/gol_1280.jpg";
  sigdir();

  // ---------- yardımcılar ----------
  const zaman = new Set();
  const bekle = (fn, ms) => { const t = setTimeout(() => { zaman.delete(t); fn(); }, ms); zaman.add(t); return t; };
  const iptal = () => { zaman.forEach(clearTimeout); zaman.clear(); };
  const goster = (id, acik) => $(id).classList.toggle("gizli", !acik);
  const konus = ad => { PV.Ses.konus(ad); if (PV.Ses.acik()) K.agiz(ad); };
  function balonGoster(m, ms = 2600, iyi = false) {
    balon.innerHTML = m; balon.classList.add("acik"); balon.classList.toggle("iyi", iyi);
    clearTimeout(balonGoster.t); if (ms) balonGoster.t = setTimeout(() => balon.classList.remove("acik"), ms);
  }
  const balonKapat = () => { clearTimeout(balonGoster.t); balon.classList.remove("acik"); };
  const ni = n => n + A.ekI[n];
  const el = (etiket, sinif, ic) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (ic != null) e.innerHTML = ic; return e; };

  // ---------- ses / tam ekran / menü / çıkış ----------
  function sesDugmesi() { const b = $("btnSes"); b.textContent = PV.Ses.acik() ? "🔊" : "🔇"; b.classList.toggle("kapali", !PV.Ses.acik()); }
  $("btnSes").onclick = () => { PV.Ses.hazirla(); PV.Ses.ayarla(!PV.Ses.acik()); sesDugmesi(); };
  sesDugmesi();
  if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) $("btnTam").classList.add("gizli");
  $("btnTam").onclick = () => {
    const d = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (d.requestFullscreen || d.webkitRequestFullscreen).call(d).then?.(() => screen.orientation?.lock?.("landscape").catch(() => {})).catch?.(() => {});
  };
  const OYUNLAR = location.protocol === "file:" ? "https://polvikland.github.io/#oyunlar" : "/#oyunlar";
  const cik = () => { iptal(); location.href = OYUNLAR; };
  $("btnCik").onclick = cik; $("btnOyunlar").onclick = cik;
  addEventListener("keydown", e => { if (e.key === "Escape" && !(document.fullscreenElement || document.webkitFullscreenElement)) cik(); });
  $("btnMenu").onclick = () => { PV.Ses.hazirla(); seviyeEkrani(); };

  // ---------- durum ----------
  let sev = null, soruNo = 0, q = null, tur = "", faz = "giris", adim = 0, yanlis = 0, adimYanlis = 0, ilkDenemede = 0;
  let a = 0, b = 0, BIR = 0, ONCE = 0, SONRA = 0, SONUC = 0;
  let sureBas = 0, sureTik = null;
  const rekorAnahtar = "polvikland.kopruden-geri-donuyoruz.rekor";
  const rekorOku = () => { try { return +localStorage.getItem(rekorAnahtar) || 0; } catch (e) { return 0; } };
  const rekorYaz = s => { try { localStorage.setItem(rekorAnahtar, String(s)); } catch (e) {} };
  const puanli = s => s.sorular.filter(x => x[0] !== "ornek").length;
  function oyunArayuzu(acik) { ["ust", "pano", "ipucu"].forEach(i => goster(i, acik)); if (!acik) goster("sayilar", false); }

  // ---------- seviye ekranı ----------
  const seviyeAcik = i => i === 0 || PV.Kayit.seviye(A.seviyeler[i - 1].id).bitti;
  function seviyeEkrani() {
    iptal(); sureDur(); faz = "menu"; tur = ""; oyunArayuzu(false); balonKapat(); K.normal();
    goster("giris", false); goster("bitis", false); goster("seviyeler", true);
    const k = $("kartlar"); k.innerHTML = "";
    A.seviyeler.forEach((s, i) => {
      const kayit = PV.Kayit.seviye(s.id), sirada = seviyeAcik(i), erisim = PV.Uyelik.erisimVar(s);
      const bt = el("button", "kart" + (sirada && erisim ? "" : " kilitli"));
      bt.innerHTML = `<div class="no">Seviye ${s.no}${sirada && erisim ? "" : " 🔒"}</div><div class="ad">${s.ad}</div><div class="hamle">${s.alt}</div>`
        + `<div class="y">${[0, 1, 2].map(j => `<span class="${j < kayit.yildiz ? "" : "bos"}">★</span>`).join("")}</div>`;
      bt.onclick = () => {
        PV.Ses.hazirla();
        if (!erisim) return kilitUyari(PV.Uyelik.kilitMesaji);
        if (!sirada) return kilitUyari(`Önce Seviye ${i}'i bitir, sonra burası açılır!`);
        seviyeBaslat(i);
      };
      k.appendChild(bt);
    });
  }
  function kilitUyari(m) { goster("seviyeler", false); balonGoster(m, 2400); bekle(() => goster("seviyeler", true), 2400); }

  // ---------- süre ----------
  function sureBaslat() {
    sureBas = performance.now(); goster("sure", true);
    const yaz = () => { $("sure").textContent = `⏱ ${Math.floor((performance.now() - sureBas) / 1000)} sn` + (rekorOku() ? ` · rekor ${rekorOku()} sn` : ""); };
    yaz(); sureTik = setInterval(yaz, 500);
  }
  function sureDur() { if (sureTik) clearInterval(sureTik); sureTik = null; goster("sure", false); }

  // ---------- çizimler ----------
  function yapraklar() {
    const y = $("yapraklar"); y.innerHTML = ""; y.classList.toggle("cok", sev.sorular.length > 8);
    sev.sorular.forEach((_, i) => y.appendChild(el("div", "yaprak" + (i < soruNo ? " dolu" : ""))));
  }
  function seritCiz() {
    const s = $("serit"); s.innerHTML = "";
    if (tur === "zihin") return;
    const son = tur === "bul" ? 2 : 5;
    A.adimlar.forEach((ad, i) => {
      s.appendChild(el("div", "adim" + (i < adim ? " bitti" : i === adim && i < son ? " aktif" : "") + (i >= son ? " pasif" : ""), `${"①②③④⑤"[i]} ${ad}${i < adim ? " ✓" : ""}`));
    });
  }
  // köprü: "10" tabelası + 10 mavi taş (onluk, baştan dolu) + kemer + yanında turuncu kristaller (birlikler)
  function kopruCiz() {
    const k = el("div", "kopru-alan");
    k.innerHTML = `<div class="tabela10">10</div>`
      + `<svg class="kemer10" viewBox="0 0 820 330" aria-hidden="true"><path d="M60 320 Q410 40 760 320" fill="none" stroke="#8a5a2b" stroke-width="20" stroke-linecap="round"/>`
      + [150, 230, 310, 510, 590, 670].map(x => { const y = 320 - (1 - Math.pow((x - 410) / 350, 2)) * 140; return `<line x1="${x}" y1="152" x2="${x}" y2="${y}" stroke="#d6a768" stroke-width="9"/>`; }).join("")
      + `</svg><div class="tahta"></div>`;
    const t = el("div", "taslar"); for (let i = 0; i < 10; i++) t.appendChild(el("div", "tas mavi")); k.appendChild(t);
    const kr = el("div", "kristaller"); kr.id = "kristaller";
    for (let i = 0; i < BIR; i++) kr.appendChild(el("div", "kristal"));
    kr.onclick = () => { if (faz === "soru" && adim === 2) geriDon(); };
    k.appendChild(kr);
    gorsel.appendChild(k);
  }
  function agacCiz() {
    const g = el("div", "agac saklı"); g.id = "agac";   // ① bitmeden görünmez
    g.innerHTML = `<div class="agac-kok kirmizi">${b}</div><div class="agac-not">çıkaracağımız sayı</div>`
      + `<svg class="agac-dal" viewBox="0 0 380 110" aria-hidden="true"><path d="M190 4 L80 104 M190 4 L300 104" stroke="#8a6a4a" stroke-width="8" stroke-linecap="round" fill="none"/></svg>`
      + `<div class="agac-yap"><div><span class="kutu dolu" id="agOnce">${ONCE}</span><small class="t-once">önce</small></div><div><span class="kutu" id="agSonra"></span><small class="t-sonra">sonra</small></div></div>`;
    gorsel.appendChild(g);
  }
  const taslar = () => [...gorsel.querySelectorAll(".tas")];
  const kristaller = () => [...gorsel.querySelectorAll(".kristal")];
  function kristalCarpi() { kristaller().forEach((c, i) => bekle(() => { c.classList.add("carpi"); PV.Ses.cal("tik", .35); }, i * 160)); }
  function tasCarpi() { taslar().forEach((t, i) => { if (i >= 10 - SONRA) bekle(() => { t.classList.add("carpi"); PV.Ses.cal("tik", .35); }, (i - (10 - SONRA)) * 160); }); }
  function denklem(html) { $("denklem").innerHTML = html; }
  const kutu = (dolu, v) => `<span class="kutu${dolu ? " dolu" : ""}">${dolu ? v : ""}</span>`;
  function sayiDugmeleri() {
    const s = $("sayilar"); s.innerHTML = ""; goster("sayilar", true);
    for (let v = 1; v <= 9; v++) { const bt = el("button", "sayi", String(v)); bt.onclick = () => sec(v, bt); s.appendChild(bt); }
  }
  function geriDugmesi() {
    const s = $("sayilar"); s.innerHTML = ""; goster("sayilar", true);
    const bt = el("button", "buyuk gonder", `↩ ${BIR} birliği çıkar!`); bt.id = "btnGeri"; bt.onclick = () => geriDon(); s.appendChild(bt);
  }

  // ---------- seviye / soru ----------
  function seviyeBaslat(i) {
    sev = A.seviyeler[i]; sev._i = i; soruNo = 0; ilkDenemede = 0;
    goster("seviyeler", false); goster("bitis", false); soruBaslat();
    if (sev.sure) sureBaslat();
  }
  function soruBaslat() {
    iptal(); q = sev.sorular[soruNo]; [tur, a, b] = q; yanlis = 0; adim = 0; faz = "soru"; K.normal(); balonKapat();
    BIR = a - 10; ONCE = BIR; SONRA = b - BIR; SONUC = a - b;
    oyunArayuzu(true); yapraklar(); gorsel.innerHTML = ""; goster("sayilar", false);
    $("pano").className = "t-" + tur;
    $("soru").innerHTML = (tur === "zihin" ? "Zihninden: " : "İşlemimiz: ") + `${a} <span class="eksi">−</span> <span class="kirmizi-y">${b}</span> = ?`;
    if (tur === "zihin") return zihinBaslat();
    kopruCiz(); agacCiz();
    if (tur === "ornek") { gorsel.appendChild(el("div", "ornek-cip", "ÖRNEK")); return ornekOynat(); }
    K.dusun(true);
    const onceki = soruNo > 0 ? sev.sorular[soruNo - 1][0] : "";
    if (soruNo === 0) bekle(() => konus("D01"), 400);
    else if (onceki === "ornek") bekle(() => konus("D10"), 400);
    adimBasla(0);
  }

  // ---------- adımlar ----------
  const YONERGE = [
    () => "Önce birlikleri bul! Kaç onluk, kaç birlik var?",
    () => `${b} çıkaracağız. Önce ${BIR} birliği çıkaralım! Sonra kaç kalır?`,
    () => `Önce ${BIR} birliği çıkar, 10'a geri dön!`,
    () => "Şimdi kalanı köprüden çıkar!",
  ];
  const SESI = ["D02", "D03", "D04", "D06"];
  function ipucuMetni() {
    if (tur === "zihin") return "Önce birlikleri çıkar, 10'a geri dön, kalanı çıkar!";
    return [
      `${a}${A.ekDe[a]} 1 onluk var: köprüdeki 10 mavi taş. Turuncu kristaller birlikler.`,
      `${ni(b)} iki parçaya ayır: önce birlikler (${BIR}), sonra kalan parça.`,
      "Turuncu kristallere ya da düğmeye dokun!",
      "10'dan sonraki parçayı çıkar. Köprüden o kadar taş eksilir.",
    ][adim];
  }
  function adimBasla(i) {
    adim = i; adimYanlis = 0; faz = "soru"; seritCiz();
    gorsel.querySelectorAll(".odak").forEach(e => e.classList.remove("odak"));
    const sesli = tur === "rehber" || (tur === "bul" && i === 1) || (tur === "bul" && i === 0 && soruNo > 0);
    if (sesli) { balonGoster(YONERGE[i](), 2800); if (!(i === 0 && (soruNo === 0 || sev.sorular[soruNo - 1][0] === "ornek"))) bekle(() => konus(SESI[i]), 150); }
    else if (i === 0 && soruNo > 0 && tur === "kendim") { /* kendim: yönerge yok */ }
    if (i === 0) {
      denklem(`${a} = 10 + ${kutu(false)}`); sayiDugmeleri();
      $("kristaller").classList.add("odak");
    } else if (i === 1) {
      denklem(`<span class="kirmizi-y">${b}</span> = <span class="turuncu-y">${ONCE}</span> + ${kutu(false)}`); sayiDugmeleri();
      $("agac").classList.add("odak");
    } else if (i === 2) {
      denklem(`${a} − <span class="turuncu-y">${BIR}</span> = 10`); geriDugmesi();
      $("kristaller").classList.add("odak");
    } else if (i === 3) {
      denklem(`10 − <span class="mavi-y">${SONRA}</span> = ${kutu(false)}`); sayiDugmeleri();
      gorsel.querySelector(".taslar").classList.add("odak");
    }
  }
  function adimBitti() {
    faz = "gecis"; goster("sayilar", false);
    if (adim === 0) {
      denklem(`${a} = 10 + ${kutu(true, BIR)}`);
      $("agac").classList.remove("saklı");
      bekle(() => adimBasla(1), 1200);
    } else if (adim === 1) {
      denklem(`<span class="kirmizi-y">${b}</span> = <span class="turuncu-y">${ONCE}</span> + ${kutu(true, SONRA)}`);
      $("agSonra").textContent = SONRA; $("agSonra").classList.add("dolu", "mavi-k");
      if (tur === "bul") { adim = 2; bekle(() => soruBitti(`Harika! ${b} = ${ONCE} + ${SONRA}`), 500); return; }
      bekle(() => adimBasla(2), 1200);
    } else if (adim === 3) {
      tasCarpi();
      denklem(`10 − <span class="mavi-y">${SONRA}</span> = ${kutu(true, SONUC)}`);
      bekle(sonucGoster, 600 + SONRA * 160);
    }
  }
  function sonucGoster() {
    adim = 4; seritCiz(); adim = 5;
    denklem(`${a} − ${b} = <span class="kutu dolu altin">${SONUC}</span>`);
    soruBitti(`Önce ${BIR}, sonra ${SONRA} çıkardık. Geriye ${SONUC} kaldı!`);
  }
  // ③ 10'a geri dön: birlik kristallerine ✕
  function geriDon() {
    if (faz !== "soru" || adim !== 2) return; PV.Ses.hazirla();
    faz = "gecis"; goster("sayilar", false); balonKapat();
    kristalCarpi();
    bekle(() => {
      gorsel.querySelector(".tabela10").classList.add("parla"); PV.Ses.cal("ding", .8);
      if (tur !== "ornek") konus("D05");
      balonGoster("10'a geri döndük!", 1800, true);
    }, 300 + BIR * 160);
    bekle(() => { if (tur === "ornek") return; adimBasla(3); }, 2300 + BIR * 160);
  }
  // sayı seçimi
  function beklenen() { return tur === "zihin" ? SONUC : adim === 0 ? BIR : adim === 1 ? SONRA : adim === 3 ? SONUC : null; }
  function sec(v, btn) {
    if (faz !== "soru") return; PV.Ses.hazirla();
    if (v === beklenen()) {
      btn.classList.add("dogru"); PV.Ses.cal("ding", .6);
      if (tur === "zihin") { denklem(`${a} − ${b} = ${kutu(true, SONUC)}`); goster("sayilar", false); return soruBitti(`Harika! ${a} − ${b} = ${SONUC}`); }
      return adimBitti();
    }
    yanlis++; adimYanlis++; btn.classList.add("yanlis"); btn.disabled = true; PV.Ses.cal("tik", .8); K.sasir();
    if (adimYanlis === 1) {
      konus(adim === 0 && tur !== "zihin" ? "D08" : "G09");
      balonGoster(tur === "kendim" ? YONERGE[adim]() : "Bir daha düşün bakalım!", 2600);
    } else ipucu(true);
  }

  // ---------- seviye 2 ÖRNEK ----------
  function ornekOynat() {
    faz = "ornek"; K.dusun(false); goster("sayilar", false); goster("ipucu", false);
    const ad = [], T = 3300;
    bekle(() => konus("D09"), 300);
    const adimGoster = (i, fn, metin) => ad.push(() => { adim = i; seritCiz(); fn(); balonGoster(metin, T - 300); });
    denklem(`${a} − ${b} = ?`);
    adimGoster(0, () => { denklem(`${a} = 10 + ${kutu(true, BIR)}`); $("agac").classList.remove("saklı"); }, `${a}${A.ekDe[a]} 1 onluk ve ${BIR} birlik var!`);
    adimGoster(1, () => { denklem(`<span class="kirmizi-y">${b}</span> = <span class="turuncu-y">${ONCE}</span> + ${kutu(true, SONRA)}`); $("agSonra").textContent = SONRA; $("agSonra").classList.add("dolu", "mavi-k"); },
      `${b} çıkaracağız: önce ${ONCE}, sonra ${SONRA}.`);
    adimGoster(2, () => { denklem(`${a} − <span class="turuncu-y">${BIR}</span> = 10`); adim = 2; faz = "soru"; geriDon(); faz = "ornek"; }, `Önce ${BIR} birliği çıkardık: ${a} − ${BIR} = 10`);
    adimGoster(3, () => { tasCarpi(); denklem(`10 − <span class="mavi-y">${SONRA}</span> = ${kutu(true, SONUC)}`); }, `Köprüden ${SONRA} taş çıkardık: 10 − ${SONRA} = ${SONUC}`);
    ad.push(() => { adim = 4; seritCiz(); adim = 5; denklem(`${a} − ${b} = <span class="kutu dolu altin">${SONUC}</span>`); soruBitti(`Sonuç: ${a} − ${b} = ${SONUC}. Şimdi sıra sende!`); });
    ad.forEach((f, i) => bekle(f, 1400 + i * T));
  }

  // ---------- seviye 5: zihinden ----------
  function zihinBaslat() {
    adim = 0; seritCiz(); K.dusun(true);
    gorsel.appendChild(el("div", "zihin-not", "🙈 Ellerini arkana sakla!<br><small>Birlikleri çıkar → 10'a geri dön → kalanı çıkar</small>"));
    denklem(`${a} − ${b} = ${kutu(false)}`); sayiDugmeleri();
    if (soruNo === 0) bekle(() => konus("D12"), 400);
  }

  // ---------- soru sonu ----------
  function soruBitti(mesaj) {
    faz = "dogru"; if (!yanlis && tur !== "ornek") ilkDenemede++;
    goster("sayilar", false); seritCiz();
    PV.Ses.cal("ding", .9); bekle(() => PV.Ses.cal("kutlama", .45), 220);
    K.dusun(false); K.sevin();
    const ses = tur === "zihin" ? (soruNo % 4 === 3 ? "R07" : null) : tur === "bul" ? (soruNo % 2 ? "R07" : "R06")
      : (tur === "kendim" && soruNo === 2) ? "D14" : tur === "ornek" ? null : "D07";
    if (ses) bekle(() => konus(ses), 250);
    balonGoster(mesaj, 0, true);
    soruNo++; yapraklar();
    const ms = tur === "zihin" ? 1400 : tur === "ornek" ? 4200 : ses === "D14" ? 4200 : 3400;
    bekle(() => { balonKapat(); soruNo >= sev.sorular.length ? seviyeSonu() : soruBaslat(); }, ms);
  }
  function ipucu(otomatik) {
    if (!sev || faz !== "soru") return;
    balonGoster(`<b>İpucu:</b> ${ipucuMetni()}`, 4200);
    const hedef = tur === "zihin" ? ".zihin-not" : ["#kristaller", "#agac", "#kristaller", ".taslar"][adim];
    gorsel.querySelectorAll(hedef).forEach(e => { e.classList.remove("ipucu-parla"); void e.offsetWidth; e.classList.add("ipucu-parla"); });
    if (!otomatik) PV.Ses.cal("pop", .5);
  }
  $("ipucu").onclick = () => { PV.Ses.hazirla(); ipucu(false); };

  // ---------- seviye sonu ----------
  function seviyeSonu() {
    faz = "bitis"; const sureSn = sev.sure ? Math.round((performance.now() - sureBas) / 1000) : 0; sureDur();
    tur = ""; oyunArayuzu(false); balonKapat(); K.normal();
    const oran = ilkDenemede / puanli(sev), yildiz = oran >= .9 ? 3 : oran >= .6 ? 2 : 1;
    PV.Kayit.seviyeBitti(sev.id, yildiz); PV.Ses.cal("kutlama", .8);
    $("bitisBaslik").textContent = `Seviye ${sev.no} tamam!`;
    $("yildizlar").innerHTML = [0, 1, 2].map(j => `<span class="${j < yildiz ? "" : "bos"}">★</span>`).join("");
    const son = sev._i === A.seviyeler.length - 1;
    let sureMetin = "";
    if (sev.sure) { const r = rekorOku(), yeni = !r || sureSn < r; if (yeni) rekorYaz(sureSn); sureMetin = ` Süren: ${sureSn} sn${yeni ? " – YENİ REKOR!" : ` (rekor ${r} sn)`}.`; }
    $("bitisMetin").innerHTML = (son ? "Aferin, Geri Dönüş Ustası! " : "Aferin! ") + `${puanli(sev)} sorunun ${ilkDenemede} tanesini ilk denemede buldun.` + sureMetin
      + `<br><span class="kopuk-soz">Köpük: “Önce birlikleri bul! Sayıyı parçala, 10'a geri dön, kalanı çıkar!”</span>`;
    $("btnSonraki").classList.toggle("gizli", son);
    bekle(() => konus(son ? "D13" : "D11"), 600);
    goster("bitis", true);
  }
  $("btnSeviyeler").onclick = () => seviyeEkrani();
  $("btnSonraki").onclick = () => {
    const i = sev._i + 1, s = A.seviyeler[i];
    if (!PV.Uyelik.erisimVar(s)) { goster("bitis", false); return kilitUyari(PV.Uyelik.kilitMesaji); }
    seviyeBaslat(i);
  };
  $("basla").onclick = () => { PV.Ses.hazirla(); goster("giris", false); seviyeEkrani(); };

  // ---------- başlangıç ----------
  oyunArayuzu(false);
  // TEST: #test-<seviye>-<soru>-<adımlar>  adımlar virgülle: n<değer> = sayı düğmesi · g = birlikleri çıkar (10'a geri dön)
  const tm = location.hash.match(/^#test-(\d+)-(\d+)-?([\w,]*)$/);
  if (tm) {
    goster("giris", false); seviyeBaslat(+tm[1]); soruNo = +tm[2]; soruBaslat();
    (tm[3] ? tm[3].split(",") : []).forEach((s, k) => bekle(() => {
      if (s[0] === "n") { const bt = [...document.querySelectorAll(".sayi")].find(x => x.textContent === s.slice(1)); if (bt && !bt.disabled) bt.click(); }
      else if (s === "g") { const g = $("btnGeri"); if (g) g.click(); }
    }, 1200 + k * 2600));
  } else if (location.hash === "#menu") { goster("giris", false); seviyeEkrani(); }
})();
