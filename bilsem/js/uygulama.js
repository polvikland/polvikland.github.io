/* Polvikland BİLSEM v001 – uygulama: sınıf seçimi, 3 aylık program, konu testleri, denemeler, sonuç, veli raporu.
   Veri yalnız bu cihazda (localStorage "pv_bilsem"); hiçbir şey sunucuya gönderilmez.
   Süre: performance.now ile ölçülür (cihaz saatinden bağımsız); sayfa kapalıyken geçen süre sayılmaz, "yarıda" olarak kaydedilir. */
(function () {
  "use strict";
  const app = document.getElementById("app"), SK = PB.Sekil;
  const SORU = {}; PB.SORULAR.forEach(s => { SORU[s.id] = s; });
  const BECERI = {
    oruntu: { ad: "Örüntü", ik: "🔁", renk: "#f07a12" },
    mantik: { ad: "Mantık", ik: "🧠", renk: "#8a4fd8" },
    uzamsal: { ad: "Uzamsal düşünme", ik: "🧊", renk: "#2a6fe0" },
    gorsel: { ad: "Görsel zekâ", ik: "👁️", renk: "#2fa84f" },
    dikkat: { ad: "Dikkat ve hafıza", ik: "🎯", renk: "#e5322a" }
  };
  const HARF = ["A", "B", "C", "D"];
  const GUNLUK_SINIR = 2;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bugun = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dkSn = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  // ---------- veri ----------
  const ANAHTAR = "pv_bilsem";
  const bos = () => ({ surum: 1, sinif: 0, takmaAd: "", oturumlar: [], program: { gunler: {} }, aktif: null });
  let V; try { V = JSON.parse(localStorage.getItem(ANAHTAR)) || bos(); } catch (e) { V = bos(); }
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(V)); } catch (e) {} };
  // önceki açılıştan kalan yarım oturum: kapalı geçen süreyi yalnız bilgi olarak yaz
  if (V.aktif && V.aktif.sonKayit) { V.aktif.yarida = V.aktif.yarida || []; V.aktif.yarida.push({ araMs: Math.max(0, Date.now() - V.aktif.sonKayit), soru: V.aktif.i + 1 }); V.aktif.sonKayit = 0; kaydet(); }

  // ---------- genel ----------
  let katman = null;
  function perde(html, kapanabilir = true) {
    perdeKapat();
    katman = document.createElement("div"); katman.className = "perde"; katman.innerHTML = html;
    if (kapanabilir) katman.addEventListener("click", e => { if (e.target === katman) perdeKapat(); });
    document.body.appendChild(katman); const f = katman.querySelector("button"); if (f) f.focus();
    return katman;
  }
  function perdeKapat() { if (katman) { katman.remove(); katman = null; } }
  function ust(baslik, geri) {
    return `<header class="ust-bar">${geri ? `<button class="yb" data-git="${geri}" aria-label="Geri">←</button>` : `<a class="yb" href="/" aria-label="Polvikland ana sayfa" style="display:flex;align-items:center;text-decoration:none">🏠</a>`}<div class="bas">${baslik}</div>`
      + `<button class="yb" data-git="rapor" aria-label="Veli raporu" title="Veli raporu">📊</button></header>`;
  }
  function baglaGit() { app.querySelectorAll("[data-git]").forEach(b => b.onclick = () => GIT[b.dataset.git]()); }
  function istatistik() {
    let cozulen = 0, dogru = 0;
    V.oturumlar.forEach(o => o.cevaplar.forEach(c => { if (c.secilen != null) { cozulen++; if (c.dogru) dogru++; } }));
    const gunler = [...new Set(V.oturumlar.map(o => o.tarih))].sort();
    let seri = 0; const d = new Date();
    for (;;) { const t = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (gunler.includes(t)) { seri++; d.setDate(d.getDate() - 1); } else if (seri === 0 && t === bugun()) { d.setDate(d.getDate() - 1); } else break; }
    return { cozulen, dogru, gun: gunler.length, seri, dk: Math.round(V.oturumlar.reduce((t, o) => t + o.sureMs, 0) / 60000) };
  }

  // ---------- ekranlar ----------
  function sinifEkrani() {
    app.innerHTML = ust("Polvikland · BİLSEM'e Hazırlık") + `<div class="kaydir"><div class="ic">
      <div class="kopuk-satir"><img src="gorsel/poz_04.png" alt="Köpük, mavi şapkalı yavru köpek"><div class="balon">Merhaba! Ben Köpük. 3 ay boyunca her gün birlikte zekâ soruları çözeceğiz. Kaçıncı sınıftasın?</div></div>
      <div class="izgara" style="margin-top:20px">
        <button class="kartb buyuk" data-sinif="1"><span class="ik">1️⃣</span><b>1. Sınıf</b><span>3 aylık program hazır</span></button>
        <button class="kartb kilit" disabled><span class="ik">2️⃣</span><b>2. Sınıf</b><span>Yakında</span></button>
        <button class="kartb kilit" disabled><span class="ik">3️⃣</span><b>3. Sınıf</b><span>Yakında</span></button>
      </div>
      <p class="not" style="margin-top:22px">Polvikland'ın özgün hazırlık çalışmalarıdır; resmî sınavın sorularını ya da kopyasını içermez. Veriler yalnız bu cihazda saklanır.</p>
    </div></div>`;
    baglaGit();
    app.querySelectorAll("[data-sinif]").forEach(b => b.onclick = () => { V.sinif = +b.dataset.sinif; kaydet(); anaEkran(); });
  }
  function anaEkran() {
    if (!V.sinif) return sinifEkrani();
    const st = istatistik(), siradaki = siradakiGun();
    const A = V.aktif;
    app.innerHTML = ust(`BİLSEM'e Hazırlık · ${V.sinif}. Sınıf`) + `<div class="kaydir"><div class="ic">
      ${A ? `<div class="uyari"><b>Yarım kalan çalışma: ${esc(A.ad)} (soru ${A.i + 1}/${A.sorular.length})</b><span style="flex:1"></span><button class="btn mavi" id="devam">Kaldığın yerden devam et</button><button class="btn ikincil" id="sil">Sil</button></div>` : ""}
      <div class="kopuk-satir"><img src="gorsel/poz_04.png" alt="Köpük"><div class="balon">${siradaki ? `Bugünün görevi hazır: <b>${siradaki.hafta}. hafta · ${esc(siradaki.gun.ad)}</b>. Yaklaşık 30 dakika!` : "Hazır olan tüm görevleri bitirdin. Yeni haftalar yakında!"}</div></div>
      <div class="serit-bilgi"><span class="cip">🔥 ${st.seri} gün seri</span><span class="cip">✏️ ${st.cozulen} soru çözdün</span><span class="cip">✅ ${st.dogru} doğru</span><span class="cip">⏱ ${st.dk} dk çalıştın</span></div>
      <h2>Programım</h2>
      <div class="izgara">
        <button class="kartb buyuk" id="bugun" ${siradaki ? "" : "disabled"}><span class="ik">⭐</span><b>Bugünün görevi</b><span>${siradaki ? `${siradaki.hafta}. hafta · ${esc(siradaki.gun.ad)}` : "Hepsi bitti"}</span></button>
        <button class="kartb" data-git="program"><span class="ik">🗺️</span><b>12 haftalık yol haritası</b><span>Haftalar, günler, rozetler</span></button>
      </div>
      <h2>Bölümler</h2>
      <div class="izgara">
        <button class="kartb" data-git="oyunlar"><span class="ik">🎮</span><b>Zekâ Oyunları</b><span>Köpük, Maya ve Polvik ile · 5 oyun · seviyeler ve yıldızlar</span></button>
        <button class="kartb" data-git="testler"><span class="ik">📝</span><b>Konu Testleri</b><span>5 beceri · 10, 15 ya da 20 soru · açıklamalı</span></button>
        <button class="kartb" data-git="denemeler"><span class="ik">🏁</span><b>BİLSEM Denemeleri</b><span>Süreli · soru numaraları · sonuç raporu</span></button>
      </div>
      <p class="not" style="margin-top:22px">Polvikland'ın özgün hazırlık denemeleridir; resmî sınavın birebir kopyası değildir. <button class="btn ikincil" style="min-height:36px;padding:0 12px;font-size:14px" id="sesAyar">${V.sesAcik === false ? "🔇 Sesli yönerge: kapalı" : "🔊 Sesli yönerge: açık"}</button> <button class="btn ikincil" style="min-height:36px;padding:0 12px;font-size:14px" id="sinifDegis">Sınıfı değiştir</button></p>
    </div></div>`;
    baglaGit();
    if (A) { app.querySelector("#devam").onclick = () => soruEkrani(); app.querySelector("#sil").onclick = () => onay("Yarım kalan çalışma silinsin mi? Cevaplar kaybolur.", "Sil", () => { V.aktif = null; kaydet(); anaEkran(); }); }
    const bg = app.querySelector("#bugun"); if (siradaki) bg.onclick = () => gunAc(siradaki.gun);
    app.querySelector("#sinifDegis").onclick = () => { V.sinif = 0; kaydet(); sinifEkrani(); };
    app.querySelector("#sesAyar").onclick = () => { V.sesAcik = V.sesAcik === false; kaydet(); anaEkran(); };
  }
  function program() { return V.sinif === 1 ? PB.PROGRAM_S1 : []; }
  function bugunBitenSayisi() { return Object.values(V.program.gunler).filter(g => g.tarih === bugun()).length; }
  function siradakiGun() {
    for (const h of program()) { if (h.yakinda) return null; for (const g of h.gunler) if (!(V.program.gunler[g.id] || {}).bitti) return { hafta: h.hafta, gun: g }; }
    return null;
  }
  function programEkrani() {
    const s = siradakiGun();
    app.innerHTML = ust("12 Haftalık Program", "ana") + `<div class="kaydir"><div class="ic">
      <p>Haftada 5 gün, günde yaklaşık 30 dakika. Pazartesi örüntü, salı mantık, çarşamba uzamsal düşünme, perşembe görsel zekâ ve dikkat, cuma mini deneme. 4., 8. ve 12. haftanın sonunda büyük deneme var.</p>
      <div class="haftalar">${program().map(h => `<div class="hafta${h.yakinda ? " kilit" : ""}"><h3>${h.hafta}. hafta · ${h.ad}${h.yakinda ? " · yakında" : ""}</h3><div class="gunler">`
        + (h.yakinda ? ["Pzt", "Sal", "Çar", "Per", "Cum"].map(g => `<button class="gun" disabled><span class="gi">🔒</span>${g}</button>`).join("")
          : h.gunler.map((g, i) => { const k = V.program.gunler[g.id] || {}, acik = s && s.gun.id === g.id;
            return `<button class="gun${k.bitti ? " bitti" : acik ? " acik" : ""}" data-gun="${g.id}" ${k.bitti || acik ? "" : "disabled"}><span class="gi">${k.bitti ? "✅" : acik ? "⭐" : "🔒"}</span>${["Pzt", "Sal", "Çar", "Per", "Cum"][i]}${k.bitti ? ` %${k.oran}` : ""}</button>`; }).join(""))
        + `</div></div>`).join("")}</div>
    </div></div>`;
    baglaGit();
    app.querySelectorAll("[data-gun]").forEach(b => b.onclick = () => { const g = program().flatMap(h => h.gunler || []).find(x => x.id === b.dataset.gun); gunAc(g); });
  }
  function gunAc(g) {
    const k = V.program.gunler[g.id] || {};
    if (!k.bitti && bugunBitenSayisi() >= GUNLUK_SINIR) return bilgi(`Bugün ${GUNLUK_SINIR} görev bitirdin, harika! Beynin de dinlenmeli. Yarın devam edelim.`);
    if (V.aktif) return onay("Yarım kalan bir çalışman var. Onu silip yeni göreve başlayalım mı?", "Yeni göreve başla", () => { V.aktif = null; gunAc(g); });
    if (g.deneme) return sureSec(g.deneme, g.id);
    baslat({ tur: "gunluk", kaynak: g.id, ad: g.ad, sorular: g.sorular.slice() });
  }
  function testlerEkrani() {
    const tum = () => PB.SORULAR.filter(s => s.id.startsWith("S" + V.sinif + "-") && !s.id.includes("-DNM-"));
    const zorHavuz = () => tum().filter(s => s.z === 3);
    const havuz = b => b === "zor" ? zorHavuz() : tum().filter(s => s.b === b);
    app.innerHTML = ust("Konu Testleri", "ana") + `<div class="kaydir"><div class="ic">
      <p>Bir beceri seç, sonra soru sayısını seç. Her sorudan sonra doğru cevap ve açıklaması görünür.</p>
      <div class="kartb buyuk" style="margin-bottom:16px"><span class="ik">⭐</span><b>Zor Sorular Meydan Okuması</b><span>Bütün becerilerden yalnız zor sorular · ${zorHavuz().length} soru hazır</span><div class="satir" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">`
        + [10, 15, 20].map(m => `<button class="btn${m > zorHavuz().length ? " ikincil" : " mavi"}" data-b="zor" data-n="${m}" ${m > zorHavuz().length ? "disabled" : ""}>${m}</button>`).join("") + `</div></div>
      <div class="izgara">${Object.entries(BECERI).map(([k, b]) => { const n = havuz(k).length;
        return `<div class="kartb"><span class="ik">${b.ik}</span><b>${b.ad}</b><span>${n} soru hazır</span><div class="satir" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">`
          + [10, 15, 20].map(m => `<button class="btn${m > n ? " ikincil" : ""}" data-b="${k}" data-n="${m}" ${m > n ? "disabled" : ""}>${m}</button>`).join("")
          + (n < 10 && n > 0 ? `<button class="btn" data-b="${k}" data-n="${n}">Hepsi (${n})</button>` : "") + `</div></div>`; }).join("")}</div>
      <p class="not">Yeni haftalar eklendikçe soru sayısı artar.</p>
    </div></div>`;
    baglaGit();
    app.querySelectorAll("[data-b]").forEach(bt => bt.onclick = () => {
      // önce en az çözülenler (sıra sabit, rastgele yok)
      const say = {}; V.oturumlar.forEach(o => o.cevaplar.forEach(c => { say[c.soru] = (say[c.soru] || 0) + 1; }));
      const h = havuz(bt.dataset.b).map((s, i) => ({ s, i })).sort((x, y) => (say[x.s.id] || 0) - (say[y.s.id] || 0) || x.i - y.i).slice(0, +bt.dataset.n).sort((x, y) => x.i - y.i);
      const ac = () => baslat({ tur: "test", kaynak: "test-" + bt.dataset.b, ad: bt.dataset.b === "zor" ? "Zor Sorular" : BECERI[bt.dataset.b].ad + " testi", sorular: h.map(x => x.s.id) });
      if (V.aktif) onay("Yarım kalan çalışman silinip yeni test başlasın mı?", "Başlat", () => { V.aktif = null; ac(); }); else ac();
    });
  }
  function denemelerEkrani() {
    const liste = Object.entries(PB.DENEMELER).filter(([, d]) => d.sinif === V.sinif);
    const gecmis = id => V.oturumlar.filter(o => o.kaynak === id);
    app.innerHTML = ust("BİLSEM Denemeleri", "ana") + `<div class="kaydir"><div class="ic">
      <p>Denemede soruların cevabı sonda görünür. Soru numaralarıyla istediğin soruya gidebilir, cevabını değiştirebilir ya da boş bırakabilirsin.</p>
      <div class="izgara">${liste.map(([id, d]) => { const g = gecmis(id), son = g[g.length - 1];
        return `<button class="kartb" data-d="${id}"><span class="ik">🏁</span><b>${d.ad}</b><span>${d.sorular.length} soru · önerilen ${d.sureDk} dk${son ? ` · son sonuç %${son.ozet.oran}` : ""}</span></button>`; }).join("")}
        <button class="kartb kilit" disabled><span class="ik">🏆</span><b>1. Büyük Deneme</b><span>4. haftanın sonunda · yakında</span></button>
      </div>
      <p class="not">Polvikland'ın özgün hazırlık denemeleridir; resmî sınavın birebir kopyası değildir.</p>
    </div></div>`;
    baglaGit();
    app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { if (V.aktif) onay("Yarım kalan çalışman silinip deneme başlasın mı?", "Başlat", () => { V.aktif = null; sureSec(b.dataset.d); }); else sureSec(b.dataset.d); });
  }
  function sureSec(did, gunId) {
    const d = PB.DENEMELER[did], uz = Math.round(d.sureDk * 1.5);
    const k = perde(`<div class="pencere"><h2>${esc(d.ad)}</h2><p>${d.sorular.length} soru. Süreyi seç:</p>
      <div class="satir"><button class="btn" data-dk="${d.sureDk}">${d.sureDk} dk (önerilen)</button><button class="btn ikincil" data-dk="${uz}">${uz} dk</button><button class="btn ikincil" data-dk="0">Süresiz</button></div>
      <p class="not">Süre bittiğinde deneme kendiliğinden biter. Sayfa kapanırsa kaldığın yerden devam edebilirsin.</p></div>`);
    k.querySelectorAll("[data-dk]").forEach(b => b.onclick = () => { perdeKapat(); baslat({ tur: "deneme", kaynak: did, gunId: gunId || null, ad: d.ad, sorular: d.sorular.slice(), limitMs: +b.dataset.dk * 60000 }); });
  }

  // ---------- oturum ----------
  let O = null, son = 0, tik = null, soruBas = 0, hafizaZaman = null;
  function baslat(o) {
    V.aktif = Object.assign({ id: "o" + Date.now().toString(36), basla: new Date().toISOString(), tarih: bugun(), i: 0, sureMs: 0, limitMs: 0, yarida: [], sonKayit: 0,
      cevaplar: o.sorular.map(id => ({ soru: id, beceri: SORU[id].b, secilen: null, dogru: null, ms: 0, degisti: 0, gordu: false })) }, o);
    kaydet(); soruEkrani();
  }
  function sayacBaslat() {
    sayacDur(); son = performance.now(); soruBas = son; let n = 0;
    tik = setInterval(() => {
      const t = performance.now(); O.sureMs += t - son; son = t; O.sonKayit = Date.now();
      if (++n % 2 === 0) kaydet();
      sureYaz();
      if (O.limitMs && O.sureMs >= O.limitMs) { sayacDur(); bilgi("Süre doldu! Deneme bitti, sonuçlarına bakalım.", () => oturumBitir()); }
    }, 1000);
  }
  function sayacDur() { if (tik) { clearInterval(tik); tik = null; const t = performance.now(); if (O) { O.sureMs += t - son; son = t; } } }
  function soruSuresiEkle() { const t = performance.now(); if (O && O.cevaplar[O.i]) O.cevaplar[O.i].ms += t - soruBas; soruBas = t; }
  function sureYaz() {
    const e = document.getElementById("sure"); if (!e || !O) return;
    if (O.limitMs) { const k = O.limitMs - O.sureMs; e.textContent = "⏱ " + dkSn(k); e.classList.toggle("az", k < 60000); } else e.textContent = "⏱ " + dkSn(O.sureMs);
  }
  addEventListener("pagehide", () => { if (O && V.aktif) { sayacDur(); V.aktif.sonKayit = Date.now(); kaydet(); } });
  document.addEventListener("visibilitychange", () => { if (O && V.aktif && document.visibilityState === "hidden") { V.aktif.sonKayit = Date.now(); kaydet(); } });

  function gorselSatirlar(q) {
    const g = q.g;
    switch (q.tip) {
      case "dizi": case "grup": return [g];
      case "tablo": { const r = []; for (let i = 0; i < g.length; i += q.k) r.push(g.slice(i, i + q.k)); return r; }
      case "benzet": return [[g[0], { yazi: "→" }, g[1]], [g[2], { yazi: "→" }, g[3]]];
      case "parca": return [[g[0], { yazi: "+" }, g[1], { yazi: "=" }, "?"]];
      case "say": { const r = []; for (let i = 0; i < g.length; i += q.k) r.push(g.slice(i, i + q.k)); return r; }
      case "kod": return g.length > 1 ? [[g[0], g[1]]] : [[g[0]]];
      default: return [[g[0]]];
    }
  }
  const yuvali = q => ["dizi", "tablo", "benzet", "parca"].includes(q.tip);
  const sahneCiz = q => SK.sahne(gorselSatirlar(q), 1, q.tip === "tablo" || q.tip === "say");

  function soruEkrani() {
    O = V.aktif; if (!O) return anaEkran();
    perdeKapat(); clearTimeout(hafizaZaman);
    const q = SORU[O.sorular[O.i]], c = O.cevaplar[O.i], deneme = O.tur === "deneme", n = O.sorular.length;
    const kilitli = !deneme && c.secilen != null;
    const zorEtiket = q.z === 3 ? `<span class="etiket zor">⭐ Zor soru</span>` : O.tur === "gunluk" && O.i < 2 ? `<span class="etiket">Isınma</span>` : `<span class="etiket">${BECERI[q.b].ad}</span>`;
    app.innerHTML = `<div class="soru-ekran${q.tip === "farkli" ? " farkli-mod" : ""}">
      <header class="ust-bar"><button class="yb" id="cik" aria-label="Çık (kaldığın yer kaydedilir)" title="Çık">✕</button>
        <div class="bas">${esc(O.ad)}</div><div class="ilerleme" aria-hidden="true"><i style="width:${Math.round((O.i + 1) / n * 100)}%"></i></div>
        <span class="cip" style="background:rgba(255,255,255,.14);color:#fff;box-shadow:none">${O.i + 1} / ${n}</span>
        ${deneme ? `<span class="sure" id="sure"></span><button class="yb" id="numaralar" aria-label="Soru numaraları">☰</button>` : ""}
        ${q.tip !== "farkli" ? `<button class="yb" id="buyut" aria-label="Görseli büyüt" title="Büyüt">🔍</button>` : ""}</header>
      <main class="govde">
        <div class="yonerge">${zorEtiket}<span>${esc(q.yon)}</span>${SES[q.yon] ? `<button class="ses-b" id="sesb" aria-label="Yönergeyi dinle" title="Yönergeyi dinle (S)">🔊</button>` : ""}</div>
        <div class="gorsel" id="gorsel"></div>
        <div class="secenekler${(q.o[0].includes("|") && q.o[0].split("|").length > 2) || q.o[0].startsWith("@oklar") ? " genis" : ""}" id="secenekler" role="radiogroup" aria-label="Cevap şıkları">${q.o.map((t, i) =>
          `<button class="sik${yuvali(q) && !kilitli ? " surukle" : ""}" data-i="${i}" role="radio" aria-checked="${c.secilen === i}" aria-label="Şık ${HARF[i]}"><span class="harf">${HARF[i]}</span>${SK.svg(t)}</button>`).join("")}</div>
        <div class="aciklama" id="aciklama" aria-live="polite"></div>
      </main>
      <footer class="alt">
        <button class="btn ikincil" id="onceki" ${O.i === 0 ? "disabled" : ""}>◀ Önceki</button>
        ${deneme ? `<button class="btn ikincil" id="bosBirak" ${c.secilen == null ? "disabled" : ""}>Boş bırak</button>` : ""}
        <button class="btn${!deneme && O.i === n - 1 ? " mavi" : ""}" id="sonraki">${O.i === n - 1 ? (deneme ? "Son soru" : "Bitir ✓") : "Sonraki ▶"}</button>
        ${deneme ? `<button class="btn bitir" id="bitir">Bitir</button>` : ""}
      </footer></div>`;
    // görsel
    const gor = app.querySelector("#gorsel");
    const ciz = () => { if (q.tip !== "farkli") gor.innerHTML = sahneCiz(q); secimiYuvayaKoy(); };
    if ((q.tip === "hafiza" || q.tip === "hafizaYok") && !(kilitli || (deneme && c.gordu))) {
      gor.innerHTML = sahneCiz(q);
      app.querySelector("#secenekler").classList.add("gizli");
      const bilgiE = document.createElement("div"); bilgiE.className = "geri-sayim"; bilgiE.style.cssText = "position:absolute;bottom:8px;left:0;right:0";
      gor.appendChild(bilgiE);
      let kalan = q.sn; bilgiE.textContent = `İyice bak! ${kalan}`;
      const say = () => { kalan--; if (kalan > 0) { bilgiE.textContent = `İyice bak! ${kalan}`; hafizaZaman = setTimeout(say, 1000); } else hafizaBitti(); };
      hafizaZaman = setTimeout(say, 1000);
    } else if (q.tip === "hafiza" || q.tip === "hafizaYok") {
      if (kilitli) ciz(); else { gor.classList.add("gizli-gorsel"); gor.innerHTML = `<div class="geri-sayim">🙈 Resim saklandı. Hatırlıyor musun?</div>`; }
    } else ciz();
    function hafizaBitti() {
      c.gordu = true; kaydet();
      gor.classList.add("gizli-gorsel"); gor.innerHTML = `<div class="geri-sayim">🙈 Resim saklandı. Hatırlıyor musun?</div>`;
      app.querySelector("#secenekler").classList.remove("gizli");
    }
    function secimiYuvayaKoy() {
      const y = gor.querySelector(".yuva"); if (!y) return;
      if (c.secilen != null) { const h = SK.hucre(q.o[c.secilen]); const sc = 100 / Math.max(100, h.w); y.innerHTML = `<rect x="2" y="2" width="96" height="96" rx="14" fill="#eaf2ff" stroke="#2a6fe0" stroke-width="4"/><g transform="translate(${(100 - h.w * sc) / 2} ${(100 - 100 * sc) / 2}) scale(${sc})">${h.svg}</g>`; }
    }
    // şıklar
    const siklar = [...app.querySelectorAll(".sik")];
    function boya() {
      siklar.forEach((b, i) => {
        b.classList.toggle("secili", c.secilen === i); b.setAttribute("aria-checked", c.secilen === i);
        if (kilitliSimdi()) { b.disabled = true; b.classList.toggle("dogru", i === q.a); b.classList.toggle("yanlis", i === c.secilen && i !== q.a); b.classList.remove("surukle"); }
      });
      const bb = app.querySelector("#bosBirak"); if (bb) bb.disabled = c.secilen == null;
      if (kilitliSimdi()) {
        const a = app.querySelector("#aciklama"); a.classList.add("acik"); a.classList.toggle("yanlis", !c.dogru);
        a.innerHTML = (c.dogru ? "<b>✅ Doğru!</b> " : `<b>Doğru cevap ${HARF[q.a]}.</b> `) + esc(q.ac);
      }
      if (q.tip !== "farkli" && !(q.tip === "hafiza" || q.tip === "hafizaYok")) { gor.innerHTML = sahneCiz(q); secimiYuvayaKoy(); }
      else if ((q.tip === "hafiza" || q.tip === "hafizaYok") && kilitliSimdi()) { gor.classList.remove("gizli-gorsel"); gor.innerHTML = sahneCiz(q); }
    }
    const kilitliSimdi = () => !deneme && c.secilen != null;
    function sec(i) {
      if (kilitliSimdi()) return;
      if (c.secilen != null && c.secilen !== i) c.degisti++;
      c.secilen = i; c.dogru = i === q.a; kaydet(); boya();
    }
    siklar.forEach((b, i) => {
      b.addEventListener("click", e => { if (b._suruklendi) { b._suruklendi = false; e.preventDefault(); return; } sec(i); });
      if (yuvali(q)) surukleBagla(b, i, sec);
    });
    boya();
    // düğmeler
    const git = j => { sesDur(); soruSuresiEkle(); O.i = j; kaydet(); soruEkrani(); };
    app.querySelector("#onceki").onclick = () => { if (O.i > 0) git(O.i - 1); };
    app.querySelector("#sonraki").onclick = () => {
      if (O.i < n - 1) git(O.i + 1);
      else if (deneme) bitirOnay();
      else { soruSuresiEkle(); oturumBitir(); }
    };
    app.querySelector("#cik").onclick = () => { sesDur(); soruSuresiEkle(); sayacDur(); O.sonKayit = Date.now(); kaydet(); O = null; anaEkran(); };
    const bb = app.querySelector("#bosBirak"); if (bb) bb.onclick = () => { if (c.secilen != null) { c.secilen = null; c.dogru = null; c.degisti++; kaydet(); boya(); } };
    const bt = app.querySelector("#bitir"); if (bt) bt.onclick = bitirOnay;
    const nu = app.querySelector("#numaralar"); if (nu) nu.onclick = numaralar;
    const bu = app.querySelector("#buyut"); if (bu) bu.onclick = () => {
      if ((q.tip === "hafiza" || q.tip === "hafizaYok") && !kilitliSimdi() && c.gordu) return;
      const k = perde(`<div class="pencere buyutec"><div class="satir" style="margin:0 0 10px"><b style="flex:1;font-size:20px">${esc(q.yon)}</b><button class="btn ikincil" style="flex:0 0 auto" id="kapat">Kapat ✕</button></div>${sahneCiz(q)}</div>`);
      k.querySelector("#kapat").onclick = perdeKapat;
    };
    if (!tik) sayacBaslat(); else soruBas = performance.now();
    sureYaz();
    // sesli yönerge: soru ilk açıldığında bir kez kendiliğinden, 🔊 ile istendiği kadar
    const sb = app.querySelector("#sesb");
    if (sb) { sb.onclick = () => sesCal(SES[q.yon]); const anahtar = O.id + ":" + O.i; if (V.sesAcik !== false && sonCalan !== anahtar) { sonCalan = anahtar; sesCal(SES[q.yon]); } }
    klavye = e => {
      if (katman) { if (e.key === "Escape") perdeKapat(); return; }
      const k = e.key.toLowerCase(), m = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (k === "s" && sb) { sb.click(); e.preventDefault(); }
      else if (k in m && !app.querySelector("#secenekler").classList.contains("gizli")) { sec(m[k]); e.preventDefault(); }
      else if (e.key === "ArrowRight" || e.key === "Enter") app.querySelector("#sonraki").click();
      else if (e.key === "ArrowLeft") app.querySelector("#onceki").click();
    };
  }
  let klavye = null;
  addEventListener("keydown", e => { if (klavye && O) klavye(e); else if (katman && e.key === "Escape") perdeKapat(); });
  // sesli yönerge çalar (tek ses; yeni soru eskisini keser)
  const SES = PB.SES || {}; let ses = null, sonCalan = "";
  function sesCal(d) { sesDur(); if (!d) return; ses = new Audio("ses/" + d + ".mp3?v=1"); ses.play().catch(() => {}); }
  function sesDur() { if (ses) { ses.pause(); ses = null; } }

  // sürükle-bırak (Pointer Events: parmak, kalem, fare); dokunmak da seçer
  function surukleBagla(b, i, sec) {
    let bas = null, hayalet = null, hedef = null;
    b.addEventListener("pointerdown", e => { if (b.disabled) return; bas = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
    b.addEventListener("pointermove", e => {
      if (!bas || e.pointerId !== bas.id) return;
      if (!hayalet && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 10) {
        try { b.setPointerCapture(e.pointerId); } catch (x) {}
        hayalet = document.createElement("div"); hayalet.className = "hayalet"; hayalet.innerHTML = b.querySelector("svg").outerHTML; document.body.appendChild(hayalet);
      }
      if (hayalet) {
        e.preventDefault(); hayalet.style.left = e.clientX + "px"; hayalet.style.top = e.clientY + "px";
        const el = document.elementFromPoint(e.clientX, e.clientY), y = el && el.closest && el.closest(".yuva");
        if (hedef && hedef !== y) hedef.classList.remove("hedef"); hedef = y; if (y) y.classList.add("hedef");
      }
    });
    const bitir = e => {
      if (!bas) return;
      if (hayalet) { hayalet.remove(); hayalet = null; b._suruklendi = true; if (hedef) { hedef.classList.remove("hedef"); sec(i); } setTimeout(() => { b._suruklendi = false; }, 50); }
      bas = null; hedef = null;
    };
    b.addEventListener("pointerup", bitir); b.addEventListener("pointercancel", bitir);
  }
  function numaralar() {
    const k = perde(`<div class="pencere"><h2>Sorular</h2><div class="no-izgara">${O.cevaplar.map((c, j) => `<button class="${c.secilen != null ? "dolu" : ""}${j === O.i ? " simdi" : ""}" data-j="${j}" aria-label="Soru ${j + 1}${c.secilen != null ? ", cevaplandı" : ", boş"}">${j + 1}</button>`).join("")}</div>
      <div class="lejant"><span>🟦 cevaplandı</span><span>⬜ boş</span><span>🟨 şu anki soru</span></div><div class="satir"><button class="btn ikincil" id="kapat">Kapat</button></div></div>`);
    k.querySelector("#kapat").onclick = perdeKapat;
    k.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { perdeKapat(); soruSuresiEkle(); O.i = +b.dataset.j; kaydet(); soruEkrani(); });
  }
  function bitirOnay() {
    const bosS = O.cevaplar.filter(c => c.secilen == null).length;
    onay(bosS ? `${bosS} soru boş. Yine de denemeyi bitirelim mi?` : "Bütün soruları cevapladın. Denemeyi bitirelim mi?", "Denemeyi bitir", () => { soruSuresiEkle(); oturumBitir(); }, "Sorulara dön");
  }
  function ozetle(o) {
    const oz = { toplam: o.cevaplar.length, dogru: 0, yanlis: 0, bos: 0, oran: 0, beceri: {} };
    o.cevaplar.forEach(c => { const b = oz.beceri[c.beceri] = oz.beceri[c.beceri] || { d: 0, y: 0, b: 0 };
      if (c.secilen == null) { oz.bos++; b.b++; } else if (c.dogru) { oz.dogru++; b.d++; } else { oz.yanlis++; b.y++; } });
    oz.oran = Math.round(oz.dogru / oz.toplam * 100); return oz;
  }
  function oturumBitir() {
    sayacDur(); clearTimeout(hafizaZaman); klavye = null; sesDur();
    const o = V.aktif; if (!o) return anaEkran();
    o.ozet = ozetle(o); o.bitis = new Date().toISOString();
    const kayit = { id: o.id, tur: o.tur, kaynak: o.kaynak, ad: o.ad, basla: o.basla, tarih: bugun(), sureMs: Math.round(o.sureMs), limitMs: o.limitMs, yarida: o.yarida,
      cevaplar: o.cevaplar.map(c => ({ soru: c.soru, beceri: c.beceri, secilen: c.secilen, dogru: c.dogru, ms: Math.round(c.ms), degisti: c.degisti })), ozet: o.ozet };
    V.oturumlar.push(kayit);
    const gunId = o.tur === "gunluk" ? o.kaynak : o.gunId;
    if (gunId) V.program.gunler[gunId] = { bitti: true, tarih: bugun(), oran: o.ozet.oran };
    V.aktif = null; O = null; kaydet();
    sonucEkrani(kayit, !!gunId);
  }
  function cubuklar(beceri) {
    return Object.entries(BECERI).filter(([k]) => beceri[k]).map(([k, b]) => { const x = beceri[k], t = x.d + x.y + x.b, p = t ? Math.round(x.d / t * 100) : 0;
      return `<div class="cubuk"><span>${b.ik} ${b.ad}</span><div class="yol"><i style="width:${p}%;background:${b.renk}"></i></div><span>%${p}</span></div>`; }).join("");
  }
  function sonucEkrani(k, programGunu) {
    const oz = k.ozet, yanlislar = k.cevaplar.filter(c => !c.dogru);
    const mesaj = oz.oran >= 85 ? "Muhteşem! Gerçek bir zekâ kâşifisin!" : oz.oran >= 60 ? "Çok iyi! Açıklamalara bakıp daha da güçlenelim." : "Güzel bir başlangıç! Açıklamaları birlikte inceleyelim, yarın daha iyi olacak.";
    app.innerHTML = ust(esc(k.ad) + " · Sonuç") + `<div class="kaydir"><div class="ic">
      <div class="kopuk-satir"><img src="gorsel/poz_05.png" alt="Köpük"><div class="balon">${mesaj}${programGunu ? "<br>🏅 Bugünün rozetini kazandın!" : ""}</div></div>
      <div class="sayilar" style="margin-top:16px">
        <div class="sayi-kart"><b>${oz.toplam}</b><span>Toplam soru</span></div><div class="sayi-kart"><b style="color:var(--yesil)">${oz.dogru}</b><span>Doğru</span></div>
        <div class="sayi-kart"><b style="color:var(--kirmizi)">${oz.yanlis}</b><span>Yanlış</span></div><div class="sayi-kart"><b>${oz.bos}</b><span>Boş</span></div>
        <div class="sayi-kart"><b>%${oz.oran}</b><span>Doğru oranı</span></div><div class="sayi-kart"><b>${dkSn(k.sureMs)}</b><span>Süre</span></div></div>
      ${k.yarida && k.yarida.length ? `<p class="not">Çalışma ${k.yarida.length} kez yarıda bırakılıp devam edildi (sayfa kapalıyken geçen süre sayılmadı).</p>` : ""}
      <h2>Beceriler</h2>${cubuklar(oz.beceri)}
      ${yanlislar.length ? `<h2>Yanlış ve boş soruların açıklamaları</h2><div class="inceleme">${yanlislar.map(c => { const q = SORU[c.soru];
        return `<div class="inc"><div><b>Soru ${k.cevaplar.indexOf(c) + 1} · ${esc(q.yon)}</b>${q.tip !== "farkli" ? sahneCiz(q) : ""}<p>${c.secilen == null ? "Boş bırakıldı. " : `Senin cevabın ${HARF[c.secilen]}. `}<b>Doğru cevap ${HARF[q.a]}.</b> ${esc(q.ac)}</p></div><div class="dogru-sik">${SK.svg(q.o[q.a])}</div></div>`; }).join("")}</div>` : "<h2>Hiç yanlış yok! 🎉</h2>"}
      <div class="satir" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" data-git="ana">Ana sayfa</button><button class="btn ikincil" data-git="rapor">Veli raporu</button></div>
    </div></div>`;
    baglaGit();
  }
  function raporEkrani() {
    const st = istatistik(), top = {};
    V.oturumlar.forEach(o => o.cevaplar.forEach(c => { const b = top[c.beceri] = top[c.beceri] || { d: 0, y: 0, b: 0 }; if (c.secilen == null) b.b++; else if (c.dogru) b.d++; else b.y++; }));
    const denemeler = V.oturumlar.filter(o => o.tur === "deneme");
    app.innerHTML = ust("Veli Raporu", "ana") + `<div class="kaydir"><div class="ic">
      <div class="sayilar">
        <div class="sayi-kart"><b>${st.cozulen}</b><span>Çözülen soru</span></div><div class="sayi-kart"><b style="color:var(--yesil)">${st.dogru}</b><span>Doğru</span></div>
        <div class="sayi-kart"><b>%${st.cozulen ? Math.round(st.dogru / st.cozulen * 100) : 0}</b><span>Doğru oranı</span></div><div class="sayi-kart"><b>${st.gun}</b><span>Çalışılan gün</span></div>
        <div class="sayi-kart"><b>${st.dk}</b><span>Toplam dakika</span></div><div class="sayi-kart"><b>🔥 ${st.seri}</b><span>Gün serisi</span></div></div>
      <h2>Beceri başarısı</h2>${Object.keys(top).length ? cubuklar(top) : "<p>Henüz çalışma yok.</p>"}
      <h2>Denemeler</h2>${denemeler.length ? `<table class="liste"><tr><th>Tarih</th><th>Deneme</th><th>D / Y / B</th><th>Oran</th><th>Süre</th></tr>${denemeler.map(o => `<tr><td>${o.tarih}</td><td>${esc(o.ad)}</td><td>${o.ozet.dogru} / ${o.ozet.yanlis} / ${o.ozet.bos}</td><td>%${o.ozet.oran}</td><td>${dkSn(o.sureMs)}</td></tr>`).join("")}</table>` : "<p>Henüz deneme yok.</p>"}
      ${PB.Oyunlar ? `<h2>Zekâ oyunları</h2><table class="liste"><tr><th>Oyun</th><th>Açılan seviye</th><th>Yıldız</th><th>Oynama</th><th>Son</th></tr>${PB.Oyunlar.ozet().map(g => `<tr><td>${g.ik} ${esc(g.ad)}</td><td>${g.acik} / ${g.seviye}</td><td>⭐ ${g.yildiz} / ${g.seviye * 3}</td><td>${g.oynama}</td><td>${g.son || "–"}</td></tr>`).join("")}</table>` : ""}
      <h2>Son çalışmalar</h2>${V.oturumlar.length ? `<table class="liste"><tr><th>Tarih</th><th>Çalışma</th><th>Doğru</th><th>Oran</th></tr>${V.oturumlar.slice(-10).reverse().map(o => `<tr><td>${o.tarih}</td><td>${esc(o.ad)}</td><td>${o.ozet.dogru}/${o.ozet.toplam}</td><td>%${o.ozet.oran}</td></tr>`).join("")}</table>` : "<p>Henüz çalışma yok.</p>"}
      <p class="not" style="margin-top:20px">Bu veriler yalnız bu cihazda saklanır, hiçbir yere gönderilmez. <button class="btn ikincil" style="min-height:36px;padding:0 12px;font-size:14px" id="verisil">Tüm verileri sil</button></p>
    </div></div>`;
    baglaGit();
    app.querySelector("#verisil").onclick = () => onay("Bu cihazdaki tüm BİLSEM çalışmaları ve raporlar silinsin mi? Geri alınamaz.", "Hepsini sil", () => { V = bos(); kaydet(); sinifEkrani(); });
  }
  function onay(metin, evet, fn, hayir = "Vazgeç") {
    const k = perde(`<div class="pencere" role="alertdialog" aria-label="Onay"><p style="font-size:20px;font-weight:700">${esc(metin)}</p><div class="satir"><button class="btn ikincil" id="hayir">${esc(hayir)}</button><button class="btn" id="evet">${esc(evet)}</button></div></div>`);
    k.querySelector("#hayir").onclick = perdeKapat; k.querySelector("#evet").onclick = () => { perdeKapat(); fn(); };
  }
  function bilgi(metin, fn) {
    const k = perde(`<div class="pencere" role="alertdialog"><p style="font-size:20px;font-weight:700">${esc(metin)}</p><div class="satir"><button class="btn" id="tamam">Tamam</button></div></div>`, !fn);
    k.querySelector("#tamam").onclick = () => { perdeKapat(); if (fn) fn(); };
  }
  const oyunDur = () => { sesDur(); if (PB.Oyunlar) PB.Oyunlar.dur(); };
  const GIT = { ana: () => { oyunDur(); sayacDur(); O = null; klavye = null; anaEkran(); }, program: programEkrani, testler: testlerEkrani, denemeler: denemelerEkrani,
    oyunlar: () => PB.Oyunlar.menu(),
    rapor: () => { oyunDur(); if (O) { soruSuresiEkle(); sayacDur(); O = null; klavye = null; } raporEkrani(); } };
  if (PB.Oyunlar) PB.Oyunlar.bagla({ app, ust, baglaGit, V: () => V, kaydet });

  // doğrulama (geliştirme): her soru çizilebilmeli, şıklar tekrarsız, cevap aralıkta
  (function dogrula() {
    const hata = [], ids = new Set();
    PB.SORULAR.forEach(q => {
      if (ids.has(q.id)) hata.push("tekrar id " + q.id); ids.add(q.id);
      if (!(q.a >= 0 && q.a < q.o.length)) hata.push("cevap aralık " + q.id);
      if (q.tip === "farkli") { if (q.o.filter(t => t === q.o[q.a]).length !== 1) hata.push("farklı tek değil " + q.id); }
      else if (new Set(q.o).size !== q.o.length) hata.push("şık tekrar " + q.id);
      if (!BECERI[q.b]) hata.push("beceri " + q.id);
      try { q.o.forEach(t => SK.hucre(t)); q.g.forEach(t => SK.hucre(t)); } catch (e) { hata.push(q.id + ": " + e.message); }
      if (["dizi", "tablo"].includes(q.tip) && q.g.filter(t => t === "?").length !== 1) hata.push("yuva " + q.id);
    });
    const sessiz = [...new Set(PB.SORULAR.filter(q => !SES[q.yon]).map(q => q.yon))];
    if (sessiz.length) hata.push("sesi olmayan yönerge: " + sessiz.join(" / "));
    const dag = [0, 0, 0, 0]; PB.SORULAR.forEach(q => dag[q.a]++);
    console.log("[BİLSEM] " + PB.SORULAR.length + " soru · cevap dağılımı A/B/C/D: " + dag.join("/") + (hata.length ? " · HATA: " + hata.join(" | ") : " · hata yok"));
    if (hata.length) document.title = "HATA – " + document.title;
  })();

  // başlangıç (test: #test-<soruId> tek soruyu açar)
  const tm = location.hash.match(/^#test-(.+)$/);
  if (tm && SORU[tm[1]]) { V.sinif = V.sinif || 1; baslat({ tur: "test", kaynak: "onizleme", ad: "Önizleme", sorular: [tm[1]] }); }
  else if (location.hash === "#rapor") raporEkrani();
  else anaEkran();
})();
