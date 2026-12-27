const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-WQ5R8XlW.js","./materials-kKDq1IPd.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-lYBnPwx8.js","./middle_pool-C_tcfKOq.js","./geom-nXPzhRTs.js","./materials-CRftgLhq.js","./slice-buildings-C-Ns7yN7.js","./main-pool-lawn-CjfKGZde.js","./silvia-paving-B8xfDYmx.js","./notes-tool-Bn9jyQdn.js","./notes-export-DINcO3pR.js","./play-notes-store-Z-gUJkMg.js","./notes-tool-C438SVc1.css","./catalog-DeR8f6l-.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CIycSZJj.js","./index-a_KanyLy.js","./ground_plan_main_pool-B-XplUlV.js","./dali_car_park_details-UTeFUU8B.js"])))=>i.map(i=>d[i]);
var nh=Object.defineProperty;var sh=(t,o,e)=>o in t?nh(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var v0=(t,o,e)=>sh(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as hi,O as fe,P as Go,Q as a1,R as N2,s as ah,S as Zn,K as Ia,T as rh,U as Js,V as He,W as S1,X as hr,Y as ch,Z as ih,$ as di,m as wa,a0 as En,n as fo,a1 as V2,a2 as ho,a3 as Ha,a4 as lh,a5 as Uo,a6 as Ke,a7 as fi,a8 as Jr,a9 as r1,aa as Rc,ab as Fn,ac as $2,ad as U2,ae as hh,af as B2,ag as Cc,ah as dh,ai as fh,aj as dr,ak as uh,al as Lc,am as Le,an as fr,ao as Wn,t as ph,_ as Qr}from"./middle_pool-C_tcfKOq.js";import{C as G0,V as No,a as tt,D as mh,R as ui,H as jr,B as To,F as ze,O as vh,S as pi,M as B0,b as mi,W as O2,L as g1,c as Me,d as Be,U as Fc,e as gh,f as wh,N as xh,g as bh,P as yh,h as Mh,i as kh,j as X0,I as ln,k as zh,l as Sh,m as Ph,n as Ih,o as As,p as H2,q as Y2,r as _h,s as Ah,t as uo,G as ro,u as P1,v as ji,w as vi,x as zs,Q as Kn,y as ds,z as Gh,A as Th,E as gi,J as vo,K as Cs,T as xn,X as ur,Y as Wr,Z as Wi,_ as _a,$ as tn,a0 as Nc,a1 as Eh,a2 as Ss,a3 as us,a4 as X2,a5 as Ri,a6 as qh,a7 as Dh,a8 as jh,a9 as Wh,aa as Rh,ab as Ch}from"./materials-kKDq1IPd.js";import{c as bo,d as Nn,a as Do,b as Rr,t as Lh,e as Ys,p as Fh,f as tc,g as ps,l as Ci,h as Nh,i as or,m as Vh}from"./notes-tool-Bn9jyQdn.js";import{a as $h}from"./asset-DmZE65Zp.js";import{b as Uh}from"./play-notes-store-Z-gUJkMg.js";import{m as Bh,r as Oh,b as Li,a as Hh}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-DINcO3pR.js";function Mo(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function ye(t,o,e){let n=!1;for(let s=0,a=e.length-1;s<e.length;a=s++){const r=e[s][0],d=e[s][1],l=e[a][0],u=e[a][1];d>o!=u>o&&t<(l-r)*(o-d)/(u-d)+r&&(n=!n)}return n}function Ps(t,o,e,n,s,a){const r=s-e,d=a-n,l=r*r+d*d;let u=l>0?((t-e)*r+(o-n)*d)/l:0;return u=Math.max(0,Math.min(1,u)),Math.hypot(t-(e+u*r),o-(n+u*d))}function Xo(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,Ps(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function wi(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const a of t)o=Math.min(o,a[0]),e=Math.min(e,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,e,n,s]}function Qs(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function Z0(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function z0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function ct(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Oe=(t,o,e)=>Math.max(o,Math.min(e,t)),dt=(t,o,e)=>t+(o-t)*e,Rn=(t,o,e)=>{const n=Oe((e-t)/(o-t),0,1);return n*n*(3-2*n)},Ro={axis:hi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},me={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:fe.end,stoneFrom:fe.across[0]}},Fi={along:8*me.ramp.pitch-me.gate,across:2*me.ramp.pitch-(me.ramp.crossPhase+1.5*me.ramp.pitch)},u0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Ni,apron:ec,lane:oc}=Ro,Z2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ni.along.map(u0)}));
  vec2 d = p - vec2(${Ni.origin.map(u0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${u0(Ro.crossing)};
  pitch = apron ? ${u0(ec.pitch)} : ${u0(oc.pitch)};
  edge = (apron ? ${u0(ec.edge)} : ${u0(oc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${u0(Ro.slot)} : ${u0(Ro.crossing)}),
              w.y + (apron ? ${u0(ec.crossPhase)} : ${u0(oc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${u0(Ro.slot)}) < ${u0(Ro.slotHalfBand)}
      || abs(w.x-${u0(Ro.crossing)}) < ${u0(Ro.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Vi,ramp:Yh,porch:$i}=me,Xh=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${u0(Vi.phase)},0.);
  vec2 landing = (p + vec2(${u0(Fi.along)},${u0(Fi.across)}))
                  * (${u0(Vi.pitch)}/${u0(Yh.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${u0($i.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${u0($i.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Cr=`
vec3 brokenStone(vec2 p, float fw, out float rough, out float h) {
  vec2 q = p*vec2(2.5,3.1) + 0.045*vec2(fbm2(p*9.0),fbm2(p*9.0+3.8));
  float d1=9.0,d2=9.0,tone=0.0;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=cell+hash22(cell)*0.78+0.11-q;
    float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;tone=hash21(cell+8.0);} else d2=min(d,d2);
  }
  float joint=1.0-smoothstep(0.016,0.045+fw*2.7,sqrt(d2)-sqrt(d1));
  float grain=fbm2(p*8.0)+0.22*vnoise2(p*145.0);
  vec3 c=mix(vec3(0.45,0.335,0.245),vec3(0.77,0.67,0.51),tone)*(0.76+0.39*grain);
  c=mix(c,vec3(0.33,0.30,0.26),joint);
  rough=0.86+0.09*joint;
  h=0.004*grain+tone*0.002-joint*0.006;
  return c;
}
`,$s=Z0(Ro.axis.origin,Ro.axis.along),Ko=(t,o)=>z0($s,t,o),de=(t,o)=>ct($s,t,o),K2=30,Zh=Z0(bo.foot,[bo.toward[0]-bo.foot[0],bo.toward[1]-bo.foot[1]]),xi=t=>ct(Zh,K2,-t),Lr=Ko(...xi(0))[0],Aa=[[2,.85],[6.4,.95],[Ro.slot,.57],[Ro.crossing,.57],[Lr,.6]];function xa(t){for(let o=1;o<Aa.length;o++){const[e,n]=Aa[o-1],[s,a]=Aa[o];if(t<=s)return n+(a-n)*Math.max(0,(t-e)/(s-e))}return .6}function Kh(t,o){const[e,n]=Ko(t,o);return e>=2&&e<Lr&&Math.abs(n)<1.15?xa(e):void 0}function Jh(t,o){const[e,n]=Ko(t,o);return e>=2.2&&e<Lr+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Vc(t,o){const[e,n]=Ko(t,o);return e<25.6&&Math.abs(n)<2.3}function Qh(t,o){const[e,n]=Ko(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function t5(t,o){const[e,n]=Ko(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Bo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const ms={x:-170.47,z:63.99,turn:-45,soil:.6},J2=-.54,Yo=t=>t+J2,go={x0:-125,x1:36,z0:-86,z1:103},e5={x0:-124,x1:-14,z0:-84,z1:52},o5={x0:-56,x1:36,z0:4,z1:104},[pr,c1]=Go.wall.points,Ya=Math.hypot(c1[0]-pr[0],c1[1]-pr[1]),Fo=Z0(c1,[c1[0]-pr[0],c1[1]-pr[1]]);function Re(t,o){return ct(Fo,t,-o)}function w1(t,o){const[e,n]=z0(Fo,t,o);return[e,-n]}const nc=a1.frame.origin,Ui=a1.frame.toward,Is=Z0(nc,[Ui[0]-nc[0],Ui[1]-nc[1]]);function On(t,o){return ct(Is,t,o)}function n5(t,o){return z0(Is,t,o)}const Fr=t=>{const o=N2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Ga=N2.mainParkingRing,mr=Fr("picasso"),x1=Fr("picasso-beach-lane"),ws=Fr("picasso-access"),vr=Fr("bolivia"),i1=x1[0],gr=x1[x1.length-1],ba=Math.hypot(gr[0]-i1[0],gr[1]-i1[1]),ya=Z0(i1,[gr[0]-i1[0],gr[1]-i1[1]]);function yn(t,o){return ct(ya,t,-o)}function Q2(t,o){const[e,n]=z0(ya,t,o);return[e,-n]}const Ta=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],_n=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],wr=Go.island.centre,tl=Go.island.radius,Bi=Math.atan2(-Is.cz,-Is.cx),Oi=Math.atan2(-Fo.az,-Fo.ax),[sc,Hi]=Go.centreRow.points,$c=Z0(sc,[Hi[0]-sc[0],Hi[1]-sc[1]]),s5=Math.atan2($c.az,$c.ax),[ac,Yi]=Go.southRow.points,a5=Z0(ac,[Yi[0]-ac[0],Yi[1]-ac[1]]),el=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=On(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Bi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=On(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Bi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=ct($c,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:s5+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Oi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Oi,length:3.9,width:1.72,height:1.46,seed:.78}],b1=Nn.centreRowPalms.items.map(t=>t.at),r5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],c5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],i5=Do.parterre.corners,Uc=Zn.mouth.bollard;function xt(t,o){let e=ah(t,o)+J2;const[n,s]=Ko(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Oe((128-n)/5,0,1);e=e+(-.27-e)*a*Oe((4-Math.abs(s))/1.5,0,1)}return e}function l5(t,o){const[e,n]=Ko(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=go.x0&&t<=go.x1&&o>=go.z0&&o<=go.z1&&(ye(t,o,Ga)||ye(t,o,Ta)||ye(t,o,_n)||Xo(t,o,ws)<=5.5||Xo(t,o,mr)<=7.5||Xo(t,o,x1)<=6.5||Xo(t,o,vr)<=6))}function h5(t,o){if(!l5(t,o))return;let e=xt(t,o);const[n,s]=w1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;s>=d&&s<=l&&(e+=.12*Oe((27-n)/2.2,0,1))}const[a,r]=Q2(t,o);if(a>=0&&a<=ba&&r>=-2.95&&r<=-1.65&&(e+=.12),ye(t,o,_n)){const[,d]=z0(a5,t,o);if(d>=1.95&&d<=3.25)e+=.28*Oe((d-1.95)/1.3,0,1);else if(d>3.25){const l=Oe((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function d5(t,o,e=.28){for(const n of el){const s=t-n.x,a=o-n.z,r=Math.cos(n.angle),d=Math.sin(n.angle),l=s*r+a*d,u=-s*d+a*r;if(Math.abs(l)<n.length*.5+e&&Math.abs(u)<n.width*.5+e)return!0}return!1}function f5(t,o){if(t<go.x0||t>go.x1||o<go.z0||o>go.z1)return!1;let e=!1;const[n,s]=Ko(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&Xo(t,o,ws)<=.85&&(e=!0),!e&&(ye(t,o,Ga)||ye(t,o,Ta))&&(e=!0),!e&&ye(t,o,_n)&&(e=!0),!e&&(Xo(t,o,vr)<=2.3||Xo(t,o,mr)<=2.75)&&(e=!0);const[a,r]=Q2(t,o);if(!e&&a>=-1.5&&a<=ba+2.5&&r>=-2.7&&r<=1.65&&(e=!0),!e)return!1;const[d,l]=w1(t,o);if(d>=-Ya-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[u,x]=n5(t,o);if(!(u>=74.7&&u<=78.3)&&u>=.5&&u<=105.5&&Math.abs(x-3.2)<.42||Math.hypot(t-wr[0],o-wr[1])<tl+.35)return!1;for(const[i,c]of b1)if(Math.hypot(t-i,o-c)<.85)return!1;if(ye(t,o,r5)||ye(t,o,c5)||ye(t,o,i5)||d5(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-i,h=o-c,p=f*Fo.ax+h*Fo.az,g=-f*Fo.az+h*Fo.ax;if(Math.abs(p)<.78+.28&&Math.abs(g)<.56+.28)return!1}return!(Math.hypot(t-Uc[0],o-Uc[1])<.48)}const l1=93.6,Xa=l1-Rr.end,he=-.27,Za=-Rr.across[0],Ls=Rr.risers.map(t=>l1-t),Ma=71.7,Ea=123;function ma(t,o){return o<Za?he*Ls.filter(e=>t>e).length/Ls.length:he*Oe((t-Xa)/Rr.end,0,1)}function u5(t,o){const[e,n]=Ko(t,o);return e>=Ma&&e<=Ea&&Math.abs(n)<=.95?ma(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?he:h5(t,o)}function p5(t,o){const[e,n]=Ko(t,o);return e>=64&&e<=Ea+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||f5(t,o)}function rc(t,o){const[e,n]=de(t,o);return{x:e,z:n}}const m5=[[26,-.45,1.5],[29.7,-.45,1.5]],cs=Z0(Ia.center,Ia.forward),Hn=(t,o)=>ct(cs,t,o),ol=(t,o)=>z0(cs,t,o),{beds:v5,openings:g5,doorway:cc,paving:Bc}=rh,Oc=[...Bc.sections,...m5],qa=Oc.slice(1).flatMap(([t,o,e],n)=>{const[s,a,r]=Oc[n];return s<t?[{a:s,b:t,l:a,r:o,t:r,s:e}]:[]});function Xi(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=ol(t,o),s=.23;if(e<-7.6||e>Oc.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Ia.opening/2-s;const a=qa.find(d=>e<=d.b),r=(e-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*r+s&&n<a.t+(a.s-a.t)*r-s}const nl=g5.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],a=Z0(o,[n,s]);return{...t,frame:a,mid:Math.hypot(n,s)*t.at}}),Je=Z0([...me.origin],[...me.along]),Ve=me.end,Ka=[0,10,18,20.78,22.212226,23.61,29.5,Ve],$o=t=>-.88552083*Math.max(0,(t-29.5)/(Ve-29.5)),qn=(t,o=0)=>ct(Je,t,o+$o(t)),ic=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(me.gate-me.ramp.end)/13.2];function be(t){const o=Math.max(1,Ka.findIndex(e=>e>=t));return ic[o-1]+(ic[o]-ic[o-1])*(t-Ka[o-1])/(Ka[o]-Ka[o-1])}function Nr(t,o){const[e,n]=z0(Je,t,o);return[e,n-$o(e)]}function w5(t,o){const[e,n]=Nr(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Ve&&Math.abs(n)<=1)return be(e)}function x5(t,o){const[e,n]=Nr(t,o);if(!(e<-.5||e>Ve||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Ve-.45?.61:.77)}const b5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,a])=>ct(Je,s,a)));function y5(t,o){const[e,n]=z0(Je,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const M5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[a,r]=qn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:a,z:r,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),k5=[{s:11.45,c:-2.34,y:2.29,nx:-Je.ax,nz:-Je.az},{s:26.68,c:1.04,y:2.03,nx:-Je.cx,nz:-Je.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[a,r]=ct(Je,t,o);return{x:a,y:e,z:r,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Ja={x0:-186,x1:-117,z0:10,z1:126},z5={x0:-250,x1:-100,z0:-20,z1:140},S5=36.4552,P5=-5.05,[I5,_5]=Hn(-1.45,0),[A5,G5]=Hn(12,.14),bi=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...M5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...rc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...rc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...rc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:I5,z:_5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:A5,z:G5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function T5(t){if(!t)return null;const o=t.toUpperCase();return bi.find(e=>e.id===o)??null}const fs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},D1={grain:.019,halo:.032,fringe:0,distort:.103},Zi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function E5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const a=t.get(s);return a?Number(a):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in fs?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Na=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function j1(){const t=new mh(new Uint16Array(4),1,1,1);return t.format=ui,t.type=jr,t.needsUpdate=!0,t}const Q0={uTime:{value:0},uSunDir:{value:new tt(0,1,0)},uSunColor:{value:new G0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new G0(.8,.6,.4)},uSkyZenith:{value:new G0(.1,.2,.4)},uSkyMid:{value:new G0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new G0(1,.5,.2)},uSkyGround:{value:new G0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:j1()},uProbeB:{value:j1()},uProbeC:{value:j1()},uProbeD:{value:j1()},uProbeOrigin:{value:new tt(0,0,0)},uProbeSize:{value:new tt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new No(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new No(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new No(0,0,-100,1))},uGroundBounce:{value:new G0(.25,.14,.08)},uSkyWarm:{value:0}},yi=new To;yi.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));yi.setAttribute("uv",new ze([0,0,2,0,0,2],2));const q5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",I1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,D5=new vh(-1,1,1,-1,0,1),sl=new pi,Mi=new B0(yi,void 0);Mi.frustumCulled=!1;sl.add(Mi);function Sn(t,o,e={}){return new mi({vertexShader:q5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Pn(t,o,e){Mi.material=o,t.setRenderTarget(e),t.render(sl,D5)}function Dn(t,o,e={}){return new O2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:jr,format:ui,minFilter:g1,magFilter:g1,depthBuffer:!1,generateMipmaps:!1,...e})}const j5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${I1}
// Depth is read from the nearest pixel, so every position uses that pixel's centre, and a sample that lands on its
// own pixel (length 0) blocks nothing. Otherwise walls seen at a shallow angle shade themselves in dark bars.
vec2 centre(vec2 uv){ vec2 size = vec2(textureSize(tDepth, 0)); return (floor(uv * size + 1e-3) + 0.5) / size; }
vec3 vp(vec2 at){ vec2 uv = centre(at); float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  vec2 uv0 = centre(vUv);
  float d0 = texture2D(tDepth, uv0).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, uv0);
  vec3 P = vp(uv0);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(-P);
  float n1 = ign(gl_FragCoord.xy + uFrame * 5.588);
  float n2 = fract(ign(gl_FragCoord.yx * 1.37) + uFrame * 0.618);
  float radiusUv = uRadius * uProj[1][1] * 0.5 / -P.z;
  vec2 asp = vec2(uRes.y / uRes.x, 1.0);
  float vis = 0.0;
  for (int s = 0; s < 2; s++) {
    float phi = (float(s) + n1) * 3.14159265 / 2.0;
    vec2 om = vec2(cos(phi), sin(phi));
    vec3 dirV = vec3(om, 0.0);
    vec3 ortho = dirV - dot(dirV, V) * V;
    vec3 axis = cross(dirV, V);
    vec3 projN = N - axis * dot(N, axis);
    float projLen = length(projN);
    float sgn = sign(dot(ortho, projN));
    float cosN = clamp(dot(projN, V) / max(projLen, 1e-4), 0.0, 1.0);
    float nn = sgn * acos(cosN);
    float c0 = -1.0, c1 = -1.0;
    for (int t = 0; t < 6; t++) {
      float rr = (float(t) + n2) / 6.0;
      rr = max(rr * rr, 0.01);
      vec2 off = om * radiusUv * rr * asp;
      vec3 S0 = vp(uv0 + off);
      vec3 S1 = vp(uv0 - off);
      vec3 a = S0 - P; float l0 = length(a); float h0 = l0 < 1e-4 ? -1.0 : dot(a / l0, V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = l1 < 1e-4 ? -1.0 : dot(b / l1, V);
      h0 = mix(-1.0, h0, clamp(1.0 - l0 * l0 / (uRadius * uRadius), 0.0, 1.0));
      h1 = mix(-1.0, h1, clamp(1.0 - l1 * l1 / (uRadius * uRadius), 0.0, 1.0));
      c0 = max(c0, h0); c1 = max(c1, h1);
    }
    float hh1 = -acos(clamp(c1, -1.0, 1.0));
    float hh2 = acos(clamp(c0, -1.0, 1.0));
    hh1 = nn + max(hh1 - nn, -1.5707963);
    hh2 = nn + min(hh2 - nn, 1.5707963);
    vis += projLen * (0.25 * (-cos(2.0 * hh1 - nn) + cosN + 2.0 * hh1 * sin(nn)) + 0.25 * (-cos(2.0 * hh2 - nn) + cosN + 2.0 * hh2 * sin(nn)));
  }
  vis /= 2.0;
  gl_FragColor = vec4(vec3(clamp(pow(clamp(vis, 0.0, 1.0), 1.35), 0.0, 1.0)), 1.0);
}`,W5=`
uniform sampler2D tAO; uniform sampler2D tDepth; uniform vec2 uTexel; uniform mat4 uProjInv;
varying vec2 vUv;
float lin(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return -v.z / v.w; }
void main(){
  float z0 = lin(vUv);
  float s = 0.0, w = 0.0;
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
    vec2 uv = vUv + vec2(float(x), float(y)) * uTexel;
    float z = lin(uv);
    float wt = exp(-abs(z - z0) / (0.08 * z0 + 0.02));
    s += texture2D(tAO, uv).r * wt; w += wt;
  }
  gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0);
}`;class R5{constructor(o,e){v0(this,"rt");v0(this,"tmp");v0(this,"gtao");v0(this,"blur");v0(this,"frame",0);this.rt=Dn(o,e,{type:Fc}),this.tmp=Dn(o,e,{type:Fc}),this.gtao=Sn(j5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Be},uProj:{value:new Be},uRes:{value:new Me(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Sn(W5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Me(1/o,1/e)},uProjInv:{value:new Be}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,Pn(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),Pn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const C5=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uClamp;
varying vec2 vUv;
vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(uClamp)); }
void main(){
  vec3 a = s(vec2(-2,2)), b = s(vec2(0,2)), c = s(vec2(2,2));
  vec3 d = s(vec2(-2,0)), e = s(vec2(0,0)), f = s(vec2(2,0));
  vec3 g = s(vec2(-2,-2)), h = s(vec2(0,-2)), i = s(vec2(2,-2));
  vec3 j = s(vec2(-1,1)), k = s(vec2(1,1)), l = s(vec2(-1,-1)), m = s(vec2(1,-1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}`,L5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class F5{constructor(o,e){v0(this,"down",[]);v0(this,"up",[]);v0(this,"downMat");v0(this,"upMat");v0(this,"levels",5);this.downMat=Sn(C5,{tSrc:{value:null},uTexel:{value:new Me},uClamp:{value:40}}),this.upMat=Sn(L5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Me},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Dn(o/s,e/s)),this.up.push(Dn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let a=e,r=n,d=s;for(let w=0;w<this.levels;w++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/d),Pn(o,this.downMat,this.down[w]),a=this.down[w].texture,r=this.down[w].width,d=this.down[w].height;let l=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,x=this.down[this.levels-1].height;for(let w=this.levels-1;w>=0;w--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[w].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/x),this.upMat.uniforms.uMix.value=w===this.levels-1?0:.85,Pn(o,this.upMat,this.up[w]),l=this.up[w].texture,u=this.up[w].width,x=this.up[w].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const N5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${I1}
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  // the sky dome writes a zero G-buffer (no roughness): it must never be darkened by AO or tinted by SSR
  float isSky = 1.0 - step(0.01, g.b);
  if (uAO > 0.0 && isSky < 0.5) {
    float ao = texture2D(tAO, vUv).r;
    // sunlit pixels keep their direct light; AO bites into the indirect-lit ones
    float sun = clamp(g.a, 0.0, 1.0);
    ao = mix(ao, 1.0, sun * 0.8);
    c *= mix(1.0, ao, uAO);
  }
  if (uSSR > 0.0 && isSky < 0.5) {
    vec4 s = texture2D(tSSR, vUv);
    float r = g.b;
    float nv = 0.55;
    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    // mirror-smooth water gets a strong reflection of the sunlit houses
    float mirror = 1.0 - smoothstep(0.03, 0.09, r);
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR * (1.0 + 2.6 * mirror);
  }
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
    float dep = texture2D(tDepth, vUv).r;
    float z = dep >= 0.99999 ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
    vec2 st = vUv * uShaftRes - 0.5;
    vec2 b0 = floor(st);
    vec2 f = st - b0;
    vec3 acc = vec3(0.0); float wsum = 0.0;
    vec3 near = vec3(0.0); float best = 1e9;
    // 4x4 gaussian footprint: also dissolves the per-pixel ray-march jitter (no checker pattern at low ray resolution)
    for (int j = -1; j < 3; j++) for (int i = -1; i < 3; i++) {
      vec2 o = vec2(float(i), float(j));
      vec4 tp = texture2D(tShaft, (b0 + o + 0.5) / uShaftRes);
      vec2 dd = o - f;
      float wb = exp(-dot(dd, dd) * 1.5);
      float dz = abs(tp.a - z) / max(z * 0.06, 0.05);
      float w = wb / (1.0 + dz * dz * 8.0) + 1e-5 * wb;
      acc += tp.rgb * w; wsum += w;
      if (dz < best) { best = dz; near = tp.rgb; }
    }
    vec3 sh = wsum > 1e-3 ? acc / wsum : near;
    // foliage (roughness flag > 1.5) keeps its solid dark-green mass: beam scatter is cut over leaves and over the
    // gaps between them (3x3 dilated mask), so a backlit shrub never reads as a pale see-through ghost
    float fol = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) fol += step(1.5, texture2D(tG, vUv + vec2(float(i), float(j)) * 1.5 / uGRes).b);
    fol = smoothstep(0.0, 4.0, fol);
    c += sh * uShaft * (1.0 - 0.85 * fol);
  }
  // warm golden aerial perspective toward the distant backdrop (open golden-hour views only)
  if (uHazeCol.a > 0.0 && isSky < 0.5) {
    float dep2 = texture2D(tDepth, vUv).r;
    float z2 = -perspectiveDepthToViewZ(dep2, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  gl_FragColor = vec4(c, 1.0);
}`,V5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${I1}
vec3 neutral(vec3 color){
  const float startCompression = 0.8 - 0.04; const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
// AgX (Blender / Filament) with a punchy golden-hour look: darker midpoint, crushed toe, warm shoulder.
vec3 agxCurve(vec3 x){ vec3 x2 = x * x; vec3 x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 filmic(vec3 color){
  const mat3 toRec = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromRec = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const float minEv = -12.47393; const float maxEv = 4.026069;
  color = inset * (toRec * color);
  color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  color = agxCurve(color);
  // look: slope / power / saturation (punchy), applied in the sigmoid's display space
  color = pow(max(color, 0.0), vec3(1.2));
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = l + 1.28 * (color - l);
  color = outset * color;
  color = pow(max(color, 0.0), vec3(2.2));
  return clamp(fromRec * color, 0.0, 1.0);
}
vec3 oetf(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
// the bloom pyramid sums five levels (about 3.7x the image): normalise it so glow is energy-conserving
const float BLOOM_NORM = 1.0 / 3.7;
vec3 fetch(vec2 uv, float e){
  vec3 c = texture2D(tHdr, uv).rgb;
  vec3 b = texture2D(tBloom, uv).rgb * BLOOM_NORM;
  return c * e + b * e * uBloomAmt;
}
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float aspect = uRes.x / uRes.y;
  vec2 pa = vec2(p.x * aspect, p.y);
  float r2 = dot(pa, pa) / (aspect * aspect + 1.0);
  // inverse radial distortion: the corners are pulled in, the centre stays sharp
  float k = uDistort * uBodycam;
  // scaled so the corners still sample inside the frame (no clamped smear at the edges)
  vec2 q = p * (1.0 + k * r2) / (1.0 + k);
  vec2 uv = q * 0.5 + 0.5;
  float meter = texture2D(tExp, vec2(0.5)).r;
  float e = meter * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  // no lateral colour: chromatic fringing put red/orange edges on the lantern irons and the arch, so it is off
  vec3 raw = texture2D(tHdr, uv).rgb;
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 col = raw * e + blm * uBloomAmt;
  // sharpen on luminance (CAS-like)
  vec2 t = 1.0 / uRes;
  vec3 n1 = fetch(uv + vec2(t.x, 0.0), e), n2 = fetch(uv - vec2(t.x, 0.0), e), n3 = fetch(uv + vec2(0.0, t.y), e), n4 = fetch(uv - vec2(0.0, t.y), e);
  vec3 avg = (n1 + n2 + n3 + n4) * 0.25;
  float lc = luma(min(col, vec3(4.0))); float la = luma(min(avg, vec3(4.0)));
  float amt = uSharp * 0.45 * (1.0 - smoothstep(0.5, 2.5, lc));
  // clamp the overshoot so high-contrast silhouettes get no bright/dark halo
  float lmin = min(min(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), min(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float lmax = max(max(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), max(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float ls = clamp(lc + (lc - la) * amt, min(lmin, lc), max(lmax, lc));
  col *= ls / max(lc, 1e-4);
  // veiling glare only from genuine highlights (soft knee), so shade and the air between beams stay clean
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = raw * e + knee * uHalo * 9.0;
    col = mix(col, rawSky, skyW);
  }
  // sun disc occlusion test on the HDR (the disc is far brighter than anything else), then glow, starburst and ghosts
  if (uSunUV.z > 0.5 && uFlare > 0.0) {
    float vis = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec3 sc = texture2D(tHdr, uSunUV.xy + vec2(float(i), float(j)) * vec2(0.0022 / aspect, 0.0022)).rgb;
      vis += smoothstep(6.0, 14.0, luma(sc));
    }
    vis /= 25.0;
    if (vis > 0.001) {
      vec2 d = (uv - uSunUV.xy) * vec2(aspect, 1.0);
      float r = length(d);
      float ang = atan(d.y, d.x);
      float rays = pow(abs(cos(ang * 3.0 + 0.3)), 90.0) * 0.8 + pow(abs(cos(ang * 3.0 + 1.35)), 140.0) * 0.45 + pow(abs(cos(ang * 17.0 + 1.3)), 30.0) * 0.08;
      vec3 sunc = uSunCol;
      vec3 f = sunc * (exp(-r * 40.0) * 3.0 + exp(-r * 10.0) * 0.5 + rays * exp(-r * 9.0) * 0.55);
      // ghosts along the line through the frame centre
      vec2 axis = (vec2(0.5) - uSunUV.xy);
      for (int k = 0; k < 4; k++) {
        float fk = float(k);
        float tpos = 0.55 + fk * 0.42;
        vec2 gp = uSunUV.xy + axis * tpos * 2.0 * (0.5 + 0.25 * fk);
        float gr = length((uv - gp) * vec2(aspect, 1.0));
        float size = 0.025 + 0.03 * fract(fk * 0.37 + 0.2);
        // thin tinted rings only (no filled white discs), faded out before they reach the frame edge
        float ring = smoothstep(size, size * 0.75, gr) * smoothstep(size * 0.45, size * 0.85, gr);
        float inFrame = smoothstep(0.02, 0.12, min(min(gp.x, 1.0 - gp.x), min(gp.y, 1.0 - gp.y)));
        vec3 tint = mix(vec3(1.0, 0.55, 0.25), vec3(0.55, 0.62, 0.45), fract(fk * 0.61));
        f += tint * ring * 0.03 * inFrame;
      }
      col += f * vis * uFlare * e * 0.6;
    }
  }
  // art-directed glare where low sun strikes the brightest stonework (e.g. the sunlit arch): a small warm starburst,
  // gated by the exposed brightness at its source so it vanishes when the spot is shaded or occluded
  if (uGlare.z > 0.0) {
    vec2 gd = (uv - uGlare.xy) * vec2(aspect, 1.0);
    float gr = length(gd);
    float ga = atan(gd.y, gd.x);
    vec3 src = vec3(0.0);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) src += texture2D(tHdr, uGlare.xy + vec2(float(i), float(j)) * 0.006).rgb;
    float gate = smoothstep(0.35, 1.2, luma(src / 9.0) * e);
    float rays = pow(abs(cos(ga * 3.0 + 0.45)), 70.0) * 0.9 + pow(abs(cos(ga * 3.0 + 1.5)), 130.0) * 0.55 + pow(abs(cos(ga * 13.0 + 0.7)), 26.0) * 0.1;
    vec3 gc = uSunCol * vec3(1.0, 0.82, 0.55);
    vec3 gf = gc * (exp(-gr * 60.0) * 1.4 + exp(-gr * 13.0) * 0.22 + rays * exp(-gr * 6.5) * (0.35 + 0.65 * exp(-gr * 20.0)));
    col += gf * gate * uGlare.z * e;
  }
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  if (uCourt > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, uCourt) * exp2(1.55 * uCourt * sunlit);
  }
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  vec3 skyIn = col;
  // split tone (same for every view): cool, deep shadows; warm golden highlights
  float scene = 1.0 - skyW;
  // (a golden-hour open view keeps its shade warm-brown with only a hint of sky blue)
  vec3 shadeTint = mix(vec3(0.88, 0.96, 1.1), vec3(1.12, 0.95, 0.84), uWarm);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, mix(0.18, 0.3, uWarm), lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), mix(vec3(1.08, 1.0, 0.86), vec3(1.16, 0.99, 0.76), uWarm), smoothstep(0.25, 2.2, lm)), scene);
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  // the open sky is tone-mapped hue-preserving (no AgX hue skew, no grade tint), so amber stays amber and azure stays azure
  if (skyW > 0.0) {
    float m = max(skyIn.r, max(skyIn.g, skyIn.b));
    float mm = 1.0 - exp(-m * 1.25);
    vec3 sk = skyIn * (mm / max(m, 1e-4));
    // only the sun disc itself burns to white
    sk = mix(sk, vec3(mm), smoothstep(4.0, 14.0, m) * 0.6);
    // linear display values: the oetf below lifts them, so pre-darken a touch to keep the zenith a deep cobalt
    sk = pow(sk, vec3(1.18));
    mapped = mix(mapped, sk, skyW);
  }
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  outc *= mix(fall, 1.0, uCourt);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,$5=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
float lu(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){
  vec2 px = 1.0 / uRes;
  vec3 rgbM = texture2D(tSrc, vUv).rgb;
  vec3 rgbNW = texture2D(tSrc, vUv + vec2(-1.0, -1.0) * px).rgb;
  vec3 rgbNE = texture2D(tSrc, vUv + vec2(1.0, -1.0) * px).rgb;
  vec3 rgbSW = texture2D(tSrc, vUv + vec2(-1.0, 1.0) * px).rgb;
  vec3 rgbSE = texture2D(tSrc, vUv + vec2(1.0, 1.0) * px).rgb;
  float lM = lu(rgbM), lNW = lu(rgbNW), lNE = lu(rgbNE), lSW = lu(rgbSW), lSE = lu(rgbSE);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { gl_FragColor = vec4(rgbM, 1.0); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float red = max((lNW + lNE + lSW + lSE) * 0.25 * 0.125, 1.0 / 128.0);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * px;
  vec3 a = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tSrc, vUv + dir * -0.5).rgb + texture2D(tSrc, vUv + dir * 0.5).rgb);
  float lb = lu(b);
  gl_FragColor = vec4((lb < lMin || lb > lMax) ? a : b, 1.0);
}`;class U5{constructor(o,e){v0(this,"merged");v0(this,"ldr");v0(this,"fxaa");v0(this,"merge");v0(this,"comp");this.merged=Dn(o,e,{generateMipmaps:!0,minFilter:gh}),this.ldr=Dn(o,e,{type:Fc}),this.fxaa=Sn($5,{tSrc:{value:null},uRes:{value:new Me(o,e)}}),this.merge=Sn(N5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Me(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new No(0,0,0,0)},uGRes:{value:new Me(o,e)}}),this.comp=Sn(V5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Me(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:D1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:D1.halo},uFringe:{value:D1.fringe},uDistort:{value:D1.distort},uAutoExp:{value:1},uSunUV:{value:new tt},uSunCol:{value:new G0},uFlare:{value:1},uGlare:{value:new tt},uWarm:Q0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,a,r,d,l,u){const x=this.merge.uniforms;x.tDepth.value=d??null,l&&(x.uNear.value=l.near,x.uFar.value=l.far),u&&x.uShaftRes.value.copy(u),x.tColor.value=e,x.tG.value=n,x.tAO.value=s,x.tShaft.value=a,x.tSSR.value=r,x.uAO.value=s?1:0,x.uShaft.value=a?1:0,x.uSSR.value=r?1:0,Pn(o,this.merge,this.merged)}finish(o,e,n,s,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=n,r.tExp.value=s,r.tG.value=a.gbuf,r.uCourt.value=a.court,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Pn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Pn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const B5=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tPrev; uniform float uDt; uniform float uFirst; uniform float uKey; uniform vec2 uSize;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  float lod = max(log2(max(uSize.x, uSize.y) / 64.0), 0.0);
  float sum = 0.0, wsum = 0.0;
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 uv = (vec2(float(x), float(y)) + 0.5) / vec2(16.0, 9.0);
    vec2 q = uv - 0.5;
    float w = exp(-dot(q, q) * 5.0);
    vec3 c = textureLod(tColor, uv, lod).rgb;
    float l = min(luma(c), 5.0);
    // highlights count a little more so a bright sun-lit wall holds the exposure down
    // highlights weigh much more so sunlit patches hold the exposure and the shade falls deep
    float hw = 1.0 + 3.0 * smoothstep(0.6, 4.0, l);
    // the open sky barely moves the iris: expose for the place, let the sky glow
    float sky = 1.0 - step(0.01, textureLod(tG, uv, 0.0).b);
    hw *= mix(1.0, 0.2, sky);
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;class O5{constructor(){v0(this,"a",Dn(1,1));v0(this,"b",Dn(1,1));v0(this,"mat");v0(this,"first",1);this.mat=Sn(B5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Me(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,a,r){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=r,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(a,.1),d.uFirst.value=this.first,d.uSize.value.set(n,s),this.first=0,Pn(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const je={segments:24,rectangles:8,mats:4,air:4};function Da(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function na(t){return{value:Array.from({length:t},()=>new No(0,0,0,0))}}function W1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function H5(t){const o=W1(t,"section"),e=new Map;let n=0,s=0,a=0;for(const g of o.values()){e.set(g.id,W1(g.lanes,g.id+" lane")),W1(g.rectangles,g.id+" rectangle"),W1(g.mats,g.id+" mat");for(const b of g.lanes){if(b.pts.length<2)throw Error(`Empty lane ${g.id}/${b.id}`);n+=b.pts.length-1}s+=g.rectangles.length,a+=g.mats.length}Da("lane segments",n,je.segments),Da("rectangles",s,je.rectangles),Da("mats",a,je.mats);const r=na(je.segments),d=na(je.segments),l=na(je.rectangles),u=na(je.rectangles),x=na(je.rectangles),w=na(je.mats),i={value:new No(0,0,0,0)};let c=0,f=0,h=0;for(const g of o.values()){const b=e.get(g.id);for(const v of[...b.keys()].sort()){const y=b.get(v);let z=0;for(let k=1;k<y.pts.length;k++){const[m,M]=y.pts[k-1],[S,P]=y.pts[k],A=Math.hypot(S-m,P-M);if(!(A>0&&Number.isFinite(A)&&y.hw>0))throw Error(`Invalid segment ${g.id}/${v}/${k-1}`);r.value[c].set(m,M,S,P),d.value[c++].set(y.hw,y.front,z,y.kind),z+=A}}for(const v of g.rectangles)l.value[f].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),u.value[f].set(v.a0,v.a1,v.c0,v.c1),x.value[f++].set(v.kind,v.y,0,0);for(const v of g.mats)w.value[h].set(v.x,v.z,v.along,v.angle),i.value.setComponent(h++,v.across)}function p(g,b,v){var z,k;const y=(k=(z=e.get(g))==null?void 0:z.get(b))==null?void 0:k.pts;if(!(y!=null&&y[v])||!y[v+1])throw Error(`Missing paving axis ${g}/${b}/${v}`);return{value:new No(...y[v],...y[v+1])}}return{segment:p,uniforms:{uLaneA:r,uLaneB:d,uRectA:l,uRectB:u,uRectC:x,uMatA:w,uMatAcross:i}}}const Y5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${je.air}]; uniform vec4 uAirB[${je.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${I1}
float sh21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float sn2(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sh21(i), sh21(i + vec2(1,0)), f.x), mix(sh21(i + vec2(0,1)), sh21(i + vec2(1,1)), f.x), f.y); }
// dust filaments stretched along the sun direction: constant along each light ray, so the lit volume breaks into
// distinct crisp diagonal beams with clean dark air between them (Afterlight's look) instead of a uniform milky wedge
vec3 g_T; vec3 g_B;
float streaks(vec3 p){
  vec2 q = vec2(dot(p, g_T), dot(p, g_B));
  float drift = uTime * 0.02;
  float a = sn2(q * 2.6 + vec2(drift, 0.0));
  float b = sn2(q * 6.1 + vec2(3.1, -drift * 1.7));
  float n = a * 0.7 + b * 0.3;
  return 0.008 + 5.0 * smoothstep(0.565, 0.735, n);
}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < ${je.air}; i++) {
    vec2 q = p.xz - uAirA[i].xy;
    float a = dot(q, uAirB[i].xy);
    float c = dot(q, vec2(-uAirB[i].y, uAirB[i].x));
    float inside = step(abs(a), uAirA[i].z) * step(abs(c), uAirA[i].w) * step(p.y, uAirB[i].w) * step(0.0, p.y);
    d += inside * uAirB[i].z;
  }
  return d;
}
/** Ray span [t0, t1] through the union of the dusty air boxes (t0 > t1 when the ray misses them all). */
vec2 airSpan(vec3 o, vec3 d){
  float t0 = 1e9, t1 = -1e9;
  for (int i = 0; i < ${je.air}; i++) {
    if (uAirB[i].z <= 0.0) continue;
    vec2 ax = uAirB[i].xy; vec2 bx = vec2(-ax.y, ax.x);
    vec2 q = o.xz - uAirA[i].xy;
    vec3 lo = vec3(dot(q, ax), o.y, dot(q, bx));
    vec3 ld = vec3(dot(d.xz, ax), d.y, dot(d.xz, bx));
    vec3 lo3 = vec3(-uAirA[i].z, 0.0, -uAirA[i].w);
    vec3 hi3 = vec3(uAirA[i].z, uAirB[i].w, uAirA[i].w);
    vec3 inv = 1.0 / (ld + vec3(1e-6));
    vec3 ta = (lo3 - lo) * inv; vec3 tb = (hi3 - lo) * inv;
    vec3 tmn = min(ta, tb); vec3 tmx = max(ta, tb);
    float n = max(max(tmn.x, tmn.y), tmn.z);
    float f = min(min(tmx.x, tmx.y), tmx.z);
    if (f > max(n, 0.0)) { t0 = min(t0, max(n, 0.0)); t1 = max(t1, f); }
  }
  return vec2(t0, t1);
}
float sunLit(vec3 p){
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) return step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  return 1.0;
}
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  bool skyPx = dep >= 0.99999;
  if (skyPx) len = 20.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  g_T = normalize(cross(uSunDir, abs(uSunDir.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  g_B = cross(g_T, uSunDir);
  // a moderate forward lobe: beams stay visible from the side and the sun itself does not bloom into a fog ball
  float g = 0.5;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.55);
  float sum = 0.0;
  // 1. most of the samples go into the dusty air boxes (passages, court, pergola): short steps give hard-edged beams
  vec2 sp = airSpan(uCam, dir);
  sp.y = min(sp.y, len);
  const int NA = STEPS * 3 / 4;
  const int NH = STEPS - NA;
  if (skyPx) sp = vec2(1e9, -1e9);
  if (sp.y > sp.x) {
    float sl = (sp.y - sp.x) / float(NA);
    for (int i = 0; i < NA; i++) {
      float t = sp.x + (float(i) + jit) * sl;
      vec3 p = uCam + dir * t;
      float lit = sunLit(p);
      // near-field ramp: no scatter right on the lens, so foreground props and foliage are never fogged over
      float nearF = smoothstep(0.5, 2.6, t);
      if (lit > 0.0) sum += lit * nearF * (airDensity(p) * streaks(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
    }
  }
  // 2. a thin aerial haze along the rest of the ray
  float stepLen = len / float(NH);
  for (int i = 0; i < NH; i++) {
    float t = (float(i) + jit) * stepLen;
    if (t > sp.x && t < sp.y) continue;
    vec3 p = uCam + dir * t;
    sum += sunLit(p) * uHaze * exp(-max(p.y, 0.0) * 0.22) * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  // alpha carries the view depth so the merge can upsample depth-aware (no beam light bleeding over near silhouettes)
  float vz = skyPx ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
  gl_FragColor = vec4(col, vz);
}`;class X5{constructor(o,e,n,s){v0(this,"rt");v0(this,"mat");v0(this,"frame",0);v0(this,"invVP",new Be);Da("shaft air boxes",s.length,je.air),this.rt=Dn(o,e);const a=Array.from({length:je.air},()=>new No),r=Array.from({length:je.air},()=>new No);s.forEach((d,l)=>{a[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),r[l].set(d.ax,d.az,d.density,d.height)}),this.mat=Sn(Y5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Be},uCam:{value:new tt},uSunDir:{value:new tt},uSunColor:{value:new G0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a,r){const d=s.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=d.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=r,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Pn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Z5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${I1}
vec3 vpAt(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 g = texture2D(tG, vUv);
  float rough = g.b;
  if (dep >= 0.99999 || rough > 0.45 || (g.x == 0.0 && g.y == 0.0 && g.a == 0.0)) { gl_FragColor = vec4(0.0); return; }
  vec3 P = vpAt(vUv);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(P);
  vec3 R = reflect(V, N);
  if (R.z > 0.2) { gl_FragColor = vec4(0.0); return; }
  float jit = ign(gl_FragCoord.xy + uFrame * 3.1);
  float dist = 0.0;
  float stepL = 0.12;
  vec3 prev = P;
  float prevDist = 0.0;
  vec2 hitUv = vec2(0.0);
  float conf = 0.0;
  for (int i = 0; i < SSR_STEPS; i++) {
    dist += stepL * (0.6 + jit * 0.8);
    stepL *= 1.13;
    vec3 Q = P + R * dist;
    vec4 c = uProj * vec4(Q, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || Q.z > -0.05) break;
    float sd = texture2D(tDepth, uv).r;
    if (sd >= 0.99999) { prev = Q; prevDist = dist; continue; }
    vec4 sv = uProjInv * vec4(uv * 2.0 - 1.0, sd * 2.0 - 1.0, 1.0);
    float sz = sv.z / sv.w;
    float diff = sz - Q.z; // positive when the ray is behind the surface
    float thick = 0.25 + dist * 0.06;
    if (diff > 0.0 && diff < thick) {
      float lo = prevDist, hi = dist;
      for (int k = 0; k < 4; k++) {
        float mid = 0.5 * (lo + hi);
        vec3 M = P + R * mid;
        vec4 mc = uProj * vec4(M, 1.0);
        vec2 muv = mc.xy / mc.w * 0.5 + 0.5;
        float md = texture2D(tDepth, muv).r;
        vec4 mv = uProjInv * vec4(muv * 2.0 - 1.0, md * 2.0 - 1.0, 1.0);
        if (mv.z / mv.w - M.z > 0.0) hi = mid; else lo = mid;
      }
      vec3 H = P + R * hi;
      vec4 hc = uProj * vec4(H, 1.0);
      hitUv = hc.xy / hc.w * 0.5 + 0.5;
      vec2 e = min(hitUv, 1.0 - hitUv);
      conf = smoothstep(0.0, 0.08, min(e.x, e.y)) * (1.0 - smoothstep(0.0, 22.0, hi));
      break;
    }
    prev = Q; prevDist = dist;
  }
  if (conf <= 0.0) { gl_FragColor = vec4(0.0); return; }
  gl_FragColor = vec4(min(texture2D(tColor, hitUv).rgb, vec3(24.0)), conf);
}`;class K5{constructor(o,e,n){v0(this,"rt");v0(this,"mat");v0(this,"frame",0);this.rt=Dn(o,e),this.mat=Sn(Z5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Be},uProjInv:{value:new Be},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a){const r=this.mat.uniforms;r.tColor.value=n,r.tDepth.value=s,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Pn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const J5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Q5{constructor(o,e){v0(this,"renderer");v0(this,"sceneRT");v0(this,"width",2);v0(this,"height",2);v0(this,"preset",fs.balanced);v0(this,"caps");v0(this,"ao",null);v0(this,"shafts",null);v0(this,"ssr",null);v0(this,"bloom");v0(this,"exposure",new O5);v0(this,"comp");v0(this,"debugMat",Sn(J5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));v0(this,"airs",[]);v0(this,"sun",null);v0(this,"sunColor",new G0(1,1,1));v0(this,"shaftGain",1);v0(this,"flare",1);v0(this,"glareWorld",null);v0(this,"glareAmt",0);v0(this,"glareV",new tt);v0(this,"hazeDensity",.03);v0(this,"hazeScale",1.1);v0(this,"preRender",[]);v0(this,"debug",null);v0(this,"fixedExposure",null);v0(this,"viewEV",0);v0(this,"sunUV",new tt);v0(this,"sunTmp",new tt);v0(this,"camera",null);v0(this,"shaftResV",new Me(1,1));this.settings=e;const n=new wh({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=xh,n.outputColorSpace=bh,n.shadowMap.enabled=!0,n.shadowMap.type=yh,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Q0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let a=o*n,r=e*n;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(a*r)))*s;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var u,x,w,i;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(u=this.sceneRT)==null||u.dispose();const a=new Mh(o,e);a.type=kh,this.sceneRT=new O2(o,e,{type:jr,format:ui,count:2,samples:s,minFilter:g1,magFilter:g1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((x=this.ao)==null||x.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=r(n.gtao==="half"?.5:1);this.ao=new R5(c,f)}(w=this.shafts)==null||w.dispose();const[d,l]=r(n.rayScale);if(this.shafts=new X5(d,l,n.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=r(n.ssr==="half"?.5:1);this.ssr=new K5(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new F5(o,e),this.comp?this.comp.resize(o,e):this.comp=new U5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,a=this.settings();for(const i of this.preRender)i(s,o,e);this.camera=e,Q0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const r=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&a.ao&&(this.ao.render(s,e,r,l),u=this.ao.rt.texture);let x=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,e,r,this.sun,this.sunColor,this.shaftGain)&&(x=this.shafts.rt.texture);let w=null;this.ssr&&a.reflections&&(this.ssr.render(s,e,d,r,l),w=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,d,l,u,x,w,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,e,n){var d;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let u=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(u=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(u=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(u=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(u=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(u=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(u=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(u=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=u,Pn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),u=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new tt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(u.x)<.98&&Math.abs(u.y)<.98&&this.sunUV.set(u.x*.5+.5,u.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),u=this.glareWorld.clone().sub(this.camera.position),x=new tt(0,0,-1).applyQuaternion(this.camera.quaternion);u.dot(x)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const a=(d=this.camera)==null?void 0:d.position,r=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-X0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:r,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const w of this.preRender)w(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,e,a,d),l=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let x=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,r,a,d),x=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,r,d,l,u,x,a,e,this.shaftRes()),this.comp.merged.texture}}const An=Math.PI/180;function t3(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*An,d=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*An,l=(23.439-4e-7*s)*An,u=Math.asin(Math.sin(l)*Math.sin(d)),x=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),i=((280.46061837+360.98564736629*s)%360+e)*An-x,c=o*An,f=Math.sin(c)*Math.sin(u)+Math.cos(c)*Math.cos(u)*Math.cos(i),h=Math.asin(f),p=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(u)*Math.cos(c))+Math.PI;return{elevation:h/An,azimuth:(p/An%360+360)%360}}function e3(t){const o=t.elevation*An,e=t.azimuth*An;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function o3(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*An)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const n3={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ka={el:NaN,az:NaN},vs={el:NaN,az:NaN};function Ki(t){const o=n3[t],e=t3(new Date(o.when),S5,P5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(vs.el)&&Number.isFinite(vs.az)&&(e.elevation=vs.el,e.azimuth=vs.az),Number.isFinite(ka.el)&&(e.elevation=ka.el),Number.isFinite(ka.az)&&(e.azimuth=ka.az);const n=e3(e),s=new tt(n[0],n[1],n[2]).normalize(),a=o3(t==="golden"?Math.min(e.elevation,Q0.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new G0(a[0],a[1],a[2]);return Q0.uSunDir.value.copy(s),Q0.uSunColor.value.copy(r),Q0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Q0.uSkyHorizon.value.setRGB(...o.horizon),Q0.uSkyMid.value.setRGB(...o.mid),Q0.uSkyZenith.value.setRGB(...o.zenith),Q0.uSkyGlow.value.setRGB(...o.glow),Q0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:r}}const s3=`
uniform float uSkyWarm;
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyMid; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  // three stops so the amber horizon passes through a luminous pale band into clear azure (never a grey-purple blend)
  vec2 sxz = normalize(uSunDir.xz + 1e-4);
  vec2 dxz = normalize(d.xz + 1e-4);
  float toward = dot(sxz, dxz) * 0.5 + 0.5;
  // away from the sun the horizon is a softer peach-gold; toward it a glowing amber. Never pink.
  vec3 hor = mix(uSkyHorizon * vec3(1.05, 1.08, 1.0), uSkyHorizon * 1.12, toward);
  // true golden hour: the whole horizon glows amber-orange, even away from the sun
  hor = mix(hor, uSkyHorizon * vec3(1.15, 0.98, 0.82), uSkyWarm * (1.0 - toward) * 0.8);
  // pale gold band just above the horizon: orange -> gold -> cyan-azure passes through no grey/lavender blend
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * uSkyWarm, up) * (1.0 - 0.35 * uSkyWarm));
  col = mix(col, uSkyMid, smoothstep(0.04 + 0.1 * uSkyWarm, 0.3 + 0.12 * uSkyWarm, up));
  col = mix(col, uSkyZenith, smoothstep(0.22 - 0.04 * uSkyWarm, 0.9 - 0.25 * uSkyWarm, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,a3=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ji=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${s3}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ridge(float a){
  float s = 0.0; float amp = 1.0;
  for(int i=0;i<4;i++){ float f = pow(2.0, float(i)) * 3.0; s += amp * (sin(a*f + h1(float(i))*6.28) * 0.5 + 0.5); amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyRad(d) * uSkyGain;
  #ifdef MRT
    // the open sky keeps a luminous, saturated blue on screen however hard the iris closes for a sunlit floor
    float ev = max(texture2D(uExpTex, vec2(0.5)).r, 1e-3);
    float zl = luma(uSkyZenith * uSkyGain);
    col *= clamp(0.42 / (ev * zl), 0.85, 1.35);
  #endif
  float mu = dot(d, uSunDir);
  #ifdef DISC
    float disc = smoothstep(0.99996, 0.999985, mu);
    col += uSunColor * (disc * uDisc + pow(max(mu, 0.0), 900.0) * 3.0);
  #endif
  #ifdef ENVCOOL
    // the light that fills the shade comes mostly from the open blue sky: cool and desaturate the capture
    float el0 = luma(col);
    col = mix(col, vec3(el0) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * uSkyWarm));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), uSkyWarm);
  #endif
  #ifdef MOUNTAINS
    float az = atan(d.x, -d.z);
    float r = 0.018 + 0.055 * ridge(az) * (0.4 + 0.6 * smoothstep(-1.0, 0.0, -d.z));
    float rim = smoothstep(r, r - 0.012, d.y) * step(0.0, d.y + 0.01);
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.25) * 0.72;
    col = mix(col, haze * vec3(0.8, 0.82, 0.92), rim * 0.82);
  #endif
  gl_FragColor = vec4(col, 1.0);
  #ifdef MRT
    gNormal = vec4(0.0);
  #endif
}`;function Qi(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Ji:Ji.replace("layout(location = 1) out highp vec4 gNormal;","");return new mi({vertexShader:a3,fragmentShader:n,defines:e,uniforms:{uSunDir:Q0.uSunDir,uSunColor:Q0.uSunColor,uSkyHorizon:Q0.uSkyHorizon,uSkyMid:Q0.uSkyMid,uSkyGain:t?Q0.uSkyGain:{value:1},uExpTex:Q0.uExpTex,uSkyZenith:Q0.uSkyZenith,uSkyGlow:Q0.uSkyGlow,uSkyGround:Q0.uSkyGround,uSkyWarm:Q0.uSkyWarm,uDisc:{value:60}},side:Ih,depthWrite:!1,depthTest:!1,toneMapped:!1})}class r3{constructor(o){v0(this,"dome");v0(this,"cubeRT");v0(this,"cubeCam");v0(this,"capScene",new pi);v0(this,"pmrem");v0(this,"envRT",null);this.renderer=o;const e=new ln(1,3);this.dome=new B0(e,Qi(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new B0(e,Qi(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new zh(128,{type:jr,generateMipmaps:!1}),this.cubeCam=new Sh(.1,10,this.cubeRT),this.pmrem=new Ph(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class W0{constructor(){v0(this,"pos",[]);v0(this,"nor",[]);v0(this,"uv",[]);v0(this,"idx",[]);v0(this,"seeds",[]);v0(this,"seed",0);v0(this,"extra",{});v0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],u=a&&a[d]?a[d]:new Array(l).fill(0);for(let x=0;x<l;x++)this.extra[d].push(u[x])}return r}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,a=0,r=0,d){const l=Wa(o,e,s),u=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),x=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),w=this.vertex(o,l,a,r,d),i=this.vertex(e,l,a+u,r,d),c=this.vertex(n,l,a+u,r+x,d),f=this.vertex(s,l,a,r+x,d);this.tri(w,i,c),this.tri(w,c,f)}quadUV(o,e,n,s,a,r,d,l){const u=Wa(o,e,s),x=this.vertex(o,u,a[0],a[1]),w=this.vertex(e,u,r[0],r[1]),i=this.vertex(n,u,d[0],d[1]),c=this.vertex(s,u,l[0],l[1]);this.tri(x,w,i),this.tri(x,i,c)}box(o,e,n,s,a,r){this.quad([o,e,r],[s,e,r],[s,a,r],[o,a,r],o,e),this.quad([s,e,n],[o,e,n],[o,a,n],[s,a,n],-s,e),this.quad([s,e,r],[s,e,n],[s,a,n],[s,a,r],r,e),this.quad([o,e,n],[o,e,r],[o,a,r],[o,a,n],-n,e),this.quad([o,a,r],[s,a,r],[s,a,n],[o,a,n],o,-r),this.quad([o,e,n],[s,e,n],[s,e,r],[o,e,r],o,n)}obox(o,e,n,s,a,r,d,l){const u=-s,x=n,w=a/2,i=r/2,c=(v,y)=>[o+n*v+u*y,e+s*v+x*y],f=c(-w,-i),h=c(w,-i),p=c(w,i),g=c(-w,i),b=(v,y)=>this.quad([v[0],d,v[1]],[y[0],d,y[1]],[y[0],l,y[1]],[v[0],l,v[1]],0,d);b(h,f),b(p,h),b(g,p),b(f,g),this.quad([f[0],l,f[1]],[g[0],l,g[1]],[p[0],l,p[1]],[h[0],l,h[1]],0,0)}horizontal(o,e,n=!0,s,a=[]){const r=[...o];for(const i of a)r.push(...i);const d=o.map(i=>new Me(i[0],i[1])),l=a.map(i=>i.map(c=>new Me(c[0],c[1]))),u=As.triangulateShape(d,l),x=n?[0,1,0]:[0,-1,0],w=this.vertexCount;for(const i of r){const c=s?s(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],x,c[0],c[1])}for(const i of u){const c=r[i[0]],f=r[i[1]],h=r[i[2]];(f[0]-c[0])*(h[1]-c[1])-(f[1]-c[1])*(h[0]-c[0])<0===n?this.tri(w+i[0],w+i[1],w+i[2]):this.tri(w+i[0],w+i[2],w+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new To;o.setAttribute("position",new ze(this.pos,3)),o.setAttribute("normal",new ze(this.nor,3)),o.setAttribute("uv",new ze(this.uv,2)),o.setAttribute("aSeed",new ze(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new ze(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new H2(this.idx,1):new Y2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Wa(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],a=o[2]-t[2],r=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let u=s*l-a*d,x=a*r-n*l,w=n*d-s*r;const i=Math.hypot(u,x,w)||1;return u/=i,x/=i,w/=i,[u,x,w]}const c3=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uBounce;
uniform float uProbeOn;
uniform sampler3D uProbeA;
uniform sampler3D uProbeB;
uniform sampler3D uProbeC;
uniform sampler3D uProbeD;
uniform vec3 uProbeOrigin;
uniform vec3 uProbeSize;
uniform float uFlash;
uniform vec4 uCoverA[4];
uniform vec4 uCoverB[4];
uniform vec3 uGroundBounce;
uniform float uSkyWarm;
float g_sunVis = 1.0;
/** 0 in the open, rising to 1 deep inside a covered passage (walkway, Calle Miguel). */
float pilotCover(vec3 wp){
  float cov = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 q = wp.xz - uCoverA[i].xy;
    float a = dot(q, uCoverA[i].zw);
    float c = dot(q, vec2(-uCoverA[i].w, uCoverA[i].z));
    float inside = step(abs(a), uCoverB[i].x) * step(abs(c), uCoverB[i].y + 0.05) * step(wp.y, uCoverB[i].z + 0.05);
    cov = max(cov, inside * smoothstep(0.0, uCoverB[i].w, uCoverB[i].x - abs(a)));
  }
  return cov;
}

struct PS {
  vec3 albedo;
  float alpha;
  float rough;
  float metal;
  float height;
  float bump;
  float ao;
  vec3 emissive;
  float clear;
  float ccRough;
  float trans;
};
PS newPS() { PS s; s.albedo = vec3(0.5); s.alpha = 1.0; s.rough = 0.8; s.metal = 0.0; s.height = 0.0; s.bump = 1.0; s.ao = 1.0; s.emissive = vec3(0.0); s.clear = 0.0; s.ccRough = 0.2; s.trans = 0.0; return s; }

float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash31(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash31(i), b = hash31(i + vec3(1,0,0)), c = hash31(i + vec3(0,1,0)), d = hash31(i + vec3(1,1,0));
  float e = hash31(i + vec3(0,0,1)), g = hash31(i + vec3(1,0,1)), h = hash31(i + vec3(0,1,1)), k = hash31(i + vec3(1,1,1));
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, k, f.x), f.y), f.z);
}
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1,0)), f.x), mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x), f.y);
}
float fbm3(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float pfwidth(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

/** Rounded-rectangle tile lattice. Returns id in .zw, local 0..1 uv in .xy; d = distance to nearest joint in metres. */
struct Tile { vec2 id; vec2 uv; float edge; vec2 local; };
Tile tileLattice(vec2 p, vec2 size, float rowOffset){
  Tile t;
  vec2 q = p / size;
  float row = floor(q.y);
  q.x += rowOffset * mod(row, 2.0);
  t.id = vec2(floor(q.x), row);
  t.uv = fract(q);
  vec2 dm = min(t.uv, 1.0 - t.uv) * size;
  t.edge = min(dm.x, dm.y);
  t.local = (t.uv - 0.5) * size;
  return t;
}

vec3 pilotBump(vec3 N, float h, float s){
  vec3 sx = dFdx(-vViewPosition);
  vec3 sy = dFdy(-vViewPosition);
  float dhx = dFdx(h) * s;
  float dhy = dFdy(h) * s;
  vec3 R1 = cross(sy, N);
  vec3 R2 = cross(N, sx);
  float det = dot(sx, R1);
  vec3 grad = sign(det) * (dhx * R1 + dhy * R2);
  return normalize(abs(det) * N - grad);
}

vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return e;
}

vec3 pilotProbe(vec3 wp, vec3 nW, out float skyVis, out float inside){
  vec3 p = wp + nW * 0.55;
  vec3 uvw = (p - uProbeOrigin) / uProbeSize;
  vec3 m = min(uvw, 1.0 - uvw);
  inside = smoothstep(0.0, 0.03, min(min(m.x, m.y), m.z)) * uProbeOn;
  vec3 c = clamp(uvw, 0.0, 1.0);
  vec4 A = texture(uProbeA, c);
  vec3 B = texture(uProbeB, c).rgb;
  vec3 C = texture(uProbeC, c).rgb;
  vec3 D = texture(uProbeD, c).rgb;
  skyVis = A.a;
  vec3 E = A.rgb + (2.0 / 3.0) * (B * nW.x + C * nW.y + D * nW.z);
  return max(E, vec3(0.0)) * 3.14159265;
}
`,i3=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function ki(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=He.awnings.find(c=>c.id===e),s=S1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[a,r]=t?[...n.wall].reverse():n.wall,d=r[0]-a[0],l=r[1]-a[1],u=Math.hypot(d,l),x=s+n.height+n.drop,w=t||o?n.depth:Math.min(1.85,n.depth),i=x-n.drop*w/n.depth;return{start:`vec2(${a.map(u0).join(",")})`,along:`vec2(${u0(d/u)},${u0(l/u)})`,width:u0(u),top:u0(x),reach:u0(w),lip:u0(i)}}const sa=ki(!0),aa=ki(!1),Gn=ki(!1,!0),l3=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The wall runs differ slightly and the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<0. || wp.x< -188. || wp.x> -170. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  bool porch = wp.z < 3.;
  vec2 start = west ? ${sa.start} : (porch ? ${Gn.start} : ${aa.start});
  vec2 along = west ? ${sa.along} : (porch ? ${Gn.along} : ${aa.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${sa.width} : (porch ? ${Gn.width} : ${aa.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${sa.top} : (porch ? ${Gn.top} : ${aa.top});
  float lip = west ? ${sa.lip} : (porch ? ${Gn.lip} : ${aa.lip});
  float reach = west ? ${sa.reach} : (porch ? ${Gn.reach} : ${aa.reach});
  float outFromWall = max(0.,offset);
  top -= outFromWall*(top-lip)/reach;
  reach -= outFromWall;
  if(wp.y>=top) return 0.;
  // Clip the sloping sheet to the upper hemisphere. Below the lip,
  // include the vertical return down to the horizon or valance bottom.
  float depth = reach * min(1.,(top-wp.y)/(top-lip));
  float h = top-wp.y, rim = max(0.,lip-.22-wp.y);
  vec3 l = vec3(-x,h,0.), r = vec3(width-x,h,0.);
  vec3 ll = vec3(-x,max(0.,lip-wp.y),depth), rr = vec3(width-x,ll.y,depth);
  vec3 bl = vec3(-x,rim,depth), br = vec3(width-x,rim,depth);
  float integral = projectedEdge(l,r)+projectedEdge(r,rr)+projectedEdge(rr,br)
    + projectedEdge(br,bl)+projectedEdge(bl,ll)+projectedEdge(ll,l);
  // The upper half of the wall-facing hemisphere integrates to pi/2.
  // The spherical polygon sum is twice the projected solid angle.
  return clamp(abs(integral)/3.14159265,0.,1.);
}
`,h3=`
#if defined( RE_IndirectDiffuse )
  vec3 pEnv = vec3(0.0);
  #if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
    pEnv = getIBLIrradiance( geometryNormal );
  #endif
  vec3 nWorld = inverseTransformDirection( geometryNormal, viewMatrix );
  float pSkyVis = 1.0; float pInside = 0.0;
  vec3 pIrr = pilotProbe( vPWorld, nWorld, pSkyVis, pInside );
  vec3 flatAmb = pEnv * 0.35;
  float pCov = pilotCover( vPWorld );
  // open-air shade is filled by the blue sky (cool), covered passages much less
  vec3 pEnvD = pEnv * 0.55 * ( 1.0 - 0.8 * pCov );
  // true golden hour: the open shade is filled warm-brown (sunlit walls and terracotta) with a hint of sky blue
  pEnvD = mix( pEnvD, vec3( dot( pEnvD, vec3( 0.333 ) ) ) * vec3( 1.22, 0.96, 0.74 ), uSkyWarm * 0.7 );
  // warm bounce off the sunlit terracotta: from below in the open, weaker and floor-led inside the passages
  vec3 pBounce = uGroundBounce * uBounce * ( ( 0.3 - 0.25 * nWorld.y ) * ( 1.0 - 0.6 * pCov ) + pCov * ( 0.2 - 0.14 * nWorld.y ) );
  iblIrradiance += mix( pEnvD + pBounce, mix( flatAmb, pIrr, uBounce ), pInside );
  // White walls across the narrow W1 bed return light into deep shade.
  vec2 wAxis=normalize(vec2(.859,-.512));
  vec2 wRel=vPWorld.xz-vec2(-194.62,82.22);
  float ws=dot(wRel,wAxis);
  float wo=abs(dot(wRel,vec2(-wAxis.y,wAxis.x)));
  float wSky=smoothstep(5.,12.,ws)*(1.-smoothstep(24.,29.,ws));
  wSky*= (1.-smoothstep(1.9,3.,wo))*(1.-smoothstep(2.6,5.4,vPWorld.y));
  iblIrradiance+=vec3(2.9,2.86,2.70)*wSky*uBounce*(1.-.5*uSkyWarm);
  // W2: broad skylight reflected by the white garden walls. Fade before B0.
  vec2 evaRel = vPWorld.xz - vec2(-167.692,120.859);
  float evaS = dot(evaRel,vec2(.855634,-.517582));
  float evaC = dot(evaRel,vec2(.517582,.855634));
  float evaFill = smoothstep(-1.,2.,evaS)*(1.-smoothstep(33.8,35.3,evaS));
  evaFill *= 1.-smoothstep(3.7,5.,abs(evaC));
  iblIrradiance += vec3(1.,.985,.954)*evaFill*(.65+.35*nWorld.y)
    * (1.35+2.9*max(uSunDir.y,0.))*uBounce;
  // Diffuse daylight from both mouths of Elena. The baked probes do not
  // account for the white plaster ceiling or the reflected courtyard light.
  vec2 rel = vPWorld.xz - uCoverA[0].xy;
  vec2 axis = uCoverA[0].zw;
  float along = dot(rel, axis);
  float across = abs(dot(rel, vec2(-axis.y,axis.x)));
  float ends = uCoverB[0].x - abs(along);
  float edge = uCoverB[0].y - across;
  float ceiling = uCoverB[0].z - vPWorld.y;
  float inside = smoothstep(-1.18,-0.06,edge) * smoothstep(-0.1,0.0,ceiling) * smoothstep(-0.2,0.5,ends);
  float falloff = 0.55 + 1.2 * exp(-max(ends,0.0)*0.52);
  float occ = 1.0 - 0.26 * exp(-abs(edge)*6.0) - 0.18 * exp(-abs(ceiling)*7.0);
  iblIrradiance += vec3(1.0,0.97,0.92) * inside * occ * falloff * 2.5;
  // The small open court receives sky light above the arch.
  float court = smoothstep(-1.4,0.8,along-uCoverB[0].x) * (1.0-smoothstep(4.5,6.0,along-uCoverB[0].x));
  court *= 1.0 - smoothstep(1.1,1.5,across);
  iblIrradiance += vec3(27.4,27.6,21.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
  // IMG_2520. Warm courtyard bounce on the inside of the west arch.
  // Attenuate into the bays and below the sill. Keep the ceiling in shade.
  float west = along - uCoverB[0].x;
  float spill = smoothstep(-8.6,-0.35,west) * (1.0-smoothstep(0.0,1.8,west));
  float diffuse = 0.45 + 0.55 * max(0.0, dot(nWorld.xz,axis));
  vec3 plaster = vec3(1.0,0.89,0.71) * uBounce * (1.0-0.45*uSkyWarm);
  iblIrradiance += plaster * spill * inside * occ * diffuse * (10.0 + 1.8*nWorld.y);
  // Daylight visible through the private grille, fading down the planted path.
  // The rear wall is 8.94 m beyond the arch. Fade just behind it.
  float garden = smoothstep(1.9,4.8,west) * (1.0-smoothstep(8.96,9.15,west));
  garden *= (1.0-smoothstep(1.1,1.65,across)) * (1.0-smoothstep(2.4,3.3,vPWorld.y));
  // The exposed upper wall receives more sky than the planted edge.
  float skyBand = smoothstep(.5,2.6,vPWorld.y);
  float gardenFill = mix(6.,22.,skyBand) * (1.-.38*smoothstep(.44,1.3,across));
  iblIrradiance += plaster * garden * gardenFill;
  // Continue the sky return up the second private wall, where it
  // protrudes above the foreground grille (IMG_2361).
  float east = along + uCoverB[0].x;
  float backdrop = smoothstep(16.9,17.65,east)
    *(1.-smoothstep(18.4,18.75,east))
    *(1.-smoothstep(1.05,1.55,across));
  iblIrradiance += plaster*backdrop*29.*smoothstep(2.35,2.95,vPWorld.y)
    *(1.-smoothstep(3.65,4.15,vPWorld.y));
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(18.,21.,12.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  // Bounce from the white riser onto the adjacent level tiles.
  float thresholdFloor = smoothstep(1.53,1.7,east)*(1.-smoothstep(5.2,5.37,east))
    *max(nWorld.y,0.)*(1.-smoothstep(.4,.45,vPWorld.y))*smoothstep(1.28,1.63,across);
  sill *= 1.-.76*thresholdFloor;
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.26*sill*inside;
  pSkyVis = mix( 1.0 - 0.8 * pCov, pSkyVis, pInside );

  // IMG_2520 and 2203. Sky returned by the court walls is much brighter
  // than the floor. The west return is warmer than the open east lane.
  vec3 laneSky = mix(vec3(.94,.98,1.), vec3(1.,.77,.55), uSkyWarm)*uBounce;
  // IMG_2974 and 2461. Provisional skylight reflected between the
  // north lane returns. Preserve the shadow under the raised beds.
  vec2 northAxis = normalize(vec2(19.67,33.76));
  vec2 lanePos = vPWorld.xz - vec2(-164.75,18.93);
  float station = dot(lanePos,northAxis);
  float lateral = abs(dot(lanePos,vec2(-northAxis.y,northAxis.x)));
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  // IMG_2974 and IMG_3170 show the open approach between fork and gate.
  // At low sun the lane and lawn estimates overlap here. Scale both
  // by the light reaching level ground, allowing for diffuse sky.
  // The sky fraction is estimated. Restore lane lighting past the gate.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  float groundReturn = mix(1.,.22+.78*max(0.,uSunDir.y),lowSun);
  // Outside the gate, use distance from the paving for the return
  // across the grass and up the plaster. The narrow lane's straight
  // edges would otherwise project a bright column onto the houses.
  float pastGate = smoothstep(10.84,13.,station);
  float openGate = lowSun*smoothstep(2.25,5.,station)*(1.-pastGate);
  float gateRadius2 = lateral*lateral + vPWorld.y*vPWorld.y;
  float gateSpread = (1.-smoothstep(25.,49.,gateRadius2))/(1.+.22*gateRadius2);
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *mix(1.-smoothstep(2.1,2.85,lateral),gateSpread,openGate)
    *(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  lane *= mix(groundReturn,1.,pastGate);
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #ifdef ELENA_CROSSING
    // IMG_2800 and 2967. The north-lane return fades before the
    // crossing. Estimate the open-sky and plaster contribution on
    // shaded clay here, retaining contact shade at the white kerbs.
    vec2 junction = vPWorld.xz-vec2(-145.08,52.69);
    vec2 street = normalize(vec2(-12.067,7.195));
    float run = dot(junction,street);
    float north = dot(junction,vec2(-street.y,street.x));
    float crossing = smoothstep(-4.,-1.6,run)*(1.-smoothstep(6.8,10.2,run));
    float road = 1.-smoothstep(.44,.84,abs(north));
    float mouth = (1.-smoothstep(.44,.8,abs(run)))*smoothstep(-.4,.18,north)
      *(1.-smoothstep(1.15,1.82,north));
    float receiver = max(road,mouth)*crossing*smoothstep(.65,.97,nWorld.y)
      *(1.-smoothstep(.01,.06,abs(vPWorld.y)));
    float shade = 1.-clamp(g_sunVis,0.,1.);
    iblIrradiance += laneSky*receiver*shade*(.72+3.8*max(uSunDir.y,0.));
  #endif
  #ifdef ELENA_RISE
    // IMG_2540. The white risers face the bright approach. The ramp
    // and aggregate lips see less of it. Preserve the shadow at each foot.
    vec2 footPos = vec2(${bo.foot.join(",")});
    vec2 climb = normalize(vec2(${bo.toward.join(",")}) - footPos);
    vec2 deltaRise = vPWorld.xz - footPos;
    float ascent = dot(deltaRise,climb);
    float sideRise = dot(deltaRise,vec2(-climb.y,climb.x));
    float flight = smoothstep(-.2,.25,ascent)*(1.-smoothstep(2.35,3.,ascent))
      *smoothstep(-1.08,-.83,sideRise)*(1.-smoothstep(.68,.78,sideRise))
      *(1.-smoothstep(.61,.65,vPWorld.y));
    #ifdef ELENA_JAMB
      // Diffuse return from the approach spans each whole face. Using
      // direct sun visibility here would invert the canopy's shadow.
      float aboveTread = vPWorld.y - .2*floor(vPWorld.y/.2);
      // At low sun the approach is in shade. Fade the extra return,
      // keeping contact at both joints and under the 43 mm stone lip.
      float joint = min(sideRise-.02,.78-sideRise);
      flight *= smoothstep(0.,.105,joint)*smoothstep(.76,.98,-dot(nWorld.xz,climb))
        *(.65+.35*smoothstep(0.,.04,aboveTread))*(1.-.48*smoothstep(.105,.157,aboveTread));
      float strength = 4.*smoothstep(0.,.56,uSunDir.y);
    #else
      float strength = 3.2*(1.-clamp(g_sunVis,0.,1.));
      #ifdef ELENA_CROSSING
        // IMG_2286. The same tree shades the sloping clay and the
        // horizontal tile insets. Keep the stone and white risers bright.
        strength *= 1.-.78*g_elenaClay*smoothstep(.36,.64,uSunDir.y);
      #endif
      flight *= smoothstep(.74,.97,max(nWorld.y,-dot(nWorld.xz,climb)));
    #endif
    iblIrradiance += laneSky*flight*strength*(.24+.76*max(uSunDir.y,0.));
  #endif
  #if defined( ELENA_JAMB ) || defined( ELENA_RAIL )
    // IMG_2196/2287. The sunlit landing and white planter faces return
    // daylight to the garden entrance. Keep the upper boards under the
    // hood dark and let the return disappear as the sun moves behind it.
    if (abs(vPWorld.x+153.675) < 1.2 && vPWorld.y > .45 && vPWorld.y < 2.35) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 outward = vec2(run.y,-run.x);
      float span = abs(dot(entry,run));
      float depth = dot(entry,outward);
      float daylight = smoothstep(.1,.60,uSunDir.y)*smoothstep(.05,.55,dot(outward,uSunDir.xz));
      float facing = smoothstep(.35,.95,dot(nWorld.xz,outward));
      #ifdef ELENA_JAMB
        float receiver = (1.-smoothstep(.031,.044,abs(depth-.12)))*(1.-smoothstep(.83,1.24,span));
        float spread = 2.8*(1.-smoothstep(1.82,2.35,vPWorld.y));
      #else
        float receiver = (1.-smoothstep(.023,.031,abs(depth-.12)))*(1.-smoothstep(.33,.36,span));
        float spread = 3.8*(1.-smoothstep(.94,1.269,vPWorld.y));
      #endif
      iblIrradiance += laneSky*daylight*facing*receiver*spread*smoothstep(.45,.59,vPWorld.y);
    }
  #endif
  // IMG_2461 and 2800. A broad source of indirect light on the
  // shaded side of each leaf is the opposing limewashed wall. Estimate
  // the projected area on the back face rather than lifting the soil.
  if (ps.trans > 0.) {
    // The end fan at (37.73, +1.39) is beyond the white lane return.
    // Its leaves still receive the open sky of the junction (IMG_2800).
    float hedge = smoothstep(24.8,27.8,station)*(1.-smoothstep(38.2,39.1,station))
      *(1.-smoothstep(2.1,2.85,lateral))
      *smoothstep(.18,.84,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
      *(1.-smoothstep(1.6,2.55,vPWorld.y))*smoothstep(.05,.42,vPWorld.y);
    float backSky = .42+.58*abs(dot(nWorld.xz,vec2(-northAxis.y,northAxis.x)));
    iblIrradiance += laneSky*hedge*ps.trans*(17.+28.*backSky);
  }
  #ifdef ELENA_UNDERPLANT
    // IMG_2342/2540. The clipped lawn crown sees the white return
    // and clay apron. Estimate less bounce inside than on the sprays.
    vec3 standard = vPWorld - vec3(-154.30,1.71,59.95);
    float radius2 = dot(standard,standard);
    if (radius2 < .74*.74) {
      float radius = length(standard*vec3(1.,1.10,1.));
      float crown = (1.-smoothstep(.61,.74,radius))*smoothstep(-.54,-.23,standard.y);
      float tipWeight = smoothstep(.45,.58,radius);
      float facing = dot(nWorld,vec3(.69,-.42,-.59));
      float diffuse = .42+.58*max(facing,-ps.trans*facing);
      float returnLight = (1.1+3.*tipWeight+(2.3+3.1*tipWeight)*ps.trans)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += laneSky*crown*diffuse*returnLight;
    }
    // IMG_2540. The tips hanging over the plaque see the light
    // reflected off the open lawn. Fade into shade at the landing.
    if (vPWorld.y > 2.4 && vPWorld.y < 4.2 && abs(vPWorld.x+157.) < 3.) {
      vec2 foot = vec2(${bo.foot.join(",")});
      vec2 up = normalize(vec2(${bo.toward.join(",")}) - foot);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float lawnSide = dot(offset,vec2(up.y,-up.x));
      float apron = smoothstep(2.7,3.6,along)*(1.-smoothstep(4.22,5.02,along))
        *smoothstep(.16,.72,lawnSide)*(1.-smoothstep(2.45,3.05,lawnSide))
        *smoothstep(2.4,2.74,vPWorld.y)*(1.-smoothstep(3.58,4.2,vPWorld.y));
      // Keep the low wall climber behind the crown in shade.
      apron *= 1.-smoothstep(1.94,2.16,lawnSide)*(1.-smoothstep(2.80,3.02,vPWorld.y));
      float facing = dot(nWorld,vec3(.58,-.76,-.29));
      // IMG_2539/2540. The leaf undersides face the cream wall and
      // sunlit clay. Use a broader, warmer return than the overhead sky.
      float diffuse = .48+.52*max(facing,-ps.trans*facing);
      vec3 reflected = laneSky*vec3(1.61,.84,.78);
      iblIrradiance += reflected*apron*diffuse*(3.1+5.1*ps.trans)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2539. The clipped corner above the raised planter sees the
    // pale kerb and the lane. Retain deep shade by the wall and soil.
    if (vPWorld.y > .45 && vPWorld.y < 1.43 && abs(vPWorld.x+151.43)<.91) {
      vec2 fromDoor = vPWorld.xz-vec2(-153.675,55.486);
      vec2 jamb = vec2(-.85866534,.51253667);
      vec2 laneNormal = vec2(jamb.y,-jamb.x);
      float lateralBed = abs(dot(fromDoor,jamb)+2.074);
      float towardsRim = dot(fromDoor,laneNormal);
      float cornerBed = (1.-smoothstep(.43,.60,lateralBed))
        *smoothstep(.64,.93,towardsRim)*(1.-smoothstep(1.19,1.33,towardsRim))
        *smoothstep(.45,.64,vPWorld.y)*(1.-smoothstep(1.09,1.43,vPWorld.y));
      float towardsTile = .84*dot(nWorld.xz,laneNormal)-.54*nWorld.y;
      float scattered = .46+.54*max(towardsTile,-ps.trans*towardsTile);
      vec3 fromTile = laneSky*vec3(1.34,.96,.78)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += fromTile*cornerBed*scattered*(ps.trans > 0. ? 1.81+4.1*ps.trans : .88);
    }
    // IMG_2196/2287. The five tufts in the narrow garden trough see
    // the 45 cm limewashed bed behind them and the cheek by the steps.
    if (ps.trans > 0. && vPWorld.y < .31 && abs(vPWorld.x+152.33) < .49) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 inward = vec2(-run.y,run.x);
      float acrossBed = abs(dot(entry,run)+1.);
      float depth = abs(dot(entry,inward)+.95);
      float trough = (1.-smoothstep(.345,.38,acrossBed))*(1.-smoothstep(.09,.14,depth))
        *smoothstep(.035,.155,vPWorld.y)*(1.-smoothstep(.26,.31,vPWorld.y));
      float facing = dot(nWorld.xz,.75*inward+.27*run)+.60*nWorld.y;
      float scattered = .35+.65*max(facing,-ps.trans*facing);
      iblIrradiance += laneSky*trough*scattered*ps.trans*(1.2+9.*max(uSunDir.y,0.));
    }
    // IMG_2265 and 2539. The transverse wall shades the short clip.
    // Fade a small lawn return along the taller, lane-facing hedge.
    if (vPWorld.y < 1.58 && abs(vPWorld.x+150.8)<2.25) {
      vec2 origin = vec2(${Js.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Js.axis.along.join(",")}));
      vec2 towardsLane = vec2(-alongBed.y,alongBed.x);
      float s = dot(vPWorld.xz-origin,alongBed);
      float side = dot(vPWorld.xz-origin,towardsLane);
      float hedgeFace = smoothstep(1.87,2.42,s)*(1.-smoothstep(2.68,5.15,s))
        *(1.-smoothstep(.17,.31,abs(side+1.10)))*(1.-smoothstep(1.29,1.58,vPWorld.y));
      float lawnLight = dot(nWorld.xz,towardsLane)*.92-.39*nWorld.y;
      float lawnReturn = hedgeFace*(.40+.60*max(lawnLight,-ps.trans*lawnLight));
      iblIrradiance += laneSky*lawnReturn*(.66+1.4*ps.trans)
        *smoothstep(.10,.29,vPWorld.y)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2197/2799. The seven low shrubs opposite Elena sit 1.15 m
    // beyond the crossing (station 39.07). Keep the soil line dark.
    if (station>39.95 && station<40.95 && lateral<2.55 && vPWorld.y<.74) {
      float west = dot(lanePos,vec2(-northAxis.y,northAxis.x));
      float south = station-39.07232-.0101*west;
      float strip = 1.-smoothstep(.18,.24,abs(south-1.15));
      float shoots = strip*(1.-smoothstep(.52,.59,vPWorld.y));
      // The adjoining round shrubs sit deeper in the same bed.
      // Blend across the last 40 cm of each cut, keeping the gap dark.
      float offset = lateral-(west<0. ? 1.88 : 2.02);
      float ends = (1.-smoothstep(.28,.44,abs(south-1.40)))
        *(1.-smoothstep(.34,.53,offset))*(1.-smoothstep(.55,.74,vPWorld.y));
      float lift = mix(shoots*(4.+3.*ps.trans),ends*(2.6+1.5*ps.trans),
        smoothstep(1.22,1.62,lateral));
      // Provisional wall bounce. Backlit tips transmit only part of it.
      float facingWall = .8*dot(nWorld.xz,northAxis)+.6*nWorld.y;
      float diffuse = .32+.68*max(facingWall,-ps.trans*facingWall);
      iblIrradiance += laneSky*lift*diffuse*smoothstep(.18,.36,vPWorld.y);
    }
  #endif
  // The north gateway opens to a sunlit lawn. IMG_2974 shows a
  // brighter strip past the arch than inside the white passage.
  // Spread low-sun bounce across the fork instead of starting mid-path.
  // Stone, flush covers and turf share the ramp. Keep the deck clear.
  float fork = lowSun*smoothstep(-168.25,-166.95,vPWorld.x);
  float lawn = smoothstep(mix(2.8,.81,fork),mix(7.,6.4,fork),station)
    *(1.-smoothstep(9.8,11.2,station))
    *mix(1.-smoothstep(1.8,3.7,lateral),gateSpread,openGate)
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*groundReturn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
    // Project the short gallery overhang onto the outward hemisphere
    // below the balcony. Use the stepped annexe's actual front edge
    // and interpolate the projected depth between the two slab ends.
    if (vPWorld.x< -190. && vPWorld.x> -195. && vPWorld.z>14. && vPWorld.z<18. &&
        vPWorld.y>=1. && vPWorld.y<3.26) {
      vec2 axis=normalize(vec2(-2.35,1.29));
      vec2 normalOut=vec2(axis.y,-axis.x);
      vec2 pos=vPWorld.xz-vec2(-191.19,14.76);
      float u=dot(pos,axis), v=dot(pos,normalOut);
      float h=3.26-vPWorld.y, d=mix(.16966,.25885,clamp((u+.03352)/4.13403,0.,1.))-max(0.,v);
      if(v>=-.01 && d>0. && dot(normalOut,vPNormal.xz)>.98){
        vec3 a=vec3(-.03352-u,h,0.),b=vec3(4.10051-u,h,0.);
        vec3 c=vec3(b.x,h,d),e=vec3(a.x,h,d);
        float sky=abs(projectedEdge(a,b)+projectedEdge(b,c)
          +projectedEdge(c,e)+projectedEdge(e,a))/3.14159265;
        ps.ao *= 1.-.56*min(1.,sky);
      }
    }
  #endif
  #ifdef ELENA_RAIL
    // The upper shutters still see the courtyard above the hedge.
    // Estimate the low-sun reflection from the opposing white wall,
    // leaving downward faces and the deep soffit in shadow.
    if (lowSun>0. && vPWorld.x< -182. && vPWorld.z<19.) {
      float bank = smoothstep(-196.,-194.,vPWorld.x)*(1.-smoothstep(-184.,-182.,vPWorld.x))
        *smoothstep(8.,10.,vPWorld.z)*(1.-smoothstep(17.,19.,vPWorld.z))
        *smoothstep(1.1,3.55,vPWorld.y)*(1.-smoothstep(5.7,6.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,vec2(.6,.8)))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
    // IMG_2205. The three porch lights sit behind the timber rail.
    // Taper the estimated reflection towards the rear and under the hood.
    if (lowSun>0. && vPWorld.y>3.3 && vPWorld.y<5.5 && vPWorld.z<4.) {
      vec2 axis = ${Gn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Gn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Gn.width},${Gn.width}+.10,along))
        *smoothstep(-.06,.02,depth)*(1.-smoothstep(1.16,1.28,depth))
        *smoothstep(3.3,3.48,vPWorld.y)*(1.-smoothstep(4.95,5.5,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,front))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*porch*receiver*lowSun*(1.-.75*g_sunVis)*mix(1.4,3.8,smoothstep(.08,1.,depth));
    }
    // IMG_2205. Both upper banks on greyShadeHost see the opposite
    // limewash above the parasol and cassette. The dining screen below
    // them stays in deep shade. Restrict the estimated low-sun return
    // to the shallow timber relief on registry edge 38.
    if (lowSun>0. && vPWorld.y>3.2 && vPWorld.y<5.1 &&
        vPWorld.x> -182. && vPWorld.x< -173.) {
      vec2 edge = vec2(-7.72,4.61);
      vec2 axis = normalize(edge);
      vec2 outward = vec2(axis.y,-axis.x);
      vec2 pos = vPWorld.xz-vec2(-174.06,3.53);
      float along = dot(pos,axis);
      float bank = smoothstep(0.,.24,along)*smoothstep(0.,.24,length(edge)-along)
        *(1.-smoothstep(.08,.14,abs(dot(pos,outward))))
        *smoothstep(3.2,3.4,vPWorld.y)*(1.-smoothstep(4.86,5.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,outward))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
  #endif
  // IMG_3169, 3170 and 2205. One estimated sky strip spans the lawn,
  // pool and facing homes. Bound the opening by the courtyard rather
  // than the walking rectangle, which cuts the path before the apron.
  // End the terrace return before the fork, rising patio and gateway.
  // The separate low-sun term on the approach already covers these.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float poolCoverage = (1.-smoothstep(-171.,-168.3,vPWorld.x))
    *(1.-smoothstep(24.,27.,vPWorld.z));
  if (poolCoverage > 0. && station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = poolCoverage*smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
      *smoothstep(-13.,-9.,offsetFromGate)*(1.-smoothstep(24.,30.,offsetFromGate));
    // The gate remains sheltered. Ease the transition toward the south
    // end of the basin, away from the narrow approach between the piers.
    float poolSide = smoothstep(3.,9.,offsetFromGate);
    float openSky = 1.-smoothstep(2.5+4.*poolSide,9.+3.*poolSide,station);
    float reach = openSky*(1.-smoothstep(3.,6.,vPWorld.y));
    float strength = 2.6+1.6*lowSun;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Keep the upper plaster and reverse gate. Below the sill retain
      // contact at grade but let scattered light reach the lower wall.
      float vertical = 1.-smoothstep(.12,.6,abs(vPNormal.y));
      // Narrow the light loss to the contact zone on the pool side.
      // The stucco already includes crevice occlusion and splash wear.
      float wall = vertical*mix(.28+.72*smoothstep(.015,.55,vPWorld.y),
        .46+.54*smoothstep(.015,.23,vPWorld.y),openSky);
      // Clip the empty NW corner of the deck lighting mask. In the
      // direction of the west terrace the traced apron ends at 6.04 m,
      // and the retaining face begins beyond 9.73 m (IMG_2204).
      vec2 fromDeck = vPWorld.xz-vec2(-176.65,20.1);
      vec2 offDeck = abs(fromDeck)-vec2(8.35,9.50);
      float west = dot(fromDeck,vec2(-.54,-.84))-8.35;
      float house = smoothstep(.01,1.,max(west,max(offDeck.x,offDeck.y)));
      strength = mix(reach*strength,wall*(14.+4.*lowSun),house);
    #else
      // Shared diffuse term on grass, stone, iron, coping and basin.
      // Leaves scatter through both faces. Hedge cores and trunks see
      // the broad sky even when their normal misses the strip centre.
      float scattered = ps.trans;
      #if defined(ELENA_UNDERPLANT)
        scattered = max(scattered,.55);
      #endif
      float canopy = smoothstep(.015,.32,vPWorld.y)*scattered;
      cosine = mix(cosine,.34+.66*max(facing,-ps.trans*facing),canopy);
      strength *= reach*(1.+1.8*canopy);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The west and north faces see the opposite two-storey roofline
      // across the court. An infinite facing wall of height h above the
      // receiver intercepts h/sqrt(h*h+d*d) of the upper diffuse field.
      // Provisional 6 m eaves, 30 m span. Keep the reflected wall term
      // below, without also counting the same horizon as open sky.
      vec2 bank = 1.-smoothstep(vec2(-185.,10.),vec2(-181.,12.),vPWorld.xz);
      float terrace = max(bank.x,bank.y)*smoothstep(-196.,-194.,vPWorld.x)
        *(1.-smoothstep(-166.,-164.,vPWorld.x))*(1.-smoothstep(24.6,25.,vPWorld.z))
        *smoothstep(1.,3.,vPWorld.z);
      float h = max(0.,6.-vPWorld.y);
      float skyline = terrace*h*inversesqrt(900.+h*h);
      float blockedSky = patioSkyBlocked(vPWorld,vPNormal);
      strength *= (1.-blockedSky)*(1.-skyline);
    #endif
    iblIrradiance += laneSky*courtMask*cosine*skyArea*strength;
    // IMG_2204/2205, 3169/3170. The strip centre recedes behind the
    // patio leaves. Even there the upper hemisphere sees a broad arc
    // of sky and the opposite limewashed front. Approximate that second
    // diffuse source by a horizontal band fading towards the piers.
    // Weight it towards receivers in shadow, preserving the sun gradient.
    float shaded = 1.-clamp(g_sunVis,0.,1.);
    float band = courtMask*reach*(.16+.84*shaded);
    float horizon = max(0.,.5+.5*nWorld.y);
    float diffuseArc = horizon*(.62+.38*cosine);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Restrict the return to lower outward faces. Retain dark soffits.
      diffuseArc *= vertical*smoothstep(.01,.22,vPWorld.y)*max(0.,facing);
    #elif defined(ELENA_UNDERPLANT)
      // The clipped hedge core represents many leaf orientations.
      // Keep the soil line and the self-shadow on downward leaves.
      diffuseArc += smoothstep(.01,.31,vPWorld.y)*(.72+.56*horizon);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Only the upper half of the broad return sees the sky.
      diffuseArc *= .5+.5*(1.-blockedSky)*(1.-skyline);
    #endif
    vec3 returnTint = mix(vec3(1.,.95,.83),vec3(1.,.91,.80),lowSun);
    iblIrradiance += returnTint*uBounce*band*diffuseArc*(2.45+1.45*lowSun);
  }
  #ifdef ELENA_LIME
    // IMG_2202 / 2361. Above the courtyard the sun reaches the upper
    // storey and the two returns. Fade at the eaves and at the garden edge.
    float upper = smoothstep(2.25,3.65,vPWorld.y)*(1.-smoothstep(5.8,6.8,vPWorld.y));
    float returns = smoothstep(8.8,9.35,east)*(1.-smoothstep(17.6,18.4,east))
      *smoothstep(.85,1.18,across)*(1.-smoothstep(1.85,2.35,across));
    iblIrradiance += upper*laneSky*returns*(18.+20.*max(0.,dot(nWorld,uSunDir)));
    // The lime wall beyond the east bed faces the lane. Only its exposed
    // upper course receives unobstructed sky (IMG_2203).
    float lime = (1.-smoothstep(.58,1.15,abs(east+10.5)))
      *(1.-smoothstep(2.1,3.4,across))*smoothstep(1.8,2.65,vPWorld.y)
      *(1.-smoothstep(3.25,4.1,vPWorld.y));
    iblIrradiance += laneSky*lime*(23.+26.*max(0.,dot(nWorld.xz,axis)));
  #endif
  // Beyond the two garden courts, the plaster and clay ridge sit above
  // the shade probes. Include the actual ridge and soffit, not just the
  // frontage. Taper the fill below the shutters and outside the roof.
  float farWall = smoothstep(34.9,36.,east)*(1.-smoothstep(38.65,39.25,east))
    *(1.-smoothstep(2.55,3.1,across))*smoothstep(2.85,4.4,vPWorld.y)
    *(1.-smoothstep(7.05,7.4,vPWorld.y));
  iblIrradiance += laneSky*farWall*(24.+27.*max(0.,dot(nWorld,uSunDir)));
  if (inside > 0.) {
    float wallFacing = 1.-abs(nWorld.y);
    float litEnd = smoothstep(3.7,8.9,east);
    vec3 returnLight = mix(laneSky, plaster, litEnd);
    float headroom = smoothstep(.0,.57,ceiling);
    float wallFill = wallFacing * (6.+19.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (2.+23.*fan);
    iblIrradiance += returnLight * inside * (wallFill + vec3(1.,.86,.68)*soffit) * (.38+.62*fill) * occ;

    // Contact at the two raised thresholds. Derive depth from the wall
    // plane, leaving the central tile field free of wall occlusion.
    float foot = exp(-13.*max(vPWorld.y-.487,0.))*smoothstep(1.37,1.65,across);
    foot *= 1.-.72*thresholdFloor;
    float jamb = smoothstep(.75,.94,-edge);
    float seam = exp(-12.*abs(edge))*max(-nWorld.y,0.);
    iblIrradiance *= 1.-inside*(.39*foot+.20*jamb+.27*seam);
    // The sky probes sit behind the deep reveals. Return the solid angle
    // of the lit passage to the specular term on the inward-facing doors.
    pSkyVis = max(pSkyVis, inside*wallFacing*(.48+.21*fill));

    // A room-sized white reflector is missing from the outdoor cube map.
    // Restrict this lobe to the pendant and the recessed varnish and iron.
    float lamp = (1.-smoothstep(.15,.27,length(vec2(east-2.6,across))))
      * smoothstep(2.38,2.45,vPWorld.y)*(1.-smoothstep(3.03,3.05,vPWorld.y));
    float bays = smoothstep(1.59,1.68,across)*(1.-smoothstep(2.48,2.63,vPWorld.y))
      * smoothstep(.48,.58,vPWorld.y)*(1.-smoothstep(5.2,5.5,east));
    // The passage mask fades before the backs of the deep bays. Treat
    // their reveal and upward-facing sill as a separate light receiver,
    // retaining contact shadow where the horizontal tiles meet the door.
    float recess = smoothstep(1.64,2.38,across)*(1.-smoothstep(2.59,2.78,across))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east))
      *smoothstep(.4,.48,vPWorld.y)*(1.-smoothstep(2.46,2.72,vPWorld.y));
    float tileReturn = smoothstep(1.56,1.77,across)*max(nWorld.y,0.)
      *(1.-smoothstep(.49,.6,vPWorld.y))*smoothstep(.41,.48,vPWorld.y)
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    float lip = (1.-smoothstep(.025,.068,abs(edge)))*wallFacing
      *smoothstep(.39,.423,vPWorld.y)*(1.-smoothstep(.487,.51,vPWorld.y))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    iblIrradiance += returnLight*(recess*(5.+7.*wallFacing)*(1.-.55*foot)
      +tileReturn*(13.-7.*jamb)+lip*17.);
    // The deeply shaded side reveals frame bright jambs in IMG_2520.
    // Attenuate reflected light as less of the two portals is visible.
    float reveal = smoothstep(1.64,1.88,across)*(1.-smoothstep(2.16,2.58,across));
    iblIrradiance *= 1.-.56*reveal*wallFacing*inside*(1.-litEnd);
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
      float north = dot(rel,vec2(-axis.y,axis.x));
      float doorway = smoothstep(3.55,4.49,east)*(1.-smoothstep(5.10,6.06,east))
        *smoothstep(1.54,1.65,north)*(1.-smoothstep(2.58,2.63,north))
        *smoothstep(.40,.49,vPWorld.y)*(1.-smoothstep(2.44,3.02,vPWorld.y));
      float setback = smoothstep(1.66,2.59,north);
      #ifdef ELENA_JAMB
        float reflected = (14.-7.*setback)*(.58+.42*wallFacing);
      #elif defined( ELENA_LANDING )
        float reflected = 5.*max(nWorld.y,0.)*(1.-setback);
      #else
        // Preserve the darker seeded inset boards and catch the edge
        // of the raised rails without lifting the glazing or the brass.
        float reflected = vPSeed < 0. ? 0. : 1.7*setback*wallFacing;
      #endif
      iblIrradiance += returnLight*doorway*reflected*(1.-.42*foot);
    #endif
    // IMG_2520. The shutters are recessed behind the white jamb.
    // Cut the view of the sky smoothly into both openings.
    float shade = (1.-smoothstep(.39,.46,abs(east-6.55)))
      *smoothstep(1.65,1.78,across)*(1.-smoothstep(1.94,2.04,across))
      *smoothstep(1.34,1.43,vPWorld.y)*(1.-smoothstep(2.45,2.50,vPWorld.y));
    iblIrradiance *= 1.-.73*shade;
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    if (hardware > 0.) {
      float depth = smoothstep(1.79,2.55,across);
      iblIrradiance += returnLight*hardware*(3.+14.*depth+6.*lamp);
      #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
        vec3 ray = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
        float portal = pow(min(1.,abs(dot(ray.xz,axis))),mix(32.,6.,material.roughness));
        float litPanel = .28+.72*max(0.,1.-abs(ray.y));
        // A side-on panel sees the jamb rather than the full portal.
        float facingEye = abs(dot(geometryNormal,geometryViewDir));
        float aperture = mix(.045,1.,smoothstep(.23,.78,facingEye));
        float gloss = litPanel*(1.7+3.*lamp)+portal*(12.-8.*depth);
        vec3 sheen = hardware*returnLight*gloss*mix(aperture,1.,lamp);
        radiance += sheen;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += sheen;
        #endif
      #endif
    }
  }
  // The upper garden is open to the sky. Modulate the scattered fill
  // under the crowns in world space so it stays fixed as the camera turns.
  float bed = smoothstep(-4.12,-3.47,east)*(1.-smoothstep(-2.3,-.6,east));
  bed *= (1.-smoothstep(1.64,2.45,across))*(1.-smoothstep(3.65,4.35,vPWorld.y));
  float yard = garden + court*(1.-smoothstep(3.2,4.3,vPWorld.y));
  if (bed+yard > 0.) {
    vec2 shadowUV = vPWorld.xz - vPWorld.y*uSunDir.xz/max(.35,uSunDir.y);
    float gaps = smoothstep(.32,.74,.68*vnoise2(shadowUV*3.)+.32*vnoise2(shadowUV*11.));
    float lift = smoothstep(.25,2.2,vPWorld.y);
    float facing = .44+.56*max(dot(nWorld,uSunDir),0.);
    float canopy = (1.+gaps*2.4)*facing*(.4+.6*lift);
    float upperWall = smoothstep(.76,1.86,vPWorld.y)*(1.-smoothstep(2.,2.4,vPWorld.y));
    // Keep the bright wall behind the comparatively shaded crown.
    float treeShade = smoothstep(2.,2.62,vPWorld.y);
    iblIrradiance += laneSky * bed * ((9.+canopy*23.)*(1.-.84*treeShade)+upperWall*15.);
    iblIrradiance *= 1.-.59*bed*(1.-smoothstep(.26,.73,vPWorld.y));
    iblIrradiance += plaster * yard * (3.+canopy*17.);
  }
  // Saucer and canopy shadow for the pair at the arch and the four
  // white beds on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    // Distance to the rectangular plinth, including the four corners.
    // The two rows are staggered. Select the nearer row by side.
    vec2 plinth = vec2(.339,.198);
    vec2 front = side<0. ? vec2(9.55,-.91) : vec2(10.08,.92);
    vec2 rear = side<0. ? vec2(11.15,-.93) : vec2(11.55,.94);
    float distBed = min(length(max(abs(q-front)-plinth,vec2(0.))),
                        length(max(abs(q-rear)-plinth,vec2(0.))));
    float contact = max(1.-smoothstep(.18,.39,largePot),1.-smoothstep(0.,.135,distBed))
      *(1.-smoothstep(.41,.56,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,distBed+.22));
    iblIrradiance *= 1.-.77*contact-.66*shade*lowerLeaves;
  }
#else
  float pSkyVis = 1.0;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  float specOcc = mix( 1.0, smoothstep( 0.05, 0.6, pSkyVis ), 0.92 );
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * specOcc;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * specOcc;
  #endif
#endif
`;function T0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new _h({...o,clearcoat:1}):new Ah(o);return e.shadowSide=uo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Q0.uTime,n.uniforms.uWind=Q0.uWind,n.uniforms.uSunDir=Q0.uSunDir,n.uniforms.uSunColor=Q0.uSunColor,n.uniforms.uBounce=Q0.uBounce,n.uniforms.uProbeOn=Q0.uProbeOn,n.uniforms.uProbeA=Q0.uProbeA,n.uniforms.uProbeB=Q0.uProbeB,n.uniforms.uProbeC=Q0.uProbeC,n.uniforms.uProbeD=Q0.uProbeD,n.uniforms.uProbeOrigin=Q0.uProbeOrigin,n.uniforms.uProbeSize=Q0.uProbeSize,n.uniforms.uPcss=Q0.uPcss,n.uniforms.uFlash=Q0.uFlash,n.uniforms.uCoverA=Q0.uCoverA,n.uniforms.uCoverB=Q0.uCoverB,n.uniforms.uGroundBounce=Q0.uGroundBounce,n.uniforms.uSkyWarm=Q0.uSkyWarm,t.uniforms)for(const x of Object.keys(t.uniforms))n.uniforms[x]=t.uniforms[x];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${i3}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",a=s||t.key==="painted"||t.key==="timberDark"?l3:"";let r=n.fragmentShader;r=r.replace("#include <common>",`#include <common>
${c3}
${a}
${t.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const d=s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+h3;r=r.replace("#include <lights_fragment_maps>",d?`#define ${d}
`+u:u),r=r.replace("#include <opaque_fragment>",`
      {
        vec2 hallAxis = uCoverA[0].zw;
        vec2 viewer = cameraPosition.xz - uCoverA[0].xy;
        vec2 crossAxis = vec2(-hallAxis.y,hallAxis.x);
        vec2 aperture = uCoverB[0].xy;
        float viewerA = dot(viewer,hallAxis);
        float adapted = (1.-smoothstep(aperture.x-.7,aperture.x+1.4,abs(viewerA)))
                      * (1.-smoothstep(aperture.y,aperture.y+1.,abs(dot(viewer,crossAxis))))
                      * (1.-smoothstep(uCoverB[0].z-.25,uCoverB[0].z,cameraPosition.y));
        if(adapted>0.){
          vec2 delta = vPWorld.xz-cameraPosition.xz;
          float travel = dot(delta,hallAxis);
          float beyond = abs(travel)-max(0.,aperture.x-sign(travel)*viewerA);
          float lengthAir = max(0.,beyond-1.)*length(delta)/max(.1,abs(travel));
          float scatter = 1.-exp(-.004*lengthAir);
          vec3 daylight = mix(vec3(10.,11.,12.),vec3(8.,6.4,4.5),uSkyWarm);
          outgoingLight = mix(outgoingLight,daylight,adapted*scatter);
        }
      }
      #include <opaque_fragment>`),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>t.key,e}function l0(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $n(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function I(t,o,e){return o+(e-o)*t()}function H0(t,o,e){const[n,s]=de(t,o);return new tt(n,e,s)}const we=t=>[t.x,t.y,t.z];function $t(t,o,e,n,s=n,a=6){const r=e.clone().sub(o).normalize(),d=r.clone().cross(Math.abs(r.y)>.9?new tt(1,0,0):new tt(0,1,0)).normalize(),l=r.clone().cross(d),u=x=>d.clone().multiplyScalar(Math.cos(x*2*Math.PI/a)).addScaledVector(l,Math.sin(x*2*Math.PI/a));for(let x=0;x<a;x++){const w=u(x),i=u(x+1);if(a>=6&&n>=.01)for(const[c,f,h]of[[o,n,-1],[e,s,1]]){const p=we(r.clone().multiplyScalar(h)),g=t.vertex(we(c),p,0,0),b=v=>t.vertex(we(c.clone().addScaledVector(v,f)),p,v.dot(d)*f,v.dot(l)*f);t.tri(g,b(h>0?w:i),b(h>0?i:w))}t.quad(we(o.clone().addScaledVector(w,n)),we(o.clone().addScaledVector(i,n)),we(e.clone().addScaledVector(i,s)),we(e.clone().addScaledVector(w,s)))}}const es=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function Vr(t,o,e,n){function s(l,u,x){e(l,u,.005,.0015,3);const w=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+u.x*.9,f=i%2===0||o>=.75,h=.06+t()*.085,p=.023+t()*.025,g=.035+t()*.086,b=.045+t()*.075,v=w+.18*t();f&&n(l.clone().lerp(u,i/10),c,h,p,g,b,v)}if(x&&t()<.34)for(let i=0;i<6;i++)n(u,i*1.047,.044,.03,.055+t()*.029,.025,x)}function a(l,u,x,w,i=0){for(let c=0;c<8;c++){const f=c*2.4+u,h=l.clone().add(es(f,w*.58,x*(.34+t()*.31)));e(l,h,.017,.006,5);for(let p=0;p<5;p++){const g=f+p*.91-1.82,b=h.clone().add(es(g,w*(.34+t()*.45),x*(.08+t()*.35)));s(h,b,i)}}}function r(l,u,x,w){e(l,u,.026,.017),e(u,x,.018,.009);for(let i=0;i<8;i++){const c=x.clone().lerp(u,t()**2),f=c.clone().add(es(2.4*i,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let h=0;h<4;h++)s(f,f.clone().add(es(h*1.57,.12+t()*.15,t()*.43-.22)),w)}}function d(l,u,x){e(l,u,.133,.085,9);for(const w of x)e(u,w,.078,.051,9);for(let w=0;w<13;w++){const i=x[w%x.length],c=i.clone().add(es(w*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(es(w*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,f,.03,.013);for(let h=0;h<12;h++){const p=f.clone().add(es(h*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let g=0;g<6;g++)s(p,p.clone().add(es(g,.28,t()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:d}}const t2=new tt(0,1,0),R1=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function d3(t,o){const e=new ro;e.name="W1-planting";let n=l0(3090);const s=new W0,a=new W0,r=new W0;function d(p,g,b,v,y,z,k,m=2){const M=R1(g+Math.PI/2,1,0),S=R1(g,b,y);s.seed=k;const P=M.clone().multiplyScalar(8e-4);let A=[p.clone().sub(P),p,p.clone().add(P)];for(let E=1;E<=m;E++){const _=E/m,G=p.clone().addScaledVector(S,_).addScaledVector(t2,-z*_*_),T=v*(.035+.965*Math.sin(_*Math.PI)**.64),D=G.clone().addScaledVector(t2,-.24*T),W=[D.clone().addScaledVector(M,-T),G,D.clone().addScaledVector(M,T)];for(let q=0;q<2;q++)s.quadUV(we(A[q]),we(W[q]),we(W[q+1]),we(A[q+1]),[q/2,(E-1)/m],[q/2,_],[(q+1)/2,_],[(q+1)/2,(E-1)/m]);A=W}}const{climber:l,shrub:u,tree:x}=Vr(()=>n(),o,(p,g,b,v,y)=>{if($t(a,p,g,Math.max(b,.007),Math.max(v,.0035),y),y===5&&p.y<.69)for(let z=1;z<=6;z++)d(p.clone().lerp(g,z/7),z*2.4+g.z,.118,.052,.095,.064,.29)},(p,g,b,v,y,z,k)=>{const m=k>.7?.93:p.y>1.55?1.57:1.17;d(p,g,b*m,v*m,y,z*m,k)});for(let p=11.82;p<25.6;p+=.245+n()*.1)u(H0(p,-1.31,.678),p,.59+.19*n(),.22);n=l0(4094428816);for(const[p,g,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=H0(p,-1.76,.67);for(let y=-2;y<=2;y++){const z=v.clone().lerp(H0(p+y*.38,-1.68,.69+g),.62),k=H0(p+y*.43,-1.73+n()*.14,.67+g+n()*.37);l(v,z,k,b)}}n=l0(3092);for(let p=-3;p<=3;p++)l(H0(28.25,-1.76,.68),H0(28.25+p*.18,-1.8,1.46),H0(28.25+p*.41,-1.69,1.87+.17*n()),.91);n=l0(3685289768);for(const p of[19.13,23.93,24.33]){const g=H0(p,-1.4,1.43+n()*.35);$t(a,H0(p+.09,-1.39,.67),g,.038,.023);for(let b=0;b<23;b++)d(g,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=l0(687629809);const w=H0(7.5,-2.03,2.36);$t(r,H0(7.26,-1.85,1.37),w,.165,.121,9);for(let p=0;p<17;p++){const g=p*2.4,b=w.clone().add(R1(g,.48,.71-p*.056));$t(a,w,b,.026,.015);for(let v=-8;v<=8;v++)d(b,g+v*.123,.69-.003*v*v,.047,.75-p*.044,.25+n()*.31,.33+n()*.29,4)}n=l0(2770714907);for(let p=6.57;p<8.82;p+=.31)u(H0(p,-1.3,1.38),p,.19,.24,.81);n=l0(724199201);const i=H0(11.84,-1.65,1.31);$t(r,H0(11.82,-1.54,.684),i,.14,.109,9);for(let p=0;p<19;p++){const g=p*2.4,b=.63+.15*n(),v=.95-.032*p;let y=i;for(let z=1;z<=20;z++){const k=z/20,m=i.clone().add(R1(g,b*k,v*k-.38*k*k));if($t(a,y,m,.009,.007,3),z>=3)for(const M of[-1,1])d(m,g+M*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);y=m}}n=l0(1164211280);for(const p of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(H0(p,-1.53,.68),p,(p<14?1.51:.91)+.39*n(),.35,p<13?.81:.91);n=l0(3090);for(const p of[12.03,12.57,13.07,13.62,14.07])u(H0(p,-1.43,.68),p,1.39+n()*.38,.29);n=l0(1925033327);const c=H0(13.43,2.26,2.57);x(H0(13.75,2.33,0),c,[H0(13.04,2.37,3.15),H0(13.79,2.13,2.96),H0(13.39,1.76,3.34)]);const f=T0({key:"W1-garden",translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float t=vPSeed;
  vec3 c=mix(vec3(.033,.105,.018),vec3(.26,.43,.095),t);
  if(t>.7) c=mix(vec3(.034,.11,.047),vec3(.54,.55,.25),smoothstep(.24,.36,abs(uv.x-.5)));
  if(t>.77) c=t>.86?vec3(.59,.026,.16):vec3(.32,.29,.64);
  float vein=1.-smoothstep(.0,.028,abs(uv.x-.5));
  s.albedo=c*(.61+.39*uv.y+.19*vein+.20*vnoise(wp*51.));
  s.trans=.62; s.rough=.62; s.height=.00055*vein;
  return s;
}`});f.side=uo;const h=new B0(s.build(),f);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,e.add(h);for(const[p,g,b]of[["W1-bark",a,t.bark],["W1-palmBark",r,t.palmBark]]){const v=new B0(g.build(),b);v.name=p,v.castShadow=v.receiveShadow=!0,e.add(v)}return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof B0&&p.geometry.dispose();f.dispose()},e}const xr=Z0(de(0,0),[22.77,45.73]),Us=(t,o=0)=>ct(xr,t,-o);function is(t,o){const[e,n]=z0(xr,t,o);return[e,-n]}const ls=t=>.85-.04*Oe((t-2)/42,0,1),Qn=[1.35,2.8],Ra=Qn[0]-.38,br=t=>{const o=Oe((1.56-t)/.56,0,1);return Qn[0]-(Qn[0]-Ra)*o*o},al=(t,o)=>be(t)-.39*Oe((o-1)/4.3,0,1);function f3(t,o){const[e,n]=is(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,a]=Nr(t,o);if(s>=br(a)&&s<=Qn[1]&&a>=1&&a<=5.3)return al(s,a);if(s<=0&&Math.abs(a)<=1)return ls(e)}if(n<=1.85||Ko(t,o)[0]<=2&&e<2)return ls(e)}}function u3(t,o){const[e,n]=is(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[r,d]=Ko(t,o);return r<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[s,a]=Nr(t,o);return s<=.05&&Math.abs(a)<.76||s>br(a)+.2&&s<Qn[1]-.2&&a>.65&&a<5.05}const Jn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],p3=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],zi=t=>ih.find(o=>o.id===t),_e=zi("north-pool-gateway-patio"),un=zi("north-pool-gateway-planter"),xs=zi("north-pool-gateway-west-bed"),Ze=_e.rise,e2=_e.face.thickness,lc=t=>(t.face.height??t.rise)+t.face.coping.height,_1=hr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,Qa=t=>Mo(t.outline)>0?1:-1,A1=(t,o)=>di(t,o),pn=ch(_e)[0],fn=Z0(pn.foot,pn.up),Un={r:.14,across:pn.width/2+.14,front:-.06,back:pn.run+.05},h1=_e.insetSteps[0],ns=A1(_e,h1.edge),kn={...h1,run:(h1.risers-1)*h1.tread,width:ns.length},nr=Z0([(ns.a[0]+ns.b[0])/2-ns.n[0]*kn.run,(ns.a[1]+ns.b[1])/2-ns.n[1]*kn.run],ns.n);function rl(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((s,a)=>s-a)){const s=A1(t,n);n!==e+1&&o.push([s.a]),o[o.length-1].push(s.b),e=n}return o}function d1(t,o){const e=n=>{const[s,a]=t[n],[r,d]=t[n+1],l=Math.hypot(r-s,d-a);return[-(d-a)/l,(r-s)/l]};return t.map(([n,s],a)=>{const r=e(Math.max(0,a-1)),d=e(Math.min(t.length-2,a)),l=[r[0]+d[0],r[1]+d[1]],u=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*u,s+l[1]*u]})}const cl=rl(_e).map(t=>{const{inset:o,depth:e}=_e.planting,n=Qa(_e),s=.1,a=(u,x)=>{const w=Math.hypot(x[0]-u[0],x[1]-u[1]);return[u[0]+(x[0]-u[0])*s/w,u[1]+(x[1]-u[1])*s/w]},r=t[t.length-1];Math.hypot(r[0]-xs.outline[0][0],r[1]-xs.outline[0][1])<.002&&(t=[...t,xs.outline[1]]);const d=t.length,l=[a(t[0],t[1]),...t.slice(1,-1),a(t[d-1],t[d-2])];return[...d1(l,n*(o-e/2)),...d1(l,n*(o+e/2)).reverse()]}),Hc=He.furniture.filter(t=>t.id.startsWith("station-")),Va=He.climbers.find(t=>t.id==="gateway-patio-climber"),y1=.14,za={length:1.8,width:.9},m3=He.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),yr=Lh.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=Jn.find(r=>r.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],s=Z0(e,[n[0]-e[0],n[1]-e[1]]),a=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:s,length:a,windows:t.parts.map(r=>({at:r.along,width:r.width??.95})),door:m3.find(r=>{const[d,l]=z0(s,...r.at);return Math.abs(l)<.1&&d>0&&d<a})}}),Yc=Jn.find(t=>t.id==="6265201UF1366N_part1").ring,[,f1,M1]=Yc,C1=Z0(f1,[M1[0]-f1[0],M1[1]-f1[1]]),v3={frame:C1,width:z0(C1,...M1)[0],depth:(z0(C1,...Yc[5])[1]+z0(C1,...Yc[6])[1])/2},il=(t,o)=>Math.hypot(t[0]-f1[0],t[1]-f1[1])<.001&&Math.hypot(o[0]-M1[0],o[1]-M1[1])<.001,g3=_e.edges.flatMap((t,o)=>t.kind==="house"?[A1(_e,o)]:[]),ll=(t,o)=>il(t,o)||g3.some(e=>Ps(...t,...e.a,...e.b)<.05&&Ps(...o,...e.a,...e.b)<.05),L1=[..._e.outline,...un.outline,...xs.outline,..._1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),Si=(t,o)=>t>L1[0]-.5&&t<L1[2]+.5&&o>L1[1]-.5&&o<L1[3]+.5,o2=Math.min(..._1.map(t=>t[0]))-.3,n2=(t,o)=>Si(t,o)&&(ye(t,o,_e.outline)||ye(t,o,un.outline)||ye(t,o,xs.outline)||ye(t,o,_1)),hl=(t,o)=>{const[e,n]=z0(nr,t,o);return e>=0&&e<kn.run&&Math.abs(n)<=kn.width/2?e:void 0};function w3(t,o){if(!Si(t,o))return;const e=hl(t,o);if(e!==void 0)return Ze*(Math.floor(e/kn.tread)+1)/kn.risers;if(!ye(t,o,_e.outline))return;const[n,s]=z0(fn,t,o);if(n>=0&&n<pn.run&&Math.abs(s)<=pn.width/2)return pn.riser*(Math.floor(n/pn.stair.tread+1e-9)+1);for(const{frame:a,door:r}of yr)if(r!=null&&r.step){const[d,l]=z0(a,t,o),[u]=z0(a,...r.at);if(l>-.36-y1&&Math.abs(d-u)<r.width/2+.1)return Ze+r.step}return Ze}const hs=.2,x3=_e.edges.flatMap((t,o)=>{if(t.open||o===_e.openings[0].edge||o===h1.edge)return[];const{a:e,b:n,n:s}=A1(_e,o),a=t.kind==="house"?0:e2/2;return[{a:[e[0]+s[0]*a,e[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(t.kind==="house"?.14+y1:e2/2)+hs}]}),b3={a:ct(fn,Un.front+Un.r,Un.across),b:ct(fn,Un.back,Un.across),r:Un.r+hs},y3=[...x3,b3],hc=(t,o,e,n)=>ye(t,o,e)||e.some((s,a)=>Ps(t,o,...s,...e[(a+1)%e.length])<n);function M3(t,o){if(!Si(t,o))return;const e=ye(t,o,_e.outline)||hl(t,o)!==void 0;if(hc(t,o,xs.outline,hs)||hc(t,o,un.outline,hs)||y3.some(n=>Ps(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return k3(t,o)?!0:void 0;if(cl.some(n=>hc(t,o,n,hs-.05)))return!1;for(const n of Hc){const[s,a]=z0(Z0(n.at,dl(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(s)<za.length/2+.1+hs&&Math.abs(a)<za.width/2+.6+hs)return!1}else if(Math.hypot(s,a)<.28+hs)return!1}return!0}const dl=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],s2=A1(un,35),k3=(t,o)=>ye(t,o,_1)&&Ps(t,o,...s2.a,...s2.b)>1.2,Vn=.5,Ds=6.19;function z3(t,o){const e=[],n=([T,D],W)=>[T,W,D],s=(T,D,W)=>n(ct(t,T,D),W),a=(T,D,W)=>n(ct(o,T,D),W),r=En.steps.width/2,d=En.steps.risers[0],l=En.steps.end,u=wa.planter.ring,x=u.reduce((T,D,W)=>D[1]>u[T][1]?W:T,0),w=u.slice(x+1).map(T=>n(T,0)),i=w[0],c=w[w.length-1],f=s(d,-r,0),h=s(l,-r,Vn),p=s(Ds,-r,Vn),g=s(Ds,r,Vn),b=a(fe.end,fe.across[1],Vn),v=a(fe.end,1.05,Vn),y=[-139.4,Vn,99.8],z=[-141.1,0,99.8],k=s(Ds+1.6,-r,0),m=(T,D,W,q)=>e.push([T,D,W],[T,W,q]);m(f,h,y,c);for(let T=1;T<w.length;T++)e.push([w[T],y,w[T-1]]);e.push([i,y,v]),m(h,p,z,y),e.push([p,k,z],[z,v,y]);const M=n(qn(Ve,-1),be(Ve)),S=34.18,P=n(qn(S,-1),be(S)),A=n(qn(S,-1.45),0);e.push([z,M,v],[z,A,M],[M,A,P]),m(i,v,b,a(.62,fe.across[1],0));const E=s(l,r,Vn),_=s(Ds,1.6,0);m(h,E,g,p),m(p,g,s(Ds+1.6,r,0),k),m(E,g,_,s(d,r,0)),e.push([g,_,s(Ds+1.6,r,0)]);const G=e.map(([T,D,W])=>{const q=D[0]-T[0],j=D[2]-T[2],R=W[0]-T[0],C=W[2]-T[2],V=q*C-j*R,O=D[1]-T[1],N=W[1]-T[1],$=(j*N-O*C)/V,U=(O*R-q*N)/V,H=Math.hypot($,1,U),B=[$/H,1/H,U/H];return{a:T,b:D,c:W,dx:q,dz:j,ex:R,ez:C,det:V,normal:B}});return{height(T,D){if(!(T<-146||T>-135||D<87||D>102))for(const{a:W,b:q,c:j,dx:R,dz:C,ex:V,ez:O,det:N}of G){const $=((T-W[0])*O-(D-W[2])*V)/N,U=((D-W[2])*R-(T-W[0])*C)/N;if($>=-1e-8&&U>=-1e-8&&$+U<=1+1e-8)return(1-$-U)*W[1]+$*q[1]+U*j[1]}},draw(T){for(const{a:D,b:W,c:q,det:j,normal:R}of G){const C=V=>T.vertex(V,R,V[0],V[2]);T.tri(C(D),C(j<0?W:q),C(j<0?q:W))}}}}const S3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],P3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Pi=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],I3=p3;function a2(t){const[o,e,n,s]=wi(t);return(a,r,d=0)=>{if(a<o-d||a>n+d||r<e-d||r>s+d)return!1;if(ye(a,r,t))return!0;if(d>0){for(let l=0,u=t.length-1;l<t.length;u=l++)if(Ps(a,r,...t[u],...t[l])<d)return!0}return!1}}function fl(t){const o=t.water,e=As.area(o.map(([s,a])=>new Me(s,a)));if(!Number.isFinite(e)||!e||o.some(([s,a],r)=>{const[d,l]=o[(r+1)%o.length],[u,x]=o[(r+2)%o.length];return d===s&&l===a||u===s&&x===a}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:a2(n),apron:a2(t.deck)}}const bs=fl({id:"north",centre:[-176.66,20.09],water:I3,deck:S3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),$r=fl({id:"middle",centre:[-128.57,91.95],water:P3,deck:Pi,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),_3=bs.wet,A3=$r.wet;function Mr(t,o){return bs.apron(t,o)||$r.apron(t,o)}function ul(t){function o(n,s){t.beginPath();for(const[a,r]of n)t.lineTo(a,r);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function G3(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=ul(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");t.restore()}let dc;const pl=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ml(){if(dc)return dc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=ul(o);for(const[r,d,l,u]of[[0,-189,8,bs],[1024,-141,80,$r]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,r-d*e,-l*e),o.lineJoin="round",!r){const x=hr.surfaces.find(w=>w.id==="north-pool-lawn");n(x.outline,"#004000");for(const w of hr.surfaces)if(w.finish==="crazy-paving"){w.outline&&n(w.outline,"#400000");for(const i of w.lines??[]){o.beginPath();for(const[c,f]of i)o.lineTo(c,f);s(w.width,"#400000")}}}G3(o,u),o.restore()}const a=new P1(t);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=g1,dc=a,a}const[fc,r2]=fo.gateway.points,t1=Z0(fo.lane.from,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),u1=Z0(fc,[r2[0]-fc[0],r2[1]-fc[1]]),vl=-z0(u1,t1.ox,t1.oz)[1]/(u1.cx*t1.ax+u1.cz*t1.az),$e=Z0(ct(t1,vl,0),[u1.cx,u1.cz]),ne=Z0(bo.foot,[bo.toward[0]-bo.foot[0],bo.toward[1]-bo.foot[1]]),ce=.6,xo=bo.end,_o=bo.risers,{foot:uc,toward:c2}=En.steps,G1=Z0(uc,[c2[0]-uc[0],c2[1]-uc[1]]),Xe=Z0(Js.axis.origin,Js.axis.along),kr={id:"elena-south",name:"Calle Elena (south)",pts:V2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Zo=Z0(fe.foot,[fe.toward[0]-fe.foot[0],fe.toward[1]-fe.foot[1]]),gl=z3(G1,Zo),Ii=15.8,ja=[-154.45,99.4],zr=ct(Zo,Ii,0),Te=Z0(ja,[zr[0]-ja[0],zr[1]-ja[1]]),Co=Math.hypot(zr[0]-ja[0],zr[1]-ja[1]),wl={id:"eva-west",name:"Calle Eva",pts:[kr.pts[kr.pts.length-1],fe.foot,ct(Zo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},xl={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ja],hw:.85,front:2.3,walk:[0,99],kind:2},nn=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[fo.lane.from,fo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},kr,xl,wl],D0=Z0(ho.frame.origin,ho.frame.along),Oo=ho.frame.length,O0=ho.frame.halfWidth,j0=ho.level.rise,Yn=j0+2.65,Mn=.087,k1=.94,ta=.94,Ca=ho.doors.map(t=>{const o=Math.max(t.along,ho.level.rampLength+ta+.26+t.width/2),e=t.width/2+.26+ta/2;return{...t,along:o,bays:[o-e,o+e]}});function Xc(t,o,e=0){return Math.abs(o)<=O0+k1-e&&Ca.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<ta/2-e))}const F1=Ha.points.map(([t,o])=>z0(D0,t,o)),Ee={a0:Oo,a1:(F1[0][0]+F1[1][0])/2,hw:Math.abs(F1[0][1]-F1[1][1])/2},T3={a0:-1.6},oo={a0:Ee.a1,a1:Ee.a1+5,hw:1.7,path:.95},Ue=Z0([-170.75,68.45],[.3,.954]),on=1.15,Lo=7.4,xe=1.45,hn=ce+2.85,Zc=[-176.66,20.09],Kc=[-128.57,91.95],E3=-.16,se={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Io=[{id:"walk-apron",f:D0,a0:T3.a0,a1:.02,c0:-O0,c1:O0,kind:1,y:0},{id:"walkway",f:D0,a0:0,a1:Oo,c0:-O0,c1:O0,kind:2,y:j0},{id:"walk-court",f:D0,a0:Ee.a0,a1:Ee.a1,c0:-Ee.hw,c1:Ee.hw,kind:2,y:j0},{id:"miguel",f:Ue,a0:0,a1:Lo,c0:-xe,c1:xe,kind:2,y:ce},{id:"junction",f:Z0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:D0,a0:oo.a0,a1:oo.a1-.5,c0:-.95,c1:oo.path,kind:1,y:j0},{id:"miguel-return",f:Te,a0:-.25,a1:Co,c0:-1.27,c1:1.27,kind:2,y:ce}];function q3(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=ho.level;return o>e[0]?Math.min(1,t/n)*j0:j0*s.filter(a=>t>=a).length/s.length}function D3(t,o){return t<0?0:t>=fe.end?.5+(ce-.5)*Math.min(1,(t-fe.end)/(Ii-fe.end)):o>=fe.across[0]&&o<=fe.across[1]?.5*fe.risers.filter(e=>t>=e).length/fe.risers.length:.5*t/fe.end}function _i(t,o){const e=w3(t,o);if(e!==void 0)return e;const n=u5(t,o);if(n!==void 0)return n;const s=Kh(t,o);if(s!==void 0)return s;const a=w5(t,o);if(a!==void 0)return a;const r=f3(t,o);if(r!==void 0)return r;const[d,l]=z0(D0,t,o);if(d>=0&&d<=Oo&&Math.abs(l)<=O0)return q3(d,l);if(Xc(d,l))return j0+Mn;if(d>Oo&&d<=Ee.a1&&Math.abs(l)<=Ee.hw||d>Ee.a1&&d<=oo.a1+.3&&Math.abs(l)<=oo.hw+.3)return j0;const[u,x]=z0(G1,t,o);if(u>=0&&u<=En.steps.end&&Math.abs(x)<=En.steps.width/2)return Vn*En.steps.risers.filter(y=>u>=y).length/En.steps.count;const w=gl.height(t,o);if(w!==void 0)return w;const[i,c]=z0(ne,t,o);if(i>0&&Math.abs(c)<2.2)return i>=xo?ce:c>=bo.across[0]?ce*_o.filter(y=>i>=y).length/_o.length:ce*i/xo;const[f,h]=z0(Zo,t,o);if(f>=0&&f<Ii+1.1&&Math.abs(h)<1.1)return D3(f,h);const[p,g]=z0(Te,t,o);if(p>-.5&&p<=Co&&Math.abs(g)<1.4)return ce;const[b,v]=z0(Ue,t,o);return b>-1&&b<Lo+1&&Math.abs(v)<2||ys(xl,t,o).d<2?ce:0}function ys(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<t.pts.length;a++){const r=t.pts[a],d=t.pts[a+1],l=d[0]-r[0],u=d[1]-r[1],x=Math.hypot(l,u);let w=((o-r[0])*l+(e-r[1])*u)/(x*x);w=Math.max(0,Math.min(1,w));const i=r[0]+l*w,c=r[1]+u*w,f=Math.hypot(o-i,e-c);f<n.d&&(n={d:f,s:s+w*x,side:Math.sign(l*(e-r[1])-u*(o-r[0]))}),s+=x}return n}function jo(t,o,e,n=0){const[s,a]=z0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&a>=t.c0-n&&a<=t.c1+n}function Pe(t,o,e,n,s){return[ct(t,o,n),ct(t,e,n),ct(t,e,s),ct(t,o,s)]}function j3(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],a=t.pts[n+1],r=a[0]-s[0],d=a[1]-s[1],l=Math.hypot(r,d),u=r/l,x=d/l,w=-x*o,i=u*o,c=.02;if(e.push([[s[0]-u*c+w,s[1]-x*c+i],[a[0]+u*c+w,a[1]+x*c+i],[a[0]+u*c-w,a[1]+x*c-i],[s[0]-u*c-w,s[1]-x*c-i]]),n>0){const f=[];for(let h=0;h<16;h++){const p=h/16*Math.PI*2;f.push([s[0]+Math.cos(p)*o,s[1]+Math.sin(p)*o])}e.push(f)}}return e}function yo(t,o,e,n){const s=o.map(([a,r,d])=>[a,n??r-e,d]);if(s.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const r=(a+1)%4;t.quad(s[a],s[r],o[r],o[a])}}function La(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let w=1;w<=e;w++){const i=o[w-1],c=o[w];for(let f=0;f<4;f++){const h=(f+1)%4;t.quad(i[f],i[h],c[h],c[f])}}const[n,s,a,r]=o[0];t.quad(r,a,s,n);const[d,l,u,x]=o[e];t.quad(d,l,u,x)}function ea(t,o){La(t,o.map(({left:e,right:n,base:s,top:a})=>{if(!(a>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],a,e[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function qe(t,o,e,n,s,a=[]){if(!(n>e))throw Error("Wall needs positive thickness");const r=[s,...a].map((w,i)=>{const c=w[0],f=w.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(w=w.slice(0,-1));const h=Mo(w);if(!h)throw Error("Empty wall contour");return h>0==(i===0)?w:[...w].reverse()}),d=([w,i],c)=>{const[f,h]=ct(o,w,c);return[f,i,h]},l=r.map(w=>w.map(([i,c])=>new Me(i,c))),u=As.triangulateShape(l[0],l.slice(1)),x=r.flat();for(const w of[-1,1]){const i=t.vertexCount,c=[o.cx*w,0,o.cz*w];for(const f of x)t.vertex(d(f,w<0?e:n),c,...f);for(const[f,h,p]of u)w>0?t.tri(i+f,i+h,i+p):t.tri(i+f,i+p,i+h)}for(const w of r)w.forEach((i,c)=>{const f=w[(c+1)%w.length];t.quad(d(i,e),d(f,e),d(f,n),d(i,n))})}const W3=()=>T0({key:"eva-mat",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.018)-.5);
  float studs=(1.-smoothstep(.26,.43,max(d.x,d.y)))*(1.-smoothstep(.005,.014,fw))*step(.55,n.y);
  float dust=fbm2(uv*7.);
  float grain=vnoise2(uv*132.);
  s.albedo=mix(vec3(.222,.052,.045),vec3(.46,.157,.12),dust)*(.72+.42*studs+.24*grain);
  s.height=.0016*studs+.00035*grain;
  s.rough=.88-.15*studs;
  return s;
}`}),R3=()=>T0({key:"eva-cover",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float r=length(uv);
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.017)-.5);
  float bars=smoothstep(.32,.46,max(d.x,d.y));
  float rings=smoothstep(.55,.86,cos(r*420.));
  float rim=smoothstep(.167,.171,r);
  float relief=mix(rings,bars,smoothstep(.071,.076,r)*(1.-rim));
  relief=mix(relief,.35,smoothstep(.005,.016,fw))*step(.7,n.y);
  float oxide=fbm2(uv*29.);
  s.albedo=mix(vec3(.105,.042,.03),vec3(.36,.18,.105),oxide)*(.6+.82*relief);
  s.height=.0017*relief+.0006*oxide;
  s.rough=.85-.34*relief;
  return s;
}`});function bl(t,o,e){const n=l0(2708),s=t(T0({key:"eva-leaf",params:{side:uo},translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float f=vPSeed;
  vec3 col=mix(vec3(.019,.063,.009),vec3(.155,.283,.046),fract(f));
  if(f>1.)col=mix(vec3(.54,.009,.123),vec3(.94,.075,.39),fract(f));
  if(f>2.)col=vec3(.93,.83,.62);
  s.albedo=col*(.65+.37*uv.y+.12*vnoise2(wp.xz*175.));
  s.trans=.32;s.rough=.61;
  s.height=.0005*(1.-smoothstep(.0,.08,abs(uv.x-.5)));
  return s;
}`})),a=t(o.bark),r=new tt(0,1,0),d=M=>M.toArray();function l(M,S,P,A=P*.65){A=Math.max(A,.0035);const E=S.clone().sub(M).normalize(),_=E.clone().cross(Math.abs(E.y)>.96?new tt(1,0,0):r).normalize(),G=E.clone().cross(_),T=P>.036?8:3;let D=M.clone().addScaledVector(_,P),W=S.clone().addScaledVector(_,A);for(let q=1;q<=T;q++){const j=Math.PI*2*q/T,R=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),C=M.clone().addScaledVector(R,P),V=S.clone().addScaledVector(R,A);a.quad(d(D),d(C),d(V),d(W)),P>.024&&(a.quad(d(M),d(C),d(C),d(D)),a.quad(d(S),d(W),d(W),d(V))),D=C,W=V}}function u(M,S,P,A,E,_=0,G=n,T=1){if(P<.001)return;const D=Math.cos(S),W=Math.sin(S),q=M.clone().add(new tt(D*P,A,W*P*T)),j=M.clone().lerp(q,.49);j.y+=P*.21,s.seed=_+G();for(const R of[-1,1]){const C=j.clone().add(new tt(W*E*R,-E*.38,-D*E*R*T)),V=M.clone().lerp(q,.81).add(new tt(W*E*R*.66,P*.08,-D*E*R*T*.66));s.quadUV(d(M),d(C),d(V),d(q),[.5,0],[.5+R*.5,.48],[.5+R*.33,.81],[.5,1])}}function x(M,S,P,A=0,E=1){const _=n()*6;for(let G=0;G<P;G++){const T=S*(.51+.6*n());u(M,_+G*2.4,T,T*(n()*1.9-.96),T*(A?.43:.24),A,n,E)}}function w(M,S,P,A,E=0){const _=a.idx.length,G=s.idx.length;for(let T=0;T<A*(.55+e*.45);T++){const D=T*2.4,W=P*Math.sqrt(n()),q=M.clone().add(new tt(Math.cos(D)*W,S*(.5+n()*.51),Math.sin(D)*W));l(M,q,.009,.003);for(let j=1;j<=3;j++)x(M.clone().lerp(q,j/3),.089+P*.13,6);E&&n()<.23&&x(q,.048,7,E)}M.x>Ra-P-.12&&M.x<Qn[1]+P+.12&&M.z>1&&(a.idx.length=_,s.idx.length=G)}for(const[M,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=M;P<S;P+=.14)w(new tt(P,be(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=M+.51;P<S;P+=1.26+n()*.75)w(new tt(P,be(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[M,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=M;P<S;P+=.26)w(new tt(P,M>32?.66:be(M)+.26,M>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function i(M,S,P,A,E){const _=M.clone().add(new tt(Math.cos(S)*P,P*(.31+n()),Math.sin(S)*P));if(M.x<22?(A===3&&(_.y+=.76*P),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),E>.035){const G=M.clone().lerp(_,.43);G.y-=.09*P,G.x+=.11*P*Math.sin(S),l(M,G,E,E*.83),l(G,_,E*.83,E*.64)}else l(M,_,E,E*.64);if(A)for(let G=0;G<3;G++)i(_,S+G*2.1+n(),P*.66,A-1,E*.56);else{const G=M.x<22?.315:.263;for(let T=0;T<4;T++)x(M.clone().lerp(_,.25*(T+1)),G,9)}}const c=new tt(31.47,.82,-3.05),f=t(o.pot);for(let M=0;M<20;M++){const S=(P,A,E)=>[c.x+Math.cos(P*Math.PI/10)*A,E,c.z+Math.sin(P*Math.PI/10)*A];f.quad(S(M,.18,.82),S(M,.265,1.24),S(M+1,.265,1.24),S(M+1,.18,.82)),f.quad(S(M,.27,1.19),S(M,.27,1.26),S(M+1,.27,1.26),S(M+1,.27,1.19)),t(o.soil).quad(S(M,0,1.24),S(M+1,.27,1.24),S(M+1,.27,1.24),S(M,.27,1.24))}const h=new tt(31.31,2.14,-2.91);l(c,h,.042);for(let M=0;M<8;M++)i(h,M*2.4,.23+.03*M,1,.018);w(new tt(31.47,1.21,-3.05),.32,.21,14);const p=new tt(17.34,.87,-1.31),g=new tt(17.04,2.73,-1.03),b=new tt(17.37,1.63,-1.26),v=[[p,.135],[p.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(g,.22),.099],[g,.078]];for(let M=0;M<12;M++){let S=function(P,A){const[E,_]=v[P],G=A*Math.PI/6;return d(E.clone().add(new tt(Math.cos(G)*_,0,Math.sin(G)*_)))};for(let P=1;P<v.length;P++)a.quad(S(P-1,M),S(P,M),S(P,M+1),S(P-1,M+1));a.quad(d(g),S(4,M+1),S(4,M+1),S(4,M))}for(const M of[-1,1]){const S=b.clone().lerp(g,M<0?.39:.68),P=S.clone().add(new tt(M*.24,.32,.055)),A=P.clone().add(new tt(M*.46,.43,.19));l(S,P,.069,.054),l(P,A,.057,.039),i(A,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)i(g,M*2.4,.32+n()*.2,2,.028);for(let M=0;M<6;M++)i(g,M*1.04,.73+n()*.36,3,.081);for(let M=0;M<5;M++){const S=new tt(8.97+n()*.77,.83,-2.98+n()*.5),P=S.clone().add(new tt(n()*.48-.24,1.1+n(),n()*.54-.27));l(S,P,.094,.063);for(let A=0;A<9;A++){const E=.5+M*.82+A*Math.PI+.24*n(),_=P.clone().add(new tt(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));l(P,_,.03,.015);const G=.29+n()*.73,T=.53+n()*.91,D=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(E),q=Math.sin(E);for(const j of[-1,1]){let R=_,C=_.clone().add(new tt(q*.005*j,0,-W*.005*j));for(let V=1;V<=9;V++){const O=V/9,N=D*Math.pow(Math.sin(Math.PI*O),.56),$=.24*Math.sin(O*Math.PI),U=_.clone().add(new tt(W*G*O,T*O+$,q*G*O)),H=U.clone().add(new tt(q*N*j,-N*(.35+.27*Math.sin(O*11+M)),-W*N*j)),B=(V-1)/9;if(V===1||V===9||(A+3*M+V*2+j)%13!==0)s.quadUV(d(R),d(U),d(H),d(C),[.5,B],[.5,O],[.5+.5*j,O],[.5+.5*j,B]);else{const lt=C.clone().lerp(H,.8);s.quadUV(d(R),d(U),d(lt),d(C),[.5,B],[.5,O],[.5+.5*j,O],[.5+.5*j,B])}R=U,C=H}}}}const y=l0(2706);function z(M){let S=M;const P=3+Math.floor(y()*5);for(let A=0;A<P;A++){const E=S.clone().add(new tt(y()*.13-.065,-.108,-.027));l(S,E,.008,.006);for(let _=0;_<6;_++){const G=.086+y()*.105;u(E,_*2.4+A,G,G*(y()-.72),G*.32,0,y)}S=E}}function k(M,S,P,A,E=1){const _=(T,D,W,q=0)=>x(T,D,W,q,E),G=M.clone().lerp(S,.68);M.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(M,G,.032),l(G,S,.024);for(let T=0;T<6;T++){const D=.28+.12*T,W=M.clone().lerp(G,D),q=T%2?1:-1,j=W.clone().add(new tt((.09+n()*.21)*q,.21+n()*.19,(M.z>0?-.06:.06)*E));for(let R=1;R<=3;R++){const C=W.clone().lerp(j,R/4),V=C.clone().add(new tt(q*(.06+.17*n()),n()*.29-.095,(M.z>0?-1:1)*.085*E));l(C,V,.005,.002),_(V,.165,6),A&&T>2&&n()<.42&&_(V,.065,6,A)}l(W,j,.009),_(j,.177,9),_(W,.126,6)}for(const T of[-1,1]){let D=S;for(let W=1;W<=12;W++){const q=S.clone().addScaledVector(P,W*T/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+M.x)-.095*n(),l(D,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&z(q);for(let j=0;j<6;j++){const R=q.clone().add(new tt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));l(q,R,.004),_(R,.194,8),_(q.clone().lerp(R,.49),.154,5),A&&n()<.71&&_(R,.099,9,A)}D=q}}}for(const[M,S,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new tt(M,be(M),S),new tt(M,be(M)+2.06,S-.04),new tt(M===16.63?1.34:M===22?1.02:1.81,0,0),P);k(new tt(27.6,.94,.94),new tt(27.6,2.78,.935),new tt(.78,0,0),1,.165),k(new tt(28.87,.86,-1.22),new tt(28.68,3.68,-1.19),new tt(1.49,0,0),1),k(new tt(33.73,.66,-2.05),new tt(34.33,3.38,-.89),new tt(0,0,1.32),1),k(new tt(11.27,.77,-5.43),new tt(11.24,2.67,-4.58),new tt(0,0,1.68),1),k(new tt(24.05,.63,1.69),new tt(24.09,2.74,2.16),new tt(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const S=new tt(M,.68,-2.03);for(let P=0;P<13;P++)u(S,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const S=new tt(M,be(16.3)+.295,-1.13);for(let P=0;P<9;P++)u(S,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const M of[18.52,20.86]){const S=new tt(M,.65,4.1);l(S,S.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)w(S.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const m=new tt(17.86,3.17,3.82);l(new tt(18,.65,3.82),m,.103,.082);for(let M=0;M<14;M++){const S=M*2.4,P=Math.cos(S),A=Math.sin(S);let E=m;for(let _=1;_<=17;_++){const G=_/17,T=m.clone().add(new tt(P*G*1.43,2.37*G-(1.1+M*.128)*G*G,A*G*1.43));l(E,T,.013*(1-G*.8));for(const D of[-1,1])u(T,S+D*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);E=T}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])w(new tt(M,be(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)w(new tt(M,be(M)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const C3=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    // IMG_2537. The low step admits more light than a full-height wall.
    // The contact term in common.ts already shadows this narrow strip.
    float landing = elenaHall ? smoothstep(1.51,1.68,lp.x)*(1.-smoothstep(5.22,5.39,lp.x)) : 0.;
    shade += mix(.24,.065,landing)*smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four beds.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(max(vec2(min(d.x,d.y),abs(abs(lp.y)-.93))-vec2(.339,.198),vec2(0.)));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.25 * (1.0 - smoothstep(0.0,0.09,small));
      shade += mix(.25,.075,landing)*smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      // A ray beyond its portal contributes nothing. Negative travel
      // can otherwise collapse the blur radius to zero in the court.
      float dist = max(0.0, da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.31 + min(rough,0.42) * 0.26 * dist;
        // The pale arch cuts off the blue core above the springing line.
        // Across the opening the cooler sky gives way to sunlit stucco.
        float lateral = off / width;
        float sky = exp(-lateral*lateral) * (1.0 - smoothstep(1.88,2.85+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 skyTint = mix(vec3(0.61,0.83,1.16),vec3(1.0,0.84,0.61),uSkyWarm);
        vec3 tint = mix(skyTint,vec3(1.04,0.9,0.67),smoothstep(-0.38,0.76,lateral));
        float intensity = da > 0.0 ? 10.8 : 3.0;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.42 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[L3,N1]=qa,F3=`
  vec2 offsetMP=wp.xz-vec2(${u0(cs.ox)},${u0(cs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${u0(cs.ax)},${u0(cs.az)})),
               dot(offsetMP,vec2(${u0(cs.cx)},${u0(cs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${u0(Ia.paving.along[0])} && mp.x<${u0(qa[0].a)} &&
       mp.y>=${u0(Ia.paving.across[0])} && mp.y<=${u0(Ia.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${qa.map(({a:t,b:o,l:e,r:n,t:s,s:a})=>`
    if(mp.x>=${u0(t)} && mp.x<${u0(o)}) bounds=mix(vec2(${u0(e)},${u0(s)}),vec2(${u0(n)},${u0(a)}),(mp.x-${u0(t)})/${u0(o-t)});`).join("")}
    bool apron=mp.x>=${u0(cc.along[0])} && mp.x<${u0(cc.along[1])} && mp.y<${u0(cc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${u0(Bc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${u0(N1.a)} && mp.x<${u0(N1.b)})
        right=mix(${u0(L3.s)},right,smoothstep(${u0(N1.a)},${u0(N1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${u0(Bc.columns)}*pitch/(right-bounds.x),mp.x-${u0(qa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function pc(t){return t.slice(1).reduce((o,[e,n],s)=>{const[a,r]=t[s];return`(${o} + ${u0(+(e-a).toFixed(4))} * westRamp(${u0(r)},${u0(n)},p.y))`},u0(t[0][0]))}const p1=S1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),yl=hr.surfaces.find(t=>t.id==="north-pool-lawn-path"),N3=yl.lines[0].slice(7,17),mc=p1.slice(1).map(([t,o],e)=>{const n=t-p1[e][0],s=o-p1[e][1],a=Math.hypot(n,s);return[-s/a,n/a]}),V3=p1.map(([t,o],e)=>{const[n,s]=mc[Math.max(0,e-1)],[a,r]=mc[Math.min(e,mc.length-1)],d=yl.width/(1+n*a+s*r);return[t+d*(n+a),o+d*(s+r)]}),$3=new No(D0.ox,D0.oz,D0.ax,D0.az),Ml=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function i2(t=new G0(1,1,1),o="stucco"){return T0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:$3}},surface:Ml+`
uniform vec3 uTint;
uniform vec4 uWalkF;
float stuccoFloor(vec3 wp){
  // the walkway, its court and the garden passage stand on a 0.4 m platform; everything else on the street
  vec2 q = wp.xz - uWalkF.xy;
  float a = dot(q, uWalkF.zw);
  float c = dot(q, vec2(-uWalkF.w, uWalkF.z));
  return (a > -0.4 && a < 32.0 && abs(c) < 2.35) ? 0.4 : 0.0;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float fw = pfwidth(q);
  float rMid = 1.0 - smoothstep(0.01, 0.025, fw);
  float rFine = 1.0 - smoothstep(0.003, 0.008, fw);
  float vert = step(abs(wn.y), 0.7);
  float yf = wp.y - stuccoFloor(wp);
  vec2 westRel=wp.xz-vec2(-194.62,82.22);
  vec2 westDir=normalize(vec2(.859,-.512));
  float ws=dot(westRel,westDir);
  float wo=dot(westRel,vec2(-westDir.y,westDir.x));
  // Include the whole terminal return, otherwise the floor datum jumps
  // halfway along its exposed west face.
  bool returnWall=ws>11.45 && ws<11.76 && ((wo>.78 && wo<3.31) || (wo< -1.85 && wo> -3.16));
  bool planterWall=ws>6.38 && ws<10.12 && wo< -.99 && wo> -2.4;
  bool westWall=returnWall || planterWall || (ws>11.45 && ws<25.66 && wo>.78 && wo<1.92);
  if(westWall) yf=wp.y-(planterWall ? mix(.95,.57,clamp((ws-6.4)/3.7,0.,1.)) : .59);
  // one even coat: the slight change of tone stays neutral, so it never reads as a stain
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.89, 0.87) * uTint * (0.98 + 0.04 * big);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // crevice: soft occlusion where the wall meets the floor
  float crev = (1.0 - smoothstep(0.0, 0.35, yf)) * vert;
  base *= 1.0 - 0.18 * crev;
  // IMG_2203. Mask the finite stretch of white render facing the east
  // portal. Leave the adjacent runs and the backing building alone.
  vec2 offset = wp.xz - uWalkF.xy;
  float station = dot(offset,uWalkF.zw);
  float lateral = dot(offset,vec2(-uWalkF.w,uWalkF.z));
  float eastWall = (1.0-smoothstep(.03,.08,abs(station+3.406-.009*lateral)))
    * (1.0-smoothstep(1.8,2.5,abs(lateral))) * vert;
  base = mix(base,vec3(.88,.86,.79)*(.93+.1*trowel-.26*crev),eastWall);
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  // hand-rendered lime: big uneven undulations, trowel fans, mid bumps, micro pits; rough matte with smoother trowelled ridges
  float bumps = fbm2(q * 2.2 + 13.0);
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * rFine;
  float rMid2 = 1.0 - smoothstep(0.02, 0.05, fw);
  s.rough = clamp(0.97 - 0.16 * stroke - 0.1 * patchy + 0.06 * pits - 0.08 * trowel, 0.55, 1.0);
  // Seen from a few steps away the render reads smooth and white (IMG_2193, 2245, 2680): only close up do the strokes show.
  float close = mix(0.12, 1.0, 1.0 - smoothstep(0.002, 0.009, fw));
  s.height = (bumps * 0.03 + trowel * 0.026 + stroke * 0.012) * close + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const kl=`
PS risePlaster(float across, float above, float course, float fw){
  PS s = newPS();
  vec2 p = vec2(across+course*1.73,above);
  float wash = vnoise2(p*vec2(9.,6.));
  float strokes = mix(vnoise2(p*vec2(43.,12.)+wash),.5,smoothstep(.009,.026,fw));
  float detail = 1.-smoothstep(.004,.014,fw);
  float grit = (vnoise2(p*96.)-.5)*detail;
  float foot = 1.-smoothstep(0.,.018+.026*wash,above);
  float crest = smoothstep(.167,.204,above+.015*grit);
  float scuff = foot*(.15+.24*strokes)+.09*(1.-wash);
  // A fine irregular split is visible at the lower outside corner.
  if (course < 1.5 && across > .65) {
    float line = abs(across-.756+.36*above+.024*(strokes-.5)+.012*grit);
    scuff += .36*(1.-smoothstep(.0008,.0028+.4*fw,line))*detail
      *(1.-smoothstep(.08,.136,above));
  }
  s.albedo = mix(vec3(.81,.74,.63),vec3(.95,.91,.83),crest);
  s.albedo *= min(1.05,.93+.14*strokes+.22*grit-scuff);
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function U3(){const{risers:t,stepAcross:o}=ho.level;return T0({key:"painted",surface:Ml+kl+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${u0(ne.ax)},${u0(ne.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${u0(ne.ox)},${u0(ne.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${u0(_o[0])} : (course < 1.5 ? ${u0(_o[1])} : ${u0(_o[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  vec3 c = vec3(0.86, 0.85, 0.83) * (0.98 + 0.03 * n);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2342. The first lawn returns daylight to the CALLE ELENA
  // limewash. Select its outward face and short end, not the ramp.
  if (wp.y > .098 && wp.y < 2.20 && wp.x < -154. && wp.z > 61. && wp.z < 67.) {
    vec2 wall = vec2(.54593113,.83783005);
    vec2 face = vec2(wall.y,-wall.x);
    vec2 offset = wp.xz-vec2(-157.968,61.397);
    float station = dot(offset,wall);
    float outwards = dot(offset,face);
    bool lime = abs(outwards-.125)<.002 && dot(wn.xz,face)>.999;
    bool endFace = abs(station)<.002 && abs(outwards)<.126 && dot(wn.xz,wall)<-.999;
    if ((lime && station > -.001 && station < 6.35) || endFace) {
      // Provisional projected extent of four metres of turf. Let the
      // indirect term follow the probes, the sun and the bounce control.
      float h = wp.y-.098;
      float lawn = (1.-h*inversesqrt(16.+h*h))*smoothstep(0.,.38,h);
      float open = endFace ? .28 : .64+.36*smoothstep(0.,1.4,station);
      float fill = lawn*open*(1.-smoothstep(4.3,6.35,station))
        *(1.-smoothstep(1.78,2.2,wp.y))*uBounce*smoothstep(0.,.61,uSunDir.y);
      s.ao += .98*fill;
      s.albedo *= 1.+vec3(.035,.012,-.045)*fill;
    }
  }

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${u0(D0.ax)},${u0(D0.az)});
  vec2 rel = wp.xz - vec2(${u0(D0.ox)},${u0(D0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${u0(t[1]-t[0])};
  float rise = ${u0(j0/t.length)};
  float indexStep = floor((along - ${u0(t[0])}) / pitch + .5);
  float lip = along - (${u0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${u0(t.length)}
      && across > ${u0(o[0])} && across < ${u0(o[1])}
      && drop >= -.001 && drop <= rise + .004
      && ((abs(lip) < .001 && abs(dot(wn.xz,axis)) > .99)
        || (abs(drop) < .001 && wn.y > .99 && lip >= 0. && lip <= .041))) {
    vec2 p = vec2(across + indexStep * 4.3, lip - drop);
    float grain = vnoise2(p * 205.);
    float scrape = fbm2(p * vec2(18.,82.));
    float stain = fbm2(p * vec2(5.,15.));
    float edge = 1. - smoothstep(.002,.019,abs(p.y));
    float chip = smoothstep(.70,.80,.68*scrape + .32*grain + .13*edge) * detail;
    float rub = smoothstep(.51,.74,.64*stain + .36*scrape);
    s.albedo = mix(c,vec3(.35,.30,.25),rub*.66);
    s.albedo = mix(s.albedo,vec3(.21,.17,.13),chip*.87);
    s.height += (.0011*(grain-.5) + .0014*(scrape-.5))*detail - .002*chip;
    s.rough = .78 + .12*chip - .09*edge;
  }
  // IMG_2196 and 2287. The three private steps and planted returns.
  if (wp.y < .451 && abs(wp.x+153.675) < 2.2) {
    vec2 entry = wp.xz-vec2(-153.675,55.486);
    vec2 run = vec2(-.85866534,.51253667);
    float a = dot(entry,run);
    float depth = dot(entry,vec2(-run.y,run.x));
    if (abs(wn.y) < .1 && a > -1.36 && a < 1.581 && depth > -1.121 && depth < -.379) {
      // Three 150 mm courses capped with 20 mm clay. The first tread
      // is wider, with a short white cheek at each end of the second.
      float course = floor((depth+1.04)/.33+.5);
      float width = course < .5 ? .60 : .50;
      float above = wp.y-.15*course;
      bool riser = abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
      float speck = vnoise2(q*vec2(19.,56.));
      float age = smoothstep(.27,.73,.52*n+.48*speck);
      float damp = 1.-smoothstep(.009,.055+.052*age,base);
      float seam = 1.-smoothstep(.002,.034,base);
      s.albedo *= 1.-.23*seam-.17*under-.11*corner;
      s.albedo *= 1.-vec3(.17,.21,.25)*age*(.26+.74*damp);
      s.height += .00038*(speck-.5)*detail;
      s.rough += .075*age;
    }
    // Dull earth-coloured mortar 3 mm below the clay. Match the inset
    // bed and its vertical edges, leaving the painted riser tops white.
    if (abs(a) < .60 && wp.y > .129 && wn.y > -.1) {
      float tread = floor(wp.y/.15+.5);
      float recess = .15*tread-wp.y;
      float front = -1.04+.33*(tread-1.);
      float back = min(front+.33,-.09);
      if (abs(a) < (tread < 1.5 ? .5992 : .4992)
          && depth > front+.0018 && depth < back-.0008
          && recess > .0028 && recess < (wn.y > .9 ? .0032 : .0202)) {
        s.albedo *= vec3(.31,.205,.14);
        s.rough = .93;
      }
    }
  }
  return s;
}`})}const zl=`
float g_fw = 0.001; // metres per pixel at this fragment (set by the surfaces that filter their detail)
/** 1 while a feature of this size (m) is well resolved, fading to 0 once it is smaller than about two pixels. */
float resolved(float size){ return 1.0 - smoothstep(size * 0.25, size * 0.6, g_fw); }
vec3 terracottaTile(vec2 p, float tsz, float salt, out float rough, out float h){
  Tile t = tileLattice(p, vec2(tsz), 0.0);
  float id = hash21(t.id + salt);
  float id2 = hash21(t.id + 17.3 + salt);
  vec3 c = mix(vec3(0.40, 0.155, 0.08), vec3(0.56, 0.24, 0.12), id);
  c *= 0.86 + 0.22 * id2;
  float mott = fbm2(p * 5.5 + id * 10.0);
  c *= 0.82 + 0.34 * mott;
  float chip = smoothstep(0.75, 0.9, vnoise2(p * 30.0 + id * 3.0)) * (1.0 - smoothstep(0.0, 0.02, t.edge)) * resolved(0.03);
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.0035 - gw * 0.5, 0.0075 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.012));
  vec3 gc = vec3(0.17, 0.14, 0.11);
  c = mix(c, c * 0.72, chip);
  c *= 0.9 + 0.22 * hash21(t.id + 41.0 + salt);
  c = mix(c, gc, grout);
  rough = mix(0.42 + 0.3 * mott, 0.95, grout);
  float pores = vnoise2(p * 95.0) * resolved(0.02);
  h = (-grout * 0.0035 + (1.0 - grout) * (0.0012 * pores + 0.0016 * smoothstep(0.0, 0.025, t.edge)) - chip * 0.001) * resolved(0.01);
  return c;
}
// Carry the same clay mask into the reflected light calculation.
float g_elenaClay = 0.;
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, float apron, float flight, float course,
                  float lane, vec2 lanePixel, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  // IMG_2286/2540. The rise shows more variation between clay squares
  // than within each one. Retain pinholes and the existing joint pattern.
  float wear=mix(fbm2(local*9.),.49,.83*flight);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  // IMG_2196 / 2287. Light worn faces at the garden steps, with most
  // colour change between slabs. Keep the relief, grid and joints intact.
  vec3 biscuit=mix(vec3(.55,.293,.19),vec3(.69,.402,.261),id);
  biscuit*=.93+.14*wear+.07*grain-.22*pits-.04*dark;
  clay=mix(clay,mix(biscuit,vec3(.74,.53,.39),.08*wash),apron);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  // IMG_2286. The tread grid restarts at each nose. Give each inset
  // its own firing tone and broken pale edges, leaving the landing alone.
  if(flight>0. && (course==0. || t.id.x==0.)) {
    float kiln=hash21(t.id+vec2(7.*course+.71,.71));
    vec2 face=t.local+kiln*13.;
    float speck=(vnoise2(face*31.)-.5)*resolved(.064);
    float grit=(vnoise2(face*78.)-.5)*resolved(.026);
    float scuff=smoothstep(.65,.84,speck+.5+.16*grit)
               *(1.-smoothstep(.014,.032,edge));
    vec3 tone=vec3(.12,.17,.20)*(kiln-.5)+.24*speck+.28*grit;
    clay=mix(clay,mix(clay*(1.+tone),vec3(.70,.49,.34),.43*scuff),flight);
  }
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
  // IMG_2330. Dusty red cotto continues across all four columns.
  // Carry the soft variation through the old apron fade. Keep the
  // cross joints distinct at grazing angles without widening the grid.
  if(lane>0.) {
    float tooth=(vnoise2(local*37.)-.5)*resolved(.06);
    float pore=smoothstep(.31,.45,tooth+.16*grain);
    vec3 fired=mix(vec3(.325,.122,.099),vec3(.49,.227,.172),id);
    fired*=1.+.28*(wear-.49)+.24*tooth+.24*grain-.37*pore-.44*pits;
    clay=mix(clay,fired,lane);
    lime=mix(lime,vec3(.164,.139,.121)*(.86+.28*wear+.26*tooth),lane);
    float width=.0095+.002*tooth;
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    vec2 stripe=clamp(min(vec2(2.*width),.5*lanePixel+width-dist)/lanePixel,0.,1.);
    stripe=mix(stripe,vec2(2.*width/pitch),smoothstep(.25*pitch,.65*pitch,lanePixel));
    joint=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),lane);
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,joint);
}
vec3 azulejo(vec2 u, float id){
  vec2 a = abs(u);
  float r = length(u);
  float star = smoothstep(0.03, 0.0, abs(max(a.x, a.y) - 0.34)) + smoothstep(0.035, 0.0, abs(a.x + a.y - 0.3 - 0.08 * id));
  float flower = smoothstep(0.16, 0.13, r) * (0.6 + 0.4 * cos(atan(u.y, u.x) * 8.0));
  float m = clamp(star + flower, 0.0, 1.0);
  vec3 blue = mix(vec3(0.03, 0.10, 0.42), vec3(0.06, 0.22, 0.55), id);
  vec3 white = vec3(0.78, 0.78, 0.74);
  vec3 c = mix(white, blue, m);
  c = mix(c, vec3(0.62, 0.42, 0.12), smoothstep(0.07, 0.03, r) * step(0.5, id));
  return c;
}
// Elena: the 17-cell repeat used by the Inspect model. The two lattice
// vectors (4,1), (-1,4) leave one square insert per 4x4 clay tile.
vec3 elenaTile(vec2 p, bool hall, out float rough, out float h, out float glaze){
  vec2 q = p / 0.06;
  vec2 cell = floor(q);
  float k = mod(cell.x - 4.0 * cell.y + 12.0, 17.0);
  bool insertTile = k > 15.5;
  vec2 offset = insertTile ? vec2(0.0) : vec2(mod(k, 4.0), 3.0 - floor(k / 4.0));
  float size = insertTile ? 1.0 : 4.0;
  vec2 f = (fract(q) + offset) / size - 0.5;
  float joint = (0.5 - max(abs(f.x), abs(f.y))) * size * 0.06;
  float seed = hash21(cell - offset);
  float wear = fbm2(p * 8.0 + seed * 5.0);
  float aa = max(g_fw * 0.55, 0.0006);
  float grout = 1.0 - smoothstep(0.0014 - aa, 0.0023 + aa, joint);
  vec3 clay = mix(vec3(0.24,0.061,0.032),vec3(0.41,0.126,0.063),seed) * (0.78 + 0.42 * wear);
  vec3 col = insertTile ? mix(vec3(0.36,0.38,0.42), azulejo(f,seed),resolved(0.045)) : clay;
  if (hall) {
    // IMG_2520: warm fired clay with rubbed edges and assorted cobalt
    // motifs. Keep the existing repeat independent of the glaze patterns.
    float grain = (vnoise2(p * 125.0) - 0.5) * resolved(0.018);
    float lip = 1.0 - smoothstep(0.002,0.008,joint + grain * 0.003);
    if (insertTile) {
      vec2 u = abs(f);
      float border = max(u.x,u.y);
      float ring = abs(length(f)-0.33);
      float diamond = abs(u.x + u.y - 0.35);
      float stripe = abs(abs(u.x-0.09)-0.065);
      float design = seed < 0.45 ? ring : (seed < 0.76 ? diamond : abs(border-0.37));
      float band = min(design, max(stripe,u.y-0.18));
      float ink = 1.0-smoothstep(0.015,0.06,band);
      vec3 pattern = mix(vec3(1.,.94,.75),vec3(.018,.047,.235),ink);
      col = mix(vec3(.64,.62,.56),pattern,resolved(.044));
    } else {
      col = mix(vec3(.34,.097,.043),vec3(.51,.166,.077),seed);
      col *= .78 + .44 * wear + .16 * grain;
      // A worn bevel catches daylight on the side facing the nearer
      // opening. Keep the opposite lip in shade and fade at distance.
      float end = smoothstep(3.4,5.5,p.x);
      float facing = abs(f.x) > abs(f.y) ? f.x * (2.*end-1.) : 0.;
      float bevel = lip * resolved(.029) * (.62 + .76*wear);
      col = mix(col,vec3(.81,.53,.31),bevel * (.29 + .47*facing));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  if (hall) {
    // The clay is polished unevenly. Keep the grout dry and leave
    // subtle changes in the reflected arch across each tile joint.
    float polish = smoothstep(.16,.84,.65 * wear + .35 * seed);
    glaze *= mix(.67,1.22,polish) * smoothstep(.0005,.005,joint);
    rough *= mix(1.13,.84,polish * (1.0-grout));
  }
  // IMG_2537 and 2203: fine pale joints remain readable across
  // the hall. Filter their coverage separately from the glaze mask.
  if (hall) {
    float seam = 1.-smoothstep(.0015-aa,.0027+aa,joint);
    vec3 lime = vec3(.81,.70,.55) * (.82+.32*wear);
    return mix(col,lime,seam * resolved(.029));
  }
  return mix(col,vec3(0.38,0.31,0.24),grout * resolved(0.018));
}
vec3 octagonDot(vec2 p, out float rough, out float h, out float glaze){
  float tsz = 0.24;
  vec2 q = p / tsz;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 a = abs(f);
  float oct = a.x + a.y;
  float cornerCut = 0.78;
  float isDot = step(cornerCut, oct);
  float edgeOct = min(0.5 - max(a.x, a.y), (cornerCut - oct) * 0.7071) * tsz;
  float hid = hash21(id);
  vec3 c = mix(vec3(0.46, 0.15, 0.06), vec3(0.62, 0.24, 0.10), hid);
  c *= 0.85 + 0.3 * fbm2(p * 7.0 + hid * 9.0);
  vec2 dc = (f - sign(f) * 0.5) / 0.22;
  vec2 dr = vec2(dc.x - dc.y, dc.x + dc.y) * 0.7071;
  float dotEdge = (0.5 - max(abs(dr.x), abs(dr.y))) * tsz * 0.22;
  vec2 cid = id + step(0.0, f);
  vec3 dotc = azulejo(dr, hash21(cid + 3.3));
  float de = isDot > 0.5 ? dotEdge : edgeOct;
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.007 + gw, de)) * mix(0.4, 1.0, resolved(0.012));
  // the little azulejo dots collapse to their average colour before they can shimmer
  dotc = mix(vec3(0.42, 0.46, 0.6), dotc, resolved(0.05));
  c = mix(c, dotc, isDot);
  // chipped corners: the odd tile has lost a flake of glaze at a corner, showing paler, rougher biscuit
  float chipSel = step(0.8, hash21(id + 23.7));
  vec2 cn = sign(f) * 0.5;
  float cd = length((f - cn) * tsz);
  float chipN = vnoise2(p * 60.0 + hid * 13.0);
  float chip = chipSel * (1.0 - isDot) * (1.0 - smoothstep(0.018 + 0.02 * chipN, 0.03 + 0.02 * chipN, cd - 0.05 * tsz)) * resolved(0.02);
  c = mix(c, vec3(0.5, 0.3, 0.2) * (0.8 + 0.3 * chipN), chip * 0.85);
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.45, 0.75, fbm2(p * 0.7 + 4.0));
  // the glaze goes satin with distance (Toksvig-style): broad coherent sheen, no point sparkles
  float far = 1.0 - resolved(0.02);
  rough = mix(mix(0.26 + 0.2 * wear, 0.16, sheen) + far * 0.14, 0.95, grout * (1.0 - far));
  // worn satin glaze: only the unworn patches keep a clear coat, so the floor reads deep red, not a milky mirror
  glaze = (1.0 - grout) * (0.22 + 0.18 * smoothstep(0.7, 0.3, wear)) * (1.0 - 0.6 * far);
  h = (-grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de) - chip * 0.0015) * resolved(0.012);
  rough = mix(rough, 0.9, chip);
  glaze *= 1.0 - chip;
  return c;
}
vec2 uMatHalf = vec2(1.0);
// IMG_2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the six arcs.
  const float pitch = .017;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .15 - .7 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  delta = delta * turn;
  vec2 centre = m - pitch * delta * detail;
  vec2 margin = halfSize - abs(centre);
  float radius = length(centre);
  // Fold the rose into six sectors and follow the nearest circular arc.
  float theta = atan(centre.y,centre.x + .00001);
  // Each petal lies between arcs from the two adjacent sectors.
  float sector = floor(theta / 1.04719755 + .5) * 1.04719755;
  // Use the opposite neighbour. Its 60–90 degree separation puts
  // the second intersection of the arc and radial line inside the rim.
  float angle = sector + (theta > sector ? -1.04719755 : 1.04719755);
  vec2 arc = centre - .394 * vec2(cos(angle),sin(angle));
  float petal = abs(length(arc)-.394);
  float line = min(abs(radius-.394),radius*.5);
  vec2 tangent = vec2(-arc.y,arc.x);
  if (radius < .394) line = min(line,petal);
  else {
    tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
    line = min(line,abs(margin.x-margin.y));
  }
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.95);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.82,4.45),vec2(2.47,3.06),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float pale = 1.0-smoothstep(.005,.017 + .25*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.22,.185,.155),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.41,.43,.45) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.60,.52,.39) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 17 mm stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  return mix(filtered,mix(mortar,rock,stone),detail);
}
vec3 pebbles(vec2 p, vec2 lp, out float rough, out float h){
  vec2 q = p / 0.028;
  vec2 i = floor(q);
  float md = 9.0, md2 = 9.0; vec2 mid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = hash22(i + g) * 0.8 + 0.1;
    vec2 r = g + o - fract(q);
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mid = i + g; } else if (d < md2) md2 = d;
  }
  float edge = sqrt(md2) - sqrt(md);
  // Villacana pebble rosette (IMG_2520): a field of dark charcoal river pebbles; pale cream pebbles lay a square border,
  // an inscribed circle and a six-petal compass rosette (seed-of-life arcs) with a pale boss at the centre
  float rr = length(lp);
  float lw = 0.04;
  float aw = max(fwidth(rr), 0.006);
  float lines = 0.0;
  // square border line set in from the mat edge, plus a second, finer line just inside it
  vec2 aq = abs(lp);
  float sq = min(uMatHalf.x - aq.x, 1.0 - aq.y);
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(sq - 0.09)));
  lines = max(lines, (1.0 - smoothstep(lw * 0.6 - aw, lw * 0.6 + aw, abs(sq - 0.2))) * 0.9);
  float R = 0.74;
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(rr - R)));
  // six petals: circles of radius R/2 through the centre, kept inside the big circle
  float inner = 1.0 - smoothstep(R - 0.01, R + 0.01, rr);
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976;
    vec2 cc = vec2(cos(a), sin(a)) * (R * 0.5);
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.85 - aw, lw * 0.85 + aw, d)) * inner);
  }
  // outer petal tips: circles of radius R/2 centred on the big circle, clipped to the ring (the compass points)
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976 + 0.5235988;
    vec2 cc = vec2(cos(a), sin(a)) * R;
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.75 - aw, lw * 0.75 + aw, d)) * inner * 0.95);
  }
  lines = max(lines, 1.0 - smoothstep(0.06 - aw, 0.06 + aw, rr));
  // corner fans in the spandrels between the circle and the square
  float corner = step(R + 0.06, rr) * step(sq, 0.6) * step(0.25, sq);
  float fan = 1.0 - smoothstep(lw * 0.7 - aw, lw * 0.7 + aw, abs(length(aq - vec2(uMatHalf.x, 1.0)) - 0.42));
  lines = max(lines, fan * corner);
  float res = resolved(0.028);
  float hv = mix(0.5, hash21(mid), res);
  float hv2 = hash21(mid + 5.7);
  vec3 dark = mix(vec3(0.07, 0.07, 0.075), vec3(0.2, 0.2, 0.21), hv) * (0.9 + 0.2 * hv2);
  vec3 pale = mix(vec3(0.66, 0.63, 0.56), vec3(0.8, 0.77, 0.7), hv);
  // a pebble is pale when its centre sits on a line: crisp pebble-by-pebble edges, no ring smear
  vec3 c = mix(dark, pale, smoothstep(0.35, 0.65, lines) * (uMatHalf.y > 1.0 ? 0.34 : 1.0));
  float mortar = (1.0 - smoothstep(0.05, 0.22, edge)) * res;
  vec3 mc = vec3(0.3, 0.28, 0.25);
  c = mix(c, mc, mortar);
  c = mix(mix(c, mc, 0.2), c, res);
  // matte stone: no clear coat, no glitter
  rough = 0.93;
  h = (1.0 - mortar) * 0.003 * sqrt(clamp(edge, 0.0, 1.0)) * res;
  return c;
}
`;function B3(t){const o=He.hatches.find(a=>a.id==="np-east-deck-hatch"),n=bs.ladders.flatMap(([a,r])=>[a,r]).map(a=>`vec2(${a.map(u0).join(",")})`).join(","),s=X0.degToRad(o.turn);return T0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:ml()}},surface:zl+Z2+Cr+`
uniform vec4 uLaneA[${je.segments}]; uniform vec4 uLaneB[${je.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${je.rectangles}]; uniform vec4 uRectB[${je.rectangles}]; uniform vec4 uRectC[${je.rectangles}];
uniform vec4 uMatA[${je.mats}];
${pl}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = mix(0.3, vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0)), resolved(0.02));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.94 + 0.065 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.37, 0.73, fbm2(p * 0.55 + 6.0) + 0.22 * (blades-0.25));
  c = mix(c, vec3(0.29, 0.235, 0.096), dry * (p.y<32.0 ? 0.7 : 0.32));
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  g_fw = pfwidth(p);
  vec2 tuftPixel = max(abs(dFdx(p)),abs(dFdy(p)));
  bool middle = p.y > 82.0;
  vec3 plan = readPool(p, middle);
  if (wp.y < 0.05 && plan.r > 0.5) discard;
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  bool elenaHall = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  // Freeze Elena station coordinates before the other lanes choose their grids.
  vec2 northGrid = grid;
  // Capture the two directional footprints before selecting a lane.
  vec2 northPixel = max(fwidth(northGrid),vec2(.003));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${je.segments}; i++) {
    if (uLaneB[i].x <= 0.0) continue;
    vec2 a = uLaneA[i].xy, b = uLaneA[i].zw;
    vec2 ab = b - a; float L = length(ab); vec2 d = ab / L;
    float t = clamp(dot(p - a, d), 0.0, L);
    vec2 cp = a + d * t;
    float dist = length(p - cp);
    float m = dist - uLaneB[i].x;
    if (uLaneB[i].w == 1.0) clayEdge = min(clayEdge,m);
    if (m < best) { best = m; hw = uLaneB[i].x; float side = sign(d.x * (p.y - a.y) - d.y * (p.x - a.x)); lp = vec2(dot(p - a, d) + uLaneB[i].z, side * dist); kind = uLaneB[i].w; edgeD = -m; }
  }
  if (best > 0.0) kind = 0.0;
  for (int i = 0; i < ${je.rectangles}; i++) {
    if (uRectC[i].x <= 0.0) continue;
    vec2 q = p - uRectA[i].xy;
    float a = dot(q, uRectA[i].zw);
    float c = dot(q, vec2(-uRectA[i].w, uRectA[i].z));
    if (uRectC[i].x == 1.0) {
      vec2 d = max(uRectB[i].xz - vec2(a,c),vec2(a,c) - uRectB[i].yw);
      float boundary = max(d.x,d.y);
      clayEdge = min(clayEdge, boundary);
      if (i == 0 || i == 4) apronEdge = min(apronEdge,boundary);
    }
    if (a >= uRectB[i].x && a <= uRectB[i].y && c >= uRectB[i].z && c <= uRectB[i].w && wp.y > uRectC[i].y - 0.05) {
      elena = uRectC[i].y > 0.3 && uRectC[i].x == 2.0;
      // Miguel also uses elevated patterned paving. Match the Elena frame only.
      elenaHall = elena && distance(uRectA[i].xy,vec2(${u0(D0.ox)},${u0(D0.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // Clay tiles stop at the pergola line; irregular stone runs on from there.
  bool inside = p.x > -141.0 && dot(p-vec2(-138.65,83.6),vec2(0.528,0.849)) > 0.0;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
  }
  if (inside && kind == 1.0 && p.x < -130.0 && p.y < 100.0) kind = 5.0;
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-138.02,85.0);
  vec2 forkEnd = vec2(7.88,1.29);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && inside) kind=5.0;
  vec2 east = p-vec2(-118.05,84.87);
  vec2 axis = normalize(vec2(62.67,-36.73));
  if(dot(east,axis)>-0.5 && abs(dot(east,vec2(-axis.y,axis.x)))<0.72) {
    kind=1.0;
    grid=vec2(dot(east,axis),dot(east,vec2(-axis.y,axis.x)));
    clayEdge=abs(grid.y)-0.72;
  }
  // Beyond the gate the lane becomes a band of broken limestone in lawn.
  vec2 gDelta = p-uGateway.xy;
  float garden = dot(gDelta,uGateway.zw);
  if (garden < -0.14 && p.y > 9.4 && p.x < -156.0 && p.x > -170.6) {
    float link = length(p-vec2(-165.05,clamp(p.y,9.4,19.0)));
    kind = (clayEdge < 0.36 || link < 0.66 || (p.x > -165.0 && p.y < 16.0)) ? 5.0 : 4.0;
    edgeD = max(0.0,0.36-clayEdge);
  }
  if (!middle && plan.g > 0.12 && kind < 0.5) kind = 4.0;
  if (!middle && plan.r > 0.12 && plan.r < 0.45) kind = 5.0;
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${pc(p1)};
    float pathX = ${pc(N3)};
    float vergeX = ${pc(V3)};
    float blend = smoothstep(11.25,14.5,p.y)*(1.-smoothstep(21.6,24.6,p.y));
    float limit = mix(pathX+1.2,vergeX,blend);
    // Scatter only the outer edge. Keep stone continuous at the riser.
    float nick = .054*(vnoise2(p*8.)-.5)+.023*(vnoise2(p*25.)-.5);
    limit += nick*blend;
    westDistance = p.x-limit;
    westWear = 1.-smoothstep(.53,.64,limit-pathX);
    if (p.x >= wallX-.04 && (p.x <= pathX || kind == 5.)) {
      kind = p.x <= limit ? 5. : 4.;
    }
  }
  // The stone curves back into the southbound trace at the last
  // measured wall corner. Keep the untraced garden beyond it open.
  // Round the end of the infill rather than cutting it off square.
  if (p.y>24.6 && p.y<26.24 && p.x> -190.49 && p.x< -186.65 && abs(wp.y)<.001) {
    float along = clamp((p.x+190.45)/3.05,0.,1.);
    float curve = 24.6+1.52*sqrt(max(0.,along*(2.-along)));
    if (p.y<=curve) kind=5.;
  }
  if (plan.g > 0.5) kind = 3.0;
  vec2 riseStart = p-uCervantesRise.xy;
  vec2 uphill = normalize(uCervantesRise.zw-uCervantesRise.xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  // Take derivatives before the paving material branches.
  vec2 lanePixel=clamp(fwidth(sg),vec2(.0005),vec2(.45));
  vec2 drainPixel=clamp(fwidth(verge),vec2(.0005),vec2(.45));
  if(kind==0.0 && verge.x > -0.8 && verge.x < 4.2 && verge.y < -0.7 && verge.y > -3.0) kind=4.0;
  // Same frame as the ramp mesh. Fill the shoulder up to the white return.
  bool foot=verge.x>-.16 && verge.x<3.01 && verge.y> -1.079 && verge.y<.78;
  // The tile apron continues to the planted edge on the east side.
  bool mouth = sg.x>-.35 && sg.x<9.97 && sg.y>-.99 && sg.y<.71;
  bool entry=verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02;
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${u0(me.ramp.end)} && eva.y>=${u0(me.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${u0(me.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${u0(Ro.miguelInset)};
  // IMG_2264 / 3094: continue the same four columns past the Miguel
  // jamb to the physical break at the top of the existing Elena ramp.
  bool west=wp.y>.53 && w1.x>1.99 && w1.x<44.14 && w1.y> -1.51 && w1.y<1.15 && !inlaid;
  if(west) kind=1.0;
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
    // Keep the normal south grid beyond the lawn.
    bool branch = abs(sg.y) < (sg.x>21.0 ? 1.7 : 0.76) && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${u0(me.ramp.pitch)} : 0.42;
    // IMG_2328 and 2263: the landing turns into Elena without an
    // aggregate cross-strip. Count courses from the two flush lids.
    vec2 seedOffset=vec2(0.);
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    if (west) {
      tileP = cervantesGrid(w1,pitch,edgeD);
      apronEdge=1.;
    }
    float localFinish=1.-smoothstep(3.,6.,length(verge));
    if(mouth) localFinish=max(localFinish,1.-smoothstep(6.,9.96,sg.x));
    bool incline=foot && verge.x>=0.;
    // Limit the finish to the sloping strip and its raised neighbours.
    // The level paving before the first riser also uses this tile grid.
    bool onRise=incline && verge.x<3. && verge.y>=-1.075;
    bool slope=onRise && verge.y<.02 && wn.y>.97 && wn.y<.99;
    bool tread=onRise && verge.y>=.02 && verge.x>=.4 && wp.y>.19 && wn.y>.999;
    float flight=(slope || tread) ? 1.-smoothstep(2.68,3.,verge.x) : 0.;
    if(slope) g_elenaClay=1.;
    if(incline) {
      // IMG_2262: two full squares and a cut beside the white divider.
      // The step nosings hide the reset at the start of each new tread.
      pitch=.397;
      float across=verge.y+.965;
      float row=(verge.x-.12)*pitch/.41;
      if(verge.y>=.02) {
        across=verge.y+.176;
        float start=verge.x>=1.45 ? 1.545 : (verge.x>=.92 ? 1.015 : (verge.x>=.4 ? .495 : .11));
        row=verge.x-start;
      }
      tileP=vec2(row,across);
      edgeD=min(min(1.082+verge.y,.793-verge.y),min(verge.x+.008,3.07-verge.x));
      apronEdge=1.;
    } else if(verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1) {
      // Same grout lines on both arms. Ease the surveyed angle difference
      // into the lane, preserving its old grid outside the junction.
      vec2 phase=vec2(.725-verge.y,verge.x+.30)/.36;
      float elbow=smoothstep(.2,2.,sg.x);
      phase=mix(phase,vec2(sg.x+1.725,sg.y-.233)/.36,elbow);
      // Integer cycle offsets align grout with the remote grids. Offset
      // only the legacy shader's seed, never the colour across the elbow.
      bool downLane=sg.x>1.;
      float blend=downLane ? smoothstep(5.,9.96,sg.x) : smoothstep(2.45,5.,-verge.x);
      vec2 origin=downLane ? vec2(-8.,2.) : vec2(91.,27.);
      if(downLane && mouth) tileP=sg+vec2(0.,1.5*pitch);
      seedOffset=origin*pitch;
      tileP=mix(phase*pitch+seedOffset,tileP,blend);
      if(mouth || entry) {
        float approach=min(1.19+verge.y,.84-verge.y);
        // Keep the pebbled margin over the outside grout line.
        float lane=min(sg.y+.955,.67-sg.y);
        edgeD=max(approach,lane);
        apronEdge=1.;
      }
    }
    c=terracottaTile(tileP,pitch,0.,rough,h);
    // IMG_2967 and 2800. Pale, worn mortar at the planter crossing.
    // Retain the existing clay grid and the separate aggregate border.
    vec2 corner = northGrid-vec2(length(uElenaGrid.zw-uElenaGrid.xy),0.);
    float approach = 1.-smoothstep(.55,.86,abs(corner.x));
    float throat = (1.-smoothstep(.52,.80,abs(corner.y)))
      *smoothstep(-2.95,-1.82,corner.x)*(1.-smoothstep(.45,.88,corner.x));
    float cornerFinish = max(approach,throat)*smoothstep(-3.6,-1.5,corner.y)
      *(1.-smoothstep(4.8,7.25,corner.y));
    if (cornerFinish>0. && wp.y<.05 && !branch && !west && !upperEva) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      // Estimate a 17 mm joint. Integrate each stripe over its own
      // pixel width so the transverse courses fade without thickening.
      float fleck=(vnoise2(p*33.)-.5)*resolved(.036);
      float halfJoint=.0085+.003*fleck;
      vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
      vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float joint=1.-(1.-cover.x)*(1.-cover.y);
      float wear=(vnoise2(p*8.5)-.5)*resolved(.14);
      vec3 mortar=vec3(.51,.454,.386)*(.98+.24*wear+.28*fleck);
      vec3 fired=c*(1.+.19*wear)+vec3(.018,.019,.016)*smoothstep(-.16,.33,wear);
      c=mix(c,mix(fired,mortar,joint),cornerFinish);
      rough=mix(rough,.94,joint*cornerFinish);
      h-=.0008*joint*cornerFinish*resolved(.027);
    }
    // IMG_2974, looking north from H6. Retain three full 420 mm courses
    // across the existing grid. The irregular pale joints and staining
    // are provisional, with a worn band along the middle and east rows.
    float laneFinish=(1.-smoothstep(.78,1.6,abs(northGrid.y)))
        *smoothstep(9.5,10.6,northGrid.x)*(1.-smoothstep(25.2,27.1,northGrid.x));
    if (!west && !upperEva && !branch && laneFinish>0. && wp.y<.05) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      float seed=hash21(slab.id+19.57);
      vec2 face=slab.local+seed*25.;
      float tooth=(vnoise2(tileP*76.)-.5)*resolved(.025);
      float grain=(vnoise2(face*154.)-.5)*resolved(.014);
      float wear=fbm2(face*7.);
      float pitting=smoothstep(.29,.46,grain);
      float edge=slab.edge+.006*tooth+.004*(vnoise2(tileP*23.)-.5);
      float aa=max(.001,.54*g_fw);
      float mortar=(1.-smoothstep(.009-aa,.013+aa,edge))*resolved(.084);
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      fired*=1.-.56*stain-.19*rim;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      c=mix(c,mix(fired,joint,mortar),laneFinish);
      rough=mix(rough,mix(.83-.19*stain,.98,mortar),laneFinish);
      float relief=.00076*grain-.0006*pitting-.0012*rim-.0024*mortar;
      h=mix(h,relief*resolved(.033),laneFinish);
    }
    if(localFinish>0.) {
      float jr,jh;
      float gardenApron=(1.-smoothstep(1.55,3.2,length(p-vec2(-152.,58.8))))
          *(1.-smoothstep(-.65,-.10,verge.x));
      // The three raised treads are at .20, .40 and .60 m.
      float course=tread ? floor(wp.y*5.+.5) : 0.;
      // Fade in beyond the inspection covers. localFinish already
      // returns to the original south paving between 6 and 9.96 m.
      float lane=mouth ? smoothstep(.95,1.45,sg.x)*smoothstep(-.99,-.94,sg.y)
          *(1.-smoothstep(.66,.71,sg.y)) : 0.;
      // IMG_2539/2540. A deeper red run of clay meets the iron grate.
      // Follow the same grid; the lighter garden apron continues beside it.
      float channel=smoothstep(-2.34,-1.62,verge.x)*(1.-smoothstep(-.32,-.16,verge.x))
        *smoothstep(-1.072,-.79,verge.y)*(1.-smoothstep(.46,.76,verge.y));
      lane=max(lane,.55*channel);
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,jr,jh);
      // IMG_2342. Irregular darker patches remain near the lawn.
      // Keep the aggregate border, covers and channel independent.
      float runoff=smoothstep(-.31,.25,sg.x)*(1.-smoothstep(1.18,2.04,sg.x))
        *smoothstep(-.72,-.29,sg.y)*(1.-smoothstep(.42,.68,sg.y));
      if (runoff>0.) {
        Tile cell=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        float absorb=hash21(cell.id+vec2(.72,4.15));
        // IMG_2342. Provisional damp band beside the lawn return,
        // broken edges and a few splashes towards the grate.
        vec2 seep=(sg-vec2(.53,.31))/vec2(.97,.68);
        float reach=1.-smoothstep(.43,1.19,length(seep));
        float grain=(vnoise2(p*31.)-.5)*resolved(.06);
        float stain=vnoise2(p*7.5)+.29*grain+.15*(absorb-.5);
        float aa=min(.28,4.*g_fw);
        float patchMask=smoothstep(.565-aa,.645+aa,stain)*resolved(.21);
        float mark=reach*(.52*patchMask+.055*absorb*resolved(.36));
        float drop=min(length(sg-vec2(.133,.126))-.021,
          min(length(sg-vec2(.158,.091))-.009,length(sg-vec2(.520,.193))-.013));
        float splash=(1.-smoothstep(-g_fw,g_fw+.003,drop))*resolved(.023);
        float joint=1.-smoothstep(.008-g_fw,.018+g_fw,cell.edge+.006*grain);
        float wear=joint*(.34+.19*reach)*resolved(.046);
        float darken=runoff*max(max(mark,.50*splash),wear);
        jc*=1.-darken*vec3(.87,1.,.97);
        jr*=1.-.13*darken;
      }
      c=mix(c,jc,localFinish);
      rough=mix(rough,jr,localFinish);
      h=mix(h,jh,localFinish);
      if(foot && abs(verge.x)<.11) edgeD=0.;
    }
    if(west) {
      c*=vec3(.84,.90,.99);
      Tile cell=tileLattice(tileP,vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<${u0(Ro.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${u0(Ro.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    rough = mix(rough - 0.08,0.94,border);
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
    // IMG_2286 and 2540. The inset square and cut tile sit in a
    // continuous stone surround behind the physical nosing. End the
    // third cross strip after one course so the landing remains tiled.
    if (tread && tileP.x < pitch+.11) {
      float chip=(vnoise(wp*145.)-.5)*resolved(.014);
      float gravel=(vnoise(wp*79.)-.5)*resolved(.026);
      float weather=vnoise(wp*19.)-.5;
      float tooth=.004*gravel+.003*chip;
      float side=min(verge.y-.063,.618-verge.y)+tooth;
      float behind=abs(tileP.x-pitch-.010)-.032+tooth;
      float sideCover=clamp(.5-side/drainPixel.y,0.,1.);
      float crossCover=clamp(min(.064,.5*drainPixel.x-behind)/drainPixel.x,0.,1.);
      float surround=max(sideCover,crossCover)*(1.-smoothstep(pitch+.05,pitch+.11,tileP.x));
      // The first tile ends in the rear aggregate strip.
      if (tileP.x < pitch) g_elenaClay=1.-surround;
      float contact = 1.-smoothstep(0.,.035,min(verge.y-.02,.78-verge.y));
      vec3 aggregate=vec3(.51,.46,.38)*(1.+.26*weather+.61*gravel+.54*chip);
      c=mix(c,aggregate*(1.-.16*contact),surround);
      h=mix(h,.00036*chip+.00054*gravel,surround);
      rough=mix(rough,.91,surround);
    }
    // IMG_2262/2355 show a single iron channel at the stair foot.
    // Keep its frame and slots on the same surface as the sloping paving.
    // IMG_2540. Filter the existing 148 mm frame at grazing angles so
    // it survives a subpixel projection without widening onto the apron.
    vec2 halfSpan=vec2(.074,.9025);
    vec2 reach=.5*drainPixel-abs(verge+vec2(0.,.1525));
    vec2 cover=clamp(min(2.*halfSpan,reach+halfSpan)/drainPixel,0.,1.);
    float channel=cover.x*cover.y;
    if(channel>0.) {
      // Integrate slot length and both rim strips within the covered width.
      vec3 widths=vec3(.0525,.0585,.0685);
      vec3 fraction=clamp(min(2.*widths,reach.x+widths)/drainPixel.x,0.,cover.x)/cover.x;
      float rib=abs(fract(verge.y/.031)-.5);
      float bars=1.-smoothstep(.007,.017,drainPixel.y);
      float slot=fraction.x*mix(.57,1.-smoothstep(.23,.34,rib),bars);
      float rim=fraction.z-fraction.y;
      // IMG_2196/2287. A warm oxide film crosses the ribs and narrow
      // rim. Keep the same iron colour when individual holes merge.
      float oxide=mix(.5,vnoise2(verge*vec2(12.,6.)),resolved(.12));
      vec3 iron=mix(vec3(.17,.102,.075),vec3(.262,.157,.108),oxide);
      iron*=.81+.38*grit+.26*rim;
      iron=mix(iron,vec3(.008,.005,.0035),slot);
      // Filter the estimated 5 mm panel joints separately from the
      // 31 mm perforation pitch, including oblique views up the lane.
      float joint=abs(fract(verge.y/.465)-.5)*.465;
      float seam=clamp(.5*drainPixel.y+.0025-joint,0.,.005)/drainPixel.y;
      iron*=1.-.8*min(seam,1.);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      iron+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      c=mix(c,iron,channel);
      rough=mix(rough,.74,channel);
      h=mix(h,-.001-.002*slot,channel);
    }
  } else if (kind > 1.5 && kind < 2.5) {
    if (elena) c = elenaTile(lp, elenaHall, rough, h, glaze);
    else c = octagonDot(lp, rough, h, glaze);
    if (!elena && edgeD < 0.26 && hw > 1.5) {
      // border: a row of blue-and-white azulejos set in from the wall, a terracotta strip at the wall
      vec2 bp = vec2(lp.x, edgeD);
      if (edgeD > 0.05) {
        vec2 tq = vec2(lp.x / 0.2, (edgeD - 0.05) / 0.2);
        vec2 tid = floor(tq);
        vec2 tf = fract(tq) - 0.5;
        vec3 az = azulejo(tf, step(0.5, hash21(tid + 7.0)));
        float te = min(0.5 - abs(tf.x), 0.5 - abs(tf.y)) * 0.2;
        float g2 = 1.0 - smoothstep(0.002, 0.005, te);
        c = mix(az, vec3(0.16, 0.13, 0.1), g2);
        rough = mix(0.1 + 0.1 * fbm2(lp * 3.0), 0.9, g2);
        glaze = (1.0 - g2) * 0.55;
        h = -g2 * 0.003;
      } else {
        float r2, h2; c = terracottaTile(bp * 2.0, 0.2, 9.0, r2, h2) * 0.8; rough = r2; h = h2; glaze = 0.3;
      }
    }
  } else if (kind > 2.5 && kind < 3.5) {
    // IMG_2204/2205. A broad buff apron with thin, irregular joints.
    // Retain the legacy stagger as a provisional module. Bleaching and
    // splash deposits span slabs, with only occasional dark open seams.
    if (!middle && plan.g > .5) {
      vec2 q = p-vec2(-176.66,20.09);
      Tile slab = tileLattice(p,vec2(.6,.4),.5);
      float stone = hash21(slab.id+17.);
      float cloud = fbm2(mat2(1.2,.37,-.5,1.8)*q);
      float wash = fbm2(mat2(4.,-1.,3.,7.)*q+1.4*cloud);
      float mineral = (vnoise2(q*36.+wash)-.5)*resolved(.032);
      float grain = (vnoise2(q*94.+cloud)-.5)*resolved(.014);
      float stain = smoothstep(.46,.83,.57*cloud+.43*wash+.30*mineral+.15*grain);
      float pit = smoothstep(.23,.48,mineral+.47*grain);
      // Filter narrow mortar to its average coverage at grazing angles.
      float px = max(.001,g_fw);
      float joint = (1.-smoothstep(.0004,.0016+.63*px,slab.edge))*min(1.,.003/px);
      float openJoint = smoothstep(.50,.79,wash+.22*mineral);
      c = mix(vec3(.88,.79,.645),vec3(.646,.501,.338),stain);
      c *= .94+.05*stone+.065*cloud+.098*mineral+.117*grain-.19*pit;
      // Occasional long, fine course lines are legible across the bay
      // in IMG_2205. Estimated pitch follows alternate legacy rows.
      float line = abs(mod(p.y+.40,.80)-.40);
      float seam = (1.-smoothstep(.0008,.002+.60*px,line))*min(1.,.006/px);
      joint = max(joint,seam);
      c *= 1.-joint*(.25+.37*openJoint);
      // Estimated loss of diffuse sky at the ladder flanges and beneath
      // the recessed toe on o4. Direct shadows still use the shadow map.
      vec2 sockets[4] = vec2[4](${n});
      float radius = 1.;
      for (int i=0;i<4;i++) radius = min(radius,length(p-sockets[i]));
      vec2 localPump = p-vec2(-171.28,19.6);
      float turn = radians(40.1);
      vec2 axis = vec2(cos(turn),sin(turn));
      vec2 box = abs(mat2(axis,vec2(-axis.y,axis.x))*localPump)-vec2(.535,.435);
      float toe = length(max(box,vec2(0.)));
      s.ao *= (.61+.39*smoothstep(.064,.109,radius))*(.34+.66*smoothstep(0.,.14,toe));
      rough = .65+.15*stain+.08*pit+.04*joint;
      h = .0015*wash+.00055*grain+.0008*mineral-.0011*pit-.0013*joint;
    } else {
      // large-format tumbled travertine (60 x 40 cm, staggered): per-slab tone, banded veins, pores, crisp dark joints
      Tile t = tileLattice(p, vec2(0.6, 0.4), 0.5);
      float id = hash21(t.id + 4.0);
      float id2 = hash21(t.id + 19.0);
      float band = fbm2(vec2(p.x * 1.2 + id * 9.0, p.y * 7.0 + id2 * 5.0));
      float vein = smoothstep(0.035, 0.0, abs(band - 0.5));
      vec3 warm = mix(vec3(0.86, 0.76, 0.6), vec3(0.93, 0.86, 0.72), id);
      c = warm * (0.9 + 0.16 * id2) * (0.92 + 0.14 * fbm2(p * 2.5 + id * 5.0));
      c = mix(c, vec3(0.74, 0.62, 0.46), vein * 0.35 * resolved(0.03));
      float pit = smoothstep(0.72, 0.8, vnoise2(p * 38.0 + id * 3.0)) * resolved(0.025);
      c *= 1.0 - pit * 0.22;
      float edgeDirt = 1.0 - smoothstep(0.0, 0.05, t.edge);
      c *= 1.0 - 0.1 * edgeDirt;
      float gw = max(g_fw, 0.001);
      float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.0065 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.01));
      c = mix(c, vec3(0.36, 0.31, 0.25), grout);
      rough = mix(0.7 - 0.12 * id, 0.95, grout);
      // lippage, raking-light pores and a soft tumbled surface
      h = (-grout * 0.005 - pit * 0.0012) * resolved(0.01) + fbm2(p * 6.0 + id) * 0.0022 + (id2 - 0.5) * 0.0015 * (1.0 - grout) + vnoise2(p * 90.0) * 0.0004 * resolved(0.015);
    }
  } else if (kind > 4.5) {
    c = brokenStone(p, g_fw, rough, h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
    // IMG_2204 and 2206. Continue the same mixed straw and short
    // turf around the western crescent. The old falloff left straight
    // mowing stripes across its narrow strip. This only shades existing
    // lawn pixels. Keep the floor, mulch and path boundaries unchanged.
    float westTurf = smoothstep(-191.,-188.,p.x)*(1.-smoothstep(-179.,-178.,p.x))
      *smoothstep(9.,12.,p.y)*(1.-smoothstep(26.,28.,p.y));
    gardenTurf = max(gardenTurf,westTurf) * (1.-smoothstep(-169.,-167.5,p.x));
    if (gardenTurf>0. && abs(wp.y)<.001) {
      // Rotate the scales independently. Attenuate fine detail in distant
      // or grazing views using the ground footprint computed before branching.
      vec2 field = p-vec2(-169.,20.);
      float dry = fbm2(field*1.36+5.);
      float clump = (vnoise2(mat2(5.,-4.,3.,6.)*field+dry)-.5)
        *(1.-smoothstep(.06,.15,g_fw));
      float shoot = (vnoise2(mat2(19.,12.,-14.,29.)*field+clump)-.5)
        *(1.-smoothstep(.014,.034,g_fw));
      float tip = (vnoise2(mat2(44.,-38.,51.,36.)*field+shoot)-.5)
        *(1.-smoothstep(.006,.016,g_fw));
      // Inverse of the recorded hatch plan rotation. The width of the
      // trampled fringe (roughly 4–13 cm) is provisional, as is the straw.
      vec2 q = p-vec2(${o.at.map(u0).join(",")});
      vec2 cs = vec2(${u0(Math.cos(s))},${u0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(u0).join(",")});
      float border = min(length(max(d,vec2(0.))),max(0.,clayEdge-.36));
      float wear = 1.-smoothstep(.005,.09+.09*clump+.05*shoot,border);
      // Keep the straw in small groups. The photographed garden has
      // blades interleaved with dry tips rather than broad bare patches.
      float straw = .56*smoothstep(.29,.82,dry+.16*clump+.31*shoot+.22*tip);
      float fibre = (vnoise2(mat2(109.,-52.,33.,76.)*field+tip)-.5)
        *(1.-smoothstep(.003,.009,g_fw));
      vec3 turf = mix(vec3(.096,.182,.053),vec3(.316,.278,.125),straw);
      turf = mix(turf,vec3(.271,.201,.119),.72*wear);
      turf *= max(.35,1.+.22*clump+.58*shoot+.76*tip+.86*fibre);
      // IMG_3169. Short interleaved straw around the eastern hatch.
      // Use projected blade spacing across each axis so angled views
      // retain fine detail along the nearer axis without distance crawl.
      float pump = 1.-smoothstep(1.6,3.4,length(field));
      float across = (vnoise2(mat2(103.,26.,-38.,48.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(103.*tuftPixel.x+38.*tuftPixel.y,26.*tuftPixel.x+48.*tuftPixel.y)));
      float along = (vnoise2(mat2(42.,-59.,27.,115.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(42.*tuftPixel.x+27.*tuftPixel.y,59.*tuftPixel.x+115.*tuftPixel.y)));
      float stems = .64*across+.56*along;
      vec3 cut = mix(vec3(.138,.184,.075),vec3(.335,.29,.148),
        clamp(.15+straw+.51*stems+.42*wear,0.,1.));
      cut *= max(.29,1.+.16*clump+.27*shoot+.52*tip+.65*fibre+1.06*stems);
      turf = mix(turf,cut,pump);
      // IMG_2206. Resolve short crossed tufts on the western crescent.
      // Retain broad colour variation at grazing angles.
      if(westTurf>0.) {
        float blade = (vnoise2(mat2(17.,-6.,7.,23.)*field+clump)-.5)
          *(1.-smoothstep(.49,1.11,max(17.*tuftPixel.x+7.*tuftPixel.y,6.*tuftPixel.x+23.*tuftPixel.y)));
        float tuft = (vnoise2(mat2(9.,13.,-11.,7.)*field+.31*blade)-.5)
          *(1.-smoothstep(.50,1.10,max(9.*tuftPixel.x+11.*tuftPixel.y,13.*tuftPixel.x+7.*tuftPixel.y)));
        turf *= max(.45,1.+westTurf*(.66*blade+.53*tuft+.67*stems));
      }
      // Pale, threadbare tufts meet the limestone. Estimated wear
      // remains within a hand span and breaks up in sheltered patches.
      float foot = westWear*(1.-smoothstep(.015,.16+.11*clump,abs(westDistance)));
      turf = mix(turf,vec3(.345,.278,.141)*(.91+.47*shoot+.32*tip),
        foot*smoothstep(.17,.72,dry+.39*clump+.15*shoot));
      c = mix(c,turf,gardenTurf);
      h = mix(h,.002+.003*clump+.003*shoot+.002*tip-.002*wear,gardenTurf);
    }
  } else {
    float n = fbm2(p * 3.5);
    // bark-mulched bed with low green moss and fallen leaves, never a black void
    c = vec3(0.26, 0.17, 0.1) * (0.75 + 0.5 * n);
    float moss = smoothstep(0.45, 0.7, fbm2(p * 2.2 + 5.0));
    c = mix(c, vec3(0.09, 0.17, 0.05), moss * 0.3);
    float leaf = smoothstep(0.7, 0.78, vnoise2(p * 13.0 + 3.0)) * resolved(0.05);
    c = mix(c, vec3(0.42, 0.3, 0.13), leaf * 0.6);
    rough = 0.97;
    h = n * 0.01 + vnoise2(p * 40.0) * 0.003;
  }
  for (int i = 0; i < ${je.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      if (elenaHall) {
        c = elenaMosaic(m, hlf, rough, h);
        glaze = 0.0;
        continue;
      }
      uMatHalf = hlf / min(hlf.x, hlf.y);
      float pr, ph; vec3 pc = pebbles(p, m / min(hlf.x, hlf.y), pr, ph);
      // a thin terracotta-tile kerb frames the mat
      float frame = step(min(hlf.x - abs(m.x), hlf.y - abs(m.y)), 0.035);
      c = mix(pc, vec3(0.42, 0.17, 0.08), frame); rough = mix(pr, 0.8, frame); h = ph; glaze = 0.0;
    }
  }
  if (kind > 0.5 && kind < 2.5) {
    vec2 cell = floor(p / 0.09);
    float hc = hash21(cell);
    float near = 1.0 - smoothstep(0.05, 0.45, edgeD);
    if (hc > 1.0 - 0.10 * near - 0.006) {
      vec2 o = hash22(cell) - 0.5;
      vec2 f = fract(p / 0.09) - 0.5 - o * 0.5;
      float r = length(f * vec2(1.0, 1.6 + hash11(hc * 9.0)));
      float petal = smoothstep(0.2, 0.14, r) * resolved(0.03);
      vec3 pcol = mix(vec3(0.55, 0.03, 0.22), vec3(0.42, 0.10, 0.06), step(0.8, hash11(hc * 3.0)));
      c = mix(c, pcol, petal); rough = mix(rough, 0.6, petal); glaze *= 1.0 - petal; h += petal * 0.0006;
    }
  }
  if (kind > 0.5 && kind < 3.5) {
    // grit and wear in the margins, the odd dry leaf
    float near2 = 1.0 - smoothstep(0.0, 0.3, edgeD);
    float grit = mix(0.25, vnoise2(p * 70.0), resolved(0.02)) * fbm2(p * 4.0);
    c = mix(c, c * vec3(0.72, 0.68, 0.62), near2 * smoothstep(0.15, 0.4, grit) * 0.6);
    rough = mix(rough, 0.9, near2 * 0.5);
    vec2 lc = floor(p / 0.23);
    float hl = hash21(lc + 13.1);
    if (hl > 0.985 - 0.05 * near2) {
      vec2 o = hash22(lc + 2.0) - 0.5;
      float ang = hl * 40.0;
      vec2 f = fract(p / 0.23) - 0.5 - o * 0.4;
      f = vec2(cos(ang) * f.x - sin(ang) * f.y, sin(ang) * f.x + cos(ang) * f.y);
      float leafm = smoothstep(0.05, 0.0, length(f * vec2(1.0, 2.6)) - 0.12) * resolved(0.06);
      vec3 lcol = mix(vec3(0.33, 0.2, 0.07), vec3(0.45, 0.32, 0.12), hash11(hl * 7.0));
      c = mix(c, lcol, leafm); rough = mix(rough, 0.85, leafm); glaze *= 1.0 - leafm; h += leafm * 0.0008;
    }
  }
  // IMG_2713: the pale edge meets broken stone and grass on a curve.
  // Fade across filtered atlas texels instead of thresholding two bump maps.
  float seam = smoothstep(0.26,0.5,plan.g) * (1.0-smoothstep(0.5,0.94,plan.g));
  c = mix(c,vec3(0.72,0.635,0.51),seam);
  h *= 1.0-seam;
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
  ${C3}
  ${F3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function O3(t="terracotta"){return T0({key:t,surface:zl+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  vec2 axis = uCoverA[0].zw;
  vec2 rel = wp.xz - uCoverA[0].xy;
  vec2 local = vec2(dot(rel,axis) + uCoverB[0].x, dot(rel,vec2(-axis.y,axis.x)));
  bool tread = abs(wn.y) > 0.7 && local.x >= 0.0 && local.x <= 1.01 && abs(local.y) <= uCoverB[0].y;
  if (abs(wn.y) > 0.7 && local.x > 1.5 && local.x < 5.6 && abs(local.y) < 2.85) q = local;
  if (tread) q = local * vec2(0.96,1.0);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function H3(){return T0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Y3(){return T0({key:"roof",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float w = 0.21;
  float col = floor(uv.x / w);
  float u = fract(uv.x / w);
  float off = hash11(col + 0.5) * 0.3;
  float row = floor(uv.y / 0.36 + off);
  float v = fract(uv.y / 0.36 + off);
  float profile = sin(u * 3.14159);
  float cap = step(0.5, mod(col, 2.0));
  float hp = mix(profile * 0.45, profile, cap);
  float lip = smoothstep(0.85, 1.0, v) * 0.4;
  float id = hash21(vec2(col, row));
  vec3 c = mix(vec3(0.40, 0.16, 0.085), vec3(0.58, 0.28, 0.14), id);
  c *= 0.72 + 0.32 * hp;
  float lichen = smoothstep(0.55, 0.75, fbm2(wp.xz * 2.2 + wp.y));
  c = mix(c, vec3(0.42, 0.40, 0.30), lichen * 0.5);
  s.albedo = c;
  s.rough = 0.72;
  s.height = hp * 0.035 - lip * 0.01;
  s.ao = 0.55 + 0.45 * hp;
  return s;
}`})}function V1(t=new G0(.28,.14,.07),o="timber"){return T0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  // Lower the contrast between stained rails and panels in the hall.
  vec2 delta = wp.xz - uCoverA[0].xy;
  float along = dot(delta,uCoverA[0].zw);
  float across = abs(dot(delta,vec2(-uCoverA[0].w,uCoverA[0].z)));
  float door = (1.-smoothstep(3.1,3.5,abs(along+1.)))
    * smoothstep(1.58,1.69,across) * (1.-smoothstep(2.55,2.75,across))
    * (1.-smoothstep(2.45,2.7,wp.y));
  c = mix(c, c * .34 + vec3(.036,.012,.005),door);
  s.albedo = c;
  // IMG_2206. Dark stained west shutters and the shadowed recess
  // glimpsed through each louvre. Preserve the other timber finishes.
  if (vPSeed>9.5 && vPSeed<11.5) {
    s.albedo *= vec3(.48,.42,.44);
    if (vPSeed>10.5) s.ao=.36;
  }
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${u0(j0+Mn)} + (-vPSeed > .85 ? .90 : .10);
    float localY = uv.y-bottom;
    float rail = min(localY,-vPSeed-localY);
    float joint = min(uv.x,.106-uv.x);
    float shade = 1.-smoothstep(.004,.030,rail);
    float bevel = 1.-smoothstep(.001,.009,joint);
    s.albedo *= .83;
    s.ao = (1.-.55*shade)*(1.-.37*bevel);
  }
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Jc(t,o){return T0({key:o,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 7.0);
  float chip = smoothstep(0.68, 0.74, fbm3(wp * 23.0 + 3.0));
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function X3(){return T0({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  // IMG_2287. Frosted, unlit panes on the single garden post.
  vec2 post = wp.xz - vec2(-151.92837,58.49638);
  if (wp.y > 2.80 && wp.y < 3.14 && dot(post,post) < .033) {
    s.albedo = vec3(.39,.415,.394) * (.88+.18*dirt);
    s.rough = .42;
  }
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Z3(){const t=T0({key:"awning",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = (wp.x + wp.z) / 0.26;
  float w = max(fwidth(k), 0.02);
  float st = smoothstep(0.5 - w, 0.5 + w, fract(k)) - smoothstep(1.0 - w, 1.0, fract(k));
  vec3 c = mix(vec3(0.84, 0.83, 0.78), vec3(0.04, 0.16, 0.48), st);
  c *= 0.9 + 0.12 * fbm2(wp.xz * 3.0 + wp.y);
  s.albedo = c;
  s.rough = 0.85;
  s.trans = 0.0;
  return s;
}`});return t.side=uo,t}function vc(t="leaves",o=.55){const e=T0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float vein = smoothstep(0.03, 0.0, abs(uv.x - 0.5)) * 0.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  ${t==="fronds"?`
  // IMG_2800 / 2967. The fan pleats overlap at the petiole. Keep
  // their centres deep green and transmit more light at the open tips.
  vec2 fanAxis = normalize(vec2(19.67,33.76));
  vec2 fanPos = wp.xz-vec2(-164.75,18.93);
  float station = dot(fanPos,fanAxis);
  float side = dot(fanPos,vec2(-fanAxis.y,fanAxis.x));
  float bed = smoothstep(32.,33.1,station)*(1.-smoothstep(38.65,39.15,station))
    *smoothstep(.34,.74,side)*(1.-smoothstep(2.35,2.8,side))
    *(1.-smoothstep(1.9,2.4,wp.y));
  float tip = smoothstep(.03,.91,uv.y);
  float folded = abs(dot(wn.xz,fanAxis));
  s.trans *= mix(1.,(.14+.51*tip)*(.63+.37*folded),bed);
  s.albedo *= mix(vec3(1.),mix(vec3(.51,.68,.72),vec3(.86,.98,.91),tip),bed);`:""}
  s.height = vein * 0.0004;
  return s;
}`});return e.side=uo,e}function Sr(t=new G0(.2,.15,.11),o="bark"){return T0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function K3(){return T0({key:"pot",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 6.0);
  float salt = smoothstep(0.55, 0.8, fbm3(wp * 3.0 + 7.0));
  vec3 c = vec3(0.52, 0.22, 0.11) * (0.8 + 0.35 * n);
  c = mix(c, vec3(0.7, 0.66, 0.6), salt * 0.45);
  s.albedo = c;
  s.rough = 0.85;
  s.height = vnoise(wp * 50.0) * 0.0008;
  return s;
}`})}function Pr(t=null,o=new G0(.78,.78,.74),e="ceramic"){return T0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function J3(){return T0({key:"coping",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 3.0);
  float fw = length(fwidth(wp));
  float pit = smoothstep(0.74, 0.82, vnoise(wp * 40.0)) * (1.0 - smoothstep(0.006, 0.015, fw));
  float vein = smoothstep(0.02, 0.0, abs(fbm3(vec3(wp.x * 2.0, wp.y * 10.0, wp.z * 2.0)) - 0.5));
  vec3 c = vec3(0.88, 0.82, 0.69) * (0.93 + 0.1 * n);
  c *= 1.0 - pit * 0.12 - vein * 0.06;
  s.albedo = c;
  s.rough = 0.62 - 0.08 * n;
  s.height = -pit * 0.0006 + n * 0.0012;
  return s;
}`})}function Q3(){return T0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function td(){return T0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function ed(){return T0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function od({centre:t,depths:o,steps:e}){return T0({key:"water",uniforms:{uBasin:{value:new No(...t,...o)},uFlight:{value:e?new No(...e.start,...e.forward):new No},uBend:{value:new tt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
uniform vec4 uBasin, uFlight;
uniform vec3 uBend;
float ridgeN(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float causticOrganic(vec2 p, float t, float fw){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  float a = ridgeN(p * 1.1 + w + t * 0.05);
  float b = ridgeN(p * 2.3 - w * 0.8 + 5.1 - t * 0.07);
  float c = pow(a, 5.0) * 0.65 + pow(b, 6.0) * 0.35;
  return c * (1.0 - smoothstep(0.03, 0.2, fw));
}
float g_sunVisPool(vec3 wp){ return 1.0; }
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  float t = uTime;
  // wind ripples: long swell, cross chop and fine cat's-paw octaves
  float h = 0.0;
  h += sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004;
  h += (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02;
  h += (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
  h += (vnoise2(p * 9.0 + vec2(t * 0.6, -t * 0.4)) - 0.5) * 0.0028;
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
  float dc = length(p - uBasin.xy);
  float depth = mix(uBasin.z, uBasin.w, smoothstep(0.5, 5.5, dc));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  bool curved = uBend.z > 1.5;
  vec2 flight = fp - uFlight.xy;
  vec2 bend = fp - uBend.xy;
  float run = curved ? 2.14-length(bend) : dot(flight,uFlight.zw);
  float span = curved ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(uFlight.w,-uFlight.z))));
  float steps = step(0.5,uBend.z) * span * step(-0.12,run) * step(run,1.14);
  float tread = clamp(floor(run / 0.38),0.0,2.0);
  float nose = 1.0 - smoothstep(0.012,0.032+fw,abs(mod(run+0.19,0.38)-0.19));
  tile = mix(tile,vec3(0.56,0.91,0.95)-nose*vec3(0.43,0.42,0.24),steps);
  depth = mix(depth,0.21+0.23*tread,steps);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.42, 0.42, 0.14) * depth * 1.7);
  // clear water: the floor colour comes through by absorption (no milky diffuse film on top)
  s.albedo = tile * absorb * (0.5 + 0.75 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.03, 0.12, 0.17) * 0.55;
  // Fresnel reflection on the rippled surface: warm amber sky low down, deep blue overhead, and the warm band of
  // sunlit cream / terracotta house fronts around the pool near the horizon (the SSR adds the exact facades on top)
  {
    vec2 e1 = vec2(0.03, 0.0);
    float hc = (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hx = (fbm2((p + e1) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hz = (fbm2((p + e1.yx) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1.yx) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    vec3 Nr = normalize(vec3(-(hx - hc) / 0.03 * 2.2, 1.0, -(hz - hc) / 0.03 * 2.2));
    vec3 Rr = reflect(V, Nr);
    float cosV = clamp(dot(-V, Nr), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
    float ry = max(Rr.y, 0.0);
    vec3 skyR = mix(vec3(1.0, 0.58, 0.28), vec3(0.3, 0.42, 0.72), smoothstep(0.05, 0.55, ry));
    float az = atan(Rr.z, Rr.x);
    float facade = 0.82 + 0.18 * vnoise2(vec2(az * 14.0, 0.0)) - 0.35 * smoothstep(0.55, 0.62, vnoise2(vec2(az * 40.0, ry * 30.0)));
    vec3 houseR = mix(vec3(1.0, 0.8, 0.55), vec3(0.85, 0.42, 0.25), smoothstep(0.13, 0.16, ry) * 0.7) * facade;
    float band = 1.0 - smoothstep(0.15, 0.2, ry);
    vec3 refl = mix(skyR * 0.75, houseR, band) * uSunColor * 0.16;
    s.emissive += refl * F * 2.3;
    s.albedo *= 1.0 - F * 0.6;
  }
  // golden sun glints dancing on the ripple crests (stronger toward grazing view)
  float gl = vnoise2(p * 6.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 9.5 - vec2(t * 0.4, t * 0.6));
  float gl2 = vnoise2(p * 17.0 + vec2(-t * 0.9, t * 0.8));
  float glint = smoothstep(0.6, 0.7, gl) * smoothstep(0.66, 0.8, gl2) * (1.0 - smoothstep(0.03, 0.09, pfwidth(p)));
  float graze = 1.0 - abs(V.y);
  // crisp golden sparkles on the sunward ripple crests
  float sunward = 0.6 + 0.4 * max(dot(normalize(vec2(uSunDir.x, uSunDir.z)), normalize(V.xz)), 0.0);
  s.emissive += uSunColor * vec3(1.0, 0.72, 0.36) * glint * (0.5 + 2.2 * graze * graze) * 2.4 * sunward;
  s.rough = 0.02;
  s.clear = 1.0; s.ccRough = 0.02;
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function nd(){return T0({key:"pooltile",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  float fw = pfwidth(q);
  float tres = 1.0 - smoothstep(0.006, 0.015, fw);
  vec3 c = mix(vec3(0.38, 0.72, 0.8), vec3(0.55, 0.86, 0.9), mix(0.5, hash21(t.id), tres));
  // blue waterline band
  c = mix(c, vec3(0.08, 0.26, 0.6), step(-0.08, wp.y) * step(wp.y, -0.02));
  float gr = (1.0 - smoothstep(0.0012, 0.0024 + fw, t.edge)) * tres;
  c = mix(c, vec3(0.75), gr * 0.5);
  s.albedo = c;
  s.rough = 0.25;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`})}function l2(t=6){return T0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function sd(){const t=T0({key:"lanternpane",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  // The single Elena pendant is unlit in IMG_2520. A translucent
  // neutral pane catches daylight without the shared amber flicker.
  vec2 rel = wp.xz - uCoverA[0].xy;
  if (dot(rel,rel) < 6.25 && abs(dot(rel,uCoverA[0].zw)+1.925) < .12) {
    s.albedo = vec3(.49,.51,.48) * (.7+.45*seed);
    s.alpha = .23+.40*f+.09*seed;
    s.rough = .27;
    return s;
  }
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`});return t.transparent=!0,t.depthWrite=!1,t.side=uo,t}function ra(t,o){return T0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ad(){return T0({key:"coir",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz;
  float f = vnoise2(q * vec2(260.0, 70.0)) * vnoise2(q * vec2(70.0, 260.0));
  float n = fbm2(q * 6.0);
  vec3 c = vec3(0.34, 0.22, 0.1) * (0.65 + 0.7 * f) * (0.85 + 0.3 * n);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), smoothstep(0.45, 0.8, fbm2(q * 2.0 + 3.0)) * 0.5);
  // worn, trodden centre (flattened, paler, dusty) and frayed darker edges where the fibre has broken off
  float trod = smoothstep(0.55, 0.85, fbm2(q * 3.5 + 1.7));
  c = mix(c, vec3(0.42, 0.33, 0.21), trod * 0.45);
  float fray = smoothstep(0.6, 0.9, vnoise2(q * 45.0)) * smoothstep(0.5, 0.75, fbm2(q * 9.0 + 4.0));
  c = mix(c, c * 0.45, fray * 0.6);

  // IMG_2537 faces north through the western pair of recesses.
  // Approximate the contrasting woven motifs on the existing insets.
  vec2 rel = wp.xz - vec2(${u0(D0.ox)},${u0(D0.oz)});
  vec2 axis = vec2(${u0(D0.ax)},${u0(D0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${u0(Ca.find(t=>t.side>0).bays[1])}
                          : ${u0(Ca.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${u0(O0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${u0(j0+Mn+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .30) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.x+matP.y,matP.x-matP.y)*.7071;
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.064+.056*row,.0735),vec2(.128,.147)) - vec2(.064,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.128+.5+.4375*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      vec3 weave = mix(vec3(.63,.342,.142),vec3(.009,.006,.005),ink*(1.-worn));
      c = weave * (.64 + .74*f + .36*n);
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // IMG_2197/2799. Provisional contact shade where the trained pair
  // intersects the soil at y=.138. Keep it off vertical kerbs and mats.
  if (wn.y > .9 && abs(wp.y-.138)<.002) {
    float stemA = 1.-smoothstep(.066,.174,distance(q,vec2(-143.58727,53.67084)));
    float stemB = 1.-smoothstep(.044,.145,distance(q,vec2(-143.42179,53.60127)));
    s.ao *= 1.-.25*max(stemA,stemB);
  }
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function rd(){return T0({key:"soilmound",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz + wp.y * 0.7;
  float n = fbm2(q * 4.0);
  float crumbs = vnoise2(q * 60.0);
  vec3 c = vec3(0.1, 0.065, 0.04) * (0.7 + 0.6 * n) * (0.8 + 0.4 * crumbs);
  float chip = smoothstep(0.72, 0.8, vnoise2(q * 18.0 + 4.0));
  c = mix(c, vec3(0.3, 0.19, 0.1), chip * 0.6);
  float peb = smoothstep(0.86, 0.9, vnoise2(q * 34.0 + 9.0));
  c = mix(c, vec3(0.45, 0.42, 0.38), peb * 0.7);
  float leaf = smoothstep(0.82, 0.86, vnoise2(q * 11.0 + 2.0));
  c = mix(c, vec3(0.4, 0.27, 0.1), leaf * 0.55);
  s.albedo = c;
  s.rough = 0.97;
  s.height = n * 0.02 + crumbs * 0.004 + chip * 0.003 + peb * 0.004;
  return s;
}`})}function cd(t,o,e){const n=t.painted,s=t.ironBlack,a=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),La(o(n),Array.from({length:25},(x,w)=>{const i=-5.22+w*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let x=0;x<12;x++){const w=-5.074+x*.079;e(a,11.51,11.55,w,w+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const x of[-5.66,-3.39]){e(n,11.65,11.78,x-.63,x+.63,4,5.92),e(a,11.63,11.66,x-.5,x+.5,4.1,5.72);for(let w=0;w<24;w++)e(a,11.592,11.633,x-.48,x+.48,4.11+w*.066,4.161+w*.066);e(n,11.55,11.79,x-.66,x+.66,5.73,5.85)}function r(x,w,i,c,f,h,p){const g=x-i/2,b=x+i/2,v=(k,m,M,S,P,A,E)=>e(k,m,M,w+(h>0?S:-P),w+(h>0?P:-S),c+A,c+E),y=p==="gate";y||v(t.glass,g,b,0,.035,0,f);for(const k of[g-.06,b])v(n,k,k+.06,-.012,y?.11:.122,-.04,f+.065);if(v(n,g-.09,b+.09,0,.11,f,f+.085),v(t.terracotta,g-.08,b+.08,0,.14,-.04,0),p==="grille"){for(let k=g;k<=b;k+=.106)v(s,k,k+.016,.118,.134,0,f);for(const k of[0,.19,f*.53,f-.18,f-.025])v(s,g,b,.104,.126,k,k+.024);for(const k of[g,b-.032])v(s,k,k+.032,.035,.14,0,f);v(a,x-.024,x+.024,.034,.06,0,f);return}const z=Math.ceil(i/.088);for(let k=0;k<z;k++){const m=g+k*i/z;v(k%5===1?t.timberBench:a,m,m+i/z-.003,.034,.063,.01,f)}for(const k of[g,x-.024,b-.048])v(a,k,k+.048,.06,.081,0,f);if(y){for(const k of[.01,f-.13])v(a,g,b,.064,.085,k,k+.112);v(t.brass,b-.14,b-.084,.064,.108,.89,1.04),v(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let k=.07;k<f-.06;k+=.06)v(a,g+.04,b-.04,.061,.09,k,k+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[x,w,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(x,w,i,1.58,1.55,1,"grille");for(const[x,w,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(x,w,i,4.19,1.56,1,"shutter");for(const[x,w]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(x,w,1.38,4.05,1.63,-1,"shutter");for(const[x,w,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,x,w,i-.22,i+.108,6.18,6.36),e(n,x,w,i-.16,i+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const x of[11.87,12.91])e(a,x,x+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const x of[29.55,31.97]){const w=x<31;e(n,w?x-.03:32,w?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,w?x:32,w?29.68:x+.17,-1.86,-1.67,1.15,3.2),e(n,x-.03,x+.2,-1.9,-1.64,1.57,1.606)}La(o(n),Array.from({length:43},(x,w)=>{const i=Math.cos(Math.PI*(1-w/42)),c=30.845+1.155*i,f=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const x of[27.19,27.94])e(n,x,x+.06,.875,1.035,.42,.998);for(const[x,w]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,x,w,.947,1.08,.41,.91),e(n,x,w,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const x of[31.86,32.056])for(const w of[-1.44,-1.226])e(s,x,x+.02,w,w+.02,2.58,2.89);const d=Jc(new G0(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=R3();l.name="cast-lid";const u=o(l);for(let x=0;x<48;x++){let w=function(f,h){const p=29.99+Math.cos(f)*.192;return[p,be(p)+h,-.63+Math.sin(f)*.192]};const i=x*Math.PI/24,c=(x+1)*Math.PI/24;for(const f of[1,-1]){const h=f>0?.004:-.01,p=[0,f,0],g=u.vertex([29.99,be(29.99)+h,-.63],p,0,0),b=v=>u.vertex(w(v,h),p,.192*Math.cos(v),.192*Math.sin(v));u.tri(g,b(f>0?c:i),b(f>0?i:c))}u.quad(w(i,-.01),w(i,.004),w(c,.004),w(c,-.01))}for(const[x,w,i]of[[0,9.79,-1.06],[0,Ra,1.06],[Qn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=x;c<w;c+=.54){const f=Math.min(w,c+.54);e(n,c,f,i-.06,i+.06,.21,be(c)+.114),e(n,c,f,i-.049,i+.049,be(c)+.112,be(c)+.124)}for(const x of[.45,26.08]){const w=be(x);for(let i=0;i<57;i++)e(d,x-.055,x+.055,-1+i*.035,-.982+i*.035,w-.004,w+.007);for(const i of[x-.066,x+.055])e(d,i,i+.011,-1,1,w-.008,w+.008)}for(const[x,w,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=be(x)+(x<4?.075:.007);e(d,x-i/2,x+i/2,w-i*.42,w+i*.42,c-.03,c),e(d,x-i*.46,x+i*.46,w-i*.38,w+i*.38,c,c+.004);for(let f=-5;f<=5;f++){const h=x+f*i*.075;e(d,h-.004,h+.004,w-i*.34,w+i*.34,c+.004,c+.006)}}for(const[x,w]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=be(x),c=x===1.8?2.83:.61;if(e(t.ironGreen,x-.065,x+.065,w-.065,w+.065,i,i+c),e(t.lanternPane,x-.11,x+.11,w-.11,w+.11,i+c-.16,i+c+.042),e(s,x-.133,x+.133,w-.133,w+.133,i+c+.04,i+c+.086),c>1){for(let f=0;f<9;f++){const h=.18-.017*f;e(s,x-h,x+h,w-h,w+h,i+c+.086+f*.02,i+c+.106+f*.02)}e(t.steel,x-.16,x+.16,w-.02,w+.086,i+2.28,i+2.39)}}}const Sl=()=>T0({key:"eva-pressed-clay",surface:Xh+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${u0(me.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${u0(me.face.porch)};
  bool tread=face==${u0(me.face.tread)};
  float approach=smoothstep(${u0(me.blendStart)},${u0(me.end)},uv.x);
  float pitch=(porch||tread)?${u0(me.porch.pitch)}:${u0(me.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${u0(me.porch.halfJoint)}:mix(${u0(me.clay.halfJoint)},${u0(me.ramp.halfJoint)},approach);
  float chips=smoothstep(.68,.84,vnoise2(p*39.))*(1.-smoothstep(.004,.019,fw));
  float edge=t.edge+(fine-.5)*.004-.009*chips;
  float clay=smoothstep(joint-.65*fw,joint+.65*fw+.002,edge);
  float lip=smoothstep(.011,.026,edge);
  vec3 col=mix(vec3(.42,.164,.095),vec3(.61,.295,.182),id);
  col*=.79+.37*mottle+.09*fine;
  if(uv.x<5.){
    float crack=abs(p.y-.34*sin(uv.x*2.6)-.056*vnoise2(p*15.)-.11);
    col*=1.-.68*(1.-smoothstep(.001,.003+fw*.42,crack))*(1.-smoothstep(1.3,2.2,uv.x));
  }
  float pits=smoothstep(.78,.91,fine)*(1.-smoothstep(.003,.012,fw));
  float wear=fbm2(p*2.6+4.);
  col=mix(col,vec3(.7,.47,.32),(.14+.28*chips)*(1.-lip));
  col*=1.-.29*smoothstep(.60,.78,fbm2(p*7.+id*8.));
  col*=1.-.48*pits-.28*smoothstep(.61,.79,wear);
  vec3 mortar=vec3(.37,.348,.305)*(.75+fine*.44);
  mortar=mix(mortar,vec3(.17,.14,.11),approach);
  col*=mix(vec3(1.),vec3(.93,.89,.81),approach);
  s.albedo=mix(mortar,col,clay);
  s.height=clay*(.002+.002*lip-.001*pits)+.0007*fine;
  if(porch){
    s.albedo=porchInsert(s.albedo,t.local,fw);
  }else if(!tread && abs(uv.y)>${u0(me.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Pl=()=>T0({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),Ai=()=>T0({key:"eva-earth",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float dry=fbm2(wp.xz*3.7);
  float grit=vnoise2(wp.xz*132.);
  float grit2=vnoise2(wp.xz*53.);
  s.albedo=mix(vec3(.056,.028,.016),vec3(.28,.183,.09),dry)*(.49+.82*grit+.2*grit2);
  s.albedo+=.11*smoothstep(.75,.88,grit2);
  s.rough=.965;
  s.height=.004*grit+.008*grit2+.013*dry;
  return s;
}`});function id(t,o=1,e=!0){const n=new ro;n.name="W2",n.position.set(Je.ox,0,Je.oz),n.rotation.y=Math.atan2(-Je.az,Je.ax);const s=Sl(),a=Pl(),r=Ai(),d=new Map;function l(m){return d.has(m)||d.set(m,new W0),d.get(m)}function u(m,M,S,P,A,E,_){l(m).box(M,E,P,S,_,A)}function x(m,M,S,P,A,E=0,_=!1){const G=[M,...Ka.filter(D=>D>M&&D<S),S];function T(D,W){return[D,be(D)+E,W+(_?$o(D):0)]}for(let D=1;D<G.length;D++){const W=G[D-1],q=G[D];l(m).quadUV(T(W,P),T(W,A),T(q,A),T(q,P),[W,P],[W,A],[q,A],[q,P])}}let w=0;for(const m of me.drains)x(s,w,m-me.drainHalfWidth,-1,1),x(t.ironBlack,m-me.drainHalfWidth,m+me.drainHalfWidth,-1,1),w=m+me.drainHalfWidth;x(s,w,Ve,-1,1,0,!0);const i=m=>{const[M,S]=z0(Je,...ct(Zo,me.ramp.end,-m));return[M,.5,S]};l(s).quadUV([Ve,be(Ve),$o(Ve)-1],[Ve,be(Ve),$o(Ve)+1],i(1.05),i(-1.05),[Ve,-1],[Ve,1],[Ve+me.gate-me.ramp.end,1.05],[Ve+me.gate-me.ramp.end,-1.05]),x(t.lawn,0,9.9,-6,-1,.07);for(const[m,M,S]of[[0,Ra,3.6],[Qn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])x(r,m,M,1,S,.06);for(const[m,M,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){x(s,m,M,1,S);for(const P of[m-.11,M])u(a,P,P+.11,1.1,S,.25,be(P)+.115)}x(s,20.78,23.61,-1.5,-1),x(s,11.45,16.3,-1.82,-1),x(s,9.9,11.45,-5.15,-1),u(a,9.79,9.9,-6,-1,.26,be(9.9)+.12),x(r,9.9,11.45,-6,-5.15,.06),u(a,9.9,11.45,-5.25,-5.15,.26,.918),x(s,24.24,29.5,1,1.24),u(a,24.32,28.55,1.21,3.24,.3,.67);function c(m,M,S,P,A=2){u(a,m,M,S,P,0,be((m+M)/2)+A)}c(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])c(m,m+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),u(t.timber,6.025,6.975,3.58,3.67,.73,2.69),u(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),u(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),u(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),u(a,11.92,12.94,-3.52,-1.8,2.91,6.45),u(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),u(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,M]of[[16.3,20.78],[23.61,29.54]]){u(t.painted,m,M,-1.5,-1,0,be(m)+.29);const P=be(m)+.29;u(r,m+.066,M-.066,-1.5+.01,-1.078,P,P+.022),u(a,m,M,-1.078,-.992,P,P+.067);for(const A of[m,M-.066])u(a,A,A+.066,-1.5,-1.078,P,P+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),u(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(m,M,S,P,A,E,_=me.face.tread){const G=l(t.terracotta),T=[[m,E,S],[m,E,P],[M,E,P],[M,E,S]],D=T.map(([q,,j])=>[q,A,j]);G.quad(D[3],D[2],D[1],D[0]);for(let q=0;q<4;q++){const j=(q+1)%4;G.quad(D[q],D[j],T[j],T[q])}const W=l(s);W.seed=_,W.quadUV([m,E,S],[m,E,P],[M,E,P],[M,E,S],[m,S],[m,P],[M,P],[M,S]),W.seed=me.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,me.face.porch),u(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),u(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const h=(m,M)=>[m,be(m)+M,$o(m)-1],p=(m,M)=>[[30.82,M,-1.8],h(30.82,m),h(32,m),[32,M,-1.8]];yo(l(t.painted),p(0,.805),0,.32);const g=W3();g.name="porch-mat",yo(l(g),p(.015,.82),.015);for(const[m,M,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(E,_)=>[E,be(E),_],A=E=>$o(E)-1;l(s).quadUV(P(m,S),P(m,A(m)),P(M,A(M)),P(M,S),[m,S-$o(m)],[m,-1],[M,-1],[M,S-$o(M)])}function b(m,M,S,P,A,E){const _=(G,T)=>[G,be(G)+A,T];yo(l(E),[_(m,P),_(m,$o(m)-1-S),_(M,$o(M)-1-S),_(M,P)],0,.25)}const v=34.18,y=(m,M)=>[m,be(m)+.19,M];b(32.08,v-.08,0,-2.27,.17,a),yo(l(r),[y(32.08,-2.27),y(32.08,$o(32.08)-1.081),y(v-.08,$o(v-.08)-1.081),y(v-.08,-2.27)],.02);for(const m of[32,v-.08])b(m,m+.08,0,-2.27,.24,a);const z=(m,M)=>[m,be(m)+.24,$o(m)-1-M];yo(l(a),[z(32.08,.081),z(32.08,0),z(v-.08,0),z(v-.08,.081)],.07),b(v,Ve,0,-1.96,.17,a),c(34.18,Ve,-2.32,-1.91,2.27);const k=Ve-32.94;l(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),x(s,29.5,Ve,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),u(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),La(l(t.painted),Array.from({length:31},(m,M)=>{const S=24.82+M*.047,P=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,P,.98],[S,P,1.32],[S,2.66,1.32]]}));for(const m of[24.9,26.02])u(a,m,m+.11,.986,1.31,.32,2.69);for(const[m,M]of[[24.24,24.9],[26.13,28.42]])u(a,m,M,1.006,1.262,2.61,2.716);u(a,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),u(a,28.65,29.84,1.04,3.42,3.01,6.26),u(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),u(t.painted,28.65,29.84,.93,1.96,.45,.71),u(t.painted,28.65,29.84,1.22,1.96,.71,.87),u(a,28.42,28.65,1.04,3.43,.42,6.26),u(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),u(a,32.04,32.94,.46,3.42,2.7,6.26),u(t.terracotta,32.04,32.94,.43,.66,.4,.57),u(a,31.91,32.04,.46,1.02,.31,6.26),u(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),cd(t,l,u),e&&bl(l,t,o);for(const[m,M]of d){const S=new B0(M.build(),m);S.name=m===s?"W2-clay":m===a?"W2-lime":m===r?"W2-earth":"W2-"+(Object.keys(t).find(P=>t[P]===m)??(m.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function ld(t,o){const e=new ro;e.name="W2-planting",e.position.set(Je.ox,0,Je.oz),e.rotation.y=Math.atan2(-Je.az,Je.ax);const n=new Map;bl(r=>(n.has(r)||n.set(r,new W0),n.get(r)),t,o);const s=new Set(Object.values(t)),a=Array.from(n,([r,d])=>{const l=new B0(d.build(),r);return l.name="W2-"+(Object.keys(t).find(u=>t[u]===r)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const r of a)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},e}function gc(t,o,e,n,s,a=s*.86){const[r,d]=ct(o,e,n);return{id:t,x:r,z:d,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:$1,across:U1}=ho.pebbleMat,Il={id:"B0",lanes:nn,rectangles:Io,mats:[gc("walkway",D0,($1[0]+$1[1])/2,(U1[0]+U1[1])/2,($1[1]-$1[0])/2,(U1[1]-U1[0])/2),gc("inner",Te,4.85,0,.76),gc("miguel",Ue,4.9,0,.8)]};function wc(t){return{value:new No(t.ox,t.oz,t.ax,t.az)}}function hd(t){const o=H5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:wc(Zo),uSouth:wc(Xe),uGateway:wc($e),uDeck:{value:new No(se.x0,se.x1,se.z0,se.z1)}}}function Fs(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function _l(t){return Fs(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const ss={cervantes:xi(0),west:de(2,0),eva:qn(0),east:qn(Ve),south:Hn(0,0),alberto:de(Ma,0)},Bs=[{id:"B0",bounds:Ja,joins:["cervantes","east","south","alberto"],surface:Il},{id:"E1",bounds:Fs([ss.alberto,de(Ea,0)],6),joins:["alberto"]},{id:"W1",bounds:Fs([ss.west,ss.cervantes,de(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Fs([Us(-2,-2),Us(-2,10.5),Us(53,-2),Us(53,10.5),ss.west,ss.eva],3),joins:["west","eva"]},{id:"W2",bounds:Fs([ss.eva,ss.east],4),joins:["eva","east"]},{id:"MP2",bounds:Fs(qa.flatMap(({a:t,b:o,l:e,r:n,t:s,s:a})=>[Hn(t,e),Hn(t,s),Hn(o,n),Hn(o,a)]),4),joins:["south"]}],e1=_l(Bs.map(t=>t.bounds)),dd={x0:-245,x1:-75,z0:-35,z1:135},Al=_l([dd,z5,Fs([[e1.x0,e1.z0],[e1.x1,e1.z1]],12)]),fd=Bs.flatMap(t=>t.surface?[t.surface]:[]);function ud(t,o,e){const n=[{id:"W1",build:()=>d3(o,e)},{id:"W2",build:()=>ld(o,e)}],s=new Set(Bs.map(r=>r.id));if(s.size!==Bs.length)throw Error("Duplicate section ID");for(const[r,[d,l]]of Object.entries(ss)){const u=Bs.filter(x=>x.joins.includes(r));if(u.length!==2||u.some(({bounds:x})=>d<x.x0||d>x.x1||l<x.z0||l>x.z1))throw Error("Unpaired or uncovered join "+r)}const a=n.map(({id:r,build:d})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const l=Bs.find(i=>i.id===r).bounds;let u;function x(){u==null||u.userData.dispose(),u=void 0}function w(i,c,f){const h=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!u&&h<=26)u=d(),t.add(u),u.updateWorldMatrix(!0,!0);else if(u&&h>(f?26:32))x();else return!1;return!0}return{update:w,release:x}});return{update(r,d,l=!1){let u=!1;for(const x of a)x.update(r,d,l)&&(u=!0);return u},dispose(){for(const r of a)r.release()}}}function pd(){const t=ji.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
#ifndef PILOT_STANDARD // PILOT_PCSS
uniform vec4 uPcss; // x: depth range (m), y: metres per texel, z: tan(sun half angle)*2, w: search radius (texels)
float pilotIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  bool inF = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0 && shadowCoord.z <= 1.0;
  if (!inF) { g_sunVis = 1.0; return 1.0; }
  float zr = shadowCoord.z;
  vec2 texel = 1.0 / shadowMapSize;
  float ang = pilotIGN(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(ang), sa = sin(ang);
  float searchR = uPcss.w;
  float bsum = 0.0, nb = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 12.0) * searchR;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    if (d < zr) { bsum += d; nb += 1.0; }
  }
  if (nb < 0.5) { g_sunVis = 1.0; return 1.0; }
  float avg = bsum / nb;
  float distM = (zr - avg) * uPcss.x;
  float penumbraM = distM * uPcss.z;
  float rTex = clamp(penumbraM * 0.5 / uPcss.y, 0.75, searchR);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 20.0) * rTex;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    lit += step(zr, d);
  }
  lit /= 20.0;
  g_sunVis = lit;
  return mix(1.0, lit, shadowIntensity);
}
#else
float getShadow(`,e=t.indexOf("float getShadow("),n=t.indexOf(`
	}`,e)+3;ji.shadowmap_pars_fragment=t.slice(0,e)+o+t.slice(e+16,n)+`
#endif
`+t.slice(n)}function md(t,o,e,n){const s=n??e1,a=n??Al,r=new tt((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(r),t.target.updateMatrixWorld();const d=r.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(r),l.updateMatrixWorld(!0);const u=l.matrixWorldInverse.copy(l.matrixWorld).invert(),x=n?[n]:Bs.map(S=>S.bounds);let w=1/0,i=-1/0,c=1/0,f=-1/0;const h=new tt;for(const S of x)for(const P of[S.x0-3,S.x1+3])for(const A of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])h.set(P,E,A).applyMatrix4(u),w=Math.min(w,h.x),i=Math.max(i,h.x),c=Math.min(c,h.y),f=Math.max(f,h.y);let p=1/0,g=-1/0;for(const S of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const A of[n?-4:-1,14])h.set(S,A,P).applyMatrix4(u),p=Math.min(p,-h.z),g=Math.max(g,-h.z);l.left=w,l.right=i,l.bottom=c,l.top=f,l.near=Math.max(.5,p-5),l.far=g+5,l.updateProjectionMatrix();const b=i-w,v=f-c,y=e/Math.max(b,v),z=Math.min(e,Math.max(256,Math.ceil(b*y/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(v*y/64)*64));t.shadow.mapSize.set(z,k),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const m=l.far-l.near,M=Math.max(b,v)/e;return t.shadow.bias=-.05/m,t.shadow.normalBias=M*2.6,t.shadow.radius=1,Q0.uPcss.value.set(m,M,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:M}}const h2="villacana-pilot-settings-v2";class d2{constructor(o={}){v0(this,"value");v0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(h2)??"{}")}catch{}this.value={...Zi,...e,...o},this.value.quality in fs||(this.value.quality=Zi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(h2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function vd(){const{scene:t}=await new lh().loadAsync($h("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(ms.x,ms.soil-.012,ms.z),t.rotation.y=ms.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof B0))return;const e=o.material,n=e.name==="banana-leaf";o.material=T0({key:e.name,params:{side:uo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),t}const Ur=S1.terraces.find(t=>t.id==="north-pool-north-patios"),T1=S1.terraces.find(t=>t.id==="north-pool-west-terrace"),so=T1.rise,f2=T1.outline,B1=T1.planting,_s=Ur.rise,gd=Ur.planting;function Gl({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},a)=>{const r=t[a],d=t[(a+1)%t.length],l=Math.hypot(d[0]-r[0],d[1]-r[1]),u=(d[0]-r[0])/l,x=(d[1]-r[1])/l,w=(f,h=0)=>[r[0]+u*f+x*h,r[1]+x*f-u*h],i=o.find(f=>f.edge===a),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:s,point:w,dx:u,dz:x,len:l,solid:c,cut:i,rise:e}})}const Tl=Gl(Ur),In=Gl(T1);function wd(t,o){const e=[],{thickness:n,coping:s}=T1.face;for(const{point:a,kind:r,dx:d,dz:l,len:u,cut:x,rise:w}of In){const i=(A,E,_,G,T,D,W)=>{const[q,j]=a((E+_)/2,(G+T)/2);A.obox(q,j,d,l,_-E,T-G,D,W)};if(!x){if(e.push(a(0)),r==="house")continue;i(t.stucco,-.04,u+.04,0,n,-.06,w-.005),r==="face"&&i(t.painted,-.04,u+.04,-s.overhang,n,w-.005,w+s.height);continue}const{stair:c,width:f}=x,h=w/c.risers,p=(c.risers-1)*c.tread;e.push(a(0),a(0,p),a(f,p),a(f));for(const A of[-n,f])i(t.stucco,A,A+n,0,p,-.06,w-.005),i(t.painted,A,A+n,0,p,w-.005,w+s.height);const g=(A,E,_)=>{const[G,T]=a(A,E);return[G,_,T]};for(let A=0;A<c.risers;A++){const E=A*c.tread,_=A*h,G=A===c.risers-1;i(t.terra,0,f,E,G?E+.04:p,_,_+h-(G?.004:0));const T=Math.round(f/(h*.8));o.quadUV(g(0,E-.002,_),g(f,E-.002,_),g(f,E-.002,_+h),g(0,E-.002,_+h),[0,0],[T,0],[T,1],[0,1])}const b=f-.08,v=.12,y=p+.35,z=A=>h+.9+(w-h)*(A-v)/(y-v);for(const A of[v,p/2,y]){const E=h*Math.min(c.risers,1+Math.floor(A/c.tread));i(t.ironB,b-.02,b+.02,A-.02,A+.02,E-.004,z(A)),i(t.ironB,b-.049,b+.049,A-.05,A+.05,E-.003,E+.012),i(t.ironB,b-.031,b+.031,A-.031,A+.031,E+.011,E+.037),i(t.ironB,b-.025,b+.025,A-.025,A+.025,z(A)-.067,z(A)-.036)}const k=t.ironB,m=.0225,M=A=>[g(b-m,A,z(A)-m),g(b+m,A,z(A)-m),g(b+m,A,z(A)+m),g(b-m,A,z(A)+m)],S=M(v-m),P=M(y+m);k.quad(...S),k.quad(P[3],P[2],P[1],P[0]);for(let A=0;A<4;A++){const E=(A+1)%4;k.quad(S[A],P[A],P[E],S[E])}}o.horizontal(e,so),yd(t,so,o)}function xd(t){const o=new W0,e=[],{thickness:n,coping:s}=Ur.face,a=_s;for(const{kind:r,point:d,dx:l,dz:u,solid:x,cut:w}of Tl){const i=(v,y,z,k,m,M,S)=>{const[P,A]=d((y+z)/2,(k+m)/2);v.obox(P,A,l,u,z-y,m-k,M,S)};if(e.push(d(0)),r==="house")continue;for(const[v,y]of x){const z=v===0?v-.02:v,k=w&&v===0?y:y+.02;i(t.stucco,z,k,0,n,-.06,a-.005),r==="face"&&i(t.painted,z,k,-s.overhang,n,a-.005,a+s.height)}if(!w)continue;const{at:c,width:f,stair:h}=w,p=c+f,g=h.tread,b=a/h.risers;e.push(d(c),d(c,g),d(p,g),d(p)),i(t.stucco,c,p,0,g,-.06,b-.004),i(t.stucco,c,p,g,g+.04,b-.006,a-.004),o.horizontal([d(c),d(c,g),d(p,g),d(p)],b);for(const v of[0,g]){const y=v===0?b:a;i(t.painted,c,p,v-.004,v+.052,y-.018,y+.006)}for(const v of[c-n,p])i(t.stucco,v,v+n,n-.002,g,-.06,a-.005),i(t.painted,v,v+n,n,g,a-.005,a+s.height)}return o.horizontal(e,a),wd(t,o),o}const El=[0,.2,.7,.7],ql=[.86,.2,1,.9],Dl=[0,0,.7,.7];function xc(t,o,e){const{at:n,turn:s=0}=He.furniture.find(c=>c.id===t),a=t==="nw-terrace-bistro"?".2,.205":".205,.2",r=s*Math.PI/180,d=Math.cos(r),l=Math.sin(r),[u,x,w,i]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${u},${x}),vec2(${w/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${a}),.015,.455);`).join(`
`)}
    }
  }`}function bc(t,o){const{at:e,turn:n=0}=He.furniture.find(d=>d.id===t),s=n*Math.PI/180,a=Math.cos(s),r=Math.sin(s);return`{
    vec2 q=mat2(${a},${r},${-r},${a})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function bd(){return T0({key:"north-patio-stone",surface:Cr+`
// Soft sky loss under the top and a short, stronger contact at each
// leg. Only modulate diffuse bounce and reflections. Direct shadows
// remain the responsibility of the light's shadow map.
float footprint(vec2 q,vec2 span,float radius,float height){
  vec2 leg=abs(q)-span;
  float foot=length(max(abs(leg)-radius,vec2(0.)));
  float edge=length(max(leg,vec2(0.)));
  float shade=1.-smoothstep(.0,.52*height,edge);
  return (1.-.31*shade)*(.38+.62*smoothstep(.0,.084,foot));
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  if(wn.y>.99 && abs(wp.y-${_s.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${bc("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${bc("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${bc("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${so.toFixed(3)})<.001) {
    float contact=1.;
    ${xc("nw-terrace-table",El,[[0,-.42]])}
    ${xc("nw-terrace-dining",ql,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${xc("nw-terrace-bistro",Dl,[[-.62,0],[.62,0]])}
    float base=length(max(abs(wp.xz-vec2(-191.7,15.9))-.215,vec2(0.)));
    s.ao*=contact*(.40+.60*smoothstep(.0,.084,base));
  }
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  // Only the folded canopy is above the highest landing in this batch.
  // Warm unbleached cloth, with a darker valley down each pleat.
  if(wp.y>1.5) {
    vec2 radial=wp.xz-vec2(-191.7,15.9);
    float fold=dot(normalize(radial),normalize(wn.xz));
    float weave=vnoise2(vec2(wp.y,length(radial))*142.);
    s.albedo=vec3(.79,.72,.61)*(.63+.37*smoothstep(.36,.93,fold))*(.95+.09*weave);
    s.rough=.91;
    s.height=.00035*weave;
  } else if(abs(wn.y)<.5) {
    float w=clamp(.48*length(pixel),.008,.42);
    float lattice=abs(p.x+p.y-.5);
    float line=1.-smoothstep(.10-w,.10+w,lattice);
    float dotMask=1.-smoothstep(.12-w,.12+w,length(p));
    float grout=1.-smoothstep(.018-w,.018+w,.5-max(p.x,p.y));
    vec3 glaze=mix(vec3(.035,.083,.188),vec3(.71,.651,.537),max(line,dotMask));
    glaze=mix(glaze,vec3(.37,.32,.26),grout);
    glaze=mix(glaze,vec3(.308,.313,.327),smoothstep(.22,.60,length(pixel)));
    // Shaded joint below a worn clay edge, both integrated over
    // the pixel footprint even at a grazing viewing angle.
    float f=max(.008,pixel.y);
    float edge=clamp(.5+(tile.y-1.)/f,0.,1.);
    float shadow=clamp(.5+(tile.y-.925)/f,0.,1.)-edge;
    float wear=clamp(.5+(tile.y-1.19)/f,0.,1.);
    vec3 clay=mix(vec3(.40,.133,.092),vec3(.54,.196,.12),
      hash21(vec2(floor(tile.x*.5),floor(wp.y*6.-uv.y+.5))));
    s.albedo=glaze*(1.-edge-.53*shadow)+clay*edge+vec3(.22,.16,.115)*wear;
    s.rough=mix(.53,.81,edge);
    s.height=0.;
  }
  return s;
}`})}function yd(t,o,e){const n=t.painted;function s(f){const{at:h,turn:p=0}=He.furniture.find(m=>m.id===f),g=p*Math.PI/180,b=Math.cos(g),v=Math.sin(g);function y(m,M,S,P,A,E){const _=h[0]+b*m+v*M,G=h[1]-v*m+b*M;if(n.obox(_,G,b,-v,S,P,o+A,o+E),A>0){const T=(D,W)=>[_+(D*b*S+W*v*P)/2,o+A,G+(W*b*P-D*v*S)/2];n.quad(T(-1,-1),T(1,-1),T(1,1),T(-1,1))}}function z(m,M,S,P){for(const _ of[-1,1]){for(const G of[-1,1])y(m+_*(S/2-.048),M+G*(P/2-.048),.041,.041,0,.728);y(m,M+_*(P/2-.048),S-.112,.032,.667,.725),y(m+_*(S/2-.048),M,.032,P-.112,.667,.725)}const A=8,E=(S-.06)/A;for(const _ of[-1,1])y(m+_*(S/2-.015),M,.03,P,.725,.755),y(m,M+_*(P/2-.015),S-.06,.03,.725,.755);for(let _=0;_<A;_++)y(m+(_-3.5)*E,M,E-.004,P-.06,.726,.754)}function k(m,M,S,P=!1){const A=(E,_,G,T,D,W)=>P?y(m+_*S,M+E,T,G,D,W):y(m+E,M+_*S,G,T,D,W);for(const E of[-1,1])A(E*.205,-.2,.03,.03,0,.42),A(E*.205,.2,.03,.03,0,.865);A(0,0,.46,.46,.42,.455);for(let E=0;E<5;E++){const _=.485+E*.08;A(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:k}}const a=s("nw-terrace-table");a.table(...El),a.chair(0,-.42,-1);const[r,d]=He.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(r,d,1,0,.43,.43,o,o+.075),n.obox(r,d,1,0,.042,.042,o+.075,o+2.54),n.obox(r,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,h,p)=>{const g=f*Math.PI/8;return[r+p*Math.cos(g),o+h,d+p*Math.sin(g)]},u=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),x=f=>l(f,2.2,f%2?.054:.08),w=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(u(f),u(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(u(f),x(f),x(f+1),u(f+1)),e.quad(x(f),w(f),w(f+1),x(f+1));const i=s("nw-terrace-dining");i.table(...ql);for(const f of[-1,1])for(const h of[-.25,.25])i.chair(.86+h,.2+f*.75,f);const c=s("nw-terrace-bistro");c.table(...Dl);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const o1=29.04,Xs=Z0(fo.lane.to,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),jl=.0101,bn=.742,Md=(t,o)=>ct(Xs,-t+jl*o,o);function kd(t,o){if(Math.abs(t-Xs.ox)>2.1||Math.abs(o-Xs.oz)>2.1)return!1;const[e,n]=z0(Xs,t,o),s=-e+jl*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function zd(t){const o=(e,n,s,a)=>{const r=a.map(([d,l])=>Md(d,n*l));n<0&&r.reverse(),e.horizontal(r,s);for(let d=0;d<r.length;d++){const[l,u]=r[d],[x,w]=r[(d+1)%r.length];e.quad([l,-.012,u],[x,-.012,w],[x,s,w],[l,s,u])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,a=n?7.34:1.81,r=bn,d=.886,l=d-.006;o(t.painted,e,n?.5:.208,[[r,r],[s,r],[s,d],[d,d],[d,a],[r,a]]),n?o(t.coir,e,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,a],[l,a]]):o(t.coir,e,.138,[[l,l],[s,l],[s,a],[l,a]])}}function Sd(t){const[,o,e]=nn.find(d=>d.id==="cervantes").pts,n=Z0(o,[e[0]-o[0],e[1]-o[1]]),s=(d,l,u,x,w,i,c)=>{const[f,h,p,g]=Pe(n,l,u,-w,-x),b=([v,y],z)=>[v,z,y];d.quad(b(g,i),b(p,i),b(p,c),b(g,c)),d.quad(b(h,i),b(f,i),b(f,c),b(h,c)),d.horizontal([f,h,p,g],c)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),en(t.painted,n,1.85,.91,5.99,-1.9,-1.87),en(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[a,r]=ct(n,3.45,-1.385);t.coir.obox(a,r,n.ax,n.az,4.55,1.045,-.01,.138)}function Pd(t){const o=new W0,e=(a,r,d,l,u,x)=>{const[w,i]=ct(Xs,-(a+r)/2,(d+l)/2);o.obox(w,i,Xs.ax,Xs.az,r-a,l-d,u,x)};o.seed=-1,e(.768,1.205,-bn,bn,-.006,.0015),o.seed=0,e(.9,1.06,-bn,bn,.0015,.003),o.seed=1,e(.9,.914,-bn,bn,.003,.006),e(1.046,1.06,-bn,bn,.003,.006);for(let a=0;a<=49;a++){const r=(a-24.5)*.03;e(.914,1.046,Math.max(-bn,r-.008),Math.min(bn,r+.008),.003,.006)}const n=T0({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grit = vnoise2(wp.xz*170.);
  if (vPSeed < -.5) {
    s.albedo = vec3(.39,.36,.32)*(.56+.81*grit);
    s.height = grit*.001;
  } else if (vPSeed < .5) {
    s.albedo = vec3(.016,.009,.007);
    s.ao = .34;
  } else {
    s.albedo = vec3(.31,.046,.052)*(.76+.42*grit);
    s.rough = .57+.17*grit;
    s.metal = .09;
  }
  return s;
}`}),s=new B0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function en(t,o,e,n,s,a,r){t.horizontal(Pe(o,n,s,a,r),e,!1)}function Id(t){const{from:o,to:e}=fo.lane,n=Z0(o,[e[0]-o[0],e[1]-o[1]]),s=(k,m,M,S,P,A,E)=>{const[_,G]=ct(n,(m+M)/2,(S+P)/2);k.obox(_,G,n.ax,n.az,M-m,P-S,A,E)},a=(k,m,M,[S,P,A,E],[_,G,T,D])=>{s(k,S,P,A,E,m,M),S<_&&en(k,n,m,S,_,A,E),G<P&&en(k,n,m,G,P,A,E),A<T&&en(k,n,m,_,G,A,T),D<E&&en(k,n,m,_,G,D,E)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:r,height:d,width:l}=fo.gardenWindow,u=-1.5-l/2,x=-1.5+l/2,w=r+d;s(t.timberDark,19.675,19.715,u,x,r,w);for(let k=0;k<24;k++){const m=r+k*d/24;s(t.timberDark,19.713,19.73,u+.025,x-.025,m,m+d/24-.007),k>0&&en(t.timberDark,n,m,19.715,19.73,u+.025,x-.025)}s(t.painted,19.66,19.84,u-.045,x+.045,r-.075,r-.021),en(t.painted,n,r-.075,19.68,19.84,u-.045,x+.045),a(t.terra,r-.021,r+.005,[19.66,19.855,u-.053,x+.053],[19.66,19.84,u-.045,x+.045]);for(let k=0;k<=6;k++){const m=u+.02+k*(l-.04)/6;s(t.ironG,19.782,19.802,m-.009,m+.009,r,w)}for(const k of[r+.05,w-.055]){s(t.ironG,19.798,19.822,u,x,k,k+.023);for(const m of[u+.02,x-.02])s(t.ironG,19.672,19.8,m-.012,m+.012,k,k+.023)}const i=ct(n,18.55,1.16),c=ct(n,19.55,.819),f=c[0]-i[0],h=c[1]-i[1],p=Math.hypot(f,h);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,f/p,h/p,p,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201),s(t.painted,19.95,20.431,1.043,1.43,1.679,1.741),en(t.painted,n,1.679,19.95,20.431,1.043,1.43),s(t.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(t.ironB,19.76,19.8,.947,1.377,2.364,2.395);const g=(k,m,M,S,P)=>s(k,19.78-m,19.78+m,.954-S,.954+S,M,P);g(t.ironB,.081,2.04,.081,2.066),g(t.ironB,.129,2.292,.129,2.316),g(t.ironB,.032,2.36,.032,2.431);const b=(k,m,M,S,P,A)=>{const E=(_,G,T,D=0)=>{const W=_%4<2?1:-1,q=(_+1)%4<2?1:-1,[j,R]=ct(n,19.78+W*G-q*D,.954+q*G+W*D);return[j,T,R]};for(let _=0;_<4;_++)if(k.quad(E(_,M,m),E(_+1,M,m),E(_+1,P,S),E(_,P,S)),A)for(const G of[_,_+1]){const T=G===_?A:-A,D=E(G,M+.002,m),W=E(G,M+.002,m,T),q=E(G,P+.002,S,T),j=E(G,P+.002,S);T>0?t.ironB.quad(D,W,q,j):t.ironB.quad(W,D,j,q)}};b(t.ceramic,2.065,.072,2.294,.112,.012),b(t.ironB,2.315,.121,2.369,.03,0),t.coir.obox((i[0]+c[0])/2+.15*n.cx,(i[1]+c[1])/2+.15*n.cz,f/p,h/p,p,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=o1,y=(k,m,M,S,P,A,E)=>s(k,v+m,v+M,S,P,A,E);y(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(t.painted,-.565,.565,1.925,2.04,.34,1.82),y(t.painted,-.63,.63,1.57,2.02,.055,.37),en(t.painted,n,.055,v-.63,v+.63,1.57,2.02),a(t.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),y(t.terra,-.475,.475,1.805,1.95,1.365,1.404),en(t.terra,n,1.365,v-.475,v+.475,1.805,1.925),en(t.stucco,n,1.81,v-.565,v+.565,2.04,2.415),a(t.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){y(t.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const m of[-.548,.548])y(t.ironG,m-.01,m+.01,1.615,1.932,k,k+.018)}const z=(k,m,M)=>{const[S,P]=ct(n,v+k,m);return[S,M,P]};for(let k=0;k<11;k++){const m=(k-5)*.109,M=k%2===1,S=(A,E)=>{const _=M?20:1,G=(T,D)=>{const W=Math.PI*(4*T/_+D/2+.25);return z(m+.013*Math.cos(W),1.608+.013*Math.sin(W),A+(E-A)*T/_)};for(let T=0;T<_;T++)for(let D=0;D<4;D++)t.ironG.quad(G(T,D),G(T+1,D),G(T+1,D+1),G(T,D+1))};if(!M){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const P=(A,E,_)=>{const G=Math.PI*A/8;return z(m+(.045+E)*Math.cos(G),_,1.59+(.069+E)*Math.sin(G))};for(let A=0;A<16;A++){for(const E of[1.598,1.618]){const _=E===1.618?A:A+1,G=2*A+1-_;t.ironG.quad(P(_,.008,E),P(G,.008,E),P(G,-.008,E),P(_,-.008,E))}for(const E of[-.008,.008]){const _=E<0?A:A+1,G=2*A+1-_;t.ironG.quad(P(_,E,1.618),P(G,E,1.618),P(G,E,1.598),P(_,E,1.598))}}}zd(t),Sd(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function _d(t,o){const e=new W0,n=(r,d,l,u,x,w)=>{const[i,c]=ct(o,o1+r,(l+u)/2);e.obox(i,c,o.ax,o.az,d,u-l,x,w)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const r of[-.22,.22]){e.seed=0;for(const d of[r-.194,r+.194])n(d,.044,1.853,1.904,1.403,2.43);for(const d of[1.403,1.889,2.377]){n(r,.35,1.852,1.905,d,d+.052);const l=o1+r;d>1.404&&en(e,o,d,l-.172,l+.172,1.852,1.896)}for(let d=0;d<22;d++){e.seed=1+d+(r>0?22:0);const l=1.456+.039*d+(d>=11?.052:0),u=(w,i,c)=>{const[f,h]=ct(o,o1+r+w*.174,1.852+i);return[f,l+c,h]},x=(w,i,c,f)=>e.quad(u(1,w,i),u(-1,w,i),u(-1,c,f),u(1,c,f));x(0,0,0,.007),x(0,.007,.003,.0115),x(.003,.0115,.048,.034),x(.048,.024,0,0)}}const s=T0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${o1};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  bool slat = vPSeed > .5;
  vec2 grainUV = slat ? vec2(u,wp.y+depth) : vec2(wp.y,u);
  float grain = fbm2(grainUV*vec2(3.,83.)+vPSeed*3.19);
  float edge = 1.-smoothstep(.001,.019,depth);
  float exposed = slat ? edge : .54;
  // Leave direct sunlight to the renderer. Limit returned lane light
  // in the blade throats and along the two edges touching each stile.
  float nearStile = smoothstep(.145,.174,abs(abs(u)-.22));
  s.ao = slat ? mix(.50,.76+.24*uBounce,exposed)*(1.-.32*nearStile) : (vPSeed<0. ? .50 : .98);
  float worn = exposed*(.43+.45*grain);
  s.albedo = mix(vec3(.10,.061,.040),vec3(.24,.20,.177),worn)*(.83+.38*grain);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),a=new B0(e.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,t.add(a)}function Ad(t,o){const{from:e,to:n}=fo.lane,s=Z0(e,[n[0]-e[0],n[1]-e[1]]);_d(t,s),Pd(t);const a=(y,z,k)=>{const[m,M]=ct(s,y,z);return new tt(m,k,M)},r=l0(2461),d=new W0,l=[],u=[],x=new tt(0,1,0),w=(y,z,k,m)=>{const M=z.clone().sub(y).normalize(),S=new tt(-s.cx,0,-s.cz).cross(M).normalize(),P=M.clone().cross(S),A=(G,T,D)=>{const W=D*Math.PI/3;return G.clone().addScaledVector(S,T*Math.cos(W)).addScaledVector(P,T*Math.sin(W)).toArray()},E=y.clone().addScaledVector(M,-k*.55),_=z.clone().addScaledVector(M,m*.55);for(let G=0;G<6;G++)d.quad(A(E,k,G),A(E,k,G+1),A(_,m,G+1),A(_,m,G))},i=(y,z)=>{w(y,z,.007,.002);for(let k=0;k<9;k++){const m=y.clone().lerp(z,.2+.1*k),M=k*2.4+r()*.5,S=new tt(Math.cos(M),r()-.53,Math.sin(M)).normalize(),P=new Kn().setFromUnitVectors(x,S);P.multiply(new Kn().setFromAxisAngle(x,r()*Math.PI));const A=.061+.047*r();l.push(new Be().compose(m,P,new tt(A,A,A))),u.push(new G0(.066,.147,.031).multiplyScalar(.58+r()*.83))}},c=(y,z,k)=>{const m=new zs(y),M=6*(y.length-1),S=m.getPoints(M),P=new tt(-s.cx,0,-s.cz),A=S.map((E,_)=>{const G=m.getTangent(_/M),T=P.clone().cross(G).normalize(),D=G.clone().cross(T),W=X0.lerp(z,k,_/M)*(1+.06*Math.cos(1.2*_));return Array.from({length:10},(q,j)=>{const R=j*Math.PI/5+.016*_,C=W*(1+.09*Math.cos(3*R+.13*_));return E.clone().addScaledVector(T,C*Math.cos(R)).addScaledVector(D,C*Math.sin(R)).toArray()})});for(let E=1;E<A.length;E++){const _=A[E-1],G=A[E];for(let T=0;T<10;T++)d.quad(_[T],_[(T+1)%10],G[(T+1)%10],G[T])}return S},f=a(28.33,1.875,1.015),h=c([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),f,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),p=[c([f,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),c([h[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),c([h[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),c([h[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),c([h[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const y of p)for(let z=0;z<7;z++){const k=y[Math.round((y.length-1)*(.13+.14*z))],m=new tt((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);i(k,k.clone().add(m).addScaledVector(new tt(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const z=18.65+.1*y,k=Math.max(1.04,1.32-.341*(z-18.55)),m=a(z,k,.15),M=a(z,k,.35+r()*.09);w(m,M,.016,.011);for(let S=0;S<11;S++){const P=S*2.4+r()*.3,A=a(z+.105*Math.cos(P),k+.15*Math.sin(P),.43+r()*.21);i(m.clone().lerp(M,.35+.065*S),A)}}const g=new To;g.setAttribute("position",new ze([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),g.setAttribute("uv",new ze([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),g.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),g.computeVertexNormals();const b=new vi(g,o.leaves,l.length);l.forEach((y,z)=>{b.setMatrixAt(z,y),b.setColorAt(z,u[z])});const v=new B0(d.build(),o.bark);v.name="elena-grille-cane",b.name="elena-grille-leaves";for(const y of[v,b])y.castShadow=y.receiveShadow=!0,t.add(y)}const Gd=new Set(Jn.map(t=>t.id)),Td=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),E0=(t,o,e)=>[t,o,e],F0=(t,o,e)=>new tt(t,o,e);function Ed(){const t=T0({key:"x3-plaster-clean",surface:`
vec3 x3CleanBounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3CleanBounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`});return t.name="x3-plaster-clean",t}function an(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function mn(t,o){return Mo(t)>0===o?t:[...t].reverse()}function qd(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],a=t[(e+2)%t.length],r=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(r)<1e-4)continue;const d=r>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function zn(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,xt(e,n));return Number.isFinite(o)?o:-1}function Gt(t,o,e,n,s,a,r,d,l,u=d){if(a<=1e-4||r<=1e-4||l<=d)return;const x=-s,w=n,i=a*.5,c=r*.5,f=(z,k)=>[o+n*z+x*k,e+s*z+w*k],h=f(-i,-c),p=f(i,-c),g=f(i,c),b=f(-i,c),v=d-u,y=(z,k)=>t.quad(E0(z[0],d,z[1]),E0(k[0],d,k[1]),E0(k[0],l,k[1]),E0(z[0],l,z[1]),0,v);y(p,h),y(g,p),y(b,g),y(h,b),t.quad(E0(h[0],l,h[1]),E0(b[0],l,b[1]),E0(g[0],l,g[1]),E0(p[0],l,p[1])),t.quad(E0(p[0],d,p[1]),E0(g[0],d,g[1]),E0(b[0],d,b[1]),E0(h[0],d,h[1]))}function ue(t,o,e,n,s,a,r=s,d=a,l=Math.min(s,r),u=t,x=t){const w=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(w,i);if(c<.01||a<=s||d<=r)return;const f=w/c,p=-(i/c)*n*.5,g=f*n*.5,b=[o[0]-p,o[1]-g],v=[o[0]+p,o[1]+g],y=[e[0]-p,e[1]-g],z=[e[0]+p,e[1]+g],k=s-l,m=r-l;u.quadUV(E0(y[0],r,y[1]),E0(b[0],s,b[1]),E0(b[0],a,b[1]),E0(y[0],d,y[1]),[0,m],[c,k],[c,a-l],[0,d-l]),x.quadUV(E0(v[0],s,v[1]),E0(z[0],r,z[1]),E0(z[0],d,z[1]),E0(v[0],a,v[1]),[0,k],[c,m],[c,d-l],[0,a-l]),t.quadUV(E0(b[0],s,b[1]),E0(v[0],s,v[1]),E0(v[0],a,v[1]),E0(b[0],a,b[1]),[0,k],[n,k],[n,a-l],[0,a-l]),t.quadUV(E0(z[0],r,z[1]),E0(y[0],r,y[1]),E0(y[0],d,y[1]),E0(z[0],d,z[1]),[0,m],[n,m],[n,d-l],[0,d-l]),t.quad(E0(b[0],a,b[1]),E0(v[0],a,v[1]),E0(z[0],d,z[1]),E0(y[0],d,y[1])),t.quad(E0(y[0],r,y[1]),E0(z[0],r,z[1]),E0(v[0],s,v[1]),E0(b[0],s,b[1]))}function Ie(t,o,e,n,s,a=s,r=.08){const d=e[0]-o[0],l=e[1]-o[1],u=Math.hypot(d,l);if(u<.01)return;const x=d/u,w=l/u,i=-w,c=x,f=.02,h=[o[0]-x*f,o[1]-w*f],p=[e[0]+x*f,e[1]+w*f],g=n*.5,b=n*.34,v=r*.42;La(t,[[E0(h[0]-i*g,s,h[1]-c*g),E0(h[0]-i*g,s+v,h[1]-c*g),E0(h[0]+i*g,s+v,h[1]+c*g),E0(h[0]+i*g,s,h[1]+c*g)],[E0(p[0]-i*g,a,p[1]-c*g),E0(p[0]-i*g,a+v,p[1]-c*g),E0(p[0]+i*g,a+v,p[1]+c*g),E0(p[0]+i*g,a,p[1]+c*g)]]),La(t,[[E0(h[0]-i*g,s+v,h[1]-c*g),E0(h[0]-i*b,s+r,h[1]-c*b),E0(h[0]+i*b,s+r,h[1]+c*b),E0(h[0]+i*g,s+v,h[1]+c*g)],[E0(p[0]-i*g,a+v,p[1]-c*g),E0(p[0]-i*b,a+r,p[1]-c*b),E0(p[0]+i*b,a+r,p[1]+c*b),E0(p[0]+i*g,a+v,p[1]+c*g)]])}function Ao(t,o,e,n,s,a=[],r=n){const d=an(e),l=Mo(d);if(d.length<3||Math.abs(l)<.1||s<=n)return;const u=l>0?d:[...d].reverse(),x=a.map(an).filter(c=>c.length>=3&&Math.abs(Mo(c))>.05).map(c=>Mo(c)<0?c:[...c].reverse());o.horizontal(u,s,!0,void 0,x),t.horizontal(u,n,!1,void 0,x);const w=n-r,i=(c,f)=>{const p=Mo(c)>0===f?c:[...c].reverse();for(let g=0;g<p.length;g++){const b=p[g],v=p[(g+1)%p.length];Math.hypot(v[0]-b[0],v[1]-b[1])<1e-4||t.quad(E0(v[0],n,v[1]),E0(b[0],n,b[1]),E0(b[0],s,b[1]),E0(v[0],s,v[1]),0,w)}};i(u,!0);for(const c of x)i(c,!1)}function Dd(t,o,e,n,s=[]){const a=an(e);if(a.length<3||Math.abs(Mo(a))<.25)return;const r=mn(a,!0),d=s.map(an).filter(l=>l.length>=3&&Math.abs(Mo(l))>.1).map(l=>mn(l,!1));for(let l=0;l<r.length;l++){const u=r[l],x=r[(l+1)%r.length],w=x[0]-u[0],i=x[1]-u[1],c=Math.hypot(w,i);if(c<.1)continue;const f=i/c,h=-w/c,p=(u[0]+x[0])*.5+f*.06,g=(u[1]+x[1])*.5+h*.06;Gt(o,p,g,w/c,i/c,c+.16,.24,n-.06,n+.14)}if(d.length===0&&qd(r)){const[l,u]=Qs(r),x=n+.12,w=n+.72,i=r.map(([f,h])=>[dt(f,l,.34),dt(h,u,.34)]),c=r.map(([f,h])=>{const p=f-l,g=h-u,b=Math.hypot(p,g)||1;return[f+p/b*.14,h+g/b*.14]});for(let f=0;f<r.length;f++){const h=(f+1)%r.length;t.quad(E0(c[h][0],x,c[h][1]),E0(c[f][0],x,c[f][1]),E0(i[f][0],w,i[f][1]),E0(i[h][0],w,i[h][1]))}t.horizontal(i,w,!0)}else Ao(t,t,r,n+.02,n+.24,d)}function u2(t,o,e,n,s,a,r,d,l,u,x,w=!0){const i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Gt(i,e+r*.02,n+d*.02,s,a,u,.04,l+.04,l+x-.04),Gt(c,e+r*.032,n+d*.032,s,a,u+.06,.05,l,l+.05),Gt(c,e+r*.032,n+d*.032,s,a,u+.06,.05,l+x-.05,l+x);for(const h of[-.5,0,.5])Gt(c,e+s*(h*u)+r*.035,n+a*(h*u)+d*.035,s,a,.045,.05,l+.04,l+x-.04);if(Gt(f,e+r*.055,n+d*.055,s,a,u+.14,.11,l-.05,l+.01),w){const h=u*.44;for(const p of[-1,1]){const g=p*(u*.5+h*.5+.03);Gt(c,e+s*g+r*.04,n+a*g+d*.04,s,a,h,.04,l+.02,l+x-.02)}}}function Zs(t,o,e,n,s,a,r,d,l,u,x,w,i=.035){Gt(e(t),n+d*(i*.5),s+l*(i*.5),a,r,x+.05,i,u-w*.5-.025,u+w*.5+.025),Gt(e(o),n+d*(i+.012),s+l*(i+.012),a,r,x,.024,u-w*.5,u+w*.5)}function eo(t,o,e,n,s,a,r=s,d=a){const l=e[0]-o[0],u=e[1]-o[1],x=Math.hypot(l,u);if(x<.16)return;const w=a-.08,i=d-.08;if(w<=s+.05||i<=r+.05)return;const c=Math.min(.06,x*.15),f=l/x,h=u/x,p=[o[0]+f*c,o[1]+h*c],g=[e[0]-f*c,e[1]-h*c],b=Math.max(.02,n-.22);ue(t,p,g,b,s,w,r,i)}function p2(t,o){const e=an(t),n=Math.abs(Mo(e));if(e.length<3||n<1)return null;const s=mn(e,!0),a=s.length,r=[];for(let l=0;l<a;l++){const u=s[(l-1+a)%a],x=s[l],w=s[(l+1)%a],i=x[0]-u[0],c=x[1]-u[1],f=Math.hypot(i,c),h=w[0]-x[0],p=w[1]-x[1],g=Math.hypot(h,p);if(f<1e-4||g<1e-4)return null;const b=-c/f,v=i/f,y=-p/g,z=h/g,k=b+y,m=v+z,M=Math.hypot(k,m);if(M<.001)r.push([x[0]+b*o,x[1]+v*o]);else{const S=k/M,P=m/M,A=S*b+P*v,E=Oe(o/Math.max(.35,A),o*.5,o*2.4);r.push([x[0]+S*E,x[1]+P*E])}}if(Mo(r)<Math.max(.25,n*.2))return null;for(const l of r)if(!ye(l[0],l[1],s))return null;return r}function Ks(t,o,e,n,s=.14){const a=n-.08;if(a<=e+.1)return;const r=p2(o,s)??p2(o,s*.65);if(r){Ao(t,t,r,e,a);return}const d=mn(an(o),!0);for(let l=0;l<d.length;l++){const u=d[l],x=d[(l+1)%d.length],w=x[0]-u[0],i=x[1]-u[1],c=Math.hypot(w,i);if(c<.6)continue;const f=-i/c,h=w/c,p=w/c,g=i/c,b=[u[0]+p*.2+f*s,u[1]+g*.2+h*s],v=[x[0]-p*.2+f*s,x[1]-g*.2+h*s];ye((b[0]+v[0])*.5,(b[1]+v[1])*.5,d)&&ue(t,b,v,.04,e,a)}}function jd(t,o,e,n,s,a,r,d){const l=Math.hypot(n,s)||1,u=n/l,w=s/l,i=-u,c=r*.5,f=d*.5,h=E0(o-w*c,a-f,e-i*c),p=E0(o+w*c,a-f,e+i*c),g=E0(o+w*c,a+f,e+i*c),b=E0(o-w*c,a+f,e-i*c);t.quadUV(h,p,g,b,[0,0],[1,0],[1,1],[0,1])}function Ms(t,o,e,n,s,a,r,d,l,u,x=.024,w,i=.025){const c=Math.hypot(a,r)||1,f=a/c,h=r/c,p=h,g=-f;if(w){const b=Math.max(.014,x-.004);Gt(o(w),n+f*(b*.5+.002),s+h*(b*.5+.002),p,g,l+i*2,b,d-u*.5-i,d+u*.5+i)}jd(o(t.sign(e)),n+f*x,s+h*x,f,h,d,l,u)}function Wd(t,o,e,n,s,a,r){const d=Math.hypot(s,a)||1,l=s/d,u=a/d,x=-u,w=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const h of[-.72,.72]){const p=e+x*h,g=n+w*h;Gt(i,p+l*.2,g+u*.2,x,w,.055,.06,r-.06,r+.44),Gt(i,p-l*.22,g-u*.22,x,w,.055,.06,r-.06,r+.44),Gt(i,p-l*.01,g-u*.01,x,w,.05,.48,r+.41,r+.46),Gt(i,p+l*.02,g+u*.02,x,w,.045,.42,r+.61,r+.65),Gt(i,p+l*.2,g+u*.2,x,w,.045,.045,r+.44,r+.63),$t(i,F0(p-l*.22,r+.42,g-u*.22),F0(p-l*.31,r+.86,g-u*.31),.022,.018,6)}Gt(i,e,n,x,w,f-.16,.04,r+.38,r+.42);for(const h of[.18,.06,-.06,-.18])Gt(c,e+l*h,n+u*h,x,w,f,.085,r+.44,r+.475);for(const[h,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])Gt(c,e+l*h,n+u*h,x,w,f,.045,r+p-.04,r+p+.04)}function m2(t,o,e,n,s,a,r=1.36,d=1.02,l=1.32){const u=o(t.greyBin),x=o(t.base.ironBlack),w=o(t.base.steel),i=xt(e,n),c=-a,f=s,h=.1;for(const b of[-r*.38,r*.38])for(const v of[-d*.36,d*.36]){const y=e+s*b+c*v,z=n+a*b+f*v;Gt(x,y,z,s,a,.18,.08,i-.01,i+h*2)}const p=i+h*1.8,g=i+l-.14;Gt(u,e,n,s,a,r,d,p,g,i),Gt(u,e,n,s,a,r+.08,d+.08,g-.08,g+.02,i);for(const b of[-r*.28,0,r*.28])Gt(u,e+s*b,n+a*b,s,a,.06,d+.05,p+.08,g-.08,i);Gt(x,e,n,s,a,r+.04,d+.04,g+.02,g+.12),Gt(x,e,n,s,a,r-.08,d-.14,g+.12,i+l);for(const b of[-1,1])Gt(w,e+s*(b*(r*.5+.05)),n+a*(b*(r*.5+.05)),s,a,.08,.08,g-.24,g-.16)}function Rd(t,o,e,n,s,a,r,d,l,u,x){const w=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),h=u*.5,p=l+x-h,g=10;for(let v=0;v<g;v++){const y=-h+u*v/g,z=-h+u*(v+1)/g,k=(y+z)*.5,m=Math.sqrt(Math.max(0,h*h-k*k)),M=z-y+.004;Gt(i,e+s*k+r*.02,n+a*k+d*.02,s,a,M,.04,l+.03,p+m);const S=h+.07,P=Math.sqrt(Math.max(0,S*S-k*k));Gt(w,e+s*k+r*.04,n+a*k+d*.04,s,a,M+.01,.06,p+m,p+P)}Gt(w,e+r*.06,n+d*.06,s,a,u+.2,.12,l-.07,l+.02);for(const v of[-1,1])Gt(c,e+s*(v*(h+.02))+r*.03,n+a*(v*(h+.02))+d*.03,s,a,.05,.05,l,p);const b=.065;for(const v of[-.72,-.36,0,.36,.72]){const y=v*h,z=p+Math.sqrt(Math.max(0,h*h-y*y))-.02;$t(f,F0(e+s*y+r*b,l+.01,n+a*y+d*b),F0(e+s*y+r*b,z,n+a*y+d*b),.012,.012,6)}for(const v of[l+.35,p])$t(f,F0(e-s*h+r*b,v,n-a*h+d*b),F0(e+s*h+r*b,v,n+a*h+d*b),.012,.012,6)}function va(t,o,e,n,s,a,r,d,l,u,x,w=.22){const i=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),h=o(t.base.timberDark),p=u*.5,g=Math.min(p,x*w),b=l+x-g,v=10;for(let y=0;y<v;y++){const z=-p+u*y/v,k=-p+u*(y+1)/v,m=(z+k)*.5,M=k-z+.004,S=m/p,P=b+g*Math.sqrt(Math.max(0,1-S*S));Gt(f,e+s*m+r*.018,n+a*m+d*.018,s,a,M,.036,l+.02,P),Gt(c,e+s*m+r*.032,n+a*m+d*.032,s,a,M,.022,l+.05,P-.03);const A=p+.08,E=m/A,_=b+(g+.08)*Math.sqrt(Math.max(0,1-E*E));Gt(i,e+s*m+r*.048,n+a*m+d*.048,s,a,M+.012,.08,P,_)}for(const y of[-1,1])Gt(i,e+s*(y*(p+.045))+r*.042,n+a*(y*(p+.045))+d*.042,s,a,.09,.075,l,b+.02),Gt(h,e+s*(y*(p-.02))+r*.038,n+a*(y*(p-.02))+d*.038,s,a,.036,.035,l+.03,b);Gt(h,e+r*.04,n+d*.04,s,a,.036,.035,l+.03,l+x-.04),Gt(i,e+r*.06,n+d*.06,s,a,u+.2,.12,l-.055,l+.015),Gt(f,e+r*.04,n+d*.04,s,a,u+.14,.04,l-.075,l-.055)}function Cd(t,o){const e=hi.planters.find(i=>i.id==="cervantes-east-north-thuja-planter");if(!e)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(t.plaster),s=o(t.base.soil),[a,r]=e.s,d=e.wall*.5,l=e.o[0]-d,u=e.o[1]+d,x=(l+u)*.5,w=(i,c,f,h,p)=>{const g=de(i[0],i[1]),b=de(c[0],c[1]),v=xt(g[0],g[1]),y=xt(b[0],b[1]);ue(f,g,b,h,v-.3,v+p,y-.3,y+p)};w([a,l],[r,l],n,e.wall,e.height),w([a,u],[r,u],n,e.wall,e.height),w([a+d,l-d],[a+d,u+d],n,e.wall,e.height),w([r-d,l-d],[r-d,u+d],n,e.wall,e.height),w([a+d,x],[r-d,x],s,Math.abs(l-u)-e.wall,e.height-.06)}function Ld(t,o,e){const n=o(t.base.ironBlack),s=o(t.base.steel),[a,r]=Go.wall.points,d=Yo(Go.wall.top),l=.26,u=Math.max(1,Math.round(Ya/12)),x=(r[0]-a[0])/Ya,w=(r[1]-a[1])/Ya,i=Array.from({length:u+1},(z,k)=>{const m=k/u,M=dt(a[0],r[0],m),S=dt(a[1],r[1],m),P=l*.5;return{u:m*Ya,g:xt(M,S),left:[M+w*P,S-x*P],right:[M-w*P,S+x*P]}}),c=(z,k,m,M,S,P)=>e.quadUV(E0(z[0],k-.3,z[1]),E0(M[0],S-.3,M[1]),E0(M[0],d,M[1]),E0(z[0],d,z[1]),[m,-.3],[P,-.3],[P,d-S],[m,d-k]);for(let z=0;z<u;z++){const k=i[z],m=i[z+1];c(m.left,m.g,m.u,k.left,k.g,k.u),c(k.right,k.g,k.u,m.right,m.g,m.u)}const f=i[0],h=i[u];c(f.left,f.g,0,f.right,f.g,l),c(h.right,h.g,0,h.left,h.g,l),Ie(e,a,r,l+.08,d,d,.09);const p=Math.min(...i.map(z=>z.g))-.3;eo(o(t.plaster),a,r,l,p,d);const g=Fo.ax,b=Fo.az,v=-Fo.cx,y=-Fo.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[k,m]=Re(z,l*.5),S=xt(k,m)+.16,P=.24;Gt(e,k+v*.01,m+y*.01,g,b,P+.07,.03,S-.035,S+P+.035),Gt(n,k+v*.022,m+y*.022,g,b,P,.024,S,S+P);for(const A of[.33,.67])Gt(s,k+v*.034,m+y*.034,g,b,P-.02,.014,S+P*A-.01,S+P*A+.01)}}function Fd(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=Go.gatehouse.ring,[r,d]=Qs(a),l=xt(r,d),u=zn(a),x=l+Go.gatehouse.height;Ao(e,e,a,u-.3,x,[],l),Ks(n,a,u-.3,x,.14);const w=mn(an(a),!0);for(let i=0;i<w.length;i++){const c=w[i],f=w[(i+1)%w.length],h=f[0]-c[0],p=f[1]-c[1],g=Math.hypot(h,p),b=p/g,v=-h/g;Gt(s,(c[0]+f[0])*.5+b*.05,(c[1]+f[1])*.5+v*.05,h/g,p/g,g+.16,.16,x-.14,x-.03),Ie(e,c,f,.3,x,x,.1)}for(const i of Uo.windows){const c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],p=f[1]-c[1],g=Math.hypot(h,p),b=h/g,v=p/g;let y=p/g,z=-h/g;const k=dt(c[0],f[0],i.along),m=dt(c[1],f[1],i.along);(k-r)*y+(m-d)*z<0&&(y=-y,z=-z),Rd(t,o,k,m,b,v,y,z,l+i.sill,i.width,i.height)}{const i=Uo.plaque,c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],p=f[1]-c[1],g=Math.hypot(h,p),b=h/g,v=p/g;let y=p/g,z=-h/g;const k=dt(c[0],f[0],i.along),m=dt(c[1],f[1],i.along);(k-r)*y+(m-d)*z<0&&(y=-y,z=-z),Zs(t.base.ceramicWhite,t.base.ceramicBlue,o,k,m,b,v,y,z,l+i.y,i.width,i.height)}for(const i of Uo.wings){const c=i.from,f=i.to,h=xt(c[0],c[1]),p=xt(f[0],f[1]);ue(e,c,f,i.thickness,h-.3,h+i.heights[0],p-.3,p+i.heights[1],Math.min(h,p)),Ie(e,c,f,i.thickness+.06,h+i.heights[0],p+i.heights[1],.07),eo(n,c,f,i.thickness,h-.3,h+i.heights[0],p-.3,p+i.heights[1])}{const[i,c]=Uo.plinth.at,[f,h]=Uo.plinth.face,p=Math.hypot(f,h)||1,g=f/p,b=h/p,v=-b,y=g,z=xt(i,c),k=Uo.plinth.width,m=Uo.plinth.height,M=Uo.plinth.depth;Gt(e,i,c,v,y,k,M,z-.3,z+m,z),Gt(n,i,c,v,y,k-.16,M-.16,z-.3,z+m-.06,z),Gt(e,i,c,v,y,k+.08,M+.08,z+m,z+m+.06,z),Ms(t,o,"picasso",i+g*(M*.5),c+b*(M*.5),g,b,z+m-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=Uo.pillar,[c,f]=[-111.8,-64.1],[h,p]=i.face,g=Math.hypot(h,p)||1,b=h/g,v=p/g,y=-v,z=b,k=xt(c,f)+.22,m=.38,M=1.55;Gt(n,c,f,y,z,m,m,k-.5,k+M,k),Gt(n,c,f,y,z,m+.07,m+.07,k+M,k+M+.055,k);const S=c+b*(m*.5),P=f+v*(m*.5);Zs(t.base.ironBlack,t.base.ceramicWhite,o,S,P,y,z,b,v,k+M*.68,m*.72,.22,.018),Zs(t.base.ceramicWhite,t.disabledBlue,o,S,P,y,z,b,v,k+M*.48,m*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<i.length;E++){const _=i[E],G=i[E+1],T=xt(_[0],_[1]),D=xt(G[0],G[1]),W=T+2.05,q=D+2.05;ue(e,_,G,.26,T-.35,W,D-.35,q,Math.min(T,D)),Ie(e,_,G,.32,W,q,.07),eo(n,_,G,.26,T-.35,W,D-.35,q)}const c=Uo.juanGrisMouth,[f,h]=c.plaque.face,p=-h,g=f,[b,v]=c.plaque.at,y=xt(b,v);Ms(t,o,"juangris",b+f*.13,v+h*.13,f,h,y+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,k]=c.planter.at,m=xt(z,k);Gt(e,z,k,p,g,c.planter.width,c.planter.depth,m-.25,m+c.planter.height,m),Gt(o(t.base.soil),z,k,p,g,c.planter.width-.14,c.planter.depth-.14,m+c.planter.height-.04,m+c.planter.height+.02);const[M,S]=c.cctv.at,P=xt(M,S),A=o(t.base.steel);$t(A,F0(M,P-.2,S),F0(M,P+c.cctv.poleHeight+.6,S),.025,.022,8),Gt(o(t.base.painted),M+f*.1,S+h*.1,p,g,.14,.16,P+c.cctv.poleHeight+.48,P+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],h=.918,p=-.397,g=-.397,b=-.918,v=-g,y=-b,z=(U,H)=>[f[0]+h*U+g*H,f[1]+p*U+b*H],k=z(4,4.4),m=z(30.5,4.4),M=xt(k[0],k[1]),S=xt(m[0],m[1]);ue(e,k,m,.26,M-.7,M+1.25,S-.7,S+1.25,Math.min(M,S)),Ie(e,k,m,.32,M+1.25,S+1.25,.06),eo(n,k,m,.26,M-.7,M+1.25,S-.7,S+1.25);const P=z(17.5,11.05),A=xt(P[0],P[1]),E=24,_=8.5,G=7.4;Gt(e,P[0],P[1],h,p,E,_,A-1,A+G,A),Gt(n,P[0],P[1],h,p,E-.32,_-.32,A-1,A+G-.1,A);const T=z(17.5-E*.5,6.8),D=z(17.5+E*.5,6.8),W=z(17.5-E*.5,15.3),q=z(17.5+E*.5,15.3),j=A+G+.42;for(const[U,H]of[[T,D],[D,q],[q,W],[W,T]])ue(e,U,H,.3,A+G-.05,j),Ie(e,U,H,.38,j,j,.07);const R=z(25.2,11.4),C=G+1.35;Gt(e,R[0],R[1],h,p,7.2,7.6,A+G-.2,A+C,A),Gt(e,R[0],R[1],h,p,7.46,7.86,A+C,A+C+.08,A);const V=z(22.6,6.8),O=xt(V[0],V[1]);Gt(i,V[0]+v*.03,V[1]+y*.03,h,p,2.35,.08,O-.05,O+2.55),Gt(e,V[0]+v*.08,V[1]+y*.08,h,p,2.65,.14,O+2.55,O+2.75),Gt(i,V[0]+v*.03,V[1]+y*.03,h,p,1.85,.08,O+3.45,O+5.75),Gt(c,V[0]+v*.05,V[1]+y*.05,h,p,1.68,.04,O+3.5,O+5.68),Gt(e,V[0]+v*.34,V[1]+y*.34,h,p,2.25,.68,O+3.28,O+3.45);const N=[V[0]-h*1.05+v*.62,V[1]-p*1.05+y*.62],$=[V[0]+h*1.05+v*.62,V[1]+p*1.05+y*.62];$t(i,F0(N[0],O+4.42,N[1]),F0($[0],O+4.42,$[1]),.022,.022,6);for(let U=0;U<=6;U++){const H=U/6,B=dt(N[0],$[0],H),lt=dt(N[1],$[1],H);$t(i,F0(B,O+3.45,lt),F0(B,O+4.42,lt),.012,.012,5)}for(const U of[10.5,16.5]){const H=z(U,6.8);va(t,o,H[0],H[1],h,p,v,y,A+4.15,1.25,1.35,.16)}}}function Nd(t,o,e){const n=o(t.plaster),s=o(t.binDado),a=o(t.concrete),r=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),u=o(t.base.steel),x=o(t.base.lifeRing),w=o(t.base.glass),i=o(t.base.painted),c=Ke.binYard,f=c.front[0],h=c.front[1],p=c.northEnd[1],g=c.southEnd[1],b=c.roadFace[0],v=c.roadFace[1],y=xt((f[0]+h[0])*.5,(f[1]+h[1])*.5),z=y+2.65,k=c.thickness;Ao(a,a,[f,h,p,b,v],y-.3,y+.02,[],y);{const[S,P]=Re(-11,-1.6),[A,E]=Re(-3,-1.6);ue(l,[S,P],[A,E],.12,y-.02,y+.03)}const M=(S,P,A)=>{const E=Math.hypot(P[0]-S[0],P[1]-S[1])||1;return[S[0]+(P[0]-S[0])*A/E,S[1]+(P[1]-S[1])*A/E]};{const S=Math.hypot(h[0]-f[0],h[1]-f[1]),P=(h[0]-f[0])/S,A=(h[1]-f[1])/S,E=A,_=-P,G=c.doorway.at-c.doorway.width*.5,T=c.doorway.at+c.doorway.width*.5,D=y+c.doorway.height,W=M(f,h,G),q=M(f,h,T);ue(e,f,W,k,y-.3,z,y-.3,z,y,e,s),ue(e,q,h,k,y-.3,z,y-.3,z,y,e,s),ue(e,W,q,k,D,z,D,z,y,e,s),Ie(e,f,h,k+.06,z,z,.07),eo(n,f,W,k,y-.3,z),eo(n,q,h,k,y-.3,z),eo(n,W,q,k,D,z);const j=M(f,h,c.doorway.at);Gt(l,j[0],j[1],P,A,c.doorway.width,.08,y-.05,D);for(const C of[-1,1]){const V=C*(c.doorway.width*.25);Gt(r,j[0]+P*V+E*.03,j[1]+A*V+_*.03,P,A,c.doorway.width*.48,.05,y+.02,D-.02),Gt(u,j[0]+P*(C*.08)+E*.065,j[1]+A*(C*.08)+_*.065,P,A,.025,.035,y+.95,y+1.15)}const R=(C,V)=>{const[O,N]=M(f,h,C);return[O+E*(k*.5),N+_*(k*.5),y+V]};{const[C,V,O]=R(5.5,1.93);Ms(t,o,"rubbish",C,V,E,_,O,.72,.92,.026,t.base.steel,.018)}{const[C,V,O]=R(7.6,1.69);Ms(t,o,"moto-p",C,V,E,_,O,.54,.54,.022,t.base.ceramicWhite,.008)}{const[C,V,O]=R(8.9,1.28);Gt(x,C+E*.09,V+_*.09,P,A,.37,.18,O-.38,O+.38),Gt(w,C+E*.185,V+_*.185,P,A,.16,.02,O+.04,O+.24);const[N,$,U]=R(8.95,2.06);Ms(t,o,"extintor",N,$,E,_,U,.26,.34,.022,t.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[V,O]=M(f,h,C),N=xt(V,O),$=.76,U=.16,H=V+E*(k*.5),B=O+_*(k*.5);Gt(l,H+E*.009,B+_*.009,P,A,$,.02,N+.005,N+U),Gt(e,H+E*.02,B+_*.02,P,A,$+.16,.032,N+U,N+U+.04);for(const lt of[-1,1])Gt(e,H+P*(lt*($*.5+.045))+E*.02,B+A*(lt*($*.5+.045))+_*.02,P,A,.09,.032,N-.02,N+U+.04)}{const[C,V,O]=R(3.24,1.97);Gt(i,C+E*.06,V+_*.06,P,A,.3,.12,O-.23,O+.23),Gt(x,C+E*.115,V+_*.115,P,A,.2,.02,O-.15,O+.15)}{const[C,V]=M(f,h,9.1);Gt(e,C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,1,.5,y-.25,y+.45,y),Gt(o(t.base.soil),C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,.86,.36,y+.41,y+.46)}}{const S=Math.min(xt(h[0],h[1]),xt(p[0],p[1]));ue(e,h,p,k,S-.3,z,S-.3,z,y,e,s),Ie(e,h,p,k+.06,z,z,.07),eo(n,h,p,k,S-.3,z)}{const S=xt(f[0],f[1]),P=xt(g[0],g[1]);ue(e,f,g,k,S-.3,z,P-.3,z,y,s,e),Ie(e,f,g,k+.06,z,z,.07),eo(n,f,g,k,S-.3,z,P-.3,z)}{const S=b[0]-p[0],P=b[1]-p[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=-_,T=E,D=[p[0]+G*.16,p[1]+T*.16],W=[b[0]+G*.16,b[1]+T*.16];ue(s,D,W,.06,y-.05,Math.min(z,Yo(Go.wall.top)),y-.05,Math.min(z,Yo(Go.wall.top)),y,s,s);const[q,j]=Re(-.75,-.2);Zs(t.base.ironBlack,t.base.ceramicWhite,o,q,j,E,_,G,T,y+1.45,.7,.68)}{const S=Math.hypot(v[0]-b[0],v[1]-b[1]),P=(v[0]-b[0])/S,A=(v[1]-b[1])/S,E=A,_=-P,G=Math.min(xt(b[0],b[1]),xt(v[0],v[1])),T=c.streetDoor,D=Math.max(.02,T.at-T.width*.5),W=Math.min(S-.02,T.at+T.width*.5),q=M(b,v,D),j=M(b,v,W),R=G+T.height;D>.05&&(ue(e,b,q,k,G-.3,z,G-.3,z,y,e,s),eo(n,b,q,k,G-.3,z)),S-W>.05&&(ue(e,j,v,k,G-.3,z,G-.3,z,y,e,s),eo(n,j,v,k,G-.3,z)),ue(e,q,j,k,R,z,R,z,y,e,s),Ie(e,b,v,k+.06,z,z,.07),eo(n,q,j,k,R,z);const C=M(b,v,T.at);Gt(l,C[0],C[1],P,A,T.width,.08,G-.05,R),Gt(r,C[0]+E*(k*.5+.04),C[1]+_*(k*.5+.04),P,A,T.width+.1,.06,G+.02,R+.02);for(let $=-3;$<=3;$++){const U=$*(T.width/7);Gt(d,C[0]+P*U+E*(k*.5+.075),C[1]+A*U+_*(k*.5+.075),P,A,.03,.018,G+.04,R)}const V=[b[0]-P*1.65+E*(k*.5+.09),b[1]-A*1.65+_*(k*.5+.09)],O=[v[0]-P*.35+E*(k*.5+.09),v[1]-A*.35+_*(k*.5+.09)];ue(l,V,O,.14,R+.02,R+.14);for(const $ of[-.52,.52])Gt(u,C[0]+P*$+E*(k*.5+.08),C[1]+A*$+_*(k*.5+.08),P,A,.09,.08,R-.04,R+.09);const N=M(b,v,1.9);Gt(i,N[0]+E*(k*.5+.04),N[1]+_*(k*.5+.04),P,A,.14,.08,G+1.15,G+1.38),Gt(l,N[0]+E*(k*.5+.07),N[1]+_*(k*.5+.07),P,A,.16,.14,G+2.38,G+2.52)}{const S=f,P=[-41.6,30.35],A=xt(S[0],S[1]),E=xt(P[0],P[1]),_=2.05,G=1.55;ue(e,S,P,.24,A-.3,A+_,E-.3,E+G,Math.min(A,E)),Ie(e,S,P,.3,A+_,E+G,.07),eo(n,S,P,.24,A-.3,A+_,E-.3,E+G);const T=P[0]-S[0],D=P[1]-S[1],W=Math.hypot(T,D),q=T/W,j=D/W,R=-j,C=q,V=o(t.base.pot),O=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let $=0;$<5;$++){const U=.14+$*.18,H=dt(S[0],P[0],U)+R*.2,B=dt(S[1],P[1],U)+C*.2,ht=xt(H,B)+1.05+$%2*.26;Gt(V,H,B,q,j,.2,.16,ht-.16,ht-.04),Gt(V,H,B,q,j,.26,.2,ht-.04,ht+.06),Gt(O,H,B,q,j,.21,.15,ht+.04,ht+.08),Gt(N,H+R*.02,B+C*.02,q,j,.24,.18,ht+.07,ht+.24)}}}function Vd(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.maroonMetal),r=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),u=o(t.base.steel),x=o(t.base.timberDark),w=o(t.base.timberBench),i=o(t.base.painted),c=Ke.recess.points,f=Yo(Ke.recess.top);for(let h=0;h+1<c.length;h++){const p=c[h],g=c[h+1],b=xt(p[0],p[1]),v=xt(g[0],g[1]);ue(e,p,g,Ke.recess.thickness,b-.3,f,v-.3,f,Math.min(b,v)),Ie(e,p,g,Ke.recess.thickness+.06,f,f,.07)}{const h=c[0],p=c[1],g=p[0]-h[0],b=p[1]-h[1],v=Math.hypot(g,b),y=g/v,z=b/v,k=z,m=-y,M=[h[0]+y*.65+k*.34,h[1]+z*.65+m*.34],S=[p[0]-y*.75+k*.34,p[1]-z*.75+m*.34],P=xt(M[0],M[1])+.12,A=xt(S[0],S[1])+.12,E=.44;ue(e,M,S,.42,P-.3,P+E,A-.3,A+E,Math.min(P,A)),Ie(e,M,S,.5,P+E,A+E,.07),eo(n,M,S,.42,P-.3,P+E,A-.3,A+E);for(const _ of[.16,.22]){const G=h[0]+y*.155+k*_,T=h[1]+z*.155+m*_;$t(i,F0(G,P-.1,T),F0(G,f-.04,T),.02,.02,8)}}{const h=Ke.buildings[0],p=h.ring,g=Yo(h.top),b=zn(p),[v,y]=Qs(p),z=xt(v,y)+.12;Ao(n,n,p,b-.3,g,[],z);const k=mn(an(p),!0),m=k.map(([U,H])=>{const B=U-v,lt=H-y,ht=Math.hypot(B,lt)||1;return[U+B/ht*.18,H+lt/ht*.18]}),M=k.map(([U,H])=>[dt(U,v,.32),dt(H,y,.32)]);Ao(s,s,m,g-.06,g+.05);for(let U=0;U<m.length;U++){const H=(U+1)%m.length;s.quad(E0(m[H][0],g+.05,m[H][1]),E0(m[U][0],g+.05,m[U][1]),E0(M[U][0],g+.24,M[U][1]),E0(M[H][0],g+.24,M[H][1]))}s.horizontal(M,g+.24,!0);const S=p[3],P=p[2],A=P[0]-S[0],E=P[1]-S[1],_=Math.hypot(A,E),G=A/_,T=E/_,D=T,W=-G,q=Math.min(xt(S[0],S[1]),xt(P[0],P[1]))+.12,j=(U,H,B,lt)=>{const ht=S[0]+G*U,At=S[1]+T*U,Ft=Math.min(q+B,g-.16);Gt(r,ht+D*.02,At+W*.02,G,T,H+.08,.05,q,Ft+.04,q),Gt(a,ht+D*.036,At+W*.036,G,T,H,.04,q+.02,Ft,q),lt&&Gt(r,ht+D*.058,At+W*.058,G,T,.03,.02,q+.02,Ft),Zs(t.base.ironBlack,t.yellowBin,o,ht+G*(H*.26)+D*.055,At+T*(H*.26)+W*.055,G,T,D,W,(q+Ft)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const R=p[0],C=p[1],V=1.15,O=8,N=[.06,.35,.65,.94],$=[];for(const U of N){const H=[dt(S[0],P[0],U),dt(S[1],P[1],U)],B=[dt(R[0],C[0],U),dt(R[1],C[1],U)],lt=[];for(let ht=0;ht<=O;ht++){const At=ht/O,Ft=g+.1+Math.sin(At*Math.PI)*V;lt.push(F0(dt(H[0],B[0],At),Ft,dt(H[1],B[1],At)))}$.push(lt);for(let ht=0;ht<O;ht++)$t(d,lt[ht],lt[ht+1],.018,.018,6)}for(let U=1;U<O;U++)for(let H=0;H+1<$.length;H++)$t(d,$[H][U],$[H+1][U],.01,.01,5)}{const[h,p]=Ke.serviceGate.points,g=Math.min(xt(h[0],h[1]),xt(p[0],p[1]))+.12,b=g+Ke.serviceGate.height,v=p[0]-h[0],y=p[1]-h[1],z=Math.hypot(v,y),k=v/z,m=y/z,M=m,S=-k,P=(h[0]+p[0])*.5,A=(h[1]+p[1])*.5;Gt(l,P,A,k,m,z,.08,g-.2,b),Gt(r,P+M*.045,A+S*.045,k,m,.035,.025,g,b),Gt(u,P+M*.045,A+S*.045,k,m,z+.06,.03,b-.05,b+.02)}{const h=Ke.buildings[1],p=h.ring,g=Yo(h.top),b=zn(p),[v,y]=Qs(p),z=xt(v,y)+.12;Ao(n,n,p,b-.3,g,[],z);const k=mn(an(p),!0);for(let q=0;q<k.length;q++)Ie(n,k[q],k[(q+1)%k.length],.24,g,g,.06);const m=p[3],M=p[2],S=M[0]-m[0],P=M[1]-m[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=_,T=-E,D=(m[0]+M[0])*.5,W=(m[1]+M[1])*.5;Gt(r,D+G*.02,W+T*.02,E,_,.86,.04,z+.4,g-.25),Gt(l,D+G*.036,W+T*.036,E,_,.78,.03,z+.44,g-.29)}{const[h,p]=Ke.slattedGate.points,g=xt(h[0],h[1]),b=xt(p[0],p[1]),v=Ke.slattedGate.height,y=p[0]-h[0],z=p[1]-h[1],k=Math.hypot(y,z),m=y/k,M=z/k,S=M,P=-m;ue(x,h,p,.08,g-.3,g+v,b-.3,b+v);const A=4;for(let _=0;_<=A;_++){const G=_/A,T=dt(h[0],p[0],G),D=dt(h[1],p[1],G),W=dt(g,b,G);Gt(r,T,D,m,M,.09,.14,W-.3,W+v+.04)}const E=15;for(let _=0;_<E;_++){const G=.12+_/E*(v-.2),T=[h[0]+S*.055,h[1]+P*.055],D=[p[0]+S*.055,p[1]+P*.055];ue(w,T,D,.03,g+G,g+G+.09,b+G,b+G+.09)}}}function $d(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),u=o(t.base.ironGreen),x=o(t.base.steel),w=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),f=fi.buildings,h=z=>f.find(k=>k.id===z),p=Ke.hotelWing.ring,g=Yo(Ke.hotelWing.top),b=zn(p);Ao(e,s,p,b-.35,g,[],b),Ks(n,p,b-.35,g,.14);{const z=p[2],k=p[1],m=k[0]-z[0],M=k[1]-z[1],S=Math.hypot(m,M),P=m/S,A=M/S,E=-A,_=P;Gt(a,(z[0]+k[0])*.5+E*.08,(z[1]+k[1])*.5+_*.08,P,A,S+.2,.24,g-.14,g+.08);{const W=[z[0]+P*6+E*.14,z[1]+A*6+_*.14],q=[z[0]+P*27+E*.14,z[1]+A*27+_*.14],j=xt(W[0],W[1]),R=xt(q[0],q[1]);ue(r,W,q,.26,j-.3,j+.72,R-.3,R+.72,Math.min(j,R)),Ie(d,W,q,.32,j+.72,R+.72,.05)}const G=Jr.features.find(W=>W.id==="picasso-stone-plinth");if(G){const[W,q]=G.points,j=xt(W[0],W[1]),R=xt(q[0],q[1]);ue(r,W,q,.24,j-.3,j+G.height,R-.3,R+G.height,Math.min(j,R)),Ie(d,W,q,.3,j+G.height,R+G.height,.05)}{const W=Jr.ramp.ring,q=zn(W),j=q+Jr.ramp.rise,R=W[0],C=W[1],V=W[3],O=4;for(let U=0;U<O;U++){const H=U/O,B=(U+1)/O,lt=dt(q+.16,j,B),ht=[dt(R[0],C[0],H),dt(R[1],C[1],H)],At=[dt(R[0],C[0],B),dt(R[1],C[1],B)],Ft=[dt(V[0],W[2][0],B),dt(V[1],W[2][1],B)],Bt=[dt(V[0],W[2][0],H),dt(V[1],W[2][1],H)];yo(d,[E0(ht[0],lt,ht[1]),E0(Bt[0],lt,Bt[1]),E0(Ft[0],lt,Ft[1]),E0(At[0],lt,At[1])],0,q-.25)}const N=F0(R[0],q+.96,R[1]),$=F0(C[0],j+.96,C[1]);$t(l,N,$,.02,.02,8),$t(l,F0(R[0],q+.52,R[1]),F0(C[0],j+.52,C[1]),.014,.014,6);for(let U=0;U<=3;U++){const H=U/3,B=dt(R[0],C[0],H),lt=dt(R[1],C[1],H),ht=dt(q,j,H);$t(l,F0(B,ht-.1,lt),F0(B,ht+.96,lt),.018,.018,6)}}const T=_,D=-E;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+P*W,j=z[1]+A*W,R=g-1.06,C=1.65,V=1.1,O=C*.5,N=V*.5;Gt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R+N,R+N+.055),Gt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R-N-.055,R-N);for(const H of[-1,1])Gt(e,q+P*(H*(O+.035))+E*.032,j+A*(H*(O+.035))+_*.032,P,A,.07,.06,R-N,R+N);const $=q+E*.024,U=j+_*.024;c.quadUV(E0($-T*O,R-N,U-D*O),E0($+T*O,R-N,U+D*O),E0($+T*O,R+N,U+D*O),E0($-T*O,R+N,U-D*O),[0,0],[C,0],[C,V],[0,V])}{const j=xt(-18.6,36.2),R=5.25;Gt(d,-18.6,36.2,P,A,.34,.34,j-.2,j+.18),$t(u,F0(-18.6,j+.14,36.2),F0(-18.6,j+1.4,36.2),.07,.056,8),$t(x,F0(-18.6,j+1.38,36.2),F0(-18.6,j+R,36.2),.054,.038,8);const C=F0(-18.6+E*.85,j+R+.24,36.2+_*.85);$t(x,F0(-18.6,j+R-.06,36.2),C,.024,.018,6),Gt(l,C.x+E*.14,C.z+_*.14,P,A,.22,.36,C.y-.04,C.y+.06),Gt(o(t.base.ceramicWhite),C.x+E*.14,C.z+_*.14,P,A,.16,.26,C.y-.06,C.y-.035)}}const v=h("6465301UF1366N_part2");if(v){const z=v.ring,k=zn(z),m=Yo(3.15);Ao(e,e,z,k-.35,m,[],k),Ks(n,z,k-.35,m,.14);const M=mn(an(z),!0),[S,P]=Qs(M),A=M.map(([G,T])=>{const D=G-S,W=T-P,q=Math.hypot(D,W)||1;return[G+D/q*.34,T+W/q*.34]});Ao(e,d,A,m-.18,m+.06);const E=z[7],_=z[0];$t(x,F0(E[0],m+.95,E[1]),F0(_[0],m+.95,_[1]),.02,.02,6);for(let G=0;G<=5;G++){const T=G/5,D=dt(E[0],_[0],T),W=dt(E[1],_[1],T);$t(x,F0(D,m,W),F0(D,m+.95,W),.016,.016,6)}if(M.length>=4){const G=M[2],T=M[3],D=T[0]-G[0],W=T[1]-G[1],q=Math.hypot(D,W)||1,j=D/q,R=W/q,C=W/q,V=-D/q;{const O=dt(G[0],T[0],.35),N=dt(G[1],T[1],.35),$=xt(O,N),U=1.56,H=2.08;Gt(l,O+C*.018,N+V*.018,j,R,U+.08,.036,$-.05,$+H+.04),Gt(x,O+C*.032,N+V*.032,j,R,U,.032,$+.01,$+H-.01);const B=11;for(let lt=0;lt<B;lt++){const ht=dt(-U*.46,U*.46,lt/(B-1));Gt(lt%2===0?o(t.base.painted):x,O+j*ht+C*.052,N+R*ht+V*.052,j,R,.045,.016,$+.03,$+H-.03)}Gt(l,O+C*.058,N+V*.058,j,R,.024,.016,$+.02,$+H-.02),Gt(l,O+j*.08+C*.068,N+R*.08+V*.068,j,R,.035,.03,$+.96,$+1.12)}{const O=dt(G[0],T[0],.78),N=dt(G[1],T[1],.78),$=xt(O,N),U=.72,H=.86,B=$+.52;Gt(l,O+C*.018,N+V*.018,j,R,U+.05,.034,B-.025,B+H+.025);for(let lt=0;lt<9;lt++){const ht=dt(B+.05,B+H-.05,lt/8);Gt(x,O+C*.038,N+V*.038,j,R,U-.02,.022,ht-.018,ht+.018)}}}{const G=Fo.ax,T=Fo.az;m2(t,o,-10.1,49.2,G,T,1.38,1.04,1.34),m2(t,o,-9.1,50.6,G,T,1.38,1.04,1.34)}}const y=h("6465301UF1366N_part4");if(y){const z=y.ring,k=zn(z),m=Yo(12.8);Ao(e,d,z,k-.4,m,[],k),Ks(n,z,k-.4,m,.16);const M=mn(an(z),!0);for(let D=0;D<M.length;D++){const W=M[D],q=M[(D+1)%M.length];ue(e,W,q,.32,m-.05,m+.55),Ie(a,W,q,.4,m+.55,m+.55,.08)}const S=(D,W,q,j,R,C)=>{const V=W[0]-D[0],O=W[1]-D[1],N=Math.hypot(V,O),$=V/N,U=O/N,H=[Yo(4.1),Yo(6.95),Yo(9.8)],B=(N-1.6)/R;for(const At of H){const Ft=(D[0]+W[0])*.5+q*(C*.5),Bt=(D[1]+W[1])*.5+j*(C*.5);Gt(e,Ft,Bt,$,U,N-.25,C,At-.24,At),Gt(d,Ft,Bt,$,U,N-.4,C-.08,At-.27,At-.235);const h0=At+.09,Mt=At+1.04,f0=D[0]+$*.3+q*(C-.06),g0=D[1]+U*.3+j*(C-.06),Ut=W[0]-$*.3+q*(C-.06),Tt=W[1]-U*.3+j*(C-.06);$t(x,F0(f0,Mt,g0),F0(Ut,Mt,Tt),.024,.024,6),$t(x,F0(f0,h0,g0),F0(Ut,h0,Tt),.016,.016,6);const w0=Math.floor((N-.6)/.28);for(let a0=0;a0<=w0;a0++){const Kt=a0/w0,n0=dt(f0,Ut,Kt),Zt=dt(g0,Tt,Kt),Y=a0%12===0?.02:.01;$t(x,F0(n0,At,Zt),F0(n0,Mt,Zt),Y,Y,4)}for(let a0=0;a0<=R;a0++){const Kt=.8+a0*B,n0=D[0]+$*Kt+q*(C*.48),Zt=D[1]+U*Kt+j*(C*.48);if(Gt(e,n0,Zt,$,U,.2,C*.94,At,At+2.68),Gt(n,n0,Zt,$,U,.05,C*.75,At+.06,At+2.55),a0<R){const Y=.8+(a0+.5)*B,st=D[0]+$*Y,rt=D[1]+U*Y,it=B*.74;Gt(d,st+q*.018,rt+j*.018,$,U,B-.22,.035,At,At+2.64),Gt(l,st+q*.032,rt+j*.032,$,U,it+.04,.04,At+.01,At+2.24),Gt(w,st+q*.056,rt+j*.056,$,U,it-.04,.025,At+.04,At+2.19),Gt(i,st+q*.072,rt+j*.072,$,U,it+.06,.055,At+2.18,At+2.25),Gt(i,st+q*.072,rt+j*.072,$,U,it+.06,.055,At,At+.05);for(const zt of[-.5,-.16,.16,.5])Gt(i,st+$*(zt*it)+q*.074,rt+U*(zt*it)+j*.074,$,U,.052,.055,At+.04,At+2.2)}}}const lt=(D[0]+W[0])*.5+q*(C*.52),ht=(D[1]+W[1])*.5+j*(C*.52);Gt(e,lt,ht,$,U,N-.15,C+.12,m-.26,m),Gt(d,lt,ht,$,U,N-.3,C,m-.29,m-.255)},P=[-20.86,10.89],A=[11.55,48.76],E=Math.hypot(A[0]-P[0],A[1]-P[1]);S(P,A,-37.87/E,(A[0]-P[0])/E,11,1.65);const _=[-20,10.16],G=[-9.34,1.2],T=Math.hypot(G[0]-_[0],G[1]-_[1]);S(_,G,(G[1]-_[1])/T,-10.66/T,3,1.35)}}function Ud(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.base.ironBlack),r=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),u=o(t.base.awning);{const[x,w]=Zn.tower.centre,i=Zn.tower.turn*Math.PI/180,c=Math.cos(i),f=Math.sin(i),h=Yo(Zn.tower.top),p=xt(x,w),g=p-.55,b=2.7*.5,v=2.15*.5,y=(T,D,W)=>[x+T*c-D*f,W,w+T*f+D*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],k=z.map(([T,D])=>y(T*b,D*b,g)),m=z.map(([T,D])=>y(T*v,D*v,h));for(let T=0;T<4;T++){const D=(T+1)%4;e.quadUV(k[D],k[T],m[T],m[D],[0,g-p],[2.7,g-p],[2.42,h-p],[.28,h-p])}e.quad(m[0],m[3],m[2],m[1]),e.quad(k[0],k[1],k[2],k[3]),Gt(n,x,w,c,f,1.85,1.85,g,h-.12,p),Gt(e,x,w,c,f,2.3,2.3,h-.16,h+.06);const M=h-1.56,S=h-.34,P=((M+S)*.5-g)/(h-g),A=dt(b,v,P),E=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const T of E)for(const D of[-.36,0,.36]){const W=x+T.nx*(A+.012)+T.tx*D,q=w+T.nz*(A+.012)+T.tz*D;Gt(a,W+T.nx*.008,q+T.nz*.008,T.tx,T.tz,.13,.036,M,S);for(const j of[-1,1])Gt(e,W+T.tx*(j*.088)+T.nx*.032,q+T.tz*(j*.088)+T.nz*.032,T.tx,T.tz,.048,.075,M-.04,S+.04);Gt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,S,S+.05),Gt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,M-.05,M)}const _=h+2.85;Gt(r,x,w,c,f,.24,.24,h+.04,h+.12),$t(r,F0(x,h+.06,w),F0(x,_,w),.032,.018,8);const G=(T,D,W,q,j)=>{const R=-W,C=D;$t(r,F0(x-D*q*.4,T,w-W*q*.4),F0(x+D*q*.6,T,w+W*q*.6),.014,.012,6);for(let V=0;V<j;V++){const O=V/(j-1),N=x+D*dt(-q*.38,q*.56,O),$=w+W*dt(-q*.38,q*.56,O),U=dt(.44,.19,O);$t(r,F0(N-R*U,T,$-C*U),F0(N+R*U,T,$+C*U),.009,.009,5)}};G(h+1.88,c,f,1.35,6),G(h+2.58,-f,c,1.05,5)}{const x=r1.ninetyMiles,w=x.ring,i=Yo(x.top),c=zn(w);Ao(e,e,w,c-.55,i,[],c),Ks(n,w,c-.55,i,.14);const f=mn(an(w),!0);for(let T=0;T<f.length;T++){const D=f[T],W=f[(T+1)%f.length];Ie(e,D,W,.28,i,i,.08)}const h=w[0],p=w[1],g=p[0]-h[0],b=p[1]-h[1],v=Math.hypot(g,b),y=g/v,z=b/v,[k,m]=Qs(w);let M=b/v,S=-g/v;((h[0]+p[0])*.5-k)*M+((h[1]+p[1])*.5-m)*S<0&&(M=-M,S=-S);const P=r1.sign,A=h[0]+y*P.along,E=h[1]+z*P.along;Ms(t,o,"90miles",A,E,M,S,i-P.below-P.height*.5,P.width,P.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let T=0;T+1<_.length;T++){const D=_[T],W=_[T+1],q=xt(D[0],D[1]),j=xt(W[0],W[1]),R=G[T];ue(e,D,W,.26,q-.55,q+R,j-.55,j+R,Math.min(q,j)),Ie(e,D,W,.32,q+R,j+R,.07),eo(n,D,W,.26,q-.55,q+R,j-.55,j+R);const C=W[0]-D[0],V=W[1]-D[1],O=Math.hypot(C,V),N=C/O,$=V/O,U=$,H=-N,B=(D[0]+W[0])*.5,lt=(D[1]+W[1])*.5,ht=(q+j)*.5;if(T===0){Gt(a,B+U*.132,lt+H*.132,N,$,1.42,.045,ht-.08,ht+2.1);for(const g0 of[-1,1])Gt(d,B+N*(g0*.33)+U*.15,lt+$*(g0*.33)+H*.15,N,$,.62,.036,ht-.02,ht+2.04);Gt(e,B+U*.165,lt+H*.165,N,$,1.56,.075,ht+2.1,ht+2.2);const At=1.45,Ft=.98,Bt=[B-N*At+U*.14,lt-$*At+H*.14],h0=[B+N*At+U*.14,lt+$*At+H*.14],Mt=[h0[0]+U*Ft,h0[1]+H*Ft],f0=[Bt[0]+U*Ft,Bt[1]+H*Ft];yo(u,[E0(Bt[0],ht+2.38,Bt[1]),E0(h0[0],ht+2.38,h0[1]),E0(Mt[0],ht+2.04,Mt[1]),E0(f0[0],ht+2.04,f0[1])],.055),ue(u,f0,Mt,.035,ht+1.88,ht+2.04),$t(a,F0(f0[0],ht+2,f0[1]),F0(Mt[0],ht+2,Mt[1]),.018,.018,6);for(const[g0,Ut]of[[Bt,f0],[h0,Mt]])$t(a,F0(g0[0],ht+2.06,g0[1]),F0(Ut[0],ht+2,Ut[1]),.014,.014,6),$t(a,F0(g0[0],ht+1.72,g0[1]),F0(Ut[0],ht+2,Ut[1]),.012,.012,6)}else T===1&&(Gt(a,B+U*.132,lt+H*.132,N,$,1.08,.05,ht-.08,ht+1.92),Gt(l,B+U*.15,lt+H*.15,N,$,.98,.04,ht-.02,ht+1.88))}}{const x=r1.gardenWall,w=x.points;for(let i=0;i+1<w.length;i++){const c=w[i],f=w[i+1],h=xt(c[0],c[1]),p=xt(f[0],f[1]);ue(e,c,f,x.thickness,h-.45,h+x.height,p-.45,p+x.height,Math.min(h,p)),Ie(e,c,f,x.thickness+.06,h+x.height,p+x.height,.07),eo(n,c,f,x.thickness,h-.45,h+x.height,p-.45,p+x.height)}for(const i of[w[0],w[w.length-1]]){const c=xt(i[0],i[1]);Gt(e,i[0],i[1],1,0,.34,.34,c-.45,c+x.height+.12,c),Gt(s,i[0],i[1],1,0,.4,.4,c+x.height+.12,c+x.height+.18)}}}function Bd(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.concrete),r=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),u=o(t.base.painted);{const w=Zn.eastTerrace,i=w.ring,c=[i[2],i[1],i[0]];for(let q=0;q+1<c.length;q++){const j=c[q],R=c[q+1],C=Math.hypot(R[0]-j[0],R[1]-j[1]),V=Math.max(1,Math.round(C/5));for(let O=0;O<V;O++){const N=[dt(j[0],R[0],O/V),dt(j[1],R[1],O/V)],$=[dt(j[0],R[0],(O+1)/V),dt(j[1],R[1],(O+1)/V)],U=xt(N[0],N[1]),H=xt($[0],$[1]);ue(e,N,$,w.wallThickness,U-.35,U+w.wallHeight,H-.35,H+w.wallHeight,Math.min(U,H)),Ie(s,N,$,w.wallThickness+.08,U+w.wallHeight,H+w.wallHeight,.07),eo(n,N,$,w.wallThickness,U-.35,U+w.wallHeight,H-.35,H+w.wallHeight)}}const f=zn(i);Ao(a,a,i,f-.3,f+.14);const h=fi.buildings.find(q=>q.id==="6465801UF1366N_part3"),p=i[3],g=i[4],v=(xt(p[0],p[1])+xt(g[0],g[1]))*.5+3.6;if(h){const q=zn(h.ring);Ao(e,e,h.ring,q-.35,v,[],q),Ks(n,h.ring,q-.35,v,.14)}const y=g[0]-p[0],z=g[1]-p[1],k=Math.hypot(y,z),m=y/k,M=z/k,S=-M,P=m,A=1.8,E=.2,_=[p[0]-m*.2,p[1]-M*.2],G=[g[0]+m*.2,g[1]+M*.2],T=[G[0]+S*A,G[1]+P*A],D=[_[0]+S*A,_[1]+P*A];yo(n,[E0(_[0],v,_[1]),E0(D[0],v,D[1]),E0(T[0],v,T[1]),E0(G[0],v,G[1])],E);const W=v-E;for(let q=.9;q<=k-.5;q+=2.6){const j=[p[0]+m*q-S*.08,p[1]+M*q-P*.08],R=[p[0]+m*q+S*(A-.14),p[1]+M*q+P*(A-.14)];ue(n,j,R,.22,W-.34,W+.02,W-.22,W+.02)}}const x=yn(34.65,-2.78);{const w=Rc.points,i=[w[0],w[1],x],c=Rc.thickness,f=(h,p,g,b,v,y,z)=>{const k=xt(h[0],h[1])+.12,m=h[0]+b*(c*.5),M=h[1]+v*(c*.5);Gt(l,m+b*.012,M+v*.012,p,g,y+.08,.03,k-.04,k+z+.04),Gt(e,m+b*.04,M+v*.04,p,g,y+.22,.075,k+z+.03,k+z+.13);for(const S of[-1,1]){Gt(e,m+p*(S*(y*.5+.065))+b*.038,M+g*(S*(y*.5+.065))+v*.038,p,g,.09,.07,k-.04,k+z+.06);const P=m+p*(S*y*.25)+b*.025,A=M+g*(S*y*.25)+v*.025;Gt(u,P,A,p,g,y*.47,.035,k,k+z);for(const[E,_]of[[.14,z*.44],[z*.52,z-.14]])Gt(l,P+b*.018,A+v*.018,p,g,y*.34,.012,k+E,k+_),Gt(u,P+b*.022,A+v*.022,p,g,y*.3,.014,k+E+.025,k+_-.025)}Gt(l,m+b*.044,M+v*.044,p,g,.018,.012,k,k+z)};for(let h=0;h+1<i.length;h++){const p=i[h],g=i[h+1],b=g[0]-p[0],v=g[1]-p[1],y=Math.hypot(b,v),z=b/y,k=v/y,m=k,M=-z,S=Math.max(2,Math.round(y/4.2));for(let P=0;P<S;P++){const A=[dt(p[0],g[0],P/S),dt(p[1],g[1],P/S)],E=[dt(p[0],g[0],(P+1)/S),dt(p[1],g[1],(P+1)/S)],_=xt((A[0]+E[0])*.5,(A[1]+E[1])*.5),G=h===1&&P===S-1?2.38:h===1?2.22:2.12,T=_+G,D=Math.min(xt(A[0],A[1]),xt(E[0],E[1]));ue(e,A,E,c,D-.45,T,D-.45,T,D),Ie(e,A,E,c+.08,T,T,.08),eo(n,A,E,c,D-.45,T);const W=xt(A[0],A[1]);Gt(e,A[0]+m*.09,A[1]+M*.09,z,k,.38,c+.2,W-.45,T+.1,W),Gt(e,A[0]+m*.09,A[1]+M*.09,z,k,.44,c+.26,T+.1,T+.16)}if(h===i.length-2){const P=xt(g[0],g[1]),A=2.46;Gt(e,g[0]+m*.08,g[1]+M*.08,z,k,.46,c+.24,P-.45,P+A,P),Gt(e,g[0]+m*.08,g[1]+M*.08,z,k,.52,c+.3,P+A,P+A+.08,P);const E=[g[0]-m*4.2,g[1]-M*4.2],_=xt(E[0],E[1]);ue(e,g,E,.28,P-.45,P+2.25,_-.45,_+2.25,Math.min(P,_)),Ie(e,g,E,.34,P+2.25,_+2.25,.07),eo(n,g,E,.28,P-.45,P+2.25,_-.45,_+2.25)}h===1&&(f([dt(p[0],g[0],.72),dt(p[1],g[1],.72)],z,k,m,M,1.62,1.98),f([dt(p[0],g[0],.28),dt(p[1],g[1],.28)],z,k,m,M,1.5,1.88))}}{const w=yn(35.65,-2.92),i=[x,w,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let h=0;h+1<i.length;h++){const p=i[h],g=i[h+1],b=xt(p[0],p[1]),v=xt(g[0],g[1]),y=Math.min(b,v);ue(r,p,g,.34,b-.4,b+c,v-.4,v+c,y),Ie(a,p,g,.4,b+c,v+c,.06);const z=Math.hypot(g[0]-p[0],g[1]-p[1]),k=b+c+.06+f,m=v+c+.06+f,M=b+c+.14,S=v+c+.14;$t(d,F0(p[0],k,p[1]),F0(g[0],m,g[1]),.022,.022,6),$t(d,F0(p[0],M,p[1]),F0(g[0],S,g[1]),.018,.018,6);const P=Math.max(1,Math.round(z/2.2));for(let E=0;E<=P;E++){const _=E/P,G=dt(p[0],g[0],_),T=dt(p[1],g[1],_),D=dt(b+c+.04,v+c+.04,_),W=dt(k+.04,m+.04,_);Gt(d,G,T,1,0,.055,.055,D,W)}const A=Math.max(2,Math.floor(z/.15));for(let E=1;E<A;E++){const _=E/A,G=dt(p[0],g[0],_),T=dt(p[1],g[1],_),D=dt(M,S,_),W=dt(k,m,_);$t(d,F0(G,D,T),F0(G,W,T),.01,.01,4)}}}}function Od(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),u=o(t.base.timberDark),x=o(t.base.timber),w=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),h=o(t.base.lawn),p=fi.buildings;for(const g of p){if(!g.floors||g.floors<=0||!g.ring||g.ring.length<3||Gd.has(g.id)||Td.has(g.id))continue;const b=an(g.ring);if(b.length<3||Math.abs(Mo(b))<1)continue;const[v,y,z,k]=wi(b),[m,M]=Qs(b),S=m>=-118&&z>=-118,P=m>=-136&&M<=-25;if(!S&&!P||v>44||k<-85||y>106)continue;const A=zn(b),E=xt(m,M),_=g.floors>=5,G=g.id==="6364501UF1366S_part5",T=g.id==="6365201UF1366N_part2",D=g.id==="6265501UF1366N_part4",W=g.id==="6265501UF1366N_part5",q=_?Oe(g.floors,5,11)*3.05:D?3.45:g.floors===1?3.25:6.15,j=E+q,R=G||D||W,C=D||W||G||T||_,V=C?e:n;if(Ao(V,_?r:R?V:s,b,A-.45,j,g.holes??[],A),C&&Ks(n,b,A-.45,j,.14),_){const O=mn(b,!0);for(let N=0;N<O.length;N++){const $=O[N],U=O[(N+1)%O.length];ue(e,$,U,.34,j-.05,j+.7),Ie(e,$,U,.4,j+.7,j+.7,.07);const H=U[0]-$[0],B=U[1]-$[1],lt=Math.hypot(H,B);if(lt<4.5)continue;const ht=H/lt,At=B/lt,Ft=B/lt,Bt=-H/lt,h0=Math.min(g.floors,10),Mt=1.25,f0=Math.max(2,Math.floor((lt-1.2)/3.8)),g0=(lt-1.2)/f0;for(let Ut=1;Ut<h0;Ut++){const Tt=E+Ut*3.05;Gt(e,($[0]+U[0])*.5+Ft*(Mt*.5),($[1]+U[1])*.5+Bt*(Mt*.5),ht,At,lt-.5,Mt,Tt-.2,Tt+.04),Gt(r,($[0]+U[0])*.5+Ft*(Mt*.5),($[1]+U[1])*.5+Bt*(Mt*.5),ht,At,lt-.65,Mt-.08,Tt-.23,Tt-.195);const w0=$[0]+ht*.45+Ft*(Mt-.06),a0=$[1]+At*.45+Bt*(Mt-.06),Kt=U[0]-ht*.45+Ft*(Mt-.06),n0=U[1]-At*.45+Bt*(Mt-.06);$t(f,F0(w0,Tt+1.04,a0),F0(Kt,Tt+1.04,n0),.022,.022,5),$t(f,F0(w0,Tt+.12,a0),F0(Kt,Tt+.12,n0),.015,.015,5);const Zt=Math.max(4,Math.floor((lt-.9)/.55));for(let Y=0;Y<=Zt;Y++){const st=Y/Zt,rt=dt(w0,Kt,st),it=dt(a0,n0,st);$t(f,F0(rt,Tt+.04,it),F0(rt,Tt+1.04,it),.011,.011,4)}for(let Y=0;Y<=f0;Y++){const st=.6+Y*g0;if(Gt(e,$[0]+ht*st+Ft*(Mt*.48),$[1]+At*st+Bt*(Mt*.48),ht,At,.18,Mt*.92,Tt+.04,Tt+2.86),Y<f0){const rt=.6+(Y+.5)*g0,it=$[0]+ht*rt,zt=$[1]+At*rt,at=g0*.72;Gt(r,it+Ft*.016,zt+Bt*.016,ht,At,g0-.2,.032,Tt+.04,Tt+2.8),Gt(i,it+Ft*.03,zt+Bt*.03,ht,At,at,.036,Tt+.06,Tt+2.26),Gt(l,it+Ft*.052,zt+Bt*.052,ht,At,at-.08,.024,Tt+.1,Tt+2.22),Gt(u,it+Ft*.066,zt+Bt*.066,ht,At,at+.04,.045,Tt+2.2,Tt+2.27);for(const yt of[-.5,0,.5])Gt(u,it+ht*(yt*at)+Ft*.066,zt+At*(yt*at)+Bt*.066,ht,At,.05,.045,Tt+.08,Tt+2.22)}}}}}else{const O=mn(b,!0);if(R)for(let N=0;N<O.length;N++){const $=O[N],U=O[(N+1)%O.length];ue(e,$,U,.28,j-.05,j+.34),Ie(e,$,U,.34,j+.34,j+.34,.07)}else Dd(s,a,b,j,g.holes??[]);for(let N=0;N<O.length;N++){if(G&&(N===4||N===8||N===19)||T&&(N===0||N===6)||D||W)continue;const $=O[N],U=O[(N+1)%O.length],H=U[0]-$[0],B=U[1]-$[1],lt=Math.hypot(H,B);if(lt<3.6)continue;const ht=($[0]+U[0])*.5,At=($[1]+U[1])*.5;if(ht<-122||ht>34||At<-75||At>92)continue;const Ft=H/lt,Bt=B/lt,h0=B/lt,Mt=-H/lt,f0=xt(ht,At),g0=Math.min(3,Math.max(1,Math.floor((lt-1.2)/3.4)));for(let Ut=0;Ut<g0;Ut++){const Tt=(Ut+.5)/g0,w0=dt($[0],U[0],Tt),a0=dt($[1],U[1],Tt),Kt=xt(w0,a0);u2(t,o,w0,a0,Ft,Bt,h0,Mt,Kt+1.05,1.05,1.2,!0),g.floors>=2&&u2(t,o,w0,a0,Ft,Bt,h0,Mt,Kt+3.95,1.05,1.2,!0)}lt>5&&N===0&&Zs(t.base.timberDark,t.base.ceramicWhite,o,$[0]+Ft*.75,$[1]+Bt*.75,Ft,Bt,h0,Mt,f0+1.55,.24,.18,.025)}if(D){const N=O[0],$=O[1],U=$[0]-N[0],H=$[1]-N[1],B=Math.hypot(U,H)||1,lt=U/B,ht=H/B,At=H/B,Ft=-U/B;{const Bt=dt(N[0],$[0],.84),h0=dt(N[1],$[1],.84),Mt=xt(Bt,h0),f0=1.02,g0=2.08;Gt(i,Bt+At*.02,h0+Ft*.02,lt,ht,f0+.08,.04,Mt-.05,Mt+g0+.04),Gt(x,Bt+At*.036,h0+Ft*.036,lt,ht,f0,.04,Mt,Mt+g0);for(const Ut of[-.46,0,.46])Gt(u,Bt+lt*(Ut*f0)+At*.056,h0+ht*(Ut*f0)+Ft*.056,lt,ht,.045,.018,Mt+.02,Mt+g0-.02);Gt(f,Bt-lt*.36+At*.068,h0-ht*.36+Ft*.068,lt,ht,.03,.035,Mt+.98,Mt+1.12),Zs(t.base.ironBlack,t.base.ceramicWhite,o,Bt-lt*.72,h0-ht*.72,lt,ht,At,Ft,Mt+1.56,.22,.16,.02),Gt(i,Bt-lt*.72+At*.08,h0-ht*.72+Ft*.08,lt,ht,.14,.14,Mt+1.78,Mt+2.04)}{const Bt=dt(N[0],$[0],.48),h0=dt(N[1],$[1],.48);va(t,o,Bt,h0,lt,ht,At,Ft,xt(Bt,h0)+1.02,1.56,1.16,.16);const Mt=dt(N[0],$[0],.16),f0=dt(N[1],$[1],.16);va(t,o,Mt,f0,lt,ht,At,Ft,xt(Mt,f0)+1.04,.9,1.08,.24)}{const Bt=dt(N[0],$[0],.52)-At*1.4,h0=dt(N[1],$[1],.52)-Ft*1.4,Mt=2.45;Gt(e,Bt,h0,lt,ht,3.6,3.2,j-.1,j+Mt,E),Gt(n,Bt,h0,lt,ht,3.3,2.9,j-.1,j+Mt-.08,E),Gt(e,Bt,h0,lt,ht,3.74,3.34,j+Mt,j+Mt+.07,E),va(t,o,Bt+At*1.6,h0+Ft*1.6,lt,ht,At,Ft,j+.72,.78,1.02,.32)}if(O.length>=8){const Bt=O[7],h0=O[0],Mt=h0[0]-Bt[0],f0=h0[1]-Bt[1],g0=Math.hypot(Mt,f0)||1,Ut=Mt/g0,Tt=f0/g0,w0=f0/g0,a0=-Mt/g0,Kt=(Bt[0]+h0[0])*.5,n0=(Bt[1]+h0[1])*.5;va(t,o,Kt,n0,Ut,Tt,w0,a0,xt(Kt,n0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<O.length;N++){const $=O[N],U=O[(N+1)%O.length],H=U[0]-$[0],B=U[1]-$[1],lt=Math.hypot(H,B);if(lt<3)continue;const ht=H/lt,At=B/lt,Ft=B/lt,Bt=-H/lt;if(Ft<.25&&Bt>-.25)continue;const h0=($[0]+U[0])*.5,Mt=($[1]+U[1])*.5,f0=xt(h0,Mt);va(t,o,h0,Mt,ht,At,Ft,Bt,f0+3.85,1.05,1.18,.24)}if(T){const N=Ys.southGableWall,[$,U]=N.wallStart,[H,B]=N.wallEnd,lt=H-$,ht=B-U,At=Math.hypot(lt,ht)||1,Ft=lt/At,Bt=ht/At,h0=ht/At,Mt=-lt/At,f0=-h0,g0=-Mt,Ut=o(t.base.painted),Tt=N.window,w0=dt($,H,Tt.t),a0=dt(U,B,Tt.t),Kt=xt(w0,a0),n0=Tt.width*.5,Zt=Kt+Tt.sillHeight,Y=Kt+Tt.springHeight,st=Tt.archTopHeight-Tt.springHeight,rt=10;for(let at=0;at<rt;at++){const yt=-n0+Tt.width*at/rt,Nt=-n0+Tt.width*(at+1)/rt,Dt=(yt+Nt)*.5,Ot=Nt-yt+.004,Wt=Dt/n0,Qt=Y+st*Math.sqrt(Math.max(0,1-Wt*Wt));Gt(l,w0+Ft*Dt+h0*.015,a0+Bt*Dt+Mt*.015,Ft,Bt,Ot,.03,Zt+.01,Qt);const Ht=n0+.07,x0=Dt/Ht,e0=Y+(st+.08)*Math.sqrt(Math.max(0,1-x0*x0));Gt(e,w0+Ft*Dt+h0*.025,a0+Bt*Dt+Mt*.025,Ft,Bt,Ot+.012,.05,Qt,e0)}Gt(e,w0+h0*.045,a0+Mt*.045,Ft,Bt,Tt.width+.14,.09,Zt-.05,Zt+.01);const it=Tt.grilleDepth,zt=Y+.04;for(let at=0;at<Tt.verticalBars;at++){const yt=dt(-n0,n0,at/(Tt.verticalBars-1)),Nt=w0+Ft*yt+h0*it,Dt=a0+Bt*yt+Mt*it;$t(i,F0(Nt,Zt+.01,Dt),F0(Nt,zt,Dt),.01,.01,6)}for(let at=0;at<Tt.horizontalBars;at++){const yt=dt(Zt+.06,zt-.06,at/(Tt.horizontalBars-1));$t(i,F0(w0-Ft*(n0+.015)+h0*it,yt,a0-Bt*(n0+.015)+Mt*it),F0(w0+Ft*(n0+.015)+h0*it,yt,a0+Bt*(n0+.015)+Mt*it),.011,.011,6)}for(const at of[-1,1])for(const yt of[Zt+.12,zt-.1]){const Nt=w0+Ft*(at*n0),Dt=a0+Bt*(at*n0);$t(i,F0(Nt,yt,Dt),F0(Nt+h0*it,yt,Dt+Mt*it),.009,.009,5)}{const at=dt($,H,.91),yt=dt(U,B,.91),Nt=xt(at,yt),Dt=Nt+.44,Ot=Nt+1.04;Gt(Ut,at+h0*.011,yt+Mt*.011,Ft,Bt,.44,.022,Dt-.01,Ot+.01),Gt(i,at+h0*.014,yt+Mt*.014,Ft,Bt,.38,.024,Dt+.025,Ot-.025),Gt(Ut,at+h0*.018,yt+Mt*.018,Ft,Bt,.35,.028,Dt+.038,Ot-.038),Gt(f,at-Ft*.12+h0*.033,yt-Bt*.12+Mt*.033,Ft,Bt,.03,.01,(Dt+Ot)*.5-.028,(Dt+Ot)*.5+.028)}{const at=N.downpipe,yt=dt($,H,at.t)+h0*at.offsetFromWall,Nt=dt(U,B,at.t)+Mt*at.offsetFromWall,Dt=xt(yt,Nt);$t(Ut,F0(yt,Dt+at.bottomHeight,Nt),F0(yt,Dt+at.topHeight,Nt),at.radius,at.radius,10),$t(Ut,F0(yt,Dt+at.topHeight-.1,Nt),F0(yt,Dt+at.topHeight+.02,Nt),at.radius*1.15,at.radius*1.55,10);for(const Ot of[.14,.52,.88]){const Wt=Dt+dt(at.bottomHeight,at.topHeight,Ot);$t(Ut,F0(yt,Wt-.015,Nt),F0(yt,Wt+.015,Nt),at.radius*1.18,at.radius*1.18,10)}}for(let yt=0;yt<6;yt++){const Nt=[dt($,H,yt/6)+h0*.015,dt(U,B,yt/6)+Mt*.015],Dt=[dt($,H,(yt+1)/6)+h0*.015,dt(U,B,(yt+1)/6)+Mt*.015],Ot=xt(Nt[0],Nt[1]),Wt=xt(Dt[0],Dt[1]);ue(d,Nt,Dt,.03,Ot-.06,Ot+.14,Wt-.06,Wt+.14,Math.min(Ot,Wt))}{const at=[$+f0*.14,U+g0*.14],yt=[H+f0*.14,B+g0*.14];Ie(e,at,yt,.34,j+.06,j+.06,.14);const Nt=Math.floor((At-.6)/.22);for(let Dt=0;Dt<=Nt;Dt++){const Ot=.04+.92*(Dt/Math.max(1,Nt)),Wt=dt($,H,Ot),Qt=dt(U,B,Ot);$t(a,F0(Wt+f0*.24,j+.14,Qt+g0*.24),F0(Wt+f0*.95,j+.34,Qt+g0*.95),.085,.08,6)}}{const at=dt($,H,.56)+f0*1.15,yt=dt(U,B,.56)+g0*1.15,Nt=j-.05,Dt=j+1.08;Gt(e,at,yt,Ft,Bt,1.18,.64,Nt,Dt,E),Gt(n,at,yt,Ft,Bt,.9,.36,Nt,Dt-.08,E),Gt(e,at,yt,Ft,Bt,1.24,.7,Dt-.08,Dt+.04,E);const Ot=Dt+.04,Wt=Ot+.36,Qt=.44,Ht=.52;Gt(i,at,yt,Ft,Bt,Qt*.62,Ht*.78,Ot,Ot+.22);const x0=6;for(let e0=0;e0<x0;e0++){const Jt=e0/x0,d0=(e0+1)/x0,_0=(Jt+d0)*.5,k0=Qt*(1-_0*.85),K0=dt(Ot,Wt,Jt),N0=dt(Ot,Wt,d0)+.015;for(const o0 of[-1,1]){const S0=o0*(k0*.5);Gt(a,at+Ft*S0,yt+Bt*S0,Ft,Bt,.075,Ht,K0,N0)}}$t(a,F0(at-f0*(Ht*.52),Wt+.02,yt-g0*(Ht*.52)),F0(at+f0*(Ht*.52),Wt+.02,yt+g0*(Ht*.52)),.055,.055,6)}{const at=de(136.15,-1.9),yt=de(139.55,-1.9),Nt=de(136.15,-4.1),Dt=de(139.55,-4.1),Ot=.44,Wt=xt(at[0],at[1]),Qt=xt(yt[0],yt[1]),Ht=xt(Nt[0],Nt[1]);ue(e,at,yt,.28,Wt-.35,Wt+Ot,Qt-.35,Qt+Ot,Math.min(Wt,Qt)),Ie(e,at,yt,.34,Wt+Ot,Qt+Ot,.055),eo(n,at,yt,.28,Wt-.35,Wt+Ot,Qt-.35,Qt+Ot),ue(e,at,Nt,.28,Wt-.35,Wt+Ot,Ht-.35,Ht+Ot,Math.min(Wt,Ht)),Ie(e,at,Nt,.34,Wt+Ot,Ht+Ot,.055),eo(n,at,Nt,.28,Wt-.35,Wt+Ot,Ht-.35,Ht+Ot);const x0=Math.min(Wt,Qt,Ht)+Ot-.04;Ao(h,h,[at,yt,Dt,Nt],x0-.35,x0);const[e0,Jt]=Ys.junctionLantern.at,d0=xt(e0,Jt);Gt(e,e0,Jt,Ft,Bt,.54,.54,d0-.3,d0+Ot+.02,d0),Gt(c,e0,Jt,Ft,Bt,.28,.28,d0+Ot+.01,d0+Ot+.06);for(const _0 of[-.1,.1])for(const k0 of[-.1,.1]){const K0=e0+Ft*_0-Bt*k0,N0=Jt+Bt*_0+Ft*k0;$t(f,F0(K0,d0+Ot+.05,N0),F0(K0,d0+Ot+.085,N0),.013,.013,6)}}}}}{const g=[-62.95,53.61],b=[-49.77,45.71],v=b[0]-g[0],y=b[1]-g[1],z=Math.hypot(v,y),k=v/z,m=y/z,M=m,S=-k,P=dt(g[0],b[0],.72),A=dt(g[1],b[1],.72),E=xt(P,A),_=2.6,G=.55,T=E+2.05,D=.98;for(const Mt of[-1,1]){const f0=P+k*(Mt*(D+.24))+M*(G*.5),g0=A+m*(Mt*(D+.24))+S*(G*.5);Gt(e,f0,g0,k,m,.48,G,E-.3,E+3.2,E)}const W=10;for(let Mt=0;Mt<W;Mt++){const f0=dt(-D,D,Mt/W),g0=dt(-D,D,(Mt+1)/W),Ut=(f0+g0)*.5,Tt=T+Math.sqrt(Math.max(0,D*D-Ut*Ut));Gt(e,P+k*Ut+M*(G*.5),A+m*Ut+S*(G*.5),k,m,g0-f0+.02,G,Tt,E+3.2,E)}Gt(e,P+M*(G*.52),A+S*(G*.52),k,m,_+.14,G+.1,E+3.18,E+3.3,E),Gt(l,P+M*.06,A+S*.06,k,m,1.72,.05,E+.04,E+2.38),Gt(u,P+M*.09,A+S*.09,k,m,.07,.06,E+.04,E+2.38),Gt(u,P+M*.09,A+S*.09,k,m,1.8,.06,E+2.36,E+2.44);for(const Mt of[-1,1])Gt(u,P+k*(Mt*.88)+M*.09,A+m*(Mt*.88)+S*.09,k,m,.07,.06,E+.04,E+2.38);const q=dt(g[0],b[0],.48),j=dt(g[1],b[1],.48),R=xt(q,j);Ms(t,o,"oficinas-board",q,j,M,S,R+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Mt,f0,g0,Ut]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Tt=dt(g[0],b[0],Mt),w0=dt(g[1],b[1],Mt),a0=xt(Tt,w0);Gt(l,Tt+M*.03,w0+S*.03,k,m,f0-.14,.04,a0+g0+.06,a0+Ut-.06),Gt(u,Tt+M*.05,w0+S*.05,k,m,f0,.06,a0+Ut-.08,a0+Ut),Gt(u,Tt+M*.05,w0+S*.05,k,m,f0,.06,a0+g0,a0+g0+.08);for(const Kt of[-1,1])Gt(u,Tt+k*(Kt*(f0*.5-.04))+M*.05,w0+m*(Kt*(f0*.5-.04))+S*.05,k,m,.08,.06,a0+g0,a0+Ut);Gt(e,Tt+M*.16,w0+S*.16,k,m,f0+.36,.26,a0+Ut+.04,a0+Ut+.16,a0)}const C=[-49.37,46.04],V=[-45.29,43.53],O=V[0]-C[0],N=V[1]-C[1],$=Math.hypot(O,N),U=O/$,H=N/$,B=H,lt=-U,ht=dt(C[0],V[0],.5),At=dt(C[1],V[1],.5),Ft=xt(ht,At);Gt(l,ht+B*.04,At+lt*.04,U,H,1.45,.05,Ft+.05,Ft+2.25),Gt(u,ht+B*.06,At+lt*.06,U,H,1.55,.06,Ft+2.22,Ft+2.3),Gt(u,ht+B*.06,At+lt*.06,U,H,.07,.06,Ft+.05,Ft+2.25),Ms(t,o,"comunidad",ht,At,B,lt,Ft+2.86,2.45,.56,.03,t.base.timberDark,.02);const Bt=-47.6,h0=35.8;Wd(t,o,Bt,h0,-.45,-.89,xt(Bt,h0)+.04)}{const g=Fn.frame.origin,b=Fn.frame.toward,v=Z0(g,[b[0]-g[0],b[1]-g[1]]),y=(_,G)=>ct(v,_,-G),z=v.ax,k=v.az,m=.62,M=1.05,S=Fn.wall.thickness,P=Fn.wall.pierWidth,A=(_,G)=>{const[T,D]=y(_,G),W=xt(T,D);Gt(n,T,D,z,k,P,P,W-.28,W+M,W),Gt(n,T,D,z,k,P+.06,P+.06,W+M,W+M+.05)},E=(_,G,T,D,W,q)=>{const j=y(_,G),R=y(T,D);if(Math.hypot(R[0]-j[0],R[1]-j[1])<.15)return;const C=xt(j[0],j[1]),V=xt(R[0],R[1]);ue(n,j,R,q,C-.28,C+W,V-.28,V+W,Math.min(C,V)),Ie(n,j,R,q+.05,C+W,V+W,.05)};for(const _ of Fn.patios){const G=_.kind==="verge",T=G?Fn.wall.vergeHeight:m,D=G?Fn.wall.vergeThickness:S,W="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(W){const[q,j]=W;q-_.s0>.35&&E(_.s0,_.oFront,q-P*.4,_.oFront,T,D),_.s1-j>.35&&E(j+P*.4,_.oFront,_.s1,_.oFront,T,D),A(q,_.oFront),A(j,_.oFront);const R=y(q+P*.45,_.oFront),C=y(j-P*.45,_.oFront),V=Math.min(xt(R[0],R[1]),xt(C[0],C[1]));if(Math.hypot(C[0]-R[0],C[1]-R[1])>.3){ue(u,R,C,.045,V+.22,V+.29),ue(u,R,C,.045,V+.78,V+.85);const N=7;for(let $=0;$<N;$++){const U=($+.5)/N,H=dt(R[0],C[0],U),B=dt(R[1],C[1],U);Gt(x,H,B,z,k,.065,.032,V+.06,V+.96)}}}else E(_.s0,_.oFront,_.s1,_.oFront,T,D);if(G||(A(_.s0,_.oFront),A(_.s1,_.oFront)),_.northWall&&E(_.s0,_.oFront,_.s0,_.oBack,m+.25,S),_.southWall&&E(_.s1,_.oFront,_.s1,_.oBack,m+.25,S),_.bench&&W){const q=W[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,R]=y(q,_.oFront-.55),C=xt(j,R);Gt(n,j,R,z,k,1.15,.42,C-.22,C+.46,C),Gt(w,j,R,z,k,1.18,.44,C+.46,C+.5)}}}}function Hd(t,o){const e=o(Ed());Ld(t,o,e),Cd(t,o),Fd(t,o,e),Nd(t,o,e),Vd(t,o,e),$d(t,o,e),Ud(t,o,e),Bd(t,o,e),Od(t,o,e)}const Wl=()=>T0({key:"e1-clay",surface:Z2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec2 p=cervantesPosition(wp.xz);
  bool east=p.x>=96.6;
  vec2 grid=vec2(p.x-(east?96.6:93.6),p.y+(east?.2:.02));
  float fw=clamp(pfwidth(grid),.0004,.06);
  Tile t=tileLattice(grid,vec2(.4),0.);
  float noise=vnoise2(p*154.);
  float cut=(.318-abs(t.local.x)-abs(t.local.y))*.7071;
  float edge=east ? (cut<0.?-cut:min(cut,t.edge)) : t.edge;
  float id=hash21(t.id);
  vec3 clay=mix(vec3(.39,.151,.077),vec3(.62,.321,.19),id);
  if(east && cut<0.) clay=vec3(.43,.225,.137);
  float face=smoothstep(.004-fw*.45,.008+fw*.45,edge+.004*(noise-.5));
  float grain=fbm2(p*6.+id);
  clay*=.74+.36*grain+.19*noise;
  vec3 mortar=vec3(.37,.329,.276)*(.65+.66*noise);
  s.albedo=mix(mortar,clay,face);
  float band=min(abs(p.x-93.6),abs(p.x-96.6));
  if(band<.058 || p.x<93.6 && abs(p.y)>.825 ||
     p.x<93.6 && p.x>91.2 && abs(p.y+.02)<.018 ||
     abs(p.x-71.7)<.105) {
    s.albedo=vec3(.46,.426,.368)*(.59+.83*vnoise2(p*235.));
    face=0.;
  }
  s.height=face*.003+noise*.001;
  s.rough=.91-.21*face;
  return s;
}`});function os(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Ir(t,o,e,n,s,a,r,d,l){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function Os(t,o,e,n,s,a,r,d,l,u){const x=Wa(o,e,s);x[0]*u[0]+x[1]*u[1]+x[2]*u[2]>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function Ge(t,o,e,n){const[s,a,r,d]=o,u=(a[2]-s[2])*(d[0]-s[0])-(a[0]-s[0])*(d[2]-s[2])>=0?[s,a,r,d]:[s,d,r,a],x=Math.min(u[0][1],u[1][1],u[2][1],u[3][1]),w=n!==void 0?Math.min(n,x-.02):void 0;yo(t,u,Math.max(.02,e),w)}function Qc(t,o,e,n,s,a,r){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,u,x,w,i,c]=d>0?[o,e,n,s,a,r]:[o,n,e,s,r,a],f=Wa(l,u,x),h=t.vertex(l,f,w[0],w[1]),p=t.vertex(u,f,i[0],i[1]),g=t.vertex(x,f,c[0],c[1]);t.tri(h,p,g)}function O1(t,o,e,n){if(t.length<3)return[];const s=[],a=r=>n?r[o]>=e-1e-9:r[o]<=e+1e-9;for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+t.length-1)%t.length],u=a(d),x=a(l);if(u!==x){const w=d[o]-l[o],i=Math.abs(w)>1e-12?(e-l[o])/w:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=l[c]+i*(d[c]-l[c]),s.push(f)}u&&s.push(d)}return s}function io(t,o,e,n,s=[],a=(r,d)=>[r,d]){const r=h=>h.length>1&&h[0][0]===h[h.length-1][0]&&h[0][1]===h[h.length-1][1]?h.slice(0,-1):[...h],d=r(o);if(d.length<3)return;const l=s.map(r).filter(h=>h.length>=3),u=[...d,...l.flat()],x=As.triangulateShape(d.map(([h,p])=>new Me(h,p)),l.map(h=>h.map(([p,g])=>new Me(p,g)))),[w,i]=wi(d),c=Math.floor(w/e)*e,f=Math.floor(i/e)*e;for(const[h,p,g]of x){const b=[u[h],u[p],u[g]],v=Math.min(b[0][0],b[1][0],b[2][0]),y=Math.max(b[0][0],b[1][0],b[2][0]),z=Math.min(b[0][1],b[1][1],b[2][1]),k=Math.max(b[0][1],b[1][1],b[2][1]),m=Math.floor((v-c)/e),M=Math.floor((y-c)/e),S=Math.floor((z-f)/e),P=Math.floor((k-f)/e);for(let A=m;A<=M;A++){const E=c+A*e,_=E+e;let G=O1(b,0,E,!0);if(G=O1(G,0,_,!1),!(G.length<3))for(let T=S;T<=P;T++){const D=f+T*e,W=D+e;let q=O1(G,1,D,!0);if(q=O1(q,1,W,!1),q.length<3)continue;const j=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],R=a(q[0][0],q[0][1]);for(let C=1;C+1<q.length;C++){const V=q[C],O=q[C+1],N=[V[0],n(V[0],V[1]),V[1]],$=[O[0],n(O[0],O[1]),O[1]];Qc(t,j,N,$,R,a(V[0],V[1]),a(O[0],O[1]))}}}}}function lo(t,o,e,n,s,a,r,d,l,u){const x=Math.max(1,Math.ceil(Math.abs(n-e)/r)),w=Math.max(1,Math.ceil(Math.abs(a-s)/d));for(let i=0;i<x;i++){const c=dt(e,n,i/x),f=dt(e,n,(i+1)/x);for(let h=0;h<w;h++){const p=dt(s,a,h/w),g=dt(s,a,(h+1)/w),[b,v]=ct(o,c,p),[y,z]=ct(o,c,g),[k,m]=ct(o,f,g),[M,S]=ct(o,f,p),P=[b,l(b,v),v],A=[y,l(y,z),z],E=[k,l(k,m),m],_=[M,l(M,S),S],G=u?u(c,p,b,v):[c,p],T=u?u(c,g,y,z):[c,g],D=u?u(f,g,k,m):[f,g],W=u?u(f,p,M,S):[f,p];Ir(t,P,A,E,_,G,T,D,W)}}}function z1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let a=0;for(let r=0;r<s;r++){const d=t[r],l=t[(r+1)%t.length],u=Math.hypot(l[0]-d[0],l[1]-d[1]);if(u<1e-5)continue;const x=Math.max(1,Math.ceil(u/o));for(let w=0;w<x;w++){const i=w/x;n.push({p:[dt(d[0],l[0],i),dt(d[1],l[1],i)],s:a+u*i})}a+=u}return!e&&t.length>0&&n.push({p:t[t.length-1],s:a}),n}function Br(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const a=t[o?(s-1+e)%e:Math.max(0,s-1)],r=t[s],d=t[o?(s+1)%e:Math.min(e-1,s+1)];let l=r[0]-a[0],u=r[1]-a[1];const x=Math.hypot(l,u);x>1e-6&&(l/=x,u/=x);let w=d[0]-r[0],i=d[1]-r[1];const c=Math.hypot(w,i);c>1e-6&&(w/=c,i/=c);let f=x>1e-6&&c>1e-6?l+w:c>1e-6?w:l,h=x>1e-6&&c>1e-6?u+i:c>1e-6?i:u;const p=Math.hypot(f,h)||1;f/=p,h/=p;const g=-h,b=f;let v=1;if(x>1e-6&&c>1e-6){const y=-u,z=l,k=g*y+b*z;v=k>.35?Oe(1/k,1,1.4):1.4}n.push({nx:g,nz:b,scale:v})}return n}function v2(t,o,e,n,s,a,r,d=0,l){const u=z1(o,s,!1);if(u.length<2)return;const x=Br(u.map(c=>c.p),!1),w=[];for(let c=0;c<=a;c++)w.push(dt(-e,n,c/a));const i=u.map((c,f)=>{const h=x[f];return w.map(p=>{const g=c.p[0]+h.nx*p*h.scale,b=c.p[1]+h.nz*p*h.scale;return[g,r(g,b),b]})});for(let c=0;c+1<i.length;c++){const f=u[c].s,h=u[c+1].s;for(let p=0;p<a;p++){const g=w[p],b=w[p+1];Ir(t,i[c][p],i[c][p+1],i[c+1][p+1],i[c+1][p],[f,g],[f,b],[h,b],[h,g])}if(d>0){const p=l??t,g=i[c][0],b=i[c+1][0],v=x[c],y=[-v.nx,0,-v.nz];Os(p,[g[0],g[1]-d,g[2]],[b[0],b[1]-d,b[2]],b,g,[f,0],[h,0],[h,d],[f,d],y);const z=i[c][a],k=i[c+1][a],m=[v.nx,0,v.nz];Os(p,[z[0],z[1]-d,z[2]],[k[0],k[1]-d,k[2]],k,z,[f,0],[h,0],[h,d],[f,d],m)}}}function Rl(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:a,base:r,top:d})=>{const l=Math.max(d,r+.04);return[[s[0],r,s[1]],[s[0],l,s[1]],[a[0],l,a[1]],[a[0],r,a[1]]]});for(let s=0;s<e;s++){const a=n[s],r=n[(s+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(a[d],a[l],r[l],r[d])}}}function Jo(t,o,e,n,s,a,r,d=.85){const l=z1(o,d,r);if(l.length<(r?3:2))return;const u=l.map(c=>c.p),x=Br(u,r),w=e*.5,i=u.map((c,f)=>{const h=x[f],p=h.nx*w*h.scale,g=h.nz*w*h.scale,b=[c[0]-p,c[1]-g],v=[c[0]+p,c[1]+g],y=a(b[0],b[1]),z=a(v[0],v[1]),k=Math.min(y,z)-s,m=Math.max(Math.max(y,z)+n,k+.04);return{left:b,right:v,base:k,top:m}});r?Rl(t,i):ea(t,i)}function g2(t,o,e,n,s,a){for(let r=0;r<a;r++){const d=r/a*Math.PI*2,l=(r+1)/a*Math.PI*2,u=Math.cos(d),x=Math.sin(d),w=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<s.length;c++){const[f,h]=s[c],[p,g]=s[c+1];if(Math.hypot(p-f,g-h)<1e-5)continue;const b=[o+f*u,e+h,n+f*x],v=[o+p*u,e+g,n+p*x],y=[o+p*w,e+g,n+p*i],z=[o+f*w,e+h,n+f*i];if(f<1e-5&&p>1e-5){const k=Wa(b,y,v),m=t.vertex(b,k,0,h),M=t.vertex(y,k,l*p,g),S=t.vertex(v,k,d*p,g);t.tri(m,M,S)}else if(p<1e-5&&f>1e-5){const k=Wa(b,v,z),m=t.vertex(b,k,d*f,h),M=t.vertex(v,k,0,g),S=t.vertex(z,k,l*f,h);t.tri(m,M,S)}else t.quadUV(b,v,y,z,[d*f,h],[d*p,g],[l*p,g],[l*f,h])}}}function w2(t,o,e,n,s,a){const r=[0,1,0],d=t.vertex([o,e,n],r,o,n),l=t.vertexCount;for(let u=0;u<a;u++){const x=u/a*Math.PI*2,w=o+Math.cos(x)*s,i=n+Math.sin(x)*s;t.vertex([w,e,i],r,w,i)}for(let u=0;u<a;u++){const x=(u+1)%a;t.tri(d,l+x,l+u)}}function mo(t){const o=$2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function yc(t,o){const e=Mo(t)<0,n=Br(t,!0),s=e?-1:1;return t.map((a,r)=>[a[0]+n[r].nx*o*s*n[r].scale,a[1]+n[r].nz*o*s*n[r].scale])}function wn(t,o,e,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const r=Mo(a)<0,d=z1(a,e,!0),l=d.length;for(let u=0;u<l;u++){const x=d[u].p,w=d[(u+1)%l].p,i=w[0]-x[0],c=w[1]-x[1],f=Math.hypot(i,c);if(f<1e-5)continue;const h=r?1:-1,p=[-c/f*h,0,i/f*h],g=n(x[0],x[1]),b=n(w[0],w[1]),v=d[u].s,y=u+1<l?d[u+1].s:v+f;Os(t,[x[0],g-s,x[1]],[w[0],b-s,w[1]],[w[0],b,w[1]],[x[0],g,x[1]],[v,0],[y,0],[y,s],[v,s],p)}}function Yd(t,o,e){if(ye(t,o,e))return 0;let n=1/0;const s=e.length;for(let a=0;a<s;a++){const r=e[a],d=e[(a+1)%s];n=Math.min(n,Ps(t,o,r[0],r[1],d[0],d[1]))}return n}function Xd(t){const[o,e]=On(t,0),n=Is.cx,s=Is.cz;for(let a=0;a+1<ws.length;a++){const[r,d]=ws[a],[l,u]=ws[a+1],x=l-r,w=u-d,i=n*w-s*x;if(Math.abs(i)<1e-9)continue;const c=((r-o)*w-(d-e)*x)/i,f=((r-o)*s-(d-e)*n)/i;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function Zd(t,o,e){const n=Wl(),s=b1.every(([a,r])=>Number.isFinite(a)&&Number.isFinite(r))?b1:Nn.centreRowPalms.items.map(a=>a.at);{const a=o(n),r=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),u=o(t.base.lawn),x=v=>v<=134.58?-.95:v<=135.8?dt(-.95,-2.18,Rn(134.58,135.8,v)):v<=140.1?-2.18:dt(-2.18,-2.02,Rn(140.1,140.5,v)),w=v=>v<=134?.95:v<=135.8?dt(.95,2.02,Rn(134,135.8,v)):v<=140.1?2.02:dt(2.02,1.9,Rn(140.1,140.5,v)),i=v=>dt(0,.006,Rn(123,124.2,v)),c=(v,y,z=0)=>{const[k,m]=de(v,y);return[k,xt(k,m)+z,m]},f=[],h=(v,y,z)=>{const k=Math.max(1,Math.ceil((y-v)/z));for(let m=0;m<k;m++)f.push(dt(v,y,m/k))};h(123,134,.5),h(134,134.58,.3),h(134.58,135.8,.3),h(135.8,140.1,.45),h(140.1,140.5,.25),f.push(140.5);for(let v=0;v+1<f.length;v++){const y=f[v],z=f[v+1],k=x(y),m=w(y),M=x(z),S=w(z),P=i(y),A=i(z),E=[k,k*.5,0,m*.5,m],_=[M,M*.5,0,S*.5,S];for(let q=0;q<4;q++)os(a,c(y,E[q],P),c(y,E[q+1],P),c(z,_[q+1],A),c(z,_[q],A));const G=c(y,k,P),T=c(z,M,A),D=c(y,m,P),W=c(z,S,A);a.quad([T[0],T[1]-.45,T[2]],[G[0],G[1]-.45,G[2]],G,T),a.quad([D[0],D[1]-.45,D[2]],[W[0],W[1]-.45,W[2]],W,D)}{const y=i(140.5),z=c(140.5,x(140.5),y),k=c(140.5,w(140.5),y);a.quad([k[0],k[1]-.45,k[2]],[z[0],z[1]-.45,z[2]],z,k)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of p)for(let y=0;y<v.segs;y++){const z=dt(v.o0,v.o1,y/v.segs),k=dt(v.o0,v.o1,(y+1)/v.segs);Ge(r,[c(v.s0,z,.011),c(v.s0,k,.011),c(v.s1,k,.011),c(v.s1,z,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of g){const y=v.ls*.5,z=v.lo*.5;Ge(d,[c(v.s-y,v.o-z,.012),c(v.s-y,v.o+z,.012),c(v.s+y,v.o+z,.012),c(v.s+y,v.o-z,.012)],.03);const k=y-.035,m=z-.035,M=v.kind==="concrete"?l:d,S=v.kind==="concrete"?.015:.014;Ge(M,[c(v.s-k,v.o-m,S),c(v.s-k,v.o+m,S),c(v.s+k,v.o+m,S),c(v.s+k,v.o-m,S)],.025)}const b=(v,y,z,k,m,M)=>{for(let S=0;S<m;S++){const P=dt(v,y,S/m),A=dt(v,y,(S+1)/m);for(let E=0;E<M;E++){const _=dt(z,k,E/M),G=dt(z,k,(E+1)/M);os(u,c(P,_,.004),c(P,G,.004),c(A,G,.004),c(A,_,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),r=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),u=o(t.plaster);v2(a,ws,.95,.95,1,2,(b,v)=>xt(b,v)+.003,.45,u);for(const b of Fh.flights){if(b.id==="picasso-path-cervantes-steps")continue;const v=b.foot,y=b.toward,z=Z0(v,[y[0]-v[0],y[1]-v[1]]),k=0,m=b.risers,[M,S]=ct(z,k,0),[P,A]=ct(z,b.end,0),E=xt(M,S),_=xt(P,A),G=Math.max(.05,_-E),T=Math.min(E,_)-.25,D=-.95,W=b.across[1],q=(N,$,U)=>{const[H,B]=ct(z,N,$);return[H,U,B]};if(m[0]>k+.02){const N=E+.006;Ge(a,[q(k,D,N),q(k,W,N),q(m[0],W,N),q(m[0],D,N)],.032,N-.032),Ge(r,[q(k,D,N-.032),q(k,W,N-.032),q(m[0],W,N-.032),q(m[0],D,N-.032)],.1,T)}m.forEach((N,$)=>{const U=$+1<m.length?m[$+1]:b.end,[H,B]=ct(z,U,(D+W)*.5),lt=E+G*($+1)/m.length+.008,ht=$+1===m.length?_+.008:Math.max(lt,xt(H,B)+.008),At=ht-.032;Ge(r,[q(N,D,At),q(N,W,At),q(U,W,At),q(U,D,At)],.1,T);const Ft=Math.min(N+.085,U);Ge(d,[q(N,D,ht),q(N,W,ht),q(Ft,W,ht),q(Ft,D,ht)],.032,At),U>Ft+.005&&Ge(a,[q(Ft,D,ht),q(Ft,W,ht),q(U,W,ht),q(U,D,ht)],.032,At)});const j=W,R=.95,C=8,V=Math.max(.1,b.end-k),O=N=>{const $=Oe((N-k)/V,0,1),[U,H]=ct(z,N,(j+R)*.5),B=dt(E,_,$);return $<=.001||$>=.999?B+.006:Math.max(B,xt(U,H))+.008};for(let N=0;N<C;N++){const $=dt(k,b.end,N/C),U=dt(k,b.end,(N+1)/C),H=O($),B=O(U);Ge(a,[q($,j,H),q($,R,H),q(U,R,B),q(U,j,B)],.038),Ge(r,[q($,j,H-.038),q($,R,H-.038),q(U,R,B-.038),q(U,j,B-.038)],.1,T)}}const{offset:x,thickness:w,coping:i,below:c}=a1.wall,f=a1.lawnBelowPath;for(const[b,v]of a1.spans){const y=Math.max(2,Math.ceil((v-b)/1)),z=Array.from({length:y+1},(k,m)=>{const M=dt(b,v,m/y),S=Xd(M),P=On(M,S),A=On(M,x),E=On(M,x+w),_=On(M,Math.max(x+w+.3,S-.95)),G=xt(P[0],P[1])-f,T=xt(A[0],A[1]),D=Math.min(T,G)-c,W=Math.max(G,T+.08)+i;return{outer:A,inner:E,edge:_,lawnY:G,footY:D,wallTopY:W}});ea(u,z.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<z.length;k++){const m=z[k],M=z[k+1],S=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],P=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];os(l,[m.inner[0],m.lawnY,m.inner[1]],[S[0],m.lawnY,S[1]],[P[0],M.lawnY,P[1]],[M.inner[0],M.lawnY,M.inner[1]]),os(l,[S[0],m.lawnY,S[1]],[m.edge[0],m.lawnY,m.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[P[0],M.lawnY,P[1]])}for(const k of[z[0],z[z.length-1]]){const m=z1([k.inner,k.edge],1,!1).map(S=>S.p),M=Br(m,!1);ea(u,m.map((S,P)=>{const A=M[P].nx*.09,E=M[P].nz*.09,_=Math.min(xt(S[0],S[1]),k.lawnY)-c;return{left:[S[0]-A,S[1]-E],right:[S[0]+A,S[1]+E],base:_,top:Math.max(k.lawnY+i,_+.08)}}))}}const h=mo("picasso-west-lawn-strip");io(l,h,1.5,(b,v)=>xt(b,v)+.04),Jo(u,h,.12,.06,.45,xt,!0,1);const p=mo("picasso-west-brick-path"),g=o(t.base.terracotta);io(g,p,1.5,(b,v)=>xt(b,v)+.012),wn(g,p,1.5,(b,v)=>xt(b,v)+.012,.45);{const b=[p[1],p[2],p[3]],v=o(t.concrete),y=o(t.base.pot);Jo(v,b,.18,.018,.22,xt,!1,.8);const z=.09,k=.11,m=.094;for(let M=0;M+1<b.length;M++){const S=b[M],P=b[M+1],A=Math.hypot(P[0]-S[0],P[1]-S[1]);if(A<.05)continue;const E=Z0(S,[P[0]-S[0],P[1]-S[1]]),_=Math.max(1,Math.floor(A/k));for(let G=0;G<_;G++){const T=(G+.5)*(A/_)-m*.5,D=T+m,W=(q,j)=>{const[R,C]=ct(E,q,j);return[R,xt(R,C)+.03,C]};Ge(y,[W(T,-z),W(T,z),W(D,z),W(D,-z)],.06)}}}}{const a=o(t.asphalt),r=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),u=o(t.plaster),x=o(t.base.soil),w=o(t.base.lawn),i=o(t.base.terracotta);io(a,Ga,2,(A,E)=>xt(A,E)),wn(a,Ga,2,(A,E)=>xt(A,E),.45),io(a,Ta,2,(A,E)=>xt(A,E)-.002),wn(a,Ta,2,(A,E)=>xt(A,E)-.002,.45);const c=(A,E)=>xt(A,E)+.016,f=.11;for(const[A,E]of[[2,74],[79,97.5]]){lo(r,Is,A,E,2.95-f*.5,2.95+f*.5,1.2,.2,c);const _=Math.round((E-A)/2.5);for(let G=0;G<=_;G++){const T=G===_?E:A+G*2.5;lo(r,Is,T-f*.5,T+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[h,p]=Go.centreRow.points,g=Math.hypot(p[0]-h[0],p[1]-h[1]),b=Z0(h,[p[0]-h[0],p[1]-h[1]]),v=s.map(([A,E])=>z0(b,A,E)[0]),y=(A,E)=>v.some(_=>Math.abs(A-_)<E),z=Math.ceil(g/1);for(let A=0;A<z;A++){const E=dt(0,g,A/z),_=dt(0,g,(A+1)/z);y((E+_)*.5,.65)||lo(r,b,E,_,-.06,.06,1,.2,c)}const k=Math.floor(g/2.5);for(let A=0;A<=k;A++){const E=Math.min(g,A*2.5);y(E,.85)||(lo(r,b,E-f*.5,E+f*.5,-4.8,0,.2,1.2,c),lo(r,b,E-f*.5,E+f*.5,0,4.8,.2,1.2,c))}const[m,M]=Go.southRow.points,S=Z0(m,[M[0]-m[0],M[1]-m[1]]),P=[0,3.2,6.4,8.9,11.4,14];lo(r,S,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const A of P)lo(r,S,A-f*.5,A+f*.5,-2.5,2.2,.2,1.2,c);for(const[A,E]of[[0,3.2],[3.2,6.4]]){const _=(A+E)*.5,G=-.25,T=.68;lo(d,S,_-T,_+T,G-T,G+T,T,T,c);const D=(R,C)=>xt(R,C)+.02,W=.09;lo(r,S,_-T-W,_+T+W,G-T-W,G-T,T,.1,D),lo(r,S,_-T-W,_+T+W,G+T,G+T+W,T,.1,D),lo(r,S,_-T-W,_-T,G-T,G+T,.1,T,D),lo(r,S,_+T,_+T+W,G-T,G+T,.1,T,D);const q=(R,C)=>{const[V,O]=ct(S,_-R,G+C);return[V,D(V,O),O]},j=(R,C,V,O)=>{os(r,q(R,V),q(C,V),q(C,O),q(R,O))};{const N=q(-.1,.34);for(let $=0;$<8;$++){const U=$/8*Math.PI*2,H=($+1)/8*Math.PI*2,B=q(-.1+Math.cos(U)*.075,.34+Math.sin(U)*.075),lt=q(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075);Qc(r,N,B,lt,[N[0],N[2]],[B[0],B[2]],[lt[0],lt[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),os(r,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),j(.26,.4,-.34,-.265);{const N=115*Math.PI/180,$=348*Math.PI/180,U=12;for(let H=0;H<U;H++){const B=dt(N,$,H/U),lt=dt(N,$,(H+1)/U),ht=Math.cos(B),At=Math.sin(B),Ft=Math.cos(lt),Bt=Math.sin(lt);os(r,q(-.1+ht*.14,-.17+At*.14),q(-.1+ht*.22,-.17+At*.22),q(-.1+Ft*.22,-.17+Bt*.22),q(-.1+Ft*.14,-.17+Bt*.14))}}}{const T=V=>-.32*Math.sin(Oe((V-1.5)/7,0,1)*Math.PI),D=V=>{const[O,N]=ct(S,V,1.95),$=xt(O,N)+.008,U=2.38+T(V),H=Math.max(U+.92,3.28),[B,lt]=ct(S,V,U),[ht,At]=ct(S,V,H),Ft=Math.max(xt(B,lt)+.28,xt(ht,At)+.16);return{yFoot:$,yTop:Ft}},W=D(2.452),q=D(3.948),j=Math.min(W.yFoot,q.yFoot)-.14,R=(V,O,N,$)=>{const[U,H]=ct(S,V,O);return[U,dt($.yFoot,$.yTop,N),H]},C=4;for(let V=0;V<C;V++){const O=V/C,N=(V+1)/C,$=dt(1.95,3.25,O),U=dt(1.95,3.25,N);Ge(l,[R(2.452,$,O,W),R(2.452,U,N,W),R(3.948,U,N,q),R(3.948,$,O,q)],.14,j)}}{const[A,E]=Ke.binYard.front,_=Z0(A,[E[0]-A[0],E[1]-A[1]]);lo(r,_,5.2,7.3,-2.35,-2.25,1,.1,c),lo(r,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const E=tl,G=E-.24,[T,D]=wr,W=Array.from({length:36},(C,V)=>{const O=V/36*Math.PI*2,N=Math.cos(O),$=Math.sin(O),U=[T+N*E,D+$*E],H=[T+N*G,D+$*G],B=xt(U[0],U[1]),lt=xt(H[0],H[1]);return{left:U,right:H,base:Math.min(B,lt)-.12,top:Math.max(B,lt)+.18}});Rl(u,W);const q=3,j=(C,V)=>{const O=V/36*Math.PI*2,N=T+Math.cos(O)*C,$=D+Math.sin(O)*C;return[N,xt(N,$)+.14,$]},R=[T,xt(T,D)+.14,D];for(let C=0;C<36;C++){const V=(C+1)%36,O=(G+.02)/q,N=j(O,C),$=j(O,V);Qc(x,R,$,N,[T,D],[$[0],$[2]],[N[0],N[2]]);for(let U=1;U<q;U++){const H=(G+.02)*U/q,B=(G+.02)*(U+1)/q;os(x,j(H,C),j(B,C),j(B,V),j(H,V))}}}for(const[A,E]of s){const _={ox:A,oz:E,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},G=.44,T=[ct(_,-G,-G),ct(_,G,-G),ct(_,G,G),ct(_,-G,G)];Jo(u,T,.12,.16,.1,xt,!0,.5);const D=.4,W=xt(A,E)+.13,q=(j,R)=>{const[C,V]=ct(_,j,R);return[C,W,V]};Ge(x,[q(-D,-D),q(-D,D),q(D,D),q(D,-D)],.14)}{const A=mo("picasso-gatehouse-island"),E=mo("picasso-gatehouse-lawn");io(i,A,1.5,(G,T)=>xt(G,T)+.15),Jo(u,A,.18,.165,.12,xt,!0,.8),io(w,E,1.2,(G,T)=>xt(G,T)+.195),Jo(u,E,.14,.215,.08,xt,!0,.8);const _=mo("picasso-entry-planter");io(x,_,1,(G,T)=>xt(G,T)+.22),Jo(u,_,.18,.25,.12,xt,!0,.7)}}{const a=o(t.azulejo),r=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),u=o(t.gravel),x=o(t.base.coping),w=o(t.base.poolTile),[i,c]=Go.southRow.points,f=Z0(i,[c[0]-i[0],c[1]-i[1]]),h=[-f.cx,0,-f.cz],p=-1.2,g=2.45,b=3.95,v=13.4,y=T=>{const D=Oe((T-1.5)/7,0,1);return-.32*Math.sin(D*Math.PI)},z=T=>{const D=2.38+y(T),W=D+.44,q=Math.max(W+.48,3.28),[j,R]=ct(f,T,D),[C,V]=ct(f,T,W),[O,N]=ct(f,T,q),$=xt(j,R),U=Math.max($+.28,xt(O,N)+.16),H=($+U)*.5;return{c1:D,c2:W,c3:q,x1:j,z1:R,x2:C,z2:V,x3:O,z3:N,y0:$,y1:H,y2:U}},k=[[p,g,8],[b,v,20]];for(const[T,D,W]of k){for(let q=0;q<W;q++){const j=dt(T,D,q/W),R=dt(T,D,(q+1)/W),C=z(j),V=z(R);Os(a,[C.x1,C.y0-.02,C.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[C.x1,C.y1-.025,C.z1],[j,0],[R,0],[R,.154],[j,.154],h);const[O,N]=ct(f,j,C.c1-.02),[$,U]=ct(f,R,V.c1-.02);Ge(r,[[O,C.y1,N],[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[$,V.y1,U]],.032),Os(a,[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[C.x2,C.y2-.025,C.z2],[j,0],[R,0],[R,.154],[j,.154],h);const[H,B]=ct(f,j,C.c2-.02),[lt,ht]=ct(f,R,V.c2-.02);Ge(r,[[H,C.y2,B],[C.x3,C.y2,C.z3],[V.x3,V.y2,V.z3],[lt,V.y2,ht]],.035)}for(const[q,j]of[[T,T+.06],[D-.06,D]]){const R=z(q),C=z(j),V=Math.min(R.y0,C.y0)-.14,O=(N,$,U)=>{const[H,B]=ct(f,N,$);return[H,U,B]};Ge(d,[O(q,R.c1+.004,R.y1-.025),O(q,R.c2+.004,R.y1-.025),O(j,C.c2+.004,C.y1-.025),O(j,C.c1+.004,C.y1-.025)],.12,V),Ge(d,[O(q,R.c2+.004,R.y2-.025),O(q,R.c3,R.y2-.025),O(j,C.c3,C.y2-.025),O(j,C.c2+.004,C.y2-.025)],.14,V)}}const m=Do.parterre.corners,M=mo("picasso-formal-garden-courtyard"),[S]=z0(f,_n[0][0],_n[0][1]),[P]=z0(f,_n[1][0],_n[1][1]),A=[ct(f,S,3.25),ct(f,P,3.25),M[1],M[0],M[10],M[9],_n[3],_n[4]],E=(T,D)=>{const[W,q]=z0(f,T,D),j=xt(T,D);if(W>=p-.5&&W<=v+.5&&q<5.65){const R=z(Oe(W,p,v)),C=Math.max(.02,R.y2-xt(R.x3,R.z3));return j+dt(C,.02,Rn(3.25,5.65,q))}return j+.02};io(r,A,1.8,E),wn(r,A,1.8,E,.45),io(r,M,1.8,(T,D)=>xt(T,D)+.02,[m]),wn(r,M,1.8,(T,D)=>xt(T,D)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Jo(d,_,.2,.24,.12,xt,!0,.7),io(l,yc(_,.08),1,(T,D)=>xt(T,D)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Jo(d,G,.2,.24,.12,xt,!0,.7),io(l,yc(G,.08),1,(T,D)=>xt(T,D)+.18),Jo(d,m,Do.parterre.kerb.width,Do.parterre.kerb.height,.14,xt,!0,.9),io(u,yc(m,Do.parterre.kerb.width*.45),1.5,(T,D)=>xt(T,D)+.04);{const{centre:T,outerRadius:D,rimHeight:W,tierHeight:q}=Do.parterre.fountain,[j,R]=T,C=xt(j,R)+.04,V=D-.2,O=[[D+.04,-.1],[D,W-.06],[D+.05,W-.05],[D+.05,W],[V-.02,W],[V-.02,W-.06],[V,W-.06],[V,.08]];g2(x,j,C,R,O,32),w2(w,j,C+W-.08,R,V-.01,32),g2(x,j,C,R,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),w2(w,j,C+.92,R,.56,24)}}{const a=o(t.asphalt),r=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),u=o(t.base.ironBlack),x=o(t.castIronGrate),w=o(t.base.terracotta),i=[vr[0],...mr];v2(a,i,3.2,3.2,1.5,4,xt,.45),lo(a,Fo,0,24,-12,-3,2,2.25,(v,y)=>xt(v,y)-.005,(v,y,z,k)=>[z,k]);const c=mo("picasso-hotel-apron");io(a,c,2,(v,y)=>xt(v,y)-.004),wn(a,c,2,(v,y)=>xt(v,y)-.004,.45);const f=mo("picasso-beach-road-forecourt");io(a,f,2,(v,y)=>xt(v,y)-.004),wn(a,f,2,(v,y)=>xt(v,y)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],y=(z,k)=>{const[m]=w1(z,k),[M,S]=Re(Oe(m,24,68),7.2);return Math.min(xt(z,k),xt(M,S)+.08)-.007};io(a,v,1.5,y),wn(a,v,1.5,y,.55)}const h=mo("picasso-service-pavement");io(r,h,1.2,(v,y)=>xt(v,y)+.12),wn(r,h,1.2,(v,y)=>xt(v,y)+.12,.48);const p=[h[0],h[14],h[13],h[12]];Jo(l,p,.14,.125,.45,xt,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],y=[];for(let m=0;m+1<v.length;m++){const[M,S,P,A]=v[m],[E,_,G,T]=v[m+1],D=Math.max(2,Math.ceil((E-M)/1.4));for(let W=0;W<D;W++){const q=W/D,j=(W+1)/D,R=dt(M,E,q),C=dt(M,E,j),V=dt(S,_,q),O=dt(S,_,j),N=dt(P,G,q),$=dt(P,G,j),U=xt(...Re(R,V))+dt(A,T,q),H=xt(...Re(C,O))+dt(A,T,j),[B,lt]=Re(R,V),[ht,At]=Re(C,O),[Ft,Bt]=Re(R,N),[h0,Mt]=Re(C,$);m===0&&W===0&&y.push([B,lt]),y.push([ht,At]),Ge(r,[[Ft,U,Bt],[B,U,lt],[ht,H,At],[h0,H,Mt]],.52)}}Jo(l,y,.14,.09,.48,xt,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],k=[];for(let m=0;m+1<z.length;m++){const M=z[m],S=z[m+1],P=Math.hypot(S[0]-M[0],S[1]-M[1]);if(P<.05)continue;const A=Z0(M,[S[0]-M[0],S[1]-M[1]]),E=Math.max(2,Math.ceil(P/1.4));for(let _=0;_<E;_++){const G=dt(0,P,_/E),T=dt(0,P,(_+1)/E),[D,W]=ct(A,G,-.78),[q,j]=ct(A,T,-.78),[R,C]=ct(A,G,.3),[V,O]=ct(A,T,.3),N=xt(D,W)+.06,$=xt(q,j)+.06;_===0&&k.push([D,W]),k.push([q,j]),Ge(r,[[R,N,C],[D,N,W],[q,$,j],[V,$,O]],.52)}}Jo(l,k,.14,.07,.48,xt,!1,.8)}{const v=Ke.binStoreDetails.street.ramp,y=.13,z=y+v.width,k=4,m=(M,S,P)=>{const[A,E]=Re(M,S);return[A,xt(A,E)+P,E]};for(let M=0;M<k;M++){const S=dt(v.to,v.from,M/k),P=dt(v.to,v.from,(M+1)/k),A=dt(.01,v.rise,M/k),E=dt(.01,v.rise,(M+1)/k);Ge(r,[m(S,z,A),m(S,y,A),m(P,y,E),m(P,z,E)],.14)}Ge(r,[m(0,z,v.rise),m(0,y,v.rise),m(1.55,y,v.rise),m(1.55,z,v.rise)],.14)}const g=mo("picasso-beach-lane-concrete");io(r,g,1.6,(v,y)=>xt(v,y)-.008),wn(r,g,1.6,(v,y)=>xt(v,y)-.008,.45),lo(d,ya,0,ba,-1.7,1.7,1,.85,(v,y)=>xt(v,y)+.004,(v,y)=>[v,-y]);{const v=ba-.55,y=Math.ceil(v/1),z=(k,m,M)=>{const[S,P]=yn(k,m);return[S,xt(S,P)+M,P]};for(let k=0;k<y;k++){const m=dt(0,v,k/y),M=dt(0,v,(k+1)/y);Ge(r,[z(m,-1.65,.12),z(m,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}Jo(l,[yn(0,-1.65),yn(v,-1.65)],.14,.125,.45,xt,!1,1)}const b=(v,y,z,k)=>{const m=z*.5,M=k*.5,S=y-m,P=y+m,A=v-M,E=v+M,_=($,U)=>xt(...yn($,U)),[G,T,D,W]=[_(A,S),_(A,P),_(E,S),_(E,P)],q=($,U,H)=>{const[B,lt]=yn($,U),ht=(U-S)/(P-S);return[B,dt(dt(G,T,ht),dt(D,W,ht),($-A)/(E-A))+H,lt]},j=.035,R=Math.max(4,Math.round(z/.5));Ge(u,[q(A,P,.008),q(A,S,.008),q(E,S,.008),q(E,P,.008)],.045),Ge(u,[q(A,P,.015),q(A,S,.015),q(A+j,S,.015),q(A+j,P,.015)],.04),Ge(u,[q(E-j,P,.015),q(E-j,S,.015),q(E,S,.015),q(E,P,.015)],.04),Ge(u,[q(A,S+j,.015),q(A,S,.015),q(E,S,.015),q(E,S+j,.015)],.04),Ge(u,[q(A,P,.015),q(A,P-j,.015),q(E,P-j,.015),q(E,P,.015)],.04);const C=S+j,V=P-j,O=A+j,N=E-j;for(let $=0;$<R;$++){const U=dt(C,V,$/R),H=dt(C,V,($+1)/R),B=$/R*z,lt=($+1)/R*z;Ir(x,q(O,U,.016),q(O,H,.016),q(N,H,.016),q(N,U,.016),[B,0],[lt,0],[lt,.5],[B,.5])}};b(16,0,3.3,.38);{const[v,y]=Zn.mouth.grate.centre,[z,k]=z0(ya,v,y);b(z,-k,Zn.mouth.grate.length,Zn.mouth.grate.width)}lo(w,ya,34.95,ba,-5.5,6.5,.55,.85,(v,y)=>xt(v,y)-.02,(v,y,z,k)=>[z,k]),lo(w,ya,ba,40,-5.5,6.5,.85,.85,(v,y)=>xt(v,y)+.003,(v,y,z,k)=>[z,k]),wn(w,[yn(34.95,5.5),yn(34.95,-6.5),yn(40,-6.5),yn(40,5.5)],1.5,(v,y)=>xt(v,y)-.02,.45)}{const a=o(e),r=[vr[0],...mr],d=[de(123,0),de(140.5,0)],l=mo("picasso-service-pavement"),u=[Ga,Ta,_n,mo("picasso-formal-garden-courtyard"),l,mo("picasso-hotel-apron"),mo("picasso-beach-road-forecourt"),mo("picasso-beach-lane-concrete"),mo("picasso-west-lawn-strip"),mo("picasso-west-brick-path")],x=(y,z)=>{let k=Math.min(Math.max(0,Xo(y,z,r)-3.2),Math.max(0,Xo(y,z,ws)-1),Math.max(0,Xo(y,z,x1)-3),Math.max(0,Xo(y,z,d)-2.2));if(k>0){for(const D of u)if(k=Math.min(k,Yd(y,z,D)),k===0)break}const m=Rn(-112,-118,y)*Rn(-32,-38,z),M=dt(.1,.12,m);let S=k<=4?.35:dt(.35,M,Rn(4,8,k)),P=xt(y,z);const[A,E]=w1(y,z),_=y>=-15&&y<=12&&z>=45&&z<=78,G=A>=20&&A<=78&&E>=-4&&E<=8;if((_||G)&&(S=Math.max(S,.45),G||E<=9.5)){const[D,W]=Re(Oe(A,20,74),7.5);P=Math.min(P,xt(D,W))}let T=P-S;return z>=100&&y>=10?T=Math.min(T,-2.65):z>=102.5&&y>=-60&&(T=Math.min(T,-2.05)),T},w=de(123,-6),i=de(123,3),c=Math.max(-75,de(123,0)[0]+18),f=[w,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,go.z0],[go.x1,go.z0],[go.x1,go.z1],[-84,go.z1],[-84,34],i];io(a,f,2,x,[l]);const h=(y,z,k)=>{const m=z1(y,z,!1),M=(S,P,A,E,_,G,T,D,W)=>{const q=Math.max(_,T),j=Math.max(G,D),R=Math.min(_,T)-.04,C=Math.min(G,D)-.04,O=_+G>=T+D?W:[-W[0],0,-W[2]];Os(a,[S[0],R,S[1]],[P[0],C,P[1]],[P[0],j,P[1]],[S[0],q,S[1]],[A,R],[E,C],[E,j],[A,q],O)};for(let S=0;S+1<m.length;S++){const P=m[S].p,A=m[S+1].p,E=m[S].s,_=m[S+1].s,G=A[0]-P[0],T=A[1]-P[1],D=Math.hypot(G,T);if(D<1e-5)continue;const W=[-T/D,0,G/D],q=x(P[0],P[1]),j=x(A[0],A[1]),R=k(P[0],P[1]),C=k(A[0],A[1]),V=q-R,O=j-C;if(V*O<-1e-6){const N=-V/(O-V),$=[dt(P[0],A[0],N),dt(P[1],A[1],N)],U=dt(E,_,N),H=dt(q,j,N);M(P,$,E,U,q,H,R,H,W),M($,A,U,_,H,j,H,C,W)}else M(P,A,E,_,q,j,R,C,W)}};h([[-145,-35],[-118,-35],w],1,()=>0),h([i,[-84,34],[-84,go.z1],[c,go.z1]],1,()=>0);const p=-.27-.014,g=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=g.map(y=>de(123,y)),v=y=>y<=-5?dt(0,p,Oe(y+6,0,1)):y>=2?dt(p,0,Oe(y-2,0,1)):p;for(let y=0;y+1<g.length;y++){const z=g[y],k=g[y+1],m=b[y],M=b[y+1],S=M[0]-m[0],P=M[1]-m[1],A=Math.hypot(S,P);if(A<1e-5)continue;const E=[-P/A,0,S/A],_=x(m[0],m[1]),G=x(M[0],M[1]),T=v(z),D=v(k),W=_-T,q=G-D,j=(R,C,V,O,N,$,U,H)=>{const B=Math.max(N,U),lt=Math.max($,H),ht=Math.min(N,U)-.04,At=Math.min($,H)-.04,Ft=N+$>=U+H?E:[-E[0],0,-E[2]];Os(a,[R[0],ht,R[1]],[C[0],At,C[1]],[C[0],lt,C[1]],[R[0],B,R[1]],[V,ht],[O,At],[O,lt],[V,B],Ft)};if(W*q<-1e-6){const R=-W/(q-W),C=[dt(m[0],M[0],R),dt(m[1],M[1],R)],V=dt(z,k,R),O=dt(_,G,R);j(m,C,z,V,_,O,T,O),j(C,M,V,k,O,G,O,D)}else j(m,M,z,k,_,G,T,D)}}{const a=o(t.sea),r=-120,d=220,l=106,u=330,x=-2.6,w=1.2,i=12,c=8;for(let f=0;f<i;f++){const h=dt(r,d,f/i),p=dt(r,d,(f+1)/i);for(let g=0;g<c;g++){const b=dt(l,u,g/c),v=dt(l,u,(g+1)/c),y=dt(x,w,g/c),z=dt(x,w,(g+1)/c);Ir(a,[h,y,b],[p,y,b],[p,z,v],[h,z,v],[h,b],[p,b],[p,v],[h,v])}}}}const Ye=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function Kd(t){if(typeof document>"u")return T0({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const r=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(r,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new P1(o);s.anisotropy=4,s.needsUpdate=!0;const a=T0({key:`x3-sign-${t}`,uniforms:{uSign:{value:s}},surface:Ye+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${t}`,a}function Jd(t){const o=new Map,e=P=>{let A=o.get(P);return A||(A=Kd(P),o.set(P,A)),A},n=T0({key:"x3-asphalt",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 185.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.225, 0.226, 0.228);
  vec3 bleached = vec3(0.395, 0.382, 0.358);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.80 + 0.36 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.36, 0.22, 0.10), leafSpot * 0.36);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.91 - 0.05 * wear;
  s.height = 0.0016 * grit + 0.0007 * med;
  return s;
}`}),s=T0({key:"x3-stripe",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.86, 0.84, 0.79);
  vec3 under = vec3(0.30, 0.30, 0.29);
  s.albedo = mix(under, paint, smoothstep(0.16, 0.46, wear)) * (0.86 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.rough = 0.84;
  s.height = 0.0012 * grit;
  return s;
}`}),a=T0({key:"x3-blue-paint",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),r=T0({key:"x3-concrete",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.46, 0.43, 0.38), vec3(0.60, 0.57, 0.51), stain);
  slab *= 0.85 + 0.22 * grit;
  s.albedo = mix(slab, vec3(0.24, 0.22, 0.20), joint * 0.58);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.0016 + 0.0009 * grit;
  return s;
}`}),d=T0({key:"x3-lane-concrete",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.50, 0.47, 0.41), vec3(0.62, 0.58, 0.51), stain);
  vec3 darkC = mix(vec3(0.27, 0.26, 0.24), vec3(0.36, 0.35, 0.32), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.86 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = 0.0014 * grit;
  return s;
}`}),l=T0({key:"x3-azulejo",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.90, 0.88, 0.84);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.26;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),u=T0({key:"x3-gravel",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.48, 0.43, 0.35), vec3(0.64, 0.58, 0.49), patchN) * (0.78 + 0.36 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.94;
  s.height = 0.0028 * p1 + 0.0014 * p2;
  return s;
}`}),x=T0({key:"x3-bin-dado",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.4);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.92, 0.90, 0.86) * (0.95 + 0.07 * grain);
  vec3 low = vec3(0.44, 0.45, 0.46) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0006 * grain;
  return s;
}`}),w=T0({key:"x3-plaster",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`}),i=T0({key:"x3-sandstone",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.50, 0.38, 0.22), vec3(0.70, 0.56, 0.34), id) * (0.85 + 0.24 * grain);
  s.albedo = mix(rock, vec3(0.38, 0.35, 0.30), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.0036 + 0.0014 * grain;
  return s;
}`}),c=T0({key:"x3-red-stripe",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float whiteBand = smoothstep(0.32, 0.35, v) * (1.0 - smoothstep(0.68, 0.71, v));
  // On horizontal barrier booms (uv.x spans > 1.5 m, uv.y narrow), alternate red/white along length.
  float boomBand = step(0.45, fract(uv.x * 1.15));
  float isBoom = step(1.2, uv.x);
  float whiteMix = mix(whiteBand, boomBand, isBoom);
  s.albedo = mix(vec3(0.78, 0.10, 0.07), vec3(0.92, 0.91, 0.88), whiteMix);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),f=T0({key:"x3-blue-bollard",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float b1 = smoothstep(0.36, 0.38, v) * (1.0 - smoothstep(0.50, 0.52, v));
  float b2 = smoothstep(0.64, 0.66, v) * (1.0 - smoothstep(0.78, 0.80, v));
  float whiteBand = clamp(b1 + b2, 0.0, 1.0);
  s.albedo = mix(vec3(0.05, 0.34, 0.72), vec3(0.90, 0.91, 0.92), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.30;
  return s;
}`}),h=T0({key:"x3-car-paint",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.84, 0.83, 0.80)
         : k < 0.48 ? vec3(0.56, 0.58, 0.61)
         : k < 0.68 ? vec3(0.11, 0.12, 0.14)
         : k < 0.84 ? vec3(0.42, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.metal = 0.30;
  s.rough = 0.22;
  s.clear = 0.86;
  s.ccRough = 0.06;
  return s;
}`}),p=T0({key:"x3-car-glass",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),g=T0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=T0({key:"x3-yellow-bin",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=T0({key:"x3-green-igloo",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),y=T0({key:"x3-grey-bin",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=T0({key:"x3-maroon-metal",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),k=T0({key:"x3-foliage",params:{side:uo},translucency:!0,surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.42, 0.30, 0.08), vec3(0.66, 0.48, 0.12), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.68, 0.06, 0.28), vec3(0.88, 0.14, 0.40), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.045, 0.125, 0.030), vec3(0.20, 0.36, 0.062), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`}),m=T0({key:"x3-sea",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float ripple = vnoise2(wp.xz * 1.8) * 0.6 + vnoise2(wp.xz * 6.5) * 0.4;
  float farFade = smoothstep(115.0, 310.0, wp.z);
  vec3 deepBlue = vec3(0.08, 0.26, 0.48);
  vec3 horizonBlue = vec3(0.44, 0.64, 0.84);
  vec3 goldSea = vec3(0.46, 0.38, 0.34);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 baseCol = mix(mix(deepBlue, horizonBlue, farFade), goldSea, warm * 0.62);
  s.albedo = baseCol * (0.92 + 0.14 * ripple);
  s.emissive = baseCol * mix(0.28, 0.18, warm);
  s.rough = 0.22;
  s.clear = 0.75;
  s.ccRough = 0.12;
  s.height = 0.004 * ripple;
  return s;
}`}),M=T0({key:"x3-breeze-block",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(4.2, 4.2));
  vec2 d = abs(cell - 0.5);
  float hole = step(max(d.x, d.y), 0.30);
  float rib = 1.0 - hole;
  vec3 white = vec3(0.90, 0.88, 0.83);
  vec3 shade = vec3(0.16, 0.16, 0.17);
  s.albedo = mix(shade, white, rib);
  s.emissive = x3Bounce(s.albedo, wn, 0.85 * rib);
  s.rough = mix(0.95, 0.86, rib);
  s.height = rib * 0.012;
  return s;
}`}),S=T0({key:"x3-cast-grate",surface:Ye+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 4.0);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.40, 0.38, 0.35) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = 0.05; // weathered iron: a metal with nothing to reflect renders black
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:r,laneConcrete:d,azulejo:l,gravel:u,binDado:x,plaster:w,sandstone:i,redStripe:c,blueBollard:f,carPaint:h,carGlass:p,tyre:g,yellowBin:b,greenIgloo:v,greyBin:y,maroonMetal:z,leaf:k,sea:m,breezeBlock:M,castIronGrate:S,sign:e}}const bt=(t,o,e)=>new tt(t,o,e);function Qd(t,o,e){let n=e[0],s=1/0;for(let a=0;a+1<e.length;a++){const[r,d]=e[a],[l,u]=e[a+1],x=l-r,w=u-d,i=x*x+w*w,c=i>1e-9?Math.max(0,Math.min(1,((t-r)*x+(o-d)*w)/i)):0,f=r+x*c,h=d+w*c,p=(t-f)*(t-f)+(o-h)*(o-h);p<s&&(s=p,n=[f,h])}return n}function Mc(t,o){const[e,n]=Qd(t,o,ws);return xt(e,n)-.03}function Ae(t,o,e,n,s,a,r,d,l,u,x){const w=-s,i=n,c=(f,h,p)=>[o+n*f+w*p,h,e+s*f+i*p];t.quad(c(a,u,l),c(r,u,l),c(r,x,l),c(a,x,l)),t.quad(c(r,u,d),c(a,u,d),c(a,x,d),c(r,x,d)),t.quad(c(r,u,l),c(r,u,d),c(r,x,d),c(r,x,l)),t.quad(c(a,u,d),c(a,u,l),c(a,x,l),c(a,x,d)),t.quad(c(a,x,l),c(r,x,l),c(r,x,d),c(a,x,d)),t.quad(c(a,u,d),c(r,u,d),c(r,u,l),c(a,u,l))}function Wo(t,o,e){const[n,s,a,r]=o,[d,l,u,x]=e;t.quad(r,a,u,x),t.quad(s,n,d,l),t.quad(a,s,l,u),t.quad(n,r,x,d),t.quad(x,u,l,d),t.quad(n,s,a,r)}function Or(t,o,e,n,s,a,r,d){const l=new tt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),u=o.clone().add(new tt(Math.cos(e)*n,a-r,Math.sin(e)*n)),x=o.clone().lerp(u,.48);x.y+=r*.28,t.seed=d,t.quad(we(o),we(x.clone().add(l)),we(u),we(x.sub(l)))}function De(t,o,e,n,s,a,r,d){const l=e.clone().normalize(),u=Math.abs(l.y)>.92?bt(1,0,0):bt(0,1,0),x=l.clone().cross(u).normalize(),w=x.clone().cross(l).normalize(),i=Math.cos(a),c=Math.sin(a),f=x.clone().multiplyScalar(i).addScaledVector(w,c).multiplyScalar(s*.5),h=w.clone().multiplyScalar(i).addScaledVector(x,-c),p=o.clone().addScaledVector(l,n),g=o.clone().addScaledVector(l,n*.48).addScaledVector(h,r);t.seed=d,t.quad(we(o),we(g.clone().add(f)),we(p),we(g.clone().sub(f)))}function _r(t,o,e,n,s,a,r,d,l,u,x){const w=n.clone().addScaledVector(s,a);$t(t,n,w,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),f=n.clone().lerp(w,c),h=i*2.39996+e()*.55,p=r*I(e,.78,1.22),g=d*I(e,.8,1.2),b=p*I(e,.22,.65),v=p*I(e,.16,.44);Or(o,f,h,p,g,b,v,I(e,u,x))}}function Cn(t,o,e,n,s,a,r,d=18,l){const u=l??xt(s,a),x=n()*Math.PI*2,w=I(n,.18,.52),i=11;let c=bt(s,u-.18,a);for(let p=1;p<=i;p++){const g=p/i,b=Math.sin(g*Math.PI*.78)*w,v=bt(s+Math.cos(x)*b,u-.18+(r+.18)*g,a+Math.sin(x)*b),y=dt(.29,.145,(p-1)/i)*(p===1?1.12:1),z=dt(.29,.145,g)*(1+.05*(p%2*2-1));$t(t,c,v,y,z,7),c=v}const f=c.clone().add(bt(0,.34,0));$t(t,c.clone().add(bt(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const g=p/6*Math.PI*2+n()*.3,b=c.clone().add(bt(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),v=c.clone().add(bt(Math.cos(g)*.44,-.68-n()*.28,Math.sin(g)*.44));$t(t,b,v,.036,.012,4)}const h=c.clone().add(bt(0,.18,0));for(let p=0;p<d;p++){const g=p<5?0:p<12?1:2,b=p*2.39996+n()*.28,v=Math.cos(b),y=Math.sin(b),z=-y,k=v,m=(g===0?1.85:g===1?2.55:2.35)*I(n,.88,1.14),M=g===0?1.35:g===1?.72:.12,S=g===0?-.15:g===1?-.85:-1.55,P=5;let A=h.clone();for(let E=1;E<=P;E++){const _=E/P,G=Math.sin(_*Math.PI*.85)*M+_*_*S,T=h.clone().add(bt(v*m*_,G,y*m*_));$t(o,A,T,dt(.028,.008,(E-1)/P),dt(.028,.005,_),4);const D=E===1?1:2;for(let W=0;W<D;W++){const q=(W+.5)/D,j=(E-1+q)/P;if(j<.16)continue;const R=A.clone().lerp(T,q),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),V=(.36+.44*C)*I(n,.88,1.12),O=.055+.03*C,N=I(n,.55,.88);for(const $ of[-1,1]){const U=bt(z*$*.76+v*.48,.24-.55*j,k*$*.76+y*.48).normalize(),H=R.clone().addScaledVector(U,V*.52);H.y+=.05;const B=R.clone().addScaledVector(U,V);B.y-=V*.36;const lt=bt(v*O*.5,.02,y*O*.5);e.seed=N,e.quad(we(R),we(H.clone().add(lt)),we(B),we(H.clone().sub(lt)))}}A=T}}}function ca(t,o,e,n,s,a,r,d=0){const l=xt(s,a)+d,u=1.05*r,x=bt(s,l-.16-d,a),w=bt(s+I(n,-.06,.06),l+u,a+I(n,-.06,.06));$t(t,x,w,.19*r,.15*r,7);const i=13;for(let c=0;c<i;c++){const f=c*2.39996+n()*.25,h=c<4?.88:c<9?.52:.16,p=(.72+n()*.28)*r,g=Math.cos(f),b=Math.sin(f),v=w.clone().add(bt(g*p*Math.cos(h),Math.sin(h)*p,b*p*Math.cos(h)));$t(o,w,v,.022*r,.014*r,4);const y=(.62+n()*.16)*r;for(let z=-3;z<=3;z++){const k=f+z*.26,m=y*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*r,S=(.28+Math.abs(z)*.05)*r;Or(e,v,k,m,.095*r,M,S,I(n,.42,.78))}}}function tf(t,o,e,n,s,a,r=.16){const d=xt(n,s),l=d+r,u=bt(n,l+.68,s);$t(t,bt(n,d-.15,s),u,.19,.135,8);const x=bt(n,l+a,s);$t(o,u.clone().add(bt(0,-.06,0)),x,.115,.062,6);for(let w=0;w<18;w++){const i=w*2.39996+I(e,-.18,.18),c=w/18,f=bt(n+Math.cos(i)*.05,l+.56+c*.55,s+Math.sin(i)*.05),h=.28+I(e,.14,.62),p=n+Math.cos(i)*h,g=s+Math.sin(i)*h,b=bt(p,f.y+I(e,.16,.34),g),v=l+a*I(e,.62,.98),y=bt(p+Math.cos(i)*.05,v,g+Math.sin(i)*.05);if($t(o,f,b,.088,.072,6),$t(o,b,y,.074,.042,6),w%2===0){const z=b.clone().lerp(y,.38),k=z.x+Math.cos(i+.35)*.22,m=z.z+Math.sin(i+.35)*.22,M=bt(k,z.y+.16,m),S=bt(k,v-I(e,.12,.36),m);$t(o,z,M,.058,.048,6),$t(o,M,S,.05,.03,6)}}}function kc(t,o,e,n,s,a,r=0){const d=xt(n,s),l=bt(n,d+r+.42*a,s);$t(t,bt(n,d-.14,s),l,.085*a,.065*a,6);for(let u=0;u<20;u++){const x=u/20,w=u*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(x-.5)))*a,c=(.58*x-.06)*a,f=.07*a,h=l.clone().add(bt(0,(x-.5)*.14*a,0));Or(o,h,w,i,.075*a,c,f,I(e,.32,.65))}}function Ar(t,o,e,n,s,a=20,r=1,d=1){const l=s.length;if(l<2)return;const u=[];for(let i=0;i<l;i++){const c=s[Math.max(0,i-1)],f=s[Math.min(l-1,i+1)],h=f[0]-c[0],p=f[1]-c[1],g=Math.hypot(h,p)||1;u.push([p/g,-h/g])}const x=a+1,w=t.vertexCount;for(let i=0;i<l;i++){const[c,f]=s[i],[h,p]=u[i],g=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let b=0;b<=a;b++){const v=b/a*Math.PI*2,y=Math.cos(v),z=Math.sin(v),k=b/a*r;t.vertex([o+y*c,e+f,n+z*c],c<1e-5?[0,p>=0?1:-1,0]:[y*h,p,z*h],k,g)}}for(let i=0;i+1<l;i++)for(let c=0;c<a;c++){const f=w+i*x+c,h=w+i*x+c+1,p=w+(i+1)*x+c,g=w+(i+1)*x+c+1;t.tri(h,f,p),t.tri(h,p,g)}}function ia(t,o,e,n,s,a,r,d=10,l=6){const u=d+1,x=t.vertexCount;for(let w=0;w<=l;w++){const i=-Math.PI*.5+w/l*Math.PI,c=Math.cos(i),f=Math.sin(i);for(let h=0;h<=d;h++){const p=h/d*Math.PI*2,g=Math.cos(p),b=Math.sin(p),v=g*c,y=f,z=b*c;t.vertex([o+v*s,e+y*a,n+z*r],[v,y,z],h/d,w/l)}}for(let w=0;w<l;w++)for(let i=0;i<d;i++){const c=x+w*u+i,f=x+w*u+i+1,h=x+(w+1)*u+i,p=x+(w+1)*u+i+1;t.tri(f,c,h),t.tri(f,h,p)}}function ef(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const r=o?n.length:n.length-1;for(let d=0;d<r;d++){const l=n[d],u=n[(d+1)%n.length];a.push([l[0]*.75+u[0]*.25,l[1]*.75+u[1]*.25]),a.push([l[0]*.25+u[0]*.75,l[1]*.25+u[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function la(t,o,e,n,s,a,r,d=0,l=.12,u=.38,x=2,w=xt){const i=x>0?ef(n,r,x):[...n],c=i.length;if(c<(r?3:2))return;const h=s*.82*.5,p=a*.93,g=Math.min(.1,p*.2),b=Math.min(.075,h*.28),v=[];for(let m=0;m<c;m++){const M=i[r?(m-1+c)%c:Math.max(0,m-1)],S=i[m],P=i[r?(m+1)%c:Math.min(c-1,m+1)];let A=S[0]-M[0],E=S[1]-M[1];const _=Math.hypot(A,E);_>1e-6&&(A/=_,E/=_);let G=P[0]-S[0],T=P[1]-S[1];const D=Math.hypot(G,T);D>1e-6&&(G/=D,T/=D);let W=_>1e-6&&D>1e-6?A+G:D>1e-6?G:A,q=_>1e-6&&D>1e-6?E+T:D>1e-6?T:E;const j=Math.hypot(W,q)||1;W/=j,q/=j;const R=-q,C=W;let V=1;if(_>1e-6&&D>1e-6){const O=R*-E+C*A;V=O>.4?Math.min(1.35,1/O):1.35}v.push({rx:R,rz:C,scale:V})}const y=i.map(([m,M])=>w(m,M)),z=(m,M,S)=>[i[m][0]+v[m].rx*M*v[m].scale,S,i[m][1]+v[m].rz*M*v[m].scale],k=r?c:c-1;for(let m=0;m<k;m++){const M=(m+1)%c,S=y[m]-.14,P=y[M]-.14,A=y[m]+d+p,E=y[M]+d+p,_=A-g,G=E-g;t.quad(z(m,h,S),z(M,h,P),z(M,h*.96,G),z(m,h*.96,_)),t.quad(z(m,h*.96,_),z(M,h*.96,G),z(M,h-b,E),z(m,h-b,A)),t.quad(z(M,-h,P),z(m,-h,S),z(m,-h*.96,_),z(M,-h*.96,G)),t.quad(z(M,-h*.96,G),z(m,-h*.96,_),z(m,-(h-b),A),z(M,-(h-b),E)),t.quad(z(m,-(h-b),A),z(m,h-b,A),z(M,h-b,E),z(M,-(h-b),E)),t.quad(z(m,h,S),z(m,-h,S),z(M,-h,P),z(M,h,P))}if(!r){const m=y[0]-.14,M=y[0]+d+p;t.quad(z(0,-h,m),z(0,h,m),z(0,h-b,M),z(0,-(h-b),M));const S=c-1,P=y[S]-.14,A=y[S]+d+p;t.quad(z(S,h,P),z(S,-h,P),z(S,-(h-b),A),z(S,h-b,A))}for(let m=0;m<k;m++){const M=i[m],S=i[(m+1)%c],P=S[0]-M[0],A=S[1]-M[1],E=Math.hypot(P,A);if(E<.04)continue;const _=P/E,G=A/E,T=-G,D=_,W=Math.max(1,Math.round(E/.19));for(let q=0;q<W;q++){const j=(q+.5+I(e,-.22,.22))/W,R=M[0]+P*j,C=M[1]+A*j,V=w(R,C)+d,O=a>.9?4:3;for(const N of[-1,1])for(let $=0;$<O;$++){const U=($+.5+I(e,-.2,.2))/O,H=V+a*(.08+.84*U),B=N*h*($===O-1?.88:.98),lt=bt(R+T*B,H,C+D*B),ht=bt(T*N*I(e,.45,.95)+_*I(e,-.75,.75),I(e,-.22,.62),D*N*I(e,.45,.95)+G*I(e,-.75,.75));De(o,lt,ht,I(e,.12,.19),I(e,.08,.13),I(e,-1.1,1.1),.02,I(e,l,u))}for(const N of[-.6,0,.6]){const $=N*h+I(e,-.04,.04),U=bt(R+T*$,V+a*I(e,.88,.97),C+D*$),H=bt(T*I(e,-.65,.65)+_*I(e,-.75,.75),I(e,.28,.8),D*I(e,-.65,.65)+G*I(e,-.75,.75));De(o,U,H,I(e,.13,.2),I(e,.09,.14),I(e,-1.2,1.2),.022,I(e,l,u))}}}}function ha(t,o,e,n,s,a,r=0){const d=xt(n,s)+r,l=bt(n,d-.14,s),u=16;for(let x=0;x<u;x++){const w=x<6?0:x<12?1:2,i=x*2.39996+I(e,-.22,.22),c=(w===0?.22:w===1?.52:.76)*a*I(e,.82,1.18),f=(w===0?1.42:w===1?1.12:.78)*a*I(e,.86,1.14),h=Math.cos(i),p=Math.sin(i),g=bt(n+h*c,d+f,s+p*c);$t(t,l,g,.026*a,.015*a,5);const b=(w===0?.78:w===1?.88:.74)*a*I(e,.88,1.14),v=(.28+.08*(1-w*.2))*a*I(e,.88,1.14),y=bt(h*.82,w===0?.72:w===1?.42:.16,p*.82).normalize(),z=g.clone().addScaledVector(y,b*.54),k=bt(h*.94,w===0?.24:w===1?-.14:-.36,p*.94).normalize(),m=I(e,.44,.82);De(o,g,y,b*.62,v,I(e,-.35,.35),.045*a,m),De(o,z,k,b*.58,v*.86,I(e,-.45,.45),.035*a,m+.04)}}function H1(t,o,e,n,s,a,r,d,l=0,u=.14,x=.38,w=xt){const i=d?s.length:s.length-1,c=a*.76,f=r*.9;for(let h=0;h<i;h++){const p=s[h],g=s[(h+1)%s.length],b=g[0]-p[0],v=g[1]-p[1],y=Math.hypot(b,v);if(y<.05)continue;const z=b/y,m=-(v/y),M=z,S=Math.max(1,Math.ceil(y/1.2));for(let E=0;E<S;E++){const _=E/S,G=(E+1)/S,T=p[0]+b*_,D=p[1]+v*_,W=p[0]+b*G,q=p[1]+v*G,j=w(T,D),R=w(W,q),C=c*.5,V=[[T-m*C,j-.12,D-M*C],[W-m*C,R-.12,q-M*C],[W+m*C,R-.12,q+M*C],[T+m*C,j-.12,D+M*C]],O=[[T-m*C*.94,j+l+f,D-M*C*.94],[W-m*C*.94,R+l+f,q-M*C*.94],[W+m*C*.94,R+l+f,q+M*C*.94],[T+m*C*.94,j+l+f,D+M*C*.94]];Wo(t,V,O)}const A=Math.max(1,Math.round(y/.42));for(let E=0;E<A;E++){const _=(E+.5)/A,G=p[0]+b*_+(n()-.5)*.06,T=p[1]+v*_+(n()-.5)*.06,D=w(G,T),W=D+l,q=bt(G,D-.12,T),j=bt(G,W+r*I(n,.78,.88),T);$t(o,q,j,.018,.008,4),_r(o,e,n,j.clone(),bt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,u,x);for(const R of[-1,1]){const C=W+r*I(n,.36,.72),V=bt(G,C,T),O=bt(m*R,I(n,.08,.45),M*R).normalize();_r(o,e,n,V,O,a*.44,.21,.11,4,u,x)}}}}function x2(t,o,e,n,s,a,r,d,l=36,u=0,x=.14,w=.4){const c=r*.84*.5,f=d*.94,h=Math.min(.11,f*.18),p=Math.min(.085,c*.24),g=[],b=[],v=[];for(let _=0;_<l;_++){const G=_/l*Math.PI*2,T=Math.cos(G),D=Math.sin(G);g.push(T),b.push(D),v.push(xt(n+T*a,s+D*a))}const y=(_,G,T)=>[n+g[_]*G,T,s+b[_]*G],z=a+c,k=a+c*.98,m=a+c-p,M=Math.max(.2,a-c),S=Math.max(.2,a-c*.98),P=Math.max(.2,a-c+p);for(let _=0;_<l;_++){const G=(_+1)%l,T=v[_]-.12,D=v[G]-.12,W=v[_]+u+f,q=v[G]+u+f,j=W-h,R=q-h;t.quad(y(G,z,D),y(_,z,T),y(_,k,j),y(G,k,R)),t.quad(y(G,k,R),y(_,k,j),y(_,m,W),y(G,m,q)),t.quad(y(_,M,T),y(G,M,D),y(G,S,R),y(_,S,j)),t.quad(y(_,S,j),y(G,S,R),y(G,P,q),y(_,P,W)),t.quad(y(_,P,W),y(G,P,q),y(G,m,q),y(_,m,W)),t.quad(y(G,M,D),y(_,M,T),y(_,z,T),y(G,z,D))}const A=2*Math.PI*a,E=Math.max(l*2,Math.round(A/.21));for(let _=0;_<E;_++){const G=(_+I(e,-.25,.25))/E*Math.PI*2,T=Math.cos(G),D=Math.sin(G),W=-D,q=T,j=xt(n+T*a,s+D*a)+u;for(let R=0;R<3;R++){const C=(R+.5+I(e,-.18,.18))/3,V=j+d*(.14+.78*C),O=a+c*(R===2?.88:.96),N=bt(n+T*O,V,s+D*O);for(let $=0;$<2;$++){const U=I(e,-.85,.85),H=bt(T*I(e,.45,.95)+W*U,I(e,-.25,.65),D*I(e,.45,.95)+q*U);De(o,N,H,I(e,.16,.24),I(e,.11,.16),I(e,-1.1,1.1),I(e,.015,.035),I(e,x,w))}}for(let R=0;R<2;R++){const C=j+d*(.34+.42*R+I(e,-.06,.06)),V=Math.max(.2,a-c*.94),O=bt(n+T*V,C,s+D*V),N=I(e,-.75,.75),$=bt(-T*I(e,.45,.9)+W*N,I(e,-.15,.55),-D*I(e,.45,.9)+q*N);De(o,O,$,I(e,.16,.23),I(e,.11,.16),I(e,-1,1),.025,I(e,x,w))}for(const R of[-c*.62,0,c*.62]){const C=a+R+I(e,-.05,.05),V=bt(n+T*C,j+d*I(e,.88,.96),s+D*C),O=bt(T*I(e,-.65,.65)+W*I(e,-.75,.75),I(e,.28,.78),D*I(e,-.65,.65)+q*I(e,-.75,.75));De(o,V,O,I(e,.17,.25),I(e,.12,.17),I(e,-1.2,1.2),.025,I(e,x,w))}}}function Ln(t,o,e,n,s,a,r,d,l,u=.24,x=5,w){const i=w??xt(n,s),c=a*I(e,.34,.42),f=bt(n,i-.18,s),h=bt(n+I(e,-.14,.14),i+c*.55,s+I(e,-.14,.14)),p=bt(n+I(e,-.22,.22),i+c,s+I(e,-.22,.22));$t(t,f,h,u*1.15,u*.92,8),$t(t,h,p,u*.92,u*.74,8);for(let g=0;g<x;g++){const b=g/x*Math.PI*2+I(e,-.35,.35),v=r*I(e,.35,.56),y=(a-c)*I(e,.44,.65),z=p.clone().add(bt(Math.cos(b)*v,y,Math.sin(b)*v));$t(t,p,z,u*.52,u*.32,7);for(let k=0;k<3;k++){const m=b+(k-1)*.65+I(e,-.22,.22),M=r*I(e,.32,.55),S=(a-c)*I(e,.18,.46),P=z.clone().add(bt(Math.cos(m)*M,S,Math.sin(m)*M));$t(t,z,P,u*.28,u*.11,5);for(let A=0;A<4;A++){const E=m+(A-1.5)*.85+e()*.3,_=bt(Math.cos(E),I(e,-.15,.58),Math.sin(E)).normalize(),G=z.clone().lerp(P,.55+.45*(A/3));_r(t,o,e,G,_,I(e,.65,1.15),I(e,.42,.68),I(e,.24,.38),7,d,l)}}}}function of(t,o,e,n,s,a,r,d=.34){const l=xt(n,s),u=a*I(e,.33,.39),x=bt(n,l-.22,s),w=bt(n+I(e,-.12,.12),l+u*.54,s+I(e,-.12,.12)),i=bt(n+I(e,-.18,.18),l+u,s+I(e,-.18,.18));$t(t,x,w,d*1.18,d*.94,8),$t(t,w,i,d*.94,d*.78,8);const c=(p,g,b)=>{for(let v=0;v<b;v++){const y=v*2.39996+e()*.65,z=I(e,-.45,.72),k=g*I(e,.08,.68),m=Math.cos(z),M=bt(Math.cos(y)*m,Math.sin(z),Math.sin(y)*m),S=p.clone().addScaledVector(M,k),P=M.clone().add(bt(I(e,-.35,.35),I(e,-.25,.42),I(e,-.35,.35))),A=I(e,.45,.75),E=A*I(e,.68,.86);De(o,S,P,A,E,I(e,-1.25,1.25),A*I(e,.08,.18),I(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const g=p/f*Math.PI*2+I(e,-.24,.24),b=p%3===0,v=r*I(e,b?.3:.42,b?.5:.64),y=(a-u)*I(e,b?.48:.28,b?.68:.52),z=i.clone().add(bt(Math.cos(g)*v,y,Math.sin(g)*v));$t(t,i,z,d*.54,d*.32,7);for(let k=0;k<4;k++){const m=g+(k-1.5)*.54+I(e,-.18,.18),M=r*I(e,.32,.56),S=(a-u)*I(e,b?.16:.04,b?.44:.34),P=z.clone().add(bt(Math.cos(m)*M,S,Math.sin(m)*M));P.y=Math.max(l+4.35,P.y),$t(t,z,P,d*.28,d*.11,5);const A=z.clone().lerp(P,.58);c(A,.95,10);for(let E=0;E<3;E++){const _=m+(E-1)*.72+I(e,-.22,.22),G=I(e,.85,1.45),T=I(e,-.18,.78),D=z.clone().lerp(P,.7+.3*(E/2)),W=D.clone().add(bt(Math.cos(_)*G,T,Math.sin(_)*G));W.y=Math.max(l+4.15,W.y),$t(t,D,W,.036,.012,4),c(W,1.05,14)}}}const h=l+a*.76;for(let p=0;p<18;p++){const g=p*2.39996+e()*.4,b=r*I(e,.14,.72),v=h+(1-b/(r*.85)*.55)*a*.19+I(e,-.4,.45);c(bt(n+Math.cos(g)*b,v,s+Math.sin(g)*b),1.15,10)}}function wo(t,o,e,n,s=3,a=0,r=0){if(o.length<2)return;const d=[],l=[],u=o.length;for(let m=0;m+1<u;m++){const M=o[Math.max(0,m-1)],S=o[m],P=o[m+1],A=o[Math.min(u-1,m+2)],E=e[Math.max(0,m-1)],_=e[m],G=e[m+1],T=e[Math.min(u-1,m+2)],D=m===u-2?s+1:s;for(let W=0;W<D;W++){const q=W/s,j=q*q,R=j*q,C=(V,O,N,$)=>.5*(2*O+(-V+N)*q+(2*V-5*O+4*N-$)*j+(-V+3*O-3*N+$)*R);d.push(bt(C(M.x,S.x,P.x,A.x),C(M.y,S.y,P.y,A.y),C(M.z,S.z,P.z,A.z))),l.push(Math.max(.004,C(E,_,G,T)))}}const x=d.length,w=n+1,i=[];for(let m=0;m<x;m++){const M=d[Math.max(0,m-1)],S=d[Math.min(x-1,m+1)];i.push(S.clone().sub(M).normalize())}const c=[],f=[],h=i[0],p=Math.abs(h.y)>.92?bt(1,0,0):bt(0,1,0);let g=h.clone().cross(p).normalize();for(let m=0;m<x;m++){const M=i[m],S=g.clone().addScaledVector(M,-g.dot(M));g=S.lengthSq()>1e-8?S.normalize():M.clone().cross(Math.abs(M.y)>.9?bt(1,0,0):bt(0,1,0)).normalize();const P=M.clone().cross(g).normalize();c.push(g.clone()),f.push(P)}const b=[],v=[],y=[0];for(let m=1;m<x;m++)y.push(y[m-1]+d[m].distanceTo(d[m-1]));for(let m=0;m<x;m++){const M=m/Math.max(1,x-1),S=m===0?l[1]-l[0]:m===x-1?l[x-1]-l[x-2]:(l[m+1]-l[m-1])*.5,P=m===0?Math.max(1e-4,y[1]-y[0]):m===x-1?Math.max(1e-4,y[x-1]-y[x-2]):Math.max(1e-4,(y[m+1]-y[m-1])*.5),A=S/P,E=[],_=[];for(let G=0;G<=n;G++){const T=G/n*Math.PI*2,D=Math.cos(T),W=Math.sin(T),q=c[m].clone().multiplyScalar(D).addScaledVector(f[m],W),j=a>0?1+a*(.62*Math.sin(T*5+r+M*4.2)+.38*Math.cos(T*3-r*1.3+M*6.5)):1,R=l[m]*j,C=d[m].clone().addScaledVector(q,R),V=q.clone().addScaledVector(i[m],-A).normalize();E.push(we(C)),_.push(we(V))}b.push(E),v.push(_)}const z=t.vertexCount;for(let m=0;m<x;m++){const M=y[m];for(let S=0;S<=n;S++)t.vertex(b[m][S],v[m][S],S/n*(2*Math.PI*l[m]),M)}for(let m=0;m+1<x;m++)for(let M=0;M<n;M++){const S=z+m*w+M,P=z+m*w+M+1,A=z+(m+1)*w+M,E=z+(m+1)*w+M+1;t.tri(S,P,E),t.tri(S,E,A)}const k=(m,M)=>{const S=M?i[m]:i[m].clone().negate(),P=we(S),A=d[m].clone().addScaledVector(S,M?l[m]*.25:0),E=t.vertex(we(A),P,0,0),_=t.vertexCount;for(let G=0;G<n;G++)t.vertex(b[m][G],P,0,0);for(let G=0;G<n;G++){const T=(G+1)%n;M?t.tri(E,_+G,_+T):t.tri(E,_+T,_+G)}};k(0,!1),k(x-1,!0)}function $a(t,o,e,n,s,a,r){const d=n.clone().normalize(),l=e.clone(),u=e.clone().addScaledVector(d,.1),x=e.clone().addScaledVector(d,.23),w=e.clone().addScaledVector(d,.34),i=e.clone().addScaledVector(d,.41);wo(t,[l,u,x,w,i],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+I(o,-.28,.28),h=x.clone().add(bt(Math.cos(f)*a*.32,-.03,Math.sin(f)*a*.32)),p=h.clone().add(bt(Math.cos(f)*a*.56,I(o,.02,.09),Math.sin(f)*a*.56)),g=p.clone().add(bt(Math.cos(f)*a*.22,.05,Math.sin(f)*a*.22));wo(t,[h,p,g],[a*.46,a*.4,a*.14],10,2,.08,c)}for(let c=0;c<r;c++){const f=c/r*Math.PI*2+I(o,-.32,.32),h=a*I(o,.22,.68),p=w.clone().add(bt(Math.cos(f)*h,I(o,-.05,.04),Math.sin(f)*h)),g=I(o,.22,.42),b=I(o,.06,.18),v=p.clone().add(bt(Math.cos(f)*b*.68,g*.52,Math.sin(f)*b*.68)),y=v.clone().add(bt(Math.cos(f+I(o,-.3,.3))*b*.36,g*.48,Math.sin(f+I(o,-.3,.3))*b*.36)),z=I(o,.02,.03);if(wo(t,[p,v,y],[z,z*.58,.007],8,2),c%2===0){const k=f+(c%4===0?.65:-.65),m=I(o,.14,.24),M=v.clone().add(bt(Math.cos(k)*m*.55,m*.84,Math.sin(k)*m*.55));wo(t,[v,v.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function nf(t,o,e,n){const s=xt(e,n),a=(f,h,p)=>bt(e+f,s+h,n+p),r=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];wo(t,r,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const h=f/5*Math.PI*2+I(o,-.22,.22),p=a(Math.cos(h)*.26,-.18,Math.sin(h)*.26),g=a(Math.cos(h)*.18,.12,Math.sin(h)*.18),b=a(Math.cos(h)*.09,.48,Math.sin(h)*.09);wo(t,[p,g,b],[.105,.078,.032],10,2)}const l=r[r.length-1];wo(t,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const u=[l.clone().add(bt(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];wo(t,u,[.158,.136,.122,.114,.124],12,3,.05,.9),$a(t,o,u[4],bt(.06,1,-.05),.124,.182,8);const x=[u[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];wo(t,x,[.106,.092,.1],12,2,.06,2.1),$a(t,o,x[2],bt(.26,.95,.14),.1,.154,7);const w=[l.clone().add(bt(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];wo(t,w,[.152,.132,.118,.11,.12],12,3,.05,1.7),$a(t,o,w[4],bt(-.08,1,.06),.12,.176,8);const i=[l.clone().add(bt(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];wo(t,i,[.122,.102,.092,.1],12,3,.06,2.8),$a(t,o,i[3],bt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(bt(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];wo(t,c,[.132,.112,.1,.108],12,3,.05,3.6),$a(t,o,c[3],bt(-.04,.98,-.18),.108,.156,7)}function sf(t,o,e,n,s,a,r){const d=xt(s,a),l=[bt(s,d-.2,a),bt(s,d+r*.35,a),bt(s,d+r*.72,a),bt(s,d+r,a)];wo(t,l,[.3,.22,.12,.028],12,3);const u=19;for(let w=0;w<u;w++){const i=w/(u-1),c=d+dt(2.4,r-.18,i),f=dt(3.45,.38,Math.pow(i,.9)),h=w<7?8:w<14?7:6,p=w*.68;for(let g=0;g<6;g++){const b=p+g/6*Math.PI*2+I(n,-.18,.18),v=bt(s+Math.cos(b)*.14,c-.04,a+Math.sin(b)*.14),y=bt(Math.cos(b)*.85,.52,Math.sin(b)*.85);De(e,v,y,dt(.64,.28,i),dt(.24,.13,i),I(n,-.45,.45),.035,I(n,.08,.24))}for(let g=0;g<h;g++){const b=p+g/h*Math.PI*2+I(n,-.07,.07),v=Math.cos(b),y=Math.sin(b),z=-y,k=v,m=bt(s,c,a),M=bt(s+v*f*.56,c-f*.06,a+y*f*.56),S=bt(s+v*f,c+f*.19,a+y*f);$t(t,m,M,dt(.052,.02,i),dt(.032,.012,i),5),$t(o,m.clone().lerp(M,.18),M.clone().add(bt(0,.03,0)),dt(.14,.06,i),dt(.11,.045,i),6),$t(o,M.clone().add(bt(0,.03,0)),S.clone().add(bt(0,.04,0)),dt(.11,.045,i),dt(.042,.018,i),6);const P=Math.max(5,Math.round(f*4.2));for(let A=1;A<=P;A++){const E=A/P,_=E<.56?m.clone().lerp(M,E/.56):M.clone().lerp(S,(E-.56)/.44),G=dt(1,.58,E*.72)*dt(1,.48,i);for(const T of[-1,1]){const D=bt(v*.64+z*T*.74,I(n,.24,.58),y*.64+k*T*.74);De(e,_,D,I(n,.34,.48)*G,I(n,.14,.2)*G,I(n,-.55,.55),.03,I(n,.08,.3));const W=bt(v*.42+z*T*.46,I(n,.72,1.08),y*.42+k*T*.46);De(e,_.clone().add(bt(0,.03,0)),W,I(n,.24,.36)*G,I(n,.11,.16)*G,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let A=0;A<4;A++){const E=bt(v*.78+z*(A-1.5)*.36,I(n,.55,.98),y*.78+k*(A-1.5)*.36);De(e,S,E,dt(.38,.2,i),dt(.15,.09,i),I(n,-.45,.45),.025,I(n,.1,.32))}}}const x=bt(s,d+r-.22,a);$t(o,x,x.clone().add(bt(0,.65,0)),.075,.014,6);for(let w=0;w<10;w++){const i=w*2.39996+n()*.22,c=x.clone().add(bt(Math.cos(i)*.05,w*.06,Math.sin(i)*.05)),f=bt(Math.cos(i)*.32,1,Math.sin(i)*.32);De(e,c,f,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function af(t,o,e,n,s,a,r,d,l){const u=xt(n,s),x=I(e,-.07,.07),w=I(e,-.07,.07),i=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],h=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let m=0;m<f.length;m++){const M=f[m],S=m===0?u-.22:u+a*M,P=n+x*M,A=s+w*M,E=r*h[m],_=[];for(let G=0;G<c;G++){const T=G/c*Math.PI*2+i*.25,D=1+.08*Math.sin(T*2+i+M*3.1)+.05*Math.cos(T*3-i*1.4+M*4.5),W=E*D;_.push([P+Math.cos(T)*W,S,A+Math.sin(T)*W])}p.push(_)}for(let m=0;m+1<p.length;m++){const M=p[m],S=p[m+1];for(let P=0;P<c;P++){const A=(P+1)%c;t.quad(M[A],M[P],S[P],S[A])}}const g=[n+x*.97,u+a*.97,s+w*.97],b=p[p.length-1],v=[0,1,0],y=t.vertex(g,v,0,0);for(let m=0;m<c;m++){const M=(m+1)%c,S=t.vertex(b[M],v,0,0),P=t.vertex(b[m],v,0,0);t.tri(y,S,P)}const z=12;for(let m=0;m<z;m++){const M=.06+m/(z-1)*.88,S=u+a*M,P=n+x*M,A=s+w*M,E=M<.36?dt(.95,.98,M/.36):dt(.98,.22,Math.pow((M-.36)/.64,1.25)),_=r*E,G=8;for(let T=0;T<G;T++){const D=i+m*.48+T/G*Math.PI*2+I(e,-.18,.18),W=Math.cos(D),q=Math.sin(D),R=W*d+q*l>-.15?4:1,C=bt(P+W*_*.9,S,A+q*_*.9),V=-q,O=W;for(let N=0;N<R;N++){const $=C.clone().add(bt(V*I(e,-.16,.16)+W*I(e,-.04,.05),I(e,-.2,.22),O*I(e,-.16,.16)+q*I(e,-.04,.05))),U=bt(W*I(e,.36,.72)+V*I(e,-.34,.34),I(e,.65,1.08),q*I(e,.36,.72)+O*I(e,-.34,.34)),H=dt(.37,.23,M)*I(e,.84,1.18),B=H*I(e,.44,.58);De(o,$,U,H,B,I(e,-.75,.75),H*.09,I(e,.1,.46))}}}const k=bt(n+x*.94,u+a*.92,s+w*.94);for(let m=0;m<12;m++){const M=m*2.39996+e()*.35,S=r*I(e,.06,.24),P=k.clone().add(bt(Math.cos(M)*S,I(e,-.14,.16),Math.sin(M)*S)),A=bt(Math.cos(M)*I(e,.28,.55),I(e,.75,1.05),Math.sin(M)*I(e,.28,.55)),E=I(e,.23,.33);De(o,P,A,E,E*I(e,.46,.6),I(e,-.8,.8),E*.09,I(e,.12,.44))}}function b2(t,o,e,n,s,a=0){const r=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),u=xt(e,n)+a;$t(r,bt(e,u-.18-a,n),bt(e,u+.04,n),.075,.075,8),Ae(r,e,n,1,0,-.14,.14,-.14,.14,u-.02,u+.035);for(const f of[-.1,.1])for(const h of[-.1,.1])$t(d,bt(e+f,u+.03,n+h),bt(e+f,u+.055,n+h),.012,.012,6);const x=u+s-.56;$t(r,bt(e,u+.035,n),bt(e,u+.52,n),.095,.068,10),$t(r,bt(e,u+.52,n),bt(e,x,n),.056,.038,10),$t(r,bt(e,u+.49,n),bt(e,u+.55,n),.088,.078,10);const w=x+.09,i=w+.28,c=i+.19;$t(r,bt(e,x,n),bt(e,w,n),.065,.14,6),$t(l,bt(e,w,n),bt(e,i,n),.135,.195,6);for(let f=0;f<6;f++){const h=f/6*Math.PI*2;$t(r,bt(e+Math.cos(h)*.142,w,n+Math.sin(h)*.142),bt(e+Math.cos(h)*.202,i,n+Math.sin(h)*.202),.011,.011,4)}$t(r,bt(e,i,n),bt(e,c,n),.25,.025,6),$t(r,bt(e,c,n),bt(e,c+.08,n),.024,.008,6)}function y2(t,o,e,n,s=.87){const a=o(t.redStripe),r=o(t.base.ironBlack),d=xt(e,n);Ar(r,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;Ar(a,e,d,n,[[l,.01],[l,s*.34],[l,s*.69],[l,s-.042],[l*.94,s-.022],[l*.72,s-.007],[l*.36,s],[0,s+.004]],20,1,s)}function M2(t,o,e,n,s=0){const a=o(t.base.painted),r=o(t.base.lifeRing),d=o(t.redStripe),l=o(t.base.ironBlack),u=o(t.base.steel),x=n[0]-e[0],w=n[1]-e[1],i=Math.hypot(x,w)||1,c=x/i,f=w/i,h=xt(e[0],e[1]),p=xt(n[0],n[1]);Ae(l,e[0],e[1],c,f,-.21,.21,-.19,.19,h-.12,h+.08),Ae(a,e[0],e[1],c,f,-.19,.19,-.17,.17,h+.08,h+1.04),Ae(r,e[0],e[1],c,f,-.2,.2,-.18,.18,h+1.04,h+1.12),$t(u,bt(e[0]-f*.17,h+.95,e[1]+c*.17),bt(e[0]-f*.25,h+.95,e[1]+c*.25),.075,.068,12);const g=-f,b=c,v=.21,y=bt(e[0]+g*v+c*.05,h+.95,e[1]+b*v+f*.05),z=bt(n[0]+g*v-c*.02,p+.95,n[1]+b*v-f*.02),k=y.distanceTo(z),m=e[0]+g*v,M=h+.95,S=e[1]+b*v,P=s*Math.PI/180,A=Math.cos(P),E=Math.sin(P),_=s>0?0:(p-h)/Math.max(.1,k),G=(B,lt,ht)=>[m+c*(B*A-lt*E)+g*ht,M+B*E+lt*A+B*_,S+f*(B*A-lt*E)+b*ht],T=2,D=2+k+.04,W=G(-.04,-.045,-.024),q=G(k,-.045,-.024),j=G(k,-.045,.024),R=G(-.04,-.045,.024),C=G(-.04,.045,-.024),V=G(k,.045,-.024),O=G(k,.045,.024),N=G(-.04,.045,.024);d.quadUV(R,j,O,N,[T,0],[D,0],[D,.09],[T,.09]),d.quadUV(q,W,C,V,[D,0],[T,0],[T,.09],[D,.09]),d.quadUV(N,O,V,C,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(W,q,j,R,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(j,q,V,O,[D,0],[D+.05,0],[D+.05,.09],[D,.09]),d.quadUV(W,R,N,C,[T,0],[T+.05,0],[T+.05,.09],[T,.09]);const $=n[0]+g*v,U=n[1]+b*v,H=xt($,U);Ae(u,$,U,c,f,-.11,.11,-.11,.11,H-.1,H+.025),Ae(r,$,U,c,f,-.04,.04,-.04,.04,H+.025,H+.91),$t(r,bt($,H+.9,U),bt($+g*.075,H+1.03,U+b*.075),.018,.014,6),$t(r,bt($,H+.9,U),bt($-g*.075,H+1.03,U-b*.075),.018,.014,6),Ae(l,$,U,c,f,-.09,-.04,-.04,.04,H+.52,H+.64)}function rf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),a=o(t.tyre),r=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),u=o(t.base.lifeRing),x=e.length,w=e.width,i=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),h=-f,p=c,g=x*.31,b=xt(e.x-c*g,e.z-f*g),v=xt(e.x+c*g,e.z+f*g),y=Ut=>dt(b,v,Ut/(2*g)+.5),z=(Ut,Tt,w0)=>[e.x+c*Ut+h*w0,y(Ut)+Tt,e.z+f*Ut+p*w0],k=(Ut,Tt,w0,a0,Kt)=>[z(Ut,Kt,w0),z(Tt,Kt,w0),z(Tt,Kt,a0),z(Ut,Kt,a0)],m=(Ut,Tt,w0=!0)=>{const a0=Tt.length,Kt=Tt[0].length,n0=Array.from({length:a0},()=>Array.from({length:Kt},()=>[0,0,0])),Zt=(rt,it,zt)=>{const at=Tt[rt+1][it],yt=Tt[rt][it],Nt=Tt[rt+1][zt],Dt=yt[0]-at[0],Ot=yt[1]-at[1],Wt=yt[2]-at[2],Qt=Nt[0]-at[0],Ht=Nt[1]-at[1],x0=Nt[2]-at[2],e0=Ot*x0-Wt*Ht,Jt=Wt*Qt-Dt*x0,d0=Dt*Ht-Ot*Qt;for(const[_0,k0]of[[rt+1,it],[rt,it],[rt,zt],[rt+1,zt]])n0[_0][k0][0]+=e0,n0[_0][k0][1]+=Jt,n0[_0][k0][2]+=d0};for(let rt=0;rt+1<a0;rt++)for(let it=0;it+1<Kt;it++)Zt(rt,it,it+1);const Y=Ut.vertexCount;for(let rt=0;rt<a0;rt++)for(let it=0;it<Kt;it++){const zt=n0[rt][it],at=Math.hypot(zt[0],zt[1],zt[2])||1;Ut.vertex(Tt[rt][it],[zt[0]/at,zt[1]/at,zt[2]/at],rt/Math.max(1,a0-1),it/Math.max(1,Kt-1))}for(let rt=0;rt+1<a0;rt++)for(let it=0;it+1<Kt;it++){const zt=Y+(rt+1)*Kt+it,at=Y+rt*Kt+it,yt=Y+rt*Kt+(it+1),Nt=Y+(rt+1)*Kt+(it+1);Ut.tri(zt,at,yt),Ut.tri(zt,yt,Nt)}if(w0)for(let rt=0;rt+1<a0;rt++)Ut.quad(Tt[rt+1][Kt-1],Tt[rt][Kt-1],Tt[rt][0],Tt[rt+1][0]);const st=(rt,it)=>{let zt=0,at=0,yt=0;for(const Qt of rt)zt+=Qt[0],at+=Qt[1],yt+=Qt[2];const Nt=[zt/Kt,at/Kt,yt/Kt],Dt=it?[c,0,f]:[-c,0,-f],Ot=Ut.vertex(Nt,Dt,0,0),Wt=Ut.vertexCount;for(let Qt=0;Qt<Kt;Qt++){const Ht=it?a0-1:0,x0=n0[Ht][Qt],e0=Math.hypot(x0[0],x0[1],x0[2])||1;let Jt=Dt[0]*.65+x0[0]/e0*.35,d0=Dt[1]*.65+x0[1]/e0*.35,_0=Dt[2]*.65+x0[2]/e0*.35;const k0=Math.hypot(Jt,d0,_0)||1;Ut.vertex(rt[Qt],[Jt/k0,d0/k0,_0/k0],0,0)}for(let Qt=0;Qt<Kt;Qt++){const Ht=(Qt+1)%Kt;it?Ut.tri(Ot,Wt+Qt,Wt+Ht):Ut.tri(Ot,Wt+Ht,Wt+Qt)}};st(Tt[0],!1),st(Tt[a0-1],!0)},M=(Ut,Tt,w0,a0,Kt,n0,Zt,Y,st,rt,it,zt,at)=>[z(Ut,Tt,-w0),z(Ut,a0,-Kt),z(Ut,n0,-Zt),z(Ut,Y,-st),z(Ut,rt,-it),z(Ut,zt,-at),z(Ut,zt,at),z(Ut,rt,it),z(Ut,Y,st),z(Ut,n0,Zt),z(Ut,a0,Kt),z(Ut,Tt,w0)],S=i>1.53,P=i<=1.47,A=S?.325:.295,E=.2,_=w*.5,G=x*.5,T=S?.24:.2,D=S?.92:.83,W=S?.86:.76,q=S?.66:.57,j=S?.92:P?.86:.81;for(const Ut of[-1,1]){const Tt=Ut*g,w0=y(Tt)+A;for(const a0 of[-1,1]){const Kt=a0*(_-.018),n0=Kt-a0*E,Zt=bt(e.x+c*Tt+h*n0,w0,e.z+f*Tt+p*n0),Y=bt(e.x+c*Tt+h*Kt,w0,e.z+f*Tt+p*Kt);$t(a,Zt,Y,A,A,18);const st=Kt+a0*.016,rt=n0-a0*.035;$t(d,bt(e.x+c*Tt+h*rt,w0+.022,e.z+f*Tt+p*rt),bt(e.x+c*Tt+h*st,w0+.022,e.z+f*Tt+p*st),A*1.13,A*1.09,16);const it=bt(e.x+c*Tt+h*(Kt-a0*.006),w0,e.z+f*Tt+p*(Kt-a0*.006)),zt=bt(e.x+c*Tt+h*(Kt+a0*.015),w0,e.z+f*Tt+p*(Kt+a0*.015));$t(r,it,zt,A*.68,A*.6,16);const at=bt(e.x+c*Tt+h*(Kt+a0*.022),w0,e.z+f*Tt+p*(Kt+a0*.022));$t(d,zt,at,A*.22,A*.16,10)}}Wo(d,k(-G+.14,G-.14,-_+.16,_-.16,T-.04),k(-G+.1,G-.1,-_+.1,_-.1,T+.08)),n.seed=e.seed;const R=G*.43,C=P||S?-G+.28:-G*.64,V=dt(R,G-.22,.38),O=dt(R,G-.16,.74),N=[M(-G,T+.1,_*.64,T+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),M(-G+.13,T+.03,_*.82,T+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),M(C,T,_*.89,T+.06,_*.97,.56,_,D-.08,_*.98,D,_*.91,D+.03,_*.72),M(dt(C,R,.34),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.98,D,_*.91,D+.025,_*.74),M(dt(C,R,.72),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.97,D-.01,_*.9,D+.02,_*.72),M(R,T,_*.89,T+.06,_*.97,.54,_,W-.06,_*.96,W+.01,_*.88,W+.055,_*.62),M(V,T+.01,_*.88,T+.07,_*.96,.51,_*.98,dt(W,q,.3)-.05,_*.93,dt(W,q,.28),_*.84,dt(W,q,.24)+.048,_*.56),M(O,T+.02,_*.84,T+.08,_*.92,.47,_*.94,dt(W,q,.74)-.04,_*.88,dt(W,q,.74)+.01,_*.78,dt(W,q,.72)+.045,_*.5),M(G-.13,T+.04,_*.76,T+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),M(G,T+.09,_*.58,T+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];m(n,N,!0);const $=G*.06,U=S?-G+.34:P?-G+.42:-G*.44,H=dt(U,$,.52),B=S?-G+.14:P?-G+.16:-G*.64,lt=R-.01,ht=_*.88,At=_*.69,Ft=_*.5,Bt=i-.06,h0=(Ut,Tt,w0,a0,Kt,n0,Zt)=>[z(Ut,Tt,-Kt),z(Ut,w0,-n0),z(Ut,a0,-Zt),z(Ut,a0,Zt),z(Ut,w0,n0),z(Ut,Tt,Kt)],Mt=dt(D,Bt,.54),f0=dt(ht,At,.46)+.025;m(s,[h0(B,D-.02,D+.04,D+.08,ht*.82,ht*.78,ht*.7),h0(dt(B,U,.65),D-.02,dt(D,Bt,.48),dt(D,Bt,.82),ht*.94,f0*.94,At*.96),h0(U+.06,D-.02,Mt,Bt-.008,ht,f0,At),h0(H,D-.02,Mt+.01,Bt+.006,ht,f0+.01,At+.008),h0($-.04,D-.02,Mt,Bt-.01,ht*.98,f0*.98,At*.98),h0(dt($,lt,.58),D-.02,dt(D,Bt,.36),dt(D,Bt,.56),ht*.94,ht*.86,At*.95),h0(lt,D-.02,D+.03,D+.06,ht*.84,ht*.78,ht*.68)],!1);const g0=(Ut,Tt,w0,a0,Kt)=>[z(Ut,Tt-.018,-a0),z(Ut,Tt,-a0*.94),z(Ut,dt(Tt,w0,.68),-dt(a0,Kt,.55)),z(Ut,w0,-Kt),z(Ut,w0,Kt),z(Ut,dt(Tt,w0,.68),dt(a0,Kt,.55)),z(Ut,Tt,a0*.94),z(Ut,Tt-.018,a0)];m(n,[g0(U-.04,Bt-.018,i-.038,At*.98,Ft*.92),g0(U+.18,Bt+.002,i-.006,At+.014,Ft+.02),g0(H,Bt+.012,i+.008,At+.018,Ft+.025),g0($-.16,Bt+.004,i-.008,At+.012,Ft+.015),g0($+.04,Bt-.02,i-.044,At*.97,Ft*.9)],!0);for(const Ut of[-1,1]){const Tt=Ut*(ht*.85),w0=Ut*(At*.96),a0=Ut*(ht*.96),Kt=Ut*(At*.98);$t(n,bt(...z(lt,D-.01,Tt)),bt(...z($,Bt,w0)),.032,.026,8);const n0=dt(U,$,.5);$t(d,bt(...z(n0,D-.01,a0)),bt(...z(n0,Bt,Kt)),.03,.026,8),$t(n,bt(...z(B+.05,D-.01,a0)),bt(...z(U+.04,Bt,Kt)),.052,.042,8);const Zt=R-.16,Y=bt(...z(Zt,D+.01,Ut*(_*.91))),st=bt(...z(Zt-.03,D+.048,Ut*(_+.1)));$t(d,Y,st,.016,.014,6);const rt=Math.min(Ut*(_+.03),Ut*(_+.14)),it=Math.max(Ut*(_+.03),Ut*(_+.14)),zt=Math.min(Ut*(_+.045),Ut*(_+.125)),at=Math.max(Ut*(_+.045),Ut*(_+.125));Wo(n,k(Zt-.08,Zt+.02,rt,it,D+.018),k(Zt-.06,Zt+.01,zt,at,D+.095))}Wo(d,k(G-.09,G-.002,-.44,.44,T+.08),k(G-.1,G+.004,-.4,.4,T+.18)),Wo(d,k(G-.09,G+.005,-.33,.33,q-.155),k(G-.11,G-.008,-.3,.3,q-.055));for(const Ut of[-1,1]){const Tt=Ut*.33,w0=Ut*(_*.77),a0=Ut*(_*.95),Kt=Math.min(Tt,w0),n0=Math.max(Tt,w0),Zt=q-.135,Y=q-.048;Wo(d,k(G-.11,G+.002,Kt,n0,Zt-.014),k(G-.13,G-.012,Kt,n0,Y+.014));const st=Ut>0?[z(G+.008,Zt,Tt),z(G-.045,Zt+.01,w0)]:[z(G-.045,Zt+.01,w0),z(G+.008,Zt,Tt)],rt=Ut>0?[z(G-.012,Y,Tt),z(G-.07,Y+.015,w0)]:[z(G-.07,Y+.015,w0),z(G-.012,Y,Tt)];l.quad(st[1],st[0],rt[0],rt[1]);const it=z(G-.045,Zt+.01,w0),zt=z(G-.23,Zt+.042,a0),at=z(G-.07,Y+.015,w0),yt=z(G-.26,Y+.048,a0);Ut>0?l.quad(zt,it,at,yt):l.quad(it,zt,yt,at);const Nt=Ut*(_*.81),Dt=Ut*(_*.965),Ot=j-.21,Wt=j-.09,Qt=Math.min(Tt,Nt),Ht=Math.max(Tt,Nt);Wo(d,k(-G-.006,-G+.08,Qt,Ht,Ot-.012),k(-G+.006,-G+.095,Qt,Ht,Wt+.012));const x0=z(-G-.01,Ot,Tt),e0=z(-G+.042,Ot+.01,Nt),Jt=z(-G+.01,Wt,Tt),d0=z(-G+.064,Wt+.01,Nt);Ut>0?u.quad(x0,e0,d0,Jt):u.quad(e0,x0,Jt,d0);const _0=z(-G+.23,Ot+.025,Dt),k0=z(-G+.24,Wt+.025,Dt);Ut>0?u.quad(e0,_0,k0,d0):u.quad(_0,e0,d0,k0)}Wo(d,k(-G-.002,-G+.09,-_*.6,_*.6,T+.08),k(-G+.008,-G+.1,-_*.64,_*.64,T+.17)),Wo(l,k(G-.025,G+.01,-.23,.23,T+.16),k(G-.03,G+.008,-.23,.23,T+.255)),Wo(l,k(-G-.01,-G+.025,-.23,.23,T+.2),k(-G-.008,-G+.03,-.23,.23,T+.295))}function Y1(t,o,e,n,s,a,r,d,l,u,x){const w=e(t),i=e(o.base.ironBlack),c=e(o.tyre),f=-r,h=a,p=x??xt(n,s),g=d*.5,b=l*.5;for(const y of[-1,1])for(const z of[-1,1]){const k=n+a*y*(g-.16)+f*z*(b-.16),m=s+r*y*(g-.16)+h*z*(b-.16);$t(c,bt(k-a*.03,p+.1,m-r*.03),bt(k+a*.03,p+.1,m+r*.03),.1,.1,8)}const v=(y,z,k)=>[n+a*y+f*k,p+z,s+r*y+h*k];Wo(w,[v(-g+.07,.18,-b+.07),v(g-.07,.18,-b+.07),v(g-.07,.18,b-.07),v(-g+.07,.18,b-.07)],[v(-g+.02,u-.16,-b+.02),v(g-.02,u-.16,-b+.02),v(g-.02,u-.16,b-.02),v(-g+.02,u-.16,b-.02)]),Ae(w,n,s,a,r,-g-.02,g+.02,-b-.02,b+.02,p+u-.16,p+u-.08),Wo(w,[v(-g,u-.08,-b),v(g,u-.08,-b),v(g,u-.08,b),v(-g,u-.08,b)],[v(-g+.1,u,-b+.08),v(g-.1,u,-b+.08),v(g-.1,u,b-.08),v(-g+.1,u,b-.08)]);for(const y of[-1,1])$t(i,bt(n+a*y*(g-.02),p+u*.56,s+r*y*(g-.02)),bt(n+a*y*(g+.07),p+u*.56,s+r*y*(g+.07)),.032,.028,6);Ae(i,n,s,a,r,-g*.6,g*.6,b+.01,b+.05,p+u-.14,p+u-.1)}function cf(t,o,e,n,s,a){const r=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),u=xt(e,n);$t(d,bt(e,u-.08,n),bt(e,u+.1,n),.74,.72,12);const x=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<x.length;f++)$t(r,bt(e,u+x[f][0],n),bt(e,u+x[f+1][0],n),x[f][1],x[f+1][1],12);$t(l,bt(e,u+1.63,n),bt(e,u+1.78,n),.06,.04,8);const w=Math.hypot(s,a)||1,i=s/w,c=a/w;$t(d,bt(e+i*.56,u+1.16,n+c*.56),bt(e+i*.69,u+1.2,n+c*.69),.14,.13,10)}function lf(t,o,e,n,s,a){const r=o(t.base.timberBench),d=o(t.base.ironBlack),l=xt(e,n),u=Math.hypot(s,a)||1,x=s/u,i=a/u,c=-x,f=1.55;for(let h=0;h<4;h++){const p=-.15+h*.105;Ae(r,e,n,i,c,-f*.5,f*.5,p-.044,p+.044,l+.425,l+.458)}for(let h=0;h<3;h++){const p=-.22-h*.025,g=l+.54+h*.115;Ae(r,e,n,i,c,-f*.5,f*.5,p-.016,p+.016,g,g+.088)}for(const h of[-f*.5+.14,f*.5-.14])Ae(d,e,n,i,c,h-.024,h+.024,.15,.2,l-.08,l+.44),Ae(d,e,n,i,c,h-.024,h+.024,-.25,-.2,l-.08,l+.86),Ae(d,e,n,i,c,h-.02,h+.02,-.22,.19,l+.39,l+.43),Ae(d,e,n,i,c,h-.022,h+.022,-.22,.18,l+.61,l+.645),Ae(d,e,n,i,c,h-.018,h+.018,.14,.18,l+.43,l+.62)}function hf(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),u=o(t.carGlass),x=xt(e,n),w=Math.hypot(s,a)||1,i=s/w,c=a/w,f=c,h=-i,p=3.25;$t(r,bt(e,x-.15,n),bt(e,x+p,n),.042,.036,10);const g=x+.84,b=x+2.28;Ae(r,e,n,f,h,-.37,.37,.04,.072,g-.02,b+.02),Ae(d,e,n,f,h,-.34,.34,.072,.08,g,b),Ae(d,e,n,f,h,-.34,.34,.032,.04,g,b),Ae(l,e,n,f,h,-.055,.055,.02,.14,x+2.7,x+2.79);const v=x+p;$t(l,bt(e,v-.02,n),bt(e+i*.42,v+.13,n+c*.42),.034,.028,6);const y=e+i*.44,z=n+c*.44,k=v+.14,m=(M,S,P)=>[y+f*M+i*P,k+S+P*.3,z+h*M+c*P];Wo(l,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),Wo(u,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),Wo(d,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function df(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),u=xt(e,n),x=Math.hypot(s,a)||1,w=s/x,i=a/x,c=i,f=-w,h=2.15;$t(r,bt(e,u-.14,n),bt(e,u+h,n),.032,.03,12);const p=.25,g=u+h-.5,b=u+h;Ae(r,e,n,c,f,-p,p,.024,.042,g,b),Ae(d,e,n,c,f,-.242,p-.008,.042,.05,g+.008,b-.008);const v=(z,k,m)=>[e+c*z+w*m,k,n+f*z+i*m],y=p-.008;l.quadUV(v(-y,g+.008,.052),v(y,g+.008,.052),v(y,b-.008,.052),v(-y,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function ff(t,o){var u;const e=l0(39601),n=o(t.base.bark),s=o(t.base.palmBark),a=o(t.base.timberGreen),r=o(t.base.foliageCore),d=o(t.leaf),l=Vr(e,.55,(x,w,i,c,f)=>$t(n,x,w,i,c,f),(x,w,i,c,f,h,p)=>Or(d,x,w,i,c,f,h,p));{const[x,w]=wr,i=.16;x2(r,d,e,x,w,4.45,.85,.78,36,i,.14,.4);const c=Nn.island.tallPalm;Cn(s,a,d,e,c.x,c.z,c.height,18);const f=Nn.island.euphorbia;tf(n,a,e,f.x,f.z,f.height,i);for(const h of Nn.island.plants){const[p,g]=h.at;ca(s,a,d,e,p,g,h.scale,i)}for(const[h,p,g]of[[x+1.55,w-1.25,.95],[x-1.35,w+1.85,.85],[x+2,w+.15,.8]])kc(n,d,e,h,p,g,i)}{const x=Nn.centreRowPalms.items,w=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<b1.length;k++){const[m,M]=b1[k],S=(u=x[k])==null?void 0:u.at,P=Number.isFinite(m)?m:S?S[0]:-80,A=Number.isFinite(M)?M:S?S[1]:-30;Cn(s,a,d,e,P,A,w[k%w.length],16)}la(r,d,e,[de(123,-1.35),de(126.2,-1.35),de(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),la(r,d,e,[de(129,-1.35),de(129,-3.1),de(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const i=Ys.junctionLawn,[c,f]=de(i.pollardedTree.s,i.pollardedTree.o);nf(n,e,c,f);{const[k,m]=de(129.6,-6.4),M=xt(k,m),S=(G,T,D)=>bt(k+G,M+T,m+D);wo(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=S(.02,1.85,-.06),A=[.2,1.85,3.45,5.05];for(const G of A){const T=I(e,.95,1.35),D=P.clone().add(bt(Math.cos(G)*T*.55,I(e,.45,.72),Math.sin(G)*T*.55)),W=P.clone().add(bt(Math.cos(G)*T,I(e,.95,1.32),Math.sin(G)*T));wo(n,[P,D,W],[.095,.062,.028],8,2),ia(r,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const j=q*2.39996+e()*.4,R=I(e,-.25,.85),C=Math.cos(R),V=bt(Math.cos(j)*C,Math.sin(R),Math.sin(j)*C),O=W.clone().addScaledVector(V,I(e,.12,.58)),N=I(e,.24,.36);De(d,O,V,N,N*.58,I(e,-1,1),.03,I(e,.38,.78))}}ia(r,k,M+3.2,m,.92,.42,.92,10,6);for(let G=0;G<26;G++){const T=G*2.39996+e()*.35,D=I(e,.15,1.45),W=bt(k+Math.cos(T)*D,M+I(e,2.85,3.68),m+Math.sin(T)*D),q=bt(Math.cos(T)*.75,I(e,.1,.85),Math.sin(T)*.75),j=I(e,.24,.38);De(d,W,q,j,j*.56,I(e,-1.1,1.1),.03,I(e,.4,.8))}const[E,_]=de(129.1,-7.2);ha(a,d,e,E,_,.52)}const[h,p]=de(i.featheryTree.s,i.featheryTree.o);Ln(n,d,e,h,p,4.6,2.1,.34,.74,.18,5);const[g,b]=de(i.birdOfParadise.s,i.birdOfParadise.o);ha(a,d,e,g,b,.8);const[v,y]=Ys.junctionLantern.at,z=Math.max(.14,Mc(v,y)+.055-xt(v,y));b2(t,o,v,y,Ys.junctionLantern.height,z);for(const k of Nn.westStripTrees.items){const[m,M]=k.at,S=Mc(m,M);k.kind==="palm"?Cn(s,a,d,e,m,M,9.4*k.scale,16,S):Ln(n,d,e,m,M,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,S)}for(const[k,m]of[[10,24],[32,46],[54,68],[82,95]])H1(r,n,d,e,[On(k,3.65),On(m,3.65)],.55,.65,!1,0,.16,.38,Mc)}{const x=o(t.plaster),w=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,f=-41.25,h=7.75,[p,g]=Re(0,0),[b,v]=Re(0,-1),y=Math.hypot(b-p,v-g)||1,z=(b-p)/y,k=(v-g)/y,m=(T,D)=>{const W=Math.abs(D-T),q=[],j=Math.max(2,Math.round(W/4));for(let N=0;N<=j;N++)q.push(Re(dt(T,D,N/j),h));la(r,d,e,q,1.04,3.65,!1,0,.1,.42,0);const R=T+.4,C=D-.4;if(C<=R)return;const O=Math.max(2,Math.round((C-R)/1.18)+1);for(let N=0;N<O;N++){const $=O>1?N/(O-1):.5,U=dt(R,C,$),H=N===0||N===O-1,B=H?.04:I(e,0,.16),[lt,ht]=Re(U,h+B),At=5.1+.55*Math.sin(U*.14+.5)+.32*Math.cos(U*.33)+I(e,-.28,.34),Ft=Math.max(4.35,Math.min(6.1,At)),Bt=H?.6:I(e,.6,.7);af(r,d,e,lt,ht,Ft,Bt,z,k)}};m(-98,c-.38),m(f+.38,-11.2);{const T=Re(c,h),D=Re(f,h),W=D[0]-T[0],q=D[1]-T[1],j=Math.hypot(W,q)||1,R=W/j,C=q/j,V=Re((c+f)*.5,h),O=xt(V[0],V[1]);for(const $ of[c-.18,f+.18]){const[U,H]=Re($,h-.1),B=xt(U,H);Ae(x,U,H,R,C,-.18,.18,-.2,.2,B-.16,B+2.28),Ae(x,U,H,R,C,-.22,.22,-.24,.24,B+2.28,B+2.36)}const N=9;for(let $=0;$<N;$++){const U=dt(-j*.48,j*.48,$/N),H=dt(-j*.48,j*.48,($+.86)/N);Ae(w,V[0],V[1],R,C,U,H,-.028,.028,O+.05,O+2.02)}Ae(w,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,O+.35,O+.47),Ae(w,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,O+1.56,O+1.68),Ae(i,V[0],V[1],R,C,j*.34,j*.46,-.06,.06,O+1.02,O+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[T,D,W,q]of M)of(n,d,e,T,D,W,q,.34);for(const T of Nn.eastRoadTrees.items.slice(0,4)){const[D,W]=T.at;Ln(n,d,e,D,W,9.2*T.scale,3.1*T.scale,.22,.52,.24,5)}const[S,P]=[-100.4,-70.6];Cn(s,a,d,e,S,P,11.2,18,xt(S,P)+.195);const[A,E]=Re(2.6,-5.6),[_,G]=Re(8.2,-4.4);Cn(s,a,d,e,A,E,11.8,18),Cn(s,a,d,e,_,G,10.6,16)}{const x=Do.parterre.corners,[w,i,c,f]=x,h=(w[0]+i[0]+c[0]+f[0])/4,p=(w[1]+i[1]+c[1]+f[1])/4,g=i[0]-w[0],b=i[1]-w[1],v=Math.hypot(g,b)||1,y=g/v,z=b/v,k=f[0]-w[0],m=f[1]-w[1],M=Math.hypot(k,m)||1,S=k/M,P=m/M,A=v*.5,E=M*.5,_=(Y,st)=>[h+y*Y+S*st,p+z*Y+P*st],G=Do.parterre.hedge.inset,T=A-G,D=E-G;H1(r,n,d,e,[_(-T,-D),_(T,-D),_(T,D),_(-T,D)],.55,.65,!0,.04,.14,.36);const[W,q]=Do.parterre.fountain.centre;x2(r,d,e,W,q,Do.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Y of[-1,1])for(const st of[-1,1]){const rt=[_(Y*(T-1.15),st*(D-1.25)),_(Y*.9,st*(D-1.25)),_(Y*.9,st*3.8),_(Y*(T-1.15),st*1.6)];H1(r,n,d,e,rt,.32,.44,!0,.04,.14,.38);const[it,zt]=_(Y*(T-2),st*(D-2.3));l.shrub(bt(it,xt(it,zt)-.1,zt),Y*2+st,.52,.55,1.68)}const[j,R]=Do.parterre.nwCorner.topiaryAt,C=xt(j,R);$t(n,bt(j,C-.14,R),bt(j,C+.55,R),.13,.1,8),$t(r,bt(j,C+.42,R),bt(j,C+1.38,R),.56,.54,12);for(let Y=0;Y<18;Y++){const st=Y/18*Math.PI*2,rt=C+.48+Y%3*.32;_r(n,d,e,bt(j,rt,R),bt(Math.cos(st),.25,Math.sin(st)).normalize(),.52,.22,.12,4,.12,.34)}const[V,O]=Do.parterre.nwCorner.yuccaAt;kc(n,d,e,V,O,.72);const N=.18;la(r,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),la(r,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const Y of Nn.southEnd.plants){const[st,rt]=Y.at;Y.kind==="norfolk_pine"?sf(n,r,d,e,st,rt,13.5):Y.kind==="fan_palm"?ca(s,a,d,e,st,rt,Y.scale,N):Y.kind==="bird_of_paradise"?ha(a,d,e,st,rt,Y.scale*1.12,N):Cn(s,a,d,e,st,rt,9.2*Y.scale,16,xt(st,rt)+N)}ha(a,d,e,-47.4,32.2,1.18,N),ha(a,d,e,-48.6,33.3,1.05,N),ca(s,a,d,e,-49.7,33.6,.88,N),ca(s,a,d,e,-55.4,34.6,.86,N),kc(n,d,e,-47,32.5,.78,N);const H=Do.courtyard;Ln(n,d,e,H.shadeTree.at[0],H.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),Cn(s,a,d,e,H.officePalm.at[0],H.officePalm.at[1],10.6,16);for(const Y of H.southPalms)ca(s,a,d,e,Y.at[0],Y.at[1],Y.scale);const[B,lt]=Ke.binYard.front,ht=lt[0]-B[0],At=lt[1]-B[1],Ft=Math.hypot(ht,At)||1,Bt=ht/Ft,h0=At/Ft,Mt=-.8547,f0=.5191,g0=(Y,st)=>[B[0]+Bt*Y+Mt*st,B[1]+h0*Y+f0*st],Ut=xt((B[0]+lt[0])*.5,(B[1]+lt[1])*.5),Tt=Ut+2.72;for(const[Y,st]of[[3.75,.34],[10.4,-.32]]){const[rt,it]=g0(Y,st),[zt,at]=g0(Y+.15,st*.6),[yt,Nt]=g0(Y+.3,.02),Dt=bt(rt,xt(rt,it)-.16,it),Ot=bt(zt,Ut+1.35,at),Wt=bt(yt,Tt+.12,Nt);wo(n,[Dt,Ot,Wt],[.09,.068,.05],10,2)}{const[st,rt]=g0(.25,.04);let it=bt(st,Tt+.12,rt);for(let zt=1;zt<=12;zt++){const at=dt(.25,13.85,zt/12),[yt,Nt]=g0(at,.05+.08*Math.sin(at*1.1)),Dt=bt(yt,Tt+.12+.07*Math.cos(at*1.4),Nt);$t(n,it,Dt,.042,.034,6),it=Dt}}const w0=36;for(let Y=0;Y<w0;Y++){const st=Y/(w0-1),rt=dt(.28,13.82,st),[it,zt]=g0(rt,.1+.07*Math.sin(rt*1.35)),at=Math.exp(-Math.pow((rt-4.8)/2.6,2))*.14,yt=.8+.15*Math.sin(rt*.85+.3)+.1*Math.cos(rt*1.95-.6)+at+I(e,-.05,.05),Nt=Math.max(.62,Math.min(1.12,yt)),Dt=I(e,.44,.62);ia(r,it+Mt*.06,Tt+Nt*.36,zt+f0*.06,.34,Nt*.42,.34,8,5);for(let Wt=0;Wt<32;Wt++){const Qt=Wt*2.39996+e()*.45,Ht=I(e,-.12,.96),x0=Math.cos(Ht),e0=bt(Math.cos(Qt)*x0,Math.sin(Ht),Math.sin(Qt)*x0),Jt=I(e,-.34,.34),d0=I(e,-.32,Dt*.82),_0=I(e,.02,Nt*.92),k0=bt(it+Bt*Jt+Mt*d0,Tt+_0,zt+h0*Jt+f0*d0),K0=Wt%6===0,N0=K0?I(e,.12,.17):I(e,.14,.2);De(d,k0,e0,N0,N0*I(e,.62,.78),I(e,-1.3,1.3),N0*.13,K0?I(e,1.06,1.44):I(e,.22,.62))}const Ot=.44+.08*Math.sin(rt*1.4+.9)+I(e,-.05,.06);for(let Wt=0;Wt<16;Wt++){const Qt=(Wt+I(e,.05,.95))/16,Ht=-Qt*Ot,x0=dt(.4,.16,Qt)+I(e,-.05,.07),e0=I(e,-.26,.26),Jt=bt(it+Bt*e0+Mt*x0,Tt+.14+Ht,zt+h0*e0+f0*x0),d0=bt(Mt*I(e,.32,.78)+Bt*I(e,-.45,.45),I(e,-.96,-.22),f0*I(e,.32,.78)+h0*I(e,-.45,.45)),_0=Wt%6===1,k0=_0?I(e,.11,.16):I(e,.13,.19);De(d,Jt,d0,k0,k0*I(e,.6,.76),I(e,-1.1,1.1),k0*.13,_0?I(e,1.06,1.44):I(e,.22,.6))}for(let Wt=0;Wt<7;Wt++){const Qt=(Wt+.5)/7,Ht=bt(it-Mt*I(e,.18,.36)+Bt*I(e,-.22,.22),Tt+.14-Qt*.36,zt-f0*I(e,.18,.36)+h0*I(e,-.22,.22)),x0=bt(-Mt*.55+Bt*I(e,-.35,.35),I(e,-.75,.15),-f0*.55+h0*I(e,-.35,.35)),e0=Wt===0,Jt=I(e,.13,.19);De(d,Ht,x0,Jt,Jt*.68,I(e,-1,1),Jt*.12,e0?I(e,1.08,1.42):I(e,.24,.56))}}const a0=Ke.binStoreDetails.front.shrub;H1(r,n,d,e,[g0(a0.from,.48),g0(a0.to,.48)],a0.depth,a0.height,!1,0,.12,.34);const Kt=Ke.binStoreDetails.front.planter,[n0,Zt]=g0(Kt.t,.375);l.shrub(bt(n0,Ut+.42,Zt),9.1,Kt.plantHeight,.42,1.24)}{const[x,w]=Go.barriers;M2(t,o,x.pivot,x.restPost,0),x.bollard&&y2(t,o,x.bollard[0],x.bollard[1],.87),M2(t,o,w.pivot,w.restPost,68);const[i,c]=Uo.lantern.at;b2(t,o,i,c,3.55,.05);{const Kt=Fn.frame.origin,n0=Fn.frame.toward,Zt=Z0(Kt,[n0[0]-Kt[0],n0[1]-Kt[1]]),Y=(st,rt)=>ct(Zt,st,1.25);la(r,d,e,[Y(.85),Y(3.55),Y(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Kt=Uo.juanGrisMouth.planter,[n0,Zt]=Kt.at,Y=xt(n0,Zt);l.climber(bt(n0,Y+Kt.height-.12,Zt),bt(n0-.15,Y+1.05,Zt-.1),bt(n0-.42,Y+1.78,Zt-.2),1.26);for(let st=0;st<26;st++){const rt=st/26,it=bt(n0-rt*.48+I(e,-.18,.18),Y+Kt.height+.16+rt*1.18,Zt-rt*.22+I(e,-.12,.18)),zt=bt(I(e,-.6,.6),I(e,-.35,.75),I(e,.2,.9)),at=st%4===0,yt=at?I(e,.11,.16):I(e,.12,.18);De(d,it,zt,yt,yt*.68,I(e,-1.1,1.1),.02,at?I(e,1.06,1.44):I(e,.24,.58))}}{Ln(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Kt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[n0,Zt]=Uo.juanGrisMouth.plaque.face;for(let st=0;st+1<Kt.length;st++){const rt=Kt[st],it=Kt[st+1],zt=4;for(let at=0;at<zt;at++){const yt=(at+.5)/zt,Nt=dt(rt[0],it[0],yt)-n0*.14,Dt=dt(rt[1],it[1],yt)-Zt*.14,Ot=xt(Nt,Dt)+1.96;ia(r,Nt,Ot+.18,Dt,.28,.22,.28,7,4);for(let Wt=0;Wt<19;Wt++){const Qt=Wt%4===0,Ht=bt(Nt+I(e,-.35,.35)+n0*I(e,-.22,.28),Ot+I(e,-.22,.52),Dt+I(e,-.35,.35)+Zt*I(e,-.22,.28)),x0=bt(n0*I(e,-.2,.85)+I(e,-.4,.4),I(e,-.45,.85),Zt*I(e,-.2,.85)+I(e,-.4,.4)),e0=Qt?I(e,.12,.17):I(e,.13,.2);De(d,Ht,x0,e0,e0*.7,I(e,-1.2,1.2),e0*.12,Qt?I(e,1.06,1.44):I(e,.22,.6))}}}const Y=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[st,rt,it]of Y)Cn(s,a,d,e,st,rt,it,16);Ln(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),Ln(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,h=.22;for(const Kt of Uo.planting){const[n0,Zt]=Kt.at;Kt.kind==="bird_of_paradise"?ha(a,d,e,n0,Zt,Kt.scale,f):Kt.kind==="cycad"?ca(s,a,d,e,n0,Zt,Kt.scale*.65,f):Kt.kind==="feathery_tree"?Ln(n,d,e,n0,Zt,5.4*Kt.scale,2.3*Kt.scale,.32,.68,.17,4,xt(n0,Zt)+f):Kt.kind==="bougainvillea"&&l.shrub(bt(n0,xt(n0,Zt)+h-.04,Zt),n0,1.2*Kt.scale,.85*Kt.scale,1.28)}{const Kt=$2.surfaces.find(st=>st.id==="picasso-entry-planter"),n0=(Kt==null?void 0:Kt.outline)??[],Zt=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Y=o(t.base.bark);for(const[st,rt,it]of Zt){const zt=xt(st,rt)+h;ia(Y,st,zt+.02,rt,it*.92,.075,it*.92,8,4),ia(r,st,zt+it*.32,rt,it*.72,it*.42,it*.72,8,5);for(let at=0;at<22;at++){const yt=at*2.39996+e()*.5,Nt=it*I(e,.1,.95),Dt=zt+I(e,.05,it*.88),Ot=bt(st+Math.cos(yt)*Nt,Dt,rt+Math.sin(yt)*Nt),Wt=bt(Math.cos(yt)*I(e,.35,.95),I(e,.25,.95),Math.sin(yt)*I(e,.35,.95)),Qt=at%5===0,Ht=Qt?I(e,.09,.14):I(e,.11,.18);De(d,Ot,Wt,Ht,Ht*.72,I(e,-1.1,1.1),.02,Qt?I(e,1.08,1.44):I(e,.16,.56))}}for(const[st,rt]of n0){const it=dt(st,-112,.28),zt=dt(rt,-64.3,.28);if(Math.hypot(it- -111.8,zt- -64.1)<.42)continue;const at=xt(it,zt)+h;for(let yt=0;yt<8;yt++){const Nt=yt*2.39996+e()*.4,Dt=bt(it+Math.cos(Nt)*.14,at+I(e,.04,.18),zt+Math.sin(Nt)*.14),Ot=bt(Math.cos(Nt)*.7,I(e,.3,.9),Math.sin(Nt)*.7),Wt=I(e,.1,.16);De(d,Dt,Ot,Wt,Wt*.7,I(e,-1,1),.018,yt===0?I(e,1.1,1.42):I(e,.18,.54))}}}for(const Kt of el)rf(t,o,Kt);const[p,g]=Go.southRow.points,b=Z0(p,[g[0]-p[0],g[1]-p[1]]),[v,y]=ct(b,6.35,2.05);df(t,o,v,y,-b.cx,-b.cz);const[z,k]=ct(b,-1.55,1.85);y2(t,o,z,k,.87);const[m,M]=Do.parterre.nwCorner.benchAt;lf(t,o,m,M,-.85,.52);const[S,P]=Do.parterre.nwCorner.signAt;hf(t,o,S,P,-.52,-.85);const[A,E]=Ke.binYard.front,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G)||1,D=_/T,W=G/T,q=Ke.frame.east,j=xt((A[0]+E[0])*.5,(A[1]+E[1])*.5)+.02,R=Ke.binStoreDetails.containers,[C,V,O]=R.size;for(let Kt=0;Kt<R.count;Kt++){const n0=dt(R.from,R.to,Kt/Math.max(1,R.count-1)),Zt=A[0]+D*n0+q[0]*R.inward,Y=A[1]+W*n0+q[1]*R.inward;Y1(t.yellowBin,t,o,Zt,Y,D,W,C,V,O,j)}{const Kt=o(t.base.ironBlack),n0=o(t.base.ceramicWhite),Zt=Ke.binStoreDetails.inside.lantern,Y=-11.5+Zt.fromNorthWall,[st,rt]=Re(Y,-.14),[it,zt]=Re(Y,-.14-Zt.out),at=Math.min(j+Zt.y,j+2.35);Ae(Kt,st,rt,D,W,-.05,.05,-.02,.02,at-.34,at+.08),$t(Kt,bt(st,at,rt),bt(it,at,zt),.018,.016,6),$t(Kt,bt(st,at-.3,rt),bt(dt(st,it,.72),at,dt(rt,zt,.72)),.013,.012,5),$t(Kt,bt(it,at,zt),bt(it,at+.08,zt),.04,.1,6),$t(n0,bt(it,at+.08,zt),bt(it,at+.32,zt),.1,.15,6),$t(Kt,bt(it,at+.32,zt),bt(it,at+.48,zt),.19,.02,6)}const N=[-34.24,9.81],$=[-5.33,43.75],U=Math.hypot($[0]-N[0],$[1]-N[1])||1,H=($[0]-N[0])/U,B=($[1]-N[1])/U,lt=-B,ht=H,At=(Kt,n0)=>[N[0]+H*Kt+lt*n0,N[1]+B*Kt+ht*n0];for(const Kt of[17.4,19.3]){const[n0,Zt]=At(Kt,1.05);cf(t,o,n0,Zt,lt,ht)}const[Ft,Bt]=At(21.4,1);Y1(t.disabledBlue,t,o,Ft,Bt,H,B,1.32,1.04,1.44);const[h0,Mt]=At(23.1,1);Y1(t.yellowBin,t,o,h0,Mt,H,B,1.32,1.04,1.44);const[f0,g0,Ut]=r1.containers.size,Tt=Math.atan2(49.6-48.9,-6.6- -8),w0=Math.cos(Tt),a0=Math.sin(Tt);for(const[Kt,n0]of r1.containers.centres)Y1(t.greyBin,t,o,Kt,n0,w0,a0,f0,g0,Ut);{const[Kt,n0]=Uc,Zt=xt(Kt,n0),Y=o(t.blueBollard),st=o(t.base.ironBlack);Ar(st,Kt,Zt,n0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const rt=.78,it=.136;Ar(Y,Kt,Zt,n0,[[it,.015],[it,rt*.36],[it,rt*.52],[it,rt*.64],[it,rt*.8],[it,rt-.048],[it*.94,rt-.024],[it*.72,rt-.008],[it*.36,rt],[0,rt+.004]],20,1,rt);const zt=Zn.eastTerrace.ring,at=zt[3],yt=zt[4],Nt=yt[0]-at[0],Dt=yt[1]-at[1],Ot=Math.hypot(Nt,Dt)||1,Wt=Nt/Ot,Qt=Dt/Ot,Ht=-Qt,x0=Wt,e0=(xt(at[0],at[1])+xt(yt[0],yt[1]))*.5,Jt=e0+3.6,d0=[.81,.84,.87,.9,.93,.955,.98];for(let ft=0;ft<d0.length;ft++){const Lt=d0[ft],Yt=at[0]+Nt*Lt+Ht*1.45,p0=at[1]+Dt*Lt+x0*1.45,m0=bt(Yt,Jt+I(e,.05,.28),p0),V0=I(e,.85,1.55),ie=I(e,.25,.82),le=I(e,-.4,.4),ae=bt(Yt+Ht*V0*.52+Wt*le*.5,m0.y-ie*.32,p0+x0*V0*.52+Qt*le*.5),R0=bt(Yt+Ht*V0+Wt*le,Math.max(e0+2.65,m0.y-ie),p0+x0*V0+Qt*le);wo(n,[m0,ae,R0],[.016,.01,.005],6,2);for(let te=0;te<18;te++){const pe=.16+.84*(te/17),Se=pe<.5?m0.clone().lerp(ae,pe*2):ae.clone().lerp(R0,(pe-.5)*2),We=te%2===0?1:-1,Qe=bt(Ht*I(e,.45,.9)+Wt*We*I(e,.25,.72),I(e,-.75,.15),x0*I(e,.45,.9)+Qt*We*I(e,.25,.72)),ve=I(e,.12,.19);De(d,Se,Qe,ve,ve*I(e,.24,.34),I(e,-.9,.9),.014,I(e,.34,.68))}}{const ft=at[0]+Nt*.68-Ht*2.8,Lt=at[1]+Dt*.68-x0*2.8;Ln(n,d,e,ft,Lt,7.6,2.5,.1,.34,.24,5)}const _0=Rc.points,k0=_0[1],K0=_0[2],N0=K0[0]-k0[0],o0=K0[1]-k0[1],S0=Math.hypot(N0,o0)||1,P0=N0/S0,b0=o0/S0,M0=b0,C0=-P0,$0=1.95;for(let ft=0;ft<12;ft++){const Lt=dt(.42,.94,ft/11),Yt=k0[0]+N0*Lt-M0*.48,p0=k0[1]+o0*Lt-C0*.48,V0=xt(Yt,p0)+$0,ie=I(e,.32,.86),le=bt(Yt+M0*.26,V0+ie*.55,p0+C0*.26);$t(n,bt(Yt,V0-.5,p0),le,.022,.01,5);for(let ae=0;ae<14;ae++){const R0=ae*2.39996+e()*.5,te=bt(Yt+P0*I(e,-.35,.35)+M0*I(e,-.05,.42),V0+I(e,-.04,ie),p0+b0*I(e,-.35,.35)+C0*I(e,-.05,.42)),pe=bt(M0*I(e,.2,.85)+P0*Math.cos(R0)*.55,I(e,.15,.95),C0*I(e,.2,.85)+b0*Math.cos(R0)*.55),Se=ae===0&&ft%2===0,We=I(e,.11,.18);De(d,te,pe,We,We*I(e,.42,.64),I(e,-1,1),.018,Se?I(e,1.08,1.42):I(e,.18,.58))}}}}}function uf(t,o){const e=new ro;e.name="X3";const n=Jd(t),s=new Map;function a(r){let d=s.get(r);return d||(d=new W0,s.set(r,d)),d}Zd(n,a,o),Hd(n,a),ff(n,a);for(const[r,d]of s){if(d.vertexCount===0)continue;const l=new B0(d.build(),r);l.receiveShadow=!0,l.castShadow=r!==o&&r!==n.asphalt&&r!==n.asphaltStripe&&r!==n.disabledBlue&&r!==n.laneConcrete&&r!==n.gravel&&r!==n.sea&&r!==n.castIronGrate&&r.name!=="x3-plaster-clean",l.name="X3-"+(r.name||"mesh"),e.add(l)}return e}function pf(t,o){const e=l0(2446),n=o(t.bark),s=o(T0({key:"e1-garden",params:{side:uo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Vr(e,.65,(i,c,f,h,p)=>$t(n,i,c,f,h,p),(i,c,f,h,p,g,b)=>{const v=new tt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(h*.5),y=i.clone().add(new tt(Math.cos(c)*f,p-g,Math.sin(c)*f)),z=i.clone().lerp(y,.48);z.y+=g*.26,s.seed=b,s.quad(we(i),we(z.clone().add(v)),we(y),we(z.sub(v)))}),{pollardedTree:r,floweringShrub:d,lantern:l}=Ys.furtherNorthLawn,u=H0(r.s,r.o,he+1.78);$t(n,H0(r.s,r.o,he),u,.21,.16,9);for(let i=0;i<7;i++){const c=H0(r.s+.48*Math.cos(i*2.4),r.o+.46*Math.sin(i*2.4),he+2.25+e()*.44);$t(n,u,c,.11,.064,8),a.shrub(c,i,.42,.21)}a.shrub(H0(d.s,d.o,he),d.s,d.height,d.radius,1.2);for(const i of[-1,1])a.climber(H0(104.2+i*.83,-4.35,he),H0(104.2+i*.76,-4.38,1.43),H0(104.2+i*1.63,-4.39,1.83),1.25);const x=o(t.ironGreen);$t(x,H0(l.s,l.o,he),H0(l.s,l.o,l.height+he),.048,.033,10),$t(x,H0(l.s,l.o,l.height+he),H0(l.s,l.o,l.height+he+.08),.09,.2,8),$t(o(t.ceramicWhite),H0(l.s,l.o,l.height+he+.08),H0(l.s,l.o,l.height+he+.35),.15,.21,8),$t(x,H0(l.s,l.o,l.height+he+.35),H0(l.s,l.o,l.height+he+.55),.26,.017,8);const w=o(t.timberGreen);for(const i of Ys.candelabraCacti.items){const c=H0(i.s,i.o,.88);$t(n,H0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let f=0;f<22;f++){const h=f*2.4,p=(.12+.32*e())*i.spread,g=i.s+Math.cos(h)*p,b=i.o+Math.sin(h)*p*.68,v=H0(g,b,1.5+e()*.61),y=H0(g,b,i.height-.9*e());$t(w,c,v,.105,.086,6),$t(w,v,y,.091,.045,6);const z=H0(g+.19*Math.cos(h),b+.19*Math.sin(h),v.y+.35);$t(w,v,z,.071,.056,6),$t(w,z,H0(g+.19*Math.cos(h),b+.19*Math.sin(h),y.y-.26),.055,.027,6)}}return a}function mf(t,o){const e=new ro;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new W0),n.get(f)}function a(f,h,p){const[g,b]=de(f,h);return[g,p,b]}function r(f,h,p,g,b,v,y,z=y){yo(s(f),[a(h,g,y),a(h,b,y),a(p,b,z),a(p,g,z)],0,v)}const d=s(o),l=[[Ma,0],[Ma+.5,-.012],[90.8,-.012],[93.1,he-.014],[Ea,he-.014]];for(let f=1;f<l.length;f++){const[h,p]=l[f-1],[g,b]=l[f];d.quad(a(h,-6,0),a(h,-5,p),a(g,-5,b),a(g,-6,0)),d.quad(a(h,-5,p),a(h,2,p),a(g,2,b),a(g,-5,b)),d.quad(a(h,2,p),a(h,3,0),a(g,3,0),a(g,2,b))}r(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const u=Wl();r(u,Ma,Xa,-.95,.95,-.4,0),r(u,Xa,l1,Za,.95,-.4,0,he);for(const[f,h]of[Xa,Ls[1],Ls[0]].entries()){const p=[Ls[1],Ls[0],l1][f],g=ma((h+p)/2,-.4);r(t.stucco,h,p,-.95,Za,-.4,g-.032);const b=f===2?p:p-.085;r(u,h,b,-.95,Za,g-.032,g),b<p&&r(t.junctionStone,b,p,-.95,Za,g-.032,g)}r(u,l1,96.6,-.95,.95,-.4,he),r(u,94.6,96.6,-2,-.95,-.4,he),r(u,96.6,Ea,-.95,.95,-.4,he),r(t.lawn,96.6,110.75,-4.8,-.95,-.4,he);const x=tc.gardenWall;r(t.stucco,...da(x.s),-4.76,-4.54,-.4,he+x.heightStart,he+x.heightEnd),r(t.stucco,...da(x.s),-4.23,-4.07,-.4,he+.15,he+.38),r(t.stucco,Ma,78.2,1.25,1.45,-.4,1.85),r(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ma(93,.6));for(const f of[83.5,90]){r(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)r(t.timber,f-.45+h*.114,f-.344+h*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const h=x.door.s-.575+f*.048,p=g=>Math.sqrt(Math.max(0,g*g-(h+.024-x.door.s)**2));r(t.painted,h,h+.048,-4.55,-4.46,he,he+1.58+p(.58)),Math.abs(h+.024-x.door.s)<.46&&r(t.timberDark,h,h+.047,-4.47,-4.44,he,he+1.49+p(.46))}const w=pf(t,s);for(const f of hi.planters){const[h,p]=f.s;if(h<71||p>Ea)continue;const[g,b]=[...f.o].sort((z,k)=>z-k),v=z=>Math.max(ma(z,g),ma(z,b),ma(z,.5))+f.height,y=[h,Xa,...Ls.slice().reverse(),p].filter(z=>z>=h&&z<=p);for(let z=1;z<y.length;z++){const k=y[z-1],m=y[z];r(t.painted,k,m,g,b,-.4,v(k),v(m));const M=Math.min(.055,(b-g)*.2);r(t.soil,k+.025,m-.025,g+M,b-M,-.38,v(k)+.006,v(m)+.006);const S=f.height>.3||f.id==="cervantes-alberto-corner-bed";S&&f.coping!=="brick"&&r(t.foliageCore,k+.008,m-.008,g+.074,b-.074,Math.min(v(k),v(m)),v(k)+.89,v(m)+.89);const P=Math.ceil((m-k)/.5);for(let A=0;A<P;A++){const E=(A+.5)/P,_=k+(m-k)*E,G=H0(_,(g+b)/2,v(k)*(1-E)+v(m)*E);w.shrub(G,_,f.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(b-g)*.4),S?0:1.25)}}f.coping==="brick"&&r(t.terracotta,h,p,g-.015,g+.135,v(h),v(h)+.038)}const i=tc.seatPillar;r(t.stucco,...da(i.s),-1.8,-.95,-.4,he+i.seatHeight),r(t.stucco,...da(i.s),-1.8,-1.37,he+i.seatHeight,he+i.pillarHeight),r(t.stucco,118.56,119.29,-1.8,-1.37,he+i.pillarHeight,he+i.crestHeight),r(t.painted,119.4,119.426,-1.753,-1.412,he+.54,he+1.28),r(t.coping,119.426,119.431,-1.723,-1.442,he+.57,he+1.25),r(t.ceramicBlue,118.82,119.03,-1.37,-1.346,he+1.15,he+1.36);const c=tc.brickSteps;for(let f=0;f<c.risers;f++){const h=-.95-f*.28,p=he+c.totalRise*(f+1)/c.risers;r(t.painted,...da(c.s),h-.28,h,-.4,p-.036);for(let g=0;g<6;g++){const b=c.s[0]+g*.126;r(t.terracotta,b,b+.124,h-.28,h+.015,p-.036,p)}}r(t.terracotta,...da(c.s),-2.18,-1.79,-.4,he+c.totalRise);for(const[f,h]of n){const p=new B0(h.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(uf(t,o)),e}function da(t){return[t[0],t[1]]}function vf({x0:t,x1:o,z0:e,z1:n}){const[s,a]=de(71.7,-6),[r,d]=de(123,-6),[l,u]=de(123,3),[x,w]=de(71.7,3),i=Math.min(n,go.z1),c=new ds([[t,-n],[t,-e],[-118,-e],[r,-d],[s,-a],[x,-w],[l,-u],[-84,-34],[-84,-i],[o,-i],[o,-n]].map(([f,h])=>new Me(f,h)));return new Gh(c).rotateX(-Math.PI/2)}function gf(t){const o=new ro;o.name="D2";const e=T0({key:"dali-asphalt",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(wp.xz*195.);
  float cloud=fbm2(wp.xz*1.9);
  float tar=vnoise2(wp.xz*33.);
  float wear=smoothstep(.32,.77,cloud+.22*(tar-.5));
  float line=abs(mod(uv.x-2.+1.24,2.48)-1.24);
  float ink=min(max(line-.035,max(2.12-uv.y,uv.y-6.4)),
                max(line-.22,abs(uv.y-2.12)-.04));
  float paint=(1.-smoothstep(-.012,.02,ink))*step(1.75,uv.x)*step(uv.x,44.42);
  s.albedo=mix(vec3(.123,.127,.134),vec3(.245,.235,.216),wear);
  s.albedo=mix(s.albedo,vec3(.73,.72,.68),paint*smoothstep(.15,.54,tar));
  s.albedo*=.68+.55*grit+.12*tar;
  s.rough=.93;
  s.height=.002*grit+.001*tar;
  return s;
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new W0),n.get(b)}function a(b,v,y=ls(b)){const[z,k]=Us(b,v);return[z,y,k]}const r=[[-70,2],[-2,2],[...is(...de(2,-1.03))],[...is(...de(2,1.03))],[2,6.49],[44,6.49],[...is(...qn(0,-1))],[...is(...qn(0,1))],[...is(...qn(0,3.6))],[51,2],[105,2]];for(let b=1;b<r.length;b++){const[v,y]=r[b-1],[z,k]=r[b];s(e).quadUV(a(v,-2.4),a(z,-2.4),a(z,k),a(v,y),[v,-2.4],[z,-2.4],[z,k],[v,y]),s(t.stucco).quad(a(v,y),a(z,k),a(z,k,0),a(v,y,0))}function d(b,v,y,z,k,m,M){const[S,P]=Us((v+y)/2,(z+k)/2);s(b).obox(S,P,xr.ax,xr.az,y-v,k-z,m,M)}for(let b=-70;b<105;b++){const v=ls(b);d(t.painted,b,b+1,-2.46,-2.19,0,v+.12),d(t.stucco,b,b+1,-2.65,-2.4,v+.1,v+.42),d(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),v+.4,v+1.96+.05*Math.sin(b))}const l=l0(2269),u=new vi(new ln(1,1),t.foliageCore,352),x=new Th;for(let b=0;b<16;b++){const v=-64+b*11+l()*3,y=6+l()*5;d(t.bark,v-.17,v+.17,-5.78,-5.44,0,y);for(let z=0;z<22;z++){const k=z*2.4,[m,M]=Us(v+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));x.position.set(m,y-1.6+l()*3.6,M),x.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),x.rotation.set(.22*l(),k,.33*l()),x.updateMatrix(),u.setMatrixAt(b*22+z,x.matrix)}}u.name="D2-west-screen",u.castShadow=u.receiveShadow=!0,o.add(u);for(const[b,v]of[[-160,-24],[50,180]])s(t.lawn).quad(a(b,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(b,48,-.12));for(const[b,v]of[[-70,-2],[51,105]])s(t.lawn).quad(a(b,2),a(v,2),a(v,6.5),a(b,6.5));for(const b of[-69,103])d(t.lawn,b-1,b+1,2,14,0,.78),d(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const v=ls(b);if(d(t.painted,b,b+1,6.46,6.58,0,v+.1),b>=3&&b<40){const y=z=>ls(z)-.23*Oe((35.5-z)/16,0,1);yo(s(t.lawn),[a(b,6.58,v+.04),a(b+1,6.58,ls(b+1)+.04),a(b+1,9.1,y(b+1)),a(b,9.1,y(b))],0,0)}}for(const[b,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=is(b,v),z=6.78,k=ls(y);d(t.stucco,y-.14,y+.14,z-.14,z+.14,k-.04,k+.052);const m=(M,S,P,A)=>d(M,y-S,y+S,z-S,z+S,k+P,k+A);m(t.ironBlack,.1,0,.29),m(t.ironBlack,.049,.27,2.65),m(t.ironBlack,.17,2.65,2.72),m(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const S of[-.14,.14])d(t.ironBlack,y+M-.013,y+M+.013,z+S-.013,z+S+.013,k+2.72,k+3.09);m(t.ironBlack,.2,3.09,3.15),m(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const v=(S,P,A)=>{const[E,_]=de(S,P*b);return[E,A,_]},y=b<0?-2:2,z=v(2,1.08,.87),k=v(6.4,1.1,.94),m=a(y,6.49,.89),M=a(y,2,.87);if(b>0){const S=v(6.4,2.22,.938);yo(s(t.lawn),[z,m,S,k],0,0)}else yo(s(t.lawn),[M,z,k,m],0,0)}const[w,i]=Qn,c=s(Sl());function f(b,v,y=al(b,v)){const[z,k]=qn(b,v);return[z,y,k]}const h=s(t.painted),p=s(Ai()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<g.length;b++){const v=g[b-1],y=g[b],z=br(v),k=br(y);if(c.quadUV(f(z,v),f(k,y),f(i,y),f(i,v),[z,v],[k,y],[i,y],[i,v]),y<=3.6){const m=(M,S)=>f(M,S,.88-.001*M);p.quad(m(Ra,v),m(Ra,y),m(k,y),b===1?m(k,y):m(z,v))}for(const[m,M]of[[z-.1,k-.1],[i,i]]){const S=(P,A)=>f(P,A,.93);h.quad(S(m,v),S(M,y),S(M+.1,y),S(m+.1,v)),h.quad(f(m,v,0),f(M,y,0),S(M,y),S(m,v)),h.quad(S(m+.1,v),S(M+.1,y),f(M+.1,y,0),f(m+.1,v,0)),b===1&&h.quad(f(m,v,0),S(m,v),S(m+.1,v),f(m+.1,v,0)),b===g.length-1&&h.quad(S(M,y),f(M,y,0),f(M+.1,y,0),S(M+.1,y))}}yo(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),yo(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(w-.1,5.3,.83),f(w-.1,3.6,.83)],0,0),s(t.stucco).quad(f(w,5.3),f(w,5.3,0),f(i,5.3,0),f(i,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(w-.1,3.6,0),f(w-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,v]of n){const y=new B0(v.build(),b);y.name="D2-"+b.name,y.receiveShadow=!0,y.castShadow=b!==e&&v!==c,o.add(y)}return o}function wf(t,o,e,n){const s=t.outline,a=s.length;function r(b,v){return s.map(([y,z],k)=>{const m=s[(k+a-1)%a],M=s[(k+1)%a],[S,P]=Hn(y-b*Math.sign(M[1]-m[1]),z+b*Math.sign(M[0]-m[0]));return[S,v,P]})}const d=t.height,l=t.wall,u=d-.052,x=r(.012,0),w=r(.012,d-.04),i=r(0,d-.04),c=r(0,d),f=r(l,d),h=r(l,u);function p(b,v,y){for(let z=0;z<a;z++){const k=(z+1)%a;b.quad(v[z],y[z],y[k],v[k])}}p(o,x,w),p(e,w,i),p(e,i,c),p(e,c,f),p(o,f,h);function g(b,v,y){const z=v.map(k=>b.vertex(k,[0,y,0],k[0],k[2]));for(const[k,m,M]of As.triangulateShape(v.map(([S,,P])=>new Me(S,P)),[]))b.tri(z[k],z[y>0?M:m],z[y>0?m:M])}return g(n,h,1),g(o,x,-1),u}function xf(t,o,e,n){const{width:s,bottom:a,height:r,projection:d,bars:l,mid:u,frame:x}=t;function w(h,p,g,b,v,y,z){const k=(m,M)=>{const[S,P]=ct(x,u+m,-M);return[S,z,P]};yo(h,[k(p,v),k(p,b),k(g,b),k(g,v)],z-y)}const i=s/2,c=d,f=a+r;w(n,-i-.07,i+.07,0,c+.035,a-.055,a),w(o,-i,i,0,.038,a,f);for(const h of[-i,0,i])w(o,h-.025,h+.025,.038,.073,a,f);for(let h=a+.045;h<f-.05;h+=.088)for(const p of[-1,1]){const g=p*i/2;w(o,g-i/2+.028,g+i/2-.028,.038,.06,h,h+.078)}for(let h=0;h<l;h++){const p=-i+h*s/(l-1);w(e,p-.012,p+.012,c-.012,c+.012,a,f)}for(const h of[-1,1]){const p=h*i;w(e,p-.012,p+.012,c/2-.012,c/2+.012,a,f);for(const g of[a+.04,a+.48,f-.1])w(e,p-.016,p+.016,.065,c-.012,g,g+.03)}for(const h of[a+.04,a+.48,f-.1])w(e,-i-.025,i+.025,c+.012,c+.04,h,h+.03)}function bf(t,o){const e=new ro;e.name="MP2";const n=new Map;function s(x){return n.has(x)||n.set(x,new W0),n.get(x)}const a=new W0,r=s("bark");function d(x,w,i,c,f,h,p){const g=new tt(Math.cos(w),0,Math.sin(w)),b=new tt(-g.z,0,g.x);a.seed=p;const v=(y,z)=>we(x.clone().addScaledVector(g,i*y).addScaledVector(b,c*z).add(new tt(0,f*y-h*y*y-.26*c*Math.abs(z),0)));for(const y of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,y),v(0,y*.03)),a.quad(v(.48,0),v(1,0),v(1,y*.035),v(.48,y))}for(const x of v5){const w=wf(x,s("stucco"),s("coping"),s("soilMound")),i=x.planting;for(let c=0,f=i.along[0];f<=i.along[1]+1e-6;f+=i.spacing,c++){const h=l0($n(x.id+"-"+c)),[p,g]=Hn(f,i.across),b=new tt(p,w-.009,g);if(i.kind==="mixed"&&c%2)for(let v=0;v<30;v++)d(b,v*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const v=Vr(h,o,(z,k,m,M,S)=>$t(r,z,k,m,M,S),d),y=i.scale*(x.id==="south-lane-right-far-bed"&&c===0?.42:.68);v.shrub(b,h()*6.28,i.scale*i.heightScale*(.93+.16*h()),y)}}}for(const x of nl)xf(x,s("timberDark"),s("ironBlack"),s("terracotta"));const l=T0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=uo;function u(x,w,i){const c=new B0(w.build(),i);c.name="MP2-"+x,c.castShadow=c.receiveShadow=!0,e.add(c)}u("leaves",a,l);for(const[x,w]of n)u(x,w,t[x]);return e.userData.dispose=()=>{e.removeFromParent();for(const x of e.children)x instanceof B0&&x.geometry.dispose();l.dispose()},e}const Cl=t=>{const o=dh.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},Gi=t=>{const o=Cl(t),e=o.outline;return o.hard?e:fh(e,!0,o.corners??.3,o.corners??.3)},k2=t=>[...t,t[0]],Hr=Cl("middle-pool-north-path"),Ti=Hr.lines.map(t=>U2(t)),Ei=Hr.width/2,yf=hh(Ti.map(t=>B2(t,Ei)),Hr.joins,.2),Mf=Cc.difference([k2(Gi("middle-pool-north-lawn"))],[k2(Pi)]).map(t=>t.map(o=>o.slice(0,-1))),kf=Gi("middle-pool-north-garden"),zf=Gi("middle-pool-north-front-patio"),Sf=(t,o)=>Ti.some(e=>Xo(t,o,e)<Ei-.12),js=S1.terraces.find(t=>t.id==="middle-pool-north-terrace"),dn={ring:js.outline,level:js.rise,wall:js.outline.slice(0,js.planting.edges.length+1),wallHeight:js.face.height,wallThickness:js.face.thickness};function Pf(t,o,e){const n=[];let s=0;return t.forEach((a,r)=>{r&&(s+=Math.hypot(a[0]-t[r-1][0],a[1]-t[r-1][1])),s>=o&&s<=e&&n.push(a)}),n}function Ll(t,o){const e=dr(t,o),n=dr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const If=Hr.edges.filter(t=>t.kind==="hedge").map(t=>({line:Ll(Pf(Ti[t.line],t.span[0],t.span[1]),Ei+t.width/2),height:t.height,depth:t.width})),_f={line:Ll(dn.wall,js.planting.inset),height:dn.wallHeight+.45,depth:.8},Af=[...If,_f].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),s=t.filter((a,r)=>r%n===0||r===t.length-1);return s.slice(1).map((a,r)=>{const d=s[r],l=Math.hypot(a[0]-d[0],a[1]-d[1]),u=(a[0]-d[0])/l*.15,x=(a[1]-d[1])/l*.15,w=r===0?0:1,i=r===s.length-2?0:1;return{from:[d[0]-u*w,d[1]-x*w],to:[a[0]+u*i,a[1]+x*i],height:o,depth:e}})}),Yr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Xr(t){const[[o,e],[n,s]]=t.front,a=Math.hypot(n-o,s-e),r=(n-o)/a,d=(s-e)/a,l="mirror"in t&&t.mirror?-1:1;return([u,x])=>[o+r*u-d*x*l,e+d*u+r*x*l]}const Gf=[...Af,...Yr.sides.flatMap(t=>{const o=Xr(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Tf=Yr.sides.flatMap(t=>{const o=Xr(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Ef=Yr.sides.flatMap(t=>{const o=Xr(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function qf(t){const o=new ro;o.name="MP1-patios";const e=new W0,n=new W0,s=new W0,a=new W0,r=new W0,d=new W0,l=new W0,u=new W0;for(const[b,...v]of Mf)s.horizontal(b,.012,!0,void 0,v);s.horizontal(kf,.012),e.horizontal(zf,.022);for(const[b,...v]of yf)n.horizontal(b,.022,!0,void 0,v);a.horizontal(dn.ring,dn.level),dn.ring.forEach(([b,v],y)=>{const[z,k]=dn.ring[(y+1)%dn.ring.length],m=dn.level;r.quad([b,0,v],[b,m,v],[z,m,k],[z,0,k]),r.quad([z,0,k],[z,m,k],[b,m,v],[b,0,v])});const x=dn.wall,w=dr(x,dn.wallThickness),i=dr(x,-dn.wallThickness),c=w[2][1]<i[2][1]?w:i;ea(r,x.map((b,v)=>({left:c===w?c[v]:b,right:c===w?b:c[v],base:0,top:dn.wallHeight})));for(const b of Yr.sides){const v=Xr(b),y=b.level;for(const z of b.patios){const k=z.ring.map(v);(z.paving==="stone"?n:e).horizontal(k,y),y>.1&&k.forEach(([m,M],S)=>{const[P,A]=k[(S+1)%k.length];r.quad([m,0,M],[m,y,M],[P,y,A],[P,0,A]),r.quad([P,0,A],[P,y,A],[m,y,M],[m,0,M])})}for(const z of b.lawns)s.horizontal(z.map(v),y-.008);"path"in b&&n.horizontal(B2(U2(b.path),b.pathWidth/2),y+.004);for(const z of b.walls){const k=z.points.map(v),m=z.thickness/2;ea(r,k.map(([M,S],P)=>{const[A,E]=k[Math.max(0,P-1)],[_,G]=k[Math.min(k.length-1,P+1)],T=Math.hypot(_-A,G-E),D=-(G-E)/T*m,W=(_-A)/T*m;return{left:[M-D,S-W],right:[M+D,S+W],base:0,top:z.height}}))}for(const z of b.furniture){const[k,m]=v(z.at),[M,S]=v([z.at[0]+1,z.at[1]]);f(z,k,y,m,Math.atan2(S-m,M-k)+(z.turn??0))}}function f(b,v,y,z,k){const m=Math.cos(k),M=Math.sin(k),S=(E,_)=>[v+m*E-M*_,z+M*E+m*_],P=(E,_,G)=>{const[T,D]=S(E,_);return new tt(T,y+G,D)},A=(E,_,G,T,D,W,q,j=0)=>E.obox(...S(_,G),Math.cos(k+j),Math.sin(k+j),T,D,y+W,y+q);if(b.kind==="table"){A(u,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const G of[-.33,.33])A(l,_,G,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([_,G,T])=>{const D=Math.cos(T);A(u,_,G,.45,.42,.42,.45);for(const W of[-.21,.21])A(l,_+W,G+.19*D,.035,.035,0,.42),A(l,_+W,G-.2*D,.035,.035,0,.88),A(l,_+W,G,.045,.42,.62,.65);for(const W of[.58,.7,.8])A(u,_,G-.2*D,.4,.022,W,W+.075)})}else if(b.kind==="recliner"){d.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<E.length;_++){const[G,T]=E[_-1],[D,W]=E[_],q=[P(G,-.24,T),P(G,.24,T),P(D,.24,W),P(D,-.24,W)].map(j=>[j.x,j.y,j.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const j of[-.26,.26])$t(l,P(G,j,T),P(D,j,W),.014)}for(const _ of[-.28,.28])$t(l,P(-.42,_,.01),P(.3,_,.62),.014),$t(l,P(.4,_,.01),P(-.4,_,.62),.014),$t(l,P(-.42,_,.63),P(.32,_,.63),.02)}else if(b.kind==="covered"){const[E,_,G]=b.size,T=d;T.seed=b.color==="green"?2:.3;const D=(j,R)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,V])=>{const O=P(C*E*j/2,V*_*j/2,R);return[O.x,O.y,O.z]}),W=[D(.97,.02),D(1.03,G*.45),D(1,G-.04),D(.9,G)],q=j=>{T.quad(j[0],j[1],j[2],j[3]),T.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<W.length;j++)for(let R=0;R<4;R++)q([W[j-1][R],W[j-1][(R+1)%4],W[j][(R+1)%4],W[j][R]]);q(W[3])}else if(b.kind==="mat")for(let E=0;E<12;E++)d.seed=E%2?1:0,A(d,-.55+E*.1,0,.1,.85,.004,.016);else if(b.kind==="light")A(l,0,0,.11,.11,0,.3),A(r,0,0,.13,.13,.3,.44),A(l,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")A(r,0,0,.95,.42,0,.98),A(e,0,0,1.05,.52,.98,1.03),A(l,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){d.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const E=8,_=2.62;A(l,0,0,.42,.42,0,.07),$t(u,P(0,0,.05),P(0,0,_+.06),.021);const G=(D,W)=>Array.from({length:E+1},(q,j)=>{const R=P(Math.cos(j*2*Math.PI/E)*D,Math.sin(j*2*Math.PI/E)*D,W);return[R.x,R.y,R.z]}),T=b.closed?[G(.03,_),G(.1,2.2),G(.14,1.45),G(.07,1.3)]:[G(.03,_),G(1.4,2.12),G(1.4,1.98)];for(let D=1;D<T.length;D++)for(let W=0;W<E;W++){const[q,j,R,C]=[T[D-1][W],T[D-1][W+1],T[D][W+1],T[D][W]];d.quad(q,j,R,C),d.quad(C,R,j,q)}if(!b.closed)for(let D=0;D<E;D++){const[W,q,j]=T[1][D];$t(u,P(0,0,1.95),new tt(W,q-.02,j).lerp(P(0,0,_-.04),.45),.009)}}}const h=T0({key:"patio-stone",surface:`${Cr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),p=T0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),g=(b,v,y,z=!0)=>{if(!v.idx.length)return;const k=new B0(v.build(),y);k.name="MP1-patio-"+b,k.castShadow=z,k.receiveShadow=!0,o.add(k)};return g("tiles",e,t.terracotta,!1),g("stone",n,h,!1),g("lawns",s,t.lawn,!1),g("walls",r,t.painted),g("soil",a,Ai(),!1),g("cloth",d,p),g("frames",l,t.lounger),g("wood",u,t.timber),o}const Df="6265801UF1366N_part5",jf=.515,Wf=.17,Rf=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Cf=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Lf={u:[.35,1.85],top:7.5,over:{y:6}},Ff={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Nf=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Tn={building:Df,patio:jf,recess:Wf,fronts:Rf,steps:Cf,corner:Lf,balcony:Ff,vines:Nf},Vf=Tn.fronts,$f=Jn.find(t=>t.id===Tn.building).ring,Gr=t=>$f[t];function n1([t,o]){const[e,n]=Gr(t),[s,a]=Gr(o),r=Math.hypot(s-e,a-n),d=(s-e)/r,l=(a-n)/r,u=t<o?1:-1;return{len:r,at:(x,w,i)=>[e+d*x+l*u*i,w,n+l*x-d*u*i]}}const X1=(t,o,e)=>{const[n,s]=Gr(o),[a,r]=Gr(e),d=(a-n)**2+(r-s)**2,l=((t[0]-n)*(a-n)+(t[1]-s)*(r-s))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(a-n),t[1]-s-l*(r-s))<.06},Uf=[...Tn.fronts,...Tn.steps].map(t=>t.corners),Bf=[[44,45],[53,55]];function Fl(t,o){const e=n=>X1(t,n[0],n[1])&&X1(o,n[0],n[1]);return Uf.some(e)?"traced":Bf.some(e)||X1(t,54,52)&&!X1(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const Of=Tn.vines.map(t=>{const o=n1(t.corners),[e,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...t,path:t.path.map(([r,d])=>o.at(r,d,.06)),out:[s-e,a-n]}});function Hf([t,o,,e],n,s=0){const r=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,u)=>{const x=1-2*u/14;return[r+(d-s)*x,e-s-n*x*x]})}function Yf(t){var k;const o=new ro;o.name="MP1-west-fronts";const e=new W0,n=new W0,s=new W0,a=new W0,r=new W0,d=new W0,l=new W0,u=new W0,x=new W0,w=(m,M,S,P,A,E,_,G)=>{const[T,,D]=M.at((S+P)/2,0,(A+E)/2),[W,,q]=M.at(0,0,0),[j,,R]=M.at(1,0,0);m.obox(T,D,j-W,R-q,P-S,Math.abs(E-A),_,G);const C=[[S,A],[P,A],[P,E],[S,E]].map(([U,H])=>M.at(U,_,H)),[V,O,,N]=C;(O[2]-V[2])*(N[0]-V[0])-(O[0]-V[0])*(N[2]-V[2])<0||C.reverse(),m.quad(C[0],C[1],C[2],C[3])},i=(m,M,S,P,A=[])=>{const E=[S,...A].flat(),_=q=>q.map(([j,R])=>new Me(j,R)),G=M.at(0,0,0),T=M.at(0,0,1),D=[T[0]-G[0],0,T[2]-G[2]],W=E.map(([q,j])=>m.vertex(M.at(q,j,P),D,q,j));for(const[q,j,R]of As.triangulateShape(_(S),A.map(_))){const[C,V,O]=[q,j,R].map($=>new tt(...M.at(E[$][0],E[$][1],P))),N=V.sub(C).cross(O.sub(C)).dot(new tt(...D))>0;m.tri(W[q],W[N?j:R],W[N?R:j])}},c=(m,M,S)=>{for(let P=1;P<M.length;P++)m.quad(M[P-1],M[P],S[P],S[P-1]),m.quad(S[P-1],S[P],M[P],M[P-1])},f=m=>{const[M,S,P]=m.opening;return[[M,P],[S,P],...Hf(m.opening,m.sag)]},h=(m,M,S)=>{const[P,A,E,_]=M.opening,G=(P+A)/2,T=(A-P)/2,D=j=>_-M.sag*((j-G)/T)**2;if(i(a,m,f(M),-S+.005),M.kind==="window"){for(const j of[P,A-.045])w(s,m,j,j+.045,-S,-S+.05,E,D(j+.02));w(s,m,P,A,-S,-S+.05,E,E+.05),w(s,m,P,A,-S,-S+.05,_-M.sag-.02,_-.01),w(l,m,P-.03,A+.03,-S,.03,E-.045,E);return}const W=M.leaves??2,q=(A-P)/W;for(let j=0;j<W;j++){if(M.ajar&&j>0&&j<W-1||M.ajar&&W===2&&j===0)continue;const R=P+j*q+.008,C=R+q-.016,V=-S+.02,O=.04,N=Math.min(D(R),D(C));for(const B of[R,C-.06])w(s,m,B,B+.06,V,V+O,E+.01,Math.min(D(B),D(B+.06)));const $=Array.from({length:7},(B,lt)=>R+(C-R)*lt/6);i(s,m,[[R,N-.1],[C,N-.1],...$.slice().reverse().map(B=>[B,D(B)])],V+O);const U=N-E,H=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const B of H)w(s,m,R,C,V,V+O,E+B,E+B+.08);for(let B=E+.12;B<N-.1;B+=.055)w(s,m,R+.05,C-.05,V+.004,V+O-.01,B,B+.037)}},p=(m,M,S,P)=>{const A=(E,_,G)=>Array.from({length:17},(T,D)=>{const W=2*D/16-1;return m.at((M[0]+M[1])/2+W*((M[1]-M[0])/2+G),S+E+P*(1-W*W),_)});for(const[E,_,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,A(E,G,G),A(_,G,G)),c(n,A(E,0,G),A(E,G,G)),c(n,A(_,0,G),A(_,G,G))},g=(m,M,S,P)=>{const A=(_,G,T)=>new tt(...m.at(_,T,G));w(n,m,M[0],M[1],0,P+.03,S[0]-.09,S[0]),w(l,m,M[0]-.01,M[1]+.01,0,P+.04,S[0],S[0]+.02);for(const _ of[S[0]+.08,S[1]]){$t(r,A(M[0],P,_),A(M[1],P,_),.011);for(const G of M)$t(r,A(G,0,_),A(G,P,_),.011)}const E=Math.round((M[1]-M[0])/.1);for(let _=0;_<=E;_++){const G=M[0]+(M[1]-M[0])*_/E;$t(r,A(G,P,S[0]+.02),A(G,P,S[1]),.007)}},b=(m,M,S)=>{w(n,m,M-.055,M+.055,0,.03,S-.05,S+.42),w(x,m,M-.06,M+.06,.06,.18,S+.04,S+.28);for(const P of[-.065,.05])for(const A of[.055,.17])w(n,m,M+P,M+P+.015,A,A+.015,S+.02,S+.3);w(n,m,M-.08,M+.08,.03,.2,S+.28,S+.32),w(n,m,M-.045,M+.045,.07,.165,S+.32,S+.38),w(n,m,M-.075,M+.075,.03,.195,S,S+.035)};for(const m of Vf){const M=n1(m.corners),S=m.from??0,P=(k=m.panels)==null?void 0:k[0],A=_=>P&&_.opening[3]<P.y[1]?P.out:0,E=m.openings.filter(_=>!A(_));if(e.seed=.4,i(e,M,[[S,-.02],[M.len,-.02],[M.len,m.top],[S,m.top]],0,E.map(f)),w(e,M,S,M.len,-.28,-.005,Math.max(5.6,...m.openings.map(_=>_.opening[3]+.04)),m.top-.001),P){const _=m.openings.filter(D=>A(D)>0),[G,T]=P.u;i(e,M,[[G,P.y[0]],[T,P.y[0]],[T,P.y[1]],[G,P.y[1]]],P.out,_.map(f)),c(e,[M.at(T,P.y[0],0),M.at(T,P.y[1],0),M.at(G,P.y[1],0),M.at(G,P.y[0],0)],[M.at(T,P.y[0],P.out),M.at(T,P.y[1],P.out),M.at(G,P.y[1],P.out),M.at(G,P.y[0],P.out)]);for(const D of P.bands)w(n,M,G,T+.05,0,P.out+.05,D,D+.05),w(n,M,G,T+.03,0,P.out+.025,D-.035,D)}for(const _ of m.openings){const G=A(_),T=Tn.recess,D=[...f(_),f(_)[0]],W=G?G-.012:T;c(e,D.map(([q,j])=>M.at(q,j,G)),D.map(([q,j])=>M.at(q,j,G-W))),h({len:M.len,at:(q,j,R)=>M.at(q,j,R+G)},_,W)}if(m.windowHood){const{u:[_,G],y:T,cornice:D,top:W}=m.windowHood,q=m.openings[0].opening;for(const[C,V]of[[_,q[0]-.03],[q[1]+.03,G]])w(n,M,C,V,0,.06,T[0],T[1]);w(n,M,_,G,0,.06,q[3]+.05,T[1]),w(n,M,_-.04,G+.04,0,.1,T[1],T[1]+.05),w(n,M,_-.03,G+.03,0,.05,T[1]+.05,D),w(n,M,_-.17,G+.17,0,.22,D,D+.05);const j=(C,V)=>M.at(C,D+.05,V),R=(C,V)=>M.at(C,W,V);c(n,[j(_-.13,0),j(_-.13,.18),j(G+.13,.18),j(G+.13,0)],[R(_,0),R(_,.05),R(G,.05),R(G,0)]),w(n,M,_-.02,G+.02,0,.08,W,W+.04)}if(m.awning){const{u:[_,G],y:T,drop:D,out:W}=m.awning,q=(P==null?void 0:P.out)??0;w(n,M,_,G,q,q+.12,T-.02,T+.08);const j=(C,V,O)=>M.at(C,O,V);c(u,[j(_,q+.04,T),j(G,q+.04,T)],[j(_,q+W,T-D*.5),j(G,q+W,T-D*.5)]);const R=Array.from({length:57},(C,V)=>_+(G-_)*V/56);c(u,R.map(C=>j(C,q+W,T-D*.5)),R.map((C,V)=>j(C,q+W,T-D*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(m.column){const{u:_,y:[G,T]}=m.column,D=W=>new tt(...M.at(_,W,.02));$t(n,D(G),D(T-.1),.085,.075,14);for(const[W,q]of[[0,.1],[T-G-.16,.095],[T-G-.08,.115]])$t(n,D(G+W),D(G+W+.05),q,q,14)}m.sill&&w(l,M,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const _ of m.doorHoods??[]){p(M,_.u,_.y,_.rise);const G=m.openings[m.openings.length-1].opening;for(const[T,D]of[[_.u[0]+.06,G[0]-.04],[G[1]+.04,_.u[1]-.06]])w(n,M,T,D,0,.045,Tn.patio,_.y+.02)}for(const _ of m.railings??[])g(M,_.u,_.y,_.out);if(m.cornice){const{u:[_,G],y:T,out:D}=m.cornice;for(const[W,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])w(n,M,_,G,0,D+q-.06,T+W,T+W+.06)}for(const[_,G]of m.lanterns??[])b({len:M.len,at:(T,D,W)=>M.at(T,D,W+((P==null?void 0:P.out)??0))},_,G)}for(const m of Tn.steps){const M=n1(m.corners);i(e,M,[[0,-.02],[M.len,-.02],[M.len,m.top],[0,m.top]],0);const S=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,M.len]:[0,1.2];w(e,M,S[0],S[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,M],top:S,over:P}=Tn.corner,A=n1([54,52]);w(e,A,m,M,-2.1,-.004,-.02,S-.002),w(e,A,m,M,-4.2,-2.1,P.y,S-.002)}{const m=Tn.balcony,M=n1(m.corners),[S,P]=m.u,A=(N,$,U)=>new tt(...M.at(N,$,U)),E=-.68;w(n,M,S,P,E,m.out+.06,m.deck[0],m.deck[1]),w(n,M,S-.02,P+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)w(s,M,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),w(s,M,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),w(s,M,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);w(s,M,S-.05,P+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),w(s,M,S,P,m.out-.09,m.out-.01,m.rail-.06,m.rail),w(s,M,S,P,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=S+.13;N<P-.05;N+=.135)w(s,M,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[S+.03,P-.03]){w(s,M,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),w(s,M,N-.05,N+.05,E,m.out,m.beam,m.beam+.13);for(let $=.1;$<m.out-.12;$+=.135)w(s,M,N-.02,N+.02,$,$+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)$t(s,A(N,m.braceFoot,E+.03),A(N,m.deck[0]+.02,.1),.05,.05,6);const _=m.roof,[G,T]=_.u,[D,W]=_.eave,q=E-.02,j=Math.hypot(D-q,_.ridge-W),R=(N,$,U)=>M.at(N,U,$),C=.21,V=Math.round((T-G)/C),O=7;for(let N=0;N<V;N++){const $=G+(N+.5)*(T-G)/V;for(let U=0;U<O;U++){const H=U/O,B=(U+1.12)/O,lt=(ht,At)=>A($,W+(_.ridge-W)*ht+At,D+(q-D)*ht);d.seed=(N*7+U*13)%17/17,$t(d,lt(H,.05),lt(Math.min(1,B),.02),.088,.07,10)}}d.quadUV(R(G,D,W),R(T,D,W),R(T,q,_.ridge),R(G,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),d.quadUV(R(T,D,W),R(G,D,W),R(G,q,_.ridge),R(T,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),c(n,[R(G,D-.04,W-.03),R(T,D-.04,W-.03)],[R(G,E,m.beam+.1),R(T,E,m.beam+.1)]),w(n,M,G,T,D-.08,D-.02,W-.09,W);for(const N of[G,T])c(n,[R(N,D-.02,W-.09),R(N,q,W-.09)],[R(N,D-.02,W),R(N,q,_.ridge)]);$t(d,A(G,_.ridge+.03,q+.04),A(T,_.ridge+.03,q+.04),.1,.1,10)}const v=T0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});v.side=uo;const y=T0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(m,M,S,P=!0)=>{if(!M.idx.length)return;const A=new B0(M.build(),S);A.name="MP1-west-"+m,A.castShadow=P,A.receiveShadow=!0,o.add(A)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",s,t.timber),z("glass",a,t.glass,!1),z("iron",r,t.ironBlack),z("tiles",d,y),z("sills",l,t.terracotta),z("awning",u,v),z("lanterns",x,t.glass,!1),o}const z2=new tt,S2=new tt,P2=new tt;function ks(t,o,e,n){const s=(r,d)=>d.set(t.pos[r*3],t.pos[r*3+1],t.pos[r*3+2]),a=s(o,new tt);s(e,z2).sub(a),s(n,S2).sub(a),P2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),z2.cross(S2).dot(P2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Z1(t,[o,e],n,s,a=14,r=0,d=Math.PI*2){const l=t.vertexCount;let u=0;s.forEach(([w,i],c)=>{const[f,h]=s[Math.max(0,c-1)],[p,g]=s[Math.min(s.length-1,c+1)],b=Math.hypot(p-f,g-h)||1,v=(g-h)/b,y=-(p-f)/b;c&&(u+=Math.hypot(w-f,i-h));for(let z=0;z<=a;z++){const k=r+(d-r)*z/a;t.vertex([o+Math.cos(k)*w,n+i,e+Math.sin(k)*w],[Math.cos(k)*v,y,Math.sin(k)*v],(w||.01)*k,u)}});const x=a+1;for(let w=1;w<s.length;w++)for(let i=0;i<a;i++){const c=l+(w-1)*x+i,f=l+w*x+i;s[w-1][0]>0&&ks(t,c,c+1,f),s[w][0]>0&&ks(t,c+1,f+1,f)}}function I2(t,o,e,n,s,a){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,s-.03+Math.sin(f)*.03]}),l=[[0,n],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,n]],u=o.slice(1).map((c,f)=>{const h=o[f],p=Math.hypot(c[0]-h[0],c[1]-h[1]);return[(c[0]-h[0])/p,(c[1]-h[1])/p]}),x=([c,f])=>[-f*a,c*a];let w=0;const i=[];u.forEach((c,f)=>{const h=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),p=[f,f+1].map((g,b)=>{const v=b?u[f+1]:u[f-1],y=x(c),z=v?x(v):y,k=v&&c[0]*v[0]+c[1]*v[1]>.8,m=[y[0]+z[0],y[1]+z[1]],M=2/Math.max(m[0]**2+m[1]**2,.8),S=[m[0]*M,m[1]*M],P=Math.hypot(...m),A=k?[m[0]/P,m[1]/P]:y;return l.map(([E,_],G)=>{const[T,D]=l[Math.max(0,G-1)],[W,q]=l[Math.min(l.length-1,G+1)],j=Math.hypot(W-T,q-D),R=-(q-D)/j,C=(W-T)/j,V=[o[g][0]+S[0]*E,_,o[g][1]+S[1]*E];return{at:V,id:t.vertex(V,[A[0]*R,C,A[1]*R],w+b*h,_)}})});f||i.push(p[0].map(g=>g.at)),f===u.length-1&&i.push(p[1].map(g=>g.at));for(let g=1;g<l.length;g++){const[b,v,y,z]=[p[0][g-1].id,p[1][g-1].id,p[1][g].id,p[0][g].id];ks(t,b,v,y),ks(t,b,y,z)}w+=h}),i.forEach((c,f)=>{const h=f?u[u.length-1]:[-u[0][0],-u[0][1]],p=c.map(g=>t.vertex(g,[h[0],0,h[1]],0,g[1]));for(let g=1;g<p.length-1;g++)ks(t,p[0],p[g],p[g+1])})}function Xf(t,o,e,n){const s=o.reduce((w,i)=>w+i[0],0)/o.length,a=o.reduce((w,i)=>w+i[1],0)/o.length,r=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[w,i,c]of r)o.forEach(([f,h],p)=>{const[g,b]=o[(p+o.length-1)%o.length],[v,y]=o[(p+1)%o.length];let z=y-b,k=-(v-g);const m=Math.hypot(z,k);z*(f-s)+k*(h-a)<0&&(z=-z,k=-k);const M=Math.sqrt(1-c*c);t.vertex([f-z/m*w,i,h-k/m*w],[z/m*M,c,k/m*M],p*.03,i)});const l=o.length;for(let w=1;w<r.length;w++)for(let i=0;i<l;i++){const c=(i+1)%l,f=d+(w-1)*l,h=d+w*l;ks(t,f+i,f+c,h+i),ks(t,f+c,h+c,h+i)}const u=t.vertex([s,n,a],[0,1,0],0,0),x=d+(r.length-1)*l;for(let w=0;w<l;w++)ks(t,u,x+w,x+(w+1)%l)}function Ne(t,o,e,n,s,a,r,d){t.obox(...ct(o,(e+n)/2,(s+a)/2),o.ax,o.az,n-e,a-s,r,d)}function Qo(t,o,e,n,s,a=0){const r=e/2+a,d=o+n+a,l=(r*r+s*s)/(2*s),u=Math.asin(r/l);return[[t-r,o],...Array.from({length:15},(x,w)=>{const i=-u+2*u*w/14;return[t+Math.sin(i)*l,d-l+Math.cos(i)*l]}),[t+r,o]]}function Zf(t,o,e,n,s){const a=e/2,r=(a*a+n*n)/(2*n),d=Math.asin(a/r),l=u=>Array.from({length:17},(x,w)=>{const i=-d+2*d*w/16;return[t+Math.sin(i)*u,o-r+Math.cos(i)*u]});return[...l(r),...l(r+s).reverse()]}function sr(t,o,e,n,s,a,r,d){const u=[[s,s+.1],...d?[[d-.045,d+.045]]:[],[a-.06,a]];for(const[w,i]of[[e,e+.055],[n-.055,n]])Ne(t,o,w,i,r,r+.035,s,a);for(const[w,i]of u)Ne(t,o,e+.055,n-.055,r+.003,r+.035,w,i);const x=(w,i,c)=>{const[f,h]=ct(o,w,i);return[f,c,h]};for(let w=1;w<u.length;w++){const i=u[w-1][1],c=u[w][0],f=Math.round((c-i)/.046),h=(c-i)/f;for(let p=0;p<f;p++){const g=i+p*h,b=e+.055,v=n-.055;t.quad(x(v,r+.006,g),x(b,r+.006,g),x(b,r+.03,g+h*1.05),x(v,r+.03,g+h*1.05)),t.quad(x(v,r+.016,g-.011),x(b,r+.016,g-.011),x(b,r+.006,g),x(v,r+.006,g))}}}function Kf(t,o,e,n){const{frame:s,width:a,depth:r}=v3,d=Ze+2.72,l=.27,u=z=>6.09+.56*z,x=(z,k,m,M)=>[[z,m],[k,m],[k,M],[z,M]],w=(z,k,m)=>{const[M,S]=ct(s,z,k);return[M,m,S]};function i(z,k,m,M,S,P){const _=Array.from({length:z},(T,D)=>a*(D+.5)/z),G=_.map(T=>Qo(T,S,.91,P,.14));qe(t,s,k,k+.26,x(0,a,m,M),G);for(const T of _){qe(o,s,k+.14,k+.19,Qo(T,S,.91,P,.14,.01));for(const[D,W]of[[T-.91/2,T-.005],[T+.005,T+.91/2]])sr(o,s,D,W,S+.01,S+P-.14,k+.1,S+P*.52)}}i(2,0,-.02,d-.18,Ze,2.14),i(3,l,d-.02,u(l)-.035,d+.035,2.6),qe(t,s,-.22,r+.12,x(-.025,a+.025,d-.21,d)),qe(t,s,-.265,-.205,x(-.06,a+.06,d-.11,d-.035));const c=Z0(ct(s,a,0),[s.cx,s.cz]);for(const z of[0,a-.105])qe(t,c,z,z+.105,[[.02,d],[l+.02,d],[l+.02,u(l)],[.02,u(.02)]]);qe(t,c,-.08,.06,x(l,1.05,d-.02,u(l)-.055));for(const z of[.11,a/2,a-.11])qe(o,c,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){qe(o,s,f-.038,f+.038,x(.055,a-.055,z,z+.055));for(const k of[.09,a-.09])Ne(o,s,k-.032,k+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const k=.09+(a-.18)*z/24,m=z%8===0,M=m?.043:.022;Ne(o,s,k-M,k+M,f-M,f+M,m?d:d+.13,m?u(f)-.12:d+1.02)}const h=-.34,p=(z,k,m,M,S,P)=>qe(o,c,m,M,[[z,u(z)+P-S],[k,u(k)+P-S],[k,u(k)+P],[z,u(z)+P]]);p(h,l+.035,-.09,a+.09,.085,0),p(f-.065,f+.065,.015,a-.015,.12,-.08),qe(t,s,h-.025,h+.02,x(-.1,a+.1,u(h)-.09,u(h)+.01));const g=e.seed;e.seed=n;const b=16,v=2,y=(l-h)/v;for(let z=0;z<b;z++){const k=(a+.18)*(z+.5)/b-.09;for(let m=0;m<v;m++){const M=(S,P,A)=>{const E=Math.PI*P/8,_=(S?.088:.111)-A,G=h+m*y+(S?y+.012:-.053);return w(k-_*Math.cos(E),G,u(G)+.003+_*Math.sin(E))};for(let S=0;S<8;S++)e.quad(M(!1,S,0),M(!0,S,0),M(!0,S+1,0),M(!1,S+1,0)),e.quad(M(!1,S,0),M(!1,S+1,0),M(!1,S+1,.016),M(!1,S,.016)),m===0&&e.quad(M(!1,S,.016),M(!1,S+1,.016),M(!0,S+1,.016),M(!0,S,.016))}}e.seed=g}const Jf=0,zc=1,Qf=2,tu=3,Sc=4,Pc=5,_2=6,ar=[];function eu(t,o,e){return ll(t,o)?(ar.push({p:t,q:o,height:e}),!0):!1}function Ic(t,o,e,n){const s=r=>n*z0(o,...r)[1]-e-.02,a=[];for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+1)%t.length],u=s(d),x=s(l);if(u>=0&&a.push(d),u*x<0){const w=u/(u-x);a.push([d[0]+(l[0]-d[0])*w,d[1]+(l[1]-d[1])*w])}}return a}function ou(t){const o=new ro;o.name="NP1-gateway-patio";const e=new W0,n=new W0,s=new W0,a=new W0,r=new W0,d=new W0,l=new W0;n.horizontal(_1,.012);for(const g of[_e,un])n.horizontal(g.outline,.008);n.horizontal(uh(_e),Ze),s.horizontal(Ic(un.outline,fn,pn.width/2,-1),un.rise+.012);for(const g of rl(_e)){const b=Qa(_e),v=_e.face.thickness,y=[...d1(g,b*(v-.02)),...d1(g,b*1.12).reverse()],z=Ic(y,fn,Un.across,1),k=Math.sign(z0(nr,...g[0])[1]);s.horizontal(Ic(z,nr,kn.width/2,k),Ze+.012)}u(fn,pn.stair.risers,pn.stair.tread,pn.width,0),u(nr,kn.risers,kn.tread,kn.width,.01);for(const g of[_e,un])for(const b of nu(g))g===_e&&Math.hypot(b[0][0]-g.outline[1][0],b[0][1]-g.outline[1][1])<.001&&(b[0]=ct(fn,.025,Un.across)),I2(e,b,g.face.thickness,-.03,lc(g),Qa(g));{const{r:g,across:b,front:v,back:y}=Un,z=v+g,k=lc(_e),m=(P,A)=>ct(fn,P,b+A),M=e.vertexCount,S=Array.from({length:17},(P,A)=>m(z-g*Math.sin(A*Math.PI/16),-g*Math.cos(A*Math.PI/16)));Xf(e,[...S,m(y,g),m(y,-g)],-.03,k);for(let P=3*M;P<e.pos.length;P+=3){const A=z0(fn,e.pos[P],e.pos[P+2])[0];if(A>=z||e.pos[P+1]<0)continue;const E=Math.min(1,(z-A)/g),_=Math.sqrt(1-E*E);e.pos[P+1]-=g*(1-_);const G=new tt(e.nor[P],e.nor[P+1],e.nor[P+2]),T=E/Math.max(_,.01);G.set(G.x-T*G.y*fn.ax,G.y,G.z-T*G.y*fn.az).normalize(),e.nor[P]=G.x,e.nor[P+1]=G.y,e.nor[P+2]=G.z}}{const g=xs,[b,v,y,z]=g.outline,k=g.face.thickness;I2(e,[b,v],k,-.03,lc(g),Qa(g));const m=d1([b,v],Qa(g)*(k-.02)),M=g.rise+.012;s.horizontal([...m,y,z],M);for(const[S,P]of[[m[1],y],[y,z],[z,m[0]]])e.quad([S[0],-.03,S[1]],[P[0],-.03,P[1]],[P[0],M,P[1]],[S[0],M,S[1]])}_e.edges.forEach((g,b)=>{if(g.kind!=="end"||g.open||b===kn.edge)return;const{a:v,b:y,n:z}=di(_e,b),k=_e.face.thickness;e.obox((v[0]+y[0])/2+z[0]*k/2,(v[1]+y[1])/2+z[1]*k/2,(y[0]-v[0])/Math.hypot(y[0]-v[0],y[1]-v[1]),(y[1]-v[1])/Math.hypot(y[0]-v[0],y[1]-v[1]),Math.hypot(y[0]-v[0],y[1]-v[1]),k,-.03,Ze-.004)});for(const{p:g,q:b,height:v}of ar)!il(g,b)&&!yr.some(y=>fa(y,g)&&fa(y,b))&&qe(e,Z0(g,[b[0]-g[0],b[1]-g[1]]),0,.2,Es(0,Math.hypot(b[0]-g[0],b[1]-g[1])+.15,-.02,v));yr.forEach(x),Kf(e,a,l,zc);for(const g of Hc)i(g);function u(g,b,v,y,z){const k=y/2-z,m=Ze/b,M=(b-1)*v,S=.055;for(let P=0;P<b;P++){const A=P*v,E=m*(P+1),_=P===b-1,G=g===fn&&P===0,T=_?M+.001:A+v+.02,D=Array.from({length:9},(q,j)=>[A-.022-.012*Math.sin(j*2.7+P*1.9)-(j%8?0:-.014),-k+2*k*j/8]);if(G){const q=[[T,-k],[.21,-k-.055],[.105,-k-.12]];for(let R=0;R<=6;R++){const C=Math.PI*R/12;q.push([.068-.085*Math.sin(C),-k-.065-.085*Math.cos(C)])}D.unshift(...q);const j=[...D,[T,k]].map(([R,C])=>ct(g,R+.012,C));for(let R=1;R<j.length;R++){const[C,V]=j[R-1],[O,N]=j[R];e.quad([C,-.03,V],[O,-.03,N],[O,E-S,N],[C,E-S,V])}n.horizontal([[.22,-k],[-.11,-k],[-.11,-k-.28],[.22,-k-.28]].map(([R,C])=>ct(g,R,C)),.014)}else Ne(e,g,A,_?M+.05:M,-k,k,P?m*P-.01:-.03,E-S);const W=[...D,[T,k],...G?[]:[[T,-k]]].map(([q,j])=>ct(g,q,j));n.horizontal(W,E),G&&n.horizontal(W,E-S,!1);for(let q=0;q<(G?D.length:D.length-1);q++){const[j,R]=[W[q],W[q+1]];n.quad([j[0],E-S,j[1]],[R[0],E-S,R[1]],[R[0],E,R[1]],[j[0],E,j[1]]),n.quad([R[0],E-S,R[1]],[j[0],E-S,j[1]],[j[0],E,j[1]],[R[0],E,R[1]])}}}function x(g,b){const{length:v,door:y}=g,{ax:z,az:k,cx:m,cz:M,ox:S,oz:P}=g.frame,A=Z0([S-m*y1,P-M*y1],[z,k]),E=ar.find(B=>fa(g,B.p)&&fa(g,B.q)),_=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),G=.34,T=Math.min(0,...ar.filter(B=>fa(g,B.p)&&fa(g,B.q)).map(B=>z0(A,...B.p)[0])),D=Ze+3.88,W=g.windows.map(B=>({...B,height:1.36,rise:.17})),q=W.map(B=>Qo(B.at,D,B.width,B.height,B.rise));let j=Ze,R=0;y&&(R=z0(A,...y.at)[0],j=Ze+(y.step??0),q.push(Qo(R,j,y.width,y.height,y.rise))),qe(e,A,0,G,Es(T,v,-.02,_),q),Ne(e,A,T,v,-.03,G+.02,_,_+.05);for(const B of W){const[lt,ht,At]=[B.at-B.width/2,B.at+B.width/2,D+B.height-B.rise];qe(a,A,.11,.16,Qo(B.at,D,B.width,B.height,B.rise,.01));for(const[Ft,Bt]of[[lt,B.at-.004],[B.at+.004,ht]])sr(a,A,Ft,Bt,D+.01,At+.02,.07,D+.6);l.seed=zc,Ne(l,A,lt-.06,ht+.06,-.03,.1,D-.025,D)}if(W.length===2){const B=(W[0].at+W[1].at)/2,lt=ct(A,B,.015);Z1(e,lt,D,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),Ne(e,A,B-.085,B+.085,-.075,.03,D+1.05,D+1.11)}if(!y)return;const C=W.length===1,V=C?-.12:0,O=y.lanterns.map(B=>R-B);if(C){const B=Math.min(...O)-.2,lt=Math.max(...O)+.2,ht=W[0];qe(e,A,V,0,Es(B,lt,-.02,D-.1),[Qo(R,j,y.width,y.height,y.rise)]);for(const[Bt,h0,Mt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])qe(e,A,V-Mt,.004,Es(B-Mt,lt+Mt,D+Bt,D+h0));const At=ht.width/2,Ft=D+ht.height;qe(e,A,-.045,0,Es(ht.at-At-.13,ht.at+At+.13,D-.04,Ft+.52),[Qo(ht.at,D,ht.width,ht.height,ht.rise)]);for(const[Bt,h0,Mt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])qe(e,A,-.045-Mt,.004,Es(ht.at-At-.13-Mt,ht.at+At+.13+Mt,Ft+Bt,Ft+h0))}y.surround&&qe(e,A,-.04,0,Qo(R,Ze,y.width,y.height,y.rise,y.surround),[Qo(R,j,y.width,y.height,y.rise)]),y.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([B,lt],ht)=>qe(e,A,-.04-B,0,Zf(R,j+y.height+(y.surround??0)+.1+lt,y.hood+ht*.05,y.rise,ht===2?.045:.052)));const N=R-y.width/2,$=R+y.width/2,U=j+y.height-y.rise,H=.2;if(y.leaves==="louvred"){qe(a,A,H,H+.05,Qo(R,j,y.width,y.height,y.rise,.01));for(let B=0;B<4;B++)sr(a,A,N+y.width*B/4+.003,N+y.width*(B+1)/4-.003,j+.015,U+.02,H-.04,j+.96);Ne(a,A,N,$,H-.045,H,U+.02,U+.06)}else{qe(d,A,H+.06,H+.1,Qo(R,j,y.width,y.height,y.rise,.01)),qe(r,A,H,H+.055,Qo(R,j,y.width,y.height,y.rise,.01),[Es(N+.08,$-.08,j+.005,U-.05)]);for(const[B,lt]of[[N+.08,R-.004],[R+.004,$-.08]]){for(const[ht,At]of[[B,B+.085],[lt-.085,lt]])Ne(r,A,ht,At,H+.012,H+.06,j+.02,U-.05);for(const[ht,At]of[[j+.02,j+.3],[j+.95,j+1.01],[U-.14,U-.05]])Ne(r,A,B,lt,H+.016,H+.06,ht,At)}l.seed=Pc;for(const B of[R-.05,R+.05])Ne(l,A,B-.012,B+.012,H-.03,H+.012,j+.98,j+1.1);for(const B of[-1,1]){const lt=ct(A,B<0?N+.045:$-.045,H-.02),ht=ct(A,B<0?N+.19:$-.19,V-.16),At=Z0(B<0?lt:ht,B<0?[ht[0]-lt[0],ht[1]-lt[1]]:[lt[0]-ht[0],lt[1]-ht[1]]),Ft=Math.hypot(ht[0]-lt[0],ht[1]-lt[1]),Bt=Z0(ct(At,Ft,0),[-At.ax,-At.az]);for(const h0 of[At,Bt])sr(r,h0,0,Ft,j+.015,U-.04,-.04,j+.86);Ne(r,At,.01,Ft-.01,-.005,.005,j+.015,U-.04)}}if(y.step){const B=y.width/2+.08;Ne(e,A,R-B,R+B,-.34,.02,Ze-.01,j-.03),l.seed=Jf,Ne(l,A,R-B-.01,R+B+.01,-.36,H+.05,j-.03,j+.006)}for(const B of O)w(A,B,C&&B>Math.min(...O)-.2?V:0,Ze+1.62);b===0&&Z1(e,ct(A,v-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function w(g,b,v,y){const z=ct(g,b,v-.115);Ne(e,g,b-.03,b+.03,v-.08,v,y+.06,y+.12),Ne(e,g,b-.045,b+.045,v-.015,v,y-.12,y+.2),Z1(e,z,y,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=Pc;for(let k=0;k<8;k++){const m=(k+.5)*Math.PI/4;l.obox(z[0]+Math.cos(m)*.0705,z[1]+Math.sin(m)*.0705,-Math.sin(m),Math.cos(m),.024,.008,y-.12,y+.1)}}function i(g){const b=Z0(g.at,dl(g.turn??0)),v=Ze,y=(k,m,M)=>{const[S,P]=ct(b,k,m);return new tt(S,v+M,P)},z=(k,m,M,S)=>{const[P,A,E,_]=[k,m,M,S].map(G=>[G.x,G.y,G.z]);l.quad(P,A,E,_),l.quad(_,E,A,P)};if(g.kind==="dining-set"){const k=za.length/2,m=za.width/2;for(let S=0;S<7;S++){const P=-m+za.width*S/7+.0025,A=-m+za.width*(S+1)/7-.0025;l.seed=tu+S*.05,Ne(l,b,-k,k,P,A,v+.713,v+.74);const E=(_,G)=>y(_,G,.713).toArray();l.quad(E(-k,P),E(k,P),E(k,A),E(-k,A))}l.seed=Sc;for(const S of[-m+.09,m-.09])Ne(l,b,-k+.05,k-.05,S-.02,S+.02,v+.66,v+.714);for(const S of[-k+.08,k-.08]){Ne(l,b,S-.02,S+.02,-m+.09,m-.09,v+.66,v+.714);for(const P of[-m+.09,m-.09])Ne(l,b,S-.025,S+.025,P-.025,P+.025,v,v+.714)}const M=(g.seats??6)/2;for(const S of[-1,1])for(let P=0;P<M;P++){const A=(P-(M-1)/2)*.6,E=T=>S*(m+.06+T),_=.24,G=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let T=1;T<G.length;T++){const[D,W]=G[T-1],[q,j]=G[T];l.seed=_2,z(y(A-_+.02,E(D),W),y(A+_-.02,E(D),W),y(A+_-.02,E(q),j),y(A-_+.02,E(q),j)),l.seed=Sc;for(const R of[-_,_])$t(l,y(A+R,E(D),W),y(A+R,E(q),j),.013)}l.seed=Sc,$t(l,y(A-_,E(.56),.95),y(A+_,E(.56),.95),.013);for(const T of[-_,_])$t(l,y(A+T,E(.02),0),y(A+T,E(.03),.64),.014),$t(l,y(A+T,E(.5),0),y(A+T,E(.4),.42),.014),$t(l,y(A+T,E(0),.64),y(A+T,E(.5),.66),.018)}}else if(g.kind==="wrapped-parasol"){l.seed=Qf,Ne(l,b,-.25,.25,-.25,.25,v,v+.09),Ne(l,b,-.21,.21,-.21,.21,v+.09,v+.14),l.seed=_2;const k=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],m=18,M=([S,P],A)=>Array.from({length:m+1},(E,_)=>{const G=_*2*Math.PI/m,T=P*(1+.1*Math.sin(G*5+A*.5)+.05*Math.sin(G*3-A));return y(Math.cos(G)*T,Math.sin(G)*T,S)});for(let S=1;S<k.length;S++){const P=M(k[S-1],S-1),A=M(k[S],S);for(let E=0;E<m;E++)z(P[E+1],P[E],A[E],A[E+1])}}else if(g.kind==="chiminea"){const k=g.at;l.seed=zc,Z1(l,k,v,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=Pc;for(let A=0;A<3;A++){const E=A*2*Math.PI/3+.4;$t(l,y(Math.cos(E)*.12,Math.sin(E)*.12,.25),y(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const m=Hc.find(A=>A.kind==="dining-set").at,M=Math.hypot(m[0]-k[0],m[1]-k[1]),S=[(m[0]-k[0])/M,(m[1]-k[1])/M],P=Z0([k[0]+S[0]*.205,k[1]+S[1]*.205],[-S[1],S[0]]);qe(l,P,-.03,.03,Qo(0,v+.3,.2,.22,.09))}}const c=T0({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // Clean white render: only the trowel's slight waves and the brush. Solid noise, so rounded pieces stay smooth.
  float fade=1.-smoothstep(.003,.012,length(fwidth(wp)));
  float wave=fbm3(wp*2.3), trowel=fbm3(wp*vec3(4.1,6.3,4.1)+7.), grit=vnoise(wp*70.);
  s.albedo=vec3(.885,.88,.86)*(.965+.05*wave+.03*trowel);
  if(wn.y<-.5) s.albedo*=.55; // little light reaches under a moulding or an arch
  s.rough=.9-.07*trowel;
  s.height=wave*.008+trowel*.005+grit*.0006*fade;
  return s;
}`}),f=T0({key:"gateway-stone",surface:`${Cr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  if(wn.y<.6){ // the broken edge of a tread
    float split=fbm2(vec2(uv.x*7.,wp.y*60.));
    s.albedo=mix(vec3(.17,.14,.11),vec3(.36,.30,.23),split);
    r=.95; h=split*.006;
  }
  s.rough=r; s.height=h;
  return s;
}`}),h=T0({key:"gateway-pieces",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){
    // obox runs U across the top and V along it. Swap on the vertical edges.
    vec2 board=abs(wn.y)>.5 ? uv : uv.yx;
    float grain=fbm2(board*vec2(49.,1.9)+vPSeed*113.);
    s.albedo=vec3(.65,.60,.52)*(.88+.24*grain+.04*n);
    s.rough=.81; s.height=.00035*grain;
    return s;
  }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`}),p=(g,b,v,y=!0)=>{if(!b.idx.length)return;const z=new B0(b.build(),v);z.name="NP1-"+g,z.castShadow=y,z.receiveShadow=!0,o.add(z)};return p("paving",n,f,!1),p("soil",s,t.soilMound,!1),p("white",e,c),p("shutters",a,t.timberDark),p("doors",r,t.timberDark),p("glass",d,t.glass,!1),p("pieces",l,h),o}const Es=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],fa=(t,o)=>{const[e,n]=z0(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function nu(t){const o=[],e=t.edges.map((r,d)=>r.kind==="face"&&!t.openings.some(l=>l.edge===d)),n=e.length,s=e.findIndex((r,d)=>r&&!e[(d+n-1)%n]);let a=!1;for(let r=0;r<n;r++){const d=(s+r)%n;if(!e[d]){a=!1;continue}const{a:l,b:u}=di(t,d);a||o.push([l]),o[o.length-1].push(u),a=!0}return o}const ti=.026,Nl=46,gs=Nl*ti/2;function su(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new P1(e);s.colorSpace=gi;const a=Pr(s,new G0(.95,.94,.89),"W1-letters"),r=[],d=[],l=[];let u=13.21,x=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){u-=.09;continue}n.fillText(c,(x+.5)*116,149,88),o("ironBlack",u-.04,u+.04,.97,.991,1.976,2.15);for(const[h,p]of[[0,1],[1,1],[0,0],[1,0]])r.push(...we(H0(u+(.5-h)*.079,.968,2.063+(p-.5)*.167))),d.push((x+h)*116/1536,p);const f=x*4;l.push(f,f+2,f+1,f+2,f+3,f+1),u-=.085,x++}const w=new To;w.setAttribute("position",new ze(r,3)),w.setAttribute("uv",new ze(d,2)),w.setAttribute("aSeed",new ze(new Array(r.length/3).fill(0),1)),w.setIndex(l),w.computeVertexNormals(),a.side=uo;const i=new B0(w,a);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function au(t,o,e,n){const s=e("ironBlack"),a=e("ironGreen");function r(u,x,w,i){const c=i/2;o("lanternPane",u-c*.82,u+c*.82,x-c*.82,x+c*.82,w,w+i*1.32);for(const h of[-1,1])for(const p of[-1,1]){const g=H0(u+h*c*.78,x+p*c*.78,w),b=H0(u+h*c,x+p*c,w+i*1.35);$t(s,g,b,.01),$t(s,b,H0(u,x,w+i*1.87),.018)}o("ironBlack",u-c*.86,u+c*.86,x-c*.86,x+c*.86,w-.014,w+.014),o("ironBlack",u-c*1.15,u+c*1.15,x-c*1.15,x+c*1.15,w+i*1.31,w+i*1.36);const f=(h,p,g)=>we(H0(u+(h===0||h===3?-p:p),x+(h<2?-p:p),w+i*g));for(let h=0;h<4;h++){const p=(h+1)%4;s.quad(f(p,c*1.15,1.36),f(h,c*1.15,1.36),f(h,.018,1.86),f(p,.018,1.86))}$t(s,H0(u,x,w+i*1.72),H0(u,x,w+i*2.07),.035,.012)}function d(u,x,w,i,c){const f=u-w/2,h=u+w/2;o("painted",f-.055,h+.055,x-.19,x+.08,i-.19,i),o("terracotta",f-.05,h+.05,x-.205,x+.12,i,i+.032),o("painted",f-.07,h+.07,x-.18,x+.08,c,c+.085),o("painted",f-.105,h+.105,x-.21,x+.04,c+.085,c+.14);const p=Math.round(w/.109);for(let g=0;g<=p;g++){const b=f+g*w/p;o("ironGreen",b-.009,b+.009,x-.169,x-.15,i+.03,c)}for(const g of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,h+.012,x-.178,x-.153,g,g+.021);for(const b of[f,h])o("ironGreen",b-.011,b+.011,x-.16,x+.06,g,g+.021)}}n.forEach(({s:u,face:x,width:w,sill:i,head:c},f)=>{if(f)for(const p of[-1,1]){const g=u+p*w*.25;o("timberBench",g-w*.245,g+w*.245,x+.077,x+.122,i,c);for(const b of[-1,1]){const v=g+b*(w*.25-.032);o("timberDark",v-.029,v+.029,x+.047,x+.079,i,c)}for(let b=i+.09;b<c-.05;b+=.055)o("timberDark",g-w*.25+.061,g+w*.25-.061,x+.064,x+.08,b,b+.043)}if(!f){o("timberBench",u-.405,u+.405,x+.092,x+.122,i,c),o("timber",u-.322,u+.322,x+.07,x+.092,i+.092,c-.1),o("timberBench",u-.295,u+.295,x+.062,x+.07,i+.123,c-.128);for(const g of[-1,1]){const b=u+g*.37;o("timberDark",b-.036,b+.036,x+.035,x+.1,i,c)}for(let g=0;g<48;g++){const b=u-.48+g*.02;o("painted",b,b+.02,x-.064,x+.014,i-.15-.045*Math.sin(Math.PI*(g%12)/12),i)}o("terracotta",u-.5,u+.5,x-.052,x+.119,i-.044,i+.011);for(const g of[-1,1]){const b=u+g*(w/2+.055);o("painted",b-.055,b+.055,x-.047,x+.02,i-.14,c+.043)}const p=[[u-gs,c]];for(let g=0;g<Nl;g++){const b=g*ti-gs,v=u+((g+1)*ti-gs),y=2.59+.122*Math.cos(5.1*b);p.push([u+b,y],[v,y]),o("painted",u+b,v,.804,1.32,y-.006,y+.065),o("coping",u+b,v,.846,.99,y-.043,y-.005)}p.push([u+gs,c]),qe(e("stucco"),$s,.985,1.26,p);return}o("stucco",u-w/2,u+w/2,x,x+.047,i,i+.49),o("stucco",u-w/2,u+w/2,x,x+.047,c-.23,c),o("terracotta",u-w/2,u+w/2,x-.02,x+.06,i+.49,i+.515),o("stucco",u-w/2-.035,u+w/2+.035,x-.148,x+.005,0,i-.19),o("painted",u-w/2-.05,u+w/2+.05,x-.175,x-.14,0,.756),d(u,x,w,i,c),o("timberDark",u-.48,u+.48,x-.011,x+.025,4.18,5.54),d(u,x,.96,4.18,5.54);const h=u+.99;o("ironBlack",h-.05,h+.05,x-.045,x+.02,2.42,2.86),$t(s,H0(h,x,2.56),H0(h,x-.45,2.56),.017);for(let p=0;p<22;p++){const g=b=>H0(h,x-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));$t(s,g(p*.237),g((p+1)*.237),.008)}for(const p of[.093,.303]){const g=b=>H0(h,x-p+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)$t(s,g(.3*b),g(.3*(b+1)),.006)}r(h,x-.44,2.565,.225)}),su(t,o);for(const[u,x,w]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",u,x,w-.032,w,3.52,3.6),o("stucco",u,x,w-.12,1.93,6.23,6.36),o("coping",u,x,w-.19,w-.12,6.29,6.36);const i=Math.ceil((x-u)/.166);for(let c=0;c<i;c++){const f=u+(c+.5)*(x-u)/i;$t(e("roof"),H0(f,w-.2,6.39),H0(f,1.95,6.54),.083,.071,10)}}$t(e("painted"),H0(19.63,1.046,.59),H0(19.63,1.046,6.28),.044);for(const u of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,u,u+.029),$t(a,H0(19.63,1.046,u),H0(19.63,1.046,u+.029),.05,.05,10);for(let u=0;u<30;u++){const x=-1.93+u*.031,w=2.02+.14*Math.sin(u*Math.PI/30);o("stucco",8.84,9.16,x,x+.031,1.97,w),o("painted",8.8,9.2,x,x+.031,w-.01,w+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),$t(a,H0(9.58,-1.88,1.05),H0(9.58,-1.88,3.58),.057,.034,10),$t(a,H0(9.58,-1.88,1.05),H0(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let u=0;u<=30;u++){const x=-.905+u*.0314;o("steel",10.046,10.152,x,x+.006,.577,.581)}for(let u=0;u<3;u++)for(let x=0;x<2;x++)o("ironBlack",10.11+u*.06,10.14+u*.06,-1.26+.11*x,-1.17+.11*x,.578,.581);function l(u,x,w,i,c,f){const h=(b,v)=>we(H0(b,v,xa(b)+f)),p=[h(x,i),h(x,c),h(w,c),h(w,i)];e(u).quad(p[0],p[1],p[2],p[3]);const g=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const v=p[b],y=p[(b+1)%4];e(u).quad([v[0],v[1]-g,v[2]],[y[0],y[1]-g,y[2]],y,v)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let u=0;u<19;u++)l("terracotta",8.535+.018*u,8.539+.018*u,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[u,x,w,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=x-i/2,f=x+i/2,h=u-w/2,p=u+w/2;if(l("ironBlack",h,p,c,f,.003),l(u<15?"coping":"ironGreen",h+.012,p-.012,c+.012,f-.012,.005),u>15){for(let g=c+.025;g<f-.018;g+=.016)l("ironBlack",h+.018,p-.018,g,g+.005,.0065);if(u<29)for(let g=h+.025;g<p-.018;g+=.022)l("ironBlack",g,g+.004,c+.018,f-.018,.0075);for(const g of[-.019,.019])l("ironBlack",u-.01,u+.01,x+g-.015,x+g+.015,.009)}else l("ironBlack",u-.013,u+.013,x-.011,x+.011,.007)}}const A2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ru(t,o){const e=new ro;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new W0),n.get(f)}const a=(f,h,p)=>{const[g,b]=f===Lr?xi(h):de(f,h);return[g,p,b]},r=(f,h,p,g,b,v,y)=>{if(f==="coping"){yo(s(f),[a(h,g,y),a(h,b,y),a(p,b,y),a(p,g,y)],y-v);return}const[z,k]=de((h+p)/2,(g+b)/2);v>0&&s(f).quad(a(h,g,v),a(p,g,v),a(p,b,v),a(h,b,v)),s(f).obox(z,k,$s.ax,$s.az,p-h,b-g,v,y)};function d(f,h,p,g=!0){const b=new B0(h.build(),p);b.name=f,b.receiveShadow=!0,b.castShadow=g,e.add(b)}const l=new W0;for(let f=1;f<Aa.length;f++){const[h,p]=Aa[f-1],[g,b]=Aa[f],v=f===4?1.12:1.03;l.quad(a(h,-v,p),a(h,v,p),a(g,v,b),a(g,-v,b));for(const y of[-1,1]){if(y<0&&h===10.1)continue;const z=v*y,k=[a(h,z,0),a(g,z,0),a(g,z,b),a(h,z,p)];y<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const u=s("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),u.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function x(f,h,p,g){u.quad(a(f,h,0),a(f,p,0),a(f,p,g),a(f,h,g))}x(2,-1.03,1.03,.85),x(11.5,-1.12,-1.5,.57),x(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const h=f<0?-1.08:.99,p=h+.09,g=s("painted"),b=xa(2)+.023,v=xa(6.4)+.023;g.quad(a(2,h,b),a(2,p,b),a(6.4,p,v),a(6.4,h,v));for(const[y,z,k]of[[2,6.4,p],[6.4,2,h]])g.quad(a(y,k,0),a(z,k,0),a(z,k,xa(z)+.023),a(y,k,xa(y)+.023));g.quad(a(2,h,0),a(2,p,0),a(2,p,b),a(2,h,b)),g.quad(a(6.4,p,0),a(6.4,h,0),a(6.4,h,v),a(6.4,p,v))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const w=(f,h,p,g)=>({left:de(f,h),right:de(f,p),base:0,top:g});ea(s("painted"),[w(11.5,-.99,-.91,.707),w(24.95,-.99,-.91,.707),w(25.78,-.878,-.758,.8)]),ea(s("soil"),[w(11.5,-1.9,-.94,.69),w(24.95,-1.9,-.94,.69),w(25.78,-1.9,-.82,.69),w(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(f,h,p,g){const{s:b,face:v,width:y,sill:z,head:k}=A2[f],m=b-y/2,M=b+y/2,S=f===0?1.26:1.91;f===0?qe(s("stucco"),$s,v,S,[[h,0],[p,0],[p,g],[b+gs,g],[b+gs,k],[M,k],[M,z],[m,z],[m,k],[b-gs,k],[b-gs,g],[h,g]]):qe(s("stucco"),$s,v,S,[[h,0],[p,0],[p,g],[h,g]],[[[m,z],[M,z],[M,k],[m,k]]]),r("timberDark",m,M,v+.12,v+.18,z,k),f&&r("painted",h,p,v-.05,v,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new B0(new vo(.48,1.05,ms.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(ms.x,ms.soil/2,ms.z),c.receiveShadow=!0,e.add(c),au(e,r,s,A2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var h;f instanceof B0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((h=f.material.map)==null||h.dispose(),f.material.dispose()))})};for(const[f,h]of n)d("W1-"+f,h,t[f]);return e}const Ws=.051;function cu(t){const o=new ro;o.name="Eva-steps",o.position.set(Zo.ox,0,Zo.oz),o.rotation.y=Math.atan2(-Zo.az,Zo.ax);const e=new W0,n=new W0,[s,a]=fe.across;fe.risers.forEach((l,u)=>{const x=fe.risers[u+1]??fe.end,w=.5*(u+1)/fe.risers.length,i=w-Ws;e.box(l,0,s,x,i,a),n.box(l,i,s,l+Ws,w,a),n.quad([l+Ws,i,s],[l+Ws,w,s],[x,w,s],[x,i,s]),n.quad([x,i,a],[x,w,a],[l+Ws,w,a],[l+Ws,i,a]),n.quad([x,i,s],[x,w,s],[x,w,a],[x,i,a])});function r(l,u,x){const w=(h,p)=>e.vertex([h,p,l],[0,0,x],h,p),i=w(0,0),c=w(u,0),f=w(u,.5*u/fe.end);e.tri(i,x>0?c:f,x>0?f:c)}r(-.64,fe.end,-1),r(s,fe.risers[0],1);for(const[l,u]of[[-1.05,-.64],[a,1.05]])e.quad([fe.end,0,l],[fe.end,0,u],[fe.end,.5,u],[fe.end,.5,l]);const d=T0({key:"eva-stone",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(uv*180.);
  float patchy=fbm2(uv*18.);
  float chips=smoothstep(.57,.8,vnoise2(uv*64.)+.12*grit);
  s.albedo=mix(vec3(.105,.098,.083),vec3(.50,.464,.39),patchy)*(.65+.54*grit);
  s.albedo*=1.-.46*chips;
  s.height=.003*patchy+.001*grit-.003*chips;
  s.rough=.92;
  return s;
}`});for(const l of[new B0(e.build(),t.painted),new B0(n.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const Tr=Lc.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),iu="elena-south-lawn-west-wall",Rs=(t,o)=>Z0(t,[o[0]-t[0],o[1]-t[1]]),rr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function as(t){return(o,e,n,s,a,r,d)=>{const[l,u]=ct(t,(e+n)/2,(s+a)/2);o.obox(l,u,t.ax,t.az,Math.abs(n-e),Math.abs(a-s),r,d)}}function _c(t,o,e,n){for(let s=1;s<o.length;s++){const a=o[s-1],r=o[s];as(Rs(a,r))(t,-.012,rr(a,r)+.012,-e/2,e/2,0,n)}}function Ac(t,o,e,n,s=!1,a=!1,r){const d=e/2,l=Math.min(.02,d*.68),u=o.map(([c,f])=>new Me(c,f)),x=[],w=(c,f,h=0)=>{const p=[];r!==void 0&&(h=Math.max(h,r-n));const g=(b,v,y,z)=>p.push(t.vertex([c.x-f.y*b,v>0?v+h:0,c.y+f.x*b],[-f.y*y,z,f.x*y],b,v));g(-d,0,-1,0);for(const b of[-1,1])for(let v=0;v<=5;v++){const y=(b<0?v:5-v)*Math.PI/10;g(b*(d-l+l*Math.cos(y)),n-l+l*Math.sin(y),b*Math.cos(y),Math.sin(y))}g(d,0,1,0),x.push(p)},i=u.length;u.forEach((c,f)=>{const h=c.clone().sub(u[(f+i-1)%i]).normalize(),p=u[(f+1)%i].clone().sub(c).normalize();if(!s&&(f===0||f===i-1)){if(w(c,f===0?p:h,a&&f===0?ce:0),a&&f===0){const z=z0(ne,c.x,c.y)[0],k=p.x*ne.ax+p.y*ne.az;w(c.clone().addScaledVector(p,(xo-z)/k),p,ce)}return}const g=Math.atan2(h.cross(p),h.dot(p));if(Math.abs(g)<.001){w(c,p);return}const b=d+.006,v=c.clone().addScaledVector(h,-b*Math.tan(Math.abs(g)/2)),y=v.clone().addScaledVector(new Me(-h.y,h.x),Math.sign(g)*b);for(let z=0;z<=10;z++){const k=g*z/10,m=v.clone().rotateAround(y,k),M=a&&f===1?ce*z0(ne,m.x,m.y)[0]/xo:0;w(m,new Me(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),M)}}),s&&x.push(x[0]);for(let c=1;c<x.length;c++){const f=x[c-1],h=x[c];for(let p=1;p<f.length;p++)t.tri(f[p-1],f[p],h[p]),t.tri(f[p-1],h[p],h[p-1])}if(!s)for(const c of[x[0].slice().reverse(),x[x.length-1]]){const f=c.map(g=>t.pos.slice(g*3,g*3+3)),h=new tt().subVectors(new tt(...f[1]),new tt(...f[0])).cross(new tt().subVectors(new tt(...f[f.length-1]),new tt(...f[0]))).normalize(),p=f.map(g=>t.vertex(g,[h.x,h.y,h.z],0,g[1]));for(let g=2;g<p.length;g++)t.tri(p[0],p[g-1],p[g])}}function lu(t){const{s:o,o:e}=ps.lamp,n=(a,r)=>ct(Xe,o+a,e+r),s=(a,r,d=16,l=[0,0])=>{const u=r.map(([w,i])=>Array.from({length:d},(c,f)=>{const h=.081+(w-2.802)*.045/.333,p=(f+.5)*2*Math.PI/d,g=d===4?Math.SQRT2:1,[b,v]=n(i*g*Math.cos(p)+l[0]*h,i*g*Math.sin(p)+l[1]*h);return[b,w,v]})),x=(w,i)=>a.horizontal(u[w].map(([c,,f])=>[c,f]),r[w][0],i);x(0,!1);for(let w=1;w<u.length;w++)for(let i=0;i<d;i++){const c=(i+1)%d;a.quad(u[w-1][i],u[w][i],u[w][c],u[w-1][c])}x(u.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const r of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[a,r]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function hu(t,o,e,n,s){const a=new W0;for(const Mt of Tr)a.horizontal(Mt,.098);const r=new B0(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const d=new W0;for(const Mt of Lc.borders){const f0=Mt.id==="cervantes-elena-lawn-1-curb",g0=f0?[Tr[0][3],...Mt.points]:Mt.points;Ac(d,g0,.106,.145,!1,f0)}const l=Lc.regions.find(Mt=>Mt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const Mt of Js.planters)Ac(d,Mt.ring,Mt.wall,Mt.height,!0);const u=Z0(Le.origin,Le.along),x=Le.steps[0],[w,i]=z0(ne,...ct(u,x.width/2+.07,x.back)),c=.235,f=(Le.bed.height-c)*xo/ce;Ac(d,[[5.02,.85],[f,.85],[w,.85],[w,i]].map(([Mt,f0])=>ct(ne,Mt,f0)),.14,c,!1,!0,Le.bed.height);const p=new B0(d.build(),o.lawnLime);p.name="elena-lawn-lime",p.receiveShadow=p.castShadow=!0,e.add(p);const g=(Mt,f0,g0,Ut,Tt)=>{const w0=as(Mt),a0=f0-g0/2,Kt=f0+g0/2,n0=Math.sign(Tt);for(let Zt=0;Zt<10;Zt++){const Y=a0+g0*Zt/10;w0(t.timberDark,Y,Y+g0/10-.004,Tt,Tt+n0*.033,.07,Ut)}for(const Zt of[a0-.09,Kt])w0(t.painted,Zt,Zt+.09,Tt,Tt+n0*.085,0,Ut+.12);w0(t.painted,a0-.1,Kt+.1,Tt,Tt+n0*.12,Ut,Ut+.12),w0(t.terra,a0-.04,Kt+.04,Tt,Tt+n0*.2,0,.1),w0(t.ironB,Kt-.17,Kt-.08,Tt+n0*.03,Tt+n0*.094,1,1.046)};for(const Mt of fr.walls.filter(f0=>f0.id.startsWith("elena-south-")))for(let f0=1;f0<Mt.points.length;f0++){const g0=Mt.points[f0-1],Ut=Mt.points[f0],Tt=Rs(g0,Ut),w0=rr(g0,Ut),a0=Mt.thickness/2,Kt=as(Tt),n0=Mt.id==="elena-south-mouth-patio-wall"&&f0===1,Zt=n0?.765:0,Y=n0?.142:0;if(n0&&Kt(t.painted,0,w0,-a0,a0,0,Y),Kt(t.painted,Zt,w0,-a0,a0,Y,Mt.height),Kt(t.painted,Zt-.025,w0+.025,-a0-.03,a0+.03,Mt.height,Mt.height+.065),n0){const st=a0+.03;t.painted.horizontal([ct(Tt,Zt-.025,-st),ct(Tt,w0+.025,-st),ct(Tt,w0+.025,st),ct(Tt,Zt-.025,st)],Mt.height,!1)}for(const st of Mt.doors){const[rt]=z0(Tt,st.at[0],st.at[1]);rt>0&&rt<w0&&g(Tt,rt,st.width,st.height,-a0)}for(const st of ps.climbers.filter(rt=>rt.wall===Mt.id&&rt.segment===f0-1)){const rt=st.side==="west"?1:-1;s.push({p:ct(Tt,st.from,rt*a0),q:ct(Tt,st.to,rt*a0),n:[rt*Tt.cx,rt*Tt.cz],top:st.height+.24,base:st.height*.46})}if(Mt.id===iu&&f0===1){const st=ps.sign;[...st.plaques].reverse().forEach((rt,it)=>{const[zt,at]=ct(Tt,st.from+st.plaqueWidth/2+it*(st.plaqueWidth+st.gap),-a0);n.push({x:zt,z:at,y:st.y,nx:-Tt.cx,nz:-Tt.cz,text:rt,w:st.plaqueWidth,h:st.plaqueHeight,darkTiles:!0})})}}for(const Mt of ps.facade){const f0=as(Rs(Mt.face[0],Mt.face[1]));for(const g0 of Mt.boxes)f0(t.painted,g0.along[0],g0.along[1],-g0.out[1],-g0.out[0],g0.y[0],g0.y[1])}const b=Js.planters.find(Mt=>Mt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),lu(t);const{wall:v,pergola:y,steps:z}=En,[k,m]=v.points,M=Rs(k,m);_c(t.painted,v.points,v.thickness,v.height),_c(t.painted,v.points,v.thickness+.05,.14),g(M,v.door.along,v.door.width,v.door.height,v.thickness/2);const[S,P]=y.points,A=Rs(S,P),E=rr(S,P),_=as(A),G=y.depth/2,T=y.width/2;for(const Mt of[0,E])_(t.ironG,Mt-T/2,Mt+T/2,-.05,.05,0,y.height),_(t.ironG,Mt-T,Mt+T,-.08,.08,0,.18),_(t.painted,Mt-T,Mt+T,-G,G,y.height-.1,y.height+.04);const D=new ds;D.moveTo(-.1,0),D.quadraticCurveTo(E/2,.36,E+.1,0),D.lineTo(E+.1,.13),D.quadraticCurveTo(E/2,.49,-.1,.13),D.closePath();const W=new Cs(D,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(A.az,A.ax));for(const Mt of[-G,0,G-.094]){const f0=new B0(W,o.painted),[g0,Ut]=ct(A,0,Mt);f0.position.set(g0,y.height,Ut),f0.castShadow=f0.receiveShadow=!0,e.add(f0)}for(let Mt=0;Mt<=12;Mt++){const f0=Mt/12,g0=y.height+.105+.18*(1-(2*f0-1)**2);_(t.timberDark,f0*E-.022,f0*E+.022,-G-.06,G+.06,g0,g0+.05)}const q=wa.planter,j=ei;_c(t.painted,[...j,j[0]],q.wall,q.height),t.coir.horizontal(j,q.height-.025);const R=as(G1);R(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((Mt,f0)=>{const g0=z.risers[f0+1]??z.end,Ut=Vn*(f0+1)/z.count;R(t.painted,Mt,g0,-.41,.41,0,Ut),R(t.terra,Mt+.065,g0,-.39,.39,Ut,Ut+.004)});const C=as(Zo),V=Wn.gatewayAlong,O=Wn.opening/2,N=.51+Wn.height;for(const Mt of[-1,1]){C(t.painted,V-.15,V+.15,Mt*O,Mt*(O+Wn.pierWidth),0,N);for(let f0=0;f0<=9;f0++){const g0=V-.95+f0*.09;C(t.ironG,g0-.01,g0+.01,Mt*.816,Mt*.842,.54,N-.08)}for(const f0 of[.54,.73,1.52,N-.3,N-.1])C(t.ironG,V-.97,V-.12,Mt*.807,Mt*.85,f0,f0+.03)}C(t.painted,V-.15,V+.15,-O-Wn.pierWidth,O+Wn.pierWidth,N,N+Wn.headHeight),C(t.painted,V-.2,V+.2,-O-.33,O+.33,N+Wn.headHeight,N+Wn.headHeight+.07);const $=wa.gateway,[U,H]=$.points,B=Rs(U,H),lt=as(B),ht=Rs(wa.lane.from,wa.lane.to),At=-z0(ht,...U)[1]/(B.ax*ht.cx+B.az*ht.cz),[Ft,Bt]=$.opening.map(Mt=>At+Mt),h0=$.pier;lt(t.painted,0,Ft,-.125,.125,0,$.height),lt(t.painted,Bt,rr(U,H),-.125,.125,0,$.height);for(const Mt of[Ft-h0.width,Bt])lt(t.painted,Mt,Mt+h0.width,-.37/2,h0.depth/2,0,h0.height);lt(t.painted,Ft,Bt,-.125,.125,$.height,h0.height),lt(t.painted,Ft-.46,Bt+.46,-.23,.23,h0.height,h0.height+.1);for(let Mt=0;Mt<14;Mt++)lt(t.ironB,Bt-.042,Bt,.11+Mt*.106,.126+Mt*.106,.05,1.95);for(const Mt of[.05,.88,1.92])lt(t.ironB,Bt-.046,Bt,.11,1.51,Mt,Mt+.04)}const ei=[...wa.planter.ring,...En.cap.ring.slice(1,-1).reverse()];function du(t){const o=O0+.3,e=O0+k1+.12,n=ta/2+.04;for(const{side:s,bays:a}of Ca){const r=(d,l,u,x,w,i,c)=>{const[f,h]=ct(D0,(l+u)/2,s*(x+w)/2);d.obox(f,h,D0.ax,D0.az,u-l,w-x,i,c),i>0&&d.horizontal(Pe(D0,l,u,s*x,s*w),i,!1)};for(const d of a)r(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,Yn-.005,5.8),r(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,Yn);r(t.stucco,.003,1.02,o-.005,O0+1.005,Yn-.005,5.76),r(t.painted,-.32,.035,O0-.115,o+.018,0,.74),r(t.painted,-.33,.048,O0-.126,o+.028,.74,.776)}}const G2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Gc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],fu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:G2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:G2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Gc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Gc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Gc}],uu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function pu(t,o){const e=(n,[s,a])=>{const r=n.to[0]-n.from[0],d=n.to[1]-n.from[1],l=Math.hypot(r,d),u=((s-n.from[0])*r+(a-n.from[1])*d)/l;return u>-.05&&u<l+.05&&Math.abs((s-n.from[0])*d-(a-n.from[1])*r)/l<.12};return fu.find(n=>e(n,t)&&e(n,o))}function mu(t,o,e,n){const s=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),a=[(e.to[0]-e.from[0])/s,(e.to[1]-e.from[1])/s],r=a[0]*o.d[0]+a[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=p=>d+(r?p:-p),u=(p,g,b)=>[o.p[0]+o.d[0]*p+o.n[0]*g,b,o.p[1]+o.d[1]*p+o.n[1]*g],x=(p,g,b,v,y,z,k)=>{const[m,,M]=u((g+b)/2,(v+y)/2,0);p.obox(m,M,o.d[0],o.d[1],Math.abs(b-g),Math.abs(y-v),z,k)},w=(p,g,b,v=[])=>{const y=p.vertexCount,z=[g,...v].flat(),k=[o.n[0],0,o.n[1]];for(const[M,S]of z)p.vertex(u(M,b,S),k,M,S);const m=M=>M.map(([S,P])=>new Me(S,P));for(const[M,S,P]of As.triangulateShape(m(g),v.map(m))){const[A,E,_]=[z[M],z[S],z[P]];(E[0]-A[0])*(_[1]-A[1])-(E[1]-A[1])*(_[0]-A[0])>0?p.tri(y+M,y+P,y+S):p.tri(y+M,y+S,y+P)}},i=p=>Math.min(.24,p*.16),c=(p,g=0)=>{const b=l(p.u),v=p.width/2+g,y=i(p.width),z=[[b-v,p.y],[b+v,p.y]];for(let k=0;k<=14;k++){const m=1-k/7;z.push([b+m*v,p.top+g-y*m*m])}return z},f=p=>l(p)>=0&&l(p)<o.len,h=e.openings.filter(p=>l(p.u)-p.width/2>0&&l(p.u)+p.width/2<o.len);w(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,h.map(p=>c(p)));for(const p of h){const g=c(p),b=l(p.u),v=p.width/2,y=i(p.width);g.forEach(([m,M],S)=>{const[P,A]=g[(S+1)%g.length],E=[u(m,0,M),u(P,0,A),u(P,-.17,A),u(m,-.17,M)];t.painted.quad(E[0],E[1],E[2],E[3]),t.painted.quad(E[3],E[2],E[1],E[0])}),w(p.kind==="window"?t.glass:t.timberDark,g,-.17+.01);const z=m=>p.top-y*((m-b)/v)**2,k=-.17+.02;if(p.kind==="window"){x(t.timberDark,b-.03,b+.03,k,k+.03,p.y,p.top-.01);for(const m of[.28,.54,.8])x(t.timberDark,b-v,b+v,k,k+.025,p.y+(p.top-p.y)*m,p.y+(p.top-p.y)*m+.03);for(const m of[-1,1])x(t.timberDark,b+m*(v+.02)-.02,b+m*(v+.02)+.02,0,.42,p.y+.02,p.top-y),x(t.timberDark,b+m*(v-.03)-.03,b+m*(v-.03)+.03,k,k+.04,p.y,p.top-y);x(t.timberDark,b-v-.05,b+v+.05,0,.09,p.y-.06,p.y)}else{const m=p.width>1.4?4:2,M=p.width/m;for(let S=0;S<m;S++){const P=b-v+S*M+.012,A=P+M-.024,E=Math.min(z(P),z(A))-.03;for(const[_,G]of[[P,P+.055],[A-.055,A]])x(t.timber,_,G,k,k+.04,p.y+.02,E);for(const _ of[p.y+.02,p.y+(E-p.y)*.46,E-.08])x(t.timber,P,A,k,k+.038,_,_+.08);if(p.kind==="door")for(const[_,G]of[[.12,.44],[.55,.94]])x(t.timber,P+.1,A-.1,k,k+.03,p.y+(E-p.y)*_,p.y+(E-p.y)*G);else for(let _=p.y+.13;_<E-.09;_+=.058)x(t.timber,P+.05,A-.05,k+.004,k+.03,_,_+.036)}p.y<.3&&x(t.timberDark,b+.03,b+.06,k+.04,k+.08,1.02,1.12),p.y<.3?x(t.terra,b-v,b+v,-.17,.02,0,p.y+.005):x(t.painted,b-v-.08,b+v+.08,0,.09,p.y-.07,p.y)}if(p.hood){const M=v+.3,S=Array.from({length:17},(P,A)=>{const E=2*A/16-1;return[b+E*M,p.top+.36-y*1.1*E*E]});for(let P=0;P<16;P++)for(const[A,E,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=S[P],[D,W]=S[P+1],q=j=>{t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])};q([u(G,A,T+E),u(D,A,W+E),u(D,A,W+_),u(G,A,T+_)]),q([u(G,0,T+_),u(D,0,W+_),u(D,A,W+_),u(G,A,T+_)]),q([u(G,0,T+E),u(D,0,W+E),u(D,A,W+E),u(G,A,T+E)])}}if(p.rail){const m=p.y,M=v+.12;x(t.painted,b-M,b+M,0,.24,m-.09,m),x(t.ironB,b-M,b+M,.2,.23,m+.93,m+.96);for(let S=b-M;S<=b+M+.01;S+=.115)x(t.ironB,S-.007,S+.007,.208,.222,m,m+.93);for(const S of[-1,1])x(t.ironB,b+S*M-.01,b+S*M+.01,0,.23,m+.93,m+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:p,to:g,top:b}=e.bay,[v,y]=[l(p),l(g)].sort((M,S)=>M-S),z=e.openings.find(M=>M.y<.3&&M.u>p&&M.u<g),k=[[v,0],[v,b],[y,b],[y,0]],m=c(z,.02).slice(2);w(t.stucco,[...k,[l(z.u)+z.width/2+.02,0],...m,[l(z.u)-z.width/2-.02,0]],.09);for(const M of[v,y])for(const S of[!1,!0]){const P=[u(M,0,0),u(M,.09,0),u(M,.09,b),u(M,0,b)];S&&P.reverse(),t.stucco.quad(P[0],P[1],P[2],P[3])}for(const[M,S,P]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])x(t.painted,v-M+.09,y+M-.09,0,M,b+S,b+P)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:p,to:g,floor:b,depth:v}=e.balcony,[y,z]=[l(p),l(g)].sort((T,D)=>T-D);x(t.timberDark,y,z,0,v,b-.1,b),x(t.painted,y-.04,z+.04,0,v+.05,b-.2,b-.1);const k=o.H-.42;for(const T of[y+.07,z-.07]){x(t.timberDark,T-.055,T+.055,v-.13,v-.02,b,k),$t(t.timberDark,new tt(...u(T,.01,b-.95)),new tt(...u(T,v*.62,b-.2)),.05),x(t.timberDark,T-.03,T+.03,0,v-.1,b+.88,b+.94);for(let D=.1;D<v-.15;D+=.125)x(t.timberDark,T-.016,T+.016,D,D+.032,b,b+.88)}x(t.timberDark,y,z,v-.11,v-.04,b+.88,b+.94);for(let T=y+.17;T<z-.12;T+=.125)x(t.timberDark,T-.016,T+.016,v-.09,v-.058,b,b+.88);x(t.timberDark,y,z,v-.14,v,k,k+.14);const m=v+.3,M=k+.16,S=o.H+.02,P=Math.hypot(m,S-M),A=z-y+.3,E=[u(y-.15,m,M),u(z+.15,m,M)],_=[u(z+.15,0,S),u(y-.15,0,S)];t.roof.quadUV(E[1],E[0],_[1],_[0],[A,0],[0,0],[0,P],[A,P]),t.roof.quadUV(E[0],E[1],_[0],_[1],[0,0],[A,0],[A,P],[0,P]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(E[0]),G(E[1]),G(_[0]),G(_[1])),t.soffit.quad(G(_[1]),G(_[0]),G(E[1]),G(E[0])),x(t.eaveClay,y-.15,z+.15,m-.05,m+.03,M-.07,M+.05)}for(const[p,g]of e.lamps){if(!f(p))continue;const b=l(p);x(t.painted,b-.07,b+.07,0,.03,g-.02,g+.34),x(t.lantern,b-.055,b+.055,.04,.15,g+.03,g+.27);for(const z of[-1,1])for(const k of[.035,.145])x(t.painted,b+z*.06-.01,b+z*.06+.01,k,k+.018,g,g+.3);x(t.painted,b-.085,b+.085,.02,.18,g+.29,g+.33),x(t.painted,b-.075,b+.075,.025,.17,g-.02,g+.02);const[v,,y]=u(b,.1,0);n.push({x:v,y:g+.15,z:y,hanging:!1})}}function vu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density);function s(i,c,f,h){const p=c[0]-i[0],g=c[1]-i[1],b=c[2]-i[2],v=Math.hypot(p,g,b);if(v<1e-4)return;const y=Math.min(.25,f*.55/v),z=Math.min(.25,h*.55/v);e(i[0]-y*p,i[1]-y*g,i[2]-y*b,c[0]+z*p,c[1]+z*g,c[2]+z*b,f,h)}const a=un.planting,r=_e.planting;w(Tc(T2(un.outline,-.07),2),un.rise+.09,un.rise+a.height,l0(31701),1),cl.forEach((i,c)=>w(Tc(i,2),Ze+.13,Ze+r.height,l0(31690+c),0));const[d,l,u]=t.deckRow,x=[[d,u-.29],[d,u+.29],[l,u+.29],[l,u-.29]];w(Tc(x,2),.09,.82,l0(31671),0,!0);function w(i,c,f,h,p,g=!1){const b=wu(i,.17),v=b.length,y=9,z=.13,k=H=>{if(H>y-4){const lt=(H-y+4)*Math.PI/6;return[f-z+Math.sin(lt)*z,(1-Math.cos(lt))*z]}const B=H/(y-3);return[c+(f-z-c)*B,(p?.2:.13)*(1-X0.smoothstep(B,0,.45))]},m=(H,B)=>{const[lt,ht]=k(H),[At,Ft]=b[B%v],[Bt,h0]=ir(b,B%v),Mt=.024*Math.sin(At*4.1+lt*3.4)+.02*Math.sin(Ft*6.3-lt*5)+.012*Math.sin((At+Ft)*13+lt*9);return new tt(At-Bt*(ht+Mt),lt+(H?Mt*.8:0),Ft-h0*(ht+Mt))},M=[],S=(H,B,lt)=>M.push(...H.toArray(),...B.toArray(),...lt.toArray()),P=cr(b)>0;for(let H=0;H<y-1;H++)for(let B=0;B<v;B++){const[lt,ht,At,Ft]=[m(H,B),m(H,B+1),m(H+1,B+1),m(H+1,B)];P?(S(lt,At,ht),S(lt,Ft,At)):(S(lt,ht,At),S(lt,At,Ft))}const A=b.map((H,B)=>m(y-1,B));for(const[H,B,lt]of As.triangulateShape(A.map(ht=>new Me(ht.x,ht.z)),[]))(A[B].z-A[H].z)*(A[lt].x-A[H].x)-(A[B].x-A[H].x)*(A[lt].z-A[H].z)>0?S(A[H],A[B],A[lt]):S(A[H],A[lt],A[B]);const E=new To;E.setAttribute("position",new ze(M,3)),E.computeVertexNormals();const _=E.clone(),G=_.getAttribute("position"),T=_.getAttribute("normal");for(let H=0;H<G.count;H++)G.setXYZ(H,G.getX(H)-T.getX(H)*.03,G.getY(H)-T.getY(H)*.03,G.getZ(H)-T.getZ(H)*.03);t.cores.push(_);const D=new xn,W=new tt,q=new tt,j=new tt,R=new tt,C=new tt,V=new tt,O=new Be,N=new G0;for(let H=0;H<M.length;H+=9){D.a.fromArray(M,H),D.b.fromArray(M,H+3),D.c.fromArray(M,H+6),D.getNormal(W);const B=Math.floor(D.getArea()*(g?180:p?640:720)*n+h());for(let lt=0;lt<B;lt++){q.lerpVectors(D.a,D.b,h()).lerp(D.c,1-Math.sqrt(h())),j.set(0,1,0),Math.abs(W.y)>.9&&j.set(1,0,0),j.cross(W).normalize().applyAxisAngle(W,h()*Math.PI);const ht=X0.smoothstep(q.y,c+.15,f),At=h()<.1+.3*ht*(.4+W.y);N.setRGB(I(h,.045,.085),I(h,.13,.215),I(h,.03,.055)).multiplyScalar((.42+.42*ht+.12*p)*(.75+.5*gu(q))),At&&N.multiply(new G0(1.75,1.4,.95));for(const Ft of[-1,1]){R.copy(j).multiplyScalar(Ft).addScaledVector(W,I(h,.18,.75)),R.y+=I(h,-.45,.2)*(1-Math.abs(W.y)),R.normalize(),C.crossVectors(R,W).normalize().applyAxisAngle(R,I(h,-.6,.6)),O.makeBasis(C,R,V.crossVectors(C,R));const Bt=I(h,.045,.074)+I(h,.008,.032)*p;O.scale(V.set(Bt*1.15,Bt,Bt)).setPosition(q),t.hedge.add(O,N.clone().multiplyScalar(I(h,.8,1.2)))}}}for(let H=0;H<Math.abs(cr(b))*26*n;H++){const B=Math.floor(h()*v),lt=m(y-1,B),[ht,At]=ir(b,B),Ft=I(h,-.05,.5),Bt=I(h,.03,.11);for(let h0=0;h0<5;h0++)o(t.hedge,lt.x-ht*Ft,lt.y+Bt*h0/5,lt.z-At*Ft,I(h,-.9,.9),h0*2.4+H,I(h,-.7,.7),I(h,.035,.06),new G0(.1,.2,.05).multiplyScalar(I(h,.6,1.1)))}const $=T2(b,-.22);for(let H=0;H<v;H+=2){const[B,lt]=$[H],[ht,At]=b[(H+1)%v];e(B+I(h,-.04,.04),c-.12,lt+I(h,-.04,.04),(B+ht)/2,c+I(h,.1,.24),(lt+At)/2,I(h,.008,.017),.005)}if(g)return;const U=Math.round(cr(b)*(P?1:-1)*1.6);for(let H=0;H<U;H++){const B=Math.floor(h()*v),lt=h()<.6,ht=m(lt?y-1:y-4,B),[At,Ft]=ir(b,B),Bt=lt?I(h,0,.35):-.03;for(let h0=0;h0<2;h0++)o(t.flower,ht.x-At*Bt,ht.y+(lt?.035:0),ht.z-Ft*Bt,I(h,-.5,.5)+(lt?-1.2:0),Math.atan2(At,Ft),h()*6,I(h,.045,.062),new G0(.68,.018,.022))}}{const i=l0(3167),c=yr.find(S=>{const[P,A]=z0(S.frame,...Va.at);return P>0&&P<S.length&&Math.abs(A)<.6}),[f]=z0(c.frame,...Va.at),h=Va.spread/2,p=(S,P,A)=>{const[E,_]=ct(c.frame,Math.min(S,c.length-.05),-y1-Math.max(.15,P));return[E,A,_]},g=(S,P,A,E,_,G,T)=>{const D=[],W=Math.max(2,Math.round(G/.2));for(let q=0;q<W;q++){const j=E+I(i,-.3,.3),R=G/W;let C=S+Math.sin(j)*R;const V=Math.min(Ze+Va.height,A+Math.cos(j)*R),O=X0.clamp(P+I(i,-.035,.035),.16,.32);Math.abs(C-f)>h&&(C=f+Math.sign(C-f)*h);const N=_*(1-.55*(q+1)/W),$=U=>Math.max(.003,U*(T?1.4:1.18));if(s(p(S,P,A),p(C,O,V),$(_*(1-.55*q/W)),$(N)),[S,P,A,E]=[C,O,V,j*.92],D.push([S,P,A]),T<3&&q&&i()<(T?.55:.7)&&g(S,P,A,E+(i()<.5?-1:1)*I(i,.5,1.15),N*.62,G*I(i,.35,.6),T+1),T>0&&A>Ze+1.7){const U=T===3?5:2;for(let H=0;H<U;H++){const B=p(S+I(i,-.025,.025),P+I(i,0,.025),A+I(i,-.025,.025)),lt=i()*6,ht=i()*6,At=i()*6,Ft=I(i,.055,.09),Bt=new G0(I(i,.06,.12),I(i,.15,.24),I(i,.03,.06));H<Math.round(U*n)&&o(t.leaf,...B,lt,ht,At,Ft,Bt)}}}return D},b=g(f,.2,Ze,-.12,.052,1.7,0);g(...b[2],.42,.036,2.3,1);const v=g(...b[4],-.55,.036,2.2,1),y=Va.spread-(c.length-f),z=(S,P,A)=>p(f-y*S,A,Ze+P);let k=p(...v[4]),m=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([S,P],A)=>{const E=z(S,P,.28+.035*Math.sin(A*2)),_=.031-A*.003;if(s(k,E,m,_),k=E,m=_,A<6){let G=E;for(let T=1;T<=5;T++){const D=z(S+T*.044+I(i,-.036,.036),P+T*(.25-A*.025),I(i,.26,.34));if(s(G,D,.016-T*.002,.014-T*.002),G=D,T>=3)for(let W=0;W<8;W++)o(t.leaf,...G,i()*6,i()*6,i()*6,I(i,.055,.094),new G0(.07,I(i,.13,.22),.045))}}else for(let G=0;G<12;G++){const T=z(S+I(i,-.026,.026),P+I(i,-.038,.038),.3);o(t.bract,...T,i()*6,i()*6,i()*6,I(i,.05,.075),new G0(I(i,.33,.54),.014,.19))}})}}const gu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),cr=t=>t.reduce((o,[e,n],s)=>{const[a,r]=t[(s+1)%t.length];return o+e*r-a*n},0)/2;function ir(t,o){const[e,n]=t[(o+t.length-1)%t.length],[s,a]=t[(o+1)%t.length],r=Math.hypot(s-e,a-n)||1,d=cr(t)>0?1:-1;return[(a-n)/r*d,-(s-e)/r*d]}const T2=(t,o)=>t.map(([e,n],s)=>{const[a,r]=ir(t,s);return[e+a*o,n+r*o]});function Tc(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,s],a)=>{const[r,d]=t[(a+1)%t.length],l=Math.min(.25,.14/Math.hypot(r-n,d-s));return[[n+(r-n)*l,s+(d-s)*l],[r+(n-r)*l,d+(s-d)*l]]});return t}function wu(t,o){const e=t.map(([l,u],x)=>{const[w,i]=t[(x+1)%t.length];return Math.hypot(w-l,i-u)}),n=e.reduce((l,u)=>l+u,0),s=Math.round(n/o),a=[];let r=0,d=0;for(let l=0;l<s;l++){const u=l*n/s;for(;d+e[r]<u;)d+=e[r++];const x=(u-d)/e[r],[w,i]=t[r],[c,f]=t[(r+1)%t.length];a.push([w+(c-w)*x,i+(f-i)*x])}return a}const Vl=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function xu(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const d=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let u=1;u<d;u++)r.beginPath(),r.moveTo(u/d*512,0),r.lineTo(u/d*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let u=0;for(const x of t.split(" ")){const w=x.length*34;r.fillStyle="#14181e",r.fillRect(u,15,w,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(x,u+w/2,50,w-6),u+=w+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const u=512/t.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((x,w)=>{x!==" "&&(r.fillStyle="#181923",r.fillRect(w*u+1,0,u-2,s),r.fillStyle="#fffced",r.fillText(x,(w+.5)*u,s*.54,u-5))})}const l=new P1(a);return l.colorSpace=gi,l.anisotropy=4,l}function Bn(t,o=18){return new Wr(t.map(([e,n])=>new Me(e,n)),o)}const oi=[-.57,-.834];function bu(t,o,e){const n=(i,c,f,h,...p)=>{const g=new ro;g.name=i,g.position.set(c,_i(c,f),f);for(const b of p)b.castShadow=b.receiveShadow=!0,g.add(b);o.add(g),e.push({x:c,z:f,r:h})},s=He.bollards.find(i=>i.id==="np-bollard-east"),a=Bn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),r=Bn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new B0(a,t.ironGreen),new B0(r,t.ceramicWhite));const l=Vl.find(i=>i.id==="o13"),u=new W0;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,f=Math.sin(c),h=-Math.cos(c);u.seed=i/27,u.obox(.22*f,.22*h,-h,f,.039,.028,i%9===0?-.015:.16,.747)}const x=Bn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),w=Bn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+oi[0],l.z+oi[1],.24,new B0(u.build(),t.timberBench),new B0(x,t.ironBlack),new B0(w,t.steel))}function yu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new W0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[l,u,x]of t){const w=x*Math.PI/180,i=Array.from({length:e},(c,f)=>{const h=2*Math.PI*f/e,p=Math.cos(h),g=Math.sin(h),b=p*l/1e3,v=g*l/1e3;return o.vertex([b,u/1e3,v],[p*Math.sin(w),Math.cos(w),g*Math.sin(w)],b,v)});for(let c=0;c<e;c++){const f=(c+1)%e;a.length?(o.tri(a[c],i[c],i[f]),o.tri(a[c],i[f],a[f])):o.tri(n,i[c],i[f])}a=i}for(let l=0;l<e;l++)o.tri(s,a[(l+1)%e],a[l]);const r=T0({key:"elena-lawn-cover",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float r = length(uv);
  float aa = clamp(.55*fwidth(r),.001,.012);
  float collar = smoothstep(.320-aa,.320+aa,r);
  float joint = 1.-smoothstep(.003,.006+aa,abs(r-.320));
  float ribs = min(abs(r-.0625),abs(r-.099));
  float worn = 1.-smoothstep(.003,.005+aa,ribs);
  float grain = (vnoise2(uv*255.)-.5)*(1.-smoothstep(.002,.008,pfwidth(uv)));
  float oxide = vnoise2(uv*19.)*.65+vnoise2(uv*72.)*.35;
  vec3 casting = mix(vec3(.15,.146,.13),vec3(.35,.342,.30),oxide);
  s.albedo = (casting+.115*collar+.09*worn)*(1.+.55*grain)*(1.-.81*joint);
  s.albedo *= 1.-.34*smoothstep(.41,.43,r);
  s.height = .00047*grain+.00035*oxide;
  s.metal = .42-.31*collar;
  s.rough = .74+.12*collar-.16*worn;
  return s;
}`}),d=new B0(o.build(),r);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Mu(t,o){const e=(x,w,i=t.painted)=>{const c=He.furniture.find(h=>h.id===x),f=new B0(w.build(),i);f.name=x+(i===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],_s,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(x,w,i,c,f=!1){const h=i+c*.21;for(const p of[w-.21,w+.21]){for(const g of[h,i-c*.21])x.box(p-.015,0,g-.015,p+.015,g===h?.85:f?.62:.42,g+.015);f&&x.box(p-.02,.62,i-.23,p+.02,.66,i+.23)}x.box(w-.23,.42,i-.23,w+.23,.46,i+.23);for(let p=0;p<4;p++){const g=.515+.097*p;x.box(w-.225,g,h-.016,w+.225,g+.072,h+.016)}}const s=new W0,a=new W0;s.box(-.9,.725,-.45,.9,.755,.45);for(const x of[-1,1]){for(const w of[-.84,.84])s.box(w-.02,0,x*.39-.02,w+.02,.725,x*.39+.02);for(const w of[-.55,0,.55])n(s,w,x*.75,x)}n(a,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",a);const r=new W0,d=new W0;r.box(-.21,0,-.21,.21,.08,.21),r.box(-.023,.08,-.023,.023,2.76,.023),r.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let x=0;x<4;x++){const w=x*Math.PI/2,i=Math.cos(w),c=Math.sin(w),f=(h,p,g)=>[h*i-g*c,p,h*c+g*i];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",r);const u=T0({key:"np-patio-canvas",params:{side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,u)}function ku(t,o){const e=new ro;e.name="props";const n=[],s=[];for(const v of o.signs){const y=v.h??(v.text.length<=3?.18:.22),z=new ur(v.w,y),k=Pr(xu(v.text,v.w,v.darkTiles),new G0(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),m=new B0(z,k);m.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),m.lookAt(v.x+v.nx,v.y,v.z+v.nz),e.add(m)}const a=Bn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=Bn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=Bn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Bn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],x=Bn(u,32),w=x.getIndex().array,i=(u.length-1)*6,c=[],f=[];for(let v=0;v<w.length;v+=i){const y=v+i;c.push(...w.subarray(v,y-6)),f.push(...w.subarray(y-6,y))}x.setIndex(c.concat(f)),x.clearGroups(),x.addGroup(0,c.length,0),x.addGroup(c.length,f.length,1);const h=T0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${j0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${D0.ox},${D0.oz}), vec2(${D0.cx},${D0.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.57,.68,patchiness + .102*south - .25*height);
      vec3 clay = vec3(.25,.067,.032) * (.65 + .49*patchiness + .19*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.11,.94,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),p=(v,y,z,k,m="none",M=!1,S=0)=>{const P=S?new B0(x,[h,t.soil]):new B0(M?d:k?a:r,M?t.ceramicBlue:t.pot);S&&!k&&P.scale.set(.66,.64,.66),P.position.set(v,y+(S?.012*(k?1:.7):.03),z);const A=new B0(l,S?h:t.pot);A.position.set(v,y,z),A.scale.setScalar(k?1:.7),A.receiveShadow=!0,e.add(A),P.rotation.y=v*3.1,P.castShadow=!0,P.receiveShadow=!0,e.add(P);const E=k?.5:M?.55:.31;n.push({x:v,y:y+E+(S&&k?.47-S*.055:k?.45:.26),z,r:S&&k?.46:k?.48:.28,n:k?520:180,flower:m,hall:!!S}),s.push({x:v,z,r:k?.38:.25})};for(const v of[-1,1]){const[y,z]=ct(D0,8.25,v);p(y,j0,z,!0,"none",!1,v)}const g=new W0,b=new W0;for(const[v,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=ct(D0,v,y),m=(M,S,P,A,E,_,G)=>{const[T,D]=ct(D0,v+S,y+P);M.obox(T,D,D0.ax,D0.az,A,E,j0+_,j0+G)};m(g,0,0,.677,.395,0,.255),m(b,0,0,.636,.357,.255,.292);for(const M of[-1,1])m(g,M*.33,0,.04,.42,.255,.314),m(g,0,M*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),n.push({x:z,y:j0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[S,P]=ct(D0,v+.24*M,y);n.push({x:S,y:j0+.81+M*.23+(y>0?.12:0),z:P,r:.34+.03*M,n:235,hall:!0})}}for(const v of[new B0(g.build(),t.painted),new B0(b.build(),t.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",e.add(v);for(const[v,y,z]of[[1.78,-xe+.35,!0],[1.68,xe-.35,!0],[5.6,-xe+.3,!1]]){const[k,m]=ct(Ue,v,y);p(k,ce,m,z,"none",!z)}for(const v of[-1,1]){const[y,z]=ct(Te,Co-1.72,v*.86);p(y,ce,z,!1,"red")}for(const[v,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])p(v,0,y,!1,"red");{const v=new W0,[y,z]=ct(Ue,5.75,xe-.28),k=Ue.ax,m=Ue.az;for(let S=-2;S<=2;S++)v.obox(y+Ue.cx*S*.082,z+Ue.cz*S*.082,k,m,1.5,.074,.42,.46);for(const S of[.55,.67,.79])v.obox(y+Ue.cx*.17,z+Ue.cz*.17,k,m,1.5,.045,S,S+.105);for(const S of[-.65,.65])v.obox(y+k*S,z+m*S,k,m,.06,.4,0,.42),v.obox(y+k*S+Ue.cx*.17,z+m*S+Ue.cz*.17,k,m,.05,.05,.42,.9);const M=new B0(v.build().translate(0,ce,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),s.push({x:y+k*.5,z:z+m*.5,r:.35},{x:y-k*.5,z:z-m*.5,r:.35})}return Mu(t,e),e.add(yu()),bu(t,e,s),{group:e,balls:n,obstacles:s}}class So{constructor(o,e,n=!0){v0(this,"mats",[]);v0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new vi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function K1(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),n.push(d/t+.5,l),s.push(0,0,1);const a=[];for(let d=1;d<o.length-1;d++)a.push(0,d,d+1);const r=new To;return r.setAttribute("position",new ze(e,3)),r.setAttribute("normal",new ze(s,3)),r.setAttribute("uv",new ze(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Ec(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[d,l]of e)n.push(d,l,-Math.abs(d)*o-l*l*.12),s.push(d/t+.5,l);const a=[];for(let d=1;d<e.length-1;d++)a.push(0,d,d+1);const r=new To;return r.setAttribute("position",new ze(n,3)),r.setAttribute("uv",new ze(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function qc(t=3){const o=[],e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let u=0;u<=6;u++){const x=(u/6-.5)*1.6,w=1-Math.abs(x)*.3,i=r+x*.55;l.push([Math.cos(i)*w,Math.sin(i)*w,.25+Math.abs(x)*.1])}for(const u of l)o.push(u[0],u[2],u[1]),e.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<l.length-1;u++)n.push(d,d+u,d+u+1)}const s=new To;return s.setAttribute("position",new ze(o,3)),s.setAttribute("uv",new ze(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function zu(t=22,o=.75){const e=[],n=[],s=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<t;l++){const u=(l/(t-1)-.5)*Math.PI*1.25,x=Math.sin(u),w=Math.cos(u),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*l))*(.6+Math.abs(u)),h=4;for(let p=0;p<=h;p++){const g=p/h,b=g*i,v=[.003,.021,.018,.014,.004][p],y=x*b,z=.55+w*b,k=f(g)+Math.abs(x)*.05*g;e.push(y-w*v,z+x*v,k,y,z,k+v*.52,y+w*v,z-x*v,k-v*.15),n.push(0,g,.5,g,1,g)}for(let p=0;p<h;p++)for(let g=0;g<2;g++){const b=c+p*3+g;s.push(b,b+1,b+4,b,b+4,b+3)}}const d=new To;return d.setAttribute("position",new ze(e,3)),d.setAttribute("uv",new ze(n,2)),d.setIndex(s),d.computeVertexNormals(),d}function Su(t=2.6,o=34){const e=[],n=[],s=[],a=u=>new tt(0,t*(.42*Math.sin(u*Math.PI*.62)-.3*u*u),-u*t),r=u=>a(Math.min(1,u+.01)).sub(a(Math.max(0,u-.01))).normalize();{const x=e.length/3;for(let w=0;w<=14;w++){const i=w/14,c=a(i),f=.035*(1-i*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,i,.55,i)}for(let w=0;w<14;w++){const i=x+w*2;s.push(i,i+1,i+3,i,i+3,i+2)}}const d=new tt(0,1,0);for(let u=0;u<o;u++){const x=.1+u/o*.88,w=a(x),i=r(x);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,x*1.05+.08)*Math.PI)+.14)*(.9+.2*((u*7+(c>0?3:0))%5)/5),h=new tt(c*.78,.3-x*.35,0).addScaledVector(i,.5).normalize(),p=e.length/3,g=3;for(let b=0;b<=g;b++){const v=b/g,y=w.clone().addScaledVector(h,f*v).addScaledVector(d,-.22*f*v*v),z=.042*(1-v*.75);e.push(y.x-i.x*z,y.y-i.y*z,y.z-i.z*z,y.x+i.x*z,y.y+i.y*z+.004,y.z+i.z*z),n.push(0,v,1,v)}for(let b=0;b<g;b++){const v=p+b*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const l=new To;return l.setAttribute("position",new ze(e,3)),l.setAttribute("uv",new ze(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Pu(){const t=[],o=[],e=[],n=r=>new tt(.03*Math.sin(r*5),.1*r-.3*r*r,-.5*r),s=new tt(0,1,0);for(let r=0;r<6;r++){const d=r===5?.12:r%2?1:-1,l=n(.12+r*.176),u=new tt(d*.85,.12,r===5?-1:-.55).normalize(),x=.3-.012*r,w=new tt().crossVectors(u,s).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,f=l.clone().addScaledVector(u,x*c).addScaledVector(s,-.17*c*c),h=.098*(1-.45*Math.abs(c-.45));for(const p of[-1,1]){const g=w.clone().multiplyScalar(p).addScaledVector(u,.35).addScaledVector(s,-.22).normalize(),b=u.clone().multiplyScalar(h*.24),v=t.length/3,y=f.clone().addScaledVector(g,h*.5),z=f.clone().addScaledVector(g,h);for(const k of[f,y.clone().add(b),z,y.clone().sub(b)])t.push(k.x,k.y,k.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(v,v+1,v+2,v,v+2,v+3)}}}const a=new To;return a.setAttribute("position",new ze(t,3)),a.setAttribute("uv",new ze(o,2)),a.setIndex(e),a.computeVertexNormals(),a}const Ns=new Be,Sa=new Kn,Pa=new Nc,m1=new tt,Vs=new tt;function I0(t,o,e,n,s,a,r,d,l){Pa.set(s,a,r,"YXZ"),Sa.setFromEuler(Pa),m1.set(o,e,n),Vs.set(d,d,d),Ns.compose(m1,Sa,Vs),t.add(Ns,l)}function U0(t,o=0){return o===1?new G0(I(t,.04,.075),I(t,.12,.2),I(t,.03,.055)):o===2?new G0(I(t,.09,.15),I(t,.18,.27),I(t,.045,.08)):new G0(I(t,.05,.11),I(t,.15,.27),I(t,.03,.065))}function qo(t){return new G0(I(t,.55,.78),I(t,.015,.05),I(t,.2,.36))}function Iu(t,o,e,n,s=[]){const a=new ro;a.name="foliage";const r=l0(20261212),d=new So(K1(),t.leaves),l=new So(K1(.55),t.leaves),u=new So(K1(.7),t.leaves),x=new So(qc(3),t.bracts),w=new So(qc(5),t.bracts,!1),i=new So(zu(),t.fronds),c=new So(Su(),t.fronds),f=new So(Ec(.16),t.fronds),h=new So(Pu(),t.leaves),p=new So(Ec(.05,.2),t.leaves,!1),g=[],b=[],v=new So(qc(3),t.bracts,!1),y=new So(K1(.5),t.bark,!1),z=new So(Ec(.035,.15),t.leaves,!0),k=l0(4242),m=new W0,M=[],S=[],P=[],A=[],E=[],_=[],G=Math.max(.3,e),T=(L,F,K,Z,X,ot,Q,J,pt=M)=>{const nt=Math.hypot(Z-L,X-F,ot-K),vt=new vo(J,Q,nt,7,1,!0);vt.translate(0,nt/2,0);const St=new tt(Z-L,X-F,ot-K).normalize();vt.applyQuaternion(new Kn().setFromUnitVectors(new tt(0,1,0),St)),vt.translate(L,F,K),pt.push(vt)},D=(L,F)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+F),W=(L,F,K,Z,X)=>{const ot=new ln(Z,Z>.3?2:1),Q=ot.getAttribute("position");for(let J=0;J<Q.count;J++){const pt=new tt().fromBufferAttribute(Q,J),nt=1+D(pt,L);Q.setXYZ(J,pt.x*nt,pt.y*nt*X,pt.z*nt)}ot.translate(L,F,K),g.push(ot)},q=(L,F,K,Z,X,ot,Q=d,J=.09,pt,nt=r)=>{W(L,F,K,Z*.94,.85);const vt=Math.round(X*G);for(let St=0;St<vt;St++){const kt=nt()*2-1,mt=nt()*Math.PI*2,et=Z*(.79+.14*Math.cbrt(nt())),gt=Math.sqrt(1-kt*kt)*Math.cos(mt),It=Math.sqrt(1-kt*kt)*Math.sin(mt),Pt=L+gt*et,ut=F+kt*et*.85,_t=K+It*et;if(!(ut<.02))if(pt&&nt()<pt.frac)I0(pt.sc,Pt,ut,_t,nt()*6,nt()*6,nt()*6,pt.size*I(nt,.7,1.3),pt.col());else{const jt=Math.atan2(gt,It);I0(Q,Pt,ut,_t,Math.acos(Math.max(-1,Math.min(1,kt)))+I(nt,-.5,.5),jt+I(nt,-.6,.6),I(nt,-.6,.6),J*I(nt,.75,1.25),U0(nt,ot))}}};for(const L of s){const F=L.hall?Bo([d.mats,d.cols,g]):void 0;q(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,d,.092,L.flower==="red"?{col:()=>new G0(.72,I(r,.01,.05),.03),frac:.14,sc:w,size:.032}:void 0),F==null||F()}const j=l0(2520),R=(L,F,K,Z,X,ot,Q,J)=>{const pt=j0+(Z+K)/2,[nt,vt]=ct(D0,L,F),St=j0+K+.04;T(nt,j0+(L===8.25?.43:.28),vt,nt,St,vt,.029,.019);for(const Pt of[-1,1]){const[ut,_t]=ct(D0,L+X*Pt*.45,F+ot*Pt*.4);T(nt,St,vt,ut,pt,_t,.017,.007)}const kt=new ln(1,4),mt=kt.getAttribute("position"),et=Pt=>Math.sign(Pt)*Math.pow(Math.abs(Pt),L===8.25?.72:.51);for(let Pt=0;Pt<mt.count;Pt++){const ut=mt.getX(Pt),_t=mt.getY(Pt),jt=mt.getZ(Pt),Vt=Math.sin(ut*7+_t*6+jt*5+L*F),Et=L===8.25?1+.095*Vt+.075*Math.cos(10*jt-5*ut+F)+.08*_t:1+.047*Vt,[Ct,qt]=ct(D0,L+et(ut)*X*Et,F+Q*_t+et(jt)*ot*Et*(.94+.1*_t));mt.setXYZ(Pt,Ct,pt+(et(_t)*Et+Q*jt*2)*(Z-K)/2,qt)}kt.computeVertexNormals(),g.push(kt);const gt=new tt,It=new tt;for(let Pt=0;Pt<J*G;Pt++){const ut=Math.floor(j()*mt.count/3)*3;gt.fromBufferAttribute(mt,ut).lerp(It.fromBufferAttribute(mt,ut+1),j()),gt.lerp(It.fromBufferAttribute(mt,ut+2),j()**2);const _t=Math.atan2(gt.x-nt,gt.z-vt)+I(j,-.85,.85),jt=Math.PI/2-(gt.y-pt)*1.8+I(j,-.7,.7),Vt=X0.smoothstep((gt.y-pt)/(Z-K),.11,.46),Et=U0(j,1).multiplyScalar(I(j,.55,1.22)+(gt.y-pt)*.45);L===8.25&&Et.multiplyScalar(.57+.23*Vt),Et.multiply(new G0(.71+1.85*Vt,.77+1.21*Vt,.78+.24*Vt)),I0(d,gt.x,gt.y,gt.z,jt,_t,j()*6.28,I(j,.055,Pt%9===0?.19:.12),Et)}};R(8.25,-1,.49,1.36,.41,.42,-.065,1450),R(8.25,1,.47,1.16,.42,.47,.087,1450),R(9.55,-.91,.34,1.22,.72,.31,-.02,1300),R(10.08,.92,.35,1.37,.73,.37,.02,1550),R(11.15,-.93,.35,1.36,.73,.3,.015,1300),R(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=l0(2202),[V,O]=ct(D0,9.66,-.94),N=j0+1.99,[$,U]=ct(D0,9.636,-.93);T($,j0+.28,U,V,N,O,.055,.034);const H=new ur(1,1,1,9),B=H.getAttribute("position");for(let L=0;L<B.count;L++){const F=Math.floor(L/2)/9;B.setXYZ(L,B.getX(L)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}H.computeVertexNormals();const lt=new So(H,t.fronds),ht=l0(2519);for(let L=0;L<86;L++){const F=L%5===0,K=F?I(ht,-1.65,-1.16):I(ht,-.41,.18),Z=L*2.4,X=I(ht,-.42,.42),ot=F?I(ht,.39,.69):I(ht,.7,1.14),J=-(D0.cx*Math.sin(Z)+D0.cz*Math.cos(Z))*(.45*Math.cos(K)-.8*Math.sin(K)),pt=(Ee.hw-.97)/Math.max(.01,J);I0(lt,V,N,O,K,Z,X,Math.min(ot,pt),U0(ht,2).multiplyScalar(I(ht,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[F,K]=ct(D0,L<0?11.15:11.55,L*.94),Z=j0+2.44;T(F,j0+.25,K,F,Z,K,.046,.025);for(let X=0;X<8;X++){const ot=X===0,Q=I(C,10,12.8),J=L*I(C,.23,1),pt=I(C,3.24,3.61),[nt,vt]=ot?ct(D0,L<0?10.48:11.06,L<0?-.17:.09):ct(D0,Q,J),St=ot?L<0?3.5:3.38:pt;T(F,Z,K,nt,St,vt,.021,.006),q(nt,St,vt,I(C,.24,.43),240,2,d,.12,{col:()=>qo(C),frac:.027,sc:x,size:.054},C)}}const At=l0(2521);for(const L of[-1,1]){const[F,K]=ct(D0,L<0?11.15:11.55,L*.94),[Z,X]=ct(D0,L<0?10.35:10.83,L*.17),ot=j0+2.75;T(F,j0+2.44,K,Z,ot,X,.018,.009);for(let Q=0;Q<7;Q++){const J=.22+.13*Q,pt=[F+(Z-F)*J,ot-.31*(1-J),K+(X-K)*J],nt=L<0?10.5:11,[vt,St]=ct(D0,nt+I(At,-.32,.32),L*(.64-.79*J+I(At,-.14,.14))),kt=I(At,2.82,3.13);T(...pt,vt,kt,St,.008,.002);for(let mt=0;mt<56*G;mt++){const et=I(At,.18,1);I0(d,pt[0]+et*(vt-pt[0]),pt[1]+et*(kt-pt[1]),pt[2]+et*(St-pt[2]),I(At,.3,2.95),mt*2.4,At()*6.28,I(At,.068,.145),U0(At,2).multiplyScalar(I(At,.7,1.65)))}}}for(const L of[-1,1]){const F=oo.a0+(L<0?1.7:1.1),[K,Z]=ct(D0,F,L*(oo.path+.14)),X=j0+.49;T(K,j0,Z,K,X,Z,.032,.019);for(let ot=0;ot<5;ot++){const[Q,J]=ct(D0,F+I(C,-.35,.35),L*I(C,.5,1.02)),pt=X+I(C,.08,L<0?.86:.49);T(K,X,Z,Q,pt,J,.014,.005),q(Q,pt,J,I(C,.18,.32),118,2,d,.115,void 0,C)}}const Ft=l0(3164),{from:Bt,to:h0}=fo.lane,Mt=Z0(h0,[h0[0]-Bt[0],h0[1]-Bt[1]]),f0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],g0=[];for(const[L,[F,K,Z,X]]of f0.entries()){const[ot,Q]=ct(Mt,-F,K),J=Z+I(Ft,-.04,.04);T(ot,0,Q,ot,J,Q,.078,.055);const pt=L===1||L===3;if(pt){g0.push(new tt(ot,J,Q));const nt=new Wi(.055,7,-Math.PI/2);M.push(nt.rotateX(-Math.PI/2).translate(ot,J,Q))}for(let nt=0;nt<19;nt++){const vt=(nt<6?.15:.66)+Ft()*.61,St=X*I(Ft,.64,1.04),kt=U0(Ft,2);pt&&kt.multiplyScalar(nt<6?.71:.52),I0(i,ot,J,Q,-vt,2.4*nt+L,.19*Math.sin(3*L+nt),St,kt)}}const Ut=l0(28002967);for(const{x:L,y:F,z:K}of g0){const Z=Ut()*Math.PI*2;for(let X=0;X<24;X++){const ot=X/23,Q=1.07+1.43*ot+I(Ut,-.18,.18),J=Z+2.4*X+I(Ut,-.24,.24),pt=I(Ut,-.5,.5),nt=I(Ut,.33,.435),vt=U0(Ut,2).multiplyScalar(I(Ut,.37,.65));vt.r*=1+.37*ot,I0(i,L,F,K,-Q,J,pt,nt,vt)}}for(const L of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[K,Z]=ct($e,F,L*.97);for(const X of[-.23,0,.23])for(let ot=0;ot<32;ot++)I0(f,K+X*$e.ax,.313,Z+X*$e.az,-I(Ft,.18,1.35),2.4*ot,0,I(Ft,.25,.49),U0(Ft,2).multiplyScalar(ot%4?1:2.4))}const Tt=Ci.trees[0],[w0,a0]=Tt.point,Kt=Bo([d.mats,d.cols,g]);q(w0,1.65,a0,.65,820,1,d,.08),Kt(),E.push({x:w0,z:a0,r:.14});const n0=(L=!1)=>Bo([...[d,l,u,x,w,i,c,f,p,v,y,z].flatMap(F=>[F.mats,F.cols]),...L?[]:[E,_],g,b,M,P,A,m.idx]),Zt=Z0(Le.origin,Le.along),Y=o.beds;let st=!1,rt=!1;for(let L=0;L<Y.length;L++){const F=Y[L];if(F.width<.3)continue;const[K,Z]=z0(Xe,F.x,F.z),X=K>.7&&K<2.2&&Z<0&&Z>-1.55,[ot,Q]=z0(D0,F.x,F.z),J=F.lane==="elena-north"&&Math.abs(ot+2.86)<.12&&Math.abs(Q)<2.42,[pt,nt]=z0(Zt,F.x,F.z),vt=F.lane==="cervantes"&&Math.abs(pt-.72)<.1&&Math.abs(nt+.6)<.1,St=F.lane==="cervantes"&&Math.abs(pt+1.08)<.1&&Math.abs(nt+.6)<.1,kt=Math.abs(Z+1.643)<.04,mt=F.lane==="cervantes"&&Math.abs(K-1.44)<.04&&(kt||Math.abs(Z+2.243)<.04),[et,gt]=z0(ne,F.x,F.z),It=F.lane==="cervantes"&&et>-6.71&&et<-4.59&&Math.abs(gt-1.397)<.01;It&&(st=!0);const Pt=F.lane==="cervantes"&&et>-7.31&&et<-3.98&&Math.abs(gt+1.403)<.01;Pt&&(rt=!0);const ut=It||Pt?Bo([g,d.mats,d.cols,u.mats,u.cols,w.mats,w.cols,f.mats,f.cols]):mt?Bo([g,d.mats,d.cols,w.mats,w.cols]):vt||St?Bo([g,b,d.mats,d.cols,w.mats,w.cols]):J?n0(!0):F.lane==="cervantes"&&(X||Vc(F.x,F.z))?n0():void 0,jt=F.lane==="cervantes"&&Math.abs(nt+.6)<.1&&pt>-1.8&&pt<-1.4?Bo([g,b,d.mats,d.cols,w.mats,w.cols]):void 0,Vt=Y[L-1];Vt&&Vt.lane===F.lane&&Math.hypot(Vt.x-F.x,Vt.z-F.z)<.9;const Et=Math.floor(F.s/6.5)+(F.nx>0?100:0),Ct=l0(Et*7919+F.lane.length*31)(),qt=F.width;{const wt=Math.min(.42,qt*.55),Rt=[new G0(.85,.8,.72),new G0(.75,.22,.42),new G0(.45,.3,.75),new G0(.9,.55,.08)][Math.floor(l0(Et*31+7)()*4)];qt>.8&&L%3===1&&q(F.x,.45,F.z,Math.min(.5,qt*.4),180,0,d,.08),q(F.x,.18,F.z,wt,150,0,d,.07,{col:()=>Rt.clone().multiplyScalar(I(r,.8,1.1)),frac:.16,sc:w,size:.026})}{const wt=F.lane==="garden"?j0:0,Rt=-F.nz,Xt=F.nx;if(L%2===0&&qt>.35){const s0=new _a(1,12,6,0,Math.PI*2,0,Math.PI/2);s0.scale(Math.min(.6,qt*.6),.2+.06*k(),.45),s0.rotateY(Math.atan2(F.nx,F.nz)),s0.translate(F.x,wt+.08,F.z),b.push(s0);const t0=l0(L*977+Et)();if(t0<.5){const i0=Math.min(.62,qt*.5)*I(k,.85,1.15);if(q(F.x,wt+.14+i0*.75,F.z,i0,560,0,d,.095,k()<.35?{col:()=>new G0(.9,.86,.8),frac:.06,sc:w,size:.02}:void 0,k),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const c0=l0(2461),y0=new tt(0,1,0);for(let q0=0;q0<Math.round(560*Math.sqrt(G));q0++){const A0=I(c0,-.63,1),L0=c0()*Math.PI*2,ee=Math.sqrt(1-A0*A0),re=new tt(ee*Math.cos(L0),A0,ee*Math.sin(L0)),Y0=re.clone().multiplyScalar(.94*i0);Y0.multiplyScalar(.94+D(Y0,F.x));const oe=new tt(F.x+Y0.x,wt+.14+i0*.75+.85*Y0.y,F.z+Y0.z);for(let ke=0;ke<4;ke++){const Ce=L0+2.4*ke,co=re.clone().add(new tt(.71*Math.cos(Ce),I(c0,-.28,.68),.71*Math.sin(Ce))).normalize();Sa.setFromUnitVectors(y0,co).multiply(new Kn().setFromAxisAngle(y0,c0()*Math.PI)),Vs.setScalar(I(c0,.082,.132)),l.add(Ns.compose(oe,Sa,Vs),U0(c0,1).multiplyScalar(I(c0,.72,1.62)))}}}}else if(t0<.72){const i0=t0>.56,c0=Math.round(120*G);for(let y0=0;y0<c0;y0++){const q0=k()*Math.PI*2,A0=Math.sqrt(k())*Math.min(.32,qt*.4),L0=F.x+Math.cos(q0)*A0,ee=F.z+Math.sin(q0)*A0,re=I(k,.5,.9)*(1-A0*.8),Y0=new G0(I(k,.12,.2),I(k,.2,.28),I(k,.12,.18));I0(z,L0,wt+.1,ee,I(k,-.35,.35)+(A0>.2?.2:0),k()*6.3,I(k,-.3,.3),re,Y0),i0&&k()<.45&&I0(w,L0+I(k,-.03,.03),wt+.1+re*.95,ee+I(k,-.03,.03),k()*6,k()*6,k()*6,.022,new G0(I(k,.32,.42),I(k,.2,.26),I(k,.62,.78)))}}else{for(let c0=0;c0<16;c0++){const y0=c0/16*Math.PI*2+k()*.3,q0=c0<5?I(k,.15,.4):I(k,.6,1.15),A0=new G0(I(k,.17,.22),I(k,.26,.32),I(k,.22,.27));I0(f,F.x,wt+.16,F.z,-q0,y0,0,I(k,.75,1),A0)}E.push({x:F.x,z:F.z,r:.3})}}const r0=Math.round(I(k,2,6)*G);for(let s0=0;s0<r0;s0++){const t0=qt/2+.16+Math.pow(k(),2)*.4,i0=I(k,-.35,.35),c0=F.x-F.nx*t0+Rt*i0,y0=F.z-F.nz*t0+Xt*i0;k()<.7?I0(v,c0,wt+.004,y0,-Math.PI/2+I(k,-.2,.2),k()*6.3,0,I(k,.025,.04),qo(k)):I0(y,c0,wt+.006,y0,-Math.PI/2+I(k,-.25,.25),k()*6.3,0,I(k,.05,.08),new G0(I(k,.45,.6),I(k,.3,.4),I(k,.12,.18)))}}if(Ct<.2){const wt=.75+.35*l0(Et*13)(),Rt=new tn(.62,wt,Math.min(qt,.95)*.9);Rt.lookAt(new tt(F.nx,0,F.nz)),Rt.translate(F.x,wt/2,F.z),g.push(Rt);const Xt=340;for(let r0=0;r0<Xt*G;r0++){const s0=r(),t0=I(r,-.3,.3),i0=Math.min(qt,.95)*.45,c0=s0<.35?I(r,-i0,i0):(s0<.7?-1:1)*(i0-.002),y0=F.x-F.nz*t0+F.nx*c0,q0=F.z+F.nx*t0+F.nz*c0,A0=s0<.35?wt-.002:I(r,.05,wt);I0(l,y0,A0,q0,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.065*I(r,.8,1.2),U0(r,1))}}else if(Ct<.62){if(L%2===0){const wt=Math.min(.55,qt*.55),Rt=Ct<.52;q(F.x,wt*.95,F.z,wt,160,0,d,.07,Rt?{col:()=>new G0(I(r,.3,.4),I(r,.45,.55),I(r,.75,.9)),frac:.22,sc:w,size:.018}:{col:()=>new G0(.75,I(r,.02,.06),.04),frac:.08,sc:w,size:.025})}}else if(Ct<.8){if(L%2===0){const wt=Math.round(16*G);for(let Rt=0;Rt<wt;Rt++){const Xt=r()*Math.PI*2,r0=I(r,.3,1.1);I0(u,F.x+I(r,-.2,.2),I(r,.05,.3),F.z+I(r,-.2,.2),-r0,Xt,0,I(r,.22,.38),U0(r,0))}}}else if(Ct<.88&&L%6===0&&qt>.6){for(let wt=0;wt<3;wt++){const Rt=wt/3*Math.PI*2+r(),Xt=I(r,.38,.5);q(F.x+Math.cos(Rt)*.22,Xt*.95+I(r,0,.25),F.z+Math.sin(Rt)*.22,Xt,200,0,d,.075,{col:()=>new G0(.9,.86,.78),frac:.05,sc:w,size:.02})}E.push({x:F.x,z:F.z,r:.35})}else q(F.x,.18,F.z,.3,90,0,d,.07);if(jt){jt();const wt=l0(25392463),Rt=l0(24632539),Xt=(A0,L0,ee)=>{const[re,Y0]=ct(Zt,A0,L0);return new tt(re,ee,Y0)},r0=new tn(2,2,2,12,9,6).toNonIndexed(),s0=r0.getAttribute("position"),t0=new tt,i0=new tt;for(let A0=0;A0<s0.count;A0++){t0.fromBufferAttribute(s0,A0),i0.copy(t0).clampScalar(-.73,.73),t0.sub(i0).setLength(.27).add(i0);const{x:L0,y:ee,z:re}=t0,oe=.356+(1.125-.071*L0+.029*Math.sin(6*L0+2*re)+.015*Math.sin(13*L0-4*re)-.356)*(.5+.5*ee),ke=X0.smoothstep(oe,.51,.67),Ce=-.872+.153*re+ke*(.061*re-.055+.013*Math.sin(8*L0+5*ee)),co=Xt(-2.074+.49*L0+.008*Math.sin(5*ee+3*re),Ce,oe);s0.setXYZ(A0,co.x,co.y,co.z)}r0.computeVertexNormals(),g.push(r0);const c0=new xn,y0=new tt,q0=new tt;for(let A0=0;A0<s0.count;A0+=3){c0.setFromAttributeAndIndices(s0,A0,A0+1,A0+2).getNormal(y0);const ee=-(y0.x*Zt.cx+y0.z*Zt.cz)<-.65?530:2450,re=Math.floor(c0.getArea()*ee*Math.sqrt(G)+wt());for(let Y0=0;Y0<re;Y0++){if(q0.lerpVectors(c0.a,c0.b,wt()).lerp(c0.c,1-Math.sqrt(wt())),q0.y<.54)continue;const oe=U0(wt,1).multiplyScalar(I(wt,.78,1.52)+.43*y0.y);oe.r*=1.45,oe.b*=.78;const ke=I(wt,.038,.067)*X0.smoothstep(q0.y,.53,.613);I0(l,q0.x,q0.y,q0.z,I(wt,.25,2.7),wt()*6.28,wt()*6.28,ke,oe)}}for(const A0 of[-1.76,-1.974,-2.21,-2.406]){const L0=Xt(A0,-.473,.369),ee=Xt(A0-.03,-.527,.908);T(L0.x,L0.y,L0.z,ee.x,ee.y,ee.z,.014,.008);for(let re=0;re<5;re++){const Y0=Xt(A0+I(Rt,-.114,.106),I(Rt,-.639,-.412),I(Rt,1.102,1.316));T(ee.x,ee.y,ee.z,Y0.x,Y0.y,Y0.z,.006,.002);for(let oe=0;oe<40*G;oe++)q0.lerpVectors(ee,Y0,Math.sqrt(Rt())),I0(d,q0.x,q0.y,q0.z,I(Rt,.18,2.4),oe*2.4,Rt()*6.28,I(Rt,.045,.083),U0(Rt,2).multiplyScalar(I(Rt,.73,1.37)));if(re%2===0)for(let oe=0;oe<5;oe++)q0.lerpVectors(ee,Y0,I(Rt,.91,1)),I0(w,q0.x,q0.y,q0.z,Rt()*3,oe*2.4,Rt()*6.28,I(Rt,.016,.026),new G0(.39,.51,.92))}}}if(ut==null||ut(),mt){const wt=l0(kt?22652539:25392265),Rt=new ln(1,3),Xt=Rt.getAttribute("position"),r0=L0=>Math.sign(L0)*Math.pow(Math.abs(L0),.69);for(let L0=0;L0<Xt.count;L0++){const ee=r0(Xt.getX(L0)),re=r0(Xt.getY(L0)),Y0=r0(Xt.getZ(L0)),oe=.013*Math.sin(10*Y0+4*ee)+.009*Math.cos(9*ee-3*Y0),ke=(kt?.248-.094*Y0:.435-.047*Y0)+oe,Ce=kt?-.122+Y0*.198:Y0*.368,co=kt?-.012:.096,[ts,jn]=ct(Xe,K+ee*((kt?.327:.389)+oe),Z+Ce);Xt.setXYZ(L0,ts,co+(.5+.5*re)*(ke-co),jn)}Rt.computeVertexNormals(),g.push(Rt);const s0=new xn,t0=new tt,i0=new tt,c0=new tt,y0=new tt,q0=new tt,A0=new Be;for(let L0=0;L0<Xt.count;L0+=3){s0.setFromAttributeAndIndices(Xt,L0,L0+1,L0+2).getNormal(t0);const ee=-t0.x*Xe.ax-t0.z*Xe.az,re=Math.floor(2350*Math.sqrt(G)*s0.getArea()*Math.max(.12,ee,.88*t0.y)+wt());for(let Y0=0;Y0<re;Y0++){if(i0.lerpVectors(s0.a,s0.b,wt()).lerp(s0.c,1-Math.sqrt(wt())),i0.y<(kt?.124:.185))continue;c0.set(0,1,0),Math.abs(t0.y)>.94&&c0.set(1,0,0),c0.cross(t0).normalize().applyAxisAngle(t0,wt()*6.28).addScaledVector(t0,I(wt,.31,1.03)).normalize(),y0.crossVectors(c0,t0).normalize().applyAxisAngle(c0,I(wt,-.68,.68)),A0.makeBasis(y0,c0,q0.crossVectors(y0,c0));const oe=U0(wt,2).multiplyScalar(I(wt,1.05,1.93)+.55*Math.max(0,t0.y));oe.r*=1.38,oe.b*=.71;const[,ke]=z0(Xe,i0.x,i0.z),Ce=Math.min(I(wt,.048,.076),.82*(-1.53-ke));l.add(A0.scale(q0.set(1.18*Ce,Ce,Ce)).setPosition(i0),oe)}}}}if(st){const L=l0(24632539),F=new tn(2,2,2,22,8,6).toNonIndexed(),K=F.getAttribute("position"),Z=new tt,X=new tt;for(let nt=0;nt<K.count;nt++){Z.fromBufferAttribute(K,nt),X.copy(Z).clampScalar(-.73,.73),Z.sub(X).setLength(.27).add(X);const{x:vt,y:St,z:kt}=Z,et=.36+(1.22-.032*vt+.047*Math.sin(6*vt+1.8*kt)+.026*Math.sin(14*vt-3*kt)-.36)*(.5+.5*St),gt=X0.smoothstep(et,.515,.695),It=1.172+.202*kt+gt*(.043*kt-.036+.018*Math.sin(9*vt+4*St)),[Pt,ut]=ct(ne,-5.55+1.285*vt,It);K.setXYZ(nt,Pt,et,ut)}F.computeVertexNormals(),g.push(F);const ot=new xn,Q=new tt;for(let nt=0;nt<K.count;nt+=3){ot.setFromAttributeAndIndices(K,nt,nt+1,nt+2).getNormal(Q);const St=-Q.x*ne.cx-Q.z*ne.cz<-.6?320:1900,kt=Math.floor(St*ot.getArea()*Math.sqrt(G)+L());for(let mt=0;mt<kt;mt++){if(Z.lerpVectors(ot.a,ot.b,L()).lerp(ot.c,1-Math.sqrt(L())),Z.y<.528)continue;const et=U0(L,2).multiplyScalar(I(L,.63,1.31)+.26*Q.y);et.b*=.76;const gt=I(L,.042,.074)*X0.smoothstep(Z.y,.52,.61);I0(l,Z.x,Z.y,Z.z,I(L,.24,2.58),L()*6.28,L()*6.28,gt,et)}}const J=l0(28002463),pt=l0(24552463);for(const nt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[vt,St]=ct(ne,nt,1.56),[kt,mt]=ct(ne,nt+.026,1.48);T(vt,.364,St,kt,1.018,mt,.016,.009);for(let et=0;et<5;et++){const[gt,It]=ct(ne,nt+I(J,-.145,.114),I(J,1.34,1.56)),Pt=I(J,1.23,1.446);T(kt,1.018,mt,gt,Pt,It,.006,.002);for(let ut=0;ut<Math.round(31*G);ut++){const _t=Math.sqrt(pt());I0(d,kt+_t*(gt-kt),1.018+_t*(Pt-1.018),mt+_t*(It-mt),I(pt,.2,2.41),ut*2.4,pt()*6,I(pt,.041,.079),U0(pt,2))}if(et===1||et===4)for(let ut=0;ut<4;ut++)I0(w,gt,Pt,It,J()*6,ut*2.4,J()*6,I(J,.014,.024),new G0(.37,.49,.85))}}}if(rt){const L=l0(24642265),F=l0(25392464),K=new tn(2,2,2,30,7,6).toNonIndexed(),Z=K.getAttribute("position"),X=new tt,ot=new tt,Q=et=>.438+.43*Math.exp(-(((et+6.07)/.684)**2))+.391*Math.exp(-(((et+4.61)/.505)**2))+.078*Math.sin(5*et-1.58);for(let et=0;et<Z.count;et++){X.fromBufferAttribute(Z,et),ot.copy(X).clampScalar(-.62,.62),X.sub(ot).setLength(.38).add(ot);const{x:gt,y:It,z:Pt}=X,ut=-5.635+1.96*gt,_t=Q(ut)+.041*Math.sin(8*ut+3*Pt)+.019*Math.cos(13*ut-7*Pt),jt=-.013+(.5+.5*It)*(_t+.013),Vt=-1.363+.294*Pt+.048*Math.sin(4*ut+It)+.023*Math.sin(10*ut+4*It)-.04*It*It,[Et,Ct]=ct(ne,ut,Vt);Z.setXYZ(et,Et,jt,Ct)}K.computeVertexNormals(),g.push(K);const J=new xn,pt=new tt,nt=new tt,vt=new tt,St=new tt,kt=new Be;for(let et=0;et<Z.count;et+=3){J.setFromAttributeAndIndices(Z,et,et+1,et+2).getNormal(pt);const gt=pt.x*ne.cx+pt.z*ne.cz,It=1730*Math.max(.125,gt,.86*pt.y),Pt=Math.floor(J.getArea()*It*Math.sqrt(G)+F());for(let ut=0;ut<Pt;ut++){if(X.lerpVectors(J.a,J.b,F()).lerp(J.c,1-Math.sqrt(F())),X.y<.128)continue;nt.set(0,1,0),Math.abs(pt.y)>.94&&nt.set(1,0,0),nt.cross(pt).normalize().applyAxisAngle(pt,F()*6.28).addScaledVector(pt,I(F,.29,1.19)).normalize(),vt.crossVectors(nt,pt).normalize().applyAxisAngle(nt,I(F,-.68,.68)),kt.makeBasis(vt,nt,St.crossVectors(vt,nt));const _t=I(F,.056,.092),jt=U0(F,2).multiplyScalar(I(F,.85,1.57)+.43*pt.y);jt.b*=.81,l.add(kt.scale(St.set(1.18*_t,_t,_t)).setPosition(X),jt)}}const mt=l0(22652464);for(const et of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[gt,It]=ct(ne,et,-1.402),[Pt,ut]=ct(ne,et+.023,-1.264),_t=.67*Q(et);T(gt,-.012,It,Pt,_t,ut,.014,.008);for(let jt=0;jt<5;jt++){const Vt=et+I(L,-.17,.16),[Et,Ct]=ct(ne,Vt,I(L,-1.325,-1.018)),qt=Q(Vt)+I(L,.02,.168);T(Pt,_t,ut,Et,qt,Ct,.006,.002);for(let wt=0;wt<Math.round(24*G);wt++){const Rt=Math.sqrt(mt());I0(d,Pt+Rt*(Et-Pt),_t+Rt*(qt-_t),ut+Rt*(Ct-ut),I(mt,.18,2.24),wt*2.4,mt()*6,I(mt,.046,.085),U0(mt,2).multiplyScalar(I(mt,.91,1.57)))}if(jt===1||jt===4)for(let wt=0;wt<5;wt++)I0(w,Et,qt,Ct,L()*6,wt*2.4,L()*6,I(L,.014,.025),new G0(.75,I(L,.059,.153),.034))}}}const it=(L,F=S)=>{const K=new zs(L.map(([vt,St,kt])=>{const[mt,et]=ct(D0,vt,St);return new tt(mt,kt,et)})),Z=K.getLength(),X=L.length*3,ot=10,Q=new Ss(K,X,1,ot),J=Q.getAttribute("position"),pt=Q.getAttribute("normal"),nt=new tt;for(let vt=0;vt<=X;vt++){const St=vt/X;K.getPointAt(St,nt);const kt=K.getUtoTmapping(St,St*Z)*(L.length-1),mt=Math.min(L.length-2,Math.floor(kt)),et=X0.lerp(L[mt][3],L[mt+1][3],kt-mt);for(let gt=0;gt<=ot;gt++){const It=vt*(ot+1)+gt,Pt=et*(1+.075*Math.sin(6*Math.PI*gt/ot+3*St));J.setXYZ(It,nt.x+Pt*pt.getX(It),nt.y+Pt*pt.getY(It),nt.z+Pt*pt.getZ(It))}}return F.push(Q),K},zt=[],at=L=>it(L.map(([F,K,Z,X])=>{const[ot,Q]=z0(D0,w0+F,a0+K);return[ot,Q,Z,X]}),zt);at([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const yt=[],Nt=(L,F,K,Z)=>{const X=new ln(1,1),ot=X.getAttribute("position");for(let Q=0;Q<ot.count;Q++){const J=ot.getX(Q),pt=ot.getZ(Q),nt=ot.getY(Q),vt=Z*(1+.08*Math.sin(5*J+3*pt+12*L)+.06*Math.cos(6*pt-4*nt));ot.setXYZ(Q,w0+L+J*vt,K+nt*vt*1.25,a0+F+pt*vt)}yt.push(X),g.push(X)};Nt(.013,.014,1.83,.175);const Dt=l0(23422540);for(let L=0;L<7;L++){const F=L*2.4,K=Math.sin(F),Z=Math.cos(F);L<3&&at([[0,.006,.228,.028],[K*.075,Z*.075,.119,.026],[K*.125,Z*.125,.067,.009]]);const X=I(Dt,1.42,1.68);at([[.014,.01,1.01+L*.018,.033],[K*.148,Z*.148,1.18+L*.024,.021],[K*.32,Z*.32,X,.008]]),Nt(K*.302,Z*.302,X+.106,.127+.01*Math.cos(3*F))}const Ot=new ln(1,5).getAttribute("position");for(let L=0;L<Ot.count;L++){const F=Ot.getX(L),K=Ot.getY(L),Z=Ot.getZ(L),X=.475+.024*Math.sin(10*F+4*Z)+.017*Math.cos(13*Z-7*K)+.03*K;Ot.setXYZ(L,w0+F*X,1.71+K*X*.91,a0+Z*X)}const Wt=new xn,Qt=new tt,Ht=new tt,x0=Math.min(1,Math.sqrt(.5/G)),e0=new tt,Jt=new tt;for(let L=0;L<Math.round(650*G);L++){const F=3*Math.floor(Dt()*Ot.count/3);e0.fromBufferAttribute(Ot,F).lerp(Jt.fromBufferAttribute(Ot,F+1),Dt()),e0.lerp(Jt.fromBufferAttribute(Ot,F+2),1-Math.sqrt(Dt()));const K=Math.atan2(e0.x-w0,e0.z-a0),Z=Math.acos(X0.clamp((e0.y-1.71)/.48,-1,1)),X=e0.clone().add(new tt(e0.x-w0,e0.y-1.71,e0.z-a0).normalize().multiplyScalar(I(Dt,.044,.103)));let ot=1/0;for(const Q of yt){const J=Q.getAttribute("position");for(let pt=0;pt<J.count;pt+=3){Wt.setFromAttributeAndIndices(J,pt,pt+1,pt+2).closestPointToPoint(X,Qt);const nt=Qt.distanceToSquared(X);nt<ot&&(ot=nt,Ht.copy(Qt))}}X.sub(Ht).clampLength(0,.142).add(Ht),T(Ht.x,Ht.y,Ht.z,X.x,X.y,X.z,.0035,.0016,zt);for(let Q=0;Q<4;Q++){Jt.lerpVectors(Ht,X,(Q+1)/4);const J=U0(Dt,2).multiplyScalar(I(Dt,.61,1.44));J.r*=1.38,I0(d,Jt.x,Jt.y,Jt.z,Z*.4+I(Dt,-1.02,1.02),K+I(Dt,-1.1,1.1),Dt()*6.28,I(Dt,.056,.091)*x0,J)}}const d0=l0(2538);for(let L=0;L<22;L++){const F=2.45-L*.228,[K,Z]=ct(D0,-2.49+.01*F,F),X=I(d0,.275,.33);T(K,0,Z,K,X,Z,.022,.012,S),q(K,X,Z,.166,91,1,l,.061,void 0,d0);const[ot,Q]=ct(D0,-3.18+.01*F,F);T(ot,0,Q,ot,.145,Q,.014,.007,S),q(ot,I(d0,.135,.235),Q,.17,48,1,d,.081,void 0,d0)}const _0=l0(22032),[k0,K0]=ct(D0,-2.96,.36);for(let L=0;L<8;L++){const F=I(_0,-3.05,-2.82),K=.045+L*.084,[Z,X]=ct(D0,F,K),ot=I(_0,.68,.85)-.28*Math.abs(K-.38);T(k0,0,K0,Z,ot,X,.017,.006,S);for(let Q=0;Q<3;Q++){const J=.33+Q*.23,[pt,nt]=ct(D0,F+I(_0,-.055,.078),K+I(_0,-.045,.045)),vt=ot*J+.105;T(k0+(Z-k0)*J,ot*J,K0+(X-K0)*J,pt,vt,nt,.006,.002,S),q(pt,vt,nt,I(_0,.112,.156),52,Q===2?2:1,d,.084,void 0,d0)}}{((Z,X,ot,Q,J)=>{for(let pt=0;pt<J*G;pt++){const nt=k()*X,St=(k()<.5?-1:1)*(ot-.03-Math.pow(k(),3)*.4),kt=Z.ox+Z.ax*nt+Z.cx*St,mt=Z.oz+Z.az*nt+Z.cz*St;k()<.62?I0(v,kt,Q+.006,mt,-Math.PI/2+I(k,-.45,.45),k()*6.3,I(k,-.3,.3),I(k,.04,.065),qo(k).multiplyScalar(I(k,.85,1.25))):I0(y,kt,Q+.012,mt,-Math.PI/2+I(k,-.6,.6),k()*6.3,I(k,-.6,.6),I(k,.07,.11),new G0(I(k,.42,.58),I(k,.28,.38),I(k,.1,.16)))}})(Ue,Lo,xe,ce,64);const F=l0(60613);((Z,X,ot,Q,J,pt)=>{for(let nt=0;nt<pt;nt++){const vt=I(F,X,ot),kt=(nt%2===0?-1:1)*(Q-I(F,.28,.8)),mt=Math.round(I(F,7,15));for(let et=0;et<mt;et++){const gt=Math.pow(F(),.7)*I(F,.16,.32),It=F()*Math.PI*2,Pt=vt+Math.cos(It)*gt*1.6,ut=Math.max(-Q+.22,Math.min(Q-.22,kt+Math.sin(It)*gt)),_t=Z.ox+Z.ax*Pt+Z.cx*ut,jt=Z.oz+Z.az*Pt+Z.cz*ut;if(F()<.72)I0(v,_t,J+.006+et*4e-4,jt,-Math.PI/2+I(F,-.3,.3),F()*6.3,I(F,-.25,.25),I(F,.075,.11),qo(F).multiplyScalar(I(F,1,1.3)));else{const Et=F()<.5?new G0(I(F,.5,.62),I(F,.33,.42),I(F,.1,.15)):new G0(I(F,.32,.42),I(F,.2,.26),I(F,.08,.12));I0(y,_t,J+.02,jt,-Math.PI/2+I(F,-.7,.7),F()*6.3,I(F,-.9,.9),I(F,.11,.16),Et)}}}})(Ue,1,Lo-.3,xe,ce,3)}const N0=[];for(const L of o.climbers){const F=L.q[0]-L.p[0],K=L.q[1]-L.p[1],Z=Math.hypot(F,K);if(Z<1)continue;const X=F/Z,ot=K/Z,[Q,J]=Ko(...L.p),pt=Q>29&&Q<29.6&&J<-1.7&&J>-2.1,nt=L.p[0]===-184.28&&L.p[1]===9.32&&L.q[0]===-187.71&&L.q[1]===11.38;if(L.shadeHost){const ut=He.climbers.find(s0=>s0.id==="np-bougainvillea-3"),[_t,jt]=ut.at,Vt=(s0,t0,i0)=>new tt(_t+X*s0+L.n[0]*i0,t0,jt+ot*s0+L.n[1]*i0),Et=(s0,t0,i0)=>T(s0.x,s0.y,s0.z,t0.x,t0.y,t0.z,i0,.8*i0),Ct=l0(42205),qt=l0(42204);let wt=Vt(0,_s-.05,.08);const Rt=Vt(-.04,1.04,.41);Et(wt,Rt,.039),wt=Rt;const Xt=ut.from,r0=19;for(let s0=0;s0<=r0;s0++){const t0=s0/r0,i0=Xt+t0*(ut.height-Xt-.19),c0=Vt(.102*Math.sin(9*t0),i0,.425+.028*Math.sin(19*t0));Et(wt,c0,.037-.027*t0),wt=c0;for(const y0 of[-1,1]){const q0=X0.smoothstep(i0,3.69,4.15),A0=y0<0?.52:.58,L0=X0.lerp(A0,ut.spread*.5-.11,q0),ee=I(Ct,-.12,.18),re=Vt(y0*I(Ct,.04,L0*.57),i0+ee,.49);Et(c0,re,.012);const Y0=i0>3.7?.63:.23;for(let oe=0;oe<7;oe++){const ke=Math.min(.14+q0*.15,ut.height-i0-.03),Ce=Vt(y0*I(Ct,.02,L0),i0+I(Ct,-.21,ke),I(Ct,.49,.8));Et(re,Ce,.005);const co=Ct()<Y0;for(let ts=0;ts<Math.ceil(14*G);ts++){const jn=ts%4===0?c0.clone().lerp(re,qt()):re.clone().lerp(Ce,qt());I0(d,jn.x,jn.y,jn.z,qt()*6,ts*2.4,qt()*6,I(qt,.082,.152),U0(qt,1)),co&&ts%2===0&&(jn.lerp(Ce,I(qt,.72,.97)),I0(x,jn.x,jn.y,jn.z,qt()*6,ts*2.4,qt()*6,I(qt,.041,.069),qo(qt)))}}}}}const vt=L.shadeHost||nt||Q>8&&Q<26.1&&Math.abs(J)<2.3||pt||L.hidden||ll(L.p,L.q)||Fl(L.p,L.q)==="traced"?n0():void 0,[St,kt]=z0(D0,...L.p),mt=Math.hypot(St+3.384,kt-2.459)<.05&&Math.abs(Z-17.1)<.05&&Math.abs(L.top-1.95)<.01,[et,gt]=z0(Xe,...L.p),It=Math.abs(et-1.205)<.02&&Math.abs(gt+1.261)<.02,Pt=Math.max(1,Math.floor(Z/3.2));for(let ut=0;ut<Pt;ut++){if(r()>.8&&L.base===void 0)continue;const _t=(ut+.5)*(Z/Pt)+(L.base===void 0?I(r,-.6,.6):0),jt=L.base===void 0?I(r,1.4,2.6):Z,Vt=L.p[0]+X*(L.stemAt??_t)+L.n[0]*.12,Et=L.p[1]+ot*(L.stemAt??_t)+L.n[1]*.12;if(n(Vt,Et,.05))continue;const Ct=mt&&ut===0?n0():void 0,qt=0;T(Vt-L.n[0]*.06,qt,Et-L.n[1]*.06,Vt-L.n[0]*.04,L.top*.7,Et-L.n[1]*.04,.045,.028);for(let Rt=0;Rt<2;Rt++){const Xt=I(r,-.5,.5);r(),T(Vt-L.n[0]*.04,L.top*.45,Et-L.n[1]*.04,Vt+X*Xt-L.n[0]*.03,L.top-I(r,.3,.6),Et+ot*Xt-L.n[1]*.03,.018,.01)}const wt=Math.round(jt*62*G);for(let Rt=0;Rt<wt;Rt++){const Xt=I(r,-.5,.5)*jt,r0=Math.pow(r(),.7),s0=L.top+.2-r0*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(Xt*1.4));if(s0<.25)continue;const t0=.08+I(r,0,.3)*(1-r0*.6)+(s0>L.top-.25?I(r,-.35,.05):0),i0=I(r,.14,.26),c0=r(),y0=Math.round(I(r,14,26)),q0=qo(r);c0<.25&&q0.setRGB(I(r,.42,.55),I(r,.01,.03),I(r,.08,.14));for(let A0=0;A0<y0+14;A0++){const L0=I(r,-1,1)*i0,ee=I(r,-1,.6)*i0,re=I(r,-.4,1)*i0,Y0=L.p[0]+X*(_t+Xt+L0)+L.n[0]*(t0+re),oe=s0+ee,ke=L.p[1]+ot*(_t+Xt+L0)+L.n[1]*(t0+re);if(oe<.15||n(Y0,ke,-.05)&&oe<2)continue;const Ce=It&&z0(Xe,Y0,ke)[0]<1.99?Bo([d.mats,d.cols,x.mats,x.cols]):void 0;if(A0<y0){const co=q0.clone().multiplyScalar(I(r,.8,1.15));I0(x,Y0,oe,ke,r()*6,r()*6,r()*6,I(r,.045,.07),co)}else I0(d,Y0,oe,ke,r()*6,r()*6,r()*6,I(r,.08,.12),U0(r,1));Ce==null||Ce()}}for(const Rt of[1.2,2,2.8]){if(L.base!==void 0||Rt>L.top-.15||Rt<qt+.3)continue;const Xt=L.p[0]+X*_t+L.n[0]*.035,r0=L.p[1]+ot*_t+L.n[1]*.035;m.obox(Xt,r0,X,ot,jt+.4,.008,Rt-.004,Rt+.004)}Ct==null||Ct(),_.push({x:Vt,z:Et,kind:"cicada"})}if(mt){const ut=l0(2203),_t=l0(22033),jt=(Vt,Et,Ct=!1)=>{const qt=it(Vt.map(([wt,Rt],Xt)=>{const[r0,s0]=z0(D0,L.p[0]+X*wt+L.n[0]*.094,L.p[1]+ot*wt+L.n[1]*.094);return[r0,s0,Rt,Et*.77**Xt]}));for(let wt=1;wt<Vt.length;wt++)if(!(Vt[wt][1]<.9))for(let Rt=0;Rt<4;Rt++){const Xt=qt.getPoint((wt-1+(Rt+.85)/4)/(Vt.length-1)),r0=(Rt%2?-1:1)*I(_t,.065,.19),s0=I(_t,.032,.125),t0=Xt.clone().add(new tt(X*r0+L.n[0]*s0,I(_t,-.14,.09),ot*r0+L.n[1]*s0));T(Xt.x,Xt.y,Xt.z,t0.x,t0.y,t0.z,.004,.0015,S);for(let i0=0;i0<Math.round(17*G);i0++){const{x:c0,y:y0,z:q0}=Xt.clone().lerp(t0,ut());Ct&&i0%5===0&&I0(x,c0,y0,q0,ut()*6,ut()*6,ut()*6,.063,qo(ut)),I0(d,c0,y0,q0,I(ut,.2,2.9),ut()*6.28,ut()*6.28,I(ut,.082,.153),U0(ut,1).multiplyScalar(I(ut,.4,.95)))}}};jt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),jt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),jt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),jt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),jt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),jt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),jt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),jt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),jt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),jt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),jt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(vt==null||vt(),nt)for(const ut of[1,-1]){const _t=ut<0,jt=_t?"np-bougainvillea-1":"np-bougainvillea-2",Vt=He.climbers.find(t0=>t0.id===jt),[Et,Ct]=Vt.at,qt=l0($n(jt)),wt=l0($n(jt+"-leaves")),Rt=(t0,i0,c0)=>new tt(Et+X*ut*t0+L.n[0]*c0,i0,Ct+ot*ut*t0+L.n[1]*c0),Xt=(t0,i0,c0)=>T(t0.x,t0.y,t0.z,i0.x,i0.y,i0.z,c0,.78*c0);let r0=Rt(0,so-.04,.108);const s0=22;for(let t0=0;t0<s0;t0++){const i0=.58+(Vt.height-.72)*t0/(s0-1);if(i0<so+.32)continue;const c0=i0>2.67&&i0<3.98,y0=c0?(_t?.024:-.114)+.018*Math.sin(t0*1.44):.095+.05*Math.sin(t0*.81),q0=Rt(y0,i0,.12+.02*Math.cos(t0));if(Xt(r0,q0,.038-.025*t0/s0),r0=q0,c0){N0.push({joint:q0,side:ut,node:Rt});continue}const A0=i0>3.98,L0=A0?_t?.98:.85:.52,ee=Rt(I(qt,.08,L0*.67),i0+.05,A0?.35:.28);Xt(q0,ee,.011);const re=i0>(_t?3.9:3.1)||i0>1.7&&qt()<.19;for(let Y0=0;Y0<(A0?28:14);Y0++){const oe=Rt(I(qt,.03,L0),i0+I(qt,-.17,A0?.23:.14),A0?I(qt,.46,.82):I(qt,.32,.67));Xt(ee,oe,.004);for(let ke=0;ke<Math.ceil(10*G);ke++){const Ce=ee.clone().lerp(oe,wt());if(I0(d,Ce.x,Ce.y,Ce.z,wt()*6,wt()*6,wt()*6,I(wt,.075,.124),U0(wt,1)),re&&ke%2===0){const co=ee.clone().lerp(oe,I(wt,.72,1));I0(x,co.x,co.y,co.z,wt()*6,wt()*6,wt()*6,I(wt,.044,.061),qo(wt))}}}}}}const o0=(L,F,K,Z,X)=>{const ot=L===-168.46&&F===11.7&&!Mr(L,F);if(!ot&&n(L,F,.3))return;const Q=l0(Math.round(L*1009+F*1709)),J=l0(Math.round(F*1777+L*379)),pt=new tt(L+I(Q,-.14,.14),K*.49,F+I(Q,-.14,.14)),nt=L===-193.2&&F===20.6?so-.04:ot?-.02:0;T(L,nt,F,pt.x,pt.y,pt.z,.16,.11);const vt=X?6:5;for(let St=0;St<=vt;St++){const kt=St*2*Math.PI/vt+I(Q,-.25,.25),mt=St===vt?0:Z*I(Q,.36,.52),et=new tt(L+Math.cos(kt)*mt,K*(St===vt?.87:I(Q,.65,.78)),F+Math.sin(kt)*mt);ot&&(et.y=4.56+.42*(et.y-4.56)),T(pt.x,pt.y,pt.z,et.x,et.y,et.z,.084,.043);for(let gt=0;gt<6;gt++){const It=kt+gt*2.4,Pt=Z*I(Q,.11,.27),ut=et.clone().add(new tt(Pt*Math.cos(It),Z*I(Q,-.025,.21),Pt*Math.sin(It)));T(et.x,et.y,et.z,ut.x,ut.y,ut.z,.034,.012);const _t=Z*I(Q,.14,.21);W(ut.x,ut.y,ut.z,_t*(ot?.68:.82),ot?.71:.84);for(let jt=0;jt<18;jt++){const Vt=jt*2.4+It,Et=(jt+.5)/9-1,Ct=Math.sqrt(1-Et*Et),qt=new tt(Math.cos(Vt)*Ct,Et*.84,Math.sin(Vt)*Ct).multiplyScalar(_t),wt=ut.clone().addScaledVector(qt,.53),Rt=ut.clone().add(qt);ot&&(Rt.y-=.19*Ct*Ct),T(ut.x,ut.y,ut.z,Rt.x,Rt.y,Rt.z,.011,.004);for(let Xt=0;Xt<Math.ceil(6+6*G);Xt++){const r0=Rt.clone().lerp(wt,J()*.42);I0(d,r0.x,r0.y,r0.z,I(J,.55,2.25),Math.PI/2-Vt+I(J,-1.35,1.35),I(J,-.75,.75),I(J,.1,.18),ot?U0(J,2).multiplyScalar(1.28):U0(J,gt%3===0?2:0))}}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},S0=(L,F,K,Z,X)=>{const ot=l0(Math.round(L*1009+F*1709)),Q=l0(Math.round(F*1777+L*379)),J=(mt,et,gt,It)=>T(mt.x,mt.y,mt.z,et.x,et.y,et.z,gt,It,S),pt=new tt(L,0,F),nt=new tt(L+X[0],K*.4,F+X[1]),vt=pt.clone().lerp(nt,.5).add(new tt(-X[0]*.12,0,-X[1]*.12));J(pt,vt,.17,.145),J(vt,nt,.145,.125);const St=(mt,et,gt,It,Pt)=>{const ut=U0(Q,Pt?0:2).multiplyScalar(1.4);I0(h,mt.x,mt.y,mt.z,gt,et,I(Q,-.45,.45),It*I(Q,.85,1.25),ut)},kt=7;for(let mt=0;mt<kt;mt++){const et=mt===kt-1,gt=mt*2*Math.PI/(kt-1)+I(ot,-.25,.25),It=(_t,jt,Vt=gt)=>new tt(nt.x+Math.cos(Vt)*_t*Z,jt*K,nt.z+Math.sin(Vt)*_t*Z),Pt=It(et?.05:.2,I(ot,.56,.61)),ut=It(et?.1:I(ot,.42,.5),I(ot,.72,.8));J(nt,Pt,.082,.056),J(Pt,ut,.056,.032);for(let _t=0;_t<7;_t++){const jt=gt+(et?_t*.9:(_t-3)*.23)+I(ot,-.1,.1),Vt=et?I(ot,.12,.4):_t%2?I(ot,.52,.72):I(ot,.74,.93),Et=It(Vt,.97-.4*Vt*Vt+I(ot,-.07,.06),jt),Ct=Pt.clone().lerp(ut,I(ot,.45,1)),qt=Ct.clone().lerp(Et,.55).add(new tt(0,.05*K,0));J(Ct,qt,.024,.015),J(qt,Et,.015,.006);const wt=Math.ceil(10+8*G);for(let Rt=0;Rt<wt;Rt++){const Xt=Math.sqrt((Rt+.5)/wt),r0=Xt<.5?Ct.clone().lerp(qt,Xt*2):qt.clone().lerp(Et,Xt*2-1);St(r0,-Math.PI/2-jt+I(Q,-1.5,1.5)*(1.25-.6*Xt),I(Q,-.55,.3)-.4*Xt,1.55,Rt%3===0)}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},P0=(L,F,K)=>{const Z=L+I(r,-.4,.4),X=F+I(r,-.4,.4);T(L,0,F,Z,K,X,.26,.2,P),T(Z,K-.6,X,Z,K+.15,X,.3,.34,P);const ot=26;for(let Q=0;Q<ot;Q++){const J=Q%3===0,pt=J?I(r,.35,.75):I(r,-.45,.1),nt=Q*2.399+r()*.25;I0(c,Z,K+(J?.12:0),X,pt,nt,I(r,-.15,.15),(J?.75:1)*I(r,.9,1.15),U0(r,2))}E.push({x:L,z:F,r:.35})},b0=(L,F,K)=>{T(L,0,F,L,K*.3,F,.12,.1);const Z=new vo(.06,.5,K-.7,10,6),X=Z.getAttribute("position");for(let Q=0;Q<X.count;Q++){const J=X.getY(Q)/(K-.7)+.5,pt=Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*.5+.04,nt=Math.atan2(X.getZ(Q),X.getX(Q)),vt=pt*(.9+.15*Math.sin(nt*5+J*9));X.setXYZ(Q,Math.cos(nt)*vt,X.getY(Q),Math.sin(nt)*vt)}Z.computeVertexNormals(),Z.translate(L,.7+(K-.7)/2,F),g.push(Z);const ot=Math.round(1700*G);for(let Q=0;Q<ot;Q++){const J=r(),pt=.6+J*(K-.6),nt=.55*Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,vt=r()*Math.PI*2;I0(l,L+Math.cos(vt)*nt,pt,F+Math.sin(vt)*nt,I(r,-1.2,0),vt+Math.PI/2,I(r,-.5,.5),I(r,.13,.18),U0(r,1))}},[M0,C0]=ct(D0,-2.93,-.24);if(!n(M0,C0,.3)){const L=l0(22031);it([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),it([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=l0(22034);for(const K of[-1,1]){const Z=K<0?-.88:.36,X=K<0?2.24:2.56;for(let ot=0;ot<5;ot++){const Q=I(L,-3.05,-2.42),J=K*(.32+ot*.29),pt=I(L,2.71,3.16),nt=it([[-2.86,Z,X,.033],[(Q-2.86)/2,Z*.45+J*.55,X+(pt-X)*.37,.021],[Q,J,pt,.008]]),[vt,St]=ct(D0,Q,J);q(vt,pt,St,I(L,.26,.41),162,1,d,.155,void 0,F);const kt=nt.getPoint(.64),[mt,et]=ct(D0,Q+.115,J+K*.09),gt=Math.max(2.45,pt-.28);T(kt.x,kt.y,kt.z,mt,gt,et,.014,.003,S),q(mt,gt,et,I(L,.124,.195),59,1,d,.14,void 0,F)}}}o0(-149.3,37,4.6,2.6,!0),o0(-147.2,42.8,4.2,2.4,!0),o0(-168.46,11.7,6,3.4,!1),o0(-163,15.9,5.2,3,!1);{const K=25*Math.PI/180,Z=(Q,J,pt)=>new tt(-175.35+Q*Math.cos(K)+pt*Math.sin(K),_s+J,7-Q*Math.sin(K)+pt*Math.cos(K)),X=(Q,J=!1)=>{const pt=Q.map(([Vt,Et,Ct])=>Z(Vt,Et,Ct)),nt=pt.length-1,vt=24,St=[],kt=[],mt=new tt,et=new tt(0,1,0),gt=(Vt,Et,Ct,qt,wt=!1)=>{const Rt=new tt(1,0,0).cross(Et).normalize(),Xt=Et.clone().cross(Rt),r0=St.length;for(let s0=0;s0<vt;s0++){const t0=2*Math.PI*s0/vt,i0=t0+.24*qt+.09*Math.sin(3*qt);mt.copy(Xt).multiplyScalar(Math.cos(t0)).addScaledVector(Rt,Math.sin(t0));const c0=Math.pow(.5+.5*Math.cos(7*i0+Math.sin(3*t0)),4),y0=Math.hypot(2.65*Math.sin(.5*(t0-1.25-.42*Math.sin(qt))),4.3*(qt-nt*.62)),q0=.16*(1-X0.smoothstep(y0,.05,.59)),A0=.037*Math.sin(3*i0)+.023*Math.sin(5*i0+.8),L0=J?(1-X0.smoothstep(qt,.12,.97))*(.14+.105*Math.cos(5*i0)):0,ee=J?0:X0.smoothstep(qt,nt-.95,nt-.1)*(1-X0.smoothstep(qt,nt+.22,nt+.75))*(.36+.115*Math.sin(4*t0+pt[nt].x)+.08*Math.cos(7*i0))*Math.max(0,1+Math.min(0,mt.z)*3),re=Ct*((wt?1:.935+A0-.128*c0-q0)+L0+ee);if(St.push(Vt.clone().addScaledVector(mt,re)),!r0)continue;const Y0=r0+s0,oe=r0+(s0+1)%vt;kt.push(Y0-vt,Y0,oe,Y0-vt,oe,oe-vt)}};for(let Vt=0;Vt<=nt*6;Vt++){const Et=Vt/6,Ct=Math.min(nt-1,Math.floor(Et)),qt=pt[Ct].clone().lerp(pt[Ct+1],Et-Ct),wt=pt[Ct+1].clone().sub(pt[Ct]).normalize();Vt===nt*6?wt.copy(et):Ct>0&&Vt%6===0&&wt.add(pt[Ct].clone().sub(pt[Ct-1]).normalize()).normalize();const Rt=X0.lerp(Q[Ct][3],Q[Ct+1][3],Et-Ct);gt(qt,wt,Rt,Et)}const It=pt[nt],Pt=Q[nt][3],ut=(Vt,Et)=>gt(It.clone().addScaledVector(et,Vt*Pt),et,Et*Pt,nt+Vt,!0);J?(ut(.45,.835),ut(.86,.49)):(ut(.38,.9),ut(.7,.71),ut(.77,.59),ut(.69,.49));const _t=new To().setFromPoints(St);_t.setIndex(kt),_t.computeVertexNormals(),M.push(_t);const jt=(Vt,Et)=>{const Ct=new To().setFromPoints(Vt),qt=[];for(let wt=1;wt<vt-1;wt++)qt.push(0,Et?wt:wt+1,Et?wt+1:wt);return Ct.setIndex(qt),Ct.computeVertexNormals(),Ct};if(M.push(jt(St.slice(0,vt),!0)),(J?M:zt).push(jt(St.slice(-vt),!1)),!J&&Pt>.12){const Vt=It.x<-175.35,Et=new tt(Vt?-.62:.37,Vt?.04:.21,1).normalize(),Ct=It.clone().lerp(pt[nt-1],Vt?.28:.13),qt=Ct.clone().addScaledVector(Et,1.59*Pt),wt=qt.clone().addScaledVector(Et,.13*Pt);T(Ct.x,Ct.y,Ct.z,qt.x,qt.y,qt.z,.86*Pt,.61*Pt),T(qt.x,qt.y,qt.z,wt.x,wt.y,wt.z,.61*Pt,.44*Pt);const Rt=new Wi(.53*Pt,14);Rt.applyQuaternion(new Kn().setFromUnitVectors(new tt(0,0,1),Et));const Xt=qt.clone().addScaledVector(Et,.09*Pt);zt.push(Rt.translate(Xt.x,Xt.y,Xt.z))}};X([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),X([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),X([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),X([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),X([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const ot=l0(122205);for(const[Q,J,pt,nt]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const vt=Z(Q,J,pt);for(let St=0;St<16;St++){const kt=St*2.4;I0(d,vt.x+nt*.68*Math.cos(kt),vt.y+nt*.68,vt.z+nt*.68*Math.sin(kt),I(ot,.2,1.4),kt,0,I(ot,.07,.14),U0(ot,2))}}E.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}o0(-158.37,62.56,4,2.2,!0),o0(-139,47,5,3,!1),o0(-166.5,79.7,4.2,2.4,!0);const $0=n0();P0(-188.4,75.6,9),$0();for(const[L,F,K]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])P0(L,F,K);const ft=n0();P0(-190,12,10),b0(-187.5,22,9),b0(-187,18,8.5),ft(),o0(-193.2,20.6,5.7,3.6,!1);for(const[L,F,K]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])b0(L,F,K);const Lt=(L,F,K)=>{for(let X=0;X<34;X++){const ot=X/34,Q=.15+ot*1.15,J=new G0(I(r,.1,.14),I(r,.2,.25),I(r,.15,.19));I0(f,L,.04,F,-Q,X*2.399+r()*.2,0,K*(1.05-ot*.45)*I(r,.9,1.1),J)}E.push({x:L,z:F,r:.35*K+.2})},Yt=(L,F,K=1)=>{for(let Z=0;Z<12;Z++){const X=r()*6.3,ot=I(r,.1,.6);T(L,0,F,L+Math.sin(X)*Math.sin(ot)*.5*K,Math.cos(ot)*.5*K,F+Math.cos(X)*Math.sin(ot)*.5*K,.012*K,.01*K),I0(f,L+Math.sin(X)*Math.sin(ot)*.5*K,Math.cos(ot)*.5*K,F+Math.cos(X)*Math.sin(ot)*.5*K,-ot-.2,X,I(r,-.3,.3),I(r,.5,.75)*K,U0(r,0))}for(let Z=0;Z<4;Z++){const X=L+I(r,-.25,.25),ot=I(r,.85,1.1)*K,Q=F+I(r,-.25,.25);T(L,0,F,X,ot,Q,.009*K,.005*K),I0(w,X,ot,Q,0,r()*6,1.4,.06,new G0(.8,.28,.03))}E.push({x:L,z:F,r:.4})},p0=n0();P0(-169.9,11.6,5.4),p0();const m0=n0();P0(-169.7,28.4,4.3),m0(),Yt(-178.87,26.5,2.4),Yt(-178.15,26.19,2.1);const V0=n0();Yt(-172.2,28.4),V0(),Lt(-178,28.1,.75);const ie=n0();Lt(-183.1,12.5,.9),ie(),Lt(-169.4,12.2,.7);const le=(L,F,K,Z,X,ot,Q=0,J=0)=>{const pt=Math.hypot(K-L,Z-F),nt=(K-L)/pt,vt=(Z-F)/pt,St=new tn(pt-Q,X-.08,ot-.1);if(J>0){const mt=St.getAttribute("position");for(let et=0;et<mt.count;et++)mt.getX(et)<0&&mt.setX(et,mt.getX(et)+J)}St.rotateY(-Math.atan2(vt,nt)),St.translate((L+K-Q*nt)/2,(X-.08)/2,(F+Z-Q*vt)/2),g.push(St);const kt=Math.round(pt*ot*260*G);for(let mt=0;mt<kt;mt++){const et=I(r,0,pt-Q),gt=r();let It=I(r,-.5,.5)*ot,Pt=I(r,.05,X);gt<.4?Pt=X+I(r,-.04,.02):It=(gt<.7?-.5:.5)*ot+I(r,-.03,.03);const ut=et<J?Bo([l.mats,l.cols]):void 0;I0(l,L+nt*et-vt*It,Pt,F+vt*et+nt*It,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.07*I(r,.8,1.2),U0(r,1)),ut==null||ut()}for(let mt=.3;mt<pt-Q;mt+=.6)E.push({x:L+nt*mt,z:F+vt*mt,r:ot*.5+.05})};for(const[L,F,K]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Z=L<=.2?n0(!0):void 0,X=L===3.1?4.75-L:0;le(...ct(ne,L,1.23),...ct(ne,F,1.23),K,.59,0,X);for(let ot=L+.28;ot<F;ot+=.47){const[Q,J]=ct(ne,ot,1.11),pt=ot<L+X?n0(!0):void 0;q(Q,K-.1,J,.24,95,0,d,.072,{col:()=>new G0(.36,.45,.84),frac:.24,sc:w,size:.043}),pt==null||pt()}Z==null||Z()}{const L=l0(22862540),F=new tn(2,2,2,27,9,6).toNonIndexed(),K=F.getAttribute("position");for(let jt=0;jt<K.count;jt++){const Vt=K.getX(jt),Et=K.getY(jt),Ct=K.getZ(jt),qt=X0.smoothstep(Et,.35,1),wt=1-X0.smoothstep(Vt,-1,-.74),Rt=1.63+1.49*Vt+wt*(.093*Ct*Ct+.06*qt),Xt=X0.smoothstep(Rt,2.02,3.1),r0=1.29-.15*wt+.044*Math.sin(Rt*5+Ct)+.024*Math.cos(13*Rt-Ct)-.047*Ct*Ct,s0=X0.lerp(r0,1.46,Xt),t0=Et===-1?-.01:.24+(s0-.24)*(.5+.5*Et),i0=X0.clamp(.235+.2*Rt,.425,.835),c0=1-X0.smoothstep(t0-i0,.03,.35),y0=1.284+Ct*(.235-.042*qt-.046*wt)+.013*Math.sin(9*Rt+Et),q0=X0.lerp(y0,1.23+.245*Ct,Xt),A0=X0.lerp(q0,.984+.009*Math.sin(13*Rt),c0*Math.max(0,-Ct)),[L0,ee]=ct(ne,Rt,A0);K.setXYZ(jt,L0,t0,ee)}F.computeVertexNormals(),g.push(F);const Z=new tt,X=new tt,ot=new tt,Q=new tt,J=new tt,pt=new tt,nt=new tt,vt=new Be,St=new tt,kt=new tt,mt=l0(25402286),et=l0(22862541),gt=new xn(Z,X,ot);for(let jt=0;jt<K.count;jt+=3){Z.fromBufferAttribute(K,jt),X.fromBufferAttribute(K,jt+1),ot.fromBufferAttribute(K,jt+2),gt.getNormal(Q);const Vt=-Q.x*ne.cx-Q.z*ne.cz,Et=-Q.x*ne.ax-Q.z*ne.az,Ct=Math.max(.08,Vt,Et*1.52,Q.y*.55),qt=Math.floor(685*Math.sqrt(G)*gt.getArea()*Ct+L());for(let wt=0;wt<qt;wt++){nt.lerpVectors(Z,X,L()).lerp(ot,1-Math.sqrt(L()));const[Rt,Xt]=z0(ne,nt.x,nt.z);if(nt.y<Math.min(.87,Math.max(.45,.26+.2*Rt)))continue;pt.set(0,1,0),Math.abs(Q.y)>.94&&pt.set(1,0,0),pt.cross(Q).normalize().applyAxisAngle(Q,mt()*Math.PI);const r0=X0.smoothstep(nt.y,.58,1.37),s0=X0.smoothstep(Rt,2.16,3.1),t0=X0.smoothstep(Rt,.31,2.95)*(.36+.64*r0),i0=U0(mt,mt()<.26+.55*t0?2:1).multiplyScalar((I(mt,.86,1.51)+.28*r0)*(1+.19*t0));i0.r*=1+.28*r0+.21*t0,i0.b*=1-.14*r0-.17*t0;for(const c0 of[-1,1]){J.copy(pt).multiplyScalar(c0).addScaledVector(Q,I(mt,.27,.83)),J.y+=I(mt,-.21,.16)+.25*r0,J.normalize(),St.crossVectors(J,Q).normalize().applyAxisAngle(J,I(mt,-.62,.62)),vt.makeBasis(St,J,kt.crossVectors(St,J));const y0=.89*(Xt-.921);vt.scale(kt.setScalar(Math.min(y0,I(mt,.049-.01*s0,.09-.025*s0)))).setPosition(nt),l.add(vt,i0.clone().multiplyScalar(I(mt,.79,1.18)))}if(nt.y>1.01&&Xt<1.26&&et()<.031){const c0=new G0(.35,.48,.91).multiplyScalar(I(et,.81,1.13));for(let y0=0;y0<4;y0++)I0(w,nt.x,nt.y,nt.z,et()*6,y0*2.4,et()*6,I(et,.024,.043),c0)}}}const It=new tn(2,2,2,20,9,5).toNonIndexed(),Pt=It.getAttribute("position");for(let jt=0;jt<Pt.count;jt++){const Vt=Pt.getX(jt),Et=Pt.getY(jt),Ct=Pt.getZ(jt),qt=4.033+.941*Vt,wt=X0.smoothstep(qt,3.1,3.44),Rt=X0.smoothstep(qt,3.77,4.38),Xt=Rt*Math.sin(Math.PI*X0.clamp((qt-3.77)/1.31,0,1)),r0=Ct*Ct*X0.smoothstep(Et,.48,1),t0=.588+(1.46+wt*(.029+.019*Math.sin(qt*9+Ct)-.043*r0)+Xt*(.21-.109*r0+.016*Math.cos(21*qt))-.588)*(.5+.5*Et),i0=X0.smoothstep(t0,.845,1.22),y0=1.23+(.245+wt*(.009*Math.sin(qt*11+Et)-.046*r0)+Xt*(.02-.08*Et*Et))*Ct+wt*(.042-.018*Rt)*(1-i0),[q0,A0]=ct(ne,qt,y0);Pt.setXYZ(jt,q0,t0,A0)}It.computeVertexNormals(),g.push(It);const ut=l0(22862544),_t=l0(22862555);for(let jt=0;jt<Pt.count;jt+=3){gt.setFromAttributeAndIndices(Pt,jt,jt+1,jt+2),gt.getNormal(Q);const Vt=-Q.x*ne.cx-Q.z*ne.cz,Et=Math.max(0,Vt,Q.y*.36),Ct=Math.floor(1990*Math.sqrt(G)*gt.getArea()*Et+ut());for(let qt=0;qt<Ct;qt++){nt.lerpVectors(Z,X,ut()).lerp(ot,1-Math.sqrt(ut()));const[wt,Rt]=z0(ne,nt.x,nt.z);if(nt.y<.865)continue;const Xt=X0.smoothstep(wt,3.82,4.49),r0=I(ut,.042,.067)+Xt*I(ut,.009,.032),s0=Math.min(r0,.88*(5.02-wt),.88*(Rt-.922));if(s0<.029)continue;pt.set(0,1,0),Math.abs(Q.y)>.94&&pt.set(1,0,0),pt.cross(Q).normalize().applyAxisAngle(Q,ut()*6.28),J.copy(pt).addScaledVector(Q,I(ut,.36,1.12)),J.y+=I(ut,-.17,.56),J.normalize(),St.crossVectors(J,Q).normalize().applyAxisAngle(J,I(ut,-.58,.58)),vt.makeBasis(St,J,kt.crossVectors(St,J)),vt.scale(kt.setScalar(s0)).setPosition(nt);const t0=X0.smoothstep(nt.y,.86,1.45),i0=X0.smoothstep(wt+.055*Math.sin(18*nt.y),4.13,4.97),c0=U0(ut,ut()<.81-.19*Xt?2:0);c0.r*=1.31+.19*t0-.09*Xt,c0.b*=.78-.09*t0+.12*Xt,c0.multiplyScalar((I(ut,.94,1.82)+t0*.42)*(.8+.2*t0)*(1-.35*i0)),l.add(vt,c0),Vt>.55&&_t()<Xt*(.13+.32*i0)*t0&&(J.applyAxisAngle(Q,I(_t,1.45,3.17)),St.crossVectors(J,Q).normalize(),vt.makeBasis(St,J,kt.crossVectors(St,J)),vt.scale(kt.setScalar(s0*I(_t,.72,.98))).setPosition(nt),l.add(vt,c0.multiplyScalar(I(_t,1.15,1.45))))}}}for(const L of[-1,1]){const F=ct($e,-.3,L*1.6),K=ct($e,-3.7,L*1.6),Z=n2(...ct($e,-1.5,L*1.6))?n0():void 0;le(...F,...K,L>0?1.1:.74,.68),Z==null||Z()}const ae=n0(!0);le(se.x0+.6,se.z1-.55,se.x1-2.2,se.z1-.55,.85,.7,se.x1-2.2-o2),ae();const R0=n0();le(se.x0+.5,se.z0+.8,se.x0+.5,se.z1-2.6,.95,.7),R0();const te=n0();le(se.x0+1.2,se.z0+.5,se.x1-3,se.z0+.5,.8,.6),te();const pe=(L,F,K)=>{const{point:Z,rise:X,dx:ot,dz:Q}=In[L],{inset:J,depth:pt=.7,height:nt=.9}=B1,vt=K-F,St=2.31*L,kt=_t=>{const jt=_t+St;return nt+.047*Math.sin(4.1*jt)+.039*Math.sin(7.6*jt+St)+.024*Math.sin(15.1*jt)+(L>=4?.047:0)},mt=(_t,jt)=>pt*.41+Math.sin(Math.PI*jt)*(.072+.044*Math.sin(5.1*_t+St)+.021*Math.cos(12*_t+3*jt))-.072*jt**6,et=new tn(vt,1,1,Math.ceil(vt/.14),5,4),gt=et.getAttribute("position");for(let _t=0;_t<gt.count;_t++){const jt=gt.getX(_t)+vt/2+F,Vt=gt.getY(_t)+.5,Et=gt.getZ(_t)*2,Ct=Et>0?mt(jt,Vt):pt*.41-.039*Vt**5;gt.setY(_t,Vt*(kt(jt)-.044-.072*Et**4)),gt.setZ(_t,Et*Ct)}et.computeVertexNormals(),et.rotateY(-Math.atan2(Q,ot));const[It,Pt]=Z((F+K)/2,J);g.push(et.translate(It,X,Pt));const ut=l0(2206e3+L);for(let _t=0;_t<vt*650*G;_t++){const jt=I(ut,F,K),Vt=ut(),Et=Vt<.32,Ct=Et?1:I(ut,.14,.98),qt=Et?I(ut,-1,1):Vt<.86?1:-1,wt=qt*(qt>0?mt(jt,Ct):pt*.41-.039*Ct**5),[Rt,Xt]=Z(jt,J-wt-I(ut,-.012,.049)),r0=Ct*(kt(jt)-.072*qt**4)+I(ut,-.032,.021),s0=.5+.3*Math.sin(3.8*jt+St)+.2*Math.sin(10.9*jt+St),t0=U0(ut,ut()<.13+.52*s0?2:1);t0.r*=1.23+.32*s0,t0.g*=.68+.21*s0,t0.multiplyScalar((.54+.68*Ct)*(.68+.69*s0)),I0(l,Rt,X+r0,Xt,ut()*6,_t*2.4,ut()*6,I(ut,.064,.11),t0)}};for(const[L,F]of[[gd,Tl],[B1,In]]){const K=F===In,Z=l0(K?22062204:22052204),{inset:X,depth:ot=.7,height:Q=.9}=L;for(const J of L.edges){const{solid:pt,len:nt,dx:vt,dz:St,rise:kt,point:mt}=F[J];for(const[et,gt]of pt){const It=et+(K&&J===4?.48:et>0?.12:J===0?.15:-.08),Pt=gt-(K?J===2?.48:J===8?.84:-.08:gt<nt||J===1?.12:J===6?.15:-.08);if(K){pe(J,It,Pt);continue}const[ut,_t]=mt((It+Pt)/2,X),jt=new tn(Pt-It,Q-.075,ot-.12);jt.rotateY(-Math.atan2(St,vt)),g.push(jt.translate(ut,kt+(Q-.075)/2,_t));for(let Vt=0;Vt<(Pt-It)*650*G;Vt++){const Et=I(Z,It,Pt),Ct=Z(),qt=Q+.025*Math.sin(Et*6)+.013*Math.sin(Et*11),wt=Ct<.38?qt+I(Z,-.036,.02):I(Z,.09,qt),Rt=Ct<.38?I(Z,-.5,.5):Ct<.82?-.46:.46,[Xt,r0]=mt(Et,X+ot*Rt+I(Z,-.025,.025)),s0=U0(Z,Z()<.22?2:1).multiplyScalar(.64+.52*wt);I0(l,Xt,kt+wt,r0,Z()*6,Vt*2.4,Z()*6,I(Z,.052,.092),s0)}}}}{const L=20*Math.PI/180,F=Math.cos(L),K=Math.sin(L),Z=Math.round(9e3*G);for(let X=0;X<Z;X++){const ot=I(r,se.x0+.9,se.x1-.3),Q=I(r,se.z0+.9,se.z1-1);if(Mr(ot,Q))continue;const J=new G0(I(r,.05,.1),I(r,.12,.2),I(r,.025,.045)),pt=I(r,-.35,.35),nt=r()*6.3,vt=I(r,-.3,.3),St=I(r,.06,.11);if(n2(ot,Q))continue;const kt=ot+169.65,mt=Q-18.1;if(Math.abs(F*kt-K*mt)<.59+.06&&Math.abs(K*kt+F*mt)<.42+.06)continue;const et=X0.smoothstep(Math.hypot(ot+169,Q-20),1.6,3.4);I0(p,ot,0,Q,pt,nt,vt,St*(.36+.64*et),J)}}for(const L of Ci.trees.slice(1)){const[F,K]=L.point;T(F,0,K,F,L.trunk+.54,K,.065,.04),q(F,L.trunk+L.crownHeight/2,K,L.crown/2,960,1,d,.076),E.push({x:F,z:K,r:.15})}for(const L of ps.cypresses)b0(L.at[0],L.at[1],L.height);for(const L of Js.planters){const F=L.id===ps.lamp.bed?n0(!0):void 0,K=(L.o[0]+L.o[1])/2;le(...ct(Xe,L.s[0],K),...ct(Xe,L.s[1],K),L.planting.height,.34);for(let Z=L.s[0]+.2;Z<L.s[1];Z+=.37){const[X,ot]=ct(Xe,Z,K),Q=L.id==="elena-south-east-bed-mouth"&&Z<1.8,J=I(Ft,1.14,1.38);q(X,Q?J-.075:J,ot,Q?.159:.245,126,0,d,.068,{col:()=>new G0(.85,.15,.025),frac:.12,sc:w,size:.044})}F==null||F()}{const L=l0(23302358),F=l0(23302367),K=new tn(2,2,2,32,10,4).toNonIndexed(),Z=K.getAttribute("position");for(let qt=0;qt<Z.count;qt++){const wt=Z.getX(qt),Rt=Z.getY(qt),Xt=Z.getZ(qt),r0=1-X0.smoothstep(wt,-1,-.72),s0=X0.smoothstep(Rt,.38,1),t0=3.51+1.64*wt+r0*.07*Xt*Xt-.035*(1-r0)*s0,c0=.097+(1.28-.94*r0+.042*Math.cos(6*t0+Xt)+.026*Math.sin(15*t0)-.042*Xt*Xt-.097)*(.5+.5*Rt),y0=X0.smoothstep(c0,.16,.39),q0=.012*Math.sin(11*t0+5*Rt),A0=-1.125+.072*Xt+y0*(.041-.014*s0+q0+Xt*(.047-.021*s0-.021*r0)),[L0,ee]=ct(Xe,t0,A0);Z.setXYZ(qt,L0,c0,ee)}K.computeVertexNormals(),g.push(K);const X=new xn,ot=new tt,Q=new tt;for(let qt=0;qt<Z.count;qt+=3){X.setFromAttributeAndIndices(Z,qt,qt+1,qt+2),X.getNormal(ot);const wt=ot.x*Xe.cx+ot.z*Xe.cz,Rt=Math.max(wt,Math.abs(ot.x*Xe.ax+ot.z*Xe.az),ot.y,0),Xt=Math.floor(X.getArea()*Rt*2130*Math.sqrt(G)+L());for(let r0=0;r0<Xt;r0++){Q.lerpVectors(X.a,X.b,L()).lerp(X.c,1-Math.sqrt(L()));const[,s0]=z0(Xe,Q.x,Q.z),t0=Math.min(I(L,.052,.085),.87*(s0+1.222),.87*(Q.y-.153));if(t0<.036)continue;const i0=U0(L,L()<.24?2:0).multiplyScalar(I(L,.86,1.53)+.32*Q.y);if(I0(l,Q.x,Q.y,Q.z,I(L,.34,2.57),L()*6.28,L()*6.28,t0,i0),Q.y>1.13&&wt>.2&&F()<.012)for(let c0=0;c0<4;c0++)I0(w,Q.x,Q.y,Q.z,F()*6,c0*2.4,F()*6,.036,new G0(.87,.081,.018))}}const J=l0(23302196),pt=ps.lamp,nt=f.geo.getAttribute("position");for(const[qt,wt,Rt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Xt=0;Xt<46;Xt++){const[r0,s0]=ct(Xe,qt+I(J,-.036,.036),wt+I(J,-.018,.018)),t0=I(J,.54,1.18)*Rt;Pa.set(-I(J,.16,1.08),2.4*Xt,I(J,-.3,.3),"YXZ"),Ns.compose(m1.set(r0,.104,s0),Sa.setFromEuler(Pa),Vs.setScalar(t0));let i0=!0;for(let c0=0;c0<nt.count;c0++){Q.fromBufferAttribute(nt,c0).applyMatrix4(Ns);const[y0,q0]=z0(Xe,Q.x,Q.z),A0=.094*t0*Math.abs(nt.getY(c0));if(q0-A0<-1.239||q0+A0>-.856||Math.hypot(y0-pt.s,q0-pt.o)<.096+A0||Q.y-A0<.168&&(y0-A0<.982||q0-A0<-1.218||q0+A0>-1.032)){i0=!1;break}}i0&&f.add(Ns,U0(J,2).multiplyScalar(I(J,.71,1.85)))}const vt=l0(2265067);for(let qt=0;qt<24;qt++){const[wt,Rt]=ct(Xe,1.143+I(vt,-.012,.012),-1.541+I(vt,-.012,.012)),Xt=I(vt,.19,1.03);I0(f,wt,-.001,Rt,-Xt,.55+I(vt,-.23,.305),I(vt,-.09,.09),I(vt,.073,.114)+.033*Xt,U0(vt,2).multiplyScalar(I(vt,.82,1.68)))}const St=(qt,wt,Rt)=>{const[Xt,r0]=ct(Xe,qt,wt);return new tt(Xt,Rt,r0)},kt=l0(22872330),mt=new tt,et=(qt,wt,Rt,Xt)=>T(qt.x,qt.y,qt.z,wt.x,wt.y,wt.z,Rt,Xt),gt=[1.848,-1.073,1.288];let It=St(1.88,-1.146,.096);for(const[qt,wt,Rt,Xt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...gt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const r0=St(qt,wt,Rt);et(It,r0,.015,.011),It=r0;for(let s0=0;s0<4;s0++){const t0=qt-Xt*(1-.45*s0),i0=s0===0?-.963:I(kt,-1.09,-.976),c0=St(t0,i0,Rt+I(kt,-.075,.156));et(r0,c0,.007,.003);for(let y0=0;y0<Math.round(48*G);y0++)mt.lerpVectors(r0,c0,kt()),I0(d,mt.x,mt.y,mt.z,kt()*3,2.4*y0,kt()*6,I(kt,.038,.081),U0(kt).multiplyScalar(I(kt,.92,1.64)));if(s0===0&&(Rt<.4||Rt>1.2))for(let y0=0;y0<9;y0++)mt.lerpVectors(r0,c0,I(kt,.7,1)),I0(w,mt.x,mt.y,mt.z,2.4*y0,kt()*6,kt()*6,I(kt,.023,.043),new G0(.92,I(kt,.035,.14),.012))}}const Pt=l0(22872358),ut=(qt,wt,Rt,Xt=1)=>{const r0=new tt,s0=new tt,t0=new tt,i0=new tt,c0=new tt,y0=new Be;let q0=Pt()*Math.PI;for(const[A0,L0,ee]of wt){const re=St(A0,L0,ee);et(qt,re,Rt,.76*Rt),Rt*=.76,r0.subVectors(re,qt).normalize();const Y0=.011/(G*qt.distanceTo(re));for(let oe=Y0*Pt();oe<1;oe+=Y0*I(Pt,.49,1.69)){mt.lerpVectors(qt,re,oe),q0+=I(Pt,.88,2.18),s0.set(0,1,0),Math.abs(r0.y)>.93&&s0.set(1,0,0),s0.cross(r0).normalize().applyAxisAngle(r0,q0);const ke=Xt*I(Pt,.039,.067)*(.83+Math.min(.25,55*Rt));for(const Ce of[-1,1]){t0.copy(s0).multiplyScalar(Ce).applyAxisAngle(r0,I(Pt,-.35,.35)),t0.addScaledVector(r0,I(Pt,.16,.85)),t0.y+=I(Pt,-.24,.42),t0.normalize(),i0.crossVectors(t0,r0).normalize().applyAxisAngle(t0,I(Pt,-.89,.89)),y0.makeBasis(i0,t0,c0.crossVectors(i0,t0)),y0.scale(c0.setScalar(ke*I(Pt,.72,1.07))).setPosition(mt);const co=U0(Pt,Pt()<.3?2:0).multiplyScalar(I(Pt,.79,1.53));d.add(y0,co)}}qt=re}return qt},_t=ut(St(...gt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),jt=ut(_t,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Vt=ut(_t,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ut(jt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ut(jt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Et=ut(St(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Ct=ut(Et,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ut(Et,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ut(Et,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ut(Ct,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ut(Ct,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ut(Ct,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ut(Vt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ut(Vt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of Tr){const[F,K,Z,X]=L;for(let ot=0;ot<3800*G;ot++){const Q=r(),J=r(),pt=gt=>(1-J)*(F[gt]+(K[gt]-F[gt])*Q)+J*(X[gt]+(Z[gt]-X[gt])*Q),nt=pt(0),vt=pt(1),St=I(r,-.38,.38),kt=r()*6.28,mt=I(r,.035,.076),et=U0(r,2);Math.hypot(nt+154.68,vt-61.42)<.445||I0(p,nt,.098,vt,St,kt,0,mt,et)}}{const L=l0(23422539);for(let F=0;F<3;F++){const K=F*2.4;for(let Z=0;Z<5;Z++){const X=K+I(L,-.35,.39),ot=.094+.016*Z+I(L,-.007,.007),Q=new ln(1,0);Q.scale(I(L,.013,.027),I(L,.007,.014),I(L,.021,.043)),Q.rotateY(X+I(L,-.82,.82)),Q.translate(w0+ot*Math.sin(X),.095,a0+ot*Math.cos(X)),b.push(Q)}}for(let F=0;F<37;F++){const K=L()*Math.PI*2,Z=I(L,.137,.257),X=w0+Z*Math.sin(K),ot=a0+Z*Math.cos(K),Q=L()<.39,J=Math.floor(I(L,3,8));for(let pt=0;pt<J;pt++){const nt=Q?new G0(.29,.19,.058):U0(L,2),vt=I(L,.022,.047);Pa.set(I(L,.43,1.26),K+pt*2.4,I(L,-.21,.21),"YXZ"),m1.set(X+I(L,-.009,.009),.097,ot+I(L,-.009,.009)),Vs.set(vt*I(L,1.55,2.65),vt,vt),p.add(Ns.compose(m1,Sa.setFromEuler(Pa),Vs),nt.multiplyScalar(I(L,.61,1.32)))}}}for(const L of[-1,1]){const[F,K]=ct(Te,-1.55,L*1.34);for(let ot=0;ot<24;ot++)I0(u,F,ce+.08,K,-I(Ft,.14,.83),ot*2.4,0,I(Ft,.65,1.42),U0(Ft,0));const[Z,X]=ct(Te,Co-1.65,L*.83);m.obox(Z,X,1,0,.013,.013,2.82,3.46),q(Z,2.78,X,.36,325,1,d,.075);for(let ot=0;ot<6;ot++){const Q=ot*2.39;for(let J=0;J<11;J++)I0(d,Z+Math.cos(Q)*.22,2.73-J*.05,X+Math.sin(Q)*.22,2.1,Q+J,0,.135,U0(Ft,0))}}P0(-122.57,81.95,7.1),o0(-138.07,82.45,4.3,2.2,!0),o0(-142.07,86.45,5.7,3.4,!1),o0(-139.07,98.45,5.5,2.6,!1);for(const[L,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Yt(L,F,2.6);le(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const F=L/32,K=-138.39+F*3.68,Z=90.36+F*8.22;q(K,I(Ft,1.27,1.48),Z,I(Ft,.21,.32),90,1,d,.085,{col:()=>new G0(.71,.024,.04),frac:.085,sc:w,size:.057})}le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)q(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,d,.08,{col:()=>new G0(.71,.024,.04),frac:.09,sc:w,size:.055});const Se=n0();le(-135.95,83.3,-125,82.1,1.15,.65),le(-124.9,82.1,-118.3,83.5,1.14,.69),Se(),le(-118.2,86.22,-117.1,93.57,1.04,.85);const We=n0();le(-118.6,94.7,-127.7,100.67,.87,.62,.74),We();for(const[L,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])Yt(L,F,2.38);const Qe=n0();o0(-112.4,84.9,5.7,3.3,!1),P0(-111.8,89.3,8.7),b0(-115.2,86.8,5.4),Qe();const ve=l0(23612202);for(const L of[-1,1]){const F=(Q,J,pt)=>{const[nt,vt]=ct(D0,oo.a0+Q,L*J);return[nt,j0+pt,vt]},K=F(.58,1.18,0),Z=F(.26,1.09,1.19),X=F(.205,.99,2.28);T(...K,...Z,.031,.019),T(...Z,...X,.019,.013);const ot=L>0?6:3;for(let Q=0;Q<ot;Q++){const J=.24+.77*Q/(ot-1),pt=L>0&&(Q===2||Q===4||Q===5),nt=F(.095,J+.08,2.47+ve()*.055),vt=F(-.21,J,pt?2.74+ve()*.26:2.45+ve()*.12);T(...X,...nt,.01,.007),T(...nt,...vt,.007,.004);const St=F(-.25,J-.08,vt[1]-j0-.16);T(...vt,...St,.004,.002);for(const[kt,mt]of[[nt,vt],[vt,St]])for(let et=0;et<29*G;et++){const gt=ve(),It=kt[0]+gt*(mt[0]-kt[0]),Pt=kt[1]+gt*(mt[1]-kt[1]),ut=kt[2]+gt*(mt[2]-kt[2]);I0(d,It,Pt,ut,ve()*3,et*2.4,ve()*6,I(ve,.064,.125),U0(ve,1).multiplyScalar(I(ve,.78,1.68))),pt&&et%4===0&&I0(x,It,Pt,ut,ve()*6,ve()*6,ve()*6,.078,qo(ve))}}}const to=l0(2361),no=(L,F,K=.065)=>{const[Z,X]=ct(D0,oo.a1-K,L);return[Z,j0+F,X]},ko=no(-.74,.65),zo=no(-.49,1.06);T(...no(-1.09,0,.2),...ko,.026,.018),T(...ko,...zo,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=no(L*.78-.13,I(to,1.43,1.89)),K=no(L,I(to,1.94,2.24),.1);T(...zo,...F,.008,.005),T(...F,...K,.005,.002);for(let Z=0;Z<42*G;Z++){const X=to(),ot=F[0]+X*(K[0]-F[0]),Q=F[1]+X*(K[1]-F[1]),J=F[2]+X*(K[2]-F[2]);I0(d,ot,Q,J,to()*3,Z*2.4,to()*6,I(to,.055,.098),U0(to,1))}}const vn=(L,F,K,Z,X,ot,Q)=>{const J=F<0||L<0,pt=J?.138:.385,nt=l0(Q),vt=new ln(1,3),St=vt.getAttribute("position"),kt=It=>Math.sign(It)*Math.pow(Math.abs(It),J?.47:.86),mt=pt+X*.42;for(let It=0;It<St.count;It++){const Pt=St.getX(It),ut=St.getY(It),_t=St.getZ(It),jt=Math.sin(8*Pt+4*ut+12*_t+Q),Vt=F+Z*kt(_t),[Et,Ct]=ct(Mt,-L+K*kt(Pt)+.0101*Vt,Vt);St.setXYZ(It,Et,mt+X*kt(ut)*(.58+.045*jt),Ct)}vt.computeVertexNormals(),g.push(vt);const et=new tt,gt=new tt;for(let It=0;It<ot*G;It++){const Pt=3*Math.floor(nt()*St.count/3);if(et.fromBufferAttribute(St,Pt).lerp(gt.fromBufferAttribute(St,Pt+1),nt()),et.lerp(gt.fromBufferAttribute(St,Pt+2),1-Math.sqrt(nt())),et.y<(J?.198:pt+.004))continue;const ut=X0.smoothstep(et.y,mt,pt+X),_t=U0(nt,1).multiplyScalar(I(nt,.65,1.28)+.46*ut);J||_t.multiplyScalar(.68),_t.r*=1.18+.3*ut,I0(l,et.x,et.y,et.z,I(nt,.25,1.82),It*2.4,nt()*6.28,I(nt,.036,J?.063:.074),_t)}};vn(1.128,-1.347,.162,.382,.235,2950,28001),vn(1.38,-1.128,.205,.161,.224,1820,28002),vn(1.17,1.27,.16,.22,.13,400,29671),vn(1.46,1.55,.21,.18,.16,460,29672),vn(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[F,K,Z,X]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())vn(-1.15,F,Z,K,X,610,21970+L);const Vo=l0(2197),rn=l0(2799),gn=[],Gs=(L,F,K)=>{const[Z,X]=ct(Mt,L+.0101*F,F);return new tt(Z,K,X)},E1=(L,F,K)=>{T(L.x,L.y,L.z,F.x,F.y,F.z,K?.005:.009,.002,K?M:gn);const Z=new tt,X=Math.round((K?16:24)*G);for(let ot=0;ot<X;ot++){Z.lerpVectors(L,F,.09+.91*(ot+1)/X);const Q=K?I(rn,.22,1.44):I(rn,1.32,2.68),J=K?I(rn,.031,.068):I(rn,.075,.148),pt=U0(rn,1).multiplyScalar(I(rn,.54,1.26));K?pt.multiply(new G0(1.74,1.11,1.44)):pt.multiply(new G0(1.48,1.23,1.06)),I0(K?l:d,Z.x,Z.y,Z.z,Q,2.4*ot,rn()*6.28,J,pt)}};for(let L=0;L<28;L++){const F=-1.53+L*.112,K=Gs(1.15,F,.115),Z=Gs(I(Vo,1.1,1.19),F,I(Vo,.19,.28));T(K.x,K.y,K.z,Z.x,Z.y,Z.z,.014,.009);for(let X=0;X<6;X++){const ot=Gs(I(Vo,1.01,1.3),F+I(Vo,-.096,.096),I(Vo,.34,.43)+.027*Math.cos(L*.45));E1(Z,ot,!0)}}const oa=L=>it(L.map(([F,K,Z,X])=>{const ot=Gs(F,K,Z),[Q,J]=z0(D0,ot.x,ot.z);return[Q,J,Z,X]}),gn),eh=[oa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),oa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];oa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),oa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),oa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),oa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Fa=l0(21972799);for(const[L,F]of eh.entries()){const K=L===0?11:31;for(let Z=0;Z<K;Z++){const X=F.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*Z/(K-1)),[ot,Q]=z0(Mt,X.x,X.z),J=Gs(I(Vo,1.38,1.66),Q+I(Vo,-.13,.13),X.y+I(Vo,-.33,.26));E1(X,J,!1);const pt=X.clone().lerp(J,.64);E1(pt,Gs(ot-.0101*Q-.12,Q+I(Vo,-.16,.16),J.y+.14),!1);const nt=2+Math.floor(4*Fa());for(let vt=0;vt<nt;vt++){const St=X.clone().lerp(J,I(Fa,.22,.98)),kt=Gs(I(Fa,1.26,1.62),Q+I(Fa,-.12,.12),St.y+I(Fa,-.23,.09));E1(St,kt,!1)}}}{const L=fr.walls.find(mt=>mt.id===ps.sign.wall),[F,K]=L.points,Z=Z0(F,[K[0]-F[0],K[1]-F[1]]),X=(mt,et,gt)=>{const[It,Pt]=ct(Z,mt,-L.thickness/2-gt);return new tt(It,et,Pt)},ot=l0(23422286),Q=l0(22862342),J=(mt,et,gt,It,Pt)=>{T(mt.x,mt.y,mt.z,et.x,et.y,et.z,gt,It);const ut=new tt;for(let _t=0;_t<Math.round(Pt*G);_t++){ut.lerpVectors(mt,et,ot());const jt=U0(ot,1).multiplyScalar(I(ot,.85,1.72));I0(d,ut.x,ut.y,ut.z,I(ot,.44,2.62),_t*2.4,I(ot,-.8,.8),I(ot,.041,.083),jt)}},pt=X(1.76,.064,.29),nt=X(1.65,.52,.139),vt=X(1.71,.93,.115),St=X(1.44,1.34,.136);J(pt,nt,.026,.019,8),J(nt,vt,.019,.014,16),J(vt,St,.014,.009,25);const kt=[[St,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[St,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[vt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[nt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[mt,et]of kt){let gt=mt;for(const[It,[Pt,ut]]of et.entries()){const _t=X(Pt,ut,I(ot,.11,.195));J(gt,_t,.009-.0014*It,.006-.001*It,It===0?19:10);const jt=X(Pt+.04,ut+I(ot,-.07,.054),I(ot,.2,.26));J(_t,jt,.003,.001,12);const Vt=ut>1?5:3;for(let Et=0;Et<Vt;Et++){const Ct=gt.clone().lerp(_t,(Et+.5)/Vt),[qt]=z0(Z,Ct.x,Ct.z),wt=X(qt+I(Q,-.035,.075),Math.min(1.51,Ct.y+I(Q,-.108,.072)),I(Q,.206,.312));J(Ct,wt,.003,.001,29)}gt=_t}}for(let mt=0;mt<52;mt++){const et=X(I(ot,1.42,1.95),.07,I(ot,.255,.36)),gt=X(I(ot,1.16,2.17),I(ot,.24,.56),I(ot,.15,.56));J(et,gt,.007,.002,23)}}{const L=l0(228719),F=l0(228759),K=new ln(1,2),Z=K.getAttribute("position"),X=mt=>Math.sign(mt)*Math.pow(Math.abs(mt),.65);for(let mt=0;mt<Z.count;mt++){const et=X(Z.getX(mt)),gt=X(Z.getY(mt)),It=X(Z.getZ(mt)),[Pt,ut]=ct(Zt,-1.014+.29*et,-.952+.052*It),_t=.348-.045*et+.014*Math.sin(7*et+3*It);Z.setXYZ(mt,Pt,.052+(.5+.5*gt)*(_t-.052),ut)}K.computeVertexNormals(),g.push(K);for(const[mt,et]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let gt=0;gt<9;gt++){const[It,Pt]=ct(Zt,mt+I(L,-.021,.021),I(L,-.974,-.935)),ut=gt%3-1,[_t,jt]=ct(Zt,mt+I(L,-.038,.043),-.948+ut*.047+I(L,-.013,.013)),Vt=et+I(L,-.032,.023)-.022*Math.abs(ut);T(It,0,Pt,_t,Vt,jt,.003,.001);for(let Et=0;Et<3;Et++)I0(d,_t,Vt,jt,I(L,.46,1.37),gt*1.84+Et*2.14,I(L,-.49,.49),I(L,.029,.048),U0(L,2))}const ot=new xn,Q=new tt,J=new tt,pt=new tt,nt=new tt,vt=new tt,St=new Be,kt=l0(228764);for(let mt=0;mt<Z.count;mt+=3){ot.setFromAttributeAndIndices(Z,mt,mt+1,mt+2).getNormal(J);const et=-J.x*Zt.cx-J.z*Zt.cz,gt=J.x*Zt.ax+J.z*Zt.az,It=Math.max(.09,et,-gt,.87*J.y),Pt=Math.floor(5400*Math.sqrt(G)*ot.getArea()*It+F());for(let ut=0;ut<Pt;ut++){Q.lerpVectors(ot.a,ot.b,F()).lerp(ot.c,1-Math.sqrt(F()));const _t=Q.y<.177;if(_t&&(Q.y<.074||et<.15))continue;const jt=_t?kt:F;pt.set(0,1,0),Math.abs(J.y)>.95&&pt.set(1,0,0),pt.cross(J).normalize().applyAxisAngle(J,jt()*6.28).addScaledVector(J,I(jt,.29,.96)).normalize(),nt.crossVectors(pt,J).normalize().applyAxisAngle(pt,I(jt,-.64,.64)),St.makeBasis(nt,pt,vt.crossVectors(nt,pt));const[Vt,Et]=z0(Zt,Q.x,Q.z),Ct=Math.min(I(jt,.037,.059),.88*(Vt+1.356),.88*(-.818-Et)),qt=U0(jt,2).multiplyScalar(I(jt,.65,1.31)+.48*X0.smoothstep(Q.y,.21,.39));qt.r*=1.23,qt.b*=.63,d.add(St.scale(vt.setScalar(Ct)).setPosition(Q),qt)}}}{const L=l0(23582367),F=l0(21962245),K=(et,gt,It)=>{const[Pt,ut]=ct(Zt,et,gt);return new tt(Pt,It,ut)},Z=et=>{it(et.map(([ut,_t,jt,Vt])=>{const[Et,Ct]=z0(D0,...ct(Zt,ut,_t));return[Et,Ct,jt,Vt]}),gn);const[gt,It,Pt]=et[et.length-1];return K(gt,It,Pt)},X=(et,gt,It,Pt)=>T(et.x,et.y,et.z,gt.x,gt.y,gt.z,It,Pt,gn);Z([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=Z([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Q=Z([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),J=Z([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),pt=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[J,-1.13,1.09,3.22],[J,-1.39,.82,3.435],[J,-1.63,.51,3.43],[J,-1.71,1.1,3.16],[J,-1.89,.81,3.448],[Q,-1.66,.56,2.81],[Q,-1.93,.42,3.15],[Q,-2.18,.59,3.01],[Q,-2.12,.88,3.31],[Q,-2.02,1.09,2.94],[Q,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[J,-1.66,.69,3.2],[Q,-1.99,.59,3.3]],nt=new tt;for(const[et,gt,It,Pt]of pt){const ut=K(gt,It,Pt);X(et,ut,I(L,.009,.015),.006);for(let _t=0;_t<12;_t++){const jt=_t*2.4+I(L,-.44,.44),Vt=I(L,.072,.213),Et=et.clone().lerp(ut,I(L,.26,.98)),Ct=Pt+I(L,-.12,.186),qt=Math.max(Math.min(Ct,Et.y)<2.98?.444:.22,It+Vt*Math.cos(jt)),wt=K(gt+Vt*Math.sin(jt),qt,Ct);X(Et,wt,.004,.002);const Rt=X0.smoothstep(Ct,2.68,3.49),Xt=Math.round(42*G);for(let r0=0;r0<Xt;r0++){const s0=Math.sqrt((r0+F())/Xt);nt.lerpVectors(Et,wt,s0);const t0=Rt*s0,i0=U0(F,F()<.39+.61*t0?2:1).multiplyScalar(I(F,.73,1.48)+t0*1.17);i0.r*=1.05+.51*t0,I0(d,nt.x,nt.y,nt.z,I(F,.38,2.65)-.29*t0,jt+2.4*r0,F()*6.28,I(F,.05,.091),i0)}}}const vt=K(-1.64,.36,3.124),St=K(-1.48,-.05,3.018),kt=K(-1.454,-.247,2.862);X(J,vt,.014,.011),X(vt,St,.011,.009),X(St,kt,.009,.008);const mt=l0(21962248);for(const[et,gt,It,Pt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ut=K(et,gt,It);X(kt,ut,.007,.004);for(let _t=0;_t<7;_t++){const jt=2.4*_t,Vt=kt.clone().lerp(ut,I(mt,.31,.98)),Et=K(et+Pt*Math.cos(jt),gt+.038*Math.sin(jt),It+I(mt,-.107,.073));X(Vt,Et,.003,.0015);const Ct=Math.round(34*G);for(let qt=0;qt<Ct;qt++){nt.lerpVectors(Vt,Et,Math.sqrt((qt+mt())/Ct));const wt=U0(mt,mt()<.39?2:1).multiplyScalar(I(mt,.73,1.48));I0(d,nt.x,nt.y,nt.z,I(mt,.87,2.73),jt+qt*2.4,mt()*6.28,I(mt,.043,.079),wt)}}}}{const L=l0(21962287),F=l0(22872197),K=(kt,mt,et)=>{const[gt,It]=ct(Zt,kt,-et);return new tt(gt,mt,It)},Z=(kt,mt,et,gt)=>T(kt.x,kt.y,kt.z,mt.x,mt.y,mt.z,et,gt),X=K(1.13,.31,.34),ot=K(1.19,1.39,.27),Q=K(1.04,1.67,.236),J=K(.82,2.08,.268);Z(X,ot,.032,.022),Z(ot,Q,.022,.016),Z(Q,J,.016,.011);const pt=[[J,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[J,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Q,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[J,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[J,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Q,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[kt,mt]of pt){let et=kt;for(const[gt,[It,Pt]]of mt.entries()){const ut=K(It,Pt,I(L,.295,.359));Z(et,ut,.011-.0015*gt,.009-.0014*gt);const _t=Pt>2.3?10:4;for(let jt=0;jt<_t;jt++){const Vt=et.clone().lerp(ut,(jt+.5)/_t),Et=K(It+I(L,-.018,.098),Pt+I(L,Math.abs(It)<.46?-.01:-.075,.132),I(L,.326,.459));Z(Vt,Et,.004,.0018);const Ct=new tt;for(let wt=0;wt<Math.round(9*G);wt++)Ct.lerpVectors(Vt,Et,F()),I0(d,Ct.x,Ct.y,Ct.z,I(F,.42,2.41),wt*2.4,F()*6.28,I(F,.048,.103),U0(F,1));if(jt%4===0)continue;const qt=qo(F);for(let wt=0;wt<Math.round(13*G);wt++)Ct.lerpVectors(Vt,Et,I(F,.42,1)),I0(x,Ct.x,Ct.y,Ct.z,F()*6,F()*6,F()*6,I(F,.027,.059),qt.clone().multiplyScalar(I(F,.65,1.34)))}et=ut}}const nt=l0(228741),vt=l0(219641),St=[[J,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[J,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Q,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Q,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[J,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[J,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[J,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[kt,mt]of St){let et=kt;for(const[gt,It]of mt){const Pt=K(gt,It,I(nt,.355,.452));Z(et,Pt,et===kt?.016:.01,.007);for(let ut=0;ut<8;ut++){const _t=et.clone().lerp(Pt,(ut+.5)/8),[jt]=z0(Zt,_t.x,_t.z),Vt=I(nt,-.132,.205),Et=K(jt+I(nt,-.094,.094),Math.max(Math.abs(jt)<.6?2.56:0,_t.y+Vt),I(nt,.367,.592));Z(_t,Et,.004,.0015);const Ct=new tt;for(let qt=0;qt<Math.round(24*G);qt++)Ct.lerpVectors(_t,Et,vt()),I0(d,Ct.x,Ct.y,Ct.z,I(vt,.32,2.7),qt*2.4,vt()*6,I(vt,.046,.091),U0(vt).multiplyScalar(I(vt,.86,1.72)));if(nt()<.17)for(let qt=0;qt<6;qt++)Ct.lerpVectors(_t,Et,I(vt,.7,1)),I0(x,Ct.x,Ct.y,Ct.z,vt()*6,vt()*6,vt()*6,I(vt,.026,.051),qo(vt))}et=Pt}}}{const L=l0(22872196),F=new ln(1,7),K=F.getAttribute("position"),Z=et=>Math.sign(et)*Math.pow(Math.abs(et),.58);for(let et=0;et<K.count;et++){const gt=K.getX(et),It=K.getY(et),Pt=K.getZ(et),ut=.014*Math.sin(13*gt+9*Pt+8*It),_t=Z(It),jt=.068*Math.sin(5*gt+1.7*Pt)+.044*Math.cos(8*Pt-3*gt),Vt=.86+.545*_t+(.5+.5*_t)*jt,Et=X0.smoothstep(_t,-.96,-.08),Ct=X0.smoothstep(Vt,.427,.62),qt=Ct*X0.smoothstep(gt,-.14,.75),wt=1.145+.125*Et+Z(gt)*(.47+.111*Et+ut-.055*_t*_t)+qt*(.269-.062*_t+.026*Math.cos(8*Pt+4*It)),Rt=-.56-.04*Et+Z(Pt)*(.291+.024*Et+ut-.052*_t*_t)-Ct*(.042+.029*Math.max(0,-Pt))-.026*qt,[Xt,r0]=ct(Zt,wt,Rt);K.setXYZ(et,Xt,Vt,r0)}F.computeVertexNormals(),g.push(F);const X=new tt,ot=new tt,Q=et=>{const gt=3*Math.floor(et()*K.count/3);X.fromBufferAttribute(K,gt).lerp(ot.fromBufferAttribute(K,gt+1),et()),X.lerp(ot.fromBufferAttribute(K,gt+2),1-Math.sqrt(et()))};for(let et=0;et<Math.round(4900*G);et++){if(Q(L),X.y<.522)continue;const gt=X0.smoothstep(X.y,.34,1.4),It=U0(L,2).multiplyScalar(I(L,.75,1.46)+gt*.69);I0(d,X.x,X.y,X.z,I(L,.12,2.36),et*2.4,L()*6.28,I(L,.052,.082),It)}const J=l0(22872143);for(let et=0;et<38;et++){const gt=.783+.835*(et+J())/38,It=.303*X0.smoothstep(gt,1.4,1.61),[Pt,ut]=ct(Zt,gt,I(J,-.909,-.849)),[_t,jt]=ct(Zt,gt+It+I(J,-.07,.117),I(J,-.995,-.944)),Vt=I(J,.524,.736),Et=.471;T(Pt,.349,ut,Pt,Et,ut,.006,.004),T(Pt,Et,ut,_t,Vt,jt,.004,.002);for(let Ct=0;Ct<Math.round(37*G);Ct++){const qt=J(),wt=U0(J,J()<.44?2:0).multiplyScalar(I(J,.82,1.51));I0(l,Pt+qt*(_t-Pt),Et+qt*(Vt-Et),ut+qt*(jt-ut),I(J,.31,2.24),Ct*2.4,J()*6,Math.min(.82*(Et+qt*(Vt-Et)-.425),I(J,.043,.079)),wt)}}const pt=l0(25402196),nt=l0(21962286);for(let et=0;et<340;et++){Q(nt);const[gt,It]=z0(Zt,X.x,X.z);if(X.y<.76||gt>.89||It>-.51)continue;const[Pt,ut]=ct(Zt,Math.max(.592,gt-I(nt,.08,.175)),It-.066),_t=X.y+I(nt,-.018,.131);T(X.x,X.y,X.z,Pt,_t,ut,.005,.002);for(let jt=0;jt<Math.round(15*G);jt++){const Vt=nt();I0(l,X.x+(Pt-X.x)*Vt,X.y+(_t-X.y)*Vt,X.z+(ut-X.z)*Vt,I(nt,.27,2.1),jt*2.4,nt()*6,I(nt,.045,.073),U0(nt,2))}if(et%2)for(let jt=0;jt<5;jt++)I0(l,Pt,_t,ut,nt()*6,jt*2.4,nt()*6,I(nt,.023,.045),U0(pt,2))}const vt=l0(21962327);for(let et=0;et<192;et++){Q(vt);const[gt,It]=z0(Zt,X.x,X.z);if(X.y<.55||It>-.77&&X.y<1.25)continue;const[Pt,ut]=ct(Zt,gt+I(vt,-.024,.024),Math.max(-1.023,It-(It<-.77?.044:.016))),_t=X.y+I(vt,.012,.061);T(X.x,X.y,X.z,Pt,_t,ut,.004,.002);const jt=3+Math.floor(vt()*4),Vt=It<-.83&&gt>.89&&_t>.77&&_t<1.24&&(gt>1.58||et%2===0),Et=Math.abs(gt-.85)<.035&&_t>1.3&&_t<1.4&&It>-.86&&It<-.68||Math.abs(gt-1.71)<.08&&_t>1.37&&It>-.8&&It<-.71;for(let Ct=0;Ct<jt;Ct++){const qt=I(vt,.68,1.25),wt=Vt?new G0(.49*qt,.63*qt,.99*qt):U0(pt,2).multiplyScalar(qt);Et&&wt.setRGB(.42*qt,.56*qt,.95*qt),I0(Vt?w:l,Pt,_t,ut,I(vt,.15,2.45),Ct*2.4+et,vt()*6.28,I(vt,.021,.044),wt)}}const St=l0(22872146),kt=new Eh,mt=new xn;kt.direction.set(Zt.cx,0,Zt.cz);for(const[et,gt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[It,Pt]=ct(Zt,et+I(St,-.036,.051),-1.12);kt.origin.set(It,gt-.052,Pt);let ut=1/0;for(let Et=0;Et<K.count;Et+=3)mt.setFromAttributeAndIndices(K,Et,Et+1,Et+2),kt.intersectTriangle(mt.a,mt.b,mt.c,!1,ot)&&(ut=Math.min(ut,ot.distanceTo(kt.origin)));if(!Number.isFinite(ut))continue;kt.at(ut,X);const[_t,jt]=ct(Zt,et,I(St,-1.026,-1.011));T(X.x,X.y,X.z,_t,gt,jt,.0038,.002);for(let Et=0;Et<8;Et++){const Ct=(Et+St())*.096,qt=U0(St,2).multiplyScalar(I(St,.83,1.38));I0(l,X.x+Ct*(_t-X.x),X.y+Ct*(gt-X.y),X.z+Ct*(jt-X.z),I(St,.33,2.18),Et*2.4,St()*6,I(St,.029,.046),qt)}const Vt=4+Math.floor(4*St());for(let Et=0;Et<Vt;Et++){const Ct=2.4*Et,qt=.025*Math.sqrt(Et/Vt),[wt,Rt]=ct(Zt,et+qt*Math.cos(Ct),-1.036),Xt=gt+qt*Math.sin(Ct);T(_t,gt,jt,wt,Xt,Rt,.0016,.001);const r0=I(St,.89,1.38);I0(w,wt,Xt,Rt,I(St,.69,1.84),I(St,-.43,1.44),Ct,I(St,.016,.027),new G0(.46*r0,.61*r0,1.04*r0))}}}{const L=Zt,F=l0(21962287),K=l0(2287591),Z=new ln(1,4),X=Z.getAttribute("position"),ot=gt=>Math.sign(gt)*Math.pow(Math.abs(gt),.66);for(let gt=0;gt<X.count;gt++){const It=X.getX(gt),Pt=X.getY(gt),ut=X.getZ(gt),_t=.018*Math.sin(7*It+9*ut+5*Pt),jt=1-.24*X0.smoothstep(Pt,-.36,.91),[Vt,Et]=ct(L,-1-.035*Pt+ot(It)*(.251+_t)*jt,-.43+ot(ut)*(.134+_t)*jt);X.setXYZ(gt,Vt,.815+ot(Pt)*(.462+_t)-.044*It+.028*ut,Et)}Z.computeVertexNormals(),g.push(Z);const Q=Z.getAttribute("normal"),J=new tt,pt=new tt,nt=new tt,vt=new tt,St=new tt,kt=new tt,mt=new Be,et=new xn;for(let gt=0;gt<X.count;gt+=3){et.setFromAttributeAndIndices(X,gt,gt+1,gt+2),nt.fromBufferAttribute(Q,gt);const It=-nt.x*L.cx-nt.z*L.cz,Pt=.18+.82*X0.smoothstep(It,-.45,.68),ut=Math.floor(et.getArea()*Pt*2950*Math.sqrt(G)+F());for(let _t=0;_t<ut;_t++){if(J.lerpVectors(et.a,et.b,F()).lerp(et.c,1-Math.sqrt(F())),J.y<.458)continue;vt.set(0,1,0),Math.abs(nt.y)>.94&&vt.set(1,0,0),vt.cross(nt).normalize().applyAxisAngle(nt,F()*Math.PI);const jt=X0.smoothstep(J.y+I(F,-.108,.108),.68,1.32),Vt=X0.smoothstep(.55*nt.y+.36*It+I(K,-.42,.42),-.25,.93),Et=U0(F,2).multiplyScalar(I(F,.58,1.12)+.72*Vt+.19*jt);Et.r*=1.08+.34*Vt,Et.b*=.61,J.y>1.17&&F()<.1&&Et.setRGB(.37,.13,.036);for(const Ct of[-1,1]){St.copy(vt).multiplyScalar(Ct).applyAxisAngle(nt,I(K,-.51,.51)).addScaledVector(nt,I(F,.26,1.08)),St.y+=I(F,-.27,.31)+.54*jt,St.normalize(),kt.crossVectors(St,nt).normalize().applyAxisAngle(St,I(F,-.78,.78)),mt.makeBasis(kt,St,pt.crossVectors(kt,St));const qt=I(F,.03,.051+.007*jt)*(.93+.18*Vt)*X0.smoothstep(J.y,.39,.49);mt.scale(pt.set(qt*I(K,.68,1.05),qt,qt)).setPosition(J),l.add(mt,Et.clone().multiplyScalar(I(F,.64,1.26)))}}}}le(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Gf)le(...L.from,...L.to,L.height,L.depth);for(const{at:[L,F],radius:K,height:Z}of Ef){const X=Math.max(2,Math.round((Z-K)/(K*.4)));for(let ot=0;ot<X;ot++)q(L,K*.8+(Z-K*1.65)*ot/(X-1),F,K*(.88+.12*Math.sin(Math.PI*(ot+.6)/X)),230,0,d,.085);E.push({x:L,z:F,r:K*.8})}for(const L of Tf)L.pollard?o0(...L.at,L.height,L.crown,!0):S0(...L.at,L.height,L.crown,L.lean);const Eo=l0(2680);for(const L of Of){const F=new zs(L.path.map(X=>new tt(...X)));for(let X=0;X<12;X++){const ot=F.getPoint(X/12),Q=F.getPoint((X+1)/12);T(ot.x,ot.y,ot.z,Q.x,Q.y,Q.z,.03-X*.0018,.0282-X*.0018)}const[K,Z]=L.out;for(let X=0;X<L.leaves*G;X++){const ot=Math.pow(Eo(),.75),Q=F.getPoint(ot),J=Eo()*Math.PI*2,pt=L.spread*Math.sqrt(Eo())*(.65+.35*Math.sin(ot*23)),nt=Math.cos(J)*pt,vt=Eo()*Math.min(.42,L.spread*.7),St=Q.x-Z*nt+K*vt,kt=Q.y+Math.sin(J)*pt,mt=Q.z+K*nt+Z*vt;kt<.55||(Eo()<L.pink?I0(x,St,kt,mt,Eo()*6,Eo()*6,Eo()*6,I(Eo,.05,.08),qo(Eo)):I0(d,St,kt,mt,Eo()*6,Eo()*6,Eo()*6,I(Eo,.1,.16),U0(Eo)))}}{const L=l0(220654),F=l0(220454),K=(J,pt,nt)=>(T(J.x,J.y,J.z,pt.x,pt.y,pt.z,nt,nt*.5),pt),Z=new tt,X=(J,pt,nt=!1,vt=1)=>{K(J,pt,.004);const St=F()*Math.PI*2,kt=Math.ceil(5*Math.sqrt(G));for(let mt=0;mt<kt;mt++){Z.lerpVectors(J,pt,(mt+.55)/kt);for(let et=0;et<3;et++){const gt=U0(F,2).multiplyScalar(vt*I(F,.86,1.48));gt.r*=1.18,I0(d,Z.x,Z.y,Z.z,I(F,.51,1.83),St+2.094*et+1.04*mt,I(F,-.54,.54),I(F,.075,.138),gt)}}if(nt){const mt=new G0(.85,.046,.068);for(let et=0;et<4;et++)Z.lerpVectors(J,pt,1-.053*et),I0(w,Z.x,Z.y,Z.z,I(F,.4,1.6),St+2.4*et,.18,I(F,.023,.035),mt.clone().multiplyScalar(I(F,.81,1.25)))}},{inset:ot,height:Q=.9}=B1;for(const J of B1.edges){const{len:pt,point:nt}=In[J],vt=pt-(J===2?.7:J===8?1.06:.18);for(let St=J===4?.7:.25;St<vt;St+=I(L,.12,.28)){const[kt,mt]=nt(St,ot+I(L,-.16,.16)),et=new tt(kt,so+Q-.17,mt),gt=J===6?pt-St:J===7?St:2,It=.27+.73*X0.smoothstep(gt,.17,.98),Pt=(J===2&&St>.52?.26:.15)*L(),ut=K(et,et.clone().add(new tt(.03,(.16+Pt)*It,.01)),.009);for(let _t=0;_t<6;_t++){const jt=_t*2.4+St,Vt=_t%2===0,Et=Vt?et.clone().lerp(ut,.26+.1*_t):ut,Ct=Et.clone().add(new tt(.13*Math.cos(jt),(I(L,.04,.19)+(Vt?.06:0))*It,.13*Math.sin(jt)));X(Et,Ct,!1,Vt?.66:.93)}}}for(const J of He.shrubs){if(J.kind!=="oleander")continue;const[pt,nt]=J.at,vt=J.scale,St=new tt(pt,so-.02,nt);for(let kt=0;kt<11;kt++){const mt=kt*2.4,et=vt*I(L,.06,.36),gt=K(St,new tt(pt+et*Math.cos(mt),so+vt*I(L,.89,1.33),nt+et*Math.sin(mt)),.017);W(gt.x,gt.y,gt.z,.16*vt,1.15);for(let It=0;It<12;It++){const Pt=mt+It*2.4,ut=vt*I(L,.09,.27),_t=gt.clone().add(new tt(ut*Math.cos(Pt),vt*I(L,.05,.3),ut*Math.sin(Pt)));X(gt,_t,L()<.14)}}}for(const J of[2,4]){const{point:pt,len:nt}=In[J],vt=l0(220600+J),St=(kt,mt,et)=>{const[gt,It]=pt(J===2?nt-kt:kt,ot+mt);return new tt(gt,so+et,It)};for(let kt=0;kt<15;kt++){const mt=kt*2.4,et=.2+.046*kt,gt=K(St(.62,0,et-.09),St(.5,.14*Math.sin(mt),et+.052),.008);for(let It=0;It<6;It++){const Pt=et+I(vt,.08,.23);X(gt,St(I(vt,.43,.55),I(vt,-.21,.21),Pt))}}}}{const L=l0(22060409),F=l0(22060410),K=(wt,Rt,Xt,r0)=>{const[s0,t0]=In[wt].point(Rt,Xt);return new tt(s0,so+r0,t0)},Z=(wt,Rt,Xt)=>(T(wt.x,wt.y,wt.z,Rt.x,Rt.y,Rt.z,Xt,Xt*.65),Rt),X=new G0(.75,.031,.038),ot=new G0(.51,.57,.96),Q=(wt,Rt,Xt,r0,s0)=>{Z(wt,Rt,.0045);const t0=Math.ceil(5*Math.sqrt(G)),i0=new tt,c0=U0(F,F()<.55?2:1).multiplyScalar(I(F,.79,1.46));c0.r*=1.31,c0.g*=.77;for(let y0=0;y0<t0;y0++){i0.lerpVectors(wt,Rt,(y0+.7)/t0);for(const q0 of[-1,1])I0(l,i0.x,i0.y,i0.z,r0+I(F,-.46,.46),Xt+q0*I(F,.31,1.22),I(F,-.55,.55),I(F,.068,.099),c0.clone().multiplyScalar(I(F,.83,1.32)));s0&&y0>=t0-3&&I0(w,i0.x,i0.y,i0.z,I(F,.64,1.66),Xt+I(F,-1.3,1.3),y0*1.4,I(F,.025,.046),s0)}};for(const[wt,Rt,Xt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:r0,dz:s0}=In[wt],t0=Math.atan2(-s0,r0),i0=K(wt,Rt,.43,I(L,.27,.51)),c0=Z(i0,K(wt,Rt,.075,I(L,.213,.285)),.011),y0=I(L,-.074,.074),q0=Z(c0,K(wt,Rt+y0,-.104,.182),.008);for(const A0 of[-1,0,1]){const L0=Rt+y0+A0*I(L,.062,.126),ee=.06+Xt+(A0===0?0:I(L,.015,.074));Q(q0,K(wt,L0,-.15,ee),t0+A0*.75,I(L,1.43,2.46)+(.075-Xt)*4)}}const J=He.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[pt,nt]=J.at,vt=l0(22061125),St=new tt(pt,so-.02,nt);for(let wt=0;wt<11;wt++){const Rt=wt*2.4,Xt=I(vt,.1,.355),r0=I(vt,1.31,1.87),s0=(y0,q0)=>new tt(pt+y0*Math.cos(Rt),so+q0,nt+y0*Math.sin(Rt)),t0=Z(St,s0(Xt*.45,.79),.023),i0=Z(t0,s0(Xt,r0-.3),.015),c0=Z(i0,s0(Xt*.91,r0),.009);for(let y0=0;y0<12;y0++){const q0=i0.clone().lerp(c0,y0/11),A0=Rt+y0*2.4,L0=I(vt,.1,.207),ee=q0.clone().add(new tt(L0*Math.cos(A0),I(vt,.033,.208),L0*Math.sin(A0)));Q(q0,ee,Math.PI/2-A0,I(vt,.46,1.53),y0>5&&vt()<.26?X:void 0)}}const kt=In[16],mt=Math.atan2(kt.dz,-kt.dx),et=(wt,Rt,Xt=.32)=>K(16,kt.len+wt,Xt,Rt);let gt=et(.37,-.02);const It=l0(22060438);for(let wt=1;wt<=11;wt++){const Rt=1.91*(wt+I(It,-.23,.16))/11,Xt=gt;gt=Z(Xt,et(.37+.063*Math.sin(wt*1.6),Rt),.026-.0014*wt);for(let r0=0;r0<5;r0++){const s0=(wt*5+r0)*2.4,t0=I(It,.68,1),i0=Xt.clone().lerp(gt,I(It,.08,.97)),c0=.37+.215*t0*Math.cos(s0),y0=.39+.133*t0*Math.sin(s0),q0=Math.min(1.95,i0.y-so+I(It,.06,.26)),A0=et(c0,q0,y0);Q(i0,A0,mt+s0,.81);for(const L0 of[-1,1]){const ee=et(c0+L0*I(It,.036,.084),Math.min(2.04,q0+I(It,-.075,.174)),y0+I(It,-.035,.047));Q(A0,ee,mt+s0+L0*.83,I(It,.48,1.88),wt>3&&It()<.44?ot:void 0)}}}for(let wt=1;wt<=9;wt++){const Rt=.37-.16*wt;gt=Z(gt,et(Rt,2.025+.024*Math.sin(wt)),.011);for(let Xt=0;Xt<5;Xt++){const r0=et(Rt+I(L,-.11,.08),I(L,1.78,2.04),I(L,.285,.47));Q(gt,r0,mt+I(L,-1.51,1.51),2.16,L()<.24?ot:void 0)}}const Pt=l0(22060960),ut=l0(22060961),_t=et(.54,-.025,.59),jt=new G0(.93,.92,.92);for(const[wt,Rt,Xt,r0]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const s0=Z(_t,et(wt,Rt,Xt),.012+.018*r0);W(s0.x,s0.y,s0.z,r0*.72,1.23);const t0=I(Pt,-.087,.085);for(let i0=0;i0<17;i0++){const c0=i0*2.4+Rt*7,y0=I(Pt,-.6,1),q0=r0*Math.sqrt(1-y0*y0)*I(Pt,1.04,1.38),A0=et(wt+q0*Math.cos(c0)+t0*y0,Rt+r0*y0*1.38,Xt+q0*Math.sin(c0)),L0=Rt>.36&&Pt()<(Rt>1?.64:.29);if(Q(s0,A0,mt+c0,I(Pt,.48,1.54),L0?Pt()<.35?jt:ot:void 0),L0&&y0>-.35){const ee=A0.clone().sub(s0).normalize(),re=ut()<.42?4:2;for(let Y0=0;Y0<re;Y0++){const oe=c0+Y0*2.4,ke=A0.clone().addScaledVector(ee,I(ut,.024,.041));ke.x+=.021*Math.cos(oe),ke.z+=.021*Math.sin(oe),ke.y+=I(ut,-.012,.012),Z(A0,ke,.0018),I0(w,ke.x,ke.y,ke.z,I(ut,.62,1.63),oe,I(ut,-.55,.55),I(ut,.028,.042),ut()<.49?jt:ot)}}}}const Vt=l0(22040670);for(const{joint:wt,side:Rt,node:Xt}of N0){const r0=wt.y>3.81,s0=wt.y<2.87,t0=Rt<0?.024:-.114,i0=Z(wt,Xt(t0,wt.y+.063,.28),.013);if(r0||s0){const c0=Z(i0,Xt(.16,wt.y+.034,.47),.009),y0=r0?.134:.107;W(c0.x,c0.y,c0.z,y0,.92);for(let q0=0;q0<19;q0++){const A0=q0*2.4,L0=Xt(.21+.162*Math.cos(A0),wt.y+I(Vt,-.034,.144),.52+.172*Math.sin(A0));Q(c0,L0,A0,I(Vt,.5,1.79))}}for(let c0=0;c0<12;c0++){const y0=I(Vt,-.052,.207),q0=r0||s0?I(Vt,.064,.42):t0+I(Vt,-.032,.022),A0=Xt(q0,wt.y+y0,I(Vt,.35,.62));Z(i0,A0,.005);const L0=Math.ceil(8*Math.sqrt(G)),ee=(r0||wt.y>3.46||s0)&&Vt()<(r0?.72:.28),re=c0*2.4;for(let Y0=0;Y0<L0;Y0++){const oe=i0.clone().lerp(A0,(Y0+.72)/L0);I0(l,oe.x,oe.y,oe.z,I(F,.48,1.91),re+2.4*Y0,I(F,-.63,.63),I(F,.058,.088),U0(F,1)),Y0%2===0&&I0(l,oe.x,oe.y,oe.z,I(F,.9,2.19),re+2.4*Y0+Math.PI,I(F,-.55,.55),I(F,.059,.087),U0(F,2)),ee&&Y0>=L0-3&&I0(x,oe.x,oe.y,oe.z,F()*6,re+2.4*Y0,F()*6,I(F,.04,.059),qo(F))}}}const Et=l0(22060755),Ct=K(0,.47,.48,-.025),qt=Z(Ct,K(0,.38,.44,.31),.024);for(const[wt,Rt,Xt,r0]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const s0=Z(qt,K(0,Math.max(.09,wt*.82),.22,Math.max(.3,Xt*.83)),.014),t0=Z(s0,K(0,wt,Rt,.27+Math.max(0,Xt*.66)),.009),i0=Z(t0,K(0,wt,Rt,Xt),.007);for(let c0=0;c0<12;c0++){const y0=c0<4?s0.clone().lerp(t0,(c0+1)/4):t0.clone().lerp(i0,(c0-3)/8),q0=c0*2.4+wt*3,A0=I(Et,.086,.164),L0=y0.clone().add(new tt(A0*Math.cos(q0),I(Et,-.095,.17),A0*Math.sin(q0)));if(L0.y<so+.17&&(Rt<0?L0.x=Math.max(L0.x,K(0,wt,-.085,0).x):L0.z=Math.max(L0.z,K(0,-.09,Rt,0).z)),Q(y0,L0,q0,I(Et,.46,2.43)),Et()<r0){const ee=qo(Et);for(let re=0;re<5;re++){const Y0=y0.clone().lerp(L0,.6+.1*re);I0(x,Y0.x,Y0.y,Y0.z,Et()*6,re*2.4,Et()*6,I(Et,.038,.064),ee)}}}}}const q1=new ur(1,1,2,6),Kr=q1.getAttribute("position");for(let L=0;L<Kr.count;L++){const F=Math.floor(L/3)/6,K=Kr.getX(L)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);Kr.setXYZ(L,K,F,-.19*F*F+.018*Math.abs(K))}q1.computeVertexNormals();const qi=new So(q1,t.fronds);{const L=Vl.find(pt=>pt.id==="o13"),F=Z0([L.x,L.z],[Mt.ax,Mt.az]),K=l0(31692205),Z=l0(3170);E.push({x:L.x,z:L.z,r:.3});const X=(pt,nt)=>{const vt=pt instanceof tt,St=!vt&&nt<.6,kt=vt?34:St?44:198,mt=vt?.12*nt:.39*nt/pt.getLength(),et=K()*2*Math.PI;for(let gt=0;gt<kt;gt++){const It=gt/kt,Pt=(vt?1.83:St?1.18:2.85)*It+I(K,-.07,.1),ut=nt*I(K,.82,1.1)*(.79+.21*Math.sin(It*Math.PI)),_t=new Be().makeRotationFromEuler(new Nc(-Pt,et+2.4*gt+K()*.15,I(K,-.19,.19),"YXZ"));_t.scale(new tt(ut*(vt?.34:.091),ut,ut));const jt=vt?pt.clone().setY(pt.y-It*mt):pt.getPointAt(1-It*mt);_t.setPosition(jt);const Vt=vt?new G0(.17,.3,.243):new G0(.111,.195,.047);Vt.multiplyScalar(I(K,.72,1.23)*(1.08-.55*It)),qi.add(_t,Vt)}},ot=(pt,nt)=>{const vt=it(pt.map(([St,kt,mt,et])=>{const[gt,It]=z0(D0,...ct(F,St,kt));return[gt,It,mt,et]}),M);X(vt,nt)};ot([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),ot([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),ot([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),ot([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),ot([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),ot([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[pt,nt,vt,St]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[kt,mt]=ct(F,pt,nt);T(kt,0,mt,kt,vt,mt,.086,.06),X(new tt(kt,vt,mt),St)}const[Q,J]=oi;for(const[pt,nt,vt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[St,kt]=ct(F,pt,nt),mt=vt*.82;W(St,mt,kt,vt,.95),b.push(new _a(1,12,6).scale(vt,.048,vt).translate(St,0,kt));for(let et=0;et<4300*vt*vt*(.6+.4*G);et++){const gt=I(Z,-.82,1),It=Z()*2*Math.PI,Pt=vt*Math.sqrt(1-gt*gt),ut=St+Pt*Math.sin(It),_t=kt+Pt*Math.cos(It),jt=mt+.94*vt*gt;if(Math.hypot(ut-L.x-Q,_t-L.z-J)<.36)continue;const Vt=Math.acos(gt);if(I0(l,ut,jt,_t,Vt+I(Z,-.64,.64),It,Z()*6,I(Z,.053,.098),U0(Z,1)),gt<-.22||Z()>.116)continue;const Et=new tt(ut,jt,_t);Et.y+=.046,Et.x+=.045*Math.sin(It),Et.z+=.045*Math.cos(It),T(St+.87*(ut-St),mt+.87*(jt-mt),kt+.87*(_t-kt),Et.x,Et.y,Et.z,.0028,.0016);for(let Ct=0;Ct<7;Ct++){const qt=Ct?.017:0,wt=new G0(.9,I(Z,.19,.45),I(Z,.61,.85));I0(w,Et.x+qt*Math.cos(Ct),Et.y+(Ct?0:.007),Et.z+qt*Math.sin(Ct),Vt*.61,It,Z()*.47,.014,wt)}}}}vu({deckRow:[se.x0+.6,o2,se.z1-.55],leaf:d,hedge:l,bract:x,flower:w,cores:g,density:G,place:I0,trunk:T});const Di=new So(q1,t.fronds);{const L=l0(22040816),F=(X,ot,Q,J,pt)=>{const nt=In[10],vt=it([0,.43,1].map(St=>{const[kt,mt]=nt.point(X+pt*St*St,ot+.065*St),[et,gt]=z0(D0,kt,mt);return[et,gt,so-.04+(Q+.04)*St,.049-.022*St]}),M);for(let St=0;St<102;St++){const kt=St/102,mt=J*I(L,.74,1.05)*(.77+.23*Math.sin(kt*Math.PI)),et=new Be().makeRotationFromEuler(new Nc(-kt*2.68+I(L,-.13,.09),2.4*St+L()*.19,I(L,-.18,.18),"YXZ"));et.scale(new tt(mt*.082,mt,mt)),et.setPosition(vt.getPointAt(1-.18*kt/Q));const gt=new G0(.27,.32,.085).multiplyScalar(I(L,.71,1.26)*(1-.48*kt));Di.add(et,gt)}};F(3.48,1.66,1.86,.46,.08),F(3.48,1.96,1.27,.51,-.05),F(-.11,1.81,2.2,.51,-.1);const K=l0(22060625),Z=l0(22040813);for(const X of[-1,1]){const ot=N0.filter(et=>et.side===X).pop();if(!ot)continue;const{joint:Q,node:J}=ot,pt=X<0,nt=(et,gt,It)=>(T(et.x,et.y,et.z,gt.x,gt.y,gt.z,It,It*.66),gt),vt=nt(Q,J(-.08,4.03,.54),.021),St=new tt,kt=(et,gt,It)=>{let Pt=et;for(const[ut,_t,jt]of gt){const Vt=nt(Pt,J(ut,_t,jt),It);It*=.76;const Et=8+Math.floor(K()*5);for(let Ct=0;Ct<Et;Ct++){const qt=Pt.clone().lerp(Vt,(Ct+K())/Et),wt=(Ct%2?1:-1)*I(K,.11,.26),Rt=K()<.35,Xt=_t+I(K,-.17,.17),r0=I(K,.61,.96),s0=nt(qt,J(ut+wt*.42,Math.max(3.92,Xt),r0),.005),t0=nt(s0,J(X0.clamp(ut+wt,pt?-1.1:-.74,.65),Math.max(3.85,Xt+(Rt?-.2:.13)),r0+I(K,-.13,.14)),.003),i0=K()<(pt?.73:.49),c0=Math.ceil(9*Math.sqrt(G));for(let y0=0;y0<c0;y0++){const q0=(y0+.83)/c0;q0<.5?St.lerpVectors(qt,s0,q0*2):St.lerpVectors(s0,t0,q0*2-1);const A0=2.4*y0+Ct;for(const L0 of[A0,A0+Math.PI])I0(d,St.x,St.y,St.z,I(Z,.72,2.36),L0,I(Z,-.61,.61),I(Z,.082,.138),U0(Z,y0<c0/2?1:0));i0&&y0>=c0-3&&I0(x,St.x,St.y,St.z,Z()*6,A0,Z()*6,I(Z,.054,.083),qo(Z))}}Pt=Vt}return Pt},mt=kt(vt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(pt){const et=kt(mt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);kt(et,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),kt(et,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),kt(mt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),kt(vt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else kt(mt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),kt(mt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),kt(mt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),kt(vt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const oh=[d.build("leaves"),l.build("hedge-leaves"),u.build("big-leaves"),x.build("bougainvillea"),w.build("flowers"),i.build("fan-palms"),c.build("feather-palms"),h.build("feathery-trees"),f.build("blades"),p.build("lawn-tufts"),v.build("fallen-petals"),y.build("dry-leaves"),z.build("herbs"),lt.build("elena-straps"),qi.build("north-garden-yucca"),Di.build("north-terrace-yuccas")];if(m.vertexCount){const L=new B0(m.build(),t.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of oh)L&&a.add(L);const Ts=(L,F,K)=>{if(!L.length)return;const Z=Xn(L),X=new B0(Z,F);X.castShadow=!0,X.receiveShadow=!0,X.name=K,a.add(X)};return Ts(M,t.bark,"trunks"),S.length&&Ts(S,Sr(new G0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),gn.push(...zt),Ts(gn,Sr(new G0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ts(P,t.palmBark,"palm-trunks"),Ts(A,t.foliageCore,"hedge-cores"),Ts(g,t.foliageCore,"foliage-cores"),Ts(b,t.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:_}}function Xn(t){const o=[],e=[],n=[],s=[];for(const r of t){const d=(r.index,r),l=o.length/3,u=d.getAttribute("position"),x=d.getAttribute("normal"),w=d.getAttribute("uv");for(let i=0;i<u.count;i++)o.push(u.getX(i),u.getY(i),u.getZ(i)),x?e.push(x.getX(i),x.getY(i),x.getZ(i)):e.push(0,1,0),w?n.push(w.getX(i),w.getY(i)):n.push(0,0);if(d.index)for(let i=0;i<d.index.count;i++)s.push(d.index.getX(i)+l);else for(let i=0;i<u.count;i++)s.push(l+i);r.dispose()}const a=new To;return a.setAttribute("position",new ze(o,3)),a.setAttribute("normal",new ze(e,3)),a.setAttribute("uv",new ze(n,2)),a.setIndex(o.length/3>65535?new H2(s,1):new Y2(s,1)),a.computeBoundingSphere(),a}let Fe=[],ga=[];function sn(t,o,e,n,s=28){const a=new Wr(t.map(([r,d])=>new Me(r,d)),s);return a.translate(o,e,n),a}function ni(t,o,e=0){for(const n of nn)if(ys(n,t,o).d<=n.hw+e)return!0;for(const n of Io)if(jo(n,t,o,e))return!0;return t>se.x0-e&&t<se.x1+e&&o>se.z0-e&&o<se.z1+e}function _u(){const t=[];for(const e of nn)for(const n of j3(e,e.front))t.push([Po(n)]);t.push([Po(Pe(D0,-2.6,Oo+.01,-O0-.3,O0+.3))]);for(const{side:e,bays:n}of Ca)for(const s of n)t.push([Po(Pe(D0,s-ta/2-.04,s+ta/2+.04,e*(O0+.25),e*(O0+k1+.12)))]);t.push([Po(Pe(D0,Ee.a0,Ee.a1,-Ee.hw,Ee.hw))]),t.push([Po(Pe(D0,oo.a0-.01,oo.a1+.3,-1.7-.32,oo.hw+.32))]),t.push([Po(Pe(Ue,-1,Lo+1.05,-xe-.3,xe+.3))]),t.push([Po([[se.x0,se.z0],[se.x1,se.z0],[se.x1,se.z1],[se.x0,se.z1]])]);for(const e of Tr)t.push([Po(e)]);t.push([Po(Pi)]),t.push([Po(Pe(G1,-.4,4.55,-.6,.6))]),t.push([Po(Pe(Te,-1.2,Co+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Po(o)]),t}function Po(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function E2(t,o,e){for(const n of t){if(!ye(o,e,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)ye(o,e,n[a])&&(s=!0);if(!s)return!0}return!1}function po(t){return(o,e,n,s,a,r,d)=>{const l=(e+n)/2,u=(s+a)/2,x=t.p[0]+t.d[0]*l+t.n[0]*u,w=t.p[1]+t.d[1]*l+t.n[1]*u;o.obox(x,w,t.d[0],t.d[1],Math.abs(n-e),Math.abs(a-s),r,d)}}function Au(t){const o=He.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,a=Math.cos(s),r=Math.sin(s),d=o.height+.963-.82;t.painted.obox(e,n,a,-r,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],u=(i,c)=>new tt(e+a*i+r*c,d+.3,n-r*i+a*c),x=18;for(const i of[-.48,.48]){const c=u(i,0),f=sn(l,c.x,d,c.z,x),{position:h,normal:p,uv:g}=f.attributes,b=t.painted.vertexCount;for(let y=0;y<h.count;y++)t.painted.vertex([h.getX(y),h.getY(y),h.getZ(y)],[p.getX(y),p.getY(y),p.getZ(y)],g.getX(y),g.getY(y));const v=f.index;for(let y=0;y<v.count;y+=3)t.painted.tri(b+v.getX(y),b+v.getX(y+1),b+v.getX(y+2));f.dispose();for(const[y,z,k]of[[.41,.14,!1],[.15,1.29,!0]]){const m=Array.from({length:x},(M,S)=>{const P=2*Math.PI*S/x;return[c.x+y*Math.sin(P),c.z+y*Math.cos(P)]});t.painted.horizontal(m,d+z,k)}}const w=[u(-.48,.41),u(-.48,.5),u(.48,.5),u(.48,.41)];for(const i of w.slice(1,3))Fe.push(new _a(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<w.length;i++)Fe.push(new Ss(new X2(w[i-1],w[i]),1,.022,8,!1))}function Gu(t,o,e,n,s,a){const r=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=r(e,.02),l=r(n,.02),u=r(n,a),x=r(e,a),w=s-a*.38;t.awning.quad([d[0],s,d[1]],[x[0],w,x[1]],[u[0],w,u[1]],[l[0],s,l[1]]),t.awning.quad([x[0],w,x[1]],[x[0],w-.2,x[1]],[u[0],w-.2,u[1]],[u[0],w,u[1]]);const i=po(o);for(const c of[e+.05,n-.05])i(t.ironB,c-.01,c+.01,0,a,w-.02,w)}function Tu(t,o,e,n,s){const a=po(o),r=s/2;Ho(t,a,e,.85,n+.1,n+2.15),a(t.timberDark,e-r,e+r,0,.95,n-.12,n);for(const f of[e-r+.1,e,e+r-.1])a(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);a(t.timber,e-r,e+r,.88,.95,n+.95,n+1);for(let f=e-r+.04;f<=e+r-.03;f+=.12)a(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){a(t.timber,e+f*r-.035,e+f*r+.035,0,.95,n+.95,n+1);for(let h=.08;h<.9;h+=.12)a(t.ironB,e+f*r-.009,e+f*r+.009,h-.009,h+.009,n,n+.95)}if(Zr(o))return;const d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=n+2.55,u=d(e-r-.15,0),x=d(e+r+.15,0),w=d(e+r+.15,1.15),i=d(e-r-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[w[0],l-.42,w[1]],[x[0],l,x[1]],[u[0],l,u[1]],[0,0],[s+.3,0],[s+.3,c],[0,c]),t.soffit.quad([u[0],l-.05,u[1]],[x[0],l-.05,x[1]],[w[0],l-.46,w[1]],[i[0],l-.46,i[1]]),a(t.terra,e-r-.15,e+r+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])a(t.timberDark,e+f*(r+.05)-.05,e+f*(r+.05)+.05,0,1.05,l-.5,l-.42),a(t.timberDark,e+f*(r+.05)-.04,e+f*(r+.05)+.04,0,.08,l-1.1,l-.42)}function Eu(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new P1(t);return e.colorSpace=gi,e.anisotropy=4,T0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Dc(t,o,e,n,s=t.pane){const a=n-.51,[r,d]=ct(o,e,0);for(const l of[-.077,.077])for(const u of[-.077,.077])J0(t.ironB,o,e+l-.006,e+l+.006,u-.006,u+.006,a,a+.245);if(o===D0){Fe.push(sn([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,a+.202,d));for(const[w,i]of[[.252,.132],[.28,.084],[.345,.019]])Fe.push(new us(i,.004,6,24).rotateX(Math.PI/2).translate(r,a+w,d));const l=Pe(o,e-.074,e+.074,-.074,.074);for(let w=0;w<l.length;w++){const[i,c]=l[w],[f,h]=l[(w+1)%l.length];s.quad([i,a,c],[f,a,h],[f,a+.244,h],[i,a+.244,c])}t.ironB.horizontal(Pe(o,e-.083,e+.083,-.083,.083),a+.244,!1);let u=Pe(o,e-.09,e+.09,-.09,.09),x=a-.012;for(const[w,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=Pe(o,e-w,e+w,-w,w);for(let f=0;f<4;++f){const h=(f+1)%4;t.ironB.quad([u[f][0],x,u[f][1]],[u[h][0],x,u[h][1]],[c[h][0],a-i,c[h][1]],[c[f][0],a-i,c[f][1]])}u=c,x=a-i}t.ironB.horizontal(u,x,!1)}else J0(t.pane,o,e-.074,e+.074,-.074,.074,a,a+.245);J0(t.ironB,o,e-.09,e+.09,-.09,.09,a-.012,a+.01),Fe.push(sn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,d)),o===D0?Fe.push(sn([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,a-.07,d)):Fe.push(sn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,d))}function q2(t,o,e,n,s,a,r,d){const l=[o.d[0]*Math.cos(r)*d+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*d+o.n[1]*Math.sin(r)],u=o.p[0]+o.d[0]*e+o.n[0]*.03,x=o.p[1]+o.d[1]*e+o.n[1]*.03,w=u+l[0]*(n/2),i=x+l[1]*(n/2),c=[l[0]*d,l[1]*d];t.timber.obox(w,i,c[0],c[1],n,.035,s,s+.06),t.timber.obox(w,i,c[0],c[1],n,.035,a-.06,a);for(const f of[-1,1])t.timber.obox(w+l[0]*f*(n/2-.025),i+l[1]*f*(n/2-.025),c[0],c[1],.05,.035,s,a);for(let f=s+.08;f<a-.08;f+=.055)t.timber.obox(w,i,c[0],c[1],n-.08,.026,f,f+.035)}function ao(t,o,e,n,s,a,r,d=t.timber){o(d,e,e+.05,r,r+.035,s,a),o(d,n-.05,n,r,r+.035,s,a),o(d,e,n,r,r+.035,s,s+.06),o(d,e,n,r,r+.035,a-.06,a);for(let u=s+.08;u<a-.08;u+=.055)o(d,e+.04,n-.04,r+.005,r+.035-.004,u,u+.035)}function Er(t,o,e,n,s,a,r,d=!1){const l=n/2+.06,u=.016,x=d?-.005:.01;for(let w=e-l+.05;w<=e+l-.04;w+=.105)o(t.ironG,w-u/2,w+u/2,r-u,r,s-.02,a+.02);for(const w of[s+.05,(s+a)/2,a-.05])o(t.ironG,e-l,e+l,r-u*1.4,r+.004,w-.012,w+.012),o(t.ironG,e-l-.01,e-l+.01,x,r,w-.01,w+.01),o(t.ironG,e+l-.01,e+l+.01,x,r,w-.01,w+.01);if(d)for(const w of[e-l,e+l])o(t.ironG,w-.008,w+.008,r-u,r,s-.02,a+.02);else for(let w=s+.2;w<a-.1;w+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,r,w-.008,w+.008),o(t.ironG,e+l-.008,e+l+.008,.02,r,w-.008,w+.008);o(t.painted,e-l-.08,e+l+.08,0,r+.07,a+.03,a+.1),o(t.painted,e-l-.04,e+l+.04,0,r+.04,a+.1,a+.15),o(t.terra,e-l-.05,e+l+.05,0,r+.05,s-.1,s-.03)}function Ho(t,o,e,n,s,a){const r=n/2,d=.17;o(t.glass,e-r,e+r,-.02,.006,s,a),o(t.painted,e-r-.12,e-r,0,d,s-.02,a+.12),o(t.painted,e+r,e+r+.12,0,d,s-.02,a+.12),o(t.painted,e-r-.12,e+r+.12,0,d,a,a+.12),o(t.painted,e-r-.17,e+r+.17,0,d-.03,a+.12,a+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,a),o(t.timberDark,e-r,e+r,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(t.terra,e-r-.14,e+r+.14,0,d+.07,s-.06,s),o(t.painted,e-r-.1,e+r+.1,0,d-.02,s-.11,s-.06)}function qu(t,o,e,n,s){const a=n/2,r=2.12,d=s()<.7?t.timber:t.timberDark;o(d,e-a,e+a,-.04,0,0,r);const l=n>1.15?2:1,u=n/l;for(let x=0;x<l;x++){const w=e-a+x*u;for(let i=0;i<3;i++){const c=.18+i*.64;o(d,w+.09,w+u-.09,0,.022,c,c+.52)}o(t.ironB,w+u*(x===0?.85:.15)-.015,w+u*(x===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),o(t.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),o(t.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),o(t.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),o(t.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),o(t.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),o(t.terra,e-a-.05,e+a+.05,0,.34,0,.11),o(t.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),o(t.coir,e-a+.08,e+a-.08,.36,.86,0,.018),o(t.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),o(t.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),o(t.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),o(t.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function $l(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function si(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Ul(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Du(t,o,e){const n=po(o),s=(c,f,h=0)=>[o.p[0]+c*o.d[0]+h*o.n[0],f,o.p[1]+c*o.d[1]+h*o.n[1]],a=e?3.01:3.45,r=e?5.035:4.62,d=.1,l=-.17,u=e?.84:.76,x=e?.11:.98,w=x+u+(e?.3:.18),i=(c,f,h,p=h,g=o.H)=>{t.stucco.quadUV(s(f,p),s(c,h),s(c,g),s(f,g),[o.len-f,p],[o.len-c,h],[o.len-c,g],[o.len-f,g])};i(0,o.len,-.02,-.02,a),i(0,x,a),i(x+u,w,a),i(w+u,o.len,a);for(const c of[x,w]){const f=c+u;t.stucco.quad(s(c,a,l),s(c,a),s(c,r),s(c,r,l)),t.stucco.quad(s(f,a),s(f,a,l),s(f,r,l),s(f,r)),n(t.painted,c,f,l,.018,a-.036,a),t.painted.quad(s(c,a-.036),s(c,a-.036,.018),s(f,a-.036,.018),s(f,a-.036));const h=v=>r+4*d*v*(1-v);for(let v=0;v<12;v++){const y=c+u*v/12,z=c+u*(v+1)/12,k=h(v/12),m=h((v+1)/12);i(y,z,k,m),t.stucco.quad(s(y,k,l),s(y,k),s(z,m),s(z,m,l)),t.timberDark.quad(s(z,r-.04,l),s(y,r-.04,l),s(y,k,l),s(z,m,l))}t.glass.quad(s(f,a,l),s(c,a,l),s(c,r-.04,l),s(f,r-.04,l)),n(t.timberDark,c,f,l,-.08,r-.055,r-.024),t.timberDark.quad(s(c,r-.055,l),s(c,r-.055,-.08),s(f,r-.055,-.08),s(f,r-.055,l));for(const v of[c,f-.032])n(t.timberDark,v,v+.032,l,-.08,a,r-.055);const p=e?.385:.345,g=a+.014,b=r-.059;for(const v of[!1,!0]){const y=!e&&v&&c===x?80*Math.PI/180:0,z=Math.cos(y),k=Math.sin(y),m=v?f-.033-p*z:c+.033,M=-.073+p*k,S=(q,j,R)=>s(m+q*z+R*k,j,M-q*k+R*z),[P,,A]=S(0,0,0),E=po({p:[P,A],d:[o.d[0]*z-o.n[0]*k,o.d[1]*z-o.n[1]*k],n:[o.n[0]*z+o.d[0]*k,o.n[1]*z+o.d[1]*k]}),_=v?f-.033:c+.033;for(const q of[g+.12,b-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const G=.036,T=(q,j,R,C)=>{E(t.timber,q,j,-.019,.019,R,C),t.timber.quad(S(q,R,-.019),S(q,R,.019),S(j,R,.019),S(j,R,-.019))};T(0,G,g,b),T(p-G,p,g,b);const D=(g+b)/2,W=e?21:11;for(const[q,j]of[[g,g+.05],[D-.03,D+.03],[b-.05,b]])T(G,p-G,q,j);for(const q of[g+.05,D+.03])for(let j=0;j<W;j++){const R=q+.003+j*(e?.0425:.041),C=G,V=p-G;t.timber.quad(S(V,R,.015),S(C,R,.015),S(C,R+.032,-.014),S(V,R+.032,-.014)),t.timberDark.quad(S(C,R,.015),S(V,R,.015),S(V,R+.026,-.014),S(C,R+.026,-.014)),t.timberDark.quad(S(C,R+.026,-.014),S(V,R+.026,-.014),S(V,R+.032,-.014),S(C,R+.032,-.014))}}}}function ju(t,o){const e=po(o),n=(b,v,y)=>[o.p[0]+b*o.d[0]+y*o.n[0],v,o.p[1]+b*o.d[1]+y*o.n[1]],s=(b,v,y,z,k,m,M)=>{e(b,v,y,z,k,m,M),b.quad(n(v,m,z),n(v,m,k),n(y,m,k),n(y,m,z))},a=2.96,r=5.16,d=o.len-.095,l=b=>o.len-.126*b,u=(b,v,y)=>{const z=G=>[n(0,G,0),n(o.len,G,0),n(l(.945),G,.945),n(0,G,.945)],[k,m,M,S]=z(v),[P,A,E,_]=z(y);b.quad(k,S,M,m),b.quad(P,A,E,_),b.quad(M,S,_,E),b.quad(S,k,P,_),b.quad(m,M,E,A)};u(t.painted,a-.17,a-.025),u(t.terra,a-.025,a),s(t.timberDark,0,d,.77,.895,r,r+.105),s(t.painted,0,d,.79,.946,r+.105,r+.21),s(t.painted,0,d,.93,.967,r+.116,r+.139);const x=[.19,1.31,2.52,d-.19];for(const b of x){s(t.timber,b-.05,b+.05,.78,.88,a,r-.068);for(const[v,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-y,b+y,.763,.895,r+v,r+Math.min(0,v+.025))}const w=(b,v)=>{s(t.timber,b,v,.803,.863,a+.845,a+.89),s(t.timber,b,v,.807,.859,a+.055,a+.09);const y=Math.ceil((v-b)/.115);for(let z=1;z<y;z++){const k=b+(v-b)*z/y;e(t.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let i=0;for(const b of x)w(i,b-.05),i=b+.05;w(i,d);const c=.99,f=o.H-.09,h=r+.21,p=b=>n(b*o.len/l(c),f-.085,0),g=b=>n(b,h-.085,c);t.soffit.quad(p(0),g(0),g(l(c)),p(l(c)));for(let b=0;b<17;b++){const v=l(c)/17,y=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const k=(b+z/6)*v,m=(b+(z+1)/6)*v,M=y(z),S=y(z+1),P=n(k*o.len/l(c),f+M,0),A=n(m*o.len/l(c),f+S,0),E=n(m,h+S,c),_=n(k,h+M,c);t.eaveClay.quad(P,A,E,_);const G=n(k,h+M-.032,c),T=n(m,h+S-.032,c);t.eaveClay.quad(T,G,_,E),t.painted.quad(g(m),g(k),G,T),!b&&!z&&t.painted.quad(g(k),p(k),P,_),b===16&&z===5&&t.painted.quad(p(m),g(m),E,A)}}}function Wu(t,o,e){const n=po(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),r=s/a,d=nl.some(({facade:u})=>[o.p,o.q].every(([x,w])=>u.some(([i,c])=>Math.hypot(x-i,w-c)<.001))),l=o.H>4.5;for(let u=0;u<a;u++){const x=r*(u+.5),w=e(),i=w<.62&&e()<.55;if(!d&&w<.62?(Ho(t,n,x,.8,1,2),i?(ao(t,n,x-.41,x-.01,1.01,1.99,.03,t.shutterG),ao(t,n,x+.01,x+.41,1.01,1.99,.03,t.shutterG)):(ao(t,n,x-.98,x-.56,1.01,1.99,0,t.shutterG),ao(t,n,x+.56,x+.98,1.01,1.99,0,t.shutterG))):!d&&w<.8&&(Ho(t,n,x,.5,1.45,1.95),Er(t,n,x,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;Ul(o.p,o.q)||(Ho(t,n,x,.8,3.55,4.75),c?(ao(t,n,x-.98,x-.56,3.56,4.74,0,t.shutterG),ao(t,n,x+.56,x+.98,3.56,4.74,0,t.shutterG)):(ao(t,n,x-.41,x-.01,3.56,4.74,.03,t.timber),ao(t,n,x+.01,x+.41,3.56,4.74,.03,t.timber)))}e()<.3&&$l(t,n,x+.9,.3)}s>3&&e()<.6&&si(t,n,s-.25,o.H)}function Ru(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])t.painted.obox(o+a*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Cu(t,o,e,n){Ho(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Lu(t,o,e,n,s,a){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,d=a.p[1]+a.d[1]*e+a.n[1]*.24;s.push({x:r,y:n+.14,z:d,hanging:!1})}function Fu(t,o,e,n,s,a){const{at:r,y:d}=or.lamp,l=d-.12,u=d+.27,x=po(o),w=(m,M,S)=>[o.p[0]+o.d[0]*(r+m)+o.n[0]*M,S,o.p[1]+o.d[1]*(r+m)+o.n[1]*M],[i,,c]=w(0,a,l);x(t.ironB,r-.05,r+.05,0,.025,l-.32,l-.035),x(t.ironB,r-.014,r+.014,.022,a+.012,l-.109,l-.085);const f=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([m,M])=>new tt(...w(0,m,l+M)));Fe.push(new Ss(new zs(f),24,.011,6,!1)),Fe.push(sn([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const h=new W0,p=(m,M)=>[w(-m,a-m,M),w(m,a-m,M),w(m,a+m,M),w(-m,a+m,M)],g=p(.079,l),b=p(.142,u),v=p(.167,u+.03),y=p(.063,u+.164);for(let m=0;m<4;m++){const M=(m+1)%4;h.quad(g[m],g[M],b[M],b[m]),t.ironB.quad(v[m],v[M],y[M],y[m]);const S=new X2(new tt(...g[m]),new tt(...b[m]));Fe.push(new Ss(S,1,.012,6,!1))}for(const[m,M,S]of[[.092,l-.026,l],[.17,u,u+.03],[.066,u+.164,u+.195]])x(t.ironB,r-m,r+m,a-m,a+m,M,S);Fe.push(sn([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,u+.195,c));const z=new B0(h.build(),T0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new B0(sn([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",e.add(z,k),s.push({x:i,y:l+.11,z:c,hanging:!1})}const Nu=Nh.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function ai({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function Vu(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Bl(t,o,e,n){const s=(a,r)=>new tt(t.p[0]+t.d[0]*(o+a)+t.n[0]*n,e+r,t.p[1]+t.d[1]*(o+a)+t.n[1]*n);for(const a of[-1,1]){const r=s(.049*a,0),d=new zs([s(0,-.094),r,s(0,.094)]);Fe.push(new Ss(d,2,.008,6,!1))}}function $u(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function Uu(t,o,e){const n=so,s=n+2.035,a=.6,r=.495,d=.58,l=(w,i,c)=>[o.p[0]+w*o.d[0]+i*o.n[0],c,o.p[1]+w*o.d[1]+i*o.n[1]],u=(w,i,c,f,h)=>t.painted.quad(l(w,c,h),l(w,f,h),l(i,f,h),l(i,c,h)),x=t.timberDark.seed;for(const w of[.4,2.3]){const i=Math.min(Math.max(w,a),o.len-a);t.timberDark.seed=11,e(t.timberDark,i-r,i+r,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const h=i+f*r*.5;ao(t,e,h-r*.5+.004,h+r*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,h-.242,h+.242,.058,.069,n+.87,n+.928);const p=i+f*(r+d)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,n,s+.075)}e(t.painted,i-d,i+d,-.006,.132,n,n+.025);const c=f=>s-.105*((f-i)/r)**2;for(let f=0;f<16;f++){const h=i-r+f*r/8,p=h+r/8,g=c(h),b=c(p);t.painted.quad(l(p,.11,b),l(h,.11,g),l(h,.11,s+.075),l(p,.11,s+.075)),t.painted.quad(l(p,.11,b),l(p,0,b),l(h,0,g),l(h,.11,g))}e(t.painted,i-d,i+d,-.006,.145,s+.075,s+.115),u(i-d,i+d,.11,.145,s+.075)}t.timberDark.seed=x}const ri=Jn.find(t=>t.id==="6165501UF1366N_part5").ring,lr=ri.slice(38,42),Hs=Jn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),qr=(t,o)=>t[0]===o[0]&&t[1]===o[1];function Bu(t){for(let o=32;o<=36;o++)if(qr(t.p,ri[o])&&qr(t.q,ri[o+1]))return!0;return!1}const Ol=3.26;function Ou(t,o){const e=Ol,n=e+.14,s=(p,g)=>{const b=Math.hypot(g[0]-p[0],g[1]-p[1]),v=[(g[0]-p[0])/b,(g[1]-p[1])/b],y=[v[1],-v[0]];return{p,q:g,d:v,n:y,len:b,H:o,kind:"pool"}},[a,r,d,l]=lr;for(const p of[s(a,r),s(r,d),s(d,l)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),ci(t,p);const u=s(r,d),x=po(u),w=(p,g)=>[r[0]+p*u.d[0]+g*u.n[0],r[1]+p*u.d[1]+g*u.n[1]],i=(p,g,b)=>{const[v,y]=w(p,g);return[v,b,y]},c=(p,g,b,v,y,z)=>p.quad(i(g,v,z),i(g,y,z),i(b,y,z),i(b,v,z)),f=[a,r,d,l,w(4.18,1.94),w(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let p=3;p<f.length;p++){const[g,b]=f[p],[v,y]=f[(p+1)%f.length];t.painted.quad([g,e,b],[v,e,y],[v,n,y],[g,n,b])}const h=(p,g,b,v,y)=>{const z=(P,A,E,_)=>[[P-.036,E],[P+.036,E],[P+.036,_],[P-.036,_]].map(([G,T])=>[p.p[0]+G*p.d[0]+T*p.n[0],A,p.p[1]+G*p.d[1]+T*p.n[1]]),k=z(g,e-.72,v+.021,v+.067),m=z(b,e,y-.021,y),M=t.timberDark,S=z(g,e-.774,v,v+.067);po(p)(M,g-.036,g+.036,v,v+.067,e-.774,e-.72),M.quad(S[0],S[3],S[2],S[1]),M.quad(k[0],k[3],k[2],k[1]),M.quad(m[0],m[1],m[2],m[3]);for(let P=0;P<4;P++){const A=(P+1)%4;M.quad(k[P],k[A],m[A],m[P])}};h(s(Hs[1],Hs[2]),.0625,.306,.11,.173),h(s(Hs[2],Hs[3]),1.24,1.046,0,.203),x(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const p of[1,2.8]){const g=n+2.04;x(t.timberDark,p-.47,p+.47,-.003,.027,n,g);for(const b of[-1,1]){const v=p+.235*b;ao(t,x,v-.231,v+.231,n+.015,g-.012,.026,t.timberDark),x(t.timberDark,v-.23,v+.23,.059,.072,n+.86,n+.919);const y=p+b*.5;x(t.painted,y-.03,y+.03,0,.081,n,g+.06)}x(t.painted,p-.47,p+.47,0,.081,g,g+.06),c(t.painted,p-.47,p+.47,.027,.081,g)}Hl(t,u,n,1.82,.18,[.3,2,3.81])}function Hl(t,o,e,n,s,a){const r=po(o),d=(y,z,k)=>[o.p[0]+y*o.d[0]+z*o.n[0],k,o.p[1]+y*o.d[1]+z*o.n[1]],l=(y,z,k,m,M,S)=>y.quad(d(z,m,S),d(z,M,S),d(k,M,S),d(k,m,S)),u=e+2.08,x=e+2.7,w=e+2.22,i=n+.24,c=y=>x+(w-x)*y/i,f=e+.055,h=e+.83;for(const y of a)r(t.timberDark,y-.053,y+.053,n-.053,n+.053,e,u);const p=(y,z,k,m)=>{for(const M of[f,h])r(t.timberDark,y,z,k,m,M,M+.053),l(t.timberDark,y,z,k,m,M);for(let M=1;M<=9;M++){const S=m-k>z-y?(y+z)/2:y+(z-y)*M/10,P=m-k>z-y?k+(m-k)*M/10:(k+m)/2;r(t.timberDark,S-.019,S+.019,P-.019,P+.019,f+.053,h)}};for(let y=1;y<a.length;y++)p(a[y-1]+.053,a[y]-.053,n-.032,n+.032);for(const y of[a[0],a[2]])p(y-.032,y+.032,0,n-.053);const g=s+18*.21,b=y=>c(y)-.08,v=(y,z,k,m,M,S,P)=>{const A=[[z,m],[k,m],[k,M],[z,M]],E=A.map(([T,D])=>d(T,D,S(D))),_=A.map(([T,D])=>d(T,D,P(D)));y===t.roof&&t.roof.quad(E[0],E[1],E[2],E[3]);const G=y===t.roof?t.painted:y;G.quad(_[0],_[3],_[2],_[1]);for(let T=0;T<4;T++){const D=(T+1)%4;G.quad(_[T],_[D],E[D],E[T])}};v(t.roof,s,g,0,i,c,b),v(t.timberDark,s,g,n-.07,n+.07,b,()=>u);for(let y=0;y<7;y++){const z=a[0]+(a[2]-a[0])*y/6,k=m=>b(m)-.082;v(t.timber,z-.043,z+.043,0,n-.07,b,k),v(t.timber,z-.043,z+.043,n+.07,i-.018,b,k)}for(let y=0;y<18;y++){const z=s+(y+.5)*.21,k=i+.096+.008*Math.sin(4.1*y),m=(M,S,P=0)=>{const A=Math.PI*M/8;return d(z-(.098-P)*Math.cos(A),S,c(S)-.012+(.089-P)*Math.sin(A))};for(let M=0;M<8;M++){const S=m(M,k),P=m(M+1,k),A=m(M,k,.021),E=m(M+1,k,.021),_=i-.25;t.eaveClay.quad(m(M,_),m(M+1,_),P,S),t.eaveClay.quad(A,E,m(M+1,_,.021),m(M,_,.021)),t.eaveClay.quad(S,P,E,A),t.eaveClay.quad(m(M,_,.021),m(M+1,_,.021),m(M+1,_),m(M,_))}for(const M of[0,8]){const S=m(M,k),P=m(M,k,.021),A=m(M,i),E=m(M,i,.021);M===0?t.eaveClay.quad(A,S,P,E):t.eaveClay.quad(E,P,S,A)}}}function jc(t){const[,o]=He.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function Hu(t,o){const e=po(o),n=3.35,s=1.18,a=(o.len-18*.21)/2,r=o.len-a;e(t.painted,a,r,-.01,s,n-.15,n);const d=(l,u)=>[o.p[0]+l*o.d[0]+u*o.n[0],n-.15,o.p[1]+l*o.d[1]+u*o.n[1]];t.painted.quad(d(a,0),d(a,s),d(r,s),d(r,0)),e(t.eaveClay,a,r,s-.01,s+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){Ho(t,e,l,.79,n,n+2.05);for(const u of[-1,1]){const x=l+u*.39;e(t.timberDark,x-.032,x+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}Hl(t,o,n,s-.1,a,[a+.12,o.len/2,r-.12])}function Zr(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function Yu(t,o,e,n){const s=so,a=2.91,r=.715,d=.935,l=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+i)+o.n[1]*c],u=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-r,n+r,-.006,.028,s,a),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=n-r+i*r/2;ao(t,e,c+.004,c+r/2-.004,s+.018,a-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+r/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=u;for(const i of[-1,1]){const c=n+i*r,f=n+i*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,s,3)}const x=i=>a-.1*(i/r)**2;for(let i=0;i<16;i++){const c=r*(i/8-1),f=r*((i+1)/8-1),h=x(c),p=x(f);t.painted.quad(l(f,.345,p),l(c,.345,h),l(c,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,p),l(f,0,p),l(c,0,h),l(c,.345,h))}const w=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(l(-i,0,f),l(-i,c,f),l(i,c,f),l(i,0,f))};w(1.04,.915,3,3.105),w(1.165,1.018,3.105,3.18)}function Xu(t,o,e,n){if(!Zr(o))return;const s=3.4,a=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,a);for(const i of[-1,1]){const c=n+i*.212;ao(t,e,c-.206,c+.206,s+.008,a-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,s+1.29,s+1.35)}const r=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+i)+o.n[1]*f],d=i=>a-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),f=.85*((i+1)/13-.5),h=d(c),p=d(f);t.painted.quad(r(f,p,.17),r(c,h,.17),r(c,a,.17),r(f,a,.17)),t.painted.quad(r(f,p,.17),r(f,p,0),r(c,h,0),r(c,h,.17))}const l=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(r(-i,f,0),r(-i,f,c),r(i,f,c),r(i,f,0))};l(.61,.25,a+.17,a+.228),l(.533,.182,a+.228,a+.352),l(.688,.32,a+.352,a+.422);const u=(i,c,f)=>[r(-i,f,0),r(i,f,0),r(i,f,c),r(-i,f,c)],x=u(.56,.226,a+.422),w=u(.406,.136,a+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(x[i],x[c],w[c],w[i])}t.painted.quad(w[0],w[1],w[2],w[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)Bl(o,n-.91+i*.12,3.755,.91)}function Zu(t,o){const e=He.awnings.find(i=>i.id==="np-awning-blue-stripes"),n=po(o),s=o.len/2,a=o.len*75/328,r=(i,c,f)=>[o.p[0]+o.d[0]*i+o.n[0]*c,f,o.p[1]+o.d[1]*i+o.n[1]*c],d=so,l=d+e.height+e.drop,u=l+.17,x=Math.min(o.H-.35,5.54);for(const[i,c]of[[d,l-.44],[u,x]]){n(t.timberDark,s-a,s+a,-.01,.024,i,c+.105);for(let b=0;b<4;b++){const v=s-a+b*a/2;ao(t,n,v+.005,v+a/2-.005,i,c,.022)}for(const b of[-1,1]){const v=s+b*(a+.105);n(t.painted,v-.105,v+.105,-.01,.155,i,c+.12)}const f=a+.21,h=b=>c+.095*(1-((b-s)/f)**2),p=i===u?.32:.21,g=i===u?.224:.2;for(let b=0;b<16;b++){const v=s-f+b*f/8,y=v+f/8,z=h(v),k=h(y),m=t.painted;m.quad(r(y,.16,k),r(v,.16,z),r(v,.16,z+.15),r(y,.16,k+.15)),m.quad(r(y,.16,k),r(y,0,k),r(v,0,z),r(v,.16,z)),m.quad(r(y,p,k+.15),r(v,p,z+.15),r(v,p,z+g),r(y,p,k+g)),m.quad(r(y,p,k+g),r(v,p,z+g),r(v,0,z+g),r(y,0,k+g)),m.quad(r(y,p,k+.15),r(y,.16,k+.15),r(v,.16,z+.15),r(v,p,z+.15))}for(const b of[-1,1]){const v=s+b*f;if(i===u){const y=(z,k,m)=>{const[M,S]=b>0?[0,z]:[z,0];t.painted.quad(r(v,M,k),r(v,S,k),r(v,S,m),r(v,M,m))};y(.16,c,c+.15),y(p,c+.15,c+g)}else n(t.painted,v-.006,v+.006,0,.21,c,c+.2)}}const w=(i,c,f,h,p,g,b)=>{n(i,c-f,c+f,h,p,g,b),i.quad(r(c-f,h,g),r(c-f,p,g),r(c+f,p,g),r(c+f,h,g))};for(const i of[-1,1]){const c=s+i*(a+.105),f=d+1.69;w(t.painted,c,.045,.15,.182,f-.02,f+.22),w(t.painted,c,.017,.18,.3,f+.18,f+.21),w(t.painted,c,.018,.271,.303,f+.14,f+.19),w(t.painted,c,.087,.202,.372,f+.112,f+.15),w(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const h of[-1,1])for(const p of[-1,1]){const g=.287+p*.063;w(t.painted,c+h*.063,.009,g-.009,g+.009,f-.107,f+.112)}w(t.painted,c,.078,.21,.364,f-.14,f-.107),w(t.painted,c,.024,.263,.311,f-.19,f-.14)}w(t.painted,s,a+.26,-.01,.275,u-.1,u);for(const i of[u+.06,u+.76]){n(t.ironB,s-a-.08,s+a+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const f=s+c*(a+.07);n(t.ironB,f-.012,f+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=s+i*a/8;n(t.ironB,c-.009,c+.009,.219,.237,u,u+.78),i%2===0&&Math.abs(i)<8&&Bl(o,c,u+.39,.228)}}function Ku(t){const o=He.arches.find(y=>y.id==="np-alley-arch"),[e,n]=o.from,[s,a]=o.to,r=Math.hypot(s-e,a-n),d=r/2,l=o.depth/2,u=(s-e)/r,x=(a-n)/r,w=(d*d+o.rise*o.rise)/(2*o.rise),i=y=>o.height+o.rise-w+Math.sqrt(w*w-y*y),c=(u*(-184.11-s)+x*(4.2-a))/(-x*(-184.11-s)+u*(4.2-a)),f=y=>Math.max(-l,(y-d+.002)/c),h=(y,z,k)=>[e+u*(y+d)-x*z,k,n+x*(y+d)+u*z],p=t.painted,g=y=>[h(y,f(y),i(y)),h(y,l,i(y)),h(y,l,i(y)-.04),h(y,f(y),i(y)-.04)],b=Array.from({length:33},(y,z)=>r*z/32-d);b.push(d-.002-l*c),b.sort((y,z)=>y-z);let v=g(-d);p.quad(v[3],v[2],v[1],v[0]);for(const y of b.slice(1)){const z=g(y);for(let k=0;k<4;k++){const m=(k+1)%4;p.quad(v[k],v[m],z[m],z[k])}v=z}p.quad(v[0],v[1],v[2],v[3]);for(const y of[-1,1]){const z=y*(d-.05),k=.037,m=[[-k,-k],[-k,k],[k,k],[k,-k]],M=m.map(([P,A])=>h(z+P,A,-.03)),S=m.map(([P,A])=>h(z+P,A,i(z+P)-.035));for(let P=0;P<4;P++){const A=(P+1)%4;p.quad(M[P],M[A],S[A],S[P])}p.quad(S[0],S[1],S[2],S[3])}}function Wc(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",s=He.awnings.find(b=>b.id===n),[a,r]=s.wall,d=Math.hypot(r[0]-a[0],r[1]-a[1]),l=[(r[0]-a[0])/d,(r[1]-a[1])/d],u=s.out,x=po({p:a,d:l,n:u}),w=o||e?s.depth:Math.min(1.85,s.depth),i=(o?so:1.22-.82)+s.height+s.drop,c=i-s.drop*w/s.depth,f=new W0,h=(b,v,y)=>[a[0]+l[0]*b+u[0]*v,y,a[1]+l[1]*b+u[1]*v],p=h(0,w,c),g=h(d,w,c);if(f.quad(p,g,h(d,0,i),h(0,0,i)),o){const v=y=>.205-.015*Math.cos(y*Math.PI/4);for(let y=0;y<120;y++){const z=d*y/120,k=d*(y+1)/120;f.quadUV(h(z,w,c-v(y)),h(k,w,c-v(y+1)),h(k,w,c),h(z,w,c),[z,-v(y)],[k,-v(y+1)],[k,0],[z,0])}}else f.quad(h(0,w,c-.22),h(d,w,c-.22),g,p);x(t.painted,0,d,-.018,.065,i-.055,i+.028),x(t.painted,0,d,w-.072,w+.008,c-.04,c+.02);for(const b of[.06,d-.06])x(t.ironB,b-.014,b+.014,-.01,.046,c-.04,i),x(t.ironB,b-.014,b+.014,.045,w-.06,c-.035,c-.008);return f}function Yl(t,o,e,n,s,a,r,d){for(const f of[e,n-.05])o(d,f,f+.05,r,r+.035,s,a);for(const f of[s,a-.06])o(d,e+.05,n-.05,r,r+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,u=e+.046,x=n-.046,w=(f,h,p)=>[t.p[0]+f*t.d[0]+(r+h)*t.n[0],p,t.p[1]+f*t.d[1]+(r+h)*t.n[1]],i=Math.round((a-s-.12)/.055),c=(a-s-.12)/i;for(let f=0;f<i;f++){const h=s+.06+f*c,p=[[.033,h],[.011,h+c],[.002,h+c],[.024,h]];for(let g=0;g<4;g++){const[b,v]=p[g],[y,z]=p[(g+1)%4],k=l?u:x,m=l?x:u;d.quad(w(k,b,v),w(m,b,v),w(m,y,z),w(k,y,z))}}}function Ju(t,o,e){const[n,s]=He.awnings.find(u=>u.id==="np-awning-grey").wall,a=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],r=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,d=_s,l=d+2.21;e(t.glass,a-r,a+r,-.01,.012,d,l),e(t.timberDark,a-.028,a+.028,.008,.052,d,l),e(t.timberDark,a-r,a+r,.008,.05,d,d+.095),e(t.timberDark,a-r,a+r,.008,.05,l-.074,l),e(t.painted,a-r-.08,a+r+.08,-.008,.135,d,d+.031),e(t.painted,a-r-.08,a+r+.08,-.008,.118,l,l+.093);for(const u of[-1,1]){const x=a+u*r;e(t.timberDark,x-.04,x+.04,-.008,.077,d+.03,l);const w=x-u*.05;e(t.timber,w-.012,w+.012,.01,.038,d+.095,l-.074),e(t.timberDark,w-.009,w+.009,.037,.048,d+.095,l-.074);const i=x+u*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,d+.05,l-.02),Yl(o,e,i-.184,i+.184,d+.05,l-.02,.022,t.timber);for(const c of[d+.26,l-.26])e(t.ironB,x-.054,x+.054,.036,.086,c,c+.047)}}function Qu(t,o,e,n,s){const a=r=>{const d=r.map(([c,f,h])=>{const p=(g,b)=>[o.p[0]+o.d[0]*(e+g)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+g)+o.n[1]*b];return[p(f,h),p(-f,h),p(-f,-.008),p(f,-.008)]}),l=t.painted,[u,x,w,i]=d[0];l.quad(i,w,x,u);for(let c=1;c<d.length;c++){const f=d[c-1],h=d[c];for(let p=0;p<3;p++)l.quad(f[p],f[p+1],h[p+1],h[p])}l.quad(...d[d.length-1])};a([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),a([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function tp(t,o,e,n){const s=po(o),a=o.len;if(a<1.4)return;const r=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=Nu.some(({box:[i,c,f,h],facing:p})=>r>=i&&r<=f&&d>=c&&d<=h&&p[0]*o.n[0]+p[1]*o.n[1]>.5),u=Math.max(1,Math.floor((a-.6)/2.5)),x=a/u,w=o.H>4.5;for(let i=0;i<u;i++){const c=x*(i+.5),f=ai(o),h=i===0&&f?3.62:3.4,p=$u(o),g=o.kind==="pool"&&Zr(o),b=f&&i===0||p||g?Bo([...Object.values(t).map(z=>z.idx),Fe]):void 0,v=e();if(v<.42?(Ho(t,s,c,.95,.85,1.95),e()<.6&&(ao(t,s,c-.46,c-.01,.86,1.94,.008),ao(t,s,c+.01,c+.46,.86,1.94,.008)),Er(t,s,c,.95,.85,1.95,.26),e()<.5&&$l(t,s,c+.85,.32)):v<.62?qu(t,s,c,e()<.5?1:1.4,e):v<.78&&(Ho(t,s,c,.6,1.25,1.85),Er(t,s,c,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&e()<.6&&!l&&!p){const z=Math.min(1,x*.42);Gu(t,o,c-z,c+z,2.45,1.15)}b&&(b(),g?Yu(t,o,s,c):p?Uu(t,o,s):Ju(t,o,s));const y=f||p?Bo([...Object.values(t).map(z=>z.idx),Fe]):void 0;if(w&&o.kind==="pool"&&e()<.5)l?Ho(t,s,c,.85,h,5.45):Tu(t,o,c,3.3,Math.min(1.9,x*.8));else if(w){const z=e();if(z<.55){Ho(t,s,c,.9,3.55,4.85);const k=D2(e)*1.3+.15,m=D2(e)*1.3+.15;q2(t,o,c-.58,.46,3.55,4.85,Math.PI-k,1),q2(t,o,c+.58,.46,3.55,4.85,m,1)}else z<.75?l?Ho(t,s,c,.85,h,5.45):Cu(t,s,c,3.3):z<.85&&(Ho(t,s,c,.9,3.55,4.85),ao(t,s,c-.46,c-.01,3.56,4.84,.06),ao(t,s,c+.01,c+.46,3.56,4.84,.06))}if(y==null||y(),w&&f&&i!==1){const z=i===0?a*39/355:.75,k=h+1.24;Ho(t,s,c,z*2,h,k);for(const m of[-1,1])if(i===0){for(const S of[0,1]){const P=c+m*(S*z/2+.006),A=c+m*((S+1)*z/2-.006);Yl(o,s,Math.min(P,A),Math.max(P,A),h+.012,k-.005,.026,t.timberDark)}const M=c+m*z;s(t.timberDark,Math.min(c,M),Math.max(c,M),.056,.071,h+.58,h+.64)}else{const M=c+m*(z+.12),S=M+m*.32;s(t.timberDark,Math.min(M,S),Math.max(M,S),-.005,.012,h,k),ao(t,s,Math.min(M,S),Math.max(M,S),h,k,.012,t.timberDark)}i===2&&Qu(t,o,c,h,k)}w&&o.kind==="pool"&&Xu(t,o,s,c),i%3===1&&e()<.7&&Lu(t,s,Math.min(a-.3,c+x*.5),2.25,n,o)}a>3&&e()<.75&&si(t,s,.25,o.H),a>7&&e()<.5&&si(t,s,a-.25,o.H)}function D2(t){return t()}function ci(t,o){const e=po(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ua(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),a=(.55+s)*.4,r=o.H-.06,d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=d(-.05,.55),u=d(o.len+.05,.55),x=d(o.len+.05,-s),w=d(-.05,-s),i=Math.hypot(.55+s,a);t.roof.quadUV([l[0],r,l[1]],[u[0],r,u[1]],[x[0],r+a,x[1]],[w[0],r+a,w[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([u[0],r-.05,u[1]],[l[0],r-.05,l[1]],[w[0],r+a-.05,w[1]],[x[0],r+a-.05,x[1]]),t.soffit.quad([l[0],r-.05,l[1]],[u[0],r-.05,u[1]],[x[0],r+a-.05,x[1]],[w[0],r+a-.05,w[1]]);const c=po(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,r-.13,r-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[f,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const g=new vo(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(f+o.d[0]*p-o.n[0]*.028,r+.018,h+o.d[1]*p-o.n[1]*.028),ga.push(g)}}c(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+a),c(t.terra,-.06,o.len+.06,-s-.12,-s+.1,r+a-.02,r+a+.07),c(t.terra,-.06,o.len+.06,-s-.08,-s+.06,r+a+.07,r+a+.12);for(const f of[-.05,o.len+.05]){const h=d(f,.55),p=d(f,-s);t.stucco.quad([h[0],r-.05,h[1]],[p[0],r-.05,p[1]],[p[0],r+a-.03,p[1]],[h[0],r-.03,h[1]]),t.stucco.quad([h[0],r-.03,h[1]],[p[0],r+a-.03,p[1]],[p[0],r-.05,p[1]],[h[0],r-.05,h[1]])}}function qs(t,o,e,n,s,a,r,d){const l=new ds;l.moveTo(-e,n),l.lineTo(-a,n),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(e,n),l.lineTo(e,s),l.lineTo(-e,s),l.lineTo(-e,n);const u=new Cs(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[x,w]=ct(t,o,0),i=new Be().makeBasis(new tt(t.az,0,-t.ax),new tt(0,1,0),new tt(t.ax,0,t.az));return i.setPosition(x,0,w),u.applyMatrix4(i),u}function J0(t,o,e,n,s,a,r,d){const[l,u]=ct(o,(e+n)/2,(s+a)/2);t.obox(l,u,o.ax,o.az,n-e,a-s,r,d)}function ep(t){const o=new W0,e=new ro;e.name="architecture";const n=new W0,s={stucco:new W0,painted:new W0,glass:new W0,timber:new W0,timberDark:new W0,ironG:new W0,ironB:new W0,terra:new W0,eaveClay:new W0,roof:new W0,lantern:new W0,ceramic:new W0,rubber:new W0,soffit:new W0,pane:new W0,awning:new W0,shutterG:new W0,coir:new W0,hose:new W0},a=[],r=[],d=[],l=[],u=Z0(Le.origin,Le.along),x=[];Fe=[],ga=[];const w=_u();for(const Y of b5)w.push([Po(Y)]);w.push([Po(uu)]);const i=Jn.filter(Y=>!Y.passage||Y.passage==="Calle Elena covered walkway").map(Y=>[Po(Y.ring),...Y.holes.map(Po)]);let c=[];try{c=Cc.difference(Cc.union(i[0],...i.slice(1)),...w)}catch(Y){console.warn("pilot: clipping failed",Y),c=i.map(st=>st)}const f=(Y,st)=>{for(const rt of Jn)if(ye(Y,st,rt.ring)){const it=$n(rt.id)/4294967296;return rt.floors>=2?5.75+it*.5:rt.floors===1?3.15+it*.3:2.6}return 5.9};for(const Y of c){const st=Y[0];if(Math.abs(Mo(st))<1.5)continue;let rt=0,it=0;for(const Wt of st)rt+=Wt[0],it+=Wt[1];rt/=st.length,it/=st.length;let zt=f(rt,it);if(!ye(rt,it,st)){const Wt=st[0],Qt=st[1];zt=f((Wt[0]+Qt[0])/2+.01,(Wt[1]+Qt[1])/2+.01)}s.stucco.seed=$n(String(rt.toFixed(1)))%997/997;const at=l0($n(rt.toFixed(1)+"/"+it.toFixed(1)))()<.62,yt=Y.map((Wt,Qt)=>{const Ht=Wt.slice(0,-1),x0=Mo(Ht);return(Qt===0?x0>0:x0<0)?Ht:Ht.slice().reverse()}),Nt=yt[0],Dt=Nt.findIndex(Wt=>qr(Wt,lr[0])),Ot=Dt>=0&&[...Hs,lr[3]].every((Wt,Qt)=>qr(Wt,Nt[(Dt+Qt)%Nt.length]));Ot&&Ou(s,zt);for(const Wt of yt)for(let Qt=0;Qt<Wt.length;Qt++){const Ht=Ot&&Wt===Nt&&(Qt-Dt+Wt.length)%Wt.length<Hs.length,x0=Ht?Ol:zt,e0=Wt[Qt],Jt=Wt[(Qt+1)%Wt.length],d0=Jt[0]-e0[0],_0=Jt[1]-e0[1],k0=Math.hypot(d0,_0);if(k0<.05)continue;const K0=[d0/k0,_0/k0],N0=[K0[1],-K0[0]],[o0,S0]=z0(Je,(e0[0]+Jt[0])/2,(e0[1]+Jt[1])/2),P0=o0>-2&&o0<32&&Math.abs(S0)<12?n:s.stucco,b0=Ul(e0,Jt),M0=eu(e0,Jt,zt),C0=Fl(e0,Jt),$0=pu(e0,Jt);$0?mu(s,{p:e0,d:K0,n:N0,len:k0,H:zt},$0,r):b0?Du(s,{p:e0,d:K0,n:N0,len:k0,H:zt},b0==="loggia"):!M0&&C0!=="traced"&&P0.quad([Jt[0],-.02,Jt[1]],[e0[0],-.02,e0[1]],[e0[0],x0,e0[1]],[Jt[0],x0,Jt[1]],0,-.02);const ft=(e0[0]+Jt[0])/2+N0[0]*.5,Lt=(e0[1]+Jt[1])/2+N0[1]*.5;if(y5(ft,Lt))continue;let Yt="back";for(const ae of nn)ys(ae,ft,Lt).d<ae.front+.6&&(Yt="lane");ft>se.x0&&ft<se.x1&&Lt>se.z0&&Lt<se.z1&&(Yt="pool");{const ae=Lt>68?Kc:Zc,R0=ae[0]-ft,te=ae[1]-Lt,pe=Math.hypot(R0,te);Yt==="back"&&pe<30&&(R0*N0[0]+te*N0[1])/pe>.55&&k0>2.5&&(Yt="pool")}const p0=jo(Io[0],ft,Lt,.6)||jo(Io[1],ft,Lt,.8)||jo(Io[3],ft,Lt,.8);p0&&(Yt="back");const V0=Qh(ft,Lt)||M0||C0==="traced"?Bo([...Object.values(s).map(ae=>ae.idx),Fe,ga,r]):void 0,ie={p:e0,q:Jt,d:K0,n:N0,len:k0,H:zt,kind:Yt};let le=.2;{const ae=(e0[0]+Jt[0])/2,R0=(e0[1]+Jt[1])/2;for(;le<8&&ye(ae-N0[0]*le,R0-N0[1]*le,st);)le+=.2}if(Yt==="back"&&!p0&&Wt===yt[0]&&k0>2.4){const ae=(e0[0]+Jt[0])/2+N0[0]*1.6,R0=(e0[1]+Jt[1])/2+N0[1]*1.6;let pe=ae>Ja.x0-12&&ae<Ja.x1+12&&R0>Ja.z0-12&&R0<Ja.z1+12&&!E2(c,ae,R0);for(const Se of Io)jo(Se,ae,R0,.6)&&(pe=!1);pe&&Wu(s,ie,l0($n("b"+e0[0].toFixed(2)+","+e0[1].toFixed(2))))}if(Vu(ie))Zu(s,ie),d.push({p:e0,q:Jt,n:N0,top:Math.min(zt,3.2)});else if(Yt==="lane"||Yt==="pool"){const ae=l0($n(e0[0].toFixed(2)+","+e0[1].toFixed(2))),R0=$0||jc(ie)?Bo([...Object.values(s).map(te=>te.idx),Fe,r]):void 0;tp(s,ie,ae,r),R0==null||R0(),jc(ie)&&(Ho(s,po(ie),ie.len/2,1.7,_s,_s+2.19),Hu(s,ie)),ae()<.35&&k0>2&&d.push({p:e0,q:Jt,n:N0,top:Math.min(zt,3.2),hidden:!!$0,shadeHost:ai(ie)})}Ht||Wt!==yt[0]||(C0||jc(ie)||ai(ie)||Bu(ie)||Zr(ie)?ci(s,ie):at||Yt==="lane"||Yt==="pool"?k0>.8&&Ua(s,ie,le/2-.05):b0==="loggia"?ju(s,ie):k0>.3&&ci(s,ie)),V0==null||V0()}if(at&&Math.abs(Mo(st))>28&&ye(rt,it,st)){const Wt=l0($n("ch"+rt.toFixed(1))),Qt=rt+(Wt()-.5)*1.5,Ht=it+(Wt()-.5)*1.5;ye(Qt,Ht,st)&&Ru(s,Qt,Ht,zt-.1,1.7+Wt()*.5)}try{const Wt=Ot?lr.slice(0,3).concat([...Nt.slice(Dt),...Nt.slice(0,Dt)].slice(Hs.length)):Nt;s.painted.horizontal(Wt,zt,!0,void 0,yt.slice(1))}catch{}}const h=D0,p=6.15,g=Oo;s.painted.horizontal(Pe(h,0,g,-O0-.26,O0+.26),Yn,!1),J0(s.stucco,h,0,g,-O0-.3,O0+.3,Yn,p);const{risers:b,rampLength:v,rampAcross:y}=ho.level,z=(Y,st,rt,it)=>{const zt=Pe(h,Y,st,rt,it);for(let at=0;at<4;at++){const[yt,Nt]=zt[at],[Dt,Ot]=zt[(at+1)%4];s.terra.quad([yt,0,Nt],[yt,j0,Nt],[Dt,j0,Ot],[Dt,0,Ot])}s.terra.horizontal(zt,0,!1)};z(b[2]+.04,g,-O0,y[0]),z(ho.level.rampLength,g,y[0],O0),z(Ee.a0,Ee.a1,-Ee.hw,Ee.hw);const k=j0/b.length;for(let Y=0;Y<2;Y++){const st=b[Y];J0(s.painted,h,st,b[Y+1],-O0,y[0],0,(Y+1)*k-.03),J0(s.terra,h,st+.04,b[Y+1],-O0,y[0],(Y+1)*k-.03,(Y+1)*k),J0(s.painted,h,st,st+.04,-O0,y[0],(Y+1)*k-.03,(Y+1)*k+.004)}J0(s.painted,h,b[2],b[2]+.04,-O0,y[0],0,j0+.004);{const Y=y[0],st=O0,rt=ct(h,0,Y),it=ct(h,0,st),zt=ct(h,v,Y),at=ct(h,v,st);s.rubber.quad([rt[0],.005,rt[1]],[it[0],.005,it[1]],[at[0],j0,at[1]],[zt[0],j0,zt[1]]),s.painted.quad([rt[0],0,rt[1]],[zt[0],0,zt[1]],[zt[0],j0,zt[1]],[rt[0],.005,rt[1]])}const m=[];m.push(qs(h,-.3,O0+.3,0,p,O0-.05,1.72,.3)),m.push(qs(h,g-.3,O0+.3,j0-.01,p,1.15,j0+1.42,.32));for(const[Y,st]of[[g-.36,g-.3],[g+.02,g+.08]])for(const rt of[-1,1]){const it=rt<0?-O0:1.15,zt=rt<0?-1.15:O0;J0(s.painted,h,Y,st,it,zt,j0+1.37,j0+1.45),s.painted.horizontal(Pe(h,Y,st,it,zt),j0+1.37,!1)}for(const Y of[-1,1])J0(s.painted,h,g-.36,g+.08,Y*1.15-.04,Y*1.15+.04,j0+1.37,j0+1.45);for(const Y of[-1,1])J0(s.painted,h,-.36,-.28,Y*(O0-.05),Y*(O0+.3),1.67,1.75);const M=Ee;J0(s.stucco,h,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const S=(Y,st,rt,it,zt,at,yt)=>{const Nt=zt>0?Math.min(rt,M.a1-.205):rt;J0(Y,h,st,Nt,M.hw-zt,M.hw-it,at,yt),at>0&&Y.horizontal(Pe(h,st,Nt,M.hw-zt,M.hw-it),at,!1)},P=.165;S(s.stucco,M.a0,M.a1+.3,-.3,-P,0,3.4);let A=M.a0;for(const[Y,st,rt,it]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const zt=Y-st,at=Y+st;S(s.stucco,A,zt,-P,0,0,3.4),S(s.terra,zt,at,-P,0,0,j0+.04);const yt=new ds;yt.moveTo(-st,rt),yt.quadraticCurveTo(0,rt+2*it,st,rt),yt.lineTo(st,3.4),yt.lineTo(-st,3.4),yt.closePath();const Nt=new Cs(yt,{depth:P,bevelEnabled:!1,curveSegments:16}),[Dt,Ot]=ct(h,Y,M.hw);Nt.applyMatrix4(new Be().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(Dt,0,Ot)),m.push(Nt);for(let Wt=0;Wt<8;Wt++){const Qt=1.38+.084*Wt;S(s.ceramic,Y-.04,Y+.04,-P,-P+.012,Qt,Qt+.081)}A=at}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,A,12.33,-P,0,0,3.4),S(s.stucco,12.71,M.a1+.3,-P,0,0,3.4),S(s.stucco,12.33,12.71,-P,0,0,.82),S(s.stucco,12.33,12.71,-P,0,2.46,3.4),S(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Er(s,S,12.52,.38,.85,2.43,.095,!0);const E=Ha.opening/2+Ha.pierWidth/2,_=.075,G=E-Ha.pierWidth/2,T=(G+_)/2,D=j0+2,W=D-j0-.06,q=W/2,j=M.a1;for(const Y of[-E,0,E]){const st=Y===0?_:Ha.pierWidth/2;J0(s.painted,h,j-.13,j+.13,Y-st,Y+st,j0,D),J0(s.painted,h,j-.17,j+.17,Y-st-.04,Y+st+.04,D-.055,D)}const R=(Y,st,rt,it,zt,at)=>{const yt=Nt=>{const Dt=Math.abs(Nt),Ot=Dt<it?Dt/it:1+(Dt-it)/(rt-it);return zt+at*(.74-.26*Math.cos(Ot*Math.PI))};for(const Nt of[!1,!0]){const Dt=new ds,Ot=Nt?.36:.28;Dt.moveTo(-rt,Nt?yt(-rt)-.044:zt);for(let x0=1;x0<=24;x0++){const e0=rt*(x0/12-1);Dt.lineTo(e0,Nt?yt(e0)-.044:zt)}for(let x0=24;x0>=0;x0--){const e0=rt*(x0/12-1);Dt.lineTo(e0,yt(e0)-(Nt?0:.044))}Dt.closePath();const Wt=new Cs(Dt,{depth:Ot,bevelEnabled:!1}),[Qt,Ht]=ct(h,Y-Ot/2,st);Wt.applyMatrix4(new Be().makeBasis(new tt(-h.cx,0,-h.cz),new tt(0,1,0),new tt(h.ax,0,h.az)).setPosition(Qt,0,Ht)),m.push(Wt)}};R(j,0,M.hw,T,D,.16);for(const Y of[-1,1]){const st=Y*T,rt=(G-_)/2,it=st-.0425,zt=st+.0425,at=D+.014;J0(s.ironB,h,j-.151,j-.138,it,zt,at,at+.08),s.ironB.horizontal(Pe(h,j-.151,j-.138,it,zt),at,!1);const yt=(Ot,Wt,Qt,Ht)=>J0(s.ironB,h,j-Wt,j+Wt,st+Ot-Wt,st+Ot+Wt,j0+Qt,j0+Ht);for(const Ot of[-1,1]){yt(Ot*(rt-.02),.019,.05,W);const Wt=Ot*(rt-.02)*.63;yt(Wt,.011,.05,q-.042),yt(Wt,.011,q+.042,W);const[Qt,Ht]=ct(h,j,st+Wt),x0=new us(.045,.01,6,16);x0.rotateY(Math.atan2(-h.cz,h.cx)).translate(Qt,j0+q,Ht),Fe.push(x0),yt(Ot*(rt-.02)*.31,.009,.05,W);for(const e0 of[-1,1]){const Jt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([d0,_0])=>{const[k0,K0]=ct(h,j,st+Ot*d0);return new tt(k0,j0+q+e0*_0,K0)});Fe.push(new Ss(new zs(Jt),14,.007,5,!1))}}yt(0,.01,.05,W);const Nt=st+Y*(rt-.02),Dt=st-Y*(rt-.055);J0(s.ironB,h,j-.041,j+.029,Dt-.05,Dt+.05,j0+q-.15,j0+q+.025);for(const Ot of[.17,W-.405]){J0(s.ironB,h,j-.031,j+.031,Nt-.049,Nt+.049,j0+Ot,j0+Ot+.045);const[Wt,Qt]=ct(h,j-.028,Nt);Fe.push(sn([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Wt,j0+Ot-.02,Qt,10))}for(const Ot of[.05,W-.045])J0(s.ironB,h,j-.034,j+.034,st-rt,st+rt,j0+Ot,j0+Ot+.045)}const C=oo,V=j0+2.25;for(const Y of[-1,1]){const st=(zt,at,yt,Nt,Dt,Ot,Wt)=>J0(zt,h,at,yt,Y>0?Nt:-Dt,Y>0?Dt:-Nt,Ot,Wt);st(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,V),st(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,V,V+.07),st(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,j0,j0+.16);const rt=ct(h,Y>0?C.a0+.4:C.a1-.4,Y*C.hw),it=ct(h,Y>0?C.a1-.4:C.a0+.4,Y*C.hw);d.push({p:rt,q:it,n:[-h.cx*Y,-h.cz*Y],top:V+.05});for(let zt=C.a0+.6;zt<C.a1-.4;zt+=.6){const[at,yt]=ct(h,zt,Y*(C.path+C.hw)/2+Y*.05);l.push({x:at,z:yt,nx:h.cx*Y,nz:h.cz*Y,width:C.hw-C.path-.12,lane:"garden",s:zt})}}for(const Y of[-1,1]){const st=(zt,at,yt,Nt,Dt,Ot,Wt)=>J0(zt,h,at,yt,Y>0?Nt:-Dt,Y>0?Dt:-Nt,Ot,Wt);st(s.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),st(s.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),st(s.stucco,M.a1+.1,M.a1+.3,M.hw+.3,C.hw,0,6.14),st(s.painted,M.a1+.08,M.a1+.32,M.hw+.32,C.hw,6.14,6.22),st(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,V+.07,6.14),st(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const rt=M.a1-(Y>0?.98:1.38),it=Y>0?3.63:3.82;st(s.timberDark,rt-.44,rt+.44,M.hw-.055,M.hw,it,5.25);for(let zt=0;zt<2;zt++){const at=rt-.395+.405*zt;st(s.shutterG,at,at+.385,M.hw-.071,M.hw-.055,it+.04,5.21)}st(s.terra,rt-.5,rt+.5,M.hw-.2,M.hw,it-.065,it),s.painted.horizontal(Pe(h,rt-.5,rt+.5,Y*M.hw,Y*(M.hw-.2)),it-.065,!1);for(let zt=-4;zt<=4;zt++)st(s.ironB,rt+zt*.11-.009,rt+zt*.11+.009,M.hw-.168,M.hw-.15,it,it+.88);st(s.ironB,rt-.46,rt+.46,M.hw-.18,M.hw-.14,it+.88,it+.915);for(const zt of[rt-.46,rt+.44])st(s.ironB,zt,zt+.02,M.hw-.14,M.hw,it+.88,it+.915)}{const rt=(it,zt,at,yt,Nt,Dt)=>J0(it,h,27.85-yt,27.85+yt,-.52+zt,-.52+at,Nt,Dt);for(const it of[-1,1]){const zt=it*.575;rt(s.painted,Math.min(.99*it,1.54*it),Math.max(.99*it,1.54*it),.14,0,2.56);for(let at=-3;at<=3;at++){const yt=zt+at*.135;rt(s.ironB,yt-.013,yt+.013,.017,.04,2.3)}for(const at of[.04,2.26])rt(s.ironB,zt-.415,zt+.415,.021,at,at+.04);if(it<0)for(let at=0;at<6;at++){const yt=zt-.405+at*.135;J0(s.timber,h,27.85+.028,27.85+.075,-.52+yt,-.52+yt+.133,0,2.3)}}rt(s.painted,-.16,.16,.14,0,2.3),rt(s.painted,-.99,.99,.14,2.3,2.56),R(27.85,-.52,1.27,.575,2.56,.16),J0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),J0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=Jn.find(Y=>Y.id==="6265201UF1366N_part2");if(O){const[Y,st]=[...O.ring].sort((e0,Jt)=>z0(h,...e0)[0]-z0(h,...Jt)[0]).slice(0,2).sort((e0,Jt)=>z0(h,...e0)[1]-z0(h,...Jt)[1]),rt=st[0]-Y[0],it=st[1]-Y[1],zt=Math.hypot(rt,it),at=zt/2,yt=Z0([(Y[0]+st[0])/2,(Y[1]+st[1])/2],[it,-rt]),Nt=(e0,Jt,d0,_0,k0,K0,N0)=>J0(e0,yt,Jt,d0,_0,k0,K0,N0),Dt=2.17,Ot=1.08,Wt=4.22,Qt=5.7,Ht=6.06,x0=2.2;m.push(qs(yt,0,at,0,Wt,Ot,Dt,.32)),Nt(s.stucco,.32,x0,-at,at,Dt+Ot,Ht),s.soffit.horizontal(Pe(yt,.32,x0,-Ot,Ot),Dt+Ot,!1),Nt(s.painted,0,.32,-at,at,Qt,Ht),Nt(s.painted,-.035,.32,-.083,.083,Wt,Qt),Nt(s.painted,-.055,0,-at,at,Qt,Qt+.07),Nt(s.painted,-.052,0,-at,at,Wt-.1,Wt),Nt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Nt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Nt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Nt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Nt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const e0 of[-.092,.092])Nt(s.ironB,-.353,-.329,e0-.012,e0+.012,3.51,3.83);for(const e0 of[-1,1]){const Jt=(d0,_0,k0,K0,N0,o0,S0)=>Nt(d0,_0,k0,e0>0?K0:-N0,e0>0?N0:-K0,o0,S0);Jt(s.stucco,.32,x0,Ot,at,0,Dt+Ot),Jt(s.painted,0,.32,at-.16,at,Wt,Qt),Jt(s.timberDark,.12,.32,.083,at-.16,Wt,Qt);for(let d0=0;d0<3;d0++){const _0=(at-.3)/3,k0=.12+d0*_0;if(d0===2){Jt(s.timberDark,.065,.12,k0,k0+_0-.035,Wt+.06,Qt-.065);for(let K0=0;K0<18;K0++){const N0=Wt+.092+.074*K0;Jt(s.timber,.043,.065,k0+.023,k0+_0-.058,N0,N0+.042)}}else Jt(s.glass,.1,.12,k0,k0+_0-.035,Wt+.06,Qt-.065);d0<2&&Jt(s.timberDark,.085,.1,k0,k0+_0-.035,Wt+.67,Wt+.703)}}for(const e0 of[-1,1]){const Jt=e0<0?-at+.16:.083,d0=e0<0?-.083:at-.16;Nt(s.painted,-.075,.12,Jt,d0,Wt,Wt+.045),s.painted.horizontal(Pe(yt,-.075,0,Jt,d0),Wt,!1)}for(let e0=0;e0<16;e0++){const[Jt,d0]=ct(yt,-.589,(e0-7.5)*zt/16),_0=new us(.074,.012,5,9,Math.PI);_0.rotateY(Math.atan2(-yt.cz,yt.cx)).translate(Jt,Ht-.081,d0),ga.push(_0)}Ua(s,{p:st,d:[-yt.cx,-yt.cz],n:[-yt.ax,-yt.az],len:zt,H:Ht},1.7)}J0(s.painted,h,C.a1-.032,C.a1+.232,-1.7,C.hw,V,V+.055),z(C.a0,C.a1+.3,-1.7,C.hw),J0(s.painted,h,C.a1,C.a1+.2,-1.7,C.hw,j0,V),d.push({p:ct(h,M.a0+.2,M.hw),q:ct(h,M.a1-.2,M.hw),n:[-h.cx,-h.cz],top:3.4}),d.push({p:ct(h,M.a1-.2,-M.hw),q:ct(h,M.a0+.2,-M.hw),n:[h.cx,h.cz],top:3.4});const N=[],$=[],U=new W0,H=new W0,B=(Y,st,rt,it)=>{const[zt,at]=ct(h,Y,st),yt=new tt(-Math.sign(st)*h.cx,0,-Math.sign(st)*h.cz),Nt=new Kn().setFromUnitVectors(new tt(0,1,0),yt),Dt=sn([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(Dt.applyQuaternion(Nt).translate(zt,j0+rt,at)),N.push(new _a(it,14,10).translate(zt+.045*yt.x,j0+rt,at+.045*yt.z))};for(const{side:Y,along:st,width:rt,height:it,bays:zt}of Ca){const at=(Ht,x0,e0,Jt,d0,_0,k0)=>J0(Ht,h,x0,e0,Y*O0-Math.max(Y*Jt,Y*d0),Y*O0-Math.min(Y*Jt,Y*d0),j0+_0,j0+k0),yt=st-rt/2,Nt=st+rt/2,Dt=6.55,Ot=ta/2,Wt=zt[0]-Ot,Qt=zt[1]+Ot;for(const[Ht,x0]of[[0,Wt],[zt[0]+Ot,yt-.1],[Nt+.1,zt[1]-Ot],[Qt,Dt-.44],[Dt+.44,g]])at(s.painted,Ht,x0,-k1-.06,0,-j0,2.65);at(U,Wt,Qt,-.025,.016,-.04,Mn),at(s.painted,yt-.1,Nt+.1,-.3,0,it+.08,2.65),s.painted.horizontal(Pe(h,yt-.1,Nt+.1,Y*O0,Y*(O0+.27)),j0+it+.08,!1),at(s.terra,yt-.1,Nt+.1,-.26,-.025,0,Mn);for(const Ht of zt){const x0=Ht-Ot,e0=Ht+Ot,Jt=k1,d0=Mn;at(s.terra,x0,e0,-Jt-.04,-.025,0,d0);const _0=new ds;_0.moveTo(-Ot,2.1),_0.quadraticCurveTo(0,2.32,Ot,2.1),_0.lineTo(Ot,2.65),_0.lineTo(-Ot,2.65),_0.closePath();const k0=new Cs(_0,{depth:Jt+.05,bevelEnabled:!1,curveSegments:18}),[K0,N0]=ct(h,Ht,Y*O0+Math.min(Y,0)*(Jt+.05));k0.applyMatrix4(new Be().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(K0,j0,N0));const o0=new B0(k0,t.painted);o0.castShadow=o0.receiveShadow=!0,e.add(o0);const S0=Y>0&&Ht===zt[1],P0=S0?s.timberDark:s.timber,b0=(M0,C0,$0,ft,Lt,Yt,p0)=>at(M0,Ht+C0,Ht+$0,ft-Jt,Lt-Jt,d0+Yt,d0+p0);b0(s.timberDark,-Ot,Ot,-.07,-.015,0,2.14),b0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const M0 of[-1,1])b0(s.timberDark,M0*.438-.023,M0*.438+.023,-.016,.036,0,2.045),b0(P0,M0*.373-.036,M0*.373+.036,.007,.026,.02,1.98);for(const M0 of[.02,.82,1.9])b0(P0,-.34,.34,.007,.026,M0,M0+.08);for(let M0=0;M0<6;M0++){const C0=-.33+M0*.11,$0=P0.seed;for(const[ft,Lt]of[[.1,.82],[.9,1.9]])S0&&(P0.seed=-(Lt-ft)),b0(P0,C0,C0+.106,.008,.017,ft,Lt);P0.seed=$0}b0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const M0 of[-.11,0,.11]){const[C0,$0]=ct(h,Ht+M0,Y*(O0+Jt-.034));$.push(new vo(.011,.011,.36,10).translate(C0,j0+d0+1.36,$0));for(const p0 of[1.19,1.53]){const[m0,V0]=ct(h,Ht+M0,Y*(O0+Jt-.023));Fe.push(new _a(.017,10,6).translate(m0,j0+d0+p0,V0))}const[ft,Lt]=ct(h,Ht,Y*(O0+Jt-.051)),Yt=new Kn().setFromUnitVectors(new tt(0,1,0),new tt(h.ax,0,h.az));$.push(new vo(.01,.01,.36,10).applyQuaternion(Yt).translate(ft,j0+d0+1.36+M0,Lt))}if(B(Ht-.32,Y*(O0+Jt-.025),d0+.86,.03),S0)at(s.terra,Ht-.307,Ht+.307,-.82,-.203,d0,d0+.004);else{at(s.painted,Ht-.37,Ht+.37,-.82,-.14,d0,d0+.004);const M0=(C0,$0)=>{const ft=Y*(O0+$0);H.horizontal(Pe(h,C0-.035,C0+.035,ft-.035,ft+.035),j0+d0+.006,!0,(Lt,Yt)=>{const[p0,m0]=z0(h,Lt,Yt);return[.5-Y*(p0-C0)/.07,.5+Y*(m0-ft)/.07]})};for(let C0=0;C0<10;C0++)M0(Ht+(C0-4.5)*.073,.18);for(const C0 of[-1,1])for(let $0=1;$0<=8;$0++)M0(Ht+C0*.3285,.18+$0*.073)}at(s.coir,Ht-.29,Ht+.29,-.81,-.22,d0+.004,d0+.019),at(s.painted,x0,x0+.022,-.46,-.38,1.16,1.25)}at(s.timberDark,yt-.1,Nt+.1,-.25,-.19,Mn,it+.08);for(const Ht of[yt-.1,Nt])at(s.timberDark,Ht,Ht+.1,-.19,-.135,Mn,it),at(s.timber,Ht+.016,Ht+.084,-.135,-.128,Mn,it);at(s.timberDark,yt-.1,Nt+.1,-.19,-.135,it,it+.08),at(s.timber,yt-.084,Nt+.084,-.135,-.128,it,it+.064);for(const Ht of[yt,st]){const x0=Ht+rt/2;at(s.timberDark,Ht+.004,x0-.004,-.19,-.16,Mn+.004,it);for(const[e0,Jt]of[[.12,.79],[.9,it-.1]]){const d0=(k0,K0)=>{const N0=Ht+.06+k0,o0=x0-.06-k0,S0=e0+k0,P0=Jt-k0,b0=(C0,$0)=>{const[ft,Lt]=ct(h,C0,Y*(O0+K0));return[ft,j0+$0,Lt]},M0=[b0(N0,S0),b0(o0,S0),b0(o0,P0),b0(N0,P0)];return Y===1?M0.reverse():M0};let _0=d0(0,.16);for(const[k0,K0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const N0=d0(k0,K0);for(let o0=0;o0<4;++o0){const S0=(o0+1)%4;(k0===.028||k0===.037?s.timber:s.timberDark).quad(_0[o0],_0[S0],N0[S0],N0[o0])}_0=N0}s.timber.quad(_0[0],_0[1],_0[2],_0[3],Ht,e0)}}for(const Ht of[-.042,.042])for(const x0 of[.24,.85,1.81]){const[e0,Jt]=ct(h,st+Ht,Y*(O0+.154));N.push(sn([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],e0,j0+x0-.03,Jt,10))}B(st+Y*(rt/2-.042),Y*(O0+.16),.85,.021),at(s.painted,Dt-.44,Dt+.44,-.3,0,0,.97),at(s.painted,Dt-.44,Dt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Pe(h,Dt-.44,Dt+.44,Y*O0,Y*(O0+.17)),j0+2.08,!1),at(s.terra,Dt-.46,Dt+.46,-.25,.065,.96,1),s.terra.horizontal(Pe(h,Dt-.46,Dt+.46,Y*O0,Y*(O0-.065)),j0+.96,!1),at(s.timberDark,Dt-.44,Dt+.44,-.25,-.17,1,2.08),ao(s,at,Dt-.44,Dt,1,2.08,-.16,s.timberDark),ao(s,at,Dt,Dt+.44,1,2.08,-.16,s.timberDark),at(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Ht of[5.575,5.876])at(s.painted,Ht,Ht+.029,0,.019,.17,.45);for(const Ht of[.17,.422])at(s.painted,5.604,5.876,0,.019,Ht,Ht+.028);for(let Ht=0;Ht<10;Ht++){const x0=.198+.0224*Ht;at(s.painted,5.604,5.876,.004,.014,x0,x0+.019)}}const lt=new B0(Xn($),t.ironGreen);lt.name="elena-door-grilles",lt.castShadow=lt.receiveShadow=!0,e.add(lt);const ht=new B0(Xn(N),t.brass);ht.name="elena-brass-knobs",e.add(ht);const At=ho.signs[0],[Ft,Bt]=ct(h,Math.min(At.along,v-At.width/2-.05),O0);x.push({x:Ft,z:Bt,y:j0+At.up,nx:-h.cx,nz:-h.cz,text:At.text.join(" "),w:At.width});const h0=ho.hatch;J0(s.painted,h,h0.along-h0.width/2,h0.along+h0.width/2,O0-.025,O0,h0.up-h0.height/2,h0.up+h0.height/2);const Mt=new W0;Dc(s,h,ho.lantern.along,Yn,Mt);const[f0,g0]=ct(h,ho.lantern.along,0),Ut=new B0(sn([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],f0,Yn-.386,g0,16),t.ceramicWhite);Ut.name="elena-unlit-globe",e.add(Ut);{const Y=ct(h,-.3,O0+.3),st=ct(h,-.3,-O0-.3),rt=st[0]-Y[0],it=st[1]-Y[1],zt=Math.hypot(rt,it),at=[rt/zt,it/zt];Ua(s,{p:Y,d:at,n:[at[1],-at[0]],len:zt,H:p})}{const Y=fo.gateway,st=Y.opening[1],rt=Y.thickness/2,it=new ds;it.moveTo(-st-.16,0),it.lineTo(-st,0),it.lineTo(-st,Y.archSpring),it.absellipse(0,Y.archSpring,st,Y.archCrown-Y.archSpring,Math.PI,0,!0,0),it.lineTo(st,0),it.lineTo(st+.16,0),it.lineTo(st+.16,Y.top-.13),it.quadraticCurveTo(0,Y.top+.13,-st-.16,Y.top-.13);const zt=new Cs(it,{depth:Y.thickness,bevelEnabled:!1,curveSegments:24});zt.rotateY(Math.atan2($e.ax,$e.az));const[at,yt]=ct($e,-rt,0);zt.translate(at,0,yt),m.push(zt);const Nt=new ds,Dt=Y.top-.13;Nt.moveTo(-.98,Dt-.02),Nt.quadraticCurveTo(0,Dt+.27,.98,Dt-.02),Nt.lineTo(.98,Dt+.065),Nt.quadraticCurveTo(0,Dt+.355,-.98,Dt+.065);const Ot=new Cs(Nt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Wt,Qt]=ct($e,-.21,0);Ot.rotateY(Math.atan2($e.ax,$e.az)).translate(Wt,0,Qt),m.push(Ot);for(const[o0,S0,P0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const b0=P0/2;J0(s.ironB,$e,o0-b0,o0+b0,S0-b0,S0+b0,0,.004),J0(s.rubber,$e,o0-b0+.011,o0+b0-.011,S0-b0+.011,S0+b0-.011,.004,.007),J0(s.ironB,$e,o0-.016,o0+.016,S0-.04,S0+.04,.007,.009)}for(const o0 of Y.points){const S0=z0($e,o0[0],o0[1])[1],P0=Math.sign(S0),b0=(m0,V0,ie,le,ae,R0,te)=>J0(m0,$e,V0,ie,Math.min(le*P0,ae*P0),Math.max(le*P0,ae*P0),R0,te);b0(s.stucco,-rt,rt,st+.15,Math.abs(S0),0,Y.height),b0(s.painted,-rt-.025,rt+.025,st+.14,Math.abs(S0),1.99,2.06);for(let m0=0;m0<=8;m0++){const V0=-.9+.091*m0,ie=m0===0||m0===8?.018:.009;b0(s.ironG,V0-ie,V0+ie,st-.044,st-.016,.045,1.99)}for(const m0 of[.045,.26,1.01,1.78,1.96])b0(s.ironG,-.92,-.15,st-.05,st,m0,m0+.032);for(const m0 of[.23,1.54])b0(s.ironB,-.22,-.1,st-.06,st+.04,m0,m0+.07);const M0=P0>0?1.36:1.15;b0(s.painted,.13,8.75,M0,M0+.18,0,P0>0?2.78:1.88),b0(s.painted,.13,8.75,M0-.025,M0+.205,1.87,1.94);const C0=P0>0?2.55:1.02,$0=P0>0?1.62:1.07;b0(s.timberDark,C0,C0+$0,M0-.03,M0,.62,2.02);for(let m0=0;m0<28;m0++)b0(s.timber,C0,C0+$0,M0-.045,M0-.03,.63+m0*.049,.67+m0*.049);b0(s.painted,C0-.065,C0+$0+.065,M0-.22,M0,.51,.6),b0(s.terra,C0-.08,C0+$0+.08,M0-.24,M0,.6,.635);for(let m0=0;m0<=12;m0++){const V0=C0+$0*m0/12;b0(s.ironG,V0-.011,V0+.011,M0-.212,M0-.19,.63,2.07)}for(const m0 of[.7,1.46,2.04]){b0(s.ironG,C0,C0+$0,M0-.22,M0-.18,m0,m0+.028);for(const V0 of[C0,C0+$0])b0(s.ironG,V0-.012,V0+.012,M0-.2,M0,m0,m0+.028)}for(const m0 of[1.3,2.2,4.7,5.6,6.5,7.4])b0(s.painted,m0-.4,m0+.4,.79,M0,0,.31),b0(s.coir,m0-.36,m0+.36,.84,M0-.05,.31,.32);const[ft,Lt]=ct($e,.16,P0*1.01),[Yt,p0]=ct($e,.16,P0*2.38);d.push({p:[ft,Lt],q:[Yt,p0],n:[-$e.ax,-$e.az],top:2.42,base:1.65})}const Ht=fr.walls.find(o0=>o0.id==="elena-north-corner-patio-wall");for(let o0=0;o0<2;o0++){const S0=Ht.points[o0],P0=Ht.points[o0+1],b0=Math.hypot(P0[0]-S0[0],P0[1]-S0[1]),M0=[(P0[0]-S0[0])/b0,(P0[1]-S0[1])/b0],C0=[M0[1],-M0[0]],$0={p:S0,d:M0,n:C0,H:Ht.height},ft=po($0);ft(s.stucco,o0===1?.012:-.12,b0,-Ht.thickness,0,0,Ht.height),ft(s.painted,-.14,b0+.14,-Ht.thickness-.03,.04,Ht.height,Ht.height+.065);const Lt=(Yt,p0=0)=>[S0[0]+Yt*M0[0]+p0*C0[0],S0[1]+Yt*M0[1]+p0*C0[1]];if(o0)Fu(s,$0,e,t,r,or.lamp.out+Ht.thickness/2);else{const{centre:Yt,y:p0,tileW:m0,words:V0,gap:ie}=or.sign,[le,ae]=Lt(Yt-.04);x.push({x:le,z:ae,y:p0,nx:C0[0],nz:C0[1],text:V0.join(" "),w:V0.join("").length*m0+2*ie});const R0=Ht.doors[0],te=Math.hypot(R0.at[0]-S0[0],R0.at[1]-S0[1]);for(let pe=0;pe<10;pe++){const Se=te+R0.width*(pe/10-.5);ft(s.timberDark,Se,Se+R0.width/10-.003,0,.046,0,R0.height)}ft(s.ironB,te-.07,te-.035,.04,.1,1.07,1.14)}for(const Yt of or.climbers.filter(p0=>p0.segment===o0))d.push({p:Lt(Yt.from),q:Lt(Yt.to),n:C0,top:Yt.base+Yt.height-.17,base:Yt.base,stemAt:o0===0?.36:void 0})}const x0=Le.doorWidth/2;J0(s.painted,u,-2.5/2,Le.wallWidth/2,-.09,.09,0,Le.wallHeight+Le.rise);const e0=s.painted.seed,Jt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const o0 of Le.steps){J0(s.painted,u,-o0.width/2,o0.width/2,o0.front,o0.back,0,o0.top-.02),J0(s.painted,u,-o0.width/2+.001,o0.width/2-.001,o0.front+.002,o0.back-.001,o0.top-.02,o0.top-.003);for(let S0=0;S0<6;S0++){const P0=o0.width*(S0/6-.5);J0(s.terra,u,P0,P0+o0.width/6-.004,o0.front,o0.back-.004,o0.top-.02,o0.top)}}s.painted.seed=e0,s.terra.seed=Jt;{const{height:o0,ring:S0}=Le.bed,[P0,b0]=Le.steps,[M0,C0]=z0(u,S0[0][0],S0[0][1]),[$0,ft]=z0(u,...ct(ne,0,.92)),Lt=b0.width/2,Yt=P0.width/2+.14,p0=-.18/2,m0=(R0,te)=>ct(u,R0,te),V0=[m0(Lt,p0),m0(Lt,b0.back),m0(Lt,P0.back),m0(Yt-.003,P0.back),m0(Yt-.003,ft-.003),m0($0,ft-.003),m0($0,p0)],ie=(R0,te,pe)=>s.painted.quad([te[0],pe,te[1]],[R0[0],pe,R0[1]],[R0[0],o0,R0[1]],[te[0],o0,te[1]]);ie(V0[1],V0[2],b0.top-.02);for(let R0=2;R0<V0.length-1;R0++)ie(V0[R0],V0[R0+1],R0===2?P0.top-.02:-.012);const le=o0-.06,ae=[m0(Yt+.035,C0+.105),m0(Yt+.035,P0.back+.035),m0(M0+.014,P0.back+.035),m0(M0+.014,p0-.11),m0($0-.06,p0-.11),m0($0-.06,C0+.105)];s.painted.horizontal(V0,o0,!0,void 0,[ae]);for(let R0=0;R0<ae.length;R0++)ie(ae[R0],ae[(R0+1)%ae.length],le);s.coir.horizontal(ae,le)}{const{ring:o0,height:S0}=Le.eastPlanter,[,,[P0],[,b0],[M0]]=o0.map(([R0,te])=>z0(u,R0,te)),[C0,$0,ft]=Le.steps,Lt=-$0.width/2,Yt=-.18/2,p0=(R0,te)=>ct(u,R0,te),m0=M0+.12,V0=[p0(Lt,Yt),p0(Lt,ft.front),p0(Lt,$0.back-.004),p0(Lt,C0.back),p0(-C0.width/2,C0.back),p0(P0,C0.back),p0(P0,b0+.03),p0(P0-.009,b0+.009),p0(P0-.03,b0),p0(m0,b0),p0(m0,-1.119),p0(M0-.018,-1.119),p0(M0-.018,Yt),p0(-2.5/2,Yt)],ie=(R0,te,pe)=>{for(let Se=0;Se<pe;Se++){const[We,Qe]=R0[Se],[ve,to]=R0[(Se+1)%R0.length],no=te[Se]??-.012;no>=S0||s.painted.quad([We,no,Qe],[ve,no,to],[ve,S0,to],[We,S0,Qe])}};ie(V0,[ft.top,$0.top-.02,$0.top,C0.top-.02],V0.length-1);const le=[p0(M0+.1,b0+.12),p0(P0,b0+.12),p0(P0,Yt-.09),p0(M0+.1,Yt-.09)];s.painted.horizontal(V0,S0,!0,void 0,[le]);const ae=S0-.065;ie(le,le.map(()=>ae),le.length),s.coir.horizontal(le,ae)}{const o0=Le.rise,S0=o0+Le.doorHeight,P0=x0-.054,b0=P0-.077,M0=s.timberDark,C0=M0.seed,$0=(R0,te,pe)=>{const[Se,We]=ct(u,R0,te);return[Se,pe,We]},ft=[[o0+.009,o0+.124],[o0+.67,o0+.819],[S0-.168,S0-.079]];J0(M0,u,-x0,x0,-.098,-.086,o0,S0);for(const[R0,te]of[[ft[0][1],ft[1][0]],[ft[1][1],ft[2][0]]]){const pe=te-R0,Se=j0+Mn+.1;M0.seed=-pe;for(let We=0;We<4;We++){const Qe=b0*(We*.5-1),ve=Qe+b0*.5,to=(ko,zo)=>[We%2?.106-ko:ko,Se+(We<2?zo:pe-zo)],no=(ko,zo,vn,Vo,rn,gn)=>M0.quadUV($0(ko,zo,R0),$0(ko,zo,te),$0(Vo,rn,te),$0(Vo,rn,R0),to(vn,0),to(vn,pe),to(gn,pe),to(gn,0));no(Qe,-.098,0,Qe+.005,-.108,.003),no(Qe+.005,-.108,.003,ve-.005,-.108,.103),no(ve-.005,-.108,.103,ve,-.098,.106)}}M0.seed=C0;for(const R0 of[-1,1]){const te=(pe,Se,We,Qe)=>J0(M0,u,R0>0?pe:-Se,R0>0?Se:-pe,We,-.097,o0,Qe);te(b0,P0,-.13,S0-.079),te(P0+.009,x0,-.125,S0-.046),te(P0+.017,P0+.032,-.142,S0-.061)}J0(M0,u,-x0,x0,-.125,-.097,S0-.046,S0),J0(M0,u,-P0-.032,P0+.032,-.142,-.097,S0-.061,S0-.046),M0.horizontal(Pe(u,-P0-.032,P0+.032,-.142,-.098),S0-.061,!1);for(const[R0,te]of ft){const pe=(Se,We,Qe,ve)=>M0.quadUV($0(-b0,We,Se),$0(-b0,ve,Qe),$0(b0,ve,Qe),$0(b0,We,Se),[Se,0],[Qe,0],[Qe,2*b0],[Se,2*b0]);pe(R0,-.098,R0,-.124),pe(R0,-.124,R0+.007,-.13),pe(R0+.007,-.13,te-.007,-.13),pe(te-.007,-.13,te,-.124),pe(te,-.124,te,-.098)}const Lt=-P0+.041,Yt=o0+.81;J0(s.ironB,u,Lt-.017,Lt+.017,-.141,-.128,Yt-.126,Yt+.058),J0(s.ironB,u,Lt-.009,Lt+.009,-.18,-.139,Yt-.009,Yt+.009),J0(s.ironB,u,Lt-.012,Lt+.079,-.184,-.17,Yt-.009,Yt+.009);const[p0,m0]=ct(u,Lt+.049,-.129),V0=new tt(-u.cx,0,-u.cz),ie=new Kn().setFromUnitVectors(new tt(0,1,0),V0),le=sn([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Fe.push(le.applyQuaternion(ie).translate(p0,Yt-.091,m0));for(const R0 of[-x0-Le.frame.width,x0])J0(s.painted,u,R0,R0+Le.frame.width,-.15,.1,0,2.36);J0(s.painted,u,-x0,x0,-.15,.1,S0,2.36),s.painted.horizontal(Pe(u,-x0,x0,-.15,-.125),S0,!1);const ae=(R0,te,pe,Se,We)=>{const Qe=to=>{const no=R0*(to/8-1),ko=.0275*(1+Math.cos(Math.PI*no/R0)),zo=(vn,Vo)=>{const[rn,gn]=ct(u,no,vn);return[rn,Vo+ko,gn]};return[zo(te-.06,Se),zo(-te,Se),zo(-te,pe),zo(te-.06,pe)]};let ve=Qe(0);s.painted.quad(ve[0],ve[1],ve[2],ve[3]);for(let to=1;to<=16;to++){const no=Qe(to);for(let ko=We?0:1;ko<4;ko++){const zo=(ko+1)%4;s.painted.quad(ve[ko],no[ko],no[zo],ve[zo])}ve=no}s.painted.quad(ve[3],ve[2],ve[1],ve[0])};ae(Le.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ae(Le.frame.copingHalfWidth,.205,2.34,2.395,!0)}const d0=fr.walls.find(o0=>o0.id==="cervantes-north-garden-wall-west"),[_0,k0]=d0.points,K0=Z0(k0,[_0[0]-k0[0],_0[1]-k0[1]]),N0=Math.hypot(_0[0]-k0[0],_0[1]-k0[1]);J0(s.painted,K0,0,N0,-.11,.11,0,d0.height+ce),J0(s.painted,K0,0,N0,-.14,.14,d0.height+ce,d0.height+ce+.065);for(const o0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])d.push({p:ct(K0,o0,-.13),q:ct(K0,o0+2.12,-.13),n:[-K0.cx,-K0.cz],top:2.75,base:1.25});for(const o0 of[-.535,-.175])J0(s.ironB,ne,-1.015,-.665,o0-.175,o0+.175,0,.004),J0(o,ne,-1.004,-.676,o0-.164,o0+.164,.004,.006);_o.forEach((o0,S0)=>{const P0=ce*(S0+1)/_o.length,[b0,M0,C0,$0]=Pe(ne,o0,_o[S0+1]??xo,.02,.78),ft=(Lt,Yt,p0=0)=>s.painted.quad([Lt[0],p0,Lt[1]],[Yt[0],p0,Yt[1]],[Yt[0],P0,Yt[1]],[Lt[0],P0,Lt[1]],0,p0);ft(M0,b0),ft($0,C0),ft(b0,$0,ce*S0/_o.length),S0===_o.length-1&&ft(C0,M0),J0(o,ne,o0-.016,o0+.095,.01,.78,P0-.043,P0+.004)})}hu(s,t,e,x,d);const Tt=Ue,w0=6.05;J0(s.stucco,Tt,on,Lo,-xe-.3,-xe,0,w0),J0(s.stucco,Tt,on,Lo,xe,xe+.3,0,w0),J0(s.painted,Tt,on,Lo,-xe,xe,hn,hn+.25),J0(s.stucco,Tt,on,Lo,-xe-.3,xe+.3,w0-.2,w0),s.soffit.horizontal(Pe(Tt,on,Lo,-xe,xe),hn,!1),m.push(qs(Tt,on-.3,xe+.3,0,w0,xe-.1,ce+1.48,.3)),m.push(qs(Tt,Lo-.3,xe+.3,0,w0,1.1,ce+1.73,.3));{const[Y,st]=ct(Tt,3.4,0);Dc(s,Tt,3.4,hn),a.push({x:Y,y:hn-.39,z:st}),r.push({x:Y,y:hn-.39,z:st,hanging:!0});const rt=ct(Tt,on-.3,-xe-.3),it=ct(Tt,on-.3,xe+.3),zt=it[0]-rt[0],at=it[1]-rt[1],yt=Math.hypot(zt,at),Nt=[zt/yt,at/yt];Ua(s,{p:rt,d:Nt,n:[-Tt.ax,-Tt.az],len:yt,H:w0});const Dt=ct(Tt,1.68,xe-.01);x.push({x:Dt[0],y:ce+1.74,z:Dt[1],nx:-Tt.cx,nz:-Tt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Ot of[-1,1]){const Wt=(Qt,Ht,x0,e0,Jt,d0,_0)=>J0(Qt,Tt,Ht,x0,Ot*xe-Math.max(Ot*e0,Ot*Jt),Ot*xe-Math.min(Ot*e0,Ot*Jt),ce+d0,ce+_0);Wt(s.painted,on,7.1,0,.045,0,.14),Wt(s.timberDark,2.24,3.96,0,.084,0,2.3),Wt(s.painted,2.18,4.02,0,.26,0,.095),Wt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Qt of[2.33,3.11]){Wt(s.timber,Qt,Qt+.76,.084,.11,.11,2.22);for(const[Ht,x0]of[[.2,.86],[.97,2.13]])Wt(s.timberDark,Qt+.08,Qt+.68,.11,.132,Ht,x0),Wt(s.timber,Qt+.11,Qt+.65,.132,.145,Ht+.035,x0-.035)}for(const Qt of[3.02,3.16])Wt(s.ironB,Qt,Qt+.034,.11,.19,.92,.98);Wt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Qt=0;Qt<18;Qt++)Wt(s.timber,5.16,5.88,.035,.056,1.04+.055*Qt,1.08+.055*Qt);Wt(s.terra,5.08,5.96,0,.13,.96,1)}}{const Y=nn.find(Qt=>Qt.id==="miguel-inner"),st=Y.pts[Y.pts.length-2],rt=Y.pts[Y.pts.length-1],it=Z0(st,[rt[0]-st[0],rt[1]-st[1]]),zt=Math.hypot(rt[0]-st[0],rt[1]-st[1]);m.push(qs(it,zt-.6,2.6,0,3.6,.85,ce+2,.35));for(const Qt of[-1,1]){const Ht=(Jt,d0,_0,k0,K0,N0,o0)=>J0(Jt,Te,d0,_0,Qt>0?k0:-K0,Qt>0?K0:-k0,ce+N0,ce+o0);Ht(s.painted,-.36,Co-.94,1.27,1.55,0,3.4),Ht(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Jt of[1.14,1.85]){for(const[d0,_0]of[[.12,.84],[.95,2.15]])Ht(s.timber,Jt,Jt+.65,1.18,1.2,d0,_0);Ht(s.ironB,Jt+.53,Jt+.58,1.13,1.19,.89,.95)}Ht(s.painted,1.03,2.63,1.03,1.265,0,.08);const x0=ct(Te,Co-1,Qt*.54),e0=ct(Te,Co-1,Qt*1.7);d.push({p:x0,q:e0,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}s.soffit.horizontal(Pe(Te,-.35,Co,-1.27,1.27),hn,!1),J0(s.painted,Te,-.35,Co,-1.4,1.4,hn,hn+.24);for(const Qt of[2.55,7.35])Dc(s,Te,Qt,hn);for(const Qt of[-1,1]){const Ht=1.27*Qt,x0=Math.min(Ht,Ht-Qt*.05),e0=Math.max(Ht,Ht-Qt*.05);J0(s.timberDark,Te,6.35,7.26,x0,e0,ce,ce+2.14);for(let Jt=0;Jt<3;Jt++)J0(s.timber,Te,6.43,7.18,x0-.02,e0+.02,ce+.16+Jt*.63,ce+.71+Jt*.63)}m.push(qs(Te,Co-1.18,1.55,0,4,1.05,ce+1.68,.24));const at=ct(it,zt-.6,2.6),yt=ct(it,zt-.6,-2.6),Nt=yt[0]-at[0],Dt=yt[1]-at[1],Ot=Math.hypot(Nt,Dt),Wt=[Nt/Ot,Dt/Ot];Ua(s,{p:at,d:Wt,n:[Wt[1],-Wt[0]],len:Ot,H:3.6})}const a0=(Y,st)=>{const[rt,it]=z0(ne,Y,st);return rt>-.95&&rt<4.3&&it<0},Kt=(Y,st)=>E2(c,Y,st),n0=(Y,st)=>jo(Io[1],Y,st,.35)||jo(Io[2],Y,st,.35)||jo(Io[3],Y,st,.35)||jo(Io[0],Y,st,.1);for(const Y of nn){let st=0;for(let rt=0;rt+1<Y.pts.length;rt++){const it=Y.pts[rt],zt=Y.pts[rt+1],at=Math.hypot(zt[0]-it[0],zt[1]-it[1]),yt=[(zt[0]-it[0])/at,(zt[1]-it[1])/at];for(const Nt of[-1,1]){const Dt=[-yt[1]*Nt,yt[0]*Nt],Ot=.3;let Wt=null,Qt=null;const Ht=e0=>{if(Wt===null)return;const Jt=Wt,d0=e0,_0=it[0]+yt[0]*((Jt+d0)/2)+Dt[0]*(Y.hw+.06),k0=it[1]+yt[1]*((Jt+d0)/2)+Dt[1]*(Y.hw+.06),K0=_i(_0,k0);if(Y.id==="cervantes"&&Nt>0&&(rt===2||rt===1&&Jt>at-1.3)){Wt=null;return}if(Y.id==="cervantes"&&rt===1&&Nt<0&&Math.abs(d0-12.6)<.01&&Jt<11.28){const N0=(Yt,p0,m0)=>[it[0]+yt[0]*Yt+Dt[0]*p0,m0,it[1]+yt[1]*Yt+Dt[1]*p0],o0=[[Jt,.75,.87,K0+.2],[11.28,.75,.87,K0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Yt,p0,m0,V0])=>[N0(Yt,p0,0),N0(Yt,m0,0),N0(Yt,p0,V0),N0(Yt,m0,V0)]),[S0,P0,b0,M0]=o0[0];s.painted.quad(P0,S0,b0,M0);for(let Yt=1;Yt<o0.length;Yt++){const[p0,m0,V0,ie]=o0[Yt-1],[le,ae,R0,te]=o0[Yt];s.painted.quad(p0,le,R0,V0),s.painted.quad(ae,m0,ie,te),s.painted.quad(ie,V0,R0,te)}const[C0,$0,ft,Lt]=o0[o0.length-1];s.painted.quad(C0,$0,Lt,ft),Wt=null;return}if(Y.id==="cervantes"&&rt===2){const N0=(S0,P0,b0)=>[it[0]+yt[0]*S0+Dt[0]*P0,b0,it[1]+yt[1]*S0+Dt[1]*P0],o0=[Jt,...Jt<xo&&d0>xo?[xo]:[],d0];for(let S0=1;S0<o0.length;S0++){const P0=o0[S0-1],b0=o0[S0],M0=.18+ce*Math.min(1,P0/xo),C0=.18+ce*Math.min(1,b0/xo),$0=Nt>0?.75:.87,ft=1.62-$0;s.painted.quad(N0(P0,$0,M0),N0(P0,ft,M0),N0(b0,ft,C0),N0(b0,$0,C0)),s.painted.quad(N0(P0,$0,0),N0(P0,$0,M0),N0(b0,$0,C0),N0(b0,$0,0)),s.painted.quad(N0(b0,ft,0),N0(b0,ft,C0),N0(P0,ft,M0),N0(P0,ft,0))}Wt=null;return}s.painted.obox(_0,k0,yt[0],yt[1],d0-Jt,.12,0,K0+.2),Wt=null},x0=e0=>{if(Qt===null)return;const Jt=Qt,d0=e0;if(d0-Jt>.5){const _0=Y.front+.13,k0=it[0]+yt[0]*((Jt+d0)/2)+Dt[0]*_0,K0=it[1]+yt[1]*((Jt+d0)/2)+Dt[1]*_0,N0=rt===2&&Nt<0&&Math.abs(Jt-4.2)<.01&&d0===at,o0=Y.id==="cervantes"&&(N0||Vc(k0,K0))?Bo([s.stucco.idx,s.painted.idx]):void 0,S0=1.85;s.stucco.obox(k0,K0,yt[0],yt[1],d0-Jt,.26,-.02,S0),s.painted.obox(k0,K0,yt[0],yt[1],d0-Jt+.02,.32,S0,S0+.06),s.painted.obox(k0,K0,yt[0],yt[1],d0-Jt,.2,S0+.06,S0+.12),o0==null||o0();const P0=[it[0]+yt[0]*Jt+Dt[0]*Y.front,it[1]+yt[1]*Jt+Dt[1]*Y.front],b0=[it[0]+yt[0]*d0+Dt[0]*Y.front,it[1]+yt[1]*d0+Dt[1]*Y.front];d.push({p:P0,q:b0,n:[-Dt[0],-Dt[1]],top:S0+.1})}Qt=null};for(let e0=0;e0<at;e0+=Ot){const Jt=e0+Ot/2,d0=it[0]+yt[0]*Jt+Dt[0]*(Y.hw+.06),_0=it[1]+yt[1]*Jt+Dt[1]*(Y.hw+.06);let k0=!Kt(d0,_0)&&!n0(d0,_0);for(const V0 of nn)V0!==Y&&ys(V0,d0,_0).d<V0.hw+.1&&(k0=!1);for(const V0 of Io)jo(V0,d0,_0,.05)&&(k0=!1);d0>se.x0&&d0<se.x1&&_0>se.z0&&_0<se.z1&&(k0=!1);const K0=Y.id==="pool-link"||Y.id==="elena-north"&&Jt<vl+8.8,N0=Y.id==="cervantes"&&Nt>0&&Math.abs(z0(u,d0,_0)[0])<.72,o0=Y===wl||Y===kr&&(st+Jt>27.4||st+Jt<(Nt>0?18.6:10)),S0=Y.id==="cervantes"&&Nt<0&&a0(d0,_0);(N0||K0||o0||S0)&&(k0=!1);const P0=Y.id==="cervantes"&&Vc(d0,_0);k0&&!P0&&Wt===null&&(Wt=e0),(!k0||P0)&&Ht(e0);const b0=it[0]+yt[0]*Jt+Dt[0]*(Y.front+.15),M0=it[1]+yt[1]*Jt+Dt[1]*(Y.front+.15);let C0=!Kt(b0,M0)&&!n0(b0,M0)&&!ni(b0,M0,.3);for(const V0 of nn)V0!==Y&&ys(V0,b0,M0).d<V0.front+.05&&(C0=!1);Math.hypot(b0+145.08,M0-52.69)<3.3&&(C0=!1),(o0||S0||K0||Y.id==="elena-north"&&Nt>0&&Jt>33||Y.id==="cervantes"&&Nt>0&&st+Jt>12.5)&&(C0=!1),C0&&Qt===null&&(Qt=e0),C0||x0(e0);const $0=(Y.hw+.15+Y.front)/2,ft=it[0]+yt[0]*Jt+Dt[0]*$0,Lt=it[1]+yt[1]*Jt+Dt[1]*$0,[Yt,p0]=z0(ne,ft,Lt);!(Yt>-.8&&Yt<4.2&&p0<-.7&&p0>-3)&&k0&&!Kt(ft,Lt)&&!ni(ft,Lt,.1)&&Math.round(Jt/Ot)%2===0&&l.push({x:ft,z:Lt,nx:Dt[0],nz:Dt[1],width:Y.front-Y.hw-.2,lane:Y.id,s:st+Jt})}Ht(at),x0(at)}st+=at}}{const[Y,st]=xs.outline,rt=yt=>Y[0]+(yt-Y[1])*(st[0]-Y[0])/(st[1]-Y[1]),it=se.z1,zt=it+.2,at=[[se.x0,it],[se.x0,zt],[rt(zt),zt],[rt(it),it]];s.painted.horizontal(at,.5),at.forEach(([yt,Nt],Dt)=>{const[Ot,Wt]=at[(Dt+1)%at.length];s.painted.quad([yt,0,Nt],[Ot,0,Wt],[Ot,.5,Wt],[yt,.5,Nt])})}du(s),Id(s),Ad(e,t);const Zt=(Y,st,rt=!0,it="")=>{if(!Y.vertexCount)return;const zt=new B0(Y.build(),st);zt.castShadow=rt,zt.receiveShadow=!0,zt.name=it,e.add(zt)};Zt(U,T0({key:"elena-sill",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = uCoverA[0].zw;
  vec2 p = wp.xz-uCoverA[0].xy;
  float wear = vnoise(wp*88.)*.23 + fbm3(wp*vec3(15.,36.,15.));
  float bay = 1.-smoothstep(.12,.49,abs(dot(p,axis)-.255));
  float north = step(0.,dot(p,vec2(-axis.y,axis.x)));
  float chips = smoothstep(.75,.81,wear)*(.1+.9*north*bay);
  s.albedo = mix(vec3(.94,.92,.88)*(.93+.12*wear),vec3(.38,.28,.21),chips);
  s.rough = .76;
  s.height = wear*.001-chips*.002;
  return s;
}`}),!0,"elena-whitewash"),Zt(Mt,T0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),4.);
  vec3 ray = reflect(-eye,wn);
  vec2 axis = uCoverA[0].zw;
  vec2 lateral = vec2(-axis.y,axis.x);
  vec2 local = wp.xz-uCoverA[0].xy;
  float along = dot(ray.xz,axis);
  float up = max(.001,ray.y);

  // Intersect the reflected ray with the circular iron hood. The same
  // physical radius and height are used in pendant(). Blur the edge
  // slightly for the rough, weathered glass.
  vec2 centre = axis*(${ho.lantern.along}-uCoverB[0].x);
  vec2 hoodHit = local-centre + ray.xz*((.245-uv.y)/up);
  float hood = 1.-smoothstep(.118,.149,length(hoodHit));

  // Compare the apparent portal width and ceiling height along this
  // direction. Provisional colours approximate limewash and garden sky.
  float run = uCoverB[0].x-sign(along)*dot(local,axis);
  float depth = run/max(.001,abs(along));
  float side = abs(dot(local+ray.xz*depth,lateral));
  float over = wp.y+ray.y*depth-uCoverB[0].z;
  float opening = (1.-smoothstep(-.45,.28,over))
    *(1.-smoothstep(.65,1.12,side/uCoverB[0].y));
  vec3 sky = mix(vec3(.67,.83,.86),vec3(1.,.79,.48),uSkyWarm);
  vec3 plaster = mix(vec3(.70,.60,.44),vec3(.97,.91,.72),abs(along));
  vec3 reflected = mix(plaster,sky,opening);

  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.002,.009,min(rim.x,rim.y));
  float dust = .58*fbm3(wp*52.)+.42*vnoise(wp*247.);
  s.albedo = mix(reflected,vec3(.065,.071,.073),.87*hood)*(.64+.64*dust);
  s.alpha = min(.90,.21+.30*dust+.30*grazing+.20*hood+.10*seal);
  s.rough = .12+.24*dust;
  s.clear = .72+.23*seal;
  s.ccRough = .07+.11*dust;
  return s;
}`}),!1,"elena-pendant-glass"),Zt(n,Pl(),!0,"eva-whitewash"),Au(s),Ku(s),Zt(xd(s),bd(),!0,"north-pool-north-patios"),Zt(Wc(s,!0),T0({key:"np-awning-blue-stripes",params:{side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.087;
  float span = max(.001, fwidth(t));
  vec2 edge = t + vec2(-.5,.5)*span;
  vec2 woven = .16*floor(edge) + min(fract(edge),vec2(.16));
  float stripe = mix((woven.y-woven.x)/span,.16,smoothstep(.55,1.,span));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Zt(Wc(s),T0({key:"np-awning-grey",params:{side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Zt(Wc(s,!1,!0),T0({key:"np-awning-white",params:{side:uo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Zt(s.stucco,t.stucco,!0,"stucco"),Zt(s.painted,t.painted,!0,"painted"),Zt(s.glass,t.glass,!1,"glass"),Zt(s.timber,t.timber,!0,"timber"),Zt(s.timberDark,t.timberDark,!0,"timberDark"),Zt(s.ironG,t.ironGreen,!0,"ironG"),Zt(s.ironB,t.ironBlack,!0,"ironB"),Zt(s.terra,t.terracotta,!0,"terra"),Zt(s.eaveClay,t.pot,!0,"eave-course"),Zt(s.roof,t.roof,!0,"roof"),Zt(s.soffit,t.painted,!1,"soffit"),Zt(s.lantern,t.lanternPane,!1,"lantern"),Zt(s.pane,t.lanternPane,!1,"lantern-panes");{const Y=new _a(.032,12,8);for(const st of a){const rt=new B0(Y,t.bulb);rt.position.set(st.x,st.y,st.z),rt.scale.set(1,1.35,1),e.add(rt)}}if(Fe.length){const Y=new B0(Xn(Fe),t.ironBlack);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="lantern-iron",e.add(Y)}if(ga.length){const Y=new B0(Xn(ga),t.terracotta);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="tile-mouths",e.add(Y)}Zt(o,t.junctionStone,!0,"elena-inserts"),Zt(H,Eu(),!1,"elena-lion-border"),Zt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Zt(s.awning,t.awning,!0,"awnings"),Zt(s.shutterG,t.timberGreen,!0,"shutters-green"),Zt(s.coir,t.coir,!1,"doormats"),Zt(s.hose,t.hose,!0,"hose"),Zt(s.rubber,t.rubber,!1,"rubber");for(const[Y,st]of m.entries()){const rt=new B0(st,Y<2?t.painted:t.stucco);rt.castShadow=!0,rt.receiveShadow=!0,e.add(rt)}return{group:e,masses:c,lanterns:r,climbers:d,beds:l,signs:x,bulbs:a}}function op(){return{stucco:i2(),stuccoWarm:i2(new G0(1,.97,.92),"stuccoWarm"),painted:U3(),glass:X3(),timber:V1(new G0(.3,.15,.07),"timber"),timberDark:V1(new G0(.16,.085,.045),"timberDark"),timberBench:V1(new G0(.11,.07,.045),"timberBench"),ironGreen:Jc(new G0(.035,.085,.055),"ironGreen"),ironBlack:Jc(new G0(.018,.018,.02),"ironBlack"),terracotta:O3(),rubber:H3(),roof:Y3(),leaves:vc("leaves",.72),bracts:vc("bracts",.6),fronds:vc("fronds",.5),bark:Sr(),palmBark:Sr(new G0(.24,.19,.13),"palmbark"),pot:K3(),ceramicBlue:Pr(null,new G0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Pr(null,new G0(.8,.8,.76),"ceramicWhite"),coping:J3(),steel:ed(),poolTile:nd(),awning:Z3(),lantern:l2(7),lanternPane:sd(),bulb:l2(55),foliageCore:td(),brass:Q3(),lawnLime:T0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:T0({key:"elena-aggregate",surface:kl+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ne.ox},${ne.oz});
  vec2 axis = vec2(${ne.ax},${ne.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${_o[0]} : (course < 2.5 ? ${_o[1]} : ${_o[2]});
  float depth = dot(offset,axis)-station;
  float top = .2*course+.004-wp.y;
  if (course >= 1. && course <= 3. && top > -.001 && top < .048
      && across > .009 && across < .781 && depth > -.017 && depth < .096) {
    // Only the upward face exposes the aggregate. The vertical lip
    // carries the same cream render as the riser directly below it.
    if (abs(wn.y) < .1) return risePlaster(across,.204-top,course,footprint);
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float gravel = (vnoise(wp*79.)-.5)*(1.-smoothstep(.005,.016,footprint));
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.46,.38)*(.87+.26*mottling+.61*gravel+.54*chip+.44*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip+.00054*gravel;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  // IMG_2328/2539/2540. Filter only the two pebbled lid tops.
  // The fine grains average .499 and .622 after the stone threshold.
  // Retain a little larger-scale variation as the fine chips disappear.
  float lidTone = 1.;
  float bay = min(abs(across+.535),abs(across+.175));
  if (wn.y>.99 && abs(wp.y-.006)<.0001 && abs(dot(offset,axis)+.84)<.1641 && bay<.1641) {
    // IMG_2328. Save the broad binder variation for distant views.
    // At arm's length the aggregate itself carries the contrast.
    float distant = mix(.06,1.,smoothstep(.018,.036,footprint));
    float patchiness = (vnoise(wp*16.)-.5)*(1.-smoothstep(.026,.090,footprint))*distant;
    // Staining inside the iron. Spread the same falloff over a wider
    // strip at grazing angles, preserving its integrated darkness.
    float inset = .164-max(bay,abs(dot(offset,axis)+.84));
    float width = .016+.20*footprint;
    float stain = (1.-smoothstep(0.,width,inset))*.011/width;
    lidTone = (.78+.67*patchiness)*(1.-stain);
    grit = mix(grit,.499,smoothstep(.001,.005,footprint));
    // Provisional 6, 13 and 23 mm grain clusters, fixed in world space.
    // Overlap the fades to avoid a flat band between successive scales.
    float fineFade = smoothstep(.004,.011,footprint);
    float chipFade = smoothstep(.012,.024,footprint);
    float fine = smoothstep(.20,.66,vnoise(wp*166.))-.622;
    float chips = smoothstep(.20,.66,vnoise(wp*76.))-.622;
    float pebbles = (smoothstep(.20,.66,vnoise(wp*43.))-.622)*(1.-smoothstep(.011,.041,footprint));
    float filtered = .622+.86*(1.-fineFade*fineFade)*fine
      +fineFade*(1.-chipFade*chipFade)*chips+chipFade*pebbles;
    stone = mix(stone,clamp(filtered,0.,1.),smoothstep(.0015,.005,footprint));
  }
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit)*lidTone;
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:T0({key:"elena-turf",uniforms:{uPoolPlan:{value:ml()}},surface:`
${pl}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // The red mask stops short of the wall to support the bullnose at
  // grade. Below it that 27.5 mm overlap leaves grass inside the basin.
  // Cut the hidden turf back under the North rim only.
  if (abs(wp.y + 0.12) < 0.001) {
    bool middle = wp.z > 82.;
    vec3 plan = readPool(wp.xz, middle);
    if (plan.r > .5 || (!middle && plan.b > .33)) discard;
  }
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  // IMG_2505 and 2714. The middle pool's lawns are watered: green, with only faint dry patches.
  if (wp.x > -142. && wp.x < -106. && wp.z > 70. && wp.z < 109. && wp.y < .05) dry *= .25;
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  // IMG_2342, 2511 and 2286. Lawn 1 is the near side of the door
  // path. Measure from junction-pollarded-1 along and across its turf.
  vec2 root = wp.xz-vec2(-154.30,59.95);
  vec2 p = vec2(dot(root,vec2(.47,.883)),dot(root,vec2(.883,-.47)));
  if (abs(wp.y-.098)<.001 && p.x>-.5 && p.x<9.9 && p.y> -3.6 && p.y<1.6) {
    // Keep fine turf relief between the sparse tufts. Warm only the
    // existing dry patches and darken the soil at the standard's foot.
    s.albedo *= 1.+vec3(.072,-.024,.055)*dry;
    // IMG_2342. Close to the channel, breaks of straw and bare earth
    // interrupt the green. Filter the cut ends at walking distance.
    float patchWeight = 1.-smoothstep(1.35,2.95,length(root));
    if (patchWeight>0.) {
      float clump = vnoise2(p*9.3+.34);
      float straw = (vnoise2(p*vec2(41.,69.))-.5)*(1.-smoothstep(.009,.035,pixel));
      float broken = smoothstep(.29,.72,.34*dry+.54*clump+.42*straw);
      vec3 stubble = mix(vec3(.10,.081,.045),vec3(.34,.218,.104),clump);
      vec3 cut = mix(s.albedo,stubble,.19+.57*broken);
      s.albedo = mix(s.albedo,cut*(1.+.85*straw),patchWeight);
      s.height += .0021*straw*patchWeight;
    }
    float contact = 1.-smoothstep(.084,.235,length(root)+.035*(dry-.5));
    s.albedo = mix(s.albedo,vec3(.060,.043,.026),.72*contact);
  }
  return s;
}`}),cushion:ra(new G0(.72,.68,.6),"cushion"),lounger:ra(new G0(.75,.74,.72),"loungerframe"),lifeRing:ra(new G0(.75,.12,.06),"lifering"),lifeRingWhite:ra(new G0(.8,.8,.78),"liferingw"),soil:ra(new G0(.12,.08,.05),"soil"),timberGreen:V1(new G0(.035,.11,.06),"timberGreen"),coir:ad(),hose:ra(new G0(.03,.22,.06),"hose"),soilMound:rd()}}const ii=.104,v1=.287,Xl=.066;function np(t,o,e){const{water:n,id:s}=o,a=new W0,r=new W0,d=new W0;d.horizontal(n,E3);const l=n.map(([x,w],i)=>{const[c,f]=n[(i+n.length-1)%n.length],[h,p]=n[(i+1)%n.length],g=Math.hypot(p-f,h-c);return(b,v)=>[x+(p-f)*b/g,v,w-(h-c)*b/g]});let u=0;for(let x=0;x<n.length;x++){const w=(x+1)%n.length,i=l[x],c=l[w],f=u+Math.hypot(n[x][0]-n[w][0],n[x][1]-n[w][1]);r.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[u,-.4],[f,-.4],[f,0],[u,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<h.length;p++){const g=h[p-1],b=h[p];a.quadUV(i(...g),c(...g),c(...b),i(...b),[u,0],[f,0],[f,.03],[u,.03])}u=f}for(const[x,w,i]of[[r,e.poolTile,"mosaic"],[a,e.coping,"coping"],[d,od(o),"water"]]){const c=new B0(x.build(),w);c.name=s+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function sp(){const t=T0({key:"north-pool-steel",uniforms:{uCourtSkyGain:Q0.uSkyGain,uCourtSun:Q0.uSunIntensity},surface:`
uniform float uCourtSkyGain;
uniform float uCourtSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.791,.823,.839);
  s.metal = .88;
  s.rough = .25+.06*vnoise(wp*40.);
  // Dark contact under the rolled edge and at the post seat.
  s.ao = .52+.48*smoothstep(.001,.012,abs(wp.y));
  return s;
}`}),o=t.onBeforeCompile;return t.onBeforeCompile=function(e,n){o.call(this,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
  {
    vec3 r = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float blur = .5*material.roughness;
    // Looking down from the pool edge, the cream apron gives way to
    // darker water toward the centre. Keep the transition broad.
    vec2 inward = normalize(vec2(-176.66,20.09)-vPWorld.xz);
    float basin = smoothstep(.06,.67,dot(inward,r.xz));
    vec3 deck = vec3(.62,.54,.43)*(.87+uSunColor*uCourtSun*max(0.,uSunDir.y)*RECIPROCAL_PI);
    vec3 ground = mix(deck,vec3(.18,.48,.56),basin);
    // Approximate 6 m eaves across a 13 m opening, with hedge below.
    float eave = (6.-vPWorld.y)/13.;
    float plaster = smoothstep(.11-blur,.11+blur,r.y);
    vec3 bank = mix(vec3(.08,.11,.065),vec3(1.65,1.56,1.40),plaster);
    vec3 court = mix(ground,bank,smoothstep(-.08-blur,-.08+blur,r.y));
    float sky = smoothstep(eave-blur,eave+blur,r.y);
    float dry = smoothstep(-.16,-.02,vPWorld.y);
    radiance = mix(radiance,mix(court,radiance*uCourtSkyGain,sky),dry*uBounce);
  }
#endif
#include <lights_fragment_end>`)},t}function ap(t,o,e=t.steel){const n=new ro;n.name="pool-gardens";const s=[];for(const h of o)np(n,h,t);const a=[],r=[],d=h=>h.id==="north"?r:a,l=(h,p,g=.022)=>{const b=new zs(p.map(y=>new tt(...y))),v=new Ss(b,p.length*7,g,10,!1);return h.push(v),v},u=(h,p,g)=>{if(h===r){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];h.push(new Wr(b.map(([v,y])=>new Me(v,y)),24).translate(p,0,g));return}h.push(new vo(.055,.07,.028,16).translate(p,.014,g))};function x(h,p,g,b){const[v,y]=b,z=g[0]-p[0],k=g[1]-p[1],m=Math.hypot(z,k);let M=[];for(const P of[-1,1]){const[A,E]=P<0?p:g,_=v+z*P/2,G=y+k*P/2;u(h,A,E);const T=l(h,[[A,0,E],[A,.59,E],[(A+_)/2,.79,(E+G)/2],[_,.56,G],[_,-.96,G]]);h===r&&P<0&&(M=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),s.push({x:A,z:E,r:.09})}const S=h===r?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const P of S){let A=v,E=y;if(h===r){const _=M.findIndex(W=>W.y<=P),G=M[_-1],T=M[_],D=G.clone().lerp(T,(P-G.y)/(T.y-G.y));A=D.x+z/2,E=D.z+k/2}h.push(new tn(m,.028,.1).rotateY(-Math.atan2(k,z)).translate(A,P,E))}}for(const h of o)for(const p of h.ladders??[])x(d(h),...p);for(const h of o){const{steps:p}=h;if(!p)continue;const{start:[g,b],forward:[v,y]}=p;for(const z of[-.35,.35]){const k=(M,S)=>[g+M*v-z*y,S,b+M*y+z*v],m=k(-.35,0);u(d(h),m[0],m[2]),l(d(h),[m,k(-.35,.68),k(-.21,.86),k(.12,.8),k(.95,.39),k(1.11,.21),k(1.11,-.74)]),s.push({x:m[0],z:m[2],r:.08})}}for(const[h,p]of o.flatMap(g=>g.showers??[]))u(a,h,p),l(a,[[h,0,p],[h,1.8,p],[h-.03,1.99,p],[h-.19,2.13,p],[h-.33,2.13,p],[h-.36,2.09,p]],.024),a.push(new vo(.031,.068,.046,20).translate(h-.36,2.07,p)),a.push(new vo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,p)),s.push({x:h,z:p,r:.07});const w=[],i=[];for(const[h,p]of o.flatMap(g=>g.covers??[]))w.push(new vo(.14,.14,.008,48).translate(h,.004,p)),i.push(new vo(.012,.012,.003,12).translate(h+.08,.009,p));for(const[h,p]of o.flatMap(g=>g.drains??[])){const g=new W0;g.box(h-.19,0,p-.19,h+.19,.006,p+.19),w.push(g.build()),i.push(new vo(.15,.15,.006,48).translate(h,.009,p));for(const b of[.054,.079,.104,.129])a.push(new us(b,.004,6,48).rotateX(Math.PI/2).translate(h,.013,p));for(let b=0;b<4;b++)a.push(new tn(.27,.005,.008).rotateY(b*Math.PI/4).translate(h,.014,p));a.push(new vo(.042,.042,.01,24).translate(h,.015,p))}for(const[h,p]of[[w,t.coping],[i,t.ironBlack]]){if(!h.length)continue;const g=new B0(Xn(h),p);g.receiveShadow=!0,n.add(g)}const c=[],f=[];for(const h of o)for(const[p,g]of h.rings??[]){const{centre:b}=h,v=d(h),y=Math.atan2(b[0]-p,b[1]-g);u(v,p,g),v.push(new vo(.025,.031,1.23,12).translate(p,.615,g));const z=k=>k.translate(0,0,ii).rotateY(y).translate(p,.92,g);v.push(new tn(.042,.04,.21).rotateY(y).translate(p+.08*Math.sin(y),1.135,g+.08*Math.cos(y))),c.push(z(new us(v1,.064,14,56)));for(let k=0;k<4;k++)f.push(z(new us(v1,Xl,14,6,.32).rotateZ(k*Math.PI/2-.16))),f.push(z(new us(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));s.push({x:p,z:g,r:.13})}for(const[h,p]of[[a,t.steel],[r,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!h.length)continue;const g=new B0(Xn(h),p);g.castShadow=g.receiveShadow=!0,n.add(g)}return{group:n,obstacles:s}}const rp=(bs.rings??[]).map(([t,o])=>{const e=Math.atan2(bs.centre[0]-t,bs.centre[1]-o),n=Math.sin(e),s=Math.cos(e);return{x:t+ii*n,z:o+ii*s,ax:s,az:-n}});function j2(t,o){const e=Xl+.2;for(const n of rp){const s=t-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=v1+e)continue;const r=Oe(s*n.ax+a*n.az,-v1,v1),d=s-r*n.ax,l=a-r*n.az,u=Math.hypot(d,l);if(u>=e)continue;if(u===0)return[t,o];const x=(e+1e-6)/u-1;return[t+d*x,o+l*x]}}function cp(t){const o=sp(),{group:e,obstacles:n}=ap(t,[bs,$r],o);ip({group:e,obstacles:n},t,o);const s=new W0;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const x of[-.55,.48])s.box(x,.14,.402,x+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const a=Math.cos(.42),r=Math.sin(.42);for(let x=0;x<9;x++){const w=.159+.038*x,i=h=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,g])=>[h,w+a*p-r*g,.4275+r*p+a*g]),c=i(-.481),f=i(.481);for(let h=0;h<4;h++){const p=(h+1)%4;s.quad(c[h],f[h],f[p],c[p])}}const d=T0({key:"north-pump",uniforms:{uApronSun:Q0.uSunIntensity},surface:`
uniform float uApronSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float px = length(fwidth(wp));
  float grain = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.011,px));
  float wash = fbm3(wp*8.);
  float toe = 1.-smoothstep(.015,.086,wp.y+.022*(wash-.5));
  s.albedo = mix(vec3(.85,.838,.81),vec3(.58,.53,.45),toe)
    * (.969+.059*wash+.055*grain);
  s.rough = .41+.13*wash+.08*grain+.14*toe;
  s.height = .00012*grain;
  s.ao = .57+.43*smoothstep(.0,.058,wp.y);
  return s;
}`}),l=d.onBeforeCompile;d.onBeforeCompile=function(x,w){l.call(this,x,w),x.fragmentShader=x.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const u=new B0(s.build(),d);return u.position.set(-171.28,0,19.6),u.rotation.y=X0.degToRad(40.1),u.castShadow=u.receiveShadow=!0,e.add(u),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function ip(t,o,e){const n=[],s=(f,h,p,g=0)=>new vo(f,f,p-h,16).translate(0,(h+p)/2,g);n.push(new vo(.075,.085,.018,16).translate(0,.009,0),s(.032,1.04,1.12),new vo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Ss(new zs([new tt(0,.36,.02),new tt(0,.36,.1),new tt(0,.35,.118),new tt(0,.31,.13)]),10,.012,10,!1));const a=new us(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),r=new Wr([new Me(.05,1.9),new Me(.058,1.9),new Me(.048,1.94),new Me(.026,1.98),new Me(.024,1.98)],20).translate(0,0,.38),d=Xn([s(.024,.015,2.02),a,s(.024,1.97,2.02,.38),r]),l=s(.052,1.895,1.901,.38);for(const f of He.showers.filter(h=>h.id.startsWith("np-shower-north-"))){const[h,p]=f.at,g=new ro,b=X0.degToRad(f.id==="np-shower-north-w"?-27:27),v=new B0(Xn([...n,d.clone().rotateY(b)]),e),y=new B0(l.clone().rotateY(b),o.ironBlack);for(const z of[v,y])z.castShadow=z.receiveShadow=!0,g.add(z);g.name=f.id,g.position.set(h,0,p),g.rotation.y=X0.degToRad(f.turn),t.group.add(g),t.obstacles.push({x:h,z:p,r:.085})}const u=He.hatches.find(f=>f.id==="np-east-deck-hatch"),[x,w]=u.size,i=T0({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${x},${w});
  vec2 edge = vec2(${x},${w})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  // The short end strip continues through both corners in IMG_3169.
  bool endStrip = edge.x < .076;
  float along = endStrip ? q.y : q.x;
  float across = endStrip ? edge.x : edge.y;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((across-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = endStrip ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,across));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = mix(vnoise2(q*140.),.5,smoothstep(.003,.012,px));
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  float chips = vnoise2(strata*vec2(39.,75.)+band*2.);
  float calcite = smoothstep(.58,.79,chips+.13*grit);
  stone = mix(stone,vec3(.90,.86,.79),.45*calcite*(1.-smoothstep(.009,.027,px)));
  stone = mix(vec3(.68,.56,.40)*(.85+.3*chips),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`}),c=new B0(new ur(x,w).rotateX(-Math.PI/2),i);c.name=u.id,c.rotation.y=X0.degToRad(u.turn),c.position.set(u.at[0],0,u.at[1]),c.receiveShadow=!0,t.group.add(c)}const lp=`
#include <packing>
uniform float uTime; uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform vec3 uBoxMin; uniform vec3 uBoxSize;
uniform float uPx; uniform float uBias;
attribute vec4 aSeed;
varying float vLit; varying float vFade;
void main(){
  // slow Brownian drift, wrapped inside the box
  vec3 p = aSeed.xyz;
  float t = uTime * (0.6 + 0.8 * aSeed.w);
  p += vec3(sin(t * 0.21 + aSeed.w * 30.0) * 0.12 + t * 0.012, sin(t * 0.17 + aSeed.x * 9.0) * 0.08 - t * 0.006, cos(t * 0.19 + aSeed.z * 7.0) * 0.12);
  p = uBoxMin + mod(p, vec3(1.0)) * uBoxSize;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec4 sc = uShadowMat * wp;
  vec3 s = sc.xyz / sc.w;
  float lit = 0.0;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  vLit = lit;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vFade = smoothstep(0.3, 1.2, d) * (1.0 - smoothstep(9.0, 16.0, d)) * (0.5 + 0.5 * sin(t * 2.0 + aSeed.w * 50.0));
  gl_PointSize = clamp(uPx * (0.007 + 0.008 * aSeed.w) / max(d, 0.1), 1.0, 5.0);
}`,hp=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function dp(t){const o=new ro;o.name="motes";const e=[];for(const s of t){const a=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)r[f*4]=Math.random(),r[f*4+1]=Math.random(),r[f*4+2]=Math.random(),r[f*4+3]=Math.random();const d=new To;d.setAttribute("position",new Ri(a,3)),d.setAttribute("aSeed",new Ri(r,4));const l=s.a1-s.a0,u=s.c1-s.c0,x=new mi({vertexShader:lp,fragmentShader:hp,uniforms:{uTime:Q0.uTime,uSunColor:Q0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Be},uBoxMin:{value:new tt(0,s.y0,0)},uBoxSize:{value:new tt(l,s.y1-s.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:qh,depthWrite:!1,transparent:!0}),w=new Dh(d,x);w.frustumCulled=!1;const[i,c]=ct(s.f,s.a0,s.c0);w.matrixAutoUpdate=!1,w.matrix.makeBasis(new tt(s.f.ax,0,s.f.az),new tt(0,1,0),new tt(s.f.cx,0,s.f.cz)),w.matrix.setPosition(i,0,c),w.renderOrder=20,o.add(w),e.push(x)}return{group:o,bind:(s,a)=>{const r=s.shadow.map;for(const d of e)d.uniforms.tShadow.value=r?r.texture:null,d.uniforms.uShadowMat.value.copy(s.shadow.matrix),d.uniforms.uPx.value=a,d.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,d.visible=!!r}}}async function fp(t,o,e){const n=new ro;n.name="world";const s=op(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const r=B3(hd(fd)),d=new B0(vf(Al),r);d.receiveShadow=!0,d.name="ground",n.add(d);{const q=new To,j=[[1,Oo,-O0,.12],[ho.level.rampLength,Oo,.12,O0],[Oo,Ee.a1,-Ee.hw,Ee.hw],[oo.a0,oo.a1+.3,-1.7,oo.hw]],R=[],C=[];for(const[N,$,U,H]of j){const B=R.length/3;for(const[lt,ht]of[[N,U],[$,U],[$,H],[N,H]]){const[At,Ft]=ct(D0,lt,ht);R.push(At,j0,Ft)}C.push(B,B+2,B+1,B,B+3,B+2)}if(q.setAttribute("position",new ze(R,3)),q.setAttribute("normal",new ze(R.map((N,$)=>$%3===1?1:0),3)),q.setAttribute("uv",new ze(new Array(R.length/3*2).fill(0),2)),q.setIndex(C),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<C.length;N+=3)[C[N+1],C[N+2]]=[C[N+2],C[N+1]];q.setIndex(C),q.computeVertexNormals()}const O=new B0(q,r);O.receiveShadow=!0,n.add(O)}await a();const l=new W0,u=(q,j,R,C,V,O,N=O)=>{const $=(U,H,B)=>{const[lt,ht]=ct(q,U,H);return[lt,B,ht]};l.quad($(j,C,O),$(j,V,O),$(R,V,N),$(R,C,N))},x=-1.075;u(ne,0,xo,x,.02,0,ce);const[w,i]=ct(ne,0,x),[c,f]=ct(ne,xo,x),h=[-ne.cx,0,-ne.cz];l.tri(l.vertex([w,0,i],h,0,0),l.vertex([c,ce,f],h,xo,ce),l.vertex([c,0,f],h,xo,0)),_o.forEach((q,j)=>u(ne,q,_o[j+1]??xo,.02,.78,ce*(j+1)/_o.length)),n.add(ru(s,r)),n.add(gf(s)),n.add(mf(s,r)),n.add(bf(s,e.foliageDensity)),n.add(qf(s)),n.add(Yf(s)),u(ne,xo,K2,-1.12,1.12,ce);const p=(q,j=!1)=>{const R=N=>z0(ne,...ct(Ue,N,q))[1],C=j?Lo:(-1.12-R(0))/(R(1)-R(0)),[V,O]=ct(Ue,C,q);return[V,ce+(j?.001:0),O]};l.quad(p(-xe),p(xe),p(xe,!0),p(-xe,!0)),u(Zo,0,fe.end,-.64,fe.across[0],0,.5),fe.risers.forEach((q,j)=>u(Zo,q+Ws,fe.risers[j+1]??fe.end,fe.across[0],fe.across[1],.5*(j+1)/fe.risers.length)),n.add(cu(s));const g=nn.find(q=>q.id==="miguel-inner");for(let q=1;q<g.pts.length;q++){const[j,R]=g.pts[q-1],[C,V]=g.pts[q],O=Z0([j,R],[C-j,V-R]);u(O,-.07,Math.hypot(C-j,V-R)+.07,-1.15,1.15,ce+5e-4*q)}const b=(q,j)=>{const[R,C]=ct(Te,-.35,q);if(j)return[R,ce+.002,C];const O=(-1.5-z0(Je,R,C)[1])/(Te.ax*Je.cx+Te.az*Je.cz);return[R+Te.ax*O,ce,C+Te.az*O]};l.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),gl.draw(l);const v=new B0(l.build(),r);v.receiveShadow=!0,v.name="cervantes-upper-lane",n.add(v),o(.2,"Raising the walls");const y=ep(s);y.signs.push(...k5),n.add(y.group),n.add(ou(s)),n.add(id(s,e.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=cp(s);n.add(z.group);const k=ku(s,y);n.add(k.group),await a();const m=[...z.obstacles,...k.obstacles],M=(q,j)=>{if(kd(q,j))return!1;const R=M3(q,j);if(R!==void 0)return R;const[C,V]=z0(D0,q,j);if(C>=Ee.a1-.34&&C<=oo.a1&&Math.abs(V)<oo.hw)return!1;const O=C>Oo-.55?1.15:O0;let N=C>=-1.38&&C<Ee.a1-.34&&Math.abs(V)<O-.22;if(Xc(C,V,.22)&&(N=!0),C>=0&&C<Ee.a1&&Math.abs(V)<O0&&!N)return!1;for(const Mt of nn){const f0=ys(Mt,q,j);f0.d<=Mt.hw-.05&&f0.s>=Mt.walk[0]&&f0.s<=Mt.walk[1]&&(N=!0)}if(!N)for(const Mt of Io)jo(Mt,q,j,-.22)&&(N=!0);!N&&q>se.x0+.25&&q<se.x1&&j>se.z0+.25&&j<se.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&j>85.8&&j<99.3&&(N=Mr(q,j)||q>-137.58+Math.max(0,j-89.43)*.45&&q<-121&&j>86.3&&j<98),Sf(q,j)&&(N=!0);const[$,U]=z0(G1,q,j);$>=-.56&&$<Ds-.22&&Math.abs(U)<.31&&(N=!0);const[H,B]=z0(Zo,q,j);if(H>=0&&H<fe.end&&(B<-.6||B>fe.across[1])&&Math.abs(B)<1.4||H>2.4&&H<3.7&&Math.abs(B)>.61&&Math.abs(B)<1.4||(N=p5(q,j)||u3(q,j)||Xi(q,j)||(x5(q,j)??N),t5(q,j)||!N&&!Jh(q,j))||q<-181&&j>9&&j<25.3&&(ye(q,j,f2)||Xo(q,j,f2)<.25)||j>89&&j<101&&q<-134&&q>-140&&(ye(q,j,ei)||Xo(q,j,ei)<.22))return!1;const[lt,ht]=z0(Te,q,j);if(lt>Co-1.39&&lt<Co-.78&&Math.abs(ht)>.8&&Math.abs(ht)<1.8||lt>-.78&&lt<.1&&Math.abs(ht)>.63&&Math.abs(ht)<1.9)return!1;const[At,Ft]=z0($e,q,j);if(At>-1&&At<.4&&Math.abs(Ft)>.51&&Math.abs(Ft)<3.9)return!1;const[Bt,h0]=z0(Ue,q,j);if(Math.abs(Bt-Lo+.15)<.36&&Math.abs(h0)>.9&&Math.abs(h0)<xe+.3||Bt>on-.48&&Bt<on+.15&&Math.abs(h0)>1.14&&Math.abs(h0)<1.94||A3(q,j,.38)||_3(q,j,.38)||j2(q,j))return!1;for(const Mt of m)if(Math.hypot(q-Mt.x,j-Mt.z)<Mt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=Iu(s,y,e.foliageDensity,(q,j,R)=>ni(q,j,R),k.balls);n.add(S.group);const P=ud(S.group,s,e.foliageDensity);for(const q of S.obstacles)m.push(q);await a();const A=[];for(const q of y.lanterns.filter(j=>j.hanging)){const j=new jh(16761993,1.3,6.5,2);j.position.set(q.x,q.y-.9,q.z),j.castShadow=!1,n.add(j),A.push(j)}const E=[];{const[q,j]=ct(D0,Oo/2,0);E.push([q,j,D0.ax,D0.az,Oo/2,O0,Yn,2.4]);const[R,C]=ct(Ue,(Lo+on)/2,0),[V,O]=ct(Te,Co/2,0);E.push([V,O,Te.ax,Te.az,Co/2,1.27,hn,1.5]),E.push([R,C,Ue.ax,Ue.az,(Lo-on)/2,xe,hn,2.2])}Da("covered passages",E.length,Q0.uCoverA.value.length),E.forEach((q,j)=>{Q0.uCoverA.value[j].set(q[0],q[1],q[2],q[3]),Q0.uCoverB.value[j].set(q[4],q[5],q[6],q[7])});const _=E.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Ee.a0,j=oo.a1,[R,C]=ct(D0,(q+j)/2,0);_.push({cx:R,cz:C,ax:D0.ax,az:D0.az,halfLen:(j-q)/2,halfWidth:Ee.hw+.2,height:3.6,density:.18})}Da("shaft air boxes",_.length,je.air);const G=(q,j)=>{for(const R of E){const C=q-R[0],V=j-R[1],O=C*R[2]+V*R[3],N=-C*R[3]+V*R[2];if(Math.abs(O)<R[4]&&Math.abs(N)<R[5]+.1)return Math.min(1,(R[4]-Math.abs(O))/2)}return 0},T=(q,j)=>{for(const V of Il.mats){const O=q-V.x,N=j-V.z,$=Math.cos(V.angle),U=Math.sin(V.angle);if(Math.abs($*O+U*N)<V.along&&Math.abs(-U*O+$*N)<V.across)return"pebble"}const[R,C]=z0(D0,q,j);if(Xc(R,C)&&Math.abs(C)>O0)return"tile";if(R>0&&R<1.65&&C>.12&&C<O0)return"rubber";for(const V of Io)if(jo(V,q,j)&&V.kind===2)return"glaze";if(Xi(q,j)&&ol(q,j)[0]>=.15)return"tile";if(Mr(q,j)||j>85&&q>-139)return"deck";for(const V of nn)if(ys(V,q,j).d<V.hw&&V.kind===2)return"glaze";return"tile"},D=dp([{f:D0,a0:.2,a1:Oo,c0:-O0+.05,c1:O0-.05,y0:j0+.1,y1:Yn-.1,n:1400},{f:D0,a0:Oo,a1:oo.a1,c0:-1.7,c1:oo.hw,y0:j0+.1,y1:3.3,n:1600}]);n.add(D.group),t.add(n),o(1,"Ready");const W=[...S.emitters,{x:Kc[0],z:Kc[1],kind:"pool"},{x:Zc[0],z:Zc[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:y,walkable:M,slide:j2,groundY:_i,surfaceAt:T,coverAt:G,airs:_,lights:A,emitters:W,motes:D}}const up=2.1,W2=3.8,pp=.75;class mp{constructor(o){v0(this,"x",0);v0(this,"z",0);v0(this,"yaw",0);v0(this,"pitch",0);v0(this,"eye",1.62);v0(this,"y",0);v0(this,"vx",0);v0(this,"vz",0);v0(this,"phase",0);v0(this,"crouchT",0);v0(this,"yawVel",0);v0(this,"dip",0);v0(this,"lastGround",0);v0(this,"onStep",null);v0(this,"speed",0);this.env=o}teleport(o,e,n,s,a){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,e,n){var k,m,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=e.crouch?pp:e.run?W2:up,r=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),u=Math.sin(this.yaw);let x=r*e.move.y+l*e.move.x,w=d*e.move.y+u*e.move.x;const i=Math.hypot(x,w);i>1&&(x/=i,w/=i);const c=x*a,f=w*a,h=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*h),this.vz+=(f-this.vz)*Math.min(1,o*h);const p=this.x,g=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<b;S++){const P=this.vx*o/b,A=this.vz*o/b,E=this.x+P,_=this.z+A;if(this.env.walkable(E,_)){this.x=E,this.z=_;continue}const G=(m=(k=this.env).slide)==null?void 0:m.call(k,E,_);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-p,this.z-g);this.speed=o>0?v/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=v*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/W2),d=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),u=Math.sin(n*1.6)*.004*a,x=Math.cos(this.yaw),w=Math.sin(this.yaw);o.position.set(this.x+x*l,this.y+s+d+u-this.dip*a,this.z+w*l),o.rotation.order="YXZ";const i=X0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,i)}}function R2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);let d=0,l=0,u=0;for(let x=0;x<n;x++){const w=Math.random()*2-1;e?(d=.99765*d+w*.099,l=.963*l+w*.2965,u=.57*u+w*1.0526,r[x]=(d+l+u+w*.1848)*.18):r[x]=w}}return s}function C2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);for(let d=0;d<n;d++){const l=d/t.sampleRate;r[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+a*.0031)*t.sampleRate);l<n&&(r[l]+=.6*(1-d/o))}}return s}class vp{constructor(o){v0(this,"ctx",null);v0(this,"master");v0(this,"dry");v0(this,"wetIn");v0(this,"wetOut");v0(this,"passageSend");v0(this,"courtSend");v0(this,"noise");v0(this,"pink");v0(this,"cicadas",[]);v0(this,"pools");v0(this,"poolGain");v0(this,"poolPanner");v0(this,"outside");v0(this,"nextSong",0);v0(this,"nextVoice",0);v0(this,"birds");v0(this,"whistle");v0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=R2(e,3),this.pink=R2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=C2(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=C2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=e,r.positionZ.value=n,r}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const r=o.createGain();r.gain.value=.009,a.connect(r).connect(s.gain),a.start(),e.connect(n).connect(s).connect(this.outside)}for(const[e,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const r=o.createGain();r.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(r.gain);const u=o.createGain();u.gain.value=420,d.connect(u).connect(a.frequency),d.start(),this.loop(this.pink,s).connect(a).connect(r).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const u=e.createGain();u.gain.value=.5,l.connect(u).connect(d.gain),l.start();const x=e.createGain();x.gain.value=0;const w=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(r).connect(d).connect(x).connect(w),w.connect(this.dry),w.connect(this.wetIn),this.cicadas.push({g:x,p:w,x:s.x,z:s.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(w=>{const i=Math.hypot(o-w.x,e-w.z);return i>5&&i<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const d=this.panner(r.x,4.4,r.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let u=n.currentTime+.04;const x=(w,i,c,f,h)=>{const p=n.createOscillator();p.setPeriodicWave(this.whistle);const g=w*(.9+Math.random()*.2);p.frequency.setValueAtTime(i*l,u),p.frequency.exponentialRampToValueAtTime(c*l,u+g*.32),p.frequency.exponentialRampToValueAtTime(f*l,u+g*.86),p.frequency.exponentialRampToValueAtTime(f*l*.92,u+g);const b=n.createGain();b.gain.setValueAtTime(0,u);const v=h*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(v,u+.012),b.gain.exponentialRampToValueAtTime(v*.65,u+g*.62),b.gain.linearRampToValueAtTime(0,u+g),p.connect(b).connect(d),p.start(u),p.stop(u+g),u+=g+.008+Math.random()*.014};if(!s)x(.19,1740,2310,2100,.021),x(.1,2040,1790,1590,.016),u+=.08+Math.random()*.12,x(.13,1470,1690,2590,.019),Math.random()<.7&&x(.15,2610,2490,1780,.014);else{x(.095,2980,3550,2460,.012),u+=.1;const w=3+Math.floor(Math.random()*4);for(let i=0;i<w;i++){const c=3420-i*95;x(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=u+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const d=s.createBiquadFilter(),l=s.createBiquadFilter(),u=s.createGain(),x=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let w=.06;switch(o){case"glaze":d.type="bandpass",d.frequency.value=3200,d.Q.value=1.5,w=.09;break;case"pebble":d.type="bandpass",d.frequency.value=2200,d.Q.value=.6,w=.12;break;case"rubber":d.type="lowpass",d.frequency.value=320,d.Q.value=.7,w=.08;break;case"deck":d.type="bandpass",d.frequency.value=1500,d.Q.value=1,w=.05;break;default:d.type="bandpass",d.frequency.value=2400,d.Q.value=1.1,w=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(.32*x,a+.004),u.gain.exponentialRampToValueAtTime(.001,a+w),r.playbackRate.value=.94+Math.random()*.12,r.connect(d).connect(l).connect(u),u.connect(this.dry),u.connect(this.wetIn),r.start(a,Math.random()*2,w+.02),o==="pebble")for(let i=1;i<3;i++){const c=s.createBufferSource();c.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,a+i*.025),f.gain.linearRampToValueAtTime(.12*x,a+i*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+i*.025+.04),c.connect(d),c.connect(f).connect(this.dry),c.start(a+i*.025,Math.random()*2,.05)}}update(o,e,n,s,a,r){if(!this.ctx)return;const d=this.ctx,l=d.listener,u=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,u,.05),l.positionY.setTargetAtTime(e,u,.05),l.positionZ.setTargetAtTime(n,u,.05),l.forwardX.setTargetAtTime(Math.sin(s),u,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),u,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),u,.3),this.cicadas.forEach((i,c)=>{const f=Math.max(0,Math.sin(r*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),u,.5)});let x=1/0,w;for(const i of this.pools){const c=Math.hypot(o-i.x,n-i.z);c<x&&(x=c,w=i)}w&&(this.poolPanner.positionX.value=w.x,this.poolPanner.positionZ.value=w.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-x/14),u,.4),this.outside.gain.setTargetAtTime(1-a*.59,u,.32),this.enabled&&u>=this.nextSong&&this.song(o,n)}}const Zl=Z0([-100.46,74.56],[45.08,-26.42]),rs=(t,o)=>ct(Zl,t,o),Np=(t,o)=>z0(Zl,t,o),gp={x0:-125,x1:-46,z0:38,z1:154};function ua(t,o,e,n,s,a,r){const[d,l]=rs(n,s);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:a,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Kl=[ua("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ua("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ua("E2B","Eva · bench",2727,38.4,0,235,-20),ua("E2C","Teodoro · inland",2493,0,40,329.6,-15),ua("E2D","Eva · paving",2732,18.8,0,218,-45),ua("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[J1,L2]=V2.find(t=>t.id==="jorge").points,wp=Z0([J1[0],J1[1]],[L2[0]-J1[0],L2[1]-J1[1]]),s1=(t,o)=>ct(wp,t,o),xp={x0:-140,x1:-15,z0:100,z1:198};function pa(t,o,e,n,s,a,r,d){const[l,u]=s1(n,s);return{id:t,label:o,photo:"IMG_"+e,x:l,z:u,yaw:a,pitch:r,fov:62,note:d}}const Jl=[pa("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),pa("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),pa("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),pa("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),pa("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),pa("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],bp=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),yp=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Mp={x0:-130,x1:49,z0:90,z1:245},Ql=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...yp,...bp],Dr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:xt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function kp(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Dr[0]:Dr.find(e=>e.id===o)??null}function Ba(t,o,e,n,s,a,r=a+.3){const d=Z0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:a,mouth:r,length:z0(d,...n)[0],cross:z0(d,...s)[0]}}const th=[Ba("elena",rs(-24.5,0),"eva",rs(-13,0),rs(-16.9,0),.5),Ba("elena",rs(56,0),"eva",rs(47,0),rs(51.4,0),.36),Ba("eva",rs(0,76),"jorge",s1(93.415,-2),[-60.1,142.8],.34),Ba("jorge",s1(39,0),"coast",s1(39,6),s1(39,2.4),4),Ba("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],F2=.7,zp=.4;function Sp(t,o,e){return th.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[s,a]=z0(n.frame,o,e);return Math.abs(a)>n.strip?!1:t===n.a?s>=0&&s<=n.cross+F2:s>=n.cross-F2&&s<=n.length})}function Pp(t,o,e){for(const n of th){if(t!==n.a&&t!==n.b)continue;const[s,a]=z0(n.frame,o,e);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const r=t===n.a?1:-1;if((s-n.cross)*r<zp)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:r>0?n.b:n.a,spot:ct(n.frame,s,d),back:ct(n.frame,n.cross-r*.8,d)}}return null}const[Q1,tr]=ph.points,er=Z0([(Q1[0]+tr[0])/2,(Q1[1]+tr[1])/2],[tr[1]-Q1[1],Q1[0]-tr[0]]);function Ip(t,o,e,n){if(t!=="coast")return null;const[s,a]=z0(er,o,e),r=Math.sin(n)*er.ax-Math.cos(n)*er.az;return Math.abs(s)>.75||Math.abs(a)>.6||r*-Math.sign(s)<.6?null:ct(er,-Math.sign(s)*1.1,0)}const ge=t=>document.getElementById(t);function Oa(t,o){ge("loader-bar").style.width=Math.round(t*100)+"%",ge("loader-text").textContent=o}function li(t){const o=ge("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",ge("loader").hidden=!0}const _p=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Ap(t,o){if(jo(Io[1],t,o)||jo(Io[2],t,o))return"Calle Elena · covered walkway";if(jo(Io[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>se.x0&&t<se.x1&&o>se.z0&&o<se.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(ye(t,o,Ga)||ye(t,o,Ta))return"Main car park · provisional";if(t>-92&&w1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of nn){const a=ys(s,t,o).d;a<n&&(n=a,e=s.name)}return e}const cn={elena:{views:[...bi,...Dr],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Kl,bounds:gp,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Jl,bounds:xp,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Ql,bounds:Mp,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Gp(){var $0;Uh(),Bh();const t=E5(),o=($0=t.cam)==null?void 0:$0.toUpperCase();let e=["eva","jorge","coast"].find(ft=>cn[ft].views.some(Lt=>Lt.id===o))??"elena";const n=()=>cn[e].views[0];pd();{const ft=new URLSearchParams(location.search);ft.get("el")&&(ka.el=Number(ft.get("el"))),ft.get("az")&&(ka.az=Number(ft.get("az")))}Na&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=ge("view"),a=new d2(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Na&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=d2.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let r;try{r=new Q5(s,()=>a.value)}catch(ft){li("WebGL 2 is required. "+ft.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){li("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=t.debug;const d=r.renderer,l=new pi,u=new Wh(62,16/9,.05,400);l.add(u),Oa(.05,"Lighting the sky");const x=new r3(d);l.add(x.dome);const w=new Rh(16777215,1);w.castShadow=!0,l.add(w,w.target),r.sun=w;const i=new Ch(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),u.add(i,i.target);let c=n().shafts??1,f=n().warm??0,h=0;r.viewEV=n().ev??0;let p=Ki(a.value.time);const g=()=>cn[e].bounds??[void 0,e5,o5][h],b=()=>{md(w,p.dir,fs[a.value.quality].shadowSize,g()),d.shadowMap.needsUpdate=!0},v=()=>h>0&&a.value.time==="golden"?.85:f,y=()=>{Q0.uSkyWarm.value=v(),p=Ki(a.value.time),w.color.copy(p.colour),w.intensity=Q0.uSunIntensity.value,r.sunColor.copy(p.colour).multiplyScalar(Q0.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*c,r.flare=a.value.time==="midday"?.5:1,b(),x.refreshEnvironment(l);const ft=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),Lt=Q0.uSunIntensity.value*Math.pow(ft,.6)*.42*(1+.9*Q0.uSkyWarm.value);Q0.uGroundBounce.value.setRGB(p.colour.r*.4*Lt,p.colour.g*.26*Lt,p.colour.b*.17*Lt)},z=fs[a.value.quality];r.setQuality(z);const k=()=>Math.min(window.devicePixelRatio||1,2),m=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],M=()=>{const[ft,Lt]=m();r.fit(ft,Lt,t.w?1:k()),u.aspect=ft/Lt,u.fov=ft<Lt?78:62,u.updateProjectionMatrix()};M(),y(),Oa(.15,"Building "+cn[e].name),await _p();const P={elena:async()=>{var p0;const ft=vd().catch(m0=>(console.warn("Miguel banana unavailable",m0),null)),Lt=await fp(l,(m0,V0)=>Oa(.15+.7*m0,V0),fs[a.value.quality]),Yt=await ft;return Yt&&((p0=Lt.group.getObjectByName("W1"))==null||p0.add(Yt)),Lt},eva:async()=>(await Qr(async()=>{const{buildEva:ft}=await import("./index-WQ5R8XlW.js");return{buildEva:ft}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await Qr(async()=>{const{buildJorge:ft}=await import("./index-CIycSZJj.js");return{buildJorge:ft}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await Qr(async()=>{const{buildCoast:ft}=await import("./index-a_KanyLy.js");return{buildCoast:ft}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},A={},E=async ft=>{const Lt=A[ft];if(Lt)return Lt;const Yt=await P[ft](),p0=Yt.walkable;return Yt.walkable=(m0,V0)=>p0(m0,V0)||Sp(ft,m0,V0),A[ft]=Yt};let _=await E(e);r.setAirBoxes(_.airs),d.shadowMap.needsUpdate=!0;const G=new mp({walkable:(ft,Lt)=>_.walkable(ft,Lt),groundY:(ft,Lt)=>_.groundY(ft,Lt),slide:(ft,Lt)=>{var Yt;return(Yt=_.slide)==null?void 0:Yt.call(_,ft,Lt)}});function T(ft=!1){var m0;const Lt=e==="elena"&&(h>0?G.x>-103||G.z<-15:G.x>-95||G.z<-25),Yt=h===2?G.z>22&&G.x>-48:G.z>28&&G.x>-42,p0=Lt?Yt?2:1:0;p0!==h&&(h=p0,Q0.uSkyWarm.value!==v()?y():b()),(m0=_.sections)!=null&&m0.update(G.x,G.z,ft)&&(d.shadowMap.needsUpdate=!0)}const D=new vp(_.emitters);D.setEnabled(a.value.sound);let W=cn[e].bounds?cn[e].views.find(ft=>ft.id===o):T5(t.cam)??kp(t.cam)??null;const q=(ft,Lt=!0)=>{G.teleport(ft.x,ft.z,ft.yaw,ft.pitch,ft.y),T(!0);const Yt=ft.time??"golden";Lt&&(r.viewEV=ft.ev??0);const p0=ft.sunEl??NaN,m0=ft.sunAz??NaN;Lt&&(f=ft.warm??0);const V0=Lt?v():Q0.uSkyWarm.value,ie=!(Object.is(vs.el,p0)&&Object.is(vs.az,m0))||V0!==Q0.uSkyWarm.value;if(Q0.uSkyWarm.value=V0,Lt&&(c=ft.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*c,vs.el=p0,vs.az=m0),Lt&&(!t.time&&a.value.time!==Yt||ie)){t.time||(a.value.time=Yt),y();const ae=document.getElementById("s-time");ae&&(ae.value=Yt)}if(r.glareWorld=null,r.glareAmt=0,Lt&&ft.glare){G.apply(u,0,0),u.updateMatrixWorld();const R0=new tt(ft.glare[0]*2-1,ft.glare[1]*2-1,.5).unproject(u).sub(u.position).normalize();r.glareWorld=u.position.clone().addScaledVector(R0,11),r.glareAmt=ft.glare[2]}const le=ge("compare");le.src="photos-ref/"+ft.photo+".jpg"};q(W??n(),!!W);const j=Oh(location.search),R=!!j&&_.walkable(j[0],j[1]);R&&(G.teleport(...j),r.glareWorld=null,r.glareAmt=0,T(!0));for(const ft of document.querySelectorAll(".to-base")){const Lt=()=>{ft.href=Li(G,(W==null?void 0:W.id)??null)};for(const Yt of["pointerdown","contextmenu","focus","click"])ft.addEventListener(Yt,Lt)}G.apply(u,0,0),Oa(.92,"Compiling shaders"),await d.compileAsync(l,u),Oa(1,"Ready"),ge("loader").hidden=!0;let C=t.autostart||!t.hud?"play":"title",O=!!W&&(!t.hud||t.autostart)&&!t.hud;const N=new Set,$={move:new Me,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,H=!1;const B={id:-1,x:0,y:0,cx:0,cy:0},lt={id:-1,x:0,y:0};let ht=!1,At=0,Ft=0;const Bt=.0022,h0=ge("hud"),Mt=ge("panel"),f0=ge("title"),g0=ft=>{const Lt=ge("toast");Lt.textContent=ft,Lt.classList.add("show"),clearTimeout(g0.h),g0.h=window.setTimeout(()=>Lt.classList.remove("show"),1800)};let Ut;const Tt=ft=>{C=ft,Ut==null||Ut.setEnabled(ft==="play"&&t.hud),f0.hidden=ft!=="title",h0.hidden=ft==="title"||!t.hud,Mt.hidden=ft!=="pause",ft!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Tt(C),j&&!R&&g0("You can't stand at that spot in Afterlight yet");const w0=()=>{C==="play"&&a.value.sound&&D.start()};window.addEventListener("click",w0),window.addEventListener("pointerdown",w0),window.addEventListener("touchend",w0,{passive:!0});const a0=()=>{if(!(Na||!t.hud))try{const ft=s.requestPointerLock();ft&&typeof ft.catch=="function"&&ft.catch(()=>{})}catch{}};ge("explore").addEventListener("click",()=>{O=!1,Tt("play"),a0()});const Kt=()=>Tt("pause");ge("title-gear").addEventListener("click",Kt),ge("btn-pause").addEventListener("click",Kt),ge("panel-close").addEventListener("click",()=>Tt(f0.hidden||C!=="title"?"play":"title")),ge("btn-resume").addEventListener("click",()=>{Tt("play"),a0()}),ge("btn-restart").addEventListener("click",()=>{q(n()),Tt("play"),a0(),g0(cn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Na&&!(Ut!=null&&Ut.isBusy())&&Tt("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&a0()}),window.addEventListener("keydown",ft=>{var Lt,Yt;Ut!=null&&Ut.isBusy()||(ft.repeat||w0(),N.add(ft.code),ft.code==="Escape"&&(C==="pause"?(Tt("play"),a0()):C==="play"&&Tt("pause")),C==="play"&&(ft.code==="KeyF"&&!ft.shiftKey&&(a.set("flashlight",!a.value.flashlight),g0(a.value.flashlight?"Torch on":"Torch off")),ft.code==="KeyF"&&ft.shiftKey&&((Yt=(Lt=document.documentElement).requestFullscreen)==null||Yt.call(Lt)),ft.code==="KeyG"&&(a.set("bounce",!a.value.bounce),g0(a.value.bounce?"Bounced light on":"Bounced light off")),ft.code==="KeyC"&&(U=!U),ft.code==="KeyP"&&Ot()))}),window.addEventListener("keyup",ft=>N.delete(ft.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",ft=>{C==="play"&&(document.pointerLockElement===s?($.lookDX+=ft.movementX*Bt,$.lookDY+=ft.movementY*Bt):ht&&($.lookDX+=(ft.clientX-At)*Bt*1.4,$.lookDY+=(ft.clientY-Ft)*Bt*1.4,At=ft.clientX,Ft=ft.clientY))}),s.addEventListener("mousedown",ft=>{ht=!0,At=ft.clientX,Ft=ft.clientY}),window.addEventListener("mouseup",()=>ht=!1);const n0=ge("stick"),Zt=n0.querySelector("i");n0.addEventListener("touchstart",ft=>{const Lt=ft.changedTouches[0],Yt=n0.getBoundingClientRect();B.id=Lt.identifier,B.cx=Yt.left+Yt.width/2,B.cy=Yt.top+Yt.height/2,B.x=(Lt.clientX-B.cx)/(Yt.width/2),B.y=(Lt.clientY-B.cy)/(Yt.height/2),ft.preventDefault()},{passive:!1});const Y=ft=>{for(const Lt of Array.from(ft.changedTouches))if(Lt.identifier===B.id){const Yt=n0.getBoundingClientRect();let p0=(Lt.clientX-B.cx)/(Yt.width/2),m0=(Lt.clientY-B.cy)/(Yt.height/2);const V0=Math.hypot(p0,m0);V0>1&&(p0/=V0,m0/=V0),B.x=p0,B.y=m0,Zt.style.transform="translate("+p0*34+"px,"+m0*34+"px)"}else Lt.identifier===lt.id&&($.lookDX+=(Lt.clientX-lt.x)*.0048,$.lookDY+=(Lt.clientY-lt.y)*.0048,lt.x=Lt.clientX,lt.y=Lt.clientY);ft.preventDefault()},st=ft=>{for(const Lt of Array.from(ft.changedTouches))Lt.identifier===B.id&&(B.id=-1,B.x=B.y=0,Zt.style.transform=""),Lt.identifier===lt.id&&(lt.id=-1)};s.addEventListener("touchstart",ft=>{if(C!=="play")return;const Lt=ft.changedTouches[0];lt.id<0&&(lt.id=Lt.identifier,lt.x=Lt.clientX,lt.y=Lt.clientY),ft.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Y,{passive:!1}),window.addEventListener("touchend",st),window.addEventListener("touchcancel",st),ge("btn-crouch").addEventListener("click",()=>U=!U),ge("btn-run").addEventListener("click",()=>{H=!H,ge("btn-run").classList.toggle("on",H)}),ge("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const rt=[["exposure",ft=>(ft>=0?"+":"")+ft.toFixed(1)+" EV"],["bodycam",ft=>Math.round(ft*100)+"%"],["motion",ft=>Math.round(ft*100)+"%"],["sharpness",ft=>Math.round(ft*100)+"%"]];for(const[ft,Lt]of rt){const Yt=ge("s-"+ft),p0=ge("o-"+ft);Yt.value=String(a.value[ft]),p0.textContent=Lt(Number(Yt.value)),Yt.addEventListener("input",()=>{a.set(ft,Number(Yt.value)),p0.textContent=Lt(Number(Yt.value))})}const it=ge("s-quality"),zt=()=>it.querySelectorAll("button").forEach(ft=>ft.classList.toggle("on",ft.dataset.q===a.value.quality));zt(),it.querySelectorAll("button").forEach(ft=>ft.addEventListener("click",()=>{const Lt=ft.dataset.q;a.set("quality",Lt),r.setQuality(fs[Lt]),M(),y(),zt(),g0(fs[Lt].label)}));const at=ge("s-time");at.value=a.value.time,at.addEventListener("change",()=>{a.set("time",at.value),y()});const yt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[ft,Lt]of yt){const Yt=ge(ft);Yt.checked=!!a.value[Lt],Yt.addEventListener("change",()=>a.set(Lt,Yt.checked))}a.on((ft,Lt)=>{for(const[Yt,p0]of yt)p0===Lt&&(ge(Yt).checked=!!ft[p0]);Lt==="sound"&&(D.setEnabled(ft.sound),ft.sound&&D.start())});const Nt=ge("photo-views");for(const ft of[...bi,...Dr,...Ql,...Jl,...Kl]){const Lt=document.createElement("button");Lt.innerHTML="<b>"+ft.id+"</b>"+ft.label,Lt.title=ft.note+" ("+ft.photo+")",Lt.addEventListener("click",()=>{Tt("play"),a0();const Yt=Object.keys(cn).find(p0=>cn[p0].views.includes(ft));Yt===e?q(ft):Jt(Yt,()=>q(ft))}),Nt.appendChild(Lt)}const Dt=ge("t-compare");Dt.addEventListener("change",()=>ge("compare").hidden=!Dt.checked);const Ot=()=>{r.render(l,u,{time:performance.now()/1e3,dt:1/60});const ft=s.toDataURL("image/jpeg",.92),Lt=document.createElement("a"),Yt=new Date,p0=m0=>String(m0).padStart(2,"0");Lt.download="villacana-"+Yt.getFullYear()+"-"+p0(Yt.getMonth()+1)+"-"+p0(Yt.getDate())+"T"+p0(Yt.getHours())+"-"+p0(Yt.getMinutes())+"-"+p0(Yt.getSeconds())+".jpg",Lt.href=ft,Lt.click(),g0("Still saved")};ge("btn-save").addEventListener("click",Ot),t.hud&&(Ut=Vh({source:"afterlight",scene:l,camera:u,canvas:s,ignoreObject:x.dome,standing:()=>({position:[G.x,G.y,G.z],view:"first"}),links:()=>({openUrl:new URL(Hh(G,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Li(G,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),ht=!1,B.id=lt.id=-1,B.x=B.y=0},draw:()=>r.render(l,u,{time:performance.now()/1e3,dt:1/60}),onBusyChange:ft=>{ft&&document.pointerLockElement&&document.exitPointerLock()}}),Ut.setEnabled(C==="play")),window.addEventListener("resize",M);const Wt=ge("veil");let Qt=!1,Ht=0;const x0=ft=>new Promise(Lt=>setTimeout(Lt,ft)),e0=async(ft,Lt)=>{if(!Qt){Qt=!0,Ht=performance.now(),Wt.textContent=ft,Wt.classList.add("on");try{await x0(200),await Lt()}finally{Qt=!1,Wt.classList.remove("on")}}},Jt=(ft,Lt,Yt)=>e0(A[ft]?"":"Opening "+cn[ft].name,async()=>{let p0;try{const m0=!A[ft];p0=await E(ft),m0&&D.add(p0.emitters)}catch(m0){console.warn("Could not open "+ft,m0),Yt==null||Yt(),g0("Could not open "+cn[ft].name+". Check your connection");return}l.remove(_.group),l.add(p0.group),_=p0,e=ft,W=n(),h=0,r.glareWorld=null,r.glareAmt=0,r.setAirBoxes(_.airs),y(),Lt(),T(!0),G.apply(u,0,0),await d.compileAsync(l,u),d.shadowMap.needsUpdate=!0}),d0=(ft,Lt)=>G.teleport(ft,Lt,G.yaw*180/Math.PI,G.pitch*180/Math.PI),_0=()=>{if(Qt)return;const ft=Pp(e,G.x,G.z);if(ft){Jt(ft.to,()=>d0(...ft.spot),()=>d0(...ft.back));return}const Lt=Ip(e,G.x,G.z,G.yaw);Lt&&e0("",()=>d0(...Lt))};let k0=performance.now(),K0=0,N0=0,o0=0,S0=0,P0="",b0=0;const M0={camera:u,pipeline:r,scene:l,store:a,player:G,frames:0,fps:0,openPanel:Kt,goHero:q,get world(){return _},get region(){return e},get moving(){return Qt},builds:()=>A};window.__pilot=M0;const C0=ft=>{const Lt=Math.min(.1,(ft-k0)/1e3);if(k0=ft,Qt&&Wt.classList.contains("on")&&ft-Ht>200){requestAnimationFrame(C0);return}const Yt=ft/1e3;Q0.uTime.value=Yt;const p0=a.value;if(Q0.uBounce.value+=((p0.bounce?1:0)-Q0.uBounce.value)*Math.min(1,Lt*6),i.intensity=p0.flashlight?14:0,Qt)G.speed=0;else if(C==="play"&&!O){const m0=V0=>N.has(V0)?1:0;$.move.set(m0("KeyD")-m0("KeyA")+B.x,m0("KeyW")+m0("ArrowUp")-m0("KeyS")-m0("ArrowDown")-B.y),$.lookDX+=(m0("ArrowRight")-m0("ArrowLeft"))*Lt*1.8,$.run=N.has("ShiftLeft")||N.has("ShiftRight")||H||Math.hypot(B.x,B.y)>.95,$.crouch=U,G.update(Lt,$,p0.motion),_0()}else C==="title"&&($.lookDX=Math.sin(Yt*.15)*6e-4,$.lookDY=0,$.move.set(0,0),G.update(Lt,$,p0.motion));if($.lookDX=0,$.lookDY=0,G.apply(u,O?0:p0.motion,Yt),T(),x.follow(u),D.update(u.position.x,u.position.y,u.position.z,G.yaw,_.coverAt(G.x,G.z),Yt),C==="play"&&t.hud){const m0=cn[e].place??Ap(G.x,G.z);m0!==P0&&(P0=m0,b0=Yt,ge("place").textContent=m0),ge("place").style.opacity=Yt-b0<3.5?"1":"0"}_.motes.group.visible=p0.shafts,_.motes.bind(w,r.height/(2*Math.tan(u.fov*Math.PI/360))),r.render(l,u,{time:Yt,dt:Lt}),K0++,S0++,o0+=Lt,o0>1&&(N0=S0/o0,S0=0,o0=0),M0.frames=K0,M0.fps=Math.round(N0),requestAnimationFrame(C0)};G.onStep=ft=>D.step(_.surfaceAt(G.x,G.z),ft,$.crouch),requestAnimationFrame(C0)}Gp().catch(t=>li(String(t&&t.message?t.message:t)));export{W0 as M,Zl as a,dp as b,wp as c,s1 as d,fl as e,ap as f,op as g,ye as h,Xo as i,Np as l,l0 as m,Vr as p,$t as r,z0 as t,we as x};
