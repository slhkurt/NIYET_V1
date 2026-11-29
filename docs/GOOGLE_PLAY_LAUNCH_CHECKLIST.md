# NİYET — Google Play launch checklist

## Project / technical
- [x] Android package name: com.niyet.mobile
- [x] Expo SDK 54 / React Native 0.81 project
- [x] AdMob Android app ID and real ad-unit IDs configured
- [x] Google test ad units used in development; live ads remain off
- [x] Ad consent gate and in-app privacy-options control added
- [x] Account deletion UI and authenticated Supabase Edge Function deployed
- [x] Local app data wipe included in account deletion flow
- [x] Privacy policy draft and support page added
- [x] CI tests and Expo Android export passed at commit 4296482b54b378cb76626ba9e28597be23ec600a
- [ ] Version 0.43.0 / versionCode 43 passes signed AAB build and Expo Android export
- [ ] Install APK on physical Android device and smoke-test all tabs
- [ ] Confirm account creation, sign-in, cloud sync, account deletion, and data deletion on a test account
- [ ] Confirm notification behavior and prayer-time location permission flow
- [ ] Verify UMP consent screen and privacy options on an actual device
- [ ] Verify no ads on Quran, dhikr, or prayer flow
- [x] Set privacy-policy and support contact email to salih.kurt.1511@gmail.com
- [ ] Enter the same contact email in Play Console and verify inbox access
- [x] Document that prayer-time requests send approximate device coordinates to Aladhan API; verify this disclosure against the shipped build
- [ ] Enable GitHub Pages in repository Settings > Pages > Build and deployment > Source: GitHub Actions
- [ ] Verify public privacy policy URL, support page and NİYET web PWA from an incognito browser
- [ ] Audit Data Safety answers and all third-party SDK data collection against the final built app
- [ ] Confirm Play Console target API requirement and generated Android target SDK
- [ ] Create signed Android App Bundle (AAB), not only debug APK
- [ ] Add app icon, feature graphic, screenshots, store listing text, contact email, and content rating
- [ ] Declare ads and complete Play Console App content declarations
- [ ] Complete closed testing requirements if this is a new personal developer account
- [ ] Upload AAB to Play Console internal/closed testing, collect feedback, fix issues
- [ ] Submit production access/release after all Play Console review steps

## Play Store listing draft
**Name:** NİYET — Manevi Rutinler

**Short description:** Namaz, kıble, Kur’an, dualar, zikir ve günlük niyetlerini takip et.

**Description:** NİYET, günlük manevi rutinlerini küçük adımlarla takip etmene yardımcı olur. Namaz kayıtlarını, kıble yönünü, Kur’an okuma ilerlemeni, kaynak ayetli duaları, kıssa okumalarını, zikir sayacını ve kişisel planlarını tek yerde düzenle. Günlük hedeflerini belirle, ilerlemeni gör ve kendine hatırlatmalar oluştur. Temel özellikler ücretsizdir. İsteğe bağlı ödüllü reklamlar, ibadet akışını kesmeden ek özet özelliği sunar.


**Important:** This is a draft store description. Confirm feature behavior, ad disclosure, target audience, and data declarations before submission.
