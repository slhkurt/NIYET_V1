// Google Mobile Ads integration scaffold.
// During development only Google's official test ad IDs are used.
// Replace with AdMob app and ad-unit IDs before production release.
export const admobConfig = {
  mode: 'test',
  testAdsEnabled: true,
  productionAdsEnabled: false,
  protectedScreens: ['quran-reading', 'dhikr-session', 'prayer-checkin'],
  dailyRewardLimit: 3,
  rewardedAccessHours: 24,
  testIds: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
  },
  productionIds: { app: null, banner: null, rewarded: null },
};
export function shouldServeAds(screen) {
  return admobConfig.testAdsEnabled && !admobConfig.protectedScreens.includes(screen);
}
