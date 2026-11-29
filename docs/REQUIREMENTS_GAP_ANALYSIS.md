# NİYET — Gereksinim matrisi ve yayın öncesi açıklar

Bu belge, 2026-11-29 tarihli ürün talebini mobil Expo uygulaması, web PWA, Supabase şeması ve bağlı servislerin gerçek durumuyla karşılaştırır. “Var” ifadesi yalnızca kodu ve bağlantısı doğrulanan işlevler için kullanılır; sağlayıcı anahtarı veya cihaz izni gerektiren özellikler ayrıca belirtilir.

## 1. Ürün mimarisi ve arayüz

| İstek | Durum | Gerçek durum |
|---|---|---|
| Web + Android | Kısmen tamamlandı | Web PWA ve Android Expo uygulaması aynı Supabase projesine bağlanıyor. iOS derlemesi ve gerçek cihaz doğrulaması henüz yapılmadı. |
| Yeşil/bej huzur teması | Mevcut | Mobil ve web açık tema, koyu tema ve sistem tercihi destekliyor. |
| Gece modu | Mevcut / cihazda doğrulanmalı | Mobil koyu yüzey ve metin stilleri, web CSS dark sınıfı eklendi. Tüm ekranlarda görsel QA gerekiyor. |
| Yazı boyutu | Mevcut / cihazda doğrulanmalı | Mobil metin ölçekleme ve web CSS font ölçeği için seçenekler var. |
| Arapça RTL | Kısmen mevcut | Arapça ayet/dua blokları sağa hizalı; tüm uygulama genelinde dinamik RTL yön değişimi yok. |
| Sade gezinme | Mevcut | Mobilde beş ana sekme ve ikincil modüller; webde karşılık gelen sayfalar bulunuyor. |

## 2. Hesap, veritabanı ve gizlilik

| İstek | Durum | Gerçek durum |
|---|---|---|
| E-posta/şifre kayıt ve giriş | Mevcut | Supabase Auth kullanılıyor. |
| Şifre sıfırlama | Mevcut | Mobil ve webde e-posta sıfırlama isteği eklendi; e-posta şablonu/redirect URL gerçek hesapta doğrulanmalı. |
| Telefon, Google ve Apple girişi | Eksik | Supabase sağlayıcı ayarları ve mobil OAuth/deep-link akışı yapılandırılmadı. |
| Kullanıcı verisi ve cihazlar arası eşitleme | Kısmen mevcut | Supabase kullanıcı durum kaydı, aktivite olayları, sohbetler, stüdyo projeleri, ses/karakter profilleri ve kayıtlı konum tabloları mevcut. Alan bazlı çakışma çözümü yok. |
| RLS / özel dosya depolama | Mevcut, politikalar incelendi | Kullanıcı tablolarında kullanıcı kimliği bazlı RLS var. niyet-private bucket özel; dosya yolları kullanıcı klasörüyle sınırlandırılıyor. |
| Hesap ve veri silme | Mevcut, uçtan uca test gerekli | Hesap silme Edge Function ve yerel veri temizleme akışı var. Gerçek hesapta doğrulanmalı. |
| Tek ekrandan ayarlar | Kısmen mevcut | Tema, yazı boyutu, namaz bildirimleri, erken uyarı ve günlük hatırlatma mobilde; webde tema, yazı boyutu ve gizlilik kontrolleri var. Web Push sunucusu yok. |

## 3. Namaz vakitleri, konum ve bildirimler

| İstek | Durum | Gerçek durum |
|---|---|---|
| Otomatik konum | Mevcut | Android foreground konum izniyle Aladhan vakit servisi çağrılıyor; web Geolocation API kullanıyor. |
| Şehir/konum seçimi | Kısmen mevcut | Şehir listesi ve kayıtlı koordinat konumları var. Serbest adres/ilçe araması ve Google Places harita içi seçici yok. |
| Birden fazla kayıtlı konum | Kısmen mevcut | Mobil Supabase kayıtlı konum tablosuna, web yerel ayara ve oturumla Supabase'e kaydedebiliyor; çoklu cihaz testleri gerekiyor. |
| İmsak, Güneş, Öğle, İkindi, Akşam, Yatsı | Mobil/web mevcut | Altı zamanın gösterimi eklendi. |
| Sıradaki namaz ve geri sayım | Mobil/web mevcut | Uygulama açıkken saniyelik sayaç hesaplanıyor; gün değişimi ve saat dilimi test edilmeli. |
| Hesaplama yöntemi | Mobil/web mevcut | Diyanet, MWL, ISNA ve Umm al-Qura seçenekleri eklendi. Yerel doğrulama gerekli. |
| Vakit bazlı bildirim | Mobil mevcut | Namaz başına aç/kapat ve erken dakika tercihi; cihazda yerel bildirim. |
| Günlük hatırlatma | Mobil mevcut | Saat seçimi ve yerel günlük bildirim. |
| Web Push | Eksik | Tarayıcı izni tek başına arka plan zamanlanmış bildirim sağlamaz; push aboneliği ve sunucu gönderim altyapısı yok. |
| Ana ekran/kilit ekranı widget'ı | Eksik | Android ve kilit ekranı widget uzantıları geliştirilmedi. |

## 4. Kur’an, dualar ve hikâyeler

| İstek | Durum | Gerçek durum |
|---|---|---|
| Sure listesi ve Arapça metin | Mevcut | AlQuranCloud üzerinden sure/ayet içeriği yükleniyor. |
| Türkçe meal | Mevcut | Diyanet Türkçe meal kaynağı kullanılıyor. |
| Son sure/ayet ve ayete geçiş | Kısmen mevcut | Sure/ayet konumu yerel ve bulut durumda saklanıyor; ayete geçiş ekranı var. Otomatik ayet takibi yok. |
| Türkçe okunuş katmanı | Eksik | Ayrı transliterasyon kaynağı ve aç/kapat kontrolü henüz entegre değil. |
| Sure sesli dinleme | Kısmen mevcut | Alafasy sure ses bağlantısı var; mobilde dış oynatıcıya yönlendirme, webde tarayıcı audio kontrolü. Çoklu okuyucu/ayet senkronizasyonu yok. |
| Dualar | Kısmen mevcut | Kaynak referanslı başlangıç Kur’an duası koleksiyonu, arama ve favoriler var. İstenen tüm kategorileri kapsayan kapsamlı kütüphane ve editoryal doğrulama tamamlanmadı. |
| Hikâyeler | Kısmen mevcut | Kaynak referanslı kısa kıssalar, son okunan hikâyeye dönme var. Geniş kategori koleksiyonu, yazı/satır ayarı, TTS sesli okuma ve arka plan oynatma eksik. |

## 5. Zikirmatik ve dini öneriler

| İstek | Durum | Gerçek durum |
|---|---|---|
| Hedefli/serbest zikir sayacı | Mevcut | Özel zikir adı ve hedefi, sayaç ve sıfırlama mevcut. |
| Hedef geri bildirimi/titreşim | Kısmen mevcut | Android hedefe ulaşınca kısa titreşim var; titreşim tercihi ve geri bildirim test edilmeli. |
| Zikir geçmişi | Kısmen mevcut | Yerel aktivite olayları ve bulut olay eşitlemesi var; gelişmiş filtre/istatistik sınırlı. |
| Ruh hâline göre AI zikir önerisi | Kısmen mevcut | Gemini Edge Function suggest_zikr görevi ve mobil/web çağrısı eklendi. Sunucu anahtarı olmadan çalışmaz; öneri kaynakları ayrıca kontrol edilmeli. |

## 6. Yapay zekâ dini asistan

| İstek | Durum | Gerçek durum |
|---|---|---|
| Gemini tabanlı Türkçe soru-cevap | Kod ve Edge Function mevcut; anahtar bekliyor | niyet-assistant JWT doğrulamalı Supabase Edge Function olarak dağıtıldı. GEMINI_API_KEY henüz Supabase secret olarak eklenmedi. |
| Google Arama kaynakları | Kod mevcut; canlı doğrulama bekliyor | Dini soru görevinde Gemini Google Search grounding aracı çağrılıyor; kaynak başlıkları/URL'leri yanıtla dönüyor. Anahtar ve gerçek istekle doğrulanmalı. |
| Sohbet geçmişi | Mevcut | niyet_conversations ve niyet_messages tablolarında kullanıcı bazlı geçmiş, listeleme ve silme mobil/webde var. |
| Dini güvenilirlik | Kısmen mevcut | Belirsizlik, mezhep farklılığı ve fetva sınırı talimatları var. AI yanıtı dini otorite veya uzman kontrolünün yerini tutmaz. |

## 7. NİYET Stüdyo

| İstek | Durum | Gerçek durum |
|---|---|---|
| Söz üretim asistanı | Kod mevcut; anahtar bekliyor | Gemini görevleri kıta/nakarat/köprü/çıkış yapısında söz üretebiliyor. Model token sınırı nedeniyle sınırsız üretim garantisi verilemez. |
| Söz düzenleme ve kilitli bölüm | Kısmen mevcut | edit_lyrics görevi ve kilitli bölümler alanı var; kilitlerin birebir korunması örneklerle test edilmeli. |
| Tarz önerisi | Kod mevcut; anahtar bekliyor | style_suggest ve song_package görevleri var. |
| Sözlere uyumlu müzik + klip paketi | Kod mevcut; anahtar bekliyor | Tek görevle öneri paketi üretilebiliyor; gerçek ses/video dosyası üretimi değil. |
| Klip storyboardu | Kod mevcut; anahtar bekliyor | Klip tarzı, karakter tercihi, format, hareket/tempo ve sahne girdileri var. |
| Ses dosyası yükleme | Kod mevcut; cihaz testi bekliyor | Web ve Android MP3/WAV/M4A dosyalarını özel Supabase Storage'a yükleyebiliyor. Android dosya seçici ve Storage bağlantısı ekli; CI ve gerçek cihazda test edilmeli. |
| Ses profili yönetimi | Kısmen mevcut | Web ve mobilde listeleme, ön dinleme, varsayılan seçme ve silme var. Yeniden adlandırma, kırpma ve otomatik kalite analizi henüz yok. |
| Mikrofonla kayıt | Kod mevcut; CI/cihaz testi bekliyor | Android'de expo-audio ile yüksek kaliteli kayıt, izin akışı ve özel Storage'a profil olarak kaydetme eklendi. Kırpma ve ses kalite analizi yok. |
| Karakter görseli yükleme | Kısmen mevcut | Web ve mobilde özel depoya görsel yükleme ve profili açma/silme var. |
| Ses klonlama ve vokal üretimi | Eksik / harici sağlayıcı gerekli | Yetkili ses modeli API erişimi, rıza kontrolleri, güvenli iş kuyruğu ve üretim durumu entegrasyonu yapılandırılmadı. |
| Gerçek müzik üretimi (MP3/WAV) | Eksik / harici sağlayıcı gerekli | Suno/benzeri sağlayıcı API bağlantısı yok. |
| Gerçek görüntü/video üretimi (PNG/JPG/MP4) | Eksik / harici sağlayıcı gerekli | Flow/Veo veya başka sağlayıcı API bağlantısı yok. |
| 3D Three.js sahnesi | Kısmen mevcut | Web stüdyosunda sürükleyerek döndürülebilen 3D sahne önizlemesi var. Tam sahne editörü, dışa aktarma ve video renderı yok. |
| Taslak/versiyon geçmişi | Kısmen mevcut | Mobil yerel taslak ve Supabase proje kaydı; web yerel taslak ve Supabase proje kaydı var. Versiyon karşılaştırma/geri alma yok. |
| Dışa aktarma | Kısmen mevcut | Web TXT indirme/kopyalama, mobil paylaşım var. Gerçek MP3/WAV/MP4 export ve görsel dosya üretimi yok. |

## 8. Ses, arama ve widget'lar

- Sesli dini sohbet/konuşma: eksik. AI metin sohbeti var; uygulama içi mikrofon konuşması, AI yanıtını seslendirme ve canlı sesli sohbet oturumu yok.
- Hikâyeler için TTS: Android'de cihazın Türkçe metin okuma motoruyla oynat/durdur ve hız seçenekleri eklendi. Gerçek kayıtlı ses, arka plan oynatma ve Android'de kaldığı yerden duraklat/devam henüz yok.
- Google Arama: dini asistan görevinde Gemini Google Search grounding kodu dağıtılmış durumda; GEMINI_API_KEY eklenip gerçek kullanıcı oturumuyla canlı test edilmesi gerekiyor. Ayrı genel amaçlı web arama ekranı yok.
- Ayet/hadis widget'ı: eksik.
- Namaz widget'ı: eksik.

## 9. Harici yapılandırma ve yayın öncesi zorunlu işler

1. Supabase Dashboard → Edge Functions → Secrets bölümünde GEMINI_API_KEY varlığı doğrulanmalı; yoksa eklenmeli. Anahtar sohbetten paylaşılmamalı ve mobil .env dosyasına konmamalı.
2. Supabase Auth e-posta şablonu ve şifre sıfırlama redirect URL'si gerçek cihazda doğrulanmalı.
3. Google/Apple/telefon giriş akışlarının mobil ve web kodu eklendi. Google/Apple sağlayıcı kimlik bilgileri, SMS sağlayıcısı, Supabase redirect URL listesi (niyet://auth/callback) ve gerçek cihaz testi yapılandırılmalı.
4. Android mikrofon kaydı, ses ön dinlemesi, dosya seçici ve özel Storage yüklemesi gerçek cihazda; 50 MB limit ve izinler dahil test edilmeli.
5. Gerçek müzik/video üretimi isteniyorsa yetkili sağlayıcı API'leri, maliyet/limit, kullanıcı onayı, iş kuyruğu, depolama ve güvenli indirme altyapısı kurulmalı.
6. Güncel commit için CI'nin yeşil olması, imzalı AAB üretilmesi ve aynı upload sertifikasıyla doğrulanması gerekiyor.
7. iOS build, web PWA, iki Android cihaz arasında veri eşitleme, çevrimdışı durum, bildirimler ve erişilebilirlik uçtan uca test edilmeli.
8. Arapça metin, meal, dua ve hadis içerikleri yayın öncesi ehil editör tarafından kontrol edilmeli.

## Yayın kararı

Bu geliştirme dalı önemli işlevler ekler ancak ürün kapsamının tamamı değildir. Gerçek MP3/MP4 üretimi, arka plan sesli hikâye, native widget'lar, mobil telefon/Google/Apple kimlik doğrulaması ve kapsamlı içerik editoryal denetimi tamamlanmadan “tam bitmiş uygulama” olarak yayınlanmamalıdır.
