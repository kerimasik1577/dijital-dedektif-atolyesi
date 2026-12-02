const dersC = [
  {
    "title": "Kitap rafının kuralı",
    "codes": [
      "BTY.5.6.1"
    ],
    "goal": "Bir sınıf kitaplığı probleminin girdilerini, işlemini ve çıktısını ayırabilirim.",
    "cards": [
      [
        "Problem",
        "Kitaplık görevlisi, üzerinde renk etiketi olan kitapları doğru rafa kaldırmak istiyor. Çözeceğimiz işi “Etiketi okuyup kitap için bir raf adı söyle” diye sınırlandırabiliriz."
      ],
      [
        "Girdi ve çıktı",
        "Girdi, işe başlarken bildiğin şeydir. Kırmızı etiket bir girdi, işlem sonunda elde ettiğin “Öykü rafı” ise çıktıdır."
      ],
      [
        "Kural tablosu",
        "Kural tablosunda her girdi bir sonuçla eşleşir. Kırmızı için öykü, mavi için bilim, etiketsiz kitap için “Öğretmene sor” satırı yazabilirsin."
      ]
    ],
    "task": [
      "Kırmızı, mavi ve etiketsiz üç kitap kartı hazırla. Görevlinin verdiği kararı bir cümleyle tanımla.",
      "İki sütun çiz. Sol sütuna kartlardaki bilgileri, sağ sütuna bulunacak rafı veya sorulacak kişiyi yaz.",
      "Kartları karıştırıp bir arkadaşına ver. Arkadaşın yalnız tablodan yararlanarak her kart için sonucu bulsun. Belirsiz bulduğu satırı düzelt."
    ],
    "criteria": [
      "Her kart için bir sonuç ürettim.",
      "Kuralı bilmeyen bir arkadaşım tablomla karar verebildi."
    ],
    "quiz": [
      [
        "Kitabın hangi rafa gideceğini bulan sistemin girdisi hangisidir?",
        [
          "Bulunan raf adı",
          "Kitabın renk etiketi",
          "Görevin bitiş saati"
        ],
        1,
        "Sistem kararı etikete bakarak verir. Raf adı bu kararın çıktısıdır."
      ],
      [
        "Etiketi düşen kitap için hangi kural işe yarar?",
        [
          "Her seferinde rastgele raf seç",
          "Tabloyu sil",
          "Kitabı ayırıp görevliye sor"
        ],
        2,
        "Bilinmeyen girdi için açık bir yol tanımlamak yanlış rafa yerleştirmeyi önler."
      ]
    ]
  },
  {
    "title": "Haritada robotu yürüt",
    "codes": [
      "BTY.5.6.1"
    ],
    "goal": "Başlangıcı ve yönü belli bir robot için sıralı komutlar yazabilirim.",
    "cards": [
      [
        "Algoritma",
        "Algoritma bir amaca ulaşmak için izlenen sonlu adımlardır. “Hazineyi bul” bir hedeftir. “Bir kare ilerle, sağa dön, bir kare ilerle” robota uygulanabilir bir yol verir."
      ],
      [
        "Yön",
        "İlerle komutu robotun baktığı yöne bağlıdır. Sağa bakan bir robot ilerleyince komşu sağ kareye gider. Sağa dönünce yeri aynı kalır, yüzü aşağıya bakar."
      ],
      [
        "Sıra",
        "Robot komutları yazıldığı sırada uygular. Önce dönüp sonra ilerlemek, aynı komutları ters sırada vermekten farklı bir kareye götürebilir."
      ]
    ],
    "task": [
      "Dört satır ve dört sütunlu bir harita çiz. Robotu sol üst köşeye sağa bakacak biçimde koy. Hedefi ikinci satırın üçüncü karesinde işaretle.",
      "Yalnız “bir kare ilerle”, “sağa dön” ve “sola dön” komutlarıyla bir yol yaz. Bir arkadaşın kalemini robot gibi hareket ettirsin.",
      "Başlangıç yönünü aşağı çevir. İlk denemenin izini farklı renkle çiz. Yeni yöne uygun bir komut listesi yaz ve iki izi karşılaştır."
    ],
    "criteria": [
      "Başlangıç karesini ve yön oku işaretini gösterdim.",
      "Komutları sırasıyla uygulayan arkadaşım hedefe ulaştı."
    ],
    "quiz": [
      [
        "Robot yerinde sağa dönüyor. Hangisi değişir?",
        [
          "Baktığı yön",
          "Bulunduğu kare",
          "Hedef karenin konumu"
        ],
        0,
        "Dönüş komutu yönü değiştirir. Kare değiştirmek için ilerleme komutu gerekir."
      ],
      [
        "Başlangıç yönü yazılmazsa ne olabilir?",
        [
          "Robot her zaman sağa gider",
          "Aynı liste iki farklı yere götürebilir",
          "Bütün dönüşler iptal olur"
        ],
        1,
        "İlk adım bile robotun hangi yöne baktığına göre başka bir karede bitebilir."
      ]
    ]
  },
  {
    "title": "Karar yollarını çiz",
    "codes": [
      "BTY.5.6.1"
    ],
    "goal": "İki farklı sonuca giden bir algoritmayı akış şemasıyla gösterebilirim.",
    "cards": [
      [
        "Akış şeması",
        "Akış şeması adımların birbirine hangi sırada bağlandığını gösterir. Başla ve Bitir için oval, “Kitabı kutuya koy” gibi işlemler için dikdörtgen kullanabilirsin."
      ],
      [
        "Girdi ve karar",
        "Bir sayıyı okumayı paralelkenarla, “Kitap sayısı üçten az mı?” sorusunu eşkenar dörtgenle göster. Karar noktasından Evet ve Hayır yazan iki yol çıkar."
      ],
      [
        "İz sürme",
        "Şemayı parmağınla izlerken her karar için yalnız uygun yolu seç. Sayı 2 olduğunda “3’ten az” doğrudur. Sayı 3 olduğunda aynı ifade yanlıştır."
      ]
    ],
    "task": [
      "Sınıf dolabında üçten az boş dosya kaldığında “Dosya ekle”, diğer durumlarda “Yeterli” mesajı veren bir sistem tasarla.",
      "Boş dosya sayısını okuyan, kararı soran ve iki mesajı ayrı yollarla gösteren şemayı çiz. Her yolun bitişe bağlanmasını sağla.",
      "Şemayı 2, 3 ve 4 dosyayla yürüt. Üç çıktı mesajını kaydet. Bir arkadaşından etiketini kapattığın karar yolunun adını bulmasını iste."
    ],
    "criteria": [
      "Karar kutusundan iki etiketli ok çıkıyor.",
      "Tam üç dosya için doğru mesajı buldum."
    ],
    "quiz": [
      [
        "“Boş dosya sayısı 3’ten az mı?” sorusu hangi şekle yazılır?",
        [
          "Oval",
          "Dikdörtgen",
          "Eşkenar dörtgen"
        ],
        2,
        "Sorunun yanıtı iki farklı yol oluşturduğu için karar şekli kullanılır."
      ],
      [
        "Dolapta 3 boş dosya var. Hangi mesaj beklenir?",
        [
          "Dosya ekle",
          "Yeterli",
          "Her iki mesaj da"
        ],
        1,
        "Üç, üçten küçük olmadığı için Hayır yolu izlenir."
      ]
    ]
  },
  {
    "title": "Bir kuralı sınırında dene",
    "codes": [
      "BTY.5.6.2"
    ],
    "goal": "Bir algoritmanın beklenen ve gerçekleşen çıktısını karşılaştırıp hatayı bulabilirim.",
    "cards": [
      [
        "Test örneği",
        "Test örneği bir girdi ve beklenen bir sonuç içerir. Kütüphaneden “en fazla 2 kitap” alınabiliyorsa 1 kitap isteyen bir öğrenci için beklenen sonuç “Uygun”dur."
      ],
      [
        "Sınır değeri",
        "Kuralın değiştiği yere yakın sayılar hatayı görünür kılar. En fazla 2 kitap kuralında 1, 2 ve 3 iyi bir test üçlüsüdür."
      ],
      [
        "Hata ayıklama",
        "Yanlış sonucu üreten ilk kararı bul. “İstek 2’den küçükse uygun” kuralı 2 kitabı reddeder. “2 veya daha azsa uygun” düzenlemesinden sonra eski testleri tekrar çalıştır."
      ]
    ],
    "task": [
      "Bir tabloya istenen kitap sayısı, beklenen mesaj, gerçekleşen mesaj ve sonuç başlıklarını yaz.",
      "1, 2 ve 3 istekleri için önce beklenen mesajı yaz. Sonra “2’den küçükse uygun, diğer durumda fazla” algoritmasını kâğıtta çalıştır.",
      "Uyuşmayan satırı işaretle. Koşulu düzelt, üç testi de tekrarla ve düzeltmenin etkisini bir cümleyle açıkla."
    ],
    "criteria": [
      "Beklediğim sonucu algoritmayı çalıştırmadan önce yazdım.",
      "Düzelttiğim kuralı önceden geçen örneklerle yeniden denedim."
    ],
    "quiz": [
      [
        "“En fazla 2” ile “2’den az” kurallarını hangi sayı ayırır?",
        [
          "1",
          "2",
          "3"
        ],
        1,
        "1 iki kurala da uyar, 3 ikisine de uymaz. Tam 2 yalnız ilk kurala uyar."
      ],
      [
        "Bir yanlış satırı düzelttin. Sonraki adım hangisidir?",
        [
          "Tüm test örneklerini yeniden denemek",
          "Yalnız tabloyu süslemek",
          "Geçen satırları silmek"
        ],
        0,
        "Düzenleme başka girdilerin sonuçlarını da değiştirebilir."
      ]
    ]
  },
  {
    "title": "Bloklarla ilk sahne",
    "codes": [
      "BTY.5.6.3"
    ],
    "goal": "Bir olayı başlatıcı olarak kullanıp sahnede sıralı eylemler oluşturabilirim.",
    "cards": [
      [
        "Olay",
        "Olay, bir betiğin ne zaman başlayacağını belirler. Blok tabanlı bir ortamda yeşil bayrağa tıklanınca başlayacak bir tanışma sahnesi hazırlayabilirsin."
      ],
      [
        "Kukla ve sahne",
        "Kukla hareket eden ya da konuşan nesnedir. Sahne arka planı gösterir. Bir kedi kuklasına hareket komutu eklenince arka plan yerinde kalır."
      ],
      [
        "Komut dizisi",
        "Birbirine takılan komutlar üstten alta çalışır. “Merhaba de, 1 saniye bekle, 20 adım git” dizisinde bekleme hareketten önce gelir."
      ]
    ],
    "task": [
      "Bir kukla ve basit bir arka plan seç. Scratch gibi bir blok ortamında veya kâğıt bloklarla bayrak olayını yerleştir.",
      "Kuklanın kendini tanıtmasını, kısa süre beklemesini ve ilerlemesini sağlayan üç komutu sıraya koy. Başlatmadan önce olacakları sesli anlat.",
      "Aynı adımları çalıştır veya parmağınla canlandır. Beklemeyi başka yere alarak farkı gözle. Okunması daha kolay olan sırayı seç."
    ],
    "criteria": [
      "Olay bloğuyla ilk komut birbirine bağlı.",
      "Seçtiğim sıranın izleyiciyi nasıl etkilediğini anlatabildim."
    ],
    "quiz": [
      [
        "Bir sahne bayrağa tıklanınca başlamalı. Hangi bileşene ihtiyaç var?",
        [
          "Hep kırmızı bir arka plana",
          "Sonsuz döngüye",
          "Bayrağa bağlı bir olay bloğuna"
        ],
        2,
        "Olay bloğu komut dizisini kullanıcının başlatma hareketine bağlar."
      ],
      [
        "“Selam de, bekle, ilerle” dizisinde son eylem hangisidir?",
        [
          "İlerleme",
          "Bekleme",
          "Selam verme"
        ],
        0,
        "Komutlar dizinin üstünden altına sırayla uygulanır."
      ]
    ]
  },
  {
    "title": "Puanı saklayan kutu",
    "codes": [
      "BTY.5.6.3"
    ],
    "goal": "Değişken, sabit ve işlem kullanarak bir puan sayacı kurabilirim.",
    "cards": [
      [
        "Değişken",
        "Değişken, değerini saklayan isimli bir yerdir. Puan değişkenine önce 0 verip bir soru çözülünce değerini 2 artırabilirsin."
      ],
      [
        "Sabit ve işlem",
        "Bir etkinlikte doğru yanıta hep 2 puan veriliyorsa 2 bu kuralın sabitidir. Üç doğru yanıtın toplamını 3 × 2 işlemiyle de bulabilirsin."
      ],
      [
        "Başlangıç değeri",
        "Yeni oyun başladığında puanı sıfıra ayarlamak önceki oyunun puanını temizler. Artırma işlemi önceki değeri kullanır, ayarlama işlemi yeni değeri doğrudan yazar."
      ]
    ],
    "task": [
      "Bir Puan değişkeni oluştur. Blok ortamında bayrak tıklandığında Puan’ı 0 yap. Kâğıtta Puan adlı bir kutu çizerek aynı deneyi yapabilirsin.",
      "Her boşluk tuşuna basıldığında Puan’ı 2 artır. Üç basışın ardından ekranda göreceğin sayıları önceden yaz ve kontrol et.",
      "Oyunu yeniden başlat, bir kez bas ve sonucu kaydet. Sıfırlama bloğunu çıkarınca olanı gözle, sonra tekrar yerine koy."
    ],
    "criteria": [
      "Üç artış sonunda puanım 6 oldu.",
      "Yeni oyuna sıfır puanla başladığımı test ettim."
    ],
    "quiz": [
      [
        "Puan 4 iken “2 artır” komutu çalışıyor. Yeni değer kaçtır?",
        [
          "2",
          "4",
          "6"
        ],
        2,
        "Artırma eski değere ekler. 4 + 2 sonucu 6’dır."
      ],
      [
        "Her tur başında hangi işlem eski puanı temizler?",
        [
          "Puanı 0 olarak ayarla",
          "Puanı 0 artır",
          "Puanı ekranda göster"
        ],
        0,
        "0 artırmak değeri korur. 0 olarak ayarlamak değeri değiştirir."
      ]
    ]
  },
  {
    "title": "Karar veren kılavuz",
    "codes": [
      "BTY.5.6.3"
    ],
    "goal": "Karşılaştırma ve mantık bloklarını kullanarak iki koşula bağlı bir karar kurabilirim.",
    "cards": [
      [
        "Karşılaştırma",
        "“Sıcaklık 20’den büyük mü?” ifadesi doğru ya da yanlış sonuç verir. Tam 20 için yanıt yanlıştır. Kılavuzun kararını bu sonuç belirler."
      ],
      [
        "Ve, veya",
        "“Hava açık VE zemin kuru” koşulu iki bilgi de doğruysa çalışır. “Yağmur var VEYA zemin ıslak” koşulunda ise tek birinin doğru olması yeter."
      ],
      [
        "İki dal",
        "Eğer–değilse yapısı iki sonuçtan birini seçer. Bahçe uygun olduğunda “Bahçeye çık”, diğer durumda “Salonu kullan” mesajı gösterilebilir."
      ]
    ],
    "task": [
      "Hava açık mı ve zemin kuru mu soruları için dört olası cevap çiftini tabloya yaz. Her çiftin yanına bahçe veya salon kararını ekle.",
      "Kâğıt bloklarla veya blok ortamında “açık VE kuru” koşulunu kur. Evet yoluna bahçe mesajını, diğer yola salon mesajını ekle.",
      "Dört satırı dene. Koşulu geçici olarak VEYA yaparak hangi iki sonucun değiştiğini bul. Sonunda güvenli bahçe kuralına dön."
    ],
    "criteria": [
      "Dört olasılığı da test ettim.",
      "VE ile VEYA arasındaki farkı kendi tablomdan bir örnekle anlattım."
    ],
    "quiz": [
      [
        "Hava açık, zemin ıslak. “Açık VE kuru” kuralı hangi yolu seçer?",
        [
          "Bahçe",
          "Salon",
          "İki yolu sırayla"
        ],
        1,
        "İki şartın birlikte sağlanması gerekir. Zemin kuru olmadığı için diğer dal çalışır."
      ],
      [
        "Hangi durum VEYA koşuluna örnektir?",
        [
          "İki koşul da mutlaka sağlanmalı",
          "Her koşul dört kez denenmeli",
          "Yağmur veya ıslak zemin tek başına salonu seçtirir"
        ],
        2,
        "VEYA ile bağlanan koşullardan biri doğruysa sonuç doğrudur."
      ]
    ]
  },
  {
    "title": "Döngüyle desen oluştur",
    "codes": [
      "BTY.5.6.3"
    ],
    "goal": "Tekrarlanan bir komut grubunu döngüye alıp ortaya çıkan deseni tahmin edebilirim.",
    "cards": [
      [
        "Tekrar",
        "Aynı işi belli sayıda yapan blok döngüdür. Bir kâğıt robot “ilerle ve sağa dön” çiftini dört defa uygulayabilir."
      ],
      [
        "Döngünün içi",
        "Döngü, içine yerleştirilen komutların tamamını her turda çalıştırır. İlerleme içeride ve dönüş dışarıdaysa robot dört adım düz yürür, en son döner."
      ],
      [
        "İz ve toplam",
        "Her tur 10 birim ilerleyen bir robot dört turda toplam 40 birim yol alır. Her turun sonunda 90 derece dönüyorsa kare çizip başlangıca ulaşabilir."
      ]
    ],
    "task": [
      "Bir kareli kâğıtta sağa bakan robot çiz. Dört defa “2 kare ilerle, sağa 90 derece dön” komutlarını uygula.",
      "Aynı deseni bir tekrar bloğuyla göster. Dijital ortamda izi görmek için kalem aracını aç veya her köşeyi kâğıtta işaretle.",
      "Dönüşü döngünün dışına taşı. İki izi ve toplam ilerleme miktarlarını karşılaştır. Kareyi veren düzeni işaretle."
    ],
    "criteria": [
      "Her turda hangi komutların tekrarlandığını işaretledim.",
      "İki düzenin izlerini tahmin edip kontrol ettim."
    ],
    "quiz": [
      [
        "Dört tur boyunca her turda 2 kare ilerleyen robot toplam kaç kare yol alır?",
        [
          "8",
          "4",
          "2"
        ],
        0,
        "Dört turdaki ilerleme mesafeleri toplanır. 4 × 2 = 8."
      ],
      [
        "Hangi düzen kareyi tamamlar?",
        [
          "Dört kez dön, sonra bir kez ilerle",
          "Dört kez tekrarla: ilerle ve 90 derece dön",
          "Dört kez ilerle, sonra bir kez dön"
        ],
        1,
        "Karenin her kenarından sonra dönüş gereklidir. Her iki komut da döngüde bulunmalıdır."
      ]
    ]
  },
  {
    "title": "Etkileşimli öyküyü planla",
    "codes": [
      "BTY.5.6.4"
    ],
    "goal": "Kullanıcı seçimine göre iki sona ulaşan bir öykü için senaryo ve başarı ölçütleri hazırlayabilirim.",
    "cards": [
      [
        "Kullanıcı",
        "Yazılım birinin işini kolaylaştırır. Yeni gelen bir öğrenci için hazırlanan okul gezisinde ziyaretçi “Kütüphane” veya “Salon” seçerek ilerleyebilir."
      ],
      [
        "Sahne taslağı",
        "Sahne taslağı, ekranda görülecekleri ve sonraki olayları gösterir. Birinci kutuda karşılama, ikinci ve üçüncü kutularda iki ayrı ziyaret görülebilir."
      ],
      [
        "Başarı ölçütü",
        "Test edilebilir ölçüt, neyin gözleneceğini söyler. “Güzel olsun” yerine “Salon seçildiğinde salondaki etkinliğin adı görünsün” yazabilirsin."
      ]
    ],
    "task": [
      "Kendi konunu seç. Bir kâğıda öykünün kimin için olduğunu, kullanıcının vereceği kararı ve iki olası sonu yaz.",
      "Üç kutuluk bir sahne taslağı çiz. Kutulara olay, kullanıcı seçimi, mesaj ve kullanılacak görseli ekle.",
      "İki ayrı test cümlesi yaz. Arkadaşın bir yolu seçip kâğıt prototipini denesin. Anlamadığı bir yönergeyi yeniden yaz."
    ],
    "criteria": [
      "Taslağım iki seçimin de sonucunu gösteriyor.",
      "Her son için gözlenebilir bir başarı ölçütüm var."
    ],
    "quiz": [
      [
        "Hangi başarı ölçütü doğrudan denenebilir?",
        [
          "Öykü çok güzel olsun",
          "Renkler ilginç olsun",
          "Kütüphane seçilince kitap tanıtımı açılsın"
        ],
        2,
        "Bir seçimi yapıp beklenen ekranın görünüp görünmediğine bakabiliriz."
      ],
      [
        "Taslağın ilk ekranında iki seçenek var ama ikisi aynı isimsiz kutuya gidiyor. Önce neyi düzenlersin?",
        [
          "Her seçeneğin sonucunu ayrı yazarım",
          "Daha fazla renk eklerim",
          "Testi kaldırırım"
        ],
        0,
        "Kullanıcının kararının sonucu taslakta görünmelidir."
      ]
    ]
  },
  {
    "title": "Öyküyü bloklarla kur",
    "codes": [
      "BTY.5.6.4"
    ],
    "goal": "Taslağımdaki olayları çalışan bir blok projesine dönüştürebilirim.",
    "cards": [
      [
        "Başlatma",
        "Bayrak tıklandığında ilk sahne ve yönerge hazırlanır. Böylece bir önceki kullanıcı son ekranda kalsa bile yeni ziyaretçi başlangıcı görür."
      ],
      [
        "Kullanıcı seçimi",
        "Soru soran bir blok kullanıcının yanıtını alır. Örneğin “1: Kütüphane, 2: Salon” sorusuna verilen 1 yanıtı ilk sahneyi seçebilir."
      ],
      [
        "Beklenmeyen seçim",
        "1 ve 2 dışında bir giriş için ayrı açıklama hazırlayabilirsin. Örneğin 7 yazılınca “1 veya 2 seçerek yeniden başlat” mesajının görünmesi belirsizliği azaltır."
      ]
    ],
    "task": [
      "Önceki taslağından bir başlangıç sahnesi ve iki son hazırla. Kendi çizimlerini kullan. Blok ortamında başlatma olayı ve seçim sorusu ekle.",
      "1 yanıtını ilk sona, 2 yanıtını ikinci sona götüren karar bloklarını yerleştir. Diğer yanıtlarda nasıl tekrar deneneceğini göster.",
      "1, 2 ve 7 ile çalıştır. Üç çıktıyı kaydet. Bilgisayarsız çalışıyorsan aynı blokları kâğıtta bir arkadaşına yürütüp sonraki bilgisayarlı derste projeye aktar."
    ],
    "criteria": [
      "İki geçerli seçim farklı sonuç veriyor.",
      "Beklenmeyen girişten sonra öğrenci nasıl tekrar deneyeceğini görüyor."
    ],
    "quiz": [
      [
        "Kullanıcı 7 yazdığında uygun tepki hangisidir?",
        [
          "Rastgele son seçmek",
          "“1 veya 2 seç” yönergesi vermek",
          "Her koşulda ilk sonu göstermek"
        ],
        1,
        "Geçersiz giriş için açık bir yönerge kullanıcıya sonraki adımı gösterir."
      ],
      [
        "Yeni tur önceki son sahnede başlıyor. Hangi düzeltmeyi yaparsın?",
        [
          "Başlangıç olayına ilk sahneyi seçme bloğunu koyarım",
          "Bütün kararları kaldırırım",
          "Sorunun rengini değiştiririm"
        ],
        0,
        "Başlatma olayı her turun aynı başlangıç durumuna dönmesini sağlar."
      ]
    ]
  },
  {
    "title": "Projemi bir arkadaşım deniyor",
    "codes": [
      "BTY.5.6.2",
      "BTY.5.6.4"
    ],
    "goal": "Bir başkasının test sonuçlarına göre projemdeki bir sorunu bulup düzeltebilirim.",
    "cards": [
      [
        "Test planı",
        "Test planında denenecek işlem, beklenen ekran ve gerçekleşen ekran yer alır. Bir kez her yolu denemek, yalnız en sevdiğin yolun çalıştığını görmekten daha fazla bilgi sağlar."
      ],
      [
        "Tekrar üretme",
        "Bir hatayı düzeltmek için onu hangi adımların oluşturduğunu belirle. “Bayrağa bastım, 2 yazdım, kütüphane açıldı” cümlesi sorunun yerini aramayı kolaylaştırır."
      ],
      [
        "Yeniden test",
        "Tek bir koşulu düzelttikten sonra hem o yolu hem diğer yolu çalıştır. Böylece ilk yolun düzeldiğini ve ikinci yolun hâlâ çalıştığını kontrol edersin."
      ]
    ],
    "task": [
      "Bir önceki projeyi bir arkadaşına ver. Nasıl kullanacağını anlatmadan 1, 2 ve geçersiz bir girişle denemesini iste.",
      "Beklenen ve gerçekleşen ekranları kaydet. Sorun varsa ilk ayrılan bloğu bul. Sorun bulunmazsa bir kopyada iki sonu değiştirip hatayı testle yakala.",
      "Düzeltmeyi uygula ve aynı testleri tekrarla. Önceki ve sonraki iki sonucu yan yana yaz. Projenin son sürümünü kaydet."
    ],
    "criteria": [
      "Gözlediğim sorunu tekrar edilebilir adımlarla anlattım.",
      "Düzeltmeden sonra üç testin sonucunu yazdım."
    ],
    "quiz": [
      [
        "Hangi hata notu geliştiriciye daha çok bilgi verir?",
        [
          "Biraz tuhaf",
          "Oyun kötü",
          "2 seçtim, salon bekledim, kütüphane açıldı"
        ],
        2,
        "Seçim, beklenen ve gerçekleşen sonuç birlikte yazıldığında geliştirici hatayı yeniden deneyebilir."
      ],
      [
        "Kütüphane yolu düzeldiğinde neyi test edersin?",
        [
          "Yalnız açılış resminin rengini",
          "Her iki yolu ve geçersiz girişi",
          "Yalnız düzeltilen yolu bir kez"
        ],
        1,
        "Bir değişikliğin diğer yolları etkileyip etkilemediği tekrar test edilerek anlaşılır."
      ]
    ]
  },
  {
    "title": "Blok projeleri sergisi",
    "codes": [
      "BTY.5.6.4"
    ],
    "goal": "Çalışan bir blok projesini ölçütlerle değerlendirip gerekçeli bir iyileştirme yapabilirim.",
    "cards": [
      [
        "Gösterim",
        "Bir projeyi tanıtırken kullanıcıyı, amacı ve bir karar anını göster. Örneğin ziyaretçinin salonu seçtiğinde ne öğrendiğini bir deneme üzerinden anlat."
      ],
      [
        "Geri bildirim",
        "Somut bir gözlem iyileştirmeye dönüşebilir. “Seçenek yazısını okuyacak zaman bulamadım” yorumu, yazının gösterim süresini yeniden düzenlemeyi düşündürür."
      ],
      [
        "Sürüm",
        "İlk çalışan dosyayı sakla. Düzenlediğin kopyaya farklı bir ad ver. İki sürümü aynı girişle çalıştırırsan iyileştirmeyi karşılaştırabilirsin."
      ]
    ],
    "task": [
      "Öykünü aç ve en önemli karar bloğunu seç. İzleyiciye bu bloğun girdisini ve ürettiği sonucu anlat.",
      "İki arkadaşın projeyi yönergenin anlaşılırlığı ve iki yolun çalışması açısından denesin. Birer gözlem cümlesi yazmalarını iste.",
      "Bir öneriyi seç, gerekçeni ve yaptığın değişikliği kaydet. İlk ve son sürümü aynı girişle göstererek sergini tamamla."
    ],
    "criteria": [
      "Bir kullanıcı yorumunu gözlenebilir değişikliğe dönüştürdüm.",
      "Karar bloğumun ne yaptığını kendi örneğimle açıkladım."
    ],
    "quiz": [
      [
        "Hangi yorum doğrudan iyileştirme yapmaya yardım eder?",
        [
          "Yanıt vermeden önce yönerge kayboldu",
          "Ben bilgisayarı severim",
          "Benim sıram geldi"
        ],
        0,
        "Belirli bir davranış tarif edilince gösterim süresi değiştirilerek yeniden denenebilir."
      ],
      [
        "İki sürümün farkını adil karşılaştırmak için ne yaparsın?",
        [
          "Her sürüme bambaşka kullanıcı ve konu seçerim",
          "İlk sürümü silerim",
          "Aynı girdiyi iki sürümde de denerim"
        ],
        2,
        "Girdiyi sabit tutmak değişikliğin etkisini görmeyi kolaylaştırır."
      ]
    ]
  },
  {
    "title": "Okulumuz için dijital rehber",
    "codes": [],
    "goal": "Okulun bir ihtiyacını gözleyip doğrulanabilir bilgilerle küçük bir dijital rehber tasarlayabilirim.",
    "cards": [
      [
        "Yerel ihtiyaç",
        "Bir proje gerçek bir okul sorusundan başlayabilir. “Kütüphanede bir kitabı nasıl ödünç alırım?” sorusu kısa bir rehberin hedefini belirler. Okulunun ihtiyacına göre farklı bir soru seçebilirsin."
      ],
      [
        "Bilgi toplama",
        "Bir yönergenin doğruluğunu yetkili bir kaynakla kontrol et. Öğretmeninle seçtiğin okul duyurusunun tarihi ve geçerli olduğu yer, rehbere hangi bilgiyi koyacağını belirler."
      ],
      [
        "Ürün seçimi",
        "Okuyucu tek sayfada adımları arayacaksa afiş, seçim yaparak ilerleyecekse blok öyküsü işe yarayabilir. Kullanıcıların ihtiyacına göre bir biçim seç."
      ]
    ],
    "task": [
      "Öğretmeninle birlikte bir okul ihtiyacı belirle. Kimin kullanacağını ve rehberin cevaplayacağı bir soruyu yaz.",
      "Bilgiyi öğretmeninin uygun gördüğü iki yoldan kontrol et. Kaynak adlarını ve kontrol tarihini yaz. Kişisel ad, fotoğraf ve iletişim bilgisi kullanmadan çalış.",
      "Bir afiş, üç slaytlık sunu veya seçimli öykü için taslak hazırla. Kendi çizimini, doğruladığın adımları ve kullanıcıdan beklediğin eylemi yerleştir."
    ],
    "criteria": [
      "Ürünün hangi okul ihtiyacını karşıladığını açıkladım.",
      "Kullandığım bilgiyi nasıl kontrol ettiğimi kaydettim."
    ],
    "quiz": [
      [
        "Rehber için hangi bilgi önce kontrol edilmelidir?",
        [
          "Kendi çizdiğin okun rengi",
          "Kütüphanenin bu dönemki açık saatleri",
          "Taslak kâğıdın boyu"
        ],
        1,
        "Saatler dönemden döneme değişebilir. Güncel okul bilgisiyle karşılaştırmak gerekir."
      ],
      [
        "Yeni öğrenciye üç adımı tek bakışta göstermek istiyorsun. Hangi seçim amaca uygundur?",
        [
          "Uzun ve başlıksız metin",
          "Boş sayfa",
          "Numaralı ve kısa yönergeli bir afiş"
        ],
        2,
        "Numaralı kısa adımlar öğrencinin işlemi sırayla izlemesine yardım eder."
      ]
    ]
  },
  {
    "title": "Rehberi dene ve yılını değerlendir",
    "codes": [],
    "goal": "Bir okul ürününü gerçek bir kullanım göreviyle değerlendirip yıl içinde öğrendiğim becerilere kanıt gösterebilirim.",
    "cards": [
      [
        "Kullanım görevi",
        "“Rehberime bakıp bir kitabı nasıl ödünç alacağını göster” gibi bir görev, kullanıcının bilgiyi bulup bulamadığını ortaya çıkarır. Deneme sırasında nerede duraksadığını gözle."
      ],
      [
        "Kanıt",
        "“Rehberim işe yaradı” düşünceni bir gözlemle destekle. Örneğin iki gönüllü de yardım almadan ilk adımı bulduysa bunu gözlem kaydına yazabilirsin."
      ],
      [
        "Öz değerlendirme",
        "Yıl boyunca öğrendiğin iki beceri için birer ürün göster. Kaynak karşılaştırma becerisine tarihli notlar, algoritma becerisine test edilmiş bir akış şeması kanıt olabilir."
      ]
    ],
    "task": [
      "Geçen haftaki taslağı seçtiğin araçla tamamla. Kâğıt sürümünü kullananlar okunabilir bir son kopya hazırlasın.",
      "İki gönüllüye aynı kullanım görevini ver. İsim kaydetmeden nelerin kolay ve zor bulunduğunu yaz. Bir aksaklığı düzeltip yeniden dene.",
      "Öğretmeninle belirlediğin sınıf içi ortamda ürünü sun. Portfolyona iki öğrenme kanıtını, bir düzeltmeni ve bir sonraki öğrenme hedefini ekle."
    ],
    "criteria": [
      "Bir düzeltmenin etkisini ikinci denemede gözledim.",
      "Yıl içinde öğrendiğim iki beceriye somut örnek sundum."
    ],
    "quiz": [
      [
        "Rehberin kullanımını hangi kayıt daha iyi gösterir?",
        [
          "İki öğrenci ilk adımı yardımsız buldu",
          "Mavi renk kullandım",
          "Dosya adı çok uzun"
        ],
        0,
        "Gözlenebilir bir kullanıcı eylemi ürünün amacına ulaşıp ulaşmadığına ilişkin kanıt sunar."
      ],
      [
        "Test sırasında ikisi de aynı yönergede durdu. Ne yaparsın?",
        [
          "İlk taslağı değerlendirmeden teslim ederim",
          "Yönergeyi sadeleştirip aynı görevi yeniden denetirim",
          "Adlarını rehbere eklerim"
        ],
        1,
        "Aynı görevin tekrarı, düzenlemenin kullanıcıya yardım edip etmediğini gösterir."
      ]
    ]
  }
];
