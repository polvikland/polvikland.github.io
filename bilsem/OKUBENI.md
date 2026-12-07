# Polvikland BİLSEM v003 (07.12.2026) – 12 HAFTA TAMAM (1. sınıf, 883 soru)
- v003: 3. hafta (katlama, eksik köşe, sayı örüntüleri) + 4. hafta + 1. Büyük Deneme (25 soru/30 dk) el yazımı; 5–12. hafta `js/sorular_s1_h05_12.js` ÜRETİCİYLE (`15_BILSEM\uret_s1_h05_12_v001.py`, sabit tohum, cevaplar geometriyle hesaplanır, görsel olarak aynı şık elenir; elle değiştirme → betiği değiştirip yeniden üret). Büyük denemeler 8. ve 12. hafta (30 soru/35 dk); 9–11. hafta sınav provası 20 soru/24 dk. Yeni şekiller: yarikare (katlanmış kâğıt), kesik (köşesi kesik kare). Yeni tipler: katla, eksik; 'su yansıması' ve 'önce ayna sonra döndür' soruları. `galeri.html` = YALNIZ KONTROL (cevaplı) – YAYINLANMAZ.
# (önceki) Polvikland BİLSEM v002 (07.12.2026) – 1.–2. hafta + Zor Sorular
- v002: 2. hafta (71 soru, her gün 6 zor) · Konu Testleri'nde 'Zor Sorular Meydan Okuması' · köşe işaretleri (ul/ur/dl/dr) · yeni tip grup · tablo ızgara hizası · dosyalara ?v=2 (önbellek)

Plan: `15_BILSEM\00_BILSEM_PLAN_v002.md` (3 aylık program, 1. sınıf, günde 30 dk – kullanıcı seçti).
- Dosyalar: index.html · css/bilsem.css · js/sekil.js (SVG şekil çizici) · js/sorular_s1_h01.js (1. hafta, 71 özgün soru) · js/uygulama.js
- Bölümler: sınıf seçimi → ana ekran (Bugünün görevi, 12 haftalık yol haritası, Zekâ Oyunları [yakında], Konu Testleri, Denemeler) → soru ekranı → sonuç → veli raporu (📊).
- 1. hafta: Pzt Örüntü 14 · Sal Mantık 14 · Çar Uzamsal 14 · Per Görsel+Dikkat 14 · Cum Mini deneme 15 (15 dk). İlk 2 soru "Isınma", son 2 "Zor soru".
- Soru tipleri: dizi, tablo, benzet, parca (sürükle-bırak da olur), farkli, golge, golgeTers, dondur, ayna, aynisi, hafiza, hafizaYok, say.
- Veri: localStorage `pv_bilsem` (yalnız cihaz). Süre performance.now ile; kapalı geçen süre sayılmaz, `yarida` listesine yazılır. Günde en çok 2 program görevi.
- Açılışta konsolda doğrulama: soru sayısı, cevap dağılımı, hata listesi (hata varsa sekme başlığı "HATA –").
- Test: `#test-<soruId>` tek soruyu açar (ör. #test-S1-DKT-004), `#rapor`.
- Yayında değil. Yayın: `/bilsem/` + sitede menü/kart (platform v016) – kullanıcı onayıyla.
