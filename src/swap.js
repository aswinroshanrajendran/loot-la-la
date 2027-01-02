// ================= THE BUILDING CHANGES EVERY NIGHT: rooms trade places, left and right change, the truck finds another way in =================
// only rooms with exactly the same size and height above the ground trade places. The famous places stay where they are
const SWAP={opera:[['costume room','bar'],['dressing room','archive'],['box five','office'],['props west','props east']],chateau:[['game room','dining room'],['royal bedroom','library'],['kitchen','wine cellar']],catacombs:[['workshop','guard room'],['skull room',"king's tomb"],['ossuary','plague room']],museum:[['sculpture court','egyptian rooms'],['emperor bedroom','painting store']],karaikudi:[['tv room','account room'],['old bedroom','sari room']]};
// mir: the whole building is turned around, sw: which pairs traded places, ent: 0 the front door, 1 and 2 the service corridor, dz: the hall is shorter
const LAY={mir:0,sw:[],ent:0,dz:0,cut:0};
const MXW=(GW-1)*C,MXMAT=new THREE.Matrix4().makeScale(-1,1,1).setPosition(MXW,0,0);
// the same number gives the same building on every laptop
function layOf(id,seed){const o={mir:0,sw:[],ent:0};if(!seed||globalThis.__plain)return o;const r=seeded(seed*613+id.length*97+19);r();r();o.mir=r()<.5?1:0;o.sw=(SWAP[id]||[]).map(()=>r()<.5?1:0);const k=r();o.ent=k<.36?0:k<.68?1:2;if(id==='museum'&&o.ent===1)o.ent=2;if(id===KM)o.ent=0;return globalThis.__lay?Object.assign(o,globalThis.__lay):o;}
// which way the players see it: 0 front, 1 left, 2 right
const layWay=o=>o.ent?(o.ent===1)!==!!o.mir?1:2:0;
// the host takes a building that is really different from the last nights here
const LAYH={};
function newSeed(id){const old=LAYH[id]||(LAYH[id]=[]);let best=1,bs=-1e9;for(let i=0;i<24;i++){const s=1+rnd()*9998|0,o=layOf(id,s),w=layWay(o),k=o.sw.map(v=>v^o.mir);let v=rnd()*.5;old.forEach((h,n)=>{const f=[1,.5,.25][n]||0;if(h.w===w)v-=2*f;if(h.m===o.mir)v-=.8*f;v-=k.filter((x,j)=>x===h.k[j]).length*.5*f;});if(v>bs){bs=v;best=s;}}const o=layOf(id,best);old.unshift({w:layWay(o),m:o.mir,k:o.sw.map(v=>v^o.mir)});old.length=min(old.length,3);return best;}
// ---------- the service corridor: the big hall has no front door tonight ----------
const SIDEX=()=>LAY.ent===1?[8,17,7,6]:[12,21,22,23];
function layHall(id){LAY.dz=0;if(!LAY.ent)return;const h=at(14,28);if(!h||h.y!==h.yb){LAY.ent=0;return;}LAY.dz=-1.6;const[a,b,d]=SIDEX(),l=LAY.ent===1,st=id==='catacombs'?'stone':'wood';for(let x=a;x<=b;x++)grid[28*GW+x]=grid[29*GW+x]=null;room(l?a:a+1,29,l?b-1:b,29,h.y,3,st,'service corridor');door(d,29,h.y,st);}
// ---------- take away what stands in a place ----------
const BXL=new THREE.Box3(),BXC=new THREE.Vector3();
function bxOf(o){BXL.setFromObject(o);return BXL.isEmpty()?null:BXL;}
function dropCup(c){WORLD.remove(c.d);CUPS.splice(CUPS.indexOf(c),1);}
// everything whose middle is inside. x and z in meters
function clearIn(x0,z0,x1,z1){const isIn=(x,z)=>x>x0&&x<x1&&z>z0&&z<z1;for(const o of[...deco.children]){const b=bxOf(o);if(!b){continue;}b.getCenter(BXC);if(isIn(BXC.x,BXC.z))deco.remove(o);}for(let i=solids.length;i--;){const s=solids[i];if(isIn((s.x0+s.x1)/2,(s.z0+s.z1)/2))solids.splice(i,1);}for(const c of[...CUPS])if(isIn(c.cx*C,c.cz*C))dropCup(c);for(const[L,f]of[[lamps,o=>[o.p.x,o.p.z]],[HIDES,o=>[o.p.x,o.p.z]],[SPOTS,o=>[o[0]*C,o[1]*C]],[BIGSPOTS,o=>[o[0]*C,o[1]*C]],[HIGH,o=>[o[0],o[2]]]])for(let i=L.length;i--;)if(isIn(...f(L[i])))L.splice(i,1);}
// a lane in front of a door must be free: take away the furniture that would block it
function clearLane(x0,z0,x1,z1,y){const hit=s=>s.x1>x0&&s.x0<x1&&s.z1>z0&&s.z0<z1&&s.top>y+.12&&s.top<y+9;const L=solids.filter(hit);if(!L.length)return 0;const W=L.map(s=>[(s.x0+s.x1)/2,(s.z0+s.z1)/2,s]);for(const[a,b,s]of W){for(const o of[...deco.children]){const q=bxOf(o);if(!q||q.max.y<y+.12||q.min.y>y+2.2)continue;q.getCenter(BXC);if(BXC.x>s.x0-.12&&BXC.x<s.x1+.12&&BXC.z>s.z0-.12&&BXC.z<s.z1+.12)deco.remove(o);}for(const c of[...CUPS])if(abs(c.cx*C-a)<.3&&abs(c.cz*C-b)<.3)dropCup(c);for(const[K,f]of[[HIDES,o=>[o.p.x,o.p.z]],[SPOTS,o=>[o[0]*C,o[1]*C]]])for(let i=K.length;i--;){const[u,v]=f(K[i]);if(u>s.x0-.75&&u<s.x1+.75&&v>s.z0-.75&&v<s.z1+.75)K.splice(i,1);}solids.splice(solids.indexOf(s),1);}LAY.cut+=L.length;return L.length;}
// ---------- turn things around, left becomes right ----------
function mirThing(o){if(o.matrixAutoUpdate)o.updateMatrix();o.matrix.premultiply(MXMAT);o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=true;}
// isIn says which places take part (x and z in meters)
function mirDeco(isIn){for(const o of deco.children){let x=o.position.x,z=o.position.z;const b=!o.matrixAutoUpdate||!x&&!z?bxOf(o):null;if(b){b.getCenter(BXC);x=BXC.x;z=BXC.z;}if(isIn(x,z))mirThing(o);}
 for(const s of solids)if(isIn((s.x0+s.x1)/2,(s.z0+s.z1)/2))[s.x0,s.x1]=[MXW-s.x1,MXW-s.x0];
 for(const l of lamps)if(isIn(l.p.x,l.p.z))l.p.x=MXW-l.p.x;for(const h of HIDES)if(isIn(h.p.x,h.p.z))h.p.x=MXW-h.p.x;for(const m of mirrors)if(isIn(m.x,m.z))m.x=MXW-m.x;
 for(const L of[SPOTS,BIGSPOTS])for(const s of L)if(isIn(s[0]*C,s[1]*C))s[0]=GW-1-s[0];for(const h of HIGH)if(isIn(h[0],h[2]))h[0]=MXW-h[0];
 for(const c of CUPS)if(isIn(c.cx*C,c.cz*C)){c.cx=GW-1-c.cx;c.p.x=MXW-c.p.x;c.in.x=MXW-c.in.x;c.d.position.x=MXW-c.d.position.x;c.d.rotation.y*=-1;}
 if(PHONE&&isIn(PHONE.x,PHONE.z))PHONE.x=MXW-PHONE.x;
 for(const l of LASERS)if(isIn((l.x0+l.x1)/2,(l.z0+l.z1)/2)){[l.x0,l.x1]=[MXW-l.x1,MXW-l.x0];l.g.position.x=MXW-l.g.position.x;l.g.rotation.y*=-1;}
 for(const e of EYES)if(isIn(e.p.x,e.p.z)){e.p.x=MXW-e.p.x;e.n.x*=-1;e.q.position.x=e.p.x;const a=e.q.rotation.y=-e.q.rotation.y;e.t.set(cos(a),0,-sin(a));}}
const layRoom=n=>ROOMS.find(r=>r.name===n);
function swapPair(a,b){const A=layRoom(a),B=layRoom(b);if(!A||!B||A.z0!==B.z0||A.z1!==B.z1||A.x0!==GW-1-B.x1||A.x1!==GW-1-B.x0||A.y!==B.y||A.yb!==B.yb)return false;const near=(R,x,z)=>x>(R.x0-.5)*C-.4&&x<(R.x1+.5)*C+.4&&z>(R.z0-.5)*C-.4&&z<(R.z1+.5)*C+.4;mirDeco((x,z)=>near(A,x,z)||near(B,x,z));
 for(let z=A.z0;z<=A.z1;z++)for(let x=A.x0;x<=A.x1;x++){const i=z*GW+x,j=z*GW+GW-1-x,g=grid[i];if(g===A&&grid[j]===B){grid[i]=B;grid[j]=A;}}[A.x0,A.x1,B.x0,B.x1]=[B.x0,B.x1,A.x0,A.x1];
 // the doors take the look of their room with them
 for(let i=0;i<DOORS.length;i++){const[x,z]=DOORS[i];if(x*2>=GW-1)continue;const p=at(x,z),q=at(GW-1-x,z);if(!p?.door||!q?.door||!DOORS.some(d=>d[0]===GW-1-x&&d[1]===z))continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>at(x+u,z+v)===B))[p.st,q.st]=[q.st,p.st];}return true;}
// the free lane inside every room, in front of each door
function layLanes(rooms){for(const[x,z]of[...DOORS,...LOCKS.map(l=>[l.x,l.z])])for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=at(x+u,z+v);if(!r||r.door||!rooms.has(r)||r.y!==r.yb)continue;const X=(x+u*.5)*C,Z=(z+v*.5)*C;clearLane(u?min(X,X+u*1.3):X-.62,v?min(Z,Z+v*1.3):Z-.62,u?max(X,X+u*1.3):X+.62,v?max(Z,Z+v*1.3):Z+.62,r.y);}}
// ---------- all of it, after the furniture and before the walls ----------
function layBuild(id){LAY.cut=0;LAY.big=null;const chg=new Set();
 if(LAY.ent){const[a,b,,i]=SIDEX(),l=LAY.ent===1;clearIn((a-.62)*C,27.46*C,(b+.62)*C,29.6*C);const lite=(x,z,nz)=>id==='catacombs'?lanternT(x*C,2.1,z*C+nz*.14,0xffb060,5):sconce(x*C,1.95,z*C+nz*.02,0,nz);
  for(const x of l?[9.6,13]:[16,19.4])lite(x,28.5,1);{const g=put(l?15.4:13.6,29.26);box(g,T.wood,0,.24,0,.62,.48,.44);box(g,T.trunk,.04,.62,.01,.46,.28,.38);solid(l?15.4:13.6,29.26,.62,.44,.76);}
  if(id!=='catacombs')for(const[x,n]of l?[[10,1],[14.5,2]]:[[14.5,2],[19,1]])painting(x*C,2.9,27.5*C-.02,0,-1,1.6,2.1,n);for(const x of l?[12.2,16.6]:[12.4,16.8])lite(x,27.5,-1);
  chg.add(at(i,29));}
 LAY.done=LAY.sw.map((v,i)=>v?swapPair(...SWAP[id][i]):false);if(LAY.sw.length)for(const p of SWAP[id].filter((_,i)=>LAY.done[i]))for(const n of p)chg.add(layRoom(n));if(LAY.ent)chg.add(at(SIDEX()[3],29));
 {const i=SIDEX()[3]*C;if(LAY.ent)clearLane(i-1.1,56.8,i+1.1,59,0);}layLanes(chg);
 if(LAY.mir)mirAll();
 // the sculpture in the middle of the glass hall: when the hall is shorter, the podium needs its place at the end of the night
 if(LAY.ent&&LAY.bigO?.length&&id==='museum'){const g=G(WORLD);for(const o of LAY.bigO)if(o.parent===deco)g.add(o);LAY.big=bake(g);}LAY.bigO=null;
 // the one way into the hall: nothing may be put there later
 LAY.keep=null;if(LAY.ent){const x=(LAY.ent===1)!==!!LAY.mir?7:22,d=DOORS.find(d=>d[0]===x&&d[1]>23&&d[1]<28);if(d)LAY.keep=[d[0],d[1]];}}
const keepOut=(x,z)=>!!LAY.keep&&(abs(x-LAY.keep[0])<5&&abs(z-LAY.keep[1])<2||x>11&&x<18&&z>22&&z<28);
function mirAll(){mirDeco(()=>true);for(let z=0;z<GH;z++)for(let x=0;x*2<GW-1;x++){const i=z*GW+x,j=z*GW+GW-1-x;[grid[i],grid[j]]=[grid[j],grid[i]];}for(const r of ROOMS){[r.x0,r.x1]=[GW-1-r.x1,GW-1-r.x0];if(r.sky)r.sky=[GW-1-r.sky[0],r.sky[1],r.sky[2]];}for(const d of DOORS)d[0]=GW-1-d[0];for(const l of LOCKS){l.x=GW-1-l.x;l.spots=l.spots.map(s=>[GW-1-s[0],s[1]]);}
 if(ACID.r){ACID.back=[MXW-ACID.back[0],ACID.back[1]];ACID.spots=ACID.spots.map(s=>[GW-1-s[0],s[1]]);for(const o of[ACID.pl,...ACID.st.map(s=>s.g)])if(o){o.position.x=MXW-o.position.x;chunkAt(cx(o.position.x),cx(o.position.z)).g.add(o);}}}
// a free place for the cart in the hall
function cartSpot(li=[]){for(const[x,z]of[[16.3,27.4],[16.3,26.2],[12.7,26.2],[14.5,26.4],[16.3,25],[12.7,25],[14.5,25.6],[19.4,26.2],[9.6,26.2],[19.4,25],[9.6,24.8]]){const r=at(round(x),round(z)),X=x*C,Z=z*C;if(!r||r.door||li.some(l=>hypot(l[0]-x,l[1]-z)<2)||at(round(x),round(z+.62))!==r||solids.some(s=>X>s.x0-.62&&X<s.x1+.62&&Z>s.z0-.95&&Z<s.z1+.95&&s.top>r.y+.1))continue;return[X,floorY(X,Z),Z];}const X=14.5*C,Z=26.2*C;return[X,floorY(X,Z),Z];}
