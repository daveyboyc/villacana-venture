const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CLSPO2NB.js","./asset-VTiMiE1s.js","./RoundedBoxGeometry-DSVGaM5P.js","./middle_pool-CA2jzrZQ.js","./silvia-paving-HCVC-2O8.js","./materials-DfJFyJOl.js","./facade-kit-BKZFlQnY.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-ASDT3VNO.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-BJrJRr8m.js","./index-DSPDIB-R.js","./smooth-path-CkUTUtoK.js","./paseo-details-lrj6wYKi.js","./catalog-Cnv-x4-J.js"])))=>i.map(i=>d[i]);
var Tl=Object.defineProperty;var ql=(t,o,e)=>o in t?Tl(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var L0=(t,o,e)=>ql(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as h2,a as Ve,c as ls,w as w1,d as f2,s as _l,e as bn,g as Fa,l as Gl,f as Rn,h as Oo,t as Gc,m as _a,i as Os,j as Mr,n as Eo,k as vo,o as r1,q as oo,G as Dl,r as Ss,u as Mo,v as Hr,x as Hc,y as x1,z as zr,A as fn,B as d2,C as Sr,D as P1,E as an,F as gi,H as Wl,_ as Yc}from"./middle_pool-CA2jzrZQ.js";import{V as cs,C as S0,b as lt,D as Ll,R as Yr,H as Dc,B as Fo,F as Ye,O as jl,S as Xr,M as Te,c as Kr,W as p2,L as A1,d as ro,e as wo,U as kr,A as Rl,f as Fl,g as Cl,N as Nl,h as Bl,P as Vl,i as $l,j as Ul,I as Ts,k as Ol,l as Hl,m as Yl,n as Xl,o as W1,p as u2,q as m2,r as Kl,s as v2,t as ts,G as hs,u as L1,v as re,w as wi,a as Zl,x as Mn,y as Zr,Q as tn,z as Wc,E as $s,J as Jl,K as Ql,T as Ro,X as Ks,Y as Jr,Z as Pr,_ as Ga,$ as Xo,a0 as Ms,a1 as g2,a2 as t3,a3 as e3,a4 as o3,a5 as xi,a6 as Fn,a7 as gn,a8 as s3,a9 as Qr,aa as w2,ab as n3,ac as a3,ad as c3,ae as r3,af as i3,ag as l3}from"./asset-VTiMiE1s.js";import{c as _o,d as dn,a as us,b as Lc,e as ra,p as h3,f as Xc,g as mn,l as bi,h as f3,i as fc}from"./junction_lawns-BLEYaCGo.js";function rs(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function lo(t,o,e){let n=!1;for(let s=0,c=e.length-1;s<e.length;c=s++){const a=e[s][0],h=e[s][1],u=e[c][0],g=e[c][1];h>o!=g>o&&t<(u-a)*(o-h)/(g-h)+a&&(n=!n)}return n}function ti(t,o,e,n,s,c){const a=s-e,h=c-n,u=a*a+h*h;let g=u>0?((t-e)*a+(o-n)*h)/u:0;return g=Math.max(0,Math.min(1,g)),Math.hypot(t-(e+g*a),o-(n+g*h))}function bs(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,ti(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function ei(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const c of t)o=Math.min(o,c[0]),e=Math.min(e,c[1]),n=Math.max(n,c[0]),s=Math.max(s,c[1]);return[o,e,n,s]}function fa(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function Ge(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function U0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function dt(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Ao=(t,o,e)=>Math.max(o,Math.min(e,t)),xt=(t,o,e)=>t+(o-t)*e,cn=(t,o,e)=>{const n=Ao((e-t)/(o-t),0,1);return n*n*(3-2*n)},ws={axis:h2.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},He={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ve.end,stoneFrom:Ve.across[0]}},yi={along:8*He.ramp.pitch-He.gate,across:2*He.ramp.pitch-(He.ramp.crossPhase+1.5*He.ramp.pitch)},h0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Mi,apron:Kc,lane:Zc}=ws,x2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Mi.along.map(h0)}));
  vec2 d = p - vec2(${Mi.origin.map(h0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${h0(ws.crossing)};
  pitch = apron ? ${h0(Kc.pitch)} : ${h0(Zc.pitch)};
  edge = (apron ? ${h0(Kc.edge)} : ${h0(Zc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${h0(ws.slot)} : ${h0(ws.crossing)}),
              w.y + (apron ? ${h0(Kc.crossPhase)} : ${h0(Zc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${h0(ws.slot)}) < ${h0(ws.slotHalfBand)}
      || abs(w.x-${h0(ws.crossing)}) < ${h0(ws.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:zi,ramp:d3,porch:Si}=He,p3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${h0(zi.phase)},0.);
  vec2 landing = (p + vec2(${h0(yi.along)},${h0(yi.across)}))
                  * (${h0(zi.pitch)}/${h0(d3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${h0(Si.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${h0(Si.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,b2=`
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
`,ea=Ge(ws.axis.origin,ws.axis.along),Es=(t,o)=>U0(ea,t,o),Ue=(t,o)=>dt(ea,t,o),y2=30,u3=Ge(_o.foot,[_o.toward[0]-_o.foot[0],_o.toward[1]-_o.foot[1]]),oi=t=>dt(u3,y2,-t),jc=Es(...oi(0))[0],Ca=[[2,.85],[6.4,.95],[ws.slot,.57],[ws.crossing,.57],[jc,.6]];function Da(t){for(let o=1;o<Ca.length;o++){const[e,n]=Ca[o-1],[s,c]=Ca[o];if(t<=s)return n+(c-n)*Math.max(0,(t-e)/(s-e))}return .6}function m3(t,o){const[e,n]=Es(t,o);return e>=2&&e<jc&&Math.abs(n)<1.15?Da(e):void 0}function v3(t,o){const[e,n]=Es(t,o);return e>=2.2&&e<jc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Ar(t,o){const[e,n]=Es(t,o);return e<25.6&&Math.abs(n)<2.3}function g3(t,o){const[e,n]=Es(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function w3(t,o){const[e,n]=Es(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function jo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const _n={x:-170.47,z:63.99,turn:-45,soil:.6},M2=-.54,ks=t=>t+M2,Ko={x0:-125,x1:36,z0:-86,z1:103},x3={x0:-124,x1:-14,z0:-84,z1:52},b3={x0:-56,x1:36,z0:4,z1:104},[uc,b1]=ls.wall.points,z2=Math.hypot(b1[0]-uc[0],b1[1]-uc[1]),ys=Ge(b1,[b1[0]-uc[0],b1[1]-uc[1]]);function go(t,o){return dt(ys,t,-o)}function E1(t,o){const[e,n]=U0(ys,t,o);return[e,-n]}const Jc=w1.frame.origin,ki=w1.frame.toward,Cn=Ge(Jc,[ki[0]-Jc[0],ki[1]-Jc[1]]);function wn(t,o){return dt(Cn,t,o)}function y3(t,o){return U0(Cn,t,o)}const Rc=t=>{const o=f2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Na=f2.mainParkingRing,mc=Rc("picasso"),I1=Rc("picasso-beach-lane"),Wn=Rc("picasso-access"),vc=Rc("bolivia"),y1=I1[0],gc=I1[I1.length-1],Wa=Math.hypot(gc[0]-y1[0],gc[1]-y1[1]),La=Ge(y1,[gc[0]-y1[0],gc[1]-y1[1]]);function Zs(t,o){return dt(La,t,-o)}function S2(t,o){const[e,n]=U0(La,t,o);return[e,-n]}const Ba=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Js=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],wc=ls.island.centre,k2=ls.island.radius,Pi=Math.atan2(-Cn.cz,-Cn.cx),Ai=Math.atan2(-ys.az,-ys.ax),[Qc,Ei]=ls.centreRow.points,Er=Ge(Qc,[Ei[0]-Qc[0],Ei[1]-Qc[1]]),M3=Math.atan2(Er.az,Er.ax),[tr,Ii]=ls.southRow.points,z3=Ge(tr,[Ii[0]-tr[0],Ii[1]-tr[1]]),P2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Pi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Pi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=dt(Er,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:M3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ai,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ai,length:3.9,width:1.72,height:1.46,seed:.78}],T1=dn.centreRowPalms.items.map(t=>t.at),S3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],k3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],P3=us.parterre.corners,Ir=bn.mouth.bollard;function St(t,o){let e=_l(t,o)+M2;const[n,s]=Es(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const c=Ao((128-n)/5,0,1);e=e+(-.27-e)*c*Ao((4-Math.abs(s))/1.5,0,1)}return e}function A3(t,o){const[e,n]=Es(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ko.x0&&t<=Ko.x1&&o>=Ko.z0&&o<=Ko.z1&&(lo(t,o,Na)||lo(t,o,Ba)||lo(t,o,Js)||bs(t,o,Wn)<=5.5||bs(t,o,mc)<=7.5||bs(t,o,I1)<=6.5||bs(t,o,vc)<=6))}function E3(t,o){if(!A3(t,o))return;let e=St(t,o);const[n,s]=E1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(e+=.12*Ao((27-n)/2.2,0,1))}const[c,a]=S2(t,o);if(c>=0&&c<=Wa&&a>=-2.95&&a<=-1.65&&(e+=.12),lo(t,o,Js)){const[,h]=U0(z3,t,o);if(h>=1.95&&h<=3.25)e+=.28*Ao((h-1.95)/1.3,0,1);else if(h>3.25){const u=Ao((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function I3(t,o,e=.28){for(const n of P2){const s=t-n.x,c=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=s*a+c*h,g=-s*h+c*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(g)<n.width*.5+e)return!0}return!1}function T3(t,o){if(t<Ko.x0||t>Ko.x1||o<Ko.z0||o>Ko.z1)return!1;let e=!1;const[n,s]=Es(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&bs(t,o,Wn)<=.85&&(e=!0),!e&&(lo(t,o,Na)||lo(t,o,Ba))&&(e=!0),!e&&lo(t,o,Js)&&(e=!0),!e&&(bs(t,o,vc)<=2.3||bs(t,o,mc)<=2.75)&&(e=!0);const[c,a]=S2(t,o);if(!e&&c>=-1.5&&c<=Wa+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=E1(t,o);if(h>=-z2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[g,m]=y3(t,o);if(!(g>=74.7&&g<=78.3)&&g>=.5&&g<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-wc[0],o-wc[1])<k2+.35)return!1;for(const[l,i]of T1)if(Math.hypot(t-l,o-i)<.85)return!1;if(lo(t,o,S3)||lo(t,o,k3)||lo(t,o,P3)||I3(t,o))return!1;for(const[l,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,r=o-i,p=f*ys.ax+r*ys.az,w=-f*ys.az+r*ys.ax;if(Math.abs(p)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Ir[0],o-Ir[1])<.48)}const M1=93.6,i1=M1-Lc.end,Ce=-.27,l1=-Lc.across[0],Qn=Lc.risers.map(t=>M1-t),ja=71.7,Va=123;function Ia(t,o){return o<l1?Ce*Qn.filter(e=>t>e).length/Qn.length:Ce*Ao((t-i1)/Lc.end,0,1)}function q3(t,o){const[e,n]=Es(t,o);return e>=ja&&e<=Va&&Math.abs(n)<=.95?Ia(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Ce:E3(t,o)}function _3(t,o){const[e,n]=Es(t,o);return e>=64&&e<=Va+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||T3(t,o)}function er(t,o){const[e,n]=Ue(t,o);return{x:e,z:n}}const G3=[[26,-.45,1.5],[29.7,-.45,1.5]],En=Ge(Fa.center,Fa.forward),xn=(t,o)=>dt(En,t,o),A2=(t,o)=>U0(En,t,o),{beds:D3,openings:W3,doorway:or,paving:Tr}=Gl,qr=[...Tr.sections,...G3],$a=qr.slice(1).flatMap(([t,o,e],n)=>{const[s,c,a]=qr[n];return s<t?[{a:s,b:t,l:c,r:o,t:a,s:e}]:[]});function Ti(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=A2(t,o),s=.23;if(e<-7.6||e>qr.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Fa.opening/2-s;const c=$a.find(h=>e<=h.b),a=(e-c.a)/(c.b-c.a);return n>c.l+(c.r-c.l)*a+s&&n<c.t+(c.s-c.t)*a-s}const E2=W3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],c=Ge(o,[n,s]);return{...t,frame:c,mid:Math.hypot(n,s)*t.at}}),Io=Ge([...He.origin],[...He.along]),yo=He.end,h1=[0,10,18,20.78,22.212226,23.61,29.5,yo],zs=t=>-.88552083*Math.max(0,(t-29.5)/(yo-29.5)),en=(t,o=0)=>dt(Io,t,o+zs(t)),sr=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(He.gate-He.ramp.end)/13.2];function eo(t){const o=Math.max(1,h1.findIndex(e=>e>=t));return sr[o-1]+(sr[o]-sr[o-1])*(t-h1[o-1])/(h1[o]-h1[o-1])}function Fc(t,o){const[e,n]=U0(Io,t,o);return[e,n-zs(e)]}function L3(t,o){const[e,n]=Fc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=yo&&Math.abs(n)<=1)return eo(e)}function j3(t,o){const[e,n]=Fc(t,o);if(!(e<-.5||e>yo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>yo-.45?.61:.77)}const R3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,c])=>dt(Io,s,c)));function F3(t,o){const[e,n]=U0(Io,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const C3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[c,a]=en(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:c,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),N3=[{s:11.45,c:-2.34,y:2.29,nx:-Io.ax,nz:-Io.az},{s:26.68,c:1.04,y:2.03,nx:-Io.cx,nz:-Io.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[c,a]=dt(Io,t,o);return{x:c,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),f1={x0:-186,x1:-117,z0:10,z1:126},B3={x0:-250,x1:-100,z0:-20,z1:140},V3=36.4552,$3=-5.05,[U3,O3]=xn(-1.45,0),[H3,Y3]=xn(12,.14),_r=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...C3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...er(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...er(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...er(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:U3,z:O3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:H3,z:Y3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function X3(t){if(!t)return null;const o=t.toUpperCase();return _r.find(e=>e.id===o)??null}const qn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},H1={grain:.019,halo:.032,fringe:0,distort:.103},qi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function K3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const c=t.get(s);return c?Number(c):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in qn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const s1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Y1(){const t=new Ll(new Uint16Array(4),1,1,1);return t.format=Yr,t.type=Dc,t.needsUpdate=!0,t}const Ae={uTime:{value:0},uSunDir:{value:new lt(0,1,0)},uSunColor:{value:new S0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new S0(.8,.6,.4)},uSkyZenith:{value:new S0(.1,.2,.4)},uSkyMid:{value:new S0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new S0(1,.5,.2)},uSkyGround:{value:new S0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Y1()},uProbeB:{value:Y1()},uProbeC:{value:Y1()},uProbeD:{value:Y1()},uProbeOrigin:{value:new lt(0,0,0)},uProbeSize:{value:new lt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new cs(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new cs(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new cs(0,0,-100,1))},uGroundBounce:{value:new S0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new cs(0,0,0,0))},uSkyWarm:{value:0}},si=new Fo;si.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));si.setAttribute("uv",new Ye([0,0,2,0,0,2],2));const Z3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",j1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,J3=new jl(-1,1,1,-1,0,1),I2=new Xr,ni=new Te(si,void 0);ni.frustumCulled=!1;I2.add(ni);function Ys(t,o,e={}){return new Kr({vertexShader:Z3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Xs(t,o,e){ni.material=o,t.setRenderTarget(e),t.render(I2,J3)}function sn(t,o,e={}){return new p2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Dc,format:Yr,minFilter:A1,magFilter:A1,depthBuffer:!1,generateMipmaps:!1,...e})}const Q3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${j1}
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
}`,t5=`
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
}`;class e5{constructor(o,e){L0(this,"rt");L0(this,"tmp");L0(this,"gtao");L0(this,"blur");L0(this,"frame",0);this.rt=sn(o,e,{type:kr}),this.tmp=sn(o,e,{type:kr}),this.gtao=Ys(Q3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new wo},uProj:{value:new wo},uRes:{value:new ro(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ys(t5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new ro(1/o,1/e)},uProjInv:{value:new wo}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const c=this.gtao.uniforms;c.tDepth.value=n,c.tG.value=s,c.uProjInv.value.copy(e.projectionMatrixInverse),c.uProj.value.copy(e.projectionMatrix),c.uFrame.value=this.frame++%16,Xs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Xs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const o5=`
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
}`,s5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class n5{constructor(o,e){L0(this,"down",[]);L0(this,"up",[]);L0(this,"downMat");L0(this,"upMat");L0(this,"levels",5);this.downMat=Ys(o5,{tSrc:{value:null},uTexel:{value:new ro},uClamp:{value:40}}),this.upMat=Ys(s5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new ro},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(sn(o/s,e/s)),this.up.push(sn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let c=e,a=n,h=s;for(let d=0;d<this.levels;d++)this.downMat.uniforms.tSrc.value=c,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Xs(o,this.downMat,this.down[d]),c=this.down[d].texture,a=this.down[d].width,h=this.down[d].height;let u=this.down[this.levels-1].texture,g=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let d=this.levels-1;d>=0;d--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[d].texture,this.upMat.uniforms.uTexel.value.set(1/g,1/m),this.upMat.uniforms.uMix.value=d===this.levels-1?0:.85,Xs(o,this.upMat,this.up[d]),u=this.up[d].texture,g=this.up[d].width,m=this.up[d].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const a5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${j1}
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
}`,c5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${j1}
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
}`,r5=`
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
}`;class i5{constructor(o,e){L0(this,"merged");L0(this,"ldr");L0(this,"fxaa");L0(this,"merge");L0(this,"comp");this.merged=sn(o,e,{generateMipmaps:!0,minFilter:Fl}),this.ldr=sn(o,e,{type:kr}),this.fxaa=Ys(r5,{tSrc:{value:null},uRes:{value:new ro(o,e)}}),this.merge=Ys(a5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new wo},uShaftRes:{value:new ro(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new cs(0,0,0,0)},uGRes:{value:new ro(o,e)}}),this.comp=Ys(c5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new ro(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:H1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:H1.halo},uFringe:{value:H1.fringe},uDistort:{value:H1.distort},uAutoExp:{value:1},uSunUV:{value:new lt},uSunCol:{value:new S0},uFlare:{value:1},uGlare:{value:new lt},uWarm:Ae.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,c,a,h,u,g,m=!1){const d=this.merge.uniforms;d.tDepth.value=h??null,d.uLocalDaylight.value=!!(m&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof Rl)&&!o.xr.isPresenting),u&&d.uLocalDaylight.value&&d.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(d.uNear.value=u.near,d.uFar.value=u.far),g&&d.uShaftRes.value.copy(g),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=c,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=c?1:0,d.uSSR.value=a?1:0,Xs(o,this.merge,this.merged)}finish(o,e,n,s,c){const a=this.comp.uniforms;a.uSunUV.value.copy(c.sunUV),a.uSunCol.value.copy(c.sunCol),a.uFlare.value=c.flare,c.glare?a.uGlare.value.copy(c.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=c.gbuf,a.uCourt.value=c.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=c.ev,a.uBodycam.value=c.bodycam,a.uSharp.value=c.sharp,a.uGrain.value=c.grain,a.uTime.value=c.time,a.uTone.value=c.tone,a.uAutoExp.value=c.auto?1:0,Xs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Xs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const l5=`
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
}`;class h5{constructor(){L0(this,"a",sn(1,1));L0(this,"b",sn(1,1));L0(this,"mat");L0(this,"first",1);this.mat=Ys(l5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new ro(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,c,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(c,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Xs(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const mo={segments:24,rectangles:8,mats:4,air:4};function Ua(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function wa(t){return{value:Array.from({length:t},()=>new cs(0,0,0,0))}}function X1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function f5(t){const o=X1(t,"section"),e=new Map;let n=0,s=0,c=0;for(const w of o.values()){e.set(w.id,X1(w.lanes,w.id+" lane")),X1(w.rectangles,w.id+" rectangle"),X1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}s+=w.rectangles.length,c+=w.mats.length}Ua("lane segments",n,mo.segments),Ua("rectangles",s,mo.rectangles),Ua("mats",c,mo.mats);const a=wa(mo.segments),h=wa(mo.segments),u=wa(mo.rectangles),g=wa(mo.rectangles),m=wa(mo.rectangles),d=wa(mo.mats),l={value:new cs(0,0,0,0)};let i=0,f=0,r=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,T]=z.pts[S],I=Math.hypot(A-M,T-k);if(!(I>0&&Number.isFinite(I)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[i].set(M,k,A,T),h.value[i++].set(z.hw,z.front,y,z.kind),y+=I}}for(const x of w.rectangles)u.value[f].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),g.value[f].set(x.a0,x.a1,x.c0,x.c1),m.value[f++].set(x.kind,x.y,0,0);for(const x of w.mats)d.value[r].set(x.x,x.z,x.along,x.angle),l.value.setComponent(r++,x.across)}function p(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new cs(...z[x],...z[x+1])}}return{segment:p,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:g,uRectC:m,uMatA:d,uMatAcross:l}}}const d5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${mo.air}]; uniform vec4 uAirB[${mo.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${j1}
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
  for (int i = 0; i < ${mo.air}; i++) {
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
  for (int i = 0; i < ${mo.air}; i++) {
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
}`;class p5{constructor(o,e,n,s){L0(this,"rt");L0(this,"mat");L0(this,"frame",0);L0(this,"invVP",new wo);Ua("shaft air boxes",s.length,mo.air),this.rt=sn(o,e);const c=Array.from({length:mo.air},()=>new cs),a=Array.from({length:mo.air},()=>new cs);s.forEach((h,u)=>{c[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Ys(d5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new wo},uCam:{value:new lt},uSunDir:{value:new lt},uSunColor:{value:new S0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:c},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c,a){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(c),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Xs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const u5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${j1}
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
}`;class m5{constructor(o,e,n){L0(this,"rt");L0(this,"mat");L0(this,"frame",0);this.rt=sn(o,e),this.mat=Ys(u5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new wo},uProjInv:{value:new wo},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=c,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Xs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const v5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class g5{constructor(o,e){L0(this,"renderer");L0(this,"sceneRT");L0(this,"width",2);L0(this,"height",2);L0(this,"preset",qn.balanced);L0(this,"caps");L0(this,"ao",null);L0(this,"shafts",null);L0(this,"ssr",null);L0(this,"bloom");L0(this,"exposure",new h5);L0(this,"comp");L0(this,"debugMat",Ys(v5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));L0(this,"airs",[]);L0(this,"sun",null);L0(this,"sunColor",new S0(1,1,1));L0(this,"shaftGain",1);L0(this,"flare",1);L0(this,"glareWorld",null);L0(this,"glareAmt",0);L0(this,"glareV",new lt);L0(this,"hazeDensity",.03);L0(this,"hazeScale",1.1);L0(this,"preRender",[]);L0(this,"debug",null);L0(this,"fixedExposure",null);L0(this,"viewEV",0);L0(this,"sunUV",new lt);L0(this,"sunTmp",new lt);L0(this,"camera",null);L0(this,"shaftResV",new ro(1,1));this.settings=e;const n=new Cl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Nl,n.outputColorSpace=Bl,n.shadowMap.enabled=!0,n.shadowMap.type=Vl,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),c=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:c,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:c?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ae.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let c=o*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(c*a)))*s;c=Math.max(2,Math.round(c*u)),a=Math.max(2,Math.round(a*u)),!(c===this.width&&a===this.height&&this.sceneRT)&&(this.width=c,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(c,a,!1),this.build())}build(){var g,m,d,l;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(g=this.sceneRT)==null||g.dispose();const c=new $l(o,e);c.type=Ul,this.sceneRT=new p2(o,e,{type:Dc,format:Yr,count:2,samples:s,minFilter:A1,magFilter:A1,depthBuffer:!0,depthTexture:c,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new e5(i,f)}(d=this.shafts)==null||d.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new p5(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new m5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new n5(o,e),this.comp?this.comp.resize(o,e):this.comp=new i5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,c=this.settings();for(const l of this.preRender)l(s,o,e);this.camera=e,Ae.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let g=null;this.ao&&c.ao&&(this.ao.render(s,e,a,u),g=this.ao.rt.texture);let m=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let d=null;this.ssr&&c.reflections&&(this.ssr.render(s,e,h,a,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,g,m,d,a,e,this.shaftRes(),this.courtEnabled(c)),this.finishFrom(this.comp.merged.texture,n,c),s.setRenderTarget(null)}finishFrom(o,e,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const c=this.debugMat.uniforms;let a=o;c.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,c.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,c.uMode.value=2,c.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],c.uMode.value=2,c.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,c.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,c.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,c.uMode.value=2,c.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],c.uMode.value=2,c.uScale.value=.3),c.tSrc.value=a,Xs(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const c=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=c.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new lt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(c)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const c=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new lt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(c.x)<.95&&Math.abs(c.y)<.95&&this.glareV.set(c.x*.5+.5,c.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const d of this.preRender)d(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const c=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,e,c,h),u=this.ao.rt.texture);let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,c,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let m=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,c,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,g,m,c,e,this.shaftRes(),this.courtEnabled(s)),this.comp.merged.texture}}const Qs=Math.PI/180;function w5(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,c=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*Qs,h=(c+1.915*Math.sin(a)+.02*Math.sin(2*a))*Qs,u=(23.439-4e-7*s)*Qs,g=Math.asin(Math.sin(u)*Math.sin(h)),m=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+e)*Qs-m,i=o*Qs,f=Math.sin(i)*Math.sin(g)+Math.cos(i)*Math.cos(g)*Math.cos(l),r=Math.asin(f),p=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(i)-Math.tan(g)*Math.cos(i))+Math.PI;return{elevation:r/Qs,azimuth:(p/Qs%360+360)%360}}function x5(t){const o=t.elevation*Qs,e=t.azimuth*Qs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function b5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Qs)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),c=Math.max(...s);return[s[0]/c,s[1]/c,s[2]/c]}const y5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ra={el:NaN,az:NaN},Gn={el:NaN,az:NaN};function _i(t){const o=y5[t],e=w5(new Date(o.when),V3,$3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Gn.el)&&Number.isFinite(Gn.az)&&(e.elevation=Gn.el,e.azimuth=Gn.az),Number.isFinite(Ra.el)&&(e.elevation=Ra.el),Number.isFinite(Ra.az)&&(e.azimuth=Ra.az);const n=x5(e),s=new lt(n[0],n[1],n[2]).normalize(),c=b5(t==="golden"?Math.min(e.elevation,Ae.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new S0(c[0],c[1],c[2]);return Ae.uSunDir.value.copy(s),Ae.uSunColor.value.copy(a),Ae.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Ae.uSkyHorizon.value.setRGB(...o.horizon),Ae.uSkyMid.value.setRGB(...o.mid),Ae.uSkyZenith.value.setRGB(...o.zenith),Ae.uSkyGlow.value.setRGB(...o.glow),Ae.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const M5=`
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
}`,z5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Gi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${M5}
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
}`;function Di(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Gi:Gi.replace("layout(location = 1) out highp vec4 gNormal;","");return new Kr({vertexShader:z5,fragmentShader:n,defines:e,uniforms:{uSunDir:Ae.uSunDir,uSunColor:Ae.uSunColor,uSkyHorizon:Ae.uSkyHorizon,uSkyMid:Ae.uSkyMid,uSkyGain:t?Ae.uSkyGain:{value:1},uExpTex:Ae.uExpTex,uSkyZenith:Ae.uSkyZenith,uSkyGlow:Ae.uSkyGlow,uSkyGround:Ae.uSkyGround,uSkyWarm:Ae.uSkyWarm,uDisc:{value:60}},side:Xl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class S5{constructor(o){L0(this,"dome");L0(this,"cubeRT");L0(this,"cubeCam");L0(this,"capScene",new Xr);L0(this,"pmrem");L0(this,"envRT",null);this.renderer=o;const e=new Ts(1,3);this.dome=new Te(e,Di(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Te(e,Di(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ol(128,{type:Dc,generateMipmaps:!1}),this.cubeCam=new Hl(.1,10,this.cubeRT),this.pmrem=new Yl(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Pe{constructor(){L0(this,"pos",[]);L0(this,"nor",[]);L0(this,"uv",[]);L0(this,"idx",[]);L0(this,"seeds",[]);L0(this,"seed",0);L0(this,"extra",{});L0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,c){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],g=c&&c[h]?c[h]:new Array(u).fill(0);for(let m=0;m<u;m++)this.extra[h].push(g[m])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,c=0,a=0,h){const u=da(o,e,s),g=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=this.vertex(o,u,c,a,h),l=this.vertex(e,u,c+g,a,h),i=this.vertex(n,u,c+g,a+m,h),f=this.vertex(s,u,c,a+m,h);this.tri(d,l,i),this.tri(d,i,f)}quadUV(o,e,n,s,c,a,h,u){const g=da(o,e,s),m=this.vertex(o,g,c[0],c[1]),d=this.vertex(e,g,a[0],a[1]),l=this.vertex(n,g,h[0],h[1]),i=this.vertex(s,g,u[0],u[1]);this.tri(m,d,l),this.tri(m,l,i)}box(o,e,n,s,c,a){this.quad([o,e,a],[s,e,a],[s,c,a],[o,c,a],o,e),this.quad([s,e,n],[o,e,n],[o,c,n],[s,c,n],-s,e),this.quad([s,e,a],[s,e,n],[s,c,n],[s,c,a],a,e),this.quad([o,e,n],[o,e,a],[o,c,a],[o,c,n],-n,e),this.quad([o,c,a],[s,c,a],[s,c,n],[o,c,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,c,a,h,u){const g=-s,m=n,d=c/2,l=a/2,i=(x,z)=>[o+n*x+g*z,e+s*x+m*z],f=i(-d,-l),r=i(d,-l),p=i(d,l),w=i(-d,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(r,f),b(p,r),b(w,p),b(f,w),this.quad([f[0],u,f[1]],[w[0],u,w[1]],[p[0],u,p[1]],[r[0],u,r[1]],0,0)}horizontal(o,e,n=!0,s,c=[]){const a=[...o];for(const l of c)a.push(...l);const h=o.map(l=>new ro(l[0],l[1])),u=c.map(l=>l.map(i=>new ro(i[0],i[1]))),g=W1.triangulateShape(h,u),m=n?[0,1,0]:[0,-1,0],d=this.vertexCount;for(const l of a){const i=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,i[0],i[1])}for(const l of g){const i=a[l[0]],f=a[l[1]],r=a[l[2]];(f[0]-i[0])*(r[1]-i[1])-(f[1]-i[1])*(r[0]-i[0])<0===n?this.tri(d+l[0],d+l[1],d+l[2]):this.tri(d+l[0],d+l[2],d+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Fo;o.setAttribute("position",new Ye(this.pos,3)),o.setAttribute("normal",new Ye(this.nor,3)),o.setAttribute("uv",new Ye(this.uv,2)),o.setAttribute("aSeed",new Ye(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ye(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new u2(this.idx,1):new m2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function da(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],c=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let g=s*u-c*h,m=c*a-n*u,d=n*h-s*a;const l=Math.hypot(g,m,d)||1;return g/=l,m/=l,d/=l,[g,m,d]}const k5=`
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
`,P5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function T2(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=Oo.awnings.find(l=>l.id===o),n=Gc.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,c]=t?[...e.wall].reverse():e.wall,a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),g=n+e.height+e.drop,m=t?e.depth:Math.min(1.85,e.depth),d=g-e.drop*m/e.depth;return{start:`vec2(${s.map(h0).join(",")})`,along:`vec2(${h0(a/u)},${h0(h/u)})`,width:h0(u),top:h0(g),reach:h0(m),lip:h0(d)}}const xa=T2(!0),ba=T2(!1),A5=`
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
  vec2 start = west ? ${xa.start} : ${ba.start};
  vec2 along = west ? ${xa.along} : ${ba.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${xa.width} : ${ba.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${xa.top} : ${ba.top};
  float lip = west ? ${xa.lip} : ${ba.lip};
  float reach = west ? ${xa.reach} : ${ba.reach};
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
`,E5=`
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
    vec2 footPos = vec2(${_o.foot.join(",")});
    vec2 climb = normalize(vec2(${_o.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${_o.foot.join(",")});
      vec2 up = normalize(vec2(${_o.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${_o.foot.join(",")});
      vec2 up = normalize(vec2(${_o.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${_o.foot.join(",")});
      vec2 up = normalize(vec2(${_o.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Rn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Rn.axis.along.join(",")}));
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
`;function fe(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Kl({...o,clearcoat:1}):new v2(o);return e.shadowSide=ts,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Ae.uTime,n.uniforms.uWind=Ae.uWind,n.uniforms.uSunDir=Ae.uSunDir,n.uniforms.uSunColor=Ae.uSunColor,n.uniforms.uBounce=Ae.uBounce,n.uniforms.uProbeOn=Ae.uProbeOn,n.uniforms.uProbeA=Ae.uProbeA,n.uniforms.uProbeB=Ae.uProbeB,n.uniforms.uProbeC=Ae.uProbeC,n.uniforms.uProbeD=Ae.uProbeD,n.uniforms.uProbeOrigin=Ae.uProbeOrigin,n.uniforms.uProbeSize=Ae.uProbeSize,n.uniforms.uPcss=Ae.uPcss,n.uniforms.uFlash=Ae.uFlash,n.uniforms.uCoverA=Ae.uCoverA,n.uniforms.uCoverB=Ae.uCoverB,n.uniforms.uGroundBounce=Ae.uGroundBounce,n.uniforms.uSkyWarm=Ae.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${P5}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * (uv.x>1.5 ? .41421356 : .6180339));":t.key==="leaves"||t.key==="bracts"?"vPSeed = fract((aSeed > 0. ? aSeed - 1. : float(gl_InstanceID)) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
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
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",c=s||t.key==="painted"||t.key==="timberDark"?A5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${k5}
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
`:"")+E5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Kt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function un(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function v(t,o,e){return o+(e-o)*t()}function Se(t,o,e){const[n,s]=Ue(t,o);return new lt(n,e,s)}const Ke=t=>[t.x,t.y,t.z];function c0(t,o,e,n,s=n,c=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new lt(1,0,0):new lt(0,1,0)).normalize(),u=a.clone().cross(h),g=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/c)).addScaledVector(u,Math.sin(m*2*Math.PI/c));for(let m=0;m<c;m++){const d=g(m),l=g(m+1);if(c>=6&&n>=.01)for(const[i,f,r]of[[o,n,-1],[e,s,1]]){const p=Ke(a.clone().multiplyScalar(r)),w=t.vertex(Ke(i),p,0,0),b=x=>t.vertex(Ke(i.clone().addScaledVector(x,f)),p,x.dot(h)*f,x.dot(u)*f);t.tri(w,b(r>0?d:l),b(r>0?l:d))}t.quad(Ke(o.clone().addScaledVector(d,n)),Ke(o.clone().addScaledVector(l,n)),Ke(e.clone().addScaledVector(l,s)),Ke(e.clone().addScaledVector(d,s)))}}const Sn=(t,o,e)=>new lt(o*Math.cos(t),e,o*Math.sin(t));function Cc(t,o,e,n){function s(u,g,m){e(u,g,.005,.0015,3);const d=t()*.5;for(let l=0;l<11;l++){const i=l*2.4+g.x*.9,f=l%2===0||o>=.75,r=.06+t()*.085,p=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=d+.18*t();f&&n(u.clone().lerp(g,l/10),i,r,p,w,b,x)}if(m&&t()<.34)for(let l=0;l<6;l++)n(g,l*1.047,.044,.03,.055+t()*.029,.025,m)}function c(u,g,m,d,l=0){for(let i=0;i<8;i++){const f=i*2.4+g,r=u.clone().add(Sn(f,d*.58,m*(.34+t()*.31)));e(u,r,.017,.006,5);for(let p=0;p<5;p++){const w=f+p*.91-1.82,b=r.clone().add(Sn(w,d*(.34+t()*.45),m*(.08+t()*.35)));s(r,b,l)}}}function a(u,g,m,d){e(u,g,.026,.017),e(g,m,.018,.009);for(let l=0;l<8;l++){const i=m.clone().lerp(g,t()**2),f=i.clone().add(Sn(2.4*l,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let r=0;r<4;r++)s(f,f.clone().add(Sn(r*1.57,.12+t()*.15,t()*.43-.22)),d)}}function h(u,g,m){e(u,g,.133,.085,9);for(const d of m)e(g,d,.078,.051,9);for(let d=0;d<13;d++){const l=m[d%m.length],i=l.clone().add(Sn(d*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(Sn(d*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,i,.042,.03),e(i,f,.03,.013);for(let r=0;r<12;r++){const p=f.clone().add(Sn(r*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let w=0;w<6;w++)s(p,p.clone().add(Sn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:c,tree:h}}const Wi=new lt(0,1,0),K1=(t,o,e)=>new lt(o*Math.cos(t),e,o*Math.sin(t));function I5(t,o){const e=new hs;e.name="W1-planting";let n=Kt(3090);const s=new Pe,c=new Pe,a=new Pe;function h(p,w,b,x,z,y,S,M=2){const k=K1(w+Math.PI/2,1,0),A=K1(w,b,z);s.seed=S;const T=k.clone().multiplyScalar(8e-4);let I=[p.clone().sub(T),p,p.clone().add(T)];for(let G=1;G<=M;G++){const P=G/M,_=p.clone().addScaledVector(A,P).addScaledVector(Wi,-y*P*P),E=x*(.035+.965*Math.sin(P*Math.PI)**.64),L=_.clone().addScaledVector(Wi,-.24*E),R=[L.clone().addScaledVector(k,-E),_,L.clone().addScaledVector(k,E)];for(let D=0;D<2;D++)s.quadUV(Ke(I[D]),Ke(R[D]),Ke(R[D+1]),Ke(I[D+1]),[D/2,(G-1)/M],[D/2,P],[(D+1)/2,P],[(D+1)/2,(G-1)/M]);I=R}}const{climber:u,shrub:g,tree:m}=Cc(()=>n(),o,(p,w,b,x,z)=>{if(c0(c,p,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&p.y<.69)for(let y=1;y<=6;y++)h(p.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(p,w,b,x,z,y,S)=>{const M=S>.7?.93:p.y>1.55?1.57:1.17;h(p,w,b*M,x*M,z,y*M,S)});for(let p=11.82;p<25.6;p+=.245+n()*.1)g(Se(p,-1.31,.678),p,.59+.19*n(),.22);n=Kt(4094428816);for(const[p,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Se(p,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(Se(p+z*.38,-1.68,.69+w),.62),S=Se(p+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Kt(3092);for(let p=-3;p<=3;p++)u(Se(28.25,-1.76,.68),Se(28.25+p*.18,-1.8,1.46),Se(28.25+p*.41,-1.69,1.87+.17*n()),.91);n=Kt(3685289768);for(const p of[19.13,23.93,24.33]){const w=Se(p,-1.4,1.43+n()*.35);c0(c,Se(p+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Kt(687629809);const d=Se(7.5,-2.03,2.36);c0(a,Se(7.26,-1.85,1.37),d,.165,.121,9);for(let p=0;p<17;p++){const w=p*2.4,b=d.clone().add(K1(w,.48,.71-p*.056));c0(c,d,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-p*.044,.25+n()*.31,.33+n()*.29,4)}n=Kt(2770714907);for(let p=6.57;p<8.82;p+=.31)g(Se(p,-1.3,1.38),p,.19,.24,.81);n=Kt(724199201);const l=Se(11.84,-1.65,1.31);c0(a,Se(11.82,-1.54,.684),l,.14,.109,9);for(let p=0;p<19;p++){const w=p*2.4,b=.63+.15*n(),x=.95-.032*p;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(K1(w,b*S,x*S-.38*S*S));if(c0(c,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Kt(1164211280);for(const p of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(Se(p,-1.53,.68),p,(p<14?1.51:.91)+.39*n(),.35,p<13?.81:.91);n=Kt(3090);for(const p of[12.03,12.57,13.07,13.62,14.07])g(Se(p,-1.43,.68),p,1.39+n()*.38,.29);n=Kt(1925033327);const i=Se(13.43,2.26,2.57);m(Se(13.75,2.33,0),i,[Se(13.04,2.37,3.15),Se(13.79,2.13,2.96),Se(13.39,1.76,3.34)]);const f=fe({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=ts;const r=new Te(s.build(),f);r.name="W1-garden",r.castShadow=r.receiveShadow=!0,e.add(r);for(const[p,w,b]of[["W1-bark",c,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new Te(w.build(),b);x.name=p,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof Te&&p.geometry.dispose();f.dispose()},e}const xc=Ge(Ue(0,0),[22.77,45.73]),oa=(t,o=0)=>dt(xc,t,-o);function In(t,o){const[e,n]=U0(xc,t,o);return[e,-n]}const Tn=t=>.85-.04*Ao((t-2)/42,0,1),zn=[1.35,2.8],Xa=zn[0]-.38,bc=t=>{const o=Ao((1.56-t)/.56,0,1);return zn[0]-(zn[0]-Xa)*o*o},q2=(t,o)=>eo(t)-.39*Ao((o-1)/4.3,0,1);function T5(t,o){const[e,n]=In(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,c]=Fc(t,o);if(s>=bc(c)&&s<=zn[1]&&c>=1&&c<=5.3)return q2(s,c);if(s<=0&&Math.abs(c)<=1)return Tn(e)}if(n<=1.85||Es(t,o)[0]<=2&&e<2)return Tn(e)}}function q5(t,o){const[e,n]=In(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=Es(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[s,c]=Fc(t,o);return s<=.05&&Math.abs(c)<.76||s>bc(c)+.2&&s<zn[1]-.2&&c>.65&&c<5.05}const pn=.5,Yn=Os.steps.end+.65;function _5(t,o){const e=[],n=([_,E],L)=>[_,L,E],s=(_,E,L)=>n(dt(t,_,E),L),c=(_,E,L)=>n(dt(o,_,E),L),a=Os.steps.width/2,h=Os.steps.risers[0],u=Os.steps.end,g=_a.planter.ring,m=n(g[5],0),d=n(g[4],0),l=n(g[3],0),i=s(h,-a,0),f=s(u,-a,pn),r=s(Yn,-a,pn),p=s(Yn,a,pn),w=c(Ve.end,Ve.across[1],pn),b=c(Ve.end,1.05,pn),x=[-139.4,pn,99.8],z=[-141.1,0,99.8],y=s(Yn+1.6,-a,0),S=(_,E,L,R)=>e.push([_,E,L],[_,L,R]);S(i,f,x,m),e.push([m,x,d],[d,x,l]),e.push([l,x,b]),S(f,r,z,x),e.push([r,y,z],[z,b,x]);const M=n(en(yo,-1),eo(yo)),k=34.18,A=n(en(k,-1),eo(k)),T=n(en(k,-1.45),0);e.push([z,M,b],[z,T,M],[M,T,A]),S(l,b,w,c(.62,Ve.across[1],0));const I=s(u,a,pn),G=s(Yn,1.6,0);S(f,I,p,r),S(r,p,s(Yn+1.6,a,0),y),S(I,p,G,s(h,a,0)),e.push([p,G,s(Yn+1.6,a,0)]);const P=e.map(([_,E,L])=>{const R=E[0]-_[0],D=E[2]-_[2],j=L[0]-_[0],F=L[2]-_[2],C=R*F-D*j,K=E[1]-_[1],nt=L[1]-_[1],X=(D*nt-K*F)/C,it=(K*j-R*nt)/C,rt=Math.hypot(X,1,it),gt=[X/rt,1/rt,it/rt];return{a:_,b:E,c:L,dx:R,dz:D,ex:j,ez:F,det:C,normal:gt}});return{height(_,E){if(!(_<-146||_>-135||E<87||E>102))for(const{a:L,b:R,c:D,dx:j,dz:F,ex:C,ez:K,det:nt}of P){const X=((_-L[0])*K-(E-L[2])*C)/nt,it=((E-L[2])*j-(_-L[0])*F)/nt;if(X>=-1e-8&&it>=-1e-8&&X+it<=1+1e-8)return(1-X-it)*L[1]+X*R[1]+it*D[1]}},draw(_){for(const{a:E,b:L,c:R,det:D,normal:j}of P){const F=C=>_.vertex(C,j,C[0],C[2]);_.tri(F(E),F(D<0?L:R),F(D<0?R:L))}}}}const Ln=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],G5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],D5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],W5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],L5=G5;function Li(t){const[o,e,n,s]=ei(t);return(c,a,h=0)=>{if(c<o-h||c>n+h||a<e-h||a>s+h)return!1;if(lo(c,a,t))return!0;if(h>0){for(let u=0,g=t.length-1;u<t.length;g=u++)if(ti(c,a,...t[g],...t[u])<h)return!0}return!1}}function G2(t){const o=t.water,e=W1.area(o.map(([s,c])=>new ro(s,c)));if(!Number.isFinite(e)||!e||o.some(([s,c],a)=>{const[h,u]=o[(a+1)%o.length],[g,m]=o[(a+2)%o.length];return h===s&&u===c||g===s&&m===c}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Li(n),apron:Li(t.deck)}}const R1=G2({id:"north",centre:[-176.66,20.09],water:L5,deck:D5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Nc=G2({id:"middle",centre:[-128.57,91.95],water:W5,deck:_2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),j5=R1.wet,R5=Nc.wet;function yc(t,o){return R1.apron(t,o)||Nc.apron(t,o)}function D2(t){function o(n,s){t.beginPath();for(const[c,a]of n)t.lineTo(c,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function F5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=D2(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let c=0;c<8;c++)s(.72+c*.03,"#00000e");t.restore()}let nr;const W2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function L2(){if(nr)return nr;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=D2(o);for(const[a,h,u,g]of[[0,-189,8,R1],[1024,-141,80,Nc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-u*e),o.lineJoin="round",!a){const m=Mr.surfaces.find(d=>d.id==="north-pool-lawn");n(m.outline,"#004000");for(const d of Mr.surfaces)if(d.finish==="crazy-paving"){d.outline&&n(d.outline,"#400000");for(const l of d.lines??[]){o.beginPath();for(const[i,f]of l)o.lineTo(i,f);s(d.width,"#400000")}}}F5(o,g),o.restore()}const c=new L1(t);return c.flipY=!1,c.generateMipmaps=!1,c.minFilter=A1,nr=c,c}const[ar,ji]=Eo.gateway.points,d1=Ge(Eo.lane.from,[Eo.lane.to[0]-Eo.lane.from[0],Eo.lane.to[1]-Eo.lane.from[1]]),z1=Ge(ar,[ji[0]-ar[0],ji[1]-ar[1]]),j2=-U0(z1,d1.ox,d1.oz)[1]/(z1.cx*d1.ax+z1.cz*d1.az),W0=Ge(dt(d1,j2,0),[z1.cx,z1.cz]),ue=Ge(_o.foot,[_o.toward[0]-_o.foot[0],_o.toward[1]-_o.foot[1]]),Fe=.6,Jo=_o.end,as=_o.risers,{foot:cr,toward:Ri}=Os.steps,F1=Ge(cr,[Ri[0]-cr[0],Ri[1]-cr[1]]),So=Ge(Rn.axis.origin,Rn.axis.along),ai={id:"elena-south",name:"Calle Elena (south)",pts:[Rn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},As=Ge(Ve.foot,[Ve.toward[0]-Ve.foot[0],Ve.toward[1]-Ve.foot[1]]),R2=_5(F1,As),ci=15.8,Oa=[-154.45,99.4],Mc=dt(As,ci,0),fo=Ge(Oa,[Mc[0]-Oa[0],Mc[1]-Oa[1]]),xs=Math.hypot(Mc[0]-Oa[0],Mc[1]-Oa[1]),F2={id:"eva-west",name:"Calle Eva",pts:[ai.pts[3],Ve.foot,dt(As,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},C2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Oa],hw:.85,front:2.3,walk:[0,99],kind:2},Gs=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Eo.lane.from,Eo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ai,C2,F2],P0=Ge(vo.frame.origin,vo.frame.along),gs=vo.frame.length,te=vo.frame.halfWidth,$0=vo.level.rise,on=$0+2.65,_s=.087,Ha=.94,pa=.94,Ka=vo.doors.map(t=>{const o=Math.max(t.along,vo.level.rampLength+pa+.26+t.width/2),e=t.width/2+.26+pa/2;return{...t,along:o,bays:[o-e,o+e]}});function Gr(t,o,e=0){return Math.abs(o)<=te+Ha-e&&Ka.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<pa/2-e))}const Z1=r1.points.map(([t,o])=>U0(P0,t,o)),io={a0:gs,a1:(Z1[0][0]+Z1[1][0])/2,hw:Math.abs(Z1[0][1]-Z1[1][1])/2},C5={a0:-1.6},Go={a0:io.a1,a1:io.a1+5,hw:1.7,path:.95},xo=Ge([-170.75,68.45],[.3,.954]),qs=1.15,ns=7.4,to=1.45,Ls=Fe+2.85,Dr=[-176.66,20.09],Wr=[-128.57,91.95],N5=-.16,Le={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ss=[{id:"walk-apron",f:P0,a0:C5.a0,a1:.02,c0:-te,c1:te,kind:1,y:0},{id:"walkway",f:P0,a0:0,a1:gs,c0:-te,c1:te,kind:2,y:$0},{id:"walk-court",f:P0,a0:io.a0,a1:io.a1,c0:-io.hw,c1:io.hw,kind:2,y:$0},{id:"miguel",f:xo,a0:0,a1:ns,c0:-to,c1:to,kind:2,y:Fe},{id:"junction",f:Ge([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:P0,a0:Go.a0,a1:Go.a1-.5,c0:-.95,c1:Go.path,kind:1,y:$0},{id:"miguel-return",f:fo,a0:-.25,a1:xs,c0:-1.27,c1:1.27,kind:2,y:Fe}];function B5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=vo.level;return o>e[0]?Math.min(1,t/n)*$0:$0*s.filter(c=>t>=c).length/s.length}function V5(t,o){return t<0?0:t>=Ve.end?.5+(Fe-.5)*Math.min(1,(t-Ve.end)/(ci-Ve.end)):o>=Ve.across[0]&&o<=Ve.across[1]?.5*Ve.risers.filter(e=>t>=e).length/Ve.risers.length:.5*t/Ve.end}function N2(t,o){const e=q3(t,o);if(e!==void 0)return e;const n=m3(t,o);if(n!==void 0)return n;const s=L3(t,o);if(s!==void 0)return s;const c=T5(t,o);if(c!==void 0)return c;const[a,h]=U0(P0,t,o);if(a>=0&&a<=gs&&Math.abs(h)<=te)return B5(a,h);if(Gr(a,h))return $0+_s;if(a>gs&&a<=io.a1&&Math.abs(h)<=io.hw||a>io.a1&&a<=Go.a1+.3&&Math.abs(h)<=Go.hw+.3)return $0;const[u,g]=U0(F1,t,o);if(u>=0&&u<=Os.steps.end&&Math.abs(g)<=Os.steps.width/2)return pn*Os.steps.risers.filter(x=>u>=x).length/Os.steps.count;const m=R2.height(t,o);if(m!==void 0)return m;const[d,l]=U0(ue,t,o);if(d>0&&Math.abs(l)<2.2)return d>=Jo?Fe:l>=_o.across[0]?Fe*as.filter(x=>d>=x).length/as.length:Fe*d/Jo;const[i,f]=U0(As,t,o);if(i>=0&&i<ci+1.1&&Math.abs(f)<1.1)return V5(i,f);const[r,p]=U0(fo,t,o);if(r>-.5&&r<=xs&&Math.abs(p)<1.4)return Fe;const[w,b]=U0(xo,t,o);return w>-1&&w<ns+1&&Math.abs(b)<2||jn(C2,t,o).d<2?Fe:0}function jn(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let c=0;c+1<t.pts.length;c++){const a=t.pts[c],h=t.pts[c+1],u=h[0]-a[0],g=h[1]-a[1],m=Math.hypot(u,g);let d=((o-a[0])*u+(e-a[1])*g)/(m*m);d=Math.max(0,Math.min(1,d));const l=a[0]+u*d,i=a[1]+g*d,f=Math.hypot(o-l,e-i);f<n.d&&(n={d:f,s:s+d*m,side:Math.sign(u*(e-a[1])-g*(o-a[0]))}),s+=m}return n}function ms(t,o,e,n=0){const[s,c]=U0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&c>=t.c0-n&&c<=t.c1+n}function Be(t,o,e,n,s){return[dt(t,o,n),dt(t,e,n),dt(t,e,s),dt(t,o,s)]}function $5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],c=t.pts[n+1],a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),g=a/u,m=h/u,d=-m*o,l=g*o,i=.02;if(e.push([[s[0]-g*i+d,s[1]-m*i+l],[c[0]+g*i+d,c[1]+m*i+l],[c[0]+g*i-d,c[1]+m*i-l],[s[0]-g*i-d,s[1]-m*i-l]]),n>0){const f=[];for(let r=0;r<16;r++){const p=r/16*Math.PI*2;f.push([s[0]+Math.cos(p)*o,s[1]+Math.sin(p)*o])}e.push(f)}}return e}function Qo(t,o,e,n){const s=o.map(([c,a,h])=>[c,n??a-e,h]);if(s.some((c,a)=>!(c[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let c=0;c<4;c++){const a=(c+1)%4;t.quad(s[c],s[a],o[a],o[c])}}function Za(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let d=1;d<=e;d++){const l=o[d-1],i=o[d];for(let f=0;f<4;f++){const r=(f+1)%4;t.quad(l[f],l[r],i[r],i[f])}}const[n,s,c,a]=o[0];t.quad(a,c,s,n);const[h,u,g,m]=o[e];t.quad(h,u,g,m)}function q1(t,o){Za(t,o.map(({left:e,right:n,base:s,top:c})=>{if(!(c>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],c,e[1]],[n[0],c,n[1]],[n[0],s,n[1]]]}))}function Lr(t,o,e,n,s,c=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...c].map((d,l)=>{const i=d[0],f=d.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(d=d.slice(0,-1));const r=rs(d);if(!r)throw Error("Empty wall contour");return r>0==(l===0)?d:[...d].reverse()}),h=([d,l],i)=>{const[f,r]=dt(o,d,i);return[f,l,r]},u=a.map(d=>d.map(([l,i])=>new ro(l,i))),g=W1.triangulateShape(u[0],u.slice(1)),m=a.flat();for(const d of[-1,1]){const l=t.vertexCount,i=[o.cx*d,0,o.cz*d];for(const f of m)t.vertex(h(f,d<0?e:n),i,...f);for(const[f,r,p]of g)d>0?t.tri(l+f,l+r,l+p):t.tri(l+f,l+p,l+r)}for(const d of a)d.forEach((l,i)=>{const f=d[(i+1)%d.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const U5=()=>fe({key:"eva-mat",surface:`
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
}`}),O5=()=>fe({key:"eva-cover",surface:`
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
}`});function B2(t,o,e){const n=Kt(2708),s=t(fe({key:"eva-leaf",params:{side:ts},translucency:!0,surface:`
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
}`})),c=t(o.bark),a=new lt(0,1,0),h=k=>k.toArray();function u(k,A,T,I=T*.65){I=Math.max(I,.0035);const G=A.clone().sub(k).normalize(),P=G.clone().cross(Math.abs(G.y)>.96?new lt(1,0,0):a).normalize(),_=G.clone().cross(P),E=T>.036?8:3;let L=k.clone().addScaledVector(P,T),R=A.clone().addScaledVector(P,I);for(let D=1;D<=E;D++){const j=Math.PI*2*D/E,F=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(_,Math.sin(j)),C=k.clone().addScaledVector(F,T),K=A.clone().addScaledVector(F,I);c.quad(h(L),h(C),h(K),h(R)),T>.024&&(c.quad(h(k),h(C),h(C),h(L)),c.quad(h(A),h(R),h(R),h(K))),L=C,R=K}}function g(k,A,T,I,G,P=0,_=n,E=1){if(T<.001)return;const L=Math.cos(A),R=Math.sin(A),D=k.clone().add(new lt(L*T,I,R*T*E)),j=k.clone().lerp(D,.49);j.y+=T*.21,s.seed=P+_();for(const F of[-1,1]){const C=j.clone().add(new lt(R*G*F,-G*.38,-L*G*F*E)),K=k.clone().lerp(D,.81).add(new lt(R*G*F*.66,T*.08,-L*G*F*E*.66));s.quadUV(h(k),h(C),h(K),h(D),[.5,0],[.5+F*.5,.48],[.5+F*.33,.81],[.5,1])}}function m(k,A,T,I=0,G=1){const P=n()*6;for(let _=0;_<T;_++){const E=A*(.51+.6*n());g(k,P+_*2.4,E,E*(n()*1.9-.96),E*(I?.43:.24),I,n,G)}}function d(k,A,T,I,G=0){const P=c.idx.length,_=s.idx.length;for(let E=0;E<I*(.55+e*.45);E++){const L=E*2.4,R=T*Math.sqrt(n()),D=k.clone().add(new lt(Math.cos(L)*R,A*(.5+n()*.51),Math.sin(L)*R));u(k,D,.009,.003);for(let j=1;j<=3;j++)m(k.clone().lerp(D,j/3),.089+T*.13,6);G&&n()<.23&&m(D,.048,7,G)}k.x>Xa-T-.12&&k.x<zn[1]+T+.12&&k.z>1&&(c.idx.length=P,s.idx.length=_)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=k;T<A;T+=.14)d(new lt(T,eo(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=k+.51;T<A;T+=1.26+n()*.75)d(new lt(T,eo(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=k;T<A;T+=.26)d(new lt(T,k>32?.66:eo(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,T,I,G){const P=k.clone().add(new lt(Math.cos(A)*T,T*(.31+n()),Math.sin(A)*T));if(k.x<22?(I===3&&(P.y+=.76*T),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),G>.035){const _=k.clone().lerp(P,.43);_.y-=.09*T,_.x+=.11*T*Math.sin(A),u(k,_,G,G*.83),u(_,P,G*.83,G*.64)}else u(k,P,G,G*.64);if(I)for(let _=0;_<3;_++)l(P,A+_*2.1+n(),T*.66,I-1,G*.56);else{const _=k.x<22?.315:.263;for(let E=0;E<4;E++)m(k.clone().lerp(P,.25*(E+1)),_,9)}}const i=new lt(31.47,.82,-3.05),f=t(o.pot);for(let k=0;k<20;k++){const A=(T,I,G)=>[i.x+Math.cos(T*Math.PI/10)*I,G,i.z+Math.sin(T*Math.PI/10)*I];f.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),f.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(o.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const r=new lt(31.31,2.14,-2.91);u(i,r,.042);for(let k=0;k<8;k++)l(r,k*2.4,.23+.03*k,1,.018);d(new lt(31.47,1.21,-3.05),.32,.21,14);const p=new lt(17.34,.87,-1.31),w=new lt(17.04,2.73,-1.03),b=new lt(17.37,1.63,-1.26),x=[[p,.135],[p.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(T,I){const[G,P]=x[T],_=I*Math.PI/6;return h(G.clone().add(new lt(Math.cos(_)*P,0,Math.sin(_)*P)))};for(let T=1;T<x.length;T++)c.quad(A(T-1,k),A(T,k),A(T,k+1),A(T-1,k+1));c.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),T=A.clone().add(new lt(k*.24,.32,.055)),I=T.clone().add(new lt(k*.46,.43,.19));u(A,T,.069,.054),u(T,I,.057,.039),l(I,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new lt(8.97+n()*.77,.83,-2.98+n()*.5),T=A.clone().add(new lt(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,T,.094,.063);for(let I=0;I<9;I++){const G=.5+k*.82+I*Math.PI+.24*n(),P=T.clone().add(new lt(Math.cos(G)*n()*.83,.32+n()*.76,Math.sin(G)*n()*.87));u(T,P,.03,.015);const _=.29+n()*.73,E=.53+n()*.91,L=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(G),D=Math.sin(G);for(const j of[-1,1]){let F=P,C=P.clone().add(new lt(D*.005*j,0,-R*.005*j));for(let K=1;K<=9;K++){const nt=K/9,X=L*Math.pow(Math.sin(Math.PI*nt),.56),it=.24*Math.sin(nt*Math.PI),rt=P.clone().add(new lt(R*_*nt,E*nt+it,D*_*nt)),gt=rt.clone().add(new lt(D*X*j,-X*(.35+.27*Math.sin(nt*11+k)),-R*X*j)),Lt=(K-1)/9;if(K===1||K===9||(I+3*k+K*2+j)%13!==0)s.quadUV(h(F),h(rt),h(gt),h(C),[.5,Lt],[.5,nt],[.5+.5*j,nt],[.5+.5*j,Lt]);else{const Yt=C.clone().lerp(gt,.8);s.quadUV(h(F),h(rt),h(Yt),h(C),[.5,Lt],[.5,nt],[.5+.5*j,nt],[.5+.5*j,Lt])}F=rt,C=gt}}}}const z=Kt(2706);function y(k){let A=k;const T=3+Math.floor(z()*5);for(let I=0;I<T;I++){const G=A.clone().add(new lt(z()*.13-.065,-.108,-.027));u(A,G,.008,.006);for(let P=0;P<6;P++){const _=.086+z()*.105;g(G,P*2.4+I,_,_*(z()-.72),_*.32,0,z)}A=G}}function S(k,A,T,I,G=1){const P=(E,L,R,D=0)=>m(E,L,R,D,G),_=k.clone().lerp(A,.68);k.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,u(k,_,.032),u(_,A,.024);for(let E=0;E<6;E++){const L=.28+.12*E,R=k.clone().lerp(_,L),D=E%2?1:-1,j=R.clone().add(new lt((.09+n()*.21)*D,.21+n()*.19,(k.z>0?-.06:.06)*G));for(let F=1;F<=3;F++){const C=R.clone().lerp(j,F/4),K=C.clone().add(new lt(D*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*G));u(C,K,.005,.002),P(K,.165,6),I&&E>2&&n()<.42&&P(K,.065,6,I)}u(R,j,.009),P(j,.177,9),P(R,.126,6)}for(const E of[-1,1]){let L=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(T,R*E/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(L,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&y(D);for(let j=0;j<6;j++){const F=D.clone().add(new lt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*G));u(D,F,.004),P(F,.194,8),P(D.clone().lerp(F,.49),.154,5),I&&n()<.71&&P(F,.099,9,I)}L=D}}}for(const[k,A,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new lt(k,eo(k),A),new lt(k,eo(k)+2.06,A-.04),new lt(k===16.63?1.34:k===22?1.02:1.81,0,0),T);S(new lt(27.6,.94,.94),new lt(27.6,2.78,.935),new lt(.78,0,0),1,.165),S(new lt(28.87,.86,-1.22),new lt(28.68,3.68,-1.19),new lt(1.49,0,0),1),S(new lt(33.73,.66,-2.05),new lt(34.33,3.38,-.89),new lt(0,0,1.32),1),S(new lt(11.27,.77,-5.43),new lt(11.24,2.67,-4.58),new lt(0,0,1.68),1),S(new lt(24.05,.63,1.69),new lt(24.09,2.74,2.16),new lt(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new lt(k,.68,-2.03);for(let T=0;T<13;T++)g(A,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new lt(k,eo(16.3)+.295,-1.13);for(let T=0;T<9;T++)g(A,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new lt(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)d(A.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const M=new lt(17.86,3.17,3.82);u(new lt(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,T=Math.cos(A),I=Math.sin(A);let G=M;for(let P=1;P<=17;P++){const _=P/17,E=M.clone().add(new lt(T*_*1.43,2.37*_-(1.1+k*.128)*_*_,I*_*1.43));u(G,E,.013*(1-_*.8));for(const L of[-1,1])g(E,A+L*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);G=E}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])d(new lt(k,eo(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)d(new lt(k,eo(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const H5=`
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
`,[Y5,J1]=$a,X5=`
  vec2 offsetMP=wp.xz-vec2(${h0(En.ox)},${h0(En.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${h0(En.ax)},${h0(En.az)})),
               dot(offsetMP,vec2(${h0(En.cx)},${h0(En.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${h0(Fa.paving.along[0])} && mp.x<${h0($a[0].a)} &&
       mp.y>=${h0(Fa.paving.across[0])} && mp.y<=${h0(Fa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${$a.map(({a:t,b:o,l:e,r:n,t:s,s:c})=>`
    if(mp.x>=${h0(t)} && mp.x<${h0(o)}) bounds=mix(vec2(${h0(e)},${h0(s)}),vec2(${h0(n)},${h0(c)}),(mp.x-${h0(t)})/${h0(o-t)});`).join("")}
    bool apron=mp.x>=${h0(or.along[0])} && mp.x<${h0(or.along[1])} && mp.y<${h0(or.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${h0(Tr.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${h0(J1.a)} && mp.x<${h0(J1.b)})
        right=mix(${h0(Y5.s)},right,smoothstep(${h0(J1.a)},${h0(J1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${h0(Tr.columns)}*pitch/(right-bounds.x),mp.x-${h0($a[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function rr(t){return t.slice(1).reduce((o,[e,n],s)=>{const[c,a]=t[s];return`(${o} + ${h0(+(e-c).toFixed(4))} * westRamp(${h0(a)},${h0(n)},p.y))`},h0(t[0][0]))}const S1=Gc.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),V2=Mr.surfaces.find(t=>t.id==="north-pool-lawn-path"),K5=V2.lines[0].slice(7,17),ir=S1.slice(1).map(([t,o],e)=>{const n=t-S1[e][0],s=o-S1[e][1],c=Math.hypot(n,s);return[-s/c,n/c]}),Z5=S1.map(([t,o],e)=>{const[n,s]=ir[Math.max(0,e-1)],[c,a]=ir[Math.min(e,ir.length-1)],h=V2.width/(1+n*c+s*a);return[t+h*(n+c),o+h*(s+a)]}),J5=new cs(P0.ox,P0.oz,P0.ax,P0.az),$2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Fi(t=new S0(1,1,1),o="stucco"){return fe({key:o,uniforms:{uTint:{value:t},uWalkF:{value:J5},uStains:Ae.uStains},surface:$2+`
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
}`})}const U2=`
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
`;function Q5(){const{risers:t,stepAcross:o}=vo.level;return fe({key:"painted",surface:$2+U2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${h0(ue.ax)},${h0(ue.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${h0(ue.ox)},${h0(ue.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${h0(as[0])} : (course < 1.5 ? ${h0(as[1])} : ${h0(as[2])});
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

  vec2 axis = vec2(${h0(P0.ax)},${h0(P0.az)});
  vec2 rel = wp.xz - vec2(${h0(P0.ox)},${h0(P0.oz)});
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
  float pitch = ${h0(t[1]-t[0])};
  float rise = ${h0($0/t.length)};
  float indexStep = floor((along - ${h0(t[0])}) / pitch + .5);
  float lip = along - (${h0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${h0(t.length)}
      && across > ${h0(o[0])} && across < ${h0(o[1])}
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
}`})}const O2=`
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
    vec2 lo = vec2(${h0(vo.pebbleMat.along[0])},${h0(vo.pebbleMat.across[0])});
    vec2 hi = vec2(${h0(vo.pebbleMat.along[1])},${h0(vo.pebbleMat.across[1])});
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
      if (cell.x >= floor(${h0(vo.frame.length)}/.06)) {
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
`;function th(t){const o=Oo.hatches.find(c=>c.id==="np-east-deck-hatch"),n=R1.ladders.flatMap(([c,a])=>[c,a]).map(c=>`vec2(${c.map(h0).join(",")})`).join(","),s=re.degToRad(o.turn);return fe({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:L2()}},surface:O2+x2+b2+`
uniform vec4 uLaneA[${mo.segments}]; uniform vec4 uLaneB[${mo.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${mo.rectangles}]; uniform vec4 uRectB[${mo.rectangles}]; uniform vec4 uRectC[${mo.rectangles}];
uniform vec4 uMatA[${mo.mats}];
${W2}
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
  for (int i = 0; i < ${mo.segments}; i++) {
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
  for (int i = 0; i < ${mo.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${h0(P0.ox)},${h0(P0.oz)})) < 0.01;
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
    float wallX = ${rr(S1)};
    float pathX = ${rr(K5)};
    float vergeX = ${rr(Z5)};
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
    kind=eva.x<${h0(He.ramp.end)} && eva.y>=${h0(He.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${h0(He.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${h0(ws.miguelInset)};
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
    float pitch = upperEva ? ${h0(He.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${h0(ws.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${h0(ws.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(h0).join(",")});
      vec2 cs = vec2(${h0(Math.cos(s))},${h0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(h0).join(",")});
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
  for (int i = 0; i < ${mo.mats}; i++) {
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
  ${H5}
  ${X5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function eh(t="terracotta"){const o=oo.steps.map(({front:e,back:n,width:s,top:c})=>`vec4(${[e,n,s,c].map(h0).join(",")})`);return fe({key:t,surface:O2+`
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
    vec2 d = wp.xz-vec2(${oo.origin.map(h0).join(",")});
    vec2 along = vec2(${oo.along.map(h0).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${h0(oo.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${h0(oo.tile)}+.5);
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
}`})}function oh(){return fe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${h0(P0.ox)},${h0(P0.oz)});
  vec2 axis = vec2(${h0(P0.ax)},${h0(P0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${h0(vo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${h0(vo.level.rampLength)},${h0(te-vo.level.rampAcross[0])});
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
}`})}function sh(){return fe({key:"roof",surface:`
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
}`})}function Q1(t=new S0(.28,.14,.07),o="timber"){return fe({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${h0($0+_s)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${h0($0+_s)};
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
    float bottom = ${h0($0+_s)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function jr(t,o){return fe({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function nh(){return fe({key:"glass",physical:!0,surface:`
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
}`})}function ah(){const t=fe({key:"awning",surface:`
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
}`});return t.side=ts,t}function lr(t="leaves",o=.55){const e=fe({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
    #ifdef GATE_PLANT_AO
      // Estimate how much sky is visible through the overlapping fan
      // when screen-space occlusion is off. Only indirect light is
      // attenuated. Exposed tips and margins keep their highlights.
      float reach=smoothstep(.11,.98,uv.y+.19*(vPSeed-.5));
      float openBlade=smoothstep(-.53,.81,wn.y);
      s.ao=mix(.21,.69+.21*openBlade,reach)+.09*edge;
    #endif
  }`:""}
  return s;
}`});return e.side=ts,e}function _1(t=new S0(.2,.15,.11),o="bark"){return fe({key:o,uniforms:{uBark:{value:t}},surface:`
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
    #ifdef GATE_PLANT_AO
      // The cane ends disappear into the rosettes (IMG_3169).
      float crown=smoothstep(2.71,3.37,wp.y);
      s.ao*=1.-.86*crown;
      s.albedo*=mix(vec3(1.),vec3(.29,.38,.22),crown);
    #endif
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
}`})}function ch(){return fe({key:"pot",surface:`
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
}`})}function Ja(t=null,o=new S0(.78,.78,.74),e="ceramic"){return fe({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function rh(){return fe({key:"coping",surface:`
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
}`})}function ih(){return fe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function lh(){return fe({key:"foliagecore",surface:`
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
}`})}function hh(){return fe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function fh({centre:t,depths:o,steps:e}){return fe({key:"water",uniforms:{uBasin:{value:new cs(...t,...o)},uFlight:{value:e?new cs(...e.start,...e.forward):new cs},uBend:{value:new lt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function dh(){return fe({key:"pooltile",physical:!0,surface:`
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
}`})}function Ci(t=6){return fe({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ph(){const t=fe({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=ts,t}function ya(t,o){return fe({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function uh(){return fe({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${h0(P0.ox)},${h0(P0.oz)});
  vec2 axis = vec2(${h0(P0.ax)},${h0(P0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${h0(Ka.find(t=>t.side>0).bays[1])}
                          : ${h0(Ka.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${h0(te+.49)} : ${h0(te+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${h0($0+_s+.019)}) < .002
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
    #ifdef GATE_PLANT_AO
      // The raised terrace soil is screened by the hedge overhead.
      if (abs(wp.y-.457)<.001) {
        s.ao*=.24;
        c*=vec3(.43,.46,.48);
      }
    #endif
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
}`})}function mh(){return fe({key:"soilmound",surface:`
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
}`})}function vh(t,o,e){const n=t.painted,s=t.ironBlack,c=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Za(o(n),Array.from({length:25},(m,d)=>{const l=-5.22+d*.052,i=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,i,l],[11.36,i,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const d=-5.074+m*.079;e(c,11.51,11.55,d,d+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(c,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let d=0;d<24;d++)e(c,11.592,11.633,m-.48,m+.48,4.11+d*.066,4.161+d*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,d,l,i,f,r,p){const w=m-l/2,b=m+l/2,x=(S,M,k,A,T,I,G)=>e(S,M,k,d+(r>0?A:-T),d+(r>0?T:-A),i+I,i+G),z=p==="gate";z||x(t.glass,w,b,0,.035,0,f);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,f+.065);if(x(n,w-.09,b+.09,0,.11,f,f+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),p==="grille"){for(let S=w;S<=b;S+=.106)x(s,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])x(s,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(s,S,S+.032,.035,.14,0,f);x(c,m-.024,m+.024,.034,.06,0,f);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:c,M,M+l/y-.003,.034,.063,.01,f)}for(const S of[w,m-.024,b-.048])x(c,S,S+.048,.06,.081,0,f);if(z){for(const S of[.01,f-.13])x(c,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)x(c,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,d,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,d,l,1.58,1.55,1,"grille");for(const[m,d,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,d,l,4.19,1.56,1,"shutter");for(const[m,d]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,d,1.38,4.05,1.63,-1,"shutter");for(const[m,d,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,m,d,l-.22,l+.108,6.18,6.36),e(n,m,d,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(c,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const d=m<31;e(n,d?m-.03:32,d?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,d?m:32,d?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Za(o(n),Array.from({length:43},(m,d)=>{const l=Math.cos(Math.PI*(1-d/42)),i=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,d]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,d,.947,1.08,.41,.91),e(n,m,d,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const d of[-1.44,-1.226])e(s,m,m+.02,d,d+.02,2.58,2.89);const h=jr(new S0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=O5();u.name="cast-lid";const g=o(u);for(let m=0;m<48;m++){let d=function(f,r){const p=29.99+Math.cos(f)*.192;return[p,eo(p)+r,-.63+Math.sin(f)*.192]};const l=m*Math.PI/24,i=(m+1)*Math.PI/24;for(const f of[1,-1]){const r=f>0?.004:-.01,p=[0,f,0],w=g.vertex([29.99,eo(29.99)+r,-.63],p,0,0),b=x=>g.vertex(d(x,r),p,.192*Math.cos(x),.192*Math.sin(x));g.tri(w,b(f>0?i:l),b(f>0?l:i))}g.quad(d(l,-.01),d(l,.004),d(i,.004),d(i,-.01))}for(const[m,d,l]of[[0,9.79,-1.06],[0,Xa,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=m;i<d;i+=.54){const f=Math.min(d,i+.54);e(n,i,f,l-.06,l+.06,.21,eo(i)+.114),e(n,i,f,l-.049,l+.049,eo(i)+.112,eo(i)+.124)}for(const m of[.45,26.08]){const d=eo(m);for(let l=0;l<57;l++)e(h,m-.055,m+.055,-1+l*.035,-.982+l*.035,d-.004,d+.007);for(const l of[m-.066,m+.055])e(h,l,l+.011,-1,1,d-.008,d+.008)}for(const[m,d,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=eo(m)+(m<4?.075:.007);e(h,m-l/2,m+l/2,d-l*.42,d+l*.42,i-.03,i),e(h,m-l*.46,m+l*.46,d-l*.38,d+l*.38,i,i+.004);for(let f=-5;f<=5;f++){const r=m+f*l*.075;e(h,r-.004,r+.004,d-l*.34,d+l*.34,i+.004,i+.006)}}for(const[m,d]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=eo(m),i=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,d-.065,d+.065,l,l+i),e(t.lanternPane,m-.11,m+.11,d-.11,d+.11,l+i-.16,l+i+.042),e(s,m-.133,m+.133,d-.133,d+.133,l+i+.04,l+i+.086),i>1){for(let f=0;f<9;f++){const r=.18-.017*f;e(s,m-r,m+r,d-r,d+r,l+i+.086+f*.02,l+i+.106+f*.02)}e(t.steel,m-.16,m+.16,d-.02,d+.086,l+2.28,l+2.39)}}}const H2=()=>fe({key:"eva-pressed-clay",surface:p3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${h0(He.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${h0(He.face.porch)};
  bool tread=face==${h0(He.face.tread)};
  float approach=smoothstep(${h0(He.blendStart)},${h0(He.end)},uv.x);
  float pitch=(porch||tread)?${h0(He.porch.pitch)}:${h0(He.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${h0(He.porch.halfJoint)}:mix(${h0(He.clay.halfJoint)},${h0(He.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${h0(He.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Y2=()=>fe({key:"eva-lime",surface:`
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
}`}),X2=()=>fe({key:"eva-earth",surface:`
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
}`});function gh(t,o=1,e=!0){const n=new hs;n.name="W2",n.position.set(Io.ox,0,Io.oz),n.rotation.y=Math.atan2(-Io.az,Io.ax);const s=H2(),c=Y2(),a=X2(),h=new Map;function u(M){return h.has(M)||h.set(M,new Pe),h.get(M)}function g(M,k,A,T,I,G,P){u(M).box(k,G,T,A,P,I)}function m(M,k,A,T,I,G=0,P=!1){const _=[k,...h1.filter(L=>L>k&&L<A),A];function E(L,R){return[L,eo(L)+G,R+(P?zs(L):0)]}for(let L=1;L<_.length;L++){const R=_[L-1],D=_[L];u(M).quadUV(E(R,T),E(R,I),E(D,I),E(D,T),[R,T],[R,I],[D,I],[D,T])}}let d=0;for(const M of He.drains)m(s,d,M-He.drainHalfWidth,-1,1),m(t.ironBlack,M-He.drainHalfWidth,M+He.drainHalfWidth,-1,1),d=M+He.drainHalfWidth;m(s,d,yo,-1,1,0,!0);const l=M=>{const[k,A]=U0(Io,...dt(As,He.ramp.end,-M));return[k,.5,A]};u(s).quadUV([yo,eo(yo),zs(yo)-1],[yo,eo(yo),zs(yo)+1],l(1.05),l(-1.05),[yo,-1],[yo,1],[yo+He.gate-He.ramp.end,1.05],[yo+He.gate-He.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Xa,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(s,M,k,1,A);for(const T of[M-.11,k])g(c,T,T+.11,1.1,A,.25,eo(T)+.115)}m(s,20.78,23.61,-1.5,-1),m(s,11.45,16.3,-1.82,-1),m(s,9.9,11.45,-5.15,-1),g(c,9.79,9.9,-6,-1,.26,eo(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),g(c,9.9,11.45,-5.25,-5.15,.26,.918),m(s,24.24,29.5,1,1.24),g(c,24.32,28.55,1.21,3.24,.3,.67);function i(M,k,A,T,I=2){g(c,M,k,A,T,0,eo((M+k)/2)+I)}i(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])i(M,M+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),g(t.timber,6.025,6.975,3.58,3.67,.73,2.69),g(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),g(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),g(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),g(c,11.92,12.94,-3.52,-1.8,2.91,6.45),g(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),g(c,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){g(t.painted,M,k,-1.5,-1,0,eo(M)+.29);const T=eo(M)+.29;g(a,M+.066,k-.066,-1.5+.01,-1.078,T,T+.022),g(c,M,k,-1.078,-.992,T,T+.067);for(const I of[M,k-.066])g(c,I,I+.066,-1.5,-1.078,T,T+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),g(c,29.68,32,-3.51,-1.8,3.13,6.31);function f(M,k,A,T,I,G,P=He.face.tread){const _=u(t.terracotta),E=[[M,G,A],[M,G,T],[k,G,T],[k,G,A]],L=E.map(([D,,j])=>[D,I,j]);_.quad(L[3],L[2],L[1],L[0]);for(let D=0;D<4;D++){const j=(D+1)%4;_.quad(L[D],L[j],E[j],E[D])}const R=u(s);R.seed=P,R.quadUV([M,G,A],[M,G,T],[k,G,T],[k,G,A],[M,A],[M,T],[k,T],[k,A]),R.seed=He.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,He.face.porch),g(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),g(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const r=(M,k)=>[M,eo(M)+k,zs(M)-1],p=(M,k)=>[[30.82,k,-1.8],r(30.82,M),r(32,M),[32,k,-1.8]];Qo(u(t.painted),p(0,.805),0,.32);const w=U5();w.name="porch-mat",Qo(u(w),p(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(G,P)=>[G,eo(G),P],I=G=>zs(G)-1;u(s).quadUV(T(M,A),T(M,I(M)),T(k,I(k)),T(k,A),[M,A-zs(M)],[M,-1],[k,-1],[k,A-zs(k)])}function b(M,k,A,T,I,G){const P=(_,E)=>[_,eo(_)+I,E];Qo(u(G),[P(M,T),P(M,zs(M)-1-A),P(k,zs(k)-1-A),P(k,T)],0,.25)}const x=34.18,z=(M,k)=>[M,eo(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,c),Qo(u(a),[z(32.08,-2.27),z(32.08,zs(32.08)-1.081),z(x-.08,zs(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,c);const y=(M,k)=>[M,eo(M)+.24,zs(M)-1-k];Qo(u(c),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,yo,0,-1.96,.17,c),i(34.18,yo,-2.32,-1.91,2.27);const S=yo-32.94;u(c).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(s,29.5,yo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),g(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Za(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,T=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,T,.98],[A,T,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])g(c,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])g(c,M,k,1.006,1.262,2.61,2.716);g(c,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),g(c,28.65,29.84,1.04,3.42,3.01,6.26),g(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),g(t.painted,28.65,29.84,.93,1.96,.45,.71),g(t.painted,28.65,29.84,1.22,1.96,.71,.87),g(c,28.42,28.65,1.04,3.43,.42,6.26),g(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),g(c,32.04,32.94,.46,3.42,2.7,6.26),g(t.terracotta,32.04,32.94,.43,.66,.4,.57),g(c,31.91,32.04,.46,1.02,.31,6.26),g(c,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),vh(t,u,g),e&&B2(u,t,o);for(const[M,k]of h){const A=new Te(k.build(),M);A.name=M===s?"W2-clay":M===c?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(T=>t[T]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function wh(t,o){const e=new hs;e.name="W2-planting",e.position.set(Io.ox,0,Io.oz),e.rotation.y=Math.atan2(-Io.az,Io.ax);const n=new Map;B2(a=>(n.has(a)||n.set(a,new Pe),n.get(a)),t,o);const s=new Set(Object.values(t)),c=Array.from(n,([a,h])=>{const u=new Te(h.build(),a);return u.name="W2-"+(Object.keys(t).find(g=>t[g]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of c)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function hr(t,o,e,n,s,c=s*.86){const[a,h]=dt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:c}}const{along:tc,across:ec}=vo.pebbleMat,K2={id:"B0",lanes:Gs,rectangles:ss,mats:[hr("walkway",P0,(tc[0]+tc[1])/2,(ec[0]+ec[1])/2,(tc[1]-tc[0])/2,(ec[1]-ec[0])/2),hr("inner",fo,4.85,0,.76),hr("miguel",xo,4.9,0,.8)]};function fr(t){return{value:new cs(t.ox,t.oz,t.ax,t.az)}}function xh(t){const o=f5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:fr(As),uSouth:fr(So),uGateway:fr(W0),uDeck:{value:new cs(Le.x0,Le.x1,Le.z0,Le.z1)}}}function ta(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Z2(t){return ta(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const Pn={cervantes:oi(0),west:Ue(2,0),eva:en(0),east:en(yo),south:xn(0,0),alberto:Ue(ja,0)},sa=[{id:"B0",bounds:f1,joins:["cervantes","east","south","alberto"],surface:K2},{id:"E1",bounds:ta([Pn.alberto,Ue(Va,0)],6),joins:["alberto"]},{id:"W1",bounds:ta([Pn.west,Pn.cervantes,Ue(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ta([oa(-2,-2),oa(-2,10.5),oa(53,-2),oa(53,10.5),Pn.west,Pn.eva],3),joins:["west","eva"]},{id:"W2",bounds:ta([Pn.eva,Pn.east],4),joins:["eva","east"]},{id:"MP2",bounds:ta($a.flatMap(({a:t,b:o,l:e,r:n,t:s,s:c})=>[xn(t,e),xn(t,s),xn(o,n),xn(o,c)]),4),joins:["south"]}],p1=Z2(sa.map(t=>t.bounds)),bh={x0:-245,x1:-75,z0:-35,z1:135},J2=Z2([bh,B3,ta([[p1.x0,p1.z0],[p1.x1,p1.z1]],12)]),yh=sa.flatMap(t=>t.surface?[t.surface]:[]);function Mh(t,o,e){const n=[{id:"W1",build:()=>I5(o,e)},{id:"W2",build:()=>wh(o,e)}],s=new Set(sa.map(a=>a.id));if(s.size!==sa.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(Pn)){const g=sa.filter(m=>m.joins.includes(a));if(g.length!==2||g.some(({bounds:m})=>h<m.x0||h>m.x1||u<m.z0||u>m.z1))throw Error("Unpaired or uncovered join "+a)}const c=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=sa.find(l=>l.id===a).bounds;let g;function m(){g==null||g.userData.dispose(),g=void 0}function d(l,i,f){const r=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-i,i-u.z1));if(!g&&r<=26)g=h(),t.add(g),g.updateWorldMatrix(!0,!0);else if(g&&r>(f?26:32))m();else return!1;return!0}return{update:d,release:m}});return{update(a,h,u=!1){let g=!1;for(const m of c)m.update(a,h,u)&&(g=!0);return g},dispose(){for(const a of c)a.release()}}}function zh(){const t=wi.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;wi.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Ni(t,o,e,n){const s=n??p1,c=n??J2,a=new lt((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const g=u.matrixWorldInverse.copy(u.matrixWorld).invert(),m=n?[n]:sa.map(A=>A.bounds);let d=1/0,l=-1/0,i=1/0,f=-1/0;const r=new lt;for(const A of m)for(const T of[A.x0-3,A.x1+3])for(const I of[A.z0-3,A.z1+3])for(const G of[n?-4:-.5,8])r.set(T,G,I).applyMatrix4(g),d=Math.min(d,r.x),l=Math.max(l,r.x),i=Math.min(i,r.y),f=Math.max(f,r.y);let p=1/0,w=-1/0;for(const A of[c.x0,c.x1])for(const T of[c.z0,c.z1])for(const I of[n?-4:-1,14])r.set(A,I,T).applyMatrix4(g),p=Math.min(p,-r.z),w=Math.max(w,-r.z);u.left=d,u.right=l,u.bottom=i,u.top=f,u.near=Math.max(.5,p-5),u.far=w+5,u.updateProjectionMatrix();const b=l-d,x=f-i,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,Ae.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const Bi="villacana-pilot-settings-v2";class Vi{constructor(o={}){L0(this,"value");L0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Bi)??"{}")}catch{}this.value={...qi,...e,...o},this.value.quality in qn||(this.value.quality=qi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Bi,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Sh(){const{scene:t}=await new Dl().loadAsync(Zl("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(_n.x,_n.soil-.012,_n.z),t.rotation.y=_n.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Te))return;const e=o.material,n=e.name==="banana-leaf";o.material=fe({key:e.name,params:{side:ts,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var c;return(c=e.emissiveMap)==null?void 0:c.dispose()}),e.dispose()}),t}const Bc=Gc.terraces.find(t=>t.id==="north-pool-north-patios"),C1=Gc.terraces.find(t=>t.id==="north-pool-west-terrace"),Uo=C1.rise,$i=C1.outline,oc=C1.planting,Qa=Bc.rise,kh=Bc.planting;function Q2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},c)=>{const a=t[c],h=t[(c+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),g=(h[0]-a[0])/u,m=(h[1]-a[1])/u,d=(f,r=0)=>[a[0]+g*f+m*r,a[1]+m*f-g*r],l=o.find(f=>f.edge===c),i=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:s,point:d,dx:g,dz:m,len:u,solid:i,cut:l,rise:e}})}const tl=Q2(Bc),hn=Q2(C1);function Ph(t,o){const e=[],{thickness:n,coping:s}=C1.face;for(const{point:c,kind:a,dx:h,dz:u,len:g,cut:m,rise:d}of hn){const l=(I,G,P,_,E,L,R)=>{const[D,j]=c((G+P)/2,(_+E)/2);I.obox(D,j,h,u,P-G,E-_,L,R)};if(!m){if(e.push(c(0)),a==="house")continue;l(t.stucco,-.04,g+.04,0,n,-.06,d-.005),a==="face"&&l(t.painted,-.04,g+.04,-s.overhang,n,d-.005,d+s.height);continue}const{stair:i,width:f}=m,r=d/i.risers,p=(i.risers-1)*i.tread;e.push(c(0),c(0,p),c(f,p),c(f));for(const I of[-n,f])l(t.stucco,I,I+n,0,p,-.06,d-.005),l(t.painted,I,I+n,0,p,d-.005,d+s.height);const w=(I,G,P)=>{const[_,E]=c(I,G);return[_,P,E]};for(let I=0;I<i.risers;I++){const G=I*i.tread,P=I*r,_=I===i.risers-1;l(t.terra,0,f,G,_?G+.04:p,P,P+r-(_?.004:0));const E=Math.round(f/(r*.8));o.quadUV(w(0,G-.002,P),w(f,G-.002,P),w(f,G-.002,P+r),w(0,G-.002,P+r),[0,0],[E,0],[E,1],[0,1])}const b=f-.08,x=.12,z=p+.35,y=I=>r+.9+(d-r)*(I-x)/(z-x);for(const I of[x,p/2,z]){const G=r*Math.min(i.risers,1+Math.floor(I/i.tread));l(t.ironB,b-.02,b+.02,I-.02,I+.02,G-.004,y(I)),l(t.ironB,b-.049,b+.049,I-.05,I+.05,G-.003,G+.012),l(t.ironB,b-.031,b+.031,I-.031,I+.031,G+.011,G+.037),l(t.ironB,b-.025,b+.025,I-.025,I+.025,y(I)-.067,y(I)-.036)}const S=t.ironB,M=.0225,k=I=>[w(b-M,I,y(I)-M),w(b+M,I,y(I)-M),w(b+M,I,y(I)+M),w(b-M,I,y(I)+M)],A=k(x-M),T=k(z+M);S.quad(...A),S.quad(T[3],T[2],T[1],T[0]);for(let I=0;I<4;I++){const G=(I+1)%4;S.quad(A[I],T[I],T[G],A[G])}}o.horizontal(e,Uo),Lh(t,Uo,o)}const Ds=.45,el=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],u1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},na=([t,o])=>dt(W0,t,o),G1=el.map(t=>t.map(na)),[Ah,Eh]=el;function ol(t,o,e,n){const s=o[0]-t[0],c=o[1]-t[1],a=Math.hypot(s,c);return{line:(u,g=0)=>Array.from({length:13},(m,d)=>{const l=d/12,i=(2-u)*e+n*4*l*(1-l)-g;return na([t[0]+s*l-c*i/a,t[1]+c*l+s*i/a])})}}const zc=ol([-3.86,2.6],[-4.78,3.27],.32,.048),Sc=ol([-5.12,9.67],[-5.05,10.52],.3,.013),Xn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(na),...zc.line(2),...Ah.map(na),...Sc.line(2),...Eh.map(na),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(na)];function Ih(t,o){return t<-177||t>-160||o<21||o>37?!1:lo(t,o,Xn)||G1.some(e=>bs(t,o,e)<.47)||Th.some(e=>lo(t,o,e)||bs(t,o,e)<.2)}const Th=[zc,Sc].map(t=>{const o=[...t.line(0),...t.line(2).reverse()];return[...o,o[0]]});function qh(t,o){const e=t.slice(1).map(([c,a],h)=>Math.atan2(a-t[h][1],c-t[h][0])),n=[],s=(c,a,h=o)=>{n.push([t[c][0]+h*Math.cos(a),t[c][1]+h*Math.sin(a)])};for(const c of[1,-1]){const a=c===1?0:t.length-1,h=e[c===1?0:e.length-1];for(let u=0;u<=16;u++)s(a,h+c*Math.PI/2+Math.PI*(1-u/16));for(let u=a+c;u>0&&u<t.length-1;u+=c){const g=e[u-1],m=e[u];s(u,(g+m)/2+c*Math.PI/2,o/Math.cos((m-g)/2))}}return n}const _h=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],sl=_h.map(na);function Gh(t,o){const e=([m,d],l)=>[m,l,d],n=t.painted.seed,s=o.seed;t.painted.seed=o.seed=3170,o.horizontal(Xn,Ds),o.horizontal(sl,.009);const c=(m,d)=>{t.painted.quad(e(d,-.02),e(d,Ds),e(m,Ds),e(m,-.02))},a=zc.line(2),h=Sc.line(2),[u,g]=G1;c(Xn[0],Xn[1]),c(Xn[1],Xn[2]),c(Xn[2],a[0]),c(a[a.length-1],u[0]),c(u[u.length-1],h[0]),c(h[h.length-1],g[0]);for(const m of G1){const d=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=d.map(([i])=>qh(m,i));for(let i=1;i<l.length;i++){const f=l[i-1],r=l[i],p=d[i-1][1],w=d[i][1];for(let b=0;b<f.length;b++){const x=(b+1)%f.length;t.painted.quad(e(f[b],p),e(f[x],p),e(r[x],w),e(r[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const m of[zc,Sc])for(let d=0;d<3;d++){const l=Ds*(d+1)/3,i=m.line(d),f=m.line(d,.014),r=m.line(d+1,.014);d<2&&o.horizontal([...i,...r.slice().reverse()],l),t.painted.seed=3171;for(let p=1;p<i.length;p++){const w=f[p],b=f[p-1],x=i[p],z=i[p-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),o.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),o.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,d<2)for(const p of[0,i.length-1]){const[w,b]=p===0?[i[p],r[p]]:[r[p],i[p]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,o.seed=s}function Dh(t){const o=new Pe,e=[],{thickness:n,coping:s}=Bc.face,c=Qa;for(const{kind:a,point:h,dx:u,dz:g,solid:m,cut:d}of tl){const l=(x,z,y,S,M,k,A)=>{const[T,I]=h((z+y)/2,(S+M)/2);x.obox(T,I,u,g,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of m){const y=x===0?x-.02:x,S=d&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,c-.005),a==="face"&&l(t.painted,y,S,-s.overhang,n,c-.005,c+s.height)}if(!d)continue;const{at:i,width:f,stair:r}=d,p=i+f,w=r.tread,b=c/r.risers;e.push(h(i),h(i,w),h(p,w),h(p)),l(t.stucco,i,p,0,w,-.06,b-.004),l(t.stucco,i,p,w,w+.04,b-.006,c-.004),o.horizontal([h(i),h(i,w),h(p,w),h(p)],b);for(const x of[0,w]){const z=x===0?b:c;l(t.painted,i,p,x-.004,x+.052,z-.018,z+.006)}for(const x of[i-n,p])l(t.stucco,x,x+n,n-.002,w,-.06,c-.005),l(t.painted,x,x+n,n,w,c-.005,c+s.height)}return o.horizontal(e,c),Ph(t,o),Gh(t,o),o}const nl=[0,.2,.7,.7],al=[.86,.2,1,.9],cl=[0,0,.7,.7];function dr(t,o,e){const{at:n,turn:s=0}=Oo.furniture.find(i=>i.id===t),c=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=s*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[g,m,d,l]=o;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${g},${m}),vec2(${d/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${c}),.015,.455);`).join(`
`)}
    }
  }`}function pr(t,o){const{at:e,turn:n=0}=Oo.furniture.find(h=>h.id===t),s=n*Math.PI/180,c=Math.cos(s),a=Math.sin(s);return`{
    vec2 q=mat2(${c},${a},${-a},${c})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Wh(){const{table:t,shade:o,grey:e,fire:n}=u1;return fe({key:"north-patio-stone",surface:b2+`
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
      ${G1.map(s=>s.slice(1).map((c,a)=>`{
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
  if(wn.y>.99 && abs(wp.y-${Ds.toFixed(3)})<.001 && wp.z>20.) {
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
  if(wn.y>.99 && abs(wp.y-${Qa.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${pr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${pr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${pr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Uo.toFixed(3)})<.001) {
    float contact=1.;
    ${dr("nw-terrace-table",nl,[[0,-.42]])}
    ${dr("nw-terrace-dining",al,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${dr("nw-terrace-bistro",cl,[[-.62,0],[.62,0]])}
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
}`})}function Lh(t,o,e){const n=t.painted;function s(f){const{at:r,turn:p=0}=Oo.furniture.find(M=>M.id===f),w=p*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,T,I,G){const P=r[0]+b*M+x*k,_=r[1]-x*M+b*k;if(n.obox(P,_,b,-x,A,T,o+I,o+G),I>0){const E=(L,R)=>[P+(L*b*A+R*x*T)/2,o+I,_+(R*b*T-L*x*A)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function y(M,k,A,T){for(const P of[-1,1]){for(const _ of[-1,1])z(M+P*(A/2-.048),k+_*(T/2-.048),.041,.041,0,.728);z(M,k+P*(T/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,T-.112,.667,.725)}const I=8,G=(A-.06)/I;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,T,.725,.755),z(M,k+P*(T/2-.015),A-.06,.03,.725,.755);for(let P=0;P<I;P++)z(M+(P-3.5)*G,k,G-.004,T-.06,.726,.754)}function S(M,k,A,T=!1){const I=(G,P,_,E,L,R)=>T?z(M+P*A,k+G,E,_,L,R):z(M+G,k+P*A,_,E,L,R);for(const G of[-1,1])I(G*.205,-.2,.03,.03,0,.42),I(G*.205,.2,.03,.03,0,.865);I(0,0,.46,.46,.42,.455);for(let G=0;G<5;G++){const P=.485+G*.08;I(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const c=s("nw-terrace-table");c.table(...nl),c.chair(0,-.42,-1);const[a,h]=Oo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const u=(f,r,p)=>{const w=f*Math.PI/8;return[a+p*Math.cos(w),o+r,h+p*Math.sin(w)]},g=f=>u(f,f%2?1.17:1.08,f%2?.117:.169),m=f=>u(f,2.2,f%2?.054:.08),d=f=>u(f,2.52,.032);for(let f=0;f<16;f++)e.quad(g(f),g(f+1),u(f+1,1.26,.02),u(f,1.26,.02)),e.quad(g(f),m(f),m(f+1),g(f+1)),e.quad(m(f),d(f),d(f+1),m(f+1));const l=s("nw-terrace-dining");l.table(...al);for(const f of[-1,1])for(const r of[-.25,.25])l.chair(.86+r,.2+f*.75,f);const i=s("nw-terrace-bistro");i.table(...cl);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const m1=29.04,kc=[1.3,2.2,4.7,5.6,6.5,7.4];function rl(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(Eo.gateway.opening[1]-.022),s=Math.cos(o),c=-t*Math.sin(o);return{a:e-.75*s,c:n-.75*c,da:s,dc:c}}function jh(t,o){if(t<-3.6&&Math.hypot(t+3.6,o-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,s,c,a)=>{const h=Math.max(n-t,0,t-s),u=Math.max(c-o,0,o-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c:s,da:c,dc:a}=rl(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*c+(o-s)*a));return Math.hypot(t-n-h*c,o-s-h*a)<.216}if(o<0)return e(.13,8.75,-1.33,-1.125);for(const n of kc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function Rh(t,o){const e=Math.abs(o);if(t<-.56||t>.25||e<te-.326||e>te+.53)return!1;const n=(c,a,h,u)=>{const g=Math.max(c-t,0,t-a),m=Math.max(h-e,0,e-u);return g*g+m*m<.2*.2},s=te+.3;return o<0?n(-.33,.048,te-.126,s+.028)||n(-.36,-.28,te-.05,s):n(-.317,.043,te-.123,s+.026)||n(-.329,-.317,1.622,s+.026)||n(-.332,.036,te-.097,s+.022)||n(-.344,-.332,1.622,s+.022)}const ia=Ge(Eo.lane.to,[Eo.lane.to[0]-Eo.lane.from[0],Eo.lane.to[1]-Eo.lane.from[1]]),il=.0101,Ns=.742,Fh=(t,o)=>dt(ia,-t+il*o,o);function Ch(t,o){if(Math.abs(t-ia.ox)>2.1||Math.abs(o-ia.oz)>2.1)return!1;const[e,n]=U0(ia,t,o),s=-e+il*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Nh(t){const s=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],c=m=>{const d=m+.175,l=-.544+m,i=[dt(W0,l,1.775-d)];for(let f=0;f<=40;f++){const r=f*Math.PI/40;i.push(dt(W0,-3.6-d*Math.sin(r),1.775-d*Math.cos(r)))}return i.push(dt(W0,l,1.775+d)),i},a=t.painted,h=a.seed;a.seed=3170;const u=s.map(([m])=>c(m));a.horizontal(u[0],s[0][1],!1);const g=(m,d)=>{const[l,i]=u[m][d];return[l,s[m][1],i]};for(let m=0;m<u[0].length;m++){const d=(m+1)%u[0].length;for(let l=1;l<s.length;l++)a.quad(g(l-1,m),g(l-1,d),g(l,d),g(l,m))}a.seed=h,t.coir.horizontal(u[u.length-1],s[s.length-1][1])}function Bh(t){const o=(e,n,s,c)=>{const a=c.map(([h,u])=>Fh(h,n*u));n<0&&a.reverse(),e.horizontal(a,s);for(let h=0;h<a.length;h++){const[u,g]=a[h],[m,d]=a[(h+1)%a.length];e.quad([u,-.012,g],[m,-.012,d],[m,s,d],[u,s,g])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,c=n?7.34:1.81,a=Ns,h=.886,u=h-.006,g=t.painted.seed;t.painted.seed=n?2800:2197,o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,c],[a,c]]),t.painted.seed=g,n?o(t.coir,e,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,c],[u,c]]):o(t.coir,e,.138,[[u,u],[s,u],[s,c],[u,c]])}}function Vh(t){const[,o,e]=Gs.find(h=>h.id==="cervantes").pts,n=Ge(o,[e[0]-o[0],e[1]-o[1]]),s=(h,u,g,m,d,l,i)=>{const[f,r,p,w]=Be(n,u,g,-d,-m),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(p,l),b(p,i),b(w,i)),h.quad(b(r,l),b(f,l),b(f,i),b(r,i)),h.horizontal([f,r,p,w],i)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Lo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Lo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[c,a]=dt(n,3.45,-1.385);t.coir.obox(c,a,n.ax,n.az,4.55,1.045,-.01,.138)}function $h(t){const o=new Pe,e=(c,a,h,u,g,m)=>{const[d,l]=dt(ia,-(c+a)/2,(h+u)/2);o.obox(d,l,ia.ax,ia.az,a-c,u-h,g,m)};o.seed=-1,e(.768,1.205,-Ns,Ns,-.006,.0015),o.seed=0,e(.9,1.06,-Ns,Ns,.0015,.003),o.seed=1,e(.9,.914,-Ns,Ns,.003,.006),e(1.046,1.06,-Ns,Ns,.003,.006);for(let c=0;c<=49;c++){const a=(c-24.5)*.03;e(.914,1.046,Math.max(-Ns,a-.008),Math.min(Ns,a+.008),.003,.006)}const n=fe({key:"elena-corner-drain",surface:`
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
}`}),s=new Te(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Lo(t,o,e,n,s,c,a){t.horizontal(Be(o,n,s,c,a),e,!1)}function Uh(t){const{from:o,to:e}=Eo.lane,n=Ge(o,[e[0]-o[0],e[1]-o[1]]),s=(z,y,S,M,k,A,T)=>{const[I,G]=dt(n,(y+S)/2,(M+k)/2);z.obox(I,G,n.ax,n.az,S-y,k-M,A,T)},c=(z,y,S,[M,k,A,T],[I,G,P,_])=>{s(z,M,k,A,T,y,S),M<I&&Lo(z,n,y,M,I,A,T),G<k&&Lo(z,n,y,G,k,A,T),A<P&&Lo(z,n,y,I,G,A,P),_<T&&Lo(z,n,y,I,G,_,T)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),c(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=Eo.gardenWindow,g=-1.5-u/2,m=-1.5+u/2,d=a+h;s(t.timberDark,19.675,19.715,g,m,a,d);for(let z=0;z<24;z++){const y=a+z*h/24;s(t.timberDark,19.713,19.73,g+.025,m-.025,y,y+h/24-.007),z>0&&Lo(t.timberDark,n,y,19.715,19.73,g+.025,m-.025)}s(t.painted,19.66,19.84,g-.045,m+.045,a-.075,a-.021),Lo(t.painted,n,a-.075,19.68,19.84,g-.045,m+.045),c(t.terra,a-.021,a+.005,[19.66,19.855,g-.053,m+.053],[19.66,19.84,g-.045,m+.045]);for(let z=0;z<=6;z++){const y=g+.02+z*(u-.04)/6;s(t.ironG,19.782,19.802,y-.009,y+.009,a,d)}for(const z of[a+.05,d-.055]){s(t.ironG,19.798,19.822,g,m,z,z+.023);for(const y of[g+.02,m-.02])s(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=dt(n,18.55,1.16),i=dt(n,19.55,.819),f=i[0]-l[0],r=i[1]-l[1],p=Math.hypot(f,r);t.painted.obox((l[0]+i[0])/2,(l[1]+i[1])/2,f/p,r/p,p,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(E,L,R)=>{const[D,j]=dt(n,19.952+E,L);return[D,R,j]},k=(E,L,R,D,j,F)=>{s(S,19.952+E,19.952+L,R,D,j,F),Lo(S,n,j,19.952+E,19.952+L,R,D)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(E,L,R)=>{for(let D=0;D<L.length;D++){const j=(D+1)%L.length;E.quad(L[D],L[j],R[j],R[D])}},T=new Mn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([E,L])=>new lt(0,L,E))),I=E=>{const L=T.getPoint(E),R=T.getTangent(E),D=(j,F)=>M(j,L.z-F*R.y,L.y+F*R.z);return[D(-.006,-.005),D(.006,-.005),D(.006,.005),D(-.006,.005)]};let G=I(0);S.quad(G[3],G[2],G[1],G[0]);for(let E=1;E<=54;E++){const L=I(E/54);A(S,G,L),G=L}S.quad(G[0],G[1],G[2],G[3]);const P=(E,L,R=0,D=.954)=>[M(R+E,D+E,L),M(R+E,D-E,L),M(R-E,D-E,L),M(R-E,D+E,L)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const E of[-1,1])for(const L of[-1,1])A(S,P(.007,2.069,.062*E,.954+.062*L),P(.007,2.305,.106*E,.954+.106*L));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const _=E=>{const L=([D,j])=>Array.from({length:10},(F,C)=>{const K=C*Math.PI/5;return M(D*Math.cos(K),.954-D*Math.sin(K),j)});let R=L(E[0]);for(const D of E.slice(1)){const j=L(D);A(S,R,j),R=j}S.horizontal(R.map(([D,,j])=>[D,j]),R[0][1])};_([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),_([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+i[0])/2+.15*n.cx,(l[1]+i[1])/2+.15*n.cz,f/p,r/p,p,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),c(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=m1,b=(z,y,S,M,k,A,T)=>s(z,w+y,w+S,M,k,A,T);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Lo(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Lo(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Lo(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Lo(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),c(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Lo(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Lo(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Lo(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),c(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Lo(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Lo(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=dt(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(T,I)=>{const G=S?20:1,P=(_,E)=>{const L=Math.PI*(4*_/G+E/2+.25);return x(y+.013*Math.cos(L),1.608+.013*Math.sin(L),T+(I-T)*_/G)};for(let _=0;_<G;_++)for(let E=0;E<4;E++)t.ironG.quad(P(_,E),P(_+1,E),P(_+1,E+1),P(_,E+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal(Be(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(T,I,G)=>{const P=Math.PI*T/8;return x(y+(.045+I)*Math.cos(P),G,1.59+(.069+I)*Math.sin(P))};for(let T=0;T<16;T++){for(const I of[1.598,1.618]){const G=I===1.618?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,.008,I),A(P,.008,I),A(P,-.008,I),A(G,-.008,I))}for(const I of[-.008,.008]){const G=I<0?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,I,1.618),A(P,I,1.618),A(P,I,1.598),A(G,I,1.598))}}}Nh(t),Bh(t),Vh(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Oh(t,o){const e=new Pe,n=(a,h,u,g,m,d)=>{const[l,i]=dt(o,m1+a,(u+g)/2);e.obox(l,i,o.ax,o.az,h,g-u,m,d)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=m1+a;h>1.404&&Lo(e,o,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const g=1.4595+.486*h+.0287*u,m=(l,i,f)=>{const[r,p]=dt(o,m1+a+l*.174,1.859+i);return[r,g+f,p]},d=(l,i,f,r)=>e.quad(m(1,l,i),m(-1,l,i),m(-1,f,r),m(1,f,r));d(0,0,0,.005),d(0,.005,.0025,.0075),d(.0025,.0075,.041,.025),d(.041,.0175,0,0)}}const s=fe({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${m1};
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
}`}),c=new Te(e.build(),s);c.name="elena-grille-shutter",c.castShadow=c.receiveShadow=!0,t.add(c)}function Hh(t,o){const{from:e,to:n}=Eo.lane,s=Ge(e,[n[0]-e[0],n[1]-e[1]]);Oh(t,s),$h(t);const c=(y,S,M)=>{const[k,A]=dt(s,y,S);return new lt(k,M,A)},a=Kt(2461),h=new Pe,u=[],g=[],m=new lt(0,1,0),d=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),T=new lt(-s.cx,0,-s.cz).cross(A).normalize(),I=A.clone().cross(T),G=(E,L,R)=>{const D=R*Math.PI/3;return E.clone().addScaledVector(T,L*Math.cos(D)).addScaledVector(I,L*Math.sin(D)).toArray()},P=y.clone().addScaledVector(A,-M*.55),_=S.clone().addScaledVector(A,k*.55);for(let E=0;E<6;E++)h.quad(G(P,M,E),G(P,M,E+1),G(_,k,E+1),G(_,k,E))},l=(y,S,M=!1)=>{d(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),T=k*2.4+a()*.5,I=new lt(Math.cos(T),a()-(M?.87:.53),Math.sin(T)).normalize(),G=new tn().setFromUnitVectors(m,I);G.multiply(new tn().setFromAxisAngle(m,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new wo().compose(A,G,new lt(P,P,P))),g.push((M?new S0(.046,.064,.031):new S0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},i=(y,S,M)=>{const k=new Mn(y),A=6*(y.length-1),T=k.getPoints(A),I=new lt(-s.cx,0,-s.cz),G=T.map((P,_)=>{const E=k.getTangent(_/A),L=I.clone().cross(E).normalize(),R=E.clone().cross(L),D=re.lerp(S,M,_/A)*(1+.06*Math.cos(1.2*_));return Array.from({length:10},(j,F)=>{const C=F*Math.PI/5+.016*_,K=D*(1+.09*Math.cos(3*C+.13*_));return P.clone().addScaledVector(L,K*Math.cos(C)).addScaledVector(R,K*Math.sin(C)).toArray()})});for(let P=1;P<G.length;P++){const _=G[P-1],E=G[P];for(let L=0;L<10;L++)h.quad(_[L],_[(L+1)%10],E[(L+1)%10],E[L])}for(const P of[0,A]){const _=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),E=h.vertex(T[P].toArray(),_,0,0),L=G[P].map(R=>h.vertex(R,_,R[0],R[2]));for(let R=0;R<10;R++){const D=(R+1)%10;h.tri(E,L[P?R:D],L[P?D:R])}}return T},f=c(28.264,1.861,.961),r=i([c(28.205,1.83,-.012),c(28.173,1.865,.445),c(28.249,1.84,.755),f,c(28.398,1.84,1.176),c(28.47,1.79,1.36),c(28.46,1.81,1.58),c(28.41,1.84,1.74),c(28.34,1.87,1.88)],.064,.026),p=[i([f,c(28.168,1.86,1.034),c(28.13,1.87,1.163),c(27.96,1.85,1.22),c(27.648,1.82,1.407)],.044,.019),i([r[24],c(28.413,1.78,1.239),c(28.352,1.73,1.368)],.022,.006),i([r[48],c(28.23,1.86,1.93),c(28.028,1.85,2.04),c(27.94,1.82,2.18),c(27.71,1.81,2.42)],.029,.012),i([r[43],c(28.43,1.78,1.96),c(28.39,1.76,2.11),c(28.32,1.79,2.32)],.019,.005),i([r[17],c(28.253,1.78,1.04),c(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=U0(s,M.x,M.z);l(y,c(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of p)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new lt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new lt(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=c(S,M,.15),A=c(S,M,.35+a()*.09);d(k,A,.016,.011);for(let T=0;T<11;T++){const I=T*2.4+a()*.3,G=c(S+.105*Math.cos(I),M+.15*Math.sin(I),.43+a()*.21);l(k.clone().lerp(A,.35+.065*T),G)}}for(const y of[r[13],r[16],r[36],r[47],p[0][16],p[0][21],p[0][24],p[1][12],p[2][14],p[2][22],p[3][14],p[4][10]])for(const S of[-.085,.093])w(y,new lt(.17*(a()-.5),.24*a()-.113,S));const b=new Fo;b.setAttribute("position",new Ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Zr(b,o.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,g[S])});const z=new Te(h.build(),_1(new S0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const Yh=new Set(Ln.map(t=>t.id)),Xh=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),ie=(t,o,e)=>[t,o,e],de=(t,o,e)=>new lt(t,o,e);function Kh(){const t=fe({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Ws(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Fs(t,o){return rs(t)>0===o?t:[...t].reverse()}function Zh(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],c=t[(e+2)%t.length],a=(s[0]-n[0])*(c[1]-s[1])-(s[1]-n[1])*(c[0]-s[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Hs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,St(e,n));return Number.isFinite(o)?o:-1}function Rt(t,o,e,n,s,c,a,h,u,g=h){if(c<=1e-4||a<=1e-4||u<=h)return;const m=-s,d=n,l=c*.5,i=a*.5,f=(y,S)=>[o+n*y+m*S,e+s*y+d*S],r=f(-l,-i),p=f(l,-i),w=f(l,i),b=f(-l,i),x=h-g,z=(y,S)=>t.quad(ie(y[0],h,y[1]),ie(S[0],h,S[1]),ie(S[0],u,S[1]),ie(y[0],u,y[1]),0,x);z(p,r),z(w,p),z(b,w),z(r,b),t.quad(ie(r[0],u,r[1]),ie(b[0],u,b[1]),ie(w[0],u,w[1]),ie(p[0],u,p[1])),t.quad(ie(p[0],h,p[1]),ie(w[0],h,w[1]),ie(b[0],h,b[1]),ie(r[0],h,r[1]))}function $e(t,o,e,n,s,c,a=s,h=c,u=Math.min(s,a),g=t,m=t){const d=e[0]-o[0],l=e[1]-o[1],i=Math.hypot(d,l);if(i<.01||c<=s||h<=a)return;const f=d/i,p=-(l/i)*n*.5,w=f*n*.5,b=[o[0]-p,o[1]-w],x=[o[0]+p,o[1]+w],z=[e[0]-p,e[1]-w],y=[e[0]+p,e[1]+w],S=s-u,M=a-u;g.quadUV(ie(z[0],a,z[1]),ie(b[0],s,b[1]),ie(b[0],c,b[1]),ie(z[0],h,z[1]),[0,M],[i,S],[i,c-u],[0,h-u]),m.quadUV(ie(x[0],s,x[1]),ie(y[0],a,y[1]),ie(y[0],h,y[1]),ie(x[0],c,x[1]),[0,S],[i,M],[i,h-u],[0,c-u]),t.quadUV(ie(b[0],s,b[1]),ie(x[0],s,x[1]),ie(x[0],c,x[1]),ie(b[0],c,b[1]),[0,S],[n,S],[n,c-u],[0,c-u]),t.quadUV(ie(y[0],a,y[1]),ie(z[0],a,z[1]),ie(z[0],h,z[1]),ie(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(ie(b[0],c,b[1]),ie(x[0],c,x[1]),ie(y[0],h,y[1]),ie(z[0],h,z[1])),t.quad(ie(z[0],a,z[1]),ie(y[0],a,y[1]),ie(x[0],s,x[1]),ie(b[0],s,b[1]))}function no(t,o,e,n,s,c=s,a=.08){const h=e[0]-o[0],u=e[1]-o[1],g=Math.hypot(h,u);if(g<.01)return;const m=h/g,d=u/g,l=-d,i=m,f=.02,r=[o[0]-m*f,o[1]-d*f],p=[e[0]+m*f,e[1]+d*f],w=n*.5,b=n*.34,x=a*.42;Za(t,[[ie(r[0]-l*w,s,r[1]-i*w),ie(r[0]-l*w,s+x,r[1]-i*w),ie(r[0]+l*w,s+x,r[1]+i*w),ie(r[0]+l*w,s,r[1]+i*w)],[ie(p[0]-l*w,c,p[1]-i*w),ie(p[0]-l*w,c+x,p[1]-i*w),ie(p[0]+l*w,c+x,p[1]+i*w),ie(p[0]+l*w,c,p[1]+i*w)]]),Za(t,[[ie(r[0]-l*w,s+x,r[1]-i*w),ie(r[0]-l*b,s+a,r[1]-i*b),ie(r[0]+l*b,s+a,r[1]+i*b),ie(r[0]+l*w,s+x,r[1]+i*w)],[ie(p[0]-l*w,c+x,p[1]-i*w),ie(p[0]-l*b,c+a,p[1]-i*b),ie(p[0]+l*b,c+a,p[1]+i*b),ie(p[0]+l*w,c+x,p[1]+i*w)]])}function is(t,o,e,n,s,c=[],a=n){const h=Ws(e),u=rs(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const g=u>0?h:[...h].reverse(),m=c.map(Ws).filter(i=>i.length>=3&&Math.abs(rs(i))>.05).map(i=>rs(i)<0?i:[...i].reverse());o.horizontal(g,s,!0,void 0,m),t.horizontal(g,n,!1,void 0,m);const d=n-a,l=(i,f)=>{const p=rs(i)>0===f?i:[...i].reverse();for(let w=0;w<p.length;w++){const b=p[w],x=p[(w+1)%p.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(ie(x[0],n,x[1]),ie(b[0],n,b[1]),ie(b[0],s,b[1]),ie(x[0],s,x[1]),0,d)}};l(g,!0);for(const i of m)l(i,!1)}function Jh(t,o,e,n,s=[]){const c=Ws(e);if(c.length<3||Math.abs(rs(c))<.25)return;const a=Fs(c,!0),h=s.map(Ws).filter(u=>u.length>=3&&Math.abs(rs(u))>.1).map(u=>Fs(u,!1));for(let u=0;u<a.length;u++){const g=a[u],m=a[(u+1)%a.length],d=m[0]-g[0],l=m[1]-g[1],i=Math.hypot(d,l);if(i<.1)continue;const f=l/i,r=-d/i,p=(g[0]+m[0])*.5+f*.06,w=(g[1]+m[1])*.5+r*.06;Rt(o,p,w,d/i,l/i,i+.16,.24,n-.06,n+.14)}if(h.length===0&&Zh(a)){const[u,g]=fa(a),m=n+.12,d=n+.72,l=a.map(([f,r])=>[xt(f,u,.34),xt(r,g,.34)]),i=a.map(([f,r])=>{const p=f-u,w=r-g,b=Math.hypot(p,w)||1;return[f+p/b*.14,r+w/b*.14]});for(let f=0;f<a.length;f++){const r=(f+1)%a.length;t.quad(ie(i[r][0],m,i[r][1]),ie(i[f][0],m,i[f][1]),ie(l[f][0],d,l[f][1]),ie(l[r][0],d,l[r][1]))}t.horizontal(l,d,!0)}else is(t,t,a,n+.02,n+.24,h)}function Ui(t,o,e,n,s,c,a,h,u,g,m,d=!0){const l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);Rt(l,e+a*.02,n+h*.02,s,c,g,.04,u+.04,u+m-.04),Rt(i,e+a*.032,n+h*.032,s,c,g+.06,.05,u,u+.05),Rt(i,e+a*.032,n+h*.032,s,c,g+.06,.05,u+m-.05,u+m);for(const r of[-.5,0,.5])Rt(i,e+s*(r*g)+a*.035,n+c*(r*g)+h*.035,s,c,.045,.05,u+.04,u+m-.04);if(Rt(f,e+a*.055,n+h*.055,s,c,g+.14,.11,u-.05,u+.01),d){const r=g*.44;for(const p of[-1,1]){const w=p*(g*.5+r*.5+.03);Rt(i,e+s*w+a*.04,n+c*w+h*.04,s,c,r,.04,u+.02,u+m-.02)}}}function la(t,o,e,n,s,c,a,h,u,g,m,d,l=.035){Rt(e(t),n+h*(l*.5),s+u*(l*.5),c,a,m+.05,l,g-d*.5-.025,g+d*.5+.025),Rt(e(o),n+h*(l+.012),s+u*(l+.012),c,a,m,.024,g-d*.5,g+d*.5)}function Po(t,o,e,n,s,c,a=s,h=c){const u=e[0]-o[0],g=e[1]-o[1],m=Math.hypot(u,g);if(m<.16)return;const d=c-.08,l=h-.08;if(d<=s+.05||l<=a+.05)return;const i=Math.min(.06,m*.15),f=u/m,r=g/m,p=[o[0]+f*i,o[1]+r*i],w=[e[0]-f*i,e[1]-r*i],b=Math.max(.02,n-.22);$e(t,p,w,b,s,d,a,l)}function Oi(t,o){const e=Ws(t),n=Math.abs(rs(e));if(e.length<3||n<1)return null;const s=Fs(e,!0),c=s.length,a=[];for(let u=0;u<c;u++){const g=s[(u-1+c)%c],m=s[u],d=s[(u+1)%c],l=m[0]-g[0],i=m[1]-g[1],f=Math.hypot(l,i),r=d[0]-m[0],p=d[1]-m[1],w=Math.hypot(r,p);if(f<1e-4||w<1e-4)return null;const b=-i/f,x=l/f,z=-p/w,y=r/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([m[0]+b*o,m[1]+x*o]);else{const A=S/k,T=M/k,I=A*b+T*x,G=Ao(o/Math.max(.35,I),o*.5,o*2.4);a.push([m[0]+A*G,m[1]+T*G])}}if(rs(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!lo(u[0],u[1],s))return null;return a}function ha(t,o,e,n,s=.14){const c=n-.08;if(c<=e+.1)return;const a=Oi(o,s)??Oi(o,s*.65);if(a){is(t,t,a,e,c);return}const h=Fs(Ws(o),!0);for(let u=0;u<h.length;u++){const g=h[u],m=h[(u+1)%h.length],d=m[0]-g[0],l=m[1]-g[1],i=Math.hypot(d,l);if(i<.6)continue;const f=-l/i,r=d/i,p=d/i,w=l/i,b=[g[0]+p*.2+f*s,g[1]+w*.2+r*s],x=[m[0]-p*.2+f*s,m[1]-w*.2+r*s];lo((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&$e(t,b,x,.04,e,c)}}function Qh(t,o,e,n,s,c,a,h){const u=Math.hypot(n,s)||1,g=n/u,d=s/u,l=-g,i=a*.5,f=h*.5,r=ie(o-d*i,c-f,e-l*i),p=ie(o+d*i,c-f,e+l*i),w=ie(o+d*i,c+f,e+l*i),b=ie(o-d*i,c+f,e-l*i);t.quadUV(r,p,w,b,[0,0],[1,0],[1,1],[0,1])}function yn(t,o,e,n,s,c,a,h,u,g,m=.024,d,l=.025){const i=Math.hypot(c,a)||1,f=c/i,r=a/i,p=r,w=-f;if(d){const b=Math.max(.014,m-.004);Rt(o(d),n+f*(b*.5+.002),s+r*(b*.5+.002),p,w,u+l*2,b,h-g*.5-l,h+g*.5+l)}Qh(o(t.sign(e)),n+f*m,s+r*m,f,r,h,u,g)}function tf(t,o,e,n,s,c,a){const h=Math.hypot(s,c)||1,u=s/h,g=c/h,m=-g,d=u,l=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const r of[-.72,.72]){const p=e+m*r,w=n+d*r;Rt(l,p+u*.2,w+g*.2,m,d,.055,.06,a-.06,a+.44),Rt(l,p-u*.22,w-g*.22,m,d,.055,.06,a-.06,a+.44),Rt(l,p-u*.01,w-g*.01,m,d,.05,.48,a+.41,a+.46),Rt(l,p+u*.02,w+g*.02,m,d,.045,.42,a+.61,a+.65),Rt(l,p+u*.2,w+g*.2,m,d,.045,.045,a+.44,a+.63),c0(l,de(p-u*.22,a+.42,w-g*.22),de(p-u*.31,a+.86,w-g*.31),.022,.018,6)}Rt(l,e,n,m,d,f-.16,.04,a+.38,a+.42);for(const r of[.18,.06,-.06,-.18])Rt(i,e+u*r,n+g*r,m,d,f,.085,a+.44,a+.475);for(const[r,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])Rt(i,e+u*r,n+g*r,m,d,f,.045,a+p-.04,a+p+.04)}function Hi(t,o,e,n,s,c,a=1.36,h=1.02,u=1.32){const g=o(t.greyBin),m=o(t.base.ironBlack),d=o(t.base.steel),l=St(e,n),i=-c,f=s,r=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+s*b+i*x,y=n+c*b+f*x;Rt(m,z,y,s,c,.18,.08,l-.01,l+r*2)}const p=l+r*1.8,w=l+u-.14;Rt(g,e,n,s,c,a,h,p,w,l),Rt(g,e,n,s,c,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])Rt(g,e+s*b,n+c*b,s,c,.06,h+.05,p+.08,w-.08,l);Rt(m,e,n,s,c,a+.04,h+.04,w+.02,w+.12),Rt(m,e,n,s,c,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])Rt(d,e+s*(b*(a*.5+.05)),n+c*(b*(a*.5+.05)),s,c,.08,.08,w-.24,w-.16)}function ef(t,o,e,n,s,c,a,h,u,g,m){const d=o(t.plaster),l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),r=g*.5,p=u+m-r,w=10;for(let x=0;x<w;x++){const z=-r+g*x/w,y=-r+g*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,r*r-S*S)),k=y-z+.004;Rt(l,e+s*S+a*.02,n+c*S+h*.02,s,c,k,.04,u+.03,p+M);const A=r+.07,T=Math.sqrt(Math.max(0,A*A-S*S));Rt(d,e+s*S+a*.04,n+c*S+h*.04,s,c,k+.01,.06,p+M,p+T)}Rt(d,e+a*.06,n+h*.06,s,c,g+.2,.12,u-.07,u+.02);for(const x of[-1,1])Rt(i,e+s*(x*(r+.02))+a*.03,n+c*(x*(r+.02))+h*.03,s,c,.05,.05,u,p);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*r,y=p+Math.sqrt(Math.max(0,r*r-z*z))-.02;c0(f,de(e+s*z+a*b,u+.01,n+c*z+h*b),de(e+s*z+a*b,y,n+c*z+h*b),.012,.012,6)}for(const x of[u+.35,p])c0(f,de(e-s*r+a*b,x,n-c*r+h*b),de(e+s*r+a*b,x,n+c*r+h*b),.012,.012,6)}function Ta(t,o,e,n,s,c,a,h,u,g,m,d=.22){const l=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),r=o(t.base.timberDark),p=g*.5,w=Math.min(p,m*d),b=u+m-w,x=10;for(let z=0;z<x;z++){const y=-p+g*z/x,S=-p+g*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/p,T=b+w*Math.sqrt(Math.max(0,1-A*A));Rt(f,e+s*M+a*.018,n+c*M+h*.018,s,c,k,.036,u+.02,T),Rt(i,e+s*M+a*.032,n+c*M+h*.032,s,c,k,.022,u+.05,T-.03);const I=p+.08,G=M/I,P=b+(w+.08)*Math.sqrt(Math.max(0,1-G*G));Rt(l,e+s*M+a*.048,n+c*M+h*.048,s,c,k+.012,.08,T,P)}for(const z of[-1,1])Rt(l,e+s*(z*(p+.045))+a*.042,n+c*(z*(p+.045))+h*.042,s,c,.09,.075,u,b+.02),Rt(r,e+s*(z*(p-.02))+a*.038,n+c*(z*(p-.02))+h*.038,s,c,.036,.035,u+.03,b);Rt(r,e+a*.04,n+h*.04,s,c,.036,.035,u+.03,u+m-.04),Rt(l,e+a*.06,n+h*.06,s,c,g+.2,.12,u-.055,u+.015),Rt(f,e+a*.04,n+h*.04,s,c,g+.14,.04,u-.075,u-.055)}function of(t,o,e){const n=o(t.plaster),s=o(t.base.ironBlack),c=o(t.base.steel),[a,h]=ls.wall.points,u=ks(ls.wall.top),g=.26,m=Math.max(1,Math.round(z2/12));for(let r=0;r<m;r++){const p=r/m,w=(r+1)/m,b=[xt(a[0],h[0],p),xt(a[1],h[1],p)],x=[xt(a[0],h[0],w),xt(a[1],h[1],w)],z=St(b[0],b[1]),y=St(x[0],x[1]),S=Math.min(z,y);$e(e,b,x,g,z-.3,u,y-.3,u,S),no(e,b,x,g+.08,u,u,.09),Po(n,b,x,g,z-.3,u,y-.3,u)}const d=ys.ax,l=ys.az,i=-ys.cx,f=-ys.cz;for(const r of[-2.5,-3.25,-4,-4.75,-5.5]){const[p,w]=go(r,g*.5),x=St(p,w)+.16,z=.24;Rt(e,p+i*.01,w+f*.01,d,l,z+.07,.03,x-.035,x+z+.035),Rt(s,p+i*.022,w+f*.022,d,l,z,.024,x,x+z);for(const y of[.33,.67])Rt(c,p+i*.034,w+f*.034,d,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function sf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=ls.gatehouse.ring,[a,h]=fa(c),u=St(a,h),g=Hs(c),m=u+ls.gatehouse.height;is(e,e,c,g-.3,m,[],u),ha(n,c,g-.3,m,.14);const d=Fs(Ws(c),!0);for(let l=0;l<d.length;l++){const i=d[l],f=d[(l+1)%d.length],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=p/w,x=-r/w;Rt(s,(i[0]+f[0])*.5+b*.05,(i[1]+f[1])*.5+x*.05,r/w,p/w,w+.16,.16,m-.14,m-.03),no(e,i,f,.3,m,m,.1)}for(const l of Ss.windows){const i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=xt(i[0],f[0],l.along),M=xt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),ef(t,o,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=Ss.plaque,i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=xt(i[0],f[0],l.along),M=xt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),la(t.base.ceramicWhite,t.base.ceramicBlue,o,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of Ss.wings){const i=l.from,f=l.to,r=St(i[0],i[1]),p=St(f[0],f[1]);$e(e,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1],Math.min(r,p)),no(e,i,f,l.thickness+.06,r+l.heights[0],p+l.heights[1],.07),Po(n,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1])}{const[l,i]=Ss.plinth.at,[f,r]=Ss.plinth.face,p=Math.hypot(f,r)||1,w=f/p,b=r/p,x=-b,z=w,y=St(l,i),S=Ss.plinth.width,M=Ss.plinth.height,k=Ss.plinth.depth;Rt(e,l,i,x,z,S,k,y-.3,y+M,y),Rt(n,l,i,x,z,S-.16,k-.16,y-.3,y+M-.06,y),Rt(e,l,i,x,z,S+.08,k+.08,y+M,y+M+.06,y),yn(t,o,"picasso",l+w*(k*.5),i+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=Ss.pillar,[i,f]=[-111.8,-64.1],[r,p]=l.face,w=Math.hypot(r,p)||1,b=r/w,x=p/w,z=-x,y=b,S=St(i,f)+.22,M=.38,k=1.55;Rt(n,i,f,z,y,M,M,S-.5,S+k,S),Rt(n,i,f,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=i+b*(M*.5),T=f+x*(M*.5);la(t.base.ironBlack,t.base.ceramicWhite,o,A,T,z,y,b,x,S+k*.68,M*.72,.22,.018),la(t.base.ceramicWhite,t.disabledBlue,o,A,T,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<l.length;G++){const P=l[G],_=l[G+1],E=St(P[0],P[1]),L=St(_[0],_[1]),R=E+2.05,D=L+2.05;$e(e,P,_,.26,E-.35,R,L-.35,D,Math.min(E,L)),no(e,P,_,.32,R,D,.07),Po(n,P,_,.26,E-.35,R,L-.35,D)}const i=Ss.juanGrisMouth,[f,r]=i.plaque.face,p=-r,w=f,[b,x]=i.plaque.at,z=St(b,x);yn(t,o,"juangris",b+f*.13,x+r*.13,f,r,z+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=i.planter.at,M=St(y,S);Rt(e,y,S,p,w,i.planter.width,i.planter.depth,M-.25,M+i.planter.height,M),Rt(o(t.base.soil),y,S,p,w,i.planter.width-.14,i.planter.depth-.14,M+i.planter.height-.04,M+i.planter.height+.02);const[k,A]=i.cctv.at,T=St(k,A),I=o(t.base.steel);c0(I,de(k,T-.2,A),de(k,T+i.cctv.poleHeight+.6,A),.025,.022,8),Rt(o(t.base.painted),k+f*.1,A+r*.1,p,w,.14,.16,T+i.cctv.poleHeight+.48,T+i.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],r=.918,p=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(rt,gt)=>[f[0]+r*rt+w*gt,f[1]+p*rt+b*gt],S=y(4,4.4),M=y(30.5,4.4),k=St(S[0],S[1]),A=St(M[0],M[1]);$e(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),no(e,S,M,.32,k+1.25,A+1.25,.06),Po(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const T=y(17.5,11.05),I=St(T[0],T[1]),G=24,P=8.5,_=7.4;Rt(e,T[0],T[1],r,p,G,P,I-1,I+_,I),Rt(n,T[0],T[1],r,p,G-.32,P-.32,I-1,I+_-.1,I);const E=y(17.5-G*.5,6.8),L=y(17.5+G*.5,6.8),R=y(17.5-G*.5,15.3),D=y(17.5+G*.5,15.3),j=I+_+.42;for(const[rt,gt]of[[E,L],[L,D],[D,R],[R,E]])$e(e,rt,gt,.3,I+_-.05,j),no(e,rt,gt,.38,j,j,.07);const F=y(25.2,11.4),C=_+1.35;Rt(e,F[0],F[1],r,p,7.2,7.6,I+_-.2,I+C,I),Rt(e,F[0],F[1],r,p,7.46,7.86,I+C,I+C+.08,I);const K=y(22.6,6.8),nt=St(K[0],K[1]);Rt(l,K[0]+x*.03,K[1]+z*.03,r,p,2.35,.08,nt-.05,nt+2.55),Rt(e,K[0]+x*.08,K[1]+z*.08,r,p,2.65,.14,nt+2.55,nt+2.75),Rt(l,K[0]+x*.03,K[1]+z*.03,r,p,1.85,.08,nt+3.45,nt+5.75),Rt(i,K[0]+x*.05,K[1]+z*.05,r,p,1.68,.04,nt+3.5,nt+5.68),Rt(e,K[0]+x*.34,K[1]+z*.34,r,p,2.25,.68,nt+3.28,nt+3.45);const X=[K[0]-r*1.05+x*.62,K[1]-p*1.05+z*.62],it=[K[0]+r*1.05+x*.62,K[1]+p*1.05+z*.62];c0(l,de(X[0],nt+4.42,X[1]),de(it[0],nt+4.42,it[1]),.022,.022,6);for(let rt=0;rt<=6;rt++){const gt=rt/6,Lt=xt(X[0],it[0],gt),Yt=xt(X[1],it[1],gt);c0(l,de(Lt,nt+3.45,Yt),de(Lt,nt+4.42,Yt),.012,.012,5)}for(const rt of[10.5,16.5]){const gt=y(rt,6.8);Ta(t,o,gt[0],gt[1],r,p,x,z,I+4.15,1.25,1.35,.16)}}}function nf(t,o,e){const n=o(t.plaster),s=o(t.binDado),c=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.steel),m=o(t.base.lifeRing),d=o(t.base.glass),l=o(t.base.painted),i=Mo.binYard,f=i.front[0],r=i.front[1],p=i.northEnd[1],w=i.southEnd[1],b=i.roadFace[0],x=i.roadFace[1],z=St((f[0]+r[0])*.5,(f[1]+r[1])*.5),y=z+2.65,S=i.thickness;is(c,c,[f,r,p,b,x],z-.3,z+.02,[],z);{const[A,T]=go(-11,-1.6),[I,G]=go(-3,-1.6);$e(u,[A,T],[I,G],.12,z-.02,z+.03)}const k=(A,T,I)=>{const G=Math.hypot(T[0]-A[0],T[1]-A[1])||1;return[A[0]+(T[0]-A[0])*I/G,A[1]+(T[1]-A[1])*I/G]};{const A=Math.hypot(r[0]-f[0],r[1]-f[1]),T=(r[0]-f[0])/A,I=(r[1]-f[1])/A,G=I,P=-T,_=i.doorway.at-i.doorway.width*.5,E=i.doorway.at+i.doorway.width*.5,L=z+i.doorway.height,R=k(f,r,_),D=k(f,r,E);$e(e,f,R,S,z-.3,y,z-.3,y,z,e,s),$e(e,D,r,S,z-.3,y,z-.3,y,z,e,s),$e(e,R,D,S,L,y,L,y,z,e,s),no(e,f,r,S+.06,y,y,.07),Po(n,f,R,S,z-.3,y),Po(n,D,r,S,z-.3,y),Po(n,R,D,S,L,y);const j=k(f,r,i.doorway.at);Rt(u,j[0],j[1],T,I,i.doorway.width,.08,z-.05,L);for(const C of[-1,1]){const K=C*(i.doorway.width*.25);Rt(a,j[0]+T*K+G*.03,j[1]+I*K+P*.03,T,I,i.doorway.width*.48,.05,z+.02,L-.02),Rt(g,j[0]+T*(C*.08)+G*.065,j[1]+I*(C*.08)+P*.065,T,I,.025,.035,z+.95,z+1.15)}const F=(C,K)=>{const[nt,X]=k(f,r,C);return[nt+G*(S*.5),X+P*(S*.5),z+K]};{const[C,K,nt]=F(5.5,1.93);yn(t,o,"rubbish",C,K,G,P,nt,.72,.92,.026,t.base.steel,.018)}{const[C,K,nt]=F(7.6,1.69);yn(t,o,"moto-p",C,K,G,P,nt,.54,.54,.022,t.base.ceramicWhite,.008)}{const[C,K,nt]=F(8.9,1.28);Rt(m,C+G*.09,K+P*.09,T,I,.37,.18,nt-.38,nt+.38),Rt(d,C+G*.185,K+P*.185,T,I,.16,.02,nt+.04,nt+.24);const[X,it,rt]=F(8.95,2.06);yn(t,o,"extintor",X,it,G,P,rt,.26,.34,.022,t.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[K,nt]=k(f,r,C),X=St(K,nt),it=.76,rt=.16,gt=K+G*(S*.5),Lt=nt+P*(S*.5);Rt(u,gt+G*.009,Lt+P*.009,T,I,it,.02,X+.005,X+rt),Rt(e,gt+G*.02,Lt+P*.02,T,I,it+.16,.032,X+rt,X+rt+.04);for(const Yt of[-1,1])Rt(e,gt+T*(Yt*(it*.5+.045))+G*.02,Lt+I*(Yt*(it*.5+.045))+P*.02,T,I,.09,.032,X-.02,X+rt+.04)}{const[C,K,nt]=F(3.24,1.97);Rt(l,C+G*.06,K+P*.06,T,I,.3,.12,nt-.23,nt+.23),Rt(m,C+G*.115,K+P*.115,T,I,.2,.02,nt-.15,nt+.15)}{const[C,K]=k(f,r,9.1);Rt(e,C+G*(S*.5+.25),K+P*(S*.5+.25),T,I,1,.5,z-.25,z+.45,z),Rt(o(t.base.soil),C+G*(S*.5+.25),K+P*(S*.5+.25),T,I,.86,.36,z+.41,z+.46)}}{const A=Math.min(St(r[0],r[1]),St(p[0],p[1]));$e(e,r,p,S,A-.3,y,A-.3,y,z,e,s),no(e,r,p,S+.06,y,y,.07),Po(n,r,p,S,A-.3,y)}{const A=St(f[0],f[1]),T=St(w[0],w[1]);$e(e,f,w,S,A-.3,y,T-.3,y,z,s,e),no(e,f,w,S+.06,y,y,.07),Po(n,f,w,S,A-.3,y,T-.3,y)}{const A=b[0]-p[0],T=b[1]-p[1],I=Math.hypot(A,T),G=A/I,P=T/I,_=-P,E=G,L=[p[0]+_*.16,p[1]+E*.16],R=[b[0]+_*.16,b[1]+E*.16];$e(s,L,R,.06,z-.05,Math.min(y,ks(ls.wall.top)),z-.05,Math.min(y,ks(ls.wall.top)),z,s,s);const[D,j]=go(-.75,-.2);la(t.base.ironBlack,t.base.ceramicWhite,o,D,j,G,P,_,E,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),T=(x[0]-b[0])/A,I=(x[1]-b[1])/A,G=I,P=-T,_=Math.min(St(b[0],b[1]),St(x[0],x[1])),E=i.streetDoor,L=Math.max(.02,E.at-E.width*.5),R=Math.min(A-.02,E.at+E.width*.5),D=k(b,x,L),j=k(b,x,R),F=_+E.height;L>.05&&($e(e,b,D,S,_-.3,y,_-.3,y,z,e,s),Po(n,b,D,S,_-.3,y)),A-R>.05&&($e(e,j,x,S,_-.3,y,_-.3,y,z,e,s),Po(n,j,x,S,_-.3,y)),$e(e,D,j,S,F,y,F,y,z,e,s),no(e,b,x,S+.06,y,y,.07),Po(n,D,j,S,F,y);const C=k(b,x,E.at);Rt(u,C[0],C[1],T,I,E.width,.08,_-.05,F),Rt(a,C[0]+G*(S*.5+.04),C[1]+P*(S*.5+.04),T,I,E.width+.1,.06,_+.02,F+.02);for(let it=-3;it<=3;it++){const rt=it*(E.width/7);Rt(h,C[0]+T*rt+G*(S*.5+.075),C[1]+I*rt+P*(S*.5+.075),T,I,.03,.018,_+.04,F)}const K=[b[0]-T*1.65+G*(S*.5+.09),b[1]-I*1.65+P*(S*.5+.09)],nt=[x[0]-T*.35+G*(S*.5+.09),x[1]-I*.35+P*(S*.5+.09)];$e(u,K,nt,.14,F+.02,F+.14);for(const it of[-.52,.52])Rt(g,C[0]+T*it+G*(S*.5+.08),C[1]+I*it+P*(S*.5+.08),T,I,.09,.08,F-.04,F+.09);const X=k(b,x,1.9);Rt(l,X[0]+G*(S*.5+.04),X[1]+P*(S*.5+.04),T,I,.14,.08,_+1.15,_+1.38),Rt(u,X[0]+G*(S*.5+.07),X[1]+P*(S*.5+.07),T,I,.16,.14,_+2.38,_+2.52)}{const A=f,T=[-41.6,30.35],I=St(A[0],A[1]),G=St(T[0],T[1]),P=2.05,_=1.55;$e(e,A,T,.24,I-.3,I+P,G-.3,G+_,Math.min(I,G)),no(e,A,T,.3,I+P,G+_,.07),Po(n,A,T,.24,I-.3,I+P,G-.3,G+_);const E=T[0]-A[0],L=T[1]-A[1],R=Math.hypot(E,L),D=E/R,j=L/R,F=-j,C=D,K=o(t.base.pot),nt=o(t.base.soil),X=o(t.leaf);X.seed=.65;for(let it=0;it<5;it++){const rt=.14+it*.18,gt=xt(A[0],T[0],rt)+F*.2,Lt=xt(A[1],T[1],rt)+C*.2,Nt=St(gt,Lt)+1.05+it%2*.26;Rt(K,gt,Lt,D,j,.2,.16,Nt-.16,Nt-.04),Rt(K,gt,Lt,D,j,.26,.2,Nt-.04,Nt+.06),Rt(nt,gt,Lt,D,j,.21,.15,Nt+.04,Nt+.08),Rt(X,gt+F*.02,Lt+C*.02,D,j,.24,.18,Nt+.07,Nt+.24)}}}function af(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),u=o(t.greyBin),g=o(t.base.steel),m=o(t.base.timberDark),d=o(t.base.timberBench),l=o(t.base.painted),i=Mo.recess.points,f=ks(Mo.recess.top);for(let r=0;r+1<i.length;r++){const p=i[r],w=i[r+1],b=St(p[0],p[1]),x=St(w[0],w[1]);$e(e,p,w,Mo.recess.thickness,b-.3,f,x-.3,f,Math.min(b,x)),no(e,p,w,Mo.recess.thickness+.06,f,f,.07),Po(n,p,w,Mo.recess.thickness,b-.3,f,x-.3,f)}{const r=i[0],p=i[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[r[0]+z*.65+S*.34,r[1]+y*.65+M*.34],A=[p[0]-z*.75+S*.34,p[1]-y*.75+M*.34],T=St(k[0],k[1])+.12,I=St(A[0],A[1])+.12,G=.44;$e(e,k,A,.42,T-.3,T+G,I-.3,I+G,Math.min(T,I)),no(e,k,A,.5,T+G,I+G,.07),Po(n,k,A,.42,T-.3,T+G,I-.3,I+G);for(const P of[.16,.22]){const _=r[0]+z*.155+S*P,E=r[1]+y*.155+M*P;c0(l,de(_,T-.1,E),de(_,f-.04,E),.02,.02,8)}}{const r=Mo.buildings[0],p=r.ring,w=ks(r.top),b=Hs(p),[x,z]=fa(p),y=St(x,z)+.12;is(n,n,p,b-.3,w,[],y);const S=Fs(Ws(p),!0),M=S.map(([rt,gt])=>{const Lt=rt-x,Yt=gt-z,Nt=Math.hypot(Lt,Yt)||1;return[rt+Lt/Nt*.18,gt+Yt/Nt*.18]}),k=S.map(([rt,gt])=>[xt(rt,x,.32),xt(gt,z,.32)]);is(s,s,M,w-.06,w+.05);for(let rt=0;rt<M.length;rt++){const gt=(rt+1)%M.length;s.quad(ie(M[gt][0],w+.05,M[gt][1]),ie(M[rt][0],w+.05,M[rt][1]),ie(k[rt][0],w+.24,k[rt][1]),ie(k[gt][0],w+.24,k[gt][1]))}s.horizontal(k,w+.24,!0);const A=p[3],T=p[2],I=T[0]-A[0],G=T[1]-A[1],P=Math.hypot(I,G),_=I/P,E=G/P,L=E,R=-_,D=Math.min(St(A[0],A[1]),St(T[0],T[1]))+.12,j=(rt,gt,Lt,Yt)=>{const Nt=A[0]+_*rt,Jt=A[1]+E*rt,a0=Math.min(D+Lt,w-.16);Rt(a,Nt+L*.02,Jt+R*.02,_,E,gt+.08,.05,D,a0+.04,D),Rt(c,Nt+L*.036,Jt+R*.036,_,E,gt,.04,D+.02,a0,D),Yt&&Rt(a,Nt+L*.058,Jt+R*.058,_,E,.03,.02,D+.02,a0),la(t.base.ironBlack,t.yellowBin,o,Nt+_*(gt*.26)+L*.055,Jt+E*(gt*.26)+R*.055,_,E,L,R,(D+a0)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const F=p[0],C=p[1],K=1.15,nt=8,X=[.06,.35,.65,.94],it=[];for(const rt of X){const gt=[xt(A[0],T[0],rt),xt(A[1],T[1],rt)],Lt=[xt(F[0],C[0],rt),xt(F[1],C[1],rt)],Yt=[];for(let Nt=0;Nt<=nt;Nt++){const Jt=Nt/nt,a0=w+.1+Math.sin(Jt*Math.PI)*K;Yt.push(de(xt(gt[0],Lt[0],Jt),a0,xt(gt[1],Lt[1],Jt)))}it.push(Yt);for(let Nt=0;Nt<nt;Nt++)c0(h,Yt[Nt],Yt[Nt+1],.018,.018,6)}for(let rt=1;rt<nt;rt++)for(let gt=0;gt+1<it.length;gt++)c0(h,it[gt][rt],it[gt+1][rt],.01,.01,5)}{const[r,p]=Mo.serviceGate.points,w=Math.min(St(r[0],r[1]),St(p[0],p[1]))+.12,b=w+Mo.serviceGate.height,x=p[0]-r[0],z=p[1]-r[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=(r[0]+p[0])*.5,I=(r[1]+p[1])*.5;Rt(u,T,I,S,M,y,.08,w-.2,b),Rt(a,T+k*.045,I+A*.045,S,M,.035,.025,w,b),Rt(g,T+k*.045,I+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const r=Mo.buildings[1],p=r.ring,w=ks(r.top),b=Hs(p),[x,z]=fa(p),y=St(x,z)+.12;is(n,n,p,b-.3,w,[],y);const S=Fs(Ws(p),!0);for(let D=0;D<S.length;D++)no(n,S[D],S[(D+1)%S.length],.24,w,w,.06);const M=p[3],k=p[2],A=k[0]-M[0],T=k[1]-M[1],I=Math.hypot(A,T),G=A/I,P=T/I,_=P,E=-G,L=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;Rt(a,L+_*.02,R+E*.02,G,P,.86,.04,y+.4,w-.25),Rt(u,L+_*.036,R+E*.036,G,P,.78,.03,y+.44,w-.29)}{const[r,p]=Mo.slattedGate.points,w=St(r[0],r[1]),b=St(p[0],p[1]),x=Mo.slattedGate.height,z=p[0]-r[0],y=p[1]-r[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,T=-M;$e(m,r,p,.08,w-.3,w+x,b-.3,b+x);const I=4;for(let P=0;P<=I;P++){const _=P/I,E=xt(r[0],p[0],_),L=xt(r[1],p[1],_),R=xt(w,b,_);Rt(a,E,L,M,k,.09,.14,R-.3,R+x+.04)}const G=15;for(let P=0;P<G;P++){const _=.12+P/G*(x-.2),E=[r[0]+A*.055,r[1]+T*.055],L=[p[0]+A*.055,p[1]+T*.055];$e(d,E,L,.03,w+_,w+_+.09,b+_,b+_+.09)}}}function cf(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),u=o(t.base.ironBlack),g=o(t.base.ironGreen),m=o(t.base.steel),d=o(t.base.glass),l=o(t.base.timberDark),i=o(t.breezeBlock),f=Hr.buildings,r=y=>f.find(S=>S.id===y),p=Mo.hotelWing.ring,w=ks(Mo.hotelWing.top),b=Hs(p);is(e,s,p,b-.35,w,[],b),ha(n,p,b-.35,w,.14);{const y=p[2],S=p[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),T=M/A,I=k/A,G=-I,P=T;Rt(c,(y[0]+S[0])*.5+G*.08,(y[1]+S[1])*.5+P*.08,T,I,A+.2,.24,w-.14,w+.08);{const R=[y[0]+T*6+G*.14,y[1]+I*6+P*.14],D=[y[0]+T*27+G*.14,y[1]+I*27+P*.14],j=St(R[0],R[1]),F=St(D[0],D[1]);$e(a,R,D,.26,j-.3,j+.72,F-.3,F+.72,Math.min(j,F)),no(h,R,D,.32,j+.72,F+.72,.05)}const _=Hc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,D]=_.points,j=St(R[0],R[1]),F=St(D[0],D[1]);$e(a,R,D,.24,j-.3,j+_.height,F-.3,F+_.height,Math.min(j,F)),no(h,R,D,.3,j+_.height,F+_.height,.05)}{const R=Hc.ramp.ring,D=Hs(R),j=D+Hc.ramp.rise,F=R[0],C=R[1],K=R[3],nt=4;for(let rt=0;rt<nt;rt++){const gt=rt/nt,Lt=(rt+1)/nt,Yt=xt(D+.16,j,Lt),Nt=[xt(F[0],C[0],gt),xt(F[1],C[1],gt)],Jt=[xt(F[0],C[0],Lt),xt(F[1],C[1],Lt)],a0=[xt(K[0],R[2][0],Lt),xt(K[1],R[2][1],Lt)],r0=[xt(K[0],R[2][0],gt),xt(K[1],R[2][1],gt)];Qo(h,[ie(Nt[0],Yt,Nt[1]),ie(r0[0],Yt,r0[1]),ie(a0[0],Yt,a0[1]),ie(Jt[0],Yt,Jt[1])],0,D-.25)}const X=de(F[0],D+.96,F[1]),it=de(C[0],j+.96,C[1]);c0(u,X,it,.02,.02,8),c0(u,de(F[0],D+.52,F[1]),de(C[0],j+.52,C[1]),.014,.014,6);for(let rt=0;rt<=3;rt++){const gt=rt/3,Lt=xt(F[0],C[0],gt),Yt=xt(F[1],C[1],gt),Nt=xt(D,j,gt);c0(u,de(Lt,Nt-.1,Yt),de(Lt,Nt+.96,Yt),.018,.018,6)}}const E=P,L=-G;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=y[0]+T*R,j=y[1]+I*R,F=w-1.06,C=1.65,K=1.1,nt=C*.5,X=K*.5;Rt(e,D+G*.032,j+P*.032,T,I,C+.14,.06,F+X,F+X+.055),Rt(e,D+G*.032,j+P*.032,T,I,C+.14,.06,F-X-.055,F-X);for(const gt of[-1,1])Rt(e,D+T*(gt*(nt+.035))+G*.032,j+I*(gt*(nt+.035))+P*.032,T,I,.07,.06,F-X,F+X);const it=D+G*.024,rt=j+P*.024;i.quadUV(ie(it-E*nt,F-X,rt-L*nt),ie(it+E*nt,F-X,rt+L*nt),ie(it+E*nt,F+X,rt+L*nt),ie(it-E*nt,F+X,rt-L*nt),[0,0],[C,0],[C,K],[0,K])}{const j=St(-18.6,36.2),F=5.25;Rt(h,-18.6,36.2,T,I,.34,.34,j-.2,j+.18),c0(g,de(-18.6,j+.14,36.2),de(-18.6,j+1.4,36.2),.07,.056,8),c0(m,de(-18.6,j+1.38,36.2),de(-18.6,j+F,36.2),.054,.038,8);const C=de(-18.6+G*.85,j+F+.24,36.2+P*.85);c0(m,de(-18.6,j+F-.06,36.2),C,.024,.018,6),Rt(u,C.x+G*.14,C.z+P*.14,T,I,.22,.36,C.y-.04,C.y+.06),Rt(o(t.base.ceramicWhite),C.x+G*.14,C.z+P*.14,T,I,.16,.26,C.y-.06,C.y-.035)}}const x=r("6465301UF1366N_part2");if(x){const y=x.ring,S=Hs(y),M=ks(3.15);is(e,e,y,S-.35,M,[],S),ha(n,y,S-.35,M,.14);const k=Fs(Ws(y),!0),[A,T]=fa(k),I=k.map(([_,E])=>{const L=_-A,R=E-T,D=Math.hypot(L,R)||1;return[_+L/D*.34,E+R/D*.34]});is(e,h,I,M-.18,M+.06);const G=y[7],P=y[0];c0(m,de(G[0],M+.95,G[1]),de(P[0],M+.95,P[1]),.02,.02,6);for(let _=0;_<=5;_++){const E=_/5,L=xt(G[0],P[0],E),R=xt(G[1],P[1],E);c0(m,de(L,M,R),de(L,M+.95,R),.016,.016,6)}if(k.length>=4){const _=k[2],E=k[3],L=E[0]-_[0],R=E[1]-_[1],D=Math.hypot(L,R)||1,j=L/D,F=R/D,C=R/D,K=-L/D;{const nt=xt(_[0],E[0],.35),X=xt(_[1],E[1],.35),it=St(nt,X),rt=1.56,gt=2.08;Rt(u,nt+C*.018,X+K*.018,j,F,rt+.08,.036,it-.05,it+gt+.04),Rt(m,nt+C*.032,X+K*.032,j,F,rt,.032,it+.01,it+gt-.01);const Lt=11;for(let Yt=0;Yt<Lt;Yt++){const Nt=xt(-rt*.46,rt*.46,Yt/(Lt-1));Rt(Yt%2===0?o(t.base.painted):m,nt+j*Nt+C*.052,X+F*Nt+K*.052,j,F,.045,.016,it+.03,it+gt-.03)}Rt(u,nt+C*.058,X+K*.058,j,F,.024,.016,it+.02,it+gt-.02),Rt(u,nt+j*.08+C*.068,X+F*.08+K*.068,j,F,.035,.03,it+.96,it+1.12)}{const nt=xt(_[0],E[0],.78),X=xt(_[1],E[1],.78),it=St(nt,X),rt=.72,gt=.86,Lt=it+.52;Rt(u,nt+C*.018,X+K*.018,j,F,rt+.05,.034,Lt-.025,Lt+gt+.025);for(let Yt=0;Yt<9;Yt++){const Nt=xt(Lt+.05,Lt+gt-.05,Yt/8);Rt(m,nt+C*.038,X+K*.038,j,F,rt-.02,.022,Nt-.018,Nt+.018)}}}{const _=ys.ax,E=ys.az;Hi(t,o,-10.1,49.2,_,E,1.38,1.04,1.34),Hi(t,o,-9.1,50.6,_,E,1.38,1.04,1.34)}}const z=r("6465301UF1366N_part4");if(z){const y=z.ring,S=Hs(y),M=ks(12.8);is(e,h,y,S-.4,M,[],S),ha(n,y,S-.4,M,.16);const k=Fs(Ws(y),!0);for(let L=0;L<k.length;L++){const R=k[L],D=k[(L+1)%k.length];$e(e,R,D,.32,M-.05,M+.55),no(c,R,D,.4,M+.55,M+.55,.08)}const A=(L,R,D,j,F,C)=>{const K=R[0]-L[0],nt=R[1]-L[1],X=Math.hypot(K,nt),it=K/X,rt=nt/X,gt=[ks(4.1),ks(6.95),ks(9.8)],Lt=(X-1.6)/F;for(const Jt of gt){const a0=(L[0]+R[0])*.5+D*(C*.5),r0=(L[1]+R[1])*.5+j*(C*.5);Rt(e,a0,r0,it,rt,X-.25,C,Jt-.24,Jt),Rt(h,a0,r0,it,rt,X-.4,C-.08,Jt-.27,Jt-.235);const V0=Jt+.09,w0=Jt+1.04,K0=L[0]+it*.3+D*(C-.06),oe=L[1]+rt*.3+j*(C-.06),qt=R[0]-it*.3+D*(C-.06),$t=R[1]-rt*.3+j*(C-.06);c0(m,de(K0,w0,oe),de(qt,w0,$t),.024,.024,6),c0(m,de(K0,V0,oe),de(qt,V0,$t),.016,.016,6);const I0=Math.floor((X-.6)/.28);for(let T0=0;T0<=I0;T0++){const Bt=T0/I0,_0=xt(K0,qt,Bt),Q0=xt(oe,$t,Bt),u0=T0%12===0?.02:.01;c0(m,de(_0,Jt,Q0),de(_0,w0,Q0),u0,u0,4)}for(let T0=0;T0<=F;T0++){const Bt=.8+T0*Lt,_0=L[0]+it*Bt+D*(C*.48),Q0=L[1]+rt*Bt+j*(C*.48);if(Rt(e,_0,Q0,it,rt,.2,C*.94,Jt,Jt+2.68),Rt(n,_0,Q0,it,rt,.05,C*.75,Jt+.06,Jt+2.55),T0<F){const u0=.8+(T0+.5)*Lt,A0=L[0]+it*u0,l0=L[1]+rt*u0,Ht=Lt*.74;Rt(h,A0+D*.018,l0+j*.018,it,rt,Lt-.22,.035,Jt,Jt+2.64),Rt(u,A0+D*.032,l0+j*.032,it,rt,Ht+.04,.04,Jt+.01,Jt+2.24),Rt(d,A0+D*.056,l0+j*.056,it,rt,Ht-.04,.025,Jt+.04,Jt+2.19),Rt(l,A0+D*.072,l0+j*.072,it,rt,Ht+.06,.055,Jt+2.18,Jt+2.25),Rt(l,A0+D*.072,l0+j*.072,it,rt,Ht+.06,.055,Jt,Jt+.05);for(const Z of[-.5,-.16,.16,.5])Rt(l,A0+it*(Z*Ht)+D*.074,l0+rt*(Z*Ht)+j*.074,it,rt,.052,.055,Jt+.04,Jt+2.2)}}}const Yt=(L[0]+R[0])*.5+D*(C*.52),Nt=(L[1]+R[1])*.5+j*(C*.52);Rt(e,Yt,Nt,it,rt,X-.15,C+.12,M-.26,M),Rt(h,Yt,Nt,it,rt,X-.3,C,M-.29,M-.255)},T=[-20.86,10.89],I=[11.55,48.76],G=Math.hypot(I[0]-T[0],I[1]-T[1]);A(T,I,-37.87/G,(I[0]-T[0])/G,11,1.65);const P=[-20,10.16],_=[-9.34,1.2],E=Math.hypot(_[0]-P[0],_[1]-P[1]);A(P,_,(_[1]-P[1])/E,-10.66/E,3,1.35)}}function rf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),u=o(t.base.timberDark),g=o(t.base.awning);{const[m,d]=bn.tower.centre,l=bn.tower.turn*Math.PI/180,i=Math.cos(l),f=Math.sin(l),r=ks(bn.tower.top),p=St(m,d),w=p-.55,b=2.7*.5,x=2.15*.5,z=(E,L,R)=>[m+E*i-L*f,R,d+E*f+L*i],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([E,L])=>z(E*b,L*b,w)),M=y.map(([E,L])=>z(E*x,L*x,r));for(let E=0;E<4;E++){const L=(E+1)%4;e.quadUV(S[L],S[E],M[E],M[L],[0,w-p],[2.7,w-p],[2.42,r-p],[.28,r-p])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),Rt(n,m,d,i,f,1.85,1.85,w,r-.12,p),Rt(e,m,d,i,f,2.3,2.3,r-.16,r+.06);const k=r-1.56,A=r-.34,T=((k+A)*.5-w)/(r-w),I=xt(b,x,T),G=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const E of G)for(const L of[-.36,0,.36]){const R=m+E.nx*(I+.012)+E.tx*L,D=d+E.nz*(I+.012)+E.tz*L;Rt(c,R+E.nx*.008,D+E.nz*.008,E.tx,E.tz,.13,.036,k,A);for(const j of[-1,1])Rt(e,R+E.tx*(j*.088)+E.nx*.032,D+E.tz*(j*.088)+E.nz*.032,E.tx,E.tz,.048,.075,k-.04,A+.04);Rt(e,R+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,A,A+.05),Rt(e,R+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,k-.05,k)}const P=r+2.85;Rt(a,m,d,i,f,.24,.24,r+.04,r+.12),c0(a,de(m,r+.06,d),de(m,P,d),.032,.018,8);const _=(E,L,R,D,j)=>{const F=-R,C=L;c0(a,de(m-L*D*.4,E,d-R*D*.4),de(m+L*D*.6,E,d+R*D*.6),.014,.012,6);for(let K=0;K<j;K++){const nt=K/(j-1),X=m+L*xt(-D*.38,D*.56,nt),it=d+R*xt(-D*.38,D*.56,nt),rt=xt(.44,.19,nt);c0(a,de(X-F*rt,E,it-C*rt),de(X+F*rt,E,it+C*rt),.009,.009,5)}};_(r+1.88,i,f,1.35,6),_(r+2.58,-f,i,1.05,5)}{const m=x1.ninetyMiles,d=m.ring,l=ks(m.top),i=Hs(d);is(e,e,d,i-.55,l,[],i),ha(n,d,i-.55,l,.14);const f=Fs(Ws(d),!0);for(let E=0;E<f.length;E++){const L=f[E],R=f[(E+1)%f.length];no(e,L,R,.28,l,l,.08)}const r=d[0],p=d[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=fa(d);let k=b/x,A=-w/x;((r[0]+p[0])*.5-S)*k+((r[1]+p[1])*.5-M)*A<0&&(k=-k,A=-A);const T=x1.sign,I=r[0]+z*T.along,G=r[1]+y*T.along;yn(t,o,"90miles",I,G,k,A,l-T.below-T.height*.5,T.width,T.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let E=0;E+1<P.length;E++){const L=P[E],R=P[E+1],D=St(L[0],L[1]),j=St(R[0],R[1]),F=_[E];$e(e,L,R,.26,D-.55,D+F,j-.55,j+F,Math.min(D,j)),no(e,L,R,.32,D+F,j+F,.07),Po(n,L,R,.26,D-.55,D+F,j-.55,j+F);const C=R[0]-L[0],K=R[1]-L[1],nt=Math.hypot(C,K),X=C/nt,it=K/nt,rt=it,gt=-X,Lt=(L[0]+R[0])*.5,Yt=(L[1]+R[1])*.5,Nt=(D+j)*.5;if(E===0){Rt(c,Lt+rt*.132,Yt+gt*.132,X,it,1.42,.045,Nt-.08,Nt+2.1);for(const oe of[-1,1])Rt(h,Lt+X*(oe*.33)+rt*.15,Yt+it*(oe*.33)+gt*.15,X,it,.62,.036,Nt-.02,Nt+2.04);Rt(e,Lt+rt*.165,Yt+gt*.165,X,it,1.56,.075,Nt+2.1,Nt+2.2);const Jt=1.45,a0=.98,r0=[Lt-X*Jt+rt*.14,Yt-it*Jt+gt*.14],V0=[Lt+X*Jt+rt*.14,Yt+it*Jt+gt*.14],w0=[V0[0]+rt*a0,V0[1]+gt*a0],K0=[r0[0]+rt*a0,r0[1]+gt*a0];Qo(g,[ie(r0[0],Nt+2.38,r0[1]),ie(V0[0],Nt+2.38,V0[1]),ie(w0[0],Nt+2.04,w0[1]),ie(K0[0],Nt+2.04,K0[1])],.055),$e(g,K0,w0,.035,Nt+1.88,Nt+2.04),c0(c,de(K0[0],Nt+2,K0[1]),de(w0[0],Nt+2,w0[1]),.018,.018,6);for(const[oe,qt]of[[r0,K0],[V0,w0]])c0(c,de(oe[0],Nt+2.06,oe[1]),de(qt[0],Nt+2,qt[1]),.014,.014,6),c0(c,de(oe[0],Nt+1.72,oe[1]),de(qt[0],Nt+2,qt[1]),.012,.012,6)}else E===1&&(Rt(c,Lt+rt*.132,Yt+gt*.132,X,it,1.08,.05,Nt-.08,Nt+1.92),Rt(u,Lt+rt*.15,Yt+gt*.15,X,it,.98,.04,Nt-.02,Nt+1.88))}}{const m=x1.gardenWall,d=m.points;for(let l=0;l+1<d.length;l++){const i=d[l],f=d[l+1],r=St(i[0],i[1]),p=St(f[0],f[1]);$e(e,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height,Math.min(r,p)),no(e,i,f,m.thickness+.06,r+m.height,p+m.height,.07),Po(n,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height)}for(const l of[d[0],d[d.length-1]]){const i=St(l[0],l[1]);Rt(e,l[0],l[1],1,0,.34,.34,i-.45,i+m.height+.12,i),Rt(s,l[0],l[1],1,0,.4,.4,i+m.height+.12,i+m.height+.18)}}}function lf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.painted);{const d=bn.eastTerrace,l=d.ring,i=[l[2],l[1],l[0]];for(let D=0;D+1<i.length;D++){const j=i[D],F=i[D+1],C=Math.hypot(F[0]-j[0],F[1]-j[1]),K=Math.max(1,Math.round(C/5));for(let nt=0;nt<K;nt++){const X=[xt(j[0],F[0],nt/K),xt(j[1],F[1],nt/K)],it=[xt(j[0],F[0],(nt+1)/K),xt(j[1],F[1],(nt+1)/K)],rt=St(X[0],X[1]),gt=St(it[0],it[1]);$e(e,X,it,d.wallThickness,rt-.35,rt+d.wallHeight,gt-.35,gt+d.wallHeight,Math.min(rt,gt)),no(s,X,it,d.wallThickness+.08,rt+d.wallHeight,gt+d.wallHeight,.07),Po(n,X,it,d.wallThickness,rt-.35,rt+d.wallHeight,gt-.35,gt+d.wallHeight)}}const f=Hs(l);is(c,c,l,f-.3,f+.14);const r=Hr.buildings.find(D=>D.id==="6465801UF1366N_part3"),p=l[3],w=l[4],x=(St(p[0],p[1])+St(w[0],w[1]))*.5+3.6;if(r){const D=Hs(r.ring);is(e,e,r.ring,D-.35,x,[],D),ha(n,r.ring,D-.35,x,.14)}const z=w[0]-p[0],y=w[1]-p[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,T=M,I=1.8,G=.2,P=[p[0]-M*.2,p[1]-k*.2],_=[w[0]+M*.2,w[1]+k*.2],E=[_[0]+A*I,_[1]+T*I],L=[P[0]+A*I,P[1]+T*I];Qo(n,[ie(P[0],x,P[1]),ie(L[0],x,L[1]),ie(E[0],x,E[1]),ie(_[0],x,_[1])],G);const R=x-G;for(let D=.9;D<=S-.5;D+=2.6){const j=[p[0]+M*D-A*.08,p[1]+k*D-T*.08],F=[p[0]+M*D+A*(I-.14),p[1]+k*D+T*(I-.14)];$e(n,j,F,.22,R-.34,R+.02,R-.22,R+.02)}}const m=Zs(34.65,-2.78);{const d=zr.points,l=[d[0],d[1],m],i=zr.thickness,f=(r,p,w,b,x,z,y)=>{const S=St(r[0],r[1])+.12,M=r[0]+b*(i*.5),k=r[1]+x*(i*.5);Rt(u,M+b*.012,k+x*.012,p,w,z+.08,.03,S-.04,S+y+.04),Rt(e,M+b*.04,k+x*.04,p,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){Rt(e,M+p*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,p,w,.09,.07,S-.04,S+y+.06);const T=M+p*(A*z*.25)+b*.025,I=k+w*(A*z*.25)+x*.025;Rt(g,T,I,p,w,z*.47,.035,S,S+y);for(const[G,P]of[[.14,y*.44],[y*.52,y-.14]])Rt(u,T+b*.018,I+x*.018,p,w,z*.34,.012,S+G,S+P),Rt(g,T+b*.022,I+x*.022,p,w,z*.3,.014,S+G+.025,S+P-.025)}Rt(u,M+b*.044,k+x*.044,p,w,.018,.012,S,S+y)};for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let T=0;T<A;T++){const I=[xt(p[0],w[0],T/A),xt(p[1],w[1],T/A)],G=[xt(p[0],w[0],(T+1)/A),xt(p[1],w[1],(T+1)/A)],P=St((I[0]+G[0])*.5,(I[1]+G[1])*.5),_=r===1&&T===A-1?2.38:r===1?2.22:2.12,E=P+_,L=Math.min(St(I[0],I[1]),St(G[0],G[1]));$e(e,I,G,i,L-.45,E,L-.45,E,L),no(e,I,G,i+.08,E,E,.08),Po(n,I,G,i,L-.45,E);const R=St(I[0],I[1]);Rt(e,I[0]+M*.09,I[1]+k*.09,y,S,.38,i+.2,R-.45,E+.1,R),Rt(e,I[0]+M*.09,I[1]+k*.09,y,S,.44,i+.26,E+.1,E+.16)}if(r===l.length-2){const T=St(w[0],w[1]),I=2.46;Rt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,i+.24,T-.45,T+I,T),Rt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,i+.3,T+I,T+I+.08,T);const G=[w[0]-M*4.2,w[1]-k*4.2],P=St(G[0],G[1]);$e(e,w,G,.28,T-.45,T+2.25,P-.45,P+2.25,Math.min(T,P)),no(e,w,G,.34,T+2.25,P+2.25,.07),Po(n,w,G,.28,T-.45,T+2.25,P-.45,P+2.25)}r===1&&(f([xt(p[0],w[0],.72),xt(p[1],w[1],.72)],y,S,M,k,1.62,1.98),f([xt(p[0],w[0],.28),xt(p[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const d=Zs(35.65,-2.92),l=[m,d,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=St(p[0],p[1]),x=St(w[0],w[1]),z=Math.min(b,x);$e(a,p,w,.34,b-.4,b+i,x-.4,x+i,z),no(c,p,w,.4,b+i,x+i,.06);const y=Math.hypot(w[0]-p[0],w[1]-p[1]),S=b+i+.06+f,M=x+i+.06+f,k=b+i+.14,A=x+i+.14;c0(h,de(p[0],S,p[1]),de(w[0],M,w[1]),.022,.022,6),c0(h,de(p[0],k,p[1]),de(w[0],A,w[1]),.018,.018,6);const T=Math.max(1,Math.round(y/2.2));for(let G=0;G<=T;G++){const P=G/T,_=xt(p[0],w[0],P),E=xt(p[1],w[1],P),L=xt(b+i+.04,x+i+.04,P),R=xt(S+.04,M+.04,P);Rt(h,_,E,1,0,.055,.055,L,R)}const I=Math.max(2,Math.floor(y/.15));for(let G=1;G<I;G++){const P=G/I,_=xt(p[0],w[0],P),E=xt(p[1],w[1],P),L=xt(k,A,P),R=xt(S,M,P);c0(h,de(_,L,E),de(_,R,E),.01,.01,4)}}}}function hf(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),u=o(t.base.glass),g=o(t.base.timberDark),m=o(t.base.timber),d=o(t.azulejo),l=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),r=o(t.base.lawn),p=Hr.buildings;for(const w of p){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Yh.has(w.id)||Xh.has(w.id))continue;const b=Ws(w.ring);if(b.length<3||Math.abs(rs(b))<1)continue;const[x,z,y,S]=ei(b),[M,k]=fa(b),A=M>=-118&&y>=-118,T=M>=-136&&k<=-25;if(!A&&!T||x>44||S<-85||z>106)continue;const I=Hs(b),G=St(M,k),P=w.floors>=5,_=w.id==="6364501UF1366S_part5",E=w.id==="6365201UF1366N_part2",L=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=P?Ao(w.floors,5,11)*3.05:L?3.45:w.floors===1?3.25:6.15,j=G+D,F=_||L||R,C=L||R||_||E||P,K=C?e:n;if(is(K,P?a:F?K:s,b,I-.45,j,w.holes??[],I),C&&ha(n,b,I-.45,j,.14),P){const nt=Fs(b,!0);for(let X=0;X<nt.length;X++){const it=nt[X],rt=nt[(X+1)%nt.length];$e(e,it,rt,.34,j-.05,j+.7),no(e,it,rt,.4,j+.7,j+.7,.07);const gt=rt[0]-it[0],Lt=rt[1]-it[1],Yt=Math.hypot(gt,Lt);if(Yt<4.5)continue;const Nt=gt/Yt,Jt=Lt/Yt,a0=Lt/Yt,r0=-gt/Yt,V0=Math.min(w.floors,10),w0=1.25,K0=Math.max(2,Math.floor((Yt-1.2)/3.8)),oe=(Yt-1.2)/K0;for(let qt=1;qt<V0;qt++){const $t=G+qt*3.05;Rt(e,(it[0]+rt[0])*.5+a0*(w0*.5),(it[1]+rt[1])*.5+r0*(w0*.5),Nt,Jt,Yt-.5,w0,$t-.2,$t+.04),Rt(a,(it[0]+rt[0])*.5+a0*(w0*.5),(it[1]+rt[1])*.5+r0*(w0*.5),Nt,Jt,Yt-.65,w0-.08,$t-.23,$t-.195);const I0=it[0]+Nt*.45+a0*(w0-.06),T0=it[1]+Jt*.45+r0*(w0-.06),Bt=rt[0]-Nt*.45+a0*(w0-.06),_0=rt[1]-Jt*.45+r0*(w0-.06);c0(f,de(I0,$t+1.04,T0),de(Bt,$t+1.04,_0),.022,.022,5),c0(f,de(I0,$t+.12,T0),de(Bt,$t+.12,_0),.015,.015,5);const Q0=Math.max(4,Math.floor((Yt-.9)/.55));for(let u0=0;u0<=Q0;u0++){const A0=u0/Q0,l0=xt(I0,Bt,A0),Ht=xt(T0,_0,A0);c0(f,de(l0,$t+.04,Ht),de(l0,$t+1.04,Ht),.011,.011,4)}for(let u0=0;u0<=K0;u0++){const A0=.6+u0*oe;if(Rt(e,it[0]+Nt*A0+a0*(w0*.48),it[1]+Jt*A0+r0*(w0*.48),Nt,Jt,.18,w0*.92,$t+.04,$t+2.86),u0<K0){const l0=.6+(u0+.5)*oe,Ht=it[0]+Nt*l0,Z=it[1]+Jt*l0,ht=oe*.72;Rt(a,Ht+a0*.016,Z+r0*.016,Nt,Jt,oe-.2,.032,$t+.04,$t+2.8),Rt(l,Ht+a0*.03,Z+r0*.03,Nt,Jt,ht,.036,$t+.06,$t+2.26),Rt(u,Ht+a0*.052,Z+r0*.052,Nt,Jt,ht-.08,.024,$t+.1,$t+2.22),Rt(g,Ht+a0*.066,Z+r0*.066,Nt,Jt,ht+.04,.045,$t+2.2,$t+2.27);for(const Mt of[-.5,0,.5])Rt(g,Ht+Nt*(Mt*ht)+a0*.066,Z+Jt*(Mt*ht)+r0*.066,Nt,Jt,.05,.045,$t+.08,$t+2.22)}}}}}else{const nt=Fs(b,!0);if(F)for(let X=0;X<nt.length;X++){const it=nt[X],rt=nt[(X+1)%nt.length];$e(e,it,rt,.28,j-.05,j+.34),no(e,it,rt,.34,j+.34,j+.34,.07)}else Jh(s,c,b,j,w.holes??[]);for(let X=0;X<nt.length;X++){if(_&&(X===4||X===8||X===19)||E&&(X===0||X===6)||L||R)continue;const it=nt[X],rt=nt[(X+1)%nt.length],gt=rt[0]-it[0],Lt=rt[1]-it[1],Yt=Math.hypot(gt,Lt);if(Yt<3.6)continue;const Nt=(it[0]+rt[0])*.5,Jt=(it[1]+rt[1])*.5;if(Nt<-122||Nt>34||Jt<-75||Jt>92)continue;const a0=gt/Yt,r0=Lt/Yt,V0=Lt/Yt,w0=-gt/Yt,K0=St(Nt,Jt),oe=Math.min(3,Math.max(1,Math.floor((Yt-1.2)/3.4)));for(let qt=0;qt<oe;qt++){const $t=(qt+.5)/oe,I0=xt(it[0],rt[0],$t),T0=xt(it[1],rt[1],$t),Bt=St(I0,T0);Ui(t,o,I0,T0,a0,r0,V0,w0,Bt+1.05,1.05,1.2,!0),w.floors>=2&&Ui(t,o,I0,T0,a0,r0,V0,w0,Bt+3.95,1.05,1.2,!0)}Yt>5&&X===0&&la(t.base.timberDark,t.base.ceramicWhite,o,it[0]+a0*.75,it[1]+r0*.75,a0,r0,V0,w0,K0+1.55,.24,.18,.025)}if(L){const X=nt[0],it=nt[1],rt=it[0]-X[0],gt=it[1]-X[1],Lt=Math.hypot(rt,gt)||1,Yt=rt/Lt,Nt=gt/Lt,Jt=gt/Lt,a0=-rt/Lt;{const r0=xt(X[0],it[0],.84),V0=xt(X[1],it[1],.84),w0=St(r0,V0),K0=1.02,oe=2.08;Rt(l,r0+Jt*.02,V0+a0*.02,Yt,Nt,K0+.08,.04,w0-.05,w0+oe+.04),Rt(m,r0+Jt*.036,V0+a0*.036,Yt,Nt,K0,.04,w0,w0+oe);for(const qt of[-.46,0,.46])Rt(g,r0+Yt*(qt*K0)+Jt*.056,V0+Nt*(qt*K0)+a0*.056,Yt,Nt,.045,.018,w0+.02,w0+oe-.02);Rt(f,r0-Yt*.36+Jt*.068,V0-Nt*.36+a0*.068,Yt,Nt,.03,.035,w0+.98,w0+1.12),la(t.base.ironBlack,t.base.ceramicWhite,o,r0-Yt*.72,V0-Nt*.72,Yt,Nt,Jt,a0,w0+1.56,.22,.16,.02),Rt(l,r0-Yt*.72+Jt*.08,V0-Nt*.72+a0*.08,Yt,Nt,.14,.14,w0+1.78,w0+2.04)}{const r0=xt(X[0],it[0],.48),V0=xt(X[1],it[1],.48);Ta(t,o,r0,V0,Yt,Nt,Jt,a0,St(r0,V0)+1.02,1.56,1.16,.16);const w0=xt(X[0],it[0],.16),K0=xt(X[1],it[1],.16);Ta(t,o,w0,K0,Yt,Nt,Jt,a0,St(w0,K0)+1.04,.9,1.08,.24)}{const r0=xt(X[0],it[0],.52)-Jt*1.4,V0=xt(X[1],it[1],.52)-a0*1.4,w0=2.45;Rt(e,r0,V0,Yt,Nt,3.6,3.2,j-.1,j+w0,G),Rt(n,r0,V0,Yt,Nt,3.3,2.9,j-.1,j+w0-.08,G),Rt(e,r0,V0,Yt,Nt,3.74,3.34,j+w0,j+w0+.07,G),Ta(t,o,r0+Jt*1.6,V0+a0*1.6,Yt,Nt,Jt,a0,j+.72,.78,1.02,.32)}if(nt.length>=8){const r0=nt[7],V0=nt[0],w0=V0[0]-r0[0],K0=V0[1]-r0[1],oe=Math.hypot(w0,K0)||1,qt=w0/oe,$t=K0/oe,I0=K0/oe,T0=-w0/oe,Bt=(r0[0]+V0[0])*.5,_0=(r0[1]+V0[1])*.5;Ta(t,o,Bt,_0,qt,$t,I0,T0,St(Bt,_0)+1.05,1.15,1.12,.22)}}if(R)for(let X=0;X<nt.length;X++){const it=nt[X],rt=nt[(X+1)%nt.length],gt=rt[0]-it[0],Lt=rt[1]-it[1],Yt=Math.hypot(gt,Lt);if(Yt<3)continue;const Nt=gt/Yt,Jt=Lt/Yt,a0=Lt/Yt,r0=-gt/Yt;if(a0<.25&&r0>-.25)continue;const V0=(it[0]+rt[0])*.5,w0=(it[1]+rt[1])*.5,K0=St(V0,w0);Ta(t,o,V0,w0,Nt,Jt,a0,r0,K0+3.85,1.05,1.18,.24)}if(E){const X=ra.southGableWall,[it,rt]=X.wallStart,[gt,Lt]=X.wallEnd,Yt=gt-it,Nt=Lt-rt,Jt=Math.hypot(Yt,Nt)||1,a0=Yt/Jt,r0=Nt/Jt,V0=Nt/Jt,w0=-Yt/Jt,K0=-V0,oe=-w0,qt=o(t.base.painted),$t=X.window,I0=xt(it,gt,$t.t),T0=xt(rt,Lt,$t.t),Bt=St(I0,T0),_0=$t.width*.5,Q0=Bt+$t.sillHeight,u0=Bt+$t.springHeight,A0=$t.archTopHeight-$t.springHeight,l0=10;for(let ht=0;ht<l0;ht++){const Mt=-_0+$t.width*ht/l0,kt=-_0+$t.width*(ht+1)/l0,jt=(Mt+kt)*.5,Et=kt-Mt+.004,It=jt/_0,Ut=u0+A0*Math.sqrt(Math.max(0,1-It*It));Rt(u,I0+a0*jt+V0*.015,T0+r0*jt+w0*.015,a0,r0,Et,.03,Q0+.01,Ut);const Qt=_0+.07,k0=jt/Qt,y0=u0+(A0+.08)*Math.sqrt(Math.max(0,1-k0*k0));Rt(e,I0+a0*jt+V0*.025,T0+r0*jt+w0*.025,a0,r0,Et+.012,.05,Ut,y0)}Rt(e,I0+V0*.045,T0+w0*.045,a0,r0,$t.width+.14,.09,Q0-.05,Q0+.01);const Ht=$t.grilleDepth,Z=u0+.04;for(let ht=0;ht<$t.verticalBars;ht++){const Mt=xt(-_0,_0,ht/($t.verticalBars-1)),kt=I0+a0*Mt+V0*Ht,jt=T0+r0*Mt+w0*Ht;c0(l,de(kt,Q0+.01,jt),de(kt,Z,jt),.01,.01,6)}for(let ht=0;ht<$t.horizontalBars;ht++){const Mt=xt(Q0+.06,Z-.06,ht/($t.horizontalBars-1));c0(l,de(I0-a0*(_0+.015)+V0*Ht,Mt,T0-r0*(_0+.015)+w0*Ht),de(I0+a0*(_0+.015)+V0*Ht,Mt,T0+r0*(_0+.015)+w0*Ht),.011,.011,6)}for(const ht of[-1,1])for(const Mt of[Q0+.12,Z-.1]){const kt=I0+a0*(ht*_0),jt=T0+r0*(ht*_0);c0(l,de(kt,Mt,jt),de(kt+V0*Ht,Mt,jt+w0*Ht),.009,.009,5)}{const ht=xt(it,gt,.91),Mt=xt(rt,Lt,.91),kt=St(ht,Mt),jt=kt+.44,Et=kt+1.04;Rt(qt,ht+V0*.011,Mt+w0*.011,a0,r0,.44,.022,jt-.01,Et+.01),Rt(l,ht+V0*.014,Mt+w0*.014,a0,r0,.38,.024,jt+.025,Et-.025),Rt(qt,ht+V0*.018,Mt+w0*.018,a0,r0,.35,.028,jt+.038,Et-.038),Rt(f,ht-a0*.12+V0*.033,Mt-r0*.12+w0*.033,a0,r0,.03,.01,(jt+Et)*.5-.028,(jt+Et)*.5+.028)}{const ht=X.downpipe,Mt=xt(it,gt,ht.t)+V0*ht.offsetFromWall,kt=xt(rt,Lt,ht.t)+w0*ht.offsetFromWall,jt=St(Mt,kt);c0(qt,de(Mt,jt+ht.bottomHeight,kt),de(Mt,jt+ht.topHeight,kt),ht.radius,ht.radius,10),c0(qt,de(Mt,jt+ht.topHeight-.1,kt),de(Mt,jt+ht.topHeight+.02,kt),ht.radius*1.15,ht.radius*1.55,10);for(const Et of[.14,.52,.88]){const It=jt+xt(ht.bottomHeight,ht.topHeight,Et);c0(qt,de(Mt,It-.015,kt),de(Mt,It+.015,kt),ht.radius*1.18,ht.radius*1.18,10)}}for(let Mt=0;Mt<6;Mt++){const kt=[xt(it,gt,Mt/6)+V0*.015,xt(rt,Lt,Mt/6)+w0*.015],jt=[xt(it,gt,(Mt+1)/6)+V0*.015,xt(rt,Lt,(Mt+1)/6)+w0*.015],Et=St(kt[0],kt[1]),It=St(jt[0],jt[1]);$e(h,kt,jt,.03,Et-.06,Et+.14,It-.06,It+.14,Math.min(Et,It))}{const ht=[it+K0*.14,rt+oe*.14],Mt=[gt+K0*.14,Lt+oe*.14];no(e,ht,Mt,.34,j+.06,j+.06,.14);const kt=Math.floor((Jt-.6)/.22);for(let jt=0;jt<=kt;jt++){const Et=.04+.92*(jt/Math.max(1,kt)),It=xt(it,gt,Et),Ut=xt(rt,Lt,Et);c0(c,de(It+K0*.24,j+.14,Ut+oe*.24),de(It+K0*.95,j+.34,Ut+oe*.95),.085,.08,6)}}{const ht=xt(it,gt,.56)+K0*1.15,Mt=xt(rt,Lt,.56)+oe*1.15,kt=j-.05,jt=j+1.08;Rt(e,ht,Mt,a0,r0,1.18,.64,kt,jt,G),Rt(n,ht,Mt,a0,r0,.9,.36,kt,jt-.08,G),Rt(e,ht,Mt,a0,r0,1.24,.7,jt-.08,jt+.04,G);const Et=jt+.04,It=Et+.36,Ut=.44,Qt=.52;Rt(l,ht,Mt,a0,r0,Ut*.62,Qt*.78,Et,Et+.22);const k0=6;for(let y0=0;y0<k0;y0++){const R0=y0/k0,m0=(y0+1)/k0,pt=(R0+m0)*.5,_t=Ut*(1-pt*.85),Gt=xt(Et,It,R0),Vt=xt(Et,It,m0)+.015;for(const f0 of[-1,1]){const Z0=f0*(_t*.5);Rt(c,ht+a0*Z0,Mt+r0*Z0,a0,r0,.075,Qt,Gt,Vt)}}c0(c,de(ht-K0*(Qt*.52),It+.02,Mt-oe*(Qt*.52)),de(ht+K0*(Qt*.52),It+.02,Mt+oe*(Qt*.52)),.055,.055,6)}{const ht=Ue(136.15,-1.9),Mt=Ue(139.55,-1.9),kt=Ue(136.15,-4.1),jt=Ue(139.55,-4.1),Et=.44,It=St(ht[0],ht[1]),Ut=St(Mt[0],Mt[1]),Qt=St(kt[0],kt[1]);$e(e,ht,Mt,.28,It-.35,It+Et,Ut-.35,Ut+Et,Math.min(It,Ut)),no(e,ht,Mt,.34,It+Et,Ut+Et,.055),Po(n,ht,Mt,.28,It-.35,It+Et,Ut-.35,Ut+Et),$e(e,ht,kt,.28,It-.35,It+Et,Qt-.35,Qt+Et,Math.min(It,Qt)),no(e,ht,kt,.34,It+Et,Qt+Et,.055),Po(n,ht,kt,.28,It-.35,It+Et,Qt-.35,Qt+Et);const k0=Math.min(It,Ut,Qt)+Et-.04;is(r,r,[ht,Mt,jt,kt],k0-.35,k0);const[y0,R0]=ra.junctionLantern.at,m0=St(y0,R0);Rt(e,y0,R0,a0,r0,.54,.54,m0-.3,m0+Et+.02,m0),Rt(i,y0,R0,a0,r0,.28,.28,m0+Et+.01,m0+Et+.06);for(const pt of[-.1,.1])for(const _t of[-.1,.1]){const Gt=y0+a0*pt-r0*_t,Vt=R0+r0*pt+a0*_t;c0(f,de(Gt,m0+Et+.05,Vt),de(Gt,m0+Et+.085,Vt),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=xt(w[0],b[0],.72),I=xt(w[1],b[1],.72),G=St(T,I),P=2.6,_=.55,E=G+2.05,L=.98;for(const w0 of[-1,1]){const K0=T+S*(w0*(L+.24))+k*(_*.5),oe=I+M*(w0*(L+.24))+A*(_*.5);Rt(e,K0,oe,S,M,.48,_,G-.3,G+3.2,G)}const R=10;for(let w0=0;w0<R;w0++){const K0=xt(-L,L,w0/R),oe=xt(-L,L,(w0+1)/R),qt=(K0+oe)*.5,$t=E+Math.sqrt(Math.max(0,L*L-qt*qt));Rt(e,T+S*qt+k*(_*.5),I+M*qt+A*(_*.5),S,M,oe-K0+.02,_,$t,G+3.2,G)}Rt(e,T+k*(_*.52),I+A*(_*.52),S,M,P+.14,_+.1,G+3.18,G+3.3,G),Rt(u,T+k*.06,I+A*.06,S,M,1.72,.05,G+.04,G+2.38),Rt(g,T+k*.09,I+A*.09,S,M,.07,.06,G+.04,G+2.38),Rt(g,T+k*.09,I+A*.09,S,M,1.8,.06,G+2.36,G+2.44);for(const w0 of[-1,1])Rt(g,T+S*(w0*.88)+k*.09,I+M*(w0*.88)+A*.09,S,M,.07,.06,G+.04,G+2.38);yn(t,o,"comunidad",T+k*_,I+A*_,k,A,G+2.94,2.3,.56,.026,t.base.timberDark,.02);const D=xt(w[0],b[0],.48),j=xt(w[1],b[1],.48),F=St(D,j);yn(t,o,"oficinas-board",D,j,k,A,F+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[w0,K0,oe,qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const $t=xt(w[0],b[0],w0),I0=xt(w[1],b[1],w0),T0=St($t,I0);Rt(u,$t+k*.03,I0+A*.03,S,M,K0-.14,.04,T0+oe+.06,T0+qt-.06),Rt(g,$t+k*.05,I0+A*.05,S,M,K0,.06,T0+qt-.08,T0+qt),Rt(g,$t+k*.05,I0+A*.05,S,M,K0,.06,T0+oe,T0+oe+.08);for(const Bt of[-1,1])Rt(g,$t+S*(Bt*(K0*.5-.04))+k*.05,I0+M*(Bt*(K0*.5-.04))+A*.05,S,M,.08,.06,T0+oe,T0+qt);Rt(e,$t+k*.16,I0+A*.16,S,M,K0+.36,.26,T0+qt+.04,T0+qt+.16,T0)}const C=[-49.37,46.04],K=[-45.29,43.53],nt=K[0]-C[0],X=K[1]-C[1],it=Math.hypot(nt,X),rt=nt/it,gt=X/it,Lt=gt,Yt=-rt,Nt=xt(C[0],K[0],.5),Jt=xt(C[1],K[1],.5),a0=St(Nt,Jt);Rt(u,Nt+Lt*.04,Jt+Yt*.04,rt,gt,1.45,.05,a0+.05,a0+2.25),Rt(g,Nt+Lt*.06,Jt+Yt*.06,rt,gt,1.55,.06,a0+2.22,a0+2.3),Rt(g,Nt+Lt*.06,Jt+Yt*.06,rt,gt,.07,.06,a0+.05,a0+2.25),yn(t,o,"comunidad",Nt,Jt,Lt,Yt,a0+2.86,2.45,.56,.03,t.base.timberDark,.02);const r0=-47.6,V0=35.8;tf(t,o,r0,V0,-.45,-.89,St(r0,V0)+.04)}{const w=fn.frame.origin,b=fn.frame.toward,x=Ge(w,[b[0]-w[0],b[1]-w[1]]),z=(P,_)=>dt(x,P,-_),y=x.ax,S=x.az,M=.62,k=1.05,A=fn.wall.thickness,T=fn.wall.pierWidth,I=(P,_)=>{const[E,L]=z(P,_),R=St(E,L);Rt(n,E,L,y,S,T,T,R-.28,R+k,R),Rt(n,E,L,y,S,T+.06,T+.06,R+k,R+k+.05)},G=(P,_,E,L,R,D)=>{const j=z(P,_),F=z(E,L);if(Math.hypot(F[0]-j[0],F[1]-j[1])<.15)return;const C=St(j[0],j[1]),K=St(F[0],F[1]);$e(n,j,F,D,C-.28,C+R,K-.28,K+R,Math.min(C,K)),no(n,j,F,D+.05,C+R,K+R,.05)};for(const P of fn.patios){const _=P.kind==="verge",E=_?fn.wall.vergeHeight:M,L=_?fn.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[D,j]=R;D-P.s0>.35&&G(P.s0,P.oFront,D-T*.4,P.oFront,E,L),P.s1-j>.35&&G(j+T*.4,P.oFront,P.s1,P.oFront,E,L),I(D,P.oFront),I(j,P.oFront);const F=z(D+T*.45,P.oFront),C=z(j-T*.45,P.oFront),K=Math.min(St(F[0],F[1]),St(C[0],C[1]));if(Math.hypot(C[0]-F[0],C[1]-F[1])>.3){$e(g,F,C,.045,K+.22,K+.29),$e(g,F,C,.045,K+.78,K+.85);const X=7;for(let it=0;it<X;it++){const rt=(it+.5)/X,gt=xt(F[0],C[0],rt),Lt=xt(F[1],C[1],rt);Rt(m,gt,Lt,y,S,.065,.032,K+.06,K+.96)}}}else G(P.s0,P.oFront,P.s1,P.oFront,E,L);if(_||(I(P.s0,P.oFront),I(P.s1,P.oFront)),P.northWall&&G(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&G(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const D=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[j,F]=z(D,P.oFront-.55),C=St(j,F);Rt(n,j,F,y,S,1.15,.42,C-.22,C+.46,C),Rt(d,j,F,y,S,1.18,.44,C+.46,C+.5)}}}}function ff(t,o){const e=o(Kh());of(t,o,e),sf(t,o,e),nf(t,o,e),af(t,o,e),cf(t,o,e),rf(t,o,e),lf(t,o,e),hf(t,o,e)}const ll=()=>fe({key:"e1-clay",surface:x2+`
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
}`});function kn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Pc(t,o,e,n,s,c,a,h,u){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function aa(t,o,e,n,s,c,a,h,u,g){const m=da(o,e,s);m[0]*g[0]+m[1]*g[1]+m[2]*g[2]>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function ho(t,o,e,n){const[s,c,a,h]=o,g=(c[2]-s[2])*(h[0]-s[0])-(c[0]-s[0])*(h[2]-s[2])>=0?[s,c,a,h]:[s,h,a,c],m=Math.min(g[0][1],g[1][1],g[2][1],g[3][1]),d=n!==void 0?Math.min(n,m-.02):void 0;Qo(t,g,Math.max(.02,e),d)}function Rr(t,o,e,n,s,c,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,g,m,d,l,i]=h>0?[o,e,n,s,c,a]:[o,n,e,s,a,c],f=da(u,g,m),r=t.vertex(u,f,d[0],d[1]),p=t.vertex(g,f,l[0],l[1]),w=t.vertex(m,f,i[0],i[1]);t.tri(r,p,w)}function sc(t,o,e,n){if(t.length<3)return[];const s=[],c=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],g=c(h),m=c(u);if(g!==m){const d=h[o]-u[o],l=Math.abs(d)>1e-12?(e-u[o])/d:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=u[i]+l*(h[i]-u[i]),s.push(f)}g&&s.push(h)}return s}function Bo(t,o,e,n,s=[],c=(a,h)=>[a,h]){const a=r=>r.length>1&&r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1]?r.slice(0,-1):[...r],h=a(o);if(h.length<3)return;const u=s.map(a).filter(r=>r.length>=3),g=[...h,...u.flat()],m=W1.triangulateShape(h.map(([r,p])=>new ro(r,p)),u.map(r=>r.map(([p,w])=>new ro(p,w)))),[d,l]=ei(h),i=Math.floor(d/e)*e,f=Math.floor(l/e)*e;for(const[r,p,w]of m){const b=[g[r],g[p],g[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-i)/e),k=Math.floor((z-i)/e),A=Math.floor((y-f)/e),T=Math.floor((S-f)/e);for(let I=M;I<=k;I++){const G=i+I*e,P=G+e;let _=sc(b,0,G,!0);if(_=sc(_,0,P,!1),!(_.length<3))for(let E=A;E<=T;E++){const L=f+E*e,R=L+e;let D=sc(_,1,L,!0);if(D=sc(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],F=c(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const K=D[C],nt=D[C+1],X=[K[0],n(K[0],K[1]),K[1]],it=[nt[0],n(nt[0],nt[1]),nt[1]];Rr(t,j,X,it,F,c(K[0],K[1]),c(nt[0],nt[1]))}}}}}function Vo(t,o,e,n,s,c,a,h,u,g){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),d=Math.max(1,Math.ceil(Math.abs(c-s)/h));for(let l=0;l<m;l++){const i=xt(e,n,l/m),f=xt(e,n,(l+1)/m);for(let r=0;r<d;r++){const p=xt(s,c,r/d),w=xt(s,c,(r+1)/d),[b,x]=dt(o,i,p),[z,y]=dt(o,i,w),[S,M]=dt(o,f,w),[k,A]=dt(o,f,p),T=[b,u(b,x),x],I=[z,u(z,y),y],G=[S,u(S,M),M],P=[k,u(k,A),A],_=g?g(i,p,b,x):[i,p],E=g?g(i,w,z,y):[i,w],L=g?g(f,w,S,M):[f,w],R=g?g(f,p,k,A):[f,p];Pc(t,T,I,G,P,_,E,L,R)}}}function D1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let c=0;for(let a=0;a<s;a++){const h=t[a],u=t[(a+1)%t.length],g=Math.hypot(u[0]-h[0],u[1]-h[1]);if(g<1e-5)continue;const m=Math.max(1,Math.ceil(g/o));for(let d=0;d<m;d++){const l=d/m;n.push({p:[xt(h[0],u[0],l),xt(h[1],u[1],l)],s:c+g*l})}c+=g}return!e&&t.length>0&&n.push({p:t[t.length-1],s:c}),n}function Vc(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const c=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],h=t[o?(s+1)%e:Math.min(e-1,s+1)];let u=a[0]-c[0],g=a[1]-c[1];const m=Math.hypot(u,g);m>1e-6&&(u/=m,g/=m);let d=h[0]-a[0],l=h[1]-a[1];const i=Math.hypot(d,l);i>1e-6&&(d/=i,l/=i);let f=m>1e-6&&i>1e-6?u+d:i>1e-6?d:u,r=m>1e-6&&i>1e-6?g+l:i>1e-6?l:g;const p=Math.hypot(f,r)||1;f/=p,r/=p;const w=-r,b=f;let x=1;if(m>1e-6&&i>1e-6){const z=-g,y=u,S=w*z+b*y;x=S>.35?Ao(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function Yi(t,o,e,n,s,c,a,h=0,u){const g=D1(o,s,!1);if(g.length<2)return;const m=Vc(g.map(i=>i.p),!1),d=[];for(let i=0;i<=c;i++)d.push(xt(-e,n,i/c));const l=g.map((i,f)=>{const r=m[f];return d.map(p=>{const w=i.p[0]+r.nx*p*r.scale,b=i.p[1]+r.nz*p*r.scale;return[w,a(w,b),b]})});for(let i=0;i+1<l.length;i++){const f=g[i].s,r=g[i+1].s;for(let p=0;p<c;p++){const w=d[p],b=d[p+1];Pc(t,l[i][p],l[i][p+1],l[i+1][p+1],l[i+1][p],[f,w],[f,b],[r,b],[r,w])}if(h>0){const p=u??t,w=l[i][0],b=l[i+1][0],x=m[i],z=[-x.nx,0,-x.nz];aa(p,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[f,0],[r,0],[r,h],[f,h],z);const y=l[i][c],S=l[i+1][c],M=[x.nx,0,x.nz];aa(p,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[f,0],[r,0],[r,h],[f,h],M)}}}function hl(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:c,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[s[0],a,s[1]],[s[0],u,s[1]],[c[0],u,c[1]],[c[0],a,c[1]]]});for(let s=0;s<e;s++){const c=n[s],a=n[(s+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(c[h],c[u],a[u],a[h])}}}function Is(t,o,e,n,s,c,a,h=.85){const u=D1(o,h,a);if(u.length<(a?3:2))return;const g=u.map(i=>i.p),m=Vc(g,a),d=e*.5,l=g.map((i,f)=>{const r=m[f],p=r.nx*d*r.scale,w=r.nz*d*r.scale,b=[i[0]-p,i[1]-w],x=[i[0]+p,i[1]+w],z=c(b[0],b[1]),y=c(x[0],x[1]),S=Math.min(z,y)-s,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?hl(t,l):q1(t,l)}function Xi(t,o,e,n,s,c){for(let a=0;a<c;a++){const h=a/c*Math.PI*2,u=(a+1)/c*Math.PI*2,g=Math.cos(h),m=Math.sin(h),d=Math.cos(u),l=Math.sin(u);for(let i=0;i+1<s.length;i++){const[f,r]=s[i],[p,w]=s[i+1];if(Math.hypot(p-f,w-r)<1e-5)continue;const b=[o+f*g,e+r,n+f*m],x=[o+p*g,e+w,n+p*m],z=[o+p*d,e+w,n+p*l],y=[o+f*d,e+r,n+f*l];if(f<1e-5&&p>1e-5){const S=da(b,z,x),M=t.vertex(b,S,0,r),k=t.vertex(z,S,u*p,w),A=t.vertex(x,S,h*p,w);t.tri(M,k,A)}else if(p<1e-5&&f>1e-5){const S=da(b,x,y),M=t.vertex(b,S,h*f,r),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*f,r);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*f,r],[h*p,w],[u*p,w],[u*f,r])}}}function Ki(t,o,e,n,s,c){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),u=t.vertexCount;for(let g=0;g<c;g++){const m=g/c*Math.PI*2,d=o+Math.cos(m)*s,l=n+Math.sin(m)*s;t.vertex([d,e,l],a,d,l)}for(let g=0;g<c;g++){const m=(g+1)%c;t.tri(h,u+m,u+g)}}function Yo(t){const o=d2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ur(t,o){const e=rs(t)<0,n=Vc(t,!0),s=e?-1:1;return t.map((c,a)=>[c[0]+n[a].nx*o*s*n[a].scale,c[1]+n[a].nz*o*s*n[a].scale])}function Cs(t,o,e,n,s){const c=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(c.length<3)return;const a=rs(c)<0,h=D1(c,e,!0),u=h.length;for(let g=0;g<u;g++){const m=h[g].p,d=h[(g+1)%u].p,l=d[0]-m[0],i=d[1]-m[1],f=Math.hypot(l,i);if(f<1e-5)continue;const r=a?1:-1,p=[-i/f*r,0,l/f*r],w=n(m[0],m[1]),b=n(d[0],d[1]),x=h[g].s,z=g+1<u?h[g+1].s:x+f;aa(t,[m[0],w-s,m[1]],[d[0],b-s,d[1]],[d[0],b,d[1]],[m[0],w,m[1]],[x,0],[z,0],[z,s],[x,s],p)}}function df(t,o,e){if(lo(t,o,e))return 0;let n=1/0;const s=e.length;for(let c=0;c<s;c++){const a=e[c],h=e[(c+1)%s];n=Math.min(n,ti(t,o,a[0],a[1],h[0],h[1]))}return n}function pf(t){const[o,e]=wn(t,0),n=Cn.cx,s=Cn.cz;for(let c=0;c+1<Wn.length;c++){const[a,h]=Wn[c],[u,g]=Wn[c+1],m=u-a,d=g-h,l=n*d-s*m;if(Math.abs(l)<1e-9)continue;const i=((a-o)*d-(h-e)*m)/l,f=((a-o)*s-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function uf(t,o,e){const n=ll(),s=T1.every(([c,a])=>Number.isFinite(c)&&Number.isFinite(a))?T1:dn.centreRowPalms.items.map(c=>c.at);{const c=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),u=o(t.concrete),g=o(t.base.lawn),m=x=>x<=134.58?-.95:x<=135.8?xt(-.95,-2.18,cn(134.58,135.8,x)):x<=140.1?-2.18:xt(-2.18,-2.02,cn(140.1,140.5,x)),d=x=>x<=134?.95:x<=135.8?xt(.95,2.02,cn(134,135.8,x)):x<=140.1?2.02:xt(2.02,1.9,cn(140.1,140.5,x)),l=x=>xt(0,.006,cn(123,124.2,x)),i=(x,z,y=0)=>{const[S,M]=Ue(x,z);return[S,St(S,M)+y,M]},f=[],r=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)f.push(xt(x,z,M/S))};r(123,134,.5),r(134,134.58,.3),r(134.58,135.8,.3),r(135.8,140.1,.45),r(140.1,140.5,.25),f.push(140.5);for(let x=0;x+1<f.length;x++){const z=f[x],y=f[x+1],S=m(z),M=d(z),k=m(y),A=d(y),T=l(z),I=l(y),G=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let D=0;D<4;D++)kn(c,i(z,G[D],T),i(z,G[D+1],T),i(y,P[D+1],I),i(y,P[D],I));const _=i(z,S,T),E=i(y,k,I),L=i(z,M,T),R=i(y,A,I);c.quad([E[0],E[1]-.45,E[2]],[_[0],_[1]-.45,_[2]],_,E),c.quad([L[0],L[1]-.45,L[2]],[R[0],R[1]-.45,R[2]],R,L)}{const z=l(140.5),y=i(140.5,m(140.5),z),S=i(140.5,d(140.5),z);c.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of p)for(let z=0;z<x.segs;z++){const y=xt(x.o0,x.o1,z/x.segs),S=xt(x.o0,x.o1,(z+1)/x.segs);ho(a,[i(x.s0,y,.011),i(x.s0,S,.011),i(x.s1,S,.011),i(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;ho(h,[i(x.s-z,x.o-y,.012),i(x.s-z,x.o+y,.012),i(x.s+z,x.o+y,.012),i(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;ho(k,[i(x.s-S,x.o-M,A),i(x.s-S,x.o+M,A),i(x.s+S,x.o+M,A),i(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const T=xt(x,z,A/M),I=xt(x,z,(A+1)/M);for(let G=0;G<k;G++){const P=xt(y,S,G/k),_=xt(y,S,(G+1)/k);kn(g,i(T,P,.004),i(T,_,.004),i(I,_,.004),i(I,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const c=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),u=o(t.base.lawn),g=o(t.plaster);Yi(c,Wn,.95,.95,1,2,(b,x)=>St(b,x)+.003,.45,g);for(const b of h3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=Ge(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=dt(y,S,0),[T,I]=dt(y,b.end,0),G=St(k,A),P=St(T,I),_=Math.max(.05,P-G),E=Math.min(G,P)-.25,L=-.95,R=b.across[1],D=(X,it,rt)=>{const[gt,Lt]=dt(y,X,it);return[gt,rt,Lt]};if(M[0]>S+.02){const X=G+.006;ho(c,[D(S,L,X),D(S,R,X),D(M[0],R,X),D(M[0],L,X)],.032,X-.032),ho(a,[D(S,L,X-.032),D(S,R,X-.032),D(M[0],R,X-.032),D(M[0],L,X-.032)],.1,E)}M.forEach((X,it)=>{const rt=it+1<M.length?M[it+1]:b.end,[gt,Lt]=dt(y,rt,(L+R)*.5),Yt=G+_*(it+1)/M.length+.008,Nt=it+1===M.length?P+.008:Math.max(Yt,St(gt,Lt)+.008),Jt=Nt-.032;ho(a,[D(X,L,Jt),D(X,R,Jt),D(rt,R,Jt),D(rt,L,Jt)],.1,E);const a0=Math.min(X+.085,rt);ho(h,[D(X,L,Nt),D(X,R,Nt),D(a0,R,Nt),D(a0,L,Nt)],.032,Jt),rt>a0+.005&&ho(c,[D(a0,L,Nt),D(a0,R,Nt),D(rt,R,Nt),D(rt,L,Nt)],.032,Jt)});const j=R,F=.95,C=8,K=Math.max(.1,b.end-S),nt=X=>{const it=Ao((X-S)/K,0,1),[rt,gt]=dt(y,X,(j+F)*.5),Lt=xt(G,P,it);return it<=.001||it>=.999?Lt+.006:Math.max(Lt,St(rt,gt))+.008};for(let X=0;X<C;X++){const it=xt(S,b.end,X/C),rt=xt(S,b.end,(X+1)/C),gt=nt(it),Lt=nt(rt);ho(c,[D(it,j,gt),D(it,F,gt),D(rt,F,Lt),D(rt,j,Lt)],.038),ho(a,[D(it,j,gt-.038),D(it,F,gt-.038),D(rt,F,Lt-.038),D(rt,j,Lt-.038)],.1,E)}}const{offset:m,thickness:d,coping:l,below:i}=w1.wall,f=w1.lawnBelowPath;for(const[b,x]of w1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=xt(b,x,M/z),A=pf(k),T=wn(k,A),I=wn(k,m),G=wn(k,m+d),P=wn(k,Math.max(m+d+.3,A-.95)),_=St(T[0],T[1])-f,E=St(I[0],I[1]),L=Math.min(E,_)-i,R=Math.max(_,E+.08)+l;return{outer:I,inner:G,edge:P,lawnY:_,footY:L,wallTopY:R}});q1(g,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],T=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];kn(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[T[0],k.lawnY,T[1]],[k.inner[0],k.lawnY,k.inner[1]]),kn(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[T[0],k.lawnY,T[1]])}for(const S of[y[0],y[y.length-1]]){const M=D1([S.inner,S.edge],1,!1).map(A=>A.p),k=Vc(M,!1);q1(g,M.map((A,T)=>{const I=k[T].nx*.09,G=k[T].nz*.09,P=Math.min(St(A[0],A[1]),S.lawnY)-i;return{left:[A[0]-I,A[1]-G],right:[A[0]+I,A[1]+G],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const r=Yo("picasso-west-lawn-strip");Bo(u,r,1.5,(b,x)=>St(b,x)+.04),Is(g,r,.12,.06,.45,St,!0,1);const p=Yo("picasso-west-brick-path"),w=o(t.base.terracotta);Bo(w,p,1.5,(b,x)=>St(b,x)+.012),Cs(w,p,1.5,(b,x)=>St(b,x)+.012,.45);{const b=[p[1],p[2],p[3]],x=o(t.concrete),z=o(t.base.pot);Is(x,b,.18,.018,.22,St,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],T=b[k+1],I=Math.hypot(T[0]-A[0],T[1]-A[1]);if(I<.05)continue;const G=Ge(A,[T[0]-A[0],T[1]-A[1]]),P=Math.max(1,Math.floor(I/S));for(let _=0;_<P;_++){const E=(_+.5)*(I/P)-M*.5,L=E+M,R=(D,j)=>{const[F,C]=dt(G,D,j);return[F,St(F,C)+.03,C]};ho(z,[R(E,-y),R(E,y),R(L,y),R(L,-y)],.06)}}}}{const c=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),u=o(t.concrete),g=o(t.plaster),m=o(t.base.soil),d=o(t.base.lawn),l=o(t.base.terracotta);Bo(c,Na,2,(I,G)=>St(I,G)),Cs(c,Na,2,(I,G)=>St(I,G),.45),Bo(c,Ba,2,(I,G)=>St(I,G)-.002),Cs(c,Ba,2,(I,G)=>St(I,G)-.002,.45);const i=(I,G)=>St(I,G)+.016,f=.11;for(const[I,G]of[[2,74],[79,97.5]]){Vo(a,Cn,I,G,2.95-f*.5,2.95+f*.5,1.2,.2,i);const P=Math.round((G-I)/2.5);for(let _=0;_<=P;_++){const E=_===P?G:I+_*2.5;Vo(a,Cn,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[r,p]=ls.centreRow.points,w=Math.hypot(p[0]-r[0],p[1]-r[1]),b=Ge(r,[p[0]-r[0],p[1]-r[1]]),x=s.map(([I,G])=>U0(b,I,G)[0]),z=(I,G)=>x.some(P=>Math.abs(I-P)<G),y=Math.ceil(w/1);for(let I=0;I<y;I++){const G=xt(0,w,I/y),P=xt(0,w,(I+1)/y);z((G+P)*.5,.65)||Vo(a,b,G,P,-.06,.06,1,.2,i)}const S=Math.floor(w/2.5);for(let I=0;I<=S;I++){const G=Math.min(w,I*2.5);z(G,.85)||(Vo(a,b,G-f*.5,G+f*.5,-4.8,0,.2,1.2,i),Vo(a,b,G-f*.5,G+f*.5,0,4.8,.2,1.2,i))}const[M,k]=ls.southRow.points,A=Ge(M,[k[0]-M[0],k[1]-M[1]]),T=[0,3.2,6.4,8.9,11.4,14];Vo(a,A,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const I of T)Vo(a,A,I-f*.5,I+f*.5,-2.5,2.2,.2,1.2,i);for(const[I,G]of[[0,3.2],[3.2,6.4]]){const P=(I+G)*.5,_=-.25,E=.68;Vo(h,A,P-E,P+E,_-E,_+E,E,E,i);const L=(F,C)=>St(F,C)+.02,R=.09;Vo(a,A,P-E-R,P+E+R,_-E-R,_-E,E,.1,L),Vo(a,A,P-E-R,P+E+R,_+E,_+E+R,E,.1,L),Vo(a,A,P-E-R,P-E,_-E,_+E,.1,E,L),Vo(a,A,P+E,P+E+R,_-E,_+E,.1,E,L);const D=(F,C)=>{const[K,nt]=dt(A,P-F,_+C);return[K,L(K,nt),nt]},j=(F,C,K,nt)=>{kn(a,D(F,K),D(C,K),D(C,nt),D(F,nt))};{const X=D(-.1,.34);for(let it=0;it<8;it++){const rt=it/8*Math.PI*2,gt=(it+1)/8*Math.PI*2,Lt=D(-.1+Math.cos(rt)*.075,.34+Math.sin(rt)*.075),Yt=D(-.1+Math.cos(gt)*.075,.34+Math.sin(gt)*.075);Rr(a,X,Lt,Yt,[X[0],X[2]],[Lt[0],Lt[2]],[Yt[0],Yt[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),kn(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const X=115*Math.PI/180,it=348*Math.PI/180,rt=12;for(let gt=0;gt<rt;gt++){const Lt=xt(X,it,gt/rt),Yt=xt(X,it,(gt+1)/rt),Nt=Math.cos(Lt),Jt=Math.sin(Lt),a0=Math.cos(Yt),r0=Math.sin(Yt);kn(a,D(-.1+Nt*.14,-.17+Jt*.14),D(-.1+Nt*.22,-.17+Jt*.22),D(-.1+a0*.22,-.17+r0*.22),D(-.1+a0*.14,-.17+r0*.14))}}}{const E=K=>-.32*Math.sin(Ao((K-1.5)/7,0,1)*Math.PI),L=K=>{const[nt,X]=dt(A,K,1.95),it=St(nt,X)+.008,rt=2.38+E(K),gt=Math.max(rt+.92,3.28),[Lt,Yt]=dt(A,K,rt),[Nt,Jt]=dt(A,K,gt),a0=Math.max(St(Lt,Yt)+.28,St(Nt,Jt)+.16);return{yFoot:it,yTop:a0}},R=L(2.452),D=L(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,F=(K,nt,X,it)=>{const[rt,gt]=dt(A,K,nt);return[rt,xt(it.yFoot,it.yTop,X),gt]},C=4;for(let K=0;K<C;K++){const nt=K/C,X=(K+1)/C,it=xt(1.95,3.25,nt),rt=xt(1.95,3.25,X);ho(u,[F(2.452,it,nt,R),F(2.452,rt,X,R),F(3.948,rt,X,D),F(3.948,it,nt,D)],.14,j)}}{const[I,G]=Mo.binYard.front,P=Ge(I,[G[0]-I[0],G[1]-I[1]]);Vo(a,P,5.2,7.3,-2.35,-2.25,1,.1,i),Vo(a,P,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const G=k2,_=G-.24,[E,L]=wc,R=Array.from({length:36},(C,K)=>{const nt=K/36*Math.PI*2,X=Math.cos(nt),it=Math.sin(nt),rt=[E+X*G,L+it*G],gt=[E+X*_,L+it*_],Lt=St(rt[0],rt[1]),Yt=St(gt[0],gt[1]);return{left:rt,right:gt,base:Math.min(Lt,Yt)-.12,top:Math.max(Lt,Yt)+.18}});hl(g,R);const D=3,j=(C,K)=>{const nt=K/36*Math.PI*2,X=E+Math.cos(nt)*C,it=L+Math.sin(nt)*C;return[X,St(X,it)+.14,it]},F=[E,St(E,L)+.14,L];for(let C=0;C<36;C++){const K=(C+1)%36,nt=(_+.02)/D,X=j(nt,C),it=j(nt,K);Rr(m,F,it,X,[E,L],[it[0],it[2]],[X[0],X[2]]);for(let rt=1;rt<D;rt++){const gt=(_+.02)*rt/D,Lt=(_+.02)*(rt+1)/D;kn(m,j(gt,C),j(Lt,C),j(Lt,K),j(gt,K))}}}for(const[I,G]of s){const P={ox:I,oz:G,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,E=[dt(P,-_,-_),dt(P,_,-_),dt(P,_,_),dt(P,-_,_)];Is(g,E,.12,.16,.1,St,!0,.5);const L=.4,R=St(I,G)+.13,D=(j,F)=>{const[C,K]=dt(P,j,F);return[C,R,K]};ho(m,[D(-L,-L),D(-L,L),D(L,L),D(L,-L)],.14)}{const I=Yo("picasso-gatehouse-island"),G=Yo("picasso-gatehouse-lawn");Bo(l,I,1.5,(_,E)=>St(_,E)+.15),Is(g,I,.18,.165,.12,St,!0,.8),Bo(d,G,1.2,(_,E)=>St(_,E)+.195),Is(g,G,.14,.215,.08,St,!0,.8);const P=Yo("picasso-entry-planter");Bo(m,P,1,(_,E)=>St(_,E)+.22),Is(g,P,.18,.25,.12,St,!0,.7)}}{const c=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),u=o(t.base.soil),g=o(t.gravel),m=o(t.base.coping),d=o(t.base.poolTile),[l,i]=ls.southRow.points,f=Ge(l,[i[0]-l[0],i[1]-l[1]]),r=[-f.cx,0,-f.cz],p=-1.2,w=2.45,b=3.95,x=13.4,z=E=>{const L=Ao((E-1.5)/7,0,1);return-.32*Math.sin(L*Math.PI)},y=E=>{const L=2.38+z(E),R=L+.44,D=Math.max(R+.48,3.28),[j,F]=dt(f,E,L),[C,K]=dt(f,E,R),[nt,X]=dt(f,E,D),it=St(j,F),rt=Math.max(it+.28,St(nt,X)+.16),gt=(it+rt)*.5;return{c1:L,c2:R,c3:D,x1:j,z1:F,x2:C,z2:K,x3:nt,z3:X,y0:it,y1:gt,y2:rt}},S=[[p,w,8],[b,x,20]];for(const[E,L,R]of S){for(let D=0;D<R;D++){const j=xt(E,L,D/R),F=xt(E,L,(D+1)/R),C=y(j),K=y(F);aa(c,[C.x1,C.y0-.02,C.z1],[K.x1,K.y0-.02,K.z1],[K.x1,K.y1-.025,K.z1],[C.x1,C.y1-.025,C.z1],[j,0],[F,0],[F,.154],[j,.154],r);const[nt,X]=dt(f,j,C.c1-.02),[it,rt]=dt(f,F,K.c1-.02);ho(a,[[nt,C.y1,X],[C.x2,C.y1,C.z2],[K.x2,K.y1,K.z2],[it,K.y1,rt]],.032),aa(c,[C.x2,C.y1,C.z2],[K.x2,K.y1,K.z2],[K.x2,K.y2-.025,K.z2],[C.x2,C.y2-.025,C.z2],[j,0],[F,0],[F,.154],[j,.154],r);const[gt,Lt]=dt(f,j,C.c2-.02),[Yt,Nt]=dt(f,F,K.c2-.02);ho(a,[[gt,C.y2,Lt],[C.x3,C.y2,C.z3],[K.x3,K.y2,K.z3],[Yt,K.y2,Nt]],.035)}for(const[D,j]of[[E,E+.06],[L-.06,L]]){const F=y(D),C=y(j),K=Math.min(F.y0,C.y0)-.14,nt=(X,it,rt)=>{const[gt,Lt]=dt(f,X,it);return[gt,rt,Lt]};ho(h,[nt(D,F.c1+.004,F.y1-.025),nt(D,F.c2+.004,F.y1-.025),nt(j,C.c2+.004,C.y1-.025),nt(j,C.c1+.004,C.y1-.025)],.12,K),ho(h,[nt(D,F.c2+.004,F.y2-.025),nt(D,F.c3,F.y2-.025),nt(j,C.c3,C.y2-.025),nt(j,C.c2+.004,C.y2-.025)],.14,K)}}const M=us.parterre.corners,k=Yo("picasso-formal-garden-courtyard"),[A]=U0(f,Js[0][0],Js[0][1]),[T]=U0(f,Js[1][0],Js[1][1]),I=[dt(f,A,3.25),dt(f,T,3.25),k[1],k[0],k[10],k[9],Js[3],Js[4]],G=(E,L)=>{const[R,D]=U0(f,E,L),j=St(E,L);if(R>=p-.5&&R<=x+.5&&D<5.65){const F=y(Ao(R,p,x)),C=Math.max(.02,F.y2-St(F.x3,F.z3));return j+xt(C,.02,cn(3.25,5.65,D))}return j+.02};Bo(a,I,1.8,G),Cs(a,I,1.8,G,.45),Bo(a,k,1.8,(E,L)=>St(E,L)+.02,[M]),Cs(a,k,1.8,(E,L)=>St(E,L)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Is(h,P,.2,.24,.12,St,!0,.7),Bo(u,ur(P,.08),1,(E,L)=>St(E,L)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Is(h,_,.2,.24,.12,St,!0,.7),Bo(u,ur(_,.08),1,(E,L)=>St(E,L)+.18),Is(h,M,us.parterre.kerb.width,us.parterre.kerb.height,.14,St,!0,.9),Bo(g,ur(M,us.parterre.kerb.width*.45),1.5,(E,L)=>St(E,L)+.04);{const{centre:E,outerRadius:L,rimHeight:R,tierHeight:D}=us.parterre.fountain,[j,F]=E,C=St(j,F)+.04,K=L-.2,nt=[[L+.04,-.1],[L,R-.06],[L+.05,R-.05],[L+.05,R],[K-.02,R],[K-.02,R-.06],[K,R-.06],[K,.08]];Xi(m,j,C,F,nt,32),Ki(d,j,C+R-.08,F,K-.01,32),Xi(m,j,C,F,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Ki(d,j,C+.92,F,.56,24)}}{const c=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),u=o(t.base.junctionStone),g=o(t.base.ironBlack),m=o(t.castIronGrate),d=o(t.base.terracotta),l=[vc[0],...mc];Yi(c,l,3.2,3.2,1.5,4,St,.45),Vo(c,ys,0,24,-12,-3,2,2.25,(x,z)=>St(x,z)-.005,(x,z,y,S)=>[y,S]);const i=Yo("picasso-hotel-apron");Bo(c,i,2,(x,z)=>St(x,z)-.004),Cs(c,i,2,(x,z)=>St(x,z)-.004,.45);const f=Yo("picasso-beach-road-forecourt");Bo(c,f,2,(x,z)=>St(x,z)-.004),Cs(c,f,2,(x,z)=>St(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=E1(y,S),[k,A]=go(Ao(M,24,68),7.2);return Math.min(St(y,S),St(k,A)+.08)-.007};Bo(c,x,1.5,z),Cs(c,x,1.5,z,.55)}const r=Yo("picasso-service-pavement");Bo(a,r,1.2,(x,z)=>St(x,z)+.12),Cs(a,r,1.2,(x,z)=>St(x,z)+.12,.48);const p=[r[0],r[14],r[13],r[12]];Is(u,p,.14,.125,.45,St,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,T,I]=x[M],[G,P,_,E]=x[M+1],L=Math.max(2,Math.ceil((G-k)/1.4));for(let R=0;R<L;R++){const D=R/L,j=(R+1)/L,F=xt(k,G,D),C=xt(k,G,j),K=xt(A,P,D),nt=xt(A,P,j),X=xt(T,_,D),it=xt(T,_,j),rt=St(...go(F,K))+xt(I,E,D),gt=St(...go(C,nt))+xt(I,E,j),[Lt,Yt]=go(F,K),[Nt,Jt]=go(C,nt),[a0,r0]=go(F,X),[V0,w0]=go(C,it);M===0&&R===0&&z.push([Lt,Yt]),z.push([Nt,Jt]),ho(a,[[a0,rt,r0],[Lt,rt,Yt],[Nt,gt,Jt],[V0,gt,w0]],.52)}}Is(u,z,.14,.09,.48,St,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],T=Math.hypot(A[0]-k[0],A[1]-k[1]);if(T<.05)continue;const I=Ge(k,[A[0]-k[0],A[1]-k[1]]),G=Math.max(2,Math.ceil(T/1.4));for(let P=0;P<G;P++){const _=xt(0,T,P/G),E=xt(0,T,(P+1)/G),[L,R]=dt(I,_,-.78),[D,j]=dt(I,E,-.78),[F,C]=dt(I,_,.3),[K,nt]=dt(I,E,.3),X=St(L,R)+.06,it=St(D,j)+.06;P===0&&S.push([L,R]),S.push([D,j]),ho(a,[[F,X,C],[L,X,R],[D,it,j],[K,it,nt]],.52)}}Is(u,S,.14,.07,.48,St,!1,.8)}{const x=Mo.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,T)=>{const[I,G]=go(k,A);return[I,St(I,G)+T,G]};for(let k=0;k<S;k++){const A=xt(x.to,x.from,k/S),T=xt(x.to,x.from,(k+1)/S),I=xt(.01,x.rise,k/S),G=xt(.01,x.rise,(k+1)/S);ho(a,[M(A,y,I),M(A,z,I),M(T,z,G),M(T,y,G)],.14)}ho(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Yo("picasso-beach-lane-concrete");Bo(a,w,1.6,(x,z)=>St(x,z)-.008),Cs(a,w,1.6,(x,z)=>St(x,z)-.008,.45),Vo(h,La,0,Wa,-1.7,1.7,1,.85,(x,z)=>St(x,z)+.004,(x,z)=>[x,-z]);{const x=Wa-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,T]=Zs(S,M);return[A,St(A,T)+k,T]};for(let S=0;S<z;S++){const M=xt(0,x,S/z),k=xt(0,x,(S+1)/z);ho(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}Is(u,[Zs(0,-1.65),Zs(x,-1.65)],.14,.125,.45,St,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,T=z+M,I=x-k,G=x+k,P=(F,C,K)=>{const[nt,X]=Zs(F,C);return[nt,St(nt,X)+K,X]},_=.035,E=Math.max(4,Math.round(y/.5));ho(g,[P(I,T,.008),P(I,A,.008),P(G,A,.008),P(G,T,.008)],.045),ho(g,[P(I,T,.015),P(I,A,.015),P(I+_,A,.015),P(I+_,T,.015)],.04),ho(g,[P(G-_,T,.015),P(G-_,A,.015),P(G,A,.015),P(G,T,.015)],.04),ho(g,[P(I,A+_,.015),P(I,A,.015),P(G,A,.015),P(G,A+_,.015)],.04),ho(g,[P(I,T,.015),P(I,T-_,.015),P(G,T-_,.015),P(G,T,.015)],.04);const L=A+_,R=T-_,D=I+_,j=G-_;for(let F=0;F<E;F++){const C=xt(L,R,F/E),K=xt(L,R,(F+1)/E),nt=F/E*y,X=(F+1)/E*y;Pc(m,P(D,C,.016),P(D,K,.016),P(j,K,.016),P(j,C,.016),[nt,0],[X,0],[X,.5],[nt,.5])}};b(16,0,3.3,.38);{const[x,z]=bn.mouth.grate.centre,[y,S]=U0(La,x,z);b(y,-S,bn.mouth.grate.length,bn.mouth.grate.width)}Vo(d,La,34.95,Wa,-5.5,6.5,.55,.85,(x,z)=>St(x,z)-.02,(x,z,y,S)=>[y,S]),Vo(d,La,Wa,40,-5.5,6.5,.85,.85,(x,z)=>St(x,z)+.003,(x,z,y,S)=>[y,S]),Cs(d,[Zs(34.95,5.5),Zs(34.95,-6.5),Zs(40,-6.5),Zs(40,5.5)],1.5,(x,z)=>St(x,z)-.02,.45)}{const c=o(e),a=[vc[0],...mc],h=[Ue(123,0),Ue(140.5,0)],u=Yo("picasso-service-pavement"),g=[Na,Ba,Js,Yo("picasso-formal-garden-courtyard"),u,Yo("picasso-hotel-apron"),Yo("picasso-beach-road-forecourt"),Yo("picasso-beach-lane-concrete"),Yo("picasso-west-lawn-strip"),Yo("picasso-west-brick-path")],m=(z,y)=>{let S=Math.min(Math.max(0,bs(z,y,a)-3.2),Math.max(0,bs(z,y,Wn)-1),Math.max(0,bs(z,y,I1)-3),Math.max(0,bs(z,y,h)-2.2));if(S>0){for(const L of g)if(S=Math.min(S,df(z,y,L)),S===0)break}const M=cn(-112,-118,z)*cn(-32,-38,y),k=xt(.1,.12,M);let A=S<=4?.35:xt(.35,k,cn(4,8,S)),T=St(z,y);const[I,G]=E1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,_=I>=20&&I<=78&&G>=-4&&G<=8;if((P||_)&&(A=Math.max(A,.45),_||G<=9.5)){const[L,R]=go(Ao(I,20,74),7.5);T=Math.min(T,St(L,R))}let E=T-A;return y>=100&&z>=10?E=Math.min(E,-2.65):y>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},d=Ue(123,-6),l=Ue(123,3),i=Math.max(-75,Ue(123,0)[0]+18),f=[d,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ko.z0],[Ko.x1,Ko.z0],[Ko.x1,Ko.z1],[-84,Ko.z1],[-84,34],l];Bo(c,f,2,m,[u]);const r=(z,y,S)=>{const M=D1(z,y,!1),k=(A,T,I,G,P,_,E,L,R)=>{const D=Math.max(P,E),j=Math.max(_,L),F=Math.min(P,E)-.04,C=Math.min(_,L)-.04,nt=P+_>=E+L?R:[-R[0],0,-R[2]];aa(c,[A[0],F,A[1]],[T[0],C,T[1]],[T[0],j,T[1]],[A[0],D,A[1]],[I,F],[G,C],[G,j],[I,D],nt)};for(let A=0;A+1<M.length;A++){const T=M[A].p,I=M[A+1].p,G=M[A].s,P=M[A+1].s,_=I[0]-T[0],E=I[1]-T[1],L=Math.hypot(_,E);if(L<1e-5)continue;const R=[-E/L,0,_/L],D=m(T[0],T[1]),j=m(I[0],I[1]),F=S(T[0],T[1]),C=S(I[0],I[1]),K=D-F,nt=j-C;if(K*nt<-1e-6){const X=-K/(nt-K),it=[xt(T[0],I[0],X),xt(T[1],I[1],X)],rt=xt(G,P,X),gt=xt(D,j,X);k(T,it,G,rt,D,gt,F,gt,R),k(it,I,rt,P,gt,j,gt,C,R)}else k(T,I,G,P,D,j,F,C,R)}};r([[-145,-35],[-118,-35],d],1,()=>0),r([l,[-84,34],[-84,Ko.z1],[i,Ko.z1]],1,()=>0);const p=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>Ue(123,z)),x=z=>z<=-5?xt(0,p,Ao(z+6,0,1)):z>=2?xt(p,0,Ao(z-2,0,1)):p;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],T=k[1]-M[1],I=Math.hypot(A,T);if(I<1e-5)continue;const G=[-T/I,0,A/I],P=m(M[0],M[1]),_=m(k[0],k[1]),E=x(y),L=x(S),R=P-E,D=_-L,j=(F,C,K,nt,X,it,rt,gt)=>{const Lt=Math.max(X,rt),Yt=Math.max(it,gt),Nt=Math.min(X,rt)-.04,Jt=Math.min(it,gt)-.04,a0=X+it>=rt+gt?G:[-G[0],0,-G[2]];aa(c,[F[0],Nt,F[1]],[C[0],Jt,C[1]],[C[0],Yt,C[1]],[F[0],Lt,F[1]],[K,Nt],[nt,Jt],[nt,Yt],[K,Lt],a0)};if(R*D<-1e-6){const F=-R/(D-R),C=[xt(M[0],k[0],F),xt(M[1],k[1],F)],K=xt(y,S,F),nt=xt(P,_,F);j(M,C,y,K,P,nt,E,nt),j(C,k,K,S,nt,_,nt,L)}else j(M,k,y,S,P,_,E,L)}}{const c=o(t.sea),a=-120,h=220,u=106,g=330,m=-2.6,d=1.2,l=12,i=8;for(let f=0;f<l;f++){const r=xt(a,h,f/l),p=xt(a,h,(f+1)/l);for(let w=0;w<i;w++){const b=xt(u,g,w/i),x=xt(u,g,(w+1)/i),z=xt(m,d,w/i),y=xt(m,d,(w+1)/i);Pc(c,[r,z,b],[p,z,b],[p,y,x],[r,y,x],[r,b],[p,b],[p,x],[r,x])}}}}const qo=`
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
`;function mf(t){if(typeof document>"u")return new v2({color:14540253,roughness:.55});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<o.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new L1(o);return s.colorSpace=Wc,s.anisotropy=4,fe({key:"x3-sign",params:{map:s},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function vf(t){const o=new Map,e=T=>{let I=o.get(T);return I||(I=mf(T),o.set(T,I)),I},n=fe({key:"x3-asphalt",surface:qo+`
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
}`}),s=fe({key:"x3-stripe",surface:qo+`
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
}`}),c=fe({key:"x3-blue-paint",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=fe({key:"x3-concrete",surface:qo+`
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
}`}),h=fe({key:"x3-lane-concrete",surface:qo+`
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
}`}),u=fe({key:"x3-azulejo",surface:qo+`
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
}`}),g=fe({key:"x3-gravel",surface:qo+`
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
}`}),m=fe({key:"x3-bin-dado",surface:qo+`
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
}`}),d=fe({key:"x3-plaster",surface:qo+`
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
}`}),l=fe({key:"x3-sandstone",surface:qo+`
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
}`}),i=fe({key:"x3-red-stripe",surface:qo+`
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
}`}),f=fe({key:"x3-blue-bollard",surface:qo+`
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
}`}),r=fe({key:"x3-car-paint",surface:qo+`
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
}`}),p=fe({key:"x3-car-glass",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=fe({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=fe({key:"x3-yellow-bin",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=fe({key:"x3-green-igloo",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=fe({key:"x3-grey-bin",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=fe({key:"x3-maroon-metal",surface:qo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=fe({key:"x3-foliage",params:{side:ts},translucency:!0,surface:qo+`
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
}`}),M=fe({key:"x3-sea",surface:`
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
}`}),k=fe({key:"x3-breeze-block",surface:qo+`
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
}`}),A=fe({key:"x3-cast-grate",surface:qo+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:c,concrete:a,laneConcrete:h,azulejo:u,gravel:g,binDado:m,plaster:d,sandstone:l,redStripe:i,blueBollard:f,carPaint:r,carGlass:p,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const zt=(t,o,e)=>new lt(t,o,e);function gf(t,o,e){let n=e[0],s=1/0;for(let c=0;c+1<e.length;c++){const[a,h]=e[c],[u,g]=e[c+1],m=u-a,d=g-h,l=m*m+d*d,i=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-h)*d)/l)):0,f=a+m*i,r=h+d*i,p=(t-f)*(t-f)+(o-r)*(o-r);p<s&&(s=p,n=[f,r])}return n}function mr(t,o){const[e,n]=gf(t,o,Wn);return St(e,n)-.03}function co(t,o,e,n,s,c,a,h,u,g,m){const d=-s,l=n,i=(f,r,p)=>[o+n*f+d*p,r,e+s*f+l*p];t.quad(i(c,g,u),i(a,g,u),i(a,m,u),i(c,m,u)),t.quad(i(a,g,h),i(c,g,h),i(c,m,h),i(a,m,h)),t.quad(i(a,g,u),i(a,g,h),i(a,m,h),i(a,m,u)),t.quad(i(c,g,h),i(c,g,u),i(c,m,u),i(c,m,h)),t.quad(i(c,m,u),i(a,m,u),i(a,m,h),i(c,m,h)),t.quad(i(c,g,h),i(a,g,h),i(a,g,u),i(c,g,u))}function vs(t,o,e){const[n,s,c,a]=o,[h,u,g,m]=e;t.quad(a,c,g,m),t.quad(s,n,h,u),t.quad(c,s,u,g),t.quad(n,a,m,h),t.quad(m,g,u,h),t.quad(n,s,c,a)}function $c(t,o,e,n,s,c,a,h){const u=new lt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),g=o.clone().add(new lt(Math.cos(e)*n,c-a,Math.sin(e)*n)),m=o.clone().lerp(g,.48);m.y+=a*.28,t.seed=h,t.quad(Ke(o),Ke(m.clone().add(u)),Ke(g),Ke(m.sub(u)))}function uo(t,o,e,n,s,c,a,h){const u=e.clone().normalize(),g=Math.abs(u.y)>.92?zt(1,0,0):zt(0,1,0),m=u.clone().cross(g).normalize(),d=m.clone().cross(u).normalize(),l=Math.cos(c),i=Math.sin(c),f=m.clone().multiplyScalar(l).addScaledVector(d,i).multiplyScalar(s*.5),r=d.clone().multiplyScalar(l).addScaledVector(m,-i),p=o.clone().addScaledVector(u,n),w=o.clone().addScaledVector(u,n*.48).addScaledVector(r,a);t.seed=h,t.quad(Ke(o),Ke(w.clone().add(f)),Ke(p),Ke(w.clone().sub(f)))}function Ac(t,o,e,n,s,c,a,h,u,g,m){const d=n.clone().addScaledVector(s,c);c0(t,n,d,.011,.004,4);for(let l=0;l<u;l++){const i=.25+.75*l/Math.max(1,u-1),f=n.clone().lerp(d,i),r=l*2.39996+e()*.55,p=a*v(e,.78,1.22),w=h*v(e,.8,1.2),b=p*v(e,.22,.65),x=p*v(e,.16,.44);$c(o,f,r,p,w,b,x,v(e,g,m))}}function rn(t,o,e,n,s,c,a,h=18,u){const g=u??St(s,c),m=n()*Math.PI*2,d=v(n,.18,.52),l=11;let i=zt(s,g-.18,c);for(let p=1;p<=l;p++){const w=p/l,b=Math.sin(w*Math.PI*.78)*d,x=zt(s+Math.cos(m)*b,g-.18+(a+.18)*w,c+Math.sin(m)*b),z=xt(.29,.145,(p-1)/l)*(p===1?1.12:1),y=xt(.29,.145,w)*(1+.05*(p%2*2-1));c0(t,i,x,z,y,7),i=x}const f=i.clone().add(zt(0,.34,0));c0(t,i.clone().add(zt(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const w=p/6*Math.PI*2+n()*.3,b=i.clone().add(zt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=i.clone().add(zt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));c0(t,b,x,.036,.012,4)}const r=i.clone().add(zt(0,.18,0));for(let p=0;p<h;p++){const w=p<5?0:p<12?1:2,b=p*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*v(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,T=5;let I=r.clone();for(let G=1;G<=T;G++){const P=G/T,_=Math.sin(P*Math.PI*.85)*k+P*P*A,E=r.clone().add(zt(x*M*P,_,z*M*P));c0(o,I,E,xt(.028,.008,(G-1)/T),xt(.028,.005,P),4);const L=G===1?1:2;for(let R=0;R<L;R++){const D=(R+.5)/L,j=(G-1+D)/T;if(j<.16)continue;const F=I.clone().lerp(E,D),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),K=(.36+.44*C)*v(n,.88,1.12),nt=.055+.03*C,X=v(n,.55,.88);for(const it of[-1,1]){const rt=zt(y*it*.76+x*.48,.24-.55*j,S*it*.76+z*.48).normalize(),gt=F.clone().addScaledVector(rt,K*.52);gt.y+=.05;const Lt=F.clone().addScaledVector(rt,K);Lt.y-=K*.36;const Yt=zt(x*nt*.5,.02,z*nt*.5);e.seed=X,e.quad(Ke(F),Ke(gt.clone().add(Yt)),Ke(Lt),Ke(gt.clone().sub(Yt)))}}I=E}}}function Ma(t,o,e,n,s,c,a,h=0){const u=St(s,c)+h,g=1.05*a,m=zt(s,u-.16-h,c),d=zt(s+v(n,-.06,.06),u+g,c+v(n,-.06,.06));c0(t,m,d,.19*a,.15*a,7);const l=13;for(let i=0;i<l;i++){const f=i*2.39996+n()*.25,r=i<4?.88:i<9?.52:.16,p=(.72+n()*.28)*a,w=Math.cos(f),b=Math.sin(f),x=d.clone().add(zt(w*p*Math.cos(r),Math.sin(r)*p,b*p*Math.cos(r)));c0(o,d,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=f+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;$c(e,x,S,M,.095*a,k,A,v(n,.42,.78))}}}function wf(t,o,e,n,s,c,a=.16){const h=St(n,s),u=h+a,g=zt(n,u+.68,s);c0(t,zt(n,h-.15,s),g,.19,.135,8);const m=zt(n,u+c,s);c0(o,g.clone().add(zt(0,-.06,0)),m,.115,.062,6);for(let d=0;d<18;d++){const l=d*2.39996+v(e,-.18,.18),i=d/18,f=zt(n+Math.cos(l)*.05,u+.56+i*.55,s+Math.sin(l)*.05),r=.28+v(e,.14,.62),p=n+Math.cos(l)*r,w=s+Math.sin(l)*r,b=zt(p,f.y+v(e,.16,.34),w),x=u+c*v(e,.62,.98),z=zt(p+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(c0(o,f,b,.088,.072,6),c0(o,b,z,.074,.042,6),d%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=zt(S,y.y+.16,M),A=zt(S,x-v(e,.12,.36),M);c0(o,y,k,.058,.048,6),c0(o,k,A,.05,.03,6)}}}function vr(t,o,e,n,s,c,a=0){const h=St(n,s),u=zt(n,h+a+.42*c,s);c0(t,zt(n,h-.14,s),u,.085*c,.065*c,6);for(let g=0;g<20;g++){const m=g/20,d=g*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*c,i=(.58*m-.06)*c,f=.07*c,r=u.clone().add(zt(0,(m-.5)*.14*c,0));$c(o,r,d,l,.075*c,i,f,v(e,.32,.65))}}function Ec(t,o,e,n,s,c=20,a=1,h=1){const u=s.length;if(u<2)return;const g=[];for(let l=0;l<u;l++){const i=s[Math.max(0,l-1)],f=s[Math.min(u-1,l+1)],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p)||1;g.push([p/w,-r/w])}const m=c+1,d=t.vertexCount;for(let l=0;l<u;l++){const[i,f]=s[l],[r,p]=g[l],w=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let b=0;b<=c;b++){const x=b/c*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/c*a;t.vertex([o+z*i,e+f,n+y*i],i<1e-5?[0,p>=0?1:-1,0]:[z*r,p,y*r],S,w)}}for(let l=0;l+1<u;l++)for(let i=0;i<c;i++){const f=d+l*m+i,r=d+l*m+i+1,p=d+(l+1)*m+i,w=d+(l+1)*m+i+1;t.tri(r,f,p),t.tri(r,p,w)}}function za(t,o,e,n,s,c,a,h=10,u=6){const g=h+1,m=t.vertexCount;for(let d=0;d<=u;d++){const l=-Math.PI*.5+d/u*Math.PI,i=Math.cos(l),f=Math.sin(l);for(let r=0;r<=h;r++){const p=r/h*Math.PI*2,w=Math.cos(p),b=Math.sin(p),x=w*i,z=f,y=b*i;t.vertex([o+x*s,e+z*c,n+y*a],[x,z,y],r/h,d/u)}}for(let d=0;d<u;d++)for(let l=0;l<h;l++){const i=m+d*g+l,f=m+d*g+l+1,r=m+(d+1)*g+l,p=m+(d+1)*g+l+1;t.tri(f,i,r),t.tri(f,r,p)}}function xf(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const c=[];o||c.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],g=n[(h+1)%n.length];c.push([u[0]*.75+g[0]*.25,u[1]*.75+g[1]*.25]),c.push([u[0]*.25+g[0]*.75,u[1]*.25+g[1]*.75])}o||c.push(n[n.length-1]),n=c}return n}function Sa(t,o,e,n,s,c,a,h=0,u=.12,g=.38,m=2,d=St){const l=m>0?xf(n,a,m):[...n],i=l.length;if(i<(a?3:2))return;const r=s*.82*.5,p=c*.93,w=Math.min(.1,p*.2),b=Math.min(.075,r*.28),x=[];for(let M=0;M<i;M++){const k=l[a?(M-1+i)%i:Math.max(0,M-1)],A=l[M],T=l[a?(M+1)%i:Math.min(i-1,M+1)];let I=A[0]-k[0],G=A[1]-k[1];const P=Math.hypot(I,G);P>1e-6&&(I/=P,G/=P);let _=T[0]-A[0],E=T[1]-A[1];const L=Math.hypot(_,E);L>1e-6&&(_/=L,E/=L);let R=P>1e-6&&L>1e-6?I+_:L>1e-6?_:I,D=P>1e-6&&L>1e-6?G+E:L>1e-6?E:G;const j=Math.hypot(R,D)||1;R/=j,D/=j;const F=-D,C=R;let K=1;if(P>1e-6&&L>1e-6){const nt=F*-G+C*I;K=nt>.4?Math.min(1.35,1/nt):1.35}x.push({rx:F,rz:C,scale:K})}const z=l.map(([M,k])=>d(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?i:i-1;for(let M=0;M<S;M++){const k=(M+1)%i,A=z[M]-.14,T=z[k]-.14,I=z[M]+h+p,G=z[k]+h+p,P=I-w,_=G-w;t.quad(y(M,r,A),y(k,r,T),y(k,r*.96,_),y(M,r*.96,P)),t.quad(y(M,r*.96,P),y(k,r*.96,_),y(k,r-b,G),y(M,r-b,I)),t.quad(y(k,-r,T),y(M,-r,A),y(M,-r*.96,P),y(k,-r*.96,_)),t.quad(y(k,-r*.96,_),y(M,-r*.96,P),y(M,-(r-b),I),y(k,-(r-b),G)),t.quad(y(M,-(r-b),I),y(M,r-b,I),y(k,r-b,G),y(k,-(r-b),G)),t.quad(y(M,r,A),y(M,-r,A),y(k,-r,T),y(k,r,T))}if(!a){const M=z[0]-.14,k=z[0]+h+p;t.quad(y(0,-r,M),y(0,r,M),y(0,r-b,k),y(0,-(r-b),k));const A=i-1,T=z[A]-.14,I=z[A]+h+p;t.quad(y(A,r,T),y(A,-r,T),y(A,-(r-b),I),y(A,r-b,I))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%i],T=A[0]-k[0],I=A[1]-k[1],G=Math.hypot(T,I);if(G<.04)continue;const P=T/G,_=I/G,E=-_,L=P,R=Math.max(1,Math.round(G/.19));for(let D=0;D<R;D++){const j=(D+.5+v(e,-.22,.22))/R,F=k[0]+T*j,C=k[1]+I*j,K=d(F,C)+h,nt=c>.9?4:3;for(const X of[-1,1])for(let it=0;it<nt;it++){const rt=(it+.5+v(e,-.2,.2))/nt,gt=K+c*(.08+.84*rt),Lt=X*r*(it===nt-1?.88:.98),Yt=zt(F+E*Lt,gt,C+L*Lt),Nt=zt(E*X*v(e,.45,.95)+P*v(e,-.75,.75),v(e,-.22,.62),L*X*v(e,.45,.95)+_*v(e,-.75,.75));uo(o,Yt,Nt,v(e,.12,.19),v(e,.08,.13),v(e,-1.1,1.1),.02,v(e,u,g))}for(const X of[-.6,0,.6]){const it=X*r+v(e,-.04,.04),rt=zt(F+E*it,K+c*v(e,.88,.97),C+L*it),gt=zt(E*v(e,-.65,.65)+P*v(e,-.75,.75),v(e,.28,.8),L*v(e,-.65,.65)+_*v(e,-.75,.75));uo(o,rt,gt,v(e,.13,.2),v(e,.09,.14),v(e,-1.2,1.2),.022,v(e,u,g))}}}}function ka(t,o,e,n,s,c,a=0){const h=St(n,s)+a,u=zt(n,h-.14,s),g=16;for(let m=0;m<g;m++){const d=m<6?0:m<12?1:2,l=m*2.39996+v(e,-.22,.22),i=(d===0?.22:d===1?.52:.76)*c*v(e,.82,1.18),f=(d===0?1.42:d===1?1.12:.78)*c*v(e,.86,1.14),r=Math.cos(l),p=Math.sin(l),w=zt(n+r*i,h+f,s+p*i);c0(t,u,w,.026*c,.015*c,5);const b=(d===0?.78:d===1?.88:.74)*c*v(e,.88,1.14),x=(.28+.08*(1-d*.2))*c*v(e,.88,1.14),z=zt(r*.82,d===0?.72:d===1?.42:.16,p*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=zt(r*.94,d===0?.24:d===1?-.14:-.36,p*.94).normalize(),M=v(e,.44,.82);uo(o,w,z,b*.62,x,v(e,-.35,.35),.045*c,M),uo(o,y,S,b*.58,x*.86,v(e,-.45,.45),.035*c,M+.04)}}function nc(t,o,e,n,s,c,a,h,u=0,g=.14,m=.38,d=St){const l=h?s.length:s.length-1,i=c*.76,f=a*.9;for(let r=0;r<l;r++){const p=s[r],w=s[(r+1)%s.length],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let G=0;G<A;G++){const P=G/A,_=(G+1)/A,E=p[0]+b*P,L=p[1]+x*P,R=p[0]+b*_,D=p[1]+x*_,j=d(E,L),F=d(R,D),C=i*.5,K=[[E-M*C,j-.12,L-k*C],[R-M*C,F-.12,D-k*C],[R+M*C,F-.12,D+k*C],[E+M*C,j-.12,L+k*C]],nt=[[E-M*C*.94,j+u+f,L-k*C*.94],[R-M*C*.94,F+u+f,D-k*C*.94],[R+M*C*.94,F+u+f,D+k*C*.94],[E+M*C*.94,j+u+f,L+k*C*.94]];vs(t,K,nt)}const I=Math.max(1,Math.round(z/.42));for(let G=0;G<I;G++){const P=(G+.5)/I,_=p[0]+b*P+(n()-.5)*.06,E=p[1]+x*P+(n()-.5)*.06,L=d(_,E),R=L+u,D=zt(_,L-.12,E),j=zt(_,R+a*v(n,.78,.88),E);c0(o,D,j,.018,.008,4),Ac(o,e,n,j.clone(),zt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,g,m);for(const F of[-1,1]){const C=R+a*v(n,.36,.72),K=zt(_,C,E),nt=zt(M*F,v(n,.08,.45),k*F).normalize();Ac(o,e,n,K,nt,c*.44,.21,.11,4,g,m)}}}}function Zi(t,o,e,n,s,c,a,h,u=36,g=0,m=.14,d=.4){const i=a*.84*.5,f=h*.94,r=Math.min(.11,f*.18),p=Math.min(.085,i*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const _=P/u*Math.PI*2,E=Math.cos(_),L=Math.sin(_);w.push(E),b.push(L),x.push(St(n+E*c,s+L*c))}const z=(P,_,E)=>[n+w[P]*_,E,s+b[P]*_],y=c+i,S=c+i*.98,M=c+i-p,k=Math.max(.2,c-i),A=Math.max(.2,c-i*.98),T=Math.max(.2,c-i+p);for(let P=0;P<u;P++){const _=(P+1)%u,E=x[P]-.12,L=x[_]-.12,R=x[P]+g+f,D=x[_]+g+f,j=R-r,F=D-r;t.quad(z(_,y,L),z(P,y,E),z(P,S,j),z(_,S,F)),t.quad(z(_,S,F),z(P,S,j),z(P,M,R),z(_,M,D)),t.quad(z(P,k,E),z(_,k,L),z(_,A,F),z(P,A,j)),t.quad(z(P,A,j),z(_,A,F),z(_,T,D),z(P,T,R)),t.quad(z(P,T,R),z(_,T,D),z(_,M,D),z(P,M,R)),t.quad(z(_,k,L),z(P,k,E),z(P,y,E),z(_,y,L))}const I=2*Math.PI*c,G=Math.max(u*2,Math.round(I/.21));for(let P=0;P<G;P++){const _=(P+v(e,-.25,.25))/G*Math.PI*2,E=Math.cos(_),L=Math.sin(_),R=-L,D=E,j=St(n+E*c,s+L*c)+g;for(let F=0;F<3;F++){const C=(F+.5+v(e,-.18,.18))/3,K=j+h*(.14+.78*C),nt=c+i*(F===2?.88:.96),X=zt(n+E*nt,K,s+L*nt);for(let it=0;it<2;it++){const rt=v(e,-.85,.85),gt=zt(E*v(e,.45,.95)+R*rt,v(e,-.25,.65),L*v(e,.45,.95)+D*rt);uo(o,X,gt,v(e,.16,.24),v(e,.11,.16),v(e,-1.1,1.1),v(e,.015,.035),v(e,m,d))}}for(let F=0;F<2;F++){const C=j+h*(.34+.42*F+v(e,-.06,.06)),K=Math.max(.2,c-i*.94),nt=zt(n+E*K,C,s+L*K),X=v(e,-.75,.75),it=zt(-E*v(e,.45,.9)+R*X,v(e,-.15,.55),-L*v(e,.45,.9)+D*X);uo(o,nt,it,v(e,.16,.23),v(e,.11,.16),v(e,-1,1),.025,v(e,m,d))}for(const F of[-i*.62,0,i*.62]){const C=c+F+v(e,-.05,.05),K=zt(n+E*C,j+h*v(e,.88,.96),s+L*C),nt=zt(E*v(e,-.65,.65)+R*v(e,-.75,.75),v(e,.28,.78),L*v(e,-.65,.65)+D*v(e,-.75,.75));uo(o,K,nt,v(e,.17,.25),v(e,.12,.17),v(e,-1.2,1.2),.025,v(e,m,d))}}}function ln(t,o,e,n,s,c,a,h,u,g=.24,m=5,d){const l=d??St(n,s),i=c*v(e,.34,.42),f=zt(n,l-.18,s),r=zt(n+v(e,-.14,.14),l+i*.55,s+v(e,-.14,.14)),p=zt(n+v(e,-.22,.22),l+i,s+v(e,-.22,.22));c0(t,f,r,g*1.15,g*.92,8),c0(t,r,p,g*.92,g*.74,8);for(let w=0;w<m;w++){const b=w/m*Math.PI*2+v(e,-.35,.35),x=a*v(e,.35,.56),z=(c-i)*v(e,.44,.65),y=p.clone().add(zt(Math.cos(b)*x,z,Math.sin(b)*x));c0(t,p,y,g*.52,g*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+v(e,-.22,.22),k=a*v(e,.32,.55),A=(c-i)*v(e,.18,.46),T=y.clone().add(zt(Math.cos(M)*k,A,Math.sin(M)*k));c0(t,y,T,g*.28,g*.11,5);for(let I=0;I<4;I++){const G=M+(I-1.5)*.85+e()*.3,P=zt(Math.cos(G),v(e,-.15,.58),Math.sin(G)).normalize(),_=y.clone().lerp(T,.55+.45*(I/3));Ac(t,o,e,_,P,v(e,.65,1.15),v(e,.42,.68),v(e,.24,.38),7,h,u)}}}}function bf(t,o,e,n,s,c,a,h=.34){const u=St(n,s),g=c*v(e,.33,.39),m=zt(n,u-.22,s),d=zt(n+v(e,-.12,.12),u+g*.54,s+v(e,-.12,.12)),l=zt(n+v(e,-.18,.18),u+g,s+v(e,-.18,.18));c0(t,m,d,h*1.18,h*.94,8),c0(t,d,l,h*.94,h*.78,8);const i=(p,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=v(e,-.45,.72),S=w*v(e,.08,.68),M=Math.cos(y),k=zt(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=p.clone().addScaledVector(k,S),T=k.clone().add(zt(v(e,-.35,.35),v(e,-.25,.42),v(e,-.35,.35))),I=v(e,.45,.75),G=I*v(e,.68,.86);uo(o,A,T,I,G,v(e,-1.25,1.25),I*v(e,.08,.18),v(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const w=p/f*Math.PI*2+v(e,-.24,.24),b=p%3===0,x=a*v(e,b?.3:.42,b?.5:.64),z=(c-g)*v(e,b?.48:.28,b?.68:.52),y=l.clone().add(zt(Math.cos(w)*x,z,Math.sin(w)*x));c0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+v(e,-.18,.18),k=a*v(e,.32,.56),A=(c-g)*v(e,b?.16:.04,b?.44:.34),T=y.clone().add(zt(Math.cos(M)*k,A,Math.sin(M)*k));T.y=Math.max(u+4.35,T.y),c0(t,y,T,h*.28,h*.11,5);const I=y.clone().lerp(T,.58);i(I,.95,10);for(let G=0;G<3;G++){const P=M+(G-1)*.72+v(e,-.22,.22),_=v(e,.85,1.45),E=v(e,-.18,.78),L=y.clone().lerp(T,.7+.3*(G/2)),R=L.clone().add(zt(Math.cos(P)*_,E,Math.sin(P)*_));R.y=Math.max(u+4.15,R.y),c0(t,L,R,.036,.012,4),i(R,1.05,14)}}}const r=u+c*.76;for(let p=0;p<18;p++){const w=p*2.39996+e()*.4,b=a*v(e,.14,.72),x=r+(1-b/(a*.85)*.55)*c*.19+v(e,-.4,.45);i(zt(n+Math.cos(w)*b,x,s+Math.sin(w)*b),1.15,10)}}function Zo(t,o,e,n,s=3,c=0,a=0){if(o.length<2)return;const h=[],u=[],g=o.length;for(let M=0;M+1<g;M++){const k=o[Math.max(0,M-1)],A=o[M],T=o[M+1],I=o[Math.min(g-1,M+2)],G=e[Math.max(0,M-1)],P=e[M],_=e[M+1],E=e[Math.min(g-1,M+2)],L=M===g-2?s+1:s;for(let R=0;R<L;R++){const D=R/s,j=D*D,F=j*D,C=(K,nt,X,it)=>.5*(2*nt+(-K+X)*D+(2*K-5*nt+4*X-it)*j+(-K+3*nt-3*X+it)*F);h.push(zt(C(k.x,A.x,T.x,I.x),C(k.y,A.y,T.y,I.y),C(k.z,A.z,T.z,I.z))),u.push(Math.max(.004,C(G,P,_,E)))}}const m=h.length,d=n+1,l=[];for(let M=0;M<m;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(m-1,M+1)];l.push(A.clone().sub(k).normalize())}const i=[],f=[],r=l[0],p=Math.abs(r.y)>.92?zt(1,0,0):zt(0,1,0);let w=r.clone().cross(p).normalize();for(let M=0;M<m;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?zt(1,0,0):zt(0,1,0)).normalize();const T=k.clone().cross(w).normalize();i.push(w.clone()),f.push(T)}const b=[],x=[],z=[0];for(let M=1;M<m;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<m;M++){const k=M/Math.max(1,m-1),A=M===0?u[1]-u[0]:M===m-1?u[m-1]-u[m-2]:(u[M+1]-u[M-1])*.5,T=M===0?Math.max(1e-4,z[1]-z[0]):M===m-1?Math.max(1e-4,z[m-1]-z[m-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),I=A/T,G=[],P=[];for(let _=0;_<=n;_++){const E=_/n*Math.PI*2,L=Math.cos(E),R=Math.sin(E),D=i[M].clone().multiplyScalar(L).addScaledVector(f[M],R),j=c>0?1+c*(.62*Math.sin(E*5+a+k*4.2)+.38*Math.cos(E*3-a*1.3+k*6.5)):1,F=u[M]*j,C=h[M].clone().addScaledVector(D,F),K=D.clone().addScaledVector(l[M],-I).normalize();G.push(Ke(C)),P.push(Ke(K))}b.push(G),x.push(P)}const y=t.vertexCount;for(let M=0;M<m;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<m;M++)for(let k=0;k<n;k++){const A=y+M*d+k,T=y+M*d+k+1,I=y+(M+1)*d+k,G=y+(M+1)*d+k+1;t.tri(A,T,G),t.tri(A,G,I)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),T=Ke(A),I=h[M].clone().addScaledVector(A,k?u[M]*.25:0),G=t.vertex(Ke(I),T,0,0),P=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[M][_],T,0,0);for(let _=0;_<n;_++){const E=(_+1)%n;k?t.tri(G,P+_,P+E):t.tri(G,P+E,P+_)}};S(0,!1),S(m-1,!0)}function n1(t,o,e,n,s,c,a){const h=n.clone().normalize(),u=e.clone(),g=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),d=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Zo(t,[u,g,m,d,l],[s,c*.96,c*1.12,c*.88,c*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+v(o,-.28,.28),r=m.clone().add(zt(Math.cos(f)*c*.32,-.03,Math.sin(f)*c*.32)),p=r.clone().add(zt(Math.cos(f)*c*.56,v(o,.02,.09),Math.sin(f)*c*.56)),w=p.clone().add(zt(Math.cos(f)*c*.22,.05,Math.sin(f)*c*.22));Zo(t,[r,p,w],[c*.46,c*.4,c*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+v(o,-.32,.32),r=c*v(o,.22,.68),p=d.clone().add(zt(Math.cos(f)*r,v(o,-.05,.04),Math.sin(f)*r)),w=v(o,.22,.42),b=v(o,.06,.18),x=p.clone().add(zt(Math.cos(f)*b*.68,w*.52,Math.sin(f)*b*.68)),z=x.clone().add(zt(Math.cos(f+v(o,-.3,.3))*b*.36,w*.48,Math.sin(f+v(o,-.3,.3))*b*.36)),y=v(o,.02,.03);if(Zo(t,[p,x,z],[y,y*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),M=v(o,.14,.24),k=x.clone().add(zt(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Zo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function yf(t,o,e,n){const s=St(e,n),c=(f,r,p)=>zt(e+f,s+r,n+p),a=[c(0,-.2,0),c(.014,.16,-.01),c(.044,.66,-.026),c(.056,1.24,-.016),c(.02,1.76,.016),c(-.02,2.18,.028)];Zo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const r=f/5*Math.PI*2+v(o,-.22,.22),p=c(Math.cos(r)*.26,-.18,Math.sin(r)*.26),w=c(Math.cos(r)*.18,.12,Math.sin(r)*.18),b=c(Math.cos(r)*.09,.48,Math.sin(r)*.09);Zo(t,[p,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Zo(t,[c(-.08,1.84,.05),c(-.22,1.96,.1),c(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const g=[u.clone().add(zt(.04,-.04,-.02)),c(.24,2.66,-.15),c(.42,3.2,-.27),c(.48,3.68,-.34),c(.46,4.04,-.34)];Zo(t,g,[.158,.136,.122,.114,.124],12,3,.05,.9),n1(t,o,g[4],zt(.06,1,-.05),.124,.182,8);const m=[g[2].clone(),c(.64,3.38,-.18),c(.79,3.68,-.09)];Zo(t,m,[.106,.092,.1],12,2,.06,2.1),n1(t,o,m[2],zt(.26,.95,.14),.1,.154,7);const d=[u.clone().add(zt(-.04,-.04,.02)),c(-.24,2.62,.14),c(-.38,3.16,.25),c(-.44,3.64,.3),c(-.4,3.98,.29)];Zo(t,d,[.152,.132,.118,.11,.12],12,3,.05,1.7),n1(t,o,d[4],zt(-.08,1,.06),.12,.176,8);const l=[u.clone().add(zt(-.1,.08,.06)),c(-.46,2.64,.28),c(-.76,3,.45),c(-.84,3.44,.49)];Zo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),n1(t,o,l[3],zt(-.18,.98,.12),.1,.152,7);const i=[u.clone().add(zt(-.02,0,-.04)),c(-.08,2.74,-.34),c(-.14,3.28,-.56),c(-.12,3.72,-.62)];Zo(t,i,[.132,.112,.1,.108],12,3,.05,3.6),n1(t,o,i[3],zt(-.04,.98,-.18),.108,.156,7)}function Mf(t,o,e,n,s,c,a){const h=St(s,c),u=[zt(s,h-.2,c),zt(s,h+a*.35,c),zt(s,h+a*.72,c),zt(s,h+a,c)];Zo(t,u,[.3,.22,.12,.028],12,3);const g=19;for(let d=0;d<g;d++){const l=d/(g-1),i=h+xt(2.4,a-.18,l),f=xt(3.45,.38,Math.pow(l,.9)),r=d<7?8:d<14?7:6,p=d*.68;for(let w=0;w<6;w++){const b=p+w/6*Math.PI*2+v(n,-.18,.18),x=zt(s+Math.cos(b)*.14,i-.04,c+Math.sin(b)*.14),z=zt(Math.cos(b)*.85,.52,Math.sin(b)*.85);uo(e,x,z,xt(.64,.28,l),xt(.24,.13,l),v(n,-.45,.45),.035,v(n,.08,.24))}for(let w=0;w<r;w++){const b=p+w/r*Math.PI*2+v(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=zt(s,i,c),k=zt(s+x*f*.56,i-f*.06,c+z*f*.56),A=zt(s+x*f,i+f*.19,c+z*f);c0(t,M,k,xt(.052,.02,l),xt(.032,.012,l),5),c0(o,M.clone().lerp(k,.18),k.clone().add(zt(0,.03,0)),xt(.14,.06,l),xt(.11,.045,l),6),c0(o,k.clone().add(zt(0,.03,0)),A.clone().add(zt(0,.04,0)),xt(.11,.045,l),xt(.042,.018,l),6);const T=Math.max(5,Math.round(f*4.2));for(let I=1;I<=T;I++){const G=I/T,P=G<.56?M.clone().lerp(k,G/.56):k.clone().lerp(A,(G-.56)/.44),_=xt(1,.58,G*.72)*xt(1,.48,l);for(const E of[-1,1]){const L=zt(x*.64+y*E*.74,v(n,.24,.58),z*.64+S*E*.74);uo(e,P,L,v(n,.34,.48)*_,v(n,.14,.2)*_,v(n,-.55,.55),.03,v(n,.08,.3));const R=zt(x*.42+y*E*.46,v(n,.72,1.08),z*.42+S*E*.46);uo(e,P.clone().add(zt(0,.03,0)),R,v(n,.24,.36)*_,v(n,.11,.16)*_,v(n,-.7,.7),.025,v(n,.1,.34))}}for(let I=0;I<4;I++){const G=zt(x*.78+y*(I-1.5)*.36,v(n,.55,.98),z*.78+S*(I-1.5)*.36);uo(e,A,G,xt(.38,.2,l),xt(.15,.09,l),v(n,-.45,.45),.025,v(n,.1,.32))}}}const m=zt(s,h+a-.22,c);c0(o,m,m.clone().add(zt(0,.65,0)),.075,.014,6);for(let d=0;d<10;d++){const l=d*2.39996+n()*.22,i=m.clone().add(zt(Math.cos(l)*.05,d*.06,Math.sin(l)*.05)),f=zt(Math.cos(l)*.32,1,Math.sin(l)*.32);uo(e,i,f,v(n,.26,.38),v(n,.1,.15),v(n,-.45,.45),.02,v(n,.08,.28))}}function zf(t,o,e,n,s,c,a,h,u){const g=St(n,s),m=v(e,-.07,.07),d=v(e,-.07,.07),l=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],r=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let M=0;M<f.length;M++){const k=f[M],A=M===0?g-.22:g+c*k,T=n+m*k,I=s+d*k,G=a*r[M],P=[];for(let _=0;_<i;_++){const E=_/i*Math.PI*2+l*.25,L=1+.08*Math.sin(E*2+l+k*3.1)+.05*Math.cos(E*3-l*1.4+k*4.5),R=G*L;P.push([T+Math.cos(E)*R,A,I+Math.sin(E)*R])}p.push(P)}for(let M=0;M+1<p.length;M++){const k=p[M],A=p[M+1];for(let T=0;T<i;T++){const I=(T+1)%i;t.quad(k[I],k[T],A[T],A[I])}}const w=[n+m*.97,g+c*.97,s+d*.97],b=p[p.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<i;M++){const k=(M+1)%i,A=t.vertex(b[k],x,0,0),T=t.vertex(b[M],x,0,0);t.tri(z,A,T)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=g+c*k,T=n+m*k,I=s+d*k,G=k<.36?xt(.95,.98,k/.36):xt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*G,_=8;for(let E=0;E<_;E++){const L=l+M*.48+E/_*Math.PI*2+v(e,-.18,.18),R=Math.cos(L),D=Math.sin(L),F=R*h+D*u>-.15?4:1,C=zt(T+R*P*.9,A,I+D*P*.9),K=-D,nt=R;for(let X=0;X<F;X++){const it=C.clone().add(zt(K*v(e,-.16,.16)+R*v(e,-.04,.05),v(e,-.2,.22),nt*v(e,-.16,.16)+D*v(e,-.04,.05))),rt=zt(R*v(e,.36,.72)+K*v(e,-.34,.34),v(e,.65,1.08),D*v(e,.36,.72)+nt*v(e,-.34,.34)),gt=xt(.37,.23,k)*v(e,.84,1.18),Lt=gt*v(e,.44,.58);uo(o,it,rt,gt,Lt,v(e,-.75,.75),gt*.09,v(e,.1,.46))}}}const S=zt(n+m*.94,g+c*.92,s+d*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*v(e,.06,.24),T=S.clone().add(zt(Math.cos(k)*A,v(e,-.14,.16),Math.sin(k)*A)),I=zt(Math.cos(k)*v(e,.28,.55),v(e,.75,1.05),Math.sin(k)*v(e,.28,.55)),G=v(e,.23,.33);uo(o,T,I,G,G*v(e,.46,.6),v(e,-.8,.8),G*.09,v(e,.12,.44))}}function Ji(t,o,e,n,s,c=0){const a=o(t.base.ironGreen),h=o(t.base.steel),u=o(t.base.ceramicWhite),g=St(e,n)+c;c0(a,zt(e,g-.18-c,n),zt(e,g+.04,n),.075,.075,8),co(a,e,n,1,0,-.14,.14,-.14,.14,g-.02,g+.035);for(const f of[-.1,.1])for(const r of[-.1,.1])c0(h,zt(e+f,g+.03,n+r),zt(e+f,g+.055,n+r),.012,.012,6);const m=g+s-.56;c0(a,zt(e,g+.035,n),zt(e,g+.52,n),.095,.068,10),c0(a,zt(e,g+.52,n),zt(e,m,n),.056,.038,10),c0(a,zt(e,g+.49,n),zt(e,g+.55,n),.088,.078,10);const d=m+.09,l=d+.28,i=l+.19;c0(a,zt(e,m,n),zt(e,d,n),.065,.14,6),c0(u,zt(e,d,n),zt(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const r=f/6*Math.PI*2;c0(a,zt(e+Math.cos(r)*.142,d,n+Math.sin(r)*.142),zt(e+Math.cos(r)*.202,l,n+Math.sin(r)*.202),.011,.011,4)}c0(a,zt(e,l,n),zt(e,i,n),.25,.025,6),c0(a,zt(e,i,n),zt(e,i+.08,n),.024,.008,6)}function Qi(t,o,e,n,s=.87){const c=o(t.redStripe),a=o(t.base.ironBlack),h=St(e,n);Ec(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;Ec(c,e,h,n,[[u,.01],[u,s*.34],[u,s*.69],[u,s-.042],[u*.94,s-.022],[u*.72,s-.007],[u*.36,s],[0,s+.004]],20,1,s)}function t2(t,o,e,n,s=0){const c=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),u=o(t.base.ironBlack),g=o(t.base.steel),m=n[0]-e[0],d=n[1]-e[1],l=Math.hypot(m,d)||1,i=m/l,f=d/l,r=St(e[0],e[1]),p=St(n[0],n[1]);co(u,e[0],e[1],i,f,-.21,.21,-.19,.19,r-.12,r+.08),co(c,e[0],e[1],i,f,-.19,.19,-.17,.17,r+.08,r+1.04),co(a,e[0],e[1],i,f,-.2,.2,-.18,.18,r+1.04,r+1.12),c0(g,zt(e[0]-f*.17,r+.95,e[1]+i*.17),zt(e[0]-f*.25,r+.95,e[1]+i*.25),.075,.068,12);const w=-f,b=i,x=.21,z=zt(e[0]+w*x+i*.05,r+.95,e[1]+b*x+f*.05),y=zt(n[0]+w*x-i*.02,p+.95,n[1]+b*x-f*.02),S=z.distanceTo(y),M=e[0]+w*x,k=r+.95,A=e[1]+b*x,T=s*Math.PI/180,I=Math.cos(T),G=Math.sin(T),P=s>0?0:(p-r)/Math.max(.1,S),_=(Lt,Yt,Nt)=>[M+i*(Lt*I-Yt*G)+w*Nt,k+Lt*G+Yt*I+Lt*P,A+f*(Lt*I-Yt*G)+b*Nt],E=2,L=2+S+.04,R=_(-.04,-.045,-.024),D=_(S,-.045,-.024),j=_(S,-.045,.024),F=_(-.04,-.045,.024),C=_(-.04,.045,-.024),K=_(S,.045,-.024),nt=_(S,.045,.024),X=_(-.04,.045,.024);h.quadUV(F,j,nt,X,[E,0],[L,0],[L,.09],[E,.09]),h.quadUV(D,R,C,K,[L,0],[E,0],[E,.09],[L,.09]),h.quadUV(X,nt,K,C,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(R,D,j,F,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(j,D,K,nt,[L,0],[L+.05,0],[L+.05,.09],[L,.09]),h.quadUV(R,F,X,C,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const it=n[0]+w*x,rt=n[1]+b*x,gt=St(it,rt);co(g,it,rt,i,f,-.11,.11,-.11,.11,gt-.1,gt+.025),co(a,it,rt,i,f,-.04,.04,-.04,.04,gt+.025,gt+.91),c0(a,zt(it,gt+.9,rt),zt(it+w*.075,gt+1.03,rt+b*.075),.018,.014,6),c0(a,zt(it,gt+.9,rt),zt(it-w*.075,gt+1.03,rt-b*.075),.018,.014,6),co(u,it,rt,i,f,-.09,-.04,-.04,.04,gt+.52,gt+.64)}function Sf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),c=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),u=o(t.base.ceramicWhite),g=o(t.base.lifeRing),m=e.length,d=e.width,l=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),r=-f,p=i,w=m*.31,b=St(e.x-i*w,e.z-f*w),x=St(e.x+i*w,e.z+f*w),z=qt=>xt(b,x,qt/(2*w)+.5),y=(qt,$t,I0)=>[e.x+i*qt+r*I0,z(qt)+$t,e.z+f*qt+p*I0],S=(qt,$t,I0,T0,Bt)=>[y(qt,Bt,I0),y($t,Bt,I0),y($t,Bt,T0),y(qt,Bt,T0)],M=(qt,$t,I0=!0)=>{const T0=$t.length,Bt=$t[0].length,_0=Array.from({length:T0},()=>Array.from({length:Bt},()=>[0,0,0])),Q0=(l0,Ht,Z)=>{const ht=$t[l0+1][Ht],Mt=$t[l0][Ht],kt=$t[l0+1][Z],jt=Mt[0]-ht[0],Et=Mt[1]-ht[1],It=Mt[2]-ht[2],Ut=kt[0]-ht[0],Qt=kt[1]-ht[1],k0=kt[2]-ht[2],y0=Et*k0-It*Qt,R0=It*Ut-jt*k0,m0=jt*Qt-Et*Ut;for(const[pt,_t]of[[l0+1,Ht],[l0,Ht],[l0,Z],[l0+1,Z]])_0[pt][_t][0]+=y0,_0[pt][_t][1]+=R0,_0[pt][_t][2]+=m0};for(let l0=0;l0+1<T0;l0++)for(let Ht=0;Ht+1<Bt;Ht++)Q0(l0,Ht,Ht+1);const u0=qt.vertexCount;for(let l0=0;l0<T0;l0++)for(let Ht=0;Ht<Bt;Ht++){const Z=_0[l0][Ht],ht=Math.hypot(Z[0],Z[1],Z[2])||1;qt.vertex($t[l0][Ht],[Z[0]/ht,Z[1]/ht,Z[2]/ht],l0/Math.max(1,T0-1),Ht/Math.max(1,Bt-1))}for(let l0=0;l0+1<T0;l0++)for(let Ht=0;Ht+1<Bt;Ht++){const Z=u0+(l0+1)*Bt+Ht,ht=u0+l0*Bt+Ht,Mt=u0+l0*Bt+(Ht+1),kt=u0+(l0+1)*Bt+(Ht+1);qt.tri(Z,ht,Mt),qt.tri(Z,Mt,kt)}if(I0)for(let l0=0;l0+1<T0;l0++)qt.quad($t[l0+1][Bt-1],$t[l0][Bt-1],$t[l0][0],$t[l0+1][0]);const A0=(l0,Ht)=>{let Z=0,ht=0,Mt=0;for(const Ut of l0)Z+=Ut[0],ht+=Ut[1],Mt+=Ut[2];const kt=[Z/Bt,ht/Bt,Mt/Bt],jt=Ht?[i,0,f]:[-i,0,-f],Et=qt.vertex(kt,jt,0,0),It=qt.vertexCount;for(let Ut=0;Ut<Bt;Ut++){const Qt=Ht?T0-1:0,k0=_0[Qt][Ut],y0=Math.hypot(k0[0],k0[1],k0[2])||1;let R0=jt[0]*.65+k0[0]/y0*.35,m0=jt[1]*.65+k0[1]/y0*.35,pt=jt[2]*.65+k0[2]/y0*.35;const _t=Math.hypot(R0,m0,pt)||1;qt.vertex(l0[Ut],[R0/_t,m0/_t,pt/_t],0,0)}for(let Ut=0;Ut<Bt;Ut++){const Qt=(Ut+1)%Bt;Ht?qt.tri(Et,It+Ut,It+Qt):qt.tri(Et,It+Qt,It+Ut)}};A0($t[0],!1),A0($t[T0-1],!0)},k=(qt,$t,I0,T0,Bt,_0,Q0,u0,A0,l0,Ht,Z,ht)=>[y(qt,$t,-I0),y(qt,T0,-Bt),y(qt,_0,-Q0),y(qt,u0,-A0),y(qt,l0,-Ht),y(qt,Z,-ht),y(qt,Z,ht),y(qt,l0,Ht),y(qt,u0,A0),y(qt,_0,Q0),y(qt,T0,Bt),y(qt,$t,I0)],A=l>1.53,T=l<=1.47,I=A?.325:.295,G=.2,P=d*.5,_=m*.5,E=A?.24:.2,L=A?.92:.83,R=A?.86:.76,D=A?.66:.57,j=A?.92:T?.86:.81;for(const qt of[-1,1]){const $t=qt*w,I0=z($t)+I;for(const T0 of[-1,1]){const Bt=T0*(P-.018),_0=Bt-T0*G,Q0=zt(e.x+i*$t+r*_0,I0,e.z+f*$t+p*_0),u0=zt(e.x+i*$t+r*Bt,I0,e.z+f*$t+p*Bt);c0(c,Q0,u0,I,I,18);const A0=Bt+T0*.016,l0=_0-T0*.035;c0(h,zt(e.x+i*$t+r*l0,I0+.022,e.z+f*$t+p*l0),zt(e.x+i*$t+r*A0,I0+.022,e.z+f*$t+p*A0),I*1.13,I*1.09,16);const Ht=zt(e.x+i*$t+r*(Bt-T0*.006),I0,e.z+f*$t+p*(Bt-T0*.006)),Z=zt(e.x+i*$t+r*(Bt+T0*.015),I0,e.z+f*$t+p*(Bt+T0*.015));c0(a,Ht,Z,I*.68,I*.6,16);const ht=zt(e.x+i*$t+r*(Bt+T0*.022),I0,e.z+f*$t+p*(Bt+T0*.022));c0(h,Z,ht,I*.22,I*.16,10)}}vs(h,S(-_+.14,_-.14,-P+.16,P-.16,E-.04),S(-_+.1,_-.1,-P+.1,P-.1,E+.08)),n.seed=e.seed;const F=_*.43,C=T||A?-_+.28:-_*.64,K=xt(F,_-.22,.38),nt=xt(F,_-.16,.74),X=[k(-_,E+.1,P*.64,E+.17,P*.76,.52,P*.81,j-.16,P*.78,j-.06,P*.7,j-.03,P*.48),k(-_+.13,E+.03,P*.82,E+.09,P*.93,.55,P*.97,j-.09,P*.94,j-.01,P*.86,j+.02,P*.66),k(C,E,P*.89,E+.06,P*.97,.56,P,L-.08,P*.98,L,P*.91,L+.03,P*.72),k(xt(C,F,.34),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.98,L,P*.91,L+.025,P*.74),k(xt(C,F,.72),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.97,L-.01,P*.9,L+.02,P*.72),k(F,E,P*.89,E+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(K,E+.01,P*.88,E+.07,P*.96,.51,P*.98,xt(R,D,.3)-.05,P*.93,xt(R,D,.28),P*.84,xt(R,D,.24)+.048,P*.56),k(nt,E+.02,P*.84,E+.08,P*.92,.47,P*.94,xt(R,D,.74)-.04,P*.88,xt(R,D,.74)+.01,P*.78,xt(R,D,.72)+.045,P*.5),k(_-.13,E+.04,P*.76,E+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),k(_,E+.09,P*.58,E+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];M(n,X,!0);const it=_*.06,rt=A?-_+.34:T?-_+.42:-_*.44,gt=xt(rt,it,.52),Lt=A?-_+.14:T?-_+.16:-_*.64,Yt=F-.01,Nt=P*.88,Jt=P*.69,a0=P*.5,r0=l-.06,V0=(qt,$t,I0,T0,Bt,_0,Q0)=>[y(qt,$t,-Bt),y(qt,I0,-_0),y(qt,T0,-Q0),y(qt,T0,Q0),y(qt,I0,_0),y(qt,$t,Bt)],w0=xt(L,r0,.54),K0=xt(Nt,Jt,.46)+.025;M(s,[V0(Lt,L-.02,L+.04,L+.08,Nt*.82,Nt*.78,Nt*.7),V0(xt(Lt,rt,.65),L-.02,xt(L,r0,.48),xt(L,r0,.82),Nt*.94,K0*.94,Jt*.96),V0(rt+.06,L-.02,w0,r0-.008,Nt,K0,Jt),V0(gt,L-.02,w0+.01,r0+.006,Nt,K0+.01,Jt+.008),V0(it-.04,L-.02,w0,r0-.01,Nt*.98,K0*.98,Jt*.98),V0(xt(it,Yt,.58),L-.02,xt(L,r0,.36),xt(L,r0,.56),Nt*.94,Nt*.86,Jt*.95),V0(Yt,L-.02,L+.03,L+.06,Nt*.84,Nt*.78,Nt*.68)],!1);const oe=(qt,$t,I0,T0,Bt)=>[y(qt,$t-.018,-T0),y(qt,$t,-T0*.94),y(qt,xt($t,I0,.68),-xt(T0,Bt,.55)),y(qt,I0,-Bt),y(qt,I0,Bt),y(qt,xt($t,I0,.68),xt(T0,Bt,.55)),y(qt,$t,T0*.94),y(qt,$t-.018,T0)];M(n,[oe(rt-.04,r0-.018,l-.038,Jt*.98,a0*.92),oe(rt+.18,r0+.002,l-.006,Jt+.014,a0+.02),oe(gt,r0+.012,l+.008,Jt+.018,a0+.025),oe(it-.16,r0+.004,l-.008,Jt+.012,a0+.015),oe(it+.04,r0-.02,l-.044,Jt*.97,a0*.9)],!0);for(const qt of[-1,1]){const $t=qt*(Nt+.008),I0=qt*(Jt+.008);c0(n,zt(...y(Yt,L-.01,$t)),zt(...y(it,r0,I0)),.036,.028,8);const T0=xt(rt,it,.5);c0(h,zt(...y(T0,L-.01,$t)),zt(...y(T0,r0,I0)),.032,.028,8),c0(n,zt(...y(Lt+.05,L-.01,$t)),zt(...y(rt+.04,r0,I0)),.056,.044,8);const Bt=F-.16,_0=zt(...y(Bt,L+.01,qt*(P*.91))),Q0=zt(...y(Bt-.03,L+.048,qt*(P+.1)));c0(h,_0,Q0,.016,.014,6);const u0=Math.min(qt*(P+.03),qt*(P+.14)),A0=Math.max(qt*(P+.03),qt*(P+.14)),l0=Math.min(qt*(P+.045),qt*(P+.125)),Ht=Math.max(qt*(P+.045),qt*(P+.125));vs(n,S(Bt-.08,Bt+.02,u0,A0,L+.018),S(Bt-.06,Bt+.01,l0,Ht,L+.095))}vs(h,S(_-.09,_-.002,-.44,.44,E+.08),S(_-.1,_+.004,-.4,.4,E+.18)),vs(h,S(_-.09,_+.005,-.33,.33,D-.155),S(_-.11,_-.008,-.3,.3,D-.055));for(const qt of[-1,1]){const $t=qt*.33,I0=qt*(P*.77),T0=qt*(P*.95),Bt=Math.min($t,I0),_0=Math.max($t,I0),Q0=D-.135,u0=D-.048;vs(h,S(_-.11,_+.002,Bt,_0,Q0-.014),S(_-.13,_-.012,Bt,_0,u0+.014));const A0=qt>0?[y(_+.008,Q0,$t),y(_-.045,Q0+.01,I0)]:[y(_-.045,Q0+.01,I0),y(_+.008,Q0,$t)],l0=qt>0?[y(_-.012,u0,$t),y(_-.07,u0+.015,I0)]:[y(_-.07,u0+.015,I0),y(_-.012,u0,$t)];u.quad(A0[1],A0[0],l0[0],l0[1]);const Ht=y(_-.045,Q0+.01,I0),Z=y(_-.23,Q0+.042,T0),ht=y(_-.07,u0+.015,I0),Mt=y(_-.26,u0+.048,T0);qt>0?u.quad(Z,Ht,ht,Mt):u.quad(Ht,Z,Mt,ht);const kt=qt*(P*.81),jt=qt*(P*.965),Et=j-.21,It=j-.09,Ut=Math.min($t,kt),Qt=Math.max($t,kt);vs(h,S(-_-.006,-_+.08,Ut,Qt,Et-.012),S(-_+.006,-_+.095,Ut,Qt,It+.012));const k0=y(-_-.01,Et,$t),y0=y(-_+.042,Et+.01,kt),R0=y(-_+.01,It,$t),m0=y(-_+.064,It+.01,kt);qt>0?g.quad(k0,y0,m0,R0):g.quad(y0,k0,R0,m0);const pt=y(-_+.23,Et+.025,jt),_t=y(-_+.24,It+.025,jt);qt>0?g.quad(y0,pt,_t,m0):g.quad(pt,y0,m0,_t)}vs(h,S(-_-.002,-_+.09,-P*.6,P*.6,E+.08),S(-_+.008,-_+.1,-P*.64,P*.64,E+.17)),vs(u,S(_-.025,_+.01,-.23,.23,E+.16),S(_-.03,_+.008,-.23,.23,E+.255)),vs(u,S(-_-.01,-_+.025,-.23,.23,E+.2),S(-_-.008,-_+.03,-.23,.23,E+.295))}function ac(t,o,e,n,s,c,a,h,u,g,m){const d=e(t),l=e(o.base.ironBlack),i=e(o.tyre),f=-a,r=c,p=m??St(n,s),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+c*z*(w-.16)+f*y*(b-.16),M=s+a*z*(w-.16)+r*y*(b-.16);c0(i,zt(S-c*.03,p+.1,M-a*.03),zt(S+c*.03,p+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+c*z+f*S,p+y,s+a*z+r*S];vs(d,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,g-.16,-b+.02),x(w-.02,g-.16,-b+.02),x(w-.02,g-.16,b-.02),x(-w+.02,g-.16,b-.02)]),co(d,n,s,c,a,-w-.02,w+.02,-b-.02,b+.02,p+g-.16,p+g-.08),vs(d,[x(-w,g-.08,-b),x(w,g-.08,-b),x(w,g-.08,b),x(-w,g-.08,b)],[x(-w+.1,g,-b+.08),x(w-.1,g,-b+.08),x(w-.1,g,b-.08),x(-w+.1,g,b-.08)]);for(const z of[-1,1])c0(l,zt(n+c*z*(w-.02),p+g*.56,s+a*z*(w-.02)),zt(n+c*z*(w+.07),p+g*.56,s+a*z*(w+.07)),.032,.028,6);co(l,n,s,c,a,-w*.6,w*.6,b+.01,b+.05,p+g-.14,p+g-.1)}function kf(t,o,e,n,s,c){const a=o(t.greenIgloo),h=o(t.base.ironBlack),u=o(t.base.steel),g=St(e,n);c0(h,zt(e,g-.08,n),zt(e,g+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<m.length;f++)c0(a,zt(e,g+m[f][0],n),zt(e,g+m[f+1][0],n),m[f][1],m[f+1][1],12);c0(u,zt(e,g+1.63,n),zt(e,g+1.78,n),.06,.04,8);const d=Math.hypot(s,c)||1,l=s/d,i=c/d;c0(h,zt(e+l*.56,g+1.16,n+i*.56),zt(e+l*.69,g+1.2,n+i*.69),.14,.13,10)}function Pf(t,o,e,n,s,c){const a=o(t.base.timberBench),h=o(t.base.ironBlack),u=St(e,n),g=Math.hypot(s,c)||1,m=s/g,l=c/g,i=-m,f=1.55;for(let r=0;r<4;r++){const p=-.15+r*.105;co(a,e,n,l,i,-f*.5,f*.5,p-.044,p+.044,u+.425,u+.458)}for(let r=0;r<3;r++){const p=-.22-r*.025,w=u+.54+r*.115;co(a,e,n,l,i,-f*.5,f*.5,p-.016,p+.016,w,w+.088)}for(const r of[-f*.5+.14,f*.5-.14])co(h,e,n,l,i,r-.024,r+.024,.15,.2,u-.08,u+.44),co(h,e,n,l,i,r-.024,r+.024,-.25,-.2,u-.08,u+.86),co(h,e,n,l,i,r-.02,r+.02,-.22,.19,u+.39,u+.43),co(h,e,n,l,i,r-.022,r+.022,-.22,.18,u+.61,u+.645),co(h,e,n,l,i,r-.018,r+.018,.14,.18,u+.43,u+.62)}function Af(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.base.ceramicWhite),u=o(t.base.ironBlack),g=o(t.carGlass),m=St(e,n),d=Math.hypot(s,c)||1,l=s/d,i=c/d,f=i,r=-l,p=3.25;c0(a,zt(e,m-.15,n),zt(e,m+p,n),.042,.036,10);const w=m+.84,b=m+2.28;co(a,e,n,f,r,-.37,.37,.04,.072,w-.02,b+.02),co(h,e,n,f,r,-.34,.34,.072,.08,w,b),co(h,e,n,f,r,-.34,.34,.032,.04,w,b),co(u,e,n,f,r,-.055,.055,.02,.14,m+2.7,m+2.79);const x=m+p;c0(u,zt(e,x-.02,n),zt(e+l*.42,x+.13,n+i*.42),.034,.028,6);const z=e+l*.44,y=n+i*.44,S=x+.14,M=(k,A,T)=>[z+f*k+l*T,S+A+T*.3,y+r*k+i*T];vs(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),vs(g,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),vs(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function Ef(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.disabledBlue),u=o(t.sign("wheelchair")),g=St(e,n),m=Math.hypot(s,c)||1,d=s/m,l=c/m,i=l,f=-d,r=2.15;c0(a,zt(e,g-.14,n),zt(e,g+r,n),.032,.03,12);const p=.25,w=g+r-.5,b=g+r;co(a,e,n,i,f,-p,p,.024,.042,w,b),co(h,e,n,i,f,-.242,p-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+i*y+d*M,S,n+f*y+l*M],z=p-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function If(t,o){var g;const e=Kt(39601),n=o(t.base.bark),s=o(t.base.palmBark),c=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),u=Cc(e,.55,(m,d,l,i,f)=>c0(n,m,d,l,i,f),(m,d,l,i,f,r,p)=>$c(h,m,d,l,i,f,r,p));{const[m,d]=wc,l=.16;Zi(a,h,e,m,d,4.45,.85,.78,36,l,.14,.4);const i=dn.island.tallPalm;rn(s,c,h,e,i.x,i.z,i.height,18);const f=dn.island.euphorbia;wf(n,c,e,f.x,f.z,f.height,l);for(const r of dn.island.plants){const[p,w]=r.at;Ma(s,c,h,e,p,w,r.scale,l)}for(const[r,p,w]of[[m+1.55,d-1.25,.95],[m-1.35,d+1.85,.85],[m+2,d+.15,.8]])vr(n,h,e,r,p,w,l)}{const m=dn.centreRowPalms.items,d=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<T1.length;S++){const[M,k]=T1[S],A=(g=m[S])==null?void 0:g.at,T=Number.isFinite(M)?M:A?A[0]:-80,I=Number.isFinite(k)?k:A?A[1]:-30;rn(s,c,h,e,T,I,d[S%d.length],16)}Sa(a,h,e,[Ue(123,-1.35),Ue(126.2,-1.35),Ue(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Sa(a,h,e,[Ue(129,-1.35),Ue(129,-3.1),Ue(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=ra.junctionLawn,[i,f]=Ue(l.pollardedTree.s,l.pollardedTree.o);yf(n,e,i,f);{const[S,M]=Ue(129.6,-6.4),k=St(S,M),A=(_,E,L)=>zt(S+_,k+E,M+L);Zo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const T=A(.02,1.85,-.06),I=[.2,1.85,3.45,5.05];for(const _ of I){const E=v(e,.95,1.35),L=T.clone().add(zt(Math.cos(_)*E*.55,v(e,.45,.72),Math.sin(_)*E*.55)),R=T.clone().add(zt(Math.cos(_)*E,v(e,.95,1.32),Math.sin(_)*E));Zo(n,[T,L,R],[.095,.062,.028],8,2),za(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+e()*.4,F=v(e,-.25,.85),C=Math.cos(F),K=zt(Math.cos(j)*C,Math.sin(F),Math.sin(j)*C),nt=R.clone().addScaledVector(K,v(e,.12,.58)),X=v(e,.24,.36);uo(h,nt,K,X,X*.58,v(e,-1,1),.03,v(e,.38,.78))}}za(a,S,k+3.2,M,.92,.42,.92,10,6);for(let _=0;_<26;_++){const E=_*2.39996+e()*.35,L=v(e,.15,1.45),R=zt(S+Math.cos(E)*L,k+v(e,2.85,3.68),M+Math.sin(E)*L),D=zt(Math.cos(E)*.75,v(e,.1,.85),Math.sin(E)*.75),j=v(e,.24,.38);uo(h,R,D,j,j*.56,v(e,-1.1,1.1),.03,v(e,.4,.8))}const[G,P]=Ue(129.1,-7.2);ka(c,h,e,G,P,.52)}const[r,p]=Ue(l.featheryTree.s,l.featheryTree.o);ln(n,h,e,r,p,4.6,2.1,.34,.74,.18,5);const[w,b]=Ue(l.birdOfParadise.s,l.birdOfParadise.o);ka(c,h,e,w,b,.8);const[x,z]=ra.junctionLantern.at,y=Math.max(.14,mr(x,z)+.055-St(x,z));Ji(t,o,x,z,ra.junctionLantern.height,y);for(const S of dn.westStripTrees.items){const[M,k]=S.at,A=mr(M,k);S.kind==="palm"?rn(s,c,h,e,M,k,9.4*S.scale,16,A):ln(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])nc(a,n,h,e,[wn(S,3.65),wn(M,3.65)],.55,.65,!1,0,.16,.38,mr)}{const m=o(t.plaster),d=o(t.base.timberDark),l=o(t.base.ironBlack),i=-42.75,f=-41.25,r=7.75,[p,w]=go(0,0),[b,x]=go(0,-1),z=Math.hypot(b-p,x-w)||1,y=(b-p)/z,S=(x-w)/z,M=(E,L)=>{const R=Math.abs(L-E),D=[],j=Math.max(2,Math.round(R/4));for(let X=0;X<=j;X++)D.push(go(xt(E,L,X/j),r));Sa(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const F=E+.4,C=L-.4;if(C<=F)return;const nt=Math.max(2,Math.round((C-F)/1.18)+1);for(let X=0;X<nt;X++){const it=nt>1?X/(nt-1):.5,rt=xt(F,C,it),gt=X===0||X===nt-1,Lt=gt?.04:v(e,0,.16),[Yt,Nt]=go(rt,r+Lt),Jt=5.1+.55*Math.sin(rt*.14+.5)+.32*Math.cos(rt*.33)+v(e,-.28,.34),a0=Math.max(4.35,Math.min(6.1,Jt)),r0=gt?.6:v(e,.6,.7);zf(a,h,e,Yt,Nt,a0,r0,y,S)}};M(-98,i-.38),M(f+.38,-11.2);{const E=go(i,r),L=go(f,r),R=L[0]-E[0],D=L[1]-E[1],j=Math.hypot(R,D)||1,F=R/j,C=D/j,K=go((i+f)*.5,r),nt=St(K[0],K[1]);for(const it of[i-.18,f+.18]){const[rt,gt]=go(it,r-.1),Lt=St(rt,gt);co(m,rt,gt,F,C,-.18,.18,-.2,.2,Lt-.16,Lt+2.28),co(m,rt,gt,F,C,-.22,.22,-.24,.24,Lt+2.28,Lt+2.36)}const X=9;for(let it=0;it<X;it++){const rt=xt(-j*.48,j*.48,it/X),gt=xt(-j*.48,j*.48,(it+.86)/X);co(d,K[0],K[1],F,C,rt,gt,-.028,.028,nt+.05,nt+2.02)}co(d,K[0],K[1],F,C,-j*.49,j*.49,-.045,.045,nt+.35,nt+.47),co(d,K[0],K[1],F,C,-j*.49,j*.49,-.045,.045,nt+1.56,nt+1.68),co(l,K[0],K[1],F,C,j*.34,j*.46,-.06,.06,nt+1.02,nt+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,L,R,D]of k)bf(n,h,e,E,L,R,D,.34);for(const E of dn.eastRoadTrees.items.slice(0,4)){const[L,R]=E.at;ln(n,h,e,L,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[A,T]=[-100.4,-70.6];rn(s,c,h,e,A,T,11.2,18,St(A,T)+.195);const[I,G]=go(2.6,-5.6),[P,_]=go(8.2,-4.4);rn(s,c,h,e,I,G,11.8,18),rn(s,c,h,e,P,_,10.6,16)}{const m=us.parterre.corners,[d,l,i,f]=m,r=(d[0]+l[0]+i[0]+f[0])/4,p=(d[1]+l[1]+i[1]+f[1])/4,w=l[0]-d[0],b=l[1]-d[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=f[0]-d[0],M=f[1]-d[1],k=Math.hypot(S,M)||1,A=S/k,T=M/k,I=x*.5,G=k*.5,P=(u0,A0)=>[r+z*u0+A*A0,p+y*u0+T*A0],_=us.parterre.hedge.inset,E=I-_,L=G-_;nc(a,n,h,e,[P(-E,-L),P(E,-L),P(E,L),P(-E,L)],.55,.65,!0,.04,.14,.36);const[R,D]=us.parterre.fountain.centre;Zi(a,h,e,R,D,us.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const u0 of[-1,1])for(const A0 of[-1,1]){const l0=[P(u0*(E-1.15),A0*(L-1.25)),P(u0*.9,A0*(L-1.25)),P(u0*.9,A0*3.8),P(u0*(E-1.15),A0*1.6)];nc(a,n,h,e,l0,.32,.44,!0,.04,.14,.38);const[Ht,Z]=P(u0*(E-2),A0*(L-2.3));u.shrub(zt(Ht,St(Ht,Z)-.1,Z),u0*2+A0,.52,.55,1.68)}const[j,F]=us.parterre.nwCorner.topiaryAt,C=St(j,F);c0(n,zt(j,C-.14,F),zt(j,C+.55,F),.13,.1,8),c0(a,zt(j,C+.42,F),zt(j,C+1.38,F),.56,.54,12);for(let u0=0;u0<18;u0++){const A0=u0/18*Math.PI*2,l0=C+.48+u0%3*.32;Ac(n,h,e,zt(j,l0,F),zt(Math.cos(A0),.25,Math.sin(A0)).normalize(),.52,.22,.12,4,.12,.34)}const[K,nt]=us.parterre.nwCorner.yuccaAt;vr(n,h,e,K,nt,.72);const X=.18;Sa(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,X,.12,.38,2),Sa(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,X,.12,.38,2);for(const u0 of dn.southEnd.plants){const[A0,l0]=u0.at;u0.kind==="norfolk_pine"?Mf(n,a,h,e,A0,l0,13.5):u0.kind==="fan_palm"?Ma(s,c,h,e,A0,l0,u0.scale,X):u0.kind==="bird_of_paradise"?ka(c,h,e,A0,l0,u0.scale*1.12,X):rn(s,c,h,e,A0,l0,9.2*u0.scale,16,St(A0,l0)+X)}ka(c,h,e,-47.4,32.2,1.18,X),ka(c,h,e,-48.6,33.3,1.05,X),Ma(s,c,h,e,-49.7,33.6,.88,X),Ma(s,c,h,e,-55.4,34.6,.86,X),vr(n,h,e,-47,32.5,.78,X);const gt=us.courtyard;ln(n,h,e,gt.shadeTree.at[0],gt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),rn(s,c,h,e,gt.officePalm.at[0],gt.officePalm.at[1],10.6,16);for(const u0 of gt.southPalms)Ma(s,c,h,e,u0.at[0],u0.at[1],u0.scale);const[Lt,Yt]=Mo.binYard.front,Nt=Yt[0]-Lt[0],Jt=Yt[1]-Lt[1],a0=Math.hypot(Nt,Jt)||1,r0=Nt/a0,V0=Jt/a0,w0=-.8547,K0=.5191,oe=(u0,A0)=>[Lt[0]+r0*u0+w0*A0,Lt[1]+V0*u0+K0*A0],qt=St((Lt[0]+Yt[0])*.5,(Lt[1]+Yt[1])*.5),$t=qt+2.72;for(const[u0,A0]of[[3.75,.34],[10.4,-.32]]){const[l0,Ht]=oe(u0,A0),[Z,ht]=oe(u0+.15,A0*.6),[Mt,kt]=oe(u0+.3,.02),jt=zt(l0,St(l0,Ht)-.16,Ht),Et=zt(Z,qt+1.35,ht),It=zt(Mt,$t+.12,kt);Zo(n,[jt,Et,It],[.09,.068,.05],10,2)}{const[A0,l0]=oe(.25,.04);let Ht=zt(A0,$t+.12,l0);for(let Z=1;Z<=12;Z++){const ht=xt(.25,13.85,Z/12),[Mt,kt]=oe(ht,.05+.08*Math.sin(ht*1.1)),jt=zt(Mt,$t+.12+.07*Math.cos(ht*1.4),kt);c0(n,Ht,jt,.042,.034,6),Ht=jt}}const I0=36;for(let u0=0;u0<I0;u0++){const A0=u0/(I0-1),l0=xt(.28,13.82,A0),[Ht,Z]=oe(l0,.1+.07*Math.sin(l0*1.35)),ht=Math.exp(-Math.pow((l0-4.8)/2.6,2))*.14,Mt=.8+.15*Math.sin(l0*.85+.3)+.1*Math.cos(l0*1.95-.6)+ht+v(e,-.05,.05),kt=Math.max(.62,Math.min(1.12,Mt)),jt=v(e,.44,.62);za(a,Ht+w0*.06,$t+kt*.36,Z+K0*.06,.34,kt*.42,.34,8,5);for(let It=0;It<32;It++){const Ut=It*2.39996+e()*.45,Qt=v(e,-.12,.96),k0=Math.cos(Qt),y0=zt(Math.cos(Ut)*k0,Math.sin(Qt),Math.sin(Ut)*k0),R0=v(e,-.34,.34),m0=v(e,-.32,jt*.82),pt=v(e,.02,kt*.92),_t=zt(Ht+r0*R0+w0*m0,$t+pt,Z+V0*R0+K0*m0),Gt=It%6===0,Vt=Gt?v(e,.12,.17):v(e,.14,.2);uo(h,_t,y0,Vt,Vt*v(e,.62,.78),v(e,-1.3,1.3),Vt*.13,Gt?v(e,1.06,1.44):v(e,.22,.62))}const Et=.44+.08*Math.sin(l0*1.4+.9)+v(e,-.05,.06);for(let It=0;It<16;It++){const Ut=(It+v(e,.05,.95))/16,Qt=-Ut*Et,k0=xt(.4,.16,Ut)+v(e,-.05,.07),y0=v(e,-.26,.26),R0=zt(Ht+r0*y0+w0*k0,$t+.14+Qt,Z+V0*y0+K0*k0),m0=zt(w0*v(e,.32,.78)+r0*v(e,-.45,.45),v(e,-.96,-.22),K0*v(e,.32,.78)+V0*v(e,-.45,.45)),pt=It%6===1,_t=pt?v(e,.11,.16):v(e,.13,.19);uo(h,R0,m0,_t,_t*v(e,.6,.76),v(e,-1.1,1.1),_t*.13,pt?v(e,1.06,1.44):v(e,.22,.6))}for(let It=0;It<7;It++){const Ut=(It+.5)/7,Qt=zt(Ht-w0*v(e,.18,.36)+r0*v(e,-.22,.22),$t+.14-Ut*.36,Z-K0*v(e,.18,.36)+V0*v(e,-.22,.22)),k0=zt(-w0*.55+r0*v(e,-.35,.35),v(e,-.75,.15),-K0*.55+V0*v(e,-.35,.35)),y0=It===0,R0=v(e,.13,.19);uo(h,Qt,k0,R0,R0*.68,v(e,-1,1),R0*.12,y0?v(e,1.08,1.42):v(e,.24,.56))}}const T0=Mo.binStoreDetails.front.shrub;nc(a,n,h,e,[oe(T0.from,.48),oe(T0.to,.48)],T0.depth,T0.height,!1,0,.12,.34);const Bt=Mo.binStoreDetails.front.planter,[_0,Q0]=oe(Bt.t,.375);u.shrub(zt(_0,qt+.42,Q0),9.1,Bt.plantHeight,.42,1.24)}{const[m,d]=ls.barriers;t2(t,o,m.pivot,m.restPost,0),m.bollard&&Qi(t,o,m.bollard[0],m.bollard[1],.87),t2(t,o,d.pivot,d.restPost,68);const[l,i]=Ss.lantern.at;Ji(t,o,l,i,3.55,.05);{const Bt=fn.frame.origin,_0=fn.frame.toward,Q0=Ge(Bt,[_0[0]-Bt[0],_0[1]-Bt[1]]),u0=(A0,l0)=>dt(Q0,A0,1.25);Sa(a,h,e,[u0(.85),u0(3.55),u0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Bt=Ss.juanGrisMouth.planter,[_0,Q0]=Bt.at,u0=St(_0,Q0);u.climber(zt(_0,u0+Bt.height-.12,Q0),zt(_0-.15,u0+1.05,Q0-.1),zt(_0-.42,u0+1.78,Q0-.2),1.26);for(let A0=0;A0<26;A0++){const l0=A0/26,Ht=zt(_0-l0*.48+v(e,-.18,.18),u0+Bt.height+.16+l0*1.18,Q0-l0*.22+v(e,-.12,.18)),Z=zt(v(e,-.6,.6),v(e,-.35,.75),v(e,.2,.9)),ht=A0%4===0,Mt=ht?v(e,.11,.16):v(e,.12,.18);uo(h,Ht,Z,Mt,Mt*.68,v(e,-1.1,1.1),.02,ht?v(e,1.06,1.44):v(e,.24,.58))}}{ln(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Bt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[_0,Q0]=Ss.juanGrisMouth.plaque.face;for(let A0=0;A0+1<Bt.length;A0++){const l0=Bt[A0],Ht=Bt[A0+1],Z=4;for(let ht=0;ht<Z;ht++){const Mt=(ht+.5)/Z,kt=xt(l0[0],Ht[0],Mt)-_0*.14,jt=xt(l0[1],Ht[1],Mt)-Q0*.14,Et=St(kt,jt)+1.96;za(a,kt,Et+.18,jt,.28,.22,.28,7,4);for(let It=0;It<19;It++){const Ut=It%4===0,Qt=zt(kt+v(e,-.35,.35)+_0*v(e,-.22,.28),Et+v(e,-.22,.52),jt+v(e,-.35,.35)+Q0*v(e,-.22,.28)),k0=zt(_0*v(e,-.2,.85)+v(e,-.4,.4),v(e,-.45,.85),Q0*v(e,-.2,.85)+v(e,-.4,.4)),y0=Ut?v(e,.12,.17):v(e,.13,.2);uo(h,Qt,k0,y0,y0*.7,v(e,-1.2,1.2),y0*.12,Ut?v(e,1.06,1.44):v(e,.22,.6))}}}const u0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[A0,l0,Ht]of u0)rn(s,c,h,e,A0,l0,Ht,16);ln(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),ln(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,r=.22;for(const Bt of Ss.planting){const[_0,Q0]=Bt.at;Bt.kind==="bird_of_paradise"?ka(c,h,e,_0,Q0,Bt.scale,f):Bt.kind==="cycad"?Ma(s,c,h,e,_0,Q0,Bt.scale*.65,f):Bt.kind==="feathery_tree"?ln(n,h,e,_0,Q0,5.4*Bt.scale,2.3*Bt.scale,.32,.68,.17,4,St(_0,Q0)+f):Bt.kind==="bougainvillea"&&u.shrub(zt(_0,St(_0,Q0)+r-.04,Q0),_0,1.2*Bt.scale,.85*Bt.scale,1.28)}{const Bt=d2.surfaces.find(A0=>A0.id==="picasso-entry-planter"),_0=(Bt==null?void 0:Bt.outline)??[],Q0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],u0=o(t.base.bark);for(const[A0,l0,Ht]of Q0){const Z=St(A0,l0)+r;za(u0,A0,Z+.02,l0,Ht*.92,.075,Ht*.92,8,4),za(a,A0,Z+Ht*.32,l0,Ht*.72,Ht*.42,Ht*.72,8,5);for(let ht=0;ht<22;ht++){const Mt=ht*2.39996+e()*.5,kt=Ht*v(e,.1,.95),jt=Z+v(e,.05,Ht*.88),Et=zt(A0+Math.cos(Mt)*kt,jt,l0+Math.sin(Mt)*kt),It=zt(Math.cos(Mt)*v(e,.35,.95),v(e,.25,.95),Math.sin(Mt)*v(e,.35,.95)),Ut=ht%5===0,Qt=Ut?v(e,.09,.14):v(e,.11,.18);uo(h,Et,It,Qt,Qt*.72,v(e,-1.1,1.1),.02,Ut?v(e,1.08,1.44):v(e,.16,.56))}}for(const[A0,l0]of _0){const Ht=xt(A0,-112,.28),Z=xt(l0,-64.3,.28);if(Math.hypot(Ht- -111.8,Z- -64.1)<.42)continue;const ht=St(Ht,Z)+r;for(let Mt=0;Mt<8;Mt++){const kt=Mt*2.39996+e()*.4,jt=zt(Ht+Math.cos(kt)*.14,ht+v(e,.04,.18),Z+Math.sin(kt)*.14),Et=zt(Math.cos(kt)*.7,v(e,.3,.9),Math.sin(kt)*.7),It=v(e,.1,.16);uo(h,jt,Et,It,It*.7,v(e,-1,1),.018,Mt===0?v(e,1.1,1.42):v(e,.18,.54))}}}for(const Bt of P2)Sf(t,o,Bt);const[p,w]=ls.southRow.points,b=Ge(p,[w[0]-p[0],w[1]-p[1]]),[x,z]=dt(b,6.35,2.05);Ef(t,o,x,z,-b.cx,-b.cz);const[y,S]=dt(b,-1.55,1.85);Qi(t,o,y,S,.87);const[M,k]=us.parterre.nwCorner.benchAt;Pf(t,o,M,k,-.85,.52);const[A,T]=us.parterre.nwCorner.signAt;Af(t,o,A,T,-.52,-.85);const[I,G]=Mo.binYard.front,P=G[0]-I[0],_=G[1]-I[1],E=Math.hypot(P,_)||1,L=P/E,R=_/E,D=Mo.frame.east,j=St((I[0]+G[0])*.5,(I[1]+G[1])*.5)+.02,F=Mo.binStoreDetails.containers,[C,K,nt]=F.size;for(let Bt=0;Bt<F.count;Bt++){const _0=xt(F.from,F.to,Bt/Math.max(1,F.count-1)),Q0=I[0]+L*_0+D[0]*F.inward,u0=I[1]+R*_0+D[1]*F.inward;ac(t.yellowBin,t,o,Q0,u0,L,R,C,K,nt,j)}{const Bt=o(t.base.ironBlack),_0=o(t.base.ceramicWhite),Q0=Mo.binStoreDetails.inside.lantern,u0=-11.5+Q0.fromNorthWall,[A0,l0]=go(u0,-.14),[Ht,Z]=go(u0,-.14-Q0.out),ht=Math.min(j+Q0.y,j+2.35);co(Bt,A0,l0,L,R,-.05,.05,-.02,.02,ht-.34,ht+.08),c0(Bt,zt(A0,ht,l0),zt(Ht,ht,Z),.018,.016,6),c0(Bt,zt(A0,ht-.3,l0),zt(xt(A0,Ht,.72),ht,xt(l0,Z,.72)),.013,.012,5),c0(Bt,zt(Ht,ht,Z),zt(Ht,ht+.08,Z),.04,.1,6),c0(_0,zt(Ht,ht+.08,Z),zt(Ht,ht+.32,Z),.1,.15,6),c0(Bt,zt(Ht,ht+.32,Z),zt(Ht,ht+.48,Z),.19,.02,6)}const X=[-34.24,9.81],it=[-5.33,43.75],rt=Math.hypot(it[0]-X[0],it[1]-X[1])||1,gt=(it[0]-X[0])/rt,Lt=(it[1]-X[1])/rt,Yt=-Lt,Nt=gt,Jt=(Bt,_0)=>[X[0]+gt*Bt+Yt*_0,X[1]+Lt*Bt+Nt*_0];for(const Bt of[17.4,19.3]){const[_0,Q0]=Jt(Bt,1.05);kf(t,o,_0,Q0,Yt,Nt)}const[a0,r0]=Jt(21.4,1);ac(t.disabledBlue,t,o,a0,r0,gt,Lt,1.32,1.04,1.44);const[V0,w0]=Jt(23.1,1);ac(t.yellowBin,t,o,V0,w0,gt,Lt,1.32,1.04,1.44);const[K0,oe,qt]=x1.containers.size,$t=Math.atan2(49.6-48.9,-6.6- -8),I0=Math.cos($t),T0=Math.sin($t);for(const[Bt,_0]of x1.containers.centres)ac(t.greyBin,t,o,Bt,_0,I0,T0,K0,oe,qt);{const[Bt,_0]=Ir,Q0=St(Bt,_0),u0=o(t.blueBollard),A0=o(t.base.ironBlack);Ec(A0,Bt,Q0,_0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const l0=.78,Ht=.136;Ec(u0,Bt,Q0,_0,[[Ht,.015],[Ht,l0*.36],[Ht,l0*.52],[Ht,l0*.64],[Ht,l0*.8],[Ht,l0-.048],[Ht*.94,l0-.024],[Ht*.72,l0-.008],[Ht*.36,l0],[0,l0+.004]],20,1,l0);const Z=bn.eastTerrace.ring,ht=Z[3],Mt=Z[4],kt=Mt[0]-ht[0],jt=Mt[1]-ht[1],Et=Math.hypot(kt,jt)||1,It=kt/Et,Ut=jt/Et,Qt=-Ut,k0=It,y0=(St(ht[0],ht[1])+St(Mt[0],Mt[1]))*.5,R0=y0+3.6,m0=[.81,.84,.87,.9,.93,.955,.98];for(let Zt=0;Zt<m0.length;Zt++){const x0=m0[Zt],M0=ht[0]+kt*x0+Qt*1.45,v0=ht[1]+jt*x0+k0*1.45,F0=zt(M0,R0+v(e,.05,.28),v0),g0=v(e,.85,1.55),i0=v(e,.25,.82),C0=v(e,-.4,.4),se=zt(M0+Qt*g0*.52+It*C0*.5,F0.y-i0*.32,v0+k0*g0*.52+Ut*C0*.5),me=zt(M0+Qt*g0+It*C0,Math.max(y0+2.65,F0.y-i0),v0+k0*g0+Ut*C0);Zo(n,[F0,se,me],[.016,.01,.005],6,2);for(let we=0;we<18;we++){const D0=.16+.84*(we/17),Ot=D0<.5?F0.clone().lerp(se,D0*2):se.clone().lerp(me,(D0-.5)*2),t0=we%2===0?1:-1,p0=zt(Qt*v(e,.45,.9)+It*t0*v(e,.25,.72),v(e,-.75,.15),k0*v(e,.45,.9)+Ut*t0*v(e,.25,.72)),le=v(e,.12,.19);uo(h,Ot,p0,le,le*v(e,.24,.34),v(e,-.9,.9),.014,v(e,.34,.68))}}{const Zt=ht[0]+kt*.68-Qt*2.8,x0=ht[1]+jt*.68-k0*2.8;ln(n,h,e,Zt,x0,7.6,2.5,.1,.34,.24,5)}const pt=zr.points,_t=pt[1],Gt=pt[2],Vt=Gt[0]-_t[0],f0=Gt[1]-_t[1],Z0=Math.hypot(Vt,f0)||1,be=Vt/Z0,Wt=f0/Z0,e0=Wt,s0=-be,o0=1.95;for(let Zt=0;Zt<12;Zt++){const x0=xt(.42,.94,Zt/11),M0=_t[0]+Vt*x0-e0*.48,v0=_t[1]+f0*x0-s0*.48,g0=St(M0,v0)+o0,i0=v(e,.32,.86),C0=zt(M0+e0*.26,g0+i0*.55,v0+s0*.26);c0(n,zt(M0,g0-.5,v0),C0,.022,.01,5);for(let se=0;se<14;se++){const me=se*2.39996+e()*.5,we=zt(M0+be*v(e,-.35,.35)+e0*v(e,-.05,.42),g0+v(e,-.04,i0),v0+Wt*v(e,-.35,.35)+s0*v(e,-.05,.42)),D0=zt(e0*v(e,.2,.85)+be*Math.cos(me)*.55,v(e,.15,.95),s0*v(e,.2,.85)+Wt*Math.cos(me)*.55),Ot=se===0&&Zt%2===0,t0=v(e,.11,.18);uo(h,we,D0,t0,t0*v(e,.42,.64),v(e,-1,1),.018,Ot?v(e,1.08,1.42):v(e,.18,.58))}}}}}function Tf(t,o){const e=new hs;e.name="X3";const n=vf(t),s=new Map;function c(a){let h=s.get(a);return h||(h=new Pe,s.set(a,h)),h}uf(n,c,o),ff(n,c),If(n,c);for(const[a,h]of s){if(h.vertexCount===0)continue;const u=new Te(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function qf(t,o){const e=Kt(2446),n=o(t.bark),s=o(fe({key:"e1-garden",params:{side:ts},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),c=Cc(e,.65,(l,i,f,r,p)=>c0(n,l,i,f,r,p),(l,i,f,r,p,w,b)=>{const x=new lt(-Math.sin(i),0,Math.cos(i)).multiplyScalar(r*.5),z=l.clone().add(new lt(Math.cos(i)*f,p-w,Math.sin(i)*f)),y=l.clone().lerp(z,.48);y.y+=w*.26,s.seed=b,s.quad(Ke(l),Ke(y.clone().add(x)),Ke(z),Ke(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=ra.furtherNorthLawn,g=Se(a.s,a.o,Ce+1.78);c0(n,Se(a.s,a.o,Ce),g,.21,.16,9);for(let l=0;l<7;l++){const i=Se(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Ce+2.25+e()*.44);c0(n,g,i,.11,.064,8),c.shrub(i,l,.42,.21)}c.shrub(Se(h.s,h.o,Ce),h.s,h.height,h.radius,1.2);for(const l of[-1,1])c.climber(Se(104.2+l*.83,-4.35,Ce),Se(104.2+l*.76,-4.38,1.43),Se(104.2+l*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);c0(m,Se(u.s,u.o,Ce),Se(u.s,u.o,u.height+Ce),.048,.033,10),c0(m,Se(u.s,u.o,u.height+Ce),Se(u.s,u.o,u.height+Ce+.08),.09,.2,8),c0(o(t.ceramicWhite),Se(u.s,u.o,u.height+Ce+.08),Se(u.s,u.o,u.height+Ce+.35),.15,.21,8),c0(m,Se(u.s,u.o,u.height+Ce+.35),Se(u.s,u.o,u.height+Ce+.55),.26,.017,8);const d=o(t.timberGreen);for(const l of ra.candelabraCacti.items){const i=Se(l.s,l.o,.88);c0(n,Se(l.s,l.o,-.36),i,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const r=f*2.4,p=(.12+.32*e())*l.spread,w=l.s+Math.cos(r)*p,b=l.o+Math.sin(r)*p*.68,x=Se(w,b,1.5+e()*.61),z=Se(w,b,l.height-.9*e());c0(d,i,x,.105,.086,6),c0(d,x,z,.091,.045,6);const y=Se(w+.19*Math.cos(r),b+.19*Math.sin(r),x.y+.35);c0(d,x,y,.071,.056,6),c0(d,y,Se(w+.19*Math.cos(r),b+.19*Math.sin(r),z.y-.26),.055,.027,6)}}return c}function _f(t,o){const e=new hs;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new Pe),n.get(f)}function c(f,r,p){const[w,b]=Ue(f,r);return[w,p,b]}function a(f,r,p,w,b,x,z,y=z){Qo(s(f),[c(r,w,z),c(r,b,z),c(p,b,y),c(p,w,y)],0,x)}const h=s(o),u=[[ja,0],[ja+.5,-.012],[90.8,-.012],[93.1,Ce-.014],[Va,Ce-.014]];for(let f=1;f<u.length;f++){const[r,p]=u[f-1],[w,b]=u[f];h.quad(c(r,-6,0),c(r,-5,p),c(w,-5,b),c(w,-6,0)),h.quad(c(r,-5,p),c(r,2,p),c(w,2,b),c(w,-5,b)),h.quad(c(r,2,p),c(r,3,0),c(w,3,0),c(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const g=ll();a(g,ja,i1,-.95,.95,-.4,0),a(g,i1,M1,l1,.95,-.4,0,Ce);for(const[f,r]of[i1,Qn[1],Qn[0]].entries()){const p=[Qn[1],Qn[0],M1][f],w=Ia((r+p)/2,-.4);a(t.stucco,r,p,-.95,l1,-.4,w-.032);const b=f===2?p:p-.085;a(g,r,b,-.95,l1,w-.032,w),b<p&&a(t.junctionStone,b,p,-.95,l1,w-.032,w)}a(g,M1,96.6,-.95,.95,-.4,Ce),a(g,94.6,96.6,-2,-.95,-.4,Ce),a(g,96.6,Va,-.95,.95,-.4,Ce),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Ce);const m=Xc.gardenWall;a(t.stucco,...Pa(m.s),-4.76,-4.54,-.4,Ce+m.heightStart,Ce+m.heightEnd),a(t.stucco,...Pa(m.s),-4.23,-4.07,-.4,Ce+.15,Ce+.38),a(t.stucco,ja,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ia(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let r=0;r<8;r++)a(t.timber,f-.45+r*.114,f-.344+r*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const r=m.door.s-.575+f*.048,p=w=>Math.sqrt(Math.max(0,w*w-(r+.024-m.door.s)**2));a(t.painted,r,r+.048,-4.55,-4.46,Ce,Ce+1.58+p(.58)),Math.abs(r+.024-m.door.s)<.46&&a(t.timberDark,r,r+.047,-4.47,-4.44,Ce,Ce+1.49+p(.46))}const d=qf(t,s);for(const f of h2.planters){const[r,p]=f.s;if(r<71||p>Va)continue;const[w,b]=[...f.o].sort((y,S)=>y-S),x=y=>Math.max(Ia(y,w),Ia(y,b),Ia(y,.5))+f.height,z=[r,i1,...Qn.slice().reverse(),p].filter(y=>y>=r&&y<=p);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=f.height>.3||f.id==="cervantes-alberto-corner-bed";A&&f.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const T=Math.ceil((M-S)/.5);for(let I=0;I<T;I++){const G=(I+.5)/T,P=S+(M-S)*G,_=Se(P,(w+b)/2,x(S)*(1-G)+x(M)*G);d.shrub(_,P,f.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}f.coping==="brick"&&a(t.terracotta,r,p,w-.015,w+.135,x(r),x(r)+.038)}const l=Xc.seatPillar;a(t.stucco,...Pa(l.s),-1.8,-.95,-.4,Ce+l.seatHeight),a(t.stucco,...Pa(l.s),-1.8,-1.37,Ce+l.seatHeight,Ce+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Ce+l.pillarHeight,Ce+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Ce+.54,Ce+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Ce+.57,Ce+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Ce+1.15,Ce+1.36);const i=Xc.brickSteps;for(let f=0;f<i.risers;f++){const r=-.95-f*.28,p=Ce+i.totalRise*(f+1)/i.risers;a(t.painted,...Pa(i.s),r-.28,r,-.4,p-.036);for(let w=0;w<6;w++){const b=i.s[0]+w*.126;a(t.terracotta,b,b+.124,r-.28,r+.015,p-.036,p)}}a(t.terracotta,...Pa(i.s),-2.18,-1.79,-.4,Ce+i.totalRise);for(const[f,r]of n){const p=new Te(r.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(Tf(t,o)),e}function Pa(t){return[t[0],t[1]]}function Gf({x0:t,x1:o,z0:e,z1:n}){const[s,c]=Ue(71.7,-6),[a,h]=Ue(123,-6),[u,g]=Ue(123,3),[m,d]=Ue(71.7,3),l=Math.min(n,Ko.z1),i=new $s([[t,-n],[t,-e],[-118,-e],[a,-h],[s,-c],[m,-d],[u,-g],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,r])=>new ro(f,r)));return new Jl(i).rotateX(-Math.PI/2)}function Df(t){const o=new hs;o.name="D2";const e=fe({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new Pe),n.get(b)}function c(b,x,z=Tn(b)){const[y,S]=oa(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...In(...Ue(2,-1.03))],[...In(...Ue(2,1.03))],[2,6.49],[44,6.49],[...In(...en(0,-1))],[...In(...en(0,1))],[...In(...en(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];s(e).quadUV(c(x,-2.4),c(y,-2.4),c(y,S),c(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),s(t.stucco).quad(c(x,z),c(y,S),c(y,S,0),c(x,z,0))}function h(b,x,z,y,S,M,k){const[A,T]=oa((x+z)/2,(y+S)/2);s(b).obox(A,T,xc.ax,xc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=Tn(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Kt(2269),g=new Zr(new Ts(1,1),t.foliageCore,352),m=new Ql;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=oa(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));m.position.set(M,z-1.6+u()*3.6,k),m.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),m.rotation.set(.22*u(),S,.33*u()),m.updateMatrix(),g.setMatrixAt(b*22+y,m.matrix)}}g.name="D2-west-screen",g.castShadow=g.receiveShadow=!0,o.add(g);for(const[b,x]of[[-160,-24],[50,180]])s(t.lawn).quad(c(b,-35,-.12),c(x,-35,-.12),c(x,48,-.12),c(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])s(t.lawn).quad(c(b,2),c(x,2),c(x,6.5),c(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=Tn(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>Tn(y)-.23*Ao((35.5-y)/16,0,1);Qo(s(t.lawn),[c(b,6.58,x+.04),c(b+1,6.58,Tn(b+1)+.04),c(b+1,9.1,z(b+1)),c(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=In(b,x),y=6.78,S=Tn(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,T,I)=>h(k,z-A,z+A,y-A,y+A,S+T,S+I);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,T,I)=>{const[G,P]=Ue(A,T*b);return[G,I,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=c(z,6.49,.89),k=c(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);Qo(s(t.lawn),[y,M,A,S],0,0)}else Qo(s(t.lawn),[k,y,S,M],0,0)}const[d,l]=zn,i=s(H2());function f(b,x,z=q2(b,x)){const[y,S]=en(b,x);return[y,z,S]}const r=s(t.painted),p=s(X2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=bc(x),S=bc(z);if(i.quadUV(f(y,x),f(S,z),f(l,z),f(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>f(k,A,.88-.001*k);p.quad(M(Xa,x),M(Xa,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(T,I)=>f(T,I,.93);r.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),r.quad(f(M,x,0),f(k,z,0),A(k,z),A(M,x)),r.quad(A(M+.1,x),A(k+.1,z),f(k+.1,z,0),f(M+.1,x,0)),b===1&&r.quad(f(M,x,0),A(M,x),A(M+.1,x),f(M+.1,x,0)),b===w.length-1&&r.quad(A(k,z),f(k,z,0),f(k+.1,z,0),A(k+.1,z))}}Qo(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Qo(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(d-.1,5.3,.83),f(d-.1,3.6,.83)],0,0),s(t.stucco).quad(f(d,5.3),f(d,5.3,0),f(l,5.3,0),f(l,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(d-.1,3.6,0),f(d-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,x]of n){const z=new Te(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==i,o.add(z)}return o}function Wf(t,o,e,n){const s=t.outline,c=s.length;function a(b,x){return s.map(([z,y],S)=>{const M=s[(S+c-1)%c],k=s[(S+1)%c],[A,T]=xn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,T]})}const h=t.height,u=t.wall,g=h-.052,m=a(.012,0),d=a(.012,h-.04),l=a(0,h-.04),i=a(0,h),f=a(u,h),r=a(u,g);function p(b,x,z){for(let y=0;y<c;y++){const S=(y+1)%c;b.quad(x[y],z[y],z[S],x[S])}}p(o,m,d),p(e,d,l),p(e,l,i),p(e,i,f),p(o,f,r);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of W1.triangulateShape(x.map(([A,,T])=>new ro(A,T)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,r,1),w(o,m,-1),g}function Lf(t,o,e,n){const{width:s,bottom:c,height:a,projection:h,bars:u,mid:g,frame:m}=t;function d(r,p,w,b,x,z,y){const S=(M,k)=>{const[A,T]=dt(m,g+M,-k);return[A,y,T]};Qo(r,[S(p,x),S(p,b),S(w,b),S(w,x)],y-z)}const l=s/2,i=h,f=c+a;d(n,-l-.07,l+.07,0,i+.035,c-.055,c),d(o,-l,l,0,.038,c,f);for(const r of[-l,0,l])d(o,r-.025,r+.025,.038,.073,c,f);for(let r=c+.045;r<f-.05;r+=.088)for(const p of[-1,1]){const w=p*l/2;d(o,w-l/2+.028,w+l/2-.028,.038,.06,r,r+.078)}for(let r=0;r<u;r++){const p=-l+r*s/(u-1);d(e,p-.012,p+.012,i-.012,i+.012,c,f)}for(const r of[-1,1]){const p=r*l;d(e,p-.012,p+.012,i/2-.012,i/2+.012,c,f);for(const w of[c+.04,c+.48,f-.1])d(e,p-.016,p+.016,.065,i-.012,w,w+.03)}for(const r of[c+.04,c+.48,f-.1])d(e,-l-.025,l+.025,i+.012,i+.04,r,r+.03)}function jf(t,o){const e=new hs;e.name="MP2";const n=new Map;function s(m){return n.has(m)||n.set(m,new Pe),n.get(m)}const c=new Pe,a=s("bark");function h(m,d,l,i,f,r,p){const w=new lt(Math.cos(d),0,Math.sin(d)),b=new lt(-w.z,0,w.x);c.seed=p;const x=(z,y)=>Ke(m.clone().addScaledVector(w,l*z).addScaledVector(b,i*y).add(new lt(0,f*z-r*z*z-.26*i*Math.abs(y),0)));for(const z of[-1,1])c.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),c.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const m of D3){const d=Wf(m,s("stucco"),s("coping"),s("soilMound")),l=m.planting;for(let i=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,i++){const r=Kt(un(m.id+"-"+i)),[p,w]=xn(f,l.across),b=new lt(p,d-.009,w);if(l.kind==="mixed"&&i%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*r(),.012+.015*r(),.34+.37*r(),.075+.22*r(),.35+.35*r());else{const x=Cc(r,o,(y,S,M,k,A)=>c0(a,y,S,M,k,A),h),z=l.scale*(m.id==="south-lane-right-far-bed"&&i===0?.42:.68);x.shrub(b,r()*6.28,l.scale*l.heightScale*(.93+.16*r()),z)}}}for(const m of E2)Lf(m,s("timberDark"),s("ironBlack"),s("terracotta"));const u=fe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=ts;function g(m,d,l){const i=new Te(d.build(),l);i.name="MP2-"+m,i.castShadow=i.receiveShadow=!0,e.add(i)}g("leaves",c,u);for(const[m,d]of n)g(m,d,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof Te&&m.geometry.dispose();u.dispose()},e}const Fr=.026,fl=46,Dn=fl*Fr/2;function Rf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new L1(e);s.colorSpace=Wc;const c=Ja(s,new S0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let g=13.21,m=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){g-=.09;continue}n.fillText(i,(m+.5)*116,149,88),o("ironBlack",g-.04,g+.04,.97,.991,1.976,2.15);for(const[r,p]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Ke(Se(g+(.5-r)*.079,.968,2.063+(p-.5)*.167))),h.push((m+r)*116/1536,p);const f=m*4;u.push(f,f+2,f+1,f+2,f+3,f+1),g-=.085,m++}const d=new Fo;d.setAttribute("position",new Ye(a,3)),d.setAttribute("uv",new Ye(h,2)),d.setAttribute("aSeed",new Ye(new Array(a.length/3).fill(0),1)),d.setIndex(u),d.computeVertexNormals(),c.side=ts;const l=new Te(d,c);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Ff(t,o,e,n){const s=e("ironBlack"),c=e("ironGreen");function a(g,m,d,l){const i=l/2;o("lanternPane",g-i*.82,g+i*.82,m-i*.82,m+i*.82,d,d+l*1.32);for(const r of[-1,1])for(const p of[-1,1]){const w=Se(g+r*i*.78,m+p*i*.78,d),b=Se(g+r*i,m+p*i,d+l*1.35);c0(s,w,b,.01),c0(s,b,Se(g,m,d+l*1.87),.018)}o("ironBlack",g-i*.86,g+i*.86,m-i*.86,m+i*.86,d-.014,d+.014),o("ironBlack",g-i*1.15,g+i*1.15,m-i*1.15,m+i*1.15,d+l*1.31,d+l*1.36);const f=(r,p,w)=>Ke(Se(g+(r===0||r===3?-p:p),m+(r<2?-p:p),d+l*w));for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(f(p,i*1.15,1.36),f(r,i*1.15,1.36),f(r,.018,1.86),f(p,.018,1.86))}c0(s,Se(g,m,d+l*1.72),Se(g,m,d+l*2.07),.035,.012)}function h(g,m,d,l,i){const f=g-d/2,r=g+d/2;o("painted",f-.055,r+.055,m-.19,m+.08,l-.19,l),o("terracotta",f-.05,r+.05,m-.205,m+.12,l,l+.032),o("painted",f-.07,r+.07,m-.18,m+.08,i,i+.085),o("painted",f-.105,r+.105,m-.21,m+.04,i+.085,i+.14);const p=Math.round(d/.109);for(let w=0;w<=p;w++){const b=f+w*d/p;o("ironGreen",b-.009,b+.009,m-.169,m-.15,l+.03,i)}for(const w of[l+.08,l+.48,l+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,r+.012,m-.178,m-.153,w,w+.021);for(const b of[f,r])o("ironGreen",b-.011,b+.011,m-.16,m+.06,w,w+.021)}}n.forEach(({s:g,face:m,width:d,sill:l,head:i},f)=>{if(f)for(const p of[-1,1]){const w=g+p*d*.25;o("timberBench",w-d*.245,w+d*.245,m+.077,m+.122,l,i);for(const b of[-1,1]){const x=w+b*(d*.25-.032);o("timberDark",x-.029,x+.029,m+.047,m+.079,l,i)}for(let b=l+.09;b<i-.05;b+=.055)o("timberDark",w-d*.25+.061,w+d*.25-.061,m+.064,m+.08,b,b+.043)}if(!f){o("timberBench",g-.405,g+.405,m+.092,m+.122,l,i),o("timber",g-.322,g+.322,m+.07,m+.092,l+.092,i-.1),o("timberBench",g-.295,g+.295,m+.062,m+.07,l+.123,i-.128);for(const w of[-1,1]){const b=g+w*.37;o("timberDark",b-.036,b+.036,m+.035,m+.1,l,i)}for(let w=0;w<48;w++){const b=g-.48+w*.02;o("painted",b,b+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",g-.5,g+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const b=g+w*(d/2+.055);o("painted",b-.055,b+.055,m-.047,m+.02,l-.14,i+.043)}const p=[[g-Dn,i]];for(let w=0;w<fl;w++){const b=w*Fr-Dn,x=g+((w+1)*Fr-Dn),z=2.59+.122*Math.cos(5.1*b);p.push([g+b,z],[x,z]),o("painted",g+b,x,.804,1.32,z-.006,z+.065),o("coping",g+b,x,.846,.99,z-.043,z-.005)}p.push([g+Dn,i]),Lr(e("stucco"),ea,.985,1.26,p);return}o("stucco",g-d/2,g+d/2,m,m+.047,l,l+.49),o("stucco",g-d/2,g+d/2,m,m+.047,i-.23,i),o("terracotta",g-d/2,g+d/2,m-.02,m+.06,l+.49,l+.515),o("stucco",g-d/2-.035,g+d/2+.035,m-.148,m+.005,0,l-.19),o("painted",g-d/2-.05,g+d/2+.05,m-.175,m-.14,0,.756),h(g,m,d,l,i),o("timberDark",g-.48,g+.48,m-.011,m+.025,4.18,5.54),h(g,m,.96,4.18,5.54);const r=g+.99;o("ironBlack",r-.05,r+.05,m-.045,m+.02,2.42,2.86),c0(s,Se(r,m,2.56),Se(r,m-.45,2.56),.017);for(let p=0;p<22;p++){const w=b=>Se(r,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));c0(s,w(p*.237),w((p+1)*.237),.008)}for(const p of[.093,.303]){const w=b=>Se(r,m-p+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)c0(s,w(.3*b),w(.3*(b+1)),.006)}a(r,m-.44,2.565,.225)}),Rf(t,o);for(const[g,m,d]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",g,m,d-.032,d,3.52,3.6),o("stucco",g,m,d-.12,1.93,6.23,6.36),o("coping",g,m,d-.19,d-.12,6.29,6.36);const l=Math.ceil((m-g)/.166);for(let i=0;i<l;i++){const f=g+(i+.5)*(m-g)/l;c0(e("roof"),Se(f,d-.2,6.39),Se(f,1.95,6.54),.083,.071,10)}}c0(e("painted"),Se(19.63,1.046,.59),Se(19.63,1.046,6.28),.044);for(const g of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,g,g+.029),c0(c,Se(19.63,1.046,g),Se(19.63,1.046,g+.029),.05,.05,10);for(let g=0;g<30;g++){const m=-1.93+g*.031,d=2.02+.14*Math.sin(g*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,d),o("painted",8.8,9.2,m,m+.031,d-.01,d+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),c0(c,Se(9.58,-1.88,1.05),Se(9.58,-1.88,3.58),.057,.034,10),c0(c,Se(9.58,-1.88,1.05),Se(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let g=0;g<=30;g++){const m=-.905+g*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let g=0;g<3;g++)for(let m=0;m<2;m++)o("ironBlack",10.11+g*.06,10.14+g*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function u(g,m,d,l,i,f){const r=(b,x)=>Ke(Se(b,x,Da(b)+f)),p=[r(m,l),r(m,i),r(d,i),r(d,l)];e(g).quad(p[0],p[1],p[2],p[3]);const w=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const x=p[b],z=p[(b+1)%4];e(g).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let g=0;g<19;g++)u("terracotta",8.535+.018*g,8.539+.018*g,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[g,m,d,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=m-l/2,f=m+l/2,r=g-d/2,p=g+d/2;if(u("ironBlack",r,p,i,f,.003),u(g<15?"coping":"ironGreen",r+.012,p-.012,i+.012,f-.012,.005),g>15){for(let w=i+.025;w<f-.018;w+=.016)u("ironBlack",r+.018,p-.018,w,w+.005,.0065);if(g<29)for(let w=r+.025;w<p-.018;w+=.022)u("ironBlack",w,w+.004,i+.018,f-.018,.0075);for(const w of[-.019,.019])u("ironBlack",g-.01,g+.01,m+w-.015,m+w+.015,.009)}else u("ironBlack",g-.013,g+.013,m-.011,m+.011,.007)}}const e2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Cf(t,o){const e=new hs;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new Pe),n.get(f)}const c=(f,r,p)=>{const[w,b]=f===jc?oi(r):Ue(f,r);return[w,p,b]},a=(f,r,p,w,b,x,z)=>{if(f==="coping"){Qo(s(f),[c(r,w,z),c(r,b,z),c(p,b,z),c(p,w,z)],z-x);return}const[y,S]=Ue((r+p)/2,(w+b)/2);x>0&&s(f).quad(c(r,w,x),c(p,w,x),c(p,b,x),c(r,b,x)),s(f).obox(y,S,ea.ax,ea.az,p-r,b-w,x,z)};function h(f,r,p,w=!0){const b=new Te(r.build(),p);b.name=f,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new Pe;for(let f=1;f<Ca.length;f++){const[r,p]=Ca[f-1],[w,b]=Ca[f],x=f===4?1.12:1.03;u.quad(c(r,-x,p),c(r,x,p),c(w,x,b),c(w,-x,b));for(const z of[-1,1]){if(z<0&&r===10.1)continue;const y=x*z,S=[c(r,y,0),c(w,y,0),c(w,y,b),c(r,y,p)];z<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const g=s("stucco");u.quad(c(10.1,-1.5,.57),c(10.1,-1.03,.57),c(11.5,-1.03,.57),c(11.5,-1.5,.57)),g.quad(c(11.5,-1.5,0),c(10.1,-1.5,0),c(10.1,-1.5,.57),c(11.5,-1.5,.57));function m(f,r,p,w){g.quad(c(f,r,0),c(f,p,0),c(f,p,w),c(f,r,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const r=f<0?-1.08:.99,p=r+.09,w=s("painted"),b=Da(2)+.023,x=Da(6.4)+.023;w.quad(c(2,r,b),c(2,p,b),c(6.4,p,x),c(6.4,r,x));for(const[z,y,S]of[[2,6.4,p],[6.4,2,r]])w.quad(c(z,S,0),c(y,S,0),c(y,S,Da(y)+.023),c(z,S,Da(z)+.023));w.quad(c(2,r,0),c(2,p,0),c(2,p,b),c(2,r,b)),w.quad(c(6.4,p,0),c(6.4,r,0),c(6.4,r,x),c(6.4,p,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const d=(f,r,p,w)=>({left:Ue(f,r),right:Ue(f,p),base:0,top:w});q1(s("painted"),[d(11.5,-.99,-.91,.707),d(24.95,-.99,-.91,.707),d(25.78,-.878,-.758,.8)]),q1(s("soil"),[d(11.5,-1.9,-.94,.69),d(24.95,-1.9,-.94,.69),d(25.78,-1.9,-.82,.69),d(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,r,p,w){const{s:b,face:x,width:z,sill:y,head:S}=e2[f],M=b-z/2,k=b+z/2,A=f===0?1.26:1.91;f===0?Lr(s("stucco"),ea,x,A,[[r,0],[p,0],[p,w],[b+Dn,w],[b+Dn,S],[k,S],[k,y],[M,y],[M,S],[b-Dn,S],[b-Dn,w],[r,w]]):Lr(s("stucco"),ea,x,A,[[r,0],[p,0],[p,w],[r,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),f&&a("painted",r,p,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Te(new Ro(.48,1.05,_n.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(_n.x,_n.soil/2,_n.z),i.receiveShadow=!0,e.add(i),Ff(e,a,s,e2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var r;f instanceof Te&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((r=f.material.map)==null||r.dispose(),f.material.dispose()))})};for(const[f,r]of n)h("W1-"+f,r,t[f]);return e}const Kn=.051;function Nf(t){const o=new hs;o.name="Eva-steps",o.position.set(As.ox,0,As.oz),o.rotation.y=Math.atan2(-As.az,As.ax);const e=new Pe,n=new Pe,[s,c]=Ve.across;Ve.risers.forEach((u,g)=>{const m=Ve.risers[g+1]??Ve.end,d=.5*(g+1)/Ve.risers.length,l=d-Kn;e.box(u,0,s,m,l,c),n.box(u,l,s,u+Kn,d,c),n.quad([u+Kn,l,s],[u+Kn,d,s],[m,d,s],[m,l,s]),n.quad([m,l,c],[m,d,c],[u+Kn,d,c],[u+Kn,l,c]),n.quad([m,l,s],[m,d,s],[m,d,c],[m,l,c])});function a(u,g,m){const d=(r,p)=>e.vertex([r,p,u],[0,0,m],r,p),l=d(0,0),i=d(g,0),f=d(g,.5*g/Ve.end);e.tri(l,m>0?i:f,m>0?f:i)}a(-.64,Ve.end,-1),a(s,Ve.risers[0],1);for(const[u,g]of[[-1.05,-.64],[c,1.05]])e.quad([Ve.end,0,u],[Ve.end,0,g],[Ve.end,.5,g],[Ve.end,.5,u]);const h=fe({key:"eva-stone",surface:`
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
}`});for(const u of[new Te(e.build(),t.painted),new Te(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Ic=Sr.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Bf="elena-south-lawn-west-wall",Zn=(t,o)=>Ge(t,[o[0]-t[0],o[1]-t[1]]),dc=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function An(t){return(o,e,n,s,c,a,h)=>{const[u,g]=dt(t,(e+n)/2,(s+c)/2);o.obox(u,g,t.ax,t.az,Math.abs(n-e),Math.abs(c-s),a,h)}}function gr(t,o,e,n){for(let s=1;s<o.length;s++){const c=o[s-1],a=o[s];An(Zn(c,a))(t,-.012,dc(c,a)+.012,-e/2,e/2,0,n)}}function wr(t,o,e,n,s=!1,c=!1,a){const h=e/2,u=Math.min(.02,h*.68),g=o.map(([i,f])=>new ro(i,f)),m=[],d=(i,f,r=0)=>{const p=[];a!==void 0&&(r=Math.max(r,a-n));const w=(b,x,z,y)=>p.push(t.vertex([i.x-f.y*b,x>0?x+r:0,i.y+f.x*b],[-f.y*z,y,f.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),m.push(p)},l=g.length;g.forEach((i,f)=>{const r=i.clone().sub(g[(f+l-1)%l]).normalize(),p=g[(f+1)%l].clone().sub(i).normalize();if(!s&&(f===0||f===l-1)){if(d(i,f===0?p:r,c&&f===0?Fe:0),c&&f===0){const y=U0(ue,i.x,i.y)[0],S=p.x*ue.ax+p.y*ue.az;d(i.clone().addScaledVector(p,(Jo-y)/S),p,Fe)}return}const w=Math.atan2(r.cross(p),r.dot(p));if(Math.abs(w)<.001){d(i,p);return}const b=h+.006,x=i.clone().addScaledVector(r,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new ro(-r.y,r.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=c&&f===1?Fe*U0(ue,M.x,M.y)[0]/Jo:0;d(M,new ro(Math.cos(r.angle()+S),Math.sin(r.angle()+S)),k)}}),s&&m.push(m[0]);for(let i=1;i<m.length;i++){const f=m[i-1],r=m[i];for(let p=1;p<f.length;p++)t.tri(f[p-1],f[p],r[p]),t.tri(f[p-1],r[p],r[p-1])}if(!s)for(const i of[m[0].slice().reverse(),m[m.length-1]]){const f=i.map(w=>t.pos.slice(w*3,w*3+3)),r=new lt().subVectors(new lt(...f[1]),new lt(...f[0])).cross(new lt().subVectors(new lt(...f[f.length-1]),new lt(...f[0]))).normalize(),p=f.map(w=>t.vertex(w,[r.x,r.y,r.z],0,w[1]));for(let w=2;w<p.length;w++)t.tri(p[0],p[w-1],p[w])}}function dl(t){const o=oo.steps[0],e=.14,[n,s]=U0(t,...dt(ue,0,.85)),c=o.width/2+e/2,a=o.front+e/2;return{width:e,end:n,far:s,near:a,bend:c,shoulder:n-e,start:c+.15}}function Vf(t){const{s:o,o:e}=mn.lamp,n=(c,a)=>dt(So,o+c,e+a),s=(c,a,h=16,u=[0,0])=>{const g=a.map(([d,l])=>Array.from({length:h},(i,f)=>{const r=.081+(d-2.802)*.045/.333,p=(f+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(p)+u[0]*r,l*w*Math.sin(p)+u[1]*r);return[b,d,x]})),m=(d,l)=>c.horizontal(g[d].map(([i,,f])=>[i,f]),a[d][0],l);m(0,!1);for(let d=1;d<g.length;d++)for(let l=0;l<h;l++){const i=(l+1)%h;c.quad(g[d-1][l],g[d][l],g[d][i],g[d-1][i])}m(g.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const c of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[c,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function $f(t,o,e,n,s){const c=new Pe;for(const qt of Ic)c.horizontal(qt,.098);const a=new Te(c.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Pe;for(const qt of Sr.borders){const $t=qt.id==="cervantes-elena-lawn-1-curb",I0=$t?[Ic[0][3],...qt.points]:qt.points;wr(h,I0,.106,.145,!1,$t)}const u=Sr.regions.find(qt=>qt.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const qt of Rn.planters)wr(h,qt.ring,qt.wall,qt.height,!0);const g=Ge(oo.origin,oo.along),{width:m,far:d,near:l,bend:i,shoulder:f,start:r}=dl(g),p=.235,w=(oo.bed.height-p)*Jo/Fe,b=[dt(ue,5.02,.85),dt(ue,w,.85),dt(g,f,d),dt(g,r,l),dt(g,i,l),dt(g,i,oo.steps[0].back)];wr(h,b,m,p,!1,!0,oo.bed.height);const x=new Te(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(qt,$t,I0,T0,Bt)=>{const _0=An(qt),Q0=$t-I0/2,u0=$t+I0/2,A0=Math.sign(Bt);for(let l0=0;l0<10;l0++){const Ht=Q0+I0*l0/10;_0(t.timberDark,Ht,Ht+I0/10-.004,Bt,Bt+A0*.033,.07,T0)}for(const l0 of[Q0-.09,u0])_0(t.painted,l0,l0+.09,Bt,Bt+A0*.085,0,T0+.12);_0(t.painted,Q0-.1,u0+.1,Bt,Bt+A0*.12,T0,T0+.12),_0(t.terra,Q0-.04,u0+.04,Bt,Bt+A0*.2,0,.1),_0(t.ironB,u0-.17,u0-.08,Bt+A0*.03,Bt+A0*.094,1,1.046)};for(const qt of P1.walls.filter($t=>$t.id.startsWith("elena-south-")))for(let $t=1;$t<qt.points.length;$t++){const I0=qt.points[$t-1],T0=qt.points[$t],Bt=Zn(I0,T0),_0=dc(I0,T0),Q0=qt.thickness/2,u0=An(Bt),A0=qt.id==="elena-south-mouth-patio-wall"&&$t===1,l0=A0?.765:0,Ht=A0?.142:0;if(A0&&u0(t.painted,0,_0,-Q0,Q0,0,Ht),u0(t.painted,l0,_0,-Q0,Q0,Ht,qt.height),u0(t.painted,l0-.025,_0+.025,-Q0-.03,Q0+.03,qt.height,qt.height+.065),A0){const Z=Q0+.03;t.painted.horizontal([dt(Bt,l0-.025,-Z),dt(Bt,_0+.025,-Z),dt(Bt,_0+.025,Z),dt(Bt,l0-.025,Z)],qt.height,!1)}for(const Z of qt.doors){const[ht]=U0(Bt,Z.at[0],Z.at[1]);ht>0&&ht<_0&&z(Bt,ht,Z.width,Z.height,-Q0)}for(const Z of mn.climbers.filter(ht=>ht.wall===qt.id&&ht.segment===$t-1)){const ht=Z.side==="west"?1:-1;s.push({p:dt(Bt,Z.from,ht*Q0),q:dt(Bt,Z.to,ht*Q0),n:[ht*Bt.cx,ht*Bt.cz],top:Z.height+.24,base:Z.height*.46})}if(qt.id===Bf&&$t===1){const Z=mn.sign;[...Z.plaques].reverse().forEach((ht,Mt)=>{const[kt,jt]=dt(Bt,Z.from+Z.plaqueWidth/2+Mt*(Z.plaqueWidth+Z.gap),-Q0);n.push({x:kt,z:jt,y:Z.y,nx:-Bt.cx,nz:-Bt.cz,text:ht,w:Z.plaqueWidth,h:Z.plaqueHeight,darkTiles:!0})})}}for(const qt of mn.facade){const $t=An(Zn(qt.face[0],qt.face[1]));for(const I0 of qt.boxes)$t(t.painted,I0.along[0],I0.along[1],-I0.out[1],-I0.out[0],I0.y[0],I0.y[1])}const y=Rn.planters.find(qt=>qt.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),Vf(t);const{wall:S,pergola:M,steps:k}=Os,[A,T]=S.points,I=Zn(A,T);gr(t.painted,S.points,S.thickness,S.height),gr(t.painted,S.points,S.thickness+.05,.14),z(I,S.door.along,S.door.width,S.door.height,S.thickness/2);const[G,P]=M.points,_=Zn(G,P),E=dc(G,P),L=An(_),R=M.depth/2,D=M.width/2;for(const qt of[0,E])L(t.ironG,qt-D/2,qt+D/2,-.05,.05,0,M.height),L(t.ironG,qt-D,qt+D,-.08,.08,0,.18),L(t.painted,qt-D,qt+D,-R,R,M.height-.1,M.height+.04);const j=new $s;j.moveTo(-.1,0),j.quadraticCurveTo(E/2,.36,E+.1,0),j.lineTo(E+.1,.13),j.quadraticCurveTo(E/2,.49,-.1,.13),j.closePath();const F=new Ks(j,{depth:.094,bevelEnabled:!1,curveSegments:24});F.rotateY(-Math.atan2(_.az,_.ax));for(const qt of[-R,0,R-.094]){const $t=new Te(F,o.painted),[I0,T0]=dt(_,0,qt);$t.position.set(I0,M.height,T0),$t.castShadow=$t.receiveShadow=!0,e.add($t)}for(let qt=0;qt<=12;qt++){const $t=qt/12,I0=M.height+.105+.18*(1-(2*$t-1)**2);L(t.timberDark,$t*E-.022,$t*E+.022,-R-.06,R+.06,I0,I0+.05)}const C=_a.planter,K=Cr;gr(t.painted,[...K,K[0]],C.wall,C.height),t.coir.horizontal(K,C.height-.025);const nt=An(F1);nt(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((qt,$t)=>{const I0=k.risers[$t+1]??k.end,T0=pn*($t+1)/k.count;nt(t.painted,qt,I0,-.41,.41,0,T0),nt(t.terra,qt+.065,I0,-.39,.39,T0,T0+.004)});const X=An(As),it=an.gatewayAlong,rt=an.opening/2,gt=.51+an.height;for(const qt of[-1,1]){X(t.painted,it-.15,it+.15,qt*rt,qt*(rt+an.pierWidth),0,gt);for(let $t=0;$t<=9;$t++){const I0=it-.95+$t*.09;X(t.ironG,I0-.01,I0+.01,qt*.816,qt*.842,.54,gt-.08)}for(const $t of[.54,.73,1.52,gt-.3,gt-.1])X(t.ironG,it-.97,it-.12,qt*.807,qt*.85,$t,$t+.03)}X(t.painted,it-.15,it+.15,-rt-an.pierWidth,rt+an.pierWidth,gt,gt+an.headHeight),X(t.painted,it-.2,it+.2,-rt-.33,rt+.33,gt+an.headHeight,gt+an.headHeight+.07);const Lt=_a.gateway,[Yt,Nt]=Lt.points,Jt=Zn(Yt,Nt),a0=An(Jt),r0=Zn(_a.lane.from,_a.lane.to),V0=-U0(r0,...Yt)[1]/(Jt.ax*r0.cx+Jt.az*r0.cz),[w0,K0]=Lt.opening.map(qt=>V0+qt),oe=Lt.pier;a0(t.painted,0,w0,-.125,.125,0,Lt.height),a0(t.painted,K0,dc(Yt,Nt),-.125,.125,0,Lt.height);for(const qt of[w0-oe.width,K0])a0(t.painted,qt,qt+oe.width,-.37/2,oe.depth/2,0,oe.height);a0(t.painted,w0,K0,-.125,.125,Lt.height,oe.height),a0(t.painted,w0-.46,K0+.46,-.23,.23,oe.height,oe.height+.1);for(let qt=0;qt<14;qt++)a0(t.ironB,K0-.042,K0,.11+qt*.106,.126+qt*.106,.05,1.95);for(const qt of[.05,.88,1.92])a0(t.ironB,K0-.046,K0,.11,1.51,qt,qt+.04)}const Cr=[..._a.planter.ring,...Os.cap.ring.slice(1,-1).reverse()],pl=(on-.12-1.72)/(te-.05);function Uf(t){const o=te+.3,e=te+Ha+.12,n=pa/2+.04;for(const{side:s,bays:c}of Ka){const a=(h,u,g,m,d,l,i)=>{const[f,r]=dt(P0,(u+g)/2,s*(m+d)/2);h.obox(f,r,P0.ax,P0.az,g-u,d-m,l,i),l>0&&h.horizontal(Be(P0,u,g,s*m,s*d),l,!1)};for(const h of c)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,on-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,on);if(a(t.stucco,.003,1.02,o-.005,te+1.005,on-.005,5.76),s>0){const h=(d,l,i,f,r)=>{const p=z=>[dt(P0,d-z,i-z),dt(P0,l+z,i-z),dt(P0,l+z,f+z),dt(P0,d-.012-z,f+z),dt(P0,d-.012-z,1.622),dt(P0,d-z,1.622)];let[w,b]=r[0],x=p(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of r.slice(1)){const S=p(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,T]=x[M],[I,G]=x[k],[P,_]=S[k],[E,L]=S[M];t.painted.quad([I,w,G],[A,w,T],[E,z,L],[P,z,_])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,te-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,te-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=d=>{const l=Math.max(0,d)*Math.PI/56,i=Math.max(0,d-6)/10,f=-.308+.033*i,r=.018-.033*i,p=te-.07+.033*i,w=te+.076;return[[f,p],[r,p],[r,w],[f-.019,w],[f-.019,1.648],[f,1.648]].map(([b,x])=>{const[z,y]=dt(P0,b,x*Math.cos(l));return[z,d<0?.91:1.72+x*pl*Math.sin(l),y]})};let g=u(-1);const m=(d,l)=>{const[i,f,r,p,w,b]=d;l?(t.painted.quad(i,f,r,b),t.painted.quad(b,r,p,w)):(t.painted.quad(b,r,f,i),t.painted.quad(w,p,r,b))};m(g,!0);for(let d=0;d<=16;d++){const l=u(d);for(let i=0;i<l.length;i++){const f=(i+1)%l.length;t.painted.quad(g[f],g[i],l[i],l[f])}g=l}m(g,!1);continue}a(t.painted,-.32,.035,te-.115,o+.018,0,.74),a(t.painted,-.33,.048,te-.126,o+.028,.74,.776)}}class bo{constructor(o,e,n=!0){L0(this,"mats",[]);L0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Zr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const s=[];if(e){const c=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,u=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let g=c.get(u);g||c.set(u,g=[]),g.push(a)}for(const a of c.values()){const h=this.geo.clone();h.setAttribute("aSeed",new e3(Float32Array.from(a,m=>m+1),1));const u=new bo(h,this.mat,this.cast);for(const m of a)u.mats.push(this.mats[m]),u.cols.push(this.cols[m]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const g=u.build(o);n&&Of(g,n),s.push(g)}}else{const c=this.build(o);c&&s.push(c)}return s}}function Of(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const s=()=>e.setDrawRange(0,n);s(),t.onBeforeShadow=s;const c=new lt;t.onBeforeRender=(a,h,u)=>{const g=t.boundingSphere;c.setFromMatrixPosition(u.matrixWorld),c.distanceToSquared(g.center)>(g.radius+4.5)**2?e.setDrawRange(n,o.length):s()}}function cc(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[h,u]of o)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),s.push(0,0,1);const c=[];for(let h=1;h<o.length-1;h++)c.push(0,h,h+1);const a=new Fo;return a.setAttribute("position",new Ye(e,3)),a.setAttribute("normal",new Ye(s,3)),a.setAttribute("uv",new Ye(n,2)),a.setIndex(c),a.computeVertexNormals(),a}function xr(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/t+.5,u);const c=[];for(let h=1;h<e.length-1;h++)c.push(0,h,h+1);const a=new Fo;return a.setAttribute("position",new Ye(n,3)),a.setAttribute("uv",new Ye(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function Hf(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[c,[a,h,u]]of n.entries())for(let g=0;g<=6;g++){const m=g/3-1,d=h*m+a*.19,l=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),i=u+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(d)*l,i,Math.sin(d)*l),o.push(g/6,a),c&&g){const f=c*7+g;e.push(f-8,f-7,f,f-8,f,f-1)}}const s=new Fo;return s.setAttribute("position",new Ye(t,3)),s.setAttribute("uv",new Ye(o,2)),s.setIndex(e),s.computeVertexNormals(),s}function br(t=3){const o=[],e=[],n=[];for(let c=0;c<t;c++){const a=c/t*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let g=0;g<=6;g++){const m=(g/6-.5)*1.6,d=1-Math.abs(m)*.3,l=a+m*.55;u.push([Math.cos(l)*d,Math.sin(l)*d,.25+Math.abs(m)*.1])}for(const g of u)o.push(g[0],g[2],g[1]),e.push(.5+g[0]*.5,.5+g[1]*.5);for(let g=1;g<u.length-1;g++)n.push(h,h+g,h+g+1)}const s=new Fo;return s.setAttribute("position",new Ye(o,3)),s.setAttribute("uv",new Ye(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Yf(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const g=(u/(t-1)-.5)*Math.PI*.892,m=Math.sin(g),d=Math.cos(g),l=o*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(m)),i=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*u))*(.6+Math.abs(g)),r=4;for(let p=0;p<=r;p++){const w=p/r,b=w*l,x=[.002,.011,.025,.026,.002][p],z=m*b,y=.55+d*b,S=f(w)+Math.abs(m)*.05*w;e.push(z-d*x,y+m*x,S,z,y,S+x*.52,z+d*x,y-m*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let p=0;p<r;p++)for(let w=0;w<2;w++){const b=i+p*3+w;s.push(b,b+1,b+4,b,b+4,b+3)}}const h=new Fo;return h.setAttribute("position",new Ye(e,3)),h.setAttribute("uv",new Ye(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Xf(t=2.6,o=34){const e=[],n=[],s=[],c=g=>new lt(0,t*(.42*Math.sin(g*Math.PI*.62)-.3*g*g),-g*t),a=g=>c(Math.min(1,g+.01)).sub(c(Math.max(0,g-.01))).normalize();{const m=e.length/3;for(let d=0;d<=14;d++){const l=d/14,i=c(l),f=.035*(1-l*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,l,.55,l)}for(let d=0;d<14;d++){const l=m+d*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new lt(0,1,0);for(let g=0;g<o;g++){const m=.1+g/o*.88,d=c(m),l=a(m);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((g*7+(i>0?3:0))%5)/5),r=new lt(i*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),p=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=d.clone().addScaledVector(r,f*x).addScaledVector(h,-.22*f*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=p+b*2;s.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new Fo;return u.setAttribute("position",new Ye(e,3)),u.setAttribute("uv",new Ye(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const ko=new wo,Bs=new tn,js=new g2,ds=new lt,$o=new lt;function E0(t,o,e,n,s,c,a,h,u){js.set(s,c,a,"YXZ"),Bs.setFromEuler(js),ds.set(o,e,n),$o.set(h,h,h),ko.compose(ds,Bs,$o),t.add(ko,u)}function he(t,o=0){return o===1?new S0(v(t,.04,.075),v(t,.12,.2),v(t,.03,.055)):o===2?new S0(v(t,.09,.15),v(t,.18,.27),v(t,.045,.08)):new S0(v(t,.05,.11),v(t,.15,.27),v(t,.03,.065))}function fs(t){return new S0(v(t,.55,.78),v(t,.015,.05),v(t,.2,.36))}function Kf(t,o,e,n,s=[]){var vi;const c=new hs;c.name="foliage";const a=Kt(20261212),h=new bo(cc(),t.leaves),u=new bo(cc(.55),t.leaves),g=new bo(cc(.7),t.leaves),m=new bo(br(3),t.bracts),d=new bo(br(5),t.bracts,!1),l=new bo(Yf(),t.fronds),i=new bo(Xf(),t.fronds),f=new bo(xr(.16),t.fronds),r=new bo(xr(.05,.2),t.leaves,!1),p=[],w=[],b=new bo(br(3),t.bracts,!1),x=new bo(cc(.5),t.bark,!1),z=new bo(xr(.035,.15),t.leaves,!0),y=Kt(4242),S=new Pe,M=[],k=[],A=[],T=[],I=[],G=[],P=Math.max(.3,e),_=P===.5;if(_)for(const q of[t.fronds,t.bark,t.coir])q.defines={...q.defines,GATE_PLANT_AO:1};const E=(q,W,$,B,N,Q,V,H,Y=M)=>{const U=Math.hypot(B-q,N-W,Q-$),at=new Ro(H,V,U,7,1,!0);at.translate(0,U/2,0);const ct=new lt(B-q,N-W,Q-$).normalize();at.applyQuaternion(new tn().setFromUnitVectors(new lt(0,1,0),ct)),at.translate(q,W,$),Y.push(at)},L=(q,W)=>.055*Math.sin(18*q.x+13*q.y+22*q.z+W),R=(q,W,$,B,N)=>{const Q=new Ts(B,B>.3?2:1),V=Q.getAttribute("position");for(let H=0;H<V.count;H++){const Y=new lt().fromBufferAttribute(V,H),U=1+L(Y,q);V.setXYZ(H,Y.x*U,Y.y*U*N,Y.z*U)}Q.translate(q,W,$),p.push(Q)},D=(q,W,$,B,N,Q,V=h,H=.09,Y,U=a)=>{R(q,W,$,B*.94,.85);const at=Math.round(N*P);for(let ct=0;ct<at;ct++){const et=U()*2-1,J=U()*Math.PI*2,st=B*(.79+.14*Math.cbrt(U())),O=Math.sqrt(1-et*et)*Math.cos(J),tt=Math.sqrt(1-et*et)*Math.sin(J),ot=q+O*st,ft=W+et*st*.85,vt=$+tt*st;if(!(ft<.02))if(Y&&U()<Y.frac)E0(Y.sc,ot,ft,vt,U()*6,U()*6,U()*6,Y.size*v(U,.7,1.3),Y.col());else{const ut=Math.atan2(O,tt);E0(V,ot,ft,vt,Math.acos(Math.max(-1,Math.min(1,et)))+v(U,-.5,.5),ut+v(U,-.6,.6),v(U,-.6,.6),H*v(U,.75,1.25),he(U,Q))}}};for(const q of s){const W=q.hall||q.retired?jo([h.mats,h.cols,d.mats,d.cols,p]):void 0;D(q.x,q.y,q.z,q.r,Math.round(q.n*1.6),1,h,.092,q.flower==="red"?{col:()=>new S0(.72,v(a,.01,.05),.03),frac:.14,sc:d,size:.032}:void 0),W==null||W()}const j=Kt(2520),F=q=>{const W=q<0,$=Kt(W?25202519:26902520),B=(et,J,st)=>{const[O,tt]=dt(P0,8.25+et,q+J);return new lt(O,$0+st,tt)},N=(et,J,st)=>(E(et.x,et.y,et.z,J.x,J.y,J.z,st,st*.58),J),Q=[],V=W?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[et,J,st]of V){const O=B(.31*et,.34*J,.425),tt=N(O,B(.59*et,.59*J,.52+(st-.72)*.355),v($,.014,.024)),ot=N(tt,B(et,J,st),.011);for(let ft=0;ft<7;ft++){const vt=ft*2.4+$(),ut=v($,-.11,.12),yt=tt.clone().lerp(ot,v($,.1,.72)),mt=B(et+.096*Math.cos(vt),J+.135*Math.sin(vt),Math.max(.709,st+ut));Q.push([yt,N(yt,mt,.0045)])}}const H=new lt,Y=B(0,0,0);let U=Q[0],at=0,ct=0;for(let et=0;et<1450*P;et++){const J=Q[Math.floor(j()*Q.length)],st=j(),O=j(),tt=v(j,-1.22,1.22),ot=et%9,ft=ot<4;ot===0&&(U=J,at=.48+.48*st,ct=Math.atan2(U[1].x-Y.x,U[1].z-Y.z)+tt);const[vt,ut]=ft?U:J;H.lerpVectors(vt,ut,ft?at+.038*(O-.5):.15+.85*(.83*st+.17*O));const yt=ft?ct+ot*1.72+.32*tt:Math.atan2(H.x-Y.x,H.z-Y.z)+tt,mt=re.smoothstep(H.y-$0,W?.89:.84,W?1.32:1.142),wt=ft?v(j,1.17,1.97)-.67*mt+.092*ot:v(j,.58,2.68)-.32*mt,bt=he(j,1).multiplyScalar(v(j,.34,.69)+mt*.15);ft&&bt.multiplyScalar(.93+.27*mt),bt.r*=1.36+.49*mt,bt.b*=.91;const Pt=(.575-Math.hypot(H.x-Y.x,H.z-Y.z))/1.094;E0(h,H.x,H.y,H.z,wt,yt,v(j,-1.19,1.19),Math.min(ft?v(j,.117,.179):v(j,.155,.193),Pt,(H.y-$0-.503)/1.094),bt)}};F(-1),F(1);const C=(q,W,$,B,N,Q,V,H)=>{const Y=$0+(B+$)/2,[U,at]=dt(P0,q,W),ct=$0+$+.04;E(U,$0+.28,at,U,ct,at,.029,.019);for(const ot of[-1,1]){const[ft,vt]=dt(P0,q+N*ot*.45,W+Q*ot*.4);E(U,ct,at,ft,Y,vt,.017,.007)}const et=new Ts(1,4),J=et.getAttribute("position"),st=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.51);for(let ot=0;ot<J.count;ot++){const ft=J.getX(ot),vt=J.getY(ot),ut=J.getZ(ot),mt=1+.047*Math.sin(ft*7+vt*6+ut*5+q*W),[wt,bt]=dt(P0,q+st(ft)*N*mt,W+V*vt+st(ut)*Q*mt*(.94+.1*vt));J.setXYZ(ot,wt,Y+(st(vt)*mt+V*ut*2)*(B-$)/2,bt)}et.computeVertexNormals(),p.push(et);const O=new lt,tt=new lt;for(let ot=0;ot<H*P;ot++){const ft=Math.floor(j()*J.count/3)*3;O.fromBufferAttribute(J,ft).lerp(tt.fromBufferAttribute(J,ft+1),j()),O.lerp(tt.fromBufferAttribute(J,ft+2),j()**2);const vt=Math.atan2(O.x-U,O.z-at)+v(j,-.85,.85),ut=Math.PI/2-(O.y-Y)*1.8+v(j,-.7,.7),yt=re.smoothstep((O.y-Y)/(B-$),.11,.46),mt=he(j,1).multiplyScalar(v(j,.55,1.22)+(O.y-Y)*.45);mt.multiply(new S0(.71+1.85*yt,.77+1.21*yt,.78+.24*yt)),E0(h,O.x,O.y,O.z,ut,vt,j()*6.28,v(j,.055,ot%9===0?.19:.12),mt)}};C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const K=Kt(2202),[nt,X]=dt(P0,9.66,-.94),it=$0+1.99,[rt,gt]=dt(P0,9.636,-.93);E(rt,$0+.28,gt,nt,it,X,.055,.034);const Lt=new Jr(1,1,1,9),Yt=Lt.getAttribute("position");for(let q=0;q<Yt.count;q++){const W=Math.floor(q/2)/9;Yt.setXYZ(q,Yt.getX(q)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}Lt.computeVertexNormals();const Nt=new bo(Lt,t.fronds),Jt=Kt(2519);for(let q=0;q<86;q++){const W=q%5===0,$=W?v(Jt,-1.65,-1.16):v(Jt,-.41,.18),B=q*2.4,N=v(Jt,-.42,.42),Q=W?v(Jt,.39,.69):v(Jt,.7,1.14),H=-(P0.cx*Math.sin(B)+P0.cz*Math.cos(B))*(.45*Math.cos($)-.8*Math.sin($)),Y=(io.hw-.97)/Math.max(.01,H);E0(Nt,nt,it,X,$,B,N,Math.min(Q,Y),he(Jt,2).multiplyScalar(v(Jt,.32,1.02)))}for(let q=0;q<290;q++)K();for(const q of[-1,1]){const[W,$]=dt(P0,q<0?11.15:11.55,q*.94),B=$0+2.44;E(W,$0+.25,$,W,B,$,.046,.025);for(let N=0;N<8;N++){const Q=N===0,V=v(K,10,12.8),H=q*v(K,.23,1),Y=v(K,3.24,3.61),[U,at]=Q?dt(P0,q<0?10.48:11.06,q<0?-.17:.09):dt(P0,V,H),ct=Q?q<0?3.5:3.38:Y;E(W,B,$,U,ct,at,.021,.006),D(U,ct,at,v(K,.24,.43),240,2,h,.12,{col:()=>fs(K),frac:.027,sc:m,size:.054},K)}}const a0=Kt(2521);for(const q of[-1,1]){const[W,$]=dt(P0,q<0?11.15:11.55,q*.94),[B,N]=dt(P0,q<0?10.35:10.83,q*.17),Q=$0+2.75;E(W,$0+2.44,$,B,Q,N,.018,.009);for(let V=0;V<7;V++){const H=.22+.13*V,Y=[W+(B-W)*H,Q-.31*(1-H),$+(N-$)*H],U=q<0?10.5:11,[at,ct]=dt(P0,U+v(a0,-.32,.32),q*(.64-.79*H+v(a0,-.14,.14))),et=v(a0,2.82,3.13);E(...Y,at,et,ct,.008,.002);for(let J=0;J<56*P;J++){const st=v(a0,.18,1);E0(h,Y[0]+st*(at-Y[0]),Y[1]+st*(et-Y[1]),Y[2]+st*(ct-Y[2]),v(a0,.3,2.95),J*2.4,a0()*6.28,v(a0,.068,.145),he(a0,2).multiplyScalar(v(a0,.7,1.65)))}}}for(const q of[-1,1]){const W=Go.a0+(q<0?1.7:1.1),[$,B]=dt(P0,W,q*(Go.path+.14)),N=$0+.49;E($,$0,B,$,N,B,.032,.019);for(let Q=0;Q<5;Q++){const[V,H]=dt(P0,W+v(K,-.35,.35),q*v(K,.5,1.02)),Y=N+v(K,.08,q<0?.86:.49);E($,N,B,V,Y,H,.014,.005),D(V,Y,H,v(K,.18,.32),118,2,h,.115,void 0,K)}}const r0=Kt(3164),{from:V0,to:w0}=Eo.lane,K0=Ge(w0,[w0[0]-V0[0],w0[1]-V0[1]]),oe=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],qt=(q,W,$)=>{const[B,N]=dt(K0,-q,W);E(B,.359,N,B,$,N,.056,.039);const Q=new o3(.039,7,-Math.PI/2);return M.push(Q.rotateX(-Math.PI/2).translate(B,$,N)),new lt(B,$,N)},$t=[];for(const[q,[W,$,B,N]]of oe.entries()){const Q=qt(W,$,B+v(r0,-.04,.04)),{x:V,y:H,z:Y}=Q,U=q===1||q===3;U&&$t.push(Q);for(let at=0;at<19;at++){const ct=.08+.081*at+v(r0,-.12,.12),et=N*v(r0,.74,1.03)*(U?1-.195*Math.sin(ct)**2:1),J=he(r0,2).multiplyScalar((U?.535:.445)-at*.011);J.r*=1.28,J.b*=1.21,!(!U&&at>=13)&&E0(l,V,H,Y,-ct,2.4*at+q,.53*Math.sin(3*q+at),et,J)}}const I0=Kt(28002967),T0=(q,W,$,B,N)=>{const Q=I0()*Math.PI*2;for(let V=0;V<W;V++){const H=V/(W-1),Y=$+B*H+v(I0,-.13,.13),U=Q+2.4*V+v(I0,-.24,.24),at=v(I0,-.64,.64),ct=N*v(I0,.78,1),et=he(I0,2).multiplyScalar(v(I0,.218,.381));et.r*=1.17+.43*H,et.b*=1.22,E0(l,q.x,q.y,q.z,-Y,U,at,ct,et)}};for(const q of $t)T0(q,15,1.53,1.12,.471);T0(qt(1.424,1.454,.836),16,.27,1.93,.442),T0(qt(1.476,1.876,.923),16,.15,2.04,.475),T0(qt(1.421,2.329,.769),16,.2,1.77,.397);const Bt=2*kc.length*3*32;for(let q=0;q<Bt*5;q++)r0();const _0=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Pr(_0.fill(Bt),1));const Q0=bi.trees[0],[u0,A0]=Q0.point,l0=jo([h.mats,h.cols,p]);D(u0,1.65,A0,.65,820,1,h,.08),l0(),I.push({x:u0,z:A0,r:.14});const Ht=(q=!1)=>jo([...[h,u,g,m,d,l,i,f,r,b,x,z].flatMap(W=>[W.mats,W.cols]),...q?[]:[I,G],p,w,M,A,T,S.idx]),Z=Ge(oo.origin,oo.along),ht=o.beds;let Mt,kt=!1,jt=!1,Et=!1;for(let q=0;q<ht.length;q++){const W=ht[q];if(W.width<.3)continue;const[$,B]=U0(So,W.x,W.z),N=$>.7&&$<2.2&&B<0&&B>-1.55,[Q,V]=U0(P0,W.x,W.z),H=W.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(V)<2.42,[Y,U]=U0(Z,W.x,W.z),at=W.lane==="cervantes"&&Math.abs(Y-.72)<.1&&Math.abs(U+.6)<.1,ct=W.lane==="cervantes"&&Math.abs(Y+1.08)<.1&&Math.abs(U+.6)<.1,et=Math.abs(B+1.643)<.04,J=W.lane==="cervantes"&&Math.abs($-1.44)<.04&&(et||Math.abs(B+2.243)<.04),[st,O]=U0(ue,W.x,W.z),tt=W.lane==="cervantes"&&st>-7.91&&st<-4.59&&Math.abs(O-1.397)<.01;tt&&(kt=!0);const ot=W.lane==="cervantes"&&st>-7.31&&st<-3.98&&Math.abs(O+1.403)<.01;ot&&(jt=!0);const ft=W.lane==="cervantes"&&st>-8.51&&st<-7.85&&Math.abs(O+1.404)<.01;ft&&(Et=!0);const vt=tt||ot||ft?jo([p,h.mats,h.cols,g.mats,g.cols,d.mats,d.cols,f.mats,f.cols,z.mats,z.cols]):J?jo([p,h.mats,h.cols,d.mats,d.cols]):at||ct?jo([p,w,h.mats,h.cols,d.mats,d.cols]):H?Ht(!0):W.lane==="cervantes"&&(N||Ar(W.x,W.z))?Ht():void 0,yt=W.lane==="cervantes"&&Math.abs(U+.6)<.1&&Y>-1.8&&Y<-1.4?jo([p,w,h.mats,h.cols,d.mats,d.cols]):void 0,mt=ht[q-1];mt&&mt.lane===W.lane&&Math.hypot(mt.x-W.x,mt.z-W.z)<.9;const wt=Math.floor(W.s/6.5)+(W.nx>0?100:0),bt=Kt(wt*7919+W.lane.length*31)(),Pt=W.width,Tt=W.lane==="elena-north"&&W.nx<0&&W.s>28&&W.s<30,Ft=h.mats.length,Dt=d.mats.length,At=f.mats.length,Ct=Tt?jo([p,h.mats,h.cols,d.mats,d.cols,f.mats,f.cols]):void 0,n0=W.lane==="elena-north"&&W.nx<0&&W.s>33.2&&W.s<37.3?jo([p,h.mats,h.cols]):void 0;let Xt=0,b0=0,Y0=0;{const d0=Math.min(.42,Pt*.55),q0=[new S0(.85,.8,.72),new S0(.75,.22,.42),new S0(.45,.3,.75),new S0(.9,.55,.08)][Math.floor(Kt(wt*31+7)()*4)];Pt>.8&&q%3===1&&D(W.x,.45,W.z,Math.min(.5,Pt*.4),180,0,h,.08);const G0=W.lane==="elena-north"&&Math.abs(Q)<.05&&Math.abs(V+1.92)<.025,[j0,z0]=G0?dt(P0,-.12,-2.46):[W.x,W.z];D(j0,.18,z0,d0,150,0,h,.07,{col:()=>q0.clone().multiplyScalar(v(a,.8,1.1)),frac:.16,sc:d,size:.026}),W.lane==="cervantes"&&Math.abs(st+3.399)<.01&&Math.abs(O+1.402)<.01&&(Mt=p[p.length-1])}{const d0=W.lane==="garden"?$0:0,q0=-W.nz,G0=W.nx;if(q%2===0&&Pt>.35){const z0=new Ga(1,12,6,0,Math.PI*2,0,Math.PI/2);z0.scale(Math.min(.6,Pt*.6),.2+.06*y(),.45),z0.rotateY(Math.atan2(W.nx,W.nz)),z0.translate(W.x,d0+.08,W.z),w.push(z0);const O0=Kt(q*977+wt)();if(O0<.5){const ve=Math.min(.62,Pt*.5)*v(y,.85,1.15);D(W.x,d0+.14+ve*.75,W.z,ve,560,0,h,.095,y()<.35?{col:()=>new S0(.9,.86,.8),frac:.06,sc:d,size:.02}:void 0,y),Tt&&Math.abs(W.s-29.25)<.1&&(Y0=4*Math.round(560*Math.sqrt(P)))}else if(O0<.72){Xt=d.mats.length;const ve=O0>.56,X0=Math.round(120*P);for(let H0=0;H0<X0;H0++){const N0=y()*Math.PI*2,ce=Math.sqrt(y())*Math.min(.32,Pt*.4),B0=W.x+Math.cos(N0)*ce,pe=W.z+Math.sin(N0)*ce,ge=v(y,.5,.9)*(1-ce*.8),ee=new S0(v(y,.12,.2),v(y,.2,.28),v(y,.12,.18));E0(z,B0,d0+.1,pe,v(y,-.35,.35)+(ce>.2?.2:0),y()*6.3,v(y,-.3,.3),ge,ee),ve&&y()<.45&&E0(d,B0+v(y,-.03,.03),d0+.1+ge*.95,pe+v(y,-.03,.03),y()*6,y()*6,y()*6,.022,new S0(v(y,.32,.42),v(y,.2,.26),v(y,.62,.78)))}b0=d.mats.length}else{for(let X0=0;X0<16;X0++){const H0=X0/16*Math.PI*2+y()*.3,N0=X0<5?v(y,.15,.4):v(y,.6,1.15),ce=new S0(v(y,.17,.22),v(y,.26,.32),v(y,.22,.27));E0(f,W.x,d0+.16,W.z,-N0,H0,0,v(y,.75,1),ce)}I.push({x:W.x,z:W.z,r:.3})}}const j0=Math.round(v(y,2,6)*P);for(let z0=0;z0<j0;z0++){const O0=Pt/2+.16+Math.pow(y(),2)*.4,ve=v(y,-.35,.35),X0=W.x-W.nx*O0+q0*ve,H0=W.z-W.nz*O0+G0*ve;y()<.7?E0(b,X0,d0+.004,H0,-Math.PI/2+v(y,-.2,.2),y()*6.3,0,v(y,.025,.04),fs(y)):E0(x,X0,d0+.006,H0,-Math.PI/2+v(y,-.25,.25),y()*6.3,0,v(y,.05,.08),new S0(v(y,.45,.6),v(y,.3,.4),v(y,.12,.18)))}}if(bt<.2){const d0=.75+.35*Kt(wt*13)(),q0=new Xo(.62,d0,Math.min(Pt,.95)*.9);q0.lookAt(new lt(W.nx,0,W.nz)),q0.translate(W.x,d0/2,W.z),p.push(q0);const G0=340;for(let j0=0;j0<G0*P;j0++){const z0=a(),O0=v(a,-.3,.3),ve=Math.min(Pt,.95)*.45,X0=z0<.35?v(a,-ve,ve):(z0<.7?-1:1)*(ve-.002),H0=W.x-W.nz*O0+W.nx*X0,N0=W.z+W.nx*O0+W.nz*X0,ce=z0<.35?d0-.002:v(a,.05,d0);E0(u,H0,ce,N0,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.065*v(a,.8,1.2),he(a,1))}}else if(bt<.62){if(q%2===0){const d0=Math.min(.55,Pt*.55),q0=bt<.52;D(W.x,d0*.95,W.z,d0,160,0,h,.07,q0?{col:()=>new S0(v(a,.3,.4),v(a,.45,.55),v(a,.75,.9)),frac:.22,sc:d,size:.018}:{col:()=>new S0(.75,v(a,.02,.06),.04),frac:.08,sc:d,size:.025})}}else if(bt<.8){if(q%2===0){const d0=Math.round(16*P);for(let q0=0;q0<d0;q0++){const G0=a()*Math.PI*2,j0=v(a,.3,1.1);E0(g,W.x+v(a,-.2,.2),v(a,.05,.3),W.z+v(a,-.2,.2),-j0,G0,0,v(a,.22,.38),he(a,0))}}}else if(bt<.88&&q%6===0&&Pt>.6){for(let d0=0;d0<3;d0++){const q0=d0/3*Math.PI*2+a(),G0=v(a,.38,.5);D(W.x+Math.cos(q0)*.22,G0*.95+v(a,0,.25),W.z+Math.sin(q0)*.22,G0,200,0,h,.075,{col:()=>new S0(.9,.86,.78),frac:.05,sc:d,size:.02})}I.push({x:W.x,z:W.z,r:.35})}else D(W.x,.18,W.z,.3,90,0,h,.07);if(n0){const d0=h.mats.length-Ft;n0();const q0=24552800+Math.round(W.s*100),G0=Kt(q0),j0=Kt(q0+1),z0=(B0,pe,ge)=>new lt(W.x+W.nz*B0+W.nx*(pe-1.45),ge,W.z-W.nx*B0+W.nz*(pe-1.45)),O0=(B0,pe,ge,ee)=>(E(B0.x,B0.y,B0.z,pe.x,pe.y,pe.z,ge,ee),pe),ve=O0(z0(v(G0,-.13,.13),1.27,.361),z0(-.01,1.25,v(G0,.43,.483)),.013,.009),X0=[],H0=W.s>35&&W.s<35.5?.62:.376;for(let B0=0;B0<6;B0++){const pe=H0*((B0+G0())/3-1),ge=v(G0,1.072,1.33),ee=O0(ve,z0(.59*pe,ge,v(G0,.474,.612)),.008,.005);for(let xe=0;xe<3;xe++){const ze=v(G0,1.071,1.21)+.116*xe,Re=.719+.074*Math.sin(4*(W.s+pe))+.038*xe-(B0%3===0&&!xe?.147:0),je=z0(pe+v(G0,-.106,.106),ze,Re+v(G0,-.08,.074));X0.push([ee,O0(ee,je,.005,.0018)])}}const N0=new lt,ce=B0=>{const[pe,ge]=X0[B0%X0.length];N0.lerpVectors(pe,ge,v(j0,.13,1));const ee=he(j0,N0.y>.715?2:1).multiplyScalar(v(j0,.24,.48));return ee.r*=1.43,ee};for(let B0=0;B0<d0;B0++){const pe=ce(B0);E0(h,N0.x,N0.y,N0.z,v(j0,.48,2.48),B0*2.4,v(j0,-.87,.87),v(j0,.093,.159),pe)}for(let B0=Dt;B0<d.mats.length;B0++)B0>=Xt&&B0<b0||(d.cols[B0]=ce(B0-Dt),d.mats[B0].setPosition(N0))}if(Ct){const d0=h.mats.length-Ft,q0=d.mats.length-Dt,G0=f.mats.length-At;Ct();const j0=2461+Math.round(W.s*100),z0=Kt(j0),O0=Kt(j0+3172),ve=(ee,xe,ze)=>new lt(W.x+W.nz*ee+W.nx*(xe-1.45),ze,W.z-W.nx*ee+W.nz*(xe-1.45)),X0=(ee,xe,ze,Re)=>(E(ee.x,ee.y,ee.z,xe.x,xe.y,xe.z,ze,Re),xe),H0=Y0?.614:W.s>29?.53:W.s<28.4?.668:.441,N0=ve(0,1.275,0),ce=X0(N0,ve(.018,1.275,H0*.46),.023,.015),B0=[],pe=Y0?8:4;for(let ee=0;ee<pe;ee++){const xe=ee*2.4+.5,ze=Y0&&ee===1,Re=Y0?-.196:W.s<28.4?-.137:0,je=X0(ce,ve(ze?-.455:Re+.202*Math.cos(xe),1.234+.095*Math.sin(xe),ze?.355:H0*v(z0,.69,.89)),.011,.006);for(let Je=0;Je<(Y0?5:4);Je++){const To=xe+v(z0,-1.08,1.08),zo=ze?v(z0,.261,.408):Je===0?v(z0,.26,.345):H0*v(z0,.79,1.04),No=ze?-.56-Je*.114:Re+v(z0,.284,.429)*Math.cos(To),os=1.221+v(z0,.111,.151)*Math.sin(To),Un=ze&&Je>=3?1.319:os,O1=Y0&&!ze&&!Je?ve(-.425+.069*ee,1.061+.019*Math.sin(To),zo-.092):ve(No,Un,zo);B0.push([je,X0(je,O1,.004,.0015)])}}const ge=new lt;for(const[ee,xe]of[[h,d0],[u,Y0],[d,q0]])for(let ze=0;ze<xe;ze++){const[Re,je]=B0[ze%B0.length],Je=ee===d;ge.lerpVectors(Re,je,v(O0,Je?.85:.14,1));const zo=(ge.y>H0*.82&&O0()<.13?new S0(.249,.259,.069):new S0(.072,.096,.039)).multiplyScalar(v(O0,.57,1.55)),No=Je?.021:Y0?v(O0,.066,.11):v(O0,.082,.136);E0(ee,ge.x,ge.y,ge.z,v(O0,.34,2.22),ze*2.4,v(O0,-.93,.93),No,zo)}for(let ee=0;ee<G0;ee++){const xe=new S0(.115,.154,.044).multiplyScalar(v(O0,.78,1.43));E0(f,N0.x,.198,N0.z,-v(O0,.27,.94),ee*2.4,0,v(O0,.165,.238),xe)}}if(yt){yt();const d0=Kt(25392463),q0=Kt(24632539),G0=(ce,B0,pe)=>{const[ge,ee]=dt(Z,ce,B0);return new lt(ge,pe,ee)},j0=new Xo(2,2,2,12,9,6).toNonIndexed(),z0=j0.getAttribute("position"),O0=new lt,ve=new lt;for(let ce=0;ce<z0.count;ce++){O0.fromBufferAttribute(z0,ce),ve.copy(O0).clampScalar(-.73,.73),O0.sub(ve).setLength(.27).add(ve);const{x:B0,y:pe,z:ge}=O0,xe=.356+(1.125-.071*B0+.029*Math.sin(6*B0+2*ge)+.015*Math.sin(13*B0-4*ge)-.356)*(.5+.5*pe),ze=re.smoothstep(xe,.51,.67),Re=-.872+.153*ge+ze*(.061*ge-.055+.013*Math.sin(8*B0+5*pe)),je=G0(-2.074+.49*B0+.008*Math.sin(5*pe+3*ge),Re,xe);z0.setXYZ(ce,je.x,je.y,je.z)}j0.computeVertexNormals(),p.push(j0);const X0=new Ms,H0=new lt,N0=new lt;for(let ce=0;ce<z0.count;ce+=3){X0.setFromAttributeAndIndices(z0,ce,ce+1,ce+2).getNormal(H0);const pe=-(H0.x*Z.cx+H0.z*Z.cz)<-.65?530:2450,ge=Math.floor(X0.getArea()*pe*Math.sqrt(P)+d0());for(let ee=0;ee<ge;ee++){if(N0.lerpVectors(X0.a,X0.b,d0()).lerp(X0.c,1-Math.sqrt(d0())),N0.y<.54)continue;const xe=he(d0,1).multiplyScalar(v(d0,.78,1.52)+.43*H0.y);xe.r*=1.45,xe.b*=.78;const ze=v(d0,.038,.067)*re.smoothstep(N0.y,.53,.613);E0(u,N0.x,N0.y,N0.z,v(d0,.25,2.7),d0()*6.28,d0()*6.28,ze,xe)}}for(const ce of[-1.76,-1.974,-2.21,-2.406]){const B0=G0(ce,-.473,.369),pe=G0(ce-.03,-.527,.908);E(B0.x,B0.y,B0.z,pe.x,pe.y,pe.z,.014,.008);for(let ge=0;ge<5;ge++){const ee=G0(ce+v(q0,-.114,.106),v(q0,-.639,-.412),v(q0,1.102,1.316));E(pe.x,pe.y,pe.z,ee.x,ee.y,ee.z,.006,.002);for(let xe=0;xe<40*P;xe++)N0.lerpVectors(pe,ee,Math.sqrt(q0())),E0(h,N0.x,N0.y,N0.z,v(q0,.18,2.4),xe*2.4,q0()*6.28,v(q0,.045,.083),he(q0,2).multiplyScalar(v(q0,.73,1.37)));if(ge%2===0)for(let xe=0;xe<5;xe++)N0.lerpVectors(pe,ee,v(q0,.91,1)),E0(d,N0.x,N0.y,N0.z,q0()*3,xe*2.4,q0()*6.28,v(q0,.016,.026),new S0(.39,.51,.92))}}}if(vt==null||vt(),J){const d0=Kt(et?22652539:25392265),q0=new Ts(1,3),G0=q0.getAttribute("position"),j0=B0=>Math.sign(B0)*Math.pow(Math.abs(B0),.69);for(let B0=0;B0<G0.count;B0++){const pe=j0(G0.getX(B0)),ge=j0(G0.getY(B0)),ee=j0(G0.getZ(B0)),xe=.013*Math.sin(10*ee+4*pe)+.009*Math.cos(9*pe-3*ee),ze=(et?.248-.094*ee:.435-.047*ee)+xe,Re=et?-.122+ee*.198:ee*.368,je=et?-.012:.096,[Je,To]=dt(So,$+pe*((et?.327:.389)+xe),B+Re);G0.setXYZ(B0,Je,je+(.5+.5*ge)*(ze-je),To)}q0.computeVertexNormals(),p.push(q0);const z0=new Ms,O0=new lt,ve=new lt,X0=new lt,H0=new lt,N0=new lt,ce=new wo;for(let B0=0;B0<G0.count;B0+=3){z0.setFromAttributeAndIndices(G0,B0,B0+1,B0+2).getNormal(O0);const pe=-O0.x*So.ax-O0.z*So.az,ge=Math.floor(2350*Math.sqrt(P)*z0.getArea()*Math.max(.12,pe,.88*O0.y)+d0());for(let ee=0;ee<ge;ee++){if(ve.lerpVectors(z0.a,z0.b,d0()).lerp(z0.c,1-Math.sqrt(d0())),ve.y<(et?.124:.185))continue;X0.set(0,1,0),Math.abs(O0.y)>.94&&X0.set(1,0,0),X0.cross(O0).normalize().applyAxisAngle(O0,d0()*6.28).addScaledVector(O0,v(d0,.31,1.03)).normalize(),H0.crossVectors(X0,O0).normalize().applyAxisAngle(X0,v(d0,-.68,.68)),ce.makeBasis(H0,X0,N0.crossVectors(H0,X0));const xe=he(d0,2).multiplyScalar(v(d0,1.05,1.93)+.55*Math.max(0,O0.y));xe.r*=1.38,xe.b*=.71;const[,ze]=U0(So,ve.x,ve.z),Re=Math.min(v(d0,.048,.076),.82*(-1.53-ze));u.add(ce.scale(N0.set(1.18*Re,Re,Re)).setPosition(ve),xe)}}}}if(kt){const q=Kt(24632539),W=new Xo(2,2,2,22,8,6).toNonIndexed(),$=W.getAttribute("position"),B=new lt,N=new lt;for(let U=0;U<$.count;U++){B.fromBufferAttribute($,U),N.copy(B).clampScalar(-.73,.73),B.sub(N).setLength(.27).add(N);const{x:at,y:ct,z:et}=B,J=re.smoothstep(-at,.53,1),st=J*(1.075-.148*ct*ct-.079*et*et),tt=.36+(1.22-.032*at+.047*Math.sin(6*at+1.8*et)+.026*Math.sin(14*at-3*et)-J*(.188+.039*Math.sin(14*at+2*et))-.36)*(.5+.5*ct),ot=re.smoothstep(tt,.515,.695),ft=1.172+.202*et+ot*(.043*et-.036+.018*Math.sin(9*at+4*ct)),[vt,ut]=dt(ue,-5.55+1.285*at-st,ft);$.setXYZ(U,vt,tt,ut)}W.computeVertexNormals(),p.push(W);const Q=new Ms,V=new lt;for(let U=0;U<$.count;U+=3){Q.setFromAttributeAndIndices($,U,U+1,U+2).getNormal(V);const ct=-V.x*ue.cx-V.z*ue.cz<-.6?320:1900,et=Math.floor(ct*Q.getArea()*Math.sqrt(P)+q());for(let J=0;J<et;J++){if(B.lerpVectors(Q.a,Q.b,q()).lerp(Q.c,1-Math.sqrt(q())),B.y<.528)continue;const st=he(q,2).multiplyScalar(v(q,.63,1.31)+.26*V.y);st.b*=.76;const O=v(q,.042,.074)*re.smoothstep(B.y,.52,.61);E0(u,B.x,B.y,B.z,v(q,.24,2.58),q()*6.28,q()*6.28,O,st)}}const H=Kt(28002463),Y=Kt(24552463);for(const U of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[at,ct]=dt(ue,U,1.56),[et,J]=dt(ue,U+.026,1.48),st=.18*re.smoothstep(-U,6.6,7.76),O=1.018-st;E(at,.364,ct,et,O,J,.016,.009);for(let tt=0;tt<5;tt++){const[ot,ft]=dt(ue,U+v(H,-.145,.114),v(H,1.34,1.56)),vt=v(H,1.23,1.446)-st;E(et,O,J,ot,vt,ft,.006,.002);for(let ut=0;ut<Math.round(31*P);ut++){const yt=Math.sqrt(Y());E0(h,et+yt*(ot-et),O+yt*(vt-O),J+yt*(ft-J),v(Y,.2,2.41),ut*2.4,Y()*6,v(Y,.041,.079),he(Y,2))}if(tt===1||tt===4)for(let ut=0;ut<4;ut++){const yt=U*11+tt+ut*2.0944+v(H,-.22,.22),mt=ut===3?.006:.03,wt=v(H,.022,.038)+(ut===3?.025:0),bt=mt*Math.cos(yt),Pt=mt*Math.sin(yt)-.014,Tt=bt*ue.ax+Pt*ue.cx,Ft=bt*ue.az+Pt*ue.cz;E(ot,vt,ft,ot+Tt,vt+wt,ft+Ft,.0016,.001),E0(d,ot+Tt,vt+wt,ft+Ft,Math.atan2(Math.hypot(Tt,Ft),wt),Math.atan2(Tt,Ft),0,v(H,.014,.019),new S0(.37,.49,.85))}}}}const It=q=>{const W=Kt(q?22652455:25392464),$=new Xo(2,2,2,q?14:30,7,6).toNonIndexed(),B=$.getAttribute("position"),N=new lt,Q=new lt,V=O=>q?.387+.475*Math.exp(-(((O+8.49)/.337)**2))+.29*Math.exp(-(((O+7.86)/.265)**2)):.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<B.count;O++){N.fromBufferAttribute(B,O),Q.copy(N).clampScalar(-.62,.62),N.sub(Q).setLength(.38).add(Q);const{x:tt,y:ot,z:ft}=N,vt=q?-8.185+.785*tt:-5.635+1.96*tt,ut=V(vt)+.041*Math.sin(8*vt+3*ft)+.019*Math.cos(13*vt-7*ft),yt=-.013+(.5+.5*ot)*(ut+.013),mt=-1.363+.294*ft+.048*Math.sin(4*vt+ot)+.023*Math.sin(10*vt+4*ot)-.04*ot*ot,[wt,bt]=dt(ue,vt,mt);B.setXYZ(O,wt,yt,bt)}$.computeVertexNormals(),p.push($);const H=new Ms,Y=new lt,U=new lt,at=new lt,ct=new lt,et=new wo;for(let O=0;O<B.count;O+=3){H.setFromAttributeAndIndices(B,O,O+1,O+2).getNormal(Y);const tt=Y.x*ue.cx+Y.z*ue.cz,ot=q?Math.abs(Y.x*ue.ax+Y.z*ue.az):0,ft=1730*Math.max(.125,tt,.86*Y.y,.84*ot),vt=Math.floor(H.getArea()*ft*Math.sqrt(P)+W());for(let ut=0;ut<vt;ut++){if(N.lerpVectors(H.a,H.b,W()).lerp(H.c,1-Math.sqrt(W())),N.y<.128)continue;U.set(0,1,0),Math.abs(Y.y)>.94&&U.set(1,0,0),U.cross(Y).normalize().applyAxisAngle(Y,W()*6.28).addScaledVector(Y,v(W,.29,1.19)).normalize(),at.crossVectors(U,Y).normalize().applyAxisAngle(U,v(W,-.68,.68)),et.makeBasis(at,U,ct.crossVectors(at,U));const yt=v(W,.056,.092),mt=he(W,2).multiplyScalar(v(W,.85,1.57)+.43*Y.y);mt.b*=.81,u.add(et.scale(ct.set(1.18*yt,yt,yt)).setPosition(N),mt)}}if(q)return;const J=Kt(24642265),st=Kt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,ot]=dt(ue,O,-1.402),[ft,vt]=dt(ue,O+.023,-1.264),ut=.67*V(O);E(tt,-.012,ot,ft,ut,vt,.014,.008);for(let yt=0;yt<5;yt++){const mt=O+v(J,-.17,.16),[wt,bt]=dt(ue,mt,v(J,-1.325,-1.018)),Pt=V(mt)+v(J,.02,.168);E(ft,ut,vt,wt,Pt,bt,.006,.002);for(let Tt=0;Tt<Math.round(24*P);Tt++){const Ft=Math.sqrt(st());E0(h,ft+Ft*(wt-ft),ut+Ft*(Pt-ut),vt+Ft*(bt-vt),v(st,.18,2.24),Tt*2.4,st()*6,v(st,.046,.085),he(st,2).multiplyScalar(v(st,.91,1.57)))}if(yt===1||yt===4)for(let Tt=0;Tt<5;Tt++)E0(d,wt,Pt,bt,J()*6,Tt*2.4,J()*6,v(J,.014,.025),new S0(.75,v(J,.059,.153),.034))}}};jt&&It(!1),Et&&It(!0);const Ut=(q,W=k)=>{const $=new Mn(q.map(([at,ct,et])=>{const[J,st]=dt(P0,at,ct);return new lt(J,et,st)})),B=$.getLength(),N=q.length*3,Q=10,V=new Fn($,N,1,Q),H=V.getAttribute("position"),Y=V.getAttribute("normal"),U=new lt;for(let at=0;at<=N;at++){const ct=at/N;$.getPointAt(ct,U);const et=$.getUtoTmapping(ct,ct*B)*(q.length-1),J=Math.min(q.length-2,Math.floor(et)),st=re.lerp(q[J][3],q[J+1][3],et-J);for(let O=0;O<=Q;O++){const tt=at*(Q+1)+O,ot=st*(1+.075*Math.sin(6*Math.PI*O/Q+3*ct));H.setXYZ(tt,U.x+ot*Y.getX(tt),U.y+ot*Y.getY(tt),U.z+ot*Y.getZ(tt))}}return W.push(V),$},Qt=[],k0=q=>Ut(q.map(([W,$,B,N])=>{const[Q,V]=U0(P0,u0+W,A0+$);return[Q,V,B,N]}),Qt);k0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const y0=[],R0=(q,W,$,B)=>{const N=new Ts(1,1),Q=N.getAttribute("position");for(let V=0;V<Q.count;V++){const H=Q.getX(V),Y=Q.getZ(V),U=Q.getY(V),at=B*(1+.08*Math.sin(5*H+3*Y+12*q)+.06*Math.cos(6*Y-4*U));Q.setXYZ(V,u0+q+H*at,$+U*at*1.25,A0+W+Y*at)}y0.push(N),p.push(N)};R0(.013,.014,1.605,.168);const m0=Kt(23422540);for(let q=0;q<7;q++){const W=q*2.4,$=Math.sin(W),B=Math.cos(W);q<3&&k0([[0,.006,.228,.028],[$*.075,B*.075,.119,.026],[$*.125,B*.125,.067,.009]]);const N=v(m0,1.17,1.39),Q=.321+.029*Math.sin(2*W+.51)-.1*Math.max(0,$*ue.cx+B*ue.cz-.55),V=$*Q+.042,H=B*Q+.064;k0([[.014,.01,.94+q*.015,.033],[$*.16,B*.16,1.033+q*.016,.021],[V,H,N,.008]]),R0(V,H,N+.086,.143+.012*Math.cos(3*W))}const pt=1.432,_t=new Ts(1,5).getAttribute("position");for(let q=0;q<_t.count;q++){const W=_t.getX(q),$=_t.getY(q),B=_t.getZ(q),N=.493+.027*Math.sin(10*W+4*B)+.022*Math.cos(13*B-7*$)-.063*$,Q=Math.max(.459*$,-.28+.067*$);_t.setXYZ(q,u0+.061+W*N,pt+Q,A0+.088+B*N)}const Gt=new Ms,Vt=new lt,f0=new lt,Z0=Math.min(1,Math.sqrt(.5/P)),be=new lt,Wt=new lt;for(let q=0;q<Math.round(650*P);q++){const W=3*Math.floor(m0()*_t.count/3);be.fromBufferAttribute(_t,W).lerp(Wt.fromBufferAttribute(_t,W+1),m0()),be.lerp(Wt.fromBufferAttribute(_t,W+2),1-Math.sqrt(m0()));const $=Math.atan2(be.x-u0,be.z-A0),B=Math.acos(re.clamp((be.y-pt)/.48,-1,1)),N=be.clone().add(new lt(be.x-u0,be.y-pt,be.z-A0).normalize().multiplyScalar(v(m0,.044,.103))),Q=.6*Math.max(0,(N.x-u0)*ue.cx+(N.z-A0)*ue.cz-.21);N.x-=Q*ue.cx,N.z-=Q*ue.cz;let V=1/0;for(const U of y0){const at=U.getAttribute("position");for(let ct=0;ct<at.count;ct+=3){Gt.setFromAttributeAndIndices(at,ct,ct+1,ct+2).closestPointToPoint(N,Vt);const et=Vt.distanceToSquared(N);et<V&&(V=et,f0.copy(Vt))}}N.sub(f0).clampLength(0,.196).add(f0),E(f0.x,f0.y,f0.z,N.x,N.y,N.z,.0035,.0016,Qt);const H=m0()<.16,Y=v(m0,.68,1.25);for(let U=0;U<4;U++){Wt.lerpVectors(f0,N,.37+.21*U);const at=he(m0,2).multiplyScalar(Y*(.56+U*.105));at.r*=1.46,at.b*=1.64,H&&U>=2?at.setRGB(.225,.063,.037).multiplyScalar(Y):U===3&&m0()<.21&&at.multiplyScalar(1.64),E0(h,Wt.x,Wt.y,Wt.z,B*.46+v(m0,-.36,.35),$+(U%2?1:-1)*v(m0,.45,1.37),v(m0,-.8,.8),v(m0,.068,.106)*Z0,at)}}const e0=Kt(2538),s0=Kt(2456),o0=Kt(24581),Zt=Kt(24582),x0=(q,W,$)=>{const B=q+v(o0,-.026,.026),N=W?-2.522+v(s0,-.01,.01):(Math.abs(B)<.62?-3.207:-3.155)+v(o0,-.009,.011),[Q,V]=dt(P0,N+.009*B,B),H=W?v(e0,.158,.177):v(e0,.135,.235),Y=W?H*$:.053+.086*$;E(Q,0,V,Q,Y,V,.012,.006,k);const U=W?u:h,at=U.mats.length,ct=W?.58:.4,et=W?.89:.84;D(Q,H,V,W?v(s0,.146,.162):.17,W?91:48,1,U,.048,void 0,e0);const J=Math.atan2(P0.az,P0.ax);p[p.length-1].translate(-Q,-H,-V).rotateY(J).scale(ct,W?$*.87:.34,et).rotateY(-J).translate(Q,Y,V);const st=[];for(const tt of[-1,1]){const ot=new lt(Q,Y*v(o0,.54,.81),V),ft=Math.min(v(o0,.131,.178),2.48-tt*B),vt=(mt,wt,bt)=>new lt(Q+mt*P0.ax+tt*wt*P0.cx,bt,V+mt*P0.az+tt*wt*P0.cz),ut=vt(W?.058+tt*.015:tt*.023,ft*.53,Y*v(o0,1.02,1.35)),yt=vt(W?.046:tt*.017,ft,Y*v(o0,1.14,1.52));for(const mt of[new xi(ot,ut),new xi(ut,yt)]){const{start:wt,end:bt}=mt;E(wt.x,wt.y,wt.z,bt.x,bt.y,bt.z,wt===ot?.005:.003,wt===ot?.003:.0013,k),st.push(mt)}}const O=new lt;for(let tt=at;tt<U.mats.length;tt++){const ot=U.mats[tt],ft=tt-at;ft%9===8?O.set(Q,Y*v(Zt,.76,1),V):st[ft%4].at(v(Zt,.08,1),O),ot.setPosition(O);const vt=Math.min(W?1.03:1.2,O.y/.066);ot.scale(O.setScalar(vt));const ut=re.smoothstep(ot.elements[13],Y*.65,Y*1.28);U.cols[tt].multiplyScalar(.57+.82*ut),U.cols[tt].r*=1.21+.55*ut}};for(let q=0;q<22;q++){const W=2.39-q*.226+v(s0,-.016,.016),$=re.smoothstep(Math.abs(W),.54,1.64);x0(W,!0,v(s0,.15,.34)+.42*$),x0(W,!1,v(s0,.28,.62))}const M0=Kt(22032),v0=Kt(25381),F0=new lt;for(const[q,W,$]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[B,N]=dt(P0,v(M0,-2.955,-2.84),.36+(W-.36)*.36),[Q,V]=dt(P0,q,W);E(B,0,N,Q,$,V,.014,.003,k);for(let H=0;H<6;H++){const Y=.38+H*.101,U=new lt(B+(Q-B)*Y,$*Y,N+(V-N)*Y),at=v(M0,-.115,.095),ct=(H%2?-1:1)*v(M0,.085,.19),et=U.clone().add(new lt(at*P0.ax+ct*P0.cx,v(M0,.075,.185),at*P0.az+ct*P0.cz));E(U.x,U.y,U.z,et.x,et.y,et.z,.004,.0015,k);for(let J=0;J<Math.round(52*P);J++){F0.lerpVectors(U,et,v(v0,.17,1));const st=he(v0,2).multiplyScalar(v(v0,.53,1.14));st.b*=1.29,E0(h,F0.x,F0.y,F0.z,v(v0,.35,2.18),J*2.4+H,v(v0,-.65,.65),v(v0,.046,.093),st)}}}{((B,N,Q,V,H)=>{for(let Y=0;Y<H*P;Y++){const U=y()*N,ct=(y()<.5?-1:1)*(Q-.03-Math.pow(y(),3)*.4),et=B.ox+B.ax*U+B.cx*ct,J=B.oz+B.az*U+B.cz*ct;y()<.62?E0(b,et,V+.006,J,-Math.PI/2+v(y,-.45,.45),y()*6.3,v(y,-.3,.3),v(y,.04,.065),fs(y).multiplyScalar(v(y,.85,1.25))):E0(x,et,V+.012,J,-Math.PI/2+v(y,-.6,.6),y()*6.3,v(y,-.6,.6),v(y,.07,.11),new S0(v(y,.42,.58),v(y,.28,.38),v(y,.1,.16)))}})(xo,ns,to,Fe,64);const W=Kt(60613);((B,N,Q,V,H,Y)=>{for(let U=0;U<Y;U++){const at=v(W,N,Q),et=(U%2===0?-1:1)*(V-v(W,.28,.8)),J=Math.round(v(W,7,15));for(let st=0;st<J;st++){const O=Math.pow(W(),.7)*v(W,.16,.32),tt=W()*Math.PI*2,ot=at+Math.cos(tt)*O*1.6,ft=Math.max(-V+.22,Math.min(V-.22,et+Math.sin(tt)*O)),vt=B.ox+B.ax*ot+B.cx*ft,ut=B.oz+B.az*ot+B.cz*ft;if(W()<.72)E0(b,vt,H+.006+st*4e-4,ut,-Math.PI/2+v(W,-.3,.3),W()*6.3,v(W,-.25,.25),v(W,.075,.11),fs(W).multiplyScalar(v(W,1,1.3)));else{const mt=W()<.5?new S0(v(W,.5,.62),v(W,.33,.42),v(W,.1,.15)):new S0(v(W,.32,.42),v(W,.2,.26),v(W,.08,.12));E0(x,vt,H+.02,ut,-Math.PI/2+v(W,-.7,.7),W()*6.3,v(W,-.9,.9),v(W,.11,.16),mt)}}}})(xo,1,ns-.3,to,Fe,3)}const g0=[],i0=()=>{if(!g0.length)return;const q=Kt(31702974),W=new lt,$=Math.atan2(-W0.ax,-W0.az);for(let B=0;B<Math.round(1888*P);B++){const[N,Q]=g0[B%g0.length];W.lerpVectors(N,Q,v(q,.06,1));const[V,H]=U0(W0,W.x,W.z),Y=Math.min(.79+V,-.18-V,-H-.97),U=Math.min(v(q,.122,.202),.83*Y),at=(q()<.21?new S0(.117,.17,.072):new S0(.057,.094,.053)).multiplyScalar(v(q,.72,1.56)),ct=$+v(q,-1.3,1.3);js.set(v(q,.92,2.97),ct,v(q,-1.06,1.06),"YXZ"),$o.set(U*v(q,1.46,1.87),U,U),h.add(ko.compose(W,Bs.setFromEuler(js),$o),at)}},C0=(q,W,$)=>{const B=q<0,N=Kt(B?2363:2974),Q=Kt(B?29742363:23632974),V=(at,ct,et)=>{const[J,st]=dt(W0,at,q*ct);return new lt(J,et,st)},H=[],Y=(at,ct,et,J=0)=>{E(at.x,at.y,at.z,ct.x,ct.y,ct.z,et,et*.72);for(let st=0;st<J;st++){const O=at.clone().lerp(ct,(st+v(N,.27,.99))/J),[tt,ot]=U0(W0,O.x,O.z),ft=tt>.301,vt=ot*q<1.048,ut=ot*q+v(N,vt?-.185:-.121,.132),yt=!B&&O.y<2.64&&!vt?Math.max(1.159,ut):ut,mt=tt+v(N,-.087,.104),wt=ft?O.y-v(N,.05,.151):vt?Math.max(Eo.gateway.top+.155-.145*(yt/.98)**2,O.y+v(N,.036,.104)+.065*Math.sin(8*ot)**4):O.y+v(N,-.108,.143),bt=V(ft?v(N,.32,.383):!B&&yt>1.19?Math.min(mt,-.03):mt,yt,wt);E(O.x,O.y,O.z,bt.x,bt.y,bt.z,.0034,.0014),H.push([O,bt,N()<.4&&bt.y>2.25])}return ct};if(B){const at=Y(V(-.198,1.74,0),V(-.202,1.81,.52),.043),ct=Y(at,V(-.216,1.762,.937),.031),et=Y(ct,V(-.213,1.32,1.32),.021),J=Y(et,V(-.223,1.22,1.87),.013),st=Y(J,V(-.152,1.31,2.285),.011),O=Y(ct,V(-.224,1.914,1.56),.022),tt=Y(O,V(-.205,1.745,2.285),.013),ot=Kt(31702363),ft=(Pt,Tt,Ft)=>{const Dt=Y(Pt,V(v(ot,-.509,-.431),Tt,Ft),.011);for(let At=0;At<8;At++){const Ct=At*2.4+ot(),n0=V(v(ot,-.611,-.376),Math.max(1.089,Tt+v(ot,.184,.342)*Math.cos(Ct)),Ft+v(ot,.174,.331)*Math.sin(Ct)),Xt=Pt.clone().lerp(Dt,v(ot,.71,1));g0.push([Xt,Y(Xt,n0,.005)])}};ft(et,1.41,1.597),ft(J,1.306,1.911),ft(st,1.772,2.134),ft(tt,2.254,2.112),ft(O,1.858,1.711),ft(O,2.276,1.473),ft(O,2.649,1.884),ft(ct,2.115,1.034);const vt=Y(at,V(-.291,2.11,.753),.023),ut=Y(vt,V(-.32,2.387,1.052),.015),yt=Y(ut,V(-.244,2.566,1.665),.011);ft(ut,2.37,1.085),ft(yt,2.535,1.637),ft(tt,2.034,1.927),ft(et,1.706,1.551),Y(tt,V(.05,1.376,2.37),.009,8),Y(tt,V(.13,2.153,2.28),.008,7);const mt=Y(st,V(.064,1.128,2.62),.01,6),wt=Y(mt,V(.241,1.462,2.435),.008,6);Y(wt,V(.277,1.124,2.205),.006,7),Y(mt,V(-.021,1.345,2.712),.007,5);let bt=mt;for(const Pt of[.932,.745,.556,.367,.178,-.011,-.2]){const Tt=Eo.gateway.top+.08-.145*(Pt/.98)**2;bt=Y(bt,V(.187+.012*Math.sin(Pt*6),Pt,Tt+.009),.009,3),Pt===.745&&Y(bt,V(.383,.619,2.629),.004,3)}}else{const at=Y(V(-.191,1.43,0),V(-.192,1.356,.72),.023),ct=Y(at,V(-.193,1.536,1.53),.018),et=Y(ct,V(-.22,1.295,2.231),.013),J=Y(et,V(.005,1.16,2.555),.011,8);Y(J,V(.091,1.167,2.353),.008,5),Y(J,V(.015,1.576,2.68),.009,6);const st=Y(J,V(.176,.924,2.516),.007,2),O=Y(st,V(.197,.705,2.567),.006,3);Y(O,V(.337,.34,2.65),.005,2),Y(et,V(-.122,1.77,2.448),.008,6),Y(et,V(.025,1.181,2.289),.007,6)}const U=new lt;for(let at=0;at<W;at++){const[ct,et]=H[at%H.length];U.lerpVectors(ct,et,v(Q,.195,1));const J=he(Q,at%5?1:2).multiplyScalar(v(Q,.62,1.28)),[st,O]=U0(W0,U.x,U.z),tt=Math.abs(O)<1.106&&st<.329,ot=tt?v(Q,.66,1.257):v(Q,.45,2.67);E0(h,U.x,U.y,U.z,ot,at*2.4,v(Q,-.39,.39),v(Q,.059,tt?.105:.128),J)}for(let at=0;at<$;at++){const[ct,et,J]=H[at%H.length],st=J&&Q()<(B?.67:.48);U.lerpVectors(ct,et,v(Q,st?.78:.68,1));const O=st?new S0(v(Q,.26,.55),v(Q,.012,.04),v(Q,.17,.38)):he(Q,1).multiplyScalar(v(Q,.44,1));E0(m,U.x,U.y,U.z,Q()*6,Q()*6,Q()*6,v(Q,.021,st?.043:.05),O)}},se=[],me=[];for(const q of o.climbers){const W=q.q[0]-q.p[0],$=q.q[1]-q.p[1],B=Math.hypot(W,$);if(B<1)continue;const N=W/B,Q=$/B,[V,H]=Es(...q.p),Y=V>29&&V<29.6&&H<-1.7&&H>-2.1,U=q.p[0]===-184.28&&q.p[1]===9.32&&q.q[0]===-187.71&&q.q[1]===11.38;if(q.shadeHost){const Tt=Oo.climbers.find(G0=>G0.id==="np-bougainvillea-3"),[Ft,Dt]=Tt.at,At=(G0,j0,z0)=>new lt(Ft+N*G0+q.n[0]*z0,j0,Dt+Q*G0+q.n[1]*z0),Ct=(G0,j0,z0)=>E(G0.x,G0.y,G0.z,j0.x,j0.y,j0.z,z0,.8*z0),n0=Kt(42205),Xt=Kt(42204);let b0=At(0,Qa-.05,.08);const Y0=At(-.04,1.04,.41);Ct(b0,Y0,.039),b0=Y0;const d0=Tt.from,q0=19;for(let G0=0;G0<=q0;G0++){const j0=G0/q0,z0=d0+j0*(Tt.height-d0-.19),O0=At(.102*Math.sin(9*j0),z0,.425+.028*Math.sin(19*j0));Ct(b0,O0,.037-.027*j0),b0=O0;for(const ve of[-1,1]){const X0=re.smoothstep(z0,3.69,4.15),H0=ve<0?.52:.58,N0=re.lerp(H0,Tt.spread*.5-.11,X0),ce=v(n0,-.12,.18),B0=At(ve*v(n0,.04,N0*.57),z0+ce,.49);Ct(O0,B0,.012);const pe=z0>3.7?.63:.23;for(let ge=0;ge<7;ge++){const ee=Math.min(.14+X0*.15,Tt.height-z0-.03),xe=At(ve*v(n0,.02,N0),z0+v(n0,-.21,ee),v(n0,.49,.8));Ct(B0,xe,.005);const ze=n0()<pe;for(let Re=0;Re<Math.ceil(14*P);Re++){const je=Re%4===0?O0.clone().lerp(B0,Xt()):B0.clone().lerp(xe,Xt());E0(h,je.x,je.y,je.z,Xt()*6,Re*2.4,Xt()*6,v(Xt,.082,.152),he(Xt,1)),ze&&Re%2===0&&(je.lerp(xe,v(Xt,.72,.97)),E0(m,je.x,je.y,je.z,Xt()*6,Re*2.4,Xt()*6,v(Xt,.041,.069),fs(Xt)))}}}}}const at=q.p[0]===-165.46&&q.p[1]===31.77||q.p[0]===-169.17&&q.p[1]===34.08||q.p[0]===-173.11&&q.p[1]===35.51,ct=q.shadeHost||U||at||V>8&&V<26.1&&Math.abs(H)<2.3||Y?Ht():void 0,[et,J]=U0(P0,...q.p),st=Math.hypot(et+3.384,J-2.459)<.05&&Math.abs(B-17.1)<.05&&Math.abs(q.top-1.95)<.01,[O,tt]=U0(So,...q.p),ot=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,[ft,vt]=U0(ue,...q.p),ut=Math.abs(ft+8.048)<.01&&Math.abs(vt+1.904)<.01&&Math.abs(B-6)<.01,[yt,mt]=U0(K0,...q.p),wt=Math.abs(yt+15.2)<.06&&Math.abs(B-4.664)<.02,bt=(wt||Math.abs(yt+10.57)<.05&&Math.abs(B-4.5)<.01)&&mt>1.8&&mt<2.3&&q.base===void 0,Pt=Math.max(1,Math.floor(B/3.2));for(let Tt=0;Tt<Pt;Tt++){const Ft=a()>.8&&q.base===void 0;if(Ft&&!ut&&!bt)continue;const At=Ft?bt?wt?2.649977:2.82019:3.48:(Tt+.5)*(B/Pt)+(q.base===void 0?v(a,-.6,.6):0),Ct=Ft?0:q.base===void 0?v(a,1.4,2.6):B,n0=q.p[0]+N*(q.stemAt??At)+q.n[0]*.12,Xt=q.p[1]+Q*(q.stemAt??At)+q.n[1]*.12;if(n(n0,Xt,.05))continue;const b0=st&&Tt===0?Ht():void 0,Y0=q.top===2.42&&q.base===1.65&&Math.abs(U0(W0,...q.p)[0]-.16)<.001,d0=h.mats.length,q0=m.mats.length,G0=Y0?jo([M,h.mats,h.cols,m.mats,m.cols]):void 0,j0=bt?jo([M,h.mats,h.cols,m.mats,m.cols]):void 0,z0=0;E(n0-q.n[0]*.06,z0,Xt-q.n[1]*.06,n0-q.n[0]*.04,q.top*.7,Xt-q.n[1]*.04,.045,.028);const O0=ut?jo([M,h.mats,h.cols,m.mats,m.cols]):void 0;for(let X0=0;!Ft&&X0<2;X0++){const H0=v(a,-.5,.5);a(),E(n0-q.n[0]*.04,q.top*.45,Xt-q.n[1]*.04,n0+N*H0-q.n[0]*.03,q.top-v(a,.3,.6),Xt+Q*H0-q.n[1]*.03,.018,.01)}const ve=Math.round(Ct*62*P);for(let X0=0;X0<ve;X0++){const H0=v(a,-.5,.5)*Ct,N0=Math.pow(a(),.7),ce=q.top+.2-N0*(q.base===void 0?Math.min(2.4,q.top*.85):q.top-q.base)*(.55+.45*Math.cos(H0*1.4));if(ce<.25)continue;const B0=.08+v(a,0,.3)*(1-N0*.6)+(ce>q.top-.25?v(a,-.35,.05):0),pe=v(a,.14,.26),ge=a(),ee=Math.round(v(a,14,26)),xe=fs(a);ge<.25&&xe.setRGB(v(a,.42,.55),v(a,.01,.03),v(a,.08,.14));for(let ze=0;ze<ee+14;ze++){const Re=v(a,-1,1)*pe,je=v(a,-1,.6)*pe,Je=v(a,-.4,1)*pe,To=q.p[0]+N*(At+H0+Re)+q.n[0]*(B0+Je),zo=ce+je,No=q.p[1]+Q*(At+H0+Re)+q.n[1]*(B0+Je);if(zo<.15||n(To,No,-.05)&&zo<2)continue;const os=ot&&U0(So,To,No)[0]<1.99?jo([h.mats,h.cols,m.mats,m.cols]):void 0;if(ze<ee){const Un=xe.clone().multiplyScalar(v(a,.8,1.15));E0(m,To,zo,No,a()*6,a()*6,a()*6,v(a,.045,.07),Un)}else E0(h,To,zo,No,a()*6,a()*6,a()*6,v(a,.08,.12),he(a,1));os==null||os()}}if(j0){const X0=Ft?wt?910:1036:h.mats.length-d0,H0=Ft?wt?1329:1464:m.mats.length-q0;j0();const N0=Kt(wt?24612455:24552800),ce=(ze,Re,je)=>new lt(q.p[0]+N*ze+q.n[0]*je,Re,q.p[1]+Q*ze+q.n[1]*je),B0=(ze,Re,je)=>E(ze.x,ze.y,ze.z,Re.x,Re.y,Re.z,je,.56*je),pe=ce(At,-.01,.103),ge=ce(At,.91,.142);B0(pe,ge,.033);const ee=[];for(const[ze,Re]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const je=Re+(wt?.93+.42*ze:0),Je=ce(At+ze*.38,je*.79,.175);B0(ge,Je,.014);const To=ce(At+ze,je,v(N0,.19,.27));B0(Je,To,.009);for(let zo=0;zo<12;zo++){const No=Je.clone().lerp(To,.08+zo/12),os=No.clone().addScaledVector(new lt(N,0,Q),v(N0,-.18,.18)).addScaledVector(new lt(q.n[0],0,q.n[1]),v(N0,.015,.16));os.y+=v(N0,-.205,.12),B0(No,os,.0035),ee.push([No,os])}}const xe=()=>{const ze=new lt;for(let Re=0;Re<X0+H0;Re++){const je=Re>=X0,[Je,To]=ee[Re%ee.length];ze.lerpVectors(Je,To,v(N0,je?.71:.06,1));const zo=je?fs(N0).multiplyScalar(v(N0,.36,.83)):he(N0,1).multiplyScalar(v(N0,.66,1.04));je&&(zo.g*=.6),E0(je?m:h,ze.x,ze.y,ze.z,N0()*6.28,N0()*6.28,N0()*6.28,je?v(N0,.022,.044):v(N0,.082,.124),zo)}};Ft?se.push(xe):xe()}if(G0){const X0=h.mats.length-d0,H0=m.mats.length-q0;G0(),C0(Math.sign(U0(W0,...q.p)[1]),X0,H0)}if(O0){O0();const X0=Kt(24642265),H0=Kt(25392196),N0=(ee,xe,ze)=>new lt(n0+N*ee+q.n[0]*(ze-.12),xe,Xt+Q*ee+q.n[1]*(ze-.12)),ce=(ee,xe,ze,Re)=>E(ee.x,ee.y,ee.z,xe.x,xe.y,xe.z,ze,Re),B0=N0(0,q.top*.7,.08),pe=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],ge=new lt;for(const ee of pe){let xe=B0;for(const[ze,[Re,je]]of ee.entries()){const Je=N0(Re,je,v(X0,.16,.24));ce(xe,Je,.015-.002*ze,.013-.002*ze);const To=ze===0?4:7;for(let zo=0;zo<To;zo++){const No=xe.clone().lerp(Je,(zo+.5)/To),os=N0(Re+v(X0,-.165,.173),je+v(X0,-.155,.128),v(X0,.25,.46));ce(No,os,.004,.0017);const Un=X0()<(je>1.66?.42:.14),O1=Math.round(28*P);for(let On=0;On<O1;On++){ge.lerpVectors(No,os,Math.sqrt((On+H0())/O1));const Il=he(H0,H0()<.37?2:1).multiplyScalar(v(H0,.72,1.48));E0(h,ge.x,ge.y,ge.z,v(H0,.38,2.62),On*2.4,H0()*6.28,v(H0,.058,.11),Il)}if(Un)for(let On=0;On<Math.round(8*P);On++)ge.lerpVectors(No,os,v(H0,.72,1)),E0(m,ge.x,ge.y,ge.z,H0()*6,H0()*6,H0()*6,v(H0,.028,.054),new S0(v(H0,.65,.94),v(H0,.045,.137),.027))}xe=Je}}}if(!Ft){for(const X0 of[1.2,2,2.8]){if(ut||j0||q.base!==void 0||X0>q.top-.15||X0<z0+.3)continue;const H0=q.p[0]+N*At+q.n[0]*.035,N0=q.p[1]+Q*At+q.n[1]*.035;S.obox(H0,N0,N,Q,Ct+.4,.008,X0-.004,X0+.004)}b0==null||b0(),G.push({x:n0,z:Xt,kind:"cicada"})}}if(st){const Tt=Kt(2203),Ft=Kt(22033),Dt=Math.atan2(q.n[0],q.n[1]),At=(Ct,n0,Xt,b0=!1)=>{const Y0=Ut(Ct.map(([q0,G0],j0)=>{const[z0,O0]=U0(P0,q.p[0]+N*q0+q.n[0]*.094,q.p[1]+Q*q0+q.n[1]*.094);return[z0,O0,G0,n0*.79**j0]})),d0=Ct[0][0]>2.5;for(let q0=Xt;q0<Ct.length;q0++)for(let G0=0;G0<4;G0++){const j0=Y0.getPoint((q0-1+(G0+.85)/4)/(Ct.length-1)),z0=(G0%2?-1:1)*v(Ft,.041,.133),O0=v(Ft,.014,.06),ve=j0.clone().add(new lt(N*z0+q.n[0]*O0,v(Ft,-.17,.08),Q*z0+q.n[1]*O0));E(j0.x,j0.y,j0.z,ve.x,ve.y,ve.z,.005,.0018,k);for(let X0=0;X0<Math.round(17*P);X0++){const{x:H0,y:N0,z:ce}=j0.clone().lerp(ve,Tt());b0&&X0%5===0&&E0(m,H0,N0,ce,Tt()*6,Tt()*6,Tt()*6,.051,fs(Tt));const B0=X0%3?2.68:.42;E0(h,H0,N0,ce,B0+v(Tt,-.24,.24),Dt+v(Tt,-.42,.42),v(Tt,-1.18,1.18),v(Tt,.094,d0?.188:.158),he(Tt,1).multiplyScalar(v(Tt,.21,d0?.57:.76)))}}};At([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),At([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),At([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),At([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),At([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),At([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),At([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),At([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),At([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),At([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),At([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),At([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(ct==null||ct(),U)for(const Tt of[1,-1]){const Ft=Tt<0,Dt=Ft?"np-bougainvillea-1":"np-bougainvillea-2",At=Oo.climbers.find(j0=>j0.id===Dt),[Ct,n0]=At.at,Xt=Kt(un(Dt)),b0=Kt(un(Dt+"-leaves")),Y0=(j0,z0,O0)=>new lt(Ct+N*Tt*j0+q.n[0]*O0,z0,n0+Q*Tt*j0+q.n[1]*O0),d0=(j0,z0,O0)=>E(j0.x,j0.y,j0.z,z0.x,z0.y,z0.z,O0,.78*O0);let q0=Y0(0,Uo-.04,.108);const G0=22;for(let j0=0;j0<G0;j0++){const z0=.58+(At.height-.72)*j0/(G0-1);if(z0<Uo+.32)continue;const O0=z0>2.67&&z0<3.98,ve=O0?(Ft?.024:-.114)+.018*Math.sin(j0*1.44):.095+.05*Math.sin(j0*.81),X0=Y0(ve,z0,.12+.02*Math.cos(j0));if(d0(q0,X0,.038-.025*j0/G0),q0=X0,O0){me.push({joint:X0,side:Tt,node:Y0});continue}const H0=z0>3.98,N0=H0?Ft?.98:.85:.52,ce=Y0(v(Xt,.08,N0*.67),z0+.05,H0?.35:.28);d0(X0,ce,.011);const B0=z0>(Ft?3.9:3.1)||z0>1.7&&Xt()<.19;for(let pe=0;pe<(H0?28:14);pe++){const ge=Y0(v(Xt,.03,N0),z0+v(Xt,-.17,H0?.23:.14),H0?v(Xt,.46,.82):v(Xt,.32,.67));d0(ce,ge,.004);for(let ee=0;ee<Math.ceil(10*P);ee++){const xe=ce.clone().lerp(ge,b0());if(E0(h,xe.x,xe.y,xe.z,b0()*6,b0()*6,b0()*6,v(b0,.075,.124),he(b0,1)),B0&&ee%2===0){const ze=ce.clone().lerp(ge,v(b0,.72,1));E0(m,ze.x,ze.y,ze.z,b0()*6,b0()*6,b0()*6,v(b0,.044,.061),fs(b0))}}}}}}const we=(q,W,$,B,N,Q=!1)=>{const V=q===-168.46&&W===11.7&&!yc(q,W);if(!V&&n(q,W,.3))return;const H=Kt(Math.round(q*1009+W*1709)),Y=Kt(Math.round(W*1777+q*379)),U=new lt(q+v(H,-.14,.14),$*.49,W+v(H,-.14,.14));Q&&(U.y=2.69);const at=q===-193.2&&W===20.6?Uo-.04:Q||V?-.02:0;E(q,at,W,U.x,U.y,U.z,.16,.11);const ct=N?6:5;for(let et=0;et<=ct;et++){const J=et*2*Math.PI/ct+v(H,-.25,.25),st=et===ct?0:B*v(H,.36,.52),O=new lt(q+Math.cos(J)*st,$*(et===ct?.87:v(H,.65,.78)),W+Math.sin(J)*st);if(Q&&et<ct){const[,tt]=U0(ue,O.x,O.z),ot=re.smoothstep(tt,-2.12,-1.34);O.y+=ot*(.285+.033*Math.sin(3.7*J)),O.x-=.11*ot*ue.cx,O.z-=.11*ot*ue.cz}E(U.x,U.y,U.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const ot=J+tt*2.4,ft=B*v(H,.11,.27),vt=O.clone().add(new lt(ft*Math.cos(ot),B*v(H,-.025,.21),ft*Math.sin(ot)));E(O.x,O.y,O.z,vt.x,vt.y,vt.z,.034,.012);const ut=B*v(H,.14,.21),yt=Q&&et<ct?.68+.055*Math.sin(ot*3.7):.82;R(vt.x,vt.y,vt.z,ut*yt,.84);for(let mt=0;mt<18;mt++){const wt=mt*2.4+ot,bt=(mt+.5)/9-1,Pt=Math.sqrt(1-bt*bt),Tt=new lt(Math.cos(wt)*Pt,bt*.84,Math.sin(wt)*Pt).multiplyScalar(ut);Q&&et<ct&&(Tt.multiplyScalar(.93+.1*Math.cos(7*wt)),Tt.y+=ut*.09);const Ft=vt.clone().addScaledVector(Tt,.53),Dt=vt.clone().add(Tt);E(vt.x,vt.y,vt.z,Dt.x,Dt.y,Dt.z,.011,.004);for(let At=0;At<Math.ceil(6+6*P);At++){const Ct=Dt.clone().lerp(Ft,Y()*.42);E0(h,Ct.x,Ct.y,Ct.z,v(Y,.55,2.25),Math.PI/2-wt+v(Y,-1.35,1.35),v(Y,-.75,.75),v(Y,.1,.18),he(Y,tt%3===0?2:0))}}}}return I.push({x:q,z:W,r:.3}),G.push({x:q,z:W,kind:"cicada"}),U},D0=(q,W,$)=>{const B=q+v(a,-.4,.4),N=W+v(a,-.4,.4);E(q,0,W,B,$,N,.26,.2,A),E(B,$-.6,N,B,$+.15,N,.3,.34,A);const Q=26;for(let V=0;V<Q;V++){const H=V%3===0,Y=H?v(a,.35,.75):v(a,-.45,.1),U=V*2.399+a()*.25;E0(i,B,$+(H?.12:0),N,Y,U,v(a,-.15,.15),(H?.75:1)*v(a,.9,1.15),he(a,2))}I.push({x:q,z:W,r:.35})},Ot=(q,W,$)=>{E(q,0,W,q,$*.3,W,.12,.1);const B=new Ro(.06,.5,$-.7,10,6),N=B.getAttribute("position");for(let V=0;V<N.count;V++){const H=N.getY(V)/($-.7)+.5,Y=Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*.5+.04,U=Math.atan2(N.getZ(V),N.getX(V)),at=Y*(.9+.15*Math.sin(U*5+H*9));N.setXYZ(V,Math.cos(U)*at,N.getY(V),Math.sin(U)*at)}B.computeVertexNormals(),B.translate(q,.7+($-.7)/2,W),p.push(B);const Q=Math.round(1700*P);for(let V=0;V<Q;V++){const H=a(),Y=.6+H*($-.6),U=.55*Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,at=a()*Math.PI*2;E0(u,q+Math.cos(at)*U,Y,W+Math.sin(at)*U,v(a,-1.2,0),at+Math.PI/2,v(a,-.5,.5),v(a,.13,.18),he(a,1))}},[t0,p0]=dt(P0,-2.93,-.24);if(!n(t0,p0,.3)){const q=Kt(22031),W=U=>{const at=Ut(U),ct=k[k.length-1],{radialSegments:et,tubularSegments:J}=ct.parameters,st=ct.getAttribute("position"),O=st.count-et-1,tt=new Fo,ot=[];for(let ft=1;ft<et-1;ft++)ot.push(0,ft+1,ft);return tt.setFromPoints(Array.from({length:et},(ft,vt)=>new lt().fromBufferAttribute(st,O+vt))),tt.setIndex(ot),tt.computeVertexNormals(),k.push(tt),{limb:at,steps:J,tube:ct}},{tube:$}=W([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),B=$.getAttribute("position"),N=$.getAttribute("normal"),Q=$.getAttribute("uv");for(let U=0;U<B.count;U++){const at=B.getY(U),ct=N.getX(U),et=N.getZ(U),J=ct*P0.cx+et*P0.cz,st=ct*P0.ax+et*P0.az;if(Q.setXY(U,-2+.112*st,.112*J),at<=.01||at>=1.95)continue;const O=(ft,vt)=>1-re.smoothstep(Math.abs(at-ft),0,vt),tt=.025*O(.68,.66)-.017*O(1.42,.49),ot=.021*O(.11,.21)+.009*O(.79,.17)+(.009+.021*Math.max(0,st+.35*J))*O(1.26,.24)+.012*O(1.8,.15);B.setXYZ(U,B.getX(U)+ct*ot+P0.cx*tt,at,B.getZ(U)+et*ot+P0.cz*tt)}W([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),W([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),W([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),W([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const V=Kt(22034),H=new lt,Y=(U,at,ct)=>{const{limb:et,steps:J}=W([U,at,ct]),st=[];for(let tt=0;tt<11;tt++){const ot=et.getPointAt(1-Math.floor((10-tt)/2)/J),ft=tt*2.4+q(),vt=v(q,.083,.235),ut=ot.clone().add(new lt(vt*Math.sin(ft),v(q,-.08,.2),vt*Math.cos(ft)));E(ot.x,ot.y,ot.z,ut.x,ut.y,ut.z,.009,.003,k),st.push([ot,ut])}const O=Math.round(162*P)+Math.round(59*P);for(let tt=0;tt<O;tt++){const[ot,ft]=st[tt%st.length];H.lerpVectors(ot,ft,v(V,.56,1));const vt=Math.atan2(ft.x-ot.x,ft.z-ot.z)+2.4*Math.floor(tt/st.length),ut=re.smoothstep(H.y,2.58,3.32),yt=he(V,1).multiplyScalar(v(V,.24,.55)+.19*ut);yt.r*=1.1,yt.b*=1.94,E0(h,H.x,H.y,H.z,v(V,.9,2.67),vt,v(V,-.72,.72),v(V,.13,.222),yt)}};Y([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Y([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Y([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Y([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Y([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Y([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Y([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Y([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Y([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Y([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}we(-149.3,37,4.6,2.6,!0),we(-147.2,42.8,4.2,2.4,!0),we(-168.46,11.7,6,3.4,!1),we(-163,15.9,5.2,3,!1);{const $=25*Math.PI/180,B=(V,H,Y)=>new lt(-175.35+V*Math.cos($)+Y*Math.sin($),Qa+H,7-V*Math.sin($)+Y*Math.cos($)),N=(V,H=!1)=>{const Y=V.map(([yt,mt,wt])=>B(yt,mt,wt)),U=Y.length-1,at=24,ct=[],et=[],J=new lt,st=new lt(0,1,0),O=(yt,mt,wt,bt,Pt=!1)=>{const Tt=new lt(1,0,0).cross(mt).normalize(),Ft=mt.clone().cross(Tt),Dt=ct.length;for(let At=0;At<at;At++){const Ct=2*Math.PI*At/at,n0=Ct+.24*bt+.09*Math.sin(3*bt);J.copy(Ft).multiplyScalar(Math.cos(Ct)).addScaledVector(Tt,Math.sin(Ct));const Xt=Math.pow(.5+.5*Math.cos(7*n0+Math.sin(3*Ct)),4),b0=Math.hypot(2.65*Math.sin(.5*(Ct-1.25-.42*Math.sin(bt))),4.3*(bt-U*.62)),Y0=.16*(1-re.smoothstep(b0,.05,.59)),d0=.037*Math.sin(3*n0)+.023*Math.sin(5*n0+.8),q0=Pt?wt:wt*(.935+d0-.128*Xt-Y0);if(ct.push(yt.clone().addScaledVector(J,q0)),!Dt)continue;const G0=Dt+At,j0=Dt+(At+1)%at;et.push(G0-at,G0,j0,G0-at,j0,j0-at)}};for(let yt=0;yt<=U*6;yt++){const mt=yt/6,wt=Math.min(U-1,Math.floor(mt)),bt=Y[wt].clone().lerp(Y[wt+1],mt-wt),Pt=Y[wt+1].clone().sub(Y[wt]).normalize();yt===U*6?Pt.copy(st):wt>0&&yt%6===0&&Pt.add(Y[wt].clone().sub(Y[wt-1]).normalize()).normalize();const Tt=re.lerp(V[wt][3],V[wt+1][3],mt-wt);O(bt,Pt,Tt,mt)}const tt=Y[U],ot=V[U][3],ft=(yt,mt)=>O(tt.clone().addScaledVector(st,yt*ot),st,mt*ot,U+yt,!0);H?(ft(.45,.835),ft(.86,.49)):(ft(.38,.9),ft(.7,.71),ft(.77,.59),ft(.69,.49));const vt=new Fo().setFromPoints(ct);vt.setIndex(et),vt.computeVertexNormals(),M.push(vt);const ut=(yt,mt)=>{const wt=new Fo().setFromPoints(yt),bt=[];for(let Pt=1;Pt<at-1;Pt++)bt.push(0,mt?Pt:Pt+1,mt?Pt+1:Pt);return wt.setIndex(bt),wt.computeVertexNormals(),wt};M.push(ut(ct.slice(0,at),!0)),(H?M:Qt).push(ut(ct.slice(-at),!1))};N([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),N([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),N([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),N([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),N([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const Q=Kt(122205);for(const[V,H,Y,U]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const at=B(V,H,Y);for(let ct=0;ct<16;ct++){const et=ct*2.4;E0(h,at.x+U*.68*Math.cos(et),at.y+U*.68,at.z+U*.68*Math.sin(et),v(Q,.2,1.4),et,0,v(Q,.07,.14),he(Q,2))}}I.push({x:-175.35,z:7,r:.3}),G.push({x:-175.35,z:7,kind:"cicada"})}const le=we(-158.37,62.56,4,2.2,!0,!0);we(-139,47,5,3,!1),we(-166.5,79.7,4.2,2.4,!0);const J0=Ht();D0(-188.4,75.6,9),J0();for(const[q,W,$]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])D0(q,W,$);const ne=Ht();D0(-190,12,10),Ot(-187.5,22,9),Ot(-187,18,8.5),ne(),we(-193.2,20.6,5.7,3.6,!1);for(const[q,W,$]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ot(q,W,$);const ae=(q,W,$)=>{for(let N=0;N<34;N++){const Q=N/34,V=.15+Q*1.15,H=new S0(v(a,.1,.14),v(a,.2,.25),v(a,.15,.19));E0(f,q,.04,W,-V,N*2.399+a()*.2,0,$*(1.05-Q*.45)*v(a,.9,1.1),H)}I.push({x:q,z:W,r:.35*$+.2})},ke=(q,W,$=1)=>{for(let B=0;B<12;B++){const N=a()*6.3,Q=v(a,.1,.6);E(q,0,W,q+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,.012*$,.01*$),E0(f,q+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,-Q-.2,N,v(a,-.3,.3),v(a,.5,.75)*$,he(a,0))}for(let B=0;B<4;B++){const N=q+v(a,-.25,.25),Q=v(a,.85,1.1)*$,V=W+v(a,-.25,.25);E(q,0,W,N,Q,V,.009*$,.005*$),E0(d,N,Q,V,0,a()*6,1.4,.06,new S0(.8,.28,.03))}I.push({x:q,z:W,r:.4})},qe=Ht();D0(-169.9,11.6,5.4),qe();const Ie=Ht();D0(-169.7,28.4,4.3),Ie(),ke(-178.87,26.5,2.4),ke(-178.15,26.19,2.1);const ye=Ht();ke(-172.2,28.4),ye(),ae(-178,28.1,.75);const Xe=Ht();ae(-183.1,12.5,.9),Xe(),ae(-169.4,12.2,.7);const De=(q,W,$,B,N,Q,V=0,H=0)=>{const Y=Math.hypot($-q,B-W),U=($-q)/Y,at=(B-W)/Y,ct=new Xo(Y-V,N-.08,Q-.1);if(H>0){const J=ct.getAttribute("position");for(let st=0;st<J.count;st++)J.getX(st)<0&&J.setX(st,J.getX(st)+H)}ct.rotateY(-Math.atan2(at,U)),ct.translate((q+$-V*U)/2,(N-.08)/2,(W+B-V*at)/2),p.push(ct);const et=Math.round(Y*Q*260*P);for(let J=0;J<et;J++){const st=v(a,0,Y-V),O=a();let tt=v(a,-.5,.5)*Q,ot=v(a,.05,N);O<.4?ot=N+v(a,-.04,.02):tt=(O<.7?-.5:.5)*Q+v(a,-.03,.03);const ft=st<H?jo([u.mats,u.cols]):void 0;E0(u,q+U*st-at*tt,ot,W+at*st+U*tt,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.07*v(a,.8,1.2),he(a,1)),ft==null||ft()}for(let J=.3;J<Y-V;J+=.6)I.push({x:q+U*J,z:W+at*J,r:Q*.5+.05})};for(const[q,W,$]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const B=q<=.2?Ht(!0):void 0,N=q===3.1?4.75-q:0;De(...dt(ue,q,1.23),...dt(ue,W,1.23),$,.59,0,N);for(let Q=q+.28;Q<W;Q+=.47){const[V,H]=dt(ue,Q,1.11),Y=Q<q+N?Ht(!0):void 0;D(V,$-.1,H,.24,95,0,h,.072,{col:()=>new S0(.36,.45,.84),frac:.24,sc:d,size:.043}),Y==null||Y()}B==null||B()}{const q=Kt(22862540),W=new Xo(2,2,2,27,9,6).toNonIndexed(),$=W.getAttribute("position");for(let ut=0;ut<$.count;ut++){const yt=$.getX(ut),mt=$.getY(ut),wt=$.getZ(ut),bt=re.smoothstep(mt,.35,1),Pt=1-re.smoothstep(yt,-1,-.74),Tt=1.63+1.49*yt+Pt*(.093*wt*wt+.06*bt),Ft=re.smoothstep(Tt,2.02,3.1),Dt=1.29-.15*Pt+.044*Math.sin(Tt*5+wt)+.024*Math.cos(13*Tt-wt)-.047*wt*wt,At=re.lerp(Dt,1.46,Ft),Ct=mt===-1?-.01:.24+(At-.24)*(.5+.5*mt),n0=re.clamp(.235+.2*Tt,.425,.835),Xt=1-re.smoothstep(Ct-n0,.03,.35),b0=1.284+wt*(.235-.042*bt-.046*Pt)+.013*Math.sin(9*Tt+mt),Y0=re.lerp(b0,1.23+.245*wt,Ft),d0=re.lerp(Y0,.984+.009*Math.sin(13*Tt),Xt*Math.max(0,-wt)),[q0,G0]=dt(ue,Tt,d0);$.setXYZ(ut,q0,Ct,G0)}W.computeVertexNormals(),p.push(W);const B=new lt,N=new lt,Q=new lt,V=new lt,H=new lt,Y=new lt,U=new lt,at=new wo,ct=new lt,et=new lt,J=Kt(25402286),st=Kt(22862541),O=new Ms(B,N,Q);for(let ut=0;ut<$.count;ut+=3){B.fromBufferAttribute($,ut),N.fromBufferAttribute($,ut+1),Q.fromBufferAttribute($,ut+2),O.getNormal(V);const yt=-V.x*ue.cx-V.z*ue.cz,mt=-V.x*ue.ax-V.z*ue.az,wt=Math.max(.08,yt,mt*1.52,V.y*.55),bt=Math.floor(685*Math.sqrt(P)*O.getArea()*wt+q());for(let Pt=0;Pt<bt;Pt++){U.lerpVectors(B,N,q()).lerp(Q,1-Math.sqrt(q()));const[Tt,Ft]=U0(ue,U.x,U.z);if(U.y<Math.min(.87,Math.max(.45,.26+.2*Tt)))continue;Y.set(0,1,0),Math.abs(V.y)>.94&&Y.set(1,0,0),Y.cross(V).normalize().applyAxisAngle(V,J()*Math.PI);const Dt=re.smoothstep(U.y,.58,1.37),At=re.smoothstep(Tt,2.16,3.1),Ct=re.smoothstep(Tt,.31,2.95)*(.36+.64*Dt),n0=he(J,J()<.26+.55*Ct?2:1).multiplyScalar((v(J,.86,1.51)+.28*Dt)*(1+.19*Ct));n0.r*=1+.28*Dt+.21*Ct,n0.b*=1-.14*Dt-.17*Ct;for(const Xt of[-1,1]){H.copy(Y).multiplyScalar(Xt).addScaledVector(V,v(J,.27,.83)),H.y+=v(J,-.21,.16)+.25*Dt,H.normalize(),ct.crossVectors(H,V).normalize().applyAxisAngle(H,v(J,-.62,.62)),at.makeBasis(ct,H,et.crossVectors(ct,H));const b0=.89*(Ft-.921);at.scale(et.setScalar(Math.min(b0,v(J,.049-.01*At,.09-.025*At)))).setPosition(U),u.add(at,n0.clone().multiplyScalar(v(J,.79,1.18)))}if(U.y>1.01&&Ft<1.26&&st()<.031){const Xt=new S0(.35,.48,.91).multiplyScalar(v(st,.81,1.13));for(let b0=0;b0<4;b0++)E0(d,U.x,U.y,U.z,st()*6,b0*2.4,st()*6,v(st,.024,.043),Xt)}}}const tt=new Xo(2,2,2,20,9,5).toNonIndexed(),ot=tt.getAttribute("position");for(let ut=0;ut<ot.count;ut++){const yt=ot.getX(ut),mt=ot.getY(ut),wt=ot.getZ(ut),bt=4.033+.941*yt,Pt=re.smoothstep(bt,3.1,3.44),Tt=re.smoothstep(bt,3.77,4.38),Ft=Tt*Math.sin(Math.PI*re.clamp((bt-3.77)/1.31,0,1)),Dt=wt*wt*re.smoothstep(mt,.48,1),Ct=.588+(1.46+Pt*(.029+.019*Math.sin(bt*9+wt)-.043*Dt)+Ft*(.21-.109*Dt+.016*Math.cos(21*bt))-.588)*(.5+.5*mt),n0=re.smoothstep(Ct,.845,1.22),b0=1.23+(.245+Pt*(.009*Math.sin(bt*11+mt)-.046*Dt)+Ft*(.02-.08*mt*mt))*wt+Pt*(.042-.018*Tt)*(1-n0),[Y0,d0]=dt(ue,bt,b0);ot.setXYZ(ut,Y0,Ct,d0)}tt.computeVertexNormals(),p.push(tt);const ft=Kt(22862544),vt=Kt(22862555);for(let ut=0;ut<ot.count;ut+=3){O.setFromAttributeAndIndices(ot,ut,ut+1,ut+2),O.getNormal(V);const yt=-V.x*ue.cx-V.z*ue.cz,mt=Math.max(0,yt,V.y*.36),wt=Math.floor(1990*Math.sqrt(P)*O.getArea()*mt+ft());for(let bt=0;bt<wt;bt++){U.lerpVectors(B,N,ft()).lerp(Q,1-Math.sqrt(ft()));const[Pt,Tt]=U0(ue,U.x,U.z);if(U.y<.865)continue;const Ft=re.smoothstep(Pt,3.82,4.49),Dt=v(ft,.042,.067)+Ft*v(ft,.009,.032),At=Math.min(Dt,.88*(5.02-Pt),.88*(Tt-.922));if(At<.029)continue;Y.set(0,1,0),Math.abs(V.y)>.94&&Y.set(1,0,0),Y.cross(V).normalize().applyAxisAngle(V,ft()*6.28),H.copy(Y).addScaledVector(V,v(ft,.36,1.12)),H.y+=v(ft,-.17,.56),H.normalize(),ct.crossVectors(H,V).normalize().applyAxisAngle(H,v(ft,-.58,.58)),at.makeBasis(ct,H,et.crossVectors(ct,H)),at.scale(et.setScalar(At)).setPosition(U);const Ct=re.smoothstep(U.y,.86,1.45),n0=re.smoothstep(Pt+.055*Math.sin(18*U.y),4.13,4.97),Xt=he(ft,ft()<.81-.19*Ft?2:0);Xt.r*=1.31+.19*Ct-.09*Ft,Xt.b*=.78-.09*Ct+.12*Ft,Xt.multiplyScalar((v(ft,.94,1.82)+Ct*.42)*(.8+.2*Ct)*(1-.35*n0)),u.add(at,Xt),yt>.55&&vt()<Ft*(.13+.32*n0)*Ct&&(H.applyAxisAngle(V,v(vt,1.45,3.17)),ct.crossVectors(H,V).normalize(),at.makeBasis(ct,H,et.crossVectors(ct,H)),at.scale(et.setScalar(At*v(vt,.72,.98))).setPosition(U),u.add(at,Xt.multiplyScalar(v(vt,1.15,1.45))))}}}const Ne=Kt(31702363),Oe=[],_e=new bo(new Fo,t.leaves),Me=new bo(_e.geo,t.leaves),We=(q,W,$,B)=>{const N=Math.sin(17*q.x+11*q.y-6*q.z)*Math.cos(9*q.z+13*q.y),Q=re.smoothstep(.54*$-.46*N,.31,.91),V=B?new S0(.083,.117,.068):new S0(.068,.093,.045);return W?V.lerp(B?new S0(.222,.272,.108):new S0(.184,.213,.076),.49+.34*$+.15*N):(V.lerp(B?new S0(.135,.147,.071):new S0(.099,.102,.048),Q),$<.17&&V.multiplyScalar(.66)),V.multiplyScalar(.61+.74*$+.15*N)},po=q=>re.smoothstep(Math.sin(13*q.x-8*q.z+9*q.y)*Math.cos(12*q.y+7*q.z)+.41*Math.cos(24*q.z-15*q.x-17*q.y)+.24*Math.sin(38*q.y+27*q.x),.24,1.06),so=Kt(317016),Ze=Kt(316716),Co=Kt(317018),es=new bo(_e.geo,t.leaves),t1=(q,W,$,B,N=1)=>{const Q=(ct,et,J,st)=>{E(ct.x,ct.y,ct.z,et.x,et.y,et.z,J,st,k);const O=k[k.length-1].getAttribute("uv");for(let tt=0;tt<O.count;tt++)O.setX(tt,O.getX(tt)+2)},V=new lt(0,1,0).projectOnPlane(W).normalize().applyAxisAngle(W,v(B,-1.42,1.42)),H=q.clone().addScaledVector(V,N*v(B,.023,.057)).addScaledVector(W,N*v(B,.026,.043)),Y=N*v(so,.48,1.06),U=q.clone().lerp(H,v(so,.29,.73)).addScaledVector(W,N*v(so,-.007,.012));Q(q,U,.0048*Y,.0037*Y),Q(U,H,.0037*Y,.0029*Y);const at=B()<.5?-1:1;for(const ct of[at,-at]){const et=V.clone().applyAxisAngle(W,ct*v(B,.25,1.2)),J=H.clone().addScaledVector(et,N*v(B,.022,.052)).addScaledVector(W,N*v(B,.001,.014)),st=ct===at?H:U.clone().lerp(H,v(so,0,1));Q(st,J,.00275*Y,.0011*Y);const O=et.applyAxisAngle(W,ct*v(B,-.68,.92)).addScaledVector(W,v(B,.18,.66)).normalize(),tt=new lt().crossVectors(O,W).normalize().applyAxisAngle(O,v(B,-.61,.61)),ot=N*v(B,.032,.064);if(ko.makeBasis(tt,O,tt.clone().cross(O)).scale($o.set(ot*v(B,.78,1.19),ot,ot)).setPosition(J),Me.add(ko,We(J,B()<.31,B(),$)),so()<.74){const ft=st.clone().lerp(J,v(so,.14,.74)),vt=O.clone().applyAxisAngle(W,ct*v(so,.92,2.46)),ut=ft.clone().addScaledVector(vt,N*v(so,.004,.016));Q(ft,ut,.00155*Y,84e-5*Y),tt.crossVectors(vt,W).normalize().applyAxisAngle(vt,v(so,-1,1));const yt=N*v(so,.026,.056);ko.makeBasis(tt,vt,tt.clone().cross(vt)).scale($o.set(yt*v(so,.79,1.35),yt,yt)).setPosition(ut),Me.add(ko,We(ut,so()<.23,so(),$).multiplyScalar(.83))}}};{const q=_e.geo,W=[0,0,0],$=[-.008,.361,.061],B=[.009,.696,.013],N=[.023,1,-.174],Q=[W,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],N],V=[W,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],N],H=[],Y=[],U=[];for(const bt of[Q,V]){const Pt=H.length/3;for(const Dt of[...bt,$,B]){const At=Dt===W||Dt===$||Dt===B||Dt===N;H.push(...Dt),Y.push(At?2.5:bt===Q?2:3,Dt[1])}const Tt=Pt+bt.length;for(const[Dt,At,Ct]of[[Tt,Pt,Pt+3],[Tt,Pt+3,Pt+7],[Tt,Pt+7,Tt+1],[Tt+1,Pt+7,Pt+10]])bt===Q?Oe.push(Dt,Ct,At):Oe.push(Dt,At,Ct);const Ft=(Dt,At,Ct)=>{bt===Q?U.push(Dt,Ct,At):U.push(Dt,At,Ct)};for(let Dt=Pt;Dt<Tt-1;Dt++){const At=bt[Dt-Pt][1]<.5;Ft(At?Tt:Tt+1,Dt,Dt+1),At&&bt[Dt-Pt+1][1]>=.5&&Ft(Tt,Dt+1,Tt+1)}}q.setAttribute("position",new Ye(H,3)),q.setAttribute("uv",new Ye(Y,2)),q.setIndex(U),q.computeVertexNormals();const at=Ht();De(...dt(W0,-.3,-1.6),...dt(W0,-3.7,-1.6),.74,.68),at();const[ct,et]=dt(W0,-.44,-1.79);I.push({x:ct,z:et,r:.31});const J=u.mats.length;De(...dt(W0,-.3,1.6),...dt(W0,-3.7,1.6),1.1,.68),(vi=p.pop())==null||vi.dispose();const st=new Xo(2,2,2,32,7,8).toNonIndexed(),O=st.getAttribute("position");for(let bt=0;bt<O.count;bt++){const Pt=O.getX(bt),Tt=O.getY(bt),Ft=O.getZ(bt),Dt=.5+.5*Tt,At=re.smoothstep(Pt,.76,1),n0=(.292+.08*re.smoothstep(Dt,.03,.21)+.021*Math.sin(31*Pt+7*Ft-6*Tt)*Math.cos(15*Tt+9*Ft))*(1-.19*Dt**7),Xt=(.375-.156*re.smoothstep(Dt,.07,.27))*(1-Pt)/2+1.8*(1+Pt)+At*n0*Math.sqrt(Math.max(0,1-Ft*Ft)),b0=1.84-.047*Xt-.074*Ft*Ft+.042*Math.sin(5*Xt+Ft)-.038*At,Y0=.572+.043*Math.cos(6*Xt+2*Ft)+.066*At+.02*Math.sin(17*Xt+3*Ft),d0=re.lerp(Y0,b0,Dt),[q0,G0]=dt(W0,-Xt,1.775-Ft*n0+.008*Math.sin(11*Xt+Tt));O.setXYZ(bt,q0,d0,G0)}st.computeVertexNormals(),p.push(st);const tt=new Ms,ot=new lt,ft=new lt,vt=new lt,ut=new lt,yt=new lt(0,1,0),mt=Kt(3170024);let wt=J;for(let bt=0;bt<O.count;bt+=3){if(tt.a.fromBufferAttribute(O,bt),tt.b.fromBufferAttribute(O,bt+1),tt.c.fromBufferAttribute(O,bt+2),tt.getNormal(ot),ot.y<-.6)continue;const Pt=-(ot.x*W0.cx+ot.z*W0.cz),Tt=-(ot.x*W0.ax+ot.z*W0.az),Ft=Math.max(.28,Pt,Tt,ot.y*.73),Dt=Math.floor(1080*Math.sqrt(P)*Ft*tt.getArea()+Ne());for(let At=0;At<Dt;At++){if(ft.lerpVectors(tt.a,tt.b,Ne()).lerp(tt.c,1-Math.sqrt(Ne())),ft.y<.542)continue;const[Ct,n0]=U0(W0,ft.x,ft.z);if(Ct>-.32)continue;const Xt=Math.sin(12*Ct+7*n0-9*ft.y)*Math.cos(14*ft.y+7*Ct)+.46*Math.sin(25*Ct+18*n0+13*ft.y),b0=Ne()<.145+.095*Xt;ut.copy(Math.abs(ot.y)>.95?new lt(1,0,0):yt).cross(ot).normalize().applyAxisAngle(ot,Xt*2.1+v(Ne,-1.46,1.46)),vt.copy(ut).addScaledVector(ot,v(Ne,.45,1.35)),vt.y+=b0?.68:v(Ne,-.89,.07),vt.normalize(),ut.crossVectors(vt,ot).normalize().applyAxisAngle(vt,v(Ne,-.58,.58));const Y0=Math.min(.14,n0-1.26,2.32-n0),d0=po(ft),q0=Math.min((b0?v(Ne,.023,.061):v(Ne,.038,.1))*(1-.48*d0),Math.max(0,Y0)/1.1,(ft.y-.508)/1.1),G0=new wo().makeBasis(ut,vt,ut.clone().cross(vt)).scale(new lt(q0*v(Ne,.71,1.32),q0,q0*v(Ne,.59,1.36))).setPosition(ft),j0=We(ft,b0,Ne(),!1),z0=re.smoothstep(n0,1.66,2.04)*(1-Math.max(0,ot.y));if(j0.multiplyScalar((.86+.27*Xt+.19*(ft.y-1))*(1-.33*z0)*(1-.42*d0)),Pt>.52&&ft.y>.65&&ft.y<1.58&&Co()<.48+.38*d0){const O0=vt.clone().projectOnPlane(ot).normalize(),ve=Math.min(.068,Y0*.85);for(let X0=0;X0<2;X0++){O0.applyAxisAngle(ot,v(Co,1.76,3.52));const H0=O0.clone().addScaledVector(ot,v(Co,.14,.42)).normalize(),N0=H0.clone().cross(ot).normalize().applyAxisAngle(H0,v(Co,-.66,.66)),ce=ve*v(Co,.54,1);ko.makeBasis(N0,H0,N0.clone().cross(H0)).scale($o.set(ce*v(Co,.56,.97),ce,ce*.65)).setPosition(ft),es.add(ko,We(ft,!1,Co(),!1).multiplyScalar(v(Co,.31,.73)))}}wt<u.mats.length?(Me.add(G0,j0),u.mats[wt]=G0.scale($o.set(.54,.46,.54)).setPosition(ft.clone().addScaledVector(ot,-.013)),u.cols[wt++]=j0.multiplyScalar(.36)):_e.add(G0,j0),(Pt>.66||Tt>.66)&&ft.y>.71&&ft.y<1.48&&Ct<-.54&&n0>1.34&&n0<2.15&&mt()<.027+.16*d0&&t1(ft,ot,!1,mt,Math.min(1,(n0-1.26)/.2,(2.32-n0)/.2))}}}const ua=Le.x1-2.2;De(Le.x0+.6,Le.z1-.55,ua,Le.z1-.55,.85,.7,ua- -175.3);const N1=Ht();De(Le.x0+.5,Le.z0+.8,Le.x0+.5,Le.z1-2.6,.95,.7),N1();const B1=Ht();De(Le.x0+1.2,Le.z0+.5,Le.x1-3,Le.z0+.5,.8,.6),B1();const V1=(q,W,$)=>{const{point:B,rise:N,dx:Q,dz:V}=hn[q],{inset:H,depth:Y=.7,height:U=.9}=oc,at=$-W,ct=2.31*q,et=vt=>{const ut=vt+ct;return U+.047*Math.sin(4.1*ut)+.039*Math.sin(7.6*ut+ct)+.024*Math.sin(15.1*ut)+(q>=4?.047:0)},J=(vt,ut)=>Y*.41+Math.sin(Math.PI*ut)*(.072+.044*Math.sin(5.1*vt+ct)+.021*Math.cos(12*vt+3*ut))-.072*ut**6,st=new Xo(at,1,1,Math.ceil(at/.14),5,4),O=st.getAttribute("position");for(let vt=0;vt<O.count;vt++){const ut=O.getX(vt)+at/2+W,yt=O.getY(vt)+.5,mt=O.getZ(vt)*2,wt=mt>0?J(ut,yt):Y*.41-.039*yt**5;O.setY(vt,yt*(et(ut)-.044-.072*mt**4)),O.setZ(vt,mt*wt)}st.computeVertexNormals(),st.rotateY(-Math.atan2(V,Q));const[tt,ot]=B((W+$)/2,H);p.push(st.translate(tt,N,ot));const ft=Kt(2206e3+q);for(let vt=0;vt<at*650*P;vt++){const ut=v(ft,W,$),yt=ft(),mt=yt<.32,wt=mt?1:v(ft,.14,.98),bt=mt?v(ft,-1,1):yt<.86?1:-1,Pt=bt*(bt>0?J(ut,wt):Y*.41-.039*wt**5),[Tt,Ft]=B(ut,H-Pt-v(ft,-.012,.049)),Dt=wt*(et(ut)-.072*bt**4)+v(ft,-.032,.021),At=.5+.3*Math.sin(3.8*ut+ct)+.2*Math.sin(10.9*ut+ct),Ct=he(ft,ft()<.13+.52*At?2:1);Ct.r*=1.23+.32*At,Ct.g*=.68+.21*At,Ct.multiplyScalar((.54+.68*wt)*(.68+.69*At)),E0(u,Tt,N+Dt,Ft,ft()*6,vt*2.4,ft()*6,v(ft,.064,.11),Ct)}};for(const[q,W]of[[kh,tl],[oc,hn]]){const $=W===hn,B=Kt($?22062204:22052204),{inset:N,depth:Q=.7,height:V=.9}=q;for(const H of q.edges){const{solid:Y,len:U,dx:at,dz:ct,rise:et,point:J}=W[H];for(const[st,O]of Y){const tt=st+($&&H===4?.48:st>0?.12:H===0?.15:-.08),ot=O-($?H===2?.48:H===8?.84:-.08:O<U||H===1?.12:H===6?.15:-.08);if($){V1(H,tt,ot);continue}const[ft,vt]=J((tt+ot)/2,N),ut=new Xo(ot-tt,V-.075,Q-.12);ut.rotateY(-Math.atan2(ct,at)),p.push(ut.translate(ft,et+(V-.075)/2,vt));for(let yt=0;yt<(ot-tt)*650*P;yt++){const mt=v(B,tt,ot),wt=B(),bt=V+.025*Math.sin(mt*6)+.013*Math.sin(mt*11),Pt=wt<.38?bt+v(B,-.036,.02):v(B,.09,bt),Tt=wt<.38?v(B,-.5,.5):wt<.82?-.46:.46,[Ft,Dt]=J(mt,N+Q*Tt+v(B,-.025,.025)),At=he(B,B()<.22?2:1).multiplyScalar(.64+.52*Pt);E0(u,Ft,et+Pt,Dt,B()*6,yt*2.4,B()*6,v(B,.052,.092),At)}}}}{const q=(Pt,Tt,Ft)=>{const[Dt,At]=dt(W0,Pt,Tt);return new lt(Dt,Ft,At)},W=(Pt,Tt,Ft)=>{const Dt=new Mn(Pt),At=Math.max(48,3*Ft),Ct=[{p:Pt[0],radius:Tt[0]}];for(let z0=1;z0<Pt.length;z0++){const O0=Math.max(1,Math.ceil(Pt[z0].distanceTo(Pt[z0-1])/.076));for(let ve=1;ve<=O0;ve++)Ct.push({p:Dt.getPoint((z0-1+ve/O0)/(Pt.length-1)),radius:re.lerp(Tt[z0-1],Tt[z0],ve/O0)})}const n0=Ct.length-1,Xt=[],b0=[],Y0=[],d0=(Tt[0]+Tt[Tt.length-1])*.5;for(let z0=0;z0<=n0;z0++){const{p:O0,radius:ve}=Ct[z0],X0=z0===0||z0===n0?0:Math.max(0,Math.min(.008,.22*(O0.y-Ct[z0-1].p.y),.22*(Ct[z0+1].p.y-O0.y)));for(let H0=0;H0<At;H0++){const N0=H0*2*Math.PI/At,ce=O0.y+X0*Math.sin(3*N0+z0*.5),B0=.047*Math.sin(5*N0+ce*1.1)+.034*Math.cos(9*N0-ce*1.2),pe=Math.max(0,Math.sin(16*ce+2*N0))**3,ge=12*N0+1.24*Math.sin(4*N0+ce*1.61)+.63*Math.cos(7*N0-ce*2.4),ee=re.smoothstep(Math.cos(ge),-.22,.95),xe=Math.sin(6*N0+31*ce+1.25*Math.sin(9*N0-ce*4.3)),ze=Math.min(.011,.082*ve)*ee*(.8+.2*Math.sin(5*N0+3*ce)),Re=ve*(1+B0+.064*pe-.018)-ze-.0035*Math.max(0,xe)**4;if(Y0.push(-2+d0*Math.cos(N0),d0*Math.sin(N0)),Xt.push(O0.x+Re*Math.cos(N0),ce,O0.z+Re*Math.sin(N0)),z0===n0)continue;const je=z0*At+H0,Je=z0*At+(H0+1)%At;b0.push(je,je+At,Je,Je,je+At,Je+At)}}const q0=n0*At,G0=q0+At;Xt.push(...Pt[0].toArray(),...Pt[Pt.length-1].toArray());for(let z0=0;z0<At;z0++){const O0=(z0+1)%At;b0.push(G0,z0,O0,G0+1,q0+O0,q0+z0)}const j0=new Fo;j0.setAttribute("position",new Ye(Xt,3)),Y0.push(-2,0,-2,0),j0.setAttribute("uv",new Ye(Y0,2)),j0.setIndex(b0),j0.computeVertexNormals(),M.push(j0)},$=q(-6.022,1.554,2.236),B=q(-5.93,1.078,2.84),N=q(-5.75,.55,3.5),Q=q(-5.88,.046,4.39),V=q(-5.49,1.26,3.946);W([q(-7.567,1.724,-.051),q(-7.28,1.66,.6),q(-6.78,1.619,1.25),q(-6.36,1.58,1.75),$,B,N],[.202,.177,.161,.146,.142,.123,.109],20),W([B,q(-5.993,.71,3.491),Q],[.086,.072,.054],12),W([$,q(-5.711,1.624,2.903),q(-5.638,1.463,3.268),V],[.107,.092,.074,.056],12);const H=q(-7.55,1.96,1.67),Y=q(-7.37,2.73,3.28),U=q(-7.95,2.06,4.07),at=q(-7.97,1.13,3.37),ct=q(-7.82,1.97,1.56),et=q(-7.88,2.49,2.997);W([q(-7.57,1.84,-.046),q(-7.52,1.89,.71),H,q(-7.53,2.35,2.49),Y],[.156,.126,.109,.093,.074],16),W([H,q(-7.72,2.02,2.72),U],[.088,.074,.053],12),W([q(-7.64,1.72,-.03),q(-7.79,1.61,1.03),q(-7.86,1.53,2.13),at],[.131,.102,.081,.067],14),W([q(-7.59,1.75,.17),q(-7.77,1.84,.73),ct,q(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),W([q(-7.56,1.83,.36),q(-7.46,1.74,.92),q(-7.42,1.77,1.49)],[.132,.102,.087],10),W([q(-7.13,1.65,.791),q(-6.995,1.74,1.018),q(-6.956,1.799,1.294)],[.125,.097,.082],10),W([H,q(-7.749,2.224,2.215),et],[.097,.085,.057],12);const J=[],st=[],O=[],tt=[.016,.031,.038,.03,.014,5e-4],ot=tt.length-1,ft=(ot+1)*3;for(let Pt=0;Pt<=ot;Pt++){const Tt=Pt/ot,Ft=Tt*1.06,Dt=tt[Pt],At=Math.sin(Ft)/1.06,Ct=(1-Math.cos(Ft))/1.06,n0=.56*Math.sin(5.65*Tt-.84)-.11*Math.sin(11.8*Tt);for(const d0 of[-1,0,1]){const q0=Dt*((.84-.61*Tt)*Math.abs(d0)+d0*n0),G0=Dt*(1-.22*Math.max(0,d0*n0)+.085*d0*Math.sin(9.5*Tt));J.push(d0*G0,At+q0*Math.sin(Ft),Ct-q0*Math.cos(Ft)),st.push(2.5+d0*.5,Tt)}if(Pt===ot)continue;const Xt=Pt*3,b0=Xt+2,Y0=ft+Pt;O.push(Xt,Xt+1,Xt+4,Xt,Xt+4,Xt+3,Y0,b0,b0+3,Y0,b0+3,Y0+1)}for(let Pt=0;Pt<=ot;Pt++){const Tt=Pt*9+3;J.push(J[Tt],J[Tt+1],J[Tt+2]),st.push(2.5,Pt/ot)}const vt=new Fo;vt.setAttribute("position",new Ye(J,3)),vt.setAttribute("uv",new Ye(st,2)),vt.setIndex(O),vt.computeVertexNormals();const ut=new bo(vt,t.fronds),yt=Kt(31702974),mt=Kt(31690317),wt=Math.max(.8,P),bt=(Pt,Tt,Ft,Dt)=>{const At=yt()*6.28;Ft=Math.ceil(Ft*(1.22+.26*wt));for(let Ct=0;Ct<Ft;Ct++){const n0=Ct/(Ft-1),Xt=re.smoothstep(n0,.45,.83),b0=At+Ct*2.39996+v(yt,-.095,.095),Y0=v(yt,-.19,.19)+.079+1.96*n0+.63*Xt,d0=.18+.82*re.smoothstep(n0,.06,.54)-.43*Xt,q0=Math.min(1,Dt*1.18)*v(yt,.74,1.16),G0=re.smoothstep(n0+v(mt,-.119,.119),.3,.96),z0=n0>.94&&yt()<.17?new S0(.092,.061,.034):new S0(.14,.205,.053).lerp(new S0(.03,.045,.026),G0);z0.multiplyScalar(v(yt,.57,1.55)*(1-.28*n0));const O0=.022*q0;ds.lerpVectors(Pt,Tt,.18*n0*n0*q0/Pt.distanceTo(Tt)),ds.x+=Math.sin(b0)*O0,ds.z+=Math.cos(b0)*O0;let ve=Dt*v(yt,.83,1.12)*(1-.25*(1-n0)**5+.28*Xt);if(js.set(Y0,b0,v(yt,-.28,.28),"YXZ"),Bs.setFromEuler(js),Pt!==ct&&ds.y-ve<2.09&&Xt>.35){const X0=new lt;for(let H0=0;H0<=ot;H0++){X0.fromArray(J,H0*9+3).multiply($o.set(q0,ve,ve*d0)).applyQuaternion(Bs).add(ds);const[N0,ce]=U0(W0,X0.x,X0.z);if(N0>-6.64-.75*Math.max(0,ce-2.4)||N0<-8.58||ce<2.05||ce>3.23){ve=ds.y-2.09;break}}}ko.compose(ds,Bs,$o.set(q0,ve,ve*d0)),ut.add(ko,z0)}};bt(N,B,159,1.16),bt(Q,q(-5.993,.71,3.491),154,1.19),bt(V,q(-5.638,1.463,3.268),131,1.06),bt(Y,q(-7.53,2.35,2.49),165,1.17),bt(U,q(-7.72,2.02,2.72),148,1.19),bt(at,q(-7.86,1.53,2.13),146,1.079),bt(et,q(-7.749,2.224,2.215),104,.846),bt(ct,q(-7.77,1.84,.73),30,.46),c.add(ut.build("elena-gate-yucca"))}{const q=20*Math.PI/180,W=Math.cos(q),$=Math.sin(q),B=Math.round(9e3*P);for(let N=0;N<B;N++){const Q=v(a,Le.x0+.9,Le.x1-.3),V=v(a,Le.z0+.9,Le.z1-1);if(yc(Q,V))continue;const H=new S0(v(a,.05,.1),v(a,.12,.2),v(a,.025,.045)),Y=v(a,-.35,.35),U=a()*6.3,at=v(a,-.3,.3),ct=v(a,.06,.11),et=Q+169.65,J=V-18.1;if(Math.abs(W*et-$*J)<.59+.06&&Math.abs($*et+W*J)<.42+.06)continue;const st=re.smoothstep(Math.hypot(Q+169,V-20),1.6,3.4),[O,tt]=U0(W0,Q,V),ot=re.smoothstep(Math.max(O+6.4,-O-10.7,tt-15.9,1.7-tt),0,1.7);E0(r,Q,0,V,Y,U,at,ct*Math.min(.36+.64*st,.13+.87*ot),H)}}for(const q of bi.trees.slice(1)){const[W,$]=q.point;E(W,0,$,W,q.trunk+.54,$,.065,.04),D(W,q.trunk+q.crownHeight/2,$,q.crown/2,960,1,h,.076),I.push({x:W,z:$,r:.15})}for(const q of mn.cypresses)Ot(q.at[0],q.at[1],q.height);for(const q of Rn.planters){const W=q.id===mn.lamp.bed?Ht(!0):void 0,$=(q.o[0]+q.o[1])/2;De(...dt(So,q.s[0],$),...dt(So,q.s[1],$),q.planting.height,.34);for(let B=q.s[0]+.2;B<q.s[1];B+=.37){const[N,Q]=dt(So,B,$),V=q.id==="elena-south-east-bed-mouth"&&B<1.8,H=v(r0,1.14,1.38);D(N,V?H-.075:H,Q,V?.159:.245,126,0,h,.068,{col:()=>new S0(.85,.15,.025),frac:.12,sc:d,size:.044})}W==null||W()}{const q=Kt(23302358),W=Kt(23302367),$=new Xo(2,2,2,32,10,4).toNonIndexed(),B=$.getAttribute("position");for(let bt=0;bt<B.count;bt++){const Pt=B.getX(bt),Tt=B.getY(bt),Ft=B.getZ(bt),Dt=1-re.smoothstep(Pt,-1,-.72),At=re.smoothstep(Tt,.38,1),Ct=3.51+1.64*Pt+Dt*.07*Ft*Ft-.035*(1-Dt)*At,Xt=.097+(1.28-.94*Dt+.042*Math.cos(6*Ct+Ft)+.026*Math.sin(15*Ct)-.042*Ft*Ft-.097)*(.5+.5*Tt),b0=re.smoothstep(Xt,.16,.39),Y0=.012*Math.sin(11*Ct+5*Tt),d0=-1.125+.072*Ft+b0*(.041-.014*At+Y0+Ft*(.047-.021*At-.021*Dt)),[q0,G0]=dt(So,Ct,d0);B.setXYZ(bt,q0,Xt,G0)}$.computeVertexNormals(),p.push($);const N=new Ms,Q=new lt,V=new lt;for(let bt=0;bt<B.count;bt+=3){N.setFromAttributeAndIndices(B,bt,bt+1,bt+2),N.getNormal(Q);const Pt=Q.x*So.cx+Q.z*So.cz,Tt=Math.max(Pt,Math.abs(Q.x*So.ax+Q.z*So.az),Q.y,0),Ft=Math.floor(N.getArea()*Tt*2130*Math.sqrt(P)+q());for(let Dt=0;Dt<Ft;Dt++){V.lerpVectors(N.a,N.b,q()).lerp(N.c,1-Math.sqrt(q()));const[,At]=U0(So,V.x,V.z),Ct=Math.min(v(q,.052,.085),.87*(At+1.222),.87*(V.y-.153));if(Ct<.036)continue;const n0=he(q,q()<.24?2:0).multiplyScalar(v(q,.86,1.53)+.32*V.y);if(E0(u,V.x,V.y,V.z,v(q,.34,2.57),q()*6.28,q()*6.28,Ct,n0),V.y>1.13&&Pt>.2&&W()<.012)for(let Xt=0;Xt<4;Xt++)E0(d,V.x,V.y,V.z,W()*6,Xt*2.4,W()*6,.036,new S0(.87,.081,.018))}}const H=Kt(23302196),Y=mn.lamp,U=f.geo.getAttribute("position");for(const[bt,Pt,Tt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ft=0;Ft<46;Ft++){const[Dt,At]=dt(So,bt+v(H,-.036,.036),Pt+v(H,-.018,.018)),Ct=v(H,.54,1.18)*Tt;js.set(-v(H,.16,1.08),2.4*Ft,v(H,-.3,.3),"YXZ"),ko.compose(ds.set(Dt,.104,At),Bs.setFromEuler(js),$o.setScalar(Ct));let n0=!0;for(let Xt=0;Xt<U.count;Xt++){V.fromBufferAttribute(U,Xt).applyMatrix4(ko);const[b0,Y0]=U0(So,V.x,V.z),d0=.094*Ct*Math.abs(U.getY(Xt));if(Y0-d0<-1.239||Y0+d0>-.856||Math.hypot(b0-Y.s,Y0-Y.o)<.096+d0||V.y-d0<.168&&(b0-d0<.982||Y0-d0<-1.218||Y0+d0>-1.032)){n0=!1;break}}n0&&f.add(ko,he(H,2).multiplyScalar(v(H,.71,1.85)))}const at=Kt(2265067);for(let bt=0;bt<24;bt++){const[Pt,Tt]=dt(So,1.143+v(at,-.012,.012),-1.541+v(at,-.012,.012)),Ft=v(at,.19,1.03);E0(f,Pt,-.001,Tt,-Ft,.55+v(at,-.23,.305),v(at,-.09,.09),v(at,.073,.114)+.033*Ft,he(at,2).multiplyScalar(v(at,.82,1.68)))}const ct=(bt,Pt,Tt)=>{const[Ft,Dt]=dt(So,bt,Pt);return new lt(Ft,Tt,Dt)},et=Kt(22872330),J=new lt,st=(bt,Pt,Tt,Ft)=>E(bt.x,bt.y,bt.z,Pt.x,Pt.y,Pt.z,Tt,Ft),O=[1.848,-1.073,1.288];let tt=ct(1.88,-1.146,.096);for(const[bt,Pt,Tt,Ft]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...O,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Dt=ct(bt,Pt,Tt);st(tt,Dt,.015,.011),tt=Dt;for(let At=0;At<4;At++){const Ct=bt-Ft*(1-.45*At),n0=At===0?-.963:v(et,-1.09,-.976),Xt=ct(Ct,n0,Tt+v(et,-.075,.156));st(Dt,Xt,.007,.003);for(let b0=0;b0<Math.round(48*P);b0++)J.lerpVectors(Dt,Xt,et()),E0(h,J.x,J.y,J.z,et()*3,2.4*b0,et()*6,v(et,.038,.081),he(et).multiplyScalar(v(et,.92,1.64)));if(At===0&&(Tt<.4||Tt>1.2))for(let b0=0;b0<9;b0++)J.lerpVectors(Dt,Xt,v(et,.7,1)),E0(d,J.x,J.y,J.z,2.4*b0,et()*6,et()*6,v(et,.023,.043),new S0(.92,v(et,.035,.14),.012))}}const ot=Kt(22872358),ft=(bt,Pt,Tt,Ft=1)=>{const Dt=new lt,At=new lt,Ct=new lt,n0=new lt,Xt=new lt,b0=new wo;let Y0=ot()*Math.PI;for(const[d0,q0,G0]of Pt){const j0=ct(d0,q0,G0);st(bt,j0,Tt,.76*Tt),Tt*=.76,Dt.subVectors(j0,bt).normalize();const z0=.011/(P*bt.distanceTo(j0));for(let O0=z0*ot();O0<1;O0+=z0*v(ot,.49,1.69)){J.lerpVectors(bt,j0,O0),Y0+=v(ot,.88,2.18),At.set(0,1,0),Math.abs(Dt.y)>.93&&At.set(1,0,0),At.cross(Dt).normalize().applyAxisAngle(Dt,Y0);const ve=Ft*v(ot,.039,.067)*(.83+Math.min(.25,55*Tt));for(const X0 of[-1,1]){Ct.copy(At).multiplyScalar(X0).applyAxisAngle(Dt,v(ot,-.35,.35)),Ct.addScaledVector(Dt,v(ot,.16,.85)),Ct.y+=v(ot,-.24,.42),Ct.normalize(),n0.crossVectors(Ct,Dt).normalize().applyAxisAngle(Ct,v(ot,-.89,.89)),b0.makeBasis(n0,Ct,Xt.crossVectors(n0,Ct)),b0.scale(Xt.setScalar(ve*v(ot,.72,1.07))).setPosition(J);const H0=he(ot,ot()<.3?2:0).multiplyScalar(v(ot,.79,1.53));h.add(b0,H0)}}bt=j0}return bt},vt=ft(ct(...O),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ut=ft(vt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),yt=ft(vt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ft(ut,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ft(ut,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const mt=ft(ct(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),wt=ft(mt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ft(mt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ft(mt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ft(wt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ft(wt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ft(wt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ft(yt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ft(yt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const q of Ic){const[W,$,B,N]=q;for(let Q=0;Q<3800*P;Q++){const V=a(),H=a(),Y=O=>(1-H)*(W[O]+($[O]-W[O])*V)+H*(N[O]+(B[O]-N[O])*V),U=Y(0),at=Y(1),ct=v(a,-.38,.38),et=a()*6.28,J=v(a,.035,.076),st=he(a,2);Math.hypot(U+154.68,at-61.42)<.445||E0(r,U,.098,at,ct,et,0,J,st)}}{const q=Kt(23422539);for(let W=0;W<3;W++){const $=W*2.4;for(let B=0;B<5;B++){const N=$+v(q,-.35,.39),Q=.094+.016*B+v(q,-.007,.007),V=new Ts(1,0);V.scale(v(q,.013,.027),v(q,.007,.014),v(q,.021,.043)),V.rotateY(N+v(q,-.82,.82)),V.translate(u0+Q*Math.sin(N),.095,A0+Q*Math.cos(N)),w.push(V)}}for(let W=0;W<37;W++){const $=q()*Math.PI*2,B=v(q,.137,.257),N=u0+B*Math.sin($),Q=A0+B*Math.cos($),V=q()<.39,H=Math.floor(v(q,3,8));for(let Y=0;Y<H;Y++){const U=V?new S0(.29,.19,.058):he(q,2),at=v(q,.022,.047);js.set(v(q,.43,1.26),$+Y*2.4,v(q,-.21,.21),"YXZ"),ds.set(N+v(q,-.009,.009),.097,Q+v(q,-.009,.009)),$o.set(at*v(q,1.55,2.65),at,at),r.add(ko.compose(ds,Bs.setFromEuler(js),$o),U.multiplyScalar(v(q,.61,1.32)))}}}for(const q of[-1,1]){const[W,$]=dt(fo,-1.55,q*1.34);for(let Q=0;Q<24;Q++)E0(g,W,Fe+.08,$,-v(r0,.14,.83),Q*2.4,0,v(r0,.65,1.42),he(r0,0));const[B,N]=dt(fo,xs-1.65,q*.83);S.obox(B,N,1,0,.013,.013,2.82,3.46),D(B,2.78,N,.36,325,1,h,.075);for(let Q=0;Q<6;Q++){const V=Q*2.39;for(let H=0;H<11;H++)E0(h,B+Math.cos(V)*.22,2.73-H*.05,N+Math.sin(V)*.22,2.1,V+H,0,.135,he(r0,0))}}D0(-122.57,81.95,7.1),we(-138.07,82.45,4.3,2.2,!0),we(-142.07,86.45,5.7,3.4,!1),we(-139.07,98.45,5.5,2.6,!1);for(const[q,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ke(q,W,2.6);De(-138.64,90.42,-134.84,98.71,1.44,.8);for(let q=0;q<32;q++){const W=q/32,$=-138.39+W*3.68,B=90.36+W*8.22;D($,v(r0,1.27,1.48),B,v(r0,.21,.32),90,1,h,.085,{col:()=>new S0(.71,.024,.04),frac:.085,sc:d,size:.057})}De(-134.96,98.59,-136.61,99.59,1.42,.66);for(let q=0;q<9;q++)D(-134.95-q*.2,1.37,98.66+q*.12,.235,80,1,h,.08,{col:()=>new S0(.71,.024,.04),frac:.09,sc:d,size:.055});De(-135.95,83.3,-125,82.1,1.15,.65),De(-124.9,82.1,-118.3,83.5,1.14,.69),De(-118.2,86.22,-117.1,93.57,1.04,.85),De(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[q,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ke(q,W,2.38);we(-112.4,84.9,5.7,3.3,!1),D0(-111.8,89.3,8.7),Ot(-115.2,86.8,5.4);const Ho=Kt(23612202);for(const q of[-1,1]){const W=(V,H,Y)=>{const[U,at]=dt(P0,Go.a0+V,q*H);return[U,$0+Y,at]},$=W(.58,1.18,0),B=W(.26,1.09,1.19),N=W(.205,.99,2.28);E(...$,...B,.031,.019),E(...B,...N,.019,.013);const Q=q>0?6:3;for(let V=0;V<Q;V++){const H=.24+.77*V/(Q-1),Y=q>0&&(V===2||V===4||V===5),U=W(.095,H+.08,2.47+Ho()*.055),at=W(-.21,H,Y?2.74+Ho()*.26:2.45+Ho()*.12);E(...N,...U,.01,.007),E(...U,...at,.007,.004);const ct=W(-.25,H-.08,at[1]-$0-.16);E(...at,...ct,.004,.002);for(const[et,J]of[[U,at],[at,ct]])for(let st=0;st<29*P;st++){const O=Ho(),tt=et[0]+O*(J[0]-et[0]),ot=et[1]+O*(J[1]-et[1]),ft=et[2]+O*(J[2]-et[2]);E0(h,tt,ot,ft,Ho()*3,st*2.4,Ho()*6,v(Ho,.064,.125),he(Ho,1).multiplyScalar(v(Ho,.78,1.68))),Y&&st%4===0&&E0(m,tt,ot,ft,Ho()*6,Ho()*6,Ho()*6,.078,fs(Ho))}}}const Nn=Kt(2361),e1=(q,W,$=.065)=>{const[B,N]=dt(P0,Go.a1-$,q);return[B,$0+W,N]},ri=e1(-.74,.65),ii=e1(-.49,1.06);E(...e1(-1.09,0,.2),...ri,.026,.018),E(...ri,...ii,.018,.012);for(const q of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=e1(q*.78-.13,v(Nn,1.43,1.89)),$=e1(q,v(Nn,1.94,2.24),.1);E(...ii,...W,.008,.005),E(...W,...$,.005,.002);for(let B=0;B<42*P;B++){const N=Nn(),Q=W[0]+N*($[0]-W[0]),V=W[1]+N*($[1]-W[1]),H=W[2]+N*($[2]-W[2]);E0(h,Q,V,H,Nn()*3,B*2.4,Nn()*6,v(Nn,.055,.098),he(Nn,1))}}const ma=(q,W,$,B,N,Q,V)=>{const H=W<0||q<0,Y=H?.138:.385,U=Kt(V),at=new Ts(1,3),ct=at.getAttribute("position"),et=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),H?.47:.86),J=Y+N*.42;for(let tt=0;tt<ct.count;tt++){const ot=ct.getX(tt),ft=ct.getY(tt),vt=ct.getZ(tt),ut=Math.sin(8*ot+4*ft+12*vt+V),yt=W+B*et(vt),[mt,wt]=dt(K0,-q+$*et(ot)+.0101*yt,yt);ct.setXYZ(tt,mt,J+N*et(ft)*(.58+.045*ut),wt)}at.computeVertexNormals(),p.push(at);const st=new lt,O=new lt;for(let tt=0;tt<Q*P;tt++){const ot=3*Math.floor(U()*ct.count/3);if(st.fromBufferAttribute(ct,ot).lerp(O.fromBufferAttribute(ct,ot+1),U()),st.lerp(O.fromBufferAttribute(ct,ot+2),1-Math.sqrt(U())),st.y<(H?.198:Y+.004))continue;const ft=re.smoothstep(st.y,J,Y+N),vt=he(U,1).multiplyScalar(v(U,.65,1.28)+.46*ft);H||vt.multiplyScalar(.68),vt.r*=1.18+.3*ft,E0(u,st.x,st.y,st.z,v(U,.25,1.82),tt*2.4,U()*6.28,v(U,.036,H?.063:.074),vt)}};ma(1.128,-1.347,.162,.382,.235,2950,28001),ma(1.38,-1.128,.205,.161,.224,1820,28002);const zl=jo([p,u.mats,u.cols]),Sl=u.mats.length;ma(1.17,1.27,.16,.22,.13,400,29671),ma(1.46,1.55,.21,.18,.16,460,29672),ma(1.23,1.91,.19,.22,.19,510,29673);const kl=u.mats.length-Sl;zl();{const q=Kt(29672800),W=[],$=(N,Q,V)=>{const[H,Y]=dt(K0,-N,Q);return new lt(H,V,Y)};for(const[N,Q]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const V=$(N,Q,.369);for(let H=0;H<12;H++){const Y=q()*6.28,U=$(N+.109*Math.cos(Y),Q+.119*Math.sin(Y),v(q,.457,.662));E(V.x,V.y,V.z,U.x,U.y,U.z,.004,.001),W.push([V,U])}}const B=new lt;for(let N=0;N<kl;N++){const[Q,V]=W[N%W.length];B.lerpVectors(Q,V,v(q,.46,1));const H=he(q,1).multiplyScalar(v(q,.32,.74));H.r*=1.36,E0(u,B.x,B.y,B.z,v(q,.39,1.84),N*2.4,q()*6.28,v(q,.046,.091),H)}}for(const[q,[W,$,B,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ma(-1.15,W,B,$,N,610,21970+q);const nn=Kt(2197),Bn=Kt(2799),va=[],Vn=(q,W,$)=>{const[B,N]=dt(K0,q+.0101*W,W);return new lt(B,$,N)},$1=(q,W,$)=>{E(q.x,q.y,q.z,W.x,W.y,W.z,$?.005:.009,.002,$?M:va);const B=new lt,N=Math.round(($?16:24)*P);for(let Q=0;Q<N;Q++){B.lerpVectors(q,W,.09+.91*(Q+1)/N);const V=$?v(Bn,.22,1.44):v(Bn,1.32,2.68),H=$?v(Bn,.031,.068):v(Bn,.075,.148),Y=he(Bn,1).multiplyScalar(v(Bn,.54,1.26));$?Y.multiply(new S0(1.74,1.11,1.44)):Y.multiply(new S0(1.48,1.23,1.06)),E0($?u:h,B.x,B.y,B.z,V,2.4*Q,Bn()*6.28,H,Y)}};for(let q=0;q<28;q++){const W=-1.53+q*.112,$=Vn(1.15,W,.115),B=Vn(v(nn,1.1,1.19),W,v(nn,.19,.28));E($.x,$.y,$.z,B.x,B.y,B.z,.014,.009);for(let N=0;N<6;N++){const Q=Vn(v(nn,1.01,1.3),W+v(nn,-.096,.096),v(nn,.34,.43)+.027*Math.cos(q*.45));$1(B,Q,!0)}}const ga=q=>Ut(q.map(([W,$,B,N])=>{const Q=Vn(W,$,B),[V,H]=U0(P0,Q.x,Q.z);return[V,H,B,N]}),va),Pl=[ga([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),ga([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];ga([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),ga([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),ga([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),ga([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const o1=Kt(21972799);for(const[q,W]of Pl.entries()){const $=q===0?11:31;for(let B=0;B<$;B++){const N=W.getPointAt((q===0?.59:.38)+(q===0?.41:.62)*B/($-1)),[Q,V]=U0(K0,N.x,N.z),H=Vn(v(nn,1.38,1.66),V+v(nn,-.13,.13),N.y+v(nn,-.33,.26));$1(N,H,!1);const Y=N.clone().lerp(H,.64);$1(Y,Vn(Q-.0101*V-.12,V+v(nn,-.16,.16),H.y+.14),!1);const U=2+Math.floor(4*o1());for(let at=0;at<U;at++){const ct=N.clone().lerp(H,v(o1,.22,.98)),et=Vn(v(o1,1.26,1.62),V+v(o1,-.12,.12),ct.y+v(o1,-.23,.09));$1(ct,et,!1)}}}{const q=P1.walls.find(J=>J.id===mn.sign.wall),[W,$]=q.points,B=Ge(W,[$[0]-W[0],$[1]-W[1]]),N=(J,st,O)=>{const[tt,ot]=dt(B,J,-q.thickness/2-O);return new lt(tt,st,ot)},Q=Kt(23422286),V=Kt(22862342),H=(J,st,O,tt,ot)=>{E(J.x,J.y,J.z,st.x,st.y,st.z,O,tt);const ft=new lt;for(let vt=0;vt<Math.round(ot*P);vt++){ft.lerpVectors(J,st,Q());const ut=he(Q,1).multiplyScalar(v(Q,.85,1.72));E0(h,ft.x,ft.y,ft.z,v(Q,.44,2.62),vt*2.4,v(Q,-.8,.8),v(Q,.041,.083),ut)}},Y=N(1.76,.064,.29),U=N(1.65,.52,.139),at=N(1.71,.93,.115),ct=N(1.44,1.34,.136);H(Y,U,.026,.019,8),H(U,at,.019,.014,16),H(at,ct,.014,.009,25);const et=[[ct,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ct,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[at,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[U,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[J,st]of et){let O=J;for(const[tt,[ot,ft]]of st.entries()){const vt=N(ot,ft,v(Q,.11,.195));H(O,vt,.009-.0014*tt,.006-.001*tt,tt===0?19:10);const ut=N(ot+.04,ft+v(Q,-.07,.054),v(Q,.2,.26));H(vt,ut,.003,.001,12);const yt=ft>1?5:3;for(let mt=0;mt<yt;mt++){const wt=O.clone().lerp(vt,(mt+.5)/yt),[bt]=U0(B,wt.x,wt.z),Pt=N(bt+v(V,-.035,.075),Math.min(1.51,wt.y+v(V,-.108,.072)),v(V,.206,.312));H(wt,Pt,.003,.001,29)}O=vt}}for(let J=0;J<52;J++){const st=N(v(Q,1.42,1.95),.07,v(Q,.255,.36)),O=N(v(Q,1.16,2.17),v(Q,.24,.56),v(Q,.15,.56));H(st,O,.007,.002,23)}}{const q=Kt(228719),W=Kt(228759),$=new Ts(1,2),B=$.getAttribute("position"),N=J=>Math.sign(J)*Math.pow(Math.abs(J),.65);for(let J=0;J<B.count;J++){const st=N(B.getX(J)),O=N(B.getY(J)),tt=N(B.getZ(J)),[ot,ft]=dt(Z,-1.014+.29*st,-.952+.052*tt),vt=.348-.045*st+.014*Math.sin(7*st+3*tt);B.setXYZ(J,ot,.052+(.5+.5*O)*(vt-.052),ft)}$.computeVertexNormals(),p.push($);for(const[J,st]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let O=0;O<9;O++){const[tt,ot]=dt(Z,J+v(q,-.021,.021),v(q,-.974,-.935)),ft=O%3-1,[vt,ut]=dt(Z,J+v(q,-.038,.043),-.948+ft*.047+v(q,-.013,.013)),yt=st+v(q,-.032,.023)-.022*Math.abs(ft);E(tt,0,ot,vt,yt,ut,.003,.001);for(let mt=0;mt<3;mt++)E0(h,vt,yt,ut,v(q,.46,1.37),O*1.84+mt*2.14,v(q,-.49,.49),v(q,.029,.048),he(q,2))}const Q=new Ms,V=new lt,H=new lt,Y=new lt,U=new lt,at=new lt,ct=new wo,et=Kt(228764);for(let J=0;J<B.count;J+=3){Q.setFromAttributeAndIndices(B,J,J+1,J+2).getNormal(H);const st=-H.x*Z.cx-H.z*Z.cz,O=H.x*Z.ax+H.z*Z.az,tt=Math.max(.09,st,-O,.87*H.y),ot=Math.floor(5400*Math.sqrt(P)*Q.getArea()*tt+W());for(let ft=0;ft<ot;ft++){V.lerpVectors(Q.a,Q.b,W()).lerp(Q.c,1-Math.sqrt(W()));const vt=V.y<.177;if(vt&&(V.y<.074||st<.15))continue;const ut=vt?et:W;Y.set(0,1,0),Math.abs(H.y)>.95&&Y.set(1,0,0),Y.cross(H).normalize().applyAxisAngle(H,ut()*6.28).addScaledVector(H,v(ut,.29,.96)).normalize(),U.crossVectors(Y,H).normalize().applyAxisAngle(Y,v(ut,-.64,.64)),ct.makeBasis(U,Y,at.crossVectors(U,Y));const[yt,mt]=U0(Z,V.x,V.z),wt=Math.min(v(ut,.037,.059),.88*(yt+1.356),.88*(-.818-mt)),bt=he(ut,2).multiplyScalar(v(ut,.65,1.31)+.48*re.smoothstep(V.y,.21,.39));bt.r*=1.23,bt.b*=.63,h.add(ct.scale(at.setScalar(wt)).setPosition(V),bt)}}}{const q=Kt(23582367),W=Kt(21962245),$=(st,O,tt)=>{const[ot,ft]=dt(Z,st,O);return new lt(ot,tt,ft)},B=st=>{Ut(st.map(([ft,vt,ut,yt])=>{const[mt,wt]=U0(P0,...dt(Z,ft,vt));return[mt,wt,ut,yt]}),va);const[O,tt,ot]=st[st.length-1];return $(O,tt,ot)},N=(st,O,tt,ot)=>E(st.x,st.y,st.z,O.x,O.y,O.z,tt,ot,va);B([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=B([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),V=B([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),H=B([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Y=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[H,-1.13,1.09,3.22],[H,-1.39,.82,3.435],[H,-1.63,.51,3.43],[H,-1.71,1.1,3.16],[H,-1.89,.81,3.448],[V,-1.66,.56,2.81],[V,-1.93,.42,3.15],[V,-2.18,.59,3.01],[V,-2.12,.88,3.31],[V,-2.02,1.09,2.94],[V,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[H,-1.66,.69,3.2],[V,-1.99,.59,3.3]],U=new lt;for(const[st,O,tt,ot]of Y){const ft=$(O,tt,ot);N(st,ft,v(q,.009,.015),.006);for(let vt=0;vt<12;vt++){const ut=vt*2.4+v(q,-.44,.44),yt=v(q,.072,.213),mt=st.clone().lerp(ft,v(q,.26,.98)),wt=ot+v(q,-.12,.186),bt=Math.max(Math.min(wt,mt.y)<2.98?.444:.22,tt+yt*Math.cos(ut)),Pt=$(O+yt*Math.sin(ut),bt,wt);N(mt,Pt,.004,.002);const Tt=re.smoothstep(wt,2.68,3.49),Ft=Math.round(42*P);for(let Dt=0;Dt<Ft;Dt++){const At=Math.sqrt((Dt+W())/Ft);U.lerpVectors(mt,Pt,At);const Ct=Tt*At,n0=he(W,W()<.39+.61*Ct?2:1).multiplyScalar(v(W,.73,1.48)+Ct*1.17);n0.r*=1.05+.51*Ct,E0(h,U.x,U.y,U.z,v(W,.38,2.65)-.29*Ct,ut+2.4*Dt,W()*6.28,v(W,.05,.091),n0)}}}const at=$(-1.64,.36,3.124),ct=$(-1.48,-.05,3.018),et=$(-1.454,-.247,2.862);N(H,at,.014,.011),N(at,ct,.011,.009),N(ct,et,.009,.008);const J=Kt(21962248);for(const[st,O,tt,ot]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ft=$(st,O,tt);N(et,ft,.007,.004);for(let vt=0;vt<7;vt++){const ut=2.4*vt,yt=et.clone().lerp(ft,v(J,.31,.98)),mt=$(st+ot*Math.cos(ut),O+.038*Math.sin(ut),tt+v(J,-.107,.073));N(yt,mt,.003,.0015);const wt=Math.round(34*P);for(let bt=0;bt<wt;bt++){U.lerpVectors(yt,mt,Math.sqrt((bt+J())/wt));const Pt=he(J,J()<.39?2:1).multiplyScalar(v(J,.73,1.48));E0(h,U.x,U.y,U.z,v(J,.87,2.73),ut+bt*2.4,J()*6.28,v(J,.043,.079),Pt)}}}}{const q=Kt(21962287),W=Kt(22872197),$=(et,J,st)=>{const[O,tt]=dt(Z,et,-st);return new lt(O,J,tt)},B=(et,J,st,O)=>E(et.x,et.y,et.z,J.x,J.y,J.z,st,O),N=$(1.13,.31,.34),Q=$(1.19,1.39,.27),V=$(1.04,1.67,.236),H=$(.82,2.08,.268);B(N,Q,.032,.022),B(Q,V,.022,.016),B(V,H,.016,.011);const Y=[[H,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[H,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[V,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[H,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[H,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[V,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[et,J]of Y){let st=et;for(const[O,[tt,ot]]of J.entries()){const ft=$(tt,ot,v(q,.295,.359));B(st,ft,.011-.0015*O,.009-.0014*O);const vt=ot>2.3?10:4;for(let ut=0;ut<vt;ut++){const yt=st.clone().lerp(ft,(ut+.5)/vt),mt=$(tt+v(q,-.018,.098),ot+v(q,Math.abs(tt)<.46?-.01:-.075,.132),v(q,.326,.459));B(yt,mt,.004,.0018);const wt=new lt;for(let Pt=0;Pt<Math.round(9*P);Pt++)wt.lerpVectors(yt,mt,W()),E0(h,wt.x,wt.y,wt.z,v(W,.42,2.41),Pt*2.4,W()*6.28,v(W,.048,.103),he(W,1));if(ut%4===0)continue;const bt=fs(W);for(let Pt=0;Pt<Math.round(13*P);Pt++)wt.lerpVectors(yt,mt,v(W,.42,1)),E0(m,wt.x,wt.y,wt.z,W()*6,W()*6,W()*6,v(W,.027,.059),bt.clone().multiplyScalar(v(W,.65,1.34)))}st=ft}}const U=Kt(228741),at=Kt(219641),ct=[[H,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[H,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[V,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[V,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[H,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[H,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[H,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[et,J]of ct){let st=et;for(const[O,tt]of J){const ot=$(O,tt,v(U,.355,.452));B(st,ot,st===et?.016:.01,.007);for(let ft=0;ft<8;ft++){const vt=st.clone().lerp(ot,(ft+.5)/8),[ut]=U0(Z,vt.x,vt.z),yt=v(U,-.132,.205),mt=$(ut+v(U,-.094,.094),Math.max(Math.abs(ut)<.6?2.56:0,vt.y+yt),v(U,.367,.592));B(vt,mt,.004,.0015);const wt=new lt;for(let bt=0;bt<Math.round(24*P);bt++)wt.lerpVectors(vt,mt,at()),E0(h,wt.x,wt.y,wt.z,v(at,.32,2.7),bt*2.4,at()*6,v(at,.046,.091),he(at).multiplyScalar(v(at,.86,1.72)));if(U()<.17)for(let bt=0;bt<6;bt++)wt.lerpVectors(vt,mt,v(at,.7,1)),E0(m,wt.x,wt.y,wt.z,at()*6,at()*6,at()*6,v(at,.026,.051),fs(at))}st=ot}}}{const q=Kt(22872196),W=new Ts(1,7),$=W.getAttribute("position"),B=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<$.count;O++){const tt=$.getX(O),ot=$.getY(O),ft=$.getZ(O),vt=.014*Math.sin(13*tt+9*ft+8*ot),ut=B(ot),yt=.068*Math.sin(5*tt+1.7*ft)+.044*Math.cos(8*ft-3*tt),mt=.86+.545*ut+(.5+.5*ut)*yt,wt=re.smoothstep(ut,-.96,-.08),bt=re.smoothstep(mt,.427,.62),Pt=bt*re.smoothstep(tt,-.14,.75),Tt=1.145+.125*wt+B(tt)*(.47+.111*wt+vt-.055*ut*ut)+Pt*(.269-.062*ut+.026*Math.cos(8*ft+4*ot)),Ft=-.56-.04*wt+B(ft)*(.291+.024*wt+vt-.052*ut*ut)-bt*(.042+.029*Math.max(0,-ft))-.026*Pt,[Dt,At]=dt(Z,Tt,Ft);$.setXYZ(O,Dt,mt,At)}W.computeVertexNormals(),p.push(W);const N=new lt,Q=new lt,V=O=>{const tt=3*Math.floor(O()*$.count/3);N.fromBufferAttribute($,tt).lerp(Q.fromBufferAttribute($,tt+1),O()),N.lerp(Q.fromBufferAttribute($,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*P);O++){if(V(q),N.y<.522)continue;const tt=re.smoothstep(N.y,.34,1.4),ot=he(q,2).multiplyScalar(v(q,.75,1.46)+tt*.69);E0(h,N.x,N.y,N.z,v(q,.12,2.36),O*2.4,q()*6.28,v(q,.052,.082),ot)}const H=Kt(22872143),Y=Kt(21962328);for(let O=0;O<38;O++){const tt=.783+.835*(O+H())/38,ot=.303*re.smoothstep(tt,1.4,1.61),ft=.815+.0635*Math.floor(O/3),vt=-.81-.079*(ft-.775),[ut,yt]=dt(Z,ft,vt),[mt,wt]=dt(Z,ft+.018*Math.sin(31*ft),vt-.019),bt=.453+.012*Math.sin(22*ft);O%3===0&&E(ut,.349,yt,mt,bt,wt,.009,.006);const Pt=tt+ot+v(H,-.07,.117),[Tt,Ft]=dt(Z,Pt,v(H,-.968,-.922)),Dt=v(H,.524,.736),At=-1.04-.18*re.smoothstep(tt,.82,1.58)+.265*re.smoothstep(tt+ot,1.4,1.54),[Ct,n0]=dt(Z,tt+ot+v(Y,-.055,.05),At+v(Y,.008,.083)),Xt=v(Y,.465,.505);E(mt,bt,wt,Ct,Xt,n0,.004,.003),E(Ct,Xt,n0,Tt,Dt,Ft,.003,.002);for(let b0=0;b0<Math.round(37*P);b0++){const Y0=H(),d0=he(H,H()<.44?2:0).multiplyScalar(v(H,.82,1.51)),q0=Y0<.43?Y0/.43:(1-Y0)/.57,G0=Xt+q0*((Y0<.43?bt:Dt)-Xt);E0(u,Ct+q0*((Y0<.43?mt:Tt)-Ct),G0,n0+q0*((Y0<.43?wt:Ft)-n0),v(H,.31,2.24),b0*2.4,H()*6,Math.min(.82*(G0-.425),v(H,.043,.079)),d0)}}const U=Kt(25402196),at=Kt(21962286);for(let O=0;O<340;O++){V(at);const[tt,ot]=U0(Z,N.x,N.z);if(N.y<.76||tt>.89||ot>-.51)continue;const[ft,vt]=dt(Z,Math.max(.592,tt-v(at,.08,.175)),ot-.066),ut=N.y+v(at,-.018,.131);E(N.x,N.y,N.z,ft,ut,vt,.005,.002);for(let yt=0;yt<Math.round(15*P);yt++){const mt=at();E0(u,N.x+(ft-N.x)*mt,N.y+(ut-N.y)*mt,N.z+(vt-N.z)*mt,v(at,.27,2.1),yt*2.4,at()*6,v(at,.045,.073),he(at,2))}if(O%2)for(let yt=0;yt<5;yt++)E0(u,ft,ut,vt,at()*6,yt*2.4,at()*6,v(at,.023,.045),he(U,2))}const ct=Kt(21962327);for(let O=0;O<192;O++){V(ct);const[tt,ot]=U0(Z,N.x,N.z);if(N.y<.55||ot>-.77&&N.y<1.25)continue;const[ft,vt]=dt(Z,tt+v(ct,-.024,.024),Math.max(-1.023,ot-(ot<-.77?.044:.016))),ut=N.y+v(ct,.012,.061);E(N.x,N.y,N.z,ft,ut,vt,.004,.002);const yt=3+Math.floor(ct()*4),mt=ot<-.83&&tt>.89&&ut>.77&&ut<1.24&&(tt>1.58||O%2===0),wt=Math.abs(tt-.85)<.035&&ut>1.3&&ut<1.4&&ot>-.86&&ot<-.68||Math.abs(tt-1.71)<.08&&ut>1.37&&ot>-.8&&ot<-.71;for(let bt=0;bt<yt;bt++){const Pt=v(ct,.68,1.25),Tt=mt?new S0(.49*Pt,.63*Pt,.99*Pt):he(U,2).multiplyScalar(Pt);wt&&Tt.setRGB(.42*Pt,.56*Pt,.95*Pt),E0(mt?d:u,ft,ut,vt,v(ct,.15,2.45),bt*2.4+O,ct()*6.28,v(ct,.021,.044),Tt)}}const et=Kt(22872146),J=new t3,st=new Ms;J.direction.set(Z.cx,0,Z.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ot,ft]=dt(Z,O+v(et,-.036,.051),-1.12);J.origin.set(ot,tt-.052,ft);let vt=1/0;for(let wt=0;wt<$.count;wt+=3)st.setFromAttributeAndIndices($,wt,wt+1,wt+2),J.intersectTriangle(st.a,st.b,st.c,!1,Q)&&(vt=Math.min(vt,Q.distanceTo(J.origin)));if(!Number.isFinite(vt))continue;J.at(vt,N);const[ut,yt]=dt(Z,O,v(et,-1.026,-1.011));E(N.x,N.y,N.z,ut,tt,yt,.0038,.002);for(let wt=0;wt<8;wt++){const bt=(wt+et())*.096,Pt=he(et,2).multiplyScalar(v(et,.83,1.38));E0(u,N.x+bt*(ut-N.x),N.y+bt*(tt-N.y),N.z+bt*(yt-N.z),v(et,.33,2.18),wt*2.4,et()*6,v(et,.029,.046),Pt)}const mt=4+Math.floor(4*et());for(let wt=0;wt<mt;wt++){const bt=2.4*wt,Pt=.025*Math.sqrt(wt/mt),[Tt,Ft]=dt(Z,O+Pt*Math.cos(bt),-1.036),Dt=tt+Pt*Math.sin(bt);E(ut,tt,yt,Tt,Dt,Ft,.0016,.001);const At=v(et,.89,1.38);E0(d,Tt,Dt,Ft,v(et,.69,1.84),v(et,-.43,1.44),bt,v(et,.016,.027),new S0(.46*At,.61*At,1.04*At))}}}const li=new Ts(1,4);{const q=Z,W=Kt(21962287),$=Kt(2287591),B=li,N=B.getAttribute("position"),Q=O=>Math.sign(O)*Math.pow(Math.abs(O),.66);for(let O=0;O<N.count;O++){const tt=N.getX(O),ot=N.getY(O),ft=N.getZ(O),vt=.018*Math.sin(7*tt+9*ft+5*ot),ut=1-.24*re.smoothstep(ot,-.36,.91),[yt,mt]=dt(q,-1-.035*ot+Q(tt)*(.251+vt)*ut,-.43+Q(ft)*(.134+vt)*ut);N.setXYZ(O,yt,.815+Q(ot)*(.462+vt)-.044*tt+.028*ft,mt)}B.computeVertexNormals(),p.push(B);const V=B.getAttribute("normal"),H=new lt,Y=new lt,U=new lt,at=new lt,ct=new lt,et=new lt,J=new wo,st=new Ms;for(let O=0;O<N.count;O+=3){st.setFromAttributeAndIndices(N,O,O+1,O+2),U.fromBufferAttribute(V,O);const tt=-U.x*q.cx-U.z*q.cz,ot=.18+.82*re.smoothstep(tt,-.45,.68),ft=Math.floor(st.getArea()*ot*2950*Math.sqrt(P)+W());for(let vt=0;vt<ft;vt++){if(H.lerpVectors(st.a,st.b,W()).lerp(st.c,1-Math.sqrt(W())),H.y<.458)continue;at.set(0,1,0),Math.abs(U.y)>.94&&at.set(1,0,0),at.cross(U).normalize().applyAxisAngle(U,W()*Math.PI);const ut=re.smoothstep(H.y+v(W,-.108,.108),.68,1.32),yt=re.smoothstep(.55*U.y+.36*tt+v($,-.42,.42),-.25,.93),mt=he(W,2).multiplyScalar(v(W,.58,1.12)+.72*yt+.19*ut);mt.r*=1.08+.34*yt,mt.b*=.61,H.y>1.17&&W()<.1&&mt.setRGB(.37,.13,.036);for(const wt of[-1,1]){ct.copy(at).multiplyScalar(wt).applyAxisAngle(U,v($,-.51,.51)).addScaledVector(U,v(W,.26,1.08)),ct.y+=v(W,-.27,.31)+.54*ut,ct.normalize(),et.crossVectors(ct,U).normalize().applyAxisAngle(ct,v(W,-.78,.78)),J.makeBasis(et,ct,Y.crossVectors(et,ct));const bt=v(W,.03,.051+.007*ut)*(.93+.18*yt)*re.smoothstep(H.y,.39,.49);J.scale(Y.set(bt*v($,.68,1.05),bt,bt)).setPosition(H),u.add(J,mt.clone().multiplyScalar(v(W,.64,1.26)))}}}}if(Mt){const q=Mt.getAttribute("position"),W=new lt,$=new lt,B=new Ms,N=new lt,Q=new lt,V=new lt,H=new wo,Y=Kt(246422651);for(let U=0;U<q.count;U+=3){B.setFromAttributeAndIndices(q,U,U+1,U+2).getNormal($);const at=$.x*ue.cx+$.z*ue.cz,ct=$.x*ue.ax+$.z*ue.az,et=Math.floor(2380*Math.sqrt(P)*B.getArea()*Math.max(ct,at,$.y,0)+Y());for(let J=0;J<et;J++){W.lerpVectors(B.a,B.b,Y()).lerp(B.c,1-Math.sqrt(Y()));const[st,O]=U0(ue,W.x,W.z);if(W.y<.164||O<-1.666||st<-3.627)continue;const tt=he(Y,2).multiplyScalar(v(Y,1.05,1.84)+.39*Math.max(0,$.y));tt.r*=1.23,tt.b*=.78,N.set(0,1,0),Math.abs($.y)>.94&&N.set(1,0,0),N.cross($).normalize().applyAxisAngle($,Y()*6.28).addScaledVector($,v(Y,.25,.98)).normalize(),Q.crossVectors(N,$).normalize().applyAxisAngle(N,v(Y,-.63,.63)),H.makeBasis(Q,N,V.crossVectors(Q,N));const ot=Math.min(v(Y,.059,.094),.88*(-O-.944));u.add(H.scale(V.set(1.18*ot,ot,ot)).setPosition(W),tt)}}}{const q=li.getAttribute("position"),W=Kt(23272287),$=new Ms,B=new lt,N=new lt,Q=new lt,V=new lt,H=new lt,Y=new wo;for(let U=0;U<q.count;U+=3){if($.setFromAttributeAndIndices(q,U,U+1,U+2).getNormal(N),Math.min($.a.y,$.b.y,$.c.y)>.52)continue;const at=Math.floor(5100*Math.sqrt(P)*$.getArea()+W());for(let ct=0;ct<at;ct++){if(B.lerpVectors($.a,$.b,W()).lerp($.c,1-Math.sqrt(W())),B.y<.405||B.y>.52)continue;const[et,J]=U0(Z,B.x,B.z);if(J>-.35)continue;const st=Math.min(v(W,.049,.086),.78*(B.y-.388),.8*Math.min(et+1.37,-.63-et,J+.67,-.19-J));if(st<.015)continue;const O=he(W,2).multiplyScalar(v(W,.95,1.65));O.r*=1.23,O.b*=.65,Q.set(0,1,0).cross(N).normalize().applyAxisAngle(N,W()*6.28).addScaledVector(N,v(W,.33,1.26)),Q.y+=.41,Q.normalize(),V.crossVectors(Q,N).normalize().applyAxisAngle(Q,v(W,-.61,.61)),Y.makeBasis(V,Q,H.crossVectors(V,Q)),u.add(Y.scale(H.set(st*1.12,st,st)).setPosition(B),O)}}}if(le){const q=P1.walls.find(ct=>ct.id===mn.sign.wall),[W,$]=q.points,B=Ge(W,[$[0]-W[0],$[1]-W[1]]),N=q.height+.065,Q=(ct,et,J)=>{const[st,O]=dt(B,ct,et);return new lt(st,N+J,O)},V=(ct,et,J,st)=>E(ct.x,ct.y,ct.z,et.x,et.y,et.z,J,st),H=Q(.74,.34,.166);V(le,H,.047,.029);const Y=Kt(23282464),U=Kt(24642540),at=new lt;for(let ct=0;ct<8;ct++){const et=.448+.134*ct,J=.108+.111*Math.sin(ct*.44)+v(Y,-.043,.041),st=Q(et,v(Y,.043,.147),J);V(H,st,.016,.007);for(let O=0;O<10;O++){const tt=O*2.4+v(Y,-.52,.52),ot=v(Y,-.11,.191),ft=Q(et+.118*Math.sin(tt),-.066+.137*Math.cos(tt),Math.max(.089,J+ot));V(st,ft,.004,.0018);const vt=ot>.058&&Y()<.21,ut=Math.round(15*P);for(let yt=0;yt<ut;yt++){const mt=Math.sqrt((yt+U())/ut);at.lerpVectors(st,ft,mt);const wt=he(U,2).multiplyScalar(v(U,.75,1.49)*(.74+.53*mt));wt.r*=1.48,vt&&mt>.82&&wt.setRGB(.43,.083,.035);const bt=Math.min(.84*(at.y-N),v(U,.061,.1)*Math.sqrt(.5/P));E0(u,at.x,at.y,at.z,v(U,.29,2.22),tt+2.4*yt,v(U,-.9,.9),bt,wt)}}}}{const q=Kt(29742363),W=Kt(22012972),$=(tt,ot,ft)=>{const[vt,ut]=dt(W0,tt,ot);return new lt(vt,ft,ut)},B=(tt,ot)=>tt+ot>2.45&&tt-ot<4.27||tt+ot>6.31&&tt-ot<8.11,N=new lt,Q=Math.round(6+7*P);for(const tt of kc){const ot=tt>6?.713:tt<3?.69:.644;for(const ft of[-.3,0,.3]){const vt=tt+ft,ut=B(vt,.32)?.968:1.015,yt=$(vt,ut,.316),mt=$(vt,ut,v(q,.363,.384)),wt=$(vt+v(q,-.033,.033),ut,v(q,.495,.527));E(yt.x,yt.y,yt.z,mt.x,mt.y,mt.z,.015,.012),E(mt.x,mt.y,mt.z,wt.x,wt.y,wt.z,.012,.007);const bt=v(q,.83,1.27),Pt=ot+v(q,-.018,.023)+(vt>7.59?.084:0);for(const[Tt,Ft,Dt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[Pt,.975,2]]){const At=Tt<.48?mt:wt;for(const Ct of[-.154,-.052,.052,.154]){const n0=vt+Ct+v(q,-.022,.022),Xt=$(n0,Ft+v(q,-.014,.014),Tt+v(q,-1,1)*(Dt?.031:.008));E(At.x,At.y,At.z,Xt.x,Xt.y,Xt.z,.0045,.0017);const b0=W()*Math.PI*2;for(let Y0=0;Y0<Q;Y0++){N.lerpVectors(At,Xt,v(W,.59,1));const[d0,q0]=U0(W0,N.x,N.z),j0=B(d0,.17)?Ft>1.1?.498-N.y:1.111-q0:1.34-q0,z0=.89*Math.min(q0-.797,j0),O0=v(W,.095,.133)*Math.pow(.5/P,.27),ve=he(W,2).multiplyScalar(bt*(.77+.21*Dt)*v(W,.78,1.33));ve.r*=1.27;const X0=Dt?v(W,.61,1.98)-.14*Dt:v(W,.62,1.69);E0(u,N.x,N.y,N.z,X0,b0+Y0*2.4,v(W,-.44,.44),Math.min(O0,z0,(N.y-.322)*(Dt?2.35:4.45)),ve)}}}}}const V=(tt,ot,ft,vt,ut)=>{const yt=$(ot,ft,vt);return E(tt.x,tt.y,tt.z,yt.x,yt.y,yt.z,ut,ut*.72),yt},H=Kt(31722974),Y=Kt(31712363),U=(tt,ot,ft,vt,ut)=>{const yt=V(tt,ot,ft,vt,.014);for(let mt=0;mt<10;mt++){const wt=tt.clone().lerp(yt,v(H,.44,1)),[bt,Pt]=U0(W0,wt.x,wt.z),Tt=mt*2.4+v(H,-.4,.4),Ft=V(wt,bt+Math.cos(Tt)*ut,re.clamp(Pt+Math.sin(Tt)*.096,.948,B(bt,.32)?.961:1.159),wt.y+v(H,-.09,.155),.004),Dt=Ft.y>1.41&&Y()<.33,At=v(Y,.109,.151)*(Dt?.82:1),Ct=v(Y,.69,1.22),n0=7+Math.round(2*P);for(let Xt=0;Xt<n0;Xt++){const b0=Tt+(Xt+v(Y,-.17,.17))*Math.PI*2/n0,Y0=Dt?he(Y,2).multiplyScalar(1.63):new S0(.039,.095,.058);Y0.multiplyScalar(Ct*v(Y,.78,1.25));const d0=v(Y,1.05,2.07)-(Dt?.54:0);E0(g,Ft.x,Ft.y,Ft.z,d0,b0,v(Y,-.19,.19),At*v(Y,.81,1),Y0)}}},at=V($(5.773,1.144,.316),5.773,1.144,.64,.047),ct=V(at,6.045,.942,.918,.037),et=V(ct,5.893,1.104,1.18,.028),J=V(et,5.985,1.077,1.57,.022),st=V(ct,6.264,.96,1.21,.025),O=V(st,6.372,.951,1.568,.019);U(at,5.59,1.079,.844,.134),U(ct,5.648,1.04,.939,.121),U(et,5.664,1.096,1.369,.134),U(J,5.728,1.109,1.765,.134),U(J,6.111,1.026,1.685,.143),U(O,6.243,.954,1.831,.132),U(O,6.521,.958,1.725,.135),U(st,6.495,.948,1.324,.127),U(st,6.124,1.022,1.323,.141)}i0();for(const q of se)q();const hi=(q,W)=>Math.hypot(q-8.34,W-1.78)-.28,Oc=(q,W)=>q-6.46-.75*Math.max(0,W-2.4);(()=>{const q=Kt(3170755),W=Kt(3170756),$=(Y,U,at)=>{const[ct,et]=dt(W0,-Y,U);return new lt(ct,at,et)},B=(Y,U,at)=>(E(Y.x,Y.y,Y.z,U.x,U.y,U.z,at,at*.43),U),N=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],Q=Kt(3170180),V=Kt(3169075),H=new lt;for(const[Y,U,at]of N){const ct=U>2.2,et=B($(Y,U,-.009),$(Y,U,at*.21),.008),J=q()*Math.PI*2,st=q()>.45,O=(tt,ot)=>Math.min(ot-1.185-.038*tt,Oc(tt,ot)*.8,hi(tt,ot),3.36-ot,8.78-tt,ct?ot-2.09:Math.hypot(7.28-tt,Math.max(0,1.66-ot))-.255);for(let tt=0;tt<12;tt++){const ot=J+tt*2.4,ft=v(V,.145,.224),vt=Y+Math.cos(ot)*ft,ut=U+Math.sin(ot)*ft;if(O(vt,ut)<.044)continue;const yt=B(et,$(.38*Y+.62*vt,.38*U+.62*ut,at*v(V,.28,.56)),.005),mt=B(yt,$(vt,ut,v(V,.016,.082)),.003),wt=Math.ceil(12*Math.sqrt(P));for(let bt=0;bt<wt;bt++){H.lerpVectors(yt,mt,(bt+V())/wt);const[Pt,Tt]=U0(W0,H.x,H.z),Ft=Math.min(.85*O(-Pt,Tt),H.y+.024,v(V,.072,.127));if(Ft<.023)continue;const Dt=he(V,2).multiplyScalar(v(V,.36,.73));Dt.g*=.79,E0(g,H.x,H.y,H.z,v(V,.75,2.61),ot+bt*2.4,V()-.5,Ft,Dt)}}for(let tt=0;tt<10;tt++){const ot=J+tt*2.4,ft=Y<7&&U<1.68&&tt%3===1,vt=v(q,.128,.215)+(ft?.058:0),ut=Y+vt*Math.cos(ot),yt=Math.max(6.53,ct?ut:Math.min(ft?7.012:6.964,ut)),mt=Math.max(ct?2.17:1.221+.038*yt,U+vt*Math.sin(ot));if(hi(yt,mt)<.087||Oc(yt,mt)<.095)continue;const wt=tt%3!==0,bt=at*v(q,wt?.84:.34,wt?1.09:.71)+(wt?.031:0),Pt=B(et,$(yt,mt,bt),.0036);for(let Tt=0;Tt<13;Tt++){H.lerpVectors(et,Pt,v(W,.19,wt?.93:.99));const[Ft,Dt]=U0(W0,H.x,H.z),At=Math.min(O(-Ft,Dt),H.y);if(At<=.018)continue;const Ct=he(W,1).multiplyScalar(v(W,.81,1.54));Ct.r*=1.61,Ct.g*=.81,Ct.b*=1.22,E0(g,H.x,H.y,H.z,v(W,.51,2.13),ot+Tt*2.4,v(W,-.65,.65),Math.min(.86*At,v(W,.082,.143)),Ct)}if(W()<(wt?st?.97:.82:.45)){const Tt=(st?new S0(1.35,.238,1.34):new S0(.89,.104,.91)).multiplyScalar(v(W,.78,1.04)),Ft=v(W,.024,.037);E0(d,Pt.x,Pt.y,Pt.z,v(W,.12,.66),ot,v(W,-.46,.46),Ft,Tt.clone().multiplyScalar(.31));for(let Dt=0;Dt<4;Dt++){const At=ot+1.57*Dt,Ct=Ft*.44,n0=re.smoothstep(Math.cos(At+3*yt-2*mt),.12,.92),Xt=Tt.clone().lerp(new S0(1.92,.94,1.72),.86*n0);E0(d,Pt.x+Ct*Math.sin(At),Pt.y+.011,Pt.z+Ct*Math.cos(At),v(Q,.41,1.19),At,.25,Ft*.66,Xt.multiplyScalar(v(Q,.76,1.35)))}(ft||tt%4===1)&&Q()>.29&&(H.lerpVectors(et,Pt,v(Q,.68,.83)),E0(d,H.x,H.y,H.z,v(Q,.21,.73),ot,.35,v(Q,.022,.034),Tt.clone().multiplyScalar(.68)))}}}})();{const q=Kt(31692207);for(const[W,$,B]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[N,Q]=dt(W0,-W,$);E(N,-.018,Q,N,.11,Q,.083,.062);for(let V=0;V<33;V++){const H=V/32,Y=H*1.42+v(q,.12,.24),U=V*2.4,at=W0.cx*Math.sin(U)+W0.cz*Math.cos(U),ct=-W0.ax*Math.sin(U)-W0.az*Math.cos(U),et=Math.min(at<0?($-2.13)/-at:1,ct<.75*Math.max(at,0)?Oc(W,$)/(.75*Math.max(at,0)-ct):1),J=Math.min(B*v(q,.81,1.06),et*.81);js.set(Y,U,v(q,-.24,.24),"YXZ"),ko.compose(ds.set(N,.104-.06*H,Q),Bs.setFromEuler(js),$o.set(J*1.94,J,J));const st=new S0(.126,.227,.181).lerp(new S0(.095,.12,.048),H**3);f.add(ko,st.multiplyScalar(v(q,.68,1.34)))}}}{const q=Kt(220654),W=Kt(220454),$=(H,Y,U)=>(E(H.x,H.y,H.z,Y.x,Y.y,Y.z,U,U*.5),Y),B=new lt,N=(H,Y,U=!1,at=1)=>{$(H,Y,.004);const ct=W()*Math.PI*2,et=Math.ceil(5*Math.sqrt(P));for(let J=0;J<et;J++){B.lerpVectors(H,Y,(J+.55)/et);for(let st=0;st<3;st++){const O=he(W,2).multiplyScalar(at*v(W,.86,1.48));O.r*=1.18,E0(h,B.x,B.y,B.z,v(W,.51,1.83),ct+2.094*st+1.04*J,v(W,-.54,.54),v(W,.075,.138),O)}}if(U){const J=new S0(.85,.046,.068);for(let st=0;st<4;st++)B.lerpVectors(H,Y,1-.053*st),E0(d,B.x,B.y,B.z,v(W,.4,1.6),ct+2.4*st,.18,v(W,.023,.035),J.clone().multiplyScalar(v(W,.81,1.25)))}},{inset:Q,height:V=.9}=oc;for(const H of oc.edges){const{len:Y,point:U}=hn[H],at=Y-(H===2?.7:H===8?1.06:.18);for(let ct=H===4?.7:.25;ct<at;ct+=v(q,.12,.28)){const[et,J]=U(ct,Q+v(q,-.16,.16)),st=new lt(et,Uo+V-.17,J),O=H===6?Y-ct:H===7?ct:2,tt=.27+.73*re.smoothstep(O,.17,.98),ot=(H===2&&ct>.52?.26:.15)*q(),ft=$(st,st.clone().add(new lt(.03,(.16+ot)*tt,.01)),.009);for(let vt=0;vt<6;vt++){const ut=vt*2.4+ct,yt=vt%2===0,mt=yt?st.clone().lerp(ft,.26+.1*vt):ft,wt=mt.clone().add(new lt(.13*Math.cos(ut),(v(q,.04,.19)+(yt?.06:0))*tt,.13*Math.sin(ut)));N(mt,wt,!1,yt?.66:.93)}}}for(const H of Oo.shrubs){if(H.kind!=="oleander")continue;const[Y,U]=H.at,at=H.scale,ct=new lt(Y,Uo-.02,U);for(let et=0;et<11;et++){const J=et*2.4,st=at*v(q,.06,.36),O=$(ct,new lt(Y+st*Math.cos(J),Uo+at*v(q,.89,1.33),U+st*Math.sin(J)),.017);R(O.x,O.y,O.z,.16*at,1.15);for(let tt=0;tt<12;tt++){const ot=J+tt*2.4,ft=at*v(q,.09,.27),vt=O.clone().add(new lt(ft*Math.cos(ot),at*v(q,.05,.3),ft*Math.sin(ot)));N(O,vt,q()<.14)}}}for(const H of[2,4]){const{point:Y,len:U}=hn[H],at=Kt(220600+H),ct=(et,J,st)=>{const[O,tt]=Y(H===2?U-et:et,Q+J);return new lt(O,Uo+st,tt)};for(let et=0;et<15;et++){const J=et*2.4,st=.2+.046*et,O=$(ct(.62,0,st-.09),ct(.5,.14*Math.sin(J),st+.052),.008);for(let tt=0;tt<6;tt++){const ot=st+v(at,.08,.23);N(O,ct(v(at,.43,.55),v(at,-.21,.21),ot))}}}}{const q=Kt(22060409),W=Kt(22060410),$=(mt,wt,bt,Pt)=>{const[Tt,Ft]=hn[mt].point(wt,bt);return new lt(Tt,Uo+Pt,Ft)},B=(mt,wt,bt)=>(E(mt.x,mt.y,mt.z,wt.x,wt.y,wt.z,bt,bt*.65),wt),N=new S0(.75,.031,.038),Q=new S0(.51,.57,.96),V=(mt,wt,bt,Pt,Tt)=>{B(mt,wt,.0045);const Ft=Math.ceil(5*Math.sqrt(P)),Dt=new lt,At=he(W,W()<.55?2:1).multiplyScalar(v(W,.79,1.46));At.r*=1.31,At.g*=.77;for(let Ct=0;Ct<Ft;Ct++){Dt.lerpVectors(mt,wt,(Ct+.7)/Ft);for(const n0 of[-1,1])E0(u,Dt.x,Dt.y,Dt.z,Pt+v(W,-.46,.46),bt+n0*v(W,.31,1.22),v(W,-.55,.55),v(W,.068,.099),At.clone().multiplyScalar(v(W,.83,1.32)));Tt&&Ct>=Ft-3&&E0(d,Dt.x,Dt.y,Dt.z,v(W,.64,1.66),bt+v(W,-1.3,1.3),Ct*1.4,v(W,.025,.046),Tt)}};for(const[mt,wt,bt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:Pt,dz:Tt}=hn[mt],Ft=Math.atan2(-Tt,Pt),Dt=$(mt,wt,.43,v(q,.27,.51)),At=B(Dt,$(mt,wt,.075,v(q,.213,.285)),.011),Ct=v(q,-.074,.074),n0=B(At,$(mt,wt+Ct,-.104,.182),.008);for(const Xt of[-1,0,1]){const b0=wt+Ct+Xt*v(q,.062,.126),Y0=.06+bt+(Xt===0?0:v(q,.015,.074));V(n0,$(mt,b0,-.15,Y0),Ft+Xt*.75,v(q,1.43,2.46)+(.075-bt)*4)}}const H=Oo.shrubs.find(mt=>mt.id==="np-terrace-oleander-1"),[Y,U]=H.at,at=Kt(22061125),ct=new lt(Y,Uo-.02,U);for(let mt=0;mt<11;mt++){const wt=mt*2.4,bt=v(at,.1,.355),Pt=v(at,1.31,1.87),Tt=(Ct,n0)=>new lt(Y+Ct*Math.cos(wt),Uo+n0,U+Ct*Math.sin(wt)),Ft=B(ct,Tt(bt*.45,.79),.023),Dt=B(Ft,Tt(bt,Pt-.3),.015),At=B(Dt,Tt(bt*.91,Pt),.009);for(let Ct=0;Ct<12;Ct++){const n0=Dt.clone().lerp(At,Ct/11),Xt=wt+Ct*2.4,b0=v(at,.1,.207),Y0=n0.clone().add(new lt(b0*Math.cos(Xt),v(at,.033,.208),b0*Math.sin(Xt)));V(n0,Y0,Math.PI/2-Xt,v(at,.46,1.53),Ct>5&&at()<.26?N:void 0)}}const et=hn[16],J=Math.atan2(et.dz,-et.dx),st=(mt,wt,bt=.32)=>$(16,et.len+mt,bt,wt);let O=st(.37,-.02);const tt=Kt(22060438);for(let mt=1;mt<=11;mt++){const wt=1.91*(mt+v(tt,-.23,.16))/11,bt=O;O=B(bt,st(.37+.063*Math.sin(mt*1.6),wt),.026-.0014*mt);for(let Pt=0;Pt<5;Pt++){const Tt=(mt*5+Pt)*2.4,Ft=v(tt,.68,1),Dt=bt.clone().lerp(O,v(tt,.08,.97)),At=.37+.215*Ft*Math.cos(Tt),Ct=.39+.133*Ft*Math.sin(Tt),n0=Math.min(1.95,Dt.y-Uo+v(tt,.06,.26)),Xt=st(At,n0,Ct);V(Dt,Xt,J+Tt,.81);for(const b0 of[-1,1]){const Y0=st(At+b0*v(tt,.036,.084),Math.min(2.04,n0+v(tt,-.075,.174)),Ct+v(tt,-.035,.047));V(Xt,Y0,J+Tt+b0*.83,v(tt,.48,1.88),mt>3&&tt()<.44?Q:void 0)}}}for(let mt=1;mt<=9;mt++){const wt=.37-.16*mt;O=B(O,st(wt,2.025+.024*Math.sin(mt)),.011);for(let bt=0;bt<5;bt++){const Pt=st(wt+v(q,-.11,.08),v(q,1.78,2.04),v(q,.285,.47));V(O,Pt,J+v(q,-1.51,1.51),2.16,q()<.24?Q:void 0)}}const ot=Kt(22060960),ft=Kt(22060961),vt=st(.54,-.025,.59),ut=new S0(.93,.92,.92);for(const[mt,wt,bt,Pt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Tt=B(vt,st(mt,wt,bt),.012+.018*Pt);R(Tt.x,Tt.y,Tt.z,Pt*.72,1.23);const Ft=v(ot,-.087,.085);for(let Dt=0;Dt<17;Dt++){const At=Dt*2.4+wt*7,Ct=v(ot,-.6,1),n0=Pt*Math.sqrt(1-Ct*Ct)*v(ot,1.04,1.38),Xt=st(mt+n0*Math.cos(At)+Ft*Ct,wt+Pt*Ct*1.38,bt+n0*Math.sin(At)),b0=wt>.36&&ot()<(wt>1?.64:.29);if(V(Tt,Xt,J+At,v(ot,.48,1.54),b0?ot()<.35?ut:Q:void 0),b0&&Ct>-.35){const Y0=Xt.clone().sub(Tt).normalize(),d0=ft()<.42?4:2;for(let q0=0;q0<d0;q0++){const G0=At+q0*2.4,j0=Xt.clone().addScaledVector(Y0,v(ft,.024,.041));j0.x+=.021*Math.cos(G0),j0.z+=.021*Math.sin(G0),j0.y+=v(ft,-.012,.012),B(Xt,j0,.0018),E0(d,j0.x,j0.y,j0.z,v(ft,.62,1.63),G0,v(ft,-.55,.55),v(ft,.028,.042),ft()<.49?ut:Q)}}}}const yt=Kt(22040670);for(const{joint:mt,side:wt,node:bt}of me){const Pt=mt.y>3.81,Tt=mt.y<2.87,Ft=wt<0?.024:-.114,Dt=B(mt,bt(Ft,mt.y+.063,.28),.013);if(Pt||Tt){const At=B(Dt,bt(.16,mt.y+.034,.47),.009),Ct=Pt?.134:.107;R(At.x,At.y,At.z,Ct,.92);for(let n0=0;n0<19;n0++){const Xt=n0*2.4,b0=bt(.21+.162*Math.cos(Xt),mt.y+v(yt,-.034,.144),.52+.172*Math.sin(Xt));V(At,b0,Xt,v(yt,.5,1.79))}}for(let At=0;At<12;At++){const Ct=v(yt,-.052,.207),n0=Pt||Tt?v(yt,.064,.42):Ft+v(yt,-.032,.022),Xt=bt(n0,mt.y+Ct,v(yt,.35,.62));B(Dt,Xt,.005);const b0=Math.ceil(8*Math.sqrt(P)),Y0=(Pt||mt.y>3.46||Tt)&&yt()<(Pt?.72:.28),d0=At*2.4;for(let q0=0;q0<b0;q0++){const G0=Dt.clone().lerp(Xt,(q0+.72)/b0);E0(u,G0.x,G0.y,G0.z,v(W,.48,1.91),d0+2.4*q0,v(W,-.63,.63),v(W,.058,.088),he(W,1)),q0%2===0&&E0(u,G0.x,G0.y,G0.z,v(W,.9,2.19),d0+2.4*q0+Math.PI,v(W,-.55,.55),v(W,.059,.087),he(W,2)),Y0&&q0>=b0-3&&E0(m,G0.x,G0.y,G0.z,W()*6,d0+2.4*q0,W()*6,v(W,.04,.059),fs(W))}}}}const fi=new bo(_e.geo,t.leaves),di=new bo(_e.geo,t.leaves),pi=new bo(Hf(),t.bracts,!1),U1=new bo(new Ts(1),t.bracts,!1),Al=(q,W,$,B)=>{const N=new tn().setFromEuler(new g2(W,$,0,"YXZ")),Q=q.x*11+q.z*7,V=(H,Y,U,at,ct,et,J,st,O)=>{ds.set(Y,U,at).multiplyScalar(B).applyQuaternion(N).add(q),Bs.setFromAxisAngle($o.set(0,1,0),ct).premultiply(N),H.add(ko.compose(ds,Bs,$o.set(et,J,st).multiplyScalar(B)),O)};V(d,0,.11,0,Q,.29,.2,.29,new S0(.187,.004,.018));for(let H=0;H<5;H++){const Y=Q+H*Math.PI*2/5,U=Math.sin(3*Y);V(pi,0,0,0,Y,.953+.047*U,.95+.21*Math.cos(Y),.98+.063*U,new S0(.8,.017,.032).multiplyScalar(.93+.21*U))}V(U1,0,.016,0,0,.143,.097,.143,new S0(.18,.003,.012)),V(U1,0,.397,0,0,.046,.47,.046,new S0(.97,.12,.043));for(let H=0;H<12;H++){const Y=Q+H*2.4;V(U1,.053*Math.sin(Y),.52+H*.021,.053*Math.cos(Y),Y,.042,.049,.055,H>9?new S0(1.26,.13,.034):new S0(1.42,.77,.088))}};for(const[q,W]of G1.entries()){const $=_?.8:P,B=Kt(31692017+q),N=At=>.29+.71*re.smoothstep(At,.55,1.13),Q=Kt(31692207+q),V=Kt(22073169+q),H=Kt(31691701+q),Y=Kt(3169123+q),U=new lt,at=new lt,ct=new lt,et=W.map(([At,Ct])=>new ro(At,Ct)),J=et.slice(1).map((At,Ct)=>At.clone().sub(et[Ct]).normalize()),st=et.map((At,Ct)=>{const n0=J[Math.max(Ct-1,0)],Xt=J[Math.min(Ct,J.length-1)],b0=1/(1+n0.dot(Xt));return new ro(-n0.y-Xt.y,n0.x+Xt.x).multiplyScalar(b0)}),O=[{p:et[0],offset:st[0],s:0}];let tt=0;for(let At=0;At<J.length;At++){const Ct=et[At].distanceTo(et[At+1]),n0=Math.ceil(Ct/.094);for(let Xt=1;Xt<=n0;Xt++)O.push({p:et[At].clone().lerp(et[At+1],Xt/n0),offset:st[At].clone().lerp(st[At+1],Xt/n0),s:tt+Ct*Xt/n0});tt+=Ct}const ot=Kt(31690344+q),ft=Array.from({length:Math.ceil(tt/.54)+2},()=>ot()),vt=O.map(({s:At})=>{const Ct=At/.54,n0=Math.floor(Ct),Xt=re.lerp(ft[n0],ft[n0+1],re.smoothstep(Ct-n0,0,1));return{open:Xt,height:.491+Xt**3*(q?.104:.152)+v(ot,-.014,.024),lean:v(ot,-.025,.025)}}),ut=Kt(31690917+q),yt=Kt(31690918+q),mt=(At,Ct,n0,Xt)=>E(At.x,At.y,At.z,Ct.x,Ct.y,Ct.z,n0,Xt,k);for(let At=1;At<O.length;At+=2+Math.floor(3*ut())){const{p:Ct,offset:n0,s:Xt}=O[At],b0=n0.clone().normalize(),Y0=(O0,ve,X0)=>{const H0=re.clamp(O0,-Xt-.038,tt-Xt+.038);return new lt(Ct.x+H0*b0.y+ve*b0.x,X0,Ct.y-H0*b0.x+ve*b0.y)},d0=Y0(0,v(ut,-.072,.072),.442),q0=Y0(v(ut,-.057,.057),v(ut,-.082,.082),v(ut,.5,.6)),G0=v(ut,.025,.041);mt(d0,q0,G0,G0*.84);const{open:j0,height:z0}=vt[At];for(let O0=0;O0<5;O0++){const ve=O0*2.4+Xt+v(ut,-.52,.52),X0=Math.sin(ve),H0=Math.cos(ve),N0=Y0(X0*.146,H0*.138,v(ut,.558,.711)),ce=Y0(X0*.251,H0*.164,v(ut,.946,1.075));mt(q0,N0,G0*.53,.011),mt(N0,ce,.011,.006);const B0=Y0(X0*.32-H0*.091,H0*.22+X0*.063,Math.max(.539,z0+v(yt,-.04,.226)));mt(N0,B0,.009,.004);for(let pe=0;pe<2;pe++){const ge=N0.clone().lerp(B0,v(yt,.48,1)),ee=v(yt,.155,.262)*(pe===0||H0>0?1:-1),xe=X0*.287+v(yt,-.19,.18),ze=Y0(xe,ee,Math.max(.515,B0.y+v(yt,-.166,.123)));if(mt(ge,ze,.005,.002),yt()<j0*.37)continue;const Re=Math.ceil((16-5*j0)*Math.sqrt($));for(let je=0;je<Re;je++){const Je=ge.clone().lerp(ze,v(yt,.29,1)),To=Math.min(Je.y-.468,v(yt,.061,.103)),zo=v(yt,.48,2.79),No=yt()-.5,os=he(yt,2).multiplyScalar(v(yt,.18,.47)).lerp(new S0(.036,.039,.027),.41);if(_){const Un=-(b0.x*W0.ax+b0.y*W0.az)*ee;if(B()>(Un>.02?1:.61))continue;os.multiplyScalar(N(Je.y))}E0(u,Je.x,Je.y,Je.z,zo,ve+je*2.4,No,To,os)}}}}const wt=new Xo(2,2,2,O.length-1,8,8).toNonIndexed(),bt=wt.getAttribute("position"),Pt=new Float32Array(bt.count);for(let At=0;At<bt.count;At++){const Ct=Math.round((bt.getX(At)+1)*.5*(O.length-1)),{p:n0,offset:Xt,s:b0}=O[Ct],Y0=.5*(bt.getY(At)+1),d0=bt.getZ(At),q0=Math.min(b0,tt-b0);Pt[At]=q0;const G0=1-re.smoothstep(q0,0,.32),j0=re.smoothstep(Y0,0,.28),{height:z0,lean:O0,open:ve}=vt[Ct],X0=z0+.042*d0*d0+d0*(O0+.034*ve),H0=.134+O0*(1-Y0)+j0*(.109+.015*Math.sin(8*b0+2*d0)+.012*Math.sin(25*b0+9*Y0)-.029*Y0**7),N0=H0*Math.sqrt(Math.max(0,1-d0*d0))*G0,ce=(q===0&&b0<tt*.5?.098:.153)*(1-re.smoothstep(q0,0,.68)),B0=b0<tt*.5?ce-N0:N0-ce,pe=b0<tt*.5?J[0]:J[J.length-1],ge=1.382+.031*Math.sin(3.42*b0+q)+.022*Math.cos(10*b0+d0)-.054*d0**6-.046*G0;bt.setXYZ(At,n0.x+pe.x*B0+Xt.x*d0*H0,X0+(ge-X0)*Y0,n0.y+pe.y*B0+Xt.y*d0*H0)}wt.computeVertexNormals(),p.push(wt);const Tt=new Ms,Ft=new lt,Dt=new lt;for(let At=0;At<bt.count;At+=3){Tt.setFromAttributeAndIndices(bt,At,At+1,At+2),Tt.getNormal(Ft);const Ct=-(Ft.x*W0.ax+Ft.z*W0.az),n0=Ct>.63&&Math.abs(Ft.y)<.69&&Math.min(Pt[At],Pt[At+1],Pt[At+2])>.28,Xt=Math.floor(Tt.getArea()*(Ft.y<-.6||Ct<-.33?154:694)*$+Q());for(let b0=0;b0<Xt;b0++){Dt.lerpVectors(Tt.a,Tt.b,Q()).lerp(Tt.c,1-Math.sqrt(Q()));const Y0=.5+.3*Math.sin(4*Dt.x+6*Dt.z)+.2*Math.cos(10*Dt.z+7*Dt.x),d0=Math.sin(14*Dt.x+7*Dt.z-13*Dt.y),q0=Q()<.067+.12*Y0+.163*Math.max(0,Ft.y),G0=We(Dt,q0,Q(),!0),j0=n0?po(Dt):0;G0.multiplyScalar((.27+.47*Dt.y)*(.52+.86*Y0)*(.92+.15*d0)*(1-.44*j0));const z0=n0?Math.cos(8*Dt.x-10*Dt.z+5*Dt.y)*Math.sin(14*Dt.y+6*Dt.z):0,O0=(q0?.84:1.79)+.44*d0+v(Q,-.61,.61)+z0*.45,ve=Math.atan2(Ft.x,Ft.z)+.78*d0+v(Q,-.89,.89),X0=Math.min(Dt.y-.47,(q0?v(Q,.028,.066):v(Q,.039,.087))*(1-.39*j0)),H0=v(Q,-.93,.93);if(_&&G0.multiplyScalar(N(Dt.y)),(!_||q0||Ct>.43||Ft.y>.46||B()<.36)&&E0(Ct>.43||q0?_e:u,Dt.x,Dt.y,Dt.z,O0,ve,H0,X0,G0),n0&&Dt.y>.604&&Dt.y<1.34){Dt.y>.68&&Dt.y<1.23&&Y()<.048+.19*j0&&t1(Dt,Ft,!0,Y);const N0=H()<.5?-1:1,ce=H()<.41?2:1;for(let B0=0;B0<ce;B0++){const pe=N0*(B0?-1:1)*v(H,1.08,2.77);U.set(0,1,0).projectOnPlane(Ft).normalize().applyAxisAngle(Ft,pe).addScaledVector(Ft,v(H,.44,.91)).normalize(),at.crossVectors(U,Ft).normalize().applyAxisAngle(U,v(H,-.52,.52)),ct.crossVectors(at,U);const ge=v(H,.044,.093)*(1-.47*j0)*(1+.21*z0);ko.makeBasis(at,U,ct).scale($o.set(ge*v(H,.76,1.34),ge,ge*(1+.38*d0))).setPosition(Dt);const ee=We(Dt,H()<.11,H(),!0);if(_){if(B0&&ge<.079)continue;ee.multiplyScalar(N(Dt.y))}fi.add(ko,ee.multiplyScalar((.38+.4*Dt.y)*(.61+.67*Y0)*(1-.37*j0)))}}if(n0&&Dt.y>.68&&Dt.y<.87&&Ze()<.12+.23*z0){const N0=new lt(Ft.x*.47,-1,Ft.z*.47).addScaledVector(new lt(Ft.z,0,-Ft.x),v(Ze,-.69,.69)).normalize(),ce=Dt.clone().addScaledVector(N0,v(Ze,.068,.139));mt(Dt,ce,.0033,.0012);for(let B0=0;B0<6;B0++){const pe=Dt.clone().lerp(ce,(B0+1)/6),ge=N0.clone().applyAxisAngle(Ft,(B0%2?1:-1)*v(Ze,.24,1.36)),ee=ge.clone().cross(Ft).normalize().applyAxisAngle(ge,v(Ze,-.67,.67)),xe=Math.min(v(Ze,.042,.086),(pe.y-.478)*.88);ko.makeBasis(ee,ge,ee.clone().cross(ge)).scale($o.set(xe*v(Ze,.84,1.18),xe,xe)).setPosition(pe),es.add(ko,We(pe,!1,Ze(),!0).multiplyScalar(_?.78*N(pe.y):.78))}}if(!q&&Dt.y>1.09&&Ft.y>.26&&V()<.008){const N0=Dt.clone().addScaledVector(Ft,.065),ce=Math.atan2(Ft.x,Ft.z),B0=new lt(Math.cos(ce),0,-Math.sin(ce)),pe=Dt.clone().lerp(N0,.48).addScaledVector(B0,.009);mt(Dt,pe,.005,.004),mt(pe,N0,.004,.003);for(const ge of[-1,1]){const ee=pe.clone().addScaledVector(B0,.023*ge).addScaledVector(Ft,.011);mt(pe,ee,.0027,.0014),E0(di,ee.x,ee.y,ee.z,1.29,ce+ge*1.24,.18*ge,.043,new S0(.092,.137,.046))}Al(N0,v(V,.48,1.37),ce,v(V,.044,.062))}}}}{const q=Ge([-165.46,31.77],[3.83,-2.46]),W=(at,ct,et,J)=>[...U0(P0,...dt(q,at,-et)),ct,J],$=Ut([W(3.49,Ds-.01,.289,.052),W(3.63,.91,.291,.045),W(3.71,1.31,.248,.039),W(3.96,1.77,.24,.046),W(3.86,2.11,.225,.037),W(3.73,2.48,.254,.043),W(3.38,2.68,.29,.031),W(3.11,2.77,.291,.027),W(2.86,2.79,.281,.023),W(2.72,2.96,.274,.019),W(2.23,3.04,.28,.015),W(1.9,3.18,.31,.009),W(1.47,2.95,.27,.004)]),B=Kt(31673169),N=Kt(31673170),Q=(at,ct,et)=>E(at.x,at.y,at.z,ct.x,ct.y,ct.z,et,et*.48,k),V=$.getPoint(.25),H=Ut([[...U0(P0,V.x,V.z),V.y,.034],W(4.11,1.98,.182,.029),W(4.16,2.26,.192,.026),W(4.01,2.53,.243,.022),W(3.86,2.81,.269,.019),W(3.49,3.01,.291,.016),W(3.16,3.24,.312,.012),W(2.64,3.14,.29,.008),W(2.01,3.28,.32,.005)]),Y=Kt(31672207),U=Kt(3167391);for(const[at,ct]of[[$.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[$.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[H.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[$.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const et=Ut([[...U0(P0,at.x,at.z),at.y,.019],...ct.map(([J,st,O],tt)=>W(J,st,O,.016-.003*tt))]);for(let J=0;J<13;J++){const st=et.getPoint((J+.6)/13),[O,tt]=U0(q,st.x,st.z),[ot,ft]=dt(q,Math.max(1.31,O+v(U,-.225,.17)),tt-v(U,.01,.178)),vt=new lt(ot,st.y+v(U,-.1,.236),ft);if(Q(st,vt,.005),!(J<3||U()<.23))for(let ut=0;ut<Math.ceil(23*P);ut++){const yt=st.clone().lerp(vt,v(U,.23,1));E0(g,yt.x,yt.y,yt.z,v(U,.55,2.6),ut*2.4+J,U()-.5,v(U,.056,.108),he(U,1).multiplyScalar(v(U,.58,1.16)))}}}Ut([W(3.57,Ds-.01,.329,.029),W(3.81,.91,.297,.023),W(3.92,1.24,.318,.02),W(3.9,1.58,.295,.026),[...U0(P0,V.x,V.z),V.y,.027]]);for(const[at,ct]of[[V,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[V,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[$.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[H.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[$.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[$.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[$.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const et=at.y>2.4,J=Ut([[...U0(P0,at.x,at.z),at.y,et?.019:.008],...ct.map(([st,O],tt)=>W(st,O,O>3.3?.448:.312,.004+(et?.014:.004)*(1-(tt+1)/ct.length)))]);for(let st=0;st<ct.length*2;st++){const O=J.getPoint((st+1)/(2*ct.length)),[tt,ot]=U0(q,O.x,O.z),[ft,vt]=dt(q,Math.min(4.47,Math.max(et?1.27:3.58,tt+(st%2?1:-1)*v(Y,.095,.273))),ot-v(Y,.043,.109)),ut=new lt(ft,Math.min(4.02,O.y+v(Y,-.084,.23)),vt);if(Q(O,ut,et?.006:.003),!et)continue;const yt=Math.ceil(14*P);for(let mt=0;mt<yt;mt++){const wt=O.clone().lerp(ut,(mt+.5)/yt);E0(u,wt.x,wt.y,wt.z,v(Y,.43,2.5),st+mt*2.4,Y()*6,v(Y,.054,.104),he(Y,1).multiplyScalar(.73)),tt<1.72&&mt>=yt-4&&E0(m,wt.x,wt.y,wt.z,Y()*6,mt*2.4,Y()*6,v(Y,.039,.064),fs(Y).multiplyScalar(.68))}}}for(const[at,ct,et]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const J=H.getPoint(at),[st,O]=U0(q,J.x,J.z),tt=(ft,vt,ut)=>{const[yt,mt]=dt(q,st+ft,O-ut);return new lt(yt,Math.min(3.34,J.y+vt),mt)},ot=tt(.66*ct,.45*et,.044);Q(J,ot,.005);for(let ft=0;ft<6;ft++){const vt=tt(ct+v(Y,-.11,.11),et+v(Y,-.13,.09),v(Y,.05,.17));Q(ot,vt,.003);for(let ut=0;ut<Math.ceil(9*P);ut++){const yt=ot.clone().lerp(vt,Y());E0(h,yt.x,yt.y,yt.z,v(Y,.78,2.4),ut*2.4+ft,Y()*6.28,v(Y,.067,.106),he(Y,1))}if(at>.84)for(let ut=0;ut<5;ut++){const yt=vt.clone().lerp(ot,v(Y,0,.29));E0(m,yt.x,yt.y,yt.z,Y()*6,2.4*ut,Y()*6,v(Y,.041,.063),new S0(.58,.038,.171).multiplyScalar(v(Y,.74,1.29)))}}}for(let at=0;at<22;at++){const ct=$.getPoint(.46+.54*at/22),[et,J]=U0(q,ct.x,ct.z),st=(vt,ut,yt)=>{const[mt,wt]=dt(q,Math.min(4.24,et+vt),J-yt);return new lt(mt,Math.min(3.36,ct.y+ut),wt)},O=at%3===0?1:-1,tt=et>3.72?.21:.45,ot=st(O*v(B,.04,.18),v(B,.055,.27),v(B,.025,.075));Q(ct,ot,.006);const ft=at>7&&B()<.35;for(let vt=0;vt<4;vt++){const ut=st(O*v(B,.13,tt),v(B,et>3?.15:-.14,.52),v(B,.045,.171));Q(ot,ut,.003);const yt=Math.ceil(10*P);for(let mt=0;mt<yt;mt++){const wt=ot.clone().lerp(ut,(mt+.72)/yt);E0(h,wt.x,wt.y,wt.z,v(N,.45,2.57),mt*2.4+at,N()*6.28,v(N,.064,.105),he(N,1)),ft&&mt>=yt-2&&E0(m,wt.x,wt.y,wt.z,N()*6,mt*2.4,N()*6,v(N,.033,.054),fs(N))}}}}{const q=Kt(317029740),W=(ct,et,J)=>{const[st,O]=dt(W0,ct,et);return new lt(st,J,O)},$=(ct,et,J)=>(E(ct.x,ct.y,ct.z,et.x,et.y,et.z,J,J*.57),et),B=(ct,et,J)=>{const st=q()*Math.PI*2;for(let O=0;O<5;O++){const tt=J?new S0(.145,.196,.057):new S0(.04,.086,.041);E0(g,ct.x,ct.y,ct.z,v(q,.68,2.19),st+O*2.4,v(q,-.68,.68),et*v(q,.67,1.19),tt.multiplyScalar(v(q,.68,1.43)))}},N=(ct,et,J)=>{const st=ct.clone().lerp(et,.58);st.y+=.082,$(ct,st,.009),$(st,et,.006);for(let O=0;O<9;O++){const tt=O<4?ct.clone().lerp(st,.19+.2*O):st.clone().lerp(et,(O-4)*.25),ot=O*2.4+q(),ft=tt.clone().add(new lt(J*Math.cos(ot),v(q,-.105,.146),J*Math.sin(ot)));if($(tt,ft,.003),B(ft,.125,O>6),B(ft.clone().lerp(tt,.52),.103,!1),O<3||q()<.2)continue;const vt=new S0(v(q,.42,.78),.021,v(q,.3,.62));for(let ut=0;ut<Math.ceil(6*Math.sqrt(P));ut++){const yt=ft.clone().lerp(tt,v(q,0,.46));yt.x+=v(q,-.033,.033),yt.z+=v(q,-.032,.032),E0(m,yt.x,yt.y,yt.z,v(q,.33,2.66),ut*2.4,q()*6,v(q,.029,.055),vt.clone().multiplyScalar(v(q,.66,1.34)))}}},Q=W(-.152,-1.31,2.285),V=W(.064,-1.128,2.62),H=W(-.205,-1.745,2.285);for(const[ct,et,J]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])N(et<-1.69?H:Q,W(ct,et,J),.139);for(const[ct,et,J]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])N(V,W(ct,et,J),.115);N(W(.005,1.16,2.555),W(-.15,1.49,2.83),.15);for(let ct=0;ct<17;ct++){const et=2.4*ct,J=W(-.38,-1.79,.013),st=$(J,W(-.44-.173*Math.cos(et),-1.79+.27*Math.sin(et),v(q,.119,.314)),.007);B(st,.112,!0),B(st.clone().lerp(J,.36),.1,!1)}const Y=(ct,et,J,st,O)=>{const tt=W(ct,et,J),ot=$(tt,W(ct+.019,et-.035,J+.36*O),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,ut=st*v(q,.36,1),yt=W(ct+ut*Math.sin(vt),et+ut*Math.cos(vt),J+O*v(q,.45,1));$(ot,yt,.006);for(let mt=0;mt<4;mt++)B(yt.clone().lerp(ot,.19*mt),.105,ft%4===0)}};Y(-.49,-3.975,0,.276,.397),Y(-.55,-4.53,0,.33,.534),Y(-.43,-1.78,.015,.213,.295),Y(1.255,1.077,.318,.138,.805),Y(1.835,1.073,.318,.127,1.08),Y(2.186,1.081,.318,.13,.916),N(H,W(-.345,-2.351,2.139),.123),N(H,W(-.426,-1.958,2.43),.154),N(V,W(.224,-.465,2.736),.099);const U=Kt(3170175),at=(ct,et,J)=>{const st=ct.clone().lerp(et,.61);st.y+=v(U,.024,.079),$(ct,st,.009),$(st,et,.005);const O=Math.ceil(19*Math.sqrt(P));for(let tt=0;tt<O;tt++){const ot=st.clone().lerp(et,U()),ft=Math.min(ot.y-.51,v(U,.043,.082)),vt=new S0(.058,.078,.043).multiplyScalar(v(U,.27,.94));E0(_e,ot.x,ot.y,ot.z,v(U,1.37,2.66),J+v(U,-1.25,1.25),U()-.5,ft,vt)}};for(let ct=0;ct<9;ct++){const et=-.52-.371*ct,J=1.77+v(q,-.045,.045),st=$(W(et,J,.455),W(et+.05,J-.026,.637),v(q,.021,.038));for(let O=0;O<(ct===5?1:4);O++){const tt=W(et+v(U,-.16,.1),v(U,1.368,1.465),v(U,.558,.686));at(st,tt,Math.atan2(-W0.cx,-W0.cz))}for(let O=0;O<5;O++){const tt=W(et+v(q,-.2,.2),J+v(q,-.22,.24),v(q,.73,.88));$(st,tt,.014),O%2===0&&B(tt,.078,!1)}}for(let ct=0;ct<5;ct++){const et=1.57+ct*.099,J=W(-3.55-.107*Math.sin(ct*.79),et,.45),st=$(J,W(-3.671,et+v(q,-.074,.074),v(q,.53,.608)),.028);for(let O=0;O<4;O++){const tt=$(st,W(v(q,-3.88,-3.61),et+v(q,-.122,.122),v(q,.69,.79)),.016);O%2&&B(tt,.084,!1);const ot=(ct+q())*Math.PI/5,ft=W(-3.6-.318*Math.sin(ot),1.775-.315*Math.cos(ot),v(q,.55,.68));$(st,ft,.007),ct!==2&&O%2&&at(st,ft,Math.atan2(-W0.ax,-W0.az));const vt=Math.ceil((ct===2?5:16)*Math.sqrt(P));for(let ut=0;ut<vt;ut++){const yt=ft.clone().lerp(st,v(q,0,.56));E0(_e,yt.x,yt.y,yt.z,v(q,.32,2.46),ut*2.4,q()-.5,Math.min(v(q,.056,.09),yt.y-.51),he(q,1).multiplyScalar(v(q,.37,.83)))}}}}for(const q of[fi,di,Me,es])for(let W=0;W<q.mats.length;W++)_e.mats.push(q.mats[W]),_e.cols.push(q.cols[W]);const ui=[0,2,3,0,3,4,0,4,5,0,5,6],mi=q=>{const W=[];for(let $=0;$<8*q;$+=8)W.push($,$+1,$+3,$,$+3,$+5,$,$+5,$+7);return W};c.add(..._e.leafBatches("elena-gate-hedge",_?2:0,Oe));const El=[pi.build("patio-hibiscus-petals"),U1.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",_?20:0,ui),...u.leafBatches("hedge-leaves",_?16:0,ui),g.build("big-leaves"),...m.leafBatches("bougainvillea",_?20:0,mi(3)),...d.leafBatches("flowers",_?24:0,mi(5)),l.build("fan-palms"),i.build("feather-palms"),f.build("blades"),r.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Nt.build("elena-straps")];if(S.vertexCount){const q=new Te(S.build(),t.ironBlack);q.castShadow=!0,q.receiveShadow=!0,c.add(q)}for(const q of El)q&&c.add(q);const $n=(q,W,$)=>{if(!q.length)return;const B=Us(q),N=new Te(B,W);N.castShadow=!0,N.receiveShadow=!0,N.name=$,c.add(N)};return $n(M,t.bark,"trunks"),k.length&&$n(k,_1(new S0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),va.push(...Qt),$n(va,_1(new S0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),$n(A,t.palmBark,"palm-trunks"),$n(T,t.foliageCore,"hedge-cores"),$n(p,t.foliageCore,"foliage-cores"),$n(w,t.soilMound,"soil-mounds"),{group:c,obstacles:I,emitters:G}}function Us(t){const o=[],e=[],n=[],s=[];for(const a of t){const h=(a.index,a),u=o.length/3,g=h.getAttribute("position"),m=h.getAttribute("normal"),d=h.getAttribute("uv");for(let l=0;l<g.count;l++)o.push(g.getX(l),g.getY(l),g.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),d?n.push(d.getX(l),d.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+u);else for(let l=0;l<g.count;l++)s.push(u+l);a.dispose()}const c=new Fo;return c.setAttribute("position",new Ye(o,3)),c.setAttribute("normal",new Ye(e,3)),c.setAttribute("uv",new Ye(n,2)),c.setIndex(o.length/3>65535?new u2(s,1):new m2(s,1)),c.computeBoundingSphere(),c}let ao=[],qa=[];function Ps(t,o,e,n,s=28){const c=new Qr(t.map(([a,h])=>new ro(a,h)),s);return c.translate(o,e,n),c}function Nr(t,o,e=0){for(const n of Gs)if(jn(n,t,o).d<=n.hw+e)return!0;for(const n of ss)if(ms(n,t,o,e))return!0;return t>Le.x0-e&&t<Le.x1+e&&o>Le.z0-e&&o<Le.z1+e}function Zf(){const t=[];for(const e of Gs)for(const n of $5(e,e.front))t.push([ps(n)]);t.push([ps(Be(P0,-2.6,gs+.01,-te-.3,te+.3))]);for(const{side:e,bays:n}of Ka)for(const s of n)t.push([ps(Be(P0,s-pa/2-.04,s+pa/2+.04,e*(te+.25),e*(te+Ha+.12)))]);t.push([ps(Be(P0,io.a0,io.a1,-io.hw,io.hw))]),t.push([ps(Be(P0,Go.a0-.01,Go.a1+.3,-1.7-.32,Go.hw+.32))]),t.push([ps(Be(xo,-1,ns+1.05,-to-.3,to+.3))]),t.push([ps([[Le.x0,Le.z0],[Le.x1,Le.z0],[Le.x1,Le.z1],[Le.x0,Le.z1]])]);for(const e of Ic)t.push([ps(e)]);t.push([ps(_2)]),t.push([ps(Be(F1,-.4,4.55,-.6,.6))]),t.push([ps(Be(fo,-1.2,xs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([ps(o)]),t}function ps(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function o2(t,o,e){for(const n of t){if(!lo(o,e,n[0]))continue;let s=!1;for(let c=1;c<n.length;c++)lo(o,e,n[c])&&(s=!0);if(!s)return!0}return!1}function Wo(t){return(o,e,n,s,c,a,h)=>{const u=(e+n)/2,g=(s+c)/2,m=t.p[0]+t.d[0]*u+t.n[0]*g,d=t.p[1]+t.d[1]*u+t.n[1]*g;o.obox(m,d,t.d[0],t.d[1],Math.abs(n-e),Math.abs(c-s),a,h)}}function Jf(t){const o=Oo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,c=Math.cos(s),a=Math.sin(s),h=o.height+.963-.82;t.painted.obox(e,n,c,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],g=(l,i)=>new lt(e+c*l+a*i,h+.3,n-a*l+c*i),m=18;for(const l of[-.48,.48]){const i=g(l,0),f=Ps(u,i.x,h,i.z,m),{position:r,normal:p,uv:w}=f.attributes,b=t.painted.vertexCount;for(let z=0;z<r.count;z++)t.painted.vertex([r.getX(z),r.getY(z),r.getZ(z)],[p.getX(z),p.getY(z),p.getZ(z)],w.getX(z),w.getY(z));const x=f.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));f.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:m},(k,A)=>{const T=2*Math.PI*A/m;return[i.x+z*Math.sin(T),i.z+z*Math.cos(T)]});t.painted.horizontal(M,h+y,S)}}const d=[g(-.48,.41),g(-.48,.5),g(.48,.5),g(.48,.41)];for(const l of d.slice(1,3))ao.push(new Ga(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<d.length;l++)ao.push(new Fn(new w2(d[l-1],d[l]),1,.022,8,!1))}function Qf(t,o,e,n,s,c){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],h=a(e,.02),u=a(n,.02),g=a(n,c),m=a(e,c),d=s-c*.38;t.awning.quad([h[0],s,h[1]],[m[0],d,m[1]],[g[0],d,g[1]],[u[0],s,u[1]]),t.awning.quad([m[0],d,m[1]],[m[0],d-.2,m[1]],[g[0],d-.2,g[1]],[g[0],d,g[1]]);const l=Wo(o);for(const i of[e+.05,n-.05])l(t.ironB,i-.01,i+.01,0,c,d-.02,d)}function td(t,o,e,n,s){const c=Wo(o),a=s/2;Rs(t,c,e,.85,n+.1,n+2.15),c(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])c(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);c(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)c(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){c(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let r=.08;r<.9;r+=.12)c(t.ironB,e+f*a-.009,e+f*a+.009,r-.009,r+.009,n,n+.95)}if(Uc(o))return;const h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=n+2.55,g=h(e-a-.15,0),m=h(e+a+.15,0),d=h(e+a+.15,1.15),l=h(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[d[0],u-.42,d[1]],[m[0],u,m[1]],[g[0],u,g[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),t.soffit.quad([g[0],u-.05,g[1]],[m[0],u-.05,m[1]],[d[0],u-.46,d[1]],[l[0],u-.46,l[1]]),c(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const f of[-1,1])c(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,u-.5,u-.42),c(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,u-1.1,u-.42)}function ed(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new L1(t);return e.colorSpace=Wc,e.anisotropy=4,fe({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function yr(t,o,e,n,s=t.pane){const c=n-.51,[a,h]=dt(o,e,0);for(const u of[-.077,.077])for(const g of[-.077,.077])Ee(t.ironB,o,e+u-.006,e+u+.006,g-.006,g+.006,c,c+.245);if(o===P0){ao.push(Ps([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,c+.202,h));for(const[d,l]of[[.252,.132],[.28,.084],[.345,.019]])ao.push(new gn(l,.004,6,24).rotateX(Math.PI/2).translate(a,c+d,h));const u=Be(o,e-.074,e+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,r]=u[(d+1)%u.length];s.quad([l,c,i],[f,c,r],[f,c+.244,r],[l,c+.244,i])}t.ironB.horizontal(Be(o,e-.083,e+.083,-.083,.083),c+.244,!1);let g=Be(o,e-.09,e+.09,-.09,.09),m=c-.012;for(const[d,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Be(o,e-d,e+d,-d,d);for(let f=0;f<4;++f){const r=(f+1)%4;t.ironB.quad([g[f][0],m,g[f][1]],[g[r][0],m,g[r][1]],[i[r][0],c-l,i[r][1]],[i[f][0],c-l,i[f][1]])}g=i,m=c-l}t.ironB.horizontal(g,m,!1)}else Ee(t.pane,o,e-.074,e+.074,-.074,.074,c,c+.245);Ee(t.ironB,o,e-.09,e+.09,-.09,.09,c-.012,c+.01),ao.push(Ps([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,c+.245,h)),o===P0?ao.push(Ps([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,c-.07,h)):ao.push(Ps([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,c-.07,h))}function s2(t,o,e,n,s,c,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],g=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,d=g+u[0]*(n/2),l=m+u[1]*(n/2),i=[u[0]*h,u[1]*h];t.timber.obox(d,l,i[0],i[1],n,.035,s,s+.06),t.timber.obox(d,l,i[0],i[1],n,.035,c-.06,c);for(const f of[-1,1])t.timber.obox(d+u[0]*f*(n/2-.025),l+u[1]*f*(n/2-.025),i[0],i[1],.05,.035,s,c);for(let f=s+.08;f<c-.08;f+=.055)t.timber.obox(d,l,i[0],i[1],n-.08,.026,f,f+.035)}function Do(t,o,e,n,s,c,a,h=t.timber){o(h,e,e+.05,a,a+.035,s,c),o(h,n-.05,n,a,a+.035,s,c),o(h,e,n,a,a+.035,s,s+.06),o(h,e,n,a,a+.035,c-.06,c);for(let g=s+.08;g<c-.08;g+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,g,g+.035)}function Tc(t,o,e,n,s,c,a,h=!1){const u=n/2+.06,g=.016,m=h?-.005:.01;for(let d=e-u+.05;d<=e+u-.04;d+=.105)o(t.ironG,d-g/2,d+g/2,a-g,a,s-.02,c+.02);for(const d of[s+.05,(s+c)/2,c-.05])o(t.ironG,e-u,e+u,a-g*1.4,a+.004,d-.012,d+.012),o(t.ironG,e-u-.01,e-u+.01,m,a,d-.01,d+.01),o(t.ironG,e+u-.01,e+u+.01,m,a,d-.01,d+.01);if(h)for(const d of[e-u,e+u])o(t.ironG,d-.008,d+.008,a-g,a,s-.02,c+.02);else for(let d=s+.2;d<c-.1;d+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,a,d-.008,d+.008),o(t.ironG,e+u-.008,e+u+.008,.02,a,d-.008,d+.008);o(t.painted,e-u-.08,e+u+.08,0,a+.07,c+.03,c+.1),o(t.painted,e-u-.04,e+u+.04,0,a+.04,c+.1,c+.15),o(t.terra,e-u-.05,e+u+.05,0,a+.05,s-.1,s-.03)}let Ya=[];function ul(t,o,e,n){t({obox:(c,a,h,u,g,m,d)=>Ya.push([c,a,d,n])},o-.01,o+.01,0,.002,e,e+.01)}function Rs(t,o,e,n,s,c){const a=n/2;ul(o,e,s-.11,a+.08);const h=.17;o(t.glass,e-a,e+a,-.02,.006,s,c),o(t.painted,e-a-.12,e-a,0,h,s-.02,c+.12),o(t.painted,e+a,e+a+.12,0,h,s-.02,c+.12),o(t.painted,e-a-.12,e+a+.12,0,h,c,c+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,c+.12,c+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,c),o(t.timberDark,e-a,e+a,0,.02,s+(c-s)*.62,s+(c-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,h-.02,s-.11,s-.06)}function od(t,o,e,n,s){const c=n/2,a=2.12,h=s()<.7?t.timber:t.timberDark;o(h,e-c,e+c,-.04,0,0,a);const u=n>1.15?2:1,g=n/u;for(let m=0;m<u;m++){const d=e-c+m*g;for(let l=0;l<3;l++){const i=.18+l*.64;o(h,d+.09,d+g-.09,0,.022,i,i+.52)}o(t.ironB,d+g*(m===0?.85:.15)-.015,d+g*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-c-.09,e-c,-.04,.1,0,a+.09),o(t.timberDark,e+c,e+c+.09,-.04,.1,0,a+.09),o(t.timberDark,e-c-.09,e+c+.09,-.04,.1,a,a+.09),o(t.painted,e-c-.24,e-c-.09,0,.2,0,a+.24),o(t.painted,e+c+.09,e+c+.24,0,.2,0,a+.24),o(t.painted,e-c-.24,e+c+.24,0,.2,a+.09,a+.24),o(t.terra,e-c-.05,e+c+.05,0,.34,0,.11),o(t.ceramic,e+c+.32,e+c+.54,0,.015,1.55,1.72),o(t.coir,e-c+.08,e+c-.08,.36,.86,0,.018),o(t.timberDark,e-c+.06,e+c-.06,.34,.36,0,.02),o(t.painted,e-c-.4,e-c-.32,0,.025,1.18,1.28),o(t.painted,e-c-.385,e-c-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+c+.3,e+c+.58,0,.1,1,1.32),ul(o,e+c+.44,1,.13),o(t.ironB,e+c+.34,e+c+.54,.1,.106,1.24,1.26))}function ml(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Br(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function vl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function sd(t,o,e){const n=Wo(o),s=(i,f,r=0)=>[o.p[0]+i*o.d[0]+r*o.n[0],f,o.p[1]+i*o.d[1]+r*o.n[1]],c=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,g=e?.84:.76,m=e?.11:.98,d=m+g+(e?.3:.18),l=(i,f,r,p=r,w=o.H)=>{t.stucco.quadUV(s(f,p),s(i,r),s(i,w),s(f,w),[o.len-f,p],[o.len-i,r],[o.len-i,w],[o.len-f,w])};l(0,o.len,-.02,-.02,c),l(0,m,c),l(m+g,d,c),l(d+g,o.len,c);for(const i of[m,d]){const f=i+g;t.stucco.quad(s(i,c,u),s(i,c),s(i,a),s(i,a,u)),t.stucco.quad(s(f,c),s(f,c,u),s(f,a,u),s(f,a)),n(t.painted,i,f,u,.018,c-.036,c),t.painted.quad(s(i,c-.036),s(i,c-.036,.018),s(f,c-.036,.018),s(f,c-.036));const r=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=i+g*x/12,y=i+g*(x+1)/12,S=r(x/12),M=r((x+1)/12);l(z,y,S,M),t.stucco.quad(s(z,S,u),s(z,S),s(y,M),s(y,M,u)),t.timberDark.quad(s(y,a-.04,u),s(z,a-.04,u),s(z,S,u),s(y,M,u))}t.glass.quad(s(f,c,u),s(i,c,u),s(i,a-.04,u),s(f,a-.04,u)),n(t.timberDark,i,f,u,-.08,a-.055,a-.024),t.timberDark.quad(s(i,a-.055,u),s(i,a-.055,-.08),s(f,a-.055,-.08),s(f,a-.055,u));for(const x of[i,f-.032])n(t.timberDark,x,x+.032,u,-.08,c,a-.055);const p=e?.385:.345,w=c+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&i===m?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?f-.033-p*y:i+.033,k=-.073+p*S,A=(D,j,F)=>s(M+D*y+F*S,j,k-D*S+F*y),[T,,I]=A(0,0,0),G=Wo({p:[T,I],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),P=x?f-.033:i+.033;for(const D of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const _=.036,E=(D,j,F,C)=>{G(t.timber,D,j,-.019,.019,F,C),t.timber.quad(A(D,F,-.019),A(D,F,.019),A(j,F,.019),A(j,F,-.019))};E(0,_,w,b),E(p-_,p,w,b);const L=(w+b)/2,R=e?21:11;for(const[D,j]of[[w,w+.05],[L-.03,L+.03],[b-.05,b]])E(_,p-_,D,j);for(const D of[w+.05,L+.03])for(let j=0;j<R;j++){const F=D+.003+j*(e?.0425:.041),C=_,K=p-_;t.timber.quad(A(K,F,.015),A(C,F,.015),A(C,F+.032,-.014),A(K,F+.032,-.014)),t.timberDark.quad(A(C,F,.015),A(K,F,.015),A(K,F+.026,-.014),A(C,F+.026,-.014)),t.timberDark.quad(A(C,F+.026,-.014),A(K,F+.026,-.014),A(K,F+.032,-.014),A(C,F+.032,-.014))}}}}function nd(t,o){const e=Wo(o),n=(b,x,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],x,o.p[1]+b*o.d[1]+z*o.n[1]],s=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},c=2.96,a=5.16,h=o.len-.095,u=b=>o.len-.126*b,g=(b,x,z)=>{const y=_=>[n(0,_,0),n(o.len,_,0),n(u(.945),_,.945),n(0,_,.945)],[S,M,k,A]=y(x),[T,I,G,P]=y(z);b.quad(S,A,k,M),b.quad(T,I,G,P),b.quad(k,A,P,G),b.quad(A,S,T,P),b.quad(M,k,G,I)};g(t.painted,c-.17,c-.025),g(t.terra,c-.025,c),s(t.timberDark,0,h,.77,.895,a,a+.105),s(t.painted,0,h,.79,.946,a+.105,a+.21),s(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){s(t.timber,b-.05,b+.05,.78,.88,c,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const d=(b,x)=>{s(t.timber,b,x,.803,.863,c+.845,c+.89),s(t.timber,b,x,.807,.859,c+.055,c+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,c+.09,c+.845)}};let l=0;for(const b of m)d(l,b-.05),l=b+.05;d(l,h);const i=.99,f=o.H-.09,r=a+.21,p=b=>n(b*o.len/u(i),f-.085,0),w=b=>n(b,r-.085,i);t.soffit.quad(p(0),w(0),w(u(i)),p(u(i)));for(let b=0;b<17;b++){const x=u(i)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),T=n(S*o.len/u(i),f+k,0),I=n(M*o.len/u(i),f+A,0),G=n(M,r+A,i),P=n(S,r+k,i);t.eaveClay.quad(T,I,G,P);const _=n(S,r+k-.032,i),E=n(M,r+A-.032,i);t.eaveClay.quad(E,_,P,G),t.painted.quad(w(M),w(S),_,E),!b&&!y&&t.painted.quad(w(S),p(S),T,P),b===16&&y===5&&t.painted.quad(p(M),w(M),G,I)}}}function ad(t,o,e){const n=Wo(o),s=o.len;if(s<2.4)return;const c=Math.max(1,Math.floor((s-.6)/2.7)),a=s/c,h=E2.some(({facade:g})=>[o.p,o.q].every(([m,d])=>g.some(([l,i])=>Math.hypot(m-l,d-i)<.001))),u=o.H>4.5;for(let g=0;g<c;g++){const m=a*(g+.5),d=e(),l=d<.62&&e()<.55;if(!h&&d<.62?(Rs(t,n,m,.8,1,2),l?(Do(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),Do(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(Do(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),Do(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&d<.8&&(Rs(t,n,m,.5,1.45,1.95),Tc(t,n,m,.5,1.45,1.95,.1)),u&&e()<.85){const i=e()<.5;vl(o.p,o.q)||(Rs(t,n,m,.8,3.55,4.75),i?(Do(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),Do(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(Do(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),Do(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&ml(t,n,m+.9,.3)}s>3&&e()<.6&&Br(t,n,s-.25,o.H)}function cd(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const c of[-1,1])t.painted.obox(o+c*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function rd(t,o,e,n){Rs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function id(t,o,e,n,s,c){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=c.p[0]+c.d[0]*e+c.n[0]*.24,h=c.p[1]+c.d[1]*e+c.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function ld(t,o,e,n,s,c){const{at:a,y:h}=fc.lamp,u=h-.12,g=h+.27,m=Wo(o),d=(M,k,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*k,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*k],[l,,i]=d(0,c,u);m(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),m(t.ironB,a-.014,a+.014,.022,c+.012,u-.109,u-.085);const f=[[.018,-.29],[c-.16,-.2],[c-.04,-.13],[c,-.16],[c-.025,-.22],[c-.076,-.2],[c-.056,-.17]].map(([M,k])=>new lt(...d(0,M,u+k)));ao.push(new Fn(new Mn(f),24,.011,6,!1)),ao.push(Ps([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,i));const r=new Pe,p=(M,k)=>[d(-M,c-M,k),d(M,c-M,k),d(M,c+M,k),d(-M,c+M,k)],w=p(.079,u),b=p(.142,g),x=p(.167,g+.03),z=p(.063,g+.164);for(let M=0;M<4;M++){const k=(M+1)%4;r.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new w2(new lt(...w[M]),new lt(...b[M]));ao.push(new Fn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,g,g+.03],[.066,g+.164,g+.195]])m(t.ironB,a-M,a+M,c-M,c+M,k,A);ao.push(Ps([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,g+.195,i));const y=new Te(r.build(),fe({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new Te(Ps([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),s.push({x:l,y:u+.11,z:i,hanging:!1})}const hd=f3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Vr({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function fd(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function gl(t,o,e,n){const s=(c,a)=>new lt(t.p[0]+t.d[0]*(o+c)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+c)+t.n[1]*n);for(const c of[-1,1]){const a=s(.049*c,0),h=new Mn([s(0,-.094),a,s(0,.094)]);ao.push(new Fn(h,2,.008,6,!1))}}function dd(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function pd(t,o,e){const n=Uo,s=n+2.035,c=.6,a=.495,h=.58,u=(d,l,i)=>[o.p[0]+d*o.d[0]+l*o.n[0],i,o.p[1]+d*o.d[1]+l*o.n[1]],g=(d,l,i,f,r)=>t.painted.quad(u(d,i,r),u(d,f,r),u(l,f,r),u(l,i,r)),m=t.timberDark.seed;for(const d of[.4,2.3]){const l=Math.min(Math.max(d,c),o.len-c);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const r=l+f*a*.5;Do(t,e,r-a*.5+.004,r+a*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,r-.242,r+.242,.058,.069,n+.87,n+.928);const p=l+f*(a+h)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,n,s+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const i=f=>s-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const r=l-a+f*a/8,p=r+a/8,w=i(r),b=i(p);t.painted.quad(u(p,.11,b),u(r,.11,w),u(r,.11,s+.075),u(p,.11,s+.075)),t.painted.quad(u(p,.11,b),u(p,0,b),u(r,0,w),u(r,.11,w))}e(t.painted,l-h,l+h,-.006,.145,s+.075,s+.115),g(l-h,l+h,.11,.145,s+.075)}t.timberDark.seed=m}const $r=Ln.find(t=>t.id==="6165501UF1366N_part5").ring,pc=$r.slice(38,42),ca=Ln.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Vs=(t,o)=>t[0]===o[0]&&t[1]===o[1];function ud(t){for(let o=32;o<=36;o++)if(Vs(t.p,$r[o])&&Vs(t.q,$r[o+1]))return!0;return!1}function qc(t,o,e){const n=Math.hypot(o[0]-t[0],o[1]-t[1]),s=[(o[0]-t[0])/n,(o[1]-t[1])/n];return{p:t,q:o,d:s,n:[s[1],-s[0]],len:n,H:e,kind:"pool"}}const wl=3.26;function md(t,o){const e=wl,n=e+.14,s=(p,w)=>qc(p,w,o),[c,a,h,u]=pc;for(const p of[s(c,a),s(a,h),s(h,u)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),k1(t,p);const g=s(a,h),m=Wo(g),d=(p,w)=>[a[0]+p*g.d[0]+w*g.n[0],a[1]+p*g.d[1]+w*g.n[1]],l=(p,w,b)=>{const[x,z]=d(p,w);return[x,b,z]},i=(p,w,b,x,z,y)=>p.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),f=[c,a,h,u,d(4.18,1.94),d(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let p=3;p<f.length;p++){const[w,b]=f[p],[x,z]=f[(p+1)%f.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const r=(p,w,b,x,z)=>{const y=(T,I,G,P)=>[[T-.036,G],[T+.036,G],[T+.036,P],[T-.036,P]].map(([_,E])=>[p.p[0]+_*p.d[0]+E*p.n[0],I,p.p[1]+_*p.d[1]+E*p.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);Wo(p)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let T=0;T<4;T++){const I=(T+1)%4;k.quad(S[T],S[I],M[I],M[T])}};r(s(ca[1],ca[2]),.0625,.306,.11,.173),r(s(ca[2],ca[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const p of[1,2.8]){const w=n+2.04;m(t.timberDark,p-.47,p+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=p+.235*b;Do(t,m,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),m(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=p+b*.5;m(t.painted,z-.03,z+.03,0,.081,n,w+.06)}m(t.painted,p-.47,p+.47,0,.081,w,w+.06),i(t.painted,p-.47,p+.47,.027,.081,w)}xl(t,g,n,[.3,2,3.81],1.82,.18)}function xl(t,o,e,n,s,c,a){const h=Wo(o),u=(S,M,k)=>[o.p[0]+S*o.d[0]+M*o.n[0],k,o.p[1]+S*o.d[1]+M*o.n[1]],g=(S,M,k,A,T,I)=>S.quad(u(M,A,I),u(M,T,I),u(k,T,I),u(k,A,I)),m=n[n.length-1],d=e+2.08,l=e+2.22,i=2.06,f=a?l+a.rise:e+2.7,r=S=>f+(l-f)*S/i,p=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,s-.053,s+.053,e,d);const b=(S,M,k,A)=>{for(const I of[p,w])h(t.timberDark,S,M,k,A,I,I+.053),g(t.timberDark,S,M,k,A,I);const T=M-S<1.25&&M-S>A-k?7:10;for(let I=1;I<T;I++){const G=A-k>M-S?(S+M)/2:S+(M-S)*I/T,P=A-k>M-S?k+(A-k)*I/T:(k+A)/2;h(t.timberDark,G-.019,G+.019,P-.019,P+.019,p+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,s-.032,s+.032);for(const S of[n[0],m])b(S-.032,S+.032,0,s-.053);const x=c+3.78,z=S=>r(S)-.08,y=(S,M,k,A,T,I,G)=>{const P=[[M,A],[k,A],[k,T],[M,T]],_=P.map(([R,D])=>u(R,D,I(D))),E=P.map(([R,D])=>u(R,D,G(D)));S===t.roof&&t.roof.quad(_[0],_[1],_[2],_[3]);const L=S===t.roof?t.painted:S;L.quad(E[0],E[3],E[2],E[1]);for(let R=0;R<4;R++){const D=(R+1)%4;L.quad(E[R],E[D],_[D],_[R])}};y(t.roof,c,x,0,i,r,z),y(t.timberDark,c,x,s-.07,s+.07,z,()=>d);for(let S=0;S<7;S++){const M=n[0]+(m-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,s-.07,z,k),y(t.timber,M-.043,M+.043,s+.07,i-.018,z,k)}for(let S=0;S<18;S++){const M=c+(S+.5)*.21,k=i+.096+.008*Math.sin(4.1*S),A=(T,I,G=0)=>{const P=Math.PI*T/8;return u(M-(.098-G)*Math.cos(P),I,r(I)-.012+(.089-G)*Math.sin(P))};if(a){const T=(i-.25)/(a.courses-1);for(let I=0;I<a.courses-1;I++){const G=I*T,P=G+T+.029+.006*Math.sin(S*3.1+I),_=(E,L,R)=>{const D=Math.PI*E/8;return u(M-(.098+.006*R)*Math.cos(D),L,r(L)-.012+(.089+.022*R)*Math.sin(D))};for(let E=0;E<8;E++){const L=_(E,P,1),R=_(E+1,P,1);t.eaveClay.quad(A(E,G),A(E+1,G),R,L),t.eaveClay.quad(L,R,A(E+1,P),A(E,P))}}}for(let T=0;T<8;T++){const I=A(T,k),G=A(T+1,k),P=A(T,k,.021),_=A(T+1,k,.021),E=i-.25;t.eaveClay.quad(A(T,E),A(T+1,E),G,I),t.eaveClay.quad(P,_,A(T+1,E,.021),A(T,E,.021)),t.eaveClay.quad(I,G,_,P),t.eaveClay.quad(A(T,E,.021),A(T+1,E,.021),A(T+1,E),A(T,E))}for(const T of[0,8]){const I=A(T,k),G=A(T,k,.021),P=A(T,i),_=A(T,i,.021);T===0?t.eaveClay.quad(P,I,G,_):t.eaveClay.quad(_,G,I,P)}}}const v1=Ln.find(t=>t.id==="6265201UF1366N_part3").ring,g1=Ln.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),Jn=v1.slice(19,24),bl=3.24;function yl(t,o){const e=Wo(o),n=t.painted,s=t.timberDark,c=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l];function a(d,l,i,f,r,p,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=d+l*S,k=r-w*S*S;return[c(M,f,k),c(M,f,k+p),c(M,i,k+p),c(M,i,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(d,l,i,f,r,p=.126,w=.071,b=.105){const x=s.seed;s.seed=13,e(s,d-l,d+l,-.008,.023,i,f),s.seed=12;const z=2*l/r;for(let y=0;y<r;y++){const S=d-l+z*y+.004,M=S+z-.008;_c(o,e,S,M,i+.024,f-.004,.022,s);const k=i+(f-i)*.426;e(s,S,M,.056,.069,k,k+.055)}s.seed=x,u(d,l,i,f,p,w,b),e(t.eaveClay,d-l,d+l,-.003,p+.017,i,i+.026)}function u(d,l,i,f,r,p,w){for(const x of[-1,1]){const z=d+x*(l+p/2);e(n,z-p/2,z+p/2,-.01,r,i,f+.055)}const b=x=>f-w*((x-d)/l)**2;for(let x=0;x<20;x++){const z=d-l+x*l/10,y=z+l/10;n.quad(c(y,r,b(y)),c(z,r,b(z)),c(z,r,f+.055),c(y,r,f+.055)),n.quad(c(y,r,b(y)),c(y,0,b(y)),c(z,0,b(z)),c(z,r,b(z)))}a(d,l,-.01,r,f+.055,.006)}function g(d){const l=s.seed;s.seed=12;const i=.875,f=Ds+.15,r=f+1.9,p=r-.28,w=1.25,b=.965;u(d,i,f,r,.218,w-i,.28),a(d,w,-.01,.218,r+.061,3.5-r-.061),e(n,d-b+.01,d+b-.01,0,.34,Ds,f-.03),e(t.terra,d-b,d+b,-.005,.365,f-.03,f),t.terra.quad(c(d-b,.34,f-.03),c(d-b,.365,f-.03),c(d+b,.365,f-.03),c(d+b,.34,f-.03)),e(s,d-i,d+i,-.008,.031,f,r),e(s,d-.027,d+.027,.03,.066,f,r);for(const x of[-1,1]){const z=d+x*i/2,y=d+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,Ds,f);const M=i/2-.08;e(t.glass,z-M,z+M,.029,.037,f+.21,p-.09);for(const P of[z-M,z+M])e(s,P-.013,P+.013,.031,.052,f+.21,p-.09);for(const P of[f+.21,p-.09])e(s,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,_)=>{const[E,,L]=c(d+x*P,_,0);return[E,L]},A=k(.842,.084),T=k(.653,.095),I=k(.799,.513),G=k(.747,.513);for(const[P,_]of[[A,I],[G,T]]){const E=qc(P,_,o.H),L=Wo(E);_c(E,L,.005,E.len-.005,f+.028,p-.014,-.017,s),L(s,.005,E.len-.005,-.023,.023,f+.719,f+.781)}for(const P of[f+.18,p-.25]){const[_,E]=k(.773,.513);t.ironB.obox(_,E,o.d[0],o.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],o.d[0],o.d[1],.074,.034,P,P+.086)}}s.seed=l}function m(d,l){e(n,d-.037,d+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,d-.066,d+.066,l+.083,l+.161,2.036,2.28);for(const i of[-.073,0,.073])e(n,d+i-.012,d+i+.012,l+.076,l+.168,2.03,2.29);for(const i of[1.996,2.29])a(d,.098,l+.053,l+.195,i,.034),a(d,.057,l+.072,l+.176,i+(i<2?-.032:.034),.032)}return{course:a,opening:h,lamp:m,gateEntrance:g}}function vd(t,o,e){const{opening:n,course:s,lamp:c,gateEntrance:a}=yl(t,o),h=o.len/2;if(e===25){a(h);for(const u of[-1,1])c(h+u*1.08,.218);s(h,1.295,-.01,.26,3.5,.054),s(h,1.32,-.01,.3,3.554,.055),s(h,1.294,-.01,.273,3.609,.104),s(h,1.35,-.01,.32,3.713,.066),s(h,1.269,-.01,.247,3.779,.327),s(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),s(h,.54,-.01,.158,5.431,.28),s(h,.593,-.01,.201,5.711,.072),s(h,.489,-.01,.155,5.885,.049,.085),s(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,Ds,2.6,4,.129,.151,.115);for(const u of[-1,1])c(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);s(h,.985,-.01,.129,2.661,.156),s(h,1.012,-.01,.155,2.917,.047,.139),s(h,1.052,-.01,.186,2.964,.055,.15),s(h,1.096,-.01,.231,3.019,.052,.162),s(h,.085,0,.142,4.09,1.184),s(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,Ds,2.62,2);s(h,h+.036,-.016,.182,3.043,.062),s(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,o.len-.126]){const g=Wo(o);g(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),g(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function gd(t,o){const e=bl,n={rise:1.17,courses:7};for(let a=0;a<Jn.length-1;a++){const h=a===1?Math.max(o,e+2.22+n.rise+.105-.55):o,u=qc(Jn[a],Jn[a+1],h),{p:g,q:m}=u;t.painted.quad([m[0],e,m[1]],[g[0],e,g[1]],[g[0],o,g[1]],[m[0],o,m[1]]),h>o&&Wo(u)(t.stucco,-.02,u.len+.02,-.22,0,o,h),k1(t,u)}const s=qc(Jn[1],Jn[2],o),{opening:c}=yl(t,s);t.terra.horizontal([...g1,...Jn.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])c(a,.443,e,e+2.055,2,.099,.052);xl(t,s,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Uc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function wd(t,o,e,n){const s=Uo,c=2.91,a=.715,h=.935,u=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*i],g=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,s,c),t.timberDark.seed=10;for(let l=0;l<4;l++){const i=n-a+l*a/2;Do(t,e,i+.004,i+a/2-.004,s+.018,c-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=g;for(const l of[-1,1]){const i=n+l*a,f=n+l*h;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,s,3)}const m=l=>c-.1*(l/a)**2;for(let l=0;l<16;l++){const i=a*(l/8-1),f=a*((l+1)/8-1),r=m(i),p=m(f);t.painted.quad(u(f,.345,p),u(i,.345,r),u(i,.345,3),u(f,.345,3)),t.painted.quad(u(f,.345,p),u(f,0,p),u(i,0,r),u(i,.345,r))}const d=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(u(-l,0,f),u(-l,i,f),u(l,i,f),u(l,0,f))};d(1.04,.915,3,3.105),d(1.165,1.018,3.105,3.18)}function xd(t,o,e,n){if(!Uc(o))return;const s=3.4,c=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,c);for(const l of[-1,1]){const i=n+l*.212;Do(t,e,i-.206,i+.206,s+.008,c-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,s+1.29,s+1.35)}const a=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>c-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),f=.85*((l+1)/13-.5),r=h(i),p=h(f);t.painted.quad(a(f,p,.17),a(i,r,.17),a(i,c,.17),a(f,c,.17)),t.painted.quad(a(f,p,.17),a(f,p,0),a(i,r,0),a(i,r,.17))}const u=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(a(-l,f,0),a(-l,f,i),a(l,f,i),a(l,f,0))};u(.61,.25,c+.17,c+.228),u(.533,.182,c+.228,c+.352),u(.688,.32,c+.352,c+.422);const g=(l,i,f)=>[a(-l,f,0),a(l,f,0),a(l,f,i),a(-l,f,i)],m=g(.56,.226,c+.422),d=g(.406,.136,c+.623);for(let l=1;l<4;l++){const i=(l+1)%4;t.painted.quad(m[l],m[i],d[i],d[l])}t.painted.quad(d[0],d[1],d[2],d[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)gl(o,n-.91+l*.12,3.755,.91)}function bd(t,o){const e=Oo.awnings.find(d=>d.id==="np-awning-blue-stripes"),n=Wo(o),s=o.len/2,c=o.len*75/328,a=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l],h=Uo,u=h+e.height+e.drop,g=u+.17,m=Math.min(o.H-.35,5.54);for(const[d,l]of[[h,u-.44],[g,m]]){n(t.timberDark,s-c,s+c,-.01,.024,d,l+.105);for(let w=0;w<4;w++){const b=s-c+w*c/2;Do(t,n,b+.005,b+c/2-.005,d,l,.022)}for(const w of[-1,1]){const b=s+w*(c+.105);n(t.painted,b-.105,b+.105,-.01,.155,d,l+.12)}const i=c+.21,f=w=>l+.095*(1-((w-s)/i)**2),r=d===g?.32:.21,p=d===g?.224:.2;for(let w=0;w<16;w++){const b=s-i+w*i/8,x=b+i/8,z=f(b),y=f(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,r,y+.15),a(b,r,z+.15),a(b,r,z+p),a(x,r,y+p)),S.quad(a(x,r,y+p),a(b,r,z+p),a(b,0,z+p),a(x,0,y+p)),S.quad(a(x,r,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,r,z+.15))}for(const w of[-1,1]){const b=s+w*i;if(d===g){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(r,l+.15,l+p)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,s-c-.26,s+c+.26,-.01,.275,g-.1,g);for(const d of[g+.06,g+.76]){n(t.ironB,s-c-.08,s+c+.08,.215,.242,d,d+.026);for(const l of[-1,1]){const i=s+l*(c+.07);n(t.ironB,i-.012,i+.012,.14,.24,d,d+.026)}}for(let d=-8;d<=8;d++){const l=s+d*c/8;n(t.ironB,l-.009,l+.009,.219,.237,g,g+.78),d%2===0&&Math.abs(d)<8&&gl(o,l,g+.39,.228)}}function yd(t){const o=Oo.arches.find(z=>z.id==="np-alley-arch"),[e,n]=o.from,[s,c]=o.to,a=Math.hypot(s-e,c-n),h=a/2,u=o.depth/2,g=(s-e)/a,m=(c-n)/a,d=(h*h+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-d+Math.sqrt(d*d-z*z),i=(g*(-184.11-s)+m*(4.2-c))/(-m*(-184.11-s)+g*(4.2-c)),f=z=>Math.max(-u,(z-h+.002)/i),r=(z,y,S)=>[e+g*(z+h)-m*y,S,n+m*(z+h)+g*y],p=t.painted,w=z=>[r(z,f(z),l(z)),r(z,u,l(z)),r(z,u,l(z)-.04),r(z,f(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*i),b.sort((z,y)=>z-y);let x=w(-h);p.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;p.quad(x[S],x[M],y[M],y[S])}x=y}p.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([T,I])=>r(y+T,I,-.03)),A=M.map(([T,I])=>r(y+T,I,l(y+T)-.035));for(let T=0;T<4;T++){const I=(T+1)%4;p.quad(k[T],k[I],A[I],A[T])}p.quad(A[0],A[1],A[2],A[3])}}function n2(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=Oo.awnings.find(w=>w.id===e),[s,c]=n.wall,a=Math.hypot(c[0]-s[0],c[1]-s[1]),h=[(c[0]-s[0])/a,(c[1]-s[1])/a],u=n.out,g=Wo({p:s,d:h,n:u}),m=o?n.depth:Math.min(1.85,n.depth),d=(o?Uo:1.22-.82)+n.height+n.drop,l=d-n.drop*m/n.depth,i=new Pe,f=(w,b,x)=>[s[0]+h[0]*w+u[0]*b,x,s[1]+h[1]*w+u[1]*b],r=f(0,m,l),p=f(a,m,l);i.quad(r,p,f(a,0,d),f(0,0,d)),i.quad(f(0,m,l-.22),f(a,m,l-.22),p,r),g(t.painted,0,a,-.018,.065,d-.055,d+.028),g(t.painted,0,a,m-.072,m+.008,l-.04,l+.02);for(const w of[.06,a-.06])g(t.ironB,w-.014,w+.014,-.01,.046,l-.04,d),g(t.ironB,w-.014,w+.014,.045,m-.06,l-.035,l-.008);return i}function _c(t,o,e,n,s,c,a,h){for(const r of[e,n-.05])o(h,r,r+.05,a,a+.035,s,c);for(const r of[s,c-.06])o(h,e+.05,n-.05,a,a+.035,r,r+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,g=e+.046,m=n-.046,d=(r,p,w)=>[t.p[0]+r*t.d[0]+(a+p)*t.n[0],w,t.p[1]+r*t.d[1]+(a+p)*t.n[1]],l=Math.round((c-s-.12)/.055),i=(c-s-.12)/l,f=h.seed;f===12&&(h.seed=14);for(let r=0;r<l;r++){const p=s+.06+r*i,w=[[.033,p],[.011,p+i],[.002,p+i],[.024,p]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?g:m,k=u?m:g;h.quad(d(M,x,z),d(k,x,z),d(k,y,S),d(M,y,S))}}h.seed=f}function Md(t,o,e){const[n,s]=Oo.awnings.find(g=>g.id==="np-awning-grey").wall,c=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,h=Qa,u=h+2.21;e(t.glass,c-a,c+a,-.01,.012,h,u),e(t.timberDark,c-.028,c+.028,.008,.052,h,u),e(t.timberDark,c-a,c+a,.008,.05,h,h+.095),e(t.timberDark,c-a,c+a,.008,.05,u-.074,u),e(t.painted,c-a-.08,c+a+.08,-.008,.135,h,h+.031),e(t.painted,c-a-.08,c+a+.08,-.008,.118,u,u+.093);for(const g of[-1,1]){const m=c+g*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,u);const d=m-g*.05;e(t.timber,d-.012,d+.012,.01,.038,h+.095,u-.074),e(t.timberDark,d-.009,d+.009,.037,.048,h+.095,u-.074);const l=m+g*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),_c(o,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const i of[h+.26,u-.26])e(t.ironB,m-.054,m+.054,.036,.086,i,i+.047)}}function zd(t,o,e,n,s){const c=a=>{const h=a.map(([i,f,r])=>{const p=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,i,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[p(f,r),p(-f,r),p(-f,-.008),p(f,-.008)]}),u=t.painted,[g,m,d,l]=h[0];u.quad(l,d,m,g);for(let i=1;i<h.length;i++){const f=h[i-1],r=h[i];for(let p=0;p<3;p++)u.quad(f[p],f[p+1],r[p+1],r[p])}u.quad(...h[h.length-1])};c([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),c([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function Sd(t,o,e,n){const s=Wo(o),c=o.len;if(c<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,u=hd.some(({box:[l,i,f,r],facing:p})=>a>=l&&a<=f&&h>=i&&h<=r&&p[0]*o.n[0]+p[1]*o.n[1]>.5),g=Math.max(1,Math.floor((c-.6)/2.5)),m=c/g,d=o.H>4.5;for(let l=0;l<g;l++){const i=m*(l+.5),f=Vr(o),r=l===0&&f?3.62:3.4,p=dd(o),w=o.kind==="pool"&&Uc(o),b=f&&l===0||p||w?jo([...Object.values(t).map(y=>y.idx),Ya,ao]):void 0,x=e();if(x<.42?(Rs(t,s,i,.95,.85,1.95),e()<.6&&(Do(t,s,i-.46,i-.01,.86,1.94,.008),Do(t,s,i+.01,i+.46,.86,1.94,.008)),Tc(t,s,i,.95,.85,1.95,.26),e()<.5&&ml(t,s,i+.85,.32)):x<.62?od(t,s,i,e()<.5?1:1.4,e):x<.78&&(Rs(t,s,i,.6,1.25,1.85),Tc(t,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!u&&!p){const y=Math.min(1,m*.42);Qf(t,o,i-y,i+y,2.45,1.15)}b&&(b(),w?wd(t,o,s,i):p?pd(t,o,s):Md(t,o,s));const z=f||p?jo([...Object.values(t).map(y=>y.idx),Ya,ao]):void 0;if(d&&o.kind==="pool"&&e()<.5)u?Rs(t,s,i,.85,r,5.45):td(t,o,i,3.3,Math.min(1.9,m*.8));else if(d){const y=e();if(y<.55){Rs(t,s,i,.9,3.55,4.85);const S=a2(e)*1.3+.15,M=a2(e)*1.3+.15;s2(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),s2(t,o,i+.58,.46,3.55,4.85,M,1)}else y<.75?u?Rs(t,s,i,.85,r,5.45):rd(t,s,i,3.3):y<.85&&(Rs(t,s,i,.9,3.55,4.85),Do(t,s,i-.46,i-.01,3.56,4.84,.06),Do(t,s,i+.01,i+.46,3.56,4.84,.06))}if(z==null||z(),d&&f&&l!==1){const y=l===0?c*39/355:.75,S=r+1.24;Rs(t,s,i,y*2,r,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const T=i+M*(A*y/2+.006),I=i+M*((A+1)*y/2-.006);_c(o,s,Math.min(T,I),Math.max(T,I),r+.012,S-.005,.026,t.timberDark)}const k=i+M*y;s(t.timberDark,Math.min(i,k),Math.max(i,k),.056,.071,r+.58,r+.64)}else{const k=i+M*(y+.12),A=k+M*.32;s(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,r,S),Do(t,s,Math.min(k,A),Math.max(k,A),r,S,.012,t.timberDark)}l===2&&zd(t,o,i,r,S)}d&&o.kind==="pool"&&xd(t,o,s,i),l%3===1&&e()<.7&&id(t,s,Math.min(c-.3,i+m*.5),2.25,n,o)}c>3&&e()<.75&&Br(t,s,.25,o.H),c>7&&e()<.5&&Br(t,s,c-.25,o.H)}function a2(t){return t()}function k1(t,o){const e=Wo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function a1(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),c=(.55+s)*.4,a=o.H-.06,h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=h(-.05,.55),g=h(o.len+.05,.55),m=h(o.len+.05,-s),d=h(-.05,-s),l=Math.hypot(.55+s,c);t.roof.quadUV([u[0],a,u[1]],[g[0],a,g[1]],[m[0],a+c,m[1]],[d[0],a+c,d[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([g[0],a-.05,g[1]],[u[0],a-.05,u[1]],[d[0],a+c-.05,d[1]],[m[0],a+c-.05,m[1]]),t.soffit.quad([u[0],a-.05,u[1]],[g[0],a-.05,g[1]],[m[0],a+c-.05,m[1]],[d[0],a+c-.05,d[1]]);const i=Wo(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,r]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const w=new Ro(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*p-o.n[0]*.028,a+.018,r+o.d[1]*p-o.n[1]*.028),qa.push(w)}}i(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+c),i(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+c-.02,a+c+.07),i(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+c+.07,a+c+.12);for(const f of[-.05,o.len+.05]){const r=h(f,.55),p=h(f,-s);t.stucco.quad([r[0],a-.05,r[1]],[p[0],a-.05,p[1]],[p[0],a+c-.03,p[1]],[r[0],a-.03,r[1]]),t.stucco.quad([r[0],a-.03,r[1]],[p[0],a+c-.03,p[1]],[p[0],a-.05,p[1]],[r[0],a-.05,r[1]])}}function Hn(t,o,e,n,s,c,a,h,u=c){const g=new $s;g.moveTo(-e,n),g.lineTo(-c,n),g.lineTo(-c,a),g.absellipse(0,a,c,u,Math.PI,0,!0),g.lineTo(c,n),g.lineTo(e,n),g.lineTo(e,s),g.lineTo(-e,s),g.lineTo(-e,n);const m=new Ks(g,{depth:h,bevelEnabled:!1,curveSegments:28}),[d,l]=dt(t,o,0),i=new wo().makeBasis(new lt(t.az,0,-t.ax),new lt(0,1,0),new lt(t.ax,0,t.az));return i.setPosition(d,0,l),m.applyMatrix4(i),m}function Ee(t,o,e,n,s,c,a,h){const[u,g]=dt(o,(e+n)/2,(s+c)/2);t.obox(u,g,o.ax,o.az,n-e,c-s,a,h)}function kd(t){const o=new Pe,e=new hs;e.name="architecture";const n=new Pe,s={stucco:new Pe,painted:new Pe,glass:new Pe,timber:new Pe,timberDark:new Pe,ironG:new Pe,ironB:new Pe,terra:new Pe,eaveClay:new Pe,roof:new Pe,lantern:new Pe,ceramic:new Pe,rubber:new Pe,soffit:new Pe,pane:new Pe,awning:new Pe,shutterG:new Pe,coir:new Pe,hose:new Pe},c=[],a=[],h=[],u=[],g=Ge(oo.origin,oo.along),m=[];ao=[],qa=[],Ya=[];const d=Zf();for(const Z of R3)d.push([ps(Z)]);const l=Ln.filter(Z=>!Z.passage||Z.passage==="Calle Elena covered walkway").map(Z=>[ps(Z.ring),...Z.holes.map(ps)]);let i=[];try{i=gi.difference(gi.union(l[0],...l.slice(1)),...d)}catch(Z){console.warn("pilot: clipping failed",Z),i=l.map(ht=>ht)}const f=(Z,ht)=>{for(const Mt of Ln)if(lo(Z,ht,Mt.ring)){const kt=un(Mt.id)/4294967296;return Mt.floors>=2?5.75+kt*.5:Mt.floors===1?3.15+kt*.3:2.6}return 5.9};for(const Z of i){const ht=Z[0];if(Math.abs(rs(ht))<1.5)continue;let Mt=0,kt=0;for(const m0 of ht)Mt+=m0[0],kt+=m0[1];Mt/=ht.length,kt/=ht.length;let jt=f(Mt,kt);if(!lo(Mt,kt,ht)){const m0=ht[0],pt=ht[1];jt=f((m0[0]+pt[0])/2+.01,(m0[1]+pt[1])/2+.01)}s.stucco.seed=un(String(Mt.toFixed(1)))%997/997;const Et=Kt(un(Mt.toFixed(1)+"/"+kt.toFixed(1)))()<.62,It=Z.map((m0,pt)=>{const _t=m0.slice(0,-1),Gt=rs(_t);return(pt===0?Gt>0:Gt<0)?_t:_t.slice().reverse()}),Ut=It[0],Qt=Ut.findIndex(m0=>Vs(m0,pc[0])),k0=Qt>=0&&[...ca,pc[3]].every((m0,pt)=>Vs(m0,Ut[(Qt+pt)%Ut.length]));k0&&md(s,jt);const y0=Ut.findIndex(m0=>Vs(m0,g1[0])),R0=y0>=0&&g1.every((m0,pt)=>Vs(m0,Ut[(y0+pt)%Ut.length]));R0&&gd(s,jt);for(const m0 of It)for(let pt=0;pt<m0.length;pt++){const _t=k0&&m0===Ut&&(pt-Qt+m0.length)%m0.length<ca.length,Gt=m0[pt],Vt=m0[(pt+1)%m0.length],f0=R0&&m0===Ut&&(pt-y0+m0.length)%m0.length<3,Z0=f0&&Vs(Gt,g1[1])?1:[24,25].find(t0=>Vs(Gt,v1[t0])&&Vs(Vt,v1[t0+1])),be=f0?bl:_t?wl:jt,Wt=Vt[0]-Gt[0],e0=Vt[1]-Gt[1],s0=Math.hypot(Wt,e0);if(s0<.05)continue;const o0=[Wt/s0,e0/s0],Zt=[o0[1],-o0[0]],[x0,M0]=U0(Io,(Gt[0]+Vt[0])/2,(Gt[1]+Vt[1])/2),v0=f0||Z0?s.painted:x0>-2&&x0<32&&Math.abs(M0)<12?n:s.stucco,F0=vl(Gt,Vt);F0?sd(s,{p:Gt,d:o0,n:Zt,len:s0,H:jt},F0==="loggia"):v0.quad([Vt[0],-.02,Vt[1]],[Gt[0],-.02,Gt[1]],[Gt[0],be,Gt[1]],[Vt[0],be,Vt[1]],0,-.02);const g0=(Gt[0]+Vt[0])/2+Zt[0]*.5,i0=(Gt[1]+Vt[1])/2+Zt[1]*.5;if(F3(g0,i0))continue;let C0="back";for(const t0 of Gs)jn(t0,g0,i0).d<t0.front+.6&&(C0="lane");g0>Le.x0&&g0<Le.x1&&i0>Le.z0&&i0<Le.z1&&(C0="pool");{const t0=i0>68?Wr:Dr,p0=t0[0]-g0,le=t0[1]-i0,J0=Math.hypot(p0,le);C0==="back"&&J0<30&&(p0*Zt[0]+le*Zt[1])/J0>.55&&s0>2.5&&(C0="pool")}const se=ms(ss[0],g0,i0,.6)||ms(ss[1],g0,i0,.8)||ms(ss[3],g0,i0,.8);se&&(C0="back");const we=g3(g0,i0)||Z0?jo([...Object.values(s).map(t0=>t0.idx),ao,qa,a,Ya]):void 0,D0={p:Gt,q:Vt,d:o0,n:Zt,len:s0,H:jt,kind:C0};let Ot=.2;{const t0=(Gt[0]+Vt[0])/2,p0=(Gt[1]+Vt[1])/2;for(;Ot<8&&lo(t0-Zt[0]*Ot,p0-Zt[1]*Ot,ht);)Ot+=.2}if(C0==="back"&&!se&&m0===It[0]&&s0>2.4){const t0=(Gt[0]+Vt[0])/2+Zt[0]*1.6,p0=(Gt[1]+Vt[1])/2+Zt[1]*1.6;let J0=t0>f1.x0-12&&t0<f1.x1+12&&p0>f1.z0-12&&p0<f1.z1+12&&!o2(i,t0,p0);for(const ne of ss)ms(ne,t0,p0,.6)&&(J0=!1);J0&&ad(s,D0,Kt(un("b"+Gt[0].toFixed(2)+","+Gt[1].toFixed(2))))}if(fd(D0))bd(s,D0),h.push({p:Gt,q:Vt,n:Zt,top:Math.min(jt,3.2)});else if(C0==="lane"||C0==="pool"){const t0=Kt(un(Gt[0].toFixed(2)+","+Gt[1].toFixed(2)));Sd(s,D0,t0,a),t0()<.35&&s0>2&&h.push({p:Gt,q:Vt,n:Zt,top:Math.min(jt,3.2),shadeHost:Vr(D0)})}if(f0||Z0){we==null||we(),Z0&&vd(s,D0,Z0),f0||k1(s,D0);continue}_t||m0!==It[0]||(Vr(D0)||ud(D0)||Uc(D0)||Vs(Gt,v1[26])&&Vs(Vt,v1[27])?k1(s,D0):Et||C0==="lane"||C0==="pool"?s0>.8&&a1(s,D0,Ot/2-.05):F0==="loggia"?nd(s,D0):s0>.3&&k1(s,D0)),we==null||we()}if(Et&&Math.abs(rs(ht))>28&&lo(Mt,kt,ht)){const m0=Kt(un("ch"+Mt.toFixed(1))),pt=Mt+(m0()-.5)*1.5,_t=kt+(m0()-.5)*1.5;lo(pt,_t,ht)&&cd(s,pt,_t,jt-.1,1.7+m0()*.5)}try{const m0=k0?pc.slice(0,3).concat([...Ut.slice(Qt),...Ut.slice(0,Qt)].slice(ca.length)):R0?Jn.concat([...Ut.slice(y0),...Ut.slice(0,y0)].slice(g1.length)):Ut;s.painted.horizontal(m0,jt,!0,void 0,It.slice(1))}catch{}}const r=P0,p=6.15,w=gs;s.painted.horizontal(Be(r,0,w,-te-.26,te+.26),on,!1),Ee(s.stucco,r,0,w,-te-.3,te+.3,on,p);const{risers:b,rampLength:x,rampAcross:z}=vo.level,y=(Z,ht,Mt,kt)=>{const jt=Be(r,Z,ht,Mt,kt);for(let Et=0;Et<4;Et++){const[It,Ut]=jt[Et],[Qt,k0]=jt[(Et+1)%4];s.terra.quad([It,0,Ut],[It,$0,Ut],[Qt,$0,k0],[Qt,0,k0])}s.terra.horizontal(jt,0,!1)};y(b[2]+.04,w,-te,z[0]),y(vo.level.rampLength,w,z[0],te),y(io.a0,io.a1,-io.hw,io.hw);const S=$0/b.length;for(let Z=0;Z<2;Z++){const ht=b[Z];Ee(s.painted,r,ht,b[Z+1],-te,z[0],0,(Z+1)*S-.03),Ee(s.terra,r,ht+.04,b[Z+1],-te,z[0],(Z+1)*S-.03,(Z+1)*S),Ee(s.painted,r,ht,ht+.04,-te,z[0],(Z+1)*S-.03,(Z+1)*S+.004)}Ee(s.painted,r,b[2],b[2]+.04,-te,z[0],0,$0+.004);{const Z=z[0],ht=te,Mt=dt(r,0,Z),kt=dt(r,0,ht),jt=dt(r,x,Z),Et=dt(r,x,ht);s.rubber.quad([Mt[0],0,Mt[1]],[kt[0],0,kt[1]],[kt[0],.005,kt[1]],[Mt[0],.005,Mt[1]]),s.rubber.quad([Mt[0],.005,Mt[1]],[kt[0],.005,kt[1]],[Et[0],$0,Et[1]],[jt[0],$0,jt[1]]),s.painted.quad([Mt[0],0,Mt[1]],[jt[0],0,jt[1]],[jt[0],$0,jt[1]],[Mt[0],.005,Mt[1]])}const M=[],k=te-.05;M.push(Hn(r,-.3,te+.3,0,p,k,1.72,.3,k*pl)),M.push(Hn(r,w-.3,te+.3,$0-.01,p,1.15,$0+1.42,.32));const A=new Set(M),T=(Z,ht)=>{const Mt=Z.map(([kt,jt])=>dt(r,kt,jt));s.painted.horizontal(Mt,ht,!1),s.painted.horizontal(Mt,ht+.08);for(let kt=0;kt<Mt.length;kt++){const[jt,Et]=Mt[kt],[It,Ut]=Mt[(kt+1)%Mt.length];s.painted.quad([It,ht,Ut],[jt,ht,Et],[jt,ht+.08,Et],[It,ht+.08,Ut])}};for(const Z of[-1,1]){const ht=te+.004,Mt=io.hw+.004,kt=[[w-.36,1.11],[w+.08,1.11],[w+.08,Mt],[w+.016,Mt],[w+.016,1.154],[w-.296,1.154],[w-.296,ht],[w-.36,ht]];Z<0&&kt.reverse(),T(kt.map(([jt,Et])=>[jt,Et*Z]),$0+1.37)}T([[-.36,-te-.3],[-.28,-te-.296],[-.28,-te+.046],[-.36,-te+.05]],1.67);const I=io;Ee(s.stucco,r,I.a0,I.a1+.3,-I.hw-.3,-I.hw,0,3.4);const G=(Z,ht,Mt,kt,jt,Et,It)=>{const Ut=jt>0?Math.min(Mt,I.a1-.205):Mt;Ee(Z,r,ht,Ut,I.hw-jt,I.hw-kt,Et,It),Et>0&&Z.horizontal(Be(r,ht,Ut,I.hw-jt,I.hw-kt),Et,!1)},P=.165;G(s.stucco,I.a0,I.a1+.3,-.3,-P,0,3.4);let _=I.a0;for(const[Z,ht,Mt,kt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const jt=Z-ht,Et=Z+ht;G(s.stucco,_,jt,-P,0,0,3.4),G(s.terra,jt,Et,-P,0,0,$0+.04);const It=new $s;It.moveTo(-ht,Mt),It.quadraticCurveTo(0,Mt+2*kt,ht,Mt),It.lineTo(ht,3.4),It.lineTo(-ht,3.4),It.closePath();const Ut=new Ks(It,{depth:P,bevelEnabled:!1,curveSegments:16}),[Qt,k0]=dt(r,Z,I.hw);Ut.applyMatrix4(new wo().makeBasis(new lt(r.ax,0,r.az),new lt(0,1,0),new lt(r.cx,0,r.cz)).setPosition(Qt,0,k0)),M.push(Ut);for(let y0=0;y0<8;y0++){const R0=1.38+.084*y0;G(s.ceramic,Z-.04,Z+.04,-P,-P+.012,R0,R0+.081)}_=Et}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,_,12.33,-P,0,0,3.4),G(s.stucco,12.71,I.a1+.3,-P,0,0,3.4),G(s.stucco,12.33,12.71,-P,0,0,.82),G(s.stucco,12.33,12.71,-P,0,2.46,3.4),G(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Tc(s,G,12.52,.38,.85,2.43,.095,!0);const E=r1.opening/2+r1.pierWidth/2,L=.075,R=E-r1.pierWidth/2,D=(R+L)/2,j=$0+2,F=j-$0-.06,C=F/2,K=I.a1;for(const Z of[-E,0,E]){const ht=Z===0?L:r1.pierWidth/2;Ee(s.painted,r,K-.13,K+.13,Z-ht,Z+ht,$0,j),Ee(s.painted,r,K-.17,K+.17,Z-ht-.04,Z+ht+.04,j-.055,j)}const nt=(Z,ht,Mt,kt,jt,Et)=>{const It=Ut=>{const Qt=Math.abs(Ut),k0=Qt<kt?Qt/kt:1+(Qt-kt)/(Mt-kt);return jt+Et*(.74-.26*Math.cos(k0*Math.PI))};for(const Ut of[!1,!0]){const Qt=new $s,k0=Ut?.36:.28;Qt.moveTo(-Mt,Ut?It(-Mt)-.044:jt);for(let pt=1;pt<=24;pt++){const _t=Mt*(pt/12-1);Qt.lineTo(_t,Ut?It(_t)-.044:jt)}for(let pt=24;pt>=0;pt--){const _t=Mt*(pt/12-1);Qt.lineTo(_t,It(_t)-(Ut?0:.044))}Qt.closePath();const y0=new Ks(Qt,{depth:k0,bevelEnabled:!1}),[R0,m0]=dt(r,Z-k0/2,ht);y0.applyMatrix4(new wo().makeBasis(new lt(-r.cx,0,-r.cz),new lt(0,1,0),new lt(r.ax,0,r.az)).setPosition(R0,0,m0)),M.push(y0)}};nt(K,0,I.hw,D,j,.16);for(const Z of[-1,1]){const ht=Z*D,Mt=(R-L)/2,kt=ht-.0425,jt=ht+.0425,Et=j+.014;Ee(s.ironB,r,K-.151,K-.138,kt,jt,Et,Et+.08),s.ironB.horizontal(Be(r,K-.151,K-.138,kt,jt),Et,!1);const It=(k0,y0,R0,m0)=>Ee(s.ironB,r,K-y0,K+y0,ht+k0-y0,ht+k0+y0,$0+R0,$0+m0);for(const k0 of[-1,1]){It(k0*(Mt-.02),.019,.05,F);const y0=k0*(Mt-.02)*.63;It(y0,.011,.05,C-.042),It(y0,.011,C+.042,F);const[R0,m0]=dt(r,K,ht+y0),pt=new gn(.045,.01,6,16);pt.rotateY(Math.atan2(-r.cz,r.cx)).translate(R0,$0+C,m0),ao.push(pt),It(k0*(Mt-.02)*.31,.009,.05,F);for(const _t of[-1,1]){const Gt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Vt,f0])=>{const[Z0,be]=dt(r,K,ht+k0*Vt);return new lt(Z0,$0+C+_t*f0,be)});ao.push(new Fn(new Mn(Gt),14,.007,5,!1))}}It(0,.01,.05,F);const Ut=ht+Z*(Mt-.02),Qt=ht-Z*(Mt-.055);Ee(s.ironB,r,K-.041,K+.029,Qt-.05,Qt+.05,$0+C-.15,$0+C+.025);for(const k0 of[.17,F-.405]){Ee(s.ironB,r,K-.031,K+.031,Ut-.049,Ut+.049,$0+k0,$0+k0+.045);const[y0,R0]=dt(r,K-.028,Ut);ao.push(Ps([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],y0,$0+k0-.02,R0,10))}for(const k0 of[.05,F-.045])Ee(s.ironB,r,K-.034,K+.034,ht-Mt,ht+Mt,$0+k0,$0+k0+.045)}const X=Go,it=$0+2.25;for(const Z of[-1,1]){const ht=(jt,Et,It,Ut,Qt,k0,y0)=>Ee(jt,r,Et,It,Z>0?Ut:-Qt,Z>0?Qt:-Ut,k0,y0);ht(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,0,it),ht(s.painted,X.a0,X.a1+.3,X.hw-.04,X.hw+.34,it,it+.07),ht(s.painted,X.a0+.3,X.a1-.3,X.path,X.path+.1,$0,$0+.16);const Mt=dt(r,Z>0?X.a0+.4:X.a1-.4,Z*X.hw),kt=dt(r,Z>0?X.a1-.4:X.a0+.4,Z*X.hw);h.push({p:Mt,q:kt,n:[-r.cx*Z,-r.cz*Z],top:it+.05});for(let jt=X.a0+.6;jt<X.a1-.4;jt+=.6){const[Et,It]=dt(r,jt,Z*(X.path+X.hw)/2+Z*.05);u.push({x:Et,z:It,nx:r.cx*Z,nz:r.cz*Z,width:X.hw-X.path-.12,lane:"garden",s:jt})}}for(const Z of[-1,1]){const ht=(jt,Et,It,Ut,Qt,k0,y0)=>Ee(jt,r,Et,It,Z>0?Ut:-Qt,Z>0?Qt:-Ut,k0,y0);ht(s.stucco,I.a0,I.a1+.3,I.hw,I.hw+.3,3.4,6.14),ht(s.painted,I.a0,I.a1+.32,I.hw-.025,I.hw+.32,6.14,6.22),ht(s.stucco,I.a1+.1,I.a1+.3,I.hw+.3,X.hw,0,6.14),ht(s.painted,I.a1+.08,I.a1+.32,I.hw+.32,X.hw,6.14,6.22),ht(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,it+.07,6.14),ht(s.painted,X.a0,X.a1+.3,X.hw-.025,X.hw+.32,6.14,6.22);const Mt=I.a1-(Z>0?.98:1.38),kt=Z>0?3.63:3.82;ht(s.timberDark,Mt-.44,Mt+.44,I.hw-.055,I.hw,kt,5.25);for(let jt=0;jt<2;jt++){const Et=Mt-.395+.405*jt;ht(s.shutterG,Et,Et+.385,I.hw-.071,I.hw-.055,kt+.04,5.21)}ht(s.terra,Mt-.5,Mt+.5,I.hw-.2,I.hw,kt-.065,kt),s.painted.horizontal(Be(r,Mt-.5,Mt+.5,Z*I.hw,Z*(I.hw-.2)),kt-.065,!1);for(let jt=-4;jt<=4;jt++)ht(s.ironB,Mt+jt*.11-.009,Mt+jt*.11+.009,I.hw-.168,I.hw-.15,kt,kt+.88);ht(s.ironB,Mt-.46,Mt+.46,I.hw-.18,I.hw-.14,kt+.88,kt+.915);for(const jt of[Mt-.46,Mt+.44])ht(s.ironB,jt,jt+.02,I.hw-.14,I.hw,kt+.88,kt+.915)}{const Mt=(kt,jt,Et,It,Ut,Qt)=>Ee(kt,r,27.85-It,27.85+It,-.52+jt,-.52+Et,Ut,Qt);for(const kt of[-1,1]){const jt=kt*.575;Mt(s.painted,Math.min(.99*kt,1.54*kt),Math.max(.99*kt,1.54*kt),.14,0,2.56);for(let Et=-3;Et<=3;Et++){const It=jt+Et*.135;Mt(s.ironB,It-.013,It+.013,.017,.04,2.3)}for(const Et of[.04,2.26])Mt(s.ironB,jt-.415,jt+.415,.021,Et,Et+.04);if(kt<0)for(let Et=0;Et<6;Et++){const It=jt-.405+Et*.135;Ee(s.timber,r,27.85+.028,27.85+.075,-.52+It,-.52+It+.133,0,2.3)}}Mt(s.painted,-.16,.16,.14,0,2.3),Mt(s.painted,-.99,.99,.14,2.3,2.56),nt(27.85,-.52,1.27,.575,2.56,.16),Ee(s.painted,r,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ee(s.stucco,r,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const rt=Ln.find(Z=>Z.id==="6265201UF1366N_part2");if(rt){const[Z,ht]=[...rt.ring].sort((_t,Gt)=>U0(r,..._t)[0]-U0(r,...Gt)[0]).slice(0,2).sort((_t,Gt)=>U0(r,..._t)[1]-U0(r,...Gt)[1]),Mt=ht[0]-Z[0],kt=ht[1]-Z[1],jt=Math.hypot(Mt,kt),Et=jt/2,It=Ge([(Z[0]+ht[0])/2,(Z[1]+ht[1])/2],[kt,-Mt]),Ut=(_t,Gt,Vt,f0,Z0,be,Wt)=>Ee(_t,It,Gt,Vt,f0,Z0,be,Wt),Qt=2.17,k0=1.08,y0=4.22,R0=5.7,m0=6.06,pt=2.2;M.push(Hn(It,0,Et,0,y0,k0,Qt,.32)),Ut(s.stucco,.32,pt,-Et,Et,Qt+k0,m0),s.soffit.horizontal(Be(It,.32,pt,-k0,k0),Qt+k0,!1),Ut(s.painted,0,.32,-Et,Et,R0,m0),Ut(s.painted,-.035,.32,-.083,.083,y0,R0),Ut(s.painted,-.055,0,-Et,Et,R0,R0+.07),Ut(s.painted,-.052,0,-Et,Et,y0-.1,y0),Ut(s.ironB,-.065,0,-.054,.054,3.55,3.92),Ut(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Ut(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Ut(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Ut(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const _t of[-.092,.092])Ut(s.ironB,-.353,-.329,_t-.012,_t+.012,3.51,3.83);for(const _t of[-1,1]){const Gt=(Vt,f0,Z0,be,Wt,e0,s0)=>Ut(Vt,f0,Z0,_t>0?be:-Wt,_t>0?Wt:-be,e0,s0);Gt(s.stucco,.32,pt,k0,Et,0,Qt+k0),Gt(s.painted,0,.32,Et-.16,Et,y0,R0),Gt(s.timberDark,.12,.32,.083,Et-.16,y0,R0);for(let Vt=0;Vt<3;Vt++){const f0=(Et-.3)/3,Z0=.12+Vt*f0;if(Vt===2){Gt(s.timberDark,.065,.12,Z0,Z0+f0-.035,y0+.06,R0-.065);for(let be=0;be<18;be++){const Wt=y0+.092+.074*be;Gt(s.timber,.043,.065,Z0+.023,Z0+f0-.058,Wt,Wt+.042)}}else Gt(s.glass,.1,.12,Z0,Z0+f0-.035,y0+.06,R0-.065);Vt<2&&Gt(s.timberDark,.085,.1,Z0,Z0+f0-.035,y0+.67,y0+.703)}}for(const _t of[-1,1]){const Gt=_t<0?-Et+.16:.083,Vt=_t<0?-.083:Et-.16;Ut(s.painted,-.075,.12,Gt,Vt,y0,y0+.045),s.painted.horizontal(Be(It,-.075,0,Gt,Vt),y0,!1)}for(let _t=0;_t<16;_t++){const[Gt,Vt]=dt(It,-.589,(_t-7.5)*jt/16),f0=new gn(.074,.012,5,9,Math.PI);f0.rotateY(Math.atan2(-It.cz,It.cx)).translate(Gt,m0-.081,Vt),qa.push(f0)}a1(s,{p:ht,d:[-It.cx,-It.cz],n:[-It.ax,-It.az],len:jt,H:m0},1.7)}Ee(s.painted,r,X.a1-.032,X.a1+.232,-1.7,X.hw,it,it+.055),y(X.a0,X.a1+.3,-1.7,X.hw),Ee(s.painted,r,X.a1,X.a1+.2,-1.7,X.hw,$0,it),h.push({p:dt(r,I.a0+.2,I.hw),q:dt(r,I.a1-.2,I.hw),n:[-r.cx,-r.cz],top:3.4}),h.push({p:dt(r,I.a1-.2,-I.hw),q:dt(r,I.a0+.2,-I.hw),n:[r.cx,r.cz],top:3.4});const gt=[],Lt=[],Yt=new Pe,Nt=new Pe,Jt=(Z,ht,Mt,kt)=>{const[jt,Et]=dt(r,Z,ht),It=new lt(-Math.sign(ht)*r.cx,0,-Math.sign(ht)*r.cz),Ut=new tn().setFromUnitVectors(new lt(0,1,0),It),Qt=Ps([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);gt.push(Qt.applyQuaternion(Ut).translate(jt,$0+Mt,Et)),gt.push(new Ga(kt,14,10).translate(jt+.045*It.x,$0+Mt,Et+.045*It.z))};for(const{side:Z,along:ht,width:Mt,height:kt,bays:jt}of Ka){const Et=(pt,_t,Gt,Vt,f0,Z0,be)=>Ee(pt,r,_t,Gt,Z*te-Math.max(Z*Vt,Z*f0),Z*te-Math.min(Z*Vt,Z*f0),$0+Z0,$0+be),It=ht-Mt/2,Ut=ht+Mt/2,Qt=6.55,k0=pa/2,y0=jt[0]-k0,R0=jt[1]+k0;for(const[pt,_t]of[[0,y0],[jt[0]+k0,It-.1],[Ut+.1,jt[1]-k0],[R0,Qt-.44],[Qt+.44,w]])if(Z<0&&pt===0){const Gt=b[1],Vt=_t-.16,f0=-Ha-.06;Et(s.painted,pt,Gt,f0,0,-$0,2.65),Et(s.painted,Gt,Vt,f0,-.18,-$0,2.65),Et(s.painted,Vt,_t,f0,0,-$0,2.65),Et(s.painted,Gt,Vt,-.18,0,-$0,-.008),Et(s.terra,Gt,Vt,-.18,0,-.008,0)}else Et(s.painted,pt,_t,-Ha-.06,0,-$0,2.65);Et(Yt,y0,R0,-.025,.016,-.04,_s),Et(s.painted,It-.1,Ut+.1,-.3,0,kt+.08,2.65),s.painted.horizontal(Be(r,It-.1,Ut+.1,Z*te,Z*(te+.27)),$0+kt+.08,!1),Et(s.terra,It-.1,Ut+.1,-.26,-.025,0,_s);for(const pt of jt){const _t=pt-k0,Gt=pt+k0,Vt=Ha,f0=_s;Et(s.terra,_t,Gt,-Vt-.04,-.025,0,f0);const Z0=new $s;Z0.moveTo(-k0,2.1),Z0.quadraticCurveTo(0,2.32,k0,2.1),Z0.lineTo(k0,2.65),Z0.lineTo(-k0,2.65),Z0.closePath();const be=new Ks(Z0,{depth:Vt+.05,bevelEnabled:!1,curveSegments:18}),[Wt,e0]=dt(r,pt,Z*te+Math.min(Z,0)*(Vt+.05));be.applyMatrix4(new wo().makeBasis(new lt(r.ax,0,r.az),new lt(0,1,0),new lt(r.cx,0,r.cz)).setPosition(Wt,$0,e0));const s0=new Te(be,t.painted);s0.castShadow=s0.receiveShadow=!0,e.add(s0);const o0=Z>0&&pt===jt[1],Zt=o0?s.timberDark:s.timber,x0=(Ot,t0,p0,le,J0,ne,ae)=>Et(Ot,pt+t0,pt+p0,le-Vt,J0-Vt,f0+ne,f0+ae);x0(s.timberDark,-k0,k0,-.07,-.015,0,2.14),x0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);const M0=Zt.seed;for(const Ot of[-1,1])x0(s.timberDark,Ot*.438-.023,Ot*.438+.023,-.016,.036,0,2.045),Zt.seed=2,x0(Zt,Ot*.373-.036,Ot*.373+.036,.007,.026,.02,1.98),Zt.seed=M0;const v0=.337;Zt.seed=3;for(const Ot of[.02,.82,1.9])x0(Zt,-v0,v0,.007,.026,Ot,Ot+.08);for(let Ot=0;Ot<6;Ot++){const t0=-.33+Ot*.11;Zt.seed=(o0?-1:1)*(4+Ot);for(const[p0,le]of[[.1,.82],[.9,1.9]])x0(Zt,t0,t0+.106,.008,.017,p0,le)}Zt.seed=M0;const F0=Z<0&&pt===jt[1],g0=o0?1.52:1.36,i0=o0?ao:Lt,C0=(Ot,t0,p0,le,J0,ne)=>{const ae=Z*(te+Vt-J0),ke=Z*(te+Vt-le);Ot.horizontal(Be(r,pt+t0,pt+p0,Math.min(ae,ke),Math.max(ae,ke)),$0+f0+ne,!1)};C0(s.timberDark,-.415,.415,-.015,.008,.015),Zt.seed=3,C0(Zt,-.409,.409,.008,.026,.02);for(const Ot of[.82,1.9]){C0(Zt,-v0,v0,.017,.026,Ot),C0(Zt,-v0,-.33,.008,.017,Ot),C0(Zt,.326,v0,.008,.017,Ot);for(let t0=1;t0<6;t0++){const p0=-.33+t0*.11;C0(Zt,p0-.004,p0,.008,.017,Ot)}}if(Zt.seed=M0,o0)x0(s.ironB,-.096,.096,.016,.019,g0-.1,g0+.1),x0(s.glass,-.089,.089,.019,.021,g0-.093,g0+.093),C0(s.glass,-.089,.089,.019,.021,g0-.093),C0(s.ironB,-.096,.096,.017,.019,g0-.1),C0(s.ironB,-.004,0,.016,.017,g0-.1);else if(F0){const Ot=(p0,le)=>[[-p0,-p0],[p0,-p0],[p0,p0],[-p0,p0]].map(([J0,ne])=>{const[ae,ke]=dt(r,pt+J0,-te-Vt+le);return[ae,$0+f0+g0+ne,ke]});let t0=Ot(.095,.008);for(const[p0,le]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const J0=Ot(p0,le);for(let ne=0;ne<4;ne++){const ae=(ne+1)%4;Zt.quad(t0[ne],t0[ae],J0[ae],J0[ne])}t0=J0}x0(s.glass,-.057,.057,.008,.02,g0-.057,g0+.057),C0(s.glass,-.057,.057,.017,.02,g0-.057)}else x0(s.glass,-.117,.117,.017,.02,1.23,1.49),C0(s.glass,-.117,.117,.017,.02,1.23);const se=o0?.008:.011,me=o0?.276:.36,we=Ot=>{const t0=Ot.getAttribute("uv");for(let p0=0;p0<t0.count;p0++)t0.setX(p0,-512);i0.push(Ot)};if(F0){const[Ot,t0]=dt(r,pt,-te-Vt),p0=new wo().makeBasis(new lt(r.ax,0,r.az),new lt(0,1,0),new lt(r.cx,0,r.cz)).setPosition(Ot,$0+f0+g0,t0),le=.045,J0=le-.0068,ne=le+.0068,ae=[];for(let qe=0;qe<4;qe++)for(const[Ie,ye]of[[-ne,-ne],[-ne,-.1343],[-J0,-.1343],[-J0,-ne],[J0,-ne],[J0,-.1343],[ne,-.1343]])ae.push(new ro(Ie,ye).rotateAround(new ro,qe*Math.PI/2));const ke=new $s(ae);ke.holes.push(new s3().moveTo(-J0,-J0).lineTo(-J0,J0).lineTo(J0,J0).lineTo(J0,-J0).closePath()),we(new Ks(ke,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(p0));for(const qe of[-le,le])for(const Ie of[-.127,.127])for(const[ye,Xe]of[[qe,Ie],[Ie,qe]])we(new Xo(.012,.012,.02).translate(ye,Xe,.026).applyMatrix4(p0))}else for(const Ot of o0?[-.044,.044]:[-.11,0,.11]){const[t0,p0]=dt(r,pt+Ot,Z*(te+Vt-(o0?.03:.034)));we(new Ro(se,se,me,10).translate(t0,$0+f0+g0,p0));for(const ke of o0?[g0-.126,g0+.126]:[1.19,1.53]){const[qe,Ie]=dt(r,pt+Ot,Z*(te+Vt-.023));ao.push(new Ga(.017,10,6).translate(qe,$0+f0+ke,Ie))}const[le,J0]=dt(r,pt,Z*(te+Vt-(o0?.044:.051))),ne=new tn().setFromUnitVectors(new lt(0,1,0),new lt(r.ax,0,r.az)),ae=o0?.008:.01;we(new Ro(ae,ae,me,10).applyQuaternion(ne).translate(le,$0+f0+g0+Ot,J0))}if(o0){const Ot=new $s;Ot.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const t0=new Te(new Ks(Ot,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Ja(null,new S0(.012,.019,.038),"elenaBlankTile")),[p0,le]=dt(r,pt,te-.009);t0.name="elena-blank-tile",t0.position.set(p0,$0+2.325,le),t0.rotation.y=Math.atan2(-r.az,r.ax),t0.receiveShadow=!0,e.add(t0);const J0=(ye,Xe)=>{const De=(Oe,_e)=>{const[Me,We]=dt(r,pt+Oe,te+Vt-Xe);return[Me,$0+f0+_e,We]},Ne=1.976+(ye-.406);return[De(-ye,0),De(-ye,Ne),De(ye,Ne),De(ye,0)]};let ne=J0(.406,.007);for(const[ye,Xe]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const De=J0(ye,Xe);for(let Ne=0;Ne<3;Ne++)Zt.quad(ne[Ne],De[Ne],De[Ne+1],ne[Ne+1],ye,0);ne=De}x0(s.ironB,-k0,-.431,.034,.078,1.49,1.61),s.ironB.horizontal(Be(r,_t,pt-.431,te+Vt-.078,te+Vt-.034),$0+f0+1.49,!1);const[ae,ke]=dt(r,pt-.32,te+Vt-.024),qe=new tn().setFromUnitVectors(new lt(0,1,0),new lt(-r.cx,0,-r.cz)),Ie=ye=>Ps(ye,0,0,0,14).applyQuaternion(qe).translate(ae,$0+f0+.86,ke);ao.push(Ie([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),gt.push(Ie([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else Jt(pt-.32,Z*(te+Vt-.025),f0+.86,.03);const D0=(Ot,t0,p0)=>{const le=Z*(te+t0),J0=p0/2,ne=Be(r,Ot-J0,Ot+J0,le-J0,le+J0);if(o0)for(let ae=0;ae<4;ae++){const[ke,qe]=ne[ae],[Ie,ye]=ne[(ae+1)%4],Xe=$0+f0+.004,De=Xe+.002;s.terra.quad([ke,Xe,qe],[ke,De,qe],[Ie,De,ye],[Ie,Xe,ye])}Nt.horizontal(ne,$0+f0+.006,!0,(ae,ke)=>{const[qe,Ie]=U0(r,ae,ke);return[.5-Z*(qe-Ot)/p0,.5+Z*(Ie-le)/p0]})};if(o0){Et(s.terra,pt-.36,pt+.36,-.76,-.16,f0,f0+.004);for(let Ot=0;Ot<12;Ot++)D0(pt+(Ot-5.5)*.06,.19,.057);for(const Ot of[-1,1])for(let t0=1;t0<=9;t0++)D0(pt+Ot*.33,.19+t0*.06,.057);Et(s.coir,pt-.3,pt+.3,-.76,-.22,f0+.004,f0+.019)}else{Et(s.painted,pt-.37,pt+.37,-.82,-.14,f0,f0+.004);for(let Ot=0;Ot<10;Ot++)D0(pt+(Ot-4.5)*.073,.18,.07);for(const Ot of[-1,1])for(let t0=1;t0<=8;t0++)D0(pt+Ot*.3285,.18+t0*.073,.07);Et(s.coir,pt-.29,pt+.29,-.81,-.22,f0+.004,f0+.019)}Et(s.painted,_t,_t+.022,-.46,-.38,1.16,1.25)}Et(s.timberDark,It-.1,Ut+.1,-.25,-.19,_s,kt+.08);for(const pt of[It-.1,Ut])Et(s.timberDark,pt,pt+.1,-.19,-.135,_s,kt),Et(s.timber,pt+.016,pt+.084,-.135,-.128,_s,kt);Et(s.timberDark,It-.1,Ut+.1,-.19,-.135,kt,kt+.08),Et(s.timber,It-.084,Ut+.084,-.135,-.128,kt,kt+.064);for(const pt of[It,ht]){const _t=pt+Mt/2;Et(s.timberDark,pt+.004,_t-.004,-.19,-.16,_s+.004,kt);for(const[Gt,Vt]of[[.12,.79],[.9,kt-.1]]){const f0=(be,Wt)=>{const e0=pt+.06+be,s0=_t-.06-be,o0=Gt+be,Zt=Vt-be,x0=(v0,F0)=>{const[g0,i0]=dt(r,v0,Z*(te+Wt));return[g0,$0+F0,i0]},M0=[x0(e0,o0),x0(s0,o0),x0(s0,Zt),x0(e0,Zt)];return Z===1?M0.reverse():M0};let Z0=f0(0,.16);for(const[be,Wt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const e0=f0(be,Wt);for(let s0=0;s0<4;++s0){const o0=(s0+1)%4;(be===.028||be===.037?s.timber:s.timberDark).quad(Z0[s0],Z0[o0],e0[o0],e0[s0])}Z0=e0}s.timber.quad(Z0[0],Z0[1],Z0[2],Z0[3],pt,Gt)}}for(const pt of[-.042,.042])for(const _t of[.24,.85,1.81]){const[Gt,Vt]=dt(r,ht+pt,Z*(te+.154));gt.push(Ps([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Gt,$0+_t-.03,Vt,10))}Jt(ht+Z*(Mt/2-.042),Z*(te+.16),.85,.021),Et(s.painted,Qt-.44,Qt+.44,-.3,0,0,.97),Et(s.painted,Qt-.44,Qt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Be(r,Qt-.44,Qt+.44,Z*te,Z*(te+.17)),$0+2.08,!1);const m0=Z>0?.019:.065;if(Et(s.terra,Qt-.46,Qt+.46,-.25,m0,.96,1),s.terra.horizontal(Be(r,Qt-.46,Qt+.46,Z*te,Z*(te-m0)),$0+.96,!1),Et(s.timberDark,Qt-.44,Qt+.44,-.25,-.17,1,2.08),Z>0){const pt=(Vt,f0,Z0,be,Wt,e0,s0)=>{Et(Vt,f0,Z0,be,Wt,e0,s0),Vt.horizontal(Be(r,f0,Z0,te-Wt,te-be),$0+e0,!1)};for(const Vt of[Qt-.438,Qt+.002]){const f0=Vt+.068,Z0=Vt+.368;for(const Wt of[Vt,Z0])pt(s.timberDark,Wt,Wt+.068,-.17,-.11,1,2.08);for(const[Wt,e0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])pt(s.timberDark,f0,Z0,-.17,-.11,Wt,e0);const be=(Wt,e0,s0)=>{const[o0,Zt]=dt(r,Wt,te+s0);return[o0,$0+e0,Zt]};for(const Wt of[1.095,1.58])for(let e0=0;e0<12;e0++){const s0=Wt+.006+e0*.034,o0=[[s0,.118],[s0+.01,.118],[s0+.029,.154],[s0+.019,.154]];for(let Zt=0;Zt<4;Zt++){const[x0,M0]=o0[Zt],[v0,F0]=o0[(Zt+1)%4];s.timberDark.quad(be(f0,x0,M0),be(f0,v0,F0),be(Z0,v0,F0),be(Z0,x0,M0),s0,f0)}}}const _t=6.17,Gt=(Vt,f0,Z0,be,Wt,e0,s0)=>pt(Vt,_t+f0,_t+Z0,be,Wt,e0,s0);Gt(s.ironB,-.178,.178,0,.003,.13,.39);for(const Vt of[-.178,.166])Gt(s.painted,Vt,Vt+.012,.003,.015,.13,.39);for(const Vt of[.13,.378])Gt(s.painted,-.166,.166,.003,.015,Vt,Vt+.012);Gt(s.painted,-.162,.162,.003,.009,.146,.374),Gt(s.painted,-.111,.111,.009,.016,.151,.369);for(const Vt of[.166,.326])Gt(s.painted,.153,.174,.009,.019,Vt,Vt+.032);Gt(s.ironB,-.147,-.132,.009,.014,.253,.267);continue}Do(s,Et,Qt-.44,Qt,1,2.08,-.16,s.timberDark),Do(s,Et,Qt,Qt+.44,1,2.08,-.16,s.timberDark),Et(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const pt of[5.575,5.876])Et(s.painted,pt,pt+.029,0,.019,.17,.45);for(const pt of[.17,.422])Et(s.painted,5.604,5.876,0,.019,pt,pt+.028);for(let pt=0;pt<10;pt++){const _t=.198+.0224*pt;Et(s.painted,5.604,5.876,.004,.014,_t,_t+.019)}}const a0=new Te(Us(Lt),t.ironGreen);a0.name="elena-door-grilles",a0.castShadow=a0.receiveShadow=!0,e.add(a0);const r0=new Te(Us(gt),t.brass);r0.name="elena-brass-knobs",e.add(r0);const V0=vo.signs[0],[w0,K0]=dt(r,Math.min(V0.along,x-V0.width/2-.05),te);m.push({x:w0,z:K0,y:$0+V0.up,nx:-r.cx,nz:-r.cz,text:V0.text.join(" "),w:V0.width});const oe=vo.hatch;Ee(s.painted,r,oe.along-oe.width/2,oe.along+oe.width/2,te-.025,te,oe.up-oe.height/2,oe.up+oe.height/2);const qt=new Pe;yr(s,r,vo.lantern.along,on,qt);const[$t,I0]=dt(r,vo.lantern.along,0),T0=new Te(Ps([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],$t,on-.386,I0,16),t.ceramicWhite);T0.name="elena-unlit-globe",e.add(T0);{const Z=dt(r,-.3,te+.3),ht=dt(r,-.3,-te-.3),Mt=ht[0]-Z[0],kt=ht[1]-Z[1],jt=Math.hypot(Mt,kt),Et=[Mt/jt,kt/jt];a1(s,{p:Z,d:Et,n:[Et[1],-Et[0]],len:jt,H:p})}{const Z=Eo.gateway,ht=Z.opening[1],Mt=Z.thickness/2,kt=new $s;kt.moveTo(-ht-.16,0),kt.lineTo(-ht,0);const jt=Z.archCrown+.033;kt.lineTo(-ht,jt),kt.lineTo(ht,jt),kt.lineTo(ht,0),kt.lineTo(ht+.16,0),kt.lineTo(ht+.16,Z.top-.13),kt.quadraticCurveTo(0,Z.top+.13,-ht-.16,Z.top-.13);const Et=new Ks(kt,{depth:Z.thickness,bevelEnabled:!1,curveSegments:24});Et.rotateY(Math.atan2(W0.ax,W0.az));const[It,Ut]=dt(W0,-Mt,0);Et.translate(It,0,Ut),A.add(Et),M.push(Et);const Qt=(Wt,e0,s0,o0)=>{const Zt=new $s,x0=.145*(Wt/.98)**2,M0=Z.top-.005-x0-s0;Zt.moveTo(-Wt,M0),Zt.quadraticCurveTo(0,M0+2*x0,Wt,M0),Zt.lineTo(Wt,M0+o0),Zt.quadraticCurveTo(0,M0+o0+2*x0,-Wt,M0+o0);const v0=new Ks(Zt,{depth:2*e0,bevelEnabled:!1,curveSegments:24}),[F0,g0]=dt(W0,-e0,0);return v0.rotateY(Math.atan2(W0.ax,W0.az)).translate(F0,0,g0)},k0=Us([Qt(.98,.21,0,.085),Qt(.94,.178,.059,.063)]);A.add(k0),M.push(k0),Ee(s.ironB,W0,-.141,.01,-ht,ht,Z.archCrown,jt+.002),s.ironB.horizontal(Be(W0,-.141,.01,-ht,ht),Z.archCrown,!1);const y0=s.ironB.seed;for(const[Wt,e0,s0,o0]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Zt=o0/2,x0=Zt-s0;Ee(s.ironB,W0,Wt-Zt,Wt+Zt,e0-Zt,e0+Zt,-.004,.002),s.ironB.seed=-3170,Ee(s.ironB,W0,Wt-x0,Wt+x0,e0-x0,e0+x0,.002,.004),s.ironB.seed=y0;for(const M0 of[-1,1]){const v0=Wt+M0*(x0-.045);Ee(s.ironB,W0,v0-.018,v0+.018,e0-.006,e0+.006,.004,.005)}}Ee(s.ironB,W0,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Wt of[-.39,-.164])Ee(s.ironB,W0,-3.45,-3.19,Wt,Wt+.014,.002,.005);for(let Wt=0;Wt<9;Wt++){const e0=-3.45+.03*Wt;Ee(s.ironB,W0,e0,e0+.02,-.376,-.164,.002,.005)}s.ironB.seed=y0;for(const Wt of Z.points){const e0=U0(W0,Wt[0],Wt[1])[1],s0=Math.sign(e0),o0=(D0,Ot,t0,p0,le,J0,ne)=>Ee(D0,W0,Ot,t0,Math.min(p0*s0,le*s0),Math.max(p0*s0,le*s0),J0,ne);o0(s.painted,-Mt,Mt,ht+.16,Math.abs(e0),0,Z.height),o0(s.painted,-Mt-.025,Mt+.025,ht+.14,Math.abs(e0),1.99,2.06);for(const D0 of[-Mt-.025,Mt])s.painted.horizontal(Be(W0,D0,D0+.025,s0*(ht+.14),e0),1.99,!1);const Zt=rl(s0),x0=dt(W0,Zt.a,Zt.c),M0=Ge(x0,[Zt.da*W0.ax+Zt.dc*W0.cx,Zt.da*W0.az+Zt.dc*W0.cz]),v0=(D0,Ot,t0,p0,le)=>{Ee(s.ironB,M0,D0,Ot,-t0,t0,p0,le),s.ironB.horizontal(Be(M0,D0,Ot,-t0,t0),p0,!1)},F0=.72/6,g0=1.085;v0(0,.75,.014,.045,.076),v0(0,.75,.014,2.094,2.125);for(const D0 of[.015,.735])v0(D0-.014,D0+.014,.015,.073,2.097);for(const D0 of[g0-.335,g0+.335])v0(.026,.724,.009,D0-.006,D0+.006);for(let D0=1;D0<=5;D0++){const Ot=.015+F0*D0;if(D0===1||D0===5){v0(Ot-.007,Ot+.007,.0055,.074,g0-.041),v0(Ot-.007,Ot+.007,.0055,g0+.041,2.096);const[t0,p0]=dt(M0,Ot,0);ao.push(new gn(.041,.007,6,16).rotateY(-Math.atan2(M0.az,M0.ax)).translate(t0,g0,p0))}else v0(Ot-.006,Ot+.006,.005,.074,2.096)}for(const D0 of[-1,1])for(const Ot of[-1,1]){const t0=p0=>{const le=p0.map(([J0,ne])=>{const[ae,ke]=dt(M0,.375+D0*J0,0);return new lt(ae,g0+Ot*ne,ke)});ao.push(new Fn(new Mn(le),20,.0045,5,!1))};t0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),t0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const D0 of[-1,1])v0(.363,.387,.009,g0+D0*.244-.017,g0+D0*.244+.017);o0(s.ironB,-.14,-.101,ht-.026,ht+.002,0,Z.archCrown+.003);for(const D0 of[.23,1.54])o0(s.ironB,-.22,-.112,ht-.037,ht+.04,D0,D0+.07),s.ironB.horizontal(Be(W0,-.22,-.112,s0*(ht-.037),s0*(ht+.04)),D0,!1);const i0=s0>0?1.36:1.15;o0(s.painted,.13,8.75,i0,i0+.18,0,s0>0?2.78:1.88),o0(s.painted,.13,8.75,i0-.025,i0+.205,1.87,1.94);for(const D0 of[i0-.025,i0+.18])s.painted.horizontal(Be(W0,.13,8.75,s0*D0,s0*(D0+.025)),1.87,!1);if(s0>0){const D0=(Ot,t0,p0)=>{const J0=Ot+1.62,ne=(Me,We,po,so,Ze,Co)=>Me.horizontal(Be(W0,We,po,so,Ze),Co,!1);o0(s.timberDark,Ot,J0,i0-.03,i0,.62,t0);const ae=Math.round((t0-.65)/.049),ke=(t0-.65)/ae;for(let Me=0;Me<ae;Me++){const We=.635+Me*ke;o0(s.timber,Ot,J0,i0-.045,i0-.03,We,We+ke-.009),ne(s.timber,Ot,J0,i0-.045,i0-.03,We)}if(p0)for(const Me of[Ot+.027,Ot+.81,J0-.027])o0(s.timberDark,Me-.026,Me+.026,i0-.052,i0-.045,.635,t0);const qe=Ot-.065,Ie=J0+.065;o0(s.painted,qe,Ie,i0-.22,i0,.51,.6),o0(s.terra,Ot-.08,J0+.08,i0-.24,i0,.6,.635),ne(s.painted,qe,Ie,i0-.22,i0,.51),ne(s.terra,qe,Ie,i0-.24,i0-.22,.6);for(const[Me,We]of[[Ot-.08,qe],[Ie,J0+.08]])ne(s.terra,Me,We,i0-.24,i0,.6);const ye=p0?16:12,Xe=p0?.008:.011,De=p0?s.ironB:s.ironG,Ne=t0+.05;for(let Me=0;Me<=ye;Me++){const We=Ot+1.62*Me/ye;o0(De,We-Xe,We+Xe,i0-.212,i0-.19,.63,Ne)}const Oe=p0?[.68,1.22,1.295,1.96,2.035,Ne-.035]:[.7,1.46,2.04],_e=p0?.014:.028;for(const Me of Oe){o0(De,Ot,J0,i0-.22,i0-.185,Me,Me+_e),ne(De,Ot,J0,i0-.22,i0-.185,Me);for(const We of[Ot,J0])o0(De,We-.01,We+.01,i0-.185,i0,Me,Me+_e),ne(De,We-.01,We+.01,i0-.185,i0,Me)}};D0(2.55,2.02,!1),D0(6.4,2.61,!0);for(const Ot of kc)o0(s.painted,Ot-.4,Ot+.4,.79,i0,0,.31),o0(s.coir,Ot-.36,Ot+.36,.84,i0-.05,.31,.32)}const[C0,se]=dt(W0,.16,s0*1.01),[me,we]=dt(W0,.16,s0*2.38);h.push({p:[C0,se],q:[me,we],n:[-W0.ax,-W0.az],top:2.42,base:1.65})}{const e0=(x0,M0,v0,F0,g0,i0,C0)=>Ee(x0,W0,-g0,-F0,-3.182+M0,-3.182+v0,i0,C0);e0(s.painted,-.503,.503,.146,.204,0,2.035),e0(s.ironB,-.405,.405,.201,.21,.025,1.967);const s0=s.timberDark.seed;s.timberDark.seed=15,e0(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const x0 of[-1,1]){const M0=x0*.346;e0(s.timberDark,M0-.034,M0+.034,.227,.249,.05,1.93);const v0=x0*.447;e0(s.painted,v0-.043,v0+.043,.202,.276,0,2.012)}for(const[x0,M0]of[[.05,.149],[.699,.788],[1.826,1.93]])e0(s.timberDark,-.313,.313,.228,.249,x0,M0);s.timberDark.seed=s0,e0(s.terra,-.429,.429,.188,.359,.004,.041),e0(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[o0,Zt]=dt(W0,-.278,-3.182-.327);ao.push(new Ga(.031,10,8).translate(o0,.969,Zt));for(const[x0,M0,v0,F0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const g0=new $s;g0.moveTo(-x0,v0),g0.quadraticCurveTo(0,v0+.154,x0,v0),g0.lineTo(x0,v0+F0),g0.quadraticCurveTo(0,v0+F0+.154,-x0,v0+F0),g0.closePath();const i0=new Ks(g0,{depth:M0+.164,bevelEnabled:!1,curveSegments:18}),[C0,se]=dt(W0,-M0,-3.182);i0.rotateY(Math.atan2(W0.ax,W0.az)).translate(C0,0,se),A.add(i0),M.push(i0)}e0(s.painted,-.452,.452,.152,.24,1.97,2.084)}{let Wt=function(se,me,we,D0,Ot,t0,p0,le=0,J0=0,ne=0){const ae=(Ie,ye)=>[F0(me+ye,D0===0?D0:D0+ye,Ie),F0(we-ye,D0===0?D0:D0+ye,Ie),F0(we-ye,Ot===1.87?Ot:Ot+ne-ye,Ie),F0(me+ye,Ot===1.87?Ot:Ot-ye,Ie)],ke=ae(t0,0),qe=ae(p0,le);se.quad(qe[0],qe[1],qe[2],qe[3],me+J0,D0);for(let Ie=D0===0?1:0;Ie<4;Ie++){if(Ie===2&&Ot===1.87)continue;const ye=(Ie+1)%4;se.quad(ke[Ie],ke[ye],qe[ye],qe[Ie])}};const e0=Eo.walls.find(se=>se.id==="elena-north-patio-east").doors[0],s0=4.4,o0=.625,Zt=e0.width/2,x0=e0.height,M0=o0+Zt+.1,v0=M0+.035,F0=(se,me,we)=>{const[D0,Ot]=dt(W0,s0+se,we-1.15);return[D0,me,Ot]};Wt(s.painted,-M0,M0,0,1.87,0,.004),Wt(s.painted,-o0+Zt,o0-Zt,0,1.87,.004,.022,.003);const g0=new tn().setFromUnitVectors(new lt(0,1,0),new lt(W0.cx,0,W0.cz));for(const se of[-1,1]){const me=se*o0,we=me-Zt,D0=me+Zt;Wt(s.ironB,we,D0,0,x0,.004,.006);const Ot=se<0,t0=Ot?.018:.031,p0=we+t0+.007,le=D0-t0-.007,J0=x0-t0-.007;if(Wt(s.timberDark,we+.002,we+t0,.004,x0-.002,.006,.018,.003),Wt(s.timberDark,D0-t0,D0-.002,.004,x0-.002,.006,.018,.003),Wt(s.timberDark,we+t0+.001,D0-t0-.001,x0-t0,x0-.002,.006,.018,.003),Ot){Wt(s.timberDark,p0,le,.012,J0,.006,.008);const ye=(le-p0)/10;for(let Xe=0;Xe<10;Xe++){const De=p0+Xe*ye;Wt(s.timber,De+.001,De+ye-.001,.014,J0-.002,.008,.012,.0025,.317*Xe)}}else{const ye=p0+.081,Xe=le-.081,De=(Xe-ye)/7;for(const Me of[p0,Xe+.001])Wt(s.timberDark,Me,Me+.08,.012,J0,.006,.015,.005);for(const[Me,We]of[[.012,.098],[.669,.782]])Wt(s.timberDark,ye,Xe,Me,We,.006,.016,.005);const Ne=Me=>x0-.166+.047*(1-(2*Me/7-1)**2),Oe=Me=>{const We=ye+Me*De,po=Ne(Me);return[F0(We,po,.006),F0(We,po+.008,.016),F0(We,J0,.016),F0(We,J0,.006)]};let _e=Oe(0);s.timberDark.quad(_e[0],_e[1],_e[2],_e[3]);for(let Me=0;Me<7;Me++){const We=ye+Me*De,po=We+De,so=Oe(Me+1);for(let Ze=0;Ze<3;Ze++)s.timberDark.quad(_e[Ze],so[Ze],so[Ze+1],_e[Ze+1],We,_e[Ze][1]);_e=so,Wt(s.timberDark,We+.001,po-.001,.1,.667,.006,.01,.002,.23*Me),Wt(s.timberDark,We+.001,po-.001,.784,Ne(Me)-.002,.006,.01,.002,.23*Me,Ne(Me+1)-Ne(Me))}s.timberDark.quad(_e[3],_e[2],_e[1],_e[0])}const ne=se<0?we-.1:D0;if(Wt(s.painted,ne,ne+.1,0,1.87,.004,.019,.003),Ot)Wt(s.ironB,ne+.011,ne+.089,1.35,1.46,.019,.021),Wt(s.painted,ne+.018,ne+.082,1.357,1.453,.021,.024);else{const ye=M0+.15;Wt(s.ironB,ye-.074,ye+.074,1.536,1.684,-.001,.01,.002),Wt(s.ironB,ye-.106,ye+.106,1.304,1.416,-.001,.008,.002),Wt(s.painted,ye-.094,ye+.094,1.316,1.404,.008,.011,.001)}const[ae,ke,qe]=F0(me+se*(Zt-.065),.83,.0175),Ie=new Ro(.026,.016,.013,12);ao.push(Ie.applyQuaternion(g0).translate(ae,ke,qe))}const i0=se=>{const me=2.025-.035*Math.cos(2*Math.PI*se/v0);return[F0(se,1.94,.022),F0(se,me,.022),F0(se,me,-.194),F0(se,1.94,-.194)]};let C0=i0(-v0);s.painted.quad(C0[0],C0[1],C0[2],C0[3]);for(let se=1;se<=40;se++){const me=i0(v0*(se/20-1));for(let we=0;we<3;we++)s.painted.quad(C0[we],me[we],me[we+1],C0[we+1]);C0=me}s.painted.quad(C0[3],C0[2],C0[1],C0[0])}const R0=P1.walls.find(Wt=>Wt.id==="elena-north-corner-patio-wall");for(let Wt=0;Wt<2;Wt++){const e0=R0.points[Wt],s0=R0.points[Wt+1],o0=Math.hypot(s0[0]-e0[0],s0[1]-e0[1]),Zt=[(s0[0]-e0[0])/o0,(s0[1]-e0[1])/o0],x0=[Zt[1],-Zt[0]],M0={p:e0,d:Zt,n:x0,H:R0.height},v0=Wo(M0);v0(s.stucco,Wt===1?.012:-.12,o0,-R0.thickness,0,0,R0.height),v0(s.painted,-.14,o0+.14,-R0.thickness-.03,.04,R0.height,R0.height+.065);const F0=(g0,i0=0)=>[e0[0]+g0*Zt[0]+i0*x0[0],e0[1]+g0*Zt[1]+i0*x0[1]];if(Wt)ld(s,M0,e,t,a,fc.lamp.out+R0.thickness/2);else{const{centre:g0,y:i0,tileW:C0,words:se,gap:me}=fc.sign,[we,D0]=F0(g0-.04);m.push({x:we,z:D0,y:i0,nx:x0[0],nz:x0[1],text:se.join(" "),w:se.join("").length*C0+2*me});const Ot=R0.doors[0],t0=Math.hypot(Ot.at[0]-e0[0],Ot.at[1]-e0[1]);for(let p0=0;p0<10;p0++){const le=t0+Ot.width*(p0/10-.5);v0(s.timberDark,le,le+Ot.width/10-.003,0,.046,0,Ot.height)}v0(s.ironB,t0-.07,t0-.035,.04,.1,1.07,1.14)}for(const g0 of fc.climbers.filter(i0=>i0.segment===Wt))h.push({p:F0(g0.from),q:F0(g0.to),n:x0,top:g0.base+g0.height-.17,base:g0.base,stemAt:Wt===0?.36:void 0})}const m0=oo.doorWidth/2;Ee(s.painted,g,-2.5/2,oo.wallWidth/2,-.09,.09,0,oo.wallHeight+oo.rise);const pt=s.painted.seed,_t=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Wt of oo.steps){const e0=Wt.radius??0,s0=Wt.width/2,o0=(v0,F0,g0,i0,C0,se,me)=>{const we=s0-e0,D0=Wt.front+e0;if(!e0||i0>=D0||F0>=-we&&g0<=we){Ee(v0,g,F0,g0,i0,C0,se,me);return}const Ot=[dt(g,F0,C0),dt(g,g0,C0)],t0=new Map;for(const p0 of[1,-1]){let le=p0>0?g0:F0;if(p0*le<=we){Ot.push(dt(g,le,i0));continue}p0>0&&v0===s.painted&&se>0&&(Ot.push(dt(g,g0,D0)),le-=.004);for(let J0=0;J0<=16;J0++){const ne=(p0>0?J0:16-J0)*Math.PI/32,ae=p0*we+(le-p0*we)*Math.cos(ne),ke=Math.cos(ne)/(le-p0*we),qe=Math.sin(ne)/(i0-D0),Ie=Math.hypot(ke,qe);t0.set(Ot.length,[(g.ax*ke+g.cx*qe)/Ie,0,(g.az*ke+g.cz*qe)/Ie]),Ot.push(dt(g,ae,D0+(i0-D0)*Math.sin(ne)))}}v0.horizontal(Ot,me),Ot.forEach(([p0,le],J0)=>{const ne=(J0+1)%Ot.length,[ae,ke]=Ot[ne],qe=t0.get(J0),Ie=t0.get(ne);if(!qe||!Ie||qe[0]*Ie[0]+qe[2]*Ie[2]>.999999){v0.quad([p0,se,le],[ae,se,ke],[ae,me,ke],[p0,me,le]);return}const ye=Math.hypot(ae-p0,ke-le),Xe=v0.vertex([p0,se,le],qe,0,0),De=v0.vertex([ae,se,ke],Ie,ye,0),Ne=v0.vertex([ae,me,ke],Ie,ye,me-se),Oe=v0.vertex([p0,me,le],qe,0,me-se);v0.tri(Xe,De,Ne),v0.tri(Xe,Ne,Oe)})};o0(s.painted,-Wt.width/2,Wt.width/2,Wt.front,Wt.back,0,Wt.top-.02),o0(s.painted,-Wt.width/2+.001,Wt.width/2-.001,Wt.front+.002,Wt.back-.001,Wt.top-.02,Wt.top-.003);const Zt=Math.round(Wt.width/oo.tile),x0=Wt.width/Zt,M0=(Wt.back-Wt.front)/2;for(let v0=0;v0<2;v0++){const F0=Wt.front+v0*M0;for(let g0=0;g0<Zt;g0++){const i0=g0*x0-Wt.width/2;o0(s.terra,i0,i0+x0-.004,F0,F0+M0-.004,Wt.top-.02,Wt.top)}}}s.painted.seed=pt,s.terra.seed=_t;{const{height:Wt,ring:e0}=oo.bed,[s0,o0]=oo.steps,[Zt,x0]=U0(g,e0[0][0],e0[0][1]),{width:M0,end:v0,far:F0,near:g0,bend:i0,shoulder:C0,start:se}=dl(g),me=o0.width/2,we=i0+M0/2,D0=-.18/2,Ot=M0/2-.003,t0=(ae,ke)=>dt(g,ae,ke),p0=[t0(me,D0),t0(me,o0.back),t0(me,s0.back),t0(i0+Ot,s0.back),t0(i0+Ot,g0+Ot),t0(se,g0+Ot),t0(C0,F0+Ot),t0(v0,F0+Ot),t0(v0,D0)],le=(ae,ke,qe)=>s.painted.quad([ke[0],qe,ke[1]],[ae[0],qe,ae[1]],[ae[0],Wt,ae[1]],[ke[0],Wt,ke[1]]);le(p0[1],p0[2],o0.top-.02);for(let ae=2;ae<p0.length-1;ae++)le(p0[ae],p0[ae+1],ae===2?s0.top-.02:-.012);const J0=Wt-.06,ne=[t0(we+.035,g0+M0/2+.035),t0(we+.035,s0.back+.035),t0(Zt+.014,s0.back+.035),t0(Zt+.014,D0-.11),t0(v0-.06,D0-.11),t0(v0-.06,x0+.105)];s.painted.horizontal(p0,Wt,!0,void 0,[ne]);for(let ae=0;ae<ne.length;ae++)le(ne[ae],ne[(ae+1)%ne.length],J0);s.coir.horizontal(ne,J0)}{const{ring:Wt,height:e0}=oo.eastPlanter,[,,[s0],[,o0],[Zt]]=Wt.map(([Oe,_e])=>U0(g,Oe,_e)),[x0,M0,v0]=oo.steps,F0=-M0.width/2,g0=-.18/2,i0=(Oe,_e)=>dt(g,Oe,_e),C0=Zt+.12,se=[i0(F0,g0),i0(F0,v0.front),i0(F0,M0.back-.004),i0(F0,x0.back),i0(-x0.width/2,x0.back),i0(s0,x0.back),i0(s0,o0+.03),i0(s0-.009,o0+.009),i0(s0-.03,o0),i0(C0,o0),i0(C0,-1.119),i0(Zt-.018,-1.119),i0(Zt-.018,g0),i0(-2.5/2,g0)],me=(Oe,_e,Me)=>{for(let We=0;We<Me;We++){const[po,so]=Oe[We],[Ze,Co]=Oe[(We+1)%Oe.length],es=_e[We]??-.012;es>=e0||s.painted.quad([po,es,so],[Ze,es,Co],[Ze,e0,Co],[po,e0,so])}};me(se,[v0.top,M0.top-.02,M0.top,x0.top-.02],4),me(se.slice(10),[],se.length-11);const we=se.slice(),D0=.022,Ot=s.painted,t0=(Oe,_e)=>{const[Me,We]=se[Oe],po=Math.max(0,Math.min(2,Oe-6))*Math.PI/4,so=g.ax*Math.cos(po)-g.cx*Math.sin(po),Ze=g.az*Math.cos(po)-g.cz*Math.sin(po),Co=[];for(let es=-1;es<=5;es++){const t1=Math.max(es,0)*Math.PI/10,ua=Math.cos(t1),N1=Math.sin(t1),B1=D0*(1-ua),V1=es<0?-.012:e0-D0*(1-N1),Ho=[Me-so*B1,We-Ze*B1];es===5&&(we[Oe]=Ho),Co.push(Ot.vertex([Ho[0],V1,Ho[1]],_e?[_e[0],0,_e[1]]:[so*ua,N1,Ze*ua],Oe,V1))}return Co};let p0=t0(5);for(let Oe=6;Oe<=9;Oe++){const _e=t0(Oe);for(let Me=1;Me<p0.length;Me++)Ot.tri(p0[Me-1],_e[Me-1],_e[Me]),Ot.tri(p0[Me-1],_e[Me],p0[Me]);p0=_e}const le=(Oe,_e,Me)=>{const We=([Ze,Co],es)=>Ot.vertex([Ze,es,Co],[Me[0],0,Me[1]],Oe,es),po=[We(se[_e],-.012),...t0(Oe,Me)],so=We(se[_e],e0);_e>Oe&&po.reverse();for(let Ze=1;Ze<po.length;Ze++)Ot.tri(so,po[Ze-1],po[Ze])};le(5,4,[-g.cx,-g.cz]),le(9,10,[g.ax,g.az]);const J0=-x0.width/2+5e-4,ne=x0.top-5e-4,ae=x0.back-.004,ke=i0(J0,o0),qe=se[8],Ie=i0(J0,ae),ye=i0(s0,ae),Xe=(Oe,[_e,Me],[We,po],so,Ze)=>Oe.quad([_e,so,Me],[We,so,po],[We,Ze,po],[_e,Ze,Me]);s.painted.seed=s.terra.seed=-1,Xe(s.painted,ke,qe,-.012,x0.top-.02),Xe(s.terra,ke,qe,x0.top-.02,ne),s.terra.horizontal([ke,qe,se[7],se[6],ye,Ie],ne),Xe(s.terra,ye,i0(-x0.width/2,ae),ne-.003,ne),s.painted.horizontal([i0(J0+.001,ae),ye,se[5],i0(J0+.001,x0.back)],ne-.003),s.painted.seed=pt,s.terra.seed=_t;const De=[i0(Zt+.1,o0+.12),i0(s0,o0+.12),i0(s0,g0-.09),i0(Zt+.1,g0-.09)];s.painted.horizontal(we,e0,!0,void 0,[De]);const Ne=e0-.065;me(De,De.map(()=>Ne),De.length),s.coir.horizontal(De,Ne)}{const Wt=oo.rise,e0=Wt+oo.doorHeight,s0=m0-.054,o0=s0-.077,Zt=s.timberDark,x0=Zt.seed,M0=(Ot,t0,p0)=>{const[le,J0]=dt(g,Ot,t0);return[le,p0,J0]},v0=[[Wt+.009,Wt+.124],[Wt+.67,Wt+.819],[e0-.168,e0-.079]];Ee(Zt,g,-m0,m0,-.098,-.086,Wt,e0);for(const[Ot,t0]of[[v0[0][1],v0[1][0]],[v0[1][1],v0[2][0]]]){const p0=t0-Ot,le=$0+_s+.1;Zt.seed=-p0;for(let J0=0;J0<4;J0++){const ne=o0*(J0*.5-1),ae=ne+o0*.5,ke=(Ie,ye)=>[J0%2?.106-Ie:Ie,le+(J0<2?ye:p0-ye)],qe=(Ie,ye,Xe,De,Ne,Oe)=>Zt.quadUV(M0(Ie,ye,Ot),M0(Ie,ye,t0),M0(De,Ne,t0),M0(De,Ne,Ot),ke(Xe,0),ke(Xe,p0),ke(Oe,p0),ke(Oe,0));qe(ne,-.098,0,ne+.005,-.108,.003),qe(ne+.005,-.108,.003,ae-.005,-.108,.103),qe(ae-.005,-.108,.103,ae,-.098,.106)}}Zt.seed=x0;for(const Ot of[-1,1]){const t0=(p0,le,J0,ne)=>Ee(Zt,g,Ot>0?p0:-le,Ot>0?le:-p0,J0,-.097,Wt,ne);t0(o0,s0,-.13,e0-.079),t0(s0+.009,m0,-.125,e0-.046),t0(s0+.017,s0+.032,-.142,e0-.061)}Ee(Zt,g,-m0,m0,-.125,-.097,e0-.046,e0),Ee(Zt,g,-s0-.032,s0+.032,-.142,-.097,e0-.061,e0-.046),Zt.horizontal(Be(g,-s0-.032,s0+.032,-.142,-.098),e0-.061,!1);for(const[Ot,t0]of v0){const p0=(le,J0,ne,ae)=>Zt.quadUV(M0(-o0,J0,le),M0(-o0,ae,ne),M0(o0,ae,ne),M0(o0,J0,le),[le,0],[ne,0],[ne,2*o0],[le,2*o0]);p0(Ot,-.098,Ot,-.124),p0(Ot,-.124,Ot+.007,-.13),p0(Ot+.007,-.13,t0-.007,-.13),p0(t0-.007,-.13,t0,-.124),p0(t0,-.124,t0,-.098)}const F0=-s0+.041,g0=Wt+.81;Ee(s.ironB,g,F0-.017,F0+.017,-.141,-.128,g0-.126,g0+.058),Ee(s.ironB,g,F0-.009,F0+.009,-.18,-.139,g0-.009,g0+.009),Ee(s.ironB,g,F0-.012,F0+.079,-.184,-.17,g0-.009,g0+.009);const[i0,C0]=dt(g,F0+.049,-.129),se=new lt(-g.cx,0,-g.cz),me=new tn().setFromUnitVectors(new lt(0,1,0),se),we=Ps([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);ao.push(we.applyQuaternion(me).translate(i0,g0-.091,C0));for(const Ot of[-m0-oo.frame.width,m0])Ee(s.painted,g,Ot,Ot+oo.frame.width,-.15,.1,0,2.36);Ee(s.painted,g,-m0,m0,-.15,.1,e0,2.36),s.painted.horizontal(Be(g,-m0,m0,-.15,-.125),e0,!1);const D0=(Ot,t0,p0,le,J0)=>{const ne=ke=>{const qe=Ot*(ke/8-1),Ie=.0275*(1+Math.cos(Math.PI*qe/Ot)),ye=(Xe,De)=>{const[Ne,Oe]=dt(g,qe,Xe);return[Ne,De+Ie,Oe]};return[ye(t0-.06,le),ye(-t0,le),ye(-t0,p0),ye(t0-.06,p0)]};let ae=ne(0);s.painted.quad(ae[0],ae[1],ae[2],ae[3]);for(let ke=1;ke<=16;ke++){const qe=ne(ke);for(let Ie=J0?0:1;Ie<4;Ie++){const ye=(Ie+1)%4;s.painted.quad(ae[Ie],qe[Ie],qe[ye],ae[ye])}ae=qe}s.painted.quad(ae[3],ae[2],ae[1],ae[0])};D0(oo.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),D0(oo.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Gt=P1.walls.find(Wt=>Wt.id==="cervantes-north-garden-wall-west"),[Vt,f0]=Gt.points,Z0=Ge(f0,[Vt[0]-f0[0],Vt[1]-f0[1]]),be=Math.hypot(Vt[0]-f0[0],Vt[1]-f0[1]);Ee(s.painted,Z0,0,be,-.11,.11,0,Gt.height+Fe),Ee(s.painted,Z0,0,be,-.14,.14,Gt.height+Fe,Gt.height+Fe+.065);for(const Wt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:dt(Z0,Wt,-.13),q:dt(Z0,Wt+2.12,-.13),n:[-Z0.cx,-Z0.cz],top:2.75,base:1.25});for(const Wt of[-.535,-.175])Ee(s.ironB,ue,-1.015,-.665,Wt-.175,Wt+.175,0,.004),Ee(o,ue,-1.004,-.676,Wt-.164,Wt+.164,.004,.006);as.forEach((Wt,e0)=>{const s0=Fe*(e0+1)/as.length,[o0,Zt,x0,M0]=Be(ue,Wt,as[e0+1]??Jo,.02,.78),v0=(F0,g0,i0=0)=>s.painted.quad([F0[0],i0,F0[1]],[g0[0],i0,g0[1]],[g0[0],s0,g0[1]],[F0[0],s0,F0[1]],0,i0);v0(Zt,o0),v0(M0,x0),v0(o0,M0,Fe*e0/as.length),e0===as.length-1&&v0(x0,Zt),Ee(o,ue,Wt-.016,Wt+.095,.01,.78,s0-.043,s0+.004)})}$f(s,t,e,m,h);const Bt=xo,_0=6.05;Ee(s.stucco,Bt,qs,ns,-to-.3,-to,0,_0),Ee(s.stucco,Bt,qs,ns,to,to+.3,0,_0),Ee(s.painted,Bt,qs,ns,-to,to,Ls,Ls+.25),Ee(s.stucco,Bt,qs,ns,-to-.3,to+.3,_0-.2,_0),s.soffit.horizontal(Be(Bt,qs,ns,-to,to),Ls,!1),M.push(Hn(Bt,qs-.3,to+.3,0,_0,to-.1,Fe+1.48,.3)),M.push(Hn(Bt,ns-.3,to+.3,0,_0,1.1,Fe+1.73,.3));{const[Z,ht]=dt(Bt,3.4,0);yr(s,Bt,3.4,Ls),c.push({x:Z,y:Ls-.39,z:ht}),a.push({x:Z,y:Ls-.39,z:ht,hanging:!0});const Mt=dt(Bt,qs-.3,-to-.3),kt=dt(Bt,qs-.3,to+.3),jt=kt[0]-Mt[0],Et=kt[1]-Mt[1],It=Math.hypot(jt,Et),Ut=[jt/It,Et/It];a1(s,{p:Mt,d:Ut,n:[-Bt.ax,-Bt.az],len:It,H:_0});const Qt=dt(Bt,1.68,to-.01);m.push({x:Qt[0],y:Fe+1.74,z:Qt[1],nx:-Bt.cx,nz:-Bt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const k0 of[-1,1]){const y0=(R0,m0,pt,_t,Gt,Vt,f0)=>Ee(R0,Bt,m0,pt,k0*to-Math.max(k0*_t,k0*Gt),k0*to-Math.min(k0*_t,k0*Gt),Fe+Vt,Fe+f0);y0(s.painted,qs,7.1,0,.045,0,.14),y0(s.timberDark,2.24,3.96,0,.084,0,2.3),y0(s.painted,2.18,4.02,0,.26,0,.095),y0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const R0 of[2.33,3.11]){y0(s.timber,R0,R0+.76,.084,.11,.11,2.22);for(const[m0,pt]of[[.2,.86],[.97,2.13]])y0(s.timberDark,R0+.08,R0+.68,.11,.132,m0,pt),y0(s.timber,R0+.11,R0+.65,.132,.145,m0+.035,pt-.035)}for(const R0 of[3.02,3.16])y0(s.ironB,R0,R0+.034,.11,.19,.92,.98);y0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let R0=0;R0<18;R0++)y0(s.timber,5.16,5.88,.035,.056,1.04+.055*R0,1.08+.055*R0);y0(s.terra,5.08,5.96,0,.13,.96,1)}}{const Z=Gs.find(R0=>R0.id==="miguel-inner"),ht=Z.pts[Z.pts.length-2],Mt=Z.pts[Z.pts.length-1],kt=Ge(ht,[Mt[0]-ht[0],Mt[1]-ht[1]]),jt=Math.hypot(Mt[0]-ht[0],Mt[1]-ht[1]);M.push(Hn(kt,jt-.6,2.6,0,3.6,.85,Fe+2,.35));for(const R0 of[-1,1]){const m0=(Gt,Vt,f0,Z0,be,Wt,e0)=>Ee(Gt,fo,Vt,f0,R0>0?Z0:-be,R0>0?be:-Z0,Fe+Wt,Fe+e0);m0(s.painted,-.36,xs-.94,1.27,1.55,0,3.4),m0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Gt of[1.14,1.85]){for(const[Vt,f0]of[[.12,.84],[.95,2.15]])m0(s.timber,Gt,Gt+.65,1.18,1.2,Vt,f0);m0(s.ironB,Gt+.53,Gt+.58,1.13,1.19,.89,.95)}m0(s.painted,1.03,2.63,1.03,1.265,0,.08);const pt=dt(fo,xs-1,R0*.54),_t=dt(fo,xs-1,R0*1.7);h.push({p:pt,q:_t,n:[-fo.ax,-fo.az],top:3.28,base:2.48})}s.soffit.horizontal(Be(fo,-.35,xs,-1.27,1.27),Ls,!1),Ee(s.painted,fo,-.35,xs,-1.4,1.4,Ls,Ls+.24);for(const R0 of[2.55,7.35])yr(s,fo,R0,Ls);for(const R0 of[-1,1]){const m0=1.27*R0,pt=Math.min(m0,m0-R0*.05),_t=Math.max(m0,m0-R0*.05);Ee(s.timberDark,fo,6.35,7.26,pt,_t,Fe,Fe+2.14);for(let Gt=0;Gt<3;Gt++)Ee(s.timber,fo,6.43,7.18,pt-.02,_t+.02,Fe+.16+Gt*.63,Fe+.71+Gt*.63)}M.push(Hn(fo,xs-1.18,1.55,0,4,1.05,Fe+1.68,.24));const Et=dt(kt,jt-.6,2.6),It=dt(kt,jt-.6,-2.6),Ut=It[0]-Et[0],Qt=It[1]-Et[1],k0=Math.hypot(Ut,Qt),y0=[Ut/k0,Qt/k0];a1(s,{p:Et,d:y0,n:[y0[1],-y0[0]],len:k0,H:3.6})}const Q0=(Z,ht)=>{const[Mt,kt]=U0(ue,Z,ht);return Mt>-.95&&Mt<4.3&&kt<0},u0=(Z,ht)=>o2(i,Z,ht),A0=(Z,ht)=>ms(ss[1],Z,ht,.35)||ms(ss[2],Z,ht,.35)||ms(ss[3],Z,ht,.35)||ms(ss[0],Z,ht,.1);for(const Z of Gs){let ht=0;for(let Mt=0;Mt+1<Z.pts.length;Mt++){const kt=Z.pts[Mt],jt=Z.pts[Mt+1],Et=Math.hypot(jt[0]-kt[0],jt[1]-kt[1]),It=[(jt[0]-kt[0])/Et,(jt[1]-kt[1])/Et];for(const Ut of[-1,1]){const Qt=[-It[1]*Ut,It[0]*Ut],k0=.3;let y0=null,R0=null;const m0=_t=>{if(y0===null)return;const Gt=y0,Vt=_t,f0=kt[0]+It[0]*((Gt+Vt)/2)+Qt[0]*(Z.hw+.06),Z0=kt[1]+It[1]*((Gt+Vt)/2)+Qt[1]*(Z.hw+.06),be=N2(f0,Z0);if(Z.id==="cervantes"&&Ut>0&&(Mt===2||Mt===1&&Gt>Et-1.3)){y0=null;return}if(Z.id==="elena-north"&&Ut>0&&Math.abs(Gt-23.7)<.01&&Vt>Gt+1){const Wt=(C0,se,me)=>[kt[0]+It[0]*C0+Qt[0]*se,me,kt[1]+It[1]*C0+Qt[1]*se],e0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.055),Wt(C0,.762,.083),Wt(C0,.79,.095),Wt(C0,.87,.095),Wt(C0,.87,0)],s0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.2),Wt(C0,.87,.2),Wt(C0,.87,0)],o0=e0(Gt),Zt=e0(Gt+.12),x0=s0(Gt+.74),M0=s0(Vt);for(let C0=0;C0<4;C0++)s.painted.quad(o0[C0],o0[C0+1],Zt[C0+1],Zt[C0]);s.painted.quad(o0[0],o0[5],o0[4],o0[1]),s.painted.quad(o0[1],o0[4],o0[3],o0[2]),s.painted.quad(Zt[0],Zt[1],x0[1],x0[0]);for(const C0 of[1,2]){const se=Zt[C0],me=Zt[C0+1],we=x0[1],D0=da(se,me,we),Ot=Math.hypot(me[0]-se[0],me[1]-se[1],me[2]-se[2]);s.painted.tri(s.painted.vertex(se,D0,0,0),s.painted.vertex(me,D0,Ot,0),s.painted.vertex(we,D0,0,.62))}s.painted.quad(Zt[3],Zt[4],x0[2],x0[1]),s.painted.quad(Zt[4],Zt[5],x0[3],x0[2]);for(let C0=0;C0<3;C0++)s.painted.quad(x0[C0],x0[C0+1],M0[C0+1],M0[C0]);s.painted.quad(M0[0],M0[1],M0[2],M0[3]);const v0=Wt(Gt,1.108,0),F0=Wt(Gt,1.108,.095),g0=Wt(Gt+.12,1.108,0),i0=Wt(Gt+.12,1.108,.095);s.painted.quad(o0[5],v0,F0,o0[4]),s.painted.quad(o0[4],F0,i0,Zt[4]),s.painted.quad(Zt[4],i0,g0,Zt[5]),s.painted.quad(F0,v0,g0,i0),y0=null;return}if(Z.id==="elena-north"&&Ut<0&&Math.abs(Gt-19.5)<.01&&Vt>24.25){const Wt=(M0,v0,F0)=>[kt[0]+It[0]*M0+Qt[0]*v0,F0,kt[1]+It[1]*M0+Qt[1]*v0],e0=[[Gt,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Vt,.2,0]].map(([M0,v0,F0])=>[Wt(M0,.75,0),Wt(M0,.75,v0-F0),Wt(M0,.765,v0),Wt(M0,.87,v0),Wt(M0,.87,0)]);for(let M0=1;M0<e0.length;M0++){const v0=e0[M0-1],F0=e0[M0];for(let g0=0;g0<4;g0++)s.painted.quad(v0[g0],F0[g0],F0[g0+1],v0[g0+1])}const s0=e0[0],o0=e0[e0.length-1],Zt=Wt(Gt,.765,0),x0=Wt(Vt,.765,0);s.painted.quad(s0[4],Zt,s0[2],s0[3]),s.painted.quad(Zt,s0[0],s0[1],s0[2]),s.painted.quad(o0[0],x0,o0[2],o0[1]),s.painted.quad(x0,o0[4],o0[3],o0[2]),y0=null;return}if(Z.id==="cervantes"&&Mt===1&&Ut<0&&Math.abs(Vt-12.6)<.01&&Gt<11.28){const Wt=(i0,C0,se)=>[kt[0]+It[0]*i0+Qt[0]*C0,se,kt[1]+It[1]*i0+Qt[1]*C0],e0=[[Gt,.75,.87,be+.2],[11.28,.75,.87,be+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([i0,C0,se,me])=>[Wt(i0,C0,0),Wt(i0,se,0),Wt(i0,C0,me),Wt(i0,se,me)]),[s0,o0,Zt,x0]=e0[0];s.painted.quad(o0,s0,Zt,x0);for(let i0=1;i0<e0.length;i0++){const[C0,se,me,we]=e0[i0-1],[D0,Ot,t0,p0]=e0[i0];s.painted.quad(C0,D0,t0,me),s.painted.quad(Ot,se,we,p0),s.painted.quad(we,me,t0,p0)}const[M0,v0,F0,g0]=e0[e0.length-1];s.painted.quad(M0,v0,g0,F0),y0=null;return}if(Z.id==="cervantes"&&Mt===2){const Wt=(s0,o0,Zt)=>[kt[0]+It[0]*s0+Qt[0]*o0,Zt,kt[1]+It[1]*s0+Qt[1]*o0],e0=[Gt,...Gt<Jo&&Vt>Jo?[Jo]:[],Vt];for(let s0=1;s0<e0.length;s0++){const o0=e0[s0-1],Zt=e0[s0],x0=.18+Fe*Math.min(1,o0/Jo),M0=.18+Fe*Math.min(1,Zt/Jo),v0=Ut>0?.75:.87,F0=1.62-v0;s.painted.quad(Wt(o0,v0,x0),Wt(o0,F0,x0),Wt(Zt,F0,M0),Wt(Zt,v0,M0)),s.painted.quad(Wt(o0,v0,0),Wt(o0,v0,x0),Wt(Zt,v0,M0),Wt(Zt,v0,0)),s.painted.quad(Wt(Zt,F0,0),Wt(Zt,F0,M0),Wt(o0,F0,x0),Wt(o0,F0,0))}y0=null;return}s.painted.obox(f0,Z0,It[0],It[1],Vt-Gt,.12,0,be+.2),y0=null},pt=_t=>{if(R0===null)return;const Gt=R0,Vt=_t;if(Vt-Gt>.5){const f0=Z.front+.13,Z0=kt[0]+It[0]*((Gt+Vt)/2)+Qt[0]*f0,be=kt[1]+It[1]*((Gt+Vt)/2)+Qt[1]*f0,Wt=Mt===2&&Ut<0&&Math.abs(Gt-4.2)<.01&&Vt===Et,e0=Z.id==="cervantes"&&(Wt||Ar(Z0,be))?jo([s.stucco.idx,s.painted.idx]):void 0,s0=1.85;s.stucco.obox(Z0,be,It[0],It[1],Vt-Gt,.26,-.02,s0),s.painted.obox(Z0,be,It[0],It[1],Vt-Gt+.02,.32,s0,s0+.06),s.painted.obox(Z0,be,It[0],It[1],Vt-Gt,.2,s0+.06,s0+.12);const o0=Ge([Z0,be],It),Zt=(Vt-Gt)/2,x0=Be(o0,-Zt-.01,Zt+.01,-.16,.16),M0=Be(o0,-Zt,Zt,-.13,.13);s.painted.horizontal(x0,s0,!1,void 0,[M0]),e0==null||e0();const v0=[kt[0]+It[0]*Gt+Qt[0]*Z.front,kt[1]+It[1]*Gt+Qt[1]*Z.front],F0=[kt[0]+It[0]*Vt+Qt[0]*Z.front,kt[1]+It[1]*Vt+Qt[1]*Z.front];h.push({p:v0,q:F0,n:[-Qt[0],-Qt[1]],top:s0+.1})}R0=null};for(let _t=0;_t<Et;_t+=k0){const Gt=_t+k0/2,Vt=kt[0]+It[0]*Gt+Qt[0]*(Z.hw+.06),f0=kt[1]+It[1]*Gt+Qt[1]*(Z.hw+.06);let Z0=!u0(Vt,f0)&&!A0(Vt,f0);for(const me of Gs)me!==Z&&jn(me,Vt,f0).d<me.hw+.1&&(Z0=!1);for(const me of ss)ms(me,Vt,f0,.05)&&(Z0=!1);Vt>Le.x0&&Vt<Le.x1&&f0>Le.z0&&f0<Le.z1&&(Z0=!1);const be=Z.id==="pool-link"||Z.id==="elena-north"&&Gt<j2+8.8,Wt=Z.id==="cervantes"&&Ut>0&&Math.abs(U0(g,Vt,f0)[0])<.72,e0=Z===F2||Z===ai&&(Mt>0||Gt>29.6||Gt<(Ut>0?18.6:10)),s0=Z.id==="cervantes"&&Ut<0&&Q0(Vt,f0);(Wt||be||e0||s0)&&(Z0=!1);const o0=Z.id==="cervantes"&&Ar(Vt,f0);Z0&&!o0&&y0===null&&(y0=_t),(!Z0||o0)&&m0(_t);const Zt=kt[0]+It[0]*Gt+Qt[0]*(Z.front+.15),x0=kt[1]+It[1]*Gt+Qt[1]*(Z.front+.15);let M0=!u0(Zt,x0)&&!A0(Zt,x0)&&!Nr(Zt,x0,.3);for(const me of Gs)me!==Z&&jn(me,Zt,x0).d<me.front+.05&&(M0=!1);Math.hypot(Zt+145.08,x0-52.69)<3.3&&(M0=!1),(e0||s0||be||Z.id==="elena-north"&&Ut>0&&Gt>33||Z.id==="cervantes"&&Ut>0&&ht+Gt>12.5)&&(M0=!1),M0&&R0===null&&(R0=_t),M0||pt(_t);const v0=(Z.hw+.15+Z.front)/2,F0=kt[0]+It[0]*Gt+Qt[0]*v0,g0=kt[1]+It[1]*Gt+Qt[1]*v0,[i0,C0]=U0(ue,F0,g0);!(i0>-.8&&i0<4.2&&C0<-.7&&C0>-3)&&Z0&&!u0(F0,g0)&&!Nr(F0,g0,.1)&&Math.round(Gt/k0)%2===0&&u.push({x:F0,z:g0,nx:Qt[0],nz:Qt[1],width:Z.front-Z.hw-.2,lane:Z.id,s:ht+Gt})}m0(Et),pt(Et)}ht+=Et}}const l0=-175.3;s.painted.obox((Le.x0+l0)/2,Le.z1+.1,1,0,l0-Le.x0,.2,0,.5),Uf(s),Uh(s),Hh(e,t);const Ht=(Z,ht,Mt=!0,kt="")=>{if(!Z.vertexCount)return;const jt=new Te(Z.build(),ht);jt.castShadow=Mt,jt.receiveShadow=!0,jt.name=kt,e.add(jt)};Ht(Yt,fe({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ht(qt,fe({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:ts},surface:`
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
  vec2 centre = axis*(${vo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ht(n,Y2(),!0,"eva-whitewash"),Jf(s),yd(s),Ht(Dh(s),Wh(),!0,"north-pool-north-patios"),Ht(n2(s,!0),fe({key:"np-awning-blue-stripes",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Ht(n2(s),fe({key:"np-awning-grey",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Ht(s.stucco,t.stucco,!0,"stucco"),Ht(s.painted,t.painted,!0,"painted"),Ht(s.glass,t.glass,!1,"glass"),Ht(s.timber,t.timber,!0,"timber"),Ht(s.timberDark,t.timberDark,!0,"timberDark"),Ht(s.ironG,t.ironGreen,!0,"ironG"),Ht(s.ironB,t.ironBlack,!0,"ironB"),Ht(s.terra,t.terracotta,!0,"terra"),Ht(s.eaveClay,t.pot,!0,"eave-course"),Ht(s.roof,t.roof,!0,"roof"),Ht(s.soffit,t.painted,!1,"soffit"),Ht(s.lantern,t.lanternPane,!1,"lantern"),Ht(s.pane,t.lanternPane,!1,"lantern-panes");{const Z=new Ga(.032,12,8);for(const ht of c){const Mt=new Te(Z,t.bulb);Mt.position.set(ht.x,ht.y,ht.z),Mt.scale.set(1,1.35,1),e.add(Mt)}}if(ao.length){const Z=new Te(Us(ao),t.ironBlack);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="lantern-iron",e.add(Z)}if(qa.length){const Z=new Te(Us(qa),t.terracotta);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="tile-mouths",e.add(Z)}Ht(o,t.junctionStone,!0,"elena-inserts"),Ht(Nt,ed(),!1,"elena-lion-border"),Ht(s.ceramic,t.ceramicBlue,!1,"ceramic"),Ht(s.awning,t.awning,!0,"awnings"),Ht(s.shutterG,t.timberGreen,!0,"shutters-green"),Ht(s.coir,t.coir,!1,"doormats"),Ht(s.hose,t.hose,!0,"hose"),Ht(s.rubber,t.rubber,!1,"rubber");for(const Z of M){const ht=new Te(Z,A.has(Z)?t.painted:t.stucco);ht.castShadow=!0,ht.receiveShadow=!0,e.add(ht)}{const[Z,ht]=dt(P0,gs/2,0),[Mt,kt]=dt(xo,ns/2,0),jt=It=>Math.min(Math.hypot(It[0]-Z,It[1]-ht),Math.hypot(It[0]-Mt,It[1]-kt)),Et=Ya.slice().sort((It,Ut)=>jt(It)-jt(Ut)).slice(0,24);Ae.uStains.value.forEach((It,Ut)=>Et[Ut]?It.set(Et[Ut][0],Et[Ut][1],Et[Ut][2],Et[Ut][3]):It.set(0,0,0,0))}return{group:e,masses:i,lanterns:a,climbers:h,beds:u,signs:m,bulbs:c}}function Pd(){return{stucco:Fi(),stuccoWarm:Fi(new S0(1,.97,.92),"stuccoWarm"),painted:Q5(),glass:nh(),timber:Q1(new S0(.3,.15,.07),"timber"),timberDark:Q1(new S0(.16,.085,.045),"timberDark"),timberBench:Q1(new S0(.11,.07,.045),"timberBench"),ironGreen:jr(new S0(.035,.085,.055),"ironGreen"),ironBlack:jr(new S0(.018,.018,.02),"ironBlack"),terracotta:eh(),rubber:oh(),roof:sh(),leaves:lr("leaves",.72),bracts:lr("bracts",.6),fronds:lr("fronds",.5),bark:_1(),palmBark:_1(new S0(.24,.19,.13),"palmbark"),pot:ch(),ceramicBlue:Ja(null,new S0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ja(null,new S0(.8,.8,.76),"ceramicWhite"),coping:rh(),steel:hh(),poolTile:dh(),awning:ah(),lantern:Ci(7),lanternPane:ph(),bulb:Ci(55),foliageCore:lh(),brass:ih(),lawnLime:fe({key:"elena-rim",surface:`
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
}`}),junctionStone:fe({key:"elena-aggregate",surface:U2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ue.ox},${ue.oz});
  vec2 axis = vec2(${ue.ax},${ue.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${as[0]} : (course < 2.5 ? ${as[1]} : ${as[2]});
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
}`}),lawn:fe({key:"elena-turf",uniforms:{uPoolPlan:{value:L2()}},surface:`
${W2}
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
}`}),cushion:ya(new S0(.72,.68,.6),"cushion"),lounger:ya(new S0(.75,.74,.72),"loungerframe"),lifeRing:ya(new S0(.75,.12,.06),"lifering"),lifeRingWhite:ya(new S0(.8,.8,.78),"liferingw"),soil:ya(new S0(.12,.08,.05),"soil"),timberGreen:Q1(new S0(.035,.11,.06),"timberGreen"),coir:uh(),hose:ya(new S0(.03,.22,.06),"hose"),soilMound:mh()}}function Ad(t,o,e){const{water:n,id:s}=o,c=new Pe,a=new Pe,h=new Pe;h.horizontal(n,N5);const u=n.map(([m,d],l)=>{const[i,f]=n[(l+n.length-1)%n.length],[r,p]=n[(l+1)%n.length],w=Math.hypot(p-f,r-i);return(b,x)=>[m+(p-f)*b/w,x,d-(r-i)*b/w]});let g=0;for(let m=0;m<n.length;m++){const d=(m+1)%n.length,l=u[m],i=u[d],f=g+Math.hypot(n[m][0]-n[d][0],n[m][1]-n[d][1]);a.quadUV(l(0,-.4),i(0,-.4),i(0,0),l(0,0),[g,-.4],[f,-.4],[f,0],[g,0]);const r=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<r.length;p++){const w=r[p-1],b=r[p];c.quadUV(l(...w),i(...w),i(...b),l(...b),[g,0],[f,0],[f,.03],[g,.03])}g=f}for(const[m,d,l]of[[a,e.poolTile,"mosaic"],[c,e.coping,"coping"],[h,fh(o),"water"]]){const i=new Te(m.build(),d);i.name=s+"-"+l,i.receiveShadow=!0,i.castShadow=l==="coping",t.add(i)}}function Ed(){const t=fe({key:"north-pool-steel",uniforms:{uCourtSkyGain:Ae.uSkyGain,uCourtSun:Ae.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function Id(t,o,e=t.steel){const n=new hs;n.name="pool-gardens";const s=[];for(const r of o)Ad(n,r,t);const c=[],a=[],h=r=>r.id==="north"?a:c,u=(r,p,w=.022)=>{const b=new Mn(p.map(z=>new lt(...z))),x=new Fn(b,p.length*7,w,10,!1);return r.push(x),x},g=(r,p,w)=>{if(r===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];r.push(new Qr(b.map(([x,z])=>new ro(x,z)),24).translate(p,0,w));return}r.push(new Ro(.055,.07,.028,16).translate(p,.014,w))};function m(r,p,w,b){const[x,z]=b,y=w[0]-p[0],S=w[1]-p[1],M=Math.hypot(y,S);let k=[];for(const T of[-1,1]){const[I,G]=T<0?p:w,P=x+y*T/2,_=z+S*T/2;g(r,I,G);const E=u(r,[[I,0,G],[I,.59,G],[(I+P)/2,.79,(G+_)/2],[P,.56,_],[P,-.96,_]]);r===a&&T<0&&(k=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),s.push({x:I,z:G,r:.09})}const A=r===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const T of A){let I=x,G=z;if(r===a){const P=k.findIndex(R=>R.y<=T),_=k[P-1],E=k[P],L=_.clone().lerp(E,(T-_.y)/(E.y-_.y));I=L.x+y/2,G=L.z+S/2}r.push(new Xo(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(I,T,G))}}for(const r of o)for(const p of r.ladders??[])m(h(r),...p);for(const r of o){const{steps:p}=r;if(!p)continue;const{start:[w,b],forward:[x,z]}=p;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);g(h(r),M[0],M[2]),u(h(r),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),s.push({x:M[0],z:M[2],r:.08})}}for(const[r,p]of o.flatMap(w=>w.showers??[]))g(c,r,p),u(c,[[r,0,p],[r,1.8,p],[r-.03,1.99,p],[r-.19,2.13,p],[r-.33,2.13,p],[r-.36,2.09,p]],.024),c.push(new Ro(.031,.068,.046,20).translate(r-.36,2.07,p)),c.push(new Ro(.027,.03,.07,16).rotateZ(Math.PI/2).translate(r-.041,1.04,p)),s.push({x:r,z:p,r:.07});const d=[],l=[];for(const[r,p]of o.flatMap(w=>w.covers??[]))d.push(new Ro(.14,.14,.008,48).translate(r,.004,p)),l.push(new Ro(.012,.012,.003,12).translate(r+.08,.009,p));for(const[r,p]of o.flatMap(w=>w.drains??[])){const w=new Pe;w.box(r-.19,0,p-.19,r+.19,.006,p+.19),d.push(w.build()),l.push(new Ro(.15,.15,.006,48).translate(r,.009,p));for(const b of[.054,.079,.104,.129])c.push(new gn(b,.004,6,48).rotateX(Math.PI/2).translate(r,.013,p));for(let b=0;b<4;b++)c.push(new Xo(.27,.005,.008).rotateY(b*Math.PI/4).translate(r,.014,p));c.push(new Ro(.042,.042,.01,24).translate(r,.015,p))}for(const[r,p]of[[d,t.coping],[l,t.ironBlack]]){if(!r.length)continue;const w=new Te(Us(r),p);w.receiveShadow=!0,n.add(w)}const i=[],f=[];for(const r of o)for(const[p,w]of r.rings??[]){const{centre:b}=r,x=h(r),z=Math.atan2(b[0]-p,b[1]-w);g(x,p,w),x.push(new Ro(.025,.031,1.23,12).translate(p,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(p,.92,w);x.push(new Xo(.042,.04,.21).rotateY(z).translate(p+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),i.push(y(new gn(.287,.064,14,56)));for(let S=0;S<4;S++)f.push(y(new gn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(y(new gn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));s.push({x:p,z:w,r:.13})}for(const[r,p]of[[c,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!r.length)continue;const w=new Te(Us(r),p);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:s}}function Td(t){const o=Ed(),{group:e,obstacles:n}=Id(t,[R1,Nc],o);qd({group:e,obstacles:n},t,o);const s=new Pe;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])s.box(m,.14,.402,m+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const c=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const d=.159+.038*m,l=r=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,w])=>[r,d+c*p-a*w,.4275+a*p+c*w]),i=l(-.481),f=l(.481);for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(i[r],f[r],f[p],i[p])}}const h=fe({key:"north-pump",uniforms:{uApronSun:Ae.uSunIntensity},surface:`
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
}`}),u=h.onBeforeCompile;h.onBeforeCompile=function(m,d){u.call(this,m,d),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const g=new Te(s.build(),h);return g.position.set(-171.28,0,19.6),g.rotation.y=re.degToRad(40.1),g.castShadow=g.receiveShadow=!0,e.add(g),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function qd(t,o,e){const n=[],s=[],c=(i,f,r,p=0)=>new Ro(i,i,r-f,16).translate(0,(f+r)/2,p);n.push(c(.085,0,.018),c(.024,.015,2.02),c(.032,1.04,1.12),c(.024,1.97,2.02,.38));const a=new gn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new Ro(.026,.058,.08,20).translate(0,1.94,.38),new Ro(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new Ro(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),c(.011,.31,.36,.13)),s.push(c(.052,1.895,1.901,.38));const h=new hs;for(const[i,f]of[[n,e],[s,o.ironBlack]]){const r=new Te(Us(i),f);r.castShadow=r.receiveShadow=!0,h.add(r)}for(const i of Oo.showers.filter(f=>f.id.startsWith("np-shower-north-"))){const[f,r]=i.at,p=h.clone();p.name=i.id,p.position.set(f,0,r),p.rotation.y=re.degToRad(i.turn),t.group.add(p),t.obstacles.push({x:f,z:r,r:.085})}const u=Oo.hatches.find(i=>i.id==="np-east-deck-hatch"),[g,m]=u.size,d=fe({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${m});
  vec2 edge = vec2(${g},${m})*.5-abs(q);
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
}`}),l=new Te(new Jr(g,m).rotateX(-Math.PI/2),d);l.name=u.id,l.rotation.y=re.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function _d(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),c=document.createElement("canvas");c.width=512,c.height=s;const a=c.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let g=1;g<h;g++)a.beginPath(),a.moveTo(g/h*512,0),a.lineTo(g/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let g=0;for(const m of t.split(" ")){const d=m.length*34;a.fillStyle="#14181e",a.fillRect(g,15,d,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,g+d/2,50,d-6),g+=d+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const g=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((m,d)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(d*g+1,0,g-2,s),a.fillStyle="#fffced",a.fillText(m,(d+.5)*g,s*.54,g-5))})}const u=new L1(c);return u.colorSpace=Wc,u.anisotropy=4,u}function vn(t,o=18){return new Qr(t.map(([e,n])=>new ro(e,n)),o)}function Gd(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Pe,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let c=[];for(const[u,g,m]of t){const d=m*Math.PI/180,l=Array.from({length:e},(i,f)=>{const r=2*Math.PI*f/e,p=Math.cos(r),w=Math.sin(r),b=p*u/1e3,x=w*u/1e3;return o.vertex([b,g/1e3,x],[p*Math.sin(d),Math.cos(d),w*Math.sin(d)],b,x)});for(let i=0;i<e;i++){const f=(i+1)%e;c.length?(o.tri(c[i],l[i],l[f]),o.tri(c[i],l[f],c[f])):o.tri(n,l[i],l[f])}c=l}for(let u=0;u<e;u++)o.tri(s,c[(u+1)%e],c[u]);const a=fe({key:"elena-lawn-cover",surface:`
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
}`}),h=new Te(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Dd(t,o){const e=(m,d,l=t.painted)=>{const i=Oo.furniture.find(r=>r.id===m),f=new Te(d.build(),l);f.name=m+(l===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],Qa,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(m,d,l,i,f=!1){const r=l+i*.21;for(const p of[d-.21,d+.21]){for(const w of[r,l-i*.21])m.box(p-.015,0,w-.015,p+.015,w===r?.85:f?.62:.42,w+.015);f&&m.box(p-.02,.62,l-.23,p+.02,.66,l+.23)}m.box(d-.23,.42,l-.23,d+.23,.46,l+.23);for(let p=0;p<4;p++){const w=.515+.097*p;m.box(d-.225,w,r-.016,d+.225,w+.072,r+.016)}}const s=new Pe,c=new Pe;s.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const d of[-.84,.84])s.box(d-.02,0,m*.39-.02,d+.02,.725,m*.39+.02);for(const d of[-.55,0,.55])n(s,d,m*.75,m)}n(c,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",c);const a=new Pe,h=new Pe;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let m=0;m<4;m++){const d=m*Math.PI/2,l=Math.cos(d),i=Math.sin(d),f=(r,p,w)=>[r*l-w*i,p,r*i+w*l];h.quad(f(-u,2.33,u),f(u,2.33,u),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-u,2.24,u),f(u,2.24,u),f(u,2.33,u),f(-u,2.33,u))}e("np-patio-parasol",a);const g=fe({key:"np-patio-canvas",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,g)}function Wd(t,o){const e=new Pe,n=new Pe,s=new Pe,[c,a]=u1.table;for(const r of[-1,1]){const p=c+r*.375,w=a+r*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(p-.023,0,x-.023,p+.023,.725,x+.023)}e.box(p-.016,.667,a-.817,p+.016,.725,a+.817),e.box(c-.352,.667,w-.016,c+.352,.725,w+.016)}e.seed=1;for(let r=0;r<8;r++){const p=c-.43+r*.108;e.box(p,.725,a-.9,p+.104,.755,a+.9)}for(const r of[-1,1])for(const p of[-.6,0,.6]){const w=c-.73*r,b=a+p;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-r*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-r*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*r];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(r,p,w){e.seed=1,e.box(r-.215,0,p-.215,r+.215,.087,p+.215),e.box(r-.201,.087,p-.201,r+.201,.103,p+.201),n.box(r-.021,.103,p-.021,r+.021,2.12,p+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],T=S*Math.PI/12,I=T+.13*k,G=A*(1-.068*Math.cos(8*T)+.035*Math.sin(3*T+2*k));return[r+G*Math.cos(I),k+(M===0?.016*Math.cos(8*T):0),p+G*Math.sin(I)]},z=S=>[r+.015*Math.cos(S*Math.PI/12),.17+b[0][0],p+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...u1.shade,!1),h(...u1.grey,!0);const[u,g]=u1.fire,m=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],d=(r,p,w)=>[u+p*Math.cos(r*Math.PI/16),w,g+p*Math.sin(r*Math.PI/16)];for(let r=-16;r<16;r++){for(let p=1;p<m.length;p++){const[w,b]=m[p-1],[x,z]=m[p],y=r>=-3&&r<3&&p>=3&&p<=4,S=y?n:s,M=y?.134:w,k=y?.134:x;S.quad(d(r,M,b),d(r,k,z),d(r+1,k,z),d(r+1,M,b)),y&&(p===3&&s.quad(d(r,M,b),d(r+1,M,b),d(r+1,w,b),d(r,w,b)),p===4&&s.quad(d(r,x,z),d(r+1,x,z),d(r+1,k,z),d(r,k,z)),r===-3&&s.quad(d(r,w,b),d(r,x,z),d(r,k,z),d(r,M,b)),r===2&&s.quad(d(r+1,M,b),d(r+1,k,z),d(r+1,x,z),d(r+1,w,b)))}n.quad(d(r,.191,.216),d(r,.191,.229),d(r+1,.191,.229),d(r+1,.191,.216))}const l=r=>Array.from({length:32},(p,w)=>{const[b,,x]=d(w,r,0);return[b,x]});n.horizontal(l(.078),.781),s.horizontal(l(.127),.165,!1);for(const r of[0,11,-11]){const[p,,w]=d(r,.17,0);n.box(p-.014,0,w-.014,p+.014,.222,w+.014)}const i=fe({key:"station-patio-furniture",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),f=(r,p,w)=>{const b=new Te(p.build(),w);b.name=r,b.rotation.y=-Math.atan2(W0.az,W0.ax),b.position.set(W0.ox,Ds,W0.oz),b.castShadow=b.receiveShadow=!0,o.add(b)};f("station-patio-dining",e,i),f("station-chiminea",s,t.pot),f("station-iron",n,t.ironBlack)}function Ld(t,o,e){const[n,s]=dt(W0,-8.34,1.78),[c,a]=dt(W0,-5.98,-1.43);e.push({x:n,z:s,r:.265},{x:c,z:a,r:.12});const h=(d,l,i)=>{const f=new Te(l,i);f.name=d,f.castShadow=f.receiveShadow=!0,o.add(f)},u=[];for(let d=0;d<24;d++){const l=d%12<2,i=l?-.016:.155,f=(d-1.5)*Math.PI/12;u.push(new Xo(l?.051:.03,.737-i,.047).translate(l?.234:.224,(.737+i)/2,0).rotateY(-Math.atan2(W0.az,W0.ax)-f))}h("elena-bin-staves",Us(u).translate(n,0,s),t.timberBench);const g=vn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,s);h("elena-bin-rim",vn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,s),t.steel);const m=vn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(c,0,a);h("elena-bin-liner-and-light-base",Us([g,m]),t.ironBlack),h("elena-lawn-light",vn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(c,0,a),Ja(null,new S0(.86,.735,.49),"elena-lawn-diffuser"))}function jd(t,o){const e=new hs;e.name="props";const n=[],s=[];for(const x of o.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new Jr(x.w,z),S=Ja(_d(x.text,x.w,x.darkTiles),new S0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new Te(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const c=vn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=vn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=vn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=vn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),g=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=vn(g,32),d=m.getIndex().array,l=(g.length-1)*6,i=[],f=[];for(let x=0;x<d.length;x+=l){const z=x+l;i.push(...d.subarray(x,z-6)),f.push(...d.subarray(z-6,z))}m.setIndex(i.concat(f)),m.clearGroups(),m.addGroup(0,i.length,0),m.addGroup(i.length,f.length,1);const r=fe({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${$0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${P0.ox},${P0.oz});
      float across = dot(delta, vec2(${P0.cx},${P0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${P0.ax},${P0.az}));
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
    }`}),p=(x,z,y,S,M="none",k=!1,A=0)=>{const T=A?new Te(m,[r,t.soil]):new Te(k?h:S?c:a,k?t.ceramicBlue:t.pot);A&&!S&&T.scale.set(.66,.64,.66),T.position.set(x,z+(A?.012*(S?1:.7):.03),y);const I=new Te(u,A?r:t.pot);I.position.set(x,z,y),I.scale.setScalar(S?1:.7),I.receiveShadow=!0,e.add(I),T.rotation.y=x*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const G=S?.5:k?.55:.31;n.push({x,y:z+G+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),s.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=dt(P0,8.25,x);p(z,$0,y,!0,"none",!1,x)}const w=new Pe,b=new Pe;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=dt(P0,x,z),M=(k,A,T,I,G,P,_)=>{const[E,L]=dt(P0,x+A,z+T);k.obox(E,L,P0.ax,P0.az,I,G,$0+P,$0+_)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);s.push({x:y,z:S,r:.25}),n.push({x:y,y:$0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,T]=dt(P0,x+.24*k,z);n.push({x:A,y:$0+.81+k*.23+(z>0?.12:0),z:T,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new Te(w.build(),t.painted),new Te(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-to+.35,!0],[1.68,to-.35,!0],[5.6,-to+.3,!1]]){const[S,M]=dt(xo,x,z);p(S,Fe,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=dt(fo,xs-1.72,x*.86);p(z,Fe,y,!1,"red")}p(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),p(-146,0,47.6,!1,"red");{const x=new Pe,[z,y]=dt(xo,5.75,to-.28),S=xo.ax,M=xo.az;for(let A=-2;A<=2;A++)x.obox(z+xo.cx*A*.082,y+xo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+xo.cx*.17,y+xo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+xo.cx*.17,y+M*A+xo.cz*.17,S,M,.05,.05,.42,.9);const k=new Te(x.build().translate(0,Fe,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),s.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return Dd(t,e),Wd(t,e),Ld(t,e,s),e.add(Gd()),{group:e,balls:n,obstacles:s}}const Rd=`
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
}`,Fd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Cd(t){const o=new hs;o.name="motes";const e=[];for(const s of t){const c=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new Fo;h.setAttribute("position",new Pr(c,3)),h.setAttribute("aSeed",new Pr(a,4));const u=s.a1-s.a0,g=s.c1-s.c0,m=new Kr({vertexShader:Rd,fragmentShader:Fd,uniforms:{uTime:Ae.uTime,uSunColor:Ae.uSunColor,tShadow:{value:null},uShadowMat:{value:new wo},uBoxMin:{value:new lt(0,s.y0,0)},uBoxSize:{value:new lt(u,s.y1-s.y0,g)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:n3,depthWrite:!1,transparent:!0}),d=new a3(h,m);d.frustumCulled=!1;const[l,i]=dt(s.f,s.a0,s.c0);d.matrixAutoUpdate=!1,d.matrix.makeBasis(new lt(s.f.ax,0,s.f.az),new lt(0,1,0),new lt(s.f.cx,0,s.f.cz)),d.matrix.setPosition(l,0,i),d.renderOrder=20,o.add(d),e.push(m)}return{group:o,bind:(s,c)=>{const a=s.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=c,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Nd(t,o,e){const n=new hs;n.name="world";const s=Pd(),c=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=th(xh(yh)),h=new Te(Gf(J2),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Fo,j=[[1,gs,-te,.12],[vo.level.rampLength,gs,.12,te],[gs,io.a1,-io.hw,io.hw],[Go.a0,Go.a1+.3,-1.7,Go.hw]],F=[],C=[];for(const[X,it,rt,gt]of j){const Lt=F.length/3;for(const[Yt,Nt]of[[X,rt],[it,rt],[it,gt],[X,gt]]){const[Jt,a0]=dt(P0,Yt,Nt);F.push(Jt,$0,a0)}C.push(Lt,Lt+2,Lt+1,Lt,Lt+3,Lt+2)}if(D.setAttribute("position",new Ye(F,3)),D.setAttribute("normal",new Ye(F.map((X,it)=>it%3===1?1:0),3)),D.setAttribute("uv",new Ye(new Array(F.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let X=0;X<C.length;X+=3)[C[X+1],C[X+2]]=[C[X+2],C[X+1]];D.setIndex(C),D.computeVertexNormals()}const nt=new Te(D,a);nt.receiveShadow=!0,n.add(nt)}await c();const u=new Pe,g=(D,j,F,C,K,nt,X=nt)=>{const it=(rt,gt,Lt)=>{const[Yt,Nt]=dt(D,rt,gt);return[Yt,Lt,Nt]};u.quad(it(j,C,nt),it(j,K,nt),it(F,K,X),it(F,C,X))},m=-1.075;g(ue,0,Jo,m,.02,0,Fe);const[d,l]=dt(ue,0,m),[i,f]=dt(ue,Jo,m),r=[-ue.cx,0,-ue.cz];u.tri(u.vertex([d,0,l],r,0,0),u.vertex([i,Fe,f],r,Jo,Fe),u.vertex([i,0,f],r,Jo,0)),as.forEach((D,j)=>g(ue,D,as[j+1]??Jo,.02,.78,Fe*(j+1)/as.length)),n.add(Cf(s,a)),n.add(Df(s)),n.add(_f(s,a)),n.add(jf(s,e.foliageDensity)),g(ue,Jo,y2,-1.12,1.12,Fe);const p=(D,j=!1)=>{const F=X=>U0(ue,...dt(xo,X,D))[1],C=j?ns:(-1.12-F(0))/(F(1)-F(0)),[K,nt]=dt(xo,C,D);return[K,Fe+(j?.001:0),nt]};u.quad(p(-to),p(to),p(to,!0),p(-to,!0)),g(As,0,Ve.end,-.64,Ve.across[0],0,.5),Ve.risers.forEach((D,j)=>g(As,D+Kn,Ve.risers[j+1]??Ve.end,Ve.across[0],Ve.across[1],.5*(j+1)/Ve.risers.length)),n.add(Nf(s));const w=Gs.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[j,F]=w.pts[D-1],[C,K]=w.pts[D],nt=Ge([j,F],[C-j,K-F]);g(nt,-.07,Math.hypot(C-j,K-F)+.07,-1.15,1.15,Fe+5e-4*D)}const b=(D,j)=>{const[F,C]=dt(fo,-.35,D);if(j)return[F,Fe+.002,C];const nt=(-1.5-U0(Io,F,C)[1])/(fo.ax*Io.cx+fo.az*Io.cz);return[F+fo.ax*nt,Fe,C+fo.az*nt]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),R2.draw(u);const x=new Te(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const z=kd(s);z.signs.push(...N3),n.add(z.group),n.add(gh(s,e.foliageDensity,!1)),await c(),o(.45,"Filling the pools");const y=Td(s);n.add(y.group);const S=jd(s,z);n.add(S.group),await c();const M=[...y.obstacles,...S.obstacles],k=(D,j)=>{if(Ch(D,j))return!1;const[F,C]=U0(P0,D,j);if(Rh(F,C)||F>=io.a1-.34&&F<=Go.a1&&Math.abs(C)<Go.hw)return!1;const K=F>gs-.55?1.15:te;let nt=F>=-1.38&&F<io.a1-.34&&Math.abs(C)<K-.22;if(Gr(F,C,.22)&&(nt=!0),F>=0&&F<io.a1&&Math.abs(C)<te&&!nt)return!1;for(const V0 of Gs){const w0=jn(V0,D,j);w0.d<=V0.hw-.05&&w0.s>=V0.walk[0]&&w0.s<=V0.walk[1]&&(nt=!0)}if(!nt)for(const V0 of ss)ms(V0,D,j,-.22)&&(nt=!0);!nt&&D<-161&&j<30&&lo(D,j,sl)&&(nt=!0),!nt&&D>Le.x0+.25&&D<Le.x1&&j>Le.z0+.25&&j<Le.z1-.25&&(nt=!0),!nt&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(nt=yc(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98);const[X,it]=U0(F1,D,j);X>=-.56&&X<Yn-.22&&Math.abs(it)<.31&&(nt=!0);const[rt,gt]=U0(As,D,j);if(rt>=0&&rt<Ve.end&&(gt<-.6||gt>Ve.across[1])&&Math.abs(gt)<1.4||rt>2.4&&rt<3.7&&Math.abs(gt)>.61&&Math.abs(gt)<1.4||(nt=_3(D,j)||q5(D,j)||Ti(D,j)||(j3(D,j)??nt),w3(D,j)||!nt&&!v3(D,j))||D<-181&&j>9&&j<25.3&&(lo(D,j,$i)||bs(D,j,$i)<.25)||j>89&&j<101&&D<-134&&D>-140&&(lo(D,j,Cr)||bs(D,j,Cr)<.22))return!1;const[Lt,Yt]=U0(fo,D,j);if(Lt>xs-1.39&&Lt<xs-.78&&Math.abs(Yt)>.8&&Math.abs(Yt)<1.8||Lt>-.78&&Lt<.1&&Math.abs(Yt)>.63&&Math.abs(Yt)<1.9)return!1;const[Nt,Jt]=U0(W0,D,j);if(Ih(D,j)||jh(Nt,Jt)||Nt>-1&&Nt<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[a0,r0]=U0(xo,D,j);if(Math.abs(a0-ns+.15)<.36&&Math.abs(r0)>.9&&Math.abs(r0)<to+.3||a0>qs-.48&&a0<qs+.15&&Math.abs(r0)>1.14&&Math.abs(r0)<1.94||R5(D,j,.38)||j5(D,j,.38))return!1;for(const V0 of M)if(Math.hypot(D-V0.x,j-V0.z)<V0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=Kf(s,z,e.foliageDensity,(D,j,F)=>Nr(D,j,F),S.balls);n.add(A.group);const T=Mh(A.group,s,e.foliageDensity);for(const D of A.obstacles)M.push(D);await c();const I=[];for(const D of z.lanterns.filter(j=>j.hanging)){const j=new c3(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),I.push(j)}const G=[];{const[D,j]=dt(P0,gs/2,0);G.push([D,j,P0.ax,P0.az,gs/2,te,on,2.4]);const[F,C]=dt(xo,(ns+qs)/2,0),[K,nt]=dt(fo,xs/2,0);G.push([K,nt,fo.ax,fo.az,xs/2,1.27,Ls,1.5]),G.push([F,C,xo.ax,xo.az,(ns-qs)/2,to,Ls,2.2])}Ua("covered passages",G.length,Ae.uCoverA.value.length),G.forEach((D,j)=>{Ae.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),Ae.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const P=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=io.a0,j=Go.a1,[F,C]=dt(P0,(D+j)/2,0);P.push({cx:F,cz:C,ax:P0.ax,az:P0.az,halfLen:(j-D)/2,halfWidth:io.hw+.2,height:3.6,density:.18})}Ua("shaft air boxes",P.length,mo.air);const _=(D,j)=>{for(const F of G){const C=D-F[0],K=j-F[1],nt=C*F[2]+K*F[3],X=-C*F[3]+K*F[2];if(Math.abs(nt)<F[4]&&Math.abs(X)<F[5]+.1)return Math.min(1,(F[4]-Math.abs(nt))/2)}return 0},E=(D,j)=>{for(const K of K2.mats){const nt=D-K.x,X=j-K.z,it=Math.cos(K.angle),rt=Math.sin(K.angle);if(Math.abs(it*nt+rt*X)<K.along&&Math.abs(-rt*nt+it*X)<K.across)return"pebble"}const[F,C]=U0(P0,D,j);if(Gr(F,C)&&Math.abs(C)>te)return"tile";if(F>0&&F<1.65&&C>.12&&C<te)return"rubber";for(const K of ss)if(ms(K,D,j)&&K.kind===2)return"glaze";if(Ti(D,j)&&A2(D,j)[0]>=.15)return"tile";if(yc(D,j)||j>85&&D>-139)return"deck";for(const K of Gs)if(jn(K,D,j).d<K.hw&&K.kind===2)return"glaze";return"tile"},L=Cd([{f:P0,a0:.2,a1:gs,c0:-te+.05,c1:te-.05,y0:$0+.1,y1:on-.1,n:1400},{f:P0,a0:gs,a1:Go.a1,c0:-1.7,c1:Go.hw,y0:$0+.1,y1:3.3,n:1600}]);n.add(L.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:Wr[0],z:Wr[1],kind:"pool"},{x:Dr[0],z:Dr[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:z,walkable:k,groundY:N2,surfaceAt:E,coverAt:_,airs:P,lights:I,emitters:R,motes:L}}const Bd=2.1,c2=3.8,Vd=.75;class $d{constructor(o){L0(this,"x",0);L0(this,"z",0);L0(this,"yaw",0);L0(this,"pitch",0);L0(this,"eye",1.62);L0(this,"y",0);L0(this,"vx",0);L0(this,"vz",0);L0(this,"phase",0);L0(this,"crouchT",0);L0(this,"yawVel",0);L0(this,"dip",0);L0(this,"lastGround",0);L0(this,"onStep",null);L0(this,"speed",0);this.env=o}teleport(o,e,n,s,c){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=c!==void 0?c-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const c=e.crouch?Vd:e.run?c2:Bd,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),g=Math.sin(this.yaw);let m=a*e.move.y+u*e.move.x,d=h*e.move.y+g*e.move.x;const l=Math.hypot(m,d);l>1&&(m/=l,d/=l);const i=m*c,f=d*c,r=l>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*r),this.vz+=(f-this.vz)*Math.min(1,o*r);const p=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<b;M++){const k=this.vx*o/b,A=this.vz*o/b,T=this.x+k,I=this.z+A;this.env.walkable(T,I)?(this.x=T,this.z=I):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-p,this.z-w);this.speed=o>0?x/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,c=e,a=Math.min(1,this.speed/c2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*c*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*c*Math.min(1,this.speed/.6),g=Math.sin(n*1.6)*.004*c,m=Math.cos(this.yaw),d=Math.sin(this.yaw);o.position.set(this.x+m*u,this.y+s+h+g-this.dip*c,this.z+d*u),o.rotation.order="YXZ";const l=re.clamp(-this.yawVel*.012,-.05,.05)*c+Math.sin(this.phase*.5)*.004*c*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*c,-this.yaw,l)}}function r2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);let h=0,u=0,g=0;for(let m=0;m<n;m++){const d=Math.random()*2-1;e?(h=.99765*h+d*.099,u=.963*u+d*.2965,g=.57*g+d*1.0526,a[m]=(h+u+g+d*.1848)*.18):a[m]=d}}return s}function i2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of e){const u=Math.floor((h+c*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return s}class Ud{constructor(o){L0(this,"ctx",null);L0(this,"master");L0(this,"dry");L0(this,"wetIn");L0(this,"wetOut");L0(this,"passageSend");L0(this,"courtSend");L0(this,"noise");L0(this,"pink");L0(this,"cicadas",[]);L0(this,"pools");L0(this,"poolGain");L0(this,"poolPanner");L0(this,"outside");L0(this,"nextSong",0);L0(this,"nextVoice",0);L0(this,"birds");L0(this,"whistle");L0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=r2(e,3),this.pink=r2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const c=e.createConvolver();c.buffer=i2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=i2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(c).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,c=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=c,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,c.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),s.connect(c).connect(a).connect(this.outside)}for(const[s,c,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const g=o.createOscillator();g.frequency.value=1/c;const m=o.createGain();m.gain.value=.022,g.connect(m).connect(u.gain);const d=o.createGain();d.gain.value=420,g.connect(d).connect(h.frequency),g.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(c=>Math.hypot(c.x-s.x,c.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const c=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const g=o.createGain();g.gain.value=.5,u.connect(g).connect(h.gain),u.start();const m=o.createGain();m.gain.value=0;const d=this.panner(s.x,3.5,s.z,2.5,1.4);c.connect(a).connect(h).connect(m).connect(d),d.connect(this.dry),d.connect(this.wetIn),this.cicadas.push({g:m,p:d,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=600,c.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(c.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(c).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const c=this.birds.filter(d=>{const l=Math.hypot(o-d.x,e-d.z);return l>5&&l<17}),a=c[Math.floor(Math.random()*c.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let g=n.currentTime+.04;const m=(d,l,i,f,r)=>{const p=n.createOscillator();p.setPeriodicWave(this.whistle);const w=d*(.9+Math.random()*.2);p.frequency.setValueAtTime(l*u,g),p.frequency.exponentialRampToValueAtTime(i*u,g+w*.32),p.frequency.exponentialRampToValueAtTime(f*u,g+w*.86),p.frequency.exponentialRampToValueAtTime(f*u*.92,g+w);const b=n.createGain();b.gain.setValueAtTime(0,g);const x=r*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,g+.012),b.gain.exponentialRampToValueAtTime(x*.65,g+w*.62),b.gain.linearRampToValueAtTime(0,g+w),p.connect(b).connect(h),p.start(g),p.stop(g+w),g+=w+.008+Math.random()*.014};if(!s)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),g+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),g+=.1;const d=3+Math.floor(Math.random()*4);for(let l=0;l<d;l++){const i=3420-l*95;m(.062,i,i*1.15,i*.75,.012-l*.001)}}this.nextSong=g+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,c=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),g=s.createGain(),m=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let d=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,d=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,d=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,d=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,d=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,d=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,g.gain.setValueAtTime(0,c),g.gain.linearRampToValueAtTime(.32*m,c+.004),g.gain.exponentialRampToValueAtTime(.001,c+d),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(g),g.connect(this.dry),g.connect(this.wetIn),a.start(c,Math.random()*2,d+.02),o==="pebble")for(let l=1;l<3;l++){const i=s.createBufferSource();i.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,c+l*.025),f.gain.linearRampToValueAtTime(.12*m,c+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,c+l*.025+.04),i.connect(h),i.connect(f).connect(this.dry),i.start(c+l*.025,Math.random()*2,.05)}}update(o,e,n,s,c,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,g=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,g,.05),u.positionY.setTargetAtTime(e,g,.05),u.positionZ.setTargetAtTime(n,g,.05),u.forwardX.setTargetAtTime(Math.sin(s),g,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),g,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*c,g,.3),this.courtSend.gain.setTargetAtTime(.25*(1-c),g,.3),this.cicadas.forEach((l,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*c),g,.5)});let m=1/0,d;for(const l of this.pools){const i=Math.hypot(o-l.x,n-l.z);i<m&&(m=i,d=l)}d&&(this.poolPanner.positionX.value=d.x,this.poolPanner.positionZ.value=d.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),g,.4),this.outside.gain.setTargetAtTime(1-c*.59,g,.32),this.enabled&&g>=this.nextSong&&this.song(o,n)}}const Ml=Ge([-100.46,74.56],[45.08,-26.42]),Od=(t,o)=>dt(Ml,t,o),h4=(t,o)=>U0(Ml,t,o),Hd={x0:-125,x1:-46,z0:38,z1:154};function Aa(t,o,e,n,s,c,a){const[h,u]=Od(n,s);return{id:t,label:o,photo:"IMG_"+e,x:h,z:u,yaw:c,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const rc=[Aa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Aa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Aa("E2B","Eva · bench",2727,38.4,0,235,-20),Aa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Aa("E2D","Eva · paving",2732,18.8,0,218,-45),Aa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ic,l2]=Wl.find(t=>t.id==="jorge").points,Yd=Ge([ic[0],ic[1]],[l2[0]-ic[0],l2[1]-ic[1]]),Xd=(t,o)=>dt(Yd,t,o),Kd={x0:-140,x1:-15,z0:100,z1:198};function Ea(t,o,e,n,s,c,a,h){const[u,g]=Xd(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:g,yaw:c,pitch:a,fov:62,note:h}}const lc=[Ea("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ea("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ea("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ea("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ea("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ea("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Zd=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Jd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Qd={x0:-130,x1:49,z0:90,z1:245},hc=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Jd,...Zd],Ur=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:St(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function t4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Ur[0]:Ur.find(e=>e.id===o)??null}const Qe=t=>document.getElementById(t);function c1(t,o){Qe("loader-bar").style.width=Math.round(t*100)+"%",Qe("loader-text").textContent=o}function Or(t){const o=Qe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",Qe("loader").hidden=!0}const e4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function o4(t,o){if(ms(ss[1],t,o)||ms(ss[2],t,o))return"Calle Elena · covered walkway";if(ms(ss[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>Le.x0&&t<Le.x1&&o>Le.z0&&o<Le.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(lo(t,o,Na)||lo(t,o,Ba))return"Main car park · provisional";if(t>-92&&E1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Gs){const c=jn(s,t,o).d;c<n&&(n=c,e=s.name)}return e}async function s4(){var m0;const t=K3(),o=hc.find(pt=>{var _t;return pt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),e=rc.find(pt=>{var _t;return pt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),n=lc.find(pt=>{var _t;return pt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),s=e?rc[0]:n?lc[0]:o?hc[0]:_r[0];!e&&!o&&!n&&zh();{const pt=new URLSearchParams(location.search);pt.get("el")&&(Ra.el=Number(pt.get("el"))),pt.get("az")&&(Ra.az=Number(pt.get("az")))}s1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const c=Qe("view"),a=new Vi(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:s1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Vi.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new g5(c,()=>a.value)}catch(pt){Or("WebGL 2 is required. "+pt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Or("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,g=new Xr,m=new r3(62,16/9,.05,400);g.add(m),c1(.05,"Lighting the sky");const d=new S5(u);g.add(d.dome);const l=new i3(16777215,1);l.castShadow=!0,g.add(l,l.target),h.sun=l;const i=new l3(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),m.add(i,i.target);let f=s.shafts??1,r=s.warm??0;const p={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=s.ev??0;let x=_i(a.value.time);const z=()=>e?Hd:n?Kd:o?Qd:w?p:b===1?x3:b===2?b3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:r,S=()=>{Ae.uSkyWarm.value=y(),x=_i(a.value.time),l.color.copy(x.colour),l.intensity=Ae.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(Ae.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*f,h.flare=a.value.time==="midday"?.5:1,Ni(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,d.refreshEnvironment(g);const pt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),_t=Ae.uSunIntensity.value*Math.pow(pt,.6)*.42*(1+.9*Ae.uSkyWarm.value);Ae.uGroundBounce.value.setRGB(x.colour.r*.4*_t,x.colour.g*.26*_t,x.colour.b*.17*_t)},M=qn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],T=()=>{const[pt,_t]=A();h.fit(pt,_t,t.w?1:k()),m.aspect=pt/_t,m.fov=pt<_t?78:62,m.updateProjectionMatrix()};T(),S(),c1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await e4();const I=e||n||o?null:Sh().catch(pt=>(console.warn("Miguel banana unavailable",pt),null)),G=e?await(await Yc(async()=>{const{buildEva:pt}=await import("./index-CLSPO2NB.js");return{buildEva:pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(g):n?await(await Yc(async()=>{const{buildJorge:pt}=await import("./index-BJrJRr8m.js");return{buildJorge:pt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(g):o?await(await Yc(async()=>{const{buildCoast:pt}=await import("./index-DSPDIB-R.js");return{buildCoast:pt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(g):await Nd(g,(pt,_t)=>c1(.15+.7*pt,_t),M),P=await I;P&&((m0=G.group.getObjectByName("W1"))==null||m0.add(P)),h.setAirBoxes(G.airs),u.shadowMap.needsUpdate=!0;const _=new $d({walkable:G.walkable,groundY:G.groundY});function E(pt=!1){var Z0;const _t=!e&&!n&&!o&&(b>0?_.x>-103||_.z<-15:_.x>-95||_.z<-25),Gt=_t?b===2?_.z>22&&_.x>-48?2:1:_.z>28&&_.x>-42?2:1:0,Vt=w?3:0,f0=!e&&!n&&!o&&!_t&&_.x>-195-Vt&&_.x<-143+Vt&&_.z>1-Vt&&_.z<37+Vt;if(Gt!==b||f0!==w){w=f0;const be=b>0;b=Gt,be!==Gt>0&&Ae.uSkyWarm.value!==y()?S():(Ni(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(Z0=G.sections)!=null&&Z0.update(_.x,_.z,pt)&&(u.shadowMap.needsUpdate=!0)}const L=new Ud(G.emitters);L.setEnabled(a.value.sound);const R=e??n??o??X3(t.cam)??t4(t.cam),D=(pt,_t=!0)=>{_.teleport(pt.x,pt.z,pt.yaw,pt.pitch,pt.y),E(!0);const Gt=pt.time??"golden";_t&&(h.viewEV=pt.ev??0);const Vt=pt.sunEl??NaN,f0=pt.sunAz??NaN;_t&&(r=pt.warm??0);const Z0=_t?y():Ae.uSkyWarm.value,be=!(Object.is(Gn.el,Vt)&&Object.is(Gn.az,f0))||Z0!==Ae.uSkyWarm.value;if(Ae.uSkyWarm.value=Z0,_t&&(f=pt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*f,Gn.el=Vt,Gn.az=f0),_t&&(!t.time&&a.value.time!==Gt||be)){t.time||(a.value.time=Gt),S();const e0=document.getElementById("s-time");e0&&(e0.value=Gt)}if(h.glareWorld=null,h.glareAmt=0,_t&&pt.glare){_.apply(m,0,0),m.updateMatrixWorld();const s0=new lt(pt.glare[0]*2-1,pt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();h.glareWorld=m.position.clone().addScaledVector(s0,11),h.glareAmt=pt.glare[2]}const Wt=Qe("compare");Wt.src="photos-ref/"+pt.photo+".jpg"};D(R??s,!!R),_.apply(m,0,0),c1(.92,"Compiling shaders"),await u.compileAsync(g,m),c1(1,"Ready"),Qe("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",C=!!R&&(!t.hud||t.autostart)&&!t.hud;const K=new Set,nt={move:new ro,run:!1,crouch:!1,lookDX:0,lookDY:0};let X=!1,it=!1;const rt={id:-1,x:0,y:0,cx:0,cy:0},gt={id:-1,x:0,y:0};let Lt=!1,Yt=0,Nt=0;const Jt=.0022,a0=Qe("hud"),r0=Qe("panel"),V0=Qe("title"),w0=pt=>{const _t=Qe("toast");_t.textContent=pt,_t.classList.add("show"),clearTimeout(w0.h),w0.h=window.setTimeout(()=>_t.classList.remove("show"),1800)},K0=pt=>{j=pt,V0.hidden=pt!=="title",a0.hidden=pt==="title"||!t.hud,r0.hidden=pt!=="pause",pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};K0(j);const oe=()=>{j==="play"&&a.value.sound&&L.start()};window.addEventListener("click",oe),window.addEventListener("pointerdown",oe),window.addEventListener("touchend",oe,{passive:!0});const qt=()=>{if(!(s1||!t.hud))try{const pt=c.requestPointerLock();pt&&typeof pt.catch=="function"&&pt.catch(()=>{})}catch{}};Qe("explore").addEventListener("click",()=>{C=!1,K0("play"),qt()});const $t=()=>K0("pause");Qe("title-gear").addEventListener("click",$t),Qe("btn-pause").addEventListener("click",$t),Qe("panel-close").addEventListener("click",()=>K0(V0.hidden||j!=="title"?"play":"title")),Qe("btn-resume").addEventListener("click",()=>{K0("play"),qt()}),Qe("btn-restart").addEventListener("click",()=>{D(s),K0("play"),qt(),w0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!s1&&K0("pause")}),c.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&qt()}),window.addEventListener("keydown",pt=>{var _t,Gt;pt.repeat||oe(),K.add(pt.code),pt.code==="Escape"&&(j==="pause"?(K0("play"),qt()):j==="play"&&K0("pause")),j==="play"&&(pt.code==="KeyF"&&!pt.shiftKey&&(a.set("flashlight",!a.value.flashlight),w0(a.value.flashlight?"Torch on":"Torch off")),pt.code==="KeyF"&&pt.shiftKey&&((Gt=(_t=document.documentElement).requestFullscreen)==null||Gt.call(_t)),pt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),w0(a.value.bounce?"Bounced light on":"Bounced light off")),pt.code==="KeyC"&&(X=!X),pt.code==="KeyP"&&Mt())}),window.addEventListener("keyup",pt=>K.delete(pt.code)),window.addEventListener("blur",()=>K.clear()),document.addEventListener("mousemove",pt=>{j==="play"&&(document.pointerLockElement===c?(nt.lookDX+=pt.movementX*Jt,nt.lookDY+=pt.movementY*Jt):Lt&&(nt.lookDX+=(pt.clientX-Yt)*Jt*1.4,nt.lookDY+=(pt.clientY-Nt)*Jt*1.4,Yt=pt.clientX,Nt=pt.clientY))}),c.addEventListener("mousedown",pt=>{Lt=!0,Yt=pt.clientX,Nt=pt.clientY}),window.addEventListener("mouseup",()=>Lt=!1);const I0=Qe("stick"),T0=I0.querySelector("i");I0.addEventListener("touchstart",pt=>{const _t=pt.changedTouches[0],Gt=I0.getBoundingClientRect();rt.id=_t.identifier,rt.cx=Gt.left+Gt.width/2,rt.cy=Gt.top+Gt.height/2,rt.x=(_t.clientX-rt.cx)/(Gt.width/2),rt.y=(_t.clientY-rt.cy)/(Gt.height/2),pt.preventDefault()},{passive:!1});const Bt=pt=>{for(const _t of Array.from(pt.changedTouches))if(_t.identifier===rt.id){const Gt=I0.getBoundingClientRect();let Vt=(_t.clientX-rt.cx)/(Gt.width/2),f0=(_t.clientY-rt.cy)/(Gt.height/2);const Z0=Math.hypot(Vt,f0);Z0>1&&(Vt/=Z0,f0/=Z0),rt.x=Vt,rt.y=f0,T0.style.transform="translate("+Vt*34+"px,"+f0*34+"px)"}else _t.identifier===gt.id&&(nt.lookDX+=(_t.clientX-gt.x)*.0048,nt.lookDY+=(_t.clientY-gt.y)*.0048,gt.x=_t.clientX,gt.y=_t.clientY);pt.preventDefault()},_0=pt=>{for(const _t of Array.from(pt.changedTouches))_t.identifier===rt.id&&(rt.id=-1,rt.x=rt.y=0,T0.style.transform=""),_t.identifier===gt.id&&(gt.id=-1)};c.addEventListener("touchstart",pt=>{if(j!=="play")return;const _t=pt.changedTouches[0];gt.id<0&&(gt.id=_t.identifier,gt.x=_t.clientX,gt.y=_t.clientY),pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Bt,{passive:!1}),window.addEventListener("touchend",_0),window.addEventListener("touchcancel",_0),Qe("btn-crouch").addEventListener("click",()=>X=!X),Qe("btn-run").addEventListener("click",()=>{it=!it,Qe("btn-run").classList.toggle("on",it)}),Qe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Q0=[["exposure",pt=>(pt>=0?"+":"")+pt.toFixed(1)+" EV"],["bodycam",pt=>Math.round(pt*100)+"%"],["motion",pt=>Math.round(pt*100)+"%"],["sharpness",pt=>Math.round(pt*100)+"%"]];for(const[pt,_t]of Q0){const Gt=Qe("s-"+pt),Vt=Qe("o-"+pt);Gt.value=String(a.value[pt]),Vt.textContent=_t(Number(Gt.value)),Gt.addEventListener("input",()=>{a.set(pt,Number(Gt.value)),Vt.textContent=_t(Number(Gt.value))})}const u0=Qe("s-quality"),A0=()=>u0.querySelectorAll("button").forEach(pt=>pt.classList.toggle("on",pt.dataset.q===a.value.quality));A0(),u0.querySelectorAll("button").forEach(pt=>pt.addEventListener("click",()=>{const _t=pt.dataset.q;a.set("quality",_t),h.setQuality(qn[_t]),T(),S(),A0(),w0(qn[_t].label)}));const l0=Qe("s-time");l0.value=a.value.time,l0.addEventListener("change",()=>{a.set("time",l0.value),S()});const Ht=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[pt,_t]of Ht){const Gt=Qe(pt);Gt.checked=!!a.value[_t],Gt.addEventListener("change",()=>a.set(_t,Gt.checked))}a.on((pt,_t)=>{for(const[Gt,Vt]of Ht)Vt===_t&&(Qe(Gt).checked=!!pt[Vt]);_t==="sound"&&(L.setEnabled(pt.sound),pt.sound&&L.start())});const Z=Qe("photo-views");for(const pt of[..._r,...Ur,...hc,...lc,...rc]){const _t=document.createElement("button");_t.innerHTML="<b>"+pt.id+"</b>"+pt.label,_t.title=pt.note+" ("+pt.photo+")",_t.addEventListener("click",()=>{if(rc.includes(pt)!==!!e||hc.includes(pt)!==!!o||lc.includes(pt)!==!!n){const Gt=new URL(location.href);Gt.searchParams.set("cam",pt.id),location.assign(Gt);return}D(pt),K0("play"),qt()}),Z.appendChild(_t)}const ht=Qe("t-compare");ht.addEventListener("change",()=>Qe("compare").hidden=!ht.checked);const Mt=()=>{h.render(g,m,{time:performance.now()/1e3,dt:1/60});const pt=c.toDataURL("image/jpeg",.92),_t=document.createElement("a"),Gt=new Date,Vt=f0=>String(f0).padStart(2,"0");_t.download="villacana-"+Gt.getFullYear()+"-"+Vt(Gt.getMonth()+1)+"-"+Vt(Gt.getDate())+"T"+Vt(Gt.getHours())+"-"+Vt(Gt.getMinutes())+"-"+Vt(Gt.getSeconds())+".jpg",_t.href=pt,_t.click(),w0("Still saved")};Qe("btn-save").addEventListener("click",Mt),window.addEventListener("resize",T);let kt=performance.now(),jt=0,Et=0,It=0,Ut=0,Qt="",k0=0;const y0={camera:m,pipeline:h,scene:g,store:a,world:G,player:_,frames:0,fps:0,openPanel:$t,goHero:D,updateSections:E};window.__pilot=y0;const R0=pt=>{const _t=Math.min(.1,(pt-kt)/1e3);kt=pt;const Gt=pt/1e3;Ae.uTime.value=Gt;const Vt=a.value;if(Ae.uBounce.value+=((Vt.bounce?1:0)-Ae.uBounce.value)*Math.min(1,_t*6),i.intensity=Vt.flashlight?14:0,j==="play"&&!C){const f0=Z0=>K.has(Z0)?1:0;nt.move.set(f0("KeyD")-f0("KeyA")+rt.x,f0("KeyW")+f0("ArrowUp")-f0("KeyS")-f0("ArrowDown")-rt.y),nt.lookDX+=(f0("ArrowRight")-f0("ArrowLeft"))*_t*1.8,nt.run=K.has("ShiftLeft")||K.has("ShiftRight")||it||Math.hypot(rt.x,rt.y)>.95,nt.crouch=X,_.update(_t,nt,Vt.motion)}else j==="title"&&(nt.lookDX=Math.sin(Gt*.15)*6e-4,nt.lookDY=0,nt.move.set(0,0),_.update(_t,nt,Vt.motion));if(nt.lookDX=0,nt.lookDY=0,_.apply(m,C?0:Vt.motion,Gt),E(),d.follow(m),L.update(m.position.x,m.position.y,m.position.z,_.yaw,G.coverAt(_.x,_.z),Gt),j==="play"&&t.hud){const f0=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":o4(_.x,_.z);f0!==Qt&&(Qt=f0,k0=Gt,Qe("place").textContent=f0),Qe("place").style.opacity=Gt-k0<3.5?"1":"0"}G.motes.group.visible=Vt.shafts,G.motes.bind(l,h.height/(2*Math.tan(m.fov*Math.PI/360))),h.render(g,m,{time:Gt,dt:_t}),jt++,Ut++,It+=_t,It>1&&(Et=Ut/It,Ut=0,It=0),y0.frames=jt,y0.fps=Math.round(Et),requestAnimationFrame(R0)};_.onStep=pt=>L.step(G.surfaceAt(_.x,_.z),pt,nt.crouch),requestAnimationFrame(R0)}s4().catch(t=>Or(String(t&&t.message?t.message:t)));export{Pe as M,Ml as a,Cd as b,Yd as c,Xd as d,G2 as e,Id as f,Pd as g,lo as h,bs as i,h4 as l,Kt as m,Cc as p,c0 as r,U0 as t,Ke as x};
