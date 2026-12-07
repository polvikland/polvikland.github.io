/* Ses yöneticisi. Web Audio (gecikmesiz, iOS uyumlu) – sunucudan açılınca; dosyadan (file://) açılınca HTML Audio'ya düşer.
   Sesler yalnız ilk dokunuştan sonra yüklenir (mobilde gereksiz yükleme yok). */
window.PV = window.PV || {};
PV.Ses = (function () {
  const DOSYA = { tik: "ses/tik.wav", boing: "ses/boing.wav", ding: "ses/ding.wav", kutlama: "ses/kutlama.wav", pop: "ses/pop.wav" };
  // Köpük replikleri (ElevenLabs, John High Energy, v4) – ses/kopuk/Rnn.mp3; liste: 14_OYUNLAR\01_KONUSAN_HAREKETLI_KOPUK_PLAN_v001.md
  // Elma Tabağı v001: Nilüfer Zıplama'nın genel replikleri (R06 Yaşasın! Buldum! · R07 Harikasın! · R10 Hiç sorun değil… · R13 Seviye bitti!)
  // v002: Elma Tabağı'na özel E01–E09 (14_OYUNLAR\sesler_elma_tabagi_v001, kullanıcı hepsinde A seçti 07.12)
  // Köprüden Geçiyoruz v001: G01–G15 (14_OYUNLAR\sesler_kopruden_geciyoruz_v001, kullanıcı hepsinde A seçti 07.12)
  ["R06", "R07", "G01", "G02", "G03", "G04", "G05", "G06", "G07", "G08", "G09", "G10", "G11", "G12", "G13", "G14", "G15"].forEach(k => { DOSYA[k] = `ses/kopuk/${k}.mp3`; });
  let konusan = null, konusBas = 0;
  let ctx = null, tampon = {}, yedek = {}, hazir = false, acik = PV.Kayit.sesAcik(), calanlar = [];
  function hazirla() {
    if (hazir) { if (ctx && ctx.state === "suspended") ctx.resume(); return; }
    hazir = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    const webAudio = AC && location.protocol !== "file:";
    if (webAudio) {
      ctx = new AC();
      Object.entries(DOSYA).forEach(([ad, yol]) => fetch(yol).then(r => r.arrayBuffer())
        .then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no))).then(t => { tampon[ad] = t; })
        .catch(() => { yedek[ad] = new Audio(yol); }));
    } else {
      Object.entries(DOSYA).forEach(([ad, yol]) => { const a = new Audio(yol); a.preload = "auto"; yedek[ad] = a; });
    }
  }
  function cal(ad, ses = 1, sure = 0) {
    if (!acik || !hazir) return;
    if (ctx && tampon[ad]) {
      const k = ctx.createBufferSource(), g = ctx.createGain(); k.buffer = tampon[ad]; g.gain.value = ses;
      k.connect(g).connect(ctx.destination); k.start(0, 0, sure || undefined); calanlar.push(k);
      k.onended = () => { calanlar = calanlar.filter(x => x !== k); };
      return;
    }
    const a = yedek[ad]; if (!a) return;
    try { a.pause(); a.currentTime = 0; a.volume = ses; a.play().catch(() => {}); if (sure) setTimeout(() => a.pause(), sure * 1000); } catch (e) {}
  }
  // Köpük konuşur: önceki repliği keser (üst üste binme yok)
  function konus(ad, ses = 1) {
    if (!acik || !hazir) return;
    if (konusan) { try { konusan.stop ? konusan.stop() : konusan.pause(); } catch (e) {} konusan = null; }
    if (ctx && tampon[ad]) {
      const k = ctx.createBufferSource(), g = ctx.createGain(); k.buffer = tampon[ad]; g.gain.value = ses;
      k.connect(g).connect(ctx.destination); k.start(0); konusan = k; konusBas = ctx.currentTime; calanlar.push(k);
      k.onended = () => { calanlar = calanlar.filter(x => x !== k); if (konusan === k) konusan = null; };
      return;
    }
    const a = yedek[ad]; if (!a) return;
    try { a.currentTime = 0; a.volume = ses; a.play().catch(() => {}); konusan = a; } catch (e) {}
  }
  // v004: konuşan repliğin GERÇEK çalma konumu (sn) – ağız buna bağlı; çalmıyorsa null
  function konumu() {
    if (!konusan) return null;
    if (typeof HTMLMediaElement !== "undefined" && konusan instanceof HTMLMediaElement) return konusan.ended ? null : konusan.currentTime;
    return ctx ? Math.max(0, ctx.currentTime - konusBas - (ctx.outputLatency || ctx.baseLatency || 0)) : null;
  }
  function hepsiniDurdur() {
    calanlar.forEach(k => { try { k.stop(); } catch (e) {} }); calanlar = [];
    Object.values(yedek).forEach(a => { try { a.pause(); } catch (e) {} });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hepsiniDurdur(); if (ctx) ctx.suspend(); } else if (ctx && acik) ctx.resume();
  });
  return {
    hazirla, cal, konus, konumu, acik: () => acik,
    ayarla(v) { acik = !!v; PV.Kayit.sesAyarla(acik); if (!acik) hepsiniDurdur(); }
  };
})();
