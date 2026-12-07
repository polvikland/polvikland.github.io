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
  // ---------- özel çizimler (v006) ----------
  // Küp yapısı: "@kup:3,2,1/2,1,0" → satır = y (arka→ön), sütun = x (sol→sağ), sayı = o sütundaki küp sayısı (yere oturur, havada küp yok)
  // Bakış: önden-sağdan-yukarıdan (izometrik). etiket: her sütunun üstüne küp sayısını yazar (açıklama için).
  function kupYapi(hm, etiket) {
    const C = 0.866, S = 0.5, P = (a, b, c) => [(a - b) * C, (a + b) * S - c];
    const kup = []; hm.forEach((r, y) => r.forEach((h, x) => { for (let z = 0; z < h; z++) kup.push([x, y, z]); }));
    kup.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]);
    const yuz = [];
    kup.forEach(([x, y, z]) => {
      yuz.push(["#9cc3ff", [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]]);
      yuz.push(["#5b93f0", [P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]]);
      yuz.push(["#2a6fe0", [P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)]]);
    });
    const tum = yuz.flatMap(f => f[1]);
    const x0 = Math.min(...tum.map(p => p[0])), x1 = Math.max(...tum.map(p => p[0])), y0 = Math.min(...tum.map(p => p[1])), y1 = Math.max(...tum.map(p => p[1]));
    const k = Math.min(92 / (x1 - x0), 92 / (y1 - y0), 26), ox = 50 - (x0 + x1) / 2 * k, oy = 50 - (y0 + y1) / 2 * k;
    const q = p => (p[0] * k + ox).toFixed(1) + "," + (p[1] * k + oy).toFixed(1);
    let s = yuz.map(([r, pts]) => `<polygon points="${pts.map(q).join(" ")}" fill="${r}" stroke="#1b2a4a" stroke-width="${Math.max(0.8, k / 14).toFixed(2)}" stroke-linejoin="round"/>`).join("");
    if (etiket) hm.forEach((r, y) => r.forEach((h, x) => { if (h > 0) { const [a, b] = q(P(x + 0.5, y + 0.5, h)).split(",").map(Number);
      s += `<circle cx="${a}" cy="${b}" r="${(k * 0.36).toFixed(1)}" fill="#fff" stroke="#f07a12" stroke-width="1.5"/><text x="${a}" y="${(b + k * 0.18).toFixed(1)}" text-anchor="middle" font-size="${(k * 0.5).toFixed(1)}" font-weight="900" fill="#f07a12">${h}</text>`; } }));
    return s;
  }
  const kupCoz = s => s.split("/").map(r => r.split(",").map(Number));
  // Robot ızgarası: "@kod:5,5;r=0,4;h=3,1;e=1,1_2,3;y=kirmizi@4,0_mavi@2,2" → r robot, h hedef yıldız, e taşlar, y renkli yıldızlar
  function robotCiz(cx, cy, u) {
    const k = u / 100;
    return `<g transform="translate(${cx - 50 * k} ${cy - 50 * k}) scale(${k})"><line x1="50" y1="10" x2="50" y2="24" stroke="#34344a" stroke-width="5"/><circle cx="50" cy="9" r="6" fill="#f07a12"/>`
      + `<rect x="18" y="24" width="64" height="50" rx="14" fill="#2a6fe0" stroke="#1b2a4a" stroke-width="4"/><circle cx="37" cy="47" r="9" fill="#fff"/><circle cx="63" cy="47" r="9" fill="#fff"/><circle cx="39" cy="48" r="4" fill="#1b2a4a"/><circle cx="65" cy="48" r="4" fill="#1b2a4a"/>`
      + `<rect x="30" y="76" width="14" height="16" rx="4" fill="#34344a"/><rect x="56" y="76" width="14" height="16" rx="4" fill="#34344a"/></g>`;
  }
  function kodIzgara(spec) {
    const al = {}; spec.split(";").forEach(p => { const i = p.indexOf("="); if (i < 0) al.boy = p; else al[p.slice(0, i)] = p.slice(i + 1); });
    const [W, H] = al.boy.split(",").map(Number), u = 96 / Math.max(W, H), ox = 50 - W * u / 2, oy = 50 - H * u / 2;
    const xy = s => s.split(",").map(Number), mer = (x, y) => [ox + (x + 0.5) * u, oy + (y + 0.5) * u];
    let s = "";
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) s += `<rect x="${(ox + x * u).toFixed(1)}" y="${(oy + y * u).toFixed(1)}" width="${u.toFixed(1)}" height="${u.toFixed(1)}" fill="${(x + y) % 2 ? "#eef3fb" : "#f8fbff"}" stroke="#c9d3e6" stroke-width="1"/>`;
    const sekilKoy = (x, y, ic, olcek) => { const [a, b] = mer(x, y), kk = u / 100 * (olcek || 0.8); return `<g transform="translate(${a - 50 * kk} ${b - 50 * kk}) scale(${kk})">${ic}</g>`; };
    (al.e ? al.e.split("_") : []).forEach(p => { const [x, y] = xy(p); s += sekilKoy(x, y, `<path d="M12,80 L20,34 L46,16 L78,26 L90,60 L80,84 Z" fill="#8d7b6a" stroke="#4a3f36" stroke-width="5" stroke-linejoin="round"/><path d="M30,40 L48,30 L64,36" fill="none" stroke="#b6a796" stroke-width="5" stroke-linecap="round"/>`, 0.86); });
    (al.y ? al.y.split("_") : []).forEach(p => { const [r, c] = p.split("@"), [x, y] = xy(c); s += sekilKoy(x, y, YOL.yildiz(`fill="${RENK[r]}" stroke="rgba(0,0,0,.25)" stroke-width="3"`)); });
    if (al.h) { const [x, y] = xy(al.h); s += sekilKoy(x, y, YOL.yildiz(`fill="${RENK.sari}" stroke="#d99a00" stroke-width="4"`)); }
    if (al.r) { const [x, y] = xy(al.r), [a, b] = mer(x, y); s += robotCiz(a, b, u * 0.9); }
    return s;
  }
  // Ok dizisi (komutlar): "@oklar:RRUL" → R sağ, L sol, U yukarı, D aşağı; her ok 50 genişlikte
  const OKAC = { R: 0, D: 90, L: 180, U: 270 };
  function oklar(s) {
    return s.split("").map((c, i) => `<g transform="translate(${i * 50 + 25} 50) rotate(${OKAC[c]}) scale(0.44) translate(-50 -50)">${YOL.ok(`fill="${RENK.mavi}" stroke="rgba(0,0,0,.2)" stroke-width="2" stroke-linejoin="round"`)}</g>`).join("");
  }
  function ozel(t) {
    const i = t.indexOf(":"), tur = t.slice(1, i), v = t.slice(i + 1);
    if (tur === "kup") return { w: 100, svg: kupYapi(kupCoz(v), false) };
    if (tur === "kupe") return { w: 100, svg: kupYapi(kupCoz(v), true) };
    if (tur === "kod") return { w: 200, h: 200, svg: `<g transform="scale(2)">${kodIzgara(v)}</g>` };
    if (tur === "oklar") { if (!/^[RLUD]+$/.test(v)) throw new Error("Bilinmeyen ok: " + t); return { w: v.length * 50, svg: `<rect x="-4" y="22" width="${v.length * 50 + 8}" height="56" rx="14" fill="#eef3fb" stroke="#d6e0f0" stroke-width="2"/>` + oklar(v) }; }
    throw new Error("Bilinmeyen özel çizim: " + t);
  }
  // bir hücre: {w, svg} (yükseklik 100)
  function hucre(t) {
    if (t[0] === "@") return ozel(t);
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
    return `<svg class="${sinif || ""}" viewBox="-6 -6 ${h.w + 12} ${(h.h || 100) + 12}" role="img" aria-hidden="true">${h.svg}</svg>`;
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
        // satır yüksekliği: satırdaki en yüksek hücre (çoğu 100; robot ızgarası 200); kısa hücreler dikeyde ortalanır
        const sh = izgara ? 100 : Math.max(100, ...s.filter(o => typeof o !== "object").map(o => hucre(o).h || 100));
        if (typeof oge === "object") { parcalar.push(`<text x="${x + 22}" y="${(sh - 100) / 2 + 66}" text-anchor="middle" font-size="50" font-weight="800" fill="#7a86a8">${oge.yazi}</text>`); x += 44 + ARA; return; }
        const h = hucre(oge);
        parcalar.push(`<g transform="translate(${x} ${(sh - (h.h || 100)) / 2})"${h.yuva ? ' class="yuva" data-yuva="1"' : ""}>${h.svg}</g>`); x += h.w + ARA;
      });
      const sh = izgara ? 100 : Math.max(100, ...s.filter(o => typeof o !== "object").map(o => hucre(o).h || 100));
      return { w: x - ARA, h: sh, svg: parcalar.join("") };
    });
    const W = Math.max(...cizilmis.map(c => c.w)), H = cizilmis.reduce((t, c) => t + c.h, 0) + (cizilmis.length - 1) * SATIR;
    let yy = 0;
    const icerik = cizilmis.map(c => { const g = `<g transform="translate(${(W - c.w) / 2} ${yy})">${c.svg}</g>`; yy += c.h + SATIR; return g; }).join("");
    const p = 14;
    return `<svg class="sahne-svg" viewBox="${-p} ${-p} ${W + 2 * p} ${H + 2 * p}" style="--olcek:${olcek || 1}" role="img" aria-label="Soru görseli">${icerik}</svg>`;
  }
  PB.Sekil = { coz, tek, hucre, svg, sahne, RENK, YOL, kupYapi, robotCiz };
})();
