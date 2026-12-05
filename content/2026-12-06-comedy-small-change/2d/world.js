// Office Politics Ep 12 "చిన్న మార్పు!" — sets + choreography (loaded by ep.html after office_cast.js; built on Ep 11's world.js).
// ONE set: Ep 10/11's office MEETING ROOM with the big wall screen, at NIGHT (10:58 PM, the night before a release; the window is
// dark with generic city lights), then an all-night time-lapse to 5 AM (the window turns to dawn, coffee mugs pile up).
// The wall screen is our own generic RELEASE dashboard (no app or company name): an app preview (orange background, a blue LOGIN
// button), the test counter, and a one-line code strip.
// Beats: the manager walks in as the team packs up -> 'Wait! Before the release... one small change!' (STAMP) -> 'this button... not
// blue, make it orange!' -> Ramesh: 'sir, the release is tomorrow... touching it now is a risk!' -> '2 minutes' work! nothing will
// happen!' -> Ramesh types 'orange', ENTER: the button VANISHES (orange on orange), 37 TESTS FAIL -> 'what?! where did the button go?!'
// -> Suresh: 'sir... the button is there... the background is orange too!' (crickets; silent follow tap) -> 'then change the
// background! nobody goes home tonight!' -> FAAAH (Ramesh + Suresh) -> time-lapse to 2 AM (colours cycle, tests keep failing) ->
// the manager, sipping coffee: 'try pink... or purple!' -> time-lapse to 5 AM (the manager dozes, the team has panda eyes) -> Ramesh:
// 'sir... I changed it all back to the old blue' -> UNDO: blue, ALL TESTS PASS -> 'see? blue is the best... my idea!' (rimshot) ->
// the punch, the SAMETHA: 'sir... adusu tokkanela... kaalu kadaganela!' -> FREEZE -> 0.3 s silence -> reaction: a shoe SPLOSHes into
// a mud puddle, a bucket of water SPLASHes it clean; the SMALL CHANGE REPORT card; the manager's finger goes up again: 'ONE MORE SMALL
// CHANGE...' (the loop) -> ending card = the sametha -> Gopi -> end card.

// comment bubbles (tag CTA): generic names, no real usernames
const CB=[["Ravi","మా boss కూడా same 😂","#1E88E5",40,1285],["Divya","రాత్రి 11 PM 😭","#D81B60",600,1285],["Teja","@office_buddy చూడు 😂","#2E7D32",230,1378]];
$("cbs").innerHTML=CB.map(([n,g,c,x,y],i)=>`<div class="cb" id="cb${i}" style="left:${x}px;top:${y}px"><b style="color:${c}">${n}</b><i>${g}</i></div>`).join("");

const defs=el("defs",{});
const cam=el("g",{});
applySkin(cam, defs);
const W=el("g",{id:"world"},cam);
const FEET=1700;
const hipAt=s=>FEET-448*s;
const S85=0.85, H85=hipAt(S85);
const SUR_X=30, RAM_X=290, MG_X=860, MG_IN=1320;          // Suresh, Ramesh (at his laptop), the manager (walks in from the right)
const TABLE_Y=1330, TOP=TABLE_Y+16;
const LAPX=470;                                            // Ramesh's laptop
const TVX=440, TVY=330, TVW=620, TVH=440;                  // the wall screen (world)
const AL_=(C,side,lx,ly)=>C.aim(side,C.st.x+lx*C.st.s,C.st.y-C.st.hop+ly*C.st.s);
const hx2=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixC=(a,b_,k)=>{const A=hx2(a),B_=hx2(b_); return "#"+A.map((v,i)=>Math.round(lerp(v,B_[i],clamp(k))).toString(16).padStart(2,"0")).join("")};
const ORANGE="#FB8C00", BLUE="#1565C0";

// ===== MEETING ROOM (night -> dawn) =====
el("rect",{x:-1300,y:-900,width:4400,height:2300,fill:"#DDE6EE"},W);
el("rect",{x:-1300,y:1380,width:4400,height:22,fill:"#AEBBC7"},W);
el("rect",{x:-1300,y:1402,width:4400,height:1400,fill:"#C3CDD7"},W);
for(let y=1480;y<2400;y+=110) el("line",{x1:-1300,y1:y,x2:3100,y2:y,stroke:"#B3BFCA","stroke-width":4},W);
// the tall window on the left: night with generic city lights + a moon -> dawn at 5 AM
const winR=el("rect",{x:-300,y:360,width:230,height:520,rx:10,fill:"#1A2340",stroke:"#56616C","stroke-width":12},W);
const moonG=el("g",{},W); el("circle",{cx:-120,cy:430,r:22,fill:"#FFF8E1"},moonG); const moonC=el("circle",{cx:-110,cy:424,r:20,fill:"#1A2340"},moonG);
const sunG=el("g",{opacity:0},W); el("circle",{cx:-180,cy:640,r:34,fill:"#FFD54F"},sunG);
const cityG=el("g",{},W);
[[-292,640,60,240],[-236,560,50,320],[-190,700,46,180],[-150,600,58,280],[-96,670,26,210]].forEach(([x,y,w,h],k)=>{el("rect",{x,y,width:w,height:h,fill:"#2C3A5E"},cityG)});
const litG=el("g",{},W);
[[-292,640,60,240],[-236,560,50,320],[-190,700,46,180],[-150,600,58,280],[-96,670,26,210]].forEach(([x,y,w,h],k)=>{
  for(let yy=y+14;yy<y+h-10;yy+=26) for(let xx=x+8;xx<x+w-8;xx+=16) if(hash(xx*3+yy+k)>0.45) el("rect",{x:xx,y:yy,width:8,height:12,fill:"#FFD54F",opacity:.85},litG)});
el("line",{x1:-185,y1:360,x2:-185,y2:880,stroke:"#56616C","stroke-width":8},W);
// the wall clock (10:58 PM -> the time-lapse -> 5 AM) + the AM/PM label
const CLK_X=150, CLK_Y=520, CLK_S=0.72;
const clockG=el("g",{transform:`translate(${CLK_X},${CLK_Y}) scale(${CLK_S})`},W);
el("circle",{r:132,fill:"#10141E"},clockG); el("circle",{r:118,fill:"#FFFDF5"},clockG);
for(let k=0;k<60;k++){const a=k*Math.PI/30, r0=k%5?104:92; el("line",{x1:Math.sin(a)*r0,y1:-Math.cos(a)*r0,x2:Math.sin(a)*110,y2:-Math.cos(a)*110,stroke:INK,"stroke-width":k%5?3:8},clockG)}
[[12,0],[3,90],[6,180],[9,270]].forEach(([n,a])=>txt(String(n),{x:Math.sin(a*Math.PI/180)*74,y:-Math.cos(a*Math.PI/180)*74+13,"font-family":"Anton","font-size":38,"text-anchor":"middle",fill:INK},clockG));
const ampm=txt("PM",{x:0,y:52,"font-family":"Anton","font-size":30,"text-anchor":"middle",fill:"#E53935"},clockG);
const hHour=el("line",{x1:0,y1:10,x2:0,y2:-58,stroke:INK,"stroke-width":13,"stroke-linecap":"round"},clockG);
const hMin=el("line",{x1:0,y1:14,x2:0,y2:-90,stroke:INK,"stroke-width":9,"stroke-linecap":"round"},clockG);
const hSec=el("line",{x1:0,y1:18,x2:0,y2:-100,stroke:"#E53935","stroke-width":4,"stroke-linecap":"round"},clockG); el("circle",{r:9,fill:"#E53935"},clockG);

// ===== THE WALL SCREEN: our own generic release dashboard =====
const tvG=el("g",{transform:`translate(${TVX},${TVY})`},W);
el("rect",{x:-18,y:-18,width:TVW+36,height:TVH+36,rx:16,fill:"#1B1F27",stroke:INK,"stroke-width":6},tvG);
el("circle",{cx:TVW/2,cy:TVH+9,r:4,fill:"#66BB6A"},tvG);
{const c=el("clipPath",{id:"tvClip"},defs); el("rect",{x:0,y:0,width:TVW,height:TVH},c)}
const scrG=el("g",{"clip-path":"url(#tvClip)"},tvG);
el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#262D3A"},scrG);
// header
el("rect",{x:0,y:0,width:TVW,height:44,fill:"rgba(10,14,22,.85)"},scrG);
txt("🚀 RELEASE · TOMORROW 9:00 AM",{x:16,y:32,"font-family":"Anton","font-size":24,"letter-spacing":2,fill:"#FFFFFF"},scrG);
const hdrC=txt("10:58 PM",{x:TVW-16,y:31,"font-family":"InterB","font-weight":800,"font-size":20,"text-anchor":"end",fill:"#B0BEC5"},scrG);
// the app preview (a phone): orange background, the blue LOGIN button
const PH_X=36, PH_Y=60, PH_W=208, PH_H=368;
el("rect",{x:PH_X,y:PH_Y,width:PH_W,height:PH_H,rx:28,fill:"#10141E"},scrG);
const appBg=el("rect",{x:PH_X+12,y:PH_Y+22,width:PH_W-24,height:PH_H-34,rx:16,fill:ORANGE},scrG);
txt("APP v2.0",{x:PH_X+PH_W/2,y:PH_Y+70,"font-family":"Anton","font-size":30,"letter-spacing":2,"text-anchor":"middle",fill:"#FFFFFF"},scrG);
[0,1].forEach(k=>el("rect",{x:PH_X+30,y:PH_Y+96+k*74,width:PH_W-60,height:58,rx:10,fill:"#FFFFFF",opacity:.55},scrG));
const BTN=[PH_X+30,PH_Y+262,PH_W-60,54];
const btnR=el("rect",{x:BTN[0],y:BTN[1],width:BTN[2],height:BTN[3],rx:14,fill:BLUE},scrG);
const btnT=txt("LOGIN",{x:PH_X+PH_W/2,y:BTN[1]+38,"font-family":"Anton","font-size":28,"letter-spacing":3,"text-anchor":"middle",fill:"#FFFFFF"},scrG);
const ghost=el("rect",{x:BTN[0]-6,y:BTN[1]-6,width:BTN[2]+12,height:BTN[3]+12,rx:18,fill:"none",stroke:"#FFFFFF","stroke-width":5,"stroke-dasharray":"12 8",opacity:0},scrG);
const poof=el("g",{opacity:0},scrG); for(let k=0;k<7;k++){const a=k/7*Math.PI*2; el("circle",{cx:PH_X+PH_W/2+Math.cos(a)*70,cy:BTN[1]+27+Math.sin(a)*34,r:12,fill:"#FFFFFF",opacity:.8},poof)}
// the tests panel
const tsBg=el("rect",{x:270,y:60,width:330,height:220,rx:16,fill:"#1B2A22",stroke:"#2E7D32","stroke-width":4},scrG);
txt("TESTS",{x:435,y:100,"font-family":"Anton","font-size":28,"letter-spacing":4,"text-anchor":"middle",fill:"#B0BEC5"},scrG);
const testT=txt("✅ 248/248",{x:435,y:186,"font-family":"Anton","font-size":58,"text-anchor":"middle",fill:"#66BB6A"},scrG);
const testS=txt("ALL PASS · READY",{x:435,y:240,"font-family":"InterB","font-weight":900,"font-size":24,"text-anchor":"middle",fill:"#C8E6C9"},scrG);
// the code strip (one line)
el("rect",{x:270,y:296,width:330,height:130,rx:14,fill:"#0D1117",stroke:"#30363D","stroke-width":3},scrG);
txt("style.css",{x:288,y:330,"font-family":"InterB","font-weight":800,"font-size":20,fill:"#8B949E"},scrG);
const codeT=txt("button: blue;",{x:288,y:384,"font-family":"InterB","font-weight":900,"font-size":30,fill:"#C9D1D9"},scrG);
// the RELEASE BLOCKED banner
const blockG=el("g",{opacity:0},scrG);
el("rect",{x:0,y:44,width:TVW,height:32,fill:"#D32F2F"},blockG);
txt("⛔ RELEASE BLOCKED",{x:TVW/2,y:68,"font-family":"Anton","font-size":22,"letter-spacing":3,"text-anchor":"middle",fill:"#FFFFFF"},blockG);
const scrFlash=el("rect",{x:0,y:0,width:TVW,height:TVH,fill:"#FFFFFF",opacity:0},scrG);

// ---------- people (in the room) ----------
const people=el("g",{},W);
// the FAAAH burst behind Ramesh + Suresh (world)
const burst=el("g",{},people), burstT=el("g",{});
{const pts=[]; for(let k=0;k<28;k++){const r=k%2?150:260, a=k*Math.PI/14; pts.push(`${(Math.cos(a)*r).toFixed(0)},${(Math.sin(a)*r*0.86).toFixed(0)}`)}
 el("polygon",{points:pts.join(" "),fill:"#E53935",stroke:INK,"stroke-width":8,"stroke-linejoin":"round"},burst);
 el("polygon",{points:pts.join(" "),fill:"#FF8A65",transform:"scale(.62)"},burst)}
txt("FAAAH!",{x:0,y:0,"font-family":"Anton","font-size":120,"letter-spacing":2,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":10,"paint-order":"stroke","stroke-linejoin":"round"},burstT);
const SU=makeSuresh(people,true,{});
const RM=makeRamesh(people,true,{});
const MG=makeManager(people,true,{});
W.appendChild(burstT);
// the meeting table (in front of everyone) + Ramesh's laptop (lid back to us) + the conference speaker + the coffee mugs
const tableG=el("g",{},W);
el("rect",{x:-760,y:TABLE_Y+30,width:1820,height:420,fill:"#6D4C41",stroke:INK,"stroke-width":7},tableG);
el("path",{d:`M-800 ${TABLE_Y+34} L-760 ${TABLE_Y-6} L1060 ${TABLE_Y-6} L1100 ${TABLE_Y+34} Z`,fill:"#A1887F",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},tableG);
el("line",{x1:-760,y1:TABLE_Y+80,x2:1060,y2:TABLE_Y+80,stroke:"#5D4037","stroke-width":6},tableG);
{const sp=el("g",{transform:`translate(700,${TOP})`},tableG); el("ellipse",{cx:0,cy:-8,rx:70,ry:16,fill:"#37474F",stroke:INK,"stroke-width":5},sp); el("ellipse",{cx:0,cy:-14,rx:54,ry:10,fill:"#546E7A"},sp);
 [-24,0,24].forEach(x=>el("circle",{cx:x,cy:-14,r:3,fill:"#90A4AE"},sp))}
{const np=el("g",{transform:`translate(${SUR_X+40},${TABLE_Y+2})`},tableG); el("path",{d:"M-50 0 L-40 -16 L44 -16 L54 0 Z",fill:"#FFFDF5",stroke:INK,"stroke-width":4},np)}
const lapG=el("g",{transform:`translate(${LAPX},${TABLE_Y+6})`},tableG);
el("path",{d:"M-92 0 L-80 -128 L80 -128 L92 0 Z",fill:"#90A4AE",stroke:INK,"stroke-width":5,"stroke-linejoin":"round"},lapG);
el("rect",{x:-104,y:-4,width:208,height:14,rx:5,fill:"#78909C",stroke:INK,"stroke-width":4},lapG);
el("path",{d:"M-30 -96 L30 -96 L22 -40 L-22 -40 Z",fill:"#B0BEC5",opacity:.6},lapG);
el("path",{d:`M${LAPX+90} ${TABLE_Y+2} Q${LAPX+180} ${TABLE_Y-40} ${TVX+TVW-30} ${TABLE_Y-6}`,fill:"none",stroke:"#263238","stroke-width":6,"stroke-linecap":"round"},tableG);   // HDMI to the wall screen
const MUGS=[[150,0],[205,1],[590,2],[640,3],[-70,4],[790,5]].map(([x,k])=>{const g=el("g",{opacity:0},tableG);
  el("rect",{x:-20,y:-46,width:40,height:46,rx:6,fill:["#FFFDF5","#E57373","#FFFDF5","#64B5F6","#FFD54F","#FFFDF5"][k],stroke:INK,"stroke-width":4},g);
  el("path",{d:"M20 -36 Q36 -36 36 -22 Q36 -10 20 -10",fill:"none",stroke:INK,"stroke-width":4},g); el("ellipse",{cx:0,cy:-46,rx:18,ry:4,fill:"#5D4037"},g);
  return [g,x]});
// the mud puddle + the shoe + the bucket of water (reaction, the sametha): our own plain drawings
const mudG=el("g",{opacity:0},W);
el("path",{d:"M-200 0 Q-210 -40 -150 -52 Q-90 -76 -20 -60 Q60 -84 130 -56 Q210 -50 205 -8 Q215 34 140 44 Q60 66 -20 50 Q-120 64 -170 40 Q-214 28 -200 0 Z",fill:"#6D4C2E",stroke:INK,"stroke-width":7,"stroke-linejoin":"round"},mudG);
[[-110,-14,26,9],[40,-28,34,10],[110,12,20,7],[-30,20,22,7]].forEach(([x,y,rx,ry])=>el("ellipse",{cx:x,cy:y,rx,ry,fill:"#8D6E4A",opacity:.8},mudG));
const MUDD=[]; for(let k=0;k<7;k++){MUDD.push(el("circle",{r:12+(k%3)*5,fill:"#6D4C2E",stroke:INK,"stroke-width":3,opacity:0},mudG))}
const shoeT=txt("👞",{x:0,y:0,"font-size":150,"text-anchor":"middle",opacity:0},mudG);
const mudT=txt("అడుసు! 💥",{x:0,y:-170,"font-family":"Rama,NotoTe","font-size":80,"text-anchor":"middle",fill:"#FFE066",stroke:INK,"stroke-width":8,"paint-order":"stroke",opacity:0},mudG);
const bucketT=txt("🪣",{x:0,y:0,"font-size":130,"text-anchor":"middle",opacity:0},mudG);
const DROPS=[]; for(let k=0;k<9;k++){DROPS.push(el("path",{d:"M0 -16 Q12 4 0 12 Q-12 4 0 -16 Z",fill:"#4FC3F7",stroke:INK,"stroke-width":3,opacity:0},mudG))}
const shineT=txt("✨",{x:0,y:0,"font-size":70,"text-anchor":"middle",opacity:0},mudG);
const SPK=[]; for(let k=0;k<8;k++){const g=el("g",{opacity:0},fx); const p=[]; for(let j=0;j<8;j++){const r=j%2?7:24, a=j*Math.PI/4-Math.PI/2; p.push(`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`)} el("polygon",{points:p.join(" "),fill:"#FFF59D",stroke:"#FFB300","stroke-width":3},g); SPK.push(g)}
const crkG=el("g",{opacity:0},W); txt("🦗",{x:0,y:0,"font-size":64,"text-anchor":"middle"},crkG);
const swG=el("g",{opacity:0},W); [0,1].forEach(k=>el("path",{d:`M${k*26} 0 Q${k*26-10} 18 ${k*26} 30 Q${k*26+10} 18 ${k*26} 0 Z`,fill:"#64B5F6",stroke:INK,"stroke-width":3},swG));   // sweat drops
const zzzG=el("g",{opacity:0},W); txt("Z z z",{x:0,y:0,"font-family":"Anton","font-size":54,"letter-spacing":4,fill:"#5C6BC0",stroke:"#FFFFFF","stroke-width":6,"paint-order":"stroke"},zzzG);   // the manager dozing at 4 AM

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
  B.walk0=0.05; B.walk1=0.8; B.titleIn=0.45; B.hookOff=S(0)+1.2;
  B.m0=S(0)-0.05; B.small=E(0)-0.45;                                               // L1 'Wait! before the release... one small change!' (STAMP)
  B.m1=S(1)-0.05; B.point=S(1)+0.1; B.orange=W0(1,2)-0.03;                         // L2 'this button... not blue, make it ORANGE!'
  B.r2=S(2)-0.05;                                                                  // L3 Ramesh: 'release tomorrow... a risk!'
  B.m3=S(3)-0.05; B.mins=S(3)+0.15;                                                // L4 '2 minutes' work! nothing will happen!'
  B.type=E(3)+0.15; B.enter=B.type+0.95; B.vanish=B.enter+0.2; B.fail=B.vanish+0.55;   // the change: typing, ENTER, the button vanishes, 37 tests fail
  B.m4=S(4)-0.05;                                                                  // L5 'what?! where did the button go?!'
  B.s5=S(5)-0.05; B.ghost=W0(5,1)+0.05; B.oo=S(5)+2.15;                             // L6 Suresh: 'the button IS there... the background is orange too!'
  B.crk=E(5)+0.08; B.fol0=E(5)+0.7; B.tFol=E(5)+1.2; B.fol1=E(5)+1.8;              // crickets + silent follow tap
  B.m6=S(6)-0.05; B.home=W0(6,2)+0.05;                                             // L7 'then change the background! nobody goes home tonight!'
  B.faaah=E(6)+0.08; B.faaahE=B.faaah+0.95;                                        // FAAAH (Ramesh + Suresh)
  B.tl0=B.faaah+0.6; B.tl1=S(7)-0.1;                                               // time-lapse 1: 11 PM -> 2 AM
  B.m7=S(7)-0.05; B.pink=S(7)+0.1; B.purple=W0(7,2)+0.05;                          // L8 (2 AM, coffee) 'try pink... or purple!'
  B.tl2=E(7)+0.05; B.tl3=S(8)-0.05;                                                // time-lapse 2: 2 AM -> 5 AM (the manager dozes)
  B.r8=S(8)-0.05; B.undo=S(8)+1.55; B.blue=E(8)+0.15;                              // L9 Ramesh: 'sir... I changed it all back to the old blue' -> UNDO -> ALL PASS
  B.m9=S(9)-0.05; B.idea=W0(9,2)-0.03; B.rim=E(9)+0.08;                            // L10 'see? blue is the best... my idea!' -> rimshot
  B.r10=S(10)-0.05; B.knife=W0(10,1);                                              // L11 PUNCH: the sametha
  B.frz=E(10)+P.frz_off; B.sil0=B.frz+P.frz_d; B.sil1=B.sil0+TL.silence;
  B.react=B.sil1; B.mud=B.react+0.05; B.splosh=B.react+0.3; B.rep=B.react+0.35; B.bucket=B.react+0.6; B.splash=B.react+0.8; B.food=B.react+1.0; B.more=B.react+1.35;
  B.troms=B.react+0.95; B.laugh=B.react+0.85; B.sting=B.react+1.2; B.card0=B.sil1+P.react;
  B.stamp1=B.card0+0.05; B.stamp2=B.card0+0.7; B.stamp3=B.card0+1.35; B.card1=S(11)-0.08;
  B.c10=S(11)-0.1; B.tCm=W0(11,2)+0.2; B.endSting=E(11)-0.3; B.end0=E(11)+0.02; B.tEF=B.end0+0.45;
  Object.assign(B,OV);
  return B}

const focus=(z,wx,wy,sx=540,sy=1000,r=0)=>({z,fx:wx-(sx-540)/z,fy:wy-(sy-1000)/z,r});
const mixCam=(a,b_,k)=>({z:lerp(a.z,b_.z,k),fx:lerp(a.fx,b_.fx,k),fy:lerp(a.fy,b_.fy,k),r:lerp(a.r||0,b_.r||0,k)});
// subtitles: glue short Telugu words to a neighbour (no orphans), hand-made breaks for every line
const subFix=s=>s.replace(/…/g,"...").replace(/(^|\s)(మీ|నా|నీ|ఏం|ఏ|మన|ఒక|ఈ|ఆ|మా)\s/g,"$1$2&nbsp;").replace(/([^\s.!?;])\s([ఀ-౿]{1,2}[.,!?]*)(?=\s|$)/g,"$1&nbsp;$2")
  .replace("ఆగండి! ","ఆగండి!<br>").replace("వద్దు, ","వద్దు,<br>").replace("రిలీజ్... ఇప్పుడు","రిలీజ్...<br>ఇప్పుడు").replace("ఏంటి?! ","ఏంటి?!<br>")
  .replace("ఉంది... బ్యాక్","ఉంది...<br>బ్యాక్").replace("మార్చండి! ","మార్చండి!<br>").replace("చేయండి... ","చేయండి...<br>").replace("సార్... అంతా","సార్...<br>అంతా")
  .replace("చూశారా? ","చూశారా?<br>").replace("తొక్కనేల... ","తొక్కనేల...<br>").replace("అంటారా? ","అంటారా?<br>");
// the wall clock in minutes after midnight of the day before (22:58 -> time-lapse -> 5:00 AM = 29*60)
function clockMin(T,b){
  if(T<b.tl0) return 22*60+58+T/60;
  if(T<b.tl1) return lerp(22*60+58+b.tl0/60,26*60,ease((T-b.tl0)/(b.tl1-b.tl0)));
  if(T<b.tl2) return 26*60+(T-b.tl1)/60;
  if(T<b.tl3) return lerp(26*60+(b.tl2-b.tl1)/60,29*60,ease((T-b.tl2)/(b.tl3-b.tl2)));
  return 29*60+(T-b.tl3)/60}
const BGS=["#43A047","#FDD835","#00897B","#5C6BC0","#EC407A","#8E24AA","#26C6DA","#FF7043","#9CCC65"];
const BGN=["green","yellow","teal","indigo","pink","purple","cyan","coral","lime"];

function frame(t){
  const b=beats(); T_=t;
  const frozen=t>=b.frz&&t<b.sil1, reactOn=t>=b.react&&t<b.c10, fz1=t>=b.faaah&&t<b.faaahE;
  const T=frozen?b.frz:t;
  const card=t>=b.card0&&t<b.card1;
  $("s").style.filter=frozen?`saturate(${lerp(1,0.65,clamp((t-b.frz)/0.08))}) contrast(1.06) brightness(1.03)`:fz1?"saturate(1.25) contrast(1.05)":"";
  const still=frozen;
  const R=(C,who,x,y,s,tt=T)=>{resetPose(C,x,y,s,who&&!still?talkOf(who,tt):0); C.st.blink=still?0:(((tt*0.6+x*0.0013)%3.3)<0.11?1:0); return C.st};
  const wk=clamp((T-b.walk0)/(b.walk1-b.walk0)), mx=lerp(MG_IN,MG_X,ease(wk));
  const r=R(RM,"ramesh",RAM_X,H85,S85), su=R(SU,"suresh",SUR_X,H85,S85), m=R(MG,"manager",mx,H85,S85);
  const night=T<b.tl0, inTL=(T>=b.tl0&&T<b.tl1)||(T>=b.tl2&&T<b.tl3), late=T>=b.tl0&&T<b.blue;
  const tired=clamp((T-b.tl0)/2.0);                          // panda eyes grow through the night
  // defaults: Ramesh + Suresh look at the manager / the screen; the manager at the screen
  r.look=0.8; r.lookY=-0.1; su.look=0.8; su.lookY=-0.2; su.smile=1; su.brow="u"; su.itemL="notepad"; AL_(SU,"L",-50,-200);
  m.look=-0.7; m.lookY=-0.3; m.brow="n";
  let crk=0, sweat=0, zzz=0;
  const typeR=(sp=46)=>{const tp=Math.sin(T*sp); RM.aim("L",LAPX-40+tp*6,TOP-30-Math.abs(tp)*10); RM.aim("R",LAPX+20-tp*6,TOP-30-Math.abs(Math.cos(T*sp))*10)};

  // ---- intro: done for the day (Ramesh stretches, Suresh smiles) -> the manager walks in ----
  if(T<b.m0+0.2){ m.walk=wk<1?Math.sin(wk*Math.PI*4)*0.6:0; m.look=-1; m.lookY=0; r.smile=1; r.shut=T<0.6?1:0; AL_(RM,"L",-90,-470); AL_(RM,"R",90,-470); su.smile=1 }
  // L1 'Wait! ... one small change!' -- finger up, casual
  if(T>=b.m0){ r.smile=0; r.shut=0; r.gasp=1; r.look=0.9; r.lookY=0; su.smile=0; su.gasp=1; m.look=-0.9; m.lookY=0; m.smirk=1; m.brow="u"; AL_(MG,"R",120,-430) }
  if(T>=b.small&&T<b.m1+0.2){ m.smile=1; m.smirk=0; m.headRot=-4 }
  // L2 'this button... not blue, make it orange!' -- points at the screen
  if(T>=b.m1){ r.gasp=0; su.gasp=0; r.blank=1; su.blank=1; m.smile=0; m.smirk=1; m.look=-0.8; m.lookY=-0.6; MG.aim("R",TVX+PH_X+PH_W/2+60,TVY+BTN[1]+40); AL_(MG,"L",-62,-66) }
  // L3 Ramesh, worried: 'release tomorrow... a risk!'
  if(T>=b.r2){ r.blank=0; su.blank=0; r.sad=1; r.brow="w"; r.look=0.9; r.lookY=0; AL_(RM,"R",70,-260); AL_(RM,"L",-20,-250); su.brow="w"; su.smile=0; m.look=-0.9; m.lookY=0; AL_(MG,"R",62,-66) }
  // L4 '2 minutes' work! nothing will happen!' -- waves it away
  if(T>=b.m3){ r.sad=0; r.brow="n"; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); m.smirk=1; m.brow="u"; m.headRot=-5; AL_(MG,"R",150+Math.sin(T*14)*40,-300) }
  // the change: Ramesh types 'orange', ENTER; the button vanishes; 37 tests fail
  if(T>=b.type&&T<b.m4){ m.headRot=0; m.look=-0.5; m.lookY=-0.6; AL_(MG,"R",62,-66); r.look=0.6; r.lookY=0.5; su.look=0.9; su.lookY=-0.6; su.smile=0; typeR();
    if(T>=b.enter-0.1&&T<b.enter+0.15){ RM.aim("R",LAPX+40,TOP-40-Math.max(0,1-Math.abs(T-b.enter)/0.1)*20) }
    if(T>=b.enter+0.15){ AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); r.look=0.7; r.lookY=-0.6 }
    if(T>=b.fail){ m.gasp=1; m.wide=1; r.gasp=1; su.gasp=1; m.sweat=1 } }
  // L5 'what?! where did the button go?!' -- both hands out, at the screen
  if(T>=b.m4){ m.gasp=0; m.wide=1; m.brow="a"; m.look=-0.6; m.lookY=-0.6; m.spread=1; m.sweat=1; r.gasp=0; r.blank=1; su.gasp=0; su.blank=0; su.look=0.9; su.lookY=-0.6 }
  // L6 Suresh, innocent: 'the button IS there... the background is orange too!' -- points at the screen
  if(T>=b.s5){ m.spread=0; m.wide=0; m.brow="n"; m.look=-1; m.lookY=0; r.blank=0; r.look=-0.9; r.lookY=0; su.blank=0; su.smile=1; su.brow="u"; su.look=0.9; su.lookY=-0.5; su.headRot=4 }
  if(T>=b.ghost&&T<b.crk+0.2){ su.spread=1; SU.aim("R",SU.st.x+300,H85-420) }
  // crickets: everyone frozen; the manager sweats
  if(T>=b.crk&&T<b.m6){ crk=T<b.crk+1.1?1:0; r.blank=1; m.blank=1; m.sweat=1; sweat=1; su.smile=1 }
  // L7 'then change the background! nobody goes home tonight!' -- finger up, bossy
  if(T>=b.m6){ r.blank=0; m.blank=0; m.brow="a"; m.look=-1; m.lookY=0; m.headRot=-4; r.look=0.9; r.lookY=0; AL_(MG,"R",120,-430) }
  if(T>=b.home&&T<b.faaah){ m.spread=1; m.angry=1; MG.aim("R",RM.st.x+220,H85-300) }
  // FAAAH: Ramesh + Suresh, hands on their heads
  if(T>=b.faaah-0.1&&T<b.faaahE){ m.angry=0; r.gasp=1; r.wide=1; r.sweat=1; r.wild=1; r.look=0; r.lookY=0; r.squash=1+0.04*Math.sin(clamp((T-b.faaah+0.1)/0.25)*Math.PI*0.5);
    {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
    su.gasp=1; su.wide=1; su.smile=0; su.itemL=""; {const [hx,hy]=SU.headW(); SU.aim("L",hx-70*S85,hy+40*S85); SU.aim("R",hx+70*S85,hy+40*S85)} }
  // the night: the team works (typing, panda eyes); the manager drinks coffee
  if(T>=b.faaahE&&T<b.blue){ m.spread=0; m.angry=0; m.brow="n"; r.panda=tired; su.panda=tired; r.sad=tired>0.5?1:0; r.brow="w"; su.brow="w"; su.smile=0; su.itemL="mug";
    typeR(inTL?70:46); r.look=0.6; r.lookY=0.5; su.look=0.9; su.lookY=-0.5;
    m.item="mug"; m.smile=1; m.look=-0.7; m.lookY=-0.4; AL_(MG,"R",60,-250+Math.sin(T*3)*10) }
  // L8 (2 AM) 'try pink... or purple!' -- relaxed, sipping
  if(T>=b.m7&&T<b.tl2){ m.smile=0; m.smirk=1; m.brow="u"; m.look=-0.9; m.lookY=0; AL_(MG,"R",40,-330); AL_(MG,"L",-150,-300) }
  // 2 AM -> 5 AM: the manager dozes standing (Z z z), Suresh nods off
  if(T>=b.tl2&&T<b.r8+0.3){ m.shut=1; m.smile=0; m.smirk=0; m.nod=Math.sin(T*3)*4+5; zzz=1; su.shut=T>b.tl2+0.4?1:0; su.nod=su.shut?Math.sin(T*2.5)*5+6:0 }
  // L9 (5 AM) Ramesh, exhausted: 'sir... I changed it all back to the old blue' -- one last ENTER
  if(T>=b.r8){ r.look=-0.9; r.lookY=0; r.sad=1; r.brow="w"; AL_(RM,"L",-62,-66); RM.aim("R",LAPX+20,TOP-40);
    if(T>=b.undo-0.15&&T<b.undo+0.15){ RM.aim("R",LAPX+30,TOP-40-Math.max(0,1-Math.abs(T-b.undo)/0.1)*22) }
    if(T>=b.r8+0.3){ m.shut=0; m.nod=0; m.gasp=T<b.r8+0.8?1:0; m.look=-0.9; m.lookY=0; zzz=0; su.shut=0; su.nod=0 } }
  if(T>=b.blue){ r.sad=0; r.smile=1; r.look=0.7; r.lookY=-0.6; AL_(RM,"R",62,-66); su.smile=1; su.look=0.9; su.lookY=-0.6; su.hop=Math.abs(Math.sin((T-b.blue)*10))*10*Math.exp(-(T-b.blue)*2); m.gasp=0; m.look=-0.6; m.lookY=-0.6; m.item="mug" }
  // L10 'see? blue is the best... my idea!' -- instantly smug, chest out
  if(T>=b.m9){ m.item=""; m.smile=1; m.brow="u"; m.look=-0.9; m.lookY=0; m.headRot=-4; AL_(MG,"L",-170,-330); AL_(MG,"R",30,-300); r.smile=0; r.blank=1; r.look=0.9; r.lookY=0; su.smile=0; su.blank=1; su.hop=0 }
  if(T>=b.idea){ m.smile=0; m.smirk=1; AL_(MG,"R",60,-310); m.spread=1 }
  if(T>=b.rim&&T<b.r10){ m.nod=Math.sin(T*12)*5 }
  // L11 PUNCH (the sametha): Ramesh to the camera
  if(T>=b.r10){ r.blank=0; su.blank=0; r.look=0; r.lookY=0; r.smile=0; r.brow="q"; r.headRot=-3; AL_(RM,"R",62,-66); AL_(RM,"L",-62,-66); su.look=0.9; su.lookY=0; su.smile=0;
    m.smirk=1; m.nod=0; m.spread=0;
    if(T>=b.knife){ r.smirk=1; m.smirk=0; m.gasp=1; m.wide=1 } }
  if(reactOn){ // the reaction: the mud + the bucket; the SMALL CHANGE REPORT; Suresh laughs; the manager's finger goes up again (the loop)
    const rk=t-b.react;
    m.gasp=1; m.wide=1; m.look=-0.5; m.lookY=0.4; m.headRot=5; m.sweat=1; m.moDroop=clamp((rk-0.2)/0.4);
    r.smirk=1; r.brow="q"; r.look=-0.6; r.lookY=0;
    su.laugh=1; su.shut=1; su.brow="u"; bobble(su,t,0.8);
    if(t>=b.more-0.15){ m.gasp=0; m.wide=0; m.sweat=0; m.smile=1; m.brow="u"; m.look=-0.9; m.lookY=0; m.headRot=-4; m.moDroop=0; AL_(MG,"R",120,-430);
      r.smirk=0; r.gasp=1; r.wide=1; r.look=0.9; {const [hx,hy]=RM.headW(); RM.aim("L",hx-70*S85,hy+40*S85); RM.aim("R",hx+70*S85,hy+40*S85)}
      su.laugh=0; su.shut=0; su.gasp=1; su.wide=1; su.nod=0; su.headRot=0; su.itemL="" } }
  if(t>=b.c10){ r.smile=1; r.panda=0; su.laugh=0; su.shut=0; su.smile=1; su.panda=0 }
  [SU,RM,MG].forEach(c=>c.draw());

  // ---- the wall screen ----
  {const typing=T>=b.type&&T<b.enter, changed=T>=b.enter&&T<b.blue;
   let bg=ORANGE, btn=BLUE, txtc="#FFFFFF", code="button: blue;";
   if(typing){ const n=Math.floor(clamp((T-b.type)/0.85)*7); code="button: "+"orange;".slice(0,n)+(Math.floor(T*6)%2?"▌":"") }
   if(changed){ btn=T>=b.vanish?ORANGE:BLUE; txtc=T>=b.vanish?ORANGE:"#FFFFFF"; code="button: orange;" }
   // the night: change the background, again and again
   if(T>=b.tl0&&T<b.undo){ const k=Math.floor((T-b.tl0)/0.22)%BGS.length; let i=k;
     if(T>=b.m7&&T<b.tl2) i=T>=b.purple?5:4;                     // pink -> purple on the manager's words
     if(T>=b.tl3) i=8;
     bg=BGS[i]; code="background: "+BGN[i]+";" }
   if(T>=b.undo&&T<b.blue){ bg=ORANGE; code="↩ UNDO ALL CHANGES"+(Math.floor(T*6)%2?"▌":"") }
   if(T>=b.blue){ code="button: blue; ✅" }
   appBg.setAttribute("fill",bg); btnR.setAttribute("fill",btn); btnT.setAttribute("fill",txtc); codeT.textContent=code;
   codeT.setAttribute("fill",T>=b.undo&&T<b.blue?"#FFE066":T>=b.blue?"#81C784":"#C9D1D9");
   // the poof as the button vanishes; the ghost outline when Suresh explains
   poof.setAttribute("opacity",T>=b.vanish&&T<b.vanish+0.35?1-(T-b.vanish)/0.35:0);
   poof.setAttribute("transform",`translate(${PH_X+PH_W/2},${BTN[1]+27}) scale(${0.6+0.8*clamp((T-b.vanish)/0.35)}) translate(${-(PH_X+PH_W/2)},${-(BTN[1]+27)})`);
   const gOn=T>=b.ghost&&T<b.m6; ghost.setAttribute("opacity",gOn?0.6+0.4*Math.abs(Math.sin(T*8)):0);
   // the tests
   let fail=0, tx="✅ 248/248", ts="ALL PASS · READY";
   if(T>=b.fail&&T<b.blue){ fail=1; let nF=37;
     if(T>=b.tl0) nF=Math.round(lerp(37,112,clamp((T-b.tl0)/(b.tl1-b.tl0))));
     if(T>=b.tl2) nF=Math.round(lerp(112,205,clamp((T-b.tl2)/(b.tl3-b.tl2))));
     tx=`❌ ${nF} FAILED`; ts="RELEASE BLOCKED 😱" }
   if(T>=b.blue){ ts="ALL PASS · RELEASE ✅" }
   testT.textContent=tx; testT.setAttribute("fill",fail?"#FF5252":"#66BB6A"); testS.textContent=ts; testS.setAttribute("fill",fail?"#FFCDD2":"#C8E6C9");
   tsBg.setAttribute("fill",fail?"#3A1518":"#1B2A22"); tsBg.setAttribute("stroke",fail?"#E53935":"#2E7D32");
   testT.setAttribute("transform",`translate(435,170) scale(${T>=b.fail&&T<b.fail+0.3?pop(T,b.fail,0.3):T>=b.blue&&T<b.blue+0.3?pop(T,b.blue,0.3):1}) translate(-435,-170)`);
   blockG.setAttribute("opacity",fail?(T<b.fail+0.5?(Math.floor(T*10)%2?1:0.4):1):0);
   const mn=clockMin(T,b), hh=Math.floor(mn/60)%24, h12=(hh%12)||12; hdrC.textContent=`${h12}:${String(Math.floor(mn%60)).padStart(2,"0")} ${hh>=12?"PM":"AM"}`;
   scrFlash.setAttribute("opacity",[b.vanish,b.fail,b.blue].reduce((a,t0)=>Math.max(a,t>=t0&&t<t0+0.14?0.7*(1-(t-t0)/0.14):0),0))}

  // ---- the FAAAH burst behind Ramesh + Suresh ----
  {const on=t>=b.faaah-0.03&&t<b.faaahE+0.05; const [hx,hy]=RM.headW(); const k=Math.max(0.01,back((t-b.faaah+0.03)/0.18)); burst.style.display=burstT.style.display=on?"":"none";
   burst.setAttribute("transform",`translate(${hx-110},${hy}) scale(${0.72*k}) rotate(${(t-b.faaah)*30})`);
   burstT.setAttribute("transform",`translate(${hx-110},${hy-200}) scale(${0.6*k}) rotate(-6)`)}
  // ---- the coffee mugs pile up through the night ----
  {const tms=[b.tl0+0.3,b.tl0+0.7,b.tl1-0.2,b.tl2+0.2,b.tl2+0.6,b.tl3-0.2];
   MUGS.forEach(([g,x],k)=>{const on=T>=tms[k]&&t<b.c10; g.setAttribute("opacity",on?1:0); g.setAttribute("transform",`translate(${x},${TOP-4}) scale(${on?Math.max(0.01,pop(T,tms[k],0.25)):0.01})`)})}
  // ---- the mud puddle, the shoe, the bucket (reaction) ----
  {const on=reactOn&&t<b.card0; mudG.setAttribute("opacity",on?1:0);
   const MX=600, MY=1570, ms=Math.max(0.01,back((t-b.mud)/0.25))*(t>=b.splash?lerp(1,0.0,clamp((t-b.splash-0.15)/0.35)):1);
   mudG.setAttribute("transform",`translate(${MX},${MY})`);
   mudG.firstChild.setAttribute("transform",`scale(${ms*(t>=b.splosh&&t<b.splosh+0.15?1.08:1)},${ms})`);
   [...mudG.children].slice(1,5).forEach(e=>e.setAttribute("transform",`scale(${ms})`));
   const sk=clamp((t-b.mud)/(b.splosh-b.mud)); shoeT.setAttribute("opacity",t>=b.mud?1:0); shoeT.setAttribute("transform",`translate(-20,${lerp(-420,10,sk*sk)}) rotate(${lerp(-25,0,sk)})`);
   MUDD.forEach((d_,k)=>{const a=-Math.PI*(0.1+0.8*k/6), u=clamp((t-b.splosh)/0.45); d_.setAttribute("opacity",t>=b.splosh&&u<1?1:0);
     d_.setAttribute("cx",Math.cos(a)*lerp(60,240,u)); d_.setAttribute("cy",-30+Math.sin(a)*lerp(40,200,u)+u*u*260)});
   mudT.setAttribute("opacity",t>=b.splosh&&t<b.splash?1:0); mudT.setAttribute("transform",`translate(0,-170) scale(${Math.max(0.01,pop(t,b.splosh,0.25))}) translate(0,170)`);
   const bk=clamp((t-b.bucket)/0.2); bucketT.setAttribute("opacity",t>=b.bucket?1:0); bucketT.setAttribute("transform",`translate(${lerp(260,150,bk)},${lerp(-420,-260,bk)}) rotate(${lerp(0,-115,clamp((t-b.bucket-0.1)/0.15))})`);
   DROPS.forEach((d_,k)=>{const u=clamp((t-b.splash+0.12-k*0.02)/0.4); d_.setAttribute("opacity",t>=b.splash-0.12&&u<1?1:0);
     d_.setAttribute("transform",`translate(${lerp(110,-140+k*35,u)},${lerp(-250,-10,u)+Math.sin(k*2)*20})`)});
   shineT.setAttribute("opacity",t>=b.splash+0.35?1:0); shineT.setAttribute("transform",`translate(60,-110) scale(${Math.max(0.01,pop(t,b.splash+0.35,0.25))}) rotate(${(t-b.splash)*60})`)}

  // ---- props + effects in the room ----
  {const [hx,hy]=RM.headW(); crkG.setAttribute("opacity",crk); crkG.setAttribute("transform",`translate(${hx+150},${hy-90+Math.abs(Math.sin(t*14))*-10}) rotate(${Math.sin(t*20)*6})`)}
  {const [hx,hy]=MG.headW(); const on=(T>=b.fail&&T<b.s5)||sweat; swG.setAttribute("opacity",on?1:0); swG.setAttribute("transform",`translate(${hx+70},${hy-80+fract(t*1.4)*60}) scale(${S85})`);
   zzzG.setAttribute("opacity",zzz); zzzG.setAttribute("transform",`translate(${hx+40},${hy-130-fract(t*0.8)*30}) rotate(-8)`)}
  // the wall clock + the window: night -> dawn
  {const mn=clockMin(T,b); hHour.setAttribute("transform",`rotate(${((mn/60)%12)*30})`); hMin.setAttribute("transform",`rotate(${(mn%60)*6})`); hSec.setAttribute("transform",`rotate(${inTL?(mn%1)*360*4:Math.floor(T)*6})`);
   ampm.textContent=(Math.floor(mn/60)%24)>=12?"PM":"AM";
   const dawn=clamp((T-b.tl2)/(b.tl3-b.tl2)); winR.setAttribute("fill",mixC("#1A2340","#F6B26B",dawn)); moonC.setAttribute("fill",mixC("#1A2340","#F6B26B",dawn));
   moonG.setAttribute("opacity",1-dawn); sunG.setAttribute("opacity",dawn); litG.setAttribute("opacity",1-dawn*0.9); cityG.setAttribute("opacity",1);
   clockG.setAttribute("transform",`translate(${CLK_X},${CLK_Y}) scale(${CLK_S*(inTL?1.06:1)})`)}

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
  const MGS=focus(1.45,MG_X-90,HY+110,540,1000), TWO=focus(1.25,(SUR_X+RAM_X)/2+30,HY+110,540,1000), TRI=focus(0.95,560,1060,540,1000);
  const APP=focus(2.3,TVX+PH_X+PH_W/2+40,TVY+BTN[1]-40,540,800), CODE=focus(1.9,TVX+400,TVY+300,540,820);
  const shots=[
    [0,TRI],                                                                               // done for the day; the manager walks in
    [b.m0+0.4,MGS,0.3],                                                                    // 'Wait! one small change!'
    [b.small,focus(1.6+pu(b.small,0.1),MG_X-80,HY+90,540,1000,-1.5),0.05],                 // STAMP punch-in
    [b.point+0.2,TVS,0.25],                                                                // 'this button... make it orange!'
    [b.orange,focus(1.6+pu(b.orange,0.08),TVC[0],TVC[1],540,830,1.5),0.05],                // BLUE -> ORANGE chip
    [b.r2,focus(1.5,RAM_X+20,HY+90,540,1000),0.2],                                         // Ramesh: 'a risk!'
    [b.m3,MGS,0.2],                                                                        // '2 minutes! nothing will happen!'
    [b.type-0.02,CODE,0.15],                                                               // typing 'orange'
    [b.enter+0.02,APP,0.12],                                                               // ENTER: the button vanishes
    [b.fail,focus(1.6+pu(b.fail,0.12),TVC[0],TVC[1],540,830,-1.5),0.06],                   // 37 FAILED
    [b.m4,focus(1.3,MG_X-110,HY+130,540,1000),0.2],                                        // 'where did the button go?!'
    [b.s5,TWO,0.2],                                                                        // Suresh explains
    [b.ghost+0.1,APP,0.2],                                                                 // the ghost outline: orange on orange
    [b.crk,WIDE,0.15],                                                                     // crickets: everyone
    [b.m6,MGS,0.15],                                                                       // 'nobody goes home tonight!'
    [b.home,focus(1.6+pu(b.home,0.1),MG_X-80,HY+90,540,1000,1.5),0.05],
    [b.faaah-0.1,focus(1.7,(SUR_X+RAM_X)/2+20,HY+40,540,950),0.08],                        // FAAAH: Ramesh + Suresh
    [b.tl0+0.25,WIDE,0.25],                                                                // time-lapse: clock, screen, mugs
    [b.m7,focus(1.4,MG_X-60,HY+110,540,1000),0.2],                                         // 2 AM: 'try pink... or purple!'
    [b.tl2,WIDE,0.2],                                                                      // time-lapse to 5 AM: the manager dozes
    [b.r8,focus(1.5,RAM_X+30,HY+90,540,1000),0.2],                                         // Ramesh, exhausted: 'back to the old blue'
    [b.blue-0.05,TVS,0.12],                                                                // ALL PASS
    [b.m9,focus(1.4,MG_X-60,HY+110,540,1000),0.2],                                         // 'my idea!'
    [b.rim,WIDE,0.12],                                                                     // the rimshot: everyone
    [b.r10,focus(1.6,RAM_X+30,HY+80,540,990),0.2],                                         // the punch, to camera
    [b.react,TRI,0.01],                                                                    // the reaction: the mud, the bucket, the finger
    [b.c10,focus(1.0,420,1080,540,1000),0.01],                                             // Gopi + tag
  ];
  let cm=shots[0][1];
  {let i=0; while(i+1<shots.length&&t>=shots[i+1][0]) i++;
   const [t0,c,tr]=shots[i]; cm=c;
   if(i>0&&tr&&t<t0+tr){ const prev=shots[i-1][1]; cm=mixCam(prev,c,ease((t-t0)/tr)) }}
  if(frozen) cm={...cm,z:cm.z*(1+0.04*clamp((t-b.frz)/0.25))};
  if(fz1) cm={...cm,z:cm.z*(1+0.05*clamp((t-b.faaah)/0.8))};
  let sx=0,sy=0; const shake=(t0,d,a_)=>{if(t>t0&&t<t0+d){const q_=(1-(t-t0)/d)*a_; sx+=Math.sin(t*90)*q_; sy+=Math.cos(t*77)*q_}};
  shake(b.small,0.25,14); shake(b.fail,0.35,18); shake(b.home,0.2,10); shake(b.faaah,0.3,14); shake(b.frz,0.12,10); shake(b.splosh,0.25,14); shake(b.splash,0.15,8); shake(b.stamp1,0.2,16); shake(b.stamp2,0.25,20);
  cam.setAttribute("transform",`translate(${540+sx},${1000+sy}) rotate(${cm.r||0}) scale(${cm.z}) translate(${-cm.fx},${-cm.fy})`);
  // sparkles round MY IDEA (screen space)
  SPK.forEach((s_,i)=>{const on=t>=b.idea&&t<b.idea+1.0; const a=i/8*Math.PI*2+(t-b.idea)*2.5;
    s_.setAttribute("opacity",on?1-clamp((t-b.idea-0.7)/0.3):0); s_.setAttribute("transform",`translate(${540+Math.cos(a)*330},${340+Math.sin(a)*110}) scale(${Math.max(0.01,pop(t,b.idea+i*0.04,0.25))*0.9}) rotate(${(t-b.idea)*120})`)});

  // ---------------- HTML overlays ----------------
  {const dm=$("dim"); let a=0, col="#10141E"; if(t>=b.c10&&t<b.end0) a=0.5*clamp((t-b.c10)/0.25); if(reactOn&&t<b.card0) a=0.15; dm.style.opacity=a; dm.style.background=col}
  {const on=t<b.hookOff; $("hook").style.opacity=on?clamp((b.hookOff-t)/0.15):0;
   $("hook").style.transform=`rotate(${-1.5+Math.sin(t*3)*0.6}deg) scale(${t<0.25?1+0.08*Math.sin(t/0.25*Math.PI):1})`;
   const ti=$("title"), ton=t>b.titleIn&&t<b.hookOff; ti.style.opacity=ton?clamp((b.hookOff-t)/0.15):0; ti.style.transform=`scale(${Math.max(0.01,back((t-b.titleIn)/0.3))}) rotate(-2deg)`}
  const schip=(id,on,px,py,t0,rot,s=1,sx_=1)=>{const e=$(id); if(!on){e.style.opacity=0;return} e.style.opacity=1; e.style.left=px+"px"; e.style.top=py+"px"; e.style.transform=`translate(-50%,-50%) scale(${Math.max(0.01,pop(t,t0,0.3))*s*sx_},${Math.max(0.01,pop(t,t0,0.3))*s}) rotate(${rot}deg)`};
  {const e=$("cDemo"); const on=t>=b.small&&t<b.m1+0.4; e.style.opacity=on?1:0;
   if(on){ e.style.left="540px"; e.style.top="350px"; e.style.transform=`translate(-50%,-50%) scale(${lerp(2.4,1,out((t-b.small)/0.12))}) rotate(-4deg)` }}
  schip("cExp",t>=b.orange&&t<b.r2+0.3,540,340,b.orange,2,1);
  schip("cFeat",t>=b.mins&&t<b.type,540,340,b.mins,-3);
  // the night, in three chips (time-lapse)
  {const show_=(id,t0,t1,html)=>{const e=$(id); const on=t>=t0&&t<t1; e.style.opacity=on?1:0; if(on){ if(e.innerHTML!==html) e.innerHTML=html; e.style.transform=`scale(${Math.max(0.01,pop(t,t0,0.3))}) rotate(${id==="k2"?2:-2}deg)` }};
   show_("k1",b.tl0+0.1,b.undo,'🕚 <span class="n">11 PM</span> · ❌ <span class="n">37</span>'); show_("k2",b.tl1-0.05,b.undo,'🕑 <span class="n">2 AM</span> · ☕☕☕'); show_("k3",b.tl2+0.6,b.undo,'🕔 <span class="n">5 AM</span> · 😵'); $("k2").className="kc"; $("k3").className="kc co"}
  schip("cCaps",t>=b.oo&&t<b.m6,540,330,b.oo,-2,1+0.03*Math.sin(t*20));
  schip("cBug",t>=b.home&&t<b.faaah-0.05,540,340,b.home,3);
  schip("cPink",t>=b.pink&&t<b.tl2+0.2,540,700,b.pink,-2);
  schip("cTrain",t>=b.idea&&t<b.r10,540,340,b.idea,-2);
  schip("cMore",reactOn&&t>=b.more&&t<b.card0,560,700,b.more,-3,1+0.03*Math.sin(t*16));
  // the SMALL CHANGE REPORT card (reaction)
  {const on=reactOn&&t<b.card0; const e=$("inv"); e.style.opacity=on?clamp((t-b.rep)/0.1):0; e.style.transform=`scale(${Math.max(0.01,back((t-b.rep)/0.3))}) rotate(-1.5deg)`;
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
   add(b.small,0.1,0.35,"#FFE082"); add(b.orange,0.1,0.25,"#FFCC80"); add(b.fail,0.12,0.45,"#FF5A3C"); add(b.faaah,0.12,0.6,"#E53935"); add(b.blue,0.1,0.3,"#90CAF9"); add(b.frz,0.16,0.85,"#FFFFFF");
   add(b.splosh,0.1,0.35,"#A1887F"); add(b.splash,0.1,0.3,"#B3E5FC"); add(b.stamp1,0.08,0.25,"#FFFFFF"); add(b.stamp2,0.1,0.35,"#FFFFFF");
   $("flash").style.opacity=a; $("flash").style.background=col}
  // subtitles (the punch stays up through the freeze + the silence; none for the reaction or the card)
  const sub=$("sub"); const L=TL.lines.find(l=>t>=l.start-0.1&&t<(l.i===10?b.sil1:l.start+l.dur+0.25));
  if(L&&!(t>b.end0)&&!card){sub.style.opacity=1; sub.innerHTML=`<span class="who" style="background:${COLORS[L.who]}">${NAMES[L.who]}</span><br>${subFix(L.text)}`} else sub.style.opacity=0;
}
function show(id,on,s=1,extra=""){const e=$(id); e.style.opacity=on?1:0; if(on) e.style.transform=`${extra} scale(${Math.max(0.01,s)})`}

window.render=function(t){ frame(t) };
