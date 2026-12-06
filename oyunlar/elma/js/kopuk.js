/* Elma Tabağı v001 – Köpük (yerinde duran anlatıcı). Nilüfer Zıplama'nın poz görsellerini kullanır:
   11 boşta · 12–14 konuşma ağzı · 15 göz kırpma · 9 düşünceli · 4 sevinç · 5 "yaşasın" · 6 şaşkın.
   Ağız hareketi: PV.AGIZ (hece tabanlı, 20 ms) – yalnız sesli replik çalarken. Göz kırpma sabit desen (rastgele yok). */
window.PV = window.PV || {};
PV.Dongu = (function () {
  const isler = new Set(); const TEST = /[#&]test/.test(location.hash); let calisiyor = false;
  function tur(t) { isler.forEach(f => { try { f(t); } catch (e) { console.error(e); } }); TEST ? setTimeout(() => tur(performance.now()), 16) : requestAnimationFrame(tur); }
  return { ekle(f) { isler.add(f); if (!calisiyor) { calisiyor = true; TEST ? setTimeout(() => tur(performance.now()), 0) : requestAnimationFrame(tur); } }, cikar(f) { isler.delete(f); } };
})();

PV.Kopuk = (function () {
  const H = 330, W = 230;
  const META = { 4: [594, 3.6], 5: [594, 3.6], 6: [594, 3.6], 9: [594, 3.6], 11: [644, 15.6], 12: [644, 15.6], 13: [644, 15.6], 14: [644, 15.6], 15: [644, 15.6] };
  const kok = document.getElementById("kopuk"); kok.style.width = W + "px"; kok.style.height = H + "px";
  const kap = document.createElement("div"); kap.className = "kopuk-kap"; kok.appendChild(kap);
  const pozlar = {};
  Object.keys(META).forEach(k => {
    const n = +k, [boy, alt] = META[n], o = H / (boy * 0.6);
    const p = document.createElement("img"); p.className = "poz-img"; p.alt = ""; p.draggable = false; p.style.display = "none";
    p.onload = () => { const w = p.naturalWidth * o, h = p.naturalHeight * o;
      Object.assign(p.style, { width: w + "px", height: h + "px", left: (W - w) / 2 + "px", top: (H - h + alt * o) + "px" }); };
    p.src = `gorsel/poz/poz_${String(n).padStart(2, "0")}.png`; kap.appendChild(p); pozlar[n] = p;
  });
  let gorunen = null, aktif = null, konusma = null, ziplaBas = 0;
  const GOZ = [3.1, 4.6, 2.4, 5.2, 3.8]; let sonGoz = 0, gozSira = 0; const t0 = performance.now();
  function goster(n) { if (n === gorunen) return; if (gorunen) pozlar[gorunen].style.display = "none"; gorunen = n; pozlar[n].style.display = ""; }
  function agiz(ad) { const kod = PV.AGIZ && PV.AGIZ[ad]; konusma = kod ? { kod, bas: performance.now() } : null; }
  function agizKaresi(t) {
    if (!konusma) return 0;
    // v004: sesin gerçek konumu varsa ona göre (tarayıcı gecikmesi otomatik düşer); ağız 40 ms önden gider
    const sn = PV.Ses && PV.Ses.konumu ? PV.Ses.konumu() : null;
    const ms = sn !== null ? sn * 1000 + 40 : (t - konusma.bas);
    if (sn !== null && t - konusma.bas > 400 && sn === 0) return 0;   // ses henüz başlamadı: ağız kapalı
    const i = Math.floor(ms / (PV.AGIZ_ADIM || 20));
    if (i >= konusma.kod.length) { konusma = null; return 0; }
    return { "0": 11, "1": 12, "2": 13, "3": 14 }[konusma.kod[i]] || 11;
  }
  PV.Dongu.ekle(t => {
    const s = (t - t0) / 1000;
    if (s - sonGoz > GOZ[gozSira % GOZ.length]) { sonGoz = s; gozSira++; }
    const g = s - sonGoz, ak = agizKaresi(t);
    let kare = aktif || ak || (g < 0.14 ? 15 : 11);
    if (aktif === 9 && ak) kare = ak;
    goster(kare);
    const zu = ziplaBas ? Math.min((t - ziplaBas) / 520, 1) : 1;
    const y = zu < 1 ? -70 * 4 * zu * (1 - zu) : 0;
    const sal = aktif ? 0 : Math.sin(s * 0.9) * 0.9, nefes = Math.sin(s * 2.3) * 0.012;
    kap.style.transform = `translateY(${y}px) rotate(${sal}deg) scale(${1 - nefes * .5}, ${1 + nefes})`;
  });
  return {
    agiz,
    dusun(acik) { aktif = acik ? 9 : null; },
    sevin() { aktif = 4; ziplaBas = performance.now(); setTimeout(() => { ziplaBas = performance.now(); }, 560);
      setTimeout(() => { aktif = 5; }, 1150); setTimeout(() => { if (aktif === 5) aktif = null; }, 2300); },
    sasir() { aktif = 6; setTimeout(() => { if (aktif === 6) aktif = null; }, 900); },
    normal() { aktif = null; }
  };
})();
