// ================= ONE NORMAL HUMAN WALK AND RUN, THE SAME FOR EVERYBODY =================
// The feet stay where they touch the ground. Hips, knees and ankles follow from the feet, like in a real body.
const MOVE=(()=>{
const {sin,cos,PI,abs,max,min,hypot,sqrt,floor,atan2,asin,acos}=Math,clamp=(v,a,b)=>max(a,min(b,v)),mix=(a,b,k)=>a+(b-a)*k,smo=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},TAU=2*PI;
const HA=.085,TOE=.135,HEEL=.05;
// one foot at one moment: [forward, height of the ankle, angle of the foot (toes down = +)]
function foot(ph,q,o){const{S,d,run,w,c}=q,g=u=>c+S*(.5-u),th=mix(.30,.07,run)*w,to=mix(.78,1.02,run)*w*min(1,S/.45);
 const st=u=>{let x=g(u),y=HA,a=0;if(u<.16){a=-th*(1-u/.16);const b=-a;x+=-HEEL+HEEL*cos(b)-HA*sin(b);y=HEEL*sin(b)+HA*cos(b);}else if(u>.55){const k=(u-.55)/.45;a=to*k*k*(1.6-.6*k);x+=TOE-TOE*cos(a)+HA*sin(a);y=TOE*sin(a)+HA*cos(a);}o[0]=x;o[1]=y;o[2]=a;return o;};
 if(ph<d)return st(ph/d);
 const u=(ph-d)/(1-d);st(1);const x0=o[0],y0=o[1],a0=o[2];st(0);const x1=o[0],y1=o[1],a1=o[2],e=u*u*(3-2*u),k=mix(e,smo(.08,.92,u),run);
 // in a run the heel comes up behind, in a walk the toes only just miss the floor
 const up=sin(PI*min(1,u**.82)),lift=mix(.055+.03*w,.30,run)*w+q.st*.05;
 o[0]=mix(x0,x1,k)-run*.10*sin(PI*u)*(1-u);o[1]=mix(y0,y1,e)+lift*up*(1-.35*run*u);o[2]=mix(a0*(1+run*.25*sin(PI*min(1,u*2))),a1,smo(.05,mix(.62,.8,run),u));return o;}
const T=[0,0,0];
function leg(f,i,tx,ty,tz,a,k){const l=f.Lg[i],[l1,l2]=f.leg||[.46,.46];
 // ty is the height from the hip down to the ankle
 let D=clamp(hypot(tx,ty,tz),abs(l1-l2)+.05,(l1+l2)*.997),kn=PI-acos(clamp((l1*l1+l2*l2-D*D)/(2*l1*l2),-1,1)),p=-l1-l2*cos(kn),q=-l2*sin(kn),ze=asin(clamp(tx/-p,-.8,.8)),th=atan2(tz,-ty)-atan2(q,p*cos(ze));th=atan2(sin(th),cos(th));
 f.kn[i]=kn;f.fa[i]=clamp(a-(th+kn),-.75,1.05);if(!f.hum){const v=-atan2(tz,ty);l.rotation.x=mix(l.rotation.x,v,k);l.rotation.z*=1-k;return;}l.rotation.set(th,0,ze);l.userData.gx=th;}
// x, y, z: where the person is, yaw: where the figure looks. cr: crouch 0 or 1, air: in the air 0 or 1
function step(f,x,y,z,yaw,dt,cr=0,air=0){const m=f.mv??={x,y,z,yaw,vx:0,vz:0,ph:0,n:0,w:0,run:0,cr:0,air:0,hy:0,tr:0,rv:1,c:0};f.kn??=[.05,.05];f.fa??=[0,0];const h=max(dt,.001);let dx=x-m.x,dz=z-m.z;if(hypot(dx,dz)>1.2)dx=dz=0;const ky=min(1,dt*10);m.vx+=(clamp(dx/h,-9,9)-m.vx)*ky;m.vz+=(clamp(dz/h,-9,9)-m.vz)*ky;const dy=atan2(sin(yaw-m.yaw),cos(yaw-m.yaw));m.tr+=(min(1,abs(dy)/h/2.6)-m.tr)*ky;m.x=x;m.y=y;m.z=z;m.yaw=yaw;
 const v=hypot(m.vx,m.vz),s=sin(yaw),c=cos(yaw),fw=m.vx*s+m.vz*c,sd=m.vx*c-m.vz*s;m.cr+=(cr-m.cr)*min(1,dt*9);m.air+=(air-m.air)*min(1,dt*12);const C=m.cr,w=smo(.12,.9,v),run=smo(3.35,4.5,v)*(1-C);
 // walking backwards is the same step the other way round
 if(fw<-.35*v-.05)m.rv=-1;else if(fw>-.15*v+.02||v<.2)m.rv=1;const L=mix(.80+mix(.33,.42,m.run)*v,.62+.42*v,C),turn=m.tr*(1-w);m.ph+=(v/L*m.rv+turn*1.3)*dt*(1-m.air*.8);
 let del=v>.15?atan2(sd*m.rv,fw*m.rv):0;m.hy+=((clamp(del,-1.25,1.25)*.62)*w-m.hy)*min(1,dt*7);const r=del-m.hy,dX=sin(r),dZ=cos(r);m.v=v;m.run+=(run-m.run)*min(1,dt*8);m.w=w;const R=m.run;
 const d=mix(clamp(.66-.055*v,.48,.66),.35,R),Q=m.q??={};Q.S=L*d*w*mix(1,.86,R);Q.d=d;Q.run=R;Q.w=w;Q.st=turn;Q.c=mix(.03,.0,R)*w-R*.03;
 const[l1,l2]=f.leg||[.46,.46],l=l1+l2,A=m.air,ph=((m.ph%1)+1)%1,ps=TAU*2*ph;
 // height of the hips: highest over the standing leg in a walk, highest in the air in a run
 let Y=l+HA-mix(mix(.006,.010+.012*v,w),.085,R)+w*(1-R)*(1-C*.6)*.017*cos(ps-TAU*d)-R*.042*cos(ps-TAU*d-.35);Y-=C*l*.46;Y+=A*.03;const back=C*.13;
 const F=[];for(let i=0;i<2;i++){const e=foot(((ph+i*.5)%1+1)%1,Q,T);let u=e[0],q=e[1],a=e[2];if(A>.01){u=mix(u,i?.16:-.14,A);q=mix(q,HA+(i?.2:.1),A);a=mix(a,.45,A);}const rest=(1-w)*(1-A)*(i?.035:-.02);F.push([u*dX+(i?1:-1)*C*.05*(1-w*.5),q,u*dZ+back+rest,a]);}
 for(const[X,q,Z]of F){const top=q+sqrt(max(.01,(l*.995)**2-X*X-Z*Z));if(q<HA+.03)Y=min(Y,max(top,l*.4));}
 F.forEach(([X,q,Z,a],i)=>leg(f,i,X,Y-q,Z,a,w));m.dy=Y-(l+HA);m.back=back;
 // hips, back and arms
 const cR=cos(TAU*(ph+.04)),b=f.b,q=max(w,turn*.0),sway=sin(TAU*ph);b.position.x+=-sway*.016*w*(1-R*.6);b.position.y+=f.hum?0:abs(sway)*.03*w;b.position.z=mix(b.position.z,0,w);
 b.rotation.x=mix(b.rotation.x,mix(.035,.19,R)*(m.rv>0?1:-.2)*max(.25,cos(del)),w);b.rotation.y=mix(b.rotation.y,-cR*mix(.13,.25,R)*m.rv,w);b.rotation.z=mix(b.rotation.z,sway*.03*(1-R*.5),w);
 const am=mix(mix(.08+.10*v,.60,R),.16,C);if(f.grip)f.grip[0]=f.grip[1]=mix(mix(.0,.1,w),.72,R);f.A.forEach(([a,g],i)=>{const sg=i?1:-1,k=cos(TAU*(ph+i*.5+.03)),fo=-k;a.rotation.set(mix(a.rotation.x,k*am+mix(.03,.24,R),w)-C*.62,mix(a.rotation.y,-sg*mix(.06,.04+.17*(fo+1),R),w),mix(a.rotation.z,sg*mix(.09,.22-.05*fo,R),w));g.rotation.set(mix(g.rotation.x,mix(-.24-.16*(fo+1)*.5*v/2,-1.48-.18*fo,R),w)-C*1.05,0,mix(g.rotation.z,0,w));});
 f.h.rotation.x=mix(f.h.rotation.x,-.02,w);f.h.rotation.y=mix(f.h.rotation.y,0,w*.8);f.h.rotation.z*=1-w*.7;
 // a foot touches the ground
 const n=floor(m.ph*2);m.hit=n!==m.n&&A<.5&&(w>.3||turn>.5);m.n=n;return m;}
const reset=f=>{f.mv=null;};
return{step,reset};})();
