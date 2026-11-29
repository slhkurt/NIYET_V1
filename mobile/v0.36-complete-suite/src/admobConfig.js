// Google Mobile Ads configuration for NIYET.
// Android AdMob App ID supplied by the user. Ad unit IDs remain test IDs until created in AdMob.
export const admobConfig = {
  mode: 'test',
  testAdsEnabled: true,
  productionAdsEnabled: false,
  androidAppId: 'ca-app-pub-7113416520035989~5459945192',
  publisherId: 'pub-7113416520035989',
  protectedScreens: ['quran-reading', 'dhikr-session', 'prayer-checkin'],
  dailyRewardLimit: 3,
  rewardedAccessHours: 24,
  testIds: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
  },
  productionIds: { app: 'ca-app-pub-7113416520035989~5459945192', banner: null, rewarded: null },
};
export function shouldServeAds(screen) {
  return admobConfig.testAdsEnabled && !admobConfig.protectedScreens.includes(screen);
}
