/* Polvikland BİLSEM – Zekâ Oyunları v001 (07.12.2026). Polvikland'ın özgün oyunlarıdır.
   5 oyun × seviyeler; yıldız (1–3) alınca sonraki seviye açılır. Veri yalnız bu cihazda (pv_bilsem → oyunlar). */
window.PB = window.PB || {};
(function () {
  "use strict";
  const SK = PB.Sekil;
  let C = null;                       // uygulama bağlamı: app, ust, baglaGit, V, kaydet
  let no = 0, tus = null;             // ekran sayacı (eski zamanlayıcılar kendini iptal eder) · klavye
  const bekle = (ms, fn) => { const n = no; setTimeout(() => { if (n === no) fn(); }, ms); };
  addEventListener("keydown", e => { if (tus) tus(e); });
  const rnd = n => Math.floor(Math.random() * n);
  const karis = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sec = a => a[rnd(a.length)];
  const bugun = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const RENKLER = ["kirmizi", "mavi", "yesil", "sari", "mor", "turuncu", "pembe"];
  const KIM = { kopuk: { ad: "Köpük", img: "gorsel/poz_04.png" }, maya: { ad: "Maya", img: "gorsel/maya.jpg" }, polvik: { ad: "Polvik", img: "gorsel/polvik.jpg" } };
  const yildizYaz = n => "★".repeat(n) + "☆".repeat(3 - n);

  // ---------- kayıt ----------
  function kayit(id) { const V = C.V(); V.oyunlar = V.oyunlar || {}; return V.oyunlar[id] = V.oyunlar[id] || { acik: 1, yildiz: {}, oynama: 0, son: "" }; }
  const toplamYildiz = k => Object.values(k.yildiz).reduce((t, y) => t + y, 0);

  // ---------- ortak ekranlar ----------
  function menu() {
    no++; tus = null;
    const gunun = OYUN[Math.floor(Date.now() / 864e5) % OYUN.length].id;
    C.app.innerHTML = C.ust("Zekâ Oyunları", "ana") + `<div class="kaydir"><div class="ic">
      <div class="kopuk-satir"><img src="${KIM.kopuk.img}" alt="Köpük"><div class="balon">Oyun zamanı! Her oyunun seviyeleri var. Yıldız topla, yeni seviyeleri aç. Günde 10–15 dakika yeter!</div></div>
      <div class="izgara" style="margin-top:18px">${OYUN.map(o => { const k = kayit(o.id), K = KIM[o.kim];
        return `<button class="kartb oyun-kart${o.id === gunun ? " buyuk" : ""}" data-o="${o.id}"><span class="oyun-bas"><img src="${K.img}" alt="${K.ad}"><span class="ik">${o.ik}</span>${o.id === gunun ? `<span class="gunun">Günün oyunu</span>` : ""}</span>
          <b>${o.ad}</b><span>${o.aciklama}</span><span class="oyun-alt">${o.beceri} · ⭐ ${toplamYildiz(k)}/${o.seviyeler.length * 3}</span></button>`; }).join("")}</div>
      <p class="not" style="margin-top:20px">Polvikland'ın özgün zekâ oyunlarıdır. İlerleme yalnız bu cihazda saklanır.</p>
    </div></div>`;
    C.baglaGit();
    C.app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => seviyeEkrani(OYUN.find(o => o.id === b.dataset.o)));
  }
  function seviyeEkrani(o) {
    no++; tus = null;
    const k = kayit(o.id), K = KIM[o.kim];
    C.app.innerHTML = C.ust(o.ik + " " + o.ad, "oyunlar") + `<div class="kaydir"><div class="ic">
      <div class="kopuk-satir"><img class="yuvarlak" src="${K.img}" alt="${K.ad}"><div class="balon"><b>${K.ad}:</b> ${o.nasil}</div></div>
      <h2>Seviyeler</h2>
      <div class="seviyeler">${o.seviyeler.map((s, i) => { const acik = i < k.acik, y = k.yildiz[i] || 0;
        return `<button class="seviye${acik ? "" : " kilit"}${y ? " gecti" : ""}" data-s="${i}" ${acik ? "" : "disabled"} aria-label="Seviye ${i + 1}: ${s.ad}${acik ? "" : ", kilitli"}">
          <span class="sno">${acik ? i + 1 : "🔒"}</span><span class="sad">${s.ad}</span><span class="syil">${acik ? yildizYaz(y) : "Önceki seviyeden yıldız al"}</span></button>`; }).join("")}</div>
      <p class="not">Bir seviyede en az 1 yıldız alınca sonraki seviye açılır.</p>
    </div></div>`;
    C.baglaGit();
    C.app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => oyna(o, +b.dataset.s));
    tus = e => { if (e.key === "Escape") menu(); };
  }
  function oyna(o, i) {
    no++;
    C.app.innerHTML = `<div class="oyun-ekran"><header class="ust-bar"><button class="yb" id="ocik" aria-label="Oyundan çık" title="Çık">✕</button>
        <div class="bas">${o.ik} ${o.ad} · Seviye ${i + 1}</div><span class="cip oyun-cip" id="odurum"></span></header>
      <div class="oyun-yon" id="oyon" aria-live="polite"></div><main class="oyun-alan" id="oalan"></main></div>`;
    const E = { alan: C.app.querySelector("#oalan"), yon: t => { C.app.querySelector("#oyon").innerHTML = t; }, durum: t => { C.app.querySelector("#odurum").textContent = t; } };
    C.app.querySelector("#ocik").onclick = () => seviyeEkrani(o);
    tus = e => { if (e.key === "Escape") seviyeEkrani(o); };
    o.oyna(o.seviyeler[i], E, (yildiz, metin) => bitti(o, i, yildiz, metin));
  }
  function bitti(o, i, y, metin) {
    no++; tus = null;
    const k = kayit(o.id), onceki = k.yildiz[i] || 0;
    k.oynama++; k.son = bugun(); k.yildiz[i] = Math.max(onceki, y);
    const yeniAcildi = y >= 1 && k.acik === i + 1 && i + 1 < o.seviyeler.length;
    if (yeniAcildi) k.acik = i + 2;
    C.kaydet();
    const K = KIM[o.kim], sonraki = i + 1 < o.seviyeler.length && k.acik > i + 1;
    const soz = y === 3 ? "Muhteşem! Üç yıldız!" : y === 2 ? "Çok iyi! Bir daha dene, üç yıldızı da alabilirsin." : y === 1 ? "Güzel! Seviyeyi geçtin." : "Az kaldı! Bir daha deneyelim.";
    C.app.innerHTML = C.ust(o.ik + " " + o.ad, "oyunlar") + `<div class="kaydir"><div class="ic" style="text-align:center">
      <img class="yuvarlak buyuk-yuz" src="${K.img}" alt="${K.ad}">
      <div class="yildizlar" aria-label="${y} yıldız">${[0, 1, 2].map(j => `<span class="${j < y ? "dolu" : ""}" style="animation-delay:${j * 0.25}s">★</span>`).join("")}</div>
      <h2>${soz}</h2><p>${metin}</p>
      ${yeniAcildi ? `<p><b>🔓 Seviye ${i + 2} açıldı!</b></p>` : ""}
      <div class="satir-ort">
        <button class="btn ikincil" id="tekrar">↻ Tekrar oyna</button>
        ${sonraki ? `<button class="btn mavi" id="sonraki">Sonraki seviye ▶</button>` : ""}
        <button class="btn" data-git="oyunlar">Oyunlar</button>
      </div></div></div>`;
    C.baglaGit();
    C.app.querySelector("#tekrar").onclick = () => oyna(o, i);
    const sb = C.app.querySelector("#sonraki"); if (sb) { sb.onclick = () => oyna(o, i + 1); sb.focus(); } else C.app.querySelector("#tekrar").focus();
  }

  // ---------- 1. Hafıza Kartları (Köpük) ----------
  function hafizaKartlari(s) {
    if (s.benzer === 2) {
      const havuz = [];
      karis(["el", "bayrak", "ok", "dik"]).slice(0, 3).forEach(sh => { const c = sec(RENKLER);
        [0, 90, 180, 270].forEach(d => { havuz.push(`${sh}.${c}${d ? "." + d : ""}`); if (sh === "el" || sh === "bayrak") havuz.push(`${sh}.${c}${d ? "." + d : ""}.a`); }); });
      return karis(havuz).slice(0, s.cift);
    }
    if (s.benzer === 1) {
      const sh = karis(["daire", "kare", "ucgen", "yildiz", "kalp", "elmas"]).slice(0, Math.ceil(s.cift / 2)), r = karis(RENKLER);
      const t = []; sh.forEach((x, j) => { t.push(`${x}.${r[j % 7]}`); t.push(`${x}.${r[(j + 3) % 7]}`); });
      return karis(t).slice(0, s.cift);
    }
    const sh = karis(["daire", "kare", "ucgen", "yildiz", "kalp", "elmas", "ok", "yarim", "el", "bayrak"]), r = karis(RENKLER);
    return sh.slice(0, s.cift).map((x, j) => `${x}.${r[j % 7]}`);
  }
  function hafizaOyna(s, E, son) {
    const kartlar = karis(hafizaKartlari(s).flatMap(t => [t, t])), sat = Math.ceil(kartlar.length / s.kol);
    let acik = [], bulunan = 0, hamle = 0, mesgul = false;
    E.yon("Kartlara dokun, aynı iki şekli bul!");
    E.alan.innerHTML = `<div class="kart-izgara" style="--kol:${s.kol};--sat:${sat}">${kartlar.map((t, i) =>
      `<button class="hk" data-i="${i}" aria-label="Kart ${i + 1}, kapalı"><span class="arka">?</span><span class="on">${SK.svg(t)}</span></button>`).join("")}</div>`;
    const bt = [...E.alan.querySelectorAll(".hk")];
    const yaz = () => E.durum(`Hamle ${hamle} · ${bulunan}/${s.cift}`); yaz();
    bt.forEach((b, i) => b.onclick = () => {
      if (mesgul || b.classList.contains("acik")) return;
      b.classList.add("acik"); b.setAttribute("aria-label", `Kart ${i + 1}, açık`); acik.push(i);
      if (acik.length < 2) return;
      hamle++; const [x, y] = acik; acik = [];
      if (kartlar[x] === kartlar[y]) {
        bulunan++; bt[x].classList.add("eslesti"); bt[y].classList.add("eslesti"); bt[x].disabled = bt[y].disabled = true; yaz();
        if (bulunan === s.cift) bekle(700, () => { const o = hamle / s.cift; son(o <= 1.6 ? 3 : o <= 2.4 ? 2 : 1, `${s.cift} çifti ${hamle} hamlede buldun.`); });
      } else {
        mesgul = true; yaz();
        bekle(950, () => { [x, y].forEach(j => { bt[j].classList.remove("acik"); bt[j].setAttribute("aria-label", `Kart ${j + 1}, kapalı`); }); mesgul = false; });
      }
    });
  }

  // ---------- 2. Sırayı Hatırla (Maya) ----------
  function siraOyna(s, E, son) {
    const TUR = 3; let tur = 0, dogru = 0;
    const sekiller = karis(["daire", "kare", "ucgen", "yildiz", "kalp", "elmas", "ok", "yarim", "bayrak"]), r = karis(RENKLER);
    E.alan.innerHTML = `<div class="sira-izgara">${sekiller.map((x, i) => `<button class="sk" data-i="${i}" aria-label="${i + 1}. kutu">${SK.svg(`${x}.${r[i % 7]}`)}<span class="rozet"></span></button>`).join("")}</div>
      <button class="btn mavi" id="basla">▶ Başla</button>`;
    const bt = [...E.alan.querySelectorAll(".sk")], basla = E.alan.querySelector("#basla");
    let dizi = [], beklenen = [], adim = 0, dinle = false;
    const kilit = k => bt.forEach(b => { b.disabled = k; });
    kilit(true);
    E.yon(s.ters ? "Şekiller sırayla parlayacak. Sonra <b>sondan başa doğru</b> dokun!" : "Şekiller sırayla parlayacak. İyi izle, sonra <b>aynı sırayla</b> dokun!");
    const yaz = () => E.durum(`Tur ${Math.min(tur + 1, TUR)}/${TUR} · ✓ ${dogru}`); yaz();
    function goster() {
      basla.classList.add("gizli"); kilit(true);
      dizi = karis([...Array(9).keys()]).slice(0, s.uz); beklenen = s.ters ? dizi.slice().reverse() : dizi; adim = 0;
      E.yon("👀 İyi izle…");
      dizi.forEach((j, k) => { bekle(600 + k * 1000, () => bt[j].classList.add("yan")); bekle(600 + k * 1000 + 700, () => bt[j].classList.remove("yan")); });
      bekle(600 + s.uz * 1000, () => { dinle = true; kilit(false); E.yon(s.ters ? "Şimdi sen: <b>sondan başa doğru</b> dokun!" : "Şimdi sen: <b>aynı sırayla</b> dokun!"); bt[0].focus(); });
    }
    function turBitti(basarili) {
      dinle = false; kilit(true); tur++; if (basarili) dogru++; yaz();
      if (tur >= TUR) return bekle(1300, () => son(dogru, `${TUR} turdan ${dogru} tanesini doğru yaptın.`));
      bekle(basarili ? 1100 : 2600, () => { bt.forEach(b => { b.classList.remove("iyi", "kotu", "goster"); b.querySelector(".rozet").textContent = ""; }); E.yon("Hazır mısın?"); basla.textContent = "▶ Sonraki tur"; basla.classList.remove("gizli"); basla.focus(); });
    }
    bt.forEach((b, i) => b.onclick = () => {
      if (!dinle) return;
      if (i === beklenen[adim]) {
        b.classList.add("iyi"); b.querySelector(".rozet").textContent = adim + 1; adim++;
        if (adim === beklenen.length) { E.yon("✅ Harika, doğru sıra!"); turBitti(true); }
      } else {
        b.classList.add("kotu"); E.yon("Olmadı. Doğru sıra numaralarla gösteriliyor.");
        beklenen.forEach((j, k) => { bt[j].classList.add("goster"); bt[j].querySelector(".rozet").textContent = k + 1; });
        turBitti(false);
      }
    });
    basla.onclick = goster;
    basla.focus();
  }

  // ---------- 3. Farklı Olanı Bul (Polvik) ----------
  const FARK = {
    renk() { const s = sec(["daire", "kare", "ucgen", "yildiz", "kalp", "elmas", "ok"]), [a, b] = karis(RENKLER); return [`${s}.${a}`, `${s}.${b}`]; },
    sekil() { const c = sec(RENKLER), [a, b] = karis(sec([["kare", "kesik"], ["daire", "yarim"], ["ucgen", "dik"], ["yildiz", "elmas"], ["kare", "elmas"], ["daire", "kalp"]])); return [`${a}.${c}`, `${b}.${c}`]; },
    donme() { const s = sec(["ok", "dik", "el", "bayrak", "ucgen", "kesik", "yarim"]), c = sec(RENKLER), d0 = sec([0, 90, 180, 270]), d1 = (d0 + sec([90, 180, 270])) % 360;
      const t = d => `${s}.${c}${d ? "." + d : ""}`; return [t(d0), t(d1)]; },
    ayna() { const s = sec(["el", "bayrak"]), c = sec(RENKLER), d = sec([0, 90, 180, 270]), t = `${s}.${c}${d ? "." + d : ""}`; return [t, t + ".a"]; },
    kose() { const [c1, c2] = karis(["mavi", "yesil", "mor", "turuncu"]).concat(); const [k1, k2] = karis(["ul", "ur", "dl", "dr"]);
      const t = k => `kare.${c1}~daire.sari.kk.${k}`; return Math.random() < 0.5 ? [t(k1), t(k2)] : [`kare.${c1}~daire.sari.kk.${k1}~yildiz.kirmizi.kk.${k2}`, `kare.${c1}~daire.sari.kk.${k2}~yildiz.kirmizi.kk.${k1}`]; }
  };
  function farkliOyna(s, E, son) {
    const TUR = 8; let tur = 0, hata = 0, bas = performance.now();
    E.yon("Hepsi aynı, <b>yalnız biri farklı</b>. Farklı olanı bul ve dokun!");
    function yeni() {
      const [taban, tek] = FARK[sec(s.tur)](), n = s.n * s.n, yer = rnd(n);
      E.durum(`${tur + 1}/${TUR} · Hata ${hata}`);
      E.alan.innerHTML = `<div class="fark-izgara" style="--n:${s.n}">${[...Array(n)].map((_, i) => `<button class="fk" data-i="${i}" aria-label="${i + 1}. şekil">${SK.svg(i === yer ? tek : taban)}</button>`).join("")}</div>`;
      E.alan.querySelectorAll(".fk").forEach((b, i) => b.onclick = () => {
        if (b.disabled) return;
        if (i === yer) {
          b.classList.add("iyi"); E.alan.querySelectorAll(".fk").forEach(x => { x.disabled = true; }); tur++;
          if (tur >= TUR) bekle(700, () => { const sn = Math.round((performance.now() - bas) / 1000); son(hata === 0 ? 3 : hata <= 2 ? 2 : 1, `${TUR} farklıyı ${sn} saniyede buldun, ${hata} kez yanlış dokundun.`); });
          else bekle(650, yeni);
        } else { hata++; b.classList.add("kotu"); b.disabled = true; E.durum(`${tur + 1}/${TUR} · Hata ${hata}`); }
      });
    }
    yeni();
  }

  // ---------- 4. Ayna Simetrisi (Maya) ----------
  function aynaOyna(s, E, son) {
    const TUR = 5, RK = ["mavi", "turuncu"].slice(0, s.renk), HEX = { mavi: SK.RENK.mavi, turuncu: SK.RENK.turuncu };
    let tur = 0, ilkte = 0;
    E.yon(s.yatay ? "Kesikli çizgi bir ayna. <b>Alt yarıyı</b> üstün aynadaki görüntüsü gibi boya!" : "Kesikli çizgi bir ayna. <b>Sağ yarıyı</b> soldakinin aynadaki görüntüsü gibi boya!");
    function yeni() {
      E.durum(`${tur + 1}/${TUR} · İlk denemede ✓ ${ilkte}`);
      const R = s.sat, Cc = s.sut, N = R * Cc, dolu = s.min + rnd(s.max - s.min + 1);
      const sol = Array(N).fill(0); karis([...Array(N).keys()]).slice(0, dolu).forEach(j => { sol[j] = 1 + rnd(s.renk); });
      const sag = Array(N).fill(0); let deneme = 0;
      // karşılık: dikey eksende (r,c) ↔ (r, Cc-1-c); yatay eksende (r,c) ↔ (R-1-r, c)
      const es = j => { const r = Math.floor(j / Cc), c = j % Cc; return s.yatay ? (R - 1 - r) * Cc + c : r * Cc + (Cc - 1 - c); };
      const hucre = (v, sinif, i) => i == null ? `<div class="ah ${sinif}" style="${v ? `background:${HEX[RK[v - 1]]}` : ""}"></div>`
        : `<button class="ah ${sinif}" data-i="${i}" aria-label="Boyanacak kare ${i + 1}" style="${v ? `background:${HEX[RK[v - 1]]}` : ""}"></button>`;
      const solH = sol.map(v => hucre(v, "sabit")).join(""), sagH = sag.map((v, i) => hucre(v, "bos-h", i)).join("");
      E.alan.innerHTML = `<div class="ayna-kap${s.yatay ? " yatay" : ""}" style="--sat:${R};--sut:${Cc}">
          <div class="ayna-yari">${solH}</div><div class="ayna-cizgi" aria-hidden="true"></div><div class="ayna-yari oyuncu">${sagH}</div></div>
        ${s.renk > 1 ? `<p class="ipucu-renk">Dokundukça değişir: boş → <b style="color:${HEX.mavi}">mavi</b> → <b style="color:${HEX.turuncu}">turuncu</b> → boş</p>` : ""}
        <div class="satir-ort"><button class="btn ikincil" id="temizle">Temizle</button><button class="btn mavi" id="kontrol">Kontrol et ✓</button></div>`;
      const bt = [...E.alan.querySelectorAll(".oyuncu .ah")];
      const boya = i => { const b = bt[i], v = sag[i]; b.style.background = v ? HEX[RK[v - 1]] : ""; b.classList.remove("kotu"); };
      bt.forEach((b, i) => b.onclick = () => { sag[i] = (sag[i] + 1) % (s.renk + 1); boya(i); });
      E.alan.querySelector("#temizle").onclick = () => { sag.fill(0); bt.forEach((_, i) => boya(i)); };
      E.alan.querySelector("#kontrol").onclick = () => {
        deneme++; let yanlis = 0;
        sag.forEach((v, i) => { const ok = v === sol[es(i)]; bt[i].classList.toggle("kotu", !ok); if (!ok) yanlis++; });
        if (!yanlis) {
          if (deneme === 1) ilkte++; tur++; bt.forEach(b => { b.disabled = true; b.classList.add("iyi-h"); }); E.yon("✅ Tam bir ayna görüntüsü!");
          if (tur >= TUR) bekle(900, () => son(ilkte === TUR ? 3 : ilkte >= 3 ? 2 : 1, `${TUR} resimden ${ilkte} tanesini ilk denemede doğru yaptın.`));
          else bekle(1000, () => { E.yon(s.yatay ? "<b>Alt yarıyı</b> üstün aynadaki görüntüsü gibi boya!" : "<b>Sağ yarıyı</b> soldakinin aynadaki görüntüsü gibi boya!"); yeni(); });
        } else E.yon(`Kırmızı çerçeveli ${yanlis} kare yanlış. Aynaya göre yeniden düşün!`);
      };
    }
    yeni();
  }

  // ---------- 5. Döndür ve Yerleştir (Polvik) ----------
  // durum (r,m) = R^r ∘ M^m (önce ayna, sonra r×90° saat yönünde). Düğmeler ekran düzleminde: ↻ (r+1) · ↺ (r−1) · ⇋ (−r, m^1)
  const adimlar = (s) => [st => [(st[0] + 1) % 4, st[1]]].concat(s.ters ? [st => [(st[0] + 3) % 4, st[1]]] : [], s.ayna ? [st => [(4 - st[0]) % 4, st[1] ^ 1]] : []);
  function enAz(s, hedef) {
    const ops = adimlar(s), gor = { "0,0": 0 }, q = [[0, 0]];
    while (q.length) { const st = q.shift(), d = gor[st]; if (st[0] === hedef[0] && st[1] === hedef[1]) return d; ops.forEach(f => { const n = f(st); if (!(n in gor)) { gor[n] = d + 1; q.push(n); } }); }
    return 99;
  }
  function dondurOyna(s, E, son) {
    const TUR = 6; let tur = 0, fazla = 0;
    E.yon(s.ayna ? "Parçayı döndür ya da aynala. <b>Gölgeyle aynı</b> duruma getir!" : "Parçayı döndür. <b>Gölgeyle aynı</b> duruma getir!");
    function yeni() {
      const c = sec(RENKLER), sh = sec(s.sekil), taban = s.isaret ? `${sh}.${c}~${sec(["daire", "yildiz"])}.${c === "sari" ? "kirmizi" : "sari"}.kk.${sec(["ul", "ur", "dr", "dl"])}` : `${sh}.${c}`;
      let hedef, min;
      do { hedef = [rnd(4), s.ayna ? rnd(2) : 0]; min = enAz(s, hedef); } while (min === 0 || min > s.enCok || min < s.enAz);
      let st = [0, 0], th = 0, f = 0, hamle = 0, bitti = false;
      const ic = SK.hucre(taban).svg;
      const hedefTr = `rotate(${hedef[0] * 90} 50 50)${hedef[1] ? " translate(100 0) scale(-1 1)" : ""}`;
      E.durum(`${tur + 1}/${TUR} · Hamle 0`);
      E.alan.innerHTML = `<div class="dondur-kap">
          <figure><figcaption>Gölge</figcaption><div class="dk-kutu golge"><svg viewBox="-6 -6 112 112" aria-label="Hedef gölge"><g transform="${hedefTr}" opacity=".32">${ic}</g></svg></div></figure>
          <figure><figcaption>Senin parçan</figcaption><div class="dk-kutu"><div class="dk-f" id="dkf"><div class="dk-r" id="dkr"><svg viewBox="-6 -6 112 112" aria-label="Döndürülecek parça">${ic}</svg></div></div></div></figure>
        </div>
        <div class="satir-ort dk-dugmeler">
          <button class="btn mavi" data-op="0" aria-label="Saat yönünde döndür">↻ Döndür</button>
          ${s.ters ? `<button class="btn mavi" data-op="1" aria-label="Ters yönde döndür">↺ Ters döndür</button>` : ""}
          ${s.ayna ? `<button class="btn" data-op="2" aria-label="Aynala, sağı sola çevir">⇋ Aynala</button>` : ""}
        </div>`;
      const fEl = E.alan.querySelector("#dkf"), rEl = E.alan.querySelector("#dkr"), kutu = E.alan.querySelector(".dk-kutu:not(.golge)");
      const ops = adimlar(s);
      function uygula(op) {
        if (bitti) return;
        // ekran düzleminde: ↻ → çevrilmişse iç dönüş ters işler
        if (op === 0) th += f ? -90 : 90; else if (op === 1) th += f ? 90 : -90; else f ^= 1;
        const opIdx = op === 0 ? 0 : op === 1 ? 1 : (s.ters ? 2 : 1);
        st = ops[opIdx](st); hamle++;
        fEl.style.transform = `scaleX(${f ? -1 : 1})`; rEl.style.transform = `rotate(${th}deg)`;
        E.durum(`${tur + 1}/${TUR} · Hamle ${hamle}`);
        if (st[0] === hedef[0] && st[1] === hedef[1]) {
          bitti = true; fazla += hamle - min; tur++; kutu.classList.add("iyi-h");
          E.alan.querySelectorAll("[data-op]").forEach(b => { b.disabled = true; });
          E.yon(hamle === min ? "🎯 Tam oturdu, en kısa yoldan!" : `✅ Tam oturdu! (${min} hamlede de olurdu)`);
          if (tur >= TUR) bekle(1100, () => son(fazla <= 1 ? 3 : fazla <= 4 ? 2 : 1, `${TUR} parçayı yerleştirdin. Gereğinden fazla hamle: ${fazla}.`));
          else bekle(1200, () => { E.yon(s.ayna ? "Parçayı döndür ya da aynala. <b>Gölgeyle aynı</b> duruma getir!" : "Parçayı döndür. <b>Gölgeyle aynı</b> duruma getir!"); yeni(); });
        }
      }
      E.alan.querySelectorAll("[data-op]").forEach(b => b.onclick = () => uygula(+b.dataset.op));
      E.alan.querySelector("[data-op]").focus();
    }
    yeni();
    const esc = tus;
    tus = e => { if (e.key === "Escape") return esc(e); const k = e.key.toLowerCase();
      const b = k === "arrowright" || k === "r" ? '[data-op="0"]' : k === "arrowleft" ? '[data-op="1"]' : k === "a" || k === "m" ? '[data-op="2"]' : null;
      const el = b && E.alan.querySelector(b); if (el && !el.disabled) { el.click(); e.preventDefault(); } };
  }

  // ---------- 6. Robot Kodlama (Köpük) ----------
  const YN = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] }, OKYAZ = { R: "→", L: "←", U: "↑", D: "↓" };
  function uzaklik(W, H, eng, a) {
    const u = { [a]: 0 }, q = [a];
    while (q.length) { const p = q.shift(); for (const [dx, dy] of Object.values(YN)) { const n = [p[0] + dx, p[1] + dy];
      if (n[0] >= 0 && n[1] >= 0 && n[0] < W && n[1] < H && !eng.has(n + "") && !(n in u)) { u[n] = u[p] + 1; q.push(n); } } }
    return u;
  }
  function robotBulmaca(s) {
    const W = s.n, H = s.n;
    for (;;) {
      const h = karis([...Array(W * H).keys()].map(i => [i % W, Math.floor(i / W)]));
      const r = h[0], hd = h[1], ara = s.ara ? h[2] : null, eng = new Set(h.slice(s.ara ? 3 : 2, (s.ara ? 3 : 2) + s.engel).map(p => p + ""));
      const ur = uzaklik(W, H, eng, r);
      let min;
      if (ara) { const ua = uzaklik(W, H, eng, ara); if (!(ara in ur) || !(hd in ua)) continue; min = ur[ara] + ua[hd]; }
      else { if (!(hd in ur)) continue; min = ur[hd]; if (s.dolambac && min === Math.abs(r[0] - hd[0]) + Math.abs(r[1] - hd[1])) continue; }
      if (min >= s.min && min <= s.max) return { W, H, r, hd, ara, eng, min };
    }
  }
  function robotOyna(s, E, son) {
    const TUR = 5; let tur = 0, hata = 0;
    const yonerge = () => E.yon(s.ara ? "Okları seç: robot önce <b>mor yıldızı</b> alsın, sonra <b>sarı yıldıza</b> gitsin. Sonra ▶ Çalıştır!" : s.sinir ? "Robotu sarı yıldıza <b>en kısa yoldan</b> götür. Ok sayısı sınırlı!" : "Okları sırayla seç, robotu <b>sarı yıldıza</b> götür. Sonra ▶ Çalıştır!");
    function yeni() {
      const B = robotBulmaca(s), sinir = s.sinir ? B.min : 14, prog = [];
      let calisiyor = false;
      yonerge(); E.durum(`${tur + 1}/${TUR} · Hata ${hata}`);
      const spec = `@kod:${B.W},${B.H};h=${B.hd}` + (B.eng.size ? ";e=" + [...B.eng].join("_") : "");
      const u = 96 / Math.max(B.W, B.H), ox = 50 - B.W * u / 2, oy = 50 - B.H * u / 2, mer = p => [2 * (ox + (p[0] + 0.5) * u), 2 * (oy + (p[1] + 0.5) * u)];
      const araSvg = B.ara ? (() => { const [a, b] = mer(B.ara), k = 2 * u / 100 * 0.78; return `<g id="ara" transform="translate(${a - 50 * k} ${b - 50 * k}) scale(${k})">${SK.YOL.yildiz(`fill="${SK.RENK.mor}" stroke="rgba(0,0,0,.25)" stroke-width="3"`)}</g>`; })() : "";
      E.alan.innerHTML = `<div class="robot-kap">
          <svg class="robot-tahta" viewBox="-4 -4 208 208" aria-label="Robot tahtası">${SK.hucre(spec).svg}${araSvg}<g id="rob" class="rob"><g class="rob-ic">${SK.robotCiz(0, 0, 2 * u * 0.9)}</g></g></svg>
          <div class="robot-sag">
            <div class="program" id="prog" aria-label="Program"></div>
            <div class="ok-dugmeler">${["U", "L", "D", "R"].map(k => `<button class="btn mavi okb ok-${k}" data-k="${k}" aria-label="${{ U: "Yukarı", L: "Sola", D: "Aşağı", R: "Sağa" }[k]}">${OKYAZ[k]}</button>`).join("")}</div>
            <div class="satir-ort"><button class="btn ikincil" id="sil">⌫ Sil</button><button class="btn ikincil" id="temiz">Temizle</button><button class="btn" id="calis">▶ Çalıştır</button></div>
          </div></div>`;
      const rob = E.alan.querySelector("#rob"), progE = E.alan.querySelector("#prog");
      const koy = (p, anim) => { const [a, b] = mer(p); rob.style.transition = anim ? "transform .35s ease" : "none"; rob.style.transform = `translate(${a}px, ${b}px)`; };
      koy(B.r, false);
      const ciz = (aktif) => { progE.innerHTML = prog.map((k, i) => `<span class="pk${i === aktif ? " aktif" : ""}">${OKYAZ[k]}</span>`).join("") + (prog.length < sinir ? `<span class="pk bos">${prog.length ? "" : "?"}</span>` : "") + (s.sinir ? `<small class="sinir">${prog.length}/${sinir}</small>` : ""); };
      ciz();
      const ekle = k => { if (calisiyor || prog.length >= sinir) return; prog.push(k); ciz(); };
      E.alan.querySelectorAll("[data-k]").forEach(b => b.onclick = () => ekle(b.dataset.k));
      E.alan.querySelector("#sil").onclick = () => { if (!calisiyor) { prog.pop(); ciz(); } };
      E.alan.querySelector("#temiz").onclick = () => { if (!calisiyor) { prog.length = 0; ciz(); } };
      const calis = () => {
        if (calisiyor || !prog.length) return; calisiyor = true; E.alan.querySelectorAll(".robot-sag button").forEach(b => { b.disabled = true; });
        let p = B.r.slice(), aldi = !B.ara, i = 0;
        const araE = E.alan.querySelector("#ara"); if (araE) araE.style.opacity = 1;
        const geriAl = (msg) => { hata++; E.durum(`${tur + 1}/${TUR} · Hata ${hata}`); rob.firstChild.classList.add("salla"); E.yon(msg);
          bekle(1100, () => { rob.firstChild.classList.remove("salla"); koy(B.r, false); if (araE) araE.style.opacity = 1; calisiyor = false; ciz(); E.alan.querySelectorAll(".robot-sag button").forEach(b => { b.disabled = false; }); }); };
        const adim = () => {
          if (i >= prog.length) {
            if (p + "" === B.hd + "" && aldi) {
              tur++; E.yon(prog.length === B.min ? "🎉 Yıldıza ulaştı, en kısa yoldan!" : "🎉 Yıldıza ulaştı!");
              if (tur >= TUR) bekle(1100, () => son(hata === 0 ? 3 : hata <= 2 ? 2 : 1, `${TUR} bulmacayı çözdün. Hatalı çalıştırma: ${hata}.`)); else bekle(1300, yeni);
            } else geriAl(!aldi && p + "" === B.hd + "" ? "Önce mor yıldızı almalıydı! Programı düzelt." : "Robot yıldızda durmadı. Programı düzelt ve yeniden dene.");
            return;
          }
          ciz(i); const [dx, dy] = YN[prog[i]], n = [p[0] + dx, p[1] + dy];
          if (n[0] < 0 || n[1] < 0 || n[0] >= B.W || n[1] >= B.H) return geriAl(`${i + 1}. okta robot tahtanın dışına çıkıyor!`);
          if (B.eng.has(n + "")) return geriAl(`${i + 1}. okta robot taşa çarptı!`);
          p = n; koy(p, true); i++;
          if (B.ara && p + "" === B.ara + "") { aldi = true; bekle(300, () => { if (araE) araE.style.opacity = 0.15; }); }
          bekle(450, adim);
        };
        adim();
      };
      E.alan.querySelector("#calis").onclick = calis;
      tus = e => { if (e.key === "Escape") return cikis(e); const m = { ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R" }[e.key];
        if (m) { ekle(m); e.preventDefault(); } else if (e.key === "Backspace") { E.alan.querySelector("#sil").click(); e.preventDefault(); } else if (e.key === "Enter") { calis(); e.preventDefault(); } };
    }
    const cikis = tus;
    yeni();
  }

  // ---------- 7. Küp Sayma (Maya) ----------
  function kupGizli(hm) { const d = hm.length, w = hm[0].length, H = (x, y) => (x < w && y < d ? hm[y][x] : 0); let g = 0;
    for (let y = 0; y < d; y++) for (let x = 0; x < w; x++) for (let z = 0; z < hm[y][x] - 1; z++) if (H(x + 1, y) > z && H(x, y + 1) > z) g++; return g; }
  function kupUret(s, n0) {
    for (;;) {
      const w = s.w[0] + rnd(s.w[1] - s.w[0] + 1), d = Array.isArray(s.d) ? sec(s.d) : s.d, hm = [];
      for (let y = 0; y < d; y++) { hm.push([]); for (let x = 0; x < w; x++) { let ust = s.max; if (x) ust = Math.min(ust, hm[y][x - 1]); if (y) ust = Math.min(ust, hm[y - 1][x]);
        const alt = (x === 0 && y === 0) || Math.random() < 0.85 ? 1 : 0; hm[y].push(Math.min(alt, ust) + rnd(ust - Math.min(alt, ust) + 1)); } }
      const n = hm.flat().reduce((a, b) => a + b, 0);
      if (hm[0].some(v => v === 0) || n < s.lo || n > s.hi || kupGizli(hm) < (s.gizli || 0)) continue;
      if (n0 != null && n === n0) continue;
      return { hm, n };
    }
  }
  const kupSvg = (hm, et) => `<svg viewBox="0 0 100 100" aria-label="Küp yapısı">${SK.kupYapi(hm, et)}</svg>`;
  const topla = hm => hm.flat().filter(v => v).join(" + ");
  function kupOyna(s, E, son) {
    const TUR = 6; let tur = 0, hata = 0;
    function yeni() {
      E.durum(`${tur + 1}/${TUR} · Hata ${hata}`);
      if (s.kiyas) {
        const A = kupUret(s), Bk = kupUret(s, A.n); E.yon("Hangisinde <b>daha çok</b> küp var? Görünmeyenleri de say!");
        E.alan.innerHTML = `<div class="kup-kiyas">${[A, Bk].map((k, i) => `<button class="kup-kutu" data-i="${i}" aria-label="${i ? "Sağdaki" : "Soldaki"} yapı">${kupSvg(k.hm)}</button>`).join("")}</div>`;
        const bt = [...E.alan.querySelectorAll(".kup-kutu")], dogru = A.n > Bk.n ? 0 : 1;
        bt.forEach((b, i) => b.onclick = () => {
          bt.forEach(x => { x.disabled = true; }); [A, Bk].forEach((k, j) => { bt[j].innerHTML = kupSvg(k.hm, true) + `<b class="kup-say">${k.n}</b>`; });
          bt[dogru].classList.add("iyi"); if (i !== dogru) { bt[i].classList.add("kotu"); hata++; }
          E.yon(i === dogru ? `✅ Doğru! ${A.n} ile ${Bk.n}.` : `Sütunların üstündeki sayıları topla: solda ${A.n}, sağda ${Bk.n}.`); tur++;
          sonraki(i === dogru ? 1600 : 2800);
        });
        return;
      }
      const K = kupUret(s), bas = Math.max(1, K.n - rnd(6)), secenek = [...Array(6).keys()].map(i => bas + i);
      E.yon("Kaç küp var? <b>Görünmeyen küpleri de say!</b>");
      E.alan.innerHTML = `<div class="kup-tek"><div class="kup-kutu buyuk" id="kk">${kupSvg(K.hm)}</div><div class="sayi-dugme">${secenek.map(v => `<button class="btn ikincil" data-v="${v}">${v}</button>`).join("")}</div></div>`;
      const bt = [...E.alan.querySelectorAll("[data-v]")];
      bt.forEach(b => b.onclick = () => {
        const v = +b.dataset.v; bt.forEach(x => { x.disabled = true; if (+x.dataset.v === K.n) x.classList.add("mavi"); });
        E.alan.querySelector("#kk").innerHTML = kupSvg(K.hm, true);
        if (v === K.n) E.yon(`✅ Doğru! ${topla(K.hm)} = ${K.n}`); else { hata++; b.classList.add("yanlis-b"); E.yon(`Sütunları topla: ${topla(K.hm)} = <b>${K.n}</b>. Alttaki küpler görünmese de orada!`); }
        tur++; sonraki(v === K.n ? 1500 : 3200);
      });
      tus = e => { if (e.key === "Escape") return cikis(e); const b = bt.find(x => x.dataset.v === e.key); if (b && !b.disabled) b.click(); };
    }
    function sonraki(ms) { E.durum(`${Math.min(tur + 1, TUR)}/${TUR} · Hata ${hata}`); if (tur >= TUR) bekle(ms, () => son(hata === 0 ? 3 : hata <= 2 ? 2 : 1, `${TUR} yapıdan ${TUR - hata} tanesini doğru saydın.`)); else bekle(ms, yeni); }
    const cikis = tus;
    yeni();
  }

  // ---------- oyun listesi ----------
  const OYUN = [
    { id: "hafiza", ad: "Hafıza Kartları", ik: "🃏", kim: "kopuk", beceri: "Dikkat ve hafıza", aciklama: "Kartları çevir, aynı iki şekli bul.",
      nasil: "Kartlar ters duruyor. İki kart çevir: aynıysa açık kalır, değilse kapanır. Nerede ne olduğunu aklında tut! Az hamlede bitirirsen 3 yıldız.",
      oyna: hafizaOyna, seviyeler: [
        { ad: "3 çift", cift: 3, kol: 3 }, { ad: "4 çift", cift: 4, kol: 4 }, { ad: "6 çift", cift: 6, kol: 4 }, { ad: "8 çift", cift: 8, kol: 4 },
        { ad: "8 çift · benzer renkler", cift: 8, kol: 4, benzer: 1 }, { ad: "10 çift · dönmüş şekiller", cift: 10, kol: 5, benzer: 2 }] },
    { id: "sira", ad: "Sırayı Hatırla", ik: "✨", kim: "maya", beceri: "Dikkat ve hafıza", aciklama: "Parlayan şekilleri aynı sırayla bul.",
      nasil: "Şekiller teker teker parlayacak. İyi izle, sonra aynı sırayla dokun. Zor seviyelerde sondan başa doğru dokunacaksın!",
      oyna: siraOyna, seviyeler: [
        { ad: "3 adım", uz: 3 }, { ad: "4 adım", uz: 4 }, { ad: "5 adım", uz: 5 }, { ad: "6 adım", uz: 6 },
        { ad: "Ters sıra · 3 adım", uz: 3, ters: true }, { ad: "Ters sıra · 4 adım", uz: 4, ters: true }, { ad: "Ters sıra · 5 adım", uz: 5, ters: true }] },
    { id: "farkli", ad: "Farklı Olanı Bul", ik: "🔎", kim: "polvik", beceri: "Görsel zekâ", aciklama: "Hepsi aynı, biri farklı. Bul onu!",
      nasil: "Bir sürü aynı şekil var, yalnız biri farklı: rengi, şekli, yönü ya da küçük bir işareti. Dikkatle bak, acele etme. Hiç yanlış dokunmazsan 3 yıldız!",
      oyna: farkliOyna, seviyeler: [
        { ad: "Renk farkı", n: 3, tur: ["renk"] }, { ad: "Şekil farkı", n: 3, tur: ["sekil"] }, { ad: "Yön farkı", n: 4, tur: ["donme"] },
        { ad: "Ayna farkı", n: 4, tur: ["ayna"] }, { ad: "Küçük işaret farkı", n: 4, tur: ["kose"] }, { ad: "Karışık · büyük tablo", n: 5, tur: ["donme", "ayna", "kose"] }] },
    { id: "ayna", ad: "Ayna Simetrisi", ik: "🪞", kim: "maya", beceri: "Uzamsal düşünme", aciklama: "Resmin aynadaki görüntüsünü boya.",
      nasil: "Ortadaki kesikli çizgi bir ayna. Aynanın öbür yanındaki kareleri boyayarak resmin aynadaki görüntüsünü yap. Aynaya yakın olan kare aynaya yakın kalır!",
      oyna: aynaOyna, seviyeler: [
        { ad: "Küçük tablo", sat: 4, sut: 2, renk: 1, min: 3, max: 4 }, { ad: "Orta tablo", sat: 4, sut: 3, renk: 1, min: 4, max: 6 },
        { ad: "İki renk", sat: 5, sut: 3, renk: 2, min: 5, max: 7 }, { ad: "Büyük tablo · iki renk", sat: 5, sut: 4, renk: 2, min: 7, max: 9 },
        { ad: "Yatay ayna · iki renk", sat: 3, sut: 5, renk: 2, min: 5, max: 7, yatay: true }] },
    { id: "dondur", ad: "Döndür ve Yerleştir", ik: "🔄", kim: "polvik", beceri: "Uzamsal düşünme", aciklama: "Parçayı çevirip gölgesine oturt.",
      nasil: "Solda bir gölge var. Sağdaki parçayı döndürerek (zor seviyelerde aynalayarak) gölgeyle aynı duruma getir. En az hamleyle yaparsan 3 yıldız!",
      oyna: dondurOyna, seviyeler: [
        { ad: "Döndür", sekil: ["ok", "dik", "ucgen", "yarim"], enAz: 1, enCok: 3 },
        { ad: "İki yöne döndür", sekil: ["ok", "dik", "kesik", "el", "bayrak"], ters: true, enAz: 1, enCok: 2 },
        { ad: "Döndür ve aynala", sekil: ["el", "bayrak"], ters: true, ayna: true, enAz: 1, enCok: 3 },
        { ad: "İşaretli parça · zor", sekil: ["el", "bayrak", "kesik"], ters: true, ayna: true, isaret: true, enAz: 2, enCok: 3 }] },
    { id: "robot", ad: "Robot Kodlama", ik: "🤖", kim: "kopuk", beceri: "Mantık ve kodlama", aciklama: "Okları sırala, robotu yıldıza götür.",
      nasil: "Robota yol tarifi verelim! Okları sırayla seç, sonra ▶ Çalıştır'a bas. Robot taşlara çarpmadan sarı yıldıza varmalı. İlk denemede doğru yaparsan 3 yıldız!",
      oyna: robotOyna, seviyeler: [
        { ad: "İlk adımlar", n: 4, engel: 0, min: 2, max: 3 }, { ad: "Taşlardan kaç", n: 5, engel: 4, min: 4, max: 5 },
        { ad: "Dolambaçlı yol", n: 5, engel: 6, min: 5, max: 8, dolambac: true }, { ad: "Önce mor yıldız", n: 5, engel: 4, min: 5, max: 8, ara: true },
        { ad: "En kısa yol · zor", n: 6, engel: 8, min: 6, max: 9, sinir: true, dolambac: true }] },
    { id: "kup", ad: "Küp Sayma", ik: "🧊", kim: "maya", beceri: "Uzamsal düşünme", aciklama: "Küpleri say, görünmeyenleri unutma!",
      nasil: "Küpler üst üste dizilmiş. Bazıları arkada ya da altta kaldığı için görünmüyor ama orada! Havada küp olmaz: üstte bir küp varsa altında da vardır.",
      oyna: kupOyna, seviyeler: [
        { ad: "Bir sıra", w: [2, 4], d: 1, max: 3, lo: 2, hi: 7 }, { ad: "İki sıra", w: [2, 3], d: 2, max: 3, lo: 5, hi: 10, gizli: 1 },
        { ad: "Gizli küpler", w: [3, 3], d: [2, 3], max: 3, lo: 8, hi: 14, gizli: 2 }, { ad: "Büyük yapı · zor", w: [3, 4], d: 3, max: 4, lo: 12, hi: 20, gizli: 3 },
        { ad: "Hangisi daha çok?", kiyas: true, w: [2, 3], d: 2, max: 3, lo: 5, hi: 11, gizli: 1 }] }
  ];
  // not: "kesik" yalnız ayna yokken ya da işaretliyken kullanılır (işaret parçayı tamamen bakışımsız yapar)

  PB.Oyunlar = {
    bagla(c) { C = c; },
    menu: () => menu(),
    dur() { no++; tus = null; },
    ozet() { const V = C.V(); return OYUN.map(o => { const k = (V.oyunlar || {})[o.id]; return { ad: o.ad, ik: o.ik, seviye: o.seviyeler.length, acik: k ? Math.min(k.acik, o.seviyeler.length) : 0, yildiz: k ? toplamYildiz(k) : 0, oynama: k ? k.oynama : 0, son: k ? k.son : "" }; }); },
    OYUN
  };
})();
