const KAABA = {latitude: 21.422487, longitude: 39.826206};
const toRadians = value => value * Math.PI / 180;
const toDegrees = value => value * 180 / Math.PI;

export function calculateQiblaBearing(latitude, longitude) {
  const lat = Number(latitude), lon = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    throw new Error('Geçerli koordinatlar alınamadı.');
  }
  if (Math.abs(lat - KAABA.latitude) < 1e-6 && Math.abs(lon - KAABA.longitude) < 1e-6) return 0;\n  const phi1 = toRadians(lat), phi2 = toRadians(KAABA.latitude);
  const deltaLambda = toRadians(KAABA.longitude - lon);
  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  return (toDegrees(Math.atan2(y, x)) + 360) % 360;
}

export function calculateDistanceKm(latitude, longitude) {
  const latValue = Number(latitude), lonValue = Number(longitude);
  if (!Number.isFinite(latValue) || !Number.isFinite(lonValue) || Math.abs(latValue) > 90 || Math.abs(lonValue) > 180) {
    throw new Error('Geçerli koordinatlar alınamadı.');
  }
  const lat = toRadians(latValue), lon = toRadians(lonValue);
  const targetLat = toRadians(KAABA.latitude), targetLon = toRadians(KAABA.longitude);
  const dLat = targetLat - lat, dLon = targetLon - lon;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat) * Math.cos(targetLat) * Math.sin(dLon / 2) ** 2;
  return 6371.0088 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
