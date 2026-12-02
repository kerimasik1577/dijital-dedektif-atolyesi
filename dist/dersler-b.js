const dersB = [
  {
    "title": "Bir çizim yazıcıya nasıl ulaşır?",
    "codes": [
      "BTY.5.3.1"
    ],
    "goal": "Bir ağ şeması çizip cihazların görevini iki kanıtla açıklayabilirim.",
    "cards": [
      [
        "Yerel ağ",
        "Kütüphanedeki iki bilgisayar aynı ağ yazıcısını kullanabilir. Birbirine bağlı bu cihazlar, okul binası içinde dosya veya yazdırma işi gönderir. İnternet kesilse bile yerel bağlantı çalışabilir."
      ],
      [
        "Anahtar ve erişim noktası",
        "Ağ anahtarı kablolu cihazları aynı yerel ağda buluşturur. Erişim noktası, tablet gibi kablosuz cihazların bu ağa katılmasını sağlar. Bir kutuda birkaç işlev bulunabilir."
      ],
      [
        "Ağlar arasında yol",
        "Yönlendirici, farklı ağlar arasında trafiği iletir. Evde modem ve yönlendirici aynı kutuda olabilir. Bir bileşenin görevini anlamak için görünüşünden önce hangi bağlantıları sağladığına bak."
      ]
    ],
    "task": [
      "Kâğıda tablet, erişim noktası, anahtar, yazıcı ve yönlendirici kartları çiz. Yazıcının kabloyla anahtara bağlı olduğunu varsay. “Tablet hangi ara duraklardan geçerek yazıcıya ulaşır?” sorusuna ilk tahminini yaz.",
      "Kartları yerleştir. Tablet ile erişim noktası arasına dalgalı, kablolu bağlantılara düz çizgi çiz. Kartlardaki açıklamalarla kendi yolunu karşılaştır. Yönlendiriciden dış ağa giden ayrı çizgiyi işaretle.",
      "Dış ağ çizgisini elinle kapat. Tabletin hâlâ yazıcıya ulaşabildiği bir yol göster. “Hangi kablo çıkarılırsa yazıcıya ulaşamayız?” sorunu arkadaşına sor ve yanıtını şema üzerinde sınayın."
    ],
    "criteria": [
      "Her çizginin hangi iki cihazı bağladığını gösterdim.",
      "Bir bağlantı kesilince neyin çalışacağını şemadan kanıtladım."
    ],
    "quiz": [
      [
        "Kütüphane yazıcısına yerel ağdan sayfa gönderilebiliyor ama dış siteler açılmıyor. Hangisini söyleyebiliriz?",
        [
          "Yazıcının kâğıdı bitmiştir.",
          "Yerel yol çalışıyor, dış ağa giden yol ayrıca incelenmeli.",
          "Okuldaki tüm kablolar kopmuştur."
        ],
        1,
        "Sayfanın yazıcıya ulaşması, o iki cihaz arasındaki yolun çalıştığına kanıttır."
      ],
      [
        "Bir tabletin okulun kablosuz ağına katılmasını hangi bileşen sağlar?",
        [
          "Erişim noktası",
          "Yazıcının kâğıt tepsisi",
          "Bilgisayar ekranı"
        ],
        0,
        "Erişim noktası kablosuz cihazı yerel ağa bağlar."
      ]
    ]
  },
  {
    "title": "Hangi bağlantıyı seçelim?",
    "codes": [
      "BTY.5.3.2"
    ],
    "goal": "Bir kullanım senaryosuna uygun bağlantıyı seçip ağın kapsadığı alanla bağlantı yolunu ayrı ayrı belirtebilirim.",
    "cards": [
      [
        "Kablolu bağlantı",
        "Ethernet bağlantısında veri ağ kablosundan geçer. Sabit bir masaüstü bilgisayarın yakınında ağ prizi varsa kablo uygun olabilir. Cihazı taşırken kablonun uzunluğu hareket alanını sınırlar."
      ],
      [
        "Kablosuz bağlantı",
        "Wi-Fi kullanan tablet erişim noktasının kapsadığı alanda hareket edebilir. Kalın duvarlar sinyali zayıflatabilir. Bluetooth ise yakın mesafede örneğin kulaklıkla tablet arasında bağlantı kurar."
      ],
      [
        "Ağın büyüklüğü",
        "Tek sınıftaki cihazların bağlı olduğu ağ yerel ağ örneğidir. Uzak şehirlerdeki iki okul ağını bağlayan yapı daha geniş bir alanı kapsar. Yerel ağda aynı anda hem Ethernet hem Wi-Fi kullanılabilir."
      ]
    ],
    "task": [
      "Üç kullanım kartı hazırla: masası sabit kütüphane bilgisayarı, sınıfta dolaşan tablet, tabletin yanındaki kablosuz kulaklık. Her karta gerekli hareket alanını yaz.",
      "Her karta Ethernet, Wi-Fi veya Bluetooth etiketi koy. İki cihazın nasıl bağlandığını çiz. Tabletin bir duvar arkasına taşınması gibi bir değişiklik seç ve kararını yeniden incele.",
      "İki sınıfı aynı okul ağı içine çiz, başka şehirdeki okulu dışına ekle. Bağlantı yöntemlerini bir renkle, ağın kapsadığı alanı başka renkle göster. Seçimlerinden ikisini gerekçelendir."
    ],
    "criteria": [
      "Ağ türünü ve bağlantı yöntemini ayrı etiketledim.",
      "En az iki bağlantı kararını mesafe, hareket veya mevcut araçla açıkladım."
    ],
    "quiz": [
      [
        "Okulda tablet Wi-Fi ile, yazıcı kabloyla aynı yerel ağa bağlı. Hangisi doğrudur?",
        [
          "İkisi farklı şehirlerde olmalıdır.",
          "Yalnız tablet ağdadır.",
          "Bir yerel ağ birden çok bağlantı yöntemi kullanabilir."
        ],
        2,
        "Ağın kapsadığı alan ile cihazın ağa bağlanma yolu farklı özelliklerdir."
      ],
      [
        "Sınıf içinde gezen öğrenci okul ağındaki dosyayı tabletinden açacak. Hangi yol amacına uygun?",
        [
          "Tablet için okulun Wi-Fi bağlantısı",
          "Tableti kulaklığa bağlamak",
          "Ekran parlaklığını artırmak"
        ],
        0,
        "Wi-Fi, kapsama alanındaki tabletin okul ağına kablosuz erişmesini sağlar."
      ]
    ]
  },
  {
    "title": "Şenlik haberinin izini sür",
    "codes": [
      "BTY.5.3.3"
    ],
    "goal": "Bir soruya uygun kaynak seçebilir, farklı iki kaydı karşılaştırıp sonuca nasıl ulaştığımı anlatabilirim.",
    "cards": [
      [
        "Soruyu daralt",
        "“Şenlik” diye aramak çok sayıda ilgisiz sonuç verebilir. “Robot atölyesi hangi saatte, nerede?” sorusu aramayı amaca bağlar. Tarayıcı sayfayı açar, arama motoru ise uygun sayfaları bulmana yardım eder."
      ],
      [
        "Kaydın izini sür",
        "Bir öğrencinin okul duyurusunu yeniden paylaşması bilginin kaynağını değiştirmez. Tarihe, ilk duyuruyu yazan kişiye ve metnin tamamına bak. Aynı metni aktaran iki hesap tek kayda dayanabilir."
      ],
      [
        "Kanıtı karşılaştır",
        "Saat değişikliğini bildiren öğretmenin duyurusu ile salonu hazırlayan görevlinin kendi notu farklı yollardan bilgi verir. İkisi uyuşursa kararını gerekçelendirebilirsin. Çelişirse yeni bilgiyi kimin doğrulayabileceğini sor."
      ]
    ],
    "task": [
      "Ana sayfadaki şenlik dosyasında “Tarih sırası”, “Mesajın izi” ve “Eksik afiş” görevlerini aç. Haber için bir araştırma sorusu ve onu buldurabilecek üç anahtar kelime yaz.",
      "“Robot atölyesi” görevindeki dört ipucunu oku. Kâğıdında her biri için “Kim yazdı, ne zaman, neye dayanıyor?” sorularını yanıtla. Kopya olan iki kaydı bir çizgiyle birleştir.",
      "Görevde kararını kontrol et. Sınıf arkadaşına iki cümlelik duyuru yaz. Birinci cümlede saat ve yer, ikincide kararına dayanak olan iki kayıt olsun. Hangi kartın seni en kısa yoldan doğru bilgiye ulaştırdığını açıkla."
    ],
    "criteria": [
      "İki kaydın birbirinden ayrı bilgi verdiğini gösterdim.",
      "Paylaşacağım mesajda güncel saat, yer ve dayanak var."
    ],
    "quiz": [
      [
        "Okulun dün yayımladığı duyuruyu üç grup bugün aynen paylaştı. Kaç ayrı ilk kayıt var?",
        [
          "Üç",
          "Bir",
          "Dört"
        ],
        1,
        "Paylaşımlar üç ayrı grupta görünse de aynı duyurudan alınmıştır."
      ],
      [
        "“Etkinlik iptal” yazan bir fotoğraf geldi. En yararlı sonraki adım hangisi?",
        [
          "Yazıyı büyütüp yeniden paylaşmak",
          "Beğeni sayısını saymak",
          "Tarihli, tam duyuruyu bulup hangi etkinliği anlattığını okumak"
        ],
        2,
        "Tam duyuru kapsamı, tarihi ise hangi gün için geçerli olduğunu gösterir."
      ]
    ]
  },
  {
    "title": "Sınıf bülteninin editörü",
    "codes": [
      "BTY.5.4.1"
    ],
    "goal": "Bir dijital paylaşımı izin, emek, saygı ve erişilebilirlik bakımından düzenleyebilirim.",
    "cards": [
      [
        "İzin ve emek",
        "Bir sınıf arkadaşının çizimi internette görünse bile onu bültene eklemeden önce kullanma iznini kontrol et. Çizimi kimin yaptığını belirtmek ve kullanım koşuluna uymak ayrı sorumluluklardır."
      ],
      [
        "Saygılı iletişim",
        "“Hiçbir şey bilmiyorsun!” cümlesi kişiyi hedef alır. “Afişte tarih göremedim, birlikte ekleyebilir miyiz?” cümlesi ise düzenlenebilir bir özelliğe işaret eder. Yazarken karşı tarafın nasıl okuyacağını düşün."
      ],
      [
        "Erişilebilir duyuru",
        "Etkinliğin saatini yalnızca afiş görseline yazarsan bazı okuyucular bilgiyi kaçırabilir. Aynı saat ve yeri metin olarak da sun. Bir kararı yalnız kırmızı veya yeşille anlatmak yerine sözcük ekle."
      ]
    ],
    "task": [
      "Bülten taslağın şu olsun: “Duru’nun çizimini aldık. Kırmızıya dikkat!” Altında yalnız resim olarak saat bulunuyor. Taslağın kimleri nasıl etkileyebileceğini üç kısa notla göster.",
      "Çizim için göndereceğin izin sorusunu yaz. İzin gelmezse kendin küçük bir çizim yap. Metne “Robot buluşması, 14.00, okul salonu” bilgisini ekle ve katkı sahibini belirt.",
      "Eşinle editör ve okur rolünü paylaş. Okur, resmi kapatarak saat ve yeri bulsun. Editör bir iyileştirme önerisini saygılı bir cümleyle yazsın. Son taslağa sınıf için bir paylaşım kuralı ekleyin."
    ],
    "criteria": [
      "Taslağımda izin ve emeği belirtme için ayrı adımlar var.",
      "Metin, görsel olmadan da saat ve yeri bildiriyor."
    ],
    "quiz": [
      [
        "Bir arkadaşın çizimini bültende kullanmak istiyorsun. İlk adım nedir?",
        [
          "Çizimini kullanıp kullanamayacağını sormak",
          "Kendi adını yazmak",
          "Renklerini değiştirip yayınlamak"
        ],
        0,
        "Çizimi yapan kişinin kullanım kararına saygı göstermek gerekir."
      ],
      [
        "Hangi değişiklik duyuruyu daha erişilebilir yapar?",
        [
          "Tüm bilgiyi küçük bir resme koymak",
          "Saat ve yeri okunabilir metin olarak da vermek",
          "Daha çok hareketli süs eklemek"
        ],
        1,
        "Metin, görseli göremeyen veya açamayan bir okurun da bilgiye ulaşmasını sağlar."
      ]
    ]
  },
  {
    "title": "Kurgusal kulüp hesabını koru",
    "codes": [
      "BTY.5.4.2"
    ],
    "goal": "Bir paylaşımın gizlilik, bütünlük ve erişilebilirlik risklerine karşı uygun önlemler seçebilirim.",
    "cards": [
      [
        "Gizlilik",
        "Kulüp listesine yalnız görevli kişiler erişmeli. Kurgusal bir başvuru formu telefon, adres ve en sevilen renk gibi etkinlikle ilgisiz alanlar istiyorsa hangilerinin gerçekten gerekli olduğunu sor."
      ],
      [
        "Bütünlük",
        "Takvimin doğruluğunu korumak için herkesin düzenleme yapması gerekmeyebilir. Sınıf tarihleri okuyabilir, görevli öğretmen değiştirebilir. Bir tarih değiştiğinde asıl kayıttan kontrol edilir."
      ],
      [
        "Erişilebilirlik",
        "Gerektiğinde dosyaya ulaşabilmek de güvenliğin parçasıdır. Kurgusal kulübün programını öğretmenin belirlediği güvenli yerde yedeklemesi, yanlışlıkla silinen bir dosyanın geri alınmasını sağlar."
      ]
    ],
    "task": [
      "Kâğıda kurgusal “Kitap Kulübü” için form çiz. Takma ad, kitap seçimi, ev adresi ve hesap parolası alanlarından etkinliğe uygun olanları seç. Gerçek bilgi yazmadan çıkaracağın alanları işaretle.",
      "Kulüp takvimini çiz. Öğrenci, görevli öğretmen ve dış ziyaretçi için kimlerin görebileceğini ve düzenleyebileceğini belirle. Bir öğrenciye şifresini soran mesaj geldiğinde izleyeceği güvenli adımı yaz.",
      "Üç olayı eşleştir: liste yabancıya gönderildi, saat izinsiz değişti, program silindi. Her biri için hangi özelliğin etkilendiğini, bir önlemi ve yardım isteyeceğin kişiyi dosyana ekle."
    ],
    "criteria": [
      "Gerçek kişisel bilgi kullanmadan gereksiz iki alanı çıkardım.",
      "Üç farklı risk için ayrı bir önlem ve gerekçe verdim."
    ],
    "quiz": [
      [
        "Listede sadece görevli öğretmenin görmesi gereken bilgi herkese açılmış. İlk hangi özellik etkilendi?",
        [
          "Bütünlük",
          "Gizlilik",
          "Dosya boyutu"
        ],
        1,
        "Yetkisiz kişilerin görebilmesi gizliliği etkiler."
      ],
      [
        "Yanlışlıkla silinen programı derste yeniden açabilmek için hangi önlem yararlı?",
        [
          "Tüm öğrencilere düzenleme izni vermek",
          "Parolayı afişe yazmak",
          "Güvenli bir yedek kopya tutmak"
        ],
        2,
        "Yedek kopya gerektiğinde dosyaya tekrar erişmeye yardım eder."
      ]
    ]
  },
  {
    "title": "Yapay zekâ hangi işi yapıyor?",
    "codes": [
      "BTY.5.5.1"
    ],
    "goal": "Uygulamaları kullandıkları veri ile yaptıkları işe göre gruplandırabilirim.",
    "cards": [
      [
        "Girdi ve çıktı",
        "Girdi uygulamaya verdiğin şey, çıktı ise uygulamanın ürettiği sonuçtur. Konuşmayı yazıya çeviren bir araç için girdi ses, çıktı metindir. Önce bu ikisini belirlemek görevi anlamayı kolaylaştırır."
      ],
      [
        "İşi sınıflandır",
        "Bir fotoğraftaki kuş türünü tahmin eden uygulama görüntüyü işler. Bir cümleyi başka dile çeviren sistem dili işler. Sesli bir çeviri aracında ses ve dil işlemleri birlikte yer alabilir."
      ],
      [
        "Kurala göre çalışan araç",
        "Sabit süre dolunca çalan basit bir mutfak sayacı önceden belirlenmiş kurala göre çalışır. Bir aracın elektronik olması, örneklerden öğrendiğini göstermez. Hangi işlemi nasıl yaptığını araştır."
      ]
    ],
    "task": [
      "Kuş fotoğrafını tanıyan araç, konuşmayı yazıya döken araç, çeviri aracı ve basit zamanlayıcı için dört kart hazırla. Her karta örnek girdi ve beklediğin çıktıyı yaz.",
      "Kartları görüntü, ses, dil ve sabit kural başlıklarına yerleştir. “Sesli Türkçe soruyu Almanca yazıya çevir” görevine birden fazla başlık gerektiğinde aşamalarını çiz.",
      "Günlük hayattan beşinci bir örnek ekle. Eşin örneğin adını görmeden girdi ve çıktısını okuyup hangi gruba ait olduğunu tahmin etsin. Anlaşılmayan bir etiketini düzelt."
    ],
    "criteria": [
      "Dört kartın her birinde somut bir girdi ve çıktı bulunuyor.",
      "En az bir örneği yaptığı işle açıklayarak sınıflandırdım."
    ],
    "quiz": [
      [
        "Fotoğraftan yaprak türü tahmin eden sistemin girdisi hangisi?",
        [
          "Tahmin edilen tür adı",
          "Sistemin güven puanı",
          "Yaprak fotoğrafı"
        ],
        2,
        "Fotoğraf sisteme verilir. Tahmin edilen tür, sistemin ürettiği çıktıdır."
      ],
      [
        "Hangi örnekte dil işleme görevi vardır?",
        [
          "Bir cümleyi Türkçeden Almancaya çevirme",
          "Saat dolunca zil çalma",
          "Elle ekran ışığını azaltma"
        ],
        0,
        "Çeviri, bir dildeki anlamın başka bir dilde ifade edilmesini gerektirir."
      ]
    ]
  },
  {
    "title": "Örnekten tahmine: yaprak laboratuvarı",
    "codes": [
      "BTY.5.5.1"
    ],
    "goal": "Etiketli örnek, özellik, model ve yeni örnek arasındaki ilişkiyi kâğıt üzerinde gösterebilirim.",
    "cards": [
      [
        "Etiketli örnek",
        "Bir yaprak çiziminin altına “uçlu” veya “yuvarlak uçlu” yazmak örneğe etiket verir. Öğrenen bir sistem pek çok etiketli örnekteki benzerlikleri kullanabilir. Yanlış etiketler tahmini zorlaştırır."
      ],
      [
        "Özellik",
        "Çizimleri renk, uç biçimi ve kenar şekli bakımından karşılaştırabilirsin. Uç biçimini öğrenmek isteyen bir sistem yalnız renkli örnekler görürse rengi yanlış bir ipucu olarak kullanabilir."
      ],
      [
        "Yeni örnekle deneme",
        "Bir modeli tanıdığı örneklerden farklı örneklerle sınamak gerekir. Tüm yeşil örneklerin ucu sivriyse, yeni bir yeşil ve yuvarlak uçlu yaprak renk kuralının eksikliğini gösterir."
      ]
    ],
    "task": [
      "Dört yaprak çiz: iki yeşil sivri uçlu, iki sarı yuvarlak uçlu. Altlarına uç biçimlerini yaz. Aynı dört kartı doğru ayırabilen biri renk, biri biçim kullanan iki tahmin kuralı kur.",
      "Bir arkadaşın iki yeni kart çizsin: sarı sivri uçlu ve yeşil yuvarlak uçlu. Etiketleri kapatıp iki kuralın tahminlerini ayrı sütunlara yaz. Etiketleri aç ve kaç tahminin tuttuğunu say.",
      "Hangi kuralın yeni örneklerde daha iyi çalıştığını göster. Çizimler, özellik, tahmin yöntemi ve sonuç için dört kutu çiz. Kendi yönteminin gerçek bir öğrenen sistemin basitleştirilmiş kâğıt modeli olduğunu not et."
    ],
    "criteria": [
      "Yeni iki örneği kurallarımı belirledikten sonra sınadım.",
      "Sonuçtan yola çıkarak hangi özelliğin işe yaradığını açıkladım."
    ],
    "quiz": [
      [
        "Sarı sivri uçlu yaprağı, rengine bakan kural yuvarlak uçlu saydı. Bu deneme ne gösterir?",
        [
          "Etiketler her zaman yanlıştır.",
          "Renk, uç biçimine tek başına güvenilir ipucu değildir.",
          "Tüm sarı yapraklar aynıdır."
        ],
        1,
        "Yeni örnek eski renk örüntüsünü bozduğu için kuralları ayırt etmeye yardım eder."
      ],
      [
        "Neden aynı kartlar yerine yeni kartlarla da deneme yaptık?",
        [
          "Çizim sayfasını doldurmak için",
          "Etiketlere hiç ihtiyaç kalmasın diye",
          "Tahmin yönteminin farklı örneklerde nasıl çalıştığını görmek için"
        ],
        2,
        "Bilinen örneklerde doğru sonuç almak yeni örneklerde başarıyı tek başına göstermez."
      ]
    ]
  },
  {
    "title": "Bir öneri herkese uyar mı?",
    "codes": [
      "BTY.5.5.2"
    ],
    "goal": "Bir yapay zekâ önerisinde adalet ve doğruluk sorunlarını fark ederek insan kontrolü önerebilirim.",
    "cards": [
      [
        "Örneklerin çeşitliliği",
        "Bir kitap önerme sistemi yalnız macera kitabı okuyanların seçimlerini görürse şiir sevenlere de macera önerebilir. Örneklerde hangi ilgi alanlarının eksik olduğunu sormak bu durumu fark ettirir."
      ],
      [
        "Öneriyi değerlendirme",
        "Bir öneri bir tahmindir. Kurgusal okur “kısa şiir arıyorum” dediğinde sistemin önerdiği uzun bir romanı istekle karşılaştırabiliriz. Son kararı okurun vermesi önemlidir."
      ],
      [
        "Doğrulama",
        "Bir metin aracı çok akıcı biçimde var olmayan bir kitap adı yazabilir. Adı ve yazarı okulun kitap listesiyle karşılaştır. Emin olamadığın öneriye “henüz doğrulanmadı” işareti koy."
      ]
    ],
    "task": [
      "Kurgusal kitap listen şu olsun: Ay Yolu (macera), Küçük Dizeler (şiir), Gölün Sesi (doğa). Bir öneri aracının üç okura da Ay Yolu önerdiğini varsay. Okurların istekleri sırasıyla macera, şiir ve doğa olsun.",
      "İstek, öneri, uyum ve gerekçe sütunlarıyla üç satır doldur. Aracın neden tek türü önermiş olabileceğine dair bir tahmin ve bunu kontrol etmek için soracağın bir soru yaz.",
      "Araç “Kayıp Yıldız” adlı dördüncü kitabı listede varmış gibi sunsun. Elde hangi kanıt bulunduğunu belirt. Daha adil bir seçim için okura sunacağın iki seçenek ve son kontrol adımını tasarla."
    ],
    "criteria": [
      "Önerileri üç farklı okurun amacıyla tek tek karşılaştırdım.",
      "Bir doğrulama kaynağı ve insanın karar vereceği bir adım gösterdim."
    ],
    "quiz": [
      [
        "Şiir isteyen okura her seferinde macera öneriliyor. İlk hangi soru yararlı?",
        [
          "Sistem eğitimde hangi tür kitaplardan örnek gördü?",
          "Ekranın rengi ne?",
          "Okurun adında kaç harf var?"
        ],
        0,
        "Örneklerin çeşitliliği sistemin önerilerini etkileyebilir."
      ],
      [
        "Araç bir kitabın okulda bulunduğunu söyledi ama listede kitap yok. Ne yazarsın?",
        [
          "Kesinlikle vardır.",
          "Kesinlikle hiç yayımlanmamıştır.",
          "Okulda bulunduğu henüz doğrulanmadı, görevliye soralım."
        ],
        2,
        "Listede görememek iddiayı doğrulamaz. Başka bir güvenilir kayda başvurabilirsin."
      ]
    ]
  },
  {
    "title": "Yapay zekâ için güvenli kullanım afişi",
    "codes": [
      "BTY.5.5.2"
    ],
    "goal": "Bir yapay zekâ kullanım senaryosunun yararını ve riskini karşılaştırıp güvenli bir taslak üretebilirim.",
    "cards": [
      [
        "İstekte gerekli bilgiler",
        "Bir araçtan sınıf şenliği için örnek duyuru istemek adına öğrenci adları ve ev adresleri gerekmez. “Kurgusal bir okul şenliği için iki cümlelik davet yaz” gibi bir istek kişisel ayrıntı paylaşmadan denenebilir."
      ],
      [
        "Emek ve açıklık",
        "Bir metin aracı fikir önerebilir. Afişte hangi fikri araçtan aldığını, hangi bölümleri kendinin yazdığını anlat. Kullanacağın resmin izin koşulunu da kontrol et. Bir aracın resim önermesi izin hakkında kanıt sayılmaz."
      ],
      [
        "Yayımdan önce kontrol",
        "Bir taslağı yayımlamadan önce kişisel bilgi, doğruluk ve başkalarının hakları için ayrı kontroller yap. Saat ve yer okul duyurusuyla uyuşmuyorsa düzeltilene kadar paylaşımı beklet."
      ]
    ],
    "task": [
      "Kâğıt üzerinde şu isteği düzenle: “Sınıfın isim ve telefon listesini kullanıp kişiye özel şenlik daveti yaz.” Hangi bilgilerin gereksiz olduğunu çiz ve gerçek veri içermeyen yeni istek yaz.",
      "Bir araçtan gelmiş gibi şu kurgusal taslağı incele: “Şenlik cuma saat 16.00’da bahçede.” Öğretmenin örnek kayıt kartı ise “cuma 15.00, salon” diyor. Taslağı düzelt, doğruladığın kaydı altına yaz ve kendi simgeni çiz.",
      "Afişinin altına üç kontrol kutusu ekle: bilgi doğru mu, kişisel bilgiler korunuyor mu, emeğe saygı gösterildi mi? Eşin afişi incelesin. Önerisine göre bir düzeltme yapıp nedenini yaz."
    ],
    "criteria": [
      "İstek taslağı kişisel veri istemiyor ve amacı açıklıyor.",
      "Afişin saatini, yerini ve görselin kaynağını kontrol ettim."
    ],
    "quiz": [
      [
        "Şenlik için örnek davet taslağı hazırlarken hangisi yeterlidir?",
        [
          "Ailelerin adres listesi",
          "Kurgusal etkinlik bilgisi ve istenen metin türü",
          "Öğrencilerin hesap parolaları"
        ],
        1,
        "Taslak yazmak için kişisel veriler gerekmiyor. Etkinlik ve metin amacı isteği tanımlar."
      ],
      [
        "Kayıtta saat 15.00 yazıyor, aracın taslağında 16.00. Nasıl ilerlersin?",
        [
          "Taslağı kayıtla karşılaştırıp doğru saati yazarım.",
          "Araç daha uzun yazdığı için ona inanırım.",
          "İki saati de kesinmiş gibi duyururum."
        ],
        0,
        "İlk kaydı kontrol etmek, yanlış bilginin yayılmasını önler."
      ]
    ]
  }
];
