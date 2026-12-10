/* Polvikland · kurs kilidi v002 (11.12.2026: içerik her denemede yeniden indirilir; hata nedeni ayrı söylenir: internet / tarayıcı desteklemiyor) – v001 (08.12.2026)
   Oyunlar ve platform şifreli paketlerle gelir (PVB1: tuz 16 | iv 16 | AES-256-CBC, anahtar PBKDF2-SHA256 200.000 tur).
   Kurs kodu bir kez girilir, yalnız bu cihazda hatırlanır (localStorage), hiçbir yere gönderilmez. */
(function () {
  "use strict";
  var K = ["pv_kurs_kod", "pv_bilsem_kod"];
  var temiz = function (k) { return (k || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
  var oku = function () { try { for (var i = 0; i < K.length; i++) { var v = localStorage.getItem(K[i]); if (v) return v; } } catch (e) {} return null; };
  var yaz = function (k) { try { K.forEach(function (x) { localStorage.setItem(x, k); }); } catch (e) {} };
  var sil = function () { try { K.forEach(function (x) { localStorage.removeItem(x); }); } catch (e) {} };

  async function coz(buf, kod) {
    var b = new Uint8Array(buf);
    if (String.fromCharCode(b[0], b[1], b[2], b[3]) !== "PVB1") throw new Error("bicim");
    var ham = await crypto.subtle.importKey("raw", new TextEncoder().encode(kod), "PBKDF2", false, ["deriveKey"]);
    var key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b.slice(4, 20), iterations: 200000, hash: "SHA-256" }, ham, { name: "AES-CBC", length: 256 }, false, ["decrypt"]);
    var duz;
    try { duz = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-CBC", iv: b.slice(20, 36) }, key, b.slice(36))); } catch (e) { return null; }
    return duz.slice(0, 5) === "PVOK\n" ? duz.slice(5) : null;
  }
  function calistir(kod) { var s = document.createElement("script"); s.src = URL.createObjectURL(new Blob([kod], { type: "text/javascript" })); document.body.appendChild(s); }

  var CSS = ".pvk-perde{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;background:linear-gradient(180deg,#dcecff,#fff6df);font-family:Nunito,'Segoe UI',system-ui,sans-serif;color:#1b2a4a;overflow:auto}" +
    ".pvk-kutu{max-width:440px;width:100%;text-align:center;background:#fff;border-radius:26px;padding:26px 22px;box-shadow:0 10px 30px rgba(15,61,128,.18)}" +
    ".pvk-kutu img{width:110px;height:110px;border-radius:50%;object-fit:cover;border:5px solid #ffc928}" +
    ".pvk-kutu h1{font-size:24px;margin:12px 0 6px}.pvk-kutu p{margin:0 0 16px;color:#4a5878;line-height:1.45}" +
    ".pvk-kutu input{box-sizing:border-box;width:100%;font:inherit;font-size:22px;font-weight:800;text-align:center;letter-spacing:2px;padding:13px;border-radius:16px;border:3px solid #d6e0f0;text-transform:uppercase}" +
    ".pvk-kutu input:focus{outline:none;border-color:#0f3d80}" +
    ".pvk-kutu button{width:100%;margin-top:12px;min-height:52px;border:0;border-radius:16px;background:#ffc928;color:#1b2a4a;font:inherit;font-size:20px;font-weight:900;cursor:pointer}" +
    ".pvk-kutu button:disabled{opacity:.6}.pvk-hata{min-height:24px;margin-top:10px;font-weight:800;color:#c0392b}" +
    ".pvk-kutu a{display:inline-block;margin-top:14px;color:#0f3d80;font-weight:800}";

  /* o: {bin: "oyun.bin", baslik, gorsel, geri: "../../", acildi: function(js){...}} */
  async function ac(o) {
    var getir = function () { return fetch(o.bin, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error("ag"); return r.arrayBuffer(); }).catch(function (e) { var x = new Error("ag"); x.ag = true; throw x; }); };
    var veri = getir(); veri.catch(function () {});
    var destek = !!(window.crypto && crypto.subtle && window.TextEncoder);
    var al = async function () { try { return await veri; } catch (e) { veri = getir(); veri.catch(function () {}); return await veri; } };   // bir kez yeniden dene
    var bitti = function (js) { if (o.acildi) o.acildi(js); else calistir(js); };
    var eski = oku();
    if (eski && destek) { try { var js0 = await coz(await al(), eski); if (js0) return bitti(js0); sil(); } catch (e) {} }
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var p = document.createElement("div"); p.className = "pvk-perde"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Kurs kodu");
    p.innerHTML = '<div class="pvk-kutu">' + (o.gorsel ? '<img src="' + o.gorsel + '" alt="Köpük">' : "") +
      "<h1>" + (o.baslik || "Polvikland") + "</h1><p>Bu bölüm Polvikland kurs öğrencilerine özeldir. Öğretmeninden aldığın <b>kurs kodunu</b> yaz.</p>" +
      '<form><input autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="PV-XXXX-XXXX-XXXX" aria-label="Kurs kodu"><button>Giriş ▶</button></form>' +
      '<div class="pvk-hata" aria-live="polite">' + (eski ? "Kurs kodu değişti. Yeni kodu yaz." : "") + "</div>" +
      (o.geri ? '<a href="' + o.geri + '">← Polvikland çizgi filmleri</a>' : "") + "</div>";
    document.body.appendChild(p);
    var f = p.querySelector("form"), inp = p.querySelector("input"), btn = p.querySelector("button"), h = p.querySelector(".pvk-hata");
    inp.focus();
    f.onsubmit = async function (e) {
      e.preventDefault(); var k = temiz(inp.value); if (!k) return;
      if (!destek) { h.textContent = "Bu tarayıcı kodu açamıyor. Siteyi Chrome ya da Safari'de aç (WhatsApp/Instagram içinden değil)."; return; }
      btn.disabled = true; h.textContent = "Açılıyor…";
      try {
        var js = await coz(await al(), k);
        if (js) { yaz(k); p.remove(); bitti(js); }
        else { h.textContent = "Kod yanlış. Öğretmenine sor."; btn.disabled = false; inp.select(); }
      } catch (x) { h.textContent = x && x.ag ? "İnternete bağlanılamadı. Bağlantını kontrol edip tekrar dene." : "Tarayıcı kodu açamadı (" + ((x && x.name) || "hata") + "). Siteyi Chrome ya da Safari'de açmayı dene."; btn.disabled = false; }
    };
  }
  window.PVKilit = { ac: ac, calistir: calistir, kodVar: function () { return !!oku(); } };
})();
