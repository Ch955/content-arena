// Office Politics Ep 10 "వర్క్ ఫ్రమ్ ఆఫీస్!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 9's world.js).
// ONE set: Ep 4/6/7/8/9's office MEETING ROOM (table, window, the wall clock at 9:00 AM) with a big wall screen for the Monday
// 9:00 AM video call (a generic call screen: no app name, no logo). The manager is only on the screen: camera OFF (an 'M' avatar),
// then, after the mistaken click, his living room: the sofa, the kitchen counter and a pressure cooker on the stove.
// Beats: Ramesh + Suresh hurry in for the call -> 'good morning team! from today... five days work from office!' (STAMP,
// needle-stop, eye twitch) -> DHOOM 'five days?! two hours of traffic from Miyapur!' (honks) -> 'no excuses! culture!
// productivity!' -> Suresh: 'sir, your camera is off... where are you?' -> 'me? in a client meeting... very busy!' -> a pressure-
// cooker WHISTLE through his mic (Ramesh's side-eye) -> 'that's... the coffee machine at the client's office!' (crickets; silent
// follow tap) -> Suresh: 'turn on the camera once... we'll see the client office!' -> the cursor aims at MUTE, slips, clicks
// CAMERA: the manager at home in shirt + tie + checked shorts, the cooker behind him -> FAAAH -> 'this... is my home office! for
// managers... hybrid policy!' (rimshot) -> the punch to camera 'one doubt... is your client... the cooker?' -> FREEZE -> 0.3 s
// silence -> reaction: the cooker whistles back (the client answers), the manager fakes a frozen screen ('connection unstable')
// and LEAVES the meeting; the MINUTES OF MEETING card; high five -> ending card -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","మా boss కూడా 'client call' 😂","#1E88E5",40,1285],["Divya","Cooker = client 🍲😭","#D81B60",560,1285],["Teja","@office_buddy ఇది చూడు 😂","#2E7D32",230,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85);
const SUR_X=30, RAM_IN=280;                               // meeting room: Suresh, Ramesh
const TABLE_Y=1330, TOP=TABLE_Y+16;
const TVX=440, TVY=330, TVW=620, TVH=440;                  // the wall screen (world)
const MH_X=240, MH_Y=322, MH_S=0.50;                       // the manager at home (screen-local)
const CK_X=535, CK_B=240;                                  // the pressure cooker on the stove (screen-local)
// local-unit hand aim (like the rig's own hL/hR): lx, ly in the character's own units
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);

// ===== MEETING ROOM =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#EAF3F8"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#B7C6D3"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#CDD7E0"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#BCC8D3","stroke-width":4},W);
// a tall window strip on the left (morning light)
el("rect",{x:-300,y:360,width:230,height:520,rx:10,fill:"#BFE3F5",stroke:"#56616C","stroke-width":12},W);
el("line",{x1:-185,y1:360,x2:-185,y2:880,stroke:"#56616C","stroke-width":8},W);
[[-280,400,-230,860],[-160,400,-110,860]].forEach(([x1,y1,x2,y2])=>el("polygon",{points:`${x1},${y1} ${x1+22},${y1} ${x2+22},${y2} ${x2},${y2}`,fill:"#FFFFFF",opacity:.4},W));
// the wall clock (Monday morning, 9:00 AM)
const CLK_X=150, CLK_Y=520, CLK_S=0.72;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);

// ===== THE WALL SCREEN (the video call) =====
const tvG=el("g",{transform:`translate(${TVX},${TVY})`},W);
el("rect",{x:-18,y:-18,width:TVW+36,height:TVH+36,rx:16,fill:"#1B1F27",stroke:INK,"stroke-width":6},tvG);
el("circle",{cx:TVW/2,cy:TVH+9,r:4,fill:"#66BB6A"},tvG);
{const c=el("clipPath",{id:"tvClip"},defs); el("rect",{x:0,y:0,width:TVW,height:TVH},c)}
const scrG=el("g",{"clip-path":"url(#tvClip)"},tvG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#262D3A"},scrG);
// -- camera OFF: the 'M' avatar (a speaking ring while he talks; sound waves for the whistle)
const offG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#2B3340"},offG);
const AVX=TVW/2, AVY=212;
const avRing=el("circle",{cx:AVX,cy:AVY,r:98,fill:"none",stroke:"#43A047","stroke-width":10,opacity:0},offG);
el("circle",{cx:AVX,cy:AVY,r:80,fill:"#7B1E2B",stroke:"#FFFFFF","stroke-width":5},offG);
txt("M",{x:AVX,y:AVY+33,"font-family":"Anton","font-size":92,"text-anchor":"middle",fill:"#FFFFFF"},offG);
const waveG=el("g",{opacity:0},offG);
[-1,1].forEach(s=>[0,1,2].forEach(k=>el("path",{d:`M${AVX+s*(118+k*30)} ${AVY-44-k*16} Q${AVX+s*(142+k*34)} ${AVY} ${AVX+s*(118+k*30)} ${AVY+44+k*16}`,fill:"none",stroke:"#FFB300","stroke-width":9,"stroke-linecap":"round"},waveG)));
el("rect",{x:14,y:TVH-104,width:262,height:40,rx:8,fill:"rgba(0,0,0,.55)"},offG);
txt("Manager · camera off",{x:28,y:TVH-76,"font-family":"InterB","font-weight":800,"font-size":22,fill:"#FFFFFF"},offG);
// -- camera ON: his living room + kitchen
const homeG=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#F2D7A6"},homeG);
el("rect",{x:0,y:338,width:TVW,height:TVH-338,fill:"#C9A27A"},homeG);
el("line",{x1:0,y1:338,x2:TVW,y2:338,stroke:"#8D6E63","stroke-width":6},homeG);
el("rect",{x:34,y:70,width:140,height:140,rx:6,fill:"#BFE3F5",stroke:"#8D6E63","stroke-width":8},homeG);
el("line",{x1:104,y1:70,x2:104,y2:210,stroke:"#8D6E63","stroke-width":6},homeG);
el("path",{d:"M22 60 Q40 140 30 222 L62 222 Q68 140 58 60 Z",fill:"#E57373",stroke:INK,"stroke-width":3},homeG);
el("path",{d:"M186 60 Q168 140 178 222 L146 222 Q140 140 150 60 Z",fill:"#E57373",stroke:INK,"stroke-width":3},homeG);
el("line",{x1:14,y1:60,x2:196,y2:60,stroke:"#6D4C41","stroke-width":7,"stroke-linecap":"round"},homeG);
// the sofa (behind him)
el("rect",{x:96,y:196,width:298,height:120,rx:26,fill:"#8E3B46",stroke:INK,"stroke-width":5},homeG);
el("rect",{x:76,y:286,width:338,height:64,rx:18,fill:"#A84B57",stroke:INK,"stroke-width":5},homeG);
el("rect",{x:60,y:236,width:48,height:118,rx:20,fill:"#7A2F39",stroke:INK,"stroke-width":5},homeG);
el("rect",{x:378,y:236,width:44,height:118,rx:20,fill:"#7A2F39",stroke:INK,"stroke-width":5},homeG);
el("rect",{x:312,y:226,width:62,height:56,rx:14,fill:"#FFD54F",stroke:INK,"stroke-width":4,transform:"rotate(-12 343 254)"},homeG);
// the kitchen counter (right): tiles, the cabinet, the stove and the PRESSURE COOKER
el("rect",{x:426,y:120,width:200,height:130,fill:"#ECEFF1",stroke:INK,"stroke-width":4},homeG);
for(let x=426;x<626;x+=40) el("line",{x1:x,y1:120,x2:x,y2:250,stroke:"#CFD8DC","stroke-width":3},homeG);
for(let y=160;y<250;y+=40) el("line",{x1:426,y1:y,x2:626,y2:y,stroke:"#CFD8DC","stroke-width":3},homeG);
el("rect",{x:424,y:262,width:210,height:190,fill:"#8D6E63",stroke:INK,"stroke-width":5},homeG);
el("line",{x1:529,y1:262,x2:529,y2:452,stroke:INK,"stroke-width":4},homeG);
el("rect",{x:414,y:248,width:226,height:16,fill:"#5D4037",stroke:INK,"stroke-width":4},homeG);
el("rect",{x:CK_X-62,y:CK_B-2,width:124,height:12,rx:4,fill:"#212121"},homeG);
const flameG=el("g",{},homeG);
el("path",{d:`M${CK_X-26} ${CK_B} Q${CK_X-19} ${CK_B-12} ${CK_X-12} ${CK_B} Q${CK_X} ${CK_B-16} ${CK_X+12} ${CK_B} Q${CK_X+19} ${CK_B-12} ${CK_X+26} ${CK_B} Z`,fill:"#42A5F5"},flameG);
const ckG=el("g",{transform:`translate(${CK_X},${CK_B})`},homeG);
el("rect",{x:-150,y:-74,width:100,height:13,rx:6,fill:"#212121",stroke:INK,"stroke-width":3},ckG);
el("path",{d:"M-46 -2 L-50 -58 Q-50 -64 -44 -64 L44 -64 Q50 -64 50 -58 L46 -2 Z",fill:"#B0BEC5",stroke:INK,"stroke-width":4},ckG);
el("rect",{x:-36,y:-44,width:72,height:6,rx:3,fill:"#FFFFFF",opacity:.55},ckG);
el("rect",{x:-56,y:-76,width:112,height:15,rx:6,fill:"#90A4AE",stroke:INK,"stroke-width":4},ckG);
el("path",{d:"M-42 -76 Q0 -100 42 -76 Z",fill:"#CFD8DC",stroke:INK,"stroke-width":4},ckG);
const wtG=el("g",{transform:"translate(0,-94)"},ckG);
el("rect",{x:-3,y:-8,width:6,height:12,fill:"#455A64"},wtG); el("rect",{x:-11,y:-26,width:22,height:20,rx:6,fill:"#263238",stroke:INK,"stroke-width":3},wtG);
const steam=[]; for(let k=0;k<8;k++) steam.push(el("circle",{r:10,fill:"#FFFFFF",opacity:0},homeG));
const wheeT=txt("WHEEE!",{x:CK_X-70,y:122,"font-family":"Anton","font-size":46,"letter-spacing":2,"text-anchor":"middle",fill:"#E53935",stroke:INK,"stroke-width":7,"paint-order":"stroke",opacity:0},homeG);
// the FAAAH burst (behind him, inside the screen)
const burst=el("g",{},homeG), burstT=el("g",{});
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
// the manager at home: his own shirt + tie on top, Ep 5's checked shorts + bare shins below
const MGH=makeManager(homeG,true,{legs:{bare:true,pant:"#3F51B5",check:"#9FA8DA"}});
homeG.appendChild(burstT);
// -- the fake freeze: pixel blocks + the left-meeting black
const glG=el("g",{opacity:0},scrG); const GL=[];
for(let k=0;k<44;k++){const x=Math.floor(hash(k)*TVW/30)*30, y=44+Math.floor(hash(k+50)*(TVH-90)/30)*30;
  GL.push(el("rect",{x,y,width:30+30*Math.floor(hash(k+9)*3),height:30,fill:["#00E5FF","#FF4081","#FFEB3B","#9E9E9E","#4CAF50"][k%5],opacity:.85},glG))}
const leftG=el("g",{opacity:0},scrG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#11151C"},leftG);
txt("Manager left the meeting",{x:TVW/2,y:TVH/2+10,"font-family":"InterB","font-weight":800,"font-size":28,"text-anchor":"middle",fill:"#90A4AE"},leftG);
// -- the call chrome: header, self view (Room 3), toolbar, toast, cursor
const hdr=el("g",{},scrG);
el("rect",{x:0,y:0,width:TVW,height:44,fill:"rgba(10,14,22,.72)"},hdr);
el("circle",{cx:22,cy:22,r:8,fill:"#E53935"},hdr);
txt("TEAM SYNC · MON 9:00 AM",{x:40,y:32,"font-family":"Anton","font-size":24,"letter-spacing":2,fill:"#FFFFFF"},hdr);
const tmr=txt("00:00",{x:TVW-16,y:31,"font-family":"InterB","font-weight":800,"font-size":20,"text-anchor":"end",fill:"#B0BEC5"},hdr);
const selfG=el("g",{transform:`translate(${TVW-176},${TVH-162})`},scrG);
el("rect",{x:0,y:0,width:164,height:100,rx:10,fill:"#CDD7E0",stroke:"#FFFFFF","stroke-width":3},selfG);
el("rect",{x:0,y:62,width:164,height:38,fill:"#A1887F"},selfG);
[[58,"#C9B8EC","#BE8A5E"],[108,"#9CCBF0","#B9805A"]].forEach(([x,sh,sk])=>{el("rect",{x:x-18,y:52,width:36,height:40,rx:10,fill:sh,stroke:INK,"stroke-width":2},selfG); el("circle",{cx:x,cy:40,r:15,fill:sk,stroke:INK,"stroke-width":2},selfG)});
el("rect",{x:6,y:72,width:70,height:22,rx:5,fill:"rgba(0,0,0,.6)"},selfG);
txt("ROOM 3",{x:14,y:89,"font-family":"Anton","font-size":16,"letter-spacing":1,fill:"#FFFFFF"},selfG);
const tbG=el("g",{},scrG);
el("rect",{x:0,y:TVH-50,width:TVW,height:50,fill:"rgba(10,14,22,.8)"},tbG);
const MIC=[TVW/2-70,TVH-25], CAMB=[TVW/2,TVH-25], LEAVE=[TVW/2+80,TVH-25];
el("circle",{cx:MIC[0],cy:MIC[1],r:19,fill:"#37474F"},tbG);
el("rect",{x:MIC[0]-6,y:MIC[1]-13,width:12,height:19,rx:6,fill:"#FFFFFF"},tbG);
el("path",{d:`M${MIC[0]-10} ${MIC[1]-2} Q${MIC[0]-10} ${MIC[1]+10} ${MIC[0]} ${MIC[1]+10} Q${MIC[0]+10} ${MIC[1]+10} ${MIC[0]+10} ${MIC[1]-2} M${MIC[0]} ${MIC[1]+10} L${MIC[0]} ${MIC[1]+15}`,fill:"none",stroke:"#FFFFFF","stroke-width":3},tbG);
const camBg=el("circle",{cx:CAMB[0],cy:CAMB[1],r:19,fill:"#C62828"},tbG);
el("rect",{x:CAMB[0]-12,y:CAMB[1]-8,width:17,height:16,rx:3,fill:"#FFFFFF"},tbG);
el("path",{d:`M${CAMB[0]+5} ${CAMB[1]-3} L${CAMB[0]+13} ${CAMB[1]-8} L${CAMB[0]+13} ${CAMB[1]+8} L${CAMB[0]+5} ${CAMB[1]+3} Z`,fill:"#FFFFFF"},tbG);
const camSl=el("line",{x1:CAMB[0]-13,y1:CAMB[1]-12,x2:CAMB[0]+13,y2:CAMB[1]+12,stroke:"#FFFFFF","stroke-width":4,"stroke-linecap":"round"},tbG);
el("rect",{x:LEAVE[0]-28,y:LEAVE[1]-16,width:56,height:32,rx:16,fill:"#E53935"},tbG);
el("path",{d:`M${LEAVE[0]-14} ${LEAVE[1]+3} Q${LEAVE[0]} ${LEAVE[1]-9} ${LEAVE[0]+14} ${LEAVE[1]+3}`,fill:"none",stroke:"#FFFFFF","stroke-width":5,"stroke-linecap":"round"},tbG);
const toastG=el("g",{opacity:0},scrG);
const toastR=el("rect",{x:0,y:58,width:10,height:46,rx:23,fill:"rgba(16,20,30,.9)",stroke:"#FFE066","stroke-width":3},toastG);
const toastT=txt("",{x:TVW/2,y:89,"font-family":"InterB","font-weight":800,"font-size":24,"text-anchor":"middle",fill:"#FFFFFF"},toastG);
const scrFlash=el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#FFFFFF",opacity:0},scrG);
const curG=el("g",{opacity:0},scrG);
el("path",{d:"M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z",fill:"#FFFFFF",stroke:INK,"stroke-width":3,"stroke-linejoin":"round"},curG);
const clickRing=el("circle",{r:10,fill:"none",stroke:"#FFE066","stroke-width":4,opacity:0},scrG);

// ---------- people (in the room) ----------
const people=el("g",{},W);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
// the meeting table (in front of everyone) + the conference speaker + Ramesh's mug (put down after the DHOOM)
const tableG=el("g",{},W);
el("rect",{x:-760,y:TABLE_Y+30,width:1820,height:420,fill:"#6D4C41",stroke:INK,"stroke-width":7},tableG);
el("path",{d:`M-800 ${TABLE_Y+34} L-760 ${TABLE_Y-6} L1060 ${TABLE_Y-6} L1100 ${TABLE_Y+34} Z`,fill:"#A1887F",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},tableG);
el("line",{x1:-760,y1:TABLE_Y+80,x2:1060,y2:TABLE_Y+80,stroke:"#5D4037","stroke-width":6},tableG);
{const sp=el("g",{transform:`translate(640,${TOP})`},tableG); el("ellipse",{cx:0,cy:-8,rx:70,ry:16,fill:"#37474F",stroke:INK,"stroke-width":5},sp); el("ellipse",{cx:0,cy:-14,rx:54,ry:10,fill:"#546E7A"},sp);
 [-24,0,24].forEach(x=>el("circle",{cx:x,cy:-14,r:3,fill:"#90A4AE"},sp))}
const tblMug=el("g",{},tableG); {const g=el("g",{transform:`scale(${S85})`},tblMug); mugShape(g)}
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
const twitchFx=el("g",{opacity:0},W); [0,1,2].forEach(k=>el("path",{d:`M${-28+k*28} -30 L${-34+k*34} -58`,stroke:INK,"stroke-width":6,"stroke-linecap":"round"},twitchFx));
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const qG=el("g",{opacity:0},W); txt("❓",{x:0,y:0,"font-size":70,"text-anchor":"middle"},qG);   // Suresh, lost, at the whistle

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
  B.walk0=0.0; B.walk1=0.95; B.titleIn=0.45; B.hookOff=W0(0,2)-0.15;
  B.m0=S(0)-0.05; B.wfo=W0(0,2)+0.02; B.ns=E(0)+0.08; B.twitch=E(0)+0.2;          // L1 'from today... five days work from office' (STAMP) -> needle-stop + eye twitch
  B.dhoom=S(1)-0.02; B.traf=W0(1,2)-0.05; B.traf2=W0(1,3)-0.05;                  // L2 DHOOM 'five days?!' -> Miyapur -> '2 hours of traffic' (honks)
  B.m2=S(2)-0.05; B.cult=W0(2,2)-0.03; B.prod=W0(2,3)-0.03;                      // L3 'no excuses! culture! productivity!'
  B.s3=S(3)-0.05; B.camOff=W0(3,2)+0.05;                                         // L4 Suresh: 'your camera is off... where are you?'
  B.m4=S(4)-0.05; B.client=W0(4,1); B.whistle=E(4)+0.1; B.whistleE=B.whistle+0.95; B.side=B.whistle+0.35;   // L5 'client meeting... very busy!' -> the cooker WHISTLE
  B.m5=S(5)-0.05; B.coffee=W0(5,3)-0.03; B.crk=E(5)+0.08;                        // L6 'the coffee machine at the client's office!' -> crickets
  B.fol0=E(5)+0.7; B.tFol=E(5)+1.2; B.fol1=E(5)+1.8;                             // silent follow tap
  B.s6=S(6)-0.05; B.eager=W0(6,3)-0.05;                                          // L7 Suresh: 'turn on the camera once... we'll see the client office!'
  B.cur0=E(6)+0.05; B.click=E(6)+0.7; B.camOn=B.click+0.06; B.faaah=B.camOn+0.14; B.faaahE=B.faaah+1.1;   // the cursor: MUTE... slips... CAMERA ON -> FAAAH
  B.m7=S(7)-0.05; B.tie=W0(7,1); B.hyb=W0(7,3)-0.03; B.rim=E(7)+0.08;            // L8 'this is my home office! for managers... hybrid policy!' -> rimshot
  B.r8=S(8)-0.05; B.knife=S(8)+2.1;                                              // L9 PUNCH
  B.frz=E(8)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.whis2=B.react+0.05; B.inv=B.react+0.25; B.glitch=B.react+0.65; B.left=B.react+1.25; B.five=B.react+1.4; B.food=B.react+1.05;
  B.troms=B.react+0.95; B.laugh=B.react+0.85; B.sting=B.react+1.1; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.card1=S(9)-0.08;
  B.c10=S(9)-0.1; B.tCm=W0(9,1); B.endSting=E(9)-0.3; B.end0=E(9)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("టీమ్! ","టీమ్!<br>").replace("నుండి... ","నుండి...<br>").replace("ఆ?! ","ఆ?!<br>").replace("రోజూ... ","రోజూ...<br>")
  .replace("ఎక్స్‌క్యూసెస్! ","ఎక్స్‌క్యూసెస్!<br>").replace("ఉంది... ","ఉంది...<br>").replace("ఉన్నా... ","ఉన్నా...<br>").replace("ఆఫీస్‌లో... ","ఆఫీస్‌లో...<br>")
  .replace("చేయండి... ","చేయండి...<br>").replace("ఆఫీస్! ","ఆఫీస్!<br>").replace("డౌట్... ","డౌట్...<br>").replace("ఉంటారా? ","ఉంటారా?<br>");
const handW=(C,side)=>{const k=C.st, h=side==="L"?k.hL:k.hR; return [k.x+h[0]*k.s, k.y-k.hop+h[1]*k.s*(k.squash||1)]};

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const camOn=T>=b.camOn, gone=T>=b.left, fakeFrz=T>=b.glitch&&T<b.left;
  const mT=fakeFrz?b.glitch:T;                                   // the manager's fake freeze: HIS picture stops, the cooker's steam doesn't
  const r=R(RM,"ramesh",RAM_IN,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85), m=R(MGH,"manager",MH_X,MH_Y,MH_S,mT);
  if(fakeFrz) m.blink=0;
  // defaults: both look up at the wall screen
  r.look=0.7; r.lookY=-0.5; su.look=0.8; su.lookY=-0.5; su.smile=1; su.brow="u";
  m.look=0; m.smile=0; m.brow="n";
  let crk=0, twK=0, q=0, mugOn=t<b.dhoom+0.25;

  // ---- intro: Ramesh (coffee mug) + Suresh (notepad) hurry in for the 9:00 AM call ----
  {const k=clamp((T-b.walk0)/(b.walk1-b.walk0)), st_=Math.sin(k*Math.PI*4);
   su.x=lerp(SUR_X-380,SUR_X,out(k)); su.walk=k<1?st_*0.5:0; su.hop=k<1?Math.abs(st_)*6:0; su.sweat=k<1?0.5:0; su.itemL="notepad";
   r.x=lerp(RAM_IN-440,RAM_IN,out(k)); r.walk=k<1?-st_*0.5:0; r.hop=k<1?Math.abs(st_+0.4)*5:0; r.sweat=k<1?0.6:0; r.look=k<1?0.9:0.7; r.lookY=k<1?0:-0.5}
  AL_(SU,"L",-50,-200);                                                         // Suresh holds his notepad up
  if(mugOn){ r.item="mug"; AL_(RM,"R",90,-200) }
  // L1 'good morning team! from today... five days WORK FROM OFFICE!' (camera off) -> the stamp; both freeze; needle-stop + eye twitch
  if(t>=b.wfo){ r.gasp=1; r.wide=1; su.gasp=1; su.wide=1; su.smile=0 }
  if(t>=b.ns&&t<b.dhoom){ twK=1; r.twitch=1; r.blank=1; r.gasp=0; r.wide=0; r.brow="a"; r.look=0; r.lookY=0; r.squash=1-0.01*Math.sin(t*50); r.headRot=Math.sin(t*40)*1.5 }
  // L2 DHOOM 'five days?!' -> 'from Miyapur, every day... two hours of traffic!'
  if(T>=b.dhoom){ r.twitch=0; r.blank=0; r.gasp=1; r.wide=1; r.sweat=1; r.brow="u"; r.look=0.7; r.lookY=-0.3; r.headRot=0; r.spread=1; AL_(RM,"L",-210,-390); AL_(RM,"R",210,-390);
    su.gasp=1; su.wide=1 }
  if(t>=b.traf){ r.gasp=0; r.wide=0; r.spread=0; r.brow="w"; r.look=0.4; r.lookY=0; AL_(RM,"R",120,-300); AL_(RM,"L",-62,-66); su.gasp=0; su.wide=0; su.sad=1 }
  if(t>=b.traf2){ r.sad=1; r.brow="w"; AL_(RM,"R",30,-420); r.headRot=4; r.sweat=1 }                    // hand on the forehead
  // L3 'no excuses! culture! productivity!' -- Ramesh rolls his eyes, Suresh nods along
  if(t>=b.m2){ r.sad=0; r.headRot=0; AL_(RM,"R",62,-66); r.look=0.2; r.lookY=-1; r.brow="n"; r.sweat=0; su.sad=0; su.smile=1 }
  if(t>=b.cult&&t<b.s3) bobble(su,t,0.5);
  // L4 Suresh: 'sir... your camera is off... where are you?' -- points at the screen, innocent
  if(t>=b.s3){ su.look=0.9; su.lookY=-0.6; su.smile=1; su.brow="u"; su.headRot=4; r.look=0.7; r.lookY=-0.5 }
  if(t>=b.camOff&&t<b.m4+0.3){ su.spread=1; AL_(SU,"R",150,-480) }
  // L5 'me? client meeting... very busy!' -> the cooker WHISTLE through his mic: Suresh lost, Ramesh's slow side-eye to camera
  if(t>=b.whistle&&t<b.m5+0.4){ su.gasp=1; su.smile=0; su.look=Math.sin(t*9)*0.9; su.lookY=-0.2; q=t<b.whistle+1.2?1:0 }
  if(t>=b.side&&t<b.crk){ r.look=0; r.lookY=0; r.brow="q"; r.smirk=1; r.headRot=-4 }
  // L6 'that... that's the coffee machine at the client's office!' -> crickets + blank stares
  if(t>=b.m5+0.4){ su.gasp=0; su.look=0.8; su.lookY=-0.5 }
  if(t>=b.crk&&t<b.s6){ crk=t<b.crk+1.1?1:0; r.blank=1; su.blank=1; r.smirk=0; r.headRot=0 }
  // L7 Suresh, eager: 'sir, turn on the camera once... we'll see the client office!' (hands together, a little hop)
  if(t>=b.s6){ su.smile=1; su.brow="u"; su.look=0.9; su.lookY=-0.6; AL_(SU,"L",10,-250); AL_(SU,"R",30,-250); su.itemL="";
    if(t>=b.eager){ su.hop=Math.abs(Math.sin((t-b.eager)*10))*12*Math.exp(-(t-b.eager)*1.5) }
    r.smirk=1; r.look=0.7; r.lookY=-0.5 }
  // the mistaken click -> CAMERA ON: the manager at home (shirt + tie + checked shorts), reaching for the laptop -> FAAAH
  if(camOn){ su.hop=0; su.gasp=1; su.wide=1; su.smile=0; r.gasp=1; r.wide=1; r.smirk=0;
    m.look=0.2; m.lookY=0.3; m.gasp=0; AL_(MGH,"R",150,-240); AL_(MGH,"L",-62,-66) }
  if(T>=b.faaah-0.12&&t<b.m7){ m.gasp=1; m.wide=1; m.sweat=1; m.moBristle=1; m.look=0; m.lookY=0; m.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.12)/0.25)*Math.PI*0.5);
    AL_(MGH,"L",-70,-330); AL_(MGH,"R",70,-330) }                                    // hands to his cheeks
  // L8 'th... this is my home office! for managers... hybrid policy!' -- straightens his tie, then a smug finger up
  if(t>=b.m7){ m.gasp=0; m.wide=0; m.moBristle=0; m.sweat=0.6; m.brow="u"; m.look=0; AL_(MGH,"L",-12,-280); AL_(MGH,"R",14,-262); r.gasp=0; r.wide=0; r.blank=1; su.gasp=0; su.wide=0; su.blank=1 }
  if(t>=b.tie){ m.sweat=0; m.smile=1; m.brow="n" }
  if(t>=b.hyb){ m.smile=0; m.smirk=1; m.headRot=-4; m.spread=1; AL_(MGH,"R",150,-420); AL_(MGH,"L",-62,-66) }
  if(t>=b.rim&&t<b.r8){ m.nod=Math.sin(t*12)*5; r.blank=1; su.blank=1 }
  // L9 PUNCH: Ramesh to the camera
  if(t>=b.r8){ r.blank=0; su.blank=0; r.look=0; r.lookY=0; r.smile=0; r.smirk=0; r.brow="q"; r.headRot=-3; su.look=0.9; su.lookY=-0.5; su.smile=0; su.gasp=0;
    m.smirk=1; m.nod=0; m.spread=0; AL_(MGH,"R",62,-66);
    if(t>=b.knife){ r.smirk=1; m.smirk=0; m.gasp=1; m.wide=1 } }
  let whis=0;
  if(T>=b.whistle&&T<b.whistleE) whis=1;                                                  // (unseen: camera off)
  if(reactOn){ // the reaction: the cooker whistles back (the client answers), the fake freeze, LEFT; Suresh laughs; high five
    const rk=t-b.react; whis=t<b.whis2+0.85?1:0;
    m.gasp=1; m.wide=1; m.look=0.9; m.lookY=-0.3; m.headRot=6; m.sweat=1; m.moDroop=clamp((rk-0.2)/0.4);
    r.smirk=1; r.brow="q"; r.look=0.6; r.lookY=-0.4;
    su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t>=b.five-0.25){ const k=clamp((t-b.five+0.25)/0.25), mx=(RAM_IN+SUR_X)/2, my=H85-300*S85; RM.aim("L",lerp(RAM_IN-80,mx+10,k),lerp(H85-100,my,k)); SU.aim("R",lerp(SUR_X+80,mx-10,k),lerp(H85-100,my,k)); r.smile=1; r.smirk=0 } }
  if(t>=b.c10){ r.smile=1; su.laugh=0; su.shut=0; su.smile=1 }
  [SU,RM,MGH].forEach(c=>c.draw());

  // ---- the wall screen ----
  offG.style.display=camOn?"none":""; homeG.style.display=camOn?"":"none";
  {const tk=talkOf("manager",T); avRing.setAttribute("opacity",!camOn&&tk>0.05?0.35+0.65*tk:0); avRing.setAttribute("r",98+tk*10);
   avRing.setAttribute("stroke",whis&&!camOn?"#FFB300":"#43A047");
   waveG.setAttribute("opacity",!camOn&&whis?0.6+0.4*Math.abs(Math.sin(t*20)):0)}
  // the cooker: the weight jiggles and steam jets while it whistles; a lazy wisp otherwise
  {const on=camOn&&whis; wtG.setAttribute("transform",`translate(0,${-94-(on?Math.abs(Math.sin(t*38))*5:0)}) rotate(${on?Math.sin(t*46)*16:Math.sin(t*3)*2})`);
   steam.forEach((c,k)=>{const ph=fract(t*(on?2.2:0.6)+k/steam.length), x=CK_X+Math.sin(k*2.1+t*2)*(on?10:6)+(on?ph*10:0), y=CK_B-120-ph*(on?200:80);
     c.setAttribute("cx",x); c.setAttribute("cy",y); c.setAttribute("r",(on?12:7)+ph*(on?26:14)); c.setAttribute("opacity",camOn?(1-ph)*(on?0.85:0.35):0)});
   wheeT.setAttribute("opacity",on?1:0); wheeT.setAttribute("transform",`rotate(${Math.sin(t*30)*4} ${CK_X-70} 110) translate(0,${-Math.abs(Math.sin(t*14))*6})`);
   flameG.setAttribute("opacity",0.8+0.2*Math.sin(t*25))}
  // the FAAAH burst behind him
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const hx=MH_X, hy=MH_Y-392*MH_S; const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx},${hy}) scale(${0.62*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx},${hy-150*MH_S-40}) scale(${0.5*k}) rotate(-6)`)}
  // the fake freeze (pixel blocks + 'connection unstable'), then LEFT
  glG.setAttribute("opacity",fakeFrz?1:0); if(fakeFrz) GL.forEach((g_,k)=>g_.setAttribute("opacity",hash(k*7+Math.floor(t*14))>0.45?0.85:0));
  leftG.setAttribute("opacity",gone?1:0);
  // the call chrome: the toolbar hides itself a moment after the camera comes on (auto-hide); the timer runs
  tbG.setAttribute("opacity",!camOn?1:gone?1:clamp(1-(T-b.camOn-0.6)/0.3));
  camBg.setAttribute("fill",camOn?"#37474F":"#C62828"); camSl.setAttribute("opacity",camOn?0:1);
  {const s_=Math.floor(Math.max(0,T)+42); tmr.textContent=`${String(Math.floor(s_/60)).padStart(2,"0")}:${String(s_%60).padStart(2,"0")}`}
  hdr.setAttribute("opacity",fakeFrz?0.6:1);
  // the toast
  {let msg="", t0=0; if(T>=b.camOn&&T<b.camOn+1.3){msg="📷 CAMERA ON!"; t0=b.camOn}
   if(fakeFrz){msg="⚠ Manager: connection unstable"; t0=b.glitch} if(gone&&t<b.c10){msg="👋 Manager left the meeting"; t0=b.left}
   toastG.setAttribute("opacity",msg?clamp((t-t0)/0.1):0); toastG.setAttribute("transform",`translate(0,${T<b.camOn+1.3&&!fakeFrz&&!gone?TVH-170:0})`); if(msg&&toastT.textContent!==msg){toastT.textContent=msg}
   if(msg){const w=toastT.getComputedTextLength()+44; toastR.setAttribute("x",TVW/2-w/2); toastR.setAttribute("width",w)}}
  scrFlash.setAttribute("opacity",t>=b.camOn&&t<b.camOn+0.16?0.9*(1-(t-b.camOn)/0.16):0);
  // the cursor: towards MUTE... wobbles... slips onto CAMERA... click
  {const on=t>=b.cur0&&t<b.camOn+0.35; let cx=TVW/2+150, cy=TVH-170;
   const k1=clamp((t-b.cur0)/0.35), k2=clamp((t-b.cur0-0.45)/(b.click-b.cur0-0.5));
   cx=lerp(lerp(TVW/2+150,MIC[0],ease(k1)),CAMB[0],ease(k2))+(k1>=1&&k2<=0?Math.sin(t*40)*4:0); cy=lerp(lerp(TVH-170,MIC[1],ease(k1)),CAMB[1],ease(k2));
   const dip=Math.max(0,1-Math.abs(t-b.click)/0.08);
   curG.setAttribute("opacity",on?1:0); curG.setAttribute("transform",`translate(${cx-4},${cy-4+dip*3}) scale(${1-0.15*dip})`);
   const rk=(t-b.click)/0.35; clickRing.setAttribute("opacity",rk>0&&rk<1?1-rk:0); clickRing.setAttribute("cx",CAMB[0]); clickRing.setAttribute("cy",CAMB[1]); clickRing.setAttribute("r",10+rk*30)}

  // ---- props + effects in the room ----
  tblMug.style.display=mugOn?"none":""; tblMug.setAttribute("transform",`translate(${RAM_IN+150},${TOP-6})`);
  {const [hx,hy]=RM.headW(); twitchFx.setAttribute("opacity",twK&&((t*12)%1)<0.6?1:0); twitchFx.setAttribute("transform",`translate(${hx+40*S85},${hy-60*S85}) scale(${S85})`)}
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  {const [hx,hy]=SU.headW(); qG.setAttribute("opacity",q); qG.setAttribute("transform",`translate(${hx},${hy-130+Math.sin(t*8)*6}) scale(${Math.max(0.01,pop(t,b.whistle+0.1,0.3))})`)}
  // the wall clock: Monday 9:00 AM, the second hand ticking
  {const mn=9*60+Math.floor(T)/60; hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${Math.floor(T)*6})`)}

  // ---------------- Gopi (narrator badge): tag a colleague ----------------
  const g=GOPI.st; const narOn=t>b.c10&&t<b.end0;
  Object.assign(g,{x:0,y:400*0.55+12,s:0.55,talk:talkOf("gopi",t),blink:((t*0.7)%3.1)<0.12?1:0,wink:0,look:-0.5,lookY:0,brow:"q",smile:1,headRot:Math.sin(t*2.2)*3,item:"",armL:200,armR:160,lenL:115,lenR:115,hop:0,itemRot:0});
  GOPI.draw();
  const bs=narOn?Math.max(0.001,back((t-b.c10)/0.35)):0;
  badge.setAttribute("transform",`translate(930,660) scale(${bs*0.8}) rotate(${Math.sin(t*2)*2})`); badge.style.opacity=narOn?1:0;

  // ---------------- camera ----------------
  const pu=(t0,a_=0.1,k=5)=>t>t0?a_*Math.exp(-(t-t0)*k)*clamp((t-t0)/0.04):0;
  const HY=H85-392*S85, TVC=[TVX+TVW/2,TVY+TVH/2], MHW=[TVX+MH_X,TVY+MH_Y-392*MH_S];
  const WIDE=focus(0.88,505,1020,540,1000), TVS=focus(1.45,TVC[0],TVC[1],540,830), TWO=focus(1.25,(SUR_X+RAM_IN)/2+30,HY+110,540,1000);
  const shots=[
    [0,WIDE],                                                                              // they hurry in; the call is on the wall
    [b.m0+0.6,TVS,0.35],                                                                   // 'good morning team!' (camera off)
    [b.wfo,focus(1.55+pu(b.wfo,0.1),TVC[0],TVC[1],540,830,-1.5),0.05],                     // 5 DAYS OFFICE (stamp punch-in)
    [b.ns,focus(2.4,RAM_IN,HY+10,540,930),0.06],                                           // crash zoom: the eye twitch
    [b.dhoom,focus(1.8+pu(b.dhoom,0.14),RAM_IN-15,HY+40,540,920,2),0.05],                  // DHOOM: 'five days?!'
    [b.traf,TWO,0.25],                                                                     // Miyapur traffic
    [b.m2,TVS,0.25],                                                                       // 'culture! productivity!'
    [b.cult,focus(0.93,505,880,540,930),0.3],                               // the eye roll + the nod, the screen above
    [b.s3,TWO,0.25],                                                                       // Suresh: 'your camera is off'
    [b.m4,TVS,0.25],                                                                       // 'client meeting... very busy'
    [b.whistle,focus(0.93,505,870,540,950),0.12],                                           // the WHISTLE (screen + both)
    [b.side,focus(2.0,RAM_IN,HY+20,540,940),0.12],                                         // Ramesh's side-eye to camera
    [b.m5,TVS,0.25],                                                                       // 'the coffee machine...'
    [b.crk,TWO,0.15],                                                                      // crickets: the blank stares
    [b.fol0-0.05,WIDE,0.2],                                                                // the follow tap (everyone)
    [b.s6,focus(1.3,SUR_X+120,HY+110,540,1000),0.2],                                       // Suresh, eager
    [b.cur0,focus(1.7,TVC[0],TVC[1]+120,540,900),0.25],                                    // the cursor on the toolbar
    [b.camOn-0.02,TVS,0.08],                                                               // CAMERA ON
    [b.faaah-0.1,focus(2.5,MHW[0],MHW[1]+40,540,880),0.08],                                // crash zoom: the manager at home (FAAAH)
    [b.faaahE,focus(1.7,TVX+340,TVY+235,540,930),0.25],                                   // the whole picture: shirt + tie + shorts + the cooker
    [b.rim,WIDE,0.12],                                                                     // the rimshot: everyone
    [b.r8,focus(1.6,RAM_IN,HY+80,540,990),0.2],                                            // the punch, to camera
    [b.react,focus(1.45,TVC[0],TVC[1],540,960),0.01],                                      // the reaction: the screen (the whistle, the fake freeze, LEFT)
    [b.left+0.05,TWO,0.2],                                                                 // the high five + Suresh's laugh
    [b.c10,focus(1.0,300,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.wfo,0.25,14); shake(b.dhoom,0.45,22); shake(b.faaah,0.3,12); shake(b.frz,0.12,10); shake(b.five,0.12,8); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  if(T>=b.whistle&&T<b.whistleE) shake(b.whistle,0.95,3);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  // sparkles round CULTURE (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.cult&&t<b.cult+1.0; const a=i/8*Math.PI*2+(t-b.cult)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.cult-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*360},${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.cult+i*0.04,0.25))*0.9}) rotate(${(t-b.cult)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.15; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cWfo"); const on=t>=b.wfo&&t<b.dhoom; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.wfo)/0.12))}) rotate(-4deg)` }}
  {const fl=t>=b.traf2, fk=t>=b.traf2-0.1&&t<b.traf2+0.1?Math.abs(Math.cos((t-b.traf2+0.1)/0.2*Math.PI)):1;
   const e=$("cTraf"); e.innerHTML=fl?'🚗🚗🚗 2 HRS TRAFFIC! 😩':'🚗 MIYAPUR → OFFICE'; schip("cTraf",t>=b.traf&&t<b.m2+0.1,540,340,b.traf,-2,1,fk)}
  {const e=$("cCult"); e.innerHTML=t>=b.prod?'✨ CULTURE! 📈 PRODUCTIVITY!':'✨ CULTURE!'; schip("cCult",t>=b.cult&&t<b.s3,540,340,b.cult,2,1+0.08*Math.max(0,1-(t-b.prod)/0.15)*(t>=b.prod?1:0))}
  schip("cCam",t>=b.camOff&&t<b.m4+0.1,540,340,b.camOff,-2);
  schip("cClient",t>=b.client&&t<b.whistle,540,340,b.client,2);
  schip("cWhis",t>=b.whistle&&t<b.m5,540,340,b.whistle,-3,1+0.05*Math.sin(t*40));
  schip("cCoffee",t>=b.coffee&&t<b.fol0-0.05,540,340,b.coffee,3);
  schip("cHome",t>=b.faaah+0.15&&t<b.hyb,540,340,b.faaah+0.15,-2);
  schip("cHyb",t>=b.hyb&&t<b.r8,540,340,b.hyb,2);
  // the MINUTES OF MEETING card (reaction)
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
   add(b.wfo,0.1,0.35,"#FFCDD2"); add(b.dhoom,0.12,0.5,"#FF5A3C"); add(b.cult,0.1,0.25,"#FFF59D"); add(b.faaah,0.12,0.6,"#E53935"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===8?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
