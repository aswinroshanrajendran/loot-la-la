// ================= LE GRAND VENEUR: the blind hunter with the old gun. He shoots at what he hears =================
// he takes the place of Le Souffleur (the key in the code stays 'souffleur', number 1)
const HVG={r:24,load:7.2,deaf:3,aim:1.6,lock:.42},hvM=g=>({x:g.p.x+sin(g.yaw)*1.12-cos(g.yaw)*.09,y:g.p.y+1.52,z:g.p.z+cos(g.yaw)*1.12+sin(g.yaw)*.09});
const hvSee=(g,n)=>{const d=hypot(n.x-g.p.x,n.z-g.p.z);return d>1.2&&d<HVG.r&&abs(n.y-g.p.y)<2&&sees(g.p,{x:n.x,y:n.y,z:n.z});};
const hvPoint=()=>farFrom(null,2);
// running steps: he aims ahead, like for a running deer. Quiet steps give him no direction
const hvAim=n=>{if(!n?.vx&&!n?.vz)return n;const t=min(.9,ST.t-n.t)*.85;return{...n,x:n.x+n.vx*t,z:n.z+n.vz*t};};
FUNHEAR.souffleur=(g,p,d,by)=>{if(g.s==='away'||(g.df||0)>0)return;if(!by){if(GS.some(o=>o.p===p)){if((g.mn||0)>ST.t)return;g.mn=ST.t+40;}else if(g.sx&&ST.t-g.sx.t<45&&hypot(p.x-g.sx.x,p.z-g.sx.z)<1.6)return;}   // the noise of another monster: one time in 40 seconds. The same thing again (the television): also not
 const fy=floorY(p.x,p.z),n={x:p.x,y:fy,z:p.z,t:ST.t,by,h:by?.95:clamp((p.y??fy)-fy+.05,.15,1.5)};{const o=g.ln,t=o&&o.by===by&&by?ST.t-o.t:0;if(o&&t<.04&&o.by===by){n.vx=o.vx;n.vz=o.vz;}else if(t>=.04&&t<.7){const vx=(n.x-o.x)/t,vz=(n.z-o.z)/t,v=hypot(vx,vz);if(v>2.9&&v<8){n.vx=vx;n.vz=vz;}}if(!(t>0&&t<.04))g.ln=n;}if(g.s==='aim'){if(g.t2>HVG.lock&&hvSee(g,n))g.nz=n;return;}g.nz=n;if(g.s==='roam'||g.s==='listen'||g.s==='seek'&&g.ld<=0&&hvSee(g,n)){g.s='turn';g.t2=.35;g.wk=false;}};
FUNAI.souffleur=(g,dt)=>{g.t-=dt;g.df=max(0,(g.df||0)-dt);if(g.ld>0&&(g.ld-=dt)<=0){g.ld=0;ev('hvsay',g.i,2);}
 if(g.s==='away'){g.vis=0;g.k1=0;if(g.t<0){place(g,farFrom(null,13,30));Object.assign(g,{s:'roam',vis:1,t:80+rnd()*30,go:null,nz:null,ld:0,df:0,li:5,t2:0,ca:10,sx:null});}return;}
 g.vis=1;if((g.ca=(g.ca??10)-dt)<0){g.ca=17+rnd()*14;if(g.s==='roam')ev('hvsay',g.i,4);}
 const face2=(n,k)=>face(g,n,dt*k);
 // somebody bumps into him: he hits with the gun
 if(g.s!=='aim'&&(g.bt=(g.bt||0)-dt)<0){const[q,d]=nearest(g);if(q&&d<1.05&&abs(q.y-g.p.y)<1.5&&(q.v>.3||g.s==='seek')){g.bt=5;ev('hvsay',g.i,3);if(strike(g,q,'The blind hunter hit you with his gun.',22)){g.s='roam';g.go=farFrom(null,9);g.nz=null;}return;}}
 if(g.s==='roam'){g.k1=0;g.li-=dt;if(g.li<0){g.li=7+rnd()*5;g.s='listen';g.t2=1.9;return;}if(g.t<0&&!alive().some(q=>D2(q,g.p)<9)){g.s='away';g.t=16+rnd()*14;return;}if(!g.go||walkTo(g,g.go[0]*C,g.go[1]*C,1.15,dt)<.6||g.balk>1)g.balk=0,g.go=farFrom(null,rnd()<.6?3:8,14);return;}
 if(g.s==='listen'){g.wk=false;g.look=sin((g.t2||0)*2.6)*.8;if((g.t2-=dt)<0){g.look=0;g.s='roam';}return;}
 if(g.s==='turn'){g.k1=.3;if(g.nz)face2(g.nz,1.5);if((g.t2-=dt)<0){if(!g.nz){g.s='roam';return;}if(hvSee(g,g.nz)&&!(g.ld>0)){g.s='aim';g.t2=HVG.aim-min(.35,.04*ST.D);ev('hvsay',g.i,1);}else{g.s='seek';g.t2=9;}}return;}
 if(g.s==='aim'){g.k1=.5;g.wk=false;face2(hvAim(g.nz),2.4);if((g.t2-=dt)<0)hvFire(g);return;}
 if(g.s==='load'){g.k1=.15;g.wk=false;if((g.t2-=dt)<0){g.s=g.nz&&ST.t-g.nz.t<4?'seek':'roam';g.t2=7;g.go=null;}return;}
 if(g.s==='seek'){g.k1=.35;const n=g.nz;if(!n||(g.t2-=dt)<0){g.s='listen';g.t2=2;g.nz=null;return;}if(!(g.ld>0)&&ST.t-n.t<2.6&&hvSee(g,n)){g.s='turn';g.t2=.25;return;}if(walkTo(g,n.x,n.z,(g.ld>0?1.7:2.3)+.05*ST.D,dt)<.9||g.balk>1.2){g.balk=0;g.s='listen';g.t2=2.4;g.nz=null;}return;}
 g.s='roam';};
function hvRay(o,d,far,{g,q,it}={}){const H=hypot(d.x,d.z)||1e-6,dx=d.x/H,dz=d.z/H,sl=d.y/H;let T=rayLen(o,d,far)*H,hit=null,kind=0,mo=null;
 const on=(x,z,w)=>{const rx=x-o.x,rz=z-o.z,t=rx*dx+rz*dz;return t>.5&&t<T&&abs(rx*dz-rz*dx)<w?t:0;};
 for(const a of alive())if(a!==q&&a.hid<0&&!inVan(a)&&!(a.inv0>0)){const t=on(a.x,a.z,.42),Y=o.y+sl*t-a.y;if(t&&Y>-.05&&Y<(a.fl&16?.5:a.fl&4?1.12:1.85)*(rule('tiny')?.58:1)){T=t;hit=a;kind=1;}}
 for(const a of GS)if(a!==g&&!a.dead&&a.vis&&!(g&&a.k==='vethalam')&&!(a.k==='guard'&&ST.t<(a.lzt||0))){const t=on(a.p.x,a.p.z,a.k==='pigeon'?.34:.45),Y=o.y+sl*t-a.p.y;if(t&&Y>-.05&&Y<(a.k==='pigeon'?.8:a.k==='vethalam'?3:2.1)){if(a.k==='mohini'){mo=[a,t];continue;}T=t;hit=a;kind=2;}}
 for(const i of I.values())if(i!==it&&!i.held&&!i.in&&!i.car&&!(i.fz&&!CUPS[i.fz-1]?.open)){const t=on(i.p.x,i.p.z,max(.16,min(.5,i.r||.25)));if(t&&abs(o.y+sl*t-i.p.y)<max(.25,i.lo||.25)+.12){T=t;hit=i;kind=3;}}
 if(mo&&mo[1]>T)mo=null;return{T,hit,kind,dx,dz,mo:mo?.[0],e:[+(o.x+dx*T).toFixed(2),+(o.y+sl*T).toFixed(2),+(o.z+dz*T).toFixed(2)]};}
// what the bullet does to a monster or to a treasure
function hvHit(h,dmg,st){const{hit,kind,dx,dz}=h;if(kind===2){if(hit.k==='guard'){hit.lzt=ST.t+60;hit.stun=max(hit.stun,4);hit.fs=0;ev('ouch',hit.i);}else if(hit.k==='pigeon'){const i=I.get(hit.it);if(i)i.held=0;hit.it=0;hit.dead=1;hit.vis=0;ev('roast',nextId++,hit.i,+hit.p.x.toFixed(2),+hit.p.y.toFixed(2),+hit.p.z.toFixed(2));}else{hurtGhost(hit,dmg,st);if(!hit.dead&&!hit.pl&&!seated(hit)&&hit.k!=='vethalam')shoveG(hit,dx,dz,5);}}
 else if(kind===3){hit.v.x+=dx*4.5/max(1,hit.mass);hit.v.z+=dz*4.5/max(1,hit.mass);hit.v.y+=1.2;hit.cd=0;knock(hit,8.4,2);}}
function hvFire(g){const m=hvM(g),n=hvAim(g.nz)||{x:m.x+sin(g.yaw)*9,y:g.p.y,z:m.z+cos(g.yaw)*9},o={x:g.p.x,y:m.y,z:g.p.z};let dx=n.x-o.x,dz=n.z-o.z;const D=hypot(dx,dz)||1,e=(rnd()-.5)*.05;[dx,dz]=[(dx*cos(e)-dz*sin(e))/D,(dx*sin(e)+dz*cos(e))/D];const dy=clamp((n.y+(n.h??.95)-o.y)/max(D,2.5),-.42,.30),h=hvRay(o,{x:dx,y:dy,z:dz},HVG.r,{g});
 g.s='load';g.t2=2.2;g.ld=max(4.6,HVG.load-.22*ST.D);g.df=HVG.deaf;g.sx={x:n.x,z:n.z,t:ST.t};g.nz=null;g.k1=0;
 ev('hvshot',g.i,+m.x.toFixed(2),+m.y.toFixed(2),+m.z.toFixed(2),...h.e,h.kind);noiseAt(g.p,26);
 if(h.kind===1){strike({i:9,k:'souffleur'},h.hit,'The blind hunter shot you.',h.T<6?42:34);ev('hvsay',g.i,3);}else hvHit(h,55,2.6);}
// ---------- his gun: the prize. Three bullets, loud, it hits friends too, and it is worth money ----------
const HGB=3,HGL=4;let HGUNK=0;
function hgModel(g){const w=fab('hair',0x4a2210,1,2,.45),s=metal(0x8b8f96,.35),b=metal(0xb98a34,.3);
 const so=new THREE.Shape();[[.60,-.155],[.60,.015],[.30,.030],[.16,.048],[-.52,.030],[-.52,-.012],[.06,-.030],[.17,-.062],[.34,-.090]].forEach((p,i)=>i?so.lineTo(...p):so.moveTo(...p));const ge=new THREE.ExtrudeGeometry(so,{depth:.036,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:2});ge.translate(0,0,-.018);ge.rotateY(-PI/2);add(g,ge,w,0,0,0);
 const L=[[.0165,.10],[.0195,.08],[.0185,-.10],[.0155,-.45],[.0165,-.55],[.024,-.63],[.041,-.70],[.046,-.715],[.042,-.715],[.021,-.63],[.011,-.55]].map(([r,z])=>new THREE.Vector2(r,-z)),bl=new THREE.LatheGeometry(L,22);bl.rotateX(-PI/2);const m=add(g,bl,s,0,.052,0);m.material.side=2;
 for(const z of[-.15,-.36,-.50]){const t=add(g,new THREE.TorusGeometry(.027,.006,8,20),b,0,.044,z);t.scale.y=1.25;}
 box(g,s,.026,.018,.10,.008,.045,.15);const hk=box(g,s,.032,.070,.135,.011,.052,.016);hk.rotation.x=.5;box(g,s,.032,.066,.072,.011,.040,.010);ball(g,b,.030,.018,.16,.010);
 const tg=add(g,new THREE.TorusGeometry(.034,.0045,8,20,PI*1.1),b,0,-.040,.145);tg.rotation.set(0,PI/2,PI);box(g,s,0,-.048,.140,.006,.030,.006);box(g,b,0,-.070,.606,.040,.165,.010);}
const hgLeft=it=>it.bl??HGB;
function hgAct(q,it){if(hgLeft(it)<=0){it.use=.7;ev('hgclk',q.id);return ev('tell',q.id,'The gun is empty. But somebody will pay for it: put it in the vault.');}
 if(inVan(q)){it.use=1;return ev('tell',q.id,'Not inside the truck!');}
 it.bl=hgLeft(it)-1;it.use=HGL;it.val-=it.base*.2;const p=q.pitch||0,c=cos(p),d={x:-sin(q.yaw)*c,y:sin(p),z:-cos(q.yaw)*c},o={x:q.x,y:q.y+EYE*(q.fl&4?.6:1)-.04,z:q.z},h=hvRay(o,d,26,{q,it});
 ev('hgshot',q.id,it.id,it.bl,...h.e,h.kind);noiseAt(q,30,q.id);stat(q.id,'bat');
 if(h.kind===1)strike({i:9,p:{x:q.x,y:q.y,z:q.z}},h.hit,q.name+' shot you. By accident?',30);else hvHit(h,(h.hit?.max||150)*(h.hit?.k==='diva'?.22:.52)*(h.T>13?.6:1),2.4);if(h.mo)ev('tell',q.id,'The bullet flies straight through Mohini.');}
// the gun falls when he is gone
function hgDrop(d){if(GS[d.i].k!=='souffleur'||[...I.values()].some(i=>i.k===HGUNK))return;let[x,y,z]=d.p;if(inAcid(x,z))[x,z]=ACID.back,y=floorY(x,z);ev('hgun',nextId++,x,+y.toFixed(2),z);}
const hgPrompt=it=>{const n=hgLeft(it),l=HGL-((ST.t||0)-(it.lt??-99));return n<=0?'The gun is empty. It is still worth money':l>0?'Loading... '+ceil(l):(usePad?'RB':'R')+' to shoot. Very loud, and it hits friends too. '+n+(n>1?' bullets left':' bullet left');};
ARP.gunr=[[-.185,-.262,-.335],[-.13,-.20,.28],[.10,.22,-1],[.75,.62,.1],.72];ARP.gunl=[[.085,-.300,-.560],[-.26,-.20,.27],[.42,.34,-.80],[-.78,.55,.1],.55];
const hgLd=i=>{const l=clamp(HGL-((ST.t||0)-(i.lt??-99)),0,HGL);return l>.25&&l<HGL-.5?min(1,(l-.25)*2.5,(HGL-.5-l)*2.5):0;};
const hgHands=i=>{const l=hgLd(i),k=(i.rk||0)**2,w=sin((ST.t||0)*5.2)*.05*l;return{l:'gunl',r:'gunr',pitch:me.pitch,el:[-.02*l,.03*k-.03*l+w,.14*k-.07*l+w],er:[0,.03*k-.045*l,.14*k]};};
// in the hands: at the right shoulder, it kicks
function hgHold(i,dt){const q=P.get(i.held),m=i.m;i.rk=max(0,(i.rk||0)-dt*2.6);if(!q){m.rotation.z+=1.38;return;}const own=i.held===me.id,k=i.rk*i.rk,y=own?me.yaw:q.ry??q.yaw,p=(own?me.pitch:q.pitch||0),ld=hgLd(i);
 if(own){const c=cam,f=v1.set(0,0,-1).applyQuaternion(c.quaternion),rr=v2.set(1,0,0).applyQuaternion(c.quaternion);m.position.copy(c.position).addScaledVector(f,.50-.14*k).addScaledVector(rr,.185);m.position.addScaledVector(v3.set(0,1,0).applyQuaternion(c.quaternion),-.205-.045*ld+.03*k);m.rotation.set(p+.30*k+.16*ld,y+.05+.10*ld,0);}
 else{const a=q.rp??q,e=EYE*(q.fl&4?.6:1);m.position.set(a.x-sin(y)*.42+cos(y)*.075,a.y+e-.205+sin(p)*.3,a.z-cos(y)*.42-sin(y)*.075);m.rotation.set(p+.35*k-.5*ld,y,0);}}
// ---------- voice: his own recordings when they are there, a rough one when not ----------
const HVV={1:['hv_shout',p=>{vox(p,.26,[150,175],[320,300],[2200,2350],2.0);vox(p,.24,[170,150],[760,700],[1250,1200],2.1,.27);vox(p,.62,[190,215,120],[720,780,640],[1300,1250,1150],2.6,.52);}],2:['hv_click',p=>{snd('hp_wood0',{p,v:1.1,r:2.2});tone(1900,.05,{p,to:700,type:'square',v:.20});tone(1300,.06,{p,to:500,type:'square',v:.22,at:.16});}],3:['hv_ha',p=>vox(p,.34,[190,240,150],[780,820,700],[1250,1300,1150],2.3)],4:['hv_mumble',p=>{for(let i=0;i<3;i++)vox(p,.16+rnd()*.06,[120,84],[620,480],[1250,1000],1.0,i*.30);}]};
function hvSay(g,k){const p={x:g.p.x,y:g.p.y+1.6,z:g.p.z},[n,f]=HVV[k],L=[n,n+'1',n+'2'].filter(a=>AU.b?.[a]);if(L.length)snd(pick(L),{p,v:k===1?2.4:1.5});else if(AU.ready)f(p);if(k===1){tone(2300,.05,{p,to:900,type:'square',v:.26,at:.95});snd('hp_wood0',{p,v:.8,r:1.9});}}
const HVF={t:0,l:null,a:V(0,0,0),b:V(0,0,0)};
Object.assign(FUNEV,{hvsay(i,k){hvSay(GS[i],k);},
 hvshot(i,x,y,z,X,Y,Z,kind){const g=GS[i],f=ghostFig(g.k,g.i);f.rec=1;const d=hvBang(x,y,z,X,Y,Z,kind);if(d<8&&AU.ready)tone(3850,2.6,{type:'sine',v:.05,to:3800});},
 hgun(id,x,y,z){const it=mkItem(id,HGUNK,x,y+.25,z,0);it.cd=1.6;it.safe=ST.t+3;nextId=max(nextId,id+1);snd('hp_wood1',{p:{x,y,z},v:1,r:.8});},
 hgclk(id){const q=P.get(id);if(q)HVV[2][1]({x:q.x,y:q.y+1.3,z:q.z});},
 hgshot(id,i,n,X,Y,Z,kind){const q=P.get(id),it=I.get(i);if(!q)return;const own=id===me.id,y=own?me.yaw:q.ry??q.yaw,p=own?me.pitch:q.pitch||0,a=own?me.p:q.rp??q,c=cos(p),e=EYE*(q.fl&4?.6:1);if(it){it.bl=n;it.lt=ST.t;it.rk=1;}
  hvBang(a.x-sin(y)*c*1.3+cos(y)*.18,a.y+e-.13+sin(p)*1.3,a.z-cos(y)*c*1.3-sin(y)*.18,X,Y,Z,kind);
  if(own){me.kx=(me.kx||0)+sin(y)*3.4;me.kz=(me.kz||0)+cos(y)*3.4;FX.shake=max(FX.shake||0,.75);rumble(1,320);if(AU.ready){tone(3900,2.4,{type:'sine',v:.07,to:3820});const g=AU.out.gain,t=AU.ctx.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.32,t+.30,.08);g.setTargetAtTime(1,t+1.7,.35);}}
  const s=()=>{const v=P.get(id);if(v&&I.get(i)?.held===id)HVV[2][1]({x:v.x,y:v.y+1.3,z:v.z});};setTimeout(s,(HGL-.45)*1000);}});
function hvBang(x,y,z,X,Y,Z,kind){const p={x,y,z},e={x:X,y:Y,z:Z},L=hypot(X-x,Y-y,Z-z)||1,d=[(X-x)/L,(Y-y)/L,(Z-z)/L],me1=hypot(me.p.x-x,me.p.z-z);
 snd('boom',{p,v:2.6,r:1.75});snd('boom',{p,v:1.3,r:.8});tone(210,.34,{p,to:34,type:'sawtooth',v:.75});tone(95,.9,{p,to:28,type:'sine',v:.8});tone(70,1.5,{p,to:30,type:'sine',v:.22,at:.34});
 popL.position.set(x+d[0]*.2,y+.1,z+d[2]*.2);popL.color.set(0xffb060);FX.flash=max(FX.flash||0,.5);spark(p,34,[3.2,1.5,.35],5.5,{s:.03});for(let k=0;k<18;k++){const s=1.2+rnd()*4.2;PUF.add(0,x,y,z,{vx:d[0]*s+(rnd()-.5)*.9,vy:d[1]*s+(rnd()-.3)*.6,vz:d[2]*s+(rnd()-.5)*.9,T:1.1+rnd()*1.5,s:.07,e:.5+rnd()*.35,c:[.42,.41,.39],a:.24,d:2.8});}
 HVF.t=.09;HVF.a.set(x,y,z);HVF.b.set(X,Y,Z);if(kind===1)burst(e,0x8a1414,12,3);else if(kind===2)smoke(e,10,{r:.2,h:.3,up:.5,s:.2,e:.7,a:.5,c:[.5,.5,.55]});else{spark(e,16,[2.6,1.6,.6],3.5);smoke(e,8,{r:.1,h:.1,up:.25,s:.1,e:.5,a:.5,c:[.45,.42,.38]});snd(kind===3?'br_wood':'br_ston',{p:e,v:1.1,r:1.1});}
 if(me1<16&&me1>.01){FX.shake=max(FX.shake||0,.9-me1*.045);rumble(.8,260);}return me1;}
// ---------- body: the gun goes up when he aims, the shot kicks him back ----------
function hvMake(ge,mat){const g=new THREE.Group(),b=G(g),m=new THREE.Mesh(ge,mat(ge.userData.hp,{rough:.84,bump:.14})),K=m.material.userData.k,ey=ge.userData.eye;b.scale.setScalar(1.07);m.castShadow=m.receiveShadow=true;b.add(m);
 const f={g,U:m.material.userData.u,K,eye:ey[0]*1.07,mid:1.05,near:3.1,walk:0,look:0,real:1,mad:0,A:null,rec:0,ph:0,tick(t,c,dt=.016){const a=f.A;f.A=null;dt=min(dt||0,.1);const M=a?a.mad:clamp(c*1.5-.3,0,1);f.mad+=(M-f.mad)*min(1,dt*(M>f.mad?6.5:3)+(dt?0:1));f.eye=mix(ey[0],ey[1],f.mad)*1.07;const p=g.position,l=f.last??=p.clone();let v=dt>0?hypot(p.x-l.x,p.z-l.z)/dt:0;if(v>9)v=0;l.copy(p);f.sp=(f.sp||0)+(v-(f.sp||0))*min(1,dt*6);f.ph+=f.sp*dt*3.4;const w=clamp(f.sp/1.5,0,1);f.rec=max(0,f.rec-dt*2.4);const r=f.rec>.86?(1-f.rec)/.14:f.rec/.86;
  f.U.uT.value=t;K.uK.value=f.mad;K.uEy.value=K.uHr.value=0;K.uV.value=w*.55;const q=a?.df?1:0;f.q=(f.q||0)+(q-(f.q||0))*min(1,dt*6);K.uHd.value.set(.05*sin(t*.9)*(1-f.mad)-.02*r,(f.look||0)*.9*(1-f.mad)+sin(t*.6)*.10*(1-f.mad)+f.q*sin(t*19)*.16,f.q*.10+sin(t*.7)*.05*(1-f.mad));b.position.set(0,abs(sin(f.ph))*.030*w+sin(t*1.3)*.004,-.16*r);b.rotation.set(.05*w-.17*r,sin(f.ph)*.05*w,sin(f.ph)*.045*w);}};return f;}
function hvDraw(dt){if(!HVF.l){const ge=new THREE.CylinderGeometry(.012,.012,1,6,1,true);ge.rotateX(PI/2);ge.translate(0,0,.5);HVF.l=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.1,1),transparent:true,opacity:.7,fog:false,depthWrite:false,blending:THREE.AdditiveBlending}));HVF.l.frustumCulled=false;HVF.l.visible=false;scene.add(HVF.l);}HVF.t-=dt;const l=HVF.l;l.visible=HVF.t>0;if(l.visible){l.position.copy(HVF.a);l.lookAt(HVF.b);l.scale.set(1,1,HVF.a.distanceTo(HVF.b));l.material.opacity=.8*HVF.t/.09;}}
// what stays of him: hat and gun
function hvRest(o,x,y,z,a){const h=G(o,x+sin(a)*.66-cos(a)*.18,y+.01,z+cos(a)*.66+sin(a)*.18),m=toon(0x1b1613,.95),t=toon(0x8a6a2a,.6);h.rotation.y=a+.6;const c=new THREE.Mesh(new THREE.LatheGeometry([[.104,.01],[.103,.07],[.092,.125],[.05,.145],[0,.148]].map(p=>new THREE.Vector2(...p)),30),m);c.castShadow=true;h.add(c);{const r=new THREE.RingGeometry(.10,.215,42,5),p=r.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),R=hypot(X,Y),q=(R-.10)/.115,k=max(0,.5+.5*cos(3*Math.atan2(X,Y)))**1.3;p.setXYZ(i,X*(1-.15*k*q),.014+.085*k*max(0,q)**1.5,Y*(1-.15*k*q));}r.computeVertexNormals();m.side=2;const e=new THREE.Mesh(r,m);e.castShadow=true;h.add(e);}const bd=cyl(h,t,0,.030,0,.1055,.028);bd.castShadow=false;return[h];}
