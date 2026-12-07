/* Polvikland oyunları – çıkış (kullanıcı isteği 07.12.2026: "oyun bitince çıkamıyorum").
   Esc · sağ üstte 🏠 · bitiş ekranında "🏠 Oyunlar" → sitenin Oyunlar sayfası. Oyun koduna dokunmaz. */
(function () {
  const OYUNLAR = location.protocol === "file:" ? "https://polvikland.github.io/#oyunlar" : "/#oyunlar";
  const cik = () => { location.href = OYUNLAR; };
  const kose = document.getElementById("kose");
  if (kose && !document.getElementById("btnCik")) {
    const b = document.createElement("button"); b.className = "yuvarlak"; b.id = "btnCik"; b.textContent = "🏠";
    b.setAttribute("aria-label", "Oyunlara dön"); b.title = "Oyunlara dön (Esc)"; b.onclick = cik; kose.insertBefore(b, kose.firstChild);
  }
  const sev = document.getElementById("btnSeviyeler");
  if (sev && !document.getElementById("btnOyunlar")) {
    const b = document.createElement("button"); b.className = "buyuk ikincil"; b.id = "btnOyunlar"; b.textContent = "🏠 Oyunlar"; b.onclick = cik;
    sev.parentNode.insertBefore(b, sev);
  }
  addEventListener("keydown", e => { if (e.key === "Escape" && !(document.fullscreenElement || document.webkitFullscreenElement)) cik(); });
})();