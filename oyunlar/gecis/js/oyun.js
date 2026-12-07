/* Polvikland · Köprüden Geçiyoruz v001 – oyun akışı. Kitap 2 Tema 4e (s.67–71) eldeli toplama.
   SABİT SIRA: ① Büyük sayı → ② Kankasını Bul → ③ Parçala → ④ Köprüye Gönder → ⑤ Kalanı Ekle → ⑥ Sonuç
   Görsel = kitaptaki köprü: 10 taşlı köprü, MAVİ taşlar = büyük sayı, TURUNCU kristaller = gelen (küçük) sayı;
   kankası köprüye gider, kalanı dışarıda kalır. Sayı ağacı küçük sayının altında: küçük = kanka + kalan.
   KURALLAR: rakamlar sabit (ayarlar.js); yanlışta cevap SÖYLENMEZ/gösterilmez; "boş" denmez; saydırma yok;
   örnek çözüm (seviye 2) hiçbir zaman yarıda kalmaz. */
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
  const kankasi = n => n + A.ekIn[n] + " kankası";          // "8'in kankası"
  const ni = n => n + A.ekI[n];                              // "8'i", "5'i"
  const el = (etiket, sinif, ic) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (ic != null) e.innerHTML = ic; return e; };

  // ---------- ses / tam ekran / menü ----------
  function sesDugmesi() { const b = $("btnSes"); b.textContent = PV.Ses.acik() ? "🔊" : "🔇"; b.classList.toggle("kapali", !PV.Ses.acik()); }
  $("btnSes").onclick = () => { PV.Ses.hazirla(); PV.Ses.ayarla(!PV.Ses.acik()); sesDugmesi(); };
  sesDugmesi();
  if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) $("btnTam").classList.add("gizli");
  $("btnTam").onclick = () => {
    const d = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (d.requestFullscreen || d.webkitRequestFullscreen).call(d).then?.(() => screen.orientation?.lock?.("landscape").catch(() => {})).catch?.(() => {});
  };
  // ---------- çıkış: Esc, 🏠 düğmesi, bitiş ekranı → sitenin Oyunlar sayfası (kullanıcı isteği 07.12) ----------
  const OYUNLAR = location.protocol === "file:" ? "https://polvikland.github.io/#oyunlar" : "/#oyunlar";
  const cik = () => { iptal(); location.href = OYUNLAR; };
  $("btnCik").onclick = cik; $("btnOyunlar").onclick = cik;
  addEventListener("keydown", e => { if (e.key === "Escape" && !(document.fullscreenElement || document.webkitFullscreenElement)) cik(); });
  $("btnMenu").onclick = () => { PV.Ses.hazirla(); seviyeEkrani(); };

  // ---------- durum ----------
  let sev = null, soruNo = 0, q = null, tur = "", faz = "giris", adim = 0, yanlis = 0, adimYanlis = 0, ilkDenemede = 0;
  let a = 0, b = 0, BUY = 0, KUC = 0, KANKA = 0, KALAN = 0, TOP = 0;
  let sureBas = 0, sureTik = null;
  const rekorAnahtar = "polvikland.kopruden-geciyoruz.rekor";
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

  // ---------- süre (Köprü Ustası) ----------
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
    const son = tur === "bul" ? 2 : 6;
    A.adimlar.forEach((ad, i) => {
      const d = el("div", "adim" + (i < adim ? " bitti" : i === adim && i < son ? " aktif" : "") + (i >= son ? " pasif" : ""), `${"①②③④⑤⑥"[i]} ${ad}${i < adim ? " ✓" : ""}`);
      s.appendChild(d);
    });
  }
  // köprü: "10" tabelası + 10 taş yuvası (mavi = büyük sayı, turuncu = köprüye gelen kanka) + kemer + dışarıdaki turuncu kristaller
  function kopruCiz(kristal) {
    const k = el("div", "kopru-alan");
    k.innerHTML = `<div class="tabela10">10</div>`
      + `<svg class="kemer10" viewBox="0 0 820 330" aria-hidden="true"><path d="M60 320 Q410 40 760 320" fill="none" stroke="#8a5a2b" stroke-width="20" stroke-linecap="round"/>`
      + [150, 230, 310, 510, 590, 670].map(x => { const y = 320 - (1 - Math.pow((x - 410) / 350, 2)) * 140; return `<line x1="${x}" y1="152" x2="${x}" y2="${y}" stroke="#d6a768" stroke-width="9"/>`; }).join("")
      + `</svg><div class="tahta"></div>`;
    const t = el("div", "taslar"); for (let i = 0; i < 10; i++) t.appendChild(el("div", "tas")); k.appendChild(t);
    if (kristal) {
      const kr = el("div", "kristaller"); kr.id = "kristaller";
      for (let i = 0; i < KUC; i++) kr.appendChild(el("div", "kristal gizli"));
      kr.onclick = () => { if (faz === "soru" && adim === 3) gonder(); };
      k.appendChild(kr);
    }
    gorsel.appendChild(k);
  }
  function agacCiz() {
    const g = el("div", "agac saklı"); g.id = "agac";   // büyük sayı seçilmeden görünmez (küçüğü ele vermesin)
    g.innerHTML = `<div class="agac-kok">${KUC}</div>`
      + `<svg class="agac-dal" viewBox="0 0 380 110" aria-hidden="true"><path d="M190 4 L80 104 M190 4 L300 104" stroke="#e8780f" stroke-width="9" stroke-linecap="round" fill="none"/></svg>`
      + `<div class="agac-yap"><div><span class="kutu" id="agKanka"></span><small>kanka</small></div><div><span class="kutu" id="agKalan"></span><small>kalan</small></div></div>`;
    gorsel.appendChild(g);
  }
  const taslar = () => [...gorsel.querySelectorAll(".tas")];
  const kristaller = () => [...gorsel.querySelectorAll(".kristal")];
  function maviDoldur() { taslar().forEach((t, i) => { if (i < BUY) bekle(() => { t.classList.add("mavi", "belir"); PV.Ses.cal("pop", .25); }, i * 70); }); }
  function kristalGoster() { kristaller().forEach((c, i) => bekle(() => c.classList.remove("gizli"), 300 + i * 60)); }
  function turuncuDoldur() { taslar().forEach((t, i) => { if (i >= BUY) bekle(() => { t.classList.add("turuncu", "belir"); PV.Ses.cal("pop", .3); }, (i - BUY) * 140); }); }
  function denklem(html) { $("denklem").innerHTML = html; }
  const kutu = (dolu, v) => `<span class="kutu${dolu ? " dolu" : ""}">${dolu ? v : ""}</span>`;

  // sayı düğmeleri (1–9 ya da 11–18): yalnız sayılar, sıra sabit
  function sayiDugmeleri(min, max) {
    const s = $("sayilar"); s.innerHTML = ""; goster("sayilar", true);
    for (let v = min; v <= max; v++) { const bt = el("button", "sayi", String(v)); bt.onclick = () => sec(v, bt); s.appendChild(bt); }
  }
  function gonderDugmesi() {
    const s = $("sayilar"); s.innerHTML = ""; goster("sayilar", true);
    const bt = el("button", "buyuk gonder", "🌉 Köprüye gönder!"); bt.id = "btnGonder"; bt.onclick = () => gonder(); s.appendChild(bt);
  }

  // ---------- seviye / soru ----------
  function seviyeBaslat(i) {
    sev = A.seviyeler[i]; sev._i = i; soruNo = 0; ilkDenemede = 0;
    goster("seviyeler", false); goster("bitis", false); soruBaslat();
    if (sev.sure) sureBaslat();
  }
  function soruBaslat() {
    iptal(); q = sev.sorular[soruNo]; [tur, a, b] = q; yanlis = 0; adim = 0; faz = "soru"; K.normal(); balonKapat();
    BUY = Math.max(a, b); KUC = Math.min(a, b); KANKA = 10 - BUY; KALAN = KUC - KANKA; TOP = a + b;
    oyunArayuzu(true); yapraklar(); gorsel.innerHTML = ""; goster("sayilar", false);
    $("pano").className = "t-" + tur;
    $("soru").textContent = tur === "zihin" ? `Zihninden: ${a} + ${b} = ?` : `İşlemimiz: ${a} + ${b} = ?`;
    if (tur === "zihin") return zihinBaslat();
    kopruCiz(tur !== "bul");
    if (tur !== "bul") agacCiz();
    if (tur === "ornek") { gorsel.appendChild(el("div", "ornek-cip", "ÖRNEK")); return ornekOynat(); }
    K.dusun(true);
    if (soruNo === 0) bekle(() => konus(sev.sorular[0][0] === "ornek" ? "G11" : "G01"), 400);
    else if (sev.sorular[soruNo - 1][0] === "ornek") bekle(() => konus("G11"), 400);
    adimBasla(0);
  }

  // ---------- adımlar ----------
  const YONERGE = [
    () => "Önce büyük sayıyı bul!",
    () => `${kankasi(BUY)} kaç? Köprüyü ona tamamla!`,
    () => `${ni(KUC)} kanka ${KANKA} ile parçala!`,
    () => `Kanka ${KANKA}${A.ekI[KANKA]} köprüye gönder!`,
    () => "Şimdi on ve kalanı ekle!",
  ];
  const SESI = [null, "G02", "G03", "G04", "G06"];
  function ipucuMetni() {
    if (tur === "zihin") return "Büyüğün kankasını bul → küçüğü kanka ile parçala → 10'a kalanı ekle!";
    return [
      "İki sayıya bak: hangisi daha büyük? Önce BÜYÜĞÜN kankasını soracağız.",
      `Kanka Kartlarını hatırla: iki elini aç, ${BUY} parmağını kapat. Açık kalan parmaklar ${kankasi(BUY)}.`,
      `${ni(KUC)} iki parçaya ayır: bir parçası kanka ${KANKA}. Öbür parçası kalan.`,
      "Turuncu kristallere ya da düğmeye dokun!",
      "Köprü 10 oldu! 10 ve kalan birlikte kaç eder?",
    ][adim];
  }
  function adimBasla(i) {
    adim = i; adimYanlis = 0; faz = "soru"; seritCiz();
    gorsel.querySelectorAll(".odak").forEach(e => e.classList.remove("odak"));
    const rehber = tur === "rehber" || (tur === "bul" && i === 1);
    if (rehber && i > 0) { balonGoster(YONERGE[i](), 2800); if (!(soruNo === 0 && i === 0)) bekle(() => konus(SESI[i]), 150); }
    if (tur === "rehber" && i === 0 && soruNo > 0 && sev.sorular[soruNo - 1][0] !== "ornek") balonGoster(YONERGE[0](), 2200);
    if (tur === "bul" && i === 0 && soruNo > 0) balonGoster(YONERGE[0](), 2000);
    if (i === 0) {
      goster("sayilar", false);
      denklem(`<button class="op" data-v="${a}">${a}</button> + <button class="op" data-v="${b}">${b}</button> = ?`);
      $("denklem").querySelectorAll(".op").forEach(o => o.onclick = () => buyukSec(o));
    } else if (i === 1) {
      denklem(`<span class="mavi-y">${BUY}</span> + ${kutu(false)} = 10`); sayiDugmeleri(1, 9);
      gorsel.querySelector(".taslar").classList.add("odak");
    } else if (i === 2) {
      denklem(`<span class="turuncu-y">${KUC}</span> = ${KANKA} + ${kutu(false)}`); sayiDugmeleri(1, 9);
      $("agac").classList.add("odak");
    } else if (i === 3) {
      denklem(`<span class="mavi-y">${BUY}</span> + <span class="turuncu-y">${KANKA}</span> = 10`); gonderDugmesi();
      $("kristaller").classList.add("odak");
    } else if (i === 4) {
      denklem(`10 + <span class="turuncu-y">${KALAN}</span> = ${kutu(false)}`); sayiDugmeleri(11, 18);
    }
  }
  function adimBitti() {
    faz = "gecis"; goster("sayilar", false);
    if (adim === 0) { maviDoldur(); kristalGoster(); $("agac")?.classList.remove("saklı"); bekle(() => adimBasla(1), 1300); }
    else if (adim === 1) {
      denklem(`<span class="mavi-y">${BUY}</span> + ${kutu(true, KANKA)} = 10`);
      if (tur === "bul") { adim = 2; turuncuDoldur(); bekle(() => soruBitti(`Harika! ${kankasi(BUY)} ${KANKA}!`), 300 + KANKA * 140); return; }
      $("agKanka").textContent = KANKA; $("agKanka").classList.add("dolu", "turuncu-k");
      bekle(() => adimBasla(2), 1200);
    }
    else if (adim === 2) {
      denklem(`<span class="turuncu-y">${KUC}</span> = ${KANKA} + ${kutu(true, KALAN)}`);
      $("agKalan").textContent = KALAN; $("agKalan").classList.add("dolu");
      kristaller().forEach((c, i) => c.classList.add(i < KANKA ? "kanka-grup" : "kalan-grup"));
      const ilkKalan = kristaller()[KANKA]; if (ilkKalan) ilkKalan.classList.add("ayrik");
      bekle(() => adimBasla(3), 1300);
    }
    else if (adim === 4) {
      denklem(`10 + <span class="turuncu-y">${KALAN}</span> = ${kutu(true, TOP)}`);
      bekle(sonucGoster, 1200);
    }
  }
  function sonucGoster() {
    adim = 5; seritCiz(); adim = 6;
    denklem(`${a} + ${b} = <span class="kutu dolu altin">${TOP}</span>`);
    soruBitti(`Köprüden geçtik! ${a} + ${b} = ${TOP}`);
  }
  // ① büyük sayı
  function buyukSec(o) {
    if (faz !== "soru" || adim !== 0) return; PV.Ses.hazirla();
    const v = +o.dataset.v;
    if (v === BUY) {
      $("denklem").querySelectorAll(".op").forEach(x => { x.disabled = true; x.classList.add(+x.dataset.v === BUY ? "mavi" : "turuncu"); });
      PV.Ses.cal("ding", .6); adimBitti();
    } else {
      yanlis++; adimYanlis++; PV.Ses.cal("tik", .8); K.sasir();
      o.classList.remove("salla"); void o.offsetWidth; o.classList.add("salla");
      konus("G08"); balonGoster(adimYanlis > 1 ? ipucuMetni() : "Bir daha bak! Hangisi daha büyük?", 3000);
    }
  }
  // ②③⑤ ve zihin: sayı seçimi
  function beklenen() { return tur === "zihin" ? TOP : adim === 1 ? KANKA : adim === 2 ? KALAN : adim === 4 ? TOP : null; }
  function sec(v, btn) {
    if (faz !== "soru") return; PV.Ses.hazirla();
    if (v === beklenen()) {
      btn.classList.add("dogru"); PV.Ses.cal("ding", .6);
      if (tur === "zihin") { denklem(`${a} + ${b} = ${kutu(true, TOP)}`); goster("sayilar", false); return soruBitti(`Harika! ${a} + ${b} = ${TOP}`); }
      return adimBitti();
    }
    yanlis++; adimYanlis++; btn.classList.add("yanlis"); btn.disabled = true; PV.Ses.cal("tik", .8); K.sasir();
    if (adimYanlis === 1) { konus("G09"); balonGoster(tur === "kendim" ? YONERGE[adim]() : "Bir daha düşün bakalım!", 2600); }
    else ipucu(true);
  }
  // ④ köprüye gönder: kanka kristalleri köprüdeki turuncu yuvalara uçar, köprü 10 olur
  function gonder() {
    if (faz !== "soru" || adim !== 3) return; PV.Ses.hazirla();
    faz = "gecis"; goster("sayilar", false); balonKapat();
    kristaller().forEach((c, i) => { if (i < KANKA) bekle(() => c.classList.add("gitti"), i * 140); });
    turuncuDoldur();
    bekle(() => {
      gorsel.querySelector(".tabela10").classList.add("parla"); PV.Ses.cal("ding", .8);
      if (tur !== "ornek") konus("G05");
      balonGoster("Köprü tamam, 10 oldu!", 1800, true);
    }, 300 + KANKA * 140);
    bekle(() => { if (tur === "ornek") return; adimBasla(4); }, 2300 + KANKA * 140);
  }

  // ---------- seviye 2 ÖRNEK: Köpük 6 adımı kendisi yapar (yarıda kalmaz) ----------
  function ornekOynat() {
    faz = "ornek"; K.dusun(false); goster("sayilar", false); goster("ipucu", false);
    const ad = [], T = 3200;
    bekle(() => konus("G10"), 300);
    const adimGoster = (i, fn, metin) => ad.push(() => { adim = i; seritCiz(); fn(); balonGoster(metin, T - 300); });
    denklem(`${a} + ${b} = ?`);
    adimGoster(0, () => { denklem(`${a} + <span class="mavi-y">${b}</span> = ?`); maviDoldur(); kristalGoster(); $("agac").classList.remove("saklı"); }, `Büyük sayı ${BUY}. Köprüde ${BUY} mavi taş!`);
    adimGoster(1, () => { denklem(`<span class="mavi-y">${BUY}</span> + ${kutu(true, KANKA)} = 10`); $("agKanka").textContent = KANKA; $("agKanka").classList.add("dolu", "turuncu-k"); }, `${kankasi(BUY)} ${KANKA}.`);
    adimGoster(2, () => {
      denklem(`<span class="turuncu-y">${KUC}</span> = ${KANKA} + ${kutu(true, KALAN)}`); $("agKalan").textContent = KALAN; $("agKalan").classList.add("dolu");
      kristaller().forEach((c, i) => c.classList.add(i < KANKA ? "kanka-grup" : "kalan-grup")); kristaller()[KANKA]?.classList.add("ayrik");
    }, `${ni(KUC)} ${KANKA} ile parçala: ${KUC} = ${KANKA} + ${KALAN}`);
    adimGoster(3, () => { denklem(`<span class="mavi-y">${BUY}</span> + <span class="turuncu-y">${KANKA}</span> = 10`); adim = 3; faz = "soru"; gonder(); faz = "ornek"; }, `Kanka ${KANKA} köprüye gider: ${BUY} + ${KANKA} = 10`);
    adimGoster(4, () => denklem(`10 + <span class="turuncu-y">${KALAN}</span> = ${kutu(true, TOP)}`), `10 ve kalan ${KALAN}: 10 + ${KALAN} = ${TOP}`);
    ad.push(() => { adim = 5; seritCiz(); adim = 6; denklem(`${a} + ${b} = <span class="kutu dolu altin">${TOP}</span>`); soruBitti(`Sonuç: ${a} + ${b} = ${TOP}. Şimdi sıra sende!`); });
    ad.forEach((f, i) => bekle(f, 1600 + i * T));
  }

  // ---------- seviye 5: Köprü Ustası (zihinden) ----------
  function zihinBaslat() {
    adim = 0; seritCiz(); K.dusun(true);
    gorsel.appendChild(el("div", "zihin-not", "🙈 Ellerini arkana sakla!<br><small>Büyüğün kankası → parçala → 10'a kalanı ekle</small>"));
    denklem(`${a} + ${b} = ${kutu(false)}`); sayiDugmeleri(11, 18);
    if (soruNo === 0) bekle(() => konus("G13"), 400);
  }

  // ---------- soru sonu ----------
  function soruBitti(mesaj) {
    faz = "dogru"; if (!yanlis && tur !== "ornek") ilkDenemede++;
    goster("sayilar", false); seritCiz();
    PV.Ses.cal("ding", .9); bekle(() => PV.Ses.cal("kutlama", .45), 220);
    K.dusun(false); K.sevin();
    const ses = tur === "zihin" ? (soruNo % 4 === 3 ? "R07" : null) : tur === "bul" ? (soruNo % 2 ? "R07" : "R06")
      : (tur === "kendim" && soruNo === 2) ? "G15" : tur === "ornek" ? null : "G07";
    if (ses) bekle(() => konus(ses), 250);
    balonGoster(mesaj, 0, true);
    soruNo++; yapraklar();
    const ms = tur === "zihin" ? 1400 : tur === "ornek" ? 4200 : ses === "G15" ? 4400 : 3400;
    bekle(() => { balonKapat(); soruNo >= sev.sorular.length ? seviyeSonu() : soruBaslat(); }, ms);
  }
  function ipucu(otomatik) {
    if (!sev || faz !== "soru") return;
    balonGoster(`<b>İpucu:</b> ${ipucuMetni()}`, 4200);
    const hedef = tur === "zihin" ? ".zihin-not" : [".op", ".taslar", "#agac", "#kristaller", ".tabela10"][adim];
    (tur === "zihin" || adim > 0 ? gorsel : $("denklem")).querySelectorAll(hedef).forEach(e => { e.classList.remove("ipucu-parla"); void e.offsetWidth; e.classList.add("ipucu-parla"); });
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
    $("bitisMetin").innerHTML = (son ? "Aferin, Köprü Ustası! " : "Aferin! ") + `${puanli(sev)} sorunun ${ilkDenemede} tanesini ilk denemede buldun.` + sureMetin
      + `<br><span class="kopuk-soz">Köpük: “Önce büyüğün kankası, sonra parçala, köprüden geç!”</span>`;
    $("btnSonraki").classList.toggle("gizli", son);
    bekle(() => konus(son ? "G14" : "G12"), 600);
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
  // TEST: #test-<seviye>-<soru>-<adımlar>  adımlar virgülle: o<değer> = işlemdeki sayıya dokun · n<değer> = sayı düğmesi · g = köprüye gönder
  const tm = location.hash.match(/^#test-(\d+)-(\d+)-?([\w,]*)$/);
  if (tm) {
    goster("giris", false); seviyeBaslat(+tm[1]); soruNo = +tm[2]; soruBaslat();
    (tm[3] ? tm[3].split(",") : []).forEach((s, k) => bekle(() => {
      if (s[0] === "o") { const o = [...document.querySelectorAll(".op")].find(x => x.dataset.v === s.slice(1)); if (o) o.click(); }
      else if (s[0] === "n") { const bt = [...document.querySelectorAll(".sayi")].find(x => x.textContent === s.slice(1)); if (bt && !bt.disabled) bt.click(); }
      else if (s === "g") { const g = $("btnGonder"); if (g) g.click(); }
    }, 1200 + k * 2600));
  } else if (location.hash === "#menu") { goster("giris", false); seviyeEkrani(); }
})();
