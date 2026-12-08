// Office Politics Ep 15 "కాస్ట్ కటింగ్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 14's world.js).
// ONE set: the OPEN OFFICE on a Monday (the MEMO notice board, the wall AC, the wall clock, Ramesh + Suresh at their desks, the office
// printer on Ramesh's desk, the FREE TEA machine on its stand) + the manager's glass cabin on the right (static), where the delivery
// box rolls in and opens into a gold MASSAGE CHAIR (its own AC vent, buttons, a cup holder, a crown on top). All our own plain
// drawings: no app, company or brand name.
// Beats: the manager pins the memo: 'Team! the company is in loss... from today, cost cutting!' (STAMP: COST CUTTING) -> 'free tea
// off! printer off! AC off too!' (a padlock on the tea machine, tape on the printer, the AC dies) -> the heat montage (the clock runs
// to the afternoon, 24° -> 36°, both sweat) -> Suresh: 'sir... at least switch on a fan!' -> 'why a fan? you have a file in your
// hand!' (Suresh fans himself with a file; crickets; silent follow tap) -> DING-DONG: a giant box rolls to the cabin and pops open: the
// gold MASSAGE CHAIR (ta-daa) -> Ramesh: 'sir... what is this?' -> he sinks into it: 'this isn't an expense... it's an investment!' ->
// the massage (brrr) + the chair's own AC (❄️) -> Suresh: 'sir... you said AC off, no?' -> 'off for the office... not for my chair!'
// -> the chair rises like a throne, a crown pops up, disco lights -> FAAAH (Ramesh + Suresh) -> the punch, the SAMETHA: 'sir... minga
// metuku ledu... meesalaki sampenga noone!' -> FREEZE -> 0.3 s silence -> reaction: zoom on his moustache: a gold bottle 'సంపెంగ నూనె'
// drips on it, it gleams; a plate with ONE rice grain for the team; the loop: 'NEXT WEEK: TEAM CHAIRS -> STOOLS' -> ending card = the
// sametha -> Gopi -> end card.

// comment bubbles (comment CTA): generic names, no real usernames
const CB=[["Ravi","మా office లో AC కూడా లేదు 🥵","#1E88E5",30,1285],["Divya","BOSS CHAIR ✅ TEAM ❌ 😂","#D81B60",590,1285],["Teja","మా బాస్ కూడా ఇంతే 😂","#2E7D32",200,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85), HY=H85-392*S85;
const SUR_X=40, RAM_X=300, MG_SP=860, CHX=1110, CH_HIP=1452;
const TABLE_Y=1330, TOP=TABLE_Y+16;
const PRX=470, TEAX=660;                                       // the printer (on Ramesh's desk), the tea machine stand
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);

// ===== OPEN OFFICE =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#EAF3F8"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#B7C6D3"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#CDD7E0"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#BCC8D3","stroke-width":4},W);
// heat haze over the whole office (the montage): a warm wash, faded in by frame()
const heatWash=el("rect",{x:-1300,y:-900,width:4400,height:3300,fill:"#FFB74D",opacity:0},W);
// the MEMO notice board (cork): the list gets red crosses on 'బంద్'
const NBX=-250, NBY=330, NBW=500, NBH=330;
const nbG=el("g",{transform:`translate(${NBX},${NBY})`},W);
el("rect",{x:-16,y:-16,width:NBW+32,height:NBH+32,rx:12,fill:"#8D6E63",stroke:INK,"stroke-width":6},nbG);
el("rect",{x:0,y:0,width:NBW,height:NBH,fill:"#D7B98E"},nbG);
for(let k=0;k<40;k++) el("circle",{cx:hash(k)*NBW,cy:hash(k+50)*NBH,r:3,fill:"#B8956A",opacity:.6},nbG);
el("rect",{x:70,y:24,width:360,height:290,rx:4,fill:"#FFFDF5",stroke:INK,"stroke-width":4,transform:"rotate(-2 250 170)"},nbG);
el("circle",{cx:250,cy:34,r:12,fill:"#E53935",stroke:INK,"stroke-width":3},nbG);
txt("📢 MEMO",{x:250,y:86,"font-family":"Anton","font-size":36,"letter-spacing":3,"text-anchor":"middle",fill:"#E53935"},nbG);
txt("💸 COST CUTTING",{x:250,y:132,"font-family":"Anton","font-size":34,"letter-spacing":1,"text-anchor":"middle",fill:INK},nbG);
const MEMO=[["☕ FREE TEA",186],["🖨️ PRINTER",236],["❄️ AC",286]].map(([s,y])=>{txt(s,{x:110,y,"font-family":"Anton","font-size":32,"letter-spacing":1,fill:"#37474F"},nbG);
  const x_=el("g",{opacity:0},nbG); el("line",{x1:104,y1:y-12,x2:390,y2:y-12,stroke:"#E53935","stroke-width":6,"stroke-linecap":"round"},x_);
  txt("❌",{x:400,y:y+2,"font-size":34,"text-anchor":"middle"},x_); return x_});
// the wall AC (split unit): display 24° -> OFF; cool-air lines while it runs
const ACX=-240, ACY=150;                                        // above the notice board (left, clear of the chips)
const acG=el("g",{transform:`translate(${ACX},${ACY})`},W);
el("rect",{x:0,y:0,width:320,height:100,rx:22,fill:"#FAFAFA",stroke:INK,"stroke-width":6},acG);
el("rect",{x:14,y:72,width:292,height:14,rx:6,fill:"#CFD8DC",stroke:INK,"stroke-width":3},acG);
el("rect",{x:226,y:22,width:76,height:38,rx:8,fill:"#263238"},acG);
const acDisp=txt("24°",{x:264,y:51,"font-family":"Anton","font-size":28,"text-anchor":"middle",fill:"#69F0AE"},acG);
const acLed=el("circle",{cx:30,cy:40,r:7,fill:"#69F0AE"},acG);
const acAir=el("g",{},acG); for(let k=0;k<5;k++) el("path",{d:`M${40+k*55} 100 q-12 30 0 60 q12 30 0 60`,fill:"none",stroke:"#81D4FA","stroke-width":5,"stroke-linecap":"round",opacity:.7},acAir);
// the wall clock (Monday 10:00 AM -> the heat montage -> 1:00 PM)
const CLK_X=560, CLK_Y=470, CLK_S=0.7;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const ampm=txt("AM",{x:0,y:52,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#E53935"},clockG);
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);
// the FREE TEA machine on its stand (a padlock + chain on 'టీ బంద్')
const teaG=el("g",{},W);
el("rect",{x:TEAX-80,y:1170,width:160,height:530,fill:"#90A4AE",stroke:INK,"stroke-width":6},teaG);
el("rect",{x:TEAX-92,y:1160,width:184,height:22,rx:6,fill:"#B0BEC5",stroke:INK,"stroke-width":5},teaG);
el("rect",{x:TEAX-66,y:960,width:132,height:200,rx:14,fill:"#D84315",stroke:INK,"stroke-width":6},teaG);
el("rect",{x:TEAX-48,y:980,width:96,height:52,rx:8,fill:"#FFF3E0",stroke:INK,"stroke-width":4},teaG);
txt("FREE",{x:TEAX,y:1000,"font-family":"Anton","font-size":20,"text-anchor":"middle",fill:"#D84315"},teaG);
txt("TEA ☕",{x:TEAX,y:1025,"font-family":"Anton","font-size":22,"text-anchor":"middle",fill:INK},teaG);
el("rect",{x:TEAX-30,y:1050,width:60,height:22,rx:5,fill:"#37474F"},teaG);
el("path",{d:`M${TEAX-22} 1118 L${TEAX+22} 1118 L${TEAX+17} 1156 L${TEAX-17} 1156 Z`,fill:"#FFFFFF",stroke:INK,"stroke-width":4},teaG);
const teaSteam=el("g",{},teaG); [0,1].forEach(k=>el("path",{d:`M${TEAX-8+k*16} 1110 q-8 -14 0 -28 q8 -14 0 -28`,fill:"none",stroke:"#B0BEC5","stroke-width":5,"stroke-linecap":"round"},teaSteam));
const lockG=el("g",{opacity:0},W);
el("path",{d:`M${TEAX-74} 1010 L${TEAX+74} 1110 M${TEAX+74} 1010 L${TEAX-74} 1110`,stroke:"#9E9E9E","stroke-width":10,"stroke-dasharray":"16 6","stroke-linecap":"round"},lockG);
el("path",{d:`M${TEAX-20} 1060 L${TEAX-20} 1040 Q${TEAX-20} 1012 ${TEAX} 1012 Q${TEAX+20} 1012 ${TEAX+20} 1040 L${TEAX+20} 1060`,fill:"none",stroke:"#616161","stroke-width":10},lockG);
el("rect",{x:TEAX-34,y:1056,width:68,height:56,rx:10,fill:"#FFC107",stroke:INK,"stroke-width":5},lockG);
el("circle",{cx:TEAX,cy:1080,r:7,fill:INK},lockG);

// ===== THE GLASS CABIN (right, static backdrop) =====
const CX0=930, CX1=1990, CY0=380, CY1=1720, DX0=930, DX1=1190, DY0=640, DY1=1720;
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:1400-CY0,fill:"#DCE8F0"},W);
el("rect",{x:CX0,y:1400,width:CX1-CX0,height:CY1-1400,fill:"#C3CEDA"},W);
el("rect",{x:CX0,y:1392,width:CX1-CX0,height:12,fill:"#AAB8C6"},W);
{const bl=el("g",{},W); el("rect",{x:1330,y:470,width:520,height:420,fill:"#B3D4E8",stroke:"#56616C","stroke-width":10},bl);
 for(let y=490;y<880;y+=26) el("rect",{x:1338,y,width:504,height:12,fill:"#ECEFF1",opacity:.85},bl)}
{const pl=el("g",{transform:"translate(1920,1560)"},W); el("path",{d:"M-36 0 L36 0 L28 90 L-28 90 Z",fill:"#A1887F",stroke:INK,"stroke-width":5},pl);
 [[-40,-90],[0,-140],[40,-96],[-18,-60],[22,-60]].forEach(([x,y])=>el("ellipse",{cx:x,cy:y,rx:30,ry:60,fill:"#66BB6A",stroke:INK,"stroke-width":4,transform:`rotate(${x/2} ${x} ${y})`},pl))}
{const dk=el("g",{},W); el("rect",{x:1480,y:1330,width:400,height:24,rx:6,fill:"#A1887F",stroke:INK,"stroke-width":5},dk);
 el("rect",{x:1500,y:1352,width:360,height:368,fill:"#8D6E63",stroke:INK,"stroke-width":5},dk)}
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"rgba(190,225,240,.22)"},W);
[[1290,1400],[1560,1680],[1820,1930]].forEach(([a,b_])=>el("polygon",{points:`${a},${CY0} ${a+40},${CY0} ${b_-260},${CY1} ${b_-300},${CY1}`,fill:"#FFFFFF",opacity:.22},W));
el("rect",{x:CX0,y:CY0,width:CX1-CX0,height:CY1-CY0,fill:"none",stroke:"#56616C","stroke-width":14},W);
el("rect",{x:CX0,y:880,width:CX1-CX0,height:34,fill:"#FFFFFF",opacity:.45},W);
{const dg=el("g",{},W);
 el("rect",{x:DX0,y:DY0,width:DX1-DX0,height:DY1-DY0,fill:"rgba(200,232,244,.55)",stroke:"#56616C","stroke-width":12},dg);
 el("rect",{x:DX0+14,y:DY0+40,width:DX1-DX0-28,height:70,rx:10,fill:"#FFF8E1",stroke:INK,"stroke-width":5},dg);
 txt("MANAGER 👔",{x:DX0+(DX1-DX0)/2,y:DY0+88,"font-family":"Anton","font-size":32,"letter-spacing":1,"text-anchor":"middle",fill:"#37474F"},dg)}
// disco lights (the throne moment): coloured beams over the cabin glass
const disco=el("g",{opacity:0},W);
const BEAMS=["#FF4081","#40C4FF","#FFEB3B","#69F0AE","#E040FB"].map((c,k)=>el("polygon",{points:"0,0 -90,1300 90,1300",fill:c,opacity:.28},disco));
const ball=el("g",{},disco); el("line",{x1:0,y1:-200,x2:0,y2:-60,stroke:INK,"stroke-width":5},ball); el("circle",{cx:0,cy:0,r:60,fill:"#CFD8DC",stroke:INK,"stroke-width":5},ball);
for(let k=0;k<12;k++) el("rect",{x:-50+(k%4)*25,y:-40+Math.floor(k/4)*27,width:20,height:20,fill:k%3?"#ECEFF1":"#90A4AE"},ball);

// ===== THE MASSAGE CHAIR (back behind him, arms in front; lifts like a throne) =====
const chBack=el("g",{},W);
el("rect",{x:-150,y:-470,width:300,height:470,rx:80,fill:"#8E1B3A",stroke:INK,"stroke-width":8},chBack);
el("rect",{x:-120,y:-440,width:240,height:410,rx:60,fill:"#B0284F",stroke:"#FFC107","stroke-width":6},chBack);
[-330,-240,-150].forEach(y=>el("line",{x1:-100,y1:y,x2:100,y2:y,stroke:"#8E1B3A","stroke-width":6,"stroke-linecap":"round"},chBack));
el("rect",{x:-110,y:-500,width:220,height:84,rx:42,fill:"#B0284F",stroke:INK,"stroke-width":7},chBack);     // headrest pillow
const ledG=el("g",{},chBack); const LEDS=[]; for(let k=0;k<9;k++) LEDS.push(el("circle",{cx:-136+k*34,cy:-470+Math.abs(k-4)*-6+24,r:9,fill:"#FFE066",stroke:INK,"stroke-width":2},ledG));
const vent=el("g",{transform:"translate(130,-420)"},chBack);                                              // its OWN AC vent
el("rect",{x:-20,y:-40,width:60,height:80,rx:12,fill:"#ECEFF1",stroke:INK,"stroke-width":5},vent);
[-24,-8,8,24].forEach(y=>el("line",{x1:-10,y1:y,x2:30,y2:y,stroke:"#78909C","stroke-width":4},vent));
txt("❄️",{x:10,y:-50,"font-size":30,"text-anchor":"middle"},vent);
const crownG=el("g",{opacity:0},chBack);                                                                  // pops up on top
el("path",{d:"M-90 0 L-90 -80 L-45 -30 L0 -100 L45 -30 L90 -80 L90 0 Z",fill:"#FFC107",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},crownG);
[-45,0,45].forEach((x,k)=>el("circle",{cx:x,cy:-20,r:10,fill:["#E53935","#1E88E5","#43A047"][k],stroke:INK,"stroke-width":3},crownG));
el("rect",{x:-150,y:-10,width:300,height:100,rx:34,fill:"#9C2346",stroke:INK,"stroke-width":7},chBack);   // the seat
const chBase=el("g",{},W);                                                                                 // the gold pedestal (+ the hydraulic lift)
const liftPole=el("rect",{x:-30,y:0,width:60,height:10,fill:"#B0BEC5",stroke:INK,"stroke-width":5},chBase);
el("rect",{x:-150,y:FEET-60,width:300,height:60,rx:20,fill:"#FFB300",stroke:INK,"stroke-width":7},chBase);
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
const chFront=el("g",{},W);                                                                               // armrests (in front of him)
[-1,1].forEach(s=>{el("rect",{x:s>0?120:-200,y:-150,width:80,height:190,rx:30,fill:"#8E1B3A",stroke:INK,"stroke-width":7},chFront);
  el("rect",{x:s>0?112:-208,y:-168,width:96,height:40,rx:18,fill:"#B0284F",stroke:INK,"stroke-width":6},chFront)});
const btnG=el("g",{transform:"translate(160,-150)"},chFront);                                             // the control buttons (right arm)
el("rect",{x:-34,y:-26,width:68,height:30,rx:8,fill:"#FFC107",stroke:INK,"stroke-width":4},btnG);
const BTN=["#E53935","#43A047","#1E88E5"].map((c,k)=>el("circle",{cx:-18+k*18,cy:-11,r:6,fill:c},btnG));
const cupG=el("g",{transform:"translate(-160,-176)"},chFront);                                             // the cup holder + his cold coffee
el("path",{d:"M-20 -60 L20 -60 L16 0 L-16 0 Z",fill:"#6D4C41",stroke:INK,"stroke-width":4},cupG);
el("rect",{x:-24,y:-70,width:48,height:12,rx:5,fill:"#FFFFFF",stroke:INK,"stroke-width":3},cupG); el("line",{x1:6,y1:-70,x2:16,y2:-104,stroke:"#E53935","stroke-width":6},cupG);
// the delivery BOX on a trolley (rolls in from the right, pops open)
const boxG=el("g",{},W);
el("rect",{x:-200,y:FEET-50,width:400,height:24,rx:6,fill:"#546E7A",stroke:INK,"stroke-width":5},boxG);
[-150,150].forEach(x=>el("circle",{cx:x,cy:FEET-16,r:18,fill:"#263238",stroke:INK,"stroke-width":4},boxG));
const boxBody=el("g",{},boxG);
el("rect",{x:-185,y:1020,width:370,height:630,fill:"#C8A165",stroke:INK,"stroke-width":7},boxBody);
el("line",{x1:-185,y1:1080,x2:185,y2:1080,stroke:"#A1824D","stroke-width":6},boxBody);
el("rect",{x:-140,y:1200,width:280,height:190,rx:10,fill:"#FFFDF5",stroke:INK,"stroke-width":5},boxBody);
txt("📦 DELIVERY",{x:0,y:1250,"font-family":"Anton","font-size":40,"letter-spacing":2,"text-anchor":"middle",fill:"#E65100"},boxBody);
txt("BOSS CABIN 👑",{x:0,y:1308,"font-family":"Anton","font-size":40,"letter-spacing":1,"text-anchor":"middle",fill:INK},boxBody);
txt("💰💰💰",{x:0,y:1366,"font-size":40,"text-anchor":"middle"},boxBody);
txt("FRAGILE ⚠️",{x:0,y:1480,"font-family":"Anton","font-size":38,"letter-spacing":2,"text-anchor":"middle",fill:"#C62828"},boxBody);
const lid=el("rect",{x:-200,y:990,width:400,height:44,rx:6,fill:"#B88E52",stroke:INK,"stroke-width":7},boxG);
// Ramesh + Suresh's desks (front): the desk front hides their legs; the printer on Ramesh's desk; Suresh's monitor back
const tableG=el("g",{},W);
el("rect",{x:-560,y:TABLE_Y-6,width:1120,height:26,rx:6,fill:"#E9C9A0",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-540,y:TABLE_Y+20,width:1080,height:420,fill:"#C9A57A",stroke:INK,"stroke-width":6},tableG);
el("rect",{x:-500,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
el("rect",{x:200,y:TABLE_Y+50,width:240,height:110,rx:6,fill:"none",stroke:"#A9855A","stroke-width":5},tableG);
{const mn=el("g",{transform:`translate(${SUR_X-150},${TABLE_Y+6})`},tableG); el("path",{d:"M-80 0 L-70 -112 L70 -112 L80 0 Z",fill:"#78909C",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},mn);
 el("rect",{x:-92,y:-4,width:184,height:14,rx:5,fill:"#607D8B",stroke:INK,"stroke-width":4},mn)}
const prG=el("g",{transform:`translate(${PRX},${TABLE_Y-6})`},tableG);
el("rect",{x:-80,y:-96,width:160,height:96,rx:10,fill:"#ECEFF1",stroke:INK,"stroke-width":6},prG);
el("rect",{x:-60,y:-118,width:120,height:26,rx:4,fill:"#FFFFFF",stroke:INK,"stroke-width":4},prG);
el("rect",{x:-56,y:-40,width:112,height:12,rx:4,fill:"#37474F"},prG);
const prLed=el("circle",{cx:56,cy:-74,r:7,fill:"#69F0AE"},prG);
const tapeG=el("g",{opacity:0},prG);
el("rect",{x:-96,y:-80,width:192,height:30,fill:"#FFD600",stroke:INK,"stroke-width":3,transform:"rotate(-14)"},tapeG);
el("rect",{x:-96,y:-80,width:192,height:30,fill:"#FFD600",stroke:INK,"stroke-width":3,transform:"rotate(14)"},tapeG);
txt("OUT OF ORDER",{x:0,y:-58,"font-family":"Anton","font-size":20,"letter-spacing":1,"text-anchor":"middle",fill:INK,transform:"rotate(-14)"},tapeG);
// props + effects in the world
const fileG=el("g",{opacity:0},W);                                                       // Suresh's file (his 'fan')
el("rect",{x:-60,y:-80,width:120,height:150,rx:6,fill:"#FFB74D",stroke:INK,"stroke-width":5},fileG);
el("rect",{x:-60,y:-92,width:52,height:20,rx:4,fill:"#FFB74D",stroke:INK,"stroke-width":4},fileG);
txt("FILE",{x:0,y:10,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#5D4037"},fileG);
const windG=el("g",{opacity:0},W); [0,1,2].forEach(k=>el("path",{d:`M0 ${k*26} q30 -10 60 0 q30 10 60 0`,fill:"none",stroke:"#90CAF9","stroke-width":6,"stroke-linecap":"round"},windG));
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const FLK=[]; for(let k=0;k<14;k++) FLK.push(txt("❄",{x:0,y:0,"font-size":34+hash(k)*20,"text-anchor":"middle",fill:"#E1F5FE",stroke:"#4FC3F7","stroke-width":2,opacity:0},W));
const SWD=[]; for(let k=0;k<8;k++) SWD.push(el("path",{d:"M0 0 Q-9 14 0 22 Q9 14 0 0 Z",fill:"#64B5F6",stroke:INK,"stroke-width":2.5,opacity:0},W));   // falling sweat drops (heat)
const brrT=txt("BRRRR~",{x:0,y:0,"font-family":"Anton","font-size":54,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":8,"paint-order":"stroke",opacity:0},W);
const dingT=txt("DING-DONG! 🔔",{x:0,y:0,"font-family":"Anton","font-size":60,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":9,"paint-order":"stroke",opacity:0},W);
const SPK=[]; for(let k=0;k<10;k++){const g=el("g",{opacity:0},W); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
const CARD_P=[]; for(let k=0;k<12;k++) CARD_P.push(el("rect",{x:-40,y:-30,width:80,height:60,fill:"#C8A165",stroke:INK,"stroke-width":4,opacity:0},W));   // box pieces flying
// the reaction (world, at his moustache): the gold oil bottle + the drop + the gleam
const oilG=el("g",{opacity:0},W);
el("path",{d:"M-26 -10 L26 -10 L32 80 Q32 96 16 96 L-16 96 Q-32 96 -32 80 Z",fill:"#FFC107",stroke:INK,"stroke-width":4},oilG);
el("rect",{x:-12,y:-36,width:24,height:28,rx:4,fill:"#FFE082",stroke:INK,"stroke-width":4},oilG);
el("rect",{x:-24,y:20,width:48,height:46,rx:6,fill:"#FFFDF5",stroke:INK,"stroke-width":2.5},oilG);
txt("🌼",{x:0,y:54,"font-size":30,"text-anchor":"middle"},oilG);
const dropE=el("path",{d:"M0 -14 Q-10 4 0 10 Q10 4 0 -14 Z",fill:"#FFB300",stroke:INK,"stroke-width":2,opacity:0},W);
const GLM=[]; for(let k=0;k<5;k++){const g=el("g",{opacity:0},W); el("path",{d:"M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5 Z",fill:"#FFFDE7",stroke:"#FFB300","stroke-width":2.5},g); GLM.push(g)}
// the plate with ONE rice grain (screen space)
const plateG=el("g",{opacity:0},fx);
el("ellipse",{cx:0,cy:0,rx:150,ry:52,fill:"#ECEFF1",stroke:INK,"stroke-width":7},plateG);
el("ellipse",{cx:0,cy:-4,rx:104,ry:32,fill:"#FFFFFF",stroke:"#B0BEC5","stroke-width":4},plateG);
el("ellipse",{cx:6,cy:-6,rx:11,ry:5,fill:"#FFFDF5",stroke:INK,"stroke-width":2.5,transform:"rotate(-20 6 -6)"},plateG);
const plateL=txt("టీమ్‌కి: ఒక్క మెతుకు 🍚",{x:0,y:110,"font-family":"Rama,NotoTe","font-size":54,"text-anchor":"middle",fill:"#FFFFFF",stroke:INK,"stroke-width":7,"paint-order":"stroke"},plateG);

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
const NSEG=i=>LN(i).fseg.length;
const OV=(typeof window!=="undefined"&&window.BEAT_OVERRIDES)||{};
let B=null;
function beats(){ if(B) return B; B={};
  const P=TL.punch;
  B.titleIn=0.45; B.hookOff=S(0)+1.2;
  B.m0=S(0)-0.05; B.open=E(0)-0.5;                                                  // L1 '...from today: cost cutting!' (STAMP)
  B.m1=S(1)-0.05;                                                                   // L2 'free tea off! printer off! AC off too!'
  if(NSEG(1)===5){ B.x1=W1(1,1)-0.15; B.x2=W1(1,2)-0.15; B.x3=W1(1,4)-0.15 } else { B.x1=S(1)+D(1)*0.27; B.x2=S(1)+D(1)*0.6; B.x3=E(1)-0.15 }   // the three బంద్s
  B.tl0=E(1)+0.15; B.th=B.tl0+0.35; B.tl1=S(2)-0.15;                                  // the heat montage (the clock runs, 24° -> 36°)
  B.s2=S(2)-0.05;                                                                   // L3 Suresh: 'sir... at least switch on a fan!'
  B.m3=S(3)-0.05; B.file=S(3)+D(3)*0.5;                                              // L4 'why a fan? you have a file in your hand!'
  B.crk=E(3)+0.08; B.fan=E(3)+0.1; B.fol0=E(3)+0.55; B.tFol=E(3)+1.05; B.fol1=E(3)+1.5;   // crickets, Suresh fans with the file, the follow tap
  B.bell=E(3)+1.6; B.box0=E(3)+1.8; B.box1=E(3)+2.5; B.pop=E(3)+2.7;             // DING-DONG; the box rolls in; it pops open: the chair
  B.r4=S(4)-0.05; B.go0=S(4)+0.05; B.go1=S(4)+0.75;                                  // L5 Ramesh: 'sir... what is this?' (the boss walks to the chair)
  B.m5=S(5)-0.05; B.sit0=S(5)+0.05; B.sit1=B.sit0+0.4; B.inv=W0(5,2)-0.05;            // L6 he sinks in: 'not an expense... an investment!'
  B.btn=E(5)+0.15; B.mass0=E(5)+0.3; B.acOn=E(5)+0.65;                               // the button: massage (brrr) + the chair's own AC
  B.s6=S(6)-0.05;                                                                   // L7 Suresh: 'sir... you said AC off, no?'
  B.m7=S(7)-0.05;                                                                   // L8 'off for the office... not for my chair!'
  B.lift0=E(7)+0.15; B.lift1=B.lift0+0.55; B.crown=E(7)+0.85; B.faaah=E(7)+1.35; B.faaahE=B.faaah+0.95;   // the throne rises, crown, disco -> FAAAH
  B.mass1=B.lift0;
  B.r8=S(8)-0.05; B.knife=W0(8,1);                                                 // L9 PUNCH: the sametha
  B.frz=E(8)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.drip0=B.react+0.08; B.plop=B.react+0.5; B.gleam=B.react+0.55; B.oilL=B.react+0.6;
  B.plate=B.react+0.95; B.laugh=B.react+0.9; B.sting=B.react+1.25; B.more=B.react+1.5;
  B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.stamp3=B.card0+1.35; B.card1=S(9)-0.08;
  B.c10=S(9)-0.1; B.tCm=(NSEG(9)>=2?W0(9,NSEG(9)-1):S(9)+D(9)*0.55)+0.35; B.endSting=E(9)-0.3; B.end0=E(9)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా|ఇది)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("ఉంది... ","ఉంది...<br>").replace("ప్రింటర్ బంద్! ","ప్రింటర్ బంద్!<br>").replace("సార్... కనీసం","సార్...<br>కనీసం").replace("ఎందుకు? ","ఎందుకు?<br>")
  .replace("కాదు... ","కాదు...<br>").replace("సార్... AC","సార్...<br>AC").replace("బంద్... ","బంద్...<br>")
  .replace("లేదు... ","లేదు...<br>").replace("ఇంతేనా? ","ఇంతేనా?<br>");
// the wall clock in minutes after midnight (10:00 AM -> the heat montage -> 1:00 PM)
function clockMin(T,b){
  if(T<b.tl0) return 10*60+T/60;
  if(T<b.tl1) return lerp(10*60+b.tl0/60,13*60,ease((T-b.tl0)/(b.tl1-b.tl0)));
  return 13*60+(T-b.tl1)/60}

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const hit=(t0,d=0.25)=>T>=t0&&T<t0+d?Math.sin(clamp((T-t0)/d)*Math.PI):0;
  const offA=T>=b.x1, offP=T>=b.x2, offC=T>=b.x3;              // tea / printer / AC switched off
  const hot=T>=b.tl0?clamp((T-b.tl0)/0.8):0;                   // the heat (from the montage on)
  // ---- the chair: where it is, how high ----
  let chX=CHX, lift=0, inBox=T<b.pop;
  if(T<b.box0) chX=CHX+700; else if(T<b.box1) chX=lerp(CHX+700,CHX,out((T-b.box0)/(b.box1-b.box0)));
  if(T>=b.lift0) lift=out((T-b.lift0)/(b.lift1-b.lift0))*130;
  const massOn=T>=b.mass0&&T<b.mass1, jig=massOn&&!still?Math.sin(T*70)*3:0;
  // ---- where everyone is ----
  let mx=MG_SP, my=H85, mWalk=0, sit=0;
  if(T>=b.go0){ const k=ease(clamp((T-b.go0)/(b.go1-b.go0))); mx=lerp(MG_SP,CHX,k); mWalk=k>0&&k<1?Math.sin(T*22)*0.8:0 }
  if(T>=b.sit0){ const k=out((T-b.sit0)/(b.sit1-b.sit0)); my=lerp(H85,CH_HIP,k); sit=lerp(0,0.6,k) }
  const seated=T>=b.sit0;
  const r=R(RM,"ramesh",RAM_X,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85), m=R(MG,"manager",mx+(seated?jig:0),my-(seated?lift:0),S85);
  m.walk=mWalk; m.sit=sit;
  let crk=0, fileOn=0, fanK=0;
  // defaults: Ramesh + Suresh look at the manager; hands on the desk
  r.look=0.9; r.lookY=0; su.look=0.9; su.lookY=0; RM.aim("R",RAM_X+70,TOP-30); RM.aim("L",RAM_X-70,TOP-30); SU.aim("R",SUR_X+70,TOP-30); SU.aim("L",SUR_X-70,TOP-30);
  m.look=-0.9; m.lookY=0; m.brow="n"; m.item="clipboard";
  if(hot>0.5&&T<b.lift0+2){ r.sweat=1; su.sweat=1 }

  // ---- L1 the memo: grave, hand on heart, then firm (STAMP) ----
  if(T<b.m1){ m.brow="s"; m.sad=T<b.open-0.4?1:0; m.look=-1; AL_(MG,"L",-30,-300); AL_(MG,"R",120,-300);
    if(T>=b.open-0.3){ m.sad=0; m.angry=0.3; m.brow="a"; AL_(MG,"L",-170,-420) }
    r.smile=0; su.gasp=T>=b.open?1:0; su.wide=su.gasp; r.blank=T>=b.open?1:0 }
  // L2 'free tea off! printer off! AC off too!' -- a finger chop on each బంద్
  if(T>=b.m1&&T<b.tl0){ m.angry=0.4; m.brow="a"; m.look=-1; const ch=[b.x1,b.x2,b.x3].reduce((a,t0)=>Math.max(a,hit(t0-0.05,0.22)),0);
    AL_(MG,"L",-150,-360+ch*90); m.spread=1;
    r.blank=0; r.gasp=offA?1:0; su.gasp=offA?1:0; su.wide=offP?1:0; r.wide=offC?1:0;
    r.look=T<b.x2?1:-0.3; r.lookY=T>=b.x3?-0.8:0; su.look=T<b.x3?1:0.2; su.lookY=T>=b.x3?-0.8:0 }
  // the heat montage: the clock runs, everyone melts; Suresh fans with his hand, Ramesh wipes his forehead
  if(T>=b.tl0&&T<b.s2){ m.look=-0.6; m.smirk=1; m.item="clipboard"; AL_(MG,"L",-60,-240);
    r.sad=1; r.brow="s"; r.look=0; r.lookY=-0.4; su.sad=1; su.brow="s"; su.look=0.2; su.lookY=-0.6;
    {const [hx,hy]=RM.headW(); RM.aim("R",hx+30+Math.sin(T*6)*30,hy-20)}
    {const [hx,hy]=SU.headW(); SU.aim("R",hx+90+Math.sin(T*24)*18,hy+10)} }
  // L3 Suresh, meek: 'sir... at least switch on a fan!' (hands together)
  if(T>=b.s2&&T<b.m3){ su.sad=1; su.brow="w"; su.look=0.9; {const [hx,hy]=SU.headW(); SU.aim("L",hx-14,hy+170); SU.aim("R",hx+14,hy+170)}
    r.sad=1; r.look=0.9; m.look=-0.8; m.smirk=0; m.brow="q" }
  // L4 'why a fan? you have a file in your hand!' -- he slaps a file into Suresh's hands
  if(T>=b.m3&&T<b.r4){ m.look=-1; m.brow="u"; m.smirk=T>=b.file?1:0; AL_(MG,"L",-200,-330); m.spread=T<b.file?1:0;
    r.look=0.9; r.sad=0; r.blank=T>=b.file?1:0; su.sad=0; su.look=0.9;
    if(T>=b.file){ fileOn=1 } }
  if(T>=b.crk&&T<b.r4){ crk=T<b.crk+1.1?1:0; su.blank=1; r.blank=1; m.blank=T<b.bell?1:0; m.smirk=0 }
  if(fileOn||T>=b.fan){ if(T<b.lift0+0.1){ fileOn=1; fanK=T>=b.fan?1:0 } }
  if(T>=b.bell&&T<b.r4){ su.blank=0; r.blank=0; su.gasp=1; r.gasp=T>=b.pop?1:0; r.wide=r.gasp; su.wide=T>=b.pop?1:0; r.look=1; su.look=1; m.blank=0; m.look=1; m.smile=T>=b.pop?1:0; m.brow="u";
    if(T>=b.pop){ m.item=""; AL_(MG,"L",-160,-470); AL_(MG,"R",160,-470) } }
  // L5 Ramesh, flat: 'sir... what is this?' -- the boss walks to the chair
  if(T>=b.r4&&T<b.m5){ r.blank=0; r.gasp=0; r.wide=0; r.look=1; r.brow="q"; AL_(RM,"R",200,-330); su.gasp=1; su.wide=1; su.look=1;
    m.item=""; m.smile=1; m.brow="u"; m.look=1 }
  // L6 he sinks in: 'not an expense... an investment!' (eyes half shut, bliss)
  if(T>=b.m5&&T<b.s6){ m.item=""; m.smile=1; m.brow="u"; m.look=-0.6; m.shut=T>=b.sit1&&T<b.inv?1:0; m.headRot=-3;
    if(T>=b.inv){ AL_(MG,"L",-200,-300); m.spread=1; m.shut=0 } else { AL_(MG,"L",-170,-150) }
    AL_(MG,"R",170,-150); r.look=1; su.look=1; su.gasp=0; su.wide=0; r.blank=T>=b.inv?1:0 }
  // the button: massage + the chair's own AC; then L7, L8 in the vibrating chair
  if(T>=b.btn&&T<b.r8){ m.item=""; m.shut=1; m.smile=1; m.brow="u"; m.headRot=-4+Math.sin(T*9)*2; AL_(MG,"L",-170,-150); AL_(MG,"R",170-(T<b.btn+0.2?10:0),-150);
    r.blank=1; r.look=1; su.look=1 }
  if(T>=b.s6&&T<b.m7){ su.blank=0; su.sad=1; su.brow="w"; su.look=1; r.blank=1 }
  if(T>=b.m7&&T<b.lift0){ m.shut=1; m.smirk=1; m.smile=0; AL_(MG,"L",-150,-430); m.spread=1; su.blank=1 }
  // the throne rises; the crown; disco -> FAAAH (Ramesh + Suresh, hands on heads)
  if(T>=b.lift0&&T<b.r8+0.2){ m.shut=0; m.smile=1; m.brow="u"; m.look=0; AL_(MG,"L",-200,-460); AL_(MG,"R",200,-460); r.blank=1; su.blank=1 }
  if(T>=b.faaah-0.1&&T<b.faaahE){ r.blank=0; su.blank=0; r.gasp=1; r.wide=1; r.wild=1; su.gasp=1; su.wide=1; r.look=0; su.look=0.4; fileOn=0;
    {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
    {const [hx,hy]=SU.headW(); SU.aim("L",hx-70*S85,hy+40*S85); SU.aim("R",hx+70*S85,hy+40*S85)} }
  // L9 PUNCH (the sametha): Ramesh to the camera
  if(T>=b.r8){ r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.wild=0; r.gasp=0; r.wide=0; r.blank=0; r.brow="q"; r.headRot=-3; RM.aim("R",RAM_X+70,TOP-30); RM.aim("L",RAM_X-70,TOP-30);
    su.gasp=0; su.wide=0; su.look=0.9; su.blank=1; fileOn=0; m.smile=1; m.look=-0.4; m.shut=0; AL_(MG,"L",-170,-150); AL_(MG,"R",170,-150);
    if(T>=b.knife){ r.smirk=1 } }
  if(reactOn){ m.smile=1; m.brow="u"; m.look=0; m.lookY=-0.6; m.moBristle=t>=b.gleam?1:0; r.smirk=1; r.brow="q"; r.look=0.8; su.blank=0; su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8) }
  if(t>=b.c10){ r.smile=1; su.laugh=0; su.shut=0; su.smile=1; su.gasp=0 }
  [SU,RM,MG].forEach(c=>c.draw());

  // ---- the chair + the box ----
  chBack.setAttribute("transform",`translate(${chX+(seated?jig*0.6:0)},${CH_HIP-lift})`); chFront.setAttribute("transform",`translate(${chX+(seated?jig*0.6:0)},${CH_HIP-lift})`);
  chBase.setAttribute("transform",`translate(${chX},0)`); liftPole.setAttribute("y",FEET-60-lift-90); liftPole.setAttribute("height",lift+90);
  [chBack,chFront,chBase].forEach(g=>g.style.display=inBox?"none":"");
  {const bx=T<b.box0?CHX+700:T<b.box1?lerp(CHX+700,CHX,out((T-b.box0)/(b.box1-b.box0))):CHX; boxG.setAttribute("transform",`translate(${bx},0) rotate(${T>=b.box0&&T<b.box1?Math.sin(T*40)*0.6:0} 0 ${FEET})`);
   boxG.style.display=inBox&&T>=b.box0-0.05?"":"none"}
  CARD_P.forEach((c,k)=>{const dt=T-b.pop; if(dt<0||dt>0.9){ c.setAttribute("opacity",0); return }
    const a=-Math.PI/2+(hash(k+3)-0.5)*2.6, sp=700+hash(k+21)*600; const x=CHX+Math.cos(a)*sp*dt, y=1300+Math.sin(a)*sp*dt+900*dt*dt;
    c.setAttribute("opacity",1-dt/0.9); c.setAttribute("transform",`translate(${x},${y}) rotate(${dt*600*(hash(k)-0.5)})`)});
  crownG.setAttribute("opacity",T>=b.crown?1:0); crownG.setAttribute("transform",`translate(0,${-500-lerp(0,40,out((T-b.crown)/0.25))}) scale(${Math.max(0.01,pop(T,b.crown,0.3))})`);
  const discoOn=T>=b.crown&&T<b.c10; disco.setAttribute("opacity",discoOn?1:0);
  if(discoOn){ BEAMS.forEach((p,k)=>p.setAttribute("transform",`translate(${CHX},${CY0+30}) rotate(${Math.sin(t*3+k*1.3)*38})`)); ball.setAttribute("transform",`translate(${CHX},${CY0+60}) rotate(${t*90})`) }
  LEDS.forEach((l,k)=>l.setAttribute("fill",discoOn?["#FF4081","#40C4FF","#FFEB3B","#69F0AE","#E040FB"][(k+Math.floor(t*8))%5]:massOn?((k+Math.floor(t*6))%2?"#FFE066":"#FFF8E1"):"#FFE066"));
  BTN.forEach((c,k)=>c.setAttribute("r",T>=b.btn&&T<b.btn+0.2&&k===1?9:6));
  // ---- the office kit: tea lock, printer tape, AC off ----
  lockG.setAttribute("opacity",offA?1:0); lockG.setAttribute("transform",offA?`translate(${TEAX},1060) scale(${Math.max(0.01,pop(T,b.x1,0.25))}) translate(${-TEAX},-1060)`:"");
  teaSteam.setAttribute("opacity",offA?0:0.8); teaSteam.setAttribute("transform",`translate(0,${-fract(t*1.2)*14})`);
  tapeG.setAttribute("opacity",offP?1:0); tapeG.setAttribute("transform",`scale(${Math.max(0.01,pop(T,b.x2,0.25))})`); prLed.setAttribute("fill",offP?"#E53935":"#69F0AE");
  acDisp.textContent=offC?"OFF":"24°"; acDisp.setAttribute("fill",offC?"#FF5252":"#69F0AE"); acLed.setAttribute("fill",offC?"#FF5252":"#69F0AE");
  acAir.setAttribute("opacity",offC?Math.max(0,1-(T-b.x3)/0.3)*0.7:0.7); acAir.setAttribute("transform",`translate(0,${fract(t*1.5)*10})`);
  MEMO.forEach((x_,k)=>{const t0=[b.x1,b.x2,b.x3][k]; x_.setAttribute("opacity",T>=t0?1:0)});
  heatWash.setAttribute("opacity",hot*(T<b.lift0+2?0.16:0)*(1+0.15*Math.sin(t*5)));
  // ---- the FAAAH burst behind Ramesh ----
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx-60},${hy}) scale(${0.72*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx-30},${hy-200}) scale(${0.6*k}) rotate(-6)`)}
  // ---- props + effects in the room ----
  {const [hx,hy]=SU.headW(); fileG.setAttribute("opacity",fileOn);
   if(fileOn){ const sw=fanK?Math.sin(t*26)*28:0; let fx_=hx+80*S85, fy_=hy+75;
     if(!fanK){ const k=out((T-b.file)/0.3); fx_=lerp(mx-150,hx+80*S85,k); fy_=lerp(H85-300,hy+60,k) }
     if(fanK) SU.aim("R",fx_-10,fy_+60);
     fileG.setAttribute("transform",`translate(${fx_},${fy_}) rotate(${-15+sw}) scale(${S85})`);
     if(fanK) SU.draw() }
   windG.setAttribute("opacity",fanK&&fileOn?0.8:0); windG.setAttribute("transform",`translate(${hx-150+fract(t*3)*30},${hy-30}) scale(-0.8,0.8)`)}
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  SWD.forEach((d,k)=>{const on=hot>0.5&&T<b.s2+0.6; const who=k%2?RM:SU; const [hx,hy]=who.headW(); const f=fract(t*1.1+hash(k));
    d.setAttribute("opacity",on?1-f:0); d.setAttribute("transform",`translate(${hx+(hash(k+7)-0.5)*120},${hy-40+f*160})`)});
  {const on=T>=b.bell&&T<b.bell+0.7; dingT.setAttribute("opacity",on?1:0); dingT.setAttribute("transform",`translate(${CHX+60},${CY0+240}) scale(${Math.max(0.01,pop(T,b.bell,0.25))}) rotate(-4)`)}
  {const on=massOn&&!still; brrT.setAttribute("opacity",on&&T<b.s6?1:0); brrT.setAttribute("transform",`translate(${CHX+Math.sin(t*60)*4},${CH_HIP-640}) rotate(${Math.sin(t*30)*3})`)}
  FLK.forEach((f,k)=>{const on=T>=b.acOn&&T<b.faaahE&&!still; const u=fract(t*0.9+hash(k)); const vx=CHX+130, vy=CH_HIP-lift-420;
    f.setAttribute("opacity",on?(1-u)*0.95:0); f.setAttribute("transform",`translate(${vx-u*240+Math.sin(u*9+k)*20},${vy+u*120+(hash(k+3)-0.5)*90})`)});
  SPK.forEach((s_,i)=>{const t0=i<5?b.pop:b.crown, on=T>=t0&&T<t0+1.0; const a=i/5*Math.PI*2+(T-t0)*2.5; const cy=i<5?CH_HIP-260:CH_HIP-lift-620;
    s_.setAttribute("opacity",on?1-clamp((T-t0-0.7)/0.3):0); s_.setAttribute("transform",`translate(${CHX+Math.cos(a)*230}, ${cy+Math.sin(a)*180}) scale(${Math.max(0.01,pop(T,t0+i*0.04,0.25))}) rotate(${(T-t0)*120})`)});
  // the reaction in the world: the oil bottle over his moustache, the drop, the gleam
  {const [hx,hy]=MG.headW(); const mox=hx, moy=hy+30*S85; const on=reactOn&&t<b.card0;
   oilG.setAttribute("opacity",on&&t>=b.drip0?1:0);
   if(on){ const k=out((t-b.drip0)/0.25); oilG.setAttribute("transform",`translate(${mox+44},${moy-96}) rotate(${lerp(0,-125,k)}) scale(0.4)`) }
   const dk=(t-b.drip0-0.25)/(b.plop-b.drip0-0.25); dropE.setAttribute("opacity",on&&dk>0&&dk<1?1:0);
   dropE.setAttribute("transform",`translate(${mox+14},${lerp(moy-80,moy-6,clamp(dk)*clamp(dk))}) scale(0.5)`);
   GLM.forEach((g,k)=>{const v=on&&t>=b.gleam+k*0.05; g.setAttribute("opacity",v?1:0); const a=k/5*Math.PI*2+t*2;
     g.setAttribute("transform",`translate(${mox+Math.cos(a)*34},${moy+Math.sin(a)*12}) scale(${Math.max(0.01,pop(t,b.gleam+k*0.05,0.2))*0.32}) rotate(${t*200})`)})}
  {const on=reactOn&&t>=b.plate&&t<b.card0; plateG.setAttribute("opacity",on?1:0); plateG.setAttribute("transform",`translate(540,1390) scale(${Math.max(0.01,lerp(2.6,1.35,out((t-b.plate)/0.1)))}) rotate(-4)`)}
  // the wall clock
  {const mn=clockMin(T,b), tlOn=T>=b.tl0&&T<b.tl1; hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${tlOn?(mn%1)*360*4:Math.floor(T)*6})`);
   ampm.textContent=(Math.floor(mn/60)%24)>=12?"PM":"AM"; clockG.setAttribute("transform",`translate(${CLK_X},${CLK_Y}) scale(${CLK_S*(tlOn?1.06:1)})`)}

  // ---------------- Gopi (narrator badge): comment CTA ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const LEFT=focus(0.76,450,1000,540,1000), MGS=focus(1.45,MG_SP-40,HY+110,540,1000), TWO=focus(1.25,(SUR_X+RAM_X)/2+30,HY+110,540,1000);
  const KIT=focus(0.8,380,900,540,1000), WIDE=focus(0.62,620,1050,540,1000), DESKS=focus(1.05,250,1090,540,1000);
  const CHAIR=focus(0.95,CHX-40,1150,540,1000), SEAT=focus(1.4,CHX-20,CH_HIP-330,540,1000), RAMC=focus(1.5,RAM_X+20,HY+90,540,1000);
  const THRONE=focus(0.85,CHX-120,1000,540,1000), WALK=focus(1.0,(MG_SP+CHX)/2,1150,540,1000);
  const [mhx,mhy]=MG.headW();
  const shots=[
    [0,LEFT],                                                                                // Monday: the memo
    [b.m0+0.4,MGS,0.3],                                                                      // 'the company is in loss...'
    [b.open,focus(1.6+pu(b.open,0.1),MG_SP-30,HY+90,540,1000,-1.5),0.05],                     // STAMP punch-in
    [b.m1+0.1,KIT,0.2],                                                                      // tea / printer / AC: off
    [b.tl0+0.2,DESKS,0.3],                                                                   // the heat montage
    [b.s2,TWO,0.2],                                                                          // Suresh: 'at least a fan!'
    [b.m3,focus(1.1,(SUR_X+MG_SP)/2+60,1100,540,1000),0.2],                                  // 'you have a file!'
    [b.crk,TWO,0.12],                                                                        // crickets: Suresh fans with the file
    [b.fol0-0.1,WIDE,0.2],                                                                   // follow tap
    [b.box0,CHAIR,0.3],                                                                      // the box rolls in, pops: the chair
    [b.r4,RAMC,0.15],                                                                        // 'sir... what is this?'
    [b.m5,SEAT,0.25],                                                                        // 'not an expense... an investment!'
    [b.btn+0.1,CHAIR,0.2],                                                                   // massage + its own AC
    [b.s6,TWO,0.15],                                                                         // 'you said AC off, no?'
    [b.m7,SEAT,0.15],                                                                        // 'off for the office... not for my chair!'
    [b.lift0,THRONE,0.3],                                                                    // the throne rises, crown, disco
    [b.faaah-0.12,focus(1.4,(SUR_X+RAM_X)/2+20,HY+80,540,1000),0.08],                         // FAAAH: Ramesh + Suresh
    [b.r8,focus(1.6,RAM_X+30,HY+80,540,990),0.2],                                            // the punch, to camera
    [b.react,focus(4.2,mhx,mhy+30*S85,540,840),0.01],                                        // the reaction: his moustache
    [b.more-0.05,focus(1.0,CHX-60,1100,540,1000),0.2],                                       // the loop chip over the throne
    [b.c10,focus(1.0,420,1080,540,1000),0.01],                                               // Gopi + comment
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.open,0.25,14); shake(b.x1,0.15,6); shake(b.x2,0.15,6); shake(b.x3,0.2,8); shake(b.pop,0.3,16); shake(b.crown,0.3,14); shake(b.faaah,0.3,14); shake(b.frz,0.12,10); shake(b.plate,0.25,14); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  if(massOn&&t<b.lift0) { sx+=Math.sin(t*80)*2; }
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t>=b.plate&&t<b.card0) a=0.35; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cDemo"); const on=t>=b.open&&t<b.m1+0.3; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.open)/0.12))}) rotate(-4deg)` }}
  // tea / printer / AC: three chips
  {const show_=(id,t0,t1,html)=>{const e=$(id); const on=t>=t0&&t<t1; e.style.opacity=on?1:0; if(on){ if(e.innerHTML!==html) e.innerHTML=html; e.style.transform=`scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${id==="k2"?2:-2}deg)` }};
   show_("k1",b.x1,b.tl0+0.4,'☕ FREE TEA ❌'); show_("k2",b.x2,b.tl0+0.4,'🖨️ PRINTER ❌'); show_("k3",b.x3,b.tl0+0.4,'❄️ AC ❌'); $("k2").className="kc"; $("k3").className="kc co"}
  schip("cHeat",t>=b.th&&t<b.s2+0.1,540,340,b.th,-2,1+0.03*Math.sin(t*12));
  schip("cFile",t>=b.file+0.2&&t<b.fol0,540,340,b.file+0.2,2,1);
  schip("cChair",t>=b.pop+0.1&&t<b.m5,540,340,b.pop+0.1,-3,1+0.03*Math.sin(t*14));
  schip("cInv",t>=b.inv&&t<b.s6,540,340,b.inv,2,1);
  schip("cMass",t>=b.acOn&&t<b.s6,540,450,b.acOn,-2,1);
  schip("cAC",t>=E(7)-0.6&&t<b.lift0+0.1,540,340,E(7)-0.6,-2,1);
  schip("cKing",t>=b.crown&&t<b.faaah,540,340,b.crown,2,1+0.03*Math.sin(t*16));
  schip("cOil",reactOn&&t>=b.oilL&&t<b.card0,540,300,b.oilL,-3,1);
  schip("cMore",reactOn&&t>=b.more&&t<b.card0,540,420,b.more,-2,1+0.03*Math.sin(t*16));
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
  // comment prompt + bubbles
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
   add(b.open,0.1,0.35,"#FFCDD2"); add(b.x3,0.1,0.25,"#B3E5FC"); add(b.pop,0.12,0.45,"#FFE066"); add(b.crown,0.12,0.4,"#FFE082"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.gleam,0.1,0.3,"#FFF8E1"); add(b.plate,0.1,0.35,"#FFFFFF"); add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===8?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
