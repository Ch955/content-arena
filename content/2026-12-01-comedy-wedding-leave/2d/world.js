// Office Politics Ep 7 "పెళ్ళికి లీవ్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 6's world.js).
// ONE set: Ep 4/6's office MEETING ROOM (whiteboard, table, Ramesh's laptop with the Ep 0 'SECONDARY ⭐' sticky), the manager's glass
// cabin + garlanded MANAGER door beyond the wall; the wall clock shows an ordinary 4:10 PM.
// Beats: Ramesh walks up with his sister's wedding card -> 'three days leave' -> DHOOM 'three days?! release week!' -> his phone:
// 'applied three months ago' (ding) -> 'it's only a wedding, postpone it?' (needle-stop, eye twitch) -> Suresh: 'sprint plan?'
// (BOING, the glare, gulp) -> 'leave approved!' (stamp + ta-daa, Ramesh hops; silent follow tap) -> 'but take the laptop, 10 AM
// standup daily' (the laptop toss + thud, '*conditions apply', buzzer) -> 'the muhurtham is at 10:30!' -> 'move it to eleven!'
// (FAAAH) -> Suresh: 'add the groom to the standup?' (rimshot) -> the punch to camera, FREEZE -> 0.3 s silence -> reaction: the
// manager's phone pings the invite 'JOIN ONLINE / lunch: screenshot only', his moustache droops -> ending card -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","@office_bestie 😂","#1E88E5",70,1110],["Divya","మా TL కూడా అంతే 😭","#D81B60",250,1220],["Teja","Laptop @ పెళ్ళి 💻","#2E7D32",110,1330]];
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
// the BIG wall clock (an ordinary afternoon)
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
const RAM_IN=300;                                           // Ramesh's spot in front of the manager (after the walk-in)
const people=el("g",{},W);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
const MG=makeManager(people,true,{});
// FAAAH burst (behind Ramesh's head)
const burst=el("g",{},W), burstT=el("g",{},W);
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
people.parentNode.insertBefore(burst,people);
// the meeting table (in front of everyone): Ramesh's laptop with the Ep 0 'SECONDARY' sticky, Suresh's notepad
const tableG=el("g",{},W);
el("rect",{x:-760,y:TABLE_Y+30,width:1820,height:420,fill:"#6D4C41",stroke:INK,"stroke-width":7},tableG);
el("path",{d:`M-800 ${TABLE_Y+34} L-760 ${TABLE_Y-6} L1060 ${TABLE_Y-6} L1100 ${TABLE_Y+34} Z`,fill:"#A1887F",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},tableG);
el("line",{x1:-760,y1:TABLE_Y+80,x2:1060,y2:TABLE_Y+80,stroke:"#5D4037","stroke-width":6},tableG);
{const lp=el("g",{transform:`translate(${RAM_X-70},${TABLE_Y+6})`},tableG);
 el("path",{d:"M-92 0 L-80 -128 L80 -128 L92 0 Z",fill:"#90A4AE",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},lp);
 el("rect",{x:-104,y:-4,width:208,height:14,rx:5,fill:"#78909C",stroke:INK,"stroke-width":4},lp);
 const sk=el("g",{transform:"translate(-6,-66) rotate(-6)"},lp);
 el("rect",{x:-50,y:-30,width:100,height:60,fill:"#FFF176",stroke:INK,"stroke-width":3},sk);
 txt("SECONDARY",{x:0,y:-2,"font-family":"Anton","font-size":17,"text-anchor":"middle",fill:"#C62828"},sk);
 {const p=[]; for(let k=0;k<10;k++){const r=k%2?4.5:11, a=-Math.PI/2+k*Math.PI/5; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r+17).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFB300",stroke:INK,"stroke-width":1.5},sk)}}
{const np=el("g",{transform:`translate(${SUR_X+60},${TABLE_Y+2})`},tableG); el("path",{d:"M-50 0 L-40 -16 L44 -16 L54 0 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":4},np)}
burstT.parentNode.appendChild(burstT);
// hand props (world space, placed at the hands every frame)
// the wedding card: cream card, maroon + gold border, a ring and 'WEDDING' (no ritual details, no names)
const cardG=el("g",{},W), cardS=el("g",{},cardG);
el("rect",{x:-78,y:-56,width:156,height:112,rx:10,fill:"#FFF3C4",stroke:"#8E1B2E","stroke-width":9},cardS);
el("rect",{x:-62,y:-42,width:124,height:84,rx:6,fill:"none",stroke:"#E0A82E","stroke-width":4,"stroke-dasharray":"8 5"},cardS);
txt("💍",{x:0,y:2,"font-size":44,"text-anchor":"middle"},cardS);
txt("WEDDING",{x:0,y:34,"font-family":"Anton","font-size":20,"letter-spacing":2,"text-anchor":"middle",fill:"#8E1B2E"},cardS);
// the office laptop the manager hands over (closed, plain, no logo)
const lapG=el("g",{},W), lapS=el("g",{},lapG);
el("rect",{x:-110,y:-72,width:220,height:144,rx:14,fill:"#78909C",stroke:INK,"stroke-width":7},lapS);
el("rect",{x:-110,y:52,width:220,height:20,rx:8,fill:"#546E7A",stroke:INK,"stroke-width":5},lapS);
el("circle",{cx:0,cy:-8,r:14,fill:"#B0BEC5",stroke:INK,"stroke-width":3},lapS);
// a phone (Ramesh's leave request in L3; the manager's in the reaction)
const phoneG=el("g",{},W), phoneS=el("g",{},phoneG);
el("rect",{x:-26,y:-48,width:52,height:96,rx:10,fill:"#263238",stroke:INK,"stroke-width":5},phoneS);
const phoneScr=el("rect",{x:-19,y:-38,width:38,height:72,rx:4,fill:"#4FC3F7"},phoneS);
const waves=[0,1,2].map(k=>el("path",{d:`M${40+k*22} -30 Q${58+k*26} 0 ${40+k*22} 30`,stroke:"#FFFFFF","stroke-width":7,fill:"none","stroke-linecap":"round",opacity:0},phoneG));
// sparkles (screen space: the APPROVED stamp)
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
// motion lines for the laptop toss (screen space)
const SPD=[]; for(let k=0;k<6;k++) SPD.push(el("rect",{x:0,y:0,width:160,height:9,rx:4,fill:"#FFFFFF",opacity:0},fx));
const twitchFx=el("g",{opacity:0},W); [0,1,2].forEach(k=>el("path",{d:`M${-28+k*28} -30 L${-34+k*34} -58`,stroke:INK,"stroke-width":6,"stroke-linecap":"round"},twitchFx));
const steamG=el("g",{},W); [0,1].forEach(k=>el("path",{d:`M${-8+k*16} -40 Q${-18+k*16} -60 ${-6+k*16} -78 Q${4+k*16} -96 ${-8+k*16} -112`,stroke:"#FFFFFF","stroke-width":6,fill:"none","stroke-linecap":"round",opacity:.8},steamG));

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
  B.walk0=0.0; B.walk1=1.25; B.titleIn=0.45; B.hookOff=S(1)-0.1;
  B.r0=S(0)-0.05; B.hold=W0(0,1)-0.05;                                     // L1 the ask, the card held out
  B.dhoom=S(1)-0.02; B.rel=W0(1,1)-0.05;                                    // L2 DHOOM + RELEASE WEEK
  B.r2=S(2)-0.05; B.app=W0(2,2)-0.05;                                       // L3 the phone: APPLIED 90 DAYS AGO (ding)
  B.m3=S(3)-0.05; B.post=W0(3,1)-0.05; B.ns=E(3)+0.08; B.twitch=E(3)+0.2; B.twitchE=E(3)+1.15;   // L4 postpone -> needle-stop + twitch
  B.s4=S(4)-0.05; B.boing=E(4)+0.08; B.gulp=E(4)+0.55;                     // L5 Suresh's sprint plan -> BOING, the glare, gulp
  B.m5=S(5)-0.05; B.ok=W0(5,2)-0.05; B.tada=E(5)+0.05;                     // L6 APPROVED stamp + ta-daa, Ramesh celebrates
  B.fol0=E(5)+0.4; B.tFol=E(5)+0.95; B.fol1=E(5)+1.65;                     // silent follow tap
  B.m6=S(6)-0.05; B.toss=W0(6,1)-0.05; B.land=B.toss+0.38; B.stand=W0(6,4)+0.5;   // L7 the laptop toss (thud), 10 AM STANDUP (buzzer)
  B.r7=S(7)-0.05; B.mu=W0(7,1)-0.05;                                        // L8 muhurtham 10:30 (bell)
  B.m8=S(8)-0.05; B.eleven=S(8)+0.8;                                        // L9 'move it to eleven' (the chip flips)
  B.faaah=E(8)+0.12; B.faaahE=B.faaah+1.1;
  B.s9=S(9)-0.05; B.rim=E(9)+0.08;                                          // L10 add the groom -> rimshot
  B.r10=S(10)-0.05; B.knife=W0(10,2)-0.05;                                  // L11 PUNCH
  B.frz=E(10)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.slide=B.sil1+0.55; B.sting=B.sil1+0.75; B.laugh=B.sil1+0.6; B.inv=B.react+0.05; B.food=B.react+0.55; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.card1=S(11)-0.08;
  B.c11=S(11)-0.1; B.tCm=W0(11,1); B.endSting=E(11)-0.3; B.end0=E(11)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for the long lines
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("పెళ్ళి! ","పెళ్ళి!<br>").replace("డేస్?! ","డేస్?!<br>").replace("లీవ్ త్రీ","లీవ్<br>త్రీ").replace("కదా... ","కదా...<br>")
  .replace(/కూడా (?!ఇంతేనా)/,"కూడా<br>").replace("తీసుకెళ్ళు. ","తీసుకెళ్ళు.<br>").replace("అయితే ","అయితే<br>").replace("పంపుతా... ","పంపుతా...<br>")
  .replace("ఇంతేనా? ","ఇంతేనా?<br>");
const handW=(C,side)=>{const k=C.st, h=side==="L"?k.hL:k.hR; return [k.x+h[0]*k.s, k.y-k.hop+h[1]*k.s*(k.squash||1)]};

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c11, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,T):0); C.st.blink=still?0:(((T*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const m=R(MG,"manager",MG_X,H85,S85), r=R(RM,"ramesh",RAM_IN,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85);
  // defaults: the manager holds his tea (mug, right hand), Ramesh holds the card (left hand), Suresh his notepad
  m.item="mug"; m.look=-0.6; m.smile=1; m.brow="n"; MG.aim("R",MG_X+95,H85-95); MG.aim("L",MG_X-62,H85-66);
  r.look=0.6; r.brow="n"; RM.aim("L",RAM_IN-50,H85-120); RM.aim("R",RAM_IN+62,H85-66);
  su.itemL="notepad"; su.look=0.6; su.smile=1; su.brow="u"; SU.aim("L",SUR_X-40,H85-140); SU.aim("R",SUR_X+40,H85-80);
  let cardOn=1, cardAt=null, cardRot=-8, phone=null, lap=null, twK=0, steam=1;

  // ---- intro: Ramesh walks up with the wedding card, all smiles ----
  {const k=clamp((T-b.walk0)/(b.walk1-b.walk0)), st_=Math.sin(k*Math.PI*4);
   r.x=lerp(RAM_X-60,RAM_IN,out(k)); r.walk=k<1?st_*0.5:0; r.hop=k<1?Math.abs(st_)*8:0; r.smile=1; r.brow="u"; r.headRot=3; r.look=0.8;
   RM.aim("L",r.x+40,H85-170); RM.aim("R",r.x+110,H85-170); cardAt=[r.x+80,H85-190]; cardRot=-4;
   m.look=-0.2; m.lookY=-0.2; m.smile=1; MG.aim("R",MG_X+30,H85-330); m.headRot=-3; steam=1}       // sipping, eyes up
  // L1 the ask: card held out with both hands, shy smile
  if(t>=b.r0){ r.look=0.9; r.smile=1; r.brow="u"; r.headRot=4; const hx=RAM_IN+150; RM.aim("L",hx-70,H85-215); RM.aim("R",hx+30,H85-215); cardAt=[hx-20,H85-230]; cardRot=-6;
    m.look=-0.7; m.lookY=0; m.smile=1; MG.aim("R",MG_X+95,H85-130); m.headRot=0 }
  // L2 DHOOM: 'three days?!' -- the manager explodes, tea sloshes; Ramesh jumps
  if(T>=b.dhoom){ m.brow="a"; m.smile=0; m.gasp=1; m.wide=1; m.look=-0.8; m.headRot=-4; m.angry=0.4; MG.aim("R",MG_X+150,H85-250); MG.aim("L",MG_X-170,H85-300); m.spread=1;
    r.gasp=1; r.wide=1; r.sweat=1; r.smile=0; r.brow="u"; r.headRot=0; r.look=0.9; RM.aim("L",RAM_IN-40,H85-150); RM.aim("R",RAM_IN+62,H85-66); cardAt=null;
    su.gasp=1; su.wide=1; su.smile=0 }
  if(t>=b.rel){ m.gasp=0; m.wide=0; m.spread=0; m.brow="a"; MG.aim("L",MG_X-140,H85-430); m.headRot=-6 }         // finger up: RELEASE WEEK
  // L3 the phone: 'applied three months ago!'
  if(t>=b.r2){ r.gasp=0; r.wide=0; r.sweat=0; r.brow="a"; r.headRot=-3; r.look=0.9; RM.aim("R",RAM_IN+130,H85-300); phone={x:0,y:0,who:RM,rot:-8,scr:"#C8E6C9"};
    m.angry=0; m.brow="n"; m.smile=0; m.look=-0.8; MG.aim("L",MG_X-62,H85-66); su.gasp=0; su.wide=0; su.smile=1 }
  // L4 'it's only a wedding... postpone it?' (a casual sip)
  if(t>=b.m3){ phone=null; RM.aim("R",RAM_IN+62,H85-66); r.brow="n"; m.smile=1; m.brow="u"; m.look=-0.7; m.headRot=-4; MG.aim("R",MG_X+30,H85-320); steam=1;
    if(t>=b.post){ MG.aim("R",MG_X+95,H85-120); MG.aim("L",MG_X-150,H85-230); m.spread=1; m.headRot=-6 } }
  if(t>=b.ns&&t<b.s4){ twK=1; r.twitch=1; r.blank=1; r.brow="a"; r.look=0; r.squash=1-0.01*Math.sin(t*50); r.headRot=Math.sin(t*40)*1.5; m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  // L5 Suresh: 'put the wedding in your sprint plan too?' -> BOING, the manager's glare, Suresh gulps
  if(t>=b.s4){ r.twitch=0; r.blank=0; r.look=-0.9; r.brow="u"; su.smile=0; su.brow="u"; su.look=0.9; su.headRot=6; SU.aim("L",SUR_X+10,H85-215); su.sweat=1; m.spread=0; MG.aim("L",MG_X-62,H85-66); m.look=-0.9 }
  if(t>=b.boing&&t<b.m5){ m.smile=0; m.brow="a"; m.angry=0.55; m.look=-1; m.headRot=-5; su.gasp=1; su.wide=1; su.sweat=1; su.squash=1-0.04*clamp((t-b.gulp)/0.15)*(t<b.gulp+0.4?1:0);
    if(t>=b.gulp){ su.gasp=0; su.shut=1; su.nod=6 } r.look=-0.6 }
  // L6 'okay okay... leave approved!' -> Ramesh celebrates (card up high)
  if(t>=b.m5){ m.angry=0; m.smile=1; m.brow="u"; m.headRot=-3; m.look=-0.7; m.shut=t<W0(5,1)?1:0; MG.aim("L",MG_X-130,H85-200); m.spread=1;
    su.gasp=0; su.wide=0; su.sweat=0; su.shut=0; su.smile=1; su.brow="u"; SU.aim("L",SUR_X-40,H85-140); su.look=0.6; r.look=0.9; r.brow="u"; r.smile=1 }
  if(t>=b.ok&&t<b.m6){ const k=t-b.ok; r.laugh=1; r.smile=1; r.brow="u"; r.hop=Math.abs(Math.sin(k*9))*22*Math.exp(-k*0.8); RM.aim("L",RAM_IN-70,H85-430+Math.sin(k*12)*20); RM.aim("R",RAM_IN+90,H85-380);
    cardAt=null; m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  // L7 'but... take the laptop. 10 AM standup every day!' (the toss)
  if(t>=b.m6){ r.laugh=0; r.hop=0; r.smile=1; r.brow="u"; RM.aim("L",RAM_IN-50,H85-120); m.smile=1; m.smirk=0; m.brow="u"; m.look=-0.7; m.headRot=-3;
    MG.aim("L",MG_X-150,H85-170) }
  if(t>=b.toss){ const k=clamp((t-b.toss)/(b.land-b.toss)); const [lx,ly]=[lerp(MG_X-170,RAM_IN+40,k),lerp(H85-190,H85-150,k)-Math.sin(k*Math.PI)*170];
    lap={x:lx,y:ly,rot:lerp(-25,0,out(k))+(k<1?Math.sin(k*Math.PI)*-30:0),s:0.75};
    if(k>=1){ lap={x:RAM_IN+20,y:H85-145,rot:-3,s:0.75}; RM.aim("L",RAM_IN-55,H85-150); RM.aim("R",RAM_IN+95,H85-150); r.smile=0; r.gasp=t<b.land+0.25?1:0; r.squash=1-0.03*Math.exp(-(t-b.land)*12); cardAt=[RAM_IN-70,H85-160]; cardRot=-14 }
    MG.aim("L",lerp(MG_X-150,MG_X-62,clamp((t-b.toss-0.2)/0.3)),lerp(H85-170,H85-66,clamp((t-b.toss-0.2)/0.3))) }
  if(t>=b.stand&&t<b.r7){ r.sad=1; r.brow="w"; r.smile=0; r.look=0.8; r.headRot=-4; m.smirk=1; m.smile=0 }
  // L8 'sir! the muhurtham is at 10:30!' (panic, clutching the laptop)
  if(t>=b.r7){ r.wide=1; r.sweat=1; r.brow="u"; r.sad=0; r.look=0.9; r.headRot=Math.sin(t*14)*2; m.smirk=0; m.smile=1 }
  // L9 'then tell them to move it to eleven!' (calm, practical: a little shrug)
  if(t>=b.m8){ r.wide=1; m.smile=1; m.brow="u"; m.look=-0.7; m.headRot=-4; MG.aim("L",MG_X-120,H85-180); m.spread=1 }
  if(T>=b.faaah-0.12&&t<b.s9){ r.gasp=1; r.wide=1; r.wild=1; r.brow="u"; r.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.12)/0.25)*Math.PI*0.5);
    const [hx,hy]=RM.headW(); RM.aim("L",hx-60*S85,hy+60*S85); RM.aim("R",hx+60*S85,hy+60*S85); lap={x:RAM_IN+20,y:H85-60,rot:8,s:0.75}; cardAt=[RAM_IN-120,H85-40]; cardRot=-30;
    m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  // L10 Suresh: 'shall I add the groom to the standup?' (eager) -> rimshot
  if(t>=b.s9){ su.smile=1; su.brow="u"; su.look=0.9; su.headRot=4; bobble(su,t,0.5); SU.aim("R",SUR_X+60,H85-150+Math.sin(t*30)*6);
    r.gasp=0; r.wide=0; r.wild=0; r.look=-0.9; r.brow="n"; r.blank=1; RM.aim("L",RAM_IN-55,H85-150); RM.aim("R",RAM_IN+95,H85-150); lap={x:RAM_IN+20,y:H85-145,rot:-3,s:0.75}; cardAt=[RAM_IN-70,H85-160]; cardRot=-14;
    m.smile=1; m.look=-0.9; m.brow="u"; m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  if(t>=b.rim&&t<b.r10){ r.blank=0; r.smirk=0; r.sad=1; r.shut=1; r.brow="w"; m.smile=1; m.smirk=1; m.look=-0.95; su.nod=0; su.headRot=0; su.laugh=1; su.shut=1 }
  // L11 PUNCH: Ramesh to the camera, the card up by his face, the laptop under his arm
  if(t>=b.r10){ r.shut=0; r.sad=0; r.blank=0; r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.brow="q"; r.headRot=-3; su.laugh=0; su.shut=0; su.smile=0; su.look=0.6;
    RM.aim("L",RAM_IN-110,H85-330); cardAt=[RAM_IN-120,H85-350]; cardRot=-10; RM.aim("R",RAM_IN+95,H85-130); lap={x:RAM_IN+105,y:H85-120,rot:80,s:0.6};
    m.smile=1; m.smirk=0; m.brow="n"; m.look=-0.8; m.spread=0; MG.aim("L",MG_X-62,H85-66);
    if(t>=b.knife){ r.smirk=1; r.brow="q"; m.smile=0; m.gasp=1; m.brow="u" } }
  if(reactOn){ // the reaction: the manager's phone pings: the wedding invite, JOIN ONLINE, lunch = screenshot only; moustache droops
    const rk=t-b.react;
    m.gasp=0; m.wide=1; m.smile=0; m.brow="u"; m.look=-0.5; m.lookY=0.7; MG.aim("L",MG_X-125,H85-225); phone={x:0,y:0,who:MG,rot:6,scr:"#FFF59D",side:"L"};
    m.moDroop=clamp((rk-0.6)/0.4); m.sweat=1; if(t>=b.food){ m.gasp=1 }
    r.smirk=1; r.brow="q"; r.look=0.7; su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8) }
  if(t>=b.c11){ m.moDroop=1; m.wide=0; m.gasp=0; r.smile=1; su.laugh=0; su.shut=0; su.smile=1; phone=null }
  [SU,RM,MG].forEach(c=>c.draw());
  // props
  cardG.style.display=cardOn?"":"none";
  {const at=cardAt||handW(RM,"L"); cardG.setAttribute("transform",`translate(${at[0]},${at[1]}) rotate(${cardRot}) scale(${S85})`)}
  phoneG.style.display=phone?"":"none";
  if(phone){ const [px,py]=handW(phone.who,phone.side||"R"); phoneG.setAttribute("transform",`translate(${px},${py-20}) rotate(${phone.rot}) scale(.9)`); phoneScr.setAttribute("fill",phone.scr);
    waves.forEach((w,k)=>w.setAttribute("opacity",phone.who===MG&&t<b.inv+0.8?clamp(Math.sin((t-b.inv)*14-k)*1.2):0)) }
  lapG.style.display=lap?"":"none"; if(lap) lapG.setAttribute("transform",`translate(${lap.x},${lap.y}) rotate(${lap.rot}) scale(${lap.s})`);
  {const [hx,hy]=handW(MG,"R"); steamG.style.display=MG.st.item==="mug"&&steam?"":"none"; steamG.setAttribute("transform",`translate(${hx-2},${hy-20}) scale(.8)`);
   steamG.style.opacity=0.5+0.3*Math.sin(t*3)}
  {const [hx,hy]=RM.headW(); twitchFx.setAttribute("opacity",twK&&((t*12)%1)<0.6?1:0); twitchFx.setAttribute("transform",`translate(${hx+40*S85},${hy-60*S85}) scale(${S85})`)}
  // the FAAAH burst behind Ramesh's head
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx},${hy}) scale(${0.8*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx+10},${hy-170*RM.st.s}) scale(${0.62*k}) rotate(-6)`)}
  // the wall clock: an ordinary afternoon (4:10 PM), the second hand ticking
  {const mn=4*60+10+Math.floor(T)/60; hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${Math.floor(T)*6})`); clkRing.setAttribute("opacity",0)}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c11&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c11)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const HY=H85-392*S85;
  const WIDE=focus(0.95,300,1080,540,1040);
  const TWO=focus(1.12,(RAM_IN+MG_X)/2,1060,540,1030);
  const shots=[
    [0,focus(0.95,330,1080,540,1040)],                                                     // the walk-in with the card
    [b.r0,focus(1.3,RAM_IN+120,HY+70,540,980),0.3],                                        // the ask (Ramesh + the card)
    [b.dhoom,focus(1.6+pu(b.dhoom,0.14),MG_X,HY+40,540,920,-2),0.05],                      // DHOOM punch-in: 'three days?!'
    [b.rel,focus(1.3,MG_X-30,HY+60,540,980),0.2],                                          // RELEASE WEEK
    [b.r2,focus(1.45,RAM_IN+40,HY+60,540,980),0.2],                                        // the phone: applied 3 months ago
    [b.m3,focus(1.35,MG_X,HY+50,540,980),0.2],                                             // 'postpone it?'
    [b.ns,focus(2.4,RAM_IN,HY+10,540,930),0.06],                                           // crash zoom: the eye twitch
    [b.s4,focus(1.4,SUR_X+40,HY+60,540,980),0.2],                                          // Suresh's sprint plan
    [b.boing,focus(0.95,300,1080,540,1040),0.08],                                          // BOING: the glare (everyone)
    [b.m5,focus(1.3,MG_X-20,HY+60,540,990),0.2],                                           // 'leave approved!'
    [b.ok,TWO,0.25],                                                                       // Ramesh celebrates
    [b.m6,TWO,0.2],                                                                        // the laptop toss
    [b.stand,focus(1.4,RAM_IN+20,HY+80,540,990),0.2],                                      // 10 AM STANDUP (buzzer)
    [b.r7,focus(1.5,RAM_IN+20,HY+60,540,980),0.15],                                        // 'the muhurtham is at 10:30!'
    [b.m8,focus(1.35,MG_X,HY+50,540,980),0.2],                                             // 'move it to eleven'
    [b.faaah-0.1,focus(2.3,RAM_IN,HY+30,540,930),0.08],                                    // crash zoom: Ramesh's FAAAH
    [b.faaahE,WIDE,0.25],
    [b.s9,focus(1.4,SUR_X+40,HY+60,540,980),0.2],                                          // add the groom?
    [b.rim,WIDE,0.12],                                                                     // the rimshot: everyone
    [b.r10,focus(1.5,RAM_IN-30,HY+40,540,980),0.2],                                        // the punch, to camera
    [b.react,focus(1.6,MG_X-20,HY+40,540,1180),0.01],                                      // the reaction: the phone invite
    [b.c11,focus(1.0,300,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q; sy+=Math.cos(t*77)*q}};
  shake(b.dhoom,0.45,22); shake(b.faaah,0.3,12); shake(b.land,0.2,10); shake(b.ok,0.2,12); shake(b.frz,0.12,10); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  const scr=(wx,wy)=>{const r_=(cm.r||0)*Math.PI/180, dx=(wx-cm.fx)*cm.z, dy=(wy-cm.fy)*cm.z; return [540+dx*Math.cos(r_)-dy*Math.sin(r_)+sx, 1000+dx*Math.sin(r_)+dy*Math.cos(r_)+sy]};
  // motion lines behind the flying laptop
  {const on=t>=b.toss&&t<b.land; const [lx,ly]=lap?scr(lap.x,lap.y):[0,0]; SPD.forEach((s_,k)=>{s_.setAttribute("opacity",on?0.6:0); s_.setAttribute("x",lx+60+k*12); s_.setAttribute("y",ly-60+k*24)})}
  // sparkles round the APPROVED stamp (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.ok&&t<b.ok+1.0; const a=i/8*Math.PI*2+(t-b.ok)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.ok-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*330},${400+Math.sin(a)*120}) scale(${Math.max(0.01,pop(t,b.ok+i*0.04,0.25))*0.9}) rotate(${(t-b.ok)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c11&&t<b.end0) a=0.5*clamp((t-b.c11)/0.25); if(reactOn&&t<b.card0) a=0.25; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  schip("cRel",t>=b.rel&&t<b.r2,540,330,b.rel,-3);
  schip("cApp",t>=b.app&&t<b.ns,540,330,b.app,2);
  {const e=$("cOk"); const on=t>=b.ok&&t<b.r7; e.style.opacity=on?1:0; e.innerHTML=t<b.land?"✅ LEAVE APPROVED":"✅ LEAVE APPROVED<sup>*</sup>";
   if(on){ e.style.left="540px"; e.style.top="340px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.ok)/0.12))}) rotate(-4deg)` }}
  schip("cCond",t>=b.land&&t<b.r7,560,470,b.land,3);
  schip("cStd",t>=b.stand&&t<b.r7,540,580,b.stand,-2);
  {const fl=t>=b.eleven, fk=t>=b.eleven-0.1&&t<b.eleven+0.1?Math.abs(Math.cos((t-b.eleven+0.1)/0.2*Math.PI)):1;
   const e=$("cMu"); e.innerHTML=fl?'💍 <span class="te">ముహూర్తం</span> <s>10:30</s> 11:00?! 🤯':'💍 <span class="te">ముహూర్తం</span> 10:30 ⏰'; e.className="chip"+(fl?" hrs":"");
   schip("cMu",t>=b.mu&&t<b.faaah-0.05,540,340,b.mu,-2,1,fk)}
  // the invite on the manager's phone (reaction)
  {const on=reactOn&&t<b.card0; const e=$("inv"); e.style.opacity=on?clamp((t-b.inv)/0.1):0; e.style.transform=`scale(${Math.max(0.01,back((t-b.inv)/0.3))}) rotate(-1.5deg)`;
   $("invF").style.opacity=t>=b.food?1:0; $("invF").style.transform=`scale(${Math.max(0.01,pop(t,b.food,0.3))})`}
  show("frz",frozen,1,"");
  // the ending card: two stamps
  {const ec=$("endT"); ec.style.opacity=card?clamp(Math.min((t-b.card0)/0.12,(b.card1-t)/0.12)):0;
   [["st1",b.stamp1,-3],["st2",b.stamp2,2]].forEach(([id,t0,rot])=>{const e=$(id); const on=t>=t0; e.style.opacity=on?1:0;
     e.style.transform=`scale(${lerp(2.4,1,out((t-t0)/0.1))*(1+0.02*Math.sin((t-t0)*6))}) rotate(${rot}deg)`})}
  // follow tap (silent): after the approval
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
   add(b.dhoom,0.12,0.5,"#FF5A3C"); add(b.ok,0.1,0.35,"#C8E6C9"); add(b.land,0.08,0.2,"#FFFFFF"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===10?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
