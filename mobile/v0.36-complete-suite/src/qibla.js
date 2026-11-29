import * as Location from 'expo-location';
import {calculateQiblaBearing} from './qiblaMath.js';
export async function getQiblaDirection(){
  const permission=await Location.requestForegroundPermissionsAsync();
  if(permission.status!=='granted') throw new Error('Kıble yönünü hesaplamak için konum izni gerekiyor.');
  const position=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
  const {latitude,longitude}=position.coords;
  return {bearing:calculateQiblaBearing(latitude,longitude),latitude,longitude};
}
