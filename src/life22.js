// ================= VERSION 22: life packs, give life to a friend 10 by 10, gas when you jump =================
const LIFEN=30,GIVEN=10;
// the pack: a small steel flask with a glowing heart
const heartS=(k=1)=>{const s=new THREE.Shape();s.moveTo(0,-.9*k);s.bezierCurveTo(-.25*k,-.55*k,-1*k,-.2*k,-1*k,.32*k);s.bezierCurveTo(-1*k,.78*k,-.62*k,.98*k,-.40*k,.98*k);s.bezierCurveTo(-.18*k,.98*k,-.05*k,.80*k,0,.62*k);s.bezierCurveTo(.05*k,.80*k,.18*k,.98*k,.40*k,.98*k);s.bezierCurveTo(.62*k,.98*k,1*k,.78*k,1*k,.32*k);s.bezierCurveTo(1*k,-.2*k,.25*k,-.55*k,0,-.9*k);return s;};
const lifeG=glow(0x36d66a,.9);
function lifeModel(g){const a=toon(0xe9e2cf,.45),d=toon(0x1f5a3c,.5),m=metal(0xb9bcc0,.3);
 const one=(p,x,y,z,r)=>{const q=G(p,x,y,z);q.rotation.y=r;cyl(q,a,0,.155,0,.088,.20);cyl(q,d,0,.045,0,.092,.035);cyl(q,d,0,.265,0,.092,.035);cyl(q,m,0,.298,0,.045,.035);cyl(q,m,0,.325,0,.060,.022);const h=add(q,new THREE.ExtrudeGeometry(heartS(.046),{depth:.010,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),lifeG,0,.153,.083);h.castShadow=false;return q;};
 one(g,0,0,.07,0);one(g,-.155,0,-.06,.35);one(g,.155,0,-.06,-.35);}
function lifeTool(g){const q=G(g,0,-.06,-.07);q.scale.setScalar(.62);lifeModel(q);for(const c of q.children.slice(1))c.visible=false;q.children[0].position.set(0,0,0);q.children[0].rotation.y=PI;}
// the friend in front of me who needs life
function lifeMate(p,yaw,id,r=2.1){let b=null,m=r;const fx=-sin(yaw),fz=-cos(yaw);for(const a of P.values()){if(a.id===id||a.dn||a.stg||a.gone||a.gh||a.hid>=0||!(a.hp<maxHp(a)))continue;const c=a.rp&&a.id!==me.id?a.rp:a.id===me.id?me.p:a,dx=c.x-p.x,dz=c.z-p.z,d=hypot(dx,dz);if(d<m&&abs(c.y-p.y)<1.3&&(d<.45||(dx*fx+dz*fz)/d>.80)){m=d;b=a;}}return b;}
// hold E: every half second 10 of my life goes to my friend
function lifeUse(q,it,Yb,dt){if(it||q.lift||me.drive||me.rd)return false;const f=lifeMate(me.p,me.yaw,me.id,1.9);if(!f){me.gvT=0;return false;}
 const s=me.sel,e=q.bag[s],pk=e&&GAD[e[0]][0]==='life'?'. '+(usePad?'RB':'R')+': give a life pack':'';
 if(q.hp<=GIVEN){prompt=f.name+' needs life, but you need yours'+pk;return false;}
 prompt='Hold '+Yb+': give '+GIVEN+' of your life to '+f.name+' ('+ceil(f.hp)+')'+pk;
 if(any('KeyE')||pad.b[3]){me.gvT=(me.gvT||0)+dt;if(me.gvT>.45){me.gvT=.45-.50;act('give',f.id);}}else me.gvT=.22;return true;}
// a pack: for the friend I look at, or for me
function usePack(q){const f=lifeMate(q,q.yaw,q.id),a=f||q;if(a.hp>=maxHp(a)){ev('tell',q.id,'You are full of life already.');return false;}const n=min(LIFEN,ceil(maxHp(a)-a.hp));a.hp=min(maxHp(a),a.hp+LIFEN);ev('give',q.id,a.id,n,1);return true;}
Object.assign(FUNACT,{give(id,to){const q=P.get(id),f=P.get(to);if(!q||!f||q===f||!ST.on||q.dn||q.stg||q.gh||f.dn||f.stg||f.gone||f.gh||ST.t<(q.gvT||0)||hypot(q.x-f.x,q.z-f.z)>2.8||abs(q.y-f.y)>1.8)return;const n=min(GIVEN,ceil(maxHp(f)-f.hp));if(!(n>0))return;if(q.hp<=GIVEN)return ev('tell',id,'You need the rest yourself.');q.gvT=ST.t+.3;q.hp=max(1,q.hp-n);f.hp=min(maxHp(f),f.hp+n);ev('give',id,to,n,0);},
 jgas(id,l,a){const q=P.get(id);if(!q||q.dn||q.stg)return;const t=performance.now();if(t<(q.jgT||0))return;q.jgT=t+140;ev('jgas',id,clamp(l|0,0,3),a?1:0);}});
// hearts fly from one to the other
const HEARTS=[];let heartI=0;
function heartFly(a,b,n){if(!HEARTS.length){const g=new THREE.ShapeGeometry(heartS(.040),10);for(let i=0;i<14;i++){const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:new THREE.Color(.16,.80,.32),transparent:true,side:2,depthWrite:false}));m.visible=false;m.castShadow=false;scene.add(m);HEARTS.push({m,t:9});}}
 for(let i=0;i<n;i++){const h=HEARTS[heartI++%HEARTS.length];Object.assign(h,{a,b,t:-i*.07,x:(rnd()-.5)*.35,y:.15+rnd()*.3,r:rnd()*6});}}
const chest=id=>{const q=P.get(id);if(!q)return null;const p=id===me.id?me.p:q.rp??q;return id===me.id?v3.set(p.x-sin(me.yaw)*.35,p.y+me.eye-.38,p.z-cos(me.yaw)*.35).clone():new THREE.Vector3(p.x,p.y+(q.fl&4?.75:1.15),p.z);};
function lifeDraw(dt){for(const h of HEARTS){if(h.t>.62){if(h.m.visible)h.m.visible=false;continue;}h.t+=dt;if(h.t<0)continue;const a=chest(h.a),b=chest(h.b);if(!a||!b){h.t=9;continue;}const k=clamp(h.t/.6,0,1),e=k*k*(3-2*k),self=h.a===h.b;h.m.visible=true;h.m.position.lerpVectors(a,b,e);h.m.position.y+=sin(k*PI)*h.y+(self?k*.45:0);h.m.position.x+=sin(k*PI)*h.x;h.m.position.z+=self?cos(h.r)*.22:0;h.m.quaternion.copy(cam.quaternion);h.m.rotateZ(sin(h.t*9+h.r)*.3);h.m.scale.setScalar(.55+.6*sin(k*PI));h.m.material.opacity=min(1,(1-k)*4);}}
Object.assign(FUNEV,{give(a,b,n,pk){const A=P.get(a),B=P.get(b);if(!A||!B)return;heartFly(a,b,pk?6:3);const p=chest(b);tone(620,.12,{p,to:930,type:'sine',v:.22});tone(930,.18,{p,to:1240,type:'sine',v:.18,at:.10});if(pk)snd('gas0',{p,v:.5,r:.8});
  if(b===me.id){me.ow=['+'+n,1.4];if(a!==b)say(A.name+(pk?' gave you a life pack: +'+n+'.':' gives you '+n+' life.'),1.6);}else if(a===me.id&&!pk){me.ow=['-'+n,1.2];tone(300,.10,{to:220,type:'sine',v:.12});}else if(a===me.id)say(B.name+' feels much better: +'+n+'.',1.6);},
 jgas(id,l,a){if(id===me.id)return;const q=P.get(id);if(q)jumpGas(q.rp??q,l,a);}});
// ---------- the gas under the feet. Boost jump: more gas ----------
function jumpGas(p,l,a,own){const P0={x:p.x,y:p.y+.05,z:p.z},n=9+6*l+(a?5:0);snd(l>0||a?'gas1':'gas0',{p:own?undefined:P0,v:(own?.34:.6)+.07*l,r:a?1.25:1.05-.06*l});if(!own&&!canSee(P0))return;
 for(let i=0;i<n;i++){const t=i/n*6.283+rnd()*.5,c=cos(t),s=sin(t),v=(.7+rnd()*1.0)*(1+.22*l);PUF.add(0,p.x+c*.16,p.y+.07,p.z+s*.16,{vx:c*v,vy:a?-.6-rnd()*.8:.06+rnd()*.30,vz:s*v,T:.42+rnd()*.40,s:.07,e:.34+.07*l+rnd()*.14,c:[.82,.84,.86],a:.34,d:3.4});}
 for(let i=0;i<4+3*l;i++)PUF.add(0,p.x+(rnd()-.5)*.14,p.y+.10+i*.045,p.z+(rnd()-.5)*.14,{vx:(rnd()-.5)*.3,vy:-.5-rnd()*.6,vz:(rnd()-.5)*.3,T:.30+rnd()*.25,s:.05,e:.22,c:[.9,.92,.95],a:.34,d:2.5});}
function gasMe(l,a){jumpGas(me.p,l,a,1);if(NET.mode!=='solo')act('jgas',l,a);}
