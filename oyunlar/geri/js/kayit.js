/* İlerleme kaydı – yalnız bu cihazda (localStorage). Kişisel veri YOK: ad, e-posta, konum, kimlik tutulmaz.
   Saklanan: ses açık/kapalı, her seviyenin bitip bitmediği ve yıldız sayısı. */
window.PV = window.PV || {};
PV.Kayit = (function () {
  const ANAHTAR = "polvikland.kopruden-geri-donuyoruz.v1";
  let veri = { ses: true, seviyeler: {} };
  try { const k = JSON.parse(localStorage.getItem(ANAHTAR) || "null"); if (k && typeof k === "object") veri = Object.assign(veri, k); } catch (e) {}
  function yaz() { try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); } catch (e) { /* gizli mod: sessizce geç */ } }
  return {
    sesAcik: () => veri.ses !== false,
    sesAyarla(v) { veri.ses = !!v; yaz(); },
    seviye: id => veri.seviyeler[id] || { bitti: false, yildiz: 0 },
    seviyeBitti(id, yildiz) {
      const eski = veri.seviyeler[id] || { yildiz: 0 };
      veri.seviyeler[id] = { bitti: true, yildiz: Math.max(eski.yildiz || 0, yildiz) }; yaz();
    },
    sifirla() { veri = { ses: veri.ses, seviyeler: {} }; yaz(); }
  };
})();
