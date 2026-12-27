const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-4Cwrq7zX.js","./asset-B0O_qCSk.js","./RoundedBoxGeometry-D8DRuMtk.js","./middle_pool-CNYJlHDj.js","./silvia-paving-CfBNwrLD.js","./materials-CDJX_Bj6.js","./facade-kit-BCiCJ6Go.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-lUVDFSEv.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-C4buWJnV.js","./index-D-CLAVXd.js","./smooth-path-CP9RzwDv.js","./paseo-details-CW11Esuy.js","./catalog-BkQnXhMG.js"])))=>i.map(i=>d[i]);
var xl=Object.defineProperty;var bl=(t,o,e)=>o in t?xl(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var _0=(t,o,e)=>bl(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as o2,a as Ve,c as ss,w as u1,d as s2,s as yl,e as bn,g as Wa,l as Ml,f as Rn,h as Bo,t as Ic,m as Ea,i as Os,j as wr,n as ko,k as uo,o as s1,q as eo,G as zl,r as ys,u as yo,v as Vr,x as Vc,y as m1,z as xr,A as fn,B as n2,C as br,D as M1,E as an,F as li,H as Sl,_ as $c}from"./middle_pool-CNYJlHDj.js";import{V as ts,C as y0,b as ht,D as kl,R as $r,H as Tc,B as Ro,F as Xe,O as Pl,S as Ur,M as Ee,c as Or,W as a2,L as z1,d as co,e as go,U as yr,A as Al,f as El,g as Il,N as Tl,h as ql,P as _l,i as Gl,j as Dl,I as Is,k as Wl,l as Ll,m as jl,n as Rl,o as q1,p as c2,q as r2,r as Cl,s as i2,t as Xo,G as ns,u as _1,v as re,w as hi,a as Fl,x as Mn,y as Hr,Q as en,z as qc,E as $s,J as Nl,K as Bl,T as jo,X as Zs,Y as Yr,Z as Mr,_ as Ia,$ as $o,a0 as ws,a1 as l2,a2 as Vl,a3 as $l,a4 as fi,a5 as Cn,a6 as gn,a7 as Ul,a8 as Xr,a9 as h2,aa as Ol,ab as Hl,ac as Yl,ad as Xl,ae as Kl,af as Zl}from"./asset-B0O_qCSk.js";import{c as Eo,d as dn,a as hs,b as _c,e as aa,p as Jl,f as Uc,g as mn,l as di,h as Ql,i as rc}from"./junction_lawns-BLEYaCGo.js";function es(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function io(t,o,e){let n=!1;for(let s=0,c=e.length-1;s<e.length;c=s++){const a=e[s][0],h=e[s][1],u=e[c][0],v=e[c][1];h>o!=v>o&&t<(u-a)*(o-h)/(v-h)+a&&(n=!n)}return n}function Kr(t,o,e,n,s,c){const a=s-e,h=c-n,u=a*a+h*h;let v=u>0?((t-e)*a+(o-n)*h)/u:0;return v=Math.max(0,Math.min(1,v)),Math.hypot(t-(e+v*a),o-(n+v*h))}function vs(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,Kr(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function Zr(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const c of t)o=Math.min(o,c[0]),e=Math.min(e,c[1]),n=Math.max(n,c[0]),s=Math.max(s,c[1]);return[o,e,n,s]}function la(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function _e(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function U0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function pt(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const So=(t,o,e)=>Math.max(o,Math.min(e,t)),yt=(t,o,e)=>t+(o-t)*e,cn=(t,o,e)=>{const n=So((e-t)/(o-t),0,1);return n*n*(3-2*n)},us={axis:o2.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ye={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ve.end,stoneFrom:Ve.across[0]}},pi={along:8*Ye.ramp.pitch-Ye.gate,across:2*Ye.ramp.pitch-(Ye.ramp.crossPhase+1.5*Ye.ramp.pitch)},r0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:ui,apron:Oc,lane:Hc}=us,f2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${ui.along.map(r0)}));
  vec2 d = p - vec2(${ui.origin.map(r0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${r0(us.crossing)};
  pitch = apron ? ${r0(Oc.pitch)} : ${r0(Hc.pitch)};
  edge = (apron ? ${r0(Oc.edge)} : ${r0(Hc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${r0(us.slot)} : ${r0(us.crossing)}),
              w.y + (apron ? ${r0(Oc.crossPhase)} : ${r0(Hc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${r0(us.slot)}) < ${r0(us.slotHalfBand)}
      || abs(w.x-${r0(us.crossing)}) < ${r0(us.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:mi,ramp:t3,porch:vi}=Ye,e3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${r0(mi.phase)},0.);
  vec2 landing = (p + vec2(${r0(pi.along)},${r0(pi.across)}))
                  * (${r0(mi.pitch)}/${r0(t3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${r0(vi.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${r0(vi.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,d2=`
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
`,Qn=_e(us.axis.origin,us.axis.along),ks=(t,o)=>U0(Qn,t,o),Ue=(t,o)=>pt(Qn,t,o),p2=30,o3=_e(Eo.foot,[Eo.toward[0]-Eo.foot[0],Eo.toward[1]-Eo.foot[1]]),Jr=t=>pt(o3,p2,-t),Gc=ks(...Jr(0))[0],La=[[2,.85],[6.4,.95],[us.slot,.57],[us.crossing,.57],[Gc,.6]];function Ta(t){for(let o=1;o<La.length;o++){const[e,n]=La[o-1],[s,c]=La[o];if(t<=s)return n+(c-n)*Math.max(0,(t-e)/(s-e))}return .6}function s3(t,o){const[e,n]=ks(t,o);return e>=2&&e<Gc&&Math.abs(n)<1.15?Ta(e):void 0}function n3(t,o){const[e,n]=ks(t,o);return e>=2.2&&e<Gc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function zr(t,o){const[e,n]=ks(t,o);return e<25.6&&Math.abs(n)<2.3}function a3(t,o){const[e,n]=ks(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function c3(t,o){const[e,n]=ks(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Lo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const _n={x:-170.47,z:63.99,turn:-45,soil:.6},u2=-.54,Ms=t=>t+u2,Uo={x0:-125,x1:36,z0:-86,z1:103},r3={x0:-124,x1:-14,z0:-84,z1:52},i3={x0:-56,x1:36,z0:4,z1:104},[hc,v1]=ss.wall.points,m2=Math.hypot(v1[0]-hc[0],v1[1]-hc[1]),gs=_e(v1,[v1[0]-hc[0],v1[1]-hc[1]]);function vo(t,o){return pt(gs,t,-o)}function S1(t,o){const[e,n]=U0(gs,t,o);return[e,-n]}const Yc=u1.frame.origin,gi=u1.frame.toward,Fn=_e(Yc,[gi[0]-Yc[0],gi[1]-Yc[1]]);function wn(t,o){return pt(Fn,t,o)}function l3(t,o){return U0(Fn,t,o)}const Dc=t=>{const o=s2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},ja=s2.mainParkingRing,fc=Dc("picasso"),k1=Dc("picasso-beach-lane"),Wn=Dc("picasso-access"),dc=Dc("bolivia"),g1=k1[0],pc=k1[k1.length-1],qa=Math.hypot(pc[0]-g1[0],pc[1]-g1[1]),_a=_e(g1,[pc[0]-g1[0],pc[1]-g1[1]]);function Js(t,o){return pt(_a,t,-o)}function v2(t,o){const[e,n]=U0(_a,t,o);return[e,-n]}const Ra=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Qs=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],uc=ss.island.centre,g2=ss.island.radius,wi=Math.atan2(-Fn.cz,-Fn.cx),xi=Math.atan2(-gs.az,-gs.ax),[Xc,bi]=ss.centreRow.points,Sr=_e(Xc,[bi[0]-Xc[0],bi[1]-Xc[1]]),h3=Math.atan2(Sr.az,Sr.ax),[Kc,yi]=ss.southRow.points,f3=_e(Kc,[yi[0]-Kc[0],yi[1]-Kc[1]]),w2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:wi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:wi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=pt(Sr,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:h3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:xi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:xi,length:3.9,width:1.72,height:1.46,seed:.78}],P1=dn.centreRowPalms.items.map(t=>t.at),d3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],p3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],u3=hs.parterre.corners,kr=bn.mouth.bollard;function kt(t,o){let e=yl(t,o)+u2;const[n,s]=ks(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const c=So((128-n)/5,0,1);e=e+(-.27-e)*c*So((4-Math.abs(s))/1.5,0,1)}return e}function m3(t,o){const[e,n]=ks(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Uo.x0&&t<=Uo.x1&&o>=Uo.z0&&o<=Uo.z1&&(io(t,o,ja)||io(t,o,Ra)||io(t,o,Qs)||vs(t,o,Wn)<=5.5||vs(t,o,fc)<=7.5||vs(t,o,k1)<=6.5||vs(t,o,dc)<=6))}function v3(t,o){if(!m3(t,o))return;let e=kt(t,o);const[n,s]=S1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(e+=.12*So((27-n)/2.2,0,1))}const[c,a]=v2(t,o);if(c>=0&&c<=qa&&a>=-2.95&&a<=-1.65&&(e+=.12),io(t,o,Qs)){const[,h]=U0(f3,t,o);if(h>=1.95&&h<=3.25)e+=.28*So((h-1.95)/1.3,0,1);else if(h>3.25){const u=So((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function g3(t,o,e=.28){for(const n of w2){const s=t-n.x,c=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=s*a+c*h,v=-s*h+c*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(v)<n.width*.5+e)return!0}return!1}function w3(t,o){if(t<Uo.x0||t>Uo.x1||o<Uo.z0||o>Uo.z1)return!1;let e=!1;const[n,s]=ks(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&vs(t,o,Wn)<=.85&&(e=!0),!e&&(io(t,o,ja)||io(t,o,Ra))&&(e=!0),!e&&io(t,o,Qs)&&(e=!0),!e&&(vs(t,o,dc)<=2.3||vs(t,o,fc)<=2.75)&&(e=!0);const[c,a]=v2(t,o);if(!e&&c>=-1.5&&c<=qa+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=S1(t,o);if(h>=-m2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[v,m]=l3(t,o);if(!(v>=74.7&&v<=78.3)&&v>=.5&&v<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-uc[0],o-uc[1])<g2+.35)return!1;for(const[l,i]of P1)if(Math.hypot(t-l,o-i)<.85)return!1;if(io(t,o,d3)||io(t,o,p3)||io(t,o,u3)||g3(t,o))return!1;for(const[l,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,r=o-i,p=f*gs.ax+r*gs.az,w=-f*gs.az+r*gs.ax;if(Math.abs(p)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-kr[0],o-kr[1])<.48)}const w1=93.6,n1=w1-_c.end,Ce=-.27,a1=-_c.across[0],Zn=_c.risers.map(t=>w1-t),Ga=71.7,Ca=123;function ka(t,o){return o<a1?Ce*Zn.filter(e=>t>e).length/Zn.length:Ce*So((t-n1)/_c.end,0,1)}function x3(t,o){const[e,n]=ks(t,o);return e>=Ga&&e<=Ca&&Math.abs(n)<=.95?ka(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Ce:v3(t,o)}function b3(t,o){const[e,n]=ks(t,o);return e>=64&&e<=Ca+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||w3(t,o)}function Zc(t,o){const[e,n]=Ue(t,o);return{x:e,z:n}}const y3=[[26,-.45,1.5],[29.7,-.45,1.5]],En=_e(Wa.center,Wa.forward),xn=(t,o)=>pt(En,t,o),x2=(t,o)=>U0(En,t,o),{beds:M3,openings:z3,doorway:Jc,paving:Pr}=Ml,Ar=[...Pr.sections,...y3],Fa=Ar.slice(1).flatMap(([t,o,e],n)=>{const[s,c,a]=Ar[n];return s<t?[{a:s,b:t,l:c,r:o,t:a,s:e}]:[]});function Mi(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=x2(t,o),s=.23;if(e<-7.6||e>Ar.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Wa.opening/2-s;const c=Fa.find(h=>e<=h.b),a=(e-c.a)/(c.b-c.a);return n>c.l+(c.r-c.l)*a+s&&n<c.t+(c.s-c.t)*a-s}const b2=z3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],c=_e(o,[n,s]);return{...t,frame:c,mid:Math.hypot(n,s)*t.at}}),Po=_e([...Ye.origin],[...Ye.along]),bo=Ye.end,c1=[0,10,18,20.78,22.212226,23.61,29.5,bo],xs=t=>-.88552083*Math.max(0,(t-29.5)/(bo-29.5)),on=(t,o=0)=>pt(Po,t,o+xs(t)),Qc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ye.gate-Ye.ramp.end)/13.2];function to(t){const o=Math.max(1,c1.findIndex(e=>e>=t));return Qc[o-1]+(Qc[o]-Qc[o-1])*(t-c1[o-1])/(c1[o]-c1[o-1])}function Wc(t,o){const[e,n]=U0(Po,t,o);return[e,n-xs(e)]}function S3(t,o){const[e,n]=Wc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=bo&&Math.abs(n)<=1)return to(e)}function k3(t,o){const[e,n]=Wc(t,o);if(!(e<-.5||e>bo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>bo-.45?.61:.77)}const P3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,c])=>pt(Po,s,c)));function A3(t,o){const[e,n]=U0(Po,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const E3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[c,a]=on(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:c,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),I3=[{s:11.45,c:-2.34,y:2.29,nx:-Po.ax,nz:-Po.az},{s:26.68,c:1.04,y:2.03,nx:-Po.cx,nz:-Po.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[c,a]=pt(Po,t,o);return{x:c,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),r1={x0:-186,x1:-117,z0:10,z1:126},T3={x0:-250,x1:-100,z0:-20,z1:140},q3=36.4552,_3=-5.05,[G3,D3]=xn(-1.45,0),[W3,L3]=xn(12,.14),Er=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...E3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Zc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Zc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Zc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:G3,z:D3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:W3,z:L3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function j3(t){if(!t)return null;const o=t.toUpperCase();return Er.find(e=>e.id===o)??null}const qn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},V1={grain:.019,halo:.032,fringe:0,distort:.103},zi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function R3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const c=t.get(s);return c?Number(c):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in qn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Qa=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function $1(){const t=new kl(new Uint16Array(4),1,1,1);return t.format=$r,t.type=Tc,t.needsUpdate=!0,t}const Me={uTime:{value:0},uSunDir:{value:new ht(0,1,0)},uSunColor:{value:new y0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new y0(.8,.6,.4)},uSkyZenith:{value:new y0(.1,.2,.4)},uSkyMid:{value:new y0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new y0(1,.5,.2)},uSkyGround:{value:new y0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:$1()},uProbeB:{value:$1()},uProbeC:{value:$1()},uProbeD:{value:$1()},uProbeOrigin:{value:new ht(0,0,0)},uProbeSize:{value:new ht(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ts(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ts(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ts(0,0,-100,1))},uGroundBounce:{value:new y0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ts(0,0,0,0))},uSkyWarm:{value:0}},Qr=new Ro;Qr.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3));Qr.setAttribute("uv",new Xe([0,0,2,0,0,2],2));const C3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",G1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,F3=new Pl(-1,1,1,-1,0,1),y2=new Ur,ti=new Ee(Qr,void 0);ti.frustumCulled=!1;y2.add(ti);function Ys(t,o,e={}){return new Or({vertexShader:C3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Xs(t,o,e){ti.material=o,t.setRenderTarget(e),t.render(y2,F3)}function nn(t,o,e={}){return new a2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Tc,format:$r,minFilter:z1,magFilter:z1,depthBuffer:!1,generateMipmaps:!1,...e})}const N3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${G1}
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
}`,B3=`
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
}`;class V3{constructor(o,e){_0(this,"rt");_0(this,"tmp");_0(this,"gtao");_0(this,"blur");_0(this,"frame",0);this.rt=nn(o,e,{type:yr}),this.tmp=nn(o,e,{type:yr}),this.gtao=Ys(N3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new go},uProj:{value:new go},uRes:{value:new co(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ys(B3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new co(1/o,1/e)},uProjInv:{value:new go}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const c=this.gtao.uniforms;c.tDepth.value=n,c.tG.value=s,c.uProjInv.value.copy(e.projectionMatrixInverse),c.uProj.value.copy(e.projectionMatrix),c.uFrame.value=this.frame++%16,Xs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Xs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const $3=`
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
}`,U3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class O3{constructor(o,e){_0(this,"down",[]);_0(this,"up",[]);_0(this,"downMat");_0(this,"upMat");_0(this,"levels",5);this.downMat=Ys($3,{tSrc:{value:null},uTexel:{value:new co},uClamp:{value:40}}),this.upMat=Ys(U3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new co},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(nn(o/s,e/s)),this.up.push(nn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let c=e,a=n,h=s;for(let d=0;d<this.levels;d++)this.downMat.uniforms.tSrc.value=c,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Xs(o,this.downMat,this.down[d]),c=this.down[d].texture,a=this.down[d].width,h=this.down[d].height;let u=this.down[this.levels-1].texture,v=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let d=this.levels-1;d>=0;d--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[d].texture,this.upMat.uniforms.uTexel.value.set(1/v,1/m),this.upMat.uniforms.uMix.value=d===this.levels-1?0:.85,Xs(o,this.upMat,this.up[d]),u=this.up[d].texture,v=this.up[d].width,m=this.up[d].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const H3=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${G1}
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
}`,Y3=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${G1}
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
}`,X3=`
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
}`;class K3{constructor(o,e){_0(this,"merged");_0(this,"ldr");_0(this,"fxaa");_0(this,"merge");_0(this,"comp");this.merged=nn(o,e,{generateMipmaps:!0,minFilter:El}),this.ldr=nn(o,e,{type:yr}),this.fxaa=Ys(X3,{tSrc:{value:null},uRes:{value:new co(o,e)}}),this.merge=Ys(H3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new go},uShaftRes:{value:new co(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ts(0,0,0,0)},uGRes:{value:new co(o,e)}}),this.comp=Ys(Y3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new co(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:V1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:V1.halo},uFringe:{value:V1.fringe},uDistort:{value:V1.distort},uAutoExp:{value:1},uSunUV:{value:new ht},uSunCol:{value:new y0},uFlare:{value:1},uGlare:{value:new ht},uWarm:Me.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,c,a,h,u,v,m=!1){const d=this.merge.uniforms;d.tDepth.value=h??null,d.uLocalDaylight.value=!!(m&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof Al)&&!o.xr.isPresenting),u&&d.uLocalDaylight.value&&d.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(d.uNear.value=u.near,d.uFar.value=u.far),v&&d.uShaftRes.value.copy(v),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=c,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=c?1:0,d.uSSR.value=a?1:0,Xs(o,this.merge,this.merged)}finish(o,e,n,s,c){const a=this.comp.uniforms;a.uSunUV.value.copy(c.sunUV),a.uSunCol.value.copy(c.sunCol),a.uFlare.value=c.flare,c.glare?a.uGlare.value.copy(c.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=c.gbuf,a.uCourt.value=c.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=c.ev,a.uBodycam.value=c.bodycam,a.uSharp.value=c.sharp,a.uGrain.value=c.grain,a.uTime.value=c.time,a.uTone.value=c.tone,a.uAutoExp.value=c.auto?1:0,Xs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Xs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Z3=`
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
}`;class J3{constructor(){_0(this,"a",nn(1,1));_0(this,"b",nn(1,1));_0(this,"mat");_0(this,"first",1);this.mat=Ys(Z3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new co(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,c,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(c,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Xs(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const po={segments:24,rectangles:8,mats:4,air:4};function Na(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ua(t){return{value:Array.from({length:t},()=>new ts(0,0,0,0))}}function U1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function Q3(t){const o=U1(t,"section"),e=new Map;let n=0,s=0,c=0;for(const w of o.values()){e.set(w.id,U1(w.lanes,w.id+" lane")),U1(w.rectangles,w.id+" rectangle"),U1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}s+=w.rectangles.length,c+=w.mats.length}Na("lane segments",n,po.segments),Na("rectangles",s,po.rectangles),Na("mats",c,po.mats);const a=ua(po.segments),h=ua(po.segments),u=ua(po.rectangles),v=ua(po.rectangles),m=ua(po.rectangles),d=ua(po.mats),l={value:new ts(0,0,0,0)};let i=0,f=0,r=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,T]=z.pts[S],E=Math.hypot(A-M,T-k);if(!(E>0&&Number.isFinite(E)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[i].set(M,k,A,T),h.value[i++].set(z.hw,z.front,y,z.kind),y+=E}}for(const x of w.rectangles)u.value[f].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),v.value[f].set(x.a0,x.a1,x.c0,x.c1),m.value[f++].set(x.kind,x.y,0,0);for(const x of w.mats)d.value[r].set(x.x,x.z,x.along,x.angle),l.value.setComponent(r++,x.across)}function p(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new ts(...z[x],...z[x+1])}}return{segment:p,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:v,uRectC:m,uMatA:d,uMatAcross:l}}}const t5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${po.air}]; uniform vec4 uAirB[${po.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${G1}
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
}`;class e5{constructor(o,e,n,s){_0(this,"rt");_0(this,"mat");_0(this,"frame",0);_0(this,"invVP",new go);Na("shaft air boxes",s.length,po.air),this.rt=nn(o,e);const c=Array.from({length:po.air},()=>new ts),a=Array.from({length:po.air},()=>new ts);s.forEach((h,u)=>{c[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Ys(t5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new go},uCam:{value:new ht},uSunDir:{value:new ht},uSunColor:{value:new y0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:c},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c,a){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(c),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Xs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const o5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${G1}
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
}`;class s5{constructor(o,e,n){_0(this,"rt");_0(this,"mat");_0(this,"frame",0);this.rt=nn(o,e),this.mat=Ys(o5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new go},uProjInv:{value:new go},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=c,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Xs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const n5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class a5{constructor(o,e){_0(this,"renderer");_0(this,"sceneRT");_0(this,"width",2);_0(this,"height",2);_0(this,"preset",qn.balanced);_0(this,"caps");_0(this,"ao",null);_0(this,"shafts",null);_0(this,"ssr",null);_0(this,"bloom");_0(this,"exposure",new J3);_0(this,"comp");_0(this,"debugMat",Ys(n5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));_0(this,"airs",[]);_0(this,"sun",null);_0(this,"sunColor",new y0(1,1,1));_0(this,"shaftGain",1);_0(this,"flare",1);_0(this,"glareWorld",null);_0(this,"glareAmt",0);_0(this,"glareV",new ht);_0(this,"hazeDensity",.03);_0(this,"hazeScale",1.1);_0(this,"preRender",[]);_0(this,"debug",null);_0(this,"fixedExposure",null);_0(this,"viewEV",0);_0(this,"sunUV",new ht);_0(this,"sunTmp",new ht);_0(this,"camera",null);_0(this,"shaftResV",new co(1,1));this.settings=e;const n=new Il({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Tl,n.outputColorSpace=ql,n.shadowMap.enabled=!0,n.shadowMap.type=_l,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),c=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:c,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:c?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Me.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let c=o*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(c*a)))*s;c=Math.max(2,Math.round(c*u)),a=Math.max(2,Math.round(a*u)),!(c===this.width&&a===this.height&&this.sceneRT)&&(this.width=c,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(c,a,!1),this.build())}build(){var v,m,d,l;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(v=this.sceneRT)==null||v.dispose();const c=new Gl(o,e);c.type=Dl,this.sceneRT=new a2(o,e,{type:Tc,format:$r,count:2,samples:s,minFilter:z1,magFilter:z1,depthBuffer:!0,depthTexture:c,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new V3(i,f)}(d=this.shafts)==null||d.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new e5(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new s5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new O3(o,e),this.comp?this.comp.resize(o,e):this.comp=new K3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,c=this.settings();for(const l of this.preRender)l(s,o,e);this.camera=e,Me.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let v=null;this.ao&&c.ao&&(this.ao.render(s,e,a,u),v=this.ao.rt.texture);let m=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let d=null;this.ssr&&c.reflections&&(this.ssr.render(s,e,h,a,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,v,m,d,a,e,this.shaftRes(),this.courtEnabled(c)),this.finishFrom(this.comp.merged.texture,n,c),s.setRenderTarget(null)}finishFrom(o,e,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const c=this.debugMat.uniforms;let a=o;c.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,c.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,c.uMode.value=2,c.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],c.uMode.value=2,c.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,c.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,c.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,c.uMode.value=2,c.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],c.uMode.value=2,c.uScale.value=.3),c.tSrc.value=a,Xs(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const c=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=c.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ht(0,0,-1).applyQuaternion(this.camera.quaternion).dot(c)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const c=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new ht(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(c.x)<.95&&Math.abs(c.y)<.95&&this.glareV.set(c.x*.5+.5,c.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const d of this.preRender)d(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const c=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,e,c,h),u=this.ao.rt.texture);let v=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,c,this.sun,this.sunColor,this.shaftGain)&&(v=this.shafts.rt.texture);let m=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,c,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,v,m,c,e,this.shaftRes(),this.courtEnabled(s)),this.comp.merged.texture}}const tn=Math.PI/180;function c5(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,c=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*tn,h=(c+1.915*Math.sin(a)+.02*Math.sin(2*a))*tn,u=(23.439-4e-7*s)*tn,v=Math.asin(Math.sin(u)*Math.sin(h)),m=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+e)*tn-m,i=o*tn,f=Math.sin(i)*Math.sin(v)+Math.cos(i)*Math.cos(v)*Math.cos(l),r=Math.asin(f),p=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(i)-Math.tan(v)*Math.cos(i))+Math.PI;return{elevation:r/tn,azimuth:(p/tn%360+360)%360}}function r5(t){const o=t.elevation*tn,e=t.azimuth*tn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function i5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*tn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),c=Math.max(...s);return[s[0]/c,s[1]/c,s[2]/c]}const l5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Da={el:NaN,az:NaN},Gn={el:NaN,az:NaN};function Si(t){const o=l5[t],e=c5(new Date(o.when),q3,_3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Gn.el)&&Number.isFinite(Gn.az)&&(e.elevation=Gn.el,e.azimuth=Gn.az),Number.isFinite(Da.el)&&(e.elevation=Da.el),Number.isFinite(Da.az)&&(e.azimuth=Da.az);const n=r5(e),s=new ht(n[0],n[1],n[2]).normalize(),c=i5(t==="golden"?Math.min(e.elevation,Me.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new y0(c[0],c[1],c[2]);return Me.uSunDir.value.copy(s),Me.uSunColor.value.copy(a),Me.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Me.uSkyHorizon.value.setRGB(...o.horizon),Me.uSkyMid.value.setRGB(...o.mid),Me.uSkyZenith.value.setRGB(...o.zenith),Me.uSkyGlow.value.setRGB(...o.glow),Me.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const h5=`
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
}`,f5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,ki=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${h5}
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
}`;function Pi(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?ki:ki.replace("layout(location = 1) out highp vec4 gNormal;","");return new Or({vertexShader:f5,fragmentShader:n,defines:e,uniforms:{uSunDir:Me.uSunDir,uSunColor:Me.uSunColor,uSkyHorizon:Me.uSkyHorizon,uSkyMid:Me.uSkyMid,uSkyGain:t?Me.uSkyGain:{value:1},uExpTex:Me.uExpTex,uSkyZenith:Me.uSkyZenith,uSkyGlow:Me.uSkyGlow,uSkyGround:Me.uSkyGround,uSkyWarm:Me.uSkyWarm,uDisc:{value:60}},side:Rl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class d5{constructor(o){_0(this,"dome");_0(this,"cubeRT");_0(this,"cubeCam");_0(this,"capScene",new Ur);_0(this,"pmrem");_0(this,"envRT",null);this.renderer=o;const e=new Is(1,3);this.dome=new Ee(e,Pi(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Ee(e,Pi(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Wl(128,{type:Tc,generateMipmaps:!1}),this.cubeCam=new Ll(.1,10,this.cubeRT),this.pmrem=new jl(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class ye{constructor(){_0(this,"pos",[]);_0(this,"nor",[]);_0(this,"uv",[]);_0(this,"idx",[]);_0(this,"seeds",[]);_0(this,"seed",0);_0(this,"extra",{});_0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,c){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],v=c&&c[h]?c[h]:new Array(u).fill(0);for(let m=0;m<u;m++)this.extra[h].push(v[m])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,c=0,a=0,h){const u=ha(o,e,s),v=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=this.vertex(o,u,c,a,h),l=this.vertex(e,u,c+v,a,h),i=this.vertex(n,u,c+v,a+m,h),f=this.vertex(s,u,c,a+m,h);this.tri(d,l,i),this.tri(d,i,f)}quadUV(o,e,n,s,c,a,h,u){const v=ha(o,e,s),m=this.vertex(o,v,c[0],c[1]),d=this.vertex(e,v,a[0],a[1]),l=this.vertex(n,v,h[0],h[1]),i=this.vertex(s,v,u[0],u[1]);this.tri(m,d,l),this.tri(m,l,i)}box(o,e,n,s,c,a){this.quad([o,e,a],[s,e,a],[s,c,a],[o,c,a],o,e),this.quad([s,e,n],[o,e,n],[o,c,n],[s,c,n],-s,e),this.quad([s,e,a],[s,e,n],[s,c,n],[s,c,a],a,e),this.quad([o,e,n],[o,e,a],[o,c,a],[o,c,n],-n,e),this.quad([o,c,a],[s,c,a],[s,c,n],[o,c,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,c,a,h,u){const v=-s,m=n,d=c/2,l=a/2,i=(x,z)=>[o+n*x+v*z,e+s*x+m*z],f=i(-d,-l),r=i(d,-l),p=i(d,l),w=i(-d,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(r,f),b(p,r),b(w,p),b(f,w),this.quad([f[0],u,f[1]],[w[0],u,w[1]],[p[0],u,p[1]],[r[0],u,r[1]],0,0)}horizontal(o,e,n=!0,s,c=[]){const a=[...o];for(const l of c)a.push(...l);const h=o.map(l=>new co(l[0],l[1])),u=c.map(l=>l.map(i=>new co(i[0],i[1]))),v=q1.triangulateShape(h,u),m=n?[0,1,0]:[0,-1,0],d=this.vertexCount;for(const l of a){const i=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,i[0],i[1])}for(const l of v){const i=a[l[0]],f=a[l[1]],r=a[l[2]];(f[0]-i[0])*(r[1]-i[1])-(f[1]-i[1])*(r[0]-i[0])<0===n?this.tri(d+l[0],d+l[1],d+l[2]):this.tri(d+l[0],d+l[2],d+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Ro;o.setAttribute("position",new Xe(this.pos,3)),o.setAttribute("normal",new Xe(this.nor,3)),o.setAttribute("uv",new Xe(this.uv,2)),o.setAttribute("aSeed",new Xe(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Xe(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new c2(this.idx,1):new r2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function ha(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],c=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let v=s*u-c*h,m=c*a-n*u,d=n*h-s*a;const l=Math.hypot(v,m,d)||1;return v/=l,m/=l,d/=l,[v,m,d]}const p5=`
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
`,u5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function M2(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=Bo.awnings.find(l=>l.id===o),n=Ic.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,c]=t?[...e.wall].reverse():e.wall,a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),v=n+e.height+e.drop,m=t?e.depth:Math.min(1.85,e.depth),d=v-e.drop*m/e.depth;return{start:`vec2(${s.map(r0).join(",")})`,along:`vec2(${r0(a/u)},${r0(h/u)})`,width:r0(u),top:r0(v),reach:r0(m),lip:r0(d)}}const ma=M2(!0),va=M2(!1),m5=`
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
  vec2 start = west ? ${ma.start} : ${va.start};
  vec2 along = west ? ${ma.along} : ${va.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ma.width} : ${va.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ma.top} : ${va.top};
  float lip = west ? ${ma.lip} : ${va.lip};
  float reach = west ? ${ma.reach} : ${va.reach};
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
`,v5=`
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
    vec2 footPos = vec2(${Eo.foot.join(",")});
    vec2 climb = normalize(vec2(${Eo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Eo.foot.join(",")});
      vec2 up = normalize(vec2(${Eo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Eo.foot.join(",")});
      vec2 up = normalize(vec2(${Eo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Eo.foot.join(",")});
      vec2 up = normalize(vec2(${Eo.toward.join(",")}) - foot);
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
`;function le(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Cl({...o,clearcoat:1}):new i2(o);return e.shadowSide=Xo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Me.uTime,n.uniforms.uWind=Me.uWind,n.uniforms.uSunDir=Me.uSunDir,n.uniforms.uSunColor=Me.uSunColor,n.uniforms.uBounce=Me.uBounce,n.uniforms.uProbeOn=Me.uProbeOn,n.uniforms.uProbeA=Me.uProbeA,n.uniforms.uProbeB=Me.uProbeB,n.uniforms.uProbeC=Me.uProbeC,n.uniforms.uProbeD=Me.uProbeD,n.uniforms.uProbeOrigin=Me.uProbeOrigin,n.uniforms.uProbeSize=Me.uProbeSize,n.uniforms.uPcss=Me.uPcss,n.uniforms.uFlash=Me.uFlash,n.uniforms.uCoverA=Me.uCoverA,n.uniforms.uCoverB=Me.uCoverB,n.uniforms.uGroundBounce=Me.uGroundBounce,n.uniforms.uSkyWarm=Me.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${u5}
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
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",c=s||t.key==="painted"||t.key==="timberDark"?m5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${p5}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",v=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+v5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+v:v),a=a.replace("#include <opaque_fragment>",`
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
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Zt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function un(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function g(t,o,e){return o+(e-o)*t()}function be(t,o,e){const[n,s]=Ue(t,o);return new ht(n,e,s)}const Ke=t=>[t.x,t.y,t.z];function a0(t,o,e,n,s=n,c=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new ht(1,0,0):new ht(0,1,0)).normalize(),u=a.clone().cross(h),v=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/c)).addScaledVector(u,Math.sin(m*2*Math.PI/c));for(let m=0;m<c;m++){const d=v(m),l=v(m+1);if(c>=6&&n>=.01)for(const[i,f,r]of[[o,n,-1],[e,s,1]]){const p=Ke(a.clone().multiplyScalar(r)),w=t.vertex(Ke(i),p,0,0),b=x=>t.vertex(Ke(i.clone().addScaledVector(x,f)),p,x.dot(h)*f,x.dot(u)*f);t.tri(w,b(r>0?d:l),b(r>0?l:d))}t.quad(Ke(o.clone().addScaledVector(d,n)),Ke(o.clone().addScaledVector(l,n)),Ke(e.clone().addScaledVector(l,s)),Ke(e.clone().addScaledVector(d,s)))}}const Sn=(t,o,e)=>new ht(o*Math.cos(t),e,o*Math.sin(t));function Lc(t,o,e,n){function s(u,v,m){e(u,v,.005,.0015,3);const d=t()*.5;for(let l=0;l<11;l++){const i=l*2.4+v.x*.9,f=l%2===0||o>=.75,r=.06+t()*.085,p=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=d+.18*t();f&&n(u.clone().lerp(v,l/10),i,r,p,w,b,x)}if(m&&t()<.34)for(let l=0;l<6;l++)n(v,l*1.047,.044,.03,.055+t()*.029,.025,m)}function c(u,v,m,d,l=0){for(let i=0;i<8;i++){const f=i*2.4+v,r=u.clone().add(Sn(f,d*.58,m*(.34+t()*.31)));e(u,r,.017,.006,5);for(let p=0;p<5;p++){const w=f+p*.91-1.82,b=r.clone().add(Sn(w,d*(.34+t()*.45),m*(.08+t()*.35)));s(r,b,l)}}}function a(u,v,m,d){e(u,v,.026,.017),e(v,m,.018,.009);for(let l=0;l<8;l++){const i=m.clone().lerp(v,t()**2),f=i.clone().add(Sn(2.4*l,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let r=0;r<4;r++)s(f,f.clone().add(Sn(r*1.57,.12+t()*.15,t()*.43-.22)),d)}}function h(u,v,m){e(u,v,.133,.085,9);for(const d of m)e(v,d,.078,.051,9);for(let d=0;d<13;d++){const l=m[d%m.length],i=l.clone().add(Sn(d*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(Sn(d*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,i,.042,.03),e(i,f,.03,.013);for(let r=0;r<12;r++){const p=f.clone().add(Sn(r*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let w=0;w<6;w++)s(p,p.clone().add(Sn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:c,tree:h}}const Ai=new ht(0,1,0),O1=(t,o,e)=>new ht(o*Math.cos(t),e,o*Math.sin(t));function g5(t,o){const e=new ns;e.name="W1-planting";let n=Zt(3090);const s=new ye,c=new ye,a=new ye;function h(p,w,b,x,z,y,S,M=2){const k=O1(w+Math.PI/2,1,0),A=O1(w,b,z);s.seed=S;const T=k.clone().multiplyScalar(8e-4);let E=[p.clone().sub(T),p,p.clone().add(T)];for(let G=1;G<=M;G++){const P=G/M,I=p.clone().addScaledVector(A,P).addScaledVector(Ai,-y*P*P),q=x*(.035+.965*Math.sin(P*Math.PI)**.64),L=I.clone().addScaledVector(Ai,-.24*q),R=[L.clone().addScaledVector(k,-q),I,L.clone().addScaledVector(k,q)];for(let D=0;D<2;D++)s.quadUV(Ke(E[D]),Ke(R[D]),Ke(R[D+1]),Ke(E[D+1]),[D/2,(G-1)/M],[D/2,P],[(D+1)/2,P],[(D+1)/2,(G-1)/M]);E=R}}const{climber:u,shrub:v,tree:m}=Lc(()=>n(),o,(p,w,b,x,z)=>{if(a0(c,p,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&p.y<.69)for(let y=1;y<=6;y++)h(p.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(p,w,b,x,z,y,S)=>{const M=S>.7?.93:p.y>1.55?1.57:1.17;h(p,w,b*M,x*M,z,y*M,S)});for(let p=11.82;p<25.6;p+=.245+n()*.1)v(be(p,-1.31,.678),p,.59+.19*n(),.22);n=Zt(4094428816);for(const[p,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=be(p,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(be(p+z*.38,-1.68,.69+w),.62),S=be(p+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Zt(3092);for(let p=-3;p<=3;p++)u(be(28.25,-1.76,.68),be(28.25+p*.18,-1.8,1.46),be(28.25+p*.41,-1.69,1.87+.17*n()),.91);n=Zt(3685289768);for(const p of[19.13,23.93,24.33]){const w=be(p,-1.4,1.43+n()*.35);a0(c,be(p+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Zt(687629809);const d=be(7.5,-2.03,2.36);a0(a,be(7.26,-1.85,1.37),d,.165,.121,9);for(let p=0;p<17;p++){const w=p*2.4,b=d.clone().add(O1(w,.48,.71-p*.056));a0(c,d,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-p*.044,.25+n()*.31,.33+n()*.29,4)}n=Zt(2770714907);for(let p=6.57;p<8.82;p+=.31)v(be(p,-1.3,1.38),p,.19,.24,.81);n=Zt(724199201);const l=be(11.84,-1.65,1.31);a0(a,be(11.82,-1.54,.684),l,.14,.109,9);for(let p=0;p<19;p++){const w=p*2.4,b=.63+.15*n(),x=.95-.032*p;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(O1(w,b*S,x*S-.38*S*S));if(a0(c,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Zt(1164211280);for(const p of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])v(be(p,-1.53,.68),p,(p<14?1.51:.91)+.39*n(),.35,p<13?.81:.91);n=Zt(3090);for(const p of[12.03,12.57,13.07,13.62,14.07])v(be(p,-1.43,.68),p,1.39+n()*.38,.29);n=Zt(1925033327);const i=be(13.43,2.26,2.57);m(be(13.75,2.33,0),i,[be(13.04,2.37,3.15),be(13.79,2.13,2.96),be(13.39,1.76,3.34)]);const f=le({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=Xo;const r=new Ee(s.build(),f);r.name="W1-garden",r.castShadow=r.receiveShadow=!0,e.add(r);for(const[p,w,b]of[["W1-bark",c,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new Ee(w.build(),b);x.name=p,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof Ee&&p.geometry.dispose();f.dispose()},e}const mc=_e(Ue(0,0),[22.77,45.73]),ta=(t,o=0)=>pt(mc,t,-o);function In(t,o){const[e,n]=U0(mc,t,o);return[e,-n]}const Tn=t=>.85-.04*So((t-2)/42,0,1),zn=[1.35,2.8],Ua=zn[0]-.38,vc=t=>{const o=So((1.56-t)/.56,0,1);return zn[0]-(zn[0]-Ua)*o*o},z2=(t,o)=>to(t)-.39*So((o-1)/4.3,0,1);function w5(t,o){const[e,n]=In(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,c]=Wc(t,o);if(s>=vc(c)&&s<=zn[1]&&c>=1&&c<=5.3)return z2(s,c);if(s<=0&&Math.abs(c)<=1)return Tn(e)}if(n<=1.85||ks(t,o)[0]<=2&&e<2)return Tn(e)}}function x5(t,o){const[e,n]=In(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=ks(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[s,c]=Wc(t,o);return s<=.05&&Math.abs(c)<.76||s>vc(c)+.2&&s<zn[1]-.2&&c>.65&&c<5.05}const pn=.5,On=Os.steps.end+.65;function b5(t,o){const e=[],n=([I,q],L)=>[I,L,q],s=(I,q,L)=>n(pt(t,I,q),L),c=(I,q,L)=>n(pt(o,I,q),L),a=Os.steps.width/2,h=Os.steps.risers[0],u=Os.steps.end,v=Ea.planter.ring,m=n(v[5],0),d=n(v[4],0),l=n(v[3],0),i=s(h,-a,0),f=s(u,-a,pn),r=s(On,-a,pn),p=s(On,a,pn),w=c(Ve.end,Ve.across[1],pn),b=c(Ve.end,1.05,pn),x=[-139.4,pn,99.8],z=[-141.1,0,99.8],y=s(On+1.6,-a,0),S=(I,q,L,R)=>e.push([I,q,L],[I,L,R]);S(i,f,x,m),e.push([m,x,d],[d,x,l]),e.push([l,x,b]),S(f,r,z,x),e.push([r,y,z],[z,b,x]);const M=n(on(bo,-1),to(bo)),k=34.18,A=n(on(k,-1),to(k)),T=n(on(k,-1.45),0);e.push([z,M,b],[z,T,M],[M,T,A]),S(l,b,w,c(.62,Ve.across[1],0));const E=s(u,a,pn),G=s(On,1.6,0);S(f,E,p,r),S(r,p,s(On+1.6,a,0),y),S(E,p,G,s(h,a,0)),e.push([p,G,s(On+1.6,a,0)]);const P=e.map(([I,q,L])=>{const R=q[0]-I[0],D=q[2]-I[2],j=L[0]-I[0],C=L[2]-I[2],F=R*C-D*j,K=q[1]-I[1],ot=L[1]-I[1],X=(D*ot-K*C)/F,it=(K*j-R*ot)/F,at=Math.hypot(X,1,it),gt=[X/at,1/at,it/at];return{a:I,b:q,c:L,dx:R,dz:D,ex:j,ez:C,det:F,normal:gt}});return{height(I,q){if(!(I<-146||I>-135||q<87||q>102))for(const{a:L,b:R,c:D,dx:j,dz:C,ex:F,ez:K,det:ot}of P){const X=((I-L[0])*K-(q-L[2])*F)/ot,it=((q-L[2])*j-(I-L[0])*C)/ot;if(X>=-1e-8&&it>=-1e-8&&X+it<=1+1e-8)return(1-X-it)*L[1]+X*R[1]+it*D[1]}},draw(I){for(const{a:q,b:L,c:R,det:D,normal:j}of P){const C=F=>I.vertex(F,j,F[0],F[2]);I.tri(C(q),C(D<0?L:R),C(D<0?R:L))}}}}const Ln=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],y5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],M5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],z5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],S2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],S5=y5;function Ei(t){const[o,e,n,s]=Zr(t);return(c,a,h=0)=>{if(c<o-h||c>n+h||a<e-h||a>s+h)return!1;if(io(c,a,t))return!0;if(h>0){for(let u=0,v=t.length-1;u<t.length;v=u++)if(Kr(c,a,...t[v],...t[u])<h)return!0}return!1}}function k2(t){const o=t.water,e=q1.area(o.map(([s,c])=>new co(s,c)));if(!Number.isFinite(e)||!e||o.some(([s,c],a)=>{const[h,u]=o[(a+1)%o.length],[v,m]=o[(a+2)%o.length];return h===s&&u===c||v===s&&m===c}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Ei(n),apron:Ei(t.deck)}}const D1=k2({id:"north",centre:[-176.66,20.09],water:S5,deck:M5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),jc=k2({id:"middle",centre:[-128.57,91.95],water:z5,deck:S2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),k5=D1.wet,P5=jc.wet;function gc(t,o){return D1.apron(t,o)||jc.apron(t,o)}function P2(t){function o(n,s){t.beginPath();for(const[c,a]of n)t.lineTo(c,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function A5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=P2(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let c=0;c<8;c++)s(.72+c*.03,"#00000e");t.restore()}let tr;const A2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function E2(){if(tr)return tr;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=P2(o);for(const[a,h,u,v]of[[0,-189,8,D1],[1024,-141,80,jc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-u*e),o.lineJoin="round",!a){const m=wr.surfaces.find(d=>d.id==="north-pool-lawn");n(m.outline,"#004000");for(const d of wr.surfaces)if(d.finish==="crazy-paving"){d.outline&&n(d.outline,"#400000");for(const l of d.lines??[]){o.beginPath();for(const[i,f]of l)o.lineTo(i,f);s(d.width,"#400000")}}}A5(o,v),o.restore()}const c=new _1(t);return c.flipY=!1,c.generateMipmaps=!1,c.minFilter=z1,tr=c,c}const[er,Ii]=ko.gateway.points,i1=_e(ko.lane.from,[ko.lane.to[0]-ko.lane.from[0],ko.lane.to[1]-ko.lane.from[1]]),x1=_e(er,[Ii[0]-er[0],Ii[1]-er[1]]),I2=-U0(x1,i1.ox,i1.oz)[1]/(x1.cx*i1.ax+x1.cz*i1.az),D0=_e(pt(i1,I2,0),[x1.cx,x1.cz]),pe=_e(Eo.foot,[Eo.toward[0]-Eo.foot[0],Eo.toward[1]-Eo.foot[1]]),We=.6,Ho=Eo.end,Qo=Eo.risers,{foot:or,toward:Ti}=Os.steps,W1=_e(or,[Ti[0]-or[0],Ti[1]-or[1]]),Mo=_e(Rn.axis.origin,Rn.axis.along),ei={id:"elena-south",name:"Calle Elena (south)",pts:[Rn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Ss=_e(Ve.foot,[Ve.toward[0]-Ve.foot[0],Ve.toward[1]-Ve.foot[1]]),T2=b5(W1,Ss),oi=15.8,Ba=[-154.45,99.4],wc=pt(Ss,oi,0),ho=_e(Ba,[wc[0]-Ba[0],wc[1]-Ba[1]]),ms=Math.hypot(wc[0]-Ba[0],wc[1]-Ba[1]),q2={id:"eva-west",name:"Calle Eva",pts:[ei.pts[3],Ve.foot,pt(Ss,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},_2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ba],hw:.85,front:2.3,walk:[0,99],kind:2},Gs=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ko.lane.from,ko.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ei,_2,q2],M0=_e(uo.frame.origin,uo.frame.along),ps=uo.frame.length,X0=uo.frame.halfWidth,$0=uo.level.rise,sn=$0+2.65,_s=.087,Va=.94,fa=.94,Oa=uo.doors.map(t=>{const o=Math.max(t.along,uo.level.rampLength+fa+.26+t.width/2),e=t.width/2+.26+fa/2;return{...t,along:o,bays:[o-e,o+e]}});function Ir(t,o,e=0){return Math.abs(o)<=X0+Va-e&&Oa.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<fa/2-e))}const H1=s1.points.map(([t,o])=>U0(M0,t,o)),ro={a0:ps,a1:(H1[0][0]+H1[1][0])/2,hw:Math.abs(H1[0][1]-H1[1][1])/2},E5={a0:-1.6},Io={a0:ro.a1,a1:ro.a1+5,hw:1.7,path:.95},xo=_e([-170.75,68.45],[.3,.954]),qs=1.15,Jo=7.4,Je=1.45,Ls=We+2.85,Tr=[-176.66,20.09],qr=[-128.57,91.95],I5=-.16,De={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Zo=[{id:"walk-apron",f:M0,a0:E5.a0,a1:.02,c0:-X0,c1:X0,kind:1,y:0},{id:"walkway",f:M0,a0:0,a1:ps,c0:-X0,c1:X0,kind:2,y:$0},{id:"walk-court",f:M0,a0:ro.a0,a1:ro.a1,c0:-ro.hw,c1:ro.hw,kind:2,y:$0},{id:"miguel",f:xo,a0:0,a1:Jo,c0:-Je,c1:Je,kind:2,y:We},{id:"junction",f:_e([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:M0,a0:Io.a0,a1:Io.a1-.5,c0:-.95,c1:Io.path,kind:1,y:$0},{id:"miguel-return",f:ho,a0:-.25,a1:ms,c0:-1.27,c1:1.27,kind:2,y:We}];function T5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=uo.level;return o>e[0]?Math.min(1,t/n)*$0:$0*s.filter(c=>t>=c).length/s.length}function q5(t,o){return t<0?0:t>=Ve.end?.5+(We-.5)*Math.min(1,(t-Ve.end)/(oi-Ve.end)):o>=Ve.across[0]&&o<=Ve.across[1]?.5*Ve.risers.filter(e=>t>=e).length/Ve.risers.length:.5*t/Ve.end}function G2(t,o){const e=x3(t,o);if(e!==void 0)return e;const n=s3(t,o);if(n!==void 0)return n;const s=S3(t,o);if(s!==void 0)return s;const c=w5(t,o);if(c!==void 0)return c;const[a,h]=U0(M0,t,o);if(a>=0&&a<=ps&&Math.abs(h)<=X0)return T5(a,h);if(Ir(a,h))return $0+_s;if(a>ps&&a<=ro.a1&&Math.abs(h)<=ro.hw||a>ro.a1&&a<=Io.a1+.3&&Math.abs(h)<=Io.hw+.3)return $0;const[u,v]=U0(W1,t,o);if(u>=0&&u<=Os.steps.end&&Math.abs(v)<=Os.steps.width/2)return pn*Os.steps.risers.filter(x=>u>=x).length/Os.steps.count;const m=T2.height(t,o);if(m!==void 0)return m;const[d,l]=U0(pe,t,o);if(d>0&&Math.abs(l)<2.2)return d>=Ho?We:l>=Eo.across[0]?We*Qo.filter(x=>d>=x).length/Qo.length:We*d/Ho;const[i,f]=U0(Ss,t,o);if(i>=0&&i<oi+1.1&&Math.abs(f)<1.1)return q5(i,f);const[r,p]=U0(ho,t,o);if(r>-.5&&r<=ms&&Math.abs(p)<1.4)return We;const[w,b]=U0(xo,t,o);return w>-1&&w<Jo+1&&Math.abs(b)<2||jn(_2,t,o).d<2?We:0}function jn(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let c=0;c+1<t.pts.length;c++){const a=t.pts[c],h=t.pts[c+1],u=h[0]-a[0],v=h[1]-a[1],m=Math.hypot(u,v);let d=((o-a[0])*u+(e-a[1])*v)/(m*m);d=Math.max(0,Math.min(1,d));const l=a[0]+u*d,i=a[1]+v*d,f=Math.hypot(o-l,e-i);f<n.d&&(n={d:f,s:s+d*m,side:Math.sign(u*(e-a[1])-v*(o-a[0]))}),s+=m}return n}function fs(t,o,e,n=0){const[s,c]=U0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&c>=t.c0-n&&c<=t.c1+n}function Be(t,o,e,n,s){return[pt(t,o,n),pt(t,e,n),pt(t,e,s),pt(t,o,s)]}function _5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],c=t.pts[n+1],a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),v=a/u,m=h/u,d=-m*o,l=v*o,i=.02;if(e.push([[s[0]-v*i+d,s[1]-m*i+l],[c[0]+v*i+d,c[1]+m*i+l],[c[0]+v*i-d,c[1]+m*i-l],[s[0]-v*i-d,s[1]-m*i-l]]),n>0){const f=[];for(let r=0;r<16;r++){const p=r/16*Math.PI*2;f.push([s[0]+Math.cos(p)*o,s[1]+Math.sin(p)*o])}e.push(f)}}return e}function Yo(t,o,e,n){const s=o.map(([c,a,h])=>[c,n??a-e,h]);if(s.some((c,a)=>!(c[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let c=0;c<4;c++){const a=(c+1)%4;t.quad(s[c],s[a],o[a],o[c])}}function Ha(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let d=1;d<=e;d++){const l=o[d-1],i=o[d];for(let f=0;f<4;f++){const r=(f+1)%4;t.quad(l[f],l[r],i[r],i[f])}}const[n,s,c,a]=o[0];t.quad(a,c,s,n);const[h,u,v,m]=o[e];t.quad(h,u,v,m)}function A1(t,o){Ha(t,o.map(({left:e,right:n,base:s,top:c})=>{if(!(c>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],c,e[1]],[n[0],c,n[1]],[n[0],s,n[1]]]}))}function _r(t,o,e,n,s,c=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...c].map((d,l)=>{const i=d[0],f=d.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(d=d.slice(0,-1));const r=es(d);if(!r)throw Error("Empty wall contour");return r>0==(l===0)?d:[...d].reverse()}),h=([d,l],i)=>{const[f,r]=pt(o,d,i);return[f,l,r]},u=a.map(d=>d.map(([l,i])=>new co(l,i))),v=q1.triangulateShape(u[0],u.slice(1)),m=a.flat();for(const d of[-1,1]){const l=t.vertexCount,i=[o.cx*d,0,o.cz*d];for(const f of m)t.vertex(h(f,d<0?e:n),i,...f);for(const[f,r,p]of v)d>0?t.tri(l+f,l+r,l+p):t.tri(l+f,l+p,l+r)}for(const d of a)d.forEach((l,i)=>{const f=d[(i+1)%d.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const G5=()=>le({key:"eva-mat",surface:`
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
}`}),D5=()=>le({key:"eva-cover",surface:`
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
}`});function D2(t,o,e){const n=Zt(2708),s=t(le({key:"eva-leaf",params:{side:Xo},translucency:!0,surface:`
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
}`})),c=t(o.bark),a=new ht(0,1,0),h=k=>k.toArray();function u(k,A,T,E=T*.65){E=Math.max(E,.0035);const G=A.clone().sub(k).normalize(),P=G.clone().cross(Math.abs(G.y)>.96?new ht(1,0,0):a).normalize(),I=G.clone().cross(P),q=T>.036?8:3;let L=k.clone().addScaledVector(P,T),R=A.clone().addScaledVector(P,E);for(let D=1;D<=q;D++){const j=Math.PI*2*D/q,C=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(I,Math.sin(j)),F=k.clone().addScaledVector(C,T),K=A.clone().addScaledVector(C,E);c.quad(h(L),h(F),h(K),h(R)),T>.024&&(c.quad(h(k),h(F),h(F),h(L)),c.quad(h(A),h(R),h(R),h(K))),L=F,R=K}}function v(k,A,T,E,G,P=0,I=n,q=1){if(T<.001)return;const L=Math.cos(A),R=Math.sin(A),D=k.clone().add(new ht(L*T,E,R*T*q)),j=k.clone().lerp(D,.49);j.y+=T*.21,s.seed=P+I();for(const C of[-1,1]){const F=j.clone().add(new ht(R*G*C,-G*.38,-L*G*C*q)),K=k.clone().lerp(D,.81).add(new ht(R*G*C*.66,T*.08,-L*G*C*q*.66));s.quadUV(h(k),h(F),h(K),h(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function m(k,A,T,E=0,G=1){const P=n()*6;for(let I=0;I<T;I++){const q=A*(.51+.6*n());v(k,P+I*2.4,q,q*(n()*1.9-.96),q*(E?.43:.24),E,n,G)}}function d(k,A,T,E,G=0){const P=c.idx.length,I=s.idx.length;for(let q=0;q<E*(.55+e*.45);q++){const L=q*2.4,R=T*Math.sqrt(n()),D=k.clone().add(new ht(Math.cos(L)*R,A*(.5+n()*.51),Math.sin(L)*R));u(k,D,.009,.003);for(let j=1;j<=3;j++)m(k.clone().lerp(D,j/3),.089+T*.13,6);G&&n()<.23&&m(D,.048,7,G)}k.x>Ua-T-.12&&k.x<zn[1]+T+.12&&k.z>1&&(c.idx.length=P,s.idx.length=I)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=k;T<A;T+=.14)d(new ht(T,to(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=k+.51;T<A;T+=1.26+n()*.75)d(new ht(T,to(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=k;T<A;T+=.26)d(new ht(T,k>32?.66:to(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,T,E,G){const P=k.clone().add(new ht(Math.cos(A)*T,T*(.31+n()),Math.sin(A)*T));if(k.x<22?(E===3&&(P.y+=.76*T),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),G>.035){const I=k.clone().lerp(P,.43);I.y-=.09*T,I.x+=.11*T*Math.sin(A),u(k,I,G,G*.83),u(I,P,G*.83,G*.64)}else u(k,P,G,G*.64);if(E)for(let I=0;I<3;I++)l(P,A+I*2.1+n(),T*.66,E-1,G*.56);else{const I=k.x<22?.315:.263;for(let q=0;q<4;q++)m(k.clone().lerp(P,.25*(q+1)),I,9)}}const i=new ht(31.47,.82,-3.05),f=t(o.pot);for(let k=0;k<20;k++){const A=(T,E,G)=>[i.x+Math.cos(T*Math.PI/10)*E,G,i.z+Math.sin(T*Math.PI/10)*E];f.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),f.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(o.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const r=new ht(31.31,2.14,-2.91);u(i,r,.042);for(let k=0;k<8;k++)l(r,k*2.4,.23+.03*k,1,.018);d(new ht(31.47,1.21,-3.05),.32,.21,14);const p=new ht(17.34,.87,-1.31),w=new ht(17.04,2.73,-1.03),b=new ht(17.37,1.63,-1.26),x=[[p,.135],[p.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(T,E){const[G,P]=x[T],I=E*Math.PI/6;return h(G.clone().add(new ht(Math.cos(I)*P,0,Math.sin(I)*P)))};for(let T=1;T<x.length;T++)c.quad(A(T-1,k),A(T,k),A(T,k+1),A(T-1,k+1));c.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),T=A.clone().add(new ht(k*.24,.32,.055)),E=T.clone().add(new ht(k*.46,.43,.19));u(A,T,.069,.054),u(T,E,.057,.039),l(E,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new ht(8.97+n()*.77,.83,-2.98+n()*.5),T=A.clone().add(new ht(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,T,.094,.063);for(let E=0;E<9;E++){const G=.5+k*.82+E*Math.PI+.24*n(),P=T.clone().add(new ht(Math.cos(G)*n()*.83,.32+n()*.76,Math.sin(G)*n()*.87));u(T,P,.03,.015);const I=.29+n()*.73,q=.53+n()*.91,L=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(G),D=Math.sin(G);for(const j of[-1,1]){let C=P,F=P.clone().add(new ht(D*.005*j,0,-R*.005*j));for(let K=1;K<=9;K++){const ot=K/9,X=L*Math.pow(Math.sin(Math.PI*ot),.56),it=.24*Math.sin(ot*Math.PI),at=P.clone().add(new ht(R*I*ot,q*ot+it,D*I*ot)),gt=at.clone().add(new ht(D*X*j,-X*(.35+.27*Math.sin(ot*11+k)),-R*X*j)),Gt=(K-1)/9;if(K===1||K===9||(E+3*k+K*2+j)%13!==0)s.quadUV(h(C),h(at),h(gt),h(F),[.5,Gt],[.5,ot],[.5+.5*j,ot],[.5+.5*j,Gt]);else{const Ot=F.clone().lerp(gt,.8);s.quadUV(h(C),h(at),h(Ot),h(F),[.5,Gt],[.5,ot],[.5+.5*j,ot],[.5+.5*j,Gt])}C=at,F=gt}}}}const z=Zt(2706);function y(k){let A=k;const T=3+Math.floor(z()*5);for(let E=0;E<T;E++){const G=A.clone().add(new ht(z()*.13-.065,-.108,-.027));u(A,G,.008,.006);for(let P=0;P<6;P++){const I=.086+z()*.105;v(G,P*2.4+E,I,I*(z()-.72),I*.32,0,z)}A=G}}function S(k,A,T,E,G=1){const P=(q,L,R,D=0)=>m(q,L,R,D,G),I=k.clone().lerp(A,.68);k.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,u(k,I,.032),u(I,A,.024);for(let q=0;q<6;q++){const L=.28+.12*q,R=k.clone().lerp(I,L),D=q%2?1:-1,j=R.clone().add(new ht((.09+n()*.21)*D,.21+n()*.19,(k.z>0?-.06:.06)*G));for(let C=1;C<=3;C++){const F=R.clone().lerp(j,C/4),K=F.clone().add(new ht(D*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*G));u(F,K,.005,.002),P(K,.165,6),E&&q>2&&n()<.42&&P(K,.065,6,E)}u(R,j,.009),P(j,.177,9),P(R,.126,6)}for(const q of[-1,1]){let L=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(T,R*q/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(L,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&y(D);for(let j=0;j<6;j++){const C=D.clone().add(new ht(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*G));u(D,C,.004),P(C,.194,8),P(D.clone().lerp(C,.49),.154,5),E&&n()<.71&&P(C,.099,9,E)}L=D}}}for(const[k,A,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new ht(k,to(k),A),new ht(k,to(k)+2.06,A-.04),new ht(k===16.63?1.34:k===22?1.02:1.81,0,0),T);S(new ht(27.6,.94,.94),new ht(27.6,2.78,.935),new ht(.78,0,0),1,.165),S(new ht(28.87,.86,-1.22),new ht(28.68,3.68,-1.19),new ht(1.49,0,0),1),S(new ht(33.73,.66,-2.05),new ht(34.33,3.38,-.89),new ht(0,0,1.32),1),S(new ht(11.27,.77,-5.43),new ht(11.24,2.67,-4.58),new ht(0,0,1.68),1),S(new ht(24.05,.63,1.69),new ht(24.09,2.74,2.16),new ht(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new ht(k,.68,-2.03);for(let T=0;T<13;T++)v(A,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new ht(k,to(16.3)+.295,-1.13);for(let T=0;T<9;T++)v(A,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new ht(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)d(A.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const M=new ht(17.86,3.17,3.82);u(new ht(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,T=Math.cos(A),E=Math.sin(A);let G=M;for(let P=1;P<=17;P++){const I=P/17,q=M.clone().add(new ht(T*I*1.43,2.37*I-(1.1+k*.128)*I*I,E*I*1.43));u(G,q,.013*(1-I*.8));for(const L of[-1,1])v(q,A+L*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);G=q}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])d(new ht(k,to(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)d(new ht(k,to(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const W5=`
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
`,[L5,Y1]=Fa,j5=`
  vec2 offsetMP=wp.xz-vec2(${r0(En.ox)},${r0(En.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${r0(En.ax)},${r0(En.az)})),
               dot(offsetMP,vec2(${r0(En.cx)},${r0(En.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${r0(Wa.paving.along[0])} && mp.x<${r0(Fa[0].a)} &&
       mp.y>=${r0(Wa.paving.across[0])} && mp.y<=${r0(Wa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Fa.map(({a:t,b:o,l:e,r:n,t:s,s:c})=>`
    if(mp.x>=${r0(t)} && mp.x<${r0(o)}) bounds=mix(vec2(${r0(e)},${r0(s)}),vec2(${r0(n)},${r0(c)}),(mp.x-${r0(t)})/${r0(o-t)});`).join("")}
    bool apron=mp.x>=${r0(Jc.along[0])} && mp.x<${r0(Jc.along[1])} && mp.y<${r0(Jc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${r0(Pr.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${r0(Y1.a)} && mp.x<${r0(Y1.b)})
        right=mix(${r0(L5.s)},right,smoothstep(${r0(Y1.a)},${r0(Y1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${r0(Pr.columns)}*pitch/(right-bounds.x),mp.x-${r0(Fa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function sr(t){return t.slice(1).reduce((o,[e,n],s)=>{const[c,a]=t[s];return`(${o} + ${r0(+(e-c).toFixed(4))} * westRamp(${r0(a)},${r0(n)},p.y))`},r0(t[0][0]))}const b1=Ic.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),W2=wr.surfaces.find(t=>t.id==="north-pool-lawn-path"),R5=W2.lines[0].slice(7,17),nr=b1.slice(1).map(([t,o],e)=>{const n=t-b1[e][0],s=o-b1[e][1],c=Math.hypot(n,s);return[-s/c,n/c]}),C5=b1.map(([t,o],e)=>{const[n,s]=nr[Math.max(0,e-1)],[c,a]=nr[Math.min(e,nr.length-1)],h=W2.width/(1+n*c+s*a);return[t+h*(n+c),o+h*(s+a)]}),F5=new ts(M0.ox,M0.oz,M0.ax,M0.az),L2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function qi(t=new y0(1,1,1),o="stucco"){return le({key:o,uniforms:{uTint:{value:t},uWalkF:{value:F5},uStains:Me.uStains},surface:L2+`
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
}`})}const j2=`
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
`;function N5(){const{risers:t,stepAcross:o}=uo.level;return le({key:"painted",surface:L2+j2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${r0(pe.ax)},${r0(pe.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${r0(pe.ox)},${r0(pe.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${r0(Qo[0])} : (course < 1.5 ? ${r0(Qo[1])} : ${r0(Qo[2])});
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

  vec2 axis = vec2(${r0(M0.ax)},${r0(M0.az)});
  vec2 rel = wp.xz - vec2(${r0(M0.ox)},${r0(M0.oz)});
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
  float pitch = ${r0(t[1]-t[0])};
  float rise = ${r0($0/t.length)};
  float indexStep = floor((along - ${r0(t[0])}) / pitch + .5);
  float lip = along - (${r0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${r0(t.length)}
      && across > ${r0(o[0])} && across < ${r0(o[1])}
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
}`})}const R2=`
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
    vec2 lo = vec2(${r0(uo.pebbleMat.along[0])},${r0(uo.pebbleMat.across[0])});
    vec2 hi = vec2(${r0(uo.pebbleMat.along[1])},${r0(uo.pebbleMat.across[1])});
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
      if (cell.x >= floor(${r0(uo.frame.length)}/.06)) {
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
`;function B5(t){const o=Bo.hatches.find(c=>c.id==="np-east-deck-hatch"),n=D1.ladders.flatMap(([c,a])=>[c,a]).map(c=>`vec2(${c.map(r0).join(",")})`).join(","),s=re.degToRad(o.turn);return le({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:E2()}},surface:R2+f2+d2+`
uniform vec4 uLaneA[${po.segments}]; uniform vec4 uLaneB[${po.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${po.rectangles}]; uniform vec4 uRectB[${po.rectangles}]; uniform vec4 uRectC[${po.rectangles}];
uniform vec4 uMatA[${po.mats}];
${A2}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${r0(M0.ox)},${r0(M0.oz)})) < 0.01;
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
    float wallX = ${sr(b1)};
    float pathX = ${sr(R5)};
    float vergeX = ${sr(C5)};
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
    kind=eva.x<${r0(Ye.ramp.end)} && eva.y>=${r0(Ye.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${r0(Ye.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${r0(us.miguelInset)};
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
    float pitch = upperEva ? ${r0(Ye.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${r0(us.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${r0(us.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(r0).join(",")});
      vec2 cs = vec2(${r0(Math.cos(s))},${r0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(r0).join(",")});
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
  ${W5}
  ${j5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function V5(t="terracotta"){const o=eo.steps.map(({front:e,back:n,width:s,top:c})=>`vec4(${[e,n,s,c].map(r0).join(",")})`);return le({key:t,surface:R2+`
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
    vec2 d = wp.xz-vec2(${eo.origin.map(r0).join(",")});
    vec2 along = vec2(${eo.along.map(r0).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${r0(eo.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${r0(eo.tile)}+.5);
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
}`})}function $5(){return le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${r0(M0.ox)},${r0(M0.oz)});
  vec2 axis = vec2(${r0(M0.ax)},${r0(M0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${r0(uo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${r0(uo.level.rampLength)},${r0(X0-uo.level.rampAcross[0])});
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
}`})}function U5(){return le({key:"roof",surface:`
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
}`})}function X1(t=new y0(.28,.14,.07),o="timber"){return le({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${r0($0+_s)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${r0($0+_s)};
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
    float bottom = ${r0($0+_s)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Gr(t,o){return le({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function O5(){return le({key:"glass",physical:!0,surface:`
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
}`})}function H5(){const t=le({key:"awning",surface:`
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
}`});return t.side=Xo,t}function ar(t="leaves",o=.55){const e=le({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
    // IMG_3170. Irregular branch veins rise from a light midrib.
    float x=uv.x-.5, side=abs(x);
    float width=max(.001,fwidth(uv.x));
    float rib=(1.-smoothstep(.006,.028+width,side))*.028/(.028+width);
    float rank=uv.y*(4.7+1.8*vPSeed)-side*(1.22+.55*uv.y)+vPSeed+.13*x;
    float footprint=fwidth(rank);
    float branch=(1.-smoothstep(.008,.054+.45*footprint,abs(fract(rank)-.5)))
      *(1.-smoothstep(.12,.62,footprint))*(1.-smoothstep(.17,.48,side));
    float bloom=vnoise2(uv*vec2(2.3,5.4)+vPSeed*41.);
    float rim=smoothstep(.38,.5,side)*(1.-smoothstep(.09,.42,width));
    float young=smoothstep(.13,.94,uv.y);
    float aged=smoothstep(.71,.98,vPSeed)*smoothstep(.64,.99,uv.y+.14*bloom);
    float wax=clamp(.31+.36*young+.34*bloom-.46*aged,.0,1.);
    // Groups of young tips emerge above older, shaded leaf bases.
    float rosette=.78+.25*smoothstep(.0,.39,uv.y);
    float fold=1.-smoothstep(.06,.43,side);
    float freckles=vnoise2(uv*vec2(17.,31.)+vPSeed*77.);
    float mottling=(freckles-.5)*(1.-smoothstep(.025,.10,width));
    s.albedo=mix(vec3(.89,.94,.93),vec3(1.29,1.03,.74),aged)
      *rosette*(.53+.49*bloom+.31*young+.69*rib+.30*branch+.26*rim+.28*mottling+.11*fold);
    s.rough=.68-.39*wax+.08*rib;
    s.trans=.42+.31*young+.13*rim;
    s.height=.00034*rib+.00015*branch+.00021*bloom+.00032*fold;
  }`:t==="fronds"?`
  if (gateBlade) {
    // IMG_3169. Fibres run lengthwise along the folded sword leaves.
    // Estimate a narrow, pale margin and an occasional drying tip.
    float width=max(.001,fwidth(uv.x));
    float edge=smoothstep(.428,.5,abs(uv.x-.5))*(1.-smoothstep(.08,.36,width));
    float fibre=(vnoise2(vec2(uv.x*17.+vPSeed*71.,uv.y*2.))-.5)
      *(1.-smoothstep(.028,.11,width));
    float dry=smoothstep(.78,.96,vPSeed)*smoothstep(.86,.99,uv.y+.05*fibre);
    s.albedo*=mix(vec3(1.),vec3(1.56,.95,.55),dry)
      *(.83+.30*uv.y+.46*fibre+.54*edge);
    s.rough=.53+.17*dry-.08*edge;
    s.trans=clamp(.37+.43*uv.y+.17*edge,.0,1.);
    s.height+=.00023*fibre;
  }`:""}
  return s;
}`});return e.side=Xo,e}function E1(t=new y0(.2,.15,.11),o="bark"){return le({key:o,uniforms:{uBark:{value:t}},surface:`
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
    float coarse = 1.-smoothstep(.013,.036,pixel);
    float fine = 1.-smoothstep(.005,.015,pixel);
    float fibre = vnoise(grain*vec3(36.,5.7,36.));
    float crack = smoothstep(.54,.77,fibre+.2*(f-.5));
    float scales = vnoise(grain*vec3(83.,45.,83.));
    float chip = smoothstep(.46,.79,scales);
    float relief = coarse*(.13-.56*crack+.57*(f-.5))+fine*(.68*chip-.23);
    float split = smoothstep(.46,.72,vnoise(grain*vec3(19.,4.3,19.)+.23*f));
    float ridges = smoothstep(.36,.78,scales+.17*(f-.5));
    s.albedo = vec3(.258,.182,.146)*max(.14,.68+.73*n+1.28*relief-.43*split+.45*ridges);
    s.ao *= 1.-.32*split;
    s.height += .0028*ridges-.004*split;
    s.height += coarse*(.0014*(f-.5)-.0025*crack)+.0012*fine*chip;
  }`:""}
  ${o==="elena-east-bark"?`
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
}`})}function Y5(){return le({key:"pot",surface:`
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
}`})}function Ya(t=null,o=new y0(.78,.78,.74),e="ceramic"){return le({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function X5(){return le({key:"coping",surface:`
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
}`})}function K5(){return le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Z5(){return le({key:"foliagecore",surface:`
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
    float w=(.164+.069*seed.x)*(1.-t*t)*(1.-.26*t);
    float sd=abs(side)-w;
    float mask=1.-smoothstep(-pixel,pixel,sd);
    float vein=(1.-smoothstep(.0,.014+pixel,abs(side)))*.033/(.033+pixel);
    float light=.4+.38*seed.x+.23*seed.y+.14*t+.13*clamp(side/pixel,-1.,1.)*dir.x;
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
    vec2 g=mat2(${D0.ax},${D0.cx},${D0.az},${D0.cz})*
           (wp.xz-vec2(${D0.ox},${D0.oz}));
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
        vec2 spray=innerSpray(q*11.8,clamp(pixel*8.,.012,.18),.05+.28*detail);
        vec3 colour=mix(vec3(.009,.012,.008),interior*(1.06+.41*lawn),spray.x);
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
}`})}function J5(){return le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Q5({centre:t,depths:o,steps:e}){return le({key:"water",uniforms:{uBasin:{value:new ts(...t,...o)},uFlight:{value:e?new ts(...e.start,...e.forward):new ts},uBend:{value:new ht(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function th(){return le({key:"pooltile",physical:!0,surface:`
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
}`})}function _i(t=6){return le({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function eh(){const t=le({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Xo,t}function ga(t,o){return le({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function oh(){return le({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${r0(M0.ox)},${r0(M0.oz)});
  vec2 axis = vec2(${r0(M0.ax)},${r0(M0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${r0(Oa.find(t=>t.side>0).bays[1])}
                          : ${r0(Oa.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${r0(X0+.49)} : ${r0(X0+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${r0($0+_s+.019)}) < .002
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
}`})}function sh(){return le({key:"soilmound",surface:`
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
}`})}function nh(t,o,e){const n=t.painted,s=t.ironBlack,c=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Ha(o(n),Array.from({length:25},(m,d)=>{const l=-5.22+d*.052,i=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,i,l],[11.36,i,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const d=-5.074+m*.079;e(c,11.51,11.55,d,d+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(c,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let d=0;d<24;d++)e(c,11.592,11.633,m-.48,m+.48,4.11+d*.066,4.161+d*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,d,l,i,f,r,p){const w=m-l/2,b=m+l/2,x=(S,M,k,A,T,E,G)=>e(S,M,k,d+(r>0?A:-T),d+(r>0?T:-A),i+E,i+G),z=p==="gate";z||x(t.glass,w,b,0,.035,0,f);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,f+.065);if(x(n,w-.09,b+.09,0,.11,f,f+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),p==="grille"){for(let S=w;S<=b;S+=.106)x(s,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])x(s,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(s,S,S+.032,.035,.14,0,f);x(c,m-.024,m+.024,.034,.06,0,f);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:c,M,M+l/y-.003,.034,.063,.01,f)}for(const S of[w,m-.024,b-.048])x(c,S,S+.048,.06,.081,0,f);if(z){for(const S of[.01,f-.13])x(c,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)x(c,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,d,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,d,l,1.58,1.55,1,"grille");for(const[m,d,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,d,l,4.19,1.56,1,"shutter");for(const[m,d]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,d,1.38,4.05,1.63,-1,"shutter");for(const[m,d,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,m,d,l-.22,l+.108,6.18,6.36),e(n,m,d,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(c,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const d=m<31;e(n,d?m-.03:32,d?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,d?m:32,d?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Ha(o(n),Array.from({length:43},(m,d)=>{const l=Math.cos(Math.PI*(1-d/42)),i=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,d]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,d,.947,1.08,.41,.91),e(n,m,d,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const d of[-1.44,-1.226])e(s,m,m+.02,d,d+.02,2.58,2.89);const h=Gr(new y0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=D5();u.name="cast-lid";const v=o(u);for(let m=0;m<48;m++){let d=function(f,r){const p=29.99+Math.cos(f)*.192;return[p,to(p)+r,-.63+Math.sin(f)*.192]};const l=m*Math.PI/24,i=(m+1)*Math.PI/24;for(const f of[1,-1]){const r=f>0?.004:-.01,p=[0,f,0],w=v.vertex([29.99,to(29.99)+r,-.63],p,0,0),b=x=>v.vertex(d(x,r),p,.192*Math.cos(x),.192*Math.sin(x));v.tri(w,b(f>0?i:l),b(f>0?l:i))}v.quad(d(l,-.01),d(l,.004),d(i,.004),d(i,-.01))}for(const[m,d,l]of[[0,9.79,-1.06],[0,Ua,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=m;i<d;i+=.54){const f=Math.min(d,i+.54);e(n,i,f,l-.06,l+.06,.21,to(i)+.114),e(n,i,f,l-.049,l+.049,to(i)+.112,to(i)+.124)}for(const m of[.45,26.08]){const d=to(m);for(let l=0;l<57;l++)e(h,m-.055,m+.055,-1+l*.035,-.982+l*.035,d-.004,d+.007);for(const l of[m-.066,m+.055])e(h,l,l+.011,-1,1,d-.008,d+.008)}for(const[m,d,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=to(m)+(m<4?.075:.007);e(h,m-l/2,m+l/2,d-l*.42,d+l*.42,i-.03,i),e(h,m-l*.46,m+l*.46,d-l*.38,d+l*.38,i,i+.004);for(let f=-5;f<=5;f++){const r=m+f*l*.075;e(h,r-.004,r+.004,d-l*.34,d+l*.34,i+.004,i+.006)}}for(const[m,d]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=to(m),i=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,d-.065,d+.065,l,l+i),e(t.lanternPane,m-.11,m+.11,d-.11,d+.11,l+i-.16,l+i+.042),e(s,m-.133,m+.133,d-.133,d+.133,l+i+.04,l+i+.086),i>1){for(let f=0;f<9;f++){const r=.18-.017*f;e(s,m-r,m+r,d-r,d+r,l+i+.086+f*.02,l+i+.106+f*.02)}e(t.steel,m-.16,m+.16,d-.02,d+.086,l+2.28,l+2.39)}}}const C2=()=>le({key:"eva-pressed-clay",surface:e3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${r0(Ye.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${r0(Ye.face.porch)};
  bool tread=face==${r0(Ye.face.tread)};
  float approach=smoothstep(${r0(Ye.blendStart)},${r0(Ye.end)},uv.x);
  float pitch=(porch||tread)?${r0(Ye.porch.pitch)}:${r0(Ye.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${r0(Ye.porch.halfJoint)}:mix(${r0(Ye.clay.halfJoint)},${r0(Ye.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${r0(Ye.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),F2=()=>le({key:"eva-lime",surface:`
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
}`}),N2=()=>le({key:"eva-earth",surface:`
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
}`});function ah(t,o=1,e=!0){const n=new ns;n.name="W2",n.position.set(Po.ox,0,Po.oz),n.rotation.y=Math.atan2(-Po.az,Po.ax);const s=C2(),c=F2(),a=N2(),h=new Map;function u(M){return h.has(M)||h.set(M,new ye),h.get(M)}function v(M,k,A,T,E,G,P){u(M).box(k,G,T,A,P,E)}function m(M,k,A,T,E,G=0,P=!1){const I=[k,...c1.filter(L=>L>k&&L<A),A];function q(L,R){return[L,to(L)+G,R+(P?xs(L):0)]}for(let L=1;L<I.length;L++){const R=I[L-1],D=I[L];u(M).quadUV(q(R,T),q(R,E),q(D,E),q(D,T),[R,T],[R,E],[D,E],[D,T])}}let d=0;for(const M of Ye.drains)m(s,d,M-Ye.drainHalfWidth,-1,1),m(t.ironBlack,M-Ye.drainHalfWidth,M+Ye.drainHalfWidth,-1,1),d=M+Ye.drainHalfWidth;m(s,d,bo,-1,1,0,!0);const l=M=>{const[k,A]=U0(Po,...pt(Ss,Ye.ramp.end,-M));return[k,.5,A]};u(s).quadUV([bo,to(bo),xs(bo)-1],[bo,to(bo),xs(bo)+1],l(1.05),l(-1.05),[bo,-1],[bo,1],[bo+Ye.gate-Ye.ramp.end,1.05],[bo+Ye.gate-Ye.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Ua,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(s,M,k,1,A);for(const T of[M-.11,k])v(c,T,T+.11,1.1,A,.25,to(T)+.115)}m(s,20.78,23.61,-1.5,-1),m(s,11.45,16.3,-1.82,-1),m(s,9.9,11.45,-5.15,-1),v(c,9.79,9.9,-6,-1,.26,to(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),v(c,9.9,11.45,-5.25,-5.15,.26,.918),m(s,24.24,29.5,1,1.24),v(c,24.32,28.55,1.21,3.24,.3,.67);function i(M,k,A,T,E=2){v(c,M,k,A,T,0,to((M+k)/2)+E)}i(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])i(M,M+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),v(t.timber,6.025,6.975,3.58,3.67,.73,2.69),v(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),v(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),v(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),v(c,11.92,12.94,-3.52,-1.8,2.91,6.45),v(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),v(c,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){v(t.painted,M,k,-1.5,-1,0,to(M)+.29);const T=to(M)+.29;v(a,M+.066,k-.066,-1.5+.01,-1.078,T,T+.022),v(c,M,k,-1.078,-.992,T,T+.067);for(const E of[M,k-.066])v(c,E,E+.066,-1.5,-1.078,T,T+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),v(c,29.68,32,-3.51,-1.8,3.13,6.31);function f(M,k,A,T,E,G,P=Ye.face.tread){const I=u(t.terracotta),q=[[M,G,A],[M,G,T],[k,G,T],[k,G,A]],L=q.map(([D,,j])=>[D,E,j]);I.quad(L[3],L[2],L[1],L[0]);for(let D=0;D<4;D++){const j=(D+1)%4;I.quad(L[D],L[j],q[j],q[D])}const R=u(s);R.seed=P,R.quadUV([M,G,A],[M,G,T],[k,G,T],[k,G,A],[M,A],[M,T],[k,T],[k,A]),R.seed=Ye.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,Ye.face.porch),v(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),v(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const r=(M,k)=>[M,to(M)+k,xs(M)-1],p=(M,k)=>[[30.82,k,-1.8],r(30.82,M),r(32,M),[32,k,-1.8]];Yo(u(t.painted),p(0,.805),0,.32);const w=G5();w.name="porch-mat",Yo(u(w),p(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(G,P)=>[G,to(G),P],E=G=>xs(G)-1;u(s).quadUV(T(M,A),T(M,E(M)),T(k,E(k)),T(k,A),[M,A-xs(M)],[M,-1],[k,-1],[k,A-xs(k)])}function b(M,k,A,T,E,G){const P=(I,q)=>[I,to(I)+E,q];Yo(u(G),[P(M,T),P(M,xs(M)-1-A),P(k,xs(k)-1-A),P(k,T)],0,.25)}const x=34.18,z=(M,k)=>[M,to(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,c),Yo(u(a),[z(32.08,-2.27),z(32.08,xs(32.08)-1.081),z(x-.08,xs(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,c);const y=(M,k)=>[M,to(M)+.24,xs(M)-1-k];Yo(u(c),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,bo,0,-1.96,.17,c),i(34.18,bo,-2.32,-1.91,2.27);const S=bo-32.94;u(c).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(s,29.5,bo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),v(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ha(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,T=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,T,.98],[A,T,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])v(c,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])v(c,M,k,1.006,1.262,2.61,2.716);v(c,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),v(c,28.65,29.84,1.04,3.42,3.01,6.26),v(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),v(t.painted,28.65,29.84,.93,1.96,.45,.71),v(t.painted,28.65,29.84,1.22,1.96,.71,.87),v(c,28.42,28.65,1.04,3.43,.42,6.26),v(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),v(c,32.04,32.94,.46,3.42,2.7,6.26),v(t.terracotta,32.04,32.94,.43,.66,.4,.57),v(c,31.91,32.04,.46,1.02,.31,6.26),v(c,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),nh(t,u,v),e&&D2(u,t,o);for(const[M,k]of h){const A=new Ee(k.build(),M);A.name=M===s?"W2-clay":M===c?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(T=>t[T]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function ch(t,o){const e=new ns;e.name="W2-planting",e.position.set(Po.ox,0,Po.oz),e.rotation.y=Math.atan2(-Po.az,Po.ax);const n=new Map;D2(a=>(n.has(a)||n.set(a,new ye),n.get(a)),t,o);const s=new Set(Object.values(t)),c=Array.from(n,([a,h])=>{const u=new Ee(h.build(),a);return u.name="W2-"+(Object.keys(t).find(v=>t[v]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of c)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function cr(t,o,e,n,s,c=s*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:c}}const{along:K1,across:Z1}=uo.pebbleMat,B2={id:"B0",lanes:Gs,rectangles:Zo,mats:[cr("walkway",M0,(K1[0]+K1[1])/2,(Z1[0]+Z1[1])/2,(K1[1]-K1[0])/2,(Z1[1]-Z1[0])/2),cr("inner",ho,4.85,0,.76),cr("miguel",xo,4.9,0,.8)]};function rr(t){return{value:new ts(t.ox,t.oz,t.ax,t.az)}}function rh(t){const o=Q3(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:rr(Ss),uSouth:rr(Mo),uGateway:rr(D0),uDeck:{value:new ts(De.x0,De.x1,De.z0,De.z1)}}}function Jn(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function V2(t){return Jn(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const Pn={cervantes:Jr(0),west:Ue(2,0),eva:on(0),east:on(bo),south:xn(0,0),alberto:Ue(Ga,0)},ea=[{id:"B0",bounds:r1,joins:["cervantes","east","south","alberto"],surface:B2},{id:"E1",bounds:Jn([Pn.alberto,Ue(Ca,0)],6),joins:["alberto"]},{id:"W1",bounds:Jn([Pn.west,Pn.cervantes,Ue(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Jn([ta(-2,-2),ta(-2,10.5),ta(53,-2),ta(53,10.5),Pn.west,Pn.eva],3),joins:["west","eva"]},{id:"W2",bounds:Jn([Pn.eva,Pn.east],4),joins:["eva","east"]},{id:"MP2",bounds:Jn(Fa.flatMap(({a:t,b:o,l:e,r:n,t:s,s:c})=>[xn(t,e),xn(t,s),xn(o,n),xn(o,c)]),4),joins:["south"]}],l1=V2(ea.map(t=>t.bounds)),ih={x0:-245,x1:-75,z0:-35,z1:135},$2=V2([ih,T3,Jn([[l1.x0,l1.z0],[l1.x1,l1.z1]],12)]),lh=ea.flatMap(t=>t.surface?[t.surface]:[]);function hh(t,o,e){const n=[{id:"W1",build:()=>g5(o,e)},{id:"W2",build:()=>ch(o,e)}],s=new Set(ea.map(a=>a.id));if(s.size!==ea.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(Pn)){const v=ea.filter(m=>m.joins.includes(a));if(v.length!==2||v.some(({bounds:m})=>h<m.x0||h>m.x1||u<m.z0||u>m.z1))throw Error("Unpaired or uncovered join "+a)}const c=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=ea.find(l=>l.id===a).bounds;let v;function m(){v==null||v.userData.dispose(),v=void 0}function d(l,i,f){const r=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-i,i-u.z1));if(!v&&r<=26)v=h(),t.add(v),v.updateWorldMatrix(!0,!0);else if(v&&r>(f?26:32))m();else return!1;return!0}return{update:d,release:m}});return{update(a,h,u=!1){let v=!1;for(const m of c)m.update(a,h,u)&&(v=!0);return v},dispose(){for(const a of c)a.release()}}}function fh(){const t=hi.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;hi.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Gi(t,o,e,n){const s=n??l1,c=n??$2,a=new ht((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const v=u.matrixWorldInverse.copy(u.matrixWorld).invert(),m=n?[n]:ea.map(A=>A.bounds);let d=1/0,l=-1/0,i=1/0,f=-1/0;const r=new ht;for(const A of m)for(const T of[A.x0-3,A.x1+3])for(const E of[A.z0-3,A.z1+3])for(const G of[n?-4:-.5,8])r.set(T,G,E).applyMatrix4(v),d=Math.min(d,r.x),l=Math.max(l,r.x),i=Math.min(i,r.y),f=Math.max(f,r.y);let p=1/0,w=-1/0;for(const A of[c.x0,c.x1])for(const T of[c.z0,c.z1])for(const E of[n?-4:-1,14])r.set(A,E,T).applyMatrix4(v),p=Math.min(p,-r.z),w=Math.max(w,-r.z);u.left=d,u.right=l,u.bottom=i,u.top=f,u.near=Math.max(.5,p-5),u.far=w+5,u.updateProjectionMatrix();const b=l-d,x=f-i,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,Me.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const Di="villacana-pilot-settings-v2";class Wi{constructor(o={}){_0(this,"value");_0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Di)??"{}")}catch{}this.value={...zi,...e,...o},this.value.quality in qn||(this.value.quality=zi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Di,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function dh(){const{scene:t}=await new zl().loadAsync(Fl("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(_n.x,_n.soil-.012,_n.z),t.rotation.y=_n.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Ee))return;const e=o.material,n=e.name==="banana-leaf";o.material=le({key:e.name,params:{side:Xo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var c;return(c=e.emissiveMap)==null?void 0:c.dispose()}),e.dispose()}),t}const Rc=Ic.terraces.find(t=>t.id==="north-pool-north-patios"),L1=Ic.terraces.find(t=>t.id==="north-pool-west-terrace"),No=L1.rise,Li=L1.outline,J1=L1.planting,Xa=Rc.rise,ph=Rc.planting;function U2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},c)=>{const a=t[c],h=t[(c+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),v=(h[0]-a[0])/u,m=(h[1]-a[1])/u,d=(f,r=0)=>[a[0]+v*f+m*r,a[1]+m*f-v*r],l=o.find(f=>f.edge===c),i=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:s,point:d,dx:v,dz:m,len:u,solid:i,cut:l,rise:e}})}const O2=U2(Rc),hn=U2(L1);function uh(t,o){const e=[],{thickness:n,coping:s}=L1.face;for(const{point:c,kind:a,dx:h,dz:u,len:v,cut:m,rise:d}of hn){const l=(E,G,P,I,q,L,R)=>{const[D,j]=c((G+P)/2,(I+q)/2);E.obox(D,j,h,u,P-G,q-I,L,R)};if(!m){if(e.push(c(0)),a==="house")continue;l(t.stucco,-.04,v+.04,0,n,-.06,d-.005),a==="face"&&l(t.painted,-.04,v+.04,-s.overhang,n,d-.005,d+s.height);continue}const{stair:i,width:f}=m,r=d/i.risers,p=(i.risers-1)*i.tread;e.push(c(0),c(0,p),c(f,p),c(f));for(const E of[-n,f])l(t.stucco,E,E+n,0,p,-.06,d-.005),l(t.painted,E,E+n,0,p,d-.005,d+s.height);const w=(E,G,P)=>{const[I,q]=c(E,G);return[I,P,q]};for(let E=0;E<i.risers;E++){const G=E*i.tread,P=E*r,I=E===i.risers-1;l(t.terra,0,f,G,I?G+.04:p,P,P+r-(I?.004:0));const q=Math.round(f/(r*.8));o.quadUV(w(0,G-.002,P),w(f,G-.002,P),w(f,G-.002,P+r),w(0,G-.002,P+r),[0,0],[q,0],[q,1],[0,1])}const b=f-.08,x=.12,z=p+.35,y=E=>r+.9+(d-r)*(E-x)/(z-x);for(const E of[x,p/2,z]){const G=r*Math.min(i.risers,1+Math.floor(E/i.tread));l(t.ironB,b-.02,b+.02,E-.02,E+.02,G-.004,y(E)),l(t.ironB,b-.049,b+.049,E-.05,E+.05,G-.003,G+.012),l(t.ironB,b-.031,b+.031,E-.031,E+.031,G+.011,G+.037),l(t.ironB,b-.025,b+.025,E-.025,E+.025,y(E)-.067,y(E)-.036)}const S=t.ironB,M=.0225,k=E=>[w(b-M,E,y(E)-M),w(b+M,E,y(E)-M),w(b+M,E,y(E)+M),w(b-M,E,y(E)+M)],A=k(x-M),T=k(z+M);S.quad(...A),S.quad(T[3],T[2],T[1],T[0]);for(let E=0;E<4;E++){const G=(E+1)%4;S.quad(A[E],T[E],T[G],A[G])}}o.horizontal(e,No),Sh(t,No,o)}const Ds=.45,H2=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],h1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},oa=([t,o])=>pt(D0,t,o),I1=H2.map(t=>t.map(oa)),[mh,vh]=H2;function Y2(t,o,e,n){const s=o[0]-t[0],c=o[1]-t[1],a=Math.hypot(s,c);return{line:(u,v=0)=>Array.from({length:13},(m,d)=>{const l=d/12,i=(2-u)*e+n*4*l*(1-l)-v;return oa([t[0]+s*l-c*i/a,t[1]+c*l+s*i/a])})}}const xc=Y2([-3.86,2.6],[-4.78,3.27],.32,.048),bc=Y2([-5.12,9.67],[-5.05,10.52],.3,.013),Hn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(oa),...xc.line(2),...mh.map(oa),...bc.line(2),...vh.map(oa),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(oa)];function gh(t,o){return t<-177||t>-160||o<21||o>37?!1:io(t,o,Hn)||I1.some(e=>vs(t,o,e)<.47)||wh.some(e=>io(t,o,e)||vs(t,o,e)<.2)}const wh=[xc,bc].map(t=>{const o=[...t.line(0),...t.line(2).reverse()];return[...o,o[0]]});function xh(t,o){const e=t.slice(1).map(([c,a],h)=>Math.atan2(a-t[h][1],c-t[h][0])),n=[],s=(c,a,h=o)=>{n.push([t[c][0]+h*Math.cos(a),t[c][1]+h*Math.sin(a)])};for(const c of[1,-1]){const a=c===1?0:t.length-1,h=e[c===1?0:e.length-1];for(let u=0;u<=16;u++)s(a,h+c*Math.PI/2+Math.PI*(1-u/16));for(let u=a+c;u>0&&u<t.length-1;u+=c){const v=e[u-1],m=e[u];s(u,(v+m)/2+c*Math.PI/2,o/Math.cos((m-v)/2))}}return n}const bh=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],X2=bh.map(oa);function yh(t,o){const e=([m,d],l)=>[m,l,d],n=t.painted.seed,s=o.seed;t.painted.seed=o.seed=3170,o.horizontal(Hn,Ds),o.horizontal(X2,.009);const c=(m,d)=>{t.painted.quad(e(d,-.02),e(d,Ds),e(m,Ds),e(m,-.02))},a=xc.line(2),h=bc.line(2),[u,v]=I1;c(Hn[0],Hn[1]),c(Hn[1],Hn[2]),c(Hn[2],a[0]),c(a[a.length-1],u[0]),c(u[u.length-1],h[0]),c(h[h.length-1],v[0]);for(const m of I1){const d=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=d.map(([i])=>xh(m,i));for(let i=1;i<l.length;i++){const f=l[i-1],r=l[i],p=d[i-1][1],w=d[i][1];for(let b=0;b<f.length;b++){const x=(b+1)%f.length;t.painted.quad(e(f[b],p),e(f[x],p),e(r[x],w),e(r[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const m of[xc,bc])for(let d=0;d<3;d++){const l=Ds*(d+1)/3,i=m.line(d),f=m.line(d,.014),r=m.line(d+1,.014);d<2&&o.horizontal([...i,...r.slice().reverse()],l),t.painted.seed=3171;for(let p=1;p<i.length;p++){const w=f[p],b=f[p-1],x=i[p],z=i[p-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),o.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),o.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,d<2)for(const p of[0,i.length-1]){const[w,b]=p===0?[i[p],r[p]]:[r[p],i[p]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,o.seed=s}function Mh(t){const o=new ye,e=[],{thickness:n,coping:s}=Rc.face,c=Xa;for(const{kind:a,point:h,dx:u,dz:v,solid:m,cut:d}of O2){const l=(x,z,y,S,M,k,A)=>{const[T,E]=h((z+y)/2,(S+M)/2);x.obox(T,E,u,v,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of m){const y=x===0?x-.02:x,S=d&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,c-.005),a==="face"&&l(t.painted,y,S,-s.overhang,n,c-.005,c+s.height)}if(!d)continue;const{at:i,width:f,stair:r}=d,p=i+f,w=r.tread,b=c/r.risers;e.push(h(i),h(i,w),h(p,w),h(p)),l(t.stucco,i,p,0,w,-.06,b-.004),l(t.stucco,i,p,w,w+.04,b-.006,c-.004),o.horizontal([h(i),h(i,w),h(p,w),h(p)],b);for(const x of[0,w]){const z=x===0?b:c;l(t.painted,i,p,x-.004,x+.052,z-.018,z+.006)}for(const x of[i-n,p])l(t.stucco,x,x+n,n-.002,w,-.06,c-.005),l(t.painted,x,x+n,n,w,c-.005,c+s.height)}return o.horizontal(e,c),uh(t,o),yh(t,o),o}const K2=[0,.2,.7,.7],Z2=[.86,.2,1,.9],J2=[0,0,.7,.7];function ir(t,o,e){const{at:n,turn:s=0}=Bo.furniture.find(i=>i.id===t),c=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=s*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[v,m,d,l]=o;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${v},${m}),vec2(${d/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${c}),.015,.455);`).join(`
`)}
    }
  }`}function lr(t,o){const{at:e,turn:n=0}=Bo.furniture.find(h=>h.id===t),s=n*Math.PI/180,c=Math.cos(s),a=Math.sin(s);return`{
    vec2 q=mat2(${c},${a},${-a},${c})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function zh(){const{table:t,shade:o,grey:e,fire:n}=h1;return le({key:"north-patio-stone",surface:d2+`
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
      vec2 g=mat2(${D0.ax},${D0.cx},${D0.az},${D0.cz})*
             (wp.xz-vec2(${D0.ox},${D0.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${I1.map(s=>s.slice(1).map((c,a)=>`{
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
    vec2 g = mat2(${D0.ax},${D0.cx},${D0.az},${D0.cz})*
             (wp.xz-vec2(${D0.ox},${D0.oz}));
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
  if(wn.y>.99 && abs(wp.y-${Xa.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${lr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${lr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${lr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${No.toFixed(3)})<.001) {
    float contact=1.;
    ${ir("nw-terrace-table",K2,[[0,-.42]])}
    ${ir("nw-terrace-dining",Z2,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${ir("nw-terrace-bistro",J2,[[-.62,0],[.62,0]])}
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
}`})}function Sh(t,o,e){const n=t.painted;function s(f){const{at:r,turn:p=0}=Bo.furniture.find(M=>M.id===f),w=p*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,T,E,G){const P=r[0]+b*M+x*k,I=r[1]-x*M+b*k;if(n.obox(P,I,b,-x,A,T,o+E,o+G),E>0){const q=(L,R)=>[P+(L*b*A+R*x*T)/2,o+E,I+(R*b*T-L*x*A)/2];n.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1))}}function y(M,k,A,T){for(const P of[-1,1]){for(const I of[-1,1])z(M+P*(A/2-.048),k+I*(T/2-.048),.041,.041,0,.728);z(M,k+P*(T/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,T-.112,.667,.725)}const E=8,G=(A-.06)/E;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,T,.725,.755),z(M,k+P*(T/2-.015),A-.06,.03,.725,.755);for(let P=0;P<E;P++)z(M+(P-3.5)*G,k,G-.004,T-.06,.726,.754)}function S(M,k,A,T=!1){const E=(G,P,I,q,L,R)=>T?z(M+P*A,k+G,q,I,L,R):z(M+G,k+P*A,I,q,L,R);for(const G of[-1,1])E(G*.205,-.2,.03,.03,0,.42),E(G*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let G=0;G<5;G++){const P=.485+G*.08;E(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const c=s("nw-terrace-table");c.table(...K2),c.chair(0,-.42,-1);const[a,h]=Bo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const u=(f,r,p)=>{const w=f*Math.PI/8;return[a+p*Math.cos(w),o+r,h+p*Math.sin(w)]},v=f=>u(f,f%2?1.17:1.08,f%2?.117:.169),m=f=>u(f,2.2,f%2?.054:.08),d=f=>u(f,2.52,.032);for(let f=0;f<16;f++)e.quad(v(f),v(f+1),u(f+1,1.26,.02),u(f,1.26,.02)),e.quad(v(f),m(f),m(f+1),v(f+1)),e.quad(m(f),d(f),d(f+1),m(f+1));const l=s("nw-terrace-dining");l.table(...Z2);for(const f of[-1,1])for(const r of[-.25,.25])l.chair(.86+r,.2+f*.75,f);const i=s("nw-terrace-bistro");i.table(...J2);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const f1=29.04,yc=[1.3,2.2,4.7,5.6,6.5,7.4];function Q2(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(ko.gateway.opening[1]-.022),s=Math.cos(o),c=-t*Math.sin(o);return{a:e-.75*s,c:n-.75*c,da:s,dc:c}}function kh(t,o){if(t<-3.6&&Math.hypot(t+3.6,o-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,s,c,a)=>{const h=Math.max(n-t,0,t-s),u=Math.max(c-o,0,o-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c:s,da:c,dc:a}=Q2(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*c+(o-s)*a));return Math.hypot(t-n-h*c,o-s-h*a)<.216}if(o<0)return e(.13,8.75,-1.33,-1.125);for(const n of yc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function Ph(t,o){const e=Math.abs(o);if(t<-.56||t>.25||e<X0-.326||e>X0+.53)return!1;const n=(c,a,h,u)=>{const v=Math.max(c-t,0,t-a),m=Math.max(h-e,0,e-u);return v*v+m*m<.2*.2},s=X0+.3;return o<0?n(-.33,.048,X0-.126,s+.028)||n(-.36,-.28,X0-.05,s):n(-.317,.043,X0-.123,s+.026)||n(-.329,-.317,1.622,s+.026)||n(-.332,.036,X0-.097,s+.022)||n(-.344,-.332,1.622,s+.022)}const ca=_e(ko.lane.to,[ko.lane.to[0]-ko.lane.from[0],ko.lane.to[1]-ko.lane.from[1]]),tl=.0101,Ns=.742,Ah=(t,o)=>pt(ca,-t+tl*o,o);function Eh(t,o){if(Math.abs(t-ca.ox)>2.1||Math.abs(o-ca.oz)>2.1)return!1;const[e,n]=U0(ca,t,o),s=-e+tl*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Ih(t){const s=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],c=m=>{const d=m+.175,l=-.544+m,i=[pt(D0,l,1.775-d)];for(let f=0;f<=40;f++){const r=f*Math.PI/40;i.push(pt(D0,-3.6-d*Math.sin(r),1.775-d*Math.cos(r)))}return i.push(pt(D0,l,1.775+d)),i},a=t.painted,h=a.seed;a.seed=3170;const u=s.map(([m])=>c(m));a.horizontal(u[0],s[0][1],!1);const v=(m,d)=>{const[l,i]=u[m][d];return[l,s[m][1],i]};for(let m=0;m<u[0].length;m++){const d=(m+1)%u[0].length;for(let l=1;l<s.length;l++)a.quad(v(l-1,m),v(l-1,d),v(l,d),v(l,m))}a.seed=h,t.coir.horizontal(u[u.length-1],s[s.length-1][1])}function Th(t){const o=(e,n,s,c)=>{const a=c.map(([h,u])=>Ah(h,n*u));n<0&&a.reverse(),e.horizontal(a,s);for(let h=0;h<a.length;h++){const[u,v]=a[h],[m,d]=a[(h+1)%a.length];e.quad([u,-.012,v],[m,-.012,d],[m,s,d],[u,s,v])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,c=n?7.34:1.81,a=Ns,h=.886,u=h-.006,v=t.painted.seed;t.painted.seed=n?2800:2197,o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,c],[a,c]]),t.painted.seed=v,n?o(t.coir,e,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,c],[u,c]]):o(t.coir,e,.138,[[u,u],[s,u],[s,c],[u,c]])}}function qh(t){const[,o,e]=Gs.find(h=>h.id==="cervantes").pts,n=_e(o,[e[0]-o[0],e[1]-o[1]]),s=(h,u,v,m,d,l,i)=>{const[f,r,p,w]=Be(n,u,v,-d,-m),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(p,l),b(p,i),b(w,i)),h.quad(b(r,l),b(f,l),b(f,i),b(r,i)),h.horizontal([f,r,p,w],i)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Wo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Wo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[c,a]=pt(n,3.45,-1.385);t.coir.obox(c,a,n.ax,n.az,4.55,1.045,-.01,.138)}function _h(t){const o=new ye,e=(c,a,h,u,v,m)=>{const[d,l]=pt(ca,-(c+a)/2,(h+u)/2);o.obox(d,l,ca.ax,ca.az,a-c,u-h,v,m)};o.seed=-1,e(.768,1.205,-Ns,Ns,-.006,.0015),o.seed=0,e(.9,1.06,-Ns,Ns,.0015,.003),o.seed=1,e(.9,.914,-Ns,Ns,.003,.006),e(1.046,1.06,-Ns,Ns,.003,.006);for(let c=0;c<=49;c++){const a=(c-24.5)*.03;e(.914,1.046,Math.max(-Ns,a-.008),Math.min(Ns,a+.008),.003,.006)}const n=le({key:"elena-corner-drain",surface:`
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
}`}),s=new Ee(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Wo(t,o,e,n,s,c,a){t.horizontal(Be(o,n,s,c,a),e,!1)}function Gh(t){const{from:o,to:e}=ko.lane,n=_e(o,[e[0]-o[0],e[1]-o[1]]),s=(z,y,S,M,k,A,T)=>{const[E,G]=pt(n,(y+S)/2,(M+k)/2);z.obox(E,G,n.ax,n.az,S-y,k-M,A,T)},c=(z,y,S,[M,k,A,T],[E,G,P,I])=>{s(z,M,k,A,T,y,S),M<E&&Wo(z,n,y,M,E,A,T),G<k&&Wo(z,n,y,G,k,A,T),A<P&&Wo(z,n,y,E,G,A,P),I<T&&Wo(z,n,y,E,G,I,T)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),c(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=ko.gardenWindow,v=-1.5-u/2,m=-1.5+u/2,d=a+h;s(t.timberDark,19.675,19.715,v,m,a,d);for(let z=0;z<24;z++){const y=a+z*h/24;s(t.timberDark,19.713,19.73,v+.025,m-.025,y,y+h/24-.007),z>0&&Wo(t.timberDark,n,y,19.715,19.73,v+.025,m-.025)}s(t.painted,19.66,19.84,v-.045,m+.045,a-.075,a-.021),Wo(t.painted,n,a-.075,19.68,19.84,v-.045,m+.045),c(t.terra,a-.021,a+.005,[19.66,19.855,v-.053,m+.053],[19.66,19.84,v-.045,m+.045]);for(let z=0;z<=6;z++){const y=v+.02+z*(u-.04)/6;s(t.ironG,19.782,19.802,y-.009,y+.009,a,d)}for(const z of[a+.05,d-.055]){s(t.ironG,19.798,19.822,v,m,z,z+.023);for(const y of[v+.02,m-.02])s(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=pt(n,18.55,1.16),i=pt(n,19.55,.819),f=i[0]-l[0],r=i[1]-l[1],p=Math.hypot(f,r);t.painted.obox((l[0]+i[0])/2,(l[1]+i[1])/2,f/p,r/p,p,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(q,L,R)=>{const[D,j]=pt(n,19.952+q,L);return[D,R,j]},k=(q,L,R,D,j,C)=>{s(S,19.952+q,19.952+L,R,D,j,C),Wo(S,n,j,19.952+q,19.952+L,R,D)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(q,L,R)=>{for(let D=0;D<L.length;D++){const j=(D+1)%L.length;q.quad(L[D],L[j],R[j],R[D])}},T=new Mn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([q,L])=>new ht(0,L,q))),E=q=>{const L=T.getPoint(q),R=T.getTangent(q),D=(j,C)=>M(j,L.z-C*R.y,L.y+C*R.z);return[D(-.006,-.005),D(.006,-.005),D(.006,.005),D(-.006,.005)]};let G=E(0);S.quad(G[3],G[2],G[1],G[0]);for(let q=1;q<=54;q++){const L=E(q/54);A(S,G,L),G=L}S.quad(G[0],G[1],G[2],G[3]);const P=(q,L,R=0,D=.954)=>[M(R+q,D+q,L),M(R+q,D-q,L),M(R-q,D-q,L),M(R-q,D+q,L)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const q of[-1,1])for(const L of[-1,1])A(S,P(.007,2.069,.062*q,.954+.062*L),P(.007,2.305,.106*q,.954+.106*L));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const I=q=>{const L=([D,j])=>Array.from({length:10},(C,F)=>{const K=F*Math.PI/5;return M(D*Math.cos(K),.954-D*Math.sin(K),j)});let R=L(q[0]);for(const D of q.slice(1)){const j=L(D);A(S,R,j),R=j}S.horizontal(R.map(([D,,j])=>[D,j]),R[0][1])};I([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),I([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+i[0])/2+.15*n.cx,(l[1]+i[1])/2+.15*n.cz,f/p,r/p,p,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),c(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=f1,b=(z,y,S,M,k,A,T)=>s(z,w+y,w+S,M,k,A,T);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Wo(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Wo(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Wo(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Wo(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),c(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Wo(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Wo(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Wo(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),c(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Wo(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Wo(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=pt(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(T,E)=>{const G=S?20:1,P=(I,q)=>{const L=Math.PI*(4*I/G+q/2+.25);return x(y+.013*Math.cos(L),1.608+.013*Math.sin(L),T+(E-T)*I/G)};for(let I=0;I<G;I++)for(let q=0;q<4;q++)t.ironG.quad(P(I,q),P(I+1,q),P(I+1,q+1),P(I,q+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal(Be(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(T,E,G)=>{const P=Math.PI*T/8;return x(y+(.045+E)*Math.cos(P),G,1.59+(.069+E)*Math.sin(P))};for(let T=0;T<16;T++){for(const E of[1.598,1.618]){const G=E===1.618?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,.008,E),A(P,.008,E),A(P,-.008,E),A(G,-.008,E))}for(const E of[-.008,.008]){const G=E<0?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,E,1.618),A(P,E,1.618),A(P,E,1.598),A(G,E,1.598))}}}Ih(t),Th(t),qh(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Dh(t,o){const e=new ye,n=(a,h,u,v,m,d)=>{const[l,i]=pt(o,f1+a,(u+v)/2);e.obox(l,i,o.ax,o.az,h,v-u,m,d)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=f1+a;h>1.404&&Wo(e,o,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const v=1.4595+.486*h+.0287*u,m=(l,i,f)=>{const[r,p]=pt(o,f1+a+l*.174,1.859+i);return[r,v+f,p]},d=(l,i,f,r)=>e.quad(m(1,l,i),m(-1,l,i),m(-1,f,r),m(1,f,r));d(0,0,0,.005),d(0,.005,.0025,.0075),d(.0025,.0075,.041,.025),d(.041,.0175,0,0)}}const s=le({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${f1};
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
}`}),c=new Ee(e.build(),s);c.name="elena-grille-shutter",c.castShadow=c.receiveShadow=!0,t.add(c)}function Wh(t,o){const{from:e,to:n}=ko.lane,s=_e(e,[n[0]-e[0],n[1]-e[1]]);Dh(t,s),_h(t);const c=(y,S,M)=>{const[k,A]=pt(s,y,S);return new ht(k,M,A)},a=Zt(2461),h=new ye,u=[],v=[],m=new ht(0,1,0),d=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),T=new ht(-s.cx,0,-s.cz).cross(A).normalize(),E=A.clone().cross(T),G=(q,L,R)=>{const D=R*Math.PI/3;return q.clone().addScaledVector(T,L*Math.cos(D)).addScaledVector(E,L*Math.sin(D)).toArray()},P=y.clone().addScaledVector(A,-M*.55),I=S.clone().addScaledVector(A,k*.55);for(let q=0;q<6;q++)h.quad(G(P,M,q),G(P,M,q+1),G(I,k,q+1),G(I,k,q))},l=(y,S,M=!1)=>{d(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),T=k*2.4+a()*.5,E=new ht(Math.cos(T),a()-(M?.87:.53),Math.sin(T)).normalize(),G=new en().setFromUnitVectors(m,E);G.multiply(new en().setFromAxisAngle(m,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new go().compose(A,G,new ht(P,P,P))),v.push((M?new y0(.046,.064,.031):new y0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},i=(y,S,M)=>{const k=new Mn(y),A=6*(y.length-1),T=k.getPoints(A),E=new ht(-s.cx,0,-s.cz),G=T.map((P,I)=>{const q=k.getTangent(I/A),L=E.clone().cross(q).normalize(),R=q.clone().cross(L),D=re.lerp(S,M,I/A)*(1+.06*Math.cos(1.2*I));return Array.from({length:10},(j,C)=>{const F=C*Math.PI/5+.016*I,K=D*(1+.09*Math.cos(3*F+.13*I));return P.clone().addScaledVector(L,K*Math.cos(F)).addScaledVector(R,K*Math.sin(F)).toArray()})});for(let P=1;P<G.length;P++){const I=G[P-1],q=G[P];for(let L=0;L<10;L++)h.quad(I[L],I[(L+1)%10],q[(L+1)%10],q[L])}for(const P of[0,A]){const I=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),q=h.vertex(T[P].toArray(),I,0,0),L=G[P].map(R=>h.vertex(R,I,R[0],R[2]));for(let R=0;R<10;R++){const D=(R+1)%10;h.tri(q,L[P?R:D],L[P?D:R])}}return T},f=c(28.264,1.861,.961),r=i([c(28.205,1.83,-.012),c(28.173,1.865,.445),c(28.249,1.84,.755),f,c(28.398,1.84,1.176),c(28.47,1.79,1.36),c(28.46,1.81,1.58),c(28.41,1.84,1.74),c(28.34,1.87,1.88)],.064,.026),p=[i([f,c(28.168,1.86,1.034),c(28.13,1.87,1.163),c(27.96,1.85,1.22),c(27.648,1.82,1.407)],.044,.019),i([r[24],c(28.413,1.78,1.239),c(28.352,1.73,1.368)],.022,.006),i([r[48],c(28.23,1.86,1.93),c(28.028,1.85,2.04),c(27.94,1.82,2.18),c(27.71,1.81,2.42)],.029,.012),i([r[43],c(28.43,1.78,1.96),c(28.39,1.76,2.11),c(28.32,1.79,2.32)],.019,.005),i([r[17],c(28.253,1.78,1.04),c(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=U0(s,M.x,M.z);l(y,c(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of p)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new ht((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new ht(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=c(S,M,.15),A=c(S,M,.35+a()*.09);d(k,A,.016,.011);for(let T=0;T<11;T++){const E=T*2.4+a()*.3,G=c(S+.105*Math.cos(E),M+.15*Math.sin(E),.43+a()*.21);l(k.clone().lerp(A,.35+.065*T),G)}}for(const y of[r[13],r[16],r[36],r[47],p[0][16],p[0][21],p[0][24],p[1][12],p[2][14],p[2][22],p[3][14],p[4][10]])for(const S of[-.085,.093])w(y,new ht(.17*(a()-.5),.24*a()-.113,S));const b=new Ro;b.setAttribute("position",new Xe([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Xe([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Hr(b,o.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,v[S])});const z=new Ee(h.build(),E1(new y0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const Lh=new Set(Ln.map(t=>t.id)),jh=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),ae=(t,o,e)=>[t,o,e],fe=(t,o,e)=>new ht(t,o,e);function Rh(){const t=le({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Ws(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Cs(t,o){return es(t)>0===o?t:[...t].reverse()}function Ch(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],c=t[(e+2)%t.length],a=(s[0]-n[0])*(c[1]-s[1])-(s[1]-n[1])*(c[0]-s[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Hs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,kt(e,n));return Number.isFinite(o)?o:-1}function Lt(t,o,e,n,s,c,a,h,u,v=h){if(c<=1e-4||a<=1e-4||u<=h)return;const m=-s,d=n,l=c*.5,i=a*.5,f=(y,S)=>[o+n*y+m*S,e+s*y+d*S],r=f(-l,-i),p=f(l,-i),w=f(l,i),b=f(-l,i),x=h-v,z=(y,S)=>t.quad(ae(y[0],h,y[1]),ae(S[0],h,S[1]),ae(S[0],u,S[1]),ae(y[0],u,y[1]),0,x);z(p,r),z(w,p),z(b,w),z(r,b),t.quad(ae(r[0],u,r[1]),ae(b[0],u,b[1]),ae(w[0],u,w[1]),ae(p[0],u,p[1])),t.quad(ae(p[0],h,p[1]),ae(w[0],h,w[1]),ae(b[0],h,b[1]),ae(r[0],h,r[1]))}function $e(t,o,e,n,s,c,a=s,h=c,u=Math.min(s,a),v=t,m=t){const d=e[0]-o[0],l=e[1]-o[1],i=Math.hypot(d,l);if(i<.01||c<=s||h<=a)return;const f=d/i,p=-(l/i)*n*.5,w=f*n*.5,b=[o[0]-p,o[1]-w],x=[o[0]+p,o[1]+w],z=[e[0]-p,e[1]-w],y=[e[0]+p,e[1]+w],S=s-u,M=a-u;v.quadUV(ae(z[0],a,z[1]),ae(b[0],s,b[1]),ae(b[0],c,b[1]),ae(z[0],h,z[1]),[0,M],[i,S],[i,c-u],[0,h-u]),m.quadUV(ae(x[0],s,x[1]),ae(y[0],a,y[1]),ae(y[0],h,y[1]),ae(x[0],c,x[1]),[0,S],[i,M],[i,h-u],[0,c-u]),t.quadUV(ae(b[0],s,b[1]),ae(x[0],s,x[1]),ae(x[0],c,x[1]),ae(b[0],c,b[1]),[0,S],[n,S],[n,c-u],[0,c-u]),t.quadUV(ae(y[0],a,y[1]),ae(z[0],a,z[1]),ae(z[0],h,z[1]),ae(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(ae(b[0],c,b[1]),ae(x[0],c,x[1]),ae(y[0],h,y[1]),ae(z[0],h,z[1])),t.quad(ae(z[0],a,z[1]),ae(y[0],a,y[1]),ae(x[0],s,x[1]),ae(b[0],s,b[1]))}function so(t,o,e,n,s,c=s,a=.08){const h=e[0]-o[0],u=e[1]-o[1],v=Math.hypot(h,u);if(v<.01)return;const m=h/v,d=u/v,l=-d,i=m,f=.02,r=[o[0]-m*f,o[1]-d*f],p=[e[0]+m*f,e[1]+d*f],w=n*.5,b=n*.34,x=a*.42;Ha(t,[[ae(r[0]-l*w,s,r[1]-i*w),ae(r[0]-l*w,s+x,r[1]-i*w),ae(r[0]+l*w,s+x,r[1]+i*w),ae(r[0]+l*w,s,r[1]+i*w)],[ae(p[0]-l*w,c,p[1]-i*w),ae(p[0]-l*w,c+x,p[1]-i*w),ae(p[0]+l*w,c+x,p[1]+i*w),ae(p[0]+l*w,c,p[1]+i*w)]]),Ha(t,[[ae(r[0]-l*w,s+x,r[1]-i*w),ae(r[0]-l*b,s+a,r[1]-i*b),ae(r[0]+l*b,s+a,r[1]+i*b),ae(r[0]+l*w,s+x,r[1]+i*w)],[ae(p[0]-l*w,c+x,p[1]-i*w),ae(p[0]-l*b,c+a,p[1]-i*b),ae(p[0]+l*b,c+a,p[1]+i*b),ae(p[0]+l*w,c+x,p[1]+i*w)]])}function os(t,o,e,n,s,c=[],a=n){const h=Ws(e),u=es(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const v=u>0?h:[...h].reverse(),m=c.map(Ws).filter(i=>i.length>=3&&Math.abs(es(i))>.05).map(i=>es(i)<0?i:[...i].reverse());o.horizontal(v,s,!0,void 0,m),t.horizontal(v,n,!1,void 0,m);const d=n-a,l=(i,f)=>{const p=es(i)>0===f?i:[...i].reverse();for(let w=0;w<p.length;w++){const b=p[w],x=p[(w+1)%p.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(ae(x[0],n,x[1]),ae(b[0],n,b[1]),ae(b[0],s,b[1]),ae(x[0],s,x[1]),0,d)}};l(v,!0);for(const i of m)l(i,!1)}function Fh(t,o,e,n,s=[]){const c=Ws(e);if(c.length<3||Math.abs(es(c))<.25)return;const a=Cs(c,!0),h=s.map(Ws).filter(u=>u.length>=3&&Math.abs(es(u))>.1).map(u=>Cs(u,!1));for(let u=0;u<a.length;u++){const v=a[u],m=a[(u+1)%a.length],d=m[0]-v[0],l=m[1]-v[1],i=Math.hypot(d,l);if(i<.1)continue;const f=l/i,r=-d/i,p=(v[0]+m[0])*.5+f*.06,w=(v[1]+m[1])*.5+r*.06;Lt(o,p,w,d/i,l/i,i+.16,.24,n-.06,n+.14)}if(h.length===0&&Ch(a)){const[u,v]=la(a),m=n+.12,d=n+.72,l=a.map(([f,r])=>[yt(f,u,.34),yt(r,v,.34)]),i=a.map(([f,r])=>{const p=f-u,w=r-v,b=Math.hypot(p,w)||1;return[f+p/b*.14,r+w/b*.14]});for(let f=0;f<a.length;f++){const r=(f+1)%a.length;t.quad(ae(i[r][0],m,i[r][1]),ae(i[f][0],m,i[f][1]),ae(l[f][0],d,l[f][1]),ae(l[r][0],d,l[r][1]))}t.horizontal(l,d,!0)}else os(t,t,a,n+.02,n+.24,h)}function ji(t,o,e,n,s,c,a,h,u,v,m,d=!0){const l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);Lt(l,e+a*.02,n+h*.02,s,c,v,.04,u+.04,u+m-.04),Lt(i,e+a*.032,n+h*.032,s,c,v+.06,.05,u,u+.05),Lt(i,e+a*.032,n+h*.032,s,c,v+.06,.05,u+m-.05,u+m);for(const r of[-.5,0,.5])Lt(i,e+s*(r*v)+a*.035,n+c*(r*v)+h*.035,s,c,.045,.05,u+.04,u+m-.04);if(Lt(f,e+a*.055,n+h*.055,s,c,v+.14,.11,u-.05,u+.01),d){const r=v*.44;for(const p of[-1,1]){const w=p*(v*.5+r*.5+.03);Lt(i,e+s*w+a*.04,n+c*w+h*.04,s,c,r,.04,u+.02,u+m-.02)}}}function ra(t,o,e,n,s,c,a,h,u,v,m,d,l=.035){Lt(e(t),n+h*(l*.5),s+u*(l*.5),c,a,m+.05,l,v-d*.5-.025,v+d*.5+.025),Lt(e(o),n+h*(l+.012),s+u*(l+.012),c,a,m,.024,v-d*.5,v+d*.5)}function zo(t,o,e,n,s,c,a=s,h=c){const u=e[0]-o[0],v=e[1]-o[1],m=Math.hypot(u,v);if(m<.16)return;const d=c-.08,l=h-.08;if(d<=s+.05||l<=a+.05)return;const i=Math.min(.06,m*.15),f=u/m,r=v/m,p=[o[0]+f*i,o[1]+r*i],w=[e[0]-f*i,e[1]-r*i],b=Math.max(.02,n-.22);$e(t,p,w,b,s,d,a,l)}function Ri(t,o){const e=Ws(t),n=Math.abs(es(e));if(e.length<3||n<1)return null;const s=Cs(e,!0),c=s.length,a=[];for(let u=0;u<c;u++){const v=s[(u-1+c)%c],m=s[u],d=s[(u+1)%c],l=m[0]-v[0],i=m[1]-v[1],f=Math.hypot(l,i),r=d[0]-m[0],p=d[1]-m[1],w=Math.hypot(r,p);if(f<1e-4||w<1e-4)return null;const b=-i/f,x=l/f,z=-p/w,y=r/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([m[0]+b*o,m[1]+x*o]);else{const A=S/k,T=M/k,E=A*b+T*x,G=So(o/Math.max(.35,E),o*.5,o*2.4);a.push([m[0]+A*G,m[1]+T*G])}}if(es(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!io(u[0],u[1],s))return null;return a}function ia(t,o,e,n,s=.14){const c=n-.08;if(c<=e+.1)return;const a=Ri(o,s)??Ri(o,s*.65);if(a){os(t,t,a,e,c);return}const h=Cs(Ws(o),!0);for(let u=0;u<h.length;u++){const v=h[u],m=h[(u+1)%h.length],d=m[0]-v[0],l=m[1]-v[1],i=Math.hypot(d,l);if(i<.6)continue;const f=-l/i,r=d/i,p=d/i,w=l/i,b=[v[0]+p*.2+f*s,v[1]+w*.2+r*s],x=[m[0]-p*.2+f*s,m[1]-w*.2+r*s];io((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&$e(t,b,x,.04,e,c)}}function Nh(t,o,e,n,s,c,a,h){const u=Math.hypot(n,s)||1,v=n/u,d=s/u,l=-v,i=a*.5,f=h*.5,r=ae(o-d*i,c-f,e-l*i),p=ae(o+d*i,c-f,e+l*i),w=ae(o+d*i,c+f,e+l*i),b=ae(o-d*i,c+f,e-l*i);t.quadUV(r,p,w,b,[0,0],[1,0],[1,1],[0,1])}function yn(t,o,e,n,s,c,a,h,u,v,m=.024,d,l=.025){const i=Math.hypot(c,a)||1,f=c/i,r=a/i,p=r,w=-f;if(d){const b=Math.max(.014,m-.004);Lt(o(d),n+f*(b*.5+.002),s+r*(b*.5+.002),p,w,u+l*2,b,h-v*.5-l,h+v*.5+l)}Nh(o(t.sign(e)),n+f*m,s+r*m,f,r,h,u,v)}function Bh(t,o,e,n,s,c,a){const h=Math.hypot(s,c)||1,u=s/h,v=c/h,m=-v,d=u,l=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const r of[-.72,.72]){const p=e+m*r,w=n+d*r;Lt(l,p+u*.2,w+v*.2,m,d,.055,.06,a-.06,a+.44),Lt(l,p-u*.22,w-v*.22,m,d,.055,.06,a-.06,a+.44),Lt(l,p-u*.01,w-v*.01,m,d,.05,.48,a+.41,a+.46),Lt(l,p+u*.02,w+v*.02,m,d,.045,.42,a+.61,a+.65),Lt(l,p+u*.2,w+v*.2,m,d,.045,.045,a+.44,a+.63),a0(l,fe(p-u*.22,a+.42,w-v*.22),fe(p-u*.31,a+.86,w-v*.31),.022,.018,6)}Lt(l,e,n,m,d,f-.16,.04,a+.38,a+.42);for(const r of[.18,.06,-.06,-.18])Lt(i,e+u*r,n+v*r,m,d,f,.085,a+.44,a+.475);for(const[r,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])Lt(i,e+u*r,n+v*r,m,d,f,.045,a+p-.04,a+p+.04)}function Ci(t,o,e,n,s,c,a=1.36,h=1.02,u=1.32){const v=o(t.greyBin),m=o(t.base.ironBlack),d=o(t.base.steel),l=kt(e,n),i=-c,f=s,r=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+s*b+i*x,y=n+c*b+f*x;Lt(m,z,y,s,c,.18,.08,l-.01,l+r*2)}const p=l+r*1.8,w=l+u-.14;Lt(v,e,n,s,c,a,h,p,w,l),Lt(v,e,n,s,c,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])Lt(v,e+s*b,n+c*b,s,c,.06,h+.05,p+.08,w-.08,l);Lt(m,e,n,s,c,a+.04,h+.04,w+.02,w+.12),Lt(m,e,n,s,c,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])Lt(d,e+s*(b*(a*.5+.05)),n+c*(b*(a*.5+.05)),s,c,.08,.08,w-.24,w-.16)}function Vh(t,o,e,n,s,c,a,h,u,v,m){const d=o(t.plaster),l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),r=v*.5,p=u+m-r,w=10;for(let x=0;x<w;x++){const z=-r+v*x/w,y=-r+v*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,r*r-S*S)),k=y-z+.004;Lt(l,e+s*S+a*.02,n+c*S+h*.02,s,c,k,.04,u+.03,p+M);const A=r+.07,T=Math.sqrt(Math.max(0,A*A-S*S));Lt(d,e+s*S+a*.04,n+c*S+h*.04,s,c,k+.01,.06,p+M,p+T)}Lt(d,e+a*.06,n+h*.06,s,c,v+.2,.12,u-.07,u+.02);for(const x of[-1,1])Lt(i,e+s*(x*(r+.02))+a*.03,n+c*(x*(r+.02))+h*.03,s,c,.05,.05,u,p);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*r,y=p+Math.sqrt(Math.max(0,r*r-z*z))-.02;a0(f,fe(e+s*z+a*b,u+.01,n+c*z+h*b),fe(e+s*z+a*b,y,n+c*z+h*b),.012,.012,6)}for(const x of[u+.35,p])a0(f,fe(e-s*r+a*b,x,n-c*r+h*b),fe(e+s*r+a*b,x,n+c*r+h*b),.012,.012,6)}function Pa(t,o,e,n,s,c,a,h,u,v,m,d=.22){const l=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),r=o(t.base.timberDark),p=v*.5,w=Math.min(p,m*d),b=u+m-w,x=10;for(let z=0;z<x;z++){const y=-p+v*z/x,S=-p+v*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/p,T=b+w*Math.sqrt(Math.max(0,1-A*A));Lt(f,e+s*M+a*.018,n+c*M+h*.018,s,c,k,.036,u+.02,T),Lt(i,e+s*M+a*.032,n+c*M+h*.032,s,c,k,.022,u+.05,T-.03);const E=p+.08,G=M/E,P=b+(w+.08)*Math.sqrt(Math.max(0,1-G*G));Lt(l,e+s*M+a*.048,n+c*M+h*.048,s,c,k+.012,.08,T,P)}for(const z of[-1,1])Lt(l,e+s*(z*(p+.045))+a*.042,n+c*(z*(p+.045))+h*.042,s,c,.09,.075,u,b+.02),Lt(r,e+s*(z*(p-.02))+a*.038,n+c*(z*(p-.02))+h*.038,s,c,.036,.035,u+.03,b);Lt(r,e+a*.04,n+h*.04,s,c,.036,.035,u+.03,u+m-.04),Lt(l,e+a*.06,n+h*.06,s,c,v+.2,.12,u-.055,u+.015),Lt(f,e+a*.04,n+h*.04,s,c,v+.14,.04,u-.075,u-.055)}function $h(t,o,e){const n=o(t.plaster),s=o(t.base.ironBlack),c=o(t.base.steel),[a,h]=ss.wall.points,u=Ms(ss.wall.top),v=.26,m=Math.max(1,Math.round(m2/12));for(let r=0;r<m;r++){const p=r/m,w=(r+1)/m,b=[yt(a[0],h[0],p),yt(a[1],h[1],p)],x=[yt(a[0],h[0],w),yt(a[1],h[1],w)],z=kt(b[0],b[1]),y=kt(x[0],x[1]),S=Math.min(z,y);$e(e,b,x,v,z-.3,u,y-.3,u,S),so(e,b,x,v+.08,u,u,.09),zo(n,b,x,v,z-.3,u,y-.3,u)}const d=gs.ax,l=gs.az,i=-gs.cx,f=-gs.cz;for(const r of[-2.5,-3.25,-4,-4.75,-5.5]){const[p,w]=vo(r,v*.5),x=kt(p,w)+.16,z=.24;Lt(e,p+i*.01,w+f*.01,d,l,z+.07,.03,x-.035,x+z+.035),Lt(s,p+i*.022,w+f*.022,d,l,z,.024,x,x+z);for(const y of[.33,.67])Lt(c,p+i*.034,w+f*.034,d,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function Uh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=ss.gatehouse.ring,[a,h]=la(c),u=kt(a,h),v=Hs(c),m=u+ss.gatehouse.height;os(e,e,c,v-.3,m,[],u),ia(n,c,v-.3,m,.14);const d=Cs(Ws(c),!0);for(let l=0;l<d.length;l++){const i=d[l],f=d[(l+1)%d.length],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=p/w,x=-r/w;Lt(s,(i[0]+f[0])*.5+b*.05,(i[1]+f[1])*.5+x*.05,r/w,p/w,w+.16,.16,m-.14,m-.03),so(e,i,f,.3,m,m,.1)}for(const l of ys.windows){const i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=yt(i[0],f[0],l.along),M=yt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),Vh(t,o,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=ys.plaque,i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=yt(i[0],f[0],l.along),M=yt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),ra(t.base.ceramicWhite,t.base.ceramicBlue,o,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of ys.wings){const i=l.from,f=l.to,r=kt(i[0],i[1]),p=kt(f[0],f[1]);$e(e,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1],Math.min(r,p)),so(e,i,f,l.thickness+.06,r+l.heights[0],p+l.heights[1],.07),zo(n,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1])}{const[l,i]=ys.plinth.at,[f,r]=ys.plinth.face,p=Math.hypot(f,r)||1,w=f/p,b=r/p,x=-b,z=w,y=kt(l,i),S=ys.plinth.width,M=ys.plinth.height,k=ys.plinth.depth;Lt(e,l,i,x,z,S,k,y-.3,y+M,y),Lt(n,l,i,x,z,S-.16,k-.16,y-.3,y+M-.06,y),Lt(e,l,i,x,z,S+.08,k+.08,y+M,y+M+.06,y),yn(t,o,"picasso",l+w*(k*.5),i+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=ys.pillar,[i,f]=[-111.8,-64.1],[r,p]=l.face,w=Math.hypot(r,p)||1,b=r/w,x=p/w,z=-x,y=b,S=kt(i,f)+.22,M=.38,k=1.55;Lt(n,i,f,z,y,M,M,S-.5,S+k,S),Lt(n,i,f,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=i+b*(M*.5),T=f+x*(M*.5);ra(t.base.ironBlack,t.base.ceramicWhite,o,A,T,z,y,b,x,S+k*.68,M*.72,.22,.018),ra(t.base.ceramicWhite,t.disabledBlue,o,A,T,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<l.length;G++){const P=l[G],I=l[G+1],q=kt(P[0],P[1]),L=kt(I[0],I[1]),R=q+2.05,D=L+2.05;$e(e,P,I,.26,q-.35,R,L-.35,D,Math.min(q,L)),so(e,P,I,.32,R,D,.07),zo(n,P,I,.26,q-.35,R,L-.35,D)}const i=ys.juanGrisMouth,[f,r]=i.plaque.face,p=-r,w=f,[b,x]=i.plaque.at,z=kt(b,x);yn(t,o,"juangris",b+f*.13,x+r*.13,f,r,z+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=i.planter.at,M=kt(y,S);Lt(e,y,S,p,w,i.planter.width,i.planter.depth,M-.25,M+i.planter.height,M),Lt(o(t.base.soil),y,S,p,w,i.planter.width-.14,i.planter.depth-.14,M+i.planter.height-.04,M+i.planter.height+.02);const[k,A]=i.cctv.at,T=kt(k,A),E=o(t.base.steel);a0(E,fe(k,T-.2,A),fe(k,T+i.cctv.poleHeight+.6,A),.025,.022,8),Lt(o(t.base.painted),k+f*.1,A+r*.1,p,w,.14,.16,T+i.cctv.poleHeight+.48,T+i.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],r=.918,p=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(at,gt)=>[f[0]+r*at+w*gt,f[1]+p*at+b*gt],S=y(4,4.4),M=y(30.5,4.4),k=kt(S[0],S[1]),A=kt(M[0],M[1]);$e(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),so(e,S,M,.32,k+1.25,A+1.25,.06),zo(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const T=y(17.5,11.05),E=kt(T[0],T[1]),G=24,P=8.5,I=7.4;Lt(e,T[0],T[1],r,p,G,P,E-1,E+I,E),Lt(n,T[0],T[1],r,p,G-.32,P-.32,E-1,E+I-.1,E);const q=y(17.5-G*.5,6.8),L=y(17.5+G*.5,6.8),R=y(17.5-G*.5,15.3),D=y(17.5+G*.5,15.3),j=E+I+.42;for(const[at,gt]of[[q,L],[L,D],[D,R],[R,q]])$e(e,at,gt,.3,E+I-.05,j),so(e,at,gt,.38,j,j,.07);const C=y(25.2,11.4),F=I+1.35;Lt(e,C[0],C[1],r,p,7.2,7.6,E+I-.2,E+F,E),Lt(e,C[0],C[1],r,p,7.46,7.86,E+F,E+F+.08,E);const K=y(22.6,6.8),ot=kt(K[0],K[1]);Lt(l,K[0]+x*.03,K[1]+z*.03,r,p,2.35,.08,ot-.05,ot+2.55),Lt(e,K[0]+x*.08,K[1]+z*.08,r,p,2.65,.14,ot+2.55,ot+2.75),Lt(l,K[0]+x*.03,K[1]+z*.03,r,p,1.85,.08,ot+3.45,ot+5.75),Lt(i,K[0]+x*.05,K[1]+z*.05,r,p,1.68,.04,ot+3.5,ot+5.68),Lt(e,K[0]+x*.34,K[1]+z*.34,r,p,2.25,.68,ot+3.28,ot+3.45);const X=[K[0]-r*1.05+x*.62,K[1]-p*1.05+z*.62],it=[K[0]+r*1.05+x*.62,K[1]+p*1.05+z*.62];a0(l,fe(X[0],ot+4.42,X[1]),fe(it[0],ot+4.42,it[1]),.022,.022,6);for(let at=0;at<=6;at++){const gt=at/6,Gt=yt(X[0],it[0],gt),Ot=yt(X[1],it[1],gt);a0(l,fe(Gt,ot+3.45,Ot),fe(Gt,ot+4.42,Ot),.012,.012,5)}for(const at of[10.5,16.5]){const gt=y(at,6.8);Pa(t,o,gt[0],gt[1],r,p,x,z,E+4.15,1.25,1.35,.16)}}}function Oh(t,o,e){const n=o(t.plaster),s=o(t.binDado),c=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),u=o(t.base.ironBlack),v=o(t.base.steel),m=o(t.base.lifeRing),d=o(t.base.glass),l=o(t.base.painted),i=yo.binYard,f=i.front[0],r=i.front[1],p=i.northEnd[1],w=i.southEnd[1],b=i.roadFace[0],x=i.roadFace[1],z=kt((f[0]+r[0])*.5,(f[1]+r[1])*.5),y=z+2.65,S=i.thickness;os(c,c,[f,r,p,b,x],z-.3,z+.02,[],z);{const[A,T]=vo(-11,-1.6),[E,G]=vo(-3,-1.6);$e(u,[A,T],[E,G],.12,z-.02,z+.03)}const k=(A,T,E)=>{const G=Math.hypot(T[0]-A[0],T[1]-A[1])||1;return[A[0]+(T[0]-A[0])*E/G,A[1]+(T[1]-A[1])*E/G]};{const A=Math.hypot(r[0]-f[0],r[1]-f[1]),T=(r[0]-f[0])/A,E=(r[1]-f[1])/A,G=E,P=-T,I=i.doorway.at-i.doorway.width*.5,q=i.doorway.at+i.doorway.width*.5,L=z+i.doorway.height,R=k(f,r,I),D=k(f,r,q);$e(e,f,R,S,z-.3,y,z-.3,y,z,e,s),$e(e,D,r,S,z-.3,y,z-.3,y,z,e,s),$e(e,R,D,S,L,y,L,y,z,e,s),so(e,f,r,S+.06,y,y,.07),zo(n,f,R,S,z-.3,y),zo(n,D,r,S,z-.3,y),zo(n,R,D,S,L,y);const j=k(f,r,i.doorway.at);Lt(u,j[0],j[1],T,E,i.doorway.width,.08,z-.05,L);for(const F of[-1,1]){const K=F*(i.doorway.width*.25);Lt(a,j[0]+T*K+G*.03,j[1]+E*K+P*.03,T,E,i.doorway.width*.48,.05,z+.02,L-.02),Lt(v,j[0]+T*(F*.08)+G*.065,j[1]+E*(F*.08)+P*.065,T,E,.025,.035,z+.95,z+1.15)}const C=(F,K)=>{const[ot,X]=k(f,r,F);return[ot+G*(S*.5),X+P*(S*.5),z+K]};{const[F,K,ot]=C(5.5,1.93);yn(t,o,"rubbish",F,K,G,P,ot,.72,.92,.026,t.base.steel,.018)}{const[F,K,ot]=C(7.6,1.69);yn(t,o,"moto-p",F,K,G,P,ot,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,K,ot]=C(8.9,1.28);Lt(m,F+G*.09,K+P*.09,T,E,.37,.18,ot-.38,ot+.38),Lt(d,F+G*.185,K+P*.185,T,E,.16,.02,ot+.04,ot+.24);const[X,it,at]=C(8.95,2.06);yn(t,o,"extintor",X,it,G,P,at,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[K,ot]=k(f,r,F),X=kt(K,ot),it=.76,at=.16,gt=K+G*(S*.5),Gt=ot+P*(S*.5);Lt(u,gt+G*.009,Gt+P*.009,T,E,it,.02,X+.005,X+at),Lt(e,gt+G*.02,Gt+P*.02,T,E,it+.16,.032,X+at,X+at+.04);for(const Ot of[-1,1])Lt(e,gt+T*(Ot*(it*.5+.045))+G*.02,Gt+E*(Ot*(it*.5+.045))+P*.02,T,E,.09,.032,X-.02,X+at+.04)}{const[F,K,ot]=C(3.24,1.97);Lt(l,F+G*.06,K+P*.06,T,E,.3,.12,ot-.23,ot+.23),Lt(m,F+G*.115,K+P*.115,T,E,.2,.02,ot-.15,ot+.15)}{const[F,K]=k(f,r,9.1);Lt(e,F+G*(S*.5+.25),K+P*(S*.5+.25),T,E,1,.5,z-.25,z+.45,z),Lt(o(t.base.soil),F+G*(S*.5+.25),K+P*(S*.5+.25),T,E,.86,.36,z+.41,z+.46)}}{const A=Math.min(kt(r[0],r[1]),kt(p[0],p[1]));$e(e,r,p,S,A-.3,y,A-.3,y,z,e,s),so(e,r,p,S+.06,y,y,.07),zo(n,r,p,S,A-.3,y)}{const A=kt(f[0],f[1]),T=kt(w[0],w[1]);$e(e,f,w,S,A-.3,y,T-.3,y,z,s,e),so(e,f,w,S+.06,y,y,.07),zo(n,f,w,S,A-.3,y,T-.3,y)}{const A=b[0]-p[0],T=b[1]-p[1],E=Math.hypot(A,T),G=A/E,P=T/E,I=-P,q=G,L=[p[0]+I*.16,p[1]+q*.16],R=[b[0]+I*.16,b[1]+q*.16];$e(s,L,R,.06,z-.05,Math.min(y,Ms(ss.wall.top)),z-.05,Math.min(y,Ms(ss.wall.top)),z,s,s);const[D,j]=vo(-.75,-.2);ra(t.base.ironBlack,t.base.ceramicWhite,o,D,j,G,P,I,q,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),T=(x[0]-b[0])/A,E=(x[1]-b[1])/A,G=E,P=-T,I=Math.min(kt(b[0],b[1]),kt(x[0],x[1])),q=i.streetDoor,L=Math.max(.02,q.at-q.width*.5),R=Math.min(A-.02,q.at+q.width*.5),D=k(b,x,L),j=k(b,x,R),C=I+q.height;L>.05&&($e(e,b,D,S,I-.3,y,I-.3,y,z,e,s),zo(n,b,D,S,I-.3,y)),A-R>.05&&($e(e,j,x,S,I-.3,y,I-.3,y,z,e,s),zo(n,j,x,S,I-.3,y)),$e(e,D,j,S,C,y,C,y,z,e,s),so(e,b,x,S+.06,y,y,.07),zo(n,D,j,S,C,y);const F=k(b,x,q.at);Lt(u,F[0],F[1],T,E,q.width,.08,I-.05,C),Lt(a,F[0]+G*(S*.5+.04),F[1]+P*(S*.5+.04),T,E,q.width+.1,.06,I+.02,C+.02);for(let it=-3;it<=3;it++){const at=it*(q.width/7);Lt(h,F[0]+T*at+G*(S*.5+.075),F[1]+E*at+P*(S*.5+.075),T,E,.03,.018,I+.04,C)}const K=[b[0]-T*1.65+G*(S*.5+.09),b[1]-E*1.65+P*(S*.5+.09)],ot=[x[0]-T*.35+G*(S*.5+.09),x[1]-E*.35+P*(S*.5+.09)];$e(u,K,ot,.14,C+.02,C+.14);for(const it of[-.52,.52])Lt(v,F[0]+T*it+G*(S*.5+.08),F[1]+E*it+P*(S*.5+.08),T,E,.09,.08,C-.04,C+.09);const X=k(b,x,1.9);Lt(l,X[0]+G*(S*.5+.04),X[1]+P*(S*.5+.04),T,E,.14,.08,I+1.15,I+1.38),Lt(u,X[0]+G*(S*.5+.07),X[1]+P*(S*.5+.07),T,E,.16,.14,I+2.38,I+2.52)}{const A=f,T=[-41.6,30.35],E=kt(A[0],A[1]),G=kt(T[0],T[1]),P=2.05,I=1.55;$e(e,A,T,.24,E-.3,E+P,G-.3,G+I,Math.min(E,G)),so(e,A,T,.3,E+P,G+I,.07),zo(n,A,T,.24,E-.3,E+P,G-.3,G+I);const q=T[0]-A[0],L=T[1]-A[1],R=Math.hypot(q,L),D=q/R,j=L/R,C=-j,F=D,K=o(t.base.pot),ot=o(t.base.soil),X=o(t.leaf);X.seed=.65;for(let it=0;it<5;it++){const at=.14+it*.18,gt=yt(A[0],T[0],at)+C*.2,Gt=yt(A[1],T[1],at)+F*.2,jt=kt(gt,Gt)+1.05+it%2*.26;Lt(K,gt,Gt,D,j,.2,.16,jt-.16,jt-.04),Lt(K,gt,Gt,D,j,.26,.2,jt-.04,jt+.06),Lt(ot,gt,Gt,D,j,.21,.15,jt+.04,jt+.08),Lt(X,gt+C*.02,Gt+F*.02,D,j,.24,.18,jt+.07,jt+.24)}}}function Hh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),u=o(t.greyBin),v=o(t.base.steel),m=o(t.base.timberDark),d=o(t.base.timberBench),l=o(t.base.painted),i=yo.recess.points,f=Ms(yo.recess.top);for(let r=0;r+1<i.length;r++){const p=i[r],w=i[r+1],b=kt(p[0],p[1]),x=kt(w[0],w[1]);$e(e,p,w,yo.recess.thickness,b-.3,f,x-.3,f,Math.min(b,x)),so(e,p,w,yo.recess.thickness+.06,f,f,.07),zo(n,p,w,yo.recess.thickness,b-.3,f,x-.3,f)}{const r=i[0],p=i[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[r[0]+z*.65+S*.34,r[1]+y*.65+M*.34],A=[p[0]-z*.75+S*.34,p[1]-y*.75+M*.34],T=kt(k[0],k[1])+.12,E=kt(A[0],A[1])+.12,G=.44;$e(e,k,A,.42,T-.3,T+G,E-.3,E+G,Math.min(T,E)),so(e,k,A,.5,T+G,E+G,.07),zo(n,k,A,.42,T-.3,T+G,E-.3,E+G);for(const P of[.16,.22]){const I=r[0]+z*.155+S*P,q=r[1]+y*.155+M*P;a0(l,fe(I,T-.1,q),fe(I,f-.04,q),.02,.02,8)}}{const r=yo.buildings[0],p=r.ring,w=Ms(r.top),b=Hs(p),[x,z]=la(p),y=kt(x,z)+.12;os(n,n,p,b-.3,w,[],y);const S=Cs(Ws(p),!0),M=S.map(([at,gt])=>{const Gt=at-x,Ot=gt-z,jt=Math.hypot(Gt,Ot)||1;return[at+Gt/jt*.18,gt+Ot/jt*.18]}),k=S.map(([at,gt])=>[yt(at,x,.32),yt(gt,z,.32)]);os(s,s,M,w-.06,w+.05);for(let at=0;at<M.length;at++){const gt=(at+1)%M.length;s.quad(ae(M[gt][0],w+.05,M[gt][1]),ae(M[at][0],w+.05,M[at][1]),ae(k[at][0],w+.24,k[at][1]),ae(k[gt][0],w+.24,k[gt][1]))}s.horizontal(k,w+.24,!0);const A=p[3],T=p[2],E=T[0]-A[0],G=T[1]-A[1],P=Math.hypot(E,G),I=E/P,q=G/P,L=q,R=-I,D=Math.min(kt(A[0],A[1]),kt(T[0],T[1]))+.12,j=(at,gt,Gt,Ot)=>{const jt=A[0]+I*at,Jt=A[1]+q*at,o0=Math.min(D+Gt,w-.16);Lt(a,jt+L*.02,Jt+R*.02,I,q,gt+.08,.05,D,o0+.04,D),Lt(c,jt+L*.036,Jt+R*.036,I,q,gt,.04,D+.02,o0,D),Ot&&Lt(a,jt+L*.058,Jt+R*.058,I,q,.03,.02,D+.02,o0),ra(t.base.ironBlack,t.yellowBin,o,jt+I*(gt*.26)+L*.055,Jt+q*(gt*.26)+R*.055,I,q,L,R,(D+o0)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const C=p[0],F=p[1],K=1.15,ot=8,X=[.06,.35,.65,.94],it=[];for(const at of X){const gt=[yt(A[0],T[0],at),yt(A[1],T[1],at)],Gt=[yt(C[0],F[0],at),yt(C[1],F[1],at)],Ot=[];for(let jt=0;jt<=ot;jt++){const Jt=jt/ot,o0=w+.1+Math.sin(Jt*Math.PI)*K;Ot.push(fe(yt(gt[0],Gt[0],Jt),o0,yt(gt[1],Gt[1],Jt)))}it.push(Ot);for(let jt=0;jt<ot;jt++)a0(h,Ot[jt],Ot[jt+1],.018,.018,6)}for(let at=1;at<ot;at++)for(let gt=0;gt+1<it.length;gt++)a0(h,it[gt][at],it[gt+1][at],.01,.01,5)}{const[r,p]=yo.serviceGate.points,w=Math.min(kt(r[0],r[1]),kt(p[0],p[1]))+.12,b=w+yo.serviceGate.height,x=p[0]-r[0],z=p[1]-r[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=(r[0]+p[0])*.5,E=(r[1]+p[1])*.5;Lt(u,T,E,S,M,y,.08,w-.2,b),Lt(a,T+k*.045,E+A*.045,S,M,.035,.025,w,b),Lt(v,T+k*.045,E+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const r=yo.buildings[1],p=r.ring,w=Ms(r.top),b=Hs(p),[x,z]=la(p),y=kt(x,z)+.12;os(n,n,p,b-.3,w,[],y);const S=Cs(Ws(p),!0);for(let D=0;D<S.length;D++)so(n,S[D],S[(D+1)%S.length],.24,w,w,.06);const M=p[3],k=p[2],A=k[0]-M[0],T=k[1]-M[1],E=Math.hypot(A,T),G=A/E,P=T/E,I=P,q=-G,L=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;Lt(a,L+I*.02,R+q*.02,G,P,.86,.04,y+.4,w-.25),Lt(u,L+I*.036,R+q*.036,G,P,.78,.03,y+.44,w-.29)}{const[r,p]=yo.slattedGate.points,w=kt(r[0],r[1]),b=kt(p[0],p[1]),x=yo.slattedGate.height,z=p[0]-r[0],y=p[1]-r[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,T=-M;$e(m,r,p,.08,w-.3,w+x,b-.3,b+x);const E=4;for(let P=0;P<=E;P++){const I=P/E,q=yt(r[0],p[0],I),L=yt(r[1],p[1],I),R=yt(w,b,I);Lt(a,q,L,M,k,.09,.14,R-.3,R+x+.04)}const G=15;for(let P=0;P<G;P++){const I=.12+P/G*(x-.2),q=[r[0]+A*.055,r[1]+T*.055],L=[p[0]+A*.055,p[1]+T*.055];$e(d,q,L,.03,w+I,w+I+.09,b+I,b+I+.09)}}}function Yh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),u=o(t.base.ironBlack),v=o(t.base.ironGreen),m=o(t.base.steel),d=o(t.base.glass),l=o(t.base.timberDark),i=o(t.breezeBlock),f=Vr.buildings,r=y=>f.find(S=>S.id===y),p=yo.hotelWing.ring,w=Ms(yo.hotelWing.top),b=Hs(p);os(e,s,p,b-.35,w,[],b),ia(n,p,b-.35,w,.14);{const y=p[2],S=p[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),T=M/A,E=k/A,G=-E,P=T;Lt(c,(y[0]+S[0])*.5+G*.08,(y[1]+S[1])*.5+P*.08,T,E,A+.2,.24,w-.14,w+.08);{const R=[y[0]+T*6+G*.14,y[1]+E*6+P*.14],D=[y[0]+T*27+G*.14,y[1]+E*27+P*.14],j=kt(R[0],R[1]),C=kt(D[0],D[1]);$e(a,R,D,.26,j-.3,j+.72,C-.3,C+.72,Math.min(j,C)),so(h,R,D,.32,j+.72,C+.72,.05)}const I=Vc.features.find(R=>R.id==="picasso-stone-plinth");if(I){const[R,D]=I.points,j=kt(R[0],R[1]),C=kt(D[0],D[1]);$e(a,R,D,.24,j-.3,j+I.height,C-.3,C+I.height,Math.min(j,C)),so(h,R,D,.3,j+I.height,C+I.height,.05)}{const R=Vc.ramp.ring,D=Hs(R),j=D+Vc.ramp.rise,C=R[0],F=R[1],K=R[3],ot=4;for(let at=0;at<ot;at++){const gt=at/ot,Gt=(at+1)/ot,Ot=yt(D+.16,j,Gt),jt=[yt(C[0],F[0],gt),yt(C[1],F[1],gt)],Jt=[yt(C[0],F[0],Gt),yt(C[1],F[1],Gt)],o0=[yt(K[0],R[2][0],Gt),yt(K[1],R[2][1],Gt)],l0=[yt(K[0],R[2][0],gt),yt(K[1],R[2][1],gt)];Yo(h,[ae(jt[0],Ot,jt[1]),ae(l0[0],Ot,l0[1]),ae(o0[0],Ot,o0[1]),ae(Jt[0],Ot,Jt[1])],0,D-.25)}const X=fe(C[0],D+.96,C[1]),it=fe(F[0],j+.96,F[1]);a0(u,X,it,.02,.02,8),a0(u,fe(C[0],D+.52,C[1]),fe(F[0],j+.52,F[1]),.014,.014,6);for(let at=0;at<=3;at++){const gt=at/3,Gt=yt(C[0],F[0],gt),Ot=yt(C[1],F[1],gt),jt=yt(D,j,gt);a0(u,fe(Gt,jt-.1,Ot),fe(Gt,jt+.96,Ot),.018,.018,6)}}const q=P,L=-G;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=y[0]+T*R,j=y[1]+E*R,C=w-1.06,F=1.65,K=1.1,ot=F*.5,X=K*.5;Lt(e,D+G*.032,j+P*.032,T,E,F+.14,.06,C+X,C+X+.055),Lt(e,D+G*.032,j+P*.032,T,E,F+.14,.06,C-X-.055,C-X);for(const gt of[-1,1])Lt(e,D+T*(gt*(ot+.035))+G*.032,j+E*(gt*(ot+.035))+P*.032,T,E,.07,.06,C-X,C+X);const it=D+G*.024,at=j+P*.024;i.quadUV(ae(it-q*ot,C-X,at-L*ot),ae(it+q*ot,C-X,at+L*ot),ae(it+q*ot,C+X,at+L*ot),ae(it-q*ot,C+X,at-L*ot),[0,0],[F,0],[F,K],[0,K])}{const j=kt(-18.6,36.2),C=5.25;Lt(h,-18.6,36.2,T,E,.34,.34,j-.2,j+.18),a0(v,fe(-18.6,j+.14,36.2),fe(-18.6,j+1.4,36.2),.07,.056,8),a0(m,fe(-18.6,j+1.38,36.2),fe(-18.6,j+C,36.2),.054,.038,8);const F=fe(-18.6+G*.85,j+C+.24,36.2+P*.85);a0(m,fe(-18.6,j+C-.06,36.2),F,.024,.018,6),Lt(u,F.x+G*.14,F.z+P*.14,T,E,.22,.36,F.y-.04,F.y+.06),Lt(o(t.base.ceramicWhite),F.x+G*.14,F.z+P*.14,T,E,.16,.26,F.y-.06,F.y-.035)}}const x=r("6465301UF1366N_part2");if(x){const y=x.ring,S=Hs(y),M=Ms(3.15);os(e,e,y,S-.35,M,[],S),ia(n,y,S-.35,M,.14);const k=Cs(Ws(y),!0),[A,T]=la(k),E=k.map(([I,q])=>{const L=I-A,R=q-T,D=Math.hypot(L,R)||1;return[I+L/D*.34,q+R/D*.34]});os(e,h,E,M-.18,M+.06);const G=y[7],P=y[0];a0(m,fe(G[0],M+.95,G[1]),fe(P[0],M+.95,P[1]),.02,.02,6);for(let I=0;I<=5;I++){const q=I/5,L=yt(G[0],P[0],q),R=yt(G[1],P[1],q);a0(m,fe(L,M,R),fe(L,M+.95,R),.016,.016,6)}if(k.length>=4){const I=k[2],q=k[3],L=q[0]-I[0],R=q[1]-I[1],D=Math.hypot(L,R)||1,j=L/D,C=R/D,F=R/D,K=-L/D;{const ot=yt(I[0],q[0],.35),X=yt(I[1],q[1],.35),it=kt(ot,X),at=1.56,gt=2.08;Lt(u,ot+F*.018,X+K*.018,j,C,at+.08,.036,it-.05,it+gt+.04),Lt(m,ot+F*.032,X+K*.032,j,C,at,.032,it+.01,it+gt-.01);const Gt=11;for(let Ot=0;Ot<Gt;Ot++){const jt=yt(-at*.46,at*.46,Ot/(Gt-1));Lt(Ot%2===0?o(t.base.painted):m,ot+j*jt+F*.052,X+C*jt+K*.052,j,C,.045,.016,it+.03,it+gt-.03)}Lt(u,ot+F*.058,X+K*.058,j,C,.024,.016,it+.02,it+gt-.02),Lt(u,ot+j*.08+F*.068,X+C*.08+K*.068,j,C,.035,.03,it+.96,it+1.12)}{const ot=yt(I[0],q[0],.78),X=yt(I[1],q[1],.78),it=kt(ot,X),at=.72,gt=.86,Gt=it+.52;Lt(u,ot+F*.018,X+K*.018,j,C,at+.05,.034,Gt-.025,Gt+gt+.025);for(let Ot=0;Ot<9;Ot++){const jt=yt(Gt+.05,Gt+gt-.05,Ot/8);Lt(m,ot+F*.038,X+K*.038,j,C,at-.02,.022,jt-.018,jt+.018)}}}{const I=gs.ax,q=gs.az;Ci(t,o,-10.1,49.2,I,q,1.38,1.04,1.34),Ci(t,o,-9.1,50.6,I,q,1.38,1.04,1.34)}}const z=r("6465301UF1366N_part4");if(z){const y=z.ring,S=Hs(y),M=Ms(12.8);os(e,h,y,S-.4,M,[],S),ia(n,y,S-.4,M,.16);const k=Cs(Ws(y),!0);for(let L=0;L<k.length;L++){const R=k[L],D=k[(L+1)%k.length];$e(e,R,D,.32,M-.05,M+.55),so(c,R,D,.4,M+.55,M+.55,.08)}const A=(L,R,D,j,C,F)=>{const K=R[0]-L[0],ot=R[1]-L[1],X=Math.hypot(K,ot),it=K/X,at=ot/X,gt=[Ms(4.1),Ms(6.95),Ms(9.8)],Gt=(X-1.6)/C;for(const Jt of gt){const o0=(L[0]+R[0])*.5+D*(F*.5),l0=(L[1]+R[1])*.5+j*(F*.5);Lt(e,o0,l0,it,at,X-.25,F,Jt-.24,Jt),Lt(h,o0,l0,it,at,X-.4,F-.08,Jt-.27,Jt-.235);const N0=Jt+.09,f0=Jt+1.04,Q0=L[0]+it*.3+D*(F-.06),K0=L[1]+at*.3+j*(F-.06),qt=R[0]-it*.3+D*(F-.06),Ft=R[1]-at*.3+j*(F-.06);a0(m,fe(Q0,f0,K0),fe(qt,f0,Ft),.024,.024,6),a0(m,fe(Q0,N0,K0),fe(qt,N0,Ft),.016,.016,6);const E0=Math.floor((X-.6)/.28);for(let I0=0;I0<=E0;I0++){const Nt=I0/E0,T0=yt(Q0,qt,Nt),V0=yt(K0,Ft,Nt),d0=I0%12===0?.02:.01;a0(m,fe(T0,Jt,V0),fe(T0,f0,V0),d0,d0,4)}for(let I0=0;I0<=C;I0++){const Nt=.8+I0*Gt,T0=L[0]+it*Nt+D*(F*.48),V0=L[1]+at*Nt+j*(F*.48);if(Lt(e,T0,V0,it,at,.2,F*.94,Jt,Jt+2.68),Lt(n,T0,V0,it,at,.05,F*.75,Jt+.06,Jt+2.55),I0<C){const d0=.8+(I0+.5)*Gt,W0=L[0]+it*d0,Kt=L[1]+at*d0,Rt=Gt*.74;Lt(h,W0+D*.018,Kt+j*.018,it,at,Gt-.22,.035,Jt,Jt+2.64),Lt(u,W0+D*.032,Kt+j*.032,it,at,Rt+.04,.04,Jt+.01,Jt+2.24),Lt(d,W0+D*.056,Kt+j*.056,it,at,Rt-.04,.025,Jt+.04,Jt+2.19),Lt(l,W0+D*.072,Kt+j*.072,it,at,Rt+.06,.055,Jt+2.18,Jt+2.25),Lt(l,W0+D*.072,Kt+j*.072,it,at,Rt+.06,.055,Jt,Jt+.05);for(const nt of[-.5,-.16,.16,.5])Lt(l,W0+it*(nt*Rt)+D*.074,Kt+at*(nt*Rt)+j*.074,it,at,.052,.055,Jt+.04,Jt+2.2)}}}const Ot=(L[0]+R[0])*.5+D*(F*.52),jt=(L[1]+R[1])*.5+j*(F*.52);Lt(e,Ot,jt,it,at,X-.15,F+.12,M-.26,M),Lt(h,Ot,jt,it,at,X-.3,F,M-.29,M-.255)},T=[-20.86,10.89],E=[11.55,48.76],G=Math.hypot(E[0]-T[0],E[1]-T[1]);A(T,E,-37.87/G,(E[0]-T[0])/G,11,1.65);const P=[-20,10.16],I=[-9.34,1.2],q=Math.hypot(I[0]-P[0],I[1]-P[1]);A(P,I,(I[1]-P[1])/q,-10.66/q,3,1.35)}}function Xh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),u=o(t.base.timberDark),v=o(t.base.awning);{const[m,d]=bn.tower.centre,l=bn.tower.turn*Math.PI/180,i=Math.cos(l),f=Math.sin(l),r=Ms(bn.tower.top),p=kt(m,d),w=p-.55,b=2.7*.5,x=2.15*.5,z=(q,L,R)=>[m+q*i-L*f,R,d+q*f+L*i],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([q,L])=>z(q*b,L*b,w)),M=y.map(([q,L])=>z(q*x,L*x,r));for(let q=0;q<4;q++){const L=(q+1)%4;e.quadUV(S[L],S[q],M[q],M[L],[0,w-p],[2.7,w-p],[2.42,r-p],[.28,r-p])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),Lt(n,m,d,i,f,1.85,1.85,w,r-.12,p),Lt(e,m,d,i,f,2.3,2.3,r-.16,r+.06);const k=r-1.56,A=r-.34,T=((k+A)*.5-w)/(r-w),E=yt(b,x,T),G=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const q of G)for(const L of[-.36,0,.36]){const R=m+q.nx*(E+.012)+q.tx*L,D=d+q.nz*(E+.012)+q.tz*L;Lt(c,R+q.nx*.008,D+q.nz*.008,q.tx,q.tz,.13,.036,k,A);for(const j of[-1,1])Lt(e,R+q.tx*(j*.088)+q.nx*.032,D+q.tz*(j*.088)+q.nz*.032,q.tx,q.tz,.048,.075,k-.04,A+.04);Lt(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,A,A+.05),Lt(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,k-.05,k)}const P=r+2.85;Lt(a,m,d,i,f,.24,.24,r+.04,r+.12),a0(a,fe(m,r+.06,d),fe(m,P,d),.032,.018,8);const I=(q,L,R,D,j)=>{const C=-R,F=L;a0(a,fe(m-L*D*.4,q,d-R*D*.4),fe(m+L*D*.6,q,d+R*D*.6),.014,.012,6);for(let K=0;K<j;K++){const ot=K/(j-1),X=m+L*yt(-D*.38,D*.56,ot),it=d+R*yt(-D*.38,D*.56,ot),at=yt(.44,.19,ot);a0(a,fe(X-C*at,q,it-F*at),fe(X+C*at,q,it+F*at),.009,.009,5)}};I(r+1.88,i,f,1.35,6),I(r+2.58,-f,i,1.05,5)}{const m=m1.ninetyMiles,d=m.ring,l=Ms(m.top),i=Hs(d);os(e,e,d,i-.55,l,[],i),ia(n,d,i-.55,l,.14);const f=Cs(Ws(d),!0);for(let q=0;q<f.length;q++){const L=f[q],R=f[(q+1)%f.length];so(e,L,R,.28,l,l,.08)}const r=d[0],p=d[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=la(d);let k=b/x,A=-w/x;((r[0]+p[0])*.5-S)*k+((r[1]+p[1])*.5-M)*A<0&&(k=-k,A=-A);const T=m1.sign,E=r[0]+z*T.along,G=r[1]+y*T.along;yn(t,o,"90miles",E,G,k,A,l-T.below-T.height*.5,T.width,T.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let q=0;q+1<P.length;q++){const L=P[q],R=P[q+1],D=kt(L[0],L[1]),j=kt(R[0],R[1]),C=I[q];$e(e,L,R,.26,D-.55,D+C,j-.55,j+C,Math.min(D,j)),so(e,L,R,.32,D+C,j+C,.07),zo(n,L,R,.26,D-.55,D+C,j-.55,j+C);const F=R[0]-L[0],K=R[1]-L[1],ot=Math.hypot(F,K),X=F/ot,it=K/ot,at=it,gt=-X,Gt=(L[0]+R[0])*.5,Ot=(L[1]+R[1])*.5,jt=(D+j)*.5;if(q===0){Lt(c,Gt+at*.132,Ot+gt*.132,X,it,1.42,.045,jt-.08,jt+2.1);for(const K0 of[-1,1])Lt(h,Gt+X*(K0*.33)+at*.15,Ot+it*(K0*.33)+gt*.15,X,it,.62,.036,jt-.02,jt+2.04);Lt(e,Gt+at*.165,Ot+gt*.165,X,it,1.56,.075,jt+2.1,jt+2.2);const Jt=1.45,o0=.98,l0=[Gt-X*Jt+at*.14,Ot-it*Jt+gt*.14],N0=[Gt+X*Jt+at*.14,Ot+it*Jt+gt*.14],f0=[N0[0]+at*o0,N0[1]+gt*o0],Q0=[l0[0]+at*o0,l0[1]+gt*o0];Yo(v,[ae(l0[0],jt+2.38,l0[1]),ae(N0[0],jt+2.38,N0[1]),ae(f0[0],jt+2.04,f0[1]),ae(Q0[0],jt+2.04,Q0[1])],.055),$e(v,Q0,f0,.035,jt+1.88,jt+2.04),a0(c,fe(Q0[0],jt+2,Q0[1]),fe(f0[0],jt+2,f0[1]),.018,.018,6);for(const[K0,qt]of[[l0,Q0],[N0,f0]])a0(c,fe(K0[0],jt+2.06,K0[1]),fe(qt[0],jt+2,qt[1]),.014,.014,6),a0(c,fe(K0[0],jt+1.72,K0[1]),fe(qt[0],jt+2,qt[1]),.012,.012,6)}else q===1&&(Lt(c,Gt+at*.132,Ot+gt*.132,X,it,1.08,.05,jt-.08,jt+1.92),Lt(u,Gt+at*.15,Ot+gt*.15,X,it,.98,.04,jt-.02,jt+1.88))}}{const m=m1.gardenWall,d=m.points;for(let l=0;l+1<d.length;l++){const i=d[l],f=d[l+1],r=kt(i[0],i[1]),p=kt(f[0],f[1]);$e(e,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height,Math.min(r,p)),so(e,i,f,m.thickness+.06,r+m.height,p+m.height,.07),zo(n,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height)}for(const l of[d[0],d[d.length-1]]){const i=kt(l[0],l[1]);Lt(e,l[0],l[1],1,0,.34,.34,i-.45,i+m.height+.12,i),Lt(s,l[0],l[1],1,0,.4,.4,i+m.height+.12,i+m.height+.18)}}}function Kh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),u=o(t.base.ironBlack),v=o(t.base.painted);{const d=bn.eastTerrace,l=d.ring,i=[l[2],l[1],l[0]];for(let D=0;D+1<i.length;D++){const j=i[D],C=i[D+1],F=Math.hypot(C[0]-j[0],C[1]-j[1]),K=Math.max(1,Math.round(F/5));for(let ot=0;ot<K;ot++){const X=[yt(j[0],C[0],ot/K),yt(j[1],C[1],ot/K)],it=[yt(j[0],C[0],(ot+1)/K),yt(j[1],C[1],(ot+1)/K)],at=kt(X[0],X[1]),gt=kt(it[0],it[1]);$e(e,X,it,d.wallThickness,at-.35,at+d.wallHeight,gt-.35,gt+d.wallHeight,Math.min(at,gt)),so(s,X,it,d.wallThickness+.08,at+d.wallHeight,gt+d.wallHeight,.07),zo(n,X,it,d.wallThickness,at-.35,at+d.wallHeight,gt-.35,gt+d.wallHeight)}}const f=Hs(l);os(c,c,l,f-.3,f+.14);const r=Vr.buildings.find(D=>D.id==="6465801UF1366N_part3"),p=l[3],w=l[4],x=(kt(p[0],p[1])+kt(w[0],w[1]))*.5+3.6;if(r){const D=Hs(r.ring);os(e,e,r.ring,D-.35,x,[],D),ia(n,r.ring,D-.35,x,.14)}const z=w[0]-p[0],y=w[1]-p[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,T=M,E=1.8,G=.2,P=[p[0]-M*.2,p[1]-k*.2],I=[w[0]+M*.2,w[1]+k*.2],q=[I[0]+A*E,I[1]+T*E],L=[P[0]+A*E,P[1]+T*E];Yo(n,[ae(P[0],x,P[1]),ae(L[0],x,L[1]),ae(q[0],x,q[1]),ae(I[0],x,I[1])],G);const R=x-G;for(let D=.9;D<=S-.5;D+=2.6){const j=[p[0]+M*D-A*.08,p[1]+k*D-T*.08],C=[p[0]+M*D+A*(E-.14),p[1]+k*D+T*(E-.14)];$e(n,j,C,.22,R-.34,R+.02,R-.22,R+.02)}}const m=Js(34.65,-2.78);{const d=xr.points,l=[d[0],d[1],m],i=xr.thickness,f=(r,p,w,b,x,z,y)=>{const S=kt(r[0],r[1])+.12,M=r[0]+b*(i*.5),k=r[1]+x*(i*.5);Lt(u,M+b*.012,k+x*.012,p,w,z+.08,.03,S-.04,S+y+.04),Lt(e,M+b*.04,k+x*.04,p,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){Lt(e,M+p*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,p,w,.09,.07,S-.04,S+y+.06);const T=M+p*(A*z*.25)+b*.025,E=k+w*(A*z*.25)+x*.025;Lt(v,T,E,p,w,z*.47,.035,S,S+y);for(const[G,P]of[[.14,y*.44],[y*.52,y-.14]])Lt(u,T+b*.018,E+x*.018,p,w,z*.34,.012,S+G,S+P),Lt(v,T+b*.022,E+x*.022,p,w,z*.3,.014,S+G+.025,S+P-.025)}Lt(u,M+b*.044,k+x*.044,p,w,.018,.012,S,S+y)};for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let T=0;T<A;T++){const E=[yt(p[0],w[0],T/A),yt(p[1],w[1],T/A)],G=[yt(p[0],w[0],(T+1)/A),yt(p[1],w[1],(T+1)/A)],P=kt((E[0]+G[0])*.5,(E[1]+G[1])*.5),I=r===1&&T===A-1?2.38:r===1?2.22:2.12,q=P+I,L=Math.min(kt(E[0],E[1]),kt(G[0],G[1]));$e(e,E,G,i,L-.45,q,L-.45,q,L),so(e,E,G,i+.08,q,q,.08),zo(n,E,G,i,L-.45,q);const R=kt(E[0],E[1]);Lt(e,E[0]+M*.09,E[1]+k*.09,y,S,.38,i+.2,R-.45,q+.1,R),Lt(e,E[0]+M*.09,E[1]+k*.09,y,S,.44,i+.26,q+.1,q+.16)}if(r===l.length-2){const T=kt(w[0],w[1]),E=2.46;Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,i+.24,T-.45,T+E,T),Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,i+.3,T+E,T+E+.08,T);const G=[w[0]-M*4.2,w[1]-k*4.2],P=kt(G[0],G[1]);$e(e,w,G,.28,T-.45,T+2.25,P-.45,P+2.25,Math.min(T,P)),so(e,w,G,.34,T+2.25,P+2.25,.07),zo(n,w,G,.28,T-.45,T+2.25,P-.45,P+2.25)}r===1&&(f([yt(p[0],w[0],.72),yt(p[1],w[1],.72)],y,S,M,k,1.62,1.98),f([yt(p[0],w[0],.28),yt(p[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const d=Js(35.65,-2.92),l=[m,d,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=kt(p[0],p[1]),x=kt(w[0],w[1]),z=Math.min(b,x);$e(a,p,w,.34,b-.4,b+i,x-.4,x+i,z),so(c,p,w,.4,b+i,x+i,.06);const y=Math.hypot(w[0]-p[0],w[1]-p[1]),S=b+i+.06+f,M=x+i+.06+f,k=b+i+.14,A=x+i+.14;a0(h,fe(p[0],S,p[1]),fe(w[0],M,w[1]),.022,.022,6),a0(h,fe(p[0],k,p[1]),fe(w[0],A,w[1]),.018,.018,6);const T=Math.max(1,Math.round(y/2.2));for(let G=0;G<=T;G++){const P=G/T,I=yt(p[0],w[0],P),q=yt(p[1],w[1],P),L=yt(b+i+.04,x+i+.04,P),R=yt(S+.04,M+.04,P);Lt(h,I,q,1,0,.055,.055,L,R)}const E=Math.max(2,Math.floor(y/.15));for(let G=1;G<E;G++){const P=G/E,I=yt(p[0],w[0],P),q=yt(p[1],w[1],P),L=yt(k,A,P),R=yt(S,M,P);a0(h,fe(I,L,q),fe(I,R,q),.01,.01,4)}}}}function Zh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),u=o(t.base.glass),v=o(t.base.timberDark),m=o(t.base.timber),d=o(t.azulejo),l=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),r=o(t.base.lawn),p=Vr.buildings;for(const w of p){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Lh.has(w.id)||jh.has(w.id))continue;const b=Ws(w.ring);if(b.length<3||Math.abs(es(b))<1)continue;const[x,z,y,S]=Zr(b),[M,k]=la(b),A=M>=-118&&y>=-118,T=M>=-136&&k<=-25;if(!A&&!T||x>44||S<-85||z>106)continue;const E=Hs(b),G=kt(M,k),P=w.floors>=5,I=w.id==="6364501UF1366S_part5",q=w.id==="6365201UF1366N_part2",L=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=P?So(w.floors,5,11)*3.05:L?3.45:w.floors===1?3.25:6.15,j=G+D,C=I||L||R,F=L||R||I||q||P,K=F?e:n;if(os(K,P?a:C?K:s,b,E-.45,j,w.holes??[],E),F&&ia(n,b,E-.45,j,.14),P){const ot=Cs(b,!0);for(let X=0;X<ot.length;X++){const it=ot[X],at=ot[(X+1)%ot.length];$e(e,it,at,.34,j-.05,j+.7),so(e,it,at,.4,j+.7,j+.7,.07);const gt=at[0]-it[0],Gt=at[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<4.5)continue;const jt=gt/Ot,Jt=Gt/Ot,o0=Gt/Ot,l0=-gt/Ot,N0=Math.min(w.floors,10),f0=1.25,Q0=Math.max(2,Math.floor((Ot-1.2)/3.8)),K0=(Ot-1.2)/Q0;for(let qt=1;qt<N0;qt++){const Ft=G+qt*3.05;Lt(e,(it[0]+at[0])*.5+o0*(f0*.5),(it[1]+at[1])*.5+l0*(f0*.5),jt,Jt,Ot-.5,f0,Ft-.2,Ft+.04),Lt(a,(it[0]+at[0])*.5+o0*(f0*.5),(it[1]+at[1])*.5+l0*(f0*.5),jt,Jt,Ot-.65,f0-.08,Ft-.23,Ft-.195);const E0=it[0]+jt*.45+o0*(f0-.06),I0=it[1]+Jt*.45+l0*(f0-.06),Nt=at[0]-jt*.45+o0*(f0-.06),T0=at[1]-Jt*.45+l0*(f0-.06);a0(f,fe(E0,Ft+1.04,I0),fe(Nt,Ft+1.04,T0),.022,.022,5),a0(f,fe(E0,Ft+.12,I0),fe(Nt,Ft+.12,T0),.015,.015,5);const V0=Math.max(4,Math.floor((Ot-.9)/.55));for(let d0=0;d0<=V0;d0++){const W0=d0/V0,Kt=yt(E0,Nt,W0),Rt=yt(I0,T0,W0);a0(f,fe(Kt,Ft+.04,Rt),fe(Kt,Ft+1.04,Rt),.011,.011,4)}for(let d0=0;d0<=Q0;d0++){const W0=.6+d0*K0;if(Lt(e,it[0]+jt*W0+o0*(f0*.48),it[1]+Jt*W0+l0*(f0*.48),jt,Jt,.18,f0*.92,Ft+.04,Ft+2.86),d0<Q0){const Kt=.6+(d0+.5)*K0,Rt=it[0]+jt*Kt,nt=it[1]+Jt*Kt,lt=K0*.72;Lt(a,Rt+o0*.016,nt+l0*.016,jt,Jt,K0-.2,.032,Ft+.04,Ft+2.8),Lt(l,Rt+o0*.03,nt+l0*.03,jt,Jt,lt,.036,Ft+.06,Ft+2.26),Lt(u,Rt+o0*.052,nt+l0*.052,jt,Jt,lt-.08,.024,Ft+.1,Ft+2.22),Lt(v,Rt+o0*.066,nt+l0*.066,jt,Jt,lt+.04,.045,Ft+2.2,Ft+2.27);for(const Mt of[-.5,0,.5])Lt(v,Rt+jt*(Mt*lt)+o0*.066,nt+Jt*(Mt*lt)+l0*.066,jt,Jt,.05,.045,Ft+.08,Ft+2.22)}}}}}else{const ot=Cs(b,!0);if(C)for(let X=0;X<ot.length;X++){const it=ot[X],at=ot[(X+1)%ot.length];$e(e,it,at,.28,j-.05,j+.34),so(e,it,at,.34,j+.34,j+.34,.07)}else Fh(s,c,b,j,w.holes??[]);for(let X=0;X<ot.length;X++){if(I&&(X===4||X===8||X===19)||q&&(X===0||X===6)||L||R)continue;const it=ot[X],at=ot[(X+1)%ot.length],gt=at[0]-it[0],Gt=at[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<3.6)continue;const jt=(it[0]+at[0])*.5,Jt=(it[1]+at[1])*.5;if(jt<-122||jt>34||Jt<-75||Jt>92)continue;const o0=gt/Ot,l0=Gt/Ot,N0=Gt/Ot,f0=-gt/Ot,Q0=kt(jt,Jt),K0=Math.min(3,Math.max(1,Math.floor((Ot-1.2)/3.4)));for(let qt=0;qt<K0;qt++){const Ft=(qt+.5)/K0,E0=yt(it[0],at[0],Ft),I0=yt(it[1],at[1],Ft),Nt=kt(E0,I0);ji(t,o,E0,I0,o0,l0,N0,f0,Nt+1.05,1.05,1.2,!0),w.floors>=2&&ji(t,o,E0,I0,o0,l0,N0,f0,Nt+3.95,1.05,1.2,!0)}Ot>5&&X===0&&ra(t.base.timberDark,t.base.ceramicWhite,o,it[0]+o0*.75,it[1]+l0*.75,o0,l0,N0,f0,Q0+1.55,.24,.18,.025)}if(L){const X=ot[0],it=ot[1],at=it[0]-X[0],gt=it[1]-X[1],Gt=Math.hypot(at,gt)||1,Ot=at/Gt,jt=gt/Gt,Jt=gt/Gt,o0=-at/Gt;{const l0=yt(X[0],it[0],.84),N0=yt(X[1],it[1],.84),f0=kt(l0,N0),Q0=1.02,K0=2.08;Lt(l,l0+Jt*.02,N0+o0*.02,Ot,jt,Q0+.08,.04,f0-.05,f0+K0+.04),Lt(m,l0+Jt*.036,N0+o0*.036,Ot,jt,Q0,.04,f0,f0+K0);for(const qt of[-.46,0,.46])Lt(v,l0+Ot*(qt*Q0)+Jt*.056,N0+jt*(qt*Q0)+o0*.056,Ot,jt,.045,.018,f0+.02,f0+K0-.02);Lt(f,l0-Ot*.36+Jt*.068,N0-jt*.36+o0*.068,Ot,jt,.03,.035,f0+.98,f0+1.12),ra(t.base.ironBlack,t.base.ceramicWhite,o,l0-Ot*.72,N0-jt*.72,Ot,jt,Jt,o0,f0+1.56,.22,.16,.02),Lt(l,l0-Ot*.72+Jt*.08,N0-jt*.72+o0*.08,Ot,jt,.14,.14,f0+1.78,f0+2.04)}{const l0=yt(X[0],it[0],.48),N0=yt(X[1],it[1],.48);Pa(t,o,l0,N0,Ot,jt,Jt,o0,kt(l0,N0)+1.02,1.56,1.16,.16);const f0=yt(X[0],it[0],.16),Q0=yt(X[1],it[1],.16);Pa(t,o,f0,Q0,Ot,jt,Jt,o0,kt(f0,Q0)+1.04,.9,1.08,.24)}{const l0=yt(X[0],it[0],.52)-Jt*1.4,N0=yt(X[1],it[1],.52)-o0*1.4,f0=2.45;Lt(e,l0,N0,Ot,jt,3.6,3.2,j-.1,j+f0,G),Lt(n,l0,N0,Ot,jt,3.3,2.9,j-.1,j+f0-.08,G),Lt(e,l0,N0,Ot,jt,3.74,3.34,j+f0,j+f0+.07,G),Pa(t,o,l0+Jt*1.6,N0+o0*1.6,Ot,jt,Jt,o0,j+.72,.78,1.02,.32)}if(ot.length>=8){const l0=ot[7],N0=ot[0],f0=N0[0]-l0[0],Q0=N0[1]-l0[1],K0=Math.hypot(f0,Q0)||1,qt=f0/K0,Ft=Q0/K0,E0=Q0/K0,I0=-f0/K0,Nt=(l0[0]+N0[0])*.5,T0=(l0[1]+N0[1])*.5;Pa(t,o,Nt,T0,qt,Ft,E0,I0,kt(Nt,T0)+1.05,1.15,1.12,.22)}}if(R)for(let X=0;X<ot.length;X++){const it=ot[X],at=ot[(X+1)%ot.length],gt=at[0]-it[0],Gt=at[1]-it[1],Ot=Math.hypot(gt,Gt);if(Ot<3)continue;const jt=gt/Ot,Jt=Gt/Ot,o0=Gt/Ot,l0=-gt/Ot;if(o0<.25&&l0>-.25)continue;const N0=(it[0]+at[0])*.5,f0=(it[1]+at[1])*.5,Q0=kt(N0,f0);Pa(t,o,N0,f0,jt,Jt,o0,l0,Q0+3.85,1.05,1.18,.24)}if(q){const X=aa.southGableWall,[it,at]=X.wallStart,[gt,Gt]=X.wallEnd,Ot=gt-it,jt=Gt-at,Jt=Math.hypot(Ot,jt)||1,o0=Ot/Jt,l0=jt/Jt,N0=jt/Jt,f0=-Ot/Jt,Q0=-N0,K0=-f0,qt=o(t.base.painted),Ft=X.window,E0=yt(it,gt,Ft.t),I0=yt(at,Gt,Ft.t),Nt=kt(E0,I0),T0=Ft.width*.5,V0=Nt+Ft.sillHeight,d0=Nt+Ft.springHeight,W0=Ft.archTopHeight-Ft.springHeight,Kt=10;for(let lt=0;lt<Kt;lt++){const Mt=-T0+Ft.width*lt/Kt,At=-T0+Ft.width*(lt+1)/Kt,Dt=(Mt+At)*.5,It=At-Mt+.004,Et=Dt/T0,Yt=d0+W0*Math.sqrt(Math.max(0,1-Et*Et));Lt(u,E0+o0*Dt+N0*.015,I0+l0*Dt+f0*.015,o0,l0,It,.03,V0+.01,Yt);const Qt=T0+.07,z0=Dt/Qt,b0=d0+(W0+.08)*Math.sqrt(Math.max(0,1-z0*z0));Lt(e,E0+o0*Dt+N0*.025,I0+l0*Dt+f0*.025,o0,l0,It+.012,.05,Yt,b0)}Lt(e,E0+N0*.045,I0+f0*.045,o0,l0,Ft.width+.14,.09,V0-.05,V0+.01);const Rt=Ft.grilleDepth,nt=d0+.04;for(let lt=0;lt<Ft.verticalBars;lt++){const Mt=yt(-T0,T0,lt/(Ft.verticalBars-1)),At=E0+o0*Mt+N0*Rt,Dt=I0+l0*Mt+f0*Rt;a0(l,fe(At,V0+.01,Dt),fe(At,nt,Dt),.01,.01,6)}for(let lt=0;lt<Ft.horizontalBars;lt++){const Mt=yt(V0+.06,nt-.06,lt/(Ft.horizontalBars-1));a0(l,fe(E0-o0*(T0+.015)+N0*Rt,Mt,I0-l0*(T0+.015)+f0*Rt),fe(E0+o0*(T0+.015)+N0*Rt,Mt,I0+l0*(T0+.015)+f0*Rt),.011,.011,6)}for(const lt of[-1,1])for(const Mt of[V0+.12,nt-.1]){const At=E0+o0*(lt*T0),Dt=I0+l0*(lt*T0);a0(l,fe(At,Mt,Dt),fe(At+N0*Rt,Mt,Dt+f0*Rt),.009,.009,5)}{const lt=yt(it,gt,.91),Mt=yt(at,Gt,.91),At=kt(lt,Mt),Dt=At+.44,It=At+1.04;Lt(qt,lt+N0*.011,Mt+f0*.011,o0,l0,.44,.022,Dt-.01,It+.01),Lt(l,lt+N0*.014,Mt+f0*.014,o0,l0,.38,.024,Dt+.025,It-.025),Lt(qt,lt+N0*.018,Mt+f0*.018,o0,l0,.35,.028,Dt+.038,It-.038),Lt(f,lt-o0*.12+N0*.033,Mt-l0*.12+f0*.033,o0,l0,.03,.01,(Dt+It)*.5-.028,(Dt+It)*.5+.028)}{const lt=X.downpipe,Mt=yt(it,gt,lt.t)+N0*lt.offsetFromWall,At=yt(at,Gt,lt.t)+f0*lt.offsetFromWall,Dt=kt(Mt,At);a0(qt,fe(Mt,Dt+lt.bottomHeight,At),fe(Mt,Dt+lt.topHeight,At),lt.radius,lt.radius,10),a0(qt,fe(Mt,Dt+lt.topHeight-.1,At),fe(Mt,Dt+lt.topHeight+.02,At),lt.radius*1.15,lt.radius*1.55,10);for(const It of[.14,.52,.88]){const Et=Dt+yt(lt.bottomHeight,lt.topHeight,It);a0(qt,fe(Mt,Et-.015,At),fe(Mt,Et+.015,At),lt.radius*1.18,lt.radius*1.18,10)}}for(let Mt=0;Mt<6;Mt++){const At=[yt(it,gt,Mt/6)+N0*.015,yt(at,Gt,Mt/6)+f0*.015],Dt=[yt(it,gt,(Mt+1)/6)+N0*.015,yt(at,Gt,(Mt+1)/6)+f0*.015],It=kt(At[0],At[1]),Et=kt(Dt[0],Dt[1]);$e(h,At,Dt,.03,It-.06,It+.14,Et-.06,Et+.14,Math.min(It,Et))}{const lt=[it+Q0*.14,at+K0*.14],Mt=[gt+Q0*.14,Gt+K0*.14];so(e,lt,Mt,.34,j+.06,j+.06,.14);const At=Math.floor((Jt-.6)/.22);for(let Dt=0;Dt<=At;Dt++){const It=.04+.92*(Dt/Math.max(1,At)),Et=yt(it,gt,It),Yt=yt(at,Gt,It);a0(c,fe(Et+Q0*.24,j+.14,Yt+K0*.24),fe(Et+Q0*.95,j+.34,Yt+K0*.95),.085,.08,6)}}{const lt=yt(it,gt,.56)+Q0*1.15,Mt=yt(at,Gt,.56)+K0*1.15,At=j-.05,Dt=j+1.08;Lt(e,lt,Mt,o0,l0,1.18,.64,At,Dt,G),Lt(n,lt,Mt,o0,l0,.9,.36,At,Dt-.08,G),Lt(e,lt,Mt,o0,l0,1.24,.7,Dt-.08,Dt+.04,G);const It=Dt+.04,Et=It+.36,Yt=.44,Qt=.52;Lt(l,lt,Mt,o0,l0,Yt*.62,Qt*.78,It,It+.22);const z0=6;for(let b0=0;b0<z0;b0++){const S0=b0/z0,P0=(b0+1)/z0,dt=(S0+P0)*.5,_t=Yt*(1-dt*.85),Tt=yt(It,Et,S0),Ct=yt(It,Et,P0)+.015;for(const p0 of[-1,1]){const B0=p0*(_t*.5);Lt(c,lt+o0*B0,Mt+l0*B0,o0,l0,.075,Qt,Tt,Ct)}}a0(c,fe(lt-Q0*(Qt*.52),Et+.02,Mt-K0*(Qt*.52)),fe(lt+Q0*(Qt*.52),Et+.02,Mt+K0*(Qt*.52)),.055,.055,6)}{const lt=Ue(136.15,-1.9),Mt=Ue(139.55,-1.9),At=Ue(136.15,-4.1),Dt=Ue(139.55,-4.1),It=.44,Et=kt(lt[0],lt[1]),Yt=kt(Mt[0],Mt[1]),Qt=kt(At[0],At[1]);$e(e,lt,Mt,.28,Et-.35,Et+It,Yt-.35,Yt+It,Math.min(Et,Yt)),so(e,lt,Mt,.34,Et+It,Yt+It,.055),zo(n,lt,Mt,.28,Et-.35,Et+It,Yt-.35,Yt+It),$e(e,lt,At,.28,Et-.35,Et+It,Qt-.35,Qt+It,Math.min(Et,Qt)),so(e,lt,At,.34,Et+It,Qt+It,.055),zo(n,lt,At,.28,Et-.35,Et+It,Qt-.35,Qt+It);const z0=Math.min(Et,Yt,Qt)+It-.04;os(r,r,[lt,Mt,Dt,At],z0-.35,z0);const[b0,S0]=aa.junctionLantern.at,P0=kt(b0,S0);Lt(e,b0,S0,o0,l0,.54,.54,P0-.3,P0+It+.02,P0),Lt(i,b0,S0,o0,l0,.28,.28,P0+It+.01,P0+It+.06);for(const dt of[-.1,.1])for(const _t of[-.1,.1]){const Tt=b0+o0*dt-l0*_t,Ct=S0+l0*dt+o0*_t;a0(f,fe(Tt,P0+It+.05,Ct),fe(Tt,P0+It+.085,Ct),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=yt(w[0],b[0],.72),E=yt(w[1],b[1],.72),G=kt(T,E),P=2.6,I=.55,q=G+2.05,L=.98;for(const f0 of[-1,1]){const Q0=T+S*(f0*(L+.24))+k*(I*.5),K0=E+M*(f0*(L+.24))+A*(I*.5);Lt(e,Q0,K0,S,M,.48,I,G-.3,G+3.2,G)}const R=10;for(let f0=0;f0<R;f0++){const Q0=yt(-L,L,f0/R),K0=yt(-L,L,(f0+1)/R),qt=(Q0+K0)*.5,Ft=q+Math.sqrt(Math.max(0,L*L-qt*qt));Lt(e,T+S*qt+k*(I*.5),E+M*qt+A*(I*.5),S,M,K0-Q0+.02,I,Ft,G+3.2,G)}Lt(e,T+k*(I*.52),E+A*(I*.52),S,M,P+.14,I+.1,G+3.18,G+3.3,G),Lt(u,T+k*.06,E+A*.06,S,M,1.72,.05,G+.04,G+2.38),Lt(v,T+k*.09,E+A*.09,S,M,.07,.06,G+.04,G+2.38),Lt(v,T+k*.09,E+A*.09,S,M,1.8,.06,G+2.36,G+2.44);for(const f0 of[-1,1])Lt(v,T+S*(f0*.88)+k*.09,E+M*(f0*.88)+A*.09,S,M,.07,.06,G+.04,G+2.38);yn(t,o,"comunidad",T+k*I,E+A*I,k,A,G+2.94,2.3,.56,.026,t.base.timberDark,.02);const D=yt(w[0],b[0],.48),j=yt(w[1],b[1],.48),C=kt(D,j);yn(t,o,"oficinas-board",D,j,k,A,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[f0,Q0,K0,qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ft=yt(w[0],b[0],f0),E0=yt(w[1],b[1],f0),I0=kt(Ft,E0);Lt(u,Ft+k*.03,E0+A*.03,S,M,Q0-.14,.04,I0+K0+.06,I0+qt-.06),Lt(v,Ft+k*.05,E0+A*.05,S,M,Q0,.06,I0+qt-.08,I0+qt),Lt(v,Ft+k*.05,E0+A*.05,S,M,Q0,.06,I0+K0,I0+K0+.08);for(const Nt of[-1,1])Lt(v,Ft+S*(Nt*(Q0*.5-.04))+k*.05,E0+M*(Nt*(Q0*.5-.04))+A*.05,S,M,.08,.06,I0+K0,I0+qt);Lt(e,Ft+k*.16,E0+A*.16,S,M,Q0+.36,.26,I0+qt+.04,I0+qt+.16,I0)}const F=[-49.37,46.04],K=[-45.29,43.53],ot=K[0]-F[0],X=K[1]-F[1],it=Math.hypot(ot,X),at=ot/it,gt=X/it,Gt=gt,Ot=-at,jt=yt(F[0],K[0],.5),Jt=yt(F[1],K[1],.5),o0=kt(jt,Jt);Lt(u,jt+Gt*.04,Jt+Ot*.04,at,gt,1.45,.05,o0+.05,o0+2.25),Lt(v,jt+Gt*.06,Jt+Ot*.06,at,gt,1.55,.06,o0+2.22,o0+2.3),Lt(v,jt+Gt*.06,Jt+Ot*.06,at,gt,.07,.06,o0+.05,o0+2.25),yn(t,o,"comunidad",jt,Jt,Gt,Ot,o0+2.86,2.45,.56,.03,t.base.timberDark,.02);const l0=-47.6,N0=35.8;Bh(t,o,l0,N0,-.45,-.89,kt(l0,N0)+.04)}{const w=fn.frame.origin,b=fn.frame.toward,x=_e(w,[b[0]-w[0],b[1]-w[1]]),z=(P,I)=>pt(x,P,-I),y=x.ax,S=x.az,M=.62,k=1.05,A=fn.wall.thickness,T=fn.wall.pierWidth,E=(P,I)=>{const[q,L]=z(P,I),R=kt(q,L);Lt(n,q,L,y,S,T,T,R-.28,R+k,R),Lt(n,q,L,y,S,T+.06,T+.06,R+k,R+k+.05)},G=(P,I,q,L,R,D)=>{const j=z(P,I),C=z(q,L);if(Math.hypot(C[0]-j[0],C[1]-j[1])<.15)return;const F=kt(j[0],j[1]),K=kt(C[0],C[1]);$e(n,j,C,D,F-.28,F+R,K-.28,K+R,Math.min(F,K)),so(n,j,C,D+.05,F+R,K+R,.05)};for(const P of fn.patios){const I=P.kind==="verge",q=I?fn.wall.vergeHeight:M,L=I?fn.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[D,j]=R;D-P.s0>.35&&G(P.s0,P.oFront,D-T*.4,P.oFront,q,L),P.s1-j>.35&&G(j+T*.4,P.oFront,P.s1,P.oFront,q,L),E(D,P.oFront),E(j,P.oFront);const C=z(D+T*.45,P.oFront),F=z(j-T*.45,P.oFront),K=Math.min(kt(C[0],C[1]),kt(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){$e(v,C,F,.045,K+.22,K+.29),$e(v,C,F,.045,K+.78,K+.85);const X=7;for(let it=0;it<X;it++){const at=(it+.5)/X,gt=yt(C[0],F[0],at),Gt=yt(C[1],F[1],at);Lt(m,gt,Gt,y,S,.065,.032,K+.06,K+.96)}}}else G(P.s0,P.oFront,P.s1,P.oFront,q,L);if(I||(E(P.s0,P.oFront),E(P.s1,P.oFront)),P.northWall&&G(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&G(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const D=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[j,C]=z(D,P.oFront-.55),F=kt(j,C);Lt(n,j,C,y,S,1.15,.42,F-.22,F+.46,F),Lt(d,j,C,y,S,1.18,.44,F+.46,F+.5)}}}}function Jh(t,o){const e=o(Rh());$h(t,o,e),Uh(t,o,e),Oh(t,o,e),Hh(t,o,e),Yh(t,o,e),Xh(t,o,e),Kh(t,o,e),Zh(t,o,e)}const el=()=>le({key:"e1-clay",surface:f2+`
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
}`});function kn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Mc(t,o,e,n,s,c,a,h,u){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function sa(t,o,e,n,s,c,a,h,u,v){const m=ha(o,e,s);m[0]*v[0]+m[1]*v[1]+m[2]*v[2]>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function lo(t,o,e,n){const[s,c,a,h]=o,v=(c[2]-s[2])*(h[0]-s[0])-(c[0]-s[0])*(h[2]-s[2])>=0?[s,c,a,h]:[s,h,a,c],m=Math.min(v[0][1],v[1][1],v[2][1],v[3][1]),d=n!==void 0?Math.min(n,m-.02):void 0;Yo(t,v,Math.max(.02,e),d)}function Dr(t,o,e,n,s,c,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,v,m,d,l,i]=h>0?[o,e,n,s,c,a]:[o,n,e,s,a,c],f=ha(u,v,m),r=t.vertex(u,f,d[0],d[1]),p=t.vertex(v,f,l[0],l[1]),w=t.vertex(m,f,i[0],i[1]);t.tri(r,p,w)}function Q1(t,o,e,n){if(t.length<3)return[];const s=[],c=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],v=c(h),m=c(u);if(v!==m){const d=h[o]-u[o],l=Math.abs(d)>1e-12?(e-u[o])/d:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=u[i]+l*(h[i]-u[i]),s.push(f)}v&&s.push(h)}return s}function Co(t,o,e,n,s=[],c=(a,h)=>[a,h]){const a=r=>r.length>1&&r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1]?r.slice(0,-1):[...r],h=a(o);if(h.length<3)return;const u=s.map(a).filter(r=>r.length>=3),v=[...h,...u.flat()],m=q1.triangulateShape(h.map(([r,p])=>new co(r,p)),u.map(r=>r.map(([p,w])=>new co(p,w)))),[d,l]=Zr(h),i=Math.floor(d/e)*e,f=Math.floor(l/e)*e;for(const[r,p,w]of m){const b=[v[r],v[p],v[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-i)/e),k=Math.floor((z-i)/e),A=Math.floor((y-f)/e),T=Math.floor((S-f)/e);for(let E=M;E<=k;E++){const G=i+E*e,P=G+e;let I=Q1(b,0,G,!0);if(I=Q1(I,0,P,!1),!(I.length<3))for(let q=A;q<=T;q++){const L=f+q*e,R=L+e;let D=Q1(I,1,L,!0);if(D=Q1(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=c(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const K=D[F],ot=D[F+1],X=[K[0],n(K[0],K[1]),K[1]],it=[ot[0],n(ot[0],ot[1]),ot[1]];Dr(t,j,X,it,C,c(K[0],K[1]),c(ot[0],ot[1]))}}}}}function Fo(t,o,e,n,s,c,a,h,u,v){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),d=Math.max(1,Math.ceil(Math.abs(c-s)/h));for(let l=0;l<m;l++){const i=yt(e,n,l/m),f=yt(e,n,(l+1)/m);for(let r=0;r<d;r++){const p=yt(s,c,r/d),w=yt(s,c,(r+1)/d),[b,x]=pt(o,i,p),[z,y]=pt(o,i,w),[S,M]=pt(o,f,w),[k,A]=pt(o,f,p),T=[b,u(b,x),x],E=[z,u(z,y),y],G=[S,u(S,M),M],P=[k,u(k,A),A],I=v?v(i,p,b,x):[i,p],q=v?v(i,w,z,y):[i,w],L=v?v(f,w,S,M):[f,w],R=v?v(f,p,k,A):[f,p];Mc(t,T,E,G,P,I,q,L,R)}}}function T1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let c=0;for(let a=0;a<s;a++){const h=t[a],u=t[(a+1)%t.length],v=Math.hypot(u[0]-h[0],u[1]-h[1]);if(v<1e-5)continue;const m=Math.max(1,Math.ceil(v/o));for(let d=0;d<m;d++){const l=d/m;n.push({p:[yt(h[0],u[0],l),yt(h[1],u[1],l)],s:c+v*l})}c+=v}return!e&&t.length>0&&n.push({p:t[t.length-1],s:c}),n}function Cc(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const c=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],h=t[o?(s+1)%e:Math.min(e-1,s+1)];let u=a[0]-c[0],v=a[1]-c[1];const m=Math.hypot(u,v);m>1e-6&&(u/=m,v/=m);let d=h[0]-a[0],l=h[1]-a[1];const i=Math.hypot(d,l);i>1e-6&&(d/=i,l/=i);let f=m>1e-6&&i>1e-6?u+d:i>1e-6?d:u,r=m>1e-6&&i>1e-6?v+l:i>1e-6?l:v;const p=Math.hypot(f,r)||1;f/=p,r/=p;const w=-r,b=f;let x=1;if(m>1e-6&&i>1e-6){const z=-v,y=u,S=w*z+b*y;x=S>.35?So(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function Fi(t,o,e,n,s,c,a,h=0,u){const v=T1(o,s,!1);if(v.length<2)return;const m=Cc(v.map(i=>i.p),!1),d=[];for(let i=0;i<=c;i++)d.push(yt(-e,n,i/c));const l=v.map((i,f)=>{const r=m[f];return d.map(p=>{const w=i.p[0]+r.nx*p*r.scale,b=i.p[1]+r.nz*p*r.scale;return[w,a(w,b),b]})});for(let i=0;i+1<l.length;i++){const f=v[i].s,r=v[i+1].s;for(let p=0;p<c;p++){const w=d[p],b=d[p+1];Mc(t,l[i][p],l[i][p+1],l[i+1][p+1],l[i+1][p],[f,w],[f,b],[r,b],[r,w])}if(h>0){const p=u??t,w=l[i][0],b=l[i+1][0],x=m[i],z=[-x.nx,0,-x.nz];sa(p,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[f,0],[r,0],[r,h],[f,h],z);const y=l[i][c],S=l[i+1][c],M=[x.nx,0,x.nz];sa(p,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[f,0],[r,0],[r,h],[f,h],M)}}}function ol(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:c,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[s[0],a,s[1]],[s[0],u,s[1]],[c[0],u,c[1]],[c[0],a,c[1]]]});for(let s=0;s<e;s++){const c=n[s],a=n[(s+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(c[h],c[u],a[u],a[h])}}}function Es(t,o,e,n,s,c,a,h=.85){const u=T1(o,h,a);if(u.length<(a?3:2))return;const v=u.map(i=>i.p),m=Cc(v,a),d=e*.5,l=v.map((i,f)=>{const r=m[f],p=r.nx*d*r.scale,w=r.nz*d*r.scale,b=[i[0]-p,i[1]-w],x=[i[0]+p,i[1]+w],z=c(b[0],b[1]),y=c(x[0],x[1]),S=Math.min(z,y)-s,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?ol(t,l):A1(t,l)}function Ni(t,o,e,n,s,c){for(let a=0;a<c;a++){const h=a/c*Math.PI*2,u=(a+1)/c*Math.PI*2,v=Math.cos(h),m=Math.sin(h),d=Math.cos(u),l=Math.sin(u);for(let i=0;i+1<s.length;i++){const[f,r]=s[i],[p,w]=s[i+1];if(Math.hypot(p-f,w-r)<1e-5)continue;const b=[o+f*v,e+r,n+f*m],x=[o+p*v,e+w,n+p*m],z=[o+p*d,e+w,n+p*l],y=[o+f*d,e+r,n+f*l];if(f<1e-5&&p>1e-5){const S=ha(b,z,x),M=t.vertex(b,S,0,r),k=t.vertex(z,S,u*p,w),A=t.vertex(x,S,h*p,w);t.tri(M,k,A)}else if(p<1e-5&&f>1e-5){const S=ha(b,x,y),M=t.vertex(b,S,h*f,r),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*f,r);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*f,r],[h*p,w],[u*p,w],[u*f,r])}}}function Bi(t,o,e,n,s,c){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),u=t.vertexCount;for(let v=0;v<c;v++){const m=v/c*Math.PI*2,d=o+Math.cos(m)*s,l=n+Math.sin(m)*s;t.vertex([d,e,l],a,d,l)}for(let v=0;v<c;v++){const m=(v+1)%c;t.tri(h,u+m,u+v)}}function Vo(t){const o=n2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function hr(t,o){const e=es(t)<0,n=Cc(t,!0),s=e?-1:1;return t.map((c,a)=>[c[0]+n[a].nx*o*s*n[a].scale,c[1]+n[a].nz*o*s*n[a].scale])}function Fs(t,o,e,n,s){const c=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(c.length<3)return;const a=es(c)<0,h=T1(c,e,!0),u=h.length;for(let v=0;v<u;v++){const m=h[v].p,d=h[(v+1)%u].p,l=d[0]-m[0],i=d[1]-m[1],f=Math.hypot(l,i);if(f<1e-5)continue;const r=a?1:-1,p=[-i/f*r,0,l/f*r],w=n(m[0],m[1]),b=n(d[0],d[1]),x=h[v].s,z=v+1<u?h[v+1].s:x+f;sa(t,[m[0],w-s,m[1]],[d[0],b-s,d[1]],[d[0],b,d[1]],[m[0],w,m[1]],[x,0],[z,0],[z,s],[x,s],p)}}function Qh(t,o,e){if(io(t,o,e))return 0;let n=1/0;const s=e.length;for(let c=0;c<s;c++){const a=e[c],h=e[(c+1)%s];n=Math.min(n,Kr(t,o,a[0],a[1],h[0],h[1]))}return n}function tf(t){const[o,e]=wn(t,0),n=Fn.cx,s=Fn.cz;for(let c=0;c+1<Wn.length;c++){const[a,h]=Wn[c],[u,v]=Wn[c+1],m=u-a,d=v-h,l=n*d-s*m;if(Math.abs(l)<1e-9)continue;const i=((a-o)*d-(h-e)*m)/l,f=((a-o)*s-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function ef(t,o,e){const n=el(),s=P1.every(([c,a])=>Number.isFinite(c)&&Number.isFinite(a))?P1:dn.centreRowPalms.items.map(c=>c.at);{const c=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),u=o(t.concrete),v=o(t.base.lawn),m=x=>x<=134.58?-.95:x<=135.8?yt(-.95,-2.18,cn(134.58,135.8,x)):x<=140.1?-2.18:yt(-2.18,-2.02,cn(140.1,140.5,x)),d=x=>x<=134?.95:x<=135.8?yt(.95,2.02,cn(134,135.8,x)):x<=140.1?2.02:yt(2.02,1.9,cn(140.1,140.5,x)),l=x=>yt(0,.006,cn(123,124.2,x)),i=(x,z,y=0)=>{const[S,M]=Ue(x,z);return[S,kt(S,M)+y,M]},f=[],r=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)f.push(yt(x,z,M/S))};r(123,134,.5),r(134,134.58,.3),r(134.58,135.8,.3),r(135.8,140.1,.45),r(140.1,140.5,.25),f.push(140.5);for(let x=0;x+1<f.length;x++){const z=f[x],y=f[x+1],S=m(z),M=d(z),k=m(y),A=d(y),T=l(z),E=l(y),G=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let D=0;D<4;D++)kn(c,i(z,G[D],T),i(z,G[D+1],T),i(y,P[D+1],E),i(y,P[D],E));const I=i(z,S,T),q=i(y,k,E),L=i(z,M,T),R=i(y,A,E);c.quad([q[0],q[1]-.45,q[2]],[I[0],I[1]-.45,I[2]],I,q),c.quad([L[0],L[1]-.45,L[2]],[R[0],R[1]-.45,R[2]],R,L)}{const z=l(140.5),y=i(140.5,m(140.5),z),S=i(140.5,d(140.5),z);c.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of p)for(let z=0;z<x.segs;z++){const y=yt(x.o0,x.o1,z/x.segs),S=yt(x.o0,x.o1,(z+1)/x.segs);lo(a,[i(x.s0,y,.011),i(x.s0,S,.011),i(x.s1,S,.011),i(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;lo(h,[i(x.s-z,x.o-y,.012),i(x.s-z,x.o+y,.012),i(x.s+z,x.o+y,.012),i(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;lo(k,[i(x.s-S,x.o-M,A),i(x.s-S,x.o+M,A),i(x.s+S,x.o+M,A),i(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const T=yt(x,z,A/M),E=yt(x,z,(A+1)/M);for(let G=0;G<k;G++){const P=yt(y,S,G/k),I=yt(y,S,(G+1)/k);kn(v,i(T,P,.004),i(T,I,.004),i(E,I,.004),i(E,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const c=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),u=o(t.base.lawn),v=o(t.plaster);Fi(c,Wn,.95,.95,1,2,(b,x)=>kt(b,x)+.003,.45,v);for(const b of Jl.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=_e(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=pt(y,S,0),[T,E]=pt(y,b.end,0),G=kt(k,A),P=kt(T,E),I=Math.max(.05,P-G),q=Math.min(G,P)-.25,L=-.95,R=b.across[1],D=(X,it,at)=>{const[gt,Gt]=pt(y,X,it);return[gt,at,Gt]};if(M[0]>S+.02){const X=G+.006;lo(c,[D(S,L,X),D(S,R,X),D(M[0],R,X),D(M[0],L,X)],.032,X-.032),lo(a,[D(S,L,X-.032),D(S,R,X-.032),D(M[0],R,X-.032),D(M[0],L,X-.032)],.1,q)}M.forEach((X,it)=>{const at=it+1<M.length?M[it+1]:b.end,[gt,Gt]=pt(y,at,(L+R)*.5),Ot=G+I*(it+1)/M.length+.008,jt=it+1===M.length?P+.008:Math.max(Ot,kt(gt,Gt)+.008),Jt=jt-.032;lo(a,[D(X,L,Jt),D(X,R,Jt),D(at,R,Jt),D(at,L,Jt)],.1,q);const o0=Math.min(X+.085,at);lo(h,[D(X,L,jt),D(X,R,jt),D(o0,R,jt),D(o0,L,jt)],.032,Jt),at>o0+.005&&lo(c,[D(o0,L,jt),D(o0,R,jt),D(at,R,jt),D(at,L,jt)],.032,Jt)});const j=R,C=.95,F=8,K=Math.max(.1,b.end-S),ot=X=>{const it=So((X-S)/K,0,1),[at,gt]=pt(y,X,(j+C)*.5),Gt=yt(G,P,it);return it<=.001||it>=.999?Gt+.006:Math.max(Gt,kt(at,gt))+.008};for(let X=0;X<F;X++){const it=yt(S,b.end,X/F),at=yt(S,b.end,(X+1)/F),gt=ot(it),Gt=ot(at);lo(c,[D(it,j,gt),D(it,C,gt),D(at,C,Gt),D(at,j,Gt)],.038),lo(a,[D(it,j,gt-.038),D(it,C,gt-.038),D(at,C,Gt-.038),D(at,j,Gt-.038)],.1,q)}}const{offset:m,thickness:d,coping:l,below:i}=u1.wall,f=u1.lawnBelowPath;for(const[b,x]of u1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=yt(b,x,M/z),A=tf(k),T=wn(k,A),E=wn(k,m),G=wn(k,m+d),P=wn(k,Math.max(m+d+.3,A-.95)),I=kt(T[0],T[1])-f,q=kt(E[0],E[1]),L=Math.min(q,I)-i,R=Math.max(I,q+.08)+l;return{outer:E,inner:G,edge:P,lawnY:I,footY:L,wallTopY:R}});A1(v,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],T=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];kn(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[T[0],k.lawnY,T[1]],[k.inner[0],k.lawnY,k.inner[1]]),kn(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[T[0],k.lawnY,T[1]])}for(const S of[y[0],y[y.length-1]]){const M=T1([S.inner,S.edge],1,!1).map(A=>A.p),k=Cc(M,!1);A1(v,M.map((A,T)=>{const E=k[T].nx*.09,G=k[T].nz*.09,P=Math.min(kt(A[0],A[1]),S.lawnY)-i;return{left:[A[0]-E,A[1]-G],right:[A[0]+E,A[1]+G],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const r=Vo("picasso-west-lawn-strip");Co(u,r,1.5,(b,x)=>kt(b,x)+.04),Es(v,r,.12,.06,.45,kt,!0,1);const p=Vo("picasso-west-brick-path"),w=o(t.base.terracotta);Co(w,p,1.5,(b,x)=>kt(b,x)+.012),Fs(w,p,1.5,(b,x)=>kt(b,x)+.012,.45);{const b=[p[1],p[2],p[3]],x=o(t.concrete),z=o(t.base.pot);Es(x,b,.18,.018,.22,kt,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],T=b[k+1],E=Math.hypot(T[0]-A[0],T[1]-A[1]);if(E<.05)continue;const G=_e(A,[T[0]-A[0],T[1]-A[1]]),P=Math.max(1,Math.floor(E/S));for(let I=0;I<P;I++){const q=(I+.5)*(E/P)-M*.5,L=q+M,R=(D,j)=>{const[C,F]=pt(G,D,j);return[C,kt(C,F)+.03,F]};lo(z,[R(q,-y),R(q,y),R(L,y),R(L,-y)],.06)}}}}{const c=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),u=o(t.concrete),v=o(t.plaster),m=o(t.base.soil),d=o(t.base.lawn),l=o(t.base.terracotta);Co(c,ja,2,(E,G)=>kt(E,G)),Fs(c,ja,2,(E,G)=>kt(E,G),.45),Co(c,Ra,2,(E,G)=>kt(E,G)-.002),Fs(c,Ra,2,(E,G)=>kt(E,G)-.002,.45);const i=(E,G)=>kt(E,G)+.016,f=.11;for(const[E,G]of[[2,74],[79,97.5]]){Fo(a,Fn,E,G,2.95-f*.5,2.95+f*.5,1.2,.2,i);const P=Math.round((G-E)/2.5);for(let I=0;I<=P;I++){const q=I===P?G:E+I*2.5;Fo(a,Fn,q-f*.5,q+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[r,p]=ss.centreRow.points,w=Math.hypot(p[0]-r[0],p[1]-r[1]),b=_e(r,[p[0]-r[0],p[1]-r[1]]),x=s.map(([E,G])=>U0(b,E,G)[0]),z=(E,G)=>x.some(P=>Math.abs(E-P)<G),y=Math.ceil(w/1);for(let E=0;E<y;E++){const G=yt(0,w,E/y),P=yt(0,w,(E+1)/y);z((G+P)*.5,.65)||Fo(a,b,G,P,-.06,.06,1,.2,i)}const S=Math.floor(w/2.5);for(let E=0;E<=S;E++){const G=Math.min(w,E*2.5);z(G,.85)||(Fo(a,b,G-f*.5,G+f*.5,-4.8,0,.2,1.2,i),Fo(a,b,G-f*.5,G+f*.5,0,4.8,.2,1.2,i))}const[M,k]=ss.southRow.points,A=_e(M,[k[0]-M[0],k[1]-M[1]]),T=[0,3.2,6.4,8.9,11.4,14];Fo(a,A,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const E of T)Fo(a,A,E-f*.5,E+f*.5,-2.5,2.2,.2,1.2,i);for(const[E,G]of[[0,3.2],[3.2,6.4]]){const P=(E+G)*.5,I=-.25,q=.68;Fo(h,A,P-q,P+q,I-q,I+q,q,q,i);const L=(C,F)=>kt(C,F)+.02,R=.09;Fo(a,A,P-q-R,P+q+R,I-q-R,I-q,q,.1,L),Fo(a,A,P-q-R,P+q+R,I+q,I+q+R,q,.1,L),Fo(a,A,P-q-R,P-q,I-q,I+q,.1,q,L),Fo(a,A,P+q,P+q+R,I-q,I+q,.1,q,L);const D=(C,F)=>{const[K,ot]=pt(A,P-C,I+F);return[K,L(K,ot),ot]},j=(C,F,K,ot)=>{kn(a,D(C,K),D(F,K),D(F,ot),D(C,ot))};{const X=D(-.1,.34);for(let it=0;it<8;it++){const at=it/8*Math.PI*2,gt=(it+1)/8*Math.PI*2,Gt=D(-.1+Math.cos(at)*.075,.34+Math.sin(at)*.075),Ot=D(-.1+Math.cos(gt)*.075,.34+Math.sin(gt)*.075);Dr(a,X,Gt,Ot,[X[0],X[2]],[Gt[0],Gt[2]],[Ot[0],Ot[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),kn(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const X=115*Math.PI/180,it=348*Math.PI/180,at=12;for(let gt=0;gt<at;gt++){const Gt=yt(X,it,gt/at),Ot=yt(X,it,(gt+1)/at),jt=Math.cos(Gt),Jt=Math.sin(Gt),o0=Math.cos(Ot),l0=Math.sin(Ot);kn(a,D(-.1+jt*.14,-.17+Jt*.14),D(-.1+jt*.22,-.17+Jt*.22),D(-.1+o0*.22,-.17+l0*.22),D(-.1+o0*.14,-.17+l0*.14))}}}{const q=K=>-.32*Math.sin(So((K-1.5)/7,0,1)*Math.PI),L=K=>{const[ot,X]=pt(A,K,1.95),it=kt(ot,X)+.008,at=2.38+q(K),gt=Math.max(at+.92,3.28),[Gt,Ot]=pt(A,K,at),[jt,Jt]=pt(A,K,gt),o0=Math.max(kt(Gt,Ot)+.28,kt(jt,Jt)+.16);return{yFoot:it,yTop:o0}},R=L(2.452),D=L(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,C=(K,ot,X,it)=>{const[at,gt]=pt(A,K,ot);return[at,yt(it.yFoot,it.yTop,X),gt]},F=4;for(let K=0;K<F;K++){const ot=K/F,X=(K+1)/F,it=yt(1.95,3.25,ot),at=yt(1.95,3.25,X);lo(u,[C(2.452,it,ot,R),C(2.452,at,X,R),C(3.948,at,X,D),C(3.948,it,ot,D)],.14,j)}}{const[E,G]=yo.binYard.front,P=_e(E,[G[0]-E[0],G[1]-E[1]]);Fo(a,P,5.2,7.3,-2.35,-2.25,1,.1,i),Fo(a,P,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const G=g2,I=G-.24,[q,L]=uc,R=Array.from({length:36},(F,K)=>{const ot=K/36*Math.PI*2,X=Math.cos(ot),it=Math.sin(ot),at=[q+X*G,L+it*G],gt=[q+X*I,L+it*I],Gt=kt(at[0],at[1]),Ot=kt(gt[0],gt[1]);return{left:at,right:gt,base:Math.min(Gt,Ot)-.12,top:Math.max(Gt,Ot)+.18}});ol(v,R);const D=3,j=(F,K)=>{const ot=K/36*Math.PI*2,X=q+Math.cos(ot)*F,it=L+Math.sin(ot)*F;return[X,kt(X,it)+.14,it]},C=[q,kt(q,L)+.14,L];for(let F=0;F<36;F++){const K=(F+1)%36,ot=(I+.02)/D,X=j(ot,F),it=j(ot,K);Dr(m,C,it,X,[q,L],[it[0],it[2]],[X[0],X[2]]);for(let at=1;at<D;at++){const gt=(I+.02)*at/D,Gt=(I+.02)*(at+1)/D;kn(m,j(gt,F),j(Gt,F),j(Gt,K),j(gt,K))}}}for(const[E,G]of s){const P={ox:E,oz:G,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},I=.44,q=[pt(P,-I,-I),pt(P,I,-I),pt(P,I,I),pt(P,-I,I)];Es(v,q,.12,.16,.1,kt,!0,.5);const L=.4,R=kt(E,G)+.13,D=(j,C)=>{const[F,K]=pt(P,j,C);return[F,R,K]};lo(m,[D(-L,-L),D(-L,L),D(L,L),D(L,-L)],.14)}{const E=Vo("picasso-gatehouse-island"),G=Vo("picasso-gatehouse-lawn");Co(l,E,1.5,(I,q)=>kt(I,q)+.15),Es(v,E,.18,.165,.12,kt,!0,.8),Co(d,G,1.2,(I,q)=>kt(I,q)+.195),Es(v,G,.14,.215,.08,kt,!0,.8);const P=Vo("picasso-entry-planter");Co(m,P,1,(I,q)=>kt(I,q)+.22),Es(v,P,.18,.25,.12,kt,!0,.7)}}{const c=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),u=o(t.base.soil),v=o(t.gravel),m=o(t.base.coping),d=o(t.base.poolTile),[l,i]=ss.southRow.points,f=_e(l,[i[0]-l[0],i[1]-l[1]]),r=[-f.cx,0,-f.cz],p=-1.2,w=2.45,b=3.95,x=13.4,z=q=>{const L=So((q-1.5)/7,0,1);return-.32*Math.sin(L*Math.PI)},y=q=>{const L=2.38+z(q),R=L+.44,D=Math.max(R+.48,3.28),[j,C]=pt(f,q,L),[F,K]=pt(f,q,R),[ot,X]=pt(f,q,D),it=kt(j,C),at=Math.max(it+.28,kt(ot,X)+.16),gt=(it+at)*.5;return{c1:L,c2:R,c3:D,x1:j,z1:C,x2:F,z2:K,x3:ot,z3:X,y0:it,y1:gt,y2:at}},S=[[p,w,8],[b,x,20]];for(const[q,L,R]of S){for(let D=0;D<R;D++){const j=yt(q,L,D/R),C=yt(q,L,(D+1)/R),F=y(j),K=y(C);sa(c,[F.x1,F.y0-.02,F.z1],[K.x1,K.y0-.02,K.z1],[K.x1,K.y1-.025,K.z1],[F.x1,F.y1-.025,F.z1],[j,0],[C,0],[C,.154],[j,.154],r);const[ot,X]=pt(f,j,F.c1-.02),[it,at]=pt(f,C,K.c1-.02);lo(a,[[ot,F.y1,X],[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[it,K.y1,at]],.032),sa(c,[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[K.x2,K.y2-.025,K.z2],[F.x2,F.y2-.025,F.z2],[j,0],[C,0],[C,.154],[j,.154],r);const[gt,Gt]=pt(f,j,F.c2-.02),[Ot,jt]=pt(f,C,K.c2-.02);lo(a,[[gt,F.y2,Gt],[F.x3,F.y2,F.z3],[K.x3,K.y2,K.z3],[Ot,K.y2,jt]],.035)}for(const[D,j]of[[q,q+.06],[L-.06,L]]){const C=y(D),F=y(j),K=Math.min(C.y0,F.y0)-.14,ot=(X,it,at)=>{const[gt,Gt]=pt(f,X,it);return[gt,at,Gt]};lo(h,[ot(D,C.c1+.004,C.y1-.025),ot(D,C.c2+.004,C.y1-.025),ot(j,F.c2+.004,F.y1-.025),ot(j,F.c1+.004,F.y1-.025)],.12,K),lo(h,[ot(D,C.c2+.004,C.y2-.025),ot(D,C.c3,C.y2-.025),ot(j,F.c3,F.y2-.025),ot(j,F.c2+.004,F.y2-.025)],.14,K)}}const M=hs.parterre.corners,k=Vo("picasso-formal-garden-courtyard"),[A]=U0(f,Qs[0][0],Qs[0][1]),[T]=U0(f,Qs[1][0],Qs[1][1]),E=[pt(f,A,3.25),pt(f,T,3.25),k[1],k[0],k[10],k[9],Qs[3],Qs[4]],G=(q,L)=>{const[R,D]=U0(f,q,L),j=kt(q,L);if(R>=p-.5&&R<=x+.5&&D<5.65){const C=y(So(R,p,x)),F=Math.max(.02,C.y2-kt(C.x3,C.z3));return j+yt(F,.02,cn(3.25,5.65,D))}return j+.02};Co(a,E,1.8,G),Fs(a,E,1.8,G,.45),Co(a,k,1.8,(q,L)=>kt(q,L)+.02,[M]),Fs(a,k,1.8,(q,L)=>kt(q,L)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Es(h,P,.2,.24,.12,kt,!0,.7),Co(u,hr(P,.08),1,(q,L)=>kt(q,L)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Es(h,I,.2,.24,.12,kt,!0,.7),Co(u,hr(I,.08),1,(q,L)=>kt(q,L)+.18),Es(h,M,hs.parterre.kerb.width,hs.parterre.kerb.height,.14,kt,!0,.9),Co(v,hr(M,hs.parterre.kerb.width*.45),1.5,(q,L)=>kt(q,L)+.04);{const{centre:q,outerRadius:L,rimHeight:R,tierHeight:D}=hs.parterre.fountain,[j,C]=q,F=kt(j,C)+.04,K=L-.2,ot=[[L+.04,-.1],[L,R-.06],[L+.05,R-.05],[L+.05,R],[K-.02,R],[K-.02,R-.06],[K,R-.06],[K,.08]];Ni(m,j,F,C,ot,32),Bi(d,j,F+R-.08,C,K-.01,32),Ni(m,j,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Bi(d,j,F+.92,C,.56,24)}}{const c=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),u=o(t.base.junctionStone),v=o(t.base.ironBlack),m=o(t.castIronGrate),d=o(t.base.terracotta),l=[dc[0],...fc];Fi(c,l,3.2,3.2,1.5,4,kt,.45),Fo(c,gs,0,24,-12,-3,2,2.25,(x,z)=>kt(x,z)-.005,(x,z,y,S)=>[y,S]);const i=Vo("picasso-hotel-apron");Co(c,i,2,(x,z)=>kt(x,z)-.004),Fs(c,i,2,(x,z)=>kt(x,z)-.004,.45);const f=Vo("picasso-beach-road-forecourt");Co(c,f,2,(x,z)=>kt(x,z)-.004),Fs(c,f,2,(x,z)=>kt(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=S1(y,S),[k,A]=vo(So(M,24,68),7.2);return Math.min(kt(y,S),kt(k,A)+.08)-.007};Co(c,x,1.5,z),Fs(c,x,1.5,z,.55)}const r=Vo("picasso-service-pavement");Co(a,r,1.2,(x,z)=>kt(x,z)+.12),Fs(a,r,1.2,(x,z)=>kt(x,z)+.12,.48);const p=[r[0],r[14],r[13],r[12]];Es(u,p,.14,.125,.45,kt,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,T,E]=x[M],[G,P,I,q]=x[M+1],L=Math.max(2,Math.ceil((G-k)/1.4));for(let R=0;R<L;R++){const D=R/L,j=(R+1)/L,C=yt(k,G,D),F=yt(k,G,j),K=yt(A,P,D),ot=yt(A,P,j),X=yt(T,I,D),it=yt(T,I,j),at=kt(...vo(C,K))+yt(E,q,D),gt=kt(...vo(F,ot))+yt(E,q,j),[Gt,Ot]=vo(C,K),[jt,Jt]=vo(F,ot),[o0,l0]=vo(C,X),[N0,f0]=vo(F,it);M===0&&R===0&&z.push([Gt,Ot]),z.push([jt,Jt]),lo(a,[[o0,at,l0],[Gt,at,Ot],[jt,gt,Jt],[N0,gt,f0]],.52)}}Es(u,z,.14,.09,.48,kt,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],T=Math.hypot(A[0]-k[0],A[1]-k[1]);if(T<.05)continue;const E=_e(k,[A[0]-k[0],A[1]-k[1]]),G=Math.max(2,Math.ceil(T/1.4));for(let P=0;P<G;P++){const I=yt(0,T,P/G),q=yt(0,T,(P+1)/G),[L,R]=pt(E,I,-.78),[D,j]=pt(E,q,-.78),[C,F]=pt(E,I,.3),[K,ot]=pt(E,q,.3),X=kt(L,R)+.06,it=kt(D,j)+.06;P===0&&S.push([L,R]),S.push([D,j]),lo(a,[[C,X,F],[L,X,R],[D,it,j],[K,it,ot]],.52)}}Es(u,S,.14,.07,.48,kt,!1,.8)}{const x=yo.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,T)=>{const[E,G]=vo(k,A);return[E,kt(E,G)+T,G]};for(let k=0;k<S;k++){const A=yt(x.to,x.from,k/S),T=yt(x.to,x.from,(k+1)/S),E=yt(.01,x.rise,k/S),G=yt(.01,x.rise,(k+1)/S);lo(a,[M(A,y,E),M(A,z,E),M(T,z,G),M(T,y,G)],.14)}lo(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Vo("picasso-beach-lane-concrete");Co(a,w,1.6,(x,z)=>kt(x,z)-.008),Fs(a,w,1.6,(x,z)=>kt(x,z)-.008,.45),Fo(h,_a,0,qa,-1.7,1.7,1,.85,(x,z)=>kt(x,z)+.004,(x,z)=>[x,-z]);{const x=qa-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,T]=Js(S,M);return[A,kt(A,T)+k,T]};for(let S=0;S<z;S++){const M=yt(0,x,S/z),k=yt(0,x,(S+1)/z);lo(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}Es(u,[Js(0,-1.65),Js(x,-1.65)],.14,.125,.45,kt,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,T=z+M,E=x-k,G=x+k,P=(C,F,K)=>{const[ot,X]=Js(C,F);return[ot,kt(ot,X)+K,X]},I=.035,q=Math.max(4,Math.round(y/.5));lo(v,[P(E,T,.008),P(E,A,.008),P(G,A,.008),P(G,T,.008)],.045),lo(v,[P(E,T,.015),P(E,A,.015),P(E+I,A,.015),P(E+I,T,.015)],.04),lo(v,[P(G-I,T,.015),P(G-I,A,.015),P(G,A,.015),P(G,T,.015)],.04),lo(v,[P(E,A+I,.015),P(E,A,.015),P(G,A,.015),P(G,A+I,.015)],.04),lo(v,[P(E,T,.015),P(E,T-I,.015),P(G,T-I,.015),P(G,T,.015)],.04);const L=A+I,R=T-I,D=E+I,j=G-I;for(let C=0;C<q;C++){const F=yt(L,R,C/q),K=yt(L,R,(C+1)/q),ot=C/q*y,X=(C+1)/q*y;Mc(m,P(D,F,.016),P(D,K,.016),P(j,K,.016),P(j,F,.016),[ot,0],[X,0],[X,.5],[ot,.5])}};b(16,0,3.3,.38);{const[x,z]=bn.mouth.grate.centre,[y,S]=U0(_a,x,z);b(y,-S,bn.mouth.grate.length,bn.mouth.grate.width)}Fo(d,_a,34.95,qa,-5.5,6.5,.55,.85,(x,z)=>kt(x,z)-.02,(x,z,y,S)=>[y,S]),Fo(d,_a,qa,40,-5.5,6.5,.85,.85,(x,z)=>kt(x,z)+.003,(x,z,y,S)=>[y,S]),Fs(d,[Js(34.95,5.5),Js(34.95,-6.5),Js(40,-6.5),Js(40,5.5)],1.5,(x,z)=>kt(x,z)-.02,.45)}{const c=o(e),a=[dc[0],...fc],h=[Ue(123,0),Ue(140.5,0)],u=Vo("picasso-service-pavement"),v=[ja,Ra,Qs,Vo("picasso-formal-garden-courtyard"),u,Vo("picasso-hotel-apron"),Vo("picasso-beach-road-forecourt"),Vo("picasso-beach-lane-concrete"),Vo("picasso-west-lawn-strip"),Vo("picasso-west-brick-path")],m=(z,y)=>{let S=Math.min(Math.max(0,vs(z,y,a)-3.2),Math.max(0,vs(z,y,Wn)-1),Math.max(0,vs(z,y,k1)-3),Math.max(0,vs(z,y,h)-2.2));if(S>0){for(const L of v)if(S=Math.min(S,Qh(z,y,L)),S===0)break}const M=cn(-112,-118,z)*cn(-32,-38,y),k=yt(.1,.12,M);let A=S<=4?.35:yt(.35,k,cn(4,8,S)),T=kt(z,y);const[E,G]=S1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,I=E>=20&&E<=78&&G>=-4&&G<=8;if((P||I)&&(A=Math.max(A,.45),I||G<=9.5)){const[L,R]=vo(So(E,20,74),7.5);T=Math.min(T,kt(L,R))}let q=T-A;return y>=100&&z>=10?q=Math.min(q,-2.65):y>=102.5&&z>=-60&&(q=Math.min(q,-2.05)),q},d=Ue(123,-6),l=Ue(123,3),i=Math.max(-75,Ue(123,0)[0]+18),f=[d,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Uo.z0],[Uo.x1,Uo.z0],[Uo.x1,Uo.z1],[-84,Uo.z1],[-84,34],l];Co(c,f,2,m,[u]);const r=(z,y,S)=>{const M=T1(z,y,!1),k=(A,T,E,G,P,I,q,L,R)=>{const D=Math.max(P,q),j=Math.max(I,L),C=Math.min(P,q)-.04,F=Math.min(I,L)-.04,ot=P+I>=q+L?R:[-R[0],0,-R[2]];sa(c,[A[0],C,A[1]],[T[0],F,T[1]],[T[0],j,T[1]],[A[0],D,A[1]],[E,C],[G,F],[G,j],[E,D],ot)};for(let A=0;A+1<M.length;A++){const T=M[A].p,E=M[A+1].p,G=M[A].s,P=M[A+1].s,I=E[0]-T[0],q=E[1]-T[1],L=Math.hypot(I,q);if(L<1e-5)continue;const R=[-q/L,0,I/L],D=m(T[0],T[1]),j=m(E[0],E[1]),C=S(T[0],T[1]),F=S(E[0],E[1]),K=D-C,ot=j-F;if(K*ot<-1e-6){const X=-K/(ot-K),it=[yt(T[0],E[0],X),yt(T[1],E[1],X)],at=yt(G,P,X),gt=yt(D,j,X);k(T,it,G,at,D,gt,C,gt,R),k(it,E,at,P,gt,j,gt,F,R)}else k(T,E,G,P,D,j,C,F,R)}};r([[-145,-35],[-118,-35],d],1,()=>0),r([l,[-84,34],[-84,Uo.z1],[i,Uo.z1]],1,()=>0);const p=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>Ue(123,z)),x=z=>z<=-5?yt(0,p,So(z+6,0,1)):z>=2?yt(p,0,So(z-2,0,1)):p;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],T=k[1]-M[1],E=Math.hypot(A,T);if(E<1e-5)continue;const G=[-T/E,0,A/E],P=m(M[0],M[1]),I=m(k[0],k[1]),q=x(y),L=x(S),R=P-q,D=I-L,j=(C,F,K,ot,X,it,at,gt)=>{const Gt=Math.max(X,at),Ot=Math.max(it,gt),jt=Math.min(X,at)-.04,Jt=Math.min(it,gt)-.04,o0=X+it>=at+gt?G:[-G[0],0,-G[2]];sa(c,[C[0],jt,C[1]],[F[0],Jt,F[1]],[F[0],Ot,F[1]],[C[0],Gt,C[1]],[K,jt],[ot,Jt],[ot,Ot],[K,Gt],o0)};if(R*D<-1e-6){const C=-R/(D-R),F=[yt(M[0],k[0],C),yt(M[1],k[1],C)],K=yt(y,S,C),ot=yt(P,I,C);j(M,F,y,K,P,ot,q,ot),j(F,k,K,S,ot,I,ot,L)}else j(M,k,y,S,P,I,q,L)}}{const c=o(t.sea),a=-120,h=220,u=106,v=330,m=-2.6,d=1.2,l=12,i=8;for(let f=0;f<l;f++){const r=yt(a,h,f/l),p=yt(a,h,(f+1)/l);for(let w=0;w<i;w++){const b=yt(u,v,w/i),x=yt(u,v,(w+1)/i),z=yt(m,d,w/i),y=yt(m,d,(w+1)/i);Mc(c,[r,z,b],[p,z,b],[p,y,x],[r,y,x],[r,b],[p,b],[p,x],[r,x])}}}}const Ao=`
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
`;function of(t){if(typeof document>"u")return new i2({color:14540253,roughness:.55});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<o.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new _1(o);return s.colorSpace=qc,s.anisotropy=4,le({key:"x3-sign",params:{map:s},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function sf(t){const o=new Map,e=T=>{let E=o.get(T);return E||(E=of(T),o.set(T,E)),E},n=le({key:"x3-asphalt",surface:Ao+`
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
}`}),s=le({key:"x3-stripe",surface:Ao+`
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
}`}),c=le({key:"x3-blue-paint",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=le({key:"x3-concrete",surface:Ao+`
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
}`}),h=le({key:"x3-lane-concrete",surface:Ao+`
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
}`}),u=le({key:"x3-azulejo",surface:Ao+`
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
}`}),v=le({key:"x3-gravel",surface:Ao+`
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
}`}),m=le({key:"x3-bin-dado",surface:Ao+`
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
}`}),d=le({key:"x3-plaster",surface:Ao+`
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
}`}),l=le({key:"x3-sandstone",surface:Ao+`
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
}`}),i=le({key:"x3-red-stripe",surface:Ao+`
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
}`}),f=le({key:"x3-blue-bollard",surface:Ao+`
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
}`}),r=le({key:"x3-car-paint",surface:Ao+`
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
}`}),p=le({key:"x3-car-glass",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=le({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=le({key:"x3-yellow-bin",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=le({key:"x3-green-igloo",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=le({key:"x3-grey-bin",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=le({key:"x3-maroon-metal",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=le({key:"x3-foliage",params:{side:Xo},translucency:!0,surface:Ao+`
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
}`}),M=le({key:"x3-sea",surface:`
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
}`}),k=le({key:"x3-breeze-block",surface:Ao+`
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
}`}),A=le({key:"x3-cast-grate",surface:Ao+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:c,concrete:a,laneConcrete:h,azulejo:u,gravel:v,binDado:m,plaster:d,sandstone:l,redStripe:i,blueBollard:f,carPaint:r,carGlass:p,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const St=(t,o,e)=>new ht(t,o,e);function nf(t,o,e){let n=e[0],s=1/0;for(let c=0;c+1<e.length;c++){const[a,h]=e[c],[u,v]=e[c+1],m=u-a,d=v-h,l=m*m+d*d,i=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-h)*d)/l)):0,f=a+m*i,r=h+d*i,p=(t-f)*(t-f)+(o-r)*(o-r);p<s&&(s=p,n=[f,r])}return n}function fr(t,o){const[e,n]=nf(t,o,Wn);return kt(e,n)-.03}function ao(t,o,e,n,s,c,a,h,u,v,m){const d=-s,l=n,i=(f,r,p)=>[o+n*f+d*p,r,e+s*f+l*p];t.quad(i(c,v,u),i(a,v,u),i(a,m,u),i(c,m,u)),t.quad(i(a,v,h),i(c,v,h),i(c,m,h),i(a,m,h)),t.quad(i(a,v,u),i(a,v,h),i(a,m,h),i(a,m,u)),t.quad(i(c,v,h),i(c,v,u),i(c,m,u),i(c,m,h)),t.quad(i(c,m,u),i(a,m,u),i(a,m,h),i(c,m,h)),t.quad(i(c,v,h),i(a,v,h),i(a,v,u),i(c,v,u))}function ds(t,o,e){const[n,s,c,a]=o,[h,u,v,m]=e;t.quad(a,c,v,m),t.quad(s,n,h,u),t.quad(c,s,u,v),t.quad(n,a,m,h),t.quad(m,v,u,h),t.quad(n,s,c,a)}function Fc(t,o,e,n,s,c,a,h){const u=new ht(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),v=o.clone().add(new ht(Math.cos(e)*n,c-a,Math.sin(e)*n)),m=o.clone().lerp(v,.48);m.y+=a*.28,t.seed=h,t.quad(Ke(o),Ke(m.clone().add(u)),Ke(v),Ke(m.sub(u)))}function fo(t,o,e,n,s,c,a,h){const u=e.clone().normalize(),v=Math.abs(u.y)>.92?St(1,0,0):St(0,1,0),m=u.clone().cross(v).normalize(),d=m.clone().cross(u).normalize(),l=Math.cos(c),i=Math.sin(c),f=m.clone().multiplyScalar(l).addScaledVector(d,i).multiplyScalar(s*.5),r=d.clone().multiplyScalar(l).addScaledVector(m,-i),p=o.clone().addScaledVector(u,n),w=o.clone().addScaledVector(u,n*.48).addScaledVector(r,a);t.seed=h,t.quad(Ke(o),Ke(w.clone().add(f)),Ke(p),Ke(w.clone().sub(f)))}function zc(t,o,e,n,s,c,a,h,u,v,m){const d=n.clone().addScaledVector(s,c);a0(t,n,d,.011,.004,4);for(let l=0;l<u;l++){const i=.25+.75*l/Math.max(1,u-1),f=n.clone().lerp(d,i),r=l*2.39996+e()*.55,p=a*g(e,.78,1.22),w=h*g(e,.8,1.2),b=p*g(e,.22,.65),x=p*g(e,.16,.44);Fc(o,f,r,p,w,b,x,g(e,v,m))}}function rn(t,o,e,n,s,c,a,h=18,u){const v=u??kt(s,c),m=n()*Math.PI*2,d=g(n,.18,.52),l=11;let i=St(s,v-.18,c);for(let p=1;p<=l;p++){const w=p/l,b=Math.sin(w*Math.PI*.78)*d,x=St(s+Math.cos(m)*b,v-.18+(a+.18)*w,c+Math.sin(m)*b),z=yt(.29,.145,(p-1)/l)*(p===1?1.12:1),y=yt(.29,.145,w)*(1+.05*(p%2*2-1));a0(t,i,x,z,y,7),i=x}const f=i.clone().add(St(0,.34,0));a0(t,i.clone().add(St(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const w=p/6*Math.PI*2+n()*.3,b=i.clone().add(St(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=i.clone().add(St(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));a0(t,b,x,.036,.012,4)}const r=i.clone().add(St(0,.18,0));for(let p=0;p<h;p++){const w=p<5?0:p<12?1:2,b=p*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*g(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,T=5;let E=r.clone();for(let G=1;G<=T;G++){const P=G/T,I=Math.sin(P*Math.PI*.85)*k+P*P*A,q=r.clone().add(St(x*M*P,I,z*M*P));a0(o,E,q,yt(.028,.008,(G-1)/T),yt(.028,.005,P),4);const L=G===1?1:2;for(let R=0;R<L;R++){const D=(R+.5)/L,j=(G-1+D)/T;if(j<.16)continue;const C=E.clone().lerp(q,D),F=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),K=(.36+.44*F)*g(n,.88,1.12),ot=.055+.03*F,X=g(n,.55,.88);for(const it of[-1,1]){const at=St(y*it*.76+x*.48,.24-.55*j,S*it*.76+z*.48).normalize(),gt=C.clone().addScaledVector(at,K*.52);gt.y+=.05;const Gt=C.clone().addScaledVector(at,K);Gt.y-=K*.36;const Ot=St(x*ot*.5,.02,z*ot*.5);e.seed=X,e.quad(Ke(C),Ke(gt.clone().add(Ot)),Ke(Gt),Ke(gt.clone().sub(Ot)))}}E=q}}}function wa(t,o,e,n,s,c,a,h=0){const u=kt(s,c)+h,v=1.05*a,m=St(s,u-.16-h,c),d=St(s+g(n,-.06,.06),u+v,c+g(n,-.06,.06));a0(t,m,d,.19*a,.15*a,7);const l=13;for(let i=0;i<l;i++){const f=i*2.39996+n()*.25,r=i<4?.88:i<9?.52:.16,p=(.72+n()*.28)*a,w=Math.cos(f),b=Math.sin(f),x=d.clone().add(St(w*p*Math.cos(r),Math.sin(r)*p,b*p*Math.cos(r)));a0(o,d,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=f+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;Fc(e,x,S,M,.095*a,k,A,g(n,.42,.78))}}}function af(t,o,e,n,s,c,a=.16){const h=kt(n,s),u=h+a,v=St(n,u+.68,s);a0(t,St(n,h-.15,s),v,.19,.135,8);const m=St(n,u+c,s);a0(o,v.clone().add(St(0,-.06,0)),m,.115,.062,6);for(let d=0;d<18;d++){const l=d*2.39996+g(e,-.18,.18),i=d/18,f=St(n+Math.cos(l)*.05,u+.56+i*.55,s+Math.sin(l)*.05),r=.28+g(e,.14,.62),p=n+Math.cos(l)*r,w=s+Math.sin(l)*r,b=St(p,f.y+g(e,.16,.34),w),x=u+c*g(e,.62,.98),z=St(p+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(a0(o,f,b,.088,.072,6),a0(o,b,z,.074,.042,6),d%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=St(S,y.y+.16,M),A=St(S,x-g(e,.12,.36),M);a0(o,y,k,.058,.048,6),a0(o,k,A,.05,.03,6)}}}function dr(t,o,e,n,s,c,a=0){const h=kt(n,s),u=St(n,h+a+.42*c,s);a0(t,St(n,h-.14,s),u,.085*c,.065*c,6);for(let v=0;v<20;v++){const m=v/20,d=v*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*c,i=(.58*m-.06)*c,f=.07*c,r=u.clone().add(St(0,(m-.5)*.14*c,0));Fc(o,r,d,l,.075*c,i,f,g(e,.32,.65))}}function Sc(t,o,e,n,s,c=20,a=1,h=1){const u=s.length;if(u<2)return;const v=[];for(let l=0;l<u;l++){const i=s[Math.max(0,l-1)],f=s[Math.min(u-1,l+1)],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p)||1;v.push([p/w,-r/w])}const m=c+1,d=t.vertexCount;for(let l=0;l<u;l++){const[i,f]=s[l],[r,p]=v[l],w=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let b=0;b<=c;b++){const x=b/c*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/c*a;t.vertex([o+z*i,e+f,n+y*i],i<1e-5?[0,p>=0?1:-1,0]:[z*r,p,y*r],S,w)}}for(let l=0;l+1<u;l++)for(let i=0;i<c;i++){const f=d+l*m+i,r=d+l*m+i+1,p=d+(l+1)*m+i,w=d+(l+1)*m+i+1;t.tri(r,f,p),t.tri(r,p,w)}}function xa(t,o,e,n,s,c,a,h=10,u=6){const v=h+1,m=t.vertexCount;for(let d=0;d<=u;d++){const l=-Math.PI*.5+d/u*Math.PI,i=Math.cos(l),f=Math.sin(l);for(let r=0;r<=h;r++){const p=r/h*Math.PI*2,w=Math.cos(p),b=Math.sin(p),x=w*i,z=f,y=b*i;t.vertex([o+x*s,e+z*c,n+y*a],[x,z,y],r/h,d/u)}}for(let d=0;d<u;d++)for(let l=0;l<h;l++){const i=m+d*v+l,f=m+d*v+l+1,r=m+(d+1)*v+l,p=m+(d+1)*v+l+1;t.tri(f,i,r),t.tri(f,r,p)}}function cf(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const c=[];o||c.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],v=n[(h+1)%n.length];c.push([u[0]*.75+v[0]*.25,u[1]*.75+v[1]*.25]),c.push([u[0]*.25+v[0]*.75,u[1]*.25+v[1]*.75])}o||c.push(n[n.length-1]),n=c}return n}function ba(t,o,e,n,s,c,a,h=0,u=.12,v=.38,m=2,d=kt){const l=m>0?cf(n,a,m):[...n],i=l.length;if(i<(a?3:2))return;const r=s*.82*.5,p=c*.93,w=Math.min(.1,p*.2),b=Math.min(.075,r*.28),x=[];for(let M=0;M<i;M++){const k=l[a?(M-1+i)%i:Math.max(0,M-1)],A=l[M],T=l[a?(M+1)%i:Math.min(i-1,M+1)];let E=A[0]-k[0],G=A[1]-k[1];const P=Math.hypot(E,G);P>1e-6&&(E/=P,G/=P);let I=T[0]-A[0],q=T[1]-A[1];const L=Math.hypot(I,q);L>1e-6&&(I/=L,q/=L);let R=P>1e-6&&L>1e-6?E+I:L>1e-6?I:E,D=P>1e-6&&L>1e-6?G+q:L>1e-6?q:G;const j=Math.hypot(R,D)||1;R/=j,D/=j;const C=-D,F=R;let K=1;if(P>1e-6&&L>1e-6){const ot=C*-G+F*E;K=ot>.4?Math.min(1.35,1/ot):1.35}x.push({rx:C,rz:F,scale:K})}const z=l.map(([M,k])=>d(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?i:i-1;for(let M=0;M<S;M++){const k=(M+1)%i,A=z[M]-.14,T=z[k]-.14,E=z[M]+h+p,G=z[k]+h+p,P=E-w,I=G-w;t.quad(y(M,r,A),y(k,r,T),y(k,r*.96,I),y(M,r*.96,P)),t.quad(y(M,r*.96,P),y(k,r*.96,I),y(k,r-b,G),y(M,r-b,E)),t.quad(y(k,-r,T),y(M,-r,A),y(M,-r*.96,P),y(k,-r*.96,I)),t.quad(y(k,-r*.96,I),y(M,-r*.96,P),y(M,-(r-b),E),y(k,-(r-b),G)),t.quad(y(M,-(r-b),E),y(M,r-b,E),y(k,r-b,G),y(k,-(r-b),G)),t.quad(y(M,r,A),y(M,-r,A),y(k,-r,T),y(k,r,T))}if(!a){const M=z[0]-.14,k=z[0]+h+p;t.quad(y(0,-r,M),y(0,r,M),y(0,r-b,k),y(0,-(r-b),k));const A=i-1,T=z[A]-.14,E=z[A]+h+p;t.quad(y(A,r,T),y(A,-r,T),y(A,-(r-b),E),y(A,r-b,E))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%i],T=A[0]-k[0],E=A[1]-k[1],G=Math.hypot(T,E);if(G<.04)continue;const P=T/G,I=E/G,q=-I,L=P,R=Math.max(1,Math.round(G/.19));for(let D=0;D<R;D++){const j=(D+.5+g(e,-.22,.22))/R,C=k[0]+T*j,F=k[1]+E*j,K=d(C,F)+h,ot=c>.9?4:3;for(const X of[-1,1])for(let it=0;it<ot;it++){const at=(it+.5+g(e,-.2,.2))/ot,gt=K+c*(.08+.84*at),Gt=X*r*(it===ot-1?.88:.98),Ot=St(C+q*Gt,gt,F+L*Gt),jt=St(q*X*g(e,.45,.95)+P*g(e,-.75,.75),g(e,-.22,.62),L*X*g(e,.45,.95)+I*g(e,-.75,.75));fo(o,Ot,jt,g(e,.12,.19),g(e,.08,.13),g(e,-1.1,1.1),.02,g(e,u,v))}for(const X of[-.6,0,.6]){const it=X*r+g(e,-.04,.04),at=St(C+q*it,K+c*g(e,.88,.97),F+L*it),gt=St(q*g(e,-.65,.65)+P*g(e,-.75,.75),g(e,.28,.8),L*g(e,-.65,.65)+I*g(e,-.75,.75));fo(o,at,gt,g(e,.13,.2),g(e,.09,.14),g(e,-1.2,1.2),.022,g(e,u,v))}}}}function ya(t,o,e,n,s,c,a=0){const h=kt(n,s)+a,u=St(n,h-.14,s),v=16;for(let m=0;m<v;m++){const d=m<6?0:m<12?1:2,l=m*2.39996+g(e,-.22,.22),i=(d===0?.22:d===1?.52:.76)*c*g(e,.82,1.18),f=(d===0?1.42:d===1?1.12:.78)*c*g(e,.86,1.14),r=Math.cos(l),p=Math.sin(l),w=St(n+r*i,h+f,s+p*i);a0(t,u,w,.026*c,.015*c,5);const b=(d===0?.78:d===1?.88:.74)*c*g(e,.88,1.14),x=(.28+.08*(1-d*.2))*c*g(e,.88,1.14),z=St(r*.82,d===0?.72:d===1?.42:.16,p*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=St(r*.94,d===0?.24:d===1?-.14:-.36,p*.94).normalize(),M=g(e,.44,.82);fo(o,w,z,b*.62,x,g(e,-.35,.35),.045*c,M),fo(o,y,S,b*.58,x*.86,g(e,-.45,.45),.035*c,M+.04)}}function tc(t,o,e,n,s,c,a,h,u=0,v=.14,m=.38,d=kt){const l=h?s.length:s.length-1,i=c*.76,f=a*.9;for(let r=0;r<l;r++){const p=s[r],w=s[(r+1)%s.length],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let G=0;G<A;G++){const P=G/A,I=(G+1)/A,q=p[0]+b*P,L=p[1]+x*P,R=p[0]+b*I,D=p[1]+x*I,j=d(q,L),C=d(R,D),F=i*.5,K=[[q-M*F,j-.12,L-k*F],[R-M*F,C-.12,D-k*F],[R+M*F,C-.12,D+k*F],[q+M*F,j-.12,L+k*F]],ot=[[q-M*F*.94,j+u+f,L-k*F*.94],[R-M*F*.94,C+u+f,D-k*F*.94],[R+M*F*.94,C+u+f,D+k*F*.94],[q+M*F*.94,j+u+f,L+k*F*.94]];ds(t,K,ot)}const E=Math.max(1,Math.round(z/.42));for(let G=0;G<E;G++){const P=(G+.5)/E,I=p[0]+b*P+(n()-.5)*.06,q=p[1]+x*P+(n()-.5)*.06,L=d(I,q),R=L+u,D=St(I,L-.12,q),j=St(I,R+a*g(n,.78,.88),q);a0(o,D,j,.018,.008,4),zc(o,e,n,j.clone(),St((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,v,m);for(const C of[-1,1]){const F=R+a*g(n,.36,.72),K=St(I,F,q),ot=St(M*C,g(n,.08,.45),k*C).normalize();zc(o,e,n,K,ot,c*.44,.21,.11,4,v,m)}}}}function Vi(t,o,e,n,s,c,a,h,u=36,v=0,m=.14,d=.4){const i=a*.84*.5,f=h*.94,r=Math.min(.11,f*.18),p=Math.min(.085,i*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const I=P/u*Math.PI*2,q=Math.cos(I),L=Math.sin(I);w.push(q),b.push(L),x.push(kt(n+q*c,s+L*c))}const z=(P,I,q)=>[n+w[P]*I,q,s+b[P]*I],y=c+i,S=c+i*.98,M=c+i-p,k=Math.max(.2,c-i),A=Math.max(.2,c-i*.98),T=Math.max(.2,c-i+p);for(let P=0;P<u;P++){const I=(P+1)%u,q=x[P]-.12,L=x[I]-.12,R=x[P]+v+f,D=x[I]+v+f,j=R-r,C=D-r;t.quad(z(I,y,L),z(P,y,q),z(P,S,j),z(I,S,C)),t.quad(z(I,S,C),z(P,S,j),z(P,M,R),z(I,M,D)),t.quad(z(P,k,q),z(I,k,L),z(I,A,C),z(P,A,j)),t.quad(z(P,A,j),z(I,A,C),z(I,T,D),z(P,T,R)),t.quad(z(P,T,R),z(I,T,D),z(I,M,D),z(P,M,R)),t.quad(z(I,k,L),z(P,k,q),z(P,y,q),z(I,y,L))}const E=2*Math.PI*c,G=Math.max(u*2,Math.round(E/.21));for(let P=0;P<G;P++){const I=(P+g(e,-.25,.25))/G*Math.PI*2,q=Math.cos(I),L=Math.sin(I),R=-L,D=q,j=kt(n+q*c,s+L*c)+v;for(let C=0;C<3;C++){const F=(C+.5+g(e,-.18,.18))/3,K=j+h*(.14+.78*F),ot=c+i*(C===2?.88:.96),X=St(n+q*ot,K,s+L*ot);for(let it=0;it<2;it++){const at=g(e,-.85,.85),gt=St(q*g(e,.45,.95)+R*at,g(e,-.25,.65),L*g(e,.45,.95)+D*at);fo(o,X,gt,g(e,.16,.24),g(e,.11,.16),g(e,-1.1,1.1),g(e,.015,.035),g(e,m,d))}}for(let C=0;C<2;C++){const F=j+h*(.34+.42*C+g(e,-.06,.06)),K=Math.max(.2,c-i*.94),ot=St(n+q*K,F,s+L*K),X=g(e,-.75,.75),it=St(-q*g(e,.45,.9)+R*X,g(e,-.15,.55),-L*g(e,.45,.9)+D*X);fo(o,ot,it,g(e,.16,.23),g(e,.11,.16),g(e,-1,1),.025,g(e,m,d))}for(const C of[-i*.62,0,i*.62]){const F=c+C+g(e,-.05,.05),K=St(n+q*F,j+h*g(e,.88,.96),s+L*F),ot=St(q*g(e,-.65,.65)+R*g(e,-.75,.75),g(e,.28,.78),L*g(e,-.65,.65)+D*g(e,-.75,.75));fo(o,K,ot,g(e,.17,.25),g(e,.12,.17),g(e,-1.2,1.2),.025,g(e,m,d))}}}function ln(t,o,e,n,s,c,a,h,u,v=.24,m=5,d){const l=d??kt(n,s),i=c*g(e,.34,.42),f=St(n,l-.18,s),r=St(n+g(e,-.14,.14),l+i*.55,s+g(e,-.14,.14)),p=St(n+g(e,-.22,.22),l+i,s+g(e,-.22,.22));a0(t,f,r,v*1.15,v*.92,8),a0(t,r,p,v*.92,v*.74,8);for(let w=0;w<m;w++){const b=w/m*Math.PI*2+g(e,-.35,.35),x=a*g(e,.35,.56),z=(c-i)*g(e,.44,.65),y=p.clone().add(St(Math.cos(b)*x,z,Math.sin(b)*x));a0(t,p,y,v*.52,v*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+g(e,-.22,.22),k=a*g(e,.32,.55),A=(c-i)*g(e,.18,.46),T=y.clone().add(St(Math.cos(M)*k,A,Math.sin(M)*k));a0(t,y,T,v*.28,v*.11,5);for(let E=0;E<4;E++){const G=M+(E-1.5)*.85+e()*.3,P=St(Math.cos(G),g(e,-.15,.58),Math.sin(G)).normalize(),I=y.clone().lerp(T,.55+.45*(E/3));zc(t,o,e,I,P,g(e,.65,1.15),g(e,.42,.68),g(e,.24,.38),7,h,u)}}}}function rf(t,o,e,n,s,c,a,h=.34){const u=kt(n,s),v=c*g(e,.33,.39),m=St(n,u-.22,s),d=St(n+g(e,-.12,.12),u+v*.54,s+g(e,-.12,.12)),l=St(n+g(e,-.18,.18),u+v,s+g(e,-.18,.18));a0(t,m,d,h*1.18,h*.94,8),a0(t,d,l,h*.94,h*.78,8);const i=(p,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=g(e,-.45,.72),S=w*g(e,.08,.68),M=Math.cos(y),k=St(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=p.clone().addScaledVector(k,S),T=k.clone().add(St(g(e,-.35,.35),g(e,-.25,.42),g(e,-.35,.35))),E=g(e,.45,.75),G=E*g(e,.68,.86);fo(o,A,T,E,G,g(e,-1.25,1.25),E*g(e,.08,.18),g(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const w=p/f*Math.PI*2+g(e,-.24,.24),b=p%3===0,x=a*g(e,b?.3:.42,b?.5:.64),z=(c-v)*g(e,b?.48:.28,b?.68:.52),y=l.clone().add(St(Math.cos(w)*x,z,Math.sin(w)*x));a0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+g(e,-.18,.18),k=a*g(e,.32,.56),A=(c-v)*g(e,b?.16:.04,b?.44:.34),T=y.clone().add(St(Math.cos(M)*k,A,Math.sin(M)*k));T.y=Math.max(u+4.35,T.y),a0(t,y,T,h*.28,h*.11,5);const E=y.clone().lerp(T,.58);i(E,.95,10);for(let G=0;G<3;G++){const P=M+(G-1)*.72+g(e,-.22,.22),I=g(e,.85,1.45),q=g(e,-.18,.78),L=y.clone().lerp(T,.7+.3*(G/2)),R=L.clone().add(St(Math.cos(P)*I,q,Math.sin(P)*I));R.y=Math.max(u+4.15,R.y),a0(t,L,R,.036,.012,4),i(R,1.05,14)}}}const r=u+c*.76;for(let p=0;p<18;p++){const w=p*2.39996+e()*.4,b=a*g(e,.14,.72),x=r+(1-b/(a*.85)*.55)*c*.19+g(e,-.4,.45);i(St(n+Math.cos(w)*b,x,s+Math.sin(w)*b),1.15,10)}}function Oo(t,o,e,n,s=3,c=0,a=0){if(o.length<2)return;const h=[],u=[],v=o.length;for(let M=0;M+1<v;M++){const k=o[Math.max(0,M-1)],A=o[M],T=o[M+1],E=o[Math.min(v-1,M+2)],G=e[Math.max(0,M-1)],P=e[M],I=e[M+1],q=e[Math.min(v-1,M+2)],L=M===v-2?s+1:s;for(let R=0;R<L;R++){const D=R/s,j=D*D,C=j*D,F=(K,ot,X,it)=>.5*(2*ot+(-K+X)*D+(2*K-5*ot+4*X-it)*j+(-K+3*ot-3*X+it)*C);h.push(St(F(k.x,A.x,T.x,E.x),F(k.y,A.y,T.y,E.y),F(k.z,A.z,T.z,E.z))),u.push(Math.max(.004,F(G,P,I,q)))}}const m=h.length,d=n+1,l=[];for(let M=0;M<m;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(m-1,M+1)];l.push(A.clone().sub(k).normalize())}const i=[],f=[],r=l[0],p=Math.abs(r.y)>.92?St(1,0,0):St(0,1,0);let w=r.clone().cross(p).normalize();for(let M=0;M<m;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?St(1,0,0):St(0,1,0)).normalize();const T=k.clone().cross(w).normalize();i.push(w.clone()),f.push(T)}const b=[],x=[],z=[0];for(let M=1;M<m;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<m;M++){const k=M/Math.max(1,m-1),A=M===0?u[1]-u[0]:M===m-1?u[m-1]-u[m-2]:(u[M+1]-u[M-1])*.5,T=M===0?Math.max(1e-4,z[1]-z[0]):M===m-1?Math.max(1e-4,z[m-1]-z[m-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),E=A/T,G=[],P=[];for(let I=0;I<=n;I++){const q=I/n*Math.PI*2,L=Math.cos(q),R=Math.sin(q),D=i[M].clone().multiplyScalar(L).addScaledVector(f[M],R),j=c>0?1+c*(.62*Math.sin(q*5+a+k*4.2)+.38*Math.cos(q*3-a*1.3+k*6.5)):1,C=u[M]*j,F=h[M].clone().addScaledVector(D,C),K=D.clone().addScaledVector(l[M],-E).normalize();G.push(Ke(F)),P.push(Ke(K))}b.push(G),x.push(P)}const y=t.vertexCount;for(let M=0;M<m;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<m;M++)for(let k=0;k<n;k++){const A=y+M*d+k,T=y+M*d+k+1,E=y+(M+1)*d+k,G=y+(M+1)*d+k+1;t.tri(A,T,G),t.tri(A,G,E)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),T=Ke(A),E=h[M].clone().addScaledVector(A,k?u[M]*.25:0),G=t.vertex(Ke(E),T,0,0),P=t.vertexCount;for(let I=0;I<n;I++)t.vertex(b[M][I],T,0,0);for(let I=0;I<n;I++){const q=(I+1)%n;k?t.tri(G,P+I,P+q):t.tri(G,P+q,P+I)}};S(0,!1),S(m-1,!0)}function t1(t,o,e,n,s,c,a){const h=n.clone().normalize(),u=e.clone(),v=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),d=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Oo(t,[u,v,m,d,l],[s,c*.96,c*1.12,c*.88,c*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+g(o,-.28,.28),r=m.clone().add(St(Math.cos(f)*c*.32,-.03,Math.sin(f)*c*.32)),p=r.clone().add(St(Math.cos(f)*c*.56,g(o,.02,.09),Math.sin(f)*c*.56)),w=p.clone().add(St(Math.cos(f)*c*.22,.05,Math.sin(f)*c*.22));Oo(t,[r,p,w],[c*.46,c*.4,c*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+g(o,-.32,.32),r=c*g(o,.22,.68),p=d.clone().add(St(Math.cos(f)*r,g(o,-.05,.04),Math.sin(f)*r)),w=g(o,.22,.42),b=g(o,.06,.18),x=p.clone().add(St(Math.cos(f)*b*.68,w*.52,Math.sin(f)*b*.68)),z=x.clone().add(St(Math.cos(f+g(o,-.3,.3))*b*.36,w*.48,Math.sin(f+g(o,-.3,.3))*b*.36)),y=g(o,.02,.03);if(Oo(t,[p,x,z],[y,y*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),M=g(o,.14,.24),k=x.clone().add(St(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Oo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function lf(t,o,e,n){const s=kt(e,n),c=(f,r,p)=>St(e+f,s+r,n+p),a=[c(0,-.2,0),c(.014,.16,-.01),c(.044,.66,-.026),c(.056,1.24,-.016),c(.02,1.76,.016),c(-.02,2.18,.028)];Oo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const r=f/5*Math.PI*2+g(o,-.22,.22),p=c(Math.cos(r)*.26,-.18,Math.sin(r)*.26),w=c(Math.cos(r)*.18,.12,Math.sin(r)*.18),b=c(Math.cos(r)*.09,.48,Math.sin(r)*.09);Oo(t,[p,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Oo(t,[c(-.08,1.84,.05),c(-.22,1.96,.1),c(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const v=[u.clone().add(St(.04,-.04,-.02)),c(.24,2.66,-.15),c(.42,3.2,-.27),c(.48,3.68,-.34),c(.46,4.04,-.34)];Oo(t,v,[.158,.136,.122,.114,.124],12,3,.05,.9),t1(t,o,v[4],St(.06,1,-.05),.124,.182,8);const m=[v[2].clone(),c(.64,3.38,-.18),c(.79,3.68,-.09)];Oo(t,m,[.106,.092,.1],12,2,.06,2.1),t1(t,o,m[2],St(.26,.95,.14),.1,.154,7);const d=[u.clone().add(St(-.04,-.04,.02)),c(-.24,2.62,.14),c(-.38,3.16,.25),c(-.44,3.64,.3),c(-.4,3.98,.29)];Oo(t,d,[.152,.132,.118,.11,.12],12,3,.05,1.7),t1(t,o,d[4],St(-.08,1,.06),.12,.176,8);const l=[u.clone().add(St(-.1,.08,.06)),c(-.46,2.64,.28),c(-.76,3,.45),c(-.84,3.44,.49)];Oo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),t1(t,o,l[3],St(-.18,.98,.12),.1,.152,7);const i=[u.clone().add(St(-.02,0,-.04)),c(-.08,2.74,-.34),c(-.14,3.28,-.56),c(-.12,3.72,-.62)];Oo(t,i,[.132,.112,.1,.108],12,3,.05,3.6),t1(t,o,i[3],St(-.04,.98,-.18),.108,.156,7)}function hf(t,o,e,n,s,c,a){const h=kt(s,c),u=[St(s,h-.2,c),St(s,h+a*.35,c),St(s,h+a*.72,c),St(s,h+a,c)];Oo(t,u,[.3,.22,.12,.028],12,3);const v=19;for(let d=0;d<v;d++){const l=d/(v-1),i=h+yt(2.4,a-.18,l),f=yt(3.45,.38,Math.pow(l,.9)),r=d<7?8:d<14?7:6,p=d*.68;for(let w=0;w<6;w++){const b=p+w/6*Math.PI*2+g(n,-.18,.18),x=St(s+Math.cos(b)*.14,i-.04,c+Math.sin(b)*.14),z=St(Math.cos(b)*.85,.52,Math.sin(b)*.85);fo(e,x,z,yt(.64,.28,l),yt(.24,.13,l),g(n,-.45,.45),.035,g(n,.08,.24))}for(let w=0;w<r;w++){const b=p+w/r*Math.PI*2+g(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=St(s,i,c),k=St(s+x*f*.56,i-f*.06,c+z*f*.56),A=St(s+x*f,i+f*.19,c+z*f);a0(t,M,k,yt(.052,.02,l),yt(.032,.012,l),5),a0(o,M.clone().lerp(k,.18),k.clone().add(St(0,.03,0)),yt(.14,.06,l),yt(.11,.045,l),6),a0(o,k.clone().add(St(0,.03,0)),A.clone().add(St(0,.04,0)),yt(.11,.045,l),yt(.042,.018,l),6);const T=Math.max(5,Math.round(f*4.2));for(let E=1;E<=T;E++){const G=E/T,P=G<.56?M.clone().lerp(k,G/.56):k.clone().lerp(A,(G-.56)/.44),I=yt(1,.58,G*.72)*yt(1,.48,l);for(const q of[-1,1]){const L=St(x*.64+y*q*.74,g(n,.24,.58),z*.64+S*q*.74);fo(e,P,L,g(n,.34,.48)*I,g(n,.14,.2)*I,g(n,-.55,.55),.03,g(n,.08,.3));const R=St(x*.42+y*q*.46,g(n,.72,1.08),z*.42+S*q*.46);fo(e,P.clone().add(St(0,.03,0)),R,g(n,.24,.36)*I,g(n,.11,.16)*I,g(n,-.7,.7),.025,g(n,.1,.34))}}for(let E=0;E<4;E++){const G=St(x*.78+y*(E-1.5)*.36,g(n,.55,.98),z*.78+S*(E-1.5)*.36);fo(e,A,G,yt(.38,.2,l),yt(.15,.09,l),g(n,-.45,.45),.025,g(n,.1,.32))}}}const m=St(s,h+a-.22,c);a0(o,m,m.clone().add(St(0,.65,0)),.075,.014,6);for(let d=0;d<10;d++){const l=d*2.39996+n()*.22,i=m.clone().add(St(Math.cos(l)*.05,d*.06,Math.sin(l)*.05)),f=St(Math.cos(l)*.32,1,Math.sin(l)*.32);fo(e,i,f,g(n,.26,.38),g(n,.1,.15),g(n,-.45,.45),.02,g(n,.08,.28))}}function ff(t,o,e,n,s,c,a,h,u){const v=kt(n,s),m=g(e,-.07,.07),d=g(e,-.07,.07),l=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],r=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let M=0;M<f.length;M++){const k=f[M],A=M===0?v-.22:v+c*k,T=n+m*k,E=s+d*k,G=a*r[M],P=[];for(let I=0;I<i;I++){const q=I/i*Math.PI*2+l*.25,L=1+.08*Math.sin(q*2+l+k*3.1)+.05*Math.cos(q*3-l*1.4+k*4.5),R=G*L;P.push([T+Math.cos(q)*R,A,E+Math.sin(q)*R])}p.push(P)}for(let M=0;M+1<p.length;M++){const k=p[M],A=p[M+1];for(let T=0;T<i;T++){const E=(T+1)%i;t.quad(k[E],k[T],A[T],A[E])}}const w=[n+m*.97,v+c*.97,s+d*.97],b=p[p.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<i;M++){const k=(M+1)%i,A=t.vertex(b[k],x,0,0),T=t.vertex(b[M],x,0,0);t.tri(z,A,T)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=v+c*k,T=n+m*k,E=s+d*k,G=k<.36?yt(.95,.98,k/.36):yt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*G,I=8;for(let q=0;q<I;q++){const L=l+M*.48+q/I*Math.PI*2+g(e,-.18,.18),R=Math.cos(L),D=Math.sin(L),C=R*h+D*u>-.15?4:1,F=St(T+R*P*.9,A,E+D*P*.9),K=-D,ot=R;for(let X=0;X<C;X++){const it=F.clone().add(St(K*g(e,-.16,.16)+R*g(e,-.04,.05),g(e,-.2,.22),ot*g(e,-.16,.16)+D*g(e,-.04,.05))),at=St(R*g(e,.36,.72)+K*g(e,-.34,.34),g(e,.65,1.08),D*g(e,.36,.72)+ot*g(e,-.34,.34)),gt=yt(.37,.23,k)*g(e,.84,1.18),Gt=gt*g(e,.44,.58);fo(o,it,at,gt,Gt,g(e,-.75,.75),gt*.09,g(e,.1,.46))}}}const S=St(n+m*.94,v+c*.92,s+d*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*g(e,.06,.24),T=S.clone().add(St(Math.cos(k)*A,g(e,-.14,.16),Math.sin(k)*A)),E=St(Math.cos(k)*g(e,.28,.55),g(e,.75,1.05),Math.sin(k)*g(e,.28,.55)),G=g(e,.23,.33);fo(o,T,E,G,G*g(e,.46,.6),g(e,-.8,.8),G*.09,g(e,.12,.44))}}function $i(t,o,e,n,s,c=0){const a=o(t.base.ironGreen),h=o(t.base.steel),u=o(t.base.ceramicWhite),v=kt(e,n)+c;a0(a,St(e,v-.18-c,n),St(e,v+.04,n),.075,.075,8),ao(a,e,n,1,0,-.14,.14,-.14,.14,v-.02,v+.035);for(const f of[-.1,.1])for(const r of[-.1,.1])a0(h,St(e+f,v+.03,n+r),St(e+f,v+.055,n+r),.012,.012,6);const m=v+s-.56;a0(a,St(e,v+.035,n),St(e,v+.52,n),.095,.068,10),a0(a,St(e,v+.52,n),St(e,m,n),.056,.038,10),a0(a,St(e,v+.49,n),St(e,v+.55,n),.088,.078,10);const d=m+.09,l=d+.28,i=l+.19;a0(a,St(e,m,n),St(e,d,n),.065,.14,6),a0(u,St(e,d,n),St(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const r=f/6*Math.PI*2;a0(a,St(e+Math.cos(r)*.142,d,n+Math.sin(r)*.142),St(e+Math.cos(r)*.202,l,n+Math.sin(r)*.202),.011,.011,4)}a0(a,St(e,l,n),St(e,i,n),.25,.025,6),a0(a,St(e,i,n),St(e,i+.08,n),.024,.008,6)}function Ui(t,o,e,n,s=.87){const c=o(t.redStripe),a=o(t.base.ironBlack),h=kt(e,n);Sc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;Sc(c,e,h,n,[[u,.01],[u,s*.34],[u,s*.69],[u,s-.042],[u*.94,s-.022],[u*.72,s-.007],[u*.36,s],[0,s+.004]],20,1,s)}function Oi(t,o,e,n,s=0){const c=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),u=o(t.base.ironBlack),v=o(t.base.steel),m=n[0]-e[0],d=n[1]-e[1],l=Math.hypot(m,d)||1,i=m/l,f=d/l,r=kt(e[0],e[1]),p=kt(n[0],n[1]);ao(u,e[0],e[1],i,f,-.21,.21,-.19,.19,r-.12,r+.08),ao(c,e[0],e[1],i,f,-.19,.19,-.17,.17,r+.08,r+1.04),ao(a,e[0],e[1],i,f,-.2,.2,-.18,.18,r+1.04,r+1.12),a0(v,St(e[0]-f*.17,r+.95,e[1]+i*.17),St(e[0]-f*.25,r+.95,e[1]+i*.25),.075,.068,12);const w=-f,b=i,x=.21,z=St(e[0]+w*x+i*.05,r+.95,e[1]+b*x+f*.05),y=St(n[0]+w*x-i*.02,p+.95,n[1]+b*x-f*.02),S=z.distanceTo(y),M=e[0]+w*x,k=r+.95,A=e[1]+b*x,T=s*Math.PI/180,E=Math.cos(T),G=Math.sin(T),P=s>0?0:(p-r)/Math.max(.1,S),I=(Gt,Ot,jt)=>[M+i*(Gt*E-Ot*G)+w*jt,k+Gt*G+Ot*E+Gt*P,A+f*(Gt*E-Ot*G)+b*jt],q=2,L=2+S+.04,R=I(-.04,-.045,-.024),D=I(S,-.045,-.024),j=I(S,-.045,.024),C=I(-.04,-.045,.024),F=I(-.04,.045,-.024),K=I(S,.045,-.024),ot=I(S,.045,.024),X=I(-.04,.045,.024);h.quadUV(C,j,ot,X,[q,0],[L,0],[L,.09],[q,.09]),h.quadUV(D,R,F,K,[L,0],[q,0],[q,.09],[L,.09]),h.quadUV(X,ot,K,F,[q,0],[L,0],[L,.05],[q,.05]),h.quadUV(R,D,j,C,[q,0],[L,0],[L,.05],[q,.05]),h.quadUV(j,D,K,ot,[L,0],[L+.05,0],[L+.05,.09],[L,.09]),h.quadUV(R,C,X,F,[q,0],[q+.05,0],[q+.05,.09],[q,.09]);const it=n[0]+w*x,at=n[1]+b*x,gt=kt(it,at);ao(v,it,at,i,f,-.11,.11,-.11,.11,gt-.1,gt+.025),ao(a,it,at,i,f,-.04,.04,-.04,.04,gt+.025,gt+.91),a0(a,St(it,gt+.9,at),St(it+w*.075,gt+1.03,at+b*.075),.018,.014,6),a0(a,St(it,gt+.9,at),St(it-w*.075,gt+1.03,at-b*.075),.018,.014,6),ao(u,it,at,i,f,-.09,-.04,-.04,.04,gt+.52,gt+.64)}function df(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),c=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),u=o(t.base.ceramicWhite),v=o(t.base.lifeRing),m=e.length,d=e.width,l=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),r=-f,p=i,w=m*.31,b=kt(e.x-i*w,e.z-f*w),x=kt(e.x+i*w,e.z+f*w),z=qt=>yt(b,x,qt/(2*w)+.5),y=(qt,Ft,E0)=>[e.x+i*qt+r*E0,z(qt)+Ft,e.z+f*qt+p*E0],S=(qt,Ft,E0,I0,Nt)=>[y(qt,Nt,E0),y(Ft,Nt,E0),y(Ft,Nt,I0),y(qt,Nt,I0)],M=(qt,Ft,E0=!0)=>{const I0=Ft.length,Nt=Ft[0].length,T0=Array.from({length:I0},()=>Array.from({length:Nt},()=>[0,0,0])),V0=(Kt,Rt,nt)=>{const lt=Ft[Kt+1][Rt],Mt=Ft[Kt][Rt],At=Ft[Kt+1][nt],Dt=Mt[0]-lt[0],It=Mt[1]-lt[1],Et=Mt[2]-lt[2],Yt=At[0]-lt[0],Qt=At[1]-lt[1],z0=At[2]-lt[2],b0=It*z0-Et*Qt,S0=Et*Yt-Dt*z0,P0=Dt*Qt-It*Yt;for(const[dt,_t]of[[Kt+1,Rt],[Kt,Rt],[Kt,nt],[Kt+1,nt]])T0[dt][_t][0]+=b0,T0[dt][_t][1]+=S0,T0[dt][_t][2]+=P0};for(let Kt=0;Kt+1<I0;Kt++)for(let Rt=0;Rt+1<Nt;Rt++)V0(Kt,Rt,Rt+1);const d0=qt.vertexCount;for(let Kt=0;Kt<I0;Kt++)for(let Rt=0;Rt<Nt;Rt++){const nt=T0[Kt][Rt],lt=Math.hypot(nt[0],nt[1],nt[2])||1;qt.vertex(Ft[Kt][Rt],[nt[0]/lt,nt[1]/lt,nt[2]/lt],Kt/Math.max(1,I0-1),Rt/Math.max(1,Nt-1))}for(let Kt=0;Kt+1<I0;Kt++)for(let Rt=0;Rt+1<Nt;Rt++){const nt=d0+(Kt+1)*Nt+Rt,lt=d0+Kt*Nt+Rt,Mt=d0+Kt*Nt+(Rt+1),At=d0+(Kt+1)*Nt+(Rt+1);qt.tri(nt,lt,Mt),qt.tri(nt,Mt,At)}if(E0)for(let Kt=0;Kt+1<I0;Kt++)qt.quad(Ft[Kt+1][Nt-1],Ft[Kt][Nt-1],Ft[Kt][0],Ft[Kt+1][0]);const W0=(Kt,Rt)=>{let nt=0,lt=0,Mt=0;for(const Yt of Kt)nt+=Yt[0],lt+=Yt[1],Mt+=Yt[2];const At=[nt/Nt,lt/Nt,Mt/Nt],Dt=Rt?[i,0,f]:[-i,0,-f],It=qt.vertex(At,Dt,0,0),Et=qt.vertexCount;for(let Yt=0;Yt<Nt;Yt++){const Qt=Rt?I0-1:0,z0=T0[Qt][Yt],b0=Math.hypot(z0[0],z0[1],z0[2])||1;let S0=Dt[0]*.65+z0[0]/b0*.35,P0=Dt[1]*.65+z0[1]/b0*.35,dt=Dt[2]*.65+z0[2]/b0*.35;const _t=Math.hypot(S0,P0,dt)||1;qt.vertex(Kt[Yt],[S0/_t,P0/_t,dt/_t],0,0)}for(let Yt=0;Yt<Nt;Yt++){const Qt=(Yt+1)%Nt;Rt?qt.tri(It,Et+Yt,Et+Qt):qt.tri(It,Et+Qt,Et+Yt)}};W0(Ft[0],!1),W0(Ft[I0-1],!0)},k=(qt,Ft,E0,I0,Nt,T0,V0,d0,W0,Kt,Rt,nt,lt)=>[y(qt,Ft,-E0),y(qt,I0,-Nt),y(qt,T0,-V0),y(qt,d0,-W0),y(qt,Kt,-Rt),y(qt,nt,-lt),y(qt,nt,lt),y(qt,Kt,Rt),y(qt,d0,W0),y(qt,T0,V0),y(qt,I0,Nt),y(qt,Ft,E0)],A=l>1.53,T=l<=1.47,E=A?.325:.295,G=.2,P=d*.5,I=m*.5,q=A?.24:.2,L=A?.92:.83,R=A?.86:.76,D=A?.66:.57,j=A?.92:T?.86:.81;for(const qt of[-1,1]){const Ft=qt*w,E0=z(Ft)+E;for(const I0 of[-1,1]){const Nt=I0*(P-.018),T0=Nt-I0*G,V0=St(e.x+i*Ft+r*T0,E0,e.z+f*Ft+p*T0),d0=St(e.x+i*Ft+r*Nt,E0,e.z+f*Ft+p*Nt);a0(c,V0,d0,E,E,18);const W0=Nt+I0*.016,Kt=T0-I0*.035;a0(h,St(e.x+i*Ft+r*Kt,E0+.022,e.z+f*Ft+p*Kt),St(e.x+i*Ft+r*W0,E0+.022,e.z+f*Ft+p*W0),E*1.13,E*1.09,16);const Rt=St(e.x+i*Ft+r*(Nt-I0*.006),E0,e.z+f*Ft+p*(Nt-I0*.006)),nt=St(e.x+i*Ft+r*(Nt+I0*.015),E0,e.z+f*Ft+p*(Nt+I0*.015));a0(a,Rt,nt,E*.68,E*.6,16);const lt=St(e.x+i*Ft+r*(Nt+I0*.022),E0,e.z+f*Ft+p*(Nt+I0*.022));a0(h,nt,lt,E*.22,E*.16,10)}}ds(h,S(-I+.14,I-.14,-P+.16,P-.16,q-.04),S(-I+.1,I-.1,-P+.1,P-.1,q+.08)),n.seed=e.seed;const C=I*.43,F=T||A?-I+.28:-I*.64,K=yt(C,I-.22,.38),ot=yt(C,I-.16,.74),X=[k(-I,q+.1,P*.64,q+.17,P*.76,.52,P*.81,j-.16,P*.78,j-.06,P*.7,j-.03,P*.48),k(-I+.13,q+.03,P*.82,q+.09,P*.93,.55,P*.97,j-.09,P*.94,j-.01,P*.86,j+.02,P*.66),k(F,q,P*.89,q+.06,P*.97,.56,P,L-.08,P*.98,L,P*.91,L+.03,P*.72),k(yt(F,C,.34),q,P*.9,q+.06,P*.98,.55,P,L-.08,P*.98,L,P*.91,L+.025,P*.74),k(yt(F,C,.72),q,P*.9,q+.06,P*.98,.55,P,L-.08,P*.97,L-.01,P*.9,L+.02,P*.72),k(C,q,P*.89,q+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(K,q+.01,P*.88,q+.07,P*.96,.51,P*.98,yt(R,D,.3)-.05,P*.93,yt(R,D,.28),P*.84,yt(R,D,.24)+.048,P*.56),k(ot,q+.02,P*.84,q+.08,P*.92,.47,P*.94,yt(R,D,.74)-.04,P*.88,yt(R,D,.74)+.01,P*.78,yt(R,D,.72)+.045,P*.5),k(I-.13,q+.04,P*.76,q+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),k(I,q+.09,P*.58,q+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];M(n,X,!0);const it=I*.06,at=A?-I+.34:T?-I+.42:-I*.44,gt=yt(at,it,.52),Gt=A?-I+.14:T?-I+.16:-I*.64,Ot=C-.01,jt=P*.88,Jt=P*.69,o0=P*.5,l0=l-.06,N0=(qt,Ft,E0,I0,Nt,T0,V0)=>[y(qt,Ft,-Nt),y(qt,E0,-T0),y(qt,I0,-V0),y(qt,I0,V0),y(qt,E0,T0),y(qt,Ft,Nt)],f0=yt(L,l0,.54),Q0=yt(jt,Jt,.46)+.025;M(s,[N0(Gt,L-.02,L+.04,L+.08,jt*.82,jt*.78,jt*.7),N0(yt(Gt,at,.65),L-.02,yt(L,l0,.48),yt(L,l0,.82),jt*.94,Q0*.94,Jt*.96),N0(at+.06,L-.02,f0,l0-.008,jt,Q0,Jt),N0(gt,L-.02,f0+.01,l0+.006,jt,Q0+.01,Jt+.008),N0(it-.04,L-.02,f0,l0-.01,jt*.98,Q0*.98,Jt*.98),N0(yt(it,Ot,.58),L-.02,yt(L,l0,.36),yt(L,l0,.56),jt*.94,jt*.86,Jt*.95),N0(Ot,L-.02,L+.03,L+.06,jt*.84,jt*.78,jt*.68)],!1);const K0=(qt,Ft,E0,I0,Nt)=>[y(qt,Ft-.018,-I0),y(qt,Ft,-I0*.94),y(qt,yt(Ft,E0,.68),-yt(I0,Nt,.55)),y(qt,E0,-Nt),y(qt,E0,Nt),y(qt,yt(Ft,E0,.68),yt(I0,Nt,.55)),y(qt,Ft,I0*.94),y(qt,Ft-.018,I0)];M(n,[K0(at-.04,l0-.018,l-.038,Jt*.98,o0*.92),K0(at+.18,l0+.002,l-.006,Jt+.014,o0+.02),K0(gt,l0+.012,l+.008,Jt+.018,o0+.025),K0(it-.16,l0+.004,l-.008,Jt+.012,o0+.015),K0(it+.04,l0-.02,l-.044,Jt*.97,o0*.9)],!0);for(const qt of[-1,1]){const Ft=qt*(jt+.008),E0=qt*(Jt+.008);a0(n,St(...y(Ot,L-.01,Ft)),St(...y(it,l0,E0)),.036,.028,8);const I0=yt(at,it,.5);a0(h,St(...y(I0,L-.01,Ft)),St(...y(I0,l0,E0)),.032,.028,8),a0(n,St(...y(Gt+.05,L-.01,Ft)),St(...y(at+.04,l0,E0)),.056,.044,8);const Nt=C-.16,T0=St(...y(Nt,L+.01,qt*(P*.91))),V0=St(...y(Nt-.03,L+.048,qt*(P+.1)));a0(h,T0,V0,.016,.014,6);const d0=Math.min(qt*(P+.03),qt*(P+.14)),W0=Math.max(qt*(P+.03),qt*(P+.14)),Kt=Math.min(qt*(P+.045),qt*(P+.125)),Rt=Math.max(qt*(P+.045),qt*(P+.125));ds(n,S(Nt-.08,Nt+.02,d0,W0,L+.018),S(Nt-.06,Nt+.01,Kt,Rt,L+.095))}ds(h,S(I-.09,I-.002,-.44,.44,q+.08),S(I-.1,I+.004,-.4,.4,q+.18)),ds(h,S(I-.09,I+.005,-.33,.33,D-.155),S(I-.11,I-.008,-.3,.3,D-.055));for(const qt of[-1,1]){const Ft=qt*.33,E0=qt*(P*.77),I0=qt*(P*.95),Nt=Math.min(Ft,E0),T0=Math.max(Ft,E0),V0=D-.135,d0=D-.048;ds(h,S(I-.11,I+.002,Nt,T0,V0-.014),S(I-.13,I-.012,Nt,T0,d0+.014));const W0=qt>0?[y(I+.008,V0,Ft),y(I-.045,V0+.01,E0)]:[y(I-.045,V0+.01,E0),y(I+.008,V0,Ft)],Kt=qt>0?[y(I-.012,d0,Ft),y(I-.07,d0+.015,E0)]:[y(I-.07,d0+.015,E0),y(I-.012,d0,Ft)];u.quad(W0[1],W0[0],Kt[0],Kt[1]);const Rt=y(I-.045,V0+.01,E0),nt=y(I-.23,V0+.042,I0),lt=y(I-.07,d0+.015,E0),Mt=y(I-.26,d0+.048,I0);qt>0?u.quad(nt,Rt,lt,Mt):u.quad(Rt,nt,Mt,lt);const At=qt*(P*.81),Dt=qt*(P*.965),It=j-.21,Et=j-.09,Yt=Math.min(Ft,At),Qt=Math.max(Ft,At);ds(h,S(-I-.006,-I+.08,Yt,Qt,It-.012),S(-I+.006,-I+.095,Yt,Qt,Et+.012));const z0=y(-I-.01,It,Ft),b0=y(-I+.042,It+.01,At),S0=y(-I+.01,Et,Ft),P0=y(-I+.064,Et+.01,At);qt>0?v.quad(z0,b0,P0,S0):v.quad(b0,z0,S0,P0);const dt=y(-I+.23,It+.025,Dt),_t=y(-I+.24,Et+.025,Dt);qt>0?v.quad(b0,dt,_t,P0):v.quad(dt,b0,P0,_t)}ds(h,S(-I-.002,-I+.09,-P*.6,P*.6,q+.08),S(-I+.008,-I+.1,-P*.64,P*.64,q+.17)),ds(u,S(I-.025,I+.01,-.23,.23,q+.16),S(I-.03,I+.008,-.23,.23,q+.255)),ds(u,S(-I-.01,-I+.025,-.23,.23,q+.2),S(-I-.008,-I+.03,-.23,.23,q+.295))}function ec(t,o,e,n,s,c,a,h,u,v,m){const d=e(t),l=e(o.base.ironBlack),i=e(o.tyre),f=-a,r=c,p=m??kt(n,s),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+c*z*(w-.16)+f*y*(b-.16),M=s+a*z*(w-.16)+r*y*(b-.16);a0(i,St(S-c*.03,p+.1,M-a*.03),St(S+c*.03,p+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+c*z+f*S,p+y,s+a*z+r*S];ds(d,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,v-.16,-b+.02),x(w-.02,v-.16,-b+.02),x(w-.02,v-.16,b-.02),x(-w+.02,v-.16,b-.02)]),ao(d,n,s,c,a,-w-.02,w+.02,-b-.02,b+.02,p+v-.16,p+v-.08),ds(d,[x(-w,v-.08,-b),x(w,v-.08,-b),x(w,v-.08,b),x(-w,v-.08,b)],[x(-w+.1,v,-b+.08),x(w-.1,v,-b+.08),x(w-.1,v,b-.08),x(-w+.1,v,b-.08)]);for(const z of[-1,1])a0(l,St(n+c*z*(w-.02),p+v*.56,s+a*z*(w-.02)),St(n+c*z*(w+.07),p+v*.56,s+a*z*(w+.07)),.032,.028,6);ao(l,n,s,c,a,-w*.6,w*.6,b+.01,b+.05,p+v-.14,p+v-.1)}function pf(t,o,e,n,s,c){const a=o(t.greenIgloo),h=o(t.base.ironBlack),u=o(t.base.steel),v=kt(e,n);a0(h,St(e,v-.08,n),St(e,v+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<m.length;f++)a0(a,St(e,v+m[f][0],n),St(e,v+m[f+1][0],n),m[f][1],m[f+1][1],12);a0(u,St(e,v+1.63,n),St(e,v+1.78,n),.06,.04,8);const d=Math.hypot(s,c)||1,l=s/d,i=c/d;a0(h,St(e+l*.56,v+1.16,n+i*.56),St(e+l*.69,v+1.2,n+i*.69),.14,.13,10)}function uf(t,o,e,n,s,c){const a=o(t.base.timberBench),h=o(t.base.ironBlack),u=kt(e,n),v=Math.hypot(s,c)||1,m=s/v,l=c/v,i=-m,f=1.55;for(let r=0;r<4;r++){const p=-.15+r*.105;ao(a,e,n,l,i,-f*.5,f*.5,p-.044,p+.044,u+.425,u+.458)}for(let r=0;r<3;r++){const p=-.22-r*.025,w=u+.54+r*.115;ao(a,e,n,l,i,-f*.5,f*.5,p-.016,p+.016,w,w+.088)}for(const r of[-f*.5+.14,f*.5-.14])ao(h,e,n,l,i,r-.024,r+.024,.15,.2,u-.08,u+.44),ao(h,e,n,l,i,r-.024,r+.024,-.25,-.2,u-.08,u+.86),ao(h,e,n,l,i,r-.02,r+.02,-.22,.19,u+.39,u+.43),ao(h,e,n,l,i,r-.022,r+.022,-.22,.18,u+.61,u+.645),ao(h,e,n,l,i,r-.018,r+.018,.14,.18,u+.43,u+.62)}function mf(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.base.ceramicWhite),u=o(t.base.ironBlack),v=o(t.carGlass),m=kt(e,n),d=Math.hypot(s,c)||1,l=s/d,i=c/d,f=i,r=-l,p=3.25;a0(a,St(e,m-.15,n),St(e,m+p,n),.042,.036,10);const w=m+.84,b=m+2.28;ao(a,e,n,f,r,-.37,.37,.04,.072,w-.02,b+.02),ao(h,e,n,f,r,-.34,.34,.072,.08,w,b),ao(h,e,n,f,r,-.34,.34,.032,.04,w,b),ao(u,e,n,f,r,-.055,.055,.02,.14,m+2.7,m+2.79);const x=m+p;a0(u,St(e,x-.02,n),St(e+l*.42,x+.13,n+i*.42),.034,.028,6);const z=e+l*.44,y=n+i*.44,S=x+.14,M=(k,A,T)=>[z+f*k+l*T,S+A+T*.3,y+r*k+i*T];ds(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),ds(v,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),ds(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function vf(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.disabledBlue),u=o(t.sign("wheelchair")),v=kt(e,n),m=Math.hypot(s,c)||1,d=s/m,l=c/m,i=l,f=-d,r=2.15;a0(a,St(e,v-.14,n),St(e,v+r,n),.032,.03,12);const p=.25,w=v+r-.5,b=v+r;ao(a,e,n,i,f,-p,p,.024,.042,w,b),ao(h,e,n,i,f,-.242,p-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+i*y+d*M,S,n+f*y+l*M],z=p-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function gf(t,o){var v;const e=Zt(39601),n=o(t.base.bark),s=o(t.base.palmBark),c=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),u=Lc(e,.55,(m,d,l,i,f)=>a0(n,m,d,l,i,f),(m,d,l,i,f,r,p)=>Fc(h,m,d,l,i,f,r,p));{const[m,d]=uc,l=.16;Vi(a,h,e,m,d,4.45,.85,.78,36,l,.14,.4);const i=dn.island.tallPalm;rn(s,c,h,e,i.x,i.z,i.height,18);const f=dn.island.euphorbia;af(n,c,e,f.x,f.z,f.height,l);for(const r of dn.island.plants){const[p,w]=r.at;wa(s,c,h,e,p,w,r.scale,l)}for(const[r,p,w]of[[m+1.55,d-1.25,.95],[m-1.35,d+1.85,.85],[m+2,d+.15,.8]])dr(n,h,e,r,p,w,l)}{const m=dn.centreRowPalms.items,d=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<P1.length;S++){const[M,k]=P1[S],A=(v=m[S])==null?void 0:v.at,T=Number.isFinite(M)?M:A?A[0]:-80,E=Number.isFinite(k)?k:A?A[1]:-30;rn(s,c,h,e,T,E,d[S%d.length],16)}ba(a,h,e,[Ue(123,-1.35),Ue(126.2,-1.35),Ue(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),ba(a,h,e,[Ue(129,-1.35),Ue(129,-3.1),Ue(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=aa.junctionLawn,[i,f]=Ue(l.pollardedTree.s,l.pollardedTree.o);lf(n,e,i,f);{const[S,M]=Ue(129.6,-6.4),k=kt(S,M),A=(I,q,L)=>St(S+I,k+q,M+L);Oo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const T=A(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const I of E){const q=g(e,.95,1.35),L=T.clone().add(St(Math.cos(I)*q*.55,g(e,.45,.72),Math.sin(I)*q*.55)),R=T.clone().add(St(Math.cos(I)*q,g(e,.95,1.32),Math.sin(I)*q));Oo(n,[T,L,R],[.095,.062,.028],8,2),xa(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+e()*.4,C=g(e,-.25,.85),F=Math.cos(C),K=St(Math.cos(j)*F,Math.sin(C),Math.sin(j)*F),ot=R.clone().addScaledVector(K,g(e,.12,.58)),X=g(e,.24,.36);fo(h,ot,K,X,X*.58,g(e,-1,1),.03,g(e,.38,.78))}}xa(a,S,k+3.2,M,.92,.42,.92,10,6);for(let I=0;I<26;I++){const q=I*2.39996+e()*.35,L=g(e,.15,1.45),R=St(S+Math.cos(q)*L,k+g(e,2.85,3.68),M+Math.sin(q)*L),D=St(Math.cos(q)*.75,g(e,.1,.85),Math.sin(q)*.75),j=g(e,.24,.38);fo(h,R,D,j,j*.56,g(e,-1.1,1.1),.03,g(e,.4,.8))}const[G,P]=Ue(129.1,-7.2);ya(c,h,e,G,P,.52)}const[r,p]=Ue(l.featheryTree.s,l.featheryTree.o);ln(n,h,e,r,p,4.6,2.1,.34,.74,.18,5);const[w,b]=Ue(l.birdOfParadise.s,l.birdOfParadise.o);ya(c,h,e,w,b,.8);const[x,z]=aa.junctionLantern.at,y=Math.max(.14,fr(x,z)+.055-kt(x,z));$i(t,o,x,z,aa.junctionLantern.height,y);for(const S of dn.westStripTrees.items){const[M,k]=S.at,A=fr(M,k);S.kind==="palm"?rn(s,c,h,e,M,k,9.4*S.scale,16,A):ln(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])tc(a,n,h,e,[wn(S,3.65),wn(M,3.65)],.55,.65,!1,0,.16,.38,fr)}{const m=o(t.plaster),d=o(t.base.timberDark),l=o(t.base.ironBlack),i=-42.75,f=-41.25,r=7.75,[p,w]=vo(0,0),[b,x]=vo(0,-1),z=Math.hypot(b-p,x-w)||1,y=(b-p)/z,S=(x-w)/z,M=(q,L)=>{const R=Math.abs(L-q),D=[],j=Math.max(2,Math.round(R/4));for(let X=0;X<=j;X++)D.push(vo(yt(q,L,X/j),r));ba(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const C=q+.4,F=L-.4;if(F<=C)return;const ot=Math.max(2,Math.round((F-C)/1.18)+1);for(let X=0;X<ot;X++){const it=ot>1?X/(ot-1):.5,at=yt(C,F,it),gt=X===0||X===ot-1,Gt=gt?.04:g(e,0,.16),[Ot,jt]=vo(at,r+Gt),Jt=5.1+.55*Math.sin(at*.14+.5)+.32*Math.cos(at*.33)+g(e,-.28,.34),o0=Math.max(4.35,Math.min(6.1,Jt)),l0=gt?.6:g(e,.6,.7);ff(a,h,e,Ot,jt,o0,l0,y,S)}};M(-98,i-.38),M(f+.38,-11.2);{const q=vo(i,r),L=vo(f,r),R=L[0]-q[0],D=L[1]-q[1],j=Math.hypot(R,D)||1,C=R/j,F=D/j,K=vo((i+f)*.5,r),ot=kt(K[0],K[1]);for(const it of[i-.18,f+.18]){const[at,gt]=vo(it,r-.1),Gt=kt(at,gt);ao(m,at,gt,C,F,-.18,.18,-.2,.2,Gt-.16,Gt+2.28),ao(m,at,gt,C,F,-.22,.22,-.24,.24,Gt+2.28,Gt+2.36)}const X=9;for(let it=0;it<X;it++){const at=yt(-j*.48,j*.48,it/X),gt=yt(-j*.48,j*.48,(it+.86)/X);ao(d,K[0],K[1],C,F,at,gt,-.028,.028,ot+.05,ot+2.02)}ao(d,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,ot+.35,ot+.47),ao(d,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,ot+1.56,ot+1.68),ao(l,K[0],K[1],C,F,j*.34,j*.46,-.06,.06,ot+1.02,ot+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[q,L,R,D]of k)rf(n,h,e,q,L,R,D,.34);for(const q of dn.eastRoadTrees.items.slice(0,4)){const[L,R]=q.at;ln(n,h,e,L,R,9.2*q.scale,3.1*q.scale,.22,.52,.24,5)}const[A,T]=[-100.4,-70.6];rn(s,c,h,e,A,T,11.2,18,kt(A,T)+.195);const[E,G]=vo(2.6,-5.6),[P,I]=vo(8.2,-4.4);rn(s,c,h,e,E,G,11.8,18),rn(s,c,h,e,P,I,10.6,16)}{const m=hs.parterre.corners,[d,l,i,f]=m,r=(d[0]+l[0]+i[0]+f[0])/4,p=(d[1]+l[1]+i[1]+f[1])/4,w=l[0]-d[0],b=l[1]-d[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=f[0]-d[0],M=f[1]-d[1],k=Math.hypot(S,M)||1,A=S/k,T=M/k,E=x*.5,G=k*.5,P=(d0,W0)=>[r+z*d0+A*W0,p+y*d0+T*W0],I=hs.parterre.hedge.inset,q=E-I,L=G-I;tc(a,n,h,e,[P(-q,-L),P(q,-L),P(q,L),P(-q,L)],.55,.65,!0,.04,.14,.36);const[R,D]=hs.parterre.fountain.centre;Vi(a,h,e,R,D,hs.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const d0 of[-1,1])for(const W0 of[-1,1]){const Kt=[P(d0*(q-1.15),W0*(L-1.25)),P(d0*.9,W0*(L-1.25)),P(d0*.9,W0*3.8),P(d0*(q-1.15),W0*1.6)];tc(a,n,h,e,Kt,.32,.44,!0,.04,.14,.38);const[Rt,nt]=P(d0*(q-2),W0*(L-2.3));u.shrub(St(Rt,kt(Rt,nt)-.1,nt),d0*2+W0,.52,.55,1.68)}const[j,C]=hs.parterre.nwCorner.topiaryAt,F=kt(j,C);a0(n,St(j,F-.14,C),St(j,F+.55,C),.13,.1,8),a0(a,St(j,F+.42,C),St(j,F+1.38,C),.56,.54,12);for(let d0=0;d0<18;d0++){const W0=d0/18*Math.PI*2,Kt=F+.48+d0%3*.32;zc(n,h,e,St(j,Kt,C),St(Math.cos(W0),.25,Math.sin(W0)).normalize(),.52,.22,.12,4,.12,.34)}const[K,ot]=hs.parterre.nwCorner.yuccaAt;dr(n,h,e,K,ot,.72);const X=.18;ba(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,X,.12,.38,2),ba(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,X,.12,.38,2);for(const d0 of dn.southEnd.plants){const[W0,Kt]=d0.at;d0.kind==="norfolk_pine"?hf(n,a,h,e,W0,Kt,13.5):d0.kind==="fan_palm"?wa(s,c,h,e,W0,Kt,d0.scale,X):d0.kind==="bird_of_paradise"?ya(c,h,e,W0,Kt,d0.scale*1.12,X):rn(s,c,h,e,W0,Kt,9.2*d0.scale,16,kt(W0,Kt)+X)}ya(c,h,e,-47.4,32.2,1.18,X),ya(c,h,e,-48.6,33.3,1.05,X),wa(s,c,h,e,-49.7,33.6,.88,X),wa(s,c,h,e,-55.4,34.6,.86,X),dr(n,h,e,-47,32.5,.78,X);const gt=hs.courtyard;ln(n,h,e,gt.shadeTree.at[0],gt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),rn(s,c,h,e,gt.officePalm.at[0],gt.officePalm.at[1],10.6,16);for(const d0 of gt.southPalms)wa(s,c,h,e,d0.at[0],d0.at[1],d0.scale);const[Gt,Ot]=yo.binYard.front,jt=Ot[0]-Gt[0],Jt=Ot[1]-Gt[1],o0=Math.hypot(jt,Jt)||1,l0=jt/o0,N0=Jt/o0,f0=-.8547,Q0=.5191,K0=(d0,W0)=>[Gt[0]+l0*d0+f0*W0,Gt[1]+N0*d0+Q0*W0],qt=kt((Gt[0]+Ot[0])*.5,(Gt[1]+Ot[1])*.5),Ft=qt+2.72;for(const[d0,W0]of[[3.75,.34],[10.4,-.32]]){const[Kt,Rt]=K0(d0,W0),[nt,lt]=K0(d0+.15,W0*.6),[Mt,At]=K0(d0+.3,.02),Dt=St(Kt,kt(Kt,Rt)-.16,Rt),It=St(nt,qt+1.35,lt),Et=St(Mt,Ft+.12,At);Oo(n,[Dt,It,Et],[.09,.068,.05],10,2)}{const[W0,Kt]=K0(.25,.04);let Rt=St(W0,Ft+.12,Kt);for(let nt=1;nt<=12;nt++){const lt=yt(.25,13.85,nt/12),[Mt,At]=K0(lt,.05+.08*Math.sin(lt*1.1)),Dt=St(Mt,Ft+.12+.07*Math.cos(lt*1.4),At);a0(n,Rt,Dt,.042,.034,6),Rt=Dt}}const E0=36;for(let d0=0;d0<E0;d0++){const W0=d0/(E0-1),Kt=yt(.28,13.82,W0),[Rt,nt]=K0(Kt,.1+.07*Math.sin(Kt*1.35)),lt=Math.exp(-Math.pow((Kt-4.8)/2.6,2))*.14,Mt=.8+.15*Math.sin(Kt*.85+.3)+.1*Math.cos(Kt*1.95-.6)+lt+g(e,-.05,.05),At=Math.max(.62,Math.min(1.12,Mt)),Dt=g(e,.44,.62);xa(a,Rt+f0*.06,Ft+At*.36,nt+Q0*.06,.34,At*.42,.34,8,5);for(let Et=0;Et<32;Et++){const Yt=Et*2.39996+e()*.45,Qt=g(e,-.12,.96),z0=Math.cos(Qt),b0=St(Math.cos(Yt)*z0,Math.sin(Qt),Math.sin(Yt)*z0),S0=g(e,-.34,.34),P0=g(e,-.32,Dt*.82),dt=g(e,.02,At*.92),_t=St(Rt+l0*S0+f0*P0,Ft+dt,nt+N0*S0+Q0*P0),Tt=Et%6===0,Ct=Tt?g(e,.12,.17):g(e,.14,.2);fo(h,_t,b0,Ct,Ct*g(e,.62,.78),g(e,-1.3,1.3),Ct*.13,Tt?g(e,1.06,1.44):g(e,.22,.62))}const It=.44+.08*Math.sin(Kt*1.4+.9)+g(e,-.05,.06);for(let Et=0;Et<16;Et++){const Yt=(Et+g(e,.05,.95))/16,Qt=-Yt*It,z0=yt(.4,.16,Yt)+g(e,-.05,.07),b0=g(e,-.26,.26),S0=St(Rt+l0*b0+f0*z0,Ft+.14+Qt,nt+N0*b0+Q0*z0),P0=St(f0*g(e,.32,.78)+l0*g(e,-.45,.45),g(e,-.96,-.22),Q0*g(e,.32,.78)+N0*g(e,-.45,.45)),dt=Et%6===1,_t=dt?g(e,.11,.16):g(e,.13,.19);fo(h,S0,P0,_t,_t*g(e,.6,.76),g(e,-1.1,1.1),_t*.13,dt?g(e,1.06,1.44):g(e,.22,.6))}for(let Et=0;Et<7;Et++){const Yt=(Et+.5)/7,Qt=St(Rt-f0*g(e,.18,.36)+l0*g(e,-.22,.22),Ft+.14-Yt*.36,nt-Q0*g(e,.18,.36)+N0*g(e,-.22,.22)),z0=St(-f0*.55+l0*g(e,-.35,.35),g(e,-.75,.15),-Q0*.55+N0*g(e,-.35,.35)),b0=Et===0,S0=g(e,.13,.19);fo(h,Qt,z0,S0,S0*.68,g(e,-1,1),S0*.12,b0?g(e,1.08,1.42):g(e,.24,.56))}}const I0=yo.binStoreDetails.front.shrub;tc(a,n,h,e,[K0(I0.from,.48),K0(I0.to,.48)],I0.depth,I0.height,!1,0,.12,.34);const Nt=yo.binStoreDetails.front.planter,[T0,V0]=K0(Nt.t,.375);u.shrub(St(T0,qt+.42,V0),9.1,Nt.plantHeight,.42,1.24)}{const[m,d]=ss.barriers;Oi(t,o,m.pivot,m.restPost,0),m.bollard&&Ui(t,o,m.bollard[0],m.bollard[1],.87),Oi(t,o,d.pivot,d.restPost,68);const[l,i]=ys.lantern.at;$i(t,o,l,i,3.55,.05);{const Nt=fn.frame.origin,T0=fn.frame.toward,V0=_e(Nt,[T0[0]-Nt[0],T0[1]-Nt[1]]),d0=(W0,Kt)=>pt(V0,W0,1.25);ba(a,h,e,[d0(.85),d0(3.55),d0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Nt=ys.juanGrisMouth.planter,[T0,V0]=Nt.at,d0=kt(T0,V0);u.climber(St(T0,d0+Nt.height-.12,V0),St(T0-.15,d0+1.05,V0-.1),St(T0-.42,d0+1.78,V0-.2),1.26);for(let W0=0;W0<26;W0++){const Kt=W0/26,Rt=St(T0-Kt*.48+g(e,-.18,.18),d0+Nt.height+.16+Kt*1.18,V0-Kt*.22+g(e,-.12,.18)),nt=St(g(e,-.6,.6),g(e,-.35,.75),g(e,.2,.9)),lt=W0%4===0,Mt=lt?g(e,.11,.16):g(e,.12,.18);fo(h,Rt,nt,Mt,Mt*.68,g(e,-1.1,1.1),.02,lt?g(e,1.06,1.44):g(e,.24,.58))}}{ln(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Nt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[T0,V0]=ys.juanGrisMouth.plaque.face;for(let W0=0;W0+1<Nt.length;W0++){const Kt=Nt[W0],Rt=Nt[W0+1],nt=4;for(let lt=0;lt<nt;lt++){const Mt=(lt+.5)/nt,At=yt(Kt[0],Rt[0],Mt)-T0*.14,Dt=yt(Kt[1],Rt[1],Mt)-V0*.14,It=kt(At,Dt)+1.96;xa(a,At,It+.18,Dt,.28,.22,.28,7,4);for(let Et=0;Et<19;Et++){const Yt=Et%4===0,Qt=St(At+g(e,-.35,.35)+T0*g(e,-.22,.28),It+g(e,-.22,.52),Dt+g(e,-.35,.35)+V0*g(e,-.22,.28)),z0=St(T0*g(e,-.2,.85)+g(e,-.4,.4),g(e,-.45,.85),V0*g(e,-.2,.85)+g(e,-.4,.4)),b0=Yt?g(e,.12,.17):g(e,.13,.2);fo(h,Qt,z0,b0,b0*.7,g(e,-1.2,1.2),b0*.12,Yt?g(e,1.06,1.44):g(e,.22,.6))}}}const d0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[W0,Kt,Rt]of d0)rn(s,c,h,e,W0,Kt,Rt,16);ln(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),ln(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,r=.22;for(const Nt of ys.planting){const[T0,V0]=Nt.at;Nt.kind==="bird_of_paradise"?ya(c,h,e,T0,V0,Nt.scale,f):Nt.kind==="cycad"?wa(s,c,h,e,T0,V0,Nt.scale*.65,f):Nt.kind==="feathery_tree"?ln(n,h,e,T0,V0,5.4*Nt.scale,2.3*Nt.scale,.32,.68,.17,4,kt(T0,V0)+f):Nt.kind==="bougainvillea"&&u.shrub(St(T0,kt(T0,V0)+r-.04,V0),T0,1.2*Nt.scale,.85*Nt.scale,1.28)}{const Nt=n2.surfaces.find(W0=>W0.id==="picasso-entry-planter"),T0=(Nt==null?void 0:Nt.outline)??[],V0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],d0=o(t.base.bark);for(const[W0,Kt,Rt]of V0){const nt=kt(W0,Kt)+r;xa(d0,W0,nt+.02,Kt,Rt*.92,.075,Rt*.92,8,4),xa(a,W0,nt+Rt*.32,Kt,Rt*.72,Rt*.42,Rt*.72,8,5);for(let lt=0;lt<22;lt++){const Mt=lt*2.39996+e()*.5,At=Rt*g(e,.1,.95),Dt=nt+g(e,.05,Rt*.88),It=St(W0+Math.cos(Mt)*At,Dt,Kt+Math.sin(Mt)*At),Et=St(Math.cos(Mt)*g(e,.35,.95),g(e,.25,.95),Math.sin(Mt)*g(e,.35,.95)),Yt=lt%5===0,Qt=Yt?g(e,.09,.14):g(e,.11,.18);fo(h,It,Et,Qt,Qt*.72,g(e,-1.1,1.1),.02,Yt?g(e,1.08,1.44):g(e,.16,.56))}}for(const[W0,Kt]of T0){const Rt=yt(W0,-112,.28),nt=yt(Kt,-64.3,.28);if(Math.hypot(Rt- -111.8,nt- -64.1)<.42)continue;const lt=kt(Rt,nt)+r;for(let Mt=0;Mt<8;Mt++){const At=Mt*2.39996+e()*.4,Dt=St(Rt+Math.cos(At)*.14,lt+g(e,.04,.18),nt+Math.sin(At)*.14),It=St(Math.cos(At)*.7,g(e,.3,.9),Math.sin(At)*.7),Et=g(e,.1,.16);fo(h,Dt,It,Et,Et*.7,g(e,-1,1),.018,Mt===0?g(e,1.1,1.42):g(e,.18,.54))}}}for(const Nt of w2)df(t,o,Nt);const[p,w]=ss.southRow.points,b=_e(p,[w[0]-p[0],w[1]-p[1]]),[x,z]=pt(b,6.35,2.05);vf(t,o,x,z,-b.cx,-b.cz);const[y,S]=pt(b,-1.55,1.85);Ui(t,o,y,S,.87);const[M,k]=hs.parterre.nwCorner.benchAt;uf(t,o,M,k,-.85,.52);const[A,T]=hs.parterre.nwCorner.signAt;mf(t,o,A,T,-.52,-.85);const[E,G]=yo.binYard.front,P=G[0]-E[0],I=G[1]-E[1],q=Math.hypot(P,I)||1,L=P/q,R=I/q,D=yo.frame.east,j=kt((E[0]+G[0])*.5,(E[1]+G[1])*.5)+.02,C=yo.binStoreDetails.containers,[F,K,ot]=C.size;for(let Nt=0;Nt<C.count;Nt++){const T0=yt(C.from,C.to,Nt/Math.max(1,C.count-1)),V0=E[0]+L*T0+D[0]*C.inward,d0=E[1]+R*T0+D[1]*C.inward;ec(t.yellowBin,t,o,V0,d0,L,R,F,K,ot,j)}{const Nt=o(t.base.ironBlack),T0=o(t.base.ceramicWhite),V0=yo.binStoreDetails.inside.lantern,d0=-11.5+V0.fromNorthWall,[W0,Kt]=vo(d0,-.14),[Rt,nt]=vo(d0,-.14-V0.out),lt=Math.min(j+V0.y,j+2.35);ao(Nt,W0,Kt,L,R,-.05,.05,-.02,.02,lt-.34,lt+.08),a0(Nt,St(W0,lt,Kt),St(Rt,lt,nt),.018,.016,6),a0(Nt,St(W0,lt-.3,Kt),St(yt(W0,Rt,.72),lt,yt(Kt,nt,.72)),.013,.012,5),a0(Nt,St(Rt,lt,nt),St(Rt,lt+.08,nt),.04,.1,6),a0(T0,St(Rt,lt+.08,nt),St(Rt,lt+.32,nt),.1,.15,6),a0(Nt,St(Rt,lt+.32,nt),St(Rt,lt+.48,nt),.19,.02,6)}const X=[-34.24,9.81],it=[-5.33,43.75],at=Math.hypot(it[0]-X[0],it[1]-X[1])||1,gt=(it[0]-X[0])/at,Gt=(it[1]-X[1])/at,Ot=-Gt,jt=gt,Jt=(Nt,T0)=>[X[0]+gt*Nt+Ot*T0,X[1]+Gt*Nt+jt*T0];for(const Nt of[17.4,19.3]){const[T0,V0]=Jt(Nt,1.05);pf(t,o,T0,V0,Ot,jt)}const[o0,l0]=Jt(21.4,1);ec(t.disabledBlue,t,o,o0,l0,gt,Gt,1.32,1.04,1.44);const[N0,f0]=Jt(23.1,1);ec(t.yellowBin,t,o,N0,f0,gt,Gt,1.32,1.04,1.44);const[Q0,K0,qt]=m1.containers.size,Ft=Math.atan2(49.6-48.9,-6.6- -8),E0=Math.cos(Ft),I0=Math.sin(Ft);for(const[Nt,T0]of m1.containers.centres)ec(t.greyBin,t,o,Nt,T0,E0,I0,Q0,K0,qt);{const[Nt,T0]=kr,V0=kt(Nt,T0),d0=o(t.blueBollard),W0=o(t.base.ironBlack);Sc(W0,Nt,V0,T0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Kt=.78,Rt=.136;Sc(d0,Nt,V0,T0,[[Rt,.015],[Rt,Kt*.36],[Rt,Kt*.52],[Rt,Kt*.64],[Rt,Kt*.8],[Rt,Kt-.048],[Rt*.94,Kt-.024],[Rt*.72,Kt-.008],[Rt*.36,Kt],[0,Kt+.004]],20,1,Kt);const nt=bn.eastTerrace.ring,lt=nt[3],Mt=nt[4],At=Mt[0]-lt[0],Dt=Mt[1]-lt[1],It=Math.hypot(At,Dt)||1,Et=At/It,Yt=Dt/It,Qt=-Yt,z0=Et,b0=(kt(lt[0],lt[1])+kt(Mt[0],Mt[1]))*.5,S0=b0+3.6,P0=[.81,.84,.87,.9,.93,.955,.98];for(let Xt=0;Xt<P0.length;Xt++){const m0=P0[Xt],w0=lt[0]+At*m0+Qt*1.45,v0=lt[1]+Dt*m0+z0*1.45,C0=St(w0,S0+g(e,.05,.28),v0),g0=g(e,.85,1.55),c0=g(e,.25,.82),R0=g(e,-.4,.4),te=St(w0+Qt*g0*.52+Et*R0*.5,C0.y-c0*.32,v0+z0*g0*.52+Yt*R0*.5),se=St(w0+Qt*g0+Et*R0,Math.max(b0+2.65,C0.y-c0),v0+z0*g0+Yt*R0);Oo(n,[C0,te,se],[.016,.01,.005],6,2);for(let ge=0;ge<18;ge++){const G0=.16+.84*(ge/17),Ht=G0<.5?C0.clone().lerp(te,G0*2):te.clone().lerp(se,(G0-.5)*2),t0=ge%2===0?1:-1,h0=St(Qt*g(e,.45,.9)+Et*t0*g(e,.25,.72),g(e,-.75,.15),z0*g(e,.45,.9)+Yt*t0*g(e,.25,.72)),ie=g(e,.12,.19);fo(h,Ht,h0,ie,ie*g(e,.24,.34),g(e,-.9,.9),.014,g(e,.34,.68))}}{const Xt=lt[0]+At*.68-Qt*2.8,m0=lt[1]+Dt*.68-z0*2.8;ln(n,h,e,Xt,m0,7.6,2.5,.1,.34,.24,5)}const dt=xr.points,_t=dt[1],Tt=dt[2],Ct=Tt[0]-_t[0],p0=Tt[1]-_t[1],B0=Math.hypot(Ct,p0)||1,ve=Ct/B0,Wt=p0/B0,e0=Wt,s0=-ve,n0=1.95;for(let Xt=0;Xt<12;Xt++){const m0=yt(.42,.94,Xt/11),w0=_t[0]+Ct*m0-e0*.48,v0=_t[1]+p0*m0-s0*.48,g0=kt(w0,v0)+n0,c0=g(e,.32,.86),R0=St(w0+e0*.26,g0+c0*.55,v0+s0*.26);a0(n,St(w0,g0-.5,v0),R0,.022,.01,5);for(let te=0;te<14;te++){const se=te*2.39996+e()*.5,ge=St(w0+ve*g(e,-.35,.35)+e0*g(e,-.05,.42),g0+g(e,-.04,c0),v0+Wt*g(e,-.35,.35)+s0*g(e,-.05,.42)),G0=St(e0*g(e,.2,.85)+ve*Math.cos(se)*.55,g(e,.15,.95),s0*g(e,.2,.85)+Wt*Math.cos(se)*.55),Ht=te===0&&Xt%2===0,t0=g(e,.11,.18);fo(h,ge,G0,t0,t0*g(e,.42,.64),g(e,-1,1),.018,Ht?g(e,1.08,1.42):g(e,.18,.58))}}}}}function wf(t,o){const e=new ns;e.name="X3";const n=sf(t),s=new Map;function c(a){let h=s.get(a);return h||(h=new ye,s.set(a,h)),h}ef(n,c,o),Jh(n,c),gf(n,c);for(const[a,h]of s){if(h.vertexCount===0)continue;const u=new Ee(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function xf(t,o){const e=Zt(2446),n=o(t.bark),s=o(le({key:"e1-garden",params:{side:Xo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),c=Lc(e,.65,(l,i,f,r,p)=>a0(n,l,i,f,r,p),(l,i,f,r,p,w,b)=>{const x=new ht(-Math.sin(i),0,Math.cos(i)).multiplyScalar(r*.5),z=l.clone().add(new ht(Math.cos(i)*f,p-w,Math.sin(i)*f)),y=l.clone().lerp(z,.48);y.y+=w*.26,s.seed=b,s.quad(Ke(l),Ke(y.clone().add(x)),Ke(z),Ke(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=aa.furtherNorthLawn,v=be(a.s,a.o,Ce+1.78);a0(n,be(a.s,a.o,Ce),v,.21,.16,9);for(let l=0;l<7;l++){const i=be(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Ce+2.25+e()*.44);a0(n,v,i,.11,.064,8),c.shrub(i,l,.42,.21)}c.shrub(be(h.s,h.o,Ce),h.s,h.height,h.radius,1.2);for(const l of[-1,1])c.climber(be(104.2+l*.83,-4.35,Ce),be(104.2+l*.76,-4.38,1.43),be(104.2+l*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);a0(m,be(u.s,u.o,Ce),be(u.s,u.o,u.height+Ce),.048,.033,10),a0(m,be(u.s,u.o,u.height+Ce),be(u.s,u.o,u.height+Ce+.08),.09,.2,8),a0(o(t.ceramicWhite),be(u.s,u.o,u.height+Ce+.08),be(u.s,u.o,u.height+Ce+.35),.15,.21,8),a0(m,be(u.s,u.o,u.height+Ce+.35),be(u.s,u.o,u.height+Ce+.55),.26,.017,8);const d=o(t.timberGreen);for(const l of aa.candelabraCacti.items){const i=be(l.s,l.o,.88);a0(n,be(l.s,l.o,-.36),i,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const r=f*2.4,p=(.12+.32*e())*l.spread,w=l.s+Math.cos(r)*p,b=l.o+Math.sin(r)*p*.68,x=be(w,b,1.5+e()*.61),z=be(w,b,l.height-.9*e());a0(d,i,x,.105,.086,6),a0(d,x,z,.091,.045,6);const y=be(w+.19*Math.cos(r),b+.19*Math.sin(r),x.y+.35);a0(d,x,y,.071,.056,6),a0(d,y,be(w+.19*Math.cos(r),b+.19*Math.sin(r),z.y-.26),.055,.027,6)}}return c}function bf(t,o){const e=new ns;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new ye),n.get(f)}function c(f,r,p){const[w,b]=Ue(f,r);return[w,p,b]}function a(f,r,p,w,b,x,z,y=z){Yo(s(f),[c(r,w,z),c(r,b,z),c(p,b,y),c(p,w,y)],0,x)}const h=s(o),u=[[Ga,0],[Ga+.5,-.012],[90.8,-.012],[93.1,Ce-.014],[Ca,Ce-.014]];for(let f=1;f<u.length;f++){const[r,p]=u[f-1],[w,b]=u[f];h.quad(c(r,-6,0),c(r,-5,p),c(w,-5,b),c(w,-6,0)),h.quad(c(r,-5,p),c(r,2,p),c(w,2,b),c(w,-5,b)),h.quad(c(r,2,p),c(r,3,0),c(w,3,0),c(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const v=el();a(v,Ga,n1,-.95,.95,-.4,0),a(v,n1,w1,a1,.95,-.4,0,Ce);for(const[f,r]of[n1,Zn[1],Zn[0]].entries()){const p=[Zn[1],Zn[0],w1][f],w=ka((r+p)/2,-.4);a(t.stucco,r,p,-.95,a1,-.4,w-.032);const b=f===2?p:p-.085;a(v,r,b,-.95,a1,w-.032,w),b<p&&a(t.junctionStone,b,p,-.95,a1,w-.032,w)}a(v,w1,96.6,-.95,.95,-.4,Ce),a(v,94.6,96.6,-2,-.95,-.4,Ce),a(v,96.6,Ca,-.95,.95,-.4,Ce),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Ce);const m=Uc.gardenWall;a(t.stucco,...Ma(m.s),-4.76,-4.54,-.4,Ce+m.heightStart,Ce+m.heightEnd),a(t.stucco,...Ma(m.s),-4.23,-4.07,-.4,Ce+.15,Ce+.38),a(t.stucco,Ga,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ka(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let r=0;r<8;r++)a(t.timber,f-.45+r*.114,f-.344+r*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const r=m.door.s-.575+f*.048,p=w=>Math.sqrt(Math.max(0,w*w-(r+.024-m.door.s)**2));a(t.painted,r,r+.048,-4.55,-4.46,Ce,Ce+1.58+p(.58)),Math.abs(r+.024-m.door.s)<.46&&a(t.timberDark,r,r+.047,-4.47,-4.44,Ce,Ce+1.49+p(.46))}const d=xf(t,s);for(const f of o2.planters){const[r,p]=f.s;if(r<71||p>Ca)continue;const[w,b]=[...f.o].sort((y,S)=>y-S),x=y=>Math.max(ka(y,w),ka(y,b),ka(y,.5))+f.height,z=[r,n1,...Zn.slice().reverse(),p].filter(y=>y>=r&&y<=p);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=f.height>.3||f.id==="cervantes-alberto-corner-bed";A&&f.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const T=Math.ceil((M-S)/.5);for(let E=0;E<T;E++){const G=(E+.5)/T,P=S+(M-S)*G,I=be(P,(w+b)/2,x(S)*(1-G)+x(M)*G);d.shrub(I,P,f.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}f.coping==="brick"&&a(t.terracotta,r,p,w-.015,w+.135,x(r),x(r)+.038)}const l=Uc.seatPillar;a(t.stucco,...Ma(l.s),-1.8,-.95,-.4,Ce+l.seatHeight),a(t.stucco,...Ma(l.s),-1.8,-1.37,Ce+l.seatHeight,Ce+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Ce+l.pillarHeight,Ce+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Ce+.54,Ce+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Ce+.57,Ce+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Ce+1.15,Ce+1.36);const i=Uc.brickSteps;for(let f=0;f<i.risers;f++){const r=-.95-f*.28,p=Ce+i.totalRise*(f+1)/i.risers;a(t.painted,...Ma(i.s),r-.28,r,-.4,p-.036);for(let w=0;w<6;w++){const b=i.s[0]+w*.126;a(t.terracotta,b,b+.124,r-.28,r+.015,p-.036,p)}}a(t.terracotta,...Ma(i.s),-2.18,-1.79,-.4,Ce+i.totalRise);for(const[f,r]of n){const p=new Ee(r.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(wf(t,o)),e}function Ma(t){return[t[0],t[1]]}function yf({x0:t,x1:o,z0:e,z1:n}){const[s,c]=Ue(71.7,-6),[a,h]=Ue(123,-6),[u,v]=Ue(123,3),[m,d]=Ue(71.7,3),l=Math.min(n,Uo.z1),i=new $s([[t,-n],[t,-e],[-118,-e],[a,-h],[s,-c],[m,-d],[u,-v],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,r])=>new co(f,r)));return new Nl(i).rotateX(-Math.PI/2)}function Mf(t){const o=new ns;o.name="D2";const e=le({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new ye),n.get(b)}function c(b,x,z=Tn(b)){const[y,S]=ta(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...In(...Ue(2,-1.03))],[...In(...Ue(2,1.03))],[2,6.49],[44,6.49],[...In(...on(0,-1))],[...In(...on(0,1))],[...In(...on(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];s(e).quadUV(c(x,-2.4),c(y,-2.4),c(y,S),c(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),s(t.stucco).quad(c(x,z),c(y,S),c(y,S,0),c(x,z,0))}function h(b,x,z,y,S,M,k){const[A,T]=ta((x+z)/2,(y+S)/2);s(b).obox(A,T,mc.ax,mc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=Tn(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Zt(2269),v=new Hr(new Is(1,1),t.foliageCore,352),m=new Bl;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=ta(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));m.position.set(M,z-1.6+u()*3.6,k),m.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),m.rotation.set(.22*u(),S,.33*u()),m.updateMatrix(),v.setMatrixAt(b*22+y,m.matrix)}}v.name="D2-west-screen",v.castShadow=v.receiveShadow=!0,o.add(v);for(const[b,x]of[[-160,-24],[50,180]])s(t.lawn).quad(c(b,-35,-.12),c(x,-35,-.12),c(x,48,-.12),c(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])s(t.lawn).quad(c(b,2),c(x,2),c(x,6.5),c(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=Tn(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>Tn(y)-.23*So((35.5-y)/16,0,1);Yo(s(t.lawn),[c(b,6.58,x+.04),c(b+1,6.58,Tn(b+1)+.04),c(b+1,9.1,z(b+1)),c(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=In(b,x),y=6.78,S=Tn(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,T,E)=>h(k,z-A,z+A,y-A,y+A,S+T,S+E);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,T,E)=>{const[G,P]=Ue(A,T*b);return[G,E,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=c(z,6.49,.89),k=c(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);Yo(s(t.lawn),[y,M,A,S],0,0)}else Yo(s(t.lawn),[k,y,S,M],0,0)}const[d,l]=zn,i=s(C2());function f(b,x,z=z2(b,x)){const[y,S]=on(b,x);return[y,z,S]}const r=s(t.painted),p=s(N2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=vc(x),S=vc(z);if(i.quadUV(f(y,x),f(S,z),f(l,z),f(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>f(k,A,.88-.001*k);p.quad(M(Ua,x),M(Ua,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(T,E)=>f(T,E,.93);r.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),r.quad(f(M,x,0),f(k,z,0),A(k,z),A(M,x)),r.quad(A(M+.1,x),A(k+.1,z),f(k+.1,z,0),f(M+.1,x,0)),b===1&&r.quad(f(M,x,0),A(M,x),A(M+.1,x),f(M+.1,x,0)),b===w.length-1&&r.quad(A(k,z),f(k,z,0),f(k+.1,z,0),A(k+.1,z))}}Yo(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Yo(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(d-.1,5.3,.83),f(d-.1,3.6,.83)],0,0),s(t.stucco).quad(f(d,5.3),f(d,5.3,0),f(l,5.3,0),f(l,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(d-.1,3.6,0),f(d-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,x]of n){const z=new Ee(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==i,o.add(z)}return o}function zf(t,o,e,n){const s=t.outline,c=s.length;function a(b,x){return s.map(([z,y],S)=>{const M=s[(S+c-1)%c],k=s[(S+1)%c],[A,T]=xn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,T]})}const h=t.height,u=t.wall,v=h-.052,m=a(.012,0),d=a(.012,h-.04),l=a(0,h-.04),i=a(0,h),f=a(u,h),r=a(u,v);function p(b,x,z){for(let y=0;y<c;y++){const S=(y+1)%c;b.quad(x[y],z[y],z[S],x[S])}}p(o,m,d),p(e,d,l),p(e,l,i),p(e,i,f),p(o,f,r);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of q1.triangulateShape(x.map(([A,,T])=>new co(A,T)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,r,1),w(o,m,-1),v}function Sf(t,o,e,n){const{width:s,bottom:c,height:a,projection:h,bars:u,mid:v,frame:m}=t;function d(r,p,w,b,x,z,y){const S=(M,k)=>{const[A,T]=pt(m,v+M,-k);return[A,y,T]};Yo(r,[S(p,x),S(p,b),S(w,b),S(w,x)],y-z)}const l=s/2,i=h,f=c+a;d(n,-l-.07,l+.07,0,i+.035,c-.055,c),d(o,-l,l,0,.038,c,f);for(const r of[-l,0,l])d(o,r-.025,r+.025,.038,.073,c,f);for(let r=c+.045;r<f-.05;r+=.088)for(const p of[-1,1]){const w=p*l/2;d(o,w-l/2+.028,w+l/2-.028,.038,.06,r,r+.078)}for(let r=0;r<u;r++){const p=-l+r*s/(u-1);d(e,p-.012,p+.012,i-.012,i+.012,c,f)}for(const r of[-1,1]){const p=r*l;d(e,p-.012,p+.012,i/2-.012,i/2+.012,c,f);for(const w of[c+.04,c+.48,f-.1])d(e,p-.016,p+.016,.065,i-.012,w,w+.03)}for(const r of[c+.04,c+.48,f-.1])d(e,-l-.025,l+.025,i+.012,i+.04,r,r+.03)}function kf(t,o){const e=new ns;e.name="MP2";const n=new Map;function s(m){return n.has(m)||n.set(m,new ye),n.get(m)}const c=new ye,a=s("bark");function h(m,d,l,i,f,r,p){const w=new ht(Math.cos(d),0,Math.sin(d)),b=new ht(-w.z,0,w.x);c.seed=p;const x=(z,y)=>Ke(m.clone().addScaledVector(w,l*z).addScaledVector(b,i*y).add(new ht(0,f*z-r*z*z-.26*i*Math.abs(y),0)));for(const z of[-1,1])c.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),c.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const m of M3){const d=zf(m,s("stucco"),s("coping"),s("soilMound")),l=m.planting;for(let i=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,i++){const r=Zt(un(m.id+"-"+i)),[p,w]=xn(f,l.across),b=new ht(p,d-.009,w);if(l.kind==="mixed"&&i%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*r(),.012+.015*r(),.34+.37*r(),.075+.22*r(),.35+.35*r());else{const x=Lc(r,o,(y,S,M,k,A)=>a0(a,y,S,M,k,A),h),z=l.scale*(m.id==="south-lane-right-far-bed"&&i===0?.42:.68);x.shrub(b,r()*6.28,l.scale*l.heightScale*(.93+.16*r()),z)}}}for(const m of b2)Sf(m,s("timberDark"),s("ironBlack"),s("terracotta"));const u=le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=Xo;function v(m,d,l){const i=new Ee(d.build(),l);i.name="MP2-"+m,i.castShadow=i.receiveShadow=!0,e.add(i)}v("leaves",c,u);for(const[m,d]of n)v(m,d,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof Ee&&m.geometry.dispose();u.dispose()},e}const Wr=.026,sl=46,Dn=sl*Wr/2;function Pf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new _1(e);s.colorSpace=qc;const c=Ya(s,new y0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let v=13.21,m=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){v-=.09;continue}n.fillText(i,(m+.5)*116,149,88),o("ironBlack",v-.04,v+.04,.97,.991,1.976,2.15);for(const[r,p]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Ke(be(v+(.5-r)*.079,.968,2.063+(p-.5)*.167))),h.push((m+r)*116/1536,p);const f=m*4;u.push(f,f+2,f+1,f+2,f+3,f+1),v-=.085,m++}const d=new Ro;d.setAttribute("position",new Xe(a,3)),d.setAttribute("uv",new Xe(h,2)),d.setAttribute("aSeed",new Xe(new Array(a.length/3).fill(0),1)),d.setIndex(u),d.computeVertexNormals(),c.side=Xo;const l=new Ee(d,c);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Af(t,o,e,n){const s=e("ironBlack"),c=e("ironGreen");function a(v,m,d,l){const i=l/2;o("lanternPane",v-i*.82,v+i*.82,m-i*.82,m+i*.82,d,d+l*1.32);for(const r of[-1,1])for(const p of[-1,1]){const w=be(v+r*i*.78,m+p*i*.78,d),b=be(v+r*i,m+p*i,d+l*1.35);a0(s,w,b,.01),a0(s,b,be(v,m,d+l*1.87),.018)}o("ironBlack",v-i*.86,v+i*.86,m-i*.86,m+i*.86,d-.014,d+.014),o("ironBlack",v-i*1.15,v+i*1.15,m-i*1.15,m+i*1.15,d+l*1.31,d+l*1.36);const f=(r,p,w)=>Ke(be(v+(r===0||r===3?-p:p),m+(r<2?-p:p),d+l*w));for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(f(p,i*1.15,1.36),f(r,i*1.15,1.36),f(r,.018,1.86),f(p,.018,1.86))}a0(s,be(v,m,d+l*1.72),be(v,m,d+l*2.07),.035,.012)}function h(v,m,d,l,i){const f=v-d/2,r=v+d/2;o("painted",f-.055,r+.055,m-.19,m+.08,l-.19,l),o("terracotta",f-.05,r+.05,m-.205,m+.12,l,l+.032),o("painted",f-.07,r+.07,m-.18,m+.08,i,i+.085),o("painted",f-.105,r+.105,m-.21,m+.04,i+.085,i+.14);const p=Math.round(d/.109);for(let w=0;w<=p;w++){const b=f+w*d/p;o("ironGreen",b-.009,b+.009,m-.169,m-.15,l+.03,i)}for(const w of[l+.08,l+.48,l+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,r+.012,m-.178,m-.153,w,w+.021);for(const b of[f,r])o("ironGreen",b-.011,b+.011,m-.16,m+.06,w,w+.021)}}n.forEach(({s:v,face:m,width:d,sill:l,head:i},f)=>{if(f)for(const p of[-1,1]){const w=v+p*d*.25;o("timberBench",w-d*.245,w+d*.245,m+.077,m+.122,l,i);for(const b of[-1,1]){const x=w+b*(d*.25-.032);o("timberDark",x-.029,x+.029,m+.047,m+.079,l,i)}for(let b=l+.09;b<i-.05;b+=.055)o("timberDark",w-d*.25+.061,w+d*.25-.061,m+.064,m+.08,b,b+.043)}if(!f){o("timberBench",v-.405,v+.405,m+.092,m+.122,l,i),o("timber",v-.322,v+.322,m+.07,m+.092,l+.092,i-.1),o("timberBench",v-.295,v+.295,m+.062,m+.07,l+.123,i-.128);for(const w of[-1,1]){const b=v+w*.37;o("timberDark",b-.036,b+.036,m+.035,m+.1,l,i)}for(let w=0;w<48;w++){const b=v-.48+w*.02;o("painted",b,b+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",v-.5,v+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const b=v+w*(d/2+.055);o("painted",b-.055,b+.055,m-.047,m+.02,l-.14,i+.043)}const p=[[v-Dn,i]];for(let w=0;w<sl;w++){const b=w*Wr-Dn,x=v+((w+1)*Wr-Dn),z=2.59+.122*Math.cos(5.1*b);p.push([v+b,z],[x,z]),o("painted",v+b,x,.804,1.32,z-.006,z+.065),o("coping",v+b,x,.846,.99,z-.043,z-.005)}p.push([v+Dn,i]),_r(e("stucco"),Qn,.985,1.26,p);return}o("stucco",v-d/2,v+d/2,m,m+.047,l,l+.49),o("stucco",v-d/2,v+d/2,m,m+.047,i-.23,i),o("terracotta",v-d/2,v+d/2,m-.02,m+.06,l+.49,l+.515),o("stucco",v-d/2-.035,v+d/2+.035,m-.148,m+.005,0,l-.19),o("painted",v-d/2-.05,v+d/2+.05,m-.175,m-.14,0,.756),h(v,m,d,l,i),o("timberDark",v-.48,v+.48,m-.011,m+.025,4.18,5.54),h(v,m,.96,4.18,5.54);const r=v+.99;o("ironBlack",r-.05,r+.05,m-.045,m+.02,2.42,2.86),a0(s,be(r,m,2.56),be(r,m-.45,2.56),.017);for(let p=0;p<22;p++){const w=b=>be(r,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));a0(s,w(p*.237),w((p+1)*.237),.008)}for(const p of[.093,.303]){const w=b=>be(r,m-p+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)a0(s,w(.3*b),w(.3*(b+1)),.006)}a(r,m-.44,2.565,.225)}),Pf(t,o);for(const[v,m,d]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",v,m,d-.032,d,3.52,3.6),o("stucco",v,m,d-.12,1.93,6.23,6.36),o("coping",v,m,d-.19,d-.12,6.29,6.36);const l=Math.ceil((m-v)/.166);for(let i=0;i<l;i++){const f=v+(i+.5)*(m-v)/l;a0(e("roof"),be(f,d-.2,6.39),be(f,1.95,6.54),.083,.071,10)}}a0(e("painted"),be(19.63,1.046,.59),be(19.63,1.046,6.28),.044);for(const v of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,v,v+.029),a0(c,be(19.63,1.046,v),be(19.63,1.046,v+.029),.05,.05,10);for(let v=0;v<30;v++){const m=-1.93+v*.031,d=2.02+.14*Math.sin(v*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,d),o("painted",8.8,9.2,m,m+.031,d-.01,d+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),a0(c,be(9.58,-1.88,1.05),be(9.58,-1.88,3.58),.057,.034,10),a0(c,be(9.58,-1.88,1.05),be(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let v=0;v<=30;v++){const m=-.905+v*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let v=0;v<3;v++)for(let m=0;m<2;m++)o("ironBlack",10.11+v*.06,10.14+v*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function u(v,m,d,l,i,f){const r=(b,x)=>Ke(be(b,x,Ta(b)+f)),p=[r(m,l),r(m,i),r(d,i),r(d,l)];e(v).quad(p[0],p[1],p[2],p[3]);const w=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const x=p[b],z=p[(b+1)%4];e(v).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let v=0;v<19;v++)u("terracotta",8.535+.018*v,8.539+.018*v,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[v,m,d,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=m-l/2,f=m+l/2,r=v-d/2,p=v+d/2;if(u("ironBlack",r,p,i,f,.003),u(v<15?"coping":"ironGreen",r+.012,p-.012,i+.012,f-.012,.005),v>15){for(let w=i+.025;w<f-.018;w+=.016)u("ironBlack",r+.018,p-.018,w,w+.005,.0065);if(v<29)for(let w=r+.025;w<p-.018;w+=.022)u("ironBlack",w,w+.004,i+.018,f-.018,.0075);for(const w of[-.019,.019])u("ironBlack",v-.01,v+.01,m+w-.015,m+w+.015,.009)}else u("ironBlack",v-.013,v+.013,m-.011,m+.011,.007)}}const Hi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ef(t,o){const e=new ns;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new ye),n.get(f)}const c=(f,r,p)=>{const[w,b]=f===Gc?Jr(r):Ue(f,r);return[w,p,b]},a=(f,r,p,w,b,x,z)=>{if(f==="coping"){Yo(s(f),[c(r,w,z),c(r,b,z),c(p,b,z),c(p,w,z)],z-x);return}const[y,S]=Ue((r+p)/2,(w+b)/2);x>0&&s(f).quad(c(r,w,x),c(p,w,x),c(p,b,x),c(r,b,x)),s(f).obox(y,S,Qn.ax,Qn.az,p-r,b-w,x,z)};function h(f,r,p,w=!0){const b=new Ee(r.build(),p);b.name=f,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new ye;for(let f=1;f<La.length;f++){const[r,p]=La[f-1],[w,b]=La[f],x=f===4?1.12:1.03;u.quad(c(r,-x,p),c(r,x,p),c(w,x,b),c(w,-x,b));for(const z of[-1,1]){if(z<0&&r===10.1)continue;const y=x*z,S=[c(r,y,0),c(w,y,0),c(w,y,b),c(r,y,p)];z<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const v=s("stucco");u.quad(c(10.1,-1.5,.57),c(10.1,-1.03,.57),c(11.5,-1.03,.57),c(11.5,-1.5,.57)),v.quad(c(11.5,-1.5,0),c(10.1,-1.5,0),c(10.1,-1.5,.57),c(11.5,-1.5,.57));function m(f,r,p,w){v.quad(c(f,r,0),c(f,p,0),c(f,p,w),c(f,r,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const r=f<0?-1.08:.99,p=r+.09,w=s("painted"),b=Ta(2)+.023,x=Ta(6.4)+.023;w.quad(c(2,r,b),c(2,p,b),c(6.4,p,x),c(6.4,r,x));for(const[z,y,S]of[[2,6.4,p],[6.4,2,r]])w.quad(c(z,S,0),c(y,S,0),c(y,S,Ta(y)+.023),c(z,S,Ta(z)+.023));w.quad(c(2,r,0),c(2,p,0),c(2,p,b),c(2,r,b)),w.quad(c(6.4,p,0),c(6.4,r,0),c(6.4,r,x),c(6.4,p,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const d=(f,r,p,w)=>({left:Ue(f,r),right:Ue(f,p),base:0,top:w});A1(s("painted"),[d(11.5,-.99,-.91,.707),d(24.95,-.99,-.91,.707),d(25.78,-.878,-.758,.8)]),A1(s("soil"),[d(11.5,-1.9,-.94,.69),d(24.95,-1.9,-.94,.69),d(25.78,-1.9,-.82,.69),d(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,r,p,w){const{s:b,face:x,width:z,sill:y,head:S}=Hi[f],M=b-z/2,k=b+z/2,A=f===0?1.26:1.91;f===0?_r(s("stucco"),Qn,x,A,[[r,0],[p,0],[p,w],[b+Dn,w],[b+Dn,S],[k,S],[k,y],[M,y],[M,S],[b-Dn,S],[b-Dn,w],[r,w]]):_r(s("stucco"),Qn,x,A,[[r,0],[p,0],[p,w],[r,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),f&&a("painted",r,p,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Ee(new jo(.48,1.05,_n.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(_n.x,_n.soil/2,_n.z),i.receiveShadow=!0,e.add(i),Af(e,a,s,Hi),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var r;f instanceof Ee&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((r=f.material.map)==null||r.dispose(),f.material.dispose()))})};for(const[f,r]of n)h("W1-"+f,r,t[f]);return e}const Yn=.051;function If(t){const o=new ns;o.name="Eva-steps",o.position.set(Ss.ox,0,Ss.oz),o.rotation.y=Math.atan2(-Ss.az,Ss.ax);const e=new ye,n=new ye,[s,c]=Ve.across;Ve.risers.forEach((u,v)=>{const m=Ve.risers[v+1]??Ve.end,d=.5*(v+1)/Ve.risers.length,l=d-Yn;e.box(u,0,s,m,l,c),n.box(u,l,s,u+Yn,d,c),n.quad([u+Yn,l,s],[u+Yn,d,s],[m,d,s],[m,l,s]),n.quad([m,l,c],[m,d,c],[u+Yn,d,c],[u+Yn,l,c]),n.quad([m,l,s],[m,d,s],[m,d,c],[m,l,c])});function a(u,v,m){const d=(r,p)=>e.vertex([r,p,u],[0,0,m],r,p),l=d(0,0),i=d(v,0),f=d(v,.5*v/Ve.end);e.tri(l,m>0?i:f,m>0?f:i)}a(-.64,Ve.end,-1),a(s,Ve.risers[0],1);for(const[u,v]of[[-1.05,-.64],[c,1.05]])e.quad([Ve.end,0,u],[Ve.end,0,v],[Ve.end,.5,v],[Ve.end,.5,u]);const h=le({key:"eva-stone",surface:`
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
}`});for(const u of[new Ee(e.build(),t.painted),new Ee(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const kc=br.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Tf="elena-south-lawn-west-wall",Xn=(t,o)=>_e(t,[o[0]-t[0],o[1]-t[1]]),ic=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function An(t){return(o,e,n,s,c,a,h)=>{const[u,v]=pt(t,(e+n)/2,(s+c)/2);o.obox(u,v,t.ax,t.az,Math.abs(n-e),Math.abs(c-s),a,h)}}function pr(t,o,e,n){for(let s=1;s<o.length;s++){const c=o[s-1],a=o[s];An(Xn(c,a))(t,-.012,ic(c,a)+.012,-e/2,e/2,0,n)}}function ur(t,o,e,n,s=!1,c=!1,a){const h=e/2,u=Math.min(.02,h*.68),v=o.map(([i,f])=>new co(i,f)),m=[],d=(i,f,r=0)=>{const p=[];a!==void 0&&(r=Math.max(r,a-n));const w=(b,x,z,y)=>p.push(t.vertex([i.x-f.y*b,x>0?x+r:0,i.y+f.x*b],[-f.y*z,y,f.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),m.push(p)},l=v.length;v.forEach((i,f)=>{const r=i.clone().sub(v[(f+l-1)%l]).normalize(),p=v[(f+1)%l].clone().sub(i).normalize();if(!s&&(f===0||f===l-1)){if(d(i,f===0?p:r,c&&f===0?We:0),c&&f===0){const y=U0(pe,i.x,i.y)[0],S=p.x*pe.ax+p.y*pe.az;d(i.clone().addScaledVector(p,(Ho-y)/S),p,We)}return}const w=Math.atan2(r.cross(p),r.dot(p));if(Math.abs(w)<.001){d(i,p);return}const b=h+.006,x=i.clone().addScaledVector(r,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new co(-r.y,r.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=c&&f===1?We*U0(pe,M.x,M.y)[0]/Ho:0;d(M,new co(Math.cos(r.angle()+S),Math.sin(r.angle()+S)),k)}}),s&&m.push(m[0]);for(let i=1;i<m.length;i++){const f=m[i-1],r=m[i];for(let p=1;p<f.length;p++)t.tri(f[p-1],f[p],r[p]),t.tri(f[p-1],r[p],r[p-1])}if(!s)for(const i of[m[0].slice().reverse(),m[m.length-1]]){const f=i.map(w=>t.pos.slice(w*3,w*3+3)),r=new ht().subVectors(new ht(...f[1]),new ht(...f[0])).cross(new ht().subVectors(new ht(...f[f.length-1]),new ht(...f[0]))).normalize(),p=f.map(w=>t.vertex(w,[r.x,r.y,r.z],0,w[1]));for(let w=2;w<p.length;w++)t.tri(p[0],p[w-1],p[w])}}function nl(t){const o=eo.steps[0],e=.14,[n,s]=U0(t,...pt(pe,0,.85)),c=o.width/2+e/2,a=o.front+e/2;return{width:e,end:n,far:s,near:a,bend:c,shoulder:n-e,start:c+.15}}function qf(t){const{s:o,o:e}=mn.lamp,n=(c,a)=>pt(Mo,o+c,e+a),s=(c,a,h=16,u=[0,0])=>{const v=a.map(([d,l])=>Array.from({length:h},(i,f)=>{const r=.081+(d-2.802)*.045/.333,p=(f+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(p)+u[0]*r,l*w*Math.sin(p)+u[1]*r);return[b,d,x]})),m=(d,l)=>c.horizontal(v[d].map(([i,,f])=>[i,f]),a[d][0],l);m(0,!1);for(let d=1;d<v.length;d++)for(let l=0;l<h;l++){const i=(l+1)%h;c.quad(v[d-1][l],v[d][l],v[d][i],v[d-1][i])}m(v.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const c of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[c,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function _f(t,o,e,n,s){const c=new ye;for(const qt of kc)c.horizontal(qt,.098);const a=new Ee(c.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new ye;for(const qt of br.borders){const Ft=qt.id==="cervantes-elena-lawn-1-curb",E0=Ft?[kc[0][3],...qt.points]:qt.points;ur(h,E0,.106,.145,!1,Ft)}const u=br.regions.find(qt=>qt.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const qt of Rn.planters)ur(h,qt.ring,qt.wall,qt.height,!0);const v=_e(eo.origin,eo.along),{width:m,far:d,near:l,bend:i,shoulder:f,start:r}=nl(v),p=.235,w=(eo.bed.height-p)*Ho/We,b=[pt(pe,5.02,.85),pt(pe,w,.85),pt(v,f,d),pt(v,r,l),pt(v,i,l),pt(v,i,eo.steps[0].back)];ur(h,b,m,p,!1,!0,eo.bed.height);const x=new Ee(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(qt,Ft,E0,I0,Nt)=>{const T0=An(qt),V0=Ft-E0/2,d0=Ft+E0/2,W0=Math.sign(Nt);for(let Kt=0;Kt<10;Kt++){const Rt=V0+E0*Kt/10;T0(t.timberDark,Rt,Rt+E0/10-.004,Nt,Nt+W0*.033,.07,I0)}for(const Kt of[V0-.09,d0])T0(t.painted,Kt,Kt+.09,Nt,Nt+W0*.085,0,I0+.12);T0(t.painted,V0-.1,d0+.1,Nt,Nt+W0*.12,I0,I0+.12),T0(t.terra,V0-.04,d0+.04,Nt,Nt+W0*.2,0,.1),T0(t.ironB,d0-.17,d0-.08,Nt+W0*.03,Nt+W0*.094,1,1.046)};for(const qt of M1.walls.filter(Ft=>Ft.id.startsWith("elena-south-")))for(let Ft=1;Ft<qt.points.length;Ft++){const E0=qt.points[Ft-1],I0=qt.points[Ft],Nt=Xn(E0,I0),T0=ic(E0,I0),V0=qt.thickness/2,d0=An(Nt),W0=qt.id==="elena-south-mouth-patio-wall"&&Ft===1,Kt=W0?.765:0,Rt=W0?.142:0;if(W0&&d0(t.painted,0,T0,-V0,V0,0,Rt),d0(t.painted,Kt,T0,-V0,V0,Rt,qt.height),d0(t.painted,Kt-.025,T0+.025,-V0-.03,V0+.03,qt.height,qt.height+.065),W0){const nt=V0+.03;t.painted.horizontal([pt(Nt,Kt-.025,-nt),pt(Nt,T0+.025,-nt),pt(Nt,T0+.025,nt),pt(Nt,Kt-.025,nt)],qt.height,!1)}for(const nt of qt.doors){const[lt]=U0(Nt,nt.at[0],nt.at[1]);lt>0&&lt<T0&&z(Nt,lt,nt.width,nt.height,-V0)}for(const nt of mn.climbers.filter(lt=>lt.wall===qt.id&&lt.segment===Ft-1)){const lt=nt.side==="west"?1:-1;s.push({p:pt(Nt,nt.from,lt*V0),q:pt(Nt,nt.to,lt*V0),n:[lt*Nt.cx,lt*Nt.cz],top:nt.height+.24,base:nt.height*.46})}if(qt.id===Tf&&Ft===1){const nt=mn.sign;[...nt.plaques].reverse().forEach((lt,Mt)=>{const[At,Dt]=pt(Nt,nt.from+nt.plaqueWidth/2+Mt*(nt.plaqueWidth+nt.gap),-V0);n.push({x:At,z:Dt,y:nt.y,nx:-Nt.cx,nz:-Nt.cz,text:lt,w:nt.plaqueWidth,h:nt.plaqueHeight,darkTiles:!0})})}}for(const qt of mn.facade){const Ft=An(Xn(qt.face[0],qt.face[1]));for(const E0 of qt.boxes)Ft(t.painted,E0.along[0],E0.along[1],-E0.out[1],-E0.out[0],E0.y[0],E0.y[1])}const y=Rn.planters.find(qt=>qt.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),qf(t);const{wall:S,pergola:M,steps:k}=Os,[A,T]=S.points,E=Xn(A,T);pr(t.painted,S.points,S.thickness,S.height),pr(t.painted,S.points,S.thickness+.05,.14),z(E,S.door.along,S.door.width,S.door.height,S.thickness/2);const[G,P]=M.points,I=Xn(G,P),q=ic(G,P),L=An(I),R=M.depth/2,D=M.width/2;for(const qt of[0,q])L(t.ironG,qt-D/2,qt+D/2,-.05,.05,0,M.height),L(t.ironG,qt-D,qt+D,-.08,.08,0,.18),L(t.painted,qt-D,qt+D,-R,R,M.height-.1,M.height+.04);const j=new $s;j.moveTo(-.1,0),j.quadraticCurveTo(q/2,.36,q+.1,0),j.lineTo(q+.1,.13),j.quadraticCurveTo(q/2,.49,-.1,.13),j.closePath();const C=new Zs(j,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(I.az,I.ax));for(const qt of[-R,0,R-.094]){const Ft=new Ee(C,o.painted),[E0,I0]=pt(I,0,qt);Ft.position.set(E0,M.height,I0),Ft.castShadow=Ft.receiveShadow=!0,e.add(Ft)}for(let qt=0;qt<=12;qt++){const Ft=qt/12,E0=M.height+.105+.18*(1-(2*Ft-1)**2);L(t.timberDark,Ft*q-.022,Ft*q+.022,-R-.06,R+.06,E0,E0+.05)}const F=Ea.planter,K=Lr;pr(t.painted,[...K,K[0]],F.wall,F.height),t.coir.horizontal(K,F.height-.025);const ot=An(W1);ot(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((qt,Ft)=>{const E0=k.risers[Ft+1]??k.end,I0=pn*(Ft+1)/k.count;ot(t.painted,qt,E0,-.41,.41,0,I0),ot(t.terra,qt+.065,E0,-.39,.39,I0,I0+.004)});const X=An(Ss),it=an.gatewayAlong,at=an.opening/2,gt=.51+an.height;for(const qt of[-1,1]){X(t.painted,it-.15,it+.15,qt*at,qt*(at+an.pierWidth),0,gt);for(let Ft=0;Ft<=9;Ft++){const E0=it-.95+Ft*.09;X(t.ironG,E0-.01,E0+.01,qt*.816,qt*.842,.54,gt-.08)}for(const Ft of[.54,.73,1.52,gt-.3,gt-.1])X(t.ironG,it-.97,it-.12,qt*.807,qt*.85,Ft,Ft+.03)}X(t.painted,it-.15,it+.15,-at-an.pierWidth,at+an.pierWidth,gt,gt+an.headHeight),X(t.painted,it-.2,it+.2,-at-.33,at+.33,gt+an.headHeight,gt+an.headHeight+.07);const Gt=Ea.gateway,[Ot,jt]=Gt.points,Jt=Xn(Ot,jt),o0=An(Jt),l0=Xn(Ea.lane.from,Ea.lane.to),N0=-U0(l0,...Ot)[1]/(Jt.ax*l0.cx+Jt.az*l0.cz),[f0,Q0]=Gt.opening.map(qt=>N0+qt),K0=Gt.pier;o0(t.painted,0,f0,-.125,.125,0,Gt.height),o0(t.painted,Q0,ic(Ot,jt),-.125,.125,0,Gt.height);for(const qt of[f0-K0.width,Q0])o0(t.painted,qt,qt+K0.width,-.37/2,K0.depth/2,0,K0.height);o0(t.painted,f0,Q0,-.125,.125,Gt.height,K0.height),o0(t.painted,f0-.46,Q0+.46,-.23,.23,K0.height,K0.height+.1);for(let qt=0;qt<14;qt++)o0(t.ironB,Q0-.042,Q0,.11+qt*.106,.126+qt*.106,.05,1.95);for(const qt of[.05,.88,1.92])o0(t.ironB,Q0-.046,Q0,.11,1.51,qt,qt+.04)}const Lr=[...Ea.planter.ring,...Os.cap.ring.slice(1,-1).reverse()],al=(sn-.12-1.72)/(X0-.05);function Gf(t){const o=X0+.3,e=X0+Va+.12,n=fa/2+.04;for(const{side:s,bays:c}of Oa){const a=(h,u,v,m,d,l,i)=>{const[f,r]=pt(M0,(u+v)/2,s*(m+d)/2);h.obox(f,r,M0.ax,M0.az,v-u,d-m,l,i),l>0&&h.horizontal(Be(M0,u,v,s*m,s*d),l,!1)};for(const h of c)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,sn-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,sn);if(a(t.stucco,.003,1.02,o-.005,X0+1.005,sn-.005,5.76),s>0){const h=(d,l,i,f,r)=>{const p=z=>[pt(M0,d-z,i-z),pt(M0,l+z,i-z),pt(M0,l+z,f+z),pt(M0,d-.012-z,f+z),pt(M0,d-.012-z,1.622),pt(M0,d-z,1.622)];let[w,b]=r[0],x=p(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of r.slice(1)){const S=p(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,T]=x[M],[E,G]=x[k],[P,I]=S[k],[q,L]=S[M];t.painted.quad([E,w,G],[A,w,T],[q,z,L],[P,z,I])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,X0-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,X0-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=d=>{const l=Math.max(0,d)*Math.PI/56,i=Math.max(0,d-6)/10,f=-.308+.033*i,r=.018-.033*i,p=X0-.07+.033*i,w=X0+.076;return[[f,p],[r,p],[r,w],[f-.019,w],[f-.019,1.648],[f,1.648]].map(([b,x])=>{const[z,y]=pt(M0,b,x*Math.cos(l));return[z,d<0?.91:1.72+x*al*Math.sin(l),y]})};let v=u(-1);const m=(d,l)=>{const[i,f,r,p,w,b]=d;l?(t.painted.quad(i,f,r,b),t.painted.quad(b,r,p,w)):(t.painted.quad(b,r,f,i),t.painted.quad(w,p,r,b))};m(v,!0);for(let d=0;d<=16;d++){const l=u(d);for(let i=0;i<l.length;i++){const f=(i+1)%l.length;t.painted.quad(v[f],v[i],l[i],l[f])}v=l}m(v,!1);continue}a(t.painted,-.32,.035,X0-.115,o+.018,0,.74),a(t.painted,-.33,.048,X0-.126,o+.028,.74,.776)}}class Do{constructor(o,e,n=!0){_0(this,"mats",[]);_0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Hr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function oc(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[h,u]of o)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),s.push(0,0,1);const c=[];for(let h=1;h<o.length-1;h++)c.push(0,h,h+1);const a=new Ro;return a.setAttribute("position",new Xe(e,3)),a.setAttribute("normal",new Xe(s,3)),a.setAttribute("uv",new Xe(n,2)),a.setIndex(c),a.computeVertexNormals(),a}function mr(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/t+.5,u);const c=[];for(let h=1;h<e.length-1;h++)c.push(0,h,h+1);const a=new Ro;return a.setAttribute("position",new Xe(n,3)),a.setAttribute("uv",new Xe(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function Df(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[c,[a,h,u]]of n.entries())for(let v=0;v<=6;v++){const m=v/3-1,d=h*m+a*.19,l=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),i=u+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(d)*l,i,Math.sin(d)*l),o.push(v/6,a),c&&v){const f=c*7+v;e.push(f-8,f-7,f,f-8,f,f-1)}}const s=new Ro;return s.setAttribute("position",new Xe(t,3)),s.setAttribute("uv",new Xe(o,2)),s.setIndex(e),s.computeVertexNormals(),s}function vr(t=3){const o=[],e=[],n=[];for(let c=0;c<t;c++){const a=c/t*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let v=0;v<=6;v++){const m=(v/6-.5)*1.6,d=1-Math.abs(m)*.3,l=a+m*.55;u.push([Math.cos(l)*d,Math.sin(l)*d,.25+Math.abs(m)*.1])}for(const v of u)o.push(v[0],v[2],v[1]),e.push(.5+v[0]*.5,.5+v[1]*.5);for(let v=1;v<u.length-1;v++)n.push(h,h+v,h+v+1)}const s=new Ro;return s.setAttribute("position",new Xe(o,3)),s.setAttribute("uv",new Xe(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Wf(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const v=(u/(t-1)-.5)*Math.PI*.892,m=Math.sin(v),d=Math.cos(v),l=o*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(m)),i=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*u))*(.6+Math.abs(v)),r=4;for(let p=0;p<=r;p++){const w=p/r,b=w*l,x=[.002,.011,.025,.026,.002][p],z=m*b,y=.55+d*b,S=f(w)+Math.abs(m)*.05*w;e.push(z-d*x,y+m*x,S,z,y,S+x*.52,z+d*x,y-m*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let p=0;p<r;p++)for(let w=0;w<2;w++){const b=i+p*3+w;s.push(b,b+1,b+4,b,b+4,b+3)}}const h=new Ro;return h.setAttribute("position",new Xe(e,3)),h.setAttribute("uv",new Xe(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Lf(t=2.6,o=34){const e=[],n=[],s=[],c=v=>new ht(0,t*(.42*Math.sin(v*Math.PI*.62)-.3*v*v),-v*t),a=v=>c(Math.min(1,v+.01)).sub(c(Math.max(0,v-.01))).normalize();{const m=e.length/3;for(let d=0;d<=14;d++){const l=d/14,i=c(l),f=.035*(1-l*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,l,.55,l)}for(let d=0;d<14;d++){const l=m+d*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new ht(0,1,0);for(let v=0;v<o;v++){const m=.1+v/o*.88,d=c(m),l=a(m);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((v*7+(i>0?3:0))%5)/5),r=new ht(i*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),p=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=d.clone().addScaledVector(r,f*x).addScaledVector(h,-.22*f*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=p+b*2;s.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new Ro;return u.setAttribute("position",new Xe(e,3)),u.setAttribute("uv",new Xe(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const bs=new go,Bs=new en,js=new l2,is=new ht,Ts=new ht;function k0(t,o,e,n,s,c,a,h,u){js.set(s,c,a,"YXZ"),Bs.setFromEuler(js),is.set(o,e,n),Ts.set(h,h,h),bs.compose(is,Bs,Ts),t.add(bs,u)}function ce(t,o=0){return o===1?new y0(g(t,.04,.075),g(t,.12,.2),g(t,.03,.055)):o===2?new y0(g(t,.09,.15),g(t,.18,.27),g(t,.045,.08)):new y0(g(t,.05,.11),g(t,.15,.27),g(t,.03,.065))}function rs(t){return new y0(g(t,.55,.78),g(t,.015,.05),g(t,.2,.36))}function jf(t,o,e,n,s=[]){var ii;const c=new ns;c.name="foliage";const a=Zt(20261212),h=new Do(oc(),t.leaves),u=new Do(oc(.55),t.leaves),v=new Do(oc(.7),t.leaves),m=new Do(vr(3),t.bracts),d=new Do(vr(5),t.bracts,!1),l=new Do(Wf(),t.fronds),i=new Do(Lf(),t.fronds),f=new Do(mr(.16),t.fronds),r=new Do(mr(.05,.2),t.leaves,!1),p=[],w=[],b=new Do(vr(3),t.bracts,!1),x=new Do(oc(.5),t.bark,!1),z=new Do(mr(.035,.15),t.leaves,!0),y=Zt(4242),S=new ye,M=[],k=[],A=[],T=[],E=[],G=[],P=Math.max(.3,e),I=(_,W,$,U,N,Q,B,H,O=M)=>{const V=Math.hypot(U-_,N-W,Q-$),ct=new jo(H,B,V,7,1,!0);ct.translate(0,V/2,0);const rt=new ht(U-_,N-W,Q-$).normalize();ct.applyQuaternion(new en().setFromUnitVectors(new ht(0,1,0),rt)),ct.translate(_,W,$),O.push(ct)},q=(_,W)=>.055*Math.sin(18*_.x+13*_.y+22*_.z+W),L=(_,W,$,U,N)=>{const Q=new Is(U,U>.3?2:1),B=Q.getAttribute("position");for(let H=0;H<B.count;H++){const O=new ht().fromBufferAttribute(B,H),V=1+q(O,_);B.setXYZ(H,O.x*V,O.y*V*N,O.z*V)}Q.translate(_,W,$),p.push(Q)},R=(_,W,$,U,N,Q,B=h,H=.09,O,V=a)=>{L(_,W,$,U*.94,.85);const ct=Math.round(N*P);for(let rt=0;rt<ct;rt++){const tt=V()*2-1,Z=V()*Math.PI*2,et=U*(.79+.14*Math.cbrt(V())),Y=Math.sqrt(1-tt*tt)*Math.cos(Z),J=Math.sqrt(1-tt*tt)*Math.sin(Z),st=_+Y*et,ft=W+tt*et*.85,xt=$+J*et;if(!(ft<.02))if(O&&V()<O.frac)k0(O.sc,st,ft,xt,V()*6,V()*6,V()*6,O.size*g(V,.7,1.3),O.col());else{const wt=Math.atan2(Y,J);k0(B,st,ft,xt,Math.acos(Math.max(-1,Math.min(1,tt)))+g(V,-.5,.5),wt+g(V,-.6,.6),g(V,-.6,.6),H*g(V,.75,1.25),ce(V,Q))}}};for(const _ of s){const W=_.hall||_.retired?Lo([h.mats,h.cols,d.mats,d.cols,p]):void 0;R(_.x,_.y,_.z,_.r,Math.round(_.n*1.6),1,h,.092,_.flower==="red"?{col:()=>new y0(.72,g(a,.01,.05),.03),frac:.14,sc:d,size:.032}:void 0),W==null||W()}const D=Zt(2520),j=_=>{const W=_<0,$=Zt(W?25202519:26902520),U=(tt,Z,et)=>{const[Y,J]=pt(M0,8.25+tt,_+Z);return new ht(Y,$0+et,J)},N=(tt,Z,et)=>(I(tt.x,tt.y,tt.z,Z.x,Z.y,Z.z,et,et*.58),Z),Q=[],B=W?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[tt,Z,et]of B){const Y=U(.31*tt,.34*Z,.425),J=N(Y,U(.59*tt,.59*Z,.52+(et-.72)*.355),g($,.014,.024)),st=N(J,U(tt,Z,et),.011);for(let ft=0;ft<7;ft++){const xt=ft*2.4+$(),wt=g($,-.11,.12),zt=J.clone().lerp(st,g($,.1,.72)),mt=U(tt+.096*Math.cos(xt),Z+.135*Math.sin(xt),Math.max(.709,et+wt));Q.push([zt,N(zt,mt,.0045)])}}const H=new ht,O=U(0,0,0);let V=Q[0],ct=0,rt=0;for(let tt=0;tt<1450*P;tt++){const Z=Q[Math.floor(D()*Q.length)],et=D(),Y=D(),J=g(D,-1.22,1.22),st=tt%9,ft=st<4;st===0&&(V=Z,ct=.48+.48*et,rt=Math.atan2(V[1].x-O.x,V[1].z-O.z)+J);const[xt,wt]=ft?V:Z;H.lerpVectors(xt,wt,ft?ct+.038*(Y-.5):.15+.85*(.83*et+.17*Y));const zt=ft?rt+st*1.72+.32*J:Math.atan2(H.x-O.x,H.z-O.z)+J,mt=re.smoothstep(H.y-$0,W?.89:.84,W?1.32:1.142),ut=ft?g(D,1.17,1.97)-.67*mt+.092*st:g(D,.58,2.68)-.32*mt,vt=ce(D,1).multiplyScalar(g(D,.34,.69)+mt*.15);ft&&vt.multiplyScalar(.93+.27*mt),vt.r*=1.36+.49*mt,vt.b*=.91;const bt=(.575-Math.hypot(H.x-O.x,H.z-O.z))/1.094;k0(h,H.x,H.y,H.z,ut,zt,g(D,-1.19,1.19),Math.min(ft?g(D,.117,.179):g(D,.155,.193),bt,(H.y-$0-.503)/1.094),vt)}};j(-1),j(1);const C=(_,W,$,U,N,Q,B,H)=>{const O=$0+(U+$)/2,[V,ct]=pt(M0,_,W),rt=$0+$+.04;I(V,$0+.28,ct,V,rt,ct,.029,.019);for(const st of[-1,1]){const[ft,xt]=pt(M0,_+N*st*.45,W+Q*st*.4);I(V,rt,ct,ft,O,xt,.017,.007)}const tt=new Is(1,4),Z=tt.getAttribute("position"),et=st=>Math.sign(st)*Math.pow(Math.abs(st),.51);for(let st=0;st<Z.count;st++){const ft=Z.getX(st),xt=Z.getY(st),wt=Z.getZ(st),mt=1+.047*Math.sin(ft*7+xt*6+wt*5+_*W),[ut,vt]=pt(M0,_+et(ft)*N*mt,W+B*xt+et(wt)*Q*mt*(.94+.1*xt));Z.setXYZ(st,ut,O+(et(xt)*mt+B*wt*2)*(U-$)/2,vt)}tt.computeVertexNormals(),p.push(tt);const Y=new ht,J=new ht;for(let st=0;st<H*P;st++){const ft=Math.floor(D()*Z.count/3)*3;Y.fromBufferAttribute(Z,ft).lerp(J.fromBufferAttribute(Z,ft+1),D()),Y.lerp(J.fromBufferAttribute(Z,ft+2),D()**2);const xt=Math.atan2(Y.x-V,Y.z-ct)+g(D,-.85,.85),wt=Math.PI/2-(Y.y-O)*1.8+g(D,-.7,.7),zt=re.smoothstep((Y.y-O)/(U-$),.11,.46),mt=ce(D,1).multiplyScalar(g(D,.55,1.22)+(Y.y-O)*.45);mt.multiply(new y0(.71+1.85*zt,.77+1.21*zt,.78+.24*zt)),k0(h,Y.x,Y.y,Y.z,wt,xt,D()*6.28,g(D,.055,st%9===0?.19:.12),mt)}};C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const F=Zt(2202),[K,ot]=pt(M0,9.66,-.94),X=$0+1.99,[it,at]=pt(M0,9.636,-.93);I(it,$0+.28,at,K,X,ot,.055,.034);const gt=new Yr(1,1,1,9),Gt=gt.getAttribute("position");for(let _=0;_<Gt.count;_++){const W=Math.floor(_/2)/9;Gt.setXYZ(_,Gt.getX(_)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}gt.computeVertexNormals();const Ot=new Do(gt,t.fronds),jt=Zt(2519);for(let _=0;_<86;_++){const W=_%5===0,$=W?g(jt,-1.65,-1.16):g(jt,-.41,.18),U=_*2.4,N=g(jt,-.42,.42),Q=W?g(jt,.39,.69):g(jt,.7,1.14),H=-(M0.cx*Math.sin(U)+M0.cz*Math.cos(U))*(.45*Math.cos($)-.8*Math.sin($)),O=(ro.hw-.97)/Math.max(.01,H);k0(Ot,K,X,ot,$,U,N,Math.min(Q,O),ce(jt,2).multiplyScalar(g(jt,.32,1.02)))}for(let _=0;_<290;_++)F();for(const _ of[-1,1]){const[W,$]=pt(M0,_<0?11.15:11.55,_*.94),U=$0+2.44;I(W,$0+.25,$,W,U,$,.046,.025);for(let N=0;N<8;N++){const Q=N===0,B=g(F,10,12.8),H=_*g(F,.23,1),O=g(F,3.24,3.61),[V,ct]=Q?pt(M0,_<0?10.48:11.06,_<0?-.17:.09):pt(M0,B,H),rt=Q?_<0?3.5:3.38:O;I(W,U,$,V,rt,ct,.021,.006),R(V,rt,ct,g(F,.24,.43),240,2,h,.12,{col:()=>rs(F),frac:.027,sc:m,size:.054},F)}}const Jt=Zt(2521);for(const _ of[-1,1]){const[W,$]=pt(M0,_<0?11.15:11.55,_*.94),[U,N]=pt(M0,_<0?10.35:10.83,_*.17),Q=$0+2.75;I(W,$0+2.44,$,U,Q,N,.018,.009);for(let B=0;B<7;B++){const H=.22+.13*B,O=[W+(U-W)*H,Q-.31*(1-H),$+(N-$)*H],V=_<0?10.5:11,[ct,rt]=pt(M0,V+g(Jt,-.32,.32),_*(.64-.79*H+g(Jt,-.14,.14))),tt=g(Jt,2.82,3.13);I(...O,ct,tt,rt,.008,.002);for(let Z=0;Z<56*P;Z++){const et=g(Jt,.18,1);k0(h,O[0]+et*(ct-O[0]),O[1]+et*(tt-O[1]),O[2]+et*(rt-O[2]),g(Jt,.3,2.95),Z*2.4,Jt()*6.28,g(Jt,.068,.145),ce(Jt,2).multiplyScalar(g(Jt,.7,1.65)))}}}for(const _ of[-1,1]){const W=Io.a0+(_<0?1.7:1.1),[$,U]=pt(M0,W,_*(Io.path+.14)),N=$0+.49;I($,$0,U,$,N,U,.032,.019);for(let Q=0;Q<5;Q++){const[B,H]=pt(M0,W+g(F,-.35,.35),_*g(F,.5,1.02)),O=N+g(F,.08,_<0?.86:.49);I($,N,U,B,O,H,.014,.005),R(B,O,H,g(F,.18,.32),118,2,h,.115,void 0,F)}}const o0=Zt(3164),{from:l0,to:N0}=ko.lane,f0=_e(N0,[N0[0]-l0[0],N0[1]-l0[1]]),Q0=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],K0=(_,W,$)=>{const[U,N]=pt(f0,-_,W);I(U,.359,N,U,$,N,.056,.039);const Q=new $l(.039,7,-Math.PI/2);return M.push(Q.rotateX(-Math.PI/2).translate(U,$,N)),new ht(U,$,N)},qt=[];for(const[_,[W,$,U,N]]of Q0.entries()){const Q=K0(W,$,U+g(o0,-.04,.04)),{x:B,y:H,z:O}=Q,V=_===1||_===3;V&&qt.push(Q);for(let ct=0;ct<19;ct++){const rt=.08+.081*ct+g(o0,-.12,.12),tt=N*g(o0,.74,1.03)*(V?1-.195*Math.sin(rt)**2:1),Z=ce(o0,2).multiplyScalar((V?.535:.445)-ct*.011);Z.r*=1.28,Z.b*=1.21,!(!V&&ct>=13)&&k0(l,B,H,O,-rt,2.4*ct+_,.53*Math.sin(3*_+ct),tt,Z)}}const Ft=Zt(28002967),E0=(_,W,$,U,N)=>{const Q=Ft()*Math.PI*2;for(let B=0;B<W;B++){const H=B/(W-1),O=$+U*H+g(Ft,-.13,.13),V=Q+2.4*B+g(Ft,-.24,.24),ct=g(Ft,-.64,.64),rt=N*g(Ft,.78,1),tt=ce(Ft,2).multiplyScalar(g(Ft,.218,.381));tt.r*=1.17+.43*H,tt.b*=1.22,k0(l,_.x,_.y,_.z,-O,V,ct,rt,tt)}};for(const _ of qt)E0(_,15,1.53,1.12,.471);E0(K0(1.424,1.454,.836),16,.27,1.93,.442),E0(K0(1.476,1.876,.923),16,.15,2.04,.475),E0(K0(1.421,2.329,.769),16,.2,1.77,.397);const I0=2*yc.length*3*32;for(let _=0;_<I0*5;_++)o0();const Nt=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Mr(Nt.fill(I0),1));const T0=di.trees[0],[V0,d0]=T0.point,W0=Lo([h.mats,h.cols,p]);R(V0,1.65,d0,.65,820,1,h,.08),W0(),E.push({x:V0,z:d0,r:.14});const Kt=(_=!1)=>Lo([...[h,u,v,m,d,l,i,f,r,b,x,z].flatMap(W=>[W.mats,W.cols]),..._?[]:[E,G],p,w,M,A,T,S.idx]),Rt=_e(eo.origin,eo.along),nt=o.beds;let lt,Mt=!1,At=!1,Dt=!1;for(let _=0;_<nt.length;_++){const W=nt[_];if(W.width<.3)continue;const[$,U]=U0(Mo,W.x,W.z),N=$>.7&&$<2.2&&U<0&&U>-1.55,[Q,B]=U0(M0,W.x,W.z),H=W.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(B)<2.42,[O,V]=U0(Rt,W.x,W.z),ct=W.lane==="cervantes"&&Math.abs(O-.72)<.1&&Math.abs(V+.6)<.1,rt=W.lane==="cervantes"&&Math.abs(O+1.08)<.1&&Math.abs(V+.6)<.1,tt=Math.abs(U+1.643)<.04,Z=W.lane==="cervantes"&&Math.abs($-1.44)<.04&&(tt||Math.abs(U+2.243)<.04),[et,Y]=U0(pe,W.x,W.z),J=W.lane==="cervantes"&&et>-7.91&&et<-4.59&&Math.abs(Y-1.397)<.01;J&&(Mt=!0);const st=W.lane==="cervantes"&&et>-7.31&&et<-3.98&&Math.abs(Y+1.403)<.01;st&&(At=!0);const ft=W.lane==="cervantes"&&et>-8.51&&et<-7.85&&Math.abs(Y+1.404)<.01;ft&&(Dt=!0);const xt=J||st||ft?Lo([p,h.mats,h.cols,v.mats,v.cols,d.mats,d.cols,f.mats,f.cols,z.mats,z.cols]):Z?Lo([p,h.mats,h.cols,d.mats,d.cols]):ct||rt?Lo([p,w,h.mats,h.cols,d.mats,d.cols]):H?Kt(!0):W.lane==="cervantes"&&(N||zr(W.x,W.z))?Kt():void 0,zt=W.lane==="cervantes"&&Math.abs(V+.6)<.1&&O>-1.8&&O<-1.4?Lo([p,w,h.mats,h.cols,d.mats,d.cols]):void 0,mt=nt[_-1];mt&&mt.lane===W.lane&&Math.hypot(mt.x-W.x,mt.z-W.z)<.9;const ut=Math.floor(W.s/6.5)+(W.nx>0?100:0),vt=Zt(ut*7919+W.lane.length*31)(),bt=W.width,Pt=W.lane==="elena-north"&&W.nx<0&&W.s>28&&W.s<30,Ut=h.mats.length,$t=d.mats.length,Vt=f.mats.length,Bt=Pt?Lo([p,h.mats,h.cols,d.mats,d.cols,f.mats,f.cols]):void 0,u0=W.lane==="elena-north"&&W.nx<0&&W.s>33.2&&W.s<37.3?Lo([p,h.mats,h.cols]):void 0;let i0=0,L0=0,ee=0;{const A0=Math.min(.42,bt*.55),x0=[new y0(.85,.8,.72),new y0(.75,.22,.42),new y0(.45,.3,.75),new y0(.9,.55,.08)][Math.floor(Zt(ut*31+7)()*4)];bt>.8&&_%3===1&&R(W.x,.45,W.z,Math.min(.5,bt*.4),180,0,h,.08);const j0=W.lane==="elena-north"&&Math.abs(Q)<.05&&Math.abs(B+1.92)<.025,[q0,F0]=j0?pt(M0,-.12,-2.46):[W.x,W.z];R(q0,.18,F0,A0,150,0,h,.07,{col:()=>x0.clone().multiplyScalar(g(a,.8,1.1)),frac:.16,sc:d,size:.026}),W.lane==="cervantes"&&Math.abs(et+3.399)<.01&&Math.abs(Y+1.402)<.01&&(lt=p[p.length-1])}{const A0=W.lane==="garden"?$0:0,x0=-W.nz,j0=W.nx;if(_%2===0&&bt>.35){const F0=new Ia(1,12,6,0,Math.PI*2,0,Math.PI/2);F0.scale(Math.min(.6,bt*.6),.2+.06*y(),.45),F0.rotateY(Math.atan2(W.nx,W.nz)),F0.translate(W.x,A0+.08,W.z),w.push(F0);const O0=Zt(_*977+ut)();if(O0<.5){const ue=Math.min(.62,bt*.5)*g(y,.85,1.15);R(W.x,A0+.14+ue*.75,W.z,ue,560,0,h,.095,y()<.35?{col:()=>new y0(.9,.86,.8),frac:.06,sc:d,size:.02}:void 0,y),Pt&&Math.abs(W.s-29.25)<.1&&(ee=4*Math.round(560*Math.sqrt(P)))}else if(O0<.72){i0=d.mats.length;const ue=O0>.56,Y0=Math.round(120*P);for(let ne=0;ne<Y0;ne++){const he=y()*Math.PI*2,ke=Math.sqrt(y())*Math.min(.32,bt*.4),oe=W.x+Math.cos(he)*ke,Te=W.z+Math.sin(he)*ke,qe=g(y,.5,.9)*(1-ke*.8),de=new y0(g(y,.12,.2),g(y,.2,.28),g(y,.12,.18));k0(z,oe,A0+.1,Te,g(y,-.35,.35)+(ke>.2?.2:0),y()*6.3,g(y,-.3,.3),qe,de),ue&&y()<.45&&k0(d,oe+g(y,-.03,.03),A0+.1+qe*.95,Te+g(y,-.03,.03),y()*6,y()*6,y()*6,.022,new y0(g(y,.32,.42),g(y,.2,.26),g(y,.62,.78)))}L0=d.mats.length}else{for(let Y0=0;Y0<16;Y0++){const ne=Y0/16*Math.PI*2+y()*.3,he=Y0<5?g(y,.15,.4):g(y,.6,1.15),ke=new y0(g(y,.17,.22),g(y,.26,.32),g(y,.22,.27));k0(f,W.x,A0+.16,W.z,-he,ne,0,g(y,.75,1),ke)}E.push({x:W.x,z:W.z,r:.3})}}const q0=Math.round(g(y,2,6)*P);for(let F0=0;F0<q0;F0++){const O0=bt/2+.16+Math.pow(y(),2)*.4,ue=g(y,-.35,.35),Y0=W.x-W.nx*O0+x0*ue,ne=W.z-W.nz*O0+j0*ue;y()<.7?k0(b,Y0,A0+.004,ne,-Math.PI/2+g(y,-.2,.2),y()*6.3,0,g(y,.025,.04),rs(y)):k0(x,Y0,A0+.006,ne,-Math.PI/2+g(y,-.25,.25),y()*6.3,0,g(y,.05,.08),new y0(g(y,.45,.6),g(y,.3,.4),g(y,.12,.18)))}}if(vt<.2){const A0=.75+.35*Zt(ut*13)(),x0=new $o(.62,A0,Math.min(bt,.95)*.9);x0.lookAt(new ht(W.nx,0,W.nz)),x0.translate(W.x,A0/2,W.z),p.push(x0);const j0=340;for(let q0=0;q0<j0*P;q0++){const F0=a(),O0=g(a,-.3,.3),ue=Math.min(bt,.95)*.45,Y0=F0<.35?g(a,-ue,ue):(F0<.7?-1:1)*(ue-.002),ne=W.x-W.nz*O0+W.nx*Y0,he=W.z+W.nx*O0+W.nz*Y0,ke=F0<.35?A0-.002:g(a,.05,A0);k0(u,ne,ke,he,g(a,-1.5,1.5),a()*6.3,g(a,-1,1),.065*g(a,.8,1.2),ce(a,1))}}else if(vt<.62){if(_%2===0){const A0=Math.min(.55,bt*.55),x0=vt<.52;R(W.x,A0*.95,W.z,A0,160,0,h,.07,x0?{col:()=>new y0(g(a,.3,.4),g(a,.45,.55),g(a,.75,.9)),frac:.22,sc:d,size:.018}:{col:()=>new y0(.75,g(a,.02,.06),.04),frac:.08,sc:d,size:.025})}}else if(vt<.8){if(_%2===0){const A0=Math.round(16*P);for(let x0=0;x0<A0;x0++){const j0=a()*Math.PI*2,q0=g(a,.3,1.1);k0(v,W.x+g(a,-.2,.2),g(a,.05,.3),W.z+g(a,-.2,.2),-q0,j0,0,g(a,.22,.38),ce(a,0))}}}else if(vt<.88&&_%6===0&&bt>.6){for(let A0=0;A0<3;A0++){const x0=A0/3*Math.PI*2+a(),j0=g(a,.38,.5);R(W.x+Math.cos(x0)*.22,j0*.95+g(a,0,.25),W.z+Math.sin(x0)*.22,j0,200,0,h,.075,{col:()=>new y0(.9,.86,.78),frac:.05,sc:d,size:.02})}E.push({x:W.x,z:W.z,r:.35})}else R(W.x,.18,W.z,.3,90,0,h,.07);if(u0){const A0=h.mats.length-Ut;u0();const x0=24552800+Math.round(W.s*100),j0=Zt(x0),q0=Zt(x0+1),F0=(oe,Te,qe)=>new ht(W.x+W.nz*oe+W.nx*(Te-1.45),qe,W.z-W.nx*oe+W.nz*(Te-1.45)),O0=(oe,Te,qe,de)=>(I(oe.x,oe.y,oe.z,Te.x,Te.y,Te.z,qe,de),Te),ue=O0(F0(g(j0,-.13,.13),1.27,.361),F0(-.01,1.25,g(j0,.43,.483)),.013,.009),Y0=[],ne=W.s>35&&W.s<35.5?.62:.376;for(let oe=0;oe<6;oe++){const Te=ne*((oe+j0())/3-1),qe=g(j0,1.072,1.33),de=O0(ue,F0(.59*Te,qe,g(j0,.474,.612)),.008,.005);for(let me=0;me<3;me++){const Se=g(j0,1.071,1.21)+.116*me,Re=.719+.074*Math.sin(4*(W.s+Te))+.038*me-(oe%3===0&&!me?.147:0),Ne=F0(Te+g(j0,-.106,.106),Se,Re+g(j0,-.08,.074));Y0.push([de,O0(de,Ne,.005,.0018)])}}const he=new ht,ke=oe=>{const[Te,qe]=Y0[oe%Y0.length];he.lerpVectors(Te,qe,g(q0,.13,1));const de=ce(q0,he.y>.715?2:1).multiplyScalar(g(q0,.24,.48));return de.r*=1.43,de};for(let oe=0;oe<A0;oe++){const Te=ke(oe);k0(h,he.x,he.y,he.z,g(q0,.48,2.48),oe*2.4,g(q0,-.87,.87),g(q0,.093,.159),Te)}for(let oe=$t;oe<d.mats.length;oe++)oe>=i0&&oe<L0||(d.cols[oe]=ke(oe-$t),d.mats[oe].setPosition(he))}if(Bt){const A0=h.mats.length-Ut,x0=d.mats.length-$t,j0=f.mats.length-Vt;Bt();const q0=2461+Math.round(W.s*100),F0=Zt(q0),O0=Zt(q0+3172),ue=(de,me,Se)=>new ht(W.x+W.nz*de+W.nx*(me-1.45),Se,W.z-W.nx*de+W.nz*(me-1.45)),Y0=(de,me,Se,Re)=>(I(de.x,de.y,de.z,me.x,me.y,me.z,Se,Re),me),ne=ee?.614:W.s>29?.53:W.s<28.4?.668:.441,he=ue(0,1.275,0),ke=Y0(he,ue(.018,1.275,ne*.46),.023,.015),oe=[],Te=ee?8:4;for(let de=0;de<Te;de++){const me=de*2.4+.5,Se=ee&&de===1,Re=ee?-.196:W.s<28.4?-.137:0,Ne=Y0(ke,ue(Se?-.455:Re+.202*Math.cos(me),1.234+.095*Math.sin(me),Se?.355:ne*g(F0,.69,.89)),.011,.006);for(let wo=0;wo<(ee?5:4);wo++){const Go=me+g(F0,-1.08,1.08),To=Se?g(F0,.261,.408):wo===0?g(F0,.26,.345):ne*g(F0,.79,1.04),Ko=Se?-.56-wo*.114:Re+g(F0,.284,.429)*Math.cos(Go),As=1.221+g(F0,.111,.151)*Math.sin(Go),Ja=Se&&wo>=3?1.319:As,B1=ee&&!Se&&!wo?ue(-.425+.069*de,1.061+.019*Math.sin(Go),To-.092):ue(Ko,Ja,To);oe.push([Ne,Y0(Ne,B1,.004,.0015)])}}const qe=new ht;for(const[de,me]of[[h,A0],[u,ee],[d,x0]])for(let Se=0;Se<me;Se++){const[Re,Ne]=oe[Se%oe.length],wo=de===d;qe.lerpVectors(Re,Ne,g(O0,wo?.85:.14,1));const To=(qe.y>ne*.82&&O0()<.13?new y0(.249,.259,.069):new y0(.072,.096,.039)).multiplyScalar(g(O0,.57,1.55)),Ko=wo?.021:ee?g(O0,.066,.11):g(O0,.082,.136);k0(de,qe.x,qe.y,qe.z,g(O0,.34,2.22),Se*2.4,g(O0,-.93,.93),Ko,To)}for(let de=0;de<j0;de++){const me=new y0(.115,.154,.044).multiplyScalar(g(O0,.78,1.43));k0(f,he.x,.198,he.z,-g(O0,.27,.94),de*2.4,0,g(O0,.165,.238),me)}}if(zt){zt();const A0=Zt(25392463),x0=Zt(24632539),j0=(ke,oe,Te)=>{const[qe,de]=pt(Rt,ke,oe);return new ht(qe,Te,de)},q0=new $o(2,2,2,12,9,6).toNonIndexed(),F0=q0.getAttribute("position"),O0=new ht,ue=new ht;for(let ke=0;ke<F0.count;ke++){O0.fromBufferAttribute(F0,ke),ue.copy(O0).clampScalar(-.73,.73),O0.sub(ue).setLength(.27).add(ue);const{x:oe,y:Te,z:qe}=O0,me=.356+(1.125-.071*oe+.029*Math.sin(6*oe+2*qe)+.015*Math.sin(13*oe-4*qe)-.356)*(.5+.5*Te),Se=re.smoothstep(me,.51,.67),Re=-.872+.153*qe+Se*(.061*qe-.055+.013*Math.sin(8*oe+5*Te)),Ne=j0(-2.074+.49*oe+.008*Math.sin(5*Te+3*qe),Re,me);F0.setXYZ(ke,Ne.x,Ne.y,Ne.z)}q0.computeVertexNormals(),p.push(q0);const Y0=new ws,ne=new ht,he=new ht;for(let ke=0;ke<F0.count;ke+=3){Y0.setFromAttributeAndIndices(F0,ke,ke+1,ke+2).getNormal(ne);const Te=-(ne.x*Rt.cx+ne.z*Rt.cz)<-.65?530:2450,qe=Math.floor(Y0.getArea()*Te*Math.sqrt(P)+A0());for(let de=0;de<qe;de++){if(he.lerpVectors(Y0.a,Y0.b,A0()).lerp(Y0.c,1-Math.sqrt(A0())),he.y<.54)continue;const me=ce(A0,1).multiplyScalar(g(A0,.78,1.52)+.43*ne.y);me.r*=1.45,me.b*=.78;const Se=g(A0,.038,.067)*re.smoothstep(he.y,.53,.613);k0(u,he.x,he.y,he.z,g(A0,.25,2.7),A0()*6.28,A0()*6.28,Se,me)}}for(const ke of[-1.76,-1.974,-2.21,-2.406]){const oe=j0(ke,-.473,.369),Te=j0(ke-.03,-.527,.908);I(oe.x,oe.y,oe.z,Te.x,Te.y,Te.z,.014,.008);for(let qe=0;qe<5;qe++){const de=j0(ke+g(x0,-.114,.106),g(x0,-.639,-.412),g(x0,1.102,1.316));I(Te.x,Te.y,Te.z,de.x,de.y,de.z,.006,.002);for(let me=0;me<40*P;me++)he.lerpVectors(Te,de,Math.sqrt(x0())),k0(h,he.x,he.y,he.z,g(x0,.18,2.4),me*2.4,x0()*6.28,g(x0,.045,.083),ce(x0,2).multiplyScalar(g(x0,.73,1.37)));if(qe%2===0)for(let me=0;me<5;me++)he.lerpVectors(Te,de,g(x0,.91,1)),k0(d,he.x,he.y,he.z,x0()*3,me*2.4,x0()*6.28,g(x0,.016,.026),new y0(.39,.51,.92))}}}if(xt==null||xt(),Z){const A0=Zt(tt?22652539:25392265),x0=new Is(1,3),j0=x0.getAttribute("position"),q0=oe=>Math.sign(oe)*Math.pow(Math.abs(oe),.69);for(let oe=0;oe<j0.count;oe++){const Te=q0(j0.getX(oe)),qe=q0(j0.getY(oe)),de=q0(j0.getZ(oe)),me=.013*Math.sin(10*de+4*Te)+.009*Math.cos(9*Te-3*de),Se=(tt?.248-.094*de:.435-.047*de)+me,Re=tt?-.122+de*.198:de*.368,Ne=tt?-.012:.096,[wo,Go]=pt(Mo,$+Te*((tt?.327:.389)+me),U+Re);j0.setXYZ(oe,wo,Ne+(.5+.5*qe)*(Se-Ne),Go)}x0.computeVertexNormals(),p.push(x0);const F0=new ws,O0=new ht,ue=new ht,Y0=new ht,ne=new ht,he=new ht,ke=new go;for(let oe=0;oe<j0.count;oe+=3){F0.setFromAttributeAndIndices(j0,oe,oe+1,oe+2).getNormal(O0);const Te=-O0.x*Mo.ax-O0.z*Mo.az,qe=Math.floor(2350*Math.sqrt(P)*F0.getArea()*Math.max(.12,Te,.88*O0.y)+A0());for(let de=0;de<qe;de++){if(ue.lerpVectors(F0.a,F0.b,A0()).lerp(F0.c,1-Math.sqrt(A0())),ue.y<(tt?.124:.185))continue;Y0.set(0,1,0),Math.abs(O0.y)>.94&&Y0.set(1,0,0),Y0.cross(O0).normalize().applyAxisAngle(O0,A0()*6.28).addScaledVector(O0,g(A0,.31,1.03)).normalize(),ne.crossVectors(Y0,O0).normalize().applyAxisAngle(Y0,g(A0,-.68,.68)),ke.makeBasis(ne,Y0,he.crossVectors(ne,Y0));const me=ce(A0,2).multiplyScalar(g(A0,1.05,1.93)+.55*Math.max(0,O0.y));me.r*=1.38,me.b*=.71;const[,Se]=U0(Mo,ue.x,ue.z),Re=Math.min(g(A0,.048,.076),.82*(-1.53-Se));u.add(ke.scale(he.set(1.18*Re,Re,Re)).setPosition(ue),me)}}}}if(Mt){const _=Zt(24632539),W=new $o(2,2,2,22,8,6).toNonIndexed(),$=W.getAttribute("position"),U=new ht,N=new ht;for(let V=0;V<$.count;V++){U.fromBufferAttribute($,V),N.copy(U).clampScalar(-.73,.73),U.sub(N).setLength(.27).add(N);const{x:ct,y:rt,z:tt}=U,Z=re.smoothstep(-ct,.53,1),et=Z*(1.075-.148*rt*rt-.079*tt*tt),J=.36+(1.22-.032*ct+.047*Math.sin(6*ct+1.8*tt)+.026*Math.sin(14*ct-3*tt)-Z*(.188+.039*Math.sin(14*ct+2*tt))-.36)*(.5+.5*rt),st=re.smoothstep(J,.515,.695),ft=1.172+.202*tt+st*(.043*tt-.036+.018*Math.sin(9*ct+4*rt)),[xt,wt]=pt(pe,-5.55+1.285*ct-et,ft);$.setXYZ(V,xt,J,wt)}W.computeVertexNormals(),p.push(W);const Q=new ws,B=new ht;for(let V=0;V<$.count;V+=3){Q.setFromAttributeAndIndices($,V,V+1,V+2).getNormal(B);const rt=-B.x*pe.cx-B.z*pe.cz<-.6?320:1900,tt=Math.floor(rt*Q.getArea()*Math.sqrt(P)+_());for(let Z=0;Z<tt;Z++){if(U.lerpVectors(Q.a,Q.b,_()).lerp(Q.c,1-Math.sqrt(_())),U.y<.528)continue;const et=ce(_,2).multiplyScalar(g(_,.63,1.31)+.26*B.y);et.b*=.76;const Y=g(_,.042,.074)*re.smoothstep(U.y,.52,.61);k0(u,U.x,U.y,U.z,g(_,.24,2.58),_()*6.28,_()*6.28,Y,et)}}const H=Zt(28002463),O=Zt(24552463);for(const V of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[ct,rt]=pt(pe,V,1.56),[tt,Z]=pt(pe,V+.026,1.48),et=.18*re.smoothstep(-V,6.6,7.76),Y=1.018-et;I(ct,.364,rt,tt,Y,Z,.016,.009);for(let J=0;J<5;J++){const[st,ft]=pt(pe,V+g(H,-.145,.114),g(H,1.34,1.56)),xt=g(H,1.23,1.446)-et;I(tt,Y,Z,st,xt,ft,.006,.002);for(let wt=0;wt<Math.round(31*P);wt++){const zt=Math.sqrt(O());k0(h,tt+zt*(st-tt),Y+zt*(xt-Y),Z+zt*(ft-Z),g(O,.2,2.41),wt*2.4,O()*6,g(O,.041,.079),ce(O,2))}if(J===1||J===4)for(let wt=0;wt<4;wt++){const zt=V*11+J+wt*2.0944+g(H,-.22,.22),mt=wt===3?.006:.03,ut=g(H,.022,.038)+(wt===3?.025:0),vt=mt*Math.cos(zt),bt=mt*Math.sin(zt)-.014,Pt=vt*pe.ax+bt*pe.cx,Ut=vt*pe.az+bt*pe.cz;I(st,xt,ft,st+Pt,xt+ut,ft+Ut,.0016,.001),k0(d,st+Pt,xt+ut,ft+Ut,Math.atan2(Math.hypot(Pt,Ut),ut),Math.atan2(Pt,Ut),0,g(H,.014,.019),new y0(.37,.49,.85))}}}}const It=_=>{const W=Zt(_?22652455:25392464),$=new $o(2,2,2,_?14:30,7,6).toNonIndexed(),U=$.getAttribute("position"),N=new ht,Q=new ht,B=Y=>_?.387+.475*Math.exp(-(((Y+8.49)/.337)**2))+.29*Math.exp(-(((Y+7.86)/.265)**2)):.438+.43*Math.exp(-(((Y+6.07)/.684)**2))+.391*Math.exp(-(((Y+4.61)/.505)**2))+.078*Math.sin(5*Y-1.58);for(let Y=0;Y<U.count;Y++){N.fromBufferAttribute(U,Y),Q.copy(N).clampScalar(-.62,.62),N.sub(Q).setLength(.38).add(Q);const{x:J,y:st,z:ft}=N,xt=_?-8.185+.785*J:-5.635+1.96*J,wt=B(xt)+.041*Math.sin(8*xt+3*ft)+.019*Math.cos(13*xt-7*ft),zt=-.013+(.5+.5*st)*(wt+.013),mt=-1.363+.294*ft+.048*Math.sin(4*xt+st)+.023*Math.sin(10*xt+4*st)-.04*st*st,[ut,vt]=pt(pe,xt,mt);U.setXYZ(Y,ut,zt,vt)}$.computeVertexNormals(),p.push($);const H=new ws,O=new ht,V=new ht,ct=new ht,rt=new ht,tt=new go;for(let Y=0;Y<U.count;Y+=3){H.setFromAttributeAndIndices(U,Y,Y+1,Y+2).getNormal(O);const J=O.x*pe.cx+O.z*pe.cz,st=_?Math.abs(O.x*pe.ax+O.z*pe.az):0,ft=1730*Math.max(.125,J,.86*O.y,.84*st),xt=Math.floor(H.getArea()*ft*Math.sqrt(P)+W());for(let wt=0;wt<xt;wt++){if(N.lerpVectors(H.a,H.b,W()).lerp(H.c,1-Math.sqrt(W())),N.y<.128)continue;V.set(0,1,0),Math.abs(O.y)>.94&&V.set(1,0,0),V.cross(O).normalize().applyAxisAngle(O,W()*6.28).addScaledVector(O,g(W,.29,1.19)).normalize(),ct.crossVectors(V,O).normalize().applyAxisAngle(V,g(W,-.68,.68)),tt.makeBasis(ct,V,rt.crossVectors(ct,V));const zt=g(W,.056,.092),mt=ce(W,2).multiplyScalar(g(W,.85,1.57)+.43*O.y);mt.b*=.81,u.add(tt.scale(rt.set(1.18*zt,zt,zt)).setPosition(N),mt)}}if(_)return;const Z=Zt(24642265),et=Zt(22652464);for(const Y of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[J,st]=pt(pe,Y,-1.402),[ft,xt]=pt(pe,Y+.023,-1.264),wt=.67*B(Y);I(J,-.012,st,ft,wt,xt,.014,.008);for(let zt=0;zt<5;zt++){const mt=Y+g(Z,-.17,.16),[ut,vt]=pt(pe,mt,g(Z,-1.325,-1.018)),bt=B(mt)+g(Z,.02,.168);I(ft,wt,xt,ut,bt,vt,.006,.002);for(let Pt=0;Pt<Math.round(24*P);Pt++){const Ut=Math.sqrt(et());k0(h,ft+Ut*(ut-ft),wt+Ut*(bt-wt),xt+Ut*(vt-xt),g(et,.18,2.24),Pt*2.4,et()*6,g(et,.046,.085),ce(et,2).multiplyScalar(g(et,.91,1.57)))}if(zt===1||zt===4)for(let Pt=0;Pt<5;Pt++)k0(d,ut,bt,vt,Z()*6,Pt*2.4,Z()*6,g(Z,.014,.025),new y0(.75,g(Z,.059,.153),.034))}}};At&&It(!1),Dt&&It(!0);const Et=(_,W=k)=>{const $=new Mn(_.map(([ct,rt,tt])=>{const[Z,et]=pt(M0,ct,rt);return new ht(Z,tt,et)})),U=$.getLength(),N=_.length*3,Q=10,B=new Cn($,N,1,Q),H=B.getAttribute("position"),O=B.getAttribute("normal"),V=new ht;for(let ct=0;ct<=N;ct++){const rt=ct/N;$.getPointAt(rt,V);const tt=$.getUtoTmapping(rt,rt*U)*(_.length-1),Z=Math.min(_.length-2,Math.floor(tt)),et=re.lerp(_[Z][3],_[Z+1][3],tt-Z);for(let Y=0;Y<=Q;Y++){const J=ct*(Q+1)+Y,st=et*(1+.075*Math.sin(6*Math.PI*Y/Q+3*rt));H.setXYZ(J,V.x+st*O.getX(J),V.y+st*O.getY(J),V.z+st*O.getZ(J))}}return W.push(B),$},Yt=[],Qt=_=>Et(_.map(([W,$,U,N])=>{const[Q,B]=U0(M0,V0+W,d0+$);return[Q,B,U,N]}),Yt);Qt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const z0=[],b0=(_,W,$,U)=>{const N=new Is(1,1),Q=N.getAttribute("position");for(let B=0;B<Q.count;B++){const H=Q.getX(B),O=Q.getZ(B),V=Q.getY(B),ct=U*(1+.08*Math.sin(5*H+3*O+12*_)+.06*Math.cos(6*O-4*V));Q.setXYZ(B,V0+_+H*ct,$+V*ct*1.25,d0+W+O*ct)}z0.push(N),p.push(N)};b0(.013,.014,1.605,.168);const S0=Zt(23422540);for(let _=0;_<7;_++){const W=_*2.4,$=Math.sin(W),U=Math.cos(W);_<3&&Qt([[0,.006,.228,.028],[$*.075,U*.075,.119,.026],[$*.125,U*.125,.067,.009]]);const N=g(S0,1.17,1.39),Q=.321+.029*Math.sin(2*W+.51)-.1*Math.max(0,$*pe.cx+U*pe.cz-.55),B=$*Q+.042,H=U*Q+.064;Qt([[.014,.01,.94+_*.015,.033],[$*.16,U*.16,1.033+_*.016,.021],[B,H,N,.008]]),b0(B,H,N+.086,.143+.012*Math.cos(3*W))}const P0=1.432,dt=new Is(1,5).getAttribute("position");for(let _=0;_<dt.count;_++){const W=dt.getX(_),$=dt.getY(_),U=dt.getZ(_),N=.493+.027*Math.sin(10*W+4*U)+.022*Math.cos(13*U-7*$)-.063*$,Q=Math.max(.459*$,-.28+.067*$);dt.setXYZ(_,V0+.061+W*N,P0+Q,d0+.088+U*N)}const _t=new ws,Tt=new ht,Ct=new ht,p0=Math.min(1,Math.sqrt(.5/P)),B0=new ht,ve=new ht;for(let _=0;_<Math.round(650*P);_++){const W=3*Math.floor(S0()*dt.count/3);B0.fromBufferAttribute(dt,W).lerp(ve.fromBufferAttribute(dt,W+1),S0()),B0.lerp(ve.fromBufferAttribute(dt,W+2),1-Math.sqrt(S0()));const $=Math.atan2(B0.x-V0,B0.z-d0),U=Math.acos(re.clamp((B0.y-P0)/.48,-1,1)),N=B0.clone().add(new ht(B0.x-V0,B0.y-P0,B0.z-d0).normalize().multiplyScalar(g(S0,.044,.103))),Q=.6*Math.max(0,(N.x-V0)*pe.cx+(N.z-d0)*pe.cz-.21);N.x-=Q*pe.cx,N.z-=Q*pe.cz;let B=1/0;for(const V of z0){const ct=V.getAttribute("position");for(let rt=0;rt<ct.count;rt+=3){_t.setFromAttributeAndIndices(ct,rt,rt+1,rt+2).closestPointToPoint(N,Tt);const tt=Tt.distanceToSquared(N);tt<B&&(B=tt,Ct.copy(Tt))}}N.sub(Ct).clampLength(0,.196).add(Ct),I(Ct.x,Ct.y,Ct.z,N.x,N.y,N.z,.0035,.0016,Yt);const H=S0()<.16,O=g(S0,.68,1.25);for(let V=0;V<4;V++){ve.lerpVectors(Ct,N,.37+.21*V);const ct=ce(S0,2).multiplyScalar(O*(.56+V*.105));ct.r*=1.46,ct.b*=1.64,H&&V>=2?ct.setRGB(.225,.063,.037).multiplyScalar(O):V===3&&S0()<.21&&ct.multiplyScalar(1.64),k0(h,ve.x,ve.y,ve.z,U*.46+g(S0,-.36,.35),$+(V%2?1:-1)*g(S0,.45,1.37),g(S0,-.8,.8),g(S0,.068,.106)*p0,ct)}}const Wt=Zt(2538),e0=Zt(2456),s0=Zt(24581),n0=Zt(24582),Xt=(_,W,$)=>{const U=_+g(s0,-.026,.026),N=W?-2.522+g(e0,-.01,.01):(Math.abs(U)<.62?-3.207:-3.155)+g(s0,-.009,.011),[Q,B]=pt(M0,N+.009*U,U),H=W?g(Wt,.158,.177):g(Wt,.135,.235),O=W?H*$:.053+.086*$;I(Q,0,B,Q,O,B,.012,.006,k);const V=W?u:h,ct=V.mats.length,rt=W?.58:.4,tt=W?.89:.84;R(Q,H,B,W?g(e0,.146,.162):.17,W?91:48,1,V,.048,void 0,Wt);const Z=Math.atan2(M0.az,M0.ax);p[p.length-1].translate(-Q,-H,-B).rotateY(Z).scale(rt,W?$*.87:.34,tt).rotateY(-Z).translate(Q,O,B);const et=[];for(const J of[-1,1]){const st=new ht(Q,O*g(s0,.54,.81),B),ft=Math.min(g(s0,.131,.178),2.48-J*U),xt=(mt,ut,vt)=>new ht(Q+mt*M0.ax+J*ut*M0.cx,vt,B+mt*M0.az+J*ut*M0.cz),wt=xt(W?.058+J*.015:J*.023,ft*.53,O*g(s0,1.02,1.35)),zt=xt(W?.046:J*.017,ft,O*g(s0,1.14,1.52));for(const mt of[new fi(st,wt),new fi(wt,zt)]){const{start:ut,end:vt}=mt;I(ut.x,ut.y,ut.z,vt.x,vt.y,vt.z,ut===st?.005:.003,ut===st?.003:.0013,k),et.push(mt)}}const Y=new ht;for(let J=ct;J<V.mats.length;J++){const st=V.mats[J],ft=J-ct;ft%9===8?Y.set(Q,O*g(n0,.76,1),B):et[ft%4].at(g(n0,.08,1),Y),st.setPosition(Y);const xt=Math.min(W?1.03:1.2,Y.y/.066);st.scale(Y.setScalar(xt));const wt=re.smoothstep(st.elements[13],O*.65,O*1.28);V.cols[J].multiplyScalar(.57+.82*wt),V.cols[J].r*=1.21+.55*wt}};for(let _=0;_<22;_++){const W=2.39-_*.226+g(e0,-.016,.016),$=re.smoothstep(Math.abs(W),.54,1.64);Xt(W,!0,g(e0,.15,.34)+.42*$),Xt(W,!1,g(e0,.28,.62))}const m0=Zt(22032),w0=Zt(25381),v0=new ht;for(const[_,W,$]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[U,N]=pt(M0,g(m0,-2.955,-2.84),.36+(W-.36)*.36),[Q,B]=pt(M0,_,W);I(U,0,N,Q,$,B,.014,.003,k);for(let H=0;H<6;H++){const O=.38+H*.101,V=new ht(U+(Q-U)*O,$*O,N+(B-N)*O),ct=g(m0,-.115,.095),rt=(H%2?-1:1)*g(m0,.085,.19),tt=V.clone().add(new ht(ct*M0.ax+rt*M0.cx,g(m0,.075,.185),ct*M0.az+rt*M0.cz));I(V.x,V.y,V.z,tt.x,tt.y,tt.z,.004,.0015,k);for(let Z=0;Z<Math.round(52*P);Z++){v0.lerpVectors(V,tt,g(w0,.17,1));const et=ce(w0,2).multiplyScalar(g(w0,.53,1.14));et.b*=1.29,k0(h,v0.x,v0.y,v0.z,g(w0,.35,2.18),Z*2.4+H,g(w0,-.65,.65),g(w0,.046,.093),et)}}}{((U,N,Q,B,H)=>{for(let O=0;O<H*P;O++){const V=y()*N,rt=(y()<.5?-1:1)*(Q-.03-Math.pow(y(),3)*.4),tt=U.ox+U.ax*V+U.cx*rt,Z=U.oz+U.az*V+U.cz*rt;y()<.62?k0(b,tt,B+.006,Z,-Math.PI/2+g(y,-.45,.45),y()*6.3,g(y,-.3,.3),g(y,.04,.065),rs(y).multiplyScalar(g(y,.85,1.25))):k0(x,tt,B+.012,Z,-Math.PI/2+g(y,-.6,.6),y()*6.3,g(y,-.6,.6),g(y,.07,.11),new y0(g(y,.42,.58),g(y,.28,.38),g(y,.1,.16)))}})(xo,Jo,Je,We,64);const W=Zt(60613);((U,N,Q,B,H,O)=>{for(let V=0;V<O;V++){const ct=g(W,N,Q),tt=(V%2===0?-1:1)*(B-g(W,.28,.8)),Z=Math.round(g(W,7,15));for(let et=0;et<Z;et++){const Y=Math.pow(W(),.7)*g(W,.16,.32),J=W()*Math.PI*2,st=ct+Math.cos(J)*Y*1.6,ft=Math.max(-B+.22,Math.min(B-.22,tt+Math.sin(J)*Y)),xt=U.ox+U.ax*st+U.cx*ft,wt=U.oz+U.az*st+U.cz*ft;if(W()<.72)k0(b,xt,H+.006+et*4e-4,wt,-Math.PI/2+g(W,-.3,.3),W()*6.3,g(W,-.25,.25),g(W,.075,.11),rs(W).multiplyScalar(g(W,1,1.3)));else{const mt=W()<.5?new y0(g(W,.5,.62),g(W,.33,.42),g(W,.1,.15)):new y0(g(W,.32,.42),g(W,.2,.26),g(W,.08,.12));k0(x,xt,H+.02,wt,-Math.PI/2+g(W,-.7,.7),W()*6.3,g(W,-.9,.9),g(W,.11,.16),mt)}}}})(xo,1,Jo-.3,Je,We,3)}const C0=[],g0=()=>{if(!C0.length)return;const _=Zt(31702974),W=new ht,$=Math.atan2(-D0.ax,-D0.az);for(let U=0;U<Math.round(1888*P);U++){const[N,Q]=C0[U%C0.length];W.lerpVectors(N,Q,g(_,.06,1));const[B,H]=U0(D0,W.x,W.z),O=Math.min(.79+B,-.18-B,-H-.97),V=Math.min(g(_,.122,.202),.83*O),ct=(_()<.21?new y0(.117,.17,.072):new y0(.057,.094,.053)).multiplyScalar(g(_,.72,1.56)),rt=$+g(_,-1.3,1.3);js.set(g(_,.92,2.97),rt,g(_,-1.06,1.06),"YXZ"),Ts.set(V*g(_,1.46,1.87),V,V),h.add(bs.compose(W,Bs.setFromEuler(js),Ts),ct)}},c0=(_,W,$)=>{const U=_<0,N=Zt(U?2363:2974),Q=Zt(U?29742363:23632974),B=(ct,rt,tt)=>{const[Z,et]=pt(D0,ct,_*rt);return new ht(Z,tt,et)},H=[],O=(ct,rt,tt,Z=0)=>{I(ct.x,ct.y,ct.z,rt.x,rt.y,rt.z,tt,tt*.72);for(let et=0;et<Z;et++){const Y=ct.clone().lerp(rt,(et+g(N,.27,.99))/Z),[J,st]=U0(D0,Y.x,Y.z),ft=J>.301,xt=st*_<1.048,wt=st*_+g(N,xt?-.185:-.121,.132),zt=!U&&Y.y<2.64&&!xt?Math.max(1.159,wt):wt,mt=J+g(N,-.087,.104),ut=ft?Y.y-g(N,.05,.151):xt?Math.max(ko.gateway.top+.155-.145*(zt/.98)**2,Y.y+g(N,.036,.104)+.065*Math.sin(8*st)**4):Y.y+g(N,-.108,.143),vt=B(ft?g(N,.32,.383):!U&&zt>1.19?Math.min(mt,-.03):mt,zt,ut);I(Y.x,Y.y,Y.z,vt.x,vt.y,vt.z,.0034,.0014),H.push([Y,vt,N()<.4&&vt.y>2.25])}return rt};if(U){const ct=O(B(-.198,1.74,0),B(-.202,1.81,.52),.043),rt=O(ct,B(-.216,1.762,.937),.031),tt=O(rt,B(-.213,1.32,1.32),.021),Z=O(tt,B(-.223,1.22,1.87),.013),et=O(Z,B(-.152,1.31,2.285),.011),Y=O(rt,B(-.224,1.914,1.56),.022),J=O(Y,B(-.205,1.745,2.285),.013),st=Zt(31702363),ft=(bt,Pt,Ut)=>{const $t=O(bt,B(g(st,-.509,-.431),Pt,Ut),.011);for(let Vt=0;Vt<8;Vt++){const Bt=Vt*2.4+st(),u0=B(g(st,-.611,-.376),Math.max(1.089,Pt+g(st,.184,.342)*Math.cos(Bt)),Ut+g(st,.174,.331)*Math.sin(Bt)),i0=bt.clone().lerp($t,g(st,.71,1));C0.push([i0,O(i0,u0,.005)])}};ft(tt,1.41,1.597),ft(Z,1.306,1.911),ft(et,1.772,2.134),ft(J,2.254,2.112),ft(Y,1.858,1.711),ft(Y,2.276,1.473),ft(Y,2.649,1.884),ft(rt,2.115,1.034);const xt=O(ct,B(-.291,2.11,.753),.023),wt=O(xt,B(-.32,2.387,1.052),.015),zt=O(wt,B(-.244,2.566,1.665),.011);ft(wt,2.37,1.085),ft(zt,2.535,1.637),ft(J,2.034,1.927),ft(tt,1.706,1.551),O(J,B(.05,1.376,2.37),.009,8),O(J,B(.13,2.153,2.28),.008,7);const mt=O(et,B(.064,1.128,2.62),.01,6),ut=O(mt,B(.241,1.462,2.435),.008,6);O(ut,B(.277,1.124,2.205),.006,7),O(mt,B(-.021,1.345,2.712),.007,5);let vt=mt;for(const bt of[.932,.745,.556,.367,.178,-.011,-.2]){const Pt=ko.gateway.top+.08-.145*(bt/.98)**2;vt=O(vt,B(.187+.012*Math.sin(bt*6),bt,Pt+.009),.009,3),bt===.745&&O(vt,B(.383,.619,2.629),.004,3)}}else{const ct=O(B(-.191,1.43,0),B(-.192,1.356,.72),.023),rt=O(ct,B(-.193,1.536,1.53),.018),tt=O(rt,B(-.22,1.295,2.231),.013),Z=O(tt,B(.005,1.16,2.555),.011,8);O(Z,B(.091,1.167,2.353),.008,5),O(Z,B(.015,1.576,2.68),.009,6);const et=O(Z,B(.176,.924,2.516),.007,2),Y=O(et,B(.197,.705,2.567),.006,3);O(Y,B(.337,.34,2.65),.005,2),O(tt,B(-.122,1.77,2.448),.008,6),O(tt,B(.025,1.181,2.289),.007,6)}const V=new ht;for(let ct=0;ct<W;ct++){const[rt,tt]=H[ct%H.length];V.lerpVectors(rt,tt,g(Q,.195,1));const Z=ce(Q,ct%5?1:2).multiplyScalar(g(Q,.62,1.28)),[et,Y]=U0(D0,V.x,V.z),J=Math.abs(Y)<1.106&&et<.329,st=J?g(Q,.66,1.257):g(Q,.45,2.67);k0(h,V.x,V.y,V.z,st,ct*2.4,g(Q,-.39,.39),g(Q,.059,J?.105:.128),Z)}for(let ct=0;ct<$;ct++){const[rt,tt,Z]=H[ct%H.length],et=Z&&Q()<(U?.67:.48);V.lerpVectors(rt,tt,g(Q,et?.78:.68,1));const Y=et?new y0(g(Q,.26,.55),g(Q,.012,.04),g(Q,.17,.38)):ce(Q,1).multiplyScalar(g(Q,.44,1));k0(m,V.x,V.y,V.z,Q()*6,Q()*6,Q()*6,g(Q,.021,et?.043:.05),Y)}},R0=[],te=[];for(const _ of o.climbers){const W=_.q[0]-_.p[0],$=_.q[1]-_.p[1],U=Math.hypot(W,$);if(U<1)continue;const N=W/U,Q=$/U,[B,H]=ks(..._.p),O=B>29&&B<29.6&&H<-1.7&&H>-2.1,V=_.p[0]===-184.28&&_.p[1]===9.32&&_.q[0]===-187.71&&_.q[1]===11.38;if(_.shadeHost){const Pt=Bo.climbers.find(j0=>j0.id==="np-bougainvillea-3"),[Ut,$t]=Pt.at,Vt=(j0,q0,F0)=>new ht(Ut+N*j0+_.n[0]*F0,q0,$t+Q*j0+_.n[1]*F0),Bt=(j0,q0,F0)=>I(j0.x,j0.y,j0.z,q0.x,q0.y,q0.z,F0,.8*F0),u0=Zt(42205),i0=Zt(42204);let L0=Vt(0,Xa-.05,.08);const ee=Vt(-.04,1.04,.41);Bt(L0,ee,.039),L0=ee;const A0=Pt.from,x0=19;for(let j0=0;j0<=x0;j0++){const q0=j0/x0,F0=A0+q0*(Pt.height-A0-.19),O0=Vt(.102*Math.sin(9*q0),F0,.425+.028*Math.sin(19*q0));Bt(L0,O0,.037-.027*q0),L0=O0;for(const ue of[-1,1]){const Y0=re.smoothstep(F0,3.69,4.15),ne=ue<0?.52:.58,he=re.lerp(ne,Pt.spread*.5-.11,Y0),ke=g(u0,-.12,.18),oe=Vt(ue*g(u0,.04,he*.57),F0+ke,.49);Bt(O0,oe,.012);const Te=F0>3.7?.63:.23;for(let qe=0;qe<7;qe++){const de=Math.min(.14+Y0*.15,Pt.height-F0-.03),me=Vt(ue*g(u0,.02,he),F0+g(u0,-.21,de),g(u0,.49,.8));Bt(oe,me,.005);const Se=u0()<Te;for(let Re=0;Re<Math.ceil(14*P);Re++){const Ne=Re%4===0?O0.clone().lerp(oe,i0()):oe.clone().lerp(me,i0());k0(h,Ne.x,Ne.y,Ne.z,i0()*6,Re*2.4,i0()*6,g(i0,.082,.152),ce(i0,1)),Se&&Re%2===0&&(Ne.lerp(me,g(i0,.72,.97)),k0(m,Ne.x,Ne.y,Ne.z,i0()*6,Re*2.4,i0()*6,g(i0,.041,.069),rs(i0)))}}}}}const ct=_.p[0]===-165.46&&_.p[1]===31.77||_.p[0]===-169.17&&_.p[1]===34.08||_.p[0]===-173.11&&_.p[1]===35.51,rt=_.shadeHost||V||ct||B>8&&B<26.1&&Math.abs(H)<2.3||O?Kt():void 0,[tt,Z]=U0(M0,..._.p),et=Math.hypot(tt+3.384,Z-2.459)<.05&&Math.abs(U-17.1)<.05&&Math.abs(_.top-1.95)<.01,[Y,J]=U0(Mo,..._.p),st=Math.abs(Y-1.205)<.02&&Math.abs(J+1.261)<.02,[ft,xt]=U0(pe,..._.p),wt=Math.abs(ft+8.048)<.01&&Math.abs(xt+1.904)<.01&&Math.abs(U-6)<.01,[zt,mt]=U0(f0,..._.p),ut=Math.abs(zt+15.2)<.06&&Math.abs(U-4.664)<.02,vt=(ut||Math.abs(zt+10.57)<.05&&Math.abs(U-4.5)<.01)&&mt>1.8&&mt<2.3&&_.base===void 0,bt=Math.max(1,Math.floor(U/3.2));for(let Pt=0;Pt<bt;Pt++){const Ut=a()>.8&&_.base===void 0;if(Ut&&!wt&&!vt)continue;const Vt=Ut?vt?ut?2.649977:2.82019:3.48:(Pt+.5)*(U/bt)+(_.base===void 0?g(a,-.6,.6):0),Bt=Ut?0:_.base===void 0?g(a,1.4,2.6):U,u0=_.p[0]+N*(_.stemAt??Vt)+_.n[0]*.12,i0=_.p[1]+Q*(_.stemAt??Vt)+_.n[1]*.12;if(n(u0,i0,.05))continue;const L0=et&&Pt===0?Kt():void 0,ee=_.top===2.42&&_.base===1.65&&Math.abs(U0(D0,..._.p)[0]-.16)<.001,A0=h.mats.length,x0=m.mats.length,j0=ee?Lo([M,h.mats,h.cols,m.mats,m.cols]):void 0,q0=vt?Lo([M,h.mats,h.cols,m.mats,m.cols]):void 0,F0=0;I(u0-_.n[0]*.06,F0,i0-_.n[1]*.06,u0-_.n[0]*.04,_.top*.7,i0-_.n[1]*.04,.045,.028);const O0=wt?Lo([M,h.mats,h.cols,m.mats,m.cols]):void 0;for(let Y0=0;!Ut&&Y0<2;Y0++){const ne=g(a,-.5,.5);a(),I(u0-_.n[0]*.04,_.top*.45,i0-_.n[1]*.04,u0+N*ne-_.n[0]*.03,_.top-g(a,.3,.6),i0+Q*ne-_.n[1]*.03,.018,.01)}const ue=Math.round(Bt*62*P);for(let Y0=0;Y0<ue;Y0++){const ne=g(a,-.5,.5)*Bt,he=Math.pow(a(),.7),ke=_.top+.2-he*(_.base===void 0?Math.min(2.4,_.top*.85):_.top-_.base)*(.55+.45*Math.cos(ne*1.4));if(ke<.25)continue;const oe=.08+g(a,0,.3)*(1-he*.6)+(ke>_.top-.25?g(a,-.35,.05):0),Te=g(a,.14,.26),qe=a(),de=Math.round(g(a,14,26)),me=rs(a);qe<.25&&me.setRGB(g(a,.42,.55),g(a,.01,.03),g(a,.08,.14));for(let Se=0;Se<de+14;Se++){const Re=g(a,-1,1)*Te,Ne=g(a,-1,.6)*Te,wo=g(a,-.4,1)*Te,Go=_.p[0]+N*(Vt+ne+Re)+_.n[0]*(oe+wo),To=ke+Ne,Ko=_.p[1]+Q*(Vt+ne+Re)+_.n[1]*(oe+wo);if(To<.15||n(Go,Ko,-.05)&&To<2)continue;const As=st&&U0(Mo,Go,Ko)[0]<1.99?Lo([h.mats,h.cols,m.mats,m.cols]):void 0;if(Se<de){const Ja=me.clone().multiplyScalar(g(a,.8,1.15));k0(m,Go,To,Ko,a()*6,a()*6,a()*6,g(a,.045,.07),Ja)}else k0(h,Go,To,Ko,a()*6,a()*6,a()*6,g(a,.08,.12),ce(a,1));As==null||As()}}if(q0){const Y0=Ut?ut?910:1036:h.mats.length-A0,ne=Ut?ut?1329:1464:m.mats.length-x0;q0();const he=Zt(ut?24612455:24552800),ke=(Se,Re,Ne)=>new ht(_.p[0]+N*Se+_.n[0]*Ne,Re,_.p[1]+Q*Se+_.n[1]*Ne),oe=(Se,Re,Ne)=>I(Se.x,Se.y,Se.z,Re.x,Re.y,Re.z,Ne,.56*Ne),Te=ke(Vt,-.01,.103),qe=ke(Vt,.91,.142);oe(Te,qe,.033);const de=[];for(const[Se,Re]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const Ne=Re+(ut?.93+.42*Se:0),wo=ke(Vt+Se*.38,Ne*.79,.175);oe(qe,wo,.014);const Go=ke(Vt+Se,Ne,g(he,.19,.27));oe(wo,Go,.009);for(let To=0;To<12;To++){const Ko=wo.clone().lerp(Go,.08+To/12),As=Ko.clone().addScaledVector(new ht(N,0,Q),g(he,-.18,.18)).addScaledVector(new ht(_.n[0],0,_.n[1]),g(he,.015,.16));As.y+=g(he,-.205,.12),oe(Ko,As,.0035),de.push([Ko,As])}}const me=()=>{const Se=new ht;for(let Re=0;Re<Y0+ne;Re++){const Ne=Re>=Y0,[wo,Go]=de[Re%de.length];Se.lerpVectors(wo,Go,g(he,Ne?.71:.06,1));const To=Ne?rs(he).multiplyScalar(g(he,.36,.83)):ce(he,1).multiplyScalar(g(he,.66,1.04));Ne&&(To.g*=.6),k0(Ne?m:h,Se.x,Se.y,Se.z,he()*6.28,he()*6.28,he()*6.28,Ne?g(he,.022,.044):g(he,.082,.124),To)}};Ut?R0.push(me):me()}if(j0){const Y0=h.mats.length-A0,ne=m.mats.length-x0;j0(),c0(Math.sign(U0(D0,..._.p)[1]),Y0,ne)}if(O0){O0();const Y0=Zt(24642265),ne=Zt(25392196),he=(de,me,Se)=>new ht(u0+N*de+_.n[0]*(Se-.12),me,i0+Q*de+_.n[1]*(Se-.12)),ke=(de,me,Se,Re)=>I(de.x,de.y,de.z,me.x,me.y,me.z,Se,Re),oe=he(0,_.top*.7,.08),Te=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],qe=new ht;for(const de of Te){let me=oe;for(const[Se,[Re,Ne]]of de.entries()){const wo=he(Re,Ne,g(Y0,.16,.24));ke(me,wo,.015-.002*Se,.013-.002*Se);const Go=Se===0?4:7;for(let To=0;To<Go;To++){const Ko=me.clone().lerp(wo,(To+.5)/Go),As=he(Re+g(Y0,-.165,.173),Ne+g(Y0,-.155,.128),g(Y0,.25,.46));ke(Ko,As,.004,.0017);const Ja=Y0()<(Ne>1.66?.42:.14),B1=Math.round(28*P);for(let $n=0;$n<B1;$n++){qe.lerpVectors(Ko,As,Math.sqrt(($n+ne())/B1));const wl=ce(ne,ne()<.37?2:1).multiplyScalar(g(ne,.72,1.48));k0(h,qe.x,qe.y,qe.z,g(ne,.38,2.62),$n*2.4,ne()*6.28,g(ne,.058,.11),wl)}if(Ja)for(let $n=0;$n<Math.round(8*P);$n++)qe.lerpVectors(Ko,As,g(ne,.72,1)),k0(m,qe.x,qe.y,qe.z,ne()*6,ne()*6,ne()*6,g(ne,.028,.054),new y0(g(ne,.65,.94),g(ne,.045,.137),.027))}me=wo}}}if(!Ut){for(const Y0 of[1.2,2,2.8]){if(wt||q0||_.base!==void 0||Y0>_.top-.15||Y0<F0+.3)continue;const ne=_.p[0]+N*Vt+_.n[0]*.035,he=_.p[1]+Q*Vt+_.n[1]*.035;S.obox(ne,he,N,Q,Bt+.4,.008,Y0-.004,Y0+.004)}L0==null||L0(),G.push({x:u0,z:i0,kind:"cicada"})}}if(et){const Pt=Zt(2203),Ut=Zt(22033),$t=Math.atan2(_.n[0],_.n[1]),Vt=(Bt,u0,i0,L0=!1)=>{const ee=Et(Bt.map(([x0,j0],q0)=>{const[F0,O0]=U0(M0,_.p[0]+N*x0+_.n[0]*.094,_.p[1]+Q*x0+_.n[1]*.094);return[F0,O0,j0,u0*.79**q0]})),A0=Bt[0][0]>2.5;for(let x0=i0;x0<Bt.length;x0++)for(let j0=0;j0<4;j0++){const q0=ee.getPoint((x0-1+(j0+.85)/4)/(Bt.length-1)),F0=(j0%2?-1:1)*g(Ut,.041,.133),O0=g(Ut,.014,.06),ue=q0.clone().add(new ht(N*F0+_.n[0]*O0,g(Ut,-.17,.08),Q*F0+_.n[1]*O0));I(q0.x,q0.y,q0.z,ue.x,ue.y,ue.z,.005,.0018,k);for(let Y0=0;Y0<Math.round(17*P);Y0++){const{x:ne,y:he,z:ke}=q0.clone().lerp(ue,Pt());L0&&Y0%5===0&&k0(m,ne,he,ke,Pt()*6,Pt()*6,Pt()*6,.051,rs(Pt));const oe=Y0%3?2.68:.42;k0(h,ne,he,ke,oe+g(Pt,-.24,.24),$t+g(Pt,-.42,.42),g(Pt,-1.18,1.18),g(Pt,.094,A0?.188:.158),ce(Pt,1).multiplyScalar(g(Pt,.21,A0?.57:.76)))}}};Vt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Vt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Vt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Vt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Vt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Vt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Vt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Vt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Vt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Vt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Vt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Vt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(rt==null||rt(),V)for(const Pt of[1,-1]){const Ut=Pt<0,$t=Ut?"np-bougainvillea-1":"np-bougainvillea-2",Vt=Bo.climbers.find(q0=>q0.id===$t),[Bt,u0]=Vt.at,i0=Zt(un($t)),L0=Zt(un($t+"-leaves")),ee=(q0,F0,O0)=>new ht(Bt+N*Pt*q0+_.n[0]*O0,F0,u0+Q*Pt*q0+_.n[1]*O0),A0=(q0,F0,O0)=>I(q0.x,q0.y,q0.z,F0.x,F0.y,F0.z,O0,.78*O0);let x0=ee(0,No-.04,.108);const j0=22;for(let q0=0;q0<j0;q0++){const F0=.58+(Vt.height-.72)*q0/(j0-1);if(F0<No+.32)continue;const O0=F0>2.67&&F0<3.98,ue=O0?(Ut?.024:-.114)+.018*Math.sin(q0*1.44):.095+.05*Math.sin(q0*.81),Y0=ee(ue,F0,.12+.02*Math.cos(q0));if(A0(x0,Y0,.038-.025*q0/j0),x0=Y0,O0){te.push({joint:Y0,side:Pt,node:ee});continue}const ne=F0>3.98,he=ne?Ut?.98:.85:.52,ke=ee(g(i0,.08,he*.67),F0+.05,ne?.35:.28);A0(Y0,ke,.011);const oe=F0>(Ut?3.9:3.1)||F0>1.7&&i0()<.19;for(let Te=0;Te<(ne?28:14);Te++){const qe=ee(g(i0,.03,he),F0+g(i0,-.17,ne?.23:.14),ne?g(i0,.46,.82):g(i0,.32,.67));A0(ke,qe,.004);for(let de=0;de<Math.ceil(10*P);de++){const me=ke.clone().lerp(qe,L0());if(k0(h,me.x,me.y,me.z,L0()*6,L0()*6,L0()*6,g(L0,.075,.124),ce(L0,1)),oe&&de%2===0){const Se=ke.clone().lerp(qe,g(L0,.72,1));k0(m,Se.x,Se.y,Se.z,L0()*6,L0()*6,L0()*6,g(L0,.044,.061),rs(L0))}}}}}}const se=(_,W,$,U,N,Q=!1)=>{const B=_===-168.46&&W===11.7&&!gc(_,W);if(!B&&n(_,W,.3))return;const H=Zt(Math.round(_*1009+W*1709)),O=Zt(Math.round(W*1777+_*379)),V=new ht(_+g(H,-.14,.14),$*.49,W+g(H,-.14,.14));Q&&(V.y=2.69);const ct=_===-193.2&&W===20.6?No-.04:Q||B?-.02:0;I(_,ct,W,V.x,V.y,V.z,.16,.11);const rt=N?6:5;for(let tt=0;tt<=rt;tt++){const Z=tt*2*Math.PI/rt+g(H,-.25,.25),et=tt===rt?0:U*g(H,.36,.52),Y=new ht(_+Math.cos(Z)*et,$*(tt===rt?.87:g(H,.65,.78)),W+Math.sin(Z)*et);if(Q&&tt<rt){const[,J]=U0(pe,Y.x,Y.z),st=re.smoothstep(J,-2.12,-1.34);Y.y+=st*(.285+.033*Math.sin(3.7*Z)),Y.x-=.11*st*pe.cx,Y.z-=.11*st*pe.cz}I(V.x,V.y,V.z,Y.x,Y.y,Y.z,.084,.043);for(let J=0;J<6;J++){const st=Z+J*2.4,ft=U*g(H,.11,.27),xt=Y.clone().add(new ht(ft*Math.cos(st),U*g(H,-.025,.21),ft*Math.sin(st)));I(Y.x,Y.y,Y.z,xt.x,xt.y,xt.z,.034,.012);const wt=U*g(H,.14,.21),zt=Q&&tt<rt?.68+.055*Math.sin(st*3.7):.82;L(xt.x,xt.y,xt.z,wt*zt,.84);for(let mt=0;mt<18;mt++){const ut=mt*2.4+st,vt=(mt+.5)/9-1,bt=Math.sqrt(1-vt*vt),Pt=new ht(Math.cos(ut)*bt,vt*.84,Math.sin(ut)*bt).multiplyScalar(wt);Q&&tt<rt&&(Pt.multiplyScalar(.93+.1*Math.cos(7*ut)),Pt.y+=wt*.09);const Ut=xt.clone().addScaledVector(Pt,.53),$t=xt.clone().add(Pt);I(xt.x,xt.y,xt.z,$t.x,$t.y,$t.z,.011,.004);for(let Vt=0;Vt<Math.ceil(6+6*P);Vt++){const Bt=$t.clone().lerp(Ut,O()*.42);k0(h,Bt.x,Bt.y,Bt.z,g(O,.55,2.25),Math.PI/2-ut+g(O,-1.35,1.35),g(O,-.75,.75),g(O,.1,.18),ce(O,J%3===0?2:0))}}}}return E.push({x:_,z:W,r:.3}),G.push({x:_,z:W,kind:"cicada"}),V},ge=(_,W,$)=>{const U=_+g(a,-.4,.4),N=W+g(a,-.4,.4);I(_,0,W,U,$,N,.26,.2,A),I(U,$-.6,N,U,$+.15,N,.3,.34,A);const Q=26;for(let B=0;B<Q;B++){const H=B%3===0,O=H?g(a,.35,.75):g(a,-.45,.1),V=B*2.399+a()*.25;k0(i,U,$+(H?.12:0),N,O,V,g(a,-.15,.15),(H?.75:1)*g(a,.9,1.15),ce(a,2))}E.push({x:_,z:W,r:.35})},G0=(_,W,$)=>{I(_,0,W,_,$*.3,W,.12,.1);const U=new jo(.06,.5,$-.7,10,6),N=U.getAttribute("position");for(let B=0;B<N.count;B++){const H=N.getY(B)/($-.7)+.5,O=Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(N.getZ(B),N.getX(B)),ct=O*(.9+.15*Math.sin(V*5+H*9));N.setXYZ(B,Math.cos(V)*ct,N.getY(B),Math.sin(V)*ct)}U.computeVertexNormals(),U.translate(_,.7+($-.7)/2,W),p.push(U);const Q=Math.round(1700*P);for(let B=0;B<Q;B++){const H=a(),O=.6+H*($-.6),V=.55*Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,ct=a()*Math.PI*2;k0(u,_+Math.cos(ct)*V,O,W+Math.sin(ct)*V,g(a,-1.2,0),ct+Math.PI/2,g(a,-.5,.5),g(a,.13,.18),ce(a,1))}},[Ht,t0]=pt(M0,-2.93,-.24);if(!n(Ht,t0,.3)){const _=Zt(22031),W=V=>{const ct=Et(V),rt=k[k.length-1],{radialSegments:tt,tubularSegments:Z}=rt.parameters,et=rt.getAttribute("position"),Y=et.count-tt-1,J=new Ro,st=[];for(let ft=1;ft<tt-1;ft++)st.push(0,ft+1,ft);return J.setFromPoints(Array.from({length:tt},(ft,xt)=>new ht().fromBufferAttribute(et,Y+xt))),J.setIndex(st),J.computeVertexNormals(),k.push(J),{limb:ct,steps:Z,tube:rt}},{tube:$}=W([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),U=$.getAttribute("position"),N=$.getAttribute("normal"),Q=$.getAttribute("uv");for(let V=0;V<U.count;V++){const ct=U.getY(V),rt=N.getX(V),tt=N.getZ(V),Z=rt*M0.cx+tt*M0.cz,et=rt*M0.ax+tt*M0.az;if(Q.setXY(V,-2+.112*et,.112*Z),ct<=.01||ct>=1.95)continue;const Y=(ft,xt)=>1-re.smoothstep(Math.abs(ct-ft),0,xt),J=.025*Y(.68,.66)-.017*Y(1.42,.49),st=.021*Y(.11,.21)+.009*Y(.79,.17)+(.009+.021*Math.max(0,et+.35*Z))*Y(1.26,.24)+.012*Y(1.8,.15);U.setXYZ(V,U.getX(V)+rt*st+M0.cx*J,ct,U.getZ(V)+tt*st+M0.cz*J)}W([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),W([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),W([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),W([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Zt(22034),H=new ht,O=(V,ct,rt)=>{const{limb:tt,steps:Z}=W([V,ct,rt]),et=[];for(let J=0;J<11;J++){const st=tt.getPointAt(1-Math.floor((10-J)/2)/Z),ft=J*2.4+_(),xt=g(_,.083,.235),wt=st.clone().add(new ht(xt*Math.sin(ft),g(_,-.08,.2),xt*Math.cos(ft)));I(st.x,st.y,st.z,wt.x,wt.y,wt.z,.009,.003,k),et.push([st,wt])}const Y=Math.round(162*P)+Math.round(59*P);for(let J=0;J<Y;J++){const[st,ft]=et[J%et.length];H.lerpVectors(st,ft,g(B,.56,1));const xt=Math.atan2(ft.x-st.x,ft.z-st.z)+2.4*Math.floor(J/et.length),wt=re.smoothstep(H.y,2.58,3.32),zt=ce(B,1).multiplyScalar(g(B,.24,.55)+.19*wt);zt.r*=1.1,zt.b*=1.94,k0(h,H.x,H.y,H.z,g(B,.9,2.67),xt,g(B,-.72,.72),g(B,.13,.222),zt)}};O([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),O([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),O([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),O([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),O([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),O([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),O([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),O([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),O([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),O([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}se(-149.3,37,4.6,2.6,!0),se(-147.2,42.8,4.2,2.4,!0),se(-168.46,11.7,6,3.4,!1),se(-163,15.9,5.2,3,!1);{const $=25*Math.PI/180,U=(B,H,O)=>new ht(-175.35+B*Math.cos($)+O*Math.sin($),Xa+H,7-B*Math.sin($)+O*Math.cos($)),N=(B,H=!1)=>{const O=B.map(([zt,mt,ut])=>U(zt,mt,ut)),V=O.length-1,ct=24,rt=[],tt=[],Z=new ht,et=new ht(0,1,0),Y=(zt,mt,ut,vt,bt=!1)=>{const Pt=new ht(1,0,0).cross(mt).normalize(),Ut=mt.clone().cross(Pt),$t=rt.length;for(let Vt=0;Vt<ct;Vt++){const Bt=2*Math.PI*Vt/ct,u0=Bt+.24*vt+.09*Math.sin(3*vt);Z.copy(Ut).multiplyScalar(Math.cos(Bt)).addScaledVector(Pt,Math.sin(Bt));const i0=Math.pow(.5+.5*Math.cos(7*u0+Math.sin(3*Bt)),4),L0=Math.hypot(2.65*Math.sin(.5*(Bt-1.25-.42*Math.sin(vt))),4.3*(vt-V*.62)),ee=.16*(1-re.smoothstep(L0,.05,.59)),A0=.037*Math.sin(3*u0)+.023*Math.sin(5*u0+.8),x0=bt?ut:ut*(.935+A0-.128*i0-ee);if(rt.push(zt.clone().addScaledVector(Z,x0)),!$t)continue;const j0=$t+Vt,q0=$t+(Vt+1)%ct;tt.push(j0-ct,j0,q0,j0-ct,q0,q0-ct)}};for(let zt=0;zt<=V*6;zt++){const mt=zt/6,ut=Math.min(V-1,Math.floor(mt)),vt=O[ut].clone().lerp(O[ut+1],mt-ut),bt=O[ut+1].clone().sub(O[ut]).normalize();zt===V*6?bt.copy(et):ut>0&&zt%6===0&&bt.add(O[ut].clone().sub(O[ut-1]).normalize()).normalize();const Pt=re.lerp(B[ut][3],B[ut+1][3],mt-ut);Y(vt,bt,Pt,mt)}const J=O[V],st=B[V][3],ft=(zt,mt)=>Y(J.clone().addScaledVector(et,zt*st),et,mt*st,V+zt,!0);H?(ft(.45,.835),ft(.86,.49)):(ft(.38,.9),ft(.7,.71),ft(.77,.59),ft(.69,.49));const xt=new Ro().setFromPoints(rt);xt.setIndex(tt),xt.computeVertexNormals(),M.push(xt);const wt=(zt,mt)=>{const ut=new Ro().setFromPoints(zt),vt=[];for(let bt=1;bt<ct-1;bt++)vt.push(0,mt?bt:bt+1,mt?bt+1:bt);return ut.setIndex(vt),ut.computeVertexNormals(),ut};M.push(wt(rt.slice(0,ct),!0)),(H?M:Yt).push(wt(rt.slice(-ct),!1))};N([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),N([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),N([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),N([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),N([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const Q=Zt(122205);for(const[B,H,O,V]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const ct=U(B,H,O);for(let rt=0;rt<16;rt++){const tt=rt*2.4;k0(h,ct.x+V*.68*Math.cos(tt),ct.y+V*.68,ct.z+V*.68*Math.sin(tt),g(Q,.2,1.4),tt,0,g(Q,.07,.14),ce(Q,2))}}E.push({x:-175.35,z:7,r:.3}),G.push({x:-175.35,z:7,kind:"cicada"})}const h0=se(-158.37,62.56,4,2.2,!0,!0);se(-139,47,5,3,!1),se(-166.5,79.7,4.2,2.4,!0);const ie=Kt();ge(-188.4,75.6,9),ie();for(const[_,W,$]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])ge(_,W,$);const H0=Kt();ge(-190,12,10),G0(-187.5,22,9),G0(-187,18,8.5),H0(),se(-193.2,20.6,5.7,3.6,!1);for(const[_,W,$]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])G0(_,W,$);const Z0=(_,W,$)=>{for(let N=0;N<34;N++){const Q=N/34,B=.15+Q*1.15,H=new y0(g(a,.1,.14),g(a,.2,.25),g(a,.15,.19));k0(f,_,.04,W,-B,N*2.399+a()*.2,0,$*(1.05-Q*.45)*g(a,.9,1.1),H)}E.push({x:_,z:W,r:.35*$+.2})},J0=(_,W,$=1)=>{for(let U=0;U<12;U++){const N=a()*6.3,Q=g(a,.1,.6);I(_,0,W,_+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,.012*$,.01*$),k0(f,_+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,-Q-.2,N,g(a,-.3,.3),g(a,.5,.75)*$,ce(a,0))}for(let U=0;U<4;U++){const N=_+g(a,-.25,.25),Q=g(a,.85,1.1)*$,B=W+g(a,-.25,.25);I(_,0,W,N,Q,B,.009*$,.005*$),k0(d,N,Q,B,0,a()*6,1.4,.06,new y0(.8,.28,.03))}E.push({x:_,z:W,r:.4})},Pe=Kt();ge(-169.9,11.6,5.4),Pe();const Ie=Kt();ge(-169.7,28.4,4.3),Ie(),J0(-178.87,26.5,2.4),J0(-178.15,26.19,2.1);const Ae=Kt();J0(-172.2,28.4),Ae(),Z0(-178,28.1,.75);const we=Kt();Z0(-183.1,12.5,.9),we(),Z0(-169.4,12.2,.7);const Le=(_,W,$,U,N,Q,B=0,H=0)=>{const O=Math.hypot($-_,U-W),V=($-_)/O,ct=(U-W)/O,rt=new $o(O-B,N-.08,Q-.1);if(H>0){const Z=rt.getAttribute("position");for(let et=0;et<Z.count;et++)Z.getX(et)<0&&Z.setX(et,Z.getX(et)+H)}rt.rotateY(-Math.atan2(ct,V)),rt.translate((_+$-B*V)/2,(N-.08)/2,(W+U-B*ct)/2),p.push(rt);const tt=Math.round(O*Q*260*P);for(let Z=0;Z<tt;Z++){const et=g(a,0,O-B),Y=a();let J=g(a,-.5,.5)*Q,st=g(a,.05,N);Y<.4?st=N+g(a,-.04,.02):J=(Y<.7?-.5:.5)*Q+g(a,-.03,.03);const ft=et<H?Lo([u.mats,u.cols]):void 0;k0(u,_+V*et-ct*J,st,W+ct*et+V*J,g(a,-1.5,1.5),a()*6.3,g(a,-1,1),.07*g(a,.8,1.2),ce(a,1)),ft==null||ft()}for(let Z=.3;Z<O-B;Z+=.6)E.push({x:_+V*Z,z:W+ct*Z,r:Q*.5+.05})};for(const[_,W,$]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const U=_<=.2?Kt(!0):void 0,N=_===3.1?4.75-_:0;Le(...pt(pe,_,1.23),...pt(pe,W,1.23),$,.59,0,N);for(let Q=_+.28;Q<W;Q+=.47){const[B,H]=pt(pe,Q,1.11),O=Q<_+N?Kt(!0):void 0;R(B,$-.1,H,.24,95,0,h,.072,{col:()=>new y0(.36,.45,.84),frac:.24,sc:d,size:.043}),O==null||O()}U==null||U()}{const _=Zt(22862540),W=new $o(2,2,2,27,9,6).toNonIndexed(),$=W.getAttribute("position");for(let wt=0;wt<$.count;wt++){const zt=$.getX(wt),mt=$.getY(wt),ut=$.getZ(wt),vt=re.smoothstep(mt,.35,1),bt=1-re.smoothstep(zt,-1,-.74),Pt=1.63+1.49*zt+bt*(.093*ut*ut+.06*vt),Ut=re.smoothstep(Pt,2.02,3.1),$t=1.29-.15*bt+.044*Math.sin(Pt*5+ut)+.024*Math.cos(13*Pt-ut)-.047*ut*ut,Vt=re.lerp($t,1.46,Ut),Bt=mt===-1?-.01:.24+(Vt-.24)*(.5+.5*mt),u0=re.clamp(.235+.2*Pt,.425,.835),i0=1-re.smoothstep(Bt-u0,.03,.35),L0=1.284+ut*(.235-.042*vt-.046*bt)+.013*Math.sin(9*Pt+mt),ee=re.lerp(L0,1.23+.245*ut,Ut),A0=re.lerp(ee,.984+.009*Math.sin(13*Pt),i0*Math.max(0,-ut)),[x0,j0]=pt(pe,Pt,A0);$.setXYZ(wt,x0,Bt,j0)}W.computeVertexNormals(),p.push(W);const U=new ht,N=new ht,Q=new ht,B=new ht,H=new ht,O=new ht,V=new ht,ct=new go,rt=new ht,tt=new ht,Z=Zt(25402286),et=Zt(22862541),Y=new ws(U,N,Q);for(let wt=0;wt<$.count;wt+=3){U.fromBufferAttribute($,wt),N.fromBufferAttribute($,wt+1),Q.fromBufferAttribute($,wt+2),Y.getNormal(B);const zt=-B.x*pe.cx-B.z*pe.cz,mt=-B.x*pe.ax-B.z*pe.az,ut=Math.max(.08,zt,mt*1.52,B.y*.55),vt=Math.floor(685*Math.sqrt(P)*Y.getArea()*ut+_());for(let bt=0;bt<vt;bt++){V.lerpVectors(U,N,_()).lerp(Q,1-Math.sqrt(_()));const[Pt,Ut]=U0(pe,V.x,V.z);if(V.y<Math.min(.87,Math.max(.45,.26+.2*Pt)))continue;O.set(0,1,0),Math.abs(B.y)>.94&&O.set(1,0,0),O.cross(B).normalize().applyAxisAngle(B,Z()*Math.PI);const $t=re.smoothstep(V.y,.58,1.37),Vt=re.smoothstep(Pt,2.16,3.1),Bt=re.smoothstep(Pt,.31,2.95)*(.36+.64*$t),u0=ce(Z,Z()<.26+.55*Bt?2:1).multiplyScalar((g(Z,.86,1.51)+.28*$t)*(1+.19*Bt));u0.r*=1+.28*$t+.21*Bt,u0.b*=1-.14*$t-.17*Bt;for(const i0 of[-1,1]){H.copy(O).multiplyScalar(i0).addScaledVector(B,g(Z,.27,.83)),H.y+=g(Z,-.21,.16)+.25*$t,H.normalize(),rt.crossVectors(H,B).normalize().applyAxisAngle(H,g(Z,-.62,.62)),ct.makeBasis(rt,H,tt.crossVectors(rt,H));const L0=.89*(Ut-.921);ct.scale(tt.setScalar(Math.min(L0,g(Z,.049-.01*Vt,.09-.025*Vt)))).setPosition(V),u.add(ct,u0.clone().multiplyScalar(g(Z,.79,1.18)))}if(V.y>1.01&&Ut<1.26&&et()<.031){const i0=new y0(.35,.48,.91).multiplyScalar(g(et,.81,1.13));for(let L0=0;L0<4;L0++)k0(d,V.x,V.y,V.z,et()*6,L0*2.4,et()*6,g(et,.024,.043),i0)}}}const J=new $o(2,2,2,20,9,5).toNonIndexed(),st=J.getAttribute("position");for(let wt=0;wt<st.count;wt++){const zt=st.getX(wt),mt=st.getY(wt),ut=st.getZ(wt),vt=4.033+.941*zt,bt=re.smoothstep(vt,3.1,3.44),Pt=re.smoothstep(vt,3.77,4.38),Ut=Pt*Math.sin(Math.PI*re.clamp((vt-3.77)/1.31,0,1)),$t=ut*ut*re.smoothstep(mt,.48,1),Bt=.588+(1.46+bt*(.029+.019*Math.sin(vt*9+ut)-.043*$t)+Ut*(.21-.109*$t+.016*Math.cos(21*vt))-.588)*(.5+.5*mt),u0=re.smoothstep(Bt,.845,1.22),L0=1.23+(.245+bt*(.009*Math.sin(vt*11+mt)-.046*$t)+Ut*(.02-.08*mt*mt))*ut+bt*(.042-.018*Pt)*(1-u0),[ee,A0]=pt(pe,vt,L0);st.setXYZ(wt,ee,Bt,A0)}J.computeVertexNormals(),p.push(J);const ft=Zt(22862544),xt=Zt(22862555);for(let wt=0;wt<st.count;wt+=3){Y.setFromAttributeAndIndices(st,wt,wt+1,wt+2),Y.getNormal(B);const zt=-B.x*pe.cx-B.z*pe.cz,mt=Math.max(0,zt,B.y*.36),ut=Math.floor(1990*Math.sqrt(P)*Y.getArea()*mt+ft());for(let vt=0;vt<ut;vt++){V.lerpVectors(U,N,ft()).lerp(Q,1-Math.sqrt(ft()));const[bt,Pt]=U0(pe,V.x,V.z);if(V.y<.865)continue;const Ut=re.smoothstep(bt,3.82,4.49),$t=g(ft,.042,.067)+Ut*g(ft,.009,.032),Vt=Math.min($t,.88*(5.02-bt),.88*(Pt-.922));if(Vt<.029)continue;O.set(0,1,0),Math.abs(B.y)>.94&&O.set(1,0,0),O.cross(B).normalize().applyAxisAngle(B,ft()*6.28),H.copy(O).addScaledVector(B,g(ft,.36,1.12)),H.y+=g(ft,-.17,.56),H.normalize(),rt.crossVectors(H,B).normalize().applyAxisAngle(H,g(ft,-.58,.58)),ct.makeBasis(rt,H,tt.crossVectors(rt,H)),ct.scale(tt.setScalar(Vt)).setPosition(V);const Bt=re.smoothstep(V.y,.86,1.45),u0=re.smoothstep(bt+.055*Math.sin(18*V.y),4.13,4.97),i0=ce(ft,ft()<.81-.19*Ut?2:0);i0.r*=1.31+.19*Bt-.09*Ut,i0.b*=.78-.09*Bt+.12*Ut,i0.multiplyScalar((g(ft,.94,1.82)+Bt*.42)*(.8+.2*Bt)*(1-.35*u0)),u.add(ct,i0),zt>.55&&xt()<Ut*(.13+.32*u0)*Bt&&(H.applyAxisAngle(B,g(xt,1.45,3.17)),rt.crossVectors(H,B).normalize(),ct.makeBasis(rt,H,tt.crossVectors(rt,H)),ct.scale(tt.setScalar(Vt*g(xt,.72,.98))).setPosition(V),u.add(ct,i0.multiplyScalar(g(xt,1.15,1.45))))}}}const Ge=Zt(31702363),He=new Do(new Ro,t.leaves),Oe=(_,W,$,U)=>{const N=Math.sin(17*_.x+11*_.y-6*_.z)*Math.cos(9*_.z+13*_.y),Q=re.smoothstep(.54*$-.46*N,.31,.91),B=U?new y0(.083,.117,.068):new y0(.068,.093,.045);return W?B.lerp(U?new y0(.222,.272,.108):new y0(.184,.213,.076),.49+.34*$+.15*N):(B.lerp(U?new y0(.135,.147,.071):new y0(.099,.102,.048),Q),$<.17&&B.multiplyScalar(.66)),B.multiplyScalar(.61+.74*$+.15*N)};{const _=He.geo,W=[0,0,0],$=[-.008,.458,.067],U=[.023,1,-.174],N=[W,[-.162,.132,-.012],[-.257,.334,-.036],[-.244,.57,-.065],[-.142,.792,-.111],U,$],Q=[W,[.174,.158,-.031],[.253,.368,-.045],[.234,.586,.009],[.134,.806,-.057],U,$],B=[],H=[],O=[];for(const mt of[N,Q]){const ut=B.length/3;for(const bt of mt){const Pt=bt===W||bt===$||bt===U;B.push(...bt),H.push(Pt?2.5:mt===N?2:3,bt[1])}const vt=ut+mt.length-1;for(let bt=ut;bt<vt-1;bt++)mt===N?O.push(vt,bt+1,bt):O.push(vt,bt,bt+1)}_.setAttribute("position",new Xe(B,3)),_.setAttribute("uv",new Xe(H,2)),_.setIndex(O),_.computeVertexNormals();const V=Kt();Le(...pt(D0,-.3,-1.6),...pt(D0,-3.7,-1.6),.74,.68),V();const[ct,rt]=pt(D0,-.44,-1.79);E.push({x:ct,z:rt,r:.31});const tt=u.mats.length;Le(...pt(D0,-.3,1.6),...pt(D0,-3.7,1.6),1.1,.68),(ii=p.pop())==null||ii.dispose();const Z=new $o(2,2,2,32,7,8).toNonIndexed(),et=Z.getAttribute("position");for(let mt=0;mt<et.count;mt++){const ut=et.getX(mt),vt=et.getY(mt),bt=et.getZ(mt),Pt=.5+.5*vt,Ut=re.smoothstep(ut,.76,1),Vt=(.292+.08*re.smoothstep(Pt,.03,.21)+.021*Math.sin(31*ut+7*bt-6*vt)*Math.cos(15*vt+9*bt))*(1-.19*Pt**7),Bt=(.375-.156*re.smoothstep(Pt,.07,.27))*(1-ut)/2+1.8*(1+ut)+Ut*Vt*Math.sqrt(Math.max(0,1-bt*bt)),u0=1.84-.047*Bt-.074*bt*bt+.042*Math.sin(5*Bt+bt)-.038*Ut,i0=.572+.043*Math.cos(6*Bt+2*bt)+.066*Ut+.02*Math.sin(17*Bt+3*bt),L0=re.lerp(i0,u0,Pt),[ee,A0]=pt(D0,-Bt,1.775-bt*Vt+.008*Math.sin(11*Bt+vt));et.setXYZ(mt,ee,L0,A0)}Z.computeVertexNormals(),p.push(Z);const Y=new ws,J=new ht,st=new ht,ft=new ht,xt=new ht,wt=new ht(0,1,0);let zt=tt;for(let mt=0;mt<et.count;mt+=3){if(Y.a.fromBufferAttribute(et,mt),Y.b.fromBufferAttribute(et,mt+1),Y.c.fromBufferAttribute(et,mt+2),Y.getNormal(J),J.y<-.6)continue;const ut=-(J.x*D0.cx+J.z*D0.cz),vt=-(J.x*D0.ax+J.z*D0.az),bt=Math.max(.28,ut,vt,J.y*.73),Pt=Math.floor(1080*Math.sqrt(P)*bt*Y.getArea()+Ge());for(let Ut=0;Ut<Pt;Ut++){if(st.lerpVectors(Y.a,Y.b,Ge()).lerp(Y.c,1-Math.sqrt(Ge())),st.y<.542)continue;const[$t,Vt]=U0(D0,st.x,st.z);if($t>-.32)continue;const Bt=Math.sin(12*$t+7*Vt-9*st.y)*Math.cos(14*st.y+7*$t)+.46*Math.sin(25*$t+18*Vt+13*st.y),u0=Ge()<.145+.095*Bt;xt.copy(Math.abs(J.y)>.95?new ht(1,0,0):wt).cross(J).normalize().applyAxisAngle(J,Bt*2.1+g(Ge,-1.46,1.46)),ft.copy(xt).addScaledVector(J,g(Ge,.45,1.35)),ft.y+=u0?.68:g(Ge,-.89,.07),ft.normalize(),xt.crossVectors(ft,J).normalize().applyAxisAngle(ft,g(Ge,-.58,.58));const i0=Math.min(.14,Vt-1.26,2.32-Vt),L0=Math.min(u0?g(Ge,.029,.06):g(Ge,.041,.098),Math.max(0,i0)/1.1,(st.y-.508)/1.1),ee=new go().makeBasis(xt,ft,xt.clone().cross(ft)).scale(new ht(L0*g(Ge,.87,1.29),L0,L0*g(Ge,.75,1.33))).setPosition(st),A0=Oe(st,u0,Ge(),!1),x0=re.smoothstep(Vt,1.66,2.04)*(1-Math.max(0,J.y));A0.multiplyScalar((.86+.27*Bt+.19*(st.y-1))*(1-.33*x0)),zt<u.mats.length?(u.mats[zt]=ee,u.cols[zt++]=A0):He.add(ee,A0)}}}const Fe=De.x1-2.2;Le(De.x0+.6,De.z1-.55,Fe,De.z1-.55,.85,.7,Fe- -175.3);const xe=Kt();Le(De.x0+.5,De.z0+.8,De.x0+.5,De.z1-2.6,.95,.7),xe();const je=Kt();Le(De.x0+1.2,De.z0+.5,De.x1-3,De.z0+.5,.8,.6),je();const mo=(_,W,$)=>{const{point:U,rise:N,dx:Q,dz:B}=hn[_],{inset:H,depth:O=.7,height:V=.9}=J1,ct=$-W,rt=2.31*_,tt=xt=>{const wt=xt+rt;return V+.047*Math.sin(4.1*wt)+.039*Math.sin(7.6*wt+rt)+.024*Math.sin(15.1*wt)+(_>=4?.047:0)},Z=(xt,wt)=>O*.41+Math.sin(Math.PI*wt)*(.072+.044*Math.sin(5.1*xt+rt)+.021*Math.cos(12*xt+3*wt))-.072*wt**6,et=new $o(ct,1,1,Math.ceil(ct/.14),5,4),Y=et.getAttribute("position");for(let xt=0;xt<Y.count;xt++){const wt=Y.getX(xt)+ct/2+W,zt=Y.getY(xt)+.5,mt=Y.getZ(xt)*2,ut=mt>0?Z(wt,zt):O*.41-.039*zt**5;Y.setY(xt,zt*(tt(wt)-.044-.072*mt**4)),Y.setZ(xt,mt*ut)}et.computeVertexNormals(),et.rotateY(-Math.atan2(B,Q));const[J,st]=U((W+$)/2,H);p.push(et.translate(J,N,st));const ft=Zt(2206e3+_);for(let xt=0;xt<ct*650*P;xt++){const wt=g(ft,W,$),zt=ft(),mt=zt<.32,ut=mt?1:g(ft,.14,.98),vt=mt?g(ft,-1,1):zt<.86?1:-1,bt=vt*(vt>0?Z(wt,ut):O*.41-.039*ut**5),[Pt,Ut]=U(wt,H-bt-g(ft,-.012,.049)),$t=ut*(tt(wt)-.072*vt**4)+g(ft,-.032,.021),Vt=.5+.3*Math.sin(3.8*wt+rt)+.2*Math.sin(10.9*wt+rt),Bt=ce(ft,ft()<.13+.52*Vt?2:1);Bt.r*=1.23+.32*Vt,Bt.g*=.68+.21*Vt,Bt.multiplyScalar((.54+.68*ut)*(.68+.69*Vt)),k0(u,Pt,N+$t,Ut,ft()*6,xt*2.4,ft()*6,g(ft,.064,.11),Bt)}};for(const[_,W]of[[ph,O2],[J1,hn]]){const $=W===hn,U=Zt($?22062204:22052204),{inset:N,depth:Q=.7,height:B=.9}=_;for(const H of _.edges){const{solid:O,len:V,dx:ct,dz:rt,rise:tt,point:Z}=W[H];for(const[et,Y]of O){const J=et+($&&H===4?.48:et>0?.12:H===0?.15:-.08),st=Y-($?H===2?.48:H===8?.84:-.08:Y<V||H===1?.12:H===6?.15:-.08);if($){mo(H,J,st);continue}const[ft,xt]=Z((J+st)/2,N),wt=new $o(st-J,B-.075,Q-.12);wt.rotateY(-Math.atan2(rt,ct)),p.push(wt.translate(ft,tt+(B-.075)/2,xt));for(let zt=0;zt<(st-J)*650*P;zt++){const mt=g(U,J,st),ut=U(),vt=B+.025*Math.sin(mt*6)+.013*Math.sin(mt*11),bt=ut<.38?vt+g(U,-.036,.02):g(U,.09,vt),Pt=ut<.38?g(U,-.5,.5):ut<.82?-.46:.46,[Ut,$t]=Z(mt,N+Q*Pt+g(U,-.025,.025)),Vt=ce(U,U()<.22?2:1).multiplyScalar(.64+.52*bt);k0(u,Ut,tt+bt,$t,U()*6,zt*2.4,U()*6,g(U,.052,.092),Vt)}}}}{const _=(vt,bt,Pt)=>{const[Ut,$t]=pt(D0,vt,bt);return new ht(Ut,Pt,$t)},W=(vt,bt,Pt)=>{const Ut=new Mn(vt),$t=6*(vt.length-1),Vt=[],Bt=[],u0=[],i0=(bt[0]+bt[bt.length-1])*.5;for(let x0=0;x0<=$t;x0++){const j0=Ut.getPoint(x0/$t),q0=Math.min(vt.length-2,Math.floor(x0/6)),F0=re.lerp(bt[q0],bt[q0+1],x0/6-q0);for(let O0=0;O0<Pt;O0++){const ue=O0*2*Math.PI/Pt,Y0=.047*Math.sin(5*ue+x0*.113)+.034*Math.cos(9*ue-x0*.12),ne=Math.max(0,Math.sin(2.44*x0+2*ue))**3,he=F0*(1+Y0+.064*ne-.018);if(u0.push(-2+i0*Math.cos(ue),i0*Math.sin(ue)),Vt.push(j0.x+he*Math.cos(ue),j0.y+(x0===0||x0===$t?0:.008*Math.sin(3*ue+x0)),j0.z+he*Math.sin(ue)),x0===$t)continue;const ke=x0*Pt+O0,oe=x0*Pt+(O0+1)%Pt;Bt.push(ke,ke+Pt,oe,oe,ke+Pt,oe+Pt)}}const L0=$t*Pt,ee=L0+Pt;Vt.push(...vt[0].toArray(),...vt[vt.length-1].toArray());for(let x0=0;x0<Pt;x0++){const j0=(x0+1)%Pt;Bt.push(ee,x0,j0,ee+1,L0+j0,L0+x0)}const A0=new Ro;A0.setAttribute("position",new Xe(Vt,3)),u0.push(-2,0,-2,0),A0.setAttribute("uv",new Xe(u0,2)),A0.setIndex(Bt),A0.computeVertexNormals(),M.push(A0)},$=_(-6.022,1.554,2.236),U=_(-5.93,1.078,2.84),N=_(-5.75,.55,3.5),Q=_(-5.88,.046,4.39),B=_(-5.49,1.26,3.946);W([_(-7.567,1.724,-.051),_(-7.28,1.66,.6),_(-6.78,1.619,1.25),_(-6.36,1.58,1.75),$,U,N],[.202,.177,.161,.146,.142,.123,.109],20),W([U,_(-5.993,.71,3.491),Q],[.086,.072,.054],12),W([$,_(-5.711,1.624,2.903),_(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const H=_(-7.55,1.96,1.67),O=_(-7.37,2.73,3.28),V=_(-7.95,2.06,4.07),ct=_(-7.97,1.13,3.37),rt=_(-7.82,1.97,1.56),tt=_(-7.88,2.49,2.997);W([_(-7.57,1.84,-.046),_(-7.52,1.89,.71),H,_(-7.53,2.35,2.49),O],[.156,.126,.109,.093,.074],16),W([H,_(-7.72,2.02,2.72),V],[.088,.074,.053],12),W([_(-7.64,1.72,-.03),_(-7.79,1.61,1.03),_(-7.86,1.53,2.13),ct],[.131,.102,.081,.067],14),W([_(-7.59,1.75,.17),_(-7.77,1.84,.73),rt,_(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),W([_(-7.56,1.83,.36),_(-7.46,1.74,.92),_(-7.42,1.77,1.49)],[.132,.102,.087],10),W([_(-7.13,1.65,.791),_(-6.995,1.74,1.018),_(-6.956,1.799,1.294)],[.125,.097,.082],10),W([H,_(-7.749,2.224,2.215),tt],[.097,.085,.057],12);const Z=[],et=[],Y=[],J=[.018,.034,.043,.035,.018,6e-4],st=J.length-1,ft=(st+1)*3;for(let vt=0;vt<=st;vt++){const bt=vt/st,Pt=bt*1.06,Ut=J[vt],$t=Math.sin(Pt)/1.06,Vt=(1-Math.cos(Pt))/1.06,Bt=.42*Math.sin(4.9*bt-.65);for(const ee of[-1,0,1]){const A0=Ut*((.66-.41*bt)*Math.abs(ee)+ee*Bt),x0=Ut*(1-.18*Math.max(0,ee*Bt));Z.push(ee*x0,$t+A0*Math.sin(Pt),Vt-A0*Math.cos(Pt)),et.push(2.5+ee*.5,bt)}if(vt===st)continue;const u0=vt*3,i0=u0+2,L0=ft+vt;Y.push(u0,u0+1,u0+4,u0,u0+4,u0+3,L0,i0,i0+3,L0,i0+3,L0+1)}for(let vt=0;vt<=st;vt++){const bt=vt*9+3;Z.push(Z[bt],Z[bt+1],Z[bt+2]),et.push(2.5,vt/st)}const xt=new Ro;xt.setAttribute("position",new Xe(Z,3)),xt.setAttribute("uv",new Xe(et,2)),xt.setIndex(Y),xt.computeVertexNormals();const wt=new Do(xt,t.fronds),zt=Zt(31702974),mt=Zt(31690317),ut=(vt,bt,Pt,Ut)=>{const $t=zt()*6.28;Pt=Math.ceil(Pt*(1.22+.26*P));for(let Vt=0;Vt<Pt;Vt++){const Bt=Vt/(Pt-1),u0=re.smoothstep(Bt,.45,.83),i0=$t+Vt*2.39996+g(zt,-.095,.095),L0=g(zt,-.19,.19)+.079+1.96*Bt+.63*u0,ee=.18+.82*re.smoothstep(Bt,.06,.54)-.43*u0,A0=Math.min(1,Ut*1.18)*g(zt,.74,1.16),x0=re.smoothstep(Bt+g(mt,-.119,.119),.3,.96),q0=Bt>.94&&zt()<.17?new y0(.092,.061,.034):new y0(.14,.205,.053).lerp(new y0(.03,.045,.026),x0);q0.multiplyScalar(g(zt,.57,1.55)*(1-.28*Bt));const F0=.022*A0;is.lerpVectors(vt,bt,.18*Bt*Bt*A0/vt.distanceTo(bt)),is.x+=Math.sin(i0)*F0,is.z+=Math.cos(i0)*F0;let O0=Ut*g(zt,.83,1.12)*(1-.25*(1-Bt)**5+.28*u0);if(js.set(L0,i0,g(zt,-.28,.28),"YXZ"),Bs.setFromEuler(js),vt!==rt&&is.y-O0<2.09&&u0>.35){const ue=new ht;for(let Y0=0;Y0<=st;Y0++){ue.fromArray(Z,Y0*9+3).multiply(Ts.set(A0,O0,O0*ee)).applyQuaternion(Bs).add(is);const[ne,he]=U0(D0,ue.x,ue.z);if(ne>-6.64-.75*Math.max(0,he-2.4)||ne<-8.58||he<2.05||he>3.23){O0=is.y-2.09;break}}}bs.compose(is,Bs,Ts.set(A0,O0,O0*ee)),wt.add(bs,q0)}};ut(N,U,159,1.16),ut(Q,_(-5.993,.71,3.491),154,1.19),ut(B,_(-5.638,1.463,3.268),131,1.06),ut(O,_(-7.53,2.35,2.49),165,1.17),ut(V,_(-7.72,2.02,2.72),148,1.19),ut(ct,_(-7.86,1.53,2.13),146,1.079),ut(tt,_(-7.749,2.224,2.215),104,.846),ut(rt,_(-7.77,1.84,.73),30,.46),c.add(wt.build("elena-gate-yucca"))}{const _=20*Math.PI/180,W=Math.cos(_),$=Math.sin(_),U=Math.round(9e3*P);for(let N=0;N<U;N++){const Q=g(a,De.x0+.9,De.x1-.3),B=g(a,De.z0+.9,De.z1-1);if(gc(Q,B))continue;const H=new y0(g(a,.05,.1),g(a,.12,.2),g(a,.025,.045)),O=g(a,-.35,.35),V=a()*6.3,ct=g(a,-.3,.3),rt=g(a,.06,.11),tt=Q+169.65,Z=B-18.1;if(Math.abs(W*tt-$*Z)<.59+.06&&Math.abs($*tt+W*Z)<.42+.06)continue;const et=re.smoothstep(Math.hypot(Q+169,B-20),1.6,3.4),[Y,J]=U0(D0,Q,B),st=re.smoothstep(Math.max(Y+6.4,-Y-10.7,J-15.9,1.7-J),0,1.7);k0(r,Q,0,B,O,V,ct,rt*Math.min(.36+.64*et,.13+.87*st),H)}}for(const _ of di.trees.slice(1)){const[W,$]=_.point;I(W,0,$,W,_.trunk+.54,$,.065,.04),R(W,_.trunk+_.crownHeight/2,$,_.crown/2,960,1,h,.076),E.push({x:W,z:$,r:.15})}for(const _ of mn.cypresses)G0(_.at[0],_.at[1],_.height);for(const _ of Rn.planters){const W=_.id===mn.lamp.bed?Kt(!0):void 0,$=(_.o[0]+_.o[1])/2;Le(...pt(Mo,_.s[0],$),...pt(Mo,_.s[1],$),_.planting.height,.34);for(let U=_.s[0]+.2;U<_.s[1];U+=.37){const[N,Q]=pt(Mo,U,$),B=_.id==="elena-south-east-bed-mouth"&&U<1.8,H=g(o0,1.14,1.38);R(N,B?H-.075:H,Q,B?.159:.245,126,0,h,.068,{col:()=>new y0(.85,.15,.025),frac:.12,sc:d,size:.044})}W==null||W()}{const _=Zt(23302358),W=Zt(23302367),$=new $o(2,2,2,32,10,4).toNonIndexed(),U=$.getAttribute("position");for(let vt=0;vt<U.count;vt++){const bt=U.getX(vt),Pt=U.getY(vt),Ut=U.getZ(vt),$t=1-re.smoothstep(bt,-1,-.72),Vt=re.smoothstep(Pt,.38,1),Bt=3.51+1.64*bt+$t*.07*Ut*Ut-.035*(1-$t)*Vt,i0=.097+(1.28-.94*$t+.042*Math.cos(6*Bt+Ut)+.026*Math.sin(15*Bt)-.042*Ut*Ut-.097)*(.5+.5*Pt),L0=re.smoothstep(i0,.16,.39),ee=.012*Math.sin(11*Bt+5*Pt),A0=-1.125+.072*Ut+L0*(.041-.014*Vt+ee+Ut*(.047-.021*Vt-.021*$t)),[x0,j0]=pt(Mo,Bt,A0);U.setXYZ(vt,x0,i0,j0)}$.computeVertexNormals(),p.push($);const N=new ws,Q=new ht,B=new ht;for(let vt=0;vt<U.count;vt+=3){N.setFromAttributeAndIndices(U,vt,vt+1,vt+2),N.getNormal(Q);const bt=Q.x*Mo.cx+Q.z*Mo.cz,Pt=Math.max(bt,Math.abs(Q.x*Mo.ax+Q.z*Mo.az),Q.y,0),Ut=Math.floor(N.getArea()*Pt*2130*Math.sqrt(P)+_());for(let $t=0;$t<Ut;$t++){B.lerpVectors(N.a,N.b,_()).lerp(N.c,1-Math.sqrt(_()));const[,Vt]=U0(Mo,B.x,B.z),Bt=Math.min(g(_,.052,.085),.87*(Vt+1.222),.87*(B.y-.153));if(Bt<.036)continue;const u0=ce(_,_()<.24?2:0).multiplyScalar(g(_,.86,1.53)+.32*B.y);if(k0(u,B.x,B.y,B.z,g(_,.34,2.57),_()*6.28,_()*6.28,Bt,u0),B.y>1.13&&bt>.2&&W()<.012)for(let i0=0;i0<4;i0++)k0(d,B.x,B.y,B.z,W()*6,i0*2.4,W()*6,.036,new y0(.87,.081,.018))}}const H=Zt(23302196),O=mn.lamp,V=f.geo.getAttribute("position");for(const[vt,bt,Pt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ut=0;Ut<46;Ut++){const[$t,Vt]=pt(Mo,vt+g(H,-.036,.036),bt+g(H,-.018,.018)),Bt=g(H,.54,1.18)*Pt;js.set(-g(H,.16,1.08),2.4*Ut,g(H,-.3,.3),"YXZ"),bs.compose(is.set($t,.104,Vt),Bs.setFromEuler(js),Ts.setScalar(Bt));let u0=!0;for(let i0=0;i0<V.count;i0++){B.fromBufferAttribute(V,i0).applyMatrix4(bs);const[L0,ee]=U0(Mo,B.x,B.z),A0=.094*Bt*Math.abs(V.getY(i0));if(ee-A0<-1.239||ee+A0>-.856||Math.hypot(L0-O.s,ee-O.o)<.096+A0||B.y-A0<.168&&(L0-A0<.982||ee-A0<-1.218||ee+A0>-1.032)){u0=!1;break}}u0&&f.add(bs,ce(H,2).multiplyScalar(g(H,.71,1.85)))}const ct=Zt(2265067);for(let vt=0;vt<24;vt++){const[bt,Pt]=pt(Mo,1.143+g(ct,-.012,.012),-1.541+g(ct,-.012,.012)),Ut=g(ct,.19,1.03);k0(f,bt,-.001,Pt,-Ut,.55+g(ct,-.23,.305),g(ct,-.09,.09),g(ct,.073,.114)+.033*Ut,ce(ct,2).multiplyScalar(g(ct,.82,1.68)))}const rt=(vt,bt,Pt)=>{const[Ut,$t]=pt(Mo,vt,bt);return new ht(Ut,Pt,$t)},tt=Zt(22872330),Z=new ht,et=(vt,bt,Pt,Ut)=>I(vt.x,vt.y,vt.z,bt.x,bt.y,bt.z,Pt,Ut),Y=[1.848,-1.073,1.288];let J=rt(1.88,-1.146,.096);for(const[vt,bt,Pt,Ut]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...Y,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const $t=rt(vt,bt,Pt);et(J,$t,.015,.011),J=$t;for(let Vt=0;Vt<4;Vt++){const Bt=vt-Ut*(1-.45*Vt),u0=Vt===0?-.963:g(tt,-1.09,-.976),i0=rt(Bt,u0,Pt+g(tt,-.075,.156));et($t,i0,.007,.003);for(let L0=0;L0<Math.round(48*P);L0++)Z.lerpVectors($t,i0,tt()),k0(h,Z.x,Z.y,Z.z,tt()*3,2.4*L0,tt()*6,g(tt,.038,.081),ce(tt).multiplyScalar(g(tt,.92,1.64)));if(Vt===0&&(Pt<.4||Pt>1.2))for(let L0=0;L0<9;L0++)Z.lerpVectors($t,i0,g(tt,.7,1)),k0(d,Z.x,Z.y,Z.z,2.4*L0,tt()*6,tt()*6,g(tt,.023,.043),new y0(.92,g(tt,.035,.14),.012))}}const st=Zt(22872358),ft=(vt,bt,Pt,Ut=1)=>{const $t=new ht,Vt=new ht,Bt=new ht,u0=new ht,i0=new ht,L0=new go;let ee=st()*Math.PI;for(const[A0,x0,j0]of bt){const q0=rt(A0,x0,j0);et(vt,q0,Pt,.76*Pt),Pt*=.76,$t.subVectors(q0,vt).normalize();const F0=.011/(P*vt.distanceTo(q0));for(let O0=F0*st();O0<1;O0+=F0*g(st,.49,1.69)){Z.lerpVectors(vt,q0,O0),ee+=g(st,.88,2.18),Vt.set(0,1,0),Math.abs($t.y)>.93&&Vt.set(1,0,0),Vt.cross($t).normalize().applyAxisAngle($t,ee);const ue=Ut*g(st,.039,.067)*(.83+Math.min(.25,55*Pt));for(const Y0 of[-1,1]){Bt.copy(Vt).multiplyScalar(Y0).applyAxisAngle($t,g(st,-.35,.35)),Bt.addScaledVector($t,g(st,.16,.85)),Bt.y+=g(st,-.24,.42),Bt.normalize(),u0.crossVectors(Bt,$t).normalize().applyAxisAngle(Bt,g(st,-.89,.89)),L0.makeBasis(u0,Bt,i0.crossVectors(u0,Bt)),L0.scale(i0.setScalar(ue*g(st,.72,1.07))).setPosition(Z);const ne=ce(st,st()<.3?2:0).multiplyScalar(g(st,.79,1.53));h.add(L0,ne)}}vt=q0}return vt},xt=ft(rt(...Y),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),wt=ft(xt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),zt=ft(xt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ft(wt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ft(wt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const mt=ft(rt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ut=ft(mt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ft(mt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ft(mt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ft(ut,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ft(ut,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ft(ut,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ft(zt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ft(zt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const _ of kc){const[W,$,U,N]=_;for(let Q=0;Q<3800*P;Q++){const B=a(),H=a(),O=Y=>(1-H)*(W[Y]+($[Y]-W[Y])*B)+H*(N[Y]+(U[Y]-N[Y])*B),V=O(0),ct=O(1),rt=g(a,-.38,.38),tt=a()*6.28,Z=g(a,.035,.076),et=ce(a,2);Math.hypot(V+154.68,ct-61.42)<.445||k0(r,V,.098,ct,rt,tt,0,Z,et)}}{const _=Zt(23422539);for(let W=0;W<3;W++){const $=W*2.4;for(let U=0;U<5;U++){const N=$+g(_,-.35,.39),Q=.094+.016*U+g(_,-.007,.007),B=new Is(1,0);B.scale(g(_,.013,.027),g(_,.007,.014),g(_,.021,.043)),B.rotateY(N+g(_,-.82,.82)),B.translate(V0+Q*Math.sin(N),.095,d0+Q*Math.cos(N)),w.push(B)}}for(let W=0;W<37;W++){const $=_()*Math.PI*2,U=g(_,.137,.257),N=V0+U*Math.sin($),Q=d0+U*Math.cos($),B=_()<.39,H=Math.floor(g(_,3,8));for(let O=0;O<H;O++){const V=B?new y0(.29,.19,.058):ce(_,2),ct=g(_,.022,.047);js.set(g(_,.43,1.26),$+O*2.4,g(_,-.21,.21),"YXZ"),is.set(N+g(_,-.009,.009),.097,Q+g(_,-.009,.009)),Ts.set(ct*g(_,1.55,2.65),ct,ct),r.add(bs.compose(is,Bs.setFromEuler(js),Ts),V.multiplyScalar(g(_,.61,1.32)))}}}for(const _ of[-1,1]){const[W,$]=pt(ho,-1.55,_*1.34);for(let Q=0;Q<24;Q++)k0(v,W,We+.08,$,-g(o0,.14,.83),Q*2.4,0,g(o0,.65,1.42),ce(o0,0));const[U,N]=pt(ho,ms-1.65,_*.83);S.obox(U,N,1,0,.013,.013,2.82,3.46),R(U,2.78,N,.36,325,1,h,.075);for(let Q=0;Q<6;Q++){const B=Q*2.39;for(let H=0;H<11;H++)k0(h,U+Math.cos(B)*.22,2.73-H*.05,N+Math.sin(B)*.22,2.1,B+H,0,.135,ce(o0,0))}}ge(-122.57,81.95,7.1),se(-138.07,82.45,4.3,2.2,!0),se(-142.07,86.45,5.7,3.4,!1),se(-139.07,98.45,5.5,2.6,!1);for(const[_,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])J0(_,W,2.6);Le(-138.64,90.42,-134.84,98.71,1.44,.8);for(let _=0;_<32;_++){const W=_/32,$=-138.39+W*3.68,U=90.36+W*8.22;R($,g(o0,1.27,1.48),U,g(o0,.21,.32),90,1,h,.085,{col:()=>new y0(.71,.024,.04),frac:.085,sc:d,size:.057})}Le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let _=0;_<9;_++)R(-134.95-_*.2,1.37,98.66+_*.12,.235,80,1,h,.08,{col:()=>new y0(.71,.024,.04),frac:.09,sc:d,size:.055});Le(-135.95,83.3,-125,82.1,1.15,.65),Le(-124.9,82.1,-118.3,83.5,1.14,.69),Le(-118.2,86.22,-117.1,93.57,1.04,.85),Le(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[_,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])J0(_,W,2.38);se(-112.4,84.9,5.7,3.3,!1),ge(-111.8,89.3,8.7),G0(-115.2,86.8,5.4);const oo=Zt(23612202);for(const _ of[-1,1]){const W=(B,H,O)=>{const[V,ct]=pt(M0,Io.a0+B,_*H);return[V,$0+O,ct]},$=W(.58,1.18,0),U=W(.26,1.09,1.19),N=W(.205,.99,2.28);I(...$,...U,.031,.019),I(...U,...N,.019,.013);const Q=_>0?6:3;for(let B=0;B<Q;B++){const H=.24+.77*B/(Q-1),O=_>0&&(B===2||B===4||B===5),V=W(.095,H+.08,2.47+oo()*.055),ct=W(-.21,H,O?2.74+oo()*.26:2.45+oo()*.12);I(...N,...V,.01,.007),I(...V,...ct,.007,.004);const rt=W(-.25,H-.08,ct[1]-$0-.16);I(...ct,...rt,.004,.002);for(const[tt,Z]of[[V,ct],[ct,rt]])for(let et=0;et<29*P;et++){const Y=oo(),J=tt[0]+Y*(Z[0]-tt[0]),st=tt[1]+Y*(Z[1]-tt[1]),ft=tt[2]+Y*(Z[2]-tt[2]);k0(h,J,st,ft,oo()*3,et*2.4,oo()*6,g(oo,.064,.125),ce(oo,1).multiplyScalar(g(oo,.78,1.68))),O&&et%4===0&&k0(m,J,st,ft,oo()*6,oo()*6,oo()*6,.078,rs(oo))}}}const Qe=Zt(2361),as=(_,W,$=.065)=>{const[U,N]=pt(M0,Io.a1-$,_);return[U,$0+W,N]},cs=as(-.74,.65),Ka=as(-.49,1.06);I(...as(-1.09,0,.2),...cs,.026,.018),I(...cs,...Ka,.018,.012);for(const _ of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=as(_*.78-.13,g(Qe,1.43,1.89)),$=as(_,g(Qe,1.94,2.24),.1);I(...Ka,...W,.008,.005),I(...W,...$,.005,.002);for(let U=0;U<42*P;U++){const N=Qe(),Q=W[0]+N*($[0]-W[0]),B=W[1]+N*($[1]-W[1]),H=W[2]+N*($[2]-W[2]);k0(h,Q,B,H,Qe()*3,U*2.4,Qe()*6,g(Qe,.055,.098),ce(Qe,1))}}const Ks=(_,W,$,U,N,Q,B)=>{const H=W<0||_<0,O=H?.138:.385,V=Zt(B),ct=new Is(1,3),rt=ct.getAttribute("position"),tt=J=>Math.sign(J)*Math.pow(Math.abs(J),H?.47:.86),Z=O+N*.42;for(let J=0;J<rt.count;J++){const st=rt.getX(J),ft=rt.getY(J),xt=rt.getZ(J),wt=Math.sin(8*st+4*ft+12*xt+B),zt=W+U*tt(xt),[mt,ut]=pt(f0,-_+$*tt(st)+.0101*zt,zt);rt.setXYZ(J,mt,Z+N*tt(ft)*(.58+.045*wt),ut)}ct.computeVertexNormals(),p.push(ct);const et=new ht,Y=new ht;for(let J=0;J<Q*P;J++){const st=3*Math.floor(V()*rt.count/3);if(et.fromBufferAttribute(rt,st).lerp(Y.fromBufferAttribute(rt,st+1),V()),et.lerp(Y.fromBufferAttribute(rt,st+2),1-Math.sqrt(V())),et.y<(H?.198:O+.004))continue;const ft=re.smoothstep(et.y,Z,O+N),xt=ce(V,1).multiplyScalar(g(V,.65,1.28)+.46*ft);H||xt.multiplyScalar(.68),xt.r*=1.18+.3*ft,k0(u,et.x,et.y,et.z,g(V,.25,1.82),J*2.4,V()*6.28,g(V,.036,H?.063:.074),xt)}};Ks(1.128,-1.347,.162,.382,.235,2950,28001),Ks(1.38,-1.128,.205,.161,.224,1820,28002);const j1=Lo([p,u.mats,u.cols]),R1=u.mats.length;Ks(1.17,1.27,.16,.22,.13,400,29671),Ks(1.46,1.55,.21,.18,.16,460,29672),Ks(1.23,1.91,.19,.22,.19,510,29673);const C1=u.mats.length-R1;j1();{const _=Zt(29672800),W=[],$=(N,Q,B)=>{const[H,O]=pt(f0,-N,Q);return new ht(H,B,O)};for(const[N,Q]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const B=$(N,Q,.369);for(let H=0;H<12;H++){const O=_()*6.28,V=$(N+.109*Math.cos(O),Q+.119*Math.sin(O),g(_,.457,.662));I(B.x,B.y,B.z,V.x,V.y,V.z,.004,.001),W.push([B,V])}}const U=new ht;for(let N=0;N<C1;N++){const[Q,B]=W[N%W.length];U.lerpVectors(Q,B,g(_,.46,1));const H=ce(_,1).multiplyScalar(g(_,.32,.74));H.r*=1.36,k0(u,U.x,U.y,U.z,g(_,.39,1.84),N*2.4,_()*6.28,g(_,.046,.091),H)}}for(const[_,[W,$,U,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ks(-1.15,W,U,$,N,610,21970+_);const Ps=Zt(2197),Nn=Zt(2799),da=[],Bn=(_,W,$)=>{const[U,N]=pt(f0,_+.0101*W,W);return new ht(U,$,N)},F1=(_,W,$)=>{I(_.x,_.y,_.z,W.x,W.y,W.z,$?.005:.009,.002,$?M:da);const U=new ht,N=Math.round(($?16:24)*P);for(let Q=0;Q<N;Q++){U.lerpVectors(_,W,.09+.91*(Q+1)/N);const B=$?g(Nn,.22,1.44):g(Nn,1.32,2.68),H=$?g(Nn,.031,.068):g(Nn,.075,.148),O=ce(Nn,1).multiplyScalar(g(Nn,.54,1.26));$?O.multiply(new y0(1.74,1.11,1.44)):O.multiply(new y0(1.48,1.23,1.06)),k0($?u:h,U.x,U.y,U.z,B,2.4*Q,Nn()*6.28,H,O)}};for(let _=0;_<28;_++){const W=-1.53+_*.112,$=Bn(1.15,W,.115),U=Bn(g(Ps,1.1,1.19),W,g(Ps,.19,.28));I($.x,$.y,$.z,U.x,U.y,U.z,.014,.009);for(let N=0;N<6;N++){const Q=Bn(g(Ps,1.01,1.3),W+g(Ps,-.096,.096),g(Ps,.34,.43)+.027*Math.cos(_*.45));F1(U,Q,!0)}}const pa=_=>Et(_.map(([W,$,U,N])=>{const Q=Bn(W,$,U),[B,H]=U0(M0,Q.x,Q.z);return[B,H,U,N]}),da),ml=[pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Za=Zt(21972799);for(const[_,W]of ml.entries()){const $=_===0?11:31;for(let U=0;U<$;U++){const N=W.getPointAt((_===0?.59:.38)+(_===0?.41:.62)*U/($-1)),[Q,B]=U0(f0,N.x,N.z),H=Bn(g(Ps,1.38,1.66),B+g(Ps,-.13,.13),N.y+g(Ps,-.33,.26));F1(N,H,!1);const O=N.clone().lerp(H,.64);F1(O,Bn(Q-.0101*B-.12,B+g(Ps,-.16,.16),H.y+.14),!1);const V=2+Math.floor(4*Za());for(let ct=0;ct<V;ct++){const rt=N.clone().lerp(H,g(Za,.22,.98)),tt=Bn(g(Za,1.26,1.62),B+g(Za,-.12,.12),rt.y+g(Za,-.23,.09));F1(rt,tt,!1)}}}{const _=M1.walls.find(Z=>Z.id===mn.sign.wall),[W,$]=_.points,U=_e(W,[$[0]-W[0],$[1]-W[1]]),N=(Z,et,Y)=>{const[J,st]=pt(U,Z,-_.thickness/2-Y);return new ht(J,et,st)},Q=Zt(23422286),B=Zt(22862342),H=(Z,et,Y,J,st)=>{I(Z.x,Z.y,Z.z,et.x,et.y,et.z,Y,J);const ft=new ht;for(let xt=0;xt<Math.round(st*P);xt++){ft.lerpVectors(Z,et,Q());const wt=ce(Q,1).multiplyScalar(g(Q,.85,1.72));k0(h,ft.x,ft.y,ft.z,g(Q,.44,2.62),xt*2.4,g(Q,-.8,.8),g(Q,.041,.083),wt)}},O=N(1.76,.064,.29),V=N(1.65,.52,.139),ct=N(1.71,.93,.115),rt=N(1.44,1.34,.136);H(O,V,.026,.019,8),H(V,ct,.019,.014,16),H(ct,rt,.014,.009,25);const tt=[[rt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[rt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ct,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[V,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[Z,et]of tt){let Y=Z;for(const[J,[st,ft]]of et.entries()){const xt=N(st,ft,g(Q,.11,.195));H(Y,xt,.009-.0014*J,.006-.001*J,J===0?19:10);const wt=N(st+.04,ft+g(Q,-.07,.054),g(Q,.2,.26));H(xt,wt,.003,.001,12);const zt=ft>1?5:3;for(let mt=0;mt<zt;mt++){const ut=Y.clone().lerp(xt,(mt+.5)/zt),[vt]=U0(U,ut.x,ut.z),bt=N(vt+g(B,-.035,.075),Math.min(1.51,ut.y+g(B,-.108,.072)),g(B,.206,.312));H(ut,bt,.003,.001,29)}Y=xt}}for(let Z=0;Z<52;Z++){const et=N(g(Q,1.42,1.95),.07,g(Q,.255,.36)),Y=N(g(Q,1.16,2.17),g(Q,.24,.56),g(Q,.15,.56));H(et,Y,.007,.002,23)}}{const _=Zt(228719),W=Zt(228759),$=new Is(1,2),U=$.getAttribute("position"),N=Z=>Math.sign(Z)*Math.pow(Math.abs(Z),.65);for(let Z=0;Z<U.count;Z++){const et=N(U.getX(Z)),Y=N(U.getY(Z)),J=N(U.getZ(Z)),[st,ft]=pt(Rt,-1.014+.29*et,-.952+.052*J),xt=.348-.045*et+.014*Math.sin(7*et+3*J);U.setXYZ(Z,st,.052+(.5+.5*Y)*(xt-.052),ft)}$.computeVertexNormals(),p.push($);for(const[Z,et]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let Y=0;Y<9;Y++){const[J,st]=pt(Rt,Z+g(_,-.021,.021),g(_,-.974,-.935)),ft=Y%3-1,[xt,wt]=pt(Rt,Z+g(_,-.038,.043),-.948+ft*.047+g(_,-.013,.013)),zt=et+g(_,-.032,.023)-.022*Math.abs(ft);I(J,0,st,xt,zt,wt,.003,.001);for(let mt=0;mt<3;mt++)k0(h,xt,zt,wt,g(_,.46,1.37),Y*1.84+mt*2.14,g(_,-.49,.49),g(_,.029,.048),ce(_,2))}const Q=new ws,B=new ht,H=new ht,O=new ht,V=new ht,ct=new ht,rt=new go,tt=Zt(228764);for(let Z=0;Z<U.count;Z+=3){Q.setFromAttributeAndIndices(U,Z,Z+1,Z+2).getNormal(H);const et=-H.x*Rt.cx-H.z*Rt.cz,Y=H.x*Rt.ax+H.z*Rt.az,J=Math.max(.09,et,-Y,.87*H.y),st=Math.floor(5400*Math.sqrt(P)*Q.getArea()*J+W());for(let ft=0;ft<st;ft++){B.lerpVectors(Q.a,Q.b,W()).lerp(Q.c,1-Math.sqrt(W()));const xt=B.y<.177;if(xt&&(B.y<.074||et<.15))continue;const wt=xt?tt:W;O.set(0,1,0),Math.abs(H.y)>.95&&O.set(1,0,0),O.cross(H).normalize().applyAxisAngle(H,wt()*6.28).addScaledVector(H,g(wt,.29,.96)).normalize(),V.crossVectors(O,H).normalize().applyAxisAngle(O,g(wt,-.64,.64)),rt.makeBasis(V,O,ct.crossVectors(V,O));const[zt,mt]=U0(Rt,B.x,B.z),ut=Math.min(g(wt,.037,.059),.88*(zt+1.356),.88*(-.818-mt)),vt=ce(wt,2).multiplyScalar(g(wt,.65,1.31)+.48*re.smoothstep(B.y,.21,.39));vt.r*=1.23,vt.b*=.63,h.add(rt.scale(ct.setScalar(ut)).setPosition(B),vt)}}}{const _=Zt(23582367),W=Zt(21962245),$=(et,Y,J)=>{const[st,ft]=pt(Rt,et,Y);return new ht(st,J,ft)},U=et=>{Et(et.map(([ft,xt,wt,zt])=>{const[mt,ut]=U0(M0,...pt(Rt,ft,xt));return[mt,ut,wt,zt]}),da);const[Y,J,st]=et[et.length-1];return $(Y,J,st)},N=(et,Y,J,st)=>I(et.x,et.y,et.z,Y.x,Y.y,Y.z,J,st,da);U([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=U([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=U([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),H=U([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),O=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[H,-1.13,1.09,3.22],[H,-1.39,.82,3.435],[H,-1.63,.51,3.43],[H,-1.71,1.1,3.16],[H,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[H,-1.66,.69,3.2],[B,-1.99,.59,3.3]],V=new ht;for(const[et,Y,J,st]of O){const ft=$(Y,J,st);N(et,ft,g(_,.009,.015),.006);for(let xt=0;xt<12;xt++){const wt=xt*2.4+g(_,-.44,.44),zt=g(_,.072,.213),mt=et.clone().lerp(ft,g(_,.26,.98)),ut=st+g(_,-.12,.186),vt=Math.max(Math.min(ut,mt.y)<2.98?.444:.22,J+zt*Math.cos(wt)),bt=$(Y+zt*Math.sin(wt),vt,ut);N(mt,bt,.004,.002);const Pt=re.smoothstep(ut,2.68,3.49),Ut=Math.round(42*P);for(let $t=0;$t<Ut;$t++){const Vt=Math.sqrt(($t+W())/Ut);V.lerpVectors(mt,bt,Vt);const Bt=Pt*Vt,u0=ce(W,W()<.39+.61*Bt?2:1).multiplyScalar(g(W,.73,1.48)+Bt*1.17);u0.r*=1.05+.51*Bt,k0(h,V.x,V.y,V.z,g(W,.38,2.65)-.29*Bt,wt+2.4*$t,W()*6.28,g(W,.05,.091),u0)}}}const ct=$(-1.64,.36,3.124),rt=$(-1.48,-.05,3.018),tt=$(-1.454,-.247,2.862);N(H,ct,.014,.011),N(ct,rt,.011,.009),N(rt,tt,.009,.008);const Z=Zt(21962248);for(const[et,Y,J,st]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ft=$(et,Y,J);N(tt,ft,.007,.004);for(let xt=0;xt<7;xt++){const wt=2.4*xt,zt=tt.clone().lerp(ft,g(Z,.31,.98)),mt=$(et+st*Math.cos(wt),Y+.038*Math.sin(wt),J+g(Z,-.107,.073));N(zt,mt,.003,.0015);const ut=Math.round(34*P);for(let vt=0;vt<ut;vt++){V.lerpVectors(zt,mt,Math.sqrt((vt+Z())/ut));const bt=ce(Z,Z()<.39?2:1).multiplyScalar(g(Z,.73,1.48));k0(h,V.x,V.y,V.z,g(Z,.87,2.73),wt+vt*2.4,Z()*6.28,g(Z,.043,.079),bt)}}}}{const _=Zt(21962287),W=Zt(22872197),$=(tt,Z,et)=>{const[Y,J]=pt(Rt,tt,-et);return new ht(Y,Z,J)},U=(tt,Z,et,Y)=>I(tt.x,tt.y,tt.z,Z.x,Z.y,Z.z,et,Y),N=$(1.13,.31,.34),Q=$(1.19,1.39,.27),B=$(1.04,1.67,.236),H=$(.82,2.08,.268);U(N,Q,.032,.022),U(Q,B,.022,.016),U(B,H,.016,.011);const O=[[H,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[H,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[H,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[H,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[tt,Z]of O){let et=tt;for(const[Y,[J,st]]of Z.entries()){const ft=$(J,st,g(_,.295,.359));U(et,ft,.011-.0015*Y,.009-.0014*Y);const xt=st>2.3?10:4;for(let wt=0;wt<xt;wt++){const zt=et.clone().lerp(ft,(wt+.5)/xt),mt=$(J+g(_,-.018,.098),st+g(_,Math.abs(J)<.46?-.01:-.075,.132),g(_,.326,.459));U(zt,mt,.004,.0018);const ut=new ht;for(let bt=0;bt<Math.round(9*P);bt++)ut.lerpVectors(zt,mt,W()),k0(h,ut.x,ut.y,ut.z,g(W,.42,2.41),bt*2.4,W()*6.28,g(W,.048,.103),ce(W,1));if(wt%4===0)continue;const vt=rs(W);for(let bt=0;bt<Math.round(13*P);bt++)ut.lerpVectors(zt,mt,g(W,.42,1)),k0(m,ut.x,ut.y,ut.z,W()*6,W()*6,W()*6,g(W,.027,.059),vt.clone().multiplyScalar(g(W,.65,1.34)))}et=ft}}const V=Zt(228741),ct=Zt(219641),rt=[[H,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[H,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[H,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[H,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[H,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[tt,Z]of rt){let et=tt;for(const[Y,J]of Z){const st=$(Y,J,g(V,.355,.452));U(et,st,et===tt?.016:.01,.007);for(let ft=0;ft<8;ft++){const xt=et.clone().lerp(st,(ft+.5)/8),[wt]=U0(Rt,xt.x,xt.z),zt=g(V,-.132,.205),mt=$(wt+g(V,-.094,.094),Math.max(Math.abs(wt)<.6?2.56:0,xt.y+zt),g(V,.367,.592));U(xt,mt,.004,.0015);const ut=new ht;for(let vt=0;vt<Math.round(24*P);vt++)ut.lerpVectors(xt,mt,ct()),k0(h,ut.x,ut.y,ut.z,g(ct,.32,2.7),vt*2.4,ct()*6,g(ct,.046,.091),ce(ct).multiplyScalar(g(ct,.86,1.72)));if(V()<.17)for(let vt=0;vt<6;vt++)ut.lerpVectors(xt,mt,g(ct,.7,1)),k0(m,ut.x,ut.y,ut.z,ct()*6,ct()*6,ct()*6,g(ct,.026,.051),rs(ct))}et=st}}}{const _=Zt(22872196),W=new Is(1,7),$=W.getAttribute("position"),U=Y=>Math.sign(Y)*Math.pow(Math.abs(Y),.58);for(let Y=0;Y<$.count;Y++){const J=$.getX(Y),st=$.getY(Y),ft=$.getZ(Y),xt=.014*Math.sin(13*J+9*ft+8*st),wt=U(st),zt=.068*Math.sin(5*J+1.7*ft)+.044*Math.cos(8*ft-3*J),mt=.86+.545*wt+(.5+.5*wt)*zt,ut=re.smoothstep(wt,-.96,-.08),vt=re.smoothstep(mt,.427,.62),bt=vt*re.smoothstep(J,-.14,.75),Pt=1.145+.125*ut+U(J)*(.47+.111*ut+xt-.055*wt*wt)+bt*(.269-.062*wt+.026*Math.cos(8*ft+4*st)),Ut=-.56-.04*ut+U(ft)*(.291+.024*ut+xt-.052*wt*wt)-vt*(.042+.029*Math.max(0,-ft))-.026*bt,[$t,Vt]=pt(Rt,Pt,Ut);$.setXYZ(Y,$t,mt,Vt)}W.computeVertexNormals(),p.push(W);const N=new ht,Q=new ht,B=Y=>{const J=3*Math.floor(Y()*$.count/3);N.fromBufferAttribute($,J).lerp(Q.fromBufferAttribute($,J+1),Y()),N.lerp(Q.fromBufferAttribute($,J+2),1-Math.sqrt(Y()))};for(let Y=0;Y<Math.round(4900*P);Y++){if(B(_),N.y<.522)continue;const J=re.smoothstep(N.y,.34,1.4),st=ce(_,2).multiplyScalar(g(_,.75,1.46)+J*.69);k0(h,N.x,N.y,N.z,g(_,.12,2.36),Y*2.4,_()*6.28,g(_,.052,.082),st)}const H=Zt(22872143),O=Zt(21962328);for(let Y=0;Y<38;Y++){const J=.783+.835*(Y+H())/38,st=.303*re.smoothstep(J,1.4,1.61),ft=.815+.0635*Math.floor(Y/3),xt=-.81-.079*(ft-.775),[wt,zt]=pt(Rt,ft,xt),[mt,ut]=pt(Rt,ft+.018*Math.sin(31*ft),xt-.019),vt=.453+.012*Math.sin(22*ft);Y%3===0&&I(wt,.349,zt,mt,vt,ut,.009,.006);const bt=J+st+g(H,-.07,.117),[Pt,Ut]=pt(Rt,bt,g(H,-.968,-.922)),$t=g(H,.524,.736),Vt=-1.04-.18*re.smoothstep(J,.82,1.58)+.265*re.smoothstep(J+st,1.4,1.54),[Bt,u0]=pt(Rt,J+st+g(O,-.055,.05),Vt+g(O,.008,.083)),i0=g(O,.465,.505);I(mt,vt,ut,Bt,i0,u0,.004,.003),I(Bt,i0,u0,Pt,$t,Ut,.003,.002);for(let L0=0;L0<Math.round(37*P);L0++){const ee=H(),A0=ce(H,H()<.44?2:0).multiplyScalar(g(H,.82,1.51)),x0=ee<.43?ee/.43:(1-ee)/.57,j0=i0+x0*((ee<.43?vt:$t)-i0);k0(u,Bt+x0*((ee<.43?mt:Pt)-Bt),j0,u0+x0*((ee<.43?ut:Ut)-u0),g(H,.31,2.24),L0*2.4,H()*6,Math.min(.82*(j0-.425),g(H,.043,.079)),A0)}}const V=Zt(25402196),ct=Zt(21962286);for(let Y=0;Y<340;Y++){B(ct);const[J,st]=U0(Rt,N.x,N.z);if(N.y<.76||J>.89||st>-.51)continue;const[ft,xt]=pt(Rt,Math.max(.592,J-g(ct,.08,.175)),st-.066),wt=N.y+g(ct,-.018,.131);I(N.x,N.y,N.z,ft,wt,xt,.005,.002);for(let zt=0;zt<Math.round(15*P);zt++){const mt=ct();k0(u,N.x+(ft-N.x)*mt,N.y+(wt-N.y)*mt,N.z+(xt-N.z)*mt,g(ct,.27,2.1),zt*2.4,ct()*6,g(ct,.045,.073),ce(ct,2))}if(Y%2)for(let zt=0;zt<5;zt++)k0(u,ft,wt,xt,ct()*6,zt*2.4,ct()*6,g(ct,.023,.045),ce(V,2))}const rt=Zt(21962327);for(let Y=0;Y<192;Y++){B(rt);const[J,st]=U0(Rt,N.x,N.z);if(N.y<.55||st>-.77&&N.y<1.25)continue;const[ft,xt]=pt(Rt,J+g(rt,-.024,.024),Math.max(-1.023,st-(st<-.77?.044:.016))),wt=N.y+g(rt,.012,.061);I(N.x,N.y,N.z,ft,wt,xt,.004,.002);const zt=3+Math.floor(rt()*4),mt=st<-.83&&J>.89&&wt>.77&&wt<1.24&&(J>1.58||Y%2===0),ut=Math.abs(J-.85)<.035&&wt>1.3&&wt<1.4&&st>-.86&&st<-.68||Math.abs(J-1.71)<.08&&wt>1.37&&st>-.8&&st<-.71;for(let vt=0;vt<zt;vt++){const bt=g(rt,.68,1.25),Pt=mt?new y0(.49*bt,.63*bt,.99*bt):ce(V,2).multiplyScalar(bt);ut&&Pt.setRGB(.42*bt,.56*bt,.95*bt),k0(mt?d:u,ft,wt,xt,g(rt,.15,2.45),vt*2.4+Y,rt()*6.28,g(rt,.021,.044),Pt)}}const tt=Zt(22872146),Z=new Vl,et=new ws;Z.direction.set(Rt.cx,0,Rt.cz);for(const[Y,J]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[st,ft]=pt(Rt,Y+g(tt,-.036,.051),-1.12);Z.origin.set(st,J-.052,ft);let xt=1/0;for(let ut=0;ut<$.count;ut+=3)et.setFromAttributeAndIndices($,ut,ut+1,ut+2),Z.intersectTriangle(et.a,et.b,et.c,!1,Q)&&(xt=Math.min(xt,Q.distanceTo(Z.origin)));if(!Number.isFinite(xt))continue;Z.at(xt,N);const[wt,zt]=pt(Rt,Y,g(tt,-1.026,-1.011));I(N.x,N.y,N.z,wt,J,zt,.0038,.002);for(let ut=0;ut<8;ut++){const vt=(ut+tt())*.096,bt=ce(tt,2).multiplyScalar(g(tt,.83,1.38));k0(u,N.x+vt*(wt-N.x),N.y+vt*(J-N.y),N.z+vt*(zt-N.z),g(tt,.33,2.18),ut*2.4,tt()*6,g(tt,.029,.046),bt)}const mt=4+Math.floor(4*tt());for(let ut=0;ut<mt;ut++){const vt=2.4*ut,bt=.025*Math.sqrt(ut/mt),[Pt,Ut]=pt(Rt,Y+bt*Math.cos(vt),-1.036),$t=J+bt*Math.sin(vt);I(wt,J,zt,Pt,$t,Ut,.0016,.001);const Vt=g(tt,.89,1.38);k0(d,Pt,$t,Ut,g(tt,.69,1.84),g(tt,-.43,1.44),vt,g(tt,.016,.027),new y0(.46*Vt,.61*Vt,1.04*Vt))}}}const si=new Is(1,4);{const _=Rt,W=Zt(21962287),$=Zt(2287591),U=si,N=U.getAttribute("position"),Q=Y=>Math.sign(Y)*Math.pow(Math.abs(Y),.66);for(let Y=0;Y<N.count;Y++){const J=N.getX(Y),st=N.getY(Y),ft=N.getZ(Y),xt=.018*Math.sin(7*J+9*ft+5*st),wt=1-.24*re.smoothstep(st,-.36,.91),[zt,mt]=pt(_,-1-.035*st+Q(J)*(.251+xt)*wt,-.43+Q(ft)*(.134+xt)*wt);N.setXYZ(Y,zt,.815+Q(st)*(.462+xt)-.044*J+.028*ft,mt)}U.computeVertexNormals(),p.push(U);const B=U.getAttribute("normal"),H=new ht,O=new ht,V=new ht,ct=new ht,rt=new ht,tt=new ht,Z=new go,et=new ws;for(let Y=0;Y<N.count;Y+=3){et.setFromAttributeAndIndices(N,Y,Y+1,Y+2),V.fromBufferAttribute(B,Y);const J=-V.x*_.cx-V.z*_.cz,st=.18+.82*re.smoothstep(J,-.45,.68),ft=Math.floor(et.getArea()*st*2950*Math.sqrt(P)+W());for(let xt=0;xt<ft;xt++){if(H.lerpVectors(et.a,et.b,W()).lerp(et.c,1-Math.sqrt(W())),H.y<.458)continue;ct.set(0,1,0),Math.abs(V.y)>.94&&ct.set(1,0,0),ct.cross(V).normalize().applyAxisAngle(V,W()*Math.PI);const wt=re.smoothstep(H.y+g(W,-.108,.108),.68,1.32),zt=re.smoothstep(.55*V.y+.36*J+g($,-.42,.42),-.25,.93),mt=ce(W,2).multiplyScalar(g(W,.58,1.12)+.72*zt+.19*wt);mt.r*=1.08+.34*zt,mt.b*=.61,H.y>1.17&&W()<.1&&mt.setRGB(.37,.13,.036);for(const ut of[-1,1]){rt.copy(ct).multiplyScalar(ut).applyAxisAngle(V,g($,-.51,.51)).addScaledVector(V,g(W,.26,1.08)),rt.y+=g(W,-.27,.31)+.54*wt,rt.normalize(),tt.crossVectors(rt,V).normalize().applyAxisAngle(rt,g(W,-.78,.78)),Z.makeBasis(tt,rt,O.crossVectors(tt,rt));const vt=g(W,.03,.051+.007*wt)*(.93+.18*zt)*re.smoothstep(H.y,.39,.49);Z.scale(O.set(vt*g($,.68,1.05),vt,vt)).setPosition(H),u.add(Z,mt.clone().multiplyScalar(g(W,.64,1.26)))}}}}if(lt){const _=lt.getAttribute("position"),W=new ht,$=new ht,U=new ws,N=new ht,Q=new ht,B=new ht,H=new go,O=Zt(246422651);for(let V=0;V<_.count;V+=3){U.setFromAttributeAndIndices(_,V,V+1,V+2).getNormal($);const ct=$.x*pe.cx+$.z*pe.cz,rt=$.x*pe.ax+$.z*pe.az,tt=Math.floor(2380*Math.sqrt(P)*U.getArea()*Math.max(rt,ct,$.y,0)+O());for(let Z=0;Z<tt;Z++){W.lerpVectors(U.a,U.b,O()).lerp(U.c,1-Math.sqrt(O()));const[et,Y]=U0(pe,W.x,W.z);if(W.y<.164||Y<-1.666||et<-3.627)continue;const J=ce(O,2).multiplyScalar(g(O,1.05,1.84)+.39*Math.max(0,$.y));J.r*=1.23,J.b*=.78,N.set(0,1,0),Math.abs($.y)>.94&&N.set(1,0,0),N.cross($).normalize().applyAxisAngle($,O()*6.28).addScaledVector($,g(O,.25,.98)).normalize(),Q.crossVectors(N,$).normalize().applyAxisAngle(N,g(O,-.63,.63)),H.makeBasis(Q,N,B.crossVectors(Q,N));const st=Math.min(g(O,.059,.094),.88*(-Y-.944));u.add(H.scale(B.set(1.18*st,st,st)).setPosition(W),J)}}}{const _=si.getAttribute("position"),W=Zt(23272287),$=new ws,U=new ht,N=new ht,Q=new ht,B=new ht,H=new ht,O=new go;for(let V=0;V<_.count;V+=3){if($.setFromAttributeAndIndices(_,V,V+1,V+2).getNormal(N),Math.min($.a.y,$.b.y,$.c.y)>.52)continue;const ct=Math.floor(5100*Math.sqrt(P)*$.getArea()+W());for(let rt=0;rt<ct;rt++){if(U.lerpVectors($.a,$.b,W()).lerp($.c,1-Math.sqrt(W())),U.y<.405||U.y>.52)continue;const[tt,Z]=U0(Rt,U.x,U.z);if(Z>-.35)continue;const et=Math.min(g(W,.049,.086),.78*(U.y-.388),.8*Math.min(tt+1.37,-.63-tt,Z+.67,-.19-Z));if(et<.015)continue;const Y=ce(W,2).multiplyScalar(g(W,.95,1.65));Y.r*=1.23,Y.b*=.65,Q.set(0,1,0).cross(N).normalize().applyAxisAngle(N,W()*6.28).addScaledVector(N,g(W,.33,1.26)),Q.y+=.41,Q.normalize(),B.crossVectors(Q,N).normalize().applyAxisAngle(Q,g(W,-.61,.61)),O.makeBasis(B,Q,H.crossVectors(B,Q)),u.add(O.scale(H.set(et*1.12,et,et)).setPosition(U),Y)}}}if(h0){const _=M1.walls.find(rt=>rt.id===mn.sign.wall),[W,$]=_.points,U=_e(W,[$[0]-W[0],$[1]-W[1]]),N=_.height+.065,Q=(rt,tt,Z)=>{const[et,Y]=pt(U,rt,tt);return new ht(et,N+Z,Y)},B=(rt,tt,Z,et)=>I(rt.x,rt.y,rt.z,tt.x,tt.y,tt.z,Z,et),H=Q(.74,.34,.166);B(h0,H,.047,.029);const O=Zt(23282464),V=Zt(24642540),ct=new ht;for(let rt=0;rt<8;rt++){const tt=.448+.134*rt,Z=.108+.111*Math.sin(rt*.44)+g(O,-.043,.041),et=Q(tt,g(O,.043,.147),Z);B(H,et,.016,.007);for(let Y=0;Y<10;Y++){const J=Y*2.4+g(O,-.52,.52),st=g(O,-.11,.191),ft=Q(tt+.118*Math.sin(J),-.066+.137*Math.cos(J),Math.max(.089,Z+st));B(et,ft,.004,.0018);const xt=st>.058&&O()<.21,wt=Math.round(15*P);for(let zt=0;zt<wt;zt++){const mt=Math.sqrt((zt+V())/wt);ct.lerpVectors(et,ft,mt);const ut=ce(V,2).multiplyScalar(g(V,.75,1.49)*(.74+.53*mt));ut.r*=1.48,xt&&mt>.82&&ut.setRGB(.43,.083,.035);const vt=Math.min(.84*(ct.y-N),g(V,.061,.1)*Math.sqrt(.5/P));k0(u,ct.x,ct.y,ct.z,g(V,.29,2.22),J+2.4*zt,g(V,-.9,.9),vt,ut)}}}}{const _=Zt(29742363),W=Zt(22012972),$=(J,st,ft)=>{const[xt,wt]=pt(D0,J,st);return new ht(xt,ft,wt)},U=(J,st)=>J+st>2.45&&J-st<4.27||J+st>6.31&&J-st<8.11,N=new ht,Q=Math.round(6+7*P);for(const J of yc){const st=J>6?.713:J<3?.69:.644;for(const ft of[-.3,0,.3]){const xt=J+ft,wt=U(xt,.32)?.968:1.015,zt=$(xt,wt,.316),mt=$(xt,wt,g(_,.363,.384)),ut=$(xt+g(_,-.033,.033),wt,g(_,.495,.527));I(zt.x,zt.y,zt.z,mt.x,mt.y,mt.z,.015,.012),I(mt.x,mt.y,mt.z,ut.x,ut.y,ut.z,.012,.007);const vt=g(_,.83,1.27),bt=st+g(_,-.018,.023)+(xt>7.59?.084:0);for(const[Pt,Ut,$t]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[bt,.975,2]]){const Vt=Pt<.48?mt:ut;for(const Bt of[-.154,-.052,.052,.154]){const u0=xt+Bt+g(_,-.022,.022),i0=$(u0,Ut+g(_,-.014,.014),Pt+g(_,-1,1)*($t?.031:.008));I(Vt.x,Vt.y,Vt.z,i0.x,i0.y,i0.z,.0045,.0017);const L0=W()*Math.PI*2;for(let ee=0;ee<Q;ee++){N.lerpVectors(Vt,i0,g(W,.59,1));const[A0,x0]=U0(D0,N.x,N.z),q0=U(A0,.17)?Ut>1.1?.498-N.y:1.111-x0:1.34-x0,F0=.89*Math.min(x0-.797,q0),O0=g(W,.095,.133)*Math.pow(.5/P,.27),ue=ce(W,2).multiplyScalar(vt*(.77+.21*$t)*g(W,.78,1.33));ue.r*=1.27;const Y0=$t?g(W,.61,1.98)-.14*$t:g(W,.62,1.69);k0(u,N.x,N.y,N.z,Y0,L0+ee*2.4,g(W,-.44,.44),Math.min(O0,F0,(N.y-.322)*($t?2.35:4.45)),ue)}}}}}const B=(J,st,ft,xt,wt)=>{const zt=$(st,ft,xt);return I(J.x,J.y,J.z,zt.x,zt.y,zt.z,wt,wt*.72),zt},H=Zt(31722974),O=Zt(31712363),V=(J,st,ft,xt,wt)=>{const zt=B(J,st,ft,xt,.014);for(let mt=0;mt<10;mt++){const ut=J.clone().lerp(zt,g(H,.44,1)),[vt,bt]=U0(D0,ut.x,ut.z),Pt=mt*2.4+g(H,-.4,.4),Ut=B(ut,vt+Math.cos(Pt)*wt,re.clamp(bt+Math.sin(Pt)*.096,.948,U(vt,.32)?.961:1.159),ut.y+g(H,-.09,.155),.004),$t=Ut.y>1.41&&O()<.33,Vt=g(O,.109,.151)*($t?.82:1),Bt=g(O,.69,1.22),u0=7+Math.round(2*P);for(let i0=0;i0<u0;i0++){const L0=Pt+(i0+g(O,-.17,.17))*Math.PI*2/u0,ee=$t?ce(O,2).multiplyScalar(1.63):new y0(.039,.095,.058);ee.multiplyScalar(Bt*g(O,.78,1.25));const A0=g(O,1.05,2.07)-($t?.54:0);k0(v,Ut.x,Ut.y,Ut.z,A0,L0,g(O,-.19,.19),Vt*g(O,.81,1),ee)}}},ct=B($(5.773,1.144,.316),5.773,1.144,.64,.047),rt=B(ct,6.045,.942,.918,.037),tt=B(rt,5.893,1.104,1.18,.028),Z=B(tt,5.985,1.077,1.57,.022),et=B(rt,6.264,.96,1.21,.025),Y=B(et,6.372,.951,1.568,.019);V(ct,5.59,1.079,.844,.134),V(rt,5.648,1.04,.939,.121),V(tt,5.664,1.096,1.369,.134),V(Z,5.728,1.109,1.765,.134),V(Z,6.111,1.026,1.685,.143),V(Y,6.243,.954,1.831,.132),V(Y,6.521,.958,1.725,.135),V(et,6.495,.948,1.324,.127),V(et,6.124,1.022,1.323,.141)}g0();for(const _ of R0)_();const ni=(_,W)=>Math.hypot(_-8.34,W-1.78)-.28,Bc=(_,W)=>_-6.46-.75*Math.max(0,W-2.4);(()=>{const _=Zt(3170755),W=Zt(3170756),$=(O,V,ct)=>{const[rt,tt]=pt(D0,-O,V);return new ht(rt,ct,tt)},U=(O,V,ct)=>(I(O.x,O.y,O.z,V.x,V.y,V.z,ct,ct*.43),V),N=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],Q=Zt(3170180),B=Zt(3169075),H=new ht;for(const[O,V,ct]of N){const rt=V>2.2,tt=U($(O,V,-.009),$(O,V,ct*.21),.008),Z=_()*Math.PI*2,et=_()>.45,Y=(J,st)=>Math.min(st-1.185-.038*J,Bc(J,st)*.8,ni(J,st),3.36-st,8.78-J,rt?st-2.09:Math.hypot(7.28-J,Math.max(0,1.66-st))-.255);for(let J=0;J<12;J++){const st=Z+J*2.4,ft=g(B,.145,.224),xt=O+Math.cos(st)*ft,wt=V+Math.sin(st)*ft;if(Y(xt,wt)<.044)continue;const zt=U(tt,$(.38*O+.62*xt,.38*V+.62*wt,ct*g(B,.28,.56)),.005),mt=U(zt,$(xt,wt,g(B,.016,.082)),.003),ut=Math.ceil(12*Math.sqrt(P));for(let vt=0;vt<ut;vt++){H.lerpVectors(zt,mt,(vt+B())/ut);const[bt,Pt]=U0(D0,H.x,H.z),Ut=Math.min(.85*Y(-bt,Pt),H.y+.024,g(B,.072,.127));if(Ut<.023)continue;const $t=ce(B,2).multiplyScalar(g(B,.36,.73));$t.g*=.79,k0(v,H.x,H.y,H.z,g(B,.75,2.61),st+vt*2.4,B()-.5,Ut,$t)}}for(let J=0;J<10;J++){const st=Z+J*2.4,ft=O<7&&V<1.68&&J%3===1,xt=g(_,.128,.215)+(ft?.058:0),wt=O+xt*Math.cos(st),zt=Math.max(6.53,rt?wt:Math.min(ft?7.012:6.964,wt)),mt=Math.max(rt?2.17:1.221+.038*zt,V+xt*Math.sin(st));if(ni(zt,mt)<.087||Bc(zt,mt)<.095)continue;const ut=J%3!==0,vt=ct*g(_,ut?.84:.34,ut?1.09:.71)+(ut?.031:0),bt=U(tt,$(zt,mt,vt),.0036);for(let Pt=0;Pt<13;Pt++){H.lerpVectors(tt,bt,g(W,.19,ut?.93:.99));const[Ut,$t]=U0(D0,H.x,H.z),Vt=Math.min(Y(-Ut,$t),H.y);if(Vt<=.018)continue;const Bt=ce(W,1).multiplyScalar(g(W,.81,1.54));Bt.r*=1.61,Bt.g*=.81,Bt.b*=1.22,k0(v,H.x,H.y,H.z,g(W,.51,2.13),st+Pt*2.4,g(W,-.65,.65),Math.min(.86*Vt,g(W,.082,.143)),Bt)}if(W()<(ut?et?.97:.82:.45)){const Pt=(et?new y0(1.35,.238,1.34):new y0(.89,.104,.91)).multiplyScalar(g(W,.78,1.04)),Ut=g(W,.024,.037);k0(d,bt.x,bt.y,bt.z,g(W,.12,.66),st,g(W,-.46,.46),Ut,Pt.clone().multiplyScalar(.31));for(let $t=0;$t<4;$t++){const Vt=st+1.57*$t,Bt=Ut*.44,u0=re.smoothstep(Math.cos(Vt+3*zt-2*mt),.12,.92),i0=Pt.clone().lerp(new y0(1.92,.94,1.72),.86*u0);k0(d,bt.x+Bt*Math.sin(Vt),bt.y+.011,bt.z+Bt*Math.cos(Vt),g(Q,.41,1.19),Vt,.25,Ut*.66,i0.multiplyScalar(g(Q,.76,1.35)))}(ft||J%4===1)&&Q()>.29&&(H.lerpVectors(tt,bt,g(Q,.68,.83)),k0(d,H.x,H.y,H.z,g(Q,.21,.73),st,.35,g(Q,.022,.034),Pt.clone().multiplyScalar(.68)))}}}})();{const _=Zt(31692207);for(const[W,$,U]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[N,Q]=pt(D0,-W,$);I(N,-.018,Q,N,.11,Q,.083,.062);for(let B=0;B<33;B++){const H=B/32,O=H*1.42+g(_,.12,.24),V=B*2.4,ct=D0.cx*Math.sin(V)+D0.cz*Math.cos(V),rt=-D0.ax*Math.sin(V)-D0.az*Math.cos(V),tt=Math.min(ct<0?($-2.13)/-ct:1,rt<.75*Math.max(ct,0)?Bc(W,$)/(.75*Math.max(ct,0)-rt):1),Z=Math.min(U*g(_,.81,1.06),tt*.81);js.set(O,V,g(_,-.24,.24),"YXZ"),bs.compose(is.set(N,.104-.06*H,Q),Bs.setFromEuler(js),Ts.set(Z*1.94,Z,Z));const et=new y0(.126,.227,.181).lerp(new y0(.095,.12,.048),H**3);f.add(bs,et.multiplyScalar(g(_,.68,1.34)))}}}{const _=Zt(220654),W=Zt(220454),$=(H,O,V)=>(I(H.x,H.y,H.z,O.x,O.y,O.z,V,V*.5),O),U=new ht,N=(H,O,V=!1,ct=1)=>{$(H,O,.004);const rt=W()*Math.PI*2,tt=Math.ceil(5*Math.sqrt(P));for(let Z=0;Z<tt;Z++){U.lerpVectors(H,O,(Z+.55)/tt);for(let et=0;et<3;et++){const Y=ce(W,2).multiplyScalar(ct*g(W,.86,1.48));Y.r*=1.18,k0(h,U.x,U.y,U.z,g(W,.51,1.83),rt+2.094*et+1.04*Z,g(W,-.54,.54),g(W,.075,.138),Y)}}if(V){const Z=new y0(.85,.046,.068);for(let et=0;et<4;et++)U.lerpVectors(H,O,1-.053*et),k0(d,U.x,U.y,U.z,g(W,.4,1.6),rt+2.4*et,.18,g(W,.023,.035),Z.clone().multiplyScalar(g(W,.81,1.25)))}},{inset:Q,height:B=.9}=J1;for(const H of J1.edges){const{len:O,point:V}=hn[H],ct=O-(H===2?.7:H===8?1.06:.18);for(let rt=H===4?.7:.25;rt<ct;rt+=g(_,.12,.28)){const[tt,Z]=V(rt,Q+g(_,-.16,.16)),et=new ht(tt,No+B-.17,Z),Y=H===6?O-rt:H===7?rt:2,J=.27+.73*re.smoothstep(Y,.17,.98),st=(H===2&&rt>.52?.26:.15)*_(),ft=$(et,et.clone().add(new ht(.03,(.16+st)*J,.01)),.009);for(let xt=0;xt<6;xt++){const wt=xt*2.4+rt,zt=xt%2===0,mt=zt?et.clone().lerp(ft,.26+.1*xt):ft,ut=mt.clone().add(new ht(.13*Math.cos(wt),(g(_,.04,.19)+(zt?.06:0))*J,.13*Math.sin(wt)));N(mt,ut,!1,zt?.66:.93)}}}for(const H of Bo.shrubs){if(H.kind!=="oleander")continue;const[O,V]=H.at,ct=H.scale,rt=new ht(O,No-.02,V);for(let tt=0;tt<11;tt++){const Z=tt*2.4,et=ct*g(_,.06,.36),Y=$(rt,new ht(O+et*Math.cos(Z),No+ct*g(_,.89,1.33),V+et*Math.sin(Z)),.017);L(Y.x,Y.y,Y.z,.16*ct,1.15);for(let J=0;J<12;J++){const st=Z+J*2.4,ft=ct*g(_,.09,.27),xt=Y.clone().add(new ht(ft*Math.cos(st),ct*g(_,.05,.3),ft*Math.sin(st)));N(Y,xt,_()<.14)}}}for(const H of[2,4]){const{point:O,len:V}=hn[H],ct=Zt(220600+H),rt=(tt,Z,et)=>{const[Y,J]=O(H===2?V-tt:tt,Q+Z);return new ht(Y,No+et,J)};for(let tt=0;tt<15;tt++){const Z=tt*2.4,et=.2+.046*tt,Y=$(rt(.62,0,et-.09),rt(.5,.14*Math.sin(Z),et+.052),.008);for(let J=0;J<6;J++){const st=et+g(ct,.08,.23);N(Y,rt(g(ct,.43,.55),g(ct,-.21,.21),st))}}}}{const _=Zt(22060409),W=Zt(22060410),$=(mt,ut,vt,bt)=>{const[Pt,Ut]=hn[mt].point(ut,vt);return new ht(Pt,No+bt,Ut)},U=(mt,ut,vt)=>(I(mt.x,mt.y,mt.z,ut.x,ut.y,ut.z,vt,vt*.65),ut),N=new y0(.75,.031,.038),Q=new y0(.51,.57,.96),B=(mt,ut,vt,bt,Pt)=>{U(mt,ut,.0045);const Ut=Math.ceil(5*Math.sqrt(P)),$t=new ht,Vt=ce(W,W()<.55?2:1).multiplyScalar(g(W,.79,1.46));Vt.r*=1.31,Vt.g*=.77;for(let Bt=0;Bt<Ut;Bt++){$t.lerpVectors(mt,ut,(Bt+.7)/Ut);for(const u0 of[-1,1])k0(u,$t.x,$t.y,$t.z,bt+g(W,-.46,.46),vt+u0*g(W,.31,1.22),g(W,-.55,.55),g(W,.068,.099),Vt.clone().multiplyScalar(g(W,.83,1.32)));Pt&&Bt>=Ut-3&&k0(d,$t.x,$t.y,$t.z,g(W,.64,1.66),vt+g(W,-1.3,1.3),Bt*1.4,g(W,.025,.046),Pt)}};for(const[mt,ut,vt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:bt,dz:Pt}=hn[mt],Ut=Math.atan2(-Pt,bt),$t=$(mt,ut,.43,g(_,.27,.51)),Vt=U($t,$(mt,ut,.075,g(_,.213,.285)),.011),Bt=g(_,-.074,.074),u0=U(Vt,$(mt,ut+Bt,-.104,.182),.008);for(const i0 of[-1,0,1]){const L0=ut+Bt+i0*g(_,.062,.126),ee=.06+vt+(i0===0?0:g(_,.015,.074));B(u0,$(mt,L0,-.15,ee),Ut+i0*.75,g(_,1.43,2.46)+(.075-vt)*4)}}const H=Bo.shrubs.find(mt=>mt.id==="np-terrace-oleander-1"),[O,V]=H.at,ct=Zt(22061125),rt=new ht(O,No-.02,V);for(let mt=0;mt<11;mt++){const ut=mt*2.4,vt=g(ct,.1,.355),bt=g(ct,1.31,1.87),Pt=(Bt,u0)=>new ht(O+Bt*Math.cos(ut),No+u0,V+Bt*Math.sin(ut)),Ut=U(rt,Pt(vt*.45,.79),.023),$t=U(Ut,Pt(vt,bt-.3),.015),Vt=U($t,Pt(vt*.91,bt),.009);for(let Bt=0;Bt<12;Bt++){const u0=$t.clone().lerp(Vt,Bt/11),i0=ut+Bt*2.4,L0=g(ct,.1,.207),ee=u0.clone().add(new ht(L0*Math.cos(i0),g(ct,.033,.208),L0*Math.sin(i0)));B(u0,ee,Math.PI/2-i0,g(ct,.46,1.53),Bt>5&&ct()<.26?N:void 0)}}const tt=hn[16],Z=Math.atan2(tt.dz,-tt.dx),et=(mt,ut,vt=.32)=>$(16,tt.len+mt,vt,ut);let Y=et(.37,-.02);const J=Zt(22060438);for(let mt=1;mt<=11;mt++){const ut=1.91*(mt+g(J,-.23,.16))/11,vt=Y;Y=U(vt,et(.37+.063*Math.sin(mt*1.6),ut),.026-.0014*mt);for(let bt=0;bt<5;bt++){const Pt=(mt*5+bt)*2.4,Ut=g(J,.68,1),$t=vt.clone().lerp(Y,g(J,.08,.97)),Vt=.37+.215*Ut*Math.cos(Pt),Bt=.39+.133*Ut*Math.sin(Pt),u0=Math.min(1.95,$t.y-No+g(J,.06,.26)),i0=et(Vt,u0,Bt);B($t,i0,Z+Pt,.81);for(const L0 of[-1,1]){const ee=et(Vt+L0*g(J,.036,.084),Math.min(2.04,u0+g(J,-.075,.174)),Bt+g(J,-.035,.047));B(i0,ee,Z+Pt+L0*.83,g(J,.48,1.88),mt>3&&J()<.44?Q:void 0)}}}for(let mt=1;mt<=9;mt++){const ut=.37-.16*mt;Y=U(Y,et(ut,2.025+.024*Math.sin(mt)),.011);for(let vt=0;vt<5;vt++){const bt=et(ut+g(_,-.11,.08),g(_,1.78,2.04),g(_,.285,.47));B(Y,bt,Z+g(_,-1.51,1.51),2.16,_()<.24?Q:void 0)}}const st=Zt(22060960),ft=Zt(22060961),xt=et(.54,-.025,.59),wt=new y0(.93,.92,.92);for(const[mt,ut,vt,bt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Pt=U(xt,et(mt,ut,vt),.012+.018*bt);L(Pt.x,Pt.y,Pt.z,bt*.72,1.23);const Ut=g(st,-.087,.085);for(let $t=0;$t<17;$t++){const Vt=$t*2.4+ut*7,Bt=g(st,-.6,1),u0=bt*Math.sqrt(1-Bt*Bt)*g(st,1.04,1.38),i0=et(mt+u0*Math.cos(Vt)+Ut*Bt,ut+bt*Bt*1.38,vt+u0*Math.sin(Vt)),L0=ut>.36&&st()<(ut>1?.64:.29);if(B(Pt,i0,Z+Vt,g(st,.48,1.54),L0?st()<.35?wt:Q:void 0),L0&&Bt>-.35){const ee=i0.clone().sub(Pt).normalize(),A0=ft()<.42?4:2;for(let x0=0;x0<A0;x0++){const j0=Vt+x0*2.4,q0=i0.clone().addScaledVector(ee,g(ft,.024,.041));q0.x+=.021*Math.cos(j0),q0.z+=.021*Math.sin(j0),q0.y+=g(ft,-.012,.012),U(i0,q0,.0018),k0(d,q0.x,q0.y,q0.z,g(ft,.62,1.63),j0,g(ft,-.55,.55),g(ft,.028,.042),ft()<.49?wt:Q)}}}}const zt=Zt(22040670);for(const{joint:mt,side:ut,node:vt}of te){const bt=mt.y>3.81,Pt=mt.y<2.87,Ut=ut<0?.024:-.114,$t=U(mt,vt(Ut,mt.y+.063,.28),.013);if(bt||Pt){const Vt=U($t,vt(.16,mt.y+.034,.47),.009),Bt=bt?.134:.107;L(Vt.x,Vt.y,Vt.z,Bt,.92);for(let u0=0;u0<19;u0++){const i0=u0*2.4,L0=vt(.21+.162*Math.cos(i0),mt.y+g(zt,-.034,.144),.52+.172*Math.sin(i0));B(Vt,L0,i0,g(zt,.5,1.79))}}for(let Vt=0;Vt<12;Vt++){const Bt=g(zt,-.052,.207),u0=bt||Pt?g(zt,.064,.42):Ut+g(zt,-.032,.022),i0=vt(u0,mt.y+Bt,g(zt,.35,.62));U($t,i0,.005);const L0=Math.ceil(8*Math.sqrt(P)),ee=(bt||mt.y>3.46||Pt)&&zt()<(bt?.72:.28),A0=Vt*2.4;for(let x0=0;x0<L0;x0++){const j0=$t.clone().lerp(i0,(x0+.72)/L0);k0(u,j0.x,j0.y,j0.z,g(W,.48,1.91),A0+2.4*x0,g(W,-.63,.63),g(W,.058,.088),ce(W,1)),x0%2===0&&k0(u,j0.x,j0.y,j0.z,g(W,.9,2.19),A0+2.4*x0+Math.PI,g(W,-.55,.55),g(W,.059,.087),ce(W,2)),ee&&x0>=L0-3&&k0(m,j0.x,j0.y,j0.z,W()*6,A0+2.4*x0,W()*6,g(W,.04,.059),rs(W))}}}}const ai=new Do(He.geo,t.leaves),ci=new Do(He.geo,t.leaves),ri=new Do(Df(),t.bracts,!1),N1=new Do(new Is(1),t.bracts,!1),vl=(_,W,$,U)=>{const N=new en().setFromEuler(new l2(W,$,0,"YXZ")),Q=_.x*11+_.z*7,B=(H,O,V,ct,rt,tt,Z,et,Y)=>{is.set(O,V,ct).multiplyScalar(U).applyQuaternion(N).add(_),Bs.setFromAxisAngle(Ts.set(0,1,0),rt).premultiply(N),H.add(bs.compose(is,Bs,Ts.set(tt,Z,et).multiplyScalar(U)),Y)};B(d,0,.11,0,Q,.29,.2,.29,new y0(.187,.004,.018));for(let H=0;H<5;H++){const O=Q+H*Math.PI*2/5,V=Math.sin(3*O);B(ri,0,0,0,O,.953+.047*V,.95+.21*Math.cos(O),.98+.063*V,new y0(.8,.017,.032).multiplyScalar(.93+.21*V))}B(N1,0,.016,0,0,.143,.097,.143,new y0(.18,.003,.012)),B(N1,0,.397,0,0,.046,.47,.046,new y0(.97,.12,.043));for(let H=0;H<12;H++){const O=Q+H*2.4;B(N1,.053*Math.sin(O),.52+H*.021,.053*Math.cos(O),O,.042,.049,.055,H>9?new y0(1.26,.13,.034):new y0(1.42,.77,.088))}};for(const[_,W]of I1.entries()){const $=Zt(31692207+_),U=Zt(22073169+_),N=Zt(31691701+_),Q=new ht,B=new ht,H=new ht,O=W.map(([bt,Pt])=>new co(bt,Pt)),V=O.slice(1).map((bt,Pt)=>bt.clone().sub(O[Pt]).normalize()),ct=O.map((bt,Pt)=>{const Ut=V[Math.max(Pt-1,0)],$t=V[Math.min(Pt,V.length-1)],Vt=1/(1+Ut.dot($t));return new co(-Ut.y-$t.y,Ut.x+$t.x).multiplyScalar(Vt)}),rt=[{p:O[0],offset:ct[0],s:0}];let tt=0;for(let bt=0;bt<V.length;bt++){const Pt=O[bt].distanceTo(O[bt+1]),Ut=Math.ceil(Pt/.094);for(let $t=1;$t<=Ut;$t++)rt.push({p:O[bt].clone().lerp(O[bt+1],$t/Ut),offset:ct[bt].clone().lerp(ct[bt+1],$t/Ut),s:tt+Pt*$t/Ut});tt+=Pt}const Z=Zt(31690344+_),et=Array.from({length:Math.ceil(tt/.54)+2},()=>Z()),Y=rt.map(({s:bt})=>{const Pt=bt/.54,Ut=Math.floor(Pt),$t=re.lerp(et[Ut],et[Ut+1],re.smoothstep(Pt-Ut,0,1));return{open:$t,height:.491+$t**3*(_?.104:.152)+g(Z,-.014,.024),lean:g(Z,-.025,.025)}}),J=Zt(31690917+_),st=Zt(31690918+_),ft=(bt,Pt,Ut,$t)=>I(bt.x,bt.y,bt.z,Pt.x,Pt.y,Pt.z,Ut,$t,k);for(let bt=1;bt<rt.length;bt+=2+Math.floor(3*J())){const{p:Pt,offset:Ut,s:$t}=rt[bt],Vt=Ut.clone().normalize(),Bt=(x0,j0,q0)=>{const F0=re.clamp(x0,-$t-.038,tt-$t+.038);return new ht(Pt.x+F0*Vt.y+j0*Vt.x,q0,Pt.y-F0*Vt.x+j0*Vt.y)},u0=Bt(0,g(J,-.072,.072),.442),i0=Bt(g(J,-.057,.057),g(J,-.082,.082),g(J,.5,.6)),L0=g(J,.025,.041);ft(u0,i0,L0,L0*.84);const{open:ee,height:A0}=Y[bt];for(let x0=0;x0<5;x0++){const j0=x0*2.4+$t+g(J,-.52,.52),q0=Math.sin(j0),F0=Math.cos(j0),O0=Bt(q0*.146,F0*.138,g(J,.558,.711)),ue=Bt(q0*.251,F0*.164,g(J,.946,1.075));ft(i0,O0,L0*.53,.011),ft(O0,ue,.011,.006);const Y0=Bt(q0*.32-F0*.091,F0*.22+q0*.063,Math.max(.539,A0+g(st,-.04,.226)));ft(O0,Y0,.009,.004);for(let ne=0;ne<2;ne++){const he=O0.clone().lerp(Y0,g(st,.48,1)),ke=g(st,.155,.262)*(ne===0||F0>0?1:-1),oe=q0*.287+g(st,-.19,.18),Te=Bt(oe,ke,Math.max(.515,Y0.y+g(st,-.166,.123)));if(ft(he,Te,.005,.002),st()<ee*.37)continue;const qe=Math.ceil((16-5*ee)*Math.sqrt(P));for(let de=0;de<qe;de++){const me=he.clone().lerp(Te,g(st,.29,1)),Se=Math.min(me.y-.468,g(st,.061,.103));k0(u,me.x,me.y,me.z,g(st,.48,2.79),j0+de*2.4,st()-.5,Se,ce(st,2).multiplyScalar(g(st,.18,.47)).lerp(new y0(.036,.039,.027),.41))}}}}const xt=new $o(2,2,2,rt.length-1,8,8).toNonIndexed(),wt=xt.getAttribute("position"),zt=new Float32Array(wt.count);for(let bt=0;bt<wt.count;bt++){const Pt=Math.round((wt.getX(bt)+1)*.5*(rt.length-1)),{p:Ut,offset:$t,s:Vt}=rt[Pt],Bt=.5*(wt.getY(bt)+1),u0=wt.getZ(bt),i0=Math.min(Vt,tt-Vt);zt[bt]=i0;const L0=1-re.smoothstep(i0,0,.32),ee=re.smoothstep(Bt,0,.28),{height:A0,lean:x0,open:j0}=Y[Pt],q0=A0+.042*u0*u0+u0*(x0+.034*j0),F0=.134+x0*(1-Bt)+ee*(.109+.015*Math.sin(8*Vt+2*u0)+.012*Math.sin(25*Vt+9*Bt)-.029*Bt**7),O0=F0*Math.sqrt(Math.max(0,1-u0*u0))*L0,ue=(_===0&&Vt<tt*.5?.098:.153)*(1-re.smoothstep(i0,0,.68)),Y0=Vt<tt*.5?ue-O0:O0-ue,ne=Vt<tt*.5?V[0]:V[V.length-1],he=1.382+.031*Math.sin(3.42*Vt+_)+.022*Math.cos(10*Vt+u0)-.054*u0**6-.046*L0;wt.setXYZ(bt,Ut.x+ne.x*Y0+$t.x*u0*F0,q0+(he-q0)*Bt,Ut.y+ne.y*Y0+$t.y*u0*F0)}xt.computeVertexNormals(),p.push(xt);const mt=new ws,ut=new ht,vt=new ht;for(let bt=0;bt<wt.count;bt+=3){mt.setFromAttributeAndIndices(wt,bt,bt+1,bt+2),mt.getNormal(ut);const Pt=-(ut.x*D0.ax+ut.z*D0.az),Ut=Pt>.63&&Math.abs(ut.y)<.69&&Math.min(zt[bt],zt[bt+1],zt[bt+2])>.28;let $t;const Vt=Math.floor(mt.getArea()*(ut.y<-.6||Pt<-.33?154:694)*P+$());for(let Bt=0;Bt<Vt;Bt++){vt.lerpVectors(mt.a,mt.b,$()).lerp(mt.c,1-Math.sqrt($()));const u0=.5+.3*Math.sin(4*vt.x+6*vt.z)+.2*Math.cos(10*vt.z+7*vt.x),i0=Math.sin(14*vt.x+7*vt.z-13*vt.y),L0=$()<.067+.12*u0+.163*Math.max(0,ut.y),ee=Oe(vt,L0,$(),!0);ee.multiplyScalar((.27+.47*vt.y)*(.52+.86*u0)*(.92+.15*i0));const A0=(L0?.84:1.79)+.44*i0+g($,-.61,.61),x0=Math.atan2(ut.x,ut.z)+.78*i0+g($,-.89,.89),j0=Math.min(vt.y-.47,L0?g($,.034,.066):g($,.042,.087));if(k0(Pt>.43||L0?He:u,vt.x,vt.y,vt.z,A0,x0,g($,-.93,.93),j0,ee),Ut&&vt.y>.604&&vt.y<1.34){if(bt%12===0&&Bt===0&&($t=vt.clone()),$t&&Bt===1&&$t.distanceToSquared(vt)>.0025){const O0=$t.clone().lerp(vt,.48).addScaledVector(ut,.018);ft($t,O0,.0032,.0026),ft(O0,vt,.0026,.0017)}const q0=N()<.5?-1:1,F0=N()<.41?2:1;for(let O0=0;O0<F0;O0++){const ue=q0*(O0?-1:1)*g(N,1.08,2.77);Q.set(0,1,0).projectOnPlane(ut).normalize().applyAxisAngle(ut,ue).addScaledVector(ut,g(N,.44,.91)).normalize(),B.crossVectors(Q,ut).normalize().applyAxisAngle(Q,g(N,-.52,.52)),H.crossVectors(B,Q);const Y0=g(N,.062,.085);bs.makeBasis(B,Q,H).scale(Ts.set(Y0*g(N,.95,1.23),Y0,Y0)).setPosition(vt);const ne=Oe(vt,N()<.11,N(),!0);ai.add(bs,ne.multiplyScalar((.38+.4*vt.y)*(.61+.67*u0)))}}if(!_&&vt.y>1.09&&ut.y>.26&&U()<.008){const q0=vt.clone().addScaledVector(ut,.065),F0=Math.atan2(ut.x,ut.z),O0=new ht(Math.cos(F0),0,-Math.sin(F0)),ue=vt.clone().lerp(q0,.48).addScaledVector(O0,.009);ft(vt,ue,.005,.004),ft(ue,q0,.004,.003);for(const Y0 of[-1,1]){const ne=ue.clone().addScaledVector(O0,.023*Y0).addScaledVector(ut,.011);ft(ue,ne,.0027,.0014),k0(ci,ne.x,ne.y,ne.z,1.29,F0+Y0*1.24,.18*Y0,.043,new y0(.092,.137,.046))}vl(q0,g(U,.48,1.37),F0,g(U,.044,.062))}}}}{const _=_e([-165.46,31.77],[3.83,-2.46]),W=(ct,rt,tt,Z)=>[...U0(M0,...pt(_,ct,-tt)),rt,Z],$=Et([W(3.49,Ds-.01,.289,.052),W(3.63,.91,.291,.045),W(3.71,1.31,.248,.039),W(3.96,1.77,.24,.046),W(3.86,2.11,.225,.037),W(3.73,2.48,.254,.043),W(3.38,2.68,.29,.031),W(3.11,2.77,.291,.027),W(2.86,2.79,.281,.023),W(2.72,2.96,.274,.019),W(2.23,3.04,.28,.015),W(1.9,3.18,.31,.009),W(1.47,2.95,.27,.004)]),U=Zt(31673169),N=Zt(31673170),Q=(ct,rt,tt)=>I(ct.x,ct.y,ct.z,rt.x,rt.y,rt.z,tt,tt*.48,k),B=$.getPoint(.25),H=Et([[...U0(M0,B.x,B.z),B.y,.034],W(4.11,1.98,.182,.029),W(4.16,2.26,.192,.026),W(4.01,2.53,.243,.022),W(3.86,2.81,.269,.019),W(3.49,3.01,.291,.016),W(3.16,3.24,.312,.012),W(2.64,3.14,.29,.008),W(2.01,3.28,.32,.005)]),O=Zt(31672207),V=Zt(3167391);for(const[ct,rt]of[[$.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[$.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[H.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[$.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const tt=Et([[...U0(M0,ct.x,ct.z),ct.y,.019],...rt.map(([Z,et,Y],J)=>W(Z,et,Y,.016-.003*J))]);for(let Z=0;Z<13;Z++){const et=tt.getPoint((Z+.6)/13),[Y,J]=U0(_,et.x,et.z),[st,ft]=pt(_,Math.max(1.31,Y+g(V,-.225,.17)),J-g(V,.01,.178)),xt=new ht(st,et.y+g(V,-.1,.236),ft);if(Q(et,xt,.005),!(Z<3||V()<.23))for(let wt=0;wt<Math.ceil(23*P);wt++){const zt=et.clone().lerp(xt,g(V,.23,1));k0(v,zt.x,zt.y,zt.z,g(V,.55,2.6),wt*2.4+Z,V()-.5,g(V,.056,.108),ce(V,1).multiplyScalar(g(V,.58,1.16)))}}}Et([W(3.57,Ds-.01,.329,.029),W(3.81,.91,.297,.023),W(3.92,1.24,.318,.02),W(3.9,1.58,.295,.026),[...U0(M0,B.x,B.z),B.y,.027]]);for(const[ct,rt]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[$.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[H.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[$.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[$.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[$.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const tt=ct.y>2.4,Z=Et([[...U0(M0,ct.x,ct.z),ct.y,tt?.019:.008],...rt.map(([et,Y],J)=>W(et,Y,Y>3.3?.448:.312,.004+(tt?.014:.004)*(1-(J+1)/rt.length)))]);for(let et=0;et<rt.length*2;et++){const Y=Z.getPoint((et+1)/(2*rt.length)),[J,st]=U0(_,Y.x,Y.z),[ft,xt]=pt(_,Math.min(4.47,Math.max(tt?1.27:3.58,J+(et%2?1:-1)*g(O,.095,.273))),st-g(O,.043,.109)),wt=new ht(ft,Math.min(4.02,Y.y+g(O,-.084,.23)),xt);if(Q(Y,wt,tt?.006:.003),!tt)continue;const zt=Math.ceil(14*P);for(let mt=0;mt<zt;mt++){const ut=Y.clone().lerp(wt,(mt+.5)/zt);k0(u,ut.x,ut.y,ut.z,g(O,.43,2.5),et+mt*2.4,O()*6,g(O,.054,.104),ce(O,1).multiplyScalar(.73)),J<1.72&&mt>=zt-4&&k0(m,ut.x,ut.y,ut.z,O()*6,mt*2.4,O()*6,g(O,.039,.064),rs(O).multiplyScalar(.68))}}}for(const[ct,rt,tt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const Z=H.getPoint(ct),[et,Y]=U0(_,Z.x,Z.z),J=(ft,xt,wt)=>{const[zt,mt]=pt(_,et+ft,Y-wt);return new ht(zt,Math.min(3.34,Z.y+xt),mt)},st=J(.66*rt,.45*tt,.044);Q(Z,st,.005);for(let ft=0;ft<6;ft++){const xt=J(rt+g(O,-.11,.11),tt+g(O,-.13,.09),g(O,.05,.17));Q(st,xt,.003);for(let wt=0;wt<Math.ceil(9*P);wt++){const zt=st.clone().lerp(xt,O());k0(h,zt.x,zt.y,zt.z,g(O,.78,2.4),wt*2.4+ft,O()*6.28,g(O,.067,.106),ce(O,1))}if(ct>.84)for(let wt=0;wt<5;wt++){const zt=xt.clone().lerp(st,g(O,0,.29));k0(m,zt.x,zt.y,zt.z,O()*6,2.4*wt,O()*6,g(O,.041,.063),new y0(.58,.038,.171).multiplyScalar(g(O,.74,1.29)))}}}for(let ct=0;ct<22;ct++){const rt=$.getPoint(.46+.54*ct/22),[tt,Z]=U0(_,rt.x,rt.z),et=(xt,wt,zt)=>{const[mt,ut]=pt(_,Math.min(4.24,tt+xt),Z-zt);return new ht(mt,Math.min(3.36,rt.y+wt),ut)},Y=ct%3===0?1:-1,J=tt>3.72?.21:.45,st=et(Y*g(U,.04,.18),g(U,.055,.27),g(U,.025,.075));Q(rt,st,.006);const ft=ct>7&&U()<.35;for(let xt=0;xt<4;xt++){const wt=et(Y*g(U,.13,J),g(U,tt>3?.15:-.14,.52),g(U,.045,.171));Q(st,wt,.003);const zt=Math.ceil(10*P);for(let mt=0;mt<zt;mt++){const ut=st.clone().lerp(wt,(mt+.72)/zt);k0(h,ut.x,ut.y,ut.z,g(N,.45,2.57),mt*2.4+ct,N()*6.28,g(N,.064,.105),ce(N,1)),ft&&mt>=zt-2&&k0(m,ut.x,ut.y,ut.z,N()*6,mt*2.4,N()*6,g(N,.033,.054),rs(N))}}}}{const _=Zt(317029740),W=(rt,tt,Z)=>{const[et,Y]=pt(D0,rt,tt);return new ht(et,Z,Y)},$=(rt,tt,Z)=>(I(rt.x,rt.y,rt.z,tt.x,tt.y,tt.z,Z,Z*.57),tt),U=(rt,tt,Z)=>{const et=_()*Math.PI*2;for(let Y=0;Y<5;Y++){const J=Z?new y0(.145,.196,.057):new y0(.04,.086,.041);k0(v,rt.x,rt.y,rt.z,g(_,.68,2.19),et+Y*2.4,g(_,-.68,.68),tt*g(_,.67,1.19),J.multiplyScalar(g(_,.68,1.43)))}},N=(rt,tt,Z)=>{const et=rt.clone().lerp(tt,.58);et.y+=.082,$(rt,et,.009),$(et,tt,.006);for(let Y=0;Y<9;Y++){const J=Y<4?rt.clone().lerp(et,.19+.2*Y):et.clone().lerp(tt,(Y-4)*.25),st=Y*2.4+_(),ft=J.clone().add(new ht(Z*Math.cos(st),g(_,-.105,.146),Z*Math.sin(st)));if($(J,ft,.003),U(ft,.125,Y>6),U(ft.clone().lerp(J,.52),.103,!1),Y<3||_()<.2)continue;const xt=new y0(g(_,.42,.78),.021,g(_,.3,.62));for(let wt=0;wt<Math.ceil(6*Math.sqrt(P));wt++){const zt=ft.clone().lerp(J,g(_,0,.46));zt.x+=g(_,-.033,.033),zt.z+=g(_,-.032,.032),k0(m,zt.x,zt.y,zt.z,g(_,.33,2.66),wt*2.4,_()*6,g(_,.029,.055),xt.clone().multiplyScalar(g(_,.66,1.34)))}}},Q=W(-.152,-1.31,2.285),B=W(.064,-1.128,2.62),H=W(-.205,-1.745,2.285);for(const[rt,tt,Z]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])N(tt<-1.69?H:Q,W(rt,tt,Z),.139);for(const[rt,tt,Z]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])N(B,W(rt,tt,Z),.115);N(W(.005,1.16,2.555),W(-.15,1.49,2.83),.15);for(let rt=0;rt<17;rt++){const tt=2.4*rt,Z=W(-.38,-1.79,.013),et=$(Z,W(-.44-.173*Math.cos(tt),-1.79+.27*Math.sin(tt),g(_,.119,.314)),.007);U(et,.112,!0),U(et.clone().lerp(Z,.36),.1,!1)}const O=(rt,tt,Z,et,Y)=>{const J=W(rt,tt,Z),st=$(J,W(rt+.019,tt-.035,Z+.36*Y),.023);for(let ft=0;ft<23;ft++){const xt=ft*2.4,wt=et*g(_,.36,1),zt=W(rt+wt*Math.sin(xt),tt+wt*Math.cos(xt),Z+Y*g(_,.45,1));$(st,zt,.006);for(let mt=0;mt<4;mt++)U(zt.clone().lerp(st,.19*mt),.105,ft%4===0)}};O(-.49,-3.975,0,.276,.397),O(-.55,-4.53,0,.33,.534),O(-.43,-1.78,.015,.213,.295),O(1.255,1.077,.318,.138,.805),O(1.835,1.073,.318,.127,1.08),O(2.186,1.081,.318,.13,.916),N(H,W(-.345,-2.351,2.139),.123),N(H,W(-.426,-1.958,2.43),.154),N(B,W(.224,-.465,2.736),.099);const V=Zt(3170175),ct=(rt,tt,Z)=>{const et=rt.clone().lerp(tt,.61);et.y+=g(V,.024,.079),$(rt,et,.009),$(et,tt,.005);const Y=Math.ceil(19*Math.sqrt(P));for(let J=0;J<Y;J++){const st=et.clone().lerp(tt,V()),ft=Math.min(st.y-.51,g(V,.043,.082)),xt=new y0(.058,.078,.043).multiplyScalar(g(V,.27,.94));k0(He,st.x,st.y,st.z,g(V,1.37,2.66),Z+g(V,-1.25,1.25),V()-.5,ft,xt)}};for(let rt=0;rt<9;rt++){const tt=-.52-.371*rt,Z=1.77+g(_,-.045,.045),et=$(W(tt,Z,.455),W(tt+.05,Z-.026,.637),g(_,.021,.038));for(let Y=0;Y<(rt===5?1:4);Y++){const J=W(tt+g(V,-.16,.1),g(V,1.368,1.465),g(V,.558,.686));ct(et,J,Math.atan2(-D0.cx,-D0.cz))}for(let Y=0;Y<5;Y++){const J=W(tt+g(_,-.2,.2),Z+g(_,-.22,.24),g(_,.73,.88));$(et,J,.014),Y%2===0&&U(J,.078,!1)}}for(let rt=0;rt<5;rt++){const tt=1.57+rt*.099,Z=W(-3.55-.107*Math.sin(rt*.79),tt,.45),et=$(Z,W(-3.671,tt+g(_,-.074,.074),g(_,.53,.608)),.028);for(let Y=0;Y<4;Y++){const J=$(et,W(g(_,-3.88,-3.61),tt+g(_,-.122,.122),g(_,.69,.79)),.016);Y%2&&U(J,.084,!1);const st=(rt+_())*Math.PI/5,ft=W(-3.6-.318*Math.sin(st),1.775-.315*Math.cos(st),g(_,.55,.68));$(et,ft,.007),rt!==2&&Y%2&&ct(et,ft,Math.atan2(-D0.ax,-D0.az));const xt=Math.ceil((rt===2?5:16)*Math.sqrt(P));for(let wt=0;wt<xt;wt++){const zt=ft.clone().lerp(et,g(_,0,.56));k0(He,zt.x,zt.y,zt.z,g(_,.32,2.46),wt*2.4,_()-.5,Math.min(g(_,.056,.09),zt.y-.51),ce(_,1).multiplyScalar(g(_,.37,.83)))}}}}for(const _ of[ai,ci])for(let W=0;W<_.mats.length;W++)He.mats.push(_.mats[W]),He.cols.push(_.cols[W]);c.add(He.build("elena-gate-hedge"));const gl=[ri.build("patio-hibiscus-petals"),N1.build("patio-hibiscus-stamens"),h.build("leaves"),u.build("hedge-leaves"),v.build("big-leaves"),m.build("bougainvillea"),d.build("flowers"),l.build("fan-palms"),i.build("feather-palms"),f.build("blades"),r.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Ot.build("elena-straps")];if(S.vertexCount){const _=new Ee(S.build(),t.ironBlack);_.castShadow=!0,_.receiveShadow=!0,c.add(_)}for(const _ of gl)_&&c.add(_);const Vn=(_,W,$)=>{if(!_.length)return;const U=Us(_),N=new Ee(U,W);N.castShadow=!0,N.receiveShadow=!0,N.name=$,c.add(N)};return Vn(M,t.bark,"trunks"),k.length&&Vn(k,E1(new y0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),da.push(...Yt),Vn(da,E1(new y0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Vn(A,t.palmBark,"palm-trunks"),Vn(T,t.foliageCore,"hedge-cores"),Vn(p,t.foliageCore,"foliage-cores"),Vn(w,t.soilMound,"soil-mounds"),{group:c,obstacles:E,emitters:G}}function Us(t){const o=[],e=[],n=[],s=[];for(const a of t){const h=(a.index,a),u=o.length/3,v=h.getAttribute("position"),m=h.getAttribute("normal"),d=h.getAttribute("uv");for(let l=0;l<v.count;l++)o.push(v.getX(l),v.getY(l),v.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),d?n.push(d.getX(l),d.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+u);else for(let l=0;l<v.count;l++)s.push(u+l);a.dispose()}const c=new Ro;return c.setAttribute("position",new Xe(o,3)),c.setAttribute("normal",new Xe(e,3)),c.setAttribute("uv",new Xe(n,2)),c.setIndex(o.length/3>65535?new c2(s,1):new r2(s,1)),c.computeBoundingSphere(),c}let no=[],Aa=[];function zs(t,o,e,n,s=28){const c=new Xr(t.map(([a,h])=>new co(a,h)),s);return c.translate(o,e,n),c}function jr(t,o,e=0){for(const n of Gs)if(jn(n,t,o).d<=n.hw+e)return!0;for(const n of Zo)if(fs(n,t,o,e))return!0;return t>De.x0-e&&t<De.x1+e&&o>De.z0-e&&o<De.z1+e}function Rf(){const t=[];for(const e of Gs)for(const n of _5(e,e.front))t.push([ls(n)]);t.push([ls(Be(M0,-2.6,ps+.01,-X0-.3,X0+.3))]);for(const{side:e,bays:n}of Oa)for(const s of n)t.push([ls(Be(M0,s-fa/2-.04,s+fa/2+.04,e*(X0+.25),e*(X0+Va+.12)))]);t.push([ls(Be(M0,ro.a0,ro.a1,-ro.hw,ro.hw))]),t.push([ls(Be(M0,Io.a0-.01,Io.a1+.3,-1.7-.32,Io.hw+.32))]),t.push([ls(Be(xo,-1,Jo+1.05,-Je-.3,Je+.3))]),t.push([ls([[De.x0,De.z0],[De.x1,De.z0],[De.x1,De.z1],[De.x0,De.z1]])]);for(const e of kc)t.push([ls(e)]);t.push([ls(S2)]),t.push([ls(Be(W1,-.4,4.55,-.6,.6))]),t.push([ls(Be(ho,-1.2,ms+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([ls(o)]),t}function ls(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function Yi(t,o,e){for(const n of t){if(!io(o,e,n[0]))continue;let s=!1;for(let c=1;c<n.length;c++)io(o,e,n[c])&&(s=!0);if(!s)return!0}return!1}function _o(t){return(o,e,n,s,c,a,h)=>{const u=(e+n)/2,v=(s+c)/2,m=t.p[0]+t.d[0]*u+t.n[0]*v,d=t.p[1]+t.d[1]*u+t.n[1]*v;o.obox(m,d,t.d[0],t.d[1],Math.abs(n-e),Math.abs(c-s),a,h)}}function Cf(t){const o=Bo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,c=Math.cos(s),a=Math.sin(s),h=o.height+.963-.82;t.painted.obox(e,n,c,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],v=(l,i)=>new ht(e+c*l+a*i,h+.3,n-a*l+c*i),m=18;for(const l of[-.48,.48]){const i=v(l,0),f=zs(u,i.x,h,i.z,m),{position:r,normal:p,uv:w}=f.attributes,b=t.painted.vertexCount;for(let z=0;z<r.count;z++)t.painted.vertex([r.getX(z),r.getY(z),r.getZ(z)],[p.getX(z),p.getY(z),p.getZ(z)],w.getX(z),w.getY(z));const x=f.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));f.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:m},(k,A)=>{const T=2*Math.PI*A/m;return[i.x+z*Math.sin(T),i.z+z*Math.cos(T)]});t.painted.horizontal(M,h+y,S)}}const d=[v(-.48,.41),v(-.48,.5),v(.48,.5),v(.48,.41)];for(const l of d.slice(1,3))no.push(new Ia(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<d.length;l++)no.push(new Cn(new h2(d[l-1],d[l]),1,.022,8,!1))}function Ff(t,o,e,n,s,c){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],h=a(e,.02),u=a(n,.02),v=a(n,c),m=a(e,c),d=s-c*.38;t.awning.quad([h[0],s,h[1]],[m[0],d,m[1]],[v[0],d,v[1]],[u[0],s,u[1]]),t.awning.quad([m[0],d,m[1]],[m[0],d-.2,m[1]],[v[0],d-.2,v[1]],[v[0],d,v[1]]);const l=_o(o);for(const i of[e+.05,n-.05])l(t.ironB,i-.01,i+.01,0,c,d-.02,d)}function Nf(t,o,e,n,s){const c=_o(o),a=s/2;Rs(t,c,e,.85,n+.1,n+2.15),c(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])c(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);c(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)c(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){c(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let r=.08;r<.9;r+=.12)c(t.ironB,e+f*a-.009,e+f*a+.009,r-.009,r+.009,n,n+.95)}if(Nc(o))return;const h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=n+2.55,v=h(e-a-.15,0),m=h(e+a+.15,0),d=h(e+a+.15,1.15),l=h(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[d[0],u-.42,d[1]],[m[0],u,m[1]],[v[0],u,v[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),t.soffit.quad([v[0],u-.05,v[1]],[m[0],u-.05,m[1]],[d[0],u-.46,d[1]],[l[0],u-.46,l[1]]),c(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const f of[-1,1])c(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,u-.5,u-.42),c(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,u-1.1,u-.42)}function Bf(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new _1(t);return e.colorSpace=qc,e.anisotropy=4,le({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function gr(t,o,e,n,s=t.pane){const c=n-.51,[a,h]=pt(o,e,0);for(const u of[-.077,.077])for(const v of[-.077,.077])ze(t.ironB,o,e+u-.006,e+u+.006,v-.006,v+.006,c,c+.245);if(o===M0){no.push(zs([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,c+.202,h));for(const[d,l]of[[.252,.132],[.28,.084],[.345,.019]])no.push(new gn(l,.004,6,24).rotateX(Math.PI/2).translate(a,c+d,h));const u=Be(o,e-.074,e+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,r]=u[(d+1)%u.length];s.quad([l,c,i],[f,c,r],[f,c+.244,r],[l,c+.244,i])}t.ironB.horizontal(Be(o,e-.083,e+.083,-.083,.083),c+.244,!1);let v=Be(o,e-.09,e+.09,-.09,.09),m=c-.012;for(const[d,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Be(o,e-d,e+d,-d,d);for(let f=0;f<4;++f){const r=(f+1)%4;t.ironB.quad([v[f][0],m,v[f][1]],[v[r][0],m,v[r][1]],[i[r][0],c-l,i[r][1]],[i[f][0],c-l,i[f][1]])}v=i,m=c-l}t.ironB.horizontal(v,m,!1)}else ze(t.pane,o,e-.074,e+.074,-.074,.074,c,c+.245);ze(t.ironB,o,e-.09,e+.09,-.09,.09,c-.012,c+.01),no.push(zs([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,c+.245,h)),o===M0?no.push(zs([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,c-.07,h)):no.push(zs([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,c-.07,h))}function Xi(t,o,e,n,s,c,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],v=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,d=v+u[0]*(n/2),l=m+u[1]*(n/2),i=[u[0]*h,u[1]*h];t.timber.obox(d,l,i[0],i[1],n,.035,s,s+.06),t.timber.obox(d,l,i[0],i[1],n,.035,c-.06,c);for(const f of[-1,1])t.timber.obox(d+u[0]*f*(n/2-.025),l+u[1]*f*(n/2-.025),i[0],i[1],.05,.035,s,c);for(let f=s+.08;f<c-.08;f+=.055)t.timber.obox(d,l,i[0],i[1],n-.08,.026,f,f+.035)}function qo(t,o,e,n,s,c,a,h=t.timber){o(h,e,e+.05,a,a+.035,s,c),o(h,n-.05,n,a,a+.035,s,c),o(h,e,n,a,a+.035,s,s+.06),o(h,e,n,a,a+.035,c-.06,c);for(let v=s+.08;v<c-.08;v+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,v,v+.035)}function Pc(t,o,e,n,s,c,a,h=!1){const u=n/2+.06,v=.016,m=h?-.005:.01;for(let d=e-u+.05;d<=e+u-.04;d+=.105)o(t.ironG,d-v/2,d+v/2,a-v,a,s-.02,c+.02);for(const d of[s+.05,(s+c)/2,c-.05])o(t.ironG,e-u,e+u,a-v*1.4,a+.004,d-.012,d+.012),o(t.ironG,e-u-.01,e-u+.01,m,a,d-.01,d+.01),o(t.ironG,e+u-.01,e+u+.01,m,a,d-.01,d+.01);if(h)for(const d of[e-u,e+u])o(t.ironG,d-.008,d+.008,a-v,a,s-.02,c+.02);else for(let d=s+.2;d<c-.1;d+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,a,d-.008,d+.008),o(t.ironG,e+u-.008,e+u+.008,.02,a,d-.008,d+.008);o(t.painted,e-u-.08,e+u+.08,0,a+.07,c+.03,c+.1),o(t.painted,e-u-.04,e+u+.04,0,a+.04,c+.1,c+.15),o(t.terra,e-u-.05,e+u+.05,0,a+.05,s-.1,s-.03)}let $a=[];function cl(t,o,e,n){t({obox:(c,a,h,u,v,m,d)=>$a.push([c,a,d,n])},o-.01,o+.01,0,.002,e,e+.01)}function Rs(t,o,e,n,s,c){const a=n/2;cl(o,e,s-.11,a+.08);const h=.17;o(t.glass,e-a,e+a,-.02,.006,s,c),o(t.painted,e-a-.12,e-a,0,h,s-.02,c+.12),o(t.painted,e+a,e+a+.12,0,h,s-.02,c+.12),o(t.painted,e-a-.12,e+a+.12,0,h,c,c+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,c+.12,c+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,c),o(t.timberDark,e-a,e+a,0,.02,s+(c-s)*.62,s+(c-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,h-.02,s-.11,s-.06)}function Vf(t,o,e,n,s){const c=n/2,a=2.12,h=s()<.7?t.timber:t.timberDark;o(h,e-c,e+c,-.04,0,0,a);const u=n>1.15?2:1,v=n/u;for(let m=0;m<u;m++){const d=e-c+m*v;for(let l=0;l<3;l++){const i=.18+l*.64;o(h,d+.09,d+v-.09,0,.022,i,i+.52)}o(t.ironB,d+v*(m===0?.85:.15)-.015,d+v*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-c-.09,e-c,-.04,.1,0,a+.09),o(t.timberDark,e+c,e+c+.09,-.04,.1,0,a+.09),o(t.timberDark,e-c-.09,e+c+.09,-.04,.1,a,a+.09),o(t.painted,e-c-.24,e-c-.09,0,.2,0,a+.24),o(t.painted,e+c+.09,e+c+.24,0,.2,0,a+.24),o(t.painted,e-c-.24,e+c+.24,0,.2,a+.09,a+.24),o(t.terra,e-c-.05,e+c+.05,0,.34,0,.11),o(t.ceramic,e+c+.32,e+c+.54,0,.015,1.55,1.72),o(t.coir,e-c+.08,e+c-.08,.36,.86,0,.018),o(t.timberDark,e-c+.06,e+c-.06,.34,.36,0,.02),o(t.painted,e-c-.4,e-c-.32,0,.025,1.18,1.28),o(t.painted,e-c-.385,e-c-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+c+.3,e+c+.58,0,.1,1,1.32),cl(o,e+c+.44,1,.13),o(t.ironB,e+c+.34,e+c+.54,.1,.106,1.24,1.26))}function rl(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Rr(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function il(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function $f(t,o,e){const n=_o(o),s=(i,f,r=0)=>[o.p[0]+i*o.d[0]+r*o.n[0],f,o.p[1]+i*o.d[1]+r*o.n[1]],c=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,v=e?.84:.76,m=e?.11:.98,d=m+v+(e?.3:.18),l=(i,f,r,p=r,w=o.H)=>{t.stucco.quadUV(s(f,p),s(i,r),s(i,w),s(f,w),[o.len-f,p],[o.len-i,r],[o.len-i,w],[o.len-f,w])};l(0,o.len,-.02,-.02,c),l(0,m,c),l(m+v,d,c),l(d+v,o.len,c);for(const i of[m,d]){const f=i+v;t.stucco.quad(s(i,c,u),s(i,c),s(i,a),s(i,a,u)),t.stucco.quad(s(f,c),s(f,c,u),s(f,a,u),s(f,a)),n(t.painted,i,f,u,.018,c-.036,c),t.painted.quad(s(i,c-.036),s(i,c-.036,.018),s(f,c-.036,.018),s(f,c-.036));const r=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=i+v*x/12,y=i+v*(x+1)/12,S=r(x/12),M=r((x+1)/12);l(z,y,S,M),t.stucco.quad(s(z,S,u),s(z,S),s(y,M),s(y,M,u)),t.timberDark.quad(s(y,a-.04,u),s(z,a-.04,u),s(z,S,u),s(y,M,u))}t.glass.quad(s(f,c,u),s(i,c,u),s(i,a-.04,u),s(f,a-.04,u)),n(t.timberDark,i,f,u,-.08,a-.055,a-.024),t.timberDark.quad(s(i,a-.055,u),s(i,a-.055,-.08),s(f,a-.055,-.08),s(f,a-.055,u));for(const x of[i,f-.032])n(t.timberDark,x,x+.032,u,-.08,c,a-.055);const p=e?.385:.345,w=c+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&i===m?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?f-.033-p*y:i+.033,k=-.073+p*S,A=(D,j,C)=>s(M+D*y+C*S,j,k-D*S+C*y),[T,,E]=A(0,0,0),G=_o({p:[T,E],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),P=x?f-.033:i+.033;for(const D of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const I=.036,q=(D,j,C,F)=>{G(t.timber,D,j,-.019,.019,C,F),t.timber.quad(A(D,C,-.019),A(D,C,.019),A(j,C,.019),A(j,C,-.019))};q(0,I,w,b),q(p-I,p,w,b);const L=(w+b)/2,R=e?21:11;for(const[D,j]of[[w,w+.05],[L-.03,L+.03],[b-.05,b]])q(I,p-I,D,j);for(const D of[w+.05,L+.03])for(let j=0;j<R;j++){const C=D+.003+j*(e?.0425:.041),F=I,K=p-I;t.timber.quad(A(K,C,.015),A(F,C,.015),A(F,C+.032,-.014),A(K,C+.032,-.014)),t.timberDark.quad(A(F,C,.015),A(K,C,.015),A(K,C+.026,-.014),A(F,C+.026,-.014)),t.timberDark.quad(A(F,C+.026,-.014),A(K,C+.026,-.014),A(K,C+.032,-.014),A(F,C+.032,-.014))}}}}function Uf(t,o){const e=_o(o),n=(b,x,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],x,o.p[1]+b*o.d[1]+z*o.n[1]],s=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},c=2.96,a=5.16,h=o.len-.095,u=b=>o.len-.126*b,v=(b,x,z)=>{const y=I=>[n(0,I,0),n(o.len,I,0),n(u(.945),I,.945),n(0,I,.945)],[S,M,k,A]=y(x),[T,E,G,P]=y(z);b.quad(S,A,k,M),b.quad(T,E,G,P),b.quad(k,A,P,G),b.quad(A,S,T,P),b.quad(M,k,G,E)};v(t.painted,c-.17,c-.025),v(t.terra,c-.025,c),s(t.timberDark,0,h,.77,.895,a,a+.105),s(t.painted,0,h,.79,.946,a+.105,a+.21),s(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){s(t.timber,b-.05,b+.05,.78,.88,c,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const d=(b,x)=>{s(t.timber,b,x,.803,.863,c+.845,c+.89),s(t.timber,b,x,.807,.859,c+.055,c+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,c+.09,c+.845)}};let l=0;for(const b of m)d(l,b-.05),l=b+.05;d(l,h);const i=.99,f=o.H-.09,r=a+.21,p=b=>n(b*o.len/u(i),f-.085,0),w=b=>n(b,r-.085,i);t.soffit.quad(p(0),w(0),w(u(i)),p(u(i)));for(let b=0;b<17;b++){const x=u(i)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),T=n(S*o.len/u(i),f+k,0),E=n(M*o.len/u(i),f+A,0),G=n(M,r+A,i),P=n(S,r+k,i);t.eaveClay.quad(T,E,G,P);const I=n(S,r+k-.032,i),q=n(M,r+A-.032,i);t.eaveClay.quad(q,I,P,G),t.painted.quad(w(M),w(S),I,q),!b&&!y&&t.painted.quad(w(S),p(S),T,P),b===16&&y===5&&t.painted.quad(p(M),w(M),G,E)}}}function Of(t,o,e){const n=_o(o),s=o.len;if(s<2.4)return;const c=Math.max(1,Math.floor((s-.6)/2.7)),a=s/c,h=b2.some(({facade:v})=>[o.p,o.q].every(([m,d])=>v.some(([l,i])=>Math.hypot(m-l,d-i)<.001))),u=o.H>4.5;for(let v=0;v<c;v++){const m=a*(v+.5),d=e(),l=d<.62&&e()<.55;if(!h&&d<.62?(Rs(t,n,m,.8,1,2),l?(qo(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),qo(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(qo(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),qo(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&d<.8&&(Rs(t,n,m,.5,1.45,1.95),Pc(t,n,m,.5,1.45,1.95,.1)),u&&e()<.85){const i=e()<.5;il(o.p,o.q)||(Rs(t,n,m,.8,3.55,4.75),i?(qo(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),qo(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(qo(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),qo(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&rl(t,n,m+.9,.3)}s>3&&e()<.6&&Rr(t,n,s-.25,o.H)}function Hf(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const c of[-1,1])t.painted.obox(o+c*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Yf(t,o,e,n){Rs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Xf(t,o,e,n,s,c){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=c.p[0]+c.d[0]*e+c.n[0]*.24,h=c.p[1]+c.d[1]*e+c.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function Kf(t,o,e,n,s,c){const{at:a,y:h}=rc.lamp,u=h-.12,v=h+.27,m=_o(o),d=(M,k,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*k,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*k],[l,,i]=d(0,c,u);m(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),m(t.ironB,a-.014,a+.014,.022,c+.012,u-.109,u-.085);const f=[[.018,-.29],[c-.16,-.2],[c-.04,-.13],[c,-.16],[c-.025,-.22],[c-.076,-.2],[c-.056,-.17]].map(([M,k])=>new ht(...d(0,M,u+k)));no.push(new Cn(new Mn(f),24,.011,6,!1)),no.push(zs([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,i));const r=new ye,p=(M,k)=>[d(-M,c-M,k),d(M,c-M,k),d(M,c+M,k),d(-M,c+M,k)],w=p(.079,u),b=p(.142,v),x=p(.167,v+.03),z=p(.063,v+.164);for(let M=0;M<4;M++){const k=(M+1)%4;r.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new h2(new ht(...w[M]),new ht(...b[M]));no.push(new Cn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,v,v+.03],[.066,v+.164,v+.195]])m(t.ironB,a-M,a+M,c-M,c+M,k,A);no.push(zs([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,v+.195,i));const y=new Ee(r.build(),le({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new Ee(zs([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),s.push({x:l,y:u+.11,z:i,hanging:!1})}const Zf=Ql.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Cr({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function Jf(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function ll(t,o,e,n){const s=(c,a)=>new ht(t.p[0]+t.d[0]*(o+c)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+c)+t.n[1]*n);for(const c of[-1,1]){const a=s(.049*c,0),h=new Mn([s(0,-.094),a,s(0,.094)]);no.push(new Cn(h,2,.008,6,!1))}}function Qf(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function td(t,o,e){const n=No,s=n+2.035,c=.6,a=.495,h=.58,u=(d,l,i)=>[o.p[0]+d*o.d[0]+l*o.n[0],i,o.p[1]+d*o.d[1]+l*o.n[1]],v=(d,l,i,f,r)=>t.painted.quad(u(d,i,r),u(d,f,r),u(l,f,r),u(l,i,r)),m=t.timberDark.seed;for(const d of[.4,2.3]){const l=Math.min(Math.max(d,c),o.len-c);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const r=l+f*a*.5;qo(t,e,r-a*.5+.004,r+a*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,r-.242,r+.242,.058,.069,n+.87,n+.928);const p=l+f*(a+h)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,n,s+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const i=f=>s-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const r=l-a+f*a/8,p=r+a/8,w=i(r),b=i(p);t.painted.quad(u(p,.11,b),u(r,.11,w),u(r,.11,s+.075),u(p,.11,s+.075)),t.painted.quad(u(p,.11,b),u(p,0,b),u(r,0,w),u(r,.11,w))}e(t.painted,l-h,l+h,-.006,.145,s+.075,s+.115),v(l-h,l+h,.11,.145,s+.075)}t.timberDark.seed=m}const Fr=Ln.find(t=>t.id==="6165501UF1366N_part5").ring,lc=Fr.slice(38,42),na=Ln.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Vs=(t,o)=>t[0]===o[0]&&t[1]===o[1];function ed(t){for(let o=32;o<=36;o++)if(Vs(t.p,Fr[o])&&Vs(t.q,Fr[o+1]))return!0;return!1}function Ac(t,o,e){const n=Math.hypot(o[0]-t[0],o[1]-t[1]),s=[(o[0]-t[0])/n,(o[1]-t[1])/n];return{p:t,q:o,d:s,n:[s[1],-s[0]],len:n,H:e,kind:"pool"}}const hl=3.26;function od(t,o){const e=hl,n=e+.14,s=(p,w)=>Ac(p,w,o),[c,a,h,u]=lc;for(const p of[s(c,a),s(a,h),s(h,u)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),y1(t,p);const v=s(a,h),m=_o(v),d=(p,w)=>[a[0]+p*v.d[0]+w*v.n[0],a[1]+p*v.d[1]+w*v.n[1]],l=(p,w,b)=>{const[x,z]=d(p,w);return[x,b,z]},i=(p,w,b,x,z,y)=>p.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),f=[c,a,h,u,d(4.18,1.94),d(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let p=3;p<f.length;p++){const[w,b]=f[p],[x,z]=f[(p+1)%f.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const r=(p,w,b,x,z)=>{const y=(T,E,G,P)=>[[T-.036,G],[T+.036,G],[T+.036,P],[T-.036,P]].map(([I,q])=>[p.p[0]+I*p.d[0]+q*p.n[0],E,p.p[1]+I*p.d[1]+q*p.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);_o(p)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let T=0;T<4;T++){const E=(T+1)%4;k.quad(S[T],S[E],M[E],M[T])}};r(s(na[1],na[2]),.0625,.306,.11,.173),r(s(na[2],na[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const p of[1,2.8]){const w=n+2.04;m(t.timberDark,p-.47,p+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=p+.235*b;qo(t,m,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),m(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=p+b*.5;m(t.painted,z-.03,z+.03,0,.081,n,w+.06)}m(t.painted,p-.47,p+.47,0,.081,w,w+.06),i(t.painted,p-.47,p+.47,.027,.081,w)}fl(t,v,n,[.3,2,3.81],1.82,.18)}function fl(t,o,e,n,s,c,a){const h=_o(o),u=(S,M,k)=>[o.p[0]+S*o.d[0]+M*o.n[0],k,o.p[1]+S*o.d[1]+M*o.n[1]],v=(S,M,k,A,T,E)=>S.quad(u(M,A,E),u(M,T,E),u(k,T,E),u(k,A,E)),m=n[n.length-1],d=e+2.08,l=e+2.22,i=2.06,f=a?l+a.rise:e+2.7,r=S=>f+(l-f)*S/i,p=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,s-.053,s+.053,e,d);const b=(S,M,k,A)=>{for(const E of[p,w])h(t.timberDark,S,M,k,A,E,E+.053),v(t.timberDark,S,M,k,A,E);const T=M-S<1.25&&M-S>A-k?7:10;for(let E=1;E<T;E++){const G=A-k>M-S?(S+M)/2:S+(M-S)*E/T,P=A-k>M-S?k+(A-k)*E/T:(k+A)/2;h(t.timberDark,G-.019,G+.019,P-.019,P+.019,p+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,s-.032,s+.032);for(const S of[n[0],m])b(S-.032,S+.032,0,s-.053);const x=c+3.78,z=S=>r(S)-.08,y=(S,M,k,A,T,E,G)=>{const P=[[M,A],[k,A],[k,T],[M,T]],I=P.map(([R,D])=>u(R,D,E(D))),q=P.map(([R,D])=>u(R,D,G(D)));S===t.roof&&t.roof.quad(I[0],I[1],I[2],I[3]);const L=S===t.roof?t.painted:S;L.quad(q[0],q[3],q[2],q[1]);for(let R=0;R<4;R++){const D=(R+1)%4;L.quad(q[R],q[D],I[D],I[R])}};y(t.roof,c,x,0,i,r,z),y(t.timberDark,c,x,s-.07,s+.07,z,()=>d);for(let S=0;S<7;S++){const M=n[0]+(m-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,s-.07,z,k),y(t.timber,M-.043,M+.043,s+.07,i-.018,z,k)}for(let S=0;S<18;S++){const M=c+(S+.5)*.21,k=i+.096+.008*Math.sin(4.1*S),A=(T,E,G=0)=>{const P=Math.PI*T/8;return u(M-(.098-G)*Math.cos(P),E,r(E)-.012+(.089-G)*Math.sin(P))};if(a){const T=(i-.25)/(a.courses-1);for(let E=0;E<a.courses-1;E++){const G=E*T,P=G+T+.029+.006*Math.sin(S*3.1+E),I=(q,L,R)=>{const D=Math.PI*q/8;return u(M-(.098+.006*R)*Math.cos(D),L,r(L)-.012+(.089+.022*R)*Math.sin(D))};for(let q=0;q<8;q++){const L=I(q,P,1),R=I(q+1,P,1);t.eaveClay.quad(A(q,G),A(q+1,G),R,L),t.eaveClay.quad(L,R,A(q+1,P),A(q,P))}}}for(let T=0;T<8;T++){const E=A(T,k),G=A(T+1,k),P=A(T,k,.021),I=A(T+1,k,.021),q=i-.25;t.eaveClay.quad(A(T,q),A(T+1,q),G,E),t.eaveClay.quad(P,I,A(T+1,q,.021),A(T,q,.021)),t.eaveClay.quad(E,G,I,P),t.eaveClay.quad(A(T,q,.021),A(T+1,q,.021),A(T+1,q),A(T,q))}for(const T of[0,8]){const E=A(T,k),G=A(T,k,.021),P=A(T,i),I=A(T,i,.021);T===0?t.eaveClay.quad(P,E,G,I):t.eaveClay.quad(I,G,E,P)}}}const d1=Ln.find(t=>t.id==="6265201UF1366N_part3").ring,p1=Ln.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),Kn=d1.slice(19,24),dl=3.24;function pl(t,o){const e=_o(o),n=t.painted,s=t.timberDark,c=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l];function a(d,l,i,f,r,p,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=d+l*S,k=r-w*S*S;return[c(M,f,k),c(M,f,k+p),c(M,i,k+p),c(M,i,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(d,l,i,f,r,p=.126,w=.071,b=.105){const x=s.seed;s.seed=13,e(s,d-l,d+l,-.008,.023,i,f),s.seed=12;const z=2*l/r;for(let y=0;y<r;y++){const S=d-l+z*y+.004,M=S+z-.008;Ec(o,e,S,M,i+.024,f-.004,.022,s);const k=i+(f-i)*.426;e(s,S,M,.056,.069,k,k+.055)}s.seed=x,u(d,l,i,f,p,w,b),e(t.eaveClay,d-l,d+l,-.003,p+.017,i,i+.026)}function u(d,l,i,f,r,p,w){for(const x of[-1,1]){const z=d+x*(l+p/2);e(n,z-p/2,z+p/2,-.01,r,i,f+.055)}const b=x=>f-w*((x-d)/l)**2;for(let x=0;x<20;x++){const z=d-l+x*l/10,y=z+l/10;n.quad(c(y,r,b(y)),c(z,r,b(z)),c(z,r,f+.055),c(y,r,f+.055)),n.quad(c(y,r,b(y)),c(y,0,b(y)),c(z,0,b(z)),c(z,r,b(z)))}a(d,l,-.01,r,f+.055,.006)}function v(d){const l=s.seed;s.seed=12;const i=.875,f=Ds+.15,r=f+1.9,p=r-.28,w=1.25,b=.965;u(d,i,f,r,.218,w-i,.28),a(d,w,-.01,.218,r+.061,3.5-r-.061),e(n,d-b+.01,d+b-.01,0,.34,Ds,f-.03),e(t.terra,d-b,d+b,-.005,.365,f-.03,f),t.terra.quad(c(d-b,.34,f-.03),c(d-b,.365,f-.03),c(d+b,.365,f-.03),c(d+b,.34,f-.03)),e(s,d-i,d+i,-.008,.031,f,r),e(s,d-.027,d+.027,.03,.066,f,r);for(const x of[-1,1]){const z=d+x*i/2,y=d+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,Ds,f);const M=i/2-.08;e(t.glass,z-M,z+M,.029,.037,f+.21,p-.09);for(const P of[z-M,z+M])e(s,P-.013,P+.013,.031,.052,f+.21,p-.09);for(const P of[f+.21,p-.09])e(s,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,I)=>{const[q,,L]=c(d+x*P,I,0);return[q,L]},A=k(.842,.084),T=k(.653,.095),E=k(.799,.513),G=k(.747,.513);for(const[P,I]of[[A,E],[G,T]]){const q=Ac(P,I,o.H),L=_o(q);Ec(q,L,.005,q.len-.005,f+.028,p-.014,-.017,s),L(s,.005,q.len-.005,-.023,.023,f+.719,f+.781)}for(const P of[f+.18,p-.25]){const[I,q]=k(.773,.513);t.ironB.obox(I,q,o.d[0],o.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],o.d[0],o.d[1],.074,.034,P,P+.086)}}s.seed=l}function m(d,l){e(n,d-.037,d+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,d-.066,d+.066,l+.083,l+.161,2.036,2.28);for(const i of[-.073,0,.073])e(n,d+i-.012,d+i+.012,l+.076,l+.168,2.03,2.29);for(const i of[1.996,2.29])a(d,.098,l+.053,l+.195,i,.034),a(d,.057,l+.072,l+.176,i+(i<2?-.032:.034),.032)}return{course:a,opening:h,lamp:m,gateEntrance:v}}function sd(t,o,e){const{opening:n,course:s,lamp:c,gateEntrance:a}=pl(t,o),h=o.len/2;if(e===25){a(h);for(const u of[-1,1])c(h+u*1.08,.218);s(h,1.295,-.01,.26,3.5,.054),s(h,1.32,-.01,.3,3.554,.055),s(h,1.294,-.01,.273,3.609,.104),s(h,1.35,-.01,.32,3.713,.066),s(h,1.269,-.01,.247,3.779,.327),s(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),s(h,.54,-.01,.158,5.431,.28),s(h,.593,-.01,.201,5.711,.072),s(h,.489,-.01,.155,5.885,.049,.085),s(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,Ds,2.6,4,.129,.151,.115);for(const u of[-1,1])c(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);s(h,.985,-.01,.129,2.661,.156),s(h,1.012,-.01,.155,2.917,.047,.139),s(h,1.052,-.01,.186,2.964,.055,.15),s(h,1.096,-.01,.231,3.019,.052,.162),s(h,.085,0,.142,4.09,1.184),s(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,Ds,2.62,2);s(h,h+.036,-.016,.182,3.043,.062),s(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,o.len-.126]){const v=_o(o);v(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),v(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function nd(t,o){const e=dl,n={rise:1.17,courses:7};for(let a=0;a<Kn.length-1;a++){const h=a===1?Math.max(o,e+2.22+n.rise+.105-.55):o,u=Ac(Kn[a],Kn[a+1],h),{p:v,q:m}=u;t.painted.quad([m[0],e,m[1]],[v[0],e,v[1]],[v[0],o,v[1]],[m[0],o,m[1]]),h>o&&_o(u)(t.stucco,-.02,u.len+.02,-.22,0,o,h),y1(t,u)}const s=Ac(Kn[1],Kn[2],o),{opening:c}=pl(t,s);t.terra.horizontal([...p1,...Kn.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])c(a,.443,e,e+2.055,2,.099,.052);fl(t,s,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Nc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function ad(t,o,e,n){const s=No,c=2.91,a=.715,h=.935,u=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*i],v=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,s,c),t.timberDark.seed=10;for(let l=0;l<4;l++){const i=n-a+l*a/2;qo(t,e,i+.004,i+a/2-.004,s+.018,c-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=v;for(const l of[-1,1]){const i=n+l*a,f=n+l*h;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,s,3)}const m=l=>c-.1*(l/a)**2;for(let l=0;l<16;l++){const i=a*(l/8-1),f=a*((l+1)/8-1),r=m(i),p=m(f);t.painted.quad(u(f,.345,p),u(i,.345,r),u(i,.345,3),u(f,.345,3)),t.painted.quad(u(f,.345,p),u(f,0,p),u(i,0,r),u(i,.345,r))}const d=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(u(-l,0,f),u(-l,i,f),u(l,i,f),u(l,0,f))};d(1.04,.915,3,3.105),d(1.165,1.018,3.105,3.18)}function cd(t,o,e,n){if(!Nc(o))return;const s=3.4,c=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,c);for(const l of[-1,1]){const i=n+l*.212;qo(t,e,i-.206,i+.206,s+.008,c-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,s+1.29,s+1.35)}const a=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>c-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),f=.85*((l+1)/13-.5),r=h(i),p=h(f);t.painted.quad(a(f,p,.17),a(i,r,.17),a(i,c,.17),a(f,c,.17)),t.painted.quad(a(f,p,.17),a(f,p,0),a(i,r,0),a(i,r,.17))}const u=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(a(-l,f,0),a(-l,f,i),a(l,f,i),a(l,f,0))};u(.61,.25,c+.17,c+.228),u(.533,.182,c+.228,c+.352),u(.688,.32,c+.352,c+.422);const v=(l,i,f)=>[a(-l,f,0),a(l,f,0),a(l,f,i),a(-l,f,i)],m=v(.56,.226,c+.422),d=v(.406,.136,c+.623);for(let l=1;l<4;l++){const i=(l+1)%4;t.painted.quad(m[l],m[i],d[i],d[l])}t.painted.quad(d[0],d[1],d[2],d[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)ll(o,n-.91+l*.12,3.755,.91)}function rd(t,o){const e=Bo.awnings.find(d=>d.id==="np-awning-blue-stripes"),n=_o(o),s=o.len/2,c=o.len*75/328,a=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l],h=No,u=h+e.height+e.drop,v=u+.17,m=Math.min(o.H-.35,5.54);for(const[d,l]of[[h,u-.44],[v,m]]){n(t.timberDark,s-c,s+c,-.01,.024,d,l+.105);for(let w=0;w<4;w++){const b=s-c+w*c/2;qo(t,n,b+.005,b+c/2-.005,d,l,.022)}for(const w of[-1,1]){const b=s+w*(c+.105);n(t.painted,b-.105,b+.105,-.01,.155,d,l+.12)}const i=c+.21,f=w=>l+.095*(1-((w-s)/i)**2),r=d===v?.32:.21,p=d===v?.224:.2;for(let w=0;w<16;w++){const b=s-i+w*i/8,x=b+i/8,z=f(b),y=f(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,r,y+.15),a(b,r,z+.15),a(b,r,z+p),a(x,r,y+p)),S.quad(a(x,r,y+p),a(b,r,z+p),a(b,0,z+p),a(x,0,y+p)),S.quad(a(x,r,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,r,z+.15))}for(const w of[-1,1]){const b=s+w*i;if(d===v){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(r,l+.15,l+p)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,s-c-.26,s+c+.26,-.01,.275,v-.1,v);for(const d of[v+.06,v+.76]){n(t.ironB,s-c-.08,s+c+.08,.215,.242,d,d+.026);for(const l of[-1,1]){const i=s+l*(c+.07);n(t.ironB,i-.012,i+.012,.14,.24,d,d+.026)}}for(let d=-8;d<=8;d++){const l=s+d*c/8;n(t.ironB,l-.009,l+.009,.219,.237,v,v+.78),d%2===0&&Math.abs(d)<8&&ll(o,l,v+.39,.228)}}function id(t){const o=Bo.arches.find(z=>z.id==="np-alley-arch"),[e,n]=o.from,[s,c]=o.to,a=Math.hypot(s-e,c-n),h=a/2,u=o.depth/2,v=(s-e)/a,m=(c-n)/a,d=(h*h+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-d+Math.sqrt(d*d-z*z),i=(v*(-184.11-s)+m*(4.2-c))/(-m*(-184.11-s)+v*(4.2-c)),f=z=>Math.max(-u,(z-h+.002)/i),r=(z,y,S)=>[e+v*(z+h)-m*y,S,n+m*(z+h)+v*y],p=t.painted,w=z=>[r(z,f(z),l(z)),r(z,u,l(z)),r(z,u,l(z)-.04),r(z,f(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*i),b.sort((z,y)=>z-y);let x=w(-h);p.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;p.quad(x[S],x[M],y[M],y[S])}x=y}p.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([T,E])=>r(y+T,E,-.03)),A=M.map(([T,E])=>r(y+T,E,l(y+T)-.035));for(let T=0;T<4;T++){const E=(T+1)%4;p.quad(k[T],k[E],A[E],A[T])}p.quad(A[0],A[1],A[2],A[3])}}function Ki(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=Bo.awnings.find(w=>w.id===e),[s,c]=n.wall,a=Math.hypot(c[0]-s[0],c[1]-s[1]),h=[(c[0]-s[0])/a,(c[1]-s[1])/a],u=n.out,v=_o({p:s,d:h,n:u}),m=o?n.depth:Math.min(1.85,n.depth),d=(o?No:1.22-.82)+n.height+n.drop,l=d-n.drop*m/n.depth,i=new ye,f=(w,b,x)=>[s[0]+h[0]*w+u[0]*b,x,s[1]+h[1]*w+u[1]*b],r=f(0,m,l),p=f(a,m,l);i.quad(r,p,f(a,0,d),f(0,0,d)),i.quad(f(0,m,l-.22),f(a,m,l-.22),p,r),v(t.painted,0,a,-.018,.065,d-.055,d+.028),v(t.painted,0,a,m-.072,m+.008,l-.04,l+.02);for(const w of[.06,a-.06])v(t.ironB,w-.014,w+.014,-.01,.046,l-.04,d),v(t.ironB,w-.014,w+.014,.045,m-.06,l-.035,l-.008);return i}function Ec(t,o,e,n,s,c,a,h){for(const r of[e,n-.05])o(h,r,r+.05,a,a+.035,s,c);for(const r of[s,c-.06])o(h,e+.05,n-.05,a,a+.035,r,r+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,v=e+.046,m=n-.046,d=(r,p,w)=>[t.p[0]+r*t.d[0]+(a+p)*t.n[0],w,t.p[1]+r*t.d[1]+(a+p)*t.n[1]],l=Math.round((c-s-.12)/.055),i=(c-s-.12)/l,f=h.seed;f===12&&(h.seed=14);for(let r=0;r<l;r++){const p=s+.06+r*i,w=[[.033,p],[.011,p+i],[.002,p+i],[.024,p]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?v:m,k=u?m:v;h.quad(d(M,x,z),d(k,x,z),d(k,y,S),d(M,y,S))}}h.seed=f}function ld(t,o,e){const[n,s]=Bo.awnings.find(v=>v.id==="np-awning-grey").wall,c=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,h=Xa,u=h+2.21;e(t.glass,c-a,c+a,-.01,.012,h,u),e(t.timberDark,c-.028,c+.028,.008,.052,h,u),e(t.timberDark,c-a,c+a,.008,.05,h,h+.095),e(t.timberDark,c-a,c+a,.008,.05,u-.074,u),e(t.painted,c-a-.08,c+a+.08,-.008,.135,h,h+.031),e(t.painted,c-a-.08,c+a+.08,-.008,.118,u,u+.093);for(const v of[-1,1]){const m=c+v*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,u);const d=m-v*.05;e(t.timber,d-.012,d+.012,.01,.038,h+.095,u-.074),e(t.timberDark,d-.009,d+.009,.037,.048,h+.095,u-.074);const l=m+v*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),Ec(o,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const i of[h+.26,u-.26])e(t.ironB,m-.054,m+.054,.036,.086,i,i+.047)}}function hd(t,o,e,n,s){const c=a=>{const h=a.map(([i,f,r])=>{const p=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,i,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[p(f,r),p(-f,r),p(-f,-.008),p(f,-.008)]}),u=t.painted,[v,m,d,l]=h[0];u.quad(l,d,m,v);for(let i=1;i<h.length;i++){const f=h[i-1],r=h[i];for(let p=0;p<3;p++)u.quad(f[p],f[p+1],r[p+1],r[p])}u.quad(...h[h.length-1])};c([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),c([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function fd(t,o,e,n){const s=_o(o),c=o.len;if(c<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,u=Zf.some(({box:[l,i,f,r],facing:p})=>a>=l&&a<=f&&h>=i&&h<=r&&p[0]*o.n[0]+p[1]*o.n[1]>.5),v=Math.max(1,Math.floor((c-.6)/2.5)),m=c/v,d=o.H>4.5;for(let l=0;l<v;l++){const i=m*(l+.5),f=Cr(o),r=l===0&&f?3.62:3.4,p=Qf(o),w=o.kind==="pool"&&Nc(o),b=f&&l===0||p||w?Lo([...Object.values(t).map(y=>y.idx),$a,no]):void 0,x=e();if(x<.42?(Rs(t,s,i,.95,.85,1.95),e()<.6&&(qo(t,s,i-.46,i-.01,.86,1.94,.008),qo(t,s,i+.01,i+.46,.86,1.94,.008)),Pc(t,s,i,.95,.85,1.95,.26),e()<.5&&rl(t,s,i+.85,.32)):x<.62?Vf(t,s,i,e()<.5?1:1.4,e):x<.78&&(Rs(t,s,i,.6,1.25,1.85),Pc(t,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!u&&!p){const y=Math.min(1,m*.42);Ff(t,o,i-y,i+y,2.45,1.15)}b&&(b(),w?ad(t,o,s,i):p?td(t,o,s):ld(t,o,s));const z=f||p?Lo([...Object.values(t).map(y=>y.idx),$a,no]):void 0;if(d&&o.kind==="pool"&&e()<.5)u?Rs(t,s,i,.85,r,5.45):Nf(t,o,i,3.3,Math.min(1.9,m*.8));else if(d){const y=e();if(y<.55){Rs(t,s,i,.9,3.55,4.85);const S=Zi(e)*1.3+.15,M=Zi(e)*1.3+.15;Xi(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),Xi(t,o,i+.58,.46,3.55,4.85,M,1)}else y<.75?u?Rs(t,s,i,.85,r,5.45):Yf(t,s,i,3.3):y<.85&&(Rs(t,s,i,.9,3.55,4.85),qo(t,s,i-.46,i-.01,3.56,4.84,.06),qo(t,s,i+.01,i+.46,3.56,4.84,.06))}if(z==null||z(),d&&f&&l!==1){const y=l===0?c*39/355:.75,S=r+1.24;Rs(t,s,i,y*2,r,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const T=i+M*(A*y/2+.006),E=i+M*((A+1)*y/2-.006);Ec(o,s,Math.min(T,E),Math.max(T,E),r+.012,S-.005,.026,t.timberDark)}const k=i+M*y;s(t.timberDark,Math.min(i,k),Math.max(i,k),.056,.071,r+.58,r+.64)}else{const k=i+M*(y+.12),A=k+M*.32;s(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,r,S),qo(t,s,Math.min(k,A),Math.max(k,A),r,S,.012,t.timberDark)}l===2&&hd(t,o,i,r,S)}d&&o.kind==="pool"&&cd(t,o,s,i),l%3===1&&e()<.7&&Xf(t,s,Math.min(c-.3,i+m*.5),2.25,n,o)}c>3&&e()<.75&&Rr(t,s,.25,o.H),c>7&&e()<.5&&Rr(t,s,c-.25,o.H)}function Zi(t){return t()}function y1(t,o){const e=_o(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function e1(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),c=(.55+s)*.4,a=o.H-.06,h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=h(-.05,.55),v=h(o.len+.05,.55),m=h(o.len+.05,-s),d=h(-.05,-s),l=Math.hypot(.55+s,c);t.roof.quadUV([u[0],a,u[1]],[v[0],a,v[1]],[m[0],a+c,m[1]],[d[0],a+c,d[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([v[0],a-.05,v[1]],[u[0],a-.05,u[1]],[d[0],a+c-.05,d[1]],[m[0],a+c-.05,m[1]]),t.soffit.quad([u[0],a-.05,u[1]],[v[0],a-.05,v[1]],[m[0],a+c-.05,m[1]],[d[0],a+c-.05,d[1]]);const i=_o(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,r]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const w=new jo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*p-o.n[0]*.028,a+.018,r+o.d[1]*p-o.n[1]*.028),Aa.push(w)}}i(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+c),i(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+c-.02,a+c+.07),i(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+c+.07,a+c+.12);for(const f of[-.05,o.len+.05]){const r=h(f,.55),p=h(f,-s);t.stucco.quad([r[0],a-.05,r[1]],[p[0],a-.05,p[1]],[p[0],a+c-.03,p[1]],[r[0],a-.03,r[1]]),t.stucco.quad([r[0],a-.03,r[1]],[p[0],a+c-.03,p[1]],[p[0],a-.05,p[1]],[r[0],a-.05,r[1]])}}function Un(t,o,e,n,s,c,a,h,u=c){const v=new $s;v.moveTo(-e,n),v.lineTo(-c,n),v.lineTo(-c,a),v.absellipse(0,a,c,u,Math.PI,0,!0),v.lineTo(c,n),v.lineTo(e,n),v.lineTo(e,s),v.lineTo(-e,s),v.lineTo(-e,n);const m=new Zs(v,{depth:h,bevelEnabled:!1,curveSegments:28}),[d,l]=pt(t,o,0),i=new go().makeBasis(new ht(t.az,0,-t.ax),new ht(0,1,0),new ht(t.ax,0,t.az));return i.setPosition(d,0,l),m.applyMatrix4(i),m}function ze(t,o,e,n,s,c,a,h){const[u,v]=pt(o,(e+n)/2,(s+c)/2);t.obox(u,v,o.ax,o.az,n-e,c-s,a,h)}function dd(t){const o=new ye,e=new ns;e.name="architecture";const n=new ye,s={stucco:new ye,painted:new ye,glass:new ye,timber:new ye,timberDark:new ye,ironG:new ye,ironB:new ye,terra:new ye,eaveClay:new ye,roof:new ye,lantern:new ye,ceramic:new ye,rubber:new ye,soffit:new ye,pane:new ye,awning:new ye,shutterG:new ye,coir:new ye,hose:new ye},c=[],a=[],h=[],u=[],v=_e(eo.origin,eo.along),m=[];no=[],Aa=[],$a=[];const d=Rf();for(const nt of P3)d.push([ls(nt)]);const l=Ln.filter(nt=>!nt.passage||nt.passage==="Calle Elena covered walkway").map(nt=>[ls(nt.ring),...nt.holes.map(ls)]);let i=[];try{i=li.difference(li.union(l[0],...l.slice(1)),...d)}catch(nt){console.warn("pilot: clipping failed",nt),i=l.map(lt=>lt)}const f=(nt,lt)=>{for(const Mt of Ln)if(io(nt,lt,Mt.ring)){const At=un(Mt.id)/4294967296;return Mt.floors>=2?5.75+At*.5:Mt.floors===1?3.15+At*.3:2.6}return 5.9};for(const nt of i){const lt=nt[0];if(Math.abs(es(lt))<1.5)continue;let Mt=0,At=0;for(const P0 of lt)Mt+=P0[0],At+=P0[1];Mt/=lt.length,At/=lt.length;let Dt=f(Mt,At);if(!io(Mt,At,lt)){const P0=lt[0],dt=lt[1];Dt=f((P0[0]+dt[0])/2+.01,(P0[1]+dt[1])/2+.01)}s.stucco.seed=un(String(Mt.toFixed(1)))%997/997;const It=Zt(un(Mt.toFixed(1)+"/"+At.toFixed(1)))()<.62,Et=nt.map((P0,dt)=>{const _t=P0.slice(0,-1),Tt=es(_t);return(dt===0?Tt>0:Tt<0)?_t:_t.slice().reverse()}),Yt=Et[0],Qt=Yt.findIndex(P0=>Vs(P0,lc[0])),z0=Qt>=0&&[...na,lc[3]].every((P0,dt)=>Vs(P0,Yt[(Qt+dt)%Yt.length]));z0&&od(s,Dt);const b0=Yt.findIndex(P0=>Vs(P0,p1[0])),S0=b0>=0&&p1.every((P0,dt)=>Vs(P0,Yt[(b0+dt)%Yt.length]));S0&&nd(s,Dt);for(const P0 of Et)for(let dt=0;dt<P0.length;dt++){const _t=z0&&P0===Yt&&(dt-Qt+P0.length)%P0.length<na.length,Tt=P0[dt],Ct=P0[(dt+1)%P0.length],p0=S0&&P0===Yt&&(dt-b0+P0.length)%P0.length<3,B0=p0&&Vs(Tt,p1[1])?1:[24,25].find(t0=>Vs(Tt,d1[t0])&&Vs(Ct,d1[t0+1])),ve=p0?dl:_t?hl:Dt,Wt=Ct[0]-Tt[0],e0=Ct[1]-Tt[1],s0=Math.hypot(Wt,e0);if(s0<.05)continue;const n0=[Wt/s0,e0/s0],Xt=[n0[1],-n0[0]],[m0,w0]=U0(Po,(Tt[0]+Ct[0])/2,(Tt[1]+Ct[1])/2),v0=p0||B0?s.painted:m0>-2&&m0<32&&Math.abs(w0)<12?n:s.stucco,C0=il(Tt,Ct);C0?$f(s,{p:Tt,d:n0,n:Xt,len:s0,H:Dt},C0==="loggia"):v0.quad([Ct[0],-.02,Ct[1]],[Tt[0],-.02,Tt[1]],[Tt[0],ve,Tt[1]],[Ct[0],ve,Ct[1]],0,-.02);const g0=(Tt[0]+Ct[0])/2+Xt[0]*.5,c0=(Tt[1]+Ct[1])/2+Xt[1]*.5;if(A3(g0,c0))continue;let R0="back";for(const t0 of Gs)jn(t0,g0,c0).d<t0.front+.6&&(R0="lane");g0>De.x0&&g0<De.x1&&c0>De.z0&&c0<De.z1&&(R0="pool");{const t0=c0>68?qr:Tr,h0=t0[0]-g0,ie=t0[1]-c0,H0=Math.hypot(h0,ie);R0==="back"&&H0<30&&(h0*Xt[0]+ie*Xt[1])/H0>.55&&s0>2.5&&(R0="pool")}const te=fs(Zo[0],g0,c0,.6)||fs(Zo[1],g0,c0,.8)||fs(Zo[3],g0,c0,.8);te&&(R0="back");const ge=a3(g0,c0)||B0?Lo([...Object.values(s).map(t0=>t0.idx),no,Aa,a,$a]):void 0,G0={p:Tt,q:Ct,d:n0,n:Xt,len:s0,H:Dt,kind:R0};let Ht=.2;{const t0=(Tt[0]+Ct[0])/2,h0=(Tt[1]+Ct[1])/2;for(;Ht<8&&io(t0-Xt[0]*Ht,h0-Xt[1]*Ht,lt);)Ht+=.2}if(R0==="back"&&!te&&P0===Et[0]&&s0>2.4){const t0=(Tt[0]+Ct[0])/2+Xt[0]*1.6,h0=(Tt[1]+Ct[1])/2+Xt[1]*1.6;let H0=t0>r1.x0-12&&t0<r1.x1+12&&h0>r1.z0-12&&h0<r1.z1+12&&!Yi(i,t0,h0);for(const Z0 of Zo)fs(Z0,t0,h0,.6)&&(H0=!1);H0&&Of(s,G0,Zt(un("b"+Tt[0].toFixed(2)+","+Tt[1].toFixed(2))))}if(Jf(G0))rd(s,G0),h.push({p:Tt,q:Ct,n:Xt,top:Math.min(Dt,3.2)});else if(R0==="lane"||R0==="pool"){const t0=Zt(un(Tt[0].toFixed(2)+","+Tt[1].toFixed(2)));fd(s,G0,t0,a),t0()<.35&&s0>2&&h.push({p:Tt,q:Ct,n:Xt,top:Math.min(Dt,3.2),shadeHost:Cr(G0)})}if(p0||B0){ge==null||ge(),B0&&sd(s,G0,B0),p0||y1(s,G0);continue}_t||P0!==Et[0]||(Cr(G0)||ed(G0)||Nc(G0)||Vs(Tt,d1[26])&&Vs(Ct,d1[27])?y1(s,G0):It||R0==="lane"||R0==="pool"?s0>.8&&e1(s,G0,Ht/2-.05):C0==="loggia"?Uf(s,G0):s0>.3&&y1(s,G0)),ge==null||ge()}if(It&&Math.abs(es(lt))>28&&io(Mt,At,lt)){const P0=Zt(un("ch"+Mt.toFixed(1))),dt=Mt+(P0()-.5)*1.5,_t=At+(P0()-.5)*1.5;io(dt,_t,lt)&&Hf(s,dt,_t,Dt-.1,1.7+P0()*.5)}try{const P0=z0?lc.slice(0,3).concat([...Yt.slice(Qt),...Yt.slice(0,Qt)].slice(na.length)):S0?Kn.concat([...Yt.slice(b0),...Yt.slice(0,b0)].slice(p1.length)):Yt;s.painted.horizontal(P0,Dt,!0,void 0,Et.slice(1))}catch{}}const r=M0,p=6.15,w=ps;s.painted.horizontal(Be(r,0,w,-X0-.26,X0+.26),sn,!1),ze(s.stucco,r,0,w,-X0-.3,X0+.3,sn,p);const{risers:b,rampLength:x,rampAcross:z}=uo.level,y=(nt,lt,Mt,At)=>{const Dt=Be(r,nt,lt,Mt,At);for(let It=0;It<4;It++){const[Et,Yt]=Dt[It],[Qt,z0]=Dt[(It+1)%4];s.terra.quad([Et,0,Yt],[Et,$0,Yt],[Qt,$0,z0],[Qt,0,z0])}s.terra.horizontal(Dt,0,!1)};y(b[2]+.04,w,-X0,z[0]),y(uo.level.rampLength,w,z[0],X0),y(ro.a0,ro.a1,-ro.hw,ro.hw);const S=$0/b.length;for(let nt=0;nt<2;nt++){const lt=b[nt];ze(s.painted,r,lt,b[nt+1],-X0,z[0],0,(nt+1)*S-.03),ze(s.terra,r,lt+.04,b[nt+1],-X0,z[0],(nt+1)*S-.03,(nt+1)*S),ze(s.painted,r,lt,lt+.04,-X0,z[0],(nt+1)*S-.03,(nt+1)*S+.004)}ze(s.painted,r,b[2],b[2]+.04,-X0,z[0],0,$0+.004);{const nt=z[0],lt=X0,Mt=pt(r,0,nt),At=pt(r,0,lt),Dt=pt(r,x,nt),It=pt(r,x,lt);s.rubber.quad([Mt[0],0,Mt[1]],[At[0],0,At[1]],[At[0],.005,At[1]],[Mt[0],.005,Mt[1]]),s.rubber.quad([Mt[0],.005,Mt[1]],[At[0],.005,At[1]],[It[0],$0,It[1]],[Dt[0],$0,Dt[1]]),s.painted.quad([Mt[0],0,Mt[1]],[Dt[0],0,Dt[1]],[Dt[0],$0,Dt[1]],[Mt[0],.005,Mt[1]])}const M=[],k=X0-.05;M.push(Un(r,-.3,X0+.3,0,p,k,1.72,.3,k*al)),M.push(Un(r,w-.3,X0+.3,$0-.01,p,1.15,$0+1.42,.32));const A=new Set(M),T=(nt,lt)=>{const Mt=nt.map(([At,Dt])=>pt(r,At,Dt));s.painted.horizontal(Mt,lt,!1),s.painted.horizontal(Mt,lt+.08);for(let At=0;At<Mt.length;At++){const[Dt,It]=Mt[At],[Et,Yt]=Mt[(At+1)%Mt.length];s.painted.quad([Et,lt,Yt],[Dt,lt,It],[Dt,lt+.08,It],[Et,lt+.08,Yt])}};for(const nt of[-1,1]){const lt=X0+.004,Mt=ro.hw+.004,At=[[w-.36,1.11],[w+.08,1.11],[w+.08,Mt],[w+.016,Mt],[w+.016,1.154],[w-.296,1.154],[w-.296,lt],[w-.36,lt]];nt<0&&At.reverse(),T(At.map(([Dt,It])=>[Dt,It*nt]),$0+1.37)}T([[-.36,-X0-.3],[-.28,-X0-.296],[-.28,-X0+.046],[-.36,-X0+.05]],1.67);const E=ro;ze(s.stucco,r,E.a0,E.a1+.3,-E.hw-.3,-E.hw,0,3.4);const G=(nt,lt,Mt,At,Dt,It,Et)=>{const Yt=Dt>0?Math.min(Mt,E.a1-.205):Mt;ze(nt,r,lt,Yt,E.hw-Dt,E.hw-At,It,Et),It>0&&nt.horizontal(Be(r,lt,Yt,E.hw-Dt,E.hw-At),It,!1)},P=.165;G(s.stucco,E.a0,E.a1+.3,-.3,-P,0,3.4);let I=E.a0;for(const[nt,lt,Mt,At]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Dt=nt-lt,It=nt+lt;G(s.stucco,I,Dt,-P,0,0,3.4),G(s.terra,Dt,It,-P,0,0,$0+.04);const Et=new $s;Et.moveTo(-lt,Mt),Et.quadraticCurveTo(0,Mt+2*At,lt,Mt),Et.lineTo(lt,3.4),Et.lineTo(-lt,3.4),Et.closePath();const Yt=new Zs(Et,{depth:P,bevelEnabled:!1,curveSegments:16}),[Qt,z0]=pt(r,nt,E.hw);Yt.applyMatrix4(new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Qt,0,z0)),M.push(Yt);for(let b0=0;b0<8;b0++){const S0=1.38+.084*b0;G(s.ceramic,nt-.04,nt+.04,-P,-P+.012,S0,S0+.081)}I=It}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,I,12.33,-P,0,0,3.4),G(s.stucco,12.71,E.a1+.3,-P,0,0,3.4),G(s.stucco,12.33,12.71,-P,0,0,.82),G(s.stucco,12.33,12.71,-P,0,2.46,3.4),G(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Pc(s,G,12.52,.38,.85,2.43,.095,!0);const q=s1.opening/2+s1.pierWidth/2,L=.075,R=q-s1.pierWidth/2,D=(R+L)/2,j=$0+2,C=j-$0-.06,F=C/2,K=E.a1;for(const nt of[-q,0,q]){const lt=nt===0?L:s1.pierWidth/2;ze(s.painted,r,K-.13,K+.13,nt-lt,nt+lt,$0,j),ze(s.painted,r,K-.17,K+.17,nt-lt-.04,nt+lt+.04,j-.055,j)}const ot=(nt,lt,Mt,At,Dt,It)=>{const Et=Yt=>{const Qt=Math.abs(Yt),z0=Qt<At?Qt/At:1+(Qt-At)/(Mt-At);return Dt+It*(.74-.26*Math.cos(z0*Math.PI))};for(const Yt of[!1,!0]){const Qt=new $s,z0=Yt?.36:.28;Qt.moveTo(-Mt,Yt?Et(-Mt)-.044:Dt);for(let dt=1;dt<=24;dt++){const _t=Mt*(dt/12-1);Qt.lineTo(_t,Yt?Et(_t)-.044:Dt)}for(let dt=24;dt>=0;dt--){const _t=Mt*(dt/12-1);Qt.lineTo(_t,Et(_t)-(Yt?0:.044))}Qt.closePath();const b0=new Zs(Qt,{depth:z0,bevelEnabled:!1}),[S0,P0]=pt(r,nt-z0/2,lt);b0.applyMatrix4(new go().makeBasis(new ht(-r.cx,0,-r.cz),new ht(0,1,0),new ht(r.ax,0,r.az)).setPosition(S0,0,P0)),M.push(b0)}};ot(K,0,E.hw,D,j,.16);for(const nt of[-1,1]){const lt=nt*D,Mt=(R-L)/2,At=lt-.0425,Dt=lt+.0425,It=j+.014;ze(s.ironB,r,K-.151,K-.138,At,Dt,It,It+.08),s.ironB.horizontal(Be(r,K-.151,K-.138,At,Dt),It,!1);const Et=(z0,b0,S0,P0)=>ze(s.ironB,r,K-b0,K+b0,lt+z0-b0,lt+z0+b0,$0+S0,$0+P0);for(const z0 of[-1,1]){Et(z0*(Mt-.02),.019,.05,C);const b0=z0*(Mt-.02)*.63;Et(b0,.011,.05,F-.042),Et(b0,.011,F+.042,C);const[S0,P0]=pt(r,K,lt+b0),dt=new gn(.045,.01,6,16);dt.rotateY(Math.atan2(-r.cz,r.cx)).translate(S0,$0+F,P0),no.push(dt),Et(z0*(Mt-.02)*.31,.009,.05,C);for(const _t of[-1,1]){const Tt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ct,p0])=>{const[B0,ve]=pt(r,K,lt+z0*Ct);return new ht(B0,$0+F+_t*p0,ve)});no.push(new Cn(new Mn(Tt),14,.007,5,!1))}}Et(0,.01,.05,C);const Yt=lt+nt*(Mt-.02),Qt=lt-nt*(Mt-.055);ze(s.ironB,r,K-.041,K+.029,Qt-.05,Qt+.05,$0+F-.15,$0+F+.025);for(const z0 of[.17,C-.405]){ze(s.ironB,r,K-.031,K+.031,Yt-.049,Yt+.049,$0+z0,$0+z0+.045);const[b0,S0]=pt(r,K-.028,Yt);no.push(zs([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],b0,$0+z0-.02,S0,10))}for(const z0 of[.05,C-.045])ze(s.ironB,r,K-.034,K+.034,lt-Mt,lt+Mt,$0+z0,$0+z0+.045)}const X=Io,it=$0+2.25;for(const nt of[-1,1]){const lt=(Dt,It,Et,Yt,Qt,z0,b0)=>ze(Dt,r,It,Et,nt>0?Yt:-Qt,nt>0?Qt:-Yt,z0,b0);lt(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,0,it),lt(s.painted,X.a0,X.a1+.3,X.hw-.04,X.hw+.34,it,it+.07),lt(s.painted,X.a0+.3,X.a1-.3,X.path,X.path+.1,$0,$0+.16);const Mt=pt(r,nt>0?X.a0+.4:X.a1-.4,nt*X.hw),At=pt(r,nt>0?X.a1-.4:X.a0+.4,nt*X.hw);h.push({p:Mt,q:At,n:[-r.cx*nt,-r.cz*nt],top:it+.05});for(let Dt=X.a0+.6;Dt<X.a1-.4;Dt+=.6){const[It,Et]=pt(r,Dt,nt*(X.path+X.hw)/2+nt*.05);u.push({x:It,z:Et,nx:r.cx*nt,nz:r.cz*nt,width:X.hw-X.path-.12,lane:"garden",s:Dt})}}for(const nt of[-1,1]){const lt=(Dt,It,Et,Yt,Qt,z0,b0)=>ze(Dt,r,It,Et,nt>0?Yt:-Qt,nt>0?Qt:-Yt,z0,b0);lt(s.stucco,E.a0,E.a1+.3,E.hw,E.hw+.3,3.4,6.14),lt(s.painted,E.a0,E.a1+.32,E.hw-.025,E.hw+.32,6.14,6.22),lt(s.stucco,E.a1+.1,E.a1+.3,E.hw+.3,X.hw,0,6.14),lt(s.painted,E.a1+.08,E.a1+.32,E.hw+.32,X.hw,6.14,6.22),lt(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,it+.07,6.14),lt(s.painted,X.a0,X.a1+.3,X.hw-.025,X.hw+.32,6.14,6.22);const Mt=E.a1-(nt>0?.98:1.38),At=nt>0?3.63:3.82;lt(s.timberDark,Mt-.44,Mt+.44,E.hw-.055,E.hw,At,5.25);for(let Dt=0;Dt<2;Dt++){const It=Mt-.395+.405*Dt;lt(s.shutterG,It,It+.385,E.hw-.071,E.hw-.055,At+.04,5.21)}lt(s.terra,Mt-.5,Mt+.5,E.hw-.2,E.hw,At-.065,At),s.painted.horizontal(Be(r,Mt-.5,Mt+.5,nt*E.hw,nt*(E.hw-.2)),At-.065,!1);for(let Dt=-4;Dt<=4;Dt++)lt(s.ironB,Mt+Dt*.11-.009,Mt+Dt*.11+.009,E.hw-.168,E.hw-.15,At,At+.88);lt(s.ironB,Mt-.46,Mt+.46,E.hw-.18,E.hw-.14,At+.88,At+.915);for(const Dt of[Mt-.46,Mt+.44])lt(s.ironB,Dt,Dt+.02,E.hw-.14,E.hw,At+.88,At+.915)}{const Mt=(At,Dt,It,Et,Yt,Qt)=>ze(At,r,27.85-Et,27.85+Et,-.52+Dt,-.52+It,Yt,Qt);for(const At of[-1,1]){const Dt=At*.575;Mt(s.painted,Math.min(.99*At,1.54*At),Math.max(.99*At,1.54*At),.14,0,2.56);for(let It=-3;It<=3;It++){const Et=Dt+It*.135;Mt(s.ironB,Et-.013,Et+.013,.017,.04,2.3)}for(const It of[.04,2.26])Mt(s.ironB,Dt-.415,Dt+.415,.021,It,It+.04);if(At<0)for(let It=0;It<6;It++){const Et=Dt-.405+It*.135;ze(s.timber,r,27.85+.028,27.85+.075,-.52+Et,-.52+Et+.133,0,2.3)}}Mt(s.painted,-.16,.16,.14,0,2.3),Mt(s.painted,-.99,.99,.14,2.3,2.56),ot(27.85,-.52,1.27,.575,2.56,.16),ze(s.painted,r,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),ze(s.stucco,r,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const at=Ln.find(nt=>nt.id==="6265201UF1366N_part2");if(at){const[nt,lt]=[...at.ring].sort((_t,Tt)=>U0(r,..._t)[0]-U0(r,...Tt)[0]).slice(0,2).sort((_t,Tt)=>U0(r,..._t)[1]-U0(r,...Tt)[1]),Mt=lt[0]-nt[0],At=lt[1]-nt[1],Dt=Math.hypot(Mt,At),It=Dt/2,Et=_e([(nt[0]+lt[0])/2,(nt[1]+lt[1])/2],[At,-Mt]),Yt=(_t,Tt,Ct,p0,B0,ve,Wt)=>ze(_t,Et,Tt,Ct,p0,B0,ve,Wt),Qt=2.17,z0=1.08,b0=4.22,S0=5.7,P0=6.06,dt=2.2;M.push(Un(Et,0,It,0,b0,z0,Qt,.32)),Yt(s.stucco,.32,dt,-It,It,Qt+z0,P0),s.soffit.horizontal(Be(Et,.32,dt,-z0,z0),Qt+z0,!1),Yt(s.painted,0,.32,-It,It,S0,P0),Yt(s.painted,-.035,.32,-.083,.083,b0,S0),Yt(s.painted,-.055,0,-It,It,S0,S0+.07),Yt(s.painted,-.052,0,-It,It,b0-.1,b0),Yt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Yt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Yt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Yt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Yt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const _t of[-.092,.092])Yt(s.ironB,-.353,-.329,_t-.012,_t+.012,3.51,3.83);for(const _t of[-1,1]){const Tt=(Ct,p0,B0,ve,Wt,e0,s0)=>Yt(Ct,p0,B0,_t>0?ve:-Wt,_t>0?Wt:-ve,e0,s0);Tt(s.stucco,.32,dt,z0,It,0,Qt+z0),Tt(s.painted,0,.32,It-.16,It,b0,S0),Tt(s.timberDark,.12,.32,.083,It-.16,b0,S0);for(let Ct=0;Ct<3;Ct++){const p0=(It-.3)/3,B0=.12+Ct*p0;if(Ct===2){Tt(s.timberDark,.065,.12,B0,B0+p0-.035,b0+.06,S0-.065);for(let ve=0;ve<18;ve++){const Wt=b0+.092+.074*ve;Tt(s.timber,.043,.065,B0+.023,B0+p0-.058,Wt,Wt+.042)}}else Tt(s.glass,.1,.12,B0,B0+p0-.035,b0+.06,S0-.065);Ct<2&&Tt(s.timberDark,.085,.1,B0,B0+p0-.035,b0+.67,b0+.703)}}for(const _t of[-1,1]){const Tt=_t<0?-It+.16:.083,Ct=_t<0?-.083:It-.16;Yt(s.painted,-.075,.12,Tt,Ct,b0,b0+.045),s.painted.horizontal(Be(Et,-.075,0,Tt,Ct),b0,!1)}for(let _t=0;_t<16;_t++){const[Tt,Ct]=pt(Et,-.589,(_t-7.5)*Dt/16),p0=new gn(.074,.012,5,9,Math.PI);p0.rotateY(Math.atan2(-Et.cz,Et.cx)).translate(Tt,P0-.081,Ct),Aa.push(p0)}e1(s,{p:lt,d:[-Et.cx,-Et.cz],n:[-Et.ax,-Et.az],len:Dt,H:P0},1.7)}ze(s.painted,r,X.a1-.032,X.a1+.232,-1.7,X.hw,it,it+.055),y(X.a0,X.a1+.3,-1.7,X.hw),ze(s.painted,r,X.a1,X.a1+.2,-1.7,X.hw,$0,it),h.push({p:pt(r,E.a0+.2,E.hw),q:pt(r,E.a1-.2,E.hw),n:[-r.cx,-r.cz],top:3.4}),h.push({p:pt(r,E.a1-.2,-E.hw),q:pt(r,E.a0+.2,-E.hw),n:[r.cx,r.cz],top:3.4});const gt=[],Gt=[],Ot=new ye,jt=new ye,Jt=(nt,lt,Mt,At)=>{const[Dt,It]=pt(r,nt,lt),Et=new ht(-Math.sign(lt)*r.cx,0,-Math.sign(lt)*r.cz),Yt=new en().setFromUnitVectors(new ht(0,1,0),Et),Qt=zs([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);gt.push(Qt.applyQuaternion(Yt).translate(Dt,$0+Mt,It)),gt.push(new Ia(At,14,10).translate(Dt+.045*Et.x,$0+Mt,It+.045*Et.z))};for(const{side:nt,along:lt,width:Mt,height:At,bays:Dt}of Oa){const It=(dt,_t,Tt,Ct,p0,B0,ve)=>ze(dt,r,_t,Tt,nt*X0-Math.max(nt*Ct,nt*p0),nt*X0-Math.min(nt*Ct,nt*p0),$0+B0,$0+ve),Et=lt-Mt/2,Yt=lt+Mt/2,Qt=6.55,z0=fa/2,b0=Dt[0]-z0,S0=Dt[1]+z0;for(const[dt,_t]of[[0,b0],[Dt[0]+z0,Et-.1],[Yt+.1,Dt[1]-z0],[S0,Qt-.44],[Qt+.44,w]])if(nt<0&&dt===0){const Tt=b[1],Ct=_t-.16,p0=-Va-.06;It(s.painted,dt,Tt,p0,0,-$0,2.65),It(s.painted,Tt,Ct,p0,-.18,-$0,2.65),It(s.painted,Ct,_t,p0,0,-$0,2.65),It(s.painted,Tt,Ct,-.18,0,-$0,-.008),It(s.terra,Tt,Ct,-.18,0,-.008,0)}else It(s.painted,dt,_t,-Va-.06,0,-$0,2.65);It(Ot,b0,S0,-.025,.016,-.04,_s),It(s.painted,Et-.1,Yt+.1,-.3,0,At+.08,2.65),s.painted.horizontal(Be(r,Et-.1,Yt+.1,nt*X0,nt*(X0+.27)),$0+At+.08,!1),It(s.terra,Et-.1,Yt+.1,-.26,-.025,0,_s);for(const dt of Dt){const _t=dt-z0,Tt=dt+z0,Ct=Va,p0=_s;It(s.terra,_t,Tt,-Ct-.04,-.025,0,p0);const B0=new $s;B0.moveTo(-z0,2.1),B0.quadraticCurveTo(0,2.32,z0,2.1),B0.lineTo(z0,2.65),B0.lineTo(-z0,2.65),B0.closePath();const ve=new Zs(B0,{depth:Ct+.05,bevelEnabled:!1,curveSegments:18}),[Wt,e0]=pt(r,dt,nt*X0+Math.min(nt,0)*(Ct+.05));ve.applyMatrix4(new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Wt,$0,e0));const s0=new Ee(ve,t.painted);s0.castShadow=s0.receiveShadow=!0,e.add(s0);const n0=nt>0&&dt===Dt[1],Xt=n0?s.timberDark:s.timber,m0=(Ht,t0,h0,ie,H0,Z0,J0)=>It(Ht,dt+t0,dt+h0,ie-Ct,H0-Ct,p0+Z0,p0+J0);m0(s.timberDark,-z0,z0,-.07,-.015,0,2.14),m0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);const w0=Xt.seed;for(const Ht of[-1,1])m0(s.timberDark,Ht*.438-.023,Ht*.438+.023,-.016,.036,0,2.045),Xt.seed=2,m0(Xt,Ht*.373-.036,Ht*.373+.036,.007,.026,.02,1.98),Xt.seed=w0;const v0=.337;Xt.seed=3;for(const Ht of[.02,.82,1.9])m0(Xt,-v0,v0,.007,.026,Ht,Ht+.08);for(let Ht=0;Ht<6;Ht++){const t0=-.33+Ht*.11;Xt.seed=(n0?-1:1)*(4+Ht);for(const[h0,ie]of[[.1,.82],[.9,1.9]])m0(Xt,t0,t0+.106,.008,.017,h0,ie)}Xt.seed=w0;const C0=nt<0&&dt===Dt[1],g0=n0?1.52:1.36,c0=n0?no:Gt,R0=(Ht,t0,h0,ie,H0,Z0)=>{const J0=nt*(X0+Ct-H0),Pe=nt*(X0+Ct-ie);Ht.horizontal(Be(r,dt+t0,dt+h0,Math.min(J0,Pe),Math.max(J0,Pe)),$0+p0+Z0,!1)};R0(s.timberDark,-.415,.415,-.015,.008,.015),Xt.seed=3,R0(Xt,-.409,.409,.008,.026,.02);for(const Ht of[.82,1.9]){R0(Xt,-v0,v0,.017,.026,Ht),R0(Xt,-v0,-.33,.008,.017,Ht),R0(Xt,.326,v0,.008,.017,Ht);for(let t0=1;t0<6;t0++){const h0=-.33+t0*.11;R0(Xt,h0-.004,h0,.008,.017,Ht)}}if(Xt.seed=w0,n0)m0(s.ironB,-.096,.096,.016,.019,g0-.1,g0+.1),m0(s.glass,-.089,.089,.019,.021,g0-.093,g0+.093),R0(s.glass,-.089,.089,.019,.021,g0-.093),R0(s.ironB,-.096,.096,.017,.019,g0-.1),R0(s.ironB,-.004,0,.016,.017,g0-.1);else if(C0){const Ht=(h0,ie)=>[[-h0,-h0],[h0,-h0],[h0,h0],[-h0,h0]].map(([H0,Z0])=>{const[J0,Pe]=pt(r,dt+H0,-X0-Ct+ie);return[J0,$0+p0+g0+Z0,Pe]});let t0=Ht(.095,.008);for(const[h0,ie]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const H0=Ht(h0,ie);for(let Z0=0;Z0<4;Z0++){const J0=(Z0+1)%4;Xt.quad(t0[Z0],t0[J0],H0[J0],H0[Z0])}t0=H0}m0(s.glass,-.057,.057,.008,.02,g0-.057,g0+.057),R0(s.glass,-.057,.057,.017,.02,g0-.057)}else m0(s.glass,-.117,.117,.017,.02,1.23,1.49),R0(s.glass,-.117,.117,.017,.02,1.23);const te=n0?.008:.011,se=n0?.276:.36,ge=Ht=>{const t0=Ht.getAttribute("uv");for(let h0=0;h0<t0.count;h0++)t0.setX(h0,-512);c0.push(Ht)};if(C0){const[Ht,t0]=pt(r,dt,-X0-Ct),h0=new go().makeBasis(new ht(r.ax,0,r.az),new ht(0,1,0),new ht(r.cx,0,r.cz)).setPosition(Ht,$0+p0+g0,t0),ie=.045,H0=ie-.0068,Z0=ie+.0068,J0=[];for(let Ie=0;Ie<4;Ie++)for(const[Ae,we]of[[-Z0,-Z0],[-Z0,-.1343],[-H0,-.1343],[-H0,-Z0],[H0,-Z0],[H0,-.1343],[Z0,-.1343]])J0.push(new co(Ae,we).rotateAround(new co,Ie*Math.PI/2));const Pe=new $s(J0);Pe.holes.push(new Ul().moveTo(-H0,-H0).lineTo(-H0,H0).lineTo(H0,H0).lineTo(H0,-H0).closePath()),ge(new Zs(Pe,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(h0));for(const Ie of[-ie,ie])for(const Ae of[-.127,.127])for(const[we,Le]of[[Ie,Ae],[Ae,Ie]])ge(new $o(.012,.012,.02).translate(we,Le,.026).applyMatrix4(h0))}else for(const Ht of n0?[-.044,.044]:[-.11,0,.11]){const[t0,h0]=pt(r,dt+Ht,nt*(X0+Ct-(n0?.03:.034)));ge(new jo(te,te,se,10).translate(t0,$0+p0+g0,h0));for(const Pe of n0?[g0-.126,g0+.126]:[1.19,1.53]){const[Ie,Ae]=pt(r,dt+Ht,nt*(X0+Ct-.023));no.push(new Ia(.017,10,6).translate(Ie,$0+p0+Pe,Ae))}const[ie,H0]=pt(r,dt,nt*(X0+Ct-(n0?.044:.051))),Z0=new en().setFromUnitVectors(new ht(0,1,0),new ht(r.ax,0,r.az)),J0=n0?.008:.01;ge(new jo(J0,J0,se,10).applyQuaternion(Z0).translate(ie,$0+p0+g0+Ht,H0))}if(n0){const Ht=new $s;Ht.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const t0=new Ee(new Zs(Ht,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Ya(null,new y0(.012,.019,.038),"elenaBlankTile")),[h0,ie]=pt(r,dt,X0-.009);t0.name="elena-blank-tile",t0.position.set(h0,$0+2.325,ie),t0.rotation.y=Math.atan2(-r.az,r.ax),t0.receiveShadow=!0,e.add(t0);const H0=(we,Le)=>{const Ge=(Oe,Fe)=>{const[xe,je]=pt(r,dt+Oe,X0+Ct-Le);return[xe,$0+p0+Fe,je]},He=1.976+(we-.406);return[Ge(-we,0),Ge(-we,He),Ge(we,He),Ge(we,0)]};let Z0=H0(.406,.007);for(const[we,Le]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const Ge=H0(we,Le);for(let He=0;He<3;He++)Xt.quad(Z0[He],Ge[He],Ge[He+1],Z0[He+1],we,0);Z0=Ge}m0(s.ironB,-z0,-.431,.034,.078,1.49,1.61),s.ironB.horizontal(Be(r,_t,dt-.431,X0+Ct-.078,X0+Ct-.034),$0+p0+1.49,!1);const[J0,Pe]=pt(r,dt-.32,X0+Ct-.024),Ie=new en().setFromUnitVectors(new ht(0,1,0),new ht(-r.cx,0,-r.cz)),Ae=we=>zs(we,0,0,0,14).applyQuaternion(Ie).translate(J0,$0+p0+.86,Pe);no.push(Ae([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),gt.push(Ae([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else Jt(dt-.32,nt*(X0+Ct-.025),p0+.86,.03);const G0=(Ht,t0,h0)=>{const ie=nt*(X0+t0),H0=h0/2,Z0=Be(r,Ht-H0,Ht+H0,ie-H0,ie+H0);if(n0)for(let J0=0;J0<4;J0++){const[Pe,Ie]=Z0[J0],[Ae,we]=Z0[(J0+1)%4],Le=$0+p0+.004,Ge=Le+.002;s.terra.quad([Pe,Le,Ie],[Pe,Ge,Ie],[Ae,Ge,we],[Ae,Le,we])}jt.horizontal(Z0,$0+p0+.006,!0,(J0,Pe)=>{const[Ie,Ae]=U0(r,J0,Pe);return[.5-nt*(Ie-Ht)/h0,.5+nt*(Ae-ie)/h0]})};if(n0){It(s.terra,dt-.36,dt+.36,-.76,-.16,p0,p0+.004);for(let Ht=0;Ht<12;Ht++)G0(dt+(Ht-5.5)*.06,.19,.057);for(const Ht of[-1,1])for(let t0=1;t0<=9;t0++)G0(dt+Ht*.33,.19+t0*.06,.057);It(s.coir,dt-.3,dt+.3,-.76,-.22,p0+.004,p0+.019)}else{It(s.painted,dt-.37,dt+.37,-.82,-.14,p0,p0+.004);for(let Ht=0;Ht<10;Ht++)G0(dt+(Ht-4.5)*.073,.18,.07);for(const Ht of[-1,1])for(let t0=1;t0<=8;t0++)G0(dt+Ht*.3285,.18+t0*.073,.07);It(s.coir,dt-.29,dt+.29,-.81,-.22,p0+.004,p0+.019)}It(s.painted,_t,_t+.022,-.46,-.38,1.16,1.25)}It(s.timberDark,Et-.1,Yt+.1,-.25,-.19,_s,At+.08);for(const dt of[Et-.1,Yt])It(s.timberDark,dt,dt+.1,-.19,-.135,_s,At),It(s.timber,dt+.016,dt+.084,-.135,-.128,_s,At);It(s.timberDark,Et-.1,Yt+.1,-.19,-.135,At,At+.08),It(s.timber,Et-.084,Yt+.084,-.135,-.128,At,At+.064);for(const dt of[Et,lt]){const _t=dt+Mt/2;It(s.timberDark,dt+.004,_t-.004,-.19,-.16,_s+.004,At);for(const[Tt,Ct]of[[.12,.79],[.9,At-.1]]){const p0=(ve,Wt)=>{const e0=dt+.06+ve,s0=_t-.06-ve,n0=Tt+ve,Xt=Ct-ve,m0=(v0,C0)=>{const[g0,c0]=pt(r,v0,nt*(X0+Wt));return[g0,$0+C0,c0]},w0=[m0(e0,n0),m0(s0,n0),m0(s0,Xt),m0(e0,Xt)];return nt===1?w0.reverse():w0};let B0=p0(0,.16);for(const[ve,Wt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const e0=p0(ve,Wt);for(let s0=0;s0<4;++s0){const n0=(s0+1)%4;(ve===.028||ve===.037?s.timber:s.timberDark).quad(B0[s0],B0[n0],e0[n0],e0[s0])}B0=e0}s.timber.quad(B0[0],B0[1],B0[2],B0[3],dt,Tt)}}for(const dt of[-.042,.042])for(const _t of[.24,.85,1.81]){const[Tt,Ct]=pt(r,lt+dt,nt*(X0+.154));gt.push(zs([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Tt,$0+_t-.03,Ct,10))}Jt(lt+nt*(Mt/2-.042),nt*(X0+.16),.85,.021),It(s.painted,Qt-.44,Qt+.44,-.3,0,0,.97),It(s.painted,Qt-.44,Qt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Be(r,Qt-.44,Qt+.44,nt*X0,nt*(X0+.17)),$0+2.08,!1);const P0=nt>0?.019:.065;if(It(s.terra,Qt-.46,Qt+.46,-.25,P0,.96,1),s.terra.horizontal(Be(r,Qt-.46,Qt+.46,nt*X0,nt*(X0-P0)),$0+.96,!1),It(s.timberDark,Qt-.44,Qt+.44,-.25,-.17,1,2.08),nt>0){const dt=(Ct,p0,B0,ve,Wt,e0,s0)=>{It(Ct,p0,B0,ve,Wt,e0,s0),Ct.horizontal(Be(r,p0,B0,X0-Wt,X0-ve),$0+e0,!1)};for(const Ct of[Qt-.438,Qt+.002]){const p0=Ct+.068,B0=Ct+.368;for(const Wt of[Ct,B0])dt(s.timberDark,Wt,Wt+.068,-.17,-.11,1,2.08);for(const[Wt,e0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])dt(s.timberDark,p0,B0,-.17,-.11,Wt,e0);const ve=(Wt,e0,s0)=>{const[n0,Xt]=pt(r,Wt,X0+s0);return[n0,$0+e0,Xt]};for(const Wt of[1.095,1.58])for(let e0=0;e0<12;e0++){const s0=Wt+.006+e0*.034,n0=[[s0,.118],[s0+.01,.118],[s0+.029,.154],[s0+.019,.154]];for(let Xt=0;Xt<4;Xt++){const[m0,w0]=n0[Xt],[v0,C0]=n0[(Xt+1)%4];s.timberDark.quad(ve(p0,m0,w0),ve(p0,v0,C0),ve(B0,v0,C0),ve(B0,m0,w0),s0,p0)}}}const _t=6.17,Tt=(Ct,p0,B0,ve,Wt,e0,s0)=>dt(Ct,_t+p0,_t+B0,ve,Wt,e0,s0);Tt(s.ironB,-.178,.178,0,.003,.13,.39);for(const Ct of[-.178,.166])Tt(s.painted,Ct,Ct+.012,.003,.015,.13,.39);for(const Ct of[.13,.378])Tt(s.painted,-.166,.166,.003,.015,Ct,Ct+.012);Tt(s.painted,-.162,.162,.003,.009,.146,.374),Tt(s.painted,-.111,.111,.009,.016,.151,.369);for(const Ct of[.166,.326])Tt(s.painted,.153,.174,.009,.019,Ct,Ct+.032);Tt(s.ironB,-.147,-.132,.009,.014,.253,.267);continue}qo(s,It,Qt-.44,Qt,1,2.08,-.16,s.timberDark),qo(s,It,Qt,Qt+.44,1,2.08,-.16,s.timberDark),It(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const dt of[5.575,5.876])It(s.painted,dt,dt+.029,0,.019,.17,.45);for(const dt of[.17,.422])It(s.painted,5.604,5.876,0,.019,dt,dt+.028);for(let dt=0;dt<10;dt++){const _t=.198+.0224*dt;It(s.painted,5.604,5.876,.004,.014,_t,_t+.019)}}const o0=new Ee(Us(Gt),t.ironGreen);o0.name="elena-door-grilles",o0.castShadow=o0.receiveShadow=!0,e.add(o0);const l0=new Ee(Us(gt),t.brass);l0.name="elena-brass-knobs",e.add(l0);const N0=uo.signs[0],[f0,Q0]=pt(r,Math.min(N0.along,x-N0.width/2-.05),X0);m.push({x:f0,z:Q0,y:$0+N0.up,nx:-r.cx,nz:-r.cz,text:N0.text.join(" "),w:N0.width});const K0=uo.hatch;ze(s.painted,r,K0.along-K0.width/2,K0.along+K0.width/2,X0-.025,X0,K0.up-K0.height/2,K0.up+K0.height/2);const qt=new ye;gr(s,r,uo.lantern.along,sn,qt);const[Ft,E0]=pt(r,uo.lantern.along,0),I0=new Ee(zs([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Ft,sn-.386,E0,16),t.ceramicWhite);I0.name="elena-unlit-globe",e.add(I0);{const nt=pt(r,-.3,X0+.3),lt=pt(r,-.3,-X0-.3),Mt=lt[0]-nt[0],At=lt[1]-nt[1],Dt=Math.hypot(Mt,At),It=[Mt/Dt,At/Dt];e1(s,{p:nt,d:It,n:[It[1],-It[0]],len:Dt,H:p})}{const nt=ko.gateway,lt=nt.opening[1],Mt=nt.thickness/2,At=new $s;At.moveTo(-lt-.16,0),At.lineTo(-lt,0);const Dt=nt.archCrown+.033;At.lineTo(-lt,Dt),At.lineTo(lt,Dt),At.lineTo(lt,0),At.lineTo(lt+.16,0),At.lineTo(lt+.16,nt.top-.13),At.quadraticCurveTo(0,nt.top+.13,-lt-.16,nt.top-.13);const It=new Zs(At,{depth:nt.thickness,bevelEnabled:!1,curveSegments:24});It.rotateY(Math.atan2(D0.ax,D0.az));const[Et,Yt]=pt(D0,-Mt,0);It.translate(Et,0,Yt),A.add(It),M.push(It);const Qt=(Wt,e0,s0,n0)=>{const Xt=new $s,m0=.145*(Wt/.98)**2,w0=nt.top-.005-m0-s0;Xt.moveTo(-Wt,w0),Xt.quadraticCurveTo(0,w0+2*m0,Wt,w0),Xt.lineTo(Wt,w0+n0),Xt.quadraticCurveTo(0,w0+n0+2*m0,-Wt,w0+n0);const v0=new Zs(Xt,{depth:2*e0,bevelEnabled:!1,curveSegments:24}),[C0,g0]=pt(D0,-e0,0);return v0.rotateY(Math.atan2(D0.ax,D0.az)).translate(C0,0,g0)},z0=Us([Qt(.98,.21,0,.085),Qt(.94,.178,.059,.063)]);A.add(z0),M.push(z0),ze(s.ironB,D0,-.141,.01,-lt,lt,nt.archCrown,Dt+.002),s.ironB.horizontal(Be(D0,-.141,.01,-lt,lt),nt.archCrown,!1);const b0=s.ironB.seed;for(const[Wt,e0,s0,n0]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Xt=n0/2,m0=Xt-s0;ze(s.ironB,D0,Wt-Xt,Wt+Xt,e0-Xt,e0+Xt,-.004,.002),s.ironB.seed=-3170,ze(s.ironB,D0,Wt-m0,Wt+m0,e0-m0,e0+m0,.002,.004),s.ironB.seed=b0;for(const w0 of[-1,1]){const v0=Wt+w0*(m0-.045);ze(s.ironB,D0,v0-.018,v0+.018,e0-.006,e0+.006,.004,.005)}}ze(s.ironB,D0,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Wt of[-.39,-.164])ze(s.ironB,D0,-3.45,-3.19,Wt,Wt+.014,.002,.005);for(let Wt=0;Wt<9;Wt++){const e0=-3.45+.03*Wt;ze(s.ironB,D0,e0,e0+.02,-.376,-.164,.002,.005)}s.ironB.seed=b0;for(const Wt of nt.points){const e0=U0(D0,Wt[0],Wt[1])[1],s0=Math.sign(e0),n0=(G0,Ht,t0,h0,ie,H0,Z0)=>ze(G0,D0,Ht,t0,Math.min(h0*s0,ie*s0),Math.max(h0*s0,ie*s0),H0,Z0);n0(s.painted,-Mt,Mt,lt+.16,Math.abs(e0),0,nt.height),n0(s.painted,-Mt-.025,Mt+.025,lt+.14,Math.abs(e0),1.99,2.06);for(const G0 of[-Mt-.025,Mt])s.painted.horizontal(Be(D0,G0,G0+.025,s0*(lt+.14),e0),1.99,!1);const Xt=Q2(s0),m0=pt(D0,Xt.a,Xt.c),w0=_e(m0,[Xt.da*D0.ax+Xt.dc*D0.cx,Xt.da*D0.az+Xt.dc*D0.cz]),v0=(G0,Ht,t0,h0,ie)=>{ze(s.ironB,w0,G0,Ht,-t0,t0,h0,ie),s.ironB.horizontal(Be(w0,G0,Ht,-t0,t0),h0,!1)},C0=.72/6,g0=1.085;v0(0,.75,.014,.045,.076),v0(0,.75,.014,2.094,2.125);for(const G0 of[.015,.735])v0(G0-.014,G0+.014,.015,.073,2.097);for(const G0 of[g0-.335,g0+.335])v0(.026,.724,.009,G0-.006,G0+.006);for(let G0=1;G0<=5;G0++){const Ht=.015+C0*G0;if(G0===1||G0===5){v0(Ht-.007,Ht+.007,.0055,.074,g0-.041),v0(Ht-.007,Ht+.007,.0055,g0+.041,2.096);const[t0,h0]=pt(w0,Ht,0);no.push(new gn(.041,.007,6,16).rotateY(-Math.atan2(w0.az,w0.ax)).translate(t0,g0,h0))}else v0(Ht-.006,Ht+.006,.005,.074,2.096)}for(const G0 of[-1,1])for(const Ht of[-1,1]){const t0=h0=>{const ie=h0.map(([H0,Z0])=>{const[J0,Pe]=pt(w0,.375+G0*H0,0);return new ht(J0,g0+Ht*Z0,Pe)});no.push(new Cn(new Mn(ie),20,.0045,5,!1))};t0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),t0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const G0 of[-1,1])v0(.363,.387,.009,g0+G0*.244-.017,g0+G0*.244+.017);n0(s.ironB,-.14,-.101,lt-.026,lt+.002,0,nt.archCrown+.003);for(const G0 of[.23,1.54])n0(s.ironB,-.22,-.112,lt-.037,lt+.04,G0,G0+.07),s.ironB.horizontal(Be(D0,-.22,-.112,s0*(lt-.037),s0*(lt+.04)),G0,!1);const c0=s0>0?1.36:1.15;n0(s.painted,.13,8.75,c0,c0+.18,0,s0>0?2.78:1.88),n0(s.painted,.13,8.75,c0-.025,c0+.205,1.87,1.94);for(const G0 of[c0-.025,c0+.18])s.painted.horizontal(Be(D0,.13,8.75,s0*G0,s0*(G0+.025)),1.87,!1);if(s0>0){const G0=(Ht,t0,h0)=>{const H0=Ht+1.62,Z0=(xe,je,mo,oo,Qe,as)=>xe.horizontal(Be(D0,je,mo,oo,Qe),as,!1);n0(s.timberDark,Ht,H0,c0-.03,c0,.62,t0);const J0=Math.round((t0-.65)/.049),Pe=(t0-.65)/J0;for(let xe=0;xe<J0;xe++){const je=.635+xe*Pe;n0(s.timber,Ht,H0,c0-.045,c0-.03,je,je+Pe-.009),Z0(s.timber,Ht,H0,c0-.045,c0-.03,je)}if(h0)for(const xe of[Ht+.027,Ht+.81,H0-.027])n0(s.timberDark,xe-.026,xe+.026,c0-.052,c0-.045,.635,t0);const Ie=Ht-.065,Ae=H0+.065;n0(s.painted,Ie,Ae,c0-.22,c0,.51,.6),n0(s.terra,Ht-.08,H0+.08,c0-.24,c0,.6,.635),Z0(s.painted,Ie,Ae,c0-.22,c0,.51),Z0(s.terra,Ie,Ae,c0-.24,c0-.22,.6);for(const[xe,je]of[[Ht-.08,Ie],[Ae,H0+.08]])Z0(s.terra,xe,je,c0-.24,c0,.6);const we=h0?16:12,Le=h0?.008:.011,Ge=h0?s.ironB:s.ironG,He=t0+.05;for(let xe=0;xe<=we;xe++){const je=Ht+1.62*xe/we;n0(Ge,je-Le,je+Le,c0-.212,c0-.19,.63,He)}const Oe=h0?[.68,1.22,1.295,1.96,2.035,He-.035]:[.7,1.46,2.04],Fe=h0?.014:.028;for(const xe of Oe){n0(Ge,Ht,H0,c0-.22,c0-.185,xe,xe+Fe),Z0(Ge,Ht,H0,c0-.22,c0-.185,xe);for(const je of[Ht,H0])n0(Ge,je-.01,je+.01,c0-.185,c0,xe,xe+Fe),Z0(Ge,je-.01,je+.01,c0-.185,c0,xe)}};G0(2.55,2.02,!1),G0(6.4,2.61,!0);for(const Ht of yc)n0(s.painted,Ht-.4,Ht+.4,.79,c0,0,.31),n0(s.coir,Ht-.36,Ht+.36,.84,c0-.05,.31,.32)}const[R0,te]=pt(D0,.16,s0*1.01),[se,ge]=pt(D0,.16,s0*2.38);h.push({p:[R0,te],q:[se,ge],n:[-D0.ax,-D0.az],top:2.42,base:1.65})}{const e0=(m0,w0,v0,C0,g0,c0,R0)=>ze(m0,D0,-g0,-C0,-3.182+w0,-3.182+v0,c0,R0);e0(s.painted,-.503,.503,.146,.204,0,2.035),e0(s.ironB,-.405,.405,.201,.21,.025,1.967);const s0=s.timberDark.seed;s.timberDark.seed=15,e0(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const m0 of[-1,1]){const w0=m0*.346;e0(s.timberDark,w0-.034,w0+.034,.227,.249,.05,1.93);const v0=m0*.447;e0(s.painted,v0-.043,v0+.043,.202,.276,0,2.012)}for(const[m0,w0]of[[.05,.149],[.699,.788],[1.826,1.93]])e0(s.timberDark,-.313,.313,.228,.249,m0,w0);s.timberDark.seed=s0,e0(s.terra,-.429,.429,.188,.359,.004,.041),e0(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[n0,Xt]=pt(D0,-.278,-3.182-.327);no.push(new Ia(.031,10,8).translate(n0,.969,Xt));for(const[m0,w0,v0,C0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const g0=new $s;g0.moveTo(-m0,v0),g0.quadraticCurveTo(0,v0+.154,m0,v0),g0.lineTo(m0,v0+C0),g0.quadraticCurveTo(0,v0+C0+.154,-m0,v0+C0),g0.closePath();const c0=new Zs(g0,{depth:w0+.164,bevelEnabled:!1,curveSegments:18}),[R0,te]=pt(D0,-w0,-3.182);c0.rotateY(Math.atan2(D0.ax,D0.az)).translate(R0,0,te),A.add(c0),M.push(c0)}e0(s.painted,-.452,.452,.152,.24,1.97,2.084)}{let Wt=function(te,se,ge,G0,Ht,t0,h0,ie=0,H0=0,Z0=0){const J0=(Ae,we)=>[C0(se+we,G0===0?G0:G0+we,Ae),C0(ge-we,G0===0?G0:G0+we,Ae),C0(ge-we,Ht===1.87?Ht:Ht+Z0-we,Ae),C0(se+we,Ht===1.87?Ht:Ht-we,Ae)],Pe=J0(t0,0),Ie=J0(h0,ie);te.quad(Ie[0],Ie[1],Ie[2],Ie[3],se+H0,G0);for(let Ae=G0===0?1:0;Ae<4;Ae++){if(Ae===2&&Ht===1.87)continue;const we=(Ae+1)%4;te.quad(Pe[Ae],Pe[we],Ie[we],Ie[Ae])}};const e0=ko.walls.find(te=>te.id==="elena-north-patio-east").doors[0],s0=4.4,n0=.625,Xt=e0.width/2,m0=e0.height,w0=n0+Xt+.1,v0=w0+.035,C0=(te,se,ge)=>{const[G0,Ht]=pt(D0,s0+te,ge-1.15);return[G0,se,Ht]};Wt(s.painted,-w0,w0,0,1.87,0,.004),Wt(s.painted,-n0+Xt,n0-Xt,0,1.87,.004,.022,.003);const g0=new en().setFromUnitVectors(new ht(0,1,0),new ht(D0.cx,0,D0.cz));for(const te of[-1,1]){const se=te*n0,ge=se-Xt,G0=se+Xt;Wt(s.ironB,ge,G0,0,m0,.004,.006);const Ht=te<0,t0=Ht?.018:.031,h0=ge+t0+.007,ie=G0-t0-.007,H0=m0-t0-.007;if(Wt(s.timberDark,ge+.002,ge+t0,.004,m0-.002,.006,.018,.003),Wt(s.timberDark,G0-t0,G0-.002,.004,m0-.002,.006,.018,.003),Wt(s.timberDark,ge+t0+.001,G0-t0-.001,m0-t0,m0-.002,.006,.018,.003),Ht){Wt(s.timberDark,h0,ie,.012,H0,.006,.008);const we=(ie-h0)/10;for(let Le=0;Le<10;Le++){const Ge=h0+Le*we;Wt(s.timber,Ge+.001,Ge+we-.001,.014,H0-.002,.008,.012,.0025,.317*Le)}}else{const we=h0+.081,Le=ie-.081,Ge=(Le-we)/7;for(const xe of[h0,Le+.001])Wt(s.timberDark,xe,xe+.08,.012,H0,.006,.015,.005);for(const[xe,je]of[[.012,.098],[.669,.782]])Wt(s.timberDark,we,Le,xe,je,.006,.016,.005);const He=xe=>m0-.166+.047*(1-(2*xe/7-1)**2),Oe=xe=>{const je=we+xe*Ge,mo=He(xe);return[C0(je,mo,.006),C0(je,mo+.008,.016),C0(je,H0,.016),C0(je,H0,.006)]};let Fe=Oe(0);s.timberDark.quad(Fe[0],Fe[1],Fe[2],Fe[3]);for(let xe=0;xe<7;xe++){const je=we+xe*Ge,mo=je+Ge,oo=Oe(xe+1);for(let Qe=0;Qe<3;Qe++)s.timberDark.quad(Fe[Qe],oo[Qe],oo[Qe+1],Fe[Qe+1],je,Fe[Qe][1]);Fe=oo,Wt(s.timberDark,je+.001,mo-.001,.1,.667,.006,.01,.002,.23*xe),Wt(s.timberDark,je+.001,mo-.001,.784,He(xe)-.002,.006,.01,.002,.23*xe,He(xe+1)-He(xe))}s.timberDark.quad(Fe[3],Fe[2],Fe[1],Fe[0])}const Z0=te<0?ge-.1:G0;if(Wt(s.painted,Z0,Z0+.1,0,1.87,.004,.019,.003),Ht)Wt(s.ironB,Z0+.011,Z0+.089,1.35,1.46,.019,.021),Wt(s.painted,Z0+.018,Z0+.082,1.357,1.453,.021,.024);else{const we=w0+.15;Wt(s.ironB,we-.074,we+.074,1.536,1.684,-.001,.01,.002),Wt(s.ironB,we-.106,we+.106,1.304,1.416,-.001,.008,.002),Wt(s.painted,we-.094,we+.094,1.316,1.404,.008,.011,.001)}const[J0,Pe,Ie]=C0(se+te*(Xt-.065),.83,.0175),Ae=new jo(.026,.016,.013,12);no.push(Ae.applyQuaternion(g0).translate(J0,Pe,Ie))}const c0=te=>{const se=2.025-.035*Math.cos(2*Math.PI*te/v0);return[C0(te,1.94,.022),C0(te,se,.022),C0(te,se,-.194),C0(te,1.94,-.194)]};let R0=c0(-v0);s.painted.quad(R0[0],R0[1],R0[2],R0[3]);for(let te=1;te<=40;te++){const se=c0(v0*(te/20-1));for(let ge=0;ge<3;ge++)s.painted.quad(R0[ge],se[ge],se[ge+1],R0[ge+1]);R0=se}s.painted.quad(R0[3],R0[2],R0[1],R0[0])}const S0=M1.walls.find(Wt=>Wt.id==="elena-north-corner-patio-wall");for(let Wt=0;Wt<2;Wt++){const e0=S0.points[Wt],s0=S0.points[Wt+1],n0=Math.hypot(s0[0]-e0[0],s0[1]-e0[1]),Xt=[(s0[0]-e0[0])/n0,(s0[1]-e0[1])/n0],m0=[Xt[1],-Xt[0]],w0={p:e0,d:Xt,n:m0,H:S0.height},v0=_o(w0);v0(s.stucco,Wt===1?.012:-.12,n0,-S0.thickness,0,0,S0.height),v0(s.painted,-.14,n0+.14,-S0.thickness-.03,.04,S0.height,S0.height+.065);const C0=(g0,c0=0)=>[e0[0]+g0*Xt[0]+c0*m0[0],e0[1]+g0*Xt[1]+c0*m0[1]];if(Wt)Kf(s,w0,e,t,a,rc.lamp.out+S0.thickness/2);else{const{centre:g0,y:c0,tileW:R0,words:te,gap:se}=rc.sign,[ge,G0]=C0(g0-.04);m.push({x:ge,z:G0,y:c0,nx:m0[0],nz:m0[1],text:te.join(" "),w:te.join("").length*R0+2*se});const Ht=S0.doors[0],t0=Math.hypot(Ht.at[0]-e0[0],Ht.at[1]-e0[1]);for(let h0=0;h0<10;h0++){const ie=t0+Ht.width*(h0/10-.5);v0(s.timberDark,ie,ie+Ht.width/10-.003,0,.046,0,Ht.height)}v0(s.ironB,t0-.07,t0-.035,.04,.1,1.07,1.14)}for(const g0 of rc.climbers.filter(c0=>c0.segment===Wt))h.push({p:C0(g0.from),q:C0(g0.to),n:m0,top:g0.base+g0.height-.17,base:g0.base,stemAt:Wt===0?.36:void 0})}const P0=eo.doorWidth/2;ze(s.painted,v,-2.5/2,eo.wallWidth/2,-.09,.09,0,eo.wallHeight+eo.rise);const dt=s.painted.seed,_t=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Wt of eo.steps){const e0=Wt.radius??0,s0=Wt.width/2,n0=(v0,C0,g0,c0,R0,te,se)=>{const ge=s0-e0,G0=Wt.front+e0;if(!e0||c0>=G0||C0>=-ge&&g0<=ge){ze(v0,v,C0,g0,c0,R0,te,se);return}const Ht=[pt(v,C0,R0),pt(v,g0,R0)],t0=new Map;for(const h0 of[1,-1]){let ie=h0>0?g0:C0;if(h0*ie<=ge){Ht.push(pt(v,ie,c0));continue}h0>0&&v0===s.painted&&te>0&&(Ht.push(pt(v,g0,G0)),ie-=.004);for(let H0=0;H0<=16;H0++){const Z0=(h0>0?H0:16-H0)*Math.PI/32,J0=h0*ge+(ie-h0*ge)*Math.cos(Z0),Pe=Math.cos(Z0)/(ie-h0*ge),Ie=Math.sin(Z0)/(c0-G0),Ae=Math.hypot(Pe,Ie);t0.set(Ht.length,[(v.ax*Pe+v.cx*Ie)/Ae,0,(v.az*Pe+v.cz*Ie)/Ae]),Ht.push(pt(v,J0,G0+(c0-G0)*Math.sin(Z0)))}}v0.horizontal(Ht,se),Ht.forEach(([h0,ie],H0)=>{const Z0=(H0+1)%Ht.length,[J0,Pe]=Ht[Z0],Ie=t0.get(H0),Ae=t0.get(Z0);if(!Ie||!Ae||Ie[0]*Ae[0]+Ie[2]*Ae[2]>.999999){v0.quad([h0,te,ie],[J0,te,Pe],[J0,se,Pe],[h0,se,ie]);return}const we=Math.hypot(J0-h0,Pe-ie),Le=v0.vertex([h0,te,ie],Ie,0,0),Ge=v0.vertex([J0,te,Pe],Ae,we,0),He=v0.vertex([J0,se,Pe],Ae,we,se-te),Oe=v0.vertex([h0,se,ie],Ie,0,se-te);v0.tri(Le,Ge,He),v0.tri(Le,He,Oe)})};n0(s.painted,-Wt.width/2,Wt.width/2,Wt.front,Wt.back,0,Wt.top-.02),n0(s.painted,-Wt.width/2+.001,Wt.width/2-.001,Wt.front+.002,Wt.back-.001,Wt.top-.02,Wt.top-.003);const Xt=Math.round(Wt.width/eo.tile),m0=Wt.width/Xt,w0=(Wt.back-Wt.front)/2;for(let v0=0;v0<2;v0++){const C0=Wt.front+v0*w0;for(let g0=0;g0<Xt;g0++){const c0=g0*m0-Wt.width/2;n0(s.terra,c0,c0+m0-.004,C0,C0+w0-.004,Wt.top-.02,Wt.top)}}}s.painted.seed=dt,s.terra.seed=_t;{const{height:Wt,ring:e0}=eo.bed,[s0,n0]=eo.steps,[Xt,m0]=U0(v,e0[0][0],e0[0][1]),{width:w0,end:v0,far:C0,near:g0,bend:c0,shoulder:R0,start:te}=nl(v),se=n0.width/2,ge=c0+w0/2,G0=-.18/2,Ht=w0/2-.003,t0=(J0,Pe)=>pt(v,J0,Pe),h0=[t0(se,G0),t0(se,n0.back),t0(se,s0.back),t0(c0+Ht,s0.back),t0(c0+Ht,g0+Ht),t0(te,g0+Ht),t0(R0,C0+Ht),t0(v0,C0+Ht),t0(v0,G0)],ie=(J0,Pe,Ie)=>s.painted.quad([Pe[0],Ie,Pe[1]],[J0[0],Ie,J0[1]],[J0[0],Wt,J0[1]],[Pe[0],Wt,Pe[1]]);ie(h0[1],h0[2],n0.top-.02);for(let J0=2;J0<h0.length-1;J0++)ie(h0[J0],h0[J0+1],J0===2?s0.top-.02:-.012);const H0=Wt-.06,Z0=[t0(ge+.035,g0+w0/2+.035),t0(ge+.035,s0.back+.035),t0(Xt+.014,s0.back+.035),t0(Xt+.014,G0-.11),t0(v0-.06,G0-.11),t0(v0-.06,m0+.105)];s.painted.horizontal(h0,Wt,!0,void 0,[Z0]);for(let J0=0;J0<Z0.length;J0++)ie(Z0[J0],Z0[(J0+1)%Z0.length],H0);s.coir.horizontal(Z0,H0)}{const{ring:Wt,height:e0}=eo.eastPlanter,[,,[s0],[,n0],[Xt]]=Wt.map(([Oe,Fe])=>U0(v,Oe,Fe)),[m0,w0,v0]=eo.steps,C0=-w0.width/2,g0=-.18/2,c0=(Oe,Fe)=>pt(v,Oe,Fe),R0=Xt+.12,te=[c0(C0,g0),c0(C0,v0.front),c0(C0,w0.back-.004),c0(C0,m0.back),c0(-m0.width/2,m0.back),c0(s0,m0.back),c0(s0,n0+.03),c0(s0-.009,n0+.009),c0(s0-.03,n0),c0(R0,n0),c0(R0,-1.119),c0(Xt-.018,-1.119),c0(Xt-.018,g0),c0(-2.5/2,g0)],se=(Oe,Fe,xe)=>{for(let je=0;je<xe;je++){const[mo,oo]=Oe[je],[Qe,as]=Oe[(je+1)%Oe.length],cs=Fe[je]??-.012;cs>=e0||s.painted.quad([mo,cs,oo],[Qe,cs,as],[Qe,e0,as],[mo,e0,oo])}};se(te,[v0.top,w0.top-.02,w0.top,m0.top-.02],4),se(te.slice(10),[],te.length-11);const ge=te.slice(),G0=.022,Ht=s.painted,t0=(Oe,Fe)=>{const[xe,je]=te[Oe],mo=Math.max(0,Math.min(2,Oe-6))*Math.PI/4,oo=v.ax*Math.cos(mo)-v.cx*Math.sin(mo),Qe=v.az*Math.cos(mo)-v.cz*Math.sin(mo),as=[];for(let cs=-1;cs<=5;cs++){const Ka=Math.max(cs,0)*Math.PI/10,Ks=Math.cos(Ka),j1=Math.sin(Ka),R1=G0*(1-Ks),C1=cs<0?-.012:e0-G0*(1-j1),Ps=[xe-oo*R1,je-Qe*R1];cs===5&&(ge[Oe]=Ps),as.push(Ht.vertex([Ps[0],C1,Ps[1]],Fe?[Fe[0],0,Fe[1]]:[oo*Ks,j1,Qe*Ks],Oe,C1))}return as};let h0=t0(5);for(let Oe=6;Oe<=9;Oe++){const Fe=t0(Oe);for(let xe=1;xe<h0.length;xe++)Ht.tri(h0[xe-1],Fe[xe-1],Fe[xe]),Ht.tri(h0[xe-1],Fe[xe],h0[xe]);h0=Fe}const ie=(Oe,Fe,xe)=>{const je=([Qe,as],cs)=>Ht.vertex([Qe,cs,as],[xe[0],0,xe[1]],Oe,cs),mo=[je(te[Fe],-.012),...t0(Oe,xe)],oo=je(te[Fe],e0);Fe>Oe&&mo.reverse();for(let Qe=1;Qe<mo.length;Qe++)Ht.tri(oo,mo[Qe-1],mo[Qe])};ie(5,4,[-v.cx,-v.cz]),ie(9,10,[v.ax,v.az]);const H0=-m0.width/2+5e-4,Z0=m0.top-5e-4,J0=m0.back-.004,Pe=c0(H0,n0),Ie=te[8],Ae=c0(H0,J0),we=c0(s0,J0),Le=(Oe,[Fe,xe],[je,mo],oo,Qe)=>Oe.quad([Fe,oo,xe],[je,oo,mo],[je,Qe,mo],[Fe,Qe,xe]);s.painted.seed=s.terra.seed=-1,Le(s.painted,Pe,Ie,-.012,m0.top-.02),Le(s.terra,Pe,Ie,m0.top-.02,Z0),s.terra.horizontal([Pe,Ie,te[7],te[6],we,Ae],Z0),Le(s.terra,we,c0(-m0.width/2,J0),Z0-.003,Z0),s.painted.horizontal([c0(H0+.001,J0),we,te[5],c0(H0+.001,m0.back)],Z0-.003),s.painted.seed=dt,s.terra.seed=_t;const Ge=[c0(Xt+.1,n0+.12),c0(s0,n0+.12),c0(s0,g0-.09),c0(Xt+.1,g0-.09)];s.painted.horizontal(ge,e0,!0,void 0,[Ge]);const He=e0-.065;se(Ge,Ge.map(()=>He),Ge.length),s.coir.horizontal(Ge,He)}{const Wt=eo.rise,e0=Wt+eo.doorHeight,s0=P0-.054,n0=s0-.077,Xt=s.timberDark,m0=Xt.seed,w0=(Ht,t0,h0)=>{const[ie,H0]=pt(v,Ht,t0);return[ie,h0,H0]},v0=[[Wt+.009,Wt+.124],[Wt+.67,Wt+.819],[e0-.168,e0-.079]];ze(Xt,v,-P0,P0,-.098,-.086,Wt,e0);for(const[Ht,t0]of[[v0[0][1],v0[1][0]],[v0[1][1],v0[2][0]]]){const h0=t0-Ht,ie=$0+_s+.1;Xt.seed=-h0;for(let H0=0;H0<4;H0++){const Z0=n0*(H0*.5-1),J0=Z0+n0*.5,Pe=(Ae,we)=>[H0%2?.106-Ae:Ae,ie+(H0<2?we:h0-we)],Ie=(Ae,we,Le,Ge,He,Oe)=>Xt.quadUV(w0(Ae,we,Ht),w0(Ae,we,t0),w0(Ge,He,t0),w0(Ge,He,Ht),Pe(Le,0),Pe(Le,h0),Pe(Oe,h0),Pe(Oe,0));Ie(Z0,-.098,0,Z0+.005,-.108,.003),Ie(Z0+.005,-.108,.003,J0-.005,-.108,.103),Ie(J0-.005,-.108,.103,J0,-.098,.106)}}Xt.seed=m0;for(const Ht of[-1,1]){const t0=(h0,ie,H0,Z0)=>ze(Xt,v,Ht>0?h0:-ie,Ht>0?ie:-h0,H0,-.097,Wt,Z0);t0(n0,s0,-.13,e0-.079),t0(s0+.009,P0,-.125,e0-.046),t0(s0+.017,s0+.032,-.142,e0-.061)}ze(Xt,v,-P0,P0,-.125,-.097,e0-.046,e0),ze(Xt,v,-s0-.032,s0+.032,-.142,-.097,e0-.061,e0-.046),Xt.horizontal(Be(v,-s0-.032,s0+.032,-.142,-.098),e0-.061,!1);for(const[Ht,t0]of v0){const h0=(ie,H0,Z0,J0)=>Xt.quadUV(w0(-n0,H0,ie),w0(-n0,J0,Z0),w0(n0,J0,Z0),w0(n0,H0,ie),[ie,0],[Z0,0],[Z0,2*n0],[ie,2*n0]);h0(Ht,-.098,Ht,-.124),h0(Ht,-.124,Ht+.007,-.13),h0(Ht+.007,-.13,t0-.007,-.13),h0(t0-.007,-.13,t0,-.124),h0(t0,-.124,t0,-.098)}const C0=-s0+.041,g0=Wt+.81;ze(s.ironB,v,C0-.017,C0+.017,-.141,-.128,g0-.126,g0+.058),ze(s.ironB,v,C0-.009,C0+.009,-.18,-.139,g0-.009,g0+.009),ze(s.ironB,v,C0-.012,C0+.079,-.184,-.17,g0-.009,g0+.009);const[c0,R0]=pt(v,C0+.049,-.129),te=new ht(-v.cx,0,-v.cz),se=new en().setFromUnitVectors(new ht(0,1,0),te),ge=zs([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);no.push(ge.applyQuaternion(se).translate(c0,g0-.091,R0));for(const Ht of[-P0-eo.frame.width,P0])ze(s.painted,v,Ht,Ht+eo.frame.width,-.15,.1,0,2.36);ze(s.painted,v,-P0,P0,-.15,.1,e0,2.36),s.painted.horizontal(Be(v,-P0,P0,-.15,-.125),e0,!1);const G0=(Ht,t0,h0,ie,H0)=>{const Z0=Pe=>{const Ie=Ht*(Pe/8-1),Ae=.0275*(1+Math.cos(Math.PI*Ie/Ht)),we=(Le,Ge)=>{const[He,Oe]=pt(v,Ie,Le);return[He,Ge+Ae,Oe]};return[we(t0-.06,ie),we(-t0,ie),we(-t0,h0),we(t0-.06,h0)]};let J0=Z0(0);s.painted.quad(J0[0],J0[1],J0[2],J0[3]);for(let Pe=1;Pe<=16;Pe++){const Ie=Z0(Pe);for(let Ae=H0?0:1;Ae<4;Ae++){const we=(Ae+1)%4;s.painted.quad(J0[Ae],Ie[Ae],Ie[we],J0[we])}J0=Ie}s.painted.quad(J0[3],J0[2],J0[1],J0[0])};G0(eo.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),G0(eo.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Tt=M1.walls.find(Wt=>Wt.id==="cervantes-north-garden-wall-west"),[Ct,p0]=Tt.points,B0=_e(p0,[Ct[0]-p0[0],Ct[1]-p0[1]]),ve=Math.hypot(Ct[0]-p0[0],Ct[1]-p0[1]);ze(s.painted,B0,0,ve,-.11,.11,0,Tt.height+We),ze(s.painted,B0,0,ve,-.14,.14,Tt.height+We,Tt.height+We+.065);for(const Wt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:pt(B0,Wt,-.13),q:pt(B0,Wt+2.12,-.13),n:[-B0.cx,-B0.cz],top:2.75,base:1.25});for(const Wt of[-.535,-.175])ze(s.ironB,pe,-1.015,-.665,Wt-.175,Wt+.175,0,.004),ze(o,pe,-1.004,-.676,Wt-.164,Wt+.164,.004,.006);Qo.forEach((Wt,e0)=>{const s0=We*(e0+1)/Qo.length,[n0,Xt,m0,w0]=Be(pe,Wt,Qo[e0+1]??Ho,.02,.78),v0=(C0,g0,c0=0)=>s.painted.quad([C0[0],c0,C0[1]],[g0[0],c0,g0[1]],[g0[0],s0,g0[1]],[C0[0],s0,C0[1]],0,c0);v0(Xt,n0),v0(w0,m0),v0(n0,w0,We*e0/Qo.length),e0===Qo.length-1&&v0(m0,Xt),ze(o,pe,Wt-.016,Wt+.095,.01,.78,s0-.043,s0+.004)})}_f(s,t,e,m,h);const Nt=xo,T0=6.05;ze(s.stucco,Nt,qs,Jo,-Je-.3,-Je,0,T0),ze(s.stucco,Nt,qs,Jo,Je,Je+.3,0,T0),ze(s.painted,Nt,qs,Jo,-Je,Je,Ls,Ls+.25),ze(s.stucco,Nt,qs,Jo,-Je-.3,Je+.3,T0-.2,T0),s.soffit.horizontal(Be(Nt,qs,Jo,-Je,Je),Ls,!1),M.push(Un(Nt,qs-.3,Je+.3,0,T0,Je-.1,We+1.48,.3)),M.push(Un(Nt,Jo-.3,Je+.3,0,T0,1.1,We+1.73,.3));{const[nt,lt]=pt(Nt,3.4,0);gr(s,Nt,3.4,Ls),c.push({x:nt,y:Ls-.39,z:lt}),a.push({x:nt,y:Ls-.39,z:lt,hanging:!0});const Mt=pt(Nt,qs-.3,-Je-.3),At=pt(Nt,qs-.3,Je+.3),Dt=At[0]-Mt[0],It=At[1]-Mt[1],Et=Math.hypot(Dt,It),Yt=[Dt/Et,It/Et];e1(s,{p:Mt,d:Yt,n:[-Nt.ax,-Nt.az],len:Et,H:T0});const Qt=pt(Nt,1.68,Je-.01);m.push({x:Qt[0],y:We+1.74,z:Qt[1],nx:-Nt.cx,nz:-Nt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const z0 of[-1,1]){const b0=(S0,P0,dt,_t,Tt,Ct,p0)=>ze(S0,Nt,P0,dt,z0*Je-Math.max(z0*_t,z0*Tt),z0*Je-Math.min(z0*_t,z0*Tt),We+Ct,We+p0);b0(s.painted,qs,7.1,0,.045,0,.14),b0(s.timberDark,2.24,3.96,0,.084,0,2.3),b0(s.painted,2.18,4.02,0,.26,0,.095),b0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const S0 of[2.33,3.11]){b0(s.timber,S0,S0+.76,.084,.11,.11,2.22);for(const[P0,dt]of[[.2,.86],[.97,2.13]])b0(s.timberDark,S0+.08,S0+.68,.11,.132,P0,dt),b0(s.timber,S0+.11,S0+.65,.132,.145,P0+.035,dt-.035)}for(const S0 of[3.02,3.16])b0(s.ironB,S0,S0+.034,.11,.19,.92,.98);b0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let S0=0;S0<18;S0++)b0(s.timber,5.16,5.88,.035,.056,1.04+.055*S0,1.08+.055*S0);b0(s.terra,5.08,5.96,0,.13,.96,1)}}{const nt=Gs.find(S0=>S0.id==="miguel-inner"),lt=nt.pts[nt.pts.length-2],Mt=nt.pts[nt.pts.length-1],At=_e(lt,[Mt[0]-lt[0],Mt[1]-lt[1]]),Dt=Math.hypot(Mt[0]-lt[0],Mt[1]-lt[1]);M.push(Un(At,Dt-.6,2.6,0,3.6,.85,We+2,.35));for(const S0 of[-1,1]){const P0=(Tt,Ct,p0,B0,ve,Wt,e0)=>ze(Tt,ho,Ct,p0,S0>0?B0:-ve,S0>0?ve:-B0,We+Wt,We+e0);P0(s.painted,-.36,ms-.94,1.27,1.55,0,3.4),P0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Tt of[1.14,1.85]){for(const[Ct,p0]of[[.12,.84],[.95,2.15]])P0(s.timber,Tt,Tt+.65,1.18,1.2,Ct,p0);P0(s.ironB,Tt+.53,Tt+.58,1.13,1.19,.89,.95)}P0(s.painted,1.03,2.63,1.03,1.265,0,.08);const dt=pt(ho,ms-1,S0*.54),_t=pt(ho,ms-1,S0*1.7);h.push({p:dt,q:_t,n:[-ho.ax,-ho.az],top:3.28,base:2.48})}s.soffit.horizontal(Be(ho,-.35,ms,-1.27,1.27),Ls,!1),ze(s.painted,ho,-.35,ms,-1.4,1.4,Ls,Ls+.24);for(const S0 of[2.55,7.35])gr(s,ho,S0,Ls);for(const S0 of[-1,1]){const P0=1.27*S0,dt=Math.min(P0,P0-S0*.05),_t=Math.max(P0,P0-S0*.05);ze(s.timberDark,ho,6.35,7.26,dt,_t,We,We+2.14);for(let Tt=0;Tt<3;Tt++)ze(s.timber,ho,6.43,7.18,dt-.02,_t+.02,We+.16+Tt*.63,We+.71+Tt*.63)}M.push(Un(ho,ms-1.18,1.55,0,4,1.05,We+1.68,.24));const It=pt(At,Dt-.6,2.6),Et=pt(At,Dt-.6,-2.6),Yt=Et[0]-It[0],Qt=Et[1]-It[1],z0=Math.hypot(Yt,Qt),b0=[Yt/z0,Qt/z0];e1(s,{p:It,d:b0,n:[b0[1],-b0[0]],len:z0,H:3.6})}const V0=(nt,lt)=>{const[Mt,At]=U0(pe,nt,lt);return Mt>-.95&&Mt<4.3&&At<0},d0=(nt,lt)=>Yi(i,nt,lt),W0=(nt,lt)=>fs(Zo[1],nt,lt,.35)||fs(Zo[2],nt,lt,.35)||fs(Zo[3],nt,lt,.35)||fs(Zo[0],nt,lt,.1);for(const nt of Gs){let lt=0;for(let Mt=0;Mt+1<nt.pts.length;Mt++){const At=nt.pts[Mt],Dt=nt.pts[Mt+1],It=Math.hypot(Dt[0]-At[0],Dt[1]-At[1]),Et=[(Dt[0]-At[0])/It,(Dt[1]-At[1])/It];for(const Yt of[-1,1]){const Qt=[-Et[1]*Yt,Et[0]*Yt],z0=.3;let b0=null,S0=null;const P0=_t=>{if(b0===null)return;const Tt=b0,Ct=_t,p0=At[0]+Et[0]*((Tt+Ct)/2)+Qt[0]*(nt.hw+.06),B0=At[1]+Et[1]*((Tt+Ct)/2)+Qt[1]*(nt.hw+.06),ve=G2(p0,B0);if(nt.id==="cervantes"&&Yt>0&&(Mt===2||Mt===1&&Tt>It-1.3)){b0=null;return}if(nt.id==="elena-north"&&Yt>0&&Math.abs(Tt-23.7)<.01&&Ct>Tt+1){const Wt=(R0,te,se)=>[At[0]+Et[0]*R0+Qt[0]*te,se,At[1]+Et[1]*R0+Qt[1]*te],e0=R0=>[Wt(R0,.75,0),Wt(R0,.75,.055),Wt(R0,.762,.083),Wt(R0,.79,.095),Wt(R0,.87,.095),Wt(R0,.87,0)],s0=R0=>[Wt(R0,.75,0),Wt(R0,.75,.2),Wt(R0,.87,.2),Wt(R0,.87,0)],n0=e0(Tt),Xt=e0(Tt+.12),m0=s0(Tt+.74),w0=s0(Ct);for(let R0=0;R0<4;R0++)s.painted.quad(n0[R0],n0[R0+1],Xt[R0+1],Xt[R0]);s.painted.quad(n0[0],n0[5],n0[4],n0[1]),s.painted.quad(n0[1],n0[4],n0[3],n0[2]),s.painted.quad(Xt[0],Xt[1],m0[1],m0[0]);for(const R0 of[1,2]){const te=Xt[R0],se=Xt[R0+1],ge=m0[1],G0=ha(te,se,ge),Ht=Math.hypot(se[0]-te[0],se[1]-te[1],se[2]-te[2]);s.painted.tri(s.painted.vertex(te,G0,0,0),s.painted.vertex(se,G0,Ht,0),s.painted.vertex(ge,G0,0,.62))}s.painted.quad(Xt[3],Xt[4],m0[2],m0[1]),s.painted.quad(Xt[4],Xt[5],m0[3],m0[2]);for(let R0=0;R0<3;R0++)s.painted.quad(m0[R0],m0[R0+1],w0[R0+1],w0[R0]);s.painted.quad(w0[0],w0[1],w0[2],w0[3]);const v0=Wt(Tt,1.108,0),C0=Wt(Tt,1.108,.095),g0=Wt(Tt+.12,1.108,0),c0=Wt(Tt+.12,1.108,.095);s.painted.quad(n0[5],v0,C0,n0[4]),s.painted.quad(n0[4],C0,c0,Xt[4]),s.painted.quad(Xt[4],c0,g0,Xt[5]),s.painted.quad(C0,v0,g0,c0),b0=null;return}if(nt.id==="elena-north"&&Yt<0&&Math.abs(Tt-19.5)<.01&&Ct>24.25){const Wt=(w0,v0,C0)=>[At[0]+Et[0]*w0+Qt[0]*v0,C0,At[1]+Et[1]*w0+Qt[1]*v0],e0=[[Tt,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Ct,.2,0]].map(([w0,v0,C0])=>[Wt(w0,.75,0),Wt(w0,.75,v0-C0),Wt(w0,.765,v0),Wt(w0,.87,v0),Wt(w0,.87,0)]);for(let w0=1;w0<e0.length;w0++){const v0=e0[w0-1],C0=e0[w0];for(let g0=0;g0<4;g0++)s.painted.quad(v0[g0],C0[g0],C0[g0+1],v0[g0+1])}const s0=e0[0],n0=e0[e0.length-1],Xt=Wt(Tt,.765,0),m0=Wt(Ct,.765,0);s.painted.quad(s0[4],Xt,s0[2],s0[3]),s.painted.quad(Xt,s0[0],s0[1],s0[2]),s.painted.quad(n0[0],m0,n0[2],n0[1]),s.painted.quad(m0,n0[4],n0[3],n0[2]),b0=null;return}if(nt.id==="cervantes"&&Mt===1&&Yt<0&&Math.abs(Ct-12.6)<.01&&Tt<11.28){const Wt=(c0,R0,te)=>[At[0]+Et[0]*c0+Qt[0]*R0,te,At[1]+Et[1]*c0+Qt[1]*R0],e0=[[Tt,.75,.87,ve+.2],[11.28,.75,.87,ve+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([c0,R0,te,se])=>[Wt(c0,R0,0),Wt(c0,te,0),Wt(c0,R0,se),Wt(c0,te,se)]),[s0,n0,Xt,m0]=e0[0];s.painted.quad(n0,s0,Xt,m0);for(let c0=1;c0<e0.length;c0++){const[R0,te,se,ge]=e0[c0-1],[G0,Ht,t0,h0]=e0[c0];s.painted.quad(R0,G0,t0,se),s.painted.quad(Ht,te,ge,h0),s.painted.quad(ge,se,t0,h0)}const[w0,v0,C0,g0]=e0[e0.length-1];s.painted.quad(w0,v0,g0,C0),b0=null;return}if(nt.id==="cervantes"&&Mt===2){const Wt=(s0,n0,Xt)=>[At[0]+Et[0]*s0+Qt[0]*n0,Xt,At[1]+Et[1]*s0+Qt[1]*n0],e0=[Tt,...Tt<Ho&&Ct>Ho?[Ho]:[],Ct];for(let s0=1;s0<e0.length;s0++){const n0=e0[s0-1],Xt=e0[s0],m0=.18+We*Math.min(1,n0/Ho),w0=.18+We*Math.min(1,Xt/Ho),v0=Yt>0?.75:.87,C0=1.62-v0;s.painted.quad(Wt(n0,v0,m0),Wt(n0,C0,m0),Wt(Xt,C0,w0),Wt(Xt,v0,w0)),s.painted.quad(Wt(n0,v0,0),Wt(n0,v0,m0),Wt(Xt,v0,w0),Wt(Xt,v0,0)),s.painted.quad(Wt(Xt,C0,0),Wt(Xt,C0,w0),Wt(n0,C0,m0),Wt(n0,C0,0))}b0=null;return}s.painted.obox(p0,B0,Et[0],Et[1],Ct-Tt,.12,0,ve+.2),b0=null},dt=_t=>{if(S0===null)return;const Tt=S0,Ct=_t;if(Ct-Tt>.5){const p0=nt.front+.13,B0=At[0]+Et[0]*((Tt+Ct)/2)+Qt[0]*p0,ve=At[1]+Et[1]*((Tt+Ct)/2)+Qt[1]*p0,Wt=Mt===2&&Yt<0&&Math.abs(Tt-4.2)<.01&&Ct===It,e0=nt.id==="cervantes"&&(Wt||zr(B0,ve))?Lo([s.stucco.idx,s.painted.idx]):void 0,s0=1.85;s.stucco.obox(B0,ve,Et[0],Et[1],Ct-Tt,.26,-.02,s0),s.painted.obox(B0,ve,Et[0],Et[1],Ct-Tt+.02,.32,s0,s0+.06),s.painted.obox(B0,ve,Et[0],Et[1],Ct-Tt,.2,s0+.06,s0+.12);const n0=_e([B0,ve],Et),Xt=(Ct-Tt)/2,m0=Be(n0,-Xt-.01,Xt+.01,-.16,.16),w0=Be(n0,-Xt,Xt,-.13,.13);s.painted.horizontal(m0,s0,!1,void 0,[w0]),e0==null||e0();const v0=[At[0]+Et[0]*Tt+Qt[0]*nt.front,At[1]+Et[1]*Tt+Qt[1]*nt.front],C0=[At[0]+Et[0]*Ct+Qt[0]*nt.front,At[1]+Et[1]*Ct+Qt[1]*nt.front];h.push({p:v0,q:C0,n:[-Qt[0],-Qt[1]],top:s0+.1})}S0=null};for(let _t=0;_t<It;_t+=z0){const Tt=_t+z0/2,Ct=At[0]+Et[0]*Tt+Qt[0]*(nt.hw+.06),p0=At[1]+Et[1]*Tt+Qt[1]*(nt.hw+.06);let B0=!d0(Ct,p0)&&!W0(Ct,p0);for(const se of Gs)se!==nt&&jn(se,Ct,p0).d<se.hw+.1&&(B0=!1);for(const se of Zo)fs(se,Ct,p0,.05)&&(B0=!1);Ct>De.x0&&Ct<De.x1&&p0>De.z0&&p0<De.z1&&(B0=!1);const ve=nt.id==="pool-link"||nt.id==="elena-north"&&Tt<I2+8.8,Wt=nt.id==="cervantes"&&Yt>0&&Math.abs(U0(v,Ct,p0)[0])<.72,e0=nt===q2||nt===ei&&(Mt>0||Tt>29.6||Tt<(Yt>0?18.6:10)),s0=nt.id==="cervantes"&&Yt<0&&V0(Ct,p0);(Wt||ve||e0||s0)&&(B0=!1);const n0=nt.id==="cervantes"&&zr(Ct,p0);B0&&!n0&&b0===null&&(b0=_t),(!B0||n0)&&P0(_t);const Xt=At[0]+Et[0]*Tt+Qt[0]*(nt.front+.15),m0=At[1]+Et[1]*Tt+Qt[1]*(nt.front+.15);let w0=!d0(Xt,m0)&&!W0(Xt,m0)&&!jr(Xt,m0,.3);for(const se of Gs)se!==nt&&jn(se,Xt,m0).d<se.front+.05&&(w0=!1);Math.hypot(Xt+145.08,m0-52.69)<3.3&&(w0=!1),(e0||s0||ve||nt.id==="elena-north"&&Yt>0&&Tt>33||nt.id==="cervantes"&&Yt>0&&lt+Tt>12.5)&&(w0=!1),w0&&S0===null&&(S0=_t),w0||dt(_t);const v0=(nt.hw+.15+nt.front)/2,C0=At[0]+Et[0]*Tt+Qt[0]*v0,g0=At[1]+Et[1]*Tt+Qt[1]*v0,[c0,R0]=U0(pe,C0,g0);!(c0>-.8&&c0<4.2&&R0<-.7&&R0>-3)&&B0&&!d0(C0,g0)&&!jr(C0,g0,.1)&&Math.round(Tt/z0)%2===0&&u.push({x:C0,z:g0,nx:Qt[0],nz:Qt[1],width:nt.front-nt.hw-.2,lane:nt.id,s:lt+Tt})}P0(It),dt(It)}lt+=It}}const Kt=-175.3;s.painted.obox((De.x0+Kt)/2,De.z1+.1,1,0,Kt-De.x0,.2,0,.5),Gf(s),Gh(s),Wh(e,t);const Rt=(nt,lt,Mt=!0,At="")=>{if(!nt.vertexCount)return;const Dt=new Ee(nt.build(),lt);Dt.castShadow=Mt,Dt.receiveShadow=!0,Dt.name=At,e.add(Dt)};Rt(Ot,le({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Rt(qt,le({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Xo},surface:`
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
}`}),!1,"elena-pendant-glass"),Rt(n,F2(),!0,"eva-whitewash"),Cf(s),id(s),Rt(Mh(s),zh(),!0,"north-pool-north-patios"),Rt(Ki(s,!0),le({key:"np-awning-blue-stripes",params:{side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Rt(Ki(s),le({key:"np-awning-grey",params:{side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Rt(s.stucco,t.stucco,!0,"stucco"),Rt(s.painted,t.painted,!0,"painted"),Rt(s.glass,t.glass,!1,"glass"),Rt(s.timber,t.timber,!0,"timber"),Rt(s.timberDark,t.timberDark,!0,"timberDark"),Rt(s.ironG,t.ironGreen,!0,"ironG"),Rt(s.ironB,t.ironBlack,!0,"ironB"),Rt(s.terra,t.terracotta,!0,"terra"),Rt(s.eaveClay,t.pot,!0,"eave-course"),Rt(s.roof,t.roof,!0,"roof"),Rt(s.soffit,t.painted,!1,"soffit"),Rt(s.lantern,t.lanternPane,!1,"lantern"),Rt(s.pane,t.lanternPane,!1,"lantern-panes");{const nt=new Ia(.032,12,8);for(const lt of c){const Mt=new Ee(nt,t.bulb);Mt.position.set(lt.x,lt.y,lt.z),Mt.scale.set(1,1.35,1),e.add(Mt)}}if(no.length){const nt=new Ee(Us(no),t.ironBlack);nt.castShadow=!0,nt.receiveShadow=!0,nt.name="lantern-iron",e.add(nt)}if(Aa.length){const nt=new Ee(Us(Aa),t.terracotta);nt.castShadow=!0,nt.receiveShadow=!0,nt.name="tile-mouths",e.add(nt)}Rt(o,t.junctionStone,!0,"elena-inserts"),Rt(jt,Bf(),!1,"elena-lion-border"),Rt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Rt(s.awning,t.awning,!0,"awnings"),Rt(s.shutterG,t.timberGreen,!0,"shutters-green"),Rt(s.coir,t.coir,!1,"doormats"),Rt(s.hose,t.hose,!0,"hose"),Rt(s.rubber,t.rubber,!1,"rubber");for(const nt of M){const lt=new Ee(nt,A.has(nt)?t.painted:t.stucco);lt.castShadow=!0,lt.receiveShadow=!0,e.add(lt)}{const[nt,lt]=pt(M0,ps/2,0),[Mt,At]=pt(xo,Jo/2,0),Dt=Et=>Math.min(Math.hypot(Et[0]-nt,Et[1]-lt),Math.hypot(Et[0]-Mt,Et[1]-At)),It=$a.slice().sort((Et,Yt)=>Dt(Et)-Dt(Yt)).slice(0,24);Me.uStains.value.forEach((Et,Yt)=>It[Yt]?Et.set(It[Yt][0],It[Yt][1],It[Yt][2],It[Yt][3]):Et.set(0,0,0,0))}return{group:e,masses:i,lanterns:a,climbers:h,beds:u,signs:m,bulbs:c}}function pd(){return{stucco:qi(),stuccoWarm:qi(new y0(1,.97,.92),"stuccoWarm"),painted:N5(),glass:O5(),timber:X1(new y0(.3,.15,.07),"timber"),timberDark:X1(new y0(.16,.085,.045),"timberDark"),timberBench:X1(new y0(.11,.07,.045),"timberBench"),ironGreen:Gr(new y0(.035,.085,.055),"ironGreen"),ironBlack:Gr(new y0(.018,.018,.02),"ironBlack"),terracotta:V5(),rubber:$5(),roof:U5(),leaves:ar("leaves",.72),bracts:ar("bracts",.6),fronds:ar("fronds",.5),bark:E1(),palmBark:E1(new y0(.24,.19,.13),"palmbark"),pot:Y5(),ceramicBlue:Ya(null,new y0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ya(null,new y0(.8,.8,.76),"ceramicWhite"),coping:X5(),steel:J5(),poolTile:th(),awning:H5(),lantern:_i(7),lanternPane:eh(),bulb:_i(55),foliageCore:Z5(),brass:K5(),lawnLime:le({key:"elena-rim",surface:`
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
}`}),junctionStone:le({key:"elena-aggregate",surface:j2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${pe.ox},${pe.oz});
  vec2 axis = vec2(${pe.ax},${pe.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Qo[0]} : (course < 2.5 ? ${Qo[1]} : ${Qo[2]});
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
}`}),lawn:le({key:"elena-turf",uniforms:{uPoolPlan:{value:E2()}},surface:`
${A2}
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
}`}),cushion:ga(new y0(.72,.68,.6),"cushion"),lounger:ga(new y0(.75,.74,.72),"loungerframe"),lifeRing:ga(new y0(.75,.12,.06),"lifering"),lifeRingWhite:ga(new y0(.8,.8,.78),"liferingw"),soil:ga(new y0(.12,.08,.05),"soil"),timberGreen:X1(new y0(.035,.11,.06),"timberGreen"),coir:oh(),hose:ga(new y0(.03,.22,.06),"hose"),soilMound:sh()}}function ud(t,o,e){const{water:n,id:s}=o,c=new ye,a=new ye,h=new ye;h.horizontal(n,I5);const u=n.map(([m,d],l)=>{const[i,f]=n[(l+n.length-1)%n.length],[r,p]=n[(l+1)%n.length],w=Math.hypot(p-f,r-i);return(b,x)=>[m+(p-f)*b/w,x,d-(r-i)*b/w]});let v=0;for(let m=0;m<n.length;m++){const d=(m+1)%n.length,l=u[m],i=u[d],f=v+Math.hypot(n[m][0]-n[d][0],n[m][1]-n[d][1]);a.quadUV(l(0,-.4),i(0,-.4),i(0,0),l(0,0),[v,-.4],[f,-.4],[f,0],[v,0]);const r=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<r.length;p++){const w=r[p-1],b=r[p];c.quadUV(l(...w),i(...w),i(...b),l(...b),[v,0],[f,0],[f,.03],[v,.03])}v=f}for(const[m,d,l]of[[a,e.poolTile,"mosaic"],[c,e.coping,"coping"],[h,Q5(o),"water"]]){const i=new Ee(m.build(),d);i.name=s+"-"+l,i.receiveShadow=!0,i.castShadow=l==="coping",t.add(i)}}function md(){const t=le({key:"north-pool-steel",uniforms:{uCourtSkyGain:Me.uSkyGain,uCourtSun:Me.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function vd(t,o,e=t.steel){const n=new ns;n.name="pool-gardens";const s=[];for(const r of o)ud(n,r,t);const c=[],a=[],h=r=>r.id==="north"?a:c,u=(r,p,w=.022)=>{const b=new Mn(p.map(z=>new ht(...z))),x=new Cn(b,p.length*7,w,10,!1);return r.push(x),x},v=(r,p,w)=>{if(r===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];r.push(new Xr(b.map(([x,z])=>new co(x,z)),24).translate(p,0,w));return}r.push(new jo(.055,.07,.028,16).translate(p,.014,w))};function m(r,p,w,b){const[x,z]=b,y=w[0]-p[0],S=w[1]-p[1],M=Math.hypot(y,S);let k=[];for(const T of[-1,1]){const[E,G]=T<0?p:w,P=x+y*T/2,I=z+S*T/2;v(r,E,G);const q=u(r,[[E,0,G],[E,.59,G],[(E+P)/2,.79,(G+I)/2],[P,.56,I],[P,-.96,I]]);r===a&&T<0&&(k=q.parameters.path.getSpacedPoints(q.parameters.tubularSegments)),s.push({x:E,z:G,r:.09})}const A=r===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const T of A){let E=x,G=z;if(r===a){const P=k.findIndex(R=>R.y<=T),I=k[P-1],q=k[P],L=I.clone().lerp(q,(T-I.y)/(q.y-I.y));E=L.x+y/2,G=L.z+S/2}r.push(new $o(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(E,T,G))}}for(const r of o)for(const p of r.ladders??[])m(h(r),...p);for(const r of o){const{steps:p}=r;if(!p)continue;const{start:[w,b],forward:[x,z]}=p;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);v(h(r),M[0],M[2]),u(h(r),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),s.push({x:M[0],z:M[2],r:.08})}}for(const[r,p]of o.flatMap(w=>w.showers??[]))v(c,r,p),u(c,[[r,0,p],[r,1.8,p],[r-.03,1.99,p],[r-.19,2.13,p],[r-.33,2.13,p],[r-.36,2.09,p]],.024),c.push(new jo(.031,.068,.046,20).translate(r-.36,2.07,p)),c.push(new jo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(r-.041,1.04,p)),s.push({x:r,z:p,r:.07});const d=[],l=[];for(const[r,p]of o.flatMap(w=>w.covers??[]))d.push(new jo(.14,.14,.008,48).translate(r,.004,p)),l.push(new jo(.012,.012,.003,12).translate(r+.08,.009,p));for(const[r,p]of o.flatMap(w=>w.drains??[])){const w=new ye;w.box(r-.19,0,p-.19,r+.19,.006,p+.19),d.push(w.build()),l.push(new jo(.15,.15,.006,48).translate(r,.009,p));for(const b of[.054,.079,.104,.129])c.push(new gn(b,.004,6,48).rotateX(Math.PI/2).translate(r,.013,p));for(let b=0;b<4;b++)c.push(new $o(.27,.005,.008).rotateY(b*Math.PI/4).translate(r,.014,p));c.push(new jo(.042,.042,.01,24).translate(r,.015,p))}for(const[r,p]of[[d,t.coping],[l,t.ironBlack]]){if(!r.length)continue;const w=new Ee(Us(r),p);w.receiveShadow=!0,n.add(w)}const i=[],f=[];for(const r of o)for(const[p,w]of r.rings??[]){const{centre:b}=r,x=h(r),z=Math.atan2(b[0]-p,b[1]-w);v(x,p,w),x.push(new jo(.025,.031,1.23,12).translate(p,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(p,.92,w);x.push(new $o(.042,.04,.21).rotateY(z).translate(p+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),i.push(y(new gn(.287,.064,14,56)));for(let S=0;S<4;S++)f.push(y(new gn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(y(new gn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));s.push({x:p,z:w,r:.13})}for(const[r,p]of[[c,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!r.length)continue;const w=new Ee(Us(r),p);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:s}}function gd(t){const o=md(),{group:e,obstacles:n}=vd(t,[D1,jc],o);wd({group:e,obstacles:n},t,o);const s=new ye;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])s.box(m,.14,.402,m+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const c=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const d=.159+.038*m,l=r=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,w])=>[r,d+c*p-a*w,.4275+a*p+c*w]),i=l(-.481),f=l(.481);for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(i[r],f[r],f[p],i[p])}}const h=le({key:"north-pump",uniforms:{uApronSun:Me.uSunIntensity},surface:`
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
    #include <lights_fragment_end>`)};const v=new Ee(s.build(),h);return v.position.set(-171.28,0,19.6),v.rotation.y=re.degToRad(40.1),v.castShadow=v.receiveShadow=!0,e.add(v),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function wd(t,o,e){const n=[],s=[],c=(i,f,r,p=0)=>new jo(i,i,r-f,16).translate(0,(f+r)/2,p);n.push(c(.085,0,.018),c(.024,.015,2.02),c(.032,1.04,1.12),c(.024,1.97,2.02,.38));const a=new gn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new jo(.026,.058,.08,20).translate(0,1.94,.38),new jo(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new jo(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),c(.011,.31,.36,.13)),s.push(c(.052,1.895,1.901,.38));const h=new ns;for(const[i,f]of[[n,e],[s,o.ironBlack]]){const r=new Ee(Us(i),f);r.castShadow=r.receiveShadow=!0,h.add(r)}for(const i of Bo.showers.filter(f=>f.id.startsWith("np-shower-north-"))){const[f,r]=i.at,p=h.clone();p.name=i.id,p.position.set(f,0,r),p.rotation.y=re.degToRad(i.turn),t.group.add(p),t.obstacles.push({x:f,z:r,r:.085})}const u=Bo.hatches.find(i=>i.id==="np-east-deck-hatch"),[v,m]=u.size,d=le({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${v},${m});
  vec2 edge = vec2(${v},${m})*.5-abs(q);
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
}`}),l=new Ee(new Yr(v,m).rotateX(-Math.PI/2),d);l.name=u.id,l.rotation.y=re.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function xd(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),c=document.createElement("canvas");c.width=512,c.height=s;const a=c.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let v=1;v<h;v++)a.beginPath(),a.moveTo(v/h*512,0),a.lineTo(v/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let v=0;for(const m of t.split(" ")){const d=m.length*34;a.fillStyle="#14181e",a.fillRect(v,15,d,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,v+d/2,50,d-6),v+=d+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const v=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((m,d)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(d*v+1,0,v-2,s),a.fillStyle="#fffced",a.fillText(m,(d+.5)*v,s*.54,v-5))})}const u=new _1(c);return u.colorSpace=qc,u.anisotropy=4,u}function vn(t,o=18){return new Xr(t.map(([e,n])=>new co(e,n)),o)}function bd(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new ye,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let c=[];for(const[u,v,m]of t){const d=m*Math.PI/180,l=Array.from({length:e},(i,f)=>{const r=2*Math.PI*f/e,p=Math.cos(r),w=Math.sin(r),b=p*u/1e3,x=w*u/1e3;return o.vertex([b,v/1e3,x],[p*Math.sin(d),Math.cos(d),w*Math.sin(d)],b,x)});for(let i=0;i<e;i++){const f=(i+1)%e;c.length?(o.tri(c[i],l[i],l[f]),o.tri(c[i],l[f],c[f])):o.tri(n,l[i],l[f])}c=l}for(let u=0;u<e;u++)o.tri(s,c[(u+1)%e],c[u]);const a=le({key:"elena-lawn-cover",surface:`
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
}`}),h=new Ee(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function yd(t,o){const e=(m,d,l=t.painted)=>{const i=Bo.furniture.find(r=>r.id===m),f=new Ee(d.build(),l);f.name=m+(l===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],Xa,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(m,d,l,i,f=!1){const r=l+i*.21;for(const p of[d-.21,d+.21]){for(const w of[r,l-i*.21])m.box(p-.015,0,w-.015,p+.015,w===r?.85:f?.62:.42,w+.015);f&&m.box(p-.02,.62,l-.23,p+.02,.66,l+.23)}m.box(d-.23,.42,l-.23,d+.23,.46,l+.23);for(let p=0;p<4;p++){const w=.515+.097*p;m.box(d-.225,w,r-.016,d+.225,w+.072,r+.016)}}const s=new ye,c=new ye;s.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const d of[-.84,.84])s.box(d-.02,0,m*.39-.02,d+.02,.725,m*.39+.02);for(const d of[-.55,0,.55])n(s,d,m*.75,m)}n(c,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",c);const a=new ye,h=new ye;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let m=0;m<4;m++){const d=m*Math.PI/2,l=Math.cos(d),i=Math.sin(d),f=(r,p,w)=>[r*l-w*i,p,r*i+w*l];h.quad(f(-u,2.33,u),f(u,2.33,u),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-u,2.24,u),f(u,2.24,u),f(u,2.33,u),f(-u,2.33,u))}e("np-patio-parasol",a);const v=le({key:"np-patio-canvas",params:{side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,v)}function Md(t,o){const e=new ye,n=new ye,s=new ye,[c,a]=h1.table;for(const r of[-1,1]){const p=c+r*.375,w=a+r*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(p-.023,0,x-.023,p+.023,.725,x+.023)}e.box(p-.016,.667,a-.817,p+.016,.725,a+.817),e.box(c-.352,.667,w-.016,c+.352,.725,w+.016)}e.seed=1;for(let r=0;r<8;r++){const p=c-.43+r*.108;e.box(p,.725,a-.9,p+.104,.755,a+.9)}for(const r of[-1,1])for(const p of[-.6,0,.6]){const w=c-.73*r,b=a+p;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-r*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-r*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*r];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(r,p,w){e.seed=1,e.box(r-.215,0,p-.215,r+.215,.087,p+.215),e.box(r-.201,.087,p-.201,r+.201,.103,p+.201),n.box(r-.021,.103,p-.021,r+.021,2.12,p+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],T=S*Math.PI/12,E=T+.13*k,G=A*(1-.068*Math.cos(8*T)+.035*Math.sin(3*T+2*k));return[r+G*Math.cos(E),k+(M===0?.016*Math.cos(8*T):0),p+G*Math.sin(E)]},z=S=>[r+.015*Math.cos(S*Math.PI/12),.17+b[0][0],p+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...h1.shade,!1),h(...h1.grey,!0);const[u,v]=h1.fire,m=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],d=(r,p,w)=>[u+p*Math.cos(r*Math.PI/16),w,v+p*Math.sin(r*Math.PI/16)];for(let r=-16;r<16;r++){for(let p=1;p<m.length;p++){const[w,b]=m[p-1],[x,z]=m[p],y=r>=-3&&r<3&&p>=3&&p<=4,S=y?n:s,M=y?.134:w,k=y?.134:x;S.quad(d(r,M,b),d(r,k,z),d(r+1,k,z),d(r+1,M,b)),y&&(p===3&&s.quad(d(r,M,b),d(r+1,M,b),d(r+1,w,b),d(r,w,b)),p===4&&s.quad(d(r,x,z),d(r+1,x,z),d(r+1,k,z),d(r,k,z)),r===-3&&s.quad(d(r,w,b),d(r,x,z),d(r,k,z),d(r,M,b)),r===2&&s.quad(d(r+1,M,b),d(r+1,k,z),d(r+1,x,z),d(r+1,w,b)))}n.quad(d(r,.191,.216),d(r,.191,.229),d(r+1,.191,.229),d(r+1,.191,.216))}const l=r=>Array.from({length:32},(p,w)=>{const[b,,x]=d(w,r,0);return[b,x]});n.horizontal(l(.078),.781),s.horizontal(l(.127),.165,!1);for(const r of[0,11,-11]){const[p,,w]=d(r,.17,0);n.box(p-.014,0,w-.014,p+.014,.222,w+.014)}const i=le({key:"station-patio-furniture",params:{side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),f=(r,p,w)=>{const b=new Ee(p.build(),w);b.name=r,b.rotation.y=-Math.atan2(D0.az,D0.ax),b.position.set(D0.ox,Ds,D0.oz),b.castShadow=b.receiveShadow=!0,o.add(b)};f("station-patio-dining",e,i),f("station-chiminea",s,t.pot),f("station-iron",n,t.ironBlack)}function zd(t,o,e){const[n,s]=pt(D0,-8.34,1.78),[c,a]=pt(D0,-5.98,-1.43);e.push({x:n,z:s,r:.265},{x:c,z:a,r:.12});const h=(d,l,i)=>{const f=new Ee(l,i);f.name=d,f.castShadow=f.receiveShadow=!0,o.add(f)},u=[];for(let d=0;d<24;d++){const l=d%12<2,i=l?-.016:.155,f=(d-1.5)*Math.PI/12;u.push(new $o(l?.051:.03,.737-i,.047).translate(l?.234:.224,(.737+i)/2,0).rotateY(-Math.atan2(D0.az,D0.ax)-f))}h("elena-bin-staves",Us(u).translate(n,0,s),t.timberBench);const v=vn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,s);h("elena-bin-rim",vn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,s),t.steel);const m=vn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(c,0,a);h("elena-bin-liner-and-light-base",Us([v,m]),t.ironBlack),h("elena-lawn-light",vn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(c,0,a),Ya(null,new y0(.86,.735,.49),"elena-lawn-diffuser"))}function Sd(t,o){const e=new ns;e.name="props";const n=[],s=[];for(const x of o.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new Yr(x.w,z),S=Ya(xd(x.text,x.w,x.darkTiles),new y0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new Ee(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const c=vn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=vn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=vn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=vn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),v=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=vn(v,32),d=m.getIndex().array,l=(v.length-1)*6,i=[],f=[];for(let x=0;x<d.length;x+=l){const z=x+l;i.push(...d.subarray(x,z-6)),f.push(...d.subarray(z-6,z))}m.setIndex(i.concat(f)),m.clearGroups(),m.addGroup(0,i.length,0),m.addGroup(i.length,f.length,1);const r=le({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${$0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${M0.ox},${M0.oz});
      float across = dot(delta, vec2(${M0.cx},${M0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${M0.ax},${M0.az}));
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
    }`}),p=(x,z,y,S,M="none",k=!1,A=0)=>{const T=A?new Ee(m,[r,t.soil]):new Ee(k?h:S?c:a,k?t.ceramicBlue:t.pot);A&&!S&&T.scale.set(.66,.64,.66),T.position.set(x,z+(A?.012*(S?1:.7):.03),y);const E=new Ee(u,A?r:t.pot);E.position.set(x,z,y),E.scale.setScalar(S?1:.7),E.receiveShadow=!0,e.add(E),T.rotation.y=x*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const G=S?.5:k?.55:.31;n.push({x,y:z+G+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),s.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=pt(M0,8.25,x);p(z,$0,y,!0,"none",!1,x)}const w=new ye,b=new ye;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=pt(M0,x,z),M=(k,A,T,E,G,P,I)=>{const[q,L]=pt(M0,x+A,z+T);k.obox(q,L,M0.ax,M0.az,E,G,$0+P,$0+I)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);s.push({x:y,z:S,r:.25}),n.push({x:y,y:$0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,T]=pt(M0,x+.24*k,z);n.push({x:A,y:$0+.81+k*.23+(z>0?.12:0),z:T,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new Ee(w.build(),t.painted),new Ee(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-Je+.35,!0],[1.68,Je-.35,!0],[5.6,-Je+.3,!1]]){const[S,M]=pt(xo,x,z);p(S,We,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=pt(ho,ms-1.72,x*.86);p(z,We,y,!1,"red")}p(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),p(-146,0,47.6,!1,"red");{const x=new ye,[z,y]=pt(xo,5.75,Je-.28),S=xo.ax,M=xo.az;for(let A=-2;A<=2;A++)x.obox(z+xo.cx*A*.082,y+xo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+xo.cx*.17,y+xo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+xo.cx*.17,y+M*A+xo.cz*.17,S,M,.05,.05,.42,.9);const k=new Ee(x.build().translate(0,We,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),s.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return yd(t,e),Md(t,e),zd(t,e,s),e.add(bd()),{group:e,balls:n,obstacles:s}}const kd=`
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
}`,Pd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ad(t){const o=new ns;o.name="motes";const e=[];for(const s of t){const c=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new Ro;h.setAttribute("position",new Mr(c,3)),h.setAttribute("aSeed",new Mr(a,4));const u=s.a1-s.a0,v=s.c1-s.c0,m=new Or({vertexShader:kd,fragmentShader:Pd,uniforms:{uTime:Me.uTime,uSunColor:Me.uSunColor,tShadow:{value:null},uShadowMat:{value:new go},uBoxMin:{value:new ht(0,s.y0,0)},uBoxSize:{value:new ht(u,s.y1-s.y0,v)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ol,depthWrite:!1,transparent:!0}),d=new Hl(h,m);d.frustumCulled=!1;const[l,i]=pt(s.f,s.a0,s.c0);d.matrixAutoUpdate=!1,d.matrix.makeBasis(new ht(s.f.ax,0,s.f.az),new ht(0,1,0),new ht(s.f.cx,0,s.f.cz)),d.matrix.setPosition(l,0,i),d.renderOrder=20,o.add(d),e.push(m)}return{group:o,bind:(s,c)=>{const a=s.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=c,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Ed(t,o,e){const n=new ns;n.name="world";const s=pd(),c=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=B5(rh(lh)),h=new Ee(yf($2),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Ro,j=[[1,ps,-X0,.12],[uo.level.rampLength,ps,.12,X0],[ps,ro.a1,-ro.hw,ro.hw],[Io.a0,Io.a1+.3,-1.7,Io.hw]],C=[],F=[];for(const[X,it,at,gt]of j){const Gt=C.length/3;for(const[Ot,jt]of[[X,at],[it,at],[it,gt],[X,gt]]){const[Jt,o0]=pt(M0,Ot,jt);C.push(Jt,$0,o0)}F.push(Gt,Gt+2,Gt+1,Gt,Gt+3,Gt+2)}if(D.setAttribute("position",new Xe(C,3)),D.setAttribute("normal",new Xe(C.map((X,it)=>it%3===1?1:0),3)),D.setAttribute("uv",new Xe(new Array(C.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let X=0;X<F.length;X+=3)[F[X+1],F[X+2]]=[F[X+2],F[X+1]];D.setIndex(F),D.computeVertexNormals()}const ot=new Ee(D,a);ot.receiveShadow=!0,n.add(ot)}await c();const u=new ye,v=(D,j,C,F,K,ot,X=ot)=>{const it=(at,gt,Gt)=>{const[Ot,jt]=pt(D,at,gt);return[Ot,Gt,jt]};u.quad(it(j,F,ot),it(j,K,ot),it(C,K,X),it(C,F,X))},m=-1.075;v(pe,0,Ho,m,.02,0,We);const[d,l]=pt(pe,0,m),[i,f]=pt(pe,Ho,m),r=[-pe.cx,0,-pe.cz];u.tri(u.vertex([d,0,l],r,0,0),u.vertex([i,We,f],r,Ho,We),u.vertex([i,0,f],r,Ho,0)),Qo.forEach((D,j)=>v(pe,D,Qo[j+1]??Ho,.02,.78,We*(j+1)/Qo.length)),n.add(Ef(s,a)),n.add(Mf(s)),n.add(bf(s,a)),n.add(kf(s,e.foliageDensity)),v(pe,Ho,p2,-1.12,1.12,We);const p=(D,j=!1)=>{const C=X=>U0(pe,...pt(xo,X,D))[1],F=j?Jo:(-1.12-C(0))/(C(1)-C(0)),[K,ot]=pt(xo,F,D);return[K,We+(j?.001:0),ot]};u.quad(p(-Je),p(Je),p(Je,!0),p(-Je,!0)),v(Ss,0,Ve.end,-.64,Ve.across[0],0,.5),Ve.risers.forEach((D,j)=>v(Ss,D+Yn,Ve.risers[j+1]??Ve.end,Ve.across[0],Ve.across[1],.5*(j+1)/Ve.risers.length)),n.add(If(s));const w=Gs.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[j,C]=w.pts[D-1],[F,K]=w.pts[D],ot=_e([j,C],[F-j,K-C]);v(ot,-.07,Math.hypot(F-j,K-C)+.07,-1.15,1.15,We+5e-4*D)}const b=(D,j)=>{const[C,F]=pt(ho,-.35,D);if(j)return[C,We+.002,F];const ot=(-1.5-U0(Po,C,F)[1])/(ho.ax*Po.cx+ho.az*Po.cz);return[C+ho.ax*ot,We,F+ho.az*ot]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),T2.draw(u);const x=new Ee(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const z=dd(s);z.signs.push(...I3),n.add(z.group),n.add(ah(s,e.foliageDensity,!1)),await c(),o(.45,"Filling the pools");const y=gd(s);n.add(y.group);const S=Sd(s,z);n.add(S.group),await c();const M=[...y.obstacles,...S.obstacles],k=(D,j)=>{if(Eh(D,j))return!1;const[C,F]=U0(M0,D,j);if(Ph(C,F)||C>=ro.a1-.34&&C<=Io.a1&&Math.abs(F)<Io.hw)return!1;const K=C>ps-.55?1.15:X0;let ot=C>=-1.38&&C<ro.a1-.34&&Math.abs(F)<K-.22;if(Ir(C,F,.22)&&(ot=!0),C>=0&&C<ro.a1&&Math.abs(F)<X0&&!ot)return!1;for(const N0 of Gs){const f0=jn(N0,D,j);f0.d<=N0.hw-.05&&f0.s>=N0.walk[0]&&f0.s<=N0.walk[1]&&(ot=!0)}if(!ot)for(const N0 of Zo)fs(N0,D,j,-.22)&&(ot=!0);!ot&&D<-161&&j<30&&io(D,j,X2)&&(ot=!0),!ot&&D>De.x0+.25&&D<De.x1&&j>De.z0+.25&&j<De.z1-.25&&(ot=!0),!ot&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(ot=gc(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98);const[X,it]=U0(W1,D,j);X>=-.56&&X<On-.22&&Math.abs(it)<.31&&(ot=!0);const[at,gt]=U0(Ss,D,j);if(at>=0&&at<Ve.end&&(gt<-.6||gt>Ve.across[1])&&Math.abs(gt)<1.4||at>2.4&&at<3.7&&Math.abs(gt)>.61&&Math.abs(gt)<1.4||(ot=b3(D,j)||x5(D,j)||Mi(D,j)||(k3(D,j)??ot),c3(D,j)||!ot&&!n3(D,j))||D<-181&&j>9&&j<25.3&&(io(D,j,Li)||vs(D,j,Li)<.25)||j>89&&j<101&&D<-134&&D>-140&&(io(D,j,Lr)||vs(D,j,Lr)<.22))return!1;const[Gt,Ot]=U0(ho,D,j);if(Gt>ms-1.39&&Gt<ms-.78&&Math.abs(Ot)>.8&&Math.abs(Ot)<1.8||Gt>-.78&&Gt<.1&&Math.abs(Ot)>.63&&Math.abs(Ot)<1.9)return!1;const[jt,Jt]=U0(D0,D,j);if(gh(D,j)||kh(jt,Jt)||jt>-1&&jt<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[o0,l0]=U0(xo,D,j);if(Math.abs(o0-Jo+.15)<.36&&Math.abs(l0)>.9&&Math.abs(l0)<Je+.3||o0>qs-.48&&o0<qs+.15&&Math.abs(l0)>1.14&&Math.abs(l0)<1.94||P5(D,j,.38)||k5(D,j,.38))return!1;for(const N0 of M)if(Math.hypot(D-N0.x,j-N0.z)<N0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=jf(s,z,e.foliageDensity,(D,j,C)=>jr(D,j,C),S.balls);n.add(A.group);const T=hh(A.group,s,e.foliageDensity);for(const D of A.obstacles)M.push(D);await c();const E=[];for(const D of z.lanterns.filter(j=>j.hanging)){const j=new Yl(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),E.push(j)}const G=[];{const[D,j]=pt(M0,ps/2,0);G.push([D,j,M0.ax,M0.az,ps/2,X0,sn,2.4]);const[C,F]=pt(xo,(Jo+qs)/2,0),[K,ot]=pt(ho,ms/2,0);G.push([K,ot,ho.ax,ho.az,ms/2,1.27,Ls,1.5]),G.push([C,F,xo.ax,xo.az,(Jo-qs)/2,Je,Ls,2.2])}Na("covered passages",G.length,Me.uCoverA.value.length),G.forEach((D,j)=>{Me.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),Me.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const P=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=ro.a0,j=Io.a1,[C,F]=pt(M0,(D+j)/2,0);P.push({cx:C,cz:F,ax:M0.ax,az:M0.az,halfLen:(j-D)/2,halfWidth:ro.hw+.2,height:3.6,density:.18})}Na("shaft air boxes",P.length,po.air);const I=(D,j)=>{for(const C of G){const F=D-C[0],K=j-C[1],ot=F*C[2]+K*C[3],X=-F*C[3]+K*C[2];if(Math.abs(ot)<C[4]&&Math.abs(X)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(ot))/2)}return 0},q=(D,j)=>{for(const K of B2.mats){const ot=D-K.x,X=j-K.z,it=Math.cos(K.angle),at=Math.sin(K.angle);if(Math.abs(it*ot+at*X)<K.along&&Math.abs(-at*ot+it*X)<K.across)return"pebble"}const[C,F]=U0(M0,D,j);if(Ir(C,F)&&Math.abs(F)>X0)return"tile";if(C>0&&C<1.65&&F>.12&&F<X0)return"rubber";for(const K of Zo)if(fs(K,D,j)&&K.kind===2)return"glaze";if(Mi(D,j)&&x2(D,j)[0]>=.15)return"tile";if(gc(D,j)||j>85&&D>-139)return"deck";for(const K of Gs)if(jn(K,D,j).d<K.hw&&K.kind===2)return"glaze";return"tile"},L=Ad([{f:M0,a0:.2,a1:ps,c0:-X0+.05,c1:X0-.05,y0:$0+.1,y1:sn-.1,n:1400},{f:M0,a0:ps,a1:Io.a1,c0:-1.7,c1:Io.hw,y0:$0+.1,y1:3.3,n:1600}]);n.add(L.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:qr[0],z:qr[1],kind:"pool"},{x:Tr[0],z:Tr[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:z,walkable:k,groundY:G2,surfaceAt:q,coverAt:I,airs:P,lights:E,emitters:R,motes:L}}const Id=2.1,Ji=3.8,Td=.75;class qd{constructor(o){_0(this,"x",0);_0(this,"z",0);_0(this,"yaw",0);_0(this,"pitch",0);_0(this,"eye",1.62);_0(this,"y",0);_0(this,"vx",0);_0(this,"vz",0);_0(this,"phase",0);_0(this,"crouchT",0);_0(this,"yawVel",0);_0(this,"dip",0);_0(this,"lastGround",0);_0(this,"onStep",null);_0(this,"speed",0);this.env=o}teleport(o,e,n,s,c){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=c!==void 0?c-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const c=e.crouch?Td:e.run?Ji:Id,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),v=Math.sin(this.yaw);let m=a*e.move.y+u*e.move.x,d=h*e.move.y+v*e.move.x;const l=Math.hypot(m,d);l>1&&(m/=l,d/=l);const i=m*c,f=d*c,r=l>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*r),this.vz+=(f-this.vz)*Math.min(1,o*r);const p=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<b;M++){const k=this.vx*o/b,A=this.vz*o/b,T=this.x+k,E=this.z+A;this.env.walkable(T,E)?(this.x=T,this.z=E):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-p,this.z-w);this.speed=o>0?x/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,c=e,a=Math.min(1,this.speed/Ji),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*c*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*c*Math.min(1,this.speed/.6),v=Math.sin(n*1.6)*.004*c,m=Math.cos(this.yaw),d=Math.sin(this.yaw);o.position.set(this.x+m*u,this.y+s+h+v-this.dip*c,this.z+d*u),o.rotation.order="YXZ";const l=re.clamp(-this.yawVel*.012,-.05,.05)*c+Math.sin(this.phase*.5)*.004*c*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*c,-this.yaw,l)}}function Qi(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);let h=0,u=0,v=0;for(let m=0;m<n;m++){const d=Math.random()*2-1;e?(h=.99765*h+d*.099,u=.963*u+d*.2965,v=.57*v+d*1.0526,a[m]=(h+u+v+d*.1848)*.18):a[m]=d}}return s}function t2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of e){const u=Math.floor((h+c*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return s}class _d{constructor(o){_0(this,"ctx",null);_0(this,"master");_0(this,"dry");_0(this,"wetIn");_0(this,"wetOut");_0(this,"passageSend");_0(this,"courtSend");_0(this,"noise");_0(this,"pink");_0(this,"cicadas",[]);_0(this,"pools");_0(this,"poolGain");_0(this,"poolPanner");_0(this,"outside");_0(this,"nextSong",0);_0(this,"nextVoice",0);_0(this,"birds");_0(this,"whistle");_0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=Qi(e,3),this.pink=Qi(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const c=e.createConvolver();c.buffer=t2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=t2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(c).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,c=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=c,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,c.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),s.connect(c).connect(a).connect(this.outside)}for(const[s,c,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const v=o.createOscillator();v.frequency.value=1/c;const m=o.createGain();m.gain.value=.022,v.connect(m).connect(u.gain);const d=o.createGain();d.gain.value=420,v.connect(d).connect(h.frequency),v.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(c=>Math.hypot(c.x-s.x,c.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const c=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const v=o.createGain();v.gain.value=.5,u.connect(v).connect(h.gain),u.start();const m=o.createGain();m.gain.value=0;const d=this.panner(s.x,3.5,s.z,2.5,1.4);c.connect(a).connect(h).connect(m).connect(d),d.connect(this.dry),d.connect(this.wetIn),this.cicadas.push({g:m,p:d,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=600,c.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(c.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(c).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const c=this.birds.filter(d=>{const l=Math.hypot(o-d.x,e-d.z);return l>5&&l<17}),a=c[Math.floor(Math.random()*c.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let v=n.currentTime+.04;const m=(d,l,i,f,r)=>{const p=n.createOscillator();p.setPeriodicWave(this.whistle);const w=d*(.9+Math.random()*.2);p.frequency.setValueAtTime(l*u,v),p.frequency.exponentialRampToValueAtTime(i*u,v+w*.32),p.frequency.exponentialRampToValueAtTime(f*u,v+w*.86),p.frequency.exponentialRampToValueAtTime(f*u*.92,v+w);const b=n.createGain();b.gain.setValueAtTime(0,v);const x=r*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,v+.012),b.gain.exponentialRampToValueAtTime(x*.65,v+w*.62),b.gain.linearRampToValueAtTime(0,v+w),p.connect(b).connect(h),p.start(v),p.stop(v+w),v+=w+.008+Math.random()*.014};if(!s)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),v+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),v+=.1;const d=3+Math.floor(Math.random()*4);for(let l=0;l<d;l++){const i=3420-l*95;m(.062,i,i*1.15,i*.75,.012-l*.001)}}this.nextSong=v+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,c=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),v=s.createGain(),m=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let d=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,d=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,d=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,d=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,d=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,d=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,v.gain.setValueAtTime(0,c),v.gain.linearRampToValueAtTime(.32*m,c+.004),v.gain.exponentialRampToValueAtTime(.001,c+d),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(v),v.connect(this.dry),v.connect(this.wetIn),a.start(c,Math.random()*2,d+.02),o==="pebble")for(let l=1;l<3;l++){const i=s.createBufferSource();i.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,c+l*.025),f.gain.linearRampToValueAtTime(.12*m,c+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,c+l*.025+.04),i.connect(h),i.connect(f).connect(this.dry),i.start(c+l*.025,Math.random()*2,.05)}}update(o,e,n,s,c,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,v=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,v,.05),u.positionY.setTargetAtTime(e,v,.05),u.positionZ.setTargetAtTime(n,v,.05),u.forwardX.setTargetAtTime(Math.sin(s),v,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),v,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*c,v,.3),this.courtSend.gain.setTargetAtTime(.25*(1-c),v,.3),this.cicadas.forEach((l,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*c),v,.5)});let m=1/0,d;for(const l of this.pools){const i=Math.hypot(o-l.x,n-l.z);i<m&&(m=i,d=l)}d&&(this.poolPanner.positionX.value=d.x,this.poolPanner.positionZ.value=d.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),v,.4),this.outside.gain.setTargetAtTime(1-c*.59,v,.32),this.enabled&&v>=this.nextSong&&this.song(o,n)}}const ul=_e([-100.46,74.56],[45.08,-26.42]),Gd=(t,o)=>pt(ul,t,o),Zd=(t,o)=>U0(ul,t,o),Dd={x0:-125,x1:-46,z0:38,z1:154};function za(t,o,e,n,s,c,a){const[h,u]=Gd(n,s);return{id:t,label:o,photo:"IMG_"+e,x:h,z:u,yaw:c,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const sc=[za("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),za("E2A","Eva · pool gate",2504,.045,0,239.6,-12),za("E2B","Eva · bench",2727,38.4,0,235,-20),za("E2C","Teodoro · inland",2493,0,40,329.6,-15),za("E2D","Eva · paving",2732,18.8,0,218,-45),za("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[nc,e2]=Sl.find(t=>t.id==="jorge").points,Wd=_e([nc[0],nc[1]],[e2[0]-nc[0],e2[1]-nc[1]]),Ld=(t,o)=>pt(Wd,t,o),jd={x0:-140,x1:-15,z0:100,z1:198};function Sa(t,o,e,n,s,c,a,h){const[u,v]=Ld(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:v,yaw:c,pitch:a,fov:62,note:h}}const ac=[Sa("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Sa("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Sa("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Sa("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Sa("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Sa("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Rd=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Cd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Fd={x0:-130,x1:49,z0:90,z1:245},cc=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Cd,...Rd],Nr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:kt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Nd(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Nr[0]:Nr.find(e=>e.id===o)??null}const Ze=t=>document.getElementById(t);function o1(t,o){Ze("loader-bar").style.width=Math.round(t*100)+"%",Ze("loader-text").textContent=o}function Br(t){const o=Ze("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",Ze("loader").hidden=!0}const Bd=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Vd(t,o){if(fs(Zo[1],t,o)||fs(Zo[2],t,o))return"Calle Elena · covered walkway";if(fs(Zo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>De.x0&&t<De.x1&&o>De.z0&&o<De.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(io(t,o,ja)||io(t,o,Ra))return"Main car park · provisional";if(t>-92&&S1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Gs){const c=jn(s,t,o).d;c<n&&(n=c,e=s.name)}return e}async function $d(){var P0;const t=R3(),o=cc.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),e=sc.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),n=ac.find(dt=>{var _t;return dt.id===((_t=t.cam)==null?void 0:_t.toUpperCase())}),s=e?sc[0]:n?ac[0]:o?cc[0]:Er[0];!e&&!o&&!n&&fh();{const dt=new URLSearchParams(location.search);dt.get("el")&&(Da.el=Number(dt.get("el"))),dt.get("az")&&(Da.az=Number(dt.get("az")))}Qa&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const c=Ze("view"),a=new Wi(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Qa&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Wi.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new a5(c,()=>a.value)}catch(dt){Br("WebGL 2 is required. "+dt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Br("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,v=new Ur,m=new Xl(62,16/9,.05,400);v.add(m),o1(.05,"Lighting the sky");const d=new d5(u);v.add(d.dome);const l=new Kl(16777215,1);l.castShadow=!0,v.add(l,l.target),h.sun=l;const i=new Zl(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),m.add(i,i.target);let f=s.shafts??1,r=s.warm??0;const p={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=s.ev??0;let x=Si(a.value.time);const z=()=>e?Dd:n?jd:o?Fd:w?p:b===1?r3:b===2?i3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:r,S=()=>{Me.uSkyWarm.value=y(),x=Si(a.value.time),l.color.copy(x.colour),l.intensity=Me.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(Me.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*f,h.flare=a.value.time==="midday"?.5:1,Gi(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,d.refreshEnvironment(v);const dt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),_t=Me.uSunIntensity.value*Math.pow(dt,.6)*.42*(1+.9*Me.uSkyWarm.value);Me.uGroundBounce.value.setRGB(x.colour.r*.4*_t,x.colour.g*.26*_t,x.colour.b*.17*_t)},M=qn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],T=()=>{const[dt,_t]=A();h.fit(dt,_t,t.w?1:k()),m.aspect=dt/_t,m.fov=dt<_t?78:62,m.updateProjectionMatrix()};T(),S(),o1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Bd();const E=e||n||o?null:dh().catch(dt=>(console.warn("Miguel banana unavailable",dt),null)),G=e?await(await $c(async()=>{const{buildEva:dt}=await import("./index-4Cwrq7zX.js");return{buildEva:dt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(v):n?await(await $c(async()=>{const{buildJorge:dt}=await import("./index-C4buWJnV.js");return{buildJorge:dt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(v):o?await(await $c(async()=>{const{buildCoast:dt}=await import("./index-D-CLAVXd.js");return{buildCoast:dt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(v):await Ed(v,(dt,_t)=>o1(.15+.7*dt,_t),M),P=await E;P&&((P0=G.group.getObjectByName("W1"))==null||P0.add(P)),h.setAirBoxes(G.airs),u.shadowMap.needsUpdate=!0;const I=new qd({walkable:G.walkable,groundY:G.groundY});function q(dt=!1){var B0;const _t=!e&&!n&&!o&&(b>0?I.x>-103||I.z<-15:I.x>-95||I.z<-25),Tt=_t?b===2?I.z>22&&I.x>-48?2:1:I.z>28&&I.x>-42?2:1:0,Ct=w?3:0,p0=!e&&!n&&!o&&!_t&&I.x>-195-Ct&&I.x<-143+Ct&&I.z>1-Ct&&I.z<37+Ct;if(Tt!==b||p0!==w){w=p0;const ve=b>0;b=Tt,ve!==Tt>0&&Me.uSkyWarm.value!==y()?S():(Gi(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(B0=G.sections)!=null&&B0.update(I.x,I.z,dt)&&(u.shadowMap.needsUpdate=!0)}const L=new _d(G.emitters);L.setEnabled(a.value.sound);const R=e??n??o??j3(t.cam)??Nd(t.cam),D=(dt,_t=!0)=>{I.teleport(dt.x,dt.z,dt.yaw,dt.pitch,dt.y),q(!0);const Tt=dt.time??"golden";_t&&(h.viewEV=dt.ev??0);const Ct=dt.sunEl??NaN,p0=dt.sunAz??NaN;_t&&(r=dt.warm??0);const B0=_t?y():Me.uSkyWarm.value,ve=!(Object.is(Gn.el,Ct)&&Object.is(Gn.az,p0))||B0!==Me.uSkyWarm.value;if(Me.uSkyWarm.value=B0,_t&&(f=dt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*f,Gn.el=Ct,Gn.az=p0),_t&&(!t.time&&a.value.time!==Tt||ve)){t.time||(a.value.time=Tt),S();const e0=document.getElementById("s-time");e0&&(e0.value=Tt)}if(h.glareWorld=null,h.glareAmt=0,_t&&dt.glare){I.apply(m,0,0),m.updateMatrixWorld();const s0=new ht(dt.glare[0]*2-1,dt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();h.glareWorld=m.position.clone().addScaledVector(s0,11),h.glareAmt=dt.glare[2]}const Wt=Ze("compare");Wt.src="photos-ref/"+dt.photo+".jpg"};D(R??s,!!R),I.apply(m,0,0),o1(.92,"Compiling shaders"),await u.compileAsync(v,m),o1(1,"Ready"),Ze("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",F=!!R&&(!t.hud||t.autostart)&&!t.hud;const K=new Set,ot={move:new co,run:!1,crouch:!1,lookDX:0,lookDY:0};let X=!1,it=!1;const at={id:-1,x:0,y:0,cx:0,cy:0},gt={id:-1,x:0,y:0};let Gt=!1,Ot=0,jt=0;const Jt=.0022,o0=Ze("hud"),l0=Ze("panel"),N0=Ze("title"),f0=dt=>{const _t=Ze("toast");_t.textContent=dt,_t.classList.add("show"),clearTimeout(f0.h),f0.h=window.setTimeout(()=>_t.classList.remove("show"),1800)},Q0=dt=>{j=dt,N0.hidden=dt!=="title",o0.hidden=dt==="title"||!t.hud,l0.hidden=dt!=="pause",dt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Q0(j);const K0=()=>{j==="play"&&a.value.sound&&L.start()};window.addEventListener("click",K0),window.addEventListener("pointerdown",K0),window.addEventListener("touchend",K0,{passive:!0});const qt=()=>{if(!(Qa||!t.hud))try{const dt=c.requestPointerLock();dt&&typeof dt.catch=="function"&&dt.catch(()=>{})}catch{}};Ze("explore").addEventListener("click",()=>{F=!1,Q0("play"),qt()});const Ft=()=>Q0("pause");Ze("title-gear").addEventListener("click",Ft),Ze("btn-pause").addEventListener("click",Ft),Ze("panel-close").addEventListener("click",()=>Q0(N0.hidden||j!=="title"?"play":"title")),Ze("btn-resume").addEventListener("click",()=>{Q0("play"),qt()}),Ze("btn-restart").addEventListener("click",()=>{D(s),Q0("play"),qt(),f0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!Qa&&Q0("pause")}),c.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&qt()}),window.addEventListener("keydown",dt=>{var _t,Tt;dt.repeat||K0(),K.add(dt.code),dt.code==="Escape"&&(j==="pause"?(Q0("play"),qt()):j==="play"&&Q0("pause")),j==="play"&&(dt.code==="KeyF"&&!dt.shiftKey&&(a.set("flashlight",!a.value.flashlight),f0(a.value.flashlight?"Torch on":"Torch off")),dt.code==="KeyF"&&dt.shiftKey&&((Tt=(_t=document.documentElement).requestFullscreen)==null||Tt.call(_t)),dt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),f0(a.value.bounce?"Bounced light on":"Bounced light off")),dt.code==="KeyC"&&(X=!X),dt.code==="KeyP"&&Mt())}),window.addEventListener("keyup",dt=>K.delete(dt.code)),window.addEventListener("blur",()=>K.clear()),document.addEventListener("mousemove",dt=>{j==="play"&&(document.pointerLockElement===c?(ot.lookDX+=dt.movementX*Jt,ot.lookDY+=dt.movementY*Jt):Gt&&(ot.lookDX+=(dt.clientX-Ot)*Jt*1.4,ot.lookDY+=(dt.clientY-jt)*Jt*1.4,Ot=dt.clientX,jt=dt.clientY))}),c.addEventListener("mousedown",dt=>{Gt=!0,Ot=dt.clientX,jt=dt.clientY}),window.addEventListener("mouseup",()=>Gt=!1);const E0=Ze("stick"),I0=E0.querySelector("i");E0.addEventListener("touchstart",dt=>{const _t=dt.changedTouches[0],Tt=E0.getBoundingClientRect();at.id=_t.identifier,at.cx=Tt.left+Tt.width/2,at.cy=Tt.top+Tt.height/2,at.x=(_t.clientX-at.cx)/(Tt.width/2),at.y=(_t.clientY-at.cy)/(Tt.height/2),dt.preventDefault()},{passive:!1});const Nt=dt=>{for(const _t of Array.from(dt.changedTouches))if(_t.identifier===at.id){const Tt=E0.getBoundingClientRect();let Ct=(_t.clientX-at.cx)/(Tt.width/2),p0=(_t.clientY-at.cy)/(Tt.height/2);const B0=Math.hypot(Ct,p0);B0>1&&(Ct/=B0,p0/=B0),at.x=Ct,at.y=p0,I0.style.transform="translate("+Ct*34+"px,"+p0*34+"px)"}else _t.identifier===gt.id&&(ot.lookDX+=(_t.clientX-gt.x)*.0048,ot.lookDY+=(_t.clientY-gt.y)*.0048,gt.x=_t.clientX,gt.y=_t.clientY);dt.preventDefault()},T0=dt=>{for(const _t of Array.from(dt.changedTouches))_t.identifier===at.id&&(at.id=-1,at.x=at.y=0,I0.style.transform=""),_t.identifier===gt.id&&(gt.id=-1)};c.addEventListener("touchstart",dt=>{if(j!=="play")return;const _t=dt.changedTouches[0];gt.id<0&&(gt.id=_t.identifier,gt.x=_t.clientX,gt.y=_t.clientY),dt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Nt,{passive:!1}),window.addEventListener("touchend",T0),window.addEventListener("touchcancel",T0),Ze("btn-crouch").addEventListener("click",()=>X=!X),Ze("btn-run").addEventListener("click",()=>{it=!it,Ze("btn-run").classList.toggle("on",it)}),Ze("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const V0=[["exposure",dt=>(dt>=0?"+":"")+dt.toFixed(1)+" EV"],["bodycam",dt=>Math.round(dt*100)+"%"],["motion",dt=>Math.round(dt*100)+"%"],["sharpness",dt=>Math.round(dt*100)+"%"]];for(const[dt,_t]of V0){const Tt=Ze("s-"+dt),Ct=Ze("o-"+dt);Tt.value=String(a.value[dt]),Ct.textContent=_t(Number(Tt.value)),Tt.addEventListener("input",()=>{a.set(dt,Number(Tt.value)),Ct.textContent=_t(Number(Tt.value))})}const d0=Ze("s-quality"),W0=()=>d0.querySelectorAll("button").forEach(dt=>dt.classList.toggle("on",dt.dataset.q===a.value.quality));W0(),d0.querySelectorAll("button").forEach(dt=>dt.addEventListener("click",()=>{const _t=dt.dataset.q;a.set("quality",_t),h.setQuality(qn[_t]),T(),S(),W0(),f0(qn[_t].label)}));const Kt=Ze("s-time");Kt.value=a.value.time,Kt.addEventListener("change",()=>{a.set("time",Kt.value),S()});const Rt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[dt,_t]of Rt){const Tt=Ze(dt);Tt.checked=!!a.value[_t],Tt.addEventListener("change",()=>a.set(_t,Tt.checked))}a.on((dt,_t)=>{for(const[Tt,Ct]of Rt)Ct===_t&&(Ze(Tt).checked=!!dt[Ct]);_t==="sound"&&(L.setEnabled(dt.sound),dt.sound&&L.start())});const nt=Ze("photo-views");for(const dt of[...Er,...Nr,...cc,...ac,...sc]){const _t=document.createElement("button");_t.innerHTML="<b>"+dt.id+"</b>"+dt.label,_t.title=dt.note+" ("+dt.photo+")",_t.addEventListener("click",()=>{if(sc.includes(dt)!==!!e||cc.includes(dt)!==!!o||ac.includes(dt)!==!!n){const Tt=new URL(location.href);Tt.searchParams.set("cam",dt.id),location.assign(Tt);return}D(dt),Q0("play"),qt()}),nt.appendChild(_t)}const lt=Ze("t-compare");lt.addEventListener("change",()=>Ze("compare").hidden=!lt.checked);const Mt=()=>{h.render(v,m,{time:performance.now()/1e3,dt:1/60});const dt=c.toDataURL("image/jpeg",.92),_t=document.createElement("a"),Tt=new Date,Ct=p0=>String(p0).padStart(2,"0");_t.download="villacana-"+Tt.getFullYear()+"-"+Ct(Tt.getMonth()+1)+"-"+Ct(Tt.getDate())+"T"+Ct(Tt.getHours())+"-"+Ct(Tt.getMinutes())+"-"+Ct(Tt.getSeconds())+".jpg",_t.href=dt,_t.click(),f0("Still saved")};Ze("btn-save").addEventListener("click",Mt),window.addEventListener("resize",T);let At=performance.now(),Dt=0,It=0,Et=0,Yt=0,Qt="",z0=0;const b0={camera:m,pipeline:h,scene:v,store:a,world:G,player:I,frames:0,fps:0,openPanel:Ft,goHero:D,updateSections:q};window.__pilot=b0;const S0=dt=>{const _t=Math.min(.1,(dt-At)/1e3);At=dt;const Tt=dt/1e3;Me.uTime.value=Tt;const Ct=a.value;if(Me.uBounce.value+=((Ct.bounce?1:0)-Me.uBounce.value)*Math.min(1,_t*6),i.intensity=Ct.flashlight?14:0,j==="play"&&!F){const p0=B0=>K.has(B0)?1:0;ot.move.set(p0("KeyD")-p0("KeyA")+at.x,p0("KeyW")+p0("ArrowUp")-p0("KeyS")-p0("ArrowDown")-at.y),ot.lookDX+=(p0("ArrowRight")-p0("ArrowLeft"))*_t*1.8,ot.run=K.has("ShiftLeft")||K.has("ShiftRight")||it||Math.hypot(at.x,at.y)>.95,ot.crouch=X,I.update(_t,ot,Ct.motion)}else j==="title"&&(ot.lookDX=Math.sin(Tt*.15)*6e-4,ot.lookDY=0,ot.move.set(0,0),I.update(_t,ot,Ct.motion));if(ot.lookDX=0,ot.lookDY=0,I.apply(m,F?0:Ct.motion,Tt),q(),d.follow(m),L.update(m.position.x,m.position.y,m.position.z,I.yaw,G.coverAt(I.x,I.z),Tt),j==="play"&&t.hud){const p0=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":Vd(I.x,I.z);p0!==Qt&&(Qt=p0,z0=Tt,Ze("place").textContent=p0),Ze("place").style.opacity=Tt-z0<3.5?"1":"0"}G.motes.group.visible=Ct.shafts,G.motes.bind(l,h.height/(2*Math.tan(m.fov*Math.PI/360))),h.render(v,m,{time:Tt,dt:_t}),Dt++,Yt++,Et+=_t,Et>1&&(It=Yt/Et,Yt=0,Et=0),b0.frames=Dt,b0.fps=Math.round(It),requestAnimationFrame(S0)};I.onStep=dt=>L.step(G.surfaceAt(I.x,I.z),dt,ot.crouch),requestAnimationFrame(S0)}$d().catch(t=>Br(String(t&&t.message?t.message:t)));export{ye as M,ul as a,Ad as b,Wd as c,Ld as d,k2 as e,vd as f,pd as g,io as h,vs as i,Zd as l,Zt as m,Lc as p,a0 as r,U0 as t,Ke as x};
