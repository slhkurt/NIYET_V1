import {db,touchCloudState} from './database';
function localDay(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
export function initPlanner(){db.execSync('CREATE TABLE IF NOT EXISTS plan_tasks(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,detail TEXT NOT NULL,minutes INTEGER NOT NULL,done INTEGER NOT NULL DEFAULT 0,day TEXT NOT NULL);');}
export function tasks(day=localDay()){return db.getAllSync('SELECT * FROM plan_tasks WHERE day=? ORDER BY id DESC',[day]);}
export function addTask(title,detail,minutes,day=localDay()){touchCloudState();if(!title.trim())throw Error('Plan başlığı gerekli.');const mins=Math.max(1,Math.min(180,Number(minutes)||5));db.runSync('INSERT INTO plan_tasks(title,detail,minutes,done,day) VALUES(?,?,?,0,?)',[title.trim(),detail.trim(),mins,day]);}
export function toggleTask(id,done){touchCloudState();db.runSync('UPDATE plan_tasks SET done=? WHERE id=?',[done?1:0,id]);}
export function removeTask(id){touchCloudState();db.runSync('DELETE FROM plan_tasks WHERE id=?',[id]);}
