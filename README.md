# Dijital Dedektif Atölyesi

**7. sınıf · 2 × 40 dakika · İnternette bilgiyi doğrulama**

[Canlı öğrenci atölyesi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/) · [ADDIE öğretmen rehberi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/ogretmen.html) · [Yazdırılabilir öğrenci föyü](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/foy.html)

Öğrenciler doğrulanabilir iddiayı görüşten ayırır, duyurunun aslını ve tarihini kontrol eder, kopya paylaşımlar ile bağımsız kanıt arasındaki farkı bulur. Üç kurgusal vaka üzerinden karar verir ve yeni bir vakada kararını gerekçelendirir.

| Materyal | İçerik |
|---|---|
| [Öğrenci atölyesi](dist/index.html) | Sekiz etkinlik, ön ve son kontrol, kaynak kartları ve indirilebilir rapor |
| [ADDIE öğretmen rehberi](dist/ogretmen.html) | Analiz, tasarım, geliştirme, uygulama ve değerlendirme; ders akışı, rubrik, cevap anahtarı ve pilot planı |
| [Yazdırılabilir öğrenci föyü](dist/foy.html) | Bilgisayar veya internet kullanmadan uygulanabilecek soru ve vaka kartları |

## Yerelde çalıştır

Depoyu indir, proje klasörüne gir ve aşağıdaki komutu çalıştır:

```bash
python3 -m http.server 8000 --directory dist
```

Tarayıcıda [http://localhost:8000](http://localhost:8000) adresini aç. GitHub'ın dosya görünümü kaynak kodunu gösterir; etkileşimler için uygulamayı tarayıcıda çalıştır.

## Test

```bash
node --test tests/*.cjs
```

Tarayıcıda sekiz adım ve rapor indirme akışı doğrulandı. Sınıf pilotu henüz yapılmadı.

Tüm vakalar kurgusaldır. Uygulama hesap açmaz, öğrenci yanıtlarını sunucuya göndermez ve sekme kapatıldığında ilerlemeyi saklamaz. Rapor indirilirse cihazda metin dosyası kalır.
