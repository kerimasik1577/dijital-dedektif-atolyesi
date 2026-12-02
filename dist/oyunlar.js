const weeklyGames = [
  {
    "type": "match",
    "title": "Şenliğin araçlarını göreve gönder",
    "prompt": "Her aracı en uygun şenlik göreviyle eşleştir.",
    "items": [
      "Barkod okuyucu",
      "Projeksiyon cihazı",
      "Mikrofon"
    ],
    "targets": [
      "Sahnedeki anonsu ses girdisine dönüştürme",
      "Kitabın etiketindeki kodu sisteme girme",
      "Programı büyük perdede gösterme"
    ],
    "keys": [
      1,
      2,
      0
    ],
    "why": [
      "Okuyucu etiketin kodunu bilgisayara aktarır.",
      "Projeksiyon görüntüyü perdeye yansıtır.",
      "Mikrofon konuşmayı ses girdisine dönüştürür."
    ]
  },
  {
    "type": "group",
    "title": "Çalışma alanını düzenle",
    "prompt": "Önlemleri çözdükleri soruna göre ayır.",
    "items": [
      "Pencereden gelen parlamayı azaltmak",
      "Oyun bildirimlerini çalışma bitene kadar sessize almak",
      "Geçiş yolundaki kabloyu öğretmene bildirmek",
      "Ders dışı sohbet penceresini kapatmak"
    ],
    "targets": [
      "Fiziksel çalışma ortamı",
      "Dikkatin bölünmesi"
    ],
    "keys": [
      0,
      1,
      0,
      1
    ],
    "why": [
      "Parlama ekrana bakmayı zorlaştıran bir ortam özelliğidir.",
      "Bildirim sesleri öğrencinin yaptığı işi bölebilir.",
      "Yol üzerindeki kablo takılma riski oluşturur.",
      "Gereksiz pencereyi kapatmak yapılan işe odaklanmaya yardım eder."
    ]
  },
  {
    "type": "match",
    "title": "Kulüp panosundaki izler",
    "prompt": "Her örneğin dijital kulüpteki rolünü bul.",
    "items": [
      "Üyenin profilinde seçtiği martı avatarı",
      "Üyenin dün panoya bıraktığı kitap yorumu",
      "Bir kitabın rafta olup olmadığını bulduran katalog"
    ],
    "targets": [
      "Bilgiye erişim hizmeti",
      "Dijital kimliğin parçası",
      "Etkinlikten kalan iz"
    ],
    "keys": [
      1,
      2,
      0
    ],
    "why": [
      "Avatar üyeyi çevrim içi ortamda temsil eder.",
      "Paylaşılan yorum geçmiş bir etkinliğin kaydıdır.",
      "Katalog kitap hakkında bilgi edinmek için kullanılır."
    ]
  },
  {
    "type": "spot",
    "title": "Yaprak dedektifinin hatalı çıkarımı",
    "prompt": "Aydınlıkta 5 resimden 4’ü, gölgede 5 resimden 2’si doğru tanındı. Defterdeki hatalı cümleyi bul.",
    "items": [
      "Aydınlıkta bir tahmin yanlıştı.",
      "Gölgede üç tahmin yanlıştı.",
      "Bu sistem bütün ağaç türlerini her zaman doğru tanır.",
      "Bu denemede aydınlıkta daha çok doğru tahmin var."
    ],
    "targets": [],
    "keys": [
      2
    ],
    "why": [
      "Beşten dört çıkınca bir yanlış kalır.",
      "Beşten iki çıkınca üç yanlış kalır.",
      "Denemedeki yanlışlar “her zaman doğru” iddiasını çürütür. Ayrıca tüm türler denenmedi.",
      "Aydınlıkta dört, gölgede iki doğru var."
    ]
  },
  {
    "type": "match",
    "title": "Radyo odasında sinyalin yolu",
    "prompt": "Parçaları anonsun kaydında üstlendikleri işle eşleştir.",
    "items": [
      "Mikrofon",
      "İşlemci",
      "Depolama birimi",
      "Hoparlör"
    ],
    "targets": [
      "Kaydedilmiş dosyayı daha sonra açılmak üzere tutma",
      "Anonsu dinlenebilir sese dönüştürme",
      "Öğrencinin sesini girdi olarak alma",
      "Kayıt uygulamasının komutlarını yürütme"
    ],
    "keys": [
      2,
      3,
      0,
      1
    ],
    "why": [
      "Mikrofon dışarıdaki sesi sisteme alır.",
      "İşlemci programın komutlarını yürütür.",
      "Depolama birimi dosyayı saklar.",
      "Hoparlör ses çıktısı verir."
    ]
  },
  {
    "type": "order",
    "title": "Taslağı koruyarak yeni sürüm oluştur",
    "prompt": "Başlangıçta çalışma klasörü boş. İlk dosyayı koruyarak düzeltilmiş bir kopya üretme adımlarını sırala.",
    "items": [
      "Boş klasörde duyuru-ilk.txt dosyasını oluştur ve kaydet.",
      "Kaydettiğin ilk dosyanın aynı klasörde bir kopyasını oluştur.",
      "Yeni oluşan kopyanın adını duyuru-son.txt yap.",
      "duyuru-son.txt dosyasını açıp yeni saati ekle ve kaydet."
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Kopyalanacak ilk dosya önce oluşturulmalıdır.",
      "İlk sürümü korumak için ikinci örnek oluşturulur.",
      "Yeni örneğe, kullanılacak son sürümü belirten ad verilir.",
      "Düzenleme son adlı dosyaya yapıldığı için ilk dosya korunur."
    ]
  },
  {
    "type": "spot",
    "title": "Arşiv teslim raporu",
    "prompt": "İki metin ve bir resim toplam 600 KB. Oluşturulan ZIP 480 KB. Hangi kontrol notu hatalı?",
    "items": [
      "Boyut 120 KB azaldı.",
      "Arşivin küçük olması üç dosyanın da içinde olduğunu kanıtlar.",
      "Arşivi ayrı bir klasöre çıkarıp içindekileri sayabilirim.",
      "Çıkarılan resmi açarak kullanılabildiğini kontrol edebilirim."
    ],
    "targets": [],
    "keys": [
      1
    ],
    "why": [
      "600 ile 480 arasındaki fark 120’dir.",
      "Boyut eksik dosyayı göstermez. Dosya adları ve sayısı ayrıca kontrol edilmelidir.",
      "Ayrı klasör sayesinde çıkarılan dosyalar kolayca sayılır.",
      "Açma denemesi dosyanın beklenen biçimde kullanılmasını sınar."
    ]
  },
  {
    "type": "group",
    "title": "Afiş düzenleme kararları",
    "prompt": "Her isteği karşılayan düzenleme türünü seç.",
    "items": [
      "Afişin yalnız solundaki boş duvarı kaldır.",
      "Tüm afişi içindeki her şeyle birlikte yarı ölçüye indir.",
      "Afiş fotoğrafının altındaki gereksiz masa kenarını çıkar.",
      "Hiçbir kenarı kesmeden görseli 800 × 600’den 400 × 300’e getir."
    ],
    "targets": [
      "Kırpma",
      "Orantılı yeniden boyutlandırma"
    ],
    "keys": [
      0,
      1,
      0,
      1
    ],
    "why": [
      "Yalnız seçilen kenardaki alan kaldırılır.",
      "Bütün öğelerin ölçüsü birlikte değişir.",
      "Masa kenarı seçimin dışında bırakılır.",
      "Her iki ölçü yarıya inerken aynı görüntü alanı korunur."
    ]
  },
  {
    "type": "order",
    "title": "İade öyküsü ters basılmış",
    "prompt": "Kutunun yerini bilmeyen bir öğrencinin kitabı iade etmesini anlatan kareleri olay akışına göre sırala.",
    "items": [
      "Öğrenci elinde kitapla girişe gelir ve kutunun yerini arar.",
      "Girişte kutu simgeli yön levhasını görür.",
      "Levhayı takip ederek danışma masasının yanındaki kutuya ulaşır.",
      "Elindeki kitabı iade kutusuna bırakır."
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Önce karakterin ihtiyacı ortaya çıkar.",
      "Levha ihtiyacı karşılayacak ipucunu verir.",
      "İpucu takip edilerek hedefe ulaşılır.",
      "Kitabın bırakılmasıyla amaç gerçekleşir."
    ]
  },
  {
    "type": "spot",
    "title": "Panoya hazır mı?",
    "prompt": "İki iade kutusunu gösteren bir afişin siyah-beyaz çıktıda da anlaşılması gerekiyor. Hangi karar amaçla çelişir?",
    "items": [
      "Bir kutuya kitap, diğerine dergi etiketi eklemek.",
      "Kutulara farklı biçimde simgeler çizmek.",
      "İki kutuyu yalnız kırmızı ve yeşil renkleriyle ayırmak.",
      "Paylaşım dosyasını açıp yön oklarının kesilmediğine bakmak."
    ],
    "targets": [],
    "keys": [
      2
    ],
    "why": [
      "Yazılı etiket renkler görünmese bile anlam taşır.",
      "Farklı biçimler siyah-beyaz baskıda da ayırt edilebilir.",
      "Renkler tek ipucu olursa okuyucu kutuların ne için olduğunu anlayamayabilir.",
      "Son dosyayı incelemek okların eksiksiz görünmesini sağlar."
    ]
  },
  {
    "type": "match",
    "title": "Duyurunun editörü",
    "prompt": "İstenen değişikliği doğru kelime işlemci işlemiyle eşleştir.",
    "items": [
      "Yalnız “Kitap Takası” başlığı koyu görünsün.",
      "Getirilecek üç eşya alt alta işaretli görünsün.",
      "Az önce yanlışlıkla silinen sözcük geri gelsin."
    ],
    "targets": [
      "Son işlemi geri al",
      "Seçili başlığa kalın biçim uygula",
      "Madde işaretli liste oluştur"
    ],
    "keys": [
      1,
      2,
      0
    ],
    "why": [
      "İstenen sözcükleri seçmek biçimin yalnız başlığa uygulanmasını sağlar.",
      "Liste aracı her eşya için ayrı bir madde oluşturur.",
      "Geri al son silme işlemini tersine çevirir."
    ]
  },
  {
    "type": "group",
    "title": "Rehberin son kontrol masası",
    "prompt": "Tamamlanacak işi “içerik” ya da “sayfa düzeni” masasına gönder.",
    "items": [
      "Eksik buluşma saatini ekle.",
      "İkinci sayfaya taşan tek satırı gereksiz boşlukları azaltarak ilk sayfaya getir.",
      "Yanlış yazılmış salon adını etkinlik kartına göre düzelt.",
      "Başlığı gövde metninden ayırmak için başlık biçemi uygula."
    ],
    "targets": [
      "İçeriği düzelt",
      "Sayfa düzenini iyileştir"
    ],
    "keys": [
      0,
      1,
      0,
      1
    ],
    "why": [
      "Saat okuyucunun ihtiyaç duyduğu bilgidir.",
      "Sorun sayfa üzerindeki yerleşimdir.",
      "Mekân bilgisi doğru olmalıdır.",
      "Başlık biçemi bilginin görünümünü ve hiyerarşisini düzenler."
    ]
  },
  {
    "type": "order",
    "title": "Prova notundan son sürüme",
    "prompt": "Boş sunumdan başlayarak dinleyici geri bildirimine dayalı bir son sürüm oluştur.",
    "items": [
      "Dinleyicinin ne öğrenmesini istediğini yazıp üç slaydın görevini planla.",
      "Plana göre slaytlara başlık, kısa açıklama ve görselleri ekle.",
      "Oluşan sunumu gösterim modunda bir arkadaşına anlat ve hangi bilginin okunamadığını sor.",
      "Prova notuna göre okunamayan satırı düzenleyip son sürümü kaydet."
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Amaç ve plan içerik seçimine yön verir.",
      "Plan slayt dosyasına aktarılır.",
      "Geri bildirim alabilmek için gösterilecek slaytlar gerekir.",
      "Denemeden gelen bilgi son düzenlemeye yön verir."
    ]
  },
  {
    "type": "match",
    "title": "Cihazın görevi hangisi?",
    "prompt": "Okul ağındaki her bileşeni yaptığı işle eşleştir.",
    "items": [
      "Erişim noktası",
      "Ağ anahtarı",
      "Yönlendirici",
      "Ağ yazıcısı"
    ],
    "targets": [
      "Kablosuz cihazı yerel ağa bağlar",
      "Yerel ağdaki kablolu cihazları birbirine bağlar",
      "Farklı ağlar arasında veri iletir",
      "Gelen belgeyi kâğıda aktarır"
    ],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Tablet kablosuz sinyalle erişim noktasına ulaşır ve yerel ağa katılır.",
      "Anahtar, yerel ağdaki kablolu cihazlar arasında veriyi iletir.",
      "Okulun dışındaki bir ağa giden verinin yolu yönlendiriciden geçer.",
      "Kendisine gönderilen belgeyi kâğıda basan uç cihazdır."
    ]
  },
  {
    "type": "group",
    "title": "Serginin bağlantı haritası",
    "prompt": "Her bağlantı kartında anlatılan teknolojiye karar ver.",
    "items": [
      "Sabit bilgisayarı ağ prizine ağ kablosuyla bağladık.",
      "Tablet kablosuz erişim noktası üzerinden sınıfın ortak klasörünü açıyor.",
      "Tableti yanındaki Bluetooth hoparlörle eşleştirdik.",
      "Yazıcının Ethernet kablosunun öbür ucu ağ anahtarına takılı."
    ],
    "targets": [
      "Ethernet",
      "Wi-Fi",
      "Bluetooth"
    ],
    "keys": [
      0,
      1,
      2,
      0
    ],
    "why": [
      "Kablolu ağ prizi ile bilgisayar arasındaki bağlantı Ethernet örneğidir.",
      "Tablet okulun yerel ağına Wi-Fi ile katılıyor.",
      "Bu bağlantı, yakındaki bir ses aygıtıyla doğrudan iletişim kurar.",
      "Yazıcı bu örnekte yerel ağla kablo üzerinden haberleşir."
    ]
  },
  {
    "type": "order",
    "title": "Duyuruyu paylaşmadan önce",
    "prompt": "Sınıf grubuna düşen konser mesajını araştırmak için adımları sırala. Her adım bir öncekinin sonucunu kullanıyor.",
    "items": [
      "Mesajdan kontrol edeceğin soruyu çıkar: “Konserin yeri bugün değişti mi?”",
      "Bu soruya yanıt veren, bugünün tarihli okul duyurusunu bul.",
      "Bulduğun duyurudaki yeri salon görevlisinin kendi hazırlık notuyla karşılaştır.",
      "İki kayıt uyuşuyorsa doğruladığın yeri ve dayanaklarını sınıfa bildir."
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Aranacak bilgi belli olunca hangi duyuruya bakılacağı da anlaşılır.",
      "Karşılaştırma yapabilmek için önce asıl duyuruya ulaşılır.",
      "Karşılaştırma için hem ilk duyuruyu hem ayrı bir kaydı okumak gerekir.",
      "Kanıtları incelemeden sonuç mesajı yazılmaz."
    ]
  },
  {
    "type": "spot",
    "title": "Editörün gözünden kaçan",
    "prompt": "Bülteni hazırlayan ekibin dört kararından hangisi düzeltilmeli?",
    "items": [
      "Toplantı saatini resmin altına okunabilir metin olarak da yazdık.",
      "Çizimin sahibinin adını yazdık; bu yüzden kendisine sormadan kişisel çizimini bültende yayımladık.",
      "Önerimizi “Yazı çok küçük, biraz büyütebilir miyiz?” diye belirttik.",
      "İzin alamadığımız bir resim için yeni bir çizim yaptık."
    ],
    "targets": [],
    "keys": [
      1
    ],
    "why": [
      "Bu karar duyuruyu görseli açamayan arkadaşlar için de anlaşılır kılar.",
      "Adını belirtmek katkıyı gösterir; kişisel çizimin yayımlanması için kullanım izni ayrıca sorulmalıdır.",
      "Yorum kişiyi hedef almadan değiştirilebilecek bir özelliği anlatır.",
      "Kendi görselini üretmek, izin alınamayan bir resmi kullanma sorununu çözer."
    ]
  },
  {
    "type": "group",
    "title": "Hangi önlem hangi riski azaltır?",
    "prompt": "Kulüp dosyalarını koruyacak önlemleri, çözdükleri asıl soruna göre gruplandır.",
    "items": [
      "Telefonların yazılı olduğu kurgusal listeyi yalnız görevli öğretmen görebiliyor.",
      "Çizelgenin ders saatlerini yalnız görevli kişi düzenleyebiliyor.",
      "Bilgisayardaki çizelge silinirse güvenli yedekten geri getirilebiliyor.",
      "Gezi duyurusuna katılımcıların özel iletişim bilgilerini eklemiyoruz."
    ],
    "targets": [
      "Gizlilik",
      "Bütünlük",
      "Gerektiğinde erişim"
    ],
    "keys": [
      0,
      1,
      2,
      0
    ],
    "why": [
      "Listeyi görebilen kişileri sınırlamak gizliliğe yardım eder.",
      "Değişiklik yetkisini sınırlamak bilgilerin doğru kalmasını destekler.",
      "Yedek, kayıp dosyaya gerektiğinde tekrar ulaşmayı sağlar.",
      "Gereksiz özel bilgiyi paylaşmayarak gizliliği koruruz."
    ]
  },
  {
    "type": "match",
    "title": "Girdiden görevi bul",
    "prompt": "Her istasyonda giren bilgi ve çıkan sonuç verilmiş. Yapılan işlemi eşleştir.",
    "items": [
      "Kuş fotoğrafı giriyor, “saksağan olabilir” sonucu çıkıyor.",
      "Türkçe konuşma giriyor, aynı cümle Türkçe yazı olarak çıkıyor.",
      "Türkçe yazı giriyor, İngilizce yazı çıkıyor.",
      "Süreye 3 dakika giriliyor, süre dolduğunda sabit zil çalıyor."
    ],
    "targets": [
      "Diller arası çeviri",
      "Görüntüden tür tahmini",
      "Konuşmayı yazıya aktarma",
      "Sabit süre kuralını uygulama"
    ],
    "keys": [
      1,
      2,
      0,
      3
    ],
    "why": [
      "Sistem görüntüyü işleyerek hayvanın türünü tahmin ediyor.",
      "Burada dil aynı kalırken ses biçimindeki sözler yazıya dönüşür.",
      "Metnin dili değiştiği için yapılan iş çeviridir.",
      "Verilen örnekte işlem zaman dolunca zil çalma kuralını izler."
    ]
  },
  {
    "type": "order",
    "title": "Yaprak kuralını sına",
    "prompt": "Uç biçimini tahmin eden kâğıt modelini kur ve daha önce görülmemiş tek bir kartla dene. Test kartının etiketini son adıma kadar kapalı tut.",
    "items": [
      "Etiketi açık örnek yaprakları renk ve uç biçimi bakımından incele.",
      "Bu gözlemlere göre bir tahmin kuralı yaz ve değiştirmeden sakla.",
      "Etiketi kapalı yeni kartı açıp yalnız çizime bakarak kuralla tahmin yap.",
      "Etiketi göster, tahminle karşılaştır ve uyuşup uyuşmadığını kaydet."
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Kuralını kurmak için önce gözlemleyeceğin örnekler gerekir.",
      "Testte hangi kuralın sınandığını bilmek için kural önceden yazılır.",
      "Tahmin sırasında doğru etiket görülürse bağımsız bir deneme yapılamaz.",
      "Sonuç ancak tahmin ile doğru etiket karşılaştırıldığında bulunur."
    ]
  },
  {
    "type": "spot",
    "title": "Gözlem mi, acele hüküm mü?",
    "prompt": "Üç okura aynı macera kitabı önerildi. Hangisi örneklerden çıkarılamayacak kesin bir yargı?",
    "items": [
      "Öneri günlüğünde üç okurun da aynı kitabı aldığı yazıyor.",
      "Şiir isteyen okurun talebiyle macera kitabı önerisi uyuşmuyor.",
      "Aynı öneriyi verdiğine göre aracın eğitiminde kesinlikle yalnız macera kitapları vardı.",
      "Öneri ekranına bir okurun farklı bir tür seçebileceği düğme ekleyebiliriz."
    ],
    "targets": [],
    "keys": [
      2
    ],
    "why": [
      "Günlükteki üç kayıt bu gözlemi destekliyor.",
      "Okurun açıkladığı istek ile önerinin türü doğrudan karşılaştırılabilir.",
      "Öneri günlüğü eğitim örneklerini göstermiyor. Bu açıklamayı doğrulamak için ek bilgi gerekir.",
      "Bu, kullanıcının seçim yapabilmesini sağlayan bir tasarım önerisidir."
    ]
  },
  {
    "type": "group",
    "title": "Davet taslağında üç kontrol",
    "prompt": "Afiş ekibinin her adımını yaptığı kontrolle eşleştir.",
    "items": [
      "Davet taslağı istemek için arkadaşlarımızın adreslerini girmiyoruz.",
      "Konserin saatini öğretmenin güncel duyurusuyla karşılaştırıyoruz.",
      "Hazır resmin yayımlanmasına izin verilip verilmediğini araştırıyoruz.",
      "Örnek metnin “bahçe” dediği yeri kulübün salon kaydından kontrol ediyoruz."
    ],
    "targets": [
      "Kişisel veriyi koruma",
      "Bilgiyi doğrulama",
      "Emeği ve kullanım iznini gözetme"
    ],
    "keys": [
      0,
      1,
      2,
      1
    ],
    "why": [
      "Davet hazırlamak için gerekmeyen kişisel bilgiler isteğe eklenmez.",
      "İddianın dayandığı kayıtla uyuşup uyuşmadığı kontrol edilir.",
      "Görseli kullanma kararı için izin ve kullanım koşulları önemlidir.",
      "Yer bilgisini kaynakla karşılaştırmak bir doğruluk kontrolüdür."
    ]
  },
  {
    "type": "match",
    "title": "Raf görevlisinin masası",
    "prompt": "Kitap ayırma masasındaki her kartı görevine bağla.",
    "items": [
      "Üzerinde “mavi” yazan etiket",
      "Mavi etiketi raf tablosunda ara",
      "Karar fişine “Bilim rafı” yazıldı",
      "Tanımsız etiketi görevliye götür"
    ],
    "targets": [
      "Normal işlem",
      "İstisna için yol",
      "İşlenen bilgi",
      "Üretilen sonuç"
    ],
    "keys": [
      2,
      0,
      3,
      1
    ],
    "why": [
      "Renk, karar vermeden önce okunan girdidir.",
      "Arama, bu girdi üzerinde yapılan işlemdir.",
      "Seçilen raf, kural uygulandıktan sonra elde edilir.",
      "Bilinmeyen etiket için ayrı bir yol tanımlanmıştır."
    ]
  },
  {
    "type": "order",
    "title": "Robota yolu kur",
    "prompt": "Robot sol üst köşede doğuya bakıyor. Önce sağındaki anahtarı almalı, sonra güneye ilerlemeli. Dört komutu sırala.",
    "items": [
      "Bir kare doğuya ilerle",
      "Bulunduğun karedeki anahtarı al",
      "Sağa 90 derece dön",
      "Bir kare güneye ilerle"
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Anahtar ilk karenin hemen sağındadır.",
      "Anahtar alınmadan robot o kareyi terk etmemelidir.",
      "Doğudan sağa dönüş robotu güneye çevirir.",
      "Son hareket robotu anahtar karesinin altına götürür."
    ]
  },
  {
    "type": "match",
    "title": "Şemadaki boş semboller",
    "prompt": "Her etiketi akış şemasındaki uygun sembolle eşleştir.",
    "items": [
      "Programı başlat",
      "Dolaptaki dosya sayısını oku",
      "Dosya sayısı 3’ten küçük mü?",
      "İstenen dosya sayısını bir artır"
    ],
    "targets": [
      "Dikdörtgen",
      "Oval",
      "Eşkenar dörtgen",
      "Paralelkenar"
    ],
    "keys": [
      1,
      3,
      2,
      0
    ],
    "why": [
      "Oval, başlangıç ve bitiş noktalarını gösterir.",
      "Dışarıdan değer okumak bir girdi işlemidir.",
      "İki farklı yola ayrılan soru karar sembolüne yazılır.",
      "Bir sayıyı artırmak işlem adımıdır."
    ]
  },
  {
    "type": "spot",
    "title": "Sınır testindeki yanlış satır",
    "prompt": "Müzik odasına aynı anda en fazla 8 kişi girebilir. Test defterindeki yanlış sonuç hangi satırda?",
    "items": [
      "6 kişi → Kabul",
      "7 kişi → Kabul",
      "8 kişi → Bekle",
      "9 kişi → Bekle"
    ],
    "targets": [],
    "keys": [
      2
    ],
    "why": [
      "Altı kişi kapasitenin altındadır.",
      "Yedi kişi de kabul edilebilir.",
      "Sekiz kişi tam sınırdadır ve kabul edilmelidir.",
      "Dokuz kişi kapasiteyi aştığı için bekler."
    ]
  },
  {
    "type": "order",
    "title": "Kukla sahneye giriyor",
    "prompt": "Bayrağa basıldığında kukla önce kapıya yerleşsin, sonra iki saniye selam versin, en son yürüsün. Blokları sırala.",
    "items": [
      "Yeşil bayrağa tıklandığında",
      "Kapının konumuna git",
      "İki saniye “Hoş geldin!” de",
      "20 adım ilerle"
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Olay bloğu başlangıç işaretidir.",
      "Kuklanın selam verirken kapıda olması gerekir.",
      "Süreli konuşma, ilerleme başlamadan metnin okunmasını sağlar.",
      "Yürüyüş son eylemdir."
    ]
  },
  {
    "type": "spot",
    "title": "Sayacı izleyen editör",
    "prompt": "Puan 0’dan başlıyor. Aşağıdaki bağımsız hesap notlarından hangisinde sonuç yanlış?",
    "items": [
      "0’dan başla, iki kez 2 artır → 4",
      "4’ten başla, 2 artır → 6",
      "4’ten başla, 2 olarak ayarla → 6",
      "6’dan başla, 0 artır → 6"
    ],
    "targets": [],
    "keys": [
      2
    ],
    "why": [
      "İki artışın toplamı 4’tür.",
      "Mevcut değere 2 eklenince 6 olur.",
      "Ayarlamak eski değerin yerine yenisini yazar. Sonuç 2 olur.",
      "0 eklemek değeri değiştirmez."
    ]
  },
  {
    "type": "group",
    "title": "Parkuru kim başlatır?",
    "prompt": "Kod kuralı “pil dolu VE parkur boş ise başla” diyor. Giriş kartlarını sonuç kutularına yerleştir.",
    "items": [
      "Pil dolu, parkur dolu",
      "Pil dolu, parkur boş",
      "Pil boş, parkur boş",
      "Pil boş, parkur dolu"
    ],
    "targets": [
      "Başla",
      "Bekle"
    ],
    "keys": [
      1,
      0,
      1,
      1
    ],
    "why": [
      "Parkur boş olmadığı için bir koşul eksik.",
      "İki koşul da sağlanır.",
      "Parkur boş olsa bile pil dolu değildir.",
      "Gerekli koşulların ikisi de sağlanmaz."
    ]
  },
  {
    "type": "group",
    "title": "Döngünün neresinde?",
    "prompt": "Kare çizerken aşağıdakilerden hangileri dört defa yapılmalı, hangileri tüm çizim boyunca bir kez yapılmalı?",
    "items": [
      "Kenar uzunluğu kadar ilerle",
      "Çizime başlamadan kalemi indir",
      "Kenarın sonunda 90 derece dön",
      "Dört kenar bitince “Tamam” de"
    ],
    "targets": [
      "Bir kez",
      "Her turda"
    ],
    "keys": [
      1,
      0,
      1,
      0
    ],
    "why": [
      "Her turda bir kenar çizilir.",
      "Kalemi çizimden önce bir kez indirmek yeterlidir.",
      "Yeni kenarın yönü her turda değişir.",
      "Son mesaj bütün kenarlar tamamlandığında gösterilir."
    ]
  },
  {
    "type": "match",
    "title": "Öykü taslağının notları",
    "prompt": "Okul gezisi taslağındaki notları tasarımda yanıtladıkları soruya bağla.",
    "items": [
      "Yeni gelen öğrenci",
      "Kütüphane ya da salon seçimi",
      "Kütüphane yolunda ödünç alma yönergesi",
      "Salonu seçip sahne başlığını kontrol et"
    ],
    "targets": [
      "Nasıl sınanır?",
      "Kim kullanır?",
      "Ne gösterilir?",
      "Hangi kararı verir?"
    ],
    "keys": [
      1,
      3,
      2,
      0
    ],
    "why": [
      "Bu not hedef kullanıcıyı belirler.",
      "İki seçenek karar anını gösterir.",
      "Seçimden sonra verilecek içerik açıklanır.",
      "Seçimi ve gözlenecek sonucu birlikte sınarız."
    ]
  },
  {
    "type": "spot",
    "title": "Seçimli öykünün kapıları",
    "prompt": "Gezi oyununda 1 müze, 2 bahçe seçimi. Diğer girişlerde yardım gösterilmeli. Hangi gözlem bir hataya işaret ediyor?",
    "items": [
      "1 yazınca müze açıldı.",
      "2 yazınca bahçe açıldı.",
      "0 yazınca yardım çıktı.",
      "3 yazınca bahçe açıldı."
    ],
    "targets": [],
    "keys": [
      3
    ],
    "why": [
      "1 geçerli müze seçimidir.",
      "2 bahçe seçimidir.",
      "0 tanımlı olmadığı için yardım uygundur.",
      "3 tanımlı bir seçenek değildir. Bahçe yerine yardım çıkmalıdır."
    ]
  },
  {
    "type": "order",
    "title": "Hata raporundan çözüme",
    "prompt": "“2 seçildiğinde yanlış ekran açılıyor” raporunu aldın. Önce hatayı yeniden oluşturacağın, sonunda düzeltmeyi sınayacağın sırayı kur.",
    "items": [
      "Başlangıç ekranından 2 seçip hatayı gözle",
      "Beklenen salonla açılan kütüphane ekranını karşılaştır",
      "2 seçimine bağlı yanlış sahne bloğunu değiştir",
      "Aynı girişi ve diğer yolları tekrar dene"
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Aynı adımlar hatayı araştırılabilir hâle getirir.",
      "Gözlenen fark hangi koşulu inceleyeceğini gösterir.",
      "Sorunu doğuran blok bulununca düzeltilebilir.",
      "Yeniden deneme hem düzeltmeyi hem diğer yolları kontrol eder."
    ]
  },
  {
    "type": "match",
    "title": "Sergi masasında kanıt",
    "prompt": "Bir projeyi iyileştirme notlarını işlevleriyle eşleştir.",
    "items": [
      "Ziyaretçi yazı bitmeden ekranın değiştiğini söyledi.",
      "Yönergeyi iki saniye yerine dört saniye gösterdim.",
      "İki sürümde de “Salonu bul” görevini verdim.",
      "İkinci sürümde öğrenci seçenekleri yardım almadan okudu."
    ],
    "targets": [
      "Değişiklik",
      "Sonuç gözlemi",
      "Kullanıcı bildirimi",
      "Karşılaştırma yöntemi"
    ],
    "keys": [
      2,
      0,
      3,
      1
    ],
    "why": [
      "Kullanıcı karşılaştığı güçlüğü anlatır.",
      "Görünme süresi üründe değiştirilen özelliktir.",
      "Aynı görev iki sürümün benzer koşullarda denenmesini sağlar.",
      "Bu kayıt düzenlemeden sonra yapılan gözlemi açıklar."
    ]
  },
  {
    "type": "group",
    "title": "Rehber için hangi kanıt?",
    "prompt": "Bu dönemki iade kutusunun yerini belirliyorsun. Kaynakları “güncel destek” ve “ek kontrol gerekir” kutularına ayır.",
    "items": [
      "Geçen dönemden kalan tarihli kroki",
      "Sorumlu öğretmenin bu dönemki yazılı yönergesi",
      "Tarihi görünmeyen bir mesajın kopyası",
      "Öğretmenle bugün yerinde görülen “İade” kutusu"
    ],
    "targets": [
      "Güncel destek",
      "Ek kontrol gerekir"
    ],
    "keys": [
      1,
      0,
      1,
      0
    ],
    "why": [
      "Geçen dönemki bilgi değişmiş olabilir.",
      "Güncel ve görevli kişiden alınmış açıklama doğrudan destek sunar.",
      "Tarih ve ilk kaynak görünmediği için doğrulama gerekir.",
      "Yerinde gözlem diğer bilgiyi ayrı bir yoldan kontrol eder."
    ]
  },
  {
    "type": "order",
    "title": "Rehberin son denemesi",
    "prompt": "Bir yön krokisinin işe yarayıp yaramadığını inceleyeceksin. İlk sürümden karşılaştırmaya doğru adımları sırala.",
    "items": [
      "İlk krokide “İade kutusunu bul” görevini ver",
      "Gönüllünün hangi kapıda kararsız kaldığını kaydet",
      "Krokiye o kapıyı ayırt ettirecek bir işaret ekle",
      "Aynı görevi yeni krokiyle denetip sonuçları karşılaştır"
    ],
    "targets": [],
    "keys": [
      0,
      1,
      2,
      3
    ],
    "why": [
      "Başlangıç ürünüyle yapılan deneme karşılaştırma noktası verir.",
      "Gözlem, hangi ayrıntının iyileştirileceğini gösterir.",
      "Değişiklik gözlenen sorunu hedefler.",
      "Aynı görev değişikliğin etkisini incelemeye elverişlidir."
    ]
  }
];
