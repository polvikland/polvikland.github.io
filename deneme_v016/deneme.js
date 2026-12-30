/* Polvikland · DENEME SAYFASI yardımcısı (29.12.2026). Yeni sürümü telefonda denemek içindir; yayındaki sayfalar bunu KULLANMAZ.
   GERÇEK KAYITLARA DOKUNMAZ: ilk açılışta kayıtların bir KOPYASI alınır, bütün okuma/yazma "dnm16_" ön ekli kopyada olur.
   Resimler, sesler ve soru bankaları yayındaki klasörlerden okunur. */
(function () {
  "use strict";
  var ON = "dnm16_", KLASOR = "deneme_v016", P = Storage.prototype, L = window.localStorage;
  var g = P.getItem, s = P.setItem, r = P.removeItem, k = P.key, KOD = /^(pv_kurs_kod|pvb_kod|pv_bilsem_kod)$/;
  var kok = location.pathname.slice(0, location.pathname.indexOf("/" + KLASOR + "/") + 1);          // sitenin kökü
  window.PV2_KURTARMA_AD = "pv2_kurtarma_dnm16";                                                     // kurtarma noktaları da ayrı depoda
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.reject(new Error("deneme")); }; } catch (e) {}   // yayındaki oyunların çevrimdışı kaydına dokunma
  try {                                                                                              // ilk açılış: kopya (bir kez)
    if (g.call(L, ON + "_hazir") === null) {
      var A = []; for (var i = 0; i < L.length; i++) { var a = k.call(L, i); if (a && a.indexOf("dnm") !== 0 && !KOD.test(a)) A.push(a); }
      var boy = 0; A.forEach(function (a) { boy += a.length + g.call(L, a).length; });
      var dolu = 0; for (var n = 0; n < L.length; n++) { var b = k.call(L, n); dolu += b.length + (g.call(L, b) || "").length; }
      try { if (boy > 1500000 || dolu + boy > 4000000) throw 0;                                                                // büyük kayıt: gerçek sayfanın yerini doldurma, boş başla
        A.forEach(function (a) { s.call(L, ON + a, g.call(L, a)); }); s.call(L, ON + "_hazir", "kopya"); }
      catch (e) { A.forEach(function (a) { r.call(L, ON + a); }); s.call(L, ON + "_hazir", "bos"); }  // yer yetmezse boş başlar; gerçek kayıt yine durur
    }
  } catch (e) {}
  var SS = null; try { SS = window.sessionStorage; } catch (e) {}                                       // sekme seçimi de ayrı tutulur
  P.getItem = function (a) { return this === SS ? g.call(this, ON + a) : this !== L ? g.call(this, a) : KOD.test(a) ? g.call(L, a) : g.call(L, ON + a); };
  P.setItem = function (a, v) { if (this === SS) return s.call(this, ON + a, v); if (this !== L) return s.call(this, a, v); if (KOD.test(a) && g.call(L, a) !== null) return; return s.call(L, KOD.test(a) ? a : ON + a, v); };
  P.removeItem = function (a) { if (this === SS) return r.call(this, ON + a); if (this !== L) return r.call(this, a); if (KOD.test(a)) return; return r.call(L, ON + a); };
  P.key = function (i) { var a = k.call(this, i); return (this !== L && this !== SS) || a === null ? a : a.indexOf(ON) === 0 ? a.slice(ON.length) : null; };
  P.clear = function () { var T = this; Object.keys(T).forEach(function (a) { if (a.indexOf(ON) === 0) r.call(T, a); }); };
  /* başka sekme uyarısı: tarayıcı ön ekli adı bildirir → sayfaya ön eksiz ver; gerçek kayıtların uyarısını verme */
  var ae = window.addEventListener, re = window.removeEventListener, SAR = new WeakMap();
  window.addEventListener = function (t, f, o) {
    if (t !== "storage" || typeof f !== "function") return ae.call(window, t, f, o);
    var y = SAR.get(f) || function (e) {
      if (!e.isTrusted || e.key === null) return f.call(window, e);
      if (e.key.indexOf(ON) !== 0) return;
      f.call(window, new StorageEvent("storage", {key: e.key.slice(ON.length), oldValue: e.oldValue, newValue: e.newValue, url: e.url, storageArea: e.storageArea}));
    };
    SAR.set(f, y); return ae.call(window, t, y, o);
  };
  window.removeEventListener = function (t, f, o) { return re.call(window, t, (t === "storage" && f && SAR.get(f)) || f, o); };

  var BIL = location.pathname.indexOf(kok + KLASOR + "/bilsem/") === 0;                               // BİLSEM sesleri yayındaki klasörden
  var f0 = window.fetch; window.fetch = function (u, o) { return f0.call(this, typeof u === "string" ? (/^testler\//.test(u) ? kok + u : BIL && /^ses\//.test(u) ? kok + "bilsem/" + u : yer(u)) : u, o); };
  /* yayındaki klasörde henüz olmayan dosyalar → deneme klasöründen */
  var YENI = /(?:^|\/)(ses\/lumi_ilk_basari_v001\.mp3|ses\/lumi_koleksiyon_v001\.mp3|ses\/lumi_siparis_sonra_v001\.mp3|ses\/lumi_siparis_yok_v001\.mp3|ses\/maya_birlikte_sayalim_v001\.mp3|ses\/maya_hesap_yapalim_v001\.mp3|ses\/maya_musteri_sorusu_v001\.mp3|ses\/maya_ne_satmak_v001\.mp3|ses\/maya_sepet_bos_v001\.mp3|ses\/polvik_ad_verelim_v001\.mp3|ses\/polvik_altin_biriktir_v001\.mp3|ses\/polvik_bir_soru_daha_v001\.mp3|ses\/polvik_fide_sec_v001\.mp3|ses\/polvik_gorevi_cozelim_v001\.mp3|ses\/polvik_harika_calistin_v001\.mp3|ses\/polvik_kocluk_yildiz_v001\.mp3|ses\/polvik_plan_tamam_v001\.mp3|ses\/polvik_plan_tamam_yildiz_v001\.mp3|ses\/polvik_sen_karar_ver_v001\.mp3|ses\/polvik_sepetin_dolu_v001\.mp3|ses\/polvik_sulama_hazir_v001\.mp3|ses\/polvik_yeni_adi_yaz_v001\.mp3|ses\/maya_yeni_dostlar_v001\.mp3|ses\/polvik_son_soru_v001\.mp3|ses\/polvik_yildiz_sorusu_v001\.mp3|gorsel\/giris_kapisi\.webp|gorsel\/polvikland_logo_A1_tabela_v001\.webp|hayvan2d\/at_cizgi_ana_v004\.webp|hayvan2d\/buzagi_cizgi_ana_v004\.webp|hayvan2d\/civciv_cizgi_ana_v004\.webp|hayvan2d\/inek_cizgi_ana_v004\.webp|hayvan2d\/keci_cizgi_ana_v004\.webp|hayvan2d\/kopek_cizgi_ana_v004\.webp|hayvan2d\/kopek_genc_cizgi_ana_v004\.webp|hayvan2d\/kopek_yavru_cizgi_ana_v004\.webp|hayvan2d\/koyun_cizgi_ana_v004\.webp|hayvan2d\/ordek_cizgi_ana_v004\.webp|hayvan2d\/sus_ceylan_ana_v004\.webp|hayvan2d\/sus_keci_ana_v004\.webp|hayvan2d\/sus_kedi_ana_v004\.webp|hayvan2d\/sus_kus_ana_v004\.webp|hayvan2d\/sus_sincap_ana_v004\.webp|hayvan2d\/tavuk_cizgi_ana_v004\.webp|iskelet\/kopuk_kling_donus_v005\.webp|iskelet\/kopuk_kling_kos_v002\.webp|iskelet\/kopuk_kling_yuru_v004\.webp|iskelet\/kopuk_otur_bekle_v002\.webp|iskelet\/kopuk_otur_gecis_v002\.webp)(\?.*)?$/;
  function yer(u) { if (typeof u === "string") u = u.replace("/" + KLASOR + "/oyunlar/film-b10/", "/oyunlar/film-b10/"); var m = YENI.exec(String(u)); return m ? kok + KLASOR + "/ciftlik/" + m[1] + (m[2] || "") : u; }
  var ses = yer;
  var dr = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  Object.defineProperty(HTMLImageElement.prototype, "src", {configurable: true, enumerable: true, get: dr.get, set: function (v) { dr.set.call(this, yer(v)); }});
  var d = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src"), A0 = window.Audio;
  Object.defineProperty(HTMLMediaElement.prototype, "src", {configurable: true, enumerable: true, get: d.get, set: function (v) { d.set.call(this, ses(v)); }});
  window.Audio = function (u) { return u === undefined ? new A0() : new A0(ses(u)); }; window.Audio.prototype = A0.prototype;
  window.addEventListener("error", function (e) {                                                    // deneme klasöründe olmayan resim → yayındaki
    var t = e.target, y = t && t.tagName === "IMG" && t.src ? new URL(t.src).pathname : ""; if (y.indexOf(kok + KLASOR + "/") === 0) t.src = kok + y.slice((kok + KLASOR + "/").length);
  }, true);
  var OYN = location.pathname.indexOf(kok + KLASOR + "/oyunlar/") === 0;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return; var h = a.getAttribute("href"), y = null;
    if (h.charAt(0) === "?") y = location.pathname + h;                                               // çiftlikteki "Veli"
    else if (/^\.\.\/(#.*)?$/.test(h)) y = kok + KLASOR + "/" + h.slice(3);                           // çiftlikten dönüş → deneme ana sayfası
    else if (BIL && /^\/(#.*)?$/.test(h)) y = kok + KLASOR + h;                                          // BİLSEM'den ana sayfa / Koçluk → deneme
    else if (/^gizlilik\//.test(h)) y = kok + h;
    else if (OYN && /^(\/|(\.\.\/)+)(#.*)?$/.test(h)) y = kok + KLASOR + "/" + h.replace(/^[^#]*/, "");      // oyundan / filmden dönüş → deneme
    if (y) { e.preventDefault(); location.href = y; }
  }, true);
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.createElement("div"); b.textContent = "🧪 DENEME · kayıtların kopyası"; b.setAttribute("role", "note");
    b.style.cssText = "position:fixed;left:50%;top:2px;transform:translateX(-50%);z-index:2147483000;background:#6a1b9a;color:#fff;font:800 11px/1 sans-serif;padding:5px 10px;border-radius:999px;pointer-events:none;opacity:.88;white-space:nowrap";
    document.body.appendChild(b);
    if (location.pathname.replace(/index\.html$/, "") === kok + KLASOR + "/") {
      var c = document.createElement("a"); c.id = "dnmUyelik"; c.href = "uyelik/"; c.textContent = "👩‍🏫 Öğretmen · veli · öğrenci girişi →";
      c.style.cssText = "position:absolute;left:50%;top:78px;transform:translateX(-50%);z-index:900;width:max-content;max-width:calc(100vw - 24px);padding:12px 20px;border-radius:999px;background:#fff;color:#17324d;box-shadow:0 5px 0 rgba(0,0,0,.3);text-align:center;font:800 16px/1.25 Nunito,sans-serif;text-decoration:none";
      document.body.insertBefore(c, document.body.firstChild);
      var gz = function () { var k = document.getElementById("koc"); c.style.visibility = k && k.offsetParent && k.getBoundingClientRect().height > 50 ? "hidden" : ""; }; setInterval(gz, 400);   // platform açıkken çekilir
    }
  });
})();