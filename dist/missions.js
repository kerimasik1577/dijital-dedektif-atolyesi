'use strict';
const GAME = {
  cards: [
    {
      title: 'Tarihe bak', icon: 'calendar', summary: 'Bu bilgi ne zaman yazıldı?',
      example: 'Geçen yılın “Şenlik iptal” duyurusu bugün yeniden gönderildi. Paylaşım yeni olsa bile duyuru geçen yıla ait.',
      question: 'Hangi tarihi kontrol edersin?',
      options: ['Duyurunun kendi tarihini', 'Yalnız mesajın gönderildiği saati'],
      correct: 0, feedback: 'Duyurunun tarihi, bilginin hangi yıla ait olduğunu gösterir.'
    },
    {
      title: 'Kaynağı bul', icon: 'source', summary: 'Bu bilgiyi ilk kim verdi?',
      example: 'Ece okulun duyurusunu sınıf grubuna gönderdi. Deniz de Ece’nin mesajını paylaştı. İki paylaşım da okulun aynı duyurusuna dayanıyor.',
      question: 'Bu örnekte kaç ayrı kaynak var?',
      options: ['İki', 'Bir'],
      correct: 1, feedback: 'İki mesaj da aynı okul duyurusunu aktarıyor.'
    },
    {
      title: 'Tamamını oku', icon: 'frame', summary: 'Görmediğin bir bölüm var mı?',
      example: 'Bir fotoğrafta yalnız “Ertelendi” yazıyor. Afişin tamamında “Prova ertelendi. Gösteri bugün” yazıyor.',
      question: 'Bu afişte ne ertelenmiş?',
      options: ['Gösteri', 'Prova'],
      correct: 1, feedback: 'Tam afiş, yalnız provanın ertelendiğini söylüyor.'
    }
  ],
  missions: [
    ['?', 'Isınma', 'Üç kısa soru'],
    ['◷', 'Tarih sırası', 'Kartları sırala'],
    ['≋', 'Mesajın izi', 'Kaynağı bul'],
    ['◩', 'Eksik afiş', 'Tamamını aç'],
    ['◉', 'Paylaşım deneyi', 'Sonucu gör'],
    ['✎', 'Robot atölyesi', 'İki ipucu seç'],
    ['✓', 'Son üç soru', 'Kendini kontrol et']
  ],
  before: [
    ['Bir arkadaşın “Şenlik iptal olmuş” diyor. İlk ne yaparsın?', ['Mesajı paylaşırım', 'Okulun duyurusunu ve tarihini ararım', 'Mesajın beğeni sayısına bakarım'], 1, 'Okulun duyurusu ne olduğunu söyler. Tarihine bakınca hangi şenliği anlattığını görürsün.'],
    ['İki arkadaşın aynı okul duyurusunu paylaştı. Kaç ayrı kaynak var?', ['Bir', 'İki', 'Üç'], 0, 'İki kişi de okulun aynı duyurusunu paylaşmış.'],
    ['Afişin fotoğrafında yalnız “İPTAL” yazıyor. Neyi bilmek istersin?', ['Afişin rengini', 'Fotoğrafın kaç beğeni aldığını', 'Neyin iptal edildiğini'], 2, 'Afişin tamamını oku. Belki şenliğin yalnız bir bölümü iptal olmuştur.']
  ],
  after: [
    ['Spor salonuyla ilgili bir duyuruda “açık”, diğerinde “kapalı” yazıyor. Neye bakarsın?', ['Kaç kez paylaşıldıklarına', 'Yazının büyüklüğüne', 'Duyuruların tarihine ve hangi gün için geçerli olduklarına'], 2, 'Duyurular farklı günleri anlatıyor olabilir.'],
    ['İki hesap aynı öğrenci mesajını paylaşmış. Haberi kontrol etmek için ne ararsın?', ['Bilgiyi başka bir yoldan öğrenen birinin kaydını', 'Aynı mesajı paylaşan üçüncü bir hesabı', 'Daha çok beğeni alan bir mesajı'], 0, 'Kendi gördüğünü yazan biri ayrı bir kanıt sunabilir.'],
    ['Afişte “Prova ertelendi. Gösteri bugün” yazıyor. Arkadaşına ne dersin?', ['Gösteri ertelendi.', 'Prova ertelendi. Gösteri bugün.', 'İkisi de ertelendi.'], 1, 'Afişte değişen etkinlik prova. Gösteri aynı gün yapılacak.']
  ],
  dates: [
    ['repost', 'Sınıf mesajı', '2027 · 18 Mayıs, 10.20', 'Bir öğrenci eski afişi paylaştı ve “Şenlik iptal!” yazdı.'],
    ['old', 'Geçen yılın afişi', '2026 · 18 Mayıs, 08.00', 'Geçen yılki şenlik yağmur yüzünden iptal oldu.'],
    ['update', 'Okulun son duyurusu', '2027 · 18 Mayıs, 11.05', 'Şenlik devam ediyor. Yalnız uçan robot gösterisi iptal.'],
    ['schedule', 'İlk program', '2027 · 17 Mayıs, 15.00', 'Okul, bu yılın şenlik programını paylaştı.']
  ],
  order: ['old', 'schedule', 'repost', 'update'],
  roots: [
    ['sohbet', 'Sınıf mesajı', 'Ece “Şenlik iptal!” yazıp Okul Radar gönderisini ekledi.', 'radar'],
    ['video', 'Öğrenci videosu', 'Deniz, videoda sınıf grubundaki mesajı okudu.', 'sohbet'],
    ['salon', 'Salon görevlisinin notu', 'Görevli, salona koyduğu masaları kendi not defterine yazdı.', 'gozlem']
  ],
  origins: [['radar', 'Okul Radar gönderisi'], ['sohbet', 'Sınıf grubundaki mesaj'], ['gozlem', 'Görevlinin kendi gördüğü']],
  actions: [
    ['share', 'Hemen paylaş', 'Gruba “Şenlik iptal!” yaz.', 'Bazı öğrenciler şenliğe gelmedi. Oysa robot atölyesi devam ediyordu.'],
    ['wait', 'Önce kontrol et', 'Okulun son duyurusunu ara ve salon görevlisine sor.', 'Yanlış mesaj yayılmadı. Okul duyurusunu ve görevlinin notunu inceleyince doğru haberi yazabildin.'],
    ['correct', 'Doğru bilgiyi yaz', 'Okulun son duyurusuna göre neyin iptal olduğunu yaz.', 'Arkadaşların yalnız uçan robot gösterisinin iptal olduğunu öğrendi ve robot atölyesine gitti.']
  ],
  transfer: {
    claim: '“Robot atölyesi saat 13.00’te bahçede.” Bu mesaj doğru mu?',
    sources: [
      ['A', 'Sınıf grubu · 11.10', 'Dünkü programın fotoğrafı gönderildi. Fotoğrafta “13.00, bahçe” yazıyor.'],
      ['B', 'Atölye öğretmeni · 11.35', 'Yeni duyuru: Robot atölyesi 13.30’da okul salonunda başlayacak.'],
      ['C', 'Salon görevlisi · 11.50', 'Robot masalarını saat 13.30’daki atölye için salona kurdum.'],
      ['D', 'Öğrenci bülteni · 12.00', 'Atölye öğretmeninin duyurusunu olduğu gibi paylaştı.']
    ],
    pairs: ['B', 'C']
  }
};
if (typeof module !== 'undefined') module.exports = GAME;
