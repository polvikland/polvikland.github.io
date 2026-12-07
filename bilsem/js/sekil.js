/* Polvikland BİLSEM v001 – SVG şekil çizici. Her şekil 100×100 kutuda çizilir.
   Belirteç: "sekil.renk[.mod…]"  mod: sayı = derece (saat yönünde döndür) · a = ayna (yatay çevir, dönmeden önce) · k = küçük · kk = çok küçük · c = boş (yalnız çizgi)
   Hücre: "a|b|c" = yan yana parçalar · "a~b" = üst üste (aynı kutu) · "#5" = sayı · "?" = boş yuva */
window.PB = window.PB || {};
(function () {
  "use strict";
  const RENK = { kirmizi: "#e5322a", mavi: "#2a6fe0", yesil: "#2fa84f", sari: "#f5b800", mor: "#8a4fd8", turuncu: "#f07a12", pembe: "#ec5fa4", g: "#34344a" };
  const YOL = {
    daire: c => `<circle cx="50" cy="50" r="40" ${c}/>`,
    kare: c => `<rect x="12" y="12" width="76" height="76" rx="5" ${c}/>`,
    ucgen: c => `<polygon points="50,9 92,87 8,87" ${c}/>`,
    yildiz: c => `<polygon points="50,6 61,38 95,38 67,58 78,91 50,71 22,91 33,58 5,38 39,38" ${c}/>`,
    kalp: c => `<path d="M50,88 C14,62 6,40 18,24 C30,9 46,14 50,28 C54,14 70,9 82,24 C94,40 86,62 50,88 Z" ${c}/>`,
    elmas: c => `<polygon points="50,6 92,50 50,94 8,50" ${c}/>`,
    ok: c => `<polygon points="8,38 58,38 58,15 93,50 58,85 58,62 8,62" ${c}/>`,
    yarim: c => `<path d="M10,70 A40,40 0 0 1 90,70 Z" ${c}/>`,
    dik: c => `<polygon points="12,12 88,88 12,88" ${c}/>`,
    el: c => `<polygon points="22,8 46,8 46,64 82,64 82,90 22,90" ${c}/>`,
    bayrak: c => `<rect x="20" y="8" width="10" height="86" rx="3" ${c}/><polygon points="30,10 86,28 30,48" ${c}/>`,
    // katlanmış kâğıt: sol yarı + kesikli katlama çizgisi (90 ile üst yarı olur)
    yarikare: c => `<rect x="50" y="12" width="38" height="76" fill="none" stroke="#c9d3e6" stroke-width="3" stroke-dasharray="4 5"/><rect x="12" y="12" width="38" height="76" rx="3" ${c}/><line x1="50" y1="5" x2="50" y2="95" stroke="#fff" stroke-width="9"/><line x1="50" y1="5" x2="50" y2="95" stroke="#5a6788" stroke-width="4" stroke-dasharray="7 5"/>`,
    // sağ üst köşesi eksik kare (eksik parça = dik.180)
    kesik: c => `<polygon points="12,12 50,12 88,50 88,88 12,88" ${c}/>`
  };
  const ZAR = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]],
    5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] };

  // köşe ekleri (küçük işaretler için): sol üst, sağ üst, sol alt, sağ alt
  const KOSE = { ul: [-18, -18], ur: [18, -18], dl: [-18, 18], dr: [18, 18] };
  function coz(t) {
    const p = t.split("."), ad = p[0], renk = p[1];
    const o = { ad, renk, derece: 0, ayna: false, boy: 1, bos: false };
    if (!(ad in YOL) && !/^zar[1-6]$/.test(ad)) throw new Error("Bilinmeyen şekil: " + t);
    if (!(renk in RENK)) throw new Error("Bilinmeyen renk: " + t);
    p.slice(2).forEach(m => {
      if (/^\d+$/.test(m)) o.derece = +m;
      else if (m === "a") o.ayna = true;
      else if (m === "k") o.boy = 0.62;
      else if (m === "kk") o.boy = 0.42;
      else if (m === "c") o.bos = true;
      else if (KOSE[m]) o.kose = KOSE[m];
      else throw new Error("Bilinmeyen ek: " + t);
    });
    if (o.kose && o.boy === 0.42) o.boy = 0.34;   // köşe işaretleri birbirine değmesin
    return o;
  }
  function tek(t) {
    const o = coz(t), r = RENK[o.renk];
    let ic;
    if (o.ad.startsWith("zar")) {
      ic = `<rect x="8" y="8" width="84" height="84" rx="14" fill="#fff" stroke="#34344a" stroke-width="4"/>`
        + ZAR[o.ad.slice(3)].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${r}"/>`).join("");
    } else {
      const c = o.bos ? `fill="#fff" stroke="${r}" stroke-width="7" stroke-linejoin="round"` : `fill="${r}" stroke="rgba(0,0,0,.2)" stroke-width="2" stroke-linejoin="round"`;
      ic = YOL[o.ad](c);
    }
    const tr = [];
    if (o.kose) tr.push(`translate(${o.kose[0]} ${o.kose[1]})`);
    if (o.derece) tr.push(`rotate(${o.derece} 50 50)`);
    if (o.ayna) tr.push("translate(100 0) scale(-1 1)");
    if (o.boy !== 1) tr.push(`translate(50 50) scale(${o.boy}) translate(-50 -50)`);
    return tr.length ? `<g transform="${tr.join(" ")}">${ic}</g>` : ic;
  }
  // bir hücre: {w, svg} (yükseklik 100)
  function hucre(t) {
    if (t === "?") return { w: 100, svg: `<rect class="yuva-kutu" x="4" y="4" width="92" height="92" rx="14" fill="#fff8e1" stroke="#f0a500" stroke-width="4" stroke-dasharray="10 7"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="800" fill="#f0a500">?</text>`, yuva: true };
    if (t[0] === "#") return { w: 100, svg: `<text x="50" y="70" text-anchor="middle" font-size="62" font-weight="800" fill="#1b2a4a">${t.slice(1)}</text>` };
    const parca = t.split("|");
    // birden çok parçalı hücre: grup belli olsun diye açık zemin
    const zemin = parca.length > 1 ? `<rect x="-4" y="-4" width="${parca.length * 100 + 8}" height="108" rx="16" fill="#eef3fb" stroke="#d6e0f0" stroke-width="2"/>` : "";
    return { w: parca.length * 100, svg: zemin + parca.map((p, i) => `<g transform="translate(${i * 100} 0)">${p.split("~").map(tek).join("")}</g>`).join("") };
  }
  // tek hücreyi kendi SVG'sine çiz (şıklar için)
  function svg(t, sinif) {
    const h = hucre(t);
    return `<svg class="${sinif || ""}" viewBox="-6 -6 ${h.w + 12} 112" role="img" aria-hidden="true">${h.svg}</svg>`;
  }
  // satırlar: [[öğe…]…]; öğe = belirteç ya da {yazi:"→"}
  function sahne(satirlar, olcek, izgara) {
    const ARA = 26, SATIR = 30;
    // ızgara (tablo): her sütunun genişliği o sütundaki en geniş hücre; hücreler sütunda ortalanır
    const genis = oge => typeof oge === "object" ? 44 : hucre(oge).w;
    const sutun = [];
    if (izgara) satirlar.forEach(s => s.forEach((oge, j) => { sutun[j] = Math.max(sutun[j] || 0, genis(oge)); }));
    const cizilmis = satirlar.map(s => {
      let x = 0; const parcalar = [];
      s.forEach((oge, j) => {
        if (izgara) {
          const w = genis(oge), h = typeof oge === "object" ? null : hucre(oge), x0 = x + (sutun[j] - w) / 2;
          parcalar.push(h ? `<g transform="translate(${x0} 0)"${h.yuva ? ' class="yuva" data-yuva="1"' : ""}>${h.svg}</g>` : `<text x="${x0 + 22}" y="66" text-anchor="middle" font-size="50" font-weight="800" fill="#7a86a8">${oge.yazi}</text>`);
          x += sutun[j] + ARA; return;
        }
        if (typeof oge === "object") { parcalar.push(`<text x="${x + 22}" y="66" text-anchor="middle" font-size="50" font-weight="800" fill="#7a86a8">${oge.yazi}</text>`); x += 44 + ARA; return; }
        const h = hucre(oge);
        parcalar.push(`<g transform="translate(${x} 0)"${h.yuva ? ' class="yuva" data-yuva="1"' : ""}>${h.svg}</g>`); x += h.w + ARA;
      });
      return { w: x - ARA, svg: parcalar.join("") };
    });
    const W = Math.max(...cizilmis.map(c => c.w)), H = cizilmis.length * 100 + (cizilmis.length - 1) * SATIR;
    const icerik = cizilmis.map((c, i) => `<g transform="translate(${(W - c.w) / 2} ${i * (100 + SATIR)})">${c.svg}</g>`).join("");
    const p = 14;
    return `<svg class="sahne-svg" viewBox="${-p} ${-p} ${W + 2 * p} ${H + 2 * p}" style="--olcek:${olcek || 1}" role="img" aria-label="Soru görseli">${icerik}</svg>`;
  }
  PB.Sekil = { coz, tek, hucre, svg, sahne, RENK };
})();
