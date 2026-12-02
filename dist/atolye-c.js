const workC = [
  {
    "hook": "Kitaplığın önünde iki kutu var. Yeni görevli, ilk kez gördüğü yeşil etiketli bir kitabı elinde tutup bekliyor.",
    "predict": "Arkadaşının sana sormadan doğru karar verebilmesi için kutuların yanına ne yazardın?",
    "model": "Şimdi kitap yerine sınıfın resim dosyalarını ayıralım. Dosyanın uzantısını okuruz. PNG ise resimler klasörüne, TXT ise notlar klasörüne göndeririz. Tanımadığımız bir uzantıyı kontrol kutusuna koyarız. Böylece her kartın başına ne geleceği bellidir.",
    "evidence": [
      [
        "Başvuru kartı",
        "Dosya adı orman.png, boyutu 35 KB."
      ],
      [
        "Görevlinin kuralı",
        "Son noktanın sağında PNG yazıyorsa Resimler klasörünü seç."
      ],
      [
        "İşlem günlüğü",
        "orman.png için seçilen yer Resimler klasörü oldu."
      ]
    ],
    "labels": [
      "Girdi",
      "İşlem",
      "Çıktı"
    ],
    "sort": [
      [
        "Kitabın etiketinde mavi yazıyor.",
        0,
        "Karar verilmeden önce bu bilgiyi okuruz."
      ],
      [
        "Mavi etiketin tablodaki karşılığını bul.",
        1,
        "Bilgiyi kurala göre işliyoruz."
      ],
      [
        "Karar fişinde “Bilim rafı” yazıyor.",
        2,
        "Fiş, işlem bittikten sonra üretilen sonucu bildiriyor."
      ]
    ],
    "challenge": "Oyuncakları sınıf dolabına ayıran dört satırlık bir kural kartı tasarla. Bir tanınmayan örnek ve biri yanlış çekmeceye gittiğinde uygulanacak bir kontrol ekle.",
    "peer": "Bir arkadaşın sınıflandırılmamış dört oyuncak kartını sen konuşmadan ayırsın. İki kararın aynı anda geçerli olduğu kart varsa kurallarını netleştir.",
    "exemplar": "Tahta küpler için Yapı kutusu, boya kalemleri için Sanat kutusu, toplar için Spor kutusu, diğerleri için Görevliye sor sonucu verilebilir. Kapakta yazan adla karar fişini karşılaştırırım.",
    "teacher": "Öğrenci nesnenin adını hem girdi hem çıktı olarak yazıyorsa önce “Neye baktın?”, sonra “Hangi yeri seçtin?” diye sorun. İleri görev olarak iki özelliği birden sağlayan örnek verip kurallar arasındaki önceliği tartıştırın."
  },
  {
    "hook": "Bir kurye robot yere çizilmiş planda yanlış kapıya gidiyor. Program listesi sağlam ama yerdeki başlangıç oku silinmiş.",
    "predict": "Yalnız son kareye bakarak sorunun başlangıç yönünden mi, komutlardan mı geldiğini anlayabilir misin?",
    "model": "Başlangıç karesi ikinci satır, ikinci sütun olsun. Robot yukarı bakarken bir kare ilerlerse ilk satıra ulaşır. Sağa dönüş yerini değiştirmez. Bir adım daha ilerlediğinde ilk satır, üçüncü sütundadır. Ara kareleri işaretlemek ilk sapmayı görmemizi sağlar.",
    "evidence": [
      [
        "Yer planı",
        "Üç satır ve üç sütun var. Başlangıç orta kare."
      ],
      [
        "Sağlam komut kâğıdı",
        "İlerle, sağa dön, ilerle. Her ilerleme bir kare."
      ],
      [
        "Bakım notu",
        "Son denemede robot sağa bakarak başladı ve sağ alt köşeye ulaştı."
      ]
    ],
    "labels": [
      "Başlangıç bilgisi",
      "Hareket komutu",
      "Gözlenen sonuç"
    ],
    "sort": [
      [
        "Robot ortada yukarı bakıyor.",
        0,
        "Program başlamadan durumu bildirir."
      ],
      [
        "Soluna dön.",
        1,
        "Yürütülecek bir eylemi belirtir."
      ],
      [
        "Robot ilk satırın üçüncü karesinde durdu.",
        2,
        "Programın bitiminde gözlenen konumdur."
      ]
    ],
    "challenge": "Üç sütunlu dört satırlık bir haritada iki ziyaret noktası belirle. Robot ikisine de uğrasın. Bir engel koy ve engelden geçmeyen komutları, başlangıç yönünü ve bitiş konumunu belirt.",
    "peer": "Eşin yalnız yazdığın komutları uygularken sen beklenen izi ayrı kâğıtta göster. İlk farklı kareden önceki komutu birlikte düzelt.",
    "exemplar": "Sol üstten sağa bakarak başlarım. Üst sırada iki kare ilerler, sağa döner, iki kare ilerlerim. Sağ üst ve üçüncü satır sağdaki noktaya uğrar, merkezdeki engelden geçmem.",
    "teacher": "Dönme ile yürümeyi karıştıran öğrenciye okun ucunu aynı karede çevirtin. İleri görevde aynı hedefleri daha az dönüşle ziyaret ettirip iki çözümün toplam komut sayısını karşılaştırın."
  },
  {
    "hook": "Sınıfın malzeme listesinde “dosyalar azsa yenisini iste” yazıyor. Üç dosya kalınca iki görevli farklı kararlar veriyor.",
    "predict": "“Az” sözcüğünü bütün görevlilerin aynı kararı vermesini sağlayacak bir soruya nasıl çevirirsin?",
    "model": "Malzeme sayısını girdi olarak alalım. Sayı sıfır ise önce “Hiç dosya yok” mesajını üretelim. Sıfır değilse ve üçten küçükse “Az kaldı” yolunu seçelim. Diğer bütün sayılarda “Yeterli” sonucunu gösterelim. Sıfırın iki ayrı mesaja gitmemesi için karar sırası önemlidir.",
    "evidence": [
      [
        "Dolap sayımı",
        "Pazartesi 0, salı 2, çarşamba 3 boş dosya sayıldı."
      ],
      [
        "Görevli isteği",
        "Sıfır dosya özel bir uyarı gerektiriyor."
      ],
      [
        "Şema taslağı",
        "Önce “Sayı sıfır mı?” soruluyor. Hayır oku ikinci karara bağlanıyor."
      ]
    ],
    "labels": [
      "Girdi/çıktı",
      "Karar",
      "Başlangıç/bitiş"
    ],
    "sort": [
      [
        "Görevli dosya sayısını girer.",
        0,
        "Dışarıdan bir değer okunur."
      ],
      [
        "“Sayı üçten küçük mü?” sorusu.",
        1,
        "Verilen yanıt izlenecek yolu seçtirir."
      ],
      [
        "İki yol da “Bitir” ovaline bağlanır.",
        2,
        "Her iki işlem dizisi burada sonlanır."
      ]
    ],
    "challenge": "Boyuna göre kitap ayıran bir şema çiz. 20 cm’den kısa kitaplar alt rafa, 20 cm ve üzeri üst rafa gitsin. Ölçüm bilgisi yoksa “Ölç” yolu ekle.",
    "peer": "Eşin 19 cm, 20 cm ve boyu yazılmamış üç kartı ayrı ayrı izlesin. Bitişe varamayan bir oku tamamla.",
    "exemplar": "Başla, ölçüm var mı diye sor. Hayırsa ölç ve yeniden kontrol et. Evetse “20’den kısa mı?” kararından uygun rafı seç ve bitir.",
    "teacher": "Karar oklarını etiketsiz bırakan öğrenciye 20 cm kartını hangi yoldan geçirdiğini anlattırın. İleri görevde yükseklik bilinmediği zaman şemanın nasıl sonlanacağını sorgulatın."
  },
  {
    "hook": "Okul kulübünün elektronik formu iki kitap isteyen bir öğrenciyi geri çeviriyor. Kural panosunda “En fazla iki kitap alabilirsin” yazıyor.",
    "predict": "Neden önce 1 değil de 2 kitapla deneme yapmak hatayı daha görünür kılabilir?",
    "model": "Önce programı kapatıp doğru sonucu kural panosundan çıkaralım. İki kitap için “Uygun” bekliyoruz. Form “Fazla” diyor. Koşulun “2’den az” olduğunu görünce eşitlik durumunun atlandığını anlarız. Koşulu düzeltince 1, 2 ve 3 sayılarını yeniden deneriz.",
    "evidence": [
      [
        "Kural panosu",
        "Bir öğrenci aynı gün en fazla iki kitap ödünç alabilir."
      ],
      [
        "İlk test notu",
        "İstek 1, beklenen Uygun, gerçekleşen Uygun. İstek 2, beklenen Uygun, gerçekleşen Fazla."
      ],
      [
        "Düzeltme notu",
        "Program artık istek 2 veya daha az olduğunda Uygun diyor."
      ]
    ],
    "labels": [
      "Beklenti",
      "Gözlem",
      "Düzeltme"
    ],
    "sort": [
      [
        "Panoya göre 2 kitap kabul edilmelidir.",
        0,
        "Programdan bağımsız olarak olması gereken belirlenmiştir."
      ],
      [
        "Ekranda 2 kitap için Fazla göründü.",
        1,
        "Bu çalıştırma sırasında görülen sonuçtur."
      ],
      [
        "Koşula eşitlik durumunu ekledim.",
        2,
        "Algoritmanın davranışını değiştiren müdahaledir."
      ]
    ],
    "challenge": "Müzik sınıfına “10 kişi dâhil en fazla 10 kişi” kuralı koy. Hatalı “10’dan az” algoritması için beklenen ve gerçekleşen mesajları gösteren üç test hazırla.",
    "peer": "Arkadaşın testi görmeden 9, 10 ve 11 sayılarında sonucu söylesin. Düzeltmeden sonra beklenmeyen bir sonuç kalıp kalmadığını karşılaştırın.",
    "exemplar": "9 kişi kabul, 10 kişi kabul, 11 kişi bekler. Eski algoritma 10 kişiyi beklettiği için koşulu “10 veya daha az” olarak değiştirdim.",
    "teacher": "Beklenen mesajı ekrandan kopyalayan öğrenciye ekranı kapatıp yazılı kuralı okutun. İleri görevde negatif bir isteğin neden ayrı bir girdi denetimi gerektireceğini tartıştırın."
  },
  {
    "hook": "Bir maskotun sahneye girip “Hoş geldin!” demesi gerekiyor. Bloklar ekranda görünüyor ama bayrağa basınca hiçbir şey olmuyor.",
    "predict": "Birbirine yakın duran iki blok ile birbirine takılmış iki blok arasında nasıl bir fark beklersin?",
    "model": "Maskot kuklasını seçip bayrak olayını yerleştiririm. Altına iki saniye konuşma bloğunu takarım. Ardından ilerleme bloğunu konuşmanın altına eklerim. Bayrağa basınca önce konuşmasını, sonra hareket etmesini beklerim. Hareket olmazsa komutun hangi kuklaya bağlı olduğunu ve blokların birleştiğini kontrol ederim.",
    "evidence": [
      [
        "Yönetmen notu",
        "İzleyici yürüyüş başlamadan selamı okuyabilmeli."
      ],
      [
        "Kukla listesi",
        "Bir kedi, bir kuş ve mavi bir arka plan var."
      ],
      [
        "Deneme kaydı",
        "Kedi konuştu, fakat kuş hareket etti. Hareket bloğu kuşun betiğindeydi."
      ]
    ],
    "labels": [
      "Olay",
      "Kuklanın eylemi",
      "Sahne görünümü"
    ],
    "sort": [
      [
        "Yeşil bayrağa basılması.",
        0,
        "Komut dizisini tetikleyen olaydır."
      ],
      [
        "Kuşun iki saniye selam vermesi.",
        1,
        "Kuş kuklasının uyguladığı eylemdir."
      ],
      [
        "Arka planda okul kapısı resmi bulunması.",
        2,
        "Olayın nerede geçtiğini gösteren ortamdır."
      ]
    ],
    "challenge": "Sergi açılışı için farklı hareket eden iki kukla tasarla. İlki izleyiciyi karşılasın. İkincisi kısa bir beklemeden sonra etkinliğin yerini söylesin. Zaman sırasını çiz.",
    "peer": "Eşin üç ölçümü kontrol etsin: ilk konuşan kim, ikinci ne zaman başladı, metinler aynı anda mı göründü? Çakışma varsa beklemeyi değiştir.",
    "exemplar": "Kedi bayrakla birlikte iki saniye “Merhaba” der. Kuş aynı bayrakla başlar, iki saniye bekler ve “Sergi salonda” der. Böylece izleyici metinleri sırayla okur.",
    "teacher": "Olay bloğunu eylem sanan öğrenciye biri zile basan, diğeri yanıt veren iki rol verin. İleri görev olarak tekrarlanan başlatmalarda kuklaların aynı yerden başlamasını sağlayan konum komutu ekletin."
  },
  {
    "hook": "Sınıf oyununda ilk öğrenci 6 puanda bitirdi. İkinci öğrenci tek soruyu doğru yanıtladı ama ekranda 8 çıktı.",
    "predict": "Bu iki puanın hangisi yeni öğrenciden, hangisi eski turdan gelmiş olabilir?",
    "model": "İlk oyundan kalan değer 6’dır. Yeni oyuncu doğru yanıt verdiğinde artırma bloğu eski değere 2 ekler. Bu yüzden sonuç 8 olur. Bayrak olayı altına “Puanı 0 yap” eklediğimde yeni tur temiz başlar. Bu kez tek doğru yanıtın hemen ardından 2 görürüm.",
    "evidence": [
      [
        "Oyun kuralı",
        "Her doğru seçim +2 puan, yeni oyuncu 0 puanla başlar."
      ],
      [
        "İz tablosu",
        "Birinci tur 0, 2, 4, 6 ile bitti. İkinci tur 6, 8 diye sürdü."
      ],
      [
        "Kod kartı",
        "Doğru seçimde “Puanı 2 artır” var, başlangıçta puan ayarlayan blok yok."
      ]
    ],
    "labels": [
      "Değişken",
      "Sabit",
      "Olay"
    ],
    "sort": [
      [
        "Oyunun sonunda farklı değerler alabilen puan kutusu.",
        0,
        "İçerik oynanışa göre değişir."
      ],
      [
        "Her doğru seçimde eklenen 2.",
        1,
        "Bu oyunun kuralında bu miktar aynı kalır."
      ],
      [
        "Öğrencinin yeni tur için düğmeye basması.",
        2,
        "Bir işlemi başlatan kullanıcı hareketidir."
      ]
    ],
    "challenge": "Bir su tasarrufu oyunu kur. Başlangıçta 0 olan sayaç, her damla toplanınca 3 artsın. İki tur için ayrı iz tablosu çiz ve başlangıcın doğru olduğunu göster.",
    "peer": "Eşin ilk turda iki, ikinci turda bir damla toplasın. İkinci sonuç 9 çıkarsa hangi bloğun eksik olduğunu birlikte belirleyin.",
    "exemplar": "Bayrakta DamlaPuanı 0 olur. Her tıklamada 3 artar. İlk turun izi 0, 3, 6; ikinci turun izi 0, 3 olur.",
    "teacher": "Her artışta puanı 3 yapan öğrenciye iki tıklamanın izini çizdirin. İleri görev olarak yanlış tıklamada bir puan eksiltip negatif değer istenmiyorsa ne yapılacağını düşündürün."
  },
  {
    "hook": "Spor günü için bahçe seçme ekranı açılıyor. Yağmur yok ama zemin ıslak. Ekran yine de “Bahçe” öneriyor.",
    "predict": "İki bilgiden yalnız birine bakmak bu öneriyi nasıl değiştirmiş olabilir?",
    "model": "Bahçenin uygunluğu için “hava açık” ve “zemin kuru” birlikte sağlanmalıdır. Açık fakat ıslak satırında ilk ifade doğru, diğeri yanlıştır. VE sonucu yanlıştır ve salon seçilir. Aynı satırda VEYA kullanırsam açık hava tek başına bahçeyi seçtirir. Bunu dört olası satırda denerim.",
    "evidence": [
      [
        "Gözlem kartı",
        "Hava açık. Önceki yağış nedeniyle zemin ıslak."
      ],
      [
        "Öğretmen yönergesi",
        "Bahçe için hem açık hava hem kuru zemin gerekli."
      ],
      [
        "Yazılım notu",
        "İki giriş arasında VEYA bağlacı kullanılıyor."
      ]
    ],
    "labels": [
      "Karşılaştırma",
      "VE koşulu",
      "VEYA koşulu"
    ],
    "sort": [
      [
        "“Sınıf mevcudu 25’ten büyük mü?”",
        0,
        "İki sayı arasındaki ilişki sınanır."
      ],
      [
        "“Işık açık ve kapı kapalıysa çekime başla.”",
        1,
        "İki şartın birlikte gerçekleşmesi gerekir."
      ],
      [
        "“Yağmur veya sert rüzgâr varsa içeri geç.”",
        2,
        "İki gerekçeden biri içeri geçmeyi başlatabilir."
      ]
    ],
    "challenge": "Robot kulübü için “Pil dolu VE parkur boşsa başla” kuralını kur. Dört olası satırı çıkar. Hangi tek bir girdinin değişmesi hangi satırda kararı değiştiriyor?",
    "peer": "Arkadaşın sonuç sütununu kapatıp giriş kartlarıyla programı yürütürken sen tablodan denetle. Uyuşmayan ilk satır için blok koşulunu düzelt.",
    "exemplar": "Dolu ve boş parkur Başla sonucunu verir. Dolu ve dolu parkur, boş pil ve boş parkur, boş pil ve dolu parkur için Bekle sonucu çıkar.",
    "teacher": "VEYA kullanınca iki koşul da doğruyken sonucun yanlış olacağını düşünen öğrenciye iki koşulun da sağlandığı kartı verin. İleri görevde başlama yerine bekleme koşulunu kendi sözleriyle yazdırın."
  },
  {
    "hook": "Desen robotu aynı uzunlukta dört çizgi çiziyor. Bir öğrencinin çıktısı kare, diğerinin çıktısı uzun bir doğru parçası.",
    "predict": "Toplam yol aynı olsa bile şekli belirleyen hangi komutun yeri farklı olabilir?",
    "model": "Dört tur boyunca önce bir kenar çizer, sonra 90 derece dönersem dört yönün hepsinde ilerlerim. Dönüşü döngü dışına taşımak bütün ilerlemeleri aynı yönde toplar. Toplam yol iki durumda da dört kenar uzunluğudur. Başlangıca geri dönmek ise yalnız ilk düzenin sonucudur.",
    "evidence": [
      [
        "Desen notu",
        "Her tur 3 birim ilerle, 90 derece sağa dön. Toplam 4 tur."
      ],
      [
        "Eksik desen",
        "Robot dört kez 3 birim ilerledi, en sonda bir defa döndü."
      ],
      [
        "Çizerin ölçümü",
        "İki izde de gidilen toplam yol 12 birim."
      ]
    ],
    "labels": [
      "Tur sayısı",
      "Döngü gövdesi",
      "Döngü sonrası"
    ],
    "sort": [
      [
        "“4 defa tekrarla” bloğundaki 4.",
        0,
        "Gövdenin kaç kez çalışacağını belirler."
      ],
      [
        "Tekrar bloğunun içine takılan ilerle ve dön.",
        1,
        "Her turda yapılan işlerdir."
      ],
      [
        "Bütün turlar bitince “Desen tamam” de.",
        2,
        "Bir kez ve döngüden çıkıldıktan sonra uygulanır."
      ]
    ],
    "challenge": "İki karelik bir damga tasarla. Birinci karenin kenarı 2 birim, ikincinin kenarı 3 birim olsun. İkisini yan yana yerleştir ve konum değiştirme sırasında çizgi çıkmasını önle.",
    "peer": "Eşin döngülerin içini ve aralarındaki geçişi renkli kalemlerle işaretlesin. Bir dönüşü çıkardığında ne değişeceğini önce tahmin edin, sonra deneyin.",
    "exemplar": "Dört kez ilerle 2, dön 90 kullanırım. Kalemi kaldırıp ikinci başlangıca gider, kalemi indirir ve dört kez ilerle 3, dön 90 çalıştırırım.",
    "teacher": "Başlangıca dönmeyi hiç yol alınmadı diye yorumlayan öğrenciye izi cetvelle ölçtürün. İleri görevde dış dönüş açısını değiştirerek kapanan bir üçgen için hangi tur sayısını seçeceğini sordurun."
  },
  {
    "hook": "Okula yeni başlayan öğrenci “Nereye gitmeliyim?” ekranında kalıyor. Tasarımcı iki seçenek yazmış ama her ikisi de aynı boş ekrana açılıyor.",
    "predict": "Bir öykünün iki farklı yolu olduğunu çalıştırmadan önce nasıl gösterebilirsin?",
    "model": "Önce kullanıcıyı ve yapmak istediği işi yazarım. Karşılama ekranında iki seçim sunarım. Her seçim için ayrı kutuda kullanıcıya ne söyleneceğini belirtirim. Her ok için beklenen ekran başlığını bir test cümlesine dönüştürürüm. Böylece çizdiğim taslak programlama sırasında başvuru olur.",
    "evidence": [
      [
        "Kullanıcı notu",
        "Yeni öğrenci kütüphanede kitap aramayı ve salonda kulüp saatini öğrenmek istiyor."
      ],
      [
        "İlk taslak",
        "Karşılama kutusundan iki ok çıkıyor. Bir okta Kütüphane, diğerinde Salon yazıyor."
      ],
      [
        "İlk test",
        "Kütüphane okunun sonunda hangi bilginin görüneceği yazılmamış."
      ]
    ],
    "labels": [
      "İhtiyaç",
      "Tasarım kararı",
      "Başarı ölçütü"
    ],
    "sort": [
      [
        "Yeni öğrenci salonun kullanımını öğrenmek istiyor.",
        0,
        "Kimin hangi yardıma gerek duyduğunu açıklar."
      ],
      [
        "Ana ekrana iki büyük seçim düğmesi koyacağım.",
        1,
        "İhtiyacı karşılamak için seçilen çözüm yoludur."
      ],
      [
        "Salon seçilince etkinliğin adı görünmeli.",
        2,
        "Beklenen davranış gözlenerek sınanabilir."
      ]
    ],
    "challenge": "Okul müzesi için seçimli gezi tasarla. Bir yol eski bir nesneyi, diğer yol yeni bir icadı anlatsın. Her yolun sonuna bir gözlem sorusu koy.",
    "peer": "Bir arkadaşın kâğıt ekranlarında gezinirken onun yerine seçim yapma. Anlaşılmayan ilk oka veya başlığa dikkat et ve düzenle.",
    "exemplar": "Girişte “Eski araç” ve “Yeni icat” seçenekleri bulunur. Eski aracı seçince mekanik saatin çizimi ve “Hangi parça dönüyor?” sorusu görünür. Diğer seçimde güneş panelli aracın enerji kaynağı sorulur.",
    "teacher": "Sahne taslağına yalnız resim çizen öğrenciye her geçişte kullanıcının hangi eylemi yaptığını yazdırın. İleri görevde bir “Başa dön” yolu tasarlatıp yeni bir test ölçütü ekletin."
  },
  {
    "hook": "Öykü oyununda 2 seçen öğrenci kütüphaneye, 9 seçen öğrenci de kütüphaneye gidiyor. Oyunun doğru girişi nasıl ayırt ettiğini araştır.",
    "predict": "Tek bir “değilse” dalına hem ikinci seçimi hem geçersiz girişleri yerleştirirsen ne olur?",
    "model": "Önce yanıtın 1 olup olmadığına bakarım. Doğruysa kütüphane sahnesini gösteririm. Yanıt 1 değilse bu kez 2 ile karşılaştırırım. İkinci karşılaştırma da yanlışsa yönergeyi yeniden vermem gerekir. Böylece “2 dışındaki her giriş salondur” gibi bir varsayım yapmam.",
    "evidence": [
      [
        "Soru ekranı",
        "Kütüphane için 1, salon için 2 yaz."
      ],
      [
        "Öğrenci kaydı",
        "2 ile salon, 9 ile “1 veya 2 yaz” bekleniyor."
      ],
      [
        "Tasarım hatası",
        "Tek koşul “Yanıt 2 ise salon, değilse kütüphane” olarak yazılmış."
      ]
    ],
    "labels": [
      "Geçerli birinci yol",
      "Geçerli ikinci yol",
      "Geçersiz giriş"
    ],
    "sort": [
      [
        "Kullanıcı 1 yazıp kütüphaneyi seçiyor.",
        0,
        "Soru ekranında 1 için tanımlı seçim budur."
      ],
      [
        "Kullanıcı 2 yazıp salonu seçiyor.",
        1,
        "2 numarası ikinci sahneyi çağırır."
      ],
      [
        "Kullanıcı seçeneklerde bulunmayan 9 değerini yazıyor.",
        2,
        "Koşullar bu değeri ayrı ele almalıdır."
      ]
    ],
    "challenge": "İki bölmeli bir sınıf müzesi programla. Ana seçim ve iki sonun yanında yanlış giriş mesajı olsun. Tekrar denemenin yolunu da kullanıcıya göster.",
    "peer": "Arkadaşın sırayla 2, geçersiz bir karakter ve 1 denesin. Her deneme için görünen mesajla başlangıç durumunu karşılaştırın.",
    "exemplar": "Yanıt 1 ise “Taş koleksiyonu”, 2 ise “Yaprak koleksiyonu” açılır. Diğer girişlerde “1 veya 2 seçmek için bayrağa tıkla” mesajı çıkar. Bayrak her zaman seçim ekranını açar.",
    "teacher": "İç içe kararları karıştıran öğrenciye üç giriş kartını dalların üzerine fiziksel olarak koydurun. İleri görevde yeniden başlatmadan aynı soruyu tekrar sorduran döngü tasarlatın."
  },
  {
    "hook": "Test arkadaşı “oyun bozuk” yazmış. Tasarımcı aynı oyunu açıyor ama hiçbir sorun göremiyor.",
    "predict": "Bir başkasının aynı hatayı görmesi için gözlemine hangi üç bilgiyi eklersin?",
    "model": "Önce başlangıç durumunu ve kullanılan girişi yazarım. Ardından beklediğim ekranı ve gerçekte açılan ekranı karşılaştırırım. Aynı işlemi yeniden yapıp gözlemin tekrarlanıp tekrarlanmadığına bakarım. Yalnız ilgili koşulu değiştirir ve bir önceki başarılı örnekle birlikte yeniden denerim.",
    "evidence": [
      [
        "Belirsiz rapor",
        "Bir şey yanlış olmuş."
      ],
      [
        "İşe yarayan rapor",
        "Bayrağa bastım, 2 seçtim. Salon beklerken Kütüphane açıldı."
      ],
      [
        "Kontrol denemesi",
        "1 seçeneği kütüphane açıyordu. Düzeltmeden sonra bu yol da yeniden denenecek."
      ]
    ],
    "labels": [
      "Yeniden üretme",
      "Neden araştırma",
      "Yeniden test"
    ],
    "sort": [
      [
        "Aynı başlangıç ve 2 seçimiyle hatayı tekrar gör.",
        0,
        "Karşılaşılan durumu aynı koşullarda oluşturursun."
      ],
      [
        "2 dalına hangi sahne bloğunun bağlı olduğunu incele.",
        1,
        "Yanlış sonucu doğuran yeri ararsın."
      ],
      [
        "Düzeltmeden sonra 1, 2 ve 7 girişlerini çalıştır.",
        2,
        "Değişikliğin sonuçlarını kontrol edersin."
      ]
    ],
    "challenge": "Çalışan projenin bir kopyasında başlangıç sahnesini yanlış ayarla. Arkadaşına kaynağını söylemeden denet. Hatanın yeniden üretilme adımlarını ve onarım kaydını hazırlat.",
    "peer": "İlk raporu başka bir ikiliye ver. Hata onların denemesinde görülmüyorsa atlanan başlangıç veya önceki tur bilgisini ekle.",
    "exemplar": "Birinci deneme 2 ile Salon’da bitti. Bayrağa tekrar basınca Salon arka planı kaldı. Başlangıç olayına Ana ekranı seç bloğu eklendi. Üç yeni başlatmada seçim ekranı göründü.",
    "teacher": "Her denemede birden çok değişiklik yapan öğrenciye düzeltmeleri tek tek uygulatın. İleri görevde farklı sırayla yapılan testlerin önceki turdan kalmış durumu nasıl ortaya çıkarabileceğini tartıştırın."
  },
  {
    "hook": "Sergide iki izleyici aynı projeyi beğeniyor ama biri yönergeyi okumadan ekranın değiştiğini söylüyor. Yazılımcının bir yenileme hakkı var.",
    "predict": "Hangi değişikliğin gerçekten yardımcı olduğunu gösterecek küçük bir deneyi nasıl düzenlersin?",
    "model": "İlk sürümü saklayıp bir kopyasını açarım. Yönergenin görünme süresini iki saniyeden dört saniyeye çıkarırım. Aynı giriş ve aynı görevi kullanarak iki sürümü denerim. İzleyicinin yönergeyi kendi cümlesiyle açıklayabilmesine bakarım. Son kararı gözlemime dayandırırım.",
    "evidence": [
      [
        "İzleyici fişi",
        "Seçeneklerin anlamını okuyamadan soru açıldı."
      ],
      [
        "Birinci sürüm",
        "Yönerge iki saniye gösteriliyor."
      ],
      [
        "İkinci sürüm",
        "Yönerge dört saniye gösteriliyor. Seçeneklerin yazısı ve sırası aynı."
      ]
    ],
    "labels": [
      "Gözlem",
      "Değişiklik",
      "Karşılaştırma"
    ],
    "sort": [
      [
        "İlk izleyici seçenekleri yeniden okumak istedi.",
        0,
        "Kullanım sırasında görülen durum kaydedilmiştir."
      ],
      [
        "Yönerge süresini iki saniye artırdım.",
        1,
        "Tasarıma müdahale edilmiştir."
      ],
      [
        "İki sürümde de aynı soruyu sorarak okuma başarısını izledim.",
        2,
        "Tek değişikliğin etkisi ortak görevle sınanır."
      ]
    ],
    "challenge": "Sergi sunumunu üç bölümde oluştur. Kullanıcının ihtiyacını, bu ihtiyacı karşılayan bloğu ve yaptığın iyileştirme için iki somut test sonucunu göster.",
    "peer": "Arkadaşın ürünü ilk defa kullanırken süre, okunabilirlik veya karar yolu hakkında bir gözlem yazsın. Evvelki sürümle yeni sürümü aynı görevde tekrar denesin.",
    "exemplar": "İlk sürümde iki denemeden birinde seçenekler karıştı. Başlıkları belirginleştirdikten sonra aynı iki görev doğru tamamlandı. Daha fazla kullanıcıyla denemek için sonuçları saklarım.",
    "teacher": "Gözleme dayanmayan “herkes beğendi” ifadesini, gözlenen davranış ve deneme sayısıyla değiştirtin. İleri görevde ürünün hâlâ zor olabileceği bir kullanıcı gereksinimi belirletin."
  },
  {
    "hook": "Okulda yeni açılan okuma köşesini bulanlar kitapları nereye bırakacağını bilmiyor. Eski bir panoda farklı bir teslim yeri yazıyor.",
    "predict": "Hazırlayacağın rehberin güncel ve işe yarar olduğunu yayımdan önce hangi iki yolla kontrol edersin?",
    "model": "Önce tek bir soruyu hedeflerim: “Okuduğum kitabı nereye bırakırım?” Tarihli duyuruyu öğretmenle birlikte inceler, teslim noktasını yerinde gözlerim. İkisi uyuşursa rehberde bir kısa cümle ve kendi çizimimi kullanırım. Uyuşmazsa taslağa kesin bir yer yazmadan sorumlu öğretmene danışırım.",
    "evidence": [
      [
        "Eski pano",
        "Geçen dönem kitaplar sınıf dolabına bırakılıyordu."
      ],
      [
        "Güncel okul notu",
        "Bu dönem okuma köşesinin girişindeki iade kutusu kullanılıyor."
      ],
      [
        "Yerinde gözlem",
        "Öğretmenle bakıldığında girişte İade yazan kutu bulundu."
      ]
    ],
    "labels": [
      "Geçmiş bilgi",
      "Güncel yönerge",
      "Ayrı gözlem"
    ],
    "sort": [
      [
        "Geçen dönemin dolap duyurusu.",
        0,
        "Önceki uygulamayı anlatıyor."
      ],
      [
        "Bu dönem yayımlanan teslim notu.",
        1,
        "Şimdiki okul kuralını bildiriyor."
      ],
      [
        "Kutunun girişte bulunduğunu kendin gördün.",
        2,
        "Duyuruyu kopyalamadan yerinde bir kontrol yaptın."
      ]
    ],
    "challenge": "Okulunuzun seçtiği bir soruna yönelik rehberin ilk sürümünü üret. Hedef kullanıcıyı, iki bilgi dayanağını ve yapılacak eylemi göster. Kaynaklar uyuşmazsa kullanıcıya yöneltilecek soruyu açık bırak.",
    "peer": "Başka bir grup kaynak kartlarına bakarak hangi ifadenin doğrulandığını belirlesin. Kaynağı bulunamayan cümleyi düzelt veya inceleme için ayır.",
    "exemplar": "Kullanıcım okuma köşesine ilk kez gelen öğrenci. Panoda bir iade kutusu çizip “Kitabını girişteki kutuya bırak” yazdım. Altına öğretmenle kontrol ettiğimiz okul notunun tarihini ekledim.",
    "teacher": "Öğrenciden gerçek ziyaretçi adı, fotoğrafı veya ev adresi toplamadan çalışmasını isteyin. Desteğe gereksinim duyanlara üç kutuluk taslak verin. İleri görevde aynı bilginin görsel ve sesli sunumlarını karşılaştırın."
  },
  {
    "hook": "İki öğrenci hazırladığın rehberi kullanıyor. Birincisi doğru kutuyu buluyor, diğeri iki benzer kapı arasında kalıyor. Sunuma on dakika var.",
    "predict": "Hangi değişiklikten sonra aynı görevi yeniden denemek sana en güçlü kanıtı verir?",
    "model": "İkinci öğrencinin durduğu yeri not ederim. Rehberdeki “giriş” sözcüğünün hangi giriş olduğunu belirtmediğini görürüm. Çizime okuma köşesinin kapı işaretini eklerim. İlk yönergeyi değiştirmeden yeniden “İade yerini göster” derim. Sonuçları isim kullanmadan önce ve sonra olarak kaydederim.",
    "evidence": [
      [
        "İlk kullanım kaydı",
        "İki denemeden birinde giriş kapıları karıştırıldı."
      ],
      [
        "Düzeltme fişi",
        "Çizime okuma köşesi tabelası ve yön oku eklendi."
      ],
      [
        "Son kullanım kaydı",
        "Aynı görevi yapan iki gönüllü de iade kutusunu doğru gösterdi."
      ]
    ],
    "labels": [
      "Ürün kanıtı",
      "Kullanım kanıtı",
      "Öğrenme hedefi"
    ],
    "sort": [
      [
        "Düzelttiğin son yön krokisi.",
        0,
        "Öğrencinin oluşturduğu üründür."
      ],
      [
        "İki gönüllünün aynı görevi nasıl tamamladığına ait kayıt.",
        1,
        "Ürünün kullanım sırasında verdiği sonucu gösterir."
      ],
      [
        "Sonraki tasarımımda görsel işaretleri kullanıcılarla daha erken deneyeceğim.",
        2,
        "Gelecekte çalışılacak beceri belirlenmiştir."
      ]
    ],
    "challenge": "Bir dakikalık kapanış sunumu oluştur. Okul sorusunu, değişen ürünü ve aynı görevin önceki ve sonraki sonuçlarını göster. Yılın başka bir temasından öğrendiğin bir becerinin bu üründe nerede kullanıldığını işaretle.",
    "peer": "Arkadaşın sunumda “Neyi değiştirdin, işe yaradığını nereden biliyorsun?” sorularına yanıt arayıp eksik kanıtı belirtsin. Son ürününe veya kaydına bu kanıtı ekle.",
    "exemplar": "Bilgi doğrulama becerimi iki farklı kaydın tarihiyle gösterdim. Görsel tasarım becerimi yeni yön okuyla gösterdim. İlk denemede bir gönüllü duraksarken ikinci denemede ikisi de yönergeyi izledi.",
    "teacher": "Sonucu bütün okul için genelleyen öğrenciye deneme sayısını yazdırın. Destek için önce/sonra tablosu hazırlayın. İleri görevde farklı bir kullanıcı grubu için hangi değişikliğin ayrıca sınanması gerektiğini düşündürün."
  }
];
