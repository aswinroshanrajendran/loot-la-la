// ================= VERSION 13: the controller, the button pictures, throwing gadgets =================
// Inside the game the buttons always have these numbers, whatever the controller calls them:
// 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 view, 9 menu, 10 and 11 stick presses, 12 up, 13 down, 14 left, 15 right
const PNAME={xbox:{A:'A',B:'B',X:'X',Y:'Y',LB:'LB',RB:'RB',LT:'LT',RT:'RT'},switch:{A:'A',B:'B',X:'X',Y:'Y',LB:'L',RB:'R',LT:'ZL',RT:'ZR'},ps:{A:'\u2715',B:'\u25cb',X:'\u25a1',Y:'\u25b3',LB:'L1',RB:'R1',LT:'L2',RT:'R2'}},PTITLE={xbox:'Xbox',switch:'Nintendo Switch',ps:'PlayStation'};
let PADS={},PC=null,PACT=null,PLOST=false;const PSEEN=new Map();
const padKind=id=>/054c|dualsense|dualshock|playstation|^wireless controller/i.test(id)?'ps':/057e|nintendo|joy-?con|switch|^pro controller/i.test(id)?'switch':'xbox',padKey=gp=>String(gp.id||'controller').slice(0,90);
// the first guess for a new controller. It is only certain after the player pressed A once
function padGuess(gp){const k=padKind(String(gp.id||'')),std=gp.mapping==='standard',n=gp.buttons.length,ax=gp.axes.length,I16=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];let m=I16,r=[2,3];
 if(!std&&k!=='switch'&&n>=13&&ax>=6){m=[0,1,3,4,6,7,8,9,10,11,13,14,-1,-1,-1,-1];r=[2,5];}
 return{k:k==='switch'?'xbox':k,m:[...m],r,h:!std&&ax>9?9:-1,ask:1};}
const padCfg=gp=>PADS[padKey(gp)]??=padGuess(gp),padSave=()=>{const o={};for(const k in PADS)if(!PADS[k].ask)o[k]=PADS[k];store('pad2',JSON.stringify(o));};
const padOn=(gp,e)=>typeof e==='number'?!!gp.buttons[e]&&(gp.buttons[e].pressed||gp.buttons[e].value>.35):e?(gp.axes[e[0]]||0)*e[1]>.5:false;
const hatOf=v=>{const h=((v??9)+1)*3.5,d=round(h);return d>=0&&d<=7&&abs(h-d)<.2?d:-1;};
// which controller is the player really using? The one where something was pressed last
function padPick(){let L=[];try{L=[...(navigator.getGamepads?.()||[])].map((q,i)=>q&&q.connected?[q.index??i,q]:null).filter(Boolean);}catch(e){}
 for(const[i,q]of L){const b=q.buttons.map(b=>b.pressed||b.value>.35),a=[...q.axes].slice(0,4),s=PSEEN.get(i);if(s?s.gp===padKey(q)&&(b.some((v,n)=>v&&!s.b[n])||a.some((v,n)=>abs(v)>.55&&abs(s.a[n])<=.55)):b.some(Boolean))PACT=i;PSEEN.set(i,{b,a,gp:padKey(q)});}
 for(const i of PSEEN.keys())if(!L.some(l=>l[0]===i))PSEEN.delete(i);
 const g=L.find(l=>l[0]===PACT);if(g)return g[1];if(PACT!==null){PACT=null;PLOST=true;padLost();}return PLOST?null:L[0]?.[1]||null;}
// the connection is gone: stop, so the ghosts do not eat somebody who cannot move
function padLost(){if(!usePad)return;if(ST.on&&playing()){pause();$('padl').textContent='The controller is gone. Turn it on again, or continue with the keyboard.';}else say('The controller is gone. Turn it on again.',3);}
function readPad(){const gp=padPick(),was=pad.b,wasR=pad.raw||[];pad.gp=gp;pad.b=[];pad.tap=[];pad.raw=[];pad.rawTap=[];pad.x=pad.y=pad.lx=pad.ly=0;if(!gp){PC=null;return;}
 if(PLOST){PLOST=false;if(paused&&$('padl').textContent)$('padl').textContent='The controller is back.';}
 const c=PC=padCfg(gp),dz=v=>abs(v)<.16?0:(v-Math.sign(v)*.16)/.84,a=gp.axes,h=c.h>=0?hatOf(a[c.h]):-1;pad.x=dz(a[0]||0);pad.y=dz(a[1]||0);const ra=n=>typeof c.r[n]==='number'?a[c.r[n]]||0:(a[c.r[n][0]]||0)*c.r[n][1];pad.lx=dz(ra(0));pad.ly=dz(ra(1));
 pad.b=c.m.map(e=>padOn(gp,e));if(h>=0){if(h===7||h<2)pad.b[12]=true;if(h>0&&h<4)pad.b[15]=true;if(h>2&&h<6)pad.b[13]=true;if(h>4)pad.b[14]=true;}
 pad.tap=pad.b.map((v,i)=>v&&!was[i]);pad.raw=gp.buttons.map(b=>b.pressed||b.value>.35);pad.rawTap=pad.raw.map((v,i)=>v&&!wasR[i]);
 if(pad.b.some(Boolean)||max(abs(pad.x),abs(pad.y),abs(pad.lx),abs(pad.ly))>.42)setPad(true);}
// the names of the buttons in every text, as they are printed on this controller
const pt=s=>{if(!usePad||!s)return s;const k=PC?.k||'xbox',N=PNAME[k];s=s.replace(/\b(LT|RT|LB|RB)\b/g,m=>N[m]);return k==='ps'?s.replace(/\b([BXY])\b/g,m=>N[m]).replace(/\bA\b(?= (?:to|for|rings|warn|buy)|$|[.,:])/g,N.A):s;};

// ---------- B goes back, in every menu ----------
let QT=0;function goBack(){if(paused)return resume();if(UI==='lobby'){if(LTAB!=='place')return ltab('place');if(performance.now()-QT>2600){QT=performance.now();$('lbk').textContent='Press '+(usePad?pt('B'):'Escape')+' again to leave the room';snd('wood0',{v:.3,r:.8});setTimeout(()=>lbkText(),2600);return;}QT=0;return toMenu();}const b={me:'mex',set:'setx',book:'bkx',move:'mvx',awards:'awn',tape:'tpskip'}[UI];if(b)$(b).click();}
const lbkText=()=>$('lbk').textContent=usePad?pt('LB and RB: next page. B: back'):'Keys T, Y, B, N: dance';
addEventListener('keydown',e=>{if(CTLO){if(e.code==='Escape')ctlOpen(false);else if(!/^F\d/.test(e.code))e.preventDefault();return;}if(e.code==='Escape'&&PSET)return psetClose();if(e.code==='Escape'&&!paused&&UI!==null&&UI!=='me'&&UI!=='wait')goBack();});

// ---------- the arrow buttons of the controller during the night ----------
function arrowKeys(q,rid){if(q.dn)return;const alt=pad.b[4],tapA=i=>pad.tap[i]&&!alt,bat=q.bag.findIndex(e=>GAD[e[0]][0]==='bat');
 if(tapA(14)){if(bat<0)say('You have no bat. Take one from the shelf in the truck.',1.8);else if(me.sel===bat){if(q.bag.length>1)me.sel=q.bag[me.sel0]&&me.sel0!==bat?me.sel0:(bat+1)%q.bag.length;}else{me.sel0=me.sel;me.sel=bat;}snd('wood0',{v:.14,r:1.7});hudT=0;}
 if(tapA(15)&&q.bag.length){let n=me.sel;for(let i=0;i<q.bag.length;i++){n=(n+1)%q.bag.length;if(n!==bat||q.bag.length===1)break;}if(n!==me.sel)snd('wood0',{v:.14,r:2});me.sel=n;hudT=0;}
 if((tapA(13)||hit('KeyG'))&&me.hid<0){if(q.gg){const c=cos(me.pitch);me.latch=true;act('gthrow',+(-sin(me.yaw)*c).toFixed(3),+sin(me.pitch).toFixed(3),+(-cos(me.yaw)*c).toFixed(3));}else if(!q.bag.length)say(inVan(me.p)?'Take a gadget from the shelf first.':'Your pockets are empty.',1.4);else if(q.held||q.lift||q.gg||me.drive)say('Your hands are full.',1.4);else{const c=cos(me.pitch);act('tossb',me.sel,+(-sin(me.yaw)*c).toFixed(3),+sin(me.pitch).toFixed(3),+(-cos(me.yaw)*c).toFixed(3));}}}

// ---------- throw a gadget: it flies, jumps once, and lies there with a noise. A friend in its way catches it ----------
const FLY=new Map(),flyClear=()=>{for(const f of FLY.values())scene.remove(f.m);FLY.clear();};
function flyMove(f,dt){f.t+=dt;f.vy-=12*dt;let nx=f.x+f.vx*dt,nz=f.z+f.vz*dt,ny=f.y+f.vy*dt,hitb=0;const wall=(x,z)=>isWall(cx(x),cx(z))||floorY(x,z)-f.y>.45;
 if(wall(nx,f.z)){f.vx*=-.35;nx=f.x;hitb=1;}if(wall(nx,nz)){f.vz*=-.35;nz=f.z;hitb=1;}
 if(SHUTD.length&&doorCuts({x:f.x,z:f.z},{x:nx,z:nz})){f.vx*=-.35;f.vz*=-.35;nx=f.x;nz=f.z;hitb=1;}
 const fl=floorY(nx,nz);let gd=fl;for(const s of solids)if(nx>s.x0&&nx<s.x1&&nz>s.z0&&nz<s.z1&&ny<s.top&&ny>s.top-9.5){if(f.y>=s.top-.06&&s.top-fl<1.15)gd=max(gd,s.top);else if(f.y>=s.top-.06){f.vy=max(f.vy,1.2);f.vx*=1.02;ny=s.top+.02;}else{const ix=f.x>s.x0&&f.x<s.x1;if(ix){f.vz*=-.35;nz=f.z;}else{f.vx*=-.35;nx=f.x;}hitb=1;}}
 f.x=nx;f.y=min(ny,fl+4.4);f.z=nz;if(f.y<=gd+.05){f.y=gd;if(!f.hop&&f.vy<-2){f.hop=1;f.vy*=-.32;f.vx*=.5;f.vz*=.5;hitb=1;}else f.done=1;}if(f.t>5)f.done=1;return hitb;}
Object.assign(FUNACT,{tossb(id,s,x,y,z){const q=P.get(id),e=q?.bag?.[s|0];if(!e||q.dn||q.stg||!ST.on||q.held||q.hid>=0||ST.t<(q.tsT||0)||![x,y,z].every(Number.isFinite))return;q.tsT=ST.t+.35;q.bag.splice(s|0,1);bagEv(q);if(byRack(q)){RACK.push(e);return ev('rack',RACK);}
 const l=hypot(x,y,z)||1,v=10;x/=l;y/=l;z/=l;let px=q.x+x*.35,pz=q.z+z*.35;if(isWall(cx(px),cx(pz))){px=q.x;pz=q.z;}ev('toss',nextId++,e,+px.toFixed(2),+(q.y+(q.fl&4?.9:1.45)).toFixed(2),+pz.toFixed(2),+(x*v).toFixed(2),+(y*v+2.4).toFixed(2),+(z*v).toFixed(2),id);}});
Object.assign(FUNEV,{toss(n,e,x,y,z,vx,vy,vz,by){const m=G(scene,x,y,z);m.add(gadModel(GAD[e[0]][0]));nextId=max(nextId,n+1);FLY.set(n,{n,e,x,y,z,x0:x,z0:z,vx,vy,vz,by,t:0,m,hop:0});snd('whoosh',{p:{x,y,z},v:.5,r:1.35});},
 flyx(n,k,to){const f=FLY.get(n);if(!f)return;scene.remove(f.m);FLY.delete(n);if(k===1){snd('coin',{p:f,v:.6,r:.9});const a=P.get(f.by),b=P.get(to);if(to===me.id)say('You caught it: '+GAD[f.e[0]][1]+(a&&f.by!==me.id?', from '+a.name:'')+'.',2);else if(f.by===me.id&&b)say(b.name+' caught it.',1.8);}else if(k===2){snd('hp_wood1',{p:f,v:1.1,r:.9});burst(f,0xffe0a0,10,3,.6);}}});
function flyHost(dt){for(const f of[...FLY.values()]){for(const q of alive()){if(q.id===f.by&&f.t<.6||q.hid>=0||q.bag.length>=MAXBAG||hypot(q.x-f.x,q.z-f.z)>.8||f.y-q.y<0||f.y-q.y>2.1)continue;f.done=0;q.bag.push(f.e);ev('flyx',f.n,1,q.id);bagEv(q);break;}if(!FLY.has(f.n))continue;
 if(!f.gh)for(const g of GS){if(g.dead||!g.vis||g.k==='pigeon'||hypot(g.p.x-f.x,g.p.z-f.z)>.75||f.y-g.p.y<0||f.y-g.p.y>2.6)continue;f.gh=1;hurtGhost(g,5,1);f.vx*=-.2;f.vz*=-.2;f.vy=1;ev('snd','hp_wood1',+f.x.toFixed(1),+f.y.toFixed(1),+f.z.toFixed(1),1);break;}
 if(f.done){let{x,y,z}=f;if(inAcid(x,z)){[x,z]=ACID.back;y=floorY(x,z);}
  // behind furniture where nobody can go? Then it rolls back towards the one who threw it
  const F=field(14,31),can=(x,y,z)=>{const X=cx(x),Z=cx(z);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(F[(Z+j)*GW+X+i]>=0&&hypot(x-(X+i)*C,z-(Z+j)*C)<2.1&&abs(floorY((X+i)*C,(Z+j)*C)-y)<1.1)return true;return false;};if(!can(x,y,z))for(let k=1;k<=12;k++){const a=mix(x,f.x0,k/12),b=mix(z,f.z0,k/12),h=floorY(a,b);if(k===12||can(a,h,b)&&!inAcid(a,b)){x=a;z=b;y=h;break;}}ev('flyx',f.n,0);ev('gadd',nextId++,f.e,+x.toFixed(2),+y.toFixed(2),+z.toFixed(2));noiseAt({x,y,z},9,f.by);}}}
function flyDraw(dt){for(const f of FLY.values()){if(!f.done&&flyMove(f,min(dt,.05)))snd('metal0',{p:f,v:.4,r:1.3});f.m.position.set(f.x,f.y+.08,f.z);f.m.rotation.x+=dt*11;f.m.rotation.z+=dt*5;f.m.visible=canSee(f);}}

// ================= THE BUTTON PICTURES =================
const CI='#f6e9d2',CR='#ff5a4e',CG='#eab64e',CV='#9dffa6',CB='#8fc4ff',tx=(x,y,s,z=24,a='start',w=700,c='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" font-weight="${w}" ${c}>${s}</text>`;
const wire=(c,p)=>`<polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${p[p.length-1][0]}" cy="${p[p.length-1][1]}" r="4.5" fill="${c}"/>`;
const pbg=(b,c,s,at='')=>`<g class="pb" data-b="${b}" ${at} style="--c:${c}">${s}</g>`;
function padSvg(k,lab=true){const N=PNAME[k],ps=k==='ps',L=(sd,y,a,b,c,p)=>{if(!lab)return'';const x=sd?1154:446,e=sd?'start':'end';return tx(x,y-(b?4:-8),a,27,e,700,'class="lb"')+(b?tx(x,y+20,b,18,e,500,'class="lb" opacity=".78"'):'')+wire(c,[[x+(sd?-14:14),y],...p]);};let o='';
 const S='class="k" stroke="'+CI+'" stroke-width="4" stroke-linejoin="round"',shape=(d,f)=>`<path d="${d}" ${S} style="--f:${f}"/>`,rt=(x,r,s)=>`<text x="${x}" y="268" font-size="17" text-anchor="middle" font-weight="800" transform="rotate(${r} ${x} 268)">${s}</text>`;
 o+=pbg(6,CV,shape('M566 262 C572 214 612 190 654 196 L686 236 L578 282 Z','#2a1a1c')+tx(632,232,N.LT,19,'middle',800)+L(0,160,'Throw','what you hold, or a friend',CV,[[596,160],[612,206]]));
 o+=pbg(7,CV,shape('M1034 262 C1028 214 988 190 946 196 L914 236 L1022 282 Z','#2a1a1c')+tx(968,232,N.RT,19,'middle',800)+L(1,160,'Grab','objects, doors, friends, ghosts',CV,[[1004,160],[988,206]]));
 o+=pbg(4,CV,shape('M548 300 C560 262 612 238 690 236 L712 262 L560 330 Z','#3a2426')+rt(604,-20,N.LB)+L(0,238,'Turn the object','hold it + arrows: 4 dances',CV,[[552,238],[566,280]]));
 o+=pbg(5,CR,shape('M1052 300 C1040 262 988 238 910 236 L888 262 L1040 330 Z','#3a2426')+rt(996,20,N.RB)+L(1,238,'Use the gadget','hit with the bat',CR,[[1048,238],[1034,280]]));
 o+=`<path d="M620 268 C680 250 740 262 800 262 C860 262 920 250 980 268 C1040 286 1062 340 1084 440 C1106 540 1122 640 1110 716 C1100 780 1050 792 1010 742 C976 700 952 640 904 632 C860 626 740 626 696 632 C648 640 624 700 590 742 C550 792 500 780 490 716 C478 640 494 540 516 440 C538 340 560 286 620 268 Z" fill="#1a1012" stroke="${CI}" stroke-width="4"/>`;
 const st=(x,y)=>`<circle cx="${x}" cy="${y}" r="49" fill="#0c0708" stroke="${CI}" stroke-width="3"/><circle class="k nub" cx="${x}" cy="${y}" r="34" style="--f:#2b1c1e" stroke="${CG}" stroke-width="4"/>`;
 o+=ps?pbg(10,CG,st(716,592)+L(0,650,'Walk','press the stick: run',CG,[[640,650],[676,622]]),'data-s="l"'):pbg(10,CG,st(630,392)+L(0,360,'Walk','press the stick: run',CG,[[540,360],[594,386]]),'data-s="l"');
 o+=pbg(11,CG,st(890,ps?592:540)+L(1,ps?640:600,'Look around','press the stick: put the gadget down',CG,ps?[[960,640],[928,622]]:[[960,600],[930,568]]),'data-s="r"');
 {const X=ps?626:704,Y=ps?404:546,a=ps?53:62,w=23,arm=(b,d,t,s)=>pbg(b,CB,`<path d="${d}" class="k" style="--f:#0c0708" stroke="${CI}" stroke-width="3" stroke-linejoin="round"/><path d="${t}" fill="${CB}"/>${s}`),tr=(dx,dy)=>{const p=a-10,q=a-24,s=10;return dx?`M${X+dx*p} ${Y} L${X+dx*q} ${Y-s} V${Y+s} Z`:`M${X} ${Y+dy*p} L${X-s} ${Y+dy*q} H${X+s} Z`;};
  o+=arm(12,`M${X} ${Y} L${X-w} ${Y-w} V${Y-a} H${X+w} V${Y-w} Z`,tr(0,-1),L(0,ps?322:462,'Tracker','',CB,[[X,ps?322:462],[X,Y-a+4]]));
  o+=arm(14,`M${X} ${Y} L${X-w} ${Y-w} H${X-a} V${Y+w} H${X-w} Z`,tr(-1,0),L(0,Y,'Weapon','take the bat',CB,[[X-a+2,Y]]));
  o+=arm(13,`M${X} ${Y} L${X-w} ${Y+w} V${Y+a} H${X+w} V${Y+w} Z`,tr(0,1),L(0,ps?478:640,'Throw the gadget','a friend can catch it',CB,[[X,ps?478:640],[X,Y+a-4]]));
  o+=arm(15,`M${X} ${Y} L${X+w} ${Y-w} H${X+a} V${Y+w} H${X+w} Z`,tr(1,0),L(0,ps?534:716,'Next gadget','',CB,ps?[[702,534],[702,Y],[X+a-2,Y]]:[[790,716],[790,Y],[X+a-2,Y]]));}
 // the four letters: at the place where they really are on this controller
 const at={left:[920,395],top:[965,350],right:[1010,395],bottom:[965,440]},Lw={left:[306,[[920,306],[920,371]]],top:[366,[[1020,366],[989,354]]],right:[432,[[1062,432],[1032,403]]],bottom:[506,[[965,506],[965,464]]]},pos=k==='switch'?{A:'right',B:'bottom',X:'top',Y:'left'}:{A:'bottom',B:'right',X:'left',Y:'top'};
 for(const[l,b,c,a,s]of[['X',2,CG,'Flashlight',''],['A',0,CV,'Jump','in menus: OK'],['B',1,CR,'Crouch','hold your breath. In menus: BACK'],['Y',3,CV,'Open, hide, sell, drive','']]){const p=pos[l],[x,y]=at[p];o+=pbg(b,c,`<circle class="k" cx="${x}" cy="${y}" r="22" style="--f:#0c0708" stroke="${c}" stroke-width="4"/>`+tx(x,y+9,N[l],25,'middle',800,`fill="${c}"`)+L(1,Lw[p][0],a,s,c,Lw[p][1]));}
 const mb=(b,x,ic,t,lx)=>pbg(b,CI,`<rect class="k" x="${x-24}" y="338" width="48" height="26" rx="13" style="--f:#0c0708" stroke="${CI}" stroke-width="3"/>${ic}`+(lab?wire(CI,[[lx,146],[lx,300],[x+(lx<800?-10:10),336]])+tx(lx,136,t,24,'middle',700,'class="lb"'):''));
 o+=mb(8,738,k==='switch'?`<path d="M730 351 h16" stroke="${CI}" stroke-width="3.5"/>`:`<path d="M731 345 h9 v8 h-9 Z M736 349 h9 v8 h-9 Z" fill="#0c0708" stroke="${CI}" stroke-width="2"/>`,'Tracker',690)+mb(9,862,k==='switch'?`<path d="M854 351 h16 M862 343 v16" stroke="${CI}" stroke-width="3.5"/>`:`<path d="M854 346 h16 M854 351 h16 M854 356 h16" stroke="${CI}" stroke-width="2.5"/>`,'Pause',910);
 return o+`<circle cx="800" cy="318" r="24" fill="#2b1c1e" stroke="${CI}" stroke-width="3"/><path d="M800 304 l12 10 l-12 18 l-12 -18 Z" fill="${CG}"/>`;}
// keyboard and mouse. The letters come from the real keyboard, so a French one shows Z Q S D
let KLAY=null;try{navigator.keyboard?.getLayoutMap?.().then(m=>KLAY=m).catch(()=>{});}catch(e){}
const klet=(c,d)=>{const l=KLAY?.get(c);return c==='KeyM'||!l||!/^[a-z]$/i.test(l)?d:l.toUpperCase();};
function keySvg(){let o='';const K=(x,y,w,b,l,a='',c=CI)=>{const t=a?a.split('|'):[],on=!!a;o+=pbg(b,c,`<rect class="k" x="${x}" y="${y}" width="${w}" height="94" rx="10" style="--f:${on?'#1d1214':'#120b0c'}" stroke="${on?c:'#5a4038'}" stroke-width="${on?3:2}"/>`+tx(x+13,y+34,l,l.length>1?21:28,'start',800,`fill="${on?c:'#8a7060'}"`)+t.map((s,i)=>tx(x+13,y+(t.length>1?60:72)+i*20,s,17,'start',600)).join(''));};
 const row=(x,y,l)=>{for(const[b,d,a,c,w=98]of l){if(b)K(x,y,w,b,b.startsWith('Key')?klet(b,d):d,a,c);x+=w+8;}};
 row(60,150,[['Escape','Esc','Pause',CI,118],['Digit1','1','Gadget 1',CB],['Digit2','2','Gadget 2',CB],['Digit3','3','Gadget 3',CB]]);
 row(60,256,[['Tab','Tab','Tracker',CB,140],['KeyQ','Q'],['KeyW','W','Forward',CG],['KeyE','E','Open, hide|hold: repair',CV,112],['KeyR','R','Use gadget|hold: aim',CR,114],['KeyT','T','Dance',CI],['KeyY','Y','Dance',CI]]);
 row(60,362,[['','','','',160],['KeyA','A','Left',CG],['KeyS','S','Back',CG],['KeyD','D','Right',CG],['KeyF','F','Flashlight',CG],['KeyG','G','Throw|gadget',CB],['KeyH','H','Ghost|booklet',CI]]);
 row(60,468,[['ShiftLeft','Shift','Run',CG,214],['KeyZ','Z'],['KeyX','X','Turn the|object',CV],['KeyC','C','Crouch',CR],['KeyV','V','Put gadget|down',CB,114],['KeyB','B','Dance',CI],['KeyN','N','Dance',CI],['KeyM','M','Micro-|phone',CI]]);
 row(60,574,[['ControlLeft','Ctrl','Crouch, breath',CR,150]]);K(290,574,420,'Space','Space','Jump. Then '+klet('KeyC','C')+' in the air: dive',CV);
 const x=1210,y=250,m=(b,c,d)=>`<path class="k" d="${d}" style="--f:#1d1214" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`;
 o+=`<path d="M${x} ${y+130} h200 v110 a100 100 0 0 1 -200 0 Z" fill="#1a1012" stroke="${CI}" stroke-width="4"/>`;
 o+=pbg('M0',CV,m(0,CV,`M${x} ${y+130} v-40 a90 90 0 0 1 90 -90 h2 v130 Z`)+wire(CV,[[x-40,232],[x+10,232],[x+44,y+44]])+tx(x-50,228,'Grab',27,'end',700,'class="lb"')+tx(x-50,252,'hold: objects, doors, friends',18,'end',500,'class="lb" opacity=".78"'));
 o+=pbg('M2',CV,m(0,CV,`M${x+200} ${y+130} v-40 a90 90 0 0 0 -90 -90 h-2 v130 Z`)+wire(CV,[[x+230,232],[x+190,232],[x+156,y+44]])+tx(x+240,241,'Throw',27,'start',700,'class="lb"'));
 o+=pbg('Wh',CB,`<rect class="k" x="${x+88}" y="${y+34}" width="24" height="62" rx="12" style="--f:#0c0708" stroke="${CB}" stroke-width="3.5"/>`+wire(CB,[[x+100,178],[x+100,y+34]])+tx(x+100,142,'Next gadget',25,'middle',700,'class="lb"')+tx(x+100,165,'or turn what you hold',18,'middle',500,'class="lb" opacity=".78"'));
 return o+tx(x+100,y+222,'Move the mouse:',20,'middle',600)+tx(x+100,y+248,'look around',20,'middle',600);}

// ---------- the picture on the whole screen. What you press lights up ----------
let CTLO=null,OFO=null;const keepF=()=>{const e=document.activeElement;if(e&&e!==document.body&&!e.closest('.over'))OFO=e;e?.blur?.();},backF=()=>{(OFO?.offsetParent?OFO:document.querySelector('.card:not([hidden]) .main')||focusables()[0])?.focus();};const ctlE=document.createElement('section');ctlE.id='ctlo';ctlE.className='over';ctlE.hidden=true;ctlE.innerHTML='<h2></h2><svg viewBox="0 100 1600 700" role="img"></svg><p></p><div class="row"><button data-t="pad">Controller</button><button data-t="key">Keyboard and mouse</button><button data-t="ask">Choose my controller</button><button data-t="man">Set my buttons one by one</button><button data-t="x" class="main">Close</button></div>';document.body.append(ctlE);
function ctlOpen(on){if(!on){CTLO=null;ctlE.hidden=true;return backF();}CTLO={k:'',hold:0,key:{},w:0,pad:usePad};ctlE.hidden=false;keepF();ctlDraw();}
function ctlDraw(){const p=CTLO.pad,k=p?PC?.k||'xbox':'key';if(CTLO.k!==k){CTLO.k=k;ctlE.querySelector('svg').innerHTML=p?padSvg(k):keySvg();ctlE.querySelector('h2').textContent=p?'Controller':'Keyboard and mouse';for(const b of ctlE.querySelectorAll('[data-t]'))b.classList.toggle('on',b.dataset.t===(p?'pad':'key'));}
 ctlE.querySelector('p').textContent=p?(pad.gp?'Press any button: it lights up here. Hold '+PNAME[k].B+' to close.':'No controller found. Turn it on, connect it with Bluetooth, and press a button.'):'Press any key: it lights up here. Escape to close.';
 for(const g of ctlE.querySelectorAll('.pb')){const b=g.dataset.b,s=g.dataset.s;let on=p?!!pad.b[+b]:!!CTLO.key[b];if(s){const x=s==='l'?pad.x:pad.lx,y=s==='l'?pad.y:pad.ly;on=on||hypot(x,y)>.2;g.querySelector('.nub').setAttribute('transform',`translate(${(x*13).toFixed(1)} ${(y*13).toFixed(1)})`);}g.classList.toggle('lit',on);}}
function ctlStep(dt){if(pad.b.some(Boolean)||hypot(pad.x,pad.y)>.4)CTLO.pad=true;if(CTLO.w>0&&(CTLO.w-=dt)<=0)CTLO.key.Wh=false;ctlDraw();CTLO.hold=pad.b[1]?CTLO.hold+dt:0;if(CTLO.hold>.7){ctlOpen(false);pad.tap=[];}}
const kcode=e=>e.key==='m'||e.key==='M'?'KeyM':e.code==='ShiftRight'?'ShiftLeft':e.code==='ControlRight'?'ControlLeft':e.code;
for(const[n,v]of[['keydown',true],['keyup',false]])addEventListener(n,e=>{if(CTLO){CTLO.key[kcode(e)]=v;if(v)CTLO.pad=false;}});for(const[n,v]of[['mousedown',true],['mouseup',false]])addEventListener(n,e=>{if(CTLO)CTLO.key['M'+e.button]=v;});addEventListener('wheel',()=>{if(CTLO){CTLO.key.Wh=true;CTLO.w=.3;}});
ctlE.querySelector('.row').onclick=e=>{const t=e.target.dataset?.t;if(!t)return;if(t==='x')ctlOpen(false);else if(t==='ask'||t==='man'){if(!pad.gp){CTLO.pad=true;return;}ctlOpen(false);psetOpen(t==='man',true);}else CTLO.pad=t==='pad';e.target.blur();};

// ---------- which controller is it? One question, one press ----------
let PSET=null;const psE=document.createElement('section');psE.id='pset';psE.className='over';psE.hidden=true;psE.innerHTML='<h2></h2><p class="q"></p><div class="pk"></div><svg viewBox="440 180 720 620" role="img" hidden></svg><p class="s" role="status"></p><div class="row"><button data-t="skip" hidden>This button is missing</button><button data-t="x">Close</button></div>';document.body.append(psE);
const PSTEP=[['B',1],['X',2],['Y',3],['LB',4],['RB',5],['LT',6],['RT',7],['the small left button',8],['the small right button',9],['the left stick (press it in)',10],['the right stick (press it in)',11],['arrow up',12],['arrow down',13],['arrow left',14],['arrow right',15],['the right stick to the right',16],['the right stick down',17]];
const face4=k=>{const N=PNAME[k],p=k==='switch'?{A:[78,50],B:[50,78],X:[50,22],Y:[22,50]}:{A:[50,78],B:[78,50],X:[22,50],Y:[50,22]};return'<svg viewBox="0 0 100 100" aria-hidden="true">'+['A','B','X','Y'].map(l=>`<circle cx="${p[l][0]}" cy="${p[l][1]}" r="16" fill="${l==='A'?CV:'#0c0708'}" stroke="${l==='A'?CV:CI}" stroke-width="2.5"/><text x="${p[l][0]}" y="${p[l][1]+7}" font-size="20" font-weight="800" text-anchor="middle" fill="${l==='A'?'#0c0708':CI}">${N[l]}</text>`).join('')+'</svg>';};
function psetOpen(man,again){const gp=pad.gp;if(!gp)return;const c=padCfg(gp);PSET={man:man||gp.mapping!=='standard',key:padKey(gp),k:c.ask&&c.k==='switch'?'xbox':c.k,n:-1,m:[...Array(16).fill(-1)],r:[2,3],h:-1,base:null,free:0,again};psE.hidden=false;keepF();psetDraw();}
function psetClose(){PSET=null;psE.hidden=true;pad.tap=[];backF();}
function psetDraw(){const s=PSET,ask=s.n<0;psE.querySelector('h2').textContent=ask?'Which one looks like yours?':'Set my buttons';const d=psE.querySelector('.pk');d.hidden=!ask;psE.querySelector(':scope > svg').toggleAttribute('hidden',ask);psE.querySelector('[data-t=skip]').hidden=ask;
 if(ask){if(!d.firstChild)for(const k of['xbox','switch','ps']){const b=document.createElement('button');b.dataset.k=k;b.innerHTML=face4(k)+'<b>'+PTITLE[k]+'</b>';d.append(b);}for(const b of d.children)b.classList.toggle('on',b.dataset.k===s.k);psE.querySelector('.q').innerHTML='Choose with the arrows or the stick. Then press the green button: <b>'+PNAME[s.k].A+'</b>, '+(s.k==='switch'?'on the right':'at the bottom')+'.';return;}
 const[t,i]=PSTEP[s.n],v=psE.querySelector(':scope > svg');if(v.dataset.k!==s.k){v.dataset.k=s.k;v.innerHTML=padSvg(s.k,false);}for(const g of v.querySelectorAll('.pb'))g.classList.toggle('ask',+g.dataset.b===(i>15?11:i));psE.querySelector('.q').innerHTML=(i>15?'Push ':'Press ')+'<b>'+(PNAME[s.k][t]||t)+'</b>';}
const psay=t=>psE.querySelector('.s').textContent=t;
function psetDone(){const s=PSET;PADS[s.key]={k:s.k,m:s.m,r:s.r,h:s.h};padSave();psetClose();psay('');hudT=0;lbkText();snd('coin',{v:.6});ctlOpen(true);}
function psetNext(){const s=PSET;s.free=.12;psay('');if(++s.n>=PSTEP.length)return psetDone();psetDraw();}
function psetStep(dt){const s=PSET,gp=pad.gp;if(!gp||padKey(gp)!==s.key){psay('Press a button on your controller.');return;}const std=gp.mapping==='standard',a=[...gp.axes],raw=pad.rawTap.findIndex(Boolean);s.base??=a;
 if(s.n<0){const x=(std&&pad.rawTap[15]||pad.tap[15]&&!std||pad.x>.6&&s.nx<=.6?1:0)-(std&&pad.rawTap[14]||pad.tap[14]&&!std||pad.x<-.6&&s.nx>=-.6?1:0);s.nx=pad.x;if(x){const l=['xbox','switch','ps'];s.k=l[(l.indexOf(s.k)+x+3)%3];psetDraw();return;}
  if(raw<0||std&&raw>3)return;if(std&&raw>1){psay('That was another button. Press the green one, or choose another picture.');return;}
  if(std&&!s.man){s.m=raw?[1,0,3,2,4,5,6,7,8,9,10,11,12,13,14,15]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];return psetDone();}s.m[0]=raw;s.base=a;return psetNext();}
 // one by one
 const busy=pad.raw.some(Boolean)||a.some((v,i)=>abs(v-s.base[i])>.35);if(s.free>0){if(!busy)s.free-=dt;return;}const i=PSTEP[s.n][1],h=a.length>9?hatOf(a[9]):-1;
 if(i>15){const n=a.findIndex((v,n)=>n>1&&n!==9&&abs(v-s.base[n])>.6);if(n>=0){s.r[i-16]=a[n]>s.base[n]?n:[n,-1];psetNext();}return;}
 if(i>=12&&h>=0&&a.length>9&&abs(a[9]-s.base[9])>.05){s.h=9;s.n=14;return psetNext();}
 if(raw>=0){if(s.m.includes(raw))return psay('This button already has a job. Press the one that shines.');s.m[i]=raw;return psetNext();}
 const n=a.findIndex((v,n)=>n>1&&n!==9&&abs(v-s.base[n])>.6);if(n>=0&&(i===6||i===7||i>=12)){s.m[i]=[n,a[n]>s.base[n]?1:-1];psetNext();}}
psE.querySelector('.pk').onclick=e=>{const b=e.target.closest('button');if(b&&PSET){PSET.k=b.dataset.k;b.blur();psetDraw();}};psE.querySelector('.row').onclick=e=>{const t=e.target.dataset?.t;if(t==='x')psetClose();else if(t==='skip')psetNext();};
// the small cross next to the pockets, so nobody forgets the arrow buttons
const DPM=document.createElement('div');DPM.id='dpm';DPM.hidden=true;DPM.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 3h10v12h12v10H25v12H15V25H3V15h12Z" fill="#120a0cd0" stroke="#f6e9d2aa" stroke-width="1.6"/><path d="M20 6l3 4h-6Z M20 34l3-4h-6Z M6 20l4-3v6Z M34 20l-4-3v6Z" fill="#8fc4ff"/></svg><i>Tracker</i><i>Bat</i><i>Next</i><i>Throw</i>';
