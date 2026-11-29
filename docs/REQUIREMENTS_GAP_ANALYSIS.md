# NİYET — İstenen kapsam / mevcut uygulama fark analizi

Bu belge, ilk ürün talebindeki Web + Mobil ve Supabase kararları ile 2026-11-29 tarihli `main` dalındaki Android uygulamasını karşılaştırır.

## İlk talepte istenen ürün

- Web ve Android/iOS mobil deneyimi (both).
- Sade, huzurlu, tutarlı, modern ve profesyonel arayüz.
- Namaz vakitleri, kıble, Kur’an-ı Kerim, özel dualar, zikirmatik, dini hikâyeler.
- Yapay zekâ destekli dini soru-cevap.
- Yapay zekâ destekli şarkı/söz ve klip üretim stüdyosu.
- Modüllerin gerçek işlevleri; tıklanabilir, anlaşılır kontroller; Supabase backend ve güvenli kullanıcı verisi.

## 2026-11-29 main dalında doğrulananlar

| Alan | Durum | Kanıt / not |
|---|---|---|
| Android Expo uygulaması | Kısmen mevcut | `mobile/v0.36-complete-suite` |
| Ana özet / günlük niyet | Kısmen mevcut | Yerel SQLite olay kaydı; niyet geçmişi için ayrı kullanıcı ekranı yok |
| Namaz takibi / takvim | Mevcut, test edilmeli | SQLite kayıtları ve aylık görünüm |
| Konuma göre namaz vakitleri | Kısmen mevcut | Aladhan API + foreground location; yerel takvimle eşleşme ve şehir seçimi eksik |
| Kıble | Kısmen mevcut | Konumdan derece ve mesafe hesaplanıyor; canlı pusula sensörü/yön oku henüz yok |
| Kur’an ve Türkçe meal | Kısmen mevcut | Sure numarası ile okuma konumu kaydı arasında hata vardı; bu dalda düzeltiliyor |
| Özel dualar | İlk sürüm mevcut | 6 Kur’an duası; Arapça, okunuş, anlam, sure/ayet kaynağı, arama ve favori. Kapsamlı dua kütüphanesi henüz değil |
| Zikirmatik | Mevcut, UX iyileştirmesi gerekli | Sayaç, hedef ve ad alanı mevcut |
| Dini hikâyeler | İlk sürüm mevcut | 3 Kur’an kıssası özeti ve ayet referansı; kapsamlı hikâye kütüphanesi henüz değil |
| AI dini soru-cevap | Eksik | Sohbet ekranı ve güvenli sunucu tarafı model bağlantısı yok |
| AI şarkı ve klip stüdyosu | Eksik | Üretim akışı, sağlayıcı bağlantısı, dosya saklama ve dışa aktarma yok |
| Supabase auth / eşitleme | Kısmen mevcut | E-posta auth, kullanıcı bazlı tablo eşitleme; çoklu cihaz alan bazlı çakışma çözümü yok |
| Web uygulaması | Eksik | Depoda web uygulaması / web build bulunmuyor |
| UI sistemi / gezinme | Yetersiz | Tek dosyalı ekran yapısı, ikon/erişilebilirlik/etkileşim standardı ve otomatik ekran testleri yok |

## Bu dalda yapılan ilk düzeltmeler

- Ortak, daha tutarlı bir mobil görsel tema eklendi.
- Kartlar, giriş alanları, butonlar, takvim hücreleri ve alt gezinme görsel olarak iyileştirildi.
- Butonlara basılma geri bildirimi eklendi.
- Alt gezinme etiketlerine görsel işaretler eklendi.
- Kur’an okuma konumu artık sure adını değil, sayısal sure kimliğini saklayacak; kaldığın sureye dönüş bu kimlikle çalışacak.

## Yayın öncesi tamamlanması gereken ürün işleri

1. Kıble hesaplama ve pusula ekranı.
2. Kaynak ve referans bilgisi bulunan dualar kütüphanesi, arama ve favoriler.
3. Dini hikâyeler kütüphanesi ve okuma deneyimi.
4. AI dini asistan için Supabase Edge Function, sunucu tarafı sağlayıcı anahtarı, kaynak gösterimi, güvenlik sınırları ve hata/limit yönetimi.
5. NİYET Stüdyo için gerçek üretim sağlayıcısı, iş kuyruğu, kullanıcı kredisi/limitleri, Storage, durum takibi ve dışa aktarma. API sağlayıcı hesabı/anahtarı olmadan üretim tamamlanmış sayılamaz.
6. Web uygulaması ve mobil ile ortak tasarım/işlev eşitliği.
7. Ekran, erişilebilirlik, çevrimdışı kullanım ve uçtan uca testler.
8. İki cihazda auth/senkronizasyon ve veri çakışması testleri.

## Yayın kararı

Bu sürüm ilk kapsamın tamamı değildir. Dahili test yalnızca teknik ön kontrol içindir; web, canlı pusulalı kıble, genişletilmiş içerik kütüphaneleri, AI asistan ve NİYET Stüdyo tamamlanmadan uygulama “tamamlandı” veya üretime hazır olarak tanımlanmamalıdır.
