// ================= REAL SURFACES: colour, relief, shine and metal for walls, floors, furniture, loot and ghosts =================
// the pictures are made by ourselves (tx/*.webp and tx/*.jpg). *_c: colour + metal, *_n: relief + roughness
// smooth edges can calculate a colour just outside of a triangle: below zero (a dark spot in the glow) or far too bright. Never let that into the picture
THREE.ShaderChunk.opaque_fragment=THREE.ShaderChunk.opaque_fragment.replace('vec4( outgoingLight, diffuseColor.a )','vec4( clamp( outgoingLight, 0., 30. ), diffuseColor.a )');
const PBR=(()=>{
const S={},one=(r,g,b,a=255)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,a]),1,1);t.needsUpdate=true;return t;},C0=one(128,128,128,128),N0=one(128,128,190),ALL=[];
const url=n=>globalThis.__TX?.[n]||'tx/'+n;
const img=(n,sr)=>new Promise(ok=>{const im=new Image();let k=0;im.onload=()=>{const t=new THREE.Texture(im);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(sr)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};im.onerror=()=>{if(k++<2)setTimeout(()=>im.src=url(n)+(globalThis.__TX?'':'?'+k),600);else ok(null);};im.src=url(n);});
const set=n=>S[n]??={n,a:{value:C0},b:{value:N0},p:null};
// loads each picture once. A detail picture is a factor, not a colour
const load=(names)=>Promise.all(names.map(n=>{const s=set(n);return s.p??=(async()=>{const[a,b]=await Promise.all([img(n+'_c.webp',n[0]!=='d'),img(n+'_n.jpg',false)]);if(a)s.a.value=a;if(b)s.b.value=b;s.ok=1;})();}));
const upload=ren=>{for(const k in S)for(const t of[S[k].a.value,S[k].b.value])if(t.image?.complete)ren.initTexture(t);};
const GL0=`vec3 pN(vec2 t){vec3 n=vec3((t-.5)*1.6,0.);n.z=sqrt(max(.04,1.-dot(n.xy,n.xy)));return n;}`;
// walls and floors: one picture along the uv. tile: so many tiles in one picture can be turned round, so nobody sees that it repeats
function surf(name,o={}){const s=set(name),m=new THREE.MeshStandardMaterial({color:o.c??0xffffff,roughness:1,metalness:0,vertexColors:true});m.userData.pb=name;m.userData.pbr=1;const g=set('d_plain');
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,{ta:s.a,tb:s.b,tg:g.a});q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 pU;varying vec3 pW;').replace('#include <project_vertex>','#include <project_vertex>\npU=uv;pW=(modelMatrix*vec4(transformed,1.)).xyz;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 pU;varying vec3 pW;uniform sampler2D ta,tb,tg;vec4 pA,pB;vec2 pF;'+GL0).replace('#include <map_fragment>',`
 vec2 u=pU*${(o.r||1).toFixed(3)};vec2 dx=dFdx(u),dy=dFdy(u);pF=vec2(1.);
 #if ${o.tile||0} > 0
 {vec2 q=u*${(o.tile||1).toFixed(1)},c=floor(q);float h=fract(sin(dot(c,vec2(127.1,311.7)))*43758.5),k=fract(h*7.31);pF=vec2(h<.5?1.:-1.,k<.5?1.:-1.);q=(fract(q)-.5)*pF+.5;u=(c+q)/${(o.tile||1).toFixed(1)};dx*=pF;dy*=pF;}
 #endif
 pA=textureGrad(ta,u,dx,dy);pB=textureGrad(tb,u,dx,dy);
 float ma=texture2D(tg,pW.xz*.061+pW.y*vec2(.043,.057)).r+texture2D(tg,pW.zx*.173+pW.y*vec2(.13,.11)).g;
 diffuseColor.rgb*=pA.rgb*mix(1.,ma,${(o.mac??1.1).toFixed(2)});`).replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(pB.b*mix(1.,2.-ma,.35)${o.ro?'+'+o.ro.toFixed(2):''},.045,1.);`).replace('#include <metalnessmap_fragment>','float metalnessFactor=clamp(pA.a*2.-1.,0.,1.);metalnessFactor=smoothstep(.25,.75,metalnessFactor);').replace('#include <normal_fragment_maps>',`
 {vec3 s0=dFdx(-vViewPosition),s1=dFdy(-vViewPosition);vec2 a=dFdx(pU),b=dFdy(pU);vec3 r1=cross(s1,normal),r2=cross(normal,s0),T=r1*a.x+r2*b.x,B=r1*a.y+r2*b.y;float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d);vec3 n=pN(pB.rg);n.xy*=pF*${(o.nk||1).toFixed(2)};normal=normalize(T*k*n.x*faceDirection+B*k*n.y*faceDirection+normal*n.z);}`);};
 m.customProgramCacheKey=()=>'pb'+[o.r,o.tile,o.mac,o.ro,o.nk].join();return m;}
// everything else: the structure is put on from three sides, so it never looks stretched. The colour stays the colour of the thing
const DE={wood:[1.1,1,0],metal:[1.35,.9,1],plain:[1.2,.75,0],stone:[1.2,1,0],cloth:[1.7,.9,0],leather:[2.2,.8,0],skin:[2.6,1,0],lime:[.25,1,0]};
function detail(m,kind,o={}){const s=set('d_'+kind),[sc,nk,me]=DE[kind],K={s:o.s||sc,n:(o.n??1)*nk,rust:me?(o.rust??1):0,ro:o.ro??.5,w:o.wear??1};m.userData.pbr=1;m.userData.det=kind;const prev=m.onBeforeCompile;
 m.onBeforeCompile=(q,r)=>{prev?.call(m,q,r);Object.assign(q.uniforms,{da:s.a,db:s.b});q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 dP,dN;').replace('#include <begin_vertex>','#include <begin_vertex>\ndP=position;dN=normal;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 dP,dN;uniform mat3 normalMatrix;uniform sampler2D da,db;vec4 eA;vec3 eN;float eR;'+GL0+`
 void triP(){vec3 p=dP*${K.s.toFixed(2)},w=abs(normalize(dN));w=pow(w,vec3(7.));w/=w.x+w.y+w.z;vec3 X=dFdx(p),Y=dFdy(p);eA=vec4(0.);eN=vec3(0.);eR=0.;vec3 sg=sign(dN);
  if(w.x>.04){vec4 a=textureGrad(da,p.zy,X.zy,Y.zy),b=textureGrad(db,p.zy,X.zy,Y.zy);eA+=a*w.x;eR+=b.b*w.x;vec3 n=pN(b.rg);eN+=vec3(0.,n.y,n.x)*w.x;}
  if(w.y>.04){vec4 a=textureGrad(da,p.xz+.37,X.xz,Y.xz),b=textureGrad(db,p.xz+.37,X.xz,Y.xz);eA+=a*w.y;eR+=b.b*w.y;vec3 n=pN(b.rg);eN+=vec3(n.x,0.,n.y)*w.y;}
  if(w.z>.04){vec4 a=textureGrad(da,p.xy+.71,X.xy,Y.xy),b=textureGrad(db,p.xy+.71,X.xy,Y.xy);eA+=a*w.z;eR+=b.b*w.z;vec3 n=pN(b.rg);eN+=vec3(n.x,n.y,0.)*w.z;}}`).replace('#include <map_fragment>','#include <map_fragment>\ntriP();').replace('#include <color_fragment>',`#include <color_fragment>
 {float ru=clamp(eA.a*2.-1.,0.,1.)*${K.rust.toFixed(2)};vec3 f=mix(vec3(1.),eA.rgb*2.,${K.w.toFixed(2)});${me?'diffuseColor.rgb=mix(diffuseColor.rgb*f,eA.rgb*eA.rgb*1.35,smoothstep(.2,.7,ru));':'diffuseColor.rgb*=f;'}}`).replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(eR+(roughness-${K.ro.toFixed(2)})*.85,.06,1.);`).replace('#include <metalnessmap_fragment>',me?`float metalnessFactor=metalness*(1.-smoothstep(.2,.6,clamp(eA.a*2.-1.,0.,1.)*${K.rust.toFixed(2)}));`:'float metalnessFactor=metalness;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+(normalMatrix*eN)*${(K.n*.9).toFixed(2)}*faceDirection);`);};
 const pk=m.customProgramCacheKey;m.customProgramCacheKey=()=>'dt'+kind+Object.values(K).join()+(prev&&pk!==THREE.Material.prototype.customProgramCacheKey?pk.call(m):'');return m;}
const det=(kind,c,rough=.5,o={})=>detail(new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:o.metal??(kind==='metal'?.9:0)}),kind,o);
return{load,surf,detail,det,upload,set,S};})();
