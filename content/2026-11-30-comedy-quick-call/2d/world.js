// Office Politics Ep 6 "6:59 PM క్విక్ కాల్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 4's world.js).
// ONE set: the office MEETING ROOM (Ep 4's: whiteboard, table, Ramesh's laptop with the Ep 0 'SECONDARY ⭐' sticky, the manager's
// mug), the manager's glass cabin + garlanded MANAGER door beyond the wall (where he pops out from). A big wall clock runs the time.
// Beats: 6:59 PM, Ramesh tiptoes out with his bag + helmet -> the manager pops in: DHOOM 'రమేష్!' -> 'just five minutes' ->
// the promise (ding, a '⏱ 5 MIN' chip) -> silent follow tap + TIME-LAPSE (clock whirrs 7:00 -> 8:15, the room goes dark) ->
// 'one more small point' -> Suresh's whisper + Amma's 10th missed call (phone buzz) -> 'two hours!' (the chip flips to 2 HRS) ->
// 'commitment' (needle-stop, Ramesh's eye twitch) -> 9:00 DONG -> 'still in office?' -> 'work-life balance!' (DHAN-DHAN + FAAAH)
// -> Suresh's bank-balance line (rimshot) -> the punch to camera, FREEZE -> 0.3 s silence -> reaction: the manager checks his
// watch, a CALENDAR flips, his moustache droops -> ending card (2 stamps) -> Gopi: tag a colleague -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","@office_bestie 😂","#1E88E5",70,1110],["Divya","మా TL కూడా అంతే 😭","#D81B60",250,1220],["Teja","5 min = 2 hrs ⏰","#2E7D32",110,1330]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85);
const SUR_X=-170, RAM_X=110, MG_X=720, MG_P=330;          // meeting room
const RC_X=1640, MC_X=2030;                                // cabin: Ramesh beside the desk, the manager behind it
const BS=0.72, BH=1640-448*BS;                             // back-row colleagues (further back, smaller)
const TABLE_Y=1330;
{const f=el("filter",{id:"bgBlur",x:"-30%",y:"-30%",width:"160%",height:"160%"},defs); el("feGaussianBlur",{stdDeviation:6},f)}

// ===== MEETING ROOM (x -900..1100) =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#EAF3F8"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#B7C6D3"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#CDD7E0"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#BCC8D3","stroke-width":4},W);
// a tall window strip on the left (daylight) + a potted plant
el("rect",{x:-860,y:380,width:300,height:620,rx:10,fill:"#BFE3F5",stroke:"#56616C","stroke-width":12},W);
el("line",{x1:-710,y1:380,x2:-710,y2:1000,stroke:"#56616C","stroke-width":8},W);
[[-830,420,-760,980],[-680,420,-610,980]].forEach(([x1,y1,x2,y2])=>el("polygon",{points:`${x1},${y1} ${x1+26},${y1} ${x2+26},${y2} ${x2},${y2}`,fill:"#FFFFFF",opacity:.4},W));
// the whiteboard: a plain rising arrow, bars, no text, no logos
const WB=el("g",{transform:"translate(560,520)"},W);
el("rect",{x:0,y:0,width:440,height:340,rx:12,fill:"#FFFFFF",stroke:"#78909C","stroke-width":12},WB);
el("rect",{x:40,y:340,width:360,height:14,rx:6,fill:"#90A4AE",stroke:INK,"stroke-width":3},WB);
[[70,250,50],[150,215,85],[230,170,130],[310,110,190]].forEach(([x,y,h])=>el("rect",{x,y,width:54,height:h,rx:4,fill:"#90CAF9",stroke:INK,"stroke-width":3},WB));
el("polyline",{points:"60,280 150,220 230,240 330,110 380,70",fill:"none",stroke:"#2E7D32","stroke-width":12,"stroke-linecap":"round","stroke-linejoin":"round"},WB);
el("path",{d:"M352 60 L398 56 L384 100 Z",fill:"#2E7D32",stroke:"#2E7D32","stroke-width":6,"stroke-linejoin":"round"},WB);
// the BIG wall clock (runs the story's time: 6:59 PM -> 9:00 PM)
const CLK_X=250, CLK_Y=640, CLK_S=0.95;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);
const clkRing=el("circle",{r:150,fill:"none",stroke:"#FFE066","stroke-width":14,opacity:0},clockG);
// the wall between the meeting room and the cabin
el("rect",{x:1100,y:-900,width:130,height:2300,fill:"#B7C6D3",stroke:INK,"stroke-width":6},W);

// ===== THE MANAGER'S GLASS CABIN (x 1230..2450) =====
el("rect",{x:1230,y:300,width:1220,height:1080,fill:"#D3E9F2",stroke:"#56616C","stroke-width":14},W);
for(let y=330;y<640;y+=34) el("line",{x1:1560,y1:y,x2:2430,y2:y,stroke:"#B0C8D4","stroke-width":10},W);           // blinds (upper half)
[[1700,320,1640,1370],[1950,320,1890,1370],[2250,320,2190,1370]].forEach(([x1,y1,x2,y2])=>el("polygon",{points:`${x1},${y1} ${x1+30},${y1} ${x2+30},${y2} ${x2},${y2}`,fill:"#FFFFFF",opacity:.35},W));
// faint cubicles seen through the glass
for(let x=1600;x<2420;x+=200){ el("rect",{x:x,y:1040,width:110,height:76,rx:6,fill:"#90A4AE",opacity:.45},W) }
el("rect",{x:1560,y:1120,width:870,height:260,fill:"#9FB4C7",opacity:.45},W);
// the door (MANAGER plate, readable) + Ep 1's red garland
const doorP=el("g",{transform:"translate(1260,0)"},W);
el("rect",{x:0,y:430,width:270,height:950,fill:"#C3E2EE",stroke:"#56616C","stroke-width":12},doorP);
el("rect",{x:0,y:640,width:270,height:40,fill:"#FFFFFF",opacity:.6},doorP);
el("rect",{x:226,y:860,width:14,height:110,rx:5,fill:"#90A4AE",stroke:INK,"stroke-width":3},doorP);
el("rect",{x:40,y:500,width:190,height:62,rx:8,fill:"#FFFDF5",stroke:"#3F5A86","stroke-width":5},doorP);
txt("MANAGER",{x:135,y:545,"font-family":"Anton","font-size":38,"letter-spacing":2,"text-anchor":"middle",fill:"#3F5A86"},doorP);
{const gg=el("g",{transform:"translate(135,930) scale(.82)"},doorP); garlandShape(gg)}
el("rect",{x:30,y:700,width:24,height:520,fill:"#FFFFFF",opacity:.5},doorP);
// the manager's big chair behind the desk (Ep 2 look)

// ---------- people ----------
const people=el("g",{},W);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{backpack:"#23262B"});      // bag on his back (ready to leave)
const MG=makeManager(people,true,{});
// FAAAH burst (behind Ramesh's head in the cabin)
const burst=el("g",{},W), burstT=el("g",{},W);
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
people.parentNode.insertBefore(burst,people);
// the meeting table (in front of everyone in the meeting room): laptop with the SECONDARY sticky, the mug, a notepad
const tableG=el("g",{},W);
el("rect",{x:-760,y:TABLE_Y+30,width:1820,height:420,fill:"#6D4C41",stroke:INK,"stroke-width":7},tableG);
el("path",{d:`M-800 ${TABLE_Y+34} L-760 ${TABLE_Y-6} L1060 ${TABLE_Y-6} L1100 ${TABLE_Y+34} Z`,fill:"#A1887F",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},tableG);
el("line",{x1:-760,y1:TABLE_Y+80,x2:1060,y2:TABLE_Y+80,stroke:"#5D4037","stroke-width":6},tableG);
{const lp=el("g",{transform:`translate(${RAM_X-70},${TABLE_Y+6})`},tableG);              // Ramesh's laptop (lid back to us)
 el("path",{d:"M-92 0 L-80 -128 L80 -128 L92 0 Z",fill:"#90A4AE",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},lp);
 el("rect",{x:-104,y:-4,width:208,height:14,rx:5,fill:"#78909C",stroke:INK,"stroke-width":4},lp);
 const sk=el("g",{transform:"translate(-6,-66) rotate(-6)"},lp);
 el("rect",{x:-50,y:-30,width:100,height:60,fill:"#FFF176",stroke:INK,"stroke-width":3},sk);
 txt("SECONDARY",{x:0,y:-2,"font-family":"Anton","font-size":17,"text-anchor":"middle",fill:"#C62828"},sk);
 {const p=[]; for(let k=0;k<10;k++){const r=k%2?4.5:11, a=-Math.PI/2+k*Math.PI/5; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r+17).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFB300",stroke:INK,"stroke-width":1.5},sk)}}
{const m=el("g",{transform:`translate(${MG_X+140},${TABLE_Y-36}) scale(1.1)`},tableG); mugShape(m)}    // the manager's mug, set down on the table
{const np=el("g",{transform:`translate(${SUR_X+60},${TABLE_Y+2})`},tableG); el("path",{d:"M-50 0 L-40 -16 L44 -16 L54 0 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":4},np)}
burstT.parentNode.appendChild(burstT);
// the manager's phone (world space, in his right hand)
const phoneG=el("g",{},W), phoneS=el("g",{},phoneG);
el("rect",{x:-26,y:-48,width:52,height:96,rx:10,fill:"#263238",stroke:INK,"stroke-width":5},phoneS);
const phoneScr=el("rect",{x:-19,y:-38,width:38,height:72,rx:4,fill:"#4FC3F7"},phoneS);
const waves=[0,1,2].map(k=>el("path",{d:`M${40+k*22} -30 Q${58+k*26} 0 ${40+k*22} 30`,stroke:"#FFFFFF","stroke-width":7,fill:"none","stroke-linecap":"round",opacity:0},phoneG));
// sparkles (screen space: BONUS, the stamps)
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
// whoosh speed lines (screen space)
const SPD=[]; for(let k=0;k<14;k++) SPD.push(el("rect",{x:0,y:0,width:520,height:10,rx:5,fill:"#FFFFFF",opacity:0},fx));
// the calendar (reaction shot: its pages flip) + the watch glint (world space, set per frame)
const calG=el("g",{},W);
{el("rect",{x:-110,y:-120,width:220,height:230,rx:18,fill:"#FFFDF5",stroke:INK,"stroke-width":8},calG);
 el("rect",{x:-110,y:-120,width:220,height:64,rx:18,fill:"#E53935",stroke:INK,"stroke-width":8},calG);
 [-60,60].forEach(x=>el("rect",{x:x-9,y:-142,width:18,height:44,rx:8,fill:"#90A4AE",stroke:INK,"stroke-width":4},calG))}
const calDay=txt("1",{x:0,y:70,"font-family":"Anton","font-size":130,"text-anchor":"middle",fill:INK},calG);
const calLbl=txt("DAY",{x:0,y:-74,"font-family":"Anton","font-size":40,"letter-spacing":3,"text-anchor":"middle",fill:"#FFFFFF"},calG);
const calPage=el("rect",{x:-110,y:-56,width:220,height:166,fill:"#FFF8E1",stroke:INK,"stroke-width":5,opacity:0},calG);
const twitchFx=el("g",{opacity:0},W); [0,1,2].forEach(k=>el("path",{d:`M${-28+k*28} -30 L${-34+k*34} -58`,stroke:INK,"stroke-width":6,"stroke-linecap":"round"},twitchFx));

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
const RAM_OUT=430, MG_IN=850;
let B=null;
function beats(){ if(B) return B; B={};
  const P=TL.punch;
  B.tip0=0.0; B.tip1=1.3; B.titleIn=0.45; B.hookOff=S(1)-0.1;
  B.enter=S(0)-0.3; B.dhoom=S(0)-0.02; B.where=W0(0,1)-0.05; B.sweet=W0(0,2)-0.05;
  B.r1=S(1)-0.05; B.squint=W0(1,2)-0.05;
  B.m2=S(2)-0.05; B.prom=W0(2,0)+0.05; B.c5=W0(2,2)-0.05;
  B.fol0=E(2)+0.1; B.tFol=E(2)+0.65; B.fol1=E(2)+1.35;
  B.tl0=E(2)+0.3; B.tl1=S(3)-0.2;                                           // TIME-LAPSE 7:00 -> 8:15
  B.m3=S(3)-0.05;
  B.buzz=S(4)-0.5; B.s4=S(4)-0.05; B.callOff=E(4)+0.35;
  B.r5=S(5)-0.05; B.flip=W0(5,2)-0.08;
  B.m6=S(6)-0.05; B.finger=W0(6,2)-0.05; B.ns=E(6)+0.08; B.twitch=E(6)+0.2; B.twitchE=E(6)+1.0;
  B.nine=S(7)-0.62;                                                         // the clock hits 9:00: DONG
  B.m7=S(7)-0.05; B.watch=S(7)+0.02; B.still=W0(7,2)-0.05;
  B.m8=S(8)-0.05; B.spread=W0(8,1)-0.05;
  B.faaah=E(8)+0.12; B.faaahE=B.faaah+1.1;
  B.s9=S(9)-0.05; B.sad9=W0(9,1)-0.05; B.rim=E(9)+0.08;
  B.r10=S(10)-0.05; B.knife=W0(10,3)-0.05;
  // the punch block (series rule)
  B.frz=E(10)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.slide=B.sil1; B.sting=B.sil1+0.2; B.laugh=B.sil1+0.5; B.cal=B.react+0.4; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.card1=S(11)-0.08;
  // Gopi + end card
  B.c11=S(11)-0.1; B.tCm=W0(11,4); B.endSting=E(11)-0.3; B.end0=E(11)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for the long lines
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("ఎక్కడికి? ","ఎక్కడికి?<br>").replace("అంటే... ","అంటే...<br>").replace("కాల్! ఇది","కాల్!<br>ఇది")
  .replace("అన్నారు... ","అన్నారు...<br>").replace("అయిందా? ","అయిందా?<br>").replace("హోమ్! ","హోమ్!<br>").replace("సార్? ","సార్?<br>")
  .replace("మినిట్స్‌కి... ","మినిట్స్‌కి...<br>").replace("భయపడే ","భయపడే<br>").replace("Quick call","Quick&nbsp;call");
// the story's clock: minutes after 6 PM
function clockMin(t,b){ if(t<b.tl0) return 59+Math.min(0.9,t/1.6);
  if(t<b.tl1) return lerp(60,135,ease((t-b.tl0)/(b.tl1-b.tl0)));
  if(t<b.nine) return lerp(135,179.6,(t-b.tl1)/(b.nine-b.tl1));
  return 180+Math.min(4,(t-b.nine)*0.08)}

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c11, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,t):0); C.st.blink=still?0:(((T*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const m=R(MG,"manager",MG_X,H85,S85), r=R(RM,"ramesh",RAM_X,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85);
  const late=clamp((t-b.tl0)/(b.tl1-b.tl0));                                  // how late it is (0 = 6:59, 1 = 8:15+)
  // defaults
  m.look=-0.4; m.smile=1; m.brow="n";
  r.pack=1; r.itemL="helmet"; r.look=0.5; r.brow="n"; RM.aim("R",RAM_X+40,H85-60);
  su.itemL="notepad"; su.look=0.6; su.smile=1; su.brow="u"; SU.aim("L",SUR_X-40,H85-140); SU.aim("R",SUR_X+40,H85-80);
  [MG,RM,SU].forEach(c=>c.g.removeAttribute("filter"));
  let phone=null, calK=0, twK=0;

  // ---- intro: Ramesh tiptoes out at 6:59 ----
  {const k=clamp((T-b.tip0)/(b.tip1-b.tip0)), st_=Math.sin(k*Math.PI*3);
   r.x=lerp(RAM_X,RAM_OUT,ease(k)); r.walk=k<1?st_*0.5:0; r.hop=k<1?Math.abs(st_)*10:0; r.rot=k<1?st_*1.5:0;
   r.look=0.9; r.smile=1; r.smirk=1; r.brow="u"; r.headRot=3; RM.aim("R",r.x+30,H85-250); r.shut=0;          // sneaky: finger to his lips
   su.smile=0; su.look=0.7; su.brow="u"; su.gasp=0}
  // the manager pops in from his cabin
  if(T<b.enter) m.vis=0; else { const k=clamp((T-b.enter)/0.28); m.x=lerp(1220,MG_IN,out(k)); m.rot=k<1?-6:0; }
  if(T>=b.dhoom){ m.brow="a"; m.smile=0; m.look=-0.8; m.hR=[150,-260]; m.headRot=-3;                        // 'రమేష్!' pointing
    r.gasp=1; r.wide=1; r.sweat=1; r.smile=0; r.smirk=0; r.brow="u"; r.walk=0; r.hop=0; r.rot=0; r.look=0.9; r.headRot=0; RM.aim("R",r.x+80,H85-330);
    su.gasp=1; su.wide=1 }
  if(t>=b.where){ m.hR=[70,-120]; m.brow="q"; m.smirk=1 }
  if(t>=b.sweet){ m.brow="u"; m.smile=1; m.smirk=0; m.headRot=-5; m.hR=[110,-200]; m.hL=[-70,-90]; MG.aim("R",MG_IN+60,H85-340) }   // 'జస్ట్ ఫైవ్ మినిట్స్' (holding up five fingers)
  // L2 nervous -> suspicious squint
  if(t>=b.r1){ r.gasp=0; r.wide=0; r.sweat=1; r.smile=1; r.brow="u"; RM.aim("R",r.x+40,H85-60); m.smile=1; m.brow="u"; m.hR=[70,-80]; m.headRot=0 }
  if(t>=b.squint){ r.smile=0; r.smirk=1; r.brow="a"; r.headRot=-4; r.look=0.9 }
  // L3: the promise, hand on heart (+ ding, the 5 MIN chip)
  if(t>=b.m2&&t<b.tl0){ m.smile=1; m.brow="u"; m.headRot=-4; MG.aim("R",MG_IN-25,H85-190); m.hL=[-160,-150]; m.spread=1; m.look=-0.6;
    r.smirk=0; r.smile=0; r.brow="n"; r.sweat=0 }
  // TIME-LAPSE: Ramesh trudges back, the manager drifts to the whiteboard, the room goes dark
  if(t>=b.tl0){ const k=clamp((t-b.tl0)/(b.tl1-b.tl0)), st_=Math.sin(k*Math.PI*5);
    r.x=lerp(RAM_OUT,RAM_X,ease(k)); r.walk=k<1?st_*0.4:0; r.hop=k<1?Math.abs(st_)*4:0; r.sad=1; r.brow="w"; r.look=0.6; r.smile=0; r.sweat=0;
    m.x=lerp(MG_IN,MG_X,ease(k)); m.walk=k<1?st_*0.5:0; m.smile=1; m.brow="u"; m.look=-0.5; m.hR=[110,-160+Math.sin(t*9)*40];   // still talking
    r.panda=0.75*k; r.wild=0.6*k; su.smile=0; su.brow="w"; su.sad=1; su.panda=0.5*k;
    if(k>0.3&&k<0.75){ su.gasp=1; su.shut=1 }                                                             // Suresh yawns
  }
  // L4: 'one more small point' (droning at the whiteboard)
  if(t>=b.m3){ m.x=MG_X; m.smile=1; m.smirk=0; m.brow="n"; m.look=0.4; m.lookY=-0.3; MG.aim("R",MG_X+150,H85-470+Math.sin(t*3)*15); m.headRot=3+Math.sin(t*2)*2;
    m.shut=((t*0.5)%2)<0.5?1:0; r.x=RAM_X; r.sad=1; r.brow="w"; r.look=0.7; r.lookY=0.2; r.headRot=-6; r.squash=0.985 }
  // L5: Suresh's whisper + Amma's 10th missed call
  if(t>=b.buzz&&t<b.callOff){ phone={x:SUR_X+105,y:H85-250+Math.sin(t*60)*3,rot:-15+Math.sin(t*70)*6,scr:1}; SU.aim("R",phone.x-6,phone.y+30);
    su.itemL=""; SU.aim("L",SUR_X+20,H85-300); su.look=0.9; su.brow="u"; su.sad=0; su.gasp=0; su.shut=0; su.wide=1; su.headRot=6;
    r.look=-0.9; r.headRot=4; r.wide=1; r.brow="u"; r.sad=0 }
  // L6: 'five minutes... two hours!'
  if(t>=b.r5){ r.look=0.8; r.lookY=0; r.headRot=0; r.wide=0; r.sad=0; r.angry=0.35; r.brow="a"; RM.aim("R",RAM_X+130,H85-300+Math.sin(t*8)*10);
    su.wide=0; su.brow="w"; su.sad=1; su.look=0.8; m.shut=0; m.look=-0.6; m.lookY=0; m.brow="u" }
  // L7: 'it's not the time... commitment!' (finger up), needle-stop, Ramesh's eye twitch
  if(t>=b.m6){ m.smile=1; m.smirk=1; m.brow="q"; m.look=-0.7; MG.aim("R",MG_X+40,H85-430); m.headRot=-4; r.angry=0; r.brow="n"; RM.aim("R",RAM_X+40,H85-60) }
  if(t>=b.finger){ MG.aim("R",MG_X+50,H85-560); m.headRot=-8; m.smile=1; m.smirk=0; m.brow="u" }
  if(t>=b.twitch&&t<b.m7){ twK=1; r.twitch=1; r.blank=1; r.brow="a"; r.look=0; r.squash=1-0.01*Math.sin(t*50); r.headRot=Math.sin(t*40)*1.5 }
  // 9:00 DONG -> L8 'still in office?' (glancing at his watch)
  if(t>=b.m7){ r.twitch=0; r.blank=1; r.brow="n"; r.look=0.7; m.smirk=0; m.brow="u"; m.headRot=0;
    const [hx,hy]=MG.headW(); MG.aim("L",hx-30,hy+110); m.look=-0.3; m.lookY=0.8; m.smile=0;
    if(t>=W0(7,1)){ m.gasp=1; m.wide=1; m.lookY=0 } if(t>=b.still){ m.gasp=0; m.wide=0; m.smile=1; m.look=-0.7; m.hL=[-70,-80]; MG.aim("R",MG_X-80,H85-260) } }
  // L9: 'go home! work-life balance!' (arms wide, a caring smile)
  if(t>=b.m8){ m.smile=1; m.brow="u"; m.look=-0.6; m.headRot=-5; MG.aim("R",MG_X-150,H85-300); m.hL=[-70,-80];
    if(t>=b.spread){ m.spread=1; m.hR=[175,-230]; m.hL=[-175,-230]; m.headRot=-3+Math.sin(t*2.5)*2 } }
  if(T>=b.faaah-0.12&&t<b.s9){ r.blank=0; r.gasp=1; r.wide=1; r.brow="u"; r.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.12)/0.25)*Math.PI*0.5);
    const [hx,hy]=RM.headW(); RM.aim("L",hx-60*S85,hy+60*S85); RM.aim("R",hx+60*S85,hy+60*S85); r.itemL="" }      // hands to his cheeks
  // L10: Suresh's bank balance (nervous laugh -> sad)
  if(t>=b.s9){ su.itemL="notepad"; SU.aim("L",SUR_X-40,H85-140); su.wide=0; su.laugh=t<b.sad9?1:0; su.shut=t<b.sad9?1:0; su.sad=t>=b.sad9?1:0; su.brow=t<b.sad9?"u":"w"; su.look=0.9;
    if(t<b.sad9) bobble(su,t,0.6); r.gasp=0; r.wide=0; r.look=-0.8; r.brow="n"; m.spread=0; m.hR=[70,-80]; m.hL=[-70,-80]; m.smile=1; m.look=-0.9; m.brow="u" }
  if(t>=b.rim&&t<b.r10){ r.smirk=1; r.laugh=1; r.shut=1; m.smile=0; m.brow="a"; m.look=-0.9; su.sad=1; su.brow="w" }
  // L11 PUNCH: Ramesh to the camera
  if(t>=b.r10){ r.laugh=0; r.shut=0; r.look=0; r.lookY=0; r.smirk=0; r.smile=0; r.brow="q"; r.headRot=-3; RM.aim("R",RAM_X+60,H85-250); r.itemL="helmet";
    m.smile=1; m.brow="n"; m.look=-0.8; su.sad=0; su.brow="u"; su.look=0.6; su.smile=0;
    if(t>=b.knife){ r.smirk=1; r.brow="q"; m.smile=0; m.gasp=1; m.brow="u" } }
  if(reactOn){ // the reaction: the manager checks his watch, the calendar flips, the moustache droops; Suresh giggles
    const rk=t-b.react; const [hx,hy]=MG.headW();
    m.gasp=0; m.wide=1; m.smile=0; m.brow="u"; m.look=-0.2; m.lookY=0.8; MG.aim("L",hx-30,hy+110); m.moDroop=clamp((rk-0.6)/0.4); m.sweat=1;
    if(t>=b.cal){ calK=1; MG.aim("R",hx+120*S85,hy-30*S85); m.lookY=-0.2; m.look=0.5; m.gasp=1 }
    r.smirk=1; r.brow="q"; r.look=0.7; su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t<b.cal+0.1) MG.g.removeAttribute("filter") }
  if(t>=b.c11){ m.moDroop=1; m.wide=0; m.gasp=0; r.smile=1; su.laugh=0; su.shut=0; su.smile=1 }
  [SU,RM,MG].forEach(c=>c.draw());
  // props: Suresh's buzzing phone, the calendar, the twitch lines
  phoneG.style.display=phone?"":"none";
  if(phone){ phoneG.setAttribute("transform",`translate(${phone.x},${phone.y}) rotate(${phone.rot}) scale(.9)`); phoneScr.setAttribute("fill",((t*6)%1)<0.5?"#F8BBD0":"#FFFFFF");
    waves.forEach((w,k)=>w.setAttribute("opacity",clamp(Math.sin(t*14-k)*1.2))) }
  {const [hx,hy]=MG.headW(); calG.style.display=calK?"":"none";
   if(calK){ const ck=t-b.cal; calG.setAttribute("transform",`translate(${hx+150*S85},${hy-60*S85}) scale(${0.8*Math.max(0.01,back(ck/0.25))}) rotate(${-6+Math.sin(t*5)*3})`);
     const day=Math.min(30,1+Math.floor(ck*22)); calDay.textContent=String(day); calPage.setAttribute("opacity",((ck*22)%1)<0.18&&day<30?1:0) }}
  {const [hx,hy]=RM.headW(); twitchFx.setAttribute("opacity",twK&&((t*12)%1)<0.6?1:0); twitchFx.setAttribute("transform",`translate(${hx+40*S85},${hy-60*S85}) scale(${S85})`)}
  // the FAAAH burst behind Ramesh's head
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx},${hy}) scale(${0.8*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx+10},${hy-170*RM.st.s}) scale(${0.62*k}) rotate(-6)`)}
  // the wall clock
  {const mn=clockMin(t,b), hA=((6+mn/60)%12)*30, mA=(mn%60)*6, tl=t>=b.tl0&&t<b.tl1;
   hHour.setAttribute("transform",`rotate(${hA})`); hMin.setAttribute("transform",`rotate(${mA})`); hSec.setAttribute("transform",`rotate(${tl?t*2000:Math.floor(T)*6})`);
   const dk=t>=b.nine?Math.max(0,1-(t-b.nine)/0.6):0; clkRing.setAttribute("opacity",dk); clockG.setAttribute("transform",`translate(${CLK_X},${CLK_Y}) scale(${CLK_S*(1+0.08*dk*Math.abs(Math.sin((t-b.nine)*18)))}) rotate(${dk*Math.sin((t-b.nine)*30)*4})`);
   const h=6+Math.floor(mn/60)%12||12, mm=Math.floor(mn%60); $("clkT").textContent=`${h}:${String(mm).padStart(2,"0")}`;
   const on=t>=b.hookOff&&t<b.card0; const ck=$("clk"); ck.style.opacity=on?1:0; ck.style.transform=`scale(${Math.max(0.01,pop(t,b.hookOff,0.3))*(tl?1+0.05*Math.sin(t*30):1)*(1+0.25*dk)})`;
   ck.style.background=late>0.5?"#7B1E2B":"#10141E"}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c11&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c11)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const HY=H85-392*S85;
  const WIDE=focus(0.95,290,1080,540,1040);
  const shots=[
    [0,WIDE],                                                                              // 6:59: the tiptoe
    [b.enter,focus(1.0,560,1060,540,1040),0.15],                                           // the manager pops in
    [b.dhoom,focus(1.55+pu(b.dhoom,0.14),MG_IN,HY+40,540,920,-2),0.05],                    // DHOOM punch-in on 'రమేష్!'
    [b.where,focus(1.05,(RAM_OUT+MG_IN)/2,1040,540,1000),0.25],                            // two-shot
    [b.r1,focus(1.45,RAM_OUT,HY+50,540,960),0.2],                                          // Ramesh: 'really five?'
    [b.m2,focus(1.35,MG_IN,HY+40,540,960),0.2],                                            // the promise
    [b.tl0,focus(0.82,300,1100,540,1060),0.3],                                             // TIME-LAPSE (wide)
    [b.m3,focus(1.2,MG_X-40,1020,540,1000),0.25],                                          // one more small point
    [b.buzz,focus(1.3,(SUR_X+RAM_X)/2,1010,540,1000),0.2],                                 // Suresh + Ramesh
    [b.r5,focus(1.45,RAM_X,HY+50,540,960),0.2],                                            // two hours!
    [b.m6,focus(1.4,MG_X,HY+40,540,960),0.2],                                              // commitment
    [b.ns,focus(2.4,RAM_X,HY+10,540,930),0.06],                                            // crash zoom: the eye twitch
    [b.nine,focus(1.7,CLK_X,CLK_Y,540,760),0.15],                                          // 9:00 DONG
    [b.m7,focus(1.3,MG_X,1010,540,990),0.2],                                               // still in office?
    [b.spread,focus(1.05,(RAM_X+MG_X)/2,1060,540,1020),0.3],                               // work-life balance!
    [b.faaah-0.1,focus(2.3,RAM_X,HY+30,540,930),0.08],                                     // crash zoom: Ramesh's FAAAH
    [b.faaahE,WIDE,0.25],
    [b.s9,focus(1.4,SUR_X,HY+50,540,960),0.2],                                             // bank balance
    [b.rim,focus(1.0,290,1080,540,1040),0.12],                                             // the rimshot: everyone
    [b.r10,focus(1.5,RAM_X,HY+40,540,950),0.2],                                            // the punch, to camera
    [b.react,focus(1.9,MG_X+40,HY+20,540,900),0.01],                                       // the reaction: watch + calendar
    [b.c11,focus(1.0,290,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q; sy+=Math.cos(t*77)*q}};
  shake(b.dhoom,0.45,22); shake(b.faaah,0.3,12); shake(b.nine,0.25,10); shake(b.frz,0.12,10); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  const scr=(wx,wy)=>{const r_=(cm.r||0)*Math.PI/180, dx=(wx-cm.fx)*cm.z, dy=(wy-cm.fy)*cm.z; return [540+dx*Math.cos(r_)-dy*Math.sin(r_)+sx, 1000+dx*Math.sin(r_)+dy*Math.cos(r_)+sy]};
  // speed lines through the time-lapse
  SPD.forEach((s_,k)=>{const on=t>=b.tl0&&t<b.tl1; const f=fract((t-b.tl0)*1.2+hash(k)); s_.setAttribute("opacity",on?0.45*Math.sin(f*Math.PI):0);
    s_.setAttribute("x",1100-f*1700-hash(k)*500); s_.setAttribute("y",200+k*120+hash(k+3)*60); s_.setAttribute("width",300+hash(k+1)*500)});
  // sparkles round the promise
  {const [hx,hy]=scr(...MG.headW()); SPK.forEach((s_,i)=>{const on=t>=b.prom&&t<b.prom+1.0; const a=i/8*Math.PI*2+(t-b.prom)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.prom-0.7)/0.3):0); s_.setAttribute("transform",`translate(${hx+Math.cos(a)*190},${hy+80+Math.sin(a)*150}) scale(${Math.max(0.01,pop(t,b.prom+i*0.04,0.25))*0.9}) rotate(${(t-b.prom)*120})`)})}

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#0D1430"; if(t<b.card0) a=0.24*late;
   if(t>=b.c11&&t<b.end0){ a=0.5*clamp((t-b.c11)/0.25); col="#10141E" } dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1+0.06*Math.exp(-Math.max(0,t-b.dhoom)*8)*(t>b.dhoom?1:0)})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  // the 5 MIN chip (top right), flips to 2 HRS on 'టూ అవర్స్'
  {const fl=t>=b.flip, fk=t>=b.flip-0.1&&t<b.flip+0.1?Math.abs(Math.cos((t-b.flip+0.1)/0.2*Math.PI)):1;
   const e=$("c5"); e.textContent=fl?"⏱ 2 HRS 😩":"⏱ 5 MIN 🤞"; e.className="chip"+(fl?" hrs":"");
   schip("c5",(t>=b.c5&&t<b.tl0+0.3)||(t>=b.r5&&t<b.m7),820,650,t<b.tl0+0.3?b.c5:b.r5,3,1,fk)}
  // Amma's call card (Suresh's phone)
  {const on=t>=b.buzz&&t<b.callOff; const e=$("call"); e.style.opacity=on?clamp(Math.min((t-b.buzz)/0.15,(b.callOff-t)/0.2)):0;
   e.style.transform=`scale(${Math.max(0.01,back((t-b.buzz)/0.3))}) translateX(${Math.sin(t*70)*4}px)`}
  show("frz",frozen,1,"");
  // the ending card: two stamps
  {const ec=$("endT"); ec.style.opacity=card?clamp(Math.min((t-b.card0)/0.12,(b.card1-t)/0.12)):0;
   [["st1",b.stamp1,-3],["st2",b.stamp2,2]].forEach(([id,t0,rot])=>{const e=$(id); const on=t>=t0; e.style.opacity=on?1:0;
     e.style.transform=`scale(${lerp(2.4,1,out((t-t0)/0.1))*(1+0.02*Math.sin((t-t0)*6))}) rotate(${rot}deg)`})}
  // follow tap (silent): pops in after the promise, tapped as the time-lapse starts
  const fA=b.fol0, fB=b.fol1; const fOn=t>fA&&t<fB; const fol=$("fol"); fol.style.opacity=fOn?clamp(Math.min((t-fA)/0.15,(fB-t)/0.1)):0;
  fol.style.transform=`scale(${Math.max(0.01,back((t-fA)/0.3))*(Math.abs(t-b.tFol)<0.1?0.9:1)})`;
  const bF=$("bF"); bF.textContent=t<b.tFol?"+ FOLLOW":"FOLLOWING ✓"; bF.className="btn"+(t<b.tFol?"":" done");
  {const FX=455, FY=1335; const hand=$("tapHand"); const hk=ease((t-fA-0.05)/Math.max(0.3,b.tFol-fA-0.1)); const dip=Math.max(0,1-Math.abs(t-b.tFol)/0.1);
   hand.style.opacity=fOn?clamp(Math.min((t-fA-0.05)/0.12,(fB-t)/0.1)):0; hand.style.transform=`translate(${lerp(1000,FX,hk)-50}px,${lerp(1560,FY,hk)+dip*12}px) rotate(${-8+dip*6}deg)`;
   const rg_=$("ring"), rk=(t-b.tFol)/0.4; rg_.style.opacity=fOn&&rk>0&&rk<1?1-rk:0; rg_.style.left=FX+"px"; rg_.style.top=FY+"px"; rg_.style.transform=`scale(${1+rk*6})`}
  // tag prompt + comment bubbles
  show("cq",t>b.c11+0.1&&t<b.end0,pop(t,b.c11+0.1,0.35)*(1+0.03*Math.sin(t*10)),`rotate(-1.5deg)`);
  CB.forEach((_,i)=>{const e=$("cb"+i), t0=b.tCm+0.05+i*0.11; const v=t>t0&&t<b.end0; e.style.opacity=v?1:0; e.style.transform=`translateY(${-(t-t0)*14}px) scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${(i%2?3:-3)}deg)`});
  // end card
  {const ec=$("endc"), eOn=t>b.end0; ec.style.opacity=eOn?clamp((t-b.end0)/0.12):0;
   $("eF").textContent=t<b.tEF?"FOLLOW @_REELRASAM":"FOLLOWING ✓  @_REELRASAM"; $("eF").style.transform=`scale(${Math.abs(t-b.tEF)<0.1?0.92:1})`; $("eF").style.background=t<b.tEF?"":"#6D6875";
   const eh=$("eHand"), ek=ease((t-b.end0)/Math.max(0.2,b.tEF-b.end0-0.05)), edip=Math.max(0,1-Math.abs(t-b.tEF)/0.1);
   eh.style.opacity=eOn&&t<b.tEF+0.25?clamp((b.tEF+0.25-t)/0.1):0; eh.style.transform=`translate(${lerp(1030,980,ek)-50}px,${lerp(1300,735,ek)+edip*12}px) scale(${1-0.1*edip}) rotate(-8deg)`}
  // flashes
  {const fl=(t0,d,a_)=>t>t0&&t<t0+d?a_*(1-(t-t0)/d):0; let a=0,col="#FFFFFF";
   const add=(t0,d,a_,c)=>{const v=fl(t0,d,a_); if(v>a){a=v;col=c}};
   add(b.dhoom,0.12,0.5,"#FF5A3C"); add(b.prom,0.1,0.3,"#FFF59D"); add(b.nine,0.12,0.35,"#FFE066"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===10?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
