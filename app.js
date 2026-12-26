"use strict";
/* ============ i18n ============ */
const I18N={
zh:{appTitle:"直播场控助手",appSub:"Livestream Mod Assistant",demoNote:"示例数据：直播间、主播、场控均为虚构代号（A/B/C…），金额为演示值。",
tabToday:"今天",tabReport:"播报",tabHours:"工时",tabSet:"设置",subToday:"当天 · 提醒主播",subTomorrow:"明天 · 今天先确认",
preTitle:"开播前",postTitle:"下播后",tmTitle:"明天的主播确认",
pre:["确认主播已到 / 在路上","打开直播后台和数据面板","检查设备：手机电量、灯光、收音","核对今天的商品和价格","开播后发第一条播报"],
post:["发下播总结","数据截图存档","整理直播间、设备充电","核对实际下播时间"],
r1:"① 本场设置",pickShift:"选场次（今天我的排班）",actualStart:"实际开播时间",now:"现在",shiftDetail:"场次详情（选场次后自动填好）",
room:"直播间",host:"主播",mod:"场控",date:"日期",schS:"排班开始",schE:"排班结束",reset:"清空本场，重新开始",
r2:"② 半小时播报",slotLabel:"这位主播已播时长",firstLabel:"首场（直播间刚开播，后台数据全部属于这位主播）",baseLabel:"上一位主播下播时的累计 GMV（£）",
curLabel:"后台当前累计 GMV（£）",status:"主播状态",sg:"绿 · 好",sy:"黄 · 累",sr:"红 · 不好",cg:"绿",cy:"黄",cr:"红",
copyHalf:"复制播报",zeroTitle:"⚠ 已播满 1 小时，GMV 仍为 0，建议在群里确认是否继续",copyMsg:"复制消息",
r3:"③ 下播总结",endLabel:"下播时间",finLabel:"下播时累计 GMV（£）",endNow:"下播时间填「现在」",copySum:"复制总结并记工时",receiptBtn:"🧾 看今天的小票",receiptShort:"🧾 今天的小票",
hoursTitle:"④ 工时 & 工资",hoursSub:"复制总结时自动记录",copyWeek:"📋 复制本周工时",manualAdd:"手动补一条",actS:"实际开始",actE:"实际结束",add:"添加",
payRules:"工资规则（示例值，按你的工资单修改）",pTrial:"试用期时薪 £",pBase:"正式时薪 £",pTrialH:"试用期小时数",pOffset:"记录之外已做的小时",pWknd:"周末加成 %",pStack:"多种加成",
stackMax:"不叠加（取最高）",stackAdd:"叠加",pEve:"晚间加成 %",pEveH:"晚间加成起始（点）",pLate:"深夜加成 %",pLateH:"深夜加成起始（点）",pTaxi1:"深夜下班打车补贴 £",pTaxi2:"0 点后打车补贴 £",
payHint:"按分钟计算。打车补贴只在勾选「打车」的那一条生效。",
setPeople:"名单与偏好",me:"我是哪位场控",arrive:"提醒主播提前几分钟到",addRoom:"直播间",addHost:"主播",addMod:"场控",groupsLabel:"",groupsHint:"点一下切换（绿色 = 已在群里）。明天的单人场如果你还没进那位主播的群，「明天」里会自动生成一条请运营拉你进群的消息。",
setData:"数据",schedImport:"导入排班（JSON 数组）",schedLoad:"导入（覆盖）",schedShow:"显示当前",
schedHint:"平时用上面的「手动加一场」就够了。这里是给 AI 助手批量写入整周排班用的，格式见 README。",
exportAll:"导出全部数据",resetAll:"恢复示例数据",
copied:"已复制",saved:"已保存",imported:"已导入 {n} 条排班",badJson:"JSON 格式不对",confirmReset:"确定清空并恢复示例数据？",
noShifts:"今天没有你的排班",noShiftsTm:"明天没有你的排班",solo:"单人场",pair:"有搭档",
wd:["周日","周一","周二","周三","周四","周五","周六"],
todayTitle:"{md} {wd} · {n} 场",tmSub:"{md} {wd}",
confirmCard:"发给 {host}",askCard:"发给运营（还没进 {host} 的群）",
askMsg:"Hi {ops}～明天（{md}）我跟 {host} 有直播（{list}），麻烦拉我进她的群，谢谢！",
zeroMsg:"{room} {host} 已播 {slot}h，GMV 仍为 0，请问是否继续？",
halfFmt:"{md} {room}, {host}, {slot}h, GMV {gmv}, GMV/h {gmvh}, {color}",
sumFmt:"{md} {room}\n{s}-{e}（{dur}）- GMV £{gmv}（GMV/h £{gmvh}）- {host} - {mod}",
diffFirst:"首场：这位主播 GMV = 当前累计 = <b>£{v}</b>",diffNorm:"这位主播 GMV = 当前 − 基数 = <b>£{v}</b>",diffNeg:"⚠ 当前累计比基数还小，检查一下数字",
fillHint:"填好上面的信息后，这里生成播报",fillSum:"填好下播时间和 GMV 后生成",
who:"{room} · {host} · {mod}",
wkLabel:"{a} – {b}",stHours:"本周实际时长",stPay:"本周预估收入",stMoH:"{m}月时长",stMoP:"{m}月收入（税前）",
taxi:"打车",del:"删除",noEnt:"这一周还没有记录",
rcTitle:"今日已完成",rcPeek:"💷 点一下，看看今天赚了多少",rcAct:"实际时长",rcSch:"排班时长",rcWage:"工资（税前）",rcTaxi:"打车补贴",rcNet:"合计（税前）",rcNote:"按工时规则估算，以工资单为准",rcBye:"辛苦啦，下班 👋",close:"关闭",rcNone:"还没有工时记录",
weekCopy:"工时 {a} ~ {b}，共 {h}",
codesLead:"",aiTitle:"AI 助手指令",aiHint:"点一下复制，发给接入了本项目 Skill 的 AI 助手。详见 README。",schShort:"排班",
codes:[["sync","同步排班"],["remind","加今天提醒"],["moved","按实际开播改提醒"],["hours","核对工时"]],
roomP:"直播间",hostP:"主播",modP:"场控",slotHint:"第 {n} 次播报",tdHint:"点一场，下面会出现这位主播今天的情况和要发给她的消息。",ctxTitle:"这位主播今天",rehLabel:"这场要先拍彩排视频",goReport:"开始这场的播报 →",ctxFirst:"🌅 <b>她今天第一场</b>，请她 {arr} 前到",ctxPrev:"⬅ 前一场：<b>{room}</b> {s}–{e}{mod}",ctxBrk:"中间休息 {n} 分钟",ctxNoBrk:"下播直接过来，没有休息",ctxNextNone:"➡ 她今天后面没有别的直播。下一位主播晚到的话，可以问她能不能多播一会儿",ctxNext:"➡ 下一场：<b>{room}</b> {s}–{e}",ctxHot:"她下播后马上要赶下一场，记得准时下播",ctxModOf:"，场控 {m}",wSend:"{t} 发",wWA:"WhatsApp",wNeed:"需要时",wTell:"找上一场场控",mFirst1h:"开播前 1 小时提醒",m15:"开播前 15 分钟（她还没到再发）",mHow:"另一种问法",mChainGap:"连播 · 开播前 30 分钟（中间有空档）",mChain:"连播 · 开播前 30 分钟（播完直接过来）",mPrevMod:"请上一场场控提醒她准时下来",mWrap:"提醒准时下播（她要赶下一场）",mLost:"联系不上她的时候",prevModMsg:"Hi～{host} {e} 下播后 {s} 要来 {room}，{reh}麻烦提醒她准时下播过来，谢谢！",rehCN:"我们要先拍彩排视频，",rehAsk:"问运营：明天要不要拍彩排视频",rehAskMsg:"Hi {ops}～明天（{md}）的直播（{list}）需要先拍彩排视频吗？我好提前跟主播说，谢谢！",tmHas:"明天有 {n} 场",tmTitle:"明天的主播",ctxFirstTm:"🌅 <b>她明天第一场</b>，请她 {arr} 前到",tmHint:"点一位主播，下方会显示她的确认消息、群状态和彩排选项。",tmDeadline:"请主播今晚 {t} 前回复",tmTasks:"今天要做的事（为明天准备）",inGrpLabel:"我已在她的群里",grpIn:"已在群",grpOut:"未进群",grpNA:"有搭档",rehY:"要彩排",tmPrevAt:"前面在 {room}",tmStep1:"① 问 {ops} 明天要不要拍彩排视频（问到后在下方主播里勾选）",tmStep2:"② 单人场还没进群的，请 {ops} 拉你进群",opsP:"运营",opsVideo:"问彩排找谁",opsSched:"拉群找谁",keepHint:"勾选会一直记住（保存在这台设备的浏览器里），之后不用再勾。",tmStep3:"③ 在下方「明天的主播」里逐个点开，发确认消息 ↓",tmWeekMiss:"👥 接下来 7 天单人场还没进的群：{list}",tmConfirm:"确认消息",tmGrpOk:"✓ 你已在她的群里",tmGrpNo:"✗ 你还没进她的群，先请运营拉你进群",tmGrpPair:"这场有其他场控，不用进群",hMe:"我的信息",meHint:"「今天 / 明天」只显示这位场控的场次；确认消息里的到场时间 = 开播时间 − 这里的分钟数。",hSched:"排班",addShift:"手动加一场",addShiftBtn:"＋ 加入排班",upcoming:"接下来的排班（同一直播间同一颜色；变淡的是其他场控的场）",advJson:"高级：批量导入（给 AI 助手用）",hNames:"名单",namesHint:"点开一类，在名字上直接改就能改名（排班里的也会一起改）；不再合作的点「删除」；新的人在最下面添加。",delBtn:"删除",confirmDel:"确定删除「{n}」？已有的排班和工时记录不受影响。",hGroups:"我已加入的主播群",phRoom:"如：直播间E",phHost:"如：主播G",phMod:"如：场控D",eyeOff:"金额已隐藏",eyeOn:"金额显示中",openWA:"在 WhatsApp 打开",shiftAdded:"已加入排班",needFields:"日期、直播间、开始、结束都要填",noUpcoming:"还没有排班",nShifts:"{n} 场",nPeople:"{n} 个 · 点开编辑"},
en:{appTitle:"Livestream Mod Assistant",appSub:"直播场控助手",demoNote:"Demo data: rooms, hosts and moderators are fictional codes (A/B/C…). Amounts are sample values.",
tabToday:"Today",tabReport:"Report",tabHours:"Hours",tabSet:"Settings",subToday:"Today · remind hosts",subTomorrow:"Tomorrow · confirm today",
preTitle:"Before going live",postTitle:"After the stream",tmTitle:"Confirm tomorrow's hosts",
pre:["Check the host has arrived or is on the way","Open the live dashboard and stats","Check kit: phone battery, lights, audio","Review today's products and prices","Send the first update after going live"],
post:["Send the end-of-stream summary","Save dashboard screenshots","Tidy the room and charge devices","Check the actual end time"],
r1:"① This session",pickShift:"Pick a shift (my schedule today)",actualStart:"Actual start time",now:"Now",shiftDetail:"Shift details (filled in from the shift)",
room:"Room",host:"Host",mod:"Moderator",date:"Date",schS:"Scheduled start",schE:"Scheduled end",reset:"Clear this session",
r2:"② Half-hour update",slotLabel:"Time this host has been live",firstLabel:"First stream (room just went live, all sales belong to this host)",baseLabel:"Cumulative GMV when the previous host ended (£)",
curLabel:"Current cumulative GMV in the dashboard (£)",status:"Host status",sg:"Green · good",sy:"Amber · tired",sr:"Red · not good",cg:"Green",cy:"Amber",cr:"Red",
copyHalf:"Copy update",zeroTitle:"⚠ 1 hour in and GMV is still 0. Check with the team whether to continue.",copyMsg:"Copy",
r3:"③ End-of-stream summary",endLabel:"End time",finLabel:"Cumulative GMV at end (£)",endNow:"Set end time to now",copySum:"Copy summary and log hours",receiptBtn:"🧾 Today's receipt",receiptShort:"🧾 Today's receipt",
hoursTitle:"④ Hours & pay",hoursSub:"logged when you copy a summary",copyWeek:"📋 Copy this week",manualAdd:"Add an entry by hand",actS:"Actual start",actE:"Actual end",add:"Add",
payRules:"Pay rules (sample values, edit to match your payslip)",pTrial:"Trial hourly rate £",pBase:"Standard hourly rate £",pTrialH:"Trial hours",pOffset:"Hours worked before logging",pWknd:"Weekend bonus %",pStack:"Multiple bonuses",
stackMax:"Highest one only",stackAdd:"Add together",pEve:"Evening bonus %",pEveH:"Evening bonus from (hour)",pLate:"Late-night bonus %",pLateH:"Late-night bonus from (hour)",pTaxi1:"Late finish taxi £",pTaxi2:"After-midnight taxi £",
payHint:"Calculated per minute. Taxi allowance only applies to entries marked Taxi.",
setPeople:"People & preferences",me:"Which moderator am I",arrive:"Ask hosts to arrive this many minutes early",addRoom:"Rooms",addHost:"Hosts",addMod:"Moderators",groupsLabel:"",groupsHint:"Tap to toggle (green = already in the group). For tomorrow's solo shifts where you're not in the host's group yet, Tomorrow drafts a message asking the coordinator to add you.",
setData:"Data",schedImport:"Import schedule (JSON array)",schedLoad:"Import (replace)",schedShow:"Show current",
schedHint:"For everyday use, Add a shift above is all you need. This box is for the AI assistant to write a whole week at once. Format is in the README.",
exportAll:"Export all data",resetAll:"Reset to demo data",
copied:"Copied",saved:"Saved",imported:"Imported {n} shifts",badJson:"That JSON doesn't parse",confirmReset:"Clear everything and restore demo data?",
noShifts:"No shifts for you today",noShiftsTm:"No shifts for you tomorrow",solo:"solo",pair:"paired",
wd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
todayTitle:"{wd} {md} · {n} shifts",tmSub:"{wd} {md}",
confirmCard:"To {host}",askCard:"To the coordinator (not in {host}'s group yet)",
askMsg:"Hi {ops}! I have a stream with {host} tomorrow ({md}, {list}). Could you add me to her group chat? Thank you!",
zeroMsg:"{room} with {host} has been live {slot}h and GMV is still 0. Should we keep going?",
halfFmt:"{md} {room}, {host}, {slot}h, GMV {gmv}, GMV/h {gmvh}, {color}",
sumFmt:"{md} {room}\n{s}-{e} ({dur}) - GMV £{gmv} (GMV/h £{gmvh}) - {host} - {mod}",
diffFirst:"First stream: this host's GMV = current total = <b>£{v}</b>",diffNorm:"This host's GMV = current − base = <b>£{v}</b>",diffNeg:"⚠ Current total is below the base. Check the numbers.",
fillHint:"Fill in the fields above to generate the update",fillSum:"Fill in end time and GMV to generate the summary",
who:"{room} · {host} · {mod}",
wkLabel:"{a} – {b}",stHours:"Hours this week",stPay:"Est. pay this week",stMoH:"Month {m} hours",stMoP:"Month {m} pay (gross)",
taxi:"Taxi",del:"Delete",noEnt:"Nothing logged this week",
rcTitle:"DONE FOR TODAY",rcPeek:"💷 Tap to see what you earned today",rcAct:"Actual time",rcSch:"Scheduled time",rcWage:"Pay (gross)",rcTaxi:"Taxi allowance",rcNet:"Total (gross)",rcNote:"Estimate from your pay rules. Your payslip is final.",rcBye:"Nice work, you're done 👋",close:"Close",rcNone:"No hours logged yet",
weekCopy:"Hours {a} ~ {b}, total {h}",
codesLead:"",aiTitle:"AI assistant commands",aiHint:"Tap to copy, then send to an AI assistant with this project's skill installed. See README.",schShort:"Sched.",
codes:[["sync","sync schedule"],["remind","add today's reminders"],["moved","move reminders to actual start"],["hours","check hours"]],
roomP:"Room ",hostP:"Host ",modP:"Mod ",slotHint:"update #{n}",tdHint:"Tap a shift to see the host's day and the messages to send her.",ctxTitle:"This host today",rehLabel:"Rehearsal video before this stream",goReport:"Start reporting this stream →",ctxFirst:"🌅 <b>Her first stream today</b>. Ask her to arrive by {arr}",ctxPrev:"⬅ Previous: <b>{room}</b> {s}–{e}{mod}",ctxBrk:"{n}-minute break in between",ctxNoBrk:"Comes straight over, no break",ctxNextNone:"➡ Nothing after this today. If the next host is late, she may be able to stay on a little longer",ctxNext:"➡ Next: <b>{room}</b> {s}–{e}",ctxHot:"She has to rush to her next stream. End on time",ctxModOf:", mod {m}",wSend:"Send at {t}",wWA:"WhatsApp",wNeed:"When needed",wTell:"To the previous moderator",mFirst1h:"1 hour before",m15:"15 minutes before (if she isn't here yet)",mHow:"Shorter version",mChainGap:"Back to back · 30 minutes before (with a break)",mChain:"Back to back · 30 minutes before (no break)",mPrevMod:"Ask the previous moderator to send her over on time",mWrap:"Reminder to end on time (she has another stream)",mLost:"If you can't reach her",prevModMsg:"Hi! {host} finishes at {e} and is due in {room} at {s}. {reh}Could you remind her to wrap up on time? Thanks!",rehCN:"We're filming a rehearsal first. ",rehAsk:"Ask the coordinator: rehearsal video tomorrow?",rehAskMsg:"Hi {ops}! Do tomorrow's streams ({md}: {list}) need a rehearsal video first? I'd like to let the hosts know in advance. Thanks!",tmHas:"{n} shifts tomorrow",tmTitle:"Tomorrow's hosts",ctxFirstTm:"🌅 <b>Her first stream tomorrow</b>. Ask her to arrive by {arr}",tmHint:"Tap a host to see her confirmation message, group status and rehearsal option below.",tmDeadline:"Hosts reply by {t} tonight",tmTasks:"To do today (for tomorrow)",inGrpLabel:"I'm in her group chat",grpIn:"in group",grpOut:"not in group",grpNA:"paired",rehY:"rehearsal",tmPrevAt:"before: {room}",tmStep1:"① Ask {ops} whether tomorrow needs a rehearsal video (then tick it on each host below)",tmStep2:"② For solo shifts where you're not in the group yet, ask {ops} to add you",opsP:"Coordinator ",opsVideo:"Ask about rehearsals",opsSched:"Ask to join groups",keepHint:"Ticks are remembered (saved in this device's browser), so you only set them once.",tmStep3:"③ Open each host in Tomorrow's hosts below and send the confirmation ↓",tmWeekMiss:"👥 Solo shifts in the next 7 days without a group yet: {list}",tmConfirm:"Confirmation",tmGrpOk:"✓ You're in her group",tmGrpNo:"✗ Not in her group yet. Ask the coordinator to add you first",tmGrpPair:"Another moderator is on this stream, no group needed",hMe:"About me",meHint:"Today and Tomorrow show only this moderator's shifts. Arrival time in confirmations = start time minus these minutes.",hSched:"Schedule",addShift:"Add a shift",addShiftBtn:"＋ Add to schedule",upcoming:"Coming up (each room has its own colour; faded rows are other moderators' shifts)",advJson:"Advanced: bulk import (for the AI assistant)",hNames:"Names",namesHint:"Open a list, then edit a name in place to rename it (the schedule updates too). Tap Delete for anyone you no longer work with, and add new people at the bottom.",delBtn:"Delete",confirmDel:"Delete \"{n}\"? Existing shifts and hours are kept.",hGroups:"Host group chats I'm in",phRoom:"e.g. Room E",phHost:"e.g. Host G",phMod:"e.g. Mod D",eyeOff:"Amounts hidden",eyeOn:"Amounts shown",openWA:"Open in WhatsApp",shiftAdded:"Shift added",needFields:"Date, room, start and end are required",noUpcoming:"No shifts yet",nShifts:"{n} shifts",nPeople:"{n} · tap to edit"}
};
const CONFIRM_EN={
  first:"Hiii {host}! 😊 Just confirming our stream tomorrow ({md}) {s}–{e}. Please arrive by {arr}. See you tomorrow! 💕",
  chain:"Hiii {host}! 😊 Just confirming our stream tomorrow ({md}) {s}–{e}. Please come straight over after your previous stream. See you tomorrow! 💕",
  rest:"Hiii {host}! 😊 Just confirming our stream tomorrow ({md}) {s}–{e}. After your earlier stream, have a little rest and come over by {arr}. See you tomorrow! 💕"
};

/* ============ storage ============ */
const NS="lma2.";
const store={get(k,d){try{const v=localStorage.getItem(NS+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v))}catch(e){}}};

/* ============ helpers ============ */
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,"0");
const ymd=dt=>dt.getFullYear()+"-"+pad(dt.getMonth()+1)+"-"+pad(dt.getDate());
const addDays=(s,n)=>{const[y,m,d]=s.split("-").map(Number);return ymd(new Date(y,m-1,d+n))};
const dow=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d).getDay()};
const md=s=>{const[,m,d]=s.split("-").map(Number);return m+"."+d};
const toMin=t=>{if(!t)return null;const m=String(t).match(/^(\d{1,2}):?(\d{2})$/);return m?(+m[1])*60+(+m[2]):null};
const hm=n=>pad(Math.floor(((n%1440)+1440)%1440/60))+":"+pad(((n%60)+60)%60);
const normT=v=>{const n=toMin(String(v).trim());return n==null?"":hm(n)};
const dur=n=>{const h=Math.floor(n/60),m=n%60;return h?(m?`${h}h${m}min`:`${h}h`):`${m}min`};
const fmtH=n=>{const h=Math.floor(n/60),m=n%60;return `${h}h${pad(m)}`};
const nowHM=()=>{const d=new Date();return pad(d.getHours())+":"+pad(d.getMinutes())};
const TODAY=()=>ymd(new Date());
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let LANG=store.get("lang","zh");
const t=(k,v)=>{let s=(I18N[LANG][k]??I18N.zh[k]??k);if(v&&typeof s==="string")s=s.replace(/\{(\w+)\}/g,(_,x)=>v[x]??"");return s};
const isCode=v=>/^[A-Z]$/.test(v||"");
const nm=(kind,v)=>!v?"—":isCode(v)?t(kind+"P")+v:v;
function toast(msg){const e=$("toast");e.textContent=msg||t("copied");e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),1300)}
async function copy(txt){try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(_){}a.remove()}toast()}

/* ============ demo data ============ */
function demoSchedule(){
  const T=TODAY(),rows=[];
  const add=(off,r,s,e,h,m)=>rows.push({d:addDays(T,off),r,s,e,h,m});
  // a regular weekly pattern: afternoon in Room A, evening in Room B
  for(let off=-13;off<=-1;off++){add(off,"A","14:00","16:00","B","A");add(off,"B","18:00","20:00","C","A")}
  add(0,"C","12:00","14:00","B","B");add(0,"A","14:00","16:00","B","A");add(0,"A","14:00","16:00","B","C");add(0,"D","16:30","18:00","B","A");add(0,"B","18:00","20:00","C","A");add(0,"C","20:00","22:00","C","B");
  add(1,"C","12:00","14:00","E","A");add(1,"A","14:00","16:00","E","A");add(1,"B","18:00","20:00","C","A");add(1,"D","18:00","20:00","F","C");
  return rows;
}
function demoWorklog(){
  const T=TODAY(),out=[];
  // actual times sit close to the schedule: on time, a couple of minutes late, or a few minutes early
  const st=[0,2,0,1,0,3,0],en=[0,0,-4,0,2,0,-2];
  demoSchedule().filter(r=>r.m==="A"&&r.d<T).forEach((r,i)=>{
    const k=i%7;out.push({d:r.d,r:r.r,h:r.h,s:hm(toMin(r.s)+st[k]),e:hm(toMin(r.e)+en[k]),ss:r.s,se:r.e,taxi:false});
  });
  return out;
}
function demoReports(){
  const g=[103,0,120,69,35,257,88,24];
  return demoWorklog().map((w,i)=>{const n=toMin(w.e)-toMin(w.s);return{d:w.d,r:w.r,h:w.h,start:w.s,end:w.e,min:n,gmv:g[i%g.length],gmvh:Math.round(g[i%g.length]/n*60)}});
}
function demoToday(){
  if(store.get("isDemo",true)&&store.get("demoDay","")!==TODAY()){sched=demoSchedule();worklog=demoWorklog();reports=demoReports();store.set("sched",sched);store.set("worklog",worklog);store.set("reports",reports);store.set("demoDay",TODAY())}
}
const PAYDEF={trial:9,base:12,trialH:20,offset:0,wknd:20,eve:20,eveH:20,late:50,lateH:22,stack:"max",taxi1:5,taxi2:10};
let cfg,sched,worklog,reports,S,checks;
function loadAll(){
  cfg=store.get("cfg",null);
  if(!cfg){cfg={me:"A",arrive:15,rooms:["A","B","C","D"],hosts:["A","B","C","D","E","F"],mods:["A","B","C"],groups:["B","C"],pay:{...PAYDEF}};store.set("cfg",cfg)}
  cfg.pay={...PAYDEF,...cfg.pay};cfg.ops=cfg.ops||{video:"A",sched:"B"};
  sched=store.get("sched",null);if(!sched){sched=demoSchedule();store.set("sched",sched)}
  worklog=store.get("worklog",null);if(!worklog){worklog=demoWorklog();store.set("worklog",worklog)}
  reports=store.get("reports",null);if(!reports){reports=demoReports();store.set("reports",reports)}
  checks=store.get("checks",{});
  S=store.get("session",null)||blankSession();
  demoToday();
}
function blankSession(){return{date:TODAY(),room:"",host:"",mod:cfg?cfg.me:"A",schS:"",schE:"",start:"",slot:0.5,first:true,base:"",cur:"",color:"g",end:"",fin:"",log:[]}}
const save=k=>store.set(k,{cfg,sched,worklog,reports,checks,session:S}[k]);

/* ============ pay ============ */
const isWknd=d=>{const w=dow(d);return w===0||w===6};
function calcAll(){
  const p=cfg.pay,out=new Map();
  let cum=(+p.offset||0)*60;const lim=(+p.trialH||0)*60;
  worklog.slice().sort((a,b)=>(a.d+a.s).localeCompare(b.d+b.s)).forEach(e=>{
    const st=toMin(e.s);let n=toMin(e.e)-st;if(n<0)n+=1440;
    let money=0;
    for(let i=0;i<n;i++){
      const rate=(cum+i)<lim?+p.trial:+p.base,ab=st+i,tm=ab%1440;
      const late=(ab>=1440||tm>=p.lateH*60||tm<360)?p.late/100:0;
      const eve=(!late&&tm>=p.eveH*60)?p.eve/100:0;
      const tb=late||eve,wk=isWknd(e.d)?p.wknd/100:0;
      money+=rate/60*(1+(p.stack==="add"?tb+wk:Math.max(tb,wk)));
    }
    cum+=n;
    const endAbs=st+n;let taxi=0;if(e.taxi){if(endAbs>=1440)taxi=+p.taxi2;else if(endAbs>=p.lateH*60)taxi=+p.taxi1}
    out.set(e,{n,money,taxi});
  });
  return out;
}

/* ============ i18n apply ============ */
function applyI18n(){
  document.documentElement.lang=LANG==="zh"?"zh-CN":"en";
  document.querySelectorAll("[data-i]").forEach(e=>{e.textContent=t(e.dataset.i)});
  document.querySelectorAll("[data-ip]").forEach(e=>{e.placeholder=t(e.dataset.ip)});
  document.querySelectorAll("#lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===LANG));
  const c=$("color").children;c[0].textContent=t("sg");c[1].textContent=t("sy");c[2].textContent=t("sr");
  const o=$("pStack").options;o[0].textContent=t("stackMax");o[1].textContent=t("stackAdd");
  $("eye").textContent=(SHOW?"👁 ":"🙈 ")+t(SHOW?"eyeOn":"eyeOff");$("eye").classList.toggle("on",SHOW);
  $("codes").innerHTML=t("codes").map(([c,d])=>`<button data-code="${c}">${c} · ${d}</button>`).join("");
}
I18N.zh.phTime="直接打数字，如 1515";I18N.en.phTime="Type digits, e.g. 1515";
I18N.zh.phBase="接着上一场会自动填";I18N.en.phBase="Filled in from the previous stream";
I18N.zh.phCur="后台看到的数";I18N.en.phCur="Number shown in the dashboard";

/* ============ tabs ============ */
let TAB=store.get("tab","today"),SUB=null;
function curSub(){return SUB||(new Date().getHours()>=15?"tm":"td")}
function showTab(tb){TAB=tb;store.set("tab",tb);
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tb));
  const sub=curSub();
  document.querySelectorAll("[data-pane]").forEach(e=>{const show=e.dataset.pane===tb&&(!e.dataset.sub||e.dataset.sub===sub);e.style.display=show?(e.classList.contains("sub")?"grid":"block"):"none"});
  document.querySelectorAll("#subSeg button").forEach(b=>b.classList.toggle("on",b.dataset.sub===sub));
  render();try{window.scrollTo(0,0)}catch(_){}
}

/* ============ TODAY ============ */
const myShifts=d=>sched.filter(r=>r.d===d&&r.m===cfg.me).sort((a,b)=>a.s.localeCompare(b.s));
const isSolo=r=>!sched.some(x=>x!==r&&x.d===r.d&&x.r===r.r&&x.s===r.s&&x.m&&x.m!==r.m);
function renderToday(){
  const T=TODAY(),list=myShifts(T);
  $("tdTitle").textContent=t("todayTitle",{md:md(T),wd:t("wd")[dow(T)],n:list.length});
  $("tdShifts").innerHTML=list.length?list.map((r,i)=>`<button class="shift${i===selIdx(list)?" on":""}" data-pick="${i}"><b>${r.s}–${r.e}</b> ${rtag(r.r)}<span class="badge ${isSolo(r)?"solo":"pair"}">${t(isSolo(r)?"solo":"pair")}</span><br><small>${esc(nm("host",r.h))}</small></button>`).join(""):`<div class="empty">${t("noShifts")}</div>`;
  const ck=checks[T]||{};
  const mk=(kind,items)=>items.map((txt,i)=>{const k=kind+i;return `<label class="ck${ck[k]?" done":""}"><input type="checkbox" data-ck="${k}"${ck[k]?" checked":""}><span>${txt}</span></label>`}).join("");
  $("preList").innerHTML=mk("pre",t("pre"));$("postList").innerHTML=mk("post",t("post"));
  const cnt=(kind,n)=>`${Object.keys(ck).filter(k=>k.startsWith(kind)&&ck[k]).length}/${n}`;
  $("preProg").textContent=cnt("pre",t("pre").length);$("postProg").textContent=cnt("post",t("post").length);
  renderCtx(list);
  renderTmr();
}
let tmSel=store.get("tmSel","");
function tmrHosts(D){
  const mine=myShifts(D).filter(r=>r.h),by={};mine.forEach(r=>(by[r.h]=by[r.h]||[]).push(r));
  return Object.keys(by).map(h=>{const rs=by[h],first=rs[0],c=hostCtx(first);
    const rooms=[...new Set(rs.map(r=>r.r))];const times=[];rs.forEach(r=>{const l=times[times.length-1];if(l&&l.e===r.s)l.e=r.e;else times.push({s:r.s,e:r.e})});
    return{h,d:D,rs,first,c,rooms,times,solo:rs.some(isSolo)}}).sort((a,b)=>a.first.s.localeCompare(b.first.s));
}
function confirmText(x){
  const hn=isCode(x.h)?"Host "+x.h:x.h,arr=hm(toMin(x.first.s)-(+cfg.arrive||15)),reh=!!store.get("reh."+x.d+"|"+x.h,false);
  const how=!x.c.prev?`please arrive by *${arr}*`:x.c.brk<15?"please come straight over after your previous stream":`after your earlier stream, have a little rest and then come over by *${arr}*`;
  const rooms=x.rooms.map(r=>isCode(r)?"Room "+r:r).join(" & "),tm=x.times.map(t=>t.s+"–"+t.e).join(" & ");
  return `Hiii ${hn}! 😊\n\nJust confirming your livestream tomorrow:\n📍 *${rooms}*\n⏰ *${tm}*, ${how}${reh?"\nWe'll film a rehearsal beforehand, so please be on time.":""}\n\nPlease reply or like this message before *${cfg.replyBy||"20:00"} tonight* to confirm.\n\nIf you're feeling unwell or can't make it, please let me know as soon as possible.\n\nI'll remind you again before we go live. Thank you xx`;
}
function waBtns(txt){return `<div class="btnrow"><button class="btn sec" data-copy="${esc(txt)}">${t("copyMsg")}</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">${t("openWA")}</a></div>`}
function renderTmr(){
  const D=addDays(TODAY(),1),L=tmrHosts(D);
  $("tmSub").textContent=t("tmSub",{md:md(D),wd:t("wd")[dow(D)]})+(L.length?" · "+t("tmHas",{n:myShifts(D).length}):"");
  if(!L.length){$("tmOverview").innerHTML=`<div class="empty">${t("noShiftsTm")}</div>`;$("tmTasks").style.display="none";$("tmHostCard").style.display="none";return}
  const show=curSub()==="tm";
  let sel=L.findIndex(x=>x.h===tmSel);if(sel<0)sel=0;
  $("tmOverview").innerHTML=`<div class="hint" style="margin:0 0 4px">${t("tmDeadline",{t:cfg.replyBy||"20:00"})}</div>`+L.map((x,i)=>{
    const reh=!!store.get("reh."+D+"|"+x.h,false),inG=cfg.groups.includes(x.h);
    const g=x.solo?`<span class="badge ${inG?"pair":"solo"}">${inG?"✓ "+t("grpIn"):"✗ "+t("grpOut")}</span>`:`<span class="badge pair">${t("grpNA")}</span>`;
    return `<button class="shift${i===sel?" on":""}" data-tmh="${esc(x.h)}"><b>${esc(nm("host",x.h))}</b>${g}${reh?`<span class="badge pair">🎬 ${t("rehY")}</span>`:""}<br><small>${x.rooms.map(rtag).join(" ")} · ${x.times.map(tt=>tt.s+"–"+tt.e).join(" & ")}${x.c.prev?" · "+t("tmPrevAt",{room:esc(nm("room",x.c.prev.r))}):""}</small></button>`}).join("");
  // tonight tasks
  let tk=`<h2>${t("tmTasks")}</h2>`;
  const va=t("rehAskMsg",{ops:nm("ops",cfg.ops.video),md:md(D),list:myShifts(D).filter(r=>r.h).map(r=>`${nm("room",r.r)} ${nm("host",r.h)} ${r.s}`).join(", ")});
  tk+=`<div class="msg"><div class="when">${t("tmStep1",{ops:nm("ops",cfg.ops.video)})}</div><div class="out" style="margin-top:4px">${esc(va)}</div>${waBtns(va)}</div>`;
  const miss=L.filter(x=>x.solo&&!cfg.groups.includes(x.h));
  if(miss.length){miss.forEach(x=>{const msg=t("askMsg",{ops:nm("ops",cfg.ops.sched),md:md(D),host:nm("host",x.h),list:x.rs.map(r=>`${nm("room",r.r)} ${r.s}–${r.e}`).join(", ")});tk+=`<div class="msg"><div class="when">${t("tmStep2",{ops:nm("ops",cfg.ops.sched)})}<span>${esc(nm("host",x.h))}</span></div><div class="out" style="margin-top:4px">${esc(msg)}</div>${waBtns(msg)}</div>`})}
  const wk=new Map();for(let i=2;i<=7;i++){const d=addDays(TODAY(),i);myShifts(d).filter(r=>r.h&&isSolo(r)&&!cfg.groups.includes(r.h)).forEach(r=>{if(!wk.has(r.h))wk.set(r.h,md(d))})}
  if(wk.size)tk+=`<div class="hint">${t("tmWeekMiss",{list:[...wk].map(([h,d])=>nm("host",h)+"（"+d+"）").join("、")})}</div>`;
  tk+=`<div class="step3">${t("tmStep3")}</div>`;
  $("tmTasks").innerHTML=tk;$("tmTasks").style.display=show?"block":"none";
  // host detail
  const x=L[sel],rk="reh."+D+"|"+x.h,reh=!!store.get(rk,false),inG=cfg.groups.includes(x.h);
  $("tmAv").textContent=nm("host",x.h).slice(-1);$("tmHostName").textContent=nm("host",x.h);$("tmHostSub").textContent=x.rooms.map(r=>nm("room",r)).join(" & ")+" · "+x.times.map(tt=>tt.s+"–"+tt.e).join(" & ");
  let body=`<div class="ctx">${x.c.prev?t("ctxPrev",{room:esc(nm("room",x.c.prev.r)),s:x.c.prev.s,e:x.c.prev.e,mod:""})+"<br>"+(x.c.brk>0?t("ctxBrk",{n:x.c.brk}):t("ctxNoBrk")):t("ctxFirstTm",{arr:hm(toMin(x.first.s)-(+cfg.arrive||15))})}<br>${x.solo?(inG?t("tmGrpOk"):`<span class="hot">${t("tmGrpNo")}</span>`):t("tmGrpPair")}</div>`;
  body+=`<div class="opts"><label class="toggle"><input type="checkbox" data-rehk="${esc(rk)}"${reh?" checked":""}><span>${t("rehLabel")}</span></label><label class="toggle"><input type="checkbox" data-ingrp="${esc(x.h)}"${inG?" checked":""}><span>${t("inGrpLabel")}</span></label></div><div class="hint">${t("keepHint")}</div>`;
  const ct=confirmText(x);
  body+=`<div class="msg" style="border-top:0;padding-top:14px"><div class="when">${t("tmConfirm")}</div><div class="out" style="margin-top:4px">${esc(ct)}</div>${waBtns(ct)}</div>`;
  $("tmHostBody").innerHTML=body;$("tmHostCard").style.display=show?"block":"none";
}
let tdSel=store.get("tdSel","");
function selIdx(list){const nowM=new Date().getHours()*60+new Date().getMinutes();let i=list.findIndex(r=>r.r+"|"+r.s===tdSel);if(i<0)i=list.findIndex(r=>toMin(r.e)>nowM);if(i<0)i=list.length-1;return i}
function hostCtx(r){
  const same=sched.filter(x=>x.d===r.d&&x.h===r.h&&x!==r);
  const prev=same.filter(x=>toMin(x.e)<=toMin(r.s)).sort((a,b)=>toMin(b.e)-toMin(a.e))[0]||null;
  const next=same.filter(x=>toMin(x.s)>=toMin(r.e)).sort((a,b)=>toMin(a.s)-toMin(b.s))[0]||null;
  return{prev,next,brk:prev?toMin(r.s)-toMin(prev.e):null,gapNext:next?toMin(next.s)-toMin(r.e):null};
}
function msgBox(when,title,txt){
  return `<div class="msg"><div class="when">${esc(when)}<span>${esc(title)}</span></div><div class="out" style="margin-top:4px">${esc(txt)}</div><div class="btnrow"><button class="btn sec" data-copy="${esc(txt)}">${t("copyMsg")}</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">${t("openWA")}</a></div></div>`;
}
function renderCtx(list){
  const card=$("ctxCard");const i=selIdx(list),r=list[i];
  if(!r||!r.h||curSub()!=="td"){card.style.display="none";if(!r||!r.h)return}
  const c=hostCtx(r),room=nm("room",r.r),hn=isCode(r.h)?"Host "+r.h:r.h,arr=hm(toMin(r.s)-(+cfg.arrive||15));
  $("ctxAv").textContent=(nm("host",r.h)).slice(-1);$("ctxName").textContent=nm("host",r.h);$("ctxSub").textContent=`${room} · ${r.s}–${r.e}`;
  let info="";
  if(c.prev){info+=`<div>${t("ctxPrev",{room:esc(nm("room",c.prev.r)),s:c.prev.s,e:c.prev.e,mod:c.prev.m&&c.prev.m!==cfg.me?t("ctxModOf",{m:esc(nm("mod",c.prev.m))}):""})}</div><div>${c.brk>0?t("ctxBrk",{n:c.brk}):t("ctxNoBrk")}</div>`}
  else info+=`<div>${t("ctxFirst",{arr})}</div>`;
  info+=c.next?`<div style="margin-top:4px">${t("ctxNext",{room:esc(nm("room",c.next.r)),s:c.next.s,e:c.next.e})}${c.gapNext<=15?`<br><span class="hot">${t("ctxHot")}</span>`:""}</div>`:`<div style="margin-top:4px">${t("ctxNextNone")}</div>`;
  $("ctxInfo").innerHTML=info;
  const rk="reh."+r.d+"|"+r.h,reh=!!store.get(rk,false);$("reh").checked=reh;$("reh").dataset.k=rk;
  const REH=reh?" We'll film a rehearsal first, so please be on time.":"";
  const R15=`Hi ${hn}! The *${room}* livestream starts in *15 minutes*. Please head over now if you can. See you soon xx`;
  const roomEN=isCode(r.r)?"Room "+r.r:r.r;
  const R15e=R15.replace(room,roomEN);
  let m="";
  if(!c.prev){
    m+=msgBox(t("wSend",{t:hm(toMin(r.s)-60)}),t("mFirst1h"),`Hiii ${hn}! 😊

Just a reminder about your livestream today:
📍 *${roomEN}*
⏰ *${r.s}–${r.e}*, please arrive by *${arr}*${REH?"\n"+REH.trim():""}

If you're running late, please let me know straight away.

See you soon! xx`);
    m+=msgBox(t("wSend",{t:hm(toMin(r.s)-15)}),t("m15"),R15e);
    m+=msgBox(t("wSend",{t:hm(toMin(r.s)-15)}),t("mHow"),"Hi babe, how long will you be? xx");
  }else{
    const gap=c.brk>=15;
    m+=msgBox(t("wSend",{t:hm(toMin(r.s)-30)}),t(gap?"mChainGap":"mChain"),gap
      ?`Hi ${hn}! 😊 Just a reminder that your next livestream, *${roomEN}*, starts at *${r.s}*. Please come over by *${arr}* once you've finished your current stream.${REH} Thank you xx`
      :`Hi ${hn}! 😊 Just a reminder that your next livestream, *${roomEN}*, starts at *${r.s}*. Please come straight over after your stream.${REH} Thank you xx`);
    if(gap)m+=msgBox(t("wSend",{t:hm(toMin(r.s)-15)}),t("m15"),R15e);
    if(c.prev.m&&c.prev.m!==cfg.me)m+=msgBox(t("wSend",{t:hm(toMin(c.prev.e)-15)})+" · "+t("wTell"),t("mPrevMod"),t("prevModMsg",{host:nm("host",r.h),e:c.prev.e,s:r.s,room,reh:reh?t("rehCN"):""}));
  }
  if(c.next&&c.gapNext<=15)m+=msgBox(t("wSend",{t:hm(toMin(r.e)-10)}),t("mWrap"),`Hi ${hn}! Just a heads-up: we'll wrap up at ${r.e} so you can make it to ${isCode(c.next.r)?"Room "+c.next.r:c.next.r} on time xx`);
  m+=`<details><summary>${t("mLost")}</summary>${msgBox(t("wNeed"),t("mLost"),`Hi ${hn}, I've been trying to reach you about today's *${roomEN}* livestream at *${r.s}* but haven't heard back. Please reply as soon as you can to let me know if you're on your way. Thank you xx`)}</details>`;
  $("ctxMsgs").innerHTML=m;card.style.display=curSub()==="td"?"block":"none";
}

/* ============ REPORT ============ */
const cumKey=(d,r)=>"cum."+d+"."+r;
function fillSelects(){
  const opt=(kind,arr,v)=>`<option value="">—</option>`+arr.map(x=>`<option value="${esc(x)}"${x===v?" selected":""}>${esc(nm(kind,x))}</option>`).join("");
  $("room").innerHTML=opt("room",cfg.rooms,S.room);$("host").innerHTML=opt("host",cfg.hosts,S.host);$("mod").innerHTML=opt("mod",cfg.mods,S.mod);
  $("mRoom").innerHTML=opt("room",cfg.rooms,"");
  $("me").innerHTML=cfg.mods.map(x=>`<option value="${esc(x)}"${x===cfg.me?" selected":""}>${esc(nm("mod",x))}</option>`).join("");
  const sh=myShifts(S.date||TODAY());
  $("shiftSel").innerHTML=`<option value="">—</option>`+sh.map((r,i)=>`<option value="${i}"${r.r===S.room&&r.s===S.schS?" selected":""}>${r.s}–${r.e} · ${esc(nm("room",r.r))} · ${esc(nm("host",r.h))}</option>`).join("");
}
function pickShift(r){
  const prevCum=store.get(cumKey(r.d,r.r),null);
  Object.assign(S,blankSession(),{date:r.d,room:r.r,host:r.h,mod:r.m,schS:r.s,schE:r.e,start:r.s,first:prevCum==null,base:prevCum==null?"":String(prevCum)});
  save("session");
}
function sessGmv(v){const c=parseFloat(v);if(isNaN(c))return null;return S.first?c:c-(parseFloat(S.base)||0)}
function renderReport(){
  fillSelects();
  $("dateShow").textContent=md(S.date);
  ["start","schS","schE","end","base","cur","fin"].forEach(k=>{if(document.activeElement!==$(k))$(k).value=S[k]||""});
  $("date").value=S.date;$("first").checked=!!S.first;$("baseBox").style.display=S.first?"none":"block";
  $("slot").textContent=S.slot+"h";
  $("whoLine").textContent=S.room?t("who",{room:nm("room",S.room),host:nm("host",S.host),mod:nm("mod",S.mod)}):"";
  [...$("color").children].forEach(b=>b.classList.toggle("on",b.dataset.v===S.color));
  $("slotHint").textContent=S.log.length?t("slotHint",{n:S.log.length+1}):"";
  const g=sessGmv(S.cur);
  $("diffLine").innerHTML=g==null?"":(g<0?t("diffNeg"):t(S.first?"diffFirst":"diffNorm",{v:Math.round(g)}));
  if(g!=null&&S.room&&S.host){
    const txt=t("halfFmt",{md:md(S.date),room:nm("room",S.room),host:nm("host",S.host),slot:S.slot,gmv:Math.round(g),gmvh:Math.round(g/S.slot),color:t("c"+S.color)});
    $("halfOut").textContent=txt;
  }else $("halfOut").textContent=t("fillHint");
  const zero=g===0&&S.slot>=1;$("zeroBox").style.display=zero?"block":"none";
  if(zero)$("zeroOut").textContent=t("zeroMsg",{room:nm("room",S.room),host:nm("host",S.host),slot:S.slot});
  $("log").innerHTML=S.log.map(l=>`<div>${esc(l)}</div>`).join("");
  $("sumOut").textContent=sumText()||t("fillSum");
}
function sumText(){
  const s=toMin(S.start),e=toMin(S.end),g=sessGmv(S.fin);
  if(s==null||e==null||g==null||!S.room)return"";
  let n=e-s;if(n<=0)n+=1440;
  return t("sumFmt",{md:md(S.date),room:nm("room",S.room),s:hm(s),e:hm(e),dur:dur(n),gmv:Math.round(g),gmvh:Math.round(g/n*60),host:nm("host",S.host),mod:nm("mod",S.mod)});
}
function commitSummary(){
  const s=toMin(S.start),e=toMin(S.end),g=sessGmv(S.fin);let n=e-s;if(n<=0)n+=1440;
  const ent={d:S.date,r:S.room,h:S.host,s:hm(s),e:hm(e),ss:S.schS,se:S.schE,taxi:false};
  const i=worklog.findIndex(w=>w.d===ent.d&&w.r===ent.r&&w.s===ent.s);
  if(i>=0){ent.taxi=worklog[i].taxi;worklog[i]=ent}else worklog.push(ent);save("worklog");
  const rep={d:S.date,r:S.room,h:S.host,start:ent.s,end:ent.e,min:n,gmv:Math.round(g),gmvh:Math.round(g/n*60)};
  const j=reports.findIndex(x=>x.d===rep.d&&x.r===rep.r&&x.start===rep.start);if(j>=0)reports[j]=rep;else reports.push(rep);save("reports");
  store.set(cumKey(S.date,S.room),parseFloat(S.fin));
}

/* ============ HOURS ============ */
let wkOff=0;
function weekRange(off){const d=new Date();const w=(d.getDay()+6)%7;const mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-w+off*7);return[ymd(mon),addDays(ymd(mon),6)]}
function renderHours(){
  const map=calcAll(),[a,b]=weekRange(wkOff);
  $("wkLabel").textContent=t("wkLabel",{a:md(a),b:md(b)});
  const wk=worklog.filter(e=>e.d>=a&&e.d<=b).sort((x,y)=>(y.d+y.s).localeCompare(x.d+x.s));
  let tm=0,mny=0;wk.forEach(e=>{const c=map.get(e);tm+=c.n;mny+=c.money+c.taxi});
  $("wkStats").innerHTML=stat(t("stHours"),fmtH(tm))+stat(t("stPay"),money(mny));
  const wdays=[...new Set(wk.map(e=>e.d))];let openD=store.get("hOpen",null);if(!wdays.includes(openD))openD=wdays[0];
  $("wkList").innerHTML=wk.length?wdays.map((d,di)=>{const es=wk.filter(e=>e.d===d).sort((a,b)=>a.s.localeCompare(b.s));let dn=0,dm=0;es.forEach(e=>{const c=map.get(e);dn+=c.n;dm+=c.money+c.taxi});
    return `<details class="dayg hd${di%2?" alt":""}" data-hday="${d}"${d===openD?" open":""}><summary class="dayh"><b>${t("wd")[dow(d)]} ${md(d)}</b><span>${t("nShifts",{n:es.length})} · ${fmtH(dn)} · ${money(dm)}</span></summary>`+es.map(e=>{const c=map.get(e),i=worklog.indexOf(e),late=toMin(e.s)+c.n>=cfg.pay.lateH*60;
      return `<div class="ent"><div class="tmc"><span class="tm">${e.s}–${e.e}</span>${e.ss?`<small>${t("schShort")} ${e.ss}–${e.se}</small>`:""}</div>${rtag(e.r)}<div class="m"></div>${late?`<label><input type="checkbox" data-taxi="${i}"${e.taxi?" checked":""}>${t("taxi")}</label>`:""}<div class="rt"><b>${dur(c.n)}</b><small>${money(c.money+c.taxi)}</small></div><span class="x" data-del="${i}" title="${t("del")}">×</span></div>`}).join("")+`</details>`}).join(""):`<div class="empty">${t("noEnt")}</div>`;
  const mo=TODAY().slice(0,7),m=+mo.slice(5);let mm=0,mp=0;
  worklog.filter(e=>e.d.startsWith(mo)).forEach(e=>{const c=map.get(e);mm+=c.n;mp+=c.money+c.taxi});
  $("moStats").innerHTML=stat(t("stMoH",{m}),fmtH(mm))+stat(t("stMoP",{m}),money(mp));
  const p=cfg.pay;["Trial","Base","TrialH","Offset","Wknd","Eve","EveH","Late","LateH","Taxi1","Taxi2"].forEach(k=>{const key=k[0].toLowerCase()+k.slice(1);if(document.activeElement!==$("p"+k))$("p"+k).value=p[key]});
  $("pStack").value=p.stack;$("payBox").style.display=SHOW?"block":"none";
}
const RC=[["#E7F3F8","#337EA9"],["#F6F3F9","#9065B0"],["#EDF3EC","#448361"],["#FBECDD","#D9730D"],["#FAF1F5","#C14C8A"],["#F4EEEE","#9F6B53"],["#FBF3DB","#CB912F"]];
const rtag=r=>{const i=Math.max(0,cfg.rooms.indexOf(r))%RC.length,[bg,fg]=RC[i];return `<span class="rtag" style="background:${bg};color:${fg}">${esc(nm("room",r))}</span>`};
let SHOW=store.get("show",false);
const money=v=>SHOW?"£"+(+v).toFixed(2):`<span class="masked">£••.••</span>`;
const stat=(a,b)=>`<div class="stat"><small>${a}</small><b>${b}</b></div>`;

/* ============ RECEIPT ============ */
let rcReveal=false;
function showReceipt(reveal){rcReveal=!!reveal;
  const map=calcAll();const days=[...new Set(worklog.map(e=>e.d))].sort();
  const d=days.includes(TODAY())?TODAY():days[days.length-1];
  $("rcClose").textContent=t("close");
  if(!d){$("paper").innerHTML=`<div class="rc-c">${t("rcNone")}</div>`;$("rcpt").classList.add("show");return}
  const ents=worklog.filter(e=>e.d===d).sort((a,b)=>a.s.localeCompare(b.s));
  let am=0,sm=0,wage=0,taxi=0,gmv=0;
  const items=ents.map(e=>{const c=map.get(e);am+=c.n;wage+=c.money;taxi+=c.taxi;
    const ss=toMin(e.ss),se=toMin(e.se);if(ss!=null&&se!=null)sm+=se-ss;
    const r=reports.find(x=>x.d===d&&x.r===e.r&&x.start===e.s);if(r)gmv+=r.gmv;
    return `<div class="rc-item"><div class="h">${esc(nm("room",e.r))}${e.h?" × "+esc(nm("host",e.h)):""}</div><div class="r"><span>${e.s}–${e.e}</span><span class="dots"></span><span>${dur(c.n)}</span></div>${r?`<div class="g">GMV £${r.gmv} · £${r.gmvh}/h</div>`:""}</div>`}).join("");
  const no=d.slice(2).replace(/-/g,"")+"-"+String(ents.length).padStart(2,"0");
  const L=(a,b,cls="")=>`<div class="r ${cls}"><span>${a}</span><span class="dots"></span><span>${b}</span></div>`;
  $("paper").innerHTML=`<div class="rc-logo">LIVE · MOD</div><div class="rc-c">${t("appTitle")}</div><div class="rc-s">RECEIPT No.${no}</div><div class="rc-s">${md(d)} ${t("wd")[dow(d)]} · ${esc(nm("mod",cfg.me))}</div>
  <div class="dash"></div>${items}<div class="dash"></div>
  ${L(t("rcAct"),`<b>${dur(am)}</b>`)}${sm?L(t("rcSch"),dur(sm)):""}${gmv?L("GMV","£"+gmv):""}
  <div class="dbl"></div>
  ${rcReveal?`${L(t("rcWage"),"£"+wage.toFixed(2))}${taxi?L(t("rcTaxi"),"£"+taxi.toFixed(2)):""}${L(t("rcNet"),"£"+(wage+taxi).toFixed(2),"rc-total")}<div class="rc-s" style="margin-top:6px">${t("rcNote")}</div>`:`<button class="rc-peek" id="rcShow">${t("rcPeek")}</button>`}
  <div class="barcode"></div><div class="rc-s">*${no}*</div>
  <div class="rc-c" style="margin-top:10px">${t("rcBye")}</div><div class="rc-c"><span class="rc-stamp">${t("rcTitle")}</span></div>`;
  const rc=$("rcpt");rc.classList.remove("show");void rc.offsetWidth;rc.classList.add("show");
}

/* ============ SETTINGS ============ */
function renderSet(){
  fillSelects();$("arrive").value=cfg.arrive;$("opsVideo").value=nm("ops",cfg.ops.video);$("opsSched").value=nm("ops",cfg.ops.sched);
  const opt=(kind,arr,v)=>arr.map(x=>`<option value="${esc(x)}"${x===v?" selected":""}>${esc(nm(kind,x))}</option>`).join("");
  $("aRoom").innerHTML=`<option value="">—</option>`+opt("room",cfg.rooms,"");$("aHost").innerHTML=`<option value="">—</option>`+opt("host",cfg.hosts,"");$("aMod").innerHTML=opt("mod",cfg.mods,cfg.me);
  if(!$("aDate").value)$("aDate").value=addDays(TODAY(),1);
  const up=sched.map((r,i)=>[r,i]).filter(([r])=>r.d>=TODAY()).sort((a,b)=>(a[0].d+a[0].s).localeCompare(b[0].d+b[0].s));
  const days=[...new Set(up.map(([r])=>r.d))];
  $("schedList").innerHTML=up.length?days.map((d,di)=>{const rows=up.filter(([r])=>r.d===d);
    return `<div class="dayg${di%2?" alt":""}"><div class="dayh">${t("wd")[dow(d)]} ${md(d)}<span>${t("nShifts",{n:rows.length})}</span></div>`+rows.map(([r,i])=>{const other=r.m&&r.m!==cfg.me;
      return `<div class="li${other?" other":""}"><span class="tm">${r.s}–${r.e}</span>${rtag(r.r)}<span class="hn">${esc(nm("host",r.h))}${other?` <small>· ${esc(nm("mod",r.m))}</small>`:""}</span><span class="x" data-dels="${i}">×</span></div>`}).join("")+`</div>`}).join(""):`<div class="empty">${t("noUpcoming")}</div>`;
  const chips=(id,kind,arr)=>{$(id).innerHTML=arr.map((x,i)=>`<div class="nrow"><input value="${esc(nm(kind,x))}" data-ren="${kind}:${i}"><button class="btn sec sm del" data-rm="${kind}:${i}">${t("delBtn")}</button></div>`).join("")};
  chips("roomChips","room",cfg.rooms);chips("hostChips","host",cfg.hosts);chips("modChips","mod",cfg.mods);
  $("cntRoom").textContent=t("nPeople",{n:cfg.rooms.length});$("cntHost").textContent=t("nPeople",{n:cfg.hosts.length});$("cntMod").textContent=t("nPeople",{n:cfg.mods.length});
  $("grpChips").innerHTML=cfg.hosts.map(h=>`<span class="chip${cfg.groups.includes(h)?" on":""}" data-grp="${esc(h)}" style="cursor:pointer">${cfg.groups.includes(h)?"✓ ":""}${esc(nm("host",h))}</span>`).join("");
}

/* ============ render ============ */
function render(){if(TAB==="today")renderToday();else if(TAB==="report")renderReport();else if(TAB==="hours")renderHours();else renderSet()}

/* ============ events ============ */
document.addEventListener("click",e=>{
  const el=e.target.closest("button,[data-grp],[data-rm],[data-dels]");if(!el)return;
  const d=el.dataset;
  if(d.tab)return showTab(d.tab);
  if(d.sub){SUB=d.sub;return showTab("today")}
  if(d.l){LANG=d.l;store.set("lang",LANG);applyI18n();return render()}
  if(d.tmh!==undefined){tmSel=d.tmh;store.set("tmSel",tmSel);render();setTimeout(()=>{try{$("tmHostCard").scrollIntoView({behavior:"smooth",block:"start"})}catch(_){}},30);return}
  if(d.pick!==undefined){const r=myShifts(TODAY())[+d.pick];tdSel=r.r+"|"+r.s;store.set("tdSel",tdSel);render();setTimeout(()=>{try{$("ctxCard").scrollIntoView({behavior:"smooth",block:"start"})}catch(_){}},30);return}
  if(d.copy!==undefined)return copy(d.copy);
  if(d.code)return copy(d.code);
  if(d.now){S[d.now]=nowHM();save("session");return render()}
  if(d.v){S.color=d.v;save("session");return render()}
  if(d.rcpt){$("rwrap").style.animation="";return showReceipt(false)}
  if(el.id==="rcShow"){$("rwrap").style.animation="none";return showReceipt(true)}
  if(el.id==="rcClose")return $("rcpt").classList.remove("show");
  if(d.del!==undefined){worklog.splice(+d.del,1);save("worklog");return render()}
  if(d.grp!==undefined){const h=d.grp,i=cfg.groups.indexOf(h);i>=0?cfg.groups.splice(i,1):cfg.groups.push(h);save("cfg");return render()}
  if(d.dels!==undefined){sched.splice(+d.dels,1);save("sched");return render()}
  if(d.rm){const[k,i]=d.rm.split(":");if(!confirm(t("confirmDel",{n:nm(k,cfg[k+"s"][+i])})))return;cfg[k+"s"].splice(+i,1);save("cfg");return render()}
  switch(el.id){
    case"minus":S.slot=Math.max(0.5,S.slot-0.5);save("session");return render();
    case"plus":S.slot+=0.5;save("session");return render();
    case"copyHalf":{const tx=$("halfOut").textContent;if(sessGmv(S.cur)==null)return;copy(tx);S.log.unshift(nowHM()+" · "+tx);S.slot+=0.5;save("session");return render()}
    case"copyZero":return copy($("zeroOut").textContent);
    case"copySum":{const tx=sumText();if(!tx)return;copy(tx);commitSummary();return render()}
    case"newSession":S=blankSession();save("session");return render();
    case"wkPrev":wkOff--;return render();case"wkNext":wkOff++;return render();
    case"copyWeek":{const map=calcAll(),[a,b]=weekRange(wkOff);const wk=worklog.filter(x=>x.d>=a&&x.d<=b).sort((x,y)=>(x.d+x.s).localeCompare(y.d+y.s));let tm=0;
      const lines=wk.map(x=>{const c=map.get(x);tm+=c.n;return `${md(x.d)} ${nm("room",x.r)} ${x.s}-${x.e}（${fmtH(c.n)}）${x.taxi?" "+t("taxi"):""}`});
      return copy(t("weekCopy",{a,b,h:fmtH(tm)})+"\n"+lines.join("\n"))}
    case"mAdd":{const dd=$("mDate").value,r=$("mRoom").value,s=$("mS").value,e2=$("mE").value;if(!dd||!r||!s||!e2)return;worklog.push({d:dd,r,h:"",s,e:e2,ss:"",se:"",taxi:false});save("worklog");toast(t("saved"));return render()}
    case"addRoom":case"addHost":case"addMod":{const k=el.id.slice(3).toLowerCase(),inp=$("new"+el.id.slice(3)),v=inp.value.trim();if(v&&!cfg[k+"s"].includes(v)){cfg[k+"s"].push(v);save("cfg")}inp.value="";return render()}
    case"goReport":{const l=myShifts(TODAY());const r=l[selIdx(l)];if(r)pickShift(r);return showTab("report")}
    case"eye":SHOW=!SHOW;store.set("show",SHOW);applyI18n();return render();
    case"aAdd":{const r={d:$("aDate").value,r:$("aRoom").value,s:normT($("aS").value),e:normT($("aE").value),h:$("aHost").value,m:$("aMod").value};
      if(!r.d||!r.r||!r.s||!r.e)return toast(t("needFields"));sched.push(r);save("sched");store.set("isDemo",false);$("aS").value=$("aE").value="";toast(t("shiftAdded"));return render()}
    case"exportAll":return copy(JSON.stringify({cfg,sched,worklog,reports},null,1));
    case"resetAll":if(confirm(t("confirmReset"))){["cfg","sched","worklog","reports","checks","session","isDemo","demoDay","tdSel"].forEach(k=>{try{localStorage.removeItem(NS+k)}catch(_){}});
      try{Object.keys(localStorage).filter(k=>k.startsWith(NS+"cum.")).forEach(k=>localStorage.removeItem(k))}catch(_){}loadAll();render()}return;
  }
});
$("rcpt").addEventListener("click",e=>{if(e.target.id==="rcpt")$("rcpt").classList.remove("show")});
document.addEventListener("change",e=>{
  const el=e.target,d=el.dataset;
  if(d.ren){const[k,i]=d.ren.split(":"),old=cfg[k+"s"][+i];let nv=el.value.trim();if(!nv||nv===nm(k,old))return render();
    const f={room:"r",host:"h",mod:"m"}[k];cfg[k+"s"][+i]=nv;
    sched.forEach(r=>{if(r[f]===old)r[f]=nv});worklog.forEach(r=>{if(k==="room"&&r.r===old)r.r=nv;if(k==="host"&&r.h===old)r.h=nv});reports.forEach(r=>{if(k==="room"&&r.r===old)r.r=nv;if(k==="host"&&r.h===old)r.h=nv});
    if(k==="host"){const gi=cfg.groups.indexOf(old);if(gi>=0)cfg.groups[gi]=nv}if(k==="mod"&&cfg.me===old)cfg.me=nv;
    ["cfg","sched","worklog","reports"].forEach(save);toast(t("saved"));return render()}
  if(el.id==="opsVideo"||el.id==="opsSched"){cfg.ops[el.id==="opsVideo"?"video":"sched"]=el.value.trim()||"A";save("cfg");return render()}
  if(d.ingrp!==undefined){const h=d.ingrp,i=cfg.groups.indexOf(h);if(el.checked&&i<0)cfg.groups.push(h);if(!el.checked&&i>=0)cfg.groups.splice(i,1);save("cfg");return render()}
  if(d.rehk){store.set(d.rehk,el.checked);return render()}
  if(el.id==="reh"){store.set(el.dataset.k,el.checked);return render()}
  if(d.ck){const T=TODAY();checks[T]=checks[T]||{};checks[T][d.ck]=el.checked;save("checks");return render()}
  if(d.taxi!==undefined){worklog[+d.taxi].taxi=el.checked;save("worklog");return render()}
  if(el.id==="shiftSel"&&el.value!==""){pickShift(myShifts(S.date)[+el.value]);return render()}
  if(["room","host","mod"].includes(el.id)){S[el.id]=el.value;save("session");return render()}
  if(el.id==="date"){S.date=el.value||TODAY();save("session");return render()}
  if(el.id==="first"){S.first=el.checked;save("session");return render()}
  if(el.id==="me"){cfg.me=el.value;save("cfg");return render()}
  if(el.id==="pStack"){cfg.pay.stack=el.value;save("cfg");return render()}
  if(["start","schS","schE","end"].includes(el.id)){S[el.id]=normT(el.value);save("session");return render()}
});
document.addEventListener("toggle",e=>{const el=e.target;if(el.dataset&&el.dataset.hday&&el.open){store.set("hOpen",el.dataset.hday);document.querySelectorAll("[data-hday]").forEach(x=>{if(x!==el)x.open=false})}},true);
document.addEventListener("input",e=>{
  const el=e.target;
  if(["base","cur","fin"].includes(el.id)){S[el.id]=el.value;save("session");return render()}
  if(el.id==="arrive"){cfg.arrive=+el.value||0;save("cfg");return}
  if(/^p[A-Z]/.test(el.id)&&el.id!=="pStack"){const k=el.id.slice(1),key=k[0].toLowerCase()+k.slice(1);cfg.pay[key]=+el.value;save("cfg");
    const map=calcAll();const[a,b]=weekRange(wkOff);let tm=0,m=0;worklog.filter(x=>x.d>=a&&x.d<=b).forEach(x=>{const c=map.get(x);tm+=c.n;m+=c.money+c.taxi});$("wkStats").innerHTML=stat(t("stHours"),fmtH(tm))+stat(t("stPay"),money(m))}
});

loadAll();applyI18n();showTab(TAB);
