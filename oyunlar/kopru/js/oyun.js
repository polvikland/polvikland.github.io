/* Polvikland · Sihirli Onluk Köprüsü v001 – oyun akışı. Kitap 2 Tema 4d (s.59–66) ile aynı dil: "2'nin kankası 8", kanka = onluk arkadaşı.
   KURALLAR: rakamlar rastgele değil (ayarlar.js sabit); yanlışta cevap SÖYLENMEZ/gösterilmez; ipucu yalnız kitaptaki yöntemi hatırlatır;
   SAYDIRMA YOK (kitap kuralı): parmak kartında eller kitaptaki gibi gösterilir, metin "kankası" der. */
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
  const kankasi = n => n + A.ekIn[n] + " kankası";
  const el = (etiket, sinif, ic) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (ic != null) e.innerHTML = ic; return e; };
  const elResmi = v => { const i = el("img"); i.src = `gorsel/el/el_${v}.png`; i.alt = ""; return i; };
  // kitaptaki gibi iki el: önce sol el dolar (açık parmak sayısı a → [min(5,a), a−sol])
  function ikiEl(acik, etiket, sinif = "") {
    const k = el("div", "el-kutu " + sinif), s = el("div", "eller"), sol = Math.min(5, acik);
    s.appendChild(elResmi(sol)); s.appendChild(elResmi(acik - sol));
    k.appendChild(s); k.appendChild(el("div", "etiket", etiket)); return k;
  }
  // Onluk Köprüsü: iki uç + kemer + "10" tabelası. uc: {s: sayı|null, renk: "yesil"|"kirmizi"}; boş uç = kesik çizgili daire
  function kopru(sol, sag, sinif = "") {
    const k = el("div", "kopruk " + sinif);
    k.innerHTML = `<svg viewBox="0 0 420 150" class="kemer" aria-hidden="true"><path d="M20 140 Q210 -20 400 140" fill="none" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/>`
      + [80, 125, 170, 250, 295, 340].map(x => { const y = 140 - (1 - Math.pow((x - 210) / 190, 2)) * 80; return `<line x1="${x}" y1="${y}" x2="${x}" y2="140" stroke="#d6a768" stroke-width="7"/>`; }).join("")
      + `</svg><div class="kopru-tabela">10</div>`;
    [[sol, "sol"], [sag, "sag"]].forEach(([u, yer]) => {
      const d = el("div", `uc ${yer} ${u.s == null ? "bos" : u.renk}`, u.s == null ? "" : String(u.s));
      if (u.s == null) d.id = "bosUc"; k.appendChild(d);
    });
    return k;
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
  let sev = null, soruNo = 0, q = null, tur = "", yanlis = 0, ilkDenemede = 0, faz = "giris", sonTeknik = "";
  let sureBas = 0, sureTik = null;
  const SAYILI = { parmak: 1, kopru: 1, yon: 1, zihin: 1 };            // 1…9 düğmeleriyle cevaplanan türler
  function cevap() {
    if (tur === "parmak") return 10 - q[1];
    if (tur === "kopru") return 10 - q[1];
    if (tur === "yon") return q[1];
    if (tur === "zihin") return 10 - q[2];
    return null;
  }
  function oyunArayuzu(acik) { ["ust", "pano", "ipucu"].forEach(i => goster(i, acik)); goster("sayilar", acik && SAYILI[tur]); }
  const rekorAnahtar = "polvikland.kanka-koprusu.rekor";
  const rekorOku = () => { try { return +localStorage.getItem(rekorAnahtar) || 0; } catch (e) { return 0; } };
  const rekorYaz = s => { try { localStorage.setItem(rekorAnahtar, String(s)); } catch (e) {} };

  // ---------- seviye ekranı ----------
  const seviyeAcik = i => i === 0 || PV.Kayit.seviye(A.seviyeler[i - 1].id).bitti;
  function seviyeEkrani() {
    iptal(); sureDur(); faz = "menu"; tur = ""; oyunArayuzu(false); balonKapat(); K.normal();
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

  // ---------- süre (Kanka Şampiyonu) ----------
  function sureBaslat() {
    sureBas = performance.now(); goster("sure", true);
    const yaz = () => { $("sure").textContent = `⏱ ${Math.floor((performance.now() - sureBas) / 1000)} sn` + (rekorOku() ? ` · rekor ${rekorOku()} sn` : ""); };
    yaz(); sureTik = setInterval(yaz, 500);
  }
  function sureDur() { if (sureTik) clearInterval(sureTik); sureTik = null; goster("sure", false); }

  // ---------- soru ----------
  function seviyeBaslat(i) {
    sev = A.seviyeler[i]; sev._i = i; soruNo = 0; ilkDenemede = 0; sonTeknik = "";
    goster("seviyeler", false); goster("bitis", false); soruBaslat();
    if (sev.sure) sureBaslat();
  }
  function yapraklar() {
    const y = $("yapraklar"); y.innerHTML = "";
    sev.sorular.forEach((_, i) => y.appendChild(el("div", "yaprak" + (i < soruNo ? " dolu" : ""))));
  }
  function sayiDugmeleri() {
    const s = $("sayilar"); s.innerHTML = "";
    for (let v = 1; v <= 9; v++) { const b = el("button", "sayi", String(v)); b.onclick = () => sec(v, b); s.appendChild(b); }
  }
  // denklem: parça dizisi; "?" = cevap kutusu
  function denklemYaz(parcalar, dolu) {
    $("denklem").innerHTML = parcalar.map(p => p === "?" ? `<span class="kutu${dolu ? " dolu" : ""}">${dolu ? cevap() : ""}</span>` : p).join(" ");
  }
  let denklemParca = [];
  function soruBaslat() {
    iptal(); q = sev.sorular[soruNo]; tur = q[0]; yanlis = 0; faz = "soru"; K.normal(); balonKapat();
    oyunArayuzu(true); yapraklar(); sayiDugmeleri();
    const T = A.teknik[tur];
    $("teknik").innerHTML = `<span class="cip ${tur}">${T.ad}</span>`;
    gorsel.innerHTML = ""; gorsel.className = "g-" + tur; $("pano").classList.toggle("genis", !SAYILI[tur]);
    $("soru").textContent = { parmak: `${kankasi(q[1])} kim?`, kopru: `${kankasi(q[1])} kim?`, yon: `${kankasi(q[2])} kim?`,
      eslestir: "Kankaları buluştur!", balon: "Kanka balonlarını bul!", zihin: "Zihninden söyle!" }[tur];
    denklemParca = [];
    ({ parmak: cizParmak, kopru: cizKopru, yon: cizYon, eslestir: cizEslestir, balon: cizBalon, zihin: cizZihin })[tur]();
    denklemParca.length ? denklemYaz(denklemParca, false) : ($("denklem").innerHTML = "");
    K.dusun(true);
    if (tur !== sonTeknik) {                                     // yeni teknikte kısa hatırlatma (cevap içermez)
      sonTeknik = tur;
      bekle(() => balonGoster(`<b>${T.ad}:</b> ${T.ilk}`, 2800), 500);
    }
  }

  // Kanka Kartları (s.59–60): iki el 10 parmak → "n parmağı kapat" → n parmak kapalı; kutuya kankası
  function cizParmak() {
    const n = q[1];
    gorsel.appendChild(ikiEl(10, "iki el: 10 parmak", "butun"));
    gorsel.appendChild(el("div", "ok", `${n} parmağı<br>kapat<br><b>➜</b>`));
    const k = ikiEl(10 - n, `${n} parmak kapalı`, "kalan bekliyor"); k.id = "acikEller"; gorsel.appendChild(k);
    gorsel.appendChild(el("div", "kanka-yazi", `${kankasi(n)}<br><span class="kutu" id="parmakKutu"></span>`));
    bekle(() => { k.classList.remove("bekliyor"); k.classList.add("kapan"); PV.Ses.cal("pop", .4); }, 900);
    denklemParca = [String(n), "+", "?", "=", "10"];
  }
  // Köprünün boş ucu (s.59 Sen Söyle, s.62/3)
  function cizKopru() {
    const g = q[1], verilen = { s: g, renk: q[2] === "sag" ? "yesil" : "kirmizi" }, bos = { s: null };
    gorsel.appendChild(q[2] === "sag" ? kopru(verilen, bos, "iri") : kopru(bos, verilen, "iri"));
    denklemParca = q[2] === "sag" ? [String(g), "+", "?", "=", "10"] : ["?", "+", String(g), "=", "10"];
  }
  // İki yönlü (s.60 alt): a'nın kankası b → b'nin kankası ☐
  function cizYon() {
    const [, a, b] = q;
    const sol = el("div", "yon-kart cozulmus"); sol.appendChild(kopru({ s: a, renk: "yesil" }, { s: b, renk: "kirmizi" }));
    sol.appendChild(el("div", "yon-yazi", `${kankasi(a)} <b>${b}</b>`));
    const sag = el("div", "yon-kart"); sag.appendChild(kopru({ s: b, renk: "yesil" }, { s: null }));
    sag.appendChild(el("div", "yon-yazi", `${kankasi(b)} ?`));
    gorsel.appendChild(sol); gorsel.appendChild(el("div", "ok", "<b>➜</b>")); gorsel.appendChild(sag);
    denklemParca = [String(b), "+", "?", "=", "10"];
  }
  // Kanka Şampiyonu (s.65): yalnız denklem
  function cizZihin() {
    const [, b, a] = q;
    gorsel.appendChild(el("div", "zihin-not", "🙈 Ellerini arkana sakla!"));
    denklemParca = b === "a+?" ? [String(a), "+", "?", "=", "10"] : b === "?+a" ? ["?", "+", String(a), "=", "10"] : ["10", "=", String(a), "+", "?"];
  }

  // Kankaları Buluştur (s.62): önce yeşile, sonra kırmızıya dokun; kanka ise çizgi çekilir
  let secili = null, eslesen = 0;
  function cizEslestir() {
    const [, L, R] = q; secili = null; eslesen = 0;
    const alan = el("div", "eslestir-alan");
    alan.innerHTML = `<svg class="cizgiler" viewBox="0 0 1000 470" preserveAspectRatio="none"></svg>`;
    const y = i => 45 + i * 95;
    L.forEach((v, i) => { const d = el("button", "uc yesil esl", String(v)); d.style.left = "230px"; d.style.top = (y(i) - 40) + "px"; d.dataset.v = v; d.dataset.i = i;
      d.onclick = () => yesilSec(d); alan.appendChild(d); });
    R.forEach((v, i) => { const d = el("button", "uc kirmizi esl", String(v)); d.style.left = "690px"; d.style.top = (y(i) - 40) + "px"; d.dataset.v = v; d.dataset.i = i;
      d.onclick = () => kirmiziSec(d); alan.appendChild(d); });
    gorsel.appendChild(alan);
  }
  function yesilSec(d) {
    if (faz !== "soru" || d.classList.contains("tamam")) return; PV.Ses.hazirla();
    gorsel.querySelectorAll(".esl.secili").forEach(x => x.classList.remove("secili"));
    secili = d; d.classList.add("secili"); PV.Ses.cal("pop", .4);
  }
  function kirmiziSec(d) {
    if (faz !== "soru" || d.classList.contains("tamam")) return; PV.Ses.hazirla();
    if (!secili) { balonGoster("Önce yeşil bir sayıya dokun!", 1600); return; }
    if (+secili.dataset.v + +d.dataset.v === 10) {
      const y = i => 45 + i * 95, svg = gorsel.querySelector(".cizgiler");
      svg.insertAdjacentHTML("beforeend", `<line x1="315" y1="${y(+secili.dataset.i)}" x2="685" y2="${y(+d.dataset.i)}" stroke="#4f3fd0" stroke-width="10" stroke-linecap="round" class="cizgi"/>`);
      secili.classList.remove("secili"); secili.classList.add("tamam"); d.classList.add("tamam"); secili = null;
      PV.Ses.cal("ding", .7); eslesen++;
      if (eslesen === q[1].length) turBitti(`Harika! Bütün kankalar buluştu!`);
    } else yanlisDokunus(d);
  }
  // Kanka Balonları (s.63): toplamı 10 olanlara dokun
  let bulunan = 0;
  function cizBalon() {
    bulunan = 0; const renk = ["kirmizi", "mavi", "turuncu", "yesil", "mor", "pembe"];
    const sira = el("div", "balon-sira");
    q[1].forEach(([a, b], i) => {
      const d = el("button", "kbalon " + renk[i], `<span>${a} + ${b}</span><i class="ip"></i><b class="tik">✓</b>`);
      d.dataset.k = a + b === 10 ? "1" : "0";
      d.onclick = () => balonSec(d); sira.appendChild(d);
    });
    gorsel.appendChild(sira);
    gorsel.appendChild(el("div", "balon-sayac", `Bulunan kanka balon: <b id="bulunan">0</b>`));
  }
  function balonSec(d) {
    if (faz !== "soru" || d.classList.contains("tamam") || d.classList.contains("kandirdi")) return; PV.Ses.hazirla();
    if (d.dataset.k === "1") {
      d.classList.add("tamam"); bulunan++; $("bulunan").textContent = bulunan; PV.Ses.cal("ding", .7);
      if (bulunan === q[1].filter(([a, b]) => a + b === 10).length) turBitti("Harika! Bütün kanka balonları buldun!");
    } else { d.classList.add("kandirdi"); yanlisDokunus(d); }
  }

  // ---------- cevap ----------
  function yanlisDokunus(d) {
    yanlis++; PV.Ses.cal("tik", .8); K.sasir();
    d.classList.remove("salla"); void d.offsetWidth; d.classList.add("salla");
    if (yanlis === 1) { konus("E06"); balonGoster("Bir daha bak!", 1800); } else ipucu(true);
  }
  function sec(v, btn) {
    if (faz !== "soru" || !SAYILI[tur]) return; PV.Ses.hazirla();
    if (v === cevap()) return dogru(btn);
    yanlis++; btn.classList.add("yanlis"); btn.disabled = true; PV.Ses.cal("tik", .8); K.sasir();
    if (yanlis === 1) { konus("E06"); balonGoster("Bir daha bak!", 1800); }
    else ipucu(true);
  }
  function dogru(btn) {
    btn.classList.add("dogru");
    denklemYaz(denklemParca, true);
    const bu = $("bosUc"); if (bu) { bu.textContent = cevap(); bu.classList.remove("bos"); bu.classList.add(tur === "kopru" && q[2] === "sol" ? "yesil" : "kirmizi", "belir"); }
    if (tur === "parmak") { const k = $("parmakKutu"); k.textContent = cevap(); k.classList.add("dolu"); $("acikEller").classList.add("parla"); }
    const a = tur === "zihin" ? q[2] : tur === "yon" ? q[2] : q[1];
    turBitti(`Harika! ${a} + ${cevap()} = 10`);
  }
  function turBitti(mesaj) {
    faz = "dogru"; if (!yanlis) ilkDenemede++;
    PV.Ses.cal("ding", .9); bekle(() => PV.Ses.cal("kutlama", .45), 220);
    K.dusun(false); K.sevin(); bekle(() => konus(soruNo % 2 ? "R07" : "R06"), 250);
    balonGoster(mesaj, 0, true);
    soruNo++; yapraklar();
    bekle(() => { balonKapat(); soruNo >= sev.sorular.length ? seviyeSonu() : soruBaslat(); }, sev.sure ? 1800 : 3000);
  }
  function ipucu(otomatik) {
    if (!sev || faz !== "soru") return;
    balonGoster(`<b>İpucu:</b> ${A.teknik[tur].ipucu}`, 3800);
    const hedef = { parmak: "#acikEller", kopru: ".kopru-tabela", yon: ".yon-kart.cozulmus", zihin: ".zihin-not", eslestir: ".esl.secili", balon: ".balon-sayac" }[tur];
    gorsel.querySelectorAll(hedef).forEach(e => { e.classList.remove("ipucu-parla"); void e.offsetWidth; e.classList.add("ipucu-parla"); });
    if (!otomatik) PV.Ses.cal("pop", .5);
  }
  $("ipucu").onclick = () => { PV.Ses.hazirla(); ipucu(false); };

  // ---------- seviye sonu ----------
  function seviyeSonu() {
    faz = "bitis"; const sureSn = sev.sure ? Math.round((performance.now() - sureBas) / 1000) : 0; sureDur();
    tur = ""; oyunArayuzu(false); balonKapat(); K.normal();
    const oran = ilkDenemede / sev.sorular.length, yildiz = oran >= .9 ? 3 : oran >= .6 ? 2 : 1;
    PV.Kayit.seviyeBitti(sev.id, yildiz); PV.Ses.cal("kutlama", .8);
    $("bitisBaslik").textContent = `Seviye ${sev.no} tamam!`;
    $("yildizlar").innerHTML = [0, 1, 2].map(j => `<span class="${j < yildiz ? "" : "bos"}">★</span>`).join("");
    const son = sev._i === A.seviyeler.length - 1;
    let sureMetin = "";
    if (sev.sure) { const r = rekorOku(), yeni = !r || sureSn < r; if (yeni) rekorYaz(sureSn); sureMetin = ` Süren: ${sureSn} sn${yeni ? " – YENİ REKOR!" : ` (rekor ${r} sn)`}.`; }
    $("bitisMetin").innerHTML = (son ? "Aferin, Kanka Şampiyonu! " : "Aferin! ") + `${sev.sorular.length} sorunun ${ilkDenemede} tanesini ilk denemede buldun.` + sureMetin
      + `<br><span class="kopuk-soz">Köpük: “Kanka = onluk arkadaşı. Birlikte 10 ederler!”</span>`;
    $("btnSonraki").classList.toggle("gizli", son);
    bekle(() => konus("R13"), 600);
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
  // TEST: #test-<seviye>-<soru>-<seçimler>  seçimler: rakamlar (sayı düğmesi) · eslestir/balon için "e<yeşilSıra><kırmızıSıra>" / "b<balonSıra>" virgülle
  const tm = location.hash.match(/^#test-(\d+)-(\d+)-?([\w,]*)$/);
  if (tm) {
    goster("giris", false); seviyeBaslat(+tm[1]); soruNo = +tm[2]; soruBaslat();
    (tm[3] ? tm[3].split(",").flatMap(t => /^[eb]/.test(t) ? [t] : t.split("")) : []).forEach((s, k) => bekle(() => {
      if (/^\d$/.test(s)) { const b = [...document.querySelectorAll(".sayi")][+s - 1]; if (b && !b.disabled) b.click(); }
      else if (s[0] === "e") { const L = gorsel.querySelectorAll(".esl.yesil"), R = gorsel.querySelectorAll(".esl.kirmizi"); L[+s[1]].click(); R[+s[2]].click(); }
      else if (s[0] === "b") gorsel.querySelectorAll(".kbalon")[+s[1]].click();
    }, 1600 + k * 900));
  } else if (location.hash === "#menu") { goster("giris", false); seviyeEkrani(); }
  else if (location.hash === "#bitis") { goster("giris", false); seviyeBaslat(0); soruNo = sev.sorular.length; ilkDenemede = 8; seviyeSonu(); }
})();
