export const prayerNames=['Sabah','Öğle','İkindi','Akşam','Yatsı'];
export function progress(done,total){return total?Math.max(0,Math.min(100,Math.round(done/total*100))):0;}
export function dhikrReached(count,target){return target>0&&count>=target;}
export function weeklyTotals(rows,now=new Date()){const start=new Date(now);start.setDate(start.getDate()-6);start.setHours(0,0,0,0);return rows.filter(r=>new Date(r.occurred_at)>=start).length;}
export function validateBookmark(surah,ayah){return Boolean(String(surah).trim())&&Number.isInteger(Number(ayah))&&Number(ayah)>=0;}
