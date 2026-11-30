# NİYET

NİYET, Türkçe bir manevi rutin ve günlük niyet uygulamasıdır. Android Expo uygulaması ve web PWA aynı Supabase projesine bağlanır.

## Mevcut modüller
- Günlük niyet, ibadet takibi, takvim ve günlük plan
- Namaz vakitleri: konum/şehir, altı vakit, hesaplama yöntemi, sıradaki namaz geri sayımı
- Mobil yerel namaz bildirimleri, vakit başına tercih ve günlük hatırlatma
- Kıble açısı, mesafe ve cihaz sensöründen pusula yönü (cihaz kalibrasyonu gerekir)
- Kur’an sureleri, Arapça metin, Türkçe meal, okuma konumu ve sure ses bağlantısı
- Kategorili dua koleksiyonu, favoriler; Peygamber/sahabe/ibret/tasavvuf hikâyeleri ve son hikâyeye dönme
- Mobil ve web TTS hikâye okuma
- Zikirmatik, hedef, geçmiş ve Gemini ruh hâline göre zikir önerisi
- Supabase e-posta/şifre kimlik doğrulama, şifre sıfırlama, kullanıcı bazlı bulut eşitleme ve hesap silme
- Gemini tabanlı dini soru-cevap; Google Search grounding ve kaynak bağlantıları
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
Supabase Dashboard → Edge Functions → Secrets bölümüne GEMINI_API_KEY eklenmelidir. İsteğe bağlı model değişkeni NIYET_GEMINI_MODEL olabilir. API anahtarı yalnızca sunucuda tutulur; mobil uygulama kaynak koduna veya .env dosyasına eklenmez. Anahtar eklenmeden AI soru-cevap ve zikir önerileri canlı çalışmaz.

## Dürüst kapsam sınırları
- Native ana ekran/kilit ekranı widget'ları, Web Push, tam çift yönlü sesli sohbet, arka plan TTS, telefon/Google/Apple sağlayıcılarının canlı yapılandırması ve tam iOS doğrulaması henüz tamamlanmamıştır.
- Eşzamanlı cihaz düzenlemelerinde alan bazlı çakışma çözümü bulunmamaktadır.
- Dua/hikâye koleksiyonu başlangıç seviyesindedir; dini içerikler yayın öncesi uzman kontrolünden geçmelidir.

## Bağlantılar
- GitHub: https://github.com/slhkurt/NIYET_V1
- Actions: https://github.com/slhkurt/NIYET_V1/actions
- Supabase: https://supabase.com/dashboard/project/cjtnmaeogjfnwyhwjprg
- Gizlilik Politikası: https://slhkurt.github.io/NIYET_V1/privacy-policy.html
- Hesap Silme Talebi: https://slhkurt.github.io/NIYET_V1/account-deletion.html
- Destek: https://slhkurt.github.io/NIYET_V1/support.html
