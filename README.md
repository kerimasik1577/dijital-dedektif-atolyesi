# Dijital Dedektif Atölyesi

**5. sınıf · 2 ders saati (2 × 40 dakika) · İnternette bilgi doğrulama**

Sınıf grubunda “Okul şenliği iptal!” diye bir mesaj dolaşıyor. Öğrenciler dijital dedektif rolüne girip okul duyurularını, mesajları ve afişleri inceliyor. Sonra arkadaşlarına ne söyleyeceklerine karar veriyorlar.

[Atölyeyi aç](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/) · [ADDIE öğretmen rehberi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/ogretmen.html) · [Yazdırılabilir sınıf kartları](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/foy.html)

## Bilgi kartları

Öğrenci bir kart açar, okul hayatından kısa bir örnek okur ve mini soruyu yanıtlar. Yanlış yanıtta ipucu alıp tekrar deneyebilir.

| Kart | Öğrencinin sorduğu soru |
| --- | --- |
| **Tarihe bak** | Duyuru ne zaman yazıldı? |
| **Kaynağı bul** | Bu bilgiyi ilk kim verdi? |
| **Tamamını oku** | Görselin dışında kalan bir bilgi var mı? |

## Dedektif görevleri

| Görev | Öğrenci ne yapar? |
| --- | --- |
| **Isınma** | Bir bilgiyi paylaşmadan önce neyi kontrol edeceğini üç kısa soruyla düşünür. |
| **Tarih sırası** | Dört duyuru ve mesajı eskiden yeniye sıralar. |
| **Mesajın izi** | Her paylaşımı bilgiyi aldığı kaynakla eşleştirir. |
| **Eksik afiş** | Afişin görünen parçasını tam duyuruyla karşılaştırır. |
| **Paylaşım deneyi** | En az iki paylaşım kararını dener ve sonuçlarını karşılaştırır. |
| **Robot atölyesi** | İki ayrı ipucunu seçip atölyenin doğru saatini ve yerini yazar. |
| **Son üç soru** | Öğrendiklerini yeni örneklerde kullanır. İsterse görev raporunu indirir. |

## Sınıfta uygulama

| Ders | Önerilen akış |
| --- | --- |
| **1. ders · 40 dk** | Isınma (5 dk), bilgi kartları (10 dk), tarih sırası (10 dk), mesajın izi (8 dk), eksik afiş (7 dk). |
| **2. ders · 40 dk** | Paylaşım deneyi (10 dk), robot atölyesi (15 dk), son üç soru (5 dk), sınıfça değerlendirme (10 dk). |

Öğretmen rehberinde iki derslik ADDIE planı, cevap anahtarı ve değerlendirme ölçütleri bulunur. Kartlar ve görevler yazdırılıp kâğıt üzerinde de uygulanabilir.

GitHub Pages sürümü hesap gerektirmez. Okul ve olaylar kurgudur. Öğrenci yanıtları açık sayfada tutulur ve sayfa yenilendiğinde veya kapatıldığında sıfırlanır. İndirilen rapor cihazda kalır.

## Yerelde çalıştırma

Depo klasöründe aşağıdaki komutu çalıştırıp tarayıcıda [localhost:8000](http://localhost:8000) adresini açın.

```sh
python3 -m http.server 8000 --directory dist
```

İçerik testlerini çalıştırmak için Node.js kullanın.

```sh
node --test tests/content.cjs
```
