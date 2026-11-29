import * as Location from 'expo-location';
import {calculateQiblaBearing,calculateDistanceKm} from './qiblaMath';

export {calculateQiblaBearing,calculateDistanceKm};

export async function getQiblaDirection() {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') throw new Error('Kıble yönünü hesaplamak için konum izni gerekiyor.');
  const location = await Location.getCurrentPositionAsync({accuracy: Location.Accuracy.Balanced});
  const {latitude, longitude} = location.coords;
  return {
    bearing: calculateQiblaBearing(latitude, longitude),
    distanceKm: calculateDistanceKm(latitude, longitude)
  };
}
