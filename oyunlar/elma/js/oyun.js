/* Polvikland · Elma Tabağı v001 – oyun akışı. Kitap 2 Tema 4 "Parçalama" (s.17–44) ile aynı dil ve aynı dört teknik.
   Her soru: bütün n, verilen parça p → çocuk diğer parçayı (n − p) 1…9 düğmelerinden seçer.
   KURALLAR: rakamlar rastgele değil (sorular ayarlar.js'te sabit); yanlışta cevap SÖYLENMEZ ve gösterilmez;
   ipucu yalnız kitaptaki yöntemi hatırlatır (kırmızılara bak, kalan cevaptır, aynası hazır…). */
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
  function balonGoster(m, ms = 2400, iyi = false) {
    balon.innerHTML = m; balon.classList.add("acik"); balon.classList.toggle("iyi", iyi);
    clearTimeout(balonGoster.t); if (ms) balonGoster.t = setTimeout(() => balon.classList.remove("acik"), ms);
  }
  const balonKapat = () => { clearTimeout(balonGoster.t); balon.classList.remove("acik"); };
  const ekli = n => n + A.ek[n];
  const el = (etiket, sinif, ic) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (ic != null) e.innerHTML = ic; return e; };
  const eller = m => m <= 5 ? [m] : [5, m - 5];                      // kitaptaki gibi: önce bir el dolu
  function elKutusu(m, etiket, sinif = "") {
    const k = el("div", "el-kutu " + sinif); const s = el("div", "eller");
    eller(m).forEach(v => { const i = el("img"); i.src = `gorsel/el/el_${v}.png`; i.alt = ""; s.appendChild(i); });
    k.appendChild(s); k.appendChild(el("div", "etiket", etiket)); return k;
  }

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
  $("btnMenu").onclick = () => { PV.Ses.hazirla(); seviyeEkrani(); };

  // ---------- durum ----------
  let sev = null, soruNo = 0, tur = "", n = 0, p = 0, yanlis = 0, ilkDenemede = 0, faz = "giris", sonTeknik = "";
  const cevap = () => n - p;
  function oyunArayuzu(acik) { ["ust", "pano", "sayilar", "ipucu"].forEach(i => goster(i, acik)); }

  // ---------- seviye ekranı ----------
  const seviyeAcik = i => i === 0 || PV.Kayit.seviye(A.seviyeler[i - 1].id).bitti;
  function seviyeEkrani() {
    iptal(); faz = "menu"; oyunArayuzu(false); balonKapat(); K.normal();
    goster("giris", false); goster("bitis", false); goster("seviyeler", true);
    const k = $("kartlar"); k.innerHTML = "";
    A.seviyeler.forEach((s, i) => {
      const kayit = PV.Kayit.seviye(s.id), sirada = seviyeAcik(i), erisim = PV.Uyelik.erisimVar(s);
      const b = el("button", "kart" + (sirada && erisim ? "" : " kilitli"));
      b.innerHTML = `<div class="no">Seviye ${s.no}${sirada && erisim ? "" : " 🔒"}</div><div class="ad">${s.ad}</div><div class="hamle">${s.alt}</div>`
        + `<div class="y">${[0, 1, 2].map(j => `<span class="${j < kayit.yildiz ? "" : "bos"}">★</span>`).join("")}</div>`;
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

  // ---------- soru ----------
  function seviyeBaslat(i) {
    sev = A.seviyeler[i]; sev._i = i; soruNo = 0; ilkDenemede = 0; sonTeknik = "";
    goster("seviyeler", false); goster("bitis", false); oyunArayuzu(true); soruBaslat();
    bekle(() => konus("E01"), 300);
  }
  function yapraklar() {
    const y = $("yapraklar"); y.innerHTML = "";
    sev.sorular.forEach((_, i) => y.appendChild(el("div", "yaprak" + (i < soruNo ? " dolu" : ""))));
  }
  function denklemYaz(dolu) {
    $("denklem").innerHTML = `${n} = ${p} + <span class="kutu${dolu ? " dolu" : ""}">${dolu ? cevap() : ""}</span>`
      + (tur === "sakla" ? `<small>saklanan</small>` : "");
  }
  function sayiDugmeleri() {
    const s = $("sayilar"); s.innerHTML = "";
    for (let v = 1; v <= 9; v++) { const b = el("button", "sayi", String(v)); b.onclick = () => sec(v, b); s.appendChild(b); }
  }
  function soruBaslat() {
    iptal(); [tur, n, p] = sev.sorular[soruNo]; yanlis = 0; faz = "soru"; K.normal(); balonKapat();
    yapraklar(); sayiDugmeleri(); denklemYaz(false);
    const T = A.teknik[tur];
    $("teknik").innerHTML = `<span class="cip ${tur}">${T.ad}</span>`;
    $("soru").textContent = tur === "sakla" ? `${n} vardı. Kaç parmak saklandı?` : `${ekli(n)} ${p} ile parçala!`;
    $("soru").classList.toggle("uzun", tur === "sakla");
    gorsel.innerHTML = ""; gorsel.className = "g-" + tur;
    ({ tepsi: ciztepsi, parmak: cizParmak, sakla: cizSakla, ayna: cizAyna })[tur]();
    K.dusun(true);
    if (tur !== sonTeknik) {                                     // yeni teknikte kısa hatırlatma (cevap içermez)
      sonTeknik = tur;
      const ilk = { tepsi: "Yeşil elmalar verilen parça.", parmak: "İki elinle göster, parçayı zıplat!", sakla: "Saklambaç! Kaç parmak saklandı?", ayna: "Birini bulursan aynası hazır!" }[tur];
      const gec = soruNo === 0 ? 2500 : 500;                     // ilk soruda önce E01 biter
      bekle(() => { balonGoster(`<b>${T.ad}:</b> ${ilk}`, 2800); konus(SES_TEKNIK[tur]); }, gec);
    }
  }

  const SES_TEKNIK = { tepsi: "E02", parmak: "E03", sakla: "E04", ayna: "E05" };
  // Elma Tabağı: 2×5 tepsi, ilk p elma yeşil (verilen parça), gerisi kırmızı
  function ciztepsi() {
    const t = el("div", "tepsi-kutu");
    for (let i = 0; i < 10; i++) {
      const g = el("div", "goz");
      if (i < n) { const e = el("img", "elma" + (i < p ? " yesil" : " kirmizi")); e.src = "gorsel/elma.png"; e.alt = "";
        e.style.animationDelay = (i * 90) + "ms"; g.appendChild(e); }
      t.appendChild(g);
    }
    gorsel.appendChild(t);
    const a = el("div", "aciklama", `<div><i class="nokta yesil"></i>verilen parça</div><div><i class="nokta kirmizi"></i>diğer parça</div><div class="butun">bütün: ${n}</div>`);
    gorsel.appendChild(a);
    for (let i = 0; i < n; i++) bekle(() => PV.Ses.cal("pop", .18), i * 90);
  }
  // Parmak Zıplatma: bütün → p parmak zıplar → kalan
  function cizParmak() {
    gorsel.appendChild(elKutusu(n, `bütün: ${n}`, "butun"));
    gorsel.appendChild(el("div", "ok", `${p} parmak<br>zıplar<br><b>↷</b>`));
    const z = elKutusu(p, `zıplayan: ${p}`, "ziplayan bekliyor"); gorsel.appendChild(z);
    const k = elKutusu(n - p, "kalan: ?", "kalan bekliyor"); k.id = "kalanKutu"; gorsel.appendChild(k);
    bekle(() => { z.classList.remove("bekliyor"); z.classList.add("zipla"); PV.Ses.cal("boing", .4); }, 700);
    bekle(() => k.classList.remove("bekliyor"), 1300);
  }
  // Saklambaç: n vardı, p parmak görünüyor, gerisi çalının arkasında
  function cizSakla() {
    gorsel.appendChild(el("div", "vardi", `<b>${n}</b><span>vardı</span>`));
    gorsel.appendChild(elKutusu(p, `görünen: ${p}`, "gorunen"));
    const c = el("div", "cali", "<span>?</span>"); c.id = "cali"; gorsel.appendChild(c);
  }
  // Ayna Kuralı: n'yi (n−p) ile → p (çözülmüş) | n'yi p ile → ?
  function cizAyna() {
    const sol = el("div", "ayna-kart cozulmus", `${ekli(n)} <b>${n - p}</b> ile → <span class="kutu dolu">${p}</span>`);
    const sag = el("div", "ayna-kart", `${ekli(n)} <b>${p}</b> ile → <span class="kutu" id="aynaKutu"></span>`);
    gorsel.appendChild(sol); gorsel.appendChild(el("div", "ayna-cizgi")); gorsel.appendChild(sag);
  }

  // ---------- cevap ----------
  function sec(v, btn) {
    if (faz !== "soru") return; PV.Ses.hazirla();
    if (v === cevap()) return dogru(btn);
    yanlis++; btn.classList.add("yanlis"); btn.disabled = true; PV.Ses.cal("tik", .8); K.sasir();
    if (yanlis === 1) { konus("E06"); balonGoster("Bir daha bak!", 1800); }
    else ipucu(true);
  }
  function dogru(btn) {
    faz = "dogru"; btn.classList.add("dogru"); if (!yanlis) ilkDenemede++;
    PV.Ses.cal("ding", .9); bekle(() => PV.Ses.cal("kutlama", .45), 220);
    denklemYaz(true); K.dusun(false); K.sevin(); bekle(() => konus(soruNo % 2 ? "R07" : "R06"), 250);
    if (tur === "tepsi") gorsel.querySelectorAll(".elma.kirmizi").forEach((e, i) => { e.style.animationDelay = (i * 80) + "ms"; e.classList.add("hopla"); });
    if (tur === "parmak") { const k = $("kalanKutu"); k.querySelector(".etiket").textContent = `kalan: ${cevap()}`; k.classList.add("parla"); }
    if (tur === "sakla") { const c = $("cali"); c.replaceWith(elKutusu(cevap(), `saklanan: ${cevap()}`, "saklanan parla")); }
    if (tur === "ayna") { const k = $("aynaKutu"); k.textContent = cevap(); k.classList.add("dolu"); }
    balonGoster(`Harika! ${n} = ${p} + ${cevap()}`, 0, true);
    soruNo++; yapraklar();
    bekle(() => { balonKapat(); soruNo >= sev.sorular.length ? seviyeSonu() : soruBaslat(); }, 3000);
  }
  function ipucu(otomatik) {
    if (!sev || faz !== "soru") return;
    balonGoster(`<b>İpucu:</b> ${A.teknik[tur].ipucu}`, 3400);
    const hedef = { tepsi: ".elma.kirmizi", parmak: "#kalanKutu", sakla: "#cali", ayna: ".ayna-kart.cozulmus" }[tur];
    gorsel.querySelectorAll(hedef).forEach(e => { e.classList.remove("ipucu-parla"); void e.offsetWidth; e.classList.add("ipucu-parla"); });
    if (!otomatik) PV.Ses.cal("pop", .5);
    konus(SES_TEKNIK[tur]);
  }
  $("ipucu").onclick = () => { PV.Ses.hazirla(); ipucu(false); };

  // ---------- seviye sonu ----------
  function seviyeSonu() {
    faz = "bitis"; oyunArayuzu(false); balonKapat(); K.normal();
    const oran = ilkDenemede / sev.sorular.length, yildiz = oran >= .9 ? 3 : oran >= .6 ? 2 : 1;
    PV.Kayit.seviyeBitti(sev.id, yildiz); PV.Ses.cal("kutlama", .8);
    $("bitisBaslik").textContent = `Seviye ${sev.no} tamam!`;
    $("yildizlar").innerHTML = [0, 1, 2].map(j => `<span class="${j < yildiz ? "" : "bos"}">★</span>`).join("");
    const son = sev._i === A.seviyeler.length - 1;
    $("bitisMetin").innerHTML = (son ? "Aferin, Parçalama Şampiyonu! " : "Aferin! ") + `${sev.sorular.length} sorunun ${ilkDenemede} tanesini ilk denemede buldun.`
      + `<br><span class="kopuk-soz">Köpük: “Parçaları birleştirince yine bütün olur. Elmalar kaybolmaz… ben yemezsem!”</span>`;
    $("btnSonraki").classList.toggle("gizli", son);
    bekle(() => konus(son ? "E09" : "E07"), 600);
    bekle(() => konus("E08"), son ? 3000 : 3700);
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
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
  // test kancası: #test-<seviye>-<soru>-<seçilecek sayılar>  ör. #test-0-0-  ·  #test-0-0-5  (yanlış) · #test-0-0-1
  const T = location.hash.match(/^#test-(\d+)-(\d+)-(\d*)$/);
  if (T) {
    goster("giris", false); seviyeBaslat(+T[1]); soruNo = +T[2]; soruBaslat();
    [...T[3]].forEach((h, k) => setTimeout(() => sec(+h, $("sayilar").children[+h - 1]), 1600 + k * 1200));
  } else if (location.hash === "#menu") { goster("giris", false); seviyeEkrani(); }
  else if (location.hash === "#bitis") { goster("giris", false); seviyeBaslat(0); ilkDenemede = 6; seviyeSonu(); }

  // kendi kendini denetle: her sorunun cevabı 1…9 arasında ve düğmelerde var
  A.seviyeler.forEach(s => s.sorular.forEach(([t, a, b]) => console.assert(a - b >= 1 && a - b <= 9, "cevap aralık dışı", s.id, t, a, b)));
})();
