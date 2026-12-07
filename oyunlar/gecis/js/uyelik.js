/* Üyelik / erişim katmanı – ŞİMDİLİK ÖDEME YOK.
   Oyun yalnız bu modüle sorar: "bu seviyeyi oynayabilir mi?".
   İleride POLVIKLAND platformu bağlanınca yalnız aboneMi() değişir (ör. platformun verdiği oturum belirtecini doğrulamak).
   Oyunun kendisi hiçbir kişisel veri ya da ödeme bilgisi görmez. */
window.PV = window.PV || {};
PV.Uyelik = {
  aboneMi() { return false; },               // TODO platform: üyelik doğrulaması burada
  erisimVar(seviye) {
    if (!PV.AYAR.KILIT_AKTIF) return true;
    return !!seviye.ucretsiz || this.aboneMi();
  },
  kilitMesaji: "Bu bölüm POLVIKLAND üyeliğiyle açılacak. Çok yakında!"
};
