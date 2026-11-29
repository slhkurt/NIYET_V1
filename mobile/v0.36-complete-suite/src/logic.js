export const prayerNames=['Sabah','Öğle','İkindi','Akşam','Yatsı'];
export function progress(done,total){return total?Math.max(0,Math.min(100,Math.round(done/total*100))):0;}
export function dhikrReached(count,target){return target>0&&count>=target;}
export function weeklyTotals(rows,now=new Date()){const start=new Date(now);start.setDate(start.getDate()-6);start.setHours(0,0,0,0);return rows.filter(r=>new Date(r.occurred_at)>=start).length;}
export function validateBookmark(surah,ayah){return Boolean(String(surah).trim())&&Number.isInteger(Number(ayah))&&Number(ayah)>=0;}
export function localDateKey(date=new Date()){return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');}
export function localMonthKey(date=new Date()){return localDateKey(date).slice(0,7);}
export function adjustPrayerTime(time,offsetMinutes=0){const parts=String(time).split(':').map(Number),offset=Number(offsetMinutes);if(parts.length!==2||!parts.every(Number.isFinite)||parts[0]<0||parts[0]>23||parts[1]<0||parts[1]>59||!Number.isFinite(offset))throw new Error('Geçersiz namaz vakti veya dakika farkı.');const total=((parts[0]*60+parts[1]-offset)%1440+1440)%1440;return {hour:Math.floor(total/60),minute:total%60,time:String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0')};}

export function normalizeSurahNumber(value){const number=Number(value);return Number.isInteger(number)&&number>=1&&number<=114?number:null;}
