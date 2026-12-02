# Dijital Dedektif Atölyesi

**5. sınıf Bilişim Teknolojileri ve Yazılım · 36 hafta · 72 ders saati**

[Yıllık atölyeyi aç](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/) · [Yıllık öğretmen rehberi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/#rehber) · [MEB öğretim programı](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)

Her hafta iki 40 dakikalık ders olarak açılır. İlk derste öğrenci vakaya tahmin yazar, üç bilgi kartı ve çözümlü örnek üzerinde çalışır, üç kanıt kaydını inceler ve kararlarını geri bildirimle sınar. İkinci derste ürün oluşturur, yeni duruma aktarır, akran testiyle düzeltir ve iki çıkış sorusunu çözer. Öğretmen konuya özel öğretim notlarını açabilir. Öğrenciler çalışmalarını yazdırabilir ve isterlerse kendi tarayıcılarında saklayabilir.

| Haftalar | Tema | Ders saati |
| --- | --- | --- |
| 1–7 | Bilişim teknolojilerinin hayatımızdaki yeri | 14 |
| 8–13 | Dijital ürün tasarım ve geliştirme | 12 |
| 14–16 | Bilgisayar ağları ve iletişim | 6 |
| 17–18 | Bilişim etiği ve siber güvenlik | 4 |
| 19–22 | Yapay zekâ | 8 |
| 23–34 | Yazılım tasarımı ve programlama | 24 |
| 35–36 | Okul temelli proje | 4 |

Öğretmen haftaları okul takvimine uyarlayabilir. Programlama haftalarındaki robot deneme alanı hareket, dönüş ve tekrar komutlarıyla çalışır. Görsel, belge, sunum ve kapsamlı blok projelerinde haftanın yönergesine göre uygun bir düzenleme aracı kullanılır.

## Şenlik dosyası

**5. sınıf · 2 ders saati (2 × 40 dakika) · İnternette bilgi doğrulama**

Sınıf grubunda “Okul şenliği iptal!” diye bir mesaj dolaşıyor. Öğrenciler dijital dedektif rolüne girip okul duyurularını, mesajları ve afişleri inceliyor. Sonra arkadaşlarına ne söyleyeceklerine karar veriyorlar.

[Şenlik dosyasını aç](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/senlik.html) · [ADDIE öğretmen rehberi](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/ogretmen.html) · [Yazdırılabilir sınıf kartları](https://kerimasik1577.github.io/dijital-dedektif-atolyesi/foy.html)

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

GitHub Pages sürümü hesap gerektirmez. Okul ve olaylar kurgudur. Şenlik dosyasındaki yanıtlar açık sayfada tutulur ve sayfa yenilendiğinde veya kapatıldığında sıfırlanır. Yıllık derslerde isteğe bağlı cihaz kaydı bulunur. İndirilen rapor cihazda kalır.

## Yerelde çalıştırma

Depo klasöründe aşağıdaki komutu çalıştırıp tarayıcıda [localhost:8000](http://localhost:8000) adresini açın.

```sh
python3 -m http.server 8000 --directory dist
```

İçerik testlerini çalıştırmak için Node.js kullanın.

```sh
node --test tests/*.cjs
```

### Haftanın oyunu

36 haftanın her birinde konuya özel bir oyun bulunur. Öğrenci ilk adımdaki **Haftanın oyununa git** düğmesiyle oyunu açabilir. Eşleştirme, gruplama ve sıralamada kartı hedefe sürükleyebilir veya kartı seçip hedefe basabilir. Hata avında verilen kayıtlardan hatalı olanı bulur. Yanıt kontrolü her karar için bir gerekçe gösterir. Yıllık planda cihazda saklama açıksa oyun seçimleri de sonraki ziyarette geri gelir.
