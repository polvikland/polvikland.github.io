/* Polvikland · Nilüfer Zıplama v005 – oyun akışı (v005: Köpük konuşur R01–R16 + eylem pozları; v006: ağız hareketi, ara kareler, ıslak bekleme +2 sn) (Köpük hareketleri: kopuk.js, göl/kamera: dunya.js).
   Akış: Seviye seç → her soru: (1) TAHMİN (3 seçenek) → (2) Köpük'ü +1/+2 ile zıplat → doğru nilüfer = kutlama
         → seviye sonu: yıldız (doğru tahmin oranı) + kayıt.
   KURAL: rakamlar asla rastgele değil; seçenekler hesapla üretilir; doğru seçenek hep ortada durmaz. */
(function () {
  "use strict";
  const A = PV.AYAR, $ = id => document.getElementById(id);
  const PED_X = [176, 506, 836, 1164, 1494], PED_Y = 585;      // AP3 görselindeki 5 nilüferin merkezi / ayak hizası
  const K = PV.Kopuk, DN = PV.Dunya;

  const sahne = $("sahne"), svg = $("yaylar"), balon = $("balon");

  // ---------- ekrana sığdırma ----------
  function sigdir() {
    const vv = window.visualViewport, w = vv ? vv.width : innerWidth, h = vv ? vv.height : innerHeight;
    const k = Math.min(w / 1672, h / 941);
    sahne.style.transform = `scale(${k})`;
    const dikey = h > w && w < 900;
    $("cevir").classList.toggle("gizli", !dikey || dikeyKabul);
  }
  let dikeyKabul = false;
  addEventListener("resize", sigdir); addEventListener("orientationchange", () => setTimeout(sigdir, 200));
  if (window.visualViewport) visualViewport.addEventListener("resize", sigdir);
  $("btnDikey").onclick = () => { dikeyKabul = true; sigdir(); };
  // ekran genişliğine göre uygun arka plan (küçük ekrana küçük dosya)
  $("gol").src = (Math.max(screen.width, screen.height) * (devicePixelRatio || 1) > 1700) ? "gorsel/gol_1672.jpg" : "gorsel/gol_1280.jpg";
  sigdir();

  // ---------- durum ----------
  let sev = null, soruNo = 0, bas = 0, ekle = 0, konum = 0, mesgul = false, tahmin = null, dogruTahmin = 0, faz = "giris";
  const zamanlayicilar = new Set(); let selam = false;
  const konus = ad => { PV.Ses.konus(ad); if (PV.Ses.acik()) K.agiz(ad); };
  const bekle = (fn, ms) => { const t = setTimeout(() => { zamanlayicilar.delete(t); fn(); }, ms); zamanlayicilar.add(t); return t; };
  const hepsiniIptal = () => { zamanlayicilar.forEach(clearTimeout); zamanlayicilar.clear(); };

  function goster(id, acik) { $(id).classList.toggle("gizli", !acik); }
  function oyunArayuzu(acik) { ["ust", "dugmeler", "tarif"].forEach(i => goster(i, acik)); $("ipucu").classList.toggle("gizli", !acik); }
  function balonGoster(metin, ms = 2200, iyi = false) {
    balon.textContent = metin; balon.classList.add("acik"); balon.classList.toggle("iyi", iyi);
    clearTimeout(balonGoster.t); if (ms) balonGoster.t = setTimeout(() => balon.classList.remove("acik"), ms);
  }
  function balonKapat() { clearTimeout(balonGoster.t); balon.classList.remove("acik"); }
  function dugmeler(acik) { $("adim").disabled = $("cift").disabled = !acik; }

  // ---------- ses düğmesi / tam ekran ----------
  function sesDugmesi() { const b = $("btnSes"); b.textContent = PV.Ses.acik() ? "🔊" : "🔇"; b.classList.toggle("kapali", !PV.Ses.acik()); }
  $("btnSes").onclick = () => { PV.Ses.hazirla(); PV.Ses.ayarla(!PV.Ses.acik()); sesDugmesi(); };
  sesDugmesi();
  const tamDestek = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
  if (!tamDestek) $("btnTam").classList.add("gizli");
  $("btnTam").onclick = () => {
    const d = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (d.requestFullscreen || d.webkitRequestFullscreen).call(d).then?.(() => screen.orientation?.lock?.("landscape").catch(() => {})).catch?.(() => {});
  };
  $("btnMenu").onclick = () => { PV.Ses.hazirla(); seviyeEkrani(); };

  // ---------- seviye ekranı ----------
  function seviyeAcikMi(i) { return i === 0 || PV.Kayit.seviye(A.seviyeler[i - 1].id).bitti; }
  function seviyeEkrani() {
    hepsiniIptal(); faz = "menu"; oyunArayuzu(false); goster("tahmin", false); balonKapat();
    ["giris", "bitis"].forEach(i => goster(i, false)); goster("seviyeler", true);
    const k = $("kartlar"); k.innerHTML = "";
    A.seviyeler.forEach((s, i) => {
      const kayit = PV.Kayit.seviye(s.id), sirada = seviyeAcikMi(i), erisim = PV.Uyelik.erisimVar(s);
      const b = document.createElement("button"); b.className = "kart" + (sirada && erisim ? "" : " kilitli");
      const yildiz = [0, 1, 2].map(j => `<span class="${j < kayit.yildiz ? "" : "bos"}">★</span>`).join("");
      const etiket = A.KILIT_AKTIF ? (s.ucretsiz ? `<span class="etiket ucretsiz">Ücretsiz</span>` : `<span class="etiket">Üyelik</span>`) : "";
      b.innerHTML = `${etiket}<div class="no">Seviye ${s.no}${sirada && erisim ? "" : " 🔒"}</div><div class="ad">${s.ad}</div>`
        + `<div class="hamle">${s.hamle}</div><div class="y">${yildiz}</div>`;
      b.onclick = () => {
        PV.Ses.hazirla();
        if (!erisim) return kilitUyari(PV.Uyelik.kilitMesaji);
        if (!sirada) return kilitUyari(`Önce Seviye ${i}'i bitir, sonra burası açılır!`);
        seviyeBaslat(i);
      };
      k.appendChild(b);
    });
  }
  function kilitUyari(m) { goster("seviyeler", false); balonGoster(m, 2400); bekle(() => goster("seviyeler", true), 2400); }

  // ---------- soru akışı ----------
  function seviyeBaslat(i) {
    sev = A.seviyeler[i]; sev._i = i; soruNo = 0; dogruTahmin = 0;
    goster("seviyeler", false); goster("bitis", false); oyunArayuzu(true); soruBaslat();
  }
  function yapraklar() {
    const y = $("yapraklar"); y.innerHTML = "";
    sev.sorular.forEach((_, i) => { const d = document.createElement("div"); d.className = "yaprak" + (i < soruNo ? " dolu" : ""); y.appendChild(d); });
  }
  function tabletler(acik) {
    const t = $("tabletler"); t.innerHTML = "";
    PED_X.forEach((x, i) => {
      const d = document.createElement("div"); d.id = "t" + i; d.style.left = x + "px";
      d.className = "tablet" + (i === 0 ? " altin" : acik ? "" : " soru"); d.textContent = (i === 0 || acik) ? bas + i : "?";
      t.appendChild(d);
    });
  }
  function tabletleriAc() {
    for (let i = 1; i < 5; i++) bekle(() => {
      const d = $("t" + i); d.className = "tablet belir"; d.textContent = bas + i; PV.Ses.cal("pop", .25);
    }, 120 * i);
  }
  function soruYaz(cevapli) { $("soru").innerHTML = cevapli ? `${bas} + ${ekle} = <span class="cevap">${bas + ekle}</span>` : `${bas} + ${ekle} = ?`; }
  function secenekler() {
    const c = bas + ekle; let d1 = c - 1, d2 = c + 1;
    if (d1 <= bas) d1 = c + 2; if (d2 > A.MAX_TOPLAM) d2 = c - 2; if (d2 <= bas) d2 = c + 2;
    const yanlis = [d1, d2].filter((v, i, a) => v !== c && v > bas && v <= A.MAX_TOPLAM && a.indexOf(v) === i).sort((x, y) => x - y);
    while (yanlis.length < 2) { const v = Math.max(c, ...yanlis) + 1; if (v <= A.MAX_TOPLAM + 2) yanlis.push(v); }
    const yer = [0, 2, 1][(sev._i + soruNo) % 3];               // doğru seçeneğin yeri döner
    const liste = yanlis.slice(0, 2); liste.splice(yer, 0, c);
    console.assert(liste.length === 3 && liste.filter(v => v === c).length === 1, "seçenek hatası", liste);
    return liste;
  }
  function soruBaslat() {
    hepsiniIptal(); [bas, ekle] = sev.sorular[soruNo]; konum = 0; mesgul = false; tahmin = null; faz = "tahmin";
    svg.innerHTML = "";
    tabletler(false); soruYaz(false); yapraklar(); K.koy(PED_X[0], PED_Y); dugmeler(false); balonKapat();
    $("dugmeler").style.visibility = "hidden";
    const s = $("secenekler"); s.innerHTML = "";
    secenekler().forEach(v => {
      const b = document.createElement("button"); b.className = "secenek"; b.textContent = v;
      b.onclick = () => tahminSec(v, b); s.appendChild(b);
    });
    goster("tahmin", true); K.dusun(true);
    if (!selam) { selam = true; konus("R01"); bekle(() => { if (faz === "tahmin") konus("R02"); }, 3300); }
    else bekle(() => { if (faz === "tahmin") konus("R02"); }, 350);
  }
  function tahminSec(v, btn) {
    if (faz !== "tahmin") return; faz = "zipla"; tahmin = v; PV.Ses.cal("pop", .6); K.dusun(false); konus("R03");
    [...$("secenekler").children].forEach(b => b.classList.toggle("soluk", b !== btn));
    btn.classList.add("dogru");
    bekle(() => {
      goster("tahmin", false); tabletleriAc(); $("dugmeler").style.visibility = "";
      balonGoster(`Tahminin ${v}! Hadi Köpük'ü zıplat, bakalım nereye konacak?`, 3000);
      bekle(() => dugmeler(true), 600);
    }, 700);
  }

  // ---------- zıplama ----------
  const xKonum = i => i <= 4 ? PED_X[i] : PED_X[4] + 330 * (i - 4);
  function yayCiz(x0, x1, tepe, renk, kalin) {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path"), y = PED_Y - 40;
    p.setAttribute("d", `M ${x0} ${y} Q ${(x0 + x1) / 2} ${y - tepe * 2} ${x1} ${y}`);
    p.setAttribute("fill", "none"); p.setAttribute("stroke", renk); p.setAttribute("stroke-width", kalin);
    p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-dasharray", "2 22"); svg.appendChild(p);
  }
  function zipla(adet) {
    if (mesgul || faz !== "zipla") return; mesgul = true; dugmeler(false); balonKapat();
    const i0 = konum, i1 = konum + adet, x0 = xKonum(i0), x1 = xKonum(i1);
    const tepe = adet === 2 ? 230 : 110, sure = adet === 2 ? 900 : 560;
    if (adet === 2) PV.Ses.cal("cift", 1);
    yayCiz(x0, Math.min(x1, 1640), tepe, adet === 2 ? "#ffd75a" : "#7fb6ff", adet === 2 ? 14 : 11);
    K.zipla(x0, x1, tepe, sure, PED_Y).then(() => {
      if (faz !== "zipla") return;
      if (adet === 1) PV.Ses.cal("tik", .9);
      DN.halka(x1, PED_Y + 6, adet === 2 ? 1.2 : .8); DN.niluferBas(i1, adet === 2 ? 1 : .6);
      konum = i1;
      if (konum > ekle) return indi();                 // fazla: inişi beklemeden şaşır
      K.kon().then(() => { if (faz === "zipla") indi(); });
    });
  }
  function indi() {
    if (konum === ekle) return dogru();
    if (konum > ekle) return fazla();
    mesgul = false; dugmeler(true);
    const kalan = ekle - konum; konus(kalan === 1 ? "R04" : "R05"); balonGoster(kalan === 1 ? "Bir tane daha!" : `Daha ${kalan} var!`, 1600);
  }
  function kivilcim(x, y, adet, sinif) {
    for (let k = 0; k < adet; k++) {                              // yalnız süs parçacıkları (rakam yok)
      const d = document.createElement("div"); d.className = sinif; sahne.appendChild(d);
      const a = k / adet * Math.PI * 2, r = 80 + (k % 4) * 35;
      d.style.left = x + "px"; d.style.top = y + "px";
      const an = d.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r - 60}px)`, opacity: 0 }],
        { duration: 900 + (k % 3) * 150, easing: "ease-out" });
      an.onfinish = () => d.remove();
    }
  }
  function dogru() {
    faz = "kutlama"; const c = bas + ekle, t = $("t" + konum); t.classList.add("altin", "parla");
    PV.Ses.cal("ding", .9); bekle(() => PV.Ses.cal("kutlama", .55), 250);
    DN.kivilcim(PED_X[konum], 640); DN.yakinlas(PED_X[konum]); K.sevin(); soruYaz(true);
    const tahminDogru = tahmin === c; if (tahminDogru) dogruTahmin++;
    bekle(() => konus(tahminDogru ? "R08" : (soruNo % 2 ? "R07" : "R06")), 300);
    const tarif = "";
    balonGoster(`Harika! ${bas} + ${ekle} = ${c}${tarif}` + (tahminDogru ? " ★ Tahminin de doğruydu!" : ` · Tahminin ${tahmin}, cevap ${c}!`), 0, true);
    soruNo++; yapraklar();
    bekle(() => { balonKapat(); soruNo >= sev.sorular.length ? seviyeSonu() : soruBaslat(); }, 3200);
  }
  function fazla() {
    faz = "dusme"; konus("R09");
    // v008: "Hoppala" yazısı kaldırıldı (kullanıcı) – Köpük sesle söylüyor, ekranda yazı yok
    K.sasirVeDus(PED_Y + 170).then(() => new Promise(ok => bekle(ok, 700))).then(() => {
      if (faz !== "dusme") return;
      konum = 0; svg.innerHTML = ""; DN.halka(PED_X[0], PED_Y + 6, 1);
      return K.sucikVeSilkelen(PED_X[0], PED_Y);
    }).then(() => {
      if (faz !== "dusme") return;
      faz = "zipla"; mesgul = false; dugmeler(true); konus("R10"); balonGoster(`İpucu: +${ekle} = ${A.tarif[ekle]}`, 2600);
    });
  }
  $("adim").onclick = () => zipla(1);
  $("cift").onclick = () => zipla(2);
  $("ipucu").onclick = () => {
    if (!sev) return; PV.Ses.hazirla();
    balonGoster(`+${ekle} = ${A.tarif[ekle]}`, 2600);
    konus({ 1: "R11", 2: "R12", 3: "R15", 4: "R16" }[ekle]);
  };

  // ---------- seviye sonu ----------
  function seviyeSonu() {
    faz = "bitis"; oyunArayuzu(false); goster("tahmin", false); balonKapat();
    const oran = dogruTahmin / sev.sorular.length, yildiz = oran >= .9 ? 3 : oran >= .5 ? 2 : 1;
    PV.Kayit.seviyeBitti(sev.id, yildiz); PV.Ses.cal("kutlama", .8);
    $("bitisBaslik").textContent = `Seviye ${sev.no} tamam!`;
    $("yildizlar").innerHTML = [0, 1, 2].map(j => `<span class="${j < yildiz ? "" : "bos"}">★</span>`).join("");
    const son = sev._i === A.seviyeler.length - 1;
    $("bitisMetin").textContent = (son ? "Aferin, Nilüfer Ustası! Bütün seviyeleri bitirdin. " : "Aferin! ")
      + `${sev.sorular.length} sorunun ${dogruTahmin} tanesini doğru tahmin ettin.`;
    $("btnSonraki").classList.toggle("gizli", son);
    bekle(() => konus("R13"), 700); if (!son) bekle(() => { if (faz === "bitis") konus("R14"); }, 3600);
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
  K.koy(PED_X[0], PED_Y); oyunArayuzu(false);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

  // test kancası: #test-<seviye>-<soru>-<tahminSırası>-<hamleler>  ör. #test-1-0-0-21
  const T = location.hash.match(/^#test-(\d+)-(\d+)-(\d)-(\d*)$/);
  if (T) {
    goster("giris", false); seviyeBaslat(+T[1]); soruNo = +T[2]; soruBaslat();
    setTimeout(() => $("secenekler").children[+T[3]].click(), 300);
    [...T[4]].forEach((h, k) => setTimeout(() => zipla(+h), 1800 + k * 2000));
  } else if (location.hash === "#menu") { goster("giris", false); seviyeEkrani(); }
  else if (location.hash === "#bitis") { goster("giris", false); seviyeBaslat(0); dogruTahmin = 5; seviyeSonu(); }
})();
