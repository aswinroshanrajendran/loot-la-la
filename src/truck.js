// ================= VERSION 10: a real truck, the shelf, the shop inside, gadgets in your hands, the bat =================
const EYE=1.72,TALL=1.9;
// all seven thieves are 1.90 m now, each with his own shape: [taller, wider]
const SIZE=[1.44,1.51,1.57,1.41,1.44,1.82,1.57].map(h=>[TALL/h,1+(TALL/h-1)*.62]);SIZE.push([1,1]);
const MAXBAG=3;let RACK=[];const PICKS=new Map();
// the truck stands in the loading bay: the bay behind it is closed on every map
function truckBay(){const t=at(14,32);t.z1=34;for(let z=34;z<=35;z++)for(let x=12;x<=17;x++)grid[z*GW+x]=z===34&&x>12&&x<17?t:null;}
const RZ=64.02,RW=.672,RY=[1.6,1.03,.46];
function truckBuild(){const gr=(x,y,z)=>G(deco,x,y,z),sol=(x0,x1,z0,z1,top)=>solids.push({x0,x1,z0,z1,top});
 const red=toon(0x7a1119,.45),wall=toon(0x5d564c,.8),rib=toon(0x46413a,.7),rub=toon(0x101011,.95),chr=metal(0xc4c4c8,.25),fl=fab('hair',0x4a3420,3,3,.85);
 // the body: floor, walls, ceiling, ribs
 {const g=gr(29,0,66.1);box(g,fl,0,.012,0,5.9,.024,5.4);for(const s of[-1,1]){box(g,wall,s*2.98,1.55,0,.1,3.1,5.5);for(let i=0;i<7;i++)box(g,rib,s*2.9,1.55,-2.5+i*.83,.07,3.1,.07);box(g,toon(0x8a6a3a,.8),s*2.9,.9,0,.05,.14,5.4);}box(g,wall,0,3.12,0,6.1,.08,5.5);for(let i=0;i<5;i++)box(g,rib,0,3.05,-2.2+i*1.1,5.9,.07,.07);}
 {const g=gr(29,0,68.8);box(g,wall,0,1.55,0,6.1,3.1,.1);box(g,rib,0,.95,-.07,5.8,.1,.06);
  // the window of the driver, his bell and his sign
  box(g,black,0,1.72,-.06,1.5,.8,.05);box(g,glow(0xc8843c,.3),0,1.72,-.09,1.36,.66,.02);ball(g,black,-.12,1.62,-.1,.2,.25,.02);ball(g,black,-.12,1.86,-.1,.24,.09,.02);for(const y of[1.28,2.16])box(g,gold,0,y,-.1,1.62,.06,.08);for(const s of[-1,1])box(g,gold,s*.79,1.72,-.1,.06,.94,.08);box(g,T.wood,0,1.12,-.24,1.7,.07,.42);cyl(g,gold,.52,1.17,-.26,.1,.05);ball(g,gold,.52,1.22,-.26,.085,.07,.085);ball(g,gold,.52,1.31,-.26,.018);
  signT(g,0,2.5,-.09,1.9,.36,'DRIVER','#ffcf7a','#22100c',PI);}
 // the end that you walk in: rubber frame, open doors, lights, number plate
 {const g=gr(29,0,63.35);for(const s of[-1,1]){box(g,rub,s*2.85,1.65,0,2.1,3.3,.16);box(g,red,s*2.05,1.6,-.04,.36,3.05,.18);ball(g,glow(0xff2a20,2.2),s*2.05,.55,-.13,.09,.13,.04);ball(g,glow(0xffa030,1.6),s*2.05,.85,-.13,.09,.07,.04);}box(g,rub,0,3.62,0,8,1.1,.16);box(g,red,0,3.2,-.03,4.5,.3,.24);for(let i=0;i<5;i++)ball(g,glow(0xffb040,1.8),-1.5+i*.75,3.24,-.17,.06,.045,.03);signT(g,0,3.68,-.1,3.4,.5,'LOOT LA LA','#ffd36a','#5a0d14',PI);box(g,chr,0,.03,-.12,3.7,.05,.34);}
 for(const s of[-1,1]){const g=gr(29+s*1.86,0,62.5);box(g,red,0,1.6,0,.07,3,1.62);box(g,wall,-s*.045,1.6,0,.03,2.86,1.5);for(const y of[.6,2.5])box(g,chr,-s*.07,y,0,.04,.06,1.5);cyl(g,chr,-s*.09,1.55,-.5,.022,2.7);}
 sol(25,27.12,63.27,63.45,3.2);sol(30.88,33,63.27,63.45,3.2);sol(27.08,27.2,61.7,63.3,3.1);sol(30.8,30.92,61.7,63.3,3.1);sol(25,26.1,63.3,69.2,3.2);sol(31.9,33,63.3,69.2,3.2);sol(25,33,68.72,69.2,3.2);sol(28.1,29.9,68.32,68.75,1.15);
 // the shelf for the gadgets, on the left when you come in from the back
 {const g=gr(26.34,0,RZ+RW*2.5);for(let i=0;i<=5;i++)box(g,T.dark,0,1.12,-RW*2.5+i*RW,.46,2.24,.05);for(const y of[...RY,2.24])box(g,T.wood,0,y-.03,0,.52,.05,RW*5+.06);box(g,T.dark,-.22,1.12,0,.03,2.24,RW*5);box(g,T.dark,0,.2,0,.5,.4,RW*5);signT(g,.27,2.42,0,2.2,.3,'TAKE 3 GADGETS','#bfffc8','#10231a',PI/2);sol(26.08,26.62,RZ,RZ+RW*5,2.26);}
 // the shop, on the right
 {const g=gr(31.45,0,65.75);box(g,T.wood,0,.5,0,.62,1,2.5);box(g,T.dark,-.02,1.03,0,.72,.06,2.6);for(let i=0;i<5;i++)box(g,toon(i%2?0xe8dcc0:0xb01c28,.8),-.32,.52,-1+i*.5,.03,.9,.46);for(let i=0;i<9;i++){const a=box(g,toon(i%2?0xe8dcc0:0xb01c28,.8),-.25,2.36,-1.2+i*.3,.75,.05,.3);a.rotation.z=.32;}box(g,T.wood,.32,1.75,0,.05,1.1,2.4);for(const y of[1.45,1.95]){box(g,T.dark,.2,y,0,.26,.04,2.3);for(let i=0;i<8;i++)[()=>cyl(g,toon(0x2f7a4a,.2),.2,y+.14,-1+i*.28,.05,.24),()=>box(g,toon(0xc8962a,.5),.2,y+.1,-1+i*.28,.14,.17,.16),()=>ball(g,toon(0x3a5fb0,.3),.2,y+.1,-1+i*.28,.085),()=>cyl(g,toon(0xb8322a,.5),.2,y+.09,-1+i*.28,.07,.15)][(i+(y>1.6?1:0))%4]();}
  // an old till, and the scales
  box(g,toon(0x7a5a26,.6),-.08,1.2,.75,.34,.26,.36);const t=box(g,toon(0x7a5a26,.6),.02,1.4,.75,.1,.22,.34);t.rotation.z=-.3;for(let i=0;i<9;i++)ball(g,toon(0xf4ecd8,.4),-.19+(i%3)*.06,1.34,.65+(i/3|0)*.1,.022);ball(g,gold,-.1,1.1,-.7,.1,.05,.1);cyl(g,gold,-.1,1.24,-.7,.015,.26);box(g,gold,-.1,1.36,-.7,.03,.02,.5);
  signT(g,-.4,2.72,0,1.7,.34,'SHOP','#ff9ad0','#26091a',-PI/2);sol(31.08,31.92,64.45,67.05,1.06);}
 // the floor: put the loot here
 {const m=srgb(tex((c,s)=>{c.fillStyle='#2c2f28';c.fillRect(0,0,s,s);c.strokeStyle='#ffc33a';c.lineWidth=20;c.setLineDash([46,26]);c.strokeRect(14,14,s-28,s-28);c.fillStyle='#b8ffc8';c.font='800 74px sans-serif';c.textAlign='center';c.fillText('LOOT HERE',s/2,s/2+24);},512)),p=add(deco,new THREE.PlaneGeometry(2.9,2.9),new THREE.MeshStandardMaterial({map:m,emissive:0x2aff6a,emissiveIntensity:.07,roughness:.75}),29,.03,65.6);p.rotation.x=-PI/2;p.rotation.z=PI;p.castShadow=false;}
 // two old wardrobes to disappear in, and boxes
 wardrobe(31.2/C,67.95/C,PI);trunk(26.95/C,68.2/C,0);
 {const g=gr(27.9,0,62.2);for(const[x,y,w]of[[-2.2,.3,.6],[-2.3,.82,.44]])box(g,fab('leather',0x8a6236,1,1,.9),x,y,0,w,w,w);}
 for(const z of[64.7,67.4]){const g=gr(29,2.98,z);box(g,toon(0xd8d0c0,.4),0,0,0,1.3,.05,.2);box(g,glow(0xffe6b8,1.5),0,-.03,0,1.2,.02,.13);lamp(29,2.55,z,0xffdcA8,11);}lamp(29,2.9,62,0xff8a5a,4);}
// a flat sign with letters
const SIGN={};function signT(g,x,y,z,w,h,t,col,bg,ry=0){const m=SIGN[t+col]??=(()=>{const cv=document.createElement('canvas');cv.width=512;cv.height=round(512*h/w);const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,cv.height);c.strokeStyle=col;c.lineWidth=6;c.strokeRect(6,6,500,cv.height-12);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='400 '+round(cv.height*.62)+'px Limelight,Rubik,serif';c.fillText(t,256,cv.height*.54,460);return new THREE.MeshBasicMaterial({map:srgb(new THREE.CanvasTexture(cv)),color:0xd0c8b8});})();const p=add(g,new THREE.PlaneGeometry(w,h),m,x,y,z);p.rotation.y=ry;p.castShadow=false;return p;}
// ---------- how every gadget looks on the shelf, on the floor and in a hand ----------
const GADM={};function gadModel(k){return(GADM[k]??=(()=>{const g=G(null);if(k==='flash'){box(g,toon(0x222226,.3),0,.17,0,.32,.2,.16);cyl(g,metal(0x9a9a9e,.3),0,.16,.12,.07,.12).rotation.x=PI/2;const r=cone(g,metal(0xe6e6ea,.12),.2,.38,.02,.13,.12);r.rotation.x=-PI/2;ball(g,glow(0xfff6e0,1.4),.2,.38,.08,.05);cyl(g,black,.2,.27,0,.02,.12);}
 else if(k==='salt'){const q=G(g,0,.14,0);q.rotation.z=.12;const a=cyl(q,T.wood,-.2,0,0,.045,.32);a.rotation.z=PI/2+.2;const b=cyl(q,metal(0x8a8a90,.3),.14,.05,0,.04,.46);b.rotation.z=PI/2;cone(q,gold,.4,.05,0,.08,.12).rotation.z=PI/2;cyl(q,toon(0xf4f4ff,.6),.02,.17,0,.065,.16);cyl(q,toon(0xc02a2a,.5),.02,.26,0,.068,.03);}
 else if(k==='lamp'){cyl(g,gold,0,.05,0,.15,.08);const r=cyl(g,new THREE.MeshStandardMaterial({color:0xffe0a0,emissive:0xffa040,emissiveIntensity:.8,transparent:true,opacity:.75,roughness:.2}),0,.22,0,.1,.26);r.castShadow=false;ball(g,flameM,0,.2,0,.04,.09);cyl(g,gold,0,.38,0,.11,.05);tube(g,gold,[[-.12,.36,0],[0,.55,0],[.12,.36,0]],[.012,.012,.012],10,6);}
 else if(k==='kit'){box(g,toon(0xd13030,.5),0,.16,0,.46,.3,.2);for(const[w,h]of[[.08,.2],[.2,.08]])box(g,toon(0xffffff,.6),0,.16,.105,w,h,.01);tube(g,toon(0x2a2a2a),[[-.1,.31,0],[-.08,.39,0],[.08,.39,0],[.1,.31,0]],[.016,.016,.016,.016],10,6);}
 else if(k==='bat'){const q=G(g,0,.05,0);batModel(q);q.rotation.z=-.16;q.position.set(0,.3,0);}
 else if(gadX(k,g));else{const m=entModel(k);if(k==='charm')m.children.at(-1).visible=false;m.scale.setScalar({trap:.42,charm:.75,toy:.8,shade:.75,statue:.95,potion:.95}[k]||.7);const r=[];m.traverse(o=>{if(o.isMesh&&!o.visible)r.push(o);});for(const o of r)o.parent.remove(o);g.add(m);}
 g.traverse(o=>{o.castShadow=false;});const w=G(null);w.add(g);return bake(w);})()).clone();}
function batModel(q){const w=fab('hair',0xb98246,1,3,.5);tube(q,w,[[0,-.42,0],[0,-.1,0],[0,.18,0],[0,.4,0],[0,.47,0]],[.022,.026,.05,.062,.03],14,12);ball(q,w,0,-.43,0,.036,.02,.036);cyl(q,toon(0x7a1119,.8),0,-.29,0,.029,.24);box(q,toon(0x15120f),0,.22,.055,.03,.12,.012);}
// ---------- the shelf that you see ----------
let RKG=null;function rackBuild(){if(RKG)return RKG;RKG=G(scene);RKG.userData={m:[],l:[],k:''};GAD.forEach((a,g)=>{const c=g%5,r=g/5|0,L=[];for(let i=0;i<3;i++){const m=gadModel(a[0]);m.position.set(26.4+(i===1?-.12:.03),RY[r],RZ+RW*(c+.5)+[0,.15,-.15][i]*(i?1:1));m.rotation.y=PI/2+[.15,-.3,.4][i];RKG.add(m);L.push(m);}RKG.userData.m.push(L);});
 for(let r=0;r<3;r++){const cv=document.createElement('canvas');cv.width=1344;cv.height=60;const t=srgb(new THREE.CanvasTexture(cv)),p=new THREE.Mesh(new THREE.PlaneGeometry(RW*5,.15),new THREE.MeshBasicMaterial({map:t,color:0xc8c0b0}));p.position.set(26.63,RY[r]-.1,RZ+RW*2.5);p.rotation.y=PI/2;RKG.add(p);RKG.userData.l.push([cv.getContext('2d'),t]);}return RKG;}
const rackN=g=>RACK.reduce((a,e)=>a+(e[0]===g?1:0),0);let RSEL=-1;
function rackDraw(){if(!RKG)return;const on=LIVE()&&ST.on&&!me.stg&&canSee({x:28,z:65});RKG.visible=on;if(!on)return;const U=RKG.userData,k=RACK.map(e=>e[0]).join()+'/'+RSEL;if(U.k===k)return;U.k=k;U.m.forEach((L,g)=>{const n=rackN(g);L.forEach((m,i)=>m.visible=i<n);});
 U.l.forEach(([c,t],r)=>{c.fillStyle='#1d120a';c.fillRect(0,0,1344,60);for(let i=0;i<5;i++){const g=r*5+(4-i),n=GAD[g]?rackN(g):0;if(!GAD[g])continue;c.fillStyle=g===RSEL?'#ffd060':'#2c1c10';c.fillRect(i*268.8+4,4,261,52);c.fillStyle=g===RSEL?'#1d120a':n?'#ffe9c0':'#7a6a52';c.textAlign='center';c.textBaseline='middle';c.font='700 32px Rubik,sans-serif';c.fillText(GAD[g][1]+(n?' x'+n:''),i*268.8+134,32,250);}t.needsUpdate=true;});}
// which gadget of the shelf am I looking at?
function rackLook(){if(!inVan(me.p))return-1;cam.getWorldDirection(v1);if(v1.x>-.2)return-1;const t=(26.62-me.p.x)/v1.x;if(t<0||t>3.1)return-1;const y=me.p.y+me.eye+v1.y*t,c=floor((me.p.z+v1.z*t-RZ)/RW),r=y>RY[0]-.14?0:y>RY[1]-.14?1:2;if(c<0||c>4||y<.25||y>2.4)return-1;const g=r*5+c;return GAD[g]?g:-1;}
// ---------- gadgets on the floor ----------
const pickNear=(p,r=1.7)=>{let b=null,d=r;for(const e of PICKS.values()){const k=hypot(e.x-p.x,e.z-p.z)+(abs(e.y-p.y)>1.2?9:0);if(k<d){d=k;b=e;}}return b;};
const clearPicks=()=>{for(const e of PICKS.values())scene.remove(e.m);PICKS.clear();flyClear();};
function picksDraw(now){for(const e of PICKS.values()){e.m.visible=LIVE()&&canSee(e);if(e.m.visible){e.m.children[0].rotation.y=now*1.1+e.id;e.m.children[0].position.y=.1+sin(now*2+e.id)*.04;}}}
const bagEv=q=>ev('bag',q.id,q.bag),gname=e=>GAD[e[0]][1]+(GAD[e[0]][3]>1?' ('+e[1]+')':'');
function floorGad(q,e,a){let x=q.x+cos(a)*.75,z=q.z+sin(a)*.75;if(isWall(cx(x),cx(z))){x=q.x;z=q.z;}if(inAcid(x,z)){x=ACID.back[0]+cos(a)*.6;z=ACID.back[1]+sin(a)*.6;}ev('gadd',nextId++,e,+x.toFixed(2),+floorY(x,z).toFixed(2),+z.toFixed(2));}
function dropBag(q){if(!q.bag?.length)return;const b=q.bag;q.bag=[];b.forEach((e,i)=>floorGad(q,e,i*2.1+.6));bagEv(q);}
// the book of who owns what is always q.inv. The shelf and the pockets only borrow from it
function fillRack(){const r=[];for(const q of P.values()){q.bag=[];q.inv.forEach((n,g)=>{while(n>0&&r.length<80){const m=min(n,GAD[g][3]);r.push([g,m,q.id]);n-=m;}});}return r;}
function spend(q,s){const e=q.bag?.[s];if(!e)return;e[1]--;const o=P.get(e[2]);if(o)o.inv[e[0]]=max(0,o.inv[e[0]]-1);if(e[1]<=0)q.bag.splice(s,1);bagEv(q);}
function lostGads(){let n=0;for(const e of PICKS.values())if(!inVan(e)){const o=P.get(e.e[2]);if(o)o.inv[e.e[0]]=max(0,o.inv[e.e[0]]-e.e[1]);n++;}return n;}
const byRack=q=>inVan(q)&&q.x<29.6;
Object.assign(FUNACT,{take(id,g){const q=P.get(id);g|=0;if(!q||q.dn||!ST.on||!byRack(q))return;if(q.bag.length>=MAXBAG)return ev('tell',id,'You already carry 3 gadgets.');let i=RACK.findIndex(e=>e[0]===g&&e[2]===id);if(i<0)i=RACK.findIndex(e=>e[0]===g);if(i<0)return ev('tell',id,'This place on the shelf is empty.');q.bag.push(RACK.splice(i,1)[0]);bagEv(q);ev('rack',RACK);ev('snd','wood0',26.6,1.2,q.z,.5);},
 putb(id,s){const q=P.get(id),e=q?.bag?.[s|0];if(!e||q.dn||!ST.on)return;q.bag.splice(s|0,1);bagEv(q);if(byRack(q)){RACK.push(e);ev('rack',RACK);}else floorGad(q,e,PI*1.5-q.yaw);},
 pick(id,n){const q=P.get(id),e=PICKS.get(n);if(!q||q.dn||!e||hypot(e.x-q.x,e.z-q.z)>2.6)return;if(q.bag.length>=MAXBAG)return ev('tell',id,'You already carry 3 gadgets.');if(!e.e[2]){e.e[2]=id;q.inv[e.e[0]]=min(199,(q.inv[e.e[0]]||0)+e.e[1]);(q.fnd??=[]).push([e.e[0],e.e[1]]);ev('tell',id,'It is yours now: '+GAD[e.e[0]][1]+'.');}q.bag.push(e.e);ev('gadx',n);bagEv(q);}});
Object.assign(FUNEV,{rack(r){RACK=r;},bag(id,b){const q=P.get(id);if(!q)return;const n=q.bagN||0;q.bag=b;q.bagN=b.length;if(id===me.id){if(b.length>n){me.sel=b.length-1;snd('wood0',{v:.35,r:1.8});}me.sel=clamp(me.sel,0,max(0,b.length-1));hudT=0;}},
 gadd(id,e,x,y,z){const m=G(scene,x,y,z),h=G(m);h.add(gadModel(GAD[e[0]][0]));const r=add(m,new THREE.RingGeometry(.24,.3,28),new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.55,depthWrite:false}),0,.02,0);r.rotation.x=-PI/2;r.castShadow=false;PICKS.set(id,{id,e,x,y,z,m});nextId=max(nextId,id+1);snd('metal0',{p:{x,y,z},v:.4,r:1.5});},
 gadx(id){const e=PICKS.get(id);if(e){scene.remove(e.m);PICKS.delete(id);}}});
// what the button does inside the truck, and next to a gadget on the floor
const bell=p=>inVan(p)&&hypot(p.x-29,p.z-68.4)<1.75,atShop=p=>inVan(p)&&p.x>29.7&&abs(p.z-65.75)<1.6;
function truckUse(q,it,E,Yb){RSEL=-1;cam.getWorldDirection(v1);if(inVan(me.p)&&!it){RSEL=rackLook();if(RSEL>=0){const n=rackN(RSEL);prompt=n?Yb+' to take: '+GAD[RSEL][1]:GAD[RSEL][1]+': none left. You can buy it in the shop behind you.';if(E&&n)act('take',RSEL);return true;}
  if(atShop(me.p)&&v1.x>.45){prompt=Yb+' to open the shop';if(E){VUI={i:0,t:.3,shop:1};vendUI();}return true;}}
 if(bell(me.p)&&v1.z>.4){readyUse(E,Yb);return true;}
 const e=!it&&pickNear(me.p);if(e){prompt=q.bag.length>=MAXBAG?gname(e.e)+'. You already carry 3 gadgets.':Yb+' to pick up: '+gname(e.e);if(E&&q.bag.length<MAXBAG)act('pick',e.id);return true;}return false;}
// ---------- the bat ----------
const shoveG=(g,fx,fz,n)=>{for(let i=0;i<n;i++){const x=g.p.x+fx*.2,z=g.p.z+fz*.2;if(isWall(cx(x),cx(z))||inVan({x,z}))break;g.p.x=x;g.p.z=z;}g.p.y=floorY(g.p.x,g.p.z);};
function batSwing(q,s){if(ST.t<(q.bcd||0))return;q.bcd=ST.t+.48;ev('swing',q.id);noiseAt(q,6,q.id);const fx=-sin(q.yaw),fz=-cos(q.yaw);let hit=null,bd=9;for(const g of GS){if(g.dead||!g.vis||abs(g.p.y-q.y)>1.7)continue;const dx=g.p.x-q.x,dz=g.p.z-q.z,d=hypot(dx,dz);if(d<2.6&&d<bd&&(d<1||(dx*fx+dz*fz)/d>.45)&&sees(q,g.p)){bd=d;hit=g;}}
 if(hit){const g=hit,p=[+g.p.x.toFixed(2),+(g.p.y+(g.k==='pigeon'?.4:1.3)).toFixed(2),+g.p.z.toFixed(2)];noiseAt(q,13,q.id);stat(q.id,'bat');if(g.k==='pigeon'){g.ph=(g.ph||0)+1;const it=I.get(g.it);if(it)it.held=0;g.it=0;ev('bathit',...p,1);shoveG(g,fx,fz,5);if(g.ph>=4){g.dead=1;g.vis=0;ev('orb',nextId++,g.i,p[0],p[1]+.5,p[2]);}else{g.s='panic';g.t=3;g.go2=null;ev('ouch',g.i);}}
  else if(g.k==='poochandi'||g.k==='diva'){shoveG(g,fx,fz,8);g.stun=max(g.stun,.45);ev('bathit',...p,2);ev('ouch',g.i);}
  else{hurtGhost(g,20*(1+.12*q.up[3]),1.1);if(!g.dead&&g.fs!==2)shoveG(g,fx,fz,5);ev('bathit',...p,0);}return spend(q,s);}
 const f=alive().find(a=>{if(a===q||a.hid>=0||abs(a.y-q.y)>1.2)return false;const dx=a.x-q.x,dz=a.z-q.z,d=hypot(dx,dz);return d<1.9&&(dx*fx+dz*fz)/(d||1)>.7;});if(f){slipP(f,1.2,fx*4.5,fz*4.5);noiseAt(q,13,q.id);ev('bathit',+f.x.toFixed(2),+(f.y+1.2).toFixed(2),+f.z.toFixed(2),3);}}
Object.assign(FUNEV,{swing(id){const q=P.get(id);if(!q)return;q.sw=1;snd('whoosh',{p:{x:q.x,y:q.y+1.4,z:q.z},v:.9,r:1.15});},
 bathit(x,y,z,k){const p={x,y,z};snd('wood0',{p,v:1.4,r:k===2?.55:1.1});tone(k===1?900:210,.12,{p,to:k===1?300:70,type:'triangle',v:.5});burst(p,k===1?0x9aa2b2:0xe8d8b0,k===1?22:12,3.4,.8);if(D2(me.p,p)<3)FX.shake=max(FX.shake,.22);}});
// a gadget in the hand of a friend, and the swing of the arm
function handGad(p,f,dt){p.sw=max(0,(p.sw||0)-dt*2.6);const e=!p.held&&!p.dn&&!p.em&&!p.lift&&!p.gg&&LIVE()&&!(p.fl&48)&&CAR.by!==p.id?p.bag?.[p.sel|0]:null,k=e?GAD[e[0]][0]:'';if(p.hgF!==f){p.hgF=f;p.hg=f.hum?G(f.J.haR,.012,-.085,.012):G(f.A[1][1],0,-.2,.06);if(f.hum)p.hg.rotation.set(1.2,PI,0);p.hgk='';}if(p.hgk!==k){p.hgk=k;p.hg.clear();if(k){if(k==='bat'){const b=G(p.hg);batModel(b);b.position.set(0,.02,.3);b.rotation.x=PI/2;b.traverse(o=>{o.castShadow=false;});}else{const m=gadModel(k);m.scale.setScalar(.55);p.hg.add(m);}}}
 if(f.hum)f.J.haR.rotation.x=k?.3:0;if(!k)return;const[a,b]=f.A[f.hum?0:1];if(f.hum){f.grip[0]=.85;const s=k==='bat'?sin(p.sw*PI):0;a.rotation.set(-.42-s*1.3,.1,-.1);b.rotation.set(-1.02+s*.6,0,0);return;}if(k==='bat'){const s=sin(p.sw*PI);a.rotation.set(-.9-s*1.1,0,.25-s*.9);b.rotation.set(-.5+s*.45,0,0);}else{a.rotation.set(-.85,0,.1);b.rotation.set(-.55,0,0);}}
// ---------- the view from a hiding place: look out from the front of it, wide and clear ----------
function hideView(i){const h=HIDES[i].p,bx=me.p.x-h.x,bz=me.p.z-h.z,bl=hypot(bx,bz)||1,low=/trunk|table|bed|desk|box|crate/.test(HIDES[i].kind),e=low?1.02:1.5,y=h.y,full=(x,z,m)=>isWall(cx(x),cx(z))||isWall(cx(x+m),cx(z))||isWall(cx(x-m),cx(z))||isWall(cx(x),cx(z+m))||isWall(cx(x),cx(z-m))||solids.some(s=>y<s.top-.1&&y>s.top-9.5&&s.top-y>e-.25&&x>s.x0-m&&x<s.x1+m&&z>s.z0-m&&z<s.z1+m);
 let b=null,bs=-1;for(let k=0;k<24;k++){const a=k*PI/12,dx=sin(a),dz=cos(a);let k0=-1;for(let r=.55;r<1.75;r+=.1)if(!full(h.x+dx*r,h.z+dz*r,.17)){k0=r;break;}if(k0<0)continue;let fr=0;for(let r=k0;r<9;r+=.3){if(full(h.x+dx*r,h.z+dz*r,.05))break;fr=r-k0;}const sd=w=>{const X=sin(a+w),Z=cos(a+w);let r=.12;for(;r<3;r+=.2)if(full(h.x+dx*k0+X*r,h.z+dz*k0+Z*r,.05))break;return r;},v=min(fr,7)+1.6*(dx*bx+dz*bz)/bl-k0*2.2+min(sd(-.5),sd(.5))*1.5;if(v>bs){bs=v;b={x:h.x+dx*(k0+.08),z:h.z+dz*(k0+.08),dx,dz};}}
 if(!b)b={x:me.p.x,z:me.p.z,dx:bx/bl,dz:bz/bl};return{x:b.x,z:b.z,y:floorY(b.x,b.z),e,yaw:Math.atan2(-b.dx,-b.dz)};}
