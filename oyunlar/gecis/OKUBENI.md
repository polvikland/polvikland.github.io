# Polvikland · Köprüden Geçiyoruz v001 (07.12.2026)
Kitap 2 Tema 4e "Eldeli Toplama" (s.67–71) oyunu. Onluk Köprüsü v001 altyapısı (aynı göl, Köpük pozları, ağız sesin gerçek konumuna bağlı).
- SABİT SIRA: ① Büyük sayı → ② Kankasını Bul → ③ Parçala → ④ Köprüye Gönder → ⑤ Kalanı Ekle → ⑥ Sonuç (adım şeridi üstte).
- Köprü: 10 taş; mavi = büyük sayı, turuncu kristaller = küçük sayı; kankası köprüye uçar, kalanı dışarıda kalır. Sayı ağacı (küçük = kanka + kalan) büyük sayı seçilince görünür.
- 5 seviye: Büyüğü Bul (s.67) · Bak ve Yap (s.68, Köpük örneği 6+9 + sıra sende 5+8) · Birlikte (s.69) · Kendim (s.70) · Köprü Ustası (zihinden, süre + rekor).
- Sorular js/ayarlar.js'de sabit + doğrulamalı (2–9, farklı, toplam 11–18). Eşit sayılı işlem YOK (karar 07.12).
- Yanlışta cevap söylenmez: 1. G08/G09 + yönerge, 2. ipucu (kitaptaki yöntem).
- Sesler: Köpük G01–G15 (A, 07.12) + R06/R07; ağız kodu js/agiz_gecis_v1.js (07_Betikler/oyun/ses_agiz_hece_v005.py).
- Test: #test-<seviye>-<soru>-<adımlar>  adımlar virgülle: o<sayı> işlemdeki sayıya dokun · n<sayı> düğme · g köprüye gönder · #menu