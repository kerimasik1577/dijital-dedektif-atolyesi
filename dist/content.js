'use strict';
const MODULE = {
  steps:['Ön kontrol','İddia mı, görüş mü?','Birlikte inceleyelim','Vaka: Eski duyuru','Vaka: Kopya kaynaklar','Vaka: Kanıt yeterli mi?','Kanıt dosyanı yaz','Son kontrol ve rapor'],
  times:[6,10,12,12,12,10,10,8],
  verdicts:['Destekleniyor','Çürütülüyor','Kanıt yetersiz'],
  practice:[
    {title:'Eski duyuru',claim:'Yıldız Okulu kütüphanesi 11 Mart Cuma kapalı.',sources:[
      ['A','Ekran görüntüsü','11 Mart 2022','Okulun geçmiş yıl duyurusu: 11 Mart 2022’de bakım nedeniyle kapalı.'],
      ['B','Okul kütüphanesi takvimi','11 Mart 2033 · güncel','Bugün kütüphane 09.00–16.00 arası açık.'],
      ['C','Kütüphane masasındaki kayıt','11 Mart 2033 · güncel','Bugün saat 10.00’da ödünç verme başlamış. Kayıt güncel takvimi destekliyor.']],
      right:1,required:['B','C'],extra:['A'],why:'Eski duyuru gerçek olabilir ama bugünü kanıtlamaz. Güncel takvim ve işlem kaydı bugünkü iddiayı çürütüyor. Senaryo tarihi 11 Mart 2033.'},
    {title:'Kopya kaynaklar',claim:'Yarın okulun bahçesinde satranç turnuvası var.',sources:[
      ['A','Sınıf sohbeti','12 Nisan · bugün','Turnuva kesin var! Kaynak: Okul Panosu blogu.'],
      ['B','Okul Panosu blogu','12 Nisan · bugün','Bir öğrenci duyduğunu yazmış; tarihli program, görevli onayı veya belge yok.'],
      ['C','Etkinlik takvimi','12 Nisan · bugün','Yarın için liste henüz yayınlanmadı.'],
      ['D','Sınıfın ikinci sohbet grubu','12 Nisan · bugün','İlk grup mesajını aynen tekrar ediyor.']],
      right:2,required:['B','C'],extra:['A','D'],why:'Üç paylaşım aynı söylentiyi tekrar ediyor. Takvim henüz yayımlanmadığı için kayıt yokluğu da turnuvanın iptal olduğunu göstermez. Karar: kanıt yetersiz.'},
    {title:'Kanıt yeterli mi?',claim:'Bilim kulübü sergisi 21 Mayıs günü 14.00’te spor salonunda açılacak.',sources:[
      ['A','Kulüp koordinatörünün duyurusu','20 Mayıs · güncel','Açılış 21 Mayıs, saat 14.00, spor salonu.'],
      ['B','Salon rezervasyon kaydı','20 Mayıs · güncel','Salon yönetimi açılışı 21 Mayıs, saat 14.00 olarak kaydetmiş.'],
      ['C','Öğrenci paylaşımı','20 Mayıs · güncel','Bence sergi okulun en eğlenceli etkinliği olacak.']],
      right:0,required:['A','B'],extra:['C'],why:'Kulübün güncel duyurusu ve salon yönetiminin ayrı kaydı aynı tarih, saat ve yeri destekliyor. Öğrencinin görüşü bu ayrıntıların kanıtı değil.'}
  ],
  pre:[
    ['“Yarın okul kütüphanesi saat 10.00’da açılacak.” Bu cümle ne tür bir ifadedir?',['Doğrulanabilir iddia','Kişisel görüş','İkisi de değil'],0,'Saat bilgisi kayıtla kontrol edilebilir. Doğrulanabilir olması, doğru olduğu anlamına gelmez.'],
    ['Eski bir açılış saatini paylaşıyorlar. Önce neye bakarsın?',['Beğeni sayısına','Duyurunun kaynağına ve tarihine','Fotoğrafın rengine'],1,'Kaynak ve tarih, içeriğin güncel olma olasılığını değerlendirmeni sağlar.'],
    ['İki hesap aynı gönderiyi aynen paylaşıyor. Kaç bağımsız kaynak var?',['İki','Üç','İkinci bağımsız kaynak henüz yok'],2,'Tekrar paylaşım yeni kanıt değildir.'],
    ['Resmî program henüz yok ve başka kanıt bulamadın. Ne dersin?',['Kesin doğru','Kanıt yetersiz; şimdilik paylaşmam','Kesin yanlış'],1,'Yetersiz kanıt doğru veya yanlış demek için gerekçe değildir.']
  ],
  post:[
    ['“Bilim sergisi yarın saat 14.00’te açılıyor.” Bu cümle nedir?',['Kişisel görüş','Doğrulanabilir iddia','İstek'],1,'Tarih ve saat kayıtlarda kontrol edilebilir.'],
    ['Tarihi görünmeyen bir etkinlik görselini neyle doğrularsın?',['Güncel organizatör duyurusu ve yayımlanma tarihi','Yorum sayısı','Görselin kalitesi'],0,'Tarihi ve asıl duyuruyu kontrol etmek, eski içeriği yeniden paylaşma riskini azaltır.'],
    ['İki blog aynı basın metnini kaynak gösteriyor. Ne bulman gerekir?',['Metni yeniden yazan bir üçüncü blog','Daha çok yorum','Aynı metne dayanmayan, ayrı kanıt'],2,'Bağımsız bir kayıt aynı metni tekrarlamaktan farklıdır.'],
    ['Bir turnuva tarihi için ne güncel kayıt ne doğrulama buldun. Ne yaparsın?',['Kanıt yetersiz der ve paylaşmayı ertelerim','Kesin yanlış derim','Doğruymuş gibi paylaşırım'],0,'Tahmin yerine belirsizliği belirtip yeni kanıt beklemek gerekir.']
  ],
  sorts:[
    ['“Atölye saat 09.30’da başlayacak.”',['Doğrulanabilir iddia','Görüş'],0,'Programda kontrol edilebilir.'],
    ['“Bu, haftanın en eğlenceli dersi.”',['Doğrulanabilir iddia','Görüş'],1,'“En eğlenceli” burada kişisel bir değerlendirmedir.'],
    ['“Sınıf panosunda 12 afiş var.”',['Doğrulanabilir iddia','Görüş'],0,'Afişler sayılarak kontrol edilebilir.']
  ],
  transfer:{claim:'Çarşamba günü okulun kitap takası etkinliği iptal edildi.',sources:[
    ['A','İsimsiz sohbet mesajı','Salı','“Yarın kesin iptal” yazıyor; kimden duyulduğu belirtilmiyor.'],
    ['B','Organizatörün güncel duyurusu','Salı, 15.00','Kitap takası Çarşamba 12.30’da yapılacak.'],
    ['C','Çok amaçlı salonun rezervasyon çizelgesi','Salı, 16.00','Çarşamba 12.30 kitap takası rezervasyonu aktif.'],
    ['D','Önceki aya ait ilan','Geçen ay','Önceki kitap takasının yağmur nedeniyle iptal edildiğini duyuruyor.']],right:1},
};
if (typeof module !== 'undefined') module.exports = MODULE;
