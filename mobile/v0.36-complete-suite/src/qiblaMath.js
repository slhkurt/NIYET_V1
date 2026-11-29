const KAABA={latitude:21.422487,longitude:39.826206};
export function calculateQiblaBearing(latitude,longitude){
  if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180) throw new Error('Geçerli koordinatlar gerekli.');
  const toRad=value=>value*Math.PI/180;
  const toDeg=value=>value*180/Math.PI;
  const lat1=toRad(latitude),lat2=toRad(KAABA.latitude),delta=toRad(KAABA.longitude-longitude);
  const y=Math.sin(delta);
  const x=Math.cos(lat1)*Math.tan(lat2)-Math.sin(lat1)*Math.cos(delta);
  return (toDeg(Math.atan2(y,x))+360)%360;
}
