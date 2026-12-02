const workA = [
  {
    "hook": "Okul şenliğinin tanıtımında bir masa boş kaldı. Bu masaya gelen konuğun eski ve yeni araçların benzer amaçlarını kendi başına bulması gerekiyor.",
    "predict": "Bir cihaz, neden iki farklı sergi masasına da uyabilir?",
    "model": "Bir ses kaydediciyle önce kuş sesini kaydederim. Burada yaptığım iş veri toplamaktır. Sonra kaydı bir arkadaşıma gönderirim. Aynı cihaz bu kez sesli bilgiyi iletmeme yardım eder. Etiketi seçerken cihazın adına ve o anda yaptığı işe birlikte bakarım.",
    "evidence": [
      [
        "Gezi notu",
        "Ayşe sabah üç duraktaki otobüslerin geliş saatlerini deftere yazdı."
      ],
      [
        "Karşılaştırma çizelgesi",
        "Aynı durağın dün ve bugün ölçülen bekleme süreleri yan yana duruyor."
      ],
      [
        "Duyuru metni",
        "Kulüp sözcüsü toplantının yeni saatini okul hoparlöründen okudu."
      ]
    ],
    "labels": [
      "Veri toplama",
      "Veriyi işleme",
      "Bilgiyi iletme"
    ],
    "sort": [
      [
        "Müzede ziyaretçi sayacının her girişi kaydetmesi",
        0,
        "Sayaç gözlemden yeni kayıt oluşturur."
      ],
      [
        "Kütüphane yazılımının iki ayın ödünç sayılarını karşılaştırması",
        1,
        "Mevcut kayıtlar arasındaki fark bulunur."
      ],
      [
        "Derslik ekranında nöbetçi öğrencilere duyuru gösterilmesi",
        2,
        "Hazır bilgi okuyucuya ulaştırılır."
      ]
    ],
    "challenge": "Üç istasyonlu bir sergi planı çiz. Her istasyona bir araç, bir görev ve kullanılacak veri örneği yerleştir. En az bir istasyonda eski bir aracı yeni karşılığıyla eşleştir.",
    "peer": "Eşin araç adlarını kapatsın. Yalnız görev cümlesini okuyarak her istasyonun amacını tahmin etsin. İki amaca da çekilen bir cümleyi daha belirgin yaz.",
    "exemplar": "Toplama istasyonunda termometre 19 dereceyi kaydeder. İşleme istasyonunda bilgisayar iki ölçüm arasındaki farkı bulur. İletme istasyonunda eskiden mektupla giden haber bugün e-postayla ulaşır. İki araçta da amaç uzaktaki kişiye haber vermektir.",
    "teacher": "Öğrenci her tableti oyun başlığına koyuyorsa aynı tabletin harita ve ses kaydı ekranlarını tasvir edin. Desteğe ihtiyaç duyanlara “Bu araç şimdi hangi işi yapıyor?” cümlesini verin. İleri çalışmada aynı cihazla üç istasyonu bağlayan bir olay kurdurun."
  },
  {
    "hook": "Kulüp toplantısı için hazırlanan odanın kapısında kablolar, masada sürekli bildirim veren bir tablet var. Sınıf hem rahat çalışmak hem de uzaktaki arkadaşını toplantıya katmak istiyor.",
    "predict": "Aynı tablet bu toplantıya nasıl hem katkı sağlayabilir hem de işi zorlaştırabilir?",
    "model": "Önce gözlemlediğim durumu yazıyorum: toplantı notunu okurken ekrana oyun mesajı geliyor. Sonra hangi işi etkilediğini belirliyorum: notu okumaya ara veriyorum. Toplantı süresince ilgisiz bildirimleri kapatmayı seçiyorum. Böylece görüntülü görüşme sürerken dikkatim metinde kalabilir. Önlemin sonucunu bir sonraki okumada gözlemlerim.",
    "evidence": [
      [
        "Kapı krokisi",
        "Uzatma kablosu girişte öğrencilerin geçtiği yolun ortasından uzanıyor."
      ],
      [
        "Masa günlüğü",
        "Bir sayfalık yönergeyi okuyan öğrenci dört kez oyun bildirimini kontrol etti."
      ],
      [
        "Toplantı kaydı",
        "Evdeki kulüp üyesi sesli bağlantı sayesinde projenin maketini tarif etti."
      ]
    ],
    "labels": [
      "Fiziksel ortam",
      "Dikkat yönetimi",
      "İş birliği"
    ],
    "sort": [
      [
        "Pencereden gelen ışık monitöre yansıyor.",
        0,
        "Masanın konumu ve ışık çalışma alanıyla ilgilidir."
      ],
      [
        "Yazarken açılan sohbet penceresini sessize almak.",
        1,
        "Bu seçim dikkatin bölünmesini azaltabilir."
      ],
      [
        "İki öğrencinin aynı taslağa sırayla öneri yazması.",
        2,
        "Ortak ürün farklı katkılarla gelişir."
      ]
    ],
    "challenge": "Bir kulüp odası için hazırlık kartı hazırla. Bir ortam düzenlemesi, bir çalışma alışkanlığı ve bir ortak çalışma yöntemi çiz. Her önerinin yanına işe yaradığını nasıl anlayacağını yaz.",
    "peer": "Arkadaşın önerileri sırayla okusun. Hangisini bir yetişkinin yardımıyla uygulamak gerektiğini belirlesin. Önerilerden birine eksik sorumluyu ekle.",
    "exemplar": "Geçiş yolundaki kabloyu öğretmene bildiririm. Okuma sırasında oyun bildirimini sessize alırım. Uzaktaki üyeye konuşma sırası veririm. Sonunda herkesin önerisinin toplantı notunda bulunup bulunmadığına bakarım.",
    "teacher": "Bütün teknolojileri yalnız zararlı gören gruptan yararlı işlevi koruyan bir önlem isteyin. “Durum, etki, önlem” başlıklı üç kutu destek sağlar. Erken bitirenler bir öneriyi ortak alanda farklı ihtiyaçları olan iki öğrenci için uyarlasın."
  },
  {
    "hook": "Kurgu kitap kulübü, üyelerinin çevrim içi panoda kitap önermesini istiyor. Yeni bir üyeye örnek profil ve paylaşım hazırlayacaksın.",
    "predict": "Profilinde seçtiğin rumuz ile bir kitabın altına yazdığın yorum nasıl farklı izler bırakır?",
    "model": "Bir kulüp üyesinin profilini “MorYelken” adı ve çizilmiş yelken resmiyle kurarım. Bunlar onun çevrim içi kimliğini temsil eder. Panoya yazdığı kitap yorumu ise yaptığı etkinlikten kalan bir izdir. Arkadaşının adresi yoruma yanlışlıkla girerse paylaşmadan çıkarırım. Böylece öneri amacına ulaşırken başka birinin bilgisi açığa çıkmaz.",
    "evidence": [
      [
        "Üye kartı",
        "Rumuz ÇamKozalağı, avatar öğrencinin kendi çizdiği küçük bir ağaç."
      ],
      [
        "Pano geçmişi",
        "Üye salı günü bir öykü önerdi, çarşamba günü sorulan soruyu yanıtladı."
      ],
      [
        "Hizmet menüsü",
        "Kitap kataloğu, çevrim içi ders içeriği ve okul bahçesi öneri formu ayrı düğmelerde sunuluyor."
      ]
    ],
    "labels": [
      "Dijital kimlik",
      "Etkinlik izi",
      "Dijital hizmet"
    ],
    "sort": [
      [
        "Hesabın yanında görünen hayalî kaplumbağa avatarı.",
        0,
        "Avatar o hesabın çevrim içi temsilidir."
      ],
      [
        "Geçen hafta bir kitap için bırakılan puan.",
        1,
        "Puan, yapılan bir işlemin kaydıdır."
      ],
      [
        "Kütüphane kataloğunda ada göre arama ekranı.",
        2,
        "Bu araç bilgiye erişim hizmeti sunar."
      ]
    ],
    "challenge": "Kulüp için kâğıtta bir örnek üye ekranı tasarla. Bir rumuz, bir hizmet düğmesi ve kitap hakkında iki cümlelik bir yorum ekle. Yorumdaki bilgilerin kimlerce görülebileceğini belirt.",
    "peer": "Eşin ekranda kimlik, hizmet ve izi üç farklı işaretle göstersin. Hayalî kişiyi tanıtmaya gereksiz bir özel ayrıntı varsa çıkar.",
    "exemplar": "Rumuz “ÖyküMartısı”, avatar çizilmiş bir martı. “Katalogda ara” düğmesi kitap buldurur. “Kahramanın iki ipucunu birleştirdiği bölüm hoşuma gitti” yorumu diğer kulüp üyelerine görünür ve panoda kalabilir.",
    "teacher": "Öğrenci yalnız fotoğrafın iz bıraktığını düşünürse puan, yorum ve işlem kaydı örneklerini tartıştırın. Önce hazır rumuzlu kart verin. Daha ileri gruplar aynı yazının kapalı sınıf panosu ve herkese açık ortamda ulaşabileceği kişileri karşılaştırsın."
  },
  {
    "hook": "Hayalî bir doğa kulübü, yaprak tanıyan bir uygulamanın afişine “Her fotoğrafta kesin sonuç” yazmayı düşünüyor. Afiş baskıya gitmeden önce küçük denemeyi incele.",
    "predict": "Bir uygulamanın tahminine güvenmek için hangi tür denemeler görmek istersin?",
    "model": "Kulüp, bilinen altı çınar yaprağını aydınlıkta çekmiş ve beşinde doğru sonuç almış. Aynı altı yaprağı gölgede çektiğinde yalnız üç doğru sonuç var. Bu iki satır bütün yaprak türleri için karar vermeye yetmez. Yine de “her fotoğraf” sözünü çürüten yanlış örnekler vardır. Yeni denemede aynı yaprakları kullanıp yalnız ışığı değiştiririm.",
    "evidence": [
      [
        "Aydınlık kayıtları",
        "Bilinen altı yaprağın beşini sistem doğru adlandırdı."
      ],
      [
        "Gölge kayıtları",
        "Aynı altı yaprağın üçünü sistem doğru adlandırdı."
      ],
      [
        "Kulüp afişi",
        "Hazırlayan öğrenci sistemin her hava koşulunda hiç yanılmadığını yazdı."
      ]
    ],
    "labels": [
      "Gözlem",
      "Çıkarım",
      "Yeni araştırma sorusu"
    ],
    "sort": [
      [
        "Denemede 6 görüntüden 3'ü doğru etiketlendi.",
        0,
        "Bu ifade kayda geçirilen sonucu verir."
      ],
      [
        "Bu örnekte gölgeli çekimlerde daha az doğru sonuç alınmış olabilir.",
        1,
        "Kayıtlar yorumlanarak sınırlı bir açıklama getiriliyor."
      ],
      [
        "Aynı yaprağı düz bir arka plan önünde çekersek sonuç değişir mi?",
        2,
        "Yanıt için yeni bir karşılaştırma gerekir."
      ]
    ],
    "challenge": "Bir deneme defteri sayfası hazırla. İki koşulun sonuçlarını tabloya geçir, afiş için daha doğru bir cümle yaz ve yeni denemede sabit tutacağın iki özelliği belirt.",
    "peer": "Arkadaşın tablodaki sayıları kullanarak afiş cümlene karşı örnek arar. Tüm bitkiler hakkında fazla geniş bir iddia varsa yalnız incelediğin örneklere indir.",
    "exemplar": "Aydınlıkta 5/6, gölgede 3/6 doğru. “Bu denemede tahminler ışık koşuluna göre farklılaştı.” Yeni denemede yaprak ve kamera uzaklığını sabit tutup arka planı değiştiririm.",
    "teacher": "Tahmin ile kesin bilgiyi karıştıran öğrenciye tek bir yanlış tahminin “her zaman” sözünü nasıl etkilediğini sorun. Kesirler için altı kutuyu boyatın. İleri gruplar daha çok yaprak türünün teste nasıl ekleneceğini planlasın."
  },
  {
    "hook": "Okul radyo ekibi ilk kez kısa bir anons kaydedecek. Ses ekranda dalga olarak görünüyor ama ekip kaydı kapattıktan sonra tekrar bulamıyor.",
    "predict": "Sesin kayda dönüşmesi ve ertesi gün yeniden dinlenmesi için hangi parçalar birlikte çalışır?",
    "model": "Mikrofon sesi bilgisayara girdi olarak taşır. Kayıt uygulaması bu girdiyi işlememizi sağlar. Ses dalgasının ekranda görülmesi o anda oluşan görsel çıktıdır. Dosyayı depolama alanına kaydedersem sonra tekrar açabilirim. Dinleme sırasında hoparlör yeni bir çıktı verir.",
    "evidence": [
      [
        "Giriş gözlemi",
        "Mikrofona konuşulunca kayıt penceresindeki seviye çubuğu değişiyor."
      ],
      [
        "Uygulama notu",
        "Öğrenci bir kaydın başındaki sessiz bölümü kesip dosyayı Deneme klasörüne kaydetti."
      ],
      [
        "Dinleme çizelgesi",
        "Dosya ertesi gün açıldı ve hoparlörden anons duyuldu."
      ]
    ],
    "labels": [
      "Girdi",
      "İşleme",
      "Çıktı"
    ],
    "sort": [
      [
        "Klavye ile anons başlığını yazmak.",
        0,
        "Tuşlardan veri bilgisayara girer."
      ],
      [
        "Uygulamada sessiz kısmı kesmek.",
        1,
        "Kayıt içeriği verilen komuta göre değiştirilir."
      ],
      [
        "Hoparlörden düzenlenmiş anonsu duymak.",
        2,
        "Bilgisayar sonucu ses olarak sunar."
      ]
    ],
    "challenge": "Kayıt istasyonunun oklarla bağlanmış şemasını hazırla. Üzerinde bir girdi, bir uygulama, bir depolama alanı ve iki farklı çıktı göster. Ertesi güne kalan dosyayı işaretle.",
    "peer": "Bir arkadaşın şemadan yalnız kayıt adımlarını, ardından yalnız dinleme adımlarını izlesin. İki yolun nerede ayrıldığını etiketle.",
    "exemplar": "Mikrofon → kayıt uygulaması → kaydedilen ses dosyası. Düzenleme sırasında ekrandaki dalga ilk çıktıdır. Ertesi gün dosya açılır ve hoparlörden duyulan anons ikinci çıktıdır.",
    "teacher": "Belleği dosya dolabıyla karıştıranlara açık çalışmanın ve kaydedilmiş dosyanın farkını modelleyin. Parça adlarını hazır etiket olarak sunun. İleri görevde ekranda dalga varken hoparlör kapalıysa hangi işlemlerin hâlâ yapılabileceğini düşündürün."
  },
  {
    "hook": "Şenlik ekibi son afişin yerine ilk taslağı panoya göndermiş. Dosya isimleri “yeni”, “yeni2” ve “enson” olduğu için hangisinin kullanıldığı belirsiz.",
    "predict": "Bir dosyayı başka klasörde görmek her zaman ilk konumundan taşındığı anlamına gelir mi?",
    "model": "Önce Deneme klasöründe afis-ilk adlı bir dosya oluşturuyorum. Dosyayı Kopyalar klasörüne kopyalayınca iki konumda ayrı örnekler bulunur. Kopyayı afis-son diye adlandırıp başlığını değiştiriyorum. İlk taslağı açtığımda eski başlığı görürüm. Son olarak eski dosyayı Taslaklar klasörüne taşıyıp yolu not ederim.",
    "evidence": [
      [
        "Başlangıç listesi",
        "Deneme klasöründe afis-ilk.txt bulunuyor."
      ],
      [
        "İşlem sonrası",
        "Aynı içerik hem Taslaklar hem Kopyalar klasöründe ayrı dosya olarak görünüyor."
      ],
      [
        "Gönderim notu",
        "Yalnız Bitmis klasöründeki afis-son.txt yayıma hazır ilan edildi."
      ]
    ],
    "labels": [
      "Yeniden adlandırma",
      "Kopyalama",
      "Taşıma"
    ],
    "sort": [
      [
        "resim1.png aynı klasörde bahce-kroki.png adını aldı.",
        0,
        "Konum ve dosya sayısı değişmeden adı değişti."
      ],
      [
        "Deneme metninin ikinci bir örneği oluşturuldu.",
        1,
        "Özgün dosya da kendi yerinde duruyor."
      ],
      [
        "Dosya ilk klasörden kaybolup seçilen başka klasörde göründü.",
        2,
        "Dosyanın bulunduğu konum değişti."
      ]
    ],
    "challenge": "Bir deneme alanında Taslak, Bitmis ve Arsiv klasörleri kur. İki deneme metni oluştur. Birinin kopyasını düzelt, diğerini arşive taşı ve işlem öncesi/sonrası dosya ağacını çiz.",
    "peer": "Eşine yalnız bitmiş dosyanın yolunu ver. Dosyayı açıp metindeki son değişikliği söyleyebiliyorsa yol işe yarıyor. Karıştırdığı bir ad varsa yeniden adlandırıp yolu güncelle.",
    "exemplar": "Taslak/duyuru-ilk.txt dosyasını Bitmis/duyuru-son.txt olarak kopyaladım ve saati ekledim. Taslak/not.txt dosyasını Arsiv/not.txt konumuna taşıdım. Bitmiş duyurunun açık adresi Deneme/Bitmis/duyuru-son.txt oldu.",
    "teacher": "Taşıma ve kopyalamayı aynı sananlara işlemden önce ve sonra dosyaları saydırın. Kâğıt seçeneğinde bir kartı çoğaltın, diğerini yerinden kaldırın. İleri gruplar tarih veya sürüm bilgisini içeren anlaşılır bir adlandırma kuralı önersin."
  },
  {
    "hook": "Bir ekip dört metin ve iki çizimi başka bir sınıfa birlikte ulaştırmak istiyor. Paketi oluşturmuşlar ama içini geri açıp denememişler.",
    "predict": "Arşiv küçük görünüyorsa içinde gereken her dosyanın bulunduğunu nasıl anlarsın?",
    "model": "Önce gönderilecek dosya adlarını ve toplam 900 KB boyutu kaydederim. ZIP arşivi 720 KB olursa fark 180 KB eder. Ancak boyut farkı dosyaların tam olduğunu kanıtlamaz. Arşivi ayrı bir deneme klasörüne çıkarır ve adları kontrol ederim. Alıcının kullanacağı bir çizimle bir metni açarım.",
    "evidence": [
      [
        "Paket listesi",
        "Dört metin ve iki çizim gönderilecek."
      ],
      [
        "Boyut kaydı",
        "Dosya toplamı 900 KB, oluşturulan arşiv 720 KB."
      ],
      [
        "Kontrol notu",
        "Deneme klasörüne çıkarılınca dört metin ve yalnız bir çizim bulundu."
      ]
    ],
    "labels": [
      "Boyut kanıtı",
      "İçerik kanıtı",
      "Kullanılabilirlik kanıtı"
    ],
    "sort": [
      [
        "Dosya toplamı ile arşiv arasındaki farkı KB olarak hesaplamak.",
        0,
        "Aynı birimdeki ölçüler karşılaştırılır."
      ],
      [
        "Beklenen dosya adlarıyla çıkarılan dosya adlarını eşlemek.",
        1,
        "Bu kontrol eksik veya fazladan dosyayı gösterir."
      ],
      [
        "Çıkarılan çizimi açıp doğru biçimde görüntülendiğini görmek.",
        2,
        "Dosyanın gerçekten kullanılabildiği sınanır."
      ]
    ],
    "challenge": "Öğretmenin verdiği deneme dosyalarıyla bir gönderim paketi oluştur veya örnek kayıt üzerinden paket kontrol formu doldur. Önceki boyutu, arşiv boyutunu, beklenen adları ve açma sonucunu kaydet.",
    "peer": "Eşin forma bakarak gönderime izin verip vermeyeceğini gerekçelendirsin. Bir dosya eksikse arşivi yeniden oluşturma ve yeniden sınama adımlarını ekle.",
    "exemplar": "Arşiv 180 KB daha küçük. Listede altı dosya varken klasörde beş dosya buldum. İkinci çizimi ekleyip paketi yeniden oluşturacağım; sonra yeni bir klasöre çıkararak altı dosyanın adını kontrol edeceğim.",
    "teacher": "“En küçük arşiv en iyidir” diyen öğrenciye içinden dosya çıkarılmış küçük arşivi gösterin. Birimleri aynı tutmak için boyut çizelgesi verin. Daha ileri gruplar fotoğraf ile metinde boyut farkının neden değişebileceğini araştıracak küçük deneme planlasın."
  },
  {
    "hook": "Okulun kitap takası afişinde çizilmiş kitap çok küçük kalmış ve çevresinde geniş boşluk var. Kulüp hem panoya hem küçük bir duyuruya uygun görsel istiyor.",
    "predict": "Görseli kırpınca ve tümünü küçültünce kitap çizimine ne olur?",
    "model": "Özgün çizimi saklayıp iki kopya çıkarırım. İlkinde kitabın çevresindeki boş alanı kırparım. İkincide tüm resmin ölçülerini orantılı küçültürüm. İlk kopyada kenarlar değişirken ikinci kopyada boşluk da kitap da birlikte küçülür. Hangi kopyanın hangi duyuruya uygun olduğuna kullanım amacıyla karar veririm.",
    "evidence": [
      [
        "Pano ölçüsü",
        "Yatay afiş alanı 600 × 400 piksel olarak planlandı."
      ],
      [
        "Sembol taslağı",
        "Kitap çizimi ortada, beyaz boşluk çizimin dört yanında geniş yer kaplıyor."
      ],
      [
        "Küçük ekran isteği",
        "İkinci sürümde resmin bütünü görünmeli ve yatay oran korunmalı."
      ]
    ],
    "labels": [
      "Kırpma",
      "Boyutlandırma",
      "Çizim"
    ],
    "sort": [
      [
        "Yalnız soldaki gereksiz boşluğu kaldırmak.",
        0,
        "Seçilen alan dışında kalan kenar çıkarılır."
      ],
      [
        "Bütün görseli oranını koruyarak 300 × 200 yapmak.",
        1,
        "Genişlik ve yükseklik birlikte değiştirilir."
      ],
      [
        "Kitabın üzerine yeni bir yaprak simgesi eklemek.",
        2,
        "Var olmayan bir öğe oluşturuluyor."
      ]
    ],
    "challenge": "Bir kapak görseli çiz ve özgün dosyayı sakla. Kırpılmış pano kopyası ile orantılı küçültülmüş ekran kopyası üret. İki dosyanın en, boy ve kullanım yerini küçük bir tabloda göster.",
    "peer": "Eşin dosya adlarını görmeden hangisinin kırpıldığını seçsin. Seçimine görseldeki bir ayrıntıyı kanıt göstersin. Yanlış anlamışsa kıyaslamak için özgün çizimi de tabloya ekle.",
    "exemplar": "600 × 400 özgün çizimde boş sağ kenarı kaldırıp pano kopyasını oluşturdum. İkinci dosyada tüm resim 300 × 200 oldu. Kitabın kapağı iki kopyada da tam, ancak yalnız ikinci kopyada özgün çevre bütünüyle görülüyor.",
    "teacher": "Kırpmayı yakınlaştırma sanan öğrenciye iki kopyada dış kenardaki bir işaretin kalıp kalmadığını sorun. Kâğıtta pencere biçimli kart kullanarak önce alan seçin. İleri çalışmada oran korunmadığında dairenin nasıl değişeceğini denetin."
  },
  {
    "hook": "Kütüphanenin iade kutusu rafların arkasında kalıyor. İlk kez gelen bir öğrenciye yardım edecek üç karelik görsel öykü gerekiyor.",
    "predict": "Hedef okurun hangi bilgiyi önceden bildiğini varsayarsan öykü anlaşılmaz hâle gelebilir?",
    "model": "Önce son eylemi belirlerim: öğrenci kitabını kutuya bırakacak. İlk karede kitapla gelen öğrencinin yol ayrımında durduğunu çizerim. İkinci karede kendi bulunduğu yerden görebileceği kutu işaretini eklerim. Son karede kitabın kutuya girdiği görülür. Bir okur ikinci karede hangi yöne gideceğini söyleyemiyorsa oku değiştiririm.",
    "evidence": [
      [
        "Okur notu",
        "Yeni öğrenci kutunun rengini ve raf numaralarını henüz bilmiyor."
      ],
      [
        "Mekân krokisi",
        "Girişten sonra solda danışma masası, sağda iki raf var. Kutu danışma masasının yanında."
      ],
      [
        "Okur denemesi",
        "İlk taslağı gören iki öğrenci, yön oku raflara baktığı için sağa döndü."
      ]
    ],
    "labels": [
      "İhtiyaç",
      "Öykü adımı",
      "Düzeltme kanıtı"
    ],
    "sort": [
      [
        "İlk kez gelenlerin kutuyu bulmak için yardım istemesi.",
        0,
        "Görselin çözmesi beklenen güçlüğü açıklar."
      ],
      [
        "Karakterin danışma masasındaki oku takip etmesi.",
        1,
        "Öykü içinde gerçekleşen bir eylemdir."
      ],
      [
        "Üç okurun ikisinin aynı kareyi ters yorumlaması.",
        2,
        "Tasarımın hangi parçasının değişmesi gerektiğini gösterir."
      ]
    ],
    "challenge": "Spor malzemesi iade köşesi için üç karelik yeni bir senaryo hazırla. Karakter, yer ve amaç belli olsun. Her kareye en fazla bir hareket çiz ve okurun izlemesini istediğin yolu göster.",
    "peer": "Kareleri arkadaşına karışık sırada ver. Sıraya koymasını ve her karede yapılan işi söylemesini iste. Sıra karıştıysa karakterin elindeki nesneyi veya yer işaretini belirginleştir.",
    "exemplar": "İlk karede öğrenci elinde topla salon kapısında. İkinci karede kapıdaki top simgeli yön işaretini izliyor. Üçüncü karede topu görevlinin yanındaki sepete bırakıyor. Son karede sepet görünür olunca eylem tamamlanıyor.",
    "teacher": "Süsleme yapmakla sorunu çözmeyi karıştıranlara “Son karede okur ne yapabilmeli?” diye sorun. Çöp adam ve oklarla çizimi kolaylaştırın. İleri gruplar aynı olayı metinsiz anlatıp ikinci bir okur grubuyla sınasın."
  },
  {
    "hook": "Panoya asılacak iade yönergesinde kırmızı ve yeşil iki kutu var. Bir arkadaşın siyah-beyaz çıktıda kutuları ayırt edemiyor.",
    "predict": "Bir görseli renkleri kullanmadan da nasıl anlaşılır kılabilirsin?",
    "model": "İki kutunun arasındaki farkı yalnız renge bırakmışım. Birine kitap simgesi ve “kitap”, ötekine dergi simgesi ve “dergi” eklerim. Sonra küçük boyutta başlıkların okunup okunmadığına bakarım. Görseli bir dosya olarak dışa aktarır ve o dosyayı açarım. Oklar kesilmemişse ve kişi doğru kutuyu seçebiliyorsa tasarım amacına hizmet eder.",
    "evidence": [
      [
        "İlk taslak",
        "İki kutu aynı biçimde, biri yeşil öteki kırmızı; yazı ve simge yok."
      ],
      [
        "Okur sorusu",
        "Siyah-beyaz kopyada dergilerin nereye bırakılacağı soruluyor."
      ],
      [
        "Dışa aktarma raporu",
        "Üç karelik dosya açılıyor fakat son karenin sağındaki ok yarım kalmış."
      ]
    ],
    "labels": [
      "Anlaşılırlık",
      "Teknik kontrol",
      "Düzeltme"
    ],
    "sort": [
      [
        "Sınıf arkadaşının derginin hangi kutuya gideceğini açıklaması.",
        0,
        "Görselin mesajını okurun anlayıp anlamadığı görülür."
      ],
      [
        "Kaydedilen PNG dosyasını açıp tüm kenarları incelemek.",
        1,
        "Çıktının eksiksiz oluşup oluşmadığı kontrol edilir."
      ],
      [
        "Kesilmiş oku ortaya kaydırıp dosyayı yeniden dışa aktarmak.",
        2,
        "Gözlenen kusura yönelik değişiklik yapılır."
      ]
    ],
    "challenge": "Dört malzemeden ikisi için bir ayırma görseli hazırla: kâğıt, plastik, kitap veya dergi. İki farklı simge, kısa etiket ve bir karar oku kullan. Düzenleme kopyası ile paylaşım kopyasını sakla.",
    "peer": "Eşin renk adlarını kullanmadan doğru bölmeleri tarif etsin. Bir malzeme yanlış seçilirse simgeni veya etiketi değiştir. Dosyayı yeniden açıp son okların görünürlüğünü kontrol et.",
    "exemplar": "Kitap ve dergi için ayrı etiketlerle kapak simgeleri çizdim. Bir kitap tutan okur uzun kitaba benzeyen simgeye ve “kitap” yazısına bakarak doğru bölmeyi seçti. Okun ucu kenara dayandığı için içeri taşıdım.",
    "teacher": "Yalnız görüntü güzelliğine odaklanan gruba tek bir kullanıcı görevi verin: “Dergiyi nereye koyarsın?” Hazır boş kutu şablonu kullanın. İleri gruplar hem küçük ekran hem siyah-beyaz baskıda deneme yapsın."
  },
  {
    "hook": "Bir spor kulübünün buluşma notu tek bir uzun satırdan oluşuyor. Saat, malzemeler ve yer aynı biçimde yazıldığı için okuyucular soruları yanıtlayamıyor.",
    "predict": "Yalnız başlığa uygulanacak bir biçim değişikliğinin tüm belgeyi etkilemesini nasıl önlersin?",
    "model": "“Bahçe Oyunları” sözlerini seçip başlık biçemi uygularım. Alt satırdaki “Çarşamba 12.30, bahçe” cümlesi normal paragraf kalır. Su şişesi ve şapka için ayrı maddeler oluştururum. Listeye üçüncü bir öğe ekleyip numara veya işaretin kendiliğinden geldiğini görürüm. Yaptığım işlemin kapsamını kontrol ederek kaydederim.",
    "evidence": [
      [
        "Özgün not",
        "Bahçe Oyunları. Çarşamba 12.30, bahçe. Su şişesi ve şapka getir."
      ],
      [
        "Editör isteği",
        "Başlık belirgin, yer ve zaman tek paragraf, malzemeler iki ayrı madde olsun."
      ],
      [
        "Okur gözlemi",
        "Eski belgede önemi vurgulamak için her kelime koyu yazılmış."
      ]
    ],
    "labels": [
      "Başlık",
      "Paragraf",
      "Liste"
    ],
    "sort": [
      [
        "Etkinliğin adını tek satırda belirgin göstermek.",
        0,
        "Belgeye ad veren metin başlık görevi yapar."
      ],
      [
        "Buluşma zamanı ve yerini bir cümlede açıklamak.",
        1,
        "Birbiriyle bağlantılı bilgiler birlikte okunur."
      ],
      [
        "Çantaya konacak eşyaları alt alta işaretlerle vermek.",
        2,
        "Ayrı öğeler hızlıca kontrol edilebilir."
      ]
    ],
    "challenge": "Kurgu bir sanat kulübü için dört bölümlü çalışma belgesi hazırla: başlık, tarih-yer cümlesi, üç malzeme ve kapanış cümlesi. Bir öğeyi düzenle ve geri al kullanarak ilk hâline getir.",
    "peer": "Eşin belgedeki bir malzeme adını seçip yalnız o sözcüğü vurgulasın. Diğer bölümler de değiştiyse seçim sınırını inceleyip yeniden uygulasın.",
    "exemplar": "“Renkli Baskı Atölyesi” başlığının altında “Perşembe, 14.00, görsel sanatlar sınıfı” yer alır. Malzemeler kâğıt, silgi ve kurşun kalem olarak üç maddedir. “Malzemelerini ders başlamadan hazırla” kapanış paragrafıdır.",
    "teacher": "Madde işaretini elle her satıra koyanlara listenin ortasına bir öğe ekletin. Seçim zorluğu varsa tek sözcükle başlayın. İleri gruplar düz metin ile kelime işlemcide aynı düzeni güncellemenin kaç işlem gerektirdiğini karşılaştırsın."
  },
  {
    "hook": "Okulun oyun değişim günü için bir rehber hazırlanıyor. Bir taslakta saat, başka birinde giriş yeri eksik. Yeni belgeden okuyan herkes aynı yere, aynı zamanda ulaşabilmeli.",
    "predict": "Bir belgenin eksiksiz olduğunu yalnız görünüşüne bakmadan nasıl test edebilirsin?",
    "model": "Önce okurun soracağı üç soruyu yazarım: Nerede, ne zaman, ne getireceğim? Etkinlik kartındaki bilgileri metne yerleştiririm. Sonra bir arkadaşımın yanıtları benim yardımıma ihtiyaç duymadan bulmasını izlerim. Arkadaşım saati göremezse saat bilgisini ilgili cümleye taşırım. Son sürümü baskı önizlemesinde bir sayfa olarak kontrol ederim.",
    "evidence": [
      [
        "Etkinlik kartı",
        "Oyun Değişimi cuma günü 13.10’da çok amaçlı salonda başlayacak."
      ],
      [
        "Katılım kuralı",
        "Her katılımcı bir masa oyunu ve içindeki parçaları gösteren küçük bir liste getirir."
      ],
      [
        "Deneme çıktısı",
        "Taslakta “13.10” yazısı ikinci sayfaya tek başına taşmış."
      ]
    ],
    "labels": [
      "Gerekli içerik",
      "Sayfa düzeni",
      "Okur sınaması"
    ],
    "sort": [
      [
        "İlk paragrafta buluşmanın yerini yazmak.",
        0,
        "Yer, katılım için gereken bilgidir."
      ],
      [
        "Boş satırları azaltıp saati metinle aynı sayfaya almak.",
        1,
        "Çıktının sayfa üzerindeki yerleşimi düzeltilir."
      ],
      [
        "Bir arkadaştan iki katılım koşulunu metinden bulmasını istemek.",
        2,
        "Okur verilen işi belgeyi kullanarak yapar."
      ]
    ],
    "challenge": "Etkinlik kartlarından tek sayfalık bir katılım rehberi oluştur. Başlık, yer-zaman cümlesi, katılımcı listesi ve küçük bir işaret kullan. Önizleme kontrolünden sonra son sürümü kaydet.",
    "peer": "Arkadaşın rehbere bakarak yer, saat ve getirilecek iki öğeyi ayrı bir kâğıda yazsın. Yanıtlarını etkinlik kartıyla karşılaştır. Eksik bilgi için belgeyi güncelle.",
    "exemplar": "Oyun Değişimi, cuma 13.10’da çok amaçlı salonda. Getirilecekler bir masa oyunu ve parça listesidir. Önizlemede saatin alt satırda kaybolduğunu görünce gereksiz boşlukları kaldırıp tüm bilgileri tek sayfaya yerleştirdim.",
    "teacher": "Ürünü yalnız süs sayısıyla değerlendirenlere dört bilgiyi süre tutmadan buldurun. Destek için başlık ve liste yerleri ayrılmış boş sayfa verin. İleri gruplar aynı metni büyük puntoda bir sayfaya sığdırmak için gereksiz tekrarları belirlesin."
  },
  {
    "hook": "Eko-kulüp okulda kâğıt toplama köşesini tanıtacak. Üç slayt ve iki dakika var. Dinleyicinin sunum sonunda doğru kutuyu bulması bekleniyor.",
    "predict": "Her slayta bir paragraf doldurmak, dinleyicinin doğru kutuyu bulmasına gerçekten yardım eder mi?",
    "model": "İlk slaytta sınıfta biriken temiz kâğıtları gösteririm. İkinci slaytta kâğıtların toplanacağı mavi etiketli kutuyu çizer ve konumunu yazarım. Üçüncü slaytta örnek bir kâğıdın kutuya bırakılmasını gösteririm. Sunum modunda ikinci slaytı uzaktan okuyamazsam yazıyı büyütmek için gereksiz sözcükleri azaltırım. Son provada dinleyicinin kutunun yerini söylemesini isterim.",
    "evidence": [
      [
        "Dinleyici kartı",
        "Yeni öğrenciler geri dönüşüm kutusunun giriş kapısına yakın olduğunu bilmiyor."
      ],
      [
        "Süre kartı",
        "Üç slayt gösterilecek ve en fazla iki dakika konuşulacak."
      ],
      [
        "Prova notu",
        "Ön sıradaki iki öğrenci yeri okudu, arka sıradaki öğrenci küçük yazıyı seçemedi."
      ]
    ],
    "labels": [
      "İçerik planı",
      "Sunum düzenleme",
      "Prova ve değerlendirme"
    ],
    "sort": [
      [
        "Her slayt için tek bir ana fikir yazmak.",
        0,
        "Mesajların görevini sunumu hazırlamadan önce belirlersin."
      ],
      [
        "Konum satırını büyütüp altındaki gereksiz süsü kaldırmak.",
        1,
        "Slaytın görünümü ve okunabilirliği değiştirilir."
      ],
      [
        "Dinleyiciden sunum sonunda kutunun yerini tarif etmesini istemek.",
        2,
        "Anlatımın amacına ulaşıp ulaşmadığını sınarsın."
      ]
    ],
    "challenge": "Okulda malzeme ödünç alma köşesini tanıtacak üç slayt hazırla. İlkinde ihtiyacı, ikincide yeri, üçüncüde alma ve geri bırakma işini göster. Sunum dosyasını açılır biçimde kaydet.",
    "peer": "Eşine sunumu göster ve “Nereden alır, ne zaman geri verirsin?” diye sor. Eksik yanıtın hangi slayttan kaynaklandığını birlikte bulun. İkinci provadan önce o slaytı değiştir.",
    "exemplar": "İlk slayta “Silgimi evde unuttum” diyen bir öğrenci çizdim. İkinci slayt sınıf kitaplığının yanındaki ödünç kutusunu gösteriyor. Üçüncü slaytta “Alırken çizelgeye işaret koy, ders sonunda kutuya bırak” yazıyor. Arkadaşım yer bilgisini göremediği için ikinci slayttaki başlığı büyüttüm.",
    "teacher": "Çok geçiş eklemenin iyi sunum anlamına geldiğini düşünenlere iki slaytı geçişsiz deneyip bilgiyi buldurun. Üç boş sayfaya önce başlık yazdırın. İleri gruplar aynı mesajı bir dakikaya indirirken hangi ayrıntıları koruyacaklarını gerekçelendirsin."
  }
];
