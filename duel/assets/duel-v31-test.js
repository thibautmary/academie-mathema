





"use strict";
const $=id=>document.getElementById(id);
const nodes={mat:$("mat"),robot:$("robot"),blast:$("blast"),flash:$("flash"),combo:$("comboText"),damage:$("damage"),impact:$("impact"),wave:$("wave"),shield:$("shield"),tag:$("attackTag"),arena:$("arena"),rings:$("fxRings"),infinity:$("infinityFx"),particles:$("particles")};
const originalMat=nodes.mat.querySelector?.(".sprite-raster")?.src||nodes.mat.src,originalRobot=nodes.robot.querySelector?.(".sprite-raster")?.src||nodes.robot.src;const ENEMY_MAX=270;
const poses={elbowStrike:DUEL_SPRITES[0],uppercutStrike:DUEL_SPRITES[1],kneeStrike:DUEL_SPRITES[2],roundhouseStrike:DUEL_SPRITES[3],sweepStrike:DUEL_SPRITES[4],flyingStrike:DUEL_SPRITES[5],guard:DUEL_SPRITES[6],punchWind:DUEL_SPRITES[7],punchMid:DUEL_SPRITES[8],punchRecover:DUEL_SPRITES[9],kickKnee:DUEL_SPRITES[10],kickMid:DUEL_SPRITES[11],kickRecoil:DUEL_SPRITES[12],kickLand:DUEL_SPRITES[13],jumpCrouch:DUEL_SPRITES[14],jumpAscend:DUEL_SPRITES[15],jumpDescend:DUEL_SPRITES[16],jumpLand:DUEL_SPRITES[17],robotGuard:DUEL_SPRITES[18],robotWind:DUEL_SPRITES[19],robotMid:DUEL_SPRITES[20],robotKnee:DUEL_SPRITES[21],robotRecoil:DUEL_SPRITES[22],robotFly:DUEL_SPRITES[23],waveGather:DUEL_SPRITES[24],waveMid:DUEL_SPRITES[25],waveRecover:DUEL_SPRITES[26],punch:DUEL_SPRITES[27],kick:DUEL_SPRITES[28],wave:DUEL_SPRITES[29],block:DUEL_SPRITES[30],jump:DUEL_SPRITES[31],rear:DUEL_SPRITES[32],robotPunch:DUEL_SPRITES[33],robotKick:DUEL_SPRITES[34],robotRear:DUEL_SPRITES[35],neutralMat:DUEL_SPRITES[36],neutralRobot:DUEL_SPRITES[37],dashStart:DUEL_SPRITES[38],dashA:DUEL_SPRITES[39],dashB:DUEL_SPRITES[40],dashBrake:DUEL_SPRITES[41],backStep:DUEL_SPRITES[42],duck:DUEL_SPRITES[43],matRecoil:DUEL_SPRITES[44],landTurn:DUEL_SPRITES[45],robotAdvance:DUEL_SPRITES[46],robotSlide:DUEL_SPRITES[47],robotRecover:DUEL_SPRITES[48],robotDown:DUEL_SPRITES[49]};
const heroAssets={"prof":{"dash":DUEL_SPRITES[50],"guard":DUEL_SPRITES[51],"uppercutStrike":DUEL_SPRITES[52],"kneeStrike":DUEL_SPRITES[53],"cast":DUEL_SPRITES[54],"elbowStrike":DUEL_SPRITES[55],"idle":DUEL_SPRITES[56],"charge":DUEL_SPRITES[57],"sweepStrike":DUEL_SPRITES[58],"roundhouseStrike":DUEL_SPRITES[59],"punch":DUEL_SPRITES[60],"flyingStrike":DUEL_SPRITES[61]},"aria":{"dash":DUEL_SPRITES[62],"guard":DUEL_SPRITES[63],"uppercutStrike":DUEL_SPRITES[64],"kneeStrike":DUEL_SPRITES[65],"cast":DUEL_SPRITES[66],"elbowStrike":DUEL_SPRITES[67],"idle":DUEL_SPRITES[68],"charge":DUEL_SPRITES[69],"sweepStrike":DUEL_SPRITES[70],"roundhouseStrike":DUEL_SPRITES[71],"punch":DUEL_SPRITES[72],"flyingStrike":DUEL_SPRITES[73]},"ali":{"dash":DUEL_SPRITES[74],"guard":DUEL_SPRITES[75],"uppercutStrike":DUEL_SPRITES[76],"kneeStrike":DUEL_SPRITES[77],"cast":DUEL_SPRITES[78],"elbowStrike":DUEL_SPRITES[79],"idle":DUEL_SPRITES[80],"charge":DUEL_SPRITES[81],"sweepStrike":DUEL_SPRITES[82],"roundhouseStrike":DUEL_SPRITES[83],"punch":DUEL_SPRITES[84],"flyingStrike":DUEL_SPRITES[85]},"ana":{"dash":DUEL_SPRITES[86],"guard":DUEL_SPRITES[87],"uppercutStrike":DUEL_SPRITES[88],"kneeStrike":DUEL_SPRITES[89],"cast":DUEL_SPRITES[90],"elbowStrike":DUEL_SPRITES[91],"idle":DUEL_SPRITES[92],"charge":DUEL_SPRITES[93],"sweepStrike":DUEL_SPRITES[94],"roundhouseStrike":DUEL_SPRITES[95],"punch":DUEL_SPRITES[96],"flyingStrike":DUEL_SPRITES[97]},"mystery":{"dash":DUEL_SPRITES[98],"guard":DUEL_SPRITES[99],"uppercutStrike":DUEL_SPRITES[100],"kneeStrike":DUEL_SPRITES[101],"cast":DUEL_SPRITES[102],"elbowStrike":DUEL_SPRITES[103],"idle":DUEL_SPRITES[104],"charge":DUEL_SPRITES[105],"sweepStrike":DUEL_SPRITES[106],"roundhouseStrike":DUEL_SPRITES[107],"punch":DUEL_SPRITES[108],"flyingStrike":DUEL_SPRITES[109]},"geo":{"dash":DUEL_SPRITES[110],"guard":DUEL_SPRITES[111],"uppercutStrike":DUEL_SPRITES[112],"kneeStrike":DUEL_SPRITES[113],"cast":DUEL_SPRITES[114],"elbowStrike":DUEL_SPRITES[115],"idle":DUEL_SPRITES[116],"charge":DUEL_SPRITES[117],"sweepStrike":DUEL_SPRITES[118],"roundhouseStrike":DUEL_SPRITES[119],"punch":DUEL_SPRITES[120],"flyingStrike":DUEL_SPRITES[121]}};
/* V27 – the academy roster; each fighter owns original registered animation cels. */
const heroRoster={
 mat:{name:"Mathéo",symbol:"∞",specialty:"Infini",power:"Pouvoir de l’infini",projectile:"Sphères de l’infini",ultimate:"Déchaînement de l’infini",color:"#35bbff",base:"#126aee",light:"#8deaff",tone:1,shape:"infinity"},
 ali:{name:"Ali",symbol:"×",specialty:"Algèbre",power:"Équilibre de l’inconnue",projectile:"Croix algébriques",ultimate:"Équilibre absolu",color:"#d94f77",base:"#8e2249",light:"#ffc1d4",tone:.83,shape:"cross"},
 ana:{name:"Ana",symbol:"%",specialty:"Analyse",power:"Analyse des possibles",projectile:"Anneaux d’analyse",ultimate:"Énergie des possibles",color:"#6bf180",base:"#148d44",light:"#ceff9d",tone:1.26,shape:"circle"},
 aria:{name:"Aria",symbol:"Σ",specialty:"Arithmétique",power:"Énergie des sommes",projectile:"Sigmas d’énergie",ultimate:"Somme absolue",color:"#ffd55c",base:"#dc8e16",light:"#fff1a1",tone:1.12,shape:"sigma"},
 geo:{name:"Géo",symbol:"△",specialty:"Géométrie",power:"Maîtrise géométrique",projectile:"Triangles d’énergie",ultimate:"Tempête géométrique",color:"#ff6268",base:"#c9183b",light:"#ffc0a0",tone:.95,shape:"triangle"},
 mystery:{name:"Mystère",symbol:"∀",specialty:"Héros mystérieux",power:"Énergie mystérieuse",projectile:"Sceaux ∀",ultimate:"Éveil mystérieux",color:"#c4c9fa",base:"#555780",light:"#eef0ff",tone:.69,shape:"forall",scale:1.04},
 prof:{name:"Professeur",symbol:"π",specialty:"Maître de l’académie",power:"Maîtrise mathématique",projectile:"Ondes π",ultimate:"Maîtrise absolue",color:"#ffac69",base:"#9d542c",light:"#fff3cf",tone:.76,shape:"pi",scale:1.13}
};
let selectedHero="mat";
const hero=()=>heroRoster[selectedHero];
const heroPoseMap={
 neutralMat:"guard",guard:"guard",punchWind:"guard",punchMid:"punch",punchRecover:"guard",
 kickKnee:"kneeStrike",kickMid:"roundhouseStrike",kick:"roundhouseStrike",kickRecoil:"kneeStrike",kickLand:"guard",
 jumpCrouch:"sweepStrike",jumpAscend:"kneeStrike",jump:"flyingStrike",jumpDescend:"kneeStrike",jumpLand:"guard",rear:"guard",
 waveGather:"charge",waveMid:"charge",wave:"cast",waveRecover:"guard",block:"guard",punch:"punch",
 dashStart:"dash",dashA:"dash",dashB:"dash",dashBrake:"guard",backStep:"dash",duck:"sweepStrike",matRecoil:"guard",landTurn:"guard",
 elbowStrike:"elbowStrike",uppercutStrike:"uppercutStrike",kneeStrike:"kneeStrike",roundhouseStrike:"roundhouseStrike",sweepStrike:"sweepStrike",flyingStrike:"flyingStrike"
};
const resolvePose=(id)=>{
 const key=id==="neutralMat"||!id?"guard":id;
 return selectedHero==="mat"||key.startsWith("robot")?poses[key]:heroAssets[selectedHero][heroPoseMap[key]||"guard"];
};
const resolveRobot=(id)=>poses[!id||id==="neutralRobot"?"robotGuard":id]||poses.robotGuard;
function selectHero(id){
 if(!heroRoster[id])return;
 selectedHero=id;const h=hero();
 nodes.arena.style.setProperty("--hero-scale",h.scale||1);nodes.arena.style.setProperty("--hero-color",h.color);nodes.arena.style.setProperty("--hero-base",h.base);nodes.arena.style.setProperty("--hero-light",h.light);
 document.querySelector(".hero-label").textContent=h.symbol+" "+h.name.toUpperCase();nodes.arena.setAttribute("aria-label","Combat entre "+h.name+" et la Sentinelle");nodes.mat.setAttribute("aria-label",h.name+", "+h.specialty);nodes.infinity.textContent=h.symbol;
 $("heroPowerIcon").textContent=h.symbol;$("powerTitle").textContent=h.power;$("heroDescription").textContent=h.specialty+" · "+h.power;
 for(const b of $("heroPicker").querySelectorAll("button")){const active=b.dataset.hero===id;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active))}
 spriteRender.preload(id==="mat"?[]:Object.values(heroAssets[id]));
 setPose(null);
}
function initRoster(){
 for(const [id,h] of Object.entries(heroRoster)){
  const button=document.createElement("button");button.type="button";button.className="hero-choice";button.dataset.hero=id;button.style.setProperty("--hero-card",h.color);button.setAttribute("aria-pressed","false");button.setAttribute("aria-label",h.name+" – "+h.specialty);
  const portrait=document.createElement("img");portrait.src=id==="mat"?poses.guard:heroAssets[id].guard;portrait.alt="";portrait.draggable=false;
  const name=document.createElement("strong");name.textContent=h.name;
  const glyph=document.createElement("span");glyph.className="hero-glyph";glyph.textContent=h.symbol;
  button.append(portrait,glyph,name);button.addEventListener("click",()=>{selectHero(id);sound("select")});$("heroPicker").append(button);
 }
 selectHero("mat");
}

const images=Object.values(poses).map(src=>{const i=new Image();i.src=src;return i});
/* Double-buffered, registered sprite cels. The game logic still sees a normal .src. */
const spriteRender=(()=>{
 const sourceMap=new Map(Object.entries(poses).map(([key,src],index)=>[src,{key,image:images[index]}]));
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const records=[];
 function preload(sources){const keep=new Set(sources);for(const [src,e] of sourceMap){if(e.custom&&!keep.has(src))sourceMap.delete(src)}for(const src of sources){if(!sourceMap.has(src)){const image=new Image();image.src=src;sourceMap.set(src,{image,custom:true})}}}
 function add(node){
  if(!node||!node.querySelector)return;
  const raster=node.querySelector(".sprite-raster"),canvas=node.querySelector(".sprite-canvas");
  if(!raster||!canvas||!canvas.getContext)return;
  const context=canvas.getContext("2d");if(!context)return;
  let current=raster.src,visible=null,raf=0,generation=0;
  const ready=image=>image&&image.complete&&image.naturalWidth>0;
  function paint(image){
   if(!ready(image))return false;
   context.clearRect(0,0,canvas.width,canvas.height);context.globalCompositeOperation="source-over";context.globalAlpha=1;
   context.drawImage(image,0,0,canvas.width,canvas.height);node.dataset.renderer="canvas";visible=image;return true
  }
  function display(value){
   if(value===current){const entry=sourceMap.get(value);if(entry&&ready(entry.image))paint(entry.image);return;}
   let prev=visible,next=sourceMap.get(value),ticket=++generation;
   current=value;raster.src=value;
   if(raf&&typeof cancelAnimationFrame==="function")cancelAnimationFrame(raf);raf=0;
   if(!next||!ready(next.image)){
    node.dataset.renderer="raster";
    if(next?.image?.addEventListener)next.image.addEventListener("load",()=>{if(generation===ticket)paint(next.image)},{once:true});return
   }
   if(!prev||!ready(prev)||reduce||typeof requestAnimationFrame!=="function"){paint(next.image);return}
   paint(next.image); // one registered cel only

  }
  try{Object.defineProperty(node,"src",{get:()=>current,set:display,configurable:true})}catch{return}
  const initial=sourceMap.get(current);if(initial){if(!paint(initial.image)&&initial.image.addEventListener)initial.image.addEventListener("load",()=>{if(current===raster.src&&generation===0)paint(initial.image)},{once:true})}
  records.push(node);
 }
 add(nodes.mat);add(nodes.robot);return{records,preload}
})();

const moves=[
 {id:"punch",title:"Coup de poing",damage:17},
 {id:"kick",title:"Coup de pied",damage:20},
 {id:"wave",title:"Onde de l’infini",damage:22}
];
const state={phase:"setup",hp:100,enemy:ENEMY_MAX,energy:0,combo:0,best:0,xp:0,good:0,total:0,question:null,number:0,topic:"mix",level:1,timed:false,deadline:0,duration:0,attackCount:0,guardStreak:0,guardTarget:3,guards:0,defenseTotal:0,defenseQuestion:null,missedQuestion:null,sequence:[],step:0,remaining:0,superCount:0};
let timer=null,transition=null,soundOn=true;
/* Choreography: movement, cel changes and impact use the same shared timeline. */
const posePlayer=(()=>{
 const tracks=new Map();let raf=0;
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const change=(side,id)=>{const node=nodes[side],src=side==="mat"?resolvePose(id):resolveRobot(id);if(!node||!src)return;if(node.src!==src)node.src=src;node.dataset.frame=id};
 const drive=t=>{raf=0;for(const [side,track] of tracks){let elapsed=Math.max(0,t-track.start);while(track.index+1<track.frames.length&&track.frames[track.index+1][0]<=elapsed)track.index++;change(side,track.frames[track.index][1]);if(track.index===track.frames.length-1)tracks.delete(side)}if(tracks.size)raf=requestAnimationFrame(drive)};
 function stop(side){tracks.delete(side)}
 function clear(){tracks.clear();if(raf&&typeof cancelAnimationFrame==="function")cancelAnimationFrame(raf);raf=0}
 function play(side,frames,fallback){stop(side);if(reduce||typeof requestAnimationFrame!=="function"){change(side,fallback||frames[0][1]);return}change(side,frames[0][1]);tracks.set(side,{frames,index:0,start:performance.now()});if(!raf)raf=requestAnimationFrame(drive)}
 function attack(kind){
  const moves={
   punch:[[0,"guard"],[42,"dashStart"],[99,"dashA"],[153,"dashB"],[207,"dashBrake"],[253,"punchMid"],[292,"punch"],[418,"punchMid"],[508,"punchRecover"],[605,"backStep"],[733,"backStep"],[865,"guard"],[1010,"guard"]],
   kick:[[0,"guard"],[65,"dashStart"],[135,"dashA"],[202,"dashB"],[275,"kickKnee"],[341,"kickMid"],[422,"kick"],[570,"kickRecoil"],[673,"kickLand"],[785,"backStep"],[920,"guard"],[1090,"guard"]],
   wave:[[0,"guard"],[55,"waveGather"],[155,"waveGather"],[245,"waveMid"],[365,"wave"],[610,"waveMid"],[700,"waveRecover"],[830,"backStep"],[970,"guard"],[1090,"guard"]]
  };
  const hit={punch:300,kick:440,wave:390}[kind],m=nodes.arena;
  if(m.style&&m.style.setProperty)m.style.setProperty("--hit-delay",hit+"ms");
  play("mat",moves[kind]||moves.punch,kind);
  play("robot",[[0,"robotGuard"],[hit,"robotRecoil"],[hit+90,"robotSlide"],[hit+270,"robotRecover"],[hit+440,"robotGuard"],[hit+600,"robotGuard"]],"robotGuard");
 }
 function threat(kind){play("robot",kind==="punch"?[[0,"robotGuard"],[80,"robotAdvance"],[145,"robotWind"],[255,"robotMid"],[395,"robotPunch"]]:[[0,"robotGuard"],[90,"robotAdvance"],[190,"robotKnee"],[380,"robotKick"]],kind==="punch"?"robotPunch":"robotKick")}
 function counter(block){
  play("robot",[[0,"robotGuard"],[65,"robotAdvance"],[150,"robotWind"],[235,"robotMid"],[320,"robotPunch"],[540,block?"robotRecoil":"robotSlide"],[760,"robotRecover"],[980,"robotGuard"],[1310,"robotGuard"]],"robotPunch");
  play("mat",block?[[0,"guard"],[105,"duck"],[180,"waveGather"],[310,"block"],[650,"waveRecover"],[920,"backStep"],[1160,"guard"]]:[[0,"guard"],[180,"duck"],[335,"matRecoil"],[540,"backStep"],[730,"jumpLand"],[1000,"guard"]],block?"block":"guard")
 }
 function parry(){play("mat",[[0,"guard"],[65,"duck"],[120,"block"],[405,"waveRecover"],[620,"backStep"],[790,"guard"]],"block");play("robot",[[0,"robotPunch"],[115,"robotRecoil"],[280,"robotSlide"],[510,"robotRecover"],[780,"robotGuard"]],"robotPunch")}
 function vault(){play("mat",[[0,"guard"],[72,"jumpCrouch"],[182,"jumpAscend"],[335,"jump"],[620,"jumpDescend"],[963,"jumpLand"],[1250,"landTurn"],[1450,"rear"]],"jump");play("robot",[[0,"robotKick"],[420,"robotKnee"],[660,"robotRecover"],[850,"robotGuard"],[1230,"robotRear"]],"robotKick")}
 function finisher(){play("mat",[[0,"punchWind"],[185,"waveGather"],[330,"dashBrake"],[470,"punchMid"],[640,"punch"],[1040,"punchMid"],[1250,"punchRecover"],[1550,"backStep"],[1850,"guard"]],"punch");play("robot",[[0,"robotRear"],[675,"robotRecoil"],[855,"robotFly"],[1770,"robotDown"]],"robotRear")}
 return{attack,threat,counter,parry,vault,finisher,clear,play}
})();

/* Environment integration: the arena is the original illustration, mapped to a physical floor plane. */
const arenaScene=(()=>{
 const world=$("fightWorld"),canvas=$("arenaFloor"),front=$("arenaFront");
 const g=canvas?.getContext?.("2d");const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const sourceW=1672,sourceH=941;let W=0,H=0,scale=1,ox=0,oy=0,floor=0,particles=[],footHistory={},lastTime=0,frameCounter=0;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),map=(u,v)=>[ox+u*sourceW*scale,oy+v*sourceH*scale];
 // Near stone rim in the validated background, kept in front of the fighters.
 const edge=[[0,.80],[.08,.81],[.13,.81],[.17,.807],[.22,.845],[.28,.866],[.34,.88],[.43,.886],[.50,.887],[.57,.886],[.66,.877],[.73,.859],[.80,.835],[.86,.803],[.91,.81],[1,.81],[1,1],[0,1]];
 function layout(){
  if(!g)return false;
  let w=canvas.clientWidth||world.clientWidth||0,h=canvas.clientHeight||world.clientHeight||0;
  if(!w||!h)return false;
  if(w===W&&h===H)return true;W=w;H=h;
  const d=Math.min(1,window.devicePixelRatio||1);canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0);
  scale=Math.max(W/sourceW,H/sourceH);ox=(W-sourceW*scale)/2;oy=(H-sourceH*scale)/2;
  floor=map(.5,.815)[1];world.style.setProperty("--floor-bottom",((H-floor)/H*100).toFixed(3)+"%");
  const points=edge.map(([u,v])=>{const [x,y]=map(u,v);return x.toFixed(1)+"px "+y.toFixed(1)+"px"});
  if(front?.style)front.style.clipPath="polygon("+points.join(",")+")";
  return true;
 }
 function floorPath(){const c=map(.5,.747);let rx=sourceW*scale*.352,ry=sourceH*scale*.132;g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,Math.PI*2);g.clip()}
 function rect(node){
  if(node?.getBoundingClientRect&&world?.getBoundingClientRect){const b=node.getBoundingClientRect(),a=world.getBoundingClientRect();if(a.width>0&&a.height>0)return {x:(b.left+b.width*.5-a.left)*W/a.width,y:(b.bottom-a.top)*H/a.height,w:b.width*W/a.width,h:b.height*H/a.height}}
  return null
 }
 function pointGlow(x,y,rx,ry,color,alpha){if(rx<=0||ry<=0||alpha<=0)return;g.save();g.translate(x,y);g.scale(1,ry/rx);g.globalAlpha=alpha;let p=g.createRadialGradient(0,0,0,0,0,rx);p.addColorStop(0,color);p.addColorStop(.3,color+"a0");p.addColorStop(1,color+"00");g.fillStyle=p;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()}
 function radialShadow(x,y,rx,ry,a){
  if(!(rx>0&&ry>0&&a>0))return;
  g.save();g.translate(x,y);g.scale(1,ry/rx);let p=g.createRadialGradient(0,0,0,0,0,rx);
  p.addColorStop(0,"rgba(28,15,9,"+(a*.93)+")");p.addColorStop(.44,"rgba(32,19,14,"+(a*.72)+")");p.addColorStop(1,"rgba(33,19,15,0)");g.fillStyle=p;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()
 }
 function cast(node,r,side){
  let baseline=floor;
  let elevation=clamp(baseline-r.y,0,H*.50);
  const separation=elevation/H,body=r.w*.31,contact=1-clamp(separation*2.8,0,.8);
  const x=r.x,y=baseline-1; // feet remain on the floor plane while the body jumps
  g.save();floorPath();
  radialShadow(x+7+elevation*.18,y+3,Math.max(13,body*(.95+separation*1.9)),Math.max(3,body*.24+elevation*.06),.58*contact);
  if(elevation<H*.07)radialShadow(x,y,Math.max(12,body*.62),Math.max(2.5,body*.095),.65*contact);
  // Cast the actual registered silhouette across the stones. No extra drawn character.
  const local=node.querySelector?.(node.dataset.renderer==="canvas"?".sprite-canvas":".sprite-raster");
  if(local&&(local.width||local.naturalWidth)&&(local.height||local.naturalHeight)){
   g.save();try{
    g.globalAlpha=.18*contact;g.filter="brightness(0)";
    g.translate(x+elevation*.22,y);g.transform(1,0,-.53,-.105,0,0);
    g.drawImage(local,-r.w/2,-r.h,r.w,r.h)
   }catch{}finally{g.restore()}
  }
  if(side==="mat"&&state.combo){let p=clamp(state.combo/10,0,1);pointGlow(x,y-3,body*(.7+1.5*p),Math.max(4,body*(.20+.25*p)),hero().color,.1+.45*p)}
  if(side==="robot"&&state.phase==="defense"){const c=clamp(1-(state.deadline-performance.now())/Math.max(1,state.duration),0,1);pointGlow(x,y,body*(.7+c),body*.24,"#ff513b",.1+.4*c)}
  g.restore();
  const old=footHistory[side];
  if(!reduced&&old&&lastTime&&Math.abs(x-old.x)>W*.009&&elevation<H*.05&&frameCounter%3===0)spawn(x,y,4,Math.sign(x-old.x),"dust");
  if(!reduced&&old&&old.elevation>H*.045&&elevation<H*.025)spawn(x,y,15,0,"dust");
  footHistory[side]={x,elevation};
 }
 function spawn(x,y,n,dir=0,kind="dust"){
  if(reduced)return;for(let i=0;i<n;i++){
   const vx=(Math.random()-.5)*W*.10-dir*W*.05,vy=-(Math.random()*.10+.015)*H;
   particles.push({x,y:y-2,vx,vy,birth:lastTime||performance.now(),life:350+Math.random()*450,size:(2+Math.random()*7)*H/500,kind})
  }
 }
 function impact(kind,x,power=0){
  if(!g||!layout())return;const n=kind==="super"?34:Math.round(8+power*2);
  spawn(clamp(x*W,0,W),floor,n,0,kind==="super"?"blue":"dust")
 }
 function ambient(t){
  // Warm torchlight animates over the original braziers without altering their architecture.
  for(const [ux,uy] of [[.069,.603],[.937,.629]]){
   const [x,y]=map(ux,uy);if(x<-70||x>W+70)continue;
   const s=H/520,p=.75+.11*Math.sin(t*.008+ux*13)+.06*Math.sin(t*.018);
   pointGlow(x,y-15*s,36*s*p,45*s*p,"#ffb74b",.12+.17*p);
   if(!reduced)for(let i=0;i<6;i++){const f=(t*.0003+i*.177+ux)%1;let xx=x+Math.sin(f*7+i*3)*14*s,yy=y-f*70*s;pointGlow(xx,yy,(1.6+1.8*(1-f))*s,(2.7+2*(1-f))*s,"#ffd57b",(1-f)*.48)}
  }
  if(!reduced){ // illuminated motes are subtle, mostly in the rear volume of the room
   for(let i=0;i<10;i++){let r=i*2.399,a=(t*.000018+i*.147)%1,u=(.5+.47*Math.sin(r+t*.00011)),v=.23+a*.40;let [x,y]=map(u,v);if(x<0||x>W||y<0||y>H)continue;let alpha=(.16+.14*Math.sin(r+t*.002))*Math.sin(a*Math.PI);pointGlow(x,y,1.7*H/500,1.7*H/500,"#ffe5a2",alpha)}
  }
 }
 function render(t){
  if(!layout())return;frameCounter++;g.clearRect(0,0,W,H);ambient(t);
  for(const side of ["mat","robot"]){const r=rect(nodes[side]);if(r)cast(nodes[side],r,side)}
  particles=particles.filter(p=>t-p.birth<p.life);g.save();floorPath();
  for(const p of particles){const z=Math.max(0,(t-p.birth)/p.life),sec=(t-p.birth)/1000,x=p.x+p.vx*sec,y=p.y+p.vy*sec+H*.12*sec*sec,r=p.size*(.8+z*2.7);
   if(p.kind==="blue")pointGlow(x,y,r*2,r,hero().light,(1-z)*.34);else pointGlow(x,y,r*1.5,r,"#d0aa7c",(1-z)*.35)
  }g.restore();lastTime=t
 }
 function clear(){particles=[];footHistory={};lastTime=0;if(g&&layout())g.clearRect(0,0,W,H)}
 function floorY(){return floor||H*.815}
 if(g){layout();if(typeof ResizeObserver==="function"){const ro=new ResizeObserver(()=>{W=0;H=0;render(performance.now())});ro.observe(world)}}
 return{render,impact,clear,floorY,layout}
})();

/* Moteur d'effets de MATHEMA — dessin temps réel, sans service ni ressource externe. */
const arcadeFX=(()=>{
 const canvas=$("arcadeCanvas"),world=$("fightWorld"),title=$("arcadeTitle");
 const g=canvas&&canvas.getContext?canvas.getContext("2d"):null;
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let effects=[],camera=null,last=0,raf=0,W=1,H=1,S=1,visualPower=0,powerClock=0;
 const now=()=>performance.now(),pi=Math.PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const palette={blue:["#062cff","#159bff","#68e6ff","#ecffff"],red:["#9b0929","#ff304d","#ffab6c","#fff5cf"],gold:["#a43d13","#ff9b27","#ffe5a7","#ffffff"]};
 function color(p,i){if(p==="blue"){const h=hero();return [h.base,h.color,h.light,"#fffdf2"][i]}return (palette[p]||palette.blue)[i]}
 function size(){if(!g)return;let w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=Math.min(1,window.devicePixelRatio||1);if(w!==W||h!==H||canvas.width!==Math.round(w*d)){W=w;H=h;S=H/500;canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0)}}
 function line(points,c,w=1,alpha=1,blur=0){if(points.length<2||alpha<=0)return;g.save();g.globalAlpha=clamp(alpha);g.strokeStyle=c;g.lineWidth=w*S;g.shadowBlur=blur*S;g.shadowColor=c;g.lineCap="round";g.lineJoin="round";g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore()}
 function ellipse(x,y,rx,ry,c,w=2,a=1,rot=0,blur=0,start=0,end=2*pi){if(rx<=0||ry<=0||a<=0)return;g.save();g.globalAlpha=clamp(a);g.strokeStyle=c;g.lineWidth=w*S;g.shadowColor=c;g.shadowBlur=blur*S;g.beginPath();g.ellipse(x,y,rx,ry,rot,start,end);g.stroke();g.restore()}
 function glow(x,y,r,p,a){if(r<=0||a<=0)return;g.save();g.globalAlpha=clamp(a);let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,color(p,3));q.addColorStop(.10,color(p,2));q.addColorStop(.27,color(p,1)+"bc");q.addColorStop(.63,color(p,0)+"3c");q.addColorStop(1,color(p,0)+"00");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
 function halo(x,y,r,p,a){ellipse(x,y,r,r*.83,color(p,1),10,a*.31,0,26);ellipse(x,y,r,r*.83,color(p,2),2.4,a,0,10);ellipse(x,y,r*.94,r*.78,color(p,3),.9,a*.72,0,0)}
 function star(x,y,r,p,a,seed=0){let pts=[];for(let i=0;i<16;i++){let z=i*pi/8+seed,r2=i%2?r*.13:r*(i%4===0?1.16:.64);pts.push([x+Math.cos(z)*r2,y+Math.sin(z)*r2]);}g.save();g.globalAlpha=clamp(a);g.fillStyle=color(p,3);g.shadowBlur=22*S;g.shadowColor=color(p,1);g.beginPath();pts.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath();g.fill();g.restore()}
 function particles(x,y,t,p,e,scale=1){for(let i=0;i<e.seeds.length;i++){const [a,r,v,delay,f]=e.seeds[i];let z=clamp((t-delay)/(1-delay));if(t<delay||z>=1)continue;const rr=(26+230*r)*S*scale*(1-(1-z)**2),px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr+z*z*48*S,alpha=(1-z)**1.45;const tail=(12+70*v)*S*scale*(1-z);line([[px-Math.cos(a)*tail,py-Math.sin(a)*tail],[px,py]],color(p,1),4.4*f,alpha*.65,12);line([[px-Math.cos(a)*tail*.62,py-Math.sin(a)*tail*.62],[px,py]],color(p,3),Math.max(.7,1.8*f),alpha,2)}}
 function speeds(x,y,t,p,e,amount=1){let a=clamp(1-t)*.7;for(let i=0;i<30;i++){let q=e.seeds[i%e.seeds.length],th=q[0],r=(90+q[1]*220)*S*(.44+t),r2=r+(75+q[2]*150)*S*amount;line([[x+Math.cos(th)*r2,y+Math.sin(th)*r2],[x+Math.cos(th)*r,y+Math.sin(th)*r]],i%4===0?color(p,3):color(p,2),i%3===0?2.2:1.05,a*(.4+q[3]),0)}}
 function dust(x,t,e,p="gold",amount=1){const y=arenaScene.floorY()||H*.82;for(let i=0;i<12;i++){let q=e.seeds[i],dx=(q[1]-.5)*520*S*t,dy=(q[2]+.2)*50*S*Math.sin(t*pi);glow(x+dx,y-dy,(12+q[1]*35)*S*(.5+t),p,(1-t)*.075*amount)}ellipse(x,y,Math.max(1,(35+260*t)*S*amount),Math.max(1,(5+45*t)*S),color(p,2),1.5,(1-t)*.65,0,10)}
 function infinity(cx,cy,rx,ry,phase,p,a,th=2.5){
  const shape=hero().shape, paths=[];
  if(shape==="infinity"){let pts=[];for(let i=0;i<=95;i++){let u=2*pi*i/95+phase;pts.push([cx+rx*Math.cos(u)/(1+Math.sin(u)**2),cy+ry*2*Math.sin(u)*Math.cos(u)/(1+Math.sin(u)**2)])}paths.push(pts)}
  else if(shape==="cross"){paths.push([[cx-rx*.65,cy-ry],[cx+rx*.65,cy+ry]],[[cx-rx*.65,cy+ry],[cx+rx*.65,cy-ry]])}
  else if(shape==="circle"){for(let j=0;j<2;j++){let pts=[];for(let i=0;i<=48;i++){let u=2*pi*i/48;pts.push([cx+rx*(1-j*.42)*Math.cos(u),cy+ry*(1-j*.42)*Math.sin(u)])}paths.push(pts)}}
  else if(shape==="sigma"){paths.push([[cx+rx*.55,cy-ry],[cx-rx*.60,cy-ry],[cx+rx*.12,cy],[cx-rx*.60,cy+ry],[cx+rx*.55,cy+ry]])}
  else if(shape==="forall"){paths.push([[cx-rx*.75,cy-ry],[cx,cy+ry],[cx+rx*.75,cy-ry]],[[cx-rx*.43,cy-.12*ry],[cx+rx*.43,cy-.12*ry]])}
  else if(shape==="pi"){paths.push([[cx-rx*.72,cy-ry],[cx+rx*.76,cy-ry]],[[cx-rx*.35,cy-ry],[cx-rx*.43,cy+ry]],[[cx+rx*.35,cy-ry],[cx+rx*.24,cy+ry*.73],[cx+rx*.64,cy+ry*.87]])}
  else{paths.push([[cx,cy-ry*1.2],[cx+rx*.85,cy+ry],[cx-rx*.85,cy+ry],[cx,cy-ry*1.2]])}
  for(const pts of paths){line(pts,color(p,0),th*10,a*.25,20);line(pts,color(p,1),th*4,a*.72,13);line(pts,color(p,2),th*2.2,a,6);line(pts,color(p,3),th*.75,a,2)}
 }
 function shield(cx,cy,r,progress,time,alpha=1){if(r<1)return;g.save();g.globalAlpha=alpha;let q=g.createRadialGradient(cx-r*.31,cy-r*.29,r*.06,cx,cy,r);q.addColorStop(0,"#ecffff19");q.addColorStop(.50,color("blue",1)+"09");q.addColorStop(.78,color("blue",0)+"2b");q.addColorStop(.93,color("blue",1)+"65");q.addColorStop(.98,color("blue",2)+"bb");q.addColorStop(1,color("blue",2)+"22");g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,2*pi);g.fill();g.restore();ellipse(cx,cy,r,r,color("blue",1),8,alpha*.75,0,30);ellipse(cx,cy,r,r,color("blue",3),2.1,alpha,0,12);for(let n=0;n<4;n++){let tilt=.55*n+time*.12,ry=r*(.23+.15*n);ellipse(cx,cy,r*.99,ry,color("blue",2),1.1,alpha*(.25+n*.08),tilt,8)}for(let i=0;i<14;i++){let th=2*pi*i/14+time*.46;glow(cx+Math.cos(th)*r,cy+Math.sin(th)*r,(5+progress*5)*S,"blue",alpha*.63)}ellipse(cx,cy,r*1.08,r*1.08,color("blue",1),2,alpha*.48,0,14,time%6.28,time%6.28+pi*(.55+progress*1.2))}
 function aura(t){
  if(state.phase==="setup"||state.phase==="end")return;
  const target=clamp(state.combo/10),dt=powerClock?Math.max(0,Math.min(.1,t-powerClock)):.016;powerClock=t;
  visualPower+=(target-visualPower)*(1-Math.exp(-dt*7));if(target===0&&visualPower<.004)visualPower=0;
  let rear=false,cx=(rear?.75:.29)*W,cy=H*.55,foot=arenaScene.floorY()||H*.82;
  // The aura follows the actual moving hero, not a fixed point in the arena.
  if(nodes.mat.getBoundingClientRect&&world.getBoundingClientRect){const b=nodes.mat.getBoundingClientRect(),w=world.getBoundingClientRect();if(w.width&&w.height){cx=clamp((b.left+b.width*.5-w.left)/w.width,.02,.98)*W;foot=clamp((b.bottom-w.top)/w.height,-.1,1)*H;cy=foot-H*.30}}
  if(visualPower>.004){
   let p=visualPower,r=(38+125*p)*S,amt=clamp(p*1.2),height=(.40+.31*p)*H;
   glow(cx,foot-10*S,r*1.15,"blue",.08+amt*.35);
   ellipse(cx,foot,r*.92,r*.19,color("blue",2),1.2+6*p,amt*.88,0,18);
   ellipse(cx,foot,r*1.22,r*.27,color("blue",0),1.4+3*p,amt*.65,0,12);
   // A growing envelope of concentric arcs; more rings emerge with every success.
   for(let i=0;i<Math.max(1,Math.ceil(p*5));i++){
    let q=clamp(p*5-i),a=t*(.55+.12*i)+i*2.399,yy=foot-height*(i+1)/(Math.ceil(p*5)+1);
    ellipse(cx,yy,r*(.68+.10*i),r*(.13+.055*i),color("blue",2),1.15+3*p,amt*q*.62,Math.sin(a)*.43,14+10*p)
   }
   if(p>.42){let q=clamp((p-.42)/.58);glow(cx,cy,r*1.15,"blue",.10+.28*q);ellipse(cx,cy,r*.82,Math.min(H*.39,r*1.30),color("blue",1),2+4*q,.28*q,0,22)}
   for(let i=0;i<5+Math.floor(p*19);i++){
    let a=i*2.399+t*.42,dy=((i*.137+t*(.12+(i%3)*.06))%1),px=cx+Math.sin(a)*r*(.62+dy*.31),py=foot-dy*height;const al=Math.sin(dy*pi)*amt;
    line([[px,py+(9+20*p)*S],[px+Math.sin(a)*6*S,py]],color("blue",1),1.0+1.8*p,al*.7,10);
    glow(px,py,(2.5+p*6)*S,"blue",al*.83)
   }
   if(p>.59){let q=clamp((p-.59)/.41);infinity(cx,foot-32*S,(60+94*q)*S,(24+43*q)*S,0,"blue",q*.79,1.2+1.9*q)}
  }
  if(state.phase==="defense"){
   const prog=state.guardStreak/3,charge=clamp(1-(state.deadline-now())/Math.max(1,state.duration));shield(W*.29,H*.55,Math.min(W*.22,H*.35)*(.62+prog*.35),prog,t,.65+prog*.32);
   let x=W*.70,y=H*.49,r=(22+charge*73)*S;glow(x,y,r*1.75,"red",.67);halo(x,y,r,"red",.75);for(let j=0;j<10;j++){let th=t*2+j*pi/5;line([[x+Math.cos(th)*r*1.64,y+Math.sin(th)*r*1.64],[x+Math.cos(th)*r*.67,y+Math.sin(th)*r*.67]],"#ff7b61",2,.48+charge*.28,11)}
  }
 }
 function kickArc(x,y,t,p,dir=1,amp=1){let rad=(92+105*t)*S*amp,a=clamp(Math.sin(pi*t)*1.8);for(let i=0;i<5;i++){let z=(i-2)*.055;ellipse(x,y,rad*(1+i*.07),rad*(.72+i*.05),color(p,i===2?3:i%2?2:1),i===2?5:13-i*1.8,a*(i===2?1:.32),dir*.38,16,pi*(.76+z)-t*1.65,pi*(1.88+z)-t*.8)}}
 function band(x1,y1,x2,y2,p,width,a,phase){let pts=[];for(let i=0;i<27;i++){let u=i/26;pts.push([x1+(x2-x1)*u,y1+(y2-y1)*u+Math.sin(u*22+phase)*Math.sin(pi*u)*width*.18*S])}line(pts,color(p,0),width*2.2,a*.31,35);line(pts,color(p,1),width,a*.72,24);line(pts,color(p,2),width*.49,a*.95,12);line(pts,color(p,3),width*.105,a,4)}
 function draw(e,elapsed){
  const d=e.duration,t=clamp(elapsed/d),x=e.x*W,y=e.y*H,p=e.p,impact=e.impact/d,f=clamp((t-impact)/(1-impact)),charge=clamp(t/impact),after=t>=impact,strength=clamp((e.level||0)/10),amp=e.kind==="super"?1.50:e.kind==="counter"||e.kind==="block"?1:.58+strength*1.66;
  if(e.kind==="vault"){
   let u=clamp(t*1.04),x1=W*(.26+.49*u),y1=H*(.67-.63*Math.sin(pi*u));for(let j=0;j<5;j++){let pts=[];for(let i=0;i<26;i++){let v=clamp(u-(25-i)*.014);pts.push([W*(.26+.49*v),H*(.67-.63*Math.sin(pi*v))+j*4*S])}line(pts,color("blue",j===2?3:1),(j===2?3:9)*amp,Math.sin(pi*clamp(u+.1))*(j===2?.96:.34),18)}glow(x1,y1,54*S*amp,"blue",Math.sin(pi*u)*.55);if(u>.8)dust(W*.75,(u-.8)/.2,e,"blue");return
  }
  if(e.kind==="super"){
   const hero=W*.39,foe=W*.73,cy=H*.49;
   if(!after){glow(hero,cy,(45+charge*110)*S,"blue",.9);halo(hero,cy,(20+charge*50)*S,"blue",.9);infinity(hero,cy,30*S,20*S,0,"blue",.9,1.4)}
   else{const a=Math.sin(pi*clamp(f+.06))**.45;band(hero,cy,foe,cy,"blue",(35+65*Math.sin(pi*f))*amp,a,elapsed*.025);glow(foe,cy,130*S,"blue",a);halo(foe,cy,(30+160*f)*S,"blue",1-f);particles(foe,cy,f,"blue",e,1.2);infinity(foe,cy,(42+70*f)*S,(30+50*f)*S,0,"blue",a,1.6)}return
  }
  if(e.kind==="block"){
   let r=Math.min(W*.22,H*.39),cx=W*.29,cy=H*.55;
   shield(cx,cy,r*(1+.06*Math.sin(pi*t)),1,elapsed/1000,clamp(1.3-t));if(!after){glow(W*(.73-.34*charge),H*.53,50*S,"red",.65);band(W*(.82-.22*charge),H*.53,W*(.73-.34*charge),H*.53,"red",15,.7,elapsed*.02)}
   else{const rx=cx+r*.91,ry=cy-r*.12;glow(rx,ry,110*S*(1-f*.5),"blue",(1-f)*.86);star(rx,ry,65*S,"blue",Math.max(0,1-f*2),.3);halo(rx,ry,(26+200*f)*S,"blue",(1-f)*.86);particles(rx,ry,f,"blue",e);particles(rx,ry,f,"red",e,.55);dust(cx,f,e,"blue")}
   return
  }
  if(e.kind==="parry"){
   const r=(26+f*139)*S*amp;if(!after)glow(x,y,53*S*amp,"blue",charge*.58);else{glow(x,y,95*S*amp,"blue",(1-f)*.9);star(x,y,60*S*amp,"blue",Math.max(0,1-f*2.5),.2);halo(x,y,r,"blue",(1-f)*.93);particles(x,y,f,"blue",e,amp)}return
  }
  if(e.kind==="kick")kickArc(x-W*.045,y,t,"blue",1,amp);
  if(e.kind==="wave"){
   const count=3,cy=H*.49,high=strength>=.7;
   if(elapsed<260){glow(W*.39,cy,(25+charge*65)*S*amp,"blue",.85);halo(W*.39,cy,(12+charge*25)*S,"blue",.8)}
   for(let i=0;i<count;i++){
    const u=(elapsed-260-i*320)/300;
    if(u>=0&&u<=1){const k=.8+i*.17+strength*.65,px=W*(.39+.32*u),r=28*S*k;
     band(px-W*.12,cy,px,cy,"blue",18*k,.85,elapsed*.025);
     if(high&&selectedHero==="mat"){ellipse(px-r*.55,cy,r*.9,r*2.2,color("blue",1),15,.8,0,14,-pi*.48,pi*.48);ellipse(px-r*.55,cy,r*.9,r*2.2,color("blue",3),3,.95,0,4,-pi*.48,pi*.48)}
     else{glow(px,cy,r*2.2,"blue",1);halo(px,cy,r,"blue",.9);infinity(px,cy,r*.62,r*.40,0,"blue",.85,.8)}
    }
    const v=(elapsed-560-i*320)/250;if(v>=0&&v<1){halo(W*.71,cy,(25+v*85)*S*(1+i*.2),"blue",1-v);glow(W*.71,cy,85*S,"blue",(1-v)*.8);if(v<.35)star(W*.71,cy,38*S,"blue",1-v/.35)}
   }return;
  }
  if(e.kind==="punch"&&!after){let u=charge;glow(W*(.37+.33*u),H*.48,(19+22*u)*S*amp,"blue",u*.8);band(W*(.23+.30*u),H*.48,W*(.37+.33*u),H*.48,"blue",12*amp,u*.84,elapsed*.017)}
  if(e.kind==="counter"&&!after){band(W*.73,H*.49,W*(.69-.39*charge),H*.53,"red",23,charge*.8,elapsed*.018);glow(W*(.73-.4*charge),H*.53,65*S,"red",charge*.8)}
  if(after){
   const a=(1-f)**1.5,r=(25+190*f)*S*amp;
   glow(x,y,(102+f*50)*S*amp,p,a*.97);if(f<.24)star(x,y,(64+f*130)*S*amp,p,1-f/.25,.12);
   halo(x,y,r,p,a*.9);ellipse(x,y,r*.73,r*.54,color(p,2),3,a,0,12);if(strength>=.4&&p==="blue"){halo(x,y,r*1.22,p,a*.42);if(strength>=.6)ellipse(x,y,r*1.45,r*.96,color(p,2),4,a*.36,0,22)}
   particles(x,y,f,p,e,amp);speeds(x,y,f,p,e,.55+.40*amp);dust(x,f,e,p,.7+.2*amp)
  }
 }
 let lastFloorFrame=0;
 function loop(ts){
  raf=0;if(!g)return;size();if(!lastFloorFrame||ts-lastFloorFrame>=32){arenaScene.render(ts);lastFloorFrame=ts;}g.clearRect(0,0,W,H);
  g.globalCompositeOperation="lighter";
  if(!reduce)aura(ts*.001);else if(state.phase==="defense")shield(W*.29,H*.59,Math.min(W*.2,H*.35),state.guardStreak/3,0,.65);
  effects=effects.filter(e=>ts-e.start<e.duration);
  for(const e of effects){if(ts>=e.start){const elapsed=ts-e.start;if(!e.groundHit&&elapsed>=e.impact&&e.kind!=="vault"){arenaScene.impact(e.kind,e.x,e.level);e.groundHit=true}draw(e,elapsed)}}
  g.globalCompositeOperation="source-over";
  if(effects.length||state.phase!=="setup"&&state.phase!=="end")raf=requestAnimationFrame(loop);
 }
 function kickLoop(){if(g&&typeof requestAnimationFrame==="function"&&!raf)raf=requestAnimationFrame(loop)}
 function zoom(kind){
  if(!world.animate||reduce)return;
  if(camera)camera.cancel();
  let superMove=kind==="super",vault=kind==="vault",kick=kind==="kick",block=kind==="block";
  const transform=(x,y,s)=>"translate("+x+"%, "+y+"%) scale("+s+")";
  let frames=superMove?
   [{transform:transform(0,0,1),offset:0},{transform:transform(-5,1,1.20),offset:.25},{transform:transform(2,1,1.15),offset:.35},{transform:transform(-1.9,0,1.12),offset:.39},{transform:transform(1.1,1,1.1),offset:.43},{transform:transform(0,0,1.06),offset:.68},{transform:transform(0,0,1),offset:1}]:
   vault?[{transform:transform(0,0,1)},{transform:transform(-1,4,1.04),offset:.32},{transform:transform(-2,0,1.04),offset:.7},{transform:transform(0,0,1)}]:
   [{transform:transform(0,0,1),offset:0},{transform:transform(0,0,1.035),offset:.2},{transform:transform(block?1.8:-1.7,0,1.08),offset:.38},{transform:transform(block?-1:1.05,-.5,1.055),offset:.45},{transform:transform(0,0,1.04),offset:.56},{transform:transform(0,0,1),offset:1}];
  camera=world.animate(frames,{duration:superMove?2200:vault?1400:880,easing:"ease-out"});
 }
 function ghost(){if(reduce||!world||!nodes.mat.getBoundingClientRect)return;const base=nodes.mat;let b=base.getBoundingClientRect(),w=world.getBoundingClientRect();if(!w.width||!w.height)return;let ghost=document.createElement("img");ghost.src=base.src;ghost.className="ghost";ghost.alt="";ghost.style.left=(b.left-w.left)/w.width*100+"%";ghost.style.top=(b.top-w.top)/w.height*100+"%";ghost.style.width=b.width/w.width*100+"%";ghost.style.height=b.height/w.height*100+"%";world.append(ghost);ghost.addEventListener("animationend",()=>ghost.remove(),{once:true});}
 function trigger(kind,x=.70,y=.48){
  const timings={punch:[1050,300],kick:[1120,440],wave:[1550,560],parry:[780,80],vault:[1400,180],block:[1320,340],counter:[1050,320],super:[2280,670]};
  let [duration,impact]=timings[kind]||timings.punch,p=kind==="counter"?"red":"blue";
  effects.push({kind,x,y,p,duration,impact,level:state.combo,start:now(),seeds:Array.from({length:reduce?18:Math.min(115,38+state.combo*8)},()=>[Math.random()*2*pi,Math.random(),Math.random(),Math.random()*.13,.45+Math.random()*.65])});
  if(!reduce)zoom(kind);if(kind==="super"){title.className="arcade-impact-title big";nodes.arena.classList.add("finishing")}kickLoop();
 }
 function clear(){effects=[];arenaScene.clear();if(state.combo===0){visualPower=0;powerClock=0;}if(camera){camera.cancel();camera=null}if(title)title.className="arcade-impact-title";if(world&&world.querySelectorAll)world.querySelectorAll(".ghost").forEach(n=>n.remove());if(g){size();g.clearRect(0,0,W,H)}}
 return {trigger,clear,refresh:kickLoop};
})();

const keys=["1","2","3","4","5","6","7","8","9","−","0","⌫"];
for(const key of keys){const b=document.createElement("button");b.type="button";b.textContent=key;b.disabled=true;b.setAttribute("aria-label",key==="⌫"?"Effacer":key==="−"?"Signe moins":key);b.addEventListener("click",()=>{if(!canAnswer())return;let v=$("answer").value;if(key==="⌫")$("answer").value=v.slice(0,-1);else if(key==="−")$("answer").value=v.startsWith("-")?v.slice(1):"-"+v;else if(v.length<7)$("answer").value=v+key;});$("keypad").append(b)}
function canAnswer(){return state.phase==="question"||state.phase==="defense"||state.phase==="cinematic"}
function random(a,b){return a+Math.floor(Math.random()*(b-a+1))}
let round=0, count=0, budget=0, mulCount=0;
const durations=[0,60000,50000,40000,30000], names=["Apprentissage","Défense I","Contre-attaque","Défense II","Attaque ultime"];
function generate(topic,level){
 let t=topic==="mix"?["mul","add","sub"][state.number%3]:topic;
 let a,b,op,answer,hint;
 if(t==="mul"||t==="div"){a=Math.min(9,2+Math.floor(mulCount++/(topic==="mix"?2:6)));b=random(2,9);
 const tips=["Double le nombre.","Double le nombre puis ajoute-le.","Double le nombre, puis double encore.","Multiplie par 10 puis prends la moitié.","Multiplie par 3 puis double.","Multiplie par 5 puis ajoute le double.","Double trois fois.","Multiplie par 10 puis retire le nombre."];
 hint=tips[a-2]+" Nombre de départ : "+b+".";
 if(t==="mul"){op="×";answer=a*b}else{op="÷";answer=b;a=a*b;hint="Cherche le facteur manquant dans la table."}}
 else {a=random(10,level===1?100:300);b=round===0?([9,19,99][state.number%3]):[9,19,98,99][state.number%4];if(t==="sub")a=Math.max(a,b);op=t==="add"?"+":"−";answer=t==="add"?a+b:a-b;let near=Math.ceil(b/10)*10;hint=(t==="add"?"Ajoute ":"Retire ")+near+", puis "+(t==="add"?"retire ":"ajoute ")+(near-b)+"."}
 return {text:a+" "+op+" "+b,answer,hint};
}
let chainTimers=[], chainAnimations=[];
function cancelChain(){chainTimers.forEach(clearTimeout);chainTimers=[];chainAnimations.forEach(a=>a.cancel());chainAnimations=[]}
function cancelTimers(){cancelChain();clearInterval(timer);clearTimeout(transition);timer=transition=null}
function feedback(t,kind=""){$("feedback").textContent=t;$("feedback").className="feedback "+kind}
function stats(){
 $("playerHP").textContent=state.hp+" PV";$("enemyHP").textContent=state.enemy+" PV";
 $("playerBar").style.width=state.hp+"%";$("enemyBar").style.width=100*state.enemy/ENEMY_MAX+"%";
 $("playerBar").parentElement.setAttribute("aria-valuenow",state.hp);$("enemyBar").parentElement.setAttribute("aria-valuenow",state.enemy);
 $("energyBar").style.width=state.energy+"%";$("energyLabel").textContent="ÉNERGIE "+state.energy+"%";
 $("xp").textContent=state.xp;$("combo").textContent=state.combo+"/10";$("accuracy").textContent=state.total?Math.round(state.good/state.total*100)+"%":"—";$("guardCount").textContent=state.guards;
 $("powerStatus").classList.toggle("charged",state.combo>=7);$("powerTitle").textContent=state.combo>=10?hero().ultimate+" !":state.combo>=7?"Combo ultime":hero().power;$("specialInfo").textContent=state.combo>=7?"Série de 3 calculs : pare, esquive, frappe !":state.combo+" / 10 · Puissance "+state.energy+" %";
 nodes.arena.dataset.power=String(state.combo>=10?10:state.combo>=7?7:state.combo>=5?5:state.combo>=3?3:state.combo>=1?1:0);arcadeFX.refresh();
}
function controls(on){$("answer").disabled=!on;$("validate").disabled=!on;for(const b of $("keypad").children)b.disabled=!on;voice.sync(on)}
function focus(){$("answer").focus({preventScroll:true})}
function setPose(id){nodes.mat.src=resolvePose(id||"guard")||poses.guard}
function setRobot(id){nodes.robot.src=resolveRobot(id)}
function clearFX(){
 cancelChain();
 posePlayer.clear();
 arcadeFX.clear();
 setPose(null);setRobot(null);nodes.mat.className="sprite mat";nodes.robot.className="sprite robot";nodes.blast.className="blast";nodes.flash.className="flash";nodes.combo.className="combotext";nodes.damage.className="damage";nodes.impact.className="impact";nodes.wave.className="energywave";nodes.shield.className="shield";nodes.tag.className="attack-tag";nodes.rings.className="fx-rings";nodes.infinity.className="infinity-effect";nodes.particles.replaceChildren();nodes.arena.className="arena";nodes.arena.dataset.cinematic="0";$("floatingcalc").hidden=true;$("robotCharge").hidden=true;$("challengeSeq").hidden=true;
}
function showCalc(q,mode="normal",defense=false){
 const calc=$("floatingcalc");calc.className="floatingcalc "+mode+(defense?" defense":"");calc.textContent=q.text+" = ?";calc.hidden=false;voice.onQuestion();
}
function hideCalc(){$("floatingcalc").hidden=true}
function showDefense(on,cinematic=false){
 $("defensePanel").hidden=!on;$("controls").classList.toggle("defending",on&&(!cinematic||state.step<2));$("controls").classList.toggle("combating",on&&cinematic&&state.step===2);
 if(on){$("defenseTitle").textContent=cinematic?"Combo ultime · "+state.step+" / 3":"Bouclier "+hero().symbol+" · "+state.guardStreak+" / 3";$("defenseHint").textContent=cinematic?"Pare, esquive, puis libère ton pouvoir.":"Trois calculs justes de suite avant 100 %.";renderPips(cinematic?state.step:state.guardStreak)}
}
function renderPips(count){$("pips").replaceChildren();for(let i=0;i<3;i++){const n=document.createElement("span");n.className="pip"+(i<count?" done":"");n.textContent=i<count?"✓":i+1;$("pips").append(n)}}
function trio(level){const arr=[];for(let i=0;i<3;i++){let q=generate(state.topic,level);for(let j=0;j<15&&arr.some(x=>x.text===q.text);j++)q=generate(state.topic,level);arr.push(q)}return arr}
function renderSequence(cinematic=false){
 const count=cinematic?state.step:state.guardStreak,seq=$("challengeSeq");seq.replaceChildren();seq.hidden=false;nodes.arena.classList.add("challenge");
 state.sequence.forEach((q,i)=>{let cell=document.createElement("div"),label=document.createElement("small"),b=document.createElement("b");cell.className="challenge-cell "+(cinematic&&i===2?"attack":"red")+" "+(i<count?"success":i===count?"active":"pending");label.textContent=cinematic?["PARADE","ESQUIVE","ATTAQUE"][i]:"BOUCLIER "+(i+1);b.textContent=q.text+" = "+(i<count?q.answer:"?");cell.append(label);cell.append(b);seq.append(cell)})
}
function resetState(phase){cancelTimers();Object.assign(state,{phase,hp:100,enemy:ENEMY_MAX,energy:0,combo:0,best:0,xp:0,good:0,total:0,question:null,number:0,attackCount:0,guardStreak:0,guards:0,defenseTotal:0,defenseQuestion:null,missedQuestion:null,sequence:[],step:0,remaining:0,superCount:0});clearFX();showDefense(false)}
function reset(){
 $("hintBtn").hidden=true;$("hintText").hidden=true;musicFX.stop();audioFX.stopAll();resetState("setup");$("setup").hidden=false;$("end").hidden=true;$("reset").disabled=true;$("question").textContent="Prêt ?";$("questionLabel").textContent="Calcul mental";$("clock").textContent="∞";$("timerfill").style.width="100%";$("answer").value="";controls(false);feedback("Choisis les calculs et commence ton duel.");stats();
}
function start(){
 round=0;count=0;mulCount=0;budget=0;audioFX.stopAll();audioFX.open();sound("start");
 resetState("starting");musicFX.start();Object.assign(state,{topic:$("topic").value,level:+$("level").value,timed:$("timed").checked});
 $("setup").hidden=true;$("end").hidden=true;$("reset").disabled=false;stats();nextQuestion();
}
function nextQuestion(){
 clearInterval(timer);timer=null;if(state.hp<=0||round>=5){finish();return}
 clearFX();const defending=round%2===1;state.phase=defending?"defense":"question";state.timed=round>0;state.question=generate(state.topic,state.level);state.number++;
 $("questionLabel").textContent=names[round]+" · "+count+"/10";$("question").textContent=state.question.text+" = ?";
 $("hintBtn").hidden=round!==0;$("hintText").hidden=true;$("answer").value="";
 showCalc(state.question,defending?"guard":"normal",defending);
 $("controls").classList.toggle("defending",defending);
 if(defending){setRobot("robotWind");nodes.robot.classList.add("charging");nodes.shield.className="shield charging";nodes.shield.style.setProperty("--shield-progress",String(count/10));$("robotCharge").hidden=false;}
 controls(true);stats();feedback(round===0?"Prends ton temps. Une astuce est disponible.":"Réussis dix calculs !");
 state.duration=durations[round];if(state.timed){if(count===0&&budget<=0)budget=state.duration;state.deadline=performance.now()+budget;tick();if(canAnswer())timer=setInterval(tick,80)}else{$("clock").textContent="∞";$("timerfill").style.width="100%"}focus();
}
function tick(){
 if(!canAnswer())return;let left=Math.max(0,state.deadline-performance.now());$("clock").textContent=Math.ceil(left/1000)+" s";$("timerfill").style.width=100*left/state.duration+"%";
 if(round%2===1){let charge=Math.floor(100*(1-left/state.duration));$("chargePercent").textContent=charge+" %";$("chargeFill").style.width=charge+"%"}
 if(left<=0)respond(null,true);
}
function advanceRound(){round++;count=0;budget=0;state.combo=0;state.energy=0;if(round>=5){state.enemy=0;finish()}else nextQuestion()}

/* V28 – original cinematic effects rendered to small PCM sound assets.
   Designed for punch/transient impact, deep bass, arena echo and rising energy. */
const audioFX=(()=>{
 let ac=null,master=null,compressor=null;
 const bank=new Map(),active=new Set();
 const volume=()=>Math.max(0,Math.min(1,Number($("volume").value)/100));
 const effects=DUEL_SFX;
 const physical=new Set(["punch","elbow","uppercut","knee","kick","roundhouse","sweep","flying"]);
 const energy=new Set(["charge","projectile","wave","special","ultimateImpact","block"]);
 function open(){
  if(!soundOn)return false;
  try{
   if(!ac){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ac=new AC();
    master=ac.createGain();master.gain.value=volume()*.88;
    compressor=ac.createDynamicsCompressor();compressor.threshold.value=-13;compressor.knee.value=12;compressor.ratio.value=4;compressor.attack.value=.003;compressor.release.value=.24;
    master.connect(compressor);compressor.connect(ac.destination);
   }
   if(ac.state==="suspended")ac.resume().catch(()=>{});
   return true;
  }catch{return false}
 }
 function level(){if(master&&ac)master.gain.setTargetAtTime(soundOn?volume()*.88:0,ac.currentTime,.025)}
 function get(kind){
  if(bank.has(kind))return bank.get(kind);
  const encoded=effects[kind];if(!encoded)return null;
  const bytes=atob(encoded);if(!bytes.length||bytes.length%2)return null;
  const buf=ac.createBuffer(1,bytes.length/2,24000),samples=buf.getChannelData(0);
  for(let i=0,j=0;i<samples.length;i++,j+=2){let n=bytes.charCodeAt(j)+(bytes.charCodeAt(j+1)<<8);if(n>=32768)n-=65536;samples[i]=n/32768}
  bank.set(kind,buf);return buf
 }
 function play(kind){
  if(!open())return;
  try{
   const buffer=get(kind);if(!buffer)return;
   const source=ac.createBufferSource(),gain=ac.createGain(),strength=Math.min(1,(state.combo||0)/10);
   source.buffer=buffer;
   // Each successive physical impact has a slightly different timbre;
   // magical attacks retain each hero's own tonal identity.
   if(physical.has(kind))source.playbackRate.value=.94+Math.random()*.13;
   else if(energy.has(kind))source.playbackRate.value=.88+hero().tone*.12;
   let amplitude=physical.has(kind)?(.81+strength*.19):energy.has(kind)?(.82+strength*.18):.78;
   if(kind==="special"||kind==="ultimateImpact")amplitude=1;
   gain.gain.value=amplitude;
   source.connect(gain);gain.connect(master);active.add(source);
   source.onended=()=>{active.delete(source);try{source.disconnect();gain.disconnect()}catch{}};
   source.start(ac.currentTime+.008);
  }catch{}
 }
 function stopAll(){for(const s of active)try{s.stop()}catch{}active.clear()}
 return{open,level,play,stopAll};
})();
function sound(kind){if(soundOn)audioFX.play(kind)}
/* V30 — "Le Déchaînement de MATHEMA", original cinematic battle theme.
   Notes and instruments synthesized for this game, no third-party musical recordings. */
const musicFX=(()=>{
 const track="assets/theme-epique.mp3";
 let player=null,on=true,listening=false,blocked=false,inDuel=false,playToken=0;
 const button=$("musicToggle"),slider=$("musicVolume"),label=$("musicVolumeLabel");
 function ui(){
  button.textContent=blocked&&on?"Musique : relancer":on?"Musique : activée":"Musique : désactivée";
  button.setAttribute("aria-pressed",String(on));
  label.textContent=slider.value+" %";
 }
 function level(){
  if(!player)return;
  // Mute the score during speech recognition to make the answer easier to hear.
  player.volume=listening?0:Math.min(1,Math.max(0,Number(slider.value)/100));
 }
 function get(){
  if(player)return player;
  try{player=new Audio(track);player.preload="auto";player.loop=true;level();return player}catch{return null}
 }
 function play(rewind=false){
  if(!on||!inDuel)return;
  const audio=get();if(!audio){blocked=true;ui();return}
  if(rewind)try{audio.currentTime=0}catch{}
  level();const token=++playToken;
  try{
   const promise=audio.play();
   if(promise&&typeof promise.then==="function")promise.then(()=>{if(token===playToken){blocked=false;ui()}}).catch(()=>{if(token===playToken){blocked=true;ui()}});
   else{blocked=false;ui()}
  }catch{blocked=true;ui()}
 }
 function start(){
  inDuel=true;blocked=false;listening=false;
  play(true);ui();
 }
 function stop(){
  inDuel=false;blocked=false;listening=false;playToken++;
  if(player){player.pause();try{player.currentTime=0}catch{}}
  ui();
 }
 function toggle(){
  if(blocked&&on&&inDuel){blocked=false;play();ui();return}
  on=!on;blocked=false;
  if(!on){playToken++;if(player)player.pause()}else if(inDuel)play();
  ui();level();
 }
 function duck(active){listening=!!active;level()}
 button.addEventListener("click",toggle);
 slider.addEventListener("input",()=>{level();ui()});
 ui();
 return{start,stop,duck,toggle,level};
})();


function showTag(text,css="show"){nodes.tag.textContent=text;nodes.tag.className="attack-tag "+css}
function showDamage(damage,left=false){nodes.damage.textContent=damage>0?"−"+damage:"BLOQUÉ !";nodes.damage.className="damage show"+(left?" left":"")}
function burst(x=68,y=46,mode=""){
 nodes.rings.className="fx-rings show "+mode;nodes.particles.replaceChildren();
 for(let i=0;i<24;i++){const p=document.createElement("i"),a=Math.random()*Math.PI*2,r=40+Math.random()*150;p.style.setProperty("--x",x+"%");p.style.setProperty("--y",y+"%");p.style.setProperty("--dx",Math.cos(a)*r+"px");p.style.setProperty("--dy",Math.sin(a)*r+"px");p.style.setProperty("--r",(3+Math.random()*5)+"px");p.style.setProperty("--delay",Math.random()*.15+"s");nodes.particles.append(p)}
}
/* V26: distinct combat techniques, registered action cels and technique-specific trajectories. */
const techniqueSet={
 elbow:{label:"COUDE",title:"Coup de coude",prep:"punchWind",mid:"punchMid",strike:"elbowStrike",recover:"punchRecover",reach:34,y:0,impactY:46,sound:"punch",reaction:"stagger"},
 uppercut:{label:"UPPERCUT",title:"Uppercut",prep:"duck",mid:"punchWind",strike:"uppercutStrike",recover:"punchRecover",reach:34,y:-1,impactY:34,sound:"punch",reaction:"lift"},
 knee:{label:"GENOU",title:"Coup de genou",prep:"dashBrake",mid:"kickKnee",strike:"kneeStrike",recover:"kickLand",reach:34,y:-1,impactY:55,sound:"kick",reaction:"fold"},
 roundhouse:{label:"CIRCULAIRE",title:"Coup de pied circulaire",prep:"landTurn",mid:"kickKnee",strike:"roundhouseStrike",recover:"landTurn",reach:28,y:0,impactY:48,sound:"kick",reaction:"stagger"},
 sweep:{label:"BALAYAGE",title:"Balayage au sol",prep:"duck",mid:"jumpCrouch",strike:"sweepStrike",recover:"jumpLand",reach:29,y:0,impactY:72,sound:"kick",reaction:"low"},
 flying:{label:"PIED SAUTÉ",title:"Coup de pied sauté",prep:"jumpCrouch",mid:"jumpAscend",strike:"flyingStrike",recover:"jumpDescend",reach:29,y:-13,impactY:40,sound:"kick",reaction:"air"},
 punch:{label:"POING",title:"Coup de poing",prep:"punchWind",mid:"punchMid",strike:"punch",recover:"punchRecover",reach:31,y:0,impactY:46,sound:"punch",reaction:"stagger"},
 kick:{label:"PIED",title:"Coup de pied",prep:"kickKnee",mid:"kickMid",strike:"kick",recover:"kickRecoil",reach:28,y:0,impactY:48,sound:"kick",reaction:"stagger"}
};
const techniqueCombos=[
 ["elbow","uppercut"],["knee","roundhouse"],["sweep","flying"],["punch","uppercut"],
 ["roundhouse","elbow"],["flying","knee"],["kick","sweep"],["uppercut","roundhouse"]
];
function animateChain(move,damage){
 clearFX();
 const index=(state.attackCount-1-Math.floor((state.attackCount-1)/3))%techniqueCombos.length;
 const sequence=techniqueCombos[index],techniques=sequence.map(k=>techniqueSet[k]);
 const duration=1480,starts=[270,710],hits=starts.map(t=>t+155);
 const heroCels=[[0,"guard"],[65,"dashStart"],[135,"dashA"],[205,"dashB"],[255,"dashBrake"]];
 const robotCels=[[0,"robotGuard"]];
 const heroMotion=[],robotMotion=[];
 const push=(arr,ms,x=0,y=0,rotation=0)=>arr.push({offset:ms/duration,transform:`translate(${x}cqw,${y}cqh) rotate(${rotation}deg)`});
 push(heroMotion,0);push(heroMotion,65,-1);push(heroMotion,135,8);push(heroMotion,205,18);push(heroMotion,255,24);
 push(robotMotion,0);
 techniques.forEach((tech,i)=>{
  const t=starts[i],hit=hits[i],id=sequence[i];
  heroCels.push([t,tech.prep],[t+77,tech.mid],[hit,tech.strike],[hit+124,tech.recover],[t+330,id==="flying"?"jumpLand":"guard"]);
  // Low attacks stay on the floor; a flying strike has a genuine jump and landing.
  let windX=tech.reach-7;
  push(heroMotion,t,windX);
  push(heroMotion,t+77,tech.reach-4,id==="flying"?-8:0);
  push(heroMotion,hit,tech.reach,tech.y);
  push(heroMotion,hit+80,tech.reach-1,id==="flying"?-11:tech.y);
  push(heroMotion,hit+150,windX,id==="flying"?-4:0);
  push(heroMotion,t+330,24,0);
  let reaction=tech.reaction,
   lifted=reaction==="lift"||reaction==="air",low=reaction==="low",folded=reaction==="fold";
  robotCels.push([hit,"robotRecoil"],[hit+85,lifted?"robotFly":low?"robotDown":folded?"robotKnee":"robotSlide"],[hit+190,"robotRecover"],[hit+250,"robotGuard"]);
  push(robotMotion,hit-10,0);push(robotMotion,hit+65,lifted?4:low?3:2, lifted?-8:0,low?13:folded?-7:5);
  push(robotMotion,hit+142,lifted?4:low?4:2,lifted?-3:0,low?11:folded?-4:3);
  push(robotMotion,hit+250,0);
 });
 heroCels.push([1095,"backStep"],[1240,"backStep"],[1380,"guard"],[1470,"guard"]);
 robotCels.push([1280,"robotGuard"],[1470,"robotGuard"]);
 push(heroMotion,1170,17);push(heroMotion,1350,0);push(heroMotion,1480,0);push(robotMotion,1480);
 // Use the same single-cel renderer as V25: there are never layered character duplicates.
 posePlayer.play("mat",heroCels,techniques[0].strike);
 posePlayer.play("robot",robotCels,"robotGuard");
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const animate=(node,frames)=>{if(!reduced&&node.animate){let a=node.animate(frames,{duration,fill:"none",easing:"linear"});chainAnimations.push(a)}};
 animate(nodes.mat,heroMotion);animate(nodes.robot,robotMotion);
 nodes.arena.classList.add("v26-technique");
 showTag(techniques.map(k=>k.label).join(" → "));
 sound("dash");
 const later=(ms,kind)=>chainTimers.push(setTimeout(()=>{if(state.phase==="animating")sound(kind)},ms));
 hits.forEach(t=>later(t-90,"whoosh"));later(215,"foot");later(1150,"foot");
 const base=Math.floor(damage/techniques.length);
 hits.forEach((t,i)=>chainTimers.push(setTimeout(()=>{
  if(state.phase!=="animating")return;
  const tech=techniques[i];
  nodes.arena.style.setProperty("--tech-hit-y",tech.impactY+"%");
  nodes.impact.className="impact";nodes.damage.className="damage";
  void nodes.impact.offsetWidth;nodes.impact.classList.add("show");
  showDamage(i===techniques.length-1?damage-base*i:base);sound(sequence[i]);
 },t)));
 if(state.combo>=2){nodes.combo.textContent=state.combo+" × COMBO !";nodes.combo.classList.add("show")}
 return techniques.map(k=>k.title).join(" + ");
}
function animateMove(move,damage){
 if(move.id!=="wave"){return animateChain(move,damage);}

 clearFX();
 posePlayer.play("mat",[[0,"guard"],[80,"waveGather"],[200,"waveMid"],[260,"wave"],[390,"waveGather"],[520,"waveMid"],[580,"wave"],[710,"waveGather"],[840,"waveMid"],[900,"wave"],[1120,"waveRecover"],[1370,"guard"],[1500,"guard"]],"wave");
 posePlayer.play("robot",[[0,"robotGuard"],[560,"robotRecoil"],[690,"robotRecover"],[880,"robotRecoil"],[1010,"robotRecover"],[1200,"robotSlide"],[1360,"robotRecover"],[1500,"robotGuard"]],"robotGuard");
 showTag(hero().projectile.toUpperCase()+" !");arcadeFX.trigger("wave",.71,.49);
 sound("charge");[260,580,900].forEach(ms=>chainTimers.push(setTimeout(()=>{if(state.phase==="animating")sound("projectile")},ms)));
 const a=Math.floor(damage/3);[560,880,1200].forEach((ms,i)=>chainTimers.push(setTimeout(()=>{if(state.phase!=="animating")return;nodes.damage.className="damage";void nodes.damage.offsetWidth;showDamage(i===2?damage-2*a:a);sound("wave")},ms)));
 if(state.combo>=2){nodes.combo.textContent=state.combo+" × COMBO !";nodes.combo.classList.add("show")}

}
function animateCounter(block,damage){
 clearFX();setRobot("robotPunch");posePlayer.counter(block);nodes.robot.classList.add("attack");nodes.blast.className="blast show red";
 arcadeFX.trigger(block?"block":"counter",.29,.53);
 sound("whoosh");chainTimers.push(setTimeout(()=>{if(state.phase==="defenseResult")sound(block?"block":"punch")},block?340:320));
 if(block){nodes.shield.className="shield block";burst(31,53,"guard");showTag("BOUCLIER "+hero().symbol+" !");showDamage(0,true)}
 else{nodes.mat.classList.add("hit");nodes.shield.className="shield fail";showTag("Contre-attaque");showDamage(damage,true)}
}
function miss(q,expired){
 state.combo=0;state.energy=0;state.missedQuestion=q;state.phase="defenseIntro";controls(false);cancelTimers();clearFX();showDefense(false);nodes.robot.classList.add("charging");showTag("CONTRE-ATTAQUE IMMINENTE","warn");sound("bad");sound("robot");
 feedback((expired?"Temps écoulé. ":"La réponse était ")+q.text+" = "+q.answer+". Prépare ton bouclier !","bad");stats();
 $("questionLabel").textContent="À toi de te protéger";$("question").textContent="Bouclier "+hero().symbol;
 transition=setTimeout(()=>{if(state.phase==="defenseIntro")startDefense()},1350)
}
function respond(value,expired=false){
 if(!canAnswer())return;
 const defending=round%2===1,q=state.question;
 if(state.timed){budget=Math.max(0,state.deadline-performance.now());if(budget<=0)expired=true}
 clearInterval(timer);timer=null;state.total++;state.phase="animating";controls(false);hideCalc();
 if(expired){state.hp=Math.max(0,state.hp-(defending?20:10));feedback("Temps écoulé. Continue ton entraînement.","bad");if(defending)animateCounter(false,20);stats();transition=setTimeout(()=>{if(state.phase==="animating"){if(state.hp<=0)finish();else if(round===4){state.hp=0;finish()}else advanceRound()}},1500);return}
 if(value!==q.answer){sound("bad");feedback("Réessaie : "+q.text,"bad");state.phase=defending?"defense":"question";$("answer").value="";showCalc(q,defending?"guard":"normal",defending);controls(true);if(state.timed){state.deadline=performance.now()+budget;timer=setInterval(tick,80)}focus();return}
 count++;state.good++;state.combo=count;state.best=Math.max(state.best,count);state.energy=count*10;state.xp+=10;
 if(defending){sound("good");nodes.shield.style.setProperty("--shield-progress",String(count/10));if(count===10){state.guards++;animateCounter(true,0)}}
 else if(count===10){let dmg=round===4?state.enemy:Math.min(50,state.enemy-1);state.enemy-=dmg;setPose("punch");posePlayer.attack("wave");nodes.mat.className="sprite mat wave";nodes.robot.className="sprite robot "+(round===4?"ultimateKO":"hit");arcadeFX.trigger("super",.47,.46);burst(47,46,"final");showTag(hero().ultimate.toUpperCase()+" !");sound("special");showDamage(dmg)}
 else {let move=moves[state.attackCount++%moves.length],dmg=Math.min(5,state.enemy-1);state.enemy-=dmg;animateMove(move,dmg)}
 stats();feedback("Bravo ! "+count+" / 10","good");$("questionLabel").textContent=names[round]+" · "+count+"/10";
 transition=setTimeout(()=>{if(state.phase!=="animating")return;if(count===10)advanceRound();else nextQuestion()},defending?(count===10?1750:200):(count===10?2400:1650));
}

function startDefense(){
 clearInterval(timer);timer=null;state.phase="defense";state.guardStreak=0;state.defenseTotal++;state.duration=[18000,15000,12000][state.level-1];state.deadline=performance.now()+state.duration;state.sequence=trio(state.level===3?2:1);
 clearFX();setPose("guard");setRobot("robotWind");nodes.robot.classList.add("charging");nodes.shield.className="shield charging";nodes.shield.style.setProperty("--shield-progress","0");$("robotCharge").hidden=false;showTag("CHARGE TON BOUCLIER","guard");defenseQuestion("Trois bonnes réponses de suite avant 100 % !");controls(true);stats();tick();timer=setInterval(tick,80)
}
function defenseQuestion(msg,kind=""){
 state.defenseQuestion=state.sequence[state.guardStreak];showCalc(state.defenseQuestion,"guard",true);$("questionLabel").textContent="Défense";$("question").textContent="Protège-toi !";$("answer").value="";showDefense(true);renderSequence();nodes.shield.style.setProperty("--shield-progress",String(state.guardStreak/3));feedback(msg,kind);focus()
}
function respondDefense(value){
 if(state.phase!=="defense")return;if(performance.now()>=state.deadline){resolveDefense(false);return}
 state.total++;let q=state.defenseQuestion;
 if(value===q.answer){state.good++;state.guardStreak++;state.xp+=5;sound("good");if(state.guardStreak===3){stats();resolveDefense(true);return}stats();defenseQuestion("Correct ! Encore "+(3-state.guardStreak)+" !","good")}
 else{state.guardStreak=0;state.sequence=trio(state.level===3?2:1);stats();defenseQuestion(q.text+" = "+q.answer+". Repars à zéro !","bad")}
}
function resolveDefense(success){
 if(state.phase!=="defense")return;state.phase="defenseResult";cancelTimers();controls(false);if(success){state.guards++;state.xp+=15}
 let dmg=success?0:state.timed?18:15;if(!success)state.hp=Math.max(0,state.hp-dmg);
 showDefense(false);animateCounter(success,dmg);$("questionLabel").textContent=success?"Défense réussie":"Défense terminée";$("question").textContent=success?"Bloqué !":"Bouclier brisé";$("clock").textContent="—";
 feedback(success?"Bouclier "+hero().symbol+" ! Aucun PV perdu.":"Charge à 100 % : tu perds "+dmg+" PV.",success?"good":"bad");stats();
 transition=setTimeout(()=>{if(state.phase==="defenseResult")nextQuestion()},1750)
}
function startCinematic(){
 state.phase="cinematic";state.sequence=trio(state.level);state.step=0;state.duration=[18000,15000,12000][state.level-1];state.remaining=state.duration;cinematicStage("Combo ultime ! Réussis les trois calculs.")
}
function cinemaBase(){clearFX();nodes.arena.dataset.cinematic="1";}
function cinematicStage(message){
 state.phase="cinematic";cinemaBase();const q=state.sequence[state.step];
 if(state.step===0){setPose("guard");setRobot("robotPunch");posePlayer.threat("punch");nodes.robot.classList.add("posePunch");showCalc(q,"punch",true);showTag("PARE LE POING","warn")}
 else if(state.step===1){setPose("guard");setRobot("robotKick");posePlayer.threat("kick");nodes.robot.classList.add("poseKick");showCalc(q,"kick",true);showTag("ESQUIVE LE COUP DE PIED","warn")}
 else{setPose("guard");setRobot("robotGuard");showCalc(q,"back");showTag("LIBÈRE TON POUVOIR !")}
 $("questionLabel").textContent="Combo ultime · "+(state.step+1)+" / 3";$("question").textContent=["Pare !","Esquive !","Frappe !"][state.step];$("answer").value="";showDefense(true,true);renderSequence(true);controls(true);feedback(message);stats();state.deadline=performance.now()+state.remaining;tick();timer=setInterval(tick,80);focus()
}
function respondCinematic(value,expired=false){
 if(state.phase!=="cinematic")return;state.remaining=Math.max(0,state.deadline-performance.now());if(state.remaining<=0)expired=true;
 clearInterval(timer);timer=null;controls(false);hideCalc();state.total++;let q=state.sequence[state.step];
 if(expired||value!==q.answer){miss(q,expired);return}
 state.good++;state.combo++;state.best=Math.max(state.best,state.combo);state.energy=Math.min(100,state.combo*10);state.xp+=20;state.phase="cinemaMove";state.step++;renderSequence(true);stats();
 if(state.step===1){setPose("block");posePlayer.parry();nodes.mat.classList.add("poseBlock");nodes.robot.classList.add("poseBlocked");arcadeFX.trigger("parry",.43,.48);burst(43,48,"guard");sound("block");showTag("PARADE RÉUSSIE !");feedback("Parade parfaite !","good");transition=setTimeout(()=>{if(state.phase==="cinemaMove")cinematicStage("Le robot tente un coup de pied !")},950)}
 else if(state.step===2){setPose("duck");posePlayer.play("mat",[[0,"guard"],[100,"duck"],[350,"backStep"],[620,"duck"],[900,"guard"]],"duck");posePlayer.play("robot",[[0,"robotKick"],[280,"robotKnee"],[550,"robotRecover"],[900,"robotGuard"]],"robotKick");nodes.mat.className="sprite mat groundDodge";sound("whoosh");showTag("ESQUIVE RÉUSSIE !");feedback(hero().name+" esquive le coup au sol !","good");transition=setTimeout(()=>{if(state.phase==="cinemaMove")cinematicStage("Dernier calcul : libère ton pouvoir !")},1550)}
 else{setPose("punch");posePlayer.attack("wave");nodes.mat.className="sprite mat wave";nodes.robot.className="sprite robot hit";nodes.infinity.className="infinity-effect show";nodes.flash.classList.add("show");nodes.arena.classList.add("superShake");arcadeFX.trigger("super",.47,.46);burst(47,46,"final");showTag(hero().ultimate.toUpperCase()+" !");$("arcadeTitle").textContent=hero().symbol+" "+hero().ultimate.toUpperCase();nodes.combo.textContent="10 × COMBO !";nodes.combo.classList.add("show");const dmg=120;state.enemy=Math.max(0,state.enemy-dmg);if(state.enemy===0){nodes.robot.className="sprite robot ultimateKO";posePlayer.play("robot",[[0,"robotGuard"],[670,"robotRecoil"],[830,"robotFly"],[1120,"robotSlide"],[1440,"robotDown"],[2350,"robotDown"]],"robotDown")}state.superCount++;state.xp+=50;sound("special");chainTimers.push(setTimeout(()=>{if(state.phase==="cinemaMove")sound("ultimateImpact")},670));showDamage(dmg);feedback("10 calculs justes ! Attaque ultime : −"+dmg+" PV !","good");stats();transition=setTimeout(()=>{if(state.phase!=="cinemaMove")return;state.combo=0;state.energy=0;stats();nextQuestion()},2400)}
}
function finish(){
 cancelTimers();state.phase="end";musicFX.stop();controls(false);showDefense(false);clearFX();let won=state.enemy<=0;if(won)sound("victory");if(won){setPose("guard");setRobot("robotDown")}nodes[won?"robot":"mat"].classList.add("defeat");nodes[won?"mat":"robot"].classList.add("win");$("endTitle").textContent=won?"Victoire !":"Nouvel essai";$("endText").textContent=(won?"Tu as neutralisé la Sentinelle. Ton pouvoir grandit !":"Chaque calcul te fait progresser. Relève le défi à nouveau !")+(state.guards?" Boucliers réussis : "+state.guards+".":"");$("endGood").textContent=state.good;$("endAccuracy").textContent=(state.total?Math.round(100*state.good/state.total):0)+" %";$("endXP").textContent=state.xp;$("questionLabel").textContent="Duel terminé";$("question").textContent=won?"Victoire !":"Continue !";$("clock").textContent="—";feedback(won?"Bravo, héros de MATHEMA !":"Tu peux recommencer à ton rythme.");stats();transition=setTimeout(()=>{$("end").hidden=false;$("again").focus({preventScroll:true})},600);
}
function validateAnswer(){
 if(!canAnswer())return;
 const raw=$("answer").value.trim();
 const p=spokenFrench.parse(raw);
 if(!p||p.kind!=="number"){feedback("Écris ou dicte un nombre entier, puis clique sur Valider.");$("answer").focus({preventScroll:true});return}
 $("answer").value=String(p.value);respond(p.value);
}
/* French voice commands: no key or external API; the browser owns recognition. */
const spokenFrench=(()=>{
 const small=["zero","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"];
 const tens={20:"vingt",30:"trente",40:"quarante",50:"cinquante",60:"soixante"};
 const words=new Map();
 const put=(s,n)=>{if(s)words.set(s,n)};
 const spell=n=>{
  if(n<=16)return small[n];if(n<20)return "dix "+small[n-10];
  if(n<70){let v=n%10,k=tens[n-v];return k+(v===0?"":v===1?" et un":" "+small[v])}
  if(n<80)return "soixante "+(n===71?"et onze":spell(n-60));
  return "quatre vingt"+(n===80?"s":" "+spell(n-80))
 };
 for(let n=0;n<100;n++){
  let w=spell(n);put(w,n);put(w.replace(/ et /g," "),n);
  if(n===1)put("une",1);
  if(n===80)put("quatre vingt",80);
  if(n>=70&&n<80||n>=90){
   let p=n>=90?"nonante":"septante",u=n%10;put(p+(u?" "+small[u]:""),n);if(u===1)put(p+" et un",n)
  }
  if(n>=80&&n<90){let u=n-80;for(const p of ["huitante","octante"]){put(p+(u?" "+small[u]:""),n);if(u===1)put(p+" et un",n)}}
 }
 const base=[...words.entries()];for(let h=1;h<=9;h++){
  let p=h===1?"cent":small[h]+" cent";put(p,h*100);if(h>1)put(p+"s",h*100);
  for(const [w,n] of base)if(n>0)put(p+" "+w,h*100+n)
 }
 const hund=[...words.entries()];put("mille",1000);put("un mille",1000);for(let m=1;m<=9;m++){
  let p=m===1?"mille":small[m]+" mille";put(p,m*1000);
  for(const [w,n] of hund)if(n>0)put(p+" "+w,m*1000+n)
 }
 const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g," ").trim();
 function parse(raw){
  let s=norm(raw).replace(/[.!?;:,]+$/g,"").trim();
  if(/^(?:valide|valider|je valide|confirme|confirmer|ok|d accord)(?: la reponse)?$/.test(s))return {kind:"validate"};
  if(/^(?:efface|effacer|annule|annuler|corrige|recommence)(?: la reponse)?$/.test(s))return {kind:"clear"};
  let explicit=/\s+(?:valide|valider|je valide|confirme|confirmer)(?: la reponse)?$/.test(s);
  if(explicit)s=s.replace(/[,;]?\s+(?:valide|valider|je valide|confirme|confirmer)(?: la reponse)?$/,"").trim();
  s=s.replace(/^(?:(?:la )?reponse (?:est|vaut)|c est|je reponds|ca fait|egal(?:e)?(?: a)?|le resultat (?:est|vaut))\s+/,"").trim();
  let sign=1;
  if(/^(?:moins|negatif)\b/.test(s)){sign=-1;s=s.replace(/^(?:moins|negatif)\s*/,"")}
  else if(/^[−–—-]/.test(s)){sign=-1;s=s.replace(/^[−–—-]\s*/,"")}
  else if(/^(?:plus\b|\+)/.test(s))s=s.replace(/^(?:plus\b|\+)\s*/,"");
  if(/^\d+$/.test(s)||/^\d{1,3}(?:[\s\u00a0\u202f]\d{3})+$/.test(s)){
   let value=sign*Number(s.replace(/\s/g,""));return Number.isSafeInteger(value)&&Math.abs(value)<=9999999?{kind:"number",value,explicit}:null
  }
  s=s.replace(/[-‑–—]+/g," ").replace(/\s+/g," ").trim();
  const n=words.get(s);return n===undefined?null:{kind:"number",value:n===0?0:sign*n,explicit}
 }
 return{parse}
})();
const voice=(()=>{
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const available=typeof Speech==="function",mic=$("voiceMic"),auto=$("voiceAuto"),hands=$("voiceHands"),status=$("voiceStatus");
 let serial=0,active=null,pending=null,retries=0,allowed=false;
 const say=(text,kind="")=>{status.textContent=text;status.className="voice-status "+kind};
 const ready=()=>available&&allowed&&canAnswer()&&!$("answer").disabled;
 const enabled=()=>hands.checked&&auto.checked;
 function ui(){
  const listening=!!active;musicFX.duck(listening);
  mic.disabled=!available||(!listening&&!ready());mic.className="voice-mic"+(listening?" listening":"");
  mic.textContent=listening?"Arrêter le micro":"🎙 Répondre à la voix";mic.setAttribute("aria-pressed",String(listening));
  auto.disabled=!available;hands.disabled=!available||state.phase==="setup"||state.phase==="end";
 }
 function clearPending(){if(pending!==null){clearTimeout(pending);pending=null}}
 function abort(){clearPending();if(active){const old=active;active=null;try{old.engine.abort()}catch{}}ui()}
 function queue(delay=160){clearPending();if(!enabled()||!ready()||active)return;let token=serial;pending=setTimeout(()=>{pending=null;if(serial===token&&enabled()&&ready()&&!active)listen(false)},delay)}
 function pauseForManual(message){hands.checked=false;abort();say(message,"warn")}
 function settle(s,follow=false){if(active!==s)return;active=null;ui();if(follow&&enabled()&&ready()&&retries<1){retries++;queue(350)}else if(follow&&enabled()&&ready()){pauseForManual("Micro en pause. Clique pour réessayer.")}}
 function listen(manual=true){
  if(!ready()||active)return;clearPending();
  let engine;
  try{engine=new Speech()}catch{pauseForManual("Micro indisponible. Utilise le clavier.");return}
  let s={engine,token:serial,finished:false,errored:false,restart:false};active=s;engine.lang="fr-FR";engine.continuous=false;engine.interimResults=false;engine.maxAlternatives=1;
  ui();say("Activation du micro…","listen");
  const current=()=>active===s&&serial===s.token;
  engine.onstart=()=>{if(current())say("À l’écoute… Dis ton résultat.","listen")};
  engine.onresult=e=>{
   if(!current()||s.finished||!ready())return;
   let result=e.results[e.resultIndex||0];if(!result||result.isFinal===false)return;
   s.finished=true;let hypo=result[0];let transcript=hypo?.transcript||"",p=spokenFrench.parse(transcript),confidence=Number(hypo?.confidence);
   if(!p){say("Non compris : « "+transcript+" ». Redis un nombre entier.","warn");s.restart=true;return}
   if(p.kind==="clear"){$("answer").value="";say("Réponse effacée. Redis ton résultat.");s.restart=true;return}
   if(p.kind==="validate"){
    if(!/^-?\d+$/.test($("answer").value.trim())){say("Dicte d’abord un résultat.","warn");s.restart=true;return}
    say("Réponse validée à la voix.","good");validateAnswer();return
   }
   $("answer").value=String(p.value);
   // An uncertain transcription can be checked before it costs the player a hit.
   if(Number.isFinite(confidence)&&confidence>0&&confidence<.55){hands.checked=false;say("Entendu : "+p.value+". Vérifie puis valide.","warn");return}
   if(auto.checked||p.explicit){say("Réponse vocale : "+p.value,"good");validateAnswer()}
   else say("Entendu : "+p.value+". Dis « valider » ou clique sur Valider.","good");
  };
  engine.onerror=e=>{
   if(!current())return;s.errored=true;
   const reason=e.error||"";
   if(reason==="no-speech"){say("Je n’ai rien entendu. Réessaie.","warn");s.restart=true;return}
   if(reason==="aborted"){say("Micro arrêté.");return}
   const errors={
    "not-allowed":"Micro refusé. Autorise-le dans les paramètres du navigateur.",
    "service-not-allowed":"Reconnaissance vocale indisponible dans ce navigateur.",
    "audio-capture":"Aucun microphone accessible. Vérifie ton micro.",
    "network":"Reconnaissance vocale indisponible : vérifie la connexion.",
    "language-not-supported":"Le français n’est pas disponible pour la reconnaissance vocale."
   };
   hands.checked=false;say(errors[reason]||"La reconnaissance vocale ne répond pas. Utilise le clavier.","warn");if(reason==="not-allowed"||reason==="service-not-allowed")$("voiceHelp").open=true;
  };
  engine.onend=()=>{if(!current())return;const follow=s.restart||(!s.finished&&!s.errored);if(!s.finished&&!s.errored&&!s.restart)say("Aucun résultat détecté. Réessaie.","warn");settle(s,follow)};
  try{engine.start()}catch{if(active===s){active=null;hands.checked=false;ui();say("Impossible d’activer le micro. Ouvre le fichier dans Chrome ou utilise le clavier.","warn")}}
 }
 function onQuestion(){
  serial++;retries=0;abort();if(!available)return;
  say(enabled()?"Prochain calcul · micro automatique":"Clique sur le micro ou réponds au clavier.");queue();
 }
 function sync(on){
  allowed=!!on;
  if(!on){abort();if(state.phase==="setup"||state.phase==="end"){hands.checked=false;say(available?"Micro désactivé.":"Reconnaissance vocale non disponible dans ce navigateur.")}}
  ui();if(on)queue()
 }
 mic.addEventListener("click",()=>{if(active){hands.checked=false;abort();say("Micro arrêté.");return}if(ready())listen()});
 hands.addEventListener("change",()=>{if(!available)return;if(hands.checked){auto.checked=true;retries=0;if(ready()&&!active)listen();else say("Mode mains libres activé pour le prochain calcul.")}else{abort();say("Mode mains libres désactivé.")}ui()});
 auto.addEventListener("change",()=>{if(!auto.checked&&hands.checked){hands.checked=false;clearPending()}if(!auto.checked)say("Mode vérification : dicte puis valide.");else say("Les résultats clairement reconnus sont validés directement.")});
 if(typeof window.addEventListener==="function")window.addEventListener("pagehide",()=>{hands.checked=false;abort()});
 if(typeof document.addEventListener==="function")document.addEventListener("visibilitychange",()=>{if(document.hidden&&(active||enabled())){hands.checked=false;abort();say("Micro en pause : reviens au jeu pour le réactiver.")}});
 if(!available)say("Reconnaissance vocale indisponible ici. Essaie Chrome ou continue au clavier.","warn");
 ui();
 return{sync,onQuestion,listen,suspend(){hands.checked=false;abort()}}
})();

const micCheck=(()=>{
 let busy=false;
 const button=$("micTest"),out=$("micTestStatus");
 const message=(text,kind="")=>{out.textContent=text;out.className="voice-status "+kind};
 async function test(){
  if(busy)return;
  if(state.phase==="defense"||state.phase==="cinematic"||state.phase==="question"&&state.timed){message("Recommence le duel pour tester le micro sans perdre de temps.","warn");return}
  voice.suspend();
  if(typeof navigator==="undefined"||!navigator.mediaDevices?.getUserMedia){message("Micro inaccessible dans ce contexte. Télécharge le jeu, ouvre-le dans Chrome et vérifie les permissions.","warn");return}
  busy=true;button.disabled=true;message("Demande d’autorisation au navigateur…","listen");let stream=null;
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
   const tracks=stream.getAudioTracks();let name=tracks[0]?.label||"Microphone";
   message("Micro autorisé : "+name+". Si la reconnaissance est encore refusée, essaie la dictée Windows (Windows + H).","good");
  }catch(e){
   const n=e?.name||"";
   const errors={
    NotAllowedError:"Autorisation refusée. Ouvre chrome://settings/content/microphone et vérifie aussi les autorisations Microphone dans Windows.",
    NotFoundError:"Aucun microphone détecté. Vérifie le périphérique d’entrée dans Windows.",
    NotReadableError:"Micro détecté mais inaccessible. Ferme les autres applications qui l’utilisent et vérifie Windows.",
    SecurityError:"Accès bloqué par le contexte de la page. Ouvre le fichier téléchargé dans Chrome."
   };
   message(errors[n]||"Test impossible. Vérifie le microphone dans Windows et Chrome.","warn")
  }finally{if(stream)for(const track of stream.getTracks())track.stop();busy=false;button.disabled=false}
 }
 button.addEventListener("click",test);
 $("windowsVoice").addEventListener("click",()=>{voice.suspend();if(!canAnswer()){message("Commence le duel, puis clique dans la réponse et appuie sur Windows + H.");return}$("answer").focus({preventScroll:true});message("Appuie maintenant sur Windows + H, dicte ton résultat, puis clique sur Valider.","good")});
 return {test}
})();

$("validate").addEventListener("click",validateAnswer);
$("answer").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();validateAnswer();}});
$("start").addEventListener("click",start);$("again").addEventListener("click",start);$("change").addEventListener("click",reset);$("reset").addEventListener("click",reset);
$("sound").addEventListener("click",()=>{soundOn=!soundOn;$("sound").textContent="Bruitages : "+(soundOn?"activés":"désactivés");$("sound").setAttribute("aria-pressed",String(soundOn));if(soundOn){audioFX.open();audioFX.level();sound("good")}else audioFX.level()});
 $("volume").addEventListener("input",()=>{$("volumeLabel").textContent=$("volume").value+" %";audioFX.level()});
 $("hintBtn").addEventListener("click",()=>{if(round!==0||!canAnswer())return;$("hintText").textContent=state.question.hint;$("hintText").hidden=false;focus()});
$("keypad").addEventListener("click",()=>{if(canAnswer())focus()});
document.addEventListener("keydown",e=>{if(!canAnswer()||e.target===$("answer")||e.target.matches("input,select,textarea")||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9-]$/.test(e.key)){e.preventDefault();focus();$("answer").value+=e.key}else if(e.key==="Enter"&&!e.target.matches("button")){e.preventDefault();validateAnswer()}});
initRoster();reset();







