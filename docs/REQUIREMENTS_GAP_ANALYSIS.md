# NİYET — İstenen kapsam / mevcut uygulama fark analizi

Bu belge, ilk ürün talebindeki Web + Mobil ve Supabase kararları ile 2026-11-29 tarihli `main` dalındaki Android uygulamasını karşılaştırır.

## İlk talepte istenen ürün

- Web PWA ve Android/iOS mobil deneyimi (both).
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
| Kur’an ve Türkçe meal | Kısmen mevcut | Sure numarası doğrulaması ve kayıtlı sureye dönme düzeltmesi bu dalda yapıldı; cihazda test edilmeli |
| Özel dualar | İlk sürüm mevcut | 6 Kur’an duası; Arapça, okunuş, anlam, sure/ayet kaynağı, arama ve favori. Kapsamlı dua kütüphanesi henüz değil |
| Zikirmatik | Mevcut, UX iyileştirmesi gerekli | Sayaç, hedef ve ad alanı mevcut |
| Dini hikâyeler | İlk sürüm mevcut | 3 Kur’an kıssası özeti ve ayet referansı; kapsamlı hikâye kütüphanesi henüz değil |
| AI dini soru-cevap | İlk bağlantı kodlandı; anahtar bekliyor | Mobil ekran Supabase Edge Function `niyet-assistant` çağırıyor. Function source is included; `OPENAI_API_KEY` secret is required before live answers. |
| AI şarkı ve klip stüdyosu | Kısmi | Prompt builder, native share and official Suno/Google Flow handoff. Provider API generation, job queue, storage and export remain outstanding. |
| Supabase auth / eşitleme | Kısmen mevcut | E-posta auth, kullanıcı bazlı tablo eşitleme; çoklu cihaz alan bazlı çakışma çözümü yok |
| Web uygulaması | PWA mevcut, kapsam kısmi | `docs/pages/app` altında HTML/CSS/JS, manifest ve service worker var; namaz, Kur’an, zikir, plan, dua, hikâye, kıble ve hesap/senkronizasyon ekranları mevcut. AI asistan ve Stüdyo yalnızca bilgilendirme ekranı; gerçek üretim yok. Web-mobil özellik eşitliği ve canlı yayın doğrulaması ayrıca yapılmalı |
| UI sistemi / gezinme | İyileştirildi, eksikler var | Ortak tema, kart/buton stilleri, dokunma geri bildirimi ve 5 ana sekme eklendi; erişilebilirlik ve uçtan uca ekran testleri hâlâ gerekli |

## Bu dalda yapılan ilk düzeltmeler

- Ortak, daha tutarlı bir mobil görsel tema eklendi.
- Kartlar, giriş alanları, butonlar, takvim hücreleri ve alt gezinme görsel olarak iyileştirildi.
- Butonlara basılma geri bildirimi eklendi.
- Alt gezinme beş ana alana sadeleştirildi; ikincil modüller “Daha fazla” ekranına taşındı.
- Ana sayfaya belirgin karşılama/niyet alanı eklendi.
- Kıble açısı ve mesafesi hesaplama eklendi (canlı pusula değil).
- Altı Kur’an duası için Arapça, okunuş, anlam, ayet referansı, arama ve yerel favoriler eklendi.
- Üç Kur’an kıssası için kaynak referanslı kısa okuma ekranları eklendi.
- Kur’an okuma konumu sayısal sure kimliğiyle doğrulanıp kaydediliyor.

## Yayın öncesi tamamlanması gereken ürün işleri

1. Kıble ekranına cihaz pusulası/başlık sensörü ve canlı yön oku eklenmesi.
2. Dua kütüphanesinin genişletilmesi ve içeriklerin uzman kontrolünden geçirilmesi.
3. Dini hikâyeler koleksiyonunun genişletilmesi ve editoryal kaynak denetimi.
4. AI dini asistan için Supabase Edge Function, sunucu tarafı sağlayıcı anahtarı, kaynak gösterimi, güvenlik sınırları ve hata/limit yönetimi.
5. NİYET Stüdyo için gerçek üretim sağlayıcısı, iş kuyruğu, kullanıcı kredisi/limitleri, Storage, durum takibi ve dışa aktarma. API sağlayıcı hesabı/anahtarı olmadan üretim tamamlanmış sayılamaz.
6. Mevcut Web PWA ile Android/iOS mobil arasında tasarım/işlev eşitliğinin tamamlanması ve web dağıtımının doğrulanması.
7. Ekran, erişilebilirlik, çevrimdışı kullanım ve uçtan uca testler.
8. İki cihazda auth/senkronizasyon ve veri çakışması testleri.

## Yayın kararı

Bu sürüm ilk kapsamın tamamı değildir. Dahili test yalnızca teknik ön kontrol içindir; canlı pusulalı kıble, genişletilmiş içerik kütüphaneleri, AI asistan ve NİYET Stüdyo tamamlanmadan uygulama “tamamlandı” veya üretime hazır olarak tanımlanmamalıdır.


## AI bağlantısı — bu PR

- `supabase/functions/niyet-assistant/index.ts` provides authenticated, JWT-verified religious Q&A using the OpenAI Responses API.
- The function rejects anonymous requests, validates question length, keeps the provider key server-side and returns a clear 503 until `OPENAI_API_KEY` is configured.
- Mobile AI Q&A invokes the function only for a signed-in Supabase user.
- Music/video studio builds prompts and shares them through the Android share sheet; it opens the official Suno and Google Flow pages. It does not claim to generate media inside NİYET without provider API credentials.


## Yeni entegrasyon durumu

- `niyet-assistant` Supabase Edge Function canlı projeye JWT doğrulaması açık şekilde dağıtıldı. `OPENAI_API_KEY` eklenene kadar endpoint güvenli biçimde 503 döndürür.
- Mobil NİYET AI ekranı giriş yapmış kullanıcıdan soru alır ve Edge Function'ı çağırır.
- Stüdyo Android paylaşım menüsüyle özgün müzik/klip promptu paylaşır ve Suno / Google Flow resmi sayfalarına yönlendirir; otomatik medya üretimi değildir.
