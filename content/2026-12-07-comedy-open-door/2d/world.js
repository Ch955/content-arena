// Office Politics Ep 13 "డోర్ ఎప్పుడూ ఓపెన్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 12's world.js).
// ONE set: the OPEN OFFICE on a Monday morning (the SERVER STATUS wall screen, Ramesh + Suresh at their desks, the wall clock, the
// MONDAY MOTIVATION easel) + the manager's GLASS CABIN on the right (a glass door with a hanging sign and a key-card reader; inside:
// his desk, the desk phone, his ID card). All our own plain drawings: no app, company or brand name.
// Beats: the manager's Monday speech: 'Team! from this Monday... my door is ALWAYS open!' (STAMP) -> 'any problem... come directly to
// me!' -> he walks into his cabin, the door CLICKs shut, the sign flips to IN A MEETING -> 10:05 AM: SERVER DOWN (siren) -> Ramesh at the
// door, knock-knock: 'sir! the server is down!' -> from inside (playing a phone game): 'I'm in a meeting! come later!' -> time-lapse
// to 4:30 PM: the sign flips ON A CALL / LUNCH / DO NOT DISTURB, Ramesh knocks each time; Ramesh + Suresh fix it themselves: SERVER UP
// -> Suresh: 'sir's door is always open... except for us!' (crickets; silent follow tap) -> 6 PM: the desk phone rings (the director):
// 'yes sir... sorry sir... yes sir!' -> the door BANGs open: 'Ramesh! why didn't you tell me the server was down?!' -> Ramesh: 'sir...
// I knocked on your door six times!' -> 'why knock? my door is always open!' -> he pushes his own door: BONK, LOCKED, his ID card is
// on his desk inside -> FAAAH -> the punch, the SAMETHA: 'sir... maatalu kotalu daatutaayi... kaallu gadapa daatavu!' -> FREEZE ->
// 0.3 s silence -> reaction: the speech bubble flies over a fort, two shoes THUD to a stop at a doorstep; the OPEN DOOR REPORT; the
// manager, unfazed: 'NEXT MONDAY: MY PHONE IS ALWAYS ON!' (the loop) -> ending card = the sametha -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","మా boss door 24×7 closed 😂","#1E88E5",30,1285],["Divya","DO NOT DISTURB 😴","#D81B60",620,1285],["Teja","@office_buddy చూడు 😂","#2E7D32",230,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85), HY=H85-392*S85;
const SUR_X=40, RAM_X=300, RAM_DOOR=780, MG_SP=790, MG_IN=1560, MG_OUT=740, MG_PUSH=872;
const TABLE_Y=1330, TOP=TABLE_Y+16, LAPX=420;
const CX0=930, CX1=1990, CY0=380, CY1=1720;          // the glass cabin (its glass front is at the characters' depth)
const DX0=930, DX1=1190, DY0=640, DY1=1720;          // the glass door (hinge on the left)
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);

// ===== OPEN OFFICE =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#EAF3F8"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#B7C6D3"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#CDD7E0"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#BCC8D3","stroke-width":4},W);
// the SERVER STATUS wall screen (generic, no product name)
const SSX=-250, SSY=330, SSW=500, SSH=300;
const ssG=el("g",{transform:`translate(${SSX},${SSY})`},W);
el("rect",{x:-14,y:-14,width:SSW+28,height:SSH+28,rx:14,fill:"#1B1F27",stroke:INK,"stroke-width":6},ssG);
const ssBg=el("rect",{x:0,y:0,width:SSW,height:SSH,fill:"#1B2A22"},ssG);
el("rect",{x:0,y:0,width:SSW,height:48,fill:"rgba(10,14,22,.85)"},ssG);
txt("SERVER STATUS",{x:18,y:35,"font-family":"Anton","font-size":28,"letter-spacing":3,fill:"#FFFFFF"},ssG);
const ssTime=txt("9:30 AM",{x:SSW-18,y:34,"font-family":"InterB","font-weight":800,"font-size":22,"text-anchor":"end",fill:"#B0BEC5"},ssG);
const ssDot=el("circle",{cx:70,cy:160,r:34,fill:"#43A047",stroke:INK,"stroke-width":5},ssG);
const ssT=txt("ALL OK",{x:130,y:184,"font-family":"Anton","font-size":66,"letter-spacing":2,fill:"#66BB6A"},ssG);
const ssS=txt("UPTIME 100%",{x:SSW/2,y:262,"font-family":"InterB","font-weight":900,"font-size":26,"text-anchor":"middle",fill:"#C8E6C9"},ssG);
const ssFlash=el("rect",{x:0,y:0,width:SSW,height:SSH,fill:"#FFFFFF",opacity:0},ssG);
// the wall clock (9:30 AM -> 10:05 -> time-lapse -> 4:30 PM -> 6:00 PM)
const CLK_X=560, CLK_Y=470, CLK_S=0.7;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const ampm=txt("AM",{x:0,y:52,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#E53935"},clockG);
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);
// the MONDAY MOTIVATION easel (left of the manager)
const easG=el("g",{},W);
[[-1,1],[1,1]].forEach(([s])=>el("line",{x1:560+s*40,y1:1080,x2:560+s*120,y2:1700,stroke:"#6D4C41","stroke-width":14,"stroke-linecap":"round"},easG));
el("line",{x1:560,y1:1080,x2:560,y2:1690,stroke:"#5D4037","stroke-width":12,"stroke-linecap":"round"},easG);
el("rect",{x:420,y:760,width:280,height:330,rx:8,fill:"#FFFDF5",stroke:INK,"stroke-width":7},easG);
el("rect",{x:410,y:1084,width:300,height:16,rx:5,fill:"#8D6E63",stroke:INK,"stroke-width":4},easG);
txt("MONDAY",{x:560,y:822,"font-family":"Anton","font-size":46,"letter-spacing":3,"text-anchor":"middle",fill:"#E53935"},easG);
txt("MOTIVATION 🔥",{x:560,y:874,"font-family":"Anton","font-size":40,"letter-spacing":2,"text-anchor":"middle",fill:INK},easG);
txt("TEAM = FAMILY 💪",{x:560,y:950,"font-family":"Anton","font-size":32,"letter-spacing":1,"text-anchor":"middle",fill:"#2D6CDF"},easG);
txt("🚪 ALWAYS OPEN",{x:560,y:1020,"font-family":"Anton","font-size":34,"letter-spacing":1,"text-anchor":"middle",fill:"#2E7D32"},easG);
el("path",{d:"M450 1040 Q560 1060 670 1036",fill:"none",stroke:"#2E7D32","stroke-width":5,"stroke-linecap":"round"},easG);

// ===== THE GLASS CABIN (right) =====
// inside: back wall with blinds, a plant, the floor
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:1400-CY0,fill:"#DCE8F0"},W);
el("rect",{x:CX0,y:1400,width:CX1-CX0,height:CY1-1400,fill:"#C3CEDA"},W);
el("rect",{x:CX0,y:1392,width:CX1-CX0,height:12,fill:"#AAB8C6"},W);
{const bl=el("g",{},W); el("rect",{x:1330,y:470,width:520,height:420,fill:"#B3D4E8",stroke:"#56616C","stroke-width":10},bl);
 for(let y=490;y<880;y+=26) el("rect",{x:1338,y,width:504,height:12,fill:"#ECEFF1",opacity:.85},bl);
 el("rect",{x:1210,y:560,width:80,height:110,rx:6,fill:"#FFFDF5",stroke:"#56616C","stroke-width":5},bl);   // a framed certificate (blank)
 el("circle",{cx:1250,cy:615,r:18,fill:"#F5B347"},bl)}
{const pl=el("g",{transform:"translate(1920,1560)"},W); el("path",{d:"M-36 0 L36 0 L28 90 L-28 90 Z",fill:"#A1887F",stroke:INK,"stroke-width":5},pl);
 [[-40,-90],[0,-140],[40,-96],[-18,-60],[22,-60]].forEach(([x,y])=>el("ellipse",{cx:x,cy:y,rx:30,ry:60,fill:"#66BB6A",stroke:INK,"stroke-width":4,transform:`rotate(${x/2} ${x} ${y})`},pl))}
const inside=el("g",{},W);               // the manager INSIDE (behind the desk + the glass)
// his desk (the front panel hides his legs), the desk phone, his ID card, the lunch plate
const deskG=el("g",{},W);
el("rect",{x:1330,y:1330,width:520,height:24,rx:6,fill:"#A1887F",stroke:INK,"stroke-width":5},deskG);
el("rect",{x:1350,y:1352,width:480,height:368,fill:"#8D6E63",stroke:INK,"stroke-width":5},deskG);
el("rect",{x:1380,y:1390,width:180,height:120,rx:6,fill:"none",stroke:"#6D4C41","stroke-width":5},deskG);
const phG=el("g",{transform:"translate(1770,1330)"},deskG);
el("path",{d:"M-52 0 L-44 -46 L44 -46 L52 0 Z",fill:"#37474F",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},phG);
for(let r=0;r<3;r++) for(let c=0;c<3;c++) el("rect",{x:-26+c*16,y:-34+r*10,width:10,height:6,rx:2,fill:"#B0BEC5"},phG);
const rcv=el("g",{},phG); el("path",{d:"M-58 -52 Q-60 -70 -40 -70 L40 -70 Q60 -70 58 -52 L40 -52 L34 -60 L-34 -60 L-40 -52 Z",fill:"#263238",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},rcv);
const ringT=txt("RING!",{x:0,y:-110,"font-family":"Anton","font-size":46,"letter-spacing":2,"text-anchor":"middle",fill:"#E53935",stroke:"#FFFFFF","stroke-width":6,"paint-order":"stroke",opacity:0},phG);
const cardG=el("g",{transform:"translate(1440,1328)"},deskG);
el("path",{d:"M-30 0 Q-10 -30 10 -2",fill:"none",stroke:"#1E88E5","stroke-width":5},cardG);
el("rect",{x:-6,y:-34,width:58,height:36,rx:5,fill:"#FFFDF5",stroke:INK,"stroke-width":4},cardG);
el("rect",{x:0,y:-28,width:16,height:20,rx:2,fill:"#90A4AE"},cardG); el("line",{x1:22,y1:-24,x2:44,y2:-24,stroke:"#90A4AE","stroke-width":4},cardG); el("line",{x1:22,y1:-14,x2:40,y2:-14,stroke:"#90A4AE","stroke-width":4},cardG);
const cardGlow=el("circle",{cx:22,cy:-16,r:52,fill:"none",stroke:"#FFE066","stroke-width":8,opacity:0},cardG);
const lunchT=txt("🍛",{x:1610,y:1328,"font-size":70,"text-anchor":"middle",opacity:0},deskG);
// the glass front + its reflections, the frame
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"rgba(190,225,240,.22)"},W);
[[1290,1400],[1560,1680],[1820,1930]].forEach(([a,b_])=>el("polygon",{points:`${a},${CY0} ${a+40},${CY0} ${b_-260},${CY1} ${b_-300},${CY1}`,fill:"#FFFFFF",opacity:.22},W));
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"none",stroke:"#56616C","stroke-width":14},W);
el("rect",{x:CX0,y:880,width:CX1-CX0,height:34,fill:"#FFFFFF",opacity:.45},W);   // a frosted band
el("rect",{x:1180,y:CY0,width:14,height:CY1-CY0,fill:"#56616C"},W);             // the door's right post
// the key-card reader (on the wall, left of the door)
const rdG=el("g",{transform:"translate(895,1080)"},W);
el("rect",{x:-26,y:-44,width:52,height:88,rx:8,fill:"#37474F",stroke:INK,"stroke-width":4},rdG);
el("rect",{x:-16,y:-6,width:32,height:30,rx:4,fill:"#546E7A"},rdG);
const led=el("circle",{cx:0,cy:-26,r:8,fill:"#43A047",stroke:INK,"stroke-width":2},rdG);
// the glass DOOR (hinge on the left): glass, a handle bar, the hanging sign
const doorG=el("g",{},W);
el("rect",{x:DX0,y:DY0,width:DX1-DX0,height:DY1-DY0,fill:"rgba(200,232,244,.55)",stroke:"#56616C","stroke-width":12},doorG);
el("rect",{x:DX0+6,y:900,width:DX1-DX0-12,height:30,fill:"#FFFFFF",opacity:.55},doorG);
el("polygon",{points:`${DX0+60},${DY0+10} ${DX0+90},${DY0+10} ${DX0+40},${DY1-10} ${DX0+10},${DY1-10}`,fill:"#FFFFFF",opacity:.3},doorG);
el("rect",{x:DX1-44,y:1080,width:16,height:180,rx:6,fill:"#90A4AE",stroke:INK,"stroke-width":3},doorG);
const signG=el("g",{},doorG);
el("line",{x1:DX0+80,y1:DY0+30,x2:DX0+130,y2:DY0+80,stroke:"#5D4037","stroke-width":4},signG); el("line",{x1:DX0+180,y1:DY0+30,x2:DX0+130,y2:DY0+80,stroke:"#5D4037","stroke-width":4},signG);
const signR=el("rect",{x:DX0+14,y:DY0+80,width:DX1-DX0-28,height:96,rx:12,fill:"#FFFDF5",stroke:INK,"stroke-width":5},signG);
const signE=txt("😇",{x:DX0+(DX1-DX0)/2,y:DY0+128,"font-size":40,"text-anchor":"middle"},signG);
const signT=txt("ALWAYS OPEN",{x:DX0+(DX1-DX0)/2,y:DY0+164,"font-family":"Anton","font-size":28,"letter-spacing":1,"text-anchor":"middle",fill:"#2E7D32"},signG);
const SIGNS={open:["😇","ALWAYS OPEN","#2E7D32","#E8F5E9"],meet:["🔴","IN A MEETING","#C62828","#FFEBEE"],call:["📞","ON A CALL","#E65100","#FFF3E0"],
  lunch:["🍛","LUNCH","#6D4C41","#FFF8E1"],dnd:["😴","DO NOT DISTURB","#4527A0","#EDE7F6"]};

// ---------- people (outside the cabin) ----------
const people=el("g",{},W);
const burst=el("g",{},people), burstT=el("g",{});
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
const MG=makeManager(people,true,{});
const MGi=makeManager(inside,true,{});
W.appendChild(burstT);
// Ramesh + Suresh's desks (front): the desk front hides their legs; Ramesh's laptop (lid back to us), Suresh's monitor back
const tableG=el("g",{},W);
el("rect",{x:-560,y:TABLE_Y-6,width:1120,height:26,rx:6,fill:"#E9C9A0",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-540,y:TABLE_Y+20,width:1080,height:420,fill:"#C9A57A",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-500,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
el("rect",{x:200,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
const lapG=el("g",{transform:`translate(${LAPX},${TABLE_Y+6})`},tableG);
el("path",{d:"M-92 0 L-80 -128 L80 -128 L92 0 Z",fill:"#90A4AE",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},lapG);
el("rect",{x:-104,y:-4,width:208,height:14,rx:5,fill:"#78909C",stroke:INK,"stroke-width":4},lapG);
const lapGlow=el("path",{d:"M-30 -96 L30 -96 L22 -40 L-22 -40 Z",fill:"#B0BEC5",opacity:.6},lapG);
{const mn=el("g",{transform:`translate(${SUR_X-150},${TABLE_Y+6})`},tableG); el("path",{d:"M-80 0 L-70 -112 L70 -112 L80 0 Z",fill:"#78909C",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},mn);
 el("rect",{x:-92,y:-4,width:184,height:14,rx:5,fill:"#607D8B",stroke:INK,"stroke-width":4},mn)}
const mugG=el("g",{transform:`translate(${SUR_X+120},${TOP-4})`},tableG); el("rect",{x:-20,y:-46,width:40,height:46,rx:6,fill:"#FFFDF5",stroke:INK,"stroke-width":4},mugG);
el("path",{d:"M20 -36 Q36 -36 36 -22 Q36 -10 20 -10",fill:"none",stroke:INK,"stroke-width":4},mugG);
// props + effects in the world
const phoneT=txt("📱",{x:0,y:0,"font-size":64,"text-anchor":"middle",opacity:0},W);      // the manager's mobile (game / personal call)
const rcvT=txt("📞",{x:0,y:0,"font-size":76,"text-anchor":"middle",opacity:0},W);        // the desk receiver at his ear (the director)
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const swG=el("g",{opacity:0},W); [0,1].forEach(k=>el("path",{d:`M${k*26} 0 Q${k*26-10} 18 ${k*26} 30 Q${k*26+10} 18 ${k*26} 0 Z`,fill:"#64B5F6",stroke:INK,"stroke-width":3},swG));
const zzzG=el("g",{opacity:0},W); txt("Z z z",{x:0,y:0,"font-family":"Anton","font-size":54,"letter-spacing":4,fill:"#5C6BC0",stroke:"#FFFFFF","stroke-width":6,"paint-order":"stroke"},zzzG);
const knockT=txt("KNOCK! KNOCK!",{x:0,y:0,"font-family":"Anton","font-size":44,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":8,"paint-order":"stroke",opacity:0},W);
const bonkT=txt("BONK!",{x:0,y:0,"font-family":"Anton","font-size":96,"letter-spacing":2,"text-anchor":"middle",fill:"#FFFFFF",stroke:INK,"stroke-width":10,"paint-order":"stroke",opacity:0},W);
const starsT=txt("💫",{x:0,y:0,"font-size":80,"text-anchor":"middle",opacity:0},W);
const bangT=txt("BANG!",{x:0,y:0,"font-family":"Anton","font-size":110,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke",opacity:0},W);
const deniedT=txt("ACCESS DENIED",{x:1060,y:860,"font-family":"Anton","font-size":40,"letter-spacing":2,"text-anchor":"middle",fill:"#FFFFFF",stroke:"#C62828","stroke-width":10,"paint-order":"stroke",opacity:0},W);
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}

// ---------- the reaction (screen space): the speech bubble flies over a FORT; two shoes stop dead at a DOORSTEP ----------
const reG=el("g",{opacity:0},fx);
const fortG=el("g",{transform:"translate(540,1150)"},reG);
{const C="#BCAAA4", D="#8D6E63";
 el("rect",{x:-300,y:-120,width:600,height:200,fill:C,stroke:INK,"stroke-width":7},fortG);
 for(let k=0;k<7;k++) el("rect",{x:-300+k*90,y:-160,width:56,height:44,fill:C,stroke:INK,"stroke-width":6},fortG);
 [-1,1].forEach(s=>{el("rect",{x:s*300-(s>0?0:110),y:-260,width:110,height:340,fill:D,stroke:INK,"stroke-width":7},fortG);
   for(let k=0;k<3;k++) el("rect",{x:s*300-(s>0?0:110)+k*40,y:-296,width:30,height:40,fill:D,stroke:INK,"stroke-width":5},fortG)});
 el("path",{d:"M-60 80 L-60 -10 Q0 -70 60 -10 L60 80 Z",fill:"#5D4037",stroke:INK,"stroke-width":6},fortG);
 for(let r=0;r<3;r++) for(let c=0;c<5;c++) el("rect",{x:-270+c*120+(r%2)*50,y:-100+r*56,width:70,height:8,rx:3,fill:D,opacity:.5},fortG)}
const fortL=txt("కోట 🏰",{x:820,y:1270,"font-family":"Rama,NotoTe","font-size":72,"text-anchor":"middle",fill:"#FFFFFF",stroke:INK,"stroke-width":7,"paint-order":"stroke"},reG);
const bubG=el("g",{},reG);
el("rect",{x:-250,y:-58,width:500,height:104,rx:46,fill:"#FFFDF5",stroke:INK,"stroke-width":6},bubG);
el("path",{d:"M-150 44 L-190 92 L-110 44 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":6,"stroke-linejoin":"round"},bubG);
el("rect",{x:-140,y:38,width:60,height:12,fill:"#FFFDF5"},bubG);
txt("\"MY DOOR IS ALWAYS OPEN!\"",{x:0,y:14,"font-family":"Anton","font-size":38,"letter-spacing":1,"text-anchor":"middle",fill:INK},bubG);
const doorstepG=el("g",{transform:"translate(540,1560)"},reG);
el("rect",{x:-200,y:-260,width:26,height:270,fill:"#6D4C41",stroke:INK,"stroke-width":5},doorstepG);
el("rect",{x:174,y:-260,width:26,height:270,fill:"#6D4C41",stroke:INK,"stroke-width":5},doorstepG);
el("rect",{x:-174,y:-260,width:348,height:14,fill:"#6D4C41",stroke:INK,"stroke-width":4},doorstepG);
el("rect",{x:-230,y:0,width:460,height:44,rx:6,fill:"#A1887F",stroke:INK,"stroke-width":6},doorstepG);
const gadapaL=txt("గడప",{x:300,y:-20,"font-family":"Rama,NotoTe","font-size":72,"text-anchor":"middle",fill:"#FFFFFF",stroke:INK,"stroke-width":7,"paint-order":"stroke"},doorstepG);
const shoesT=txt("👞👞",{x:0,y:0,"font-size":96,"text-anchor":"middle"},doorstepG);
const thudT=txt("THUD!",{x:0,y:-120,"font-family":"Anton","font-size":64,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":8,"paint-order":"stroke",opacity:0},doorstepG);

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
  B.m0=S(0)-0.05; B.open=E(0)-0.4;                                                 // L1 'from this Monday... my door is ALWAYS open!' (STAMP)
  B.m1=S(1)-0.05; B.arms=S(1)+0.9;                                                 // L2 'any problem... come directly to me!' (arms wide)
  B.walk0=E(1)+0.05; B.walk1=B.walk0+0.85; B.shut=B.walk1+0.05;                     // he walks into his cabin; the door CLICKs shut: IN A MEETING
  B.down=B.shut+0.6; B.rush0=B.down+0.35; B.rush1=S(2)-0.5; B.knock1=S(2)-0.45;      // 10:05 AM: SERVER DOWN (siren); Ramesh to the door, knock-knock
  B.r2=S(2)-0.05;                                                                  // L3 'sir! the server is down!'
  B.m3=S(3)-0.05; B.game=S(3)+0.15;                                                // L4 (inside, a phone game) 'I'm in a meeting! come later!'
  B.tl0=E(3)+0.25; B.f1=B.tl0+0.15; B.f2=B.tl0+0.85; B.f3=B.tl0+1.55;              // the time-lapse: ON A CALL / LUNCH / DO NOT DISTURB
  B.k1=B.f1+0.25; B.k2=B.f2+0.25; B.k3=B.f3+0.25; B.fix=B.tl0+2.15; B.up=S(4)-0.55; // knocks; Ramesh + Suresh fix it; SERVER UP (ta-daa)
  B.s4=S(4)-0.05;                                                                  // L5 Suresh: 'sir's door is always open... except for us!'
  B.crk=E(4)+0.08; B.fol0=E(4)+0.6; B.tFol=E(4)+1.1; B.fol1=E(4)+1.7;              // crickets + silent follow tap
  B.six=E(4)+1.75; B.ring=E(4)+1.95; B.pick=S(5)-0.15;                             // 6 PM: the desk phone rings (the director)
  B.m5=S(5)-0.05; B.dir=S(5)+0.1;                                                  // L6 'yes sir... sorry sir... yes sir!'
  B.slam=E(5)+0.05; B.bang=E(5)+0.3; B.out1=S(6)+0.25;                             // the door BANGs open; he storms out
  B.m6=S(6)-0.05; B.blame=W0(6,2)-0.03; B.close=S(6)+1.0;                          // L7 'Ramesh! why didn't you tell me?!' (needle-stop); the door swings shut behind him
  B.r7=S(7)-0.05; B.kn6=S(7)+0.45;                                                 // L8 'sir... I knocked six times!' (KNOCKS x6)
  B.m8=S(8)-0.05; B.go0=W0(8,2)-0.1; B.push=E(8)+0.2;                              // L9 'why knock? my door is always open!' -> he pushes his own door
  B.locked=B.push+0.3; B.pat=B.locked+0.2; B.card=B.pat+0.4; B.faaah=B.card+0.6; B.faaahE=B.faaah+0.95;   // BONK, LOCKED, the card is inside, FAAAH
  B.r9=S(9)-0.05; B.knife=W0(9,1);                                                 // L10 PUNCH: the sametha
  B.frz=E(9)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.bubble=B.react+0.05; B.rep=B.react+0.35; B.thud=B.react+0.62; B.food=B.react+1.0; B.more=B.react+1.35;
  B.laugh=B.react+0.85; B.sting=B.react+1.2; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.stamp3=B.card0+1.35; B.card1=S(10)-0.08;
  B.c10=S(10)-0.1; B.tCm=W0(10,5)+0.1; B.endSting=E(10)-0.3; B.end0=E(10)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("నుంచి... ","నుంచి...<br>").replace("వచ్చినా... ","వచ్చినా...<br>").replace("ఓపెనే... ","ఓపెనే...<br>").replace("సారీ సార్... ","సారీ సార్...<br>")
  .replace("రమేష్! ","రమేష్!<br>").replace("సార్... ఆరు","సార్...<br>ఆరు").replace("ఎందుకయ్యా? ","ఎందుకయ్యా?<br>").replace("దాటుతాయి... ","దాటుతాయి...<br>").replace("ఓపెనా? ","ఓపెనా?<br>");
// the wall clock in minutes after midnight (9:30 -> 10:05 -> time-lapse -> 4:30 PM -> 6:00 PM)
function clockMin(T,b){
  if(T<b.down-0.25) return 9*60+30+T/60;
  if(T<b.down) return lerp(9*60+30,10*60+5,ease((T-(b.down-0.25))/0.25));
  if(T<b.tl0) return 10*60+5+(T-b.down)/60;
  if(T<b.fix) return lerp(10*60+5,16*60+30,ease((T-b.tl0)/(b.fix-b.tl0)));
  if(T<b.six-0.25) return 16*60+30+(T-b.fix)/60;
  if(T<b.six) return lerp(16*60+30,18*60,ease((T-(b.six-0.25))/0.25));
  return 18*60+(T-b.six)/60}

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  // ---- where everyone is ----
  let rx=RAM_X, rWalk=0;
  if(T>=b.rush0&&T<b.fix){ const k=ease(clamp((T-b.rush0)/(b.rush1-b.rush0))); rx=lerp(RAM_X,RAM_DOOR,k); rWalk=k>0&&k<1?Math.sin(T*26)*0.8:0 }
  let mx=MG_SP, mWalk=0, mIn=false;
  if(T>=b.walk0){ const k=ease(clamp((T-b.walk0)/(b.walk1-b.walk0))); mx=lerp(MG_SP,MG_IN,k); mWalk=k>0&&k<1?Math.sin(T*24)*0.8:0 }
  if(T>=b.bang){ const k=ease(clamp((T-b.bang)/(b.out1-b.bang))); mx=lerp(MG_IN,MG_OUT,k); mWalk=k>0&&k<1?Math.sin(T*26)*0.9:0 }
  if(T>=b.go0){ const k=ease(clamp((T-b.go0)/(b.push-0.05-b.go0))); mx=lerp(MG_OUT,MG_PUSH,k); mWalk=k>0&&k<1?Math.sin(T*22)*0.7:0 }
  mIn=mx>1080;
  const r=R(RM,"ramesh",rx,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85);
  const m=R(mIn?MGi:MG,"manager",mx,H85,S85); (mIn?MG:MGi).st.vis=0;
  m.walk=mWalk; r.walk=rWalk;
  const tlOn=T>=b.tl0&&T<b.fix;
  let crk=0, zzz=0, phone=0, rcvOn=0, knockOn=0;
  const knockAt=[b.knock1,b.k1,b.k2,b.k3], kNear=knockAt.some(k0=>T>=k0&&T<k0+0.32);
  // defaults: Ramesh + Suresh look at the manager; the manager at the team
  r.look=0.9; r.lookY=0; su.look=0.9; su.lookY=0; su.itemL="notepad"; AL_(SU,"L",-50,-200);
  m.look=-0.9; m.lookY=0; m.brow="n";
  const typeR=(C,lx,sp=46)=>{const tp=Math.sin(T*sp); C.aim("L",lx-40+tp*6,TOP-30-Math.abs(tp)*10); C.aim("R",lx+20-tp*6,TOP-30-Math.abs(Math.cos(T*sp))*10)};

  // ---- L1 the Monday speech: grand, arms up ----
  if(T<b.walk0){ m.smile=1; m.brow="u"; m.look=-1; AL_(MG,"R",130,-440); AL_(MG,"L",-110,-300); r.blank=0; su.smile=1; su.brow="u";
    if(T>=b.open){ m.smile=0; m.smirk=1; m.headRot=-4; AL_(MG,"R",150,-470); AL_(MG,"L",-150,-470) } }
  // L2 'any problem... come directly to me!' -- arms wide, warm
  if(T>=b.m1&&T<b.walk0){ m.smile=1; m.smirk=0; m.headRot=3; m.spread=1; AL_(MG,"R",210,-300); AL_(MG,"L",-210,-300); r.blank=1;
    su.itemL=""; const cl=Math.abs(Math.sin(T*14)); SU.aim("L",SUR_X-20+cl*14,H85-300); SU.aim("R",SUR_X+24-cl*14,H85-300) }   // Suresh claps
  // he walks into the cabin (smile, waves bye)
  if(T>=b.walk0&&T<b.shut){ m.look=1; m.smile=1; AL_(m===MG.st?MG:MGi,"R",120,-420) }
  // inside: a phone game (until the time-lapse)
  if(mIn&&T>=b.shut&&T<b.tl0){ phone=1; m.look=0; m.lookY=0.8; m.smile=1; m.brow="u"; AL_(MGi,"R",30,-250); AL_(MGi,"L",-30,-250);
    if(T>=b.m3){ m.smile=0; m.brow="a"; m.angry=0.4 } }
  // 10:05 AM: SERVER DOWN -- Ramesh + Suresh gasp at the status screen; Ramesh rushes to the door
  if(T>=b.down&&T<b.fix){ r.gasp=T<b.r2?1:0; r.wide=T<b.rush0+0.3?1:0; r.look=T<b.rush0?-1:1; r.lookY=T<b.rush0?-0.7:0; su.gasp=1; su.look=-1; su.lookY=-0.7; su.sweat=1; r.sweat=1 }
  if(T>=b.r2&&T<b.fix){ r.gasp=0; r.brow="w"; r.look=1; r.lookY=0; r.sad=T>=b.m3?1:0 }
  // the knocks (L3 + the time-lapse)
  if(T>=b.knock1-0.05&&T<b.fix){ const kk=knockAt.reduce((a,k0)=>T>=k0&&T<k0+0.32?Math.abs(Math.sin((T-k0)*Math.PI/0.16)):a,0);
    RM.aim("R",DX0+12-kk*26,HY+90); AL_(RM,"L",-62,-66); knockOn=kNear?1:0 }
  if(T>=b.m3&&T<b.tl0){ r.blank=1; r.brow="n"; r.sweat=0 }
  // the time-lapse: inside, the call / the lunch / the nap; outside, Ramesh knocks each time (sadder)
  if(tlOn){ r.blank=0; r.sad=1; r.brow="w"; r.sweat=0; su.gasp=0; su.sweat=0; su.look=1; su.brow="w";
    if(T<b.f2){ phone=2; m.look=0.3; m.laugh=T>b.f1+0.2?1:0; m.lookY=0; AL_(MGi,"R",50,-370); m.brow="u" }
    else if(T<b.f3){ m.smile=1; m.lookY=0.6; m.look=0; const ch=Math.abs(Math.sin(T*9)); AL_(MGi,"R",40,-270-ch*80); AL_(MGi,"L",-60,-100) }
    else { m.shut=1; m.nod=Math.sin(T*3)*4+6; zzz=1; m.smile=1 } }
  // ...still asleep while the team fixes the server, until the phone rings
  if(mIn&&T>=b.fix&&T<b.ring+0.35){ m.shut=1; m.nod=Math.sin(T*3)*4+6; zzz=1; m.smile=1 }
  // Ramesh + Suresh fix it at their desks
  if(T>=b.fix&&T<b.s4){ r.look=0.6; r.lookY=0.5; r.brow="a"; typeR(RM,LAPX,70); su.look=-0.2; su.lookY=0.5; su.itemL=""; su.brow="a"; typeR(SU,SUR_X-150,64) }
  if(T>=b.up&&T<b.s4+0.6){ r.brow="u"; r.smile=1; r.lookY=-0.6; r.look=-1; su.smile=1; su.lookY=-0.6; su.look=-1; su.hop=Math.abs(Math.sin((T-b.up)*10))*10*Math.exp(-(T-b.up)*2);
    AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); AL_(SU,"R",130,-430) }
  // L5 Suresh, innocent: 'sir's door is always open... except for us!'
  if(T>=b.s4&&T<b.six){ su.hop=0; su.smile=1; su.brow="u"; su.look=0.9; su.lookY=0; su.headRot=4; su.itemL="notepad"; AL_(SU,"R",80,-260); r.smile=0; r.blank=0; r.look=-0.9; r.lookY=0 }
  if(T>=b.crk&&T<b.six){ crk=T<b.crk+1.1?1:0; r.blank=1; su.blank=1; su.smile=0 }
  // 6 PM: the phone rings; the manager wakes up, answers: meek
  if(T>=b.six){ r.blank=0; su.blank=0; r.look=1; su.look=1; su.smile=0 }
  if(mIn&&T>=b.ring+0.35&&T<b.slam){ m.gasp=T<b.m5?1:0; m.wide=1; m.look=0.6; m.lookY=0; rcvOn=T>=b.pick?1:0;
    if(T>=b.pick){ AL_(MGi,"L",-60,-420); AL_(MGi,"R",62,-66) } else { MGi.aim("R",1730,1270) } }
  if(mIn&&T>=b.m5&&T<b.slam){ m.wide=0; m.sad=1; m.brow="w"; m.sweat=1; m.look=0; m.lookY=0.2; bobble(m,T,0.8); m.nod=Math.sin(T*18)*8 }
  // the door BANGs open; he storms out
  if(T>=b.slam&&T<b.m8){ m.angry=1; m.brow="a"; m.look=-1; m.lookY=0; m.sweat=0; AL_(m===MG.st?MG:MGi,"R",62,-66);
    r.gasp=T<b.m6+0.3?1:0; su.gasp=T<b.m6+0.3?1:0; r.look=1; su.look=1 }
  // L7 'Ramesh! why didn't you tell me?!' -- points at Ramesh
  if(T>=b.m6&&T<b.m8){ m.spread=0; MG.aim("R",RM.st.x+200,H85-300); r.gasp=0; su.gasp=0; su.sweat=1; r.look=1 }
  if(T>=b.blame&&T<b.r7){ m.spread=1 }
  // L8 Ramesh, calm: 'I knocked on your door six times!' (he shows six fingers)
  if(T>=b.r7&&T<b.m8){ m.angry=0; m.blank=1; r.brow="n"; r.look=1; AL_(RM,"R",110,-330); AL_(RM,"L",-100,-330); r.spread=1 }
  // L9 'why knock? my door is always open!' -- smug, marches to his own door
  if(T>=b.m8&&T<b.push){ m.blank=0; m.angry=0; m.smirk=1; m.brow="u"; m.look=-0.8; m.headRot=-4; AL_(MG,"R",120,-430); r.spread=0; r.blank=0; r.look=1;
    if(T>=b.go0){ m.look=1; m.headRot=0; MG.aim("R",DX0+4,HY+110); MG.aim("L",DX0-4,HY+170) } }
  // BONK: the door is LOCKED; he pats his pockets; the card is inside -> FAAAH
  if(T>=b.push&&T<b.r9+0.2){ const bk=T-b.push; m.look=1; m.smirk=0;
    if(bk<0.3){ m.squash=1-0.08*Math.sin(clamp(bk/0.3)*Math.PI); m.rot=-4*Math.sin(clamp(bk/0.3)*Math.PI); m.shut=1; m.x-=10*Math.sin(clamp(bk/0.3)*Math.PI); MG.aim("R",DX0+2,HY+110); MG.aim("L",DX0-2,HY+170) }
    else if(T<b.pat){ m.wide=1; m.gasp=1; m.look=1; m.lookY=0 }
    else if(T<b.card){ m.wide=1; m.sweat=1; m.look=0; m.lookY=0.6; const p=Math.sin((T-b.pat)*30); AL_(MG,"L",-90+p*10,-120); AL_(MG,"R",90-p*10,-120) }
    else { m.wide=1; m.gasp=1; m.sweat=1; m.look=1; m.lookY=0; AL_(MG,"L",-62,-66); AL_(MG,"R",62,-66) }
    r.smirk=T>=b.locked?1:0; r.look=1; su.laugh=T>=b.locked?1:0; su.shut=su.laugh; if(su.laugh) bobble(su,T,0.6) }
  if(T>=b.faaah-0.1&&T<b.faaahE){ m.gasp=1; m.wide=1; m.wild=1; m.angry=0.5; m.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.1)/0.25)*Math.PI*0.5);
    {const [hx,hy]=MG.headW(); MG.aim("L",hx-70*S85,hy+40*S85); MG.aim("R",hx+70*S85,hy+40*S85)} }
  // L10 PUNCH (the sametha): Ramesh to the camera
  if(T>=b.r9){ r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.brow="q"; r.headRot=-3; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); su.laugh=0; su.shut=0; su.look=0.9; su.nod=0; su.headRot=0;
    m.wild=0; m.angry=0; m.gasp=0; m.wide=1; m.sweat=1; m.look=-0.9; AL_(MG,"L",-62,-66); AL_(MG,"R",62,-66);
    if(T>=b.knife){ r.smirk=1; m.wide=1; m.moDroop=clamp((T-b.knife)/0.5) } }
  if(reactOn){ const rk=t-b.react;
    m.gasp=1; m.wide=1; m.look=-0.5; m.lookY=0.4; m.headRot=5; m.sweat=1; m.moDroop=1;
    r.smirk=1; r.brow="q"; r.look=0.8; su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t>=b.more-0.15){ m.gasp=0; m.wide=0; m.sweat=0; m.smile=1; m.brow="u"; m.look=-0.9; m.lookY=0; m.headRot=-4; m.moDroop=0; AL_(MG,"R",120,-430);
      r.smirk=0; r.gasp=1; r.wide=1; r.look=0.9; {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
      su.laugh=0; su.shut=0; su.gasp=1; su.wide=1; su.nod=0; su.headRot=0; su.itemL="" } }
  if(t>=b.c10){ r.smile=1; su.laugh=0; su.shut=0; su.smile=1 }
  [SU,RM,MG,MGi].forEach(c=>c.draw());

  // ---- the door: open during the speech; CLICK shut; BANG open; swings shut behind him ----
  {let op=1;
   if(T>=b.shut-0.12) op=1-out((T-(b.shut-0.12))/0.12);
   if(T>=b.bang-0.04) op=out((T-(b.bang-0.04))/0.1);
   if(T>=b.close) op=1-ease((T-b.close)/0.35);
   const sh=(T>=b.push&&T<b.push+0.3)?Math.sin((T-b.push)*90)*3*(1-(T-b.push)/0.3):0;
   doorG.setAttribute("transform",`translate(${DX0+sh},0) scale(${1-0.86*op},1) translate(${-DX0},0)`);
   // the sign
   let sg="open"; if(T>=b.shut) sg="meet"; if(T>=b.f1) sg="call"; if(T>=b.f2) sg="lunch"; if(T>=b.f3) sg="dnd";
   const [e_,tx,col,bg]=SIGNS[sg]; if(signT.textContent!==tx){ signT.textContent=tx; signE.textContent=e_ } signT.setAttribute("fill",col); signR.setAttribute("fill",bg);
   signT.setAttribute("font-size",tx.length>12?22:28);
   const flipT=[b.shut,b.f1,b.f2,b.f3].reduce((a,t0)=>T>=t0&&T<t0+0.2?(T-t0)/0.2:a,-1);
   signG.setAttribute("transform",flipT>=0?`translate(${DX0+130},0) scale(${Math.abs(Math.cos(flipT*Math.PI))},1) translate(${-(DX0+130)},0)`:"")}
  // the reader LED + ACCESS DENIED
  {const red=T>=b.locked&&T<b.c10; led.setAttribute("fill",red?(Math.floor(t*8)%2?"#E53935":"#FF8A80"):"#43A047");
   deniedT.setAttribute("opacity",T>=b.locked&&T<b.faaah?1:0); deniedT.setAttribute("transform",`translate(1060,860) scale(${Math.max(0.01,pop(T,b.locked,0.25))}) translate(-1060,-860)`)}
  // the ID card glow (the reveal)
  cardGlow.setAttribute("opacity",T>=b.card&&T<b.faaahE?0.6+0.4*Math.abs(Math.sin(t*10)):0);
  // the desk phone rings (shake + RING!), the receiver leaves the cradle while he talks
  {const ringing=T>=b.ring&&T<b.pick; phG.setAttribute("transform",`translate(${1770+(ringing?Math.sin(t*70)*4:0)},1330)`);
   ringT.setAttribute("opacity",ringing&&Math.floor((T-b.ring)*6)%2===0?1:0);
   rcv.setAttribute("opacity",T>=b.pick&&T<b.slam?0:1)}
  lunchT.setAttribute("opacity",T>=b.f2&&T<b.f3+0.2&&!(T>=b.fix)?1:0);
  // the status screen
  {let st_="ok"; if(T>=b.down) st_="down"; if(T>=b.fix) st_="fix"; if(T>=b.up) st_="up";
   const C_={ok:["#1B2A22","#43A047","ALL OK","#66BB6A","UPTIME 100%"],down:["#3A1518","#E53935","DOWN!","#FF5252","ERROR 503 · ALL USERS 😱"],
     fix:["#2E2A14","#FDD835","FIXING…","#FFE066","RAMESH + SURESH ⌨️"],up:["#1B2A22","#43A047","UP ✅","#66BB6A","FIXED 4:30 PM"]}[st_];
   const blink=st_==="down"&&T<b.down+0.6?(Math.floor(t*10)%2?1:0.5):1;
   ssBg.setAttribute("fill",C_[0]); ssDot.setAttribute("fill",C_[1]); ssDot.setAttribute("opacity",blink); if(ssT.textContent!==C_[2]) ssT.textContent=C_[2]; ssT.setAttribute("fill",C_[3]); ssS.textContent=C_[4];
   ssT.setAttribute("transform",`translate(130,160) scale(${T>=b.down&&T<b.down+0.3?pop(T,b.down,0.3):T>=b.up&&T<b.up+0.3?pop(T,b.up,0.3):1}) translate(-130,-160)`);
   const mn=clockMin(T,b), hh=Math.floor(mn/60)%24, h12=(hh%12)||12; ssTime.textContent=`${h12}:${String(Math.floor(mn%60)).padStart(2,"0")} ${hh>=12?"PM":"AM"}`;
   ssFlash.setAttribute("opacity",[b.down,b.up].reduce((a,t0)=>Math.max(a,t>=t0&&t<t0+0.14?0.7*(1-(t-t0)/0.14):0),0));
   lapGlow.setAttribute("fill",st_==="down"?"#EF9A9A":st_==="fix"?"#FFF59D":"#B0BEC5")}

  // ---- the FAAAH burst behind the manager ----
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=MG.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx-60},${hy}) scale(${0.72*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx-60},${hy-200}) scale(${0.6*k}) rotate(-6)`)}

  // ---- props + effects in the room ----
  {const C=mIn?MGi:MG, [hx,hy]=C.headW();
   phoneT.setAttribute("opacity",phone?1:0);
   if(phone===1) phoneT.setAttribute("transform",`translate(${mx},${HY+150+Math.sin(t*20)*2}) rotate(90)`);
   if(phone===2) phoneT.setAttribute("transform",`translate(${hx+62},${hy+30}) rotate(-10)`);
   rcvT.setAttribute("opacity",rcvOn); rcvT.setAttribute("transform",`translate(${hx-60},${hy+40}) rotate(-20)`);
   const swOn=(T>=b.m5&&T<b.slam)||(T>=b.card&&T<b.faaahE)||reactOn&&t<b.more-0.15; swG.setAttribute("opacity",swOn?1:0); swG.setAttribute("transform",`translate(${hx+70},${hy-80+fract(t*1.4)*60}) scale(${S85})`);
   zzzG.setAttribute("opacity",zzz); zzzG.setAttribute("transform",`translate(${hx+40},${hy-130-fract(t*0.8)*30}) rotate(-8)`);
   const bo=T>=b.push&&T<b.push+0.6; bonkT.setAttribute("opacity",bo?1:0); bonkT.setAttribute("transform",`translate(${DX0+40},${HY-40}) scale(${Math.max(0.01,pop(T,b.push,0.25))}) rotate(-8)`);
   starsT.setAttribute("opacity",T>=b.push+0.1&&T<b.card?1:0); starsT.setAttribute("transform",`translate(${hx},${hy-110}) rotate(${t*200})`);
   bangT.setAttribute("opacity",T>=b.bang&&T<b.bang+0.55?1:0); bangT.setAttribute("transform",`translate(${DX0+150},${DY0-60}) scale(${Math.max(0.01,pop(T,b.bang,0.25))}) rotate(6)`)}
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  knockT.setAttribute("opacity",knockOn); {const k0=knockAt.find(k0=>T>=k0&&T<k0+0.32)||0; knockT.setAttribute("transform",`translate(${DX0+120},${HY+40}) scale(${Math.max(0.01,pop(T,k0,0.2))}) rotate(-6)`)}
  // the wall clock
  {const mn=clockMin(T,b); hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${tlOn?(mn%1)*360*4:Math.floor(T)*6})`);
   ampm.textContent=(Math.floor(mn/60)%24)>=12?"PM":"AM"; clockG.setAttribute("transform",`translate(${CLK_X},${CLK_Y}) scale(${CLK_S*(tlOn?1.06:1)})`)}

  // ---------------- the reaction overlay: the bubble over the fort, the shoes at the doorstep ----------------
  {const on=reactOn&&t<b.card0; reG.setAttribute("opacity",on?1:0);
   if(on){ const u=clamp((t-b.bubble)/0.7), e_=ease(u);
     bubG.setAttribute("transform",`translate(${lerp(260,560,e_)},${lerp(1500,700,e_)-Math.sin(u*Math.PI)*380}) rotate(${lerp(-8,6,u)}) scale(${(0.8+0.3*clamp(u*3))*1.05})`);
     fortG.setAttribute("transform",`translate(540,1150) scale(${Math.max(0.01,back((t-b.react)/0.25))*0.85})`); fortL.setAttribute("opacity",t>=b.react+0.15?1:0);
     const sk=clamp((t-b.react-0.25)/(b.thud-b.react-0.25)); const bounce=t>=b.thud?-14*Math.exp(-(t-b.thud)*10)*Math.sin((t-b.thud)*30):0;
     shoesT.setAttribute("transform",`translate(${lerp(-460,-150,sk*sk)+bounce},-6)`);
     thudT.setAttribute("opacity",t>=b.thud?1:0); thudT.setAttribute("transform",`translate(-40,-120) scale(${Math.max(0.01,pop(t,b.thud,0.25))}) rotate(-6)`);
     doorstepG.setAttribute("transform",`translate(540,1640) scale(${Math.max(0.01,back((t-b.react-0.1)/0.25))})`) }}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const LEFT=focus(0.82,430,1060,540,1000), MGS=focus(1.45,MG_SP-70,HY+110,540,1000), TWO=focus(1.25,(SUR_X+RAM_X)/2+30,HY+110,540,1000);
  const DOOR=focus(1.0,1180,1080,540,1000), INS=focus(1.5,MG_IN,HY+130,540,1000), CABIN=focus(0.85,1300,1060,540,1000), WIDE=focus(0.6,860,1050,540,1000);
  const STAT=focus(1.45,SSX+SSW/2,SSY+SSH/2+60,540,800), OUTM=focus(1.1,(RAM_X+MG_OUT)/2+40,HY+150,540,1000), RAMC=focus(1.5,RAM_X+20,HY+90,540,1000);
  const shots=[
    [0,LEFT],                                                                                // Monday: the speech
    [b.m0+0.5,MGS,0.3],                                                                      // 'my door is ALWAYS open!'
    [b.open,focus(1.6+pu(b.open,0.1),MG_SP-60,HY+90,540,1000,-1.5),0.05],                     // STAMP punch-in
    [b.m1+0.6,focus(0.95,520,1060,540,1000),0.25],                                           // 'come directly to me!' (Suresh claps)
    [b.walk0+0.1,CABIN,0.45],                                                                // he walks into his cabin; CLICK
    [b.down-0.05,STAT,0.12],                                                                 // SERVER DOWN
    [b.rush0+0.1,DOOR,0.3],                                                                  // Ramesh at the door, knock-knock
    [b.m3,INS,0.15],                                                                         // 'I'm in a meeting!' (the phone game)
    [b.tl0,DOOR,0.15],                                                                       // the time-lapse: the sign flips, the knocks
    [b.fix-0.02,focus(1.0,170,1020,540,1000),0.15],                                          // Ramesh + Suresh fix it
    [b.s4,TWO,0.2],                                                                          // Suresh: 'except for us!'
    [b.crk,WIDE,0.15],                                                                       // crickets: everyone
    [b.six-0.05,focus(1.25,1640,1150,540,1000),0.15],                                        // 6 PM: the desk phone rings
    [b.m5,INS,0.15],                                                                         // 'yes sir... sorry sir...'
    [b.slam,CABIN,0.12],                                                                     // BANG: he storms out
    [b.m6,OUTM,0.15],                                                                        // 'Ramesh! why didn't you tell me?!'
    [b.blame,focus(1.6+pu(b.blame,0.1),MG_OUT-60,HY+90,540,1000,1.5),0.05],
    [b.r7,RAMC,0.15],                                                                        // 'I knocked six times!'
    [b.m8,focus(1.05,820,1060,540,1000),0.2],                                                // 'my door is always open!' -> to the door
    [b.push-0.05,focus(1.5,DX0-30,HY+120,540,1000),0.08],                                    // BONK, LOCKED
    [b.card,focus(2.3,1460,1290,540,1000),0.12],                                             // the ID card on his desk, inside
    [b.faaah-0.12,focus(1.45,MG_PUSH-20,HY+80,540,1000),0.08],                               // FAAAH
    [b.r9,focus(1.6,RAM_X+30,HY+80,540,990),0.2],                                            // the punch, to camera
    [b.react,focus(0.82,560,1060,540,1000),0.01],                                            // the reaction
    [b.c10,focus(1.0,420,1080,540,1000),0.01],                                               // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.open,0.25,14); shake(b.down,0.35,16); shake(b.bang,0.3,18); shake(b.blame,0.2,10); shake(b.push,0.3,18); shake(b.faaah,0.3,14); shake(b.frz,0.12,10); shake(b.thud,0.25,14); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  // sparkles round COME DIRECTLY (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.arms&&t<b.arms+1.0; const a=i/8*Math.PI*2+(t-b.arms)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.arms-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*400}, ${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.arms+i*0.04,0.25))*0.9}) rotate(${(t-b.arms)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.55; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cDemo"); const on=t>=b.open&&t<b.m1+0.5; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.open)/0.12))}) rotate(-4deg)` }}
  schip("cExp",t>=b.arms&&t<b.walk1,540,340,b.arms,2,1);
  schip("cDown",t>=b.down&&t<b.rush0+0.35,540,1180,b.down,-3,1+0.03*Math.sin(t*20));
  schip("cGame",t>=b.game&&t<b.tl0,540,340,b.game,-2);
  // the afternoon, in three chips (time-lapse)
  {const show_=(id,t0,t1,html)=>{const e=$(id); const on=t>=t0&&t<t1; e.style.opacity=on?1:0; if(on){ if(e.innerHTML!==html) e.innerHTML=html; e.style.transform=`scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${id==="k2"?2:-2}deg)` }};
   show_("k1",b.f1,b.fix,'🕚 <span class="n">11 AM</span> · 📞 · ✊<span class="n">×2</span>'); show_("k2",b.f2,b.fix,'🕐 <span class="n">1 PM</span> · 🍛 · ✊<span class="n">×4</span>'); show_("k3",b.f3,b.fix,'🕒 <span class="n">3 PM</span> · 😴 · ✊<span class="n">×6</span>'); $("k2").className="kc"; $("k3").className="kc co"}
  schip("cUp",t>=b.up&&t<b.crk,540,340,b.up,-2,1);
  schip("cDir",t>=b.dir&&t<b.slam,540,340,b.dir,2,1+0.02*Math.sin(t*24));
  schip("cKn",t>=b.kn6&&t<b.m8,540,340,b.kn6,-3);
  schip("cLock",t>=b.card&&t<b.faaahE,540,380,b.card,2);
  schip("cMore",reactOn&&t>=b.more&&t<b.card0,540,420,b.more,-2,1+0.03*Math.sin(t*16));
  // the OPEN DOOR REPORT card (reaction)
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
   add(b.open,0.1,0.35,"#C8E6C9"); add(b.down,0.12,0.45,"#FF5A3C"); add(b.up,0.1,0.3,"#C8E6C9"); add(b.bang,0.1,0.4,"#FFE082"); add(b.push,0.1,0.45,"#FFFFFF"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.thud,0.1,0.35,"#A1887F"); add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===9?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
