// ================= VERSION 20: KARAIKUDI, THE ABANDONED CHETTINAD HOUSE =================
// the parts of the house: one file with small shapes that carry their own colours, made with the same rules as the concept pictures
const KK=(()=>{const GEO={},MAT={};let p=null,ok=false;
const unpack=()=>{const o=globalThis.__KK.k,t=atob(o.d),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);const L=new Float32Array(256);for(let i=0;i<256;i++)L[i]=(i/255)**2.2;
 for(const n in o.h){const{b,m}=o.h[n];GEO[n]=m.map(([k,nv,nf,at0])=>{let q=at0;const al=x=>x+(4-x%4)%4,P=new Uint16Array(u.buffer,q,nv*3);q=al(q+nv*6);const N=new Int8Array(u.buffer,q,nv*3);q=al(q+nv*3);const K=new Uint8Array(u.buffer,q,nv*3);q=al(q+nv*3);const wide=nv>65535,F=wide?new Uint32Array(u.buffer,q,nf*3):new Uint16Array(u.buffer,q,nf*3);
  const p=new Float32Array(nv*3),nn=new Float32Array(nv*3),c=new Float32Array(nv*3);for(let i=0;i<nv*3;i++){p[i]=b[i%3]+b[3+i%3]*P[i]/65535;nn[i]=N[i]/127;c[i]=L[K[i]];}const g=new THREE.BufferGeometry(),A=(k,a,s)=>g.setAttribute(k,new THREE.BufferAttribute(a,s));A('position',p,3);A('normal',nn,3);A('color',c,3);A('uv',new Float32Array(nv*2),2);g.setIndex(new THREE.BufferAttribute(F.slice(),1));g.computeBoundingSphere();g.computeBoundingBox();return[k,g];});}
 globalThis.__KK.k=1;ok=true;};
const load=()=>p??=new Promise(done=>{const go=()=>{if(!ok)unpack();done(true);};if(ok||globalThis.__KK?.k)return go();const s=document.createElement('script');s.src='kk/kk.js';s.onload=()=>globalThis.__KK?.k?go():(p=null,done(false));s.onerror=()=>{p=null;s.remove();done(false);};document.head.append(s);});
const det=(k,r,o={})=>{const m=PBR.det(k,0xffffff,r,o);m.vertexColors=true;return m;};
const mat=k=>MAT[k]??=(()=>{switch(k){
 case'plaster':case'trim':case'inner':return det('lime',.9);
 case'teak':case'door':case'beamg':return det('wood',.55);case'teakp':return det('wood',.34);case'green':return det('wood',.6);
 case'stone':case'clay':case'tile':case'tile2':case'lotus':case'painted':return det('stone',.85);case'blackst':return det('stone',.3);case'bark':{const m=det('stone',.95,{n:1.6});return m;}
 case'iron':return det('metal',.6,{metal:.6});case'silver':return det('metal',.4,{metal:.8});case'brass':return det('metal',.34,{metal:.9,rust:.5});
 case'sofa':case'cloth':case'cane':case'straw':case'white2':{const m=det('cloth',.95);m.side=2;return m;}
 case'leaf':case'dead':case'petal':case'grass':{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.62,vertexColors:true,side:2});m.userData.det='plain';return m;}
 case'flame':return flameM;case'gglass':return new THREE.MeshStandardMaterial({color:0x0c6a58,emissive:0x0f9a80,emissiveIntensity:.5,roughness:.1});
 case'water':return new THREE.MeshStandardMaterial({color:0x04070a,roughness:.03,metalness:.4});
 default:return det('plain',.6);}})();
// puts the part n into the group g. fx: change the material
const put=(n,g,fx)=>{for(const[k,geo]of GEO[n]||[]){const m=new THREE.Mesh(geo,fx?.[k]||mat(k));m.castShadow=k!=='flame'&&k!=='stem';m.receiveShadow=true;g.add(m);}return g;};
return{load,put,mat,GEO,ok:()=>ok};})();
// ---------- the plan. 1 cell = 2 m. Below: the lorry and the gate, above: the garden with the well ----------
const KM='karaikudi',isK=()=>MAP===KM;let BIGV=[],KMARK={},KOL=[],KGR=[];
const openR=r=>{r.open=1;return r;};
MAPS[KM]={name:'Karaikudi',tier:2,note:'An empty Chettinad house in the Margazhi fog. Somebody still smokes in the rocking chair.',corr:[[7,8],[15,8]],sack:k=>k[1]<6,build(){
room(13,31,16,33,0,4.2,'street','truck');openR(room(13,29,16,29,-.9,5.5,'kyard','gate steps',0));
openR(room(2,24,27,28,-.9,5.5,'kyard','front garden'));openR(room(2,20,4,23,0,4.6,'kyard','left garden steps',-.9));openR(room(25,20,27,23,0,4.6,'kyard','right garden steps',-.9));
openR(room(2,6,4,19,0,4.6,'kyard','left garden'));openR(room(25,6,27,19,0,4.6,'kyard','right garden'));openR(room(2,1,27,5,0,4.6,'kyard','well garden'));
room(11,23,18,23,0,4.6,'kox','veranda');room(13,24,16,24,0,4.6,'kox','porch steps');openR(room(13,25,16,25,0,4.6,'kox','porch steps',-.9));
room(10,18,19,21,0,3.95,'khall','big hall');room(6,18,8,21,0,3.7,'klime','tv room');room(21,18,23,21,0,3.7,'klime','account room');room(14,17,15,17,0,3.3,'klime','arch steps');
openR(room(10,11,19,16,0,4.85,'kblue','corridor'));openR(room(12,12,17,15,-.16,5.01,'kox','open court'));
room(6,15,8,16,0,3.6,'klime','old bedroom');room(21,15,23,16,0,3.6,'klime','sari room');room(6,11,8,13,0,3.6,'kblue','lamp room');openR(room(21,11,23,13,0,4.3,'kblue','broken room'));
openR(room(24,12,24,12,0,3.35,'kyard','broken wall steps'));openR(room(20,12,20,12,0,3.35,'kblue','broken wall steps'));
room(6,7,16,9,0,3.9,'khall','pillar hall');room(21,7,23,9,0,3.6,'kox','kitchen');
door(14,30,0,'kyard');door(15,30,0,'kyard');door(14,22,0,'klime');door(15,22,0,'klime');door(9,20,0,'klime');door(20,20,0,'klime');door(7,17,0,'klime');door(22,17,0,'klime');door(9,16,0,'klime');door(20,16,0,'klime');door(7,14,0,'klime');door(22,14,0,'klime');
door(9,12,0,'kblue');door(7,10,0,'kblue');door(11,10,0,'khall');door(15,10,0,'khall');door(22,10,0,'kox');door(22,6,0,'kox');door(8,6,0,'khall');door(14,6,0,'khall');
room(18,7,19,9,0,3,'kox','secret iron room');lockAt(17,8,0,'khall','code',[[18.3,7],[18.6,8],[18.3,9]]);
room(7,30,10,31,-.9,3,'klime','secret gatekeeper room');lockAt(8,29,-.9,'kyard','key',[[7.2,31],[8.6,31],[9.8,31]]);
room(19,30,21,31,-.9,3,'kblue','secret lorry shed');lockAt(20,29,-.9,'kyard','lever',[[19.2,31],[20,31],[20.9,31]]);
room(23,30,27,30,-.9,3,'khall','secret treasury');lockAt(25,29,-.9,'kyard','gem',[[25,30.26],[23.5,30.26],[26.5,30.26]]);
},deco(){
const kp=(n,x,z,ry=0,dy=0,s=1)=>{const g=put(x,z,ry,dy);if(s!==1)g.scale.setScalar(s);return KK.put(n,g);},ab=(n,X,y,Z,ry=0,s=1)=>{const g=G(deco,X,y,Z);g.rotation.y=ry;if(s!==1)g.scale.setScalar(s);return KK.put(n,g);},mark=(k,X,y,Z,ry=0)=>{const o=G(deco,X,y,Z);o.rotation.y=ry;KMARK[k]=o;return o;},sol=(x0,z0,x1,z1,top)=>solids.push({x0,x1,z0,z1,top});
KMARK={};KOL=[];BIGV=[];const big=(n,...R)=>{const g=G(null);KK.put(n,g);g.position.set(29,0,0);BIGV.push({g,R});return g;};
// ---- the front of the house: it is one big thing, seen only from the front garden and the lorry
for(const n of['frontC','frontL','frontR'])big(n,[2,24,27,31],[11,23,18,25]);
for(const s of[-1,1]){sol(29+s*2.03-.4,48.2,29+s*2.03+.4,49,4.5);sol(29+s*3.83-.4,47.03,29+s*3.83+.4,47.83,4.5);
 // walled flower beds left and right of the steps
 const x0=s<0?21:33.1,x1=x0+3.9;sol(x0,47.02,x1,50.96,.46);{const g=G(deco,(x0+x1)/2,-.9,48.99),m=KK.mat('trim');for(const[a,b,w,d]of[[0,-1.85,3.9,.24],[0,1.85,3.9,.24],[-1.83,0,.24,3.9],[1.83,0,.24,3.9]]){box(g,PBR.det('lime',0x8f8a78,.9),a,.68,b,w,1.36,d);}box(g,PBR.det('stone',0x2b2116,1),0,.58,0,3.6,1.16,3.6);}
 ab('bush1',(x0+x1)/2+.6*s,.2,48.4,s);ab('bush0',(x0+x1)/2-.9*s,.2,49.8,2+s);ab('bush0',(x0+x1)/2+1.1*s,.2,50.2,4);for(const a of[-1,1])ab('rail',(x0+x1)/2+a*.98,0,46.86);}
for(const[x,z,k]of[[27.4,49.4,0],[30.6,49.4,0],[27.2,50.4,-.36],[30.8,50.4,-.36]]){ab('diya',x,k,z);}lamp(29,.7,49.6,0xff9a40,5);lamp(29,2.4,46,0xff8a36,6);
// ---- front garden
for(const[x,z,k,a]of[[8.2,55.2,0,.4],[47,55,1,2]]){ab('gtree'+k,x,-.9,z,a,.92);sol(x-.35,z-.35,x+.35,z+.35,3);}for(const[x,z,a]of[[17.5,53.6,.2],[42.4,52.6,-.25]]){ab('bench',x,-.9,z,a);sol(x-1.1,z-.45,x+1.1,z+.45,-.1);}
for(const[x,z,k,s,a]of[[11.6,49.9,1,1.15,0],[14.8,49.4,0,1,1],[19.2,50.6,0,1.1,2],[39.4,50.2,1,1,3],[46.8,49.6,0,1.2,4],[5.2,49.6,1,1.2,5],[53,50.4,1,1.1,1],[22.6,56.6,0,.9,2],[36.4,57,0,1,3],[12.4,57.2,1,1,4],[46.2,57.4,0,1.1,5]])ab('bush'+k,x,-.95,z,a,s);
// ---- the gardens left and right, and the garden with the well
for(const[x,z,k,s,a]of[[4.2,41.5,1,1.2,0],[8.6,36.4,0,1.2,1],[3.8,30,1,1.1,2],[8.8,22.8,1,1,3],[4,16.6,0,1.3,4],[54,41,1,1.2,0],[49.6,35,0,1.2,1],[54.2,30.6,1,1.15,2],[49.8,17.4,0,1.2,3],[54.2,15.2,1,1,4],[30.6,2.6,0,1.1,5],[17.4,3,1,1,1],[34.8,9.6,0,1,2],[48,9.4,0,1,3]])ab('bush'+k,x,-.03,z,a,s);
for(const[x,z,k,a]of[[7.6,26.6,1,1],[52.4,37.8,0,3]]){ab('gtree'+k,x,-.05,z,a,.9);sol(x-.35,z-.35,x+.35,z+.35,4);}
{const g=ab('well',21,0,6.4);solids.push({x0:19.75,x1:22.25,z0:5.15,z1:7.65,top:.95});mark('well',21,0,6.4);}{ab('banyan',42,0,5.4,1.2,.82);sol(41.1,4.5,42.9,6.3,4);}{ab('outhouse',50.4,0,4.4);sol(47.8,2.7,53,6.1,2.6);}
ab('saris',11.6,0,4.6,.06);for(const[i,x]of[[0,-1.72],[1,.18],[2,1.83]])mark('sari'+i,11.6+x*cos(.06),2.24-.03*(i%2),4.6-x*sin(.06),.06);HIDES.push({p:V(11.4,0,3.6),kind:'curtain'});
for(const[X,Z]of[[8.6,33.6],[49.4,24.2+4]])HIDES.push({p:V(X,0,Z),kind:'inside the hedge',face:0}),ab('bush1',X,-.05,Z,X,1.35),ab('bush1',X+.3,-.05,Z+.35,X+2,1.2);
{const X=33.4,Z=54.6;HIDES.push({p:V(X,-.9,Z),kind:'inside the hedge',face:0});ab('bush1',X,-.95,Z,1,1.35);ab('bush1',X+.35,-.95,Z-.3,3,1.2);}
// ivy climbs on the outside walls
for(const[X,Z,a,k,y]of[[9-.02,14.6,PI/2*3,2,0],[8.98,20.5,-PI/2,1,0],[8.98,31,-PI/2,2,0],[8.98,38.4,-PI/2,0,0],[49.02,16,PI/2,1,0],[49.02,28.6,PI/2,2,0],[49.02,34.4,PI/2,2,0],[49.02,41,PI/2,0,0],[12.6,10.98,PI,2,0],[20.4,10.98,PI,1,0],[32.4,10.98,PI,2,0],[38.6,10.98,PI,1,0],[47,10.98,PI,0,0],[3.02,12,PI/2,0,0],[3.02,34,PI/2,0,0],[54.98,22,-PI/2,0,0],[54.98,38,-PI/2,1,0],[24,1.02,0,0,0],[37,1.02,0,0,0],[8,57+1.98,PI,0,-.9],[48.6,58.98,PI,0,-.9],[36,58.98,PI,0,-.9]])ab('ivy'+k,X,y,Z,a);
// eaves of clay tiles over the outside walls
for(let z=13;z<45;z+=2.02)if(!(z>23&&z<25.4)){ab('eave',8.5,4.1,z,-PI/2);if(!(z>21.6&&z<26.6))ab('eave',49.5,4.1,z,PI/2);}for(let x=10;x<49;x+=2.02)ab('eave',x,4.1,10.5,PI);
for(const[X,Z,a]of[[8.96,41,-PI/2],[8.96,28,-PI/2],[49.04,39,PI/2],[49.04,31,PI/2]])ab(Z>35?'win':'win2',X,1.05,Z,a);for(const X of[17,25,31.6,41])ab(X%2>.5?'win':'win2',X,1.05,10.96,PI);
// ---- the big hall: black pillars, blue sofas, the old lamp from Belgium
for(const x of[12,17])for(const z of[18.5,20.5]){kp('pblack',x+.5,z);solid(x+.5,z,.62,.62,3.9);}hang(14.5,19.5,3.25,.42);for(let z=35.5;z<43;z+=1.05)ab('beamx',29,3.95,z).scale.set(9.98,1,1);for(const X of[25,34.9])ab('beamt',X,3.8,39,PI/2).scale.set(3.98,1,1);
for(const[x,z,a,n]of[[9.95,18.85,PI/2,'sofa2'],[19.05,18.85,-PI/2,'sofa2'],[19,20.95,-PI/2-.2,'sofa'],[11.4,17.85,.08,'sofa']]){kp(n,x,z,a);solid(x,z,abs(sin(a))>.7?.9:n==='sofa'?1.1:1.9,abs(sin(a))>.7?(n==='sofa'?1.1:1.9):.9,.6);}for(const[x,z,a]of[[10.75,18.95,.1],[18.3,18.8,-.1]]){kp('ctable',x,z,a);solid(x,z,.72,1.02,.46);}
for(const[X,Z,a]of[[21,35.03,0],[36.4,35.03,0],[19.03,37.2,PI/2],[38.97,36.8,-PI/2],[23,42.97,PI],[35.6,42.97,PI]])ab('photo',X,1.55,Z,a);for(const[x,z]of[[12.95,21.35],[16.05,21.35]]){kp('oil',x,z);const p=V(x*C,1.2,z*C);lamp(p.x,p.y,p.z,0xff9a40,6);solid(x,z,.24,.24,.9);}
wardrobe(10.9,21.25,PI);cupboard(18,17.75);cupboard(12.6,17.75);cupboard(17.1,21.28,PI);
// ---- the TV room and the room where they counted the money
{const X=11.55,Z=38.2;ab('tv',X,0,Z,PI/2);sol(X-.35,Z-.65,X+.35,Z+.65,1.2);mark('tv',X,.58,Z,PI/2);lamp(X+1.3,1.0,Z,0x9fc4ff,5);mark('rocker',13,0,39,-PI/2-.3);sol(12.75,38.75,13.25,39.25,.5);ab('bed',15.9,0,42.3,PI/2);sol(14.95,41.75,16.95,42.85,.55);ab('chair',11.6,0,35.75,.7);sol(11.3,35.45,11.9,36.05,.5);cupboard(8.2,17.75);ab('calend',12.9,1.3,42.97,PI);wardrobe(5.76,20.8,PI/2);ab('fan',14,3.7,39,0);ab('fanb',14,2.84,39,.4);ab('photo',16.97,1.5,37.6,-PI/2);}
{table(23.2,19.5,1,2.2);ab('chair',45.2,0,39,PI/2+.2);for(const[x,z,a]of[[20.8,17.88,PI/2],[20.8,18.5,PI/2]]){kp('trunkb',x,z,a);solid(x,z,a>1?.7:1.2,a>1?1.2:.7,.62);}ab('trunkb',41.6,.62,35.9,PI/2+.05);cupboard(21.8,21.28,PI);PHONE=V(23.2*C,.78,19.6*C);const g=G(deco,PHONE.x,PHONE.y,PHONE.z);box(g,toon(0x141014,.2),0,.06,0,.26,.1,.2);tube(g,toon(0x141014,.2),[[-.17,.14,0],[-.1,.2,0],[.1,.2,0],[.17,.14,0]],[.045,.025,.025,.045],10,8);lamp(44,2.6,39,0xffb060,5);ab('fan',44,3.7,39);ab('fanb',44,2.84,39,1.4);ab('photo',46.97,1.5,41,-PI/2);}
// ---- old bedroom, sari room
ab('bed',12.1,0,30.3);sol(11.5,29.3,12.7,31.3,.55);wardrobe(8.26,14.9,-PI/2);ab('calend',14.6,1.3,29.03);lamp(14,2.4,31,0xffa050,4);
for(const[x,z,a]of[[20.78,14.95,PI/2],[23.24,16.1,PI/2]]){kp('trunkb',x,z,a);solid(x,z,a>1?.7:1.2,a>1?1.2:.7,.62);}for(const[X,k,z]of[[43.6,0,30.4],[45,1,30.4],[44.4,2,31.3]])ab('sari'+k,X,2.25,z,.05*k);ab('beamt',44.3,2.32,30.4).scale.set(2.65,.3,.3);ab('beamt',44.3,2.32,31.3).scale.set(2.65,.3,.3);HIDES.push({p:V(45.9,0,30.9),kind:'curtain'});lamp(43,2.4,31,0xffa050,4);
// ---- lamp room: a stone step with many oil lamps
{box(put(6.1,12),T.stone,0,.22,0,.7,.44,3.4);solid(6.1,12,.7,3.4,.44);for(let i=0;i<3;i++)ab('oil',12.2,.44,22.8+i*1.2,-PI/2);for(let i=0;i<6;i++)ab('diya',12.45,.44,22.5+i*.6);lamp(13,1.3,24,0xff9a40,9);cupboard(8.05,10.75);ab('jar',16.5,0,26.4);ab('jar',16,0,26.6,1,.8);}
// ---- the corridor around the open court
big('roof',[10,11,19,16],[14,17,15,17],[21,11,24,13]);for(const X of[22.88,35.12])for(const Z of[22.88,25.62,28.38,31.12])if(!(X>30&&Z>24&&Z<27)){ab('pcourt',X,0,Z);sol(X-.23,Z-.23,X+.23,Z+.23,2.7);}for(const X of[26.9,31.1])for(const Z of[22.88,31.12]){ab('pcourt',X,0,Z);sol(X-.23,Z-.23,X+.23,Z+.23,2.7);}
{const m=PBR.det('stone',0x5d5747,.9);for(const[X,Z,w,d]of[[29,22.94,12.3,.32],[29,31.06,12.3,.32],[22.94,27,.32,8],[35.06,27,.32,8]])box(G(deco,X,0,Z),m,0,-.09,0,w,.2,d);}
ab('swing',21,0,29.4,PI/2);sol(20.6,28.3,21.4,30.5,.55);for(const[X,Z]of[[21,24.6],[37,30.4],[29,21.9]]){ab('lampg',X,3.55,Z);lamp(X,2.2,Z,0x35c9a0,3.5);}
for(const[X,Z,s]of[[19.6,22,1],[20.2,21.7,.8],[38.3,31.9,1.1]])ab('jar',X,0,Z,X,s);ab('grind',38,0,29.6);sol(37.6,29.2,38.4,30,.45);ab('oil',22.3,0,31.7,0);lamp(22.3,1.3,31.7,0xff9a40,5);
for(const[X,Z,a,k]of[[19.02,30.4,PI/2,1],[19.02,24.4,PI/2,0],[38.98,29,-PI/2,1],[33.6,21.02,0,0],[24.4,32.98,PI,0]])ab('ivy'+k,X,0,Z,a);for(let i=0;i<4;i++){ab('hang'+(i%2),24.4+i*2.6,2.75,22.5);ab('hang'+((i+1)%2),24.4+i*2.6,2.75,31.45);ab('hang'+(i%2),22.45,2.75,24.4+i*1.9,PI/2);if(i>1)ab('hang'+(i%2),35.55,2.75,24.4+i*1.9,PI/2);}
// the tree that fell in, with the stones of the wall
big('fallen',[10,11,19,16],[20,11,27,16],[25,8,27,20]);big('rubble',[10,11,19,16],[20,11,27,14]);sol(34,23,36.6,24.7,3.2);sol(30.6,22.2,34,24.4,1.5);sol(52.3,22.4,55,25.6,1.6);sol(45.6,24.8,46.9,25.9,.4);ab('bush0',42.2,0,22.4,1,.9);ab('bush1',34.2,-.16,29.6,2,.8);ab('bush0',24.4,-.16,24.4,3,.8);
lamp(29,4.5,27,0x6f96e8,9);
// ---- the long pillar hall
for(let x=13;x<33;x+=4){ab('pteak',x,0,15.0);sol(x-.4,14.6,x+.4,15.4,3.7);ab('ppaint',x,0,17.0);sol(x-.22,16.78,x+.22,17.22,3.7);}for(const Z of[15,17])ab('beamt',22,3.9,Z).scale.set(10.98,1.1,1.1);for(let x=11.6;x<33;x+=1.2)ab('beamt',x,3.93,16,PI/2).scale.set(2.98,.5,.6);
for(const[x,z]of[[6.2,8.9],[16.2,7.1]]){kp('oil',x,z);lamp(x*C,1.3,z*C,0xff9a40,6);}{const m=fab('twill',0x6a2a1a,1,9,.95);for(const X of[16,24])box(G(deco,X,.012,18.3),m,0,0,0,5.4,.012,.62);}for(const[X,a]of[[19,PI],[27.4,PI]])ab('photo',X,1.5,18.97,a);for(const[X,Z,a,k]of[[11.02,16,PI/2,1],[29,13.02,0,0]])ab('ivy'+k,X,0,Z,a);wardrobe(16.1,9.2,PI);trunk(6.3,7.1);cupboard(12.6,9.28,PI);cupboard(9.4,6.74);
// ---- kitchen
ab('stove',42.2,0,13.5);sol(41.4,13.1,43,13.9,.5);for(const[X,Z,y,s]of[[41.8,13.5,.52,1],[42.6,13.5,.52,1.1],[46.4,13.5,0,1.5],[46.2,14.2,0,1.2]])ab('kudam',X,y,Z,X,s);for(const[X,Z,s]of[[46.4,15.6,1.2],[46.3,16.5,1]])ab('jar',X,0,Z,X,s);ab('grind',41.7,0,17.8);sol(41.3,17.4,42.1,18.2,.45);table(22.6,8.4,1.5,.7);cupboard(23.28,8.9,-PI/2);cupboard(21.2,6.74);lamp(43.6,2.3,16,0xffa050,4.5);
// ---- secret rooms
for(const[X,Z,a]of[[38.4,13.6,0],[15.2,62.4,.1],[19.8,62.2,-.2],[42.2,62.3,.1]]){ab('trunkb',X,X<20||X>40?-.9:0,Z,a);}ab('pickle',14,-.9,62.4);ab('pickle',14.5,-.9,62.5);
// ---- kolams: she cannot step on them. The one in the lamp room never gets wet
for(const[X,Z,R,dry]of[[29,53.6,1.75,0],[25.4,28.6,1.5,0],[17,8.4,1.35,0],[6,24.4,1.3,0],[15.2,23.4,1.15,1]]){mark('kol'+KOL.length,X,0,Z);KOL.push({x:X,z:Z,r:R,dry,a:1});for(let i=0;i<8;i++){const a=i*PI/4+.39,x=X+cos(a)*R*.95,z=Z+sin(a)*R*.95;ab('pump',x,floorY(x,z)+.005,z,a*3,.8);}ab('pump',X,floorY(X,Z)+.005,Z,0,1.3);}
SPOTS.push([10.75,18.95,.5],[18.3,18.8,.5],[23.2,19,.8],[22.6,8.4,.8],[6.1,12.7,.46],[20.8,18.75,.64],[10.5,14.8,.57]);
BIGSPOTS.push([14.5,18.2],[11.6,20.6],[16.4,18.2],[14.4,20.6],[13.6,19.4],[7.8,18.6],[7.6,20.6],[21.6,20.6],[23,19.6],[7.4,15.2],[22.8,15.2],[7.6,11.6],[7.8,12.6],[10.3,13.4],[18.6,16],[19,14.6],[11.6,16],[13,13.4],[16.4,14.8],[21.6,13],[7,8],[10,8],[12,8],[14,8],[13,7],[22,7.6],[23,7.2],[5,3],[8,4.4],[13.6,3.4],[17,3],[24.6,4.4],[3,12],[3.2,17],[26,16],[26,9.4],[5,26.6],[9.6,27],[21,27],[25.6,26],[18.4,26.6],[12,23],[17.4,23]);
for(const[x,z,a,b,h]of[[9.52,19,1,0,2.6],[19.48,18.6,-1,0,2.6],[10,17.52,0,1,2.6],[12.4,6.52,0,1,2.6],[8.6,9.48,0,-1,2.6]])shelf(x,z,a,b,h);
}};
// ================= what the house needs after it is built =================
const PENDK=[];{const o=KK.put;KK.put=(n,g,fx)=>{if(!KK.ok())PENDK.push([n,g,fx]);return o(n,g,fx);};}
const mirR=([a,b,c,d])=>LAY.mir?[GW-1-c,b,GW-1-a,d]:[a,b,c,d];
let KDYN=null,KTEX={};
const kTex=(n,o={})=>KTEX[n]??=(()=>{const t=new THREE.TextureLoader().load(globalThis.__TX?.[n]||'tx/'+n);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;Object.assign(t,o);return t;})();
function kAfter(){KGR=[];moonOn();if(!isK()){PENDK.length=0;BIGV=[];KOL=[];KDYN=null;return;}const key=MKEY,M=new THREE.Matrix4();
 for(const b of BIGV){b.g.updateMatrix();if(LAY.mir)b.g.matrix.premultiply(MXMAT);b.g.matrixAutoUpdate=false;b.R=b.R.map(mirR);b.g.visible=false;WORLD.add(b.g);}
 for(const k in KMARK)KMARK[k].updateWorldMatrix(true,false);const at0=k=>KMARK[k].matrixWorld,pos=k=>V(0,0,0).setFromMatrixPosition(at0(k));
 const D=KDYN={tv:null,rock:null,sari:[],kol:[],well:pos('well'),rk:0};
 const hang1=(k,n)=>{const g=G(WORLD);g.matrixAutoUpdate=false;g.matrix.copy(at0(k));const q=G(g);KK.put(n,q);g.userData.p=pos(k);return[g,q];};
 {const[g,q]=hang1('tv','tvs');q.clear();{const e=new THREE.PlaneGeometry(.55,.375,14,10),a=e.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)/.275,v=a.getY(i)/.1875;a.setXYZ(i,a.getX(i)*(1-.03*v*v),a.getY(i)*(1-.03*u*u),.030*(1-u*u)*(1-v*v*.6));}e.computeVertexNormals();const m=new THREE.Mesh(e,KK.mat('black'));m.position.set(0,.30,.014);q.add(m);}D.tv={g,p:g.userData.p,on:0,t:0,q};}
 {const[g,q]=hang1('rocker','rocker');D.rock={g,q,p:g.userData.p,a:0,amp:0};}
 for(let i=0;i<3;i++){const[g,q]=hang1('sari'+i,'sari'+i);D.sari.push({g,q,p:g.userData.p,ph:i*1.7});}
 KOL.forEach((k,i)=>{const p=pos('kol'+i);k.x=p.x;k.z=p.z;k.a=1;const m=new THREE.Mesh(D.kg??=new THREE.PlaneGeometry(2,2).rotateX(-PI/2),new THREE.MeshStandardMaterial({map:kTex('kolam.webp'),color:0xffffff,roughness:.95,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:0xcfd6e8,emissiveMap:kTex('kolam.webp'),emissiveIntensity:.05}));m.position.set(p.x,floorY(p.x,p.z)+.018,p.z);m.scale.set(k.r,1,k.r);m.receiveShadow=true;m.renderOrder=1;chunkAt(cx(p.x),cx(p.z)).g.add(m);D.kol.push(m);});
 kGrass();
 if(!KK.ok()){const L=PENDK.map(([n,g,fx])=>{let p=g;while(p.parent)p=p.parent;p.updateMatrixWorld(true);return[n,g,fx,g.matrixWorld.clone(),!!g.parent&&(()=>{let q=g;while(q&&q!==WORLD)q=q.parent;return!!q;})()];});KK.load().then(ok=>{if(!ok||MKEY!==key)return;for(const[n,g,fx,m,live]of L){if(live){KK.put(n,g,fx);continue;}const h=new THREE.Group();h.matrixAutoUpdate=false;h.matrix.copy(m);h.matrixWorldNeedsUpdate=true;KK.put(n,h,fx);M.copy(m);chunkAt(cx(m.elements[12]),cx(m.elements[14])).g.add(h);}VIS.key='';});}
 PENDK.length=0;}
// ---------- grass: thousands of small tufts, high near the walls ----------
const kgG=(()=>{const P=[],N=[],K=[],I=[];let q=5;const R=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<9;i++){const a=R()*6.283,b=.15+R()*.6,h=.16+R()*.24,w=.008,ox=(R()-.5)*.16,oz=(R()-.5)*.16,c=cos(a),s=sin(a),v=P.length/3,t=R();for(const[k,e]of[[0,1],[.5,.75],[1,0]])for(const d of e?[-1,1]:[0]){P.push(ox+c*b*k*k*h-s*w*e*d,h*k*(1-.2*b),oz+s*b*k*k*h+c*w*e*d);N.push(-c*.35,.9,-s*.35);const l=(.32+.68*k)*(.75+.4*t);K.push(l*(1+.35*t*k),l,l*(.75-.2*t));}I.push(v,v+1,v+3,v,v+3,v+2,v+2,v+3,v+4);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);return g;})();
const kgM=(()=>{const m=new THREE.MeshStandardMaterial({color:0x62772c,roughness:.85,vertexColors:true,side:2}),U=m.userData.u={uT:{value:0},uW:{value:1}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT,uW;').replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\n{vec2 p=instanceMatrix[3].xz;float w=sin(uT*1.7+p.x*.55+p.y*.35)+.5*sin(uT*3.9+p.x*1.7);transformed.xz+=vec2(.10,.05)*w*uW*position.y;}\n#endif');};return m;})();
function kGrass(){const r=seeded(SEED*17+91),by=new Map(),o=new THREE.Object3D(),low=QUAL_LOW()?.45:1,col=new THREE.Color();for(let z=0;z<GH;z++)for(let x=0;x<GW;x++){const c=at(x,z);if(!c?.open)continue;const yard=c.st==='kyard',court=c.name==='open court',brk=c.name==='broken room',edge=!at(x-1,z)||!at(x+1,z)||!at(x,z-1)||!at(x,z+1),n=(yard?(/gate/.test(c.name)?3:edge?26:15):court?15:brk?16:edge?4:1.2)*low;const dens=.55+.9*(sin(x*1.3+z*.7)*sin(z*1.1-x*.4)*.5+.5);for(let i=0;i<n*dens;i++){const X=(x-.5+r())*C,Z=(z-.5+r())*C;if(solids.some(s=>X>s.x0&&X<s.x1&&Z>s.z0&&Z<s.z1&&s.top>c.y-1)||KOL.some(k=>hypot(k.x-X,k.z-Z)<k.r))continue;const k=floor(x/6)+floor(z/6)*9;let b=by.get(k);if(!b)by.set(k,b={x,z,m:[],c:[]});const wall=edge?1.35:1;o.position.set(X,floorY(X,Z)-.01,Z);o.rotation.set(0,r()*6.283,0);const h=(yard?.75+r()*1.15:court||brk?.7+r()*.9:.45+r()*.55)*wall;o.scale.set(.8+h*.5,h,.8+h*.5);o.updateMatrix();b.m.push(o.matrix.clone());const v=.65+r()*.6,d=r()<.16;b.c.push(d?[1.7*v,1.25*v,.75*v]:[v,v,v]);}}
 for(const b of by.values()){const m=new THREE.InstancedMesh(kgG,kgM,b.m.length);b.m.forEach((q,i)=>{m.setMatrixAt(i,q);m.setColorAt(i,col.setRGB(...b.c[i]));});m.receiveShadow=true;m.castShadow=false;m.computeBoundingSphere();chunkAt(b.x,b.z).g.add(m);KGR.push(m);}}
// seen from here? the big parts have their own places
function kLook(v){for(const b of BIGV){let on=false;for(const[x0,z0,x1,z1]of b.R){for(let z=z0;z<=z1&&!on;z++)for(let x=x0;x<=x1;x++)if(v[z*GW+x]){on=true;break;}if(on)break;}b.g.visible=on;}if(isK()){KOPEN=false;for(let i=0;i<v.length;i++)if(v[i]&&grid[i]?.open){KOPEN=true;break;}}}
let KOPEN=false;
// how high is the wall of an open place? The garden wall is low, the house is high
function wallTop(r,x,z,a,b,top){if(!r.open||r.st!=='kyard')return top;const X=x+a,Z=z+b;if(X<2||X>27||Z<1||Z>28)return max(floorY(x*C,z*C),r.yb,r.y)+(/gate/.test(r.name)?3:2.35);return top;}
