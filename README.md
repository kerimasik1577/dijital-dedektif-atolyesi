# Dijital Dedektif Atölyesi

[Canlı atölye](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/) · [Öğretmen rehberi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/ogretmen.html) · [Yazdırılabilir sınıf kartları](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/foy.html)

Beşinci sınıf için etkileşimli bir bilgi doğrulama etkinliği. Öğrenciler okul şenliği hakkındaki kurgu bir söylentiyi araştırır.

- Üç bilgi kartı kısa örnekler ve anında geri bildirimli sorularla tarih, kaynak ve duyurunun tamamını tanıtır.
- Yedi görev arasında kart sıralama, kaynak eşleştirme, eksik afişi açma ve paylaşım kararlarını deneme bulunur.
- Öğrenciler iki ayrı ipucuyla robot atölyesi duyurusunu kontrol eder ve isterlerse ilerleme raporunu indirir.
- Öğretmen rehberi iki ders saatlik ADDIE planı, cevap anahtarı ve değerlendirme tablosu içerir. Bilgi kartları ve görevler yazdırılabilir.

Öğrenci yanıtları yalnızca açık sayfanın belleğinde kalır. Sayfa yenilendiğinde veya kapatıldığında silinir.

## Yerelde

```sh
python3 -m http.server 8000 --directory dist
node --test tests/content.cjs
```
