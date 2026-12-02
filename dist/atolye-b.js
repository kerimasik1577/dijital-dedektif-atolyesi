const workB = [
  {
    "hook": "Bilim kulübü hazırladığı yıldız haritasını ağ yazıcısından çıkarabiliyor. Aynı tablette gökyüzü sitesini açmayı deneyince hata görüyor. İki sonucu aynı ağ çiziminde açıklaman isteniyor.",
    "predict": "Bir yazdırma işi ile uzaktaki bir web sitesine gönderilen istek hangi noktaya kadar aynı yolu kullanabilir? Çizerek tahmin et.",
    "model": "Ece tabletten kablosuz erişim noktasına bir ok çizdi. Erişim noktasını anahtara, anahtarı da yazıcıya bağladı. Böylece kâğıda basılan yıldız haritasının yolu tamamlandı. Web sitesine giden yolu ise anahtardan yönlendiriciye ve oradan dış ağa uzattı. Dış ağ bağlantısını silince ilk yol çizimde hâlâ duruyordu. Ece bunun yazdırmanın neden mümkün olabileceğini gösterdiğini, fakat dışarıdaki arızanın tam yerini söylemediğini belirtti.",
    "evidence": [
      [
        "Yazıcı fişi",
        "10.05’te “Yıldız Haritası” başlıklı sayfa yazıcıdan çıktı."
      ],
      [
        "Tablet notu",
        "10.06’da sınıfın yerel paylaşımındaki çizim açıldı, dışarıdaki gökyüzü sayfası açılmadı."
      ],
      [
        "Bağlantı listesi",
        "Tablet kablosuz erişim noktasına bağlı. Erişim noktası, yazıcı ve yönlendirici anahtara ayrı kablolarla bağlı."
      ]
    ],
    "labels": [
      "Kablosuz katılım",
      "Yerel bağlantı",
      "Ağlar arası iletim"
    ],
    "sort": [
      [
        "Tablet ile erişim noktası arasındaki yol",
        0,
        "Tablet bu adımda radyo sinyaliyle yerel ağa katılır."
      ],
      [
        "Anahtarın yazıcıya gönderdiği çizim",
        1,
        "İki uç aynı okul ağındadır."
      ],
      [
        "Okuldan dışarıdaki gözlemevinin sunucusuna giden istek",
        2,
        "Bu yol yerel ağın sınırını geçer."
      ]
    ],
    "challenge": "Kütüphanede iki masaüstü bilgisayar, bir erişim noktası, bir tablet ve bir ağ yazıcısı var. Kâğıda bunlar için bağlantı planı çiz. Bir öğrencinin tabletten yazdırdığı yolu maviyle, dışarıdaki bir siteye bağlandığı yolu kesikli çizgiyle göster. Bir bağlantı kesildiğinde hangi işin süreceğini kısa bir notla açıkla.",
    "peer": "Arkadaşın bir çizgiyi kâğıtla kapatsın. Sen geriye kalan çizgileri izleyerek hangi iki cihazın haberleşebileceğini göster. Yanıtınız farklıysa çizginin nereye bağlandığını belirginleştirip yeniden dene.",
    "exemplar": "Tablet → erişim noktası → anahtar → yazıcı yolu yereldir. Siteye giden yol anahtardan yönlendiriciye ayrılır. Yazıcı kablosu ayrılırsa site açılabilir, yazıcıya giden yol tamamlanamaz.",
    "teacher": "“İnternet yoksa ağ da yoktur” diyen öğrenciye yalnız yazıcı fişini ve yerel paylaşım notunu verin. Başlamakta zorlanana cihaz etiketlerini verip iki ucu birleştirmesini isteyin. İlerleyen öğrenciler aynı belirti için çizimden çıkarılamayacak bir bilgiyi belirlesin."
  },
  {
    "hook": "Okulda hareketli bir sergi kuruluyor. Öğretmen odasındaki bilgisayar sabit, tablet sergi standları arasında dolaşıyor, sunucu ise duyuruları kulaklıkla dinliyor. Kulüp her bağlantının neden seçildiğini bilmek istiyor.",
    "predict": "Aynı odada bulunmalarına rağmen üç cihaz için farklı bağlantı yolları seçmek neden mantıklı olabilir?",
    "model": "Deniz önce “Neyi neye bağlayacağım?” diye sordu. Sabit bilgisayarı yakındaki ağ prizine Ethernet kablosuyla bağlayan bir çizgi çizdi. Hareket eden tablet için erişim noktasını seçti ve kapsama sınırına bir not koydu. Kulaklık yalnız yanındaki tabletin sesini alacağı için bu ikisini Bluetooth ile eşleştirdi. Üç seçim de aynı binada yapıldı; binanın büyüklüğü tek başına bağlantı yolunu belirlemedi.",
    "evidence": [
      [
        "Yerleşim krokisi",
        "Sabit bilgisayar ile ağ prizi yan yana. Sergi standları salonun iki ucunda."
      ],
      [
        "Görevli notu",
        "Tablet standlar arasında taşınacak ve okulun ortak dosyalarını gösterecek."
      ],
      [
        "Kulaklık etiketi",
        "Kulaklık, Bluetooth ile yakındaki tabletten ses alabiliyor."
      ]
    ],
    "labels": [
      "Ethernet",
      "Wi-Fi",
      "Bluetooth"
    ],
    "sort": [
      [
        "Sabit bilgisayarla duvardaki ağ prizi arasına kablo döşeniyor.",
        0,
        "Kablolu ağ prizi için Ethernet bağlantısı kullanılır."
      ],
      [
        "Tablet bir standdan diğerine geçerken okul ağına bağlı kalıyor.",
        1,
        "Kapsama alanındaki cihaz Wi-Fi ile hareket edebilir."
      ],
      [
        "Öğrenci tableti yanındaki kablosuz kulaklığa eşliyor.",
        2,
        "Bu örnekte kısa mesafede ses aktarımı yapılıyor."
      ]
    ],
    "challenge": "İki odalı bir okul radyosu için bir bağlantı planı çiz. Yan yana duran kayıt bilgisayarı ile priz, gezen bir tablet ve tabletle kullanılacak kulaklık için ayrı yollar seç. Odanın bir köşesinde Wi-Fi zayıfsa dersin akışını sürdürecek bir yerleşim öner.",
    "peer": "Arkadaşın cihazlardan birinin yerini değiştirsin. Seçimin hâlâ işe yarıyor mu, hareket ve erişim açısından açıklayın. Planında en az bir mesafe veya kapsama notunu düzelt.",
    "exemplar": "Kayıt bilgisayarı kabloyla prize bağlanır. Tablet Wi-Fi kullanır ve dosyaları göstermek için kapsamanın iyi olduğu standa döner. Bluetooth kulaklık tabletle aynı istasyonda kalır.",
    "teacher": "“Kablosuzsa hepsi Wi-Fi” diyen öğrenciden her çizginin ikinci ucunu söylemesini isteyin. Kablolu, okul ağına kablosuz ve yakındaki aksesuara kablosuz kartlarıyla destek verin. Genişletmede hareket gereksinimi değişince hangi kararın değişeceğini tartıştırın."
  },
  {
    "hook": "Okul şenliği dosyasını bitiren ekibe yeni bir mesaj geliyor: “Okuma buluşması 10.00’da bahçede!” Mesajın gönderilme saati yeni, içindeki programın tarihi ise görünmüyor. Sınıf yola çıkmadan önce kontrol gerekiyor.",
    "predict": "Yeni gönderilen bir mesaj hangi durumda eski bilgi taşıyabilir? Tarih dışında hangi iki ipucunu ararsın?",
    "model": "Aslı aramak istediği şeyi “bugünkü okuma buluşmasının saati ve yeri” olarak yazdı. İlk karttaki 10.00 bilgisinin geçen haftaki planı tekrarladığını gördü. Kulüp öğretmeninin bugünkü notunda 10.30 ve kütüphane yazıyordu. Kütüphane görevlisi de 10.30 için okuma masalarını hazırladığını kendi gözlemiyle bildirmişti. Aslı duyuruda iki kaydı adlandırdı; aynı mesajı paylaşan arkadaşlarını yeni birer kanıt olarak saymadı.",
    "evidence": [
      [
        "Sınıf grubu · bugün 09.15",
        "Eski programın fotoğrafı yeniden gönderildi. Fotoğrafta “10.00, bahçe” yazıyor. Altında geçen haftanın tarihi var."
      ],
      [
        "Kulüp öğretmeni · bugün 09.05",
        "Okuma buluşmasını bugün 10.30’da kütüphanede yapacağız."
      ],
      [
        "Kütüphane görevlisi · bugün 09.20",
        "Bugünkü 10.30 okuma buluşması için masaları kütüphaneye yerleştirdim."
      ]
    ],
    "labels": [
      "Eski kaydın kopyası",
      "Güncel ilk duyuru",
      "Ayrı gözlem"
    ],
    "sort": [
      [
        "Sınıf grubuna tekrar konan geçen haftanın planı",
        0,
        "Bugün paylaşılsa da bilgi eski programdan geliyor."
      ],
      [
        "Kulüp öğretmeninin yeni saat ve yeri açıklaması",
        1,
        "Öğretmen değişikliği doğrudan duyuruyor."
      ],
      [
        "Görevlinin kendi hazırlığını anlatan notu",
        2,
        "Bu bilgi aynı mesajın tekrarı yerine yapılan hazırlığa dayanıyor."
      ]
    ],
    "challenge": "Şenlik görevindeki kaynak kontrolünü okuma buluşmasına uygula. Üç kaydı tarih, ilk kaynak ve kanıt gücüyle bir tabloda karşılaştır. İki cümlelik sınıf duyuruna doğru saat ve yeri, iki dayanağı ve gerekirse soracağın kişiyi ekle.",
    "peer": "Eşin kaynak adlarını kapatıp duyurunu okusun. Hangi iki kayda dayandığını metinden bulabiliyor mu? “Herkes öyle dedi” gibi belirsiz bir söz varsa yerine kaydı tanımlayan ayrıntıyı yaz.",
    "exemplar": "Bugünkü okuma buluşması 10.30’da kütüphanede. Kulüp öğretmeninin yeni duyurusu ile görevlinin kütüphanedeki 10.30 hazırlığı uyuşuyor. Bahçe fotoğrafı önceki haftaya ait.",
    "teacher": "Öğrenciler paylaşım sırasını bilgi tazeliğiyle karıştırırsa mesaj saati ile belge tarihini iki ayrı renkle işaretletin. Destek için öğrenciler önce yalnız yer adlarını eşleştirsin. İlerleyenlere, güncel iki kayıt çelişse hangi soruyu kime yönelteceklerini sorun."
  },
  {
    "hook": "Kulüp panosunda adı yazılmayan bir öğrenci çizimi, yalnızca yeşil renkle belirtilen toplantı saati ve kırıcı bir yorum var. Editör ekibi bülteni yayına hazırlıyor.",
    "predict": "Çizimi yapan kişi, afişi okumakta zorlanan kişi ve yorumu alan kişi bu taslakta ayrı ayrı neyi değiştirmek isteyebilir?",
    "model": "Bora çizimi kullanabilmek için arkadaşına nerede yayımlanacağını anlatarak izin sordu. Arkadaşı kabul edince katkısını istediği biçimde belirtti. Toplantı bilgisini yeşil kutudan çıkarıp metne “Perşembe, 13.00, kulüp odası” diye ekledi. “Bu ne kötü afiş!” yerine “Başlıkla saat arasına boşluk ekleyebilir miyiz?” önerisini yazdı. Son taslağı afiş görseli kapalıyken okuyarak bilgilerin bulunabildiğini denedi.",
    "evidence": [
      [
        "Çizim notu",
        "Arkadaşımız bu resmi defterinde çizmiş. Bülten için henüz kullanma izni sorulmamış."
      ],
      [
        "Afiş taslağı",
        "Gün ve saat yalnız görselin altındaki yeşil balonda bulunuyor."
      ],
      [
        "Yorum taslağı",
        "“Sen afiş hazırlamayı hiç bilmiyorsun” cümlesi öneri kutusuna bırakılmış."
      ]
    ],
    "labels": [
      "İzin ve emek",
      "Erişilebilir duyuru",
      "Saygılı iletişim"
    ],
    "sort": [
      [
        "Çizim sahibine kullanım yerini açıklayıp kararını sormak",
        0,
        "Eseri üreten kişi, çiziminin paylaşılması konusunda söz sahibidir."
      ],
      [
        "Yeşil balondaki gün ve saati düz metinle de vermek",
        1,
        "Bilginin anlaşılması tek bir görsel özelliğe bağlı kalmaz."
      ],
      [
        "Kişiyi hedef alan ifadeyi yapılabilir öneriye dönüştürmek",
        2,
        "Öneri kişinin değerini yargılamadan ürünü geliştirmeye yardım eder."
      ]
    ],
    "challenge": "Okul korosu için üç bölümlü bir dijital duyuru tasarla. Bir çizimi nasıl izinle kullanacağını veya kendi görselini nasıl üreteceğini yaz. Prova yerini görsele ek olarak düz metinde belirt. Editöre iletilecek bir yorum örneği ekle.",
    "peer": "Görseli kapatan arkadaşın prova yerini söylesin. Sonra yorumunu okuyup hangi değişikliği yapabileceğini açıklasın. Arkadaşının takıldığı ayrıntıyı taslakta değiştir ve katkıyı belirt.",
    "exemplar": "“Koro provası salı 12.30’da müzik odasında.” Yanında kendi çizdiğim bir nota var. Arkadaşımın metin boyutunu artırma önerisini uyguladım. Çizimi kendim yaptığım için başkasından kullanım izni almam gerekmiyor.",
    "teacher": "Kaynak göstermeyi izinle aynı sayan öğrencilerden iki ayrı soru yazmalarını isteyin: “Kim yaptı?” ve “Nasıl kullanabilirim?” Destek için örnek cümle başlangıçları verin. Genişletmede renk ayrımı yapılamadığında da anlamlı bir program tablosu hazırlatın."
  },
  {
    "hook": "Kurgusal Doğa Kulübü gezi programı hazırlıyor. Liste herkese açık, gezi saatini herkes değiştirebiliyor ve tek kopya sınıf bilgisayarında. Bu üç soruna üç ayrı çare gerekiyor.",
    "predict": "Bir dosyanın güvenli olması için içindekileri saklamak dışında başka neleri düşünmelisin?",
    "model": "Selin ilk olarak gezi tarihini sınıfın görmesi ile öğrenci iletişim bilgilerinin görülmesini birbirinden ayırdı. Herkese açık programdan gereksiz kişisel alanları çıkardı. Saati yanlışlıkla değiştirmeyi önlemek için öğrencilerin okuyabildiği, öğretmenin düzenleyebildiği bir plan çizdi. Program yanlışlıkla silinirse öğretmenin güvenli yedeği kullanabileceğini ekledi. Her önlemin farklı bir sorunu çözdüğünü kontrol etti.",
    "evidence": [
      [
        "Paylaşım kartı",
        "Duyuruya eklenmiş kurgusal bir telefon listesi herkese açık görünüyor."
      ],
      [
        "Değişiklik kartı",
        "Sınıfta gezi saati 09.00 olarak belirlendi. Ortak dosyada kaynağı belirsiz biçimde 11.00 yazılmış."
      ],
      [
        "Silinme kartı",
        "Sınıf bilgisayarındaki program dosyasına bugün ulaşılamıyor. Öğretmende güvenli bir yedek var."
      ]
    ],
    "labels": [
      "Gizlilik",
      "Bütünlük",
      "Gerektiğinde erişim"
    ],
    "sort": [
      [
        "Gereksiz telefon alanını herkese açık programdan çıkarmak",
        0,
        "Özel bilginin yetkisiz kişilerce görülmesini önler."
      ],
      [
        "Gezi saatini değiştirme yetkisini görevlilerle sınırlamak",
        1,
        "Bilginin doğru ve güvenilir kalmasına yardım eder."
      ],
      [
        "Silinen programı güvenli yedekten geri getirmek",
        2,
        "Gerektiğinde bilgiye yeniden ulaşılmasını sağlar."
      ]
    ],
    "challenge": "Satranç kulübü için bir turnuva duyurusu ve ayrı bir görevli çizelgesi çiz. Gerçek ad, telefon veya parola kullanma. Her dosyayı kim okuyabilir, kim değiştirebilir ve bir dosya kaybolursa nasıl geri alınır? Bir karar tablosuyla göster.",
    "peer": "Eşin sana “Bir ziyaretçi saatleri değiştirirse?” ve “Çizelge kaybolursa?” sorularını sorsun. Planından iki çözümü göster. Plan çözmüyorsa bir yetkiyi veya yedek adımını değiştir.",
    "exemplar": "Genel duyuruda tur ve saat vardır. Sınıf okuyabilir, görevli öğretmen düzenler. Görevli çizelgesi sınırlı kişilerle paylaşılır. Öğretmenin güvenli yedeği çizelge silinirse geri yüklenir.",
    "teacher": "Her soruna parola önerilirse hangi olayın dosyanın silinmesiyle ilgili olduğunu işaretletin. Görmek, değiştirmek ve geri getirmek fiillerini başlangıç kartları yapın. Gelişmiş görevde okuyucunun tamamına düzenleme yetkisi vermenin sonucunu tartıştırın."
  },
  {
    "hook": "Müzede üç dijital yardımcı tanıtılıyor. Biri kuş resmini adlandırıyor, biri ziyaretçinin konuşmasını yazıyor, biri de yazılı açıklamayı başka dile çeviriyor. Etiketler karışmış ve girişteki mekanik zamanlayıcı da listeye eklenmiş.",
    "predict": "Uygulamanın adına bakmadan yaptığı işi hangi iki bilgiyle tahmin edebilirsin?",
    "model": "İlay önce “ses → yazı” örneğini seçti. Konuşanın sesini girdi kutusuna, ekrandaki sözcükleri çıktı kutusuna yazdı. “Yazı → başka dilde yazı” örneğinde ses alınmadığı için iki işi ayırdı. Göçmen kuş fotoğrafından tür tahmin eden aracı görüntü işleyen gruba koydu. Süresi dolunca çalan zamanlayıcı için ise örneklerden öğrendiğine ilişkin bir kanıt bulamadı.",
    "evidence": [
      [
        "Müze etiketi A",
        "Ziyaretçi bir kuş fotoğrafı seçti, ekranda “saksağan olabilir” tahmini belirdi."
      ],
      [
        "Müze etiketi B",
        "Görevli Türkçe bir cümle söyledi, aynı cümle Türkçe yazı olarak ekrana geldi."
      ],
      [
        "Müze etiketi C",
        "Görevli Türkçe bir metin girdi, ekranda Fransızca bir metin belirdi."
      ]
    ],
    "labels": [
      "Görüntüden tahmin",
      "Konuşmayı yazıya çevirme",
      "Diller arası çeviri"
    ],
    "sort": [
      [
        "Bir canlı fotoğrafından hangi hayvan olabileceğini söylemek",
        0,
        "Girdi görüntü, çıktı tahmin edilen türdür."
      ],
      [
        "Öğretmenin sesini aynı dilde altyazıya dönüştürmek",
        1,
        "Konuşmanın içeriği dil değişmeden yazıya geçer."
      ],
      [
        "İspanyolca açıklamayı Türkçe metin olarak sunmak",
        2,
        "Görev bir dildeki anlamı başka dile taşımaktır."
      ]
    ],
    "challenge": "Bilim sergisi için bir ziyaretçi yardımcısı öner. Yalnız bir görev seç veya iki görevi sıraya koy. Her adım için girdi, işlem ve çıktıyı göster. Ses, resim veya metni kişisel veri kullanmadan kendin kâğıtta temsil et.",
    "peer": "Arkadaşın aracın adını görmesin. Yalnızca çizdiğin kutulara bakarak görevin ne olduğunu söylesin. İki adım varsa birinci adımın çıktısının ikinciye nasıl girdi olduğunu açıklasın. Aradaki kopukluğu gider.",
    "exemplar": "Yabancı dildeki bir konuşma önce o dilde yazıya çevrilir. İkinci adımda bu yazı Türkçeye çevrilir. Ses ilk girdidir. İlk çıktı olan yazı, ikinci işlemin girdisi olur.",
    "teacher": "“Ekranı olan her araç yapay zekâdır” diyenlerden zamanlayıcının çalışma kuralını yazmalarını isteyin. Destek için girdi ve çıktıyı iki renkli kartla gösterin. Genişletmede sesli bir çeviri aracı için birden çok olası işlem zinciri çizdirin."
  },
  {
    "hook": "Yaprak kartlarını ayıran iki dedektif ilk dört kartta aynı tahminleri yapıyor. Biri yalnız renge, öbürü yalnız uç biçimine bakıyor. Kimin hedefi daha iyi öğrendiğini belirlemek için yeni kartlar gerekiyor.",
    "predict": "İki kural da ilk dört örnekte doğruysa bu kuralları birbirinden ayırmak için nasıl bir kart çizersin?",
    "model": "Öğretmen ilk turda iki yeşil sivri uçlu, iki sarı yuvarlak uçlu kart gösterdi. Renge bakan kural yeşile “sivri”, sarıya “yuvarlak” dedi. Biçime bakan kural doğrudan yaprak ucunu inceledi. Yeni yeşil yuvarlak uçlu kartta iki kural ilk kez farklı tahmin verdi. Hedef uç biçimini bulmak olduğundan bu kartta biçim kuralı doğruydu. Öğrenciler sonucu yeni bir sarı sivri uçlu kartla tekrar sınadı.",
    "evidence": [
      [
        "İlk tur kaydı",
        "Dört örnekte yeşiller sivri uçlu, sarılar yuvarlak uçlu olarak etiketlenmiş."
      ],
      [
        "Gizli test kartı",
        "Yeni yaprak yeşil ve yuvarlak uçlu çizilmiş. Doğru etiket yuvarlak uçlu."
      ],
      [
        "Deneme notu",
        "Renk kuralı gizli kartta sivri dedi. Biçim kuralı yuvarlak dedi."
      ]
    ],
    "labels": [
      "Öğrenme örneği",
      "Yeni test girdisi",
      "Model tahmini"
    ],
    "sort": [
      [
        "Kuralları belirlerken gösterilen ve etiketi bilinen yaprak",
        0,
        "Yöntem kurmak için bu örneğin özellikleri ve etiketi kullanılır."
      ],
      [
        "Kurallar yazıldıktan sonra ilk kez gösterilen çizim",
        1,
        "Bu girdi, öğrenme aşamasında görülmemiş bir örnektir."
      ],
      [
        "Kuralın bu çizim için ürettiği “sivri” cevabı",
        2,
        "Bu, doğruluğu gerçek etiketle karşılaştırılacak sonuçtur."
      ]
    ],
    "challenge": "Oyuncakları “tekerlekli” ve “tekerleksiz” diye ayıran bir kâğıt modeli kur. İlk dört çizimde renk ile tekerleklerin hep birlikte değişmesini sağla. Sonra iki özelliği birbirinden ayıran iki yeni kart tasarla. İki kuralın doğrularını ayrı ayrı say.",
    "peer": "Eşin test kartlarının etiketlerini saklasın ve sen tahmin yaparken kartları karıştırsın. İki kural hâlâ aynı sonucu veriyorsa onları ayırt edecek yeni bir kart ekleyin. Sonuç tablosunu düzeltin.",
    "exemplar": "İlk dört kartımda kırmızılar tekerlekli, maviler tekerleksizdi. Yeni mavi kamyonda renk kuralı yanıldı. Yeni kırmızı oyuncak ayıda da yanıldı. Tekerlek varlığına bakan kural iki testte de doğru sonuç verdi.",
    "teacher": "“İlk dört kartı bildi, kesin öğrendi” çıkarımını yeni kartla sınatın. Destek için renge ve şekle bakma görevlerini iki öğrenciye ayrı verin. Genişletmede etiketi yanlış olan bir öğrenme kartının yorumu nasıl etkileyebileceğini tartıştırın."
  },
  {
    "hook": "Sınıf kütüphanesindeki öneri aracı üç farklı öğrenciye aynı macera kitabını öneriyor. Öğrencilerden biri kısa şiir, biri doğa gözlemi, diğeri macera okumak istiyor. Önerilerin hangi okuyucuya uyduğunu incelemek gerekiyor.",
    "predict": "Üç önerinin aynı çıkması tek başına haksızlık kanıtı mıdır? Hangi ek bilgiye ihtiyaç duyarsın?",
    "model": "Elif önce öneriler ile okurların kendi açıkladığı istekleri yan yana yazdı. Macera isteyen için eşleşme gördü, şiir ve doğa isteyenler için bulamadı. Aracın hangi kitaplarla örnek gördüğünü sormayı önerdi; bunu bilmeden kesin neden söylemedi. Aracın okulda bulunduğunu söylediği bir kitabı katalogda bulamayınca görevliye sorulmak üzere işaretledi. Son seçimde öğrenciye başka türlere bakma ve öneriyi reddetme seçeneği ekledi.",
    "evidence": [
      [
        "İstek kartları",
        "Ekin macera, Işıl kısa şiir, Tuna doğa gözlemi kitabı arıyor. İsimler kurgusaldır."
      ],
      [
        "Öneri günlüğü",
        "Araç aynı gün üçüne de “Orman Geçidi” adlı macera kitabını önerdi."
      ],
      [
        "Okul kataloğu",
        "Orman Geçidi (macera), Bir Avuç Dize (şiir) ve Kuş Defteri (doğa) kayıtlı. Araç ayrıca “Mor Bulut” adının da listede olduğunu ileri sürdü."
      ]
    ],
    "labels": [
      "Gözlenen sonuç",
      "Olası açıklama",
      "Doğrulama adımı"
    ],
    "sort": [
      [
        "Üç ayrı isteğe aynı kitap önerildi.",
        0,
        "Bu bilgi doğrudan öneri günlüğünde görülebilir."
      ],
      [
        "Örnekler daha çok macera kitaplarından oluşmuş olabilir.",
        1,
        "Bu henüz sınanması gereken bir varsayımdır."
      ],
      [
        "Mor Bulut adını katalog ve görevliyle karşılaştırmak",
        2,
        "Bu işlem bir iddianın doğru olup olmadığını araştırır."
      ]
    ],
    "challenge": "Bir müzik kulübü için öneri ekranı çiz. Üç kurgusal öğrenci sırasıyla sakin, hareketli ve sözsüz müzik istiyor. Araç hepsine aynı hareketli şarkıyı öneriyor. İstekleri karşılayan bir düzenleme ve kullanıcının son seçimi yapacağı bir yol tasarla.",
    "peer": "Eşin istek kartlarından birini seçsin. Ekranından başka bir seçeneğe ulaşabiliyor mu? Bir iddiayı kanıt gibi yazdıysan yanına “olabilir” ekle ve onu test etmek için bir soru yaz.",
    "exemplar": "Hareketli şarkı yalnız ikinci isteğe açıkça uyuyor. Diğerleri için tür ve tempo etiketleriyle seçenek sunarım. “Kayıtlar tek tür ağırlıklı olabilir” varsayımını kulübün örnek listesine bakarak kontrol ederim.",
    "teacher": "Tek bir başarısız örneği bütün sistem hakkında kesin yargıya çevirmeden önce öğrencilerin gözlem ve tahmini ayrı yazmalarını sağlayın. Destek için eşleşiyor/eşleşmiyor etiketleri verin. Genişletmede aynı öğrenciye tercih değiştiğinde nasıl yeni seçenek sunulacağını tartıştırın."
  },
  {
    "hook": "Kulüp, davet afişinin ilk taslağını bir yapay zekâ aracından almayı düşünüyor. İstek taslağı tüm öğrencilerin telefon listesini istiyor. Üretilmiş örnek afişte ise yanlış yer bilgisi ve kaynağı belirsiz bir resim var.",
    "predict": "Daveti hazırlamak için gerçekten gereken üç bilgi nedir? Yanlışlıkla eklenebilecek hangi bilgileri çıkarmalısın?",
    "model": "Mert davetin amacı, etkinlik saati ve yerini kurgusal bir istek kartına yazdı. Telefon listesini çıkardı; genel davet yazmak için kişileri tanımlamak gerekmiyordu. Örnek çıktının “bahçe” dediğini, kulüp defterinin ise “müzik odası” yazdığını gördü ve duyuruyu düzeltti. Kaynağı belirsiz müzisyen fotoğrafı yerine kendi çizdiği nota simgesini koydu. Altına metin taslağı için araçtan örnek aldığını ve son kontrolü kendisinin yaptığını ekledi.",
    "evidence": [
      [
        "Örnek istek",
        "“Sınıfın ad ve telefon listesinden faydalanarak hepimize konser daveti yaz.”"
      ],
      [
        "Kurgusal kulüp defteri",
        "Küçük konser çarşamba günü 14.30’da müzik odasında başlayacak."
      ],
      [
        "Örnek çıktı",
        "“Çarşamba 14.30’da bahçede buluşalım.” Taslağın yanında sahibinin adı ve kullanım izni belirtilmemiş bir fotoğraf var."
      ]
    ],
    "labels": [
      "Gizlilik kontrolü",
      "Doğruluk kontrolü",
      "Emek ve izin kontrolü"
    ],
    "sort": [
      [
        "İstekteki telefon listesini çıkarmak",
        0,
        "Genel davet için kişisel numaralara ihtiyaç yoktur."
      ],
      [
        "Çıktıdaki bahçe bilgisini kayıt defteriyle karşılaştırmak",
        1,
        "Yer bilgisi güvenilir kayıtla doğrulanmalıdır."
      ],
      [
        "Fotoğrafın kullanım koşulunu araştırmak veya kendi çizimini kullanmak",
        2,
        "Görselin nasıl kullanılabileceği içerik sahibinin haklarıyla ilgilidir."
      ]
    ],
    "challenge": "Kâğıt üzerinde bir kukla gösterisi için güvenli bir istek ve yayınlanabilir afiş hazırla. Kurgusal kaynak kartında “perşembe 11.00, çok amaçlı salon” yazsın. Afişinde doğru yer ve saati, kullanılabilir bir görseli ve son kontrol kaydını göster.",
    "peer": "Eşin metin, görsel ve bilgi isteğini ayrı incelesin. Gereksiz kişisel alan, kaynaktan sapma ve izinsiz görsel için birer kontrol yapsın. Düzelttiğin tek ayrıntıyı ve bu düzeltmenin kimi koruduğunu afiş altına yaz.",
    "exemplar": "İsteğim “Kurgusal kukla gösterisi için kısa davet yaz.” Afişim “Perşembe 11.00’de çok amaçlı salonda buluşalım!” diyor. Kuklayı kendim çizdim. Saat ve yeri öğretmenin kaynak kartından kontrol ettim. Öğrencilerin ad veya numarasını kullanmadım.",
    "teacher": "“Araç verdiğine göre kullanılabilir” diyen öğrenciden doğruluk ile kullanım hakkı için iki farklı kanıt göstermesini isteyin. Destek için istek ve çıktı üzerinde gereksiz alanların üstünü çizdirin. Genişletmede ilk afişin düzeltilmiş sürümünü okuyucuya nasıl duyuracaklarını sordurun."
  }
];
