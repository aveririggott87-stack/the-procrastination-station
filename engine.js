import {rooms,tasks,taskWorkflow} from './tasks.js?v=10.9.1';
export const uid=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
export const fresh=()=>({version:1,tasks:structuredClone(tasks),day:1,dayDate:new Date().toISOString(),history:[],xp:0,world:{Christmas:0,Botanical:0},counts:{},session:null,parking:[],loads:[],rewards:[],quests:[],weeklyGoal:25,settings:{skin:'Christmas',work:50,rest:10,sound:true,speech:false,volume:.4,voiceVolume:.4,ambientVolume:.2,ambient:false,ambientSound:'None',video:true,colors:{}},updated:0});
export function localDay(date=new Date()){const d=new Date(date);return Number.isNaN(+d)?'':`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function rollover(s,now=new Date()){const today=localDay(now);if(s.localDay===today)return false;const previous=s.localDay||localDay(s.dayDate);if(previous!==today)s.day=(s.day||1)+1;s.localDay=today;s.dayDate=now.toISOString();return true}
export const due=(t,s)=>{if(t.enabled===false)return false;if(t.deferUntil&&new Date(t.deferUntil)>new Date())return false;if(t.weekday!==''&&t.weekday!=null&&Number(t.weekday)!==new Date().getDay())return false;if(!t.done)return true;if(t.days===0)return false;if(t.days===1)return localDay(t.done)!==localDay();return Date.now()-Date.parse(t.done)>=t.days*86400000};
export const completedOccurrence=(t,s)=>!!t.done&&(t.days===0||(t.days===1?localDay(t.done)===localDay():Date.now()-Date.parse(t.done)<t.days*86400000));
// Defaults are suggestions; an explicit library selection always wins.
export const priorityLevels=['High','Normal','Low'];
const essentialIds=new Set(['2-0','2-1','2-6','3-5','4-0','4-1','4-6','5-0','5-1','5-2','5-3','5-7']);
export function taskPriority(t){return priorityLevels.includes(t.priority)?t.priority:essentialIds.has(t.id)?'High':Number(t.days)>=30?'Low':'Normal';}
const priorityRank=t=>priorityLevels.indexOf(taskPriority(t));
function overdueScore(t){if(!t.done)return 1;const interval=Math.max(1,Number(t.days)||1);return Math.max(0,(Date.now()-Date.parse(t.done))/(86400000*interval)-1)||0;}
export function planDetails(s,mode,minutes,energy,room,selected=[],priority={}){
 if(mode==='Deep clean')mode='Apartment reset';
 const reset=mode==='Apartment reset'||mode==='By room';
 const full=reset&&!priority.fitTime;
 const scoped=s.tasks.filter(t=>!rooms.includes(room)||t.room===room);
 let pool=scoped.filter(t=>t.enabled!==false&&!(Number(t.days)===0&&t.done));
 const disabled=scoped.filter(t=>t.enabled===false).length;
 const oneOff=scoped.filter(t=>t.enabled!==false&&Number(t.days)===0&&t.done).length;
 const baseCount=pool.length;
 if(mode==='Custom session')pool=pool.filter(t=>selected.includes(t.id));
 else if(!reset){pool=pool.filter(t=>due(t,s));if(mode==='Daily maintenance')pool=pool.filter(t=>Number(t.days)<=3);}
 // A complete reset is an explicit request to clean everything, independent of recurrence and time target.
 if(!full&&mode!=='Custom session'&&(energy==='Low'||mode==='Low-energy day'))pool=pool.filter(t=>Number(t.min)<=10&&t.difficulty!=='hard');
 pool=pool.map(taskWorkflow);
 const order=(a,b)=>a.phase-b.phase||priorityRank(a)-priorityRank(b)||Number(due(b,s))-Number(due(a,s))||rooms.indexOf(a.room)-rooms.indexOf(b.room);
 pool.sort(order);
 let note='';
 if(priority.task){let i=pool.findIndex(t=>t.id===priority.task);if(i>=0&&(full||Number(pool[i].min)<=minutes))pool.unshift(...pool.splice(i,1));else note='Your starting task is not available for this session. Using the next available task.';}
 else if(priority.room){let matches=pool.filter(t=>t.room===priority.room);if(matches.some(t=>full||Number(t.min)<=minutes))pool=[...matches,...pool.filter(t=>t.room!==priority.room)];else note='No matching tasks in your starting room. Continuing with the other rooms.';}
 let left=Math.max(0,Number(minutes)||0);const eligible=pool.length;
 const preferred=t=>priority.task?t.id===priority.task:priority.room?t.room===priority.room:false;
 const selectionOrder=full?pool:[...pool].sort((a,b)=>Number(preferred(b))-Number(preferred(a))||priorityRank(a)-priorityRank(b)||Number(due(b,s))-Number(due(a,s))||(energy==='Medium'?Number(a.difficulty==='hard')-Number(b.difficulty==='hard'):0)||overdueScore(b)-overdueScore(a)||order(a,b));
 const chosen=new Set(selectionOrder.filter(t=>{if(full)return true;const cost=Number(t.min);if(cost>left)return false;left-=cost;return true}).map(t=>t.id));
 const queue=pool.filter(t=>chosen.has(t.id)).map(t=>({...t}));
 return {queue,mode,full,reset,target:Math.max(0,Number(minutes)||0),estimate:queue.reduce((n,t)=>n+Number(t.min),0),eligible,baseCount,disabled,oneOff,notScheduled:Math.max(0,baseCount-queue.length),note};
}
export function plan(...args){return planDetails(...args).queue;}
// Session work is provisional until every planned task is completed.
export function durableSnapshot(s){return JSON.stringify({...s,session:null});}
export function stageTask(a,seconds=0){const t=a?.queue[a.index];if(!t)return false;a.completed ||= [];a.records ||= {};if(a.completed.includes(t.id))return false;a.completed.push(t.id);a.records[t.id]=Math.max(0,Number(seconds)||0);a.worked=(a.worked||0)+a.records[t.id];return true;}
export function commitSession(s,a){
 if(!a?.queue?.length||a.committed||s.history.some(h=>h.kind==='session'&&h.sessionId===a.id)||!a.queue.every(t=>a.completed.includes(t.id)))return null;
 const before=s.xp;let credited=0,repeated=0;
 for(const t of a.queue){if(t.todoId){const item=s.parking.find(x=>x.id===t.todoId);if(item)item.done=true;continue;}
 const seconds=a.records?.[t.id]||0;const xp=finish(s,t,seconds);if(xp)credited++;else {repeated++;s.history.unshift({id:uid(),taskId:t.id,name:t.name,room:t.room,category:t.category,date:new Date().toISOString(),seconds,xp:0,kind:'task',credited:false,skin:s.settings.skin});}}
 // Repeat cleaning is permitted, but a previously credited recurrence does not earn more task or village XP.
 let bonus=credited?50:0;if(bonus){award(s,bonus);s.counts[s.settings.skin+':sessions']=(s.counts[s.settings.skin+':sessions']||0)+1;checkWeekly(s);}
 s.history.unshift({id:uid(),sessionId:a.id,kind:'session',name:a.mode+' completed',date:new Date().toISOString(),xp:bonus});a.committed=true;return {xp:s.xp-before,credited,repeated,total:a.queue.length};
}
export function resetBoard(s){s.xp=0;s.world=Object.fromEntries(Object.keys(s.world).map(k=>[k,0]));s.counts={};s.quests=[];s.boardResetAt=Date.now();s.session=null;}

export function award(s,n){s.xp+=n;s.world[s.settings.skin]=(s.world[s.settings.skin]||0)+n;}
export function finish(s,t,seconds=0){let existing=s.tasks.find(x=>x.id===t.id);if(existing&&completedOccurrence(existing,s)&&!(s.boardResetAt&&Date.parse(existing.done)<s.boardResetAt))return 0;if(t.todoId&&s.parking.find(x=>x.id===t.todoId)?.done)return 0;let xp=({easy:5,medium:10,hard:20}[t.difficulty]||10)+Math.floor(seconds/900)*5+(['dishes','vacuum'].includes(t.category)?20:0);let original=s.tasks.find(x=>x.id===t.id);if(original){original.done=new Date().toISOString();original.doneDay=s.day;delete original.deferUntil} s.history.unshift({id:uid(),taskId:t.id,name:t.name,room:t.room,category:t.category,date:new Date().toISOString(),seconds,xp,kind:'task',skin:s.settings.skin});award(s,xp);for(const k of [t.category,...(t.days<=3?['daily']:[]),...(t.days>=14?['deep']:[])])s.counts[s.settings.skin+':'+k]=(s.counts[s.settings.skin+':'+k]||0)+1;if(['laundry','dishes','vacuum'].every(k=>(s.counts[s.settings.skin+':'+k]||0)>=3))s.counts[s.settings.skin+':secret']=1;return xp;}
export function weekCount(s){let d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return s.history.filter(x=>x.kind==='task'&&x.credited!==false&&Date.parse(x.date)>=Math.max(+d,s.boardResetAt||0)).length;}
export function checkWeekly(s){let d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));let key='week:'+d.toDateString();if(weekCount(s)>=s.weeklyGoal&&!s.counts[key]){s.counts[key]=1;s.counts[s.settings.skin+':weekly']=(s.counts[s.settings.skin+':weekly']||0)+1;award(s,100);return true}return false}

// Reorder only unfinished work, preserving elapsed time for the interrupted task.
export function prioritizeSession(a,kind,value,seconds=0){
 if(!a||a.breakUntil||!['room','task'].includes(kind))return false;
 const pending=a.queue.slice(a.index), match=t=>kind==='room'?t.room===value:t.id===value;
 if(!pending.some(match))return false;
 const ordered=kind==='room'?[...pending.filter(match),...pending.filter(t=>!match(t))]:[pending.find(match),...pending.filter(t=>!match(t))];
 if(ordered[0]===pending[0]){a.queue.splice(a.index,pending.length,...ordered);return true;}
 pending[0].savedElapsed=seconds;a.queue.splice(a.index,pending.length,...ordered);a.started=null;a.elapsed=ordered[0].savedElapsed||0;delete ordered[0].savedElapsed;return true;
}
