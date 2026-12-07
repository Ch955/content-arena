// Office Politics Ep 14 "బాస్ గెలవాల్సిందే!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 13's world.js).
// ONE set: the OPEN OFFICE on a Friday afternoon (the QUIZ SCORE wall screen, Ramesh + Suresh at their desks with quiz buzzers, the
// wall clock, the FUN FRIDAY easel) + the quiz PODIUM on the right (the gold trophy, the boss's own buzzer), the manager's glass cabin
// behind it (static). All our own plain drawings: no app, company or brand name.
// Beats: the manager's Friday speech: 'Team! today I'm not your boss... I'm your friend!' (STAMP: NO BOSS TODAY) -> 'whoever wins the
// quiz... the trophy is theirs!' -> the quiz (time-lapse): Q1 Ramesh BZZT ✅, Q2 Suresh ✅, Q3 the boss ❌ -> the score RAMESH 5 · SURESH 3
// · BOSS 0 -> 'wait! new rule... boss points double!' -> Suresh, helpfully: 'sir... double of zero is still zero, no?' (crickets; the
// eye twitch; silent follow tap) -> 'then... the last question is worth a hundred points!' (he walks to the podium) -> reading the card:
// 'who is the best manager?... ME!' (his own BZZT) -> the score rolls BOSS 0 -> 100, he grabs the trophy -> Ramesh: 'sir... you wrote
// that question yourself!' -> 'I wrote the rules too! fair game!' -> he pops his own party popper and garlands himself (BEST TEAM
// PLAYER: ME!) -> FAAAH (Ramesh + Suresh) -> the punch, the SAMETHA: 'sir... taanu pattina kundetiki... moode kaallu!' -> FREEZE ->
// 0.3 s silence -> reaction: a cartoon rabbit with FOUR legs, the boss's finger counts '1... 2... 3!' (the 4th leg wiggles, ignored);
// the FUN FRIDAY REPORT; the loop: 'NEXT FRIDAY: CRICKET · UMPIRE = BOSS' -> ending card = the sametha -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","మా boss కూడా ఇంతే 😂","#1E88E5",30,1285],["Divya","RULE #3: BOSS WINS 😴","#D81B60",560,1285],["Teja","@office_buddy చూడు 😂","#2E7D32",230,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85), HY=H85-392*S85;
const SUR_X=40, RAM_X=300, MG_SP=860, MG_POD=990;
const TABLE_Y=1330, TOP=TABLE_Y+16, RBZ=395, SBZ=165;        // the desks; Ramesh's + Suresh's buzzers
const PX0=1030, PX1=1250, PTOP=1330, MBZ=1080, TRX=1170;     // the podium; the boss's buzzer; the trophy
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);

// ===== OPEN OFFICE =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#EAF3F8"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#B7C6D3"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#CDD7E0"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#BCC8D3","stroke-width":4},W);
// bunting (Friday fun) across the top
{const bg=el("g",{},W); el("path",{d:"M-500 250 Q300 330 1100 250 Q1600 200 2000 260",fill:"none",stroke:"#8D6E63","stroke-width":4},bg);
 const cols=["#E53935","#FDD835","#43A047","#1E88E5","#8E24AA","#FB8C00"];
 for(let k=0;k<26;k++){const x=-480+k*96, u=clamp((x+500)/1600), y=x<1100?250+160*u*(1-u):255;
   el("polygon",{points:`${x-22},${y} ${x+22},${y} ${x},${y+46}`,fill:cols[k%6],stroke:INK,"stroke-width":3},bg)}}
// the QUIZ SCORE wall screen (generic, no product name)
const SSX=-250, SSY=330, SSW=500, SSH=300;
const ssG=el("g",{transform:`translate(${SSX},${SSY})`},W);
el("rect",{x:-14,y:-14,width:SSW+28,height:SSH+28,rx:14,fill:"#1B1F27",stroke:INK,"stroke-width":6},ssG);
el("rect",{x:0,y:0,width:SSW,height:SSH,fill:"#17202E"},ssG);
el("rect",{x:0,y:0,width:SSW,height:48,fill:"rgba(10,14,22,.85)"},ssG);
txt("QUIZ SCORE 🏆",{x:18,y:35,"font-family":"Anton","font-size":28,"letter-spacing":3,fill:"#FFFFFF"},ssG);
const ssTime=txt("4:00 PM",{x:SSW-18,y:34,"font-family":"InterB","font-weight":800,"font-size":22,"text-anchor":"end",fill:"#B0BEC5"},ssG);
const ROWS=[["RAMESH","#9CCBF0"],["SURESH","#C9B8EC"],["BOSS","#F48FB1"]].map(([nm,c],k)=>{const y=62+k*78;
  const hl=el("rect",{x:8,y:y,width:SSW-16,height:68,rx:10,fill:"#FFE066",opacity:0},ssG);
  el("rect",{x:18,y:y+10,width:16,height:48,rx:4,fill:c},ssG);
  const n=txt(nm,{x:50,y:y+52,"font-family":"Anton","font-size":46,"letter-spacing":2,fill:"#FFFFFF"},ssG);
  const v=txt("0",{x:SSW-24,y:y+54,"font-family":"Anton","font-size":54,"text-anchor":"end",fill:"#FFE066"},ssG);
  const mk=txt("",{x:SSW-150,y:y+52,"font-size":40,"text-anchor":"middle"},ssG);
  return {hl,n,v,mk}});
const ssFlash=el("rect",{x:0,y:0,width:SSW,height:SSH,fill:"#FFFFFF",opacity:0},ssG);
// the wall clock (4:00 PM -> the quiz time-lapse -> 4:45 PM)
const CLK_X=560, CLK_Y=470, CLK_S=0.7;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const ampm=txt("PM",{x:0,y:52,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#E53935"},clockG);
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);
// the FUN FRIDAY easel (between the team and the manager)
const easG=el("g",{},W);
[[-1,1],[1,1]].forEach(([s])=>el("line",{x1:560+s*40,y1:1080,x2:560+s*120,y2:1700,stroke:"#6D4C41","stroke-width":14,"stroke-linecap":"round"},easG));
el("line",{x1:560,y1:1080,x2:560,y2:1690,stroke:"#5D4037","stroke-width":12,"stroke-linecap":"round"},easG);
el("rect",{x:420,y:760,width:280,height:330,rx:8,fill:"#FFFDF5",stroke:INK,"stroke-width":7},easG);
el("rect",{x:410,y:1084,width:300,height:16,rx:5,fill:"#8D6E63",stroke:INK,"stroke-width":4},easG);
txt("FUN FRIDAY 🎉",{x:560,y:822,"font-family":"Anton","font-size":42,"letter-spacing":2,"text-anchor":"middle",fill:"#E53935"},easG);
txt("TEAM QUIZ ❓",{x:560,y:874,"font-family":"Anton","font-size":38,"letter-spacing":2,"text-anchor":"middle",fill:INK},easG);
txt("NO BOSS TODAY 😇",{x:560,y:950,"font-family":"Anton","font-size":32,"letter-spacing":1,"text-anchor":"middle",fill:"#2D6CDF"},easG);
txt("🏆 WINNER = TROPHY",{x:560,y:1020,"font-family":"Anton","font-size":30,"letter-spacing":1,"text-anchor":"middle",fill:"#2E7D32"},easG);
el("path",{d:"M450 1040 Q560 1060 670 1036",fill:"none",stroke:"#2E7D32","stroke-width":5,"stroke-linecap":"round"},easG);

// ===== THE GLASS CABIN (right, static backdrop) =====
const CX0=930, CX1=1990, CY0=380, CY1=1720, DX0=930, DX1=1190, DY0=640, DY1=1720;
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:1400-CY0,fill:"#DCE8F0"},W);
el("rect",{x:CX0,y:1400,width:CX1-CX0,height:CY1-1400,fill:"#C3CEDA"},W);
el("rect",{x:CX0,y:1392,width:CX1-CX0,height:12,fill:"#AAB8C6"},W);
{const bl=el("g",{},W); el("rect",{x:1330,y:470,width:520,height:420,fill:"#B3D4E8",stroke:"#56616C","stroke-width":10},bl);
 for(let y=490;y<880;y+=26) el("rect",{x:1338,y,width:504,height:12,fill:"#ECEFF1",opacity:.85},bl);
 el("rect",{x:1210,y:560,width:80,height:110,rx:6,fill:"#FFFDF5",stroke:"#56616C","stroke-width":5},bl);
 el("circle",{cx:1250,cy:615,r:18,fill:"#F5B347"},bl)}
{const pl=el("g",{transform:"translate(1920,1560)"},W); el("path",{d:"M-36 0 L36 0 L28 90 L-28 90 Z",fill:"#A1887F",stroke:INK,"stroke-width":5},pl);
 [[-40,-90],[0,-140],[40,-96],[-18,-60],[22,-60]].forEach(([x,y])=>el("ellipse",{cx:x,cy:y,rx:30,ry:60,fill:"#66BB6A",stroke:INK,"stroke-width":4,transform:`rotate(${x/2} ${x} ${y})`},pl))}
{const dk=el("g",{},W); el("rect",{x:1430,y:1330,width:420,height:24,rx:6,fill:"#A1887F",stroke:INK,"stroke-width":5},dk);
 el("rect",{x:1450,y:1352,width:380,height:368,fill:"#8D6E63",stroke:INK,"stroke-width":5},dk)}
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"rgba(190,225,240,.22)"},W);
[[1290,1400],[1560,1680],[1820,1930]].forEach(([a,b_])=>el("polygon",{points:`${a},${CY0} ${a+40},${CY0} ${b_-260},${CY1} ${b_-300},${CY1}`,fill:"#FFFFFF",opacity:.22},W));
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"none",stroke:"#56616C","stroke-width":14},W);
el("rect",{x:CX0,y:880,width:CX1-CX0,height:34,fill:"#FFFFFF",opacity:.45},W);
el("rect",{x:1180,y:CY0,width:14,height:CY1-CY0,fill:"#56616C"},W);
{const dg=el("g",{},W);
 el("rect",{x:DX0,y:DY0,width:DX1-DX0,height:DY1-DY0,fill:"rgba(200,232,244,.55)",stroke:"#56616C","stroke-width":12},dg);
 el("rect",{x:DX0+6,y:900,width:DX1-DX0-12,height:30,fill:"#FFFFFF",opacity:.55},dg);
 el("line",{x1:DX0+80,y1:DY0+30,x2:DX0+130,y2:DY0+80,stroke:"#5D4037","stroke-width":4},dg); el("line",{x1:DX0+180,y1:DY0+30,x2:DX0+130,y2:DY0+80,stroke:"#5D4037","stroke-width":4},dg);
 el("rect",{x:DX0+14,y:DY0+80,width:DX1-DX0-28,height:96,rx:12,fill:"#FFF8E1",stroke:INK,"stroke-width":5},dg);
 txt("🎉",{x:DX0+(DX1-DX0)/2,y:DY0+128,"font-size":40,"text-anchor":"middle"},dg);
 txt("FUN FRIDAY",{x:DX0+(DX1-DX0)/2,y:DY0+164,"font-family":"Anton","font-size":28,"letter-spacing":1,"text-anchor":"middle",fill:"#E65100"},dg)}

// ---------- quiz buzzers ----------
function buzzerShape(parent,x,y,dome,s=1){const g=el("g",{transform:`translate(${x},${y}) scale(${s})`},parent);
  const glow=el("circle",{cx:0,cy:-30,r:70,fill:dome,opacity:0},g);
  const top=el("g",{},g); el("path",{d:"M-40 -12 Q-40 -58 0 -58 Q40 -58 40 -12 Z",fill:dome,stroke:INK,"stroke-width":5},top);
  el("path",{d:"M-24 -40 Q-16 -52 -2 -52",fill:"none",stroke:"#FFFFFF","stroke-width":6,"stroke-linecap":"round",opacity:.7},top);
  el("rect",{x:-54,y:-14,width:108,height:22,rx:8,fill:"#37474F",stroke:INK,"stroke-width":5},g);
  return {g,top,glow}}

// ---------- people ----------
const people=el("g",{},W);
const burst=el("g",{},people), burstT=el("g",{});
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
const MG=makeManager(people,true,{});
W.appendChild(burstT);
// Ramesh + Suresh's desks (front): the desk front hides their legs; the buzzers on top; Suresh's monitor back
const tableG=el("g",{},W);
el("rect",{x:-560,y:TABLE_Y-6,width:1120,height:26,rx:6,fill:"#E9C9A0",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-540,y:TABLE_Y+20,width:1080,height:420,fill:"#C9A57A",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-500,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
el("rect",{x:200,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
{const mn=el("g",{transform:`translate(${SUR_X-150},${TABLE_Y+6})`},tableG); el("path",{d:"M-80 0 L-70 -112 L70 -112 L80 0 Z",fill:"#78909C",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},mn);
 el("rect",{x:-92,y:-4,width:184,height:14,rx:5,fill:"#607D8B",stroke:INK,"stroke-width":4},mn)}
const BZR=buzzerShape(tableG,RBZ,TABLE_Y+6,"#E53935"), BZS=buzzerShape(tableG,SBZ,TABLE_Y+6,"#1E88E5");
// the quiz PODIUM (right): the boss's own gold buzzer + the trophy
const podG=el("g",{},W);
el("rect",{x:PX0-14,y:PTOP-8,width:PX1-PX0+28,height:26,rx:6,fill:"#90A4AE",stroke:INK,"stroke-width":6},podG);
el("path",{d:`M${PX0} ${PTOP+18} L${PX1} ${PTOP+18} L${PX1-16} 1700 L${PX0+16} 1700 Z`,fill:"#5C6BC0",stroke:INK,"stroke-width":6},podG);
txt("QUIZ",{x:(PX0+PX1)/2,y:1460,"font-family":"Anton","font-size":64,"letter-spacing":4,"text-anchor":"middle",fill:"#FFFFFF"},podG);
txt("MASTER 🎤",{x:(PX0+PX1)/2,y:1530,"font-family":"Anton","font-size":40,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066"},podG);
const BZM=buzzerShape(podG,MBZ,PTOP-2,"#FFB300",0.9);
// the trophy (moves to his hands)
const troG=el("g",{},W);
{const g=troG; el("rect",{x:-52,y:-30,width:104,height:30,rx:5,fill:"#6D4C41",stroke:INK,"stroke-width":5},g);
 el("rect",{x:-14,y:-74,width:28,height:46,fill:"#FFB300",stroke:INK,"stroke-width":5},g);
 el("ellipse",{cx:0,cy:-74,rx:34,ry:10,fill:"#FFC107",stroke:INK,"stroke-width":4},g);
 [-1,1].forEach(s=>el("path",{d:`M${s*56} -168 Q${s*96} -168 ${s*90} -130 Q${s*84} -100 ${s*40} -100`,fill:"none",stroke:INK,"stroke-width":16,"stroke-linecap":"round"},g));
 [-1,1].forEach(s=>el("path",{d:`M${s*56} -168 Q${s*96} -168 ${s*90} -130 Q${s*84} -100 ${s*40} -100`,fill:"none",stroke:"#FFC107","stroke-width":8,"stroke-linecap":"round"},g));
 el("path",{d:"M-64 -186 L64 -186 Q62 -100 0 -84 Q-62 -100 -64 -186 Z",fill:"#FFC107",stroke:INK,"stroke-width":6,"stroke-linejoin":"round"},g);
 el("path",{d:"M-40 -172 Q-38 -120 -12 -102",fill:"none",stroke:"#FFF8E1","stroke-width":7,"stroke-linecap":"round",opacity:.8},g);
 txt("1",{x:6,y:-120,"font-family":"Anton","font-size":54,"text-anchor":"middle",fill:"#E65100"},g)}
const troGlow=el("circle",{cx:0,cy:0,r:120,fill:"#FFE066",opacity:0},W); W.insertBefore(troGlow,troG);
// props + effects in the world
const popT=txt("🎉",{x:0,y:0,"font-size":84,"text-anchor":"middle",opacity:0},W);        // his own party popper
const CONF=[]; {const cols=["#E53935","#FDD835","#43A047","#1E88E5","#8E24AA","#FB8C00","#FFFFFF"]; for(let k=0;k<34;k++) CONF.push(el("rect",{x:-7,y:-4,width:14,height:8,rx:2,fill:cols[k%7],stroke:INK,"stroke-width":1.5,opacity:0},W))}
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const swG=el("g",{opacity:0},W); [0,1].forEach(k=>el("path",{d:`M${k*26} 0 Q${k*26-10} 18 ${k*26} 30 Q${k*26+10} 18 ${k*26} 0 Z`,fill:"#64B5F6",stroke:INK,"stroke-width":3},swG));
const bzT=txt("BZZT!",{x:0,y:0,"font-family":"Anton","font-size":64,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":9,"paint-order":"stroke",opacity:0},W);
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}

// ---------- the reaction (screen space): a cartoon rabbit with FOUR legs; the boss's finger counts 1, 2, 3 ----------
const reG=el("g",{opacity:0},fx);
const rabG=el("g",{},reG);
const LEGX=[-140,-56,56,140], legs=[];
{const g=rabG, F="#ECEFF1";
 el("circle",{cx:-178,cy:-26,r:36,fill:"#FFFFFF",stroke:INK,"stroke-width":6},g);                                   // tail
 LEGX.forEach((x,k)=>{const lg=el("g",{},g); el("rect",{x:x-22,y:40,width:44,height:120,rx:20,fill:F,stroke:INK,"stroke-width":6},lg);
   el("ellipse",{cx:x+10,cy:160,rx:36,ry:18,fill:F,stroke:INK,"stroke-width":6},lg); legs.push(lg)});
 el("ellipse",{cx:0,cy:0,rx:180,ry:112,fill:F,stroke:INK,"stroke-width":7},g);                                       // body
 [[150,-226,-12],[214,-220,14]].forEach(([x,y,r])=>{el("ellipse",{cx:x,cy:y,rx:30,ry:92,fill:F,stroke:INK,"stroke-width":6,transform:`rotate(${r} ${x} ${y})`},g);
   el("ellipse",{cx:x,cy:y+6,rx:13,ry:64,fill:"#F8BBD0",transform:`rotate(${r} ${x} ${y})`},g)});
 el("circle",{cx:184,cy:-92,r:84,fill:F,stroke:INK,"stroke-width":7},g);                                            // head
 el("circle",{cx:210,cy:-108,r:13,fill:INK},g); el("circle",{cx:214,cy:-112,r:4,fill:"#FFFFFF"},g);
 el("ellipse",{cx:262,cy:-78,rx:12,ry:9,fill:"#F06292",stroke:INK,"stroke-width":3},g);
 el("path",{d:"M246 -62 Q252 -50 262 -60 Q272 -50 278 -62",fill:"none",stroke:INK,"stroke-width":4,"stroke-linecap":"round"},g);
 el("circle",{cx:228,cy:-70,r:14,fill:"#FF8A80",opacity:.45},g)}
const NUMS=LEGX.map((x,k)=>{const g=el("g",{opacity:0},rabG); el("circle",{cx:0,cy:0,r:40,fill:k<3?"#FFE066":"#FFFFFF",stroke:INK,"stroke-width":6},g);
  txt(k<3?String(k+1):"?",{x:0,y:20,"font-family":"Anton","font-size":56,"text-anchor":"middle",fill:k<3?INK:"#C62828"},g); g._x=x; return g});
const fingT=txt("☝️",{x:0,y:0,"font-size":92,"text-anchor":"middle",opacity:0},rabG);
const threeG=el("g",{opacity:0},rabG);
el("rect",{x:-300,y:-310,width:330,height:110,rx:22,fill:"#FFFDF5",stroke:"#2E7D32","stroke-width":9},threeG);
txt("మూడే! ✅",{x:-135,y:-232,"font-family":"Rama,NotoTe","font-size":64,"text-anchor":"middle",fill:"#1B5E20"},threeG);
const kundeL=txt("కుందేలు 🐇",{x:20,y:420,"font-family":"Rama,NotoTe","font-size":60,"text-anchor":"middle",fill:"#FFFFFF",stroke:INK,"stroke-width":7,"paint-order":"stroke"},rabG);

// ---------- narrator Gopi badge (house look, clay, screen space; Ep 2) ----------
const ndefs=el("defs",{},nar);
const clip=el("clipPath",{id:"badgeClip"},ndefs); el("circle",{cx:0,cy:0,r:122},clip);
const badge=el("g",{},nar);
const badgeIn=el("g",{filter:"url(#skin-clay)"},badge);
el("circle",{cx:0,cy:0,r:134,fill:"#F5B347",stroke:INK,"stroke-width":7},badgeIn);
el("circle",{cx:0,cy:0,r:122,fill:"#7B2FF7"},badgeIn);
const gopiG=el("g",{"clip-path":"url(#badgeClip)"},badgeIn);
function makeChar(o){
  const g=el("g",{},o.parent), body=el("g",{},g);
  el("rect",{x:-62,y:-175,width:124,height:60,rx:16,fill:o.shorts},body);
  el("rect",{x:-62,y:-300,width:124,height:150,rx:36,fill:o.shirt},body);
  const armL=el("line",{stroke:o.skin,"stroke-width":26,"stroke-linecap":"round"},body),armR=el("line",{stroke:o.skin,"stroke-width":26,"stroke-linecap":"round"},body);
  const handItem=el("g",{},body), items={};
  const head=el("g",{},body);
  [[-90,-470],[-55,-505],[-15,-520],[25,-518],[62,-500],[92,-468],[-100,-430],[100,-430]].forEach(([x,y])=>el("circle",{cx:x,cy:y,r:30,fill:o.hair},head));
  el("circle",{cx:0,cy:-400,r:105,fill:o.skin},head);
  el("path",{d:"M-105 -410 Q-100 -520 0 -515 Q100 -520 105 -410 Q60 -470 0 -455 Q-60 -470 -105 -410Z",fill:o.hair},head);
  el("circle",{cx:-60,cy:-365,r:16,fill:"#FF8A80",opacity:.45},head);el("circle",{cx:60,cy:-365,r:16,fill:"#FF8A80",opacity:.45},head);
  const eyeW=[-36,36].map(x=>el("ellipse",{cx:x,cy:-405,rx:21,ry:25,fill:"#fff"},head));
  const pup=[-36,36].map(x=>el("circle",{cx:x,cy:-402,r:11,fill:"#1b1b1b"},head));
  const lids=[-36,36].map(x=>el("path",{d:`M${x-22} -404 Q${x} -390 ${x+22} -404`,stroke:"#3a2a1a","stroke-width":7,fill:"none","stroke-linecap":"round",opacity:0},head));
  const brow=[-1,1].map(s=>el("line",{stroke:"#3a2a1a","stroke-width":9,"stroke-linecap":"round"},head));
  const mouth=el("ellipse",{cx:0,cy:-345,rx:20,ry:4,fill:"#7A1F1F"},head);
  const smile=el("path",{d:"M-34 -356 Q0 -318 34 -356",stroke:"#B23A3A","stroke-width":8,fill:"none","stroke-linecap":"round",opacity:0},head);
  const gl=el("g",{},head);[-38,38].forEach(x=>el("circle",{cx:x,cy:-405,r:33,fill:"rgba(255,255,255,.12)",stroke:"#455A64","stroke-width":9},gl));el("line",{x1:-6,y1:-410,x2:6,y2:-410,stroke:"#455A64","stroke-width":7},gl);
  items.point=el("g",{},handItem);txt("👉",{x:14,y:-6,"font-size":70,"text-anchor":"middle","dominant-baseline":"central"},items.point);
  const st={x:0,y:0,s:1,armL:200,armR:160,lenL:115,lenR:115,talk:0,brow:"n",look:0,lookY:0,blink:0,wink:0,hop:0,item:"",itemRot:0,smile:0,headRot:0};
  function draw(){const k=st; g.setAttribute("transform",`translate(${k.x},${k.y-k.hop}) scale(${k.s})`);
    head.setAttribute("transform",`rotate(${k.headRot} 0 -300)`);
    [[armL,-58,k.armL,k.lenL],[armR,58,k.armR,k.lenR]].forEach(([a,sx,deg,len])=>{const r=deg*Math.PI/180;a.setAttribute("x1",sx);a.setAttribute("y1",-280);a.setAttribute("x2",sx+Math.sin(r)*len);a.setAttribute("y2",-280-Math.cos(r)*len)});
    const r=k.armR*Math.PI/180; handItem.setAttribute("transform",`translate(${58+Math.sin(r)*(k.lenR+3)},${-280-Math.cos(r)*(k.lenR+3)}) rotate(${k.itemRot})`);
    for(const n in items) items[n].style.opacity=k.item===n?1:0;
    const open=k.talk, quiet=open<0.15;
    mouth.setAttribute("ry",3+22*open); mouth.setAttribute("rx",18+6*open); mouth.style.opacity=quiet&&k.smile?0:1; smile.style.opacity=k.smile&&quiet?1:0;
    eyeW.forEach((e,i)=>{const c=k.blink||(k.wink&&i===1); e.setAttribute("ry",c?2:25); lids[i].style.opacity=c?1:0; pup[i].style.opacity=c?0:1; pup[i].setAttribute("cx",(i?36:-36)+k.look*8); pup[i].setAttribute("cy",-402+k.lookY*8)});
    brow.forEach((b,i)=>{const s=i?1:-1,B={u:[-470,-462],n:[-440,-440],q:i?[-468,-462]:[-436,-440]}[k.brow];b.setAttribute("x1",s*14);b.setAttribute("y1",B[0]);b.setAttribute("x2",s*58);b.setAttribute("y2",B[1])});
  }
  return {st,draw};
}
const GOPI=makeChar({parent:gopiG,skin:"#C68A55",hair:"#3B2A20",shirt:"#FB8C00",shorts:"#1E88E5"});

// ---------- timeline ----------
const COLORS={gopi:"#F5B347",ramesh:"#9CCBF0",manager:"#F48FB1",suresh:"#C9B8EC"}, NAMES={gopi:"GOPI",ramesh:"RAMESH",manager:"MANAGER",suresh:"SURESH"};
let TL;
const LN=i=>TL.lines.find(l=>l.i===i);
function talkOf(who,t){for(const l of TL.lines){if(l.who!==who)continue;const f=Math.floor((t-l.start)*TL.fps);if(f>=0&&f<l.env.length)return l.env[f]}return 0}
const S=i=>LN(i).start, E=i=>LN(i).start+LN(i).dur, D=i=>LN(i).dur;
const W0=(i,k)=>S(i)+LN(i).fseg[Math.min(k,LN(i).fseg.length-1)][0], W1=(i,k)=>S(i)+LN(i).fseg[Math.min(k,LN(i).fseg.length-1)][1];
const OV=(typeof window!=="undefined"&&window.BEAT_OVERRIDES)||{};
let B=null;
function beats(){ if(B) return B; B={};
  const P=TL.punch;
  B.titleIn=0.45; B.hookOff=S(0)+1.2;
  B.m0=S(0)-0.05; B.open=W1(0,1)-0.1;                                              // L1 'today I'm not your boss... I'm your friend!' (STAMP: NO BOSS TODAY)
  B.m1=S(1)-0.05; B.arms=W0(1,1)-0.05;                                             // L2 'whoever wins... the trophy is theirs!' (points at the trophy, sparkle)
  B.tl0=E(1)+0.2; B.q1=B.tl0+0.25; B.a1=B.q1+0.22; B.q2=B.tl0+0.95; B.a2=B.q2+0.22;   // the quiz: Q1 Ramesh BZZT ✅, Q2 Suresh ✅
  B.q3=B.tl0+1.65; B.score=B.tl0+2.35; B.score1=B.score+0.6;                       // Q3 the boss ❌ (buzzer); the score rolls to 5 · 3 · 0
  B.m2=S(2)-0.05; B.rule=W0(2,3)-0.05;                                             // L3 'wait! new rule... boss points double!' (RULE chip)
  B.s3=S(3)-0.05; B.zero=W0(3,1)+0.9;                                              // L4 Suresh: 'sir... double of zero is still zero, no?' (0 x 2 = 0)
  B.crk=E(3)+0.08; B.tw=E(3)+0.25; B.fol0=E(3)+0.7; B.tFol=E(3)+1.2; B.fol1=E(3)+1.8;   // crickets, the eye twitch + silent follow tap
  B.m4=S(4)-0.05; B.go0=S(4)+0.15; B.go1=S(4)+1.05; B.last=W0(4,4)-0.05;             // L5 'then... the last question: a hundred points!' (walks to the podium)
  B.m5=S(5)-0.05; B.qcard=S(5)+0.05; B.own=W1(5,1)+0.08; B.yes=E(5)+0.05;           // L6 'who is the best manager?... ME!' (his own BZZT)
  B.roll0=E(5)+0.25; B.roll1=B.roll0+0.85; B.grab=B.roll1+0.3;                      // the score rolls 0 -> 100 (💯), he grabs the trophy
  B.r6=S(6)-0.05;                                                                  // L7 'sir... you wrote that question yourself!'
  B.m7=S(7)-0.05; B.rules=S(7)+0.25;                                               // L8 'I wrote the rules too! fair game!'
  B.popper=E(7)+0.15; B.garl=E(7)+0.5; B.faaah=E(7)+1.15; B.faaahE=B.faaah+0.95;   // his own popper; he garlands himself (BEST TEAM PLAYER: ME!) -> FAAAH
  B.r8=S(8)-0.05; B.knife=W0(8,1);                                                 // L9 PUNCH: the sametha
  B.frz=E(8)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.rab=B.react+0.02; B.c1=B.react+0.3; B.c2=B.react+0.5; B.c3=B.react+0.7; B.three=B.react+0.92; B.leg4=B.react+1.05;
  B.rep=B.react+0.35; B.food=B.react+1.0; B.more=B.react+1.35;
  B.laugh=B.react+0.85; B.sting=B.react+1.2; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.stamp3=B.card0+1.35; B.card1=S(9)-0.08;
  B.c10=S(9)-0.1; B.tCm=W0(9,2)+0.1; B.endSting=E(9)-0.3; B.end0=E(9)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("కాదు... ","కాదు...<br>").replace("గెలిచినా... ","గెలిచినా...<br>").replace("రూల్... ","రూల్...<br>").replace("డబుల్ కూడా","డబుల్<br>కూడా")
  .replace("అయితే... ","అయితే...<br>").replace("ఎవరు?... ","ఎవరు?...<br>").replace("సార్... ఆ","సార్...<br>ఆ").replace("రాశా! ","రాశా!<br>")
  .replace("కుందేటికి... ","కుందేటికి...<br>").replace("గెలుస్తారా? ","గెలుస్తారా?<br>");
// the wall clock in minutes after midnight (4:00 PM -> the quiz time-lapse -> 4:45 PM)
function clockMin(T,b){
  if(T<b.tl0) return 16*60+T/60;
  if(T<b.score1) return lerp(16*60+b.tl0/60,16*60+45,ease((T-b.tl0)/(b.score1-b.tl0)));
  return 16*60+45+(T-b.score1)/60}
// the scoreboard: [ramesh, suresh, boss text, boss highlight, marks]
function score(T,b){
  let r=0,s=0,bs="0",mk=["","",""],hl=-1;
  if(T>=b.a1) r=1; if(T>=b.a2) s=1;
  if(T>=b.a1&&T<b.q2) mk[0]="✅"; if(T>=b.a2&&T<b.q3) mk[1]="✅"; if(T>=b.q3&&T<b.score) mk[2]="❌";
  if(T>=b.score){ const k=clamp((T-b.score)/(b.score1-b.score)); r=Math.round(lerp(1,5,k)); s=Math.round(lerp(1,3,k)) }
  if(T>=b.rule){ bs="0 x2"; hl=2 } if(T>=b.zero){ bs="0 x2 = 0" }
  if(T>=b.crk) hl=-1;
  if(T>=b.last){ bs="0"; }
  if(T>=b.roll0){ const k=clamp((T-b.roll0)/(b.roll1-b.roll0)); bs=String(Math.round(100*k*k)); hl=2 }
  if(T>=b.roll1) bs="💯";
  return {r,s,bs,mk,hl}}

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  // ---- where everyone is ----
  let mx=MG_SP, mWalk=0;
  if(T>=b.go0){ const k=ease(clamp((T-b.go0)/(b.go1-b.go0))); mx=lerp(MG_SP,MG_POD,k); mWalk=k>0&&k<1?Math.sin(T*22)*0.8:0 }
  const r=R(RM,"ramesh",RAM_X,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85), m=R(MG,"manager",mx,H85,S85);
  m.walk=mWalk;
  const tlOn=T>=b.tl0&&T<b.score1;
  let crk=0, pressR=0, pressS=0, pressM=0, troHeld=0, popOn=0, bz=null;
  // defaults: Ramesh + Suresh look at the manager (quiz master, clipboard); hands ready by the buzzers
  r.look=0.9; r.lookY=0; su.look=0.9; su.lookY=0; AL_(SU,"L",-50,-200); RM.aim("R",RBZ+30,TOP-40); SU.aim("R",SBZ+20,TOP-40);
  m.look=-0.9; m.lookY=0; m.brow="n"; m.item="clipboard";
  const hit=(t0,d=0.25)=>T>=t0&&T<t0+d?Math.sin(clamp((T-t0)/d)*Math.PI):0;

  // ---- L1 the Friday speech: grand, arms up ----
  if(T<b.tl0){ m.smile=1; m.brow="u"; m.look=-1; AL_(MG,"L",-110,-300); AL_(MG,"R",130,-420); su.smile=1; su.brow="u"; r.smile=0;
    if(T>=b.open&&T<b.m1){ m.smile=0; m.smirk=1; m.headRot=-4; AL_(MG,"L",-150,-470); AL_(MG,"R",150,-470) } }
  // L2 'whoever wins... the trophy is theirs!' -- points at the trophy, warm; Suresh claps
  if(T>=b.m1&&T<b.tl0){ m.smile=1; m.smirk=0; m.headRot=3; m.look=1; MG.aim("L",TRX-40,PTOP-150); AL_(MG,"R",110,-330);
    if(T>=b.arms){ m.look=-1 } const cl=Math.abs(Math.sin(T*14)); SU.aim("L",SUR_X-20+cl*14,H85-300); SU.aim("R",SUR_X+24-cl*14,H85-300); r.smile=1 }
  // the quiz (time-lapse): Ramesh BZZT ✅, Suresh ✅, the boss ❌
  if(tlOn){ m.look=-0.8; m.smile=0; m.brow="n"; AL_(MG,"R",80,-330); AL_(MG,"L",-40,-260);
    pressR=hit(b.q1); pressS=hit(b.q2);
    if(T>=b.q1-0.1&&T<b.q2){ r.brow="u"; r.smile=T>=b.a1?1:0; r.look=T<b.a1?0.4:0.9; RM.aim("R",RBZ+4,TOP-58+pressR*10) }
    if(T>=b.q2-0.1&&T<b.q3){ su.brow="u"; su.smile=T>=b.a2?1:0; su.hop=T>=b.a2?Math.abs(Math.sin((T-b.a2)*12))*8:0; SU.aim("R",SBZ+4,TOP-58+pressS*10) }
    if(T>=b.q3&&T<b.score){ m.gasp=1; m.wide=1; m.sweat=1; AL_(MG,"R",120,-420); r.smirk=1; su.smile=1 }
    if(T>=b.score){ m.angry=0.6; m.brow="a"; m.look=-1; m.lookY=-0.3; r.smile=1; su.smile=1; su.brow="u"; r.look=-1; r.lookY=-0.6; su.look=-1; su.lookY=-0.6 } }
  if(T>=b.score1&&T<b.m2){ m.angry=0.7; m.brow="a"; m.look=-1; m.lookY=-0.4; r.smile=1; su.smile=1; r.look=-1; r.lookY=-0.6; su.look=-1; su.lookY=-0.6 }
  // L3 'wait! new rule... boss points double!' -- palm up (STOP), then sly, finger up
  if(T>=b.m2&&T<b.s3){ m.angry=T<b.rule-0.3?0.6:0; m.brow=T<b.rule-0.3?"a":"u"; m.smirk=T>=b.rule-0.3?1:0; m.look=-1; m.headRot=T>=b.rule?-4:0;
    if(T<b.rule-0.3) AL_(MG,"L",-170,-380); else { AL_(MG,"L",-120,-460); m.spread=1 }
    r.smile=0; r.blank=T>=b.rule?1:0; su.smile=0; su.look=1; su.lookY=0 }
  // L4 Suresh, innocent and helpful: 'sir... double of zero is still zero, no?'
  if(T>=b.s3&&T<b.m4){ su.smile=1; su.brow="u"; su.look=0.9; su.headRot=4; su.itemL="notepad"; AL_(SU,"R",80,-280); su.spread=T>=b.zero-0.6?1:0;
    r.blank=0; r.look=-0.9; m.look=-1; m.smirk=0; m.blank=T>=b.zero?1:0 }
  if(T>=b.crk&&T<b.m4){ crk=T<b.crk+1.1?1:0; r.blank=1; su.blank=1; su.smile=0; m.blank=1; m.twitch=T>=b.tw&&T<b.tw+0.9?1:0 }
  // L5 'then... the LAST question: a hundred points!' -- he walks to the podium
  if(T>=b.m4&&T<b.m5+0.1){ m.blank=0; m.twitch=0; m.look=T<b.go1?1:-0.9; m.brow="u"; m.smile=T>=b.last?1:0; m.angry=T<b.go0?0.3:0;
    if(T>=b.last){ AL_(MG,"L",-130,-440); m.spread=1 } r.look=1; su.look=1; r.blank=0; su.blank=0 }
  // L6 reads the card: 'who is the best manager?...' -- BZZT his own buzzer -- 'ME!'
  if(T>=b.m5&&T<b.roll0){ m.look=-0.6; m.lookY=0.4; m.brow="n"; AL_(MG,"R",70,-320);
    pressM=hit(b.own,0.3);
    if(T>=b.own-0.12){ MG.aim("L",MBZ-4,PTOP-60+pressM*12); m.lookY=0; m.look=-1; m.smile=1; m.brow="u" }
    if(T>=b.own){ r.gasp=1; r.wide=1; su.gasp=1; su.wide=1; RM.aim("R",RBZ+30,TOP-160) } }   // Ramesh's hand stops mid-air
  // the score rolls to 💯; he grabs the trophy, lifts it high
  if(T>=b.roll0&&T<b.r6){ m.smile=1; m.brow="u"; m.look=-0.6; m.item=""; r.gasp=1; r.wide=1; su.gasp=1; su.wide=1; r.look=-1; r.lookY=-0.6; su.look=-1; su.lookY=-0.6;
    if(T>=b.grab){ troHeld=2; r.look=1; r.lookY=0; su.look=1; su.lookY=0 } }
  // L7 Ramesh, calm: 'sir... you wrote that question yourself!' (points at the clipboard)
  if(T>=b.r6&&T<b.m7){ troHeld=1; m.item=""; m.smile=1; m.look=-0.6; r.gasp=0; r.wide=0; su.gasp=0; su.wide=0; r.brow="n"; r.look=1; AL_(RM,"R",190,-330); su.look=1; su.sweat=1 }
  // L8 'I wrote the rules too! fair game!' -- hugging the trophy
  if(T>=b.m7&&T<b.popper){ troHeld=1; m.item=""; m.smirk=1; m.brow="u"; m.look=-0.9; m.headRot=-4; r.blank=1; r.look=1; su.blank=1 }
  // his own party popper + he garlands himself -> FAAAH (Ramesh + Suresh, hands on heads)
  if(T>=b.popper&&T<b.r8+0.2){ troHeld=1; m.item=""; m.smile=1; m.brow="u"; m.look=-0.4; m.headRot=-5; r.blank=1; su.blank=1;
    popOn=T<b.faaah?1:0; if(popOn) AL_(MG,"R",150,-470);
    if(T>=b.garl) m.garland=clamp((T-b.garl)/0.3), m.gswing=Math.sin((T-b.garl)*9)*6*Math.exp(-(T-b.garl)*3) }
  if(T>=b.faaah-0.1&&T<b.faaahE){ r.blank=0; su.blank=0; r.gasp=1; r.wide=1; r.wild=1; su.gasp=1; su.wide=1; r.look=0; su.look=0.4;
    {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
    {const [hx,hy]=SU.headW(); SU.aim("L",hx-70*S85,hy+40*S85); SU.aim("R",hx+70*S85,hy+40*S85)} }
  if(T>=b.garl) m.garland=Math.max(m.garland,clamp((T-b.garl)/0.3));
  // L9 PUNCH (the sametha): Ramesh to the camera
  if(T>=b.r8){ r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.wild=0; r.gasp=0; r.wide=0; r.brow="q"; r.headRot=-3; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66);
    su.gasp=0; su.wide=0; su.look=0.9; su.blank=1; troHeld=1; m.smile=1; m.look=-0.4;
    if(T>=b.knife){ r.smirk=1 } }
  if(reactOn){ m.smile=1; m.brow="u"; r.smirk=1; r.brow="q"; r.look=0.8; su.blank=0; su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t>=b.more-0.15){ r.smirk=0; r.gasp=1; r.wide=1; r.look=0.9; {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
      su.laugh=0; su.shut=0; su.gasp=1; su.wide=1; su.nod=0; su.headRot=0 } }
  if(t>=b.c10){ r.smile=1; su.laugh=0; su.shut=0; su.smile=1; su.gasp=0 }
  // the trophy in his hands: 2 = lifted high, 1 = hugged at the chest
  if(troHeld===2){ const k=out((T-b.grab)/0.25); AL_(MG,"L",lerp(-40,-46,k),lerp(-200,-505,k)); AL_(MG,"R",lerp(40,46,k),lerp(-200,-505,k)) }
  if(troHeld===1&&!popOn){ AL_(MG,"L",-44,-200); AL_(MG,"R",44,-196) }
  if(troHeld===1&&popOn) AL_(MG,"L",-44,-200);
  [SU,RM,MG].forEach(c=>c.draw());

  // ---- the trophy ----
  {let tx=TRX, ty=PTOP-6, ts=0.9, rot=0;
   if(troHeld===2){ const k=out((T-b.grab)/0.25); tx=lerp(TRX,mx,k); ty=lerp(PTOP-6,H85-525*S85,k); ts=0.9; rot=Math.sin(t*10)*4 }
   if(troHeld===1){ tx=mx-6; ty=H85-150*S85; ts=0.8; rot=-6 }
   troG.setAttribute("transform",`translate(${tx},${ty}) rotate(${rot}) scale(${ts})`);
   const gl=(T>=b.arms&&T<b.arms+1.0)||(T>=b.roll1&&T<b.roll1+0.8)?0.35+0.25*Math.abs(Math.sin(t*12)):0;
   troGlow.setAttribute("opacity",gl); troGlow.setAttribute("transform",`translate(${tx},${ty-90*ts})`)}
  // ---- the buzzers ----
  [[BZR,pressR,RBZ,TABLE_Y+6,1,b.q1],[BZS,pressS,SBZ,TABLE_Y+6,1,b.q2],[BZM,pressM,MBZ,PTOP-2,0.9,b.own]].forEach(([Z,p,x,y,s,t0])=>{
    Z.top.setAttribute("transform",`translate(0,${p*12})`); Z.glow.setAttribute("opacity",T>=t0&&T<t0+0.5?0.55*(1-(T-t0)/0.5):0)});
  {const k0=[b.q1,b.q2,b.own].find(k0=>T>=k0&&T<k0+0.45); bzT.setAttribute("opacity",k0!==undefined?1:0);
   if(k0!==undefined){ const x=k0===b.own?MBZ:k0===b.q1?RBZ:SBZ, y=k0===b.own?PTOP-150:TABLE_Y-150; bzT.setAttribute("transform",`translate(${x},${y}) scale(${Math.max(0.01,pop(T,k0,0.2))}) rotate(-6)`) }}
  // ---- the scoreboard ----
  {const sc=score(T,b);
   ROWS[0].v.textContent=String(sc.r); ROWS[1].v.textContent=String(sc.s); if(ROWS[2].v.textContent!==sc.bs) ROWS[2].v.textContent=sc.bs;
   ROWS[2].v.setAttribute("font-size",sc.bs.length>4?40:54);
   ROWS.forEach((R_,k)=>{ R_.mk.textContent=sc.mk[k]; const on=sc.hl===k; R_.hl.setAttribute("opacity",on?0.28+0.12*Math.sin(t*10):0) });
   const mn=clockMin(T,b), hh=Math.floor(mn/60)%24, h12=(hh%12)||12; ssTime.textContent=`${h12}:${String(Math.floor(mn%60)).padStart(2,"0")} ${hh>=12?"PM":"AM"}`;
   ssFlash.setAttribute("opacity",[b.a1,b.a2,b.q3,b.roll1].reduce((a,t0)=>Math.max(a,t>=t0&&t<t0+0.14?0.6*(1-(t-t0)/0.14):0),0));
   ROWS[2].v.setAttribute("transform",T>=b.roll1&&T<b.roll1+0.4?`translate(${SSW-24},${62+2*78+54}) scale(${pop(T,b.roll1,0.3)}) translate(${-(SSW-24)},${-(62+2*78+54)})`:"")}

  // ---- the FAAAH burst behind Ramesh ----
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx-60},${hy}) scale(${0.72*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx-30},${hy-200}) scale(${0.6*k}) rotate(-6)`)}

  // ---- props + effects in the room ----
  {const [hx,hy]=MG.headW();
   const swOn=(T>=b.q3&&T<b.score)||(T>=b.crk&&T<b.m4); swG.setAttribute("opacity",swOn?1:0); swG.setAttribute("transform",`translate(${hx+70},${hy-80+fract(t*1.4)*60}) scale(${S85})`);
   // the popper: in his right hand, then the confetti burst
   popT.setAttribute("opacity",popOn); popT.setAttribute("transform",`translate(${mx+150*S85},${H85-470*S85-30}) rotate(${-20+hit(b.popper,0.2)*-25})`);
   CONF.forEach((c,k)=>{const dt=t-b.popper-0.05; const on=dt>0&&dt<2.4&&!(t>=b.frz&&t<b.sil1&&false);
     if(!on||t>=b.react){ c.setAttribute("opacity",0); return }
     const a=-Math.PI/2+(hash(k)-0.5)*2.4, sp=600+hash(k+40)*700; const x=mx+150*S85+Math.cos(a)*sp*Math.min(dt,0.6)*(1-Math.min(dt,0.6)*0.6)+Math.sin(dt*6+k)*20;
     const y=H85-470*S85-30+Math.sin(a)*sp*Math.min(dt,0.6)*(1-Math.min(dt,0.6)*0.6)+Math.max(0,dt-0.3)*Math.max(0,dt-0.3)*400;
     c.setAttribute("opacity",1); c.setAttribute("transform",`translate(${x},${y}) rotate(${dt*500*(hash(k+9)-0.5)*2})`)})}
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  // the wall clock
  {const mn=clockMin(T,b); hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${tlOn?(mn%1)*360*4:Math.floor(T)*6})`);
   ampm.textContent=(Math.floor(mn/60)%24)>=12?"PM":"AM"; clockG.setAttribute("transform",`translate(${CLK_X},${CLK_Y}) scale(${CLK_S*(tlOn?1.06:1)})`)}

  // ---------------- the reaction overlay: the rabbit with FOUR legs, counted as THREE ----------------
  {const on=reactOn&&t<b.card0; reG.setAttribute("opacity",on?1:0);
   if(on){ rabG.setAttribute("transform",`translate(470,1180) scale(${Math.max(0.01,back((t-b.rab)/0.3))*1.2}) rotate(${Math.sin(t*3)*1.5})`);
     const cs=[b.c1,b.c2,b.c3];
     NUMS.forEach((g,k)=>{const t0=k<3?cs[k]:b.leg4; const v=t>=t0; g.setAttribute("opacity",v?1:0); g.setAttribute("transform",`translate(${g._x+(k===3?20:0)},${k===3?250:236}) scale(${Math.max(0.01,pop(t,t0,0.25))})`)});
     const fk=t<b.c1?0:t<b.c2?0:t<b.c3?1:2; const fx_=LEGX[fk]; fingT.setAttribute("opacity",t>=b.c1-0.12&&t<b.leg4?1:0);
     fingT.setAttribute("transform",`translate(${fx_+10},${330-Math.abs(Math.sin((t-b.c1)*Math.PI/0.2))*14})`);
     legs.forEach((lg,k)=>{const w=k===3&&t>=b.leg4?Math.sin((t-b.leg4)*28)*14:0; lg.setAttribute("transform",`rotate(${w} ${LEGX[k]} 40)`)});
     threeG.setAttribute("opacity",t>=b.three?1:0); threeG.setAttribute("transform",`translate(-135,-255) scale(${Math.max(0.01,lerp(2.2,1,out((t-b.three)/0.1)))}) rotate(-6) translate(135,255)`);
     kundeL.setAttribute("opacity",t>=b.rab+0.15?1:0) }}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const LEFT=focus(0.76,450,1000,540,1000), MGS=focus(1.45,MG_SP-40,HY+110,540,1000), TWO=focus(1.25,(SUR_X+RAM_X)/2+30,HY+110,540,1000);
  const DESKS=focus(1.05,250,1090,540,1000), POD=focus(1.3,MG_POD+60,HY+150,540,1000), WIDE=focus(0.62,620,1050,540,1000);
  const STAT=focus(1.45,SSX+SSW/2,SSY+SSH/2+60,540,800), RAMC=focus(1.5,RAM_X+20,HY+90,540,1000), WALK=focus(1.05,(MG_SP+MG_POD)/2+60,HY+180,540,1000);
  const shots=[
    [0,LEFT],                                                                                // Friday: the speech
    [b.m0+0.5,MGS,0.3],                                                                      // 'I'm not your boss... I'm your friend!'
    [b.open,focus(1.6+pu(b.open,0.1),MG_SP-30,HY+90,540,1000,-1.5),0.05],                     // STAMP punch-in
    [b.m1+0.3,focus(1.0,MG_SP+120,1080,540,1000),0.25],                                      // 'the trophy is theirs!' (manager + trophy)
    [b.tl0,DESKS,0.15],                                                                      // the quiz: the buzzers
    [b.q3-0.1,MGS,0.12],                                                                     // the boss ❌
    [b.score-0.05,STAT,0.12],                                                                // the score 5 · 3 · 0
    [b.m2,MGS,0.15],                                                                         // 'wait! new rule...'
    [b.s3,TWO,0.2],                                                                          // Suresh: 'double of zero is zero'
    [b.crk,WIDE,0.15],                                                                       // crickets: everyone
    [b.tw,focus(1.9,MG_SP,HY+40,540,1000),0.1],                                              // the eye twitch
    [b.fol0-0.1,WIDE,0.15],
    [b.m4,WALK,0.25],                                                                        // 'the last question: a hundred points!'
    [b.m5,POD,0.15],                                                                         // reads the card; his own BZZT
    [b.roll0-0.05,STAT,0.12],                                                                // 0 -> 💯
    [b.grab-0.1,POD,0.15],                                                                   // he lifts the trophy
    [b.r6,RAMC,0.15],                                                                        // 'you wrote that question yourself!'
    [b.m7,POD,0.15],                                                                         // 'I wrote the rules too!'
    [b.popper-0.05,focus(1.15,MG_POD,HY+120,540,1000),0.1],                                  // the popper + the garland
    [b.faaah-0.12,focus(1.4,(SUR_X+RAM_X)/2+20,HY+80,540,1000),0.08],                         // FAAAH: Ramesh + Suresh
    [b.r8,focus(1.6,RAM_X+30,HY+80,540,990),0.2],                                            // the punch, to camera
    [b.react,focus(0.8,560,1060,540,1000),0.01],                                             // the reaction
    [b.c10,focus(1.0,420,1080,540,1000),0.01],                                               // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.open,0.25,14); shake(b.q3,0.2,8); shake(b.own,0.3,16); shake(b.roll1,0.3,14); shake(b.popper,0.2,10); shake(b.faaah,0.3,14); shake(b.frz,0.12,10); shake(b.three,0.25,14); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  // sparkles round the WINNER chip (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.arms&&t<b.arms+1.0; const a=i/8*Math.PI*2+(t-b.arms)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.arms-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*400}, ${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.arms+i*0.04,0.25))*0.9}) rotate(${(t-b.arms)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.55; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cDemo"); const on=t>=b.open&&t<b.m1+0.3; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.open)/0.12))}) rotate(-4deg)` }}
  schip("cExp",t>=b.arms&&t<b.tl0,540,340,b.arms,2,1);
  // the quiz, in three chips (time-lapse)
  {const show_=(id,t0,t1,html)=>{const e=$(id); const on=t>=t0&&t<t1; e.style.opacity=on?1:0; if(on){ if(e.innerHTML!==html) e.innerHTML=html; e.style.transform=`scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${id==="k2"?2:-2}deg)` }};
   show_("k1",b.q1,b.score,'❓<span class="n">Q1</span> · RAMESH ✅'); show_("k2",b.q2,b.score,'❓<span class="n">Q2</span> · SURESH ✅'); show_("k3",b.q3,b.score,'❓<span class="n">Q3</span> · BOSS ❌'); $("k2").className="kc"; $("k3").className="kc co"}
  schip("cRule",t>=b.rule&&t<b.s3+0.1,540,340,b.rule,-3,1);
  schip("cZero",t>=b.zero&&t<b.fol0,540,450,b.zero,2,1);
  schip("cLast",t>=b.last&&t<b.m5+0.1,540,340,b.last,-2,1+0.03*Math.sin(t*20));
  schip("cQ",t>=b.qcard&&t<b.roll0,540,340,b.qcard,2,1);
  schip("cWin",t>=b.roll1&&t<b.r6+0.2,540,350,b.roll1,-3,1);
  schip("cRules",t>=b.rules&&t<b.popper,540,340,b.rules,-2,1);
  schip("cCrown",t>=b.garl&&t<b.faaah,540,340,b.garl,2,1+0.03*Math.sin(t*16));
  schip("cMore",reactOn&&t>=b.more&&t<b.card0,540,420,b.more,-2,1+0.03*Math.sin(t*16));
  // the FUN FRIDAY REPORT card (reaction)
  {const on=reactOn&&t<b.more; const e=$("inv"); e.style.opacity=on?clamp((t-b.rep)/0.1):0; e.style.transform=`scale(${Math.max(0.01,back((t-b.rep)/0.3))*0.92}) rotate(-1.5deg)`;
   $("invF").style.opacity=t>=b.food?1:0; $("invF").style.transform=`scale(${Math.max(0.01,pop(t,b.food,0.3))})`}
  show("frz",frozen,1,"");
  // the ending card: the sametha (two stamps) + its meaning in English (small)
  {const ec=$("endT"); ec.style.opacity=card?clamp(Math.min((t-b.card0)/0.12,(b.card1-t)/0.12)):0;
   [["st1",b.stamp1,-3],["st2",b.stamp2,2],["st3",b.stamp3,-1]].forEach(([id,t0,rot])=>{const e=$(id); const on=t>=t0; e.style.opacity=on?1:0;
     e.style.transform=`scale(${lerp(id==="st3"?1.6:2.4,1,out((t-t0)/0.1))*(1+0.02*Math.sin((t-t0)*6))}) rotate(${rot}deg)`})}
  // follow tap (silent): after the crickets
  const fA=b.fol0, fB=b.fol1; const fOn=t>fA&&t<fB; const fol=$("fol"); fol.style.opacity=fOn?clamp(Math.min((t-fA)/0.15,(fB-t)/0.1)):0;
  fol.style.transform=`scale(${Math.max(0.01,back((t-fA)/0.3))*(Math.abs(t-b.tFol)<0.1?0.9:1)})`;
  const bF=$("bF"); bF.textContent=t<b.tFol?"+ FOLLOW":"FOLLOWING ✓"; bF.className="btn"+(t<b.tFol?"":" done");
  {const FX=455, FY=1335; const hand=$("tapHand"); const hk=ease((t-fA-0.05)/Math.max(0.3,b.tFol-fA-0.1)); const dip=Math.max(0,1-Math.abs(t-b.tFol)/0.1);
   hand.style.opacity=fOn?clamp(Math.min((t-fA-0.05)/0.12,(fB-t)/0.1)):0; hand.style.transform=`translate(${lerp(1000,FX,hk)-50}px,${lerp(1560,FY,hk)+dip*12}px) rotate(${-8+dip*6}deg)`;
   const rg_=$("ring"), rk=(t-b.tFol)/0.4; rg_.style.opacity=fOn&&rk>0&&rk<1?1-rk:0; rg_.style.left=FX+"px"; rg_.style.top=FY+"px"; rg_.style.transform=`scale(${1+rk*6})`}
  // tag prompt + comment bubbles
  show("cq",t>b.c10+0.1&&t<b.end0,pop(t,b.c10+0.1,0.35)*(1+0.03*Math.sin(t*10)),`rotate(-1.5deg)`);
  CB.forEach((_,i)=>{const e=$("cb"+i), t0=b.tCm+0.05+i*0.11; const v=t>t0&&t<b.end0; e.style.opacity=v?1:0; e.style.transform=`translateY(${-(t-t0)*6}px) scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${(i%2?3:-3)}deg)`});
  // end card
  {const ec=$("endc"), eOn=t>b.end0; ec.style.opacity=eOn?clamp((t-b.end0)/0.12):0;
   $("eF").textContent=t<b.tEF?"FOLLOW @_REELRASAM":"FOLLOWING ✓  @_REELRASAM"; $("eF").style.transform=`scale(${Math.abs(t-b.tEF)<0.1?0.92:1})`; $("eF").style.background=t<b.tEF?"":"#6D6875";
   const eh=$("eHand"), ek=ease((t-b.end0)/Math.max(0.2,b.tEF-b.end0-0.05)), edip=Math.max(0,1-Math.abs(t-b.tEF)/0.1);
   eh.style.opacity=eOn&&t<b.tEF+0.25?clamp((b.tEF+0.25-t)/0.1):0; eh.style.transform=`translate(${lerp(1030,980,ek)-50}px,${lerp(1300,735,ek)+edip*12}px) scale(${1-0.1*edip}) rotate(-8deg)`}
  // flashes
  {const fl=(t0,d,a_)=>t>t0&&t<t0+d?a_*(1-(t-t0)/d):0; let a=0,col="#FFFFFF";
   const add=(t0,d,a_,c)=>{const v=fl(t0,d,a_); if(v>a){a=v;col=c}};
   add(b.open,0.1,0.35,"#C8E6C9"); add(b.q3,0.1,0.3,"#FF8A80"); add(b.own,0.1,0.4,"#FFE082"); add(b.roll1,0.12,0.45,"#FFE066"); add(b.popper,0.1,0.35,"#FFFFFF"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.three,0.1,0.35,"#C8E6C9"); add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===8?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
