# NİYET — Google Play yayına hazırlık dosyaları

## Mağaza görselleri
- Uygulama ikonu: `niyet-app-icon-512.png` (512 × 512)
- Feature graphic: `niyet-play-feature-graphic-1024x500.png` (1024 × 500)
- Vektör ikon kaynağı: `niyet-app-icon.svg`

Bu görseller başlangıç taslaklarıdır. Play Store ekran görüntüleri gerçek uygulamanın güncel ekranlarından alınmalı; taslak/temsili UI ekran görüntüsü olarak kullanılmamalıdır.

## Android imzalama anahtarı (macOS)
Terminal'de proje dışı, güvenli bir klasörde çalıştır:
```bash
keytool -genkeypair -v -keystore niyet-release.keystore -alias niyet-release -keyalg RSA -keysize 2048 -validity 10000
```
Keystore şifresini ve anahtar şifresini ayrı ayrı güvenli şekilde sakla. Keystore dosyasını kaybetme; Android uygulama güncellemelerinde aynı imza anahtarı gerekir. Keystore'u GitHub'a veya repoya yükleme.

## GitHub Actions secrets
Repository → Settings → Secrets and variables → Actions → New repository secret. Şu 4 secret'ı oluştur:
1. `ANDROID_KEYSTORE_BASE64`: macOS Terminal'de `base64 < niyet-release.keystore | pbcopy` çalıştır; panodaki metni bu secret'a yapıştır.
2. `ANDROID_KEYSTORE_PASSWORD`: keystore parolası
3. `ANDROID_KEY_ALIAS`: `niyet-release`
4. `ANDROID_KEY_PASSWORD`: alias/anahtar parolası

Secrets eklenince Actions → **NİYET Android signed AAB** → Run workflow. Başarılı olursa `niyet-release-aab` artifact'i indirilebilir.

## GitHub Pages
Repository Settings → Pages → Build and deployment → Source: **GitHub Actions**. Sonrasında Pages workflow'u yeniden çalıştır. Yayın URL'leri:
- Ana sayfa: https://slhkurt.github.io/NIYET_V1/
- Gizlilik: https://slhkurt.github.io/NIYET_V1/privacy-policy.html
- Destek: https://slhkurt.github.io/NIYET_V1/support.html

Pages ayarını repository sahibi yapmalıdır; bu ayarı otomasyonla açamıyorum.

## Play Store ekran görüntüleri
Gerçek uygulamadan en az 2, tercihen 4–6 telefon ekran görüntüsü hazırla. Önerilen sıra:
1. Ana ekran / günlük plan
2. Namaz takip
3. Zikir sayacı
4. Kur'an ilerleme
5. Plan/hatırlatıcılar
6. İstatistik veya geçmiş
Her görüntü güncel uygulama sürümünden ve gerçek cihaz/emülatörden alınmalı. Mağaza görseli üzerinde yanıltıcı özellik/ölçü/puan iddiası kullanma.
