const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BfQKTXRk.js","./asset-B0O_qCSk.js","./RoundedBoxGeometry-D8DRuMtk.js","./middle_pool-CNYJlHDj.js","./silvia-paving-CfBNwrLD.js","./materials-CDJX_Bj6.js","./facade-kit-BCiCJ6Go.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-lUVDFSEv.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-hcluBbnm.js","./index-BY27gsTK.js","./smooth-path-CP9RzwDv.js","./paseo-details-CW11Esuy.js","./catalog-BkQnXhMG.js"])))=>i.map(i=>d[i]);
var Pl=Object.defineProperty;var Al=(t,o,e)=>o in t?Pl(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var G0=(t,o,e)=>Al(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as c2,a as Ve,c as cs,w as g1,d as r2,s as El,e as Mn,g as Ra,l as Il,f as Fn,h as $o,t as qc,m as qa,i as Os,j as br,n as Po,k as uo,o as c1,q as eo,G as Tl,r as Ms,u as yo,v as Ur,x as Uc,y as w1,z as yr,A as pn,B as i2,C as Mr,D as k1,E as rn,F as pi,H as ql,_ as Oc}from"./middle_pool-CNYJlHDj.js";import{V as ss,C as M0,b as ht,D as _l,R as Or,H as _c,B as Co,F as Xe,O as Gl,S as Hr,M as Te,c as Yr,W as l2,L as P1,d as co,e as go,U as zr,A as Dl,f as Wl,g as Ll,N as jl,h as Rl,P as Cl,i as Fl,j as Nl,I as Is,k as Bl,l as Vl,m as $l,n as Ul,o as D1,p as h2,q as f2,r as Ol,s as d2,t as Zo,G as rs,u as W1,v as ce,w as ui,a as Hl,x as Sn,y as Xr,Q as en,z as Gc,E as $s,J as Yl,K as Xl,T as Ro,X as Zs,Y as Kr,Z as Sr,_ as _a,$ as Oo,a0 as bs,a1 as p2,a2 as Kl,a3 as Zl,a4 as mi,a5 as Nn,a6 as xn,a7 as Jl,a8 as Zr,a9 as u2,aa as Ql,ab as t3,ac as e3,ad as o3,ae as s3,af as n3}from"./asset-B0O_qCSk.js";import{c as To,d as un,a as ds,b as Dc,e as ra,p as a3,f as Hc,g as gn,l as vi,h as c3,i as lc}from"./junction_lawns-BLEYaCGo.js";function ns(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function io(t,o,e){let n=!1;for(let s=0,c=e.length-1;s<e.length;c=s++){const a=e[s][0],h=e[s][1],u=e[c][0],g=e[c][1];h>o!=g>o&&t<(u-a)*(o-h)/(g-h)+a&&(n=!n)}return n}function Jr(t,o,e,n,s,c){const a=s-e,h=c-n,u=a*a+h*h;let g=u>0?((t-e)*a+(o-n)*h)/u:0;return g=Math.max(0,Math.min(1,g)),Math.hypot(t-(e+g*a),o-(n+g*h))}function ws(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,Jr(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function Qr(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const c of t)o=Math.min(o,c[0]),e=Math.min(e,c[1]),n=Math.max(n,c[0]),s=Math.max(s,c[1]);return[o,e,n,s]}function fa(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function Ge(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function X0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function pt(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const ko=(t,o,e)=>Math.max(o,Math.min(e,t)),bt=(t,o,e)=>t+(o-t)*e,ln=(t,o,e)=>{const n=ko((e-t)/(o-t),0,1);return n*n*(3-2*n)},vs={axis:c2.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ye={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ve.end,stoneFrom:Ve.across[0]}},gi={along:8*Ye.ramp.pitch-Ye.gate,across:2*Ye.ramp.pitch-(Ye.ramp.crossPhase+1.5*Ye.ramp.pitch)},i0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:wi,apron:Yc,lane:Xc}=vs,m2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${wi.along.map(i0)}));
  vec2 d = p - vec2(${wi.origin.map(i0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${i0(vs.crossing)};
  pitch = apron ? ${i0(Yc.pitch)} : ${i0(Xc.pitch)};
  edge = (apron ? ${i0(Yc.edge)} : ${i0(Xc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${i0(vs.slot)} : ${i0(vs.crossing)}),
              w.y + (apron ? ${i0(Yc.crossPhase)} : ${i0(Xc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${i0(vs.slot)}) < ${i0(vs.slotHalfBand)}
      || abs(w.x-${i0(vs.crossing)}) < ${i0(vs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:xi,ramp:r3,porch:bi}=Ye,i3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${i0(xi.phase)},0.);
  vec2 landing = (p + vec2(${i0(gi.along)},${i0(gi.across)}))
                  * (${i0(xi.pitch)}/${i0(r3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${i0(bi.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${i0(bi.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,v2=`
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

// IMG_3170, 3169. The approach and the raised apron touch in mid-stone.
// Use the same world coordinates on both. The private landing in 2207
// has warmer stone and conspicuous pale bedding under the dining set.
// Individual cuts, joint widths and mineral colours are estimates.
vec3 gateStone(vec2 p, float fw, float patio, out float rough, out float h) {
  float mid = 1.-smoothstep(.014,.044,fw);
  float fine = 1.-smoothstep(.004,.014,fw);
  vec2 grit = (vec2(vnoise2(p*59.),vnoise2(p*67.+1.8))-.5)*mid;
  float sand = (vnoise2(p*146.)-.5)*fine;
  vec2 warp = vec2(vnoise2(p*2.25),vnoise2(p*2.05+7.4))-.5;
  vec2 chip = vec2(vnoise2(p*14.),vnoise2(p*18.+1.8))-.5;
  vec2 q = (p + .183*warp + .024*chip + .008*grit)*vec2(2.04,2.74);

  // Weighted centres give broad slabs and occasional narrow infill.
  // Retain the centre of the nearest piece for a second oblique cut.
  float first=10., second=10.;
  vec2 id=vec2(0.), local=vec2(0.);
  for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++) {
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=q-cell-.12-.76*hash22(cell);
    float d=dot(r,r)-.24*hash21(cell+2.7);
    if (d<first) {
      second=first; first=d; local=r; id=cell;
    } else second=min(second,d);
  }
  vec2 split=hash22(id+25.);
  float angle=split.y*3.14159;
  vec2 axis=vec2(cos(angle),sin(angle));
  float cut=dot(local,axis)+.31*(split.x-.25);
  float edge=.205*(second-first);
  if (split.x<.53) {
    edge=min(edge,.41*abs(cut));
    if (cut>0.) id+=31.7;
  }

  // Grey, gritty repair mortar. A narrow dark separation survives on
  // some edges, with a much paler chalky shoulder on the exposed face.
  vec2 colour=hash22(id+5.3);
  float weather=vnoise2(p*6.7);
  float width=max(.004,.004+.021*weather+.012*chip.x+.009*grit.y);
  float dist=edge-width;
  float aa=.0015+.53*fw;
  float mortar=(1.-smoothstep(-aa,aa,dist))*min(1.,2.*width/aa);
  float gap=(1.-smoothstep(.0005,.003+aa,abs(dist)))*min(1.,.007/aa)
           *smoothstep(.26,.61,colour.x+.42*chip.y+.30*grit.x);
  float rim=1.-smoothstep(.002,.014+aa,abs(dist));
  vec3 binder=mix(vec3(.435,.387,.355),vec3(.72,.64,.53),patio)
             *(.88+.21*weather+.47*grit.x+.67*sand);

  // Discontinuous sediment bands change direction from slab to slab.
  vec2 bed=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
  float cloud=fbm2(bed*vec2(3.2,10.)+.29*chip+id)-.47;
  float band=abs(cloud+.065*grit.y+.036*sand-.09);
  float vein=(1.-smoothstep(.006,.026+fw*3.,band))*mid;
  float pore=smoothstep(.28,.46,-grit.x-.48*sand);
  vec3 slab=mix(vec3(.445,.427,.426),vec3(.716,.525,.359),colour.y);
  slab*=mix(.76,1.27,colour.x);
  slab*=1.+.65*cloud+.20*grit.x+.40*sand-.31*pore-.28*vein+.12*rim;
  rough=mix(.74+.13*colour.y+.09*pore,.95,mortar);
  h=(.0027*cloud+.0008*grit.x+.00045*sand-.0009*pore-.0008*vein
    -.0031*mortar-.0015*gap-.0007*rim)*(1.-smoothstep(.023,.062,fw));
  return mix(slab,binder,mortar)*(1.-.53*gap);
}
`,ea=Ge(vs.axis.origin,vs.axis.along),Ps=(t,o)=>X0(ea,t,o),He=(t,o)=>pt(ea,t,o),g2=30,l3=Ge(To.foot,[To.toward[0]-To.foot[0],To.toward[1]-To.foot[1]]),ti=t=>pt(l3,g2,-t),Wc=Ps(...ti(0))[0],Ca=[[2,.85],[6.4,.95],[vs.slot,.57],[vs.crossing,.57],[Wc,.6]];function Ga(t){for(let o=1;o<Ca.length;o++){const[e,n]=Ca[o-1],[s,c]=Ca[o];if(t<=s)return n+(c-n)*Math.max(0,(t-e)/(s-e))}return .6}function h3(t,o){const[e,n]=Ps(t,o);return e>=2&&e<Wc&&Math.abs(n)<1.15?Ga(e):void 0}function f3(t,o){const[e,n]=Ps(t,o);return e>=2.2&&e<Wc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function kr(t,o){const[e,n]=Ps(t,o);return e<25.6&&Math.abs(n)<2.3}function d3(t,o){const[e,n]=Ps(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function p3(t,o){const[e,n]=Ps(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function jo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Dn={x:-170.47,z:63.99,turn:-45,soil:.6},w2=-.54,zs=t=>t+w2,Ho={x0:-125,x1:36,z0:-86,z1:103},u3={x0:-124,x1:-14,z0:-84,z1:52},m3={x0:-56,x1:36,z0:4,z1:104},[dc,x1]=cs.wall.points,x2=Math.hypot(x1[0]-dc[0],x1[1]-dc[1]),xs=Ge(x1,[x1[0]-dc[0],x1[1]-dc[1]]);function vo(t,o){return pt(xs,t,-o)}function A1(t,o){const[e,n]=X0(xs,t,o);return[e,-n]}const Kc=g1.frame.origin,yi=g1.frame.toward,Bn=Ge(Kc,[yi[0]-Kc[0],yi[1]-Kc[1]]);function bn(t,o){return pt(Bn,t,o)}function v3(t,o){return X0(Bn,t,o)}const Lc=t=>{const o=r2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Fa=r2.mainParkingRing,pc=Lc("picasso"),E1=Lc("picasso-beach-lane"),jn=Lc("picasso-access"),uc=Lc("bolivia"),b1=E1[0],mc=E1[E1.length-1],Da=Math.hypot(mc[0]-b1[0],mc[1]-b1[1]),Wa=Ge(b1,[mc[0]-b1[0],mc[1]-b1[1]]);function Js(t,o){return pt(Wa,t,-o)}function b2(t,o){const[e,n]=X0(Wa,t,o);return[e,-n]}const Na=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Qs=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],vc=cs.island.centre,y2=cs.island.radius,Mi=Math.atan2(-Bn.cz,-Bn.cx),zi=Math.atan2(-xs.az,-xs.ax),[Zc,Si]=cs.centreRow.points,Pr=Ge(Zc,[Si[0]-Zc[0],Si[1]-Zc[1]]),g3=Math.atan2(Pr.az,Pr.ax),[Jc,ki]=cs.southRow.points,w3=Ge(Jc,[ki[0]-Jc[0],ki[1]-Jc[1]]),M2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=bn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Mi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=bn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Mi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=pt(Pr,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:g3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:zi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:zi,length:3.9,width:1.72,height:1.46,seed:.78}],I1=un.centreRowPalms.items.map(t=>t.at),x3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],b3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],y3=ds.parterre.corners,Ar=Mn.mouth.bollard;function Pt(t,o){let e=El(t,o)+w2;const[n,s]=Ps(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const c=ko((128-n)/5,0,1);e=e+(-.27-e)*c*ko((4-Math.abs(s))/1.5,0,1)}return e}function M3(t,o){const[e,n]=Ps(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ho.x0&&t<=Ho.x1&&o>=Ho.z0&&o<=Ho.z1&&(io(t,o,Fa)||io(t,o,Na)||io(t,o,Qs)||ws(t,o,jn)<=5.5||ws(t,o,pc)<=7.5||ws(t,o,E1)<=6.5||ws(t,o,uc)<=6))}function z3(t,o){if(!M3(t,o))return;let e=Pt(t,o);const[n,s]=A1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(e+=.12*ko((27-n)/2.2,0,1))}const[c,a]=b2(t,o);if(c>=0&&c<=Da&&a>=-2.95&&a<=-1.65&&(e+=.12),io(t,o,Qs)){const[,h]=X0(w3,t,o);if(h>=1.95&&h<=3.25)e+=.28*ko((h-1.95)/1.3,0,1);else if(h>3.25){const u=ko((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function S3(t,o,e=.28){for(const n of M2){const s=t-n.x,c=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=s*a+c*h,g=-s*h+c*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(g)<n.width*.5+e)return!0}return!1}function k3(t,o){if(t<Ho.x0||t>Ho.x1||o<Ho.z0||o>Ho.z1)return!1;let e=!1;const[n,s]=Ps(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&ws(t,o,jn)<=.85&&(e=!0),!e&&(io(t,o,Fa)||io(t,o,Na))&&(e=!0),!e&&io(t,o,Qs)&&(e=!0),!e&&(ws(t,o,uc)<=2.3||ws(t,o,pc)<=2.75)&&(e=!0);const[c,a]=b2(t,o);if(!e&&c>=-1.5&&c<=Da+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=A1(t,o);if(h>=-x2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[g,v]=v3(t,o);if(!(g>=74.7&&g<=78.3)&&g>=.5&&g<=105.5&&Math.abs(v-3.2)<.42||Math.hypot(t-vc[0],o-vc[1])<y2+.35)return!1;for(const[l,i]of I1)if(Math.hypot(t-l,o-i)<.85)return!1;if(io(t,o,x3)||io(t,o,b3)||io(t,o,y3)||S3(t,o))return!1;for(const[l,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,r=o-i,p=f*xs.ax+r*xs.az,w=-f*xs.az+r*xs.ax;if(Math.abs(p)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Ar[0],o-Ar[1])<.48)}const y1=93.6,r1=y1-Dc.end,Ne=-.27,i1=-Dc.across[0],Qn=Dc.risers.map(t=>y1-t),La=71.7,Ba=123;function Ea(t,o){return o<i1?Ne*Qn.filter(e=>t>e).length/Qn.length:Ne*ko((t-r1)/Dc.end,0,1)}function P3(t,o){const[e,n]=Ps(t,o);return e>=La&&e<=Ba&&Math.abs(n)<=.95?Ea(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Ne:z3(t,o)}function A3(t,o){const[e,n]=Ps(t,o);return e>=64&&e<=Ba+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||k3(t,o)}function Qc(t,o){const[e,n]=He(t,o);return{x:e,z:n}}const E3=[[26,-.45,1.5],[29.7,-.45,1.5]],Tn=Ge(Ra.center,Ra.forward),yn=(t,o)=>pt(Tn,t,o),z2=(t,o)=>X0(Tn,t,o),{beds:I3,openings:T3,doorway:tr,paving:Er}=Il,Ir=[...Er.sections,...E3],Va=Ir.slice(1).flatMap(([t,o,e],n)=>{const[s,c,a]=Ir[n];return s<t?[{a:s,b:t,l:c,r:o,t:a,s:e}]:[]});function Pi(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=z2(t,o),s=.23;if(e<-7.6||e>Ir.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Ra.opening/2-s;const c=Va.find(h=>e<=h.b),a=(e-c.a)/(c.b-c.a);return n>c.l+(c.r-c.l)*a+s&&n<c.t+(c.s-c.t)*a-s}const S2=T3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],c=Ge(o,[n,s]);return{...t,frame:c,mid:Math.hypot(n,s)*t.at}}),Ao=Ge([...Ye.origin],[...Ye.along]),bo=Ye.end,l1=[0,10,18,20.78,22.212226,23.61,29.5,bo],ys=t=>-.88552083*Math.max(0,(t-29.5)/(bo-29.5)),on=(t,o=0)=>pt(Ao,t,o+ys(t)),er=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ye.gate-Ye.ramp.end)/13.2];function Qe(t){const o=Math.max(1,l1.findIndex(e=>e>=t));return er[o-1]+(er[o]-er[o-1])*(t-l1[o-1])/(l1[o]-l1[o-1])}function jc(t,o){const[e,n]=X0(Ao,t,o);return[e,n-ys(e)]}function q3(t,o){const[e,n]=jc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=bo&&Math.abs(n)<=1)return Qe(e)}function _3(t,o){const[e,n]=jc(t,o);if(!(e<-.5||e>bo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>bo-.45?.61:.77)}const G3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,c])=>pt(Ao,s,c)));function D3(t,o){const[e,n]=X0(Ao,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const W3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[c,a]=on(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:c,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),L3=[{s:11.45,c:-2.34,y:2.29,nx:-Ao.ax,nz:-Ao.az},{s:26.68,c:1.04,y:2.03,nx:-Ao.cx,nz:-Ao.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[c,a]=pt(Ao,t,o);return{x:c,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),h1={x0:-186,x1:-117,z0:10,z1:126},j3={x0:-250,x1:-100,z0:-20,z1:140},R3=36.4552,C3=-5.05,[F3,N3]=yn(-1.45,0),[B3,V3]=yn(12,.14),Tr=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...W3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Qc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Qc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Qc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:F3,z:N3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:B3,z:V3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function $3(t){if(!t)return null;const o=t.toUpperCase();return Tr.find(e=>e.id===o)??null}const Gn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},U1={grain:.019,halo:.032,fringe:0,distort:.103},Ai={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function U3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const c=t.get(s);return c?Number(c):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Gn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const o1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function O1(){const t=new _l(new Uint16Array(4),1,1,1);return t.format=Or,t.type=_c,t.needsUpdate=!0,t}const Se={uTime:{value:0},uSunDir:{value:new ht(0,1,0)},uSunColor:{value:new M0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new M0(.8,.6,.4)},uSkyZenith:{value:new M0(.1,.2,.4)},uSkyMid:{value:new M0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new M0(1,.5,.2)},uSkyGround:{value:new M0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:O1()},uProbeB:{value:O1()},uProbeC:{value:O1()},uProbeD:{value:O1()},uProbeOrigin:{value:new ht(0,0,0)},uProbeSize:{value:new ht(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ss(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ss(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ss(0,0,-100,1))},uGroundBounce:{value:new M0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ss(0,0,0,0))},uSkyWarm:{value:0}},ei=new Co;ei.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3));ei.setAttribute("uv",new Xe([0,0,2,0,0,2],2));const O3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",L1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,H3=new Gl(-1,1,1,-1,0,1),k2=new Hr,oi=new Te(ei,void 0);oi.frustumCulled=!1;k2.add(oi);function Ys(t,o,e={}){return new Yr({vertexShader:O3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Xs(t,o,e){oi.material=o,t.setRenderTarget(e),t.render(k2,H3)}function nn(t,o,e={}){return new l2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:_c,format:Or,minFilter:P1,magFilter:P1,depthBuffer:!1,generateMipmaps:!1,...e})}const Y3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${L1}
vec3 vp(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, vUv);
  vec3 P = vp(vUv);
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
      vec3 S0 = vp(vUv + off);
      vec3 S1 = vp(vUv - off);
      vec3 a = S0 - P; float l0 = length(a); float h0 = dot(a / max(l0, 1e-4), V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = dot(b / max(l1, 1e-4), V);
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
}`,X3=`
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
}`;class K3{constructor(o,e){G0(this,"rt");G0(this,"tmp");G0(this,"gtao");G0(this,"blur");G0(this,"frame",0);this.rt=nn(o,e,{type:zr}),this.tmp=nn(o,e,{type:zr}),this.gtao=Ys(Y3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new go},uProj:{value:new go},uRes:{value:new co(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ys(X3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new co(1/o,1/e)},uProjInv:{value:new go}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const c=this.gtao.uniforms;c.tDepth.value=n,c.tG.value=s,c.uProjInv.value.copy(e.projectionMatrixInverse),c.uProj.value.copy(e.projectionMatrix),c.uFrame.value=this.frame++%16,Xs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Xs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Z3=`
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
}`,J3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Q3{constructor(o,e){G0(this,"down",[]);G0(this,"up",[]);G0(this,"downMat");G0(this,"upMat");G0(this,"levels",5);this.downMat=Ys(Z3,{tSrc:{value:null},uTexel:{value:new co},uClamp:{value:40}}),this.upMat=Ys(J3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new co},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(nn(o/s,e/s)),this.up.push(nn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let c=e,a=n,h=s;for(let d=0;d<this.levels;d++)this.downMat.uniforms.tSrc.value=c,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Xs(o,this.downMat,this.down[d]),c=this.down[d].texture,a=this.down[d].width,h=this.down[d].height;let u=this.down[this.levels-1].texture,g=this.down[this.levels-1].width,v=this.down[this.levels-1].height;for(let d=this.levels-1;d>=0;d--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[d].texture,this.upMat.uniforms.uTexel.value.set(1/g,1/v),this.upMat.uniforms.uMix.value=d===this.levels-1?0:.85,Xs(o,this.upMat,this.up[d]),u=this.up[d].texture,g=this.up[d].width,v=this.up[d].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const t5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${L1}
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
  float dep = 1.0;
  if (uShaft > 0.0 || uHazeCol.a > 0.0 || uLocalDaylight) dep = texture2D(tDepth, vUv).r;
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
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
    float z2 = -perspectiveDepthToViewZ(dep, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  // IMG_2196 / 2286 / 2540. Anchor the provisional daylight footprint to
  // actual surfaces. Carry it in spare alpha, leaving metered HDR untouched.
  float weight = 1.0;
  if (uLocalDaylight) {
    weight = 0.0;
    if (isSky < 0.5 && dep > 0.0 && dep < 0.99999) {
      vec4 h = uClipToCourt * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
      if (h.w > 1e-6) {
        // In the ramp frame the opening reaches the sign wall (+6.8 m)
        // and the recessed garden facade (+8.6 m across). Keep the
        // original shoulder on the approach and round the far corners.
        vec3 site = h.xyz / h.w;
        vec2 ramp = vec2(-0.85866534, 0.51253667);
        vec2 lane = vec2(dot(site.xz, ramp), dot(site.xz, vec2(-ramp.y, ramp.x)));
        // Above the west lawn the sun also reaches the set-back upper
        // storey, while the lane behind the plaques stays shaded at grade.
        float west = smoothstep(0.85, 3.25, site.y) * (1.0 - smoothstep(0.5, 4.5, lane.y));
        vec2 nearest = clamp(lane, vec2(0.0, -2.2), vec2(3.9 + 4.9 * west, 5.65));
        weight = 1.0 - smoothstep(3.1, 7.0, length(lane - nearest));
      }
    }
  }
  gl_FragColor = vec4(c, weight);
}`,e5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${L1}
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
  vec4 hdr = texture2D(tHdr, uv);
  vec3 raw = hdr.rgb;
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
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.15 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  // Provisional clear midday sky exposure is constant along the walk.
  // Never infer the sky's brightness from the eye or a far-plane position.
  float court = uCourt * mix(clamp(hdr.a, 0.0, 1.0), 0.82, skyW);
  if (court > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, court) * exp2(1.55 * court * sunlit);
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
  outc *= mix(fall, 1.0, court);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,o5=`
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
}`;class s5{constructor(o,e){G0(this,"merged");G0(this,"ldr");G0(this,"fxaa");G0(this,"merge");G0(this,"comp");this.merged=nn(o,e,{generateMipmaps:!0,minFilter:Wl}),this.ldr=nn(o,e,{type:zr}),this.fxaa=Ys(o5,{tSrc:{value:null},uRes:{value:new co(o,e)}}),this.merge=Ys(t5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new go},uShaftRes:{value:new co(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ss(0,0,0,0)},uGRes:{value:new co(o,e)}}),this.comp=Ys(e5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new co(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:U1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:U1.halo},uFringe:{value:U1.fringe},uDistort:{value:U1.distort},uAutoExp:{value:1},uSunUV:{value:new ht},uSunCol:{value:new M0},uFlare:{value:1},uGlare:{value:new ht},uWarm:Se.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,c,a,h,u,g,v=!1){const d=this.merge.uniforms;d.tDepth.value=h??null,d.uLocalDaylight.value=!!(v&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof Dl)&&!o.xr.isPresenting),u&&d.uLocalDaylight.value&&d.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(d.uNear.value=u.near,d.uFar.value=u.far),g&&d.uShaftRes.value.copy(g),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=c,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=c?1:0,d.uSSR.value=a?1:0,Xs(o,this.merge,this.merged)}finish(o,e,n,s,c){const a=this.comp.uniforms;a.uSunUV.value.copy(c.sunUV),a.uSunCol.value.copy(c.sunCol),a.uFlare.value=c.flare,c.glare?a.uGlare.value.copy(c.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=c.gbuf,a.uCourt.value=c.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=c.ev,a.uBodycam.value=c.bodycam,a.uSharp.value=c.sharp,a.uGrain.value=c.grain,a.uTime.value=c.time,a.uTone.value=c.tone,a.uAutoExp.value=c.auto?1:0,Xs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Xs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const n5=`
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
}`;class a5{constructor(){G0(this,"a",nn(1,1));G0(this,"b",nn(1,1));G0(this,"mat");G0(this,"first",1);this.mat=Ys(n5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new co(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,c,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(c,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Xs(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const po={segments:24,rectangles:8,mats:4,air:4};function $a(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ga(t){return{value:Array.from({length:t},()=>new ss(0,0,0,0))}}function H1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function c5(t){const o=H1(t,"section"),e=new Map;let n=0,s=0,c=0;for(const w of o.values()){e.set(w.id,H1(w.lanes,w.id+" lane")),H1(w.rectangles,w.id+" rectangle"),H1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}s+=w.rectangles.length,c+=w.mats.length}$a("lane segments",n,po.segments),$a("rectangles",s,po.rectangles),$a("mats",c,po.mats);const a=ga(po.segments),h=ga(po.segments),u=ga(po.rectangles),g=ga(po.rectangles),v=ga(po.rectangles),d=ga(po.mats),l={value:new ss(0,0,0,0)};let i=0,f=0,r=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,T]=z.pts[S],E=Math.hypot(A-M,T-k);if(!(E>0&&Number.isFinite(E)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[i].set(M,k,A,T),h.value[i++].set(z.hw,z.front,y,z.kind),y+=E}}for(const x of w.rectangles)u.value[f].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),g.value[f].set(x.a0,x.a1,x.c0,x.c1),v.value[f++].set(x.kind,x.y,0,0);for(const x of w.mats)d.value[r].set(x.x,x.z,x.along,x.angle),l.value.setComponent(r++,x.across)}function p(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new ss(...z[x],...z[x+1])}}return{segment:p,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:g,uRectC:v,uMatA:d,uMatAcross:l}}}const r5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${po.air}]; uniform vec4 uAirB[${po.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${L1}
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
  for (int i = 0; i < ${po.air}; i++) {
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
  for (int i = 0; i < ${po.air}; i++) {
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
}`;class i5{constructor(o,e,n,s){G0(this,"rt");G0(this,"mat");G0(this,"frame",0);G0(this,"invVP",new go);$a("shaft air boxes",s.length,po.air),this.rt=nn(o,e);const c=Array.from({length:po.air},()=>new ss),a=Array.from({length:po.air},()=>new ss);s.forEach((h,u)=>{c[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Ys(r5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new go},uCam:{value:new ht},uSunDir:{value:new ht},uSunColor:{value:new M0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:c},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c,a){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(c),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Xs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const l5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${L1}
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
}`;class h5{constructor(o,e,n){G0(this,"rt");G0(this,"mat");G0(this,"frame",0);this.rt=nn(o,e),this.mat=Ys(l5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new go},uProjInv:{value:new go},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=c,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Xs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const f5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class d5{constructor(o,e){G0(this,"renderer");G0(this,"sceneRT");G0(this,"width",2);G0(this,"height",2);G0(this,"preset",Gn.balanced);G0(this,"caps");G0(this,"ao",null);G0(this,"shafts",null);G0(this,"ssr",null);G0(this,"bloom");G0(this,"exposure",new a5);G0(this,"comp");G0(this,"debugMat",Ys(f5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));G0(this,"airs",[]);G0(this,"sun",null);G0(this,"sunColor",new M0(1,1,1));G0(this,"shaftGain",1);G0(this,"flare",1);G0(this,"glareWorld",null);G0(this,"glareAmt",0);G0(this,"glareV",new ht);G0(this,"hazeDensity",.03);G0(this,"hazeScale",1.1);G0(this,"preRender",[]);G0(this,"debug",null);G0(this,"fixedExposure",null);G0(this,"viewEV",0);G0(this,"sunUV",new ht);G0(this,"sunTmp",new ht);G0(this,"camera",null);G0(this,"shaftResV",new co(1,1));this.settings=e;const n=new Ll({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=jl,n.outputColorSpace=Rl,n.shadowMap.enabled=!0,n.shadowMap.type=Cl,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),c=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:c,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:c?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Se.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let c=o*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(c*a)))*s;c=Math.max(2,Math.round(c*u)),a=Math.max(2,Math.round(a*u)),!(c===this.width&&a===this.height&&this.sceneRT)&&(this.width=c,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(c,a,!1),this.build())}build(){var g,v,d,l;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(g=this.sceneRT)==null||g.dispose();const c=new Fl(o,e);c.type=Nl,this.sceneRT=new l2(o,e,{type:_c,format:Or,count:2,samples:s,minFilter:P1,magFilter:P1,depthBuffer:!0,depthTexture:c,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((v=this.ao)==null||v.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new K3(i,f)}(d=this.shafts)==null||d.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new i5(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new h5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new Q3(o,e),this.comp?this.comp.resize(o,e):this.comp=new s5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,c=this.settings();for(const l of this.preRender)l(s,o,e);this.camera=e,Se.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let g=null;this.ao&&c.ao&&(this.ao.render(s,e,a,u),g=this.ao.rt.texture);let v=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(v=this.shafts.rt.texture);let d=null;this.ssr&&c.reflections&&(this.ssr.render(s,e,h,a,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,g,v,d,a,e,this.shaftRes(),this.courtEnabled(c)),this.finishFrom(this.comp.merged.texture,n,c),s.setRenderTarget(null)}finishFrom(o,e,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const c=this.debugMat.uniforms;let a=o;c.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,c.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,c.uMode.value=2,c.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],c.uMode.value=2,c.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,c.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,c.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,c.uMode.value=2,c.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],c.uMode.value=2,c.uScale.value=.3),c.tSrc.value=a,Xs(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const c=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=c.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ht(0,0,-1).applyQuaternion(this.camera.quaternion).dot(c)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const c=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new ht(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(c.x)<.95&&Math.abs(c.y)<.95&&this.glareV.set(c.x*.5+.5,c.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const d of this.preRender)d(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const c=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,e,c,h),u=this.ao.rt.texture);let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,c,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let v=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,c,h),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,g,v,c,e,this.shaftRes(),this.courtEnabled(s)),this.comp.merged.texture}}const tn=Math.PI/180;function p5(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,c=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*tn,h=(c+1.915*Math.sin(a)+.02*Math.sin(2*a))*tn,u=(23.439-4e-7*s)*tn,g=Math.asin(Math.sin(u)*Math.sin(h)),v=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+e)*tn-v,i=o*tn,f=Math.sin(i)*Math.sin(g)+Math.cos(i)*Math.cos(g)*Math.cos(l),r=Math.asin(f),p=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(i)-Math.tan(g)*Math.cos(i))+Math.PI;return{elevation:r/tn,azimuth:(p/tn%360+360)%360}}function u5(t){const o=t.elevation*tn,e=t.azimuth*tn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function m5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*tn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),c=Math.max(...s);return[s[0]/c,s[1]/c,s[2]/c]}const v5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ja={el:NaN,az:NaN},Wn={el:NaN,az:NaN};function Ei(t){const o=v5[t],e=p5(new Date(o.when),R3,C3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Wn.el)&&Number.isFinite(Wn.az)&&(e.elevation=Wn.el,e.azimuth=Wn.az),Number.isFinite(ja.el)&&(e.elevation=ja.el),Number.isFinite(ja.az)&&(e.azimuth=ja.az);const n=u5(e),s=new ht(n[0],n[1],n[2]).normalize(),c=m5(t==="golden"?Math.min(e.elevation,Se.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new M0(c[0],c[1],c[2]);return Se.uSunDir.value.copy(s),Se.uSunColor.value.copy(a),Se.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Se.uSkyHorizon.value.setRGB(...o.horizon),Se.uSkyMid.value.setRGB(...o.mid),Se.uSkyZenith.value.setRGB(...o.zenith),Se.uSkyGlow.value.setRGB(...o.glow),Se.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const g5=`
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
}`,w5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ii=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${g5}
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
}`;function Ti(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Ii:Ii.replace("layout(location = 1) out highp vec4 gNormal;","");return new Yr({vertexShader:w5,fragmentShader:n,defines:e,uniforms:{uSunDir:Se.uSunDir,uSunColor:Se.uSunColor,uSkyHorizon:Se.uSkyHorizon,uSkyMid:Se.uSkyMid,uSkyGain:t?Se.uSkyGain:{value:1},uExpTex:Se.uExpTex,uSkyZenith:Se.uSkyZenith,uSkyGlow:Se.uSkyGlow,uSkyGround:Se.uSkyGround,uSkyWarm:Se.uSkyWarm,uDisc:{value:60}},side:Ul,depthWrite:!1,depthTest:!1,toneMapped:!1})}class x5{constructor(o){G0(this,"dome");G0(this,"cubeRT");G0(this,"cubeCam");G0(this,"capScene",new Hr);G0(this,"pmrem");G0(this,"envRT",null);this.renderer=o;const e=new Is(1,3);this.dome=new Te(e,Ti(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Te(e,Ti(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Bl(128,{type:_c,generateMipmaps:!1}),this.cubeCam=new Vl(.1,10,this.cubeRT),this.pmrem=new $l(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class ze{constructor(){G0(this,"pos",[]);G0(this,"nor",[]);G0(this,"uv",[]);G0(this,"idx",[]);G0(this,"seeds",[]);G0(this,"seed",0);G0(this,"extra",{});G0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,c){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],g=c&&c[h]?c[h]:new Array(u).fill(0);for(let v=0;v<u;v++)this.extra[h].push(g[v])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,c=0,a=0,h){const u=da(o,e,s),g=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),v=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=this.vertex(o,u,c,a,h),l=this.vertex(e,u,c+g,a,h),i=this.vertex(n,u,c+g,a+v,h),f=this.vertex(s,u,c,a+v,h);this.tri(d,l,i),this.tri(d,i,f)}quadUV(o,e,n,s,c,a,h,u){const g=da(o,e,s),v=this.vertex(o,g,c[0],c[1]),d=this.vertex(e,g,a[0],a[1]),l=this.vertex(n,g,h[0],h[1]),i=this.vertex(s,g,u[0],u[1]);this.tri(v,d,l),this.tri(v,l,i)}box(o,e,n,s,c,a){this.quad([o,e,a],[s,e,a],[s,c,a],[o,c,a],o,e),this.quad([s,e,n],[o,e,n],[o,c,n],[s,c,n],-s,e),this.quad([s,e,a],[s,e,n],[s,c,n],[s,c,a],a,e),this.quad([o,e,n],[o,e,a],[o,c,a],[o,c,n],-n,e),this.quad([o,c,a],[s,c,a],[s,c,n],[o,c,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,c,a,h,u){const g=-s,v=n,d=c/2,l=a/2,i=(x,z)=>[o+n*x+g*z,e+s*x+v*z],f=i(-d,-l),r=i(d,-l),p=i(d,l),w=i(-d,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(r,f),b(p,r),b(w,p),b(f,w),this.quad([f[0],u,f[1]],[w[0],u,w[1]],[p[0],u,p[1]],[r[0],u,r[1]],0,0)}horizontal(o,e,n=!0,s,c=[]){const a=[...o];for(const l of c)a.push(...l);const h=o.map(l=>new co(l[0],l[1])),u=c.map(l=>l.map(i=>new co(i[0],i[1]))),g=D1.triangulateShape(h,u),v=n?[0,1,0]:[0,-1,0],d=this.vertexCount;for(const l of a){const i=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],v,i[0],i[1])}for(const l of g){const i=a[l[0]],f=a[l[1]],r=a[l[2]];(f[0]-i[0])*(r[1]-i[1])-(f[1]-i[1])*(r[0]-i[0])<0===n?this.tri(d+l[0],d+l[1],d+l[2]):this.tri(d+l[0],d+l[2],d+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Co;o.setAttribute("position",new Xe(this.pos,3)),o.setAttribute("normal",new Xe(this.nor,3)),o.setAttribute("uv",new Xe(this.uv,2)),o.setAttribute("aSeed",new Xe(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Xe(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new h2(this.idx,1):new f2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function da(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],c=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let g=s*u-c*h,v=c*a-n*u,d=n*h-s*a;const l=Math.hypot(g,v,d)||1;return g/=l,v/=l,d/=l,[g,v,d]}const b5=`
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
#define PILOT_RECEIVER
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
`,y5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function P2(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=$o.awnings.find(l=>l.id===o),n=qc.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,c]=t?[...e.wall].reverse():e.wall,a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),g=n+e.height+e.drop,v=t?e.depth:Math.min(1.85,e.depth),d=g-e.drop*v/e.depth;return{start:`vec2(${s.map(i0).join(",")})`,along:`vec2(${i0(a/u)},${i0(h/u)})`,width:i0(u),top:i0(g),reach:i0(v),lip:i0(d)}}const wa=P2(!0),xa=P2(!1),M5=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The two wall runs are parallel but the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<3. || wp.x< -188. || wp.x> -174. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  vec2 start = west ? ${wa.start} : ${xa.start};
  vec2 along = west ? ${wa.along} : ${xa.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${wa.width} : ${xa.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${wa.top} : ${xa.top};
  float lip = west ? ${wa.lip} : ${xa.lip};
  float reach = west ? ${wa.reach} : ${xa.reach};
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
`,z5=`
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
  #ifdef ELENA_BARK
    // IMG_3170. The pale flagstones return light to the trunk on the
    // flower side. The provisional fill falls off at soil and crown.
    if (vPUv.x < -1.5) {
      vec2 fromPath = vec2(northAxis.y,-northAxis.x);
      float openFace = max(0.,.81*dot(nWorld.xz,fromPath)-.58*nWorld.y);
      float reach = smoothstep(.08,.63,vPWorld.y)*(1.-smoothstep(2.3,3.8,vPWorld.y));
      // IMG_2974 and IMG_3170. The trunk and branches face open lawn
      // on one side and the shaded entrance on the other. Keep the
      // low sun response while turning the midday fill toward the path.
      float highSky = smoothstep(.15,.69,uSunDir.y);
      float fromLawn = max(0.,-dot(nWorld.xz,northAxis));
      float reflected = mix(.55+.45*openFace,.37+.71*openFace+.20*fromLawn,highSky);
      iblIrradiance += laneSky*reach*reflected*(1.5+6.8*highSky);
    }
  #endif
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_3169, 3170. The gate hides the lane's white walls from
    // its own outer face. Keep the lane return on the inside only.
    float gardenFace = smoothstep(.35,.90,-dot(vPNormal.xz,northAxis))
      *smoothstep(7.8,9.9,station)*(1.-smoothstep(11.,11.8,station));
    lane *= 1.-.91*gardenFace;
  #endif
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_SHUTTER)
    // IMG_2461. Light returned from the opposite white wall reaches
    // the plaster behind the reja and the outer edges of the slats.
    // Keep the underside of the sill and deep shutter gaps in shade.
    if (station>27.1 && station<31. && vPWorld.y<3.75) {
      vec2 westAxis = vec2(-northAxis.y,northAxis.x);
      float bay = (1.-smoothstep(.62,1.92,abs(station-29.04)))
        *(1.-smoothstep(.25,.59,abs(dot(lanePos,westAxis)-1.94)))
        *smoothstep(.32,1.49,vPWorld.y)*(1.-smoothstep(2.46,3.75,vPWorld.y));
      float faceLight = max(0.,.84*dot(nWorld.xz,-westAxis)+.54*nWorld.y);
      #ifdef ELENA_SHUTTER
        // The backing marker interpolates between vertices. Separate it from
        // the tile markers (-2 and -3) and the nonnegative blade seeds.
        faceLight *= abs(vPSeed+1.) < .5 ? .1 : ps.ao;
      #endif
      iblIrradiance += laneSky*bay*faceLight*(6.+38.*smoothstep(.15,.71,uSunDir.y));
    }
  #endif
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
    vec2 footPos = vec2(${To.foot.join(",")});
    vec2 climb = normalize(vec2(${To.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${To.foot.join(",")});
      vec2 up = normalize(vec2(${To.toward.join(",")}) - foot);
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
    // IMG_2463/2464. Estimate soft return from the white planter lip
    // on the shaded outer leaves. Fade below the crest and before
    // the separate corner by the gate. Keep the opaque centre dark.
    if (ps.trans > 0. && vPWorld.y > .50 && vPWorld.y < 1.08 && uSunDir.y > .32) {
      vec2 foot = vec2(${To.foot.join(",")});
      vec2 up = normalize(vec2(${To.toward.join(",")}) - foot);
      vec2 toLane = vec2(up.y,-up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float face = smoothstep(-6.88,-6.20,along)*(1.-smoothstep(-5.66,-4.56,along))
        *smoothstep(.74,.85,depth)*(1.-smoothstep(.92,1.16,depth))
        *smoothstep(.50,.72,vPWorld.y)*(1.-smoothstep(.82,1.08,vPWorld.y));
      float facing = .8*dot(nWorld.xz,toLane)-.6*nWorld.y;
      float diffuse = .32+.68*max(facing,-ps.trans*facing);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*face*diffuse*shade*(3.*ps.trans);
    }
    // IMG_2464/2265. Across the walk, the white rims return
    // daylight to exposed tips below the wall climber. Fade back
    // to the shaded bases and before the low cut next to the lamp.
    if (ps.trans > 0. && vPWorld.y > .20 && vPWorld.y < 1.02 && uSunDir.y > .32) {
      vec2 foot = vec2(${To.foot.join(",")});
      vec2 up = normalize(vec2(${To.toward.join(",")}) - foot);
      vec2 toLane = vec2(-up.y,up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float front = smoothstep(-7.47,-6.64,along)*(1.-smoothstep(-4.76,-3.97,along))
        *smoothstep(.88,.99,depth)*(1.-smoothstep(1.12,1.37,depth))
        *smoothstep(.20,.43,vPWorld.y)*(1.-smoothstep(.79,1.02,vPWorld.y));
      float facing = .94*dot(nWorld.xz,toLane)-.34*nWorld.y;
      float diffuse = max(facing,-ps.trans*facing);
      float tip = smoothstep(.12,.87,vPUv.y);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*front*shade*tip*diffuse*diffuse*(3.6*ps.trans);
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
      vec2 origin = vec2(${Fn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Fn.axis.along.join(",")}));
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
  // No cross-wall cuts the path at station 2.8. Let reflected sky
  // fade over the approach at low sun. Widen the penumbra towards
  // the open end, keeping the jambs and photo light unchanged.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  // IMG_3170. The reverse view shows a continuous band of open sky
  // along the approach from the grass to the gate.
  // Broaden the lateral fade as the path leaves the two white piers.
  float oldSpread = lowSun*(1.-smoothstep(1.,7.,station));
  float oldLawn = smoothstep(.81,2.8,station)*smoothstep(2.8-8.8*lowSun,7.,station)
    *(1.-smoothstep(9.8,11.2,station))*(1.-smoothstep(1.8,3.7+2.4*oldSpread,lateral))
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  // Keep the full deck envelope and its westward return unchanged.
  float approachMix = smoothstep(-168.25,-166.95,vPWorld.x);
  // IMG_3170. The left gate pier meets a recessed house corner.
  // Keep the extra courtyard return off the two walls behind that
  // corner. The low plaster in front still faces the sunlit paving.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float outsidePier = 1.-smoothstep(-3.75,-3.43,offsetFromGate);
  float behindPier = smoothstep(10.83,10.97,station);
  #ifdef ELENA_JAMB
    // The recessed house downpipe projects through the wall fade.
    // Shade it with the wall, clear of the gate wing and utility box.
    float pipeBand = 1.-smoothstep(.13,.15,abs(offsetFromGate+4.03));
    behindPier = max(behindPier,pipeBand*smoothstep(10.64,10.78,station));
  #endif
  approachMix *= 1.-outsidePier*behindPier;
  float openEnd = 1.-smoothstep(6.4,12.3,station);
  // IMG_3170. The stone and flush iron covers share the lawn's shade.
  // At grazing sun, spread the estimated floor return across the fork
  // to the start of the open-end taper. Keep the pool link clear to .80 m.
  float gateReach = 3.35;
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    gateReach = mix(3.35,6.4,lowSun);
  #elif defined(ELENA_FITTING)
    // The outer cover and its unpatterned rim sit within 5 mm of grade
    // at station 4.20, offset -1.11. The other cover is past 6.4 m.
    if (abs(vPWorld.y)<.006 && abs(station-4.20)<.35 && abs(offsetFromGate+1.11)<.35)
      gateReach = mix(3.35,6.4,lowSun);
  #endif
  float gateBand = smoothstep(.81,gateReach,station)*(1.-smoothstep(10.15,12.9,station));
  float lawn = gateBand*smoothstep(1.15-6.2*lowSun,7.6,station)
    *(1.-smoothstep(1.56,3.7+2.4*openEnd,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  // IMG_3170. The outer side of the white bed faces turf, away
  // from the pale stone. At grazing incidence the west lawn returns
  // less light than the open path. Provisional ground cosine and
  // spread of scattered skylight. Preserve the high-sky response.
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    // Ground only. Leave the 1.11 m stone half-width, widened nose,
    // pool link with its stone margin, and gate threshold untouched.
    float stoneEdge = 1.11+.43*smoothstep(5.15,6.5,station);
    float westTurf = smoothstep(stoneEdge,2.85,offsetFromGate)
      *smoothstep(1.17,3.1,station)*(1.-smoothstep(9.25,10.42,station));
    lawn *= 1.-westTurf*lowSun*(1.-max(0.,uSunDir.y));
  #elif defined(ELENA_JAMB)
    // addGateBed spans stations 6.94 to 10.50. Wrap the return
    // around its rounded toe, keeping the path-facing side bright.
    float gateBed = smoothstep(6.84,6.94,station)*(1.-smoothstep(10.50,10.61,station))
      *smoothstep(1.14,1.20,offsetFromGate)*(1.-smoothstep(1.85,1.95,offsetFromGate))
      *(1.-smoothstep(.50,.56,vPWorld.y));
    float outerFace = max(0.,dot(vPNormal.xz,vec2(-.88253,.47025)));
    lawn *= 1.-gateBed*outerFace*lowSun*(1.-max(0.,uSunDir.y));
  #endif
  float facingSun=max(0.,dot(nWorld,uSunDir));
  #ifdef ELENA_BARK
    // IMG_3170. Only the leaning yucca has negative radial UVs. At
    // low sun the light reflected by horizontal lawn and stone is
    // limited by grazing incidence there, even on a sun-facing bole.
    // Provisional transition to the existing high-sky approximation.
    if (vPUv.x < -1.5) facingSun *= mix(1.,max(0.,uSunDir.y),lowSun);
  #endif
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // The outward face sees a strip of stone and the larger opening
    // below. Do not count the full gateway return a second time.
    lawn *= 1.-.68*gardenFace;
  #endif
  iblIrradiance += laneSky*mix(oldLawn*(8.+17.*facingSun),lawn*(7.3+14.*facingSun),approachMix);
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
  #if defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
    // The yucca fan and outer bracts see open sky above the short
    // wall. Weight the estimated fill towards the upward-facing tips.
    float gateLight=smoothstep(-1.,3.,station)*(1.-smoothstep(10.,13.,station))
      *smoothstep(-4.,-1.8,offsetFromGate)*(1.-smoothstep(3.,5.,offsetFromGate));
    float leafSky=.44+.56*max(0.,nWorld.y);
    iblIrradiance += laneSky*gateLight*leafSky*(1.-.8*facingSun)
      *smoothstep(.08,.6,vPWorld.y)*(6.+3.*lowSun);
  #endif
  // IMG_3169 and 3170. The opening to the pool also illuminates the
  // east return. Use the GATE frame here (the approach axis above is
  // slightly oblique). Provisional sky and opposing limewash return,
  // with occlusion at the wall foot, the two caps and recessed door.
  if (station>-.5 && station<13. && offsetFromGate> -9. && offsetFromGate<6.) {
    vec2 axis=vec2(.470254,.882531);
    vec2 pos=vPWorld.xz-vec2(-159.29062,28.30004);
    float d=-dot(pos,axis), c=dot(pos,vec2(-axis.y,axis.x)), y=vPWorld.y;
    float reach=smoothstep(-.45,.14,d)*(1.-smoothstep(7.8,10.7,d))
      *smoothstep(-8.,-5.,c)*(1.-smoothstep(2.,4.8,c))*(1.-smoothstep(3.9,5.6,y));
    float outward=dot(nWorld.xz,-axis);
    float upward=max(0.,nWorld.y);
    float sky=max(0.,.76*outward+.6*nWorld.y);
    float shade=1.-.82*clamp(g_sunVis,0.,1.)*smoothstep(.0,.3,facingSun);
    float east=1.-smoothstep(-3.8,-.85,c);
    float doorWidth=abs(c+3.182);
    float doorCap=2.006+.077*(1.-pow(min(1.,doorWidth/.523),2.));
    float base=1.-smoothstep(.01,.24,y);
    float flux=(.22+.78*sky)*(6.+9.*east);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
      float lip=(1.-smoothstep(.5,.63,doorWidth))*(1.-smoothstep(.005,.15,doorCap-y))
        *smoothstep(-.025,0.,doorCap-y)*(1.-smoothstep(.24,.33,d));
      float capY=2.486-.151*c*c;
      float arch=(1.-smoothstep(.91,.97,abs(c)))*(1.-smoothstep(.002,.07,capY-y))
        *smoothstep(-.018,.0,capY-y)*(1.-smoothstep(.15,.189,d));
      // Sky occlusion falls off behind the vine and the side bush.
      float branch=length(vec2((c+1.94)*1.14,y-1.68));
      float vine=(1.-smoothstep(.31,1.12,branch))*(1.-smoothstep(.15,.28,d));
      ps.ao *= 1.-.53*vine;
      ps.ao *= 1.-reach*max(.42*base,.42*max(lip,1.48*arch));
      #ifdef ELENA_RAIL
        if (vPSeed>14.5 && vPSeed<15.5) {
          float joint=min(abs(y-.699),min(abs(y-.788),min(abs(y-.149),abs(y-1.826))));
          float recess=1.-smoothstep(.231,.248,d);
          ps.ao *= 1.-recess*(.19+.42*(1.-smoothstep(.0,.027,min(joint,abs(.312-doorWidth)))));
          flux=10.+21.*sky;
        }
      #endif
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA)
      // Light scattered through the upward-facing leaf tips. Preserve
      // the dark interior of the hedge and contact at the soil line.
      flux=(.34+.55*upward+.35*sky)*(.42+.58*smoothstep(.02,.38,y))
        *(5.+11.*east+8.*smoothstep(2.,3.4,y)+6.*smoothstep(5.,7.,d));
    #elif defined(ELENA_CROSSING)
      float wallDist=max(d-.15,1.04-abs(c));
      float bedDist=length(vec2(d-clamp(d,.3,3.60),c-1.775))-.42;
      ps.ao *= 1.-.57*reach*(1.-smoothstep(0.,.32,min(wallDist,bedDist)));
      flux *= .32;
    #else
      flux *= .52;
    #endif
    vec3 openSky=mix(vec3(.89,.97,1.12),vec3(1.12,.84,.63),lowSun);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA) || defined(ELENA_BARK)
      if (lowSun>0.) {
        // IMG_3169/3170. Across the entrance the pale paving and sky
        // form a narrow opening. The gate hedge sees it on its path
        // side and rounded nose, the shrub opposite on the reverse face.
        float pathSide=dot(nWorld.xz,vec2(axis.y,-axis.x));
        #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER)
          float clip=(1.-smoothstep(.39,.57,abs(c-1.775)))
            *smoothstep(.14,.36,d)*(1.-smoothstep(3.76,4.13,d));
          float shrub=(1.-smoothstep(.66,1.14,abs(c+1.94)))
            *smoothstep(.01,.15,d)*(1.-smoothstep(.64,1.23,d));
          float nose=smoothstep(2.94,3.65,d);
          float path=max(0.,mix(c>0. ? pathSide : -pathSide,outward,nose));
          float exposed=smoothstep(.52,1.19,y)*(1.-smoothstep(2.56,3.18,y));
          float tips=smoothstep(1.26,1.77,y)*upward;
          float opening=lowSun*max(clip,shrub)*exposed;
          flux+=opening*ps.trans*(8.*path+11.*tips);
          openSky=mix(openSky,vec3(.94,.98,1.09),opening*.64);
        #else
          // Only the exposed crown and forks of the leaning yucca
          // catch the raking sun. Scale the existing shadowed diffuse
          // term, retaining the real shadow and incidence on each leaf.
          float fan=smoothstep(3.86,4.55,d)*(1.-smoothstep(9.1,9.73,d))
            *(1.-smoothstep(2.65,3.22,abs(c-1.48)))*smoothstep(1.1,3.34,y);
          #ifdef ELENA_BARK
            if (vPUv.x>=-1.5) fan=0.;
          #else
            if (vPUv.x<1.5) fan=0.;
          #endif
          float rim=lowSun*fan;
          reflectedLight.directDiffuse*=1.+.87*rim;
          #ifdef ELENA_YUCCA
            // Open sky reflected on the drooping lower leaves. The
            // thinner blade edges transmit more of the shadowed sun.
            float edge=smoothstep(.29,.485,abs(vPUv.x-2.5));
            float hanging=smoothstep(.34,.89,vPUv.y);
            float towards=max(0.,-dot(nWorld,uSunDir));
            float through=rim*ps.trans*towards*clamp(g_sunVis,0.,1.);
            iblIrradiance+=uSunColor*through*(.15+.85*edge)*10.;
            iblIrradiance+=uBounce*rim*hanging*
              vec3(5.,6.,8.)*(.4+.6*abs(outward));
          #endif
          // A cooler diffuse return from the open side of the lawn
          // keeps the drooping skirts distinct from the lit outer tips.
          flux+=rim*(5.*max(0.,outward)+3.*max(0.,pathSide));
          openSky=mix(openSky,vec3(.84,.98,1.23),.77*rim);
        #endif
      }
    #endif
    iblIrradiance += openSky*uBounce*flux*reach*shade;
  }
  // In the open garden the directional term has to compete with
  // both sky and a white reflected horizon. Keep the real sun vector,
  // shadow map and cosine on each surface. No fill on covered floors.
  float openingLight=smoothstep(-4.,.4,station)*(1.-smoothstep(10.8,12.6,station))
    *smoothstep(-10.,-6.,offsetFromGate)*(1.-smoothstep(13.,19.,offsetFromGate));
  if (openingLight>0.) {
    reflectedLight.directDiffuse *= 1.+openingLight*(1.55+.82*lowSun);
    float hemisphere=.42+.58*nWorld.y;
    vec3 openTint=mix(vec3(.82,.95,1.22),vec3(1.04,.88,.75),lowSun);
    float eastWall=1.-smoothstep(-4.2,-2.,offsetFromGate);
    float above=smoothstep(.04,1.25,vPWorld.y);
    float returnFlux=2.6+above*(3.2+10.*eastWall);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
      hemisphere=.5+.5*abs(nWorld.y);
      // Sunlight transmitted through the thick green blades, including
      // the hanging skirts where the visible normal points down.
      float transmission=max(0.,-dot(nWorld,uSunDir))*ps.trans*clamp(g_sunVis,0.,1.);
      iblIrradiance += openingLight*transmission*uSunColor*(12.+10.*lowSun);
    #endif
    iblIrradiance += openTint*uBounce*returnFlux*openingLight*max(.05,hemisphere);
  }
  // IMG_2974/3170. The paving disappears between the houses but sky
  // remains visible over the passage. Include the actual end wall at
  // station 44.4 and the east return above the two small entrances.
  float laneEnd=smoothstep(31.,40.,station)*(1.-smoothstep(45.,49.,station))
    *(1.-smoothstep(1.9,5.,lateral));
  float eastReturn=smoothstep(9.,11.,station)*(1.-smoothstep(18.,22.,station))
    *smoothstep(-6.4,-4.6,offsetFromGate)*(1.-smoothstep(-2.8,-1.35,offsetFromGate))
    *smoothstep(1.8,3.2,vPWorld.y)*(1.-smoothstep(5.7,6.5,vPWorld.y));
  float slot=smoothstep(12.,15.,station)*(1.-smoothstep(21.,26.,station))
    *(1.-smoothstep(1.2,3.6,lateral))*smoothstep(.02,.44,vPWorld.y);
  vec3 passageSky=mix(vec3(.92,.98,1.12),vec3(1.08,.91,.75),lowSun);
  float skyCosine=.65+.35*nWorld.y;
  iblIrradiance += passageSky*uBounce*skyCosine*
    (slot*(8.+7.*lowSun)+eastReturn*16.+laneEnd*(19.+7.*lowSun));
  // The gallery roof interrupts the broad sky return, even when
  // the direct sun is already hidden by the opposite roofline. Use
  // actual registry edge 20 and the depth and posts of galleryTimber.
  #if defined(ELENA_JAMB) || defined(ELENA_LIME) || defined(ELENA_RAIL)
    if (vPWorld.z>28. && vPWorld.x< -161. && vPWorld.x> -174.) {
      vec2 along=normalize(vec2(3.25,-2.09));
      vec2 normalOut=vec2(along.y,-along.x);
      vec2 delta=vPWorld.xz-vec2(-172.04,37.22);
      float u=dot(delta,along), d=dot(delta,normalOut), y=vPWorld.y;
      float within=smoothstep(-.06,.08,u)*(1.-smoothstep(3.8,3.92,u));
      float room=within*smoothstep(-.04,.0,d)*(1.-smoothstep(1.61,2.03,d))
        *smoothstep(3.21,3.26,y)*(1.-smoothstep(5.43,6.23,y));
      float height=max(.04,5.42-y);
      float depth=max(0.,2.06-d);
      float canopy=depth*inversesqrt(depth*depth+height*height);
      // Directional component of the courtyard return. Trace back to
      // the post plane, not to the horizon. The low sun is nearly
      // parallel to the wall and the adjacent houses screen it.
      float throwX=dot(along,uSunDir.xz)*(.21+.15*lowSun);
      float throwY=.53-.24*lowSun;
      float travel=max(0.,1.922-d);
      float projected=u+throwX*travel;
      float post=abs(mod(projected-.14+.598,1.196)-.598);
      float pillar=(1.-smoothstep(.034,.12+.026*travel,post))
        *smoothstep(-.05,.10,projected)*(1.-smoothstep(3.76,3.94,projected));
      float beamShade=smoothstep(5.16,5.38,y+throwY*travel);
      float corners=1.-smoothstep(.0,.54,min(u,3.87-u));
      float roofShade=room*min(.91,.56*canopy+.27*beamShade+.34*pillar+.18*corners);
      #ifdef ELENA_RAIL
        // IMG_3167. The three louvred fronts still face the bright
        // pool through the rail. Let that component of the indirect
        // light through, retaining the blade self-shadow and dark inset.
        bool louvre=abs(vPSeed-12.)<.5 || abs(vPSeed-14.)<.5;
        if (louvre && abs(u-1.934)<1.65 && d>.023 && d<.071 && y>3.24 && y<5.295) {
          float outward=smoothstep(.40,.84,dot(vPNormal.xz,normalOut));
          roofShade*=1.-.74*outward;
          // Estimate light reflected by the pale patio surfaces. The
          // posts screen part of the return even under the tiled eave.
          iblIrradiance+=laneSky*outward*(1.-.36*pillar)*3.8;
        }
      #endif
      ps.ao *= 1.-roofShade;
      // Projecting beam over the lower doors.
      float under=within*(1.-smoothstep(.14,.26,abs(d-2.02)))
        *smoothstep(2.45,3.05,y)*(1.-smoothstep(3.05,3.08,y));
      float brackets=1.-smoothstep(.04,.114,abs(mod(u+.12*throwX-.14+.895,1.79)-.895));
      ps.ao *= 1.-under*min(.87,.66+.22*brackets);
      // Trim and espalier on the adjacent two bays, IMG_3167. Match
      // the relief to the actual inclined wall, clear of the furniture.
      vec2 q=vPWorld.xz-vec2(-165.46,31.77);
      float bay=dot(q,along), outwards=dot(q,normalOut);
      float surface=1.-smoothstep(.31,.54,abs(outwards));
      float relief=abs(bay-2.276);
      float jamb=1.-smoothstep(.005,.085,abs(relief-1.25));
      float vine=1.-smoothstep(.15,1.28,length(vec2(bay-2.65,(y-3.12)*2.7)));
      float seam=min(abs(y-3.5),min(abs(y-3.713),abs(y-4.106)));
      float band=(1.-smoothstep(.0,.078,seam))*(1.-smoothstep(1.28,1.39,relief));
      float hood=abs(bay+2.186);
      float curve=2.91-.134*hood*hood-y;
      float lip=(1.-smoothstep(.92,1.12,hood))*smoothstep(-.02,0.,curve)*(1.-smoothstep(.01,.14,curve));
      // The espalier stands just proud of the return. Offset the
      // mottled shade with the same sky direction as the gallery.
      vec3 canopyPoint=vPWorld+vec3(along.x*throwX,throwY,along.y*throwX)*.19;
      float stem=vine*smoothstep(.19,.77,.63*vnoise(canopyPoint*7.)+.37*vnoise(canopyPoint*21.));
      float edge=jamb*smoothstep(.45,1.,y)*(1.-smoothstep(3.44,3.56,y));
      ps.ao*=1.-surface*max(max(.47*band,.48*lip),max(.65*stem,.41*edge));
    }
  #endif
  // IMG_3167/3169/3170. The south bank is in open shade, facing a
  // bright sky over the pool. The narrow gate return above misses the
  // patio and the hedge. Estimate the wider opening in world space,
  // keeping the passage, enclosed rooms and covered soffits sheltered.
  if (station>1. && station<13. && offsetFromGate>1. && offsetFromGate<18.) {
    float patio = smoothstep(1.,5.,station)*(1.-smoothstep(11.6,13.,station))
      *smoothstep(1.,3.,offsetFromGate)*(1.-smoothstep(15.6,18.,offsetFromGate));
    float aboveBed = smoothstep(.03,.85,vPWorld.y);
    float outward = dot(nWorld.xz,-northAxis);
    float skyView = max(0.,.73*outward+.60*nWorld.y);
    float direct = smoothstep(0.,.36,facingSun)*clamp(g_sunVis,0.,1.);
    vec3 skyTint = mix(vec3(.78,.92,1.23),vec3(1.24,.82,.48),lowSun);
    float fill = (.23+.77*skyView)*(.56+.44*aboveBed);
    // The hedge and table interrupt light from the courtyard. Their
    // bases receive considerably less of the bright sky than the rims.
    float groundShade = 1.-smoothstep(.47,1.24,vPWorld.y);
    fill *= 1.-.23*groundShade;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The broad opposite frontage is visible above the clipped hedge.
      float plaster = smoothstep(.05,.8,outward)*smoothstep(.015,.25,vPWorld.y);
      fill *= mix(.74,1.75,plaster)*(1.-patioSkyBlocked(vPWorld,vPNormal));
      // IMG_3167/3169. Restrict the low-sun sky/stone split to the
      // outward limewash of the two open bays on edges 24 and 25.
      // The hedge and dining set screen the lower part of the wall.
      // Higher up, cool sky takes over from warm reflected paving.
      if (lowSun>0. && outward>.78) {
        vec2 wall=normalize(vec2(3.71,-2.31));
        vec2 rel=vPWorld.xz-vec2(-165.46,31.77);
        float span=dot(rel,wall), depth=dot(rel,vec2(wall.y,-wall.x));
        float bays=smoothstep(-4.38,-3.73,span)*(1.-smoothstep(3.92,4.53,span))
          *(1.-smoothstep(.26,.46,abs(depth)))*smoothstep(.78,.95,outward);
        float high=smoothstep(.82,4.74,vPWorld.y);
        float clear=lowSun*bays*(1.-direct);
        skyTint=mix(skyTint,vec3(.85,.99,1.23),clear*(.12+.57*high));
        fill*=1.+clear*mix(-.36,.11,high);
      }
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
      // Each hedge shell represents a volume of differently facing leaves.
      fill = (.39+.49*skyView+.28*nWorld.y)*aboveBed*(1.-.46*groundShade);
    #else
      fill = mix(fill,(.52+.55*abs(skyView))*aboveBed,ps.trans);
    #endif
    iblIrradiance += skyTint*uBounce*patio*fill*(1.-.85*direct)*(15.+3.*lowSun);
  }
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
  if (station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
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
      #if defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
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
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // Sky on the outer faces beside the gate. Preserve ground contact,
    // the covered passage, the aperture and the undersides of ledges.
    float flank = approachMix*gateBand*smoothstep(1.65,3.10,lateral)
      *(1.-smoothstep(3.60,6.10,lateral))*(1.-inside);
    flank *= smoothstep(.05,.62,vPWorld.y)*(1.-smoothstep(3.55,5.10,vPWorld.y));
    iblIrradiance += laneSky*flank*(1.-abs(nWorld.y))*(7.5-3.1*lowSun);
  #endif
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
    #if defined(ELENA_JAMB) || defined(ELENA_LANDING) || defined(ELENA_RAIL) || defined(ELENA_FITTING)
      float north = dot(rel,vec2(-axis.y,axis.x));
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
    #endif
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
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
    #ifdef ELENA_JAMB
      // IMG_2537. The north jamb, hatch and shutter surround see the
      // opposite white wall. Return a broad strip of high daylight,
      // tapering into the reveal and leaving the floor and soffit dark.
      float frontage = smoothstep(3.99,4.69,east)*(1.-smoothstep(6.73,7.68,east))
        *smoothstep(1.56,1.63,north)*(1.-smoothstep(1.68,2.35,north))
        *smoothstep(.43,.91,vPWorld.y)*(1.-smoothstep(2.54,3.04,vPWorld.y));
      float inward = max(0.,dot(nWorld.xz,vec2(axis.y,-axis.x)));
      iblIrradiance *= 1.+highSun*frontage*(.56*wallFacing+1.69*inward);
    #elif defined(ELENA_RAIL)
      // Light reaches the shutter fronts more easily than the deep
      // gaps behind them. Keep the shadow on downward-facing edges.
      float shutter = (1.-smoothstep(.439,.47,abs(east-6.55)))
        *smoothstep(1.68,1.76,north)*(1.-smoothstep(1.78,1.84,north))
        *smoothstep(1.38,1.44,vPWorld.y)*(1.-smoothstep(2.44,2.50,vPWorld.y));
      float exposed = smoothstep(-.75,.15,nWorld.y);
      iblIrradiance *= 1.+highSun*shutter*(1.18+2.10*exposed);
    #elif defined(ELENA_FITTING)
      // The small high grille and knob reflect the sides of a deep
      // recess. Bound this provisional sky loss to the rear fittings.
      float fitting = (1.-smoothstep(.39,.47,abs(east-4.78)))
        *smoothstep(2.30,2.48,north)*(1.-smoothstep(2.59,2.62,north))
        *smoothstep(.95,1.12,vPWorld.y)*(1.-smoothstep(2.22,2.45,vPWorld.y));
      pSkyVis *= 1.-.55*highSun*fitting;
    #endif
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    #ifdef ELENA_FITTING
      hardware *= 1.-.75*highSun*fitting;
    #endif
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
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // At grazing incidence the canopy lookup stretches into bands on
      // the side returns of the west arch. Blend towards their estimated
      // average sky fraction as the low sun lines up with the passage.
      if (lowSun > 0. && west > -.5 && west < 1.6 && across < 1.38) {
        vec2 crossHall = vec2(-axis.y,axis.x);
        float parallel = 1.-smoothstep(.03,.23,abs(dot(uSunDir.xz,crossHall)));
        float inward = -dot(vPNormal.xz,crossHall)*sign(dot(rel,crossHall));
        float cheek = smoothstep(.34,.72,inward)*smoothstep(.62,.99,across)
          *(1.-smoothstep(1.23,1.38,across))*smoothstep(-.5,-.29,west)
          *(1.-smoothstep(.95,1.6,west))*smoothstep(.98,1.68,vPWorld.y)
          *(1.-smoothstep(3.15,3.4,vPWorld.y));
        gaps = mix(gaps,.38,.86*lowSun*parallel*cheek);
      }
    #endif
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
  #if defined(ELENA_CROSSING) || defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_2520 and 2202. The narrow open court returns more daylight
    // than the recessed sill and the arch facing into the covered hall.
    // Provisional reach from the west opening. Keep the dark iron and
    // the existing canopy variation, contact shadows and tile reflection.
    if (west > -2.15 && west < 9.30 && across < 1.90 && vPWorld.y < 3.55) {
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
      #ifdef ELENA_CROSSING
        // Pale sky cools the fired clay through the opening between
        // the pots. Fade before the garden beyond the private gate.
        float paving = (1.-smoothstep(.006,.035,abs(vPWorld.y-.40)))
          *smoothstep(.74,.96,nWorld.y)*(1.-smoothstep(.30,.99,across));
        float reach = smoothstep(-2.15,.25,west)*(1.-smoothstep(2.55,4.05,west));
        iblIrradiance *= 1.+vec3(.56,.96,1.18)*paving*reach*highSun;
      #else
        float openWall = smoothstep(.51,1.48,vPWorld.y)
          *(1.-smoothstep(2.62,3.55,vPWorld.y))*(1.-smoothstep(1.62,1.90,across));
        float sideLight = smoothstep(.0,1.45,west)*(1.-smoothstep(3.6,4.4,west));
        float rearLight = smoothstep(7.40,8.85,west)*(1.-smoothstep(9.02,9.30,west));
        float frame = (1.-smoothstep(.22,.47,abs(west+.22)))*max(0.,-dot(nWorld.xz,axis));
        float daylight = (.33*sideLight+.69*rearLight)*(1.-abs(nWorld.y));
        iblIrradiance *= 1.+highSun*openWall*(daylight-.24*frame);
      #endif
    }
  #endif
  #ifdef ELENA_JAMB
    // IMG_2456. The south impost projects 60 mm from the painted
    // face. Shade the underside and the joint immediately below it.
    // Keep the narrow relief fixed to the pier as the viewer turns.
    if (east > -.37 && east < -.28 && vPWorld.y < 1.68) {
      float south = dot(rel,vec2(axis.y,-axis.x));
      float pier = smoothstep(1.59,1.61,south)*(1.-smoothstep(1.94,1.96,south));
      float below = 1.67-vPWorld.y;
      float joint = (1.-smoothstep(.0,.074,below))*smoothstep(-.01,.0,below);
      float face = 1.-smoothstep(.003,.018,abs(east+.30));
      float lip = max(-nWorld.y,0.)*(1.-smoothstep(.001,.006,abs(below)));
      iblIrradiance *= 1.-pier*max(.29*joint*face,.39*lip);
    }
  #endif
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
`;function he(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Ol({...o,clearcoat:1}):new d2(o);return e.shadowSide=Zo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Se.uTime,n.uniforms.uWind=Se.uWind,n.uniforms.uSunDir=Se.uSunDir,n.uniforms.uSunColor=Se.uSunColor,n.uniforms.uBounce=Se.uBounce,n.uniforms.uProbeOn=Se.uProbeOn,n.uniforms.uProbeA=Se.uProbeA,n.uniforms.uProbeB=Se.uProbeB,n.uniforms.uProbeC=Se.uProbeC,n.uniforms.uProbeD=Se.uProbeD,n.uniforms.uProbeOrigin=Se.uProbeOrigin,n.uniforms.uProbeSize=Se.uProbeSize,n.uniforms.uPcss=Se.uPcss,n.uniforms.uFlash=Se.uFlash,n.uniforms.uCoverA=Se.uCoverA,n.uniforms.uCoverB=Se.uCoverB,n.uniforms.uGroundBounce=Se.uGroundBounce,n.uniforms.uSkyWarm=Se.uSkyWarm,t.uniforms)for(const v of Object.keys(t.uniforms))n.uniforms[v]=t.uniforms[v];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${y5}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * (uv.x>1.5 ? .41421356 : .6180339));":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${t.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",c=s||t.key==="painted"||t.key==="timberDark"?M5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${b5}
${c}
${t.surface}`),a=a.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),a=a.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),a=a.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),a=a.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",g=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+z5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+g:g),a=a.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),a=a.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.key==="leaves"?`
       if (vPUv.x>1.5) {
         // IMG_3170. A waxy, cupped surface reflects a narrow patch of
         // visible sky even in the shade. Follow its perturbed normal,
         // attenuating the reflection on the sheltered side of the fold.
         vec3 eye=normalize(vViewPosition);
         vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
         float sheen=1.-smoothstep(.28,.62,material.roughness);
         float sky=smoothstep(.68,.98,ray.y);
         float grazing=1.-clamp(dot(eye,normal),0.,1.);
         float coat=(.032+.21*pow(grazing,4.))*sky*sky*sheen;
         reflectedLight.indirectSpecular*=.51;
         reflectedLight.indirectSpecular+=vec3(6.6,7.2,8.1)*coat*ps.ao*uBounce;
         // Low sunlight catches the pale paving along the run. A gloss
         // lobe towards the sky opening stays visible on turned tips.
         float late=1.-smoothstep(.14,.48,uSunDir.y);
         float tip=smoothstep(.29,.92,vPUv.y);
         float flash=smoothstep(.57,.96,ray.y)*sheen*tip;
         // IMG_3170. The gate strip catches only a sliver of the open
         // sky. Break up the broad reflection along the curved margin.
         vec2 delta=vPWorld.xz-vec2(-159.29062,28.30004);
         float across=dot(delta,vec2(-.882531,.470254));
         float gate=1.-smoothstep(.51,.76,abs(across-1.775));
         float fold=abs(vPUv.x-2.5);
         float roll=smoothstep(.22,.47,fold+.076*sin(vPUv.y*8.+vPSeed*9.));
         float aperture=mix(1.,.20+.42*roll+.12*vPSeed,gate);
         reflectedLight.indirectSpecular+=late*uBounce*ps.ao*aperture*
           (vec3(12.,14.,17.)*coat+vec3(1.3,1.08,.78)*flash*flash);
         reflectedLight.directSpecular*=.75;
       } else { reflectedLight.indirectSpecular*=.3; reflectedLight.directSpecular*=.45; }`:t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Xt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function m(t,o,e){return o+(e-o)*t()}function Me(t,o,e){const[n,s]=He(t,o);return new ht(n,e,s)}const Ke=t=>[t.x,t.y,t.z];function c0(t,o,e,n,s=n,c=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new ht(1,0,0):new ht(0,1,0)).normalize(),u=a.clone().cross(h),g=v=>h.clone().multiplyScalar(Math.cos(v*2*Math.PI/c)).addScaledVector(u,Math.sin(v*2*Math.PI/c));for(let v=0;v<c;v++){const d=g(v),l=g(v+1);if(c>=6&&n>=.01)for(const[i,f,r]of[[o,n,-1],[e,s,1]]){const p=Ke(a.clone().multiplyScalar(r)),w=t.vertex(Ke(i),p,0,0),b=x=>t.vertex(Ke(i.clone().addScaledVector(x,f)),p,x.dot(h)*f,x.dot(u)*f);t.tri(w,b(r>0?d:l),b(r>0?l:d))}t.quad(Ke(o.clone().addScaledVector(d,n)),Ke(o.clone().addScaledVector(l,n)),Ke(e.clone().addScaledVector(l,s)),Ke(e.clone().addScaledVector(d,s)))}}const Pn=(t,o,e)=>new ht(o*Math.cos(t),e,o*Math.sin(t));function Rc(t,o,e,n){function s(u,g,v){e(u,g,.005,.0015,3);const d=t()*.5;for(let l=0;l<11;l++){const i=l*2.4+g.x*.9,f=l%2===0||o>=.75,r=.06+t()*.085,p=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=d+.18*t();f&&n(u.clone().lerp(g,l/10),i,r,p,w,b,x)}if(v&&t()<.34)for(let l=0;l<6;l++)n(g,l*1.047,.044,.03,.055+t()*.029,.025,v)}function c(u,g,v,d,l=0){for(let i=0;i<8;i++){const f=i*2.4+g,r=u.clone().add(Pn(f,d*.58,v*(.34+t()*.31)));e(u,r,.017,.006,5);for(let p=0;p<5;p++){const w=f+p*.91-1.82,b=r.clone().add(Pn(w,d*(.34+t()*.45),v*(.08+t()*.35)));s(r,b,l)}}}function a(u,g,v,d){e(u,g,.026,.017),e(g,v,.018,.009);for(let l=0;l<8;l++){const i=v.clone().lerp(g,t()**2),f=i.clone().add(Pn(2.4*l,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let r=0;r<4;r++)s(f,f.clone().add(Pn(r*1.57,.12+t()*.15,t()*.43-.22)),d)}}function h(u,g,v){e(u,g,.133,.085,9);for(const d of v)e(g,d,.078,.051,9);for(let d=0;d<13;d++){const l=v[d%v.length],i=l.clone().add(Pn(d*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(Pn(d*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,i,.042,.03),e(i,f,.03,.013);for(let r=0;r<12;r++){const p=f.clone().add(Pn(r*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let w=0;w<6;w++)s(p,p.clone().add(Pn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:c,tree:h}}const qi=new ht(0,1,0),Y1=(t,o,e)=>new ht(o*Math.cos(t),e,o*Math.sin(t));function S5(t,o){const e=new rs;e.name="W1-planting";let n=Xt(3090);const s=new ze,c=new ze,a=new ze;function h(p,w,b,x,z,y,S,M=2){const k=Y1(w+Math.PI/2,1,0),A=Y1(w,b,z);s.seed=S;const T=k.clone().multiplyScalar(8e-4);let E=[p.clone().sub(T),p,p.clone().add(T)];for(let G=1;G<=M;G++){const P=G/M,I=p.clone().addScaledVector(A,P).addScaledVector(qi,-y*P*P),_=x*(.035+.965*Math.sin(P*Math.PI)**.64),L=I.clone().addScaledVector(qi,-.24*_),R=[L.clone().addScaledVector(k,-_),I,L.clone().addScaledVector(k,_)];for(let D=0;D<2;D++)s.quadUV(Ke(E[D]),Ke(R[D]),Ke(R[D+1]),Ke(E[D+1]),[D/2,(G-1)/M],[D/2,P],[(D+1)/2,P],[(D+1)/2,(G-1)/M]);E=R}}const{climber:u,shrub:g,tree:v}=Rc(()=>n(),o,(p,w,b,x,z)=>{if(c0(c,p,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&p.y<.69)for(let y=1;y<=6;y++)h(p.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(p,w,b,x,z,y,S)=>{const M=S>.7?.93:p.y>1.55?1.57:1.17;h(p,w,b*M,x*M,z,y*M,S)});for(let p=11.82;p<25.6;p+=.245+n()*.1)g(Me(p,-1.31,.678),p,.59+.19*n(),.22);n=Xt(4094428816);for(const[p,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Me(p,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(Me(p+z*.38,-1.68,.69+w),.62),S=Me(p+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Xt(3092);for(let p=-3;p<=3;p++)u(Me(28.25,-1.76,.68),Me(28.25+p*.18,-1.8,1.46),Me(28.25+p*.41,-1.69,1.87+.17*n()),.91);n=Xt(3685289768);for(const p of[19.13,23.93,24.33]){const w=Me(p,-1.4,1.43+n()*.35);c0(c,Me(p+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Xt(687629809);const d=Me(7.5,-2.03,2.36);c0(a,Me(7.26,-1.85,1.37),d,.165,.121,9);for(let p=0;p<17;p++){const w=p*2.4,b=d.clone().add(Y1(w,.48,.71-p*.056));c0(c,d,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-p*.044,.25+n()*.31,.33+n()*.29,4)}n=Xt(2770714907);for(let p=6.57;p<8.82;p+=.31)g(Me(p,-1.3,1.38),p,.19,.24,.81);n=Xt(724199201);const l=Me(11.84,-1.65,1.31);c0(a,Me(11.82,-1.54,.684),l,.14,.109,9);for(let p=0;p<19;p++){const w=p*2.4,b=.63+.15*n(),x=.95-.032*p;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(Y1(w,b*S,x*S-.38*S*S));if(c0(c,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Xt(1164211280);for(const p of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(Me(p,-1.53,.68),p,(p<14?1.51:.91)+.39*n(),.35,p<13?.81:.91);n=Xt(3090);for(const p of[12.03,12.57,13.07,13.62,14.07])g(Me(p,-1.43,.68),p,1.39+n()*.38,.29);n=Xt(1925033327);const i=Me(13.43,2.26,2.57);v(Me(13.75,2.33,0),i,[Me(13.04,2.37,3.15),Me(13.79,2.13,2.96),Me(13.39,1.76,3.34)]);const f=he({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=Zo;const r=new Te(s.build(),f);r.name="W1-garden",r.castShadow=r.receiveShadow=!0,e.add(r);for(const[p,w,b]of[["W1-bark",c,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new Te(w.build(),b);x.name=p,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof Te&&p.geometry.dispose();f.dispose()},e}const gc=Ge(He(0,0),[22.77,45.73]),oa=(t,o=0)=>pt(gc,t,-o);function qn(t,o){const[e,n]=X0(gc,t,o);return[e,-n]}const _n=t=>.85-.04*ko((t-2)/42,0,1),kn=[1.35,2.8],Ya=kn[0]-.38,wc=t=>{const o=ko((1.56-t)/.56,0,1);return kn[0]-(kn[0]-Ya)*o*o},A2=(t,o)=>Qe(t)-.39*ko((o-1)/4.3,0,1);function k5(t,o){const[e,n]=qn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,c]=jc(t,o);if(s>=wc(c)&&s<=kn[1]&&c>=1&&c<=5.3)return A2(s,c);if(s<=0&&Math.abs(c)<=1)return _n(e)}if(n<=1.85||Ps(t,o)[0]<=2&&e<2)return _n(e)}}function P5(t,o){const[e,n]=qn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=Ps(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[s,c]=jc(t,o);return s<=.05&&Math.abs(c)<.76||s>wc(c)+.2&&s<kn[1]-.2&&c>.65&&c<5.05}const mn=.5,Yn=Os.steps.end+.65;function A5(t,o){const e=[],n=([I,_],L)=>[I,L,_],s=(I,_,L)=>n(pt(t,I,_),L),c=(I,_,L)=>n(pt(o,I,_),L),a=Os.steps.width/2,h=Os.steps.risers[0],u=Os.steps.end,g=qa.planter.ring,v=n(g[5],0),d=n(g[4],0),l=n(g[3],0),i=s(h,-a,0),f=s(u,-a,mn),r=s(Yn,-a,mn),p=s(Yn,a,mn),w=c(Ve.end,Ve.across[1],mn),b=c(Ve.end,1.05,mn),x=[-139.4,mn,99.8],z=[-141.1,0,99.8],y=s(Yn+1.6,-a,0),S=(I,_,L,R)=>e.push([I,_,L],[I,L,R]);S(i,f,x,v),e.push([v,x,d],[d,x,l]),e.push([l,x,b]),S(f,r,z,x),e.push([r,y,z],[z,b,x]);const M=n(on(bo,-1),Qe(bo)),k=34.18,A=n(on(k,-1),Qe(k)),T=n(on(k,-1.45),0);e.push([z,M,b],[z,T,M],[M,T,A]),S(l,b,w,c(.62,Ve.across[1],0));const E=s(u,a,mn),G=s(Yn,1.6,0);S(f,E,p,r),S(r,p,s(Yn+1.6,a,0),y),S(E,p,G,s(h,a,0)),e.push([p,G,s(Yn+1.6,a,0)]);const P=e.map(([I,_,L])=>{const R=_[0]-I[0],D=_[2]-I[2],j=L[0]-I[0],C=L[2]-I[2],F=R*C-D*j,K=_[1]-I[1],st=L[1]-I[1],X=(D*st-K*C)/F,it=(K*j-R*st)/F,rt=Math.hypot(X,1,it),gt=[X/rt,1/rt,it/rt];return{a:I,b:_,c:L,dx:R,dz:D,ex:j,ez:C,det:F,normal:gt}});return{height(I,_){if(!(I<-146||I>-135||_<87||_>102))for(const{a:L,b:R,c:D,dx:j,dz:C,ex:F,ez:K,det:st}of P){const X=((I-L[0])*K-(_-L[2])*F)/st,it=((_-L[2])*j-(I-L[0])*C)/st;if(X>=-1e-8&&it>=-1e-8&&X+it<=1+1e-8)return(1-X-it)*L[1]+X*R[1]+it*D[1]}},draw(I){for(const{a:_,b:L,c:R,det:D,normal:j}of P){const C=F=>I.vertex(F,j,F[0],F[2]);I.tri(C(_),C(D<0?L:R),C(D<0?R:L))}}}}const Rn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],E5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],I5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],T5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],E2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],q5=E5;function _i(t){const[o,e,n,s]=Qr(t);return(c,a,h=0)=>{if(c<o-h||c>n+h||a<e-h||a>s+h)return!1;if(io(c,a,t))return!0;if(h>0){for(let u=0,g=t.length-1;u<t.length;g=u++)if(Jr(c,a,...t[g],...t[u])<h)return!0}return!1}}function I2(t){const o=t.water,e=D1.area(o.map(([s,c])=>new co(s,c)));if(!Number.isFinite(e)||!e||o.some(([s,c],a)=>{const[h,u]=o[(a+1)%o.length],[g,v]=o[(a+2)%o.length];return h===s&&u===c||g===s&&v===c}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:_i(n),apron:_i(t.deck)}}const j1=I2({id:"north",centre:[-176.66,20.09],water:q5,deck:I5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Cc=I2({id:"middle",centre:[-128.57,91.95],water:T5,deck:E2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),_5=j1.wet,G5=Cc.wet;function xc(t,o){return j1.apron(t,o)||Cc.apron(t,o)}function T2(t){function o(n,s){t.beginPath();for(const[c,a]of n)t.lineTo(c,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function D5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=T2(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let c=0;c<8;c++)s(.72+c*.03,"#00000e");t.restore()}let or;const q2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function _2(){if(or)return or;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=T2(o);for(const[a,h,u,g]of[[0,-189,8,j1],[1024,-141,80,Cc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-u*e),o.lineJoin="round",!a){const v=br.surfaces.find(d=>d.id==="north-pool-lawn");n(v.outline,"#004000");for(const d of br.surfaces)if(d.finish==="crazy-paving"){d.outline&&n(d.outline,"#400000");for(const l of d.lines??[]){o.beginPath();for(const[i,f]of l)o.lineTo(i,f);s(d.width,"#400000")}}}D5(o,g),o.restore()}const c=new W1(t);return c.flipY=!1,c.generateMipmaps=!1,c.minFilter=P1,or=c,c}const[sr,Gi]=Po.gateway.points,f1=Ge(Po.lane.from,[Po.lane.to[0]-Po.lane.from[0],Po.lane.to[1]-Po.lane.from[1]]),M1=Ge(sr,[Gi[0]-sr[0],Gi[1]-sr[1]]),G2=-X0(M1,f1.ox,f1.oz)[1]/(M1.cx*f1.ax+M1.cz*f1.az),W0=Ge(pt(f1,G2,0),[M1.cx,M1.cz]),pe=Ge(To.foot,[To.toward[0]-To.foot[0],To.toward[1]-To.foot[1]]),je=.6,Xo=To.end,os=To.risers,{foot:nr,toward:Di}=Os.steps,R1=Ge(nr,[Di[0]-nr[0],Di[1]-nr[1]]),Mo=Ge(Fn.axis.origin,Fn.axis.along),si={id:"elena-south",name:"Calle Elena (south)",pts:[Fn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},ks=Ge(Ve.foot,[Ve.toward[0]-Ve.foot[0],Ve.toward[1]-Ve.foot[1]]),D2=A5(R1,ks),ni=15.8,Ua=[-154.45,99.4],bc=pt(ks,ni,0),ho=Ge(Ua,[bc[0]-Ua[0],bc[1]-Ua[1]]),gs=Math.hypot(bc[0]-Ua[0],bc[1]-Ua[1]),W2={id:"eva-west",name:"Calle Eva",pts:[si.pts[3],Ve.foot,pt(ks,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},L2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ua],hw:.85,front:2.3,walk:[0,99],kind:2},_s=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Po.lane.from,Po.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},si,L2,W2],z0=Ge(uo.frame.origin,uo.frame.along),ms=uo.frame.length,Z0=uo.frame.halfWidth,Y0=uo.level.rise,sn=Y0+2.65,qs=.087,Oa=.94,pa=.94,Xa=uo.doors.map(t=>{const o=Math.max(t.along,uo.level.rampLength+pa+.26+t.width/2),e=t.width/2+.26+pa/2;return{...t,along:o,bays:[o-e,o+e]}});function qr(t,o,e=0){return Math.abs(o)<=Z0+Oa-e&&Xa.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<pa/2-e))}const X1=c1.points.map(([t,o])=>X0(z0,t,o)),ro={a0:ms,a1:(X1[0][0]+X1[1][0])/2,hw:Math.abs(X1[0][1]-X1[1][1])/2},W5={a0:-1.6},qo={a0:ro.a1,a1:ro.a1+5,hw:1.7,path:.95},xo=Ge([-170.75,68.45],[.3,.954]),Ts=1.15,es=7.4,Je=1.45,Ls=je+2.85,_r=[-176.66,20.09],Gr=[-128.57,91.95],L5=-.16,We={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ts=[{id:"walk-apron",f:z0,a0:W5.a0,a1:.02,c0:-Z0,c1:Z0,kind:1,y:0},{id:"walkway",f:z0,a0:0,a1:ms,c0:-Z0,c1:Z0,kind:2,y:Y0},{id:"walk-court",f:z0,a0:ro.a0,a1:ro.a1,c0:-ro.hw,c1:ro.hw,kind:2,y:Y0},{id:"miguel",f:xo,a0:0,a1:es,c0:-Je,c1:Je,kind:2,y:je},{id:"junction",f:Ge([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:z0,a0:qo.a0,a1:qo.a1-.5,c0:-.95,c1:qo.path,kind:1,y:Y0},{id:"miguel-return",f:ho,a0:-.25,a1:gs,c0:-1.27,c1:1.27,kind:2,y:je}];function j5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=uo.level;return o>e[0]?Math.min(1,t/n)*Y0:Y0*s.filter(c=>t>=c).length/s.length}function R5(t,o){return t<0?0:t>=Ve.end?.5+(je-.5)*Math.min(1,(t-Ve.end)/(ni-Ve.end)):o>=Ve.across[0]&&o<=Ve.across[1]?.5*Ve.risers.filter(e=>t>=e).length/Ve.risers.length:.5*t/Ve.end}function j2(t,o){const e=P3(t,o);if(e!==void 0)return e;const n=h3(t,o);if(n!==void 0)return n;const s=q3(t,o);if(s!==void 0)return s;const c=k5(t,o);if(c!==void 0)return c;const[a,h]=X0(z0,t,o);if(a>=0&&a<=ms&&Math.abs(h)<=Z0)return j5(a,h);if(qr(a,h))return Y0+qs;if(a>ms&&a<=ro.a1&&Math.abs(h)<=ro.hw||a>ro.a1&&a<=qo.a1+.3&&Math.abs(h)<=qo.hw+.3)return Y0;const[u,g]=X0(R1,t,o);if(u>=0&&u<=Os.steps.end&&Math.abs(g)<=Os.steps.width/2)return mn*Os.steps.risers.filter(x=>u>=x).length/Os.steps.count;const v=D2.height(t,o);if(v!==void 0)return v;const[d,l]=X0(pe,t,o);if(d>0&&Math.abs(l)<2.2)return d>=Xo?je:l>=To.across[0]?je*os.filter(x=>d>=x).length/os.length:je*d/Xo;const[i,f]=X0(ks,t,o);if(i>=0&&i<ni+1.1&&Math.abs(f)<1.1)return R5(i,f);const[r,p]=X0(ho,t,o);if(r>-.5&&r<=gs&&Math.abs(p)<1.4)return je;const[w,b]=X0(xo,t,o);return w>-1&&w<es+1&&Math.abs(b)<2||Cn(L2,t,o).d<2?je:0}function Cn(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let c=0;c+1<t.pts.length;c++){const a=t.pts[c],h=t.pts[c+1],u=h[0]-a[0],g=h[1]-a[1],v=Math.hypot(u,g);let d=((o-a[0])*u+(e-a[1])*g)/(v*v);d=Math.max(0,Math.min(1,d));const l=a[0]+u*d,i=a[1]+g*d,f=Math.hypot(o-l,e-i);f<n.d&&(n={d:f,s:s+d*v,side:Math.sign(u*(e-a[1])-g*(o-a[0]))}),s+=v}return n}function ps(t,o,e,n=0){const[s,c]=X0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&c>=t.c0-n&&c<=t.c1+n}function Be(t,o,e,n,s){return[pt(t,o,n),pt(t,e,n),pt(t,e,s),pt(t,o,s)]}function C5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],c=t.pts[n+1],a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),g=a/u,v=h/u,d=-v*o,l=g*o,i=.02;if(e.push([[s[0]-g*i+d,s[1]-v*i+l],[c[0]+g*i+d,c[1]+v*i+l],[c[0]+g*i-d,c[1]+v*i-l],[s[0]-g*i-d,s[1]-v*i-l]]),n>0){const f=[];for(let r=0;r<16;r++){const p=r/16*Math.PI*2;f.push([s[0]+Math.cos(p)*o,s[1]+Math.sin(p)*o])}e.push(f)}}return e}function Ko(t,o,e,n){const s=o.map(([c,a,h])=>[c,n??a-e,h]);if(s.some((c,a)=>!(c[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let c=0;c<4;c++){const a=(c+1)%4;t.quad(s[c],s[a],o[a],o[c])}}function Ka(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let d=1;d<=e;d++){const l=o[d-1],i=o[d];for(let f=0;f<4;f++){const r=(f+1)%4;t.quad(l[f],l[r],i[r],i[f])}}const[n,s,c,a]=o[0];t.quad(a,c,s,n);const[h,u,g,v]=o[e];t.quad(h,u,g,v)}function T1(t,o){Ka(t,o.map(({left:e,right:n,base:s,top:c})=>{if(!(c>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],c,e[1]],[n[0],c,n[1]],[n[0],s,n[1]]]}))}function Dr(t,o,e,n,s,c=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...c].map((d,l)=>{const i=d[0],f=d.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(d=d.slice(0,-1));const r=ns(d);if(!r)throw Error("Empty wall contour");return r>0==(l===0)?d:[...d].reverse()}),h=([d,l],i)=>{const[f,r]=pt(o,d,i);return[f,l,r]},u=a.map(d=>d.map(([l,i])=>new co(l,i))),g=D1.triangulateShape(u[0],u.slice(1)),v=a.flat();for(const d of[-1,1]){const l=t.vertexCount,i=[o.cx*d,0,o.cz*d];for(const f of v)t.vertex(h(f,d<0?e:n),i,...f);for(const[f,r,p]of g)d>0?t.tri(l+f,l+r,l+p):t.tri(l+f,l+p,l+r)}for(const d of a)d.forEach((l,i)=>{const f=d[(i+1)%d.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const F5=()=>he({key:"eva-mat",surface:`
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
}`}),N5=()=>he({key:"eva-cover",surface:`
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
}`});function R2(t,o,e){const n=Xt(2708),s=t(he({key:"eva-leaf",params:{side:Zo},translucency:!0,surface:`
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
}`})),c=t(o.bark),a=new ht(0,1,0),h=k=>k.toArray();function u(k,A,T,E=T*.65){E=Math.max(E,.0035);const G=A.clone().sub(k).normalize(),P=G.clone().cross(Math.abs(G.y)>.96?new ht(1,0,0):a).normalize(),I=G.clone().cross(P),_=T>.036?8:3;let L=k.clone().addScaledVector(P,T),R=A.clone().addScaledVector(P,E);for(let D=1;D<=_;D++){const j=Math.PI*2*D/_,C=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(I,Math.sin(j)),F=k.clone().addScaledVector(C,T),K=A.clone().addScaledVector(C,E);c.quad(h(L),h(F),h(K),h(R)),T>.024&&(c.quad(h(k),h(F),h(F),h(L)),c.quad(h(A),h(R),h(R),h(K))),L=F,R=K}}function g(k,A,T,E,G,P=0,I=n,_=1){if(T<.001)return;const L=Math.cos(A),R=Math.sin(A),D=k.clone().add(new ht(L*T,E,R*T*_)),j=k.clone().lerp(D,.49);j.y+=T*.21,s.seed=P+I();for(const C of[-1,1]){const F=j.clone().add(new ht(R*G*C,-G*.38,-L*G*C*_)),K=k.clone().lerp(D,.81).add(new ht(R*G*C*.66,T*.08,-L*G*C*_*.66));s.quadUV(h(k),h(F),h(K),h(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function v(k,A,T,E=0,G=1){const P=n()*6;for(let I=0;I<T;I++){const _=A*(.51+.6*n());g(k,P+I*2.4,_,_*(n()*1.9-.96),_*(E?.43:.24),E,n,G)}}function d(k,A,T,E,G=0){const P=c.idx.length,I=s.idx.length;for(let _=0;_<E*(.55+e*.45);_++){const L=_*2.4,R=T*Math.sqrt(n()),D=k.clone().add(new ht(Math.cos(L)*R,A*(.5+n()*.51),Math.sin(L)*R));u(k,D,.009,.003);for(let j=1;j<=3;j++)v(k.clone().lerp(D,j/3),.089+T*.13,6);G&&n()<.23&&v(D,.048,7,G)}k.x>Ya-T-.12&&k.x<kn[1]+T+.12&&k.z>1&&(c.idx.length=P,s.idx.length=I)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=k;T<A;T+=.14)d(new ht(T,Qe(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=k+.51;T<A;T+=1.26+n()*.75)d(new ht(T,Qe(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=k;T<A;T+=.26)d(new ht(T,k>32?.66:Qe(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,T,E,G){const P=k.clone().add(new ht(Math.cos(A)*T,T*(.31+n()),Math.sin(A)*T));if(k.x<22?(E===3&&(P.y+=.76*T),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),G>.035){const I=k.clone().lerp(P,.43);I.y-=.09*T,I.x+=.11*T*Math.sin(A),u(k,I,G,G*.83),u(I,P,G*.83,G*.64)}else u(k,P,G,G*.64);if(E)for(let I=0;I<3;I++)l(P,A+I*2.1+n(),T*.66,E-1,G*.56);else{const I=k.x<22?.315:.263;for(let _=0;_<4;_++)v(k.clone().lerp(P,.25*(_+1)),I,9)}}const i=new ht(31.47,.82,-3.05),f=t(o.pot);for(let k=0;k<20;k++){const A=(T,E,G)=>[i.x+Math.cos(T*Math.PI/10)*E,G,i.z+Math.sin(T*Math.PI/10)*E];f.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),f.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(o.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const r=new ht(31.31,2.14,-2.91);u(i,r,.042);for(let k=0;k<8;k++)l(r,k*2.4,.23+.03*k,1,.018);d(new ht(31.47,1.21,-3.05),.32,.21,14);const p=new ht(17.34,.87,-1.31),w=new ht(17.04,2.73,-1.03),b=new ht(17.37,1.63,-1.26),x=[[p,.135],[p.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(T,E){const[G,P]=x[T],I=E*Math.PI/6;return h(G.clone().add(new ht(Math.cos(I)*P,0,Math.sin(I)*P)))};for(let T=1;T<x.length;T++)c.quad(A(T-1,k),A(T,k),A(T,k+1),A(T-1,k+1));c.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),T=A.clone().add(new ht(k*.24,.32,.055)),E=T.clone().add(new ht(k*.46,.43,.19));u(A,T,.069,.054),u(T,E,.057,.039),l(E,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new ht(8.97+n()*.77,.83,-2.98+n()*.5),T=A.clone().add(new ht(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,T,.094,.063);for(let E=0;E<9;E++){const G=.5+k*.82+E*Math.PI+.24*n(),P=T.clone().add(new ht(Math.cos(G)*n()*.83,.32+n()*.76,Math.sin(G)*n()*.87));u(T,P,.03,.015);const I=.29+n()*.73,_=.53+n()*.91,L=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(G),D=Math.sin(G);for(const j of[-1,1]){let C=P,F=P.clone().add(new ht(D*.005*j,0,-R*.005*j));for(let K=1;K<=9;K++){const st=K/9,X=L*Math.pow(Math.sin(Math.PI*st),.56),it=.24*Math.sin(st*Math.PI),rt=P.clone().add(new ht(R*I*st,_*st+it,D*I*st)),gt=rt.clone().add(new ht(D*X*j,-X*(.35+.27*Math.sin(st*11+k)),-R*X*j)),Gt=(K-1)/9;if(K===1||K===9||(E+3*k+K*2+j)%13!==0)s.quadUV(h(C),h(rt),h(gt),h(F),[.5,Gt],[.5,st],[.5+.5*j,st],[.5+.5*j,Gt]);else{const Ot=F.clone().lerp(gt,.8);s.quadUV(h(C),h(rt),h(Ot),h(F),[.5,Gt],[.5,st],[.5+.5*j,st],[.5+.5*j,Gt])}C=rt,F=gt}}}}const z=Xt(2706);function y(k){let A=k;const T=3+Math.floor(z()*5);for(let E=0;E<T;E++){const G=A.clone().add(new ht(z()*.13-.065,-.108,-.027));u(A,G,.008,.006);for(let P=0;P<6;P++){const I=.086+z()*.105;g(G,P*2.4+E,I,I*(z()-.72),I*.32,0,z)}A=G}}function S(k,A,T,E,G=1){const P=(_,L,R,D=0)=>v(_,L,R,D,G),I=k.clone().lerp(A,.68);k.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,u(k,I,.032),u(I,A,.024);for(let _=0;_<6;_++){const L=.28+.12*_,R=k.clone().lerp(I,L),D=_%2?1:-1,j=R.clone().add(new ht((.09+n()*.21)*D,.21+n()*.19,(k.z>0?-.06:.06)*G));for(let C=1;C<=3;C++){const F=R.clone().lerp(j,C/4),K=F.clone().add(new ht(D*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*G));u(F,K,.005,.002),P(K,.165,6),E&&_>2&&n()<.42&&P(K,.065,6,E)}u(R,j,.009),P(j,.177,9),P(R,.126,6)}for(const _ of[-1,1]){let L=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(T,R*_/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(L,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&y(D);for(let j=0;j<6;j++){const C=D.clone().add(new ht(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*G));u(D,C,.004),P(C,.194,8),P(D.clone().lerp(C,.49),.154,5),E&&n()<.71&&P(C,.099,9,E)}L=D}}}for(const[k,A,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new ht(k,Qe(k),A),new ht(k,Qe(k)+2.06,A-.04),new ht(k===16.63?1.34:k===22?1.02:1.81,0,0),T);S(new ht(27.6,.94,.94),new ht(27.6,2.78,.935),new ht(.78,0,0),1,.165),S(new ht(28.87,.86,-1.22),new ht(28.68,3.68,-1.19),new ht(1.49,0,0),1),S(new ht(33.73,.66,-2.05),new ht(34.33,3.38,-.89),new ht(0,0,1.32),1),S(new ht(11.27,.77,-5.43),new ht(11.24,2.67,-4.58),new ht(0,0,1.68),1),S(new ht(24.05,.63,1.69),new ht(24.09,2.74,2.16),new ht(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new ht(k,.68,-2.03);for(let T=0;T<13;T++)g(A,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new ht(k,Qe(16.3)+.295,-1.13);for(let T=0;T<9;T++)g(A,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new ht(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)d(A.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const M=new ht(17.86,3.17,3.82);u(new ht(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,T=Math.cos(A),E=Math.sin(A);let G=M;for(let P=1;P<=17;P++){const I=P/17,_=M.clone().add(new ht(T*I*1.43,2.37*I-(1.1+k*.128)*I*I,E*I*1.43));u(G,_,.013*(1-I*.8));for(const L of[-1,1])g(_,A+L*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);G=_}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])d(new ht(k,Qe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)d(new ht(k,Qe(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const B5=`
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
`,[V5,K1]=Va,$5=`
  vec2 offsetMP=wp.xz-vec2(${i0(Tn.ox)},${i0(Tn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${i0(Tn.ax)},${i0(Tn.az)})),
               dot(offsetMP,vec2(${i0(Tn.cx)},${i0(Tn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${i0(Ra.paving.along[0])} && mp.x<${i0(Va[0].a)} &&
       mp.y>=${i0(Ra.paving.across[0])} && mp.y<=${i0(Ra.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Va.map(({a:t,b:o,l:e,r:n,t:s,s:c})=>`
    if(mp.x>=${i0(t)} && mp.x<${i0(o)}) bounds=mix(vec2(${i0(e)},${i0(s)}),vec2(${i0(n)},${i0(c)}),(mp.x-${i0(t)})/${i0(o-t)});`).join("")}
    bool apron=mp.x>=${i0(tr.along[0])} && mp.x<${i0(tr.along[1])} && mp.y<${i0(tr.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${i0(Er.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${i0(K1.a)} && mp.x<${i0(K1.b)})
        right=mix(${i0(V5.s)},right,smoothstep(${i0(K1.a)},${i0(K1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${i0(Er.columns)}*pitch/(right-bounds.x),mp.x-${i0(Va[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function ar(t){return t.slice(1).reduce((o,[e,n],s)=>{const[c,a]=t[s];return`(${o} + ${i0(+(e-c).toFixed(4))} * westRamp(${i0(a)},${i0(n)},p.y))`},i0(t[0][0]))}const z1=qc.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),C2=br.surfaces.find(t=>t.id==="north-pool-lawn-path"),U5=C2.lines[0].slice(7,17),cr=z1.slice(1).map(([t,o],e)=>{const n=t-z1[e][0],s=o-z1[e][1],c=Math.hypot(n,s);return[-s/c,n/c]}),O5=z1.map(([t,o],e)=>{const[n,s]=cr[Math.max(0,e-1)],[c,a]=cr[Math.min(e,cr.length-1)],h=C2.width/(1+n*c+s*a);return[t+h*(n+c),o+h*(s+a)]}),H5=new ss(z0.ox,z0.oz,z0.ax,z0.az),F2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Wi(t=new M0(1,1,1),o="stucco"){return he({key:o,uniforms:{uTint:{value:t},uWalkF:{value:H5},uStains:Se.uStains},surface:F2+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
// Three registry faces of 6265401UF1366N_part3 across the lawn.
// Reject returns and the reverse side so the lane keeps its own finish.
bool poolEastFace(vec2 p,vec2 n,vec2 a,vec2 b){
  vec2 d = normalize(b-a), front = vec2(d.y,-d.x);
  float u = dot(p-a,d);
  return dot(n,front)>.999 && abs(dot(p-a,front))<.012 && u>=-.001 && u<=length(b-a)+.001;
}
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
  // tonal blotches: old lime coats, patched and re-washed
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float blot = fbm2(q * 0.9 + 3.7 + vPSeed * 5.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.885, 0.855) * uTint;
  base *= 0.9 + 0.16 * big;
  base = mix(base, base * vec3(0.93, 0.9, 0.84), smoothstep(0.45, 0.75, blot) * 0.7);
  base = mix(base, base * 1.04, patchy * 0.7);
  // large repainted limewash patches: whole areas re-washed at different times, with soft brushed edges
  float rp1 = fbm2(q * 0.21 + vec2(vPSeed * 23.0, 1.7));
  float rp2 = fbm2(q * 0.27 + vec2(5.3, vPSeed * 19.0));
  float fresh = smoothstep(0.5, 0.55, rp1);
  float aged = smoothstep(0.56, 0.61, rp2) * (1.0 - fresh);
  base = mix(base, base * vec3(1.07, 1.06, 1.02), fresh * 0.9);
  base = mix(base, base * vec3(0.76, 0.7, 0.58), aged * 0.9);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // rising damp: a clearly visible darker band along the bottom ~30 cm with a wavy ochre tide line, mottled inside,
  // and a dark splash band right at the floor
  float footN = fbm2(vec2(q.x * 1.6, 0.0) + 9.0);
  float tideY = 0.22 + 0.1 * footN + 0.025 * sin(q.x * 3.7);
  float tw = max(fw * 1.5, 0.012);
  float foot = 1.0 - smoothstep(tideY - tw, tideY + tw, yf);
  float tide = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY))) * 0.7;
  if(westWall){ foot*=.15; tide*=.12; }
  // IMG_2204/2205. The grey and striped shades anchor the same line
  // of limewashed homes about 18 m from the fork, along the gate axis.
  // Include stepped returns and the western patios. The splash, crevice
  // and measured fixing traces remain independent of generic weathering.
  vec2 poolAxis = normalize(vec2(19.67,33.76));
  vec2 fromFork = wp.xz-vec2(-164.75,18.93);
  float alongPool = dot(fromFork,poolAxis);
  float crossPool = dot(fromFork,vec2(-poolAxis.y,poolAxis.x));
  float poolFront = smoothstep(-24.,-21.,alongPool)*(1.-smoothstep(-13.,-9.,alongPool))
    * smoothstep(-8.,-4.,crossPool)*(1.-smoothstep(22.,26.,crossPool));
  float poolWest = smoothstep(18.,21.,crossPool)*(1.-smoothstep(25.,28.,crossPool))
    * smoothstep(-21.,-17.,alongPool)*(1.-smoothstep(3.,7.,alongPool));
  poolFront = max(poolFront,poolWest);
  foot *= 1.-.73*poolFront;
  tide *= 1.-.79*poolFront;
  // IMG_2197/2799. The solid wall opposite Elena has no sills. Its
  // repaired face spans ws 55.19–60.29. Feather onto both neighbours
  // while leaving the backing building and reverse face untouched.
  float southBed = vert * (1. - smoothstep(.02,.08,abs(wo-1.90)))
    * smoothstep(53.9,55.,ws) * (1. - smoothstep(60.4,61.18,ws))
    * (1. - smoothstep(1.85,1.97,wp.y));
  foot *= 1. - .68*southBed;
  tide *= 1. - .72*southBed;
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.36, 0.3, 0.22) * footMott, foot * vert);
  base = mix(base, vec3(0.4, 0.3, 0.18), tide * 0.7 * vert);
  // a pale salt bloom just above the tide line: the contrast that makes the damp band read at a distance
  float salt = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY - 0.045))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 6.0, 1.0)));
  base = mix(base, vec3(0.96, 0.95, 0.91) * uTint, salt * (westWall?.09:.45) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.12, yf)) * vert;
  base = mix(base, base * vec3(0.55, 0.5, 0.43), splash * (westWall?.27:.7));
  // water-stain streaks running down from window sills and wall postboxes
  float stain = 0.0;
  if (vert > 0.5) {
    for (int i = 0; i < 24; i++) {
      vec4 st = uStains[i];
      if (st.w <= 0.0) continue;
      float dxz = length(wp.xz - st.xy);
      float below = st.z - wp.y;
      if (dxz > st.w + 0.35 || below < -0.02 || below > 1.6) continue;
      float across = 1.0 - smoothstep(st.w * 0.85, st.w + 0.16, dxz);
      float runs = smoothstep(0.25, 0.6, vnoise2(vec2(q.x * 10.0, st.x * 3.1))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 40.0, q.y * 2.0)));
      runs = 0.4 + 0.6 * runs;
      float len = 0.75 + 1.0 * vnoise2(vec2(q.x * 7.0, st.z + 4.0));
      float fade = 1.0 - smoothstep(0.0, len, below);
      float head = (1.0 - smoothstep(0.0, 0.16, below)) * 0.6;
      stain = max(stain, (runs * fade + head) * across);
    }
    stain = clamp(stain, 0.0, 1.0);
    // rust-brown under iron (fixings, brackets, postbox), grey-ochre further down
    base = mix(base, base * mix(vec3(0.34, 0.26, 0.18), vec3(0.42, 0.24, 0.12), 0.5), stain);
  }
  // drip stains: vertical ochre-grey runs below the window sills and from the copings
  float col = vnoise2(vec2(q.x * 7.0, vPSeed * 13.0));
  float run = smoothstep(0.55, 0.82, col) * (0.4 + 0.6 * vnoise2(vec2(q.x * 3.0, q.y * 0.4 + 1.0)));
  float sill1 = (1.0 - smoothstep(0.0, 0.9, 0.82 - yf)) * step(yf, 0.82);
  // IMG_2196/2287. No low sill on the outward garden return behind
  // the trunk. Fade only this generic trace along the blank plaster.
  if (sill1 > 0.) {
    vec2 along = normalize(vec2(4.535,-2.789));
    vec2 face = vec2(-along.y,along.x);
    vec2 delta = wp.xz-vec2(-152.6,54.85);
    float station = dot(delta,along);
    if (dot(wn.xz,face) > .999 && abs(dot(delta,face)) < .001 && station >= -.001)
      sill1 *= smoothstep(1.2,1.55,station);
  }
  float sill2 = (1.0 - smoothstep(0.0, 1.4, 3.5 - yf)) * step(yf, 3.5) * step(1.8, yf);
  float drip = run * max(sill1, sill2) * vert;
  // W1: no hard-edged generic sill marks across a solid patio wall.
  if(westWall) {
    float fromCap=(ws<15.42?2.49:6.26)-wp.y;
    drip=run*(1.-smoothstep(0.,.62,fromCap))*.46*vert;
    if(ws<15.42) base*=1.-.21*exp(-abs(fromCap)*8.);
  }
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  if(!westWall) drip = max(drip, topRun * vert);
  // Neither generic sill height follows the stepped pool frontage.
  // The gate returns in 3169 lack the repeated generic sill streaks.
  float gateWall=smoothstep(1.,4.,alongPool)*(1.-smoothstep(11.,13.,alongPool))
    *smoothstep(-10.,-7.,crossPool)*(1.-smoothstep(14.,18.,crossPool));
  drip *= (1.-poolFront)*(1.-.94*gateWall);
  // IMG_3169/3170. The opposite white walls have no continuous row
  // of runoff marks at 0.82 or 3.50 m. Retain measured fixing stains.
  if (wp.x> -161. && wp.x< -151. && wp.z>8. && wp.z<24. && wn.x<-.8 &&
      (poolEastFace(wp.xz,wn.xz,vec2(-156.05,16.44),vec2(-160.67,8.75)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-154.74,20.31),vec2(-156.79,16.88)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-151.61,23.59),vec2(-153.87,19.79))))
    drip = 0.;
  // Provisional short rain traces under the 1.85 m coping. World
  // coordinates keep the runoff continuous across the mesh joints.
  if (southBed > 0.) {
    float streak = vnoise2(vec2(ws * 6., 3.));
    float rain = .32 * smoothstep(.4,.85,streak)
      * (1. - smoothstep(0.,.18 + .36*streak,1.85-wp.y));
    drip = mix(drip,rain,southBed);
  }
  // IMG_2197/2799. Behind the planted wall two recessed faces have
  // separate sills. Use their mesh centres and slopes in the west frame.
  if (ws>54.4 && ws<61.35 && yf>1.85 && yf<3.65 && dot(wn.xz,vec2(westDir.y,-westDir.x))>.98) {
    bool nearBay=wo<5.65;
    float dx=ws-(nearBay ? 55.796 : 60.131);
    float plane=nearBay ? 5.4042-.0063*dx : 5.9044+.0151*dx;
    float backing=(1.-smoothstep(.01,.04,abs(wo-plane)))
      * smoothstep(54.4,55.1,ws)*(1.-smoothstep(60.65,61.35,ws))
      * smoothstep(1.85,2.1,yf)*(1.-smoothstep(3.51,3.65,yf));
    // Provisional faint runoff under the 1 m ledges only, strongest
    // near their ends. Keep the blank plaster between openings clear.
    float below=3.44-wp.y;
    float edge=1.-smoothstep(.01,.095,abs(abs(dx)-.44));
    float trace=.10*edge*smoothstep(0.,.025,below)
      * (1.-smoothstep(.025,.12+.28*mid,below))*(1.-stain);
    drip=mix(drip,trace,backing);
  }
  // North Pool westSouth. The generic two sill levels start bands
  // across blank limewash on 6165501UF1366N_part2 edge 10. Keep the
  // positioned uStains above, the surface grain and the damp at grade.
  if (drip > 0. && poolEastFace(wp.xz,wn.xz,vec2(-194.47,24.95),vec2(-189.97,32.55)))
    drip = 0.;
  base = mix(base, base * vec3(0.5, 0.43, 0.32), drip * 0.95);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
  if(westWall) flake*=.27;
  base = mix(base, vec3(0.66, 0.62, 0.55) * uTint, flake * 0.85);
  float grime = smoothstep(0.7, 0.95, vnoise2(vec2(q.x * 2.2, q.y * 0.18) + 4.0)) * smoothstep(0.6, 3.0, yf) * vert;
  base = mix(base, base * vec3(0.8, 0.76, 0.68), grime * 0.5);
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
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035 - flake * 0.004 - foot * 0.002 * fine * rFine;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const N2=`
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
  // IMG_2286/2328. Coarser mineral deposits survive at walking
  // distance. Keep them continuous on the face and the vertical lip.
  float deposit = smoothstep(.47,.8,.72*wash+.28*strokes)
                  *(1.-smoothstep(.025,.085,fw));
  vec3 render = mix(vec3(.75,.635,.50),vec3(.46,.365,.265),deposit);
  s.albedo = mix(render,vec3(.94,.88,.76),crest);
  s.albedo *= max(.18,min(1.07,.84+.32*strokes+.33*grit-scuff));
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function Y5(){const{risers:t,stepAcross:o}=uo.level;return he({key:"painted",surface:F2+N2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${i0(pe.ax)},${i0(pe.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${i0(pe.ox)},${i0(pe.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${i0(os[0])} : (course < 1.5 ? ${i0(os[1])} : ${i0(os[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  // IMG_2196/2327. Unwrap the foot of the riser in metres. Projecting
  // world coordinates against a rotating normal stretches the plaster
  // grain hundreds of times over a short curve.
  bool lowerTurn=false;
  if (wp.y >= 0. && wp.y < .13001 && abs(wn.y)<.1 && abs(wp.x+153.675)<1.5) {
    vec2 delta=wp.xz-vec2(-153.675,55.486);
    vec2 alongDoor=vec2(-.85866534,.51253667);
    float along=dot(delta,alongDoor), depth=dot(delta,vec2(-alongDoor.y,alongDoor.x));
    vec2 arc=vec2(abs(along)-.48,-.92-depth);
    lowerTurn=abs(along)<.601 && depth<-.709 && depth> -1.041
      && (abs(depth+1.04)<.001 || (abs(abs(along)-.60)<.001 && along*dot(wn.xz,alongDoor)>.59)
          || (arc.x>=0. && arc.y>=0. && abs(length(arc)-.12)<.001));
    if(lowerTurn){
      float u=abs(along);
      if(arc.x>0.) u=.48+.12*atan(arc.x,max(1e-6,arc.y))+max(0.,-arc.y);
      q=vec2(sign(along)*u,wp.y);
    }
  }
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,.15)-.006 : wp.y;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(.028,.058,.15-foot) : 0.;
    float base=1.-smoothstep(.003,.035+.12*wash+.017*dash,foot);
    float pit=smoothstep(.24,.48,dash+.61*grit+.16*base);
    float grime=base*(.36+.58*dash+.44*grit)+.29*pit;
    if(!riser) {
      float rim=smoothstep(.34,.46,foot)*(1.-smoothstep(.462,.47,foot));
      grime+=rim*(.12+.24*wash)*(.56+.88*dash);
    }
    s.albedo=vec3(.86,.835,.79)*(.96+.11*wash+.10*dash+.16*grit)
             *(1.-vec3(.58,.73,.88)*grime);
    s.height=.0012*wash+.0014*dash+.0007*grit-.0014*pit;
    s.ao=(1.-.47*under)*(.65+.35*smoothstep(.003,.046,foot));
    s.rough=.85+.12*pit;
    return s;
  }
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2800, 2967 and reverse IMG_2197. Both corner rims see the
  // open crossing after the lane's plaster return falls away. Match
  // the actual bed frame and fade back into the narrow shaded arms.
  if (abs(vPSeed-2800.)<.01 || abs(vPSeed-2197.)<.01) {
    bool fan = vPSeed>2500.;
    vec2 axis = normalize(vec2(19.67,33.76));
    vec2 rel = wp.xz-vec2(-145.08,52.69);
    float west = dot(rel,vec2(-axis.y,axis.x));
    float north = -dot(rel,axis)+.0101*west;
    vec2 arm = vec2(north,abs(west))-.742;
    // Roll off as the normal north-lane fill resumes (stations 38–35).
    float lane = smoothstep(.36,3.36,arm.x);
    float open = (1.-lane)/(1.+2.6*lane)*(1.-smoothstep(1.45,5.6,arm.y));
    if (!fan) open = 1.-smoothstep(.10,.90,max(arm.x,arm.y));
    float height = fan ? .50 : .208;
    float top = max(0.,wn.y);
    float outside = 1.-smoothstep(.005,.12,min(arm.x,arm.y));
    float sky = mix(.14+.86*outside,.36,top)*open;
    float midday = smoothstep(.12,.63,uSunDir.y);
    float fill = uBounce*sky*(.21+4.39*midday)*smoothstep(.002,.095,wp.y);
    s.ao += fill;
    // Soft lime arris, irregular splash line and the fine split visible
    // on the Elena face below the palms. Sizes and wear provisional.
    float roll = 1.-smoothstep(0.,.024,top>.5 ? min(arm.x,arm.y) : height-wp.y);
    float grain = (vnoise2(q*59.)-.5)*(1.-smoothstep(.006,.017,facePixel));
    float wash = vnoise2(q*9.);
    float mark = 1.-smoothstep(.007,.044+.042*wash+.015*grain,wp.y);
    float crack = arm.x-.64-.026*wp.y-.018*(wash-.5)-.007*grain;
    float width = max(.002,facePixel);
    float split = clamp(min(.0025,.5*width+.00125-abs(crack))/width,0.,1.);
    split *= fan && arm.y<.004 ? 1.-smoothstep(.45,.5,wp.y) : 0.;
    s.albedo *= (1.+.064*roll+.10*grain+.065*(wash-.5)-.49*split)
      *(1.-vec3(.14,.21,.29)*mark);
    s.height += .0014*grain+.0012*wash-.0012*split;
    s.rough = .83+.08*grain;
  }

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

  vec2 axis = vec2(${i0(z0.ax)},${i0(z0.az)});
  vec2 rel = wp.xz - vec2(${i0(z0.ox)},${i0(z0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  // IMG_2974, 2456. The north pier shields the backing wall. Return
  // daylight to the narrow street face and leave the reveal in shade.
  // Follow the existing stepped cast and curved lining in elenaRepairs.
  if (along>-.345 && along<.36 && across>1. && across<1.977 && wp.y<2.96) {
    float front = -dot(wn.xz,axis);
    float inner = -dot(wn.xz,vec2(-axis.y,axis.x));
    float fade = 1.-smoothstep(2.34,2.96,wp.y);
    float radius = length(vec2(across,max(0.,wp.y-1.72)));
    if (along>.016 && abs(across-1.65)<.001 && inner>.999) {
      // Provisional occlusion behind the 70 mm return. The higher
      // plinth projects another 45 mm over the existing floor shade.
      float recess = 1.-smoothstep(.02,.36,along);
      s.ao *= 1.-fade*recess*mix(.34,.62,smoothstep(.37,.61,wp.y));
    } else if (along<.044 && radius>1.526
        && (wp.y>.203 || across<1.82 || (abs(along+.321)<.001 && front>.999))) {
      // At grade select the outer face of the foot past the planter
      // joint, leaving the adjoining 201 mm kerb alone.
      float sky = uBounce*(.15+.85*smoothstep(.12,.63,uSunDir.y));
      float street = smoothstep(.66,.98,front);
      float reveal = max(0.,inner);
      float ledge = smoothstep(.60,.98,wn.y);
      // The 53 mm impost and lower plaster bead catch light only
      // along the lip. Feather contact shade down the receiving face.
      float below = 1.681-wp.y;
      float bead = .89-wp.y;
      float shade = (below>0. ? .60*exp(-below/.037) : 0.)
                  + (bead>0. ? .30*exp(-bead/.018) : 0.);
      float lip = smoothstep(1.685,1.699,wp.y)*(1.-smoothstep(1.729,1.735,wp.y))
                + smoothstep(.890,.898,wp.y)*(1.-smoothstep(.919,.935,wp.y));
      float low = smoothstep(.03,.20,wp.y)*(1.-smoothstep(.39,.59,wp.y));
      float light = sky*(1.65*street+.48*ledge+.30*lip+.42*low*reveal);
      float soffit = max(-wn.y,0.);
      float contact = max(shade,.52*soffit);
      s.ao *= mix(1.,(1.+light-.10*reveal)*(1.-contact),fade);
      s.albedo *= 1.-vec3(.07,.045,.008)*reveal*fade;
    }
  }

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  float pitch = ${i0(t[1]-t[0])};
  float rise = ${i0(Y0/t.length)};
  float indexStep = floor((along - ${i0(t[0])}) / pitch + .5);
  float lip = along - (${i0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${i0(t.length)}
      && across > ${i0(o[0])} && across < ${i0(o[1])}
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
      bool riser = lowerTurn || (abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99);
      if(lowerTurn) above=wp.y;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser && !lowerTurn ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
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
}`})}const B2=`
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
                  float lane, vec2 lanePixel, vec2 risePixel, out float rough, out float h) {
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
  float coverage=joint;
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
    // IMG_2265/2540. Redder inserts, dusty cuts and pale lime on
    // the slope. Retain the darker mortar between the raised insets.
    bool slope=course==0.;
    vec3 fired=clay*(1.+tone)*(slope ? vec3(.80,.71,.64) : vec3(.73,.57,.48));
    clay=mix(clay,mix(fired,vec3(.66,.44,.28),.52*scuff),flight);

    // Integrate the existing 19 mm joints separately in each axis.
    // Foreshortening of the rows must not erase the long seams.
    vec2 span=risePixel*vec2(slope ? pitch/.41 : 1.,1.);
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    float width=.0095+(t.edge-edge)*resolved(.048);
    vec2 stripe=clamp(min(vec2(2.*width),.5*span+width-dist)/span,0.,1.);
    stripe=mix(stripe,vec2(.019/pitch),smoothstep(.25*pitch,.65*pitch,span));
    coverage=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),flight);
    vec3 binder=slope ? vec3(.66,.60,.49) : vec3(.36,.30,.23);
    lime=mix(lime,binder*(1.+.38*speck+.46*grit+.32*grain),flight);
  }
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
    coverage=joint;
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,coverage);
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
// IMG_2457 resolves a striped shield within the cobalt circle, with
// four ornaments. Dimensions are estimates in fractions of a 60 mm tile.
float hallInk(vec2 u, bool assorted, float seed){
  vec2 a = abs(u);
  float r = length(u);
  float big = max(a.x,a.y), small = min(a.x,a.y);
  float d;
  if (!assorted) {
    // Round the foot of the shield. Alternate the line direction by
    // turning whole inserts as seen across the field in IMG_2537/2521.
    float shield = max(u.y-.183,length(vec2(u.x,min(0.,u.y+.055)))-.174);
    float bars = abs(abs((u.x-u.y)*.707)-.085)-.043;
    d = min(abs(shield)-.017,max(shield,bars));
    d = min(d,abs(r-.408)-.026);
    vec2 bud = vec2(small,big-.296);
    d = min(d,min(abs(bud.y)+.52*bud.x-.068,bud.x+.55*abs(bud.y)-.066));
    d = min(d,length(a-.391)-.022);
  } else if (seed < .34) {
    // Vertical grille with a dotted edge, IMG_2690.
    d = max(abs(a.x-.084)-.031,a.y-.234);
    d = min(d,max(abs(a.x-.184)-.018,a.y-.249));
    d = min(d,length(vec2(big-.342,mod(small+.058,.116)-.058))-.039);
  } else if (seed < .7) {
    // Blue trefoil inside a diamond.
    d = abs((a.x+a.y)-.405)*.707-.019;
    d = min(d,abs(a.x-.124)+.76*abs(u.y-.017)-.089);
    d = min(d,a.x+.44*abs(u.y-.152)-.074);
    d = min(d,max(a.x-.034,abs(u.y+.108)-.133));
  } else {
    // The small boat is only a silhouette in IMG_2520.
    d = max(a.x-.27-.7*(u.y+.17),abs(u.y+.166)-.051);
    d = min(d,max(abs(u.x+.015)-.019,abs(u.y-.097)-.235));
    d = min(d,max(max(.046-u.x,-.075-u.y),u.x+.58*u.y-.217));
    d = min(d,max(max(u.x+.064,-.065-u.y),-u.x+.52*u.y-.194));
    d = min(d,max(abs(u.y+.301)-.023,a.x-.358));
  }
  float aa = .009 + .5*g_fw/.06;
  return 1.-smoothstep(-aa,aa,d);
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
  // IMG_2520, 2690 and 2457. A plain course frames the mosaic.
  // Provisional cuts fit the existing pebble footprint, with outer
  // joints on the 60 mm grid so no blue insert is cut in half.
  if (hall) {
    vec2 lo = vec2(${i0(uo.pebbleMat.along[0])},${i0(uo.pebbleMat.across[0])});
    vec2 hi = vec2(${i0(uo.pebbleMat.along[1])},${i0(uo.pebbleMat.across[1])});
    vec2 outerLo = floor(lo/.06-vec2(2.,2.5))*.06;
    vec2 outerHi = ceil(hi/.06+vec2(2.,2.5))*.06;
    vec2 outside = max(lo-p,p-hi);
    if (max(outside.x,outside.y) >= 0. && all(greaterThanEqual(p,outerLo)) && all(lessThanEqual(p,outerHi))) {
      // Three full tiles, one narrow slip, then four along or
      // three across. The clay course turns through solid corners.
      vec2 pitch = (hi-lo)/vec2(7.+1./3.,6.25);
      vec2 start = lo + 3.*pitch;
      vec2 endCut = hi - vec2(4.,3.)*pitch;
      vec2 first = mix(lo,endCut,step(endCut,p));
      vec2 a = first + floor((p-first)/pitch)*pitch;
      vec2 b = a+pitch;
      vec2 slip = step(start,p)*(1.-step(endCut,p));
      a = mix(mix(a,start,slip),outerLo,1.-step(lo,p));
      b = mix(mix(b,endCut,slip),lo,1.-step(lo,p));
      a = mix(a,hi,step(hi,p));
      b = mix(b,outerHi,step(hi,p));
      vec2 edge = min(p-a,b-p);
      joint = min(edge.x,edge.y);
      f = (p-a)/(b-a)-.5;
      seed = hash21(floor((a+b)*50.));
      insertTile = false;
    }
  }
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
      if (cell.x >= floor(${i0(uo.frame.length)}/.06)) {
        // Keep the tile spanning the west threshold entirely in the court pattern.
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
        float detail = resolved(.044);
        col = vec3(.64,.62,.56);
        if (detail > 0.) {
          // IMG_2520 and 2690 show a mix immediately before the mosaic.
          // Provisional extent and orientation. Keep the original repeat,
          // clay course and joint coverage, including beyond the west arch.
          bool mixed = cell.x >= 22. && cell.x < 38. && abs(cell.y) < 19.;
          vec2 u = mixed || seed < .55 ? f.yx : vec2(f.x,-f.y);
          float ink = hallInk(u,mixed,seed);
          float rub = smoothstep(.55,.81,wear + .35*grain);
          vec3 pattern = mix(vec3(.94,.88,.73),vec3(.012,.026,.107),ink*(1.-.29*rub));
          col = mix(col,pattern,detail);
        }
      }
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
// IMG_2457 and 2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the arcs.
  const float pitch = .0195;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .245 - .51 * hash22(candidate);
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
  // IMG_2457 and 2520. Fold the eight tips onto the tile axes
  // and their diagonals. The pale courses separate slowly at the
  // central stone, then turn back towards each tip at the rim.
  const float sector = .78539816;
  const float rim = .393;
  float theta = radius < .0001 ? 0. : atan(centre.y,centre.x);
  float angle = theta-sector*floor(theta/sector+.5);
  float t = min(radius/rim,1.);
  float bend = sector*t*t;
  float petal = radius*abs(abs(angle)-.5*(sector-bend));
  float ring = abs(radius-rim);
  float edge = min(margin.x,margin.y);
  float frame = abs(edge-.112);
  float line = min(ring,frame);
  // The border stones turn at mitred corners. The inner field
  // follows the changing direction of the petals, even in dark rows.
  vec2 radial = centre/max(.0001,radius);
  vec2 circum = vec2(-radial.y,radial.x);
  vec2 tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
  if (radius < rim) {
    line = min(line,petal);
    tangent = radial-sign(angle)*bend*circum;
  } else {
    line = min(line,.7071*abs(margin.x-margin.y));
  }
  if (ring < .014) tangent = circum;
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.72);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.58,4.65),vec2(1.96,3.48),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(edge-.011));
  float pale = 1.0-smoothstep(.002,.011 + .18*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.147,.132,.119),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.24,.245,.25) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.56,.505,.414) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the provisional stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.002,.014+blur,band);
  vec3 filtered = mix(vec3(.315,.285,.232),cream,.59*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  // One larger, smoothly rounded stone at the centre of the flower.
  float boss = 1.-smoothstep(.011,.019+blur,length(m));
  vec3 field = mix(filtered,mix(mortar,rock,stone),detail);
  return mix(field,cream,boss*resolved(.23));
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
`;function X5(t){const o=$o.hatches.find(c=>c.id==="np-east-deck-hatch"),n=j1.ladders.flatMap(([c,a])=>[c,a]).map(c=>`vec2(${c.map(i0).join(",")})`).join(","),s=ce.degToRad(o.turn);return he({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:_2()}},surface:B2+m2+v2+`
uniform vec4 uLaneA[${po.segments}]; uniform vec4 uLaneB[${po.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${po.rectangles}]; uniform vec4 uRectB[${po.rectangles}]; uniform vec4 uRectC[${po.rectangles}];
uniform vec4 uMatA[${po.mats}];
${q2}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
// Blend neighbouring world-space scales of short grass. A grazing
// pixel can resolve several times more blades across than along the
// view. Project its footprint into each clump's own pair of axes.
float gateTuft(vec2 p, mat2 blades, vec2 dx, vec2 dy) {
  vec2 span=max(abs(blades*dx),abs(blades*dy));
  // Filter each axis independently. Foreshortening along the path
  // should not blur resolved blades across the width of the lawn.
  vec2 lod=log2(max(vec2(1.),span/.78));
  vec2 q=(blades*p)*exp2(-floor(lod)), blend=fract(lod);
  float row=mix(vnoise2(q),vnoise2(q*vec2(.5,1.)),blend.x);
  float nextRow=mix(vnoise2(q*vec2(1.,.5)),vnoise2(.5*q),blend.x);
  return mix(row,nextRow,blend.y)-.5;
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
  vec2 grassDx=dFdx(northGrid), grassDy=dFdy(northGrid);
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${po.segments}; i++) {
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
  for (int i = 0; i < ${po.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${i0(z0.ox)},${i0(z0.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // The pergola threshold follows a whole row of clay tiles.
  bool threshold = abs(sg.y)<0.76 && sg.x>29.0 && sg.x<31.5;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
    if (!threshold && kind == 1.0 && p.x < -130.0) kind = 5.0;
  }
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-136.86,84.98);
  vec2 forkEnd = vec2(6.72,1.31);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && p.y>=84.96 && !threshold) kind=5.0;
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
    float wallX = ${ar(z1)};
    float pathX = ${ar(U5)};
    float vergeX = ${ar(O5)};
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
  // IMG_2974 / 2201 / 2363. The arch and paving axes diverge.
  // Continue the aggregate to the patio wall and opposite troughs
  // instead of showing mulch. Follow the last planter's angled return.
  float gateSide=dot(gDelta,vec2(-uGateway.w,uGateway.z));
  // IMG_3170. Fit the last pieces of stone against the rounded white
  // planter instead of leaving a straight strip of lawn at its foot.
  // This is a finish on the flat gate approach only.
  float planterToe=1.;
  if (garden<-.14 && garden> -4.33 && gateSide>.76 && gateSide<2.5 &&
      abs(wp.y)<.001 && kind>=4. && p.x>uDeck.y) {
    float end=max(0.,-garden-3.60);
    float radial=length(vec2(end,gateSide-1.775))-.419;
    planterToe=max(radial,garden+.30);
    float width=1.53+.09*smoothstep(3.4,3.82,-garden)-.43*smoothstep(3.89,4.24,-garden);
    if (garden> -4.26 && gateSide<width) kind=5.;
  }
  bool gateRun=abs(wp.y)<.001 && garden>=-.14 && garden<8.75 && abs(gateSide)<1.16;
  if (gateRun && kind==0. && gateSide> -1.151 && gateSide<.791
      && northGrid.y<max(.75,1.11-.341*(northGrid.x-18.55))) kind=1.;
  // IMG_2974. The planter ends at station 20.099. Continue the
  // flush pebble strip around its foot to the angled apron, leaving
  // both the bed behind the return and the tiled apron untouched.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>=20.099 && northGrid.x<20.30
      && northGrid.y>=.75 && northGrid.y<1.11) kind=1.;
  // IMG_3173 and 2517. Continue the flush binder to the south
  // kerb end, stopping under the lip and clear of the planted bed.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>23.56 && northGrid.x<23.702
      && northGrid.y>=.75 && northGrid.y<1.108) kind=1.;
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
  // IMG_2196/2327. Wrap the ground around the two rounded step ends,
  // between the east kerb and the west return, into the .71 m setback.
  bool stepToe=abs(wp.y)<.001 && verge.x> -2.35 && verge.x< -1.05
    && verge.y>=1.02 && verge.y<1.30
    // End on the joint just beyond the 120 mm round. The east kerb
    // stops 30 mm short of the riser. Keep soil against its straight side.
    && (verge.y<1.085 || verge.x> -2.315);
  bool entry=stepToe || (verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02
    && (verge.x> -2.35 || verge.y<.865 || abs(wp.y)>=.001));
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${i0(Ye.ramp.end)} && eva.y>=${i0(Ye.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${i0(Ye.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${i0(vs.miguelInset)};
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
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${i0(Ye.ramp.pitch)} : 0.42;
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
    } else if(stepToe || (verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1)) {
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
      if (gateRun) {
        // The longitudinal joints remain distinct when the transverse
        // joints recede. Filter each estimated 22 mm stripe separately.
        vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
        float halfJoint=.011+slab.edge-edge;
        vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
        cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
        mortar=mix(mortar,1.-(1.-cover.x)*(1.-cover.y),1.-smoothstep(8.1,8.75,garden));
      }
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      // IMG_2974 and reverse IMG_3172. Provisional drying marks follow
      // the east side across joints. The gate and west edge are drier.
      if (gateRun) {
        float reach=smoothstep(-.14,.20,garden)*(1.-smoothstep(8.05,8.75,garden))
          *(1.-smoothstep(.65,.74,abs(northGrid.y)));
        float drift=vnoise2(northGrid*vec2(1.3,2.6)+3.1)-.5;
        float grit=(vnoise2(northGrid*37.)-.5)*resolved(.052);
        float path=(1.-smoothstep(-.23,.24,northGrid.y+.34*drift))
          *smoothstep(2.15,5.3,garden+1.25*drift);
        float retained=.47+(wear-.47)*(.25+.75*resolved(.10))
          +.16*grit+.13*grain+.16*drift+.12*(seed-.5);
        vec2 poolOffset=slab.uv-.5+vec2(.36*(seed-.5),.44*drift);
        float broken=smoothstep(.39,.59,retained+.045*path-.29*dot(poolOffset,poolOffset));
        float trace=(.13+.87*path)*(.09+.91*broken)*(1.-.71*rim);
        stain=mix(stain,trace,reach);
        joint*=1.+reach*(.34*grit+.17*drift-.13-.16*path);
        fired*=1.+reach*(.12*grit-.23*smoothstep(.32,.49,grit));
      }
      fired*=1.-.56*stain-.19*rim;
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
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,drainPixel,jr,jh);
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
      // IMG_2539/2540. Provisional pinholes on the approach faces.
      // Subtract neighbouring samples to avoid adding broad colour wash.
      if (wp.y<.05 && verge.x> -5. && verge.x< -1.13 && abs(verge.y)<.84 && g_fw<.0204) {
        float reach=smoothstep(-5.,-4.06,verge.x)*(1.-smoothstep(-1.57,-1.13,verge.x))
          *(1.-smoothstep(.60,.84,abs(verge.y)));
        Tile face=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        // Clear the irregular mortar edge and its filtered fringe.
        float inside=smoothstep(.015+.56*g_fw,.027+g_fw,face.edge);
        float grain=vnoise2(p*84.)-vnoise2(p*84.+vec2(.81,.67));
        float pit=smoothstep(.20,.40,-grain);
        float detail=.17*grain-.145*pit;
        // Close up, break the dark streaks into separate fired-clay pits.
        // Estimate a 4 mm opening, centred near each negative noise peak.
        if (g_fw<.0072) {
          vec2 cell=p*84.+vec2(.31,.17);
          vec2 offset=fract(cell)-.5-.20*(hash22(floor(cell))-.5);
          float blur=clamp(42.*g_fw,.09,.21);
          float hole=1.-smoothstep(.17-blur,.17+blur,length(offset));
          float fine=.055*grain-.235*hole*smoothstep(.10,.33,-grain);
          detail=mix(fine,detail,smoothstep(.0038,.0072,g_fw));
        }
        jc*=1.+reach*inside*resolved(.034)*detail;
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
      bool ramp=w1.x<${i0(vs.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${i0(vs.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    // IMG_2196/2287. The last joint is at .725 m across, but cut
    // cotto continues to the .960 m riser and adjoining planters.
    // Stop on the existing cross joints, clear of the drain seating.
    if (abs(wp.y)<.001 && verge.x> -3.20 && verge.x< -.28
        && verge.y>.52 && (verge.y<1.02 || stepToe)) {
      float aa=clamp(.5*drainPixel.x,.007,.017);
      float cut=smoothstep(-3.182-aa,-3.182+aa,verge.x)
               *(1.-smoothstep(-.30-aa,-.30+aa,verge.x));
      border*=1.-cut*smoothstep(.52,.61,verge.y);
    }
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if (gateRun) {
      // Flush grey pebble strip. Keep its edge on the third full column
      // even at grazing angles. Fine stone fades before the binder.
      float blend=1.-smoothstep(8.1,8.75,garden);
      float strip=clamp(.5+(abs(northGrid.y)-.63)/northPixel.y,0.,1.);
      border=mix(border,strip,max(blend,smoothstep(.70,.75,abs(northGrid.y))));
      float chips=(vnoise2(p*83.)-.5)*resolved(.023);
      float binder=(vnoise2(p*13.)-.5)*resolved(.14);
      grit+=blend*(.94*chips+.35*binder);
    }
    // IMG_3173, 2517 and 2459. The grey stone continues across the
    // apron. Follow the actual stair toe and both projecting plinths
    // rather than widening the strip over the cut clay. Widths estimated.
    if (abs(wp.y)<.001 && northGrid.x>20.099 && northGrid.x<23.702
        && northGrid.y>.56 && northGrid.y<1.44) {
      vec2 hall = p-uRectA[0].xy;
      vec2 hallAxis = uRectA[0].zw;
      float along = dot(hall,hallAxis);
      float lateral = abs(dot(hall,vec2(-hallAxis.y,hallAxis.x)));
      // The binder follows straight cuts at the projecting corners.
      float pier = .17-max(-.32-along,1.535-lateral);
      float tip = min(northGrid.y-.63,lateral-1.65);
      float reach = max(max(pier,tip),along+.22);
      float aa = clamp(.5*max(northPixel.x,northPixel.y),.003,.028);
      // Ease both the edge filter and the grain into the lane margin
      // beyond the cut tiles. Keep the full width against the plinth.
      float fade = smoothstep(20.099,20.23,northGrid.x)*(1.-smoothstep(23.62,23.702,northGrid.x));
      border = mix(border,max(border,smoothstep(-aa,aa,reach)),fade);
      grit += fade*(.76*(vnoise2(p*83.)-.5)*resolved(.023)
                  + .30*(vnoise2(p*13.)-.5)*resolved(.14));
    }
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    // IMG_2464/2540. Dry, weathered approach tiles. The roughness
    // estimate fades out before the channel and across the margins.
    if (wp.y<.05 && verge.x> -8.8 && verge.x< -2.18 && abs(verge.y)<.95) {
      float clayWear = smoothstep(-8.8,-6.2,verge.x)*(1.-smoothstep(-3.35,-2.18,verge.x))
        *(1.-smoothstep(.74,.95,abs(verge.y)));
      // Let the firing variation converge at joints and in the distance.
      Tile slab = tileLattice(tileP,vec2(pitch),0.);
      float detail = resolved(.32)*smoothstep(.004,.016+g_fw,slab.edge);
      float dry = .75+.105*mix(.5,hash21(slab.id+31.27),detail);
      rough += clayWear*max(0.,dry-rough);
    }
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
      // IMG_2265/2286. Darker aggregate along the planter side.
      // Blend the first few centimetres into the original stone nose.
      float exposed=smoothstep(.0,.06,tileP.x)*smoothstep(.57,.69,verge.y);
      aggregate*=1.-exposed*(.24-.34*weather);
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
    // IMG_3169/3170. Match the overlapping apron exactly where it
    // flares towards the patio. Fade back before the pool path fork.
    float apron = abs(wp.y)<.001 ? smoothstep(.14,.28,-garden)
      *(1.-smoothstep(7.45,8.43,-garden))*(1.-smoothstep(1.95,2.75,abs(gateSide))) : 0.;
    if (apron>0.) {
      c=gateStone(p,g_fw,0.,rough,h);
      if (apron<1.) {
        float r0,h0;
        vec3 original=brokenStone(p,g_fw,r0,h0);
        c=mix(original,c,apron);
        rough=mix(r0,rough,apron);
        h=mix(h0,h,apron);
      }
    } else c=brokenStone(p,g_fw,rough,h);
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
    gardenTurf = max(gardenTurf,westTurf);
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
      vec2 q = p-vec2(${o.at.map(i0).join(",")});
      vec2 cs = vec2(${i0(Math.cos(s))},${i0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(i0).join(",")});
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
  for (int i = 0; i < ${po.mats}; i++) {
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
  // IMG_3169/3170. Short, unevenly cut turf reaches across the last
  // few centimetres of limestone. Keep this a surface finish on the
  // gate approach. Leave the path geometry and the pool edge alone.
  float joint=clayEdge-.36;
  bool fringe=kind>4.5 && abs(joint)<.14 && (gateSide<-.7 || garden< -5.55)
    && abs(northGrid.y)>.94 && abs(northGrid.y)<1.26 && northGrid.x>1.3;
  if (abs(wp.y)<.001 && (kind==4. || fringe) && garden<-.14 && garden> -12.1
      && gateSide> -7.4 && gateSide<18. && p.x> -183.) {
    float reach=smoothstep(.14,.65,-garden)*(1.-smoothstep(9.5,12.1,-garden))
      *smoothstep(-7.4,-4.2,gateSide)*(1.-smoothstep(13.,18.,gateSide))*smoothstep(-183.,-179.,p.x);
    vec2 field=northGrid;
    float group=vnoise2(field*vec2(3.4,4.7))-.5;
    float cut=gateTuft(field,mat2(14.,-6.,7.,23.),grassDx,grassDy);
    field+=.012*vec2(group,cut);
    float blade=gateTuft(field,mat2(34.,14.,-29.,112.),grassDx,grassDy);
    float tip=gateTuft(field,mat2(61.,-39.,46.,138.),grassDx,grassDy);
    float fibre=gateTuft(field,mat2(96.,58.,-95.,86.),grassDx,grassDy);
    float stems=.53*blade+.65*tip+.78*fibre;
    // Irregular, dusty roots at the edge. Break the silhouette on
    // two scales while retaining a narrow contact below the tips.
    float overhang=max(.002,.035+.071*group+.059*cut+.040*stems);
    float span=clamp(.52*northPixel.y,.003,.026);
    float d=joint+overhang;
    float cover=fringe ? smoothstep(-span,span,d) : 1.;
    float edge=1.-smoothstep(.006,.071+.055*cut,d);
    float dry=clamp(.16+.18*group+.13*cut+.28*stems+.26*edge,.01,.86);
    vec3 turf=mix(vec3(.088,.148,.045),vec3(.323,.286,.147),dry);
    turf=mix(turf,vec3(.189,.132,.074),.53*edge);
    turf*=clamp(1.+.13*group+.25*cut+.84*stems,.32,2.08);
    float contact=1.-smoothstep(.002,.026+span,abs(d));
    s.ao*=1.-.32*reach*contact;
    c=mix(c,turf,reach*cover);
    h=mix(h,.0022+.0011*cut+.002*stems-.0016*edge,reach*cover);
  }
  // IMG_3169 and 3170. Occlude indirect light beneath the leaning yucca
  // and the two runs of flowers in gateBorder. Estimated contact radii
  // in GATE metres, continuous across the lawn and broken stone.
  if (abs(wp.y)<.001 && kind>3.5 && garden< -4.8 && garden> -9.2 && gateSide>1. && gateSide<3.9) {
    vec2 q=vec2(-garden,gateSide);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    float bin=1.-smoothstep(.083,.42,length(q-vec2(8.34,1.78)));
    float flank=length(q-vec2(clamp(q.x,7.22,8.33),clamp(q.y,2.20,3.09)));
    float border=1.-smoothstep(.06,.49,flank);
    s.ao*=1.-max(max(.62*flowers,.79*(1.-smoothstep(.20,.58,foot))),max(.8*bin,.68*border));
  }
  if (planterToe<.32) {
    // Match the turn of addGateBed and its continuation on southApron.
    float grit=vnoise2(p*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,planterToe))*(.43+.47*grit);
    s.ao*=(.51+.49*smoothstep(.0,.064,planterToe))*(.76+.24*smoothstep(.0,.29,planterToe));
    c*=1.-dust*vec3(.38,.44,.52);
    rough=mix(rough,.98,dust);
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
  ${B5}
  ${$5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function K5(t="terracotta"){const o=eo.steps.map(({front:e,back:n,width:s,top:c})=>`vec4(${[e,n,s,c].map(i0).join(",")})`);return he({key:t,surface:B2+`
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
  // IMG_2327/2196. Physical quarry tiles and recessed mortar on the
  // private steps. Only these pieces carry the negative clay seed.
  // Keep the choice constant across each primitive. Derivative helpers
  // outside the edge must use the same bump field as covered samples.
  if (vPSeed < 0.) {
    vec2 d = wp.xz-vec2(${eo.origin.map(i0).join(",")});
    vec2 along = vec2(${eo.along.map(i0).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${i0(eo.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${i0(eo.tile)}+.5);
    float column = clamp(floor((a+.5*run.z+.002)*count/run.z),0.,count-1.);
    float joint = .5*(run.x+run.y)-.002;
    float row = step(joint,c);
    float kiln = hash21(vec2(column,2.*course+row)+17.32);
    vec3 body = vec3(a,wp.y,c);
    float wear = (vnoise(body*26.)-.5)*resolved(.060);
    float sand = vnoise(body*117.)-.5;
    float grain = sand*resolved(.016);
    float pits = smoothstep(.31,.45,sand)*resolved(.016);
    vec3 red = mix(vec3(.456,.142,.101),vec3(.526,.174,.119),kiln);
    s.albedo = red*(1.+.085*wear+.10*grain-.14*pits-.09*smoothstep(.003,.020,depth));
    // IMG_2327. A millimetre of muted clay either side of the
    // four-millimetre cross joint. Integrate over the pixel footprint
    // to retain a quiet seam as the tread foreshortens.
    float span = max(g_fw,.001);
    float offset = abs(c-joint);
    float area = clamp((.003-offset)/span+.5,0.,1.)-clamp((-.003-offset)/span+.5,0.,1.);
    s.albedo *= 1.-.14*area;
    s.height = .00028*wear+.00018*grain-.00016*pits;
    s.rough = .84+.06*wear+.05*grain;
    return s;
  }
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function Z5(){return he({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${i0(z0.ox)},${i0(z0.oz)});
  vec2 axis = vec2(${i0(z0.ax)},${i0(z0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${i0(uo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${i0(uo.level.rampLength)},${i0(Z0-uo.level.rampAcross[0])});
  vec2 grid = sheet*vec2(60.,54.);
  float fw = max(length(dFdx(grid)),length(dFdy(grid)));
  float fade = (1.-smoothstep(.22,.76,fw))*smoothstep(.4,.9,wn.y);
  float radius = length(fract(grid)-.5);
  float rim = .06+min(.19,.38*fw);
  float stud = 1.-smoothstep(.33-rim,.33+rim,radius);
  vec2 cut = abs(fract(sheet*vec2(4.,3.)+.5)-.5)*vec2(15.,18.);
  float joint = (1.-smoothstep(.04,.105+.4*fw,min(cut.x,cut.y)))*fade;
  float dust = fbm2(p*6.);
  float wear = (dust-.46)*.48+.1*(vnoise2(p*24.)-.5);
  float top = mix(.34,stud,fade);
  s.albedo = mix(vec3(.217,.061,.060),vec3(.32,.094,.098),top)*(1.+wear-.26*joint);
  s.rough = .87-.2*top;
  s.height = (.00185*stud-.00058*radius)*fade-.00065*joint;
  return s;
}`})}function J5(){return he({key:"roof",surface:`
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
}`})}function Z1(t=new M0(.28,.14,.07),o="timber"){return he({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2692 and 2537. Cut the four grille leaves along the grain.
  // The joints use face UVs, but each length of wood has its own figure.
  float piece = abs(vPSeed);
  if (piece > 1.5 && piece < 9.5) {
    bool panel = piece > 3.5;
    vec2 axis = uCoverA[0].zw;
    vec2 offset = wp.xz - uCoverA[0].xy;
    float side = dot(offset,vec2(-axis.y,axis.x));
    float run = dot(offset,axis);
    vec2 cut = vec2(run,wp.y);
    if (piece > 2.5 && !panel) cut = cut.yx;
    float px = pfwidth(cut);
    cut.x += .32*side;
    cut += vec2(1.23,.47)*piece;
    float curl = vnoise2(cut*vec2(12.,2.8))-.5;
    cut.x += .012*curl;
    float grain = vnoise2(cut*vec2(88.,4.5))-.5;
    float pores = (vnoise2(cut*vec2(420.,28.))-.5)*(1.-smoothstep(.0008,.003,px));
    float figure = .32*curl + .36*grain*(1.-smoothstep(.004,.015,px)) + .43*pores;
    // Provisional chestnut stain, darker in the inset and less polished
    // close to the threshold. Keep the deeper tone on the NW leaf.
    float foot = 1.-smoothstep(.02,.30,wp.y-${i0(Y0+qs)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${i0(Y0+qs)};
      float end = y < .86 ? min(y-.10,.82-y) : min(y-.90,1.90-y);
      float edge = min(uv.x,.106-uv.x);
      s.ao = mix(.45,1.,smoothstep(.004,.030,end))*mix(.63,1.,smoothstep(.001,.009,edge));
      s.albedo *= .83;
    }
    return s;
  }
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
  // IMG_3167 and 3169. The patio shutters have a cooler, dark brown
  // finish. A separate seed marks the shadow inside each louvre bank.
  if (vPSeed>11.5 && vPSeed<13.5) {
    s.albedo = c*vec3(.37,.56,.94) + .009*grain;
    if (vPSeed>12.5) s.ao=.32;
  }
  // IMG_3169. The recessed top of each tilted blade is shaded by its
  // neighbour. Use the metric slat UV so the shadow follows the leaf.
  if (vPSeed>13.5 && vPSeed<14.5) {
    float edge = smoothstep(.022,.058,uv.y);
    s.albedo = c*vec3(.44,.69,1.12) + .014*grain;
    s.ao = 1.-.76*edge;
  }
  // The small private door is a lighter, weathered chestnut stain.
  if (vPSeed>14.5 && vPSeed<15.5) {
    s.albedo = c*vec3(1.22,1.36,1.64);
  }
  // The garden door still encodes its inset board heights as negative seeds.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${i0(Y0+qs)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Wr(t,o){return he({key:o,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  ${o==="ironBlack"?`
  // IMG_3170. Only the two covers and grate use these seeds. Filter the
  // raised checker pattern before it falls below a pixel in the lane.
  if (vPSeed < -3169.5) {
    vec2 d = vec2(uv.x+uv.y,uv.x-uv.y)*31.;
    float px = max(fwidth(d.x),fwidth(d.y));
    vec2 cell = abs(fract(d)-.5);
    float rib = (1.-smoothstep(.12,.21,min(cell.x,cell.y))) * (1.-smoothstep(.32,.95,px));
    float patina = vnoise2(uv*83.);
    vec3 casting = vPSeed < -3170.5 ? vec3(.18,.23,.26) : vec3(.082,.091,.097);
    s.albedo = casting*(.78+.46*patina+.17*rib);
    s.height = .00062*rib+.00016*patina;
    s.rough = .76-.15*rib;
    return s;
  }`:""}
  float n = fbm3(wp * 7.0);
  float wear = fbm3(wp * 23.0 + 3.0);
  // IMG_2522, 2537, 2692. Only the small Elena grille rods carry
  // this UV marker. Provisional rubbed green paint and dull bare metal.
  if (uv.x < -511.5) {
    float scuff = smoothstep(.61,.83,wear);
    vec3 paint = mix(uIron,vec3(.026,.056,.045),.46);
    s.albedo = mix(paint*(.76+.51*n),vec3(.062,.065,.054),.52*scuff);
    s.rough = .53+.16*scuff;
    s.height = .00018*n-.00009*scuff;
    return s;
  }
  float chip = smoothstep(0.68, 0.74, wear);
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function Q5(){return he({key:"glass",physical:!0,surface:`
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
}`})}function th(){const t=he({key:"awning",surface:`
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
}`});return t.side=Zo,t}function rr(t="leaves",o=.55){const e=he({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        // The instance transform already scales this local bend. Keep
        // the two detailed gate batches stiffer at the attached base.
        float flex = uv.x>1.5 ? .74*uv.y : 1.;
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0 * flex;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // Only the cupped hedge and yucca use this UV range. Keep their
  // detail attached to each leaf as it moves and fade subpixel veins.
  bool gateBlade=uv.x>1.5;
  if (gateBlade) uv.x-=2.;
  float vein = (1.-smoothstep(0.,.03,abs(uv.x-.5)))*.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  s.height = vein * 0.0004;
  ${t==="leaves"?`
  // IMG_3170. Gloss along the turned leaf edge, shadow on either
  // side of the fold and mottled tips on the gate and terrace hedges.
  if (!gateBlade && wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    float curl=abs(uv.x-.5);
    float glint=smoothstep(.24,.48,curl)*max(.0,wn.y+.22);
    float dotting=vnoise(wp*vec3(33.,42.,33.));
    float fold=smoothstep(.025,.16,curl)*(1.-smoothstep(.16,.42,curl));
    float tip=smoothstep(.33,.98,uv.y);
    s.albedo*=vec3(1.04,.96,1.07)*max(.36,.72+.57*dotting+.22*tip-.21*fold+.25*glint);
    s.rough=clamp(uLeafRough-.15*glint-.09*tip,.29,.78);
    s.height=.00033*vein+.00016*dotting;
  }`:t==="bracts"?`
  // The pale petals are opaque where several bracts overlap.
  if (wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    s.trans=.31;
    s.albedo*=.86+.19*smoothstep(.08,.9,uv.y);
  }`:""}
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
  ${t==="leaves"?`
  if (gateBlade) {
    // IMG_3170, 3167. The pale veins curve out of the rib, dividing
    // the waxy surface into cushions. Keep every mark in leaf space.
    float x=uv.x-.5, side=abs(x);
    float width=max(.001,fwidth(uv.x));
    float fine=1.-smoothstep(.026,.16,width);
    float y=uv.y, seed=vPSeed;
    float rib=(1.-smoothstep(.004,.019+width,side))*.028/(.028+width);
    vec2 st=uv*vec2(4.,8.)+seed*41.;
    float bloom=vnoise2(st*.54);
    float spots=vnoise2(st*3.4);
    float grain=(vnoise2(st*7.6)-.5)*fine;
    float rank=y*(4.6+2.1*seed)-side*(1.52+.6*y-.75*side)
      +seed+.41*x+.47*bloom+.10*spots;
    float footprint=fwidth(rank);
    float band=abs(fract(rank)-.5);
    float branch=(1.-smoothstep(.004,.055+.38*footprint,band))
      *(1.-smoothstep(.08,.5,footprint))*(1.-smoothstep(.13,.47,side));
    float rim=smoothstep(.445,.5,side)*(1.-smoothstep(.06,.29,width));
    float aged=smoothstep(.71,.94,seed)*smoothstep(.67,1.,y+.19*bloom);
    float stain=smoothstep(.67,.87,spots+.19*grain)*fine;
    float wax=clamp(.38+.38*bloom+.25*y-.56*aged-.21*stain,.0,1.);
    float cell=smoothstep(.03,.45,band)*(1.-smoothstep(.12,.47,footprint));
    // Deep evergreen, cool blue undersides and yellow-green new growth.
    // Younger shoots here share the same clipping line as mature wood.
    vec3 hue=mix(vec3(.62,.77,.73),vec3(.91,1.08,.61),smoothstep(.11,.95,seed));
    hue=mix(hue,vec3(1.29,1.03,.51),aged);
    hue=mix(hue,vec3(.80,.48,.24),stain*.61);
    float flush=.74+.46*smoothstep(.03,.82,y);
    s.albedo=hue*flush*(.48+.79*bloom+.98*rib+.42*branch+.48*rim
      +.26*(spots-.5)+.26*grain+.10*cell);
    float late=1.-smoothstep(.14,.48,uSunDir.y);
    float low=1.-smoothstep(-.38,.77,wn.y);
    float pocket=vnoise(wp*vec3(6.3,8.5,6.3));
    s.albedo*=mix(vec3(1.),vec3(.62,.80,1.08),late*low);
    s.albedo*=.73+.53*pocket;
    s.rough=.62-.42*wax+.08*rib;
    s.trans=clamp(.33+.39*y+.21*rim-.15*aged,.16,.94);
    // The petiole and the inner third sit behind newer leaves.
    s.ao=.46+.54*smoothstep(.0,.64,y+.13*bloom);
    s.height=.00033*rib+.00016*branch+.00058*bloom+.00024*cell
      +.00017*spots+.000042*grain+.00034*rim;
  }`:t==="fronds"?`
  if (gateBlade) {
    // IMG_3169. Fibres run lengthwise along the folded sword leaves.
    // Estimate a narrow, pale margin and an occasional drying tip.
    float width=max(.001,fwidth(uv.x)), u=abs(uv.x-.5);
    float edge=smoothstep(.456-.52*width,.50,u)*.064/(.064+width);
    float rib=(1.-smoothstep(.0,.031+.45*width,u))*.051/(.051+width);
    float grain=uv.x+.012*sin(5.*uv.y+vPSeed*21.);
    float band=(vnoise2(vec2(grain*6.+vPSeed*71.,uv.y*1.4))-.5)
      *(1.-smoothstep(.055,.27,width));
    float fibre=(vnoise2(vec2(grain*23.+vPSeed*39.,uv.y*2.8))-.5)
      *(1.-smoothstep(.018,.078,width));
    float dry=smoothstep(.71,.98,vPSeed)*smoothstep(.72,.99,uv.y+.12*band+.08*fibre);
    float blade=mix(.84,1.19,smoothstep(.09,.89,uv.y));
    vec3 stain=mix(vec3(.91,1.,1.05),vec3(1.16,1.04,.78),vPSeed);
    s.albedo=mix(stain,vec3(1.84,1.04,.64),dry)
      *(blade+.53*band+.58*fibre+.29*rib)+edge*vec3(1.49,1.16,.68);
    s.rough=.49+.21*dry-.16*edge+.12*band;
    s.trans=clamp(.32+.51*uv.y+.32*edge-.11*dry,.0,1.);
    s.height=.00042*rib+.00036*band+.00017*fibre-.00017*edge;
  }`:""}
  return s;
}`});return e.side=Zo,e}function q1(t=new M0(.2,.15,.11),o="bark"){return he({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  ${o==="bark"?`
  // IMG_3170. Provisional ashy bark split along the stem with short,
  // pale scales. Only the leaning gate yucca has negative radial UVs.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5) {
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse=1.-smoothstep(.014,.042,pixel);
    float fine=1.-smoothstep(.004,.016,pixel);
    float a=atan(grain.z+.000001,grain.x+.000001), y=wp.y;
    // Match the twelve winding channels carved into the cane. Each
    // rib splits into two irregular rows of scales with staggered ends.
    float channel=12.*a+1.24*sin(4.*a+y*1.61)+.63*cos(7.*a-y*2.4);
    float fibre=vnoise(grain*vec3(88.,12.,88.))-.5;
    float grit=vnoise(grain*vec3(173.,135.,173.))-.5;
    float split=smoothstep(.52,.98,cos(channel+.38*fibre))*coarse;
    float col=channel/3.14159265+.22*fibre+.14*(f-.5);
    float id=mod(floor(col),24.);
    vec2 seed=hash22(vec2(id,6.81));
    float row=y*(12.+8.*seed.x)+seed.y+.31*(f-.5)+.16*fibre;
    float chip=hash21(vec2(id,floor(row)))-.5;
    float side=abs(fract(col)-.5), end=fract(row);
    float d=min(.5-side,min(end,1.-end)-.26*side*side);
    float cut=(1.-smoothstep(.006,.102,d))*fine;
    float lip=smoothstep(.58,.94,end)*(1.-cut)*fine;
    float tone=.91+.39*(n-.5)+.39*coarse*fibre-.49*split
      +fine*(.49*chip+.76*grit)+.35*lip-.38*cut;
    s.albedo=mix(vec3(.181,.124,.091),vec3(.295,.256,.222),n+.22*lip)*max(.19,tone);
    s.ao*=1.-.26*split-.24*cut;
    s.height=.0028*coarse*fibre-.002*split+.0016*lip-.0023*cut+.0011*grit*fine;
  }`:""}
  ${o==="elena-east-bark"?`
  // IMG_3170. Thin, tapering green-brown forks between the leaves.
  if(uv.x>1.5) {
    float bud=smoothstep(.04,.98,uv.y);
    float fleck=vnoise(wp*255.);
    s.albedo=mix(vec3(.038,.022,.012),vec3(.066,.055,.017),bud)*(.45+fleck);
    s.ao=.69+.19*fleck;
    s.height=.00022*fleck;
  }
  // IMG_2458. Only the pollard's bole carries negative radial UVs.
  // Fade the estimated pale scales and old pruning scars at the fork.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5 && wp.y < 2.12) {
    float wood = smoothstep(.01,.19,wp.y)*(1.-smoothstep(1.75,2.12,wp.y));
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse = 1.-smoothstep(.023,.061,pixel);
    float fine = 1.-smoothstep(.006,.024,pixel);
    float scale = vnoise(grain*vec3(28.,17.,28.))-.5;
    float fleck = vnoise(grain*vec3(96.,68.,96.))-.5;
    float y = wp.y+.019*scale+.045*uv.y;
    float collar = length(vec2(uv.y-.038,(y-1.26)*.73));
    float cut = min(abs(y-.46),min(abs(y-.79),abs(collar-.059)));
    float scar = (1.-smoothstep(.004,.019+.45*pixel,cut))*.016/(.016+pixel);
    float grainValue = coarse*(1.24*scale+.72*(f-.5)-1.03*scar) + fine*1.48*fleck;
    s.albedo *= mix(vec3(1.),vec3(1.14,1.17,1.19)*clamp(1.+grainValue,.32,1.96),wood);
    s.height += wood*(coarse*(.0027*scale-.0036*scar)+.002*fine*fleck);
  }`:""}
  ${o==="elena-fork-bark"?`
  // IMG_2461. The grille trunk shares its batch with the short hedge
  // at the gate. Restrict the provisional grey flakes to the trunk.
  float px = max(length(dFdx(wp)),length(dFdy(wp)));
  float mask = smoothstep(38.,40.,wp.z)*(1.-smoothstep(.008,.023,px));
  if (mask > 0.) {
    float scale = vnoise(wp*vec3(48.,19.,48.));
    float split = smoothstep(.56,.79,scale+.33*(f-.5));
    float fleck = smoothstep(.48,.78,vnoise(wp*96.))*(1.-smoothstep(.004,.011,px));
    s.albedo *= 1.+mask*(vec3(.19,.26,.33)+1.25*fleck-.63*split);
    s.height += mask*(.0012*fleck-.0016*split);
  }`:""}
  ${o==="cervantes-trained-bark"?`
  // IMG_2342/2540. The lawn standard shares a batch with the trained
  // pair. Fade the estimated bark grain into the first fork.
  vec3 stem = wp - vec3(-154.30,0.,59.95);
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  float wood = (1.-smoothstep(.112,.161,length(stem.xz)))
    *smoothstep(.04,.155,wp.y)*(1.-smoothstep(.94,1.17,wp.y));
  if (wood > 0. && pixel < .024) {
    float broad = wood*(1.-smoothstep(.009,.024,pixel));
    float fine = wood*(1.-smoothstep(.0035,.012,pixel));
    float fibre = vnoise(stem*vec3(58.,8.5,58.));
    float groove = smoothstep(.56,.78,fibre+.18*(f-.5));
    float fleck = (f-.5)*broad;
    s.albedo *= 1.+vec3(.52,.59,.69)*fleck+vec3(.01,.025,.056)*broad
      -.31*fine*groove;
    s.height += .00069*fleck-.00064*fine*groove;
  }`:""}
  return s;
}`})}function eh(){return he({key:"pot",surface:`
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
}`})}function Za(t=null,o=new M0(.78,.78,.74),e="ceramic"){return he({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function oh(){return he({key:"coping",surface:`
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
}`})}function sh(){return he({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function nh(){return he({key:"foliagecore",surface:`
// IMG_3170. Recessed foliage behind the individual 3D shoots. Four
// overlapping layers of small, angled leaves replace blurry clumps
// at arm's length. A leaf and its shadow fit inside one jittered cell.
vec2 innerSpray(vec2 q,float pixel,float value) {
  float relief=0.;
  for(int i=0;i<4;i++){
    vec2 id=floor(q);
    vec2 seed=hash22(id+float(i)*31.);
    vec2 tilt=seed-.5;
    vec2 p=fract(q)-.5-.16*tilt;
    vec2 dir=vec2(tilt.x,tilt.y+.001);
    dir=dot(dir,dir)>.0001 ? normalize(dir) : vec2(0.,1.);
    float t=dot(p,dir)/(.32+.088*seed.y);
    float side=dot(p,vec2(-dir.y,dir.x))+.038*t*t;
    float w=(.125+.079*seed.x)*(1.-t*t)*(1.-.26*t);
    float sd=abs(side)-w;
    float mask=1.-smoothstep(-pixel,pixel,sd);
    float vein=(1.-smoothstep(.0,.014+pixel,abs(side)))*.033/(.033+pixel);
    float light=.17+.39*seed.x+.24*seed.y+.25*t+.23*clamp(side/pixel,-1.,1.)*dir.x;
    light*=.56+.55*smoothstep(-.9,.34,t)+.24*sin(21.*t-19.*abs(side));
    value*=.99-.32*(1.-smoothstep(0.,.083,sd));
    value=mix(value,light+.17*vein,mask);
    relief=mix(relief,.43+.24*t+.17*vein+max(.0,-sd),mask);
    q=mat2(.8,.6,-.6,.8)*q+vec2(5.37,1.71);
  }
  return vec2(value,relief);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  // IMG_3167/3169/3170. In the three clipped beds the gaps between
  // individual leaves show shaded wood and older olive foliage.
  if (wp.y>.45 && wp.y<1.86) {
    vec2 g=mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
           (wp.xz-vec2(${W0.ox},${W0.oz}));
    bool gateBed=abs(g.y-1.775)<.47 && g.x> -4.08 && g.x<0.;
    bool longBed=abs(g.x+5.60)<.76 && g.y>2.56 && g.y<15.78;
    bool endBed=abs(g.y-15.43)<.39 && g.x> -5.69 && g.x<.10;
    if (gateBed || longBed || endBed) {
      float tips=smoothstep(.8,gateBed ? 1.78 : 1.39,wp.y);
      vec3 interior=mix(vec3(.038,.043,.022),vec3(.069,.091,.041),tips);
      // IMG_3167. The lawn-facing side catches more reflected light
      // from pale paving than the narrow bed beside the gate.
      float lawn=gateBed ? 0. : smoothstep(.48,.93,wp.y);
      s.albedo=mix(vec3(.012,.014,.009),interior,detail);
      s.albedo*=1.+.55*lawn;
      // One diagonal projection across both runs avoids an axis
      // change at the corner. Fade the fine leaves as they recede.
      if (pixel<.029) {
        vec2 q=vec2(g.x+g.y,wp.y+.48*(g.x-g.y));
        float close=1.-smoothstep(.006,.029,pixel);
        vec2 spray=innerSpray(q*16.6,clamp(pixel*11.,.012,.18),.05+.28*detail);
        vec3 colour=mix(vec3(.002,.002,.001),interior*(.79+.18*lawn),spray.x);
        colour*=mix(vec3(.90,.94,1.04),vec3(1.12,1.06,.97),clump);
        s.albedo=mix(s.albedo,colour,close);
        s.height=.0034*close*spray.y;
        detail*=1.-.81*close;
        clump*=1.-.75*close;
      }
    }
  }
  s.height += 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function ah(){return he({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ch({centre:t,depths:o,steps:e}){return he({key:"water",uniforms:{uBasin:{value:new ss(...t,...o)},uFlight:{value:e?new ss(...e.start,...e.forward):new ss},uBend:{value:new ht(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function rh(){return he({key:"pooltile",physical:!0,surface:`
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
}`})}function Li(t=6){return he({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ih(){const t=he({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Zo,t}function ba(t,o){return he({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function lh(){return he({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${i0(z0.ox)},${i0(z0.oz)});
  vec2 axis = vec2(${i0(z0.ax)},${i0(z0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${i0(Xa.find(t=>t.side>0).bays[1])}
                          : ${i0(Xa.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${i0(Z0+.49)} : ${i0(Z0+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${i0(Y0+qs+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .301) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.y-matP.x,matP.x+matP.y)*.7071-vec2(.083,.028);
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.07+.056*row,.0735),vec2(.14,.147)) - vec2(.07,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.14+.5+.4*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      // Filter the individual fibres once several tufts share a pixel.
      // Keep the printed shapes distinct on the shaded threshold.
      float fine = 1.-smoothstep(.004,.019,aa);
      vec3 weave = mix(vec3(.414,.213,.101),vec3(.007,.004,.003),ink*(1.-worn));
      c = weave * (.62 + .64*mix(.25,f,fine) + .36*n);
      s.bump = .22+.78*fine;
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // The gate trough and the higher terrace beds use the coir batch
  // for recessed earth. Dark loam beneath the clipped leaves, 3170.
  if (wn.y>.9 && wp.x < -158. && wp.z>12. && wp.z<33.
      && min(abs(wp.y-.465),abs(wp.y-.457))<.001) {
    float chips=smoothstep(.55,.77,vnoise2(q*vec2(41.,63.)));
    c=mix(vec3(.128,.084,.048),vec3(.265,.174,.092),chips)*(.62+.93*f+.51*n);
    s.ao*=.76;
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
}`})}function hh(){return he({key:"soilmound",surface:`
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
}`})}function fh(t,o,e){const n=t.painted,s=t.ironBlack,c=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Ka(o(n),Array.from({length:25},(v,d)=>{const l=-5.22+d*.052,i=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,i,l],[11.36,i,l],[11.36,2.69,l]]}));for(let v=0;v<12;v++){const d=-5.074+v*.079;e(c,11.51,11.55,d,d+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const v of[-5.66,-3.39]){e(n,11.65,11.78,v-.63,v+.63,4,5.92),e(c,11.63,11.66,v-.5,v+.5,4.1,5.72);for(let d=0;d<24;d++)e(c,11.592,11.633,v-.48,v+.48,4.11+d*.066,4.161+d*.066);e(n,11.55,11.79,v-.66,v+.66,5.73,5.85)}function a(v,d,l,i,f,r,p){const w=v-l/2,b=v+l/2,x=(S,M,k,A,T,E,G)=>e(S,M,k,d+(r>0?A:-T),d+(r>0?T:-A),i+E,i+G),z=p==="gate";z||x(t.glass,w,b,0,.035,0,f);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,f+.065);if(x(n,w-.09,b+.09,0,.11,f,f+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),p==="grille"){for(let S=w;S<=b;S+=.106)x(s,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])x(s,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(s,S,S+.032,.035,.14,0,f);x(c,v-.024,v+.024,.034,.06,0,f);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:c,M,M+l/y-.003,.034,.063,.01,f)}for(const S of[w,v-.024,b-.048])x(c,S,S+.048,.06,.081,0,f);if(z){for(const S of[.01,f-.13])x(c,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)x(c,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[v,d,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(v,d,l,1.58,1.55,1,"grille");for(const[v,d,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(v,d,l,4.19,1.56,1,"shutter");for(const[v,d]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(v,d,1.38,4.05,1.63,-1,"shutter");for(const[v,d,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,v,d,l-.22,l+.108,6.18,6.36),e(n,v,d,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const v of[11.87,12.91])e(c,v,v+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const v of[29.55,31.97]){const d=v<31;e(n,d?v-.03:32,d?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,d?v:32,d?29.68:v+.17,-1.86,-1.67,1.15,3.2),e(n,v-.03,v+.2,-1.9,-1.64,1.57,1.606)}Ka(o(n),Array.from({length:43},(v,d)=>{const l=Math.cos(Math.PI*(1-d/42)),i=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const v of[27.19,27.94])e(n,v,v+.06,.875,1.035,.42,.998);for(const[v,d]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,v,d,.947,1.08,.41,.91),e(n,v,d,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const v of[31.86,32.056])for(const d of[-1.44,-1.226])e(s,v,v+.02,d,d+.02,2.58,2.89);const h=Wr(new M0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=N5();u.name="cast-lid";const g=o(u);for(let v=0;v<48;v++){let d=function(f,r){const p=29.99+Math.cos(f)*.192;return[p,Qe(p)+r,-.63+Math.sin(f)*.192]};const l=v*Math.PI/24,i=(v+1)*Math.PI/24;for(const f of[1,-1]){const r=f>0?.004:-.01,p=[0,f,0],w=g.vertex([29.99,Qe(29.99)+r,-.63],p,0,0),b=x=>g.vertex(d(x,r),p,.192*Math.cos(x),.192*Math.sin(x));g.tri(w,b(f>0?i:l),b(f>0?l:i))}g.quad(d(l,-.01),d(l,.004),d(i,.004),d(i,-.01))}for(const[v,d,l]of[[0,9.79,-1.06],[0,Ya,1.06],[kn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=v;i<d;i+=.54){const f=Math.min(d,i+.54);e(n,i,f,l-.06,l+.06,.21,Qe(i)+.114),e(n,i,f,l-.049,l+.049,Qe(i)+.112,Qe(i)+.124)}for(const v of[.45,26.08]){const d=Qe(v);for(let l=0;l<57;l++)e(h,v-.055,v+.055,-1+l*.035,-.982+l*.035,d-.004,d+.007);for(const l of[v-.066,v+.055])e(h,l,l+.011,-1,1,d-.008,d+.008)}for(const[v,d,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=Qe(v)+(v<4?.075:.007);e(h,v-l/2,v+l/2,d-l*.42,d+l*.42,i-.03,i),e(h,v-l*.46,v+l*.46,d-l*.38,d+l*.38,i,i+.004);for(let f=-5;f<=5;f++){const r=v+f*l*.075;e(h,r-.004,r+.004,d-l*.34,d+l*.34,i+.004,i+.006)}}for(const[v,d]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Qe(v),i=v===1.8?2.83:.61;if(e(t.ironGreen,v-.065,v+.065,d-.065,d+.065,l,l+i),e(t.lanternPane,v-.11,v+.11,d-.11,d+.11,l+i-.16,l+i+.042),e(s,v-.133,v+.133,d-.133,d+.133,l+i+.04,l+i+.086),i>1){for(let f=0;f<9;f++){const r=.18-.017*f;e(s,v-r,v+r,d-r,d+r,l+i+.086+f*.02,l+i+.106+f*.02)}e(t.steel,v-.16,v+.16,d-.02,d+.086,l+2.28,l+2.39)}}}const V2=()=>he({key:"eva-pressed-clay",surface:i3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${i0(Ye.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${i0(Ye.face.porch)};
  bool tread=face==${i0(Ye.face.tread)};
  float approach=smoothstep(${i0(Ye.blendStart)},${i0(Ye.end)},uv.x);
  float pitch=(porch||tread)?${i0(Ye.porch.pitch)}:${i0(Ye.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${i0(Ye.porch.halfJoint)}:mix(${i0(Ye.clay.halfJoint)},${i0(Ye.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${i0(Ye.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),$2=()=>he({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  float dirt=(1.-smoothstep(.01,.22+drag*.19,y))*step(abs(n.y),.6);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.albedo*=1.-dirt*(.15+drag*.24);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),U2=()=>he({key:"eva-earth",surface:`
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
}`});function dh(t,o=1,e=!0){const n=new rs;n.name="W2",n.position.set(Ao.ox,0,Ao.oz),n.rotation.y=Math.atan2(-Ao.az,Ao.ax);const s=V2(),c=$2(),a=U2(),h=new Map;function u(M){return h.has(M)||h.set(M,new ze),h.get(M)}function g(M,k,A,T,E,G,P){u(M).box(k,G,T,A,P,E)}function v(M,k,A,T,E,G=0,P=!1){const I=[k,...l1.filter(L=>L>k&&L<A),A];function _(L,R){return[L,Qe(L)+G,R+(P?ys(L):0)]}for(let L=1;L<I.length;L++){const R=I[L-1],D=I[L];u(M).quadUV(_(R,T),_(R,E),_(D,E),_(D,T),[R,T],[R,E],[D,E],[D,T])}}let d=0;for(const M of Ye.drains)v(s,d,M-Ye.drainHalfWidth,-1,1),v(t.ironBlack,M-Ye.drainHalfWidth,M+Ye.drainHalfWidth,-1,1),d=M+Ye.drainHalfWidth;v(s,d,bo,-1,1,0,!0);const l=M=>{const[k,A]=X0(Ao,...pt(ks,Ye.ramp.end,-M));return[k,.5,A]};u(s).quadUV([bo,Qe(bo),ys(bo)-1],[bo,Qe(bo),ys(bo)+1],l(1.05),l(-1.05),[bo,-1],[bo,1],[bo+Ye.gate-Ye.ramp.end,1.05],[bo+Ye.gate-Ye.ramp.end,-1.05]),v(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Ya,3.6],[kn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])v(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){v(s,M,k,1,A);for(const T of[M-.11,k])g(c,T,T+.11,1.1,A,.25,Qe(T)+.115)}v(s,20.78,23.61,-1.5,-1),v(s,11.45,16.3,-1.82,-1),v(s,9.9,11.45,-5.15,-1),g(c,9.79,9.9,-6,-1,.26,Qe(9.9)+.12),v(a,9.9,11.45,-6,-5.15,.06),g(c,9.9,11.45,-5.25,-5.15,.26,.918),v(s,24.24,29.5,1,1.24),g(c,24.32,28.55,1.21,3.24,.3,.67);function i(M,k,A,T,E=2){g(c,M,k,A,T,0,Qe((M+k)/2)+E)}i(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])i(M,M+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),g(t.timber,6.025,6.975,3.58,3.67,.73,2.69),g(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),g(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),g(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),g(c,11.92,12.94,-3.52,-1.8,2.91,6.45),g(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),g(c,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){g(t.painted,M,k,-1.5,-1,0,Qe(M)+.29);const T=Qe(M)+.29;g(a,M+.066,k-.066,-1.5+.01,-1.078,T,T+.022),g(c,M,k,-1.078,-.992,T,T+.067);for(const E of[M,k-.066])g(c,E,E+.066,-1.5,-1.078,T,T+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),g(c,29.68,32,-3.51,-1.8,3.13,6.31);function f(M,k,A,T,E,G,P=Ye.face.tread){const I=u(t.terracotta),_=[[M,G,A],[M,G,T],[k,G,T],[k,G,A]],L=_.map(([D,,j])=>[D,E,j]);I.quad(L[3],L[2],L[1],L[0]);for(let D=0;D<4;D++){const j=(D+1)%4;I.quad(L[D],L[j],_[j],_[D])}const R=u(s);R.seed=P,R.quadUV([M,G,A],[M,G,T],[k,G,T],[k,G,A],[M,A],[M,T],[k,T],[k,A]),R.seed=Ye.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,Ye.face.porch),g(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),g(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const r=(M,k)=>[M,Qe(M)+k,ys(M)-1],p=(M,k)=>[[30.82,k,-1.8],r(30.82,M),r(32,M),[32,k,-1.8]];Ko(u(t.painted),p(0,.805),0,.32);const w=F5();w.name="porch-mat",Ko(u(w),p(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(G,P)=>[G,Qe(G),P],E=G=>ys(G)-1;u(s).quadUV(T(M,A),T(M,E(M)),T(k,E(k)),T(k,A),[M,A-ys(M)],[M,-1],[k,-1],[k,A-ys(k)])}function b(M,k,A,T,E,G){const P=(I,_)=>[I,Qe(I)+E,_];Ko(u(G),[P(M,T),P(M,ys(M)-1-A),P(k,ys(k)-1-A),P(k,T)],0,.25)}const x=34.18,z=(M,k)=>[M,Qe(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,c),Ko(u(a),[z(32.08,-2.27),z(32.08,ys(32.08)-1.081),z(x-.08,ys(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,c);const y=(M,k)=>[M,Qe(M)+.24,ys(M)-1-k];Ko(u(c),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,bo,0,-1.96,.17,c),i(34.18,bo,-2.32,-1.91,2.27);const S=bo-32.94;u(c).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),v(s,29.5,bo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),g(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ka(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,T=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,T,.98],[A,T,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])g(c,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])g(c,M,k,1.006,1.262,2.61,2.716);g(c,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),g(c,28.65,29.84,1.04,3.42,3.01,6.26),g(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),g(t.painted,28.65,29.84,.93,1.96,.45,.71),g(t.painted,28.65,29.84,1.22,1.96,.71,.87),g(c,28.42,28.65,1.04,3.43,.42,6.26),g(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),g(c,32.04,32.94,.46,3.42,2.7,6.26),g(t.terracotta,32.04,32.94,.43,.66,.4,.57),g(c,31.91,32.04,.46,1.02,.31,6.26),g(c,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),fh(t,u,g),e&&R2(u,t,o);for(const[M,k]of h){const A=new Te(k.build(),M);A.name=M===s?"W2-clay":M===c?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(T=>t[T]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function ph(t,o){const e=new rs;e.name="W2-planting",e.position.set(Ao.ox,0,Ao.oz),e.rotation.y=Math.atan2(-Ao.az,Ao.ax);const n=new Map;R2(a=>(n.has(a)||n.set(a,new ze),n.get(a)),t,o);const s=new Set(Object.values(t)),c=Array.from(n,([a,h])=>{const u=new Te(h.build(),a);return u.name="W2-"+(Object.keys(t).find(g=>t[g]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of c)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function ir(t,o,e,n,s,c=s*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:c}}const{along:J1,across:Q1}=uo.pebbleMat,O2={id:"B0",lanes:_s,rectangles:ts,mats:[ir("walkway",z0,(J1[0]+J1[1])/2,(Q1[0]+Q1[1])/2,(J1[1]-J1[0])/2,(Q1[1]-Q1[0])/2),ir("inner",ho,4.85,0,.76),ir("miguel",xo,4.9,0,.8)]};function lr(t){return{value:new ss(t.ox,t.oz,t.ax,t.az)}}function uh(t){const o=c5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:lr(ks),uSouth:lr(Mo),uGateway:lr(W0),uDeck:{value:new ss(We.x0,We.x1,We.z0,We.z1)}}}function ta(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function H2(t){return ta(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const En={cervantes:ti(0),west:He(2,0),eva:on(0),east:on(bo),south:yn(0,0),alberto:He(La,0)},sa=[{id:"B0",bounds:h1,joins:["cervantes","east","south","alberto"],surface:O2},{id:"E1",bounds:ta([En.alberto,He(Ba,0)],6),joins:["alberto"]},{id:"W1",bounds:ta([En.west,En.cervantes,He(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ta([oa(-2,-2),oa(-2,10.5),oa(53,-2),oa(53,10.5),En.west,En.eva],3),joins:["west","eva"]},{id:"W2",bounds:ta([En.eva,En.east],4),joins:["eva","east"]},{id:"MP2",bounds:ta(Va.flatMap(({a:t,b:o,l:e,r:n,t:s,s:c})=>[yn(t,e),yn(t,s),yn(o,n),yn(o,c)]),4),joins:["south"]}],d1=H2(sa.map(t=>t.bounds)),mh={x0:-245,x1:-75,z0:-35,z1:135},Y2=H2([mh,j3,ta([[d1.x0,d1.z0],[d1.x1,d1.z1]],12)]),vh=sa.flatMap(t=>t.surface?[t.surface]:[]);function gh(t,o,e){const n=[{id:"W1",build:()=>S5(o,e)},{id:"W2",build:()=>ph(o,e)}],s=new Set(sa.map(a=>a.id));if(s.size!==sa.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(En)){const g=sa.filter(v=>v.joins.includes(a));if(g.length!==2||g.some(({bounds:v})=>h<v.x0||h>v.x1||u<v.z0||u>v.z1))throw Error("Unpaired or uncovered join "+a)}const c=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=sa.find(l=>l.id===a).bounds;let g;function v(){g==null||g.userData.dispose(),g=void 0}function d(l,i,f){const r=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-i,i-u.z1));if(!g&&r<=26)g=h(),t.add(g),g.updateWorldMatrix(!0,!0);else if(g&&r>(f?26:32))v();else return!1;return!0}return{update:d,release:v}});return{update(a,h,u=!1){let g=!1;for(const v of c)v.update(a,h,u)&&(g=!0);return g},dispose(){for(const a of c)a.release()}}}function wh(){const t=ui.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
// Only pilotMaterial binds the penumbra parameters and sun visibility.
// Keep the standard Three.js shadow lookup for ordinary props in view.
#ifdef PILOT_RECEIVER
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
#define BASE_SHADOW_LOOKUP getShadowOrig
#else
#define BASE_SHADOW_LOOKUP getShadow
#endif
float BASE_SHADOW_LOOKUP(`;ui.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function ji(t,o,e,n){const s=n??d1,c=n??Y2,a=new ht((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const g=u.matrixWorldInverse.copy(u.matrixWorld).invert(),v=n?[n]:sa.map(A=>A.bounds);let d=1/0,l=-1/0,i=1/0,f=-1/0;const r=new ht;for(const A of v)for(const T of[A.x0-3,A.x1+3])for(const E of[A.z0-3,A.z1+3])for(const G of[n?-4:-.5,8])r.set(T,G,E).applyMatrix4(g),d=Math.min(d,r.x),l=Math.max(l,r.x),i=Math.min(i,r.y),f=Math.max(f,r.y);let p=1/0,w=-1/0;for(const A of[c.x0,c.x1])for(const T of[c.z0,c.z1])for(const E of[n?-4:-1,14])r.set(A,E,T).applyMatrix4(g),p=Math.min(p,-r.z),w=Math.max(w,-r.z);u.left=d,u.right=l,u.bottom=i,u.top=f,u.near=Math.max(.5,p-5),u.far=w+5,u.updateProjectionMatrix();const b=l-d,x=f-i,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,Se.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const Ri="villacana-pilot-settings-v2";class Ci{constructor(o={}){G0(this,"value");G0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Ri)??"{}")}catch{}this.value={...Ai,...e,...o},this.value.quality in Gn||(this.value.quality=Ai.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Ri,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function xh(){const{scene:t}=await new Tl().loadAsync(Hl("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Dn.x,Dn.soil-.012,Dn.z),t.rotation.y=Dn.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Te))return;const e=o.material,n=e.name==="banana-leaf";o.material=he({key:e.name,params:{side:Zo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var c;return(c=e.emissiveMap)==null?void 0:c.dispose()}),e.dispose()}),t}const Fc=qc.terraces.find(t=>t.id==="north-pool-north-patios"),C1=qc.terraces.find(t=>t.id==="north-pool-west-terrace"),Vo=C1.rise,Fi=C1.outline,tc=C1.planting,Ja=Fc.rise,bh=Fc.planting;function X2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},c)=>{const a=t[c],h=t[(c+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),g=(h[0]-a[0])/u,v=(h[1]-a[1])/u,d=(f,r=0)=>[a[0]+g*f+v*r,a[1]+v*f-g*r],l=o.find(f=>f.edge===c),i=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:s,point:d,dx:g,dz:v,len:u,solid:i,cut:l,rise:e}})}const K2=X2(Fc),dn=X2(C1);function yh(t,o){const e=[],{thickness:n,coping:s}=C1.face;for(const{point:c,kind:a,dx:h,dz:u,len:g,cut:v,rise:d}of dn){const l=(E,G,P,I,_,L,R)=>{const[D,j]=c((G+P)/2,(I+_)/2);E.obox(D,j,h,u,P-G,_-I,L,R)};if(!v){if(e.push(c(0)),a==="house")continue;l(t.stucco,-.04,g+.04,0,n,-.06,d-.005),a==="face"&&l(t.painted,-.04,g+.04,-s.overhang,n,d-.005,d+s.height);continue}const{stair:i,width:f}=v,r=d/i.risers,p=(i.risers-1)*i.tread;e.push(c(0),c(0,p),c(f,p),c(f));for(const E of[-n,f])l(t.stucco,E,E+n,0,p,-.06,d-.005),l(t.painted,E,E+n,0,p,d-.005,d+s.height);const w=(E,G,P)=>{const[I,_]=c(E,G);return[I,P,_]};for(let E=0;E<i.risers;E++){const G=E*i.tread,P=E*r,I=E===i.risers-1;l(t.terra,0,f,G,I?G+.04:p,P,P+r-(I?.004:0));const _=Math.round(f/(r*.8));o.quadUV(w(0,G-.002,P),w(f,G-.002,P),w(f,G-.002,P+r),w(0,G-.002,P+r),[0,0],[_,0],[_,1],[0,1])}const b=f-.08,x=.12,z=p+.35,y=E=>r+.9+(d-r)*(E-x)/(z-x);for(const E of[x,p/2,z]){const G=r*Math.min(i.risers,1+Math.floor(E/i.tread));l(t.ironB,b-.02,b+.02,E-.02,E+.02,G-.004,y(E)),l(t.ironB,b-.049,b+.049,E-.05,E+.05,G-.003,G+.012),l(t.ironB,b-.031,b+.031,E-.031,E+.031,G+.011,G+.037),l(t.ironB,b-.025,b+.025,E-.025,E+.025,y(E)-.067,y(E)-.036)}const S=t.ironB,M=.0225,k=E=>[w(b-M,E,y(E)-M),w(b+M,E,y(E)-M),w(b+M,E,y(E)+M),w(b-M,E,y(E)+M)],A=k(x-M),T=k(z+M);S.quad(...A),S.quad(T[3],T[2],T[1],T[0]);for(let E=0;E<4;E++){const G=(E+1)%4;S.quad(A[E],T[E],T[G],A[G])}}o.horizontal(e,Vo),qh(t,Vo,o)}const Gs=.45,Z2=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],p1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},na=([t,o])=>pt(W0,t,o),_1=Z2.map(t=>t.map(na)),[Mh,zh]=Z2;function J2(t,o,e,n){const s=o[0]-t[0],c=o[1]-t[1],a=Math.hypot(s,c);return{line:(u,g=0)=>Array.from({length:13},(v,d)=>{const l=d/12,i=(2-u)*e+n*4*l*(1-l)-g;return na([t[0]+s*l-c*i/a,t[1]+c*l+s*i/a])})}}const yc=J2([-3.86,2.6],[-4.78,3.27],.32,.048),Mc=J2([-5.12,9.67],[-5.05,10.52],.3,.013),Xn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(na),...yc.line(2),...Mh.map(na),...Mc.line(2),...zh.map(na),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(na)];function Sh(t,o){return t<-177||t>-160||o<21||o>37?!1:io(t,o,Xn)||_1.some(e=>ws(t,o,e)<.47)||kh.some(e=>io(t,o,e)||ws(t,o,e)<.2)}const kh=[yc,Mc].map(t=>{const o=[...t.line(0),...t.line(2).reverse()];return[...o,o[0]]});function Ph(t,o){const e=t.slice(1).map(([c,a],h)=>Math.atan2(a-t[h][1],c-t[h][0])),n=[],s=(c,a,h=o)=>{n.push([t[c][0]+h*Math.cos(a),t[c][1]+h*Math.sin(a)])};for(const c of[1,-1]){const a=c===1?0:t.length-1,h=e[c===1?0:e.length-1];for(let u=0;u<=16;u++)s(a,h+c*Math.PI/2+Math.PI*(1-u/16));for(let u=a+c;u>0&&u<t.length-1;u+=c){const g=e[u-1],v=e[u];s(u,(g+v)/2+c*Math.PI/2,o/Math.cos((v-g)/2))}}return n}const Ah=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],Q2=Ah.map(na);function Eh(t,o){const e=([v,d],l)=>[v,l,d],n=t.painted.seed,s=o.seed;t.painted.seed=o.seed=3170,o.horizontal(Xn,Gs),o.horizontal(Q2,.009);const c=(v,d)=>{t.painted.quad(e(d,-.02),e(d,Gs),e(v,Gs),e(v,-.02))},a=yc.line(2),h=Mc.line(2),[u,g]=_1;c(Xn[0],Xn[1]),c(Xn[1],Xn[2]),c(Xn[2],a[0]),c(a[a.length-1],u[0]),c(u[u.length-1],h[0]),c(h[h.length-1],g[0]);for(const v of _1){const d=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=d.map(([i])=>Ph(v,i));for(let i=1;i<l.length;i++){const f=l[i-1],r=l[i],p=d[i-1][1],w=d[i][1];for(let b=0;b<f.length;b++){const x=(b+1)%f.length;t.painted.quad(e(f[b],p),e(f[x],p),e(r[x],w),e(r[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const v of[yc,Mc])for(let d=0;d<3;d++){const l=Gs*(d+1)/3,i=v.line(d),f=v.line(d,.014),r=v.line(d+1,.014);d<2&&o.horizontal([...i,...r.slice().reverse()],l),t.painted.seed=3171;for(let p=1;p<i.length;p++){const w=f[p],b=f[p-1],x=i[p],z=i[p-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),o.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),o.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,d<2)for(const p of[0,i.length-1]){const[w,b]=p===0?[i[p],r[p]]:[r[p],i[p]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,o.seed=s}function Ih(t){const o=new ze,e=[],{thickness:n,coping:s}=Fc.face,c=Ja;for(const{kind:a,point:h,dx:u,dz:g,solid:v,cut:d}of K2){const l=(x,z,y,S,M,k,A)=>{const[T,E]=h((z+y)/2,(S+M)/2);x.obox(T,E,u,g,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of v){const y=x===0?x-.02:x,S=d&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,c-.005),a==="face"&&l(t.painted,y,S,-s.overhang,n,c-.005,c+s.height)}if(!d)continue;const{at:i,width:f,stair:r}=d,p=i+f,w=r.tread,b=c/r.risers;e.push(h(i),h(i,w),h(p,w),h(p)),l(t.stucco,i,p,0,w,-.06,b-.004),l(t.stucco,i,p,w,w+.04,b-.006,c-.004),o.horizontal([h(i),h(i,w),h(p,w),h(p)],b);for(const x of[0,w]){const z=x===0?b:c;l(t.painted,i,p,x-.004,x+.052,z-.018,z+.006)}for(const x of[i-n,p])l(t.stucco,x,x+n,n-.002,w,-.06,c-.005),l(t.painted,x,x+n,n,w,c-.005,c+s.height)}return o.horizontal(e,c),yh(t,o),Eh(t,o),o}const tl=[0,.2,.7,.7],el=[.86,.2,1,.9],ol=[0,0,.7,.7];function hr(t,o,e){const{at:n,turn:s=0}=$o.furniture.find(i=>i.id===t),c=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=s*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[g,v,d,l]=o;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${g},${v}),vec2(${d/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${c}),.015,.455);`).join(`
`)}
    }
  }`}function fr(t,o){const{at:e,turn:n=0}=$o.furniture.find(h=>h.id===t),s=n*Math.PI/180,c=Math.cos(s),a=Math.sin(s);return`{
    vec2 q=mat2(${c},${a},${-a},${c})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Th(){const{table:t,shade:o,grey:e,fire:n}=p1;return he({key:"north-patio-stone",surface:v2+`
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
  vec2 stone = wp.xz;
  float stonePixel = length(fwidth(stone));
  bool gate = abs(vPSeed-3170.)<.01;
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  if(gate){
    // Share the apron pattern with the public path. Register each
    // vertical lip to the cut of the stone on the tread directly above.
    float course=floor(wp.y/.15+.5);
    float down=.15*course-wp.y;
    if(course>0.) stone+=vec2(.53,-.78)*(.15*course);
    s.albedo=gateStone(stone,facePixel,step(2.5,course),s.rough,s.height);
    if(wn.y<.5){
      float wash=vnoise(wp*32.);
      float chip=(vnoise(wp*116.)-.5)*(1.-smoothstep(.005,.018,facePixel));
      float lip=1.-smoothstep(.001,.005+.008*wash,down);
      float nick=smoothstep(.56,.83,wash+.62*chip+.17*lip);
      s.albedo*=vec3(.59,.53,.48)*(.76+.49*wash+.65*chip-.29*nick+.48*lip);
      s.height+=.0013*chip-.002*nick-.001*lip;
      s.ao*=.52+.48*smoothstep(.0,.012,.028-down);
    }
    if(course<.5){
      // Continue the ground's IMG_3170 contact around the gate bed
      // where this apron covers the path surface (addGateBed).
      vec2 g=mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
             (wp.xz-vec2(${W0.ox},${W0.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${_1.map(s=>s.slice(1).map((c,a)=>`{
        vec2 a=vec2(${s[a].join(",")}), d=vec2(${c.join(",")})-a;
        vec2 q=wp.xz-a;
        toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-.27);
      }`).join(`
`)).join(`
`)}
      s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    }
  } else s.albedo = brokenStone(stone, stonePixel, s.rough, s.height);
  // Project the chair feet in the same GATE frame as the furniture.
  if(wn.y>.99 && abs(wp.y-${Gs.toFixed(3)})<.001 && wp.z>20.) {
    vec2 g = mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
             (wp.xz-vec2(${W0.ox},${W0.oz}));
    float contact=footprint(g-vec2(${t.join(",")}),vec2(.375,.84),.023,.755);
    vec2 seat=abs(g-vec2(${t.join(",")}))-vec2(.73,0.);
    contact*=footprint(seat,vec2(.2,.23),.0125,.45);
    contact*=footprint(seat-vec2(0.,.60),vec2(.2,.23),.0125,.45);
    float mast=min(length(max(abs(g-vec2(${o.join(",")}))-.215,vec2(0.))),
                   length(max(abs(g-vec2(${e[0].toFixed(2)},${e[1]}))-.215,vec2(0.))));
    contact*=.40+.60*smoothstep(.0,.084,mast);
    contact*=.46+.54*smoothstep(.13,.30,length(g-vec2(${n.join(",")})));
    // Indirect shadow from the tabletop. At sunset the light comes
    // mainly from the western sky over the hedge. Project a short soft
    // silhouette towards the gate, retaining individual foot contacts.
    float low=1.-smoothstep(.14,.48,uSunDir.y);
    vec2 offset=g-vec2(${t.join(",")})+low*vec2(-.08,.48);
    float covered=length(max(abs(offset)-vec2(.36,.81),vec2(0.)));
    contact*=1.-(.25+.26*low)*(1.-smoothstep(0.,.49,covered));
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Ja.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${fr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${fr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${fr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Vo.toFixed(3)})<.001) {
    float contact=1.;
    ${hr("nw-terrace-table",tl,[[0,-.42]])}
    ${hr("nw-terrace-dining",el,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${hr("nw-terrace-bistro",ol,[[-.62,0],[.62,0]])}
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
  } else if(!gate && abs(wn.y)<.5) {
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
}`})}function qh(t,o,e){const n=t.painted;function s(f){const{at:r,turn:p=0}=$o.furniture.find(M=>M.id===f),w=p*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,T,E,G){const P=r[0]+b*M+x*k,I=r[1]-x*M+b*k;if(n.obox(P,I,b,-x,A,T,o+E,o+G),E>0){const _=(L,R)=>[P+(L*b*A+R*x*T)/2,o+E,I+(R*b*T-L*x*A)/2];n.quad(_(-1,-1),_(1,-1),_(1,1),_(-1,1))}}function y(M,k,A,T){for(const P of[-1,1]){for(const I of[-1,1])z(M+P*(A/2-.048),k+I*(T/2-.048),.041,.041,0,.728);z(M,k+P*(T/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,T-.112,.667,.725)}const E=8,G=(A-.06)/E;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,T,.725,.755),z(M,k+P*(T/2-.015),A-.06,.03,.725,.755);for(let P=0;P<E;P++)z(M+(P-3.5)*G,k,G-.004,T-.06,.726,.754)}function S(M,k,A,T=!1){const E=(G,P,I,_,L,R)=>T?z(M+P*A,k+G,_,I,L,R):z(M+G,k+P*A,I,_,L,R);for(const G of[-1,1])E(G*.205,-.2,.03,.03,0,.42),E(G*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let G=0;G<5;G++){const P=.485+G*.08;E(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const c=s("nw-terrace-table");c.table(...tl),c.chair(0,-.42,-1);const[a,h]=$o.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const u=(f,r,p)=>{const w=f*Math.PI/8;return[a+p*Math.cos(w),o+r,h+p*Math.sin(w)]},g=f=>u(f,f%2?1.17:1.08,f%2?.117:.169),v=f=>u(f,2.2,f%2?.054:.08),d=f=>u(f,2.52,.032);for(let f=0;f<16;f++)e.quad(g(f),g(f+1),u(f+1,1.26,.02),u(f,1.26,.02)),e.quad(g(f),v(f),v(f+1),g(f+1)),e.quad(v(f),d(f),d(f+1),v(f+1));const l=s("nw-terrace-dining");l.table(...el);for(const f of[-1,1])for(const r of[-.25,.25])l.chair(.86+r,.2+f*.75,f);const i=s("nw-terrace-bistro");i.table(...ol);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const u1=29.04,zc=[1.3,2.2,4.7,5.6,6.5,7.4];function sl(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(Po.gateway.opening[1]-.022),s=Math.cos(o),c=-t*Math.sin(o);return{a:e-.75*s,c:n-.75*c,da:s,dc:c}}function _h(t,o){if(t<-3.6&&Math.hypot(t+3.6,o-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,s,c,a)=>{const h=Math.max(n-t,0,t-s),u=Math.max(c-o,0,o-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c:s,da:c,dc:a}=sl(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*c+(o-s)*a));return Math.hypot(t-n-h*c,o-s-h*a)<.216}if(o<0)return e(.13,8.75,-1.33,-1.125);for(const n of zc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function Gh(t,o){const e=Math.abs(o);if(t<-.56||t>.25||e<Z0-.326||e>Z0+.53)return!1;const n=(c,a,h,u)=>{const g=Math.max(c-t,0,t-a),v=Math.max(h-e,0,e-u);return g*g+v*v<.2*.2},s=Z0+.3;return o<0?n(-.33,.048,Z0-.126,s+.028)||n(-.36,-.28,Z0-.05,s):n(-.317,.043,Z0-.123,s+.026)||n(-.329,-.317,1.622,s+.026)||n(-.332,.036,Z0-.097,s+.022)||n(-.344,-.332,1.622,s+.022)}const ia=Ge(Po.lane.to,[Po.lane.to[0]-Po.lane.from[0],Po.lane.to[1]-Po.lane.from[1]]),nl=.0101,Ns=.742,Dh=(t,o)=>pt(ia,-t+nl*o,o);function Wh(t,o){if(Math.abs(t-ia.ox)>2.1||Math.abs(o-ia.oz)>2.1)return!1;const[e,n]=X0(ia,t,o),s=-e+nl*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Lh(t){const s=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],c=v=>{const d=v+.175,l=-.544+v,i=[pt(W0,l,1.775-d)];for(let f=0;f<=40;f++){const r=f*Math.PI/40;i.push(pt(W0,-3.6-d*Math.sin(r),1.775-d*Math.cos(r)))}return i.push(pt(W0,l,1.775+d)),i},a=t.painted,h=a.seed;a.seed=3170;const u=s.map(([v])=>c(v));a.horizontal(u[0],s[0][1],!1);const g=(v,d)=>{const[l,i]=u[v][d];return[l,s[v][1],i]};for(let v=0;v<u[0].length;v++){const d=(v+1)%u[0].length;for(let l=1;l<s.length;l++)a.quad(g(l-1,v),g(l-1,d),g(l,d),g(l,v))}a.seed=h,t.coir.horizontal(u[u.length-1],s[s.length-1][1])}function jh(t){const o=(e,n,s,c)=>{const a=c.map(([h,u])=>Dh(h,n*u));n<0&&a.reverse(),e.horizontal(a,s);for(let h=0;h<a.length;h++){const[u,g]=a[h],[v,d]=a[(h+1)%a.length];e.quad([u,-.012,g],[v,-.012,d],[v,s,d],[u,s,g])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,c=n?7.34:1.81,a=Ns,h=.886,u=h-.006,g=t.painted.seed;t.painted.seed=n?2800:2197,o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,c],[a,c]]),t.painted.seed=g,n?o(t.coir,e,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,c],[u,c]]):o(t.coir,e,.138,[[u,u],[s,u],[s,c],[u,c]])}}function Rh(t){const[,o,e]=_s.find(h=>h.id==="cervantes").pts,n=Ge(o,[e[0]-o[0],e[1]-o[1]]),s=(h,u,g,v,d,l,i)=>{const[f,r,p,w]=Be(n,u,g,-d,-v),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(p,l),b(p,i),b(w,i)),h.quad(b(r,l),b(f,l),b(f,i),b(r,i)),h.horizontal([f,r,p,w],i)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Lo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Lo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[c,a]=pt(n,3.45,-1.385);t.coir.obox(c,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ch(t){const o=new ze,e=(c,a,h,u,g,v)=>{const[d,l]=pt(ia,-(c+a)/2,(h+u)/2);o.obox(d,l,ia.ax,ia.az,a-c,u-h,g,v)};o.seed=-1,e(.768,1.205,-Ns,Ns,-.006,.0015),o.seed=0,e(.9,1.06,-Ns,Ns,.0015,.003),o.seed=1,e(.9,.914,-Ns,Ns,.003,.006),e(1.046,1.06,-Ns,Ns,.003,.006);for(let c=0;c<=49;c++){const a=(c-24.5)*.03;e(.914,1.046,Math.max(-Ns,a-.008),Math.min(Ns,a+.008),.003,.006)}const n=he({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = normalize(vec2(19.67,33.76));
  vec2 rel = wp.xz-vec2(-145.08,52.69);
  float along = dot(rel,vec2(-axis.y,axis.x));
  float across = -dot(rel,axis);
  float span = length(vec2(dFdx(along),dFdy(along)));
  float pixel = max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
  float grit = (vnoise2(wp.xz*155.)-.5)*(1.-smoothstep(.003,.009,pixel));
  float chip = (vnoise2(wp.xz*62.)-.5)*(1.-smoothstep(.008,.021,pixel));
  if (vPSeed < -.5) {
    // Pale exposed chips and a narrow dirt line against the iron.
    float dirt = 1.-smoothstep(.080,.099,abs(across-.98));
    s.albedo = vec3(.40,.377,.341)*(.97+1.02*grit+.79*chip)*(1.-.28*dirt);
    s.height = grit*.0011+chip*.0015;
    s.rough = .91;
  } else {
    // IMG_2967. Weathered oxide-red ribs over a darker seat. When
    // individual bars are unresolved, blend both towards their 16:14
    // area average. The longitudinal rails remain continuous.
    float rust = vnoise2(wp.xz*16.);
    float ribs = 1.-smoothstep(.009,.022,span);
    float rail = smoothstep(.063,.069,abs(across-.98));
    float cover = mix(16./30.,step(.5,vPSeed),max(ribs,rail));
    vec3 red = vec3(.41,.091,.087)*(.88+.25*rust+.26*grit);
    s.albedo = mix(vec3(.019,.009,.007),red,cover);
    float sky = uBounce*smoothstep(.12,.63,uSunDir.y);
    // Keep the indirect term weighted by the brighter ribs at distance.
    float reflected = cover/(cover+.058*(1.-cover));
    s.ao = mix(.34,1.+1.4*sky,reflected);
    s.rough = mix(.88,.66,cover)+.09*chip;
    s.metal = .07*cover;
  }
  return s;
}`}),s=new Te(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Lo(t,o,e,n,s,c,a){t.horizontal(Be(o,n,s,c,a),e,!1)}function Fh(t){const{from:o,to:e}=Po.lane,n=Ge(o,[e[0]-o[0],e[1]-o[1]]),s=(z,y,S,M,k,A,T)=>{const[E,G]=pt(n,(y+S)/2,(M+k)/2);z.obox(E,G,n.ax,n.az,S-y,k-M,A,T)},c=(z,y,S,[M,k,A,T],[E,G,P,I])=>{s(z,M,k,A,T,y,S),M<E&&Lo(z,n,y,M,E,A,T),G<k&&Lo(z,n,y,G,k,A,T),A<P&&Lo(z,n,y,E,G,A,P),I<T&&Lo(z,n,y,E,G,I,T)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),c(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=Po.gardenWindow,g=-1.5-u/2,v=-1.5+u/2,d=a+h;s(t.timberDark,19.675,19.715,g,v,a,d);for(let z=0;z<24;z++){const y=a+z*h/24;s(t.timberDark,19.713,19.73,g+.025,v-.025,y,y+h/24-.007),z>0&&Lo(t.timberDark,n,y,19.715,19.73,g+.025,v-.025)}s(t.painted,19.66,19.84,g-.045,v+.045,a-.075,a-.021),Lo(t.painted,n,a-.075,19.68,19.84,g-.045,v+.045),c(t.terra,a-.021,a+.005,[19.66,19.855,g-.053,v+.053],[19.66,19.84,g-.045,v+.045]);for(let z=0;z<=6;z++){const y=g+.02+z*(u-.04)/6;s(t.ironG,19.782,19.802,y-.009,y+.009,a,d)}for(const z of[a+.05,d-.055]){s(t.ironG,19.798,19.822,g,v,z,z+.023);for(const y of[g+.02,v-.02])s(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=pt(n,18.55,1.16),i=pt(n,19.55,.819),f=i[0]-l[0],r=i[1]-l[1],p=Math.hypot(f,r);t.painted.obox((l[0]+i[0])/2,(l[1]+i[1])/2,f/p,r/p,p,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(_,L,R)=>{const[D,j]=pt(n,19.952+_,L);return[D,R,j]},k=(_,L,R,D,j,C)=>{s(S,19.952+_,19.952+L,R,D,j,C),Lo(S,n,j,19.952+_,19.952+L,R,D)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(_,L,R)=>{for(let D=0;D<L.length;D++){const j=(D+1)%L.length;_.quad(L[D],L[j],R[j],R[D])}},T=new Sn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([_,L])=>new ht(0,L,_))),E=_=>{const L=T.getPoint(_),R=T.getTangent(_),D=(j,C)=>M(j,L.z-C*R.y,L.y+C*R.z);return[D(-.006,-.005),D(.006,-.005),D(.006,.005),D(-.006,.005)]};let G=E(0);S.quad(G[3],G[2],G[1],G[0]);for(let _=1;_<=54;_++){const L=E(_/54);A(S,G,L),G=L}S.quad(G[0],G[1],G[2],G[3]);const P=(_,L,R=0,D=.954)=>[M(R+_,D+_,L),M(R+_,D-_,L),M(R-_,D-_,L),M(R-_,D+_,L)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const _ of[-1,1])for(const L of[-1,1])A(S,P(.007,2.069,.062*_,.954+.062*L),P(.007,2.305,.106*_,.954+.106*L));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const I=_=>{const L=([D,j])=>Array.from({length:10},(C,F)=>{const K=F*Math.PI/5;return M(D*Math.cos(K),.954-D*Math.sin(K),j)});let R=L(_[0]);for(const D of _.slice(1)){const j=L(D);A(S,R,j),R=j}S.horizontal(R.map(([D,,j])=>[D,j]),R[0][1])};I([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),I([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+i[0])/2+.15*n.cx,(l[1]+i[1])/2+.15*n.cz,f/p,r/p,p,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),c(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=u1,b=(z,y,S,M,k,A,T)=>s(z,w+y,w+S,M,k,A,T);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Lo(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Lo(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Lo(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Lo(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),c(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Lo(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Lo(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Lo(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),c(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Lo(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Lo(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=pt(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(T,E)=>{const G=S?20:1,P=(I,_)=>{const L=Math.PI*(4*I/G+_/2+.25);return x(y+.013*Math.cos(L),1.608+.013*Math.sin(L),T+(E-T)*I/G)};for(let I=0;I<G;I++)for(let _=0;_<4;_++)t.ironG.quad(P(I,_),P(I+1,_),P(I+1,_+1),P(I,_+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal(Be(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(T,E,G)=>{const P=Math.PI*T/8;return x(y+(.045+E)*Math.cos(P),G,1.59+(.069+E)*Math.sin(P))};for(let T=0;T<16;T++){for(const E of[1.598,1.618]){const G=E===1.618?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,.008,E),A(P,.008,E),A(P,-.008,E),A(G,-.008,E))}for(const E of[-.008,.008]){const G=E<0?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,E,1.618),A(P,E,1.618),A(P,E,1.598),A(G,E,1.598))}}}Lh(t),jh(t),Rh(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Nh(t,o){const e=new ze,n=(a,h,u,g,v,d)=>{const[l,i]=pt(o,u1+a,(u+g)/2);e.obox(l,i,o.ax,o.az,h,g-u,v,d)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=u1+a;h>1.404&&Lo(e,o,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const g=1.4595+.486*h+.0287*u,v=(l,i,f)=>{const[r,p]=pt(o,u1+a+l*.174,1.859+i);return[r,g+f,p]},d=(l,i,f,r)=>e.quad(v(1,l,i),v(-1,l,i),v(-1,f,r),v(1,f,r));d(0,0,0,.005),d(0,.005,.0025,.0075),d(.0025,.0075,.041,.025),d(.041,.0175,0,0)}}const s=he({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${u1};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  float span=max(fwidth(u),.001);
  if (vPSeed < -1.5) {
    // IMG_2461. Estimate seven and five cut clay tiles. Carry the
    // same fine joints down the red edge, filtered at grazing angles.
    bool lower=vPSeed < -2.5;
    float halfWidth=lower?.657:.475;
    float pitch=2.*halfWidth/(lower?7.:5.);
    float tile=(u+halfWidth)/pitch;
    float gap=abs(fract(tile+.5)-.5)*pitch;
    float joint=clamp((.002-gap)/span+.5,0.,1.)-clamp((-.002-gap)/span+.5,0.,1.);
    joint*=1.-smoothstep(halfWidth-.008,halfWidth-.003,abs(u));
    float kiln=hash11(floor(tile)+vPSeed*7.);
    float wear=vnoise(wp*27.)-.5;
    s.albedo=mix(vec3(.254,.062,.039),vec3(.35,.105,.068),kiln)*(.98+.29*wear);
    s.albedo=mix(s.albedo,vec3(.21,.137,.103),joint);
    s.rough=.78+.12*wear;
    s.height=.00023*wear-.00052*joint;
    return s;
  }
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
  s.albedo=mix(s.albedo,vec3(dot(s.albedo,vec3(.2126,.7152,.0722))),.23);
  // IMG_2461. A cooler return from the open lane reaches the timber
  // between the projecting blades. The slat lips already receive a
  // stronger return than the backing. Keep the relief at the stiles.
  float sky = uBounce*smoothstep(.19,.64,uSunDir.y)
    *(.77+.23*smoothstep(1.44,2.28,wp.y));
  bool backing = vPSeed < -.5;
  float recess = backing ? 1. : (slat ? 1.-edge : .18);
  // Provisional faded stain in diffuse daylight. The shared bay
  // lighting also reads ao on the slats, so limit the leading edge.
  s.albedo *= 1.+sky*(vec3(.16,.32,.55)+vec3(.40,.48,.61)*recess);
  s.ao *= 1.+sky*(backing ? .95 : .17+.38*recess);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),c=new Te(e.build(),s);c.name="elena-grille-shutter",c.castShadow=c.receiveShadow=!0,t.add(c)}function Bh(t,o){const{from:e,to:n}=Po.lane,s=Ge(e,[n[0]-e[0],n[1]-e[1]]);Nh(t,s),Ch(t);const c=(y,S,M)=>{const[k,A]=pt(s,y,S);return new ht(k,M,A)},a=Xt(2461),h=new ze,u=[],g=[],v=new ht(0,1,0),d=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),T=new ht(-s.cx,0,-s.cz).cross(A).normalize(),E=A.clone().cross(T),G=(_,L,R)=>{const D=R*Math.PI/3;return _.clone().addScaledVector(T,L*Math.cos(D)).addScaledVector(E,L*Math.sin(D)).toArray()},P=y.clone().addScaledVector(A,-M*.55),I=S.clone().addScaledVector(A,k*.55);for(let _=0;_<6;_++)h.quad(G(P,M,_),G(P,M,_+1),G(I,k,_+1),G(I,k,_))},l=(y,S,M=!1)=>{d(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),T=k*2.4+a()*.5,E=new ht(Math.cos(T),a()-(M?.87:.53),Math.sin(T)).normalize(),G=new en().setFromUnitVectors(v,E);G.multiply(new en().setFromAxisAngle(v,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new go().compose(A,G,new ht(P,P,P))),g.push((M?new M0(.046,.064,.031):new M0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},i=(y,S,M)=>{const k=new Sn(y),A=6*(y.length-1),T=k.getPoints(A),E=new ht(-s.cx,0,-s.cz),G=T.map((P,I)=>{const _=k.getTangent(I/A),L=E.clone().cross(_).normalize(),R=_.clone().cross(L),D=ce.lerp(S,M,I/A)*(1+.06*Math.cos(1.2*I));return Array.from({length:10},(j,C)=>{const F=C*Math.PI/5+.016*I,K=D*(1+.09*Math.cos(3*F+.13*I));return P.clone().addScaledVector(L,K*Math.cos(F)).addScaledVector(R,K*Math.sin(F)).toArray()})});for(let P=1;P<G.length;P++){const I=G[P-1],_=G[P];for(let L=0;L<10;L++)h.quad(I[L],I[(L+1)%10],_[(L+1)%10],_[L])}for(const P of[0,A]){const I=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),_=h.vertex(T[P].toArray(),I,0,0),L=G[P].map(R=>h.vertex(R,I,R[0],R[2]));for(let R=0;R<10;R++){const D=(R+1)%10;h.tri(_,L[P?R:D],L[P?D:R])}}return T},f=c(28.264,1.861,.961),r=i([c(28.205,1.83,-.012),c(28.173,1.865,.445),c(28.249,1.84,.755),f,c(28.398,1.84,1.176),c(28.47,1.79,1.36),c(28.46,1.81,1.58),c(28.41,1.84,1.74),c(28.34,1.87,1.88)],.064,.026),p=[i([f,c(28.168,1.86,1.034),c(28.13,1.87,1.163),c(27.96,1.85,1.22),c(27.648,1.82,1.407)],.044,.019),i([r[24],c(28.413,1.78,1.239),c(28.352,1.73,1.368)],.022,.006),i([r[48],c(28.23,1.86,1.93),c(28.028,1.85,2.04),c(27.94,1.82,2.18),c(27.71,1.81,2.42)],.029,.012),i([r[43],c(28.43,1.78,1.96),c(28.39,1.76,2.11),c(28.32,1.79,2.32)],.019,.005),i([r[17],c(28.253,1.78,1.04),c(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=X0(s,M.x,M.z);l(y,c(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of p)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new ht((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new ht(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=c(S,M,.15),A=c(S,M,.35+a()*.09);d(k,A,.016,.011);for(let T=0;T<11;T++){const E=T*2.4+a()*.3,G=c(S+.105*Math.cos(E),M+.15*Math.sin(E),.43+a()*.21);l(k.clone().lerp(A,.35+.065*T),G)}}for(const y of[r[13],r[16],r[36],r[47],p[0][16],p[0][21],p[0][24],p[1][12],p[2][14],p[2][22],p[3][14],p[4][10]])for(const S of[-.085,.093])w(y,new ht(.17*(a()-.5),.24*a()-.113,S));const b=new Co;b.setAttribute("position",new Xe([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Xe([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Xr(b,o.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,g[S])});const z=new Te(h.build(),q1(new M0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const Vh=new Set(Rn.map(t=>t.id)),$h=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),re=(t,o,e)=>[t,o,e],fe=(t,o,e)=>new ht(t,o,e);function Uh(){const t=he({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Ds(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Cs(t,o){return ns(t)>0===o?t:[...t].reverse()}function Oh(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],c=t[(e+2)%t.length],a=(s[0]-n[0])*(c[1]-s[1])-(s[1]-n[1])*(c[0]-s[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Hs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,Pt(e,n));return Number.isFinite(o)?o:-1}function jt(t,o,e,n,s,c,a,h,u,g=h){if(c<=1e-4||a<=1e-4||u<=h)return;const v=-s,d=n,l=c*.5,i=a*.5,f=(y,S)=>[o+n*y+v*S,e+s*y+d*S],r=f(-l,-i),p=f(l,-i),w=f(l,i),b=f(-l,i),x=h-g,z=(y,S)=>t.quad(re(y[0],h,y[1]),re(S[0],h,S[1]),re(S[0],u,S[1]),re(y[0],u,y[1]),0,x);z(p,r),z(w,p),z(b,w),z(r,b),t.quad(re(r[0],u,r[1]),re(b[0],u,b[1]),re(w[0],u,w[1]),re(p[0],u,p[1])),t.quad(re(p[0],h,p[1]),re(w[0],h,w[1]),re(b[0],h,b[1]),re(r[0],h,r[1]))}function $e(t,o,e,n,s,c,a=s,h=c,u=Math.min(s,a),g=t,v=t){const d=e[0]-o[0],l=e[1]-o[1],i=Math.hypot(d,l);if(i<.01||c<=s||h<=a)return;const f=d/i,p=-(l/i)*n*.5,w=f*n*.5,b=[o[0]-p,o[1]-w],x=[o[0]+p,o[1]+w],z=[e[0]-p,e[1]-w],y=[e[0]+p,e[1]+w],S=s-u,M=a-u;g.quadUV(re(z[0],a,z[1]),re(b[0],s,b[1]),re(b[0],c,b[1]),re(z[0],h,z[1]),[0,M],[i,S],[i,c-u],[0,h-u]),v.quadUV(re(x[0],s,x[1]),re(y[0],a,y[1]),re(y[0],h,y[1]),re(x[0],c,x[1]),[0,S],[i,M],[i,h-u],[0,c-u]),t.quadUV(re(b[0],s,b[1]),re(x[0],s,x[1]),re(x[0],c,x[1]),re(b[0],c,b[1]),[0,S],[n,S],[n,c-u],[0,c-u]),t.quadUV(re(y[0],a,y[1]),re(z[0],a,z[1]),re(z[0],h,z[1]),re(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(re(b[0],c,b[1]),re(x[0],c,x[1]),re(y[0],h,y[1]),re(z[0],h,z[1])),t.quad(re(z[0],a,z[1]),re(y[0],a,y[1]),re(x[0],s,x[1]),re(b[0],s,b[1]))}function oo(t,o,e,n,s,c=s,a=.08){const h=e[0]-o[0],u=e[1]-o[1],g=Math.hypot(h,u);if(g<.01)return;const v=h/g,d=u/g,l=-d,i=v,f=.02,r=[o[0]-v*f,o[1]-d*f],p=[e[0]+v*f,e[1]+d*f],w=n*.5,b=n*.34,x=a*.42;Ka(t,[[re(r[0]-l*w,s,r[1]-i*w),re(r[0]-l*w,s+x,r[1]-i*w),re(r[0]+l*w,s+x,r[1]+i*w),re(r[0]+l*w,s,r[1]+i*w)],[re(p[0]-l*w,c,p[1]-i*w),re(p[0]-l*w,c+x,p[1]-i*w),re(p[0]+l*w,c+x,p[1]+i*w),re(p[0]+l*w,c,p[1]+i*w)]]),Ka(t,[[re(r[0]-l*w,s+x,r[1]-i*w),re(r[0]-l*b,s+a,r[1]-i*b),re(r[0]+l*b,s+a,r[1]+i*b),re(r[0]+l*w,s+x,r[1]+i*w)],[re(p[0]-l*w,c+x,p[1]-i*w),re(p[0]-l*b,c+a,p[1]-i*b),re(p[0]+l*b,c+a,p[1]+i*b),re(p[0]+l*w,c+x,p[1]+i*w)]])}function as(t,o,e,n,s,c=[],a=n){const h=Ds(e),u=ns(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const g=u>0?h:[...h].reverse(),v=c.map(Ds).filter(i=>i.length>=3&&Math.abs(ns(i))>.05).map(i=>ns(i)<0?i:[...i].reverse());o.horizontal(g,s,!0,void 0,v),t.horizontal(g,n,!1,void 0,v);const d=n-a,l=(i,f)=>{const p=ns(i)>0===f?i:[...i].reverse();for(let w=0;w<p.length;w++){const b=p[w],x=p[(w+1)%p.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(re(x[0],n,x[1]),re(b[0],n,b[1]),re(b[0],s,b[1]),re(x[0],s,x[1]),0,d)}};l(g,!0);for(const i of v)l(i,!1)}function Hh(t,o,e,n,s=[]){const c=Ds(e);if(c.length<3||Math.abs(ns(c))<.25)return;const a=Cs(c,!0),h=s.map(Ds).filter(u=>u.length>=3&&Math.abs(ns(u))>.1).map(u=>Cs(u,!1));for(let u=0;u<a.length;u++){const g=a[u],v=a[(u+1)%a.length],d=v[0]-g[0],l=v[1]-g[1],i=Math.hypot(d,l);if(i<.1)continue;const f=l/i,r=-d/i,p=(g[0]+v[0])*.5+f*.06,w=(g[1]+v[1])*.5+r*.06;jt(o,p,w,d/i,l/i,i+.16,.24,n-.06,n+.14)}if(h.length===0&&Oh(a)){const[u,g]=fa(a),v=n+.12,d=n+.72,l=a.map(([f,r])=>[bt(f,u,.34),bt(r,g,.34)]),i=a.map(([f,r])=>{const p=f-u,w=r-g,b=Math.hypot(p,w)||1;return[f+p/b*.14,r+w/b*.14]});for(let f=0;f<a.length;f++){const r=(f+1)%a.length;t.quad(re(i[r][0],v,i[r][1]),re(i[f][0],v,i[f][1]),re(l[f][0],d,l[f][1]),re(l[r][0],d,l[r][1]))}t.horizontal(l,d,!0)}else as(t,t,a,n+.02,n+.24,h)}function Ni(t,o,e,n,s,c,a,h,u,g,v,d=!0){const l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);jt(l,e+a*.02,n+h*.02,s,c,g,.04,u+.04,u+v-.04),jt(i,e+a*.032,n+h*.032,s,c,g+.06,.05,u,u+.05),jt(i,e+a*.032,n+h*.032,s,c,g+.06,.05,u+v-.05,u+v);for(const r of[-.5,0,.5])jt(i,e+s*(r*g)+a*.035,n+c*(r*g)+h*.035,s,c,.045,.05,u+.04,u+v-.04);if(jt(f,e+a*.055,n+h*.055,s,c,g+.14,.11,u-.05,u+.01),d){const r=g*.44;for(const p of[-1,1]){const w=p*(g*.5+r*.5+.03);jt(i,e+s*w+a*.04,n+c*w+h*.04,s,c,r,.04,u+.02,u+v-.02)}}}function la(t,o,e,n,s,c,a,h,u,g,v,d,l=.035){jt(e(t),n+h*(l*.5),s+u*(l*.5),c,a,v+.05,l,g-d*.5-.025,g+d*.5+.025),jt(e(o),n+h*(l+.012),s+u*(l+.012),c,a,v,.024,g-d*.5,g+d*.5)}function So(t,o,e,n,s,c,a=s,h=c){const u=e[0]-o[0],g=e[1]-o[1],v=Math.hypot(u,g);if(v<.16)return;const d=c-.08,l=h-.08;if(d<=s+.05||l<=a+.05)return;const i=Math.min(.06,v*.15),f=u/v,r=g/v,p=[o[0]+f*i,o[1]+r*i],w=[e[0]-f*i,e[1]-r*i],b=Math.max(.02,n-.22);$e(t,p,w,b,s,d,a,l)}function Bi(t,o){const e=Ds(t),n=Math.abs(ns(e));if(e.length<3||n<1)return null;const s=Cs(e,!0),c=s.length,a=[];for(let u=0;u<c;u++){const g=s[(u-1+c)%c],v=s[u],d=s[(u+1)%c],l=v[0]-g[0],i=v[1]-g[1],f=Math.hypot(l,i),r=d[0]-v[0],p=d[1]-v[1],w=Math.hypot(r,p);if(f<1e-4||w<1e-4)return null;const b=-i/f,x=l/f,z=-p/w,y=r/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([v[0]+b*o,v[1]+x*o]);else{const A=S/k,T=M/k,E=A*b+T*x,G=ko(o/Math.max(.35,E),o*.5,o*2.4);a.push([v[0]+A*G,v[1]+T*G])}}if(ns(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!io(u[0],u[1],s))return null;return a}function ha(t,o,e,n,s=.14){const c=n-.08;if(c<=e+.1)return;const a=Bi(o,s)??Bi(o,s*.65);if(a){as(t,t,a,e,c);return}const h=Cs(Ds(o),!0);for(let u=0;u<h.length;u++){const g=h[u],v=h[(u+1)%h.length],d=v[0]-g[0],l=v[1]-g[1],i=Math.hypot(d,l);if(i<.6)continue;const f=-l/i,r=d/i,p=d/i,w=l/i,b=[g[0]+p*.2+f*s,g[1]+w*.2+r*s],x=[v[0]-p*.2+f*s,v[1]-w*.2+r*s];io((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&$e(t,b,x,.04,e,c)}}function Yh(t,o,e,n,s,c,a,h){const u=Math.hypot(n,s)||1,g=n/u,d=s/u,l=-g,i=a*.5,f=h*.5,r=re(o-d*i,c-f,e-l*i),p=re(o+d*i,c-f,e+l*i),w=re(o+d*i,c+f,e+l*i),b=re(o-d*i,c+f,e-l*i);t.quadUV(r,p,w,b,[0,0],[1,0],[1,1],[0,1])}function zn(t,o,e,n,s,c,a,h,u,g,v=.024,d,l=.025){const i=Math.hypot(c,a)||1,f=c/i,r=a/i,p=r,w=-f;if(d){const b=Math.max(.014,v-.004);jt(o(d),n+f*(b*.5+.002),s+r*(b*.5+.002),p,w,u+l*2,b,h-g*.5-l,h+g*.5+l)}Yh(o(t.sign(e)),n+f*v,s+r*v,f,r,h,u,g)}function Xh(t,o,e,n,s,c,a){const h=Math.hypot(s,c)||1,u=s/h,g=c/h,v=-g,d=u,l=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const r of[-.72,.72]){const p=e+v*r,w=n+d*r;jt(l,p+u*.2,w+g*.2,v,d,.055,.06,a-.06,a+.44),jt(l,p-u*.22,w-g*.22,v,d,.055,.06,a-.06,a+.44),jt(l,p-u*.01,w-g*.01,v,d,.05,.48,a+.41,a+.46),jt(l,p+u*.02,w+g*.02,v,d,.045,.42,a+.61,a+.65),jt(l,p+u*.2,w+g*.2,v,d,.045,.045,a+.44,a+.63),c0(l,fe(p-u*.22,a+.42,w-g*.22),fe(p-u*.31,a+.86,w-g*.31),.022,.018,6)}jt(l,e,n,v,d,f-.16,.04,a+.38,a+.42);for(const r of[.18,.06,-.06,-.18])jt(i,e+u*r,n+g*r,v,d,f,.085,a+.44,a+.475);for(const[r,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])jt(i,e+u*r,n+g*r,v,d,f,.045,a+p-.04,a+p+.04)}function Vi(t,o,e,n,s,c,a=1.36,h=1.02,u=1.32){const g=o(t.greyBin),v=o(t.base.ironBlack),d=o(t.base.steel),l=Pt(e,n),i=-c,f=s,r=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+s*b+i*x,y=n+c*b+f*x;jt(v,z,y,s,c,.18,.08,l-.01,l+r*2)}const p=l+r*1.8,w=l+u-.14;jt(g,e,n,s,c,a,h,p,w,l),jt(g,e,n,s,c,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])jt(g,e+s*b,n+c*b,s,c,.06,h+.05,p+.08,w-.08,l);jt(v,e,n,s,c,a+.04,h+.04,w+.02,w+.12),jt(v,e,n,s,c,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])jt(d,e+s*(b*(a*.5+.05)),n+c*(b*(a*.5+.05)),s,c,.08,.08,w-.24,w-.16)}function Kh(t,o,e,n,s,c,a,h,u,g,v){const d=o(t.plaster),l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),r=g*.5,p=u+v-r,w=10;for(let x=0;x<w;x++){const z=-r+g*x/w,y=-r+g*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,r*r-S*S)),k=y-z+.004;jt(l,e+s*S+a*.02,n+c*S+h*.02,s,c,k,.04,u+.03,p+M);const A=r+.07,T=Math.sqrt(Math.max(0,A*A-S*S));jt(d,e+s*S+a*.04,n+c*S+h*.04,s,c,k+.01,.06,p+M,p+T)}jt(d,e+a*.06,n+h*.06,s,c,g+.2,.12,u-.07,u+.02);for(const x of[-1,1])jt(i,e+s*(x*(r+.02))+a*.03,n+c*(x*(r+.02))+h*.03,s,c,.05,.05,u,p);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*r,y=p+Math.sqrt(Math.max(0,r*r-z*z))-.02;c0(f,fe(e+s*z+a*b,u+.01,n+c*z+h*b),fe(e+s*z+a*b,y,n+c*z+h*b),.012,.012,6)}for(const x of[u+.35,p])c0(f,fe(e-s*r+a*b,x,n-c*r+h*b),fe(e+s*r+a*b,x,n+c*r+h*b),.012,.012,6)}function Ia(t,o,e,n,s,c,a,h,u,g,v,d=.22){const l=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),r=o(t.base.timberDark),p=g*.5,w=Math.min(p,v*d),b=u+v-w,x=10;for(let z=0;z<x;z++){const y=-p+g*z/x,S=-p+g*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/p,T=b+w*Math.sqrt(Math.max(0,1-A*A));jt(f,e+s*M+a*.018,n+c*M+h*.018,s,c,k,.036,u+.02,T),jt(i,e+s*M+a*.032,n+c*M+h*.032,s,c,k,.022,u+.05,T-.03);const E=p+.08,G=M/E,P=b+(w+.08)*Math.sqrt(Math.max(0,1-G*G));jt(l,e+s*M+a*.048,n+c*M+h*.048,s,c,k+.012,.08,T,P)}for(const z of[-1,1])jt(l,e+s*(z*(p+.045))+a*.042,n+c*(z*(p+.045))+h*.042,s,c,.09,.075,u,b+.02),jt(r,e+s*(z*(p-.02))+a*.038,n+c*(z*(p-.02))+h*.038,s,c,.036,.035,u+.03,b);jt(r,e+a*.04,n+h*.04,s,c,.036,.035,u+.03,u+v-.04),jt(l,e+a*.06,n+h*.06,s,c,g+.2,.12,u-.055,u+.015),jt(f,e+a*.04,n+h*.04,s,c,g+.14,.04,u-.075,u-.055)}function Zh(t,o,e){const n=o(t.plaster),s=o(t.base.ironBlack),c=o(t.base.steel),[a,h]=cs.wall.points,u=zs(cs.wall.top),g=.26,v=Math.max(1,Math.round(x2/12));for(let r=0;r<v;r++){const p=r/v,w=(r+1)/v,b=[bt(a[0],h[0],p),bt(a[1],h[1],p)],x=[bt(a[0],h[0],w),bt(a[1],h[1],w)],z=Pt(b[0],b[1]),y=Pt(x[0],x[1]),S=Math.min(z,y);$e(e,b,x,g,z-.3,u,y-.3,u,S),oo(e,b,x,g+.08,u,u,.09),So(n,b,x,g,z-.3,u,y-.3,u)}const d=xs.ax,l=xs.az,i=-xs.cx,f=-xs.cz;for(const r of[-2.5,-3.25,-4,-4.75,-5.5]){const[p,w]=vo(r,g*.5),x=Pt(p,w)+.16,z=.24;jt(e,p+i*.01,w+f*.01,d,l,z+.07,.03,x-.035,x+z+.035),jt(s,p+i*.022,w+f*.022,d,l,z,.024,x,x+z);for(const y of[.33,.67])jt(c,p+i*.034,w+f*.034,d,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function Jh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=cs.gatehouse.ring,[a,h]=fa(c),u=Pt(a,h),g=Hs(c),v=u+cs.gatehouse.height;as(e,e,c,g-.3,v,[],u),ha(n,c,g-.3,v,.14);const d=Cs(Ds(c),!0);for(let l=0;l<d.length;l++){const i=d[l],f=d[(l+1)%d.length],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=p/w,x=-r/w;jt(s,(i[0]+f[0])*.5+b*.05,(i[1]+f[1])*.5+x*.05,r/w,p/w,w+.16,.16,v-.14,v-.03),oo(e,i,f,.3,v,v,.1)}for(const l of Ms.windows){const i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=bt(i[0],f[0],l.along),M=bt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),Kh(t,o,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=Ms.plaque,i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=bt(i[0],f[0],l.along),M=bt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),la(t.base.ceramicWhite,t.base.ceramicBlue,o,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of Ms.wings){const i=l.from,f=l.to,r=Pt(i[0],i[1]),p=Pt(f[0],f[1]);$e(e,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1],Math.min(r,p)),oo(e,i,f,l.thickness+.06,r+l.heights[0],p+l.heights[1],.07),So(n,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1])}{const[l,i]=Ms.plinth.at,[f,r]=Ms.plinth.face,p=Math.hypot(f,r)||1,w=f/p,b=r/p,x=-b,z=w,y=Pt(l,i),S=Ms.plinth.width,M=Ms.plinth.height,k=Ms.plinth.depth;jt(e,l,i,x,z,S,k,y-.3,y+M,y),jt(n,l,i,x,z,S-.16,k-.16,y-.3,y+M-.06,y),jt(e,l,i,x,z,S+.08,k+.08,y+M,y+M+.06,y),zn(t,o,"picasso",l+w*(k*.5),i+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=Ms.pillar,[i,f]=[-111.8,-64.1],[r,p]=l.face,w=Math.hypot(r,p)||1,b=r/w,x=p/w,z=-x,y=b,S=Pt(i,f)+.22,M=.38,k=1.55;jt(n,i,f,z,y,M,M,S-.5,S+k,S),jt(n,i,f,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=i+b*(M*.5),T=f+x*(M*.5);la(t.base.ironBlack,t.base.ceramicWhite,o,A,T,z,y,b,x,S+k*.68,M*.72,.22,.018),la(t.base.ceramicWhite,t.disabledBlue,o,A,T,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<l.length;G++){const P=l[G],I=l[G+1],_=Pt(P[0],P[1]),L=Pt(I[0],I[1]),R=_+2.05,D=L+2.05;$e(e,P,I,.26,_-.35,R,L-.35,D,Math.min(_,L)),oo(e,P,I,.32,R,D,.07),So(n,P,I,.26,_-.35,R,L-.35,D)}const i=Ms.juanGrisMouth,[f,r]=i.plaque.face,p=-r,w=f,[b,x]=i.plaque.at,z=Pt(b,x);zn(t,o,"juangris",b+f*.13,x+r*.13,f,r,z+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=i.planter.at,M=Pt(y,S);jt(e,y,S,p,w,i.planter.width,i.planter.depth,M-.25,M+i.planter.height,M),jt(o(t.base.soil),y,S,p,w,i.planter.width-.14,i.planter.depth-.14,M+i.planter.height-.04,M+i.planter.height+.02);const[k,A]=i.cctv.at,T=Pt(k,A),E=o(t.base.steel);c0(E,fe(k,T-.2,A),fe(k,T+i.cctv.poleHeight+.6,A),.025,.022,8),jt(o(t.base.painted),k+f*.1,A+r*.1,p,w,.14,.16,T+i.cctv.poleHeight+.48,T+i.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],r=.918,p=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(rt,gt)=>[f[0]+r*rt+w*gt,f[1]+p*rt+b*gt],S=y(4,4.4),M=y(30.5,4.4),k=Pt(S[0],S[1]),A=Pt(M[0],M[1]);$e(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),oo(e,S,M,.32,k+1.25,A+1.25,.06),So(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const T=y(17.5,11.05),E=Pt(T[0],T[1]),G=24,P=8.5,I=7.4;jt(e,T[0],T[1],r,p,G,P,E-1,E+I,E),jt(n,T[0],T[1],r,p,G-.32,P-.32,E-1,E+I-.1,E);const _=y(17.5-G*.5,6.8),L=y(17.5+G*.5,6.8),R=y(17.5-G*.5,15.3),D=y(17.5+G*.5,15.3),j=E+I+.42;for(const[rt,gt]of[[_,L],[L,D],[D,R],[R,_]])$e(e,rt,gt,.3,E+I-.05,j),oo(e,rt,gt,.38,j,j,.07);const C=y(25.2,11.4),F=I+1.35;jt(e,C[0],C[1],r,p,7.2,7.6,E+I-.2,E+F,E),jt(e,C[0],C[1],r,p,7.46,7.86,E+F,E+F+.08,E);const K=y(22.6,6.8),st=Pt(K[0],K[1]);jt(l,K[0]+x*.03,K[1]+z*.03,r,p,2.35,.08,st-.05,st+2.55),jt(e,K[0]+x*.08,K[1]+z*.08,r,p,2.65,.14,st+2.55,st+2.75),jt(l,K[0]+x*.03,K[1]+z*.03,r,p,1.85,.08,st+3.45,st+5.75),jt(i,K[0]+x*.05,K[1]+z*.05,r,p,1.68,.04,st+3.5,st+5.68),jt(e,K[0]+x*.34,K[1]+z*.34,r,p,2.25,.68,st+3.28,st+3.45);const X=[K[0]-r*1.05+x*.62,K[1]-p*1.05+z*.62],it=[K[0]+r*1.05+x*.62,K[1]+p*1.05+z*.62];c0(l,fe(X[0],st+4.42,X[1]),fe(it[0],st+4.42,it[1]),.022,.022,6);for(let rt=0;rt<=6;rt++){const gt=rt/6,Gt=bt(X[0],it[0],gt),Ot=bt(X[1],it[1],gt);c0(l,fe(Gt,st+3.45,Ot),fe(Gt,st+4.42,Ot),.012,.012,5)}for(const rt of[10.5,16.5]){const gt=y(rt,6.8);Ia(t,o,gt[0],gt[1],r,p,x,z,E+4.15,1.25,1.35,.16)}}}function Qh(t,o,e){const n=o(t.plaster),s=o(t.binDado),c=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.steel),v=o(t.base.lifeRing),d=o(t.base.glass),l=o(t.base.painted),i=yo.binYard,f=i.front[0],r=i.front[1],p=i.northEnd[1],w=i.southEnd[1],b=i.roadFace[0],x=i.roadFace[1],z=Pt((f[0]+r[0])*.5,(f[1]+r[1])*.5),y=z+2.65,S=i.thickness;as(c,c,[f,r,p,b,x],z-.3,z+.02,[],z);{const[A,T]=vo(-11,-1.6),[E,G]=vo(-3,-1.6);$e(u,[A,T],[E,G],.12,z-.02,z+.03)}const k=(A,T,E)=>{const G=Math.hypot(T[0]-A[0],T[1]-A[1])||1;return[A[0]+(T[0]-A[0])*E/G,A[1]+(T[1]-A[1])*E/G]};{const A=Math.hypot(r[0]-f[0],r[1]-f[1]),T=(r[0]-f[0])/A,E=(r[1]-f[1])/A,G=E,P=-T,I=i.doorway.at-i.doorway.width*.5,_=i.doorway.at+i.doorway.width*.5,L=z+i.doorway.height,R=k(f,r,I),D=k(f,r,_);$e(e,f,R,S,z-.3,y,z-.3,y,z,e,s),$e(e,D,r,S,z-.3,y,z-.3,y,z,e,s),$e(e,R,D,S,L,y,L,y,z,e,s),oo(e,f,r,S+.06,y,y,.07),So(n,f,R,S,z-.3,y),So(n,D,r,S,z-.3,y),So(n,R,D,S,L,y);const j=k(f,r,i.doorway.at);jt(u,j[0],j[1],T,E,i.doorway.width,.08,z-.05,L);for(const F of[-1,1]){const K=F*(i.doorway.width*.25);jt(a,j[0]+T*K+G*.03,j[1]+E*K+P*.03,T,E,i.doorway.width*.48,.05,z+.02,L-.02),jt(g,j[0]+T*(F*.08)+G*.065,j[1]+E*(F*.08)+P*.065,T,E,.025,.035,z+.95,z+1.15)}const C=(F,K)=>{const[st,X]=k(f,r,F);return[st+G*(S*.5),X+P*(S*.5),z+K]};{const[F,K,st]=C(5.5,1.93);zn(t,o,"rubbish",F,K,G,P,st,.72,.92,.026,t.base.steel,.018)}{const[F,K,st]=C(7.6,1.69);zn(t,o,"moto-p",F,K,G,P,st,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,K,st]=C(8.9,1.28);jt(v,F+G*.09,K+P*.09,T,E,.37,.18,st-.38,st+.38),jt(d,F+G*.185,K+P*.185,T,E,.16,.02,st+.04,st+.24);const[X,it,rt]=C(8.95,2.06);zn(t,o,"extintor",X,it,G,P,rt,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[K,st]=k(f,r,F),X=Pt(K,st),it=.76,rt=.16,gt=K+G*(S*.5),Gt=st+P*(S*.5);jt(u,gt+G*.009,Gt+P*.009,T,E,it,.02,X+.005,X+rt),jt(e,gt+G*.02,Gt+P*.02,T,E,it+.16,.032,X+rt,X+rt+.04);for(const Ot of[-1,1])jt(e,gt+T*(Ot*(it*.5+.045))+G*.02,Gt+E*(Ot*(it*.5+.045))+P*.02,T,E,.09,.032,X-.02,X+rt+.04)}{const[F,K,st]=C(3.24,1.97);jt(l,F+G*.06,K+P*.06,T,E,.3,.12,st-.23,st+.23),jt(v,F+G*.115,K+P*.115,T,E,.2,.02,st-.15,st+.15)}{const[F,K]=k(f,r,9.1);jt(e,F+G*(S*.5+.25),K+P*(S*.5+.25),T,E,1,.5,z-.25,z+.45,z),jt(o(t.base.soil),F+G*(S*.5+.25),K+P*(S*.5+.25),T,E,.86,.36,z+.41,z+.46)}}{const A=Math.min(Pt(r[0],r[1]),Pt(p[0],p[1]));$e(e,r,p,S,A-.3,y,A-.3,y,z,e,s),oo(e,r,p,S+.06,y,y,.07),So(n,r,p,S,A-.3,y)}{const A=Pt(f[0],f[1]),T=Pt(w[0],w[1]);$e(e,f,w,S,A-.3,y,T-.3,y,z,s,e),oo(e,f,w,S+.06,y,y,.07),So(n,f,w,S,A-.3,y,T-.3,y)}{const A=b[0]-p[0],T=b[1]-p[1],E=Math.hypot(A,T),G=A/E,P=T/E,I=-P,_=G,L=[p[0]+I*.16,p[1]+_*.16],R=[b[0]+I*.16,b[1]+_*.16];$e(s,L,R,.06,z-.05,Math.min(y,zs(cs.wall.top)),z-.05,Math.min(y,zs(cs.wall.top)),z,s,s);const[D,j]=vo(-.75,-.2);la(t.base.ironBlack,t.base.ceramicWhite,o,D,j,G,P,I,_,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),T=(x[0]-b[0])/A,E=(x[1]-b[1])/A,G=E,P=-T,I=Math.min(Pt(b[0],b[1]),Pt(x[0],x[1])),_=i.streetDoor,L=Math.max(.02,_.at-_.width*.5),R=Math.min(A-.02,_.at+_.width*.5),D=k(b,x,L),j=k(b,x,R),C=I+_.height;L>.05&&($e(e,b,D,S,I-.3,y,I-.3,y,z,e,s),So(n,b,D,S,I-.3,y)),A-R>.05&&($e(e,j,x,S,I-.3,y,I-.3,y,z,e,s),So(n,j,x,S,I-.3,y)),$e(e,D,j,S,C,y,C,y,z,e,s),oo(e,b,x,S+.06,y,y,.07),So(n,D,j,S,C,y);const F=k(b,x,_.at);jt(u,F[0],F[1],T,E,_.width,.08,I-.05,C),jt(a,F[0]+G*(S*.5+.04),F[1]+P*(S*.5+.04),T,E,_.width+.1,.06,I+.02,C+.02);for(let it=-3;it<=3;it++){const rt=it*(_.width/7);jt(h,F[0]+T*rt+G*(S*.5+.075),F[1]+E*rt+P*(S*.5+.075),T,E,.03,.018,I+.04,C)}const K=[b[0]-T*1.65+G*(S*.5+.09),b[1]-E*1.65+P*(S*.5+.09)],st=[x[0]-T*.35+G*(S*.5+.09),x[1]-E*.35+P*(S*.5+.09)];$e(u,K,st,.14,C+.02,C+.14);for(const it of[-.52,.52])jt(g,F[0]+T*it+G*(S*.5+.08),F[1]+E*it+P*(S*.5+.08),T,E,.09,.08,C-.04,C+.09);const X=k(b,x,1.9);jt(l,X[0]+G*(S*.5+.04),X[1]+P*(S*.5+.04),T,E,.14,.08,I+1.15,I+1.38),jt(u,X[0]+G*(S*.5+.07),X[1]+P*(S*.5+.07),T,E,.16,.14,I+2.38,I+2.52)}{const A=f,T=[-41.6,30.35],E=Pt(A[0],A[1]),G=Pt(T[0],T[1]),P=2.05,I=1.55;$e(e,A,T,.24,E-.3,E+P,G-.3,G+I,Math.min(E,G)),oo(e,A,T,.3,E+P,G+I,.07),So(n,A,T,.24,E-.3,E+P,G-.3,G+I);const _=T[0]-A[0],L=T[1]-A[1],R=Math.hypot(_,L),D=_/R,j=L/R,C=-j,F=D,K=o(t.base.pot),st=o(t.base.soil),X=o(t.leaf);X.seed=.65;for(let it=0;it<5;it++){const rt=.14+it*.18,gt=bt(A[0],T[0],rt)+C*.2,Gt=bt(A[1],T[1],rt)+F*.2,Rt=Pt(gt,Gt)+1.05+it%2*.26;jt(K,gt,Gt,D,j,.2,.16,Rt-.16,Rt-.04),jt(K,gt,Gt,D,j,.26,.2,Rt-.04,Rt+.06),jt(st,gt,Gt,D,j,.21,.15,Rt+.04,Rt+.08),jt(X,gt+C*.02,Gt+F*.02,D,j,.24,.18,Rt+.07,Rt+.24)}}}function tf(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),u=o(t.greyBin),g=o(t.base.steel),v=o(t.base.timberDark),d=o(t.base.timberBench),l=o(t.base.painted),i=yo.recess.points,f=zs(yo.recess.top);for(let r=0;r+1<i.length;r++){const p=i[r],w=i[r+1],b=Pt(p[0],p[1]),x=Pt(w[0],w[1]);$e(e,p,w,yo.recess.thickness,b-.3,f,x-.3,f,Math.min(b,x)),oo(e,p,w,yo.recess.thickness+.06,f,f,.07),So(n,p,w,yo.recess.thickness,b-.3,f,x-.3,f)}{const r=i[0],p=i[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[r[0]+z*.65+S*.34,r[1]+y*.65+M*.34],A=[p[0]-z*.75+S*.34,p[1]-y*.75+M*.34],T=Pt(k[0],k[1])+.12,E=Pt(A[0],A[1])+.12,G=.44;$e(e,k,A,.42,T-.3,T+G,E-.3,E+G,Math.min(T,E)),oo(e,k,A,.5,T+G,E+G,.07),So(n,k,A,.42,T-.3,T+G,E-.3,E+G);for(const P of[.16,.22]){const I=r[0]+z*.155+S*P,_=r[1]+y*.155+M*P;c0(l,fe(I,T-.1,_),fe(I,f-.04,_),.02,.02,8)}}{const r=yo.buildings[0],p=r.ring,w=zs(r.top),b=Hs(p),[x,z]=fa(p),y=Pt(x,z)+.12;as(n,n,p,b-.3,w,[],y);const S=Cs(Ds(p),!0),M=S.map(([rt,gt])=>{const Gt=rt-x,Ot=gt-z,Rt=Math.hypot(Gt,Ot)||1;return[rt+Gt/Rt*.18,gt+Ot/Rt*.18]}),k=S.map(([rt,gt])=>[bt(rt,x,.32),bt(gt,z,.32)]);as(s,s,M,w-.06,w+.05);for(let rt=0;rt<M.length;rt++){const gt=(rt+1)%M.length;s.quad(re(M[gt][0],w+.05,M[gt][1]),re(M[rt][0],w+.05,M[rt][1]),re(k[rt][0],w+.24,k[rt][1]),re(k[gt][0],w+.24,k[gt][1]))}s.horizontal(k,w+.24,!0);const A=p[3],T=p[2],E=T[0]-A[0],G=T[1]-A[1],P=Math.hypot(E,G),I=E/P,_=G/P,L=_,R=-I,D=Math.min(Pt(A[0],A[1]),Pt(T[0],T[1]))+.12,j=(rt,gt,Gt,Ot)=>{const Rt=A[0]+I*rt,Jt=A[1]+_*rt,s0=Math.min(D+Gt,w-.16);jt(a,Rt+L*.02,Jt+R*.02,I,_,gt+.08,.05,D,s0+.04,D),jt(c,Rt+L*.036,Jt+R*.036,I,_,gt,.04,D+.02,s0,D),Ot&&jt(a,Rt+L*.058,Jt+R*.058,I,_,.03,.02,D+.02,s0),la(t.base.ironBlack,t.yellowBin,o,Rt+I*(gt*.26)+L*.055,Jt+_*(gt*.26)+R*.055,I,_,L,R,(D+s0)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const C=p[0],F=p[1],K=1.15,st=8,X=[.06,.35,.65,.94],it=[];for(const rt of X){const gt=[bt(A[0],T[0],rt),bt(A[1],T[1],rt)],Gt=[bt(C[0],F[0],rt),bt(C[1],F[1],rt)],Ot=[];for(let Rt=0;Rt<=st;Rt++){const Jt=Rt/st,s0=w+.1+Math.sin(Jt*Math.PI)*K;Ot.push(fe(bt(gt[0],Gt[0],Jt),s0,bt(gt[1],Gt[1],Jt)))}it.push(Ot);for(let Rt=0;Rt<st;Rt++)c0(h,Ot[Rt],Ot[Rt+1],.018,.018,6)}for(let rt=1;rt<st;rt++)for(let gt=0;gt+1<it.length;gt++)c0(h,it[gt][rt],it[gt+1][rt],.01,.01,5)}{const[r,p]=yo.serviceGate.points,w=Math.min(Pt(r[0],r[1]),Pt(p[0],p[1]))+.12,b=w+yo.serviceGate.height,x=p[0]-r[0],z=p[1]-r[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=(r[0]+p[0])*.5,E=(r[1]+p[1])*.5;jt(u,T,E,S,M,y,.08,w-.2,b),jt(a,T+k*.045,E+A*.045,S,M,.035,.025,w,b),jt(g,T+k*.045,E+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const r=yo.buildings[1],p=r.ring,w=zs(r.top),b=Hs(p),[x,z]=fa(p),y=Pt(x,z)+.12;as(n,n,p,b-.3,w,[],y);const S=Cs(Ds(p),!0);for(let D=0;D<S.length;D++)oo(n,S[D],S[(D+1)%S.length],.24,w,w,.06);const M=p[3],k=p[2],A=k[0]-M[0],T=k[1]-M[1],E=Math.hypot(A,T),G=A/E,P=T/E,I=P,_=-G,L=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;jt(a,L+I*.02,R+_*.02,G,P,.86,.04,y+.4,w-.25),jt(u,L+I*.036,R+_*.036,G,P,.78,.03,y+.44,w-.29)}{const[r,p]=yo.slattedGate.points,w=Pt(r[0],r[1]),b=Pt(p[0],p[1]),x=yo.slattedGate.height,z=p[0]-r[0],y=p[1]-r[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,T=-M;$e(v,r,p,.08,w-.3,w+x,b-.3,b+x);const E=4;for(let P=0;P<=E;P++){const I=P/E,_=bt(r[0],p[0],I),L=bt(r[1],p[1],I),R=bt(w,b,I);jt(a,_,L,M,k,.09,.14,R-.3,R+x+.04)}const G=15;for(let P=0;P<G;P++){const I=.12+P/G*(x-.2),_=[r[0]+A*.055,r[1]+T*.055],L=[p[0]+A*.055,p[1]+T*.055];$e(d,_,L,.03,w+I,w+I+.09,b+I,b+I+.09)}}}function ef(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),u=o(t.base.ironBlack),g=o(t.base.ironGreen),v=o(t.base.steel),d=o(t.base.glass),l=o(t.base.timberDark),i=o(t.breezeBlock),f=Ur.buildings,r=y=>f.find(S=>S.id===y),p=yo.hotelWing.ring,w=zs(yo.hotelWing.top),b=Hs(p);as(e,s,p,b-.35,w,[],b),ha(n,p,b-.35,w,.14);{const y=p[2],S=p[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),T=M/A,E=k/A,G=-E,P=T;jt(c,(y[0]+S[0])*.5+G*.08,(y[1]+S[1])*.5+P*.08,T,E,A+.2,.24,w-.14,w+.08);{const R=[y[0]+T*6+G*.14,y[1]+E*6+P*.14],D=[y[0]+T*27+G*.14,y[1]+E*27+P*.14],j=Pt(R[0],R[1]),C=Pt(D[0],D[1]);$e(a,R,D,.26,j-.3,j+.72,C-.3,C+.72,Math.min(j,C)),oo(h,R,D,.32,j+.72,C+.72,.05)}const I=Uc.features.find(R=>R.id==="picasso-stone-plinth");if(I){const[R,D]=I.points,j=Pt(R[0],R[1]),C=Pt(D[0],D[1]);$e(a,R,D,.24,j-.3,j+I.height,C-.3,C+I.height,Math.min(j,C)),oo(h,R,D,.3,j+I.height,C+I.height,.05)}{const R=Uc.ramp.ring,D=Hs(R),j=D+Uc.ramp.rise,C=R[0],F=R[1],K=R[3],st=4;for(let rt=0;rt<st;rt++){const gt=rt/st,Gt=(rt+1)/st,Ot=bt(D+.16,j,Gt),Rt=[bt(C[0],F[0],gt),bt(C[1],F[1],gt)],Jt=[bt(C[0],F[0],Gt),bt(C[1],F[1],Gt)],s0=[bt(K[0],R[2][0],Gt),bt(K[1],R[2][1],Gt)],f0=[bt(K[0],R[2][0],gt),bt(K[1],R[2][1],gt)];Ko(h,[re(Rt[0],Ot,Rt[1]),re(f0[0],Ot,f0[1]),re(s0[0],Ot,s0[1]),re(Jt[0],Ot,Jt[1])],0,D-.25)}const X=fe(C[0],D+.96,C[1]),it=fe(F[0],j+.96,F[1]);c0(u,X,it,.02,.02,8),c0(u,fe(C[0],D+.52,C[1]),fe(F[0],j+.52,F[1]),.014,.014,6);for(let rt=0;rt<=3;rt++){const gt=rt/3,Gt=bt(C[0],F[0],gt),Ot=bt(C[1],F[1],gt),Rt=bt(D,j,gt);c0(u,fe(Gt,Rt-.1,Ot),fe(Gt,Rt+.96,Ot),.018,.018,6)}}const _=P,L=-G;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=y[0]+T*R,j=y[1]+E*R,C=w-1.06,F=1.65,K=1.1,st=F*.5,X=K*.5;jt(e,D+G*.032,j+P*.032,T,E,F+.14,.06,C+X,C+X+.055),jt(e,D+G*.032,j+P*.032,T,E,F+.14,.06,C-X-.055,C-X);for(const gt of[-1,1])jt(e,D+T*(gt*(st+.035))+G*.032,j+E*(gt*(st+.035))+P*.032,T,E,.07,.06,C-X,C+X);const it=D+G*.024,rt=j+P*.024;i.quadUV(re(it-_*st,C-X,rt-L*st),re(it+_*st,C-X,rt+L*st),re(it+_*st,C+X,rt+L*st),re(it-_*st,C+X,rt-L*st),[0,0],[F,0],[F,K],[0,K])}{const j=Pt(-18.6,36.2),C=5.25;jt(h,-18.6,36.2,T,E,.34,.34,j-.2,j+.18),c0(g,fe(-18.6,j+.14,36.2),fe(-18.6,j+1.4,36.2),.07,.056,8),c0(v,fe(-18.6,j+1.38,36.2),fe(-18.6,j+C,36.2),.054,.038,8);const F=fe(-18.6+G*.85,j+C+.24,36.2+P*.85);c0(v,fe(-18.6,j+C-.06,36.2),F,.024,.018,6),jt(u,F.x+G*.14,F.z+P*.14,T,E,.22,.36,F.y-.04,F.y+.06),jt(o(t.base.ceramicWhite),F.x+G*.14,F.z+P*.14,T,E,.16,.26,F.y-.06,F.y-.035)}}const x=r("6465301UF1366N_part2");if(x){const y=x.ring,S=Hs(y),M=zs(3.15);as(e,e,y,S-.35,M,[],S),ha(n,y,S-.35,M,.14);const k=Cs(Ds(y),!0),[A,T]=fa(k),E=k.map(([I,_])=>{const L=I-A,R=_-T,D=Math.hypot(L,R)||1;return[I+L/D*.34,_+R/D*.34]});as(e,h,E,M-.18,M+.06);const G=y[7],P=y[0];c0(v,fe(G[0],M+.95,G[1]),fe(P[0],M+.95,P[1]),.02,.02,6);for(let I=0;I<=5;I++){const _=I/5,L=bt(G[0],P[0],_),R=bt(G[1],P[1],_);c0(v,fe(L,M,R),fe(L,M+.95,R),.016,.016,6)}if(k.length>=4){const I=k[2],_=k[3],L=_[0]-I[0],R=_[1]-I[1],D=Math.hypot(L,R)||1,j=L/D,C=R/D,F=R/D,K=-L/D;{const st=bt(I[0],_[0],.35),X=bt(I[1],_[1],.35),it=Pt(st,X),rt=1.56,gt=2.08;jt(u,st+F*.018,X+K*.018,j,C,rt+.08,.036,it-.05,it+gt+.04),jt(v,st+F*.032,X+K*.032,j,C,rt,.032,it+.01,it+gt-.01);const Gt=11;for(let Ot=0;Ot<Gt;Ot++){const Rt=bt(-rt*.46,rt*.46,Ot/(Gt-1));jt(Ot%2===0?o(t.base.painted):v,st+j*Rt+F*.052,X+C*Rt+K*.052,j,C,.045,.016,it+.03,it+gt-.03)}jt(u,st+F*.058,X+K*.058,j,C,.024,.016,it+.02,it+gt-.02),jt(u,st+j*.08+F*.068,X+C*.08+K*.068,j,C,.035,.03,it+.96,it+1.12)}{const st=bt(I[0],_[0],.78),X=bt(I[1],_[1],.78),it=Pt(st,X),rt=.72,gt=.86,Gt=it+.52;jt(u,st+F*.018,X+K*.018,j,C,rt+.05,.034,Gt-.025,Gt+gt+.025);for(let Ot=0;Ot<9;Ot++){const Rt=bt(Gt+.05,Gt+gt-.05,Ot/8);jt(v,st+F*.038,X+K*.038,j,C,rt-.02,.022,Rt-.018,Rt+.018)}}}{const I=xs.ax,_=xs.az;Vi(t,o,-10.1,49.2,I,_,1.38,1.04,1.34),Vi(t,o,-9.1,50.6,I,_,1.38,1.04,1.34)}}const z=r("6465301UF1366N_part4");if(z){const y=z.ring,S=Hs(y),M=zs(12.8);as(e,h,y,S-.4,M,[],S),ha(n,y,S-.4,M,.16);const k=Cs(Ds(y),!0);for(let L=0;L<k.length;L++){const R=k[L],D=k[(L+1)%k.length];$e(e,R,D,.32,M-.05,M+.55),oo(c,R,D,.4,M+.55,M+.55,.08)}const A=(L,R,D,j,C,F)=>{const K=R[0]-L[0],st=R[1]-L[1],X=Math.hypot(K,st),it=K/X,rt=st/X,gt=[zs(4.1),zs(6.95),zs(9.8)],Gt=(X-1.6)/C;for(const Jt of gt){const s0=(L[0]+R[0])*.5+D*(F*.5),f0=(L[1]+R[1])*.5+j*(F*.5);jt(e,s0,f0,it,rt,X-.25,F,Jt-.24,Jt),jt(h,s0,f0,it,rt,X-.4,F-.08,Jt-.27,Jt-.235);const U0=Jt+.09,p0=Jt+1.04,oe=L[0]+it*.3+D*(F-.06),J0=L[1]+rt*.3+j*(F-.06),qt=R[0]-it*.3+D*(F-.06),Vt=R[1]-rt*.3+j*(F-.06);c0(v,fe(oe,p0,J0),fe(qt,p0,Vt),.024,.024,6),c0(v,fe(oe,U0,J0),fe(qt,U0,Vt),.016,.016,6);const E0=Math.floor((X-.6)/.28);for(let I0=0;I0<=E0;I0++){const $t=I0/E0,T0=bt(oe,qt,$t),H0=bt(J0,Vt,$t),u0=I0%12===0?.02:.01;c0(v,fe(T0,Jt,H0),fe(T0,p0,H0),u0,u0,4)}for(let I0=0;I0<=C;I0++){const $t=.8+I0*Gt,T0=L[0]+it*$t+D*(F*.48),H0=L[1]+rt*$t+j*(F*.48);if(jt(e,T0,H0,it,rt,.2,F*.94,Jt,Jt+2.68),jt(n,T0,H0,it,rt,.05,F*.75,Jt+.06,Jt+2.55),I0<C){const u0=.8+(I0+.5)*Gt,L0=L[0]+it*u0,Zt=L[1]+rt*u0,Ft=Gt*.74;jt(h,L0+D*.018,Zt+j*.018,it,rt,Gt-.22,.035,Jt,Jt+2.64),jt(u,L0+D*.032,Zt+j*.032,it,rt,Ft+.04,.04,Jt+.01,Jt+2.24),jt(d,L0+D*.056,Zt+j*.056,it,rt,Ft-.04,.025,Jt+.04,Jt+2.19),jt(l,L0+D*.072,Zt+j*.072,it,rt,Ft+.06,.055,Jt+2.18,Jt+2.25),jt(l,L0+D*.072,Zt+j*.072,it,rt,Ft+.06,.055,Jt,Jt+.05);for(const ct of[-.5,-.16,.16,.5])jt(l,L0+it*(ct*Ft)+D*.074,Zt+rt*(ct*Ft)+j*.074,it,rt,.052,.055,Jt+.04,Jt+2.2)}}}const Ot=(L[0]+R[0])*.5+D*(F*.52),Rt=(L[1]+R[1])*.5+j*(F*.52);jt(e,Ot,Rt,it,rt,X-.15,F+.12,M-.26,M),jt(h,Ot,Rt,it,rt,X-.3,F,M-.29,M-.255)},T=[-20.86,10.89],E=[11.55,48.76],G=Math.hypot(E[0]-T[0],E[1]-T[1]);A(T,E,-37.87/G,(E[0]-T[0])/G,11,1.65);const P=[-20,10.16],I=[-9.34,1.2],_=Math.hypot(I[0]-P[0],I[1]-P[1]);A(P,I,(I[1]-P[1])/_,-10.66/_,3,1.35)}}function of(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),u=o(t.base.timberDark),g=o(t.base.awning);{const[v,d]=Mn.tower.centre,l=Mn.tower.turn*Math.PI/180,i=Math.cos(l),f=Math.sin(l),r=zs(Mn.tower.top),p=Pt(v,d),w=p-.55,b=2.7*.5,x=2.15*.5,z=(_,L,R)=>[v+_*i-L*f,R,d+_*f+L*i],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([_,L])=>z(_*b,L*b,w)),M=y.map(([_,L])=>z(_*x,L*x,r));for(let _=0;_<4;_++){const L=(_+1)%4;e.quadUV(S[L],S[_],M[_],M[L],[0,w-p],[2.7,w-p],[2.42,r-p],[.28,r-p])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),jt(n,v,d,i,f,1.85,1.85,w,r-.12,p),jt(e,v,d,i,f,2.3,2.3,r-.16,r+.06);const k=r-1.56,A=r-.34,T=((k+A)*.5-w)/(r-w),E=bt(b,x,T),G=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const _ of G)for(const L of[-.36,0,.36]){const R=v+_.nx*(E+.012)+_.tx*L,D=d+_.nz*(E+.012)+_.tz*L;jt(c,R+_.nx*.008,D+_.nz*.008,_.tx,_.tz,.13,.036,k,A);for(const j of[-1,1])jt(e,R+_.tx*(j*.088)+_.nx*.032,D+_.tz*(j*.088)+_.nz*.032,_.tx,_.tz,.048,.075,k-.04,A+.04);jt(e,R+_.nx*.034,D+_.nz*.034,_.tx,_.tz,.224,.078,A,A+.05),jt(e,R+_.nx*.034,D+_.nz*.034,_.tx,_.tz,.224,.078,k-.05,k)}const P=r+2.85;jt(a,v,d,i,f,.24,.24,r+.04,r+.12),c0(a,fe(v,r+.06,d),fe(v,P,d),.032,.018,8);const I=(_,L,R,D,j)=>{const C=-R,F=L;c0(a,fe(v-L*D*.4,_,d-R*D*.4),fe(v+L*D*.6,_,d+R*D*.6),.014,.012,6);for(let K=0;K<j;K++){const st=K/(j-1),X=v+L*bt(-D*.38,D*.56,st),it=d+R*bt(-D*.38,D*.56,st),rt=bt(.44,.19,st);c0(a,fe(X-C*rt,_,it-F*rt),fe(X+C*rt,_,it+F*rt),.009,.009,5)}};I(r+1.88,i,f,1.35,6),I(r+2.58,-f,i,1.05,5)}{const v=w1.ninetyMiles,d=v.ring,l=zs(v.top),i=Hs(d);as(e,e,d,i-.55,l,[],i),ha(n,d,i-.55,l,.14);const f=Cs(Ds(d),!0);for(let _=0;_<f.length;_++){const L=f[_],R=f[(_+1)%f.length];oo(e,L,R,.28,l,l,.08)}const r=d[0],p=d[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=fa(d);let k=b/x,A=-w/x;((r[0]+p[0])*.5-S)*k+((r[1]+p[1])*.5-M)*A<0&&(k=-k,A=-A);const T=w1.sign,E=r[0]+z*T.along,G=r[1]+y*T.along;zn(t,o,"90miles",E,G,k,A,l-T.below-T.height*.5,T.width,T.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let _=0;_+1<P.length;_++){const L=P[_],R=P[_+1],D=Pt(L[0],L[1]),j=Pt(R[0],R[1]),C=I[_];$e(e,L,R,.26,D-.55,D+C,j-.55,j+C,Math.min(D,j)),oo(e,L,R,.32,D+C,j+C,.07),So(n,L,R,.26,D-.55,D+C,j-.55,j+C);const F=R[0]-L[0],K=R[1]-L[1],st=Math.hypot(F,K),X=F/st,it=K/st,rt=it,gt=-X,Gt=(L[0]+R[0])*.5,Ot=(L[1]+R[1])*.5,Rt=(D+j)*.5;if(_===0){jt(c,Gt+rt*.132,Ot+gt*.132,X,it,1.42,.045,Rt-.08,Rt+2.1);for(const J0 of[-1,1])jt(h,Gt+X*(J0*.33)+rt*.15,Ot+it*(J0*.33)+gt*.15,X,it,.62,.036,Rt-.02,Rt+2.04);jt(e,Gt+rt*.165,Ot+gt*.165,X,it,1.56,.075,Rt+2.1,Rt+2.2);const Jt=1.45,s0=.98,f0=[Gt-X*Jt+rt*.14,Ot-it*Jt+gt*.14],U0=[Gt+X*Jt+rt*.14,Ot+it*Jt+gt*.14],p0=[U0[0]+rt*s0,U0[1]+gt*s0],oe=[f0[0]+rt*s0,f0[1]+gt*s0];Ko(g,[re(f0[0],Rt+2.38,f0[1]),re(U0[0],Rt+2.38,U0[1]),re(p0[0],Rt+2.04,p0[1]),re(oe[0],Rt+2.04,oe[1])],.055),$e(g,oe,p0,.035,Rt+1.88,Rt+2.04),c0(c,fe(oe[0],Rt+2,oe[1]),fe(p0[0],Rt+2,p0[1]),.018,.018,6);for(const[J0,qt]of[[f0,oe],[U0,p0]])c0(c,fe(J0[0],Rt+2.06,J0[1]),fe(qt[0],Rt+2,qt[1]),.014,.014,6),c0(c,fe(J0[0],Rt+1.72,J0[1]),fe(qt[0],Rt+2,qt[1]),.012,.012,6)}else _===1&&(jt(c,Gt+rt*.132,Ot+gt*.132,X,it,1.08,.05,Rt-.08,Rt+1.92),jt(u,Gt+rt*.15,Ot+gt*.15,X,it,.98,.04,Rt-.02,Rt+1.88))}}{const v=w1.gardenWall,d=v.points;for(let l=0;l+1<d.length;l++){const i=d[l],f=d[l+1],r=Pt(i[0],i[1]),p=Pt(f[0],f[1]);$e(e,i,f,v.thickness,r-.45,r+v.height,p-.45,p+v.height,Math.min(r,p)),oo(e,i,f,v.thickness+.06,r+v.height,p+v.height,.07),So(n,i,f,v.thickness,r-.45,r+v.height,p-.45,p+v.height)}for(const l of[d[0],d[d.length-1]]){const i=Pt(l[0],l[1]);jt(e,l[0],l[1],1,0,.34,.34,i-.45,i+v.height+.12,i),jt(s,l[0],l[1],1,0,.4,.4,i+v.height+.12,i+v.height+.18)}}}function sf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.painted);{const d=Mn.eastTerrace,l=d.ring,i=[l[2],l[1],l[0]];for(let D=0;D+1<i.length;D++){const j=i[D],C=i[D+1],F=Math.hypot(C[0]-j[0],C[1]-j[1]),K=Math.max(1,Math.round(F/5));for(let st=0;st<K;st++){const X=[bt(j[0],C[0],st/K),bt(j[1],C[1],st/K)],it=[bt(j[0],C[0],(st+1)/K),bt(j[1],C[1],(st+1)/K)],rt=Pt(X[0],X[1]),gt=Pt(it[0],it[1]);$e(e,X,it,d.wallThickness,rt-.35,rt+d.wallHeight,gt-.35,gt+d.wallHeight,Math.min(rt,gt)),oo(s,X,it,d.wallThickness+.08,rt+d.wallHeight,gt+d.wallHeight,.07),So(n,X,it,d.wallThickness,rt-.35,rt+d.wallHeight,gt-.35,gt+d.wallHeight)}}const f=Hs(l);as(c,c,l,f-.3,f+.14);const r=Ur.buildings.find(D=>D.id==="6465801UF1366N_part3"),p=l[3],w=l[4],x=(Pt(p[0],p[1])+Pt(w[0],w[1]))*.5+3.6;if(r){const D=Hs(r.ring);as(e,e,r.ring,D-.35,x,[],D),ha(n,r.ring,D-.35,x,.14)}const z=w[0]-p[0],y=w[1]-p[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,T=M,E=1.8,G=.2,P=[p[0]-M*.2,p[1]-k*.2],I=[w[0]+M*.2,w[1]+k*.2],_=[I[0]+A*E,I[1]+T*E],L=[P[0]+A*E,P[1]+T*E];Ko(n,[re(P[0],x,P[1]),re(L[0],x,L[1]),re(_[0],x,_[1]),re(I[0],x,I[1])],G);const R=x-G;for(let D=.9;D<=S-.5;D+=2.6){const j=[p[0]+M*D-A*.08,p[1]+k*D-T*.08],C=[p[0]+M*D+A*(E-.14),p[1]+k*D+T*(E-.14)];$e(n,j,C,.22,R-.34,R+.02,R-.22,R+.02)}}const v=Js(34.65,-2.78);{const d=yr.points,l=[d[0],d[1],v],i=yr.thickness,f=(r,p,w,b,x,z,y)=>{const S=Pt(r[0],r[1])+.12,M=r[0]+b*(i*.5),k=r[1]+x*(i*.5);jt(u,M+b*.012,k+x*.012,p,w,z+.08,.03,S-.04,S+y+.04),jt(e,M+b*.04,k+x*.04,p,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){jt(e,M+p*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,p,w,.09,.07,S-.04,S+y+.06);const T=M+p*(A*z*.25)+b*.025,E=k+w*(A*z*.25)+x*.025;jt(g,T,E,p,w,z*.47,.035,S,S+y);for(const[G,P]of[[.14,y*.44],[y*.52,y-.14]])jt(u,T+b*.018,E+x*.018,p,w,z*.34,.012,S+G,S+P),jt(g,T+b*.022,E+x*.022,p,w,z*.3,.014,S+G+.025,S+P-.025)}jt(u,M+b*.044,k+x*.044,p,w,.018,.012,S,S+y)};for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let T=0;T<A;T++){const E=[bt(p[0],w[0],T/A),bt(p[1],w[1],T/A)],G=[bt(p[0],w[0],(T+1)/A),bt(p[1],w[1],(T+1)/A)],P=Pt((E[0]+G[0])*.5,(E[1]+G[1])*.5),I=r===1&&T===A-1?2.38:r===1?2.22:2.12,_=P+I,L=Math.min(Pt(E[0],E[1]),Pt(G[0],G[1]));$e(e,E,G,i,L-.45,_,L-.45,_,L),oo(e,E,G,i+.08,_,_,.08),So(n,E,G,i,L-.45,_);const R=Pt(E[0],E[1]);jt(e,E[0]+M*.09,E[1]+k*.09,y,S,.38,i+.2,R-.45,_+.1,R),jt(e,E[0]+M*.09,E[1]+k*.09,y,S,.44,i+.26,_+.1,_+.16)}if(r===l.length-2){const T=Pt(w[0],w[1]),E=2.46;jt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,i+.24,T-.45,T+E,T),jt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,i+.3,T+E,T+E+.08,T);const G=[w[0]-M*4.2,w[1]-k*4.2],P=Pt(G[0],G[1]);$e(e,w,G,.28,T-.45,T+2.25,P-.45,P+2.25,Math.min(T,P)),oo(e,w,G,.34,T+2.25,P+2.25,.07),So(n,w,G,.28,T-.45,T+2.25,P-.45,P+2.25)}r===1&&(f([bt(p[0],w[0],.72),bt(p[1],w[1],.72)],y,S,M,k,1.62,1.98),f([bt(p[0],w[0],.28),bt(p[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const d=Js(35.65,-2.92),l=[v,d,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=Pt(p[0],p[1]),x=Pt(w[0],w[1]),z=Math.min(b,x);$e(a,p,w,.34,b-.4,b+i,x-.4,x+i,z),oo(c,p,w,.4,b+i,x+i,.06);const y=Math.hypot(w[0]-p[0],w[1]-p[1]),S=b+i+.06+f,M=x+i+.06+f,k=b+i+.14,A=x+i+.14;c0(h,fe(p[0],S,p[1]),fe(w[0],M,w[1]),.022,.022,6),c0(h,fe(p[0],k,p[1]),fe(w[0],A,w[1]),.018,.018,6);const T=Math.max(1,Math.round(y/2.2));for(let G=0;G<=T;G++){const P=G/T,I=bt(p[0],w[0],P),_=bt(p[1],w[1],P),L=bt(b+i+.04,x+i+.04,P),R=bt(S+.04,M+.04,P);jt(h,I,_,1,0,.055,.055,L,R)}const E=Math.max(2,Math.floor(y/.15));for(let G=1;G<E;G++){const P=G/E,I=bt(p[0],w[0],P),_=bt(p[1],w[1],P),L=bt(k,A,P),R=bt(S,M,P);c0(h,fe(I,L,_),fe(I,R,_),.01,.01,4)}}}}function nf(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),u=o(t.base.glass),g=o(t.base.timberDark),v=o(t.base.timber),d=o(t.azulejo),l=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),r=o(t.base.lawn),p=Ur.buildings;for(const w of p){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Vh.has(w.id)||$h.has(w.id))continue;const b=Ds(w.ring);if(b.length<3||Math.abs(ns(b))<1)continue;const[x,z,y,S]=Qr(b),[M,k]=fa(b),A=M>=-118&&y>=-118,T=M>=-136&&k<=-25;if(!A&&!T||x>44||S<-85||z>106)continue;const E=Hs(b),G=Pt(M,k),P=w.floors>=5,I=w.id==="6364501UF1366S_part5",_=w.id==="6365201UF1366N_part2",L=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=P?ko(w.floors,5,11)*3.05:L?3.45:w.floors===1?3.25:6.15,j=G+D,C=I||L||R,F=L||R||I||_||P,K=F?e:n;if(as(K,P?a:C?K:s,b,E-.45,j,w.holes??[],E),F&&ha(n,b,E-.45,j,.14),P){const st=Cs(b,!0);for(let X=0;X<st.length;X++){const it=st[X],rt=st[(X+1)%st.length];$e(e,it,rt,.34,j-.05,j+.7),oo(e,it,rt,.4,j+.7,j+.7,.07);const gt=rt[0]-it[0],Gt=rt[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<4.5)continue;const Rt=gt/Ot,Jt=Gt/Ot,s0=Gt/Ot,f0=-gt/Ot,U0=Math.min(w.floors,10),p0=1.25,oe=Math.max(2,Math.floor((Ot-1.2)/3.8)),J0=(Ot-1.2)/oe;for(let qt=1;qt<U0;qt++){const Vt=G+qt*3.05;jt(e,(it[0]+rt[0])*.5+s0*(p0*.5),(it[1]+rt[1])*.5+f0*(p0*.5),Rt,Jt,Ot-.5,p0,Vt-.2,Vt+.04),jt(a,(it[0]+rt[0])*.5+s0*(p0*.5),(it[1]+rt[1])*.5+f0*(p0*.5),Rt,Jt,Ot-.65,p0-.08,Vt-.23,Vt-.195);const E0=it[0]+Rt*.45+s0*(p0-.06),I0=it[1]+Jt*.45+f0*(p0-.06),$t=rt[0]-Rt*.45+s0*(p0-.06),T0=rt[1]-Jt*.45+f0*(p0-.06);c0(f,fe(E0,Vt+1.04,I0),fe($t,Vt+1.04,T0),.022,.022,5),c0(f,fe(E0,Vt+.12,I0),fe($t,Vt+.12,T0),.015,.015,5);const H0=Math.max(4,Math.floor((Ot-.9)/.55));for(let u0=0;u0<=H0;u0++){const L0=u0/H0,Zt=bt(E0,$t,L0),Ft=bt(I0,T0,L0);c0(f,fe(Zt,Vt+.04,Ft),fe(Zt,Vt+1.04,Ft),.011,.011,4)}for(let u0=0;u0<=oe;u0++){const L0=.6+u0*J0;if(jt(e,it[0]+Rt*L0+s0*(p0*.48),it[1]+Jt*L0+f0*(p0*.48),Rt,Jt,.18,p0*.92,Vt+.04,Vt+2.86),u0<oe){const Zt=.6+(u0+.5)*J0,Ft=it[0]+Rt*Zt,ct=it[1]+Jt*Zt,ft=J0*.72;jt(a,Ft+s0*.016,ct+f0*.016,Rt,Jt,J0-.2,.032,Vt+.04,Vt+2.8),jt(l,Ft+s0*.03,ct+f0*.03,Rt,Jt,ft,.036,Vt+.06,Vt+2.26),jt(u,Ft+s0*.052,ct+f0*.052,Rt,Jt,ft-.08,.024,Vt+.1,Vt+2.22),jt(g,Ft+s0*.066,ct+f0*.066,Rt,Jt,ft+.04,.045,Vt+2.2,Vt+2.27);for(const zt of[-.5,0,.5])jt(g,Ft+Rt*(zt*ft)+s0*.066,ct+Jt*(zt*ft)+f0*.066,Rt,Jt,.05,.045,Vt+.08,Vt+2.22)}}}}}else{const st=Cs(b,!0);if(C)for(let X=0;X<st.length;X++){const it=st[X],rt=st[(X+1)%st.length];$e(e,it,rt,.28,j-.05,j+.34),oo(e,it,rt,.34,j+.34,j+.34,.07)}else Hh(s,c,b,j,w.holes??[]);for(let X=0;X<st.length;X++){if(I&&(X===4||X===8||X===19)||_&&(X===0||X===6)||L||R)continue;const it=st[X],rt=st[(X+1)%st.length],gt=rt[0]-it[0],Gt=rt[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<3.6)continue;const Rt=(it[0]+rt[0])*.5,Jt=(it[1]+rt[1])*.5;if(Rt<-122||Rt>34||Jt<-75||Jt>92)continue;const s0=gt/Ot,f0=Gt/Ot,U0=Gt/Ot,p0=-gt/Ot,oe=Pt(Rt,Jt),J0=Math.min(3,Math.max(1,Math.floor((Ot-1.2)/3.4)));for(let qt=0;qt<J0;qt++){const Vt=(qt+.5)/J0,E0=bt(it[0],rt[0],Vt),I0=bt(it[1],rt[1],Vt),$t=Pt(E0,I0);Ni(t,o,E0,I0,s0,f0,U0,p0,$t+1.05,1.05,1.2,!0),w.floors>=2&&Ni(t,o,E0,I0,s0,f0,U0,p0,$t+3.95,1.05,1.2,!0)}Ot>5&&X===0&&la(t.base.timberDark,t.base.ceramicWhite,o,it[0]+s0*.75,it[1]+f0*.75,s0,f0,U0,p0,oe+1.55,.24,.18,.025)}if(L){const X=st[0],it=st[1],rt=it[0]-X[0],gt=it[1]-X[1],Gt=Math.hypot(rt,gt)||1,Ot=rt/Gt,Rt=gt/Gt,Jt=gt/Gt,s0=-rt/Gt;{const f0=bt(X[0],it[0],.84),U0=bt(X[1],it[1],.84),p0=Pt(f0,U0),oe=1.02,J0=2.08;jt(l,f0+Jt*.02,U0+s0*.02,Ot,Rt,oe+.08,.04,p0-.05,p0+J0+.04),jt(v,f0+Jt*.036,U0+s0*.036,Ot,Rt,oe,.04,p0,p0+J0);for(const qt of[-.46,0,.46])jt(g,f0+Ot*(qt*oe)+Jt*.056,U0+Rt*(qt*oe)+s0*.056,Ot,Rt,.045,.018,p0+.02,p0+J0-.02);jt(f,f0-Ot*.36+Jt*.068,U0-Rt*.36+s0*.068,Ot,Rt,.03,.035,p0+.98,p0+1.12),la(t.base.ironBlack,t.base.ceramicWhite,o,f0-Ot*.72,U0-Rt*.72,Ot,Rt,Jt,s0,p0+1.56,.22,.16,.02),jt(l,f0-Ot*.72+Jt*.08,U0-Rt*.72+s0*.08,Ot,Rt,.14,.14,p0+1.78,p0+2.04)}{const f0=bt(X[0],it[0],.48),U0=bt(X[1],it[1],.48);Ia(t,o,f0,U0,Ot,Rt,Jt,s0,Pt(f0,U0)+1.02,1.56,1.16,.16);const p0=bt(X[0],it[0],.16),oe=bt(X[1],it[1],.16);Ia(t,o,p0,oe,Ot,Rt,Jt,s0,Pt(p0,oe)+1.04,.9,1.08,.24)}{const f0=bt(X[0],it[0],.52)-Jt*1.4,U0=bt(X[1],it[1],.52)-s0*1.4,p0=2.45;jt(e,f0,U0,Ot,Rt,3.6,3.2,j-.1,j+p0,G),jt(n,f0,U0,Ot,Rt,3.3,2.9,j-.1,j+p0-.08,G),jt(e,f0,U0,Ot,Rt,3.74,3.34,j+p0,j+p0+.07,G),Ia(t,o,f0+Jt*1.6,U0+s0*1.6,Ot,Rt,Jt,s0,j+.72,.78,1.02,.32)}if(st.length>=8){const f0=st[7],U0=st[0],p0=U0[0]-f0[0],oe=U0[1]-f0[1],J0=Math.hypot(p0,oe)||1,qt=p0/J0,Vt=oe/J0,E0=oe/J0,I0=-p0/J0,$t=(f0[0]+U0[0])*.5,T0=(f0[1]+U0[1])*.5;Ia(t,o,$t,T0,qt,Vt,E0,I0,Pt($t,T0)+1.05,1.15,1.12,.22)}}if(R)for(let X=0;X<st.length;X++){const it=st[X],rt=st[(X+1)%st.length],gt=rt[0]-it[0],Gt=rt[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<3)continue;const Rt=gt/Ot,Jt=Gt/Ot,s0=Gt/Ot,f0=-gt/Ot;if(s0<.25&&f0>-.25)continue;const U0=(it[0]+rt[0])*.5,p0=(it[1]+rt[1])*.5,oe=Pt(U0,p0);Ia(t,o,U0,p0,Rt,Jt,s0,f0,oe+3.85,1.05,1.18,.24)}if(_){const X=ra.southGableWall,[it,rt]=X.wallStart,[gt,Gt]=X.wallEnd,Ot=gt-it,Rt=Gt-rt,Jt=Math.hypot(Ot,Rt)||1,s0=Ot/Jt,f0=Rt/Jt,U0=Rt/Jt,p0=-Ot/Jt,oe=-U0,J0=-p0,qt=o(t.base.painted),Vt=X.window,E0=bt(it,gt,Vt.t),I0=bt(rt,Gt,Vt.t),$t=Pt(E0,I0),T0=Vt.width*.5,H0=$t+Vt.sillHeight,u0=$t+Vt.springHeight,L0=Vt.archTopHeight-Vt.springHeight,Zt=10;for(let ft=0;ft<Zt;ft++){const zt=-T0+Vt.width*ft/Zt,At=-T0+Vt.width*(ft+1)/Zt,Dt=(zt+At)*.5,It=At-zt+.004,Et=Dt/T0,Yt=u0+L0*Math.sqrt(Math.max(0,1-Et*Et));jt(u,E0+s0*Dt+U0*.015,I0+f0*Dt+p0*.015,s0,f0,It,.03,H0+.01,Yt);const Qt=T0+.07,S0=Dt/Qt,y0=u0+(L0+.08)*Math.sqrt(Math.max(0,1-S0*S0));jt(e,E0+s0*Dt+U0*.025,I0+f0*Dt+p0*.025,s0,f0,It+.012,.05,Yt,y0)}jt(e,E0+U0*.045,I0+p0*.045,s0,f0,Vt.width+.14,.09,H0-.05,H0+.01);const Ft=Vt.grilleDepth,ct=u0+.04;for(let ft=0;ft<Vt.verticalBars;ft++){const zt=bt(-T0,T0,ft/(Vt.verticalBars-1)),At=E0+s0*zt+U0*Ft,Dt=I0+f0*zt+p0*Ft;c0(l,fe(At,H0+.01,Dt),fe(At,ct,Dt),.01,.01,6)}for(let ft=0;ft<Vt.horizontalBars;ft++){const zt=bt(H0+.06,ct-.06,ft/(Vt.horizontalBars-1));c0(l,fe(E0-s0*(T0+.015)+U0*Ft,zt,I0-f0*(T0+.015)+p0*Ft),fe(E0+s0*(T0+.015)+U0*Ft,zt,I0+f0*(T0+.015)+p0*Ft),.011,.011,6)}for(const ft of[-1,1])for(const zt of[H0+.12,ct-.1]){const At=E0+s0*(ft*T0),Dt=I0+f0*(ft*T0);c0(l,fe(At,zt,Dt),fe(At+U0*Ft,zt,Dt+p0*Ft),.009,.009,5)}{const ft=bt(it,gt,.91),zt=bt(rt,Gt,.91),At=Pt(ft,zt),Dt=At+.44,It=At+1.04;jt(qt,ft+U0*.011,zt+p0*.011,s0,f0,.44,.022,Dt-.01,It+.01),jt(l,ft+U0*.014,zt+p0*.014,s0,f0,.38,.024,Dt+.025,It-.025),jt(qt,ft+U0*.018,zt+p0*.018,s0,f0,.35,.028,Dt+.038,It-.038),jt(f,ft-s0*.12+U0*.033,zt-f0*.12+p0*.033,s0,f0,.03,.01,(Dt+It)*.5-.028,(Dt+It)*.5+.028)}{const ft=X.downpipe,zt=bt(it,gt,ft.t)+U0*ft.offsetFromWall,At=bt(rt,Gt,ft.t)+p0*ft.offsetFromWall,Dt=Pt(zt,At);c0(qt,fe(zt,Dt+ft.bottomHeight,At),fe(zt,Dt+ft.topHeight,At),ft.radius,ft.radius,10),c0(qt,fe(zt,Dt+ft.topHeight-.1,At),fe(zt,Dt+ft.topHeight+.02,At),ft.radius*1.15,ft.radius*1.55,10);for(const It of[.14,.52,.88]){const Et=Dt+bt(ft.bottomHeight,ft.topHeight,It);c0(qt,fe(zt,Et-.015,At),fe(zt,Et+.015,At),ft.radius*1.18,ft.radius*1.18,10)}}for(let zt=0;zt<6;zt++){const At=[bt(it,gt,zt/6)+U0*.015,bt(rt,Gt,zt/6)+p0*.015],Dt=[bt(it,gt,(zt+1)/6)+U0*.015,bt(rt,Gt,(zt+1)/6)+p0*.015],It=Pt(At[0],At[1]),Et=Pt(Dt[0],Dt[1]);$e(h,At,Dt,.03,It-.06,It+.14,Et-.06,Et+.14,Math.min(It,Et))}{const ft=[it+oe*.14,rt+J0*.14],zt=[gt+oe*.14,Gt+J0*.14];oo(e,ft,zt,.34,j+.06,j+.06,.14);const At=Math.floor((Jt-.6)/.22);for(let Dt=0;Dt<=At;Dt++){const It=.04+.92*(Dt/Math.max(1,At)),Et=bt(it,gt,It),Yt=bt(rt,Gt,It);c0(c,fe(Et+oe*.24,j+.14,Yt+J0*.24),fe(Et+oe*.95,j+.34,Yt+J0*.95),.085,.08,6)}}{const ft=bt(it,gt,.56)+oe*1.15,zt=bt(rt,Gt,.56)+J0*1.15,At=j-.05,Dt=j+1.08;jt(e,ft,zt,s0,f0,1.18,.64,At,Dt,G),jt(n,ft,zt,s0,f0,.9,.36,At,Dt-.08,G),jt(e,ft,zt,s0,f0,1.24,.7,Dt-.08,Dt+.04,G);const It=Dt+.04,Et=It+.36,Yt=.44,Qt=.52;jt(l,ft,zt,s0,f0,Yt*.62,Qt*.78,It,It+.22);const S0=6;for(let y0=0;y0<S0;y0++){const k0=y0/S0,A0=(y0+1)/S0,dt=(k0+A0)*.5,_t=Yt*(1-dt*.85),Tt=bt(It,Et,k0),Nt=bt(It,Et,A0)+.015;for(const m0 of[-1,1]){const O0=m0*(_t*.5);jt(c,ft+s0*O0,zt+f0*O0,s0,f0,.075,Qt,Tt,Nt)}}c0(c,fe(ft-oe*(Qt*.52),Et+.02,zt-J0*(Qt*.52)),fe(ft+oe*(Qt*.52),Et+.02,zt+J0*(Qt*.52)),.055,.055,6)}{const ft=He(136.15,-1.9),zt=He(139.55,-1.9),At=He(136.15,-4.1),Dt=He(139.55,-4.1),It=.44,Et=Pt(ft[0],ft[1]),Yt=Pt(zt[0],zt[1]),Qt=Pt(At[0],At[1]);$e(e,ft,zt,.28,Et-.35,Et+It,Yt-.35,Yt+It,Math.min(Et,Yt)),oo(e,ft,zt,.34,Et+It,Yt+It,.055),So(n,ft,zt,.28,Et-.35,Et+It,Yt-.35,Yt+It),$e(e,ft,At,.28,Et-.35,Et+It,Qt-.35,Qt+It,Math.min(Et,Qt)),oo(e,ft,At,.34,Et+It,Qt+It,.055),So(n,ft,At,.28,Et-.35,Et+It,Qt-.35,Qt+It);const S0=Math.min(Et,Yt,Qt)+It-.04;as(r,r,[ft,zt,Dt,At],S0-.35,S0);const[y0,k0]=ra.junctionLantern.at,A0=Pt(y0,k0);jt(e,y0,k0,s0,f0,.54,.54,A0-.3,A0+It+.02,A0),jt(i,y0,k0,s0,f0,.28,.28,A0+It+.01,A0+It+.06);for(const dt of[-.1,.1])for(const _t of[-.1,.1]){const Tt=y0+s0*dt-f0*_t,Nt=k0+f0*dt+s0*_t;c0(f,fe(Tt,A0+It+.05,Nt),fe(Tt,A0+It+.085,Nt),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=bt(w[0],b[0],.72),E=bt(w[1],b[1],.72),G=Pt(T,E),P=2.6,I=.55,_=G+2.05,L=.98;for(const p0 of[-1,1]){const oe=T+S*(p0*(L+.24))+k*(I*.5),J0=E+M*(p0*(L+.24))+A*(I*.5);jt(e,oe,J0,S,M,.48,I,G-.3,G+3.2,G)}const R=10;for(let p0=0;p0<R;p0++){const oe=bt(-L,L,p0/R),J0=bt(-L,L,(p0+1)/R),qt=(oe+J0)*.5,Vt=_+Math.sqrt(Math.max(0,L*L-qt*qt));jt(e,T+S*qt+k*(I*.5),E+M*qt+A*(I*.5),S,M,J0-oe+.02,I,Vt,G+3.2,G)}jt(e,T+k*(I*.52),E+A*(I*.52),S,M,P+.14,I+.1,G+3.18,G+3.3,G),jt(u,T+k*.06,E+A*.06,S,M,1.72,.05,G+.04,G+2.38),jt(g,T+k*.09,E+A*.09,S,M,.07,.06,G+.04,G+2.38),jt(g,T+k*.09,E+A*.09,S,M,1.8,.06,G+2.36,G+2.44);for(const p0 of[-1,1])jt(g,T+S*(p0*.88)+k*.09,E+M*(p0*.88)+A*.09,S,M,.07,.06,G+.04,G+2.38);zn(t,o,"comunidad",T+k*I,E+A*I,k,A,G+2.94,2.3,.56,.026,t.base.timberDark,.02);const D=bt(w[0],b[0],.48),j=bt(w[1],b[1],.48),C=Pt(D,j);zn(t,o,"oficinas-board",D,j,k,A,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[p0,oe,J0,qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Vt=bt(w[0],b[0],p0),E0=bt(w[1],b[1],p0),I0=Pt(Vt,E0);jt(u,Vt+k*.03,E0+A*.03,S,M,oe-.14,.04,I0+J0+.06,I0+qt-.06),jt(g,Vt+k*.05,E0+A*.05,S,M,oe,.06,I0+qt-.08,I0+qt),jt(g,Vt+k*.05,E0+A*.05,S,M,oe,.06,I0+J0,I0+J0+.08);for(const $t of[-1,1])jt(g,Vt+S*($t*(oe*.5-.04))+k*.05,E0+M*($t*(oe*.5-.04))+A*.05,S,M,.08,.06,I0+J0,I0+qt);jt(e,Vt+k*.16,E0+A*.16,S,M,oe+.36,.26,I0+qt+.04,I0+qt+.16,I0)}const F=[-49.37,46.04],K=[-45.29,43.53],st=K[0]-F[0],X=K[1]-F[1],it=Math.hypot(st,X),rt=st/it,gt=X/it,Gt=gt,Ot=-rt,Rt=bt(F[0],K[0],.5),Jt=bt(F[1],K[1],.5),s0=Pt(Rt,Jt);jt(u,Rt+Gt*.04,Jt+Ot*.04,rt,gt,1.45,.05,s0+.05,s0+2.25),jt(g,Rt+Gt*.06,Jt+Ot*.06,rt,gt,1.55,.06,s0+2.22,s0+2.3),jt(g,Rt+Gt*.06,Jt+Ot*.06,rt,gt,.07,.06,s0+.05,s0+2.25),zn(t,o,"comunidad",Rt,Jt,Gt,Ot,s0+2.86,2.45,.56,.03,t.base.timberDark,.02);const f0=-47.6,U0=35.8;Xh(t,o,f0,U0,-.45,-.89,Pt(f0,U0)+.04)}{const w=pn.frame.origin,b=pn.frame.toward,x=Ge(w,[b[0]-w[0],b[1]-w[1]]),z=(P,I)=>pt(x,P,-I),y=x.ax,S=x.az,M=.62,k=1.05,A=pn.wall.thickness,T=pn.wall.pierWidth,E=(P,I)=>{const[_,L]=z(P,I),R=Pt(_,L);jt(n,_,L,y,S,T,T,R-.28,R+k,R),jt(n,_,L,y,S,T+.06,T+.06,R+k,R+k+.05)},G=(P,I,_,L,R,D)=>{const j=z(P,I),C=z(_,L);if(Math.hypot(C[0]-j[0],C[1]-j[1])<.15)return;const F=Pt(j[0],j[1]),K=Pt(C[0],C[1]);$e(n,j,C,D,F-.28,F+R,K-.28,K+R,Math.min(F,K)),oo(n,j,C,D+.05,F+R,K+R,.05)};for(const P of pn.patios){const I=P.kind==="verge",_=I?pn.wall.vergeHeight:M,L=I?pn.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[D,j]=R;D-P.s0>.35&&G(P.s0,P.oFront,D-T*.4,P.oFront,_,L),P.s1-j>.35&&G(j+T*.4,P.oFront,P.s1,P.oFront,_,L),E(D,P.oFront),E(j,P.oFront);const C=z(D+T*.45,P.oFront),F=z(j-T*.45,P.oFront),K=Math.min(Pt(C[0],C[1]),Pt(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){$e(g,C,F,.045,K+.22,K+.29),$e(g,C,F,.045,K+.78,K+.85);const X=7;for(let it=0;it<X;it++){const rt=(it+.5)/X,gt=bt(C[0],F[0],rt),Gt=bt(C[1],F[1],rt);jt(v,gt,Gt,y,S,.065,.032,K+.06,K+.96)}}}else G(P.s0,P.oFront,P.s1,P.oFront,_,L);if(I||(E(P.s0,P.oFront),E(P.s1,P.oFront)),P.northWall&&G(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&G(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const D=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[j,C]=z(D,P.oFront-.55),F=Pt(j,C);jt(n,j,C,y,S,1.15,.42,F-.22,F+.46,F),jt(d,j,C,y,S,1.18,.44,F+.46,F+.5)}}}}function af(t,o){const e=o(Uh());Zh(t,o,e),Jh(t,o,e),Qh(t,o,e),tf(t,o,e),ef(t,o,e),of(t,o,e),sf(t,o,e),nf(t,o,e)}const al=()=>he({key:"e1-clay",surface:m2+`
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
}`});function An(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Sc(t,o,e,n,s,c,a,h,u){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function aa(t,o,e,n,s,c,a,h,u,g){const v=da(o,e,s);v[0]*g[0]+v[1]*g[1]+v[2]*g[2]>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function lo(t,o,e,n){const[s,c,a,h]=o,g=(c[2]-s[2])*(h[0]-s[0])-(c[0]-s[0])*(h[2]-s[2])>=0?[s,c,a,h]:[s,h,a,c],v=Math.min(g[0][1],g[1][1],g[2][1],g[3][1]),d=n!==void 0?Math.min(n,v-.02):void 0;Ko(t,g,Math.max(.02,e),d)}function Lr(t,o,e,n,s,c,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,g,v,d,l,i]=h>0?[o,e,n,s,c,a]:[o,n,e,s,a,c],f=da(u,g,v),r=t.vertex(u,f,d[0],d[1]),p=t.vertex(g,f,l[0],l[1]),w=t.vertex(v,f,i[0],i[1]);t.tri(r,p,w)}function ec(t,o,e,n){if(t.length<3)return[];const s=[],c=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],g=c(h),v=c(u);if(g!==v){const d=h[o]-u[o],l=Math.abs(d)>1e-12?(e-u[o])/d:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=u[i]+l*(h[i]-u[i]),s.push(f)}g&&s.push(h)}return s}function Fo(t,o,e,n,s=[],c=(a,h)=>[a,h]){const a=r=>r.length>1&&r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1]?r.slice(0,-1):[...r],h=a(o);if(h.length<3)return;const u=s.map(a).filter(r=>r.length>=3),g=[...h,...u.flat()],v=D1.triangulateShape(h.map(([r,p])=>new co(r,p)),u.map(r=>r.map(([p,w])=>new co(p,w)))),[d,l]=Qr(h),i=Math.floor(d/e)*e,f=Math.floor(l/e)*e;for(const[r,p,w]of v){const b=[g[r],g[p],g[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-i)/e),k=Math.floor((z-i)/e),A=Math.floor((y-f)/e),T=Math.floor((S-f)/e);for(let E=M;E<=k;E++){const G=i+E*e,P=G+e;let I=ec(b,0,G,!0);if(I=ec(I,0,P,!1),!(I.length<3))for(let _=A;_<=T;_++){const L=f+_*e,R=L+e;let D=ec(I,1,L,!0);if(D=ec(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=c(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const K=D[F],st=D[F+1],X=[K[0],n(K[0],K[1]),K[1]],it=[st[0],n(st[0],st[1]),st[1]];Lr(t,j,X,it,C,c(K[0],K[1]),c(st[0],st[1]))}}}}}function No(t,o,e,n,s,c,a,h,u,g){const v=Math.max(1,Math.ceil(Math.abs(n-e)/a)),d=Math.max(1,Math.ceil(Math.abs(c-s)/h));for(let l=0;l<v;l++){const i=bt(e,n,l/v),f=bt(e,n,(l+1)/v);for(let r=0;r<d;r++){const p=bt(s,c,r/d),w=bt(s,c,(r+1)/d),[b,x]=pt(o,i,p),[z,y]=pt(o,i,w),[S,M]=pt(o,f,w),[k,A]=pt(o,f,p),T=[b,u(b,x),x],E=[z,u(z,y),y],G=[S,u(S,M),M],P=[k,u(k,A),A],I=g?g(i,p,b,x):[i,p],_=g?g(i,w,z,y):[i,w],L=g?g(f,w,S,M):[f,w],R=g?g(f,p,k,A):[f,p];Sc(t,T,E,G,P,I,_,L,R)}}}function G1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let c=0;for(let a=0;a<s;a++){const h=t[a],u=t[(a+1)%t.length],g=Math.hypot(u[0]-h[0],u[1]-h[1]);if(g<1e-5)continue;const v=Math.max(1,Math.ceil(g/o));for(let d=0;d<v;d++){const l=d/v;n.push({p:[bt(h[0],u[0],l),bt(h[1],u[1],l)],s:c+g*l})}c+=g}return!e&&t.length>0&&n.push({p:t[t.length-1],s:c}),n}function Nc(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const c=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],h=t[o?(s+1)%e:Math.min(e-1,s+1)];let u=a[0]-c[0],g=a[1]-c[1];const v=Math.hypot(u,g);v>1e-6&&(u/=v,g/=v);let d=h[0]-a[0],l=h[1]-a[1];const i=Math.hypot(d,l);i>1e-6&&(d/=i,l/=i);let f=v>1e-6&&i>1e-6?u+d:i>1e-6?d:u,r=v>1e-6&&i>1e-6?g+l:i>1e-6?l:g;const p=Math.hypot(f,r)||1;f/=p,r/=p;const w=-r,b=f;let x=1;if(v>1e-6&&i>1e-6){const z=-g,y=u,S=w*z+b*y;x=S>.35?ko(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function $i(t,o,e,n,s,c,a,h=0,u){const g=G1(o,s,!1);if(g.length<2)return;const v=Nc(g.map(i=>i.p),!1),d=[];for(let i=0;i<=c;i++)d.push(bt(-e,n,i/c));const l=g.map((i,f)=>{const r=v[f];return d.map(p=>{const w=i.p[0]+r.nx*p*r.scale,b=i.p[1]+r.nz*p*r.scale;return[w,a(w,b),b]})});for(let i=0;i+1<l.length;i++){const f=g[i].s,r=g[i+1].s;for(let p=0;p<c;p++){const w=d[p],b=d[p+1];Sc(t,l[i][p],l[i][p+1],l[i+1][p+1],l[i+1][p],[f,w],[f,b],[r,b],[r,w])}if(h>0){const p=u??t,w=l[i][0],b=l[i+1][0],x=v[i],z=[-x.nx,0,-x.nz];aa(p,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[f,0],[r,0],[r,h],[f,h],z);const y=l[i][c],S=l[i+1][c],M=[x.nx,0,x.nz];aa(p,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[f,0],[r,0],[r,h],[f,h],M)}}}function cl(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:c,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[s[0],a,s[1]],[s[0],u,s[1]],[c[0],u,c[1]],[c[0],a,c[1]]]});for(let s=0;s<e;s++){const c=n[s],a=n[(s+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(c[h],c[u],a[u],a[h])}}}function Es(t,o,e,n,s,c,a,h=.85){const u=G1(o,h,a);if(u.length<(a?3:2))return;const g=u.map(i=>i.p),v=Nc(g,a),d=e*.5,l=g.map((i,f)=>{const r=v[f],p=r.nx*d*r.scale,w=r.nz*d*r.scale,b=[i[0]-p,i[1]-w],x=[i[0]+p,i[1]+w],z=c(b[0],b[1]),y=c(x[0],x[1]),S=Math.min(z,y)-s,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?cl(t,l):T1(t,l)}function Ui(t,o,e,n,s,c){for(let a=0;a<c;a++){const h=a/c*Math.PI*2,u=(a+1)/c*Math.PI*2,g=Math.cos(h),v=Math.sin(h),d=Math.cos(u),l=Math.sin(u);for(let i=0;i+1<s.length;i++){const[f,r]=s[i],[p,w]=s[i+1];if(Math.hypot(p-f,w-r)<1e-5)continue;const b=[o+f*g,e+r,n+f*v],x=[o+p*g,e+w,n+p*v],z=[o+p*d,e+w,n+p*l],y=[o+f*d,e+r,n+f*l];if(f<1e-5&&p>1e-5){const S=da(b,z,x),M=t.vertex(b,S,0,r),k=t.vertex(z,S,u*p,w),A=t.vertex(x,S,h*p,w);t.tri(M,k,A)}else if(p<1e-5&&f>1e-5){const S=da(b,x,y),M=t.vertex(b,S,h*f,r),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*f,r);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*f,r],[h*p,w],[u*p,w],[u*f,r])}}}function Oi(t,o,e,n,s,c){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),u=t.vertexCount;for(let g=0;g<c;g++){const v=g/c*Math.PI*2,d=o+Math.cos(v)*s,l=n+Math.sin(v)*s;t.vertex([d,e,l],a,d,l)}for(let g=0;g<c;g++){const v=(g+1)%c;t.tri(h,u+v,u+g)}}function Uo(t){const o=i2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function dr(t,o){const e=ns(t)<0,n=Nc(t,!0),s=e?-1:1;return t.map((c,a)=>[c[0]+n[a].nx*o*s*n[a].scale,c[1]+n[a].nz*o*s*n[a].scale])}function Fs(t,o,e,n,s){const c=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(c.length<3)return;const a=ns(c)<0,h=G1(c,e,!0),u=h.length;for(let g=0;g<u;g++){const v=h[g].p,d=h[(g+1)%u].p,l=d[0]-v[0],i=d[1]-v[1],f=Math.hypot(l,i);if(f<1e-5)continue;const r=a?1:-1,p=[-i/f*r,0,l/f*r],w=n(v[0],v[1]),b=n(d[0],d[1]),x=h[g].s,z=g+1<u?h[g+1].s:x+f;aa(t,[v[0],w-s,v[1]],[d[0],b-s,d[1]],[d[0],b,d[1]],[v[0],w,v[1]],[x,0],[z,0],[z,s],[x,s],p)}}function cf(t,o,e){if(io(t,o,e))return 0;let n=1/0;const s=e.length;for(let c=0;c<s;c++){const a=e[c],h=e[(c+1)%s];n=Math.min(n,Jr(t,o,a[0],a[1],h[0],h[1]))}return n}function rf(t){const[o,e]=bn(t,0),n=Bn.cx,s=Bn.cz;for(let c=0;c+1<jn.length;c++){const[a,h]=jn[c],[u,g]=jn[c+1],v=u-a,d=g-h,l=n*d-s*v;if(Math.abs(l)<1e-9)continue;const i=((a-o)*d-(h-e)*v)/l,f=((a-o)*s-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function lf(t,o,e){const n=al(),s=I1.every(([c,a])=>Number.isFinite(c)&&Number.isFinite(a))?I1:un.centreRowPalms.items.map(c=>c.at);{const c=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),u=o(t.concrete),g=o(t.base.lawn),v=x=>x<=134.58?-.95:x<=135.8?bt(-.95,-2.18,ln(134.58,135.8,x)):x<=140.1?-2.18:bt(-2.18,-2.02,ln(140.1,140.5,x)),d=x=>x<=134?.95:x<=135.8?bt(.95,2.02,ln(134,135.8,x)):x<=140.1?2.02:bt(2.02,1.9,ln(140.1,140.5,x)),l=x=>bt(0,.006,ln(123,124.2,x)),i=(x,z,y=0)=>{const[S,M]=He(x,z);return[S,Pt(S,M)+y,M]},f=[],r=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)f.push(bt(x,z,M/S))};r(123,134,.5),r(134,134.58,.3),r(134.58,135.8,.3),r(135.8,140.1,.45),r(140.1,140.5,.25),f.push(140.5);for(let x=0;x+1<f.length;x++){const z=f[x],y=f[x+1],S=v(z),M=d(z),k=v(y),A=d(y),T=l(z),E=l(y),G=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let D=0;D<4;D++)An(c,i(z,G[D],T),i(z,G[D+1],T),i(y,P[D+1],E),i(y,P[D],E));const I=i(z,S,T),_=i(y,k,E),L=i(z,M,T),R=i(y,A,E);c.quad([_[0],_[1]-.45,_[2]],[I[0],I[1]-.45,I[2]],I,_),c.quad([L[0],L[1]-.45,L[2]],[R[0],R[1]-.45,R[2]],R,L)}{const z=l(140.5),y=i(140.5,v(140.5),z),S=i(140.5,d(140.5),z);c.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of p)for(let z=0;z<x.segs;z++){const y=bt(x.o0,x.o1,z/x.segs),S=bt(x.o0,x.o1,(z+1)/x.segs);lo(a,[i(x.s0,y,.011),i(x.s0,S,.011),i(x.s1,S,.011),i(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;lo(h,[i(x.s-z,x.o-y,.012),i(x.s-z,x.o+y,.012),i(x.s+z,x.o+y,.012),i(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;lo(k,[i(x.s-S,x.o-M,A),i(x.s-S,x.o+M,A),i(x.s+S,x.o+M,A),i(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const T=bt(x,z,A/M),E=bt(x,z,(A+1)/M);for(let G=0;G<k;G++){const P=bt(y,S,G/k),I=bt(y,S,(G+1)/k);An(g,i(T,P,.004),i(T,I,.004),i(E,I,.004),i(E,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const c=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),u=o(t.base.lawn),g=o(t.plaster);$i(c,jn,.95,.95,1,2,(b,x)=>Pt(b,x)+.003,.45,g);for(const b of a3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=Ge(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=pt(y,S,0),[T,E]=pt(y,b.end,0),G=Pt(k,A),P=Pt(T,E),I=Math.max(.05,P-G),_=Math.min(G,P)-.25,L=-.95,R=b.across[1],D=(X,it,rt)=>{const[gt,Gt]=pt(y,X,it);return[gt,rt,Gt]};if(M[0]>S+.02){const X=G+.006;lo(c,[D(S,L,X),D(S,R,X),D(M[0],R,X),D(M[0],L,X)],.032,X-.032),lo(a,[D(S,L,X-.032),D(S,R,X-.032),D(M[0],R,X-.032),D(M[0],L,X-.032)],.1,_)}M.forEach((X,it)=>{const rt=it+1<M.length?M[it+1]:b.end,[gt,Gt]=pt(y,rt,(L+R)*.5),Ot=G+I*(it+1)/M.length+.008,Rt=it+1===M.length?P+.008:Math.max(Ot,Pt(gt,Gt)+.008),Jt=Rt-.032;lo(a,[D(X,L,Jt),D(X,R,Jt),D(rt,R,Jt),D(rt,L,Jt)],.1,_);const s0=Math.min(X+.085,rt);lo(h,[D(X,L,Rt),D(X,R,Rt),D(s0,R,Rt),D(s0,L,Rt)],.032,Jt),rt>s0+.005&&lo(c,[D(s0,L,Rt),D(s0,R,Rt),D(rt,R,Rt),D(rt,L,Rt)],.032,Jt)});const j=R,C=.95,F=8,K=Math.max(.1,b.end-S),st=X=>{const it=ko((X-S)/K,0,1),[rt,gt]=pt(y,X,(j+C)*.5),Gt=bt(G,P,it);return it<=.001||it>=.999?Gt+.006:Math.max(Gt,Pt(rt,gt))+.008};for(let X=0;X<F;X++){const it=bt(S,b.end,X/F),rt=bt(S,b.end,(X+1)/F),gt=st(it),Gt=st(rt);lo(c,[D(it,j,gt),D(it,C,gt),D(rt,C,Gt),D(rt,j,Gt)],.038),lo(a,[D(it,j,gt-.038),D(it,C,gt-.038),D(rt,C,Gt-.038),D(rt,j,Gt-.038)],.1,_)}}const{offset:v,thickness:d,coping:l,below:i}=g1.wall,f=g1.lawnBelowPath;for(const[b,x]of g1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=bt(b,x,M/z),A=rf(k),T=bn(k,A),E=bn(k,v),G=bn(k,v+d),P=bn(k,Math.max(v+d+.3,A-.95)),I=Pt(T[0],T[1])-f,_=Pt(E[0],E[1]),L=Math.min(_,I)-i,R=Math.max(I,_+.08)+l;return{outer:E,inner:G,edge:P,lawnY:I,footY:L,wallTopY:R}});T1(g,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],T=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];An(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[T[0],k.lawnY,T[1]],[k.inner[0],k.lawnY,k.inner[1]]),An(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[T[0],k.lawnY,T[1]])}for(const S of[y[0],y[y.length-1]]){const M=G1([S.inner,S.edge],1,!1).map(A=>A.p),k=Nc(M,!1);T1(g,M.map((A,T)=>{const E=k[T].nx*.09,G=k[T].nz*.09,P=Math.min(Pt(A[0],A[1]),S.lawnY)-i;return{left:[A[0]-E,A[1]-G],right:[A[0]+E,A[1]+G],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const r=Uo("picasso-west-lawn-strip");Fo(u,r,1.5,(b,x)=>Pt(b,x)+.04),Es(g,r,.12,.06,.45,Pt,!0,1);const p=Uo("picasso-west-brick-path"),w=o(t.base.terracotta);Fo(w,p,1.5,(b,x)=>Pt(b,x)+.012),Fs(w,p,1.5,(b,x)=>Pt(b,x)+.012,.45);{const b=[p[1],p[2],p[3]],x=o(t.concrete),z=o(t.base.pot);Es(x,b,.18,.018,.22,Pt,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],T=b[k+1],E=Math.hypot(T[0]-A[0],T[1]-A[1]);if(E<.05)continue;const G=Ge(A,[T[0]-A[0],T[1]-A[1]]),P=Math.max(1,Math.floor(E/S));for(let I=0;I<P;I++){const _=(I+.5)*(E/P)-M*.5,L=_+M,R=(D,j)=>{const[C,F]=pt(G,D,j);return[C,Pt(C,F)+.03,F]};lo(z,[R(_,-y),R(_,y),R(L,y),R(L,-y)],.06)}}}}{const c=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),u=o(t.concrete),g=o(t.plaster),v=o(t.base.soil),d=o(t.base.lawn),l=o(t.base.terracotta);Fo(c,Fa,2,(E,G)=>Pt(E,G)),Fs(c,Fa,2,(E,G)=>Pt(E,G),.45),Fo(c,Na,2,(E,G)=>Pt(E,G)-.002),Fs(c,Na,2,(E,G)=>Pt(E,G)-.002,.45);const i=(E,G)=>Pt(E,G)+.016,f=.11;for(const[E,G]of[[2,74],[79,97.5]]){No(a,Bn,E,G,2.95-f*.5,2.95+f*.5,1.2,.2,i);const P=Math.round((G-E)/2.5);for(let I=0;I<=P;I++){const _=I===P?G:E+I*2.5;No(a,Bn,_-f*.5,_+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[r,p]=cs.centreRow.points,w=Math.hypot(p[0]-r[0],p[1]-r[1]),b=Ge(r,[p[0]-r[0],p[1]-r[1]]),x=s.map(([E,G])=>X0(b,E,G)[0]),z=(E,G)=>x.some(P=>Math.abs(E-P)<G),y=Math.ceil(w/1);for(let E=0;E<y;E++){const G=bt(0,w,E/y),P=bt(0,w,(E+1)/y);z((G+P)*.5,.65)||No(a,b,G,P,-.06,.06,1,.2,i)}const S=Math.floor(w/2.5);for(let E=0;E<=S;E++){const G=Math.min(w,E*2.5);z(G,.85)||(No(a,b,G-f*.5,G+f*.5,-4.8,0,.2,1.2,i),No(a,b,G-f*.5,G+f*.5,0,4.8,.2,1.2,i))}const[M,k]=cs.southRow.points,A=Ge(M,[k[0]-M[0],k[1]-M[1]]),T=[0,3.2,6.4,8.9,11.4,14];No(a,A,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const E of T)No(a,A,E-f*.5,E+f*.5,-2.5,2.2,.2,1.2,i);for(const[E,G]of[[0,3.2],[3.2,6.4]]){const P=(E+G)*.5,I=-.25,_=.68;No(h,A,P-_,P+_,I-_,I+_,_,_,i);const L=(C,F)=>Pt(C,F)+.02,R=.09;No(a,A,P-_-R,P+_+R,I-_-R,I-_,_,.1,L),No(a,A,P-_-R,P+_+R,I+_,I+_+R,_,.1,L),No(a,A,P-_-R,P-_,I-_,I+_,.1,_,L),No(a,A,P+_,P+_+R,I-_,I+_,.1,_,L);const D=(C,F)=>{const[K,st]=pt(A,P-C,I+F);return[K,L(K,st),st]},j=(C,F,K,st)=>{An(a,D(C,K),D(F,K),D(F,st),D(C,st))};{const X=D(-.1,.34);for(let it=0;it<8;it++){const rt=it/8*Math.PI*2,gt=(it+1)/8*Math.PI*2,Gt=D(-.1+Math.cos(rt)*.075,.34+Math.sin(rt)*.075),Ot=D(-.1+Math.cos(gt)*.075,.34+Math.sin(gt)*.075);Lr(a,X,Gt,Ot,[X[0],X[2]],[Gt[0],Gt[2]],[Ot[0],Ot[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),An(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const X=115*Math.PI/180,it=348*Math.PI/180,rt=12;for(let gt=0;gt<rt;gt++){const Gt=bt(X,it,gt/rt),Ot=bt(X,it,(gt+1)/rt),Rt=Math.cos(Gt),Jt=Math.sin(Gt),s0=Math.cos(Ot),f0=Math.sin(Ot);An(a,D(-.1+Rt*.14,-.17+Jt*.14),D(-.1+Rt*.22,-.17+Jt*.22),D(-.1+s0*.22,-.17+f0*.22),D(-.1+s0*.14,-.17+f0*.14))}}}{const _=K=>-.32*Math.sin(ko((K-1.5)/7,0,1)*Math.PI),L=K=>{const[st,X]=pt(A,K,1.95),it=Pt(st,X)+.008,rt=2.38+_(K),gt=Math.max(rt+.92,3.28),[Gt,Ot]=pt(A,K,rt),[Rt,Jt]=pt(A,K,gt),s0=Math.max(Pt(Gt,Ot)+.28,Pt(Rt,Jt)+.16);return{yFoot:it,yTop:s0}},R=L(2.452),D=L(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,C=(K,st,X,it)=>{const[rt,gt]=pt(A,K,st);return[rt,bt(it.yFoot,it.yTop,X),gt]},F=4;for(let K=0;K<F;K++){const st=K/F,X=(K+1)/F,it=bt(1.95,3.25,st),rt=bt(1.95,3.25,X);lo(u,[C(2.452,it,st,R),C(2.452,rt,X,R),C(3.948,rt,X,D),C(3.948,it,st,D)],.14,j)}}{const[E,G]=yo.binYard.front,P=Ge(E,[G[0]-E[0],G[1]-E[1]]);No(a,P,5.2,7.3,-2.35,-2.25,1,.1,i),No(a,P,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const G=y2,I=G-.24,[_,L]=vc,R=Array.from({length:36},(F,K)=>{const st=K/36*Math.PI*2,X=Math.cos(st),it=Math.sin(st),rt=[_+X*G,L+it*G],gt=[_+X*I,L+it*I],Gt=Pt(rt[0],rt[1]),Ot=Pt(gt[0],gt[1]);return{left:rt,right:gt,base:Math.min(Gt,Ot)-.12,top:Math.max(Gt,Ot)+.18}});cl(g,R);const D=3,j=(F,K)=>{const st=K/36*Math.PI*2,X=_+Math.cos(st)*F,it=L+Math.sin(st)*F;return[X,Pt(X,it)+.14,it]},C=[_,Pt(_,L)+.14,L];for(let F=0;F<36;F++){const K=(F+1)%36,st=(I+.02)/D,X=j(st,F),it=j(st,K);Lr(v,C,it,X,[_,L],[it[0],it[2]],[X[0],X[2]]);for(let rt=1;rt<D;rt++){const gt=(I+.02)*rt/D,Gt=(I+.02)*(rt+1)/D;An(v,j(gt,F),j(Gt,F),j(Gt,K),j(gt,K))}}}for(const[E,G]of s){const P={ox:E,oz:G,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},I=.44,_=[pt(P,-I,-I),pt(P,I,-I),pt(P,I,I),pt(P,-I,I)];Es(g,_,.12,.16,.1,Pt,!0,.5);const L=.4,R=Pt(E,G)+.13,D=(j,C)=>{const[F,K]=pt(P,j,C);return[F,R,K]};lo(v,[D(-L,-L),D(-L,L),D(L,L),D(L,-L)],.14)}{const E=Uo("picasso-gatehouse-island"),G=Uo("picasso-gatehouse-lawn");Fo(l,E,1.5,(I,_)=>Pt(I,_)+.15),Es(g,E,.18,.165,.12,Pt,!0,.8),Fo(d,G,1.2,(I,_)=>Pt(I,_)+.195),Es(g,G,.14,.215,.08,Pt,!0,.8);const P=Uo("picasso-entry-planter");Fo(v,P,1,(I,_)=>Pt(I,_)+.22),Es(g,P,.18,.25,.12,Pt,!0,.7)}}{const c=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),u=o(t.base.soil),g=o(t.gravel),v=o(t.base.coping),d=o(t.base.poolTile),[l,i]=cs.southRow.points,f=Ge(l,[i[0]-l[0],i[1]-l[1]]),r=[-f.cx,0,-f.cz],p=-1.2,w=2.45,b=3.95,x=13.4,z=_=>{const L=ko((_-1.5)/7,0,1);return-.32*Math.sin(L*Math.PI)},y=_=>{const L=2.38+z(_),R=L+.44,D=Math.max(R+.48,3.28),[j,C]=pt(f,_,L),[F,K]=pt(f,_,R),[st,X]=pt(f,_,D),it=Pt(j,C),rt=Math.max(it+.28,Pt(st,X)+.16),gt=(it+rt)*.5;return{c1:L,c2:R,c3:D,x1:j,z1:C,x2:F,z2:K,x3:st,z3:X,y0:it,y1:gt,y2:rt}},S=[[p,w,8],[b,x,20]];for(const[_,L,R]of S){for(let D=0;D<R;D++){const j=bt(_,L,D/R),C=bt(_,L,(D+1)/R),F=y(j),K=y(C);aa(c,[F.x1,F.y0-.02,F.z1],[K.x1,K.y0-.02,K.z1],[K.x1,K.y1-.025,K.z1],[F.x1,F.y1-.025,F.z1],[j,0],[C,0],[C,.154],[j,.154],r);const[st,X]=pt(f,j,F.c1-.02),[it,rt]=pt(f,C,K.c1-.02);lo(a,[[st,F.y1,X],[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[it,K.y1,rt]],.032),aa(c,[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[K.x2,K.y2-.025,K.z2],[F.x2,F.y2-.025,F.z2],[j,0],[C,0],[C,.154],[j,.154],r);const[gt,Gt]=pt(f,j,F.c2-.02),[Ot,Rt]=pt(f,C,K.c2-.02);lo(a,[[gt,F.y2,Gt],[F.x3,F.y2,F.z3],[K.x3,K.y2,K.z3],[Ot,K.y2,Rt]],.035)}for(const[D,j]of[[_,_+.06],[L-.06,L]]){const C=y(D),F=y(j),K=Math.min(C.y0,F.y0)-.14,st=(X,it,rt)=>{const[gt,Gt]=pt(f,X,it);return[gt,rt,Gt]};lo(h,[st(D,C.c1+.004,C.y1-.025),st(D,C.c2+.004,C.y1-.025),st(j,F.c2+.004,F.y1-.025),st(j,F.c1+.004,F.y1-.025)],.12,K),lo(h,[st(D,C.c2+.004,C.y2-.025),st(D,C.c3,C.y2-.025),st(j,F.c3,F.y2-.025),st(j,F.c2+.004,F.y2-.025)],.14,K)}}const M=ds.parterre.corners,k=Uo("picasso-formal-garden-courtyard"),[A]=X0(f,Qs[0][0],Qs[0][1]),[T]=X0(f,Qs[1][0],Qs[1][1]),E=[pt(f,A,3.25),pt(f,T,3.25),k[1],k[0],k[10],k[9],Qs[3],Qs[4]],G=(_,L)=>{const[R,D]=X0(f,_,L),j=Pt(_,L);if(R>=p-.5&&R<=x+.5&&D<5.65){const C=y(ko(R,p,x)),F=Math.max(.02,C.y2-Pt(C.x3,C.z3));return j+bt(F,.02,ln(3.25,5.65,D))}return j+.02};Fo(a,E,1.8,G),Fs(a,E,1.8,G,.45),Fo(a,k,1.8,(_,L)=>Pt(_,L)+.02,[M]),Fs(a,k,1.8,(_,L)=>Pt(_,L)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Es(h,P,.2,.24,.12,Pt,!0,.7),Fo(u,dr(P,.08),1,(_,L)=>Pt(_,L)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Es(h,I,.2,.24,.12,Pt,!0,.7),Fo(u,dr(I,.08),1,(_,L)=>Pt(_,L)+.18),Es(h,M,ds.parterre.kerb.width,ds.parterre.kerb.height,.14,Pt,!0,.9),Fo(g,dr(M,ds.parterre.kerb.width*.45),1.5,(_,L)=>Pt(_,L)+.04);{const{centre:_,outerRadius:L,rimHeight:R,tierHeight:D}=ds.parterre.fountain,[j,C]=_,F=Pt(j,C)+.04,K=L-.2,st=[[L+.04,-.1],[L,R-.06],[L+.05,R-.05],[L+.05,R],[K-.02,R],[K-.02,R-.06],[K,R-.06],[K,.08]];Ui(v,j,F,C,st,32),Oi(d,j,F+R-.08,C,K-.01,32),Ui(v,j,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Oi(d,j,F+.92,C,.56,24)}}{const c=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),u=o(t.base.junctionStone),g=o(t.base.ironBlack),v=o(t.castIronGrate),d=o(t.base.terracotta),l=[uc[0],...pc];$i(c,l,3.2,3.2,1.5,4,Pt,.45),No(c,xs,0,24,-12,-3,2,2.25,(x,z)=>Pt(x,z)-.005,(x,z,y,S)=>[y,S]);const i=Uo("picasso-hotel-apron");Fo(c,i,2,(x,z)=>Pt(x,z)-.004),Fs(c,i,2,(x,z)=>Pt(x,z)-.004,.45);const f=Uo("picasso-beach-road-forecourt");Fo(c,f,2,(x,z)=>Pt(x,z)-.004),Fs(c,f,2,(x,z)=>Pt(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=A1(y,S),[k,A]=vo(ko(M,24,68),7.2);return Math.min(Pt(y,S),Pt(k,A)+.08)-.007};Fo(c,x,1.5,z),Fs(c,x,1.5,z,.55)}const r=Uo("picasso-service-pavement");Fo(a,r,1.2,(x,z)=>Pt(x,z)+.12),Fs(a,r,1.2,(x,z)=>Pt(x,z)+.12,.48);const p=[r[0],r[14],r[13],r[12]];Es(u,p,.14,.125,.45,Pt,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,T,E]=x[M],[G,P,I,_]=x[M+1],L=Math.max(2,Math.ceil((G-k)/1.4));for(let R=0;R<L;R++){const D=R/L,j=(R+1)/L,C=bt(k,G,D),F=bt(k,G,j),K=bt(A,P,D),st=bt(A,P,j),X=bt(T,I,D),it=bt(T,I,j),rt=Pt(...vo(C,K))+bt(E,_,D),gt=Pt(...vo(F,st))+bt(E,_,j),[Gt,Ot]=vo(C,K),[Rt,Jt]=vo(F,st),[s0,f0]=vo(C,X),[U0,p0]=vo(F,it);M===0&&R===0&&z.push([Gt,Ot]),z.push([Rt,Jt]),lo(a,[[s0,rt,f0],[Gt,rt,Ot],[Rt,gt,Jt],[U0,gt,p0]],.52)}}Es(u,z,.14,.09,.48,Pt,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],T=Math.hypot(A[0]-k[0],A[1]-k[1]);if(T<.05)continue;const E=Ge(k,[A[0]-k[0],A[1]-k[1]]),G=Math.max(2,Math.ceil(T/1.4));for(let P=0;P<G;P++){const I=bt(0,T,P/G),_=bt(0,T,(P+1)/G),[L,R]=pt(E,I,-.78),[D,j]=pt(E,_,-.78),[C,F]=pt(E,I,.3),[K,st]=pt(E,_,.3),X=Pt(L,R)+.06,it=Pt(D,j)+.06;P===0&&S.push([L,R]),S.push([D,j]),lo(a,[[C,X,F],[L,X,R],[D,it,j],[K,it,st]],.52)}}Es(u,S,.14,.07,.48,Pt,!1,.8)}{const x=yo.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,T)=>{const[E,G]=vo(k,A);return[E,Pt(E,G)+T,G]};for(let k=0;k<S;k++){const A=bt(x.to,x.from,k/S),T=bt(x.to,x.from,(k+1)/S),E=bt(.01,x.rise,k/S),G=bt(.01,x.rise,(k+1)/S);lo(a,[M(A,y,E),M(A,z,E),M(T,z,G),M(T,y,G)],.14)}lo(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Uo("picasso-beach-lane-concrete");Fo(a,w,1.6,(x,z)=>Pt(x,z)-.008),Fs(a,w,1.6,(x,z)=>Pt(x,z)-.008,.45),No(h,Wa,0,Da,-1.7,1.7,1,.85,(x,z)=>Pt(x,z)+.004,(x,z)=>[x,-z]);{const x=Da-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,T]=Js(S,M);return[A,Pt(A,T)+k,T]};for(let S=0;S<z;S++){const M=bt(0,x,S/z),k=bt(0,x,(S+1)/z);lo(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}Es(u,[Js(0,-1.65),Js(x,-1.65)],.14,.125,.45,Pt,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,T=z+M,E=x-k,G=x+k,P=(C,F,K)=>{const[st,X]=Js(C,F);return[st,Pt(st,X)+K,X]},I=.035,_=Math.max(4,Math.round(y/.5));lo(g,[P(E,T,.008),P(E,A,.008),P(G,A,.008),P(G,T,.008)],.045),lo(g,[P(E,T,.015),P(E,A,.015),P(E+I,A,.015),P(E+I,T,.015)],.04),lo(g,[P(G-I,T,.015),P(G-I,A,.015),P(G,A,.015),P(G,T,.015)],.04),lo(g,[P(E,A+I,.015),P(E,A,.015),P(G,A,.015),P(G,A+I,.015)],.04),lo(g,[P(E,T,.015),P(E,T-I,.015),P(G,T-I,.015),P(G,T,.015)],.04);const L=A+I,R=T-I,D=E+I,j=G-I;for(let C=0;C<_;C++){const F=bt(L,R,C/_),K=bt(L,R,(C+1)/_),st=C/_*y,X=(C+1)/_*y;Sc(v,P(D,F,.016),P(D,K,.016),P(j,K,.016),P(j,F,.016),[st,0],[X,0],[X,.5],[st,.5])}};b(16,0,3.3,.38);{const[x,z]=Mn.mouth.grate.centre,[y,S]=X0(Wa,x,z);b(y,-S,Mn.mouth.grate.length,Mn.mouth.grate.width)}No(d,Wa,34.95,Da,-5.5,6.5,.55,.85,(x,z)=>Pt(x,z)-.02,(x,z,y,S)=>[y,S]),No(d,Wa,Da,40,-5.5,6.5,.85,.85,(x,z)=>Pt(x,z)+.003,(x,z,y,S)=>[y,S]),Fs(d,[Js(34.95,5.5),Js(34.95,-6.5),Js(40,-6.5),Js(40,5.5)],1.5,(x,z)=>Pt(x,z)-.02,.45)}{const c=o(e),a=[uc[0],...pc],h=[He(123,0),He(140.5,0)],u=Uo("picasso-service-pavement"),g=[Fa,Na,Qs,Uo("picasso-formal-garden-courtyard"),u,Uo("picasso-hotel-apron"),Uo("picasso-beach-road-forecourt"),Uo("picasso-beach-lane-concrete"),Uo("picasso-west-lawn-strip"),Uo("picasso-west-brick-path")],v=(z,y)=>{let S=Math.min(Math.max(0,ws(z,y,a)-3.2),Math.max(0,ws(z,y,jn)-1),Math.max(0,ws(z,y,E1)-3),Math.max(0,ws(z,y,h)-2.2));if(S>0){for(const L of g)if(S=Math.min(S,cf(z,y,L)),S===0)break}const M=ln(-112,-118,z)*ln(-32,-38,y),k=bt(.1,.12,M);let A=S<=4?.35:bt(.35,k,ln(4,8,S)),T=Pt(z,y);const[E,G]=A1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,I=E>=20&&E<=78&&G>=-4&&G<=8;if((P||I)&&(A=Math.max(A,.45),I||G<=9.5)){const[L,R]=vo(ko(E,20,74),7.5);T=Math.min(T,Pt(L,R))}let _=T-A;return y>=100&&z>=10?_=Math.min(_,-2.65):y>=102.5&&z>=-60&&(_=Math.min(_,-2.05)),_},d=He(123,-6),l=He(123,3),i=Math.max(-75,He(123,0)[0]+18),f=[d,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ho.z0],[Ho.x1,Ho.z0],[Ho.x1,Ho.z1],[-84,Ho.z1],[-84,34],l];Fo(c,f,2,v,[u]);const r=(z,y,S)=>{const M=G1(z,y,!1),k=(A,T,E,G,P,I,_,L,R)=>{const D=Math.max(P,_),j=Math.max(I,L),C=Math.min(P,_)-.04,F=Math.min(I,L)-.04,st=P+I>=_+L?R:[-R[0],0,-R[2]];aa(c,[A[0],C,A[1]],[T[0],F,T[1]],[T[0],j,T[1]],[A[0],D,A[1]],[E,C],[G,F],[G,j],[E,D],st)};for(let A=0;A+1<M.length;A++){const T=M[A].p,E=M[A+1].p,G=M[A].s,P=M[A+1].s,I=E[0]-T[0],_=E[1]-T[1],L=Math.hypot(I,_);if(L<1e-5)continue;const R=[-_/L,0,I/L],D=v(T[0],T[1]),j=v(E[0],E[1]),C=S(T[0],T[1]),F=S(E[0],E[1]),K=D-C,st=j-F;if(K*st<-1e-6){const X=-K/(st-K),it=[bt(T[0],E[0],X),bt(T[1],E[1],X)],rt=bt(G,P,X),gt=bt(D,j,X);k(T,it,G,rt,D,gt,C,gt,R),k(it,E,rt,P,gt,j,gt,F,R)}else k(T,E,G,P,D,j,C,F,R)}};r([[-145,-35],[-118,-35],d],1,()=>0),r([l,[-84,34],[-84,Ho.z1],[i,Ho.z1]],1,()=>0);const p=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>He(123,z)),x=z=>z<=-5?bt(0,p,ko(z+6,0,1)):z>=2?bt(p,0,ko(z-2,0,1)):p;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],T=k[1]-M[1],E=Math.hypot(A,T);if(E<1e-5)continue;const G=[-T/E,0,A/E],P=v(M[0],M[1]),I=v(k[0],k[1]),_=x(y),L=x(S),R=P-_,D=I-L,j=(C,F,K,st,X,it,rt,gt)=>{const Gt=Math.max(X,rt),Ot=Math.max(it,gt),Rt=Math.min(X,rt)-.04,Jt=Math.min(it,gt)-.04,s0=X+it>=rt+gt?G:[-G[0],0,-G[2]];aa(c,[C[0],Rt,C[1]],[F[0],Jt,F[1]],[F[0],Ot,F[1]],[C[0],Gt,C[1]],[K,Rt],[st,Jt],[st,Ot],[K,Gt],s0)};if(R*D<-1e-6){const C=-R/(D-R),F=[bt(M[0],k[0],C),bt(M[1],k[1],C)],K=bt(y,S,C),st=bt(P,I,C);j(M,F,y,K,P,st,_,st),j(F,k,K,S,st,I,st,L)}else j(M,k,y,S,P,I,_,L)}}{const c=o(t.sea),a=-120,h=220,u=106,g=330,v=-2.6,d=1.2,l=12,i=8;for(let f=0;f<l;f++){const r=bt(a,h,f/l),p=bt(a,h,(f+1)/l);for(let w=0;w<i;w++){const b=bt(u,g,w/i),x=bt(u,g,(w+1)/i),z=bt(v,d,w/i),y=bt(v,d,(w+1)/i);Sc(c,[r,z,b],[p,z,b],[p,y,x],[r,y,x],[r,b],[p,b],[p,x],[r,x])}}}}const Eo=`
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
`;function hf(t){if(typeof document>"u")return new d2({color:14540253,roughness:.55});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<o.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new W1(o);return s.colorSpace=Gc,s.anisotropy=4,he({key:"x3-sign",params:{map:s},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function ff(t){const o=new Map,e=T=>{let E=o.get(T);return E||(E=hf(T),o.set(T,E)),E},n=he({key:"x3-asphalt",surface:Eo+`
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
}`}),s=he({key:"x3-stripe",surface:Eo+`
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
}`}),c=he({key:"x3-blue-paint",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=he({key:"x3-concrete",surface:Eo+`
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
}`}),h=he({key:"x3-lane-concrete",surface:Eo+`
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
}`}),u=he({key:"x3-azulejo",surface:Eo+`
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
}`}),g=he({key:"x3-gravel",surface:Eo+`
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
}`}),v=he({key:"x3-bin-dado",surface:Eo+`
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
}`}),d=he({key:"x3-plaster",surface:Eo+`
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
}`}),l=he({key:"x3-sandstone",surface:Eo+`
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
}`}),i=he({key:"x3-red-stripe",surface:Eo+`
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
}`}),f=he({key:"x3-blue-bollard",surface:Eo+`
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
}`}),r=he({key:"x3-car-paint",surface:Eo+`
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
}`}),p=he({key:"x3-car-glass",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=he({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=he({key:"x3-yellow-bin",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=he({key:"x3-green-igloo",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=he({key:"x3-grey-bin",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=he({key:"x3-maroon-metal",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=he({key:"x3-foliage",params:{side:Zo},translucency:!0,surface:Eo+`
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
}`}),M=he({key:"x3-sea",surface:`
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
}`}),k=he({key:"x3-breeze-block",surface:Eo+`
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
}`}),A=he({key:"x3-cast-grate",surface:Eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 6.5);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.22, 0.21, 0.19) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = mix(0.55, 0.05, slot);
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:c,concrete:a,laneConcrete:h,azulejo:u,gravel:g,binDado:v,plaster:d,sandstone:l,redStripe:i,blueBollard:f,carPaint:r,carGlass:p,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const kt=(t,o,e)=>new ht(t,o,e);function df(t,o,e){let n=e[0],s=1/0;for(let c=0;c+1<e.length;c++){const[a,h]=e[c],[u,g]=e[c+1],v=u-a,d=g-h,l=v*v+d*d,i=l>1e-9?Math.max(0,Math.min(1,((t-a)*v+(o-h)*d)/l)):0,f=a+v*i,r=h+d*i,p=(t-f)*(t-f)+(o-r)*(o-r);p<s&&(s=p,n=[f,r])}return n}function pr(t,o){const[e,n]=df(t,o,jn);return Pt(e,n)-.03}function ao(t,o,e,n,s,c,a,h,u,g,v){const d=-s,l=n,i=(f,r,p)=>[o+n*f+d*p,r,e+s*f+l*p];t.quad(i(c,g,u),i(a,g,u),i(a,v,u),i(c,v,u)),t.quad(i(a,g,h),i(c,g,h),i(c,v,h),i(a,v,h)),t.quad(i(a,g,u),i(a,g,h),i(a,v,h),i(a,v,u)),t.quad(i(c,g,h),i(c,g,u),i(c,v,u),i(c,v,h)),t.quad(i(c,v,u),i(a,v,u),i(a,v,h),i(c,v,h)),t.quad(i(c,g,h),i(a,g,h),i(a,g,u),i(c,g,u))}function us(t,o,e){const[n,s,c,a]=o,[h,u,g,v]=e;t.quad(a,c,g,v),t.quad(s,n,h,u),t.quad(c,s,u,g),t.quad(n,a,v,h),t.quad(v,g,u,h),t.quad(n,s,c,a)}function Bc(t,o,e,n,s,c,a,h){const u=new ht(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),g=o.clone().add(new ht(Math.cos(e)*n,c-a,Math.sin(e)*n)),v=o.clone().lerp(g,.48);v.y+=a*.28,t.seed=h,t.quad(Ke(o),Ke(v.clone().add(u)),Ke(g),Ke(v.sub(u)))}function fo(t,o,e,n,s,c,a,h){const u=e.clone().normalize(),g=Math.abs(u.y)>.92?kt(1,0,0):kt(0,1,0),v=u.clone().cross(g).normalize(),d=v.clone().cross(u).normalize(),l=Math.cos(c),i=Math.sin(c),f=v.clone().multiplyScalar(l).addScaledVector(d,i).multiplyScalar(s*.5),r=d.clone().multiplyScalar(l).addScaledVector(v,-i),p=o.clone().addScaledVector(u,n),w=o.clone().addScaledVector(u,n*.48).addScaledVector(r,a);t.seed=h,t.quad(Ke(o),Ke(w.clone().add(f)),Ke(p),Ke(w.clone().sub(f)))}function kc(t,o,e,n,s,c,a,h,u,g,v){const d=n.clone().addScaledVector(s,c);c0(t,n,d,.011,.004,4);for(let l=0;l<u;l++){const i=.25+.75*l/Math.max(1,u-1),f=n.clone().lerp(d,i),r=l*2.39996+e()*.55,p=a*m(e,.78,1.22),w=h*m(e,.8,1.2),b=p*m(e,.22,.65),x=p*m(e,.16,.44);Bc(o,f,r,p,w,b,x,m(e,g,v))}}function hn(t,o,e,n,s,c,a,h=18,u){const g=u??Pt(s,c),v=n()*Math.PI*2,d=m(n,.18,.52),l=11;let i=kt(s,g-.18,c);for(let p=1;p<=l;p++){const w=p/l,b=Math.sin(w*Math.PI*.78)*d,x=kt(s+Math.cos(v)*b,g-.18+(a+.18)*w,c+Math.sin(v)*b),z=bt(.29,.145,(p-1)/l)*(p===1?1.12:1),y=bt(.29,.145,w)*(1+.05*(p%2*2-1));c0(t,i,x,z,y,7),i=x}const f=i.clone().add(kt(0,.34,0));c0(t,i.clone().add(kt(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const w=p/6*Math.PI*2+n()*.3,b=i.clone().add(kt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=i.clone().add(kt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));c0(t,b,x,.036,.012,4)}const r=i.clone().add(kt(0,.18,0));for(let p=0;p<h;p++){const w=p<5?0:p<12?1:2,b=p*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*m(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,T=5;let E=r.clone();for(let G=1;G<=T;G++){const P=G/T,I=Math.sin(P*Math.PI*.85)*k+P*P*A,_=r.clone().add(kt(x*M*P,I,z*M*P));c0(o,E,_,bt(.028,.008,(G-1)/T),bt(.028,.005,P),4);const L=G===1?1:2;for(let R=0;R<L;R++){const D=(R+.5)/L,j=(G-1+D)/T;if(j<.16)continue;const C=E.clone().lerp(_,D),F=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),K=(.36+.44*F)*m(n,.88,1.12),st=.055+.03*F,X=m(n,.55,.88);for(const it of[-1,1]){const rt=kt(y*it*.76+x*.48,.24-.55*j,S*it*.76+z*.48).normalize(),gt=C.clone().addScaledVector(rt,K*.52);gt.y+=.05;const Gt=C.clone().addScaledVector(rt,K);Gt.y-=K*.36;const Ot=kt(x*st*.5,.02,z*st*.5);e.seed=X,e.quad(Ke(C),Ke(gt.clone().add(Ot)),Ke(Gt),Ke(gt.clone().sub(Ot)))}}E=_}}}function ya(t,o,e,n,s,c,a,h=0){const u=Pt(s,c)+h,g=1.05*a,v=kt(s,u-.16-h,c),d=kt(s+m(n,-.06,.06),u+g,c+m(n,-.06,.06));c0(t,v,d,.19*a,.15*a,7);const l=13;for(let i=0;i<l;i++){const f=i*2.39996+n()*.25,r=i<4?.88:i<9?.52:.16,p=(.72+n()*.28)*a,w=Math.cos(f),b=Math.sin(f),x=d.clone().add(kt(w*p*Math.cos(r),Math.sin(r)*p,b*p*Math.cos(r)));c0(o,d,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=f+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;Bc(e,x,S,M,.095*a,k,A,m(n,.42,.78))}}}function pf(t,o,e,n,s,c,a=.16){const h=Pt(n,s),u=h+a,g=kt(n,u+.68,s);c0(t,kt(n,h-.15,s),g,.19,.135,8);const v=kt(n,u+c,s);c0(o,g.clone().add(kt(0,-.06,0)),v,.115,.062,6);for(let d=0;d<18;d++){const l=d*2.39996+m(e,-.18,.18),i=d/18,f=kt(n+Math.cos(l)*.05,u+.56+i*.55,s+Math.sin(l)*.05),r=.28+m(e,.14,.62),p=n+Math.cos(l)*r,w=s+Math.sin(l)*r,b=kt(p,f.y+m(e,.16,.34),w),x=u+c*m(e,.62,.98),z=kt(p+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(c0(o,f,b,.088,.072,6),c0(o,b,z,.074,.042,6),d%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=kt(S,y.y+.16,M),A=kt(S,x-m(e,.12,.36),M);c0(o,y,k,.058,.048,6),c0(o,k,A,.05,.03,6)}}}function ur(t,o,e,n,s,c,a=0){const h=Pt(n,s),u=kt(n,h+a+.42*c,s);c0(t,kt(n,h-.14,s),u,.085*c,.065*c,6);for(let g=0;g<20;g++){const v=g/20,d=g*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(v-.5)))*c,i=(.58*v-.06)*c,f=.07*c,r=u.clone().add(kt(0,(v-.5)*.14*c,0));Bc(o,r,d,l,.075*c,i,f,m(e,.32,.65))}}function Pc(t,o,e,n,s,c=20,a=1,h=1){const u=s.length;if(u<2)return;const g=[];for(let l=0;l<u;l++){const i=s[Math.max(0,l-1)],f=s[Math.min(u-1,l+1)],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p)||1;g.push([p/w,-r/w])}const v=c+1,d=t.vertexCount;for(let l=0;l<u;l++){const[i,f]=s[l],[r,p]=g[l],w=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let b=0;b<=c;b++){const x=b/c*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/c*a;t.vertex([o+z*i,e+f,n+y*i],i<1e-5?[0,p>=0?1:-1,0]:[z*r,p,y*r],S,w)}}for(let l=0;l+1<u;l++)for(let i=0;i<c;i++){const f=d+l*v+i,r=d+l*v+i+1,p=d+(l+1)*v+i,w=d+(l+1)*v+i+1;t.tri(r,f,p),t.tri(r,p,w)}}function Ma(t,o,e,n,s,c,a,h=10,u=6){const g=h+1,v=t.vertexCount;for(let d=0;d<=u;d++){const l=-Math.PI*.5+d/u*Math.PI,i=Math.cos(l),f=Math.sin(l);for(let r=0;r<=h;r++){const p=r/h*Math.PI*2,w=Math.cos(p),b=Math.sin(p),x=w*i,z=f,y=b*i;t.vertex([o+x*s,e+z*c,n+y*a],[x,z,y],r/h,d/u)}}for(let d=0;d<u;d++)for(let l=0;l<h;l++){const i=v+d*g+l,f=v+d*g+l+1,r=v+(d+1)*g+l,p=v+(d+1)*g+l+1;t.tri(f,i,r),t.tri(f,r,p)}}function uf(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const c=[];o||c.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],g=n[(h+1)%n.length];c.push([u[0]*.75+g[0]*.25,u[1]*.75+g[1]*.25]),c.push([u[0]*.25+g[0]*.75,u[1]*.25+g[1]*.75])}o||c.push(n[n.length-1]),n=c}return n}function za(t,o,e,n,s,c,a,h=0,u=.12,g=.38,v=2,d=Pt){const l=v>0?uf(n,a,v):[...n],i=l.length;if(i<(a?3:2))return;const r=s*.82*.5,p=c*.93,w=Math.min(.1,p*.2),b=Math.min(.075,r*.28),x=[];for(let M=0;M<i;M++){const k=l[a?(M-1+i)%i:Math.max(0,M-1)],A=l[M],T=l[a?(M+1)%i:Math.min(i-1,M+1)];let E=A[0]-k[0],G=A[1]-k[1];const P=Math.hypot(E,G);P>1e-6&&(E/=P,G/=P);let I=T[0]-A[0],_=T[1]-A[1];const L=Math.hypot(I,_);L>1e-6&&(I/=L,_/=L);let R=P>1e-6&&L>1e-6?E+I:L>1e-6?I:E,D=P>1e-6&&L>1e-6?G+_:L>1e-6?_:G;const j=Math.hypot(R,D)||1;R/=j,D/=j;const C=-D,F=R;let K=1;if(P>1e-6&&L>1e-6){const st=C*-G+F*E;K=st>.4?Math.min(1.35,1/st):1.35}x.push({rx:C,rz:F,scale:K})}const z=l.map(([M,k])=>d(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?i:i-1;for(let M=0;M<S;M++){const k=(M+1)%i,A=z[M]-.14,T=z[k]-.14,E=z[M]+h+p,G=z[k]+h+p,P=E-w,I=G-w;t.quad(y(M,r,A),y(k,r,T),y(k,r*.96,I),y(M,r*.96,P)),t.quad(y(M,r*.96,P),y(k,r*.96,I),y(k,r-b,G),y(M,r-b,E)),t.quad(y(k,-r,T),y(M,-r,A),y(M,-r*.96,P),y(k,-r*.96,I)),t.quad(y(k,-r*.96,I),y(M,-r*.96,P),y(M,-(r-b),E),y(k,-(r-b),G)),t.quad(y(M,-(r-b),E),y(M,r-b,E),y(k,r-b,G),y(k,-(r-b),G)),t.quad(y(M,r,A),y(M,-r,A),y(k,-r,T),y(k,r,T))}if(!a){const M=z[0]-.14,k=z[0]+h+p;t.quad(y(0,-r,M),y(0,r,M),y(0,r-b,k),y(0,-(r-b),k));const A=i-1,T=z[A]-.14,E=z[A]+h+p;t.quad(y(A,r,T),y(A,-r,T),y(A,-(r-b),E),y(A,r-b,E))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%i],T=A[0]-k[0],E=A[1]-k[1],G=Math.hypot(T,E);if(G<.04)continue;const P=T/G,I=E/G,_=-I,L=P,R=Math.max(1,Math.round(G/.19));for(let D=0;D<R;D++){const j=(D+.5+m(e,-.22,.22))/R,C=k[0]+T*j,F=k[1]+E*j,K=d(C,F)+h,st=c>.9?4:3;for(const X of[-1,1])for(let it=0;it<st;it++){const rt=(it+.5+m(e,-.2,.2))/st,gt=K+c*(.08+.84*rt),Gt=X*r*(it===st-1?.88:.98),Ot=kt(C+_*Gt,gt,F+L*Gt),Rt=kt(_*X*m(e,.45,.95)+P*m(e,-.75,.75),m(e,-.22,.62),L*X*m(e,.45,.95)+I*m(e,-.75,.75));fo(o,Ot,Rt,m(e,.12,.19),m(e,.08,.13),m(e,-1.1,1.1),.02,m(e,u,g))}for(const X of[-.6,0,.6]){const it=X*r+m(e,-.04,.04),rt=kt(C+_*it,K+c*m(e,.88,.97),F+L*it),gt=kt(_*m(e,-.65,.65)+P*m(e,-.75,.75),m(e,.28,.8),L*m(e,-.65,.65)+I*m(e,-.75,.75));fo(o,rt,gt,m(e,.13,.2),m(e,.09,.14),m(e,-1.2,1.2),.022,m(e,u,g))}}}}function Sa(t,o,e,n,s,c,a=0){const h=Pt(n,s)+a,u=kt(n,h-.14,s),g=16;for(let v=0;v<g;v++){const d=v<6?0:v<12?1:2,l=v*2.39996+m(e,-.22,.22),i=(d===0?.22:d===1?.52:.76)*c*m(e,.82,1.18),f=(d===0?1.42:d===1?1.12:.78)*c*m(e,.86,1.14),r=Math.cos(l),p=Math.sin(l),w=kt(n+r*i,h+f,s+p*i);c0(t,u,w,.026*c,.015*c,5);const b=(d===0?.78:d===1?.88:.74)*c*m(e,.88,1.14),x=(.28+.08*(1-d*.2))*c*m(e,.88,1.14),z=kt(r*.82,d===0?.72:d===1?.42:.16,p*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=kt(r*.94,d===0?.24:d===1?-.14:-.36,p*.94).normalize(),M=m(e,.44,.82);fo(o,w,z,b*.62,x,m(e,-.35,.35),.045*c,M),fo(o,y,S,b*.58,x*.86,m(e,-.45,.45),.035*c,M+.04)}}function oc(t,o,e,n,s,c,a,h,u=0,g=.14,v=.38,d=Pt){const l=h?s.length:s.length-1,i=c*.76,f=a*.9;for(let r=0;r<l;r++){const p=s[r],w=s[(r+1)%s.length],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let G=0;G<A;G++){const P=G/A,I=(G+1)/A,_=p[0]+b*P,L=p[1]+x*P,R=p[0]+b*I,D=p[1]+x*I,j=d(_,L),C=d(R,D),F=i*.5,K=[[_-M*F,j-.12,L-k*F],[R-M*F,C-.12,D-k*F],[R+M*F,C-.12,D+k*F],[_+M*F,j-.12,L+k*F]],st=[[_-M*F*.94,j+u+f,L-k*F*.94],[R-M*F*.94,C+u+f,D-k*F*.94],[R+M*F*.94,C+u+f,D+k*F*.94],[_+M*F*.94,j+u+f,L+k*F*.94]];us(t,K,st)}const E=Math.max(1,Math.round(z/.42));for(let G=0;G<E;G++){const P=(G+.5)/E,I=p[0]+b*P+(n()-.5)*.06,_=p[1]+x*P+(n()-.5)*.06,L=d(I,_),R=L+u,D=kt(I,L-.12,_),j=kt(I,R+a*m(n,.78,.88),_);c0(o,D,j,.018,.008,4),kc(o,e,n,j.clone(),kt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,g,v);for(const C of[-1,1]){const F=R+a*m(n,.36,.72),K=kt(I,F,_),st=kt(M*C,m(n,.08,.45),k*C).normalize();kc(o,e,n,K,st,c*.44,.21,.11,4,g,v)}}}}function Hi(t,o,e,n,s,c,a,h,u=36,g=0,v=.14,d=.4){const i=a*.84*.5,f=h*.94,r=Math.min(.11,f*.18),p=Math.min(.085,i*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const I=P/u*Math.PI*2,_=Math.cos(I),L=Math.sin(I);w.push(_),b.push(L),x.push(Pt(n+_*c,s+L*c))}const z=(P,I,_)=>[n+w[P]*I,_,s+b[P]*I],y=c+i,S=c+i*.98,M=c+i-p,k=Math.max(.2,c-i),A=Math.max(.2,c-i*.98),T=Math.max(.2,c-i+p);for(let P=0;P<u;P++){const I=(P+1)%u,_=x[P]-.12,L=x[I]-.12,R=x[P]+g+f,D=x[I]+g+f,j=R-r,C=D-r;t.quad(z(I,y,L),z(P,y,_),z(P,S,j),z(I,S,C)),t.quad(z(I,S,C),z(P,S,j),z(P,M,R),z(I,M,D)),t.quad(z(P,k,_),z(I,k,L),z(I,A,C),z(P,A,j)),t.quad(z(P,A,j),z(I,A,C),z(I,T,D),z(P,T,R)),t.quad(z(P,T,R),z(I,T,D),z(I,M,D),z(P,M,R)),t.quad(z(I,k,L),z(P,k,_),z(P,y,_),z(I,y,L))}const E=2*Math.PI*c,G=Math.max(u*2,Math.round(E/.21));for(let P=0;P<G;P++){const I=(P+m(e,-.25,.25))/G*Math.PI*2,_=Math.cos(I),L=Math.sin(I),R=-L,D=_,j=Pt(n+_*c,s+L*c)+g;for(let C=0;C<3;C++){const F=(C+.5+m(e,-.18,.18))/3,K=j+h*(.14+.78*F),st=c+i*(C===2?.88:.96),X=kt(n+_*st,K,s+L*st);for(let it=0;it<2;it++){const rt=m(e,-.85,.85),gt=kt(_*m(e,.45,.95)+R*rt,m(e,-.25,.65),L*m(e,.45,.95)+D*rt);fo(o,X,gt,m(e,.16,.24),m(e,.11,.16),m(e,-1.1,1.1),m(e,.015,.035),m(e,v,d))}}for(let C=0;C<2;C++){const F=j+h*(.34+.42*C+m(e,-.06,.06)),K=Math.max(.2,c-i*.94),st=kt(n+_*K,F,s+L*K),X=m(e,-.75,.75),it=kt(-_*m(e,.45,.9)+R*X,m(e,-.15,.55),-L*m(e,.45,.9)+D*X);fo(o,st,it,m(e,.16,.23),m(e,.11,.16),m(e,-1,1),.025,m(e,v,d))}for(const C of[-i*.62,0,i*.62]){const F=c+C+m(e,-.05,.05),K=kt(n+_*F,j+h*m(e,.88,.96),s+L*F),st=kt(_*m(e,-.65,.65)+R*m(e,-.75,.75),m(e,.28,.78),L*m(e,-.65,.65)+D*m(e,-.75,.75));fo(o,K,st,m(e,.17,.25),m(e,.12,.17),m(e,-1.2,1.2),.025,m(e,v,d))}}}function fn(t,o,e,n,s,c,a,h,u,g=.24,v=5,d){const l=d??Pt(n,s),i=c*m(e,.34,.42),f=kt(n,l-.18,s),r=kt(n+m(e,-.14,.14),l+i*.55,s+m(e,-.14,.14)),p=kt(n+m(e,-.22,.22),l+i,s+m(e,-.22,.22));c0(t,f,r,g*1.15,g*.92,8),c0(t,r,p,g*.92,g*.74,8);for(let w=0;w<v;w++){const b=w/v*Math.PI*2+m(e,-.35,.35),x=a*m(e,.35,.56),z=(c-i)*m(e,.44,.65),y=p.clone().add(kt(Math.cos(b)*x,z,Math.sin(b)*x));c0(t,p,y,g*.52,g*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+m(e,-.22,.22),k=a*m(e,.32,.55),A=(c-i)*m(e,.18,.46),T=y.clone().add(kt(Math.cos(M)*k,A,Math.sin(M)*k));c0(t,y,T,g*.28,g*.11,5);for(let E=0;E<4;E++){const G=M+(E-1.5)*.85+e()*.3,P=kt(Math.cos(G),m(e,-.15,.58),Math.sin(G)).normalize(),I=y.clone().lerp(T,.55+.45*(E/3));kc(t,o,e,I,P,m(e,.65,1.15),m(e,.42,.68),m(e,.24,.38),7,h,u)}}}}function mf(t,o,e,n,s,c,a,h=.34){const u=Pt(n,s),g=c*m(e,.33,.39),v=kt(n,u-.22,s),d=kt(n+m(e,-.12,.12),u+g*.54,s+m(e,-.12,.12)),l=kt(n+m(e,-.18,.18),u+g,s+m(e,-.18,.18));c0(t,v,d,h*1.18,h*.94,8),c0(t,d,l,h*.94,h*.78,8);const i=(p,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=m(e,-.45,.72),S=w*m(e,.08,.68),M=Math.cos(y),k=kt(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=p.clone().addScaledVector(k,S),T=k.clone().add(kt(m(e,-.35,.35),m(e,-.25,.42),m(e,-.35,.35))),E=m(e,.45,.75),G=E*m(e,.68,.86);fo(o,A,T,E,G,m(e,-1.25,1.25),E*m(e,.08,.18),m(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const w=p/f*Math.PI*2+m(e,-.24,.24),b=p%3===0,x=a*m(e,b?.3:.42,b?.5:.64),z=(c-g)*m(e,b?.48:.28,b?.68:.52),y=l.clone().add(kt(Math.cos(w)*x,z,Math.sin(w)*x));c0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+m(e,-.18,.18),k=a*m(e,.32,.56),A=(c-g)*m(e,b?.16:.04,b?.44:.34),T=y.clone().add(kt(Math.cos(M)*k,A,Math.sin(M)*k));T.y=Math.max(u+4.35,T.y),c0(t,y,T,h*.28,h*.11,5);const E=y.clone().lerp(T,.58);i(E,.95,10);for(let G=0;G<3;G++){const P=M+(G-1)*.72+m(e,-.22,.22),I=m(e,.85,1.45),_=m(e,-.18,.78),L=y.clone().lerp(T,.7+.3*(G/2)),R=L.clone().add(kt(Math.cos(P)*I,_,Math.sin(P)*I));R.y=Math.max(u+4.15,R.y),c0(t,L,R,.036,.012,4),i(R,1.05,14)}}}const r=u+c*.76;for(let p=0;p<18;p++){const w=p*2.39996+e()*.4,b=a*m(e,.14,.72),x=r+(1-b/(a*.85)*.55)*c*.19+m(e,-.4,.45);i(kt(n+Math.cos(w)*b,x,s+Math.sin(w)*b),1.15,10)}}function Yo(t,o,e,n,s=3,c=0,a=0){if(o.length<2)return;const h=[],u=[],g=o.length;for(let M=0;M+1<g;M++){const k=o[Math.max(0,M-1)],A=o[M],T=o[M+1],E=o[Math.min(g-1,M+2)],G=e[Math.max(0,M-1)],P=e[M],I=e[M+1],_=e[Math.min(g-1,M+2)],L=M===g-2?s+1:s;for(let R=0;R<L;R++){const D=R/s,j=D*D,C=j*D,F=(K,st,X,it)=>.5*(2*st+(-K+X)*D+(2*K-5*st+4*X-it)*j+(-K+3*st-3*X+it)*C);h.push(kt(F(k.x,A.x,T.x,E.x),F(k.y,A.y,T.y,E.y),F(k.z,A.z,T.z,E.z))),u.push(Math.max(.004,F(G,P,I,_)))}}const v=h.length,d=n+1,l=[];for(let M=0;M<v;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(v-1,M+1)];l.push(A.clone().sub(k).normalize())}const i=[],f=[],r=l[0],p=Math.abs(r.y)>.92?kt(1,0,0):kt(0,1,0);let w=r.clone().cross(p).normalize();for(let M=0;M<v;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?kt(1,0,0):kt(0,1,0)).normalize();const T=k.clone().cross(w).normalize();i.push(w.clone()),f.push(T)}const b=[],x=[],z=[0];for(let M=1;M<v;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<v;M++){const k=M/Math.max(1,v-1),A=M===0?u[1]-u[0]:M===v-1?u[v-1]-u[v-2]:(u[M+1]-u[M-1])*.5,T=M===0?Math.max(1e-4,z[1]-z[0]):M===v-1?Math.max(1e-4,z[v-1]-z[v-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),E=A/T,G=[],P=[];for(let I=0;I<=n;I++){const _=I/n*Math.PI*2,L=Math.cos(_),R=Math.sin(_),D=i[M].clone().multiplyScalar(L).addScaledVector(f[M],R),j=c>0?1+c*(.62*Math.sin(_*5+a+k*4.2)+.38*Math.cos(_*3-a*1.3+k*6.5)):1,C=u[M]*j,F=h[M].clone().addScaledVector(D,C),K=D.clone().addScaledVector(l[M],-E).normalize();G.push(Ke(F)),P.push(Ke(K))}b.push(G),x.push(P)}const y=t.vertexCount;for(let M=0;M<v;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<v;M++)for(let k=0;k<n;k++){const A=y+M*d+k,T=y+M*d+k+1,E=y+(M+1)*d+k,G=y+(M+1)*d+k+1;t.tri(A,T,G),t.tri(A,G,E)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),T=Ke(A),E=h[M].clone().addScaledVector(A,k?u[M]*.25:0),G=t.vertex(Ke(E),T,0,0),P=t.vertexCount;for(let I=0;I<n;I++)t.vertex(b[M][I],T,0,0);for(let I=0;I<n;I++){const _=(I+1)%n;k?t.tri(G,P+I,P+_):t.tri(G,P+_,P+I)}};S(0,!1),S(v-1,!0)}function s1(t,o,e,n,s,c,a){const h=n.clone().normalize(),u=e.clone(),g=e.clone().addScaledVector(h,.1),v=e.clone().addScaledVector(h,.23),d=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Yo(t,[u,g,v,d,l],[s,c*.96,c*1.12,c*.88,c*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+m(o,-.28,.28),r=v.clone().add(kt(Math.cos(f)*c*.32,-.03,Math.sin(f)*c*.32)),p=r.clone().add(kt(Math.cos(f)*c*.56,m(o,.02,.09),Math.sin(f)*c*.56)),w=p.clone().add(kt(Math.cos(f)*c*.22,.05,Math.sin(f)*c*.22));Yo(t,[r,p,w],[c*.46,c*.4,c*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+m(o,-.32,.32),r=c*m(o,.22,.68),p=d.clone().add(kt(Math.cos(f)*r,m(o,-.05,.04),Math.sin(f)*r)),w=m(o,.22,.42),b=m(o,.06,.18),x=p.clone().add(kt(Math.cos(f)*b*.68,w*.52,Math.sin(f)*b*.68)),z=x.clone().add(kt(Math.cos(f+m(o,-.3,.3))*b*.36,w*.48,Math.sin(f+m(o,-.3,.3))*b*.36)),y=m(o,.02,.03);if(Yo(t,[p,x,z],[y,y*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),M=m(o,.14,.24),k=x.clone().add(kt(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Yo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function vf(t,o,e,n){const s=Pt(e,n),c=(f,r,p)=>kt(e+f,s+r,n+p),a=[c(0,-.2,0),c(.014,.16,-.01),c(.044,.66,-.026),c(.056,1.24,-.016),c(.02,1.76,.016),c(-.02,2.18,.028)];Yo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const r=f/5*Math.PI*2+m(o,-.22,.22),p=c(Math.cos(r)*.26,-.18,Math.sin(r)*.26),w=c(Math.cos(r)*.18,.12,Math.sin(r)*.18),b=c(Math.cos(r)*.09,.48,Math.sin(r)*.09);Yo(t,[p,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Yo(t,[c(-.08,1.84,.05),c(-.22,1.96,.1),c(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const g=[u.clone().add(kt(.04,-.04,-.02)),c(.24,2.66,-.15),c(.42,3.2,-.27),c(.48,3.68,-.34),c(.46,4.04,-.34)];Yo(t,g,[.158,.136,.122,.114,.124],12,3,.05,.9),s1(t,o,g[4],kt(.06,1,-.05),.124,.182,8);const v=[g[2].clone(),c(.64,3.38,-.18),c(.79,3.68,-.09)];Yo(t,v,[.106,.092,.1],12,2,.06,2.1),s1(t,o,v[2],kt(.26,.95,.14),.1,.154,7);const d=[u.clone().add(kt(-.04,-.04,.02)),c(-.24,2.62,.14),c(-.38,3.16,.25),c(-.44,3.64,.3),c(-.4,3.98,.29)];Yo(t,d,[.152,.132,.118,.11,.12],12,3,.05,1.7),s1(t,o,d[4],kt(-.08,1,.06),.12,.176,8);const l=[u.clone().add(kt(-.1,.08,.06)),c(-.46,2.64,.28),c(-.76,3,.45),c(-.84,3.44,.49)];Yo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),s1(t,o,l[3],kt(-.18,.98,.12),.1,.152,7);const i=[u.clone().add(kt(-.02,0,-.04)),c(-.08,2.74,-.34),c(-.14,3.28,-.56),c(-.12,3.72,-.62)];Yo(t,i,[.132,.112,.1,.108],12,3,.05,3.6),s1(t,o,i[3],kt(-.04,.98,-.18),.108,.156,7)}function gf(t,o,e,n,s,c,a){const h=Pt(s,c),u=[kt(s,h-.2,c),kt(s,h+a*.35,c),kt(s,h+a*.72,c),kt(s,h+a,c)];Yo(t,u,[.3,.22,.12,.028],12,3);const g=19;for(let d=0;d<g;d++){const l=d/(g-1),i=h+bt(2.4,a-.18,l),f=bt(3.45,.38,Math.pow(l,.9)),r=d<7?8:d<14?7:6,p=d*.68;for(let w=0;w<6;w++){const b=p+w/6*Math.PI*2+m(n,-.18,.18),x=kt(s+Math.cos(b)*.14,i-.04,c+Math.sin(b)*.14),z=kt(Math.cos(b)*.85,.52,Math.sin(b)*.85);fo(e,x,z,bt(.64,.28,l),bt(.24,.13,l),m(n,-.45,.45),.035,m(n,.08,.24))}for(let w=0;w<r;w++){const b=p+w/r*Math.PI*2+m(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=kt(s,i,c),k=kt(s+x*f*.56,i-f*.06,c+z*f*.56),A=kt(s+x*f,i+f*.19,c+z*f);c0(t,M,k,bt(.052,.02,l),bt(.032,.012,l),5),c0(o,M.clone().lerp(k,.18),k.clone().add(kt(0,.03,0)),bt(.14,.06,l),bt(.11,.045,l),6),c0(o,k.clone().add(kt(0,.03,0)),A.clone().add(kt(0,.04,0)),bt(.11,.045,l),bt(.042,.018,l),6);const T=Math.max(5,Math.round(f*4.2));for(let E=1;E<=T;E++){const G=E/T,P=G<.56?M.clone().lerp(k,G/.56):k.clone().lerp(A,(G-.56)/.44),I=bt(1,.58,G*.72)*bt(1,.48,l);for(const _ of[-1,1]){const L=kt(x*.64+y*_*.74,m(n,.24,.58),z*.64+S*_*.74);fo(e,P,L,m(n,.34,.48)*I,m(n,.14,.2)*I,m(n,-.55,.55),.03,m(n,.08,.3));const R=kt(x*.42+y*_*.46,m(n,.72,1.08),z*.42+S*_*.46);fo(e,P.clone().add(kt(0,.03,0)),R,m(n,.24,.36)*I,m(n,.11,.16)*I,m(n,-.7,.7),.025,m(n,.1,.34))}}for(let E=0;E<4;E++){const G=kt(x*.78+y*(E-1.5)*.36,m(n,.55,.98),z*.78+S*(E-1.5)*.36);fo(e,A,G,bt(.38,.2,l),bt(.15,.09,l),m(n,-.45,.45),.025,m(n,.1,.32))}}}const v=kt(s,h+a-.22,c);c0(o,v,v.clone().add(kt(0,.65,0)),.075,.014,6);for(let d=0;d<10;d++){const l=d*2.39996+n()*.22,i=v.clone().add(kt(Math.cos(l)*.05,d*.06,Math.sin(l)*.05)),f=kt(Math.cos(l)*.32,1,Math.sin(l)*.32);fo(e,i,f,m(n,.26,.38),m(n,.1,.15),m(n,-.45,.45),.02,m(n,.08,.28))}}function wf(t,o,e,n,s,c,a,h,u){const g=Pt(n,s),v=m(e,-.07,.07),d=m(e,-.07,.07),l=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],r=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let M=0;M<f.length;M++){const k=f[M],A=M===0?g-.22:g+c*k,T=n+v*k,E=s+d*k,G=a*r[M],P=[];for(let I=0;I<i;I++){const _=I/i*Math.PI*2+l*.25,L=1+.08*Math.sin(_*2+l+k*3.1)+.05*Math.cos(_*3-l*1.4+k*4.5),R=G*L;P.push([T+Math.cos(_)*R,A,E+Math.sin(_)*R])}p.push(P)}for(let M=0;M+1<p.length;M++){const k=p[M],A=p[M+1];for(let T=0;T<i;T++){const E=(T+1)%i;t.quad(k[E],k[T],A[T],A[E])}}const w=[n+v*.97,g+c*.97,s+d*.97],b=p[p.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<i;M++){const k=(M+1)%i,A=t.vertex(b[k],x,0,0),T=t.vertex(b[M],x,0,0);t.tri(z,A,T)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=g+c*k,T=n+v*k,E=s+d*k,G=k<.36?bt(.95,.98,k/.36):bt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*G,I=8;for(let _=0;_<I;_++){const L=l+M*.48+_/I*Math.PI*2+m(e,-.18,.18),R=Math.cos(L),D=Math.sin(L),C=R*h+D*u>-.15?4:1,F=kt(T+R*P*.9,A,E+D*P*.9),K=-D,st=R;for(let X=0;X<C;X++){const it=F.clone().add(kt(K*m(e,-.16,.16)+R*m(e,-.04,.05),m(e,-.2,.22),st*m(e,-.16,.16)+D*m(e,-.04,.05))),rt=kt(R*m(e,.36,.72)+K*m(e,-.34,.34),m(e,.65,1.08),D*m(e,.36,.72)+st*m(e,-.34,.34)),gt=bt(.37,.23,k)*m(e,.84,1.18),Gt=gt*m(e,.44,.58);fo(o,it,rt,gt,Gt,m(e,-.75,.75),gt*.09,m(e,.1,.46))}}}const S=kt(n+v*.94,g+c*.92,s+d*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*m(e,.06,.24),T=S.clone().add(kt(Math.cos(k)*A,m(e,-.14,.16),Math.sin(k)*A)),E=kt(Math.cos(k)*m(e,.28,.55),m(e,.75,1.05),Math.sin(k)*m(e,.28,.55)),G=m(e,.23,.33);fo(o,T,E,G,G*m(e,.46,.6),m(e,-.8,.8),G*.09,m(e,.12,.44))}}function Yi(t,o,e,n,s,c=0){const a=o(t.base.ironGreen),h=o(t.base.steel),u=o(t.base.ceramicWhite),g=Pt(e,n)+c;c0(a,kt(e,g-.18-c,n),kt(e,g+.04,n),.075,.075,8),ao(a,e,n,1,0,-.14,.14,-.14,.14,g-.02,g+.035);for(const f of[-.1,.1])for(const r of[-.1,.1])c0(h,kt(e+f,g+.03,n+r),kt(e+f,g+.055,n+r),.012,.012,6);const v=g+s-.56;c0(a,kt(e,g+.035,n),kt(e,g+.52,n),.095,.068,10),c0(a,kt(e,g+.52,n),kt(e,v,n),.056,.038,10),c0(a,kt(e,g+.49,n),kt(e,g+.55,n),.088,.078,10);const d=v+.09,l=d+.28,i=l+.19;c0(a,kt(e,v,n),kt(e,d,n),.065,.14,6),c0(u,kt(e,d,n),kt(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const r=f/6*Math.PI*2;c0(a,kt(e+Math.cos(r)*.142,d,n+Math.sin(r)*.142),kt(e+Math.cos(r)*.202,l,n+Math.sin(r)*.202),.011,.011,4)}c0(a,kt(e,l,n),kt(e,i,n),.25,.025,6),c0(a,kt(e,i,n),kt(e,i+.08,n),.024,.008,6)}function Xi(t,o,e,n,s=.87){const c=o(t.redStripe),a=o(t.base.ironBlack),h=Pt(e,n);Pc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;Pc(c,e,h,n,[[u,.01],[u,s*.34],[u,s*.69],[u,s-.042],[u*.94,s-.022],[u*.72,s-.007],[u*.36,s],[0,s+.004]],20,1,s)}function Ki(t,o,e,n,s=0){const c=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),u=o(t.base.ironBlack),g=o(t.base.steel),v=n[0]-e[0],d=n[1]-e[1],l=Math.hypot(v,d)||1,i=v/l,f=d/l,r=Pt(e[0],e[1]),p=Pt(n[0],n[1]);ao(u,e[0],e[1],i,f,-.21,.21,-.19,.19,r-.12,r+.08),ao(c,e[0],e[1],i,f,-.19,.19,-.17,.17,r+.08,r+1.04),ao(a,e[0],e[1],i,f,-.2,.2,-.18,.18,r+1.04,r+1.12),c0(g,kt(e[0]-f*.17,r+.95,e[1]+i*.17),kt(e[0]-f*.25,r+.95,e[1]+i*.25),.075,.068,12);const w=-f,b=i,x=.21,z=kt(e[0]+w*x+i*.05,r+.95,e[1]+b*x+f*.05),y=kt(n[0]+w*x-i*.02,p+.95,n[1]+b*x-f*.02),S=z.distanceTo(y),M=e[0]+w*x,k=r+.95,A=e[1]+b*x,T=s*Math.PI/180,E=Math.cos(T),G=Math.sin(T),P=s>0?0:(p-r)/Math.max(.1,S),I=(Gt,Ot,Rt)=>[M+i*(Gt*E-Ot*G)+w*Rt,k+Gt*G+Ot*E+Gt*P,A+f*(Gt*E-Ot*G)+b*Rt],_=2,L=2+S+.04,R=I(-.04,-.045,-.024),D=I(S,-.045,-.024),j=I(S,-.045,.024),C=I(-.04,-.045,.024),F=I(-.04,.045,-.024),K=I(S,.045,-.024),st=I(S,.045,.024),X=I(-.04,.045,.024);h.quadUV(C,j,st,X,[_,0],[L,0],[L,.09],[_,.09]),h.quadUV(D,R,F,K,[L,0],[_,0],[_,.09],[L,.09]),h.quadUV(X,st,K,F,[_,0],[L,0],[L,.05],[_,.05]),h.quadUV(R,D,j,C,[_,0],[L,0],[L,.05],[_,.05]),h.quadUV(j,D,K,st,[L,0],[L+.05,0],[L+.05,.09],[L,.09]),h.quadUV(R,C,X,F,[_,0],[_+.05,0],[_+.05,.09],[_,.09]);const it=n[0]+w*x,rt=n[1]+b*x,gt=Pt(it,rt);ao(g,it,rt,i,f,-.11,.11,-.11,.11,gt-.1,gt+.025),ao(a,it,rt,i,f,-.04,.04,-.04,.04,gt+.025,gt+.91),c0(a,kt(it,gt+.9,rt),kt(it+w*.075,gt+1.03,rt+b*.075),.018,.014,6),c0(a,kt(it,gt+.9,rt),kt(it-w*.075,gt+1.03,rt-b*.075),.018,.014,6),ao(u,it,rt,i,f,-.09,-.04,-.04,.04,gt+.52,gt+.64)}function xf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),c=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),u=o(t.base.ceramicWhite),g=o(t.base.lifeRing),v=e.length,d=e.width,l=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),r=-f,p=i,w=v*.31,b=Pt(e.x-i*w,e.z-f*w),x=Pt(e.x+i*w,e.z+f*w),z=qt=>bt(b,x,qt/(2*w)+.5),y=(qt,Vt,E0)=>[e.x+i*qt+r*E0,z(qt)+Vt,e.z+f*qt+p*E0],S=(qt,Vt,E0,I0,$t)=>[y(qt,$t,E0),y(Vt,$t,E0),y(Vt,$t,I0),y(qt,$t,I0)],M=(qt,Vt,E0=!0)=>{const I0=Vt.length,$t=Vt[0].length,T0=Array.from({length:I0},()=>Array.from({length:$t},()=>[0,0,0])),H0=(Zt,Ft,ct)=>{const ft=Vt[Zt+1][Ft],zt=Vt[Zt][Ft],At=Vt[Zt+1][ct],Dt=zt[0]-ft[0],It=zt[1]-ft[1],Et=zt[2]-ft[2],Yt=At[0]-ft[0],Qt=At[1]-ft[1],S0=At[2]-ft[2],y0=It*S0-Et*Qt,k0=Et*Yt-Dt*S0,A0=Dt*Qt-It*Yt;for(const[dt,_t]of[[Zt+1,Ft],[Zt,Ft],[Zt,ct],[Zt+1,ct]])T0[dt][_t][0]+=y0,T0[dt][_t][1]+=k0,T0[dt][_t][2]+=A0};for(let Zt=0;Zt+1<I0;Zt++)for(let Ft=0;Ft+1<$t;Ft++)H0(Zt,Ft,Ft+1);const u0=qt.vertexCount;for(let Zt=0;Zt<I0;Zt++)for(let Ft=0;Ft<$t;Ft++){const ct=T0[Zt][Ft],ft=Math.hypot(ct[0],ct[1],ct[2])||1;qt.vertex(Vt[Zt][Ft],[ct[0]/ft,ct[1]/ft,ct[2]/ft],Zt/Math.max(1,I0-1),Ft/Math.max(1,$t-1))}for(let Zt=0;Zt+1<I0;Zt++)for(let Ft=0;Ft+1<$t;Ft++){const ct=u0+(Zt+1)*$t+Ft,ft=u0+Zt*$t+Ft,zt=u0+Zt*$t+(Ft+1),At=u0+(Zt+1)*$t+(Ft+1);qt.tri(ct,ft,zt),qt.tri(ct,zt,At)}if(E0)for(let Zt=0;Zt+1<I0;Zt++)qt.quad(Vt[Zt+1][$t-1],Vt[Zt][$t-1],Vt[Zt][0],Vt[Zt+1][0]);const L0=(Zt,Ft)=>{let ct=0,ft=0,zt=0;for(const Yt of Zt)ct+=Yt[0],ft+=Yt[1],zt+=Yt[2];const At=[ct/$t,ft/$t,zt/$t],Dt=Ft?[i,0,f]:[-i,0,-f],It=qt.vertex(At,Dt,0,0),Et=qt.vertexCount;for(let Yt=0;Yt<$t;Yt++){const Qt=Ft?I0-1:0,S0=T0[Qt][Yt],y0=Math.hypot(S0[0],S0[1],S0[2])||1;let k0=Dt[0]*.65+S0[0]/y0*.35,A0=Dt[1]*.65+S0[1]/y0*.35,dt=Dt[2]*.65+S0[2]/y0*.35;const _t=Math.hypot(k0,A0,dt)||1;qt.vertex(Zt[Yt],[k0/_t,A0/_t,dt/_t],0,0)}for(let Yt=0;Yt<$t;Yt++){const Qt=(Yt+1)%$t;Ft?qt.tri(It,Et+Yt,Et+Qt):qt.tri(It,Et+Qt,Et+Yt)}};L0(Vt[0],!1),L0(Vt[I0-1],!0)},k=(qt,Vt,E0,I0,$t,T0,H0,u0,L0,Zt,Ft,ct,ft)=>[y(qt,Vt,-E0),y(qt,I0,-$t),y(qt,T0,-H0),y(qt,u0,-L0),y(qt,Zt,-Ft),y(qt,ct,-ft),y(qt,ct,ft),y(qt,Zt,Ft),y(qt,u0,L0),y(qt,T0,H0),y(qt,I0,$t),y(qt,Vt,E0)],A=l>1.53,T=l<=1.47,E=A?.325:.295,G=.2,P=d*.5,I=v*.5,_=A?.24:.2,L=A?.92:.83,R=A?.86:.76,D=A?.66:.57,j=A?.92:T?.86:.81;for(const qt of[-1,1]){const Vt=qt*w,E0=z(Vt)+E;for(const I0 of[-1,1]){const $t=I0*(P-.018),T0=$t-I0*G,H0=kt(e.x+i*Vt+r*T0,E0,e.z+f*Vt+p*T0),u0=kt(e.x+i*Vt+r*$t,E0,e.z+f*Vt+p*$t);c0(c,H0,u0,E,E,18);const L0=$t+I0*.016,Zt=T0-I0*.035;c0(h,kt(e.x+i*Vt+r*Zt,E0+.022,e.z+f*Vt+p*Zt),kt(e.x+i*Vt+r*L0,E0+.022,e.z+f*Vt+p*L0),E*1.13,E*1.09,16);const Ft=kt(e.x+i*Vt+r*($t-I0*.006),E0,e.z+f*Vt+p*($t-I0*.006)),ct=kt(e.x+i*Vt+r*($t+I0*.015),E0,e.z+f*Vt+p*($t+I0*.015));c0(a,Ft,ct,E*.68,E*.6,16);const ft=kt(e.x+i*Vt+r*($t+I0*.022),E0,e.z+f*Vt+p*($t+I0*.022));c0(h,ct,ft,E*.22,E*.16,10)}}us(h,S(-I+.14,I-.14,-P+.16,P-.16,_-.04),S(-I+.1,I-.1,-P+.1,P-.1,_+.08)),n.seed=e.seed;const C=I*.43,F=T||A?-I+.28:-I*.64,K=bt(C,I-.22,.38),st=bt(C,I-.16,.74),X=[k(-I,_+.1,P*.64,_+.17,P*.76,.52,P*.81,j-.16,P*.78,j-.06,P*.7,j-.03,P*.48),k(-I+.13,_+.03,P*.82,_+.09,P*.93,.55,P*.97,j-.09,P*.94,j-.01,P*.86,j+.02,P*.66),k(F,_,P*.89,_+.06,P*.97,.56,P,L-.08,P*.98,L,P*.91,L+.03,P*.72),k(bt(F,C,.34),_,P*.9,_+.06,P*.98,.55,P,L-.08,P*.98,L,P*.91,L+.025,P*.74),k(bt(F,C,.72),_,P*.9,_+.06,P*.98,.55,P,L-.08,P*.97,L-.01,P*.9,L+.02,P*.72),k(C,_,P*.89,_+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(K,_+.01,P*.88,_+.07,P*.96,.51,P*.98,bt(R,D,.3)-.05,P*.93,bt(R,D,.28),P*.84,bt(R,D,.24)+.048,P*.56),k(st,_+.02,P*.84,_+.08,P*.92,.47,P*.94,bt(R,D,.74)-.04,P*.88,bt(R,D,.74)+.01,P*.78,bt(R,D,.72)+.045,P*.5),k(I-.13,_+.04,P*.76,_+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),k(I,_+.09,P*.58,_+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];M(n,X,!0);const it=I*.06,rt=A?-I+.34:T?-I+.42:-I*.44,gt=bt(rt,it,.52),Gt=A?-I+.14:T?-I+.16:-I*.64,Ot=C-.01,Rt=P*.88,Jt=P*.69,s0=P*.5,f0=l-.06,U0=(qt,Vt,E0,I0,$t,T0,H0)=>[y(qt,Vt,-$t),y(qt,E0,-T0),y(qt,I0,-H0),y(qt,I0,H0),y(qt,E0,T0),y(qt,Vt,$t)],p0=bt(L,f0,.54),oe=bt(Rt,Jt,.46)+.025;M(s,[U0(Gt,L-.02,L+.04,L+.08,Rt*.82,Rt*.78,Rt*.7),U0(bt(Gt,rt,.65),L-.02,bt(L,f0,.48),bt(L,f0,.82),Rt*.94,oe*.94,Jt*.96),U0(rt+.06,L-.02,p0,f0-.008,Rt,oe,Jt),U0(gt,L-.02,p0+.01,f0+.006,Rt,oe+.01,Jt+.008),U0(it-.04,L-.02,p0,f0-.01,Rt*.98,oe*.98,Jt*.98),U0(bt(it,Ot,.58),L-.02,bt(L,f0,.36),bt(L,f0,.56),Rt*.94,Rt*.86,Jt*.95),U0(Ot,L-.02,L+.03,L+.06,Rt*.84,Rt*.78,Rt*.68)],!1);const J0=(qt,Vt,E0,I0,$t)=>[y(qt,Vt-.018,-I0),y(qt,Vt,-I0*.94),y(qt,bt(Vt,E0,.68),-bt(I0,$t,.55)),y(qt,E0,-$t),y(qt,E0,$t),y(qt,bt(Vt,E0,.68),bt(I0,$t,.55)),y(qt,Vt,I0*.94),y(qt,Vt-.018,I0)];M(n,[J0(rt-.04,f0-.018,l-.038,Jt*.98,s0*.92),J0(rt+.18,f0+.002,l-.006,Jt+.014,s0+.02),J0(gt,f0+.012,l+.008,Jt+.018,s0+.025),J0(it-.16,f0+.004,l-.008,Jt+.012,s0+.015),J0(it+.04,f0-.02,l-.044,Jt*.97,s0*.9)],!0);for(const qt of[-1,1]){const Vt=qt*(Rt+.008),E0=qt*(Jt+.008);c0(n,kt(...y(Ot,L-.01,Vt)),kt(...y(it,f0,E0)),.036,.028,8);const I0=bt(rt,it,.5);c0(h,kt(...y(I0,L-.01,Vt)),kt(...y(I0,f0,E0)),.032,.028,8),c0(n,kt(...y(Gt+.05,L-.01,Vt)),kt(...y(rt+.04,f0,E0)),.056,.044,8);const $t=C-.16,T0=kt(...y($t,L+.01,qt*(P*.91))),H0=kt(...y($t-.03,L+.048,qt*(P+.1)));c0(h,T0,H0,.016,.014,6);const u0=Math.min(qt*(P+.03),qt*(P+.14)),L0=Math.max(qt*(P+.03),qt*(P+.14)),Zt=Math.min(qt*(P+.045),qt*(P+.125)),Ft=Math.max(qt*(P+.045),qt*(P+.125));us(n,S($t-.08,$t+.02,u0,L0,L+.018),S($t-.06,$t+.01,Zt,Ft,L+.095))}us(h,S(I-.09,I-.002,-.44,.44,_+.08),S(I-.1,I+.004,-.4,.4,_+.18)),us(h,S(I-.09,I+.005,-.33,.33,D-.155),S(I-.11,I-.008,-.3,.3,D-.055));for(const qt of[-1,1]){const Vt=qt*.33,E0=qt*(P*.77),I0=qt*(P*.95),$t=Math.min(Vt,E0),T0=Math.max(Vt,E0),H0=D-.135,u0=D-.048;us(h,S(I-.11,I+.002,$t,T0,H0-.014),S(I-.13,I-.012,$t,T0,u0+.014));const L0=qt>0?[y(I+.008,H0,Vt),y(I-.045,H0+.01,E0)]:[y(I-.045,H0+.01,E0),y(I+.008,H0,Vt)],Zt=qt>0?[y(I-.012,u0,Vt),y(I-.07,u0+.015,E0)]:[y(I-.07,u0+.015,E0),y(I-.012,u0,Vt)];u.quad(L0[1],L0[0],Zt[0],Zt[1]);const Ft=y(I-.045,H0+.01,E0),ct=y(I-.23,H0+.042,I0),ft=y(I-.07,u0+.015,E0),zt=y(I-.26,u0+.048,I0);qt>0?u.quad(ct,Ft,ft,zt):u.quad(Ft,ct,zt,ft);const At=qt*(P*.81),Dt=qt*(P*.965),It=j-.21,Et=j-.09,Yt=Math.min(Vt,At),Qt=Math.max(Vt,At);us(h,S(-I-.006,-I+.08,Yt,Qt,It-.012),S(-I+.006,-I+.095,Yt,Qt,Et+.012));const S0=y(-I-.01,It,Vt),y0=y(-I+.042,It+.01,At),k0=y(-I+.01,Et,Vt),A0=y(-I+.064,Et+.01,At);qt>0?g.quad(S0,y0,A0,k0):g.quad(y0,S0,k0,A0);const dt=y(-I+.23,It+.025,Dt),_t=y(-I+.24,Et+.025,Dt);qt>0?g.quad(y0,dt,_t,A0):g.quad(dt,y0,A0,_t)}us(h,S(-I-.002,-I+.09,-P*.6,P*.6,_+.08),S(-I+.008,-I+.1,-P*.64,P*.64,_+.17)),us(u,S(I-.025,I+.01,-.23,.23,_+.16),S(I-.03,I+.008,-.23,.23,_+.255)),us(u,S(-I-.01,-I+.025,-.23,.23,_+.2),S(-I-.008,-I+.03,-.23,.23,_+.295))}function sc(t,o,e,n,s,c,a,h,u,g,v){const d=e(t),l=e(o.base.ironBlack),i=e(o.tyre),f=-a,r=c,p=v??Pt(n,s),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+c*z*(w-.16)+f*y*(b-.16),M=s+a*z*(w-.16)+r*y*(b-.16);c0(i,kt(S-c*.03,p+.1,M-a*.03),kt(S+c*.03,p+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+c*z+f*S,p+y,s+a*z+r*S];us(d,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,g-.16,-b+.02),x(w-.02,g-.16,-b+.02),x(w-.02,g-.16,b-.02),x(-w+.02,g-.16,b-.02)]),ao(d,n,s,c,a,-w-.02,w+.02,-b-.02,b+.02,p+g-.16,p+g-.08),us(d,[x(-w,g-.08,-b),x(w,g-.08,-b),x(w,g-.08,b),x(-w,g-.08,b)],[x(-w+.1,g,-b+.08),x(w-.1,g,-b+.08),x(w-.1,g,b-.08),x(-w+.1,g,b-.08)]);for(const z of[-1,1])c0(l,kt(n+c*z*(w-.02),p+g*.56,s+a*z*(w-.02)),kt(n+c*z*(w+.07),p+g*.56,s+a*z*(w+.07)),.032,.028,6);ao(l,n,s,c,a,-w*.6,w*.6,b+.01,b+.05,p+g-.14,p+g-.1)}function bf(t,o,e,n,s,c){const a=o(t.greenIgloo),h=o(t.base.ironBlack),u=o(t.base.steel),g=Pt(e,n);c0(h,kt(e,g-.08,n),kt(e,g+.1,n),.74,.72,12);const v=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<v.length;f++)c0(a,kt(e,g+v[f][0],n),kt(e,g+v[f+1][0],n),v[f][1],v[f+1][1],12);c0(u,kt(e,g+1.63,n),kt(e,g+1.78,n),.06,.04,8);const d=Math.hypot(s,c)||1,l=s/d,i=c/d;c0(h,kt(e+l*.56,g+1.16,n+i*.56),kt(e+l*.69,g+1.2,n+i*.69),.14,.13,10)}function yf(t,o,e,n,s,c){const a=o(t.base.timberBench),h=o(t.base.ironBlack),u=Pt(e,n),g=Math.hypot(s,c)||1,v=s/g,l=c/g,i=-v,f=1.55;for(let r=0;r<4;r++){const p=-.15+r*.105;ao(a,e,n,l,i,-f*.5,f*.5,p-.044,p+.044,u+.425,u+.458)}for(let r=0;r<3;r++){const p=-.22-r*.025,w=u+.54+r*.115;ao(a,e,n,l,i,-f*.5,f*.5,p-.016,p+.016,w,w+.088)}for(const r of[-f*.5+.14,f*.5-.14])ao(h,e,n,l,i,r-.024,r+.024,.15,.2,u-.08,u+.44),ao(h,e,n,l,i,r-.024,r+.024,-.25,-.2,u-.08,u+.86),ao(h,e,n,l,i,r-.02,r+.02,-.22,.19,u+.39,u+.43),ao(h,e,n,l,i,r-.022,r+.022,-.22,.18,u+.61,u+.645),ao(h,e,n,l,i,r-.018,r+.018,.14,.18,u+.43,u+.62)}function Mf(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.base.ceramicWhite),u=o(t.base.ironBlack),g=o(t.carGlass),v=Pt(e,n),d=Math.hypot(s,c)||1,l=s/d,i=c/d,f=i,r=-l,p=3.25;c0(a,kt(e,v-.15,n),kt(e,v+p,n),.042,.036,10);const w=v+.84,b=v+2.28;ao(a,e,n,f,r,-.37,.37,.04,.072,w-.02,b+.02),ao(h,e,n,f,r,-.34,.34,.072,.08,w,b),ao(h,e,n,f,r,-.34,.34,.032,.04,w,b),ao(u,e,n,f,r,-.055,.055,.02,.14,v+2.7,v+2.79);const x=v+p;c0(u,kt(e,x-.02,n),kt(e+l*.42,x+.13,n+i*.42),.034,.028,6);const z=e+l*.44,y=n+i*.44,S=x+.14,M=(k,A,T)=>[z+f*k+l*T,S+A+T*.3,y+r*k+i*T];us(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),us(g,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),us(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function zf(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.disabledBlue),u=o(t.sign("wheelchair")),g=Pt(e,n),v=Math.hypot(s,c)||1,d=s/v,l=c/v,i=l,f=-d,r=2.15;c0(a,kt(e,g-.14,n),kt(e,g+r,n),.032,.03,12);const p=.25,w=g+r-.5,b=g+r;ao(a,e,n,i,f,-p,p,.024,.042,w,b),ao(h,e,n,i,f,-.242,p-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+i*y+d*M,S,n+f*y+l*M],z=p-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Sf(t,o){var g;const e=Xt(39601),n=o(t.base.bark),s=o(t.base.palmBark),c=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),u=Rc(e,.55,(v,d,l,i,f)=>c0(n,v,d,l,i,f),(v,d,l,i,f,r,p)=>Bc(h,v,d,l,i,f,r,p));{const[v,d]=vc,l=.16;Hi(a,h,e,v,d,4.45,.85,.78,36,l,.14,.4);const i=un.island.tallPalm;hn(s,c,h,e,i.x,i.z,i.height,18);const f=un.island.euphorbia;pf(n,c,e,f.x,f.z,f.height,l);for(const r of un.island.plants){const[p,w]=r.at;ya(s,c,h,e,p,w,r.scale,l)}for(const[r,p,w]of[[v+1.55,d-1.25,.95],[v-1.35,d+1.85,.85],[v+2,d+.15,.8]])ur(n,h,e,r,p,w,l)}{const v=un.centreRowPalms.items,d=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<I1.length;S++){const[M,k]=I1[S],A=(g=v[S])==null?void 0:g.at,T=Number.isFinite(M)?M:A?A[0]:-80,E=Number.isFinite(k)?k:A?A[1]:-30;hn(s,c,h,e,T,E,d[S%d.length],16)}za(a,h,e,[He(123,-1.35),He(126.2,-1.35),He(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),za(a,h,e,[He(129,-1.35),He(129,-3.1),He(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=ra.junctionLawn,[i,f]=He(l.pollardedTree.s,l.pollardedTree.o);vf(n,e,i,f);{const[S,M]=He(129.6,-6.4),k=Pt(S,M),A=(I,_,L)=>kt(S+I,k+_,M+L);Yo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const T=A(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const I of E){const _=m(e,.95,1.35),L=T.clone().add(kt(Math.cos(I)*_*.55,m(e,.45,.72),Math.sin(I)*_*.55)),R=T.clone().add(kt(Math.cos(I)*_,m(e,.95,1.32),Math.sin(I)*_));Yo(n,[T,L,R],[.095,.062,.028],8,2),Ma(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+e()*.4,C=m(e,-.25,.85),F=Math.cos(C),K=kt(Math.cos(j)*F,Math.sin(C),Math.sin(j)*F),st=R.clone().addScaledVector(K,m(e,.12,.58)),X=m(e,.24,.36);fo(h,st,K,X,X*.58,m(e,-1,1),.03,m(e,.38,.78))}}Ma(a,S,k+3.2,M,.92,.42,.92,10,6);for(let I=0;I<26;I++){const _=I*2.39996+e()*.35,L=m(e,.15,1.45),R=kt(S+Math.cos(_)*L,k+m(e,2.85,3.68),M+Math.sin(_)*L),D=kt(Math.cos(_)*.75,m(e,.1,.85),Math.sin(_)*.75),j=m(e,.24,.38);fo(h,R,D,j,j*.56,m(e,-1.1,1.1),.03,m(e,.4,.8))}const[G,P]=He(129.1,-7.2);Sa(c,h,e,G,P,.52)}const[r,p]=He(l.featheryTree.s,l.featheryTree.o);fn(n,h,e,r,p,4.6,2.1,.34,.74,.18,5);const[w,b]=He(l.birdOfParadise.s,l.birdOfParadise.o);Sa(c,h,e,w,b,.8);const[x,z]=ra.junctionLantern.at,y=Math.max(.14,pr(x,z)+.055-Pt(x,z));Yi(t,o,x,z,ra.junctionLantern.height,y);for(const S of un.westStripTrees.items){const[M,k]=S.at,A=pr(M,k);S.kind==="palm"?hn(s,c,h,e,M,k,9.4*S.scale,16,A):fn(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])oc(a,n,h,e,[bn(S,3.65),bn(M,3.65)],.55,.65,!1,0,.16,.38,pr)}{const v=o(t.plaster),d=o(t.base.timberDark),l=o(t.base.ironBlack),i=-42.75,f=-41.25,r=7.75,[p,w]=vo(0,0),[b,x]=vo(0,-1),z=Math.hypot(b-p,x-w)||1,y=(b-p)/z,S=(x-w)/z,M=(_,L)=>{const R=Math.abs(L-_),D=[],j=Math.max(2,Math.round(R/4));for(let X=0;X<=j;X++)D.push(vo(bt(_,L,X/j),r));za(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const C=_+.4,F=L-.4;if(F<=C)return;const st=Math.max(2,Math.round((F-C)/1.18)+1);for(let X=0;X<st;X++){const it=st>1?X/(st-1):.5,rt=bt(C,F,it),gt=X===0||X===st-1,Gt=gt?.04:m(e,0,.16),[Ot,Rt]=vo(rt,r+Gt),Jt=5.1+.55*Math.sin(rt*.14+.5)+.32*Math.cos(rt*.33)+m(e,-.28,.34),s0=Math.max(4.35,Math.min(6.1,Jt)),f0=gt?.6:m(e,.6,.7);wf(a,h,e,Ot,Rt,s0,f0,y,S)}};M(-98,i-.38),M(f+.38,-11.2);{const _=vo(i,r),L=vo(f,r),R=L[0]-_[0],D=L[1]-_[1],j=Math.hypot(R,D)||1,C=R/j,F=D/j,K=vo((i+f)*.5,r),st=Pt(K[0],K[1]);for(const it of[i-.18,f+.18]){const[rt,gt]=vo(it,r-.1),Gt=Pt(rt,gt);ao(v,rt,gt,C,F,-.18,.18,-.2,.2,Gt-.16,Gt+2.28),ao(v,rt,gt,C,F,-.22,.22,-.24,.24,Gt+2.28,Gt+2.36)}const X=9;for(let it=0;it<X;it++){const rt=bt(-j*.48,j*.48,it/X),gt=bt(-j*.48,j*.48,(it+.86)/X);ao(d,K[0],K[1],C,F,rt,gt,-.028,.028,st+.05,st+2.02)}ao(d,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,st+.35,st+.47),ao(d,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,st+1.56,st+1.68),ao(l,K[0],K[1],C,F,j*.34,j*.46,-.06,.06,st+1.02,st+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[_,L,R,D]of k)mf(n,h,e,_,L,R,D,.34);for(const _ of un.eastRoadTrees.items.slice(0,4)){const[L,R]=_.at;fn(n,h,e,L,R,9.2*_.scale,3.1*_.scale,.22,.52,.24,5)}const[A,T]=[-100.4,-70.6];hn(s,c,h,e,A,T,11.2,18,Pt(A,T)+.195);const[E,G]=vo(2.6,-5.6),[P,I]=vo(8.2,-4.4);hn(s,c,h,e,E,G,11.8,18),hn(s,c,h,e,P,I,10.6,16)}{const v=ds.parterre.corners,[d,l,i,f]=v,r=(d[0]+l[0]+i[0]+f[0])/4,p=(d[1]+l[1]+i[1]+f[1])/4,w=l[0]-d[0],b=l[1]-d[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=f[0]-d[0],M=f[1]-d[1],k=Math.hypot(S,M)||1,A=S/k,T=M/k,E=x*.5,G=k*.5,P=(u0,L0)=>[r+z*u0+A*L0,p+y*u0+T*L0],I=ds.parterre.hedge.inset,_=E-I,L=G-I;oc(a,n,h,e,[P(-_,-L),P(_,-L),P(_,L),P(-_,L)],.55,.65,!0,.04,.14,.36);const[R,D]=ds.parterre.fountain.centre;Hi(a,h,e,R,D,ds.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const u0 of[-1,1])for(const L0 of[-1,1]){const Zt=[P(u0*(_-1.15),L0*(L-1.25)),P(u0*.9,L0*(L-1.25)),P(u0*.9,L0*3.8),P(u0*(_-1.15),L0*1.6)];oc(a,n,h,e,Zt,.32,.44,!0,.04,.14,.38);const[Ft,ct]=P(u0*(_-2),L0*(L-2.3));u.shrub(kt(Ft,Pt(Ft,ct)-.1,ct),u0*2+L0,.52,.55,1.68)}const[j,C]=ds.parterre.nwCorner.topiaryAt,F=Pt(j,C);c0(n,kt(j,F-.14,C),kt(j,F+.55,C),.13,.1,8),c0(a,kt(j,F+.42,C),kt(j,F+1.38,C),.56,.54,12);for(let u0=0;u0<18;u0++){const L0=u0/18*Math.PI*2,Zt=F+.48+u0%3*.32;kc(n,h,e,kt(j,Zt,C),kt(Math.cos(L0),.25,Math.sin(L0)).normalize(),.52,.22,.12,4,.12,.34)}const[K,st]=ds.parterre.nwCorner.yuccaAt;ur(n,h,e,K,st,.72);const X=.18;za(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,X,.12,.38,2),za(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,X,.12,.38,2);for(const u0 of un.southEnd.plants){const[L0,Zt]=u0.at;u0.kind==="norfolk_pine"?gf(n,a,h,e,L0,Zt,13.5):u0.kind==="fan_palm"?ya(s,c,h,e,L0,Zt,u0.scale,X):u0.kind==="bird_of_paradise"?Sa(c,h,e,L0,Zt,u0.scale*1.12,X):hn(s,c,h,e,L0,Zt,9.2*u0.scale,16,Pt(L0,Zt)+X)}Sa(c,h,e,-47.4,32.2,1.18,X),Sa(c,h,e,-48.6,33.3,1.05,X),ya(s,c,h,e,-49.7,33.6,.88,X),ya(s,c,h,e,-55.4,34.6,.86,X),ur(n,h,e,-47,32.5,.78,X);const gt=ds.courtyard;fn(n,h,e,gt.shadeTree.at[0],gt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),hn(s,c,h,e,gt.officePalm.at[0],gt.officePalm.at[1],10.6,16);for(const u0 of gt.southPalms)ya(s,c,h,e,u0.at[0],u0.at[1],u0.scale);const[Gt,Ot]=yo.binYard.front,Rt=Ot[0]-Gt[0],Jt=Ot[1]-Gt[1],s0=Math.hypot(Rt,Jt)||1,f0=Rt/s0,U0=Jt/s0,p0=-.8547,oe=.5191,J0=(u0,L0)=>[Gt[0]+f0*u0+p0*L0,Gt[1]+U0*u0+oe*L0],qt=Pt((Gt[0]+Ot[0])*.5,(Gt[1]+Ot[1])*.5),Vt=qt+2.72;for(const[u0,L0]of[[3.75,.34],[10.4,-.32]]){const[Zt,Ft]=J0(u0,L0),[ct,ft]=J0(u0+.15,L0*.6),[zt,At]=J0(u0+.3,.02),Dt=kt(Zt,Pt(Zt,Ft)-.16,Ft),It=kt(ct,qt+1.35,ft),Et=kt(zt,Vt+.12,At);Yo(n,[Dt,It,Et],[.09,.068,.05],10,2)}{const[L0,Zt]=J0(.25,.04);let Ft=kt(L0,Vt+.12,Zt);for(let ct=1;ct<=12;ct++){const ft=bt(.25,13.85,ct/12),[zt,At]=J0(ft,.05+.08*Math.sin(ft*1.1)),Dt=kt(zt,Vt+.12+.07*Math.cos(ft*1.4),At);c0(n,Ft,Dt,.042,.034,6),Ft=Dt}}const E0=36;for(let u0=0;u0<E0;u0++){const L0=u0/(E0-1),Zt=bt(.28,13.82,L0),[Ft,ct]=J0(Zt,.1+.07*Math.sin(Zt*1.35)),ft=Math.exp(-Math.pow((Zt-4.8)/2.6,2))*.14,zt=.8+.15*Math.sin(Zt*.85+.3)+.1*Math.cos(Zt*1.95-.6)+ft+m(e,-.05,.05),At=Math.max(.62,Math.min(1.12,zt)),Dt=m(e,.44,.62);Ma(a,Ft+p0*.06,Vt+At*.36,ct+oe*.06,.34,At*.42,.34,8,5);for(let Et=0;Et<32;Et++){const Yt=Et*2.39996+e()*.45,Qt=m(e,-.12,.96),S0=Math.cos(Qt),y0=kt(Math.cos(Yt)*S0,Math.sin(Qt),Math.sin(Yt)*S0),k0=m(e,-.34,.34),A0=m(e,-.32,Dt*.82),dt=m(e,.02,At*.92),_t=kt(Ft+f0*k0+p0*A0,Vt+dt,ct+U0*k0+oe*A0),Tt=Et%6===0,Nt=Tt?m(e,.12,.17):m(e,.14,.2);fo(h,_t,y0,Nt,Nt*m(e,.62,.78),m(e,-1.3,1.3),Nt*.13,Tt?m(e,1.06,1.44):m(e,.22,.62))}const It=.44+.08*Math.sin(Zt*1.4+.9)+m(e,-.05,.06);for(let Et=0;Et<16;Et++){const Yt=(Et+m(e,.05,.95))/16,Qt=-Yt*It,S0=bt(.4,.16,Yt)+m(e,-.05,.07),y0=m(e,-.26,.26),k0=kt(Ft+f0*y0+p0*S0,Vt+.14+Qt,ct+U0*y0+oe*S0),A0=kt(p0*m(e,.32,.78)+f0*m(e,-.45,.45),m(e,-.96,-.22),oe*m(e,.32,.78)+U0*m(e,-.45,.45)),dt=Et%6===1,_t=dt?m(e,.11,.16):m(e,.13,.19);fo(h,k0,A0,_t,_t*m(e,.6,.76),m(e,-1.1,1.1),_t*.13,dt?m(e,1.06,1.44):m(e,.22,.6))}for(let Et=0;Et<7;Et++){const Yt=(Et+.5)/7,Qt=kt(Ft-p0*m(e,.18,.36)+f0*m(e,-.22,.22),Vt+.14-Yt*.36,ct-oe*m(e,.18,.36)+U0*m(e,-.22,.22)),S0=kt(-p0*.55+f0*m(e,-.35,.35),m(e,-.75,.15),-oe*.55+U0*m(e,-.35,.35)),y0=Et===0,k0=m(e,.13,.19);fo(h,Qt,S0,k0,k0*.68,m(e,-1,1),k0*.12,y0?m(e,1.08,1.42):m(e,.24,.56))}}const I0=yo.binStoreDetails.front.shrub;oc(a,n,h,e,[J0(I0.from,.48),J0(I0.to,.48)],I0.depth,I0.height,!1,0,.12,.34);const $t=yo.binStoreDetails.front.planter,[T0,H0]=J0($t.t,.375);u.shrub(kt(T0,qt+.42,H0),9.1,$t.plantHeight,.42,1.24)}{const[v,d]=cs.barriers;Ki(t,o,v.pivot,v.restPost,0),v.bollard&&Xi(t,o,v.bollard[0],v.bollard[1],.87),Ki(t,o,d.pivot,d.restPost,68);const[l,i]=Ms.lantern.at;Yi(t,o,l,i,3.55,.05);{const $t=pn.frame.origin,T0=pn.frame.toward,H0=Ge($t,[T0[0]-$t[0],T0[1]-$t[1]]),u0=(L0,Zt)=>pt(H0,L0,1.25);za(a,h,e,[u0(.85),u0(3.55),u0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const $t=Ms.juanGrisMouth.planter,[T0,H0]=$t.at,u0=Pt(T0,H0);u.climber(kt(T0,u0+$t.height-.12,H0),kt(T0-.15,u0+1.05,H0-.1),kt(T0-.42,u0+1.78,H0-.2),1.26);for(let L0=0;L0<26;L0++){const Zt=L0/26,Ft=kt(T0-Zt*.48+m(e,-.18,.18),u0+$t.height+.16+Zt*1.18,H0-Zt*.22+m(e,-.12,.18)),ct=kt(m(e,-.6,.6),m(e,-.35,.75),m(e,.2,.9)),ft=L0%4===0,zt=ft?m(e,.11,.16):m(e,.12,.18);fo(h,Ft,ct,zt,zt*.68,m(e,-1.1,1.1),.02,ft?m(e,1.06,1.44):m(e,.24,.58))}}{fn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const $t=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[T0,H0]=Ms.juanGrisMouth.plaque.face;for(let L0=0;L0+1<$t.length;L0++){const Zt=$t[L0],Ft=$t[L0+1],ct=4;for(let ft=0;ft<ct;ft++){const zt=(ft+.5)/ct,At=bt(Zt[0],Ft[0],zt)-T0*.14,Dt=bt(Zt[1],Ft[1],zt)-H0*.14,It=Pt(At,Dt)+1.96;Ma(a,At,It+.18,Dt,.28,.22,.28,7,4);for(let Et=0;Et<19;Et++){const Yt=Et%4===0,Qt=kt(At+m(e,-.35,.35)+T0*m(e,-.22,.28),It+m(e,-.22,.52),Dt+m(e,-.35,.35)+H0*m(e,-.22,.28)),S0=kt(T0*m(e,-.2,.85)+m(e,-.4,.4),m(e,-.45,.85),H0*m(e,-.2,.85)+m(e,-.4,.4)),y0=Yt?m(e,.12,.17):m(e,.13,.2);fo(h,Qt,S0,y0,y0*.7,m(e,-1.2,1.2),y0*.12,Yt?m(e,1.06,1.44):m(e,.22,.6))}}}const u0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[L0,Zt,Ft]of u0)hn(s,c,h,e,L0,Zt,Ft,16);fn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),fn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,r=.22;for(const $t of Ms.planting){const[T0,H0]=$t.at;$t.kind==="bird_of_paradise"?Sa(c,h,e,T0,H0,$t.scale,f):$t.kind==="cycad"?ya(s,c,h,e,T0,H0,$t.scale*.65,f):$t.kind==="feathery_tree"?fn(n,h,e,T0,H0,5.4*$t.scale,2.3*$t.scale,.32,.68,.17,4,Pt(T0,H0)+f):$t.kind==="bougainvillea"&&u.shrub(kt(T0,Pt(T0,H0)+r-.04,H0),T0,1.2*$t.scale,.85*$t.scale,1.28)}{const $t=i2.surfaces.find(L0=>L0.id==="picasso-entry-planter"),T0=($t==null?void 0:$t.outline)??[],H0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],u0=o(t.base.bark);for(const[L0,Zt,Ft]of H0){const ct=Pt(L0,Zt)+r;Ma(u0,L0,ct+.02,Zt,Ft*.92,.075,Ft*.92,8,4),Ma(a,L0,ct+Ft*.32,Zt,Ft*.72,Ft*.42,Ft*.72,8,5);for(let ft=0;ft<22;ft++){const zt=ft*2.39996+e()*.5,At=Ft*m(e,.1,.95),Dt=ct+m(e,.05,Ft*.88),It=kt(L0+Math.cos(zt)*At,Dt,Zt+Math.sin(zt)*At),Et=kt(Math.cos(zt)*m(e,.35,.95),m(e,.25,.95),Math.sin(zt)*m(e,.35,.95)),Yt=ft%5===0,Qt=Yt?m(e,.09,.14):m(e,.11,.18);fo(h,It,Et,Qt,Qt*.72,m(e,-1.1,1.1),.02,Yt?m(e,1.08,1.44):m(e,.16,.56))}}for(const[L0,Zt]of T0){const Ft=bt(L0,-112,.28),ct=bt(Zt,-64.3,.28);if(Math.hypot(Ft- -111.8,ct- -64.1)<.42)continue;const ft=Pt(Ft,ct)+r;for(let zt=0;zt<8;zt++){const At=zt*2.39996+e()*.4,Dt=kt(Ft+Math.cos(At)*.14,ft+m(e,.04,.18),ct+Math.sin(At)*.14),It=kt(Math.cos(At)*.7,m(e,.3,.9),Math.sin(At)*.7),Et=m(e,.1,.16);fo(h,Dt,It,Et,Et*.7,m(e,-1,1),.018,zt===0?m(e,1.1,1.42):m(e,.18,.54))}}}for(const $t of M2)xf(t,o,$t);const[p,w]=cs.southRow.points,b=Ge(p,[w[0]-p[0],w[1]-p[1]]),[x,z]=pt(b,6.35,2.05);zf(t,o,x,z,-b.cx,-b.cz);const[y,S]=pt(b,-1.55,1.85);Xi(t,o,y,S,.87);const[M,k]=ds.parterre.nwCorner.benchAt;yf(t,o,M,k,-.85,.52);const[A,T]=ds.parterre.nwCorner.signAt;Mf(t,o,A,T,-.52,-.85);const[E,G]=yo.binYard.front,P=G[0]-E[0],I=G[1]-E[1],_=Math.hypot(P,I)||1,L=P/_,R=I/_,D=yo.frame.east,j=Pt((E[0]+G[0])*.5,(E[1]+G[1])*.5)+.02,C=yo.binStoreDetails.containers,[F,K,st]=C.size;for(let $t=0;$t<C.count;$t++){const T0=bt(C.from,C.to,$t/Math.max(1,C.count-1)),H0=E[0]+L*T0+D[0]*C.inward,u0=E[1]+R*T0+D[1]*C.inward;sc(t.yellowBin,t,o,H0,u0,L,R,F,K,st,j)}{const $t=o(t.base.ironBlack),T0=o(t.base.ceramicWhite),H0=yo.binStoreDetails.inside.lantern,u0=-11.5+H0.fromNorthWall,[L0,Zt]=vo(u0,-.14),[Ft,ct]=vo(u0,-.14-H0.out),ft=Math.min(j+H0.y,j+2.35);ao($t,L0,Zt,L,R,-.05,.05,-.02,.02,ft-.34,ft+.08),c0($t,kt(L0,ft,Zt),kt(Ft,ft,ct),.018,.016,6),c0($t,kt(L0,ft-.3,Zt),kt(bt(L0,Ft,.72),ft,bt(Zt,ct,.72)),.013,.012,5),c0($t,kt(Ft,ft,ct),kt(Ft,ft+.08,ct),.04,.1,6),c0(T0,kt(Ft,ft+.08,ct),kt(Ft,ft+.32,ct),.1,.15,6),c0($t,kt(Ft,ft+.32,ct),kt(Ft,ft+.48,ct),.19,.02,6)}const X=[-34.24,9.81],it=[-5.33,43.75],rt=Math.hypot(it[0]-X[0],it[1]-X[1])||1,gt=(it[0]-X[0])/rt,Gt=(it[1]-X[1])/rt,Ot=-Gt,Rt=gt,Jt=($t,T0)=>[X[0]+gt*$t+Ot*T0,X[1]+Gt*$t+Rt*T0];for(const $t of[17.4,19.3]){const[T0,H0]=Jt($t,1.05);bf(t,o,T0,H0,Ot,Rt)}const[s0,f0]=Jt(21.4,1);sc(t.disabledBlue,t,o,s0,f0,gt,Gt,1.32,1.04,1.44);const[U0,p0]=Jt(23.1,1);sc(t.yellowBin,t,o,U0,p0,gt,Gt,1.32,1.04,1.44);const[oe,J0,qt]=w1.containers.size,Vt=Math.atan2(49.6-48.9,-6.6- -8),E0=Math.cos(Vt),I0=Math.sin(Vt);for(const[$t,T0]of w1.containers.centres)sc(t.greyBin,t,o,$t,T0,E0,I0,oe,J0,qt);{const[$t,T0]=Ar,H0=Pt($t,T0),u0=o(t.blueBollard),L0=o(t.base.ironBlack);Pc(L0,$t,H0,T0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Zt=.78,Ft=.136;Pc(u0,$t,H0,T0,[[Ft,.015],[Ft,Zt*.36],[Ft,Zt*.52],[Ft,Zt*.64],[Ft,Zt*.8],[Ft,Zt-.048],[Ft*.94,Zt-.024],[Ft*.72,Zt-.008],[Ft*.36,Zt],[0,Zt+.004]],20,1,Zt);const ct=Mn.eastTerrace.ring,ft=ct[3],zt=ct[4],At=zt[0]-ft[0],Dt=zt[1]-ft[1],It=Math.hypot(At,Dt)||1,Et=At/It,Yt=Dt/It,Qt=-Yt,S0=Et,y0=(Pt(ft[0],ft[1])+Pt(zt[0],zt[1]))*.5,k0=y0+3.6,A0=[.81,.84,.87,.9,.93,.955,.98];for(let Kt=0;Kt<A0.length;Kt++){const v0=A0[Kt],x0=ft[0]+At*v0+Qt*1.45,g0=ft[1]+Dt*v0+S0*1.45,N0=kt(x0,k0+m(e,.05,.28),g0),w0=m(e,.85,1.55),r0=m(e,.25,.82),C0=m(e,-.4,.4),ne=kt(x0+Qt*w0*.52+Et*C0*.5,N0.y-r0*.32,g0+S0*w0*.52+Yt*C0*.5),ae=kt(x0+Qt*w0+Et*C0,Math.max(y0+2.65,N0.y-r0),g0+S0*w0+Yt*C0);Yo(n,[N0,ne,ae],[.016,.01,.005],6,2);for(let we=0;we<18;we++){const D0=.16+.84*(we/17),Ht=D0<.5?N0.clone().lerp(ne,D0*2):ne.clone().lerp(ae,(D0-.5)*2),e0=we%2===0?1:-1,d0=kt(Qt*m(e,.45,.9)+Et*e0*m(e,.25,.72),m(e,-.75,.15),S0*m(e,.45,.9)+Yt*e0*m(e,.25,.72)),le=m(e,.12,.19);fo(h,Ht,d0,le,le*m(e,.24,.34),m(e,-.9,.9),.014,m(e,.34,.68))}}{const Kt=ft[0]+At*.68-Qt*2.8,v0=ft[1]+Dt*.68-S0*2.8;fn(n,h,e,Kt,v0,7.6,2.5,.1,.34,.24,5)}const dt=yr.points,_t=dt[1],Tt=dt[2],Nt=Tt[0]-_t[0],m0=Tt[1]-_t[1],O0=Math.hypot(Nt,m0)||1,ge=Nt/O0,Wt=m0/O0,o0=Wt,n0=-ge,a0=1.95;for(let Kt=0;Kt<12;Kt++){const v0=bt(.42,.94,Kt/11),x0=_t[0]+Nt*v0-o0*.48,g0=_t[1]+m0*v0-n0*.48,w0=Pt(x0,g0)+a0,r0=m(e,.32,.86),C0=kt(x0+o0*.26,w0+r0*.55,g0+n0*.26);c0(n,kt(x0,w0-.5,g0),C0,.022,.01,5);for(let ne=0;ne<14;ne++){const ae=ne*2.39996+e()*.5,we=kt(x0+ge*m(e,-.35,.35)+o0*m(e,-.05,.42),w0+m(e,-.04,r0),g0+Wt*m(e,-.35,.35)+n0*m(e,-.05,.42)),D0=kt(o0*m(e,.2,.85)+ge*Math.cos(ae)*.55,m(e,.15,.95),n0*m(e,.2,.85)+Wt*Math.cos(ae)*.55),Ht=ne===0&&Kt%2===0,e0=m(e,.11,.18);fo(h,we,D0,e0,e0*m(e,.42,.64),m(e,-1,1),.018,Ht?m(e,1.08,1.42):m(e,.18,.58))}}}}}function kf(t,o){const e=new rs;e.name="X3";const n=ff(t),s=new Map;function c(a){let h=s.get(a);return h||(h=new ze,s.set(a,h)),h}lf(n,c,o),af(n,c),Sf(n,c);for(const[a,h]of s){if(h.vertexCount===0)continue;const u=new Te(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function Pf(t,o){const e=Xt(2446),n=o(t.bark),s=o(he({key:"e1-garden",params:{side:Zo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),c=Rc(e,.65,(l,i,f,r,p)=>c0(n,l,i,f,r,p),(l,i,f,r,p,w,b)=>{const x=new ht(-Math.sin(i),0,Math.cos(i)).multiplyScalar(r*.5),z=l.clone().add(new ht(Math.cos(i)*f,p-w,Math.sin(i)*f)),y=l.clone().lerp(z,.48);y.y+=w*.26,s.seed=b,s.quad(Ke(l),Ke(y.clone().add(x)),Ke(z),Ke(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=ra.furtherNorthLawn,g=Me(a.s,a.o,Ne+1.78);c0(n,Me(a.s,a.o,Ne),g,.21,.16,9);for(let l=0;l<7;l++){const i=Me(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Ne+2.25+e()*.44);c0(n,g,i,.11,.064,8),c.shrub(i,l,.42,.21)}c.shrub(Me(h.s,h.o,Ne),h.s,h.height,h.radius,1.2);for(const l of[-1,1])c.climber(Me(104.2+l*.83,-4.35,Ne),Me(104.2+l*.76,-4.38,1.43),Me(104.2+l*1.63,-4.39,1.83),1.25);const v=o(t.ironGreen);c0(v,Me(u.s,u.o,Ne),Me(u.s,u.o,u.height+Ne),.048,.033,10),c0(v,Me(u.s,u.o,u.height+Ne),Me(u.s,u.o,u.height+Ne+.08),.09,.2,8),c0(o(t.ceramicWhite),Me(u.s,u.o,u.height+Ne+.08),Me(u.s,u.o,u.height+Ne+.35),.15,.21,8),c0(v,Me(u.s,u.o,u.height+Ne+.35),Me(u.s,u.o,u.height+Ne+.55),.26,.017,8);const d=o(t.timberGreen);for(const l of ra.candelabraCacti.items){const i=Me(l.s,l.o,.88);c0(n,Me(l.s,l.o,-.36),i,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const r=f*2.4,p=(.12+.32*e())*l.spread,w=l.s+Math.cos(r)*p,b=l.o+Math.sin(r)*p*.68,x=Me(w,b,1.5+e()*.61),z=Me(w,b,l.height-.9*e());c0(d,i,x,.105,.086,6),c0(d,x,z,.091,.045,6);const y=Me(w+.19*Math.cos(r),b+.19*Math.sin(r),x.y+.35);c0(d,x,y,.071,.056,6),c0(d,y,Me(w+.19*Math.cos(r),b+.19*Math.sin(r),z.y-.26),.055,.027,6)}}return c}function Af(t,o){const e=new rs;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new ze),n.get(f)}function c(f,r,p){const[w,b]=He(f,r);return[w,p,b]}function a(f,r,p,w,b,x,z,y=z){Ko(s(f),[c(r,w,z),c(r,b,z),c(p,b,y),c(p,w,y)],0,x)}const h=s(o),u=[[La,0],[La+.5,-.012],[90.8,-.012],[93.1,Ne-.014],[Ba,Ne-.014]];for(let f=1;f<u.length;f++){const[r,p]=u[f-1],[w,b]=u[f];h.quad(c(r,-6,0),c(r,-5,p),c(w,-5,b),c(w,-6,0)),h.quad(c(r,-5,p),c(r,2,p),c(w,2,b),c(w,-5,b)),h.quad(c(r,2,p),c(r,3,0),c(w,3,0),c(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const g=al();a(g,La,r1,-.95,.95,-.4,0),a(g,r1,y1,i1,.95,-.4,0,Ne);for(const[f,r]of[r1,Qn[1],Qn[0]].entries()){const p=[Qn[1],Qn[0],y1][f],w=Ea((r+p)/2,-.4);a(t.stucco,r,p,-.95,i1,-.4,w-.032);const b=f===2?p:p-.085;a(g,r,b,-.95,i1,w-.032,w),b<p&&a(t.junctionStone,b,p,-.95,i1,w-.032,w)}a(g,y1,96.6,-.95,.95,-.4,Ne),a(g,94.6,96.6,-2,-.95,-.4,Ne),a(g,96.6,Ba,-.95,.95,-.4,Ne),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Ne);const v=Hc.gardenWall;a(t.stucco,...ka(v.s),-4.76,-4.54,-.4,Ne+v.heightStart,Ne+v.heightEnd),a(t.stucco,...ka(v.s),-4.23,-4.07,-.4,Ne+.15,Ne+.38),a(t.stucco,La,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ea(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let r=0;r<8;r++)a(t.timber,f-.45+r*.114,f-.344+r*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const r=v.door.s-.575+f*.048,p=w=>Math.sqrt(Math.max(0,w*w-(r+.024-v.door.s)**2));a(t.painted,r,r+.048,-4.55,-4.46,Ne,Ne+1.58+p(.58)),Math.abs(r+.024-v.door.s)<.46&&a(t.timberDark,r,r+.047,-4.47,-4.44,Ne,Ne+1.49+p(.46))}const d=Pf(t,s);for(const f of c2.planters){const[r,p]=f.s;if(r<71||p>Ba)continue;const[w,b]=[...f.o].sort((y,S)=>y-S),x=y=>Math.max(Ea(y,w),Ea(y,b),Ea(y,.5))+f.height,z=[r,r1,...Qn.slice().reverse(),p].filter(y=>y>=r&&y<=p);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=f.height>.3||f.id==="cervantes-alberto-corner-bed";A&&f.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const T=Math.ceil((M-S)/.5);for(let E=0;E<T;E++){const G=(E+.5)/T,P=S+(M-S)*G,I=Me(P,(w+b)/2,x(S)*(1-G)+x(M)*G);d.shrub(I,P,f.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}f.coping==="brick"&&a(t.terracotta,r,p,w-.015,w+.135,x(r),x(r)+.038)}const l=Hc.seatPillar;a(t.stucco,...ka(l.s),-1.8,-.95,-.4,Ne+l.seatHeight),a(t.stucco,...ka(l.s),-1.8,-1.37,Ne+l.seatHeight,Ne+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Ne+l.pillarHeight,Ne+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Ne+.54,Ne+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Ne+.57,Ne+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Ne+1.15,Ne+1.36);const i=Hc.brickSteps;for(let f=0;f<i.risers;f++){const r=-.95-f*.28,p=Ne+i.totalRise*(f+1)/i.risers;a(t.painted,...ka(i.s),r-.28,r,-.4,p-.036);for(let w=0;w<6;w++){const b=i.s[0]+w*.126;a(t.terracotta,b,b+.124,r-.28,r+.015,p-.036,p)}}a(t.terracotta,...ka(i.s),-2.18,-1.79,-.4,Ne+i.totalRise);for(const[f,r]of n){const p=new Te(r.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(kf(t,o)),e}function ka(t){return[t[0],t[1]]}function Ef({x0:t,x1:o,z0:e,z1:n}){const[s,c]=He(71.7,-6),[a,h]=He(123,-6),[u,g]=He(123,3),[v,d]=He(71.7,3),l=Math.min(n,Ho.z1),i=new $s([[t,-n],[t,-e],[-118,-e],[a,-h],[s,-c],[v,-d],[u,-g],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,r])=>new co(f,r)));return new Yl(i).rotateX(-Math.PI/2)}function If(t){const o=new rs;o.name="D2";const e=he({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new ze),n.get(b)}function c(b,x,z=_n(b)){const[y,S]=oa(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...qn(...He(2,-1.03))],[...qn(...He(2,1.03))],[2,6.49],[44,6.49],[...qn(...on(0,-1))],[...qn(...on(0,1))],[...qn(...on(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];s(e).quadUV(c(x,-2.4),c(y,-2.4),c(y,S),c(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),s(t.stucco).quad(c(x,z),c(y,S),c(y,S,0),c(x,z,0))}function h(b,x,z,y,S,M,k){const[A,T]=oa((x+z)/2,(y+S)/2);s(b).obox(A,T,gc.ax,gc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=_n(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Xt(2269),g=new Xr(new Is(1,1),t.foliageCore,352),v=new Xl;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=oa(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));v.position.set(M,z-1.6+u()*3.6,k),v.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),v.rotation.set(.22*u(),S,.33*u()),v.updateMatrix(),g.setMatrixAt(b*22+y,v.matrix)}}g.name="D2-west-screen",g.castShadow=g.receiveShadow=!0,o.add(g);for(const[b,x]of[[-160,-24],[50,180]])s(t.lawn).quad(c(b,-35,-.12),c(x,-35,-.12),c(x,48,-.12),c(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])s(t.lawn).quad(c(b,2),c(x,2),c(x,6.5),c(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=_n(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>_n(y)-.23*ko((35.5-y)/16,0,1);Ko(s(t.lawn),[c(b,6.58,x+.04),c(b+1,6.58,_n(b+1)+.04),c(b+1,9.1,z(b+1)),c(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=qn(b,x),y=6.78,S=_n(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,T,E)=>h(k,z-A,z+A,y-A,y+A,S+T,S+E);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,T,E)=>{const[G,P]=He(A,T*b);return[G,E,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=c(z,6.49,.89),k=c(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);Ko(s(t.lawn),[y,M,A,S],0,0)}else Ko(s(t.lawn),[k,y,S,M],0,0)}const[d,l]=kn,i=s(V2());function f(b,x,z=A2(b,x)){const[y,S]=on(b,x);return[y,z,S]}const r=s(t.painted),p=s(U2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=wc(x),S=wc(z);if(i.quadUV(f(y,x),f(S,z),f(l,z),f(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>f(k,A,.88-.001*k);p.quad(M(Ya,x),M(Ya,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(T,E)=>f(T,E,.93);r.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),r.quad(f(M,x,0),f(k,z,0),A(k,z),A(M,x)),r.quad(A(M+.1,x),A(k+.1,z),f(k+.1,z,0),f(M+.1,x,0)),b===1&&r.quad(f(M,x,0),A(M,x),A(M+.1,x),f(M+.1,x,0)),b===w.length-1&&r.quad(A(k,z),f(k,z,0),f(k+.1,z,0),A(k+.1,z))}}Ko(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Ko(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(d-.1,5.3,.83),f(d-.1,3.6,.83)],0,0),s(t.stucco).quad(f(d,5.3),f(d,5.3,0),f(l,5.3,0),f(l,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(d-.1,3.6,0),f(d-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,x]of n){const z=new Te(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==i,o.add(z)}return o}function Tf(t,o,e,n){const s=t.outline,c=s.length;function a(b,x){return s.map(([z,y],S)=>{const M=s[(S+c-1)%c],k=s[(S+1)%c],[A,T]=yn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,T]})}const h=t.height,u=t.wall,g=h-.052,v=a(.012,0),d=a(.012,h-.04),l=a(0,h-.04),i=a(0,h),f=a(u,h),r=a(u,g);function p(b,x,z){for(let y=0;y<c;y++){const S=(y+1)%c;b.quad(x[y],z[y],z[S],x[S])}}p(o,v,d),p(e,d,l),p(e,l,i),p(e,i,f),p(o,f,r);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of D1.triangulateShape(x.map(([A,,T])=>new co(A,T)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,r,1),w(o,v,-1),g}function qf(t,o,e,n){const{width:s,bottom:c,height:a,projection:h,bars:u,mid:g,frame:v}=t;function d(r,p,w,b,x,z,y){const S=(M,k)=>{const[A,T]=pt(v,g+M,-k);return[A,y,T]};Ko(r,[S(p,x),S(p,b),S(w,b),S(w,x)],y-z)}const l=s/2,i=h,f=c+a;d(n,-l-.07,l+.07,0,i+.035,c-.055,c),d(o,-l,l,0,.038,c,f);for(const r of[-l,0,l])d(o,r-.025,r+.025,.038,.073,c,f);for(let r=c+.045;r<f-.05;r+=.088)for(const p of[-1,1]){const w=p*l/2;d(o,w-l/2+.028,w+l/2-.028,.038,.06,r,r+.078)}for(let r=0;r<u;r++){const p=-l+r*s/(u-1);d(e,p-.012,p+.012,i-.012,i+.012,c,f)}for(const r of[-1,1]){const p=r*l;d(e,p-.012,p+.012,i/2-.012,i/2+.012,c,f);for(const w of[c+.04,c+.48,f-.1])d(e,p-.016,p+.016,.065,i-.012,w,w+.03)}for(const r of[c+.04,c+.48,f-.1])d(e,-l-.025,l+.025,i+.012,i+.04,r,r+.03)}function _f(t,o){const e=new rs;e.name="MP2";const n=new Map;function s(v){return n.has(v)||n.set(v,new ze),n.get(v)}const c=new ze,a=s("bark");function h(v,d,l,i,f,r,p){const w=new ht(Math.cos(d),0,Math.sin(d)),b=new ht(-w.z,0,w.x);c.seed=p;const x=(z,y)=>Ke(v.clone().addScaledVector(w,l*z).addScaledVector(b,i*y).add(new ht(0,f*z-r*z*z-.26*i*Math.abs(y),0)));for(const z of[-1,1])c.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),c.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const v of I3){const d=Tf(v,s("stucco"),s("coping"),s("soilMound")),l=v.planting;for(let i=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,i++){const r=Xt(vn(v.id+"-"+i)),[p,w]=yn(f,l.across),b=new ht(p,d-.009,w);if(l.kind==="mixed"&&i%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*r(),.012+.015*r(),.34+.37*r(),.075+.22*r(),.35+.35*r());else{const x=Rc(r,o,(y,S,M,k,A)=>c0(a,y,S,M,k,A),h),z=l.scale*(v.id==="south-lane-right-far-bed"&&i===0?.42:.68);x.shrub(b,r()*6.28,l.scale*l.heightScale*(.93+.16*r()),z)}}}for(const v of S2)qf(v,s("timberDark"),s("ironBlack"),s("terracotta"));const u=he({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=Zo;function g(v,d,l){const i=new Te(d.build(),l);i.name="MP2-"+v,i.castShadow=i.receiveShadow=!0,e.add(i)}g("leaves",c,u);for(const[v,d]of n)g(v,d,t[v]);return e.userData.dispose=()=>{e.removeFromParent();for(const v of e.children)v instanceof Te&&v.geometry.dispose();u.dispose()},e}const jr=.026,rl=46,Ln=rl*jr/2;function Gf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new W1(e);s.colorSpace=Gc;const c=Za(s,new M0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let g=13.21,v=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){g-=.09;continue}n.fillText(i,(v+.5)*116,149,88),o("ironBlack",g-.04,g+.04,.97,.991,1.976,2.15);for(const[r,p]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Ke(Me(g+(.5-r)*.079,.968,2.063+(p-.5)*.167))),h.push((v+r)*116/1536,p);const f=v*4;u.push(f,f+2,f+1,f+2,f+3,f+1),g-=.085,v++}const d=new Co;d.setAttribute("position",new Xe(a,3)),d.setAttribute("uv",new Xe(h,2)),d.setAttribute("aSeed",new Xe(new Array(a.length/3).fill(0),1)),d.setIndex(u),d.computeVertexNormals(),c.side=Zo;const l=new Te(d,c);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Df(t,o,e,n){const s=e("ironBlack"),c=e("ironGreen");function a(g,v,d,l){const i=l/2;o("lanternPane",g-i*.82,g+i*.82,v-i*.82,v+i*.82,d,d+l*1.32);for(const r of[-1,1])for(const p of[-1,1]){const w=Me(g+r*i*.78,v+p*i*.78,d),b=Me(g+r*i,v+p*i,d+l*1.35);c0(s,w,b,.01),c0(s,b,Me(g,v,d+l*1.87),.018)}o("ironBlack",g-i*.86,g+i*.86,v-i*.86,v+i*.86,d-.014,d+.014),o("ironBlack",g-i*1.15,g+i*1.15,v-i*1.15,v+i*1.15,d+l*1.31,d+l*1.36);const f=(r,p,w)=>Ke(Me(g+(r===0||r===3?-p:p),v+(r<2?-p:p),d+l*w));for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(f(p,i*1.15,1.36),f(r,i*1.15,1.36),f(r,.018,1.86),f(p,.018,1.86))}c0(s,Me(g,v,d+l*1.72),Me(g,v,d+l*2.07),.035,.012)}function h(g,v,d,l,i){const f=g-d/2,r=g+d/2;o("painted",f-.055,r+.055,v-.19,v+.08,l-.19,l),o("terracotta",f-.05,r+.05,v-.205,v+.12,l,l+.032),o("painted",f-.07,r+.07,v-.18,v+.08,i,i+.085),o("painted",f-.105,r+.105,v-.21,v+.04,i+.085,i+.14);const p=Math.round(d/.109);for(let w=0;w<=p;w++){const b=f+w*d/p;o("ironGreen",b-.009,b+.009,v-.169,v-.15,l+.03,i)}for(const w of[l+.08,l+.48,l+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,r+.012,v-.178,v-.153,w,w+.021);for(const b of[f,r])o("ironGreen",b-.011,b+.011,v-.16,v+.06,w,w+.021)}}n.forEach(({s:g,face:v,width:d,sill:l,head:i},f)=>{if(f)for(const p of[-1,1]){const w=g+p*d*.25;o("timberBench",w-d*.245,w+d*.245,v+.077,v+.122,l,i);for(const b of[-1,1]){const x=w+b*(d*.25-.032);o("timberDark",x-.029,x+.029,v+.047,v+.079,l,i)}for(let b=l+.09;b<i-.05;b+=.055)o("timberDark",w-d*.25+.061,w+d*.25-.061,v+.064,v+.08,b,b+.043)}if(!f){o("timberBench",g-.405,g+.405,v+.092,v+.122,l,i),o("timber",g-.322,g+.322,v+.07,v+.092,l+.092,i-.1),o("timberBench",g-.295,g+.295,v+.062,v+.07,l+.123,i-.128);for(const w of[-1,1]){const b=g+w*.37;o("timberDark",b-.036,b+.036,v+.035,v+.1,l,i)}for(let w=0;w<48;w++){const b=g-.48+w*.02;o("painted",b,b+.02,v-.064,v+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",g-.5,g+.5,v-.052,v+.119,l-.044,l+.011);for(const w of[-1,1]){const b=g+w*(d/2+.055);o("painted",b-.055,b+.055,v-.047,v+.02,l-.14,i+.043)}const p=[[g-Ln,i]];for(let w=0;w<rl;w++){const b=w*jr-Ln,x=g+((w+1)*jr-Ln),z=2.59+.122*Math.cos(5.1*b);p.push([g+b,z],[x,z]),o("painted",g+b,x,.804,1.32,z-.006,z+.065),o("coping",g+b,x,.846,.99,z-.043,z-.005)}p.push([g+Ln,i]),Dr(e("stucco"),ea,.985,1.26,p);return}o("stucco",g-d/2,g+d/2,v,v+.047,l,l+.49),o("stucco",g-d/2,g+d/2,v,v+.047,i-.23,i),o("terracotta",g-d/2,g+d/2,v-.02,v+.06,l+.49,l+.515),o("stucco",g-d/2-.035,g+d/2+.035,v-.148,v+.005,0,l-.19),o("painted",g-d/2-.05,g+d/2+.05,v-.175,v-.14,0,.756),h(g,v,d,l,i),o("timberDark",g-.48,g+.48,v-.011,v+.025,4.18,5.54),h(g,v,.96,4.18,5.54);const r=g+.99;o("ironBlack",r-.05,r+.05,v-.045,v+.02,2.42,2.86),c0(s,Me(r,v,2.56),Me(r,v-.45,2.56),.017);for(let p=0;p<22;p++){const w=b=>Me(r,v-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));c0(s,w(p*.237),w((p+1)*.237),.008)}for(const p of[.093,.303]){const w=b=>Me(r,v-p+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)c0(s,w(.3*b),w(.3*(b+1)),.006)}a(r,v-.44,2.565,.225)}),Gf(t,o);for(const[g,v,d]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",g,v,d-.032,d,3.52,3.6),o("stucco",g,v,d-.12,1.93,6.23,6.36),o("coping",g,v,d-.19,d-.12,6.29,6.36);const l=Math.ceil((v-g)/.166);for(let i=0;i<l;i++){const f=g+(i+.5)*(v-g)/l;c0(e("roof"),Me(f,d-.2,6.39),Me(f,1.95,6.54),.083,.071,10)}}c0(e("painted"),Me(19.63,1.046,.59),Me(19.63,1.046,6.28),.044);for(const g of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,g,g+.029),c0(c,Me(19.63,1.046,g),Me(19.63,1.046,g+.029),.05,.05,10);for(let g=0;g<30;g++){const v=-1.93+g*.031,d=2.02+.14*Math.sin(g*Math.PI/30);o("stucco",8.84,9.16,v,v+.031,1.97,d),o("painted",8.8,9.2,v,v+.031,d-.01,d+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),c0(c,Me(9.58,-1.88,1.05),Me(9.58,-1.88,3.58),.057,.034,10),c0(c,Me(9.58,-1.88,1.05),Me(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let g=0;g<=30;g++){const v=-.905+g*.0314;o("steel",10.046,10.152,v,v+.006,.577,.581)}for(let g=0;g<3;g++)for(let v=0;v<2;v++)o("ironBlack",10.11+g*.06,10.14+g*.06,-1.26+.11*v,-1.17+.11*v,.578,.581);function u(g,v,d,l,i,f){const r=(b,x)=>Ke(Me(b,x,Ga(b)+f)),p=[r(v,l),r(v,i),r(d,i),r(d,l)];e(g).quad(p[0],p[1],p[2],p[3]);const w=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const x=p[b],z=p[(b+1)%4];e(g).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let g=0;g<19;g++)u("terracotta",8.535+.018*g,8.539+.018*g,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[g,v,d,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=v-l/2,f=v+l/2,r=g-d/2,p=g+d/2;if(u("ironBlack",r,p,i,f,.003),u(g<15?"coping":"ironGreen",r+.012,p-.012,i+.012,f-.012,.005),g>15){for(let w=i+.025;w<f-.018;w+=.016)u("ironBlack",r+.018,p-.018,w,w+.005,.0065);if(g<29)for(let w=r+.025;w<p-.018;w+=.022)u("ironBlack",w,w+.004,i+.018,f-.018,.0075);for(const w of[-.019,.019])u("ironBlack",g-.01,g+.01,v+w-.015,v+w+.015,.009)}else u("ironBlack",g-.013,g+.013,v-.011,v+.011,.007)}}const Zi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Wf(t,o){const e=new rs;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new ze),n.get(f)}const c=(f,r,p)=>{const[w,b]=f===Wc?ti(r):He(f,r);return[w,p,b]},a=(f,r,p,w,b,x,z)=>{if(f==="coping"){Ko(s(f),[c(r,w,z),c(r,b,z),c(p,b,z),c(p,w,z)],z-x);return}const[y,S]=He((r+p)/2,(w+b)/2);x>0&&s(f).quad(c(r,w,x),c(p,w,x),c(p,b,x),c(r,b,x)),s(f).obox(y,S,ea.ax,ea.az,p-r,b-w,x,z)};function h(f,r,p,w=!0){const b=new Te(r.build(),p);b.name=f,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new ze;for(let f=1;f<Ca.length;f++){const[r,p]=Ca[f-1],[w,b]=Ca[f],x=f===4?1.12:1.03;u.quad(c(r,-x,p),c(r,x,p),c(w,x,b),c(w,-x,b));for(const z of[-1,1]){if(z<0&&r===10.1)continue;const y=x*z,S=[c(r,y,0),c(w,y,0),c(w,y,b),c(r,y,p)];z<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const g=s("stucco");u.quad(c(10.1,-1.5,.57),c(10.1,-1.03,.57),c(11.5,-1.03,.57),c(11.5,-1.5,.57)),g.quad(c(11.5,-1.5,0),c(10.1,-1.5,0),c(10.1,-1.5,.57),c(11.5,-1.5,.57));function v(f,r,p,w){g.quad(c(f,r,0),c(f,p,0),c(f,p,w),c(f,r,w))}v(2,-1.03,1.03,.85),v(11.5,-1.12,-1.5,.57),v(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const r=f<0?-1.08:.99,p=r+.09,w=s("painted"),b=Ga(2)+.023,x=Ga(6.4)+.023;w.quad(c(2,r,b),c(2,p,b),c(6.4,p,x),c(6.4,r,x));for(const[z,y,S]of[[2,6.4,p],[6.4,2,r]])w.quad(c(z,S,0),c(y,S,0),c(y,S,Ga(y)+.023),c(z,S,Ga(z)+.023));w.quad(c(2,r,0),c(2,p,0),c(2,p,b),c(2,r,b)),w.quad(c(6.4,p,0),c(6.4,r,0),c(6.4,r,x),c(6.4,p,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const d=(f,r,p,w)=>({left:He(f,r),right:He(f,p),base:0,top:w});T1(s("painted"),[d(11.5,-.99,-.91,.707),d(24.95,-.99,-.91,.707),d(25.78,-.878,-.758,.8)]),T1(s("soil"),[d(11.5,-1.9,-.94,.69),d(24.95,-1.9,-.94,.69),d(25.78,-1.9,-.82,.69),d(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,r,p,w){const{s:b,face:x,width:z,sill:y,head:S}=Zi[f],M=b-z/2,k=b+z/2,A=f===0?1.26:1.91;f===0?Dr(s("stucco"),ea,x,A,[[r,0],[p,0],[p,w],[b+Ln,w],[b+Ln,S],[k,S],[k,y],[M,y],[M,S],[b-Ln,S],[b-Ln,w],[r,w]]):Dr(s("stucco"),ea,x,A,[[r,0],[p,0],[p,w],[r,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),f&&a("painted",r,p,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Te(new Ro(.48,1.05,Dn.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(Dn.x,Dn.soil/2,Dn.z),i.receiveShadow=!0,e.add(i),Df(e,a,s,Zi),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var r;f instanceof Te&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((r=f.material.map)==null||r.dispose(),f.material.dispose()))})};for(const[f,r]of n)h("W1-"+f,r,t[f]);return e}const Kn=.051;function Lf(t){const o=new rs;o.name="Eva-steps",o.position.set(ks.ox,0,ks.oz),o.rotation.y=Math.atan2(-ks.az,ks.ax);const e=new ze,n=new ze,[s,c]=Ve.across;Ve.risers.forEach((u,g)=>{const v=Ve.risers[g+1]??Ve.end,d=.5*(g+1)/Ve.risers.length,l=d-Kn;e.box(u,0,s,v,l,c),n.box(u,l,s,u+Kn,d,c),n.quad([u+Kn,l,s],[u+Kn,d,s],[v,d,s],[v,l,s]),n.quad([v,l,c],[v,d,c],[u+Kn,d,c],[u+Kn,l,c]),n.quad([v,l,s],[v,d,s],[v,d,c],[v,l,c])});function a(u,g,v){const d=(r,p)=>e.vertex([r,p,u],[0,0,v],r,p),l=d(0,0),i=d(g,0),f=d(g,.5*g/Ve.end);e.tri(l,v>0?i:f,v>0?f:i)}a(-.64,Ve.end,-1),a(s,Ve.risers[0],1);for(const[u,g]of[[-1.05,-.64],[c,1.05]])e.quad([Ve.end,0,u],[Ve.end,0,g],[Ve.end,.5,g],[Ve.end,.5,u]);const h=he({key:"eva-stone",surface:`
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
}`});for(const u of[new Te(e.build(),t.painted),new Te(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Ac=Mr.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),jf="elena-south-lawn-west-wall",Zn=(t,o)=>Ge(t,[o[0]-t[0],o[1]-t[1]]),hc=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function In(t){return(o,e,n,s,c,a,h)=>{const[u,g]=pt(t,(e+n)/2,(s+c)/2);o.obox(u,g,t.ax,t.az,Math.abs(n-e),Math.abs(c-s),a,h)}}function mr(t,o,e,n){for(let s=1;s<o.length;s++){const c=o[s-1],a=o[s];In(Zn(c,a))(t,-.012,hc(c,a)+.012,-e/2,e/2,0,n)}}function vr(t,o,e,n,s=!1,c=!1,a){const h=e/2,u=Math.min(.02,h*.68),g=o.map(([i,f])=>new co(i,f)),v=[],d=(i,f,r=0)=>{const p=[];a!==void 0&&(r=Math.max(r,a-n));const w=(b,x,z,y)=>p.push(t.vertex([i.x-f.y*b,x>0?x+r:0,i.y+f.x*b],[-f.y*z,y,f.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),v.push(p)},l=g.length;g.forEach((i,f)=>{const r=i.clone().sub(g[(f+l-1)%l]).normalize(),p=g[(f+1)%l].clone().sub(i).normalize();if(!s&&(f===0||f===l-1)){if(d(i,f===0?p:r,c&&f===0?je:0),c&&f===0){const y=X0(pe,i.x,i.y)[0],S=p.x*pe.ax+p.y*pe.az;d(i.clone().addScaledVector(p,(Xo-y)/S),p,je)}return}const w=Math.atan2(r.cross(p),r.dot(p));if(Math.abs(w)<.001){d(i,p);return}const b=h+.006,x=i.clone().addScaledVector(r,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new co(-r.y,r.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=c&&f===1?je*X0(pe,M.x,M.y)[0]/Xo:0;d(M,new co(Math.cos(r.angle()+S),Math.sin(r.angle()+S)),k)}}),s&&v.push(v[0]);for(let i=1;i<v.length;i++){const f=v[i-1],r=v[i];for(let p=1;p<f.length;p++)t.tri(f[p-1],f[p],r[p]),t.tri(f[p-1],r[p],r[p-1])}if(!s)for(const i of[v[0].slice().reverse(),v[v.length-1]]){const f=i.map(w=>t.pos.slice(w*3,w*3+3)),r=new ht().subVectors(new ht(...f[1]),new ht(...f[0])).cross(new ht().subVectors(new ht(...f[f.length-1]),new ht(...f[0]))).normalize(),p=f.map(w=>t.vertex(w,[r.x,r.y,r.z],0,w[1]));for(let w=2;w<p.length;w++)t.tri(p[0],p[w-1],p[w])}}function il(t){const o=eo.steps[0],e=.14,[n,s]=X0(t,...pt(pe,0,.85)),c=o.width/2+e/2,a=o.front+e/2;return{width:e,end:n,far:s,near:a,bend:c,shoulder:n-e,start:c+.15}}function Rf(t){const{s:o,o:e}=gn.lamp,n=(c,a)=>pt(Mo,o+c,e+a),s=(c,a,h=16,u=[0,0])=>{const g=a.map(([d,l])=>Array.from({length:h},(i,f)=>{const r=.081+(d-2.802)*.045/.333,p=(f+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(p)+u[0]*r,l*w*Math.sin(p)+u[1]*r);return[b,d,x]})),v=(d,l)=>c.horizontal(g[d].map(([i,,f])=>[i,f]),a[d][0],l);v(0,!1);for(let d=1;d<g.length;d++)for(let l=0;l<h;l++){const i=(l+1)%h;c.quad(g[d-1][l],g[d][l],g[d][i],g[d-1][i])}v(g.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const c of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[c,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Cf(t,o,e,n,s){const c=new ze;for(const qt of Ac)c.horizontal(qt,.098);const a=new Te(c.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new ze;for(const qt of Mr.borders){const Vt=qt.id==="cervantes-elena-lawn-1-curb",E0=Vt?[Ac[0][3],...qt.points]:qt.points;vr(h,E0,.106,.145,!1,Vt)}const u=Mr.regions.find(qt=>qt.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const qt of Fn.planters)vr(h,qt.ring,qt.wall,qt.height,!0);const g=Ge(eo.origin,eo.along),{width:v,far:d,near:l,bend:i,shoulder:f,start:r}=il(g),p=.235,w=(eo.bed.height-p)*Xo/je,b=[pt(pe,5.02,.85),pt(pe,w,.85),pt(g,f,d),pt(g,r,l),pt(g,i,l),pt(g,i,eo.steps[0].back)];vr(h,b,v,p,!1,!0,eo.bed.height);const x=new Te(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(qt,Vt,E0,I0,$t)=>{const T0=In(qt),H0=Vt-E0/2,u0=Vt+E0/2,L0=Math.sign($t);for(let Zt=0;Zt<10;Zt++){const Ft=H0+E0*Zt/10;T0(t.timberDark,Ft,Ft+E0/10-.004,$t,$t+L0*.033,.07,I0)}for(const Zt of[H0-.09,u0])T0(t.painted,Zt,Zt+.09,$t,$t+L0*.085,0,I0+.12);T0(t.painted,H0-.1,u0+.1,$t,$t+L0*.12,I0,I0+.12),T0(t.terra,H0-.04,u0+.04,$t,$t+L0*.2,0,.1),T0(t.ironB,u0-.17,u0-.08,$t+L0*.03,$t+L0*.094,1,1.046)};for(const qt of k1.walls.filter(Vt=>Vt.id.startsWith("elena-south-")))for(let Vt=1;Vt<qt.points.length;Vt++){const E0=qt.points[Vt-1],I0=qt.points[Vt],$t=Zn(E0,I0),T0=hc(E0,I0),H0=qt.thickness/2,u0=In($t),L0=qt.id==="elena-south-mouth-patio-wall"&&Vt===1,Zt=L0?.765:0,Ft=L0?.142:0;if(L0&&u0(t.painted,0,T0,-H0,H0,0,Ft),u0(t.painted,Zt,T0,-H0,H0,Ft,qt.height),u0(t.painted,Zt-.025,T0+.025,-H0-.03,H0+.03,qt.height,qt.height+.065),L0){const ct=H0+.03;t.painted.horizontal([pt($t,Zt-.025,-ct),pt($t,T0+.025,-ct),pt($t,T0+.025,ct),pt($t,Zt-.025,ct)],qt.height,!1)}for(const ct of qt.doors){const[ft]=X0($t,ct.at[0],ct.at[1]);ft>0&&ft<T0&&z($t,ft,ct.width,ct.height,-H0)}for(const ct of gn.climbers.filter(ft=>ft.wall===qt.id&&ft.segment===Vt-1)){const ft=ct.side==="west"?1:-1;s.push({p:pt($t,ct.from,ft*H0),q:pt($t,ct.to,ft*H0),n:[ft*$t.cx,ft*$t.cz],top:ct.height+.24,base:ct.height*.46})}if(qt.id===jf&&Vt===1){const ct=gn.sign;[...ct.plaques].reverse().forEach((ft,zt)=>{const[At,Dt]=pt($t,ct.from+ct.plaqueWidth/2+zt*(ct.plaqueWidth+ct.gap),-H0);n.push({x:At,z:Dt,y:ct.y,nx:-$t.cx,nz:-$t.cz,text:ft,w:ct.plaqueWidth,h:ct.plaqueHeight,darkTiles:!0})})}}for(const qt of gn.facade){const Vt=In(Zn(qt.face[0],qt.face[1]));for(const E0 of qt.boxes)Vt(t.painted,E0.along[0],E0.along[1],-E0.out[1],-E0.out[0],E0.y[0],E0.y[1])}const y=Fn.planters.find(qt=>qt.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),Rf(t);const{wall:S,pergola:M,steps:k}=Os,[A,T]=S.points,E=Zn(A,T);mr(t.painted,S.points,S.thickness,S.height),mr(t.painted,S.points,S.thickness+.05,.14),z(E,S.door.along,S.door.width,S.door.height,S.thickness/2);const[G,P]=M.points,I=Zn(G,P),_=hc(G,P),L=In(I),R=M.depth/2,D=M.width/2;for(const qt of[0,_])L(t.ironG,qt-D/2,qt+D/2,-.05,.05,0,M.height),L(t.ironG,qt-D,qt+D,-.08,.08,0,.18),L(t.painted,qt-D,qt+D,-R,R,M.height-.1,M.height+.04);const j=new $s;j.moveTo(-.1,0),j.quadraticCurveTo(_/2,.36,_+.1,0),j.lineTo(_+.1,.13),j.quadraticCurveTo(_/2,.49,-.1,.13),j.closePath();const C=new Zs(j,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(I.az,I.ax));for(const qt of[-R,0,R-.094]){const Vt=new Te(C,o.painted),[E0,I0]=pt(I,0,qt);Vt.position.set(E0,M.height,I0),Vt.castShadow=Vt.receiveShadow=!0,e.add(Vt)}for(let qt=0;qt<=12;qt++){const Vt=qt/12,E0=M.height+.105+.18*(1-(2*Vt-1)**2);L(t.timberDark,Vt*_-.022,Vt*_+.022,-R-.06,R+.06,E0,E0+.05)}const F=qa.planter,K=Rr;mr(t.painted,[...K,K[0]],F.wall,F.height),t.coir.horizontal(K,F.height-.025);const st=In(R1);st(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((qt,Vt)=>{const E0=k.risers[Vt+1]??k.end,I0=mn*(Vt+1)/k.count;st(t.painted,qt,E0,-.41,.41,0,I0),st(t.terra,qt+.065,E0,-.39,.39,I0,I0+.004)});const X=In(ks),it=rn.gatewayAlong,rt=rn.opening/2,gt=.51+rn.height;for(const qt of[-1,1]){X(t.painted,it-.15,it+.15,qt*rt,qt*(rt+rn.pierWidth),0,gt);for(let Vt=0;Vt<=9;Vt++){const E0=it-.95+Vt*.09;X(t.ironG,E0-.01,E0+.01,qt*.816,qt*.842,.54,gt-.08)}for(const Vt of[.54,.73,1.52,gt-.3,gt-.1])X(t.ironG,it-.97,it-.12,qt*.807,qt*.85,Vt,Vt+.03)}X(t.painted,it-.15,it+.15,-rt-rn.pierWidth,rt+rn.pierWidth,gt,gt+rn.headHeight),X(t.painted,it-.2,it+.2,-rt-.33,rt+.33,gt+rn.headHeight,gt+rn.headHeight+.07);const Gt=qa.gateway,[Ot,Rt]=Gt.points,Jt=Zn(Ot,Rt),s0=In(Jt),f0=Zn(qa.lane.from,qa.lane.to),U0=-X0(f0,...Ot)[1]/(Jt.ax*f0.cx+Jt.az*f0.cz),[p0,oe]=Gt.opening.map(qt=>U0+qt),J0=Gt.pier;s0(t.painted,0,p0,-.125,.125,0,Gt.height),s0(t.painted,oe,hc(Ot,Rt),-.125,.125,0,Gt.height);for(const qt of[p0-J0.width,oe])s0(t.painted,qt,qt+J0.width,-.37/2,J0.depth/2,0,J0.height);s0(t.painted,p0,oe,-.125,.125,Gt.height,J0.height),s0(t.painted,p0-.46,oe+.46,-.23,.23,J0.height,J0.height+.1);for(let qt=0;qt<14;qt++)s0(t.ironB,oe-.042,oe,.11+qt*.106,.126+qt*.106,.05,1.95);for(const qt of[.05,.88,1.92])s0(t.ironB,oe-.046,oe,.11,1.51,qt,qt+.04)}const Rr=[...qa.planter.ring,...Os.cap.ring.slice(1,-1).reverse()],ll=(sn-.12-1.72)/(Z0-.05);function Ff(t){const o=Z0+.3,e=Z0+Oa+.12,n=pa/2+.04;for(const{side:s,bays:c}of Xa){const a=(h,u,g,v,d,l,i)=>{const[f,r]=pt(z0,(u+g)/2,s*(v+d)/2);h.obox(f,r,z0.ax,z0.az,g-u,d-v,l,i),l>0&&h.horizontal(Be(z0,u,g,s*v,s*d),l,!1)};for(const h of c)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,sn-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,sn);if(a(t.stucco,.003,1.02,o-.005,Z0+1.005,sn-.005,5.76),s>0){const h=(d,l,i,f,r)=>{const p=z=>[pt(z0,d-z,i-z),pt(z0,l+z,i-z),pt(z0,l+z,f+z),pt(z0,d-.012-z,f+z),pt(z0,d-.012-z,1.622),pt(z0,d-z,1.622)];let[w,b]=r[0],x=p(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of r.slice(1)){const S=p(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,T]=x[M],[E,G]=x[k],[P,I]=S[k],[_,L]=S[M];t.painted.quad([E,w,G],[A,w,T],[_,z,L],[P,z,I])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,Z0-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,Z0-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=d=>{const l=Math.max(0,d)*Math.PI/56,i=Math.max(0,d-6)/10,f=-.308+.033*i,r=.018-.033*i,p=Z0-.07+.033*i,w=Z0+.076;return[[f,p],[r,p],[r,w],[f-.019,w],[f-.019,1.648],[f,1.648]].map(([b,x])=>{const[z,y]=pt(z0,b,x*Math.cos(l));return[z,d<0?.91:1.72+x*ll*Math.sin(l),y]})};let g=u(-1);const v=(d,l)=>{const[i,f,r,p,w,b]=d;l?(t.painted.quad(i,f,r,b),t.painted.quad(b,r,p,w)):(t.painted.quad(b,r,f,i),t.painted.quad(w,p,r,b))};v(g,!0);for(let d=0;d<=16;d++){const l=u(d);for(let i=0;i<l.length;i++){const f=(i+1)%l.length;t.painted.quad(g[f],g[i],l[i],l[f])}g=l}v(g,!1);continue}a(t.painted,-.32,.035,Z0-.115,o+.018,0,.74),a(t.painted,-.33,.048,Z0-.126,o+.028,.74,.776)}}class Io{constructor(o,e,n=!0){G0(this,"mats",[]);G0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Xr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function nc(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[h,u]of o)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),s.push(0,0,1);const c=[];for(let h=1;h<o.length-1;h++)c.push(0,h,h+1);const a=new Co;return a.setAttribute("position",new Xe(e,3)),a.setAttribute("normal",new Xe(s,3)),a.setAttribute("uv",new Xe(n,2)),a.setIndex(c),a.computeVertexNormals(),a}function gr(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/t+.5,u);const c=[];for(let h=1;h<e.length-1;h++)c.push(0,h,h+1);const a=new Co;return a.setAttribute("position",new Xe(n,3)),a.setAttribute("uv",new Xe(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function Nf(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[c,[a,h,u]]of n.entries())for(let g=0;g<=6;g++){const v=g/3-1,d=h*v+a*.19,l=a*(1-.15*v*v*a+.019*Math.sin(8*v)*a),i=u+a*(.066*v+.085*v*v+.033*Math.cos(9*v)*a);if(t.push(Math.cos(d)*l,i,Math.sin(d)*l),o.push(g/6,a),c&&g){const f=c*7+g;e.push(f-8,f-7,f,f-8,f,f-1)}}const s=new Co;return s.setAttribute("position",new Xe(t,3)),s.setAttribute("uv",new Xe(o,2)),s.setIndex(e),s.computeVertexNormals(),s}function wr(t=3){const o=[],e=[],n=[];for(let c=0;c<t;c++){const a=c/t*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let g=0;g<=6;g++){const v=(g/6-.5)*1.6,d=1-Math.abs(v)*.3,l=a+v*.55;u.push([Math.cos(l)*d,Math.sin(l)*d,.25+Math.abs(v)*.1])}for(const g of u)o.push(g[0],g[2],g[1]),e.push(.5+g[0]*.5,.5+g[1]*.5);for(let g=1;g<u.length-1;g++)n.push(h,h+g,h+g+1)}const s=new Co;return s.setAttribute("position",new Xe(o,3)),s.setAttribute("uv",new Xe(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Bf(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const g=(u/(t-1)-.5)*Math.PI*.892,v=Math.sin(g),d=Math.cos(g),l=o*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(v)),i=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*u))*(.6+Math.abs(g)),r=4;for(let p=0;p<=r;p++){const w=p/r,b=w*l,x=[.002,.011,.025,.026,.002][p],z=v*b,y=.55+d*b,S=f(w)+Math.abs(v)*.05*w;e.push(z-d*x,y+v*x,S,z,y,S+x*.52,z+d*x,y-v*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let p=0;p<r;p++)for(let w=0;w<2;w++){const b=i+p*3+w;s.push(b,b+1,b+4,b,b+4,b+3)}}const h=new Co;return h.setAttribute("position",new Xe(e,3)),h.setAttribute("uv",new Xe(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Vf(t=2.6,o=34){const e=[],n=[],s=[],c=g=>new ht(0,t*(.42*Math.sin(g*Math.PI*.62)-.3*g*g),-g*t),a=g=>c(Math.min(1,g+.01)).sub(c(Math.max(0,g-.01))).normalize();{const v=e.length/3;for(let d=0;d<=14;d++){const l=d/14,i=c(l),f=.035*(1-l*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,l,.55,l)}for(let d=0;d<14;d++){const l=v+d*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new ht(0,1,0);for(let g=0;g<o;g++){const v=.1+g/o*.88,d=c(v),l=a(v);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,v*1.05+.08)*Math.PI)+.14)*(.9+.2*((g*7+(i>0?3:0))%5)/5),r=new ht(i*.78,.3-v*.35,0).addScaledVector(l,.5).normalize(),p=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=d.clone().addScaledVector(r,f*x).addScaledVector(h,-.22*f*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=p+b*2;s.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new Co;return u.setAttribute("position",new Xe(e,3)),u.setAttribute("uv",new Xe(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const zo=new go,Bs=new en,js=new p2,hs=new ht,Bo=new ht;function P0(t,o,e,n,s,c,a,h,u){js.set(s,c,a,"YXZ"),Bs.setFromEuler(js),hs.set(o,e,n),Bo.set(h,h,h),zo.compose(hs,Bs,Bo),t.add(zo,u)}function ie(t,o=0){return o===1?new M0(m(t,.04,.075),m(t,.12,.2),m(t,.03,.055)):o===2?new M0(m(t,.09,.15),m(t,.18,.27),m(t,.045,.08)):new M0(m(t,.05,.11),m(t,.15,.27),m(t,.03,.065))}function ls(t){return new M0(m(t,.55,.78),m(t,.015,.05),m(t,.2,.36))}function $f(t,o,e,n,s=[]){var di;const c=new rs;c.name="foliage";const a=Xt(20261212),h=new Io(nc(),t.leaves),u=new Io(nc(.55),t.leaves),g=new Io(nc(.7),t.leaves),v=new Io(wr(3),t.bracts),d=new Io(wr(5),t.bracts,!1),l=new Io(Bf(),t.fronds),i=new Io(Vf(),t.fronds),f=new Io(gr(.16),t.fronds),r=new Io(gr(.05,.2),t.leaves,!1),p=[],w=[],b=new Io(wr(3),t.bracts,!1),x=new Io(nc(.5),t.bark,!1),z=new Io(gr(.035,.15),t.leaves,!0),y=Xt(4242),S=new ze,M=[],k=[],A=[],T=[],E=[],G=[],P=Math.max(.3,e),I=(q,W,U,B,N,Q,V,Y,H=M)=>{const $=Math.hypot(B-q,N-W,Q-U),nt=new Ro(Y,V,$,7,1,!0);nt.translate(0,$/2,0);const at=new ht(B-q,N-W,Q-U).normalize();nt.applyQuaternion(new en().setFromUnitVectors(new ht(0,1,0),at)),nt.translate(q,W,U),H.push(nt)},_=(q,W)=>.055*Math.sin(18*q.x+13*q.y+22*q.z+W),L=(q,W,U,B,N)=>{const Q=new Is(B,B>.3?2:1),V=Q.getAttribute("position");for(let Y=0;Y<V.count;Y++){const H=new ht().fromBufferAttribute(V,Y),$=1+_(H,q);V.setXYZ(Y,H.x*$,H.y*$*N,H.z*$)}Q.translate(q,W,U),p.push(Q)},R=(q,W,U,B,N,Q,V=h,Y=.09,H,$=a)=>{L(q,W,U,B*.94,.85);const nt=Math.round(N*P);for(let at=0;at<nt;at++){const J=$()*2-1,Z=$()*Math.PI*2,ot=B*(.79+.14*Math.cbrt($())),O=Math.sqrt(1-J*J)*Math.cos(Z),et=Math.sqrt(1-J*J)*Math.sin(Z),tt=q+O*ot,lt=W+J*ot*.85,mt=U+et*ot;if(!(lt<.02))if(H&&$()<H.frac)P0(H.sc,tt,lt,mt,$()*6,$()*6,$()*6,H.size*m($,.7,1.3),H.col());else{const vt=Math.atan2(O,et);P0(V,tt,lt,mt,Math.acos(Math.max(-1,Math.min(1,J)))+m($,-.5,.5),vt+m($,-.6,.6),m($,-.6,.6),Y*m($,.75,1.25),ie($,Q))}}};for(const q of s){const W=q.hall||q.retired?jo([h.mats,h.cols,d.mats,d.cols,p]):void 0;R(q.x,q.y,q.z,q.r,Math.round(q.n*1.6),1,h,.092,q.flower==="red"?{col:()=>new M0(.72,m(a,.01,.05),.03),frac:.14,sc:d,size:.032}:void 0),W==null||W()}const D=Xt(2520),j=q=>{const W=q<0,U=Xt(W?25202519:26902520),B=(J,Z,ot)=>{const[O,et]=pt(z0,8.25+J,q+Z);return new ht(O,Y0+ot,et)},N=(J,Z,ot)=>(I(J.x,J.y,J.z,Z.x,Z.y,Z.z,ot,ot*.58),Z),Q=[],V=W?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[J,Z,ot]of V){const O=B(.31*J,.34*Z,.425),et=N(O,B(.59*J,.59*Z,.52+(ot-.72)*.355),m(U,.014,.024)),tt=N(et,B(J,Z,ot),.011);for(let lt=0;lt<7;lt++){const mt=lt*2.4+U(),vt=m(U,-.11,.12),Mt=et.clone().lerp(tt,m(U,.1,.72)),xt=B(J+.096*Math.cos(mt),Z+.135*Math.sin(mt),Math.max(.709,ot+vt));Q.push([Mt,N(Mt,xt,.0045)])}}const Y=new ht,H=B(0,0,0);let $=Q[0],nt=0,at=0;for(let J=0;J<1450*P;J++){const Z=Q[Math.floor(D()*Q.length)],ot=D(),O=D(),et=m(D,-1.22,1.22),tt=J%9,lt=tt<4;tt===0&&($=Z,nt=.48+.48*ot,at=Math.atan2($[1].x-H.x,$[1].z-H.z)+et);const[mt,vt]=lt?$:Z;Y.lerpVectors(mt,vt,lt?nt+.038*(O-.5):.15+.85*(.83*ot+.17*O));const Mt=lt?at+tt*1.72+.32*et:Math.atan2(Y.x-H.x,Y.z-H.z)+et,xt=ce.smoothstep(Y.y-Y0,W?.89:.84,W?1.32:1.142),wt=lt?m(D,1.17,1.97)-.67*xt+.092*tt:m(D,.58,2.68)-.32*xt,ut=ie(D,1).multiplyScalar(m(D,.34,.69)+xt*.15);lt&&ut.multiplyScalar(.93+.27*xt),ut.r*=1.36+.49*xt,ut.b*=.91;const yt=(.575-Math.hypot(Y.x-H.x,Y.z-H.z))/1.094;P0(h,Y.x,Y.y,Y.z,wt,Mt,m(D,-1.19,1.19),Math.min(lt?m(D,.117,.179):m(D,.155,.193),yt,(Y.y-Y0-.503)/1.094),ut)}};j(-1),j(1);const C=(q,W,U,B,N,Q,V,Y)=>{const H=Y0+(B+U)/2,[$,nt]=pt(z0,q,W),at=Y0+U+.04;I($,Y0+.28,nt,$,at,nt,.029,.019);for(const tt of[-1,1]){const[lt,mt]=pt(z0,q+N*tt*.45,W+Q*tt*.4);I($,at,nt,lt,H,mt,.017,.007)}const J=new Is(1,4),Z=J.getAttribute("position"),ot=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.51);for(let tt=0;tt<Z.count;tt++){const lt=Z.getX(tt),mt=Z.getY(tt),vt=Z.getZ(tt),xt=1+.047*Math.sin(lt*7+mt*6+vt*5+q*W),[wt,ut]=pt(z0,q+ot(lt)*N*xt,W+V*mt+ot(vt)*Q*xt*(.94+.1*mt));Z.setXYZ(tt,wt,H+(ot(mt)*xt+V*vt*2)*(B-U)/2,ut)}J.computeVertexNormals(),p.push(J);const O=new ht,et=new ht;for(let tt=0;tt<Y*P;tt++){const lt=Math.floor(D()*Z.count/3)*3;O.fromBufferAttribute(Z,lt).lerp(et.fromBufferAttribute(Z,lt+1),D()),O.lerp(et.fromBufferAttribute(Z,lt+2),D()**2);const mt=Math.atan2(O.x-$,O.z-nt)+m(D,-.85,.85),vt=Math.PI/2-(O.y-H)*1.8+m(D,-.7,.7),Mt=ce.smoothstep((O.y-H)/(B-U),.11,.46),xt=ie(D,1).multiplyScalar(m(D,.55,1.22)+(O.y-H)*.45);xt.multiply(new M0(.71+1.85*Mt,.77+1.21*Mt,.78+.24*Mt)),P0(h,O.x,O.y,O.z,vt,mt,D()*6.28,m(D,.055,tt%9===0?.19:.12),xt)}};C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const F=Xt(2202),[K,st]=pt(z0,9.66,-.94),X=Y0+1.99,[it,rt]=pt(z0,9.636,-.93);I(it,Y0+.28,rt,K,X,st,.055,.034);const gt=new Kr(1,1,1,9),Gt=gt.getAttribute("position");for(let q=0;q<Gt.count;q++){const W=Math.floor(q/2)/9;Gt.setXYZ(q,Gt.getX(q)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}gt.computeVertexNormals();const Ot=new Io(gt,t.fronds),Rt=Xt(2519);for(let q=0;q<86;q++){const W=q%5===0,U=W?m(Rt,-1.65,-1.16):m(Rt,-.41,.18),B=q*2.4,N=m(Rt,-.42,.42),Q=W?m(Rt,.39,.69):m(Rt,.7,1.14),Y=-(z0.cx*Math.sin(B)+z0.cz*Math.cos(B))*(.45*Math.cos(U)-.8*Math.sin(U)),H=(ro.hw-.97)/Math.max(.01,Y);P0(Ot,K,X,st,U,B,N,Math.min(Q,H),ie(Rt,2).multiplyScalar(m(Rt,.32,1.02)))}for(let q=0;q<290;q++)F();for(const q of[-1,1]){const[W,U]=pt(z0,q<0?11.15:11.55,q*.94),B=Y0+2.44;I(W,Y0+.25,U,W,B,U,.046,.025);for(let N=0;N<8;N++){const Q=N===0,V=m(F,10,12.8),Y=q*m(F,.23,1),H=m(F,3.24,3.61),[$,nt]=Q?pt(z0,q<0?10.48:11.06,q<0?-.17:.09):pt(z0,V,Y),at=Q?q<0?3.5:3.38:H;I(W,B,U,$,at,nt,.021,.006),R($,at,nt,m(F,.24,.43),240,2,h,.12,{col:()=>ls(F),frac:.027,sc:v,size:.054},F)}}const Jt=Xt(2521);for(const q of[-1,1]){const[W,U]=pt(z0,q<0?11.15:11.55,q*.94),[B,N]=pt(z0,q<0?10.35:10.83,q*.17),Q=Y0+2.75;I(W,Y0+2.44,U,B,Q,N,.018,.009);for(let V=0;V<7;V++){const Y=.22+.13*V,H=[W+(B-W)*Y,Q-.31*(1-Y),U+(N-U)*Y],$=q<0?10.5:11,[nt,at]=pt(z0,$+m(Jt,-.32,.32),q*(.64-.79*Y+m(Jt,-.14,.14))),J=m(Jt,2.82,3.13);I(...H,nt,J,at,.008,.002);for(let Z=0;Z<56*P;Z++){const ot=m(Jt,.18,1);P0(h,H[0]+ot*(nt-H[0]),H[1]+ot*(J-H[1]),H[2]+ot*(at-H[2]),m(Jt,.3,2.95),Z*2.4,Jt()*6.28,m(Jt,.068,.145),ie(Jt,2).multiplyScalar(m(Jt,.7,1.65)))}}}for(const q of[-1,1]){const W=qo.a0+(q<0?1.7:1.1),[U,B]=pt(z0,W,q*(qo.path+.14)),N=Y0+.49;I(U,Y0,B,U,N,B,.032,.019);for(let Q=0;Q<5;Q++){const[V,Y]=pt(z0,W+m(F,-.35,.35),q*m(F,.5,1.02)),H=N+m(F,.08,q<0?.86:.49);I(U,N,B,V,H,Y,.014,.005),R(V,H,Y,m(F,.18,.32),118,2,h,.115,void 0,F)}}const s0=Xt(3164),{from:f0,to:U0}=Po.lane,p0=Ge(U0,[U0[0]-f0[0],U0[1]-f0[1]]),oe=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],J0=(q,W,U)=>{const[B,N]=pt(p0,-q,W);I(B,.359,N,B,U,N,.056,.039);const Q=new Zl(.039,7,-Math.PI/2);return M.push(Q.rotateX(-Math.PI/2).translate(B,U,N)),new ht(B,U,N)},qt=[];for(const[q,[W,U,B,N]]of oe.entries()){const Q=J0(W,U,B+m(s0,-.04,.04)),{x:V,y:Y,z:H}=Q,$=q===1||q===3;$&&qt.push(Q);for(let nt=0;nt<19;nt++){const at=.08+.081*nt+m(s0,-.12,.12),J=N*m(s0,.74,1.03)*($?1-.195*Math.sin(at)**2:1),Z=ie(s0,2).multiplyScalar(($?.535:.445)-nt*.011);Z.r*=1.28,Z.b*=1.21,!(!$&&nt>=13)&&P0(l,V,Y,H,-at,2.4*nt+q,.53*Math.sin(3*q+nt),J,Z)}}const Vt=Xt(28002967),E0=(q,W,U,B,N)=>{const Q=Vt()*Math.PI*2;for(let V=0;V<W;V++){const Y=V/(W-1),H=U+B*Y+m(Vt,-.13,.13),$=Q+2.4*V+m(Vt,-.24,.24),nt=m(Vt,-.64,.64),at=N*m(Vt,.78,1),J=ie(Vt,2).multiplyScalar(m(Vt,.218,.381));J.r*=1.17+.43*Y,J.b*=1.22,P0(l,q.x,q.y,q.z,-H,$,nt,at,J)}};for(const q of qt)E0(q,15,1.53,1.12,.471);E0(J0(1.424,1.454,.836),16,.27,1.93,.442),E0(J0(1.476,1.876,.923),16,.15,2.04,.475),E0(J0(1.421,2.329,.769),16,.2,1.77,.397);const I0=2*zc.length*3*32;for(let q=0;q<I0*5;q++)s0();const $t=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Sr($t.fill(I0),1));const T0=vi.trees[0],[H0,u0]=T0.point,L0=jo([h.mats,h.cols,p]);R(H0,1.65,u0,.65,820,1,h,.08),L0(),E.push({x:H0,z:u0,r:.14});const Zt=(q=!1)=>jo([...[h,u,g,v,d,l,i,f,r,b,x,z].flatMap(W=>[W.mats,W.cols]),...q?[]:[E,G],p,w,M,A,T,S.idx]),Ft=Ge(eo.origin,eo.along),ct=o.beds;let ft,zt=!1,At=!1,Dt=!1;for(let q=0;q<ct.length;q++){const W=ct[q];if(W.width<.3)continue;const[U,B]=X0(Mo,W.x,W.z),N=U>.7&&U<2.2&&B<0&&B>-1.55,[Q,V]=X0(z0,W.x,W.z),Y=W.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(V)<2.42,[H,$]=X0(Ft,W.x,W.z),nt=W.lane==="cervantes"&&Math.abs(H-.72)<.1&&Math.abs($+.6)<.1,at=W.lane==="cervantes"&&Math.abs(H+1.08)<.1&&Math.abs($+.6)<.1,J=Math.abs(B+1.643)<.04,Z=W.lane==="cervantes"&&Math.abs(U-1.44)<.04&&(J||Math.abs(B+2.243)<.04),[ot,O]=X0(pe,W.x,W.z),et=W.lane==="cervantes"&&ot>-7.91&&ot<-4.59&&Math.abs(O-1.397)<.01;et&&(zt=!0);const tt=W.lane==="cervantes"&&ot>-7.31&&ot<-3.98&&Math.abs(O+1.403)<.01;tt&&(At=!0);const lt=W.lane==="cervantes"&&ot>-8.51&&ot<-7.85&&Math.abs(O+1.404)<.01;lt&&(Dt=!0);const mt=et||tt||lt?jo([p,h.mats,h.cols,g.mats,g.cols,d.mats,d.cols,f.mats,f.cols,z.mats,z.cols]):Z?jo([p,h.mats,h.cols,d.mats,d.cols]):nt||at?jo([p,w,h.mats,h.cols,d.mats,d.cols]):Y?Zt(!0):W.lane==="cervantes"&&(N||kr(W.x,W.z))?Zt():void 0,Mt=W.lane==="cervantes"&&Math.abs($+.6)<.1&&H>-1.8&&H<-1.4?jo([p,w,h.mats,h.cols,d.mats,d.cols]):void 0,xt=ct[q-1];xt&&xt.lane===W.lane&&Math.hypot(xt.x-W.x,xt.z-W.z)<.9;const wt=Math.floor(W.s/6.5)+(W.nx>0?100:0),ut=Xt(wt*7919+W.lane.length*31)(),yt=W.width,St=W.lane==="elena-north"&&W.nx<0&&W.s>28&&W.s<30,Bt=h.mats.length,Lt=d.mats.length,Ct=f.mats.length,Ut=St?jo([p,h.mats,h.cols,d.mats,d.cols,f.mats,f.cols]):void 0,l0=W.lane==="elena-north"&&W.nx<0&&W.s>33.2&&W.s<37.3?jo([p,h.mats,h.cols]):void 0;let t0=0,j0=0,Q0=0;{const b0=Math.min(.42,yt*.55),V0=[new M0(.85,.8,.72),new M0(.75,.22,.42),new M0(.45,.3,.75),new M0(.9,.55,.08)][Math.floor(Xt(wt*31+7)()*4)];yt>.8&&q%3===1&&R(W.x,.45,W.z,Math.min(.5,yt*.4),180,0,h,.08);const q0=W.lane==="elena-north"&&Math.abs(Q)<.05&&Math.abs(V+1.92)<.025,[h0,_0]=q0?pt(z0,-.12,-2.46):[W.x,W.z];R(h0,.18,_0,b0,150,0,h,.07,{col:()=>V0.clone().multiplyScalar(m(a,.8,1.1)),frac:.16,sc:d,size:.026}),W.lane==="cervantes"&&Math.abs(ot+3.399)<.01&&Math.abs(O+1.402)<.01&&(ft=p[p.length-1])}{const b0=W.lane==="garden"?Y0:0,V0=-W.nz,q0=W.nx;if(q%2===0&&yt>.35){const _0=new _a(1,12,6,0,Math.PI*2,0,Math.PI/2);_0.scale(Math.min(.6,yt*.6),.2+.06*y(),.45),_0.rotateY(Math.atan2(W.nx,W.nz)),_0.translate(W.x,b0+.08,W.z),w.push(_0);const R0=Xt(q*977+wt)();if(R0<.5){const me=Math.min(.62,yt*.5)*m(y,.85,1.15);R(W.x,b0+.14+me*.75,W.z,me,560,0,h,.095,y()<.35?{col:()=>new M0(.9,.86,.8),frac:.06,sc:d,size:.02}:void 0,y),St&&Math.abs(W.s-29.25)<.1&&(Q0=4*Math.round(560*Math.sqrt(P)))}else if(R0<.72){t0=d.mats.length;const me=R0>.56,$0=Math.round(120*P);for(let F0=0;F0<$0;F0++){const B0=y()*Math.PI*2,ue=Math.sqrt(y())*Math.min(.32,yt*.4),se=W.x+Math.cos(B0)*ue,Ee=W.z+Math.sin(B0)*ue,Ie=m(y,.5,.9)*(1-ue*.8),de=new M0(m(y,.12,.2),m(y,.2,.28),m(y,.12,.18));P0(z,se,b0+.1,Ee,m(y,-.35,.35)+(ue>.2?.2:0),y()*6.3,m(y,-.3,.3),Ie,de),me&&y()<.45&&P0(d,se+m(y,-.03,.03),b0+.1+Ie*.95,Ee+m(y,-.03,.03),y()*6,y()*6,y()*6,.022,new M0(m(y,.32,.42),m(y,.2,.26),m(y,.62,.78)))}j0=d.mats.length}else{for(let $0=0;$0<16;$0++){const F0=$0/16*Math.PI*2+y()*.3,B0=$0<5?m(y,.15,.4):m(y,.6,1.15),ue=new M0(m(y,.17,.22),m(y,.26,.32),m(y,.22,.27));P0(f,W.x,b0+.16,W.z,-B0,F0,0,m(y,.75,1),ue)}E.push({x:W.x,z:W.z,r:.3})}}const h0=Math.round(m(y,2,6)*P);for(let _0=0;_0<h0;_0++){const R0=yt/2+.16+Math.pow(y(),2)*.4,me=m(y,-.35,.35),$0=W.x-W.nx*R0+V0*me,F0=W.z-W.nz*R0+q0*me;y()<.7?P0(b,$0,b0+.004,F0,-Math.PI/2+m(y,-.2,.2),y()*6.3,0,m(y,.025,.04),ls(y)):P0(x,$0,b0+.006,F0,-Math.PI/2+m(y,-.25,.25),y()*6.3,0,m(y,.05,.08),new M0(m(y,.45,.6),m(y,.3,.4),m(y,.12,.18)))}}if(ut<.2){const b0=.75+.35*Xt(wt*13)(),V0=new Oo(.62,b0,Math.min(yt,.95)*.9);V0.lookAt(new ht(W.nx,0,W.nz)),V0.translate(W.x,b0/2,W.z),p.push(V0);const q0=340;for(let h0=0;h0<q0*P;h0++){const _0=a(),R0=m(a,-.3,.3),me=Math.min(yt,.95)*.45,$0=_0<.35?m(a,-me,me):(_0<.7?-1:1)*(me-.002),F0=W.x-W.nz*R0+W.nx*$0,B0=W.z+W.nx*R0+W.nz*$0,ue=_0<.35?b0-.002:m(a,.05,b0);P0(u,F0,ue,B0,m(a,-1.5,1.5),a()*6.3,m(a,-1,1),.065*m(a,.8,1.2),ie(a,1))}}else if(ut<.62){if(q%2===0){const b0=Math.min(.55,yt*.55),V0=ut<.52;R(W.x,b0*.95,W.z,b0,160,0,h,.07,V0?{col:()=>new M0(m(a,.3,.4),m(a,.45,.55),m(a,.75,.9)),frac:.22,sc:d,size:.018}:{col:()=>new M0(.75,m(a,.02,.06),.04),frac:.08,sc:d,size:.025})}}else if(ut<.8){if(q%2===0){const b0=Math.round(16*P);for(let V0=0;V0<b0;V0++){const q0=a()*Math.PI*2,h0=m(a,.3,1.1);P0(g,W.x+m(a,-.2,.2),m(a,.05,.3),W.z+m(a,-.2,.2),-h0,q0,0,m(a,.22,.38),ie(a,0))}}}else if(ut<.88&&q%6===0&&yt>.6){for(let b0=0;b0<3;b0++){const V0=b0/3*Math.PI*2+a(),q0=m(a,.38,.5);R(W.x+Math.cos(V0)*.22,q0*.95+m(a,0,.25),W.z+Math.sin(V0)*.22,q0,200,0,h,.075,{col:()=>new M0(.9,.86,.78),frac:.05,sc:d,size:.02})}E.push({x:W.x,z:W.z,r:.35})}else R(W.x,.18,W.z,.3,90,0,h,.07);if(l0){const b0=h.mats.length-Bt;l0();const V0=24552800+Math.round(W.s*100),q0=Xt(V0),h0=Xt(V0+1),_0=(se,Ee,Ie)=>new ht(W.x+W.nz*se+W.nx*(Ee-1.45),Ie,W.z-W.nx*se+W.nz*(Ee-1.45)),R0=(se,Ee,Ie,de)=>(I(se.x,se.y,se.z,Ee.x,Ee.y,Ee.z,Ie,de),Ee),me=R0(_0(m(q0,-.13,.13),1.27,.361),_0(-.01,1.25,m(q0,.43,.483)),.013,.009),$0=[],F0=W.s>35&&W.s<35.5?.62:.376;for(let se=0;se<6;se++){const Ee=F0*((se+q0())/3-1),Ie=m(q0,1.072,1.33),de=R0(me,_0(.59*Ee,Ie,m(q0,.474,.612)),.008,.005);for(let ve=0;ve<3;ve++){const be=m(q0,1.071,1.21)+.116*ve,Le=.719+.074*Math.sin(4*(W.s+Ee))+.038*ve-(se%3===0&&!ve?.147:0),Fe=_0(Ee+m(q0,-.106,.106),be,Le+m(q0,-.08,.074));$0.push([de,R0(de,Fe,.005,.0018)])}}const B0=new ht,ue=se=>{const[Ee,Ie]=$0[se%$0.length];B0.lerpVectors(Ee,Ie,m(h0,.13,1));const de=ie(h0,B0.y>.715?2:1).multiplyScalar(m(h0,.24,.48));return de.r*=1.43,de};for(let se=0;se<b0;se++){const Ee=ue(se);P0(h,B0.x,B0.y,B0.z,m(h0,.48,2.48),se*2.4,m(h0,-.87,.87),m(h0,.093,.159),Ee)}for(let se=Lt;se<d.mats.length;se++)se>=t0&&se<j0||(d.cols[se]=ue(se-Lt),d.mats[se].setPosition(B0))}if(Ut){const b0=h.mats.length-Bt,V0=d.mats.length-Lt,q0=f.mats.length-Ct;Ut();const h0=2461+Math.round(W.s*100),_0=Xt(h0),R0=Xt(h0+3172),me=(de,ve,be)=>new ht(W.x+W.nz*de+W.nx*(ve-1.45),be,W.z-W.nx*de+W.nz*(ve-1.45)),$0=(de,ve,be,Le)=>(I(de.x,de.y,de.z,ve.x,ve.y,ve.z,be,Le),ve),F0=Q0?.614:W.s>29?.53:W.s<28.4?.668:.441,B0=me(0,1.275,0),ue=$0(B0,me(.018,1.275,F0*.46),.023,.015),se=[],Ee=Q0?8:4;for(let de=0;de<Ee;de++){const ve=de*2.4+.5,be=Q0&&de===1,Le=Q0?-.196:W.s<28.4?-.137:0,Fe=$0(ue,me(be?-.455:Le+.202*Math.cos(ve),1.234+.095*Math.sin(ve),be?.355:F0*m(_0,.69,.89)),.011,.006);for(let wo=0;wo<(Q0?5:4);wo++){const Wo=ve+m(_0,-1.08,1.08),_o=be?m(_0,.261,.408):wo===0?m(_0,.26,.345):F0*m(_0,.79,1.04),Qo=be?-.56-wo*.114:Le+m(_0,.284,.429)*Math.cos(Wo),As=1.221+m(_0,.111,.151)*Math.sin(Wo),e1=be&&wo>=3?1.319:As,$1=Q0&&!be&&!wo?me(-.425+.069*de,1.061+.019*Math.sin(Wo),_o-.092):me(Qo,e1,_o);se.push([Fe,$0(Fe,$1,.004,.0015)])}}const Ie=new ht;for(const[de,ve]of[[h,b0],[u,Q0],[d,V0]])for(let be=0;be<ve;be++){const[Le,Fe]=se[be%se.length],wo=de===d;Ie.lerpVectors(Le,Fe,m(R0,wo?.85:.14,1));const _o=(Ie.y>F0*.82&&R0()<.13?new M0(.249,.259,.069):new M0(.072,.096,.039)).multiplyScalar(m(R0,.57,1.55)),Qo=wo?.021:Q0?m(R0,.066,.11):m(R0,.082,.136);P0(de,Ie.x,Ie.y,Ie.z,m(R0,.34,2.22),be*2.4,m(R0,-.93,.93),Qo,_o)}for(let de=0;de<q0;de++){const ve=new M0(.115,.154,.044).multiplyScalar(m(R0,.78,1.43));P0(f,B0.x,.198,B0.z,-m(R0,.27,.94),de*2.4,0,m(R0,.165,.238),ve)}}if(Mt){Mt();const b0=Xt(25392463),V0=Xt(24632539),q0=(ue,se,Ee)=>{const[Ie,de]=pt(Ft,ue,se);return new ht(Ie,Ee,de)},h0=new Oo(2,2,2,12,9,6).toNonIndexed(),_0=h0.getAttribute("position"),R0=new ht,me=new ht;for(let ue=0;ue<_0.count;ue++){R0.fromBufferAttribute(_0,ue),me.copy(R0).clampScalar(-.73,.73),R0.sub(me).setLength(.27).add(me);const{x:se,y:Ee,z:Ie}=R0,ve=.356+(1.125-.071*se+.029*Math.sin(6*se+2*Ie)+.015*Math.sin(13*se-4*Ie)-.356)*(.5+.5*Ee),be=ce.smoothstep(ve,.51,.67),Le=-.872+.153*Ie+be*(.061*Ie-.055+.013*Math.sin(8*se+5*Ee)),Fe=q0(-2.074+.49*se+.008*Math.sin(5*Ee+3*Ie),Le,ve);_0.setXYZ(ue,Fe.x,Fe.y,Fe.z)}h0.computeVertexNormals(),p.push(h0);const $0=new bs,F0=new ht,B0=new ht;for(let ue=0;ue<_0.count;ue+=3){$0.setFromAttributeAndIndices(_0,ue,ue+1,ue+2).getNormal(F0);const Ee=-(F0.x*Ft.cx+F0.z*Ft.cz)<-.65?530:2450,Ie=Math.floor($0.getArea()*Ee*Math.sqrt(P)+b0());for(let de=0;de<Ie;de++){if(B0.lerpVectors($0.a,$0.b,b0()).lerp($0.c,1-Math.sqrt(b0())),B0.y<.54)continue;const ve=ie(b0,1).multiplyScalar(m(b0,.78,1.52)+.43*F0.y);ve.r*=1.45,ve.b*=.78;const be=m(b0,.038,.067)*ce.smoothstep(B0.y,.53,.613);P0(u,B0.x,B0.y,B0.z,m(b0,.25,2.7),b0()*6.28,b0()*6.28,be,ve)}}for(const ue of[-1.76,-1.974,-2.21,-2.406]){const se=q0(ue,-.473,.369),Ee=q0(ue-.03,-.527,.908);I(se.x,se.y,se.z,Ee.x,Ee.y,Ee.z,.014,.008);for(let Ie=0;Ie<5;Ie++){const de=q0(ue+m(V0,-.114,.106),m(V0,-.639,-.412),m(V0,1.102,1.316));I(Ee.x,Ee.y,Ee.z,de.x,de.y,de.z,.006,.002);for(let ve=0;ve<40*P;ve++)B0.lerpVectors(Ee,de,Math.sqrt(V0())),P0(h,B0.x,B0.y,B0.z,m(V0,.18,2.4),ve*2.4,V0()*6.28,m(V0,.045,.083),ie(V0,2).multiplyScalar(m(V0,.73,1.37)));if(Ie%2===0)for(let ve=0;ve<5;ve++)B0.lerpVectors(Ee,de,m(V0,.91,1)),P0(d,B0.x,B0.y,B0.z,V0()*3,ve*2.4,V0()*6.28,m(V0,.016,.026),new M0(.39,.51,.92))}}}if(mt==null||mt(),Z){const b0=Xt(J?22652539:25392265),V0=new Is(1,3),q0=V0.getAttribute("position"),h0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<q0.count;se++){const Ee=h0(q0.getX(se)),Ie=h0(q0.getY(se)),de=h0(q0.getZ(se)),ve=.013*Math.sin(10*de+4*Ee)+.009*Math.cos(9*Ee-3*de),be=(J?.248-.094*de:.435-.047*de)+ve,Le=J?-.122+de*.198:de*.368,Fe=J?-.012:.096,[wo,Wo]=pt(Mo,U+Ee*((J?.327:.389)+ve),B+Le);q0.setXYZ(se,wo,Fe+(.5+.5*Ie)*(be-Fe),Wo)}V0.computeVertexNormals(),p.push(V0);const _0=new bs,R0=new ht,me=new ht,$0=new ht,F0=new ht,B0=new ht,ue=new go;for(let se=0;se<q0.count;se+=3){_0.setFromAttributeAndIndices(q0,se,se+1,se+2).getNormal(R0);const Ee=-R0.x*Mo.ax-R0.z*Mo.az,Ie=Math.floor(2350*Math.sqrt(P)*_0.getArea()*Math.max(.12,Ee,.88*R0.y)+b0());for(let de=0;de<Ie;de++){if(me.lerpVectors(_0.a,_0.b,b0()).lerp(_0.c,1-Math.sqrt(b0())),me.y<(J?.124:.185))continue;$0.set(0,1,0),Math.abs(R0.y)>.94&&$0.set(1,0,0),$0.cross(R0).normalize().applyAxisAngle(R0,b0()*6.28).addScaledVector(R0,m(b0,.31,1.03)).normalize(),F0.crossVectors($0,R0).normalize().applyAxisAngle($0,m(b0,-.68,.68)),ue.makeBasis(F0,$0,B0.crossVectors(F0,$0));const ve=ie(b0,2).multiplyScalar(m(b0,1.05,1.93)+.55*Math.max(0,R0.y));ve.r*=1.38,ve.b*=.71;const[,be]=X0(Mo,me.x,me.z),Le=Math.min(m(b0,.048,.076),.82*(-1.53-be));u.add(ue.scale(B0.set(1.18*Le,Le,Le)).setPosition(me),ve)}}}}if(zt){const q=Xt(24632539),W=new Oo(2,2,2,22,8,6).toNonIndexed(),U=W.getAttribute("position"),B=new ht,N=new ht;for(let $=0;$<U.count;$++){B.fromBufferAttribute(U,$),N.copy(B).clampScalar(-.73,.73),B.sub(N).setLength(.27).add(N);const{x:nt,y:at,z:J}=B,Z=ce.smoothstep(-nt,.53,1),ot=Z*(1.075-.148*at*at-.079*J*J),et=.36+(1.22-.032*nt+.047*Math.sin(6*nt+1.8*J)+.026*Math.sin(14*nt-3*J)-Z*(.188+.039*Math.sin(14*nt+2*J))-.36)*(.5+.5*at),tt=ce.smoothstep(et,.515,.695),lt=1.172+.202*J+tt*(.043*J-.036+.018*Math.sin(9*nt+4*at)),[mt,vt]=pt(pe,-5.55+1.285*nt-ot,lt);U.setXYZ($,mt,et,vt)}W.computeVertexNormals(),p.push(W);const Q=new bs,V=new ht;for(let $=0;$<U.count;$+=3){Q.setFromAttributeAndIndices(U,$,$+1,$+2).getNormal(V);const at=-V.x*pe.cx-V.z*pe.cz<-.6?320:1900,J=Math.floor(at*Q.getArea()*Math.sqrt(P)+q());for(let Z=0;Z<J;Z++){if(B.lerpVectors(Q.a,Q.b,q()).lerp(Q.c,1-Math.sqrt(q())),B.y<.528)continue;const ot=ie(q,2).multiplyScalar(m(q,.63,1.31)+.26*V.y);ot.b*=.76;const O=m(q,.042,.074)*ce.smoothstep(B.y,.52,.61);P0(u,B.x,B.y,B.z,m(q,.24,2.58),q()*6.28,q()*6.28,O,ot)}}const Y=Xt(28002463),H=Xt(24552463);for(const $ of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[nt,at]=pt(pe,$,1.56),[J,Z]=pt(pe,$+.026,1.48),ot=.18*ce.smoothstep(-$,6.6,7.76),O=1.018-ot;I(nt,.364,at,J,O,Z,.016,.009);for(let et=0;et<5;et++){const[tt,lt]=pt(pe,$+m(Y,-.145,.114),m(Y,1.34,1.56)),mt=m(Y,1.23,1.446)-ot;I(J,O,Z,tt,mt,lt,.006,.002);for(let vt=0;vt<Math.round(31*P);vt++){const Mt=Math.sqrt(H());P0(h,J+Mt*(tt-J),O+Mt*(mt-O),Z+Mt*(lt-Z),m(H,.2,2.41),vt*2.4,H()*6,m(H,.041,.079),ie(H,2))}if(et===1||et===4)for(let vt=0;vt<4;vt++){const Mt=$*11+et+vt*2.0944+m(Y,-.22,.22),xt=vt===3?.006:.03,wt=m(Y,.022,.038)+(vt===3?.025:0),ut=xt*Math.cos(Mt),yt=xt*Math.sin(Mt)-.014,St=ut*pe.ax+yt*pe.cx,Bt=ut*pe.az+yt*pe.cz;I(tt,mt,lt,tt+St,mt+wt,lt+Bt,.0016,.001),P0(d,tt+St,mt+wt,lt+Bt,Math.atan2(Math.hypot(St,Bt),wt),Math.atan2(St,Bt),0,m(Y,.014,.019),new M0(.37,.49,.85))}}}}const It=q=>{const W=Xt(q?22652455:25392464),U=new Oo(2,2,2,q?14:30,7,6).toNonIndexed(),B=U.getAttribute("position"),N=new ht,Q=new ht,V=O=>q?.387+.475*Math.exp(-(((O+8.49)/.337)**2))+.29*Math.exp(-(((O+7.86)/.265)**2)):.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<B.count;O++){N.fromBufferAttribute(B,O),Q.copy(N).clampScalar(-.62,.62),N.sub(Q).setLength(.38).add(Q);const{x:et,y:tt,z:lt}=N,mt=q?-8.185+.785*et:-5.635+1.96*et,vt=V(mt)+.041*Math.sin(8*mt+3*lt)+.019*Math.cos(13*mt-7*lt),Mt=-.013+(.5+.5*tt)*(vt+.013),xt=-1.363+.294*lt+.048*Math.sin(4*mt+tt)+.023*Math.sin(10*mt+4*tt)-.04*tt*tt,[wt,ut]=pt(pe,mt,xt);B.setXYZ(O,wt,Mt,ut)}U.computeVertexNormals(),p.push(U);const Y=new bs,H=new ht,$=new ht,nt=new ht,at=new ht,J=new go;for(let O=0;O<B.count;O+=3){Y.setFromAttributeAndIndices(B,O,O+1,O+2).getNormal(H);const et=H.x*pe.cx+H.z*pe.cz,tt=q?Math.abs(H.x*pe.ax+H.z*pe.az):0,lt=1730*Math.max(.125,et,.86*H.y,.84*tt),mt=Math.floor(Y.getArea()*lt*Math.sqrt(P)+W());for(let vt=0;vt<mt;vt++){if(N.lerpVectors(Y.a,Y.b,W()).lerp(Y.c,1-Math.sqrt(W())),N.y<.128)continue;$.set(0,1,0),Math.abs(H.y)>.94&&$.set(1,0,0),$.cross(H).normalize().applyAxisAngle(H,W()*6.28).addScaledVector(H,m(W,.29,1.19)).normalize(),nt.crossVectors($,H).normalize().applyAxisAngle($,m(W,-.68,.68)),J.makeBasis(nt,$,at.crossVectors(nt,$));const Mt=m(W,.056,.092),xt=ie(W,2).multiplyScalar(m(W,.85,1.57)+.43*H.y);xt.b*=.81,u.add(J.scale(at.set(1.18*Mt,Mt,Mt)).setPosition(N),xt)}}if(q)return;const Z=Xt(24642265),ot=Xt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[et,tt]=pt(pe,O,-1.402),[lt,mt]=pt(pe,O+.023,-1.264),vt=.67*V(O);I(et,-.012,tt,lt,vt,mt,.014,.008);for(let Mt=0;Mt<5;Mt++){const xt=O+m(Z,-.17,.16),[wt,ut]=pt(pe,xt,m(Z,-1.325,-1.018)),yt=V(xt)+m(Z,.02,.168);I(lt,vt,mt,wt,yt,ut,.006,.002);for(let St=0;St<Math.round(24*P);St++){const Bt=Math.sqrt(ot());P0(h,lt+Bt*(wt-lt),vt+Bt*(yt-vt),mt+Bt*(ut-mt),m(ot,.18,2.24),St*2.4,ot()*6,m(ot,.046,.085),ie(ot,2).multiplyScalar(m(ot,.91,1.57)))}if(Mt===1||Mt===4)for(let St=0;St<5;St++)P0(d,wt,yt,ut,Z()*6,St*2.4,Z()*6,m(Z,.014,.025),new M0(.75,m(Z,.059,.153),.034))}}};At&&It(!1),Dt&&It(!0);const Et=(q,W=k)=>{const U=new Sn(q.map(([nt,at,J])=>{const[Z,ot]=pt(z0,nt,at);return new ht(Z,J,ot)})),B=U.getLength(),N=q.length*3,Q=10,V=new Nn(U,N,1,Q),Y=V.getAttribute("position"),H=V.getAttribute("normal"),$=new ht;for(let nt=0;nt<=N;nt++){const at=nt/N;U.getPointAt(at,$);const J=U.getUtoTmapping(at,at*B)*(q.length-1),Z=Math.min(q.length-2,Math.floor(J)),ot=ce.lerp(q[Z][3],q[Z+1][3],J-Z);for(let O=0;O<=Q;O++){const et=nt*(Q+1)+O,tt=ot*(1+.075*Math.sin(6*Math.PI*O/Q+3*at));Y.setXYZ(et,$.x+tt*H.getX(et),$.y+tt*H.getY(et),$.z+tt*H.getZ(et))}}return W.push(V),U},Yt=[],Qt=q=>Et(q.map(([W,U,B,N])=>{const[Q,V]=X0(z0,H0+W,u0+U);return[Q,V,B,N]}),Yt);Qt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const S0=[],y0=(q,W,U,B)=>{const N=new Is(1,1),Q=N.getAttribute("position");for(let V=0;V<Q.count;V++){const Y=Q.getX(V),H=Q.getZ(V),$=Q.getY(V),nt=B*(1+.08*Math.sin(5*Y+3*H+12*q)+.06*Math.cos(6*H-4*$));Q.setXYZ(V,H0+q+Y*nt,U+$*nt*1.25,u0+W+H*nt)}S0.push(N),p.push(N)};y0(.013,.014,1.605,.168);const k0=Xt(23422540);for(let q=0;q<7;q++){const W=q*2.4,U=Math.sin(W),B=Math.cos(W);q<3&&Qt([[0,.006,.228,.028],[U*.075,B*.075,.119,.026],[U*.125,B*.125,.067,.009]]);const N=m(k0,1.17,1.39),Q=.321+.029*Math.sin(2*W+.51)-.1*Math.max(0,U*pe.cx+B*pe.cz-.55),V=U*Q+.042,Y=B*Q+.064;Qt([[.014,.01,.94+q*.015,.033],[U*.16,B*.16,1.033+q*.016,.021],[V,Y,N,.008]]),y0(V,Y,N+.086,.143+.012*Math.cos(3*W))}const A0=1.432,dt=new Is(1,5).getAttribute("position");for(let q=0;q<dt.count;q++){const W=dt.getX(q),U=dt.getY(q),B=dt.getZ(q),N=.493+.027*Math.sin(10*W+4*B)+.022*Math.cos(13*B-7*U)-.063*U,Q=Math.max(.459*U,-.28+.067*U);dt.setXYZ(q,H0+.061+W*N,A0+Q,u0+.088+B*N)}const _t=new bs,Tt=new ht,Nt=new ht,m0=Math.min(1,Math.sqrt(.5/P)),O0=new ht,ge=new ht;for(let q=0;q<Math.round(650*P);q++){const W=3*Math.floor(k0()*dt.count/3);O0.fromBufferAttribute(dt,W).lerp(ge.fromBufferAttribute(dt,W+1),k0()),O0.lerp(ge.fromBufferAttribute(dt,W+2),1-Math.sqrt(k0()));const U=Math.atan2(O0.x-H0,O0.z-u0),B=Math.acos(ce.clamp((O0.y-A0)/.48,-1,1)),N=O0.clone().add(new ht(O0.x-H0,O0.y-A0,O0.z-u0).normalize().multiplyScalar(m(k0,.044,.103))),Q=.6*Math.max(0,(N.x-H0)*pe.cx+(N.z-u0)*pe.cz-.21);N.x-=Q*pe.cx,N.z-=Q*pe.cz;let V=1/0;for(const $ of S0){const nt=$.getAttribute("position");for(let at=0;at<nt.count;at+=3){_t.setFromAttributeAndIndices(nt,at,at+1,at+2).closestPointToPoint(N,Tt);const J=Tt.distanceToSquared(N);J<V&&(V=J,Nt.copy(Tt))}}N.sub(Nt).clampLength(0,.196).add(Nt),I(Nt.x,Nt.y,Nt.z,N.x,N.y,N.z,.0035,.0016,Yt);const Y=k0()<.16,H=m(k0,.68,1.25);for(let $=0;$<4;$++){ge.lerpVectors(Nt,N,.37+.21*$);const nt=ie(k0,2).multiplyScalar(H*(.56+$*.105));nt.r*=1.46,nt.b*=1.64,Y&&$>=2?nt.setRGB(.225,.063,.037).multiplyScalar(H):$===3&&k0()<.21&&nt.multiplyScalar(1.64),P0(h,ge.x,ge.y,ge.z,B*.46+m(k0,-.36,.35),U+($%2?1:-1)*m(k0,.45,1.37),m(k0,-.8,.8),m(k0,.068,.106)*m0,nt)}}const Wt=Xt(2538),o0=Xt(2456),n0=Xt(24581),a0=Xt(24582),Kt=(q,W,U)=>{const B=q+m(n0,-.026,.026),N=W?-2.522+m(o0,-.01,.01):(Math.abs(B)<.62?-3.207:-3.155)+m(n0,-.009,.011),[Q,V]=pt(z0,N+.009*B,B),Y=W?m(Wt,.158,.177):m(Wt,.135,.235),H=W?Y*U:.053+.086*U;I(Q,0,V,Q,H,V,.012,.006,k);const $=W?u:h,nt=$.mats.length,at=W?.58:.4,J=W?.89:.84;R(Q,Y,V,W?m(o0,.146,.162):.17,W?91:48,1,$,.048,void 0,Wt);const Z=Math.atan2(z0.az,z0.ax);p[p.length-1].translate(-Q,-Y,-V).rotateY(Z).scale(at,W?U*.87:.34,J).rotateY(-Z).translate(Q,H,V);const ot=[];for(const et of[-1,1]){const tt=new ht(Q,H*m(n0,.54,.81),V),lt=Math.min(m(n0,.131,.178),2.48-et*B),mt=(xt,wt,ut)=>new ht(Q+xt*z0.ax+et*wt*z0.cx,ut,V+xt*z0.az+et*wt*z0.cz),vt=mt(W?.058+et*.015:et*.023,lt*.53,H*m(n0,1.02,1.35)),Mt=mt(W?.046:et*.017,lt,H*m(n0,1.14,1.52));for(const xt of[new mi(tt,vt),new mi(vt,Mt)]){const{start:wt,end:ut}=xt;I(wt.x,wt.y,wt.z,ut.x,ut.y,ut.z,wt===tt?.005:.003,wt===tt?.003:.0013,k),ot.push(xt)}}const O=new ht;for(let et=nt;et<$.mats.length;et++){const tt=$.mats[et],lt=et-nt;lt%9===8?O.set(Q,H*m(a0,.76,1),V):ot[lt%4].at(m(a0,.08,1),O),tt.setPosition(O);const mt=Math.min(W?1.03:1.2,O.y/.066);tt.scale(O.setScalar(mt));const vt=ce.smoothstep(tt.elements[13],H*.65,H*1.28);$.cols[et].multiplyScalar(.57+.82*vt),$.cols[et].r*=1.21+.55*vt}};for(let q=0;q<22;q++){const W=2.39-q*.226+m(o0,-.016,.016),U=ce.smoothstep(Math.abs(W),.54,1.64);Kt(W,!0,m(o0,.15,.34)+.42*U),Kt(W,!1,m(o0,.28,.62))}const v0=Xt(22032),x0=Xt(25381),g0=new ht;for(const[q,W,U]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[B,N]=pt(z0,m(v0,-2.955,-2.84),.36+(W-.36)*.36),[Q,V]=pt(z0,q,W);I(B,0,N,Q,U,V,.014,.003,k);for(let Y=0;Y<6;Y++){const H=.38+Y*.101,$=new ht(B+(Q-B)*H,U*H,N+(V-N)*H),nt=m(v0,-.115,.095),at=(Y%2?-1:1)*m(v0,.085,.19),J=$.clone().add(new ht(nt*z0.ax+at*z0.cx,m(v0,.075,.185),nt*z0.az+at*z0.cz));I($.x,$.y,$.z,J.x,J.y,J.z,.004,.0015,k);for(let Z=0;Z<Math.round(52*P);Z++){g0.lerpVectors($,J,m(x0,.17,1));const ot=ie(x0,2).multiplyScalar(m(x0,.53,1.14));ot.b*=1.29,P0(h,g0.x,g0.y,g0.z,m(x0,.35,2.18),Z*2.4+Y,m(x0,-.65,.65),m(x0,.046,.093),ot)}}}{((B,N,Q,V,Y)=>{for(let H=0;H<Y*P;H++){const $=y()*N,at=(y()<.5?-1:1)*(Q-.03-Math.pow(y(),3)*.4),J=B.ox+B.ax*$+B.cx*at,Z=B.oz+B.az*$+B.cz*at;y()<.62?P0(b,J,V+.006,Z,-Math.PI/2+m(y,-.45,.45),y()*6.3,m(y,-.3,.3),m(y,.04,.065),ls(y).multiplyScalar(m(y,.85,1.25))):P0(x,J,V+.012,Z,-Math.PI/2+m(y,-.6,.6),y()*6.3,m(y,-.6,.6),m(y,.07,.11),new M0(m(y,.42,.58),m(y,.28,.38),m(y,.1,.16)))}})(xo,es,Je,je,64);const W=Xt(60613);((B,N,Q,V,Y,H)=>{for(let $=0;$<H;$++){const nt=m(W,N,Q),J=($%2===0?-1:1)*(V-m(W,.28,.8)),Z=Math.round(m(W,7,15));for(let ot=0;ot<Z;ot++){const O=Math.pow(W(),.7)*m(W,.16,.32),et=W()*Math.PI*2,tt=nt+Math.cos(et)*O*1.6,lt=Math.max(-V+.22,Math.min(V-.22,J+Math.sin(et)*O)),mt=B.ox+B.ax*tt+B.cx*lt,vt=B.oz+B.az*tt+B.cz*lt;if(W()<.72)P0(b,mt,Y+.006+ot*4e-4,vt,-Math.PI/2+m(W,-.3,.3),W()*6.3,m(W,-.25,.25),m(W,.075,.11),ls(W).multiplyScalar(m(W,1,1.3)));else{const xt=W()<.5?new M0(m(W,.5,.62),m(W,.33,.42),m(W,.1,.15)):new M0(m(W,.32,.42),m(W,.2,.26),m(W,.08,.12));P0(x,mt,Y+.02,vt,-Math.PI/2+m(W,-.7,.7),W()*6.3,m(W,-.9,.9),m(W,.11,.16),xt)}}}})(xo,1,es-.3,Je,je,3)}const N0=[],w0=()=>{if(!N0.length)return;const q=Xt(31702974),W=new ht,U=Math.atan2(-W0.ax,-W0.az);for(let B=0;B<Math.round(1888*P);B++){const[N,Q]=N0[B%N0.length];W.lerpVectors(N,Q,m(q,.06,1));const[V,Y]=X0(W0,W.x,W.z),H=Math.min(.79+V,-.18-V,-Y-.97),$=Math.min(m(q,.122,.202),.83*H),nt=(q()<.21?new M0(.117,.17,.072):new M0(.057,.094,.053)).multiplyScalar(m(q,.72,1.56)),at=U+m(q,-1.3,1.3);js.set(m(q,.92,2.97),at,m(q,-1.06,1.06),"YXZ"),Bo.set($*m(q,1.46,1.87),$,$),h.add(zo.compose(W,Bs.setFromEuler(js),Bo),nt)}},r0=(q,W,U)=>{const B=q<0,N=Xt(B?2363:2974),Q=Xt(B?29742363:23632974),V=(nt,at,J)=>{const[Z,ot]=pt(W0,nt,q*at);return new ht(Z,J,ot)},Y=[],H=(nt,at,J,Z=0)=>{I(nt.x,nt.y,nt.z,at.x,at.y,at.z,J,J*.72);for(let ot=0;ot<Z;ot++){const O=nt.clone().lerp(at,(ot+m(N,.27,.99))/Z),[et,tt]=X0(W0,O.x,O.z),lt=et>.301,mt=tt*q<1.048,vt=tt*q+m(N,mt?-.185:-.121,.132),Mt=!B&&O.y<2.64&&!mt?Math.max(1.159,vt):vt,xt=et+m(N,-.087,.104),wt=lt?O.y-m(N,.05,.151):mt?Math.max(Po.gateway.top+.155-.145*(Mt/.98)**2,O.y+m(N,.036,.104)+.065*Math.sin(8*tt)**4):O.y+m(N,-.108,.143),ut=V(lt?m(N,.32,.383):!B&&Mt>1.19?Math.min(xt,-.03):xt,Mt,wt);I(O.x,O.y,O.z,ut.x,ut.y,ut.z,.0034,.0014),Y.push([O,ut,N()<.4&&ut.y>2.25])}return at};if(B){const nt=H(V(-.198,1.74,0),V(-.202,1.81,.52),.043),at=H(nt,V(-.216,1.762,.937),.031),J=H(at,V(-.213,1.32,1.32),.021),Z=H(J,V(-.223,1.22,1.87),.013),ot=H(Z,V(-.152,1.31,2.285),.011),O=H(at,V(-.224,1.914,1.56),.022),et=H(O,V(-.205,1.745,2.285),.013),tt=Xt(31702363),lt=(yt,St,Bt)=>{const Lt=H(yt,V(m(tt,-.509,-.431),St,Bt),.011);for(let Ct=0;Ct<8;Ct++){const Ut=Ct*2.4+tt(),l0=V(m(tt,-.611,-.376),Math.max(1.089,St+m(tt,.184,.342)*Math.cos(Ut)),Bt+m(tt,.174,.331)*Math.sin(Ut)),t0=yt.clone().lerp(Lt,m(tt,.71,1));N0.push([t0,H(t0,l0,.005)])}};lt(J,1.41,1.597),lt(Z,1.306,1.911),lt(ot,1.772,2.134),lt(et,2.254,2.112),lt(O,1.858,1.711),lt(O,2.276,1.473),lt(O,2.649,1.884),lt(at,2.115,1.034);const mt=H(nt,V(-.291,2.11,.753),.023),vt=H(mt,V(-.32,2.387,1.052),.015),Mt=H(vt,V(-.244,2.566,1.665),.011);lt(vt,2.37,1.085),lt(Mt,2.535,1.637),lt(et,2.034,1.927),lt(J,1.706,1.551),H(et,V(.05,1.376,2.37),.009,8),H(et,V(.13,2.153,2.28),.008,7);const xt=H(ot,V(.064,1.128,2.62),.01,6),wt=H(xt,V(.241,1.462,2.435),.008,6);H(wt,V(.277,1.124,2.205),.006,7),H(xt,V(-.021,1.345,2.712),.007,5);let ut=xt;for(const yt of[.932,.745,.556,.367,.178,-.011,-.2]){const St=Po.gateway.top+.08-.145*(yt/.98)**2;ut=H(ut,V(.187+.012*Math.sin(yt*6),yt,St+.009),.009,3),yt===.745&&H(ut,V(.383,.619,2.629),.004,3)}}else{const nt=H(V(-.191,1.43,0),V(-.192,1.356,.72),.023),at=H(nt,V(-.193,1.536,1.53),.018),J=H(at,V(-.22,1.295,2.231),.013),Z=H(J,V(.005,1.16,2.555),.011,8);H(Z,V(.091,1.167,2.353),.008,5),H(Z,V(.015,1.576,2.68),.009,6);const ot=H(Z,V(.176,.924,2.516),.007,2),O=H(ot,V(.197,.705,2.567),.006,3);H(O,V(.337,.34,2.65),.005,2),H(J,V(-.122,1.77,2.448),.008,6),H(J,V(.025,1.181,2.289),.007,6)}const $=new ht;for(let nt=0;nt<W;nt++){const[at,J]=Y[nt%Y.length];$.lerpVectors(at,J,m(Q,.195,1));const Z=ie(Q,nt%5?1:2).multiplyScalar(m(Q,.62,1.28)),[ot,O]=X0(W0,$.x,$.z),et=Math.abs(O)<1.106&&ot<.329,tt=et?m(Q,.66,1.257):m(Q,.45,2.67);P0(h,$.x,$.y,$.z,tt,nt*2.4,m(Q,-.39,.39),m(Q,.059,et?.105:.128),Z)}for(let nt=0;nt<U;nt++){const[at,J,Z]=Y[nt%Y.length],ot=Z&&Q()<(B?.67:.48);$.lerpVectors(at,J,m(Q,ot?.78:.68,1));const O=ot?new M0(m(Q,.26,.55),m(Q,.012,.04),m(Q,.17,.38)):ie(Q,1).multiplyScalar(m(Q,.44,1));P0(v,$.x,$.y,$.z,Q()*6,Q()*6,Q()*6,m(Q,.021,ot?.043:.05),O)}},C0=[],ne=[];for(const q of o.climbers){const W=q.q[0]-q.p[0],U=q.q[1]-q.p[1],B=Math.hypot(W,U);if(B<1)continue;const N=W/B,Q=U/B,[V,Y]=Ps(...q.p),H=V>29&&V<29.6&&Y<-1.7&&Y>-2.1,$=q.p[0]===-184.28&&q.p[1]===9.32&&q.q[0]===-187.71&&q.q[1]===11.38;if(q.shadeHost){const St=$o.climbers.find(q0=>q0.id==="np-bougainvillea-3"),[Bt,Lt]=St.at,Ct=(q0,h0,_0)=>new ht(Bt+N*q0+q.n[0]*_0,h0,Lt+Q*q0+q.n[1]*_0),Ut=(q0,h0,_0)=>I(q0.x,q0.y,q0.z,h0.x,h0.y,h0.z,_0,.8*_0),l0=Xt(42205),t0=Xt(42204);let j0=Ct(0,Ja-.05,.08);const Q0=Ct(-.04,1.04,.41);Ut(j0,Q0,.039),j0=Q0;const b0=St.from,V0=19;for(let q0=0;q0<=V0;q0++){const h0=q0/V0,_0=b0+h0*(St.height-b0-.19),R0=Ct(.102*Math.sin(9*h0),_0,.425+.028*Math.sin(19*h0));Ut(j0,R0,.037-.027*h0),j0=R0;for(const me of[-1,1]){const $0=ce.smoothstep(_0,3.69,4.15),F0=me<0?.52:.58,B0=ce.lerp(F0,St.spread*.5-.11,$0),ue=m(l0,-.12,.18),se=Ct(me*m(l0,.04,B0*.57),_0+ue,.49);Ut(R0,se,.012);const Ee=_0>3.7?.63:.23;for(let Ie=0;Ie<7;Ie++){const de=Math.min(.14+$0*.15,St.height-_0-.03),ve=Ct(me*m(l0,.02,B0),_0+m(l0,-.21,de),m(l0,.49,.8));Ut(se,ve,.005);const be=l0()<Ee;for(let Le=0;Le<Math.ceil(14*P);Le++){const Fe=Le%4===0?R0.clone().lerp(se,t0()):se.clone().lerp(ve,t0());P0(h,Fe.x,Fe.y,Fe.z,t0()*6,Le*2.4,t0()*6,m(t0,.082,.152),ie(t0,1)),be&&Le%2===0&&(Fe.lerp(ve,m(t0,.72,.97)),P0(v,Fe.x,Fe.y,Fe.z,t0()*6,Le*2.4,t0()*6,m(t0,.041,.069),ls(t0)))}}}}}const nt=q.p[0]===-165.46&&q.p[1]===31.77||q.p[0]===-169.17&&q.p[1]===34.08||q.p[0]===-173.11&&q.p[1]===35.51,at=q.shadeHost||$||nt||V>8&&V<26.1&&Math.abs(Y)<2.3||H?Zt():void 0,[J,Z]=X0(z0,...q.p),ot=Math.hypot(J+3.384,Z-2.459)<.05&&Math.abs(B-17.1)<.05&&Math.abs(q.top-1.95)<.01,[O,et]=X0(Mo,...q.p),tt=Math.abs(O-1.205)<.02&&Math.abs(et+1.261)<.02,[lt,mt]=X0(pe,...q.p),vt=Math.abs(lt+8.048)<.01&&Math.abs(mt+1.904)<.01&&Math.abs(B-6)<.01,[Mt,xt]=X0(p0,...q.p),wt=Math.abs(Mt+15.2)<.06&&Math.abs(B-4.664)<.02,ut=(wt||Math.abs(Mt+10.57)<.05&&Math.abs(B-4.5)<.01)&&xt>1.8&&xt<2.3&&q.base===void 0,yt=Math.max(1,Math.floor(B/3.2));for(let St=0;St<yt;St++){const Bt=a()>.8&&q.base===void 0;if(Bt&&!vt&&!ut)continue;const Ct=Bt?ut?wt?2.649977:2.82019:3.48:(St+.5)*(B/yt)+(q.base===void 0?m(a,-.6,.6):0),Ut=Bt?0:q.base===void 0?m(a,1.4,2.6):B,l0=q.p[0]+N*(q.stemAt??Ct)+q.n[0]*.12,t0=q.p[1]+Q*(q.stemAt??Ct)+q.n[1]*.12;if(n(l0,t0,.05))continue;const j0=ot&&St===0?Zt():void 0,Q0=q.top===2.42&&q.base===1.65&&Math.abs(X0(W0,...q.p)[0]-.16)<.001,b0=h.mats.length,V0=v.mats.length,q0=Q0?jo([M,h.mats,h.cols,v.mats,v.cols]):void 0,h0=ut?jo([M,h.mats,h.cols,v.mats,v.cols]):void 0,_0=0;I(l0-q.n[0]*.06,_0,t0-q.n[1]*.06,l0-q.n[0]*.04,q.top*.7,t0-q.n[1]*.04,.045,.028);const R0=vt?jo([M,h.mats,h.cols,v.mats,v.cols]):void 0;for(let $0=0;!Bt&&$0<2;$0++){const F0=m(a,-.5,.5);a(),I(l0-q.n[0]*.04,q.top*.45,t0-q.n[1]*.04,l0+N*F0-q.n[0]*.03,q.top-m(a,.3,.6),t0+Q*F0-q.n[1]*.03,.018,.01)}const me=Math.round(Ut*62*P);for(let $0=0;$0<me;$0++){const F0=m(a,-.5,.5)*Ut,B0=Math.pow(a(),.7),ue=q.top+.2-B0*(q.base===void 0?Math.min(2.4,q.top*.85):q.top-q.base)*(.55+.45*Math.cos(F0*1.4));if(ue<.25)continue;const se=.08+m(a,0,.3)*(1-B0*.6)+(ue>q.top-.25?m(a,-.35,.05):0),Ee=m(a,.14,.26),Ie=a(),de=Math.round(m(a,14,26)),ve=ls(a);Ie<.25&&ve.setRGB(m(a,.42,.55),m(a,.01,.03),m(a,.08,.14));for(let be=0;be<de+14;be++){const Le=m(a,-1,1)*Ee,Fe=m(a,-1,.6)*Ee,wo=m(a,-.4,1)*Ee,Wo=q.p[0]+N*(Ct+F0+Le)+q.n[0]*(se+wo),_o=ue+Fe,Qo=q.p[1]+Q*(Ct+F0+Le)+q.n[1]*(se+wo);if(_o<.15||n(Wo,Qo,-.05)&&_o<2)continue;const As=tt&&X0(Mo,Wo,Qo)[0]<1.99?jo([h.mats,h.cols,v.mats,v.cols]):void 0;if(be<de){const e1=ve.clone().multiplyScalar(m(a,.8,1.15));P0(v,Wo,_o,Qo,a()*6,a()*6,a()*6,m(a,.045,.07),e1)}else P0(h,Wo,_o,Qo,a()*6,a()*6,a()*6,m(a,.08,.12),ie(a,1));As==null||As()}}if(h0){const $0=Bt?wt?910:1036:h.mats.length-b0,F0=Bt?wt?1329:1464:v.mats.length-V0;h0();const B0=Xt(wt?24612455:24552800),ue=(be,Le,Fe)=>new ht(q.p[0]+N*be+q.n[0]*Fe,Le,q.p[1]+Q*be+q.n[1]*Fe),se=(be,Le,Fe)=>I(be.x,be.y,be.z,Le.x,Le.y,Le.z,Fe,.56*Fe),Ee=ue(Ct,-.01,.103),Ie=ue(Ct,.91,.142);se(Ee,Ie,.033);const de=[];for(const[be,Le]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const Fe=Le+(wt?.93+.42*be:0),wo=ue(Ct+be*.38,Fe*.79,.175);se(Ie,wo,.014);const Wo=ue(Ct+be,Fe,m(B0,.19,.27));se(wo,Wo,.009);for(let _o=0;_o<12;_o++){const Qo=wo.clone().lerp(Wo,.08+_o/12),As=Qo.clone().addScaledVector(new ht(N,0,Q),m(B0,-.18,.18)).addScaledVector(new ht(q.n[0],0,q.n[1]),m(B0,.015,.16));As.y+=m(B0,-.205,.12),se(Qo,As,.0035),de.push([Qo,As])}}const ve=()=>{const be=new ht;for(let Le=0;Le<$0+F0;Le++){const Fe=Le>=$0,[wo,Wo]=de[Le%de.length];be.lerpVectors(wo,Wo,m(B0,Fe?.71:.06,1));const _o=Fe?ls(B0).multiplyScalar(m(B0,.36,.83)):ie(B0,1).multiplyScalar(m(B0,.66,1.04));Fe&&(_o.g*=.6),P0(Fe?v:h,be.x,be.y,be.z,B0()*6.28,B0()*6.28,B0()*6.28,Fe?m(B0,.022,.044):m(B0,.082,.124),_o)}};Bt?C0.push(ve):ve()}if(q0){const $0=h.mats.length-b0,F0=v.mats.length-V0;q0(),r0(Math.sign(X0(W0,...q.p)[1]),$0,F0)}if(R0){R0();const $0=Xt(24642265),F0=Xt(25392196),B0=(de,ve,be)=>new ht(l0+N*de+q.n[0]*(be-.12),ve,t0+Q*de+q.n[1]*(be-.12)),ue=(de,ve,be,Le)=>I(de.x,de.y,de.z,ve.x,ve.y,ve.z,be,Le),se=B0(0,q.top*.7,.08),Ee=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Ie=new ht;for(const de of Ee){let ve=se;for(const[be,[Le,Fe]]of de.entries()){const wo=B0(Le,Fe,m($0,.16,.24));ue(ve,wo,.015-.002*be,.013-.002*be);const Wo=be===0?4:7;for(let _o=0;_o<Wo;_o++){const Qo=ve.clone().lerp(wo,(_o+.5)/Wo),As=B0(Le+m($0,-.165,.173),Fe+m($0,-.155,.128),m($0,.25,.46));ue(Qo,As,.004,.0017);const e1=$0()<(Fe>1.66?.42:.14),$1=Math.round(28*P);for(let On=0;On<$1;On++){Ie.lerpVectors(Qo,As,Math.sqrt((On+F0())/$1));const kl=ie(F0,F0()<.37?2:1).multiplyScalar(m(F0,.72,1.48));P0(h,Ie.x,Ie.y,Ie.z,m(F0,.38,2.62),On*2.4,F0()*6.28,m(F0,.058,.11),kl)}if(e1)for(let On=0;On<Math.round(8*P);On++)Ie.lerpVectors(Qo,As,m(F0,.72,1)),P0(v,Ie.x,Ie.y,Ie.z,F0()*6,F0()*6,F0()*6,m(F0,.028,.054),new M0(m(F0,.65,.94),m(F0,.045,.137),.027))}ve=wo}}}if(!Bt){for(const $0 of[1.2,2,2.8]){if(vt||h0||q.base!==void 0||$0>q.top-.15||$0<_0+.3)continue;const F0=q.p[0]+N*Ct+q.n[0]*.035,B0=q.p[1]+Q*Ct+q.n[1]*.035;S.obox(F0,B0,N,Q,Ut+.4,.008,$0-.004,$0+.004)}j0==null||j0(),G.push({x:l0,z:t0,kind:"cicada"})}}if(ot){const St=Xt(2203),Bt=Xt(22033),Lt=Math.atan2(q.n[0],q.n[1]),Ct=(Ut,l0,t0,j0=!1)=>{const Q0=Et(Ut.map(([V0,q0],h0)=>{const[_0,R0]=X0(z0,q.p[0]+N*V0+q.n[0]*.094,q.p[1]+Q*V0+q.n[1]*.094);return[_0,R0,q0,l0*.79**h0]})),b0=Ut[0][0]>2.5;for(let V0=t0;V0<Ut.length;V0++)for(let q0=0;q0<4;q0++){const h0=Q0.getPoint((V0-1+(q0+.85)/4)/(Ut.length-1)),_0=(q0%2?-1:1)*m(Bt,.041,.133),R0=m(Bt,.014,.06),me=h0.clone().add(new ht(N*_0+q.n[0]*R0,m(Bt,-.17,.08),Q*_0+q.n[1]*R0));I(h0.x,h0.y,h0.z,me.x,me.y,me.z,.005,.0018,k);for(let $0=0;$0<Math.round(17*P);$0++){const{x:F0,y:B0,z:ue}=h0.clone().lerp(me,St());j0&&$0%5===0&&P0(v,F0,B0,ue,St()*6,St()*6,St()*6,.051,ls(St));const se=$0%3?2.68:.42;P0(h,F0,B0,ue,se+m(St,-.24,.24),Lt+m(St,-.42,.42),m(St,-1.18,1.18),m(St,.094,b0?.188:.158),ie(St,1).multiplyScalar(m(St,.21,b0?.57:.76)))}}};Ct([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Ct([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Ct([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Ct([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Ct([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Ct([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Ct([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Ct([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Ct([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Ct([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Ct([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Ct([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(at==null||at(),$)for(const St of[1,-1]){const Bt=St<0,Lt=Bt?"np-bougainvillea-1":"np-bougainvillea-2",Ct=$o.climbers.find(h0=>h0.id===Lt),[Ut,l0]=Ct.at,t0=Xt(vn(Lt)),j0=Xt(vn(Lt+"-leaves")),Q0=(h0,_0,R0)=>new ht(Ut+N*St*h0+q.n[0]*R0,_0,l0+Q*St*h0+q.n[1]*R0),b0=(h0,_0,R0)=>I(h0.x,h0.y,h0.z,_0.x,_0.y,_0.z,R0,.78*R0);let V0=Q0(0,Vo-.04,.108);const q0=22;for(let h0=0;h0<q0;h0++){const _0=.58+(Ct.height-.72)*h0/(q0-1);if(_0<Vo+.32)continue;const R0=_0>2.67&&_0<3.98,me=R0?(Bt?.024:-.114)+.018*Math.sin(h0*1.44):.095+.05*Math.sin(h0*.81),$0=Q0(me,_0,.12+.02*Math.cos(h0));if(b0(V0,$0,.038-.025*h0/q0),V0=$0,R0){ne.push({joint:$0,side:St,node:Q0});continue}const F0=_0>3.98,B0=F0?Bt?.98:.85:.52,ue=Q0(m(t0,.08,B0*.67),_0+.05,F0?.35:.28);b0($0,ue,.011);const se=_0>(Bt?3.9:3.1)||_0>1.7&&t0()<.19;for(let Ee=0;Ee<(F0?28:14);Ee++){const Ie=Q0(m(t0,.03,B0),_0+m(t0,-.17,F0?.23:.14),F0?m(t0,.46,.82):m(t0,.32,.67));b0(ue,Ie,.004);for(let de=0;de<Math.ceil(10*P);de++){const ve=ue.clone().lerp(Ie,j0());if(P0(h,ve.x,ve.y,ve.z,j0()*6,j0()*6,j0()*6,m(j0,.075,.124),ie(j0,1)),se&&de%2===0){const be=ue.clone().lerp(Ie,m(j0,.72,1));P0(v,be.x,be.y,be.z,j0()*6,j0()*6,j0()*6,m(j0,.044,.061),ls(j0))}}}}}}const ae=(q,W,U,B,N,Q=!1)=>{const V=q===-168.46&&W===11.7&&!xc(q,W);if(!V&&n(q,W,.3))return;const Y=Xt(Math.round(q*1009+W*1709)),H=Xt(Math.round(W*1777+q*379)),$=new ht(q+m(Y,-.14,.14),U*.49,W+m(Y,-.14,.14));Q&&($.y=2.69);const nt=q===-193.2&&W===20.6?Vo-.04:Q||V?-.02:0;I(q,nt,W,$.x,$.y,$.z,.16,.11);const at=N?6:5;for(let J=0;J<=at;J++){const Z=J*2*Math.PI/at+m(Y,-.25,.25),ot=J===at?0:B*m(Y,.36,.52),O=new ht(q+Math.cos(Z)*ot,U*(J===at?.87:m(Y,.65,.78)),W+Math.sin(Z)*ot);if(Q&&J<at){const[,et]=X0(pe,O.x,O.z),tt=ce.smoothstep(et,-2.12,-1.34);O.y+=tt*(.285+.033*Math.sin(3.7*Z)),O.x-=.11*tt*pe.cx,O.z-=.11*tt*pe.cz}I($.x,$.y,$.z,O.x,O.y,O.z,.084,.043);for(let et=0;et<6;et++){const tt=Z+et*2.4,lt=B*m(Y,.11,.27),mt=O.clone().add(new ht(lt*Math.cos(tt),B*m(Y,-.025,.21),lt*Math.sin(tt)));I(O.x,O.y,O.z,mt.x,mt.y,mt.z,.034,.012);const vt=B*m(Y,.14,.21),Mt=Q&&J<at?.68+.055*Math.sin(tt*3.7):.82;L(mt.x,mt.y,mt.z,vt*Mt,.84);for(let xt=0;xt<18;xt++){const wt=xt*2.4+tt,ut=(xt+.5)/9-1,yt=Math.sqrt(1-ut*ut),St=new ht(Math.cos(wt)*yt,ut*.84,Math.sin(wt)*yt).multiplyScalar(vt);Q&&J<at&&(St.multiplyScalar(.93+.1*Math.cos(7*wt)),St.y+=vt*.09);const Bt=mt.clone().addScaledVector(St,.53),Lt=mt.clone().add(St);I(mt.x,mt.y,mt.z,Lt.x,Lt.y,Lt.z,.011,.004);for(let Ct=0;Ct<Math.ceil(6+6*P);Ct++){const Ut=Lt.clone().lerp(Bt,H()*.42);P0(h,Ut.x,Ut.y,Ut.z,m(H,.55,2.25),Math.PI/2-wt+m(H,-1.35,1.35),m(H,-.75,.75),m(H,.1,.18),ie(H,et%3===0?2:0))}}}}return E.push({x:q,z:W,r:.3}),G.push({x:q,z:W,kind:"cicada"}),$},we=(q,W,U)=>{const B=q+m(a,-.4,.4),N=W+m(a,-.4,.4);I(q,0,W,B,U,N,.26,.2,A),I(B,U-.6,N,B,U+.15,N,.3,.34,A);const Q=26;for(let V=0;V<Q;V++){const Y=V%3===0,H=Y?m(a,.35,.75):m(a,-.45,.1),$=V*2.399+a()*.25;P0(i,B,U+(Y?.12:0),N,H,$,m(a,-.15,.15),(Y?.75:1)*m(a,.9,1.15),ie(a,2))}E.push({x:q,z:W,r:.35})},D0=(q,W,U)=>{I(q,0,W,q,U*.3,W,.12,.1);const B=new Ro(.06,.5,U-.7,10,6),N=B.getAttribute("position");for(let V=0;V<N.count;V++){const Y=N.getY(V)/(U-.7)+.5,H=Math.sin(Math.min(1,(1-Y)*1.25)*Math.PI*.5)*.5+.04,$=Math.atan2(N.getZ(V),N.getX(V)),nt=H*(.9+.15*Math.sin($*5+Y*9));N.setXYZ(V,Math.cos($)*nt,N.getY(V),Math.sin($)*nt)}B.computeVertexNormals(),B.translate(q,.7+(U-.7)/2,W),p.push(B);const Q=Math.round(1700*P);for(let V=0;V<Q;V++){const Y=a(),H=.6+Y*(U-.6),$=.55*Math.sin(Math.min(1,(1-Y)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,nt=a()*Math.PI*2;P0(u,q+Math.cos(nt)*$,H,W+Math.sin(nt)*$,m(a,-1.2,0),nt+Math.PI/2,m(a,-.5,.5),m(a,.13,.18),ie(a,1))}},[Ht,e0]=pt(z0,-2.93,-.24);if(!n(Ht,e0,.3)){const q=Xt(22031),W=$=>{const nt=Et($),at=k[k.length-1],{radialSegments:J,tubularSegments:Z}=at.parameters,ot=at.getAttribute("position"),O=ot.count-J-1,et=new Co,tt=[];for(let lt=1;lt<J-1;lt++)tt.push(0,lt+1,lt);return et.setFromPoints(Array.from({length:J},(lt,mt)=>new ht().fromBufferAttribute(ot,O+mt))),et.setIndex(tt),et.computeVertexNormals(),k.push(et),{limb:nt,steps:Z,tube:at}},{tube:U}=W([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),B=U.getAttribute("position"),N=U.getAttribute("normal"),Q=U.getAttribute("uv");for(let $=0;$<B.count;$++){const nt=B.getY($),at=N.getX($),J=N.getZ($),Z=at*z0.cx+J*z0.cz,ot=at*z0.ax+J*z0.az;if(Q.setXY($,-2+.112*ot,.112*Z),nt<=.01||nt>=1.95)continue;const O=(lt,mt)=>1-ce.smoothstep(Math.abs(nt-lt),0,mt),et=.025*O(.68,.66)-.017*O(1.42,.49),tt=.021*O(.11,.21)+.009*O(.79,.17)+(.009+.021*Math.max(0,ot+.35*Z))*O(1.26,.24)+.012*O(1.8,.15);B.setXYZ($,B.getX($)+at*tt+z0.cx*et,nt,B.getZ($)+J*tt+z0.cz*et)}W([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),W([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),W([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),W([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const V=Xt(22034),Y=new ht,H=($,nt,at)=>{const{limb:J,steps:Z}=W([$,nt,at]),ot=[];for(let et=0;et<11;et++){const tt=J.getPointAt(1-Math.floor((10-et)/2)/Z),lt=et*2.4+q(),mt=m(q,.083,.235),vt=tt.clone().add(new ht(mt*Math.sin(lt),m(q,-.08,.2),mt*Math.cos(lt)));I(tt.x,tt.y,tt.z,vt.x,vt.y,vt.z,.009,.003,k),ot.push([tt,vt])}const O=Math.round(162*P)+Math.round(59*P);for(let et=0;et<O;et++){const[tt,lt]=ot[et%ot.length];Y.lerpVectors(tt,lt,m(V,.56,1));const mt=Math.atan2(lt.x-tt.x,lt.z-tt.z)+2.4*Math.floor(et/ot.length),vt=ce.smoothstep(Y.y,2.58,3.32),Mt=ie(V,1).multiplyScalar(m(V,.24,.55)+.19*vt);Mt.r*=1.1,Mt.b*=1.94,P0(h,Y.x,Y.y,Y.z,m(V,.9,2.67),mt,m(V,-.72,.72),m(V,.13,.222),Mt)}};H([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),H([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),H([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),H([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),H([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),H([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),H([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),H([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),H([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),H([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}ae(-149.3,37,4.6,2.6,!0),ae(-147.2,42.8,4.2,2.4,!0),ae(-168.46,11.7,6,3.4,!1),ae(-163,15.9,5.2,3,!1);{const U=25*Math.PI/180,B=(V,Y,H)=>new ht(-175.35+V*Math.cos(U)+H*Math.sin(U),Ja+Y,7-V*Math.sin(U)+H*Math.cos(U)),N=(V,Y=!1)=>{const H=V.map(([Mt,xt,wt])=>B(Mt,xt,wt)),$=H.length-1,nt=24,at=[],J=[],Z=new ht,ot=new ht(0,1,0),O=(Mt,xt,wt,ut,yt=!1)=>{const St=new ht(1,0,0).cross(xt).normalize(),Bt=xt.clone().cross(St),Lt=at.length;for(let Ct=0;Ct<nt;Ct++){const Ut=2*Math.PI*Ct/nt,l0=Ut+.24*ut+.09*Math.sin(3*ut);Z.copy(Bt).multiplyScalar(Math.cos(Ut)).addScaledVector(St,Math.sin(Ut));const t0=Math.pow(.5+.5*Math.cos(7*l0+Math.sin(3*Ut)),4),j0=Math.hypot(2.65*Math.sin(.5*(Ut-1.25-.42*Math.sin(ut))),4.3*(ut-$*.62)),Q0=.16*(1-ce.smoothstep(j0,.05,.59)),b0=.037*Math.sin(3*l0)+.023*Math.sin(5*l0+.8),V0=yt?wt:wt*(.935+b0-.128*t0-Q0);if(at.push(Mt.clone().addScaledVector(Z,V0)),!Lt)continue;const q0=Lt+Ct,h0=Lt+(Ct+1)%nt;J.push(q0-nt,q0,h0,q0-nt,h0,h0-nt)}};for(let Mt=0;Mt<=$*6;Mt++){const xt=Mt/6,wt=Math.min($-1,Math.floor(xt)),ut=H[wt].clone().lerp(H[wt+1],xt-wt),yt=H[wt+1].clone().sub(H[wt]).normalize();Mt===$*6?yt.copy(ot):wt>0&&Mt%6===0&&yt.add(H[wt].clone().sub(H[wt-1]).normalize()).normalize();const St=ce.lerp(V[wt][3],V[wt+1][3],xt-wt);O(ut,yt,St,xt)}const et=H[$],tt=V[$][3],lt=(Mt,xt)=>O(et.clone().addScaledVector(ot,Mt*tt),ot,xt*tt,$+Mt,!0);Y?(lt(.45,.835),lt(.86,.49)):(lt(.38,.9),lt(.7,.71),lt(.77,.59),lt(.69,.49));const mt=new Co().setFromPoints(at);mt.setIndex(J),mt.computeVertexNormals(),M.push(mt);const vt=(Mt,xt)=>{const wt=new Co().setFromPoints(Mt),ut=[];for(let yt=1;yt<nt-1;yt++)ut.push(0,xt?yt:yt+1,xt?yt+1:yt);return wt.setIndex(ut),wt.computeVertexNormals(),wt};M.push(vt(at.slice(0,nt),!0)),(Y?M:Yt).push(vt(at.slice(-nt),!1))};N([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),N([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),N([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),N([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),N([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const Q=Xt(122205);for(const[V,Y,H,$]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const nt=B(V,Y,H);for(let at=0;at<16;at++){const J=at*2.4;P0(h,nt.x+$*.68*Math.cos(J),nt.y+$*.68,nt.z+$*.68*Math.sin(J),m(Q,.2,1.4),J,0,m(Q,.07,.14),ie(Q,2))}}E.push({x:-175.35,z:7,r:.3}),G.push({x:-175.35,z:7,kind:"cicada"})}const d0=ae(-158.37,62.56,4,2.2,!0,!0);ae(-139,47,5,3,!1),ae(-166.5,79.7,4.2,2.4,!0);const le=Zt();we(-188.4,75.6,9),le();for(const[q,W,U]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])we(q,W,U);const K0=Zt();we(-190,12,10),D0(-187.5,22,9),D0(-187,18,8.5),K0(),ae(-193.2,20.6,5.7,3.6,!1);for(const[q,W,U]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])D0(q,W,U);const te=(q,W,U)=>{for(let N=0;N<34;N++){const Q=N/34,V=.15+Q*1.15,Y=new M0(m(a,.1,.14),m(a,.2,.25),m(a,.15,.19));P0(f,q,.04,W,-V,N*2.399+a()*.2,0,U*(1.05-Q*.45)*m(a,.9,1.1),Y)}E.push({x:q,z:W,r:.35*U+.2})},ee=(q,W,U=1)=>{for(let B=0;B<12;B++){const N=a()*6.3,Q=m(a,.1,.6);I(q,0,W,q+Math.sin(N)*Math.sin(Q)*.5*U,Math.cos(Q)*.5*U,W+Math.cos(N)*Math.sin(Q)*.5*U,.012*U,.01*U),P0(f,q+Math.sin(N)*Math.sin(Q)*.5*U,Math.cos(Q)*.5*U,W+Math.cos(N)*Math.sin(Q)*.5*U,-Q-.2,N,m(a,-.3,.3),m(a,.5,.75)*U,ie(a,0))}for(let B=0;B<4;B++){const N=q+m(a,-.25,.25),Q=m(a,.85,1.1)*U,V=W+m(a,-.25,.25);I(q,0,W,N,Q,V,.009*U,.005*U),P0(d,N,Q,V,0,a()*6,1.4,.06,new M0(.8,.28,.03))}E.push({x:q,z:W,r:.4})},Pe=Zt();we(-169.9,11.6,5.4),Pe();const qe=Zt();we(-169.7,28.4,4.3),qe(),ee(-178.87,26.5,2.4),ee(-178.15,26.19,2.1);const Ae=Zt();ee(-172.2,28.4),Ae(),te(-178,28.1,.75);const xe=Zt();te(-183.1,12.5,.9),xe(),te(-169.4,12.2,.7);const Re=(q,W,U,B,N,Q,V=0,Y=0)=>{const H=Math.hypot(U-q,B-W),$=(U-q)/H,nt=(B-W)/H,at=new Oo(H-V,N-.08,Q-.1);if(Y>0){const Z=at.getAttribute("position");for(let ot=0;ot<Z.count;ot++)Z.getX(ot)<0&&Z.setX(ot,Z.getX(ot)+Y)}at.rotateY(-Math.atan2(nt,$)),at.translate((q+U-V*$)/2,(N-.08)/2,(W+B-V*nt)/2),p.push(at);const J=Math.round(H*Q*260*P);for(let Z=0;Z<J;Z++){const ot=m(a,0,H-V),O=a();let et=m(a,-.5,.5)*Q,tt=m(a,.05,N);O<.4?tt=N+m(a,-.04,.02):et=(O<.7?-.5:.5)*Q+m(a,-.03,.03);const lt=ot<Y?jo([u.mats,u.cols]):void 0;P0(u,q+$*ot-nt*et,tt,W+nt*ot+$*et,m(a,-1.5,1.5),a()*6.3,m(a,-1,1),.07*m(a,.8,1.2),ie(a,1)),lt==null||lt()}for(let Z=.3;Z<H-V;Z+=.6)E.push({x:q+$*Z,z:W+nt*Z,r:Q*.5+.05})};for(const[q,W,U]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const B=q<=.2?Zt(!0):void 0,N=q===3.1?4.75-q:0;Re(...pt(pe,q,1.23),...pt(pe,W,1.23),U,.59,0,N);for(let Q=q+.28;Q<W;Q+=.47){const[V,Y]=pt(pe,Q,1.11),H=Q<q+N?Zt(!0):void 0;R(V,U-.1,Y,.24,95,0,h,.072,{col:()=>new M0(.36,.45,.84),frac:.24,sc:d,size:.043}),H==null||H()}B==null||B()}{const q=Xt(22862540),W=new Oo(2,2,2,27,9,6).toNonIndexed(),U=W.getAttribute("position");for(let vt=0;vt<U.count;vt++){const Mt=U.getX(vt),xt=U.getY(vt),wt=U.getZ(vt),ut=ce.smoothstep(xt,.35,1),yt=1-ce.smoothstep(Mt,-1,-.74),St=1.63+1.49*Mt+yt*(.093*wt*wt+.06*ut),Bt=ce.smoothstep(St,2.02,3.1),Lt=1.29-.15*yt+.044*Math.sin(St*5+wt)+.024*Math.cos(13*St-wt)-.047*wt*wt,Ct=ce.lerp(Lt,1.46,Bt),Ut=xt===-1?-.01:.24+(Ct-.24)*(.5+.5*xt),l0=ce.clamp(.235+.2*St,.425,.835),t0=1-ce.smoothstep(Ut-l0,.03,.35),j0=1.284+wt*(.235-.042*ut-.046*yt)+.013*Math.sin(9*St+xt),Q0=ce.lerp(j0,1.23+.245*wt,Bt),b0=ce.lerp(Q0,.984+.009*Math.sin(13*St),t0*Math.max(0,-wt)),[V0,q0]=pt(pe,St,b0);U.setXYZ(vt,V0,Ut,q0)}W.computeVertexNormals(),p.push(W);const B=new ht,N=new ht,Q=new ht,V=new ht,Y=new ht,H=new ht,$=new ht,nt=new go,at=new ht,J=new ht,Z=Xt(25402286),ot=Xt(22862541),O=new bs(B,N,Q);for(let vt=0;vt<U.count;vt+=3){B.fromBufferAttribute(U,vt),N.fromBufferAttribute(U,vt+1),Q.fromBufferAttribute(U,vt+2),O.getNormal(V);const Mt=-V.x*pe.cx-V.z*pe.cz,xt=-V.x*pe.ax-V.z*pe.az,wt=Math.max(.08,Mt,xt*1.52,V.y*.55),ut=Math.floor(685*Math.sqrt(P)*O.getArea()*wt+q());for(let yt=0;yt<ut;yt++){$.lerpVectors(B,N,q()).lerp(Q,1-Math.sqrt(q()));const[St,Bt]=X0(pe,$.x,$.z);if($.y<Math.min(.87,Math.max(.45,.26+.2*St)))continue;H.set(0,1,0),Math.abs(V.y)>.94&&H.set(1,0,0),H.cross(V).normalize().applyAxisAngle(V,Z()*Math.PI);const Lt=ce.smoothstep($.y,.58,1.37),Ct=ce.smoothstep(St,2.16,3.1),Ut=ce.smoothstep(St,.31,2.95)*(.36+.64*Lt),l0=ie(Z,Z()<.26+.55*Ut?2:1).multiplyScalar((m(Z,.86,1.51)+.28*Lt)*(1+.19*Ut));l0.r*=1+.28*Lt+.21*Ut,l0.b*=1-.14*Lt-.17*Ut;for(const t0 of[-1,1]){Y.copy(H).multiplyScalar(t0).addScaledVector(V,m(Z,.27,.83)),Y.y+=m(Z,-.21,.16)+.25*Lt,Y.normalize(),at.crossVectors(Y,V).normalize().applyAxisAngle(Y,m(Z,-.62,.62)),nt.makeBasis(at,Y,J.crossVectors(at,Y));const j0=.89*(Bt-.921);nt.scale(J.setScalar(Math.min(j0,m(Z,.049-.01*Ct,.09-.025*Ct)))).setPosition($),u.add(nt,l0.clone().multiplyScalar(m(Z,.79,1.18)))}if($.y>1.01&&Bt<1.26&&ot()<.031){const t0=new M0(.35,.48,.91).multiplyScalar(m(ot,.81,1.13));for(let j0=0;j0<4;j0++)P0(d,$.x,$.y,$.z,ot()*6,j0*2.4,ot()*6,m(ot,.024,.043),t0)}}}const et=new Oo(2,2,2,20,9,5).toNonIndexed(),tt=et.getAttribute("position");for(let vt=0;vt<tt.count;vt++){const Mt=tt.getX(vt),xt=tt.getY(vt),wt=tt.getZ(vt),ut=4.033+.941*Mt,yt=ce.smoothstep(ut,3.1,3.44),St=ce.smoothstep(ut,3.77,4.38),Bt=St*Math.sin(Math.PI*ce.clamp((ut-3.77)/1.31,0,1)),Lt=wt*wt*ce.smoothstep(xt,.48,1),Ut=.588+(1.46+yt*(.029+.019*Math.sin(ut*9+wt)-.043*Lt)+Bt*(.21-.109*Lt+.016*Math.cos(21*ut))-.588)*(.5+.5*xt),l0=ce.smoothstep(Ut,.845,1.22),j0=1.23+(.245+yt*(.009*Math.sin(ut*11+xt)-.046*Lt)+Bt*(.02-.08*xt*xt))*wt+yt*(.042-.018*St)*(1-l0),[Q0,b0]=pt(pe,ut,j0);tt.setXYZ(vt,Q0,Ut,b0)}et.computeVertexNormals(),p.push(et);const lt=Xt(22862544),mt=Xt(22862555);for(let vt=0;vt<tt.count;vt+=3){O.setFromAttributeAndIndices(tt,vt,vt+1,vt+2),O.getNormal(V);const Mt=-V.x*pe.cx-V.z*pe.cz,xt=Math.max(0,Mt,V.y*.36),wt=Math.floor(1990*Math.sqrt(P)*O.getArea()*xt+lt());for(let ut=0;ut<wt;ut++){$.lerpVectors(B,N,lt()).lerp(Q,1-Math.sqrt(lt()));const[yt,St]=X0(pe,$.x,$.z);if($.y<.865)continue;const Bt=ce.smoothstep(yt,3.82,4.49),Lt=m(lt,.042,.067)+Bt*m(lt,.009,.032),Ct=Math.min(Lt,.88*(5.02-yt),.88*(St-.922));if(Ct<.029)continue;H.set(0,1,0),Math.abs(V.y)>.94&&H.set(1,0,0),H.cross(V).normalize().applyAxisAngle(V,lt()*6.28),Y.copy(H).addScaledVector(V,m(lt,.36,1.12)),Y.y+=m(lt,-.17,.56),Y.normalize(),at.crossVectors(Y,V).normalize().applyAxisAngle(Y,m(lt,-.58,.58)),nt.makeBasis(at,Y,J.crossVectors(at,Y)),nt.scale(J.setScalar(Ct)).setPosition($);const Ut=ce.smoothstep($.y,.86,1.45),l0=ce.smoothstep(yt+.055*Math.sin(18*$.y),4.13,4.97),t0=ie(lt,lt()<.81-.19*Bt?2:0);t0.r*=1.31+.19*Ut-.09*Bt,t0.b*=.78-.09*Ut+.12*Bt,t0.multiplyScalar((m(lt,.94,1.82)+Ut*.42)*(.8+.2*Ut)*(1-.35*l0)),u.add(nt,t0),Mt>.55&&mt()<Bt*(.13+.32*l0)*Ut&&(Y.applyAxisAngle(V,m(mt,1.45,3.17)),at.crossVectors(Y,V).normalize(),nt.makeBasis(at,Y,J.crossVectors(at,Y)),nt.scale(J.setScalar(Ct*m(mt,.72,.98))).setPosition($),u.add(nt,t0.multiplyScalar(m(mt,1.15,1.45))))}}}const De=Xt(31702363),Ue=new Io(new Co,t.leaves),Oe=new Io(Ue.geo,t.leaves),Ce=(q,W,U,B)=>{const N=Math.sin(17*q.x+11*q.y-6*q.z)*Math.cos(9*q.z+13*q.y),Q=ce.smoothstep(.54*U-.46*N,.31,.91),V=B?new M0(.083,.117,.068):new M0(.068,.093,.045);return W?V.lerp(B?new M0(.222,.272,.108):new M0(.184,.213,.076),.49+.34*U+.15*N):(V.lerp(B?new M0(.135,.147,.071):new M0(.099,.102,.048),Q),U<.17&&V.multiplyScalar(.66)),V.multiplyScalar(.61+.74*U+.15*N)},ye=q=>ce.smoothstep(Math.sin(13*q.x-8*q.z+9*q.y)*Math.cos(12*q.y+7*q.z)+.41*Math.cos(24*q.z-15*q.x-17*q.y)+.24*Math.sin(38*q.y+27*q.x),.24,1.06),_e=Xt(317016),to=Xt(316716),mo=Xt(317018),so=new Io(Ue.geo,t.leaves),Ws=(q,W,U,B,N=1)=>{const Q=(at,J,Z,ot)=>{I(at.x,at.y,at.z,J.x,J.y,J.z,Z,ot,k);const O=k[k.length-1].getAttribute("uv");for(let et=0;et<O.count;et++)O.setX(et,O.getX(et)+2)},V=new ht(0,1,0).projectOnPlane(W).normalize().applyAxisAngle(W,m(B,-1.42,1.42)),Y=q.clone().addScaledVector(V,N*m(B,.023,.057)).addScaledVector(W,N*m(B,.026,.043)),H=N*m(_e,.48,1.06),$=q.clone().lerp(Y,m(_e,.29,.73)).addScaledVector(W,N*m(_e,-.007,.012));Q(q,$,.0048*H,.0037*H),Q($,Y,.0037*H,.0029*H);const nt=B()<.5?-1:1;for(const at of[nt,-nt]){const J=V.clone().applyAxisAngle(W,at*m(B,.25,1.2)),Z=Y.clone().addScaledVector(J,N*m(B,.022,.052)).addScaledVector(W,N*m(B,.001,.014)),ot=at===nt?Y:$.clone().lerp(Y,m(_e,0,1));Q(ot,Z,.00275*H,.0011*H);const O=J.applyAxisAngle(W,at*m(B,-.68,.92)).addScaledVector(W,m(B,.18,.66)).normalize(),et=new ht().crossVectors(O,W).normalize().applyAxisAngle(O,m(B,-.61,.61)),tt=N*m(B,.032,.064);if(zo.makeBasis(et,O,et.clone().cross(O)).scale(Bo.set(tt*m(B,.78,1.19),tt,tt)).setPosition(Z),Oe.add(zo,Ce(Z,B()<.31,B(),U)),_e()<.74){const lt=ot.clone().lerp(Z,m(_e,.14,.74)),mt=O.clone().applyAxisAngle(W,at*m(_e,.92,2.46)),vt=lt.clone().addScaledVector(mt,N*m(_e,.004,.016));Q(lt,vt,.00155*H,84e-5*H),et.crossVectors(mt,W).normalize().applyAxisAngle(mt,m(_e,-1,1));const Mt=N*m(_e,.026,.056);zo.makeBasis(et,mt,et.clone().cross(mt)).scale(Bo.set(Mt*m(_e,.79,1.35),Mt,Mt)).setPosition(vt),Oe.add(zo,Ce(vt,_e()<.23,_e(),U).multiplyScalar(.83))}}};{const q=Ue.geo,W=[0,0,0],U=[-.008,.361,.061],B=[.009,.696,.013],N=[.023,1,-.174],Q=[W,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],N],V=[W,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],N],Y=[],H=[],$=[];for(const ut of[Q,V]){const yt=Y.length/3;for(const Lt of[...ut,U,B]){const Ct=Lt===W||Lt===U||Lt===B||Lt===N;Y.push(...Lt),H.push(Ct?2.5:ut===Q?2:3,Lt[1])}const St=yt+ut.length,Bt=(Lt,Ct,Ut)=>{ut===Q?$.push(Lt,Ut,Ct):$.push(Lt,Ct,Ut)};for(let Lt=yt;Lt<St-1;Lt++){const Ct=ut[Lt-yt][1]<.5;Bt(Ct?St:St+1,Lt,Lt+1),Ct&&ut[Lt-yt+1][1]>=.5&&Bt(St,Lt+1,St+1)}}q.setAttribute("position",new Xe(Y,3)),q.setAttribute("uv",new Xe(H,2)),q.setIndex($),q.computeVertexNormals();const nt=Zt();Re(...pt(W0,-.3,-1.6),...pt(W0,-3.7,-1.6),.74,.68),nt();const[at,J]=pt(W0,-.44,-1.79);E.push({x:at,z:J,r:.31});const Z=u.mats.length;Re(...pt(W0,-.3,1.6),...pt(W0,-3.7,1.6),1.1,.68),(di=p.pop())==null||di.dispose();const ot=new Oo(2,2,2,32,7,8).toNonIndexed(),O=ot.getAttribute("position");for(let ut=0;ut<O.count;ut++){const yt=O.getX(ut),St=O.getY(ut),Bt=O.getZ(ut),Lt=.5+.5*St,Ct=ce.smoothstep(yt,.76,1),l0=(.292+.08*ce.smoothstep(Lt,.03,.21)+.021*Math.sin(31*yt+7*Bt-6*St)*Math.cos(15*St+9*Bt))*(1-.19*Lt**7),t0=(.375-.156*ce.smoothstep(Lt,.07,.27))*(1-yt)/2+1.8*(1+yt)+Ct*l0*Math.sqrt(Math.max(0,1-Bt*Bt)),j0=1.84-.047*t0-.074*Bt*Bt+.042*Math.sin(5*t0+Bt)-.038*Ct,Q0=.572+.043*Math.cos(6*t0+2*Bt)+.066*Ct+.02*Math.sin(17*t0+3*Bt),b0=ce.lerp(Q0,j0,Lt),[V0,q0]=pt(W0,-t0,1.775-Bt*l0+.008*Math.sin(11*t0+St));O.setXYZ(ut,V0,b0,q0)}ot.computeVertexNormals(),p.push(ot);const et=new bs,tt=new ht,lt=new ht,mt=new ht,vt=new ht,Mt=new ht(0,1,0),xt=Xt(3170024);let wt=Z;for(let ut=0;ut<O.count;ut+=3){if(et.a.fromBufferAttribute(O,ut),et.b.fromBufferAttribute(O,ut+1),et.c.fromBufferAttribute(O,ut+2),et.getNormal(tt),tt.y<-.6)continue;const yt=-(tt.x*W0.cx+tt.z*W0.cz),St=-(tt.x*W0.ax+tt.z*W0.az),Bt=Math.max(.28,yt,St,tt.y*.73),Lt=Math.floor(1080*Math.sqrt(P)*Bt*et.getArea()+De());for(let Ct=0;Ct<Lt;Ct++){if(lt.lerpVectors(et.a,et.b,De()).lerp(et.c,1-Math.sqrt(De())),lt.y<.542)continue;const[Ut,l0]=X0(W0,lt.x,lt.z);if(Ut>-.32)continue;const t0=Math.sin(12*Ut+7*l0-9*lt.y)*Math.cos(14*lt.y+7*Ut)+.46*Math.sin(25*Ut+18*l0+13*lt.y),j0=De()<.145+.095*t0;vt.copy(Math.abs(tt.y)>.95?new ht(1,0,0):Mt).cross(tt).normalize().applyAxisAngle(tt,t0*2.1+m(De,-1.46,1.46)),mt.copy(vt).addScaledVector(tt,m(De,.45,1.35)),mt.y+=j0?.68:m(De,-.89,.07),mt.normalize(),vt.crossVectors(mt,tt).normalize().applyAxisAngle(mt,m(De,-.58,.58));const Q0=Math.min(.14,l0-1.26,2.32-l0),b0=ye(lt),V0=Math.min((j0?m(De,.023,.061):m(De,.038,.1))*(1-.48*b0),Math.max(0,Q0)/1.1,(lt.y-.508)/1.1),q0=new go().makeBasis(vt,mt,vt.clone().cross(mt)).scale(new ht(V0*m(De,.71,1.32),V0,V0*m(De,.59,1.36))).setPosition(lt),h0=Ce(lt,j0,De(),!1),_0=ce.smoothstep(l0,1.66,2.04)*(1-Math.max(0,tt.y));if(h0.multiplyScalar((.86+.27*t0+.19*(lt.y-1))*(1-.33*_0)*(1-.42*b0)),yt>.52&&lt.y>.65&&lt.y<1.58&&mo()<.48+.38*b0){const R0=mt.clone().projectOnPlane(tt).normalize(),me=Math.min(.068,Q0*.85);for(let $0=0;$0<2;$0++){R0.applyAxisAngle(tt,m(mo,1.76,3.52));const F0=R0.clone().addScaledVector(tt,m(mo,.14,.42)).normalize(),B0=F0.clone().cross(tt).normalize().applyAxisAngle(F0,m(mo,-.66,.66)),ue=me*m(mo,.54,1);zo.makeBasis(B0,F0,B0.clone().cross(F0)).scale(Bo.set(ue*m(mo,.56,.97),ue,ue*.65)).setPosition(lt),so.add(zo,Ce(lt,!1,mo(),!1).multiplyScalar(m(mo,.31,.73)))}}wt<u.mats.length?(Oe.add(q0,h0),u.mats[wt]=q0.scale(Bo.set(.54,.46,.54)).setPosition(lt.clone().addScaledVector(tt,-.013)),u.cols[wt++]=h0.multiplyScalar(.36)):Ue.add(q0,h0),(yt>.66||St>.66)&&lt.y>.71&&lt.y<1.48&&Ut<-.54&&l0>1.34&&l0<2.15&&xt()<.027+.16*b0&&Ws(lt,tt,!1,xt,Math.min(1,(l0-1.26)/.2,(2.32-l0)/.2))}}}const is=We.x1-2.2;Re(We.x0+.6,We.z1-.55,is,We.z1-.55,.85,.7,is- -175.3);const F1=Zt();Re(We.x0+.5,We.z0+.8,We.x0+.5,We.z1-2.6,.95,.7),F1();const Qa=Zt();Re(We.x0+1.2,We.z0+.5,We.x1-3,We.z0+.5,.8,.6),Qa();const N1=(q,W,U)=>{const{point:B,rise:N,dx:Q,dz:V}=dn[q],{inset:Y,depth:H=.7,height:$=.9}=tc,nt=U-W,at=2.31*q,J=mt=>{const vt=mt+at;return $+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+at)+.024*Math.sin(15.1*vt)+(q>=4?.047:0)},Z=(mt,vt)=>H*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*mt+at)+.021*Math.cos(12*mt+3*vt))-.072*vt**6,ot=new Oo(nt,1,1,Math.ceil(nt/.14),5,4),O=ot.getAttribute("position");for(let mt=0;mt<O.count;mt++){const vt=O.getX(mt)+nt/2+W,Mt=O.getY(mt)+.5,xt=O.getZ(mt)*2,wt=xt>0?Z(vt,Mt):H*.41-.039*Mt**5;O.setY(mt,Mt*(J(vt)-.044-.072*xt**4)),O.setZ(mt,xt*wt)}ot.computeVertexNormals(),ot.rotateY(-Math.atan2(V,Q));const[et,tt]=B((W+U)/2,Y);p.push(ot.translate(et,N,tt));const lt=Xt(2206e3+q);for(let mt=0;mt<nt*650*P;mt++){const vt=m(lt,W,U),Mt=lt(),xt=Mt<.32,wt=xt?1:m(lt,.14,.98),ut=xt?m(lt,-1,1):Mt<.86?1:-1,yt=ut*(ut>0?Z(vt,wt):H*.41-.039*wt**5),[St,Bt]=B(vt,Y-yt-m(lt,-.012,.049)),Lt=wt*(J(vt)-.072*ut**4)+m(lt,-.032,.021),Ct=.5+.3*Math.sin(3.8*vt+at)+.2*Math.sin(10.9*vt+at),Ut=ie(lt,lt()<.13+.52*Ct?2:1);Ut.r*=1.23+.32*Ct,Ut.g*=.68+.21*Ct,Ut.multiplyScalar((.54+.68*wt)*(.68+.69*Ct)),P0(u,St,N+Lt,Bt,lt()*6,mt*2.4,lt()*6,m(lt,.064,.11),Ut)}};for(const[q,W]of[[bh,K2],[tc,dn]]){const U=W===dn,B=Xt(U?22062204:22052204),{inset:N,depth:Q=.7,height:V=.9}=q;for(const Y of q.edges){const{solid:H,len:$,dx:nt,dz:at,rise:J,point:Z}=W[Y];for(const[ot,O]of H){const et=ot+(U&&Y===4?.48:ot>0?.12:Y===0?.15:-.08),tt=O-(U?Y===2?.48:Y===8?.84:-.08:O<$||Y===1?.12:Y===6?.15:-.08);if(U){N1(Y,et,tt);continue}const[lt,mt]=Z((et+tt)/2,N),vt=new Oo(tt-et,V-.075,Q-.12);vt.rotateY(-Math.atan2(at,nt)),p.push(vt.translate(lt,J+(V-.075)/2,mt));for(let Mt=0;Mt<(tt-et)*650*P;Mt++){const xt=m(B,et,tt),wt=B(),ut=V+.025*Math.sin(xt*6)+.013*Math.sin(xt*11),yt=wt<.38?ut+m(B,-.036,.02):m(B,.09,ut),St=wt<.38?m(B,-.5,.5):wt<.82?-.46:.46,[Bt,Lt]=Z(xt,N+Q*St+m(B,-.025,.025)),Ct=ie(B,B()<.22?2:1).multiplyScalar(.64+.52*yt);P0(u,Bt,J+yt,Lt,B()*6,Mt*2.4,B()*6,m(B,.052,.092),Ct)}}}}{const q=(ut,yt,St)=>{const[Bt,Lt]=pt(W0,ut,yt);return new ht(Bt,St,Lt)},W=(ut,yt,St)=>{const Bt=new Sn(ut),Lt=Math.max(48,3*St),Ct=[{p:ut[0],radius:yt[0]}];for(let h0=1;h0<ut.length;h0++){const _0=Math.max(1,Math.ceil(ut[h0].distanceTo(ut[h0-1])/.076));for(let R0=1;R0<=_0;R0++)Ct.push({p:Bt.getPoint((h0-1+R0/_0)/(ut.length-1)),radius:ce.lerp(yt[h0-1],yt[h0],R0/_0)})}const Ut=Ct.length-1,l0=[],t0=[],j0=[],Q0=(yt[0]+yt[yt.length-1])*.5;for(let h0=0;h0<=Ut;h0++){const{p:_0,radius:R0}=Ct[h0],me=h0===0||h0===Ut?0:Math.max(0,Math.min(.008,.22*(_0.y-Ct[h0-1].p.y),.22*(Ct[h0+1].p.y-_0.y)));for(let $0=0;$0<Lt;$0++){const F0=$0*2*Math.PI/Lt,B0=_0.y+me*Math.sin(3*F0+h0*.5),ue=.047*Math.sin(5*F0+B0*1.1)+.034*Math.cos(9*F0-B0*1.2),se=Math.max(0,Math.sin(16*B0+2*F0))**3,Ee=12*F0+1.24*Math.sin(4*F0+B0*1.61)+.63*Math.cos(7*F0-B0*2.4),Ie=ce.smoothstep(Math.cos(Ee),-.22,.95),de=Math.sin(6*F0+31*B0+1.25*Math.sin(9*F0-B0*4.3)),ve=Math.min(.011,.082*R0)*Ie*(.8+.2*Math.sin(5*F0+3*B0)),be=R0*(1+ue+.064*se-.018)-ve-.0035*Math.max(0,de)**4;if(j0.push(-2+Q0*Math.cos(F0),Q0*Math.sin(F0)),l0.push(_0.x+be*Math.cos(F0),B0,_0.z+be*Math.sin(F0)),h0===Ut)continue;const Le=h0*Lt+$0,Fe=h0*Lt+($0+1)%Lt;t0.push(Le,Le+Lt,Fe,Fe,Le+Lt,Fe+Lt)}}const b0=Ut*Lt,V0=b0+Lt;l0.push(...ut[0].toArray(),...ut[ut.length-1].toArray());for(let h0=0;h0<Lt;h0++){const _0=(h0+1)%Lt;t0.push(V0,h0,_0,V0+1,b0+_0,b0+h0)}const q0=new Co;q0.setAttribute("position",new Xe(l0,3)),j0.push(-2,0,-2,0),q0.setAttribute("uv",new Xe(j0,2)),q0.setIndex(t0),q0.computeVertexNormals(),M.push(q0)},U=q(-6.022,1.554,2.236),B=q(-5.93,1.078,2.84),N=q(-5.75,.55,3.5),Q=q(-5.88,.046,4.39),V=q(-5.49,1.26,3.946);W([q(-7.567,1.724,-.051),q(-7.28,1.66,.6),q(-6.78,1.619,1.25),q(-6.36,1.58,1.75),U,B,N],[.202,.177,.161,.146,.142,.123,.109],20),W([B,q(-5.993,.71,3.491),Q],[.086,.072,.054],12),W([U,q(-5.711,1.624,2.903),q(-5.638,1.463,3.268),V],[.107,.092,.074,.056],12);const Y=q(-7.55,1.96,1.67),H=q(-7.37,2.73,3.28),$=q(-7.95,2.06,4.07),nt=q(-7.97,1.13,3.37),at=q(-7.82,1.97,1.56),J=q(-7.88,2.49,2.997);W([q(-7.57,1.84,-.046),q(-7.52,1.89,.71),Y,q(-7.53,2.35,2.49),H],[.156,.126,.109,.093,.074],16),W([Y,q(-7.72,2.02,2.72),$],[.088,.074,.053],12),W([q(-7.64,1.72,-.03),q(-7.79,1.61,1.03),q(-7.86,1.53,2.13),nt],[.131,.102,.081,.067],14),W([q(-7.59,1.75,.17),q(-7.77,1.84,.73),at,q(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),W([q(-7.56,1.83,.36),q(-7.46,1.74,.92),q(-7.42,1.77,1.49)],[.132,.102,.087],10),W([q(-7.13,1.65,.791),q(-6.995,1.74,1.018),q(-6.956,1.799,1.294)],[.125,.097,.082],10),W([Y,q(-7.749,2.224,2.215),J],[.097,.085,.057],12);const Z=[],ot=[],O=[],et=[.016,.031,.038,.03,.014,5e-4],tt=et.length-1,lt=(tt+1)*3;for(let ut=0;ut<=tt;ut++){const yt=ut/tt,St=yt*1.06,Bt=et[ut],Lt=Math.sin(St)/1.06,Ct=(1-Math.cos(St))/1.06,Ut=.56*Math.sin(5.65*yt-.84)-.11*Math.sin(11.8*yt);for(const Q0 of[-1,0,1]){const b0=Bt*((.84-.61*yt)*Math.abs(Q0)+Q0*Ut),V0=Bt*(1-.22*Math.max(0,Q0*Ut)+.085*Q0*Math.sin(9.5*yt));Z.push(Q0*V0,Lt+b0*Math.sin(St),Ct-b0*Math.cos(St)),ot.push(2.5+Q0*.5,yt)}if(ut===tt)continue;const l0=ut*3,t0=l0+2,j0=lt+ut;O.push(l0,l0+1,l0+4,l0,l0+4,l0+3,j0,t0,t0+3,j0,t0+3,j0+1)}for(let ut=0;ut<=tt;ut++){const yt=ut*9+3;Z.push(Z[yt],Z[yt+1],Z[yt+2]),ot.push(2.5,ut/tt)}const mt=new Co;mt.setAttribute("position",new Xe(Z,3)),mt.setAttribute("uv",new Xe(ot,2)),mt.setIndex(O),mt.computeVertexNormals();const vt=new Io(mt,t.fronds),Mt=Xt(31702974),xt=Xt(31690317),wt=(ut,yt,St,Bt)=>{const Lt=Mt()*6.28;St=Math.ceil(St*(1.22+.26*P));for(let Ct=0;Ct<St;Ct++){const Ut=Ct/(St-1),l0=ce.smoothstep(Ut,.45,.83),t0=Lt+Ct*2.39996+m(Mt,-.095,.095),j0=m(Mt,-.19,.19)+.079+1.96*Ut+.63*l0,Q0=.18+.82*ce.smoothstep(Ut,.06,.54)-.43*l0,b0=Math.min(1,Bt*1.18)*m(Mt,.74,1.16),V0=ce.smoothstep(Ut+m(xt,-.119,.119),.3,.96),h0=Ut>.94&&Mt()<.17?new M0(.092,.061,.034):new M0(.14,.205,.053).lerp(new M0(.03,.045,.026),V0);h0.multiplyScalar(m(Mt,.57,1.55)*(1-.28*Ut));const _0=.022*b0;hs.lerpVectors(ut,yt,.18*Ut*Ut*b0/ut.distanceTo(yt)),hs.x+=Math.sin(t0)*_0,hs.z+=Math.cos(t0)*_0;let R0=Bt*m(Mt,.83,1.12)*(1-.25*(1-Ut)**5+.28*l0);if(js.set(j0,t0,m(Mt,-.28,.28),"YXZ"),Bs.setFromEuler(js),ut!==at&&hs.y-R0<2.09&&l0>.35){const me=new ht;for(let $0=0;$0<=tt;$0++){me.fromArray(Z,$0*9+3).multiply(Bo.set(b0,R0,R0*Q0)).applyQuaternion(Bs).add(hs);const[F0,B0]=X0(W0,me.x,me.z);if(F0>-6.64-.75*Math.max(0,B0-2.4)||F0<-8.58||B0<2.05||B0>3.23){R0=hs.y-2.09;break}}}zo.compose(hs,Bs,Bo.set(b0,R0,R0*Q0)),vt.add(zo,h0)}};wt(N,B,159,1.16),wt(Q,q(-5.993,.71,3.491),154,1.19),wt(V,q(-5.638,1.463,3.268),131,1.06),wt(H,q(-7.53,2.35,2.49),165,1.17),wt($,q(-7.72,2.02,2.72),148,1.19),wt(nt,q(-7.86,1.53,2.13),146,1.079),wt(J,q(-7.749,2.224,2.215),104,.846),wt(at,q(-7.77,1.84,.73),30,.46),c.add(vt.build("elena-gate-yucca"))}{const q=20*Math.PI/180,W=Math.cos(q),U=Math.sin(q),B=Math.round(9e3*P);for(let N=0;N<B;N++){const Q=m(a,We.x0+.9,We.x1-.3),V=m(a,We.z0+.9,We.z1-1);if(xc(Q,V))continue;const Y=new M0(m(a,.05,.1),m(a,.12,.2),m(a,.025,.045)),H=m(a,-.35,.35),$=a()*6.3,nt=m(a,-.3,.3),at=m(a,.06,.11),J=Q+169.65,Z=V-18.1;if(Math.abs(W*J-U*Z)<.59+.06&&Math.abs(U*J+W*Z)<.42+.06)continue;const ot=ce.smoothstep(Math.hypot(Q+169,V-20),1.6,3.4),[O,et]=X0(W0,Q,V),tt=ce.smoothstep(Math.max(O+6.4,-O-10.7,et-15.9,1.7-et),0,1.7);P0(r,Q,0,V,H,$,nt,at*Math.min(.36+.64*ot,.13+.87*tt),Y)}}for(const q of vi.trees.slice(1)){const[W,U]=q.point;I(W,0,U,W,q.trunk+.54,U,.065,.04),R(W,q.trunk+q.crownHeight/2,U,q.crown/2,960,1,h,.076),E.push({x:W,z:U,r:.15})}for(const q of gn.cypresses)D0(q.at[0],q.at[1],q.height);for(const q of Fn.planters){const W=q.id===gn.lamp.bed?Zt(!0):void 0,U=(q.o[0]+q.o[1])/2;Re(...pt(Mo,q.s[0],U),...pt(Mo,q.s[1],U),q.planting.height,.34);for(let B=q.s[0]+.2;B<q.s[1];B+=.37){const[N,Q]=pt(Mo,B,U),V=q.id==="elena-south-east-bed-mouth"&&B<1.8,Y=m(s0,1.14,1.38);R(N,V?Y-.075:Y,Q,V?.159:.245,126,0,h,.068,{col:()=>new M0(.85,.15,.025),frac:.12,sc:d,size:.044})}W==null||W()}{const q=Xt(23302358),W=Xt(23302367),U=new Oo(2,2,2,32,10,4).toNonIndexed(),B=U.getAttribute("position");for(let ut=0;ut<B.count;ut++){const yt=B.getX(ut),St=B.getY(ut),Bt=B.getZ(ut),Lt=1-ce.smoothstep(yt,-1,-.72),Ct=ce.smoothstep(St,.38,1),Ut=3.51+1.64*yt+Lt*.07*Bt*Bt-.035*(1-Lt)*Ct,t0=.097+(1.28-.94*Lt+.042*Math.cos(6*Ut+Bt)+.026*Math.sin(15*Ut)-.042*Bt*Bt-.097)*(.5+.5*St),j0=ce.smoothstep(t0,.16,.39),Q0=.012*Math.sin(11*Ut+5*St),b0=-1.125+.072*Bt+j0*(.041-.014*Ct+Q0+Bt*(.047-.021*Ct-.021*Lt)),[V0,q0]=pt(Mo,Ut,b0);B.setXYZ(ut,V0,t0,q0)}U.computeVertexNormals(),p.push(U);const N=new bs,Q=new ht,V=new ht;for(let ut=0;ut<B.count;ut+=3){N.setFromAttributeAndIndices(B,ut,ut+1,ut+2),N.getNormal(Q);const yt=Q.x*Mo.cx+Q.z*Mo.cz,St=Math.max(yt,Math.abs(Q.x*Mo.ax+Q.z*Mo.az),Q.y,0),Bt=Math.floor(N.getArea()*St*2130*Math.sqrt(P)+q());for(let Lt=0;Lt<Bt;Lt++){V.lerpVectors(N.a,N.b,q()).lerp(N.c,1-Math.sqrt(q()));const[,Ct]=X0(Mo,V.x,V.z),Ut=Math.min(m(q,.052,.085),.87*(Ct+1.222),.87*(V.y-.153));if(Ut<.036)continue;const l0=ie(q,q()<.24?2:0).multiplyScalar(m(q,.86,1.53)+.32*V.y);if(P0(u,V.x,V.y,V.z,m(q,.34,2.57),q()*6.28,q()*6.28,Ut,l0),V.y>1.13&&yt>.2&&W()<.012)for(let t0=0;t0<4;t0++)P0(d,V.x,V.y,V.z,W()*6,t0*2.4,W()*6,.036,new M0(.87,.081,.018))}}const Y=Xt(23302196),H=gn.lamp,$=f.geo.getAttribute("position");for(const[ut,yt,St]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Bt=0;Bt<46;Bt++){const[Lt,Ct]=pt(Mo,ut+m(Y,-.036,.036),yt+m(Y,-.018,.018)),Ut=m(Y,.54,1.18)*St;js.set(-m(Y,.16,1.08),2.4*Bt,m(Y,-.3,.3),"YXZ"),zo.compose(hs.set(Lt,.104,Ct),Bs.setFromEuler(js),Bo.setScalar(Ut));let l0=!0;for(let t0=0;t0<$.count;t0++){V.fromBufferAttribute($,t0).applyMatrix4(zo);const[j0,Q0]=X0(Mo,V.x,V.z),b0=.094*Ut*Math.abs($.getY(t0));if(Q0-b0<-1.239||Q0+b0>-.856||Math.hypot(j0-H.s,Q0-H.o)<.096+b0||V.y-b0<.168&&(j0-b0<.982||Q0-b0<-1.218||Q0+b0>-1.032)){l0=!1;break}}l0&&f.add(zo,ie(Y,2).multiplyScalar(m(Y,.71,1.85)))}const nt=Xt(2265067);for(let ut=0;ut<24;ut++){const[yt,St]=pt(Mo,1.143+m(nt,-.012,.012),-1.541+m(nt,-.012,.012)),Bt=m(nt,.19,1.03);P0(f,yt,-.001,St,-Bt,.55+m(nt,-.23,.305),m(nt,-.09,.09),m(nt,.073,.114)+.033*Bt,ie(nt,2).multiplyScalar(m(nt,.82,1.68)))}const at=(ut,yt,St)=>{const[Bt,Lt]=pt(Mo,ut,yt);return new ht(Bt,St,Lt)},J=Xt(22872330),Z=new ht,ot=(ut,yt,St,Bt)=>I(ut.x,ut.y,ut.z,yt.x,yt.y,yt.z,St,Bt),O=[1.848,-1.073,1.288];let et=at(1.88,-1.146,.096);for(const[ut,yt,St,Bt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...O,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Lt=at(ut,yt,St);ot(et,Lt,.015,.011),et=Lt;for(let Ct=0;Ct<4;Ct++){const Ut=ut-Bt*(1-.45*Ct),l0=Ct===0?-.963:m(J,-1.09,-.976),t0=at(Ut,l0,St+m(J,-.075,.156));ot(Lt,t0,.007,.003);for(let j0=0;j0<Math.round(48*P);j0++)Z.lerpVectors(Lt,t0,J()),P0(h,Z.x,Z.y,Z.z,J()*3,2.4*j0,J()*6,m(J,.038,.081),ie(J).multiplyScalar(m(J,.92,1.64)));if(Ct===0&&(St<.4||St>1.2))for(let j0=0;j0<9;j0++)Z.lerpVectors(Lt,t0,m(J,.7,1)),P0(d,Z.x,Z.y,Z.z,2.4*j0,J()*6,J()*6,m(J,.023,.043),new M0(.92,m(J,.035,.14),.012))}}const tt=Xt(22872358),lt=(ut,yt,St,Bt=1)=>{const Lt=new ht,Ct=new ht,Ut=new ht,l0=new ht,t0=new ht,j0=new go;let Q0=tt()*Math.PI;for(const[b0,V0,q0]of yt){const h0=at(b0,V0,q0);ot(ut,h0,St,.76*St),St*=.76,Lt.subVectors(h0,ut).normalize();const _0=.011/(P*ut.distanceTo(h0));for(let R0=_0*tt();R0<1;R0+=_0*m(tt,.49,1.69)){Z.lerpVectors(ut,h0,R0),Q0+=m(tt,.88,2.18),Ct.set(0,1,0),Math.abs(Lt.y)>.93&&Ct.set(1,0,0),Ct.cross(Lt).normalize().applyAxisAngle(Lt,Q0);const me=Bt*m(tt,.039,.067)*(.83+Math.min(.25,55*St));for(const $0 of[-1,1]){Ut.copy(Ct).multiplyScalar($0).applyAxisAngle(Lt,m(tt,-.35,.35)),Ut.addScaledVector(Lt,m(tt,.16,.85)),Ut.y+=m(tt,-.24,.42),Ut.normalize(),l0.crossVectors(Ut,Lt).normalize().applyAxisAngle(Ut,m(tt,-.89,.89)),j0.makeBasis(l0,Ut,t0.crossVectors(l0,Ut)),j0.scale(t0.setScalar(me*m(tt,.72,1.07))).setPosition(Z);const F0=ie(tt,tt()<.3?2:0).multiplyScalar(m(tt,.79,1.53));h.add(j0,F0)}}ut=h0}return ut},mt=lt(at(...O),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=lt(mt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Mt=lt(mt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);lt(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),lt(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const xt=lt(at(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),wt=lt(xt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);lt(xt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),lt(xt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),lt(wt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),lt(wt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),lt(wt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),lt(Mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),lt(Mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const q of Ac){const[W,U,B,N]=q;for(let Q=0;Q<3800*P;Q++){const V=a(),Y=a(),H=O=>(1-Y)*(W[O]+(U[O]-W[O])*V)+Y*(N[O]+(B[O]-N[O])*V),$=H(0),nt=H(1),at=m(a,-.38,.38),J=a()*6.28,Z=m(a,.035,.076),ot=ie(a,2);Math.hypot($+154.68,nt-61.42)<.445||P0(r,$,.098,nt,at,J,0,Z,ot)}}{const q=Xt(23422539);for(let W=0;W<3;W++){const U=W*2.4;for(let B=0;B<5;B++){const N=U+m(q,-.35,.39),Q=.094+.016*B+m(q,-.007,.007),V=new Is(1,0);V.scale(m(q,.013,.027),m(q,.007,.014),m(q,.021,.043)),V.rotateY(N+m(q,-.82,.82)),V.translate(H0+Q*Math.sin(N),.095,u0+Q*Math.cos(N)),w.push(V)}}for(let W=0;W<37;W++){const U=q()*Math.PI*2,B=m(q,.137,.257),N=H0+B*Math.sin(U),Q=u0+B*Math.cos(U),V=q()<.39,Y=Math.floor(m(q,3,8));for(let H=0;H<Y;H++){const $=V?new M0(.29,.19,.058):ie(q,2),nt=m(q,.022,.047);js.set(m(q,.43,1.26),U+H*2.4,m(q,-.21,.21),"YXZ"),hs.set(N+m(q,-.009,.009),.097,Q+m(q,-.009,.009)),Bo.set(nt*m(q,1.55,2.65),nt,nt),r.add(zo.compose(hs,Bs.setFromEuler(js),Bo),$.multiplyScalar(m(q,.61,1.32)))}}}for(const q of[-1,1]){const[W,U]=pt(ho,-1.55,q*1.34);for(let Q=0;Q<24;Q++)P0(g,W,je+.08,U,-m(s0,.14,.83),Q*2.4,0,m(s0,.65,1.42),ie(s0,0));const[B,N]=pt(ho,gs-1.65,q*.83);S.obox(B,N,1,0,.013,.013,2.82,3.46),R(B,2.78,N,.36,325,1,h,.075);for(let Q=0;Q<6;Q++){const V=Q*2.39;for(let Y=0;Y<11;Y++)P0(h,B+Math.cos(V)*.22,2.73-Y*.05,N+Math.sin(V)*.22,2.1,V+Y,0,.135,ie(s0,0))}}we(-122.57,81.95,7.1),ae(-138.07,82.45,4.3,2.2,!0),ae(-142.07,86.45,5.7,3.4,!1),ae(-139.07,98.45,5.5,2.6,!1);for(const[q,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ee(q,W,2.6);Re(-138.64,90.42,-134.84,98.71,1.44,.8);for(let q=0;q<32;q++){const W=q/32,U=-138.39+W*3.68,B=90.36+W*8.22;R(U,m(s0,1.27,1.48),B,m(s0,.21,.32),90,1,h,.085,{col:()=>new M0(.71,.024,.04),frac:.085,sc:d,size:.057})}Re(-134.96,98.59,-136.61,99.59,1.42,.66);for(let q=0;q<9;q++)R(-134.95-q*.2,1.37,98.66+q*.12,.235,80,1,h,.08,{col:()=>new M0(.71,.024,.04),frac:.09,sc:d,size:.055});Re(-135.95,83.3,-125,82.1,1.15,.65),Re(-124.9,82.1,-118.3,83.5,1.14,.69),Re(-118.2,86.22,-117.1,93.57,1.04,.85),Re(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[q,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ee(q,W,2.38);ae(-112.4,84.9,5.7,3.3,!1),we(-111.8,89.3,8.7),D0(-115.2,86.8,5.4);const Jo=Xt(23612202);for(const q of[-1,1]){const W=(V,Y,H)=>{const[$,nt]=pt(z0,qo.a0+V,q*Y);return[$,Y0+H,nt]},U=W(.58,1.18,0),B=W(.26,1.09,1.19),N=W(.205,.99,2.28);I(...U,...B,.031,.019),I(...B,...N,.019,.013);const Q=q>0?6:3;for(let V=0;V<Q;V++){const Y=.24+.77*V/(Q-1),H=q>0&&(V===2||V===4||V===5),$=W(.095,Y+.08,2.47+Jo()*.055),nt=W(-.21,Y,H?2.74+Jo()*.26:2.45+Jo()*.12);I(...N,...$,.01,.007),I(...$,...nt,.007,.004);const at=W(-.25,Y-.08,nt[1]-Y0-.16);I(...nt,...at,.004,.002);for(const[J,Z]of[[$,nt],[nt,at]])for(let ot=0;ot<29*P;ot++){const O=Jo(),et=J[0]+O*(Z[0]-J[0]),tt=J[1]+O*(Z[1]-J[1]),lt=J[2]+O*(Z[2]-J[2]);P0(h,et,tt,lt,Jo()*3,ot*2.4,Jo()*6,m(Jo,.064,.125),ie(Jo,1).multiplyScalar(m(Jo,.78,1.68))),H&&ot%4===0&&P0(v,et,tt,lt,Jo()*6,Jo()*6,Jo()*6,.078,ls(Jo))}}}const Ks=Xt(2361),an=(q,W,U=.065)=>{const[B,N]=pt(z0,qo.a1-U,q);return[B,Y0+W,N]},ai=an(-.74,.65),ci=an(-.49,1.06);I(...an(-1.09,0,.2),...ai,.026,.018),I(...ai,...ci,.018,.012);for(const q of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=an(q*.78-.13,m(Ks,1.43,1.89)),U=an(q,m(Ks,1.94,2.24),.1);I(...ci,...W,.008,.005),I(...W,...U,.005,.002);for(let B=0;B<42*P;B++){const N=Ks(),Q=W[0]+N*(U[0]-W[0]),V=W[1]+N*(U[1]-W[1]),Y=W[2]+N*(U[2]-W[2]);P0(h,Q,V,Y,Ks()*3,B*2.4,Ks()*6,m(Ks,.055,.098),ie(Ks,1))}}const ua=(q,W,U,B,N,Q,V)=>{const Y=W<0||q<0,H=Y?.138:.385,$=Xt(V),nt=new Is(1,3),at=nt.getAttribute("position"),J=et=>Math.sign(et)*Math.pow(Math.abs(et),Y?.47:.86),Z=H+N*.42;for(let et=0;et<at.count;et++){const tt=at.getX(et),lt=at.getY(et),mt=at.getZ(et),vt=Math.sin(8*tt+4*lt+12*mt+V),Mt=W+B*J(mt),[xt,wt]=pt(p0,-q+U*J(tt)+.0101*Mt,Mt);at.setXYZ(et,xt,Z+N*J(lt)*(.58+.045*vt),wt)}nt.computeVertexNormals(),p.push(nt);const ot=new ht,O=new ht;for(let et=0;et<Q*P;et++){const tt=3*Math.floor($()*at.count/3);if(ot.fromBufferAttribute(at,tt).lerp(O.fromBufferAttribute(at,tt+1),$()),ot.lerp(O.fromBufferAttribute(at,tt+2),1-Math.sqrt($())),ot.y<(Y?.198:H+.004))continue;const lt=ce.smoothstep(ot.y,Z,H+N),mt=ie($,1).multiplyScalar(m($,.65,1.28)+.46*lt);Y||mt.multiplyScalar(.68),mt.r*=1.18+.3*lt,P0(u,ot.x,ot.y,ot.z,m($,.25,1.82),et*2.4,$()*6.28,m($,.036,Y?.063:.074),mt)}};ua(1.128,-1.347,.162,.382,.235,2950,28001),ua(1.38,-1.128,.205,.161,.224,1820,28002);const xl=jo([p,u.mats,u.cols]),bl=u.mats.length;ua(1.17,1.27,.16,.22,.13,400,29671),ua(1.46,1.55,.21,.18,.16,460,29672),ua(1.23,1.91,.19,.22,.19,510,29673);const yl=u.mats.length-bl;xl();{const q=Xt(29672800),W=[],U=(N,Q,V)=>{const[Y,H]=pt(p0,-N,Q);return new ht(Y,V,H)};for(const[N,Q]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const V=U(N,Q,.369);for(let Y=0;Y<12;Y++){const H=q()*6.28,$=U(N+.109*Math.cos(H),Q+.119*Math.sin(H),m(q,.457,.662));I(V.x,V.y,V.z,$.x,$.y,$.z,.004,.001),W.push([V,$])}}const B=new ht;for(let N=0;N<yl;N++){const[Q,V]=W[N%W.length];B.lerpVectors(Q,V,m(q,.46,1));const Y=ie(q,1).multiplyScalar(m(q,.32,.74));Y.r*=1.36,P0(u,B.x,B.y,B.z,m(q,.39,1.84),N*2.4,q()*6.28,m(q,.046,.091),Y)}}for(const[q,[W,U,B,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ua(-1.15,W,B,U,N,610,21970+q);const cn=Xt(2197),Vn=Xt(2799),ma=[],$n=(q,W,U)=>{const[B,N]=pt(p0,q+.0101*W,W);return new ht(B,U,N)},B1=(q,W,U)=>{I(q.x,q.y,q.z,W.x,W.y,W.z,U?.005:.009,.002,U?M:ma);const B=new ht,N=Math.round((U?16:24)*P);for(let Q=0;Q<N;Q++){B.lerpVectors(q,W,.09+.91*(Q+1)/N);const V=U?m(Vn,.22,1.44):m(Vn,1.32,2.68),Y=U?m(Vn,.031,.068):m(Vn,.075,.148),H=ie(Vn,1).multiplyScalar(m(Vn,.54,1.26));U?H.multiply(new M0(1.74,1.11,1.44)):H.multiply(new M0(1.48,1.23,1.06)),P0(U?u:h,B.x,B.y,B.z,V,2.4*Q,Vn()*6.28,Y,H)}};for(let q=0;q<28;q++){const W=-1.53+q*.112,U=$n(1.15,W,.115),B=$n(m(cn,1.1,1.19),W,m(cn,.19,.28));I(U.x,U.y,U.z,B.x,B.y,B.z,.014,.009);for(let N=0;N<6;N++){const Q=$n(m(cn,1.01,1.3),W+m(cn,-.096,.096),m(cn,.34,.43)+.027*Math.cos(q*.45));B1(B,Q,!0)}}const va=q=>Et(q.map(([W,U,B,N])=>{const Q=$n(W,U,B),[V,Y]=X0(z0,Q.x,Q.z);return[V,Y,B,N]}),ma),Ml=[va([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),va([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];va([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),va([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),va([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),va([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const t1=Xt(21972799);for(const[q,W]of Ml.entries()){const U=q===0?11:31;for(let B=0;B<U;B++){const N=W.getPointAt((q===0?.59:.38)+(q===0?.41:.62)*B/(U-1)),[Q,V]=X0(p0,N.x,N.z),Y=$n(m(cn,1.38,1.66),V+m(cn,-.13,.13),N.y+m(cn,-.33,.26));B1(N,Y,!1);const H=N.clone().lerp(Y,.64);B1(H,$n(Q-.0101*V-.12,V+m(cn,-.16,.16),Y.y+.14),!1);const $=2+Math.floor(4*t1());for(let nt=0;nt<$;nt++){const at=N.clone().lerp(Y,m(t1,.22,.98)),J=$n(m(t1,1.26,1.62),V+m(t1,-.12,.12),at.y+m(t1,-.23,.09));B1(at,J,!1)}}}{const q=k1.walls.find(Z=>Z.id===gn.sign.wall),[W,U]=q.points,B=Ge(W,[U[0]-W[0],U[1]-W[1]]),N=(Z,ot,O)=>{const[et,tt]=pt(B,Z,-q.thickness/2-O);return new ht(et,ot,tt)},Q=Xt(23422286),V=Xt(22862342),Y=(Z,ot,O,et,tt)=>{I(Z.x,Z.y,Z.z,ot.x,ot.y,ot.z,O,et);const lt=new ht;for(let mt=0;mt<Math.round(tt*P);mt++){lt.lerpVectors(Z,ot,Q());const vt=ie(Q,1).multiplyScalar(m(Q,.85,1.72));P0(h,lt.x,lt.y,lt.z,m(Q,.44,2.62),mt*2.4,m(Q,-.8,.8),m(Q,.041,.083),vt)}},H=N(1.76,.064,.29),$=N(1.65,.52,.139),nt=N(1.71,.93,.115),at=N(1.44,1.34,.136);Y(H,$,.026,.019,8),Y($,nt,.019,.014,16),Y(nt,at,.014,.009,25);const J=[[at,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[at,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[nt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[$,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[Z,ot]of J){let O=Z;for(const[et,[tt,lt]]of ot.entries()){const mt=N(tt,lt,m(Q,.11,.195));Y(O,mt,.009-.0014*et,.006-.001*et,et===0?19:10);const vt=N(tt+.04,lt+m(Q,-.07,.054),m(Q,.2,.26));Y(mt,vt,.003,.001,12);const Mt=lt>1?5:3;for(let xt=0;xt<Mt;xt++){const wt=O.clone().lerp(mt,(xt+.5)/Mt),[ut]=X0(B,wt.x,wt.z),yt=N(ut+m(V,-.035,.075),Math.min(1.51,wt.y+m(V,-.108,.072)),m(V,.206,.312));Y(wt,yt,.003,.001,29)}O=mt}}for(let Z=0;Z<52;Z++){const ot=N(m(Q,1.42,1.95),.07,m(Q,.255,.36)),O=N(m(Q,1.16,2.17),m(Q,.24,.56),m(Q,.15,.56));Y(ot,O,.007,.002,23)}}{const q=Xt(228719),W=Xt(228759),U=new Is(1,2),B=U.getAttribute("position"),N=Z=>Math.sign(Z)*Math.pow(Math.abs(Z),.65);for(let Z=0;Z<B.count;Z++){const ot=N(B.getX(Z)),O=N(B.getY(Z)),et=N(B.getZ(Z)),[tt,lt]=pt(Ft,-1.014+.29*ot,-.952+.052*et),mt=.348-.045*ot+.014*Math.sin(7*ot+3*et);B.setXYZ(Z,tt,.052+(.5+.5*O)*(mt-.052),lt)}U.computeVertexNormals(),p.push(U);for(const[Z,ot]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let O=0;O<9;O++){const[et,tt]=pt(Ft,Z+m(q,-.021,.021),m(q,-.974,-.935)),lt=O%3-1,[mt,vt]=pt(Ft,Z+m(q,-.038,.043),-.948+lt*.047+m(q,-.013,.013)),Mt=ot+m(q,-.032,.023)-.022*Math.abs(lt);I(et,0,tt,mt,Mt,vt,.003,.001);for(let xt=0;xt<3;xt++)P0(h,mt,Mt,vt,m(q,.46,1.37),O*1.84+xt*2.14,m(q,-.49,.49),m(q,.029,.048),ie(q,2))}const Q=new bs,V=new ht,Y=new ht,H=new ht,$=new ht,nt=new ht,at=new go,J=Xt(228764);for(let Z=0;Z<B.count;Z+=3){Q.setFromAttributeAndIndices(B,Z,Z+1,Z+2).getNormal(Y);const ot=-Y.x*Ft.cx-Y.z*Ft.cz,O=Y.x*Ft.ax+Y.z*Ft.az,et=Math.max(.09,ot,-O,.87*Y.y),tt=Math.floor(5400*Math.sqrt(P)*Q.getArea()*et+W());for(let lt=0;lt<tt;lt++){V.lerpVectors(Q.a,Q.b,W()).lerp(Q.c,1-Math.sqrt(W()));const mt=V.y<.177;if(mt&&(V.y<.074||ot<.15))continue;const vt=mt?J:W;H.set(0,1,0),Math.abs(Y.y)>.95&&H.set(1,0,0),H.cross(Y).normalize().applyAxisAngle(Y,vt()*6.28).addScaledVector(Y,m(vt,.29,.96)).normalize(),$.crossVectors(H,Y).normalize().applyAxisAngle(H,m(vt,-.64,.64)),at.makeBasis($,H,nt.crossVectors($,H));const[Mt,xt]=X0(Ft,V.x,V.z),wt=Math.min(m(vt,.037,.059),.88*(Mt+1.356),.88*(-.818-xt)),ut=ie(vt,2).multiplyScalar(m(vt,.65,1.31)+.48*ce.smoothstep(V.y,.21,.39));ut.r*=1.23,ut.b*=.63,h.add(at.scale(nt.setScalar(wt)).setPosition(V),ut)}}}{const q=Xt(23582367),W=Xt(21962245),U=(ot,O,et)=>{const[tt,lt]=pt(Ft,ot,O);return new ht(tt,et,lt)},B=ot=>{Et(ot.map(([lt,mt,vt,Mt])=>{const[xt,wt]=X0(z0,...pt(Ft,lt,mt));return[xt,wt,vt,Mt]}),ma);const[O,et,tt]=ot[ot.length-1];return U(O,et,tt)},N=(ot,O,et,tt)=>I(ot.x,ot.y,ot.z,O.x,O.y,O.z,et,tt,ma);B([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=B([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),V=B([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),Y=B([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),H=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[Y,-1.13,1.09,3.22],[Y,-1.39,.82,3.435],[Y,-1.63,.51,3.43],[Y,-1.71,1.1,3.16],[Y,-1.89,.81,3.448],[V,-1.66,.56,2.81],[V,-1.93,.42,3.15],[V,-2.18,.59,3.01],[V,-2.12,.88,3.31],[V,-2.02,1.09,2.94],[V,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[Y,-1.66,.69,3.2],[V,-1.99,.59,3.3]],$=new ht;for(const[ot,O,et,tt]of H){const lt=U(O,et,tt);N(ot,lt,m(q,.009,.015),.006);for(let mt=0;mt<12;mt++){const vt=mt*2.4+m(q,-.44,.44),Mt=m(q,.072,.213),xt=ot.clone().lerp(lt,m(q,.26,.98)),wt=tt+m(q,-.12,.186),ut=Math.max(Math.min(wt,xt.y)<2.98?.444:.22,et+Mt*Math.cos(vt)),yt=U(O+Mt*Math.sin(vt),ut,wt);N(xt,yt,.004,.002);const St=ce.smoothstep(wt,2.68,3.49),Bt=Math.round(42*P);for(let Lt=0;Lt<Bt;Lt++){const Ct=Math.sqrt((Lt+W())/Bt);$.lerpVectors(xt,yt,Ct);const Ut=St*Ct,l0=ie(W,W()<.39+.61*Ut?2:1).multiplyScalar(m(W,.73,1.48)+Ut*1.17);l0.r*=1.05+.51*Ut,P0(h,$.x,$.y,$.z,m(W,.38,2.65)-.29*Ut,vt+2.4*Lt,W()*6.28,m(W,.05,.091),l0)}}}const nt=U(-1.64,.36,3.124),at=U(-1.48,-.05,3.018),J=U(-1.454,-.247,2.862);N(Y,nt,.014,.011),N(nt,at,.011,.009),N(at,J,.009,.008);const Z=Xt(21962248);for(const[ot,O,et,tt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const lt=U(ot,O,et);N(J,lt,.007,.004);for(let mt=0;mt<7;mt++){const vt=2.4*mt,Mt=J.clone().lerp(lt,m(Z,.31,.98)),xt=U(ot+tt*Math.cos(vt),O+.038*Math.sin(vt),et+m(Z,-.107,.073));N(Mt,xt,.003,.0015);const wt=Math.round(34*P);for(let ut=0;ut<wt;ut++){$.lerpVectors(Mt,xt,Math.sqrt((ut+Z())/wt));const yt=ie(Z,Z()<.39?2:1).multiplyScalar(m(Z,.73,1.48));P0(h,$.x,$.y,$.z,m(Z,.87,2.73),vt+ut*2.4,Z()*6.28,m(Z,.043,.079),yt)}}}}{const q=Xt(21962287),W=Xt(22872197),U=(J,Z,ot)=>{const[O,et]=pt(Ft,J,-ot);return new ht(O,Z,et)},B=(J,Z,ot,O)=>I(J.x,J.y,J.z,Z.x,Z.y,Z.z,ot,O),N=U(1.13,.31,.34),Q=U(1.19,1.39,.27),V=U(1.04,1.67,.236),Y=U(.82,2.08,.268);B(N,Q,.032,.022),B(Q,V,.022,.016),B(V,Y,.016,.011);const H=[[Y,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[Y,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[V,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[Y,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[Y,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[V,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[J,Z]of H){let ot=J;for(const[O,[et,tt]]of Z.entries()){const lt=U(et,tt,m(q,.295,.359));B(ot,lt,.011-.0015*O,.009-.0014*O);const mt=tt>2.3?10:4;for(let vt=0;vt<mt;vt++){const Mt=ot.clone().lerp(lt,(vt+.5)/mt),xt=U(et+m(q,-.018,.098),tt+m(q,Math.abs(et)<.46?-.01:-.075,.132),m(q,.326,.459));B(Mt,xt,.004,.0018);const wt=new ht;for(let yt=0;yt<Math.round(9*P);yt++)wt.lerpVectors(Mt,xt,W()),P0(h,wt.x,wt.y,wt.z,m(W,.42,2.41),yt*2.4,W()*6.28,m(W,.048,.103),ie(W,1));if(vt%4===0)continue;const ut=ls(W);for(let yt=0;yt<Math.round(13*P);yt++)wt.lerpVectors(Mt,xt,m(W,.42,1)),P0(v,wt.x,wt.y,wt.z,W()*6,W()*6,W()*6,m(W,.027,.059),ut.clone().multiplyScalar(m(W,.65,1.34)))}ot=lt}}const $=Xt(228741),nt=Xt(219641),at=[[Y,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[Y,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[V,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[V,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[Y,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[Y,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[Y,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[J,Z]of at){let ot=J;for(const[O,et]of Z){const tt=U(O,et,m($,.355,.452));B(ot,tt,ot===J?.016:.01,.007);for(let lt=0;lt<8;lt++){const mt=ot.clone().lerp(tt,(lt+.5)/8),[vt]=X0(Ft,mt.x,mt.z),Mt=m($,-.132,.205),xt=U(vt+m($,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,mt.y+Mt),m($,.367,.592));B(mt,xt,.004,.0015);const wt=new ht;for(let ut=0;ut<Math.round(24*P);ut++)wt.lerpVectors(mt,xt,nt()),P0(h,wt.x,wt.y,wt.z,m(nt,.32,2.7),ut*2.4,nt()*6,m(nt,.046,.091),ie(nt).multiplyScalar(m(nt,.86,1.72)));if($()<.17)for(let ut=0;ut<6;ut++)wt.lerpVectors(mt,xt,m(nt,.7,1)),P0(v,wt.x,wt.y,wt.z,nt()*6,nt()*6,nt()*6,m(nt,.026,.051),ls(nt))}ot=tt}}}{const q=Xt(22872196),W=new Is(1,7),U=W.getAttribute("position"),B=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<U.count;O++){const et=U.getX(O),tt=U.getY(O),lt=U.getZ(O),mt=.014*Math.sin(13*et+9*lt+8*tt),vt=B(tt),Mt=.068*Math.sin(5*et+1.7*lt)+.044*Math.cos(8*lt-3*et),xt=.86+.545*vt+(.5+.5*vt)*Mt,wt=ce.smoothstep(vt,-.96,-.08),ut=ce.smoothstep(xt,.427,.62),yt=ut*ce.smoothstep(et,-.14,.75),St=1.145+.125*wt+B(et)*(.47+.111*wt+mt-.055*vt*vt)+yt*(.269-.062*vt+.026*Math.cos(8*lt+4*tt)),Bt=-.56-.04*wt+B(lt)*(.291+.024*wt+mt-.052*vt*vt)-ut*(.042+.029*Math.max(0,-lt))-.026*yt,[Lt,Ct]=pt(Ft,St,Bt);U.setXYZ(O,Lt,xt,Ct)}W.computeVertexNormals(),p.push(W);const N=new ht,Q=new ht,V=O=>{const et=3*Math.floor(O()*U.count/3);N.fromBufferAttribute(U,et).lerp(Q.fromBufferAttribute(U,et+1),O()),N.lerp(Q.fromBufferAttribute(U,et+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*P);O++){if(V(q),N.y<.522)continue;const et=ce.smoothstep(N.y,.34,1.4),tt=ie(q,2).multiplyScalar(m(q,.75,1.46)+et*.69);P0(h,N.x,N.y,N.z,m(q,.12,2.36),O*2.4,q()*6.28,m(q,.052,.082),tt)}const Y=Xt(22872143),H=Xt(21962328);for(let O=0;O<38;O++){const et=.783+.835*(O+Y())/38,tt=.303*ce.smoothstep(et,1.4,1.61),lt=.815+.0635*Math.floor(O/3),mt=-.81-.079*(lt-.775),[vt,Mt]=pt(Ft,lt,mt),[xt,wt]=pt(Ft,lt+.018*Math.sin(31*lt),mt-.019),ut=.453+.012*Math.sin(22*lt);O%3===0&&I(vt,.349,Mt,xt,ut,wt,.009,.006);const yt=et+tt+m(Y,-.07,.117),[St,Bt]=pt(Ft,yt,m(Y,-.968,-.922)),Lt=m(Y,.524,.736),Ct=-1.04-.18*ce.smoothstep(et,.82,1.58)+.265*ce.smoothstep(et+tt,1.4,1.54),[Ut,l0]=pt(Ft,et+tt+m(H,-.055,.05),Ct+m(H,.008,.083)),t0=m(H,.465,.505);I(xt,ut,wt,Ut,t0,l0,.004,.003),I(Ut,t0,l0,St,Lt,Bt,.003,.002);for(let j0=0;j0<Math.round(37*P);j0++){const Q0=Y(),b0=ie(Y,Y()<.44?2:0).multiplyScalar(m(Y,.82,1.51)),V0=Q0<.43?Q0/.43:(1-Q0)/.57,q0=t0+V0*((Q0<.43?ut:Lt)-t0);P0(u,Ut+V0*((Q0<.43?xt:St)-Ut),q0,l0+V0*((Q0<.43?wt:Bt)-l0),m(Y,.31,2.24),j0*2.4,Y()*6,Math.min(.82*(q0-.425),m(Y,.043,.079)),b0)}}const $=Xt(25402196),nt=Xt(21962286);for(let O=0;O<340;O++){V(nt);const[et,tt]=X0(Ft,N.x,N.z);if(N.y<.76||et>.89||tt>-.51)continue;const[lt,mt]=pt(Ft,Math.max(.592,et-m(nt,.08,.175)),tt-.066),vt=N.y+m(nt,-.018,.131);I(N.x,N.y,N.z,lt,vt,mt,.005,.002);for(let Mt=0;Mt<Math.round(15*P);Mt++){const xt=nt();P0(u,N.x+(lt-N.x)*xt,N.y+(vt-N.y)*xt,N.z+(mt-N.z)*xt,m(nt,.27,2.1),Mt*2.4,nt()*6,m(nt,.045,.073),ie(nt,2))}if(O%2)for(let Mt=0;Mt<5;Mt++)P0(u,lt,vt,mt,nt()*6,Mt*2.4,nt()*6,m(nt,.023,.045),ie($,2))}const at=Xt(21962327);for(let O=0;O<192;O++){V(at);const[et,tt]=X0(Ft,N.x,N.z);if(N.y<.55||tt>-.77&&N.y<1.25)continue;const[lt,mt]=pt(Ft,et+m(at,-.024,.024),Math.max(-1.023,tt-(tt<-.77?.044:.016))),vt=N.y+m(at,.012,.061);I(N.x,N.y,N.z,lt,vt,mt,.004,.002);const Mt=3+Math.floor(at()*4),xt=tt<-.83&&et>.89&&vt>.77&&vt<1.24&&(et>1.58||O%2===0),wt=Math.abs(et-.85)<.035&&vt>1.3&&vt<1.4&&tt>-.86&&tt<-.68||Math.abs(et-1.71)<.08&&vt>1.37&&tt>-.8&&tt<-.71;for(let ut=0;ut<Mt;ut++){const yt=m(at,.68,1.25),St=xt?new M0(.49*yt,.63*yt,.99*yt):ie($,2).multiplyScalar(yt);wt&&St.setRGB(.42*yt,.56*yt,.95*yt),P0(xt?d:u,lt,vt,mt,m(at,.15,2.45),ut*2.4+O,at()*6.28,m(at,.021,.044),St)}}const J=Xt(22872146),Z=new Kl,ot=new bs;Z.direction.set(Ft.cx,0,Ft.cz);for(const[O,et]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[tt,lt]=pt(Ft,O+m(J,-.036,.051),-1.12);Z.origin.set(tt,et-.052,lt);let mt=1/0;for(let wt=0;wt<U.count;wt+=3)ot.setFromAttributeAndIndices(U,wt,wt+1,wt+2),Z.intersectTriangle(ot.a,ot.b,ot.c,!1,Q)&&(mt=Math.min(mt,Q.distanceTo(Z.origin)));if(!Number.isFinite(mt))continue;Z.at(mt,N);const[vt,Mt]=pt(Ft,O,m(J,-1.026,-1.011));I(N.x,N.y,N.z,vt,et,Mt,.0038,.002);for(let wt=0;wt<8;wt++){const ut=(wt+J())*.096,yt=ie(J,2).multiplyScalar(m(J,.83,1.38));P0(u,N.x+ut*(vt-N.x),N.y+ut*(et-N.y),N.z+ut*(Mt-N.z),m(J,.33,2.18),wt*2.4,J()*6,m(J,.029,.046),yt)}const xt=4+Math.floor(4*J());for(let wt=0;wt<xt;wt++){const ut=2.4*wt,yt=.025*Math.sqrt(wt/xt),[St,Bt]=pt(Ft,O+yt*Math.cos(ut),-1.036),Lt=et+yt*Math.sin(ut);I(vt,et,Mt,St,Lt,Bt,.0016,.001);const Ct=m(J,.89,1.38);P0(d,St,Lt,Bt,m(J,.69,1.84),m(J,-.43,1.44),ut,m(J,.016,.027),new M0(.46*Ct,.61*Ct,1.04*Ct))}}}const ri=new Is(1,4);{const q=Ft,W=Xt(21962287),U=Xt(2287591),B=ri,N=B.getAttribute("position"),Q=O=>Math.sign(O)*Math.pow(Math.abs(O),.66);for(let O=0;O<N.count;O++){const et=N.getX(O),tt=N.getY(O),lt=N.getZ(O),mt=.018*Math.sin(7*et+9*lt+5*tt),vt=1-.24*ce.smoothstep(tt,-.36,.91),[Mt,xt]=pt(q,-1-.035*tt+Q(et)*(.251+mt)*vt,-.43+Q(lt)*(.134+mt)*vt);N.setXYZ(O,Mt,.815+Q(tt)*(.462+mt)-.044*et+.028*lt,xt)}B.computeVertexNormals(),p.push(B);const V=B.getAttribute("normal"),Y=new ht,H=new ht,$=new ht,nt=new ht,at=new ht,J=new ht,Z=new go,ot=new bs;for(let O=0;O<N.count;O+=3){ot.setFromAttributeAndIndices(N,O,O+1,O+2),$.fromBufferAttribute(V,O);const et=-$.x*q.cx-$.z*q.cz,tt=.18+.82*ce.smoothstep(et,-.45,.68),lt=Math.floor(ot.getArea()*tt*2950*Math.sqrt(P)+W());for(let mt=0;mt<lt;mt++){if(Y.lerpVectors(ot.a,ot.b,W()).lerp(ot.c,1-Math.sqrt(W())),Y.y<.458)continue;nt.set(0,1,0),Math.abs($.y)>.94&&nt.set(1,0,0),nt.cross($).normalize().applyAxisAngle($,W()*Math.PI);const vt=ce.smoothstep(Y.y+m(W,-.108,.108),.68,1.32),Mt=ce.smoothstep(.55*$.y+.36*et+m(U,-.42,.42),-.25,.93),xt=ie(W,2).multiplyScalar(m(W,.58,1.12)+.72*Mt+.19*vt);xt.r*=1.08+.34*Mt,xt.b*=.61,Y.y>1.17&&W()<.1&&xt.setRGB(.37,.13,.036);for(const wt of[-1,1]){at.copy(nt).multiplyScalar(wt).applyAxisAngle($,m(U,-.51,.51)).addScaledVector($,m(W,.26,1.08)),at.y+=m(W,-.27,.31)+.54*vt,at.normalize(),J.crossVectors(at,$).normalize().applyAxisAngle(at,m(W,-.78,.78)),Z.makeBasis(J,at,H.crossVectors(J,at));const ut=m(W,.03,.051+.007*vt)*(.93+.18*Mt)*ce.smoothstep(Y.y,.39,.49);Z.scale(H.set(ut*m(U,.68,1.05),ut,ut)).setPosition(Y),u.add(Z,xt.clone().multiplyScalar(m(W,.64,1.26)))}}}}if(ft){const q=ft.getAttribute("position"),W=new ht,U=new ht,B=new bs,N=new ht,Q=new ht,V=new ht,Y=new go,H=Xt(246422651);for(let $=0;$<q.count;$+=3){B.setFromAttributeAndIndices(q,$,$+1,$+2).getNormal(U);const nt=U.x*pe.cx+U.z*pe.cz,at=U.x*pe.ax+U.z*pe.az,J=Math.floor(2380*Math.sqrt(P)*B.getArea()*Math.max(at,nt,U.y,0)+H());for(let Z=0;Z<J;Z++){W.lerpVectors(B.a,B.b,H()).lerp(B.c,1-Math.sqrt(H()));const[ot,O]=X0(pe,W.x,W.z);if(W.y<.164||O<-1.666||ot<-3.627)continue;const et=ie(H,2).multiplyScalar(m(H,1.05,1.84)+.39*Math.max(0,U.y));et.r*=1.23,et.b*=.78,N.set(0,1,0),Math.abs(U.y)>.94&&N.set(1,0,0),N.cross(U).normalize().applyAxisAngle(U,H()*6.28).addScaledVector(U,m(H,.25,.98)).normalize(),Q.crossVectors(N,U).normalize().applyAxisAngle(N,m(H,-.63,.63)),Y.makeBasis(Q,N,V.crossVectors(Q,N));const tt=Math.min(m(H,.059,.094),.88*(-O-.944));u.add(Y.scale(V.set(1.18*tt,tt,tt)).setPosition(W),et)}}}{const q=ri.getAttribute("position"),W=Xt(23272287),U=new bs,B=new ht,N=new ht,Q=new ht,V=new ht,Y=new ht,H=new go;for(let $=0;$<q.count;$+=3){if(U.setFromAttributeAndIndices(q,$,$+1,$+2).getNormal(N),Math.min(U.a.y,U.b.y,U.c.y)>.52)continue;const nt=Math.floor(5100*Math.sqrt(P)*U.getArea()+W());for(let at=0;at<nt;at++){if(B.lerpVectors(U.a,U.b,W()).lerp(U.c,1-Math.sqrt(W())),B.y<.405||B.y>.52)continue;const[J,Z]=X0(Ft,B.x,B.z);if(Z>-.35)continue;const ot=Math.min(m(W,.049,.086),.78*(B.y-.388),.8*Math.min(J+1.37,-.63-J,Z+.67,-.19-Z));if(ot<.015)continue;const O=ie(W,2).multiplyScalar(m(W,.95,1.65));O.r*=1.23,O.b*=.65,Q.set(0,1,0).cross(N).normalize().applyAxisAngle(N,W()*6.28).addScaledVector(N,m(W,.33,1.26)),Q.y+=.41,Q.normalize(),V.crossVectors(Q,N).normalize().applyAxisAngle(Q,m(W,-.61,.61)),H.makeBasis(V,Q,Y.crossVectors(V,Q)),u.add(H.scale(Y.set(ot*1.12,ot,ot)).setPosition(B),O)}}}if(d0){const q=k1.walls.find(at=>at.id===gn.sign.wall),[W,U]=q.points,B=Ge(W,[U[0]-W[0],U[1]-W[1]]),N=q.height+.065,Q=(at,J,Z)=>{const[ot,O]=pt(B,at,J);return new ht(ot,N+Z,O)},V=(at,J,Z,ot)=>I(at.x,at.y,at.z,J.x,J.y,J.z,Z,ot),Y=Q(.74,.34,.166);V(d0,Y,.047,.029);const H=Xt(23282464),$=Xt(24642540),nt=new ht;for(let at=0;at<8;at++){const J=.448+.134*at,Z=.108+.111*Math.sin(at*.44)+m(H,-.043,.041),ot=Q(J,m(H,.043,.147),Z);V(Y,ot,.016,.007);for(let O=0;O<10;O++){const et=O*2.4+m(H,-.52,.52),tt=m(H,-.11,.191),lt=Q(J+.118*Math.sin(et),-.066+.137*Math.cos(et),Math.max(.089,Z+tt));V(ot,lt,.004,.0018);const mt=tt>.058&&H()<.21,vt=Math.round(15*P);for(let Mt=0;Mt<vt;Mt++){const xt=Math.sqrt((Mt+$())/vt);nt.lerpVectors(ot,lt,xt);const wt=ie($,2).multiplyScalar(m($,.75,1.49)*(.74+.53*xt));wt.r*=1.48,mt&&xt>.82&&wt.setRGB(.43,.083,.035);const ut=Math.min(.84*(nt.y-N),m($,.061,.1)*Math.sqrt(.5/P));P0(u,nt.x,nt.y,nt.z,m($,.29,2.22),et+2.4*Mt,m($,-.9,.9),ut,wt)}}}}{const q=Xt(29742363),W=Xt(22012972),U=(et,tt,lt)=>{const[mt,vt]=pt(W0,et,tt);return new ht(mt,lt,vt)},B=(et,tt)=>et+tt>2.45&&et-tt<4.27||et+tt>6.31&&et-tt<8.11,N=new ht,Q=Math.round(6+7*P);for(const et of zc){const tt=et>6?.713:et<3?.69:.644;for(const lt of[-.3,0,.3]){const mt=et+lt,vt=B(mt,.32)?.968:1.015,Mt=U(mt,vt,.316),xt=U(mt,vt,m(q,.363,.384)),wt=U(mt+m(q,-.033,.033),vt,m(q,.495,.527));I(Mt.x,Mt.y,Mt.z,xt.x,xt.y,xt.z,.015,.012),I(xt.x,xt.y,xt.z,wt.x,wt.y,wt.z,.012,.007);const ut=m(q,.83,1.27),yt=tt+m(q,-.018,.023)+(mt>7.59?.084:0);for(const[St,Bt,Lt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[yt,.975,2]]){const Ct=St<.48?xt:wt;for(const Ut of[-.154,-.052,.052,.154]){const l0=mt+Ut+m(q,-.022,.022),t0=U(l0,Bt+m(q,-.014,.014),St+m(q,-1,1)*(Lt?.031:.008));I(Ct.x,Ct.y,Ct.z,t0.x,t0.y,t0.z,.0045,.0017);const j0=W()*Math.PI*2;for(let Q0=0;Q0<Q;Q0++){N.lerpVectors(Ct,t0,m(W,.59,1));const[b0,V0]=X0(W0,N.x,N.z),h0=B(b0,.17)?Bt>1.1?.498-N.y:1.111-V0:1.34-V0,_0=.89*Math.min(V0-.797,h0),R0=m(W,.095,.133)*Math.pow(.5/P,.27),me=ie(W,2).multiplyScalar(ut*(.77+.21*Lt)*m(W,.78,1.33));me.r*=1.27;const $0=Lt?m(W,.61,1.98)-.14*Lt:m(W,.62,1.69);P0(u,N.x,N.y,N.z,$0,j0+Q0*2.4,m(W,-.44,.44),Math.min(R0,_0,(N.y-.322)*(Lt?2.35:4.45)),me)}}}}}const V=(et,tt,lt,mt,vt)=>{const Mt=U(tt,lt,mt);return I(et.x,et.y,et.z,Mt.x,Mt.y,Mt.z,vt,vt*.72),Mt},Y=Xt(31722974),H=Xt(31712363),$=(et,tt,lt,mt,vt)=>{const Mt=V(et,tt,lt,mt,.014);for(let xt=0;xt<10;xt++){const wt=et.clone().lerp(Mt,m(Y,.44,1)),[ut,yt]=X0(W0,wt.x,wt.z),St=xt*2.4+m(Y,-.4,.4),Bt=V(wt,ut+Math.cos(St)*vt,ce.clamp(yt+Math.sin(St)*.096,.948,B(ut,.32)?.961:1.159),wt.y+m(Y,-.09,.155),.004),Lt=Bt.y>1.41&&H()<.33,Ct=m(H,.109,.151)*(Lt?.82:1),Ut=m(H,.69,1.22),l0=7+Math.round(2*P);for(let t0=0;t0<l0;t0++){const j0=St+(t0+m(H,-.17,.17))*Math.PI*2/l0,Q0=Lt?ie(H,2).multiplyScalar(1.63):new M0(.039,.095,.058);Q0.multiplyScalar(Ut*m(H,.78,1.25));const b0=m(H,1.05,2.07)-(Lt?.54:0);P0(g,Bt.x,Bt.y,Bt.z,b0,j0,m(H,-.19,.19),Ct*m(H,.81,1),Q0)}}},nt=V(U(5.773,1.144,.316),5.773,1.144,.64,.047),at=V(nt,6.045,.942,.918,.037),J=V(at,5.893,1.104,1.18,.028),Z=V(J,5.985,1.077,1.57,.022),ot=V(at,6.264,.96,1.21,.025),O=V(ot,6.372,.951,1.568,.019);$(nt,5.59,1.079,.844,.134),$(at,5.648,1.04,.939,.121),$(J,5.664,1.096,1.369,.134),$(Z,5.728,1.109,1.765,.134),$(Z,6.111,1.026,1.685,.143),$(O,6.243,.954,1.831,.132),$(O,6.521,.958,1.725,.135),$(ot,6.495,.948,1.324,.127),$(ot,6.124,1.022,1.323,.141)}w0();for(const q of C0)q();const ii=(q,W)=>Math.hypot(q-8.34,W-1.78)-.28,$c=(q,W)=>q-6.46-.75*Math.max(0,W-2.4);(()=>{const q=Xt(3170755),W=Xt(3170756),U=(H,$,nt)=>{const[at,J]=pt(W0,-H,$);return new ht(at,nt,J)},B=(H,$,nt)=>(I(H.x,H.y,H.z,$.x,$.y,$.z,nt,nt*.43),$),N=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],Q=Xt(3170180),V=Xt(3169075),Y=new ht;for(const[H,$,nt]of N){const at=$>2.2,J=B(U(H,$,-.009),U(H,$,nt*.21),.008),Z=q()*Math.PI*2,ot=q()>.45,O=(et,tt)=>Math.min(tt-1.185-.038*et,$c(et,tt)*.8,ii(et,tt),3.36-tt,8.78-et,at?tt-2.09:Math.hypot(7.28-et,Math.max(0,1.66-tt))-.255);for(let et=0;et<12;et++){const tt=Z+et*2.4,lt=m(V,.145,.224),mt=H+Math.cos(tt)*lt,vt=$+Math.sin(tt)*lt;if(O(mt,vt)<.044)continue;const Mt=B(J,U(.38*H+.62*mt,.38*$+.62*vt,nt*m(V,.28,.56)),.005),xt=B(Mt,U(mt,vt,m(V,.016,.082)),.003),wt=Math.ceil(12*Math.sqrt(P));for(let ut=0;ut<wt;ut++){Y.lerpVectors(Mt,xt,(ut+V())/wt);const[yt,St]=X0(W0,Y.x,Y.z),Bt=Math.min(.85*O(-yt,St),Y.y+.024,m(V,.072,.127));if(Bt<.023)continue;const Lt=ie(V,2).multiplyScalar(m(V,.36,.73));Lt.g*=.79,P0(g,Y.x,Y.y,Y.z,m(V,.75,2.61),tt+ut*2.4,V()-.5,Bt,Lt)}}for(let et=0;et<10;et++){const tt=Z+et*2.4,lt=H<7&&$<1.68&&et%3===1,mt=m(q,.128,.215)+(lt?.058:0),vt=H+mt*Math.cos(tt),Mt=Math.max(6.53,at?vt:Math.min(lt?7.012:6.964,vt)),xt=Math.max(at?2.17:1.221+.038*Mt,$+mt*Math.sin(tt));if(ii(Mt,xt)<.087||$c(Mt,xt)<.095)continue;const wt=et%3!==0,ut=nt*m(q,wt?.84:.34,wt?1.09:.71)+(wt?.031:0),yt=B(J,U(Mt,xt,ut),.0036);for(let St=0;St<13;St++){Y.lerpVectors(J,yt,m(W,.19,wt?.93:.99));const[Bt,Lt]=X0(W0,Y.x,Y.z),Ct=Math.min(O(-Bt,Lt),Y.y);if(Ct<=.018)continue;const Ut=ie(W,1).multiplyScalar(m(W,.81,1.54));Ut.r*=1.61,Ut.g*=.81,Ut.b*=1.22,P0(g,Y.x,Y.y,Y.z,m(W,.51,2.13),tt+St*2.4,m(W,-.65,.65),Math.min(.86*Ct,m(W,.082,.143)),Ut)}if(W()<(wt?ot?.97:.82:.45)){const St=(ot?new M0(1.35,.238,1.34):new M0(.89,.104,.91)).multiplyScalar(m(W,.78,1.04)),Bt=m(W,.024,.037);P0(d,yt.x,yt.y,yt.z,m(W,.12,.66),tt,m(W,-.46,.46),Bt,St.clone().multiplyScalar(.31));for(let Lt=0;Lt<4;Lt++){const Ct=tt+1.57*Lt,Ut=Bt*.44,l0=ce.smoothstep(Math.cos(Ct+3*Mt-2*xt),.12,.92),t0=St.clone().lerp(new M0(1.92,.94,1.72),.86*l0);P0(d,yt.x+Ut*Math.sin(Ct),yt.y+.011,yt.z+Ut*Math.cos(Ct),m(Q,.41,1.19),Ct,.25,Bt*.66,t0.multiplyScalar(m(Q,.76,1.35)))}(lt||et%4===1)&&Q()>.29&&(Y.lerpVectors(J,yt,m(Q,.68,.83)),P0(d,Y.x,Y.y,Y.z,m(Q,.21,.73),tt,.35,m(Q,.022,.034),St.clone().multiplyScalar(.68)))}}}})();{const q=Xt(31692207);for(const[W,U,B]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[N,Q]=pt(W0,-W,U);I(N,-.018,Q,N,.11,Q,.083,.062);for(let V=0;V<33;V++){const Y=V/32,H=Y*1.42+m(q,.12,.24),$=V*2.4,nt=W0.cx*Math.sin($)+W0.cz*Math.cos($),at=-W0.ax*Math.sin($)-W0.az*Math.cos($),J=Math.min(nt<0?(U-2.13)/-nt:1,at<.75*Math.max(nt,0)?$c(W,U)/(.75*Math.max(nt,0)-at):1),Z=Math.min(B*m(q,.81,1.06),J*.81);js.set(H,$,m(q,-.24,.24),"YXZ"),zo.compose(hs.set(N,.104-.06*Y,Q),Bs.setFromEuler(js),Bo.set(Z*1.94,Z,Z));const ot=new M0(.126,.227,.181).lerp(new M0(.095,.12,.048),Y**3);f.add(zo,ot.multiplyScalar(m(q,.68,1.34)))}}}{const q=Xt(220654),W=Xt(220454),U=(Y,H,$)=>(I(Y.x,Y.y,Y.z,H.x,H.y,H.z,$,$*.5),H),B=new ht,N=(Y,H,$=!1,nt=1)=>{U(Y,H,.004);const at=W()*Math.PI*2,J=Math.ceil(5*Math.sqrt(P));for(let Z=0;Z<J;Z++){B.lerpVectors(Y,H,(Z+.55)/J);for(let ot=0;ot<3;ot++){const O=ie(W,2).multiplyScalar(nt*m(W,.86,1.48));O.r*=1.18,P0(h,B.x,B.y,B.z,m(W,.51,1.83),at+2.094*ot+1.04*Z,m(W,-.54,.54),m(W,.075,.138),O)}}if($){const Z=new M0(.85,.046,.068);for(let ot=0;ot<4;ot++)B.lerpVectors(Y,H,1-.053*ot),P0(d,B.x,B.y,B.z,m(W,.4,1.6),at+2.4*ot,.18,m(W,.023,.035),Z.clone().multiplyScalar(m(W,.81,1.25)))}},{inset:Q,height:V=.9}=tc;for(const Y of tc.edges){const{len:H,point:$}=dn[Y],nt=H-(Y===2?.7:Y===8?1.06:.18);for(let at=Y===4?.7:.25;at<nt;at+=m(q,.12,.28)){const[J,Z]=$(at,Q+m(q,-.16,.16)),ot=new ht(J,Vo+V-.17,Z),O=Y===6?H-at:Y===7?at:2,et=.27+.73*ce.smoothstep(O,.17,.98),tt=(Y===2&&at>.52?.26:.15)*q(),lt=U(ot,ot.clone().add(new ht(.03,(.16+tt)*et,.01)),.009);for(let mt=0;mt<6;mt++){const vt=mt*2.4+at,Mt=mt%2===0,xt=Mt?ot.clone().lerp(lt,.26+.1*mt):lt,wt=xt.clone().add(new ht(.13*Math.cos(vt),(m(q,.04,.19)+(Mt?.06:0))*et,.13*Math.sin(vt)));N(xt,wt,!1,Mt?.66:.93)}}}for(const Y of $o.shrubs){if(Y.kind!=="oleander")continue;const[H,$]=Y.at,nt=Y.scale,at=new ht(H,Vo-.02,$);for(let J=0;J<11;J++){const Z=J*2.4,ot=nt*m(q,.06,.36),O=U(at,new ht(H+ot*Math.cos(Z),Vo+nt*m(q,.89,1.33),$+ot*Math.sin(Z)),.017);L(O.x,O.y,O.z,.16*nt,1.15);for(let et=0;et<12;et++){const tt=Z+et*2.4,lt=nt*m(q,.09,.27),mt=O.clone().add(new ht(lt*Math.cos(tt),nt*m(q,.05,.3),lt*Math.sin(tt)));N(O,mt,q()<.14)}}}for(const Y of[2,4]){const{point:H,len:$}=dn[Y],nt=Xt(220600+Y),at=(J,Z,ot)=>{const[O,et]=H(Y===2?$-J:J,Q+Z);return new ht(O,Vo+ot,et)};for(let J=0;J<15;J++){const Z=J*2.4,ot=.2+.046*J,O=U(at(.62,0,ot-.09),at(.5,.14*Math.sin(Z),ot+.052),.008);for(let et=0;et<6;et++){const tt=ot+m(nt,.08,.23);N(O,at(m(nt,.43,.55),m(nt,-.21,.21),tt))}}}}{const q=Xt(22060409),W=Xt(22060410),U=(xt,wt,ut,yt)=>{const[St,Bt]=dn[xt].point(wt,ut);return new ht(St,Vo+yt,Bt)},B=(xt,wt,ut)=>(I(xt.x,xt.y,xt.z,wt.x,wt.y,wt.z,ut,ut*.65),wt),N=new M0(.75,.031,.038),Q=new M0(.51,.57,.96),V=(xt,wt,ut,yt,St)=>{B(xt,wt,.0045);const Bt=Math.ceil(5*Math.sqrt(P)),Lt=new ht,Ct=ie(W,W()<.55?2:1).multiplyScalar(m(W,.79,1.46));Ct.r*=1.31,Ct.g*=.77;for(let Ut=0;Ut<Bt;Ut++){Lt.lerpVectors(xt,wt,(Ut+.7)/Bt);for(const l0 of[-1,1])P0(u,Lt.x,Lt.y,Lt.z,yt+m(W,-.46,.46),ut+l0*m(W,.31,1.22),m(W,-.55,.55),m(W,.068,.099),Ct.clone().multiplyScalar(m(W,.83,1.32)));St&&Ut>=Bt-3&&P0(d,Lt.x,Lt.y,Lt.z,m(W,.64,1.66),ut+m(W,-1.3,1.3),Ut*1.4,m(W,.025,.046),St)}};for(const[xt,wt,ut]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:yt,dz:St}=dn[xt],Bt=Math.atan2(-St,yt),Lt=U(xt,wt,.43,m(q,.27,.51)),Ct=B(Lt,U(xt,wt,.075,m(q,.213,.285)),.011),Ut=m(q,-.074,.074),l0=B(Ct,U(xt,wt+Ut,-.104,.182),.008);for(const t0 of[-1,0,1]){const j0=wt+Ut+t0*m(q,.062,.126),Q0=.06+ut+(t0===0?0:m(q,.015,.074));V(l0,U(xt,j0,-.15,Q0),Bt+t0*.75,m(q,1.43,2.46)+(.075-ut)*4)}}const Y=$o.shrubs.find(xt=>xt.id==="np-terrace-oleander-1"),[H,$]=Y.at,nt=Xt(22061125),at=new ht(H,Vo-.02,$);for(let xt=0;xt<11;xt++){const wt=xt*2.4,ut=m(nt,.1,.355),yt=m(nt,1.31,1.87),St=(Ut,l0)=>new ht(H+Ut*Math.cos(wt),Vo+l0,$+Ut*Math.sin(wt)),Bt=B(at,St(ut*.45,.79),.023),Lt=B(Bt,St(ut,yt-.3),.015),Ct=B(Lt,St(ut*.91,yt),.009);for(let Ut=0;Ut<12;Ut++){const l0=Lt.clone().lerp(Ct,Ut/11),t0=wt+Ut*2.4,j0=m(nt,.1,.207),Q0=l0.clone().add(new ht(j0*Math.cos(t0),m(nt,.033,.208),j0*Math.sin(t0)));V(l0,Q0,Math.PI/2-t0,m(nt,.46,1.53),Ut>5&&nt()<.26?N:void 0)}}const J=dn[16],Z=Math.atan2(J.dz,-J.dx),ot=(xt,wt,ut=.32)=>U(16,J.len+xt,ut,wt);let O=ot(.37,-.02);const et=Xt(22060438);for(let xt=1;xt<=11;xt++){const wt=1.91*(xt+m(et,-.23,.16))/11,ut=O;O=B(ut,ot(.37+.063*Math.sin(xt*1.6),wt),.026-.0014*xt);for(let yt=0;yt<5;yt++){const St=(xt*5+yt)*2.4,Bt=m(et,.68,1),Lt=ut.clone().lerp(O,m(et,.08,.97)),Ct=.37+.215*Bt*Math.cos(St),Ut=.39+.133*Bt*Math.sin(St),l0=Math.min(1.95,Lt.y-Vo+m(et,.06,.26)),t0=ot(Ct,l0,Ut);V(Lt,t0,Z+St,.81);for(const j0 of[-1,1]){const Q0=ot(Ct+j0*m(et,.036,.084),Math.min(2.04,l0+m(et,-.075,.174)),Ut+m(et,-.035,.047));V(t0,Q0,Z+St+j0*.83,m(et,.48,1.88),xt>3&&et()<.44?Q:void 0)}}}for(let xt=1;xt<=9;xt++){const wt=.37-.16*xt;O=B(O,ot(wt,2.025+.024*Math.sin(xt)),.011);for(let ut=0;ut<5;ut++){const yt=ot(wt+m(q,-.11,.08),m(q,1.78,2.04),m(q,.285,.47));V(O,yt,Z+m(q,-1.51,1.51),2.16,q()<.24?Q:void 0)}}const tt=Xt(22060960),lt=Xt(22060961),mt=ot(.54,-.025,.59),vt=new M0(.93,.92,.92);for(const[xt,wt,ut,yt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=B(mt,ot(xt,wt,ut),.012+.018*yt);L(St.x,St.y,St.z,yt*.72,1.23);const Bt=m(tt,-.087,.085);for(let Lt=0;Lt<17;Lt++){const Ct=Lt*2.4+wt*7,Ut=m(tt,-.6,1),l0=yt*Math.sqrt(1-Ut*Ut)*m(tt,1.04,1.38),t0=ot(xt+l0*Math.cos(Ct)+Bt*Ut,wt+yt*Ut*1.38,ut+l0*Math.sin(Ct)),j0=wt>.36&&tt()<(wt>1?.64:.29);if(V(St,t0,Z+Ct,m(tt,.48,1.54),j0?tt()<.35?vt:Q:void 0),j0&&Ut>-.35){const Q0=t0.clone().sub(St).normalize(),b0=lt()<.42?4:2;for(let V0=0;V0<b0;V0++){const q0=Ct+V0*2.4,h0=t0.clone().addScaledVector(Q0,m(lt,.024,.041));h0.x+=.021*Math.cos(q0),h0.z+=.021*Math.sin(q0),h0.y+=m(lt,-.012,.012),B(t0,h0,.0018),P0(d,h0.x,h0.y,h0.z,m(lt,.62,1.63),q0,m(lt,-.55,.55),m(lt,.028,.042),lt()<.49?vt:Q)}}}}const Mt=Xt(22040670);for(const{joint:xt,side:wt,node:ut}of ne){const yt=xt.y>3.81,St=xt.y<2.87,Bt=wt<0?.024:-.114,Lt=B(xt,ut(Bt,xt.y+.063,.28),.013);if(yt||St){const Ct=B(Lt,ut(.16,xt.y+.034,.47),.009),Ut=yt?.134:.107;L(Ct.x,Ct.y,Ct.z,Ut,.92);for(let l0=0;l0<19;l0++){const t0=l0*2.4,j0=ut(.21+.162*Math.cos(t0),xt.y+m(Mt,-.034,.144),.52+.172*Math.sin(t0));V(Ct,j0,t0,m(Mt,.5,1.79))}}for(let Ct=0;Ct<12;Ct++){const Ut=m(Mt,-.052,.207),l0=yt||St?m(Mt,.064,.42):Bt+m(Mt,-.032,.022),t0=ut(l0,xt.y+Ut,m(Mt,.35,.62));B(Lt,t0,.005);const j0=Math.ceil(8*Math.sqrt(P)),Q0=(yt||xt.y>3.46||St)&&Mt()<(yt?.72:.28),b0=Ct*2.4;for(let V0=0;V0<j0;V0++){const q0=Lt.clone().lerp(t0,(V0+.72)/j0);P0(u,q0.x,q0.y,q0.z,m(W,.48,1.91),b0+2.4*V0,m(W,-.63,.63),m(W,.058,.088),ie(W,1)),V0%2===0&&P0(u,q0.x,q0.y,q0.z,m(W,.9,2.19),b0+2.4*V0+Math.PI,m(W,-.55,.55),m(W,.059,.087),ie(W,2)),Q0&&V0>=j0-3&&P0(v,q0.x,q0.y,q0.z,W()*6,b0+2.4*V0,W()*6,m(W,.04,.059),ls(W))}}}}const li=new Io(Ue.geo,t.leaves),hi=new Io(Ue.geo,t.leaves),fi=new Io(Nf(),t.bracts,!1),V1=new Io(new Is(1),t.bracts,!1),zl=(q,W,U,B)=>{const N=new en().setFromEuler(new p2(W,U,0,"YXZ")),Q=q.x*11+q.z*7,V=(Y,H,$,nt,at,J,Z,ot,O)=>{hs.set(H,$,nt).multiplyScalar(B).applyQuaternion(N).add(q),Bs.setFromAxisAngle(Bo.set(0,1,0),at).premultiply(N),Y.add(zo.compose(hs,Bs,Bo.set(J,Z,ot).multiplyScalar(B)),O)};V(d,0,.11,0,Q,.29,.2,.29,new M0(.187,.004,.018));for(let Y=0;Y<5;Y++){const H=Q+Y*Math.PI*2/5,$=Math.sin(3*H);V(fi,0,0,0,H,.953+.047*$,.95+.21*Math.cos(H),.98+.063*$,new M0(.8,.017,.032).multiplyScalar(.93+.21*$))}V(V1,0,.016,0,0,.143,.097,.143,new M0(.18,.003,.012)),V(V1,0,.397,0,0,.046,.47,.046,new M0(.97,.12,.043));for(let Y=0;Y<12;Y++){const H=Q+Y*2.4;V(V1,.053*Math.sin(H),.52+Y*.021,.053*Math.cos(H),H,.042,.049,.055,Y>9?new M0(1.26,.13,.034):new M0(1.42,.77,.088))}};for(const[q,W]of _1.entries()){const U=Xt(31692207+q),B=Xt(22073169+q),N=Xt(31691701+q),Q=Xt(3169123+q),V=new ht,Y=new ht,H=new ht,$=W.map(([St,Bt])=>new co(St,Bt)),nt=$.slice(1).map((St,Bt)=>St.clone().sub($[Bt]).normalize()),at=$.map((St,Bt)=>{const Lt=nt[Math.max(Bt-1,0)],Ct=nt[Math.min(Bt,nt.length-1)],Ut=1/(1+Lt.dot(Ct));return new co(-Lt.y-Ct.y,Lt.x+Ct.x).multiplyScalar(Ut)}),J=[{p:$[0],offset:at[0],s:0}];let Z=0;for(let St=0;St<nt.length;St++){const Bt=$[St].distanceTo($[St+1]),Lt=Math.ceil(Bt/.094);for(let Ct=1;Ct<=Lt;Ct++)J.push({p:$[St].clone().lerp($[St+1],Ct/Lt),offset:at[St].clone().lerp(at[St+1],Ct/Lt),s:Z+Bt*Ct/Lt});Z+=Bt}const ot=Xt(31690344+q),O=Array.from({length:Math.ceil(Z/.54)+2},()=>ot()),et=J.map(({s:St})=>{const Bt=St/.54,Lt=Math.floor(Bt),Ct=ce.lerp(O[Lt],O[Lt+1],ce.smoothstep(Bt-Lt,0,1));return{open:Ct,height:.491+Ct**3*(q?.104:.152)+m(ot,-.014,.024),lean:m(ot,-.025,.025)}}),tt=Xt(31690917+q),lt=Xt(31690918+q),mt=(St,Bt,Lt,Ct)=>I(St.x,St.y,St.z,Bt.x,Bt.y,Bt.z,Lt,Ct,k);for(let St=1;St<J.length;St+=2+Math.floor(3*tt())){const{p:Bt,offset:Lt,s:Ct}=J[St],Ut=Lt.clone().normalize(),l0=(q0,h0,_0)=>{const R0=ce.clamp(q0,-Ct-.038,Z-Ct+.038);return new ht(Bt.x+R0*Ut.y+h0*Ut.x,_0,Bt.y-R0*Ut.x+h0*Ut.y)},t0=l0(0,m(tt,-.072,.072),.442),j0=l0(m(tt,-.057,.057),m(tt,-.082,.082),m(tt,.5,.6)),Q0=m(tt,.025,.041);mt(t0,j0,Q0,Q0*.84);const{open:b0,height:V0}=et[St];for(let q0=0;q0<5;q0++){const h0=q0*2.4+Ct+m(tt,-.52,.52),_0=Math.sin(h0),R0=Math.cos(h0),me=l0(_0*.146,R0*.138,m(tt,.558,.711)),$0=l0(_0*.251,R0*.164,m(tt,.946,1.075));mt(j0,me,Q0*.53,.011),mt(me,$0,.011,.006);const F0=l0(_0*.32-R0*.091,R0*.22+_0*.063,Math.max(.539,V0+m(lt,-.04,.226)));mt(me,F0,.009,.004);for(let B0=0;B0<2;B0++){const ue=me.clone().lerp(F0,m(lt,.48,1)),se=m(lt,.155,.262)*(B0===0||R0>0?1:-1),Ee=_0*.287+m(lt,-.19,.18),Ie=l0(Ee,se,Math.max(.515,F0.y+m(lt,-.166,.123)));if(mt(ue,Ie,.005,.002),lt()<b0*.37)continue;const de=Math.ceil((16-5*b0)*Math.sqrt(P));for(let ve=0;ve<de;ve++){const be=ue.clone().lerp(Ie,m(lt,.29,1)),Le=Math.min(be.y-.468,m(lt,.061,.103));P0(u,be.x,be.y,be.z,m(lt,.48,2.79),h0+ve*2.4,lt()-.5,Le,ie(lt,2).multiplyScalar(m(lt,.18,.47)).lerp(new M0(.036,.039,.027),.41))}}}}const vt=new Oo(2,2,2,J.length-1,8,8).toNonIndexed(),Mt=vt.getAttribute("position"),xt=new Float32Array(Mt.count);for(let St=0;St<Mt.count;St++){const Bt=Math.round((Mt.getX(St)+1)*.5*(J.length-1)),{p:Lt,offset:Ct,s:Ut}=J[Bt],l0=.5*(Mt.getY(St)+1),t0=Mt.getZ(St),j0=Math.min(Ut,Z-Ut);xt[St]=j0;const Q0=1-ce.smoothstep(j0,0,.32),b0=ce.smoothstep(l0,0,.28),{height:V0,lean:q0,open:h0}=et[Bt],_0=V0+.042*t0*t0+t0*(q0+.034*h0),R0=.134+q0*(1-l0)+b0*(.109+.015*Math.sin(8*Ut+2*t0)+.012*Math.sin(25*Ut+9*l0)-.029*l0**7),me=R0*Math.sqrt(Math.max(0,1-t0*t0))*Q0,$0=(q===0&&Ut<Z*.5?.098:.153)*(1-ce.smoothstep(j0,0,.68)),F0=Ut<Z*.5?$0-me:me-$0,B0=Ut<Z*.5?nt[0]:nt[nt.length-1],ue=1.382+.031*Math.sin(3.42*Ut+q)+.022*Math.cos(10*Ut+t0)-.054*t0**6-.046*Q0;Mt.setXYZ(St,Lt.x+B0.x*F0+Ct.x*t0*R0,_0+(ue-_0)*l0,Lt.y+B0.y*F0+Ct.y*t0*R0)}vt.computeVertexNormals(),p.push(vt);const wt=new bs,ut=new ht,yt=new ht;for(let St=0;St<Mt.count;St+=3){wt.setFromAttributeAndIndices(Mt,St,St+1,St+2),wt.getNormal(ut);const Bt=-(ut.x*W0.ax+ut.z*W0.az),Lt=Bt>.63&&Math.abs(ut.y)<.69&&Math.min(xt[St],xt[St+1],xt[St+2])>.28,Ct=Math.floor(wt.getArea()*(ut.y<-.6||Bt<-.33?154:694)*P+U());for(let Ut=0;Ut<Ct;Ut++){yt.lerpVectors(wt.a,wt.b,U()).lerp(wt.c,1-Math.sqrt(U()));const l0=.5+.3*Math.sin(4*yt.x+6*yt.z)+.2*Math.cos(10*yt.z+7*yt.x),t0=Math.sin(14*yt.x+7*yt.z-13*yt.y),j0=U()<.067+.12*l0+.163*Math.max(0,ut.y),Q0=Ce(yt,j0,U(),!0),b0=Lt?ye(yt):0;Q0.multiplyScalar((.27+.47*yt.y)*(.52+.86*l0)*(.92+.15*t0)*(1-.44*b0));const V0=Lt?Math.cos(8*yt.x-10*yt.z+5*yt.y)*Math.sin(14*yt.y+6*yt.z):0,q0=(j0?.84:1.79)+.44*t0+m(U,-.61,.61)+V0*.45,h0=Math.atan2(ut.x,ut.z)+.78*t0+m(U,-.89,.89),_0=Math.min(yt.y-.47,(j0?m(U,.028,.066):m(U,.039,.087))*(1-.39*b0));if(P0(Bt>.43||j0?Ue:u,yt.x,yt.y,yt.z,q0,h0,m(U,-.93,.93),_0,Q0),Lt&&yt.y>.604&&yt.y<1.34){yt.y>.68&&yt.y<1.23&&Q()<.048+.19*b0&&Ws(yt,ut,!0,Q);const R0=N()<.5?-1:1,me=N()<.41?2:1;for(let $0=0;$0<me;$0++){const F0=R0*($0?-1:1)*m(N,1.08,2.77);V.set(0,1,0).projectOnPlane(ut).normalize().applyAxisAngle(ut,F0).addScaledVector(ut,m(N,.44,.91)).normalize(),Y.crossVectors(V,ut).normalize().applyAxisAngle(V,m(N,-.52,.52)),H.crossVectors(Y,V);const B0=m(N,.044,.093)*(1-.47*b0)*(1+.21*V0);zo.makeBasis(Y,V,H).scale(Bo.set(B0*m(N,.76,1.34),B0,B0*(1+.38*t0))).setPosition(yt);const ue=Ce(yt,N()<.11,N(),!0);li.add(zo,ue.multiplyScalar((.38+.4*yt.y)*(.61+.67*l0)*(1-.37*b0)))}}if(Lt&&yt.y>.68&&yt.y<.87&&to()<.12+.23*V0){const R0=new ht(ut.x*.47,-1,ut.z*.47).addScaledVector(new ht(ut.z,0,-ut.x),m(to,-.69,.69)).normalize(),me=yt.clone().addScaledVector(R0,m(to,.068,.139));mt(yt,me,.0033,.0012);for(let $0=0;$0<6;$0++){const F0=yt.clone().lerp(me,($0+1)/6),B0=R0.clone().applyAxisAngle(ut,($0%2?1:-1)*m(to,.24,1.36)),ue=B0.clone().cross(ut).normalize().applyAxisAngle(B0,m(to,-.67,.67)),se=Math.min(m(to,.042,.086),(F0.y-.478)*.88);zo.makeBasis(ue,B0,ue.clone().cross(B0)).scale(Bo.set(se*m(to,.84,1.18),se,se)).setPosition(F0),so.add(zo,Ce(F0,!1,to(),!0).multiplyScalar(.78))}}if(!q&&yt.y>1.09&&ut.y>.26&&B()<.008){const R0=yt.clone().addScaledVector(ut,.065),me=Math.atan2(ut.x,ut.z),$0=new ht(Math.cos(me),0,-Math.sin(me)),F0=yt.clone().lerp(R0,.48).addScaledVector($0,.009);mt(yt,F0,.005,.004),mt(F0,R0,.004,.003);for(const B0 of[-1,1]){const ue=F0.clone().addScaledVector($0,.023*B0).addScaledVector(ut,.011);mt(F0,ue,.0027,.0014),P0(hi,ue.x,ue.y,ue.z,1.29,me+B0*1.24,.18*B0,.043,new M0(.092,.137,.046))}zl(R0,m(B,.48,1.37),me,m(B,.044,.062))}}}}{const q=Ge([-165.46,31.77],[3.83,-2.46]),W=(nt,at,J,Z)=>[...X0(z0,...pt(q,nt,-J)),at,Z],U=Et([W(3.49,Gs-.01,.289,.052),W(3.63,.91,.291,.045),W(3.71,1.31,.248,.039),W(3.96,1.77,.24,.046),W(3.86,2.11,.225,.037),W(3.73,2.48,.254,.043),W(3.38,2.68,.29,.031),W(3.11,2.77,.291,.027),W(2.86,2.79,.281,.023),W(2.72,2.96,.274,.019),W(2.23,3.04,.28,.015),W(1.9,3.18,.31,.009),W(1.47,2.95,.27,.004)]),B=Xt(31673169),N=Xt(31673170),Q=(nt,at,J)=>I(nt.x,nt.y,nt.z,at.x,at.y,at.z,J,J*.48,k),V=U.getPoint(.25),Y=Et([[...X0(z0,V.x,V.z),V.y,.034],W(4.11,1.98,.182,.029),W(4.16,2.26,.192,.026),W(4.01,2.53,.243,.022),W(3.86,2.81,.269,.019),W(3.49,3.01,.291,.016),W(3.16,3.24,.312,.012),W(2.64,3.14,.29,.008),W(2.01,3.28,.32,.005)]),H=Xt(31672207),$=Xt(3167391);for(const[nt,at]of[[U.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[U.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[Y.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[U.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const J=Et([[...X0(z0,nt.x,nt.z),nt.y,.019],...at.map(([Z,ot,O],et)=>W(Z,ot,O,.016-.003*et))]);for(let Z=0;Z<13;Z++){const ot=J.getPoint((Z+.6)/13),[O,et]=X0(q,ot.x,ot.z),[tt,lt]=pt(q,Math.max(1.31,O+m($,-.225,.17)),et-m($,.01,.178)),mt=new ht(tt,ot.y+m($,-.1,.236),lt);if(Q(ot,mt,.005),!(Z<3||$()<.23))for(let vt=0;vt<Math.ceil(23*P);vt++){const Mt=ot.clone().lerp(mt,m($,.23,1));P0(g,Mt.x,Mt.y,Mt.z,m($,.55,2.6),vt*2.4+Z,$()-.5,m($,.056,.108),ie($,1).multiplyScalar(m($,.58,1.16)))}}}Et([W(3.57,Gs-.01,.329,.029),W(3.81,.91,.297,.023),W(3.92,1.24,.318,.02),W(3.9,1.58,.295,.026),[...X0(z0,V.x,V.z),V.y,.027]]);for(const[nt,at]of[[V,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[V,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[U.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[Y.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[U.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[U.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[U.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const J=nt.y>2.4,Z=Et([[...X0(z0,nt.x,nt.z),nt.y,J?.019:.008],...at.map(([ot,O],et)=>W(ot,O,O>3.3?.448:.312,.004+(J?.014:.004)*(1-(et+1)/at.length)))]);for(let ot=0;ot<at.length*2;ot++){const O=Z.getPoint((ot+1)/(2*at.length)),[et,tt]=X0(q,O.x,O.z),[lt,mt]=pt(q,Math.min(4.47,Math.max(J?1.27:3.58,et+(ot%2?1:-1)*m(H,.095,.273))),tt-m(H,.043,.109)),vt=new ht(lt,Math.min(4.02,O.y+m(H,-.084,.23)),mt);if(Q(O,vt,J?.006:.003),!J)continue;const Mt=Math.ceil(14*P);for(let xt=0;xt<Mt;xt++){const wt=O.clone().lerp(vt,(xt+.5)/Mt);P0(u,wt.x,wt.y,wt.z,m(H,.43,2.5),ot+xt*2.4,H()*6,m(H,.054,.104),ie(H,1).multiplyScalar(.73)),et<1.72&&xt>=Mt-4&&P0(v,wt.x,wt.y,wt.z,H()*6,xt*2.4,H()*6,m(H,.039,.064),ls(H).multiplyScalar(.68))}}}for(const[nt,at,J]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const Z=Y.getPoint(nt),[ot,O]=X0(q,Z.x,Z.z),et=(lt,mt,vt)=>{const[Mt,xt]=pt(q,ot+lt,O-vt);return new ht(Mt,Math.min(3.34,Z.y+mt),xt)},tt=et(.66*at,.45*J,.044);Q(Z,tt,.005);for(let lt=0;lt<6;lt++){const mt=et(at+m(H,-.11,.11),J+m(H,-.13,.09),m(H,.05,.17));Q(tt,mt,.003);for(let vt=0;vt<Math.ceil(9*P);vt++){const Mt=tt.clone().lerp(mt,H());P0(h,Mt.x,Mt.y,Mt.z,m(H,.78,2.4),vt*2.4+lt,H()*6.28,m(H,.067,.106),ie(H,1))}if(nt>.84)for(let vt=0;vt<5;vt++){const Mt=mt.clone().lerp(tt,m(H,0,.29));P0(v,Mt.x,Mt.y,Mt.z,H()*6,2.4*vt,H()*6,m(H,.041,.063),new M0(.58,.038,.171).multiplyScalar(m(H,.74,1.29)))}}}for(let nt=0;nt<22;nt++){const at=U.getPoint(.46+.54*nt/22),[J,Z]=X0(q,at.x,at.z),ot=(mt,vt,Mt)=>{const[xt,wt]=pt(q,Math.min(4.24,J+mt),Z-Mt);return new ht(xt,Math.min(3.36,at.y+vt),wt)},O=nt%3===0?1:-1,et=J>3.72?.21:.45,tt=ot(O*m(B,.04,.18),m(B,.055,.27),m(B,.025,.075));Q(at,tt,.006);const lt=nt>7&&B()<.35;for(let mt=0;mt<4;mt++){const vt=ot(O*m(B,.13,et),m(B,J>3?.15:-.14,.52),m(B,.045,.171));Q(tt,vt,.003);const Mt=Math.ceil(10*P);for(let xt=0;xt<Mt;xt++){const wt=tt.clone().lerp(vt,(xt+.72)/Mt);P0(h,wt.x,wt.y,wt.z,m(N,.45,2.57),xt*2.4+nt,N()*6.28,m(N,.064,.105),ie(N,1)),lt&&xt>=Mt-2&&P0(v,wt.x,wt.y,wt.z,N()*6,xt*2.4,N()*6,m(N,.033,.054),ls(N))}}}}{const q=Xt(317029740),W=(at,J,Z)=>{const[ot,O]=pt(W0,at,J);return new ht(ot,Z,O)},U=(at,J,Z)=>(I(at.x,at.y,at.z,J.x,J.y,J.z,Z,Z*.57),J),B=(at,J,Z)=>{const ot=q()*Math.PI*2;for(let O=0;O<5;O++){const et=Z?new M0(.145,.196,.057):new M0(.04,.086,.041);P0(g,at.x,at.y,at.z,m(q,.68,2.19),ot+O*2.4,m(q,-.68,.68),J*m(q,.67,1.19),et.multiplyScalar(m(q,.68,1.43)))}},N=(at,J,Z)=>{const ot=at.clone().lerp(J,.58);ot.y+=.082,U(at,ot,.009),U(ot,J,.006);for(let O=0;O<9;O++){const et=O<4?at.clone().lerp(ot,.19+.2*O):ot.clone().lerp(J,(O-4)*.25),tt=O*2.4+q(),lt=et.clone().add(new ht(Z*Math.cos(tt),m(q,-.105,.146),Z*Math.sin(tt)));if(U(et,lt,.003),B(lt,.125,O>6),B(lt.clone().lerp(et,.52),.103,!1),O<3||q()<.2)continue;const mt=new M0(m(q,.42,.78),.021,m(q,.3,.62));for(let vt=0;vt<Math.ceil(6*Math.sqrt(P));vt++){const Mt=lt.clone().lerp(et,m(q,0,.46));Mt.x+=m(q,-.033,.033),Mt.z+=m(q,-.032,.032),P0(v,Mt.x,Mt.y,Mt.z,m(q,.33,2.66),vt*2.4,q()*6,m(q,.029,.055),mt.clone().multiplyScalar(m(q,.66,1.34)))}}},Q=W(-.152,-1.31,2.285),V=W(.064,-1.128,2.62),Y=W(-.205,-1.745,2.285);for(const[at,J,Z]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])N(J<-1.69?Y:Q,W(at,J,Z),.139);for(const[at,J,Z]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])N(V,W(at,J,Z),.115);N(W(.005,1.16,2.555),W(-.15,1.49,2.83),.15);for(let at=0;at<17;at++){const J=2.4*at,Z=W(-.38,-1.79,.013),ot=U(Z,W(-.44-.173*Math.cos(J),-1.79+.27*Math.sin(J),m(q,.119,.314)),.007);B(ot,.112,!0),B(ot.clone().lerp(Z,.36),.1,!1)}const H=(at,J,Z,ot,O)=>{const et=W(at,J,Z),tt=U(et,W(at+.019,J-.035,Z+.36*O),.023);for(let lt=0;lt<23;lt++){const mt=lt*2.4,vt=ot*m(q,.36,1),Mt=W(at+vt*Math.sin(mt),J+vt*Math.cos(mt),Z+O*m(q,.45,1));U(tt,Mt,.006);for(let xt=0;xt<4;xt++)B(Mt.clone().lerp(tt,.19*xt),.105,lt%4===0)}};H(-.49,-3.975,0,.276,.397),H(-.55,-4.53,0,.33,.534),H(-.43,-1.78,.015,.213,.295),H(1.255,1.077,.318,.138,.805),H(1.835,1.073,.318,.127,1.08),H(2.186,1.081,.318,.13,.916),N(Y,W(-.345,-2.351,2.139),.123),N(Y,W(-.426,-1.958,2.43),.154),N(V,W(.224,-.465,2.736),.099);const $=Xt(3170175),nt=(at,J,Z)=>{const ot=at.clone().lerp(J,.61);ot.y+=m($,.024,.079),U(at,ot,.009),U(ot,J,.005);const O=Math.ceil(19*Math.sqrt(P));for(let et=0;et<O;et++){const tt=ot.clone().lerp(J,$()),lt=Math.min(tt.y-.51,m($,.043,.082)),mt=new M0(.058,.078,.043).multiplyScalar(m($,.27,.94));P0(Ue,tt.x,tt.y,tt.z,m($,1.37,2.66),Z+m($,-1.25,1.25),$()-.5,lt,mt)}};for(let at=0;at<9;at++){const J=-.52-.371*at,Z=1.77+m(q,-.045,.045),ot=U(W(J,Z,.455),W(J+.05,Z-.026,.637),m(q,.021,.038));for(let O=0;O<(at===5?1:4);O++){const et=W(J+m($,-.16,.1),m($,1.368,1.465),m($,.558,.686));nt(ot,et,Math.atan2(-W0.cx,-W0.cz))}for(let O=0;O<5;O++){const et=W(J+m(q,-.2,.2),Z+m(q,-.22,.24),m(q,.73,.88));U(ot,et,.014),O%2===0&&B(et,.078,!1)}}for(let at=0;at<5;at++){const J=1.57+at*.099,Z=W(-3.55-.107*Math.sin(at*.79),J,.45),ot=U(Z,W(-3.671,J+m(q,-.074,.074),m(q,.53,.608)),.028);for(let O=0;O<4;O++){const et=U(ot,W(m(q,-3.88,-3.61),J+m(q,-.122,.122),m(q,.69,.79)),.016);O%2&&B(et,.084,!1);const tt=(at+q())*Math.PI/5,lt=W(-3.6-.318*Math.sin(tt),1.775-.315*Math.cos(tt),m(q,.55,.68));U(ot,lt,.007),at!==2&&O%2&&nt(ot,lt,Math.atan2(-W0.ax,-W0.az));const mt=Math.ceil((at===2?5:16)*Math.sqrt(P));for(let vt=0;vt<mt;vt++){const Mt=lt.clone().lerp(ot,m(q,0,.56));P0(Ue,Mt.x,Mt.y,Mt.z,m(q,.32,2.46),vt*2.4,q()-.5,Math.min(m(q,.056,.09),Mt.y-.51),ie(q,1).multiplyScalar(m(q,.37,.83)))}}}}for(const q of[li,hi,Oe,so])for(let W=0;W<q.mats.length;W++)Ue.mats.push(q.mats[W]),Ue.cols.push(q.cols[W]);c.add(Ue.build("elena-gate-hedge"));const Sl=[fi.build("patio-hibiscus-petals"),V1.build("patio-hibiscus-stamens"),h.build("leaves"),u.build("hedge-leaves"),g.build("big-leaves"),v.build("bougainvillea"),d.build("flowers"),l.build("fan-palms"),i.build("feather-palms"),f.build("blades"),r.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Ot.build("elena-straps")];if(S.vertexCount){const q=new Te(S.build(),t.ironBlack);q.castShadow=!0,q.receiveShadow=!0,c.add(q)}for(const q of Sl)q&&c.add(q);const Un=(q,W,U)=>{if(!q.length)return;const B=Us(q),N=new Te(B,W);N.castShadow=!0,N.receiveShadow=!0,N.name=U,c.add(N)};return Un(M,t.bark,"trunks"),k.length&&Un(k,q1(new M0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ma.push(...Yt),Un(ma,q1(new M0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Un(A,t.palmBark,"palm-trunks"),Un(T,t.foliageCore,"hedge-cores"),Un(p,t.foliageCore,"foliage-cores"),Un(w,t.soilMound,"soil-mounds"),{group:c,obstacles:E,emitters:G}}function Us(t){const o=[],e=[],n=[],s=[];for(const a of t){const h=(a.index,a),u=o.length/3,g=h.getAttribute("position"),v=h.getAttribute("normal"),d=h.getAttribute("uv");for(let l=0;l<g.count;l++)o.push(g.getX(l),g.getY(l),g.getZ(l)),v?e.push(v.getX(l),v.getY(l),v.getZ(l)):e.push(0,1,0),d?n.push(d.getX(l),d.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+u);else for(let l=0;l<g.count;l++)s.push(u+l);a.dispose()}const c=new Co;return c.setAttribute("position",new Xe(o,3)),c.setAttribute("normal",new Xe(e,3)),c.setAttribute("uv",new Xe(n,2)),c.setIndex(o.length/3>65535?new h2(s,1):new f2(s,1)),c.computeBoundingSphere(),c}let no=[],Ta=[];function Ss(t,o,e,n,s=28){const c=new Zr(t.map(([a,h])=>new co(a,h)),s);return c.translate(o,e,n),c}function Cr(t,o,e=0){for(const n of _s)if(Cn(n,t,o).d<=n.hw+e)return!0;for(const n of ts)if(ps(n,t,o,e))return!0;return t>We.x0-e&&t<We.x1+e&&o>We.z0-e&&o<We.z1+e}function Uf(){const t=[];for(const e of _s)for(const n of C5(e,e.front))t.push([fs(n)]);t.push([fs(Be(z0,-2.6,ms+.01,-Z0-.3,Z0+.3))]);for(const{side:e,bays:n}of Xa)for(const s of n)t.push([fs(Be(z0,s-pa/2-.04,s+pa/2+.04,e*(Z0+.25),e*(Z0+Oa+.12)))]);t.push([fs(Be(z0,ro.a0,ro.a1,-ro.hw,ro.hw))]),t.push([fs(Be(z0,qo.a0-.01,qo.a1+.3,-1.7-.32,qo.hw+.32))]),t.push([fs(Be(xo,-1,es+1.05,-Je-.3,Je+.3))]),t.push([fs([[We.x0,We.z0],[We.x1,We.z0],[We.x1,We.z1],[We.x0,We.z1]])]);for(const e of Ac)t.push([fs(e)]);t.push([fs(E2)]),t.push([fs(Be(R1,-.4,4.55,-.6,.6))]),t.push([fs(Be(ho,-1.2,gs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([fs(o)]),t}function fs(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function Ji(t,o,e){for(const n of t){if(!io(o,e,n[0]))continue;let s=!1;for(let c=1;c<n.length;c++)io(o,e,n[c])&&(s=!0);if(!s)return!0}return!1}function Do(t){return(o,e,n,s,c,a,h)=>{const u=(e+n)/2,g=(s+c)/2,v=t.p[0]+t.d[0]*u+t.n[0]*g,d=t.p[1]+t.d[1]*u+t.n[1]*g;o.obox(v,d,t.d[0],t.d[1],Math.abs(n-e),Math.abs(c-s),a,h)}}function Of(t){const o=$o.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,c=Math.cos(s),a=Math.sin(s),h=o.height+.963-.82;t.painted.obox(e,n,c,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],g=(l,i)=>new ht(e+c*l+a*i,h+.3,n-a*l+c*i),v=18;for(const l of[-.48,.48]){const i=g(l,0),f=Ss(u,i.x,h,i.z,v),{position:r,normal:p,uv:w}=f.attributes,b=t.painted.vertexCount;for(let z=0;z<r.count;z++)t.painted.vertex([r.getX(z),r.getY(z),r.getZ(z)],[p.getX(z),p.getY(z),p.getZ(z)],w.getX(z),w.getY(z));const x=f.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));f.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:v},(k,A)=>{const T=2*Math.PI*A/v;return[i.x+z*Math.sin(T),i.z+z*Math.cos(T)]});t.painted.horizontal(M,h+y,S)}}const d=[g(-.48,.41),g(-.48,.5),g(.48,.5),g(.48,.41)];for(const l of d.slice(1,3))no.push(new _a(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<d.length;l++)no.push(new Nn(new u2(d[l-1],d[l]),1,.022,8,!1))}function Hf(t,o,e,n,s,c){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],h=a(e,.02),u=a(n,.02),g=a(n,c),v=a(e,c),d=s-c*.38;t.awning.quad([h[0],s,h[1]],[v[0],d,v[1]],[g[0],d,g[1]],[u[0],s,u[1]]),t.awning.quad([v[0],d,v[1]],[v[0],d-.2,v[1]],[g[0],d-.2,g[1]],[g[0],d,g[1]]);const l=Do(o);for(const i of[e+.05,n-.05])l(t.ironB,i-.01,i+.01,0,c,d-.02,d)}function Yf(t,o,e,n,s){const c=Do(o),a=s/2;Rs(t,c,e,.85,n+.1,n+2.15),c(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])c(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);c(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)c(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){c(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let r=.08;r<.9;r+=.12)c(t.ironB,e+f*a-.009,e+f*a+.009,r-.009,r+.009,n,n+.95)}if(Vc(o))return;const h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=n+2.55,g=h(e-a-.15,0),v=h(e+a+.15,0),d=h(e+a+.15,1.15),l=h(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[d[0],u-.42,d[1]],[v[0],u,v[1]],[g[0],u,g[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),t.soffit.quad([g[0],u-.05,g[1]],[v[0],u-.05,v[1]],[d[0],u-.46,d[1]],[l[0],u-.46,l[1]]),c(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const f of[-1,1])c(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,u-.5,u-.42),c(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,u-1.1,u-.42)}function Xf(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new W1(t);return e.colorSpace=Gc,e.anisotropy=4,he({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function xr(t,o,e,n,s=t.pane){const c=n-.51,[a,h]=pt(o,e,0);for(const u of[-.077,.077])for(const g of[-.077,.077])ke(t.ironB,o,e+u-.006,e+u+.006,g-.006,g+.006,c,c+.245);if(o===z0){no.push(Ss([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,c+.202,h));for(const[d,l]of[[.252,.132],[.28,.084],[.345,.019]])no.push(new xn(l,.004,6,24).rotateX(Math.PI/2).translate(a,c+d,h));const u=Be(o,e-.074,e+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,r]=u[(d+1)%u.length];s.quad([l,c,i],[f,c,r],[f,c+.244,r],[l,c+.244,i])}t.ironB.horizontal(Be(o,e-.083,e+.083,-.083,.083),c+.244,!1);let g=Be(o,e-.09,e+.09,-.09,.09),v=c-.012;for(const[d,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Be(o,e-d,e+d,-d,d);for(let f=0;f<4;++f){const r=(f+1)%4;t.ironB.quad([g[f][0],v,g[f][1]],[g[r][0],v,g[r][1]],[i[r][0],c-l,i[r][1]],[i[f][0],c-l,i[f][1]])}g=i,v=c-l}t.ironB.horizontal(g,v,!1)}else ke(t.pane,o,e-.074,e+.074,-.074,.074,c,c+.245);ke(t.ironB,o,e-.09,e+.09,-.09,.09,c-.012,c+.01),no.push(Ss([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,c+.245,h)),o===z0?no.push(Ss([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,c-.07,h)):no.push(Ss([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,c-.07,h))}function Qi(t,o,e,n,s,c,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],g=o.p[0]+o.d[0]*e+o.n[0]*.03,v=o.p[1]+o.d[1]*e+o.n[1]*.03,d=g+u[0]*(n/2),l=v+u[1]*(n/2),i=[u[0]*h,u[1]*h];t.timber.obox(d,l,i[0],i[1],n,.035,s,s+.06),t.timber.obox(d,l,i[0],i[1],n,.035,c-.06,c);for(const f of[-1,1])t.timber.obox(d+u[0]*f*(n/2-.025),l+u[1]*f*(n/2-.025),i[0],i[1],.05,.035,s,c);for(let f=s+.08;f<c-.08;f+=.055)t.timber.obox(d,l,i[0],i[1],n-.08,.026,f,f+.035)}function Go(t,o,e,n,s,c,a,h=t.timber){o(h,e,e+.05,a,a+.035,s,c),o(h,n-.05,n,a,a+.035,s,c),o(h,e,n,a,a+.035,s,s+.06),o(h,e,n,a,a+.035,c-.06,c);for(let g=s+.08;g<c-.08;g+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,g,g+.035)}function Ec(t,o,e,n,s,c,a,h=!1){const u=n/2+.06,g=.016,v=h?-.005:.01;for(let d=e-u+.05;d<=e+u-.04;d+=.105)o(t.ironG,d-g/2,d+g/2,a-g,a,s-.02,c+.02);for(const d of[s+.05,(s+c)/2,c-.05])o(t.ironG,e-u,e+u,a-g*1.4,a+.004,d-.012,d+.012),o(t.ironG,e-u-.01,e-u+.01,v,a,d-.01,d+.01),o(t.ironG,e+u-.01,e+u+.01,v,a,d-.01,d+.01);if(h)for(const d of[e-u,e+u])o(t.ironG,d-.008,d+.008,a-g,a,s-.02,c+.02);else for(let d=s+.2;d<c-.1;d+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,a,d-.008,d+.008),o(t.ironG,e+u-.008,e+u+.008,.02,a,d-.008,d+.008);o(t.painted,e-u-.08,e+u+.08,0,a+.07,c+.03,c+.1),o(t.painted,e-u-.04,e+u+.04,0,a+.04,c+.1,c+.15),o(t.terra,e-u-.05,e+u+.05,0,a+.05,s-.1,s-.03)}let Ha=[];function hl(t,o,e,n){t({obox:(c,a,h,u,g,v,d)=>Ha.push([c,a,d,n])},o-.01,o+.01,0,.002,e,e+.01)}function Rs(t,o,e,n,s,c){const a=n/2;hl(o,e,s-.11,a+.08);const h=.17;o(t.glass,e-a,e+a,-.02,.006,s,c),o(t.painted,e-a-.12,e-a,0,h,s-.02,c+.12),o(t.painted,e+a,e+a+.12,0,h,s-.02,c+.12),o(t.painted,e-a-.12,e+a+.12,0,h,c,c+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,c+.12,c+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,c),o(t.timberDark,e-a,e+a,0,.02,s+(c-s)*.62,s+(c-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,h-.02,s-.11,s-.06)}function Kf(t,o,e,n,s){const c=n/2,a=2.12,h=s()<.7?t.timber:t.timberDark;o(h,e-c,e+c,-.04,0,0,a);const u=n>1.15?2:1,g=n/u;for(let v=0;v<u;v++){const d=e-c+v*g;for(let l=0;l<3;l++){const i=.18+l*.64;o(h,d+.09,d+g-.09,0,.022,i,i+.52)}o(t.ironB,d+g*(v===0?.85:.15)-.015,d+g*(v===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-c-.09,e-c,-.04,.1,0,a+.09),o(t.timberDark,e+c,e+c+.09,-.04,.1,0,a+.09),o(t.timberDark,e-c-.09,e+c+.09,-.04,.1,a,a+.09),o(t.painted,e-c-.24,e-c-.09,0,.2,0,a+.24),o(t.painted,e+c+.09,e+c+.24,0,.2,0,a+.24),o(t.painted,e-c-.24,e+c+.24,0,.2,a+.09,a+.24),o(t.terra,e-c-.05,e+c+.05,0,.34,0,.11),o(t.ceramic,e+c+.32,e+c+.54,0,.015,1.55,1.72),o(t.coir,e-c+.08,e+c-.08,.36,.86,0,.018),o(t.timberDark,e-c+.06,e+c-.06,.34,.36,0,.02),o(t.painted,e-c-.4,e-c-.32,0,.025,1.18,1.28),o(t.painted,e-c-.385,e-c-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+c+.3,e+c+.58,0,.1,1,1.32),hl(o,e+c+.44,1,.13),o(t.ironB,e+c+.34,e+c+.54,.1,.106,1.24,1.26))}function fl(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Fr(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function dl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Zf(t,o,e){const n=Do(o),s=(i,f,r=0)=>[o.p[0]+i*o.d[0]+r*o.n[0],f,o.p[1]+i*o.d[1]+r*o.n[1]],c=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,g=e?.84:.76,v=e?.11:.98,d=v+g+(e?.3:.18),l=(i,f,r,p=r,w=o.H)=>{t.stucco.quadUV(s(f,p),s(i,r),s(i,w),s(f,w),[o.len-f,p],[o.len-i,r],[o.len-i,w],[o.len-f,w])};l(0,o.len,-.02,-.02,c),l(0,v,c),l(v+g,d,c),l(d+g,o.len,c);for(const i of[v,d]){const f=i+g;t.stucco.quad(s(i,c,u),s(i,c),s(i,a),s(i,a,u)),t.stucco.quad(s(f,c),s(f,c,u),s(f,a,u),s(f,a)),n(t.painted,i,f,u,.018,c-.036,c),t.painted.quad(s(i,c-.036),s(i,c-.036,.018),s(f,c-.036,.018),s(f,c-.036));const r=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=i+g*x/12,y=i+g*(x+1)/12,S=r(x/12),M=r((x+1)/12);l(z,y,S,M),t.stucco.quad(s(z,S,u),s(z,S),s(y,M),s(y,M,u)),t.timberDark.quad(s(y,a-.04,u),s(z,a-.04,u),s(z,S,u),s(y,M,u))}t.glass.quad(s(f,c,u),s(i,c,u),s(i,a-.04,u),s(f,a-.04,u)),n(t.timberDark,i,f,u,-.08,a-.055,a-.024),t.timberDark.quad(s(i,a-.055,u),s(i,a-.055,-.08),s(f,a-.055,-.08),s(f,a-.055,u));for(const x of[i,f-.032])n(t.timberDark,x,x+.032,u,-.08,c,a-.055);const p=e?.385:.345,w=c+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&i===v?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?f-.033-p*y:i+.033,k=-.073+p*S,A=(D,j,C)=>s(M+D*y+C*S,j,k-D*S+C*y),[T,,E]=A(0,0,0),G=Do({p:[T,E],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),P=x?f-.033:i+.033;for(const D of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const I=.036,_=(D,j,C,F)=>{G(t.timber,D,j,-.019,.019,C,F),t.timber.quad(A(D,C,-.019),A(D,C,.019),A(j,C,.019),A(j,C,-.019))};_(0,I,w,b),_(p-I,p,w,b);const L=(w+b)/2,R=e?21:11;for(const[D,j]of[[w,w+.05],[L-.03,L+.03],[b-.05,b]])_(I,p-I,D,j);for(const D of[w+.05,L+.03])for(let j=0;j<R;j++){const C=D+.003+j*(e?.0425:.041),F=I,K=p-I;t.timber.quad(A(K,C,.015),A(F,C,.015),A(F,C+.032,-.014),A(K,C+.032,-.014)),t.timberDark.quad(A(F,C,.015),A(K,C,.015),A(K,C+.026,-.014),A(F,C+.026,-.014)),t.timberDark.quad(A(F,C+.026,-.014),A(K,C+.026,-.014),A(K,C+.032,-.014),A(F,C+.032,-.014))}}}}function Jf(t,o){const e=Do(o),n=(b,x,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],x,o.p[1]+b*o.d[1]+z*o.n[1]],s=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},c=2.96,a=5.16,h=o.len-.095,u=b=>o.len-.126*b,g=(b,x,z)=>{const y=I=>[n(0,I,0),n(o.len,I,0),n(u(.945),I,.945),n(0,I,.945)],[S,M,k,A]=y(x),[T,E,G,P]=y(z);b.quad(S,A,k,M),b.quad(T,E,G,P),b.quad(k,A,P,G),b.quad(A,S,T,P),b.quad(M,k,G,E)};g(t.painted,c-.17,c-.025),g(t.terra,c-.025,c),s(t.timberDark,0,h,.77,.895,a,a+.105),s(t.painted,0,h,.79,.946,a+.105,a+.21),s(t.painted,0,h,.93,.967,a+.116,a+.139);const v=[.19,1.31,2.52,h-.19];for(const b of v){s(t.timber,b-.05,b+.05,.78,.88,c,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const d=(b,x)=>{s(t.timber,b,x,.803,.863,c+.845,c+.89),s(t.timber,b,x,.807,.859,c+.055,c+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,c+.09,c+.845)}};let l=0;for(const b of v)d(l,b-.05),l=b+.05;d(l,h);const i=.99,f=o.H-.09,r=a+.21,p=b=>n(b*o.len/u(i),f-.085,0),w=b=>n(b,r-.085,i);t.soffit.quad(p(0),w(0),w(u(i)),p(u(i)));for(let b=0;b<17;b++){const x=u(i)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),T=n(S*o.len/u(i),f+k,0),E=n(M*o.len/u(i),f+A,0),G=n(M,r+A,i),P=n(S,r+k,i);t.eaveClay.quad(T,E,G,P);const I=n(S,r+k-.032,i),_=n(M,r+A-.032,i);t.eaveClay.quad(_,I,P,G),t.painted.quad(w(M),w(S),I,_),!b&&!y&&t.painted.quad(w(S),p(S),T,P),b===16&&y===5&&t.painted.quad(p(M),w(M),G,E)}}}function Qf(t,o,e){const n=Do(o),s=o.len;if(s<2.4)return;const c=Math.max(1,Math.floor((s-.6)/2.7)),a=s/c,h=S2.some(({facade:g})=>[o.p,o.q].every(([v,d])=>g.some(([l,i])=>Math.hypot(v-l,d-i)<.001))),u=o.H>4.5;for(let g=0;g<c;g++){const v=a*(g+.5),d=e(),l=d<.62&&e()<.55;if(!h&&d<.62?(Rs(t,n,v,.8,1,2),l?(Go(t,n,v-.41,v-.01,1.01,1.99,.03,t.shutterG),Go(t,n,v+.01,v+.41,1.01,1.99,.03,t.shutterG)):(Go(t,n,v-.98,v-.56,1.01,1.99,0,t.shutterG),Go(t,n,v+.56,v+.98,1.01,1.99,0,t.shutterG))):!h&&d<.8&&(Rs(t,n,v,.5,1.45,1.95),Ec(t,n,v,.5,1.45,1.95,.1)),u&&e()<.85){const i=e()<.5;dl(o.p,o.q)||(Rs(t,n,v,.8,3.55,4.75),i?(Go(t,n,v-.98,v-.56,3.56,4.74,0,t.shutterG),Go(t,n,v+.56,v+.98,3.56,4.74,0,t.shutterG)):(Go(t,n,v-.41,v-.01,3.56,4.74,.03,t.timber),Go(t,n,v+.01,v+.41,3.56,4.74,.03,t.timber)))}e()<.3&&fl(t,n,v+.9,.3)}s>3&&e()<.6&&Fr(t,n,s-.25,o.H)}function td(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const c of[-1,1])t.painted.obox(o+c*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function ed(t,o,e,n){Rs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function od(t,o,e,n,s,c){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=c.p[0]+c.d[0]*e+c.n[0]*.24,h=c.p[1]+c.d[1]*e+c.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function sd(t,o,e,n,s,c){const{at:a,y:h}=lc.lamp,u=h-.12,g=h+.27,v=Do(o),d=(M,k,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*k,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*k],[l,,i]=d(0,c,u);v(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),v(t.ironB,a-.014,a+.014,.022,c+.012,u-.109,u-.085);const f=[[.018,-.29],[c-.16,-.2],[c-.04,-.13],[c,-.16],[c-.025,-.22],[c-.076,-.2],[c-.056,-.17]].map(([M,k])=>new ht(...d(0,M,u+k)));no.push(new Nn(new Sn(f),24,.011,6,!1)),no.push(Ss([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,i));const r=new ze,p=(M,k)=>[d(-M,c-M,k),d(M,c-M,k),d(M,c+M,k),d(-M,c+M,k)],w=p(.079,u),b=p(.142,g),x=p(.167,g+.03),z=p(.063,g+.164);for(let M=0;M<4;M++){const k=(M+1)%4;r.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new u2(new ht(...w[M]),new ht(...b[M]));no.push(new Nn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,g,g+.03],[.066,g+.164,g+.195]])v(t.ironB,a-M,a+M,c-M,c+M,k,A);no.push(Ss([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,g+.195,i));const y=new Te(r.build(),he({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Zo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new Te(Ss([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),s.push({x:l,y:u+.11,z:i,hanging:!1})}const nd=c3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Nr({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function ad(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function pl(t,o,e,n){const s=(c,a)=>new ht(t.p[0]+t.d[0]*(o+c)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+c)+t.n[1]*n);for(const c of[-1,1]){const a=s(.049*c,0),h=new Sn([s(0,-.094),a,s(0,.094)]);no.push(new Nn(h,2,.008,6,!1))}}function cd(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function rd(t,o,e){const n=Vo,s=n+2.035,c=.6,a=.495,h=.58,u=(d,l,i)=>[o.p[0]+d*o.d[0]+l*o.n[0],i,o.p[1]+d*o.d[1]+l*o.n[1]],g=(d,l,i,f,r)=>t.painted.quad(u(d,i,r),u(d,f,r),u(l,f,r),u(l,i,r)),v=t.timberDark.seed;for(const d of[.4,2.3]){const l=Math.min(Math.max(d,c),o.len-c);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const r=l+f*a*.5;Go(t,e,r-a*.5+.004,r+a*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,r-.242,r+.242,.058,.069,n+.87,n+.928);const p=l+f*(a+h)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,n,s+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const i=f=>s-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const r=l-a+f*a/8,p=r+a/8,w=i(r),b=i(p);t.painted.quad(u(p,.11,b),u(r,.11,w),u(r,.11,s+.075),u(p,.11,s+.075)),t.painted.quad(u(p,.11,b),u(p,0,b),u(r,0,w),u(r,.11,w))}e(t.painted,l-h,l+h,-.006,.145,s+.075,s+.115),g(l-h,l+h,.11,.145,s+.075)}t.timberDark.seed=v}const Br=Rn.find(t=>t.id==="6165501UF1366N_part5").ring,fc=Br.slice(38,42),ca=Rn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Vs=(t,o)=>t[0]===o[0]&&t[1]===o[1];function id(t){for(let o=32;o<=36;o++)if(Vs(t.p,Br[o])&&Vs(t.q,Br[o+1]))return!0;return!1}function Ic(t,o,e){const n=Math.hypot(o[0]-t[0],o[1]-t[1]),s=[(o[0]-t[0])/n,(o[1]-t[1])/n];return{p:t,q:o,d:s,n:[s[1],-s[0]],len:n,H:e,kind:"pool"}}const ul=3.26;function ld(t,o){const e=ul,n=e+.14,s=(p,w)=>Ic(p,w,o),[c,a,h,u]=fc;for(const p of[s(c,a),s(a,h),s(h,u)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),S1(t,p);const g=s(a,h),v=Do(g),d=(p,w)=>[a[0]+p*g.d[0]+w*g.n[0],a[1]+p*g.d[1]+w*g.n[1]],l=(p,w,b)=>{const[x,z]=d(p,w);return[x,b,z]},i=(p,w,b,x,z,y)=>p.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),f=[c,a,h,u,d(4.18,1.94),d(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let p=3;p<f.length;p++){const[w,b]=f[p],[x,z]=f[(p+1)%f.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const r=(p,w,b,x,z)=>{const y=(T,E,G,P)=>[[T-.036,G],[T+.036,G],[T+.036,P],[T-.036,P]].map(([I,_])=>[p.p[0]+I*p.d[0]+_*p.n[0],E,p.p[1]+I*p.d[1]+_*p.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);Do(p)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let T=0;T<4;T++){const E=(T+1)%4;k.quad(S[T],S[E],M[E],M[T])}};r(s(ca[1],ca[2]),.0625,.306,.11,.173),r(s(ca[2],ca[3]),1.24,1.046,0,.203),v(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const p of[1,2.8]){const w=n+2.04;v(t.timberDark,p-.47,p+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=p+.235*b;Go(t,v,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),v(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=p+b*.5;v(t.painted,z-.03,z+.03,0,.081,n,w+.06)}v(t.painted,p-.47,p+.47,0,.081,w,w+.06),i(t.painted,p-.47,p+.47,.027,.081,w)}ml(t,g,n,[.3,2,3.81],1.82,.18)}function ml(t,o,e,n,s,c,a){const h=Do(o),u=(S,M,k)=>[o.p[0]+S*o.d[0]+M*o.n[0],k,o.p[1]+S*o.d[1]+M*o.n[1]],g=(S,M,k,A,T,E)=>S.quad(u(M,A,E),u(M,T,E),u(k,T,E),u(k,A,E)),v=n[n.length-1],d=e+2.08,l=e+2.22,i=2.06,f=a?l+a.rise:e+2.7,r=S=>f+(l-f)*S/i,p=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,s-.053,s+.053,e,d);const b=(S,M,k,A)=>{for(const E of[p,w])h(t.timberDark,S,M,k,A,E,E+.053),g(t.timberDark,S,M,k,A,E);const T=M-S<1.25&&M-S>A-k?7:10;for(let E=1;E<T;E++){const G=A-k>M-S?(S+M)/2:S+(M-S)*E/T,P=A-k>M-S?k+(A-k)*E/T:(k+A)/2;h(t.timberDark,G-.019,G+.019,P-.019,P+.019,p+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,s-.032,s+.032);for(const S of[n[0],v])b(S-.032,S+.032,0,s-.053);const x=c+3.78,z=S=>r(S)-.08,y=(S,M,k,A,T,E,G)=>{const P=[[M,A],[k,A],[k,T],[M,T]],I=P.map(([R,D])=>u(R,D,E(D))),_=P.map(([R,D])=>u(R,D,G(D)));S===t.roof&&t.roof.quad(I[0],I[1],I[2],I[3]);const L=S===t.roof?t.painted:S;L.quad(_[0],_[3],_[2],_[1]);for(let R=0;R<4;R++){const D=(R+1)%4;L.quad(_[R],_[D],I[D],I[R])}};y(t.roof,c,x,0,i,r,z),y(t.timberDark,c,x,s-.07,s+.07,z,()=>d);for(let S=0;S<7;S++){const M=n[0]+(v-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,s-.07,z,k),y(t.timber,M-.043,M+.043,s+.07,i-.018,z,k)}for(let S=0;S<18;S++){const M=c+(S+.5)*.21,k=i+.096+.008*Math.sin(4.1*S),A=(T,E,G=0)=>{const P=Math.PI*T/8;return u(M-(.098-G)*Math.cos(P),E,r(E)-.012+(.089-G)*Math.sin(P))};if(a){const T=(i-.25)/(a.courses-1);for(let E=0;E<a.courses-1;E++){const G=E*T,P=G+T+.029+.006*Math.sin(S*3.1+E),I=(_,L,R)=>{const D=Math.PI*_/8;return u(M-(.098+.006*R)*Math.cos(D),L,r(L)-.012+(.089+.022*R)*Math.sin(D))};for(let _=0;_<8;_++){const L=I(_,P,1),R=I(_+1,P,1);t.eaveClay.quad(A(_,G),A(_+1,G),R,L),t.eaveClay.quad(L,R,A(_+1,P),A(_,P))}}}for(let T=0;T<8;T++){const E=A(T,k),G=A(T+1,k),P=A(T,k,.021),I=A(T+1,k,.021),_=i-.25;t.eaveClay.quad(A(T,_),A(T+1,_),G,E),t.eaveClay.quad(P,I,A(T+1,_,.021),A(T,_,.021)),t.eaveClay.quad(E,G,I,P),t.eaveClay.quad(A(T,_,.021),A(T+1,_,.021),A(T+1,_),A(T,_))}for(const T of[0,8]){const E=A(T,k),G=A(T,k,.021),P=A(T,i),I=A(T,i,.021);T===0?t.eaveClay.quad(P,E,G,I):t.eaveClay.quad(I,G,E,P)}}}const m1=Rn.find(t=>t.id==="6265201UF1366N_part3").ring,v1=Rn.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),Jn=m1.slice(19,24),vl=3.24;function gl(t,o){const e=Do(o),n=t.painted,s=t.timberDark,c=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l];function a(d,l,i,f,r,p,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=d+l*S,k=r-w*S*S;return[c(M,f,k),c(M,f,k+p),c(M,i,k+p),c(M,i,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(d,l,i,f,r,p=.126,w=.071,b=.105){const x=s.seed;s.seed=13,e(s,d-l,d+l,-.008,.023,i,f),s.seed=12;const z=2*l/r;for(let y=0;y<r;y++){const S=d-l+z*y+.004,M=S+z-.008;Tc(o,e,S,M,i+.024,f-.004,.022,s);const k=i+(f-i)*.426;e(s,S,M,.056,.069,k,k+.055)}s.seed=x,u(d,l,i,f,p,w,b),e(t.eaveClay,d-l,d+l,-.003,p+.017,i,i+.026)}function u(d,l,i,f,r,p,w){for(const x of[-1,1]){const z=d+x*(l+p/2);e(n,z-p/2,z+p/2,-.01,r,i,f+.055)}const b=x=>f-w*((x-d)/l)**2;for(let x=0;x<20;x++){const z=d-l+x*l/10,y=z+l/10;n.quad(c(y,r,b(y)),c(z,r,b(z)),c(z,r,f+.055),c(y,r,f+.055)),n.quad(c(y,r,b(y)),c(y,0,b(y)),c(z,0,b(z)),c(z,r,b(z)))}a(d,l,-.01,r,f+.055,.006)}function g(d){const l=s.seed;s.seed=12;const i=.875,f=Gs+.15,r=f+1.9,p=r-.28,w=1.25,b=.965;u(d,i,f,r,.218,w-i,.28),a(d,w,-.01,.218,r+.061,3.5-r-.061),e(n,d-b+.01,d+b-.01,0,.34,Gs,f-.03),e(t.terra,d-b,d+b,-.005,.365,f-.03,f),t.terra.quad(c(d-b,.34,f-.03),c(d-b,.365,f-.03),c(d+b,.365,f-.03),c(d+b,.34,f-.03)),e(s,d-i,d+i,-.008,.031,f,r),e(s,d-.027,d+.027,.03,.066,f,r);for(const x of[-1,1]){const z=d+x*i/2,y=d+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,Gs,f);const M=i/2-.08;e(t.glass,z-M,z+M,.029,.037,f+.21,p-.09);for(const P of[z-M,z+M])e(s,P-.013,P+.013,.031,.052,f+.21,p-.09);for(const P of[f+.21,p-.09])e(s,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,I)=>{const[_,,L]=c(d+x*P,I,0);return[_,L]},A=k(.842,.084),T=k(.653,.095),E=k(.799,.513),G=k(.747,.513);for(const[P,I]of[[A,E],[G,T]]){const _=Ic(P,I,o.H),L=Do(_);Tc(_,L,.005,_.len-.005,f+.028,p-.014,-.017,s),L(s,.005,_.len-.005,-.023,.023,f+.719,f+.781)}for(const P of[f+.18,p-.25]){const[I,_]=k(.773,.513);t.ironB.obox(I,_,o.d[0],o.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],o.d[0],o.d[1],.074,.034,P,P+.086)}}s.seed=l}function v(d,l){e(n,d-.037,d+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,d-.066,d+.066,l+.083,l+.161,2.036,2.28);for(const i of[-.073,0,.073])e(n,d+i-.012,d+i+.012,l+.076,l+.168,2.03,2.29);for(const i of[1.996,2.29])a(d,.098,l+.053,l+.195,i,.034),a(d,.057,l+.072,l+.176,i+(i<2?-.032:.034),.032)}return{course:a,opening:h,lamp:v,gateEntrance:g}}function hd(t,o,e){const{opening:n,course:s,lamp:c,gateEntrance:a}=gl(t,o),h=o.len/2;if(e===25){a(h);for(const u of[-1,1])c(h+u*1.08,.218);s(h,1.295,-.01,.26,3.5,.054),s(h,1.32,-.01,.3,3.554,.055),s(h,1.294,-.01,.273,3.609,.104),s(h,1.35,-.01,.32,3.713,.066),s(h,1.269,-.01,.247,3.779,.327),s(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),s(h,.54,-.01,.158,5.431,.28),s(h,.593,-.01,.201,5.711,.072),s(h,.489,-.01,.155,5.885,.049,.085),s(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,Gs,2.6,4,.129,.151,.115);for(const u of[-1,1])c(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);s(h,.985,-.01,.129,2.661,.156),s(h,1.012,-.01,.155,2.917,.047,.139),s(h,1.052,-.01,.186,2.964,.055,.15),s(h,1.096,-.01,.231,3.019,.052,.162),s(h,.085,0,.142,4.09,1.184),s(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,Gs,2.62,2);s(h,h+.036,-.016,.182,3.043,.062),s(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,o.len-.126]){const g=Do(o);g(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),g(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function fd(t,o){const e=vl,n={rise:1.17,courses:7};for(let a=0;a<Jn.length-1;a++){const h=a===1?Math.max(o,e+2.22+n.rise+.105-.55):o,u=Ic(Jn[a],Jn[a+1],h),{p:g,q:v}=u;t.painted.quad([v[0],e,v[1]],[g[0],e,g[1]],[g[0],o,g[1]],[v[0],o,v[1]]),h>o&&Do(u)(t.stucco,-.02,u.len+.02,-.22,0,o,h),S1(t,u)}const s=Ic(Jn[1],Jn[2],o),{opening:c}=gl(t,s);t.terra.horizontal([...v1,...Jn.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])c(a,.443,e,e+2.055,2,.099,.052);ml(t,s,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Vc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function dd(t,o,e,n){const s=Vo,c=2.91,a=.715,h=.935,u=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*i],g=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,s,c),t.timberDark.seed=10;for(let l=0;l<4;l++){const i=n-a+l*a/2;Go(t,e,i+.004,i+a/2-.004,s+.018,c-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=g;for(const l of[-1,1]){const i=n+l*a,f=n+l*h;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,s,3)}const v=l=>c-.1*(l/a)**2;for(let l=0;l<16;l++){const i=a*(l/8-1),f=a*((l+1)/8-1),r=v(i),p=v(f);t.painted.quad(u(f,.345,p),u(i,.345,r),u(i,.345,3),u(f,.345,3)),t.painted.quad(u(f,.345,p),u(f,0,p),u(i,0,r),u(i,.345,r))}const d=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(u(-l,0,f),u(-l,i,f),u(l,i,f),u(l,0,f))};d(1.04,.915,3,3.105),d(1.165,1.018,3.105,3.18)}function pd(t,o,e,n){if(!Vc(o))return;const s=3.4,c=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,c);for(const l of[-1,1]){const i=n+l*.212;Go(t,e,i-.206,i+.206,s+.008,c-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,s+1.29,s+1.35)}const a=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>c-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),f=.85*((l+1)/13-.5),r=h(i),p=h(f);t.painted.quad(a(f,p,.17),a(i,r,.17),a(i,c,.17),a(f,c,.17)),t.painted.quad(a(f,p,.17),a(f,p,0),a(i,r,0),a(i,r,.17))}const u=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(a(-l,f,0),a(-l,f,i),a(l,f,i),a(l,f,0))};u(.61,.25,c+.17,c+.228),u(.533,.182,c+.228,c+.352),u(.688,.32,c+.352,c+.422);const g=(l,i,f)=>[a(-l,f,0),a(l,f,0),a(l,f,i),a(-l,f,i)],v=g(.56,.226,c+.422),d=g(.406,.136,c+.623);for(let l=1;l<4;l++){const i=(l+1)%4;t.painted.quad(v[l],v[i],d[i],d[l])}t.painted.quad(d[0],d[1],d[2],d[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)pl(o,n-.91+l*.12,3.755,.91)}function ud(t,o){const e=$o.awnings.find(d=>d.id==="np-awning-blue-stripes"),n=Do(o),s=o.len/2,c=o.len*75/328,a=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l],h=Vo,u=h+e.height+e.drop,g=u+.17,v=Math.min(o.H-.35,5.54);for(const[d,l]of[[h,u-.44],[g,v]]){n(t.timberDark,s-c,s+c,-.01,.024,d,l+.105);for(let w=0;w<4;w++){const b=s-c+w*c/2;Go(t,n,b+.005,b+c/2-.005,d,l,.022)}for(const w of[-1,1]){const b=s+w*(c+.105);n(t.painted,b-.105,b+.105,-.01,.155,d,l+.12)}const i=c+.21,f=w=>l+.095*(1-((w-s)/i)**2),r=d===g?.32:.21,p=d===g?.224:.2;for(let w=0;w<16;w++){const b=s-i+w*i/8,x=b+i/8,z=f(b),y=f(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,r,y+.15),a(b,r,z+.15),a(b,r,z+p),a(x,r,y+p)),S.quad(a(x,r,y+p),a(b,r,z+p),a(b,0,z+p),a(x,0,y+p)),S.quad(a(x,r,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,r,z+.15))}for(const w of[-1,1]){const b=s+w*i;if(d===g){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(r,l+.15,l+p)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,s-c-.26,s+c+.26,-.01,.275,g-.1,g);for(const d of[g+.06,g+.76]){n(t.ironB,s-c-.08,s+c+.08,.215,.242,d,d+.026);for(const l of[-1,1]){const i=s+l*(c+.07);n(t.ironB,i-.012,i+.012,.14,.24,d,d+.026)}}for(let d=-8;d<=8;d++){const l=s+d*c/8;n(t.ironB,l-.009,l+.009,.219,.237,g,g+.78),d%2===0&&Math.abs(d)<8&&pl(o,l,g+.39,.228)}}function md(t){const o=$o.arches.find(z=>z.id==="np-alley-arch"),[e,n]=o.from,[s,c]=o.to,a=Math.hypot(s-e,c-n),h=a/2,u=o.depth/2,g=(s-e)/a,v=(c-n)/a,d=(h*h+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-d+Math.sqrt(d*d-z*z),i=(g*(-184.11-s)+v*(4.2-c))/(-v*(-184.11-s)+g*(4.2-c)),f=z=>Math.max(-u,(z-h+.002)/i),r=(z,y,S)=>[e+g*(z+h)-v*y,S,n+v*(z+h)+g*y],p=t.painted,w=z=>[r(z,f(z),l(z)),r(z,u,l(z)),r(z,u,l(z)-.04),r(z,f(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*i),b.sort((z,y)=>z-y);let x=w(-h);p.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;p.quad(x[S],x[M],y[M],y[S])}x=y}p.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([T,E])=>r(y+T,E,-.03)),A=M.map(([T,E])=>r(y+T,E,l(y+T)-.035));for(let T=0;T<4;T++){const E=(T+1)%4;p.quad(k[T],k[E],A[E],A[T])}p.quad(A[0],A[1],A[2],A[3])}}function t2(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=$o.awnings.find(w=>w.id===e),[s,c]=n.wall,a=Math.hypot(c[0]-s[0],c[1]-s[1]),h=[(c[0]-s[0])/a,(c[1]-s[1])/a],u=n.out,g=Do({p:s,d:h,n:u}),v=o?n.depth:Math.min(1.85,n.depth),d=(o?Vo:1.22-.82)+n.height+n.drop,l=d-n.drop*v/n.depth,i=new ze,f=(w,b,x)=>[s[0]+h[0]*w+u[0]*b,x,s[1]+h[1]*w+u[1]*b],r=f(0,v,l),p=f(a,v,l);i.quad(r,p,f(a,0,d),f(0,0,d)),i.quad(f(0,v,l-.22),f(a,v,l-.22),p,r),g(t.painted,0,a,-.018,.065,d-.055,d+.028),g(t.painted,0,a,v-.072,v+.008,l-.04,l+.02);for(const w of[.06,a-.06])g(t.ironB,w-.014,w+.014,-.01,.046,l-.04,d),g(t.ironB,w-.014,w+.014,.045,v-.06,l-.035,l-.008);return i}function Tc(t,o,e,n,s,c,a,h){for(const r of[e,n-.05])o(h,r,r+.05,a,a+.035,s,c);for(const r of[s,c-.06])o(h,e+.05,n-.05,a,a+.035,r,r+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,g=e+.046,v=n-.046,d=(r,p,w)=>[t.p[0]+r*t.d[0]+(a+p)*t.n[0],w,t.p[1]+r*t.d[1]+(a+p)*t.n[1]],l=Math.round((c-s-.12)/.055),i=(c-s-.12)/l,f=h.seed;f===12&&(h.seed=14);for(let r=0;r<l;r++){const p=s+.06+r*i,w=[[.033,p],[.011,p+i],[.002,p+i],[.024,p]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?g:v,k=u?v:g;h.quad(d(M,x,z),d(k,x,z),d(k,y,S),d(M,y,S))}}h.seed=f}function vd(t,o,e){const[n,s]=$o.awnings.find(g=>g.id==="np-awning-grey").wall,c=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,h=Ja,u=h+2.21;e(t.glass,c-a,c+a,-.01,.012,h,u),e(t.timberDark,c-.028,c+.028,.008,.052,h,u),e(t.timberDark,c-a,c+a,.008,.05,h,h+.095),e(t.timberDark,c-a,c+a,.008,.05,u-.074,u),e(t.painted,c-a-.08,c+a+.08,-.008,.135,h,h+.031),e(t.painted,c-a-.08,c+a+.08,-.008,.118,u,u+.093);for(const g of[-1,1]){const v=c+g*a;e(t.timberDark,v-.04,v+.04,-.008,.077,h+.03,u);const d=v-g*.05;e(t.timber,d-.012,d+.012,.01,.038,h+.095,u-.074),e(t.timberDark,d-.009,d+.009,.037,.048,h+.095,u-.074);const l=v+g*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),Tc(o,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const i of[h+.26,u-.26])e(t.ironB,v-.054,v+.054,.036,.086,i,i+.047)}}function gd(t,o,e,n,s){const c=a=>{const h=a.map(([i,f,r])=>{const p=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,i,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[p(f,r),p(-f,r),p(-f,-.008),p(f,-.008)]}),u=t.painted,[g,v,d,l]=h[0];u.quad(l,d,v,g);for(let i=1;i<h.length;i++){const f=h[i-1],r=h[i];for(let p=0;p<3;p++)u.quad(f[p],f[p+1],r[p+1],r[p])}u.quad(...h[h.length-1])};c([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),c([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function wd(t,o,e,n){const s=Do(o),c=o.len;if(c<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,u=nd.some(({box:[l,i,f,r],facing:p})=>a>=l&&a<=f&&h>=i&&h<=r&&p[0]*o.n[0]+p[1]*o.n[1]>.5),g=Math.max(1,Math.floor((c-.6)/2.5)),v=c/g,d=o.H>4.5;for(let l=0;l<g;l++){const i=v*(l+.5),f=Nr(o),r=l===0&&f?3.62:3.4,p=cd(o),w=o.kind==="pool"&&Vc(o),b=f&&l===0||p||w?jo([...Object.values(t).map(y=>y.idx),Ha,no]):void 0,x=e();if(x<.42?(Rs(t,s,i,.95,.85,1.95),e()<.6&&(Go(t,s,i-.46,i-.01,.86,1.94,.008),Go(t,s,i+.01,i+.46,.86,1.94,.008)),Ec(t,s,i,.95,.85,1.95,.26),e()<.5&&fl(t,s,i+.85,.32)):x<.62?Kf(t,s,i,e()<.5?1:1.4,e):x<.78&&(Rs(t,s,i,.6,1.25,1.85),Ec(t,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!u&&!p){const y=Math.min(1,v*.42);Hf(t,o,i-y,i+y,2.45,1.15)}b&&(b(),w?dd(t,o,s,i):p?rd(t,o,s):vd(t,o,s));const z=f||p?jo([...Object.values(t).map(y=>y.idx),Ha,no]):void 0;if(d&&o.kind==="pool"&&e()<.5)u?Rs(t,s,i,.85,r,5.45):Yf(t,o,i,3.3,Math.min(1.9,v*.8));else if(d){const y=e();if(y<.55){Rs(t,s,i,.9,3.55,4.85);const S=e2(e)*1.3+.15,M=e2(e)*1.3+.15;Qi(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),Qi(t,o,i+.58,.46,3.55,4.85,M,1)}else y<.75?u?Rs(t,s,i,.85,r,5.45):ed(t,s,i,3.3):y<.85&&(Rs(t,s,i,.9,3.55,4.85),Go(t,s,i-.46,i-.01,3.56,4.84,.06),Go(t,s,i+.01,i+.46,3.56,4.84,.06))}if(z==null||z(),d&&f&&l!==1){const y=l===0?c*39/355:.75,S=r+1.24;Rs(t,s,i,y*2,r,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const T=i+M*(A*y/2+.006),E=i+M*((A+1)*y/2-.006);Tc(o,s,Math.min(T,E),Math.max(T,E),r+.012,S-.005,.026,t.timberDark)}const k=i+M*y;s(t.timberDark,Math.min(i,k),Math.max(i,k),.056,.071,r+.58,r+.64)}else{const k=i+M*(y+.12),A=k+M*.32;s(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,r,S),Go(t,s,Math.min(k,A),Math.max(k,A),r,S,.012,t.timberDark)}l===2&&gd(t,o,i,r,S)}d&&o.kind==="pool"&&pd(t,o,s,i),l%3===1&&e()<.7&&od(t,s,Math.min(c-.3,i+v*.5),2.25,n,o)}c>3&&e()<.75&&Fr(t,s,.25,o.H),c>7&&e()<.5&&Fr(t,s,c-.25,o.H)}function e2(t){return t()}function S1(t,o){const e=Do(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function n1(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),c=(.55+s)*.4,a=o.H-.06,h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=h(-.05,.55),g=h(o.len+.05,.55),v=h(o.len+.05,-s),d=h(-.05,-s),l=Math.hypot(.55+s,c);t.roof.quadUV([u[0],a,u[1]],[g[0],a,g[1]],[v[0],a+c,v[1]],[d[0],a+c,d[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([g[0],a-.05,g[1]],[u[0],a-.05,u[1]],[d[0],a+c-.05,d[1]],[v[0],a+c-.05,v[1]]),t.soffit.quad([u[0],a-.05,u[1]],[g[0],a-.05,g[1]],[v[0],a+c-.05,v[1]],[d[0],a+c-.05,d[1]]);const i=Do(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,r]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const w=new Ro(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*p-o.n[0]*.028,a+.018,r+o.d[1]*p-o.n[1]*.028),Ta.push(w)}}i(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+c),i(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+c-.02,a+c+.07),i(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+c+.07,a+c+.12);for(const f of[-.05,o.len+.05]){const r=h(f,.55),p=h(f,-s);t.stucco.quad([r[0],a-.05,r[1]],[p[0],a-.05,p[1]],[p[0],a+c-.03,p[1]],[r[0],a-.03,r[1]]),t.stucco.quad([r[0],a-.03,r[1]],[p[0],a+c-.03,p[1]],[p[0],a-.05,p[1]],[r[0],a-.05,r[1]])}}function Hn(t,o,e,n,s,c,a,h,u=c){const g=new $s;g.moveTo(-e,n),g.lineTo(-c,n),g.lineTo(-c,a),g.absellipse(0,a,c,u,Math.PI,0,!0),g.lineTo(c,n),g.lineTo(e,n),g.lineTo(e,s),g.lineTo(-e,s),g.lineTo(-e,n);const v=new Zs(g,{depth:h,bevelEnabled:!1,curveSegments:28}),[d,l]=pt(t,o,0),i=new go().makeBasis(new ht(t.az,0,-t.ax),new ht(0,1,0),new ht(t.ax,0,t.az));return i.setPosition(d,0,l),v.applyMatrix4(i),v}function ke(t,o,e,n,s,c,a,h){const[u,g]=pt(o,(e+n)/2,(s+c)/2);t.obox(u,g,o.ax,o.az,n-e,c-s,a,h)}function xd(t){const o=new ze,e=new rs;e.name="architecture";const n=new ze,s={stucco:new ze,painted:new ze,glass:new ze,timber:new ze,timberDark:new ze,ironG:new ze,ironB:new ze,terra:new ze,eaveClay:new ze,roof:new ze,lantern:new ze,ceramic:new ze,rubber:new ze,soffit:new ze,pane:new ze,awning:new ze,shutterG:new ze,coir:new ze,hose:new ze},c=[],a=[],h=[],u=[],g=Ge(eo.origin,eo.along),v=[];no=[],Ta=[],Ha=[];const d=Uf();for(const ct of G3)d.push([fs(ct)]);const l=Rn.filter(ct=>!ct.passage||ct.passage==="Calle Elena covered walkway").map(ct=>[fs(ct.ring),...ct.holes.map(fs)]);let i=[];try{i=pi.difference(pi.union(l[0],...l.slice(1)),...d)}catch(ct){console.warn("pilot: clipping failed",ct),i=l.map(ft=>ft)}const f=(ct,ft)=>{for(const zt of Rn)if(io(ct,ft,zt.ring)){const At=vn(zt.id)/4294967296;return zt.floors>=2?5.75+At*.5:zt.floors===1?3.15+At*.3:2.6}return 5.9};for(const ct of i){const ft=ct[0];if(Math.abs(ns(ft))<1.5)continue;let zt=0,At=0;for(const A0 of ft)zt+=A0[0],At+=A0[1];zt/=ft.length,At/=ft.length;let Dt=f(zt,At);if(!io(zt,At,ft)){const A0=ft[0],dt=ft[1];Dt=f((A0[0]+dt[0])/2+.01,(A0[1]+dt[1])/2+.01)}s.stucco.seed=vn(String(zt.toFixed(1)))%997/997;const It=Xt(vn(zt.toFixed(1)+"/"+At.toFixed(1)))()<.62,Et=ct.map((A0,dt)=>{const _t=A0.slice(0,-1),Tt=ns(_t);return(dt===0?Tt>0:Tt<0)?_t:_t.slice().reverse()}),Yt=Et[0],Qt=Yt.findIndex(A0=>Vs(A0,fc[0])),S0=Qt>=0&&[...ca,fc[3]].every((A0,dt)=>Vs(A0,Yt[(Qt+dt)%Yt.length]));S0&&ld(s,Dt);const y0=Yt.findIndex(A0=>Vs(A0,v1[0])),k0=y0>=0&&v1.every((A0,dt)=>Vs(A0,Yt[(y0+dt)%Yt.length]));k0&&fd(s,Dt);for(const A0 of Et)for(let dt=0;dt<A0.length;dt++){const _t=S0&&A0===Yt&&(dt-Qt+A0.length)%A0.length<ca.length,Tt=A0[dt],Nt=A0[(dt+1)%A0.length],m0=k0&&A0===Yt&&(dt-y0+A0.length)%A0.length<3,O0=m0&&Vs(Tt,v1[1])?1:[24,25].find(e0=>Vs(Tt,m1[e0])&&Vs(Nt,m1[e0+1])),ge=m0?vl:_t?ul:Dt,Wt=Nt[0]-Tt[0],o0=Nt[1]-Tt[1],n0=Math.hypot(Wt,o0);if(n0<.05)continue;const a0=[Wt/n0,o0/n0],Kt=[a0[1],-a0[0]],[v0,x0]=X0(Ao,(Tt[0]+Nt[0])/2,(Tt[1]+Nt[1])/2),g0=m0||O0?s.painted:v0>-2&&v0<32&&Math.abs(x0)<12?n:s.stucco,N0=dl(Tt,Nt);N0?Zf(s,{p:Tt,d:a0,n:Kt,len:n0,H:Dt},N0==="loggia"):g0.quad([Nt[0],-.02,Nt[1]],[Tt[0],-.02,Tt[1]],[Tt[0],ge,Tt[1]],[Nt[0],ge,Nt[1]],0,-.02);const w0=(Tt[0]+Nt[0])/2+Kt[0]*.5,r0=(Tt[1]+Nt[1])/2+Kt[1]*.5;if(D3(w0,r0))continue;let C0="back";for(const e0 of _s)Cn(e0,w0,r0).d<e0.front+.6&&(C0="lane");w0>We.x0&&w0<We.x1&&r0>We.z0&&r0<We.z1&&(C0="pool");{const e0=r0>68?Gr:_r,d0=e0[0]-w0,le=e0[1]-r0,K0=Math.hypot(d0,le);C0==="back"&&K0<30&&(d0*Kt[0]+le*Kt[1])/K0>.55&&n0>2.5&&(C0="pool")}const ne=ps(ts[0],w0,r0,.6)||ps(ts[1],w0,r0,.8)||ps(ts[3],w0,r0,.8);ne&&(C0="back");const we=d3(w0,r0)||O0?jo([...Object.values(s).map(e0=>e0.idx),no,Ta,a,Ha]):void 0,D0={p:Tt,q:Nt,d:a0,n:Kt,len:n0,H:Dt,kind:C0};let Ht=.2;{const e0=(Tt[0]+Nt[0])/2,d0=(Tt[1]+Nt[1])/2;for(;Ht<8&&io(e0-Kt[0]*Ht,d0-Kt[1]*Ht,ft);)Ht+=.2}if(C0==="back"&&!ne&&A0===Et[0]&&n0>2.4){const e0=(Tt[0]+Nt[0])/2+Kt[0]*1.6,d0=(Tt[1]+Nt[1])/2+Kt[1]*1.6;let K0=e0>h1.x0-12&&e0<h1.x1+12&&d0>h1.z0-12&&d0<h1.z1+12&&!Ji(i,e0,d0);for(const te of ts)ps(te,e0,d0,.6)&&(K0=!1);K0&&Qf(s,D0,Xt(vn("b"+Tt[0].toFixed(2)+","+Tt[1].toFixed(2))))}if(ad(D0))ud(s,D0),h.push({p:Tt,q:Nt,n:Kt,top:Math.min(Dt,3.2)});else if(C0==="lane"||C0==="pool"){const e0=Xt(vn(Tt[0].toFixed(2)+","+Tt[1].toFixed(2)));wd(s,D0,e0,a),e0()<.35&&n0>2&&h.push({p:Tt,q:Nt,n:Kt,top:Math.min(Dt,3.2),shadeHost:Nr(D0)})}if(m0||O0){we==null||we(),O0&&hd(s,D0,O0),m0||S1(s,D0);continue}_t||A0!==Et[0]||(Nr(D0)||id(D0)||Vc(D0)||Vs(Tt,m1[26])&&Vs(Nt,m1[27])?S1(s,D0):It||C0==="lane"||C0==="pool"?n0>.8&&n1(s,D0,Ht/2-.05):N0==="loggia"?Jf(s,D0):n0>.3&&S1(s,D0)),we==null||we()}if(It&&Math.abs(ns(ft))>28&&io(zt,At,ft)){const A0=Xt(vn("ch"+zt.toFixed(1))),dt=zt+(A0()-.5)*1.5,_t=At+(A0()-.5)*1.5;io(dt,_t,ft)&&td(s,dt,_t,Dt-.1,1.7+A0()*.5)}try{const A0=S0?fc.slice(0,3).concat([...Yt.slice(Qt),...Yt.slice(0,Qt)].slice(ca.length)):k0?Jn.concat([...Yt.slice(y0),...Yt.slice(0,y0)].slice(v1.length)):Yt;s.painted.horizontal(A0,Dt,!0,void 0,Et.slice(1))}catch{}}const r=z0,p=6.15,w=ms;s.painted.horizontal(Be(r,0,w,-Z0-.26,Z0+.26),sn,!1),ke(s.stucco,r,0,w,-Z0-.3,Z0+.3,sn,p);const{risers:b,rampLength:x,rampAcross:z}=uo.level,y=(ct,ft,zt,At)=>{const Dt=Be(r,ct,ft,zt,At);for(let It=0;It<4;It++){const[Et,Yt]=Dt[It],[Qt,S0]=Dt[(It+1)%4];s.terra.quad([Et,0,Yt],[Et,Y0,Yt],[Qt,Y0,S0],[Qt,0,S0])}s.terra.horizontal(Dt,0,!1)};y(b[2]+.04,w,-Z0,z[0]),y(uo.level.rampLength,w,z[0],Z0),y(ro.a0,ro.a1,-ro.hw,ro.hw);const S=Y0/b.length;for(let ct=0;ct<2;ct++){const ft=b[ct];ke(s.painted,r,ft,b[ct+1],-Z0,z[0],0,(ct+1)*S-.03),ke(s.terra,r,ft+.04,b[ct+1],-Z0,z[0],(ct+1)*S-.03,(ct+1)*S),ke(s.painted,r,ft,ft+.04,-Z0,z[0],(ct+1)*S-.03,(ct+1)*S+.004)}ke(s.painted,r,b[2],b[2]+.04,-Z0,z[0],0,Y0+.004);{const ct=z[0],ft=Z0,zt=pt(r,0,ct),At=pt(r,0,ft),Dt=pt(r,x,ct),It=pt(r,x,ft);s.rubber.quad([zt[0],0,zt[1]],[At[0],0,At[1]],[At[0],.005,At[1]],[zt[0],.005,zt[1]]),s.rubber.quad([zt[0],.005,zt[1]],[At[0],.005,At[1]],[It[0],Y0,It[1]],[Dt[0],Y0,Dt[1]]),s.painted.quad([zt[0],0,zt[1]],[Dt[0],0,Dt[1]],[Dt[0],Y0,Dt[1]],[zt[0],.005,zt[1]])}const M=[],k=Z0-.05;M.push(Hn(r,-.3,Z0+.3,0,p,k,1.72,.3,k*ll)),M.push(Hn(r,w-.3,Z0+.3,Y0-.01,p,1.15,Y0+1.42,.32));const A=new Set(M),T=(ct,ft)=>{const zt=ct.map(([At,Dt])=>pt(r,At,Dt));s.painted.horizontal(zt,ft,!1),s.painted.horizontal(zt,ft+.08);for(let At=0;At<zt.length;At++){const[Dt,It]=zt[At],[Et,Yt]=zt[(At+1)%zt.length];s.painted.quad([Et,ft,Yt],[Dt,ft,It],[Dt,ft+.08,It],[Et,ft+.08,Yt])}};for(const ct of[-1,1]){const ft=Z0+.004,zt=ro.hw+.004,At=[[w-.36,1.11],[w+.08,1.11],[w+.08,zt],[w+.016,zt],[w+.016,1.154],[w-.296,1.154],[w-.296,ft],[w-.36,ft]];ct<0&&At.reverse(),T(At.map(([Dt,It])=>[Dt,It*ct]),Y0+1.37)}T([[-.36,-Z0-.3],[-.28,-Z0-.296],[-.28,-Z0+.046],[-.36,-Z0+.05]],1.67);const E=ro;ke(s.stucco,r,E.a0,E.a1+.3,-E.hw-.3,-E.hw,0,3.4);const G=(ct,ft,zt,At,Dt,It,Et)=>{const Yt=Dt>0?Math.min(zt,E.a1-.205):zt;ke(ct,r,ft,Yt,E.hw-Dt,E.hw-At,It,Et),It>0&&ct.horizontal(Be(r,ft,Yt,E.hw-Dt,E.hw-At),It,!1)},P=.165;G(s.stucco,E.a0,E.a1+.3,-.3,-P,0,3.4);let I=E.a0;for(const[ct,ft,zt,At]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Dt=ct-ft,It=ct+ft;G(s.stucco,I,Dt,-P,0,0,3.4),G(s.terra,Dt,It,-P,0,0,Y0+.04);const Et=new $s;Et.moveTo(-ft,zt),Et.quadraticCurveTo(0,zt+2*At,ft,zt),Et.lineTo(ft,3.4),Et.lineTo(-ft,3.4),Et.closePath();const Yt=new Zs(Et,{depth:P,bevelEnabled:!1,curveSegments:16}),[Qt,S0]=pt(r,ct,E.hw);Yt.applyMatrix4(new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Qt,0,S0)),M.push(Yt);for(let y0=0;y0<8;y0++){const k0=1.38+.084*y0;G(s.ceramic,ct-.04,ct+.04,-P,-P+.012,k0,k0+.081)}I=It}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,I,12.33,-P,0,0,3.4),G(s.stucco,12.71,E.a1+.3,-P,0,0,3.4),G(s.stucco,12.33,12.71,-P,0,0,.82),G(s.stucco,12.33,12.71,-P,0,2.46,3.4),G(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Ec(s,G,12.52,.38,.85,2.43,.095,!0);const _=c1.opening/2+c1.pierWidth/2,L=.075,R=_-c1.pierWidth/2,D=(R+L)/2,j=Y0+2,C=j-Y0-.06,F=C/2,K=E.a1;for(const ct of[-_,0,_]){const ft=ct===0?L:c1.pierWidth/2;ke(s.painted,r,K-.13,K+.13,ct-ft,ct+ft,Y0,j),ke(s.painted,r,K-.17,K+.17,ct-ft-.04,ct+ft+.04,j-.055,j)}const st=(ct,ft,zt,At,Dt,It)=>{const Et=Yt=>{const Qt=Math.abs(Yt),S0=Qt<At?Qt/At:1+(Qt-At)/(zt-At);return Dt+It*(.74-.26*Math.cos(S0*Math.PI))};for(const Yt of[!1,!0]){const Qt=new $s,S0=Yt?.36:.28;Qt.moveTo(-zt,Yt?Et(-zt)-.044:Dt);for(let dt=1;dt<=24;dt++){const _t=zt*(dt/12-1);Qt.lineTo(_t,Yt?Et(_t)-.044:Dt)}for(let dt=24;dt>=0;dt--){const _t=zt*(dt/12-1);Qt.lineTo(_t,Et(_t)-(Yt?0:.044))}Qt.closePath();const y0=new Zs(Qt,{depth:S0,bevelEnabled:!1}),[k0,A0]=pt(r,ct-S0/2,ft);y0.applyMatrix4(new go().makeBasis(new ht(-r.cx,0,-r.cz),new ht(0,1,0),new ht(r.ax,0,r.az)).setPosition(k0,0,A0)),M.push(y0)}};st(K,0,E.hw,D,j,.16);for(const ct of[-1,1]){const ft=ct*D,zt=(R-L)/2,At=ft-.0425,Dt=ft+.0425,It=j+.014;ke(s.ironB,r,K-.151,K-.138,At,Dt,It,It+.08),s.ironB.horizontal(Be(r,K-.151,K-.138,At,Dt),It,!1);const Et=(S0,y0,k0,A0)=>ke(s.ironB,r,K-y0,K+y0,ft+S0-y0,ft+S0+y0,Y0+k0,Y0+A0);for(const S0 of[-1,1]){Et(S0*(zt-.02),.019,.05,C);const y0=S0*(zt-.02)*.63;Et(y0,.011,.05,F-.042),Et(y0,.011,F+.042,C);const[k0,A0]=pt(r,K,ft+y0),dt=new xn(.045,.01,6,16);dt.rotateY(Math.atan2(-r.cz,r.cx)).translate(k0,Y0+F,A0),no.push(dt),Et(S0*(zt-.02)*.31,.009,.05,C);for(const _t of[-1,1]){const Tt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Nt,m0])=>{const[O0,ge]=pt(r,K,ft+S0*Nt);return new ht(O0,Y0+F+_t*m0,ge)});no.push(new Nn(new Sn(Tt),14,.007,5,!1))}}Et(0,.01,.05,C);const Yt=ft+ct*(zt-.02),Qt=ft-ct*(zt-.055);ke(s.ironB,r,K-.041,K+.029,Qt-.05,Qt+.05,Y0+F-.15,Y0+F+.025);for(const S0 of[.17,C-.405]){ke(s.ironB,r,K-.031,K+.031,Yt-.049,Yt+.049,Y0+S0,Y0+S0+.045);const[y0,k0]=pt(r,K-.028,Yt);no.push(Ss([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],y0,Y0+S0-.02,k0,10))}for(const S0 of[.05,C-.045])ke(s.ironB,r,K-.034,K+.034,ft-zt,ft+zt,Y0+S0,Y0+S0+.045)}const X=qo,it=Y0+2.25;for(const ct of[-1,1]){const ft=(Dt,It,Et,Yt,Qt,S0,y0)=>ke(Dt,r,It,Et,ct>0?Yt:-Qt,ct>0?Qt:-Yt,S0,y0);ft(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,0,it),ft(s.painted,X.a0,X.a1+.3,X.hw-.04,X.hw+.34,it,it+.07),ft(s.painted,X.a0+.3,X.a1-.3,X.path,X.path+.1,Y0,Y0+.16);const zt=pt(r,ct>0?X.a0+.4:X.a1-.4,ct*X.hw),At=pt(r,ct>0?X.a1-.4:X.a0+.4,ct*X.hw);h.push({p:zt,q:At,n:[-r.cx*ct,-r.cz*ct],top:it+.05});for(let Dt=X.a0+.6;Dt<X.a1-.4;Dt+=.6){const[It,Et]=pt(r,Dt,ct*(X.path+X.hw)/2+ct*.05);u.push({x:It,z:Et,nx:r.cx*ct,nz:r.cz*ct,width:X.hw-X.path-.12,lane:"garden",s:Dt})}}for(const ct of[-1,1]){const ft=(Dt,It,Et,Yt,Qt,S0,y0)=>ke(Dt,r,It,Et,ct>0?Yt:-Qt,ct>0?Qt:-Yt,S0,y0);ft(s.stucco,E.a0,E.a1+.3,E.hw,E.hw+.3,3.4,6.14),ft(s.painted,E.a0,E.a1+.32,E.hw-.025,E.hw+.32,6.14,6.22),ft(s.stucco,E.a1+.1,E.a1+.3,E.hw+.3,X.hw,0,6.14),ft(s.painted,E.a1+.08,E.a1+.32,E.hw+.32,X.hw,6.14,6.22),ft(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,it+.07,6.14),ft(s.painted,X.a0,X.a1+.3,X.hw-.025,X.hw+.32,6.14,6.22);const zt=E.a1-(ct>0?.98:1.38),At=ct>0?3.63:3.82;ft(s.timberDark,zt-.44,zt+.44,E.hw-.055,E.hw,At,5.25);for(let Dt=0;Dt<2;Dt++){const It=zt-.395+.405*Dt;ft(s.shutterG,It,It+.385,E.hw-.071,E.hw-.055,At+.04,5.21)}ft(s.terra,zt-.5,zt+.5,E.hw-.2,E.hw,At-.065,At),s.painted.horizontal(Be(r,zt-.5,zt+.5,ct*E.hw,ct*(E.hw-.2)),At-.065,!1);for(let Dt=-4;Dt<=4;Dt++)ft(s.ironB,zt+Dt*.11-.009,zt+Dt*.11+.009,E.hw-.168,E.hw-.15,At,At+.88);ft(s.ironB,zt-.46,zt+.46,E.hw-.18,E.hw-.14,At+.88,At+.915);for(const Dt of[zt-.46,zt+.44])ft(s.ironB,Dt,Dt+.02,E.hw-.14,E.hw,At+.88,At+.915)}{const zt=(At,Dt,It,Et,Yt,Qt)=>ke(At,r,27.85-Et,27.85+Et,-.52+Dt,-.52+It,Yt,Qt);for(const At of[-1,1]){const Dt=At*.575;zt(s.painted,Math.min(.99*At,1.54*At),Math.max(.99*At,1.54*At),.14,0,2.56);for(let It=-3;It<=3;It++){const Et=Dt+It*.135;zt(s.ironB,Et-.013,Et+.013,.017,.04,2.3)}for(const It of[.04,2.26])zt(s.ironB,Dt-.415,Dt+.415,.021,It,It+.04);if(At<0)for(let It=0;It<6;It++){const Et=Dt-.405+It*.135;ke(s.timber,r,27.85+.028,27.85+.075,-.52+Et,-.52+Et+.133,0,2.3)}}zt(s.painted,-.16,.16,.14,0,2.3),zt(s.painted,-.99,.99,.14,2.3,2.56),st(27.85,-.52,1.27,.575,2.56,.16),ke(s.painted,r,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),ke(s.stucco,r,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const rt=Rn.find(ct=>ct.id==="6265201UF1366N_part2");if(rt){const[ct,ft]=[...rt.ring].sort((_t,Tt)=>X0(r,..._t)[0]-X0(r,...Tt)[0]).slice(0,2).sort((_t,Tt)=>X0(r,..._t)[1]-X0(r,...Tt)[1]),zt=ft[0]-ct[0],At=ft[1]-ct[1],Dt=Math.hypot(zt,At),It=Dt/2,Et=Ge([(ct[0]+ft[0])/2,(ct[1]+ft[1])/2],[At,-zt]),Yt=(_t,Tt,Nt,m0,O0,ge,Wt)=>ke(_t,Et,Tt,Nt,m0,O0,ge,Wt),Qt=2.17,S0=1.08,y0=4.22,k0=5.7,A0=6.06,dt=2.2;M.push(Hn(Et,0,It,0,y0,S0,Qt,.32)),Yt(s.stucco,.32,dt,-It,It,Qt+S0,A0),s.soffit.horizontal(Be(Et,.32,dt,-S0,S0),Qt+S0,!1),Yt(s.painted,0,.32,-It,It,k0,A0),Yt(s.painted,-.035,.32,-.083,.083,y0,k0),Yt(s.painted,-.055,0,-It,It,k0,k0+.07),Yt(s.painted,-.052,0,-It,It,y0-.1,y0),Yt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Yt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Yt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Yt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Yt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const _t of[-.092,.092])Yt(s.ironB,-.353,-.329,_t-.012,_t+.012,3.51,3.83);for(const _t of[-1,1]){const Tt=(Nt,m0,O0,ge,Wt,o0,n0)=>Yt(Nt,m0,O0,_t>0?ge:-Wt,_t>0?Wt:-ge,o0,n0);Tt(s.stucco,.32,dt,S0,It,0,Qt+S0),Tt(s.painted,0,.32,It-.16,It,y0,k0),Tt(s.timberDark,.12,.32,.083,It-.16,y0,k0);for(let Nt=0;Nt<3;Nt++){const m0=(It-.3)/3,O0=.12+Nt*m0;if(Nt===2){Tt(s.timberDark,.065,.12,O0,O0+m0-.035,y0+.06,k0-.065);for(let ge=0;ge<18;ge++){const Wt=y0+.092+.074*ge;Tt(s.timber,.043,.065,O0+.023,O0+m0-.058,Wt,Wt+.042)}}else Tt(s.glass,.1,.12,O0,O0+m0-.035,y0+.06,k0-.065);Nt<2&&Tt(s.timberDark,.085,.1,O0,O0+m0-.035,y0+.67,y0+.703)}}for(const _t of[-1,1]){const Tt=_t<0?-It+.16:.083,Nt=_t<0?-.083:It-.16;Yt(s.painted,-.075,.12,Tt,Nt,y0,y0+.045),s.painted.horizontal(Be(Et,-.075,0,Tt,Nt),y0,!1)}for(let _t=0;_t<16;_t++){const[Tt,Nt]=pt(Et,-.589,(_t-7.5)*Dt/16),m0=new xn(.074,.012,5,9,Math.PI);m0.rotateY(Math.atan2(-Et.cz,Et.cx)).translate(Tt,A0-.081,Nt),Ta.push(m0)}n1(s,{p:ft,d:[-Et.cx,-Et.cz],n:[-Et.ax,-Et.az],len:Dt,H:A0},1.7)}ke(s.painted,r,X.a1-.032,X.a1+.232,-1.7,X.hw,it,it+.055),y(X.a0,X.a1+.3,-1.7,X.hw),ke(s.painted,r,X.a1,X.a1+.2,-1.7,X.hw,Y0,it),h.push({p:pt(r,E.a0+.2,E.hw),q:pt(r,E.a1-.2,E.hw),n:[-r.cx,-r.cz],top:3.4}),h.push({p:pt(r,E.a1-.2,-E.hw),q:pt(r,E.a0+.2,-E.hw),n:[r.cx,r.cz],top:3.4});const gt=[],Gt=[],Ot=new ze,Rt=new ze,Jt=(ct,ft,zt,At)=>{const[Dt,It]=pt(r,ct,ft),Et=new ht(-Math.sign(ft)*r.cx,0,-Math.sign(ft)*r.cz),Yt=new en().setFromUnitVectors(new ht(0,1,0),Et),Qt=Ss([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);gt.push(Qt.applyQuaternion(Yt).translate(Dt,Y0+zt,It)),gt.push(new _a(At,14,10).translate(Dt+.045*Et.x,Y0+zt,It+.045*Et.z))};for(const{side:ct,along:ft,width:zt,height:At,bays:Dt}of Xa){const It=(dt,_t,Tt,Nt,m0,O0,ge)=>ke(dt,r,_t,Tt,ct*Z0-Math.max(ct*Nt,ct*m0),ct*Z0-Math.min(ct*Nt,ct*m0),Y0+O0,Y0+ge),Et=ft-zt/2,Yt=ft+zt/2,Qt=6.55,S0=pa/2,y0=Dt[0]-S0,k0=Dt[1]+S0;for(const[dt,_t]of[[0,y0],[Dt[0]+S0,Et-.1],[Yt+.1,Dt[1]-S0],[k0,Qt-.44],[Qt+.44,w]])if(ct<0&&dt===0){const Tt=b[1],Nt=_t-.16,m0=-Oa-.06;It(s.painted,dt,Tt,m0,0,-Y0,2.65),It(s.painted,Tt,Nt,m0,-.18,-Y0,2.65),It(s.painted,Nt,_t,m0,0,-Y0,2.65),It(s.painted,Tt,Nt,-.18,0,-Y0,-.008),It(s.terra,Tt,Nt,-.18,0,-.008,0)}else It(s.painted,dt,_t,-Oa-.06,0,-Y0,2.65);It(Ot,y0,k0,-.025,.016,-.04,qs),It(s.painted,Et-.1,Yt+.1,-.3,0,At+.08,2.65),s.painted.horizontal(Be(r,Et-.1,Yt+.1,ct*Z0,ct*(Z0+.27)),Y0+At+.08,!1),It(s.terra,Et-.1,Yt+.1,-.26,-.025,0,qs);for(const dt of Dt){const _t=dt-S0,Tt=dt+S0,Nt=Oa,m0=qs;It(s.terra,_t,Tt,-Nt-.04,-.025,0,m0);const O0=new $s;O0.moveTo(-S0,2.1),O0.quadraticCurveTo(0,2.32,S0,2.1),O0.lineTo(S0,2.65),O0.lineTo(-S0,2.65),O0.closePath();const ge=new Zs(O0,{depth:Nt+.05,bevelEnabled:!1,curveSegments:18}),[Wt,o0]=pt(r,dt,ct*Z0+Math.min(ct,0)*(Nt+.05));ge.applyMatrix4(new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Wt,Y0,o0));const n0=new Te(ge,t.painted);n0.castShadow=n0.receiveShadow=!0,e.add(n0);const a0=ct>0&&dt===Dt[1],Kt=a0?s.timberDark:s.timber,v0=(Ht,e0,d0,le,K0,te,ee)=>It(Ht,dt+e0,dt+d0,le-Nt,K0-Nt,m0+te,m0+ee);v0(s.timberDark,-S0,S0,-.07,-.015,0,2.14),v0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);const x0=Kt.seed;for(const Ht of[-1,1])v0(s.timberDark,Ht*.438-.023,Ht*.438+.023,-.016,.036,0,2.045),Kt.seed=2,v0(Kt,Ht*.373-.036,Ht*.373+.036,.007,.026,.02,1.98),Kt.seed=x0;const g0=.337;Kt.seed=3;for(const Ht of[.02,.82,1.9])v0(Kt,-g0,g0,.007,.026,Ht,Ht+.08);for(let Ht=0;Ht<6;Ht++){const e0=-.33+Ht*.11;Kt.seed=(a0?-1:1)*(4+Ht);for(const[d0,le]of[[.1,.82],[.9,1.9]])v0(Kt,e0,e0+.106,.008,.017,d0,le)}Kt.seed=x0;const N0=ct<0&&dt===Dt[1],w0=a0?1.52:1.36,r0=a0?no:Gt,C0=(Ht,e0,d0,le,K0,te)=>{const ee=ct*(Z0+Nt-K0),Pe=ct*(Z0+Nt-le);Ht.horizontal(Be(r,dt+e0,dt+d0,Math.min(ee,Pe),Math.max(ee,Pe)),Y0+m0+te,!1)};C0(s.timberDark,-.415,.415,-.015,.008,.015),Kt.seed=3,C0(Kt,-.409,.409,.008,.026,.02);for(const Ht of[.82,1.9]){C0(Kt,-g0,g0,.017,.026,Ht),C0(Kt,-g0,-.33,.008,.017,Ht),C0(Kt,.326,g0,.008,.017,Ht);for(let e0=1;e0<6;e0++){const d0=-.33+e0*.11;C0(Kt,d0-.004,d0,.008,.017,Ht)}}if(Kt.seed=x0,a0)v0(s.ironB,-.096,.096,.016,.019,w0-.1,w0+.1),v0(s.glass,-.089,.089,.019,.021,w0-.093,w0+.093),C0(s.glass,-.089,.089,.019,.021,w0-.093),C0(s.ironB,-.096,.096,.017,.019,w0-.1),C0(s.ironB,-.004,0,.016,.017,w0-.1);else if(N0){const Ht=(d0,le)=>[[-d0,-d0],[d0,-d0],[d0,d0],[-d0,d0]].map(([K0,te])=>{const[ee,Pe]=pt(r,dt+K0,-Z0-Nt+le);return[ee,Y0+m0+w0+te,Pe]});let e0=Ht(.095,.008);for(const[d0,le]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const K0=Ht(d0,le);for(let te=0;te<4;te++){const ee=(te+1)%4;Kt.quad(e0[te],e0[ee],K0[ee],K0[te])}e0=K0}v0(s.glass,-.057,.057,.008,.02,w0-.057,w0+.057),C0(s.glass,-.057,.057,.017,.02,w0-.057)}else v0(s.glass,-.117,.117,.017,.02,1.23,1.49),C0(s.glass,-.117,.117,.017,.02,1.23);const ne=a0?.008:.011,ae=a0?.276:.36,we=Ht=>{const e0=Ht.getAttribute("uv");for(let d0=0;d0<e0.count;d0++)e0.setX(d0,-512);r0.push(Ht)};if(N0){const[Ht,e0]=pt(r,dt,-Z0-Nt),d0=new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Ht,Y0+m0+w0,e0),le=.045,K0=le-.0068,te=le+.0068,ee=[];for(let qe=0;qe<4;qe++)for(const[Ae,xe]of[[-te,-te],[-te,-.1343],[-K0,-.1343],[-K0,-te],[K0,-te],[K0,-.1343],[te,-.1343]])ee.push(new co(Ae,xe).rotateAround(new co,qe*Math.PI/2));const Pe=new $s(ee);Pe.holes.push(new Jl().moveTo(-K0,-K0).lineTo(-K0,K0).lineTo(K0,K0).lineTo(K0,-K0).closePath()),we(new Zs(Pe,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(d0));for(const qe of[-le,le])for(const Ae of[-.127,.127])for(const[xe,Re]of[[qe,Ae],[Ae,qe]])we(new Oo(.012,.012,.02).translate(xe,Re,.026).applyMatrix4(d0))}else for(const Ht of a0?[-.044,.044]:[-.11,0,.11]){const[e0,d0]=pt(r,dt+Ht,ct*(Z0+Nt-(a0?.03:.034)));we(new Ro(ne,ne,ae,10).translate(e0,Y0+m0+w0,d0));for(const Pe of a0?[w0-.126,w0+.126]:[1.19,1.53]){const[qe,Ae]=pt(r,dt+Ht,ct*(Z0+Nt-.023));no.push(new _a(.017,10,6).translate(qe,Y0+m0+Pe,Ae))}const[le,K0]=pt(r,dt,ct*(Z0+Nt-(a0?.044:.051))),te=new en().setFromUnitVectors(new ht(0,1,0),new ht(r.ax,0,r.az)),ee=a0?.008:.01;we(new Ro(ee,ee,ae,10).applyQuaternion(te).translate(le,Y0+m0+w0+Ht,K0))}if(a0){const Ht=new $s;Ht.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const e0=new Te(new Zs(Ht,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Za(null,new M0(.012,.019,.038),"elenaBlankTile")),[d0,le]=pt(r,dt,Z0-.009);e0.name="elena-blank-tile",e0.position.set(d0,Y0+2.325,le),e0.rotation.y=Math.atan2(-r.az,r.ax),e0.receiveShadow=!0,e.add(e0);const K0=(xe,Re)=>{const De=(Oe,Ce)=>{const[ye,_e]=pt(r,dt+Oe,Z0+Nt-Re);return[ye,Y0+m0+Ce,_e]},Ue=1.976+(xe-.406);return[De(-xe,0),De(-xe,Ue),De(xe,Ue),De(xe,0)]};let te=K0(.406,.007);for(const[xe,Re]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const De=K0(xe,Re);for(let Ue=0;Ue<3;Ue++)Kt.quad(te[Ue],De[Ue],De[Ue+1],te[Ue+1],xe,0);te=De}v0(s.ironB,-S0,-.431,.034,.078,1.49,1.61),s.ironB.horizontal(Be(r,_t,dt-.431,Z0+Nt-.078,Z0+Nt-.034),Y0+m0+1.49,!1);const[ee,Pe]=pt(r,dt-.32,Z0+Nt-.024),qe=new en().setFromUnitVectors(new ht(0,1,0),new ht(-r.cx,0,-r.cz)),Ae=xe=>Ss(xe,0,0,0,14).applyQuaternion(qe).translate(ee,Y0+m0+.86,Pe);no.push(Ae([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),gt.push(Ae([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else Jt(dt-.32,ct*(Z0+Nt-.025),m0+.86,.03);const D0=(Ht,e0,d0)=>{const le=ct*(Z0+e0),K0=d0/2,te=Be(r,Ht-K0,Ht+K0,le-K0,le+K0);if(a0)for(let ee=0;ee<4;ee++){const[Pe,qe]=te[ee],[Ae,xe]=te[(ee+1)%4],Re=Y0+m0+.004,De=Re+.002;s.terra.quad([Pe,Re,qe],[Pe,De,qe],[Ae,De,xe],[Ae,Re,xe])}Rt.horizontal(te,Y0+m0+.006,!0,(ee,Pe)=>{const[qe,Ae]=X0(r,ee,Pe);return[.5-ct*(qe-Ht)/d0,.5+ct*(Ae-le)/d0]})};if(a0){It(s.terra,dt-.36,dt+.36,-.76,-.16,m0,m0+.004);for(let Ht=0;Ht<12;Ht++)D0(dt+(Ht-5.5)*.06,.19,.057);for(const Ht of[-1,1])for(let e0=1;e0<=9;e0++)D0(dt+Ht*.33,.19+e0*.06,.057);It(s.coir,dt-.3,dt+.3,-.76,-.22,m0+.004,m0+.019)}else{It(s.painted,dt-.37,dt+.37,-.82,-.14,m0,m0+.004);for(let Ht=0;Ht<10;Ht++)D0(dt+(Ht-4.5)*.073,.18,.07);for(const Ht of[-1,1])for(let e0=1;e0<=8;e0++)D0(dt+Ht*.3285,.18+e0*.073,.07);It(s.coir,dt-.29,dt+.29,-.81,-.22,m0+.004,m0+.019)}It(s.painted,_t,_t+.022,-.46,-.38,1.16,1.25)}It(s.timberDark,Et-.1,Yt+.1,-.25,-.19,qs,At+.08);for(const dt of[Et-.1,Yt])It(s.timberDark,dt,dt+.1,-.19,-.135,qs,At),It(s.timber,dt+.016,dt+.084,-.135,-.128,qs,At);It(s.timberDark,Et-.1,Yt+.1,-.19,-.135,At,At+.08),It(s.timber,Et-.084,Yt+.084,-.135,-.128,At,At+.064);for(const dt of[Et,ft]){const _t=dt+zt/2;It(s.timberDark,dt+.004,_t-.004,-.19,-.16,qs+.004,At);for(const[Tt,Nt]of[[.12,.79],[.9,At-.1]]){const m0=(ge,Wt)=>{const o0=dt+.06+ge,n0=_t-.06-ge,a0=Tt+ge,Kt=Nt-ge,v0=(g0,N0)=>{const[w0,r0]=pt(r,g0,ct*(Z0+Wt));return[w0,Y0+N0,r0]},x0=[v0(o0,a0),v0(n0,a0),v0(n0,Kt),v0(o0,Kt)];return ct===1?x0.reverse():x0};let O0=m0(0,.16);for(const[ge,Wt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const o0=m0(ge,Wt);for(let n0=0;n0<4;++n0){const a0=(n0+1)%4;(ge===.028||ge===.037?s.timber:s.timberDark).quad(O0[n0],O0[a0],o0[a0],o0[n0])}O0=o0}s.timber.quad(O0[0],O0[1],O0[2],O0[3],dt,Tt)}}for(const dt of[-.042,.042])for(const _t of[.24,.85,1.81]){const[Tt,Nt]=pt(r,ft+dt,ct*(Z0+.154));gt.push(Ss([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Tt,Y0+_t-.03,Nt,10))}Jt(ft+ct*(zt/2-.042),ct*(Z0+.16),.85,.021),It(s.painted,Qt-.44,Qt+.44,-.3,0,0,.97),It(s.painted,Qt-.44,Qt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Be(r,Qt-.44,Qt+.44,ct*Z0,ct*(Z0+.17)),Y0+2.08,!1);const A0=ct>0?.019:.065;if(It(s.terra,Qt-.46,Qt+.46,-.25,A0,.96,1),s.terra.horizontal(Be(r,Qt-.46,Qt+.46,ct*Z0,ct*(Z0-A0)),Y0+.96,!1),It(s.timberDark,Qt-.44,Qt+.44,-.25,-.17,1,2.08),ct>0){const dt=(Nt,m0,O0,ge,Wt,o0,n0)=>{It(Nt,m0,O0,ge,Wt,o0,n0),Nt.horizontal(Be(r,m0,O0,Z0-Wt,Z0-ge),Y0+o0,!1)};for(const Nt of[Qt-.438,Qt+.002]){const m0=Nt+.068,O0=Nt+.368;for(const Wt of[Nt,O0])dt(s.timberDark,Wt,Wt+.068,-.17,-.11,1,2.08);for(const[Wt,o0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])dt(s.timberDark,m0,O0,-.17,-.11,Wt,o0);const ge=(Wt,o0,n0)=>{const[a0,Kt]=pt(r,Wt,Z0+n0);return[a0,Y0+o0,Kt]};for(const Wt of[1.095,1.58])for(let o0=0;o0<12;o0++){const n0=Wt+.006+o0*.034,a0=[[n0,.118],[n0+.01,.118],[n0+.029,.154],[n0+.019,.154]];for(let Kt=0;Kt<4;Kt++){const[v0,x0]=a0[Kt],[g0,N0]=a0[(Kt+1)%4];s.timberDark.quad(ge(m0,v0,x0),ge(m0,g0,N0),ge(O0,g0,N0),ge(O0,v0,x0),n0,m0)}}}const _t=6.17,Tt=(Nt,m0,O0,ge,Wt,o0,n0)=>dt(Nt,_t+m0,_t+O0,ge,Wt,o0,n0);Tt(s.ironB,-.178,.178,0,.003,.13,.39);for(const Nt of[-.178,.166])Tt(s.painted,Nt,Nt+.012,.003,.015,.13,.39);for(const Nt of[.13,.378])Tt(s.painted,-.166,.166,.003,.015,Nt,Nt+.012);Tt(s.painted,-.162,.162,.003,.009,.146,.374),Tt(s.painted,-.111,.111,.009,.016,.151,.369);for(const Nt of[.166,.326])Tt(s.painted,.153,.174,.009,.019,Nt,Nt+.032);Tt(s.ironB,-.147,-.132,.009,.014,.253,.267);continue}Go(s,It,Qt-.44,Qt,1,2.08,-.16,s.timberDark),Go(s,It,Qt,Qt+.44,1,2.08,-.16,s.timberDark),It(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const dt of[5.575,5.876])It(s.painted,dt,dt+.029,0,.019,.17,.45);for(const dt of[.17,.422])It(s.painted,5.604,5.876,0,.019,dt,dt+.028);for(let dt=0;dt<10;dt++){const _t=.198+.0224*dt;It(s.painted,5.604,5.876,.004,.014,_t,_t+.019)}}const s0=new Te(Us(Gt),t.ironGreen);s0.name="elena-door-grilles",s0.castShadow=s0.receiveShadow=!0,e.add(s0);const f0=new Te(Us(gt),t.brass);f0.name="elena-brass-knobs",e.add(f0);const U0=uo.signs[0],[p0,oe]=pt(r,Math.min(U0.along,x-U0.width/2-.05),Z0);v.push({x:p0,z:oe,y:Y0+U0.up,nx:-r.cx,nz:-r.cz,text:U0.text.join(" "),w:U0.width});const J0=uo.hatch;ke(s.painted,r,J0.along-J0.width/2,J0.along+J0.width/2,Z0-.025,Z0,J0.up-J0.height/2,J0.up+J0.height/2);const qt=new ze;xr(s,r,uo.lantern.along,sn,qt);const[Vt,E0]=pt(r,uo.lantern.along,0),I0=new Te(Ss([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Vt,sn-.386,E0,16),t.ceramicWhite);I0.name="elena-unlit-globe",e.add(I0);{const ct=pt(r,-.3,Z0+.3),ft=pt(r,-.3,-Z0-.3),zt=ft[0]-ct[0],At=ft[1]-ct[1],Dt=Math.hypot(zt,At),It=[zt/Dt,At/Dt];n1(s,{p:ct,d:It,n:[It[1],-It[0]],len:Dt,H:p})}{const ct=Po.gateway,ft=ct.opening[1],zt=ct.thickness/2,At=new $s;At.moveTo(-ft-.16,0),At.lineTo(-ft,0);const Dt=ct.archCrown+.033;At.lineTo(-ft,Dt),At.lineTo(ft,Dt),At.lineTo(ft,0),At.lineTo(ft+.16,0),At.lineTo(ft+.16,ct.top-.13),At.quadraticCurveTo(0,ct.top+.13,-ft-.16,ct.top-.13);const It=new Zs(At,{depth:ct.thickness,bevelEnabled:!1,curveSegments:24});It.rotateY(Math.atan2(W0.ax,W0.az));const[Et,Yt]=pt(W0,-zt,0);It.translate(Et,0,Yt),A.add(It),M.push(It);const Qt=(Wt,o0,n0,a0)=>{const Kt=new $s,v0=.145*(Wt/.98)**2,x0=ct.top-.005-v0-n0;Kt.moveTo(-Wt,x0),Kt.quadraticCurveTo(0,x0+2*v0,Wt,x0),Kt.lineTo(Wt,x0+a0),Kt.quadraticCurveTo(0,x0+a0+2*v0,-Wt,x0+a0);const g0=new Zs(Kt,{depth:2*o0,bevelEnabled:!1,curveSegments:24}),[N0,w0]=pt(W0,-o0,0);return g0.rotateY(Math.atan2(W0.ax,W0.az)).translate(N0,0,w0)},S0=Us([Qt(.98,.21,0,.085),Qt(.94,.178,.059,.063)]);A.add(S0),M.push(S0),ke(s.ironB,W0,-.141,.01,-ft,ft,ct.archCrown,Dt+.002),s.ironB.horizontal(Be(W0,-.141,.01,-ft,ft),ct.archCrown,!1);const y0=s.ironB.seed;for(const[Wt,o0,n0,a0]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Kt=a0/2,v0=Kt-n0;ke(s.ironB,W0,Wt-Kt,Wt+Kt,o0-Kt,o0+Kt,-.004,.002),s.ironB.seed=-3170,ke(s.ironB,W0,Wt-v0,Wt+v0,o0-v0,o0+v0,.002,.004),s.ironB.seed=y0;for(const x0 of[-1,1]){const g0=Wt+x0*(v0-.045);ke(s.ironB,W0,g0-.018,g0+.018,o0-.006,o0+.006,.004,.005)}}ke(s.ironB,W0,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Wt of[-.39,-.164])ke(s.ironB,W0,-3.45,-3.19,Wt,Wt+.014,.002,.005);for(let Wt=0;Wt<9;Wt++){const o0=-3.45+.03*Wt;ke(s.ironB,W0,o0,o0+.02,-.376,-.164,.002,.005)}s.ironB.seed=y0;for(const Wt of ct.points){const o0=X0(W0,Wt[0],Wt[1])[1],n0=Math.sign(o0),a0=(D0,Ht,e0,d0,le,K0,te)=>ke(D0,W0,Ht,e0,Math.min(d0*n0,le*n0),Math.max(d0*n0,le*n0),K0,te);a0(s.painted,-zt,zt,ft+.16,Math.abs(o0),0,ct.height),a0(s.painted,-zt-.025,zt+.025,ft+.14,Math.abs(o0),1.99,2.06);for(const D0 of[-zt-.025,zt])s.painted.horizontal(Be(W0,D0,D0+.025,n0*(ft+.14),o0),1.99,!1);const Kt=sl(n0),v0=pt(W0,Kt.a,Kt.c),x0=Ge(v0,[Kt.da*W0.ax+Kt.dc*W0.cx,Kt.da*W0.az+Kt.dc*W0.cz]),g0=(D0,Ht,e0,d0,le)=>{ke(s.ironB,x0,D0,Ht,-e0,e0,d0,le),s.ironB.horizontal(Be(x0,D0,Ht,-e0,e0),d0,!1)},N0=.72/6,w0=1.085;g0(0,.75,.014,.045,.076),g0(0,.75,.014,2.094,2.125);for(const D0 of[.015,.735])g0(D0-.014,D0+.014,.015,.073,2.097);for(const D0 of[w0-.335,w0+.335])g0(.026,.724,.009,D0-.006,D0+.006);for(let D0=1;D0<=5;D0++){const Ht=.015+N0*D0;if(D0===1||D0===5){g0(Ht-.007,Ht+.007,.0055,.074,w0-.041),g0(Ht-.007,Ht+.007,.0055,w0+.041,2.096);const[e0,d0]=pt(x0,Ht,0);no.push(new xn(.041,.007,6,16).rotateY(-Math.atan2(x0.az,x0.ax)).translate(e0,w0,d0))}else g0(Ht-.006,Ht+.006,.005,.074,2.096)}for(const D0 of[-1,1])for(const Ht of[-1,1]){const e0=d0=>{const le=d0.map(([K0,te])=>{const[ee,Pe]=pt(x0,.375+D0*K0,0);return new ht(ee,w0+Ht*te,Pe)});no.push(new Nn(new Sn(le),20,.0045,5,!1))};e0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),e0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const D0 of[-1,1])g0(.363,.387,.009,w0+D0*.244-.017,w0+D0*.244+.017);a0(s.ironB,-.14,-.101,ft-.026,ft+.002,0,ct.archCrown+.003);for(const D0 of[.23,1.54])a0(s.ironB,-.22,-.112,ft-.037,ft+.04,D0,D0+.07),s.ironB.horizontal(Be(W0,-.22,-.112,n0*(ft-.037),n0*(ft+.04)),D0,!1);const r0=n0>0?1.36:1.15;a0(s.painted,.13,8.75,r0,r0+.18,0,n0>0?2.78:1.88),a0(s.painted,.13,8.75,r0-.025,r0+.205,1.87,1.94);for(const D0 of[r0-.025,r0+.18])s.painted.horizontal(Be(W0,.13,8.75,n0*D0,n0*(D0+.025)),1.87,!1);if(n0>0){const D0=(Ht,e0,d0)=>{const K0=Ht+1.62,te=(ye,_e,to,mo,so,Ws)=>ye.horizontal(Be(W0,_e,to,mo,so),Ws,!1);a0(s.timberDark,Ht,K0,r0-.03,r0,.62,e0);const ee=Math.round((e0-.65)/.049),Pe=(e0-.65)/ee;for(let ye=0;ye<ee;ye++){const _e=.635+ye*Pe;a0(s.timber,Ht,K0,r0-.045,r0-.03,_e,_e+Pe-.009),te(s.timber,Ht,K0,r0-.045,r0-.03,_e)}if(d0)for(const ye of[Ht+.027,Ht+.81,K0-.027])a0(s.timberDark,ye-.026,ye+.026,r0-.052,r0-.045,.635,e0);const qe=Ht-.065,Ae=K0+.065;a0(s.painted,qe,Ae,r0-.22,r0,.51,.6),a0(s.terra,Ht-.08,K0+.08,r0-.24,r0,.6,.635),te(s.painted,qe,Ae,r0-.22,r0,.51),te(s.terra,qe,Ae,r0-.24,r0-.22,.6);for(const[ye,_e]of[[Ht-.08,qe],[Ae,K0+.08]])te(s.terra,ye,_e,r0-.24,r0,.6);const xe=d0?16:12,Re=d0?.008:.011,De=d0?s.ironB:s.ironG,Ue=e0+.05;for(let ye=0;ye<=xe;ye++){const _e=Ht+1.62*ye/xe;a0(De,_e-Re,_e+Re,r0-.212,r0-.19,.63,Ue)}const Oe=d0?[.68,1.22,1.295,1.96,2.035,Ue-.035]:[.7,1.46,2.04],Ce=d0?.014:.028;for(const ye of Oe){a0(De,Ht,K0,r0-.22,r0-.185,ye,ye+Ce),te(De,Ht,K0,r0-.22,r0-.185,ye);for(const _e of[Ht,K0])a0(De,_e-.01,_e+.01,r0-.185,r0,ye,ye+Ce),te(De,_e-.01,_e+.01,r0-.185,r0,ye)}};D0(2.55,2.02,!1),D0(6.4,2.61,!0);for(const Ht of zc)a0(s.painted,Ht-.4,Ht+.4,.79,r0,0,.31),a0(s.coir,Ht-.36,Ht+.36,.84,r0-.05,.31,.32)}const[C0,ne]=pt(W0,.16,n0*1.01),[ae,we]=pt(W0,.16,n0*2.38);h.push({p:[C0,ne],q:[ae,we],n:[-W0.ax,-W0.az],top:2.42,base:1.65})}{const o0=(v0,x0,g0,N0,w0,r0,C0)=>ke(v0,W0,-w0,-N0,-3.182+x0,-3.182+g0,r0,C0);o0(s.painted,-.503,.503,.146,.204,0,2.035),o0(s.ironB,-.405,.405,.201,.21,.025,1.967);const n0=s.timberDark.seed;s.timberDark.seed=15,o0(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const v0 of[-1,1]){const x0=v0*.346;o0(s.timberDark,x0-.034,x0+.034,.227,.249,.05,1.93);const g0=v0*.447;o0(s.painted,g0-.043,g0+.043,.202,.276,0,2.012)}for(const[v0,x0]of[[.05,.149],[.699,.788],[1.826,1.93]])o0(s.timberDark,-.313,.313,.228,.249,v0,x0);s.timberDark.seed=n0,o0(s.terra,-.429,.429,.188,.359,.004,.041),o0(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[a0,Kt]=pt(W0,-.278,-3.182-.327);no.push(new _a(.031,10,8).translate(a0,.969,Kt));for(const[v0,x0,g0,N0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const w0=new $s;w0.moveTo(-v0,g0),w0.quadraticCurveTo(0,g0+.154,v0,g0),w0.lineTo(v0,g0+N0),w0.quadraticCurveTo(0,g0+N0+.154,-v0,g0+N0),w0.closePath();const r0=new Zs(w0,{depth:x0+.164,bevelEnabled:!1,curveSegments:18}),[C0,ne]=pt(W0,-x0,-3.182);r0.rotateY(Math.atan2(W0.ax,W0.az)).translate(C0,0,ne),A.add(r0),M.push(r0)}o0(s.painted,-.452,.452,.152,.24,1.97,2.084)}{let Wt=function(ne,ae,we,D0,Ht,e0,d0,le=0,K0=0,te=0){const ee=(Ae,xe)=>[N0(ae+xe,D0===0?D0:D0+xe,Ae),N0(we-xe,D0===0?D0:D0+xe,Ae),N0(we-xe,Ht===1.87?Ht:Ht+te-xe,Ae),N0(ae+xe,Ht===1.87?Ht:Ht-xe,Ae)],Pe=ee(e0,0),qe=ee(d0,le);ne.quad(qe[0],qe[1],qe[2],qe[3],ae+K0,D0);for(let Ae=D0===0?1:0;Ae<4;Ae++){if(Ae===2&&Ht===1.87)continue;const xe=(Ae+1)%4;ne.quad(Pe[Ae],Pe[xe],qe[xe],qe[Ae])}};const o0=Po.walls.find(ne=>ne.id==="elena-north-patio-east").doors[0],n0=4.4,a0=.625,Kt=o0.width/2,v0=o0.height,x0=a0+Kt+.1,g0=x0+.035,N0=(ne,ae,we)=>{const[D0,Ht]=pt(W0,n0+ne,we-1.15);return[D0,ae,Ht]};Wt(s.painted,-x0,x0,0,1.87,0,.004),Wt(s.painted,-a0+Kt,a0-Kt,0,1.87,.004,.022,.003);const w0=new en().setFromUnitVectors(new ht(0,1,0),new ht(W0.cx,0,W0.cz));for(const ne of[-1,1]){const ae=ne*a0,we=ae-Kt,D0=ae+Kt;Wt(s.ironB,we,D0,0,v0,.004,.006);const Ht=ne<0,e0=Ht?.018:.031,d0=we+e0+.007,le=D0-e0-.007,K0=v0-e0-.007;if(Wt(s.timberDark,we+.002,we+e0,.004,v0-.002,.006,.018,.003),Wt(s.timberDark,D0-e0,D0-.002,.004,v0-.002,.006,.018,.003),Wt(s.timberDark,we+e0+.001,D0-e0-.001,v0-e0,v0-.002,.006,.018,.003),Ht){Wt(s.timberDark,d0,le,.012,K0,.006,.008);const xe=(le-d0)/10;for(let Re=0;Re<10;Re++){const De=d0+Re*xe;Wt(s.timber,De+.001,De+xe-.001,.014,K0-.002,.008,.012,.0025,.317*Re)}}else{const xe=d0+.081,Re=le-.081,De=(Re-xe)/7;for(const ye of[d0,Re+.001])Wt(s.timberDark,ye,ye+.08,.012,K0,.006,.015,.005);for(const[ye,_e]of[[.012,.098],[.669,.782]])Wt(s.timberDark,xe,Re,ye,_e,.006,.016,.005);const Ue=ye=>v0-.166+.047*(1-(2*ye/7-1)**2),Oe=ye=>{const _e=xe+ye*De,to=Ue(ye);return[N0(_e,to,.006),N0(_e,to+.008,.016),N0(_e,K0,.016),N0(_e,K0,.006)]};let Ce=Oe(0);s.timberDark.quad(Ce[0],Ce[1],Ce[2],Ce[3]);for(let ye=0;ye<7;ye++){const _e=xe+ye*De,to=_e+De,mo=Oe(ye+1);for(let so=0;so<3;so++)s.timberDark.quad(Ce[so],mo[so],mo[so+1],Ce[so+1],_e,Ce[so][1]);Ce=mo,Wt(s.timberDark,_e+.001,to-.001,.1,.667,.006,.01,.002,.23*ye),Wt(s.timberDark,_e+.001,to-.001,.784,Ue(ye)-.002,.006,.01,.002,.23*ye,Ue(ye+1)-Ue(ye))}s.timberDark.quad(Ce[3],Ce[2],Ce[1],Ce[0])}const te=ne<0?we-.1:D0;if(Wt(s.painted,te,te+.1,0,1.87,.004,.019,.003),Ht)Wt(s.ironB,te+.011,te+.089,1.35,1.46,.019,.021),Wt(s.painted,te+.018,te+.082,1.357,1.453,.021,.024);else{const xe=x0+.15;Wt(s.ironB,xe-.074,xe+.074,1.536,1.684,-.001,.01,.002),Wt(s.ironB,xe-.106,xe+.106,1.304,1.416,-.001,.008,.002),Wt(s.painted,xe-.094,xe+.094,1.316,1.404,.008,.011,.001)}const[ee,Pe,qe]=N0(ae+ne*(Kt-.065),.83,.0175),Ae=new Ro(.026,.016,.013,12);no.push(Ae.applyQuaternion(w0).translate(ee,Pe,qe))}const r0=ne=>{const ae=2.025-.035*Math.cos(2*Math.PI*ne/g0);return[N0(ne,1.94,.022),N0(ne,ae,.022),N0(ne,ae,-.194),N0(ne,1.94,-.194)]};let C0=r0(-g0);s.painted.quad(C0[0],C0[1],C0[2],C0[3]);for(let ne=1;ne<=40;ne++){const ae=r0(g0*(ne/20-1));for(let we=0;we<3;we++)s.painted.quad(C0[we],ae[we],ae[we+1],C0[we+1]);C0=ae}s.painted.quad(C0[3],C0[2],C0[1],C0[0])}const k0=k1.walls.find(Wt=>Wt.id==="elena-north-corner-patio-wall");for(let Wt=0;Wt<2;Wt++){const o0=k0.points[Wt],n0=k0.points[Wt+1],a0=Math.hypot(n0[0]-o0[0],n0[1]-o0[1]),Kt=[(n0[0]-o0[0])/a0,(n0[1]-o0[1])/a0],v0=[Kt[1],-Kt[0]],x0={p:o0,d:Kt,n:v0,H:k0.height},g0=Do(x0);g0(s.stucco,Wt===1?.012:-.12,a0,-k0.thickness,0,0,k0.height),g0(s.painted,-.14,a0+.14,-k0.thickness-.03,.04,k0.height,k0.height+.065);const N0=(w0,r0=0)=>[o0[0]+w0*Kt[0]+r0*v0[0],o0[1]+w0*Kt[1]+r0*v0[1]];if(Wt)sd(s,x0,e,t,a,lc.lamp.out+k0.thickness/2);else{const{centre:w0,y:r0,tileW:C0,words:ne,gap:ae}=lc.sign,[we,D0]=N0(w0-.04);v.push({x:we,z:D0,y:r0,nx:v0[0],nz:v0[1],text:ne.join(" "),w:ne.join("").length*C0+2*ae});const Ht=k0.doors[0],e0=Math.hypot(Ht.at[0]-o0[0],Ht.at[1]-o0[1]);for(let d0=0;d0<10;d0++){const le=e0+Ht.width*(d0/10-.5);g0(s.timberDark,le,le+Ht.width/10-.003,0,.046,0,Ht.height)}g0(s.ironB,e0-.07,e0-.035,.04,.1,1.07,1.14)}for(const w0 of lc.climbers.filter(r0=>r0.segment===Wt))h.push({p:N0(w0.from),q:N0(w0.to),n:v0,top:w0.base+w0.height-.17,base:w0.base,stemAt:Wt===0?.36:void 0})}const A0=eo.doorWidth/2;ke(s.painted,g,-2.5/2,eo.wallWidth/2,-.09,.09,0,eo.wallHeight+eo.rise);const dt=s.painted.seed,_t=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Wt of eo.steps){const o0=Wt.radius??0,n0=Wt.width/2,a0=(g0,N0,w0,r0,C0,ne,ae)=>{const we=n0-o0,D0=Wt.front+o0;if(!o0||r0>=D0||N0>=-we&&w0<=we){ke(g0,g,N0,w0,r0,C0,ne,ae);return}const Ht=[pt(g,N0,C0),pt(g,w0,C0)],e0=new Map;for(const d0 of[1,-1]){let le=d0>0?w0:N0;if(d0*le<=we){Ht.push(pt(g,le,r0));continue}d0>0&&g0===s.painted&&ne>0&&(Ht.push(pt(g,w0,D0)),le-=.004);for(let K0=0;K0<=16;K0++){const te=(d0>0?K0:16-K0)*Math.PI/32,ee=d0*we+(le-d0*we)*Math.cos(te),Pe=Math.cos(te)/(le-d0*we),qe=Math.sin(te)/(r0-D0),Ae=Math.hypot(Pe,qe);e0.set(Ht.length,[(g.ax*Pe+g.cx*qe)/Ae,0,(g.az*Pe+g.cz*qe)/Ae]),Ht.push(pt(g,ee,D0+(r0-D0)*Math.sin(te)))}}g0.horizontal(Ht,ae),Ht.forEach(([d0,le],K0)=>{const te=(K0+1)%Ht.length,[ee,Pe]=Ht[te],qe=e0.get(K0),Ae=e0.get(te);if(!qe||!Ae||qe[0]*Ae[0]+qe[2]*Ae[2]>.999999){g0.quad([d0,ne,le],[ee,ne,Pe],[ee,ae,Pe],[d0,ae,le]);return}const xe=Math.hypot(ee-d0,Pe-le),Re=g0.vertex([d0,ne,le],qe,0,0),De=g0.vertex([ee,ne,Pe],Ae,xe,0),Ue=g0.vertex([ee,ae,Pe],Ae,xe,ae-ne),Oe=g0.vertex([d0,ae,le],qe,0,ae-ne);g0.tri(Re,De,Ue),g0.tri(Re,Ue,Oe)})};a0(s.painted,-Wt.width/2,Wt.width/2,Wt.front,Wt.back,0,Wt.top-.02),a0(s.painted,-Wt.width/2+.001,Wt.width/2-.001,Wt.front+.002,Wt.back-.001,Wt.top-.02,Wt.top-.003);const Kt=Math.round(Wt.width/eo.tile),v0=Wt.width/Kt,x0=(Wt.back-Wt.front)/2;for(let g0=0;g0<2;g0++){const N0=Wt.front+g0*x0;for(let w0=0;w0<Kt;w0++){const r0=w0*v0-Wt.width/2;a0(s.terra,r0,r0+v0-.004,N0,N0+x0-.004,Wt.top-.02,Wt.top)}}}s.painted.seed=dt,s.terra.seed=_t;{const{height:Wt,ring:o0}=eo.bed,[n0,a0]=eo.steps,[Kt,v0]=X0(g,o0[0][0],o0[0][1]),{width:x0,end:g0,far:N0,near:w0,bend:r0,shoulder:C0,start:ne}=il(g),ae=a0.width/2,we=r0+x0/2,D0=-.18/2,Ht=x0/2-.003,e0=(ee,Pe)=>pt(g,ee,Pe),d0=[e0(ae,D0),e0(ae,a0.back),e0(ae,n0.back),e0(r0+Ht,n0.back),e0(r0+Ht,w0+Ht),e0(ne,w0+Ht),e0(C0,N0+Ht),e0(g0,N0+Ht),e0(g0,D0)],le=(ee,Pe,qe)=>s.painted.quad([Pe[0],qe,Pe[1]],[ee[0],qe,ee[1]],[ee[0],Wt,ee[1]],[Pe[0],Wt,Pe[1]]);le(d0[1],d0[2],a0.top-.02);for(let ee=2;ee<d0.length-1;ee++)le(d0[ee],d0[ee+1],ee===2?n0.top-.02:-.012);const K0=Wt-.06,te=[e0(we+.035,w0+x0/2+.035),e0(we+.035,n0.back+.035),e0(Kt+.014,n0.back+.035),e0(Kt+.014,D0-.11),e0(g0-.06,D0-.11),e0(g0-.06,v0+.105)];s.painted.horizontal(d0,Wt,!0,void 0,[te]);for(let ee=0;ee<te.length;ee++)le(te[ee],te[(ee+1)%te.length],K0);s.coir.horizontal(te,K0)}{const{ring:Wt,height:o0}=eo.eastPlanter,[,,[n0],[,a0],[Kt]]=Wt.map(([Oe,Ce])=>X0(g,Oe,Ce)),[v0,x0,g0]=eo.steps,N0=-x0.width/2,w0=-.18/2,r0=(Oe,Ce)=>pt(g,Oe,Ce),C0=Kt+.12,ne=[r0(N0,w0),r0(N0,g0.front),r0(N0,x0.back-.004),r0(N0,v0.back),r0(-v0.width/2,v0.back),r0(n0,v0.back),r0(n0,a0+.03),r0(n0-.009,a0+.009),r0(n0-.03,a0),r0(C0,a0),r0(C0,-1.119),r0(Kt-.018,-1.119),r0(Kt-.018,w0),r0(-2.5/2,w0)],ae=(Oe,Ce,ye)=>{for(let _e=0;_e<ye;_e++){const[to,mo]=Oe[_e],[so,Ws]=Oe[(_e+1)%Oe.length],is=Ce[_e]??-.012;is>=o0||s.painted.quad([to,is,mo],[so,is,Ws],[so,o0,Ws],[to,o0,mo])}};ae(ne,[g0.top,x0.top-.02,x0.top,v0.top-.02],4),ae(ne.slice(10),[],ne.length-11);const we=ne.slice(),D0=.022,Ht=s.painted,e0=(Oe,Ce)=>{const[ye,_e]=ne[Oe],to=Math.max(0,Math.min(2,Oe-6))*Math.PI/4,mo=g.ax*Math.cos(to)-g.cx*Math.sin(to),so=g.az*Math.cos(to)-g.cz*Math.sin(to),Ws=[];for(let is=-1;is<=5;is++){const F1=Math.max(is,0)*Math.PI/10,Qa=Math.cos(F1),N1=Math.sin(F1),Jo=D0*(1-Qa),Ks=is<0?-.012:o0-D0*(1-N1),an=[ye-mo*Jo,_e-so*Jo];is===5&&(we[Oe]=an),Ws.push(Ht.vertex([an[0],Ks,an[1]],Ce?[Ce[0],0,Ce[1]]:[mo*Qa,N1,so*Qa],Oe,Ks))}return Ws};let d0=e0(5);for(let Oe=6;Oe<=9;Oe++){const Ce=e0(Oe);for(let ye=1;ye<d0.length;ye++)Ht.tri(d0[ye-1],Ce[ye-1],Ce[ye]),Ht.tri(d0[ye-1],Ce[ye],d0[ye]);d0=Ce}const le=(Oe,Ce,ye)=>{const _e=([so,Ws],is)=>Ht.vertex([so,is,Ws],[ye[0],0,ye[1]],Oe,is),to=[_e(ne[Ce],-.012),...e0(Oe,ye)],mo=_e(ne[Ce],o0);Ce>Oe&&to.reverse();for(let so=1;so<to.length;so++)Ht.tri(mo,to[so-1],to[so])};le(5,4,[-g.cx,-g.cz]),le(9,10,[g.ax,g.az]);const K0=-v0.width/2+5e-4,te=v0.top-5e-4,ee=v0.back-.004,Pe=r0(K0,a0),qe=ne[8],Ae=r0(K0,ee),xe=r0(n0,ee),Re=(Oe,[Ce,ye],[_e,to],mo,so)=>Oe.quad([Ce,mo,ye],[_e,mo,to],[_e,so,to],[Ce,so,ye]);s.painted.seed=s.terra.seed=-1,Re(s.painted,Pe,qe,-.012,v0.top-.02),Re(s.terra,Pe,qe,v0.top-.02,te),s.terra.horizontal([Pe,qe,ne[7],ne[6],xe,Ae],te),Re(s.terra,xe,r0(-v0.width/2,ee),te-.003,te),s.painted.horizontal([r0(K0+.001,ee),xe,ne[5],r0(K0+.001,v0.back)],te-.003),s.painted.seed=dt,s.terra.seed=_t;const De=[r0(Kt+.1,a0+.12),r0(n0,a0+.12),r0(n0,w0-.09),r0(Kt+.1,w0-.09)];s.painted.horizontal(we,o0,!0,void 0,[De]);const Ue=o0-.065;ae(De,De.map(()=>Ue),De.length),s.coir.horizontal(De,Ue)}{const Wt=eo.rise,o0=Wt+eo.doorHeight,n0=A0-.054,a0=n0-.077,Kt=s.timberDark,v0=Kt.seed,x0=(Ht,e0,d0)=>{const[le,K0]=pt(g,Ht,e0);return[le,d0,K0]},g0=[[Wt+.009,Wt+.124],[Wt+.67,Wt+.819],[o0-.168,o0-.079]];ke(Kt,g,-A0,A0,-.098,-.086,Wt,o0);for(const[Ht,e0]of[[g0[0][1],g0[1][0]],[g0[1][1],g0[2][0]]]){const d0=e0-Ht,le=Y0+qs+.1;Kt.seed=-d0;for(let K0=0;K0<4;K0++){const te=a0*(K0*.5-1),ee=te+a0*.5,Pe=(Ae,xe)=>[K0%2?.106-Ae:Ae,le+(K0<2?xe:d0-xe)],qe=(Ae,xe,Re,De,Ue,Oe)=>Kt.quadUV(x0(Ae,xe,Ht),x0(Ae,xe,e0),x0(De,Ue,e0),x0(De,Ue,Ht),Pe(Re,0),Pe(Re,d0),Pe(Oe,d0),Pe(Oe,0));qe(te,-.098,0,te+.005,-.108,.003),qe(te+.005,-.108,.003,ee-.005,-.108,.103),qe(ee-.005,-.108,.103,ee,-.098,.106)}}Kt.seed=v0;for(const Ht of[-1,1]){const e0=(d0,le,K0,te)=>ke(Kt,g,Ht>0?d0:-le,Ht>0?le:-d0,K0,-.097,Wt,te);e0(a0,n0,-.13,o0-.079),e0(n0+.009,A0,-.125,o0-.046),e0(n0+.017,n0+.032,-.142,o0-.061)}ke(Kt,g,-A0,A0,-.125,-.097,o0-.046,o0),ke(Kt,g,-n0-.032,n0+.032,-.142,-.097,o0-.061,o0-.046),Kt.horizontal(Be(g,-n0-.032,n0+.032,-.142,-.098),o0-.061,!1);for(const[Ht,e0]of g0){const d0=(le,K0,te,ee)=>Kt.quadUV(x0(-a0,K0,le),x0(-a0,ee,te),x0(a0,ee,te),x0(a0,K0,le),[le,0],[te,0],[te,2*a0],[le,2*a0]);d0(Ht,-.098,Ht,-.124),d0(Ht,-.124,Ht+.007,-.13),d0(Ht+.007,-.13,e0-.007,-.13),d0(e0-.007,-.13,e0,-.124),d0(e0,-.124,e0,-.098)}const N0=-n0+.041,w0=Wt+.81;ke(s.ironB,g,N0-.017,N0+.017,-.141,-.128,w0-.126,w0+.058),ke(s.ironB,g,N0-.009,N0+.009,-.18,-.139,w0-.009,w0+.009),ke(s.ironB,g,N0-.012,N0+.079,-.184,-.17,w0-.009,w0+.009);const[r0,C0]=pt(g,N0+.049,-.129),ne=new ht(-g.cx,0,-g.cz),ae=new en().setFromUnitVectors(new ht(0,1,0),ne),we=Ss([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);no.push(we.applyQuaternion(ae).translate(r0,w0-.091,C0));for(const Ht of[-A0-eo.frame.width,A0])ke(s.painted,g,Ht,Ht+eo.frame.width,-.15,.1,0,2.36);ke(s.painted,g,-A0,A0,-.15,.1,o0,2.36),s.painted.horizontal(Be(g,-A0,A0,-.15,-.125),o0,!1);const D0=(Ht,e0,d0,le,K0)=>{const te=Pe=>{const qe=Ht*(Pe/8-1),Ae=.0275*(1+Math.cos(Math.PI*qe/Ht)),xe=(Re,De)=>{const[Ue,Oe]=pt(g,qe,Re);return[Ue,De+Ae,Oe]};return[xe(e0-.06,le),xe(-e0,le),xe(-e0,d0),xe(e0-.06,d0)]};let ee=te(0);s.painted.quad(ee[0],ee[1],ee[2],ee[3]);for(let Pe=1;Pe<=16;Pe++){const qe=te(Pe);for(let Ae=K0?0:1;Ae<4;Ae++){const xe=(Ae+1)%4;s.painted.quad(ee[Ae],qe[Ae],qe[xe],ee[xe])}ee=qe}s.painted.quad(ee[3],ee[2],ee[1],ee[0])};D0(eo.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),D0(eo.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Tt=k1.walls.find(Wt=>Wt.id==="cervantes-north-garden-wall-west"),[Nt,m0]=Tt.points,O0=Ge(m0,[Nt[0]-m0[0],Nt[1]-m0[1]]),ge=Math.hypot(Nt[0]-m0[0],Nt[1]-m0[1]);ke(s.painted,O0,0,ge,-.11,.11,0,Tt.height+je),ke(s.painted,O0,0,ge,-.14,.14,Tt.height+je,Tt.height+je+.065);for(const Wt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:pt(O0,Wt,-.13),q:pt(O0,Wt+2.12,-.13),n:[-O0.cx,-O0.cz],top:2.75,base:1.25});for(const Wt of[-.535,-.175])ke(s.ironB,pe,-1.015,-.665,Wt-.175,Wt+.175,0,.004),ke(o,pe,-1.004,-.676,Wt-.164,Wt+.164,.004,.006);os.forEach((Wt,o0)=>{const n0=je*(o0+1)/os.length,[a0,Kt,v0,x0]=Be(pe,Wt,os[o0+1]??Xo,.02,.78),g0=(N0,w0,r0=0)=>s.painted.quad([N0[0],r0,N0[1]],[w0[0],r0,w0[1]],[w0[0],n0,w0[1]],[N0[0],n0,N0[1]],0,r0);g0(Kt,a0),g0(x0,v0),g0(a0,x0,je*o0/os.length),o0===os.length-1&&g0(v0,Kt),ke(o,pe,Wt-.016,Wt+.095,.01,.78,n0-.043,n0+.004)})}Cf(s,t,e,v,h);const $t=xo,T0=6.05;ke(s.stucco,$t,Ts,es,-Je-.3,-Je,0,T0),ke(s.stucco,$t,Ts,es,Je,Je+.3,0,T0),ke(s.painted,$t,Ts,es,-Je,Je,Ls,Ls+.25),ke(s.stucco,$t,Ts,es,-Je-.3,Je+.3,T0-.2,T0),s.soffit.horizontal(Be($t,Ts,es,-Je,Je),Ls,!1),M.push(Hn($t,Ts-.3,Je+.3,0,T0,Je-.1,je+1.48,.3)),M.push(Hn($t,es-.3,Je+.3,0,T0,1.1,je+1.73,.3));{const[ct,ft]=pt($t,3.4,0);xr(s,$t,3.4,Ls),c.push({x:ct,y:Ls-.39,z:ft}),a.push({x:ct,y:Ls-.39,z:ft,hanging:!0});const zt=pt($t,Ts-.3,-Je-.3),At=pt($t,Ts-.3,Je+.3),Dt=At[0]-zt[0],It=At[1]-zt[1],Et=Math.hypot(Dt,It),Yt=[Dt/Et,It/Et];n1(s,{p:zt,d:Yt,n:[-$t.ax,-$t.az],len:Et,H:T0});const Qt=pt($t,1.68,Je-.01);v.push({x:Qt[0],y:je+1.74,z:Qt[1],nx:-$t.cx,nz:-$t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const S0 of[-1,1]){const y0=(k0,A0,dt,_t,Tt,Nt,m0)=>ke(k0,$t,A0,dt,S0*Je-Math.max(S0*_t,S0*Tt),S0*Je-Math.min(S0*_t,S0*Tt),je+Nt,je+m0);y0(s.painted,Ts,7.1,0,.045,0,.14),y0(s.timberDark,2.24,3.96,0,.084,0,2.3),y0(s.painted,2.18,4.02,0,.26,0,.095),y0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const k0 of[2.33,3.11]){y0(s.timber,k0,k0+.76,.084,.11,.11,2.22);for(const[A0,dt]of[[.2,.86],[.97,2.13]])y0(s.timberDark,k0+.08,k0+.68,.11,.132,A0,dt),y0(s.timber,k0+.11,k0+.65,.132,.145,A0+.035,dt-.035)}for(const k0 of[3.02,3.16])y0(s.ironB,k0,k0+.034,.11,.19,.92,.98);y0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let k0=0;k0<18;k0++)y0(s.timber,5.16,5.88,.035,.056,1.04+.055*k0,1.08+.055*k0);y0(s.terra,5.08,5.96,0,.13,.96,1)}}{const ct=_s.find(k0=>k0.id==="miguel-inner"),ft=ct.pts[ct.pts.length-2],zt=ct.pts[ct.pts.length-1],At=Ge(ft,[zt[0]-ft[0],zt[1]-ft[1]]),Dt=Math.hypot(zt[0]-ft[0],zt[1]-ft[1]);M.push(Hn(At,Dt-.6,2.6,0,3.6,.85,je+2,.35));for(const k0 of[-1,1]){const A0=(Tt,Nt,m0,O0,ge,Wt,o0)=>ke(Tt,ho,Nt,m0,k0>0?O0:-ge,k0>0?ge:-O0,je+Wt,je+o0);A0(s.painted,-.36,gs-.94,1.27,1.55,0,3.4),A0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Tt of[1.14,1.85]){for(const[Nt,m0]of[[.12,.84],[.95,2.15]])A0(s.timber,Tt,Tt+.65,1.18,1.2,Nt,m0);A0(s.ironB,Tt+.53,Tt+.58,1.13,1.19,.89,.95)}A0(s.painted,1.03,2.63,1.03,1.265,0,.08);const dt=pt(ho,gs-1,k0*.54),_t=pt(ho,gs-1,k0*1.7);h.push({p:dt,q:_t,n:[-ho.ax,-ho.az],top:3.28,base:2.48})}s.soffit.horizontal(Be(ho,-.35,gs,-1.27,1.27),Ls,!1),ke(s.painted,ho,-.35,gs,-1.4,1.4,Ls,Ls+.24);for(const k0 of[2.55,7.35])xr(s,ho,k0,Ls);for(const k0 of[-1,1]){const A0=1.27*k0,dt=Math.min(A0,A0-k0*.05),_t=Math.max(A0,A0-k0*.05);ke(s.timberDark,ho,6.35,7.26,dt,_t,je,je+2.14);for(let Tt=0;Tt<3;Tt++)ke(s.timber,ho,6.43,7.18,dt-.02,_t+.02,je+.16+Tt*.63,je+.71+Tt*.63)}M.push(Hn(ho,gs-1.18,1.55,0,4,1.05,je+1.68,.24));const It=pt(At,Dt-.6,2.6),Et=pt(At,Dt-.6,-2.6),Yt=Et[0]-It[0],Qt=Et[1]-It[1],S0=Math.hypot(Yt,Qt),y0=[Yt/S0,Qt/S0];n1(s,{p:It,d:y0,n:[y0[1],-y0[0]],len:S0,H:3.6})}const H0=(ct,ft)=>{const[zt,At]=X0(pe,ct,ft);return zt>-.95&&zt<4.3&&At<0},u0=(ct,ft)=>Ji(i,ct,ft),L0=(ct,ft)=>ps(ts[1],ct,ft,.35)||ps(ts[2],ct,ft,.35)||ps(ts[3],ct,ft,.35)||ps(ts[0],ct,ft,.1);for(const ct of _s){let ft=0;for(let zt=0;zt+1<ct.pts.length;zt++){const At=ct.pts[zt],Dt=ct.pts[zt+1],It=Math.hypot(Dt[0]-At[0],Dt[1]-At[1]),Et=[(Dt[0]-At[0])/It,(Dt[1]-At[1])/It];for(const Yt of[-1,1]){const Qt=[-Et[1]*Yt,Et[0]*Yt],S0=.3;let y0=null,k0=null;const A0=_t=>{if(y0===null)return;const Tt=y0,Nt=_t,m0=At[0]+Et[0]*((Tt+Nt)/2)+Qt[0]*(ct.hw+.06),O0=At[1]+Et[1]*((Tt+Nt)/2)+Qt[1]*(ct.hw+.06),ge=j2(m0,O0);if(ct.id==="cervantes"&&Yt>0&&(zt===2||zt===1&&Tt>It-1.3)){y0=null;return}if(ct.id==="elena-north"&&Yt>0&&Math.abs(Tt-23.7)<.01&&Nt>Tt+1){const Wt=(C0,ne,ae)=>[At[0]+Et[0]*C0+Qt[0]*ne,ae,At[1]+Et[1]*C0+Qt[1]*ne],o0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.055),Wt(C0,.762,.083),Wt(C0,.79,.095),Wt(C0,.87,.095),Wt(C0,.87,0)],n0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.2),Wt(C0,.87,.2),Wt(C0,.87,0)],a0=o0(Tt),Kt=o0(Tt+.12),v0=n0(Tt+.74),x0=n0(Nt);for(let C0=0;C0<4;C0++)s.painted.quad(a0[C0],a0[C0+1],Kt[C0+1],Kt[C0]);s.painted.quad(a0[0],a0[5],a0[4],a0[1]),s.painted.quad(a0[1],a0[4],a0[3],a0[2]),s.painted.quad(Kt[0],Kt[1],v0[1],v0[0]);for(const C0 of[1,2]){const ne=Kt[C0],ae=Kt[C0+1],we=v0[1],D0=da(ne,ae,we),Ht=Math.hypot(ae[0]-ne[0],ae[1]-ne[1],ae[2]-ne[2]);s.painted.tri(s.painted.vertex(ne,D0,0,0),s.painted.vertex(ae,D0,Ht,0),s.painted.vertex(we,D0,0,.62))}s.painted.quad(Kt[3],Kt[4],v0[2],v0[1]),s.painted.quad(Kt[4],Kt[5],v0[3],v0[2]);for(let C0=0;C0<3;C0++)s.painted.quad(v0[C0],v0[C0+1],x0[C0+1],x0[C0]);s.painted.quad(x0[0],x0[1],x0[2],x0[3]);const g0=Wt(Tt,1.108,0),N0=Wt(Tt,1.108,.095),w0=Wt(Tt+.12,1.108,0),r0=Wt(Tt+.12,1.108,.095);s.painted.quad(a0[5],g0,N0,a0[4]),s.painted.quad(a0[4],N0,r0,Kt[4]),s.painted.quad(Kt[4],r0,w0,Kt[5]),s.painted.quad(N0,g0,w0,r0),y0=null;return}if(ct.id==="elena-north"&&Yt<0&&Math.abs(Tt-19.5)<.01&&Nt>24.25){const Wt=(x0,g0,N0)=>[At[0]+Et[0]*x0+Qt[0]*g0,N0,At[1]+Et[1]*x0+Qt[1]*g0],o0=[[Tt,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Nt,.2,0]].map(([x0,g0,N0])=>[Wt(x0,.75,0),Wt(x0,.75,g0-N0),Wt(x0,.765,g0),Wt(x0,.87,g0),Wt(x0,.87,0)]);for(let x0=1;x0<o0.length;x0++){const g0=o0[x0-1],N0=o0[x0];for(let w0=0;w0<4;w0++)s.painted.quad(g0[w0],N0[w0],N0[w0+1],g0[w0+1])}const n0=o0[0],a0=o0[o0.length-1],Kt=Wt(Tt,.765,0),v0=Wt(Nt,.765,0);s.painted.quad(n0[4],Kt,n0[2],n0[3]),s.painted.quad(Kt,n0[0],n0[1],n0[2]),s.painted.quad(a0[0],v0,a0[2],a0[1]),s.painted.quad(v0,a0[4],a0[3],a0[2]),y0=null;return}if(ct.id==="cervantes"&&zt===1&&Yt<0&&Math.abs(Nt-12.6)<.01&&Tt<11.28){const Wt=(r0,C0,ne)=>[At[0]+Et[0]*r0+Qt[0]*C0,ne,At[1]+Et[1]*r0+Qt[1]*C0],o0=[[Tt,.75,.87,ge+.2],[11.28,.75,.87,ge+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([r0,C0,ne,ae])=>[Wt(r0,C0,0),Wt(r0,ne,0),Wt(r0,C0,ae),Wt(r0,ne,ae)]),[n0,a0,Kt,v0]=o0[0];s.painted.quad(a0,n0,Kt,v0);for(let r0=1;r0<o0.length;r0++){const[C0,ne,ae,we]=o0[r0-1],[D0,Ht,e0,d0]=o0[r0];s.painted.quad(C0,D0,e0,ae),s.painted.quad(Ht,ne,we,d0),s.painted.quad(we,ae,e0,d0)}const[x0,g0,N0,w0]=o0[o0.length-1];s.painted.quad(x0,g0,w0,N0),y0=null;return}if(ct.id==="cervantes"&&zt===2){const Wt=(n0,a0,Kt)=>[At[0]+Et[0]*n0+Qt[0]*a0,Kt,At[1]+Et[1]*n0+Qt[1]*a0],o0=[Tt,...Tt<Xo&&Nt>Xo?[Xo]:[],Nt];for(let n0=1;n0<o0.length;n0++){const a0=o0[n0-1],Kt=o0[n0],v0=.18+je*Math.min(1,a0/Xo),x0=.18+je*Math.min(1,Kt/Xo),g0=Yt>0?.75:.87,N0=1.62-g0;s.painted.quad(Wt(a0,g0,v0),Wt(a0,N0,v0),Wt(Kt,N0,x0),Wt(Kt,g0,x0)),s.painted.quad(Wt(a0,g0,0),Wt(a0,g0,v0),Wt(Kt,g0,x0),Wt(Kt,g0,0)),s.painted.quad(Wt(Kt,N0,0),Wt(Kt,N0,x0),Wt(a0,N0,v0),Wt(a0,N0,0))}y0=null;return}s.painted.obox(m0,O0,Et[0],Et[1],Nt-Tt,.12,0,ge+.2),y0=null},dt=_t=>{if(k0===null)return;const Tt=k0,Nt=_t;if(Nt-Tt>.5){const m0=ct.front+.13,O0=At[0]+Et[0]*((Tt+Nt)/2)+Qt[0]*m0,ge=At[1]+Et[1]*((Tt+Nt)/2)+Qt[1]*m0,Wt=zt===2&&Yt<0&&Math.abs(Tt-4.2)<.01&&Nt===It,o0=ct.id==="cervantes"&&(Wt||kr(O0,ge))?jo([s.stucco.idx,s.painted.idx]):void 0,n0=1.85;s.stucco.obox(O0,ge,Et[0],Et[1],Nt-Tt,.26,-.02,n0),s.painted.obox(O0,ge,Et[0],Et[1],Nt-Tt+.02,.32,n0,n0+.06),s.painted.obox(O0,ge,Et[0],Et[1],Nt-Tt,.2,n0+.06,n0+.12);const a0=Ge([O0,ge],Et),Kt=(Nt-Tt)/2,v0=Be(a0,-Kt-.01,Kt+.01,-.16,.16),x0=Be(a0,-Kt,Kt,-.13,.13);s.painted.horizontal(v0,n0,!1,void 0,[x0]),o0==null||o0();const g0=[At[0]+Et[0]*Tt+Qt[0]*ct.front,At[1]+Et[1]*Tt+Qt[1]*ct.front],N0=[At[0]+Et[0]*Nt+Qt[0]*ct.front,At[1]+Et[1]*Nt+Qt[1]*ct.front];h.push({p:g0,q:N0,n:[-Qt[0],-Qt[1]],top:n0+.1})}k0=null};for(let _t=0;_t<It;_t+=S0){const Tt=_t+S0/2,Nt=At[0]+Et[0]*Tt+Qt[0]*(ct.hw+.06),m0=At[1]+Et[1]*Tt+Qt[1]*(ct.hw+.06);let O0=!u0(Nt,m0)&&!L0(Nt,m0);for(const ae of _s)ae!==ct&&Cn(ae,Nt,m0).d<ae.hw+.1&&(O0=!1);for(const ae of ts)ps(ae,Nt,m0,.05)&&(O0=!1);Nt>We.x0&&Nt<We.x1&&m0>We.z0&&m0<We.z1&&(O0=!1);const ge=ct.id==="pool-link"||ct.id==="elena-north"&&Tt<G2+8.8,Wt=ct.id==="cervantes"&&Yt>0&&Math.abs(X0(g,Nt,m0)[0])<.72,o0=ct===W2||ct===si&&(zt>0||Tt>29.6||Tt<(Yt>0?18.6:10)),n0=ct.id==="cervantes"&&Yt<0&&H0(Nt,m0);(Wt||ge||o0||n0)&&(O0=!1);const a0=ct.id==="cervantes"&&kr(Nt,m0);O0&&!a0&&y0===null&&(y0=_t),(!O0||a0)&&A0(_t);const Kt=At[0]+Et[0]*Tt+Qt[0]*(ct.front+.15),v0=At[1]+Et[1]*Tt+Qt[1]*(ct.front+.15);let x0=!u0(Kt,v0)&&!L0(Kt,v0)&&!Cr(Kt,v0,.3);for(const ae of _s)ae!==ct&&Cn(ae,Kt,v0).d<ae.front+.05&&(x0=!1);Math.hypot(Kt+145.08,v0-52.69)<3.3&&(x0=!1),(o0||n0||ge||ct.id==="elena-north"&&Yt>0&&Tt>33||ct.id==="cervantes"&&Yt>0&&ft+Tt>12.5)&&(x0=!1),x0&&k0===null&&(k0=_t),x0||dt(_t);const g0=(ct.hw+.15+ct.front)/2,N0=At[0]+Et[0]*Tt+Qt[0]*g0,w0=At[1]+Et[1]*Tt+Qt[1]*g0,[r0,C0]=X0(pe,N0,w0);!(r0>-.8&&r0<4.2&&C0<-.7&&C0>-3)&&O0&&!u0(N0,w0)&&!Cr(N0,w0,.1)&&Math.round(Tt/S0)%2===0&&u.push({x:N0,z:w0,nx:Qt[0],nz:Qt[1],width:ct.front-ct.hw-.2,lane:ct.id,s:ft+Tt})}A0(It),dt(It)}ft+=It}}const Zt=-175.3;s.painted.obox((We.x0+Zt)/2,We.z1+.1,1,0,Zt-We.x0,.2,0,.5),Ff(s),Fh(s),Bh(e,t);const Ft=(ct,ft,zt=!0,At="")=>{if(!ct.vertexCount)return;const Dt=new Te(ct.build(),ft);Dt.castShadow=zt,Dt.receiveShadow=!0,Dt.name=At,e.add(Dt)};Ft(Ot,he({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ft(qt,he({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Zo},surface:`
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
  vec2 centre = axis*(${uo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ft(n,$2(),!0,"eva-whitewash"),Of(s),md(s),Ft(Ih(s),Th(),!0,"north-pool-north-patios"),Ft(t2(s,!0),he({key:"np-awning-blue-stripes",params:{side:Zo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Ft(t2(s),he({key:"np-awning-grey",params:{side:Zo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Ft(s.stucco,t.stucco,!0,"stucco"),Ft(s.painted,t.painted,!0,"painted"),Ft(s.glass,t.glass,!1,"glass"),Ft(s.timber,t.timber,!0,"timber"),Ft(s.timberDark,t.timberDark,!0,"timberDark"),Ft(s.ironG,t.ironGreen,!0,"ironG"),Ft(s.ironB,t.ironBlack,!0,"ironB"),Ft(s.terra,t.terracotta,!0,"terra"),Ft(s.eaveClay,t.pot,!0,"eave-course"),Ft(s.roof,t.roof,!0,"roof"),Ft(s.soffit,t.painted,!1,"soffit"),Ft(s.lantern,t.lanternPane,!1,"lantern"),Ft(s.pane,t.lanternPane,!1,"lantern-panes");{const ct=new _a(.032,12,8);for(const ft of c){const zt=new Te(ct,t.bulb);zt.position.set(ft.x,ft.y,ft.z),zt.scale.set(1,1.35,1),e.add(zt)}}if(no.length){const ct=new Te(Us(no),t.ironBlack);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="lantern-iron",e.add(ct)}if(Ta.length){const ct=new Te(Us(Ta),t.terracotta);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="tile-mouths",e.add(ct)}Ft(o,t.junctionStone,!0,"elena-inserts"),Ft(Rt,Xf(),!1,"elena-lion-border"),Ft(s.ceramic,t.ceramicBlue,!1,"ceramic"),Ft(s.awning,t.awning,!0,"awnings"),Ft(s.shutterG,t.timberGreen,!0,"shutters-green"),Ft(s.coir,t.coir,!1,"doormats"),Ft(s.hose,t.hose,!0,"hose"),Ft(s.rubber,t.rubber,!1,"rubber");for(const ct of M){const ft=new Te(ct,A.has(ct)?t.painted:t.stucco);ft.castShadow=!0,ft.receiveShadow=!0,e.add(ft)}{const[ct,ft]=pt(z0,ms/2,0),[zt,At]=pt(xo,es/2,0),Dt=Et=>Math.min(Math.hypot(Et[0]-ct,Et[1]-ft),Math.hypot(Et[0]-zt,Et[1]-At)),It=Ha.slice().sort((Et,Yt)=>Dt(Et)-Dt(Yt)).slice(0,24);Se.uStains.value.forEach((Et,Yt)=>It[Yt]?Et.set(It[Yt][0],It[Yt][1],It[Yt][2],It[Yt][3]):Et.set(0,0,0,0))}return{group:e,masses:i,lanterns:a,climbers:h,beds:u,signs:v,bulbs:c}}function bd(){return{stucco:Wi(),stuccoWarm:Wi(new M0(1,.97,.92),"stuccoWarm"),painted:Y5(),glass:Q5(),timber:Z1(new M0(.3,.15,.07),"timber"),timberDark:Z1(new M0(.16,.085,.045),"timberDark"),timberBench:Z1(new M0(.11,.07,.045),"timberBench"),ironGreen:Wr(new M0(.035,.085,.055),"ironGreen"),ironBlack:Wr(new M0(.018,.018,.02),"ironBlack"),terracotta:K5(),rubber:Z5(),roof:J5(),leaves:rr("leaves",.72),bracts:rr("bracts",.6),fronds:rr("fronds",.5),bark:q1(),palmBark:q1(new M0(.24,.19,.13),"palmbark"),pot:eh(),ceramicBlue:Za(null,new M0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Za(null,new M0(.8,.8,.76),"ceramicWhite"),coping:oh(),steel:ah(),poolTile:rh(),awning:th(),lantern:Li(7),lanternPane:ih(),bulb:Li(55),foliageCore:nh(),brass:sh(),lawnLime:he({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  float stain = (1.-smoothstep(.015,.095,uv.y+.025*(mottling-.5)))*(1.-max(0.,wn.y));
  float chips = smoothstep(.65,.83,.7*grain+.3*mottling);
  float dirt = smoothstep(.49,.73,mottling+.24*(grain-.5))*(1.-smoothstep(.02,.082,uv.y));
  s.albedo = mix(vec3(.88,.835,.75),vec3(.32,.265,.19),min(1.,.78*stain+chips*.38+.54*dirt))
             *(.8+.22*mottling+.14*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling-.001*chips;
  return s;
}`}),junctionStone:he({key:"elena-aggregate",surface:N2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${pe.ox},${pe.oz});
  vec2 axis = vec2(${pe.ax},${pe.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${os[0]} : (course < 2.5 ? ${os[1]} : ${os[2]});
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
}`}),lawn:he({key:"elena-turf",uniforms:{uPoolPlan:{value:_2()}},surface:`
${q2}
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
}`}),cushion:ba(new M0(.72,.68,.6),"cushion"),lounger:ba(new M0(.75,.74,.72),"loungerframe"),lifeRing:ba(new M0(.75,.12,.06),"lifering"),lifeRingWhite:ba(new M0(.8,.8,.78),"liferingw"),soil:ba(new M0(.12,.08,.05),"soil"),timberGreen:Z1(new M0(.035,.11,.06),"timberGreen"),coir:lh(),hose:ba(new M0(.03,.22,.06),"hose"),soilMound:hh()}}function yd(t,o,e){const{water:n,id:s}=o,c=new ze,a=new ze,h=new ze;h.horizontal(n,L5);const u=n.map(([v,d],l)=>{const[i,f]=n[(l+n.length-1)%n.length],[r,p]=n[(l+1)%n.length],w=Math.hypot(p-f,r-i);return(b,x)=>[v+(p-f)*b/w,x,d-(r-i)*b/w]});let g=0;for(let v=0;v<n.length;v++){const d=(v+1)%n.length,l=u[v],i=u[d],f=g+Math.hypot(n[v][0]-n[d][0],n[v][1]-n[d][1]);a.quadUV(l(0,-.4),i(0,-.4),i(0,0),l(0,0),[g,-.4],[f,-.4],[f,0],[g,0]);const r=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<r.length;p++){const w=r[p-1],b=r[p];c.quadUV(l(...w),i(...w),i(...b),l(...b),[g,0],[f,0],[f,.03],[g,.03])}g=f}for(const[v,d,l]of[[a,e.poolTile,"mosaic"],[c,e.coping,"coping"],[h,ch(o),"water"]]){const i=new Te(v.build(),d);i.name=s+"-"+l,i.receiveShadow=!0,i.castShadow=l==="coping",t.add(i)}}function Md(){const t=he({key:"north-pool-steel",uniforms:{uCourtSkyGain:Se.uSkyGain,uCourtSun:Se.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function zd(t,o,e=t.steel){const n=new rs;n.name="pool-gardens";const s=[];for(const r of o)yd(n,r,t);const c=[],a=[],h=r=>r.id==="north"?a:c,u=(r,p,w=.022)=>{const b=new Sn(p.map(z=>new ht(...z))),x=new Nn(b,p.length*7,w,10,!1);return r.push(x),x},g=(r,p,w)=>{if(r===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];r.push(new Zr(b.map(([x,z])=>new co(x,z)),24).translate(p,0,w));return}r.push(new Ro(.055,.07,.028,16).translate(p,.014,w))};function v(r,p,w,b){const[x,z]=b,y=w[0]-p[0],S=w[1]-p[1],M=Math.hypot(y,S);let k=[];for(const T of[-1,1]){const[E,G]=T<0?p:w,P=x+y*T/2,I=z+S*T/2;g(r,E,G);const _=u(r,[[E,0,G],[E,.59,G],[(E+P)/2,.79,(G+I)/2],[P,.56,I],[P,-.96,I]]);r===a&&T<0&&(k=_.parameters.path.getSpacedPoints(_.parameters.tubularSegments)),s.push({x:E,z:G,r:.09})}const A=r===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const T of A){let E=x,G=z;if(r===a){const P=k.findIndex(R=>R.y<=T),I=k[P-1],_=k[P],L=I.clone().lerp(_,(T-I.y)/(_.y-I.y));E=L.x+y/2,G=L.z+S/2}r.push(new Oo(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(E,T,G))}}for(const r of o)for(const p of r.ladders??[])v(h(r),...p);for(const r of o){const{steps:p}=r;if(!p)continue;const{start:[w,b],forward:[x,z]}=p;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);g(h(r),M[0],M[2]),u(h(r),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),s.push({x:M[0],z:M[2],r:.08})}}for(const[r,p]of o.flatMap(w=>w.showers??[]))g(c,r,p),u(c,[[r,0,p],[r,1.8,p],[r-.03,1.99,p],[r-.19,2.13,p],[r-.33,2.13,p],[r-.36,2.09,p]],.024),c.push(new Ro(.031,.068,.046,20).translate(r-.36,2.07,p)),c.push(new Ro(.027,.03,.07,16).rotateZ(Math.PI/2).translate(r-.041,1.04,p)),s.push({x:r,z:p,r:.07});const d=[],l=[];for(const[r,p]of o.flatMap(w=>w.covers??[]))d.push(new Ro(.14,.14,.008,48).translate(r,.004,p)),l.push(new Ro(.012,.012,.003,12).translate(r+.08,.009,p));for(const[r,p]of o.flatMap(w=>w.drains??[])){const w=new ze;w.box(r-.19,0,p-.19,r+.19,.006,p+.19),d.push(w.build()),l.push(new Ro(.15,.15,.006,48).translate(r,.009,p));for(const b of[.054,.079,.104,.129])c.push(new xn(b,.004,6,48).rotateX(Math.PI/2).translate(r,.013,p));for(let b=0;b<4;b++)c.push(new Oo(.27,.005,.008).rotateY(b*Math.PI/4).translate(r,.014,p));c.push(new Ro(.042,.042,.01,24).translate(r,.015,p))}for(const[r,p]of[[d,t.coping],[l,t.ironBlack]]){if(!r.length)continue;const w=new Te(Us(r),p);w.receiveShadow=!0,n.add(w)}const i=[],f=[];for(const r of o)for(const[p,w]of r.rings??[]){const{centre:b}=r,x=h(r),z=Math.atan2(b[0]-p,b[1]-w);g(x,p,w),x.push(new Ro(.025,.031,1.23,12).translate(p,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(p,.92,w);x.push(new Oo(.042,.04,.21).rotateY(z).translate(p+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),i.push(y(new xn(.287,.064,14,56)));for(let S=0;S<4;S++)f.push(y(new xn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(y(new xn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));s.push({x:p,z:w,r:.13})}for(const[r,p]of[[c,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!r.length)continue;const w=new Te(Us(r),p);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:s}}function Sd(t){const o=Md(),{group:e,obstacles:n}=zd(t,[j1,Cc],o);kd({group:e,obstacles:n},t,o);const s=new ze;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const v of[-.55,.48])s.box(v,.14,.402,v+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const c=Math.cos(.42),a=Math.sin(.42);for(let v=0;v<9;v++){const d=.159+.038*v,l=r=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,w])=>[r,d+c*p-a*w,.4275+a*p+c*w]),i=l(-.481),f=l(.481);for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(i[r],f[r],f[p],i[p])}}const h=he({key:"north-pump",uniforms:{uApronSun:Se.uSunIntensity},surface:`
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
}`}),u=h.onBeforeCompile;h.onBeforeCompile=function(v,d){u.call(this,v,d),v.fragmentShader=v.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const g=new Te(s.build(),h);return g.position.set(-171.28,0,19.6),g.rotation.y=ce.degToRad(40.1),g.castShadow=g.receiveShadow=!0,e.add(g),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function kd(t,o,e){const n=[],s=[],c=(i,f,r,p=0)=>new Ro(i,i,r-f,16).translate(0,(f+r)/2,p);n.push(c(.085,0,.018),c(.024,.015,2.02),c(.032,1.04,1.12),c(.024,1.97,2.02,.38));const a=new xn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new Ro(.026,.058,.08,20).translate(0,1.94,.38),new Ro(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new Ro(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),c(.011,.31,.36,.13)),s.push(c(.052,1.895,1.901,.38));const h=new rs;for(const[i,f]of[[n,e],[s,o.ironBlack]]){const r=new Te(Us(i),f);r.castShadow=r.receiveShadow=!0,h.add(r)}for(const i of $o.showers.filter(f=>f.id.startsWith("np-shower-north-"))){const[f,r]=i.at,p=h.clone();p.name=i.id,p.position.set(f,0,r),p.rotation.y=ce.degToRad(i.turn),t.group.add(p),t.obstacles.push({x:f,z:r,r:.085})}const u=$o.hatches.find(i=>i.id==="np-east-deck-hatch"),[g,v]=u.size,d=he({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${v});
  vec2 edge = vec2(${g},${v})*.5-abs(q);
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
}`}),l=new Te(new Kr(g,v).rotateX(-Math.PI/2),d);l.name=u.id,l.rotation.y=ce.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function Pd(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),c=document.createElement("canvas");c.width=512,c.height=s;const a=c.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let g=1;g<h;g++)a.beginPath(),a.moveTo(g/h*512,0),a.lineTo(g/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let g=0;for(const v of t.split(" ")){const d=v.length*34;a.fillStyle="#14181e",a.fillRect(g,15,d,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(v,g+d/2,50,d-6),g+=d+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const g=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((v,d)=>{v!==" "&&(a.fillStyle="#181923",a.fillRect(d*g+1,0,g-2,s),a.fillStyle="#fffced",a.fillText(v,(d+.5)*g,s*.54,g-5))})}const u=new W1(c);return u.colorSpace=Gc,u.anisotropy=4,u}function wn(t,o=18){return new Zr(t.map(([e,n])=>new co(e,n)),o)}function Ad(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new ze,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let c=[];for(const[u,g,v]of t){const d=v*Math.PI/180,l=Array.from({length:e},(i,f)=>{const r=2*Math.PI*f/e,p=Math.cos(r),w=Math.sin(r),b=p*u/1e3,x=w*u/1e3;return o.vertex([b,g/1e3,x],[p*Math.sin(d),Math.cos(d),w*Math.sin(d)],b,x)});for(let i=0;i<e;i++){const f=(i+1)%e;c.length?(o.tri(c[i],l[i],l[f]),o.tri(c[i],l[f],c[f])):o.tri(n,l[i],l[f])}c=l}for(let u=0;u<e;u++)o.tri(s,c[(u+1)%e],c[u]);const a=he({key:"elena-lawn-cover",surface:`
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
}`}),h=new Te(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Ed(t,o){const e=(v,d,l=t.painted)=>{const i=$o.furniture.find(r=>r.id===v),f=new Te(d.build(),l);f.name=v+(l===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],Ja,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(v,d,l,i,f=!1){const r=l+i*.21;for(const p of[d-.21,d+.21]){for(const w of[r,l-i*.21])v.box(p-.015,0,w-.015,p+.015,w===r?.85:f?.62:.42,w+.015);f&&v.box(p-.02,.62,l-.23,p+.02,.66,l+.23)}v.box(d-.23,.42,l-.23,d+.23,.46,l+.23);for(let p=0;p<4;p++){const w=.515+.097*p;v.box(d-.225,w,r-.016,d+.225,w+.072,r+.016)}}const s=new ze,c=new ze;s.box(-.9,.725,-.45,.9,.755,.45);for(const v of[-1,1]){for(const d of[-.84,.84])s.box(d-.02,0,v*.39-.02,d+.02,.725,v*.39+.02);for(const d of[-.55,0,.55])n(s,d,v*.75,v)}n(c,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",c);const a=new ze,h=new ze;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let v=0;v<4;v++){const d=v*Math.PI/2,l=Math.cos(d),i=Math.sin(d),f=(r,p,w)=>[r*l-w*i,p,r*i+w*l];h.quad(f(-u,2.33,u),f(u,2.33,u),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-u,2.24,u),f(u,2.24,u),f(u,2.33,u),f(-u,2.33,u))}e("np-patio-parasol",a);const g=he({key:"np-patio-canvas",params:{side:Zo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,g)}function Id(t,o){const e=new ze,n=new ze,s=new ze,[c,a]=p1.table;for(const r of[-1,1]){const p=c+r*.375,w=a+r*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(p-.023,0,x-.023,p+.023,.725,x+.023)}e.box(p-.016,.667,a-.817,p+.016,.725,a+.817),e.box(c-.352,.667,w-.016,c+.352,.725,w+.016)}e.seed=1;for(let r=0;r<8;r++){const p=c-.43+r*.108;e.box(p,.725,a-.9,p+.104,.755,a+.9)}for(const r of[-1,1])for(const p of[-.6,0,.6]){const w=c-.73*r,b=a+p;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-r*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-r*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*r];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(r,p,w){e.seed=1,e.box(r-.215,0,p-.215,r+.215,.087,p+.215),e.box(r-.201,.087,p-.201,r+.201,.103,p+.201),n.box(r-.021,.103,p-.021,r+.021,2.12,p+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],T=S*Math.PI/12,E=T+.13*k,G=A*(1-.068*Math.cos(8*T)+.035*Math.sin(3*T+2*k));return[r+G*Math.cos(E),k+(M===0?.016*Math.cos(8*T):0),p+G*Math.sin(E)]},z=S=>[r+.015*Math.cos(S*Math.PI/12),.17+b[0][0],p+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...p1.shade,!1),h(...p1.grey,!0);const[u,g]=p1.fire,v=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],d=(r,p,w)=>[u+p*Math.cos(r*Math.PI/16),w,g+p*Math.sin(r*Math.PI/16)];for(let r=-16;r<16;r++){for(let p=1;p<v.length;p++){const[w,b]=v[p-1],[x,z]=v[p],y=r>=-3&&r<3&&p>=3&&p<=4,S=y?n:s,M=y?.134:w,k=y?.134:x;S.quad(d(r,M,b),d(r,k,z),d(r+1,k,z),d(r+1,M,b)),y&&(p===3&&s.quad(d(r,M,b),d(r+1,M,b),d(r+1,w,b),d(r,w,b)),p===4&&s.quad(d(r,x,z),d(r+1,x,z),d(r+1,k,z),d(r,k,z)),r===-3&&s.quad(d(r,w,b),d(r,x,z),d(r,k,z),d(r,M,b)),r===2&&s.quad(d(r+1,M,b),d(r+1,k,z),d(r+1,x,z),d(r+1,w,b)))}n.quad(d(r,.191,.216),d(r,.191,.229),d(r+1,.191,.229),d(r+1,.191,.216))}const l=r=>Array.from({length:32},(p,w)=>{const[b,,x]=d(w,r,0);return[b,x]});n.horizontal(l(.078),.781),s.horizontal(l(.127),.165,!1);for(const r of[0,11,-11]){const[p,,w]=d(r,.17,0);n.box(p-.014,0,w-.014,p+.014,.222,w+.014)}const i=he({key:"station-patio-furniture",params:{side:Zo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),f=(r,p,w)=>{const b=new Te(p.build(),w);b.name=r,b.rotation.y=-Math.atan2(W0.az,W0.ax),b.position.set(W0.ox,Gs,W0.oz),b.castShadow=b.receiveShadow=!0,o.add(b)};f("station-patio-dining",e,i),f("station-chiminea",s,t.pot),f("station-iron",n,t.ironBlack)}function Td(t,o,e){const[n,s]=pt(W0,-8.34,1.78),[c,a]=pt(W0,-5.98,-1.43);e.push({x:n,z:s,r:.265},{x:c,z:a,r:.12});const h=(d,l,i)=>{const f=new Te(l,i);f.name=d,f.castShadow=f.receiveShadow=!0,o.add(f)},u=[];for(let d=0;d<24;d++){const l=d%12<2,i=l?-.016:.155,f=(d-1.5)*Math.PI/12;u.push(new Oo(l?.051:.03,.737-i,.047).translate(l?.234:.224,(.737+i)/2,0).rotateY(-Math.atan2(W0.az,W0.ax)-f))}h("elena-bin-staves",Us(u).translate(n,0,s),t.timberBench);const g=wn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,s);h("elena-bin-rim",wn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,s),t.steel);const v=wn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(c,0,a);h("elena-bin-liner-and-light-base",Us([g,v]),t.ironBlack),h("elena-lawn-light",wn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(c,0,a),Za(null,new M0(.86,.735,.49),"elena-lawn-diffuser"))}function qd(t,o){const e=new rs;e.name="props";const n=[],s=[];for(const x of o.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new Kr(x.w,z),S=Za(Pd(x.text,x.w,x.darkTiles),new M0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new Te(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const c=wn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=wn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=wn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=wn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),g=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],v=wn(g,32),d=v.getIndex().array,l=(g.length-1)*6,i=[],f=[];for(let x=0;x<d.length;x+=l){const z=x+l;i.push(...d.subarray(x,z-6)),f.push(...d.subarray(z-6,z))}v.setIndex(i.concat(f)),v.clearGroups(),v.addGroup(0,i.length,0),v.addGroup(i.length,f.length,1);const r=he({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Y0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${z0.ox},${z0.oz});
      float across = dot(delta, vec2(${z0.cx},${z0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${z0.ax},${z0.az}));
        vec2 p = vec2(across + 1., height);
        float ring = abs(length((p - vec2(.008,.217)) * vec2(.71,1.)) - .058);
        float crust = .19*(1. - smoothstep(.012,.059,ring));
        crust += .18*(1. - smoothstep(.015,.092,length(p - vec2(.106,.277))));
        crust += .35*(1. - smoothstep(.009,.028,length(p - vec2(.12,.412))));
        crust += .17*(1. - smoothstep(.083,.139,height));
        lime = smoothstep(.56,.72,patchiness + crust*smoothstep(.015,.15,front))
             * smoothstep(.041,.066,height) * (1. - smoothstep(.43,.47,height));
      }
      vec3 clay = vec3(.142,.038,.017) * (.64 + .52*patchiness + .19*grain);
      float collar = smoothstep(.361,.38,height) - smoothstep(.383,.396,height);
      float bead = smoothstep(.448,.466,height) - smoothstep(.47,.482,height);
      float shade = .61 + .39*smoothstep(.022,.11,height);
      shade *= (1. - .32*collar) * (1. - .41*bead) * (1. - .22*smoothstep(.39,.49,height));
      s.albedo = mix(clay * (across < 0. ? .60 : .79), vec3(.31,.237,.166), lime) * shade;
      s.rough = .87;
      s.height = grain*.0007 + lime*.0013;
      return s;
    }`}),p=(x,z,y,S,M="none",k=!1,A=0)=>{const T=A?new Te(v,[r,t.soil]):new Te(k?h:S?c:a,k?t.ceramicBlue:t.pot);A&&!S&&T.scale.set(.66,.64,.66),T.position.set(x,z+(A?.012*(S?1:.7):.03),y);const E=new Te(u,A?r:t.pot);E.position.set(x,z,y),E.scale.setScalar(S?1:.7),E.receiveShadow=!0,e.add(E),T.rotation.y=x*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const G=S?.5:k?.55:.31;n.push({x,y:z+G+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),s.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=pt(z0,8.25,x);p(z,Y0,y,!0,"none",!1,x)}const w=new ze,b=new ze;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=pt(z0,x,z),M=(k,A,T,E,G,P,I)=>{const[_,L]=pt(z0,x+A,z+T);k.obox(_,L,z0.ax,z0.az,E,G,Y0+P,Y0+I)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);s.push({x:y,z:S,r:.25}),n.push({x:y,y:Y0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,T]=pt(z0,x+.24*k,z);n.push({x:A,y:Y0+.81+k*.23+(z>0?.12:0),z:T,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new Te(w.build(),t.painted),new Te(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-Je+.35,!0],[1.68,Je-.35,!0],[5.6,-Je+.3,!1]]){const[S,M]=pt(xo,x,z);p(S,je,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=pt(ho,gs-1.72,x*.86);p(z,je,y,!1,"red")}p(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),p(-146,0,47.6,!1,"red");{const x=new ze,[z,y]=pt(xo,5.75,Je-.28),S=xo.ax,M=xo.az;for(let A=-2;A<=2;A++)x.obox(z+xo.cx*A*.082,y+xo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+xo.cx*.17,y+xo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+xo.cx*.17,y+M*A+xo.cz*.17,S,M,.05,.05,.42,.9);const k=new Te(x.build().translate(0,je,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),s.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return Ed(t,e),Id(t,e),Td(t,e,s),e.add(Ad()),{group:e,balls:n,obstacles:s}}const _d=`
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
}`,Gd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Dd(t){const o=new rs;o.name="motes";const e=[];for(const s of t){const c=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new Co;h.setAttribute("position",new Sr(c,3)),h.setAttribute("aSeed",new Sr(a,4));const u=s.a1-s.a0,g=s.c1-s.c0,v=new Yr({vertexShader:_d,fragmentShader:Gd,uniforms:{uTime:Se.uTime,uSunColor:Se.uSunColor,tShadow:{value:null},uShadowMat:{value:new go},uBoxMin:{value:new ht(0,s.y0,0)},uBoxSize:{value:new ht(u,s.y1-s.y0,g)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ql,depthWrite:!1,transparent:!0}),d=new t3(h,v);d.frustumCulled=!1;const[l,i]=pt(s.f,s.a0,s.c0);d.matrixAutoUpdate=!1,d.matrix.makeBasis(new ht(s.f.ax,0,s.f.az),new ht(0,1,0),new ht(s.f.cx,0,s.f.cz)),d.matrix.setPosition(l,0,i),d.renderOrder=20,o.add(d),e.push(v)}return{group:o,bind:(s,c)=>{const a=s.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=c,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Wd(t,o,e){const n=new rs;n.name="world";const s=bd(),c=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=X5(uh(vh)),h=new Te(Ef(Y2),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Co,j=[[1,ms,-Z0,.12],[uo.level.rampLength,ms,.12,Z0],[ms,ro.a1,-ro.hw,ro.hw],[qo.a0,qo.a1+.3,-1.7,qo.hw]],C=[],F=[];for(const[X,it,rt,gt]of j){const Gt=C.length/3;for(const[Ot,Rt]of[[X,rt],[it,rt],[it,gt],[X,gt]]){const[Jt,s0]=pt(z0,Ot,Rt);C.push(Jt,Y0,s0)}F.push(Gt,Gt+2,Gt+1,Gt,Gt+3,Gt+2)}if(D.setAttribute("position",new Xe(C,3)),D.setAttribute("normal",new Xe(C.map((X,it)=>it%3===1?1:0),3)),D.setAttribute("uv",new Xe(new Array(C.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let X=0;X<F.length;X+=3)[F[X+1],F[X+2]]=[F[X+2],F[X+1]];D.setIndex(F),D.computeVertexNormals()}const st=new Te(D,a);st.receiveShadow=!0,n.add(st)}await c();const u=new ze,g=(D,j,C,F,K,st,X=st)=>{const it=(rt,gt,Gt)=>{const[Ot,Rt]=pt(D,rt,gt);return[Ot,Gt,Rt]};u.quad(it(j,F,st),it(j,K,st),it(C,K,X),it(C,F,X))},v=-1.075;g(pe,0,Xo,v,.02,0,je);const[d,l]=pt(pe,0,v),[i,f]=pt(pe,Xo,v),r=[-pe.cx,0,-pe.cz];u.tri(u.vertex([d,0,l],r,0,0),u.vertex([i,je,f],r,Xo,je),u.vertex([i,0,f],r,Xo,0)),os.forEach((D,j)=>g(pe,D,os[j+1]??Xo,.02,.78,je*(j+1)/os.length)),n.add(Wf(s,a)),n.add(If(s)),n.add(Af(s,a)),n.add(_f(s,e.foliageDensity)),g(pe,Xo,g2,-1.12,1.12,je);const p=(D,j=!1)=>{const C=X=>X0(pe,...pt(xo,X,D))[1],F=j?es:(-1.12-C(0))/(C(1)-C(0)),[K,st]=pt(xo,F,D);return[K,je+(j?.001:0),st]};u.quad(p(-Je),p(Je),p(Je,!0),p(-Je,!0)),g(ks,0,Ve.end,-.64,Ve.across[0],0,.5),Ve.risers.forEach((D,j)=>g(ks,D+Kn,Ve.risers[j+1]??Ve.end,Ve.across[0],Ve.across[1],.5*(j+1)/Ve.risers.length)),n.add(Lf(s));const w=_s.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[j,C]=w.pts[D-1],[F,K]=w.pts[D],st=Ge([j,C],[F-j,K-C]);g(st,-.07,Math.hypot(F-j,K-C)+.07,-1.15,1.15,je+5e-4*D)}const b=(D,j)=>{const[C,F]=pt(ho,-.35,D);if(j)return[C,je+.002,F];const st=(-1.5-X0(Ao,C,F)[1])/(ho.ax*Ao.cx+ho.az*Ao.cz);return[C+ho.ax*st,je,F+ho.az*st]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),D2.draw(u);const x=new Te(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const z=xd(s);z.signs.push(...L3),n.add(z.group),n.add(dh(s,e.foliageDensity,!1)),await c(),o(.45,"Filling the pools");const y=Sd(s);n.add(y.group);const S=qd(s,z);n.add(S.group),await c();const M=[...y.obstacles,...S.obstacles],k=(D,j)=>{if(Wh(D,j))return!1;const[C,F]=X0(z0,D,j);if(Gh(C,F)||C>=ro.a1-.34&&C<=qo.a1&&Math.abs(F)<qo.hw)return!1;const K=C>ms-.55?1.15:Z0;let st=C>=-1.38&&C<ro.a1-.34&&Math.abs(F)<K-.22;if(qr(C,F,.22)&&(st=!0),C>=0&&C<ro.a1&&Math.abs(F)<Z0&&!st)return!1;for(const U0 of _s){const p0=Cn(U0,D,j);p0.d<=U0.hw-.05&&p0.s>=U0.walk[0]&&p0.s<=U0.walk[1]&&(st=!0)}if(!st)for(const U0 of ts)ps(U0,D,j,-.22)&&(st=!0);!st&&D<-161&&j<30&&io(D,j,Q2)&&(st=!0),!st&&D>We.x0+.25&&D<We.x1&&j>We.z0+.25&&j<We.z1-.25&&(st=!0),!st&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(st=xc(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98);const[X,it]=X0(R1,D,j);X>=-.56&&X<Yn-.22&&Math.abs(it)<.31&&(st=!0);const[rt,gt]=X0(ks,D,j);if(rt>=0&&rt<Ve.end&&(gt<-.6||gt>Ve.across[1])&&Math.abs(gt)<1.4||rt>2.4&&rt<3.7&&Math.abs(gt)>.61&&Math.abs(gt)<1.4||(st=A3(D,j)||P5(D,j)||Pi(D,j)||(_3(D,j)??st),p3(D,j)||!st&&!f3(D,j))||D<-181&&j>9&&j<25.3&&(io(D,j,Fi)||ws(D,j,Fi)<.25)||j>89&&j<101&&D<-134&&D>-140&&(io(D,j,Rr)||ws(D,j,Rr)<.22))return!1;const[Gt,Ot]=X0(ho,D,j);if(Gt>gs-1.39&&Gt<gs-.78&&Math.abs(Ot)>.8&&Math.abs(Ot)<1.8||Gt>-.78&&Gt<.1&&Math.abs(Ot)>.63&&Math.abs(Ot)<1.9)return!1;const[Rt,Jt]=X0(W0,D,j);if(Sh(D,j)||_h(Rt,Jt)||Rt>-1&&Rt<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[s0,f0]=X0(xo,D,j);if(Math.abs(s0-es+.15)<.36&&Math.abs(f0)>.9&&Math.abs(f0)<Je+.3||s0>Ts-.48&&s0<Ts+.15&&Math.abs(f0)>1.14&&Math.abs(f0)<1.94||G5(D,j,.38)||_5(D,j,.38))return!1;for(const U0 of M)if(Math.hypot(D-U0.x,j-U0.z)<U0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=$f(s,z,e.foliageDensity,(D,j,C)=>Cr(D,j,C),S.balls);n.add(A.group);const T=gh(A.group,s,e.foliageDensity);for(const D of A.obstacles)M.push(D);await c();const E=[];for(const D of z.lanterns.filter(j=>j.hanging)){const j=new e3(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),E.push(j)}const G=[];{const[D,j]=pt(z0,ms/2,0);G.push([D,j,z0.ax,z0.az,ms/2,Z0,sn,2.4]);const[C,F]=pt(xo,(es+Ts)/2,0),[K,st]=pt(ho,gs/2,0);G.push([K,st,ho.ax,ho.az,gs/2,1.27,Ls,1.5]),G.push([C,F,xo.ax,xo.az,(es-Ts)/2,Je,Ls,2.2])}$a("covered passages",G.length,Se.uCoverA.value.length),G.forEach((D,j)=>{Se.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),Se.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const P=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=ro.a0,j=qo.a1,[C,F]=pt(z0,(D+j)/2,0);P.push({cx:C,cz:F,ax:z0.ax,az:z0.az,halfLen:(j-D)/2,halfWidth:ro.hw+.2,height:3.6,density:.18})}$a("shaft air boxes",P.length,po.air);const I=(D,j)=>{for(const C of G){const F=D-C[0],K=j-C[1],st=F*C[2]+K*C[3],X=-F*C[3]+K*C[2];if(Math.abs(st)<C[4]&&Math.abs(X)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(st))/2)}return 0},_=(D,j)=>{for(const K of O2.mats){const st=D-K.x,X=j-K.z,it=Math.cos(K.angle),rt=Math.sin(K.angle);if(Math.abs(it*st+rt*X)<K.along&&Math.abs(-rt*st+it*X)<K.across)return"pebble"}const[C,F]=X0(z0,D,j);if(qr(C,F)&&Math.abs(F)>Z0)return"tile";if(C>0&&C<1.65&&F>.12&&F<Z0)return"rubber";for(const K of ts)if(ps(K,D,j)&&K.kind===2)return"glaze";if(Pi(D,j)&&z2(D,j)[0]>=.15)return"tile";if(xc(D,j)||j>85&&D>-139)return"deck";for(const K of _s)if(Cn(K,D,j).d<K.hw&&K.kind===2)return"glaze";return"tile"},L=Dd([{f:z0,a0:.2,a1:ms,c0:-Z0+.05,c1:Z0-.05,y0:Y0+.1,y1:sn-.1,n:1400},{f:z0,a0:ms,a1:qo.a1,c0:-1.7,c1:qo.hw,y0:Y0+.1,y1:3.3,n:1600}]);n.add(L.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:Gr[0],z:Gr[1],kind:"pool"},{x:_r[0],z:_r[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:z,walkable:k,groundY:j2,surfaceAt:_,coverAt:I,airs:P,lights:E,emitters:R,motes:L}}const Ld=2.1,o2=3.8,jd=.75;class Rd{constructor(o){G0(this,"x",0);G0(this,"z",0);G0(this,"yaw",0);G0(this,"pitch",0);G0(this,"eye",1.62);G0(this,"y",0);G0(this,"vx",0);G0(this,"vz",0);G0(this,"phase",0);G0(this,"crouchT",0);G0(this,"yawVel",0);G0(this,"dip",0);G0(this,"lastGround",0);G0(this,"onStep",null);G0(this,"speed",0);this.env=o}teleport(o,e,n,s,c){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=c!==void 0?c-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const c=e.crouch?jd:e.run?o2:Ld,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),g=Math.sin(this.yaw);let v=a*e.move.y+u*e.move.x,d=h*e.move.y+g*e.move.x;const l=Math.hypot(v,d);l>1&&(v/=l,d/=l);const i=v*c,f=d*c,r=l>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*r),this.vz+=(f-this.vz)*Math.min(1,o*r);const p=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<b;M++){const k=this.vx*o/b,A=this.vz*o/b,T=this.x+k,E=this.z+A;this.env.walkable(T,E)?(this.x=T,this.z=E):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-p,this.z-w);this.speed=o>0?x/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,c=e,a=Math.min(1,this.speed/o2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*c*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*c*Math.min(1,this.speed/.6),g=Math.sin(n*1.6)*.004*c,v=Math.cos(this.yaw),d=Math.sin(this.yaw);o.position.set(this.x+v*u,this.y+s+h+g-this.dip*c,this.z+d*u),o.rotation.order="YXZ";const l=ce.clamp(-this.yawVel*.012,-.05,.05)*c+Math.sin(this.phase*.5)*.004*c*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*c,-this.yaw,l)}}function s2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);let h=0,u=0,g=0;for(let v=0;v<n;v++){const d=Math.random()*2-1;e?(h=.99765*h+d*.099,u=.963*u+d*.2965,g=.57*g+d*1.0526,a[v]=(h+u+g+d*.1848)*.18):a[v]=d}}return s}function n2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of e){const u=Math.floor((h+c*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return s}class Cd{constructor(o){G0(this,"ctx",null);G0(this,"master");G0(this,"dry");G0(this,"wetIn");G0(this,"wetOut");G0(this,"passageSend");G0(this,"courtSend");G0(this,"noise");G0(this,"pink");G0(this,"cicadas",[]);G0(this,"pools");G0(this,"poolGain");G0(this,"poolPanner");G0(this,"outside");G0(this,"nextSong",0);G0(this,"nextVoice",0);G0(this,"birds");G0(this,"whistle");G0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=s2(e,3),this.pink=s2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const c=e.createConvolver();c.buffer=n2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=n2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(c).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,c=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=c,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,c.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),s.connect(c).connect(a).connect(this.outside)}for(const[s,c,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const g=o.createOscillator();g.frequency.value=1/c;const v=o.createGain();v.gain.value=.022,g.connect(v).connect(u.gain);const d=o.createGain();d.gain.value=420,g.connect(d).connect(h.frequency),g.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(c=>Math.hypot(c.x-s.x,c.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const c=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const g=o.createGain();g.gain.value=.5,u.connect(g).connect(h.gain),u.start();const v=o.createGain();v.gain.value=0;const d=this.panner(s.x,3.5,s.z,2.5,1.4);c.connect(a).connect(h).connect(v).connect(d),d.connect(this.dry),d.connect(this.wetIn),this.cicadas.push({g:v,p:d,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=600,c.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(c.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(c).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const c=this.birds.filter(d=>{const l=Math.hypot(o-d.x,e-d.z);return l>5&&l<17}),a=c[Math.floor(Math.random()*c.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let g=n.currentTime+.04;const v=(d,l,i,f,r)=>{const p=n.createOscillator();p.setPeriodicWave(this.whistle);const w=d*(.9+Math.random()*.2);p.frequency.setValueAtTime(l*u,g),p.frequency.exponentialRampToValueAtTime(i*u,g+w*.32),p.frequency.exponentialRampToValueAtTime(f*u,g+w*.86),p.frequency.exponentialRampToValueAtTime(f*u*.92,g+w);const b=n.createGain();b.gain.setValueAtTime(0,g);const x=r*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,g+.012),b.gain.exponentialRampToValueAtTime(x*.65,g+w*.62),b.gain.linearRampToValueAtTime(0,g+w),p.connect(b).connect(h),p.start(g),p.stop(g+w),g+=w+.008+Math.random()*.014};if(!s)v(.19,1740,2310,2100,.021),v(.1,2040,1790,1590,.016),g+=.08+Math.random()*.12,v(.13,1470,1690,2590,.019),Math.random()<.7&&v(.15,2610,2490,1780,.014);else{v(.095,2980,3550,2460,.012),g+=.1;const d=3+Math.floor(Math.random()*4);for(let l=0;l<d;l++){const i=3420-l*95;v(.062,i,i*1.15,i*.75,.012-l*.001)}}this.nextSong=g+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,c=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),g=s.createGain(),v=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let d=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,d=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,d=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,d=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,d=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,d=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,g.gain.setValueAtTime(0,c),g.gain.linearRampToValueAtTime(.32*v,c+.004),g.gain.exponentialRampToValueAtTime(.001,c+d),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(g),g.connect(this.dry),g.connect(this.wetIn),a.start(c,Math.random()*2,d+.02),o==="pebble")for(let l=1;l<3;l++){const i=s.createBufferSource();i.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,c+l*.025),f.gain.linearRampToValueAtTime(.12*v,c+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,c+l*.025+.04),i.connect(h),i.connect(f).connect(this.dry),i.start(c+l*.025,Math.random()*2,.05)}}update(o,e,n,s,c,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,g=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,g,.05),u.positionY.setTargetAtTime(e,g,.05),u.positionZ.setTargetAtTime(n,g,.05),u.forwardX.setTargetAtTime(Math.sin(s),g,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),g,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*c,g,.3),this.courtSend.gain.setTargetAtTime(.25*(1-c),g,.3),this.cicadas.forEach((l,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*c),g,.5)});let v=1/0,d;for(const l of this.pools){const i=Math.hypot(o-l.x,n-l.z);i<v&&(v=i,d=l)}d&&(this.poolPanner.positionX.value=d.x,this.poolPanner.positionZ.value=d.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-v/14),g,.4),this.outside.gain.setTargetAtTime(1-c*.59,g,.32),this.enabled&&g>=this.nextSong&&this.song(o,n)}}const wl=Ge([-100.46,74.56],[45.08,-26.42]),Fd=(t,o)=>pt(wl,t,o),n4=(t,o)=>X0(wl,t,o),Nd={x0:-125,x1:-46,z0:38,z1:154};function Pa(t,o,e,n,s,c,a){const[h,u]=Fd(n,s);return{id:t,label:o,photo:"IMG_"+e,x:h,z:u,yaw:c,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ac=[Pa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Pa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Pa("E2B","Eva · bench",2727,38.4,0,235,-20),Pa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Pa("E2D","Eva · paving",2732,18.8,0,218,-45),Pa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[cc,a2]=ql.find(t=>t.id==="jorge").points,Bd=Ge([cc[0],cc[1]],[a2[0]-cc[0],a2[1]-cc[1]]),Vd=(t,o)=>pt(Bd,t,o),$d={x0:-140,x1:-15,z0:100,z1:198};function Aa(t,o,e,n,s,c,a,h){const[u,g]=Vd(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:g,yaw:c,pitch:a,fov:62,note:h}}const rc=[Aa("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Aa("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Aa("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Aa("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Aa("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Aa("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Ud=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Od=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Hd={x0:-130,x1:49,z0:90,z1:245},ic=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Od,...Ud],Vr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:Pt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Yd(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Vr[0]:Vr.find(e=>e.id===o)??null}const Ze=t=>document.getElementById(t);function a1(t,o){Ze("loader-bar").style.width=Math.round(t*100)+"%",Ze("loader-text").textContent=o}function $r(t){const o=Ze("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",Ze("loader").hidden=!0}const Xd=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Kd(t,o){if(ps(ts[1],t,o)||ps(ts[2],t,o))return"Calle Elena · covered walkway";if(ps(ts[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>We.x0&&t<We.x1&&o>We.z0&&o<We.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(io(t,o,Fa)||io(t,o,Na))return"Main car park · provisional";if(t>-92&&A1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of _s){const c=Cn(s,t,o).d;c<n&&(n=c,e=s.name)}return e}async function Zd(){var A0;const t=U3(),o=ic.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),e=ac.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),n=rc.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),s=e?ac[0]:n?rc[0]:o?ic[0]:Tr[0];!e&&!o&&!n&&wh();{const dt=new URLSearchParams(location.search);dt.get("el")&&(ja.el=Number(dt.get("el"))),dt.get("az")&&(ja.az=Number(dt.get("az")))}o1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const c=Ze("view"),a=new Ci(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:o1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Ci.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new d5(c,()=>a.value)}catch(dt){$r("WebGL 2 is required. "+dt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){$r("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,g=new Hr,v=new o3(62,16/9,.05,400);g.add(v),a1(.05,"Lighting the sky");const d=new x5(u);g.add(d.dome);const l=new s3(16777215,1);l.castShadow=!0,g.add(l,l.target),h.sun=l;const i=new n3(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),v.add(i,i.target);let f=s.shafts??1,r=s.warm??0;const p={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=s.ev??0;let x=Ei(a.value.time);const z=()=>e?Nd:n?$d:o?Hd:w?p:b===1?u3:b===2?m3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:r,S=()=>{Se.uSkyWarm.value=y(),x=Ei(a.value.time),l.color.copy(x.colour),l.intensity=Se.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(Se.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*f,h.flare=a.value.time==="midday"?.5:1,ji(l,x.dir,Gn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,d.refreshEnvironment(g);const dt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),_t=Se.uSunIntensity.value*Math.pow(dt,.6)*.42*(1+.9*Se.uSkyWarm.value);Se.uGroundBounce.value.setRGB(x.colour.r*.4*_t,x.colour.g*.26*_t,x.colour.b*.17*_t)},M=Gn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],T=()=>{const[dt,_t]=A();h.fit(dt,_t,t.w?1:k()),v.aspect=dt/_t,v.fov=dt<_t?78:62,v.updateProjectionMatrix()};T(),S(),a1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Xd();const E=e||n||o?null:xh().catch(dt=>(console.warn("Miguel banana unavailable",dt),null)),G=e?await(await Oc(async()=>{const{buildEva:dt}=await import("./index-BfQKTXRk.js");return{buildEva:dt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(g):n?await(await Oc(async()=>{const{buildJorge:dt}=await import("./index-hcluBbnm.js");return{buildJorge:dt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(g):o?await(await Oc(async()=>{const{buildCoast:dt}=await import("./index-BY27gsTK.js");return{buildCoast:dt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(g):await Wd(g,(dt,_t)=>a1(.15+.7*dt,_t),M),P=await E;P&&((A0=G.group.getObjectByName("W1"))==null||A0.add(P)),h.setAirBoxes(G.airs),u.shadowMap.needsUpdate=!0;const I=new Rd({walkable:G.walkable,groundY:G.groundY});function _(dt=!1){var O0;const _t=!e&&!n&&!o&&(b>0?I.x>-103||I.z<-15:I.x>-95||I.z<-25),Tt=_t?b===2?I.z>22&&I.x>-48?2:1:I.z>28&&I.x>-42?2:1:0,Nt=w?3:0,m0=!e&&!n&&!o&&!_t&&I.x>-195-Nt&&I.x<-143+Nt&&I.z>1-Nt&&I.z<37+Nt;if(Tt!==b||m0!==w){w=m0;const ge=b>0;b=Tt,ge!==Tt>0&&Se.uSkyWarm.value!==y()?S():(ji(l,x.dir,Gn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(O0=G.sections)!=null&&O0.update(I.x,I.z,dt)&&(u.shadowMap.needsUpdate=!0)}const L=new Cd(G.emitters);L.setEnabled(a.value.sound);const R=e??n??o??$3(t.cam)??Yd(t.cam),D=(dt,_t=!0)=>{I.teleport(dt.x,dt.z,dt.yaw,dt.pitch,dt.y),_(!0);const Tt=dt.time??"golden";_t&&(h.viewEV=dt.ev??0);const Nt=dt.sunEl??NaN,m0=dt.sunAz??NaN;_t&&(r=dt.warm??0);const O0=_t?y():Se.uSkyWarm.value,ge=!(Object.is(Wn.el,Nt)&&Object.is(Wn.az,m0))||O0!==Se.uSkyWarm.value;if(Se.uSkyWarm.value=O0,_t&&(f=dt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*f,Wn.el=Nt,Wn.az=m0),_t&&(!t.time&&a.value.time!==Tt||ge)){t.time||(a.value.time=Tt),S();const o0=document.getElementById("s-time");o0&&(o0.value=Tt)}if(h.glareWorld=null,h.glareAmt=0,_t&&dt.glare){I.apply(v,0,0),v.updateMatrixWorld();const n0=new ht(dt.glare[0]*2-1,dt.glare[1]*2-1,.5).unproject(v).sub(v.position).normalize();h.glareWorld=v.position.clone().addScaledVector(n0,11),h.glareAmt=dt.glare[2]}const Wt=Ze("compare");Wt.src="photos-ref/"+dt.photo+".jpg"};D(R??s,!!R),I.apply(v,0,0),a1(.92,"Compiling shaders"),await u.compileAsync(g,v),a1(1,"Ready"),Ze("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",F=!!R&&(!t.hud||t.autostart)&&!t.hud;const K=new Set,st={move:new co,run:!1,crouch:!1,lookDX:0,lookDY:0};let X=!1,it=!1;const rt={id:-1,x:0,y:0,cx:0,cy:0},gt={id:-1,x:0,y:0};let Gt=!1,Ot=0,Rt=0;const Jt=.0022,s0=Ze("hud"),f0=Ze("panel"),U0=Ze("title"),p0=dt=>{const _t=Ze("toast");_t.textContent=dt,_t.classList.add("show"),clearTimeout(p0.h),p0.h=window.setTimeout(()=>_t.classList.remove("show"),1800)},oe=dt=>{j=dt,U0.hidden=dt!=="title",s0.hidden=dt==="title"||!t.hud,f0.hidden=dt!=="pause",dt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};oe(j);const J0=()=>{j==="play"&&a.value.sound&&L.start()};window.addEventListener("click",J0),window.addEventListener("pointerdown",J0),window.addEventListener("touchend",J0,{passive:!0});const qt=()=>{if(!(o1||!t.hud))try{const dt=c.requestPointerLock();dt&&typeof dt.catch=="function"&&dt.catch(()=>{})}catch{}};Ze("explore").addEventListener("click",()=>{F=!1,oe("play"),qt()});const Vt=()=>oe("pause");Ze("title-gear").addEventListener("click",Vt),Ze("btn-pause").addEventListener("click",Vt),Ze("panel-close").addEventListener("click",()=>oe(U0.hidden||j!=="title"?"play":"title")),Ze("btn-resume").addEventListener("click",()=>{oe("play"),qt()}),Ze("btn-restart").addEventListener("click",()=>{D(s),oe("play"),qt(),p0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!o1&&oe("pause")}),c.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&qt()}),window.addEventListener("keydown",dt=>{var _t,Tt;dt.repeat||J0(),K.add(dt.code),dt.code==="Escape"&&(j==="pause"?(oe("play"),qt()):j==="play"&&oe("pause")),j==="play"&&(dt.code==="KeyF"&&!dt.shiftKey&&(a.set("flashlight",!a.value.flashlight),p0(a.value.flashlight?"Torch on":"Torch off")),dt.code==="KeyF"&&dt.shiftKey&&((Tt=(_t=document.documentElement).requestFullscreen)==null||Tt.call(_t)),dt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),p0(a.value.bounce?"Bounced light on":"Bounced light off")),dt.code==="KeyC"&&(X=!X),dt.code==="KeyP"&&zt())}),window.addEventListener("keyup",dt=>K.delete(dt.code)),window.addEventListener("blur",()=>K.clear()),document.addEventListener("mousemove",dt=>{j==="play"&&(document.pointerLockElement===c?(st.lookDX+=dt.movementX*Jt,st.lookDY+=dt.movementY*Jt):Gt&&(st.lookDX+=(dt.clientX-Ot)*Jt*1.4,st.lookDY+=(dt.clientY-Rt)*Jt*1.4,Ot=dt.clientX,Rt=dt.clientY))}),c.addEventListener("mousedown",dt=>{Gt=!0,Ot=dt.clientX,Rt=dt.clientY}),window.addEventListener("mouseup",()=>Gt=!1);const E0=Ze("stick"),I0=E0.querySelector("i");E0.addEventListener("touchstart",dt=>{const _t=dt.changedTouches[0],Tt=E0.getBoundingClientRect();rt.id=_t.identifier,rt.cx=Tt.left+Tt.width/2,rt.cy=Tt.top+Tt.height/2,rt.x=(_t.clientX-rt.cx)/(Tt.width/2),rt.y=(_t.clientY-rt.cy)/(Tt.height/2),dt.preventDefault()},{passive:!1});const $t=dt=>{for(const _t of Array.from(dt.changedTouches))if(_t.identifier===rt.id){const Tt=E0.getBoundingClientRect();let Nt=(_t.clientX-rt.cx)/(Tt.width/2),m0=(_t.clientY-rt.cy)/(Tt.height/2);const O0=Math.hypot(Nt,m0);O0>1&&(Nt/=O0,m0/=O0),rt.x=Nt,rt.y=m0,I0.style.transform="translate("+Nt*34+"px,"+m0*34+"px)"}else _t.identifier===gt.id&&(st.lookDX+=(_t.clientX-gt.x)*.0048,st.lookDY+=(_t.clientY-gt.y)*.0048,gt.x=_t.clientX,gt.y=_t.clientY);dt.preventDefault()},T0=dt=>{for(const _t of Array.from(dt.changedTouches))_t.identifier===rt.id&&(rt.id=-1,rt.x=rt.y=0,I0.style.transform=""),_t.identifier===gt.id&&(gt.id=-1)};c.addEventListener("touchstart",dt=>{if(j!=="play")return;const _t=dt.changedTouches[0];gt.id<0&&(gt.id=_t.identifier,gt.x=_t.clientX,gt.y=_t.clientY),dt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",$t,{passive:!1}),window.addEventListener("touchend",T0),window.addEventListener("touchcancel",T0),Ze("btn-crouch").addEventListener("click",()=>X=!X),Ze("btn-run").addEventListener("click",()=>{it=!it,Ze("btn-run").classList.toggle("on",it)}),Ze("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const H0=[["exposure",dt=>(dt>=0?"+":"")+dt.toFixed(1)+" EV"],["bodycam",dt=>Math.round(dt*100)+"%"],["motion",dt=>Math.round(dt*100)+"%"],["sharpness",dt=>Math.round(dt*100)+"%"]];for(const[dt,_t]of H0){const Tt=Ze("s-"+dt),Nt=Ze("o-"+dt);Tt.value=String(a.value[dt]),Nt.textContent=_t(Number(Tt.value)),Tt.addEventListener("input",()=>{a.set(dt,Number(Tt.value)),Nt.textContent=_t(Number(Tt.value))})}const u0=Ze("s-quality"),L0=()=>u0.querySelectorAll("button").forEach(dt=>dt.classList.toggle("on",dt.dataset.q===a.value.quality));L0(),u0.querySelectorAll("button").forEach(dt=>dt.addEventListener("click",()=>{const _t=dt.dataset.q;a.set("quality",_t),h.setQuality(Gn[_t]),T(),S(),L0(),p0(Gn[_t].label)}));const Zt=Ze("s-time");Zt.value=a.value.time,Zt.addEventListener("change",()=>{a.set("time",Zt.value),S()});const Ft=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[dt,_t]of Ft){const Tt=Ze(dt);Tt.checked=!!a.value[_t],Tt.addEventListener("change",()=>a.set(_t,Tt.checked))}a.on((dt,_t)=>{for(const[Tt,Nt]of Ft)Nt===_t&&(Ze(Tt).checked=!!dt[Nt]);_t==="sound"&&(L.setEnabled(dt.sound),dt.sound&&L.start())});const ct=Ze("photo-views");for(const dt of[...Tr,...Vr,...ic,...rc,...ac]){const _t=document.createElement("button");_t.innerHTML="<b>"+dt.id+"</b>"+dt.label,_t.title=dt.note+" ("+dt.photo+")",_t.addEventListener("click",()=>{if(ac.includes(dt)!==!!e||ic.includes(dt)!==!!o||rc.includes(dt)!==!!n){const Tt=new URL(location.href);Tt.searchParams.set("cam",dt.id),location.assign(Tt);return}D(dt),oe("play"),qt()}),ct.appendChild(_t)}const ft=Ze("t-compare");ft.addEventListener("change",()=>Ze("compare").hidden=!ft.checked);const zt=()=>{h.render(g,v,{time:performance.now()/1e3,dt:1/60});const dt=c.toDataURL("image/jpeg",.92),_t=document.createElement("a"),Tt=new Date,Nt=m0=>String(m0).padStart(2,"0");_t.download="villacana-"+Tt.getFullYear()+"-"+Nt(Tt.getMonth()+1)+"-"+Nt(Tt.getDate())+"T"+Nt(Tt.getHours())+"-"+Nt(Tt.getMinutes())+"-"+Nt(Tt.getSeconds())+".jpg",_t.href=dt,_t.click(),p0("Still saved")};Ze("btn-save").addEventListener("click",zt),window.addEventListener("resize",T);let At=performance.now(),Dt=0,It=0,Et=0,Yt=0,Qt="",S0=0;const y0={camera:v,pipeline:h,scene:g,store:a,world:G,player:I,frames:0,fps:0,openPanel:Vt,goHero:D,updateSections:_};window.__pilot=y0;const k0=dt=>{const _t=Math.min(.1,(dt-At)/1e3);At=dt;const Tt=dt/1e3;Se.uTime.value=Tt;const Nt=a.value;if(Se.uBounce.value+=((Nt.bounce?1:0)-Se.uBounce.value)*Math.min(1,_t*6),i.intensity=Nt.flashlight?14:0,j==="play"&&!F){const m0=O0=>K.has(O0)?1:0;st.move.set(m0("KeyD")-m0("KeyA")+rt.x,m0("KeyW")+m0("ArrowUp")-m0("KeyS")-m0("ArrowDown")-rt.y),st.lookDX+=(m0("ArrowRight")-m0("ArrowLeft"))*_t*1.8,st.run=K.has("ShiftLeft")||K.has("ShiftRight")||it||Math.hypot(rt.x,rt.y)>.95,st.crouch=X,I.update(_t,st,Nt.motion)}else j==="title"&&(st.lookDX=Math.sin(Tt*.15)*6e-4,st.lookDY=0,st.move.set(0,0),I.update(_t,st,Nt.motion));if(st.lookDX=0,st.lookDY=0,I.apply(v,F?0:Nt.motion,Tt),_(),d.follow(v),L.update(v.position.x,v.position.y,v.position.z,I.yaw,G.coverAt(I.x,I.z),Tt),j==="play"&&t.hud){const m0=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":Kd(I.x,I.z);m0!==Qt&&(Qt=m0,S0=Tt,Ze("place").textContent=m0),Ze("place").style.opacity=Tt-S0<3.5?"1":"0"}G.motes.group.visible=Nt.shafts,G.motes.bind(l,h.height/(2*Math.tan(v.fov*Math.PI/360))),h.render(g,v,{time:Tt,dt:_t}),Dt++,Yt++,Et+=_t,Et>1&&(It=Yt/Et,Yt=0,Et=0),y0.frames=Dt,y0.fps=Math.round(It),requestAnimationFrame(k0)};I.onStep=dt=>L.step(G.surfaceAt(I.x,I.z),dt,st.crouch),requestAnimationFrame(k0)}Zd().catch(t=>$r(String(t&&t.message?t.message:t)));export{ze as M,wl as a,Dd as b,Bd as c,Vd as d,I2 as e,zd as f,bd as g,io as h,ws as i,n4 as l,Xt as m,Rc as p,c0 as r,X0 as t,Ke as x};
