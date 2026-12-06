/* v003 – tek animasyon döngüsü + hareketli göl dünyası (kamera, nilüfer salınımı, su ışıltısı, halkalar, sazlık, kelebek, yusufçuk).
   Hepsi transform/opacity ile (GPU dostu); rakam üreten hiçbir efekt yok. */
window.PV = window.PV || {};
PV.Dongu = (function () {
  const isler = new Set(); const TEST = /[#&]test/.test(location.hash);
  let calisiyor = false;
  function tur(t) {
    isler.forEach(f => { try { f(t); } catch (e) { console.error(e); } });
    TEST ? setTimeout(() => tur(performance.now()), 16) : requestAnimationFrame(tur);
  }
  return {
    ekle(f) { isler.add(f); if (!calisiyor) { calisiyor = true; TEST ? setTimeout(() => tur(performance.now()), 0) : requestAnimationFrame(tur); } },
    cikar(f) { isler.delete(f); }
  };
})();

PV.Dunya = (function () {
  const PED_X = [176, 506, 836, 1164, 1494], PED_Y = 585;
  const dunya = document.getElementById("dunya"), efekt = document.getElementById("efekt");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();

  // ---- nilüferler (arka plandan kesilmiş kopyalar, hafif salınır) ----
  const nilufer = PED_X.map((x, i) => {
    const im = document.createElement("img"); im.src = `gorsel/nilufer_${i}.png`; im.className = "nilufer-parca"; im.alt = "";
    im.style.left = (x - 170) + "px"; im.style.top = "512px"; document.getElementById("nilufer-katman").appendChild(im); return im;
  });
  const batma = [0, 0, 0, 0, 0];                       // iniş anında nilüferin suya basması
  function niluferBas(i, guc = 1) { if (i >= 0 && i < 5) batma[i] = Math.max(batma[i], guc); }

  // ---- sazlıklar ----
  const sazSol = document.getElementById("sazSol"), sazSag = document.getElementById("sazSag");

  // ---- su ışıltıları (sabit yerler, sırayla parlar) ----
  const ISILTI = [];
  for (let k = 0; k < 26; k++) {
    const x = 60 + ((k * 397) % 1560), y = k % 2 ? 380 + ((k * 53) % 130) : 660 + ((k * 89) % 230);
    const d = document.createElement("div"); d.className = "isilti"; d.style.left = x + "px"; d.style.top = y + "px";
    d.style.animationDelay = (-(k * 0.37) % 3.2).toFixed(2) + "s"; d.style.animationDuration = (2.4 + (k % 5) * 0.35) + "s";
    document.getElementById("su-katman").appendChild(d); ISILTI.push(d);
  }

  // ---- halkalar ----
  const svg = document.getElementById("halkalar");
  function halka(x, y, buyuk = 1) {
    for (let k = 0; k < 3; k++) {
      const e = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      e.setAttribute("cx", x); e.setAttribute("cy", y); e.setAttribute("rx", 40); e.setAttribute("ry", 10);
      e.setAttribute("class", "halka"); svg.appendChild(e);
      const a = e.animate([{ transform: "scale(.6)", opacity: .8 }, { transform: `scale(${(3 + k) * buyuk})`, opacity: 0 }],
        { duration: 1100 + k * 250, delay: k * 160, easing: "cubic-bezier(.2,.6,.3,1)" });
      e.style.transformOrigin = `${x}px ${y}px`; e.style.transformBox = "view-box"; a.onfinish = () => e.remove();
    }
  }
  function sicrama(x, y) {
    halka(x, y, 1.4);
    for (let k = 0; k < 16; k++) {
      const d = document.createElement("div"); d.className = "damla"; d.style.left = x + "px"; d.style.top = y + "px"; efekt.appendChild(d);
      const aci = -Math.PI * (k / 15), r = 70 + (k % 4) * 40;
      d.animate([{ transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${Math.cos(aci) * r}px, ${Math.sin(aci) * r * 1.2}px)`, opacity: 1, offset: .55 },
        { transform: `translate(${Math.cos(aci) * r * 1.3}px, ${Math.sin(aci) * r * .2 + 40}px)`, opacity: 0 }],
        { duration: 900, easing: "ease-out" }).onfinish = () => d.remove();
    }
  }
  function damlalar(x, y) {
    for (let k = 0; k < 14; k++) {
      const d = document.createElement("div"); d.className = "damla kucuk"; d.style.left = x + "px"; d.style.top = y + "px"; efekt.appendChild(d);
      const yon = k % 2 ? 1 : -1, r = 60 + (k % 5) * 22;
      d.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${yon * r}px, ${-30 + (k % 3) * 25}px)`, opacity: 0 }],
        { duration: 600, easing: "ease-out" }).onfinish = () => d.remove();
    }
  }
  function kivilcim(x, y) {
    for (let k = 0; k < 26; k++) {
      const d = document.createElement("div"); d.className = "kivilcim"; d.style.left = x + "px"; d.style.top = y + "px"; efekt.appendChild(d);
      const a = k / 26 * Math.PI * 2, r = 90 + (k % 4) * 45;
      d.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r - 70}px) scale(.3)`, opacity: 0 }],
        { duration: 900 + (k % 3) * 200, easing: "cubic-bezier(.1,.7,.3,1)" }).onfinish = () => d.remove();
    }
  }

  // ---- kelebekler ve yusufçuk ----
  function bocek(tur, renk) {
    const d = document.createElement("div"); d.className = "bocek " + tur;
    d.innerHTML = tur === "kelebek"
      ? `<svg viewBox="-30 -24 60 48"><g class="kanat sol"><path d="M0 0 C-8 -22 -30 -22 -26 -4 C-24 6 -10 6 0 0Z" fill="${renk}"/><path d="M0 2 C-6 14 -20 18 -18 8 C-16 2 -6 2 0 2Z" fill="${renk}" opacity=".85"/></g>`
        + `<g class="kanat sag"><path d="M0 0 C8 -22 30 -22 26 -4 C24 6 10 6 0 0Z" fill="${renk}"/><path d="M0 2 C6 14 20 18 18 8 C16 2 6 2 0 2Z" fill="${renk}" opacity=".85"/></g>`
        + `<ellipse rx="2.2" ry="9" fill="#3a2a2a"/></svg>`
      : `<svg viewBox="-40 -16 80 32"><g class="kanat ust"><ellipse cx="-4" cy="-7" rx="18" ry="4.5" fill="#cfefff" opacity=".7"/><ellipse cx="6" cy="-7" rx="16" ry="4" fill="#cfefff" opacity=".7"/></g>`
        + `<g class="kanat alt"><ellipse cx="-4" cy="7" rx="16" ry="4" fill="#cfefff" opacity=".6"/><ellipse cx="6" cy="7" rx="14" ry="3.6" fill="#cfefff" opacity=".6"/></g>`
        + `<rect x="-36" y="-2" width="44" height="4" rx="2" fill="${renk}"/><circle cx="10" r="4.5" fill="${renk}"/></svg>`;
    document.getElementById("bocek-katman").appendChild(d); return d;
  }
  const BOCEKLER = [
    // v008: çiçeklerin üstünde gidip gelen pembe kelebek kaldırıldı (kullanıcı)
    { el: bocek("kelebek", "#ffd25a"), yol: (s) => [1180 + 220 * Math.sin(s * .17 + 2) + 50 * Math.sin(s * 1.1), 250 + 60 * Math.sin(s * .29 + 1) + 20 * Math.sin(s * 2.4)], boy: 1.2 },
    // v009: nilüferlerin üstünde uçan yusufçuk kaldırıldı (kullanıcı)
  ];
  const onceki = BOCEKLER.map(() => [0, 0]);

  // ---- kamera ----
  const OLCEK = 1.04, MAX_X = (OLCEK - 1) * 1672 / 2, MAX_Y = (OLCEK - 1) * 941 / 2;
  let kam = { x: 0, y: 0, s: OLCEK }, hedef = { x: 0, y: 0, s: OLCEK };
  function kameraHedef(x, y, aninda) {
    hedef.x = Math.max(-MAX_X, Math.min(MAX_X, (836 - x) * 0.45));
    hedef.y = Math.max(-MAX_Y, Math.min(MAX_Y, (PED_Y - y) * 0.18));
    if (aninda) { kam.x = hedef.x; kam.y = hedef.y; }
  }
  let yakinT = 0;
  function yakinlas(x, ms = 1400) {                       // kutlamada kısa yakınlaşma
    yakinT = performance.now() + ms; hedef.s = OLCEK * 1.1; kameraHedef(x, PED_Y - 60);
  }

  PV.Dongu.ekle(function (t) {
    const s = (t - t0) / 1000;
    if (yakinT && t > yakinT) { yakinT = 0; hedef.s = OLCEK; }
    const k = azHareket ? 1 : 0.07;
    kam.x += (hedef.x - kam.x) * k; kam.y += (hedef.y - kam.y) * k; kam.s += (hedef.s - kam.s) * k;
    // kenar boşluğu görünmesin: ölçeğe göre sınırla
    const mx = (kam.s - 1) * 1672 / 2, my = (kam.s - 1) * 941 / 2;
    dunya.style.transform = `translate3d(${Math.max(-mx, Math.min(mx, kam.x)).toFixed(2)}px, ${Math.max(-my, Math.min(my, kam.y)).toFixed(2)}px, 0) scale(${kam.s.toFixed(4)})`;
    if (azHareket) return;
    nilufer.forEach((im, i) => {
      batma[i] *= 0.9;
      const y = Math.sin(s * 1.3 + i * 1.7) * 2.2 + batma[i] * 9, r = Math.sin(s * .8 + i * 2.3) * .5;
      im.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(2)}deg)`;
    });
    sazSol.style.transform = `skewX(${(Math.sin(s * .7) * 1.4 + Math.sin(s * 1.9) * .4).toFixed(2)}deg)`;
    sazSag.style.transform = `skewX(${(Math.sin(s * .6 + 1.5) * 1.3 + Math.sin(s * 1.7) * .4).toFixed(2)}deg)`;
    BOCEKLER.forEach((b, i) => {
      const [x, y] = b.yol(s), [px] = onceki[i], yon = x >= px ? 1 : -1; onceki[i] = [x, y];
      b.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${yon * b.boy}, ${b.boy})`;
    });
    // ara sıra kendiliğinden halka (sabit ritim)
    const n = Math.floor(s / 2.2); if (n !== PV.Dunya._sonHalka) { PV.Dunya._sonHalka = n; halka(200 + ((n * 467) % 1300), n % 2 ? 470 : 760, .6); }
  });

  return { PED_X, PED_Y, halka, sicrama, damlalar, kivilcim, niluferBas, kameraHedef, yakinlas, _sonHalka: -1 };
})();
