/* Çevrimdışı önbellek – yalnız https/http'den açılınca çalışır (file:// değil). Sürüm değişince eski önbellek silinir. */
const ONBELLEK = "nilufer-ziplama-v0.10.0";
const DOSYALAR = ["./", "index.html", "css/oyun.css", "css/cikis.css", "js/ayarlar.js", "js/kayit.js", "js/uyelik.js", "js/ses.js", "js/dunya.js", "js/agiz_hece_v2.js", "js/kopuk.js", "js/oyun.js", "js/cikis.js",
  "gorsel/nilufer_0.png", "gorsel/nilufer_1.png", "gorsel/nilufer_2.png", "gorsel/nilufer_3.png", "gorsel/nilufer_4.png",
  "gorsel/sazlik_sol.png", ...Array.from({ length: 20 }, (_, i) => `gorsel/poz/poz_${String(i + 1).padStart(2, "0")}.png`),
  ...Array.from({ length: 16 }, (_, i) => `ses/kopuk/R${String(i + 1).padStart(2, "0")}.mp3`), "gorsel/sazlik_sag.png",
  "manifest.webmanifest", "gorsel/gol_1280.jpg", "gorsel/gol_1672.jpg", "gorsel/kopuk.png", "gorsel/simge_192.png", "gorsel/simge_512.png",
  "ses/tik.wav", "ses/boing.wav", "ses/ding.wav", "ses/kutlama.wav", "ses/su.wav", "ses/pop.wav", "ses/cift_zipla.mp3", "ses/cift_zipla_bir_adim.mp3"];
self.addEventListener("install", e => { e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== ONBELLEK).map(x => caches.delete(x))))); self.clients.claim();
});
self.addEventListener("fetch", e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
