# NİYET

NİYET, Türkçe bir manevi rutin ve günlük niyet uygulamasıdır. Android Expo uygulaması ve web PWA aynı Supabase projesine bağlanır.

## Mevcut modüller
- Günlük niyet, ibadet takibi, takvim ve günlük plan
- Namaz vakitleri: konum/şehir, altı vakit, hesaplama yöntemi, sıradaki namaz geri sayımı
- Mobil yerel namaz bildirimleri, vakit başına tercih ve günlük hatırlatma
- Kıble açısı, mesafe ve cihaz sensöründen pusula yönü (cihaz kalibrasyonu gerekir)
- Kur’an sureleri, Arapça metin, Türkçe meal, okuma konumu ve sure ses bağlantısı
- Kategorili dua koleksiyonu, favoriler; Peygamber/sahabe/ibret/tasavvuf hikâyeleri ve son hikâyeye dönme
- Mobil ve web TTS hikâye okuma, mobil mikrofon kaydı ve ses profili ön dinleme
- Zikirmatik, hedef, geçmiş ve Gemini ruh hâline göre zikir önerisi
- Supabase e-posta/şifre kimlik doğrulama, şifre sıfırlama, kullanıcı bazlı bulut eşitleme ve hesap silme
- Gemini tabanlı dini soru-cevap; Google Search grounding ve kaynak bağlantıları
- Gemini destekli söz üretimi, söz düzenleme, tarz önerisi, uyumlu üretim paketi ve klip storyboardu
- Ses/karakter profili dosyalarını özel Supabase Storage'a yükleme, listeleme ve silme
- Yerel/offline kayıt ve kullanıcı bazlı RLS politikaları

## Teknik yapı
- Mobil kaynak: mobile/v0.36-complete-suite
- Web PWA: docs/pages/app
- Backend: Supabase projesi cjtnmaeogjfnwyhwjprg
- Edge Function: supabase/functions/niyet-assistant
- Mobil yerel veri: SQLite; bulut verisi: Supabase Postgres + Storage

## Mobil geliştirme
1. mobile/v0.36-complete-suite dizininde .env.example dosyasını .env olarak kopyala.
2. Supabase URL ve publishable/anon anahtarını tanımla. Service-role anahtarını mobil uygulamaya koyma.
3. npm install
4. npm test
5. npx expo install --check
6. npx expo start

Android CI, Actions sekmesinde Expo export ve test sonuçlarını gösterir. Başarılı CI tek başına gerçek cihaz doğrulaması veya Play Store yayın onayı değildir.

## Gemini AI kurulumu
Supabase Dashboard → Edge Functions → Secrets bölümüne GEMINI_API_KEY eklenmelidir. İsteğe bağlı model değişkeni NIYET_GEMINI_MODEL olabilir. API anahtarı yalnızca sunucuda tutulur; mobil uygulama kaynak koduna veya .env dosyasına eklenmez. Anahtar eklenmeden AI soru-cevap, zikir önerisi ve stüdyo metin üretimi canlı çalışmaz.

## Dürüst kapsam sınırları
- NİYET şu anda Suno/Flow/Veo gibi sağlayıcıların yerine doğrudan MP3/WAV veya MP4 üretmez. Metin, söz, tarz ve storyboard hazırlar; dış üretim araçlarına geçiş sunar.
- Ses/karakter dosyası profili saklamak, ses klonlama veya video üretimi anlamına gelmez.
- Mobil dosya seçici, mikrofon kaydı ve profil yükleme CI/gerçek cihazda doğrulanmalıdır.
- Native ana ekran/kilit ekranı widget'ları, Web Push, tam çift yönlü sesli sohbet, arka plan TTS, telefon/Google/Apple sağlayıcılarının canlı yapılandırması ve tam iOS doğrulaması henüz tamamlanmamıştır.
- Eşzamanlı cihaz düzenlemelerinde alan bazlı çakışma çözümü bulunmamaktadır.
- Dua/hikâye koleksiyonu başlangıç seviyesindedir; dini içerikler yayın öncesi uzman kontrolünden geçmelidir.

## Bağlantılar
- GitHub: https://github.com/slhkurt/NIYET_V1
- Actions: https://github.com/slhkurt/NIYET_V1/actions
- Supabase: https://supabase.com/dashboard/project/cjtnmaeogjfnwyhwjprg
- Gizlilik: https://slhkurt.github.io/NIYET_V1/privacy-policy.html
- Destek: https://slhkurt.github.io/NIYET_V1/support.html
