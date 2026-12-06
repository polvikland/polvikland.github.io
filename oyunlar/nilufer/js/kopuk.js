/* v005: EYLEM POZLARI eklendi – ChatGPT ile kanon görsellerden üretilmiş 10 tam boy poz (gorsel/poz/poz_01..10.png):
   01 çömel · 02 havada · 03 iniş · 04 sevinç · 05 göz kırpıp "yaşasın" · 06 şaşkın · 07 düşüş · 08 ıslak silkelenme · 09 düşünceli · 10 gözler kapalı.
   Boşta duruş hâlâ kanon kopuk.png + kesik rig (nefes, baş, kuyruk, göz kırpma); eylemlerde gerçek poz görseli gösterilir,
   üzerine esneme/eğilme eklenir.
   Köpük "kesik (cut-out) rig" – v003.
   DÜRÜST NOT: Elimizde Köpük'ün TEK bir PNG'si var. Bu dosya o tek görseli 4 parçaya böler (gövde, baş, kuyruk, sağ kol)
   ve parçaları eklem noktalarından döndürür; göz kırpma, göz üstüne çizilen göz kapağıdır.
   Kulaklar ve şapka BAŞLA BİRLİKTE hareket eder (ayrı katmanları yok). Bacaklar bükülmez; çömelme/esneme
   tüm gövdenin ezilip uzamasıyla (squash & stretch) yapılır. Gerçek iskelet animasyonu için ayrı çizilmiş katmanlar gerekir
   (bkz. OKUBENI.md · "Eksik varlıklar"). */
window.PV = window.PV || {};
PV.Kopuk = (function () {
  const IW = 276, IH = 416, W = 190, H = W * IH / IW;               // kaynak görsel / sahnedeki boy
  const P = (x, y) => `${(x / IW * 100).toFixed(2)}% ${(y / IH * 100).toFixed(2)}%`;
  const poly = pts => `polygon(${pts.map(p => P(p[0], p[1])).join(",")})`;
  // Parça sınırları (kopuk.png pikseli). Hareketli parçalar gövdeyle birkaç piksel örtüşür (aralık görünmesin).
  const BAS = [[0, 0], [276, 0], [276, 104], [212, 104], [210, 152], [182, 166], [140, 172], [72, 188], [0, 188]];
  const KOL = [[212, 100], [276, 100], [276, 160], [246, 194], [208, 186]];
  const KUYRUK = [[24, 288], [66, 286], [68, 350], [24, 354]];
  const GOVDE = [[0, 180], [70, 180], [140, 166], [180, 160], [206, 150], [206, 180], [244, 188], [276, 150], [276, 416], [0, 416],
    [0, 354], [24, 354], [66, 348], [66, 288], [24, 288], [0, 288]];
  const EKLEM = { bas: [150, 168], kol: [222, 180], kuyruk: [66, 330] };
  const GOZ = [{ x: 85, y: 80, w: 36, h: 33, renk: "#e7b27c" }, { x: 149, y: 62, w: 31, h: 29, renk: "#f2dcc1" }];

  const kok = document.getElementById("kopuk"); kok.innerHTML = ""; kok.style.width = W + "px"; kok.style.height = H + "px";
  const govde = el("div", "rig-govde", kok);
  const img = (sinif, ust, kirp, eklem) => {
    const i = el("img", "rig-parca " + sinif, ust); i.src = "gorsel/kopuk.png"; i.alt = ""; i.draggable = false;
    i.style.clipPath = i.style.webkitClipPath = poly(kirp);
    if (eklem) i.style.transformOrigin = P(eklem[0], eklem[1]);
    return i;
  };
  const kuyruk = img("kuyruk", govde, KUYRUK, EKLEM.kuyruk);
  img("govde", govde, GOVDE);
  const kol = img("kol", govde, KOL, EKLEM.kol);
  const bas = el("div", "rig-bas", govde); bas.style.transformOrigin = P(EKLEM.bas[0], EKLEM.bas[1]);
  img("bas", bas, BAS);
  const kapaklar = GOZ.map(g => {
    const d = el("div", "goz-kapak", bas);
    Object.assign(d.style, { left: g.x / IW * 100 + "%", top: g.y / IH * 100 + "%", width: g.w / IW * 100 + "%", height: g.h / IH * 100 + "%" });
    const ic = el("div", "goz-kapak-ic", d); ic.style.background = g.renk; return ic;
  });
  // ---- poz görselleri (önceden yüklenir; geçiş anlık) ----
  // v006: boşta duruş da artık poz görseli (11) – göz kırpma (15) ve konuşurken ağız kareleri (11 kapalı · 12 az · 13 geniş · 14 "o").
  //       Kareler 11–15 aynı pozdan, birbirine hizalı (konusma_kare_hizala_v001.py). Eski kesik rig (kopuk.png) yedek olarak duruyor, gizli.
  // META: [kaynakta ayakta boy (px), alttaki boşluk (küçük dosya px)]
  const META = { 1: [594, 3.6], 2: [594, 3.6], 3: [594, 3.6], 4: [594, 3.6], 5: [594, 3.6], 6: [594, 3.6], 7: [594, 3.6], 8: [594, 3.6], 9: [594, 3.6], 10: [594, 3.6],
    11: [644, 15.6], 12: [644, 15.6], 13: [644, 15.6], 14: [644, 15.6], 15: [644, 15.6],
    // ara kareler (sayfa 4, seçenek 2): 16 kalkış · 17 inişe iniyor · 18 doğruluyor · 19 ıslak silkelenme (öbür yön) · 20 ıslak damlıyor
    16: [565, 3.6], 17: [565, 3.6], 18: [565, 3.6], 19: [565, 3.6], 20: [565, 3.6] };
  const pozKap = el("div", "rig-poz", kok);
  const pozlar = {};
  Object.keys(META).forEach(k => {
    const n = +k, [boy, alt] = META[n], o = H / (boy * 0.6);
    const p = el("img", "poz-img", pozKap); p.alt = ""; p.draggable = false; p.style.display = "none";
    p.onload = () => { const w = p.naturalWidth * o, h = p.naturalHeight * o;
      Object.assign(p.style, { width: w + "px", height: h + "px", left: (W - w) / 2 + "px", top: (H - h + alt * o) + "px" }); };
    p.src = `gorsel/poz/poz_${String(n).padStart(2, "0")}.png`; pozlar[n] = p;
  });
  govde.style.visibility = "hidden";
  let aktifPoz = null, gorunen = null;
  function poz(n) { aktifPoz = n || null; }
  function goster(n) {
    if (n === gorunen) return;
    if (gorunen) pozlar[gorunen].style.display = "none";
    gorunen = n; pozlar[n].style.display = "";
  }
  // konuşma: ağız kodu (PV.AGIZ, her karakter 50 ms: 0 kapalı, 1 az, 2 geniş)
  let konusma = null;
  function agiz(ad) { const kod = PV.AGIZ && PV.AGIZ[ad]; konusma = kod ? { kod, bas: performance.now() } : null; }
  function agizKaresi(t) {
    if (!konusma) return 0;
    const i = Math.floor((t - konusma.bas) / (PV.AGIZ_ADIM || 50));
    if (i >= konusma.kod.length) { konusma = null; return 0; }
    const c = konusma.kod[i];
    // v007: hece tabanlı kod (ses_agiz_hece_v002.py): 0 kapalı · 1 yayvan (e/i/ı) · 2 geniş (a) · 3 yuvarlak (o/ö/u/ü)
    return { "0": 11, "1": 12, "2": 13, "3": 14 }[c] || 11;
  }  function el(t, c, ust) { const e = document.createElement(t); e.className = c; ust.appendChild(e); return e; }

  // ---- durum: ayak konumu + poz ----
  const D = { x: 0, y: 0, sx: 1, sy: 1, don: 0, bas: 0, kol: 0, kuyruk: 0, kapak: 0, opak: 1, hiz: 1, mod: "bos", bakis: 0 };
  let ek = { sx: 0, sy: 0, don: 0, bas: 0, kol: 0, kuyruk: 0, y: 0 };    // eylem katkıları (tween'lerden)
  const t0 = performance.now(); let sonGoz = 0, gozSira = 0;
  const GOZ_ARALIK = [3.1, 4.6, 2.4, 5.2, 3.8];                         // sabit desen (rastgele yok)

  function ciz(t) {
    const s = (t - t0) / 1000, sakin = D.mod === "bos";
    const nefes = Math.sin(s * 2.3) * 0.014 * (sakin ? 1 : .4);
    const basSal = sakin ? Math.sin(s * 0.9) * 2.6 + Math.sin(s * 2.1) * 0.8 + D.bakis : D.bakis;
    const kuyrukHiz = D.mod === "sevinc" ? 16 : sakin ? 4.2 : 7;
    const kuyrukGen = D.mod === "sevinc" ? 22 : sakin ? 11 : 16;
    const kolSal = sakin ? Math.sin(s * 1.4) * 4 : 0;
    // göz kırpma
    if (s - sonGoz > GOZ_ARALIK[gozSira % GOZ_ARALIK.length]) { sonGoz = s; gozSira++; }
    const g = s - sonGoz, kapak = Math.max(D.kapak, g < 0.07 ? g / 0.07 : g < 0.16 ? 1 - (g - 0.07) / 0.09 : 0);
    const sx = D.sx * (1 - nefes * .5) * (1 + ek.sx), sy = D.sy * (1 + nefes) * (1 + ek.sy);
    kok.style.transform = `translate3d(${D.x - W / 2}px, ${D.y + ek.y - H}px, 0)`;
    kok.style.opacity = D.opak;
    govde.style.transform = `rotate(${D.don + ek.don}deg) scale(${sx}, ${sy})`;
    // hangi kare görünsün?
    const ak = agizKaresi(t);
    let kare = aktifPoz;
    if (!kare) kare = ak || (g < 0.14 ? 15 : 11);                     // boşta: konuş / göz kırp / dur
    else if (kare === 9 && ak) kare = ak;                              // düşünürken konuşursa ağız oynar
    goster(kare);
    const sal = !aktifPoz ? Math.sin(s * 0.9) * 0.9 : 0;               // boşta çok hafif salınım
    pozKap.style.transform = `rotate(${D.don + ek.don + sal}deg) scale(${sx}, ${sy})`;
    bas.style.transform = `rotate(${basSal + ek.bas}deg)`;
    kol.style.transform = `rotate(${kolSal + ek.kol}deg)`;
    kuyruk.style.transform = `rotate(${Math.sin(s * kuyrukHiz) * kuyrukGen + ek.kuyruk}deg)`;
    kapaklar.forEach(k => k.style.transform = `scaleY(${kapak})`);
  }

  // ---- tween yardımcıları ----
  const yumusak = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const yay = u => 1 - Math.exp(-6 * u) * Math.cos(12 * u);              // sönümlü yay (oturma/denge)
  function anim(ms, fn) {
    return new Promise(ok => { const b = performance.now(); PV.Dongu.ekle(function adim(t) {
      const u = Math.min((t - b) / ms, 1); fn(u); if (u >= 1) { PV.Dongu.cikar(adim); ok(); } }); });
  }
  const sifirEk = () => { ek = { sx: 0, sy: 0, don: 0, bas: 0, kol: 0, kuyruk: 0, y: 0 }; };

  // ---- eylemler ----
  async function zipla(x0, x1, tepe, ms, yere) {          // yere: iniş noktası y (PED_Y ya da su)
    D.mod = "hazir"; poz(1);
    await anim(170, u => { const e = yumusak(u); ek.sy = -.14 * e; ek.sx = .09 * e; ek.bas = 4 * e; ek.don = 0; });   // çömel
    D.mod = "hava"; poz(2); PV.Ses.cal(ms > 700 ? "boing" : "pop", .6);
    const yon = Math.sign(x1 - x0) || 1;
    const y0 = D.y;
    await anim(ms, u => {
      const x = x0 + (x1 - x0) * u, y = y0 + (yere - y0) * u - tepe * 4 * u * (1 - u);
      D.x = x; D.y = y; poz(u < .2 ? 16 : u < .68 ? 2 : 17);
      const v = 1 - 2 * u;                                                // yukarı (+) / aşağı (−)
      ek.sy = u < .15 ? -.14 + (u / .15) * .26 : .12 * Math.max(0, v) + .03; ek.sx = -ek.sy * .55;
      ek.don = yon * (8 * v * -1 + 4);                                    // önce öne eğil, inerken doğrul
      ek.bas = -6 * v; ek.kol = -20 * Math.sin(u * Math.PI); ek.kuyruk = 18 * v;
      PV.Dunya && PV.Dunya.kameraHedef(x, y);
    });
    D.x = x1; D.y = yere;
  }
  async function kon() {                                   // nilüfere iniş: ez, yaylan, dengeyi bul
    D.mod = "inis"; poz(3);
    setTimeout(() => { if (D.mod === "inis") poz(18); }, 220); setTimeout(() => { if (D.mod === "inis") poz(null); }, 420);
    await anim(520, u => { const k = 1 - yay(u); ek.sy = -.18 * k; ek.sx = .12 * k; ek.don = 6 * k * Math.sin(u * 9); ek.bas = 5 * k; ek.kol = 0; ek.kuyruk = 0; });
    sifirEk(); D.mod = "bos";
  }
  async function sevin() {
    D.mod = "sevinc"; poz(4);
    for (let k = 0; k < 2; k++) {
      await anim(140, u => { ek.sy = -.12 * yumusak(u); ek.sx = .08 * yumusak(u); });
      await anim(420, u => { ek.y = -90 * 4 * u * (1 - u); ek.sy = .1 * (1 - 2 * Math.abs(u - .5)); ek.sx = -.05; ek.kol = -40 * Math.sin(u * Math.PI); ek.don = (k ? -1 : 1) * 10 * Math.sin(u * Math.PI); });
      await anim(260, u => { const q = 1 - yay(u); ek.y = 0; ek.sy = -.15 * q; ek.sx = .1 * q; ek.don = 0; });
    }
    poz(5);
    await anim(900, u => { ek.kol = -35 * Math.sin(u * Math.PI * 3) * (1 - u); });   // el sallama
    sifirEk(); D.mod = "bos"; poz(null);
  }
  async function sasirVeDus(suY) {                         // fazla zıpladı: şaşır → sendele → suya düş
    D.mod = "sasir"; D.kapak = 0; poz(6);
    await anim(420, u => { ek.y = -40 * Math.sin(u * Math.PI); ek.sy = .1 * Math.sin(u * Math.PI); ek.bas = -8 * u; });
    poz(7);
    await anim(520, u => { ek.don = 14 * Math.sin(u * Math.PI * 4) * (1 - u * .3); ek.bas = -8 + 10 * Math.sin(u * Math.PI * 4); ek.kol = -30; });
    PV.Ses.cal("su", .5, 1.3);
    const y0 = D.y;
    await anim(620, u => { const e = u * u; ek.don = 14 + 60 * e; ek.y = 0; D.y = y0 + (suY - y0) * e; D.opak = 1 - e; });
    PV.Dunya && PV.Dunya.sicrama(D.x, y0 + 30);
  }
  async function sucikVeSilkelen(x, y) {                  // başlangıç nilüferinde belir, köpek gibi silkelen
    sifirEk(); D.x = x; D.y = y; D.opak = 0; D.mod = "sasir"; poz(8);
    await anim(300, u => { D.opak = u; ek.y = -40 * (1 - u); });
    await anim(900, u => { poz(Math.floor(u * 8) % 2 ? 19 : 8);                      // iki yöne silkelenme
      ek.don = 9 * Math.sin(u * Math.PI * 8) * (1 - u); ek.bas = -12 * Math.sin(u * Math.PI * 8) * (1 - u); });
    PV.Dunya && PV.Dunya.damlalar(x, y - H * .6);
    // v006 (kullanıcı isteği): ıslak hâlde 2 sn daha kalır, hafif titreyip damlar
    poz(20); setTimeout(() => PV.Dunya && PV.Dunya.damlalar(x, y - H * .5), 700); setTimeout(() => PV.Dunya && PV.Dunya.damlalar(x, y - H * .4), 1500);
    await anim(2250, u => { ek.don = 1.5 * Math.sin(u * Math.PI * 14) * (1 - u); ek.sy = .015 * Math.sin(u * Math.PI * 6); });
    sifirEk(); D.mod = "bos"; poz(null);
  }
  function dusun(acik) { if (D.mod === "bos" || D.mod === "dusun") { D.mod = acik ? "dusun" : "bos"; poz(acik ? 9 : null); } }
  function koy(x, y) { poz(null); sifirEk(); D.x = x; D.y = y; D.opak = 1; D.don = 0; D.mod = "bos"; PV.Dunya && PV.Dunya.kameraHedef(x, y, true); }

  PV.Dongu.ekle(ciz);
  return { koy, dusun, poz, agiz, zipla, kon, sevin, sasirVeDus, sucikVeSilkelen, durum: D, boy: { W, H } };
})();
