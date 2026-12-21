// MATHEMA - moteur expérimental original, sans dépendance.
export class AnimationEngine {
  constructor(render){this.render=render;this.clips=new Map();this.stop();}
  register(name,{frames,fps=12,loop=false,impactFrame=null}){
    if(!Array.isArray(frames)||!frames.length||!Number.isFinite(fps)||fps<=0)throw new Error("Animation invalide");
    if(impactFrame!==null&&(!Number.isInteger(impactFrame)||impactFrame<0||impactFrame>=frames.length))throw new Error("Impact invalide");
    this.clips.set(name,{frames:[...frames],fps,loop,impactFrame});
  }
  stop(){if(this.raf!=null)cancelAnimationFrame(this.raf);this.raf=null;this.token=(this.token||0)+1;}
  play(name,{onImpact=()=>{},onEnd=()=>{},speed=1}={}){
    const c=this.clips.get(name);
    if(!c||!Number.isFinite(speed)||speed<=0)throw new Error("Animation ou vitesse invalide");
    this.stop();const token=this.token;let start=null,last=-1,impact=false;
    const tick=now=>{
      if(token!==this.token)return;
      if(start===null)start=now;
      const elapsed=Math.floor((now-start)*c.fps*speed/1000);
      const index=c.loop?elapsed%c.frames.length:Math.min(elapsed,c.frames.length-1);
      if(index!==last){this.render(c.frames[index],index);last=index;}
      if(token!==this.token)return;
      if(!impact&&c.impactFrame!==null&&elapsed>=c.impactFrame){impact=true;onImpact();}
      if(token!==this.token)return;
      if(!c.loop&&elapsed>=c.frames.length){this.raf=null;onEnd();return;}
      this.raf=requestAnimationFrame(tick);
    };
    this.raf=requestAnimationFrame(tick);
  }
}
