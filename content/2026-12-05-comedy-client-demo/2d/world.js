// Office Politics Ep 11 "క్లయింట్ డెమో!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 10's world.js).
// ONE set: Ep 10's office MEETING ROOM with the big wall screen, now at NIGHT (9:00 PM IST: the US client's call; the window is dark
// with generic city lights). The manager stands in the room, by the screen; Ramesh's laptop (lid back to us) drives the screen.
// The screen is our own generic call + share UI (no app name, no logo): the client's camera-off tile, the shared window (a generic
// live cricket score: no teams), the demo app's login (wrong password x2, LOCKED, the CAPS LOCK indicator), the demo dashboard,
// the client's chat messages (text only, no voice).
// Beats: the manager pulls Ramesh's laptop over -> 'Ramesh, move aside! the client demo... I'll give it myself!' (STAMP) -> Ramesh:
// 'sir, shall we practise once?' -> '20 years experience!' (sparkle) -> SHARE SCREEN: the live cricket score (client: 'Nice score')
// -> 'that... that's a new feature!' -> the login: WRONG x2, LOCKED (buzzers) -> 'laptop slow! Wi-Fi weak! the mouse is dead!' (three
// chips) -> Suresh: 'Wi-Fi is full... your Caps Lock is on!' (crickets; silent follow tap) -> 'then... it's a bug in Ramesh's code!'
// -> FAAAH (Ramesh) -> client: 'Can Ramesh do the demo please?' -> Ramesh logs in in 2 s, DEMO LIVE, 'Excellent!' -> 'see? my team...
// my training!' (rimshot) -> the punch, the SAMETHA: 'sir... aadaleka... maddela oodu annattundi!' -> FREEZE -> 0.3 s silence ->
// reaction: a cracked maddela (barrel drum) pops up on the table, DHUM-DHUM-THWACK; the DEMO REPORT card; the manager sheepishly
// presses CAPS LOCK; Suresh laughs; high five -> ending card = the sametha -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","మా boss కూడా same 😂","#1E88E5",40,1285],["Divya","Caps Lock 🔒😭","#D81B60",600,1285],["Teja","@office_buddy చూడు 😂","#2E7D32",230,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85);
const SUR_X=30, RAM_IN=280, RAM_LAP=480, MG_X=860, MG_PUSH=915;   // Suresh, Ramesh (-> at the laptop), the manager (-> nudged)
const TABLE_Y=1330, TOP=TABLE_Y+16;
const LAP0=410, LAP1=680;                                  // the laptop: in front of Ramesh -> pulled over to the manager
const TVX=440, TVY=330, TVW=620, TVH=440;                  // the wall screen (world)
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);

// ===== MEETING ROOM (night) =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#DDE6EE"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#AEBBC7"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#C3CDD7"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#B3BFCA","stroke-width":4},W);
// the tall window on the left: night, generic city lights, a moon
el("rect",{x:-300,y:360,width:230,height:520,rx:10,fill:"#1A2340",stroke:"#56616C","stroke-width":12},W);
{const cg=el("g",{},W); el("circle",{cx:-120,cy:430,r:22,fill:"#FFF8E1"},cg); el("circle",{cx:-110,cy:424,r:20,fill:"#1A2340"},cg);
 [[-292,640,60,240],[-236,560,50,320],[-190,700,46,180],[-150,600,58,280],[-96,670,26,210]].forEach(([x,y,w,h],k)=>{el("rect",{x,y,width:w,height:h,fill:"#2C3A5E"},cg);
   for(let yy=y+14;yy<y+h-10;yy+=26) for(let xx=x+8;xx<x+w-8;xx+=16) if(hash(xx*3+yy+k)>0.45) el("rect",{x:xx,y:yy,width:8,height:12,fill:"#FFD54F",opacity:.85},cg)})}
el("line",{x1:-185,y1:360,x2:-185,y2:880,stroke:"#56616C","stroke-width":8},W);
// the wall clock (9:00 PM) + a tiny PM label
const CLK_X=150, CLK_Y=520, CLK_S=0.72;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
txt("PM",{x:0,y:52,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#E53935"},clockG);
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);

// ===== THE WALL SCREEN (the client call + the shared screen) =====
const tvG=el("g",{transform:`translate(${TVX},${TVY})`},W);
el("rect",{x:-18,y:-18,width:TVW+36,height:TVH+36,rx:16,fill:"#1B1F27",stroke:INK,"stroke-width":6},tvG);
el("circle",{cx:TVW/2,cy:TVH+9,r:4,fill:"#66BB6A"},tvG);
{const c=el("clipPath",{id:"tvClip"},defs); el("rect",{x:0,y:0,width:TVW,height:TVH},c)}
const scrG=el("g",{"clip-path":"url(#tvClip)"},tvG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#262D3A"},scrG);
// -- before the share: the client's camera-off tile
const idleG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#2B3340"},idleG);
el("circle",{cx:TVW/2,cy:200,r:78,fill:"#1565C0",stroke:"#FFFFFF","stroke-width":5},idleG);
txt("C",{x:TVW/2,y:232,"font-family":"Anton","font-size":90,"text-anchor":"middle",fill:"#FFFFFF"},idleG);
txt("Waiting for the presenter…",{x:TVW/2,y:330,"font-family":"InterB","font-weight":800,"font-size":24,"text-anchor":"middle",fill:"#B0BEC5"},idleG);
// -- the shared window by mistake: a generic live cricket score (no teams, no channel)
const scoreG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#0D3B2E"},scoreG);
el("ellipse",{cx:TVW/2,cy:470,rx:420,ry:200,fill:"#1B5E20"},scoreG);
el("rect",{x:50,y:84,width:TVW-100,height:250,rx:22,fill:"rgba(0,0,0,.55)",stroke:"#FFE066","stroke-width":4},scoreG);
txt("🏏 LIVE SCORE",{x:TVW/2,y:136,"font-family":"Anton","font-size":40,"letter-spacing":3,"text-anchor":"middle",fill:"#FFE066"},scoreG);
txt("245/3",{x:TVW/2,y:232,"font-family":"Anton","font-size":92,"text-anchor":"middle",fill:"#FFFFFF"},scoreG);
txt("(42.1 OV) · NEED 38 OFF 47",{x:TVW/2,y:292,"font-family":"InterB","font-weight":800,"font-size":28,"text-anchor":"middle",fill:"#C8E6C9"},scoreG);
// -- the demo app's login (our own generic app: no name, no logo)
const loginG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#ECEFF1"},loginG);
el("rect",{x:130,y:78,width:360,height:300,rx:22,fill:"#FFFFFF",stroke:"#90A4AE","stroke-width":4},loginG);
txt("DEMO APP · LOGIN",{x:TVW/2,y:124,"font-family":"Anton","font-size":30,"letter-spacing":2,"text-anchor":"middle",fill:"#37474F"},loginG);
el("rect",{x:160,y:146,width:300,height:46,rx:10,fill:"#F5F7F8",stroke:"#B0BEC5","stroke-width":3},loginG);
txt("manager@demo",{x:176,y:178,"font-family":"InterB","font-weight":800,"font-size":22,fill:"#546E7A"},loginG);
const pwBox=el("rect",{x:160,y:204,width:300,height:46,rx:10,fill:"#F5F7F8",stroke:"#B0BEC5","stroke-width":3},loginG);
const pwT=txt("",{x:176,y:237,"font-family":"InterB","font-weight":800,"font-size":28,"letter-spacing":2,fill:"#37474F"},loginG);
const capsG=el("g",{transform:"translate(418,227)"},loginG);                       // the CAPS LOCK indicator next to the password
const capsBg=el("rect",{x:-30,y:-17,width:60,height:34,rx:8,fill:"#FFE082",stroke:"#F57F17","stroke-width":3},capsG);
txt("⇪ ON",{x:0,y:8,"font-family":"InterB","font-weight":900,"font-size":17,"text-anchor":"middle",fill:"#E65100"},capsG);
const capsRing=el("circle",{cx:418,cy:227,r:40,fill:"none",stroke:"#E53935","stroke-width":6,opacity:0},loginG);
const btnR=el("rect",{x:160,y:266,width:300,height:48,rx:12,fill:"#1565C0"},loginG);
txt("LOGIN",{x:TVW/2,y:299,"font-family":"Anton","font-size":28,"letter-spacing":3,"text-anchor":"middle",fill:"#FFFFFF"},loginG);
const errT=txt("",{x:TVW/2,y:354,"font-family":"InterB","font-weight":900,"font-size":24,"text-anchor":"middle",fill:"#D32F2F"},loginG);
const lockG=el("g",{opacity:0},loginG);
el("rect",{x:110,y:150,width:400,height:150,rx:20,fill:"#C62828",stroke:INK,"stroke-width":5},lockG);
txt("🔒 ACCOUNT LOCKED",{x:TVW/2,y:218,"font-family":"Anton","font-size":42,"letter-spacing":2,"text-anchor":"middle",fill:"#FFFFFF"},lockG);
txt("too many wrong passwords",{x:TVW/2,y:262,"font-family":"InterB","font-weight":800,"font-size":22,"text-anchor":"middle",fill:"#FFCDD2"},lockG);
// -- the demo dashboard (after Ramesh logs in)
const dashG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#F4F8FB"},dashG);
el("rect",{x:0,y:44,width:120,height:TVH-44,fill:"#1E3A5F"},dashG);
[90,140,190,240].forEach(y=>el("rect",{x:22,y,width:76,height:14,rx:7,fill:"#90CAF9",opacity:.7},dashG));
const BARS=[]; [0.55,0.8,0.65,0.95,0.75].forEach((h,k)=>{BARS.push([el("rect",{x:170+k*70,y:360,width:46,height:0,rx:6,fill:["#42A5F5","#66BB6A","#FFA726","#AB47BC","#26C6DA"][k]},dashG),h])});
el("line",{x1:150,y1:362,x2:540,y2:362,stroke:"#90A4AE","stroke-width":4},dashG);
const liveG=el("g",{},dashG);
el("rect",{x:350,y:70,width:230,height:56,rx:28,fill:"#2E7D32",stroke:INK,"stroke-width":4},liveG);
txt("✅ DEMO LIVE",{x:465,y:108,"font-family":"Anton","font-size":30,"letter-spacing":2,"text-anchor":"middle",fill:"#FFFFFF"},liveG);
// -- the call chrome: header, 'sharing' banner, the client's small tile, the chat card
const hdr=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:44,fill:"rgba(10,14,22,.78)"},hdr);
el("circle",{cx:22,cy:22,r:8,fill:"#E53935"},hdr);
txt("CLIENT DEMO · 9:00 PM IST",{x:40,y:32,"font-family":"Anton","font-size":24,"letter-spacing":2,fill:"#FFFFFF"},hdr);
const tmr=txt("00:00",{x:TVW-16,y:31,"font-family":"InterB","font-weight":800,"font-size":20,"text-anchor":"end",fill:"#B0BEC5"},hdr);
const shareB=el("g",{opacity:0},scrG);
el("rect",{x:0,y:44,width:TVW,height:30,fill:"#D32F2F"},shareB);
txt("● You are sharing your screen",{x:TVW/2,y:66,"font-family":"InterB","font-weight":900,"font-size":19,"text-anchor":"middle",fill:"#FFFFFF"},shareB);
const ctG=el("g",{opacity:0,transform:`translate(${TVW-120},${TVH-104})`},scrG);
el("rect",{x:0,y:0,width:108,height:92,rx:10,fill:"#2B3340",stroke:"#FFFFFF","stroke-width":3},ctG);
el("circle",{cx:54,cy:40,r:24,fill:"#1565C0"},ctG); txt("C",{x:54,y:52,"font-family":"Anton","font-size":32,"text-anchor":"middle",fill:"#FFFFFF"},ctG);
txt("CLIENT",{x:54,y:84,"font-family":"Anton","font-size":15,"letter-spacing":1,"text-anchor":"middle",fill:"#FFFFFF"},ctG);
const chatG=el("g",{opacity:0},scrG);
const chatR=el("rect",{x:16,y:TVH-110,width:10,height:74,rx:16,fill:"#FFFFFF",stroke:"#1565C0","stroke-width":4},chatG);
txt("💬 CLIENT",{x:34,y:TVH-82,"font-family":"Anton","font-size":20,"letter-spacing":1,fill:"#1565C0"},chatG);
const chatT=txt("",{x:34,y:TVH-50,"font-family":"InterB","font-weight":900,"font-size":25,fill:"#10141E"},chatG);
const scrFlash=el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#FFFFFF",opacity:0},scrG);

// ---------- people (in the room) ----------
const people=el("g",{},W);
// the FAAAH burst behind Ramesh (world)
const burst=el("g",{},people), burstT=el("g",{});
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
const MG=makeManager(people,true,{});
W.appendChild(burstT);
// the meeting table (in front of everyone) + Ramesh's laptop (lid back to us; pulled over by the manager) + the conference speaker
const tableG=el("g",{},W);
el("rect",{x:-760,y:TABLE_Y+30,width:1820,height:420,fill:"#6D4C41",stroke:INK,"stroke-width":7},tableG);
el("path",{d:`M-800 ${TABLE_Y+34} L-760 ${TABLE_Y-6} L1060 ${TABLE_Y-6} L1100 ${TABLE_Y+34} Z`,fill:"#A1887F",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},tableG);
el("line",{x1:-760,y1:TABLE_Y+80,x2:1060,y2:TABLE_Y+80,stroke:"#5D4037","stroke-width":6},tableG);
{const sp=el("g",{transform:`translate(150,${TOP})`},tableG); el("ellipse",{cx:0,cy:-8,rx:70,ry:16,fill:"#37474F",stroke:INK,"stroke-width":5},sp); el("ellipse",{cx:0,cy:-14,rx:54,ry:10,fill:"#546E7A"},sp);
 [-24,0,24].forEach(x=>el("circle",{cx:x,cy:-14,r:3,fill:"#90A4AE"},sp))}
{const np=el("g",{transform:`translate(${SUR_X+40},${TABLE_Y+2})`},tableG); el("path",{d:"M-50 0 L-40 -16 L44 -16 L54 0 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":4},np)}
const lapG=el("g",{},tableG);
el("path",{d:"M-92 0 L-80 -128 L80 -128 L92 0 Z",fill:"#90A4AE",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},lapG);
el("rect",{x:-104,y:-4,width:208,height:14,rx:5,fill:"#78909C",stroke:INK,"stroke-width":4},lapG);
el("path",{d:"M-30 -96 L30 -96 L22 -40 L-22 -40 Z",fill:"#B0BEC5",opacity:.6},lapG);
const cable=el("path",{fill:"none",stroke:"#263238","stroke-width":6,"stroke-linecap":"round"},tableG);   // HDMI to the wall screen
// the maddela (barrel drum, reaction): our own plain drawing, two heads + V lacing; a crack opens on the THWACK
const drumG=el("g",{opacity:0},W);
{const g=el("g",{},drumG);
 el("path",{d:"M-150 -70 Q0 -110 150 -70 L150 70 Q0 110 -150 70 Z",fill:"#8D5524",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},g);
 for(let k=0;k<9;k++){const x=-130+k*32.5; el("path",{d:`M${x} -78 L${x+16} 78 M${x+32} -78 L${x+16} 78`,stroke:"#F5DEB3","stroke-width":4},g)}
 el("ellipse",{cx:-150,cy:0,rx:30,ry:72,fill:"#F3E5C8",stroke:INK,"stroke-width":7},g); el("ellipse",{cx:-150,cy:0,rx:12,ry:28,fill:"#3E2723"},g);
 el("ellipse",{cx:150,cy:0,rx:26,ry:62,fill:"#F3E5C8",stroke:INK,"stroke-width":7},g)}
const crackP=el("path",{d:"M-58 -96 L-30 -50 L-60 -10 L-20 30 L-44 70 L-10 98",fill:"none",stroke:INK,"stroke-width":8,"stroke-linejoin":"round","stroke-linecap":"round",opacity:0},drumG);
const drumT=txt("ఓడు! 💥",{x:-60,y:-150,"font-family":"Rama,NotoTe","font-size":84,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":8,"paint-order":"stroke",opacity:0},drumG);
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const swG=el("g",{opacity:0},W); [0,1].forEach(k=>el("path",{d:`M${k*26} 0 Q${k*26-10} 18 ${k*26} 30 Q${k*26+10} 18 ${k*26} 0 Z`,fill:"#64B5F6",stroke:INK,"stroke-width":3},swG));   // sweat drops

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
  B.grab0=0.15; B.grab1=0.85; B.titleIn=0.45; B.hookOff=W0(0,2)-0.1;
  B.m0=S(0)-0.05; B.demo=E(0)-0.55;                                                // L1 'move aside! the client demo... I'll give it myself!' (STAMP)
  B.r1=S(1)-0.05;                                                                  // L2 Ramesh: 'shall we practise once?'
  B.m2=S(2)-0.05; B.exp=W0(2,2)-0.03;                                              // L3 '20 years experience!' (sparkle)
  B.share=E(2)+0.15; B.chat1=B.share+0.6;                                          // SHARE: the live cricket score -> client: 'Nice score'
  B.m3=S(3)-0.05; B.feat=W0(3,1)-0.05;                                             // L4 'that's... a new feature!'
  B.login=E(3)+0.1; B.err1=B.login+0.5; B.err2=B.login+0.9; B.lock=B.login+1.3;   // the login: WRONG x2 -> LOCKED
  B.m4=S(4)-0.05; B.slow=W0(4,3)-0.03; B.weak=W0(4,5)-0.03; B.mouse=W0(4,7)-0.03; B.slap=W0(4,7)+0.25;   // L5 'laptop slow! Wi-Fi weak! the mouse is dead!'
  B.s5=S(5)-0.05; B.full=W0(5,3)-0.03; B.caps=W0(5,5)+0.05;                        // L6 Suresh: 'Wi-Fi is full... your Caps Lock is on!'
  B.crk=E(5)+0.08; B.fol0=E(5)+0.7; B.tFol=E(5)+1.2; B.fol1=E(5)+1.8;              // crickets + silent follow tap
  B.m6=S(6)-0.05; B.blame=W0(6,2)+0.05;                                            // L7 'then... it's a bug in Ramesh's code!'
  B.faaah=E(6)+0.08; B.faaahE=B.faaah+0.95;                                        // FAAAH (Ramesh)
  B.chat2=B.faaah+0.85; B.slide=B.chat2+0.6; B.type=B.slide+0.3; B.live=B.type+0.55; B.chat3=B.live+0.25;   // the client asks for Ramesh -> demo live
  B.m7=S(7)-0.05; B.train=W0(7,3)-0.03; B.rim=E(7)+0.08;                          // L8 'see? my team... my training!' -> rimshot
  B.r8=S(8)-0.05; B.knife=W0(8,2);                                                 // L9 PUNCH: the sametha
  B.frz=E(8)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.drum=B.react+0.05; B.crack=B.react+0.5; B.inv=B.react+0.35; B.food=B.react+1.0; B.capsOff=B.react+1.3; B.five=B.react+1.5;
  B.troms=B.react+0.95; B.laugh=B.react+0.8; B.sting=B.react+1.15; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.stamp3=B.card0+1.35; B.card1=S(9)-0.08;
  B.c10=S(9)-0.1; B.tCm=W0(9,7); B.endSting=E(9)-0.3; B.end0=E(9)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("జరుగు! ","జరుగు!<br>").replace("ఆ? ","ఆ?<br>").replace("వీక్! ","వీక్!<br>").replace("ఉంది... ","ఉంది...<br>")
  .replace("అయితే... ","అయితే...<br>").replace("చూశారా? ","చూశారా?<br>").replace("సార్... ఆడలేక... ","సార్...<br>ఆడలేక... ").replace("ఉన్నారా? ","ఉన్నారా?<br>");

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  // positions: Ramesh slides to the laptop after the client asks for him; the manager gets nudged aside
  const sk=clamp((T-b.slide)/0.3), rx=lerp(RAM_IN,RAM_LAP,ease(sk)), mx=lerp(MG_X,MG_PUSH,ease(sk));
  const r=R(RM,"ramesh",rx,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85), m=R(MG,"manager",mx,H85,S85);
  // the laptop: pulled from Ramesh to the manager in the intro (Ramesh uses it where it stands later)
  const lk=ease(clamp((T-b.grab0)/(b.grab1-b.grab0))), lapX=lerp(LAP0,LAP1,lk);
  const share=T>=b.share, login=T>=b.login, live=T>=b.live;
  // defaults: Ramesh + Suresh look at the manager / the screen; the manager looks at the laptop
  r.look=0.8; r.lookY=-0.1; su.look=0.8; su.lookY=-0.2; su.smile=1; su.brow="u"; su.itemL="notepad"; AL_(SU,"L",-50,-200);
  m.look=-0.7; m.lookY=0.3; m.brow="n";
  let crk=0, sweat=0;

  // ---- intro: the manager pulls Ramesh's laptop over; Ramesh's hands go after it ----
  if(T<b.m2){ AL_(MG,"L",-210,-150); MG.aim("L",lapX-40,TOP-40); if(T<b.grab1+0.2){ RM.aim("R",Math.min(lapX-80,RAM_IN+190),TOP-30); r.gasp=1; r.look=0.9; r.lookY=0.5 } }
  // L1 '... I'll give it myself!' -> the stamp: chest out
  if(T>=b.m0){ m.look=-0.9; m.lookY=0; m.smirk=1; m.brow="u"; m.headRot=-3 }
  if(T>=b.demo&&T<b.r1+0.3){ AL_(MG,"R",40,-300); m.spread=1 }
  // L2 Ramesh, worried: 'shall we practise once?'
  if(T>=b.r1){ r.gasp=0; r.sad=1; r.brow="w"; r.look=0.9; r.lookY=0; AL_(RM,"R",70,-260); AL_(RM,"L",-20,-250); su.smile=0; su.brow="w" }
  // L3 'practice?! 20 years experience!' -- scoffs, finger up; Ramesh + Suresh exchange a look
  if(T>=b.m2){ r.sad=0; r.brow="n"; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); m.smirk=1; m.brow="u"; m.headRot=-5; m.look=-0.8; AL_(MG,"R",120,-430); MG.aim("L",lapX-20,TOP-36) }
  if(T>=b.exp){ m.shut=1; m.smirk=1 }
  // SHARE: the cricket score -- the manager hasn't noticed; both stare at the screen
  if(T>=b.share){ m.shut=0; m.headRot=0; m.look=-0.6; m.lookY=0.4; AL_(MG,"R",62,-66); MG.aim("L",lapX-20,TOP-36); r.look=0.8; r.lookY=-0.6; su.look=0.9; su.lookY=-0.6; su.smile=0; su.gasp=1 }
  if(T>=b.chat1){ r.look=0; r.lookY=0; r.brow="q"; r.smirk=1; r.headRot=-4; m.look=0.6; m.lookY=-0.6; m.gasp=1; m.wide=1; m.smirk=0 }   // Ramesh's side-eye to camera
  // L4 'that... that's a new feature!'
  if(T>=b.m3){ r.smirk=0; r.headRot=0; r.look=0.9; r.lookY=0; r.blank=1; su.gasp=0; su.blank=1; m.gasp=0; m.wide=0; m.smile=1; m.sweat=1; m.look=-0.3; m.lookY=0; m.brow="u"; AL_(MG,"R",150,-380); m.spread=1 }
  // the login fails: WRONG, WRONG, LOCKED (typing hard)
  if(T>=b.login&&T<b.m4){ r.blank=0; su.blank=0; m.smile=0; m.spread=0; m.look=-0.6; m.lookY=0.5; m.brow="a"; m.sweat=1;
    const tp=Math.sin(T*38); MG.aim("L",lapX-10+tp*8,TOP-30-Math.abs(tp)*10); MG.aim("R",lapX+40-tp*8,TOP-30-Math.abs(Math.cos(T*38))*10);
    r.look=0.8; r.lookY=-0.6; su.look=0.9; su.lookY=-0.6; if(T>=b.lock){ m.gasp=1; m.wide=1; m.moBristle=1; r.gasp=1; su.gasp=1 } }
  // L5 'laptop slow! Wi-Fi weak! the mouse is dead!' -- angry, slaps the table on 'mouse'
  if(T>=b.m4){ m.angry=1; m.brow="a"; m.look=-0.4; m.lookY=0; m.sweat=1; m.gasp=0; m.wide=0; m.moBristle=1; r.gasp=0; su.gasp=0; r.look=0.8; r.lookY=0; su.look=0.9; su.lookY=0;
    AL_(MG,"R",150,-300+Math.sin(T*10)*20); MG.aim("L",lapX+20,TOP-60);
    if(T>=b.mouse){ const k=clamp((T-b.slap+0.15)/0.15); MG.aim("L",lapX+60,lerp(TOP-160,TOP-20,k)) } }
  // L6 Suresh, innocent: 'sir... Wi-Fi is full... your Caps Lock is on!' -- points at the screen
  if(T>=b.s5){ m.angry=0; m.moBristle=0; su.blank=0; su.smile=1; su.brow="u"; su.look=0.9; su.lookY=-0.5; su.headRot=4; m.look=-1; m.lookY=0; MG.aim("L",lapX-20,TOP-36); AL_(MG,"R",62,-66) }
  if(T>=b.caps&&T<b.crk+0.2){ su.spread=1; AL_(SU,"R",170,-470) }
  // crickets: everyone frozen; the manager sweats
  if(T>=b.crk&&T<b.m6){ crk=T<b.crk+1.1?1:0; r.blank=1; m.blank=1; m.sweat=1; sweat=1; su.smile=1 }
  // L7 'then... it's a bug in RAMESH's code!' -- points at Ramesh
  if(T>=b.m6){ r.blank=0; m.blank=0; m.brow="a"; m.look=-1; m.lookY=0; m.headRot=-4; r.look=0.9; r.lookY=0 }
  if(T>=b.blame&&T<b.slide){ m.spread=1; MG.aim("R",RM.st.x+190,H85-300); AL_(MG,"L",-62,-66) }
  // FAAAH: Ramesh, blamed for the Caps Lock
  if(T>=b.faaah-0.1&&T<b.chat2){ r.gasp=1; r.wide=1; r.sweat=1; r.wild=1; r.look=0; r.lookY=0; r.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.1)/0.25)*Math.PI*0.5);
    const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85); su.gasp=1; su.wide=1; su.smile=0 }
  // the client: 'Can Ramesh do the demo please?' -> Ramesh slides over, types; DEMO LIVE; 'Excellent!'
  if(T>=b.chat2){ r.gasp=0; r.wide=0; r.wild=0; r.sweat=0; r.look=0.7; r.lookY=-0.6; m.spread=0; m.gasp=1; m.wide=1; m.look=0.6; m.lookY=-0.6; AL_(MG,"R",62,-66); AL_(MG,"L",-62,-66); su.gasp=0; su.wide=0; su.smile=1 }
  if(T>=b.slide){ r.walk=sk<1?Math.sin(sk*Math.PI*3)*0.5:0; r.look=0.6; r.lookY=0.5; r.brow="n"; m.look=-0.8; m.lookY=0.3 }
  if(T>=b.type&&T<b.live){ const tp=Math.sin(T*46); RM.aim("L",lapX-40+tp*6,TOP-30-Math.abs(tp)*10); RM.aim("R",lapX+20-tp*6,TOP-30-Math.abs(Math.cos(T*46))*10) }
  if(T>=b.live){ r.look=0.7; r.lookY=-0.6; r.smile=1; su.laugh=0; su.smile=1; su.hop=Math.abs(Math.sin((T-b.live)*10))*10*Math.exp(-(T-b.live)*2); m.gasp=0; m.wide=0; m.look=0.6; m.lookY=-0.6; m.blank=1 }
  // L8 'see? my team... my training!' -- shameless, chest out, both thumbs
  if(T>=b.m7){ m.blank=0; m.smile=1; m.brow="u"; m.look=-0.9; m.lookY=0; m.headRot=-4; AL_(MG,"L",-170,-330); AL_(MG,"R",30,-300); r.smile=0; r.blank=1; r.look=0.9; r.lookY=0; su.smile=0; su.blank=1; su.hop=0 }
  if(T>=b.train){ m.smile=0; m.smirk=1; AL_(MG,"R",60,-310); m.spread=1 }
  if(T>=b.rim&&T<b.r8){ m.nod=Math.sin(T*12)*5 }
  // L9 PUNCH (the sametha): Ramesh to the camera
  if(T>=b.r8){ r.blank=0; su.blank=0; r.look=0; r.lookY=0; r.smile=0; r.brow="q"; r.headRot=-3; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); su.look=0.9; su.lookY=0; su.smile=0;
    m.smirk=1; m.nod=0; m.spread=0;
    if(T>=b.knife){ r.smirk=1; m.smirk=0; m.gasp=1; m.wide=1 } }
  if(reactOn){ // the reaction: the cracked maddela; the DEMO REPORT; the manager sheepishly presses CAPS LOCK; Suresh laughs; high five
    const rk=t-b.react;
    m.gasp=1; m.wide=1; m.look=-0.5; m.lookY=0.4; m.headRot=5; m.sweat=1; m.moDroop=clamp((rk-0.2)/0.4);
    if(t>=b.capsOff-0.3){ m.gasp=0; m.wide=0; m.smile=1; m.brow="w"; MG.aim("L",lapX+10,TOP-40-Math.max(0,1-Math.abs(t-b.capsOff)/0.12)*14) }
    r.smirk=1; r.brow="q"; r.look=-0.6; r.lookY=0;
    su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t>=b.five-0.25){ const k=clamp((t-b.five+0.25)/0.25), mx_=(RM.st.x+SUR_X)/2, my=H85-300*S85; RM.aim("L",lerp(RM.st.x-80,mx_+10,k),lerp(H85-100,my,k)); SU.aim("R",lerp(SUR_X+80,mx_-10,k),lerp(H85-100,my,k)); r.smile=1; r.smirk=0 } }
  if(t>=b.c10){ r.smile=1; su.laugh=0; su.shut=0; su.smile=1 }
  [SU,RM,MG].forEach(c=>c.draw());

  // ---- the laptop + the HDMI cable ----
  lapG.setAttribute("transform",`translate(${lapX},${TABLE_Y+6})`);
  cable.setAttribute("d",`M${lapX+90} ${TABLE_Y+2} Q${lapX+180} ${TABLE_Y-40} ${TVX+TVW-30} ${TABLE_Y-6}`);

  // ---- the wall screen ----
  idleG.style.display=share?"none":""; scoreG.style.display=share&&!login?"":"none"; loginG.style.display=login&&!live?"":"none"; dashG.style.display=live?"":"none";
  shareB.setAttribute("opacity",share&&!live?1:0); ctG.setAttribute("opacity",share?1:0);
  {const n=T<b.err1?Math.floor(clamp((T-b.login)/0.4)*9):T<b.err2?Math.floor(clamp((T-b.err1-0.05)/0.3)*9):Math.floor(clamp((T-b.err2-0.05)/0.3)*9);
   pwT.textContent=login?"•".repeat(n):"";
   const err=T>=b.err2?"❌ Wrong password (2/3)":T>=b.err1?"❌ Wrong password (1/3)":"";
   errT.textContent=T<b.lock?err:""; const sh=(T>=b.err1&&T<b.err1+0.2)||(T>=b.err2&&T<b.err2+0.2)?Math.sin(T*90)*8:0;
   pwBox.setAttribute("transform",`translate(${sh},0)`); pwBox.setAttribute("stroke",err?"#E53935":"#B0BEC5");
   lockG.setAttribute("opacity",T>=b.lock?1:0); lockG.setAttribute("transform",`translate(${TVW/2},${225}) scale(${Math.max(0.01,pop(T,b.lock,0.25))}) translate(${-TVW/2},${-225})`);
   const capsOn=!(t>=b.capsOff&&reactOn)&&!(t>=b.c10); capsG.setAttribute("opacity",capsOn?1:0.15);
   const cr=T>=b.caps&&T<b.crk+1.2; capsRing.setAttribute("opacity",cr?0.6+0.4*Math.abs(Math.sin(T*8)):0); capsRing.setAttribute("r",40+(cr?Math.sin(T*8)*4:0));
   capsBg.setAttribute("fill",cr&&Math.sin(T*16)>0?"#FFCA28":"#FFE082")}
  BARS.forEach(([rc,h],k)=>{const g=back((T-b.live-k*0.06)/0.35)*h*230; rc.setAttribute("height",Math.max(0,g)); rc.setAttribute("y",360-Math.max(0,g))});
  liveG.setAttribute("transform",`translate(465,98) scale(${Math.max(0.01,pop(T,b.live+0.1,0.3))}) translate(-465,-98)`);
  // the client's chat messages (text only)
  {let msg="", t0=0; if(T>=b.chat1&&T<b.login){msg="Nice score 🏏🙂"; t0=b.chat1}
   if(T>=b.chat2&&T<b.live){msg="Can Ramesh do the demo please? 🙏"; t0=b.chat2} if(T>=b.chat3&&t<b.c10){msg="Excellent! 👏👏"; t0=b.chat3}
   chatG.setAttribute("opacity",msg?clamp((T-t0)/0.1):0); if(msg&&chatT.textContent!==msg) chatT.textContent=msg;
   if(msg){const w=chatT.getComputedTextLength()+40; chatR.setAttribute("width",Math.max(150,w))}
   chatG.setAttribute("transform",`translate(0,${msg?(1-out((T-t0)/0.2))*30:0})`)}
  {const s_=Math.floor(Math.max(0,T)+95); tmr.textContent=`${String(Math.floor(s_/60)).padStart(2,"0")}:${String(s_%60).padStart(2,"0")}`}
  scrFlash.setAttribute("opacity",[b.share,b.login,b.live].reduce((a,t0)=>Math.max(a,t>=t0&&t<t0+0.14?0.8*(1-(t-t0)/0.14):0),0));

  // ---- the FAAAH burst behind Ramesh ----
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx},${hy}) scale(${0.62*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx},${hy-190}) scale(${0.55*k}) rotate(-6)`)}
  // ---- the maddela (reaction) ----
  {const on=reactOn&&t<b.card0; drumG.setAttribute("opacity",on?1:0);
   const hit=[b.drum,b.drum+0.18,b.crack].reduce((a,t0)=>Math.max(a,t>=t0&&t<t0+0.12?1-(t-t0)/0.12:0),0);
   drumG.setAttribute("transform",`translate(${690},${TOP-150}) scale(${0.85*Math.max(0.01,back((t-b.drum)/0.25))*(1-0.06*hit)},${0.85*Math.max(0.01,back((t-b.drum)/0.25))*(1+0.04*hit)}) rotate(${-4+(t>=b.crack?Math.sin((t-b.crack)*30)*3*Math.exp(-(t-b.crack)*4):0)})`);
   crackP.setAttribute("opacity",t>=b.crack?1:0); crackP.setAttribute("stroke-dasharray","400"); crackP.setAttribute("stroke-dashoffset",400*(1-clamp((t-b.crack)/0.12)));
   drumT.setAttribute("opacity",t>=b.crack?1:0); drumT.setAttribute("transform",`translate(-60,-150) scale(${Math.max(0.01,pop(t,b.crack,0.25))}) translate(60,150)`)}

  // ---- props + effects in the room ----
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  {const [hx,hy]=MG.headW(); const on=(T>=b.login&&T<b.s5)||sweat; swG.setAttribute("opacity",on?1:0); swG.setAttribute("transform",`translate(${hx+70},${hy-80+fract(t*1.4)*60}) scale(${S85})`)}
  // the wall clock: 9:00 PM, the second hand ticking
  {const mn=21*60+Math.floor(T)/60; hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${Math.floor(T)*6})`)}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const HY=H85-392*S85, TVC=[TVX+TVW/2,TVY+TVH/2];
  const WIDE=focus(0.88,505,1020,540,1000), TVS=focus(1.45,TVC[0],TVC[1],540,830);
  const MGS=focus(1.45,MG_X-90,HY+110,540,1000), TWO=focus(1.25,(SUR_X+RAM_IN)/2+30,HY+110,540,1000), TRI=focus(0.95,560,1060,540,1000);
  const shots=[
    [0,TRI],                                                                               // the grab: manager, laptop, Ramesh
    [b.m0+0.5,MGS,0.3],                                                                    // 'move aside! I'll give the demo!'
    [b.demo,focus(1.6+pu(b.demo,0.1),MG_X-80,HY+90,540,1000,-1.5),0.05],                   // STAMP punch-in
    [b.r1,focus(1.5,RAM_IN+20,HY+90,540,1000),0.2],                                        // Ramesh: 'practice?'
    [b.m2,MGS,0.2],                                                                        // '20 years experience!'
    [b.exp,focus(1.6+pu(b.exp,0.08),MG_X-90,HY+90,540,1000,1.5),0.05],                     // sparkle
    [b.share-0.02,TVS,0.12],                                                               // SHARE: the cricket score
    [b.chat1+0.25,focus(2.0,RAM_IN,HY+20,540,940),0.1],                                    // Ramesh's side-eye
    [b.m3,focus(1.7,MG_X-60,HY+60,540,960),0.12],                                          // 'a new feature!' (sweat)
    [b.login-0.02,TVS,0.12],                                                               // the login: WRONG x2
    [b.lock,focus(1.6+pu(b.lock,0.12),TVC[0],TVC[1],540,830,-1.5),0.04],                   // LOCKED
    [b.m4,focus(1.3,MG_X-110,HY+130,540,1000),0.2],                                        // 'slow! weak! dead!'
    [b.s5,TWO,0.2],                                                                        // Suresh: 'Caps Lock is on'
    [b.caps,focus(2.3,TVX+418,TVY+227,540,760),0.15],                                      // the CAPS LOCK indicator
    [b.crk,WIDE,0.15],                                                                     // crickets: everyone
    [b.m6,MGS,0.15],                                                                       // 'a bug in Ramesh's code!'
    [b.faaah-0.1,focus(2.5,RAM_IN,HY+30,540,930),0.08],                                    // FAAAH: Ramesh
    [b.chat2-0.05,TVS,0.15],                                                               // the client: 'Can Ramesh do the demo?'
    [b.slide,TRI,0.2],                                                                     // Ramesh at the laptop
    [b.live,TVS,0.12],                                                                     // DEMO LIVE, 'Excellent!'
    [b.m7,focus(1.4,MG_X-60,HY+110,540,1000),0.2],                                         // 'my team... my training!'
    [b.rim,WIDE,0.12],                                                                     // the rimshot: everyone
    [b.r8,focus(1.6,RAM_LAP,HY+80,540,990),0.2],                                           // the punch, to camera
    [b.react,TRI,0.01],                                                                    // the reaction: the maddela, the manager, the high five
    [b.c10,focus(1.0,420,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.demo,0.25,14); shake(b.lock,0.35,18); shake(b.slap,0.2,10); shake(b.faaah,0.3,14); shake(b.frz,0.12,10); shake(b.crack,0.25,14); shake(b.five,0.12,8); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  // sparkles round 20 YRS EXPERIENCE (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.exp&&t<b.exp+1.0; const a=i/8*Math.PI*2+(t-b.exp)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.exp-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*360},${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.exp+i*0.04,0.25))*0.9}) rotate(${(t-b.exp)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.15; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cDemo"); const on=t>=b.demo&&t<b.m2; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.demo)/0.12))}) rotate(-4deg)` }}
  schip("cExp",t>=b.exp&&t<b.share,540,340,b.exp,2,1);
  schip("cFeat",t>=b.feat&&t<b.login,540,340,b.feat,-3);
  // the blame list (L5) -> Suresh flips Wi-Fi to FULL
  {const show_=(id,t0,html)=>{const e=$(id); const on=t>=t0&&t<b.crk; e.style.opacity=on?1:0; if(on){ if(e.innerHTML!==html) e.innerHTML=html; e.style.transform=`scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${id==="k2"?2:-2}deg)` }};
   show_("k1",b.slow,'💻 <span class="n">SLOW</span> ❌'); show_("k2",b.weak,t>=b.full?'📶 <span class="n">FULL</span> ✅':'📶 <span class="n">WEAK</span> ❌'); show_("k3",b.mouse,'🖱️ <span class="n">DEAD</span> ❌');
   $("k2").className="kc"+(t>=b.full?" co":"")}
  schip("cCaps",t>=b.caps&&t<b.m6,540,330,b.caps,-2,1+0.05*Math.sin(t*20));
  schip("cBug",t>=b.blame&&t<b.faaah-0.05,540,340,b.blame,3);
  schip("cTrain",t>=b.train&&t<b.r8,540,340,b.train,-2);
  // the DEMO REPORT card (reaction)
  {const on=reactOn&&t<b.card0; const e=$("inv"); e.style.opacity=on?clamp((t-b.inv)/0.1):0; e.style.transform=`scale(${Math.max(0.01,back((t-b.inv)/0.3))}) rotate(-1.5deg)`;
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
   add(b.demo,0.1,0.35,"#FFE082"); add(b.exp,0.1,0.25,"#FFF59D"); add(b.lock,0.12,0.45,"#FF5A3C"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.crack,0.1,0.35,"#FFE066"); add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===8?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
