// NİYET monetization settings. Live ads remain disabled until valid AdMob IDs and SDK integration are configured.
export const monetization = {
  adsEnabled: false,
  provider: 'admob',
  placements: {
    homeBanner: false,
    quranBanner: false,
    dhikrBanner: false,
    plannerBanner: false,
    rewardedUnlock: false,
  },
  protectedScreens: ['quran-reading', 'dhikr-session', 'prayer-checkin'],
  rewardedAccessHours: 24,
  dailyRewardedLimit: 3,
  rewardFeatures: ['khatam-plan', 'advanced-statistics', 'extra-themes'],
  purchasesEnabled: false,
};
export function canShowAd(screen) {
  return monetization.adsEnabled && !monetization.protectedScreens.includes(screen);
}
export function getRewardExpiry(now = Date.now(), hours = monetization.rewardedAccessHours) {
  return now + hours * 60 * 60 * 1000;
}
export function isRewardActive(expiry, now = Date.now()) {
  return Number.isFinite(Number(expiry)) && Number(expiry) > now;
}
