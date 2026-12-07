/* Çevrimdışı önbellek – yalnız http(s)'den açılınca çalışır. Sürüm değişince eski önbellek silinir. */
const ONBELLEK = "kopruden-geri-donuyoruz-v0.1.0";
const DOSYALAR = ["./", "index.html", "css/oyun.css", "css/gecis.css", "css/geri.css", "js/ayarlar.js", "js/kayit.js", "js/uyelik.js", "js/ses.js", "js/agiz_hece_v2.js", "js/agiz_elma_v2.js", "js/agiz_geri_v1.js", "js/kopuk.js", "js/oyun.js",
  "manifest.webmanifest", "gorsel/gol_1280.jpg", "gorsel/gol_1672.jpg", "gorsel/kopuk.png", "gorsel/simge_192.png", "gorsel/simge_512.png",
  ...[0, 1, 2, 3, 4, 5].map(n => `gorsel/el/el_${n}.png`), ...[4, 5, 6, 9, 11, 12, 13, 14, 15].map(n => `gorsel/poz/poz_${String(n).padStart(2, "0")}.png`),
  "ses/tik.wav", "ses/pop.wav", "ses/ding.wav", "ses/kutlama.wav", "ses/boing.wav", ...["R06", "R07", "G09", "D01", "D02", "D03", "D04", "D05", "D06", "D07", "D08", "D09", "D10", "D11", "D12", "D13", "D14"].map(k => `ses/kopuk/${k}.mp3`)];
self.addEventListener("install", e => { e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("kopruden-geri-donuyoruz") && x !== ONBELLEK).map(x => caches.delete(x))))); self.clients.claim();
});
self.addEventListener("fetch", e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
