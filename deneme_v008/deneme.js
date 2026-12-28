/* Polvikland · DENEME SAYFASI yardımcısı (29.12.2026). Yeni sürümü telefonda denemek içindir; yayındaki sayfalar bunu KULLANMAZ.
   GERÇEK KAYITLARA DOKUNMAZ: ilk açılışta kayıtların bir KOPYASI alınır, bütün okuma/yazma "dnm8_" ön ekli kopyada olur.
   Resimler, sesler ve soru bankaları yayındaki klasörlerden okunur. */
(function () {
  "use strict";
  var ON = "dnm8_", KLASOR = "deneme_v008", P = Storage.prototype, L = window.localStorage;
  var g = P.getItem, s = P.setItem, r = P.removeItem, k = P.key, KOD = /^(pv_kurs_kod|pvb_kod|pv_bilsem_kod)$/;
  var kok = location.pathname.slice(0, location.pathname.indexOf("/" + KLASOR + "/") + 1);          // sitenin kökü
  try {                                                                                              // ilk açılış: kopya (bir kez)
    if (g.call(L, ON + "_hazir") === null) {
      var A = []; for (var i = 0; i < L.length; i++) { var a = k.call(L, i); if (a && a.indexOf("dnm") !== 0 && !KOD.test(a)) A.push(a); }
      var boy = 0; A.forEach(function (a) { boy += a.length + g.call(L, a).length; });
      try { if (boy > 1500000) throw 0;                                                                // büyük kayıt: gerçek sayfanın yerini doldurma, boş başla
        A.forEach(function (a) { s.call(L, ON + a, g.call(L, a)); }); s.call(L, ON + "_hazir", "kopya"); }
      catch (e) { A.forEach(function (a) { r.call(L, ON + a); }); s.call(L, ON + "_hazir", "bos"); }  // yer yetmezse boş başlar; gerçek kayıt yine durur
    }
  } catch (e) {}
  P.getItem = function (a) { return this !== L ? g.call(this, a) : KOD.test(a) ? g.call(L, a) : g.call(L, ON + a); };
  P.setItem = function (a, v) { if (this !== L) return s.call(this, a, v); if (KOD.test(a) && g.call(L, a) !== null) return; return s.call(L, KOD.test(a) ? a : ON + a, v); };
  P.removeItem = function (a) { if (this !== L) return r.call(this, a); if (KOD.test(a)) return; return r.call(L, ON + a); };
  P.key = function (i) { var a = k.call(this, i); return this !== L || a === null ? a : a.indexOf(ON) === 0 ? a.slice(ON.length) : null; };
  P.clear = function () { if (this !== L) { this === window.sessionStorage && Object.keys(this).forEach(function (a) { r.call(window.sessionStorage, a); }); return; }
    Object.keys(L).forEach(function (a) { if (a.indexOf(ON) === 0) r.call(L, a); }); };

  var f0 = window.fetch; window.fetch = function (u, o) { return f0.call(this, typeof u === "string" && /^testler\//.test(u) ? kok + u : u, o); };
  var YENI = /(maya_yeni_dostlar|polvik_son_soru|polvik_yildiz_sorusu)_v001\.mp3/, ses = function (u) { var m = YENI.exec(String(u)); return m ? kok + KLASOR + "/ciftlik/ses/" + m[0] : u; };
  var d = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src"), A0 = window.Audio;
  Object.defineProperty(HTMLMediaElement.prototype, "src", {configurable: true, enumerable: true, get: d.get, set: function (v) { d.set.call(this, ses(v)); }});
  window.Audio = function (u) { return u === undefined ? new A0() : new A0(ses(u)); }; window.Audio.prototype = A0.prototype;
  window.addEventListener("error", function (e) {                                                    // deneme klasöründe olmayan resim → yayındaki
    var t = e.target, y = t && t.tagName === "IMG" && t.src ? new URL(t.src).pathname : ""; if (y.indexOf(kok + KLASOR + "/") === 0) t.src = kok + y.slice((kok + KLASOR + "/").length);
  }, true);
  var uyar = function () {
    var n = document.createElement("div"); n.setAttribute("role", "status"); n.textContent = "Bu bölüm denemede kapalı. BİLSEM ve oyunlar değişmedi, yayındaki sitede açık.";
    n.style.cssText = "position:fixed;left:16px;right:16px;bottom:24px;margin:auto;max-width:420px;z-index:2147483001;background:#6a1b9a;color:#fff;font:800 16px/1.4 sans-serif;padding:14px 18px;border-radius:16px;text-align:center";
    document.body.appendChild(n); setTimeout(function () { n.remove(); }, 4000);
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return; var h = a.getAttribute("href"), y = null;
    if (h.charAt(0) === "?") y = location.pathname + h;                                               // çiftlikteki "Veli"
    else if (/^\.\.\/(#.*)?$/.test(h)) y = kok + KLASOR + "/" + h.slice(3);                           // çiftlikten dönüş → deneme ana sayfası
    else if (/^gizlilik\//.test(h)) y = kok + h;
    else if (/^(oyunlar|bilsem)\//.test(h)) { e.preventDefault(); e.stopPropagation(); uyar(); return; }   // yayındaki sayfa GERÇEK kayda yazar → denemede kapalı
    if (y) { e.preventDefault(); location.href = y; }
  }, true);
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.createElement("div"); b.textContent = "🧪 DENEME · kayıtların kopyası"; b.setAttribute("role", "note");
    b.style.cssText = "position:fixed;left:50%;top:2px;transform:translateX(-50%);z-index:2147483000;background:#6a1b9a;color:#fff;font:800 11px/1 sans-serif;padding:5px 10px;border-radius:999px;pointer-events:none;opacity:.88;white-space:nowrap";
    document.body.appendChild(b);
  });
})();