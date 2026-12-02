// Office Politics Ep 9 "టీమ్ లంచ్ బిల్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 8's world.js).
// ONE set: Ep 4/6/7/8's office MEETING ROOM (whiteboard, table), the manager's glass cabin + garlanded MANAGER door beyond the
// wall; the wall clock shows lunch time, 1:15 PM. (Ramesh's laptop is off the table: it's lunch.)
// Beats: Suresh hurries in with the delivery bag and THUDs it on the table -> 'team lunch today... no tension about the bill!'
// (ta-daa, cheers) -> 'special biryani... chicken 65... double ka meetha!' (three ka-chings, the dishes jump onto the table) ->
// Ramesh: 'month-end... one curd rice is enough' (ding) -> Suresh: 'the bill... two thousand four hundred!' (the bill unrolls) ->
// 'simple! team lunch... EQUAL SPLIT!' (STAMP, needle-stop, eye twitch) -> DHOOM 'equal?! I ate an ₹80 curd rice!' (buzzer) ->
// 'no I in team... nor in the bill!' (crickets; silent follow tap) -> 'and a family pack parcel for home... that too: split!'
// (the bag drops in, THWUMP; flip -> FAAAH) -> Suresh: 'I've paid by UPI! Ramesh, you owe me a thousand!' (rimshot) -> the punch
// to camera, FREEZE -> 0.3 s silence -> reaction: three portions jump out of the family pack (Ramesh, Suresh, the manager), the
// 'FAMILY PACK ÷ 3' card, the moustache droops -> ending card -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","Equal split 😭 @lunch_buddy","#1E88E5",40,1285],["Divya","నేను కూడా curd rice 🙋‍♀️","#D81B60",590,1285],["Teja","మా TL కూడా అంతే 😂","#2E7D32",260,1378]];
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
burstT.parentNode.appendChild(burstT);
// ---- Ep 9 props (world space; plain shapes, no labels or logos except our own 'FAMILY PACK' text) ----
const TOP=TABLE_Y+16;                                      // props stand on the table top
const BAG_X=20, CURD_X=375, FAM_X=470;                     // the delivery bag (Suresh's), Ramesh's curd rice, the family pack
const DISH=[["handi",585],["c65",750],["meetha",665]];     // the manager's feast (biryani pot, chicken 65, double ka meetha), in the order he names them
const PORT=[[250,"R"],[-110,"S"],[520,"M"]];               // the family pack's three portions (reaction): Ramesh, Suresh, the manager
function deliveryBag(p){   // a plain insulated delivery bag (teal, no logo)
  el("path",{d:"M-34 -118 Q-34 -150 0 -150 Q34 -150 34 -118",fill:"none",stroke:INK,"stroke-width":8},p);
  el("rect",{x:-74,y:-122,width:148,height:122,rx:12,fill:"#26A69A",stroke:INK,"stroke-width":6},p);
  el("rect",{x:-74,y:-122,width:148,height:26,rx:10,fill:"#1E8E83",stroke:INK,"stroke-width":5},p);
  el("rect",{x:-56,y:-70,width:112,height:8,rx:4,fill:"#FFFFFF",opacity:.45},p)}
function handi(p){         // the biryani pot: a clay handi with a rice dome and a leg piece
  el("path",{d:"M-66 0 Q-82 -46 -54 -74 L54 -74 Q82 -46 66 0 Z",fill:"#A0522D",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  el("rect",{x:-60,y:-88,width:120,height:18,rx:8,fill:"#8B4513",stroke:INK,"stroke-width":5},p);
  el("path",{d:"M-54 -88 Q0 -146 54 -88 Z",fill:"#F6C25B",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  [[-26,-102],[4,-114],[26,-98],[-6,-96],[14,-106]].forEach(([x,y])=>el("circle",{cx:x,cy:y,r:5,fill:"#E07B22"},p));
  el("path",{d:"M8 -116 q22 -30 44 -16 q-6 20 -34 24 z",fill:"#B5651D",stroke:INK,"stroke-width":4,"stroke-linejoin":"round"},p);
  el("rect",{x:-40,y:-52,width:80,height:9,rx:4,fill:"#C0703F",opacity:.8},p)}
function c65(p){           // chicken 65: an open takeaway box, red-orange pieces, a green chilli
  el("path",{d:"M-52 0 L-60 -62 L60 -62 L52 0 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  [[-32,-72],[-8,-82],[18,-76],[38,-68],[-42,-64],[6,-68]].forEach(([x,y])=>el("circle",{cx:x,cy:y,r:13,fill:"#D84315",stroke:INK,"stroke-width":3},p));
  el("rect",{x:-60,y:-62,width:120,height:14,fill:"#E53935",stroke:INK,"stroke-width":4},p);
  el("path",{d:"M-18 -88 q14 -22 34 -14",fill:"none",stroke:"#43A047","stroke-width":7,"stroke-linecap":"round"},p)}
function meetha(p){        // double ka meetha: a cup of brown bread pudding + a cherry
  el("path",{d:"M-36 0 L-44 -46 L44 -46 L36 0 Z",fill:"#FFFFFF",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  el("path",{d:"M-44 -46 Q0 -76 44 -46 Z",fill:"#A0522D",stroke:INK,"stroke-width":4,"stroke-linejoin":"round"},p);
  el("rect",{x:-26,y:-64,width:24,height:15,rx:3,fill:"#C77B3A",stroke:INK,"stroke-width":3},p);
  el("circle",{cx:10,cy:-70,r:8,fill:"#E53935",stroke:INK,"stroke-width":3},p)}
function curdCup(p){       // curd rice: one small white cup
  el("path",{d:"M-30 0 L-36 -40 L36 -40 L30 0 Z",fill:"#ECEFF1",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  el("path",{d:"M-36 -40 Q0 -64 36 -40 Z",fill:"#FFFFFF",stroke:INK,"stroke-width":4,"stroke-linejoin":"round"},p);
  el("circle",{cx:10,cy:-50,r:5,fill:"#43A047"},p); el("circle",{cx:-8,cy:-46,r:3,fill:"#212121"},p)}
function famPack(p){       // the FAMILY PACK: a big brown paper carry bag with handles
  el("path",{d:"M-40 -168 Q-40 -214 0 -214 Q40 -214 40 -168",fill:"none",stroke:INK,"stroke-width":8},p);
  el("path",{d:"M-90 0 L-100 -170 L100 -170 L90 0 Z",fill:"#C8A27A",stroke:INK,"stroke-width":6,"stroke-linejoin":"round"},p);
  el("rect",{x:-80,y:-132,width:160,height:50,rx:8,fill:"#FFFDF5",stroke:INK,"stroke-width":4},p);
  txt("FAMILY PACK",{x:0,y:-96,"font-family":"Anton","font-size":29,"letter-spacing":1,"text-anchor":"middle",fill:"#BF360C"},p);
  txt("🏠",{x:0,y:-26,"font-size":44,"text-anchor":"middle"},p)}
function portion(p){       // a third of the family pack: a small foil box with fried chicken
  el("path",{d:"M-42 0 L-48 -40 L48 -40 L42 0 Z",fill:"#CFD8DC",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},p);
  [[-20,-50],[4,-56],[26,-48]].forEach(([x,y])=>el("circle",{cx:x,cy:y,r:12,fill:"#E07B22",stroke:INK,"stroke-width":3},p));
  el("rect",{x:-48,y:-40,width:96,height:10,fill:"#B0BEC5",stroke:INK,"stroke-width":3},p)}
const propG=el("g",{},W);
const mk=(f)=>{const g=el("g",{},propG), s=el("g",{},g); f(s); return g};
const bagG=mk(deliveryBag), famG=mk(famPack), curdG=mk(curdCup);
const dishG=DISH.map(([k])=>mk({handi,meetha,c65}[k]));
const portG=PORT.map(()=>mk(portion));
// the long bill (Suresh's hands) + Suresh's phone: drawn in front of everyone
const billG=el("g",{},W), billP=el("path",{fill:"#FFFFFF",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},billG), billL=el("g",{},billG);
for(let k=0;k<16;k++) el("rect",{x:-26,y:22+k*22,width:k%4===3?30:52,height:6,rx:3,fill:"#B0BEC5"},billL);
const phoneG=el("g",{},W);
el("rect",{x:-26,y:-46,width:52,height:92,rx:10,fill:"#263238",stroke:INK,"stroke-width":5},phoneG);
el("rect",{x:-19,y:-36,width:38,height:66,rx:5,fill:"#43A047"},phoneG);
txt("✓",{x:0,y:8,"font-family":"Anton","font-size":40,"text-anchor":"middle",fill:"#FFFFFF"},phoneG);
// sparkles (screen space: TEAM LUNCH)
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
// chop marks for the reaction (screen space)
const SPD=[]; for(let k=0;k<6;k++) SPD.push(el("rect",{x:0,y:0,width:160,height:9,rx:4,fill:"#FFFFFF",opacity:0},fx));
const twitchFx=el("g",{opacity:0},W); [0,1,2].forEach(k=>el("path",{d:`M${-28+k*28} -30 L${-34+k*34} -58`,stroke:INK,"stroke-width":6,"stroke-linecap":"round"},twitchFx));
// crickets (the awkward silence after 'no I in team')
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);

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
  B.walk0=0.0; B.walk1=0.85; B.drop=0.98; B.titleIn=0.45; B.hookOff=W0(0,2)-0.15;
  B.m0=S(0)-0.05; B.lunch=W0(0,2)-0.05;                                    // L1 'team lunch... no tension about the bill' (ta-daa, cheers)
  B.m1=S(1)-0.05; B.kc1=W1(1,0)-0.35; B.kc2=W1(1,1)-0.3; B.kc3=W1(1,3)-0.15; // L2 the feast: three ka-chings, the dishes jump out of the bag
  B.r2=S(2)-0.05; B.curd=W0(2,2)-0.05;                                      // L3 'month-end... one curd rice is enough' (ding)
  B.s3=S(3)-0.05; B.unroll=W0(3,1)-0.05; B.unrollE=W0(3,2)+0.7; B.bill=W0(3,2)-0.05;   // L4 the bill unrolls -> BILL ₹2,400
  B.m4=S(4)-0.05; B.mee=W0(4,3)-0.05; B.ns=E(4)+0.08; B.twitch=E(4)+0.2;   // L5 EQUAL SPLIT stamp -> needle-stop + eye twitch
  B.dhoom=S(5)-0.02; B.ate=W1(5,2)-0.45;                                    // L6 DHOOM 'equal?!' -> '₹80 -> ₹800' (buzzer)
  B.m6=S(6)-0.05; B.noI=W0(6,2)-0.05; B.crk=E(6)+0.08;                      // L7 'no I in team... nor in the bill' -> crickets + blank stare
  B.fol0=E(6)+0.7; B.tFol=E(6)+1.2; B.fol1=E(6)+1.8;                        // silent follow tap
  B.m7=S(7)-0.05; B.fam=W0(7,2)-0.1; B.famLand=B.fam+0.3; B.flip=W1(7,4)-0.4;  // L8 the FAMILY PACK drops in -> 'that too: split!'
  B.faaah=E(7)+0.12; B.faaahE=B.faaah+1.1;
  B.s8=S(8)-0.05; B.upi=W1(8,1)-0.3; B.owe=W0(8,3)+0.1; B.rim=E(8)+0.08;  // L9 Suresh: 'I've paid by UPI! Ramesh, you owe me a thousand' -> rimshot
  B.r9=S(9)-0.05; B.knife=W0(9,3)-0.05;                                     // L10 PUNCH
  B.frz=E(9)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.pull=B.react+0.05; B.chop=[B.react+0.3,B.react+0.55,B.react+0.8]; B.inv=B.react+0.25; B.troms=B.react+0.95; B.food=B.react+1.05;
  B.laugh=B.react+0.85; B.sting=B.react+1.1; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.card1=S(10)-0.08;
  B.c10=S(10)-0.1; B.tCm=W0(10,2); B.endSting=E(10)-0.3; B.end0=E(10)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("లంచ్... ","లంచ్...<br>").replace("బిర్యానీ... ","బిర్యానీ...<br>").replace("ఫైవ్... ","ఫైవ్...<br>").replace("నెలాఖరు! ","నెలాఖరు!<br>")
  .replace("వచ్చింది! ","వచ్చింది!<br>").replace("కదా... ","కదా...<br>").replace("ఆ?! ","ఆ?!<br>").replace("తిన్నది ","తిన్నది<br>")
  .replace("ఉండదు... ","ఉండదు...<br>").replace("అండ్... ","అండ్...<br>").replace("చేశా... ","చేశా...<br>").replace("చేసేశా! ","చేసేశా!<br>")
  .replace("సరే సార్... ","సరే సార్...<br>").replace("కూడా... ","కూడా...<br>").replace("కడతారు? ","కడతారు?<br>");
const handW=(C,side)=>{const k=C.st, h=side==="L"?k.hL:k.hR; return [k.x+h[0]*k.s, k.y-k.hop+h[1]*k.s*(k.squash||1)]};
const arc=(a,b_,k,h=140)=>[lerp(a[0],b_[0],ease(k)), lerp(a[1],b_[1],ease(k))-Math.sin(clamp(k)*Math.PI)*h];

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,T):0); C.st.blink=still?0:(((T*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const m=R(MG,"manager",MG_X,H85,S85), r=R(RM,"ramesh",RAM_IN,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85);
  // defaults: the manager's hands on the table edge, smiling; Ramesh's hands down; Suresh's hands down
  m.look=-0.6; m.smile=1; m.brow="n"; MG.aim("R",MG_X+62,H85-66); MG.aim("L",MG_X-62,H85-66);
  r.look=0.6; r.brow="n"; RM.aim("L",RAM_IN-62,H85-66); RM.aim("R",RAM_IN+62,H85-66);
  su.look=0.6; su.smile=1; su.brow="u"; SU.aim("L",SUR_X-62,H85-66); SU.aim("R",SUR_X+62,H85-66);
  let bag=[BAG_X,TOP], bagOn=1, billLen=0, billOn=0, billAt=null, phone=0, famK=0, famS=1, crk=0, twK=0;

  // ---- intro: Suresh hurries in with the delivery bag and THUDs it on the table; the manager rubs his hands ----
  {const k=clamp((T-b.walk0)/(b.walk1-b.walk0)), st_=Math.sin(k*Math.PI*4);
   su.x=lerp(SUR_X-330,SUR_X,out(k)); su.walk=k<1?st_*0.5:0; su.hop=k<1?Math.abs(st_)*6:0; su.smile=1; su.brow="u"; su.look=0.8; su.sweat=k<1?0.5:0;
   const carry=[su.x+150,H85-60], dk=clamp((T-b.walk1)/(b.drop-b.walk1));
   bag=[lerp(carry[0],BAG_X,out(dk)),lerp(carry[1],TOP,dk*dk)];
   if(T<b.drop+0.1){ SU.aim("L",bag[0]-34,bag[1]-150); SU.aim("R",bag[0]+34,bag[1]-150) }
   const rub=Math.sin(T*22)*14; m.smile=1; m.brow="u"; m.look=-0.9; m.lookY=0.3; MG.aim("L",MG_X-24+rub,H85-170); MG.aim("R",MG_X+24-rub,H85-170);
   r.look=-0.7; r.smile=1}
  if(T>=b.drop&&T<b.m0){ bag[1]=TOP; su.squash=1-0.03*Math.exp(-(T-b.drop)*12) }
  // L1 'team! today, team lunch... no tension about the bill!' -- arms wide; Ramesh + Suresh cheer
  if(t>=b.m0){ m.look=-0.7; m.lookY=0; m.smile=1; m.brow="u"; m.headRot=-3; m.spread=1; MG.aim("L",MG_X-200,H85-290); MG.aim("R",MG_X+170,H85-250);
    r.look=0.9; r.smile=1; r.brow="u"; su.look=0.9; su.smile=1 }
  if(t>=b.lunch&&t<b.m1+0.3){ const k=t-b.lunch; r.laugh=1; r.hop=Math.abs(Math.sin(k*9))*16*Math.exp(-k*1.2); r.headRot=4; RM.aim("L",RAM_IN-60,H85-250); RM.aim("R",RAM_IN+70,H85-260);
    su.laugh=1; su.hop=Math.abs(Math.sin(k*9+1))*14*Math.exp(-k*1.2); SU.aim("L",SUR_X-70,H85-260); SU.aim("R",SUR_X+60,H85-250) }
  // L2 'special biryani... chicken 65... double ka meetha!' -- counting on his fingers; the dishes jump out of the bag
  if(t>=b.m1){ m.spread=0; m.smile=1; m.brow="u"; m.look=-0.5; m.lookY=0.6; m.headRot=-2; MG.aim("R",MG_X+62,H85-66);
    const n=(t>=b.kc1)+(t>=b.kc2)+(t>=b.kc3); MG.aim("L",MG_X-120,H85-300-n*30+Math.sin(t*14)*8);
    r.laugh=0; r.look=0.9; r.lookY=0.4; r.smile=0; r.brow="u"; if(t>=b.kc2){ r.gasp=1; r.wide=1 } su.look=0.9; su.lookY=0.4 }
  // L3 'sir... month-end! one curd rice is enough for me' -- sheepish, one finger up
  if(t>=b.r2){ r.gasp=0; r.wide=0; r.smile=1; r.brow="w"; r.look=0.9; r.lookY=0; r.headRot=-4; RM.aim("R",RAM_IN+90,H85-300); MG.aim("L",MG_X-62,H85-66); m.lookY=0; m.look=-0.8; m.smile=1 }
  // L4 Suresh: 'sir... the bill's here! two thousand four hundred!' -- the bill unrolls from the bag
  if(t>=b.s3){ r.smile=0; r.brow="u"; r.look=-0.9; r.headRot=0; RM.aim("R",RAM_IN+62,H85-66); m.look=-1; m.brow="n";
    su.smile=0; su.brow="u"; su.look=0.4; su.lookY=0.7; su.sweat=0.6; su.headRot=6; billOn=1;
    billLen=lerp(40,380,out(clamp((t-b.unroll)/(b.unrollE-b.unroll))));
    SU.aim("L",SUR_X+30,H85-215); SU.aim("R",SUR_X+90,H85-215);
    if(t>=b.bill){ su.gasp=1; su.wide=1; r.gasp=1 } }
  // L5 'simple! it's a team lunch... EQUAL SPLIT!' -- a cheerful finger up -> the stamp; needle-stop + eye twitch
  if(t>=b.m4){ su.gasp=0; su.wide=0; r.gasp=0; m.smile=1; m.brow="u"; m.look=-0.7; m.headRot=-4; MG.aim("L",MG_X-140,H85-430); r.look=0.9 }
  if(t>=b.mee){ m.spread=1; MG.aim("L",MG_X-190,H85-280); m.headRot=-6; if(t>=b.mee+0.35){ r.gasp=1; r.wide=1 } }
  if(t>=b.ns&&t<b.dhoom){ twK=1; r.twitch=1; r.blank=1; r.gasp=0; r.wide=0; r.brow="a"; r.look=0; r.squash=1-0.01*Math.sin(t*50); r.headRot=Math.sin(t*40)*1.5;
    m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  // L6 DHOOM 'equal?!' -- Ramesh explodes; then points at his one small cup: 'I ate an ₹80 curd rice!'
  if(T>=b.dhoom){ r.twitch=0; r.blank=0; r.gasp=1; r.wide=1; r.sweat=1; r.smile=0; r.brow="u"; r.look=0.9; r.headRot=0; r.spread=1; RM.aim("L",RAM_IN-180,H85-330); RM.aim("R",RAM_IN+180,H85-330);
    m.smile=1; m.spread=0; MG.aim("L",MG_X-62,H85-66); su.gasp=1; su.wide=1; su.smile=0 }
  if(t>=b.ate){ r.gasp=0; r.spread=0; r.brow="w"; r.sad=1; r.wide=0; RM.aim("R",CURD_X-10,TOP-60); RM.aim("L",RAM_IN-62,H85-66); su.gasp=0; su.wide=0 }
  if(t>=b.dhoom+0.3) billAt=[SUR_X+150,TOP+4];                                   // Suresh puts the bill down on the table
  // L7 'Ramesh... there's no I in team... nor in the bill!' -- calm guru, then smug; crickets + Ramesh's blank stare
  if(t>=b.m6){ r.sad=0; r.sweat=0; r.brow="u"; r.look=0.9; RM.aim("R",RAM_IN+62,H85-66); m.smile=0; m.smirk=1; m.brow="n"; m.look=-0.7; m.headRot=-3; m.shut=1;
    MG.aim("L",MG_X-40,H85-230); su.look=0.9; su.smile=1 }
  if(t>=b.noI){ m.shut=0; MG.aim("L",MG_X-150,H85-420); m.smirk=1 }
  if(t>=b.crk&&t<b.m7){ crk=t<b.crk+1.1?1:0; r.blank=1; r.brow="n"; r.look=0; m.smirk=1; MG.aim("L",MG_X-62,H85-66) }
  // L8 'and... a family pack parcel for home... that too: split!' -- the FAMILY PACK drops in; casual, then cheerful
  if(t>=b.m7){ r.blank=0; r.look=0.9; r.brow="u"; m.smirk=0; m.smile=1; m.brow="u"; m.look=-0.8; m.headRot=-3; MG.aim("L",MG_X-110,H85-200) }
  famK=clamp((T-b.fam)/(b.famLand-b.fam));
  if(t>=b.famLand){ MG.aim("L",FAM_X+60,TOP-200); m.look=-1; r.gasp=1; r.wide=1; r.look=0.7 }
  if(t>=b.flip){ m.spread=1; MG.aim("L",MG_X-190,H85-280); m.headRot=-6 }
  if(T>=b.faaah-0.12&&t<b.s8){ r.gasp=1; r.wide=1; r.wild=1; r.brow="u"; r.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.12)/0.25)*Math.PI*0.5);
    const [hx,hy]=RM.headW(); RM.aim("L",hx-60*S85,hy+60*S85); RM.aim("R",hx+60*S85,hy+60*S85); m.spread=0; MG.aim("L",MG_X-62,H85-66) }
  // L9 Suresh: 'sir, I've paid by UPI! Ramesh... you owe me a thousand!' (eager, his phone up) -> rimshot
  if(t>=b.s8){ su.smile=1; su.brow="u"; su.look=0.9; su.headRot=4; bobble(su,t,0.4); phone=1; SU.aim("R",SUR_X+130,H85-250);
    r.gasp=0; r.wide=0; r.wild=0; r.look=-0.9; r.brow="n"; r.blank=1; m.smile=1; m.look=-0.9; m.brow="u"; m.spread=0; MG.aim("L",MG_X-62,H85-66);
    if(t>=b.owe){ SU.aim("L",SUR_X+180,H85-200); su.look=0.9 } }
  if(t>=b.rim&&t<b.r9){ r.blank=0; r.sad=1; r.shut=1; r.brow="w"; m.smile=1; m.smirk=1; m.look=-0.95; m.nod=Math.sin(t*12)*5; su.nod=0; su.headRot=0; su.laugh=1; su.shut=1 }
  // L10 PUNCH: Ramesh to the camera, a hand on the family pack
  if(t>=b.r9){ r.shut=0; r.sad=0; r.blank=0; r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.brow="q"; r.headRot=-3; su.laugh=0; su.shut=0; su.smile=0; su.look=0.6; phone=0; SU.aim("L",SUR_X-62,H85-66); SU.aim("R",SUR_X+62,H85-66);
    RM.aim("R",FAM_X-70,TOP-150); RM.aim("L",RAM_IN-62,H85-66); m.smile=1; m.smirk=0; m.nod=0; m.brow="n"; m.look=-0.8;
    if(t>=b.knife){ r.smirk=1; r.brow="q"; m.smile=0; m.gasp=1; m.brow="u" } }
  let portK=[0,0,0];
  if(reactOn){ // the reaction: three portions jump out of the family pack (chop, chop, chop): Ramesh, Suresh, the manager
    const rk=t-b.react; portK=b.chop.map(c=>clamp((t-c)/0.35)); famS=1-0.6*clamp((t-b.chop[0])/0.9);
    const ck=b.chop.findIndex((c,i)=>t>=c&&(i===2||t<b.chop[i+1])); RM.aim("R",FAM_X-50,TOP-140*famS+(ck>=0?Math.max(0,1-(t-b.chop[ck])/0.12)*-60:0)); RM.aim("L",RAM_IN-62,H85-66);
    r.smirk=1; r.brow="q"; r.look=0.5; r.headRot=-3;
    m.gasp=0; m.wide=1; m.smile=0; m.brow="u"; m.look=-0.6; m.lookY=0.7; m.moDroop=clamp((rk-0.7)/0.4); m.sweat=1;
    if(t>=b.food){ m.gasp=1 }
    su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8) }
  if(t>=b.c10){ m.moDroop=1; m.wide=0; m.gasp=0; r.smile=1; su.laugh=0; su.shut=0; su.smile=1; portK=[1,1,1]; famS=0.4 }
  [SU,RM,MG].forEach(c=>c.draw());
  // ---- props ----
  bagG.setAttribute("transform",`translate(${bag[0]},${bag[1]}) scale(${S85})`); bagG.style.opacity=bagOn;
  // the dishes: out of the bag onto the table (ka-ching), the curd rice to Ramesh
  const from=[BAG_X,TOP-90];
  DISH.forEach(([_,x],i)=>{const t0=[b.kc1,b.kc2,b.kc3][i], k=clamp((t-t0)/0.32), g=dishG[i];
    if(T<t0){ g.style.opacity=0; return } g.style.opacity=1; const [x_,y_]=arc(from,[x,TOP],k,220); g.setAttribute("transform",`translate(${x_},${y_}) scale(${S85*(0.6+0.4*k)})`)});
  {const k=clamp((t-b.curd)/0.3); curdG.style.opacity=T<b.curd?0:1; const [x_,y_]=arc(from,[CURD_X,TOP],k,160); curdG.setAttribute("transform",`translate(${x_},${y_}) scale(${S85*(0.6+0.4*k)})`)}
  // the family pack drops from above
  {famG.style.opacity=T<b.fam?0:(t>=b.c10?0.85:1); const y_=lerp(TOP-900,TOP,famK*famK), sq=t>=b.famLand?1-0.08*Math.exp(-(t-b.famLand)*14):1;
   famG.setAttribute("transform",`translate(${FAM_X},${y_}) scale(${S85*(2-sq)},${S85*sq*famS})`)}
  portG.forEach((g,i)=>{const k=portK[i]; g.style.opacity=k>0?1:0; const [x_,y_]=arc([FAM_X,TOP-60],[PORT[i][0],TOP],k,200); g.setAttribute("transform",`translate(${x_},${y_}) scale(${S85*(0.9+0.5*k)})`)});
  // the bill (hangs from Suresh's hands, then lies on the table)
  {billG.style.display=billOn?"":"none";
   if(billOn){ const len=billAt?380:billLen; let zz=`M-34 0 L34 0 L34 ${len}`; for(let x=34;x>-34;x-=17) zz+=` L${x-8.5} ${len+10} L${x-17} ${len}`; zz+=" Z"; billP.setAttribute("d",zz);
     [...billL.children].forEach((c,k)=>c.style.opacity=22+k*22<len-10?1:0);
     if(billAt) billG.setAttribute("transform",`translate(${billAt[0]},${billAt[1]}) rotate(-90) scale(${S85*0.9})`);
     else { const [hx,hy]=handW(SU,"L"), [hx2,hy2]=handW(SU,"R"); billG.setAttribute("transform",`translate(${(hx+hx2)/2},${(hy+hy2)/2-8}) scale(${S85})`) } }}
  {phoneG.style.display=phone?"":"none"; const [hx,hy]=handW(SU,"R"); phoneG.setAttribute("transform",`translate(${hx},${hy-40}) scale(${S85}) rotate(6)`)}
  {const [hx,hy]=RM.headW(); twitchFx.setAttribute("opacity",twK&&((t*12)%1)<0.6?1:0); twitchFx.setAttribute("transform",`translate(${hx+40*S85},${hy-60*S85}) scale(${S85})`)}
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  // the FAAAH burst behind Ramesh's head
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx},${hy}) scale(${0.8*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx+10},${hy-170*RM.st.s}) scale(${0.62*k}) rotate(-6)`)}
  // the wall clock: lunch time (1:15 PM), the second hand ticking
  {const mn=1*60+15+Math.floor(T)/60; hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${Math.floor(T)*6})`); clkRing.setAttribute("opacity",0)}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const HY=H85-392*S85;
  const WIDE=focus(0.92,290,1080,540,1040);
  const shots=[
    [0,WIDE],                                                                              // Suresh hurries in with the bag
    [b.m0,focus(1.15,(RAM_IN+MG_X)/2-60,HY+110,540,990),0.3],                              // 'team lunch!' (everyone but Suresh's edge)
    [b.lunch,focus(0.98,285,HY+110,540,1000),0.15],                             // the cheer (all three)
    [b.m1,focus(1.3,560,HY+130,540,960),0.25],                                         // the feast (the manager + his dishes)
    [b.r2,focus(1.4,RAM_IN+60,HY+120,540,960),0.2],                                        // 'one curd rice is enough'
    [b.s3,focus(1.15,(SUR_X+RAM_IN)/2+20,HY+150,540,920),0.2],                              // the bill unrolls (Suresh + Ramesh)
    [b.m4,focus(1.35,MG_X+70,HY+60,540,980),0.2],                                          // 'simple!'
    [b.mee,focus(1.5+pu(b.mee,0.12),MG_X+70,HY+50,540,960,-2),0.05],                       // EQUAL SPLIT (stamp punch-in)
    [b.ns,focus(2.4,RAM_IN,HY+10,540,930),0.06],                                           // crash zoom: the eye twitch
    [b.dhoom,focus(1.8+pu(b.dhoom,0.14),RAM_IN-15,HY+40,540,920,2),0.05],                  // DHOOM: 'equal?!'
    [b.ate,focus(1.35,RAM_IN+40,HY+130,540,980),0.2],                                      // '₹80 curd rice!' (his one cup)
    [b.m6,focus(1.35,MG_X+60,HY+50,540,980),0.2],                                          // 'no I in team'
    [b.crk,focus(1.8,RAM_IN-20,HY+40,540,990),0.15],                                       // crickets: the blank stare
    [b.fol0-0.05,WIDE,0.2],                                                                // the follow tap (everyone)
    [b.m7,focus(1.1,(RAM_IN+MG_X)/2-20,HY+130,540,1000),0.2],                              // the family pack drops in
    [b.faaah-0.1,focus(2.3,RAM_IN-20,HY+30,540,930),0.08],                                 // crash zoom: Ramesh's FAAAH
    [b.faaahE,WIDE,0.25],
    [b.s8,focus(1.15,(SUR_X+RAM_IN)/2,HY+90,540,980),0.2],                                         // 'I've paid by UPI!'
    [b.rim,WIDE,0.12],                                                                     // the rimshot: everyone
    [b.r9,focus(1.6,RAM_IN,HY+80,540,990),0.2],                                        // the punch, to camera (+ the family pack)
    [b.react,focus(1.05,280,HY+60,540,1170),0.01],                                         // the reaction: the portions fly
    [b.c10,focus(1.0,300,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q; sy+=Math.cos(t*77)*q}};
  shake(b.drop,0.25,14); shake(b.mee,0.25,14); shake(b.dhoom,0.45,22); shake(b.famLand,0.25,14); shake(b.faaah,0.3,12); shake(b.frz,0.12,10); b.chop.forEach(c=>shake(c,0.12,8)); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  const scr=(wx,wy)=>{const r_=(cm.r||0)*Math.PI/180, dx=(wx-cm.fx)*cm.z, dy=(wy-cm.fy)*cm.z; return [540+dx*Math.cos(r_)-dy*Math.sin(r_)+sx, 1000+dx*Math.sin(r_)+dy*Math.cos(r_)+sy]};
  // speed lines behind the family pack as it falls
  {const on=t>=b.fam&&t<b.famLand+0.05; const [lx,ly]=scr(FAM_X,lerp(TOP-900,TOP,famK*famK)-260); SPD.forEach((s_,k)=>{s_.setAttribute("opacity",on?0.6:0); s_.setAttribute("width",9); s_.setAttribute("height",150); s_.setAttribute("x",lx-75+k*30); s_.setAttribute("y",ly-150-(k%2)*40)})}
  // sparkles round TEAM LUNCH (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.lunch&&t<b.lunch+1.0; const a=i/8*Math.PI*2+(t-b.lunch)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.lunch-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*330},${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.lunch+i*0.04,0.25))*0.9}) rotate(${(t-b.lunch)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.2; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  schip("cLunch",t>=b.lunch&&t<b.m1+0.2,540,340,b.lunch,-3);
  {const e=$("cOrder"); const n=(t>=b.kc1)+(t>=b.kc2)+(t>=b.kc3); e.textContent="MANAGER: "+["","🍛","🍛 + 🍗","🍛 + 🍗 + 🍮"][n];
   const lastK=[b.kc1,b.kc2,b.kc3][Math.max(0,n-1)]; schip("cOrder",t>=b.kc1&&t<b.r2+0.1,540,340,b.kc1,2,1+0.08*Math.max(0,1-(t-lastK)/0.15)*(n>1?1:0))}
  schip("cCurd",t>=b.curd&&t<b.s3,540,340,b.curd,-2);
  schip("cBill",t>=b.bill&&t<b.m4+0.1,540,340,b.bill,2);
  {const e=$("cMee"); const on=t>=b.mee&&t<b.dhoom; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.mee)/0.12))}) rotate(-4deg)` }}
  schip("cAte",t>=b.ate&&t<b.m6,540,340,b.ate,-2);
  schip("cNoI",t>=b.noI&&t<b.fol0-0.05,540,340,b.noI,3);
  {const fl=t>=b.flip, fk=t>=b.flip-0.1&&t<b.flip+0.1?Math.abs(Math.cos((t-b.flip+0.1)/0.2*Math.PI)):1;
   const e=$("cFam"); e.innerHTML=fl?'➗ THAT TOO: SPLIT! 🤯':'🍗 FAMILY PACK 🏠 +₹600'; e.className="chip"+(fl?" hrs":"");
   schip("cFam",t>=b.famLand&&t<b.faaah-0.05,540,340,b.famLand,-2,1,fk)}
  schip("cUpi",t>=b.owe&&t<b.r9,540,340,b.owe,2);
  // the FAMILY PACK ÷ 3 card (reaction)
  {const on=reactOn&&t<b.card0; const e=$("inv"); e.style.opacity=on?clamp((t-b.inv)/0.1):0; e.style.transform=`scale(${Math.max(0.01,back((t-b.inv)/0.3))}) rotate(-1.5deg)`;
   $("invF").style.opacity=t>=b.food?1:0; $("invF").style.transform=`scale(${Math.max(0.01,pop(t,b.food,0.3))})`}
  show("frz",frozen,1,"");
  // the ending card: two stamps
  {const ec=$("endT"); ec.style.opacity=card?clamp(Math.min((t-b.card0)/0.12,(b.card1-t)/0.12)):0;
   [["st1",b.stamp1,-3],["st2",b.stamp2,2]].forEach(([id,t0,rot])=>{const e=$(id); const on=t>=t0; e.style.opacity=on?1:0;
     e.style.transform=`scale(${lerp(2.4,1,out((t-t0)/0.1))*(1+0.02*Math.sin((t-t0)*6))}) rotate(${rot}deg)`})}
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
   add(b.drop,0.08,0.2,"#FFFFFF"); add(b.lunch,0.1,0.3,"#FFF59D"); add(b.mee,0.1,0.35,"#FFE0B2"); add(b.dhoom,0.12,0.5,"#FF5A3C"); add(b.famLand,0.08,0.25,"#FFFFFF"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===9?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
