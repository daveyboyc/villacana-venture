const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DY4JeR2Y.js","./asset-B0O_qCSk.js","./RoundedBoxGeometry-D8DRuMtk.js","./middle_pool-CNYJlHDj.js","./silvia-paving-CfBNwrLD.js","./materials-CDJX_Bj6.js","./facade-kit-BCiCJ6Go.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-lUVDFSEv.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-Daur677a.js","./index-CgtXjs7E.js","./smooth-path-CP9RzwDv.js","./paseo-details-CW11Esuy.js","./catalog-BkQnXhMG.js"])))=>i.map(i=>d[i]);
var pl=Object.defineProperty;var ul=(t,o,e)=>o in t?pl(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var I0=(t,o,e)=>ul(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Ji,a as Ve,c as os,w as u1,d as Qi,s as ml,e as bn,g as Wa,l as vl,f as Rn,h as No,t as Ic,m as Ia,i as $s,j as gr,n as ko,k as uo,o as s1,q as eo,G as gl,r as xs,u as yo,v as Br,x as Bc,y as m1,z as wr,A as ln,B as t2,C as xr,D as M1,E as sn,F as ai,H as wl,_ as Vc}from"./middle_pool-CNYJlHDj.js";import{V as Qo,C as A0,b as ft,D as xl,R as Vr,H as Ec,B as Fo,F as Ze,O as bl,S as $r,M as Ae,c as Ur,W as e2,L as z1,d as co,e as go,U as br,A as yl,f as Ml,g as zl,N as Sl,h as kl,P as Pl,i as Al,j as Il,I as Gs,k as El,l as Tl,m as ql,n as _l,o as q1,p as o2,q as s2,r as Gl,s as n2,t as Yo,G as ss,u as _1,v as ae,w as ci,a as Dl,x as Mn,y as Or,Q as un,z as Tc,E as Bs,J as Wl,K as jl,T as jo,X as Xs,Y as Hr,Z as yr,_ as Ea,$ as Vo,a0 as gs,a1 as Ll,a2 as Rl,a3 as Cl,a4 as ri,a5 as Cn,a6 as gn,a7 as Fl,a8 as Yr,a9 as a2,aa as Nl,ab as Bl,ac as Vl,ad as $l,ae as Ul,af as Ol}from"./asset-B0O_qCSk.js";import{c as Io,d as hn,a as ls,b as qc,e as aa,p as Hl,f as $c,g as mn,l as ii,h as Yl,i as cc}from"./junction_lawns-BLEYaCGo.js";function ts(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function io(t,o,e){let n=!1;for(let s=0,c=e.length-1;s<e.length;c=s++){const a=e[s][0],h=e[s][1],u=e[c][0],v=e[c][1];h>o!=v>o&&t<(u-a)*(o-h)/(v-h)+a&&(n=!n)}return n}function Xr(t,o,e,n,s,c){const a=s-e,h=c-n,u=a*a+h*h;let v=u>0?((t-e)*a+(o-n)*h)/u:0;return v=Math.max(0,Math.min(1,v)),Math.hypot(t-(e+v*a),o-(n+v*h))}function ms(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,Xr(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function Zr(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const c of t)o=Math.min(o,c[0]),e=Math.min(e,c[1]),n=Math.max(n,c[0]),s=Math.max(s,c[1]);return[o,e,n,s]}function la(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function _e(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function V0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function vt(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const So=(t,o,e)=>Math.max(o,Math.min(e,t)),yt=(t,o,e)=>t+(o-t)*e,nn=(t,o,e)=>{const n=So((e-t)/(o-t),0,1);return n*n*(3-2*n)},ps={axis:Ji.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},He={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ve.end,stoneFrom:Ve.across[0]}},li={along:8*He.ramp.pitch-He.gate,across:2*He.ramp.pitch-(He.ramp.crossPhase+1.5*He.ramp.pitch)},r0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:hi,apron:Uc,lane:Oc}=ps,c2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${hi.along.map(r0)}));
  vec2 d = p - vec2(${hi.origin.map(r0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${r0(ps.crossing)};
  pitch = apron ? ${r0(Uc.pitch)} : ${r0(Oc.pitch)};
  edge = (apron ? ${r0(Uc.edge)} : ${r0(Oc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${r0(ps.slot)} : ${r0(ps.crossing)}),
              w.y + (apron ? ${r0(Uc.crossPhase)} : ${r0(Oc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${r0(ps.slot)}) < ${r0(ps.slotHalfBand)}
      || abs(w.x-${r0(ps.crossing)}) < ${r0(ps.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:fi,ramp:Xl,porch:di}=He,Zl=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${r0(fi.phase)},0.);
  vec2 landing = (p + vec2(${r0(li.along)},${r0(li.across)}))
                  * (${r0(fi.pitch)}/${r0(Xl.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${r0(di.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${r0(di.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,r2=`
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
`,Qn=_e(ps.axis.origin,ps.axis.along),zs=(t,o)=>V0(Qn,t,o),Ue=(t,o)=>vt(Qn,t,o),i2=30,Kl=_e(Io.foot,[Io.toward[0]-Io.foot[0],Io.toward[1]-Io.foot[1]]),Kr=t=>vt(Kl,i2,-t),_c=zs(...Kr(0))[0],ja=[[2,.85],[6.4,.95],[ps.slot,.57],[ps.crossing,.57],[_c,.6]];function Ta(t){for(let o=1;o<ja.length;o++){const[e,n]=ja[o-1],[s,c]=ja[o];if(t<=s)return n+(c-n)*Math.max(0,(t-e)/(s-e))}return .6}function Jl(t,o){const[e,n]=zs(t,o);return e>=2&&e<_c&&Math.abs(n)<1.15?Ta(e):void 0}function Ql(t,o){const[e,n]=zs(t,o);return e>=2.2&&e<_c+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Mr(t,o){const[e,n]=zs(t,o);return e<25.6&&Math.abs(n)<2.3}function t3(t,o){const[e,n]=zs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function e3(t,o){const[e,n]=zs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Wo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const _n={x:-170.47,z:63.99,turn:-45,soil:.6},l2=-.54,bs=t=>t+l2,$o={x0:-125,x1:36,z0:-86,z1:103},o3={x0:-124,x1:-14,z0:-84,z1:52},s3={x0:-56,x1:36,z0:4,z1:104},[lc,v1]=os.wall.points,h2=Math.hypot(v1[0]-lc[0],v1[1]-lc[1]),vs=_e(v1,[v1[0]-lc[0],v1[1]-lc[1]]);function vo(t,o){return vt(vs,t,-o)}function S1(t,o){const[e,n]=V0(vs,t,o);return[e,-n]}const Hc=u1.frame.origin,pi=u1.frame.toward,Fn=_e(Hc,[pi[0]-Hc[0],pi[1]-Hc[1]]);function wn(t,o){return vt(Fn,t,o)}function n3(t,o){return V0(Fn,t,o)}const Gc=t=>{const o=Qi.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},La=Qi.mainParkingRing,hc=Gc("picasso"),k1=Gc("picasso-beach-lane"),Wn=Gc("picasso-access"),fc=Gc("bolivia"),g1=k1[0],dc=k1[k1.length-1],qa=Math.hypot(dc[0]-g1[0],dc[1]-g1[1]),_a=_e(g1,[dc[0]-g1[0],dc[1]-g1[1]]);function Zs(t,o){return vt(_a,t,-o)}function f2(t,o){const[e,n]=V0(_a,t,o);return[e,-n]}const Ra=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Js=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],pc=os.island.centre,d2=os.island.radius,ui=Math.atan2(-Fn.cz,-Fn.cx),mi=Math.atan2(-vs.az,-vs.ax),[Yc,vi]=os.centreRow.points,zr=_e(Yc,[vi[0]-Yc[0],vi[1]-Yc[1]]),a3=Math.atan2(zr.az,zr.ax),[Xc,gi]=os.southRow.points,c3=_e(Xc,[gi[0]-Xc[0],gi[1]-Xc[1]]),p2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:ui,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=wn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:ui,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=vt(zr,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:a3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:mi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:mi,length:3.9,width:1.72,height:1.46,seed:.78}],P1=hn.centreRowPalms.items.map(t=>t.at),r3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],i3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],l3=ls.parterre.corners,Sr=bn.mouth.bollard;function St(t,o){let e=ml(t,o)+l2;const[n,s]=zs(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const c=So((128-n)/5,0,1);e=e+(-.27-e)*c*So((4-Math.abs(s))/1.5,0,1)}return e}function h3(t,o){const[e,n]=zs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=$o.x0&&t<=$o.x1&&o>=$o.z0&&o<=$o.z1&&(io(t,o,La)||io(t,o,Ra)||io(t,o,Js)||ms(t,o,Wn)<=5.5||ms(t,o,hc)<=7.5||ms(t,o,k1)<=6.5||ms(t,o,fc)<=6))}function f3(t,o){if(!h3(t,o))return;let e=St(t,o);const[n,s]=S1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(e+=.12*So((27-n)/2.2,0,1))}const[c,a]=f2(t,o);if(c>=0&&c<=qa&&a>=-2.95&&a<=-1.65&&(e+=.12),io(t,o,Js)){const[,h]=V0(c3,t,o);if(h>=1.95&&h<=3.25)e+=.28*So((h-1.95)/1.3,0,1);else if(h>3.25){const u=So((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function d3(t,o,e=.28){for(const n of p2){const s=t-n.x,c=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=s*a+c*h,v=-s*h+c*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(v)<n.width*.5+e)return!0}return!1}function p3(t,o){if(t<$o.x0||t>$o.x1||o<$o.z0||o>$o.z1)return!1;let e=!1;const[n,s]=zs(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&ms(t,o,Wn)<=.85&&(e=!0),!e&&(io(t,o,La)||io(t,o,Ra))&&(e=!0),!e&&io(t,o,Js)&&(e=!0),!e&&(ms(t,o,fc)<=2.3||ms(t,o,hc)<=2.75)&&(e=!0);const[c,a]=f2(t,o);if(!e&&c>=-1.5&&c<=qa+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=S1(t,o);if(h>=-h2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[v,m]=n3(t,o);if(!(v>=74.7&&v<=78.3)&&v>=.5&&v<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-pc[0],o-pc[1])<d2+.35)return!1;for(const[l,i]of P1)if(Math.hypot(t-l,o-i)<.85)return!1;if(io(t,o,r3)||io(t,o,i3)||io(t,o,l3)||d3(t,o))return!1;for(const[l,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,r=o-i,p=f*vs.ax+r*vs.az,w=-f*vs.az+r*vs.ax;if(Math.abs(p)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Sr[0],o-Sr[1])<.48)}const w1=93.6,n1=w1-qc.end,Ce=-.27,a1=-qc.across[0],Kn=qc.risers.map(t=>w1-t),Ga=71.7,Ca=123;function ka(t,o){return o<a1?Ce*Kn.filter(e=>t>e).length/Kn.length:Ce*So((t-n1)/qc.end,0,1)}function u3(t,o){const[e,n]=zs(t,o);return e>=Ga&&e<=Ca&&Math.abs(n)<=.95?ka(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Ce:f3(t,o)}function m3(t,o){const[e,n]=zs(t,o);return e>=64&&e<=Ca+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||p3(t,o)}function Zc(t,o){const[e,n]=Ue(t,o);return{x:e,z:n}}const v3=[[26,-.45,1.5],[29.7,-.45,1.5]],In=_e(Wa.center,Wa.forward),xn=(t,o)=>vt(In,t,o),u2=(t,o)=>V0(In,t,o),{beds:g3,openings:w3,doorway:Kc,paving:kr}=vl,Pr=[...kr.sections,...v3],Fa=Pr.slice(1).flatMap(([t,o,e],n)=>{const[s,c,a]=Pr[n];return s<t?[{a:s,b:t,l:c,r:o,t:a,s:e}]:[]});function wi(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=u2(t,o),s=.23;if(e<-7.6||e>Pr.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Wa.opening/2-s;const c=Fa.find(h=>e<=h.b),a=(e-c.a)/(c.b-c.a);return n>c.l+(c.r-c.l)*a+s&&n<c.t+(c.s-c.t)*a-s}const m2=w3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],c=_e(o,[n,s]);return{...t,frame:c,mid:Math.hypot(n,s)*t.at}}),Po=_e([...He.origin],[...He.along]),bo=He.end,c1=[0,10,18,20.78,22.212226,23.61,29.5,bo],ws=t=>-.88552083*Math.max(0,(t-29.5)/(bo-29.5)),tn=(t,o=0)=>vt(Po,t,o+ws(t)),Jc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(He.gate-He.ramp.end)/13.2];function to(t){const o=Math.max(1,c1.findIndex(e=>e>=t));return Jc[o-1]+(Jc[o]-Jc[o-1])*(t-c1[o-1])/(c1[o]-c1[o-1])}function Dc(t,o){const[e,n]=V0(Po,t,o);return[e,n-ws(e)]}function x3(t,o){const[e,n]=Dc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=bo&&Math.abs(n)<=1)return to(e)}function b3(t,o){const[e,n]=Dc(t,o);if(!(e<-.5||e>bo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>bo-.45?.61:.77)}const y3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,c])=>vt(Po,s,c)));function M3(t,o){const[e,n]=V0(Po,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const z3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[c,a]=tn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:c,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),S3=[{s:11.45,c:-2.34,y:2.29,nx:-Po.ax,nz:-Po.az},{s:26.68,c:1.04,y:2.03,nx:-Po.cx,nz:-Po.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[c,a]=vt(Po,t,o);return{x:c,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),r1={x0:-186,x1:-117,z0:10,z1:126},k3={x0:-250,x1:-100,z0:-20,z1:140},P3=36.4552,A3=-5.05,[I3,E3]=xn(-1.45,0),[T3,q3]=xn(12,.14),Ar=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...z3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Zc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Zc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Zc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:I3,z:E3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:T3,z:q3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function _3(t){if(!t)return null;const o=t.toUpperCase();return Ar.find(e=>e.id===o)??null}const qn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},B1={grain:.019,halo:.032,fringe:0,distort:.103},xi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function G3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const c=t.get(s);return c?Number(c):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in qn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Qa=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function V1(){const t=new xl(new Uint16Array(4),1,1,1);return t.format=Vr,t.type=Ec,t.needsUpdate=!0,t}const ye={uTime:{value:0},uSunDir:{value:new ft(0,1,0)},uSunColor:{value:new A0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new A0(.8,.6,.4)},uSkyZenith:{value:new A0(.1,.2,.4)},uSkyMid:{value:new A0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new A0(1,.5,.2)},uSkyGround:{value:new A0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:V1()},uProbeB:{value:V1()},uProbeC:{value:V1()},uProbeD:{value:V1()},uProbeOrigin:{value:new ft(0,0,0)},uProbeSize:{value:new ft(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Qo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Qo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Qo(0,0,-100,1))},uGroundBounce:{value:new A0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Qo(0,0,0,0))},uSkyWarm:{value:0}},Jr=new Fo;Jr.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3));Jr.setAttribute("uv",new Ze([0,0,2,0,0,2],2));const D3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",G1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,W3=new bl(-1,1,1,-1,0,1),v2=new $r,Qr=new Ae(Jr,void 0);Qr.frustumCulled=!1;v2.add(Qr);function Os(t,o,e={}){return new Ur({vertexShader:D3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Hs(t,o,e){Qr.material=o,t.setRenderTarget(e),t.render(v2,W3)}function on(t,o,e={}){return new e2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Ec,format:Vr,minFilter:z1,magFilter:z1,depthBuffer:!1,generateMipmaps:!1,...e})}const j3=`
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
}`,L3=`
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
}`;class R3{constructor(o,e){I0(this,"rt");I0(this,"tmp");I0(this,"gtao");I0(this,"blur");I0(this,"frame",0);this.rt=on(o,e,{type:br}),this.tmp=on(o,e,{type:br}),this.gtao=Os(j3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new go},uProj:{value:new go},uRes:{value:new co(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Os(L3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new co(1/o,1/e)},uProjInv:{value:new go}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const c=this.gtao.uniforms;c.tDepth.value=n,c.tG.value=s,c.uProjInv.value.copy(e.projectionMatrixInverse),c.uProj.value.copy(e.projectionMatrix),c.uFrame.value=this.frame++%16,Hs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Hs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const C3=`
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
}`,F3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class N3{constructor(o,e){I0(this,"down",[]);I0(this,"up",[]);I0(this,"downMat");I0(this,"upMat");I0(this,"levels",5);this.downMat=Os(C3,{tSrc:{value:null},uTexel:{value:new co},uClamp:{value:40}}),this.upMat=Os(F3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new co},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(on(o/s,e/s)),this.up.push(on(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let c=e,a=n,h=s;for(let d=0;d<this.levels;d++)this.downMat.uniforms.tSrc.value=c,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Hs(o,this.downMat,this.down[d]),c=this.down[d].texture,a=this.down[d].width,h=this.down[d].height;let u=this.down[this.levels-1].texture,v=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let d=this.levels-1;d>=0;d--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[d].texture,this.upMat.uniforms.uTexel.value.set(1/v,1/m),this.upMat.uniforms.uMix.value=d===this.levels-1?0:.85,Hs(o,this.upMat,this.up[d]),u=this.up[d].texture,v=this.up[d].width,m=this.up[d].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const B3=`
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
}`,V3=`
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
}`,$3=`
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
}`;class U3{constructor(o,e){I0(this,"merged");I0(this,"ldr");I0(this,"fxaa");I0(this,"merge");I0(this,"comp");this.merged=on(o,e,{generateMipmaps:!0,minFilter:Ml}),this.ldr=on(o,e,{type:br}),this.fxaa=Os($3,{tSrc:{value:null},uRes:{value:new co(o,e)}}),this.merge=Os(B3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new go},uShaftRes:{value:new co(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Qo(0,0,0,0)},uGRes:{value:new co(o,e)}}),this.comp=Os(V3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new co(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:B1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:B1.halo},uFringe:{value:B1.fringe},uDistort:{value:B1.distort},uAutoExp:{value:1},uSunUV:{value:new ft},uSunCol:{value:new A0},uFlare:{value:1},uGlare:{value:new ft},uWarm:ye.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,c,a,h,u,v,m=!1){const d=this.merge.uniforms;d.tDepth.value=h??null,d.uLocalDaylight.value=!!(m&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof yl)&&!o.xr.isPresenting),u&&d.uLocalDaylight.value&&d.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(d.uNear.value=u.near,d.uFar.value=u.far),v&&d.uShaftRes.value.copy(v),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=c,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=c?1:0,d.uSSR.value=a?1:0,Hs(o,this.merge,this.merged)}finish(o,e,n,s,c){const a=this.comp.uniforms;a.uSunUV.value.copy(c.sunUV),a.uSunCol.value.copy(c.sunCol),a.uFlare.value=c.flare,c.glare?a.uGlare.value.copy(c.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=c.gbuf,a.uCourt.value=c.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=c.ev,a.uBodycam.value=c.bodycam,a.uSharp.value=c.sharp,a.uGrain.value=c.grain,a.uTime.value=c.time,a.uTone.value=c.tone,a.uAutoExp.value=c.auto?1:0,Hs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Hs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const O3=`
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
}`;class H3{constructor(){I0(this,"a",on(1,1));I0(this,"b",on(1,1));I0(this,"mat");I0(this,"first",1);this.mat=Os(O3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new co(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,c,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(c,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Hs(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const po={segments:24,rectangles:8,mats:4,air:4};function Na(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ua(t){return{value:Array.from({length:t},()=>new Qo(0,0,0,0))}}function $1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function Y3(t){const o=$1(t,"section"),e=new Map;let n=0,s=0,c=0;for(const w of o.values()){e.set(w.id,$1(w.lanes,w.id+" lane")),$1(w.rectangles,w.id+" rectangle"),$1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}s+=w.rectangles.length,c+=w.mats.length}Na("lane segments",n,po.segments),Na("rectangles",s,po.rectangles),Na("mats",c,po.mats);const a=ua(po.segments),h=ua(po.segments),u=ua(po.rectangles),v=ua(po.rectangles),m=ua(po.rectangles),d=ua(po.mats),l={value:new Qo(0,0,0,0)};let i=0,f=0,r=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,T]=z.pts[S],I=Math.hypot(A-M,T-k);if(!(I>0&&Number.isFinite(I)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[i].set(M,k,A,T),h.value[i++].set(z.hw,z.front,y,z.kind),y+=I}}for(const x of w.rectangles)u.value[f].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),v.value[f].set(x.a0,x.a1,x.c0,x.c1),m.value[f++].set(x.kind,x.y,0,0);for(const x of w.mats)d.value[r].set(x.x,x.z,x.along,x.angle),l.value.setComponent(r++,x.across)}function p(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new Qo(...z[x],...z[x+1])}}return{segment:p,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:v,uRectC:m,uMatA:d,uMatAcross:l}}}const X3=`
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
}`;class Z3{constructor(o,e,n,s){I0(this,"rt");I0(this,"mat");I0(this,"frame",0);I0(this,"invVP",new go);Na("shaft air boxes",s.length,po.air),this.rt=on(o,e);const c=Array.from({length:po.air},()=>new Qo),a=Array.from({length:po.air},()=>new Qo);s.forEach((h,u)=>{c[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Os(X3,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new go},uCam:{value:new ft},uSunDir:{value:new ft},uSunColor:{value:new A0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:c},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c,a){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(c),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Hs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const K3=`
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
}`;class J3{constructor(o,e,n){I0(this,"rt");I0(this,"mat");I0(this,"frame",0);this.rt=on(o,e),this.mat=Os(K3,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new go},uProjInv:{value:new go},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=c,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Hs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Q3=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class t5{constructor(o,e){I0(this,"renderer");I0(this,"sceneRT");I0(this,"width",2);I0(this,"height",2);I0(this,"preset",qn.balanced);I0(this,"caps");I0(this,"ao",null);I0(this,"shafts",null);I0(this,"ssr",null);I0(this,"bloom");I0(this,"exposure",new H3);I0(this,"comp");I0(this,"debugMat",Os(Q3,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));I0(this,"airs",[]);I0(this,"sun",null);I0(this,"sunColor",new A0(1,1,1));I0(this,"shaftGain",1);I0(this,"flare",1);I0(this,"glareWorld",null);I0(this,"glareAmt",0);I0(this,"glareV",new ft);I0(this,"hazeDensity",.03);I0(this,"hazeScale",1.1);I0(this,"preRender",[]);I0(this,"debug",null);I0(this,"fixedExposure",null);I0(this,"viewEV",0);I0(this,"sunUV",new ft);I0(this,"sunTmp",new ft);I0(this,"camera",null);I0(this,"shaftResV",new co(1,1));this.settings=e;const n=new zl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Sl,n.outputColorSpace=kl,n.shadowMap.enabled=!0,n.shadowMap.type=Pl,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),c=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:c,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:c?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=ye.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let c=o*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(c*a)))*s;c=Math.max(2,Math.round(c*u)),a=Math.max(2,Math.round(a*u)),!(c===this.width&&a===this.height&&this.sceneRT)&&(this.width=c,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(c,a,!1),this.build())}build(){var v,m,d,l;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(v=this.sceneRT)==null||v.dispose();const c=new Al(o,e);c.type=Il,this.sceneRT=new e2(o,e,{type:Ec,format:Vr,count:2,samples:s,minFilter:z1,magFilter:z1,depthBuffer:!0,depthTexture:c,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new R3(i,f)}(d=this.shafts)==null||d.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new Z3(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new J3(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new N3(o,e),this.comp?this.comp.resize(o,e):this.comp=new U3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,c=this.settings();for(const l of this.preRender)l(s,o,e);this.camera=e,ye.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let v=null;this.ao&&c.ao&&(this.ao.render(s,e,a,u),v=this.ao.rt.texture);let m=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let d=null;this.ssr&&c.reflections&&(this.ssr.render(s,e,h,a,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,v,m,d,a,e,this.shaftRes(),this.courtEnabled(c)),this.finishFrom(this.comp.merged.texture,n,c),s.setRenderTarget(null)}finishFrom(o,e,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const c=this.debugMat.uniforms;let a=o;c.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,c.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,c.uMode.value=2,c.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],c.uMode.value=2,c.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,c.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,c.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,c.uMode.value=2,c.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],c.uMode.value=2,c.uScale.value=.3),c.tSrc.value=a,Hs(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const c=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=c.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ft(0,0,-1).applyQuaternion(this.camera.quaternion).dot(c)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const c=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new ft(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(c.x)<.95&&Math.abs(c.y)<.95&&this.glareV.set(c.x*.5+.5,c.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const d of this.preRender)d(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const c=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,e,c,h),u=this.ao.rt.texture);let v=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,c,this.sun,this.sunColor,this.shaftGain)&&(v=this.shafts.rt.texture);let m=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,c,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,v,m,c,e,this.shaftRes(),this.courtEnabled(s)),this.comp.merged.texture}}const Qs=Math.PI/180;function e5(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,c=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*Qs,h=(c+1.915*Math.sin(a)+.02*Math.sin(2*a))*Qs,u=(23.439-4e-7*s)*Qs,v=Math.asin(Math.sin(u)*Math.sin(h)),m=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+e)*Qs-m,i=o*Qs,f=Math.sin(i)*Math.sin(v)+Math.cos(i)*Math.cos(v)*Math.cos(l),r=Math.asin(f),p=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(i)-Math.tan(v)*Math.cos(i))+Math.PI;return{elevation:r/Qs,azimuth:(p/Qs%360+360)%360}}function o5(t){const o=t.elevation*Qs,e=t.azimuth*Qs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function s5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Qs)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),c=Math.max(...s);return[s[0]/c,s[1]/c,s[2]/c]}const n5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Da={el:NaN,az:NaN},Gn={el:NaN,az:NaN};function bi(t){const o=n5[t],e=e5(new Date(o.when),P3,A3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Gn.el)&&Number.isFinite(Gn.az)&&(e.elevation=Gn.el,e.azimuth=Gn.az),Number.isFinite(Da.el)&&(e.elevation=Da.el),Number.isFinite(Da.az)&&(e.azimuth=Da.az);const n=o5(e),s=new ft(n[0],n[1],n[2]).normalize(),c=s5(t==="golden"?Math.min(e.elevation,ye.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new A0(c[0],c[1],c[2]);return ye.uSunDir.value.copy(s),ye.uSunColor.value.copy(a),ye.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ye.uSkyHorizon.value.setRGB(...o.horizon),ye.uSkyMid.value.setRGB(...o.mid),ye.uSkyZenith.value.setRGB(...o.zenith),ye.uSkyGlow.value.setRGB(...o.glow),ye.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const a5=`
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
}`,c5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,yi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${a5}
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
}`;function Mi(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?yi:yi.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ur({vertexShader:c5,fragmentShader:n,defines:e,uniforms:{uSunDir:ye.uSunDir,uSunColor:ye.uSunColor,uSkyHorizon:ye.uSkyHorizon,uSkyMid:ye.uSkyMid,uSkyGain:t?ye.uSkyGain:{value:1},uExpTex:ye.uExpTex,uSkyZenith:ye.uSkyZenith,uSkyGlow:ye.uSkyGlow,uSkyGround:ye.uSkyGround,uSkyWarm:ye.uSkyWarm,uDisc:{value:60}},side:_l,depthWrite:!1,depthTest:!1,toneMapped:!1})}class r5{constructor(o){I0(this,"dome");I0(this,"cubeRT");I0(this,"cubeCam");I0(this,"capScene",new $r);I0(this,"pmrem");I0(this,"envRT",null);this.renderer=o;const e=new Gs(1,3);this.dome=new Ae(e,Mi(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Ae(e,Mi(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new El(128,{type:Ec,generateMipmaps:!1}),this.cubeCam=new Tl(.1,10,this.cubeRT),this.pmrem=new ql(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class be{constructor(){I0(this,"pos",[]);I0(this,"nor",[]);I0(this,"uv",[]);I0(this,"idx",[]);I0(this,"seeds",[]);I0(this,"seed",0);I0(this,"extra",{});I0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,c){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],v=c&&c[h]?c[h]:new Array(u).fill(0);for(let m=0;m<u;m++)this.extra[h].push(v[m])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,c=0,a=0,h){const u=ha(o,e,s),v=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=this.vertex(o,u,c,a,h),l=this.vertex(e,u,c+v,a,h),i=this.vertex(n,u,c+v,a+m,h),f=this.vertex(s,u,c,a+m,h);this.tri(d,l,i),this.tri(d,i,f)}quadUV(o,e,n,s,c,a,h,u){const v=ha(o,e,s),m=this.vertex(o,v,c[0],c[1]),d=this.vertex(e,v,a[0],a[1]),l=this.vertex(n,v,h[0],h[1]),i=this.vertex(s,v,u[0],u[1]);this.tri(m,d,l),this.tri(m,l,i)}box(o,e,n,s,c,a){this.quad([o,e,a],[s,e,a],[s,c,a],[o,c,a],o,e),this.quad([s,e,n],[o,e,n],[o,c,n],[s,c,n],-s,e),this.quad([s,e,a],[s,e,n],[s,c,n],[s,c,a],a,e),this.quad([o,e,n],[o,e,a],[o,c,a],[o,c,n],-n,e),this.quad([o,c,a],[s,c,a],[s,c,n],[o,c,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,c,a,h,u){const v=-s,m=n,d=c/2,l=a/2,i=(x,z)=>[o+n*x+v*z,e+s*x+m*z],f=i(-d,-l),r=i(d,-l),p=i(d,l),w=i(-d,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(r,f),b(p,r),b(w,p),b(f,w),this.quad([f[0],u,f[1]],[w[0],u,w[1]],[p[0],u,p[1]],[r[0],u,r[1]],0,0)}horizontal(o,e,n=!0,s,c=[]){const a=[...o];for(const l of c)a.push(...l);const h=o.map(l=>new co(l[0],l[1])),u=c.map(l=>l.map(i=>new co(i[0],i[1]))),v=q1.triangulateShape(h,u),m=n?[0,1,0]:[0,-1,0],d=this.vertexCount;for(const l of a){const i=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,i[0],i[1])}for(const l of v){const i=a[l[0]],f=a[l[1]],r=a[l[2]];(f[0]-i[0])*(r[1]-i[1])-(f[1]-i[1])*(r[0]-i[0])<0===n?this.tri(d+l[0],d+l[1],d+l[2]):this.tri(d+l[0],d+l[2],d+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Fo;o.setAttribute("position",new Ze(this.pos,3)),o.setAttribute("normal",new Ze(this.nor,3)),o.setAttribute("uv",new Ze(this.uv,2)),o.setAttribute("aSeed",new Ze(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ze(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new o2(this.idx,1):new s2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function ha(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],c=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let v=s*u-c*h,m=c*a-n*u,d=n*h-s*a;const l=Math.hypot(v,m,d)||1;return v/=l,m/=l,d/=l,[v,m,d]}const i5=`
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
`,l5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function g2(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=No.awnings.find(l=>l.id===o),n=Ic.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,c]=t?[...e.wall].reverse():e.wall,a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),v=n+e.height+e.drop,m=t?e.depth:Math.min(1.85,e.depth),d=v-e.drop*m/e.depth;return{start:`vec2(${s.map(r0).join(",")})`,along:`vec2(${r0(a/u)},${r0(h/u)})`,width:r0(u),top:r0(v),reach:r0(m),lip:r0(d)}}const ma=g2(!0),va=g2(!1),h5=`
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
`,f5=`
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
    vec2 footPos = vec2(${Io.foot.join(",")});
    vec2 climb = normalize(vec2(${Io.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Io.foot.join(",")});
      vec2 up = normalize(vec2(${Io.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Io.foot.join(",")});
      vec2 up = normalize(vec2(${Io.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Io.foot.join(",")});
      vec2 up = normalize(vec2(${Io.toward.join(",")}) - foot);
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
`;function ce(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Gl({...o,clearcoat:1}):new n2(o);return e.shadowSide=Yo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=ye.uTime,n.uniforms.uWind=ye.uWind,n.uniforms.uSunDir=ye.uSunDir,n.uniforms.uSunColor=ye.uSunColor,n.uniforms.uBounce=ye.uBounce,n.uniforms.uProbeOn=ye.uProbeOn,n.uniforms.uProbeA=ye.uProbeA,n.uniforms.uProbeB=ye.uProbeB,n.uniforms.uProbeC=ye.uProbeC,n.uniforms.uProbeD=ye.uProbeD,n.uniforms.uProbeOrigin=ye.uProbeOrigin,n.uniforms.uProbeSize=ye.uProbeSize,n.uniforms.uPcss=ye.uPcss,n.uniforms.uFlash=ye.uFlash,n.uniforms.uCoverA=ye.uCoverA,n.uniforms.uCoverB=ye.uCoverB,n.uniforms.uGroundBounce=ye.uGroundBounce,n.uniforms.uSkyWarm=ye.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${l5}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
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
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",c=s||t.key==="painted"||t.key==="timberDark"?h5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${i5}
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
`:"")+f5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Kt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function pn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function g(t,o,e){return o+(e-o)*t()}function xe(t,o,e){const[n,s]=Ue(t,o);return new ft(n,e,s)}const Xe=t=>[t.x,t.y,t.z];function a0(t,o,e,n,s=n,c=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new ft(1,0,0):new ft(0,1,0)).normalize(),u=a.clone().cross(h),v=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/c)).addScaledVector(u,Math.sin(m*2*Math.PI/c));for(let m=0;m<c;m++){const d=v(m),l=v(m+1);if(c>=6&&n>=.01)for(const[i,f,r]of[[o,n,-1],[e,s,1]]){const p=Xe(a.clone().multiplyScalar(r)),w=t.vertex(Xe(i),p,0,0),b=x=>t.vertex(Xe(i.clone().addScaledVector(x,f)),p,x.dot(h)*f,x.dot(u)*f);t.tri(w,b(r>0?d:l),b(r>0?l:d))}t.quad(Xe(o.clone().addScaledVector(d,n)),Xe(o.clone().addScaledVector(l,n)),Xe(e.clone().addScaledVector(l,s)),Xe(e.clone().addScaledVector(d,s)))}}const Sn=(t,o,e)=>new ft(o*Math.cos(t),e,o*Math.sin(t));function Wc(t,o,e,n){function s(u,v,m){e(u,v,.005,.0015,3);const d=t()*.5;for(let l=0;l<11;l++){const i=l*2.4+v.x*.9,f=l%2===0||o>=.75,r=.06+t()*.085,p=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=d+.18*t();f&&n(u.clone().lerp(v,l/10),i,r,p,w,b,x)}if(m&&t()<.34)for(let l=0;l<6;l++)n(v,l*1.047,.044,.03,.055+t()*.029,.025,m)}function c(u,v,m,d,l=0){for(let i=0;i<8;i++){const f=i*2.4+v,r=u.clone().add(Sn(f,d*.58,m*(.34+t()*.31)));e(u,r,.017,.006,5);for(let p=0;p<5;p++){const w=f+p*.91-1.82,b=r.clone().add(Sn(w,d*(.34+t()*.45),m*(.08+t()*.35)));s(r,b,l)}}}function a(u,v,m,d){e(u,v,.026,.017),e(v,m,.018,.009);for(let l=0;l<8;l++){const i=m.clone().lerp(v,t()**2),f=i.clone().add(Sn(2.4*l,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let r=0;r<4;r++)s(f,f.clone().add(Sn(r*1.57,.12+t()*.15,t()*.43-.22)),d)}}function h(u,v,m){e(u,v,.133,.085,9);for(const d of m)e(v,d,.078,.051,9);for(let d=0;d<13;d++){const l=m[d%m.length],i=l.clone().add(Sn(d*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(Sn(d*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,i,.042,.03),e(i,f,.03,.013);for(let r=0;r<12;r++){const p=f.clone().add(Sn(r*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let w=0;w<6;w++)s(p,p.clone().add(Sn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:c,tree:h}}const zi=new ft(0,1,0),U1=(t,o,e)=>new ft(o*Math.cos(t),e,o*Math.sin(t));function d5(t,o){const e=new ss;e.name="W1-planting";let n=Kt(3090);const s=new be,c=new be,a=new be;function h(p,w,b,x,z,y,S,M=2){const k=U1(w+Math.PI/2,1,0),A=U1(w,b,z);s.seed=S;const T=k.clone().multiplyScalar(8e-4);let I=[p.clone().sub(T),p,p.clone().add(T)];for(let G=1;G<=M;G++){const P=G/M,E=p.clone().addScaledVector(A,P).addScaledVector(zi,-y*P*P),q=x*(.035+.965*Math.sin(P*Math.PI)**.64),j=E.clone().addScaledVector(zi,-.24*q),R=[j.clone().addScaledVector(k,-q),E,j.clone().addScaledVector(k,q)];for(let D=0;D<2;D++)s.quadUV(Xe(I[D]),Xe(R[D]),Xe(R[D+1]),Xe(I[D+1]),[D/2,(G-1)/M],[D/2,P],[(D+1)/2,P],[(D+1)/2,(G-1)/M]);I=R}}const{climber:u,shrub:v,tree:m}=Wc(()=>n(),o,(p,w,b,x,z)=>{if(a0(c,p,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&p.y<.69)for(let y=1;y<=6;y++)h(p.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(p,w,b,x,z,y,S)=>{const M=S>.7?.93:p.y>1.55?1.57:1.17;h(p,w,b*M,x*M,z,y*M,S)});for(let p=11.82;p<25.6;p+=.245+n()*.1)v(xe(p,-1.31,.678),p,.59+.19*n(),.22);n=Kt(4094428816);for(const[p,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=xe(p,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(xe(p+z*.38,-1.68,.69+w),.62),S=xe(p+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Kt(3092);for(let p=-3;p<=3;p++)u(xe(28.25,-1.76,.68),xe(28.25+p*.18,-1.8,1.46),xe(28.25+p*.41,-1.69,1.87+.17*n()),.91);n=Kt(3685289768);for(const p of[19.13,23.93,24.33]){const w=xe(p,-1.4,1.43+n()*.35);a0(c,xe(p+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Kt(687629809);const d=xe(7.5,-2.03,2.36);a0(a,xe(7.26,-1.85,1.37),d,.165,.121,9);for(let p=0;p<17;p++){const w=p*2.4,b=d.clone().add(U1(w,.48,.71-p*.056));a0(c,d,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-p*.044,.25+n()*.31,.33+n()*.29,4)}n=Kt(2770714907);for(let p=6.57;p<8.82;p+=.31)v(xe(p,-1.3,1.38),p,.19,.24,.81);n=Kt(724199201);const l=xe(11.84,-1.65,1.31);a0(a,xe(11.82,-1.54,.684),l,.14,.109,9);for(let p=0;p<19;p++){const w=p*2.4,b=.63+.15*n(),x=.95-.032*p;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(U1(w,b*S,x*S-.38*S*S));if(a0(c,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Kt(1164211280);for(const p of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])v(xe(p,-1.53,.68),p,(p<14?1.51:.91)+.39*n(),.35,p<13?.81:.91);n=Kt(3090);for(const p of[12.03,12.57,13.07,13.62,14.07])v(xe(p,-1.43,.68),p,1.39+n()*.38,.29);n=Kt(1925033327);const i=xe(13.43,2.26,2.57);m(xe(13.75,2.33,0),i,[xe(13.04,2.37,3.15),xe(13.79,2.13,2.96),xe(13.39,1.76,3.34)]);const f=ce({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=Yo;const r=new Ae(s.build(),f);r.name="W1-garden",r.castShadow=r.receiveShadow=!0,e.add(r);for(const[p,w,b]of[["W1-bark",c,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new Ae(w.build(),b);x.name=p,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof Ae&&p.geometry.dispose();f.dispose()},e}const uc=_e(Ue(0,0),[22.77,45.73]),ta=(t,o=0)=>vt(uc,t,-o);function En(t,o){const[e,n]=V0(uc,t,o);return[e,-n]}const Tn=t=>.85-.04*So((t-2)/42,0,1),zn=[1.35,2.8],Ua=zn[0]-.38,mc=t=>{const o=So((1.56-t)/.56,0,1);return zn[0]-(zn[0]-Ua)*o*o},w2=(t,o)=>to(t)-.39*So((o-1)/4.3,0,1);function p5(t,o){const[e,n]=En(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,c]=Dc(t,o);if(s>=mc(c)&&s<=zn[1]&&c>=1&&c<=5.3)return w2(s,c);if(s<=0&&Math.abs(c)<=1)return Tn(e)}if(n<=1.85||zs(t,o)[0]<=2&&e<2)return Tn(e)}}function u5(t,o){const[e,n]=En(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=zs(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[s,c]=Dc(t,o);return s<=.05&&Math.abs(c)<.76||s>mc(c)+.2&&s<zn[1]-.2&&c>.65&&c<5.05}const fn=.5,On=$s.steps.end+.65;function m5(t,o){const e=[],n=([E,q],j)=>[E,j,q],s=(E,q,j)=>n(vt(t,E,q),j),c=(E,q,j)=>n(vt(o,E,q),j),a=$s.steps.width/2,h=$s.steps.risers[0],u=$s.steps.end,v=Ia.planter.ring,m=n(v[5],0),d=n(v[4],0),l=n(v[3],0),i=s(h,-a,0),f=s(u,-a,fn),r=s(On,-a,fn),p=s(On,a,fn),w=c(Ve.end,Ve.across[1],fn),b=c(Ve.end,1.05,fn),x=[-139.4,fn,99.8],z=[-141.1,0,99.8],y=s(On+1.6,-a,0),S=(E,q,j,R)=>e.push([E,q,j],[E,j,R]);S(i,f,x,m),e.push([m,x,d],[d,x,l]),e.push([l,x,b]),S(f,r,z,x),e.push([r,y,z],[z,b,x]);const M=n(tn(bo,-1),to(bo)),k=34.18,A=n(tn(k,-1),to(k)),T=n(tn(k,-1.45),0);e.push([z,M,b],[z,T,M],[M,T,A]),S(l,b,w,c(.62,Ve.across[1],0));const I=s(u,a,fn),G=s(On,1.6,0);S(f,I,p,r),S(r,p,s(On+1.6,a,0),y),S(I,p,G,s(h,a,0)),e.push([p,G,s(On+1.6,a,0)]);const P=e.map(([E,q,j])=>{const R=q[0]-E[0],D=q[2]-E[2],L=j[0]-E[0],C=j[2]-E[2],F=R*C-D*L,Z=q[1]-E[1],et=j[1]-E[1],X=(D*et-Z*C)/F,rt=(Z*L-R*et)/F,at=Math.hypot(X,1,rt),wt=[X/at,1/at,rt/at];return{a:E,b:q,c:j,dx:R,dz:D,ex:L,ez:C,det:F,normal:wt}});return{height(E,q){if(!(E<-146||E>-135||q<87||q>102))for(const{a:j,b:R,c:D,dx:L,dz:C,ex:F,ez:Z,det:et}of P){const X=((E-j[0])*Z-(q-j[2])*F)/et,rt=((q-j[2])*L-(E-j[0])*C)/et;if(X>=-1e-8&&rt>=-1e-8&&X+rt<=1+1e-8)return(1-X-rt)*j[1]+X*R[1]+rt*D[1]}},draw(E){for(const{a:q,b:j,c:R,det:D,normal:L}of P){const C=F=>E.vertex(F,L,F[0],F[2]);E.tri(C(q),C(D<0?j:R),C(D<0?R:j))}}}}const jn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],v5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],g5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],w5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],x2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],x5=v5;function Si(t){const[o,e,n,s]=Zr(t);return(c,a,h=0)=>{if(c<o-h||c>n+h||a<e-h||a>s+h)return!1;if(io(c,a,t))return!0;if(h>0){for(let u=0,v=t.length-1;u<t.length;v=u++)if(Xr(c,a,...t[v],...t[u])<h)return!0}return!1}}function b2(t){const o=t.water,e=q1.area(o.map(([s,c])=>new co(s,c)));if(!Number.isFinite(e)||!e||o.some(([s,c],a)=>{const[h,u]=o[(a+1)%o.length],[v,m]=o[(a+2)%o.length];return h===s&&u===c||v===s&&m===c}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Si(n),apron:Si(t.deck)}}const D1=b2({id:"north",centre:[-176.66,20.09],water:x5,deck:g5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),jc=b2({id:"middle",centre:[-128.57,91.95],water:w5,deck:x2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),b5=D1.wet,y5=jc.wet;function vc(t,o){return D1.apron(t,o)||jc.apron(t,o)}function y2(t){function o(n,s){t.beginPath();for(const[c,a]of n)t.lineTo(c,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function M5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=y2(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let c=0;c<8;c++)s(.72+c*.03,"#00000e");t.restore()}let Qc;const M2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function z2(){if(Qc)return Qc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=y2(o);for(const[a,h,u,v]of[[0,-189,8,D1],[1024,-141,80,jc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-u*e),o.lineJoin="round",!a){const m=gr.surfaces.find(d=>d.id==="north-pool-lawn");n(m.outline,"#004000");for(const d of gr.surfaces)if(d.finish==="crazy-paving"){d.outline&&n(d.outline,"#400000");for(const l of d.lines??[]){o.beginPath();for(const[i,f]of l)o.lineTo(i,f);s(d.width,"#400000")}}}M5(o,v),o.restore()}const c=new _1(t);return c.flipY=!1,c.generateMipmaps=!1,c.minFilter=z1,Qc=c,c}const[tr,ki]=ko.gateway.points,i1=_e(ko.lane.from,[ko.lane.to[0]-ko.lane.from[0],ko.lane.to[1]-ko.lane.from[1]]),x1=_e(tr,[ki[0]-tr[0],ki[1]-tr[1]]),S2=-V0(x1,i1.ox,i1.oz)[1]/(x1.cx*i1.ax+x1.cz*i1.az),T0=_e(vt(i1,S2,0),[x1.cx,x1.cz]),le=_e(Io.foot,[Io.toward[0]-Io.foot[0],Io.toward[1]-Io.foot[1]]),We=.6,Oo=Io.end,Jo=Io.risers,{foot:er,toward:Pi}=$s.steps,W1=_e(er,[Pi[0]-er[0],Pi[1]-er[1]]),Mo=_e(Rn.axis.origin,Rn.axis.along),ti={id:"elena-south",name:"Calle Elena (south)",pts:[Rn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Ms=_e(Ve.foot,[Ve.toward[0]-Ve.foot[0],Ve.toward[1]-Ve.foot[1]]),k2=m5(W1,Ms),ei=15.8,Ba=[-154.45,99.4],gc=vt(Ms,ei,0),ho=_e(Ba,[gc[0]-Ba[0],gc[1]-Ba[1]]),us=Math.hypot(gc[0]-Ba[0],gc[1]-Ba[1]),P2={id:"eva-west",name:"Calle Eva",pts:[ti.pts[3],Ve.foot,vt(Ms,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},A2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ba],hw:.85,front:2.3,walk:[0,99],kind:2},Ts=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ko.lane.from,ko.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ti,A2,P2],x0=_e(uo.frame.origin,uo.frame.along),ds=uo.frame.length,Y0=uo.frame.halfWidth,B0=uo.level.rise,en=B0+2.65,Es=.087,Va=.94,fa=.94,Oa=uo.doors.map(t=>{const o=Math.max(t.along,uo.level.rampLength+fa+.26+t.width/2),e=t.width/2+.26+fa/2;return{...t,along:o,bays:[o-e,o+e]}});function Ir(t,o,e=0){return Math.abs(o)<=Y0+Va-e&&Oa.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<fa/2-e))}const O1=s1.points.map(([t,o])=>V0(x0,t,o)),ro={a0:ds,a1:(O1[0][0]+O1[1][0])/2,hw:Math.abs(O1[0][1]-O1[1][1])/2},z5={a0:-1.6},Eo={a0:ro.a1,a1:ro.a1+5,hw:1.7,path:.95},xo=_e([-170.75,68.45],[.3,.954]),Is=1.15,Ko=7.4,Je=1.45,Ds=We+2.85,Er=[-176.66,20.09],Tr=[-128.57,91.95],S5=-.16,De={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Zo=[{id:"walk-apron",f:x0,a0:z5.a0,a1:.02,c0:-Y0,c1:Y0,kind:1,y:0},{id:"walkway",f:x0,a0:0,a1:ds,c0:-Y0,c1:Y0,kind:2,y:B0},{id:"walk-court",f:x0,a0:ro.a0,a1:ro.a1,c0:-ro.hw,c1:ro.hw,kind:2,y:B0},{id:"miguel",f:xo,a0:0,a1:Ko,c0:-Je,c1:Je,kind:2,y:We},{id:"junction",f:_e([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:x0,a0:Eo.a0,a1:Eo.a1-.5,c0:-.95,c1:Eo.path,kind:1,y:B0},{id:"miguel-return",f:ho,a0:-.25,a1:us,c0:-1.27,c1:1.27,kind:2,y:We}];function k5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=uo.level;return o>e[0]?Math.min(1,t/n)*B0:B0*s.filter(c=>t>=c).length/s.length}function P5(t,o){return t<0?0:t>=Ve.end?.5+(We-.5)*Math.min(1,(t-Ve.end)/(ei-Ve.end)):o>=Ve.across[0]&&o<=Ve.across[1]?.5*Ve.risers.filter(e=>t>=e).length/Ve.risers.length:.5*t/Ve.end}function I2(t,o){const e=u3(t,o);if(e!==void 0)return e;const n=Jl(t,o);if(n!==void 0)return n;const s=x3(t,o);if(s!==void 0)return s;const c=p5(t,o);if(c!==void 0)return c;const[a,h]=V0(x0,t,o);if(a>=0&&a<=ds&&Math.abs(h)<=Y0)return k5(a,h);if(Ir(a,h))return B0+Es;if(a>ds&&a<=ro.a1&&Math.abs(h)<=ro.hw||a>ro.a1&&a<=Eo.a1+.3&&Math.abs(h)<=Eo.hw+.3)return B0;const[u,v]=V0(W1,t,o);if(u>=0&&u<=$s.steps.end&&Math.abs(v)<=$s.steps.width/2)return fn*$s.steps.risers.filter(x=>u>=x).length/$s.steps.count;const m=k2.height(t,o);if(m!==void 0)return m;const[d,l]=V0(le,t,o);if(d>0&&Math.abs(l)<2.2)return d>=Oo?We:l>=Io.across[0]?We*Jo.filter(x=>d>=x).length/Jo.length:We*d/Oo;const[i,f]=V0(Ms,t,o);if(i>=0&&i<ei+1.1&&Math.abs(f)<1.1)return P5(i,f);const[r,p]=V0(ho,t,o);if(r>-.5&&r<=us&&Math.abs(p)<1.4)return We;const[w,b]=V0(xo,t,o);return w>-1&&w<Ko+1&&Math.abs(b)<2||Ln(A2,t,o).d<2?We:0}function Ln(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let c=0;c+1<t.pts.length;c++){const a=t.pts[c],h=t.pts[c+1],u=h[0]-a[0],v=h[1]-a[1],m=Math.hypot(u,v);let d=((o-a[0])*u+(e-a[1])*v)/(m*m);d=Math.max(0,Math.min(1,d));const l=a[0]+u*d,i=a[1]+v*d,f=Math.hypot(o-l,e-i);f<n.d&&(n={d:f,s:s+d*m,side:Math.sign(u*(e-a[1])-v*(o-a[0]))}),s+=m}return n}function hs(t,o,e,n=0){const[s,c]=V0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&c>=t.c0-n&&c<=t.c1+n}function Be(t,o,e,n,s){return[vt(t,o,n),vt(t,e,n),vt(t,e,s),vt(t,o,s)]}function A5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],c=t.pts[n+1],a=c[0]-s[0],h=c[1]-s[1],u=Math.hypot(a,h),v=a/u,m=h/u,d=-m*o,l=v*o,i=.02;if(e.push([[s[0]-v*i+d,s[1]-m*i+l],[c[0]+v*i+d,c[1]+m*i+l],[c[0]+v*i-d,c[1]+m*i-l],[s[0]-v*i-d,s[1]-m*i-l]]),n>0){const f=[];for(let r=0;r<16;r++){const p=r/16*Math.PI*2;f.push([s[0]+Math.cos(p)*o,s[1]+Math.sin(p)*o])}e.push(f)}}return e}function Ho(t,o,e,n){const s=o.map(([c,a,h])=>[c,n??a-e,h]);if(s.some((c,a)=>!(c[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let c=0;c<4;c++){const a=(c+1)%4;t.quad(s[c],s[a],o[a],o[c])}}function Ha(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let d=1;d<=e;d++){const l=o[d-1],i=o[d];for(let f=0;f<4;f++){const r=(f+1)%4;t.quad(l[f],l[r],i[r],i[f])}}const[n,s,c,a]=o[0];t.quad(a,c,s,n);const[h,u,v,m]=o[e];t.quad(h,u,v,m)}function A1(t,o){Ha(t,o.map(({left:e,right:n,base:s,top:c})=>{if(!(c>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],c,e[1]],[n[0],c,n[1]],[n[0],s,n[1]]]}))}function qr(t,o,e,n,s,c=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...c].map((d,l)=>{const i=d[0],f=d.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(d=d.slice(0,-1));const r=ts(d);if(!r)throw Error("Empty wall contour");return r>0==(l===0)?d:[...d].reverse()}),h=([d,l],i)=>{const[f,r]=vt(o,d,i);return[f,l,r]},u=a.map(d=>d.map(([l,i])=>new co(l,i))),v=q1.triangulateShape(u[0],u.slice(1)),m=a.flat();for(const d of[-1,1]){const l=t.vertexCount,i=[o.cx*d,0,o.cz*d];for(const f of m)t.vertex(h(f,d<0?e:n),i,...f);for(const[f,r,p]of v)d>0?t.tri(l+f,l+r,l+p):t.tri(l+f,l+p,l+r)}for(const d of a)d.forEach((l,i)=>{const f=d[(i+1)%d.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const I5=()=>ce({key:"eva-mat",surface:`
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
}`}),E5=()=>ce({key:"eva-cover",surface:`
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
}`});function E2(t,o,e){const n=Kt(2708),s=t(ce({key:"eva-leaf",params:{side:Yo},translucency:!0,surface:`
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
}`})),c=t(o.bark),a=new ft(0,1,0),h=k=>k.toArray();function u(k,A,T,I=T*.65){I=Math.max(I,.0035);const G=A.clone().sub(k).normalize(),P=G.clone().cross(Math.abs(G.y)>.96?new ft(1,0,0):a).normalize(),E=G.clone().cross(P),q=T>.036?8:3;let j=k.clone().addScaledVector(P,T),R=A.clone().addScaledVector(P,I);for(let D=1;D<=q;D++){const L=Math.PI*2*D/q,C=P.clone().multiplyScalar(Math.cos(L)).addScaledVector(E,Math.sin(L)),F=k.clone().addScaledVector(C,T),Z=A.clone().addScaledVector(C,I);c.quad(h(j),h(F),h(Z),h(R)),T>.024&&(c.quad(h(k),h(F),h(F),h(j)),c.quad(h(A),h(R),h(R),h(Z))),j=F,R=Z}}function v(k,A,T,I,G,P=0,E=n,q=1){if(T<.001)return;const j=Math.cos(A),R=Math.sin(A),D=k.clone().add(new ft(j*T,I,R*T*q)),L=k.clone().lerp(D,.49);L.y+=T*.21,s.seed=P+E();for(const C of[-1,1]){const F=L.clone().add(new ft(R*G*C,-G*.38,-j*G*C*q)),Z=k.clone().lerp(D,.81).add(new ft(R*G*C*.66,T*.08,-j*G*C*q*.66));s.quadUV(h(k),h(F),h(Z),h(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function m(k,A,T,I=0,G=1){const P=n()*6;for(let E=0;E<T;E++){const q=A*(.51+.6*n());v(k,P+E*2.4,q,q*(n()*1.9-.96),q*(I?.43:.24),I,n,G)}}function d(k,A,T,I,G=0){const P=c.idx.length,E=s.idx.length;for(let q=0;q<I*(.55+e*.45);q++){const j=q*2.4,R=T*Math.sqrt(n()),D=k.clone().add(new ft(Math.cos(j)*R,A*(.5+n()*.51),Math.sin(j)*R));u(k,D,.009,.003);for(let L=1;L<=3;L++)m(k.clone().lerp(D,L/3),.089+T*.13,6);G&&n()<.23&&m(D,.048,7,G)}k.x>Ua-T-.12&&k.x<zn[1]+T+.12&&k.z>1&&(c.idx.length=P,s.idx.length=E)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=k;T<A;T+=.14)d(new ft(T,to(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=k+.51;T<A;T+=1.26+n()*.75)d(new ft(T,to(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=k;T<A;T+=.26)d(new ft(T,k>32?.66:to(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,T,I,G){const P=k.clone().add(new ft(Math.cos(A)*T,T*(.31+n()),Math.sin(A)*T));if(k.x<22?(I===3&&(P.y+=.76*T),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),G>.035){const E=k.clone().lerp(P,.43);E.y-=.09*T,E.x+=.11*T*Math.sin(A),u(k,E,G,G*.83),u(E,P,G*.83,G*.64)}else u(k,P,G,G*.64);if(I)for(let E=0;E<3;E++)l(P,A+E*2.1+n(),T*.66,I-1,G*.56);else{const E=k.x<22?.315:.263;for(let q=0;q<4;q++)m(k.clone().lerp(P,.25*(q+1)),E,9)}}const i=new ft(31.47,.82,-3.05),f=t(o.pot);for(let k=0;k<20;k++){const A=(T,I,G)=>[i.x+Math.cos(T*Math.PI/10)*I,G,i.z+Math.sin(T*Math.PI/10)*I];f.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),f.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(o.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const r=new ft(31.31,2.14,-2.91);u(i,r,.042);for(let k=0;k<8;k++)l(r,k*2.4,.23+.03*k,1,.018);d(new ft(31.47,1.21,-3.05),.32,.21,14);const p=new ft(17.34,.87,-1.31),w=new ft(17.04,2.73,-1.03),b=new ft(17.37,1.63,-1.26),x=[[p,.135],[p.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(T,I){const[G,P]=x[T],E=I*Math.PI/6;return h(G.clone().add(new ft(Math.cos(E)*P,0,Math.sin(E)*P)))};for(let T=1;T<x.length;T++)c.quad(A(T-1,k),A(T,k),A(T,k+1),A(T-1,k+1));c.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),T=A.clone().add(new ft(k*.24,.32,.055)),I=T.clone().add(new ft(k*.46,.43,.19));u(A,T,.069,.054),u(T,I,.057,.039),l(I,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new ft(8.97+n()*.77,.83,-2.98+n()*.5),T=A.clone().add(new ft(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,T,.094,.063);for(let I=0;I<9;I++){const G=.5+k*.82+I*Math.PI+.24*n(),P=T.clone().add(new ft(Math.cos(G)*n()*.83,.32+n()*.76,Math.sin(G)*n()*.87));u(T,P,.03,.015);const E=.29+n()*.73,q=.53+n()*.91,j=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(G),D=Math.sin(G);for(const L of[-1,1]){let C=P,F=P.clone().add(new ft(D*.005*L,0,-R*.005*L));for(let Z=1;Z<=9;Z++){const et=Z/9,X=j*Math.pow(Math.sin(Math.PI*et),.56),rt=.24*Math.sin(et*Math.PI),at=P.clone().add(new ft(R*E*et,q*et+rt,D*E*et)),wt=at.clone().add(new ft(D*X*L,-X*(.35+.27*Math.sin(et*11+k)),-R*X*L)),_t=(Z-1)/9;if(Z===1||Z===9||(I+3*k+Z*2+L)%13!==0)s.quadUV(h(C),h(at),h(wt),h(F),[.5,_t],[.5,et],[.5+.5*L,et],[.5+.5*L,_t]);else{const Bt=F.clone().lerp(wt,.8);s.quadUV(h(C),h(at),h(Bt),h(F),[.5,_t],[.5,et],[.5+.5*L,et],[.5+.5*L,_t])}C=at,F=wt}}}}const z=Kt(2706);function y(k){let A=k;const T=3+Math.floor(z()*5);for(let I=0;I<T;I++){const G=A.clone().add(new ft(z()*.13-.065,-.108,-.027));u(A,G,.008,.006);for(let P=0;P<6;P++){const E=.086+z()*.105;v(G,P*2.4+I,E,E*(z()-.72),E*.32,0,z)}A=G}}function S(k,A,T,I,G=1){const P=(q,j,R,D=0)=>m(q,j,R,D,G),E=k.clone().lerp(A,.68);k.x>33&&E.set(34.25,2.98,-2.12),E.x-=.16,u(k,E,.032),u(E,A,.024);for(let q=0;q<6;q++){const j=.28+.12*q,R=k.clone().lerp(E,j),D=q%2?1:-1,L=R.clone().add(new ft((.09+n()*.21)*D,.21+n()*.19,(k.z>0?-.06:.06)*G));for(let C=1;C<=3;C++){const F=R.clone().lerp(L,C/4),Z=F.clone().add(new ft(D*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*G));u(F,Z,.005,.002),P(Z,.165,6),I&&q>2&&n()<.42&&P(Z,.065,6,I)}u(R,L,.009),P(L,.177,9),P(R,.126,6)}for(const q of[-1,1]){let j=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(T,R*q/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(j,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&y(D);for(let L=0;L<6;L++){const C=D.clone().add(new ft(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*G));u(D,C,.004),P(C,.194,8),P(D.clone().lerp(C,.49),.154,5),I&&n()<.71&&P(C,.099,9,I)}j=D}}}for(const[k,A,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new ft(k,to(k),A),new ft(k,to(k)+2.06,A-.04),new ft(k===16.63?1.34:k===22?1.02:1.81,0,0),T);S(new ft(27.6,.94,.94),new ft(27.6,2.78,.935),new ft(.78,0,0),1,.165),S(new ft(28.87,.86,-1.22),new ft(28.68,3.68,-1.19),new ft(1.49,0,0),1),S(new ft(33.73,.66,-2.05),new ft(34.33,3.38,-.89),new ft(0,0,1.32),1),S(new ft(11.27,.77,-5.43),new ft(11.24,2.67,-4.58),new ft(0,0,1.68),1),S(new ft(24.05,.63,1.69),new ft(24.09,2.74,2.16),new ft(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new ft(k,.68,-2.03);for(let T=0;T<13;T++)v(A,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new ft(k,to(16.3)+.295,-1.13);for(let T=0;T<9;T++)v(A,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new ft(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)d(A.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const M=new ft(17.86,3.17,3.82);u(new ft(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,T=Math.cos(A),I=Math.sin(A);let G=M;for(let P=1;P<=17;P++){const E=P/17,q=M.clone().add(new ft(T*E*1.43,2.37*E-(1.1+k*.128)*E*E,I*E*1.43));u(G,q,.013*(1-E*.8));for(const j of[-1,1])v(q,A+j*1.24,.38*Math.sin(Math.PI*E)+.04,-.215*E,.032);G=q}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])d(new ft(k,to(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)d(new ft(k,to(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const T5=`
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
`,[q5,H1]=Fa,_5=`
  vec2 offsetMP=wp.xz-vec2(${r0(In.ox)},${r0(In.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${r0(In.ax)},${r0(In.az)})),
               dot(offsetMP,vec2(${r0(In.cx)},${r0(In.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${r0(Wa.paving.along[0])} && mp.x<${r0(Fa[0].a)} &&
       mp.y>=${r0(Wa.paving.across[0])} && mp.y<=${r0(Wa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Fa.map(({a:t,b:o,l:e,r:n,t:s,s:c})=>`
    if(mp.x>=${r0(t)} && mp.x<${r0(o)}) bounds=mix(vec2(${r0(e)},${r0(s)}),vec2(${r0(n)},${r0(c)}),(mp.x-${r0(t)})/${r0(o-t)});`).join("")}
    bool apron=mp.x>=${r0(Kc.along[0])} && mp.x<${r0(Kc.along[1])} && mp.y<${r0(Kc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${r0(kr.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${r0(H1.a)} && mp.x<${r0(H1.b)})
        right=mix(${r0(q5.s)},right,smoothstep(${r0(H1.a)},${r0(H1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${r0(kr.columns)}*pitch/(right-bounds.x),mp.x-${r0(Fa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function or(t){return t.slice(1).reduce((o,[e,n],s)=>{const[c,a]=t[s];return`(${o} + ${r0(+(e-c).toFixed(4))} * westRamp(${r0(a)},${r0(n)},p.y))`},r0(t[0][0]))}const b1=Ic.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),T2=gr.surfaces.find(t=>t.id==="north-pool-lawn-path"),G5=T2.lines[0].slice(7,17),sr=b1.slice(1).map(([t,o],e)=>{const n=t-b1[e][0],s=o-b1[e][1],c=Math.hypot(n,s);return[-s/c,n/c]}),D5=b1.map(([t,o],e)=>{const[n,s]=sr[Math.max(0,e-1)],[c,a]=sr[Math.min(e,sr.length-1)],h=T2.width/(1+n*c+s*a);return[t+h*(n+c),o+h*(s+a)]}),W5=new Qo(x0.ox,x0.oz,x0.ax,x0.az),q2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ai(t=new A0(1,1,1),o="stucco"){return ce({key:o,uniforms:{uTint:{value:t},uWalkF:{value:W5},uStains:ye.uStains},surface:q2+`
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
}`})}const _2=`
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
`;function j5(){const{risers:t,stepAcross:o}=uo.level;return ce({key:"painted",surface:q2+_2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${r0(le.ax)},${r0(le.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${r0(le.ox)},${r0(le.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${r0(Jo[0])} : (course < 1.5 ? ${r0(Jo[1])} : ${r0(Jo[2])});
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

  vec2 axis = vec2(${r0(x0.ax)},${r0(x0.az)});
  vec2 rel = wp.xz - vec2(${r0(x0.ox)},${r0(x0.oz)});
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
  float rise = ${r0(B0/t.length)};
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
}`})}const G2=`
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
`;function L5(t){const o=No.hatches.find(c=>c.id==="np-east-deck-hatch"),n=D1.ladders.flatMap(([c,a])=>[c,a]).map(c=>`vec2(${c.map(r0).join(",")})`).join(","),s=ae.degToRad(o.turn);return ce({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:z2()}},surface:G2+c2+r2+`
uniform vec4 uLaneA[${po.segments}]; uniform vec4 uLaneB[${po.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${po.rectangles}]; uniform vec4 uRectB[${po.rectangles}]; uniform vec4 uRectC[${po.rectangles}];
uniform vec4 uMatA[${po.mats}];
${M2}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${r0(x0.ox)},${r0(x0.oz)})) < 0.01;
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
    float wallX = ${or(b1)};
    float pathX = ${or(G5)};
    float vergeX = ${or(D5)};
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
    kind=eva.x<${r0(He.ramp.end)} && eva.y>=${r0(He.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${r0(He.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${r0(ps.miguelInset)};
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
    float pitch = upperEva ? ${r0(He.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${r0(ps.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${r0(ps.aggregate)} : 0.115;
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
  ${T5}
  ${_5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function R5(t="terracotta"){const o=eo.steps.map(({front:e,back:n,width:s,top:c})=>`vec4(${[e,n,s,c].map(r0).join(",")})`);return ce({key:t,surface:G2+`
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
}`})}function C5(){return ce({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${r0(x0.ox)},${r0(x0.oz)});
  vec2 axis = vec2(${r0(x0.ax)},${r0(x0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${r0(uo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${r0(uo.level.rampLength)},${r0(Y0-uo.level.rampAcross[0])});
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
}`})}function F5(){return ce({key:"roof",surface:`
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
}`})}function Y1(t=new A0(.28,.14,.07),o="timber"){return ce({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${r0(B0+Es)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${r0(B0+Es)};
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
    float bottom = ${r0(B0+Es)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function _r(t,o){return ce({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function N5(){return ce({key:"glass",physical:!0,surface:`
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
}`})}function B5(){const t=ce({key:"awning",surface:`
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
}`});return t.side=Yo,t}function nr(t="leaves",o=.55){const e=ce({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  s.height = vein * 0.0004;
  ${t==="leaves"?`
  // IMG_3170. Gloss along the turned leaf edge, shadow on either
  // side of the fold and mottled tips on the gate and terrace hedges.
  if (wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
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
  return s;
}`});return e.side=Yo,e}function I1(t=new A0(.2,.15,.11),o="bark"){return ce({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function V5(){return ce({key:"pot",surface:`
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
}`})}function Ya(t=null,o=new A0(.78,.78,.74),e="ceramic"){return ce({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function $5(){return ce({key:"coping",surface:`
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
}`})}function U5(){return ce({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function O5(){return ce({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  // IMG_3167/3169/3170. In the three clipped beds the gaps between
  // individual leaves show shaded wood and older olive foliage.
  if (wp.y>.45 && wp.y<1.86) {
    vec2 g=mat2(${T0.ax},${T0.cx},${T0.az},${T0.cz})*
           (wp.xz-vec2(${T0.ox},${T0.oz}));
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
    }
  }
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function H5(){return ce({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Y5({centre:t,depths:o,steps:e}){return ce({key:"water",uniforms:{uBasin:{value:new Qo(...t,...o)},uFlight:{value:e?new Qo(...e.start,...e.forward):new Qo},uBend:{value:new ft(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function X5(){return ce({key:"pooltile",physical:!0,surface:`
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
}`})}function Ii(t=6){return ce({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Z5(){const t=ce({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Yo,t}function ga(t,o){return ce({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function K5(){return ce({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${r0(x0.ox)},${r0(x0.oz)});
  vec2 axis = vec2(${r0(x0.ax)},${r0(x0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${r0(Oa.find(t=>t.side>0).bays[1])}
                          : ${r0(Oa.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${r0(Y0+.49)} : ${r0(Y0+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${r0(B0+Es+.019)}) < .002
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
}`})}function J5(){return ce({key:"soilmound",surface:`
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
}`})}function Q5(t,o,e){const n=t.painted,s=t.ironBlack,c=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Ha(o(n),Array.from({length:25},(m,d)=>{const l=-5.22+d*.052,i=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,i,l],[11.36,i,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const d=-5.074+m*.079;e(c,11.51,11.55,d,d+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(c,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let d=0;d<24;d++)e(c,11.592,11.633,m-.48,m+.48,4.11+d*.066,4.161+d*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,d,l,i,f,r,p){const w=m-l/2,b=m+l/2,x=(S,M,k,A,T,I,G)=>e(S,M,k,d+(r>0?A:-T),d+(r>0?T:-A),i+I,i+G),z=p==="gate";z||x(t.glass,w,b,0,.035,0,f);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,f+.065);if(x(n,w-.09,b+.09,0,.11,f,f+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),p==="grille"){for(let S=w;S<=b;S+=.106)x(s,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])x(s,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(s,S,S+.032,.035,.14,0,f);x(c,m-.024,m+.024,.034,.06,0,f);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:c,M,M+l/y-.003,.034,.063,.01,f)}for(const S of[w,m-.024,b-.048])x(c,S,S+.048,.06,.081,0,f);if(z){for(const S of[.01,f-.13])x(c,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)x(c,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,d,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,d,l,1.58,1.55,1,"grille");for(const[m,d,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,d,l,4.19,1.56,1,"shutter");for(const[m,d]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,d,1.38,4.05,1.63,-1,"shutter");for(const[m,d,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,m,d,l-.22,l+.108,6.18,6.36),e(n,m,d,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(c,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const d=m<31;e(n,d?m-.03:32,d?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,d?m:32,d?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Ha(o(n),Array.from({length:43},(m,d)=>{const l=Math.cos(Math.PI*(1-d/42)),i=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,d]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,d,.947,1.08,.41,.91),e(n,m,d,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const d of[-1.44,-1.226])e(s,m,m+.02,d,d+.02,2.58,2.89);const h=_r(new A0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=E5();u.name="cast-lid";const v=o(u);for(let m=0;m<48;m++){let d=function(f,r){const p=29.99+Math.cos(f)*.192;return[p,to(p)+r,-.63+Math.sin(f)*.192]};const l=m*Math.PI/24,i=(m+1)*Math.PI/24;for(const f of[1,-1]){const r=f>0?.004:-.01,p=[0,f,0],w=v.vertex([29.99,to(29.99)+r,-.63],p,0,0),b=x=>v.vertex(d(x,r),p,.192*Math.cos(x),.192*Math.sin(x));v.tri(w,b(f>0?i:l),b(f>0?l:i))}v.quad(d(l,-.01),d(l,.004),d(i,.004),d(i,-.01))}for(const[m,d,l]of[[0,9.79,-1.06],[0,Ua,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=m;i<d;i+=.54){const f=Math.min(d,i+.54);e(n,i,f,l-.06,l+.06,.21,to(i)+.114),e(n,i,f,l-.049,l+.049,to(i)+.112,to(i)+.124)}for(const m of[.45,26.08]){const d=to(m);for(let l=0;l<57;l++)e(h,m-.055,m+.055,-1+l*.035,-.982+l*.035,d-.004,d+.007);for(const l of[m-.066,m+.055])e(h,l,l+.011,-1,1,d-.008,d+.008)}for(const[m,d,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=to(m)+(m<4?.075:.007);e(h,m-l/2,m+l/2,d-l*.42,d+l*.42,i-.03,i),e(h,m-l*.46,m+l*.46,d-l*.38,d+l*.38,i,i+.004);for(let f=-5;f<=5;f++){const r=m+f*l*.075;e(h,r-.004,r+.004,d-l*.34,d+l*.34,i+.004,i+.006)}}for(const[m,d]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=to(m),i=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,d-.065,d+.065,l,l+i),e(t.lanternPane,m-.11,m+.11,d-.11,d+.11,l+i-.16,l+i+.042),e(s,m-.133,m+.133,d-.133,d+.133,l+i+.04,l+i+.086),i>1){for(let f=0;f<9;f++){const r=.18-.017*f;e(s,m-r,m+r,d-r,d+r,l+i+.086+f*.02,l+i+.106+f*.02)}e(t.steel,m-.16,m+.16,d-.02,d+.086,l+2.28,l+2.39)}}}const D2=()=>ce({key:"eva-pressed-clay",surface:Zl+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${r0(He.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${r0(He.face.porch)};
  bool tread=face==${r0(He.face.tread)};
  float approach=smoothstep(${r0(He.blendStart)},${r0(He.end)},uv.x);
  float pitch=(porch||tread)?${r0(He.porch.pitch)}:${r0(He.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${r0(He.porch.halfJoint)}:mix(${r0(He.clay.halfJoint)},${r0(He.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${r0(He.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),W2=()=>ce({key:"eva-lime",surface:`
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
}`}),j2=()=>ce({key:"eva-earth",surface:`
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
}`});function th(t,o=1,e=!0){const n=new ss;n.name="W2",n.position.set(Po.ox,0,Po.oz),n.rotation.y=Math.atan2(-Po.az,Po.ax);const s=D2(),c=W2(),a=j2(),h=new Map;function u(M){return h.has(M)||h.set(M,new be),h.get(M)}function v(M,k,A,T,I,G,P){u(M).box(k,G,T,A,P,I)}function m(M,k,A,T,I,G=0,P=!1){const E=[k,...c1.filter(j=>j>k&&j<A),A];function q(j,R){return[j,to(j)+G,R+(P?ws(j):0)]}for(let j=1;j<E.length;j++){const R=E[j-1],D=E[j];u(M).quadUV(q(R,T),q(R,I),q(D,I),q(D,T),[R,T],[R,I],[D,I],[D,T])}}let d=0;for(const M of He.drains)m(s,d,M-He.drainHalfWidth,-1,1),m(t.ironBlack,M-He.drainHalfWidth,M+He.drainHalfWidth,-1,1),d=M+He.drainHalfWidth;m(s,d,bo,-1,1,0,!0);const l=M=>{const[k,A]=V0(Po,...vt(Ms,He.ramp.end,-M));return[k,.5,A]};u(s).quadUV([bo,to(bo),ws(bo)-1],[bo,to(bo),ws(bo)+1],l(1.05),l(-1.05),[bo,-1],[bo,1],[bo+He.gate-He.ramp.end,1.05],[bo+He.gate-He.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Ua,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(s,M,k,1,A);for(const T of[M-.11,k])v(c,T,T+.11,1.1,A,.25,to(T)+.115)}m(s,20.78,23.61,-1.5,-1),m(s,11.45,16.3,-1.82,-1),m(s,9.9,11.45,-5.15,-1),v(c,9.79,9.9,-6,-1,.26,to(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),v(c,9.9,11.45,-5.25,-5.15,.26,.918),m(s,24.24,29.5,1,1.24),v(c,24.32,28.55,1.21,3.24,.3,.67);function i(M,k,A,T,I=2){v(c,M,k,A,T,0,to((M+k)/2)+I)}i(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])i(M,M+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),v(t.timber,6.025,6.975,3.58,3.67,.73,2.69),v(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),v(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),v(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),v(c,11.92,12.94,-3.52,-1.8,2.91,6.45),v(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),v(c,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){v(t.painted,M,k,-1.5,-1,0,to(M)+.29);const T=to(M)+.29;v(a,M+.066,k-.066,-1.5+.01,-1.078,T,T+.022),v(c,M,k,-1.078,-.992,T,T+.067);for(const I of[M,k-.066])v(c,I,I+.066,-1.5,-1.078,T,T+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),v(c,29.68,32,-3.51,-1.8,3.13,6.31);function f(M,k,A,T,I,G,P=He.face.tread){const E=u(t.terracotta),q=[[M,G,A],[M,G,T],[k,G,T],[k,G,A]],j=q.map(([D,,L])=>[D,I,L]);E.quad(j[3],j[2],j[1],j[0]);for(let D=0;D<4;D++){const L=(D+1)%4;E.quad(j[D],j[L],q[L],q[D])}const R=u(s);R.seed=P,R.quadUV([M,G,A],[M,G,T],[k,G,T],[k,G,A],[M,A],[M,T],[k,T],[k,A]),R.seed=He.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,He.face.porch),v(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),v(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const r=(M,k)=>[M,to(M)+k,ws(M)-1],p=(M,k)=>[[30.82,k,-1.8],r(30.82,M),r(32,M),[32,k,-1.8]];Ho(u(t.painted),p(0,.805),0,.32);const w=I5();w.name="porch-mat",Ho(u(w),p(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(G,P)=>[G,to(G),P],I=G=>ws(G)-1;u(s).quadUV(T(M,A),T(M,I(M)),T(k,I(k)),T(k,A),[M,A-ws(M)],[M,-1],[k,-1],[k,A-ws(k)])}function b(M,k,A,T,I,G){const P=(E,q)=>[E,to(E)+I,q];Ho(u(G),[P(M,T),P(M,ws(M)-1-A),P(k,ws(k)-1-A),P(k,T)],0,.25)}const x=34.18,z=(M,k)=>[M,to(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,c),Ho(u(a),[z(32.08,-2.27),z(32.08,ws(32.08)-1.081),z(x-.08,ws(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,c);const y=(M,k)=>[M,to(M)+.24,ws(M)-1-k];Ho(u(c),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,bo,0,-1.96,.17,c),i(34.18,bo,-2.32,-1.91,2.27);const S=bo-32.94;u(c).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(s,29.5,bo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),v(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ha(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,T=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,T,.98],[A,T,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])v(c,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])v(c,M,k,1.006,1.262,2.61,2.716);v(c,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),v(c,28.65,29.84,1.04,3.42,3.01,6.26),v(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),v(t.painted,28.65,29.84,.93,1.96,.45,.71),v(t.painted,28.65,29.84,1.22,1.96,.71,.87),v(c,28.42,28.65,1.04,3.43,.42,6.26),v(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),v(c,32.04,32.94,.46,3.42,2.7,6.26),v(t.terracotta,32.04,32.94,.43,.66,.4,.57),v(c,31.91,32.04,.46,1.02,.31,6.26),v(c,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),Q5(t,u,v),e&&E2(u,t,o);for(const[M,k]of h){const A=new Ae(k.build(),M);A.name=M===s?"W2-clay":M===c?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(T=>t[T]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function eh(t,o){const e=new ss;e.name="W2-planting",e.position.set(Po.ox,0,Po.oz),e.rotation.y=Math.atan2(-Po.az,Po.ax);const n=new Map;E2(a=>(n.has(a)||n.set(a,new be),n.get(a)),t,o);const s=new Set(Object.values(t)),c=Array.from(n,([a,h])=>{const u=new Ae(h.build(),a);return u.name="W2-"+(Object.keys(t).find(v=>t[v]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of c)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function ar(t,o,e,n,s,c=s*.86){const[a,h]=vt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:c}}const{along:X1,across:Z1}=uo.pebbleMat,L2={id:"B0",lanes:Ts,rectangles:Zo,mats:[ar("walkway",x0,(X1[0]+X1[1])/2,(Z1[0]+Z1[1])/2,(X1[1]-X1[0])/2,(Z1[1]-Z1[0])/2),ar("inner",ho,4.85,0,.76),ar("miguel",xo,4.9,0,.8)]};function cr(t){return{value:new Qo(t.ox,t.oz,t.ax,t.az)}}function oh(t){const o=Y3(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:cr(Ms),uSouth:cr(Mo),uGateway:cr(T0),uDeck:{value:new Qo(De.x0,De.x1,De.z0,De.z1)}}}function Jn(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function R2(t){return Jn(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const Pn={cervantes:Kr(0),west:Ue(2,0),eva:tn(0),east:tn(bo),south:xn(0,0),alberto:Ue(Ga,0)},ea=[{id:"B0",bounds:r1,joins:["cervantes","east","south","alberto"],surface:L2},{id:"E1",bounds:Jn([Pn.alberto,Ue(Ca,0)],6),joins:["alberto"]},{id:"W1",bounds:Jn([Pn.west,Pn.cervantes,Ue(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Jn([ta(-2,-2),ta(-2,10.5),ta(53,-2),ta(53,10.5),Pn.west,Pn.eva],3),joins:["west","eva"]},{id:"W2",bounds:Jn([Pn.eva,Pn.east],4),joins:["eva","east"]},{id:"MP2",bounds:Jn(Fa.flatMap(({a:t,b:o,l:e,r:n,t:s,s:c})=>[xn(t,e),xn(t,s),xn(o,n),xn(o,c)]),4),joins:["south"]}],l1=R2(ea.map(t=>t.bounds)),sh={x0:-245,x1:-75,z0:-35,z1:135},C2=R2([sh,k3,Jn([[l1.x0,l1.z0],[l1.x1,l1.z1]],12)]),nh=ea.flatMap(t=>t.surface?[t.surface]:[]);function ah(t,o,e){const n=[{id:"W1",build:()=>d5(o,e)},{id:"W2",build:()=>eh(o,e)}],s=new Set(ea.map(a=>a.id));if(s.size!==ea.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(Pn)){const v=ea.filter(m=>m.joins.includes(a));if(v.length!==2||v.some(({bounds:m})=>h<m.x0||h>m.x1||u<m.z0||u>m.z1))throw Error("Unpaired or uncovered join "+a)}const c=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=ea.find(l=>l.id===a).bounds;let v;function m(){v==null||v.userData.dispose(),v=void 0}function d(l,i,f){const r=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-i,i-u.z1));if(!v&&r<=26)v=h(),t.add(v),v.updateWorldMatrix(!0,!0);else if(v&&r>(f?26:32))m();else return!1;return!0}return{update:d,release:m}});return{update(a,h,u=!1){let v=!1;for(const m of c)m.update(a,h,u)&&(v=!0);return v},dispose(){for(const a of c)a.release()}}}function ch(){const t=ci.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;ci.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Ei(t,o,e,n){const s=n??l1,c=n??C2,a=new ft((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const v=u.matrixWorldInverse.copy(u.matrixWorld).invert(),m=n?[n]:ea.map(A=>A.bounds);let d=1/0,l=-1/0,i=1/0,f=-1/0;const r=new ft;for(const A of m)for(const T of[A.x0-3,A.x1+3])for(const I of[A.z0-3,A.z1+3])for(const G of[n?-4:-.5,8])r.set(T,G,I).applyMatrix4(v),d=Math.min(d,r.x),l=Math.max(l,r.x),i=Math.min(i,r.y),f=Math.max(f,r.y);let p=1/0,w=-1/0;for(const A of[c.x0,c.x1])for(const T of[c.z0,c.z1])for(const I of[n?-4:-1,14])r.set(A,I,T).applyMatrix4(v),p=Math.min(p,-r.z),w=Math.max(w,-r.z);u.left=d,u.right=l,u.bottom=i,u.top=f,u.near=Math.max(.5,p-5),u.far=w+5,u.updateProjectionMatrix();const b=l-d,x=f-i,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,ye.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const Ti="villacana-pilot-settings-v2";class qi{constructor(o={}){I0(this,"value");I0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Ti)??"{}")}catch{}this.value={...xi,...e,...o},this.value.quality in qn||(this.value.quality=xi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Ti,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function rh(){const{scene:t}=await new gl().loadAsync(Dl("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(_n.x,_n.soil-.012,_n.z),t.rotation.y=_n.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Ae))return;const e=o.material,n=e.name==="banana-leaf";o.material=ce({key:e.name,params:{side:Yo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var c;return(c=e.emissiveMap)==null?void 0:c.dispose()}),e.dispose()}),t}const Lc=Ic.terraces.find(t=>t.id==="north-pool-north-patios"),j1=Ic.terraces.find(t=>t.id==="north-pool-west-terrace"),Co=j1.rise,_i=j1.outline,K1=j1.planting,Xa=Lc.rise,ih=Lc.planting;function F2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},c)=>{const a=t[c],h=t[(c+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),v=(h[0]-a[0])/u,m=(h[1]-a[1])/u,d=(f,r=0)=>[a[0]+v*f+m*r,a[1]+m*f-v*r],l=o.find(f=>f.edge===c),i=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:s,point:d,dx:v,dz:m,len:u,solid:i,cut:l,rise:e}})}const N2=F2(Lc),rn=F2(j1);function lh(t,o){const e=[],{thickness:n,coping:s}=j1.face;for(const{point:c,kind:a,dx:h,dz:u,len:v,cut:m,rise:d}of rn){const l=(I,G,P,E,q,j,R)=>{const[D,L]=c((G+P)/2,(E+q)/2);I.obox(D,L,h,u,P-G,q-E,j,R)};if(!m){if(e.push(c(0)),a==="house")continue;l(t.stucco,-.04,v+.04,0,n,-.06,d-.005),a==="face"&&l(t.painted,-.04,v+.04,-s.overhang,n,d-.005,d+s.height);continue}const{stair:i,width:f}=m,r=d/i.risers,p=(i.risers-1)*i.tread;e.push(c(0),c(0,p),c(f,p),c(f));for(const I of[-n,f])l(t.stucco,I,I+n,0,p,-.06,d-.005),l(t.painted,I,I+n,0,p,d-.005,d+s.height);const w=(I,G,P)=>{const[E,q]=c(I,G);return[E,P,q]};for(let I=0;I<i.risers;I++){const G=I*i.tread,P=I*r,E=I===i.risers-1;l(t.terra,0,f,G,E?G+.04:p,P,P+r-(E?.004:0));const q=Math.round(f/(r*.8));o.quadUV(w(0,G-.002,P),w(f,G-.002,P),w(f,G-.002,P+r),w(0,G-.002,P+r),[0,0],[q,0],[q,1],[0,1])}const b=f-.08,x=.12,z=p+.35,y=I=>r+.9+(d-r)*(I-x)/(z-x);for(const I of[x,p/2,z]){const G=r*Math.min(i.risers,1+Math.floor(I/i.tread));l(t.ironB,b-.02,b+.02,I-.02,I+.02,G-.004,y(I)),l(t.ironB,b-.049,b+.049,I-.05,I+.05,G-.003,G+.012),l(t.ironB,b-.031,b+.031,I-.031,I+.031,G+.011,G+.037),l(t.ironB,b-.025,b+.025,I-.025,I+.025,y(I)-.067,y(I)-.036)}const S=t.ironB,M=.0225,k=I=>[w(b-M,I,y(I)-M),w(b+M,I,y(I)-M),w(b+M,I,y(I)+M),w(b-M,I,y(I)+M)],A=k(x-M),T=k(z+M);S.quad(...A),S.quad(T[3],T[2],T[1],T[0]);for(let I=0;I<4;I++){const G=(I+1)%4;S.quad(A[I],T[I],T[G],A[G])}}o.horizontal(e,Co),xh(t,Co,o)}const qs=.45,B2=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],h1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},oa=([t,o])=>vt(T0,t,o),E1=B2.map(t=>t.map(oa)),[hh,fh]=B2;function V2(t,o,e,n){const s=o[0]-t[0],c=o[1]-t[1],a=Math.hypot(s,c);return{line:(u,v=0)=>Array.from({length:13},(m,d)=>{const l=d/12,i=(2-u)*e+n*4*l*(1-l)-v;return oa([t[0]+s*l-c*i/a,t[1]+c*l+s*i/a])})}}const wc=V2([-3.86,2.6],[-4.78,3.27],.32,.048),xc=V2([-5.12,9.67],[-5.05,10.52],.3,.013),Hn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(oa),...wc.line(2),...hh.map(oa),...xc.line(2),...fh.map(oa),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(oa)];function dh(t,o){return t<-177||t>-160||o<21||o>37?!1:io(t,o,Hn)||E1.some(e=>ms(t,o,e)<.47)||ph.some(e=>io(t,o,e)||ms(t,o,e)<.2)}const ph=[wc,xc].map(t=>{const o=[...t.line(0),...t.line(2).reverse()];return[...o,o[0]]});function uh(t,o){const e=t.slice(1).map(([c,a],h)=>Math.atan2(a-t[h][1],c-t[h][0])),n=[],s=(c,a,h=o)=>{n.push([t[c][0]+h*Math.cos(a),t[c][1]+h*Math.sin(a)])};for(const c of[1,-1]){const a=c===1?0:t.length-1,h=e[c===1?0:e.length-1];for(let u=0;u<=16;u++)s(a,h+c*Math.PI/2+Math.PI*(1-u/16));for(let u=a+c;u>0&&u<t.length-1;u+=c){const v=e[u-1],m=e[u];s(u,(v+m)/2+c*Math.PI/2,o/Math.cos((m-v)/2))}}return n}const mh=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],$2=mh.map(oa);function vh(t,o){const e=([m,d],l)=>[m,l,d],n=t.painted.seed,s=o.seed;t.painted.seed=o.seed=3170,o.horizontal(Hn,qs),o.horizontal($2,.009);const c=(m,d)=>{t.painted.quad(e(d,-.02),e(d,qs),e(m,qs),e(m,-.02))},a=wc.line(2),h=xc.line(2),[u,v]=E1;c(Hn[0],Hn[1]),c(Hn[1],Hn[2]),c(Hn[2],a[0]),c(a[a.length-1],u[0]),c(u[u.length-1],h[0]),c(h[h.length-1],v[0]);for(const m of E1){const d=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=d.map(([i])=>uh(m,i));for(let i=1;i<l.length;i++){const f=l[i-1],r=l[i],p=d[i-1][1],w=d[i][1];for(let b=0;b<f.length;b++){const x=(b+1)%f.length;t.painted.quad(e(f[b],p),e(f[x],p),e(r[x],w),e(r[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const m of[wc,xc])for(let d=0;d<3;d++){const l=qs*(d+1)/3,i=m.line(d),f=m.line(d,.014),r=m.line(d+1,.014);d<2&&o.horizontal([...i,...r.slice().reverse()],l),t.painted.seed=3171;for(let p=1;p<i.length;p++){const w=f[p],b=f[p-1],x=i[p],z=i[p-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),o.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),o.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,d<2)for(const p of[0,i.length-1]){const[w,b]=p===0?[i[p],r[p]]:[r[p],i[p]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,o.seed=s}function gh(t){const o=new be,e=[],{thickness:n,coping:s}=Lc.face,c=Xa;for(const{kind:a,point:h,dx:u,dz:v,solid:m,cut:d}of N2){const l=(x,z,y,S,M,k,A)=>{const[T,I]=h((z+y)/2,(S+M)/2);x.obox(T,I,u,v,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of m){const y=x===0?x-.02:x,S=d&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,c-.005),a==="face"&&l(t.painted,y,S,-s.overhang,n,c-.005,c+s.height)}if(!d)continue;const{at:i,width:f,stair:r}=d,p=i+f,w=r.tread,b=c/r.risers;e.push(h(i),h(i,w),h(p,w),h(p)),l(t.stucco,i,p,0,w,-.06,b-.004),l(t.stucco,i,p,w,w+.04,b-.006,c-.004),o.horizontal([h(i),h(i,w),h(p,w),h(p)],b);for(const x of[0,w]){const z=x===0?b:c;l(t.painted,i,p,x-.004,x+.052,z-.018,z+.006)}for(const x of[i-n,p])l(t.stucco,x,x+n,n-.002,w,-.06,c-.005),l(t.painted,x,x+n,n,w,c-.005,c+s.height)}return o.horizontal(e,c),lh(t,o),vh(t,o),o}const U2=[0,.2,.7,.7],O2=[.86,.2,1,.9],H2=[0,0,.7,.7];function rr(t,o,e){const{at:n,turn:s=0}=No.furniture.find(i=>i.id===t),c=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=s*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[v,m,d,l]=o;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${v},${m}),vec2(${d/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${c}),.015,.455);`).join(`
`)}
    }
  }`}function ir(t,o){const{at:e,turn:n=0}=No.furniture.find(h=>h.id===t),s=n*Math.PI/180,c=Math.cos(s),a=Math.sin(s);return`{
    vec2 q=mat2(${c},${a},${-a},${c})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function wh(){const{table:t,shade:o,grey:e,fire:n}=h1;return ce({key:"north-patio-stone",surface:r2+`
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
      vec2 g=mat2(${T0.ax},${T0.cx},${T0.az},${T0.cz})*
             (wp.xz-vec2(${T0.ox},${T0.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${E1.map(s=>s.slice(1).map((c,a)=>`{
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
  if(wn.y>.99 && abs(wp.y-${qs.toFixed(3)})<.001 && wp.z>20.) {
    vec2 g = mat2(${T0.ax},${T0.cx},${T0.az},${T0.cz})*
             (wp.xz-vec2(${T0.ox},${T0.oz}));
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
    ${ir("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${ir("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${ir("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Co.toFixed(3)})<.001) {
    float contact=1.;
    ${rr("nw-terrace-table",U2,[[0,-.42]])}
    ${rr("nw-terrace-dining",O2,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${rr("nw-terrace-bistro",H2,[[-.62,0],[.62,0]])}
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
}`})}function xh(t,o,e){const n=t.painted;function s(f){const{at:r,turn:p=0}=No.furniture.find(M=>M.id===f),w=p*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,T,I,G){const P=r[0]+b*M+x*k,E=r[1]-x*M+b*k;if(n.obox(P,E,b,-x,A,T,o+I,o+G),I>0){const q=(j,R)=>[P+(j*b*A+R*x*T)/2,o+I,E+(R*b*T-j*x*A)/2];n.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1))}}function y(M,k,A,T){for(const P of[-1,1]){for(const E of[-1,1])z(M+P*(A/2-.048),k+E*(T/2-.048),.041,.041,0,.728);z(M,k+P*(T/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,T-.112,.667,.725)}const I=8,G=(A-.06)/I;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,T,.725,.755),z(M,k+P*(T/2-.015),A-.06,.03,.725,.755);for(let P=0;P<I;P++)z(M+(P-3.5)*G,k,G-.004,T-.06,.726,.754)}function S(M,k,A,T=!1){const I=(G,P,E,q,j,R)=>T?z(M+P*A,k+G,q,E,j,R):z(M+G,k+P*A,E,q,j,R);for(const G of[-1,1])I(G*.205,-.2,.03,.03,0,.42),I(G*.205,.2,.03,.03,0,.865);I(0,0,.46,.46,.42,.455);for(let G=0;G<5;G++){const P=.485+G*.08;I(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const c=s("nw-terrace-table");c.table(...U2),c.chair(0,-.42,-1);const[a,h]=No.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const u=(f,r,p)=>{const w=f*Math.PI/8;return[a+p*Math.cos(w),o+r,h+p*Math.sin(w)]},v=f=>u(f,f%2?1.17:1.08,f%2?.117:.169),m=f=>u(f,2.2,f%2?.054:.08),d=f=>u(f,2.52,.032);for(let f=0;f<16;f++)e.quad(v(f),v(f+1),u(f+1,1.26,.02),u(f,1.26,.02)),e.quad(v(f),m(f),m(f+1),v(f+1)),e.quad(m(f),d(f),d(f+1),m(f+1));const l=s("nw-terrace-dining");l.table(...O2);for(const f of[-1,1])for(const r of[-.25,.25])l.chair(.86+r,.2+f*.75,f);const i=s("nw-terrace-bistro");i.table(...H2);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const f1=29.04,bc=[1.3,2.2,4.7,5.6,6.5,7.4];function Y2(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(ko.gateway.opening[1]-.022),s=Math.cos(o),c=-t*Math.sin(o);return{a:e-.75*s,c:n-.75*c,da:s,dc:c}}function bh(t,o){if(t<-3.6&&Math.hypot(t+3.6,o-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,s,c,a)=>{const h=Math.max(n-t,0,t-s),u=Math.max(c-o,0,o-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c:s,da:c,dc:a}=Y2(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*c+(o-s)*a));return Math.hypot(t-n-h*c,o-s-h*a)<.216}if(o<0)return e(.13,8.75,-1.33,-1.125);for(const n of bc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function yh(t,o){const e=Math.abs(o);if(t<-.56||t>.25||e<Y0-.326||e>Y0+.53)return!1;const n=(c,a,h,u)=>{const v=Math.max(c-t,0,t-a),m=Math.max(h-e,0,e-u);return v*v+m*m<.2*.2},s=Y0+.3;return o<0?n(-.33,.048,Y0-.126,s+.028)||n(-.36,-.28,Y0-.05,s):n(-.317,.043,Y0-.123,s+.026)||n(-.329,-.317,1.622,s+.026)||n(-.332,.036,Y0-.097,s+.022)||n(-.344,-.332,1.622,s+.022)}const ca=_e(ko.lane.to,[ko.lane.to[0]-ko.lane.from[0],ko.lane.to[1]-ko.lane.from[1]]),X2=.0101,Cs=.742,Mh=(t,o)=>vt(ca,-t+X2*o,o);function zh(t,o){if(Math.abs(t-ca.ox)>2.1||Math.abs(o-ca.oz)>2.1)return!1;const[e,n]=V0(ca,t,o),s=-e+X2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Sh(t){const s=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],c=m=>{const d=m+.175,l=-.544+m,i=[vt(T0,l,1.775-d)];for(let f=0;f<=40;f++){const r=f*Math.PI/40;i.push(vt(T0,-3.6-d*Math.sin(r),1.775-d*Math.cos(r)))}return i.push(vt(T0,l,1.775+d)),i},a=t.painted,h=a.seed;a.seed=3170;const u=s.map(([m])=>c(m));a.horizontal(u[0],s[0][1],!1);const v=(m,d)=>{const[l,i]=u[m][d];return[l,s[m][1],i]};for(let m=0;m<u[0].length;m++){const d=(m+1)%u[0].length;for(let l=1;l<s.length;l++)a.quad(v(l-1,m),v(l-1,d),v(l,d),v(l,m))}a.seed=h,t.coir.horizontal(u[u.length-1],s[s.length-1][1])}function kh(t){const o=(e,n,s,c)=>{const a=c.map(([h,u])=>Mh(h,n*u));n<0&&a.reverse(),e.horizontal(a,s);for(let h=0;h<a.length;h++){const[u,v]=a[h],[m,d]=a[(h+1)%a.length];e.quad([u,-.012,v],[m,-.012,d],[m,s,d],[u,s,v])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,c=n?7.34:1.81,a=Cs,h=.886,u=h-.006,v=t.painted.seed;t.painted.seed=n?2800:2197,o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,c],[a,c]]),t.painted.seed=v,n?o(t.coir,e,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,c],[u,c]]):o(t.coir,e,.138,[[u,u],[s,u],[s,c],[u,c]])}}function Ph(t){const[,o,e]=Ts.find(h=>h.id==="cervantes").pts,n=_e(o,[e[0]-o[0],e[1]-o[1]]),s=(h,u,v,m,d,l,i)=>{const[f,r,p,w]=Be(n,u,v,-d,-m),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(p,l),b(p,i),b(w,i)),h.quad(b(r,l),b(f,l),b(f,i),b(r,i)),h.horizontal([f,r,p,w],i)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Do(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Do(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[c,a]=vt(n,3.45,-1.385);t.coir.obox(c,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ah(t){const o=new be,e=(c,a,h,u,v,m)=>{const[d,l]=vt(ca,-(c+a)/2,(h+u)/2);o.obox(d,l,ca.ax,ca.az,a-c,u-h,v,m)};o.seed=-1,e(.768,1.205,-Cs,Cs,-.006,.0015),o.seed=0,e(.9,1.06,-Cs,Cs,.0015,.003),o.seed=1,e(.9,.914,-Cs,Cs,.003,.006),e(1.046,1.06,-Cs,Cs,.003,.006);for(let c=0;c<=49;c++){const a=(c-24.5)*.03;e(.914,1.046,Math.max(-Cs,a-.008),Math.min(Cs,a+.008),.003,.006)}const n=ce({key:"elena-corner-drain",surface:`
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
}`}),s=new Ae(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Do(t,o,e,n,s,c,a){t.horizontal(Be(o,n,s,c,a),e,!1)}function Ih(t){const{from:o,to:e}=ko.lane,n=_e(o,[e[0]-o[0],e[1]-o[1]]),s=(z,y,S,M,k,A,T)=>{const[I,G]=vt(n,(y+S)/2,(M+k)/2);z.obox(I,G,n.ax,n.az,S-y,k-M,A,T)},c=(z,y,S,[M,k,A,T],[I,G,P,E])=>{s(z,M,k,A,T,y,S),M<I&&Do(z,n,y,M,I,A,T),G<k&&Do(z,n,y,G,k,A,T),A<P&&Do(z,n,y,I,G,A,P),E<T&&Do(z,n,y,I,G,E,T)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),c(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=ko.gardenWindow,v=-1.5-u/2,m=-1.5+u/2,d=a+h;s(t.timberDark,19.675,19.715,v,m,a,d);for(let z=0;z<24;z++){const y=a+z*h/24;s(t.timberDark,19.713,19.73,v+.025,m-.025,y,y+h/24-.007),z>0&&Do(t.timberDark,n,y,19.715,19.73,v+.025,m-.025)}s(t.painted,19.66,19.84,v-.045,m+.045,a-.075,a-.021),Do(t.painted,n,a-.075,19.68,19.84,v-.045,m+.045),c(t.terra,a-.021,a+.005,[19.66,19.855,v-.053,m+.053],[19.66,19.84,v-.045,m+.045]);for(let z=0;z<=6;z++){const y=v+.02+z*(u-.04)/6;s(t.ironG,19.782,19.802,y-.009,y+.009,a,d)}for(const z of[a+.05,d-.055]){s(t.ironG,19.798,19.822,v,m,z,z+.023);for(const y of[v+.02,m-.02])s(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=vt(n,18.55,1.16),i=vt(n,19.55,.819),f=i[0]-l[0],r=i[1]-l[1],p=Math.hypot(f,r);t.painted.obox((l[0]+i[0])/2,(l[1]+i[1])/2,f/p,r/p,p,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(q,j,R)=>{const[D,L]=vt(n,19.952+q,j);return[D,R,L]},k=(q,j,R,D,L,C)=>{s(S,19.952+q,19.952+j,R,D,L,C),Do(S,n,L,19.952+q,19.952+j,R,D)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(q,j,R)=>{for(let D=0;D<j.length;D++){const L=(D+1)%j.length;q.quad(j[D],j[L],R[L],R[D])}},T=new Mn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([q,j])=>new ft(0,j,q))),I=q=>{const j=T.getPoint(q),R=T.getTangent(q),D=(L,C)=>M(L,j.z-C*R.y,j.y+C*R.z);return[D(-.006,-.005),D(.006,-.005),D(.006,.005),D(-.006,.005)]};let G=I(0);S.quad(G[3],G[2],G[1],G[0]);for(let q=1;q<=54;q++){const j=I(q/54);A(S,G,j),G=j}S.quad(G[0],G[1],G[2],G[3]);const P=(q,j,R=0,D=.954)=>[M(R+q,D+q,j),M(R+q,D-q,j),M(R-q,D-q,j),M(R-q,D+q,j)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const q of[-1,1])for(const j of[-1,1])A(S,P(.007,2.069,.062*q,.954+.062*j),P(.007,2.305,.106*q,.954+.106*j));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const E=q=>{const j=([D,L])=>Array.from({length:10},(C,F)=>{const Z=F*Math.PI/5;return M(D*Math.cos(Z),.954-D*Math.sin(Z),L)});let R=j(q[0]);for(const D of q.slice(1)){const L=j(D);A(S,R,L),R=L}S.horizontal(R.map(([D,,L])=>[D,L]),R[0][1])};E([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),E([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+i[0])/2+.15*n.cx,(l[1]+i[1])/2+.15*n.cz,f/p,r/p,p,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),c(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=f1,b=(z,y,S,M,k,A,T)=>s(z,w+y,w+S,M,k,A,T);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Do(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Do(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Do(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Do(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),c(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Do(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Do(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Do(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),c(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Do(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Do(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=vt(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(T,I)=>{const G=S?20:1,P=(E,q)=>{const j=Math.PI*(4*E/G+q/2+.25);return x(y+.013*Math.cos(j),1.608+.013*Math.sin(j),T+(I-T)*E/G)};for(let E=0;E<G;E++)for(let q=0;q<4;q++)t.ironG.quad(P(E,q),P(E+1,q),P(E+1,q+1),P(E,q+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal(Be(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(T,I,G)=>{const P=Math.PI*T/8;return x(y+(.045+I)*Math.cos(P),G,1.59+(.069+I)*Math.sin(P))};for(let T=0;T<16;T++){for(const I of[1.598,1.618]){const G=I===1.618?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,.008,I),A(P,.008,I),A(P,-.008,I),A(G,-.008,I))}for(const I of[-.008,.008]){const G=I<0?T:T+1,P=2*T+1-G;t.ironG.quad(A(G,I,1.618),A(P,I,1.618),A(P,I,1.598),A(G,I,1.598))}}}Sh(t),kh(t),Ph(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Eh(t,o){const e=new be,n=(a,h,u,v,m,d)=>{const[l,i]=vt(o,f1+a,(u+v)/2);e.obox(l,i,o.ax,o.az,h,v-u,m,d)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=f1+a;h>1.404&&Do(e,o,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const v=1.4595+.486*h+.0287*u,m=(l,i,f)=>{const[r,p]=vt(o,f1+a+l*.174,1.859+i);return[r,v+f,p]},d=(l,i,f,r)=>e.quad(m(1,l,i),m(-1,l,i),m(-1,f,r),m(1,f,r));d(0,0,0,.005),d(0,.005,.0025,.0075),d(.0025,.0075,.041,.025),d(.041,.0175,0,0)}}const s=ce({key:"elena-grille-shutter",surface:`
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
}`}),c=new Ae(e.build(),s);c.name="elena-grille-shutter",c.castShadow=c.receiveShadow=!0,t.add(c)}function Th(t,o){const{from:e,to:n}=ko.lane,s=_e(e,[n[0]-e[0],n[1]-e[1]]);Eh(t,s),Ah(t);const c=(y,S,M)=>{const[k,A]=vt(s,y,S);return new ft(k,M,A)},a=Kt(2461),h=new be,u=[],v=[],m=new ft(0,1,0),d=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),T=new ft(-s.cx,0,-s.cz).cross(A).normalize(),I=A.clone().cross(T),G=(q,j,R)=>{const D=R*Math.PI/3;return q.clone().addScaledVector(T,j*Math.cos(D)).addScaledVector(I,j*Math.sin(D)).toArray()},P=y.clone().addScaledVector(A,-M*.55),E=S.clone().addScaledVector(A,k*.55);for(let q=0;q<6;q++)h.quad(G(P,M,q),G(P,M,q+1),G(E,k,q+1),G(E,k,q))},l=(y,S,M=!1)=>{d(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),T=k*2.4+a()*.5,I=new ft(Math.cos(T),a()-(M?.87:.53),Math.sin(T)).normalize(),G=new un().setFromUnitVectors(m,I);G.multiply(new un().setFromAxisAngle(m,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new go().compose(A,G,new ft(P,P,P))),v.push((M?new A0(.046,.064,.031):new A0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},i=(y,S,M)=>{const k=new Mn(y),A=6*(y.length-1),T=k.getPoints(A),I=new ft(-s.cx,0,-s.cz),G=T.map((P,E)=>{const q=k.getTangent(E/A),j=I.clone().cross(q).normalize(),R=q.clone().cross(j),D=ae.lerp(S,M,E/A)*(1+.06*Math.cos(1.2*E));return Array.from({length:10},(L,C)=>{const F=C*Math.PI/5+.016*E,Z=D*(1+.09*Math.cos(3*F+.13*E));return P.clone().addScaledVector(j,Z*Math.cos(F)).addScaledVector(R,Z*Math.sin(F)).toArray()})});for(let P=1;P<G.length;P++){const E=G[P-1],q=G[P];for(let j=0;j<10;j++)h.quad(E[j],E[(j+1)%10],q[(j+1)%10],q[j])}for(const P of[0,A]){const E=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),q=h.vertex(T[P].toArray(),E,0,0),j=G[P].map(R=>h.vertex(R,E,R[0],R[2]));for(let R=0;R<10;R++){const D=(R+1)%10;h.tri(q,j[P?R:D],j[P?D:R])}}return T},f=c(28.264,1.861,.961),r=i([c(28.205,1.83,-.012),c(28.173,1.865,.445),c(28.249,1.84,.755),f,c(28.398,1.84,1.176),c(28.47,1.79,1.36),c(28.46,1.81,1.58),c(28.41,1.84,1.74),c(28.34,1.87,1.88)],.064,.026),p=[i([f,c(28.168,1.86,1.034),c(28.13,1.87,1.163),c(27.96,1.85,1.22),c(27.648,1.82,1.407)],.044,.019),i([r[24],c(28.413,1.78,1.239),c(28.352,1.73,1.368)],.022,.006),i([r[48],c(28.23,1.86,1.93),c(28.028,1.85,2.04),c(27.94,1.82,2.18),c(27.71,1.81,2.42)],.029,.012),i([r[43],c(28.43,1.78,1.96),c(28.39,1.76,2.11),c(28.32,1.79,2.32)],.019,.005),i([r[17],c(28.253,1.78,1.04),c(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=V0(s,M.x,M.z);l(y,c(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of p)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new ft((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new ft(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=c(S,M,.15),A=c(S,M,.35+a()*.09);d(k,A,.016,.011);for(let T=0;T<11;T++){const I=T*2.4+a()*.3,G=c(S+.105*Math.cos(I),M+.15*Math.sin(I),.43+a()*.21);l(k.clone().lerp(A,.35+.065*T),G)}}for(const y of[r[13],r[16],r[36],r[47],p[0][16],p[0][21],p[0][24],p[1][12],p[2][14],p[2][22],p[3][14],p[4][10]])for(const S of[-.085,.093])w(y,new ft(.17*(a()-.5),.24*a()-.113,S));const b=new Fo;b.setAttribute("position",new Ze([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Ze([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Or(b,o.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,v[S])});const z=new Ae(h.build(),I1(new A0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const qh=new Set(jn.map(t=>t.id)),_h=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),ee=(t,o,e)=>[t,o,e],ie=(t,o,e)=>new ft(t,o,e);function Gh(){const t=ce({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function _s(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ls(t,o){return ts(t)>0===o?t:[...t].reverse()}function Dh(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],c=t[(e+2)%t.length],a=(s[0]-n[0])*(c[1]-s[1])-(s[1]-n[1])*(c[0]-s[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Us(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,St(e,n));return Number.isFinite(o)?o:-1}function jt(t,o,e,n,s,c,a,h,u,v=h){if(c<=1e-4||a<=1e-4||u<=h)return;const m=-s,d=n,l=c*.5,i=a*.5,f=(y,S)=>[o+n*y+m*S,e+s*y+d*S],r=f(-l,-i),p=f(l,-i),w=f(l,i),b=f(-l,i),x=h-v,z=(y,S)=>t.quad(ee(y[0],h,y[1]),ee(S[0],h,S[1]),ee(S[0],u,S[1]),ee(y[0],u,y[1]),0,x);z(p,r),z(w,p),z(b,w),z(r,b),t.quad(ee(r[0],u,r[1]),ee(b[0],u,b[1]),ee(w[0],u,w[1]),ee(p[0],u,p[1])),t.quad(ee(p[0],h,p[1]),ee(w[0],h,w[1]),ee(b[0],h,b[1]),ee(r[0],h,r[1]))}function $e(t,o,e,n,s,c,a=s,h=c,u=Math.min(s,a),v=t,m=t){const d=e[0]-o[0],l=e[1]-o[1],i=Math.hypot(d,l);if(i<.01||c<=s||h<=a)return;const f=d/i,p=-(l/i)*n*.5,w=f*n*.5,b=[o[0]-p,o[1]-w],x=[o[0]+p,o[1]+w],z=[e[0]-p,e[1]-w],y=[e[0]+p,e[1]+w],S=s-u,M=a-u;v.quadUV(ee(z[0],a,z[1]),ee(b[0],s,b[1]),ee(b[0],c,b[1]),ee(z[0],h,z[1]),[0,M],[i,S],[i,c-u],[0,h-u]),m.quadUV(ee(x[0],s,x[1]),ee(y[0],a,y[1]),ee(y[0],h,y[1]),ee(x[0],c,x[1]),[0,S],[i,M],[i,h-u],[0,c-u]),t.quadUV(ee(b[0],s,b[1]),ee(x[0],s,x[1]),ee(x[0],c,x[1]),ee(b[0],c,b[1]),[0,S],[n,S],[n,c-u],[0,c-u]),t.quadUV(ee(y[0],a,y[1]),ee(z[0],a,z[1]),ee(z[0],h,z[1]),ee(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(ee(b[0],c,b[1]),ee(x[0],c,x[1]),ee(y[0],h,y[1]),ee(z[0],h,z[1])),t.quad(ee(z[0],a,z[1]),ee(y[0],a,y[1]),ee(x[0],s,x[1]),ee(b[0],s,b[1]))}function so(t,o,e,n,s,c=s,a=.08){const h=e[0]-o[0],u=e[1]-o[1],v=Math.hypot(h,u);if(v<.01)return;const m=h/v,d=u/v,l=-d,i=m,f=.02,r=[o[0]-m*f,o[1]-d*f],p=[e[0]+m*f,e[1]+d*f],w=n*.5,b=n*.34,x=a*.42;Ha(t,[[ee(r[0]-l*w,s,r[1]-i*w),ee(r[0]-l*w,s+x,r[1]-i*w),ee(r[0]+l*w,s+x,r[1]+i*w),ee(r[0]+l*w,s,r[1]+i*w)],[ee(p[0]-l*w,c,p[1]-i*w),ee(p[0]-l*w,c+x,p[1]-i*w),ee(p[0]+l*w,c+x,p[1]+i*w),ee(p[0]+l*w,c,p[1]+i*w)]]),Ha(t,[[ee(r[0]-l*w,s+x,r[1]-i*w),ee(r[0]-l*b,s+a,r[1]-i*b),ee(r[0]+l*b,s+a,r[1]+i*b),ee(r[0]+l*w,s+x,r[1]+i*w)],[ee(p[0]-l*w,c+x,p[1]-i*w),ee(p[0]-l*b,c+a,p[1]-i*b),ee(p[0]+l*b,c+a,p[1]+i*b),ee(p[0]+l*w,c+x,p[1]+i*w)]])}function es(t,o,e,n,s,c=[],a=n){const h=_s(e),u=ts(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const v=u>0?h:[...h].reverse(),m=c.map(_s).filter(i=>i.length>=3&&Math.abs(ts(i))>.05).map(i=>ts(i)<0?i:[...i].reverse());o.horizontal(v,s,!0,void 0,m),t.horizontal(v,n,!1,void 0,m);const d=n-a,l=(i,f)=>{const p=ts(i)>0===f?i:[...i].reverse();for(let w=0;w<p.length;w++){const b=p[w],x=p[(w+1)%p.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(ee(x[0],n,x[1]),ee(b[0],n,b[1]),ee(b[0],s,b[1]),ee(x[0],s,x[1]),0,d)}};l(v,!0);for(const i of m)l(i,!1)}function Wh(t,o,e,n,s=[]){const c=_s(e);if(c.length<3||Math.abs(ts(c))<.25)return;const a=Ls(c,!0),h=s.map(_s).filter(u=>u.length>=3&&Math.abs(ts(u))>.1).map(u=>Ls(u,!1));for(let u=0;u<a.length;u++){const v=a[u],m=a[(u+1)%a.length],d=m[0]-v[0],l=m[1]-v[1],i=Math.hypot(d,l);if(i<.1)continue;const f=l/i,r=-d/i,p=(v[0]+m[0])*.5+f*.06,w=(v[1]+m[1])*.5+r*.06;jt(o,p,w,d/i,l/i,i+.16,.24,n-.06,n+.14)}if(h.length===0&&Dh(a)){const[u,v]=la(a),m=n+.12,d=n+.72,l=a.map(([f,r])=>[yt(f,u,.34),yt(r,v,.34)]),i=a.map(([f,r])=>{const p=f-u,w=r-v,b=Math.hypot(p,w)||1;return[f+p/b*.14,r+w/b*.14]});for(let f=0;f<a.length;f++){const r=(f+1)%a.length;t.quad(ee(i[r][0],m,i[r][1]),ee(i[f][0],m,i[f][1]),ee(l[f][0],d,l[f][1]),ee(l[r][0],d,l[r][1]))}t.horizontal(l,d,!0)}else es(t,t,a,n+.02,n+.24,h)}function Gi(t,o,e,n,s,c,a,h,u,v,m,d=!0){const l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);jt(l,e+a*.02,n+h*.02,s,c,v,.04,u+.04,u+m-.04),jt(i,e+a*.032,n+h*.032,s,c,v+.06,.05,u,u+.05),jt(i,e+a*.032,n+h*.032,s,c,v+.06,.05,u+m-.05,u+m);for(const r of[-.5,0,.5])jt(i,e+s*(r*v)+a*.035,n+c*(r*v)+h*.035,s,c,.045,.05,u+.04,u+m-.04);if(jt(f,e+a*.055,n+h*.055,s,c,v+.14,.11,u-.05,u+.01),d){const r=v*.44;for(const p of[-1,1]){const w=p*(v*.5+r*.5+.03);jt(i,e+s*w+a*.04,n+c*w+h*.04,s,c,r,.04,u+.02,u+m-.02)}}}function ra(t,o,e,n,s,c,a,h,u,v,m,d,l=.035){jt(e(t),n+h*(l*.5),s+u*(l*.5),c,a,m+.05,l,v-d*.5-.025,v+d*.5+.025),jt(e(o),n+h*(l+.012),s+u*(l+.012),c,a,m,.024,v-d*.5,v+d*.5)}function zo(t,o,e,n,s,c,a=s,h=c){const u=e[0]-o[0],v=e[1]-o[1],m=Math.hypot(u,v);if(m<.16)return;const d=c-.08,l=h-.08;if(d<=s+.05||l<=a+.05)return;const i=Math.min(.06,m*.15),f=u/m,r=v/m,p=[o[0]+f*i,o[1]+r*i],w=[e[0]-f*i,e[1]-r*i],b=Math.max(.02,n-.22);$e(t,p,w,b,s,d,a,l)}function Di(t,o){const e=_s(t),n=Math.abs(ts(e));if(e.length<3||n<1)return null;const s=Ls(e,!0),c=s.length,a=[];for(let u=0;u<c;u++){const v=s[(u-1+c)%c],m=s[u],d=s[(u+1)%c],l=m[0]-v[0],i=m[1]-v[1],f=Math.hypot(l,i),r=d[0]-m[0],p=d[1]-m[1],w=Math.hypot(r,p);if(f<1e-4||w<1e-4)return null;const b=-i/f,x=l/f,z=-p/w,y=r/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([m[0]+b*o,m[1]+x*o]);else{const A=S/k,T=M/k,I=A*b+T*x,G=So(o/Math.max(.35,I),o*.5,o*2.4);a.push([m[0]+A*G,m[1]+T*G])}}if(ts(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!io(u[0],u[1],s))return null;return a}function ia(t,o,e,n,s=.14){const c=n-.08;if(c<=e+.1)return;const a=Di(o,s)??Di(o,s*.65);if(a){es(t,t,a,e,c);return}const h=Ls(_s(o),!0);for(let u=0;u<h.length;u++){const v=h[u],m=h[(u+1)%h.length],d=m[0]-v[0],l=m[1]-v[1],i=Math.hypot(d,l);if(i<.6)continue;const f=-l/i,r=d/i,p=d/i,w=l/i,b=[v[0]+p*.2+f*s,v[1]+w*.2+r*s],x=[m[0]-p*.2+f*s,m[1]-w*.2+r*s];io((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&$e(t,b,x,.04,e,c)}}function jh(t,o,e,n,s,c,a,h){const u=Math.hypot(n,s)||1,v=n/u,d=s/u,l=-v,i=a*.5,f=h*.5,r=ee(o-d*i,c-f,e-l*i),p=ee(o+d*i,c-f,e+l*i),w=ee(o+d*i,c+f,e+l*i),b=ee(o-d*i,c+f,e-l*i);t.quadUV(r,p,w,b,[0,0],[1,0],[1,1],[0,1])}function yn(t,o,e,n,s,c,a,h,u,v,m=.024,d,l=.025){const i=Math.hypot(c,a)||1,f=c/i,r=a/i,p=r,w=-f;if(d){const b=Math.max(.014,m-.004);jt(o(d),n+f*(b*.5+.002),s+r*(b*.5+.002),p,w,u+l*2,b,h-v*.5-l,h+v*.5+l)}jh(o(t.sign(e)),n+f*m,s+r*m,f,r,h,u,v)}function Lh(t,o,e,n,s,c,a){const h=Math.hypot(s,c)||1,u=s/h,v=c/h,m=-v,d=u,l=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const r of[-.72,.72]){const p=e+m*r,w=n+d*r;jt(l,p+u*.2,w+v*.2,m,d,.055,.06,a-.06,a+.44),jt(l,p-u*.22,w-v*.22,m,d,.055,.06,a-.06,a+.44),jt(l,p-u*.01,w-v*.01,m,d,.05,.48,a+.41,a+.46),jt(l,p+u*.02,w+v*.02,m,d,.045,.42,a+.61,a+.65),jt(l,p+u*.2,w+v*.2,m,d,.045,.045,a+.44,a+.63),a0(l,ie(p-u*.22,a+.42,w-v*.22),ie(p-u*.31,a+.86,w-v*.31),.022,.018,6)}jt(l,e,n,m,d,f-.16,.04,a+.38,a+.42);for(const r of[.18,.06,-.06,-.18])jt(i,e+u*r,n+v*r,m,d,f,.085,a+.44,a+.475);for(const[r,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])jt(i,e+u*r,n+v*r,m,d,f,.045,a+p-.04,a+p+.04)}function Wi(t,o,e,n,s,c,a=1.36,h=1.02,u=1.32){const v=o(t.greyBin),m=o(t.base.ironBlack),d=o(t.base.steel),l=St(e,n),i=-c,f=s,r=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+s*b+i*x,y=n+c*b+f*x;jt(m,z,y,s,c,.18,.08,l-.01,l+r*2)}const p=l+r*1.8,w=l+u-.14;jt(v,e,n,s,c,a,h,p,w,l),jt(v,e,n,s,c,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])jt(v,e+s*b,n+c*b,s,c,.06,h+.05,p+.08,w-.08,l);jt(m,e,n,s,c,a+.04,h+.04,w+.02,w+.12),jt(m,e,n,s,c,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])jt(d,e+s*(b*(a*.5+.05)),n+c*(b*(a*.5+.05)),s,c,.08,.08,w-.24,w-.16)}function Rh(t,o,e,n,s,c,a,h,u,v,m){const d=o(t.plaster),l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),r=v*.5,p=u+m-r,w=10;for(let x=0;x<w;x++){const z=-r+v*x/w,y=-r+v*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,r*r-S*S)),k=y-z+.004;jt(l,e+s*S+a*.02,n+c*S+h*.02,s,c,k,.04,u+.03,p+M);const A=r+.07,T=Math.sqrt(Math.max(0,A*A-S*S));jt(d,e+s*S+a*.04,n+c*S+h*.04,s,c,k+.01,.06,p+M,p+T)}jt(d,e+a*.06,n+h*.06,s,c,v+.2,.12,u-.07,u+.02);for(const x of[-1,1])jt(i,e+s*(x*(r+.02))+a*.03,n+c*(x*(r+.02))+h*.03,s,c,.05,.05,u,p);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*r,y=p+Math.sqrt(Math.max(0,r*r-z*z))-.02;a0(f,ie(e+s*z+a*b,u+.01,n+c*z+h*b),ie(e+s*z+a*b,y,n+c*z+h*b),.012,.012,6)}for(const x of[u+.35,p])a0(f,ie(e-s*r+a*b,x,n-c*r+h*b),ie(e+s*r+a*b,x,n+c*r+h*b),.012,.012,6)}function Pa(t,o,e,n,s,c,a,h,u,v,m,d=.22){const l=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),r=o(t.base.timberDark),p=v*.5,w=Math.min(p,m*d),b=u+m-w,x=10;for(let z=0;z<x;z++){const y=-p+v*z/x,S=-p+v*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/p,T=b+w*Math.sqrt(Math.max(0,1-A*A));jt(f,e+s*M+a*.018,n+c*M+h*.018,s,c,k,.036,u+.02,T),jt(i,e+s*M+a*.032,n+c*M+h*.032,s,c,k,.022,u+.05,T-.03);const I=p+.08,G=M/I,P=b+(w+.08)*Math.sqrt(Math.max(0,1-G*G));jt(l,e+s*M+a*.048,n+c*M+h*.048,s,c,k+.012,.08,T,P)}for(const z of[-1,1])jt(l,e+s*(z*(p+.045))+a*.042,n+c*(z*(p+.045))+h*.042,s,c,.09,.075,u,b+.02),jt(r,e+s*(z*(p-.02))+a*.038,n+c*(z*(p-.02))+h*.038,s,c,.036,.035,u+.03,b);jt(r,e+a*.04,n+h*.04,s,c,.036,.035,u+.03,u+m-.04),jt(l,e+a*.06,n+h*.06,s,c,v+.2,.12,u-.055,u+.015),jt(f,e+a*.04,n+h*.04,s,c,v+.14,.04,u-.075,u-.055)}function Ch(t,o,e){const n=o(t.plaster),s=o(t.base.ironBlack),c=o(t.base.steel),[a,h]=os.wall.points,u=bs(os.wall.top),v=.26,m=Math.max(1,Math.round(h2/12));for(let r=0;r<m;r++){const p=r/m,w=(r+1)/m,b=[yt(a[0],h[0],p),yt(a[1],h[1],p)],x=[yt(a[0],h[0],w),yt(a[1],h[1],w)],z=St(b[0],b[1]),y=St(x[0],x[1]),S=Math.min(z,y);$e(e,b,x,v,z-.3,u,y-.3,u,S),so(e,b,x,v+.08,u,u,.09),zo(n,b,x,v,z-.3,u,y-.3,u)}const d=vs.ax,l=vs.az,i=-vs.cx,f=-vs.cz;for(const r of[-2.5,-3.25,-4,-4.75,-5.5]){const[p,w]=vo(r,v*.5),x=St(p,w)+.16,z=.24;jt(e,p+i*.01,w+f*.01,d,l,z+.07,.03,x-.035,x+z+.035),jt(s,p+i*.022,w+f*.022,d,l,z,.024,x,x+z);for(const y of[.33,.67])jt(c,p+i*.034,w+f*.034,d,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function Fh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=os.gatehouse.ring,[a,h]=la(c),u=St(a,h),v=Us(c),m=u+os.gatehouse.height;es(e,e,c,v-.3,m,[],u),ia(n,c,v-.3,m,.14);const d=Ls(_s(c),!0);for(let l=0;l<d.length;l++){const i=d[l],f=d[(l+1)%d.length],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=p/w,x=-r/w;jt(s,(i[0]+f[0])*.5+b*.05,(i[1]+f[1])*.5+x*.05,r/w,p/w,w+.16,.16,m-.14,m-.03),so(e,i,f,.3,m,m,.1)}for(const l of xs.windows){const i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=yt(i[0],f[0],l.along),M=yt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),Rh(t,o,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=xs.plaque,i=c[l.face[0]],f=c[l.face[1]],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p),b=r/w,x=p/w;let z=p/w,y=-r/w;const S=yt(i[0],f[0],l.along),M=yt(i[1],f[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),ra(t.base.ceramicWhite,t.base.ceramicBlue,o,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of xs.wings){const i=l.from,f=l.to,r=St(i[0],i[1]),p=St(f[0],f[1]);$e(e,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1],Math.min(r,p)),so(e,i,f,l.thickness+.06,r+l.heights[0],p+l.heights[1],.07),zo(n,i,f,l.thickness,r-.3,r+l.heights[0],p-.3,p+l.heights[1])}{const[l,i]=xs.plinth.at,[f,r]=xs.plinth.face,p=Math.hypot(f,r)||1,w=f/p,b=r/p,x=-b,z=w,y=St(l,i),S=xs.plinth.width,M=xs.plinth.height,k=xs.plinth.depth;jt(e,l,i,x,z,S,k,y-.3,y+M,y),jt(n,l,i,x,z,S-.16,k-.16,y-.3,y+M-.06,y),jt(e,l,i,x,z,S+.08,k+.08,y+M,y+M+.06,y),yn(t,o,"picasso",l+w*(k*.5),i+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=xs.pillar,[i,f]=[-111.8,-64.1],[r,p]=l.face,w=Math.hypot(r,p)||1,b=r/w,x=p/w,z=-x,y=b,S=St(i,f)+.22,M=.38,k=1.55;jt(n,i,f,z,y,M,M,S-.5,S+k,S),jt(n,i,f,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=i+b*(M*.5),T=f+x*(M*.5);ra(t.base.ironBlack,t.base.ceramicWhite,o,A,T,z,y,b,x,S+k*.68,M*.72,.22,.018),ra(t.base.ceramicWhite,t.disabledBlue,o,A,T,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<l.length;G++){const P=l[G],E=l[G+1],q=St(P[0],P[1]),j=St(E[0],E[1]),R=q+2.05,D=j+2.05;$e(e,P,E,.26,q-.35,R,j-.35,D,Math.min(q,j)),so(e,P,E,.32,R,D,.07),zo(n,P,E,.26,q-.35,R,j-.35,D)}const i=xs.juanGrisMouth,[f,r]=i.plaque.face,p=-r,w=f,[b,x]=i.plaque.at,z=St(b,x);yn(t,o,"juangris",b+f*.13,x+r*.13,f,r,z+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=i.planter.at,M=St(y,S);jt(e,y,S,p,w,i.planter.width,i.planter.depth,M-.25,M+i.planter.height,M),jt(o(t.base.soil),y,S,p,w,i.planter.width-.14,i.planter.depth-.14,M+i.planter.height-.04,M+i.planter.height+.02);const[k,A]=i.cctv.at,T=St(k,A),I=o(t.base.steel);a0(I,ie(k,T-.2,A),ie(k,T+i.cctv.poleHeight+.6,A),.025,.022,8),jt(o(t.base.painted),k+f*.1,A+r*.1,p,w,.14,.16,T+i.cctv.poleHeight+.48,T+i.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],r=.918,p=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(at,wt)=>[f[0]+r*at+w*wt,f[1]+p*at+b*wt],S=y(4,4.4),M=y(30.5,4.4),k=St(S[0],S[1]),A=St(M[0],M[1]);$e(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),so(e,S,M,.32,k+1.25,A+1.25,.06),zo(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const T=y(17.5,11.05),I=St(T[0],T[1]),G=24,P=8.5,E=7.4;jt(e,T[0],T[1],r,p,G,P,I-1,I+E,I),jt(n,T[0],T[1],r,p,G-.32,P-.32,I-1,I+E-.1,I);const q=y(17.5-G*.5,6.8),j=y(17.5+G*.5,6.8),R=y(17.5-G*.5,15.3),D=y(17.5+G*.5,15.3),L=I+E+.42;for(const[at,wt]of[[q,j],[j,D],[D,R],[R,q]])$e(e,at,wt,.3,I+E-.05,L),so(e,at,wt,.38,L,L,.07);const C=y(25.2,11.4),F=E+1.35;jt(e,C[0],C[1],r,p,7.2,7.6,I+E-.2,I+F,I),jt(e,C[0],C[1],r,p,7.46,7.86,I+F,I+F+.08,I);const Z=y(22.6,6.8),et=St(Z[0],Z[1]);jt(l,Z[0]+x*.03,Z[1]+z*.03,r,p,2.35,.08,et-.05,et+2.55),jt(e,Z[0]+x*.08,Z[1]+z*.08,r,p,2.65,.14,et+2.55,et+2.75),jt(l,Z[0]+x*.03,Z[1]+z*.03,r,p,1.85,.08,et+3.45,et+5.75),jt(i,Z[0]+x*.05,Z[1]+z*.05,r,p,1.68,.04,et+3.5,et+5.68),jt(e,Z[0]+x*.34,Z[1]+z*.34,r,p,2.25,.68,et+3.28,et+3.45);const X=[Z[0]-r*1.05+x*.62,Z[1]-p*1.05+z*.62],rt=[Z[0]+r*1.05+x*.62,Z[1]+p*1.05+z*.62];a0(l,ie(X[0],et+4.42,X[1]),ie(rt[0],et+4.42,rt[1]),.022,.022,6);for(let at=0;at<=6;at++){const wt=at/6,_t=yt(X[0],rt[0],wt),Bt=yt(X[1],rt[1],wt);a0(l,ie(_t,et+3.45,Bt),ie(_t,et+4.42,Bt),.012,.012,5)}for(const at of[10.5,16.5]){const wt=y(at,6.8);Pa(t,o,wt[0],wt[1],r,p,x,z,I+4.15,1.25,1.35,.16)}}}function Nh(t,o,e){const n=o(t.plaster),s=o(t.binDado),c=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),u=o(t.base.ironBlack),v=o(t.base.steel),m=o(t.base.lifeRing),d=o(t.base.glass),l=o(t.base.painted),i=yo.binYard,f=i.front[0],r=i.front[1],p=i.northEnd[1],w=i.southEnd[1],b=i.roadFace[0],x=i.roadFace[1],z=St((f[0]+r[0])*.5,(f[1]+r[1])*.5),y=z+2.65,S=i.thickness;es(c,c,[f,r,p,b,x],z-.3,z+.02,[],z);{const[A,T]=vo(-11,-1.6),[I,G]=vo(-3,-1.6);$e(u,[A,T],[I,G],.12,z-.02,z+.03)}const k=(A,T,I)=>{const G=Math.hypot(T[0]-A[0],T[1]-A[1])||1;return[A[0]+(T[0]-A[0])*I/G,A[1]+(T[1]-A[1])*I/G]};{const A=Math.hypot(r[0]-f[0],r[1]-f[1]),T=(r[0]-f[0])/A,I=(r[1]-f[1])/A,G=I,P=-T,E=i.doorway.at-i.doorway.width*.5,q=i.doorway.at+i.doorway.width*.5,j=z+i.doorway.height,R=k(f,r,E),D=k(f,r,q);$e(e,f,R,S,z-.3,y,z-.3,y,z,e,s),$e(e,D,r,S,z-.3,y,z-.3,y,z,e,s),$e(e,R,D,S,j,y,j,y,z,e,s),so(e,f,r,S+.06,y,y,.07),zo(n,f,R,S,z-.3,y),zo(n,D,r,S,z-.3,y),zo(n,R,D,S,j,y);const L=k(f,r,i.doorway.at);jt(u,L[0],L[1],T,I,i.doorway.width,.08,z-.05,j);for(const F of[-1,1]){const Z=F*(i.doorway.width*.25);jt(a,L[0]+T*Z+G*.03,L[1]+I*Z+P*.03,T,I,i.doorway.width*.48,.05,z+.02,j-.02),jt(v,L[0]+T*(F*.08)+G*.065,L[1]+I*(F*.08)+P*.065,T,I,.025,.035,z+.95,z+1.15)}const C=(F,Z)=>{const[et,X]=k(f,r,F);return[et+G*(S*.5),X+P*(S*.5),z+Z]};{const[F,Z,et]=C(5.5,1.93);yn(t,o,"rubbish",F,Z,G,P,et,.72,.92,.026,t.base.steel,.018)}{const[F,Z,et]=C(7.6,1.69);yn(t,o,"moto-p",F,Z,G,P,et,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,Z,et]=C(8.9,1.28);jt(m,F+G*.09,Z+P*.09,T,I,.37,.18,et-.38,et+.38),jt(d,F+G*.185,Z+P*.185,T,I,.16,.02,et+.04,et+.24);const[X,rt,at]=C(8.95,2.06);yn(t,o,"extintor",X,rt,G,P,at,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[Z,et]=k(f,r,F),X=St(Z,et),rt=.76,at=.16,wt=Z+G*(S*.5),_t=et+P*(S*.5);jt(u,wt+G*.009,_t+P*.009,T,I,rt,.02,X+.005,X+at),jt(e,wt+G*.02,_t+P*.02,T,I,rt+.16,.032,X+at,X+at+.04);for(const Bt of[-1,1])jt(e,wt+T*(Bt*(rt*.5+.045))+G*.02,_t+I*(Bt*(rt*.5+.045))+P*.02,T,I,.09,.032,X-.02,X+at+.04)}{const[F,Z,et]=C(3.24,1.97);jt(l,F+G*.06,Z+P*.06,T,I,.3,.12,et-.23,et+.23),jt(m,F+G*.115,Z+P*.115,T,I,.2,.02,et-.15,et+.15)}{const[F,Z]=k(f,r,9.1);jt(e,F+G*(S*.5+.25),Z+P*(S*.5+.25),T,I,1,.5,z-.25,z+.45,z),jt(o(t.base.soil),F+G*(S*.5+.25),Z+P*(S*.5+.25),T,I,.86,.36,z+.41,z+.46)}}{const A=Math.min(St(r[0],r[1]),St(p[0],p[1]));$e(e,r,p,S,A-.3,y,A-.3,y,z,e,s),so(e,r,p,S+.06,y,y,.07),zo(n,r,p,S,A-.3,y)}{const A=St(f[0],f[1]),T=St(w[0],w[1]);$e(e,f,w,S,A-.3,y,T-.3,y,z,s,e),so(e,f,w,S+.06,y,y,.07),zo(n,f,w,S,A-.3,y,T-.3,y)}{const A=b[0]-p[0],T=b[1]-p[1],I=Math.hypot(A,T),G=A/I,P=T/I,E=-P,q=G,j=[p[0]+E*.16,p[1]+q*.16],R=[b[0]+E*.16,b[1]+q*.16];$e(s,j,R,.06,z-.05,Math.min(y,bs(os.wall.top)),z-.05,Math.min(y,bs(os.wall.top)),z,s,s);const[D,L]=vo(-.75,-.2);ra(t.base.ironBlack,t.base.ceramicWhite,o,D,L,G,P,E,q,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),T=(x[0]-b[0])/A,I=(x[1]-b[1])/A,G=I,P=-T,E=Math.min(St(b[0],b[1]),St(x[0],x[1])),q=i.streetDoor,j=Math.max(.02,q.at-q.width*.5),R=Math.min(A-.02,q.at+q.width*.5),D=k(b,x,j),L=k(b,x,R),C=E+q.height;j>.05&&($e(e,b,D,S,E-.3,y,E-.3,y,z,e,s),zo(n,b,D,S,E-.3,y)),A-R>.05&&($e(e,L,x,S,E-.3,y,E-.3,y,z,e,s),zo(n,L,x,S,E-.3,y)),$e(e,D,L,S,C,y,C,y,z,e,s),so(e,b,x,S+.06,y,y,.07),zo(n,D,L,S,C,y);const F=k(b,x,q.at);jt(u,F[0],F[1],T,I,q.width,.08,E-.05,C),jt(a,F[0]+G*(S*.5+.04),F[1]+P*(S*.5+.04),T,I,q.width+.1,.06,E+.02,C+.02);for(let rt=-3;rt<=3;rt++){const at=rt*(q.width/7);jt(h,F[0]+T*at+G*(S*.5+.075),F[1]+I*at+P*(S*.5+.075),T,I,.03,.018,E+.04,C)}const Z=[b[0]-T*1.65+G*(S*.5+.09),b[1]-I*1.65+P*(S*.5+.09)],et=[x[0]-T*.35+G*(S*.5+.09),x[1]-I*.35+P*(S*.5+.09)];$e(u,Z,et,.14,C+.02,C+.14);for(const rt of[-.52,.52])jt(v,F[0]+T*rt+G*(S*.5+.08),F[1]+I*rt+P*(S*.5+.08),T,I,.09,.08,C-.04,C+.09);const X=k(b,x,1.9);jt(l,X[0]+G*(S*.5+.04),X[1]+P*(S*.5+.04),T,I,.14,.08,E+1.15,E+1.38),jt(u,X[0]+G*(S*.5+.07),X[1]+P*(S*.5+.07),T,I,.16,.14,E+2.38,E+2.52)}{const A=f,T=[-41.6,30.35],I=St(A[0],A[1]),G=St(T[0],T[1]),P=2.05,E=1.55;$e(e,A,T,.24,I-.3,I+P,G-.3,G+E,Math.min(I,G)),so(e,A,T,.3,I+P,G+E,.07),zo(n,A,T,.24,I-.3,I+P,G-.3,G+E);const q=T[0]-A[0],j=T[1]-A[1],R=Math.hypot(q,j),D=q/R,L=j/R,C=-L,F=D,Z=o(t.base.pot),et=o(t.base.soil),X=o(t.leaf);X.seed=.65;for(let rt=0;rt<5;rt++){const at=.14+rt*.18,wt=yt(A[0],T[0],at)+C*.2,_t=yt(A[1],T[1],at)+F*.2,Lt=St(wt,_t)+1.05+rt%2*.26;jt(Z,wt,_t,D,L,.2,.16,Lt-.16,Lt-.04),jt(Z,wt,_t,D,L,.26,.2,Lt-.04,Lt+.06),jt(et,wt,_t,D,L,.21,.15,Lt+.04,Lt+.08),jt(X,wt+C*.02,_t+F*.02,D,L,.24,.18,Lt+.07,Lt+.24)}}}function Bh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),u=o(t.greyBin),v=o(t.base.steel),m=o(t.base.timberDark),d=o(t.base.timberBench),l=o(t.base.painted),i=yo.recess.points,f=bs(yo.recess.top);for(let r=0;r+1<i.length;r++){const p=i[r],w=i[r+1],b=St(p[0],p[1]),x=St(w[0],w[1]);$e(e,p,w,yo.recess.thickness,b-.3,f,x-.3,f,Math.min(b,x)),so(e,p,w,yo.recess.thickness+.06,f,f,.07),zo(n,p,w,yo.recess.thickness,b-.3,f,x-.3,f)}{const r=i[0],p=i[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[r[0]+z*.65+S*.34,r[1]+y*.65+M*.34],A=[p[0]-z*.75+S*.34,p[1]-y*.75+M*.34],T=St(k[0],k[1])+.12,I=St(A[0],A[1])+.12,G=.44;$e(e,k,A,.42,T-.3,T+G,I-.3,I+G,Math.min(T,I)),so(e,k,A,.5,T+G,I+G,.07),zo(n,k,A,.42,T-.3,T+G,I-.3,I+G);for(const P of[.16,.22]){const E=r[0]+z*.155+S*P,q=r[1]+y*.155+M*P;a0(l,ie(E,T-.1,q),ie(E,f-.04,q),.02,.02,8)}}{const r=yo.buildings[0],p=r.ring,w=bs(r.top),b=Us(p),[x,z]=la(p),y=St(x,z)+.12;es(n,n,p,b-.3,w,[],y);const S=Ls(_s(p),!0),M=S.map(([at,wt])=>{const _t=at-x,Bt=wt-z,Lt=Math.hypot(_t,Bt)||1;return[at+_t/Lt*.18,wt+Bt/Lt*.18]}),k=S.map(([at,wt])=>[yt(at,x,.32),yt(wt,z,.32)]);es(s,s,M,w-.06,w+.05);for(let at=0;at<M.length;at++){const wt=(at+1)%M.length;s.quad(ee(M[wt][0],w+.05,M[wt][1]),ee(M[at][0],w+.05,M[at][1]),ee(k[at][0],w+.24,k[at][1]),ee(k[wt][0],w+.24,k[wt][1]))}s.horizontal(k,w+.24,!0);const A=p[3],T=p[2],I=T[0]-A[0],G=T[1]-A[1],P=Math.hypot(I,G),E=I/P,q=G/P,j=q,R=-E,D=Math.min(St(A[0],A[1]),St(T[0],T[1]))+.12,L=(at,wt,_t,Bt)=>{const Lt=A[0]+E*at,Zt=A[1]+q*at,e0=Math.min(D+_t,w-.16);jt(a,Lt+j*.02,Zt+R*.02,E,q,wt+.08,.05,D,e0+.04,D),jt(c,Lt+j*.036,Zt+R*.036,E,q,wt,.04,D+.02,e0,D),Bt&&jt(a,Lt+j*.058,Zt+R*.058,E,q,.03,.02,D+.02,e0),ra(t.base.ironBlack,t.yellowBin,o,Lt+E*(wt*.26)+j*.055,Zt+q*(wt*.26)+R*.055,E,q,j,R,(D+e0)*.56,.18,.22,.018)};L(1.42,1.78,2.04,!0),L(3.38,.94,1.88,!1);const C=p[0],F=p[1],Z=1.15,et=8,X=[.06,.35,.65,.94],rt=[];for(const at of X){const wt=[yt(A[0],T[0],at),yt(A[1],T[1],at)],_t=[yt(C[0],F[0],at),yt(C[1],F[1],at)],Bt=[];for(let Lt=0;Lt<=et;Lt++){const Zt=Lt/et,e0=w+.1+Math.sin(Zt*Math.PI)*Z;Bt.push(ie(yt(wt[0],_t[0],Zt),e0,yt(wt[1],_t[1],Zt)))}rt.push(Bt);for(let Lt=0;Lt<et;Lt++)a0(h,Bt[Lt],Bt[Lt+1],.018,.018,6)}for(let at=1;at<et;at++)for(let wt=0;wt+1<rt.length;wt++)a0(h,rt[wt][at],rt[wt+1][at],.01,.01,5)}{const[r,p]=yo.serviceGate.points,w=Math.min(St(r[0],r[1]),St(p[0],p[1]))+.12,b=w+yo.serviceGate.height,x=p[0]-r[0],z=p[1]-r[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=(r[0]+p[0])*.5,I=(r[1]+p[1])*.5;jt(u,T,I,S,M,y,.08,w-.2,b),jt(a,T+k*.045,I+A*.045,S,M,.035,.025,w,b),jt(v,T+k*.045,I+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const r=yo.buildings[1],p=r.ring,w=bs(r.top),b=Us(p),[x,z]=la(p),y=St(x,z)+.12;es(n,n,p,b-.3,w,[],y);const S=Ls(_s(p),!0);for(let D=0;D<S.length;D++)so(n,S[D],S[(D+1)%S.length],.24,w,w,.06);const M=p[3],k=p[2],A=k[0]-M[0],T=k[1]-M[1],I=Math.hypot(A,T),G=A/I,P=T/I,E=P,q=-G,j=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;jt(a,j+E*.02,R+q*.02,G,P,.86,.04,y+.4,w-.25),jt(u,j+E*.036,R+q*.036,G,P,.78,.03,y+.44,w-.29)}{const[r,p]=yo.slattedGate.points,w=St(r[0],r[1]),b=St(p[0],p[1]),x=yo.slattedGate.height,z=p[0]-r[0],y=p[1]-r[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,T=-M;$e(m,r,p,.08,w-.3,w+x,b-.3,b+x);const I=4;for(let P=0;P<=I;P++){const E=P/I,q=yt(r[0],p[0],E),j=yt(r[1],p[1],E),R=yt(w,b,E);jt(a,q,j,M,k,.09,.14,R-.3,R+x+.04)}const G=15;for(let P=0;P<G;P++){const E=.12+P/G*(x-.2),q=[r[0]+A*.055,r[1]+T*.055],j=[p[0]+A*.055,p[1]+T*.055];$e(d,q,j,.03,w+E,w+E+.09,b+E,b+E+.09)}}}function Vh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),u=o(t.base.ironBlack),v=o(t.base.ironGreen),m=o(t.base.steel),d=o(t.base.glass),l=o(t.base.timberDark),i=o(t.breezeBlock),f=Br.buildings,r=y=>f.find(S=>S.id===y),p=yo.hotelWing.ring,w=bs(yo.hotelWing.top),b=Us(p);es(e,s,p,b-.35,w,[],b),ia(n,p,b-.35,w,.14);{const y=p[2],S=p[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),T=M/A,I=k/A,G=-I,P=T;jt(c,(y[0]+S[0])*.5+G*.08,(y[1]+S[1])*.5+P*.08,T,I,A+.2,.24,w-.14,w+.08);{const R=[y[0]+T*6+G*.14,y[1]+I*6+P*.14],D=[y[0]+T*27+G*.14,y[1]+I*27+P*.14],L=St(R[0],R[1]),C=St(D[0],D[1]);$e(a,R,D,.26,L-.3,L+.72,C-.3,C+.72,Math.min(L,C)),so(h,R,D,.32,L+.72,C+.72,.05)}const E=Bc.features.find(R=>R.id==="picasso-stone-plinth");if(E){const[R,D]=E.points,L=St(R[0],R[1]),C=St(D[0],D[1]);$e(a,R,D,.24,L-.3,L+E.height,C-.3,C+E.height,Math.min(L,C)),so(h,R,D,.3,L+E.height,C+E.height,.05)}{const R=Bc.ramp.ring,D=Us(R),L=D+Bc.ramp.rise,C=R[0],F=R[1],Z=R[3],et=4;for(let at=0;at<et;at++){const wt=at/et,_t=(at+1)/et,Bt=yt(D+.16,L,_t),Lt=[yt(C[0],F[0],wt),yt(C[1],F[1],wt)],Zt=[yt(C[0],F[0],_t),yt(C[1],F[1],_t)],e0=[yt(Z[0],R[2][0],_t),yt(Z[1],R[2][1],_t)],i0=[yt(Z[0],R[2][0],wt),yt(Z[1],R[2][1],wt)];Ho(h,[ee(Lt[0],Bt,Lt[1]),ee(i0[0],Bt,i0[1]),ee(e0[0],Bt,e0[1]),ee(Zt[0],Bt,Zt[1])],0,D-.25)}const X=ie(C[0],D+.96,C[1]),rt=ie(F[0],L+.96,F[1]);a0(u,X,rt,.02,.02,8),a0(u,ie(C[0],D+.52,C[1]),ie(F[0],L+.52,F[1]),.014,.014,6);for(let at=0;at<=3;at++){const wt=at/3,_t=yt(C[0],F[0],wt),Bt=yt(C[1],F[1],wt),Lt=yt(D,L,wt);a0(u,ie(_t,Lt-.1,Bt),ie(_t,Lt+.96,Bt),.018,.018,6)}}const q=P,j=-G;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=y[0]+T*R,L=y[1]+I*R,C=w-1.06,F=1.65,Z=1.1,et=F*.5,X=Z*.5;jt(e,D+G*.032,L+P*.032,T,I,F+.14,.06,C+X,C+X+.055),jt(e,D+G*.032,L+P*.032,T,I,F+.14,.06,C-X-.055,C-X);for(const wt of[-1,1])jt(e,D+T*(wt*(et+.035))+G*.032,L+I*(wt*(et+.035))+P*.032,T,I,.07,.06,C-X,C+X);const rt=D+G*.024,at=L+P*.024;i.quadUV(ee(rt-q*et,C-X,at-j*et),ee(rt+q*et,C-X,at+j*et),ee(rt+q*et,C+X,at+j*et),ee(rt-q*et,C+X,at-j*et),[0,0],[F,0],[F,Z],[0,Z])}{const L=St(-18.6,36.2),C=5.25;jt(h,-18.6,36.2,T,I,.34,.34,L-.2,L+.18),a0(v,ie(-18.6,L+.14,36.2),ie(-18.6,L+1.4,36.2),.07,.056,8),a0(m,ie(-18.6,L+1.38,36.2),ie(-18.6,L+C,36.2),.054,.038,8);const F=ie(-18.6+G*.85,L+C+.24,36.2+P*.85);a0(m,ie(-18.6,L+C-.06,36.2),F,.024,.018,6),jt(u,F.x+G*.14,F.z+P*.14,T,I,.22,.36,F.y-.04,F.y+.06),jt(o(t.base.ceramicWhite),F.x+G*.14,F.z+P*.14,T,I,.16,.26,F.y-.06,F.y-.035)}}const x=r("6465301UF1366N_part2");if(x){const y=x.ring,S=Us(y),M=bs(3.15);es(e,e,y,S-.35,M,[],S),ia(n,y,S-.35,M,.14);const k=Ls(_s(y),!0),[A,T]=la(k),I=k.map(([E,q])=>{const j=E-A,R=q-T,D=Math.hypot(j,R)||1;return[E+j/D*.34,q+R/D*.34]});es(e,h,I,M-.18,M+.06);const G=y[7],P=y[0];a0(m,ie(G[0],M+.95,G[1]),ie(P[0],M+.95,P[1]),.02,.02,6);for(let E=0;E<=5;E++){const q=E/5,j=yt(G[0],P[0],q),R=yt(G[1],P[1],q);a0(m,ie(j,M,R),ie(j,M+.95,R),.016,.016,6)}if(k.length>=4){const E=k[2],q=k[3],j=q[0]-E[0],R=q[1]-E[1],D=Math.hypot(j,R)||1,L=j/D,C=R/D,F=R/D,Z=-j/D;{const et=yt(E[0],q[0],.35),X=yt(E[1],q[1],.35),rt=St(et,X),at=1.56,wt=2.08;jt(u,et+F*.018,X+Z*.018,L,C,at+.08,.036,rt-.05,rt+wt+.04),jt(m,et+F*.032,X+Z*.032,L,C,at,.032,rt+.01,rt+wt-.01);const _t=11;for(let Bt=0;Bt<_t;Bt++){const Lt=yt(-at*.46,at*.46,Bt/(_t-1));jt(Bt%2===0?o(t.base.painted):m,et+L*Lt+F*.052,X+C*Lt+Z*.052,L,C,.045,.016,rt+.03,rt+wt-.03)}jt(u,et+F*.058,X+Z*.058,L,C,.024,.016,rt+.02,rt+wt-.02),jt(u,et+L*.08+F*.068,X+C*.08+Z*.068,L,C,.035,.03,rt+.96,rt+1.12)}{const et=yt(E[0],q[0],.78),X=yt(E[1],q[1],.78),rt=St(et,X),at=.72,wt=.86,_t=rt+.52;jt(u,et+F*.018,X+Z*.018,L,C,at+.05,.034,_t-.025,_t+wt+.025);for(let Bt=0;Bt<9;Bt++){const Lt=yt(_t+.05,_t+wt-.05,Bt/8);jt(m,et+F*.038,X+Z*.038,L,C,at-.02,.022,Lt-.018,Lt+.018)}}}{const E=vs.ax,q=vs.az;Wi(t,o,-10.1,49.2,E,q,1.38,1.04,1.34),Wi(t,o,-9.1,50.6,E,q,1.38,1.04,1.34)}}const z=r("6465301UF1366N_part4");if(z){const y=z.ring,S=Us(y),M=bs(12.8);es(e,h,y,S-.4,M,[],S),ia(n,y,S-.4,M,.16);const k=Ls(_s(y),!0);for(let j=0;j<k.length;j++){const R=k[j],D=k[(j+1)%k.length];$e(e,R,D,.32,M-.05,M+.55),so(c,R,D,.4,M+.55,M+.55,.08)}const A=(j,R,D,L,C,F)=>{const Z=R[0]-j[0],et=R[1]-j[1],X=Math.hypot(Z,et),rt=Z/X,at=et/X,wt=[bs(4.1),bs(6.95),bs(9.8)],_t=(X-1.6)/C;for(const Zt of wt){const e0=(j[0]+R[0])*.5+D*(F*.5),i0=(j[1]+R[1])*.5+L*(F*.5);jt(e,e0,i0,rt,at,X-.25,F,Zt-.24,Zt),jt(h,e0,i0,rt,at,X-.4,F-.08,Zt-.27,Zt-.235);const R0=Zt+.09,h0=Zt+1.04,J0=j[0]+rt*.3+D*(F-.06),X0=j[1]+at*.3+L*(F-.06),Et=R[0]-rt*.3+D*(F-.06),Ft=R[1]-at*.3+L*(F-.06);a0(m,ie(J0,h0,X0),ie(Et,h0,Ft),.024,.024,6),a0(m,ie(J0,R0,X0),ie(Et,R0,Ft),.016,.016,6);const S0=Math.floor((X-.6)/.28);for(let k0=0;k0<=S0;k0++){const Nt=k0/S0,P0=yt(J0,Et,Nt),N0=yt(X0,Ft,Nt),f0=k0%12===0?.02:.01;a0(m,ie(P0,Zt,N0),ie(P0,h0,N0),f0,f0,4)}for(let k0=0;k0<=C;k0++){const Nt=.8+k0*_t,P0=j[0]+rt*Nt+D*(F*.48),N0=j[1]+at*Nt+L*(F*.48);if(jt(e,P0,N0,rt,at,.2,F*.94,Zt,Zt+2.68),jt(n,P0,N0,rt,at,.05,F*.75,Zt+.06,Zt+2.55),k0<C){const f0=.8+(k0+.5)*_t,q0=j[0]+rt*f0,Yt=j[1]+at*f0,Rt=_t*.74;jt(h,q0+D*.018,Yt+L*.018,rt,at,_t-.22,.035,Zt,Zt+2.64),jt(u,q0+D*.032,Yt+L*.032,rt,at,Rt+.04,.04,Zt+.01,Zt+2.24),jt(d,q0+D*.056,Yt+L*.056,rt,at,Rt-.04,.025,Zt+.04,Zt+2.19),jt(l,q0+D*.072,Yt+L*.072,rt,at,Rt+.06,.055,Zt+2.18,Zt+2.25),jt(l,q0+D*.072,Yt+L*.072,rt,at,Rt+.06,.055,Zt,Zt+.05);for(const nt of[-.5,-.16,.16,.5])jt(l,q0+rt*(nt*Rt)+D*.074,Yt+at*(nt*Rt)+L*.074,rt,at,.052,.055,Zt+.04,Zt+2.2)}}}const Bt=(j[0]+R[0])*.5+D*(F*.52),Lt=(j[1]+R[1])*.5+L*(F*.52);jt(e,Bt,Lt,rt,at,X-.15,F+.12,M-.26,M),jt(h,Bt,Lt,rt,at,X-.3,F,M-.29,M-.255)},T=[-20.86,10.89],I=[11.55,48.76],G=Math.hypot(I[0]-T[0],I[1]-T[1]);A(T,I,-37.87/G,(I[0]-T[0])/G,11,1.65);const P=[-20,10.16],E=[-9.34,1.2],q=Math.hypot(E[0]-P[0],E[1]-P[1]);A(P,E,(E[1]-P[1])/q,-10.66/q,3,1.35)}}function $h(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),u=o(t.base.timberDark),v=o(t.base.awning);{const[m,d]=bn.tower.centre,l=bn.tower.turn*Math.PI/180,i=Math.cos(l),f=Math.sin(l),r=bs(bn.tower.top),p=St(m,d),w=p-.55,b=2.7*.5,x=2.15*.5,z=(q,j,R)=>[m+q*i-j*f,R,d+q*f+j*i],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([q,j])=>z(q*b,j*b,w)),M=y.map(([q,j])=>z(q*x,j*x,r));for(let q=0;q<4;q++){const j=(q+1)%4;e.quadUV(S[j],S[q],M[q],M[j],[0,w-p],[2.7,w-p],[2.42,r-p],[.28,r-p])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),jt(n,m,d,i,f,1.85,1.85,w,r-.12,p),jt(e,m,d,i,f,2.3,2.3,r-.16,r+.06);const k=r-1.56,A=r-.34,T=((k+A)*.5-w)/(r-w),I=yt(b,x,T),G=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const q of G)for(const j of[-.36,0,.36]){const R=m+q.nx*(I+.012)+q.tx*j,D=d+q.nz*(I+.012)+q.tz*j;jt(c,R+q.nx*.008,D+q.nz*.008,q.tx,q.tz,.13,.036,k,A);for(const L of[-1,1])jt(e,R+q.tx*(L*.088)+q.nx*.032,D+q.tz*(L*.088)+q.nz*.032,q.tx,q.tz,.048,.075,k-.04,A+.04);jt(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,A,A+.05),jt(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,k-.05,k)}const P=r+2.85;jt(a,m,d,i,f,.24,.24,r+.04,r+.12),a0(a,ie(m,r+.06,d),ie(m,P,d),.032,.018,8);const E=(q,j,R,D,L)=>{const C=-R,F=j;a0(a,ie(m-j*D*.4,q,d-R*D*.4),ie(m+j*D*.6,q,d+R*D*.6),.014,.012,6);for(let Z=0;Z<L;Z++){const et=Z/(L-1),X=m+j*yt(-D*.38,D*.56,et),rt=d+R*yt(-D*.38,D*.56,et),at=yt(.44,.19,et);a0(a,ie(X-C*at,q,rt-F*at),ie(X+C*at,q,rt+F*at),.009,.009,5)}};E(r+1.88,i,f,1.35,6),E(r+2.58,-f,i,1.05,5)}{const m=m1.ninetyMiles,d=m.ring,l=bs(m.top),i=Us(d);es(e,e,d,i-.55,l,[],i),ia(n,d,i-.55,l,.14);const f=Ls(_s(d),!0);for(let q=0;q<f.length;q++){const j=f[q],R=f[(q+1)%f.length];so(e,j,R,.28,l,l,.08)}const r=d[0],p=d[1],w=p[0]-r[0],b=p[1]-r[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=la(d);let k=b/x,A=-w/x;((r[0]+p[0])*.5-S)*k+((r[1]+p[1])*.5-M)*A<0&&(k=-k,A=-A);const T=m1.sign,I=r[0]+z*T.along,G=r[1]+y*T.along;yn(t,o,"90miles",I,G,k,A,l-T.below-T.height*.5,T.width,T.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],E=[2.45,2.2,2];for(let q=0;q+1<P.length;q++){const j=P[q],R=P[q+1],D=St(j[0],j[1]),L=St(R[0],R[1]),C=E[q];$e(e,j,R,.26,D-.55,D+C,L-.55,L+C,Math.min(D,L)),so(e,j,R,.32,D+C,L+C,.07),zo(n,j,R,.26,D-.55,D+C,L-.55,L+C);const F=R[0]-j[0],Z=R[1]-j[1],et=Math.hypot(F,Z),X=F/et,rt=Z/et,at=rt,wt=-X,_t=(j[0]+R[0])*.5,Bt=(j[1]+R[1])*.5,Lt=(D+L)*.5;if(q===0){jt(c,_t+at*.132,Bt+wt*.132,X,rt,1.42,.045,Lt-.08,Lt+2.1);for(const X0 of[-1,1])jt(h,_t+X*(X0*.33)+at*.15,Bt+rt*(X0*.33)+wt*.15,X,rt,.62,.036,Lt-.02,Lt+2.04);jt(e,_t+at*.165,Bt+wt*.165,X,rt,1.56,.075,Lt+2.1,Lt+2.2);const Zt=1.45,e0=.98,i0=[_t-X*Zt+at*.14,Bt-rt*Zt+wt*.14],R0=[_t+X*Zt+at*.14,Bt+rt*Zt+wt*.14],h0=[R0[0]+at*e0,R0[1]+wt*e0],J0=[i0[0]+at*e0,i0[1]+wt*e0];Ho(v,[ee(i0[0],Lt+2.38,i0[1]),ee(R0[0],Lt+2.38,R0[1]),ee(h0[0],Lt+2.04,h0[1]),ee(J0[0],Lt+2.04,J0[1])],.055),$e(v,J0,h0,.035,Lt+1.88,Lt+2.04),a0(c,ie(J0[0],Lt+2,J0[1]),ie(h0[0],Lt+2,h0[1]),.018,.018,6);for(const[X0,Et]of[[i0,J0],[R0,h0]])a0(c,ie(X0[0],Lt+2.06,X0[1]),ie(Et[0],Lt+2,Et[1]),.014,.014,6),a0(c,ie(X0[0],Lt+1.72,X0[1]),ie(Et[0],Lt+2,Et[1]),.012,.012,6)}else q===1&&(jt(c,_t+at*.132,Bt+wt*.132,X,rt,1.08,.05,Lt-.08,Lt+1.92),jt(u,_t+at*.15,Bt+wt*.15,X,rt,.98,.04,Lt-.02,Lt+1.88))}}{const m=m1.gardenWall,d=m.points;for(let l=0;l+1<d.length;l++){const i=d[l],f=d[l+1],r=St(i[0],i[1]),p=St(f[0],f[1]);$e(e,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height,Math.min(r,p)),so(e,i,f,m.thickness+.06,r+m.height,p+m.height,.07),zo(n,i,f,m.thickness,r-.45,r+m.height,p-.45,p+m.height)}for(const l of[d[0],d[d.length-1]]){const i=St(l[0],l[1]);jt(e,l[0],l[1],1,0,.34,.34,i-.45,i+m.height+.12,i),jt(s,l[0],l[1],1,0,.4,.4,i+m.height+.12,i+m.height+.18)}}}function Uh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),u=o(t.base.ironBlack),v=o(t.base.painted);{const d=bn.eastTerrace,l=d.ring,i=[l[2],l[1],l[0]];for(let D=0;D+1<i.length;D++){const L=i[D],C=i[D+1],F=Math.hypot(C[0]-L[0],C[1]-L[1]),Z=Math.max(1,Math.round(F/5));for(let et=0;et<Z;et++){const X=[yt(L[0],C[0],et/Z),yt(L[1],C[1],et/Z)],rt=[yt(L[0],C[0],(et+1)/Z),yt(L[1],C[1],(et+1)/Z)],at=St(X[0],X[1]),wt=St(rt[0],rt[1]);$e(e,X,rt,d.wallThickness,at-.35,at+d.wallHeight,wt-.35,wt+d.wallHeight,Math.min(at,wt)),so(s,X,rt,d.wallThickness+.08,at+d.wallHeight,wt+d.wallHeight,.07),zo(n,X,rt,d.wallThickness,at-.35,at+d.wallHeight,wt-.35,wt+d.wallHeight)}}const f=Us(l);es(c,c,l,f-.3,f+.14);const r=Br.buildings.find(D=>D.id==="6465801UF1366N_part3"),p=l[3],w=l[4],x=(St(p[0],p[1])+St(w[0],w[1]))*.5+3.6;if(r){const D=Us(r.ring);es(e,e,r.ring,D-.35,x,[],D),ia(n,r.ring,D-.35,x,.14)}const z=w[0]-p[0],y=w[1]-p[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,T=M,I=1.8,G=.2,P=[p[0]-M*.2,p[1]-k*.2],E=[w[0]+M*.2,w[1]+k*.2],q=[E[0]+A*I,E[1]+T*I],j=[P[0]+A*I,P[1]+T*I];Ho(n,[ee(P[0],x,P[1]),ee(j[0],x,j[1]),ee(q[0],x,q[1]),ee(E[0],x,E[1])],G);const R=x-G;for(let D=.9;D<=S-.5;D+=2.6){const L=[p[0]+M*D-A*.08,p[1]+k*D-T*.08],C=[p[0]+M*D+A*(I-.14),p[1]+k*D+T*(I-.14)];$e(n,L,C,.22,R-.34,R+.02,R-.22,R+.02)}}const m=Zs(34.65,-2.78);{const d=wr.points,l=[d[0],d[1],m],i=wr.thickness,f=(r,p,w,b,x,z,y)=>{const S=St(r[0],r[1])+.12,M=r[0]+b*(i*.5),k=r[1]+x*(i*.5);jt(u,M+b*.012,k+x*.012,p,w,z+.08,.03,S-.04,S+y+.04),jt(e,M+b*.04,k+x*.04,p,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){jt(e,M+p*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,p,w,.09,.07,S-.04,S+y+.06);const T=M+p*(A*z*.25)+b*.025,I=k+w*(A*z*.25)+x*.025;jt(v,T,I,p,w,z*.47,.035,S,S+y);for(const[G,P]of[[.14,y*.44],[y*.52,y-.14]])jt(u,T+b*.018,I+x*.018,p,w,z*.34,.012,S+G,S+P),jt(v,T+b*.022,I+x*.022,p,w,z*.3,.014,S+G+.025,S+P-.025)}jt(u,M+b*.044,k+x*.044,p,w,.018,.012,S,S+y)};for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let T=0;T<A;T++){const I=[yt(p[0],w[0],T/A),yt(p[1],w[1],T/A)],G=[yt(p[0],w[0],(T+1)/A),yt(p[1],w[1],(T+1)/A)],P=St((I[0]+G[0])*.5,(I[1]+G[1])*.5),E=r===1&&T===A-1?2.38:r===1?2.22:2.12,q=P+E,j=Math.min(St(I[0],I[1]),St(G[0],G[1]));$e(e,I,G,i,j-.45,q,j-.45,q,j),so(e,I,G,i+.08,q,q,.08),zo(n,I,G,i,j-.45,q);const R=St(I[0],I[1]);jt(e,I[0]+M*.09,I[1]+k*.09,y,S,.38,i+.2,R-.45,q+.1,R),jt(e,I[0]+M*.09,I[1]+k*.09,y,S,.44,i+.26,q+.1,q+.16)}if(r===l.length-2){const T=St(w[0],w[1]),I=2.46;jt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,i+.24,T-.45,T+I,T),jt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,i+.3,T+I,T+I+.08,T);const G=[w[0]-M*4.2,w[1]-k*4.2],P=St(G[0],G[1]);$e(e,w,G,.28,T-.45,T+2.25,P-.45,P+2.25,Math.min(T,P)),so(e,w,G,.34,T+2.25,P+2.25,.07),zo(n,w,G,.28,T-.45,T+2.25,P-.45,P+2.25)}r===1&&(f([yt(p[0],w[0],.72),yt(p[1],w[1],.72)],y,S,M,k,1.62,1.98),f([yt(p[0],w[0],.28),yt(p[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const d=Zs(35.65,-2.92),l=[m,d,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let r=0;r+1<l.length;r++){const p=l[r],w=l[r+1],b=St(p[0],p[1]),x=St(w[0],w[1]),z=Math.min(b,x);$e(a,p,w,.34,b-.4,b+i,x-.4,x+i,z),so(c,p,w,.4,b+i,x+i,.06);const y=Math.hypot(w[0]-p[0],w[1]-p[1]),S=b+i+.06+f,M=x+i+.06+f,k=b+i+.14,A=x+i+.14;a0(h,ie(p[0],S,p[1]),ie(w[0],M,w[1]),.022,.022,6),a0(h,ie(p[0],k,p[1]),ie(w[0],A,w[1]),.018,.018,6);const T=Math.max(1,Math.round(y/2.2));for(let G=0;G<=T;G++){const P=G/T,E=yt(p[0],w[0],P),q=yt(p[1],w[1],P),j=yt(b+i+.04,x+i+.04,P),R=yt(S+.04,M+.04,P);jt(h,E,q,1,0,.055,.055,j,R)}const I=Math.max(2,Math.floor(y/.15));for(let G=1;G<I;G++){const P=G/I,E=yt(p[0],w[0],P),q=yt(p[1],w[1],P),j=yt(k,A,P),R=yt(S,M,P);a0(h,ie(E,j,q),ie(E,R,q),.01,.01,4)}}}}function Oh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),u=o(t.base.glass),v=o(t.base.timberDark),m=o(t.base.timber),d=o(t.azulejo),l=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),r=o(t.base.lawn),p=Br.buildings;for(const w of p){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||qh.has(w.id)||_h.has(w.id))continue;const b=_s(w.ring);if(b.length<3||Math.abs(ts(b))<1)continue;const[x,z,y,S]=Zr(b),[M,k]=la(b),A=M>=-118&&y>=-118,T=M>=-136&&k<=-25;if(!A&&!T||x>44||S<-85||z>106)continue;const I=Us(b),G=St(M,k),P=w.floors>=5,E=w.id==="6364501UF1366S_part5",q=w.id==="6365201UF1366N_part2",j=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=P?So(w.floors,5,11)*3.05:j?3.45:w.floors===1?3.25:6.15,L=G+D,C=E||j||R,F=j||R||E||q||P,Z=F?e:n;if(es(Z,P?a:C?Z:s,b,I-.45,L,w.holes??[],I),F&&ia(n,b,I-.45,L,.14),P){const et=Ls(b,!0);for(let X=0;X<et.length;X++){const rt=et[X],at=et[(X+1)%et.length];$e(e,rt,at,.34,L-.05,L+.7),so(e,rt,at,.4,L+.7,L+.7,.07);const wt=at[0]-rt[0],_t=at[1]-rt[1],Bt=Math.hypot(wt,_t);if(Bt<4.5)continue;const Lt=wt/Bt,Zt=_t/Bt,e0=_t/Bt,i0=-wt/Bt,R0=Math.min(w.floors,10),h0=1.25,J0=Math.max(2,Math.floor((Bt-1.2)/3.8)),X0=(Bt-1.2)/J0;for(let Et=1;Et<R0;Et++){const Ft=G+Et*3.05;jt(e,(rt[0]+at[0])*.5+e0*(h0*.5),(rt[1]+at[1])*.5+i0*(h0*.5),Lt,Zt,Bt-.5,h0,Ft-.2,Ft+.04),jt(a,(rt[0]+at[0])*.5+e0*(h0*.5),(rt[1]+at[1])*.5+i0*(h0*.5),Lt,Zt,Bt-.65,h0-.08,Ft-.23,Ft-.195);const S0=rt[0]+Lt*.45+e0*(h0-.06),k0=rt[1]+Zt*.45+i0*(h0-.06),Nt=at[0]-Lt*.45+e0*(h0-.06),P0=at[1]-Zt*.45+i0*(h0-.06);a0(f,ie(S0,Ft+1.04,k0),ie(Nt,Ft+1.04,P0),.022,.022,5),a0(f,ie(S0,Ft+.12,k0),ie(Nt,Ft+.12,P0),.015,.015,5);const N0=Math.max(4,Math.floor((Bt-.9)/.55));for(let f0=0;f0<=N0;f0++){const q0=f0/N0,Yt=yt(S0,Nt,q0),Rt=yt(k0,P0,q0);a0(f,ie(Yt,Ft+.04,Rt),ie(Yt,Ft+1.04,Rt),.011,.011,4)}for(let f0=0;f0<=J0;f0++){const q0=.6+f0*X0;if(jt(e,rt[0]+Lt*q0+e0*(h0*.48),rt[1]+Zt*q0+i0*(h0*.48),Lt,Zt,.18,h0*.92,Ft+.04,Ft+2.86),f0<J0){const Yt=.6+(f0+.5)*X0,Rt=rt[0]+Lt*Yt,nt=rt[1]+Zt*Yt,it=X0*.72;jt(a,Rt+e0*.016,nt+i0*.016,Lt,Zt,X0-.2,.032,Ft+.04,Ft+2.8),jt(l,Rt+e0*.03,nt+i0*.03,Lt,Zt,it,.036,Ft+.06,Ft+2.26),jt(u,Rt+e0*.052,nt+i0*.052,Lt,Zt,it-.08,.024,Ft+.1,Ft+2.22),jt(v,Rt+e0*.066,nt+i0*.066,Lt,Zt,it+.04,.045,Ft+2.2,Ft+2.27);for(const Mt of[-.5,0,.5])jt(v,Rt+Lt*(Mt*it)+e0*.066,nt+Zt*(Mt*it)+i0*.066,Lt,Zt,.05,.045,Ft+.08,Ft+2.22)}}}}}else{const et=Ls(b,!0);if(C)for(let X=0;X<et.length;X++){const rt=et[X],at=et[(X+1)%et.length];$e(e,rt,at,.28,L-.05,L+.34),so(e,rt,at,.34,L+.34,L+.34,.07)}else Wh(s,c,b,L,w.holes??[]);for(let X=0;X<et.length;X++){if(E&&(X===4||X===8||X===19)||q&&(X===0||X===6)||j||R)continue;const rt=et[X],at=et[(X+1)%et.length],wt=at[0]-rt[0],_t=at[1]-rt[1],Bt=Math.hypot(wt,_t);if(Bt<3.6)continue;const Lt=(rt[0]+at[0])*.5,Zt=(rt[1]+at[1])*.5;if(Lt<-122||Lt>34||Zt<-75||Zt>92)continue;const e0=wt/Bt,i0=_t/Bt,R0=_t/Bt,h0=-wt/Bt,J0=St(Lt,Zt),X0=Math.min(3,Math.max(1,Math.floor((Bt-1.2)/3.4)));for(let Et=0;Et<X0;Et++){const Ft=(Et+.5)/X0,S0=yt(rt[0],at[0],Ft),k0=yt(rt[1],at[1],Ft),Nt=St(S0,k0);Gi(t,o,S0,k0,e0,i0,R0,h0,Nt+1.05,1.05,1.2,!0),w.floors>=2&&Gi(t,o,S0,k0,e0,i0,R0,h0,Nt+3.95,1.05,1.2,!0)}Bt>5&&X===0&&ra(t.base.timberDark,t.base.ceramicWhite,o,rt[0]+e0*.75,rt[1]+i0*.75,e0,i0,R0,h0,J0+1.55,.24,.18,.025)}if(j){const X=et[0],rt=et[1],at=rt[0]-X[0],wt=rt[1]-X[1],_t=Math.hypot(at,wt)||1,Bt=at/_t,Lt=wt/_t,Zt=wt/_t,e0=-at/_t;{const i0=yt(X[0],rt[0],.84),R0=yt(X[1],rt[1],.84),h0=St(i0,R0),J0=1.02,X0=2.08;jt(l,i0+Zt*.02,R0+e0*.02,Bt,Lt,J0+.08,.04,h0-.05,h0+X0+.04),jt(m,i0+Zt*.036,R0+e0*.036,Bt,Lt,J0,.04,h0,h0+X0);for(const Et of[-.46,0,.46])jt(v,i0+Bt*(Et*J0)+Zt*.056,R0+Lt*(Et*J0)+e0*.056,Bt,Lt,.045,.018,h0+.02,h0+X0-.02);jt(f,i0-Bt*.36+Zt*.068,R0-Lt*.36+e0*.068,Bt,Lt,.03,.035,h0+.98,h0+1.12),ra(t.base.ironBlack,t.base.ceramicWhite,o,i0-Bt*.72,R0-Lt*.72,Bt,Lt,Zt,e0,h0+1.56,.22,.16,.02),jt(l,i0-Bt*.72+Zt*.08,R0-Lt*.72+e0*.08,Bt,Lt,.14,.14,h0+1.78,h0+2.04)}{const i0=yt(X[0],rt[0],.48),R0=yt(X[1],rt[1],.48);Pa(t,o,i0,R0,Bt,Lt,Zt,e0,St(i0,R0)+1.02,1.56,1.16,.16);const h0=yt(X[0],rt[0],.16),J0=yt(X[1],rt[1],.16);Pa(t,o,h0,J0,Bt,Lt,Zt,e0,St(h0,J0)+1.04,.9,1.08,.24)}{const i0=yt(X[0],rt[0],.52)-Zt*1.4,R0=yt(X[1],rt[1],.52)-e0*1.4,h0=2.45;jt(e,i0,R0,Bt,Lt,3.6,3.2,L-.1,L+h0,G),jt(n,i0,R0,Bt,Lt,3.3,2.9,L-.1,L+h0-.08,G),jt(e,i0,R0,Bt,Lt,3.74,3.34,L+h0,L+h0+.07,G),Pa(t,o,i0+Zt*1.6,R0+e0*1.6,Bt,Lt,Zt,e0,L+.72,.78,1.02,.32)}if(et.length>=8){const i0=et[7],R0=et[0],h0=R0[0]-i0[0],J0=R0[1]-i0[1],X0=Math.hypot(h0,J0)||1,Et=h0/X0,Ft=J0/X0,S0=J0/X0,k0=-h0/X0,Nt=(i0[0]+R0[0])*.5,P0=(i0[1]+R0[1])*.5;Pa(t,o,Nt,P0,Et,Ft,S0,k0,St(Nt,P0)+1.05,1.15,1.12,.22)}}if(R)for(let X=0;X<et.length;X++){const rt=et[X],at=et[(X+1)%et.length],wt=at[0]-rt[0],_t=at[1]-rt[1],Bt=Math.hypot(wt,_t);if(Bt<3)continue;const Lt=wt/Bt,Zt=_t/Bt,e0=_t/Bt,i0=-wt/Bt;if(e0<.25&&i0>-.25)continue;const R0=(rt[0]+at[0])*.5,h0=(rt[1]+at[1])*.5,J0=St(R0,h0);Pa(t,o,R0,h0,Lt,Zt,e0,i0,J0+3.85,1.05,1.18,.24)}if(q){const X=aa.southGableWall,[rt,at]=X.wallStart,[wt,_t]=X.wallEnd,Bt=wt-rt,Lt=_t-at,Zt=Math.hypot(Bt,Lt)||1,e0=Bt/Zt,i0=Lt/Zt,R0=Lt/Zt,h0=-Bt/Zt,J0=-R0,X0=-h0,Et=o(t.base.painted),Ft=X.window,S0=yt(rt,wt,Ft.t),k0=yt(at,_t,Ft.t),Nt=St(S0,k0),P0=Ft.width*.5,N0=Nt+Ft.sillHeight,f0=Nt+Ft.springHeight,q0=Ft.archTopHeight-Ft.springHeight,Yt=10;for(let it=0;it<Yt;it++){const Mt=-P0+Ft.width*it/Yt,kt=-P0+Ft.width*(it+1)/Yt,Gt=(Mt+kt)*.5,At=kt-Mt+.004,Pt=Gt/P0,$t=f0+q0*Math.sqrt(Math.max(0,1-Pt*Pt));jt(u,S0+e0*Gt+R0*.015,k0+i0*Gt+h0*.015,e0,i0,At,.03,N0+.01,$t);const Jt=P0+.07,b0=Gt/Jt,w0=f0+(q0+.08)*Math.sqrt(Math.max(0,1-b0*b0));jt(e,S0+e0*Gt+R0*.025,k0+i0*Gt+h0*.025,e0,i0,At+.012,.05,$t,w0)}jt(e,S0+R0*.045,k0+h0*.045,e0,i0,Ft.width+.14,.09,N0-.05,N0+.01);const Rt=Ft.grilleDepth,nt=f0+.04;for(let it=0;it<Ft.verticalBars;it++){const Mt=yt(-P0,P0,it/(Ft.verticalBars-1)),kt=S0+e0*Mt+R0*Rt,Gt=k0+i0*Mt+h0*Rt;a0(l,ie(kt,N0+.01,Gt),ie(kt,nt,Gt),.01,.01,6)}for(let it=0;it<Ft.horizontalBars;it++){const Mt=yt(N0+.06,nt-.06,it/(Ft.horizontalBars-1));a0(l,ie(S0-e0*(P0+.015)+R0*Rt,Mt,k0-i0*(P0+.015)+h0*Rt),ie(S0+e0*(P0+.015)+R0*Rt,Mt,k0+i0*(P0+.015)+h0*Rt),.011,.011,6)}for(const it of[-1,1])for(const Mt of[N0+.12,nt-.1]){const kt=S0+e0*(it*P0),Gt=k0+i0*(it*P0);a0(l,ie(kt,Mt,Gt),ie(kt+R0*Rt,Mt,Gt+h0*Rt),.009,.009,5)}{const it=yt(rt,wt,.91),Mt=yt(at,_t,.91),kt=St(it,Mt),Gt=kt+.44,At=kt+1.04;jt(Et,it+R0*.011,Mt+h0*.011,e0,i0,.44,.022,Gt-.01,At+.01),jt(l,it+R0*.014,Mt+h0*.014,e0,i0,.38,.024,Gt+.025,At-.025),jt(Et,it+R0*.018,Mt+h0*.018,e0,i0,.35,.028,Gt+.038,At-.038),jt(f,it-e0*.12+R0*.033,Mt-i0*.12+h0*.033,e0,i0,.03,.01,(Gt+At)*.5-.028,(Gt+At)*.5+.028)}{const it=X.downpipe,Mt=yt(rt,wt,it.t)+R0*it.offsetFromWall,kt=yt(at,_t,it.t)+h0*it.offsetFromWall,Gt=St(Mt,kt);a0(Et,ie(Mt,Gt+it.bottomHeight,kt),ie(Mt,Gt+it.topHeight,kt),it.radius,it.radius,10),a0(Et,ie(Mt,Gt+it.topHeight-.1,kt),ie(Mt,Gt+it.topHeight+.02,kt),it.radius*1.15,it.radius*1.55,10);for(const At of[.14,.52,.88]){const Pt=Gt+yt(it.bottomHeight,it.topHeight,At);a0(Et,ie(Mt,Pt-.015,kt),ie(Mt,Pt+.015,kt),it.radius*1.18,it.radius*1.18,10)}}for(let Mt=0;Mt<6;Mt++){const kt=[yt(rt,wt,Mt/6)+R0*.015,yt(at,_t,Mt/6)+h0*.015],Gt=[yt(rt,wt,(Mt+1)/6)+R0*.015,yt(at,_t,(Mt+1)/6)+h0*.015],At=St(kt[0],kt[1]),Pt=St(Gt[0],Gt[1]);$e(h,kt,Gt,.03,At-.06,At+.14,Pt-.06,Pt+.14,Math.min(At,Pt))}{const it=[rt+J0*.14,at+X0*.14],Mt=[wt+J0*.14,_t+X0*.14];so(e,it,Mt,.34,L+.06,L+.06,.14);const kt=Math.floor((Zt-.6)/.22);for(let Gt=0;Gt<=kt;Gt++){const At=.04+.92*(Gt/Math.max(1,kt)),Pt=yt(rt,wt,At),$t=yt(at,_t,At);a0(c,ie(Pt+J0*.24,L+.14,$t+X0*.24),ie(Pt+J0*.95,L+.34,$t+X0*.95),.085,.08,6)}}{const it=yt(rt,wt,.56)+J0*1.15,Mt=yt(at,_t,.56)+X0*1.15,kt=L-.05,Gt=L+1.08;jt(e,it,Mt,e0,i0,1.18,.64,kt,Gt,G),jt(n,it,Mt,e0,i0,.9,.36,kt,Gt-.08,G),jt(e,it,Mt,e0,i0,1.24,.7,Gt-.08,Gt+.04,G);const At=Gt+.04,Pt=At+.36,$t=.44,Jt=.52;jt(l,it,Mt,e0,i0,$t*.62,Jt*.78,At,At+.22);const b0=6;for(let w0=0;w0<b0;w0++){const y0=w0/b0,z0=(w0+1)/b0,mt=(y0+z0)*.5,Tt=$t*(1-mt*.85),It=yt(At,Pt,y0),Ct=yt(At,Pt,z0)+.015;for(const d0 of[-1,1]){const C0=d0*(Tt*.5);jt(c,it+e0*C0,Mt+i0*C0,e0,i0,.075,Jt,It,Ct)}}a0(c,ie(it-J0*(Jt*.52),Pt+.02,Mt-X0*(Jt*.52)),ie(it+J0*(Jt*.52),Pt+.02,Mt+X0*(Jt*.52)),.055,.055,6)}{const it=Ue(136.15,-1.9),Mt=Ue(139.55,-1.9),kt=Ue(136.15,-4.1),Gt=Ue(139.55,-4.1),At=.44,Pt=St(it[0],it[1]),$t=St(Mt[0],Mt[1]),Jt=St(kt[0],kt[1]);$e(e,it,Mt,.28,Pt-.35,Pt+At,$t-.35,$t+At,Math.min(Pt,$t)),so(e,it,Mt,.34,Pt+At,$t+At,.055),zo(n,it,Mt,.28,Pt-.35,Pt+At,$t-.35,$t+At),$e(e,it,kt,.28,Pt-.35,Pt+At,Jt-.35,Jt+At,Math.min(Pt,Jt)),so(e,it,kt,.34,Pt+At,Jt+At,.055),zo(n,it,kt,.28,Pt-.35,Pt+At,Jt-.35,Jt+At);const b0=Math.min(Pt,$t,Jt)+At-.04;es(r,r,[it,Mt,Gt,kt],b0-.35,b0);const[w0,y0]=aa.junctionLantern.at,z0=St(w0,y0);jt(e,w0,y0,e0,i0,.54,.54,z0-.3,z0+At+.02,z0),jt(i,w0,y0,e0,i0,.28,.28,z0+At+.01,z0+At+.06);for(const mt of[-.1,.1])for(const Tt of[-.1,.1]){const It=w0+e0*mt-i0*Tt,Ct=y0+i0*mt+e0*Tt;a0(f,ie(It,z0+At+.05,Ct),ie(It,z0+At+.085,Ct),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,T=yt(w[0],b[0],.72),I=yt(w[1],b[1],.72),G=St(T,I),P=2.6,E=.55,q=G+2.05,j=.98;for(const h0 of[-1,1]){const J0=T+S*(h0*(j+.24))+k*(E*.5),X0=I+M*(h0*(j+.24))+A*(E*.5);jt(e,J0,X0,S,M,.48,E,G-.3,G+3.2,G)}const R=10;for(let h0=0;h0<R;h0++){const J0=yt(-j,j,h0/R),X0=yt(-j,j,(h0+1)/R),Et=(J0+X0)*.5,Ft=q+Math.sqrt(Math.max(0,j*j-Et*Et));jt(e,T+S*Et+k*(E*.5),I+M*Et+A*(E*.5),S,M,X0-J0+.02,E,Ft,G+3.2,G)}jt(e,T+k*(E*.52),I+A*(E*.52),S,M,P+.14,E+.1,G+3.18,G+3.3,G),jt(u,T+k*.06,I+A*.06,S,M,1.72,.05,G+.04,G+2.38),jt(v,T+k*.09,I+A*.09,S,M,.07,.06,G+.04,G+2.38),jt(v,T+k*.09,I+A*.09,S,M,1.8,.06,G+2.36,G+2.44);for(const h0 of[-1,1])jt(v,T+S*(h0*.88)+k*.09,I+M*(h0*.88)+A*.09,S,M,.07,.06,G+.04,G+2.38);yn(t,o,"comunidad",T+k*E,I+A*E,k,A,G+2.94,2.3,.56,.026,t.base.timberDark,.02);const D=yt(w[0],b[0],.48),L=yt(w[1],b[1],.48),C=St(D,L);yn(t,o,"oficinas-board",D,L,k,A,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[h0,J0,X0,Et]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ft=yt(w[0],b[0],h0),S0=yt(w[1],b[1],h0),k0=St(Ft,S0);jt(u,Ft+k*.03,S0+A*.03,S,M,J0-.14,.04,k0+X0+.06,k0+Et-.06),jt(v,Ft+k*.05,S0+A*.05,S,M,J0,.06,k0+Et-.08,k0+Et),jt(v,Ft+k*.05,S0+A*.05,S,M,J0,.06,k0+X0,k0+X0+.08);for(const Nt of[-1,1])jt(v,Ft+S*(Nt*(J0*.5-.04))+k*.05,S0+M*(Nt*(J0*.5-.04))+A*.05,S,M,.08,.06,k0+X0,k0+Et);jt(e,Ft+k*.16,S0+A*.16,S,M,J0+.36,.26,k0+Et+.04,k0+Et+.16,k0)}const F=[-49.37,46.04],Z=[-45.29,43.53],et=Z[0]-F[0],X=Z[1]-F[1],rt=Math.hypot(et,X),at=et/rt,wt=X/rt,_t=wt,Bt=-at,Lt=yt(F[0],Z[0],.5),Zt=yt(F[1],Z[1],.5),e0=St(Lt,Zt);jt(u,Lt+_t*.04,Zt+Bt*.04,at,wt,1.45,.05,e0+.05,e0+2.25),jt(v,Lt+_t*.06,Zt+Bt*.06,at,wt,1.55,.06,e0+2.22,e0+2.3),jt(v,Lt+_t*.06,Zt+Bt*.06,at,wt,.07,.06,e0+.05,e0+2.25),yn(t,o,"comunidad",Lt,Zt,_t,Bt,e0+2.86,2.45,.56,.03,t.base.timberDark,.02);const i0=-47.6,R0=35.8;Lh(t,o,i0,R0,-.45,-.89,St(i0,R0)+.04)}{const w=ln.frame.origin,b=ln.frame.toward,x=_e(w,[b[0]-w[0],b[1]-w[1]]),z=(P,E)=>vt(x,P,-E),y=x.ax,S=x.az,M=.62,k=1.05,A=ln.wall.thickness,T=ln.wall.pierWidth,I=(P,E)=>{const[q,j]=z(P,E),R=St(q,j);jt(n,q,j,y,S,T,T,R-.28,R+k,R),jt(n,q,j,y,S,T+.06,T+.06,R+k,R+k+.05)},G=(P,E,q,j,R,D)=>{const L=z(P,E),C=z(q,j);if(Math.hypot(C[0]-L[0],C[1]-L[1])<.15)return;const F=St(L[0],L[1]),Z=St(C[0],C[1]);$e(n,L,C,D,F-.28,F+R,Z-.28,Z+R,Math.min(F,Z)),so(n,L,C,D+.05,F+R,Z+R,.05)};for(const P of ln.patios){const E=P.kind==="verge",q=E?ln.wall.vergeHeight:M,j=E?ln.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[D,L]=R;D-P.s0>.35&&G(P.s0,P.oFront,D-T*.4,P.oFront,q,j),P.s1-L>.35&&G(L+T*.4,P.oFront,P.s1,P.oFront,q,j),I(D,P.oFront),I(L,P.oFront);const C=z(D+T*.45,P.oFront),F=z(L-T*.45,P.oFront),Z=Math.min(St(C[0],C[1]),St(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){$e(v,C,F,.045,Z+.22,Z+.29),$e(v,C,F,.045,Z+.78,Z+.85);const X=7;for(let rt=0;rt<X;rt++){const at=(rt+.5)/X,wt=yt(C[0],F[0],at),_t=yt(C[1],F[1],at);jt(m,wt,_t,y,S,.065,.032,Z+.06,Z+.96)}}}else G(P.s0,P.oFront,P.s1,P.oFront,q,j);if(E||(I(P.s0,P.oFront),I(P.s1,P.oFront)),P.northWall&&G(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&G(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const D=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[L,C]=z(D,P.oFront-.55),F=St(L,C);jt(n,L,C,y,S,1.15,.42,F-.22,F+.46,F),jt(d,L,C,y,S,1.18,.44,F+.46,F+.5)}}}}function Hh(t,o){const e=o(Gh());Ch(t,o,e),Fh(t,o,e),Nh(t,o,e),Bh(t,o,e),Vh(t,o,e),$h(t,o,e),Uh(t,o,e),Oh(t,o,e)}const Z2=()=>ce({key:"e1-clay",surface:c2+`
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
}`});function kn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function yc(t,o,e,n,s,c,a,h,u){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function sa(t,o,e,n,s,c,a,h,u,v){const m=ha(o,e,s);m[0]*v[0]+m[1]*v[1]+m[2]*v[2]>=0?t.quadUV(o,e,n,s,c,a,h,u):t.quadUV(o,s,n,e,c,u,h,a)}function lo(t,o,e,n){const[s,c,a,h]=o,v=(c[2]-s[2])*(h[0]-s[0])-(c[0]-s[0])*(h[2]-s[2])>=0?[s,c,a,h]:[s,h,a,c],m=Math.min(v[0][1],v[1][1],v[2][1],v[3][1]),d=n!==void 0?Math.min(n,m-.02):void 0;Ho(t,v,Math.max(.02,e),d)}function Gr(t,o,e,n,s,c,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,v,m,d,l,i]=h>0?[o,e,n,s,c,a]:[o,n,e,s,a,c],f=ha(u,v,m),r=t.vertex(u,f,d[0],d[1]),p=t.vertex(v,f,l[0],l[1]),w=t.vertex(m,f,i[0],i[1]);t.tri(r,p,w)}function J1(t,o,e,n){if(t.length<3)return[];const s=[],c=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],v=c(h),m=c(u);if(v!==m){const d=h[o]-u[o],l=Math.abs(d)>1e-12?(e-u[o])/d:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=u[i]+l*(h[i]-u[i]),s.push(f)}v&&s.push(h)}return s}function Lo(t,o,e,n,s=[],c=(a,h)=>[a,h]){const a=r=>r.length>1&&r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1]?r.slice(0,-1):[...r],h=a(o);if(h.length<3)return;const u=s.map(a).filter(r=>r.length>=3),v=[...h,...u.flat()],m=q1.triangulateShape(h.map(([r,p])=>new co(r,p)),u.map(r=>r.map(([p,w])=>new co(p,w)))),[d,l]=Zr(h),i=Math.floor(d/e)*e,f=Math.floor(l/e)*e;for(const[r,p,w]of m){const b=[v[r],v[p],v[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-i)/e),k=Math.floor((z-i)/e),A=Math.floor((y-f)/e),T=Math.floor((S-f)/e);for(let I=M;I<=k;I++){const G=i+I*e,P=G+e;let E=J1(b,0,G,!0);if(E=J1(E,0,P,!1),!(E.length<3))for(let q=A;q<=T;q++){const j=f+q*e,R=j+e;let D=J1(E,1,j,!0);if(D=J1(D,1,R,!1),D.length<3)continue;const L=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=c(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const Z=D[F],et=D[F+1],X=[Z[0],n(Z[0],Z[1]),Z[1]],rt=[et[0],n(et[0],et[1]),et[1]];Gr(t,L,X,rt,C,c(Z[0],Z[1]),c(et[0],et[1]))}}}}}function Ro(t,o,e,n,s,c,a,h,u,v){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),d=Math.max(1,Math.ceil(Math.abs(c-s)/h));for(let l=0;l<m;l++){const i=yt(e,n,l/m),f=yt(e,n,(l+1)/m);for(let r=0;r<d;r++){const p=yt(s,c,r/d),w=yt(s,c,(r+1)/d),[b,x]=vt(o,i,p),[z,y]=vt(o,i,w),[S,M]=vt(o,f,w),[k,A]=vt(o,f,p),T=[b,u(b,x),x],I=[z,u(z,y),y],G=[S,u(S,M),M],P=[k,u(k,A),A],E=v?v(i,p,b,x):[i,p],q=v?v(i,w,z,y):[i,w],j=v?v(f,w,S,M):[f,w],R=v?v(f,p,k,A):[f,p];yc(t,T,I,G,P,E,q,j,R)}}}function T1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let c=0;for(let a=0;a<s;a++){const h=t[a],u=t[(a+1)%t.length],v=Math.hypot(u[0]-h[0],u[1]-h[1]);if(v<1e-5)continue;const m=Math.max(1,Math.ceil(v/o));for(let d=0;d<m;d++){const l=d/m;n.push({p:[yt(h[0],u[0],l),yt(h[1],u[1],l)],s:c+v*l})}c+=v}return!e&&t.length>0&&n.push({p:t[t.length-1],s:c}),n}function Rc(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const c=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],h=t[o?(s+1)%e:Math.min(e-1,s+1)];let u=a[0]-c[0],v=a[1]-c[1];const m=Math.hypot(u,v);m>1e-6&&(u/=m,v/=m);let d=h[0]-a[0],l=h[1]-a[1];const i=Math.hypot(d,l);i>1e-6&&(d/=i,l/=i);let f=m>1e-6&&i>1e-6?u+d:i>1e-6?d:u,r=m>1e-6&&i>1e-6?v+l:i>1e-6?l:v;const p=Math.hypot(f,r)||1;f/=p,r/=p;const w=-r,b=f;let x=1;if(m>1e-6&&i>1e-6){const z=-v,y=u,S=w*z+b*y;x=S>.35?So(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function ji(t,o,e,n,s,c,a,h=0,u){const v=T1(o,s,!1);if(v.length<2)return;const m=Rc(v.map(i=>i.p),!1),d=[];for(let i=0;i<=c;i++)d.push(yt(-e,n,i/c));const l=v.map((i,f)=>{const r=m[f];return d.map(p=>{const w=i.p[0]+r.nx*p*r.scale,b=i.p[1]+r.nz*p*r.scale;return[w,a(w,b),b]})});for(let i=0;i+1<l.length;i++){const f=v[i].s,r=v[i+1].s;for(let p=0;p<c;p++){const w=d[p],b=d[p+1];yc(t,l[i][p],l[i][p+1],l[i+1][p+1],l[i+1][p],[f,w],[f,b],[r,b],[r,w])}if(h>0){const p=u??t,w=l[i][0],b=l[i+1][0],x=m[i],z=[-x.nx,0,-x.nz];sa(p,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[f,0],[r,0],[r,h],[f,h],z);const y=l[i][c],S=l[i+1][c],M=[x.nx,0,x.nz];sa(p,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[f,0],[r,0],[r,h],[f,h],M)}}}function K2(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:c,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[s[0],a,s[1]],[s[0],u,s[1]],[c[0],u,c[1]],[c[0],a,c[1]]]});for(let s=0;s<e;s++){const c=n[s],a=n[(s+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(c[h],c[u],a[u],a[h])}}}function Ps(t,o,e,n,s,c,a,h=.85){const u=T1(o,h,a);if(u.length<(a?3:2))return;const v=u.map(i=>i.p),m=Rc(v,a),d=e*.5,l=v.map((i,f)=>{const r=m[f],p=r.nx*d*r.scale,w=r.nz*d*r.scale,b=[i[0]-p,i[1]-w],x=[i[0]+p,i[1]+w],z=c(b[0],b[1]),y=c(x[0],x[1]),S=Math.min(z,y)-s,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?K2(t,l):A1(t,l)}function Li(t,o,e,n,s,c){for(let a=0;a<c;a++){const h=a/c*Math.PI*2,u=(a+1)/c*Math.PI*2,v=Math.cos(h),m=Math.sin(h),d=Math.cos(u),l=Math.sin(u);for(let i=0;i+1<s.length;i++){const[f,r]=s[i],[p,w]=s[i+1];if(Math.hypot(p-f,w-r)<1e-5)continue;const b=[o+f*v,e+r,n+f*m],x=[o+p*v,e+w,n+p*m],z=[o+p*d,e+w,n+p*l],y=[o+f*d,e+r,n+f*l];if(f<1e-5&&p>1e-5){const S=ha(b,z,x),M=t.vertex(b,S,0,r),k=t.vertex(z,S,u*p,w),A=t.vertex(x,S,h*p,w);t.tri(M,k,A)}else if(p<1e-5&&f>1e-5){const S=ha(b,x,y),M=t.vertex(b,S,h*f,r),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*f,r);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*f,r],[h*p,w],[u*p,w],[u*f,r])}}}function Ri(t,o,e,n,s,c){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),u=t.vertexCount;for(let v=0;v<c;v++){const m=v/c*Math.PI*2,d=o+Math.cos(m)*s,l=n+Math.sin(m)*s;t.vertex([d,e,l],a,d,l)}for(let v=0;v<c;v++){const m=(v+1)%c;t.tri(h,u+m,u+v)}}function Bo(t){const o=t2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function lr(t,o){const e=ts(t)<0,n=Rc(t,!0),s=e?-1:1;return t.map((c,a)=>[c[0]+n[a].nx*o*s*n[a].scale,c[1]+n[a].nz*o*s*n[a].scale])}function Rs(t,o,e,n,s){const c=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(c.length<3)return;const a=ts(c)<0,h=T1(c,e,!0),u=h.length;for(let v=0;v<u;v++){const m=h[v].p,d=h[(v+1)%u].p,l=d[0]-m[0],i=d[1]-m[1],f=Math.hypot(l,i);if(f<1e-5)continue;const r=a?1:-1,p=[-i/f*r,0,l/f*r],w=n(m[0],m[1]),b=n(d[0],d[1]),x=h[v].s,z=v+1<u?h[v+1].s:x+f;sa(t,[m[0],w-s,m[1]],[d[0],b-s,d[1]],[d[0],b,d[1]],[m[0],w,m[1]],[x,0],[z,0],[z,s],[x,s],p)}}function Yh(t,o,e){if(io(t,o,e))return 0;let n=1/0;const s=e.length;for(let c=0;c<s;c++){const a=e[c],h=e[(c+1)%s];n=Math.min(n,Xr(t,o,a[0],a[1],h[0],h[1]))}return n}function Xh(t){const[o,e]=wn(t,0),n=Fn.cx,s=Fn.cz;for(let c=0;c+1<Wn.length;c++){const[a,h]=Wn[c],[u,v]=Wn[c+1],m=u-a,d=v-h,l=n*d-s*m;if(Math.abs(l)<1e-9)continue;const i=((a-o)*d-(h-e)*m)/l,f=((a-o)*s-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function Zh(t,o,e){const n=Z2(),s=P1.every(([c,a])=>Number.isFinite(c)&&Number.isFinite(a))?P1:hn.centreRowPalms.items.map(c=>c.at);{const c=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),u=o(t.concrete),v=o(t.base.lawn),m=x=>x<=134.58?-.95:x<=135.8?yt(-.95,-2.18,nn(134.58,135.8,x)):x<=140.1?-2.18:yt(-2.18,-2.02,nn(140.1,140.5,x)),d=x=>x<=134?.95:x<=135.8?yt(.95,2.02,nn(134,135.8,x)):x<=140.1?2.02:yt(2.02,1.9,nn(140.1,140.5,x)),l=x=>yt(0,.006,nn(123,124.2,x)),i=(x,z,y=0)=>{const[S,M]=Ue(x,z);return[S,St(S,M)+y,M]},f=[],r=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)f.push(yt(x,z,M/S))};r(123,134,.5),r(134,134.58,.3),r(134.58,135.8,.3),r(135.8,140.1,.45),r(140.1,140.5,.25),f.push(140.5);for(let x=0;x+1<f.length;x++){const z=f[x],y=f[x+1],S=m(z),M=d(z),k=m(y),A=d(y),T=l(z),I=l(y),G=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let D=0;D<4;D++)kn(c,i(z,G[D],T),i(z,G[D+1],T),i(y,P[D+1],I),i(y,P[D],I));const E=i(z,S,T),q=i(y,k,I),j=i(z,M,T),R=i(y,A,I);c.quad([q[0],q[1]-.45,q[2]],[E[0],E[1]-.45,E[2]],E,q),c.quad([j[0],j[1]-.45,j[2]],[R[0],R[1]-.45,R[2]],R,j)}{const z=l(140.5),y=i(140.5,m(140.5),z),S=i(140.5,d(140.5),z);c.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of p)for(let z=0;z<x.segs;z++){const y=yt(x.o0,x.o1,z/x.segs),S=yt(x.o0,x.o1,(z+1)/x.segs);lo(a,[i(x.s0,y,.011),i(x.s0,S,.011),i(x.s1,S,.011),i(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;lo(h,[i(x.s-z,x.o-y,.012),i(x.s-z,x.o+y,.012),i(x.s+z,x.o+y,.012),i(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;lo(k,[i(x.s-S,x.o-M,A),i(x.s-S,x.o+M,A),i(x.s+S,x.o+M,A),i(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const T=yt(x,z,A/M),I=yt(x,z,(A+1)/M);for(let G=0;G<k;G++){const P=yt(y,S,G/k),E=yt(y,S,(G+1)/k);kn(v,i(T,P,.004),i(T,E,.004),i(I,E,.004),i(I,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const c=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),u=o(t.base.lawn),v=o(t.plaster);ji(c,Wn,.95,.95,1,2,(b,x)=>St(b,x)+.003,.45,v);for(const b of Hl.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=_e(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=vt(y,S,0),[T,I]=vt(y,b.end,0),G=St(k,A),P=St(T,I),E=Math.max(.05,P-G),q=Math.min(G,P)-.25,j=-.95,R=b.across[1],D=(X,rt,at)=>{const[wt,_t]=vt(y,X,rt);return[wt,at,_t]};if(M[0]>S+.02){const X=G+.006;lo(c,[D(S,j,X),D(S,R,X),D(M[0],R,X),D(M[0],j,X)],.032,X-.032),lo(a,[D(S,j,X-.032),D(S,R,X-.032),D(M[0],R,X-.032),D(M[0],j,X-.032)],.1,q)}M.forEach((X,rt)=>{const at=rt+1<M.length?M[rt+1]:b.end,[wt,_t]=vt(y,at,(j+R)*.5),Bt=G+E*(rt+1)/M.length+.008,Lt=rt+1===M.length?P+.008:Math.max(Bt,St(wt,_t)+.008),Zt=Lt-.032;lo(a,[D(X,j,Zt),D(X,R,Zt),D(at,R,Zt),D(at,j,Zt)],.1,q);const e0=Math.min(X+.085,at);lo(h,[D(X,j,Lt),D(X,R,Lt),D(e0,R,Lt),D(e0,j,Lt)],.032,Zt),at>e0+.005&&lo(c,[D(e0,j,Lt),D(e0,R,Lt),D(at,R,Lt),D(at,j,Lt)],.032,Zt)});const L=R,C=.95,F=8,Z=Math.max(.1,b.end-S),et=X=>{const rt=So((X-S)/Z,0,1),[at,wt]=vt(y,X,(L+C)*.5),_t=yt(G,P,rt);return rt<=.001||rt>=.999?_t+.006:Math.max(_t,St(at,wt))+.008};for(let X=0;X<F;X++){const rt=yt(S,b.end,X/F),at=yt(S,b.end,(X+1)/F),wt=et(rt),_t=et(at);lo(c,[D(rt,L,wt),D(rt,C,wt),D(at,C,_t),D(at,L,_t)],.038),lo(a,[D(rt,L,wt-.038),D(rt,C,wt-.038),D(at,C,_t-.038),D(at,L,_t-.038)],.1,q)}}const{offset:m,thickness:d,coping:l,below:i}=u1.wall,f=u1.lawnBelowPath;for(const[b,x]of u1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=yt(b,x,M/z),A=Xh(k),T=wn(k,A),I=wn(k,m),G=wn(k,m+d),P=wn(k,Math.max(m+d+.3,A-.95)),E=St(T[0],T[1])-f,q=St(I[0],I[1]),j=Math.min(q,E)-i,R=Math.max(E,q+.08)+l;return{outer:I,inner:G,edge:P,lawnY:E,footY:j,wallTopY:R}});A1(v,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],T=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];kn(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[T[0],k.lawnY,T[1]],[k.inner[0],k.lawnY,k.inner[1]]),kn(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[T[0],k.lawnY,T[1]])}for(const S of[y[0],y[y.length-1]]){const M=T1([S.inner,S.edge],1,!1).map(A=>A.p),k=Rc(M,!1);A1(v,M.map((A,T)=>{const I=k[T].nx*.09,G=k[T].nz*.09,P=Math.min(St(A[0],A[1]),S.lawnY)-i;return{left:[A[0]-I,A[1]-G],right:[A[0]+I,A[1]+G],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const r=Bo("picasso-west-lawn-strip");Lo(u,r,1.5,(b,x)=>St(b,x)+.04),Ps(v,r,.12,.06,.45,St,!0,1);const p=Bo("picasso-west-brick-path"),w=o(t.base.terracotta);Lo(w,p,1.5,(b,x)=>St(b,x)+.012),Rs(w,p,1.5,(b,x)=>St(b,x)+.012,.45);{const b=[p[1],p[2],p[3]],x=o(t.concrete),z=o(t.base.pot);Ps(x,b,.18,.018,.22,St,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],T=b[k+1],I=Math.hypot(T[0]-A[0],T[1]-A[1]);if(I<.05)continue;const G=_e(A,[T[0]-A[0],T[1]-A[1]]),P=Math.max(1,Math.floor(I/S));for(let E=0;E<P;E++){const q=(E+.5)*(I/P)-M*.5,j=q+M,R=(D,L)=>{const[C,F]=vt(G,D,L);return[C,St(C,F)+.03,F]};lo(z,[R(q,-y),R(q,y),R(j,y),R(j,-y)],.06)}}}}{const c=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),u=o(t.concrete),v=o(t.plaster),m=o(t.base.soil),d=o(t.base.lawn),l=o(t.base.terracotta);Lo(c,La,2,(I,G)=>St(I,G)),Rs(c,La,2,(I,G)=>St(I,G),.45),Lo(c,Ra,2,(I,G)=>St(I,G)-.002),Rs(c,Ra,2,(I,G)=>St(I,G)-.002,.45);const i=(I,G)=>St(I,G)+.016,f=.11;for(const[I,G]of[[2,74],[79,97.5]]){Ro(a,Fn,I,G,2.95-f*.5,2.95+f*.5,1.2,.2,i);const P=Math.round((G-I)/2.5);for(let E=0;E<=P;E++){const q=E===P?G:I+E*2.5;Ro(a,Fn,q-f*.5,q+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[r,p]=os.centreRow.points,w=Math.hypot(p[0]-r[0],p[1]-r[1]),b=_e(r,[p[0]-r[0],p[1]-r[1]]),x=s.map(([I,G])=>V0(b,I,G)[0]),z=(I,G)=>x.some(P=>Math.abs(I-P)<G),y=Math.ceil(w/1);for(let I=0;I<y;I++){const G=yt(0,w,I/y),P=yt(0,w,(I+1)/y);z((G+P)*.5,.65)||Ro(a,b,G,P,-.06,.06,1,.2,i)}const S=Math.floor(w/2.5);for(let I=0;I<=S;I++){const G=Math.min(w,I*2.5);z(G,.85)||(Ro(a,b,G-f*.5,G+f*.5,-4.8,0,.2,1.2,i),Ro(a,b,G-f*.5,G+f*.5,0,4.8,.2,1.2,i))}const[M,k]=os.southRow.points,A=_e(M,[k[0]-M[0],k[1]-M[1]]),T=[0,3.2,6.4,8.9,11.4,14];Ro(a,A,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const I of T)Ro(a,A,I-f*.5,I+f*.5,-2.5,2.2,.2,1.2,i);for(const[I,G]of[[0,3.2],[3.2,6.4]]){const P=(I+G)*.5,E=-.25,q=.68;Ro(h,A,P-q,P+q,E-q,E+q,q,q,i);const j=(C,F)=>St(C,F)+.02,R=.09;Ro(a,A,P-q-R,P+q+R,E-q-R,E-q,q,.1,j),Ro(a,A,P-q-R,P+q+R,E+q,E+q+R,q,.1,j),Ro(a,A,P-q-R,P-q,E-q,E+q,.1,q,j),Ro(a,A,P+q,P+q+R,E-q,E+q,.1,q,j);const D=(C,F)=>{const[Z,et]=vt(A,P-C,E+F);return[Z,j(Z,et),et]},L=(C,F,Z,et)=>{kn(a,D(C,Z),D(F,Z),D(F,et),D(C,et))};{const X=D(-.1,.34);for(let rt=0;rt<8;rt++){const at=rt/8*Math.PI*2,wt=(rt+1)/8*Math.PI*2,_t=D(-.1+Math.cos(at)*.075,.34+Math.sin(at)*.075),Bt=D(-.1+Math.cos(wt)*.075,.34+Math.sin(wt)*.075);Gr(a,X,_t,Bt,[X[0],X[2]],[_t[0],_t[2]],[Bt[0],Bt[2]])}}L(-.14,-.055,-.04,.23),L(-.08,.16,.07,.145),L(-.14,.21,-.06,.02),kn(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),L(.26,.4,-.34,-.265);{const X=115*Math.PI/180,rt=348*Math.PI/180,at=12;for(let wt=0;wt<at;wt++){const _t=yt(X,rt,wt/at),Bt=yt(X,rt,(wt+1)/at),Lt=Math.cos(_t),Zt=Math.sin(_t),e0=Math.cos(Bt),i0=Math.sin(Bt);kn(a,D(-.1+Lt*.14,-.17+Zt*.14),D(-.1+Lt*.22,-.17+Zt*.22),D(-.1+e0*.22,-.17+i0*.22),D(-.1+e0*.14,-.17+i0*.14))}}}{const q=Z=>-.32*Math.sin(So((Z-1.5)/7,0,1)*Math.PI),j=Z=>{const[et,X]=vt(A,Z,1.95),rt=St(et,X)+.008,at=2.38+q(Z),wt=Math.max(at+.92,3.28),[_t,Bt]=vt(A,Z,at),[Lt,Zt]=vt(A,Z,wt),e0=Math.max(St(_t,Bt)+.28,St(Lt,Zt)+.16);return{yFoot:rt,yTop:e0}},R=j(2.452),D=j(3.948),L=Math.min(R.yFoot,D.yFoot)-.14,C=(Z,et,X,rt)=>{const[at,wt]=vt(A,Z,et);return[at,yt(rt.yFoot,rt.yTop,X),wt]},F=4;for(let Z=0;Z<F;Z++){const et=Z/F,X=(Z+1)/F,rt=yt(1.95,3.25,et),at=yt(1.95,3.25,X);lo(u,[C(2.452,rt,et,R),C(2.452,at,X,R),C(3.948,at,X,D),C(3.948,rt,et,D)],.14,L)}}{const[I,G]=yo.binYard.front,P=_e(I,[G[0]-I[0],G[1]-I[1]]);Ro(a,P,5.2,7.3,-2.35,-2.25,1,.1,i),Ro(a,P,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const G=d2,E=G-.24,[q,j]=pc,R=Array.from({length:36},(F,Z)=>{const et=Z/36*Math.PI*2,X=Math.cos(et),rt=Math.sin(et),at=[q+X*G,j+rt*G],wt=[q+X*E,j+rt*E],_t=St(at[0],at[1]),Bt=St(wt[0],wt[1]);return{left:at,right:wt,base:Math.min(_t,Bt)-.12,top:Math.max(_t,Bt)+.18}});K2(v,R);const D=3,L=(F,Z)=>{const et=Z/36*Math.PI*2,X=q+Math.cos(et)*F,rt=j+Math.sin(et)*F;return[X,St(X,rt)+.14,rt]},C=[q,St(q,j)+.14,j];for(let F=0;F<36;F++){const Z=(F+1)%36,et=(E+.02)/D,X=L(et,F),rt=L(et,Z);Gr(m,C,rt,X,[q,j],[rt[0],rt[2]],[X[0],X[2]]);for(let at=1;at<D;at++){const wt=(E+.02)*at/D,_t=(E+.02)*(at+1)/D;kn(m,L(wt,F),L(_t,F),L(_t,Z),L(wt,Z))}}}for(const[I,G]of s){const P={ox:I,oz:G,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},E=.44,q=[vt(P,-E,-E),vt(P,E,-E),vt(P,E,E),vt(P,-E,E)];Ps(v,q,.12,.16,.1,St,!0,.5);const j=.4,R=St(I,G)+.13,D=(L,C)=>{const[F,Z]=vt(P,L,C);return[F,R,Z]};lo(m,[D(-j,-j),D(-j,j),D(j,j),D(j,-j)],.14)}{const I=Bo("picasso-gatehouse-island"),G=Bo("picasso-gatehouse-lawn");Lo(l,I,1.5,(E,q)=>St(E,q)+.15),Ps(v,I,.18,.165,.12,St,!0,.8),Lo(d,G,1.2,(E,q)=>St(E,q)+.195),Ps(v,G,.14,.215,.08,St,!0,.8);const P=Bo("picasso-entry-planter");Lo(m,P,1,(E,q)=>St(E,q)+.22),Ps(v,P,.18,.25,.12,St,!0,.7)}}{const c=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),u=o(t.base.soil),v=o(t.gravel),m=o(t.base.coping),d=o(t.base.poolTile),[l,i]=os.southRow.points,f=_e(l,[i[0]-l[0],i[1]-l[1]]),r=[-f.cx,0,-f.cz],p=-1.2,w=2.45,b=3.95,x=13.4,z=q=>{const j=So((q-1.5)/7,0,1);return-.32*Math.sin(j*Math.PI)},y=q=>{const j=2.38+z(q),R=j+.44,D=Math.max(R+.48,3.28),[L,C]=vt(f,q,j),[F,Z]=vt(f,q,R),[et,X]=vt(f,q,D),rt=St(L,C),at=Math.max(rt+.28,St(et,X)+.16),wt=(rt+at)*.5;return{c1:j,c2:R,c3:D,x1:L,z1:C,x2:F,z2:Z,x3:et,z3:X,y0:rt,y1:wt,y2:at}},S=[[p,w,8],[b,x,20]];for(const[q,j,R]of S){for(let D=0;D<R;D++){const L=yt(q,j,D/R),C=yt(q,j,(D+1)/R),F=y(L),Z=y(C);sa(c,[F.x1,F.y0-.02,F.z1],[Z.x1,Z.y0-.02,Z.z1],[Z.x1,Z.y1-.025,Z.z1],[F.x1,F.y1-.025,F.z1],[L,0],[C,0],[C,.154],[L,.154],r);const[et,X]=vt(f,L,F.c1-.02),[rt,at]=vt(f,C,Z.c1-.02);lo(a,[[et,F.y1,X],[F.x2,F.y1,F.z2],[Z.x2,Z.y1,Z.z2],[rt,Z.y1,at]],.032),sa(c,[F.x2,F.y1,F.z2],[Z.x2,Z.y1,Z.z2],[Z.x2,Z.y2-.025,Z.z2],[F.x2,F.y2-.025,F.z2],[L,0],[C,0],[C,.154],[L,.154],r);const[wt,_t]=vt(f,L,F.c2-.02),[Bt,Lt]=vt(f,C,Z.c2-.02);lo(a,[[wt,F.y2,_t],[F.x3,F.y2,F.z3],[Z.x3,Z.y2,Z.z3],[Bt,Z.y2,Lt]],.035)}for(const[D,L]of[[q,q+.06],[j-.06,j]]){const C=y(D),F=y(L),Z=Math.min(C.y0,F.y0)-.14,et=(X,rt,at)=>{const[wt,_t]=vt(f,X,rt);return[wt,at,_t]};lo(h,[et(D,C.c1+.004,C.y1-.025),et(D,C.c2+.004,C.y1-.025),et(L,F.c2+.004,F.y1-.025),et(L,F.c1+.004,F.y1-.025)],.12,Z),lo(h,[et(D,C.c2+.004,C.y2-.025),et(D,C.c3,C.y2-.025),et(L,F.c3,F.y2-.025),et(L,F.c2+.004,F.y2-.025)],.14,Z)}}const M=ls.parterre.corners,k=Bo("picasso-formal-garden-courtyard"),[A]=V0(f,Js[0][0],Js[0][1]),[T]=V0(f,Js[1][0],Js[1][1]),I=[vt(f,A,3.25),vt(f,T,3.25),k[1],k[0],k[10],k[9],Js[3],Js[4]],G=(q,j)=>{const[R,D]=V0(f,q,j),L=St(q,j);if(R>=p-.5&&R<=x+.5&&D<5.65){const C=y(So(R,p,x)),F=Math.max(.02,C.y2-St(C.x3,C.z3));return L+yt(F,.02,nn(3.25,5.65,D))}return L+.02};Lo(a,I,1.8,G),Rs(a,I,1.8,G,.45),Lo(a,k,1.8,(q,j)=>St(q,j)+.02,[M]),Rs(a,k,1.8,(q,j)=>St(q,j)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ps(h,P,.2,.24,.12,St,!0,.7),Lo(u,lr(P,.08),1,(q,j)=>St(q,j)+.18);const E=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ps(h,E,.2,.24,.12,St,!0,.7),Lo(u,lr(E,.08),1,(q,j)=>St(q,j)+.18),Ps(h,M,ls.parterre.kerb.width,ls.parterre.kerb.height,.14,St,!0,.9),Lo(v,lr(M,ls.parterre.kerb.width*.45),1.5,(q,j)=>St(q,j)+.04);{const{centre:q,outerRadius:j,rimHeight:R,tierHeight:D}=ls.parterre.fountain,[L,C]=q,F=St(L,C)+.04,Z=j-.2,et=[[j+.04,-.1],[j,R-.06],[j+.05,R-.05],[j+.05,R],[Z-.02,R],[Z-.02,R-.06],[Z,R-.06],[Z,.08]];Li(m,L,F,C,et,32),Ri(d,L,F+R-.08,C,Z-.01,32),Li(m,L,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Ri(d,L,F+.92,C,.56,24)}}{const c=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),u=o(t.base.junctionStone),v=o(t.base.ironBlack),m=o(t.castIronGrate),d=o(t.base.terracotta),l=[fc[0],...hc];ji(c,l,3.2,3.2,1.5,4,St,.45),Ro(c,vs,0,24,-12,-3,2,2.25,(x,z)=>St(x,z)-.005,(x,z,y,S)=>[y,S]);const i=Bo("picasso-hotel-apron");Lo(c,i,2,(x,z)=>St(x,z)-.004),Rs(c,i,2,(x,z)=>St(x,z)-.004,.45);const f=Bo("picasso-beach-road-forecourt");Lo(c,f,2,(x,z)=>St(x,z)-.004),Rs(c,f,2,(x,z)=>St(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=S1(y,S),[k,A]=vo(So(M,24,68),7.2);return Math.min(St(y,S),St(k,A)+.08)-.007};Lo(c,x,1.5,z),Rs(c,x,1.5,z,.55)}const r=Bo("picasso-service-pavement");Lo(a,r,1.2,(x,z)=>St(x,z)+.12),Rs(a,r,1.2,(x,z)=>St(x,z)+.12,.48);const p=[r[0],r[14],r[13],r[12]];Ps(u,p,.14,.125,.45,St,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,T,I]=x[M],[G,P,E,q]=x[M+1],j=Math.max(2,Math.ceil((G-k)/1.4));for(let R=0;R<j;R++){const D=R/j,L=(R+1)/j,C=yt(k,G,D),F=yt(k,G,L),Z=yt(A,P,D),et=yt(A,P,L),X=yt(T,E,D),rt=yt(T,E,L),at=St(...vo(C,Z))+yt(I,q,D),wt=St(...vo(F,et))+yt(I,q,L),[_t,Bt]=vo(C,Z),[Lt,Zt]=vo(F,et),[e0,i0]=vo(C,X),[R0,h0]=vo(F,rt);M===0&&R===0&&z.push([_t,Bt]),z.push([Lt,Zt]),lo(a,[[e0,at,i0],[_t,at,Bt],[Lt,wt,Zt],[R0,wt,h0]],.52)}}Ps(u,z,.14,.09,.48,St,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],T=Math.hypot(A[0]-k[0],A[1]-k[1]);if(T<.05)continue;const I=_e(k,[A[0]-k[0],A[1]-k[1]]),G=Math.max(2,Math.ceil(T/1.4));for(let P=0;P<G;P++){const E=yt(0,T,P/G),q=yt(0,T,(P+1)/G),[j,R]=vt(I,E,-.78),[D,L]=vt(I,q,-.78),[C,F]=vt(I,E,.3),[Z,et]=vt(I,q,.3),X=St(j,R)+.06,rt=St(D,L)+.06;P===0&&S.push([j,R]),S.push([D,L]),lo(a,[[C,X,F],[j,X,R],[D,rt,L],[Z,rt,et]],.52)}}Ps(u,S,.14,.07,.48,St,!1,.8)}{const x=yo.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,T)=>{const[I,G]=vo(k,A);return[I,St(I,G)+T,G]};for(let k=0;k<S;k++){const A=yt(x.to,x.from,k/S),T=yt(x.to,x.from,(k+1)/S),I=yt(.01,x.rise,k/S),G=yt(.01,x.rise,(k+1)/S);lo(a,[M(A,y,I),M(A,z,I),M(T,z,G),M(T,y,G)],.14)}lo(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Bo("picasso-beach-lane-concrete");Lo(a,w,1.6,(x,z)=>St(x,z)-.008),Rs(a,w,1.6,(x,z)=>St(x,z)-.008,.45),Ro(h,_a,0,qa,-1.7,1.7,1,.85,(x,z)=>St(x,z)+.004,(x,z)=>[x,-z]);{const x=qa-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,T]=Zs(S,M);return[A,St(A,T)+k,T]};for(let S=0;S<z;S++){const M=yt(0,x,S/z),k=yt(0,x,(S+1)/z);lo(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}Ps(u,[Zs(0,-1.65),Zs(x,-1.65)],.14,.125,.45,St,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,T=z+M,I=x-k,G=x+k,P=(C,F,Z)=>{const[et,X]=Zs(C,F);return[et,St(et,X)+Z,X]},E=.035,q=Math.max(4,Math.round(y/.5));lo(v,[P(I,T,.008),P(I,A,.008),P(G,A,.008),P(G,T,.008)],.045),lo(v,[P(I,T,.015),P(I,A,.015),P(I+E,A,.015),P(I+E,T,.015)],.04),lo(v,[P(G-E,T,.015),P(G-E,A,.015),P(G,A,.015),P(G,T,.015)],.04),lo(v,[P(I,A+E,.015),P(I,A,.015),P(G,A,.015),P(G,A+E,.015)],.04),lo(v,[P(I,T,.015),P(I,T-E,.015),P(G,T-E,.015),P(G,T,.015)],.04);const j=A+E,R=T-E,D=I+E,L=G-E;for(let C=0;C<q;C++){const F=yt(j,R,C/q),Z=yt(j,R,(C+1)/q),et=C/q*y,X=(C+1)/q*y;yc(m,P(D,F,.016),P(D,Z,.016),P(L,Z,.016),P(L,F,.016),[et,0],[X,0],[X,.5],[et,.5])}};b(16,0,3.3,.38);{const[x,z]=bn.mouth.grate.centre,[y,S]=V0(_a,x,z);b(y,-S,bn.mouth.grate.length,bn.mouth.grate.width)}Ro(d,_a,34.95,qa,-5.5,6.5,.55,.85,(x,z)=>St(x,z)-.02,(x,z,y,S)=>[y,S]),Ro(d,_a,qa,40,-5.5,6.5,.85,.85,(x,z)=>St(x,z)+.003,(x,z,y,S)=>[y,S]),Rs(d,[Zs(34.95,5.5),Zs(34.95,-6.5),Zs(40,-6.5),Zs(40,5.5)],1.5,(x,z)=>St(x,z)-.02,.45)}{const c=o(e),a=[fc[0],...hc],h=[Ue(123,0),Ue(140.5,0)],u=Bo("picasso-service-pavement"),v=[La,Ra,Js,Bo("picasso-formal-garden-courtyard"),u,Bo("picasso-hotel-apron"),Bo("picasso-beach-road-forecourt"),Bo("picasso-beach-lane-concrete"),Bo("picasso-west-lawn-strip"),Bo("picasso-west-brick-path")],m=(z,y)=>{let S=Math.min(Math.max(0,ms(z,y,a)-3.2),Math.max(0,ms(z,y,Wn)-1),Math.max(0,ms(z,y,k1)-3),Math.max(0,ms(z,y,h)-2.2));if(S>0){for(const j of v)if(S=Math.min(S,Yh(z,y,j)),S===0)break}const M=nn(-112,-118,z)*nn(-32,-38,y),k=yt(.1,.12,M);let A=S<=4?.35:yt(.35,k,nn(4,8,S)),T=St(z,y);const[I,G]=S1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,E=I>=20&&I<=78&&G>=-4&&G<=8;if((P||E)&&(A=Math.max(A,.45),E||G<=9.5)){const[j,R]=vo(So(I,20,74),7.5);T=Math.min(T,St(j,R))}let q=T-A;return y>=100&&z>=10?q=Math.min(q,-2.65):y>=102.5&&z>=-60&&(q=Math.min(q,-2.05)),q},d=Ue(123,-6),l=Ue(123,3),i=Math.max(-75,Ue(123,0)[0]+18),f=[d,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,$o.z0],[$o.x1,$o.z0],[$o.x1,$o.z1],[-84,$o.z1],[-84,34],l];Lo(c,f,2,m,[u]);const r=(z,y,S)=>{const M=T1(z,y,!1),k=(A,T,I,G,P,E,q,j,R)=>{const D=Math.max(P,q),L=Math.max(E,j),C=Math.min(P,q)-.04,F=Math.min(E,j)-.04,et=P+E>=q+j?R:[-R[0],0,-R[2]];sa(c,[A[0],C,A[1]],[T[0],F,T[1]],[T[0],L,T[1]],[A[0],D,A[1]],[I,C],[G,F],[G,L],[I,D],et)};for(let A=0;A+1<M.length;A++){const T=M[A].p,I=M[A+1].p,G=M[A].s,P=M[A+1].s,E=I[0]-T[0],q=I[1]-T[1],j=Math.hypot(E,q);if(j<1e-5)continue;const R=[-q/j,0,E/j],D=m(T[0],T[1]),L=m(I[0],I[1]),C=S(T[0],T[1]),F=S(I[0],I[1]),Z=D-C,et=L-F;if(Z*et<-1e-6){const X=-Z/(et-Z),rt=[yt(T[0],I[0],X),yt(T[1],I[1],X)],at=yt(G,P,X),wt=yt(D,L,X);k(T,rt,G,at,D,wt,C,wt,R),k(rt,I,at,P,wt,L,wt,F,R)}else k(T,I,G,P,D,L,C,F,R)}};r([[-145,-35],[-118,-35],d],1,()=>0),r([l,[-84,34],[-84,$o.z1],[i,$o.z1]],1,()=>0);const p=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>Ue(123,z)),x=z=>z<=-5?yt(0,p,So(z+6,0,1)):z>=2?yt(p,0,So(z-2,0,1)):p;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],T=k[1]-M[1],I=Math.hypot(A,T);if(I<1e-5)continue;const G=[-T/I,0,A/I],P=m(M[0],M[1]),E=m(k[0],k[1]),q=x(y),j=x(S),R=P-q,D=E-j,L=(C,F,Z,et,X,rt,at,wt)=>{const _t=Math.max(X,at),Bt=Math.max(rt,wt),Lt=Math.min(X,at)-.04,Zt=Math.min(rt,wt)-.04,e0=X+rt>=at+wt?G:[-G[0],0,-G[2]];sa(c,[C[0],Lt,C[1]],[F[0],Zt,F[1]],[F[0],Bt,F[1]],[C[0],_t,C[1]],[Z,Lt],[et,Zt],[et,Bt],[Z,_t],e0)};if(R*D<-1e-6){const C=-R/(D-R),F=[yt(M[0],k[0],C),yt(M[1],k[1],C)],Z=yt(y,S,C),et=yt(P,E,C);L(M,F,y,Z,P,et,q,et),L(F,k,Z,S,et,E,et,j)}else L(M,k,y,S,P,E,q,j)}}{const c=o(t.sea),a=-120,h=220,u=106,v=330,m=-2.6,d=1.2,l=12,i=8;for(let f=0;f<l;f++){const r=yt(a,h,f/l),p=yt(a,h,(f+1)/l);for(let w=0;w<i;w++){const b=yt(u,v,w/i),x=yt(u,v,(w+1)/i),z=yt(m,d,w/i),y=yt(m,d,(w+1)/i);yc(c,[r,z,b],[p,z,b],[p,y,x],[r,y,x],[r,b],[p,b],[p,x],[r,x])}}}}const Ao=`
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
`;function Kh(t){if(typeof document>"u")return new n2({color:14540253,roughness:.55});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<o.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new _1(o);return s.colorSpace=Tc,s.anisotropy=4,ce({key:"x3-sign",params:{map:s},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function Jh(t){const o=new Map,e=T=>{let I=o.get(T);return I||(I=Kh(T),o.set(T,I)),I},n=ce({key:"x3-asphalt",surface:Ao+`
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
}`}),s=ce({key:"x3-stripe",surface:Ao+`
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
}`}),c=ce({key:"x3-blue-paint",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=ce({key:"x3-concrete",surface:Ao+`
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
}`}),h=ce({key:"x3-lane-concrete",surface:Ao+`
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
}`}),u=ce({key:"x3-azulejo",surface:Ao+`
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
}`}),v=ce({key:"x3-gravel",surface:Ao+`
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
}`}),m=ce({key:"x3-bin-dado",surface:Ao+`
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
}`}),d=ce({key:"x3-plaster",surface:Ao+`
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
}`}),l=ce({key:"x3-sandstone",surface:Ao+`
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
}`}),i=ce({key:"x3-red-stripe",surface:Ao+`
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
}`}),f=ce({key:"x3-blue-bollard",surface:Ao+`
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
}`}),r=ce({key:"x3-car-paint",surface:Ao+`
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
}`}),p=ce({key:"x3-car-glass",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=ce({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=ce({key:"x3-yellow-bin",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=ce({key:"x3-green-igloo",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=ce({key:"x3-grey-bin",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=ce({key:"x3-maroon-metal",surface:Ao+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=ce({key:"x3-foliage",params:{side:Yo},translucency:!0,surface:Ao+`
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
}`}),M=ce({key:"x3-sea",surface:`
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
}`}),k=ce({key:"x3-breeze-block",surface:Ao+`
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
}`}),A=ce({key:"x3-cast-grate",surface:Ao+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:c,concrete:a,laneConcrete:h,azulejo:u,gravel:v,binDado:m,plaster:d,sandstone:l,redStripe:i,blueBollard:f,carPaint:r,carGlass:p,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const zt=(t,o,e)=>new ft(t,o,e);function Qh(t,o,e){let n=e[0],s=1/0;for(let c=0;c+1<e.length;c++){const[a,h]=e[c],[u,v]=e[c+1],m=u-a,d=v-h,l=m*m+d*d,i=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-h)*d)/l)):0,f=a+m*i,r=h+d*i,p=(t-f)*(t-f)+(o-r)*(o-r);p<s&&(s=p,n=[f,r])}return n}function hr(t,o){const[e,n]=Qh(t,o,Wn);return St(e,n)-.03}function ao(t,o,e,n,s,c,a,h,u,v,m){const d=-s,l=n,i=(f,r,p)=>[o+n*f+d*p,r,e+s*f+l*p];t.quad(i(c,v,u),i(a,v,u),i(a,m,u),i(c,m,u)),t.quad(i(a,v,h),i(c,v,h),i(c,m,h),i(a,m,h)),t.quad(i(a,v,u),i(a,v,h),i(a,m,h),i(a,m,u)),t.quad(i(c,v,h),i(c,v,u),i(c,m,u),i(c,m,h)),t.quad(i(c,m,u),i(a,m,u),i(a,m,h),i(c,m,h)),t.quad(i(c,v,h),i(a,v,h),i(a,v,u),i(c,v,u))}function fs(t,o,e){const[n,s,c,a]=o,[h,u,v,m]=e;t.quad(a,c,v,m),t.quad(s,n,h,u),t.quad(c,s,u,v),t.quad(n,a,m,h),t.quad(m,v,u,h),t.quad(n,s,c,a)}function Cc(t,o,e,n,s,c,a,h){const u=new ft(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),v=o.clone().add(new ft(Math.cos(e)*n,c-a,Math.sin(e)*n)),m=o.clone().lerp(v,.48);m.y+=a*.28,t.seed=h,t.quad(Xe(o),Xe(m.clone().add(u)),Xe(v),Xe(m.sub(u)))}function fo(t,o,e,n,s,c,a,h){const u=e.clone().normalize(),v=Math.abs(u.y)>.92?zt(1,0,0):zt(0,1,0),m=u.clone().cross(v).normalize(),d=m.clone().cross(u).normalize(),l=Math.cos(c),i=Math.sin(c),f=m.clone().multiplyScalar(l).addScaledVector(d,i).multiplyScalar(s*.5),r=d.clone().multiplyScalar(l).addScaledVector(m,-i),p=o.clone().addScaledVector(u,n),w=o.clone().addScaledVector(u,n*.48).addScaledVector(r,a);t.seed=h,t.quad(Xe(o),Xe(w.clone().add(f)),Xe(p),Xe(w.clone().sub(f)))}function Mc(t,o,e,n,s,c,a,h,u,v,m){const d=n.clone().addScaledVector(s,c);a0(t,n,d,.011,.004,4);for(let l=0;l<u;l++){const i=.25+.75*l/Math.max(1,u-1),f=n.clone().lerp(d,i),r=l*2.39996+e()*.55,p=a*g(e,.78,1.22),w=h*g(e,.8,1.2),b=p*g(e,.22,.65),x=p*g(e,.16,.44);Cc(o,f,r,p,w,b,x,g(e,v,m))}}function an(t,o,e,n,s,c,a,h=18,u){const v=u??St(s,c),m=n()*Math.PI*2,d=g(n,.18,.52),l=11;let i=zt(s,v-.18,c);for(let p=1;p<=l;p++){const w=p/l,b=Math.sin(w*Math.PI*.78)*d,x=zt(s+Math.cos(m)*b,v-.18+(a+.18)*w,c+Math.sin(m)*b),z=yt(.29,.145,(p-1)/l)*(p===1?1.12:1),y=yt(.29,.145,w)*(1+.05*(p%2*2-1));a0(t,i,x,z,y,7),i=x}const f=i.clone().add(zt(0,.34,0));a0(t,i.clone().add(zt(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const w=p/6*Math.PI*2+n()*.3,b=i.clone().add(zt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=i.clone().add(zt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));a0(t,b,x,.036,.012,4)}const r=i.clone().add(zt(0,.18,0));for(let p=0;p<h;p++){const w=p<5?0:p<12?1:2,b=p*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*g(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,T=5;let I=r.clone();for(let G=1;G<=T;G++){const P=G/T,E=Math.sin(P*Math.PI*.85)*k+P*P*A,q=r.clone().add(zt(x*M*P,E,z*M*P));a0(o,I,q,yt(.028,.008,(G-1)/T),yt(.028,.005,P),4);const j=G===1?1:2;for(let R=0;R<j;R++){const D=(R+.5)/j,L=(G-1+D)/T;if(L<.16)continue;const C=I.clone().lerp(q,D),F=Math.sin(Math.min(1,(L-.12)/.88)*Math.PI),Z=(.36+.44*F)*g(n,.88,1.12),et=.055+.03*F,X=g(n,.55,.88);for(const rt of[-1,1]){const at=zt(y*rt*.76+x*.48,.24-.55*L,S*rt*.76+z*.48).normalize(),wt=C.clone().addScaledVector(at,Z*.52);wt.y+=.05;const _t=C.clone().addScaledVector(at,Z);_t.y-=Z*.36;const Bt=zt(x*et*.5,.02,z*et*.5);e.seed=X,e.quad(Xe(C),Xe(wt.clone().add(Bt)),Xe(_t),Xe(wt.clone().sub(Bt)))}}I=q}}}function wa(t,o,e,n,s,c,a,h=0){const u=St(s,c)+h,v=1.05*a,m=zt(s,u-.16-h,c),d=zt(s+g(n,-.06,.06),u+v,c+g(n,-.06,.06));a0(t,m,d,.19*a,.15*a,7);const l=13;for(let i=0;i<l;i++){const f=i*2.39996+n()*.25,r=i<4?.88:i<9?.52:.16,p=(.72+n()*.28)*a,w=Math.cos(f),b=Math.sin(f),x=d.clone().add(zt(w*p*Math.cos(r),Math.sin(r)*p,b*p*Math.cos(r)));a0(o,d,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=f+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;Cc(e,x,S,M,.095*a,k,A,g(n,.42,.78))}}}function tf(t,o,e,n,s,c,a=.16){const h=St(n,s),u=h+a,v=zt(n,u+.68,s);a0(t,zt(n,h-.15,s),v,.19,.135,8);const m=zt(n,u+c,s);a0(o,v.clone().add(zt(0,-.06,0)),m,.115,.062,6);for(let d=0;d<18;d++){const l=d*2.39996+g(e,-.18,.18),i=d/18,f=zt(n+Math.cos(l)*.05,u+.56+i*.55,s+Math.sin(l)*.05),r=.28+g(e,.14,.62),p=n+Math.cos(l)*r,w=s+Math.sin(l)*r,b=zt(p,f.y+g(e,.16,.34),w),x=u+c*g(e,.62,.98),z=zt(p+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(a0(o,f,b,.088,.072,6),a0(o,b,z,.074,.042,6),d%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=zt(S,y.y+.16,M),A=zt(S,x-g(e,.12,.36),M);a0(o,y,k,.058,.048,6),a0(o,k,A,.05,.03,6)}}}function fr(t,o,e,n,s,c,a=0){const h=St(n,s),u=zt(n,h+a+.42*c,s);a0(t,zt(n,h-.14,s),u,.085*c,.065*c,6);for(let v=0;v<20;v++){const m=v/20,d=v*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*c,i=(.58*m-.06)*c,f=.07*c,r=u.clone().add(zt(0,(m-.5)*.14*c,0));Cc(o,r,d,l,.075*c,i,f,g(e,.32,.65))}}function zc(t,o,e,n,s,c=20,a=1,h=1){const u=s.length;if(u<2)return;const v=[];for(let l=0;l<u;l++){const i=s[Math.max(0,l-1)],f=s[Math.min(u-1,l+1)],r=f[0]-i[0],p=f[1]-i[1],w=Math.hypot(r,p)||1;v.push([p/w,-r/w])}const m=c+1,d=t.vertexCount;for(let l=0;l<u;l++){const[i,f]=s[l],[r,p]=v[l],w=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let b=0;b<=c;b++){const x=b/c*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/c*a;t.vertex([o+z*i,e+f,n+y*i],i<1e-5?[0,p>=0?1:-1,0]:[z*r,p,y*r],S,w)}}for(let l=0;l+1<u;l++)for(let i=0;i<c;i++){const f=d+l*m+i,r=d+l*m+i+1,p=d+(l+1)*m+i,w=d+(l+1)*m+i+1;t.tri(r,f,p),t.tri(r,p,w)}}function xa(t,o,e,n,s,c,a,h=10,u=6){const v=h+1,m=t.vertexCount;for(let d=0;d<=u;d++){const l=-Math.PI*.5+d/u*Math.PI,i=Math.cos(l),f=Math.sin(l);for(let r=0;r<=h;r++){const p=r/h*Math.PI*2,w=Math.cos(p),b=Math.sin(p),x=w*i,z=f,y=b*i;t.vertex([o+x*s,e+z*c,n+y*a],[x,z,y],r/h,d/u)}}for(let d=0;d<u;d++)for(let l=0;l<h;l++){const i=m+d*v+l,f=m+d*v+l+1,r=m+(d+1)*v+l,p=m+(d+1)*v+l+1;t.tri(f,i,r),t.tri(f,r,p)}}function ef(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const c=[];o||c.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],v=n[(h+1)%n.length];c.push([u[0]*.75+v[0]*.25,u[1]*.75+v[1]*.25]),c.push([u[0]*.25+v[0]*.75,u[1]*.25+v[1]*.75])}o||c.push(n[n.length-1]),n=c}return n}function ba(t,o,e,n,s,c,a,h=0,u=.12,v=.38,m=2,d=St){const l=m>0?ef(n,a,m):[...n],i=l.length;if(i<(a?3:2))return;const r=s*.82*.5,p=c*.93,w=Math.min(.1,p*.2),b=Math.min(.075,r*.28),x=[];for(let M=0;M<i;M++){const k=l[a?(M-1+i)%i:Math.max(0,M-1)],A=l[M],T=l[a?(M+1)%i:Math.min(i-1,M+1)];let I=A[0]-k[0],G=A[1]-k[1];const P=Math.hypot(I,G);P>1e-6&&(I/=P,G/=P);let E=T[0]-A[0],q=T[1]-A[1];const j=Math.hypot(E,q);j>1e-6&&(E/=j,q/=j);let R=P>1e-6&&j>1e-6?I+E:j>1e-6?E:I,D=P>1e-6&&j>1e-6?G+q:j>1e-6?q:G;const L=Math.hypot(R,D)||1;R/=L,D/=L;const C=-D,F=R;let Z=1;if(P>1e-6&&j>1e-6){const et=C*-G+F*I;Z=et>.4?Math.min(1.35,1/et):1.35}x.push({rx:C,rz:F,scale:Z})}const z=l.map(([M,k])=>d(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?i:i-1;for(let M=0;M<S;M++){const k=(M+1)%i,A=z[M]-.14,T=z[k]-.14,I=z[M]+h+p,G=z[k]+h+p,P=I-w,E=G-w;t.quad(y(M,r,A),y(k,r,T),y(k,r*.96,E),y(M,r*.96,P)),t.quad(y(M,r*.96,P),y(k,r*.96,E),y(k,r-b,G),y(M,r-b,I)),t.quad(y(k,-r,T),y(M,-r,A),y(M,-r*.96,P),y(k,-r*.96,E)),t.quad(y(k,-r*.96,E),y(M,-r*.96,P),y(M,-(r-b),I),y(k,-(r-b),G)),t.quad(y(M,-(r-b),I),y(M,r-b,I),y(k,r-b,G),y(k,-(r-b),G)),t.quad(y(M,r,A),y(M,-r,A),y(k,-r,T),y(k,r,T))}if(!a){const M=z[0]-.14,k=z[0]+h+p;t.quad(y(0,-r,M),y(0,r,M),y(0,r-b,k),y(0,-(r-b),k));const A=i-1,T=z[A]-.14,I=z[A]+h+p;t.quad(y(A,r,T),y(A,-r,T),y(A,-(r-b),I),y(A,r-b,I))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%i],T=A[0]-k[0],I=A[1]-k[1],G=Math.hypot(T,I);if(G<.04)continue;const P=T/G,E=I/G,q=-E,j=P,R=Math.max(1,Math.round(G/.19));for(let D=0;D<R;D++){const L=(D+.5+g(e,-.22,.22))/R,C=k[0]+T*L,F=k[1]+I*L,Z=d(C,F)+h,et=c>.9?4:3;for(const X of[-1,1])for(let rt=0;rt<et;rt++){const at=(rt+.5+g(e,-.2,.2))/et,wt=Z+c*(.08+.84*at),_t=X*r*(rt===et-1?.88:.98),Bt=zt(C+q*_t,wt,F+j*_t),Lt=zt(q*X*g(e,.45,.95)+P*g(e,-.75,.75),g(e,-.22,.62),j*X*g(e,.45,.95)+E*g(e,-.75,.75));fo(o,Bt,Lt,g(e,.12,.19),g(e,.08,.13),g(e,-1.1,1.1),.02,g(e,u,v))}for(const X of[-.6,0,.6]){const rt=X*r+g(e,-.04,.04),at=zt(C+q*rt,Z+c*g(e,.88,.97),F+j*rt),wt=zt(q*g(e,-.65,.65)+P*g(e,-.75,.75),g(e,.28,.8),j*g(e,-.65,.65)+E*g(e,-.75,.75));fo(o,at,wt,g(e,.13,.2),g(e,.09,.14),g(e,-1.2,1.2),.022,g(e,u,v))}}}}function ya(t,o,e,n,s,c,a=0){const h=St(n,s)+a,u=zt(n,h-.14,s),v=16;for(let m=0;m<v;m++){const d=m<6?0:m<12?1:2,l=m*2.39996+g(e,-.22,.22),i=(d===0?.22:d===1?.52:.76)*c*g(e,.82,1.18),f=(d===0?1.42:d===1?1.12:.78)*c*g(e,.86,1.14),r=Math.cos(l),p=Math.sin(l),w=zt(n+r*i,h+f,s+p*i);a0(t,u,w,.026*c,.015*c,5);const b=(d===0?.78:d===1?.88:.74)*c*g(e,.88,1.14),x=(.28+.08*(1-d*.2))*c*g(e,.88,1.14),z=zt(r*.82,d===0?.72:d===1?.42:.16,p*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=zt(r*.94,d===0?.24:d===1?-.14:-.36,p*.94).normalize(),M=g(e,.44,.82);fo(o,w,z,b*.62,x,g(e,-.35,.35),.045*c,M),fo(o,y,S,b*.58,x*.86,g(e,-.45,.45),.035*c,M+.04)}}function Q1(t,o,e,n,s,c,a,h,u=0,v=.14,m=.38,d=St){const l=h?s.length:s.length-1,i=c*.76,f=a*.9;for(let r=0;r<l;r++){const p=s[r],w=s[(r+1)%s.length],b=w[0]-p[0],x=w[1]-p[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let G=0;G<A;G++){const P=G/A,E=(G+1)/A,q=p[0]+b*P,j=p[1]+x*P,R=p[0]+b*E,D=p[1]+x*E,L=d(q,j),C=d(R,D),F=i*.5,Z=[[q-M*F,L-.12,j-k*F],[R-M*F,C-.12,D-k*F],[R+M*F,C-.12,D+k*F],[q+M*F,L-.12,j+k*F]],et=[[q-M*F*.94,L+u+f,j-k*F*.94],[R-M*F*.94,C+u+f,D-k*F*.94],[R+M*F*.94,C+u+f,D+k*F*.94],[q+M*F*.94,L+u+f,j+k*F*.94]];fs(t,Z,et)}const I=Math.max(1,Math.round(z/.42));for(let G=0;G<I;G++){const P=(G+.5)/I,E=p[0]+b*P+(n()-.5)*.06,q=p[1]+x*P+(n()-.5)*.06,j=d(E,q),R=j+u,D=zt(E,j-.12,q),L=zt(E,R+a*g(n,.78,.88),q);a0(o,D,L,.018,.008,4),Mc(o,e,n,L.clone(),zt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,v,m);for(const C of[-1,1]){const F=R+a*g(n,.36,.72),Z=zt(E,F,q),et=zt(M*C,g(n,.08,.45),k*C).normalize();Mc(o,e,n,Z,et,c*.44,.21,.11,4,v,m)}}}}function Ci(t,o,e,n,s,c,a,h,u=36,v=0,m=.14,d=.4){const i=a*.84*.5,f=h*.94,r=Math.min(.11,f*.18),p=Math.min(.085,i*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const E=P/u*Math.PI*2,q=Math.cos(E),j=Math.sin(E);w.push(q),b.push(j),x.push(St(n+q*c,s+j*c))}const z=(P,E,q)=>[n+w[P]*E,q,s+b[P]*E],y=c+i,S=c+i*.98,M=c+i-p,k=Math.max(.2,c-i),A=Math.max(.2,c-i*.98),T=Math.max(.2,c-i+p);for(let P=0;P<u;P++){const E=(P+1)%u,q=x[P]-.12,j=x[E]-.12,R=x[P]+v+f,D=x[E]+v+f,L=R-r,C=D-r;t.quad(z(E,y,j),z(P,y,q),z(P,S,L),z(E,S,C)),t.quad(z(E,S,C),z(P,S,L),z(P,M,R),z(E,M,D)),t.quad(z(P,k,q),z(E,k,j),z(E,A,C),z(P,A,L)),t.quad(z(P,A,L),z(E,A,C),z(E,T,D),z(P,T,R)),t.quad(z(P,T,R),z(E,T,D),z(E,M,D),z(P,M,R)),t.quad(z(E,k,j),z(P,k,q),z(P,y,q),z(E,y,j))}const I=2*Math.PI*c,G=Math.max(u*2,Math.round(I/.21));for(let P=0;P<G;P++){const E=(P+g(e,-.25,.25))/G*Math.PI*2,q=Math.cos(E),j=Math.sin(E),R=-j,D=q,L=St(n+q*c,s+j*c)+v;for(let C=0;C<3;C++){const F=(C+.5+g(e,-.18,.18))/3,Z=L+h*(.14+.78*F),et=c+i*(C===2?.88:.96),X=zt(n+q*et,Z,s+j*et);for(let rt=0;rt<2;rt++){const at=g(e,-.85,.85),wt=zt(q*g(e,.45,.95)+R*at,g(e,-.25,.65),j*g(e,.45,.95)+D*at);fo(o,X,wt,g(e,.16,.24),g(e,.11,.16),g(e,-1.1,1.1),g(e,.015,.035),g(e,m,d))}}for(let C=0;C<2;C++){const F=L+h*(.34+.42*C+g(e,-.06,.06)),Z=Math.max(.2,c-i*.94),et=zt(n+q*Z,F,s+j*Z),X=g(e,-.75,.75),rt=zt(-q*g(e,.45,.9)+R*X,g(e,-.15,.55),-j*g(e,.45,.9)+D*X);fo(o,et,rt,g(e,.16,.23),g(e,.11,.16),g(e,-1,1),.025,g(e,m,d))}for(const C of[-i*.62,0,i*.62]){const F=c+C+g(e,-.05,.05),Z=zt(n+q*F,L+h*g(e,.88,.96),s+j*F),et=zt(q*g(e,-.65,.65)+R*g(e,-.75,.75),g(e,.28,.78),j*g(e,-.65,.65)+D*g(e,-.75,.75));fo(o,Z,et,g(e,.17,.25),g(e,.12,.17),g(e,-1.2,1.2),.025,g(e,m,d))}}}function cn(t,o,e,n,s,c,a,h,u,v=.24,m=5,d){const l=d??St(n,s),i=c*g(e,.34,.42),f=zt(n,l-.18,s),r=zt(n+g(e,-.14,.14),l+i*.55,s+g(e,-.14,.14)),p=zt(n+g(e,-.22,.22),l+i,s+g(e,-.22,.22));a0(t,f,r,v*1.15,v*.92,8),a0(t,r,p,v*.92,v*.74,8);for(let w=0;w<m;w++){const b=w/m*Math.PI*2+g(e,-.35,.35),x=a*g(e,.35,.56),z=(c-i)*g(e,.44,.65),y=p.clone().add(zt(Math.cos(b)*x,z,Math.sin(b)*x));a0(t,p,y,v*.52,v*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+g(e,-.22,.22),k=a*g(e,.32,.55),A=(c-i)*g(e,.18,.46),T=y.clone().add(zt(Math.cos(M)*k,A,Math.sin(M)*k));a0(t,y,T,v*.28,v*.11,5);for(let I=0;I<4;I++){const G=M+(I-1.5)*.85+e()*.3,P=zt(Math.cos(G),g(e,-.15,.58),Math.sin(G)).normalize(),E=y.clone().lerp(T,.55+.45*(I/3));Mc(t,o,e,E,P,g(e,.65,1.15),g(e,.42,.68),g(e,.24,.38),7,h,u)}}}}function of(t,o,e,n,s,c,a,h=.34){const u=St(n,s),v=c*g(e,.33,.39),m=zt(n,u-.22,s),d=zt(n+g(e,-.12,.12),u+v*.54,s+g(e,-.12,.12)),l=zt(n+g(e,-.18,.18),u+v,s+g(e,-.18,.18));a0(t,m,d,h*1.18,h*.94,8),a0(t,d,l,h*.94,h*.78,8);const i=(p,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=g(e,-.45,.72),S=w*g(e,.08,.68),M=Math.cos(y),k=zt(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=p.clone().addScaledVector(k,S),T=k.clone().add(zt(g(e,-.35,.35),g(e,-.25,.42),g(e,-.35,.35))),I=g(e,.45,.75),G=I*g(e,.68,.86);fo(o,A,T,I,G,g(e,-1.25,1.25),I*g(e,.08,.18),g(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const w=p/f*Math.PI*2+g(e,-.24,.24),b=p%3===0,x=a*g(e,b?.3:.42,b?.5:.64),z=(c-v)*g(e,b?.48:.28,b?.68:.52),y=l.clone().add(zt(Math.cos(w)*x,z,Math.sin(w)*x));a0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+g(e,-.18,.18),k=a*g(e,.32,.56),A=(c-v)*g(e,b?.16:.04,b?.44:.34),T=y.clone().add(zt(Math.cos(M)*k,A,Math.sin(M)*k));T.y=Math.max(u+4.35,T.y),a0(t,y,T,h*.28,h*.11,5);const I=y.clone().lerp(T,.58);i(I,.95,10);for(let G=0;G<3;G++){const P=M+(G-1)*.72+g(e,-.22,.22),E=g(e,.85,1.45),q=g(e,-.18,.78),j=y.clone().lerp(T,.7+.3*(G/2)),R=j.clone().add(zt(Math.cos(P)*E,q,Math.sin(P)*E));R.y=Math.max(u+4.15,R.y),a0(t,j,R,.036,.012,4),i(R,1.05,14)}}}const r=u+c*.76;for(let p=0;p<18;p++){const w=p*2.39996+e()*.4,b=a*g(e,.14,.72),x=r+(1-b/(a*.85)*.55)*c*.19+g(e,-.4,.45);i(zt(n+Math.cos(w)*b,x,s+Math.sin(w)*b),1.15,10)}}function Uo(t,o,e,n,s=3,c=0,a=0){if(o.length<2)return;const h=[],u=[],v=o.length;for(let M=0;M+1<v;M++){const k=o[Math.max(0,M-1)],A=o[M],T=o[M+1],I=o[Math.min(v-1,M+2)],G=e[Math.max(0,M-1)],P=e[M],E=e[M+1],q=e[Math.min(v-1,M+2)],j=M===v-2?s+1:s;for(let R=0;R<j;R++){const D=R/s,L=D*D,C=L*D,F=(Z,et,X,rt)=>.5*(2*et+(-Z+X)*D+(2*Z-5*et+4*X-rt)*L+(-Z+3*et-3*X+rt)*C);h.push(zt(F(k.x,A.x,T.x,I.x),F(k.y,A.y,T.y,I.y),F(k.z,A.z,T.z,I.z))),u.push(Math.max(.004,F(G,P,E,q)))}}const m=h.length,d=n+1,l=[];for(let M=0;M<m;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(m-1,M+1)];l.push(A.clone().sub(k).normalize())}const i=[],f=[],r=l[0],p=Math.abs(r.y)>.92?zt(1,0,0):zt(0,1,0);let w=r.clone().cross(p).normalize();for(let M=0;M<m;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?zt(1,0,0):zt(0,1,0)).normalize();const T=k.clone().cross(w).normalize();i.push(w.clone()),f.push(T)}const b=[],x=[],z=[0];for(let M=1;M<m;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<m;M++){const k=M/Math.max(1,m-1),A=M===0?u[1]-u[0]:M===m-1?u[m-1]-u[m-2]:(u[M+1]-u[M-1])*.5,T=M===0?Math.max(1e-4,z[1]-z[0]):M===m-1?Math.max(1e-4,z[m-1]-z[m-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),I=A/T,G=[],P=[];for(let E=0;E<=n;E++){const q=E/n*Math.PI*2,j=Math.cos(q),R=Math.sin(q),D=i[M].clone().multiplyScalar(j).addScaledVector(f[M],R),L=c>0?1+c*(.62*Math.sin(q*5+a+k*4.2)+.38*Math.cos(q*3-a*1.3+k*6.5)):1,C=u[M]*L,F=h[M].clone().addScaledVector(D,C),Z=D.clone().addScaledVector(l[M],-I).normalize();G.push(Xe(F)),P.push(Xe(Z))}b.push(G),x.push(P)}const y=t.vertexCount;for(let M=0;M<m;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<m;M++)for(let k=0;k<n;k++){const A=y+M*d+k,T=y+M*d+k+1,I=y+(M+1)*d+k,G=y+(M+1)*d+k+1;t.tri(A,T,G),t.tri(A,G,I)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),T=Xe(A),I=h[M].clone().addScaledVector(A,k?u[M]*.25:0),G=t.vertex(Xe(I),T,0,0),P=t.vertexCount;for(let E=0;E<n;E++)t.vertex(b[M][E],T,0,0);for(let E=0;E<n;E++){const q=(E+1)%n;k?t.tri(G,P+E,P+q):t.tri(G,P+q,P+E)}};S(0,!1),S(m-1,!0)}function t1(t,o,e,n,s,c,a){const h=n.clone().normalize(),u=e.clone(),v=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),d=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Uo(t,[u,v,m,d,l],[s,c*.96,c*1.12,c*.88,c*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+g(o,-.28,.28),r=m.clone().add(zt(Math.cos(f)*c*.32,-.03,Math.sin(f)*c*.32)),p=r.clone().add(zt(Math.cos(f)*c*.56,g(o,.02,.09),Math.sin(f)*c*.56)),w=p.clone().add(zt(Math.cos(f)*c*.22,.05,Math.sin(f)*c*.22));Uo(t,[r,p,w],[c*.46,c*.4,c*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+g(o,-.32,.32),r=c*g(o,.22,.68),p=d.clone().add(zt(Math.cos(f)*r,g(o,-.05,.04),Math.sin(f)*r)),w=g(o,.22,.42),b=g(o,.06,.18),x=p.clone().add(zt(Math.cos(f)*b*.68,w*.52,Math.sin(f)*b*.68)),z=x.clone().add(zt(Math.cos(f+g(o,-.3,.3))*b*.36,w*.48,Math.sin(f+g(o,-.3,.3))*b*.36)),y=g(o,.02,.03);if(Uo(t,[p,x,z],[y,y*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),M=g(o,.14,.24),k=x.clone().add(zt(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Uo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function sf(t,o,e,n){const s=St(e,n),c=(f,r,p)=>zt(e+f,s+r,n+p),a=[c(0,-.2,0),c(.014,.16,-.01),c(.044,.66,-.026),c(.056,1.24,-.016),c(.02,1.76,.016),c(-.02,2.18,.028)];Uo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const r=f/5*Math.PI*2+g(o,-.22,.22),p=c(Math.cos(r)*.26,-.18,Math.sin(r)*.26),w=c(Math.cos(r)*.18,.12,Math.sin(r)*.18),b=c(Math.cos(r)*.09,.48,Math.sin(r)*.09);Uo(t,[p,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Uo(t,[c(-.08,1.84,.05),c(-.22,1.96,.1),c(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const v=[u.clone().add(zt(.04,-.04,-.02)),c(.24,2.66,-.15),c(.42,3.2,-.27),c(.48,3.68,-.34),c(.46,4.04,-.34)];Uo(t,v,[.158,.136,.122,.114,.124],12,3,.05,.9),t1(t,o,v[4],zt(.06,1,-.05),.124,.182,8);const m=[v[2].clone(),c(.64,3.38,-.18),c(.79,3.68,-.09)];Uo(t,m,[.106,.092,.1],12,2,.06,2.1),t1(t,o,m[2],zt(.26,.95,.14),.1,.154,7);const d=[u.clone().add(zt(-.04,-.04,.02)),c(-.24,2.62,.14),c(-.38,3.16,.25),c(-.44,3.64,.3),c(-.4,3.98,.29)];Uo(t,d,[.152,.132,.118,.11,.12],12,3,.05,1.7),t1(t,o,d[4],zt(-.08,1,.06),.12,.176,8);const l=[u.clone().add(zt(-.1,.08,.06)),c(-.46,2.64,.28),c(-.76,3,.45),c(-.84,3.44,.49)];Uo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),t1(t,o,l[3],zt(-.18,.98,.12),.1,.152,7);const i=[u.clone().add(zt(-.02,0,-.04)),c(-.08,2.74,-.34),c(-.14,3.28,-.56),c(-.12,3.72,-.62)];Uo(t,i,[.132,.112,.1,.108],12,3,.05,3.6),t1(t,o,i[3],zt(-.04,.98,-.18),.108,.156,7)}function nf(t,o,e,n,s,c,a){const h=St(s,c),u=[zt(s,h-.2,c),zt(s,h+a*.35,c),zt(s,h+a*.72,c),zt(s,h+a,c)];Uo(t,u,[.3,.22,.12,.028],12,3);const v=19;for(let d=0;d<v;d++){const l=d/(v-1),i=h+yt(2.4,a-.18,l),f=yt(3.45,.38,Math.pow(l,.9)),r=d<7?8:d<14?7:6,p=d*.68;for(let w=0;w<6;w++){const b=p+w/6*Math.PI*2+g(n,-.18,.18),x=zt(s+Math.cos(b)*.14,i-.04,c+Math.sin(b)*.14),z=zt(Math.cos(b)*.85,.52,Math.sin(b)*.85);fo(e,x,z,yt(.64,.28,l),yt(.24,.13,l),g(n,-.45,.45),.035,g(n,.08,.24))}for(let w=0;w<r;w++){const b=p+w/r*Math.PI*2+g(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=zt(s,i,c),k=zt(s+x*f*.56,i-f*.06,c+z*f*.56),A=zt(s+x*f,i+f*.19,c+z*f);a0(t,M,k,yt(.052,.02,l),yt(.032,.012,l),5),a0(o,M.clone().lerp(k,.18),k.clone().add(zt(0,.03,0)),yt(.14,.06,l),yt(.11,.045,l),6),a0(o,k.clone().add(zt(0,.03,0)),A.clone().add(zt(0,.04,0)),yt(.11,.045,l),yt(.042,.018,l),6);const T=Math.max(5,Math.round(f*4.2));for(let I=1;I<=T;I++){const G=I/T,P=G<.56?M.clone().lerp(k,G/.56):k.clone().lerp(A,(G-.56)/.44),E=yt(1,.58,G*.72)*yt(1,.48,l);for(const q of[-1,1]){const j=zt(x*.64+y*q*.74,g(n,.24,.58),z*.64+S*q*.74);fo(e,P,j,g(n,.34,.48)*E,g(n,.14,.2)*E,g(n,-.55,.55),.03,g(n,.08,.3));const R=zt(x*.42+y*q*.46,g(n,.72,1.08),z*.42+S*q*.46);fo(e,P.clone().add(zt(0,.03,0)),R,g(n,.24,.36)*E,g(n,.11,.16)*E,g(n,-.7,.7),.025,g(n,.1,.34))}}for(let I=0;I<4;I++){const G=zt(x*.78+y*(I-1.5)*.36,g(n,.55,.98),z*.78+S*(I-1.5)*.36);fo(e,A,G,yt(.38,.2,l),yt(.15,.09,l),g(n,-.45,.45),.025,g(n,.1,.32))}}}const m=zt(s,h+a-.22,c);a0(o,m,m.clone().add(zt(0,.65,0)),.075,.014,6);for(let d=0;d<10;d++){const l=d*2.39996+n()*.22,i=m.clone().add(zt(Math.cos(l)*.05,d*.06,Math.sin(l)*.05)),f=zt(Math.cos(l)*.32,1,Math.sin(l)*.32);fo(e,i,f,g(n,.26,.38),g(n,.1,.15),g(n,-.45,.45),.02,g(n,.08,.28))}}function af(t,o,e,n,s,c,a,h,u){const v=St(n,s),m=g(e,-.07,.07),d=g(e,-.07,.07),l=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],r=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let M=0;M<f.length;M++){const k=f[M],A=M===0?v-.22:v+c*k,T=n+m*k,I=s+d*k,G=a*r[M],P=[];for(let E=0;E<i;E++){const q=E/i*Math.PI*2+l*.25,j=1+.08*Math.sin(q*2+l+k*3.1)+.05*Math.cos(q*3-l*1.4+k*4.5),R=G*j;P.push([T+Math.cos(q)*R,A,I+Math.sin(q)*R])}p.push(P)}for(let M=0;M+1<p.length;M++){const k=p[M],A=p[M+1];for(let T=0;T<i;T++){const I=(T+1)%i;t.quad(k[I],k[T],A[T],A[I])}}const w=[n+m*.97,v+c*.97,s+d*.97],b=p[p.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<i;M++){const k=(M+1)%i,A=t.vertex(b[k],x,0,0),T=t.vertex(b[M],x,0,0);t.tri(z,A,T)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=v+c*k,T=n+m*k,I=s+d*k,G=k<.36?yt(.95,.98,k/.36):yt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*G,E=8;for(let q=0;q<E;q++){const j=l+M*.48+q/E*Math.PI*2+g(e,-.18,.18),R=Math.cos(j),D=Math.sin(j),C=R*h+D*u>-.15?4:1,F=zt(T+R*P*.9,A,I+D*P*.9),Z=-D,et=R;for(let X=0;X<C;X++){const rt=F.clone().add(zt(Z*g(e,-.16,.16)+R*g(e,-.04,.05),g(e,-.2,.22),et*g(e,-.16,.16)+D*g(e,-.04,.05))),at=zt(R*g(e,.36,.72)+Z*g(e,-.34,.34),g(e,.65,1.08),D*g(e,.36,.72)+et*g(e,-.34,.34)),wt=yt(.37,.23,k)*g(e,.84,1.18),_t=wt*g(e,.44,.58);fo(o,rt,at,wt,_t,g(e,-.75,.75),wt*.09,g(e,.1,.46))}}}const S=zt(n+m*.94,v+c*.92,s+d*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*g(e,.06,.24),T=S.clone().add(zt(Math.cos(k)*A,g(e,-.14,.16),Math.sin(k)*A)),I=zt(Math.cos(k)*g(e,.28,.55),g(e,.75,1.05),Math.sin(k)*g(e,.28,.55)),G=g(e,.23,.33);fo(o,T,I,G,G*g(e,.46,.6),g(e,-.8,.8),G*.09,g(e,.12,.44))}}function Fi(t,o,e,n,s,c=0){const a=o(t.base.ironGreen),h=o(t.base.steel),u=o(t.base.ceramicWhite),v=St(e,n)+c;a0(a,zt(e,v-.18-c,n),zt(e,v+.04,n),.075,.075,8),ao(a,e,n,1,0,-.14,.14,-.14,.14,v-.02,v+.035);for(const f of[-.1,.1])for(const r of[-.1,.1])a0(h,zt(e+f,v+.03,n+r),zt(e+f,v+.055,n+r),.012,.012,6);const m=v+s-.56;a0(a,zt(e,v+.035,n),zt(e,v+.52,n),.095,.068,10),a0(a,zt(e,v+.52,n),zt(e,m,n),.056,.038,10),a0(a,zt(e,v+.49,n),zt(e,v+.55,n),.088,.078,10);const d=m+.09,l=d+.28,i=l+.19;a0(a,zt(e,m,n),zt(e,d,n),.065,.14,6),a0(u,zt(e,d,n),zt(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const r=f/6*Math.PI*2;a0(a,zt(e+Math.cos(r)*.142,d,n+Math.sin(r)*.142),zt(e+Math.cos(r)*.202,l,n+Math.sin(r)*.202),.011,.011,4)}a0(a,zt(e,l,n),zt(e,i,n),.25,.025,6),a0(a,zt(e,i,n),zt(e,i+.08,n),.024,.008,6)}function Ni(t,o,e,n,s=.87){const c=o(t.redStripe),a=o(t.base.ironBlack),h=St(e,n);zc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;zc(c,e,h,n,[[u,.01],[u,s*.34],[u,s*.69],[u,s-.042],[u*.94,s-.022],[u*.72,s-.007],[u*.36,s],[0,s+.004]],20,1,s)}function Bi(t,o,e,n,s=0){const c=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),u=o(t.base.ironBlack),v=o(t.base.steel),m=n[0]-e[0],d=n[1]-e[1],l=Math.hypot(m,d)||1,i=m/l,f=d/l,r=St(e[0],e[1]),p=St(n[0],n[1]);ao(u,e[0],e[1],i,f,-.21,.21,-.19,.19,r-.12,r+.08),ao(c,e[0],e[1],i,f,-.19,.19,-.17,.17,r+.08,r+1.04),ao(a,e[0],e[1],i,f,-.2,.2,-.18,.18,r+1.04,r+1.12),a0(v,zt(e[0]-f*.17,r+.95,e[1]+i*.17),zt(e[0]-f*.25,r+.95,e[1]+i*.25),.075,.068,12);const w=-f,b=i,x=.21,z=zt(e[0]+w*x+i*.05,r+.95,e[1]+b*x+f*.05),y=zt(n[0]+w*x-i*.02,p+.95,n[1]+b*x-f*.02),S=z.distanceTo(y),M=e[0]+w*x,k=r+.95,A=e[1]+b*x,T=s*Math.PI/180,I=Math.cos(T),G=Math.sin(T),P=s>0?0:(p-r)/Math.max(.1,S),E=(_t,Bt,Lt)=>[M+i*(_t*I-Bt*G)+w*Lt,k+_t*G+Bt*I+_t*P,A+f*(_t*I-Bt*G)+b*Lt],q=2,j=2+S+.04,R=E(-.04,-.045,-.024),D=E(S,-.045,-.024),L=E(S,-.045,.024),C=E(-.04,-.045,.024),F=E(-.04,.045,-.024),Z=E(S,.045,-.024),et=E(S,.045,.024),X=E(-.04,.045,.024);h.quadUV(C,L,et,X,[q,0],[j,0],[j,.09],[q,.09]),h.quadUV(D,R,F,Z,[j,0],[q,0],[q,.09],[j,.09]),h.quadUV(X,et,Z,F,[q,0],[j,0],[j,.05],[q,.05]),h.quadUV(R,D,L,C,[q,0],[j,0],[j,.05],[q,.05]),h.quadUV(L,D,Z,et,[j,0],[j+.05,0],[j+.05,.09],[j,.09]),h.quadUV(R,C,X,F,[q,0],[q+.05,0],[q+.05,.09],[q,.09]);const rt=n[0]+w*x,at=n[1]+b*x,wt=St(rt,at);ao(v,rt,at,i,f,-.11,.11,-.11,.11,wt-.1,wt+.025),ao(a,rt,at,i,f,-.04,.04,-.04,.04,wt+.025,wt+.91),a0(a,zt(rt,wt+.9,at),zt(rt+w*.075,wt+1.03,at+b*.075),.018,.014,6),a0(a,zt(rt,wt+.9,at),zt(rt-w*.075,wt+1.03,at-b*.075),.018,.014,6),ao(u,rt,at,i,f,-.09,-.04,-.04,.04,wt+.52,wt+.64)}function cf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),c=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),u=o(t.base.ceramicWhite),v=o(t.base.lifeRing),m=e.length,d=e.width,l=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),r=-f,p=i,w=m*.31,b=St(e.x-i*w,e.z-f*w),x=St(e.x+i*w,e.z+f*w),z=Et=>yt(b,x,Et/(2*w)+.5),y=(Et,Ft,S0)=>[e.x+i*Et+r*S0,z(Et)+Ft,e.z+f*Et+p*S0],S=(Et,Ft,S0,k0,Nt)=>[y(Et,Nt,S0),y(Ft,Nt,S0),y(Ft,Nt,k0),y(Et,Nt,k0)],M=(Et,Ft,S0=!0)=>{const k0=Ft.length,Nt=Ft[0].length,P0=Array.from({length:k0},()=>Array.from({length:Nt},()=>[0,0,0])),N0=(Yt,Rt,nt)=>{const it=Ft[Yt+1][Rt],Mt=Ft[Yt][Rt],kt=Ft[Yt+1][nt],Gt=Mt[0]-it[0],At=Mt[1]-it[1],Pt=Mt[2]-it[2],$t=kt[0]-it[0],Jt=kt[1]-it[1],b0=kt[2]-it[2],w0=At*b0-Pt*Jt,y0=Pt*$t-Gt*b0,z0=Gt*Jt-At*$t;for(const[mt,Tt]of[[Yt+1,Rt],[Yt,Rt],[Yt,nt],[Yt+1,nt]])P0[mt][Tt][0]+=w0,P0[mt][Tt][1]+=y0,P0[mt][Tt][2]+=z0};for(let Yt=0;Yt+1<k0;Yt++)for(let Rt=0;Rt+1<Nt;Rt++)N0(Yt,Rt,Rt+1);const f0=Et.vertexCount;for(let Yt=0;Yt<k0;Yt++)for(let Rt=0;Rt<Nt;Rt++){const nt=P0[Yt][Rt],it=Math.hypot(nt[0],nt[1],nt[2])||1;Et.vertex(Ft[Yt][Rt],[nt[0]/it,nt[1]/it,nt[2]/it],Yt/Math.max(1,k0-1),Rt/Math.max(1,Nt-1))}for(let Yt=0;Yt+1<k0;Yt++)for(let Rt=0;Rt+1<Nt;Rt++){const nt=f0+(Yt+1)*Nt+Rt,it=f0+Yt*Nt+Rt,Mt=f0+Yt*Nt+(Rt+1),kt=f0+(Yt+1)*Nt+(Rt+1);Et.tri(nt,it,Mt),Et.tri(nt,Mt,kt)}if(S0)for(let Yt=0;Yt+1<k0;Yt++)Et.quad(Ft[Yt+1][Nt-1],Ft[Yt][Nt-1],Ft[Yt][0],Ft[Yt+1][0]);const q0=(Yt,Rt)=>{let nt=0,it=0,Mt=0;for(const $t of Yt)nt+=$t[0],it+=$t[1],Mt+=$t[2];const kt=[nt/Nt,it/Nt,Mt/Nt],Gt=Rt?[i,0,f]:[-i,0,-f],At=Et.vertex(kt,Gt,0,0),Pt=Et.vertexCount;for(let $t=0;$t<Nt;$t++){const Jt=Rt?k0-1:0,b0=P0[Jt][$t],w0=Math.hypot(b0[0],b0[1],b0[2])||1;let y0=Gt[0]*.65+b0[0]/w0*.35,z0=Gt[1]*.65+b0[1]/w0*.35,mt=Gt[2]*.65+b0[2]/w0*.35;const Tt=Math.hypot(y0,z0,mt)||1;Et.vertex(Yt[$t],[y0/Tt,z0/Tt,mt/Tt],0,0)}for(let $t=0;$t<Nt;$t++){const Jt=($t+1)%Nt;Rt?Et.tri(At,Pt+$t,Pt+Jt):Et.tri(At,Pt+Jt,Pt+$t)}};q0(Ft[0],!1),q0(Ft[k0-1],!0)},k=(Et,Ft,S0,k0,Nt,P0,N0,f0,q0,Yt,Rt,nt,it)=>[y(Et,Ft,-S0),y(Et,k0,-Nt),y(Et,P0,-N0),y(Et,f0,-q0),y(Et,Yt,-Rt),y(Et,nt,-it),y(Et,nt,it),y(Et,Yt,Rt),y(Et,f0,q0),y(Et,P0,N0),y(Et,k0,Nt),y(Et,Ft,S0)],A=l>1.53,T=l<=1.47,I=A?.325:.295,G=.2,P=d*.5,E=m*.5,q=A?.24:.2,j=A?.92:.83,R=A?.86:.76,D=A?.66:.57,L=A?.92:T?.86:.81;for(const Et of[-1,1]){const Ft=Et*w,S0=z(Ft)+I;for(const k0 of[-1,1]){const Nt=k0*(P-.018),P0=Nt-k0*G,N0=zt(e.x+i*Ft+r*P0,S0,e.z+f*Ft+p*P0),f0=zt(e.x+i*Ft+r*Nt,S0,e.z+f*Ft+p*Nt);a0(c,N0,f0,I,I,18);const q0=Nt+k0*.016,Yt=P0-k0*.035;a0(h,zt(e.x+i*Ft+r*Yt,S0+.022,e.z+f*Ft+p*Yt),zt(e.x+i*Ft+r*q0,S0+.022,e.z+f*Ft+p*q0),I*1.13,I*1.09,16);const Rt=zt(e.x+i*Ft+r*(Nt-k0*.006),S0,e.z+f*Ft+p*(Nt-k0*.006)),nt=zt(e.x+i*Ft+r*(Nt+k0*.015),S0,e.z+f*Ft+p*(Nt+k0*.015));a0(a,Rt,nt,I*.68,I*.6,16);const it=zt(e.x+i*Ft+r*(Nt+k0*.022),S0,e.z+f*Ft+p*(Nt+k0*.022));a0(h,nt,it,I*.22,I*.16,10)}}fs(h,S(-E+.14,E-.14,-P+.16,P-.16,q-.04),S(-E+.1,E-.1,-P+.1,P-.1,q+.08)),n.seed=e.seed;const C=E*.43,F=T||A?-E+.28:-E*.64,Z=yt(C,E-.22,.38),et=yt(C,E-.16,.74),X=[k(-E,q+.1,P*.64,q+.17,P*.76,.52,P*.81,L-.16,P*.78,L-.06,P*.7,L-.03,P*.48),k(-E+.13,q+.03,P*.82,q+.09,P*.93,.55,P*.97,L-.09,P*.94,L-.01,P*.86,L+.02,P*.66),k(F,q,P*.89,q+.06,P*.97,.56,P,j-.08,P*.98,j,P*.91,j+.03,P*.72),k(yt(F,C,.34),q,P*.9,q+.06,P*.98,.55,P,j-.08,P*.98,j,P*.91,j+.025,P*.74),k(yt(F,C,.72),q,P*.9,q+.06,P*.98,.55,P,j-.08,P*.97,j-.01,P*.9,j+.02,P*.72),k(C,q,P*.89,q+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(Z,q+.01,P*.88,q+.07,P*.96,.51,P*.98,yt(R,D,.3)-.05,P*.93,yt(R,D,.28),P*.84,yt(R,D,.24)+.048,P*.56),k(et,q+.02,P*.84,q+.08,P*.92,.47,P*.94,yt(R,D,.74)-.04,P*.88,yt(R,D,.74)+.01,P*.78,yt(R,D,.72)+.045,P*.5),k(E-.13,q+.04,P*.76,q+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),k(E,q+.09,P*.58,q+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];M(n,X,!0);const rt=E*.06,at=A?-E+.34:T?-E+.42:-E*.44,wt=yt(at,rt,.52),_t=A?-E+.14:T?-E+.16:-E*.64,Bt=C-.01,Lt=P*.88,Zt=P*.69,e0=P*.5,i0=l-.06,R0=(Et,Ft,S0,k0,Nt,P0,N0)=>[y(Et,Ft,-Nt),y(Et,S0,-P0),y(Et,k0,-N0),y(Et,k0,N0),y(Et,S0,P0),y(Et,Ft,Nt)],h0=yt(j,i0,.54),J0=yt(Lt,Zt,.46)+.025;M(s,[R0(_t,j-.02,j+.04,j+.08,Lt*.82,Lt*.78,Lt*.7),R0(yt(_t,at,.65),j-.02,yt(j,i0,.48),yt(j,i0,.82),Lt*.94,J0*.94,Zt*.96),R0(at+.06,j-.02,h0,i0-.008,Lt,J0,Zt),R0(wt,j-.02,h0+.01,i0+.006,Lt,J0+.01,Zt+.008),R0(rt-.04,j-.02,h0,i0-.01,Lt*.98,J0*.98,Zt*.98),R0(yt(rt,Bt,.58),j-.02,yt(j,i0,.36),yt(j,i0,.56),Lt*.94,Lt*.86,Zt*.95),R0(Bt,j-.02,j+.03,j+.06,Lt*.84,Lt*.78,Lt*.68)],!1);const X0=(Et,Ft,S0,k0,Nt)=>[y(Et,Ft-.018,-k0),y(Et,Ft,-k0*.94),y(Et,yt(Ft,S0,.68),-yt(k0,Nt,.55)),y(Et,S0,-Nt),y(Et,S0,Nt),y(Et,yt(Ft,S0,.68),yt(k0,Nt,.55)),y(Et,Ft,k0*.94),y(Et,Ft-.018,k0)];M(n,[X0(at-.04,i0-.018,l-.038,Zt*.98,e0*.92),X0(at+.18,i0+.002,l-.006,Zt+.014,e0+.02),X0(wt,i0+.012,l+.008,Zt+.018,e0+.025),X0(rt-.16,i0+.004,l-.008,Zt+.012,e0+.015),X0(rt+.04,i0-.02,l-.044,Zt*.97,e0*.9)],!0);for(const Et of[-1,1]){const Ft=Et*(Lt+.008),S0=Et*(Zt+.008);a0(n,zt(...y(Bt,j-.01,Ft)),zt(...y(rt,i0,S0)),.036,.028,8);const k0=yt(at,rt,.5);a0(h,zt(...y(k0,j-.01,Ft)),zt(...y(k0,i0,S0)),.032,.028,8),a0(n,zt(...y(_t+.05,j-.01,Ft)),zt(...y(at+.04,i0,S0)),.056,.044,8);const Nt=C-.16,P0=zt(...y(Nt,j+.01,Et*(P*.91))),N0=zt(...y(Nt-.03,j+.048,Et*(P+.1)));a0(h,P0,N0,.016,.014,6);const f0=Math.min(Et*(P+.03),Et*(P+.14)),q0=Math.max(Et*(P+.03),Et*(P+.14)),Yt=Math.min(Et*(P+.045),Et*(P+.125)),Rt=Math.max(Et*(P+.045),Et*(P+.125));fs(n,S(Nt-.08,Nt+.02,f0,q0,j+.018),S(Nt-.06,Nt+.01,Yt,Rt,j+.095))}fs(h,S(E-.09,E-.002,-.44,.44,q+.08),S(E-.1,E+.004,-.4,.4,q+.18)),fs(h,S(E-.09,E+.005,-.33,.33,D-.155),S(E-.11,E-.008,-.3,.3,D-.055));for(const Et of[-1,1]){const Ft=Et*.33,S0=Et*(P*.77),k0=Et*(P*.95),Nt=Math.min(Ft,S0),P0=Math.max(Ft,S0),N0=D-.135,f0=D-.048;fs(h,S(E-.11,E+.002,Nt,P0,N0-.014),S(E-.13,E-.012,Nt,P0,f0+.014));const q0=Et>0?[y(E+.008,N0,Ft),y(E-.045,N0+.01,S0)]:[y(E-.045,N0+.01,S0),y(E+.008,N0,Ft)],Yt=Et>0?[y(E-.012,f0,Ft),y(E-.07,f0+.015,S0)]:[y(E-.07,f0+.015,S0),y(E-.012,f0,Ft)];u.quad(q0[1],q0[0],Yt[0],Yt[1]);const Rt=y(E-.045,N0+.01,S0),nt=y(E-.23,N0+.042,k0),it=y(E-.07,f0+.015,S0),Mt=y(E-.26,f0+.048,k0);Et>0?u.quad(nt,Rt,it,Mt):u.quad(Rt,nt,Mt,it);const kt=Et*(P*.81),Gt=Et*(P*.965),At=L-.21,Pt=L-.09,$t=Math.min(Ft,kt),Jt=Math.max(Ft,kt);fs(h,S(-E-.006,-E+.08,$t,Jt,At-.012),S(-E+.006,-E+.095,$t,Jt,Pt+.012));const b0=y(-E-.01,At,Ft),w0=y(-E+.042,At+.01,kt),y0=y(-E+.01,Pt,Ft),z0=y(-E+.064,Pt+.01,kt);Et>0?v.quad(b0,w0,z0,y0):v.quad(w0,b0,y0,z0);const mt=y(-E+.23,At+.025,Gt),Tt=y(-E+.24,Pt+.025,Gt);Et>0?v.quad(w0,mt,Tt,z0):v.quad(mt,w0,z0,Tt)}fs(h,S(-E-.002,-E+.09,-P*.6,P*.6,q+.08),S(-E+.008,-E+.1,-P*.64,P*.64,q+.17)),fs(u,S(E-.025,E+.01,-.23,.23,q+.16),S(E-.03,E+.008,-.23,.23,q+.255)),fs(u,S(-E-.01,-E+.025,-.23,.23,q+.2),S(-E-.008,-E+.03,-.23,.23,q+.295))}function tc(t,o,e,n,s,c,a,h,u,v,m){const d=e(t),l=e(o.base.ironBlack),i=e(o.tyre),f=-a,r=c,p=m??St(n,s),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+c*z*(w-.16)+f*y*(b-.16),M=s+a*z*(w-.16)+r*y*(b-.16);a0(i,zt(S-c*.03,p+.1,M-a*.03),zt(S+c*.03,p+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+c*z+f*S,p+y,s+a*z+r*S];fs(d,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,v-.16,-b+.02),x(w-.02,v-.16,-b+.02),x(w-.02,v-.16,b-.02),x(-w+.02,v-.16,b-.02)]),ao(d,n,s,c,a,-w-.02,w+.02,-b-.02,b+.02,p+v-.16,p+v-.08),fs(d,[x(-w,v-.08,-b),x(w,v-.08,-b),x(w,v-.08,b),x(-w,v-.08,b)],[x(-w+.1,v,-b+.08),x(w-.1,v,-b+.08),x(w-.1,v,b-.08),x(-w+.1,v,b-.08)]);for(const z of[-1,1])a0(l,zt(n+c*z*(w-.02),p+v*.56,s+a*z*(w-.02)),zt(n+c*z*(w+.07),p+v*.56,s+a*z*(w+.07)),.032,.028,6);ao(l,n,s,c,a,-w*.6,w*.6,b+.01,b+.05,p+v-.14,p+v-.1)}function rf(t,o,e,n,s,c){const a=o(t.greenIgloo),h=o(t.base.ironBlack),u=o(t.base.steel),v=St(e,n);a0(h,zt(e,v-.08,n),zt(e,v+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<m.length;f++)a0(a,zt(e,v+m[f][0],n),zt(e,v+m[f+1][0],n),m[f][1],m[f+1][1],12);a0(u,zt(e,v+1.63,n),zt(e,v+1.78,n),.06,.04,8);const d=Math.hypot(s,c)||1,l=s/d,i=c/d;a0(h,zt(e+l*.56,v+1.16,n+i*.56),zt(e+l*.69,v+1.2,n+i*.69),.14,.13,10)}function lf(t,o,e,n,s,c){const a=o(t.base.timberBench),h=o(t.base.ironBlack),u=St(e,n),v=Math.hypot(s,c)||1,m=s/v,l=c/v,i=-m,f=1.55;for(let r=0;r<4;r++){const p=-.15+r*.105;ao(a,e,n,l,i,-f*.5,f*.5,p-.044,p+.044,u+.425,u+.458)}for(let r=0;r<3;r++){const p=-.22-r*.025,w=u+.54+r*.115;ao(a,e,n,l,i,-f*.5,f*.5,p-.016,p+.016,w,w+.088)}for(const r of[-f*.5+.14,f*.5-.14])ao(h,e,n,l,i,r-.024,r+.024,.15,.2,u-.08,u+.44),ao(h,e,n,l,i,r-.024,r+.024,-.25,-.2,u-.08,u+.86),ao(h,e,n,l,i,r-.02,r+.02,-.22,.19,u+.39,u+.43),ao(h,e,n,l,i,r-.022,r+.022,-.22,.18,u+.61,u+.645),ao(h,e,n,l,i,r-.018,r+.018,.14,.18,u+.43,u+.62)}function hf(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.base.ceramicWhite),u=o(t.base.ironBlack),v=o(t.carGlass),m=St(e,n),d=Math.hypot(s,c)||1,l=s/d,i=c/d,f=i,r=-l,p=3.25;a0(a,zt(e,m-.15,n),zt(e,m+p,n),.042,.036,10);const w=m+.84,b=m+2.28;ao(a,e,n,f,r,-.37,.37,.04,.072,w-.02,b+.02),ao(h,e,n,f,r,-.34,.34,.072,.08,w,b),ao(h,e,n,f,r,-.34,.34,.032,.04,w,b),ao(u,e,n,f,r,-.055,.055,.02,.14,m+2.7,m+2.79);const x=m+p;a0(u,zt(e,x-.02,n),zt(e+l*.42,x+.13,n+i*.42),.034,.028,6);const z=e+l*.44,y=n+i*.44,S=x+.14,M=(k,A,T)=>[z+f*k+l*T,S+A+T*.3,y+r*k+i*T];fs(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),fs(v,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),fs(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function ff(t,o,e,n,s,c){const a=o(t.base.steel),h=o(t.disabledBlue),u=o(t.sign("wheelchair")),v=St(e,n),m=Math.hypot(s,c)||1,d=s/m,l=c/m,i=l,f=-d,r=2.15;a0(a,zt(e,v-.14,n),zt(e,v+r,n),.032,.03,12);const p=.25,w=v+r-.5,b=v+r;ao(a,e,n,i,f,-p,p,.024,.042,w,b),ao(h,e,n,i,f,-.242,p-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+i*y+d*M,S,n+f*y+l*M],z=p-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function df(t,o){var v;const e=Kt(39601),n=o(t.base.bark),s=o(t.base.palmBark),c=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),u=Wc(e,.55,(m,d,l,i,f)=>a0(n,m,d,l,i,f),(m,d,l,i,f,r,p)=>Cc(h,m,d,l,i,f,r,p));{const[m,d]=pc,l=.16;Ci(a,h,e,m,d,4.45,.85,.78,36,l,.14,.4);const i=hn.island.tallPalm;an(s,c,h,e,i.x,i.z,i.height,18);const f=hn.island.euphorbia;tf(n,c,e,f.x,f.z,f.height,l);for(const r of hn.island.plants){const[p,w]=r.at;wa(s,c,h,e,p,w,r.scale,l)}for(const[r,p,w]of[[m+1.55,d-1.25,.95],[m-1.35,d+1.85,.85],[m+2,d+.15,.8]])fr(n,h,e,r,p,w,l)}{const m=hn.centreRowPalms.items,d=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<P1.length;S++){const[M,k]=P1[S],A=(v=m[S])==null?void 0:v.at,T=Number.isFinite(M)?M:A?A[0]:-80,I=Number.isFinite(k)?k:A?A[1]:-30;an(s,c,h,e,T,I,d[S%d.length],16)}ba(a,h,e,[Ue(123,-1.35),Ue(126.2,-1.35),Ue(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),ba(a,h,e,[Ue(129,-1.35),Ue(129,-3.1),Ue(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=aa.junctionLawn,[i,f]=Ue(l.pollardedTree.s,l.pollardedTree.o);sf(n,e,i,f);{const[S,M]=Ue(129.6,-6.4),k=St(S,M),A=(E,q,j)=>zt(S+E,k+q,M+j);Uo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const T=A(.02,1.85,-.06),I=[.2,1.85,3.45,5.05];for(const E of I){const q=g(e,.95,1.35),j=T.clone().add(zt(Math.cos(E)*q*.55,g(e,.45,.72),Math.sin(E)*q*.55)),R=T.clone().add(zt(Math.cos(E)*q,g(e,.95,1.32),Math.sin(E)*q));Uo(n,[T,j,R],[.095,.062,.028],8,2),xa(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const L=D*2.39996+e()*.4,C=g(e,-.25,.85),F=Math.cos(C),Z=zt(Math.cos(L)*F,Math.sin(C),Math.sin(L)*F),et=R.clone().addScaledVector(Z,g(e,.12,.58)),X=g(e,.24,.36);fo(h,et,Z,X,X*.58,g(e,-1,1),.03,g(e,.38,.78))}}xa(a,S,k+3.2,M,.92,.42,.92,10,6);for(let E=0;E<26;E++){const q=E*2.39996+e()*.35,j=g(e,.15,1.45),R=zt(S+Math.cos(q)*j,k+g(e,2.85,3.68),M+Math.sin(q)*j),D=zt(Math.cos(q)*.75,g(e,.1,.85),Math.sin(q)*.75),L=g(e,.24,.38);fo(h,R,D,L,L*.56,g(e,-1.1,1.1),.03,g(e,.4,.8))}const[G,P]=Ue(129.1,-7.2);ya(c,h,e,G,P,.52)}const[r,p]=Ue(l.featheryTree.s,l.featheryTree.o);cn(n,h,e,r,p,4.6,2.1,.34,.74,.18,5);const[w,b]=Ue(l.birdOfParadise.s,l.birdOfParadise.o);ya(c,h,e,w,b,.8);const[x,z]=aa.junctionLantern.at,y=Math.max(.14,hr(x,z)+.055-St(x,z));Fi(t,o,x,z,aa.junctionLantern.height,y);for(const S of hn.westStripTrees.items){const[M,k]=S.at,A=hr(M,k);S.kind==="palm"?an(s,c,h,e,M,k,9.4*S.scale,16,A):cn(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])Q1(a,n,h,e,[wn(S,3.65),wn(M,3.65)],.55,.65,!1,0,.16,.38,hr)}{const m=o(t.plaster),d=o(t.base.timberDark),l=o(t.base.ironBlack),i=-42.75,f=-41.25,r=7.75,[p,w]=vo(0,0),[b,x]=vo(0,-1),z=Math.hypot(b-p,x-w)||1,y=(b-p)/z,S=(x-w)/z,M=(q,j)=>{const R=Math.abs(j-q),D=[],L=Math.max(2,Math.round(R/4));for(let X=0;X<=L;X++)D.push(vo(yt(q,j,X/L),r));ba(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const C=q+.4,F=j-.4;if(F<=C)return;const et=Math.max(2,Math.round((F-C)/1.18)+1);for(let X=0;X<et;X++){const rt=et>1?X/(et-1):.5,at=yt(C,F,rt),wt=X===0||X===et-1,_t=wt?.04:g(e,0,.16),[Bt,Lt]=vo(at,r+_t),Zt=5.1+.55*Math.sin(at*.14+.5)+.32*Math.cos(at*.33)+g(e,-.28,.34),e0=Math.max(4.35,Math.min(6.1,Zt)),i0=wt?.6:g(e,.6,.7);af(a,h,e,Bt,Lt,e0,i0,y,S)}};M(-98,i-.38),M(f+.38,-11.2);{const q=vo(i,r),j=vo(f,r),R=j[0]-q[0],D=j[1]-q[1],L=Math.hypot(R,D)||1,C=R/L,F=D/L,Z=vo((i+f)*.5,r),et=St(Z[0],Z[1]);for(const rt of[i-.18,f+.18]){const[at,wt]=vo(rt,r-.1),_t=St(at,wt);ao(m,at,wt,C,F,-.18,.18,-.2,.2,_t-.16,_t+2.28),ao(m,at,wt,C,F,-.22,.22,-.24,.24,_t+2.28,_t+2.36)}const X=9;for(let rt=0;rt<X;rt++){const at=yt(-L*.48,L*.48,rt/X),wt=yt(-L*.48,L*.48,(rt+.86)/X);ao(d,Z[0],Z[1],C,F,at,wt,-.028,.028,et+.05,et+2.02)}ao(d,Z[0],Z[1],C,F,-L*.49,L*.49,-.045,.045,et+.35,et+.47),ao(d,Z[0],Z[1],C,F,-L*.49,L*.49,-.045,.045,et+1.56,et+1.68),ao(l,Z[0],Z[1],C,F,L*.34,L*.46,-.06,.06,et+1.02,et+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[q,j,R,D]of k)of(n,h,e,q,j,R,D,.34);for(const q of hn.eastRoadTrees.items.slice(0,4)){const[j,R]=q.at;cn(n,h,e,j,R,9.2*q.scale,3.1*q.scale,.22,.52,.24,5)}const[A,T]=[-100.4,-70.6];an(s,c,h,e,A,T,11.2,18,St(A,T)+.195);const[I,G]=vo(2.6,-5.6),[P,E]=vo(8.2,-4.4);an(s,c,h,e,I,G,11.8,18),an(s,c,h,e,P,E,10.6,16)}{const m=ls.parterre.corners,[d,l,i,f]=m,r=(d[0]+l[0]+i[0]+f[0])/4,p=(d[1]+l[1]+i[1]+f[1])/4,w=l[0]-d[0],b=l[1]-d[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=f[0]-d[0],M=f[1]-d[1],k=Math.hypot(S,M)||1,A=S/k,T=M/k,I=x*.5,G=k*.5,P=(f0,q0)=>[r+z*f0+A*q0,p+y*f0+T*q0],E=ls.parterre.hedge.inset,q=I-E,j=G-E;Q1(a,n,h,e,[P(-q,-j),P(q,-j),P(q,j),P(-q,j)],.55,.65,!0,.04,.14,.36);const[R,D]=ls.parterre.fountain.centre;Ci(a,h,e,R,D,ls.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const f0 of[-1,1])for(const q0 of[-1,1]){const Yt=[P(f0*(q-1.15),q0*(j-1.25)),P(f0*.9,q0*(j-1.25)),P(f0*.9,q0*3.8),P(f0*(q-1.15),q0*1.6)];Q1(a,n,h,e,Yt,.32,.44,!0,.04,.14,.38);const[Rt,nt]=P(f0*(q-2),q0*(j-2.3));u.shrub(zt(Rt,St(Rt,nt)-.1,nt),f0*2+q0,.52,.55,1.68)}const[L,C]=ls.parterre.nwCorner.topiaryAt,F=St(L,C);a0(n,zt(L,F-.14,C),zt(L,F+.55,C),.13,.1,8),a0(a,zt(L,F+.42,C),zt(L,F+1.38,C),.56,.54,12);for(let f0=0;f0<18;f0++){const q0=f0/18*Math.PI*2,Yt=F+.48+f0%3*.32;Mc(n,h,e,zt(L,Yt,C),zt(Math.cos(q0),.25,Math.sin(q0)).normalize(),.52,.22,.12,4,.12,.34)}const[Z,et]=ls.parterre.nwCorner.yuccaAt;fr(n,h,e,Z,et,.72);const X=.18;ba(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,X,.12,.38,2),ba(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,X,.12,.38,2);for(const f0 of hn.southEnd.plants){const[q0,Yt]=f0.at;f0.kind==="norfolk_pine"?nf(n,a,h,e,q0,Yt,13.5):f0.kind==="fan_palm"?wa(s,c,h,e,q0,Yt,f0.scale,X):f0.kind==="bird_of_paradise"?ya(c,h,e,q0,Yt,f0.scale*1.12,X):an(s,c,h,e,q0,Yt,9.2*f0.scale,16,St(q0,Yt)+X)}ya(c,h,e,-47.4,32.2,1.18,X),ya(c,h,e,-48.6,33.3,1.05,X),wa(s,c,h,e,-49.7,33.6,.88,X),wa(s,c,h,e,-55.4,34.6,.86,X),fr(n,h,e,-47,32.5,.78,X);const wt=ls.courtyard;cn(n,h,e,wt.shadeTree.at[0],wt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),an(s,c,h,e,wt.officePalm.at[0],wt.officePalm.at[1],10.6,16);for(const f0 of wt.southPalms)wa(s,c,h,e,f0.at[0],f0.at[1],f0.scale);const[_t,Bt]=yo.binYard.front,Lt=Bt[0]-_t[0],Zt=Bt[1]-_t[1],e0=Math.hypot(Lt,Zt)||1,i0=Lt/e0,R0=Zt/e0,h0=-.8547,J0=.5191,X0=(f0,q0)=>[_t[0]+i0*f0+h0*q0,_t[1]+R0*f0+J0*q0],Et=St((_t[0]+Bt[0])*.5,(_t[1]+Bt[1])*.5),Ft=Et+2.72;for(const[f0,q0]of[[3.75,.34],[10.4,-.32]]){const[Yt,Rt]=X0(f0,q0),[nt,it]=X0(f0+.15,q0*.6),[Mt,kt]=X0(f0+.3,.02),Gt=zt(Yt,St(Yt,Rt)-.16,Rt),At=zt(nt,Et+1.35,it),Pt=zt(Mt,Ft+.12,kt);Uo(n,[Gt,At,Pt],[.09,.068,.05],10,2)}{const[q0,Yt]=X0(.25,.04);let Rt=zt(q0,Ft+.12,Yt);for(let nt=1;nt<=12;nt++){const it=yt(.25,13.85,nt/12),[Mt,kt]=X0(it,.05+.08*Math.sin(it*1.1)),Gt=zt(Mt,Ft+.12+.07*Math.cos(it*1.4),kt);a0(n,Rt,Gt,.042,.034,6),Rt=Gt}}const S0=36;for(let f0=0;f0<S0;f0++){const q0=f0/(S0-1),Yt=yt(.28,13.82,q0),[Rt,nt]=X0(Yt,.1+.07*Math.sin(Yt*1.35)),it=Math.exp(-Math.pow((Yt-4.8)/2.6,2))*.14,Mt=.8+.15*Math.sin(Yt*.85+.3)+.1*Math.cos(Yt*1.95-.6)+it+g(e,-.05,.05),kt=Math.max(.62,Math.min(1.12,Mt)),Gt=g(e,.44,.62);xa(a,Rt+h0*.06,Ft+kt*.36,nt+J0*.06,.34,kt*.42,.34,8,5);for(let Pt=0;Pt<32;Pt++){const $t=Pt*2.39996+e()*.45,Jt=g(e,-.12,.96),b0=Math.cos(Jt),w0=zt(Math.cos($t)*b0,Math.sin(Jt),Math.sin($t)*b0),y0=g(e,-.34,.34),z0=g(e,-.32,Gt*.82),mt=g(e,.02,kt*.92),Tt=zt(Rt+i0*y0+h0*z0,Ft+mt,nt+R0*y0+J0*z0),It=Pt%6===0,Ct=It?g(e,.12,.17):g(e,.14,.2);fo(h,Tt,w0,Ct,Ct*g(e,.62,.78),g(e,-1.3,1.3),Ct*.13,It?g(e,1.06,1.44):g(e,.22,.62))}const At=.44+.08*Math.sin(Yt*1.4+.9)+g(e,-.05,.06);for(let Pt=0;Pt<16;Pt++){const $t=(Pt+g(e,.05,.95))/16,Jt=-$t*At,b0=yt(.4,.16,$t)+g(e,-.05,.07),w0=g(e,-.26,.26),y0=zt(Rt+i0*w0+h0*b0,Ft+.14+Jt,nt+R0*w0+J0*b0),z0=zt(h0*g(e,.32,.78)+i0*g(e,-.45,.45),g(e,-.96,-.22),J0*g(e,.32,.78)+R0*g(e,-.45,.45)),mt=Pt%6===1,Tt=mt?g(e,.11,.16):g(e,.13,.19);fo(h,y0,z0,Tt,Tt*g(e,.6,.76),g(e,-1.1,1.1),Tt*.13,mt?g(e,1.06,1.44):g(e,.22,.6))}for(let Pt=0;Pt<7;Pt++){const $t=(Pt+.5)/7,Jt=zt(Rt-h0*g(e,.18,.36)+i0*g(e,-.22,.22),Ft+.14-$t*.36,nt-J0*g(e,.18,.36)+R0*g(e,-.22,.22)),b0=zt(-h0*.55+i0*g(e,-.35,.35),g(e,-.75,.15),-J0*.55+R0*g(e,-.35,.35)),w0=Pt===0,y0=g(e,.13,.19);fo(h,Jt,b0,y0,y0*.68,g(e,-1,1),y0*.12,w0?g(e,1.08,1.42):g(e,.24,.56))}}const k0=yo.binStoreDetails.front.shrub;Q1(a,n,h,e,[X0(k0.from,.48),X0(k0.to,.48)],k0.depth,k0.height,!1,0,.12,.34);const Nt=yo.binStoreDetails.front.planter,[P0,N0]=X0(Nt.t,.375);u.shrub(zt(P0,Et+.42,N0),9.1,Nt.plantHeight,.42,1.24)}{const[m,d]=os.barriers;Bi(t,o,m.pivot,m.restPost,0),m.bollard&&Ni(t,o,m.bollard[0],m.bollard[1],.87),Bi(t,o,d.pivot,d.restPost,68);const[l,i]=xs.lantern.at;Fi(t,o,l,i,3.55,.05);{const Nt=ln.frame.origin,P0=ln.frame.toward,N0=_e(Nt,[P0[0]-Nt[0],P0[1]-Nt[1]]),f0=(q0,Yt)=>vt(N0,q0,1.25);ba(a,h,e,[f0(.85),f0(3.55),f0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Nt=xs.juanGrisMouth.planter,[P0,N0]=Nt.at,f0=St(P0,N0);u.climber(zt(P0,f0+Nt.height-.12,N0),zt(P0-.15,f0+1.05,N0-.1),zt(P0-.42,f0+1.78,N0-.2),1.26);for(let q0=0;q0<26;q0++){const Yt=q0/26,Rt=zt(P0-Yt*.48+g(e,-.18,.18),f0+Nt.height+.16+Yt*1.18,N0-Yt*.22+g(e,-.12,.18)),nt=zt(g(e,-.6,.6),g(e,-.35,.75),g(e,.2,.9)),it=q0%4===0,Mt=it?g(e,.11,.16):g(e,.12,.18);fo(h,Rt,nt,Mt,Mt*.68,g(e,-1.1,1.1),.02,it?g(e,1.06,1.44):g(e,.24,.58))}}{cn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Nt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[P0,N0]=xs.juanGrisMouth.plaque.face;for(let q0=0;q0+1<Nt.length;q0++){const Yt=Nt[q0],Rt=Nt[q0+1],nt=4;for(let it=0;it<nt;it++){const Mt=(it+.5)/nt,kt=yt(Yt[0],Rt[0],Mt)-P0*.14,Gt=yt(Yt[1],Rt[1],Mt)-N0*.14,At=St(kt,Gt)+1.96;xa(a,kt,At+.18,Gt,.28,.22,.28,7,4);for(let Pt=0;Pt<19;Pt++){const $t=Pt%4===0,Jt=zt(kt+g(e,-.35,.35)+P0*g(e,-.22,.28),At+g(e,-.22,.52),Gt+g(e,-.35,.35)+N0*g(e,-.22,.28)),b0=zt(P0*g(e,-.2,.85)+g(e,-.4,.4),g(e,-.45,.85),N0*g(e,-.2,.85)+g(e,-.4,.4)),w0=$t?g(e,.12,.17):g(e,.13,.2);fo(h,Jt,b0,w0,w0*.7,g(e,-1.2,1.2),w0*.12,$t?g(e,1.06,1.44):g(e,.22,.6))}}}const f0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[q0,Yt,Rt]of f0)an(s,c,h,e,q0,Yt,Rt,16);cn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),cn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,r=.22;for(const Nt of xs.planting){const[P0,N0]=Nt.at;Nt.kind==="bird_of_paradise"?ya(c,h,e,P0,N0,Nt.scale,f):Nt.kind==="cycad"?wa(s,c,h,e,P0,N0,Nt.scale*.65,f):Nt.kind==="feathery_tree"?cn(n,h,e,P0,N0,5.4*Nt.scale,2.3*Nt.scale,.32,.68,.17,4,St(P0,N0)+f):Nt.kind==="bougainvillea"&&u.shrub(zt(P0,St(P0,N0)+r-.04,N0),P0,1.2*Nt.scale,.85*Nt.scale,1.28)}{const Nt=t2.surfaces.find(q0=>q0.id==="picasso-entry-planter"),P0=(Nt==null?void 0:Nt.outline)??[],N0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],f0=o(t.base.bark);for(const[q0,Yt,Rt]of N0){const nt=St(q0,Yt)+r;xa(f0,q0,nt+.02,Yt,Rt*.92,.075,Rt*.92,8,4),xa(a,q0,nt+Rt*.32,Yt,Rt*.72,Rt*.42,Rt*.72,8,5);for(let it=0;it<22;it++){const Mt=it*2.39996+e()*.5,kt=Rt*g(e,.1,.95),Gt=nt+g(e,.05,Rt*.88),At=zt(q0+Math.cos(Mt)*kt,Gt,Yt+Math.sin(Mt)*kt),Pt=zt(Math.cos(Mt)*g(e,.35,.95),g(e,.25,.95),Math.sin(Mt)*g(e,.35,.95)),$t=it%5===0,Jt=$t?g(e,.09,.14):g(e,.11,.18);fo(h,At,Pt,Jt,Jt*.72,g(e,-1.1,1.1),.02,$t?g(e,1.08,1.44):g(e,.16,.56))}}for(const[q0,Yt]of P0){const Rt=yt(q0,-112,.28),nt=yt(Yt,-64.3,.28);if(Math.hypot(Rt- -111.8,nt- -64.1)<.42)continue;const it=St(Rt,nt)+r;for(let Mt=0;Mt<8;Mt++){const kt=Mt*2.39996+e()*.4,Gt=zt(Rt+Math.cos(kt)*.14,it+g(e,.04,.18),nt+Math.sin(kt)*.14),At=zt(Math.cos(kt)*.7,g(e,.3,.9),Math.sin(kt)*.7),Pt=g(e,.1,.16);fo(h,Gt,At,Pt,Pt*.7,g(e,-1,1),.018,Mt===0?g(e,1.1,1.42):g(e,.18,.54))}}}for(const Nt of p2)cf(t,o,Nt);const[p,w]=os.southRow.points,b=_e(p,[w[0]-p[0],w[1]-p[1]]),[x,z]=vt(b,6.35,2.05);ff(t,o,x,z,-b.cx,-b.cz);const[y,S]=vt(b,-1.55,1.85);Ni(t,o,y,S,.87);const[M,k]=ls.parterre.nwCorner.benchAt;lf(t,o,M,k,-.85,.52);const[A,T]=ls.parterre.nwCorner.signAt;hf(t,o,A,T,-.52,-.85);const[I,G]=yo.binYard.front,P=G[0]-I[0],E=G[1]-I[1],q=Math.hypot(P,E)||1,j=P/q,R=E/q,D=yo.frame.east,L=St((I[0]+G[0])*.5,(I[1]+G[1])*.5)+.02,C=yo.binStoreDetails.containers,[F,Z,et]=C.size;for(let Nt=0;Nt<C.count;Nt++){const P0=yt(C.from,C.to,Nt/Math.max(1,C.count-1)),N0=I[0]+j*P0+D[0]*C.inward,f0=I[1]+R*P0+D[1]*C.inward;tc(t.yellowBin,t,o,N0,f0,j,R,F,Z,et,L)}{const Nt=o(t.base.ironBlack),P0=o(t.base.ceramicWhite),N0=yo.binStoreDetails.inside.lantern,f0=-11.5+N0.fromNorthWall,[q0,Yt]=vo(f0,-.14),[Rt,nt]=vo(f0,-.14-N0.out),it=Math.min(L+N0.y,L+2.35);ao(Nt,q0,Yt,j,R,-.05,.05,-.02,.02,it-.34,it+.08),a0(Nt,zt(q0,it,Yt),zt(Rt,it,nt),.018,.016,6),a0(Nt,zt(q0,it-.3,Yt),zt(yt(q0,Rt,.72),it,yt(Yt,nt,.72)),.013,.012,5),a0(Nt,zt(Rt,it,nt),zt(Rt,it+.08,nt),.04,.1,6),a0(P0,zt(Rt,it+.08,nt),zt(Rt,it+.32,nt),.1,.15,6),a0(Nt,zt(Rt,it+.32,nt),zt(Rt,it+.48,nt),.19,.02,6)}const X=[-34.24,9.81],rt=[-5.33,43.75],at=Math.hypot(rt[0]-X[0],rt[1]-X[1])||1,wt=(rt[0]-X[0])/at,_t=(rt[1]-X[1])/at,Bt=-_t,Lt=wt,Zt=(Nt,P0)=>[X[0]+wt*Nt+Bt*P0,X[1]+_t*Nt+Lt*P0];for(const Nt of[17.4,19.3]){const[P0,N0]=Zt(Nt,1.05);rf(t,o,P0,N0,Bt,Lt)}const[e0,i0]=Zt(21.4,1);tc(t.disabledBlue,t,o,e0,i0,wt,_t,1.32,1.04,1.44);const[R0,h0]=Zt(23.1,1);tc(t.yellowBin,t,o,R0,h0,wt,_t,1.32,1.04,1.44);const[J0,X0,Et]=m1.containers.size,Ft=Math.atan2(49.6-48.9,-6.6- -8),S0=Math.cos(Ft),k0=Math.sin(Ft);for(const[Nt,P0]of m1.containers.centres)tc(t.greyBin,t,o,Nt,P0,S0,k0,J0,X0,Et);{const[Nt,P0]=Sr,N0=St(Nt,P0),f0=o(t.blueBollard),q0=o(t.base.ironBlack);zc(q0,Nt,N0,P0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Yt=.78,Rt=.136;zc(f0,Nt,N0,P0,[[Rt,.015],[Rt,Yt*.36],[Rt,Yt*.52],[Rt,Yt*.64],[Rt,Yt*.8],[Rt,Yt-.048],[Rt*.94,Yt-.024],[Rt*.72,Yt-.008],[Rt*.36,Yt],[0,Yt+.004]],20,1,Yt);const nt=bn.eastTerrace.ring,it=nt[3],Mt=nt[4],kt=Mt[0]-it[0],Gt=Mt[1]-it[1],At=Math.hypot(kt,Gt)||1,Pt=kt/At,$t=Gt/At,Jt=-$t,b0=Pt,w0=(St(it[0],it[1])+St(Mt[0],Mt[1]))*.5,y0=w0+3.6,z0=[.81,.84,.87,.9,.93,.955,.98];for(let Ht=0;Ht<z0.length;Ht++){const p0=z0[Ht],g0=it[0]+kt*p0+Jt*1.45,u0=it[1]+Gt*p0+b0*1.45,D0=zt(g0,y0+g(e,.05,.28),u0),v0=g(e,.85,1.55),c0=g(e,.25,.82),G0=g(e,-.4,.4),Q0=zt(g0+Jt*v0*.52+Pt*G0*.5,D0.y-c0*.32,u0+b0*v0*.52+$t*G0*.5),te=zt(g0+Jt*v0+Pt*G0,Math.max(w0+2.65,D0.y-c0),u0+b0*v0+$t*G0);Uo(n,[D0,Q0,te],[.016,.01,.005],6,2);for(let me=0;me<18;me++){const E0=.16+.84*(me/17),Vt=E0<.5?D0.clone().lerp(Q0,E0*2):Q0.clone().lerp(te,(E0-.5)*2),Qt=me%2===0?1:-1,l0=zt(Jt*g(e,.45,.9)+Pt*Qt*g(e,.25,.72),g(e,-.75,.15),b0*g(e,.45,.9)+$t*Qt*g(e,.25,.72)),ne=g(e,.12,.19);fo(h,Vt,l0,ne,ne*g(e,.24,.34),g(e,-.9,.9),.014,g(e,.34,.68))}}{const Ht=it[0]+kt*.68-Jt*2.8,p0=it[1]+Gt*.68-b0*2.8;cn(n,h,e,Ht,p0,7.6,2.5,.1,.34,.24,5)}const mt=wr.points,Tt=mt[1],It=mt[2],Ct=It[0]-Tt[0],d0=It[1]-Tt[1],C0=Math.hypot(Ct,d0)||1,ue=Ct/C0,Dt=d0/C0,t0=Dt,o0=-ue,n0=1.95;for(let Ht=0;Ht<12;Ht++){const p0=yt(.42,.94,Ht/11),g0=Tt[0]+Ct*p0-t0*.48,u0=Tt[1]+d0*p0-o0*.48,v0=St(g0,u0)+n0,c0=g(e,.32,.86),G0=zt(g0+t0*.26,v0+c0*.55,u0+o0*.26);a0(n,zt(g0,v0-.5,u0),G0,.022,.01,5);for(let Q0=0;Q0<14;Q0++){const te=Q0*2.39996+e()*.5,me=zt(g0+ue*g(e,-.35,.35)+t0*g(e,-.05,.42),v0+g(e,-.04,c0),u0+Dt*g(e,-.35,.35)+o0*g(e,-.05,.42)),E0=zt(t0*g(e,.2,.85)+ue*Math.cos(te)*.55,g(e,.15,.95),o0*g(e,.2,.85)+Dt*Math.cos(te)*.55),Vt=Q0===0&&Ht%2===0,Qt=g(e,.11,.18);fo(h,me,E0,Qt,Qt*g(e,.42,.64),g(e,-1,1),.018,Vt?g(e,1.08,1.42):g(e,.18,.58))}}}}}function pf(t,o){const e=new ss;e.name="X3";const n=Jh(t),s=new Map;function c(a){let h=s.get(a);return h||(h=new be,s.set(a,h)),h}Zh(n,c,o),Hh(n,c),df(n,c);for(const[a,h]of s){if(h.vertexCount===0)continue;const u=new Ae(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function uf(t,o){const e=Kt(2446),n=o(t.bark),s=o(ce({key:"e1-garden",params:{side:Yo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),c=Wc(e,.65,(l,i,f,r,p)=>a0(n,l,i,f,r,p),(l,i,f,r,p,w,b)=>{const x=new ft(-Math.sin(i),0,Math.cos(i)).multiplyScalar(r*.5),z=l.clone().add(new ft(Math.cos(i)*f,p-w,Math.sin(i)*f)),y=l.clone().lerp(z,.48);y.y+=w*.26,s.seed=b,s.quad(Xe(l),Xe(y.clone().add(x)),Xe(z),Xe(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=aa.furtherNorthLawn,v=xe(a.s,a.o,Ce+1.78);a0(n,xe(a.s,a.o,Ce),v,.21,.16,9);for(let l=0;l<7;l++){const i=xe(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Ce+2.25+e()*.44);a0(n,v,i,.11,.064,8),c.shrub(i,l,.42,.21)}c.shrub(xe(h.s,h.o,Ce),h.s,h.height,h.radius,1.2);for(const l of[-1,1])c.climber(xe(104.2+l*.83,-4.35,Ce),xe(104.2+l*.76,-4.38,1.43),xe(104.2+l*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);a0(m,xe(u.s,u.o,Ce),xe(u.s,u.o,u.height+Ce),.048,.033,10),a0(m,xe(u.s,u.o,u.height+Ce),xe(u.s,u.o,u.height+Ce+.08),.09,.2,8),a0(o(t.ceramicWhite),xe(u.s,u.o,u.height+Ce+.08),xe(u.s,u.o,u.height+Ce+.35),.15,.21,8),a0(m,xe(u.s,u.o,u.height+Ce+.35),xe(u.s,u.o,u.height+Ce+.55),.26,.017,8);const d=o(t.timberGreen);for(const l of aa.candelabraCacti.items){const i=xe(l.s,l.o,.88);a0(n,xe(l.s,l.o,-.36),i,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const r=f*2.4,p=(.12+.32*e())*l.spread,w=l.s+Math.cos(r)*p,b=l.o+Math.sin(r)*p*.68,x=xe(w,b,1.5+e()*.61),z=xe(w,b,l.height-.9*e());a0(d,i,x,.105,.086,6),a0(d,x,z,.091,.045,6);const y=xe(w+.19*Math.cos(r),b+.19*Math.sin(r),x.y+.35);a0(d,x,y,.071,.056,6),a0(d,y,xe(w+.19*Math.cos(r),b+.19*Math.sin(r),z.y-.26),.055,.027,6)}}return c}function mf(t,o){const e=new ss;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new be),n.get(f)}function c(f,r,p){const[w,b]=Ue(f,r);return[w,p,b]}function a(f,r,p,w,b,x,z,y=z){Ho(s(f),[c(r,w,z),c(r,b,z),c(p,b,y),c(p,w,y)],0,x)}const h=s(o),u=[[Ga,0],[Ga+.5,-.012],[90.8,-.012],[93.1,Ce-.014],[Ca,Ce-.014]];for(let f=1;f<u.length;f++){const[r,p]=u[f-1],[w,b]=u[f];h.quad(c(r,-6,0),c(r,-5,p),c(w,-5,b),c(w,-6,0)),h.quad(c(r,-5,p),c(r,2,p),c(w,2,b),c(w,-5,b)),h.quad(c(r,2,p),c(r,3,0),c(w,3,0),c(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const v=Z2();a(v,Ga,n1,-.95,.95,-.4,0),a(v,n1,w1,a1,.95,-.4,0,Ce);for(const[f,r]of[n1,Kn[1],Kn[0]].entries()){const p=[Kn[1],Kn[0],w1][f],w=ka((r+p)/2,-.4);a(t.stucco,r,p,-.95,a1,-.4,w-.032);const b=f===2?p:p-.085;a(v,r,b,-.95,a1,w-.032,w),b<p&&a(t.junctionStone,b,p,-.95,a1,w-.032,w)}a(v,w1,96.6,-.95,.95,-.4,Ce),a(v,94.6,96.6,-2,-.95,-.4,Ce),a(v,96.6,Ca,-.95,.95,-.4,Ce),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Ce);const m=$c.gardenWall;a(t.stucco,...Ma(m.s),-4.76,-4.54,-.4,Ce+m.heightStart,Ce+m.heightEnd),a(t.stucco,...Ma(m.s),-4.23,-4.07,-.4,Ce+.15,Ce+.38),a(t.stucco,Ga,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ka(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let r=0;r<8;r++)a(t.timber,f-.45+r*.114,f-.344+r*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const r=m.door.s-.575+f*.048,p=w=>Math.sqrt(Math.max(0,w*w-(r+.024-m.door.s)**2));a(t.painted,r,r+.048,-4.55,-4.46,Ce,Ce+1.58+p(.58)),Math.abs(r+.024-m.door.s)<.46&&a(t.timberDark,r,r+.047,-4.47,-4.44,Ce,Ce+1.49+p(.46))}const d=uf(t,s);for(const f of Ji.planters){const[r,p]=f.s;if(r<71||p>Ca)continue;const[w,b]=[...f.o].sort((y,S)=>y-S),x=y=>Math.max(ka(y,w),ka(y,b),ka(y,.5))+f.height,z=[r,n1,...Kn.slice().reverse(),p].filter(y=>y>=r&&y<=p);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=f.height>.3||f.id==="cervantes-alberto-corner-bed";A&&f.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const T=Math.ceil((M-S)/.5);for(let I=0;I<T;I++){const G=(I+.5)/T,P=S+(M-S)*G,E=xe(P,(w+b)/2,x(S)*(1-G)+x(M)*G);d.shrub(E,P,f.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}f.coping==="brick"&&a(t.terracotta,r,p,w-.015,w+.135,x(r),x(r)+.038)}const l=$c.seatPillar;a(t.stucco,...Ma(l.s),-1.8,-.95,-.4,Ce+l.seatHeight),a(t.stucco,...Ma(l.s),-1.8,-1.37,Ce+l.seatHeight,Ce+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Ce+l.pillarHeight,Ce+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Ce+.54,Ce+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Ce+.57,Ce+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Ce+1.15,Ce+1.36);const i=$c.brickSteps;for(let f=0;f<i.risers;f++){const r=-.95-f*.28,p=Ce+i.totalRise*(f+1)/i.risers;a(t.painted,...Ma(i.s),r-.28,r,-.4,p-.036);for(let w=0;w<6;w++){const b=i.s[0]+w*.126;a(t.terracotta,b,b+.124,r-.28,r+.015,p-.036,p)}}a(t.terracotta,...Ma(i.s),-2.18,-1.79,-.4,Ce+i.totalRise);for(const[f,r]of n){const p=new Ae(r.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(pf(t,o)),e}function Ma(t){return[t[0],t[1]]}function vf({x0:t,x1:o,z0:e,z1:n}){const[s,c]=Ue(71.7,-6),[a,h]=Ue(123,-6),[u,v]=Ue(123,3),[m,d]=Ue(71.7,3),l=Math.min(n,$o.z1),i=new Bs([[t,-n],[t,-e],[-118,-e],[a,-h],[s,-c],[m,-d],[u,-v],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,r])=>new co(f,r)));return new Wl(i).rotateX(-Math.PI/2)}function gf(t){const o=new ss;o.name="D2";const e=ce({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new be),n.get(b)}function c(b,x,z=Tn(b)){const[y,S]=ta(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...En(...Ue(2,-1.03))],[...En(...Ue(2,1.03))],[2,6.49],[44,6.49],[...En(...tn(0,-1))],[...En(...tn(0,1))],[...En(...tn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];s(e).quadUV(c(x,-2.4),c(y,-2.4),c(y,S),c(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),s(t.stucco).quad(c(x,z),c(y,S),c(y,S,0),c(x,z,0))}function h(b,x,z,y,S,M,k){const[A,T]=ta((x+z)/2,(y+S)/2);s(b).obox(A,T,uc.ax,uc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=Tn(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Kt(2269),v=new Or(new Gs(1,1),t.foliageCore,352),m=new jl;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=ta(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));m.position.set(M,z-1.6+u()*3.6,k),m.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),m.rotation.set(.22*u(),S,.33*u()),m.updateMatrix(),v.setMatrixAt(b*22+y,m.matrix)}}v.name="D2-west-screen",v.castShadow=v.receiveShadow=!0,o.add(v);for(const[b,x]of[[-160,-24],[50,180]])s(t.lawn).quad(c(b,-35,-.12),c(x,-35,-.12),c(x,48,-.12),c(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])s(t.lawn).quad(c(b,2),c(x,2),c(x,6.5),c(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=Tn(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>Tn(y)-.23*So((35.5-y)/16,0,1);Ho(s(t.lawn),[c(b,6.58,x+.04),c(b+1,6.58,Tn(b+1)+.04),c(b+1,9.1,z(b+1)),c(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=En(b,x),y=6.78,S=Tn(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,T,I)=>h(k,z-A,z+A,y-A,y+A,S+T,S+I);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,T,I)=>{const[G,P]=Ue(A,T*b);return[G,I,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=c(z,6.49,.89),k=c(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);Ho(s(t.lawn),[y,M,A,S],0,0)}else Ho(s(t.lawn),[k,y,S,M],0,0)}const[d,l]=zn,i=s(D2());function f(b,x,z=w2(b,x)){const[y,S]=tn(b,x);return[y,z,S]}const r=s(t.painted),p=s(j2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=mc(x),S=mc(z);if(i.quadUV(f(y,x),f(S,z),f(l,z),f(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>f(k,A,.88-.001*k);p.quad(M(Ua,x),M(Ua,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(T,I)=>f(T,I,.93);r.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),r.quad(f(M,x,0),f(k,z,0),A(k,z),A(M,x)),r.quad(A(M+.1,x),A(k+.1,z),f(k+.1,z,0),f(M+.1,x,0)),b===1&&r.quad(f(M,x,0),A(M,x),A(M+.1,x),f(M+.1,x,0)),b===w.length-1&&r.quad(A(k,z),f(k,z,0),f(k+.1,z,0),A(k+.1,z))}}Ho(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Ho(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(d-.1,5.3,.83),f(d-.1,3.6,.83)],0,0),s(t.stucco).quad(f(d,5.3),f(d,5.3,0),f(l,5.3,0),f(l,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(d-.1,3.6,0),f(d-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,x]of n){const z=new Ae(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==i,o.add(z)}return o}function wf(t,o,e,n){const s=t.outline,c=s.length;function a(b,x){return s.map(([z,y],S)=>{const M=s[(S+c-1)%c],k=s[(S+1)%c],[A,T]=xn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,T]})}const h=t.height,u=t.wall,v=h-.052,m=a(.012,0),d=a(.012,h-.04),l=a(0,h-.04),i=a(0,h),f=a(u,h),r=a(u,v);function p(b,x,z){for(let y=0;y<c;y++){const S=(y+1)%c;b.quad(x[y],z[y],z[S],x[S])}}p(o,m,d),p(e,d,l),p(e,l,i),p(e,i,f),p(o,f,r);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of q1.triangulateShape(x.map(([A,,T])=>new co(A,T)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,r,1),w(o,m,-1),v}function xf(t,o,e,n){const{width:s,bottom:c,height:a,projection:h,bars:u,mid:v,frame:m}=t;function d(r,p,w,b,x,z,y){const S=(M,k)=>{const[A,T]=vt(m,v+M,-k);return[A,y,T]};Ho(r,[S(p,x),S(p,b),S(w,b),S(w,x)],y-z)}const l=s/2,i=h,f=c+a;d(n,-l-.07,l+.07,0,i+.035,c-.055,c),d(o,-l,l,0,.038,c,f);for(const r of[-l,0,l])d(o,r-.025,r+.025,.038,.073,c,f);for(let r=c+.045;r<f-.05;r+=.088)for(const p of[-1,1]){const w=p*l/2;d(o,w-l/2+.028,w+l/2-.028,.038,.06,r,r+.078)}for(let r=0;r<u;r++){const p=-l+r*s/(u-1);d(e,p-.012,p+.012,i-.012,i+.012,c,f)}for(const r of[-1,1]){const p=r*l;d(e,p-.012,p+.012,i/2-.012,i/2+.012,c,f);for(const w of[c+.04,c+.48,f-.1])d(e,p-.016,p+.016,.065,i-.012,w,w+.03)}for(const r of[c+.04,c+.48,f-.1])d(e,-l-.025,l+.025,i+.012,i+.04,r,r+.03)}function bf(t,o){const e=new ss;e.name="MP2";const n=new Map;function s(m){return n.has(m)||n.set(m,new be),n.get(m)}const c=new be,a=s("bark");function h(m,d,l,i,f,r,p){const w=new ft(Math.cos(d),0,Math.sin(d)),b=new ft(-w.z,0,w.x);c.seed=p;const x=(z,y)=>Xe(m.clone().addScaledVector(w,l*z).addScaledVector(b,i*y).add(new ft(0,f*z-r*z*z-.26*i*Math.abs(y),0)));for(const z of[-1,1])c.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),c.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const m of g3){const d=wf(m,s("stucco"),s("coping"),s("soilMound")),l=m.planting;for(let i=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,i++){const r=Kt(pn(m.id+"-"+i)),[p,w]=xn(f,l.across),b=new ft(p,d-.009,w);if(l.kind==="mixed"&&i%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*r(),.012+.015*r(),.34+.37*r(),.075+.22*r(),.35+.35*r());else{const x=Wc(r,o,(y,S,M,k,A)=>a0(a,y,S,M,k,A),h),z=l.scale*(m.id==="south-lane-right-far-bed"&&i===0?.42:.68);x.shrub(b,r()*6.28,l.scale*l.heightScale*(.93+.16*r()),z)}}}for(const m of m2)xf(m,s("timberDark"),s("ironBlack"),s("terracotta"));const u=ce({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=Yo;function v(m,d,l){const i=new Ae(d.build(),l);i.name="MP2-"+m,i.castShadow=i.receiveShadow=!0,e.add(i)}v("leaves",c,u);for(const[m,d]of n)v(m,d,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof Ae&&m.geometry.dispose();u.dispose()},e}const Dr=.026,J2=46,Dn=J2*Dr/2;function yf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new _1(e);s.colorSpace=Tc;const c=Ya(s,new A0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let v=13.21,m=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){v-=.09;continue}n.fillText(i,(m+.5)*116,149,88),o("ironBlack",v-.04,v+.04,.97,.991,1.976,2.15);for(const[r,p]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Xe(xe(v+(.5-r)*.079,.968,2.063+(p-.5)*.167))),h.push((m+r)*116/1536,p);const f=m*4;u.push(f,f+2,f+1,f+2,f+3,f+1),v-=.085,m++}const d=new Fo;d.setAttribute("position",new Ze(a,3)),d.setAttribute("uv",new Ze(h,2)),d.setAttribute("aSeed",new Ze(new Array(a.length/3).fill(0),1)),d.setIndex(u),d.computeVertexNormals(),c.side=Yo;const l=new Ae(d,c);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Mf(t,o,e,n){const s=e("ironBlack"),c=e("ironGreen");function a(v,m,d,l){const i=l/2;o("lanternPane",v-i*.82,v+i*.82,m-i*.82,m+i*.82,d,d+l*1.32);for(const r of[-1,1])for(const p of[-1,1]){const w=xe(v+r*i*.78,m+p*i*.78,d),b=xe(v+r*i,m+p*i,d+l*1.35);a0(s,w,b,.01),a0(s,b,xe(v,m,d+l*1.87),.018)}o("ironBlack",v-i*.86,v+i*.86,m-i*.86,m+i*.86,d-.014,d+.014),o("ironBlack",v-i*1.15,v+i*1.15,m-i*1.15,m+i*1.15,d+l*1.31,d+l*1.36);const f=(r,p,w)=>Xe(xe(v+(r===0||r===3?-p:p),m+(r<2?-p:p),d+l*w));for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(f(p,i*1.15,1.36),f(r,i*1.15,1.36),f(r,.018,1.86),f(p,.018,1.86))}a0(s,xe(v,m,d+l*1.72),xe(v,m,d+l*2.07),.035,.012)}function h(v,m,d,l,i){const f=v-d/2,r=v+d/2;o("painted",f-.055,r+.055,m-.19,m+.08,l-.19,l),o("terracotta",f-.05,r+.05,m-.205,m+.12,l,l+.032),o("painted",f-.07,r+.07,m-.18,m+.08,i,i+.085),o("painted",f-.105,r+.105,m-.21,m+.04,i+.085,i+.14);const p=Math.round(d/.109);for(let w=0;w<=p;w++){const b=f+w*d/p;o("ironGreen",b-.009,b+.009,m-.169,m-.15,l+.03,i)}for(const w of[l+.08,l+.48,l+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,r+.012,m-.178,m-.153,w,w+.021);for(const b of[f,r])o("ironGreen",b-.011,b+.011,m-.16,m+.06,w,w+.021)}}n.forEach(({s:v,face:m,width:d,sill:l,head:i},f)=>{if(f)for(const p of[-1,1]){const w=v+p*d*.25;o("timberBench",w-d*.245,w+d*.245,m+.077,m+.122,l,i);for(const b of[-1,1]){const x=w+b*(d*.25-.032);o("timberDark",x-.029,x+.029,m+.047,m+.079,l,i)}for(let b=l+.09;b<i-.05;b+=.055)o("timberDark",w-d*.25+.061,w+d*.25-.061,m+.064,m+.08,b,b+.043)}if(!f){o("timberBench",v-.405,v+.405,m+.092,m+.122,l,i),o("timber",v-.322,v+.322,m+.07,m+.092,l+.092,i-.1),o("timberBench",v-.295,v+.295,m+.062,m+.07,l+.123,i-.128);for(const w of[-1,1]){const b=v+w*.37;o("timberDark",b-.036,b+.036,m+.035,m+.1,l,i)}for(let w=0;w<48;w++){const b=v-.48+w*.02;o("painted",b,b+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",v-.5,v+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const b=v+w*(d/2+.055);o("painted",b-.055,b+.055,m-.047,m+.02,l-.14,i+.043)}const p=[[v-Dn,i]];for(let w=0;w<J2;w++){const b=w*Dr-Dn,x=v+((w+1)*Dr-Dn),z=2.59+.122*Math.cos(5.1*b);p.push([v+b,z],[x,z]),o("painted",v+b,x,.804,1.32,z-.006,z+.065),o("coping",v+b,x,.846,.99,z-.043,z-.005)}p.push([v+Dn,i]),qr(e("stucco"),Qn,.985,1.26,p);return}o("stucco",v-d/2,v+d/2,m,m+.047,l,l+.49),o("stucco",v-d/2,v+d/2,m,m+.047,i-.23,i),o("terracotta",v-d/2,v+d/2,m-.02,m+.06,l+.49,l+.515),o("stucco",v-d/2-.035,v+d/2+.035,m-.148,m+.005,0,l-.19),o("painted",v-d/2-.05,v+d/2+.05,m-.175,m-.14,0,.756),h(v,m,d,l,i),o("timberDark",v-.48,v+.48,m-.011,m+.025,4.18,5.54),h(v,m,.96,4.18,5.54);const r=v+.99;o("ironBlack",r-.05,r+.05,m-.045,m+.02,2.42,2.86),a0(s,xe(r,m,2.56),xe(r,m-.45,2.56),.017);for(let p=0;p<22;p++){const w=b=>xe(r,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));a0(s,w(p*.237),w((p+1)*.237),.008)}for(const p of[.093,.303]){const w=b=>xe(r,m-p+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)a0(s,w(.3*b),w(.3*(b+1)),.006)}a(r,m-.44,2.565,.225)}),yf(t,o);for(const[v,m,d]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",v,m,d-.032,d,3.52,3.6),o("stucco",v,m,d-.12,1.93,6.23,6.36),o("coping",v,m,d-.19,d-.12,6.29,6.36);const l=Math.ceil((m-v)/.166);for(let i=0;i<l;i++){const f=v+(i+.5)*(m-v)/l;a0(e("roof"),xe(f,d-.2,6.39),xe(f,1.95,6.54),.083,.071,10)}}a0(e("painted"),xe(19.63,1.046,.59),xe(19.63,1.046,6.28),.044);for(const v of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,v,v+.029),a0(c,xe(19.63,1.046,v),xe(19.63,1.046,v+.029),.05,.05,10);for(let v=0;v<30;v++){const m=-1.93+v*.031,d=2.02+.14*Math.sin(v*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,d),o("painted",8.8,9.2,m,m+.031,d-.01,d+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),a0(c,xe(9.58,-1.88,1.05),xe(9.58,-1.88,3.58),.057,.034,10),a0(c,xe(9.58,-1.88,1.05),xe(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let v=0;v<=30;v++){const m=-.905+v*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let v=0;v<3;v++)for(let m=0;m<2;m++)o("ironBlack",10.11+v*.06,10.14+v*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function u(v,m,d,l,i,f){const r=(b,x)=>Xe(xe(b,x,Ta(b)+f)),p=[r(m,l),r(m,i),r(d,i),r(d,l)];e(v).quad(p[0],p[1],p[2],p[3]);const w=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const x=p[b],z=p[(b+1)%4];e(v).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let v=0;v<19;v++)u("terracotta",8.535+.018*v,8.539+.018*v,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[v,m,d,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=m-l/2,f=m+l/2,r=v-d/2,p=v+d/2;if(u("ironBlack",r,p,i,f,.003),u(v<15?"coping":"ironGreen",r+.012,p-.012,i+.012,f-.012,.005),v>15){for(let w=i+.025;w<f-.018;w+=.016)u("ironBlack",r+.018,p-.018,w,w+.005,.0065);if(v<29)for(let w=r+.025;w<p-.018;w+=.022)u("ironBlack",w,w+.004,i+.018,f-.018,.0075);for(const w of[-.019,.019])u("ironBlack",v-.01,v+.01,m+w-.015,m+w+.015,.009)}else u("ironBlack",v-.013,v+.013,m-.011,m+.011,.007)}}const Vi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function zf(t,o){const e=new ss;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new be),n.get(f)}const c=(f,r,p)=>{const[w,b]=f===_c?Kr(r):Ue(f,r);return[w,p,b]},a=(f,r,p,w,b,x,z)=>{if(f==="coping"){Ho(s(f),[c(r,w,z),c(r,b,z),c(p,b,z),c(p,w,z)],z-x);return}const[y,S]=Ue((r+p)/2,(w+b)/2);x>0&&s(f).quad(c(r,w,x),c(p,w,x),c(p,b,x),c(r,b,x)),s(f).obox(y,S,Qn.ax,Qn.az,p-r,b-w,x,z)};function h(f,r,p,w=!0){const b=new Ae(r.build(),p);b.name=f,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new be;for(let f=1;f<ja.length;f++){const[r,p]=ja[f-1],[w,b]=ja[f],x=f===4?1.12:1.03;u.quad(c(r,-x,p),c(r,x,p),c(w,x,b),c(w,-x,b));for(const z of[-1,1]){if(z<0&&r===10.1)continue;const y=x*z,S=[c(r,y,0),c(w,y,0),c(w,y,b),c(r,y,p)];z<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const v=s("stucco");u.quad(c(10.1,-1.5,.57),c(10.1,-1.03,.57),c(11.5,-1.03,.57),c(11.5,-1.5,.57)),v.quad(c(11.5,-1.5,0),c(10.1,-1.5,0),c(10.1,-1.5,.57),c(11.5,-1.5,.57));function m(f,r,p,w){v.quad(c(f,r,0),c(f,p,0),c(f,p,w),c(f,r,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const r=f<0?-1.08:.99,p=r+.09,w=s("painted"),b=Ta(2)+.023,x=Ta(6.4)+.023;w.quad(c(2,r,b),c(2,p,b),c(6.4,p,x),c(6.4,r,x));for(const[z,y,S]of[[2,6.4,p],[6.4,2,r]])w.quad(c(z,S,0),c(y,S,0),c(y,S,Ta(y)+.023),c(z,S,Ta(z)+.023));w.quad(c(2,r,0),c(2,p,0),c(2,p,b),c(2,r,b)),w.quad(c(6.4,p,0),c(6.4,r,0),c(6.4,r,x),c(6.4,p,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const d=(f,r,p,w)=>({left:Ue(f,r),right:Ue(f,p),base:0,top:w});A1(s("painted"),[d(11.5,-.99,-.91,.707),d(24.95,-.99,-.91,.707),d(25.78,-.878,-.758,.8)]),A1(s("soil"),[d(11.5,-1.9,-.94,.69),d(24.95,-1.9,-.94,.69),d(25.78,-1.9,-.82,.69),d(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,r,p,w){const{s:b,face:x,width:z,sill:y,head:S}=Vi[f],M=b-z/2,k=b+z/2,A=f===0?1.26:1.91;f===0?qr(s("stucco"),Qn,x,A,[[r,0],[p,0],[p,w],[b+Dn,w],[b+Dn,S],[k,S],[k,y],[M,y],[M,S],[b-Dn,S],[b-Dn,w],[r,w]]):qr(s("stucco"),Qn,x,A,[[r,0],[p,0],[p,w],[r,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),f&&a("painted",r,p,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Ae(new jo(.48,1.05,_n.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(_n.x,_n.soil/2,_n.z),i.receiveShadow=!0,e.add(i),Mf(e,a,s,Vi),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var r;f instanceof Ae&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((r=f.material.map)==null||r.dispose(),f.material.dispose()))})};for(const[f,r]of n)h("W1-"+f,r,t[f]);return e}const Yn=.051;function Sf(t){const o=new ss;o.name="Eva-steps",o.position.set(Ms.ox,0,Ms.oz),o.rotation.y=Math.atan2(-Ms.az,Ms.ax);const e=new be,n=new be,[s,c]=Ve.across;Ve.risers.forEach((u,v)=>{const m=Ve.risers[v+1]??Ve.end,d=.5*(v+1)/Ve.risers.length,l=d-Yn;e.box(u,0,s,m,l,c),n.box(u,l,s,u+Yn,d,c),n.quad([u+Yn,l,s],[u+Yn,d,s],[m,d,s],[m,l,s]),n.quad([m,l,c],[m,d,c],[u+Yn,d,c],[u+Yn,l,c]),n.quad([m,l,s],[m,d,s],[m,d,c],[m,l,c])});function a(u,v,m){const d=(r,p)=>e.vertex([r,p,u],[0,0,m],r,p),l=d(0,0),i=d(v,0),f=d(v,.5*v/Ve.end);e.tri(l,m>0?i:f,m>0?f:i)}a(-.64,Ve.end,-1),a(s,Ve.risers[0],1);for(const[u,v]of[[-1.05,-.64],[c,1.05]])e.quad([Ve.end,0,u],[Ve.end,0,v],[Ve.end,.5,v],[Ve.end,.5,u]);const h=ce({key:"eva-stone",surface:`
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
}`});for(const u of[new Ae(e.build(),t.painted),new Ae(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Sc=xr.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),kf="elena-south-lawn-west-wall",Xn=(t,o)=>_e(t,[o[0]-t[0],o[1]-t[1]]),rc=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function An(t){return(o,e,n,s,c,a,h)=>{const[u,v]=vt(t,(e+n)/2,(s+c)/2);o.obox(u,v,t.ax,t.az,Math.abs(n-e),Math.abs(c-s),a,h)}}function dr(t,o,e,n){for(let s=1;s<o.length;s++){const c=o[s-1],a=o[s];An(Xn(c,a))(t,-.012,rc(c,a)+.012,-e/2,e/2,0,n)}}function pr(t,o,e,n,s=!1,c=!1,a){const h=e/2,u=Math.min(.02,h*.68),v=o.map(([i,f])=>new co(i,f)),m=[],d=(i,f,r=0)=>{const p=[];a!==void 0&&(r=Math.max(r,a-n));const w=(b,x,z,y)=>p.push(t.vertex([i.x-f.y*b,x>0?x+r:0,i.y+f.x*b],[-f.y*z,y,f.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),m.push(p)},l=v.length;v.forEach((i,f)=>{const r=i.clone().sub(v[(f+l-1)%l]).normalize(),p=v[(f+1)%l].clone().sub(i).normalize();if(!s&&(f===0||f===l-1)){if(d(i,f===0?p:r,c&&f===0?We:0),c&&f===0){const y=V0(le,i.x,i.y)[0],S=p.x*le.ax+p.y*le.az;d(i.clone().addScaledVector(p,(Oo-y)/S),p,We)}return}const w=Math.atan2(r.cross(p),r.dot(p));if(Math.abs(w)<.001){d(i,p);return}const b=h+.006,x=i.clone().addScaledVector(r,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new co(-r.y,r.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=c&&f===1?We*V0(le,M.x,M.y)[0]/Oo:0;d(M,new co(Math.cos(r.angle()+S),Math.sin(r.angle()+S)),k)}}),s&&m.push(m[0]);for(let i=1;i<m.length;i++){const f=m[i-1],r=m[i];for(let p=1;p<f.length;p++)t.tri(f[p-1],f[p],r[p]),t.tri(f[p-1],r[p],r[p-1])}if(!s)for(const i of[m[0].slice().reverse(),m[m.length-1]]){const f=i.map(w=>t.pos.slice(w*3,w*3+3)),r=new ft().subVectors(new ft(...f[1]),new ft(...f[0])).cross(new ft().subVectors(new ft(...f[f.length-1]),new ft(...f[0]))).normalize(),p=f.map(w=>t.vertex(w,[r.x,r.y,r.z],0,w[1]));for(let w=2;w<p.length;w++)t.tri(p[0],p[w-1],p[w])}}function Q2(t){const o=eo.steps[0],e=.14,[n,s]=V0(t,...vt(le,0,.85)),c=o.width/2+e/2,a=o.front+e/2;return{width:e,end:n,far:s,near:a,bend:c,shoulder:n-e,start:c+.15}}function Pf(t){const{s:o,o:e}=mn.lamp,n=(c,a)=>vt(Mo,o+c,e+a),s=(c,a,h=16,u=[0,0])=>{const v=a.map(([d,l])=>Array.from({length:h},(i,f)=>{const r=.081+(d-2.802)*.045/.333,p=(f+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(p)+u[0]*r,l*w*Math.sin(p)+u[1]*r);return[b,d,x]})),m=(d,l)=>c.horizontal(v[d].map(([i,,f])=>[i,f]),a[d][0],l);m(0,!1);for(let d=1;d<v.length;d++)for(let l=0;l<h;l++){const i=(l+1)%h;c.quad(v[d-1][l],v[d][l],v[d][i],v[d-1][i])}m(v.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const c of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[c,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Af(t,o,e,n,s){const c=new be;for(const Et of Sc)c.horizontal(Et,.098);const a=new Ae(c.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new be;for(const Et of xr.borders){const Ft=Et.id==="cervantes-elena-lawn-1-curb",S0=Ft?[Sc[0][3],...Et.points]:Et.points;pr(h,S0,.106,.145,!1,Ft)}const u=xr.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const Et of Rn.planters)pr(h,Et.ring,Et.wall,Et.height,!0);const v=_e(eo.origin,eo.along),{width:m,far:d,near:l,bend:i,shoulder:f,start:r}=Q2(v),p=.235,w=(eo.bed.height-p)*Oo/We,b=[vt(le,5.02,.85),vt(le,w,.85),vt(v,f,d),vt(v,r,l),vt(v,i,l),vt(v,i,eo.steps[0].back)];pr(h,b,m,p,!1,!0,eo.bed.height);const x=new Ae(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(Et,Ft,S0,k0,Nt)=>{const P0=An(Et),N0=Ft-S0/2,f0=Ft+S0/2,q0=Math.sign(Nt);for(let Yt=0;Yt<10;Yt++){const Rt=N0+S0*Yt/10;P0(t.timberDark,Rt,Rt+S0/10-.004,Nt,Nt+q0*.033,.07,k0)}for(const Yt of[N0-.09,f0])P0(t.painted,Yt,Yt+.09,Nt,Nt+q0*.085,0,k0+.12);P0(t.painted,N0-.1,f0+.1,Nt,Nt+q0*.12,k0,k0+.12),P0(t.terra,N0-.04,f0+.04,Nt,Nt+q0*.2,0,.1),P0(t.ironB,f0-.17,f0-.08,Nt+q0*.03,Nt+q0*.094,1,1.046)};for(const Et of M1.walls.filter(Ft=>Ft.id.startsWith("elena-south-")))for(let Ft=1;Ft<Et.points.length;Ft++){const S0=Et.points[Ft-1],k0=Et.points[Ft],Nt=Xn(S0,k0),P0=rc(S0,k0),N0=Et.thickness/2,f0=An(Nt),q0=Et.id==="elena-south-mouth-patio-wall"&&Ft===1,Yt=q0?.765:0,Rt=q0?.142:0;if(q0&&f0(t.painted,0,P0,-N0,N0,0,Rt),f0(t.painted,Yt,P0,-N0,N0,Rt,Et.height),f0(t.painted,Yt-.025,P0+.025,-N0-.03,N0+.03,Et.height,Et.height+.065),q0){const nt=N0+.03;t.painted.horizontal([vt(Nt,Yt-.025,-nt),vt(Nt,P0+.025,-nt),vt(Nt,P0+.025,nt),vt(Nt,Yt-.025,nt)],Et.height,!1)}for(const nt of Et.doors){const[it]=V0(Nt,nt.at[0],nt.at[1]);it>0&&it<P0&&z(Nt,it,nt.width,nt.height,-N0)}for(const nt of mn.climbers.filter(it=>it.wall===Et.id&&it.segment===Ft-1)){const it=nt.side==="west"?1:-1;s.push({p:vt(Nt,nt.from,it*N0),q:vt(Nt,nt.to,it*N0),n:[it*Nt.cx,it*Nt.cz],top:nt.height+.24,base:nt.height*.46})}if(Et.id===kf&&Ft===1){const nt=mn.sign;[...nt.plaques].reverse().forEach((it,Mt)=>{const[kt,Gt]=vt(Nt,nt.from+nt.plaqueWidth/2+Mt*(nt.plaqueWidth+nt.gap),-N0);n.push({x:kt,z:Gt,y:nt.y,nx:-Nt.cx,nz:-Nt.cz,text:it,w:nt.plaqueWidth,h:nt.plaqueHeight,darkTiles:!0})})}}for(const Et of mn.facade){const Ft=An(Xn(Et.face[0],Et.face[1]));for(const S0 of Et.boxes)Ft(t.painted,S0.along[0],S0.along[1],-S0.out[1],-S0.out[0],S0.y[0],S0.y[1])}const y=Rn.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),Pf(t);const{wall:S,pergola:M,steps:k}=$s,[A,T]=S.points,I=Xn(A,T);dr(t.painted,S.points,S.thickness,S.height),dr(t.painted,S.points,S.thickness+.05,.14),z(I,S.door.along,S.door.width,S.door.height,S.thickness/2);const[G,P]=M.points,E=Xn(G,P),q=rc(G,P),j=An(E),R=M.depth/2,D=M.width/2;for(const Et of[0,q])j(t.ironG,Et-D/2,Et+D/2,-.05,.05,0,M.height),j(t.ironG,Et-D,Et+D,-.08,.08,0,.18),j(t.painted,Et-D,Et+D,-R,R,M.height-.1,M.height+.04);const L=new Bs;L.moveTo(-.1,0),L.quadraticCurveTo(q/2,.36,q+.1,0),L.lineTo(q+.1,.13),L.quadraticCurveTo(q/2,.49,-.1,.13),L.closePath();const C=new Xs(L,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(E.az,E.ax));for(const Et of[-R,0,R-.094]){const Ft=new Ae(C,o.painted),[S0,k0]=vt(E,0,Et);Ft.position.set(S0,M.height,k0),Ft.castShadow=Ft.receiveShadow=!0,e.add(Ft)}for(let Et=0;Et<=12;Et++){const Ft=Et/12,S0=M.height+.105+.18*(1-(2*Ft-1)**2);j(t.timberDark,Ft*q-.022,Ft*q+.022,-R-.06,R+.06,S0,S0+.05)}const F=Ia.planter,Z=Wr;dr(t.painted,[...Z,Z[0]],F.wall,F.height),t.coir.horizontal(Z,F.height-.025);const et=An(W1);et(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,Ft)=>{const S0=k.risers[Ft+1]??k.end,k0=fn*(Ft+1)/k.count;et(t.painted,Et,S0,-.41,.41,0,k0),et(t.terra,Et+.065,S0,-.39,.39,k0,k0+.004)});const X=An(Ms),rt=sn.gatewayAlong,at=sn.opening/2,wt=.51+sn.height;for(const Et of[-1,1]){X(t.painted,rt-.15,rt+.15,Et*at,Et*(at+sn.pierWidth),0,wt);for(let Ft=0;Ft<=9;Ft++){const S0=rt-.95+Ft*.09;X(t.ironG,S0-.01,S0+.01,Et*.816,Et*.842,.54,wt-.08)}for(const Ft of[.54,.73,1.52,wt-.3,wt-.1])X(t.ironG,rt-.97,rt-.12,Et*.807,Et*.85,Ft,Ft+.03)}X(t.painted,rt-.15,rt+.15,-at-sn.pierWidth,at+sn.pierWidth,wt,wt+sn.headHeight),X(t.painted,rt-.2,rt+.2,-at-.33,at+.33,wt+sn.headHeight,wt+sn.headHeight+.07);const _t=Ia.gateway,[Bt,Lt]=_t.points,Zt=Xn(Bt,Lt),e0=An(Zt),i0=Xn(Ia.lane.from,Ia.lane.to),R0=-V0(i0,...Bt)[1]/(Zt.ax*i0.cx+Zt.az*i0.cz),[h0,J0]=_t.opening.map(Et=>R0+Et),X0=_t.pier;e0(t.painted,0,h0,-.125,.125,0,_t.height),e0(t.painted,J0,rc(Bt,Lt),-.125,.125,0,_t.height);for(const Et of[h0-X0.width,J0])e0(t.painted,Et,Et+X0.width,-.37/2,X0.depth/2,0,X0.height);e0(t.painted,h0,J0,-.125,.125,_t.height,X0.height),e0(t.painted,h0-.46,J0+.46,-.23,.23,X0.height,X0.height+.1);for(let Et=0;Et<14;Et++)e0(t.ironB,J0-.042,J0,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])e0(t.ironB,J0-.046,J0,.11,1.51,Et,Et+.04)}const Wr=[...Ia.planter.ring,...$s.cap.ring.slice(1,-1).reverse()],tl=(en-.12-1.72)/(Y0-.05);function If(t){const o=Y0+.3,e=Y0+Va+.12,n=fa/2+.04;for(const{side:s,bays:c}of Oa){const a=(h,u,v,m,d,l,i)=>{const[f,r]=vt(x0,(u+v)/2,s*(m+d)/2);h.obox(f,r,x0.ax,x0.az,v-u,d-m,l,i),l>0&&h.horizontal(Be(x0,u,v,s*m,s*d),l,!1)};for(const h of c)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,en-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,en);if(a(t.stucco,.003,1.02,o-.005,Y0+1.005,en-.005,5.76),s>0){const h=(d,l,i,f,r)=>{const p=z=>[vt(x0,d-z,i-z),vt(x0,l+z,i-z),vt(x0,l+z,f+z),vt(x0,d-.012-z,f+z),vt(x0,d-.012-z,1.622),vt(x0,d-z,1.622)];let[w,b]=r[0],x=p(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of r.slice(1)){const S=p(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,T]=x[M],[I,G]=x[k],[P,E]=S[k],[q,j]=S[M];t.painted.quad([I,w,G],[A,w,T],[q,z,j],[P,z,E])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,Y0-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,Y0-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=d=>{const l=Math.max(0,d)*Math.PI/56,i=Math.max(0,d-6)/10,f=-.308+.033*i,r=.018-.033*i,p=Y0-.07+.033*i,w=Y0+.076;return[[f,p],[r,p],[r,w],[f-.019,w],[f-.019,1.648],[f,1.648]].map(([b,x])=>{const[z,y]=vt(x0,b,x*Math.cos(l));return[z,d<0?.91:1.72+x*tl*Math.sin(l),y]})};let v=u(-1);const m=(d,l)=>{const[i,f,r,p,w,b]=d;l?(t.painted.quad(i,f,r,b),t.painted.quad(b,r,p,w)):(t.painted.quad(b,r,f,i),t.painted.quad(w,p,r,b))};m(v,!0);for(let d=0;d<=16;d++){const l=u(d);for(let i=0;i<l.length;i++){const f=(i+1)%l.length;t.painted.quad(v[f],v[i],l[i],l[f])}v=l}m(v,!1);continue}a(t.painted,-.32,.035,Y0-.115,o+.018,0,.74),a(t.painted,-.33,.048,Y0-.126,o+.028,.74,.776)}}class cs{constructor(o,e,n=!0){I0(this,"mats",[]);I0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Or(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function ec(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[h,u]of o)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),s.push(0,0,1);const c=[];for(let h=1;h<o.length-1;h++)c.push(0,h,h+1);const a=new Fo;return a.setAttribute("position",new Ze(e,3)),a.setAttribute("normal",new Ze(s,3)),a.setAttribute("uv",new Ze(n,2)),a.setIndex(c),a.computeVertexNormals(),a}function ur(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/t+.5,u);const c=[];for(let h=1;h<e.length-1;h++)c.push(0,h,h+1);const a=new Fo;return a.setAttribute("position",new Ze(n,3)),a.setAttribute("uv",new Ze(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function mr(t=3){const o=[],e=[],n=[];for(let c=0;c<t;c++){const a=c/t*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let v=0;v<=6;v++){const m=(v/6-.5)*1.6,d=1-Math.abs(m)*.3,l=a+m*.55;u.push([Math.cos(l)*d,Math.sin(l)*d,.25+Math.abs(m)*.1])}for(const v of u)o.push(v[0],v[2],v[1]),e.push(.5+v[0]*.5,.5+v[1]*.5);for(let v=1;v<u.length-1;v++)n.push(h,h+v,h+v+1)}const s=new Fo;return s.setAttribute("position",new Ze(o,3)),s.setAttribute("uv",new Ze(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Ef(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const v=(u/(t-1)-.5)*Math.PI*.892,m=Math.sin(v),d=Math.cos(v),l=o*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(m)),i=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*u))*(.6+Math.abs(v)),r=4;for(let p=0;p<=r;p++){const w=p/r,b=w*l,x=[.002,.011,.025,.026,.002][p],z=m*b,y=.55+d*b,S=f(w)+Math.abs(m)*.05*w;e.push(z-d*x,y+m*x,S,z,y,S+x*.52,z+d*x,y-m*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let p=0;p<r;p++)for(let w=0;w<2;w++){const b=i+p*3+w;s.push(b,b+1,b+4,b,b+4,b+3)}}const h=new Fo;return h.setAttribute("position",new Ze(e,3)),h.setAttribute("uv",new Ze(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Tf(t=2.6,o=34){const e=[],n=[],s=[],c=v=>new ft(0,t*(.42*Math.sin(v*Math.PI*.62)-.3*v*v),-v*t),a=v=>c(Math.min(1,v+.01)).sub(c(Math.max(0,v-.01))).normalize();{const m=e.length/3;for(let d=0;d<=14;d++){const l=d/14,i=c(l),f=.035*(1-l*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,l,.55,l)}for(let d=0;d<14;d++){const l=m+d*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new ft(0,1,0);for(let v=0;v<o;v++){const m=.1+v/o*.88,d=c(m),l=a(m);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((v*7+(i>0?3:0))%5)/5),r=new ft(i*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),p=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=d.clone().addScaledVector(r,f*x).addScaledVector(h,-.22*f*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=p+b*2;s.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new Fo;return u.setAttribute("position",new Ze(e,3)),u.setAttribute("uv",new Ze(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const Fs=new go,dn=new un,Ws=new Ll,As=new ft,Ks=new ft;function M0(t,o,e,n,s,c,a,h,u){Ws.set(s,c,a,"YXZ"),dn.setFromEuler(Ws),As.set(o,e,n),Ks.set(h,h,h),Fs.compose(As,dn,Ks),t.add(Fs,u)}function se(t,o=0){return o===1?new A0(g(t,.04,.075),g(t,.12,.2),g(t,.03,.055)):o===2?new A0(g(t,.09,.15),g(t,.18,.27),g(t,.045,.08)):new A0(g(t,.05,.11),g(t,.15,.27),g(t,.03,.065))}function rs(t){return new A0(g(t,.55,.78),g(t,.015,.05),g(t,.2,.36))}function qf(t,o,e,n,s=[]){var ni;const c=new ss;c.name="foliage";const a=Kt(20261212),h=new cs(ec(),t.leaves),u=new cs(ec(.55),t.leaves),v=new cs(ec(.7),t.leaves),m=new cs(mr(3),t.bracts),d=new cs(mr(5),t.bracts,!1),l=new cs(Ef(),t.fronds),i=new cs(Tf(),t.fronds),f=new cs(ur(.16),t.fronds),r=new cs(ur(.05,.2),t.leaves,!1),p=[],w=[],b=new cs(mr(3),t.bracts,!1),x=new cs(ec(.5),t.bark,!1),z=new cs(ur(.035,.15),t.leaves,!0),y=Kt(4242),S=new be,M=[],k=[],A=[],T=[],I=[],G=[],P=Math.max(.3,e),E=(_,W,$,O,N,tt,B,Y,H=M)=>{const V=Math.hypot(O-_,N-W,tt-$),ot=new jo(Y,B,V,7,1,!0);ot.translate(0,V/2,0);const ct=new ft(O-_,N-W,tt-$).normalize();ot.applyQuaternion(new un().setFromUnitVectors(new ft(0,1,0),ct)),ot.translate(_,W,$),H.push(ot)},q=(_,W)=>.055*Math.sin(18*_.x+13*_.y+22*_.z+W),j=(_,W,$,O,N)=>{const tt=new Gs(O,O>.3?2:1),B=tt.getAttribute("position");for(let Y=0;Y<B.count;Y++){const H=new ft().fromBufferAttribute(B,Y),V=1+q(H,_);B.setXYZ(Y,H.x*V,H.y*V*N,H.z*V)}tt.translate(_,W,$),p.push(tt)},R=(_,W,$,O,N,tt,B=h,Y=.09,H,V=a)=>{j(_,W,$,O*.94,.85);const ot=Math.round(N*P);for(let ct=0;ct<ot;ct++){const J=V()*2-1,K=V()*Math.PI*2,st=O*(.79+.14*Math.cbrt(V())),U=Math.sqrt(1-J*J)*Math.cos(K),Q=Math.sqrt(1-J*J)*Math.sin(K),lt=_+U*st,ht=W+J*st*.85,gt=$+Q*st;if(!(ht<.02))if(H&&V()<H.frac)M0(H.sc,lt,ht,gt,V()*6,V()*6,V()*6,H.size*g(V,.7,1.3),H.col());else{const dt=Math.atan2(U,Q);M0(B,lt,ht,gt,Math.acos(Math.max(-1,Math.min(1,J)))+g(V,-.5,.5),dt+g(V,-.6,.6),g(V,-.6,.6),Y*g(V,.75,1.25),se(V,tt))}}};for(const _ of s){const W=_.hall||_.retired?Wo([h.mats,h.cols,d.mats,d.cols,p]):void 0;R(_.x,_.y,_.z,_.r,Math.round(_.n*1.6),1,h,.092,_.flower==="red"?{col:()=>new A0(.72,g(a,.01,.05),.03),frac:.14,sc:d,size:.032}:void 0),W==null||W()}const D=Kt(2520),L=_=>{const W=_<0,$=Kt(W?25202519:26902520),O=(J,K,st)=>{const[U,Q]=vt(x0,8.25+J,_+K);return new ft(U,B0+st,Q)},N=(J,K,st)=>(E(J.x,J.y,J.z,K.x,K.y,K.z,st,st*.58),K),tt=[],B=W?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[J,K,st]of B){const U=O(.31*J,.34*K,.425),Q=N(U,O(.59*J,.59*K,.52+(st-.72)*.355),g($,.014,.024)),lt=N(Q,O(J,K,st),.011);for(let ht=0;ht<7;ht++){const gt=ht*2.4+$(),dt=g($,-.11,.12),xt=Q.clone().lerp(lt,g($,.1,.72)),pt=O(J+.096*Math.cos(gt),K+.135*Math.sin(gt),Math.max(.709,st+dt));tt.push([xt,N(xt,pt,.0045)])}}const Y=new ft,H=O(0,0,0);let V=tt[0],ot=0,ct=0;for(let J=0;J<1450*P;J++){const K=tt[Math.floor(D()*tt.length)],st=D(),U=D(),Q=g(D,-1.22,1.22),lt=J%9,ht=lt<4;lt===0&&(V=K,ot=.48+.48*st,ct=Math.atan2(V[1].x-H.x,V[1].z-H.z)+Q);const[gt,dt]=ht?V:K;Y.lerpVectors(gt,dt,ht?ot+.038*(U-.5):.15+.85*(.83*st+.17*U));const xt=ht?ct+lt*1.72+.32*Q:Math.atan2(Y.x-H.x,Y.z-H.z)+Q,pt=ae.smoothstep(Y.y-B0,W?.89:.84,W?1.32:1.142),ut=ht?g(D,1.17,1.97)-.67*pt+.092*lt:g(D,.58,2.68)-.32*pt,bt=se(D,1).multiplyScalar(g(D,.34,.69)+pt*.15);ht&&bt.multiplyScalar(.93+.27*pt),bt.r*=1.36+.49*pt,bt.b*=.91;const Wt=(.575-Math.hypot(Y.x-H.x,Y.z-H.z))/1.094;M0(h,Y.x,Y.y,Y.z,ut,xt,g(D,-1.19,1.19),Math.min(ht?g(D,.117,.179):g(D,.155,.193),Wt,(Y.y-B0-.503)/1.094),bt)}};L(-1),L(1);const C=(_,W,$,O,N,tt,B,Y)=>{const H=B0+(O+$)/2,[V,ot]=vt(x0,_,W),ct=B0+$+.04;E(V,B0+.28,ot,V,ct,ot,.029,.019);for(const lt of[-1,1]){const[ht,gt]=vt(x0,_+N*lt*.45,W+tt*lt*.4);E(V,ct,ot,ht,H,gt,.017,.007)}const J=new Gs(1,4),K=J.getAttribute("position"),st=lt=>Math.sign(lt)*Math.pow(Math.abs(lt),.51);for(let lt=0;lt<K.count;lt++){const ht=K.getX(lt),gt=K.getY(lt),dt=K.getZ(lt),pt=1+.047*Math.sin(ht*7+gt*6+dt*5+_*W),[ut,bt]=vt(x0,_+st(ht)*N*pt,W+B*gt+st(dt)*tt*pt*(.94+.1*gt));K.setXYZ(lt,ut,H+(st(gt)*pt+B*dt*2)*(O-$)/2,bt)}J.computeVertexNormals(),p.push(J);const U=new ft,Q=new ft;for(let lt=0;lt<Y*P;lt++){const ht=Math.floor(D()*K.count/3)*3;U.fromBufferAttribute(K,ht).lerp(Q.fromBufferAttribute(K,ht+1),D()),U.lerp(Q.fromBufferAttribute(K,ht+2),D()**2);const gt=Math.atan2(U.x-V,U.z-ot)+g(D,-.85,.85),dt=Math.PI/2-(U.y-H)*1.8+g(D,-.7,.7),xt=ae.smoothstep((U.y-H)/(O-$),.11,.46),pt=se(D,1).multiplyScalar(g(D,.55,1.22)+(U.y-H)*.45);pt.multiply(new A0(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),M0(h,U.x,U.y,U.z,dt,gt,D()*6.28,g(D,.055,lt%9===0?.19:.12),pt)}};C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const F=Kt(2202),[Z,et]=vt(x0,9.66,-.94),X=B0+1.99,[rt,at]=vt(x0,9.636,-.93);E(rt,B0+.28,at,Z,X,et,.055,.034);const wt=new Hr(1,1,1,9),_t=wt.getAttribute("position");for(let _=0;_<_t.count;_++){const W=Math.floor(_/2)/9;_t.setXYZ(_,_t.getX(_)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}wt.computeVertexNormals();const Bt=new cs(wt,t.fronds),Lt=Kt(2519);for(let _=0;_<86;_++){const W=_%5===0,$=W?g(Lt,-1.65,-1.16):g(Lt,-.41,.18),O=_*2.4,N=g(Lt,-.42,.42),tt=W?g(Lt,.39,.69):g(Lt,.7,1.14),Y=-(x0.cx*Math.sin(O)+x0.cz*Math.cos(O))*(.45*Math.cos($)-.8*Math.sin($)),H=(ro.hw-.97)/Math.max(.01,Y);M0(Bt,Z,X,et,$,O,N,Math.min(tt,H),se(Lt,2).multiplyScalar(g(Lt,.32,1.02)))}for(let _=0;_<290;_++)F();for(const _ of[-1,1]){const[W,$]=vt(x0,_<0?11.15:11.55,_*.94),O=B0+2.44;E(W,B0+.25,$,W,O,$,.046,.025);for(let N=0;N<8;N++){const tt=N===0,B=g(F,10,12.8),Y=_*g(F,.23,1),H=g(F,3.24,3.61),[V,ot]=tt?vt(x0,_<0?10.48:11.06,_<0?-.17:.09):vt(x0,B,Y),ct=tt?_<0?3.5:3.38:H;E(W,O,$,V,ct,ot,.021,.006),R(V,ct,ot,g(F,.24,.43),240,2,h,.12,{col:()=>rs(F),frac:.027,sc:m,size:.054},F)}}const Zt=Kt(2521);for(const _ of[-1,1]){const[W,$]=vt(x0,_<0?11.15:11.55,_*.94),[O,N]=vt(x0,_<0?10.35:10.83,_*.17),tt=B0+2.75;E(W,B0+2.44,$,O,tt,N,.018,.009);for(let B=0;B<7;B++){const Y=.22+.13*B,H=[W+(O-W)*Y,tt-.31*(1-Y),$+(N-$)*Y],V=_<0?10.5:11,[ot,ct]=vt(x0,V+g(Zt,-.32,.32),_*(.64-.79*Y+g(Zt,-.14,.14))),J=g(Zt,2.82,3.13);E(...H,ot,J,ct,.008,.002);for(let K=0;K<56*P;K++){const st=g(Zt,.18,1);M0(h,H[0]+st*(ot-H[0]),H[1]+st*(J-H[1]),H[2]+st*(ct-H[2]),g(Zt,.3,2.95),K*2.4,Zt()*6.28,g(Zt,.068,.145),se(Zt,2).multiplyScalar(g(Zt,.7,1.65)))}}}for(const _ of[-1,1]){const W=Eo.a0+(_<0?1.7:1.1),[$,O]=vt(x0,W,_*(Eo.path+.14)),N=B0+.49;E($,B0,O,$,N,O,.032,.019);for(let tt=0;tt<5;tt++){const[B,Y]=vt(x0,W+g(F,-.35,.35),_*g(F,.5,1.02)),H=N+g(F,.08,_<0?.86:.49);E($,N,O,B,H,Y,.014,.005),R(B,H,Y,g(F,.18,.32),118,2,h,.115,void 0,F)}}const e0=Kt(3164),{from:i0,to:R0}=ko.lane,h0=_e(R0,[R0[0]-i0[0],R0[1]-i0[1]]),J0=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],X0=(_,W,$)=>{const[O,N]=vt(h0,-_,W);E(O,.359,N,O,$,N,.056,.039);const tt=new Cl(.039,7,-Math.PI/2);return M.push(tt.rotateX(-Math.PI/2).translate(O,$,N)),new ft(O,$,N)},Et=[];for(const[_,[W,$,O,N]]of J0.entries()){const tt=X0(W,$,O+g(e0,-.04,.04)),{x:B,y:Y,z:H}=tt,V=_===1||_===3;V&&Et.push(tt);for(let ot=0;ot<19;ot++){const ct=.08+.081*ot+g(e0,-.12,.12),J=N*g(e0,.74,1.03)*(V?1-.195*Math.sin(ct)**2:1),K=se(e0,2).multiplyScalar((V?.535:.445)-ot*.011);K.r*=1.28,K.b*=1.21,!(!V&&ot>=13)&&M0(l,B,Y,H,-ct,2.4*ot+_,.53*Math.sin(3*_+ot),J,K)}}const Ft=Kt(28002967),S0=(_,W,$,O,N)=>{const tt=Ft()*Math.PI*2;for(let B=0;B<W;B++){const Y=B/(W-1),H=$+O*Y+g(Ft,-.13,.13),V=tt+2.4*B+g(Ft,-.24,.24),ot=g(Ft,-.64,.64),ct=N*g(Ft,.78,1),J=se(Ft,2).multiplyScalar(g(Ft,.218,.381));J.r*=1.17+.43*Y,J.b*=1.22,M0(l,_.x,_.y,_.z,-H,V,ot,ct,J)}};for(const _ of Et)S0(_,15,1.53,1.12,.471);S0(X0(1.424,1.454,.836),16,.27,1.93,.442),S0(X0(1.476,1.876,.923),16,.15,2.04,.475),S0(X0(1.421,2.329,.769),16,.2,1.77,.397);const k0=2*bc.length*3*32;for(let _=0;_<k0*5;_++)e0();const Nt=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new yr(Nt.fill(k0),1));const P0=ii.trees[0],[N0,f0]=P0.point,q0=Wo([h.mats,h.cols,p]);R(N0,1.65,f0,.65,820,1,h,.08),q0(),I.push({x:N0,z:f0,r:.14});const Yt=(_=!1)=>Wo([...[h,u,v,m,d,l,i,f,r,b,x,z].flatMap(W=>[W.mats,W.cols]),..._?[]:[I,G],p,w,M,A,T,S.idx]),Rt=_e(eo.origin,eo.along),nt=o.beds;let it,Mt=!1,kt=!1,Gt=!1;for(let _=0;_<nt.length;_++){const W=nt[_];if(W.width<.3)continue;const[$,O]=V0(Mo,W.x,W.z),N=$>.7&&$<2.2&&O<0&&O>-1.55,[tt,B]=V0(x0,W.x,W.z),Y=W.lane==="elena-north"&&Math.abs(tt+2.86)<.12&&Math.abs(B)<2.42,[H,V]=V0(Rt,W.x,W.z),ot=W.lane==="cervantes"&&Math.abs(H-.72)<.1&&Math.abs(V+.6)<.1,ct=W.lane==="cervantes"&&Math.abs(H+1.08)<.1&&Math.abs(V+.6)<.1,J=Math.abs(O+1.643)<.04,K=W.lane==="cervantes"&&Math.abs($-1.44)<.04&&(J||Math.abs(O+2.243)<.04),[st,U]=V0(le,W.x,W.z),Q=W.lane==="cervantes"&&st>-7.91&&st<-4.59&&Math.abs(U-1.397)<.01;Q&&(Mt=!0);const lt=W.lane==="cervantes"&&st>-7.31&&st<-3.98&&Math.abs(U+1.403)<.01;lt&&(kt=!0);const ht=W.lane==="cervantes"&&st>-8.51&&st<-7.85&&Math.abs(U+1.404)<.01;ht&&(Gt=!0);const gt=Q||lt||ht?Wo([p,h.mats,h.cols,v.mats,v.cols,d.mats,d.cols,f.mats,f.cols,z.mats,z.cols]):K?Wo([p,h.mats,h.cols,d.mats,d.cols]):ot||ct?Wo([p,w,h.mats,h.cols,d.mats,d.cols]):Y?Yt(!0):W.lane==="cervantes"&&(N||Mr(W.x,W.z))?Yt():void 0,xt=W.lane==="cervantes"&&Math.abs(V+.6)<.1&&H>-1.8&&H<-1.4?Wo([p,w,h.mats,h.cols,d.mats,d.cols]):void 0,pt=nt[_-1];pt&&pt.lane===W.lane&&Math.hypot(pt.x-W.x,pt.z-W.z)<.9;const ut=Math.floor(W.s/6.5)+(W.nx>0?100:0),bt=Kt(ut*7919+W.lane.length*31)(),Wt=W.width,qt=W.lane==="elena-north"&&W.nx<0&&W.s>28&&W.s<30,Xt=h.mats.length,Ot=d.mats.length,Ut=f.mats.length,s0=qt?Wo([p,h.mats,h.cols,d.mats,d.cols,f.mats,f.cols]):void 0,W0=W.lane==="elena-north"&&W.nx<0&&W.s>33.2&&W.s<37.3?Wo([p,h.mats,h.cols]):void 0;let m0=0,F0=0,$0=0;{const _0=Math.min(.42,Wt*.55),O0=[new A0(.85,.8,.72),new A0(.75,.22,.42),new A0(.45,.3,.75),new A0(.9,.55,.08)][Math.floor(Kt(ut*31+7)()*4)];Wt>.8&&_%3===1&&R(W.x,.45,W.z,Math.min(.5,Wt*.4),180,0,h,.08);const j0=W.lane==="elena-north"&&Math.abs(tt)<.05&&Math.abs(B+1.92)<.025,[L0,U0]=j0?vt(x0,-.12,-2.46):[W.x,W.z];R(L0,.18,U0,_0,150,0,h,.07,{col:()=>O0.clone().multiplyScalar(g(a,.8,1.1)),frac:.16,sc:d,size:.026}),W.lane==="cervantes"&&Math.abs(st+3.399)<.01&&Math.abs(U+1.402)<.01&&(it=p[p.length-1])}{const _0=W.lane==="garden"?B0:0,O0=-W.nz,j0=W.nx;if(_%2===0&&Wt>.35){const U0=new Ea(1,12,6,0,Math.PI*2,0,Math.PI/2);U0.scale(Math.min(.6,Wt*.6),.2+.06*y(),.45),U0.rotateY(Math.atan2(W.nx,W.nz)),U0.translate(W.x,_0+.08,W.z),w.push(U0);const fe=Kt(_*977+ut)();if(fe<.5){const Ee=Math.min(.62,Wt*.5)*g(y,.85,1.15);R(W.x,_0+.14+Ee*.75,W.z,Ee,560,0,h,.095,y()<.35?{col:()=>new A0(.9,.86,.8),frac:.06,sc:d,size:.02}:void 0,y),qt&&Math.abs(W.s-29.25)<.1&&($0=4*Math.round(560*Math.sqrt(P)))}else if(fe<.72){m0=d.mats.length;const Ee=fe>.56,re=Math.round(120*P);for(let pe=0;pe<re;pe++){const he=y()*Math.PI*2,ke=Math.sqrt(y())*Math.min(.32,Wt*.4),oe=W.x+Math.cos(he)*ke,Te=W.z+Math.sin(he)*ke,qe=g(y,.5,.9)*(1-ke*.8),de=new A0(g(y,.12,.2),g(y,.2,.28),g(y,.12,.18));M0(z,oe,_0+.1,Te,g(y,-.35,.35)+(ke>.2?.2:0),y()*6.3,g(y,-.3,.3),qe,de),Ee&&y()<.45&&M0(d,oe+g(y,-.03,.03),_0+.1+qe*.95,Te+g(y,-.03,.03),y()*6,y()*6,y()*6,.022,new A0(g(y,.32,.42),g(y,.2,.26),g(y,.62,.78)))}F0=d.mats.length}else{for(let re=0;re<16;re++){const pe=re/16*Math.PI*2+y()*.3,he=re<5?g(y,.15,.4):g(y,.6,1.15),ke=new A0(g(y,.17,.22),g(y,.26,.32),g(y,.22,.27));M0(f,W.x,_0+.16,W.z,-he,pe,0,g(y,.75,1),ke)}I.push({x:W.x,z:W.z,r:.3})}}const L0=Math.round(g(y,2,6)*P);for(let U0=0;U0<L0;U0++){const fe=Wt/2+.16+Math.pow(y(),2)*.4,Ee=g(y,-.35,.35),re=W.x-W.nx*fe+O0*Ee,pe=W.z-W.nz*fe+j0*Ee;y()<.7?M0(b,re,_0+.004,pe,-Math.PI/2+g(y,-.2,.2),y()*6.3,0,g(y,.025,.04),rs(y)):M0(x,re,_0+.006,pe,-Math.PI/2+g(y,-.25,.25),y()*6.3,0,g(y,.05,.08),new A0(g(y,.45,.6),g(y,.3,.4),g(y,.12,.18)))}}if(bt<.2){const _0=.75+.35*Kt(ut*13)(),O0=new Vo(.62,_0,Math.min(Wt,.95)*.9);O0.lookAt(new ft(W.nx,0,W.nz)),O0.translate(W.x,_0/2,W.z),p.push(O0);const j0=340;for(let L0=0;L0<j0*P;L0++){const U0=a(),fe=g(a,-.3,.3),Ee=Math.min(Wt,.95)*.45,re=U0<.35?g(a,-Ee,Ee):(U0<.7?-1:1)*(Ee-.002),pe=W.x-W.nz*fe+W.nx*re,he=W.z+W.nx*fe+W.nz*re,ke=U0<.35?_0-.002:g(a,.05,_0);M0(u,pe,ke,he,g(a,-1.5,1.5),a()*6.3,g(a,-1,1),.065*g(a,.8,1.2),se(a,1))}}else if(bt<.62){if(_%2===0){const _0=Math.min(.55,Wt*.55),O0=bt<.52;R(W.x,_0*.95,W.z,_0,160,0,h,.07,O0?{col:()=>new A0(g(a,.3,.4),g(a,.45,.55),g(a,.75,.9)),frac:.22,sc:d,size:.018}:{col:()=>new A0(.75,g(a,.02,.06),.04),frac:.08,sc:d,size:.025})}}else if(bt<.8){if(_%2===0){const _0=Math.round(16*P);for(let O0=0;O0<_0;O0++){const j0=a()*Math.PI*2,L0=g(a,.3,1.1);M0(v,W.x+g(a,-.2,.2),g(a,.05,.3),W.z+g(a,-.2,.2),-L0,j0,0,g(a,.22,.38),se(a,0))}}}else if(bt<.88&&_%6===0&&Wt>.6){for(let _0=0;_0<3;_0++){const O0=_0/3*Math.PI*2+a(),j0=g(a,.38,.5);R(W.x+Math.cos(O0)*.22,j0*.95+g(a,0,.25),W.z+Math.sin(O0)*.22,j0,200,0,h,.075,{col:()=>new A0(.9,.86,.78),frac:.05,sc:d,size:.02})}I.push({x:W.x,z:W.z,r:.35})}else R(W.x,.18,W.z,.3,90,0,h,.07);if(W0){const _0=h.mats.length-Xt;W0();const O0=24552800+Math.round(W.s*100),j0=Kt(O0),L0=Kt(O0+1),U0=(oe,Te,qe)=>new ft(W.x+W.nz*oe+W.nx*(Te-1.45),qe,W.z-W.nx*oe+W.nz*(Te-1.45)),fe=(oe,Te,qe,de)=>(E(oe.x,oe.y,oe.z,Te.x,Te.y,Te.z,qe,de),Te),Ee=fe(U0(g(j0,-.13,.13),1.27,.361),U0(-.01,1.25,g(j0,.43,.483)),.013,.009),re=[],pe=W.s>35&&W.s<35.5?.62:.376;for(let oe=0;oe<6;oe++){const Te=pe*((oe+j0())/3-1),qe=g(j0,1.072,1.33),de=fe(Ee,U0(.59*Te,qe,g(j0,.474,.612)),.008,.005);for(let ge=0;ge<3;ge++){const Pe=g(j0,1.071,1.21)+.116*ge,Re=.719+.074*Math.sin(4*(W.s+Te))+.038*ge-(oe%3===0&&!ge?.147:0),Ne=U0(Te+g(j0,-.106,.106),Pe,Re+g(j0,-.08,.074));re.push([de,fe(de,Ne,.005,.0018)])}}const he=new ft,ke=oe=>{const[Te,qe]=re[oe%re.length];he.lerpVectors(Te,qe,g(L0,.13,1));const de=se(L0,he.y>.715?2:1).multiplyScalar(g(L0,.24,.48));return de.r*=1.43,de};for(let oe=0;oe<_0;oe++){const Te=ke(oe);M0(h,he.x,he.y,he.z,g(L0,.48,2.48),oe*2.4,g(L0,-.87,.87),g(L0,.093,.159),Te)}for(let oe=Ot;oe<d.mats.length;oe++)oe>=m0&&oe<F0||(d.cols[oe]=ke(oe-Ot),d.mats[oe].setPosition(he))}if(s0){const _0=h.mats.length-Xt,O0=d.mats.length-Ot,j0=f.mats.length-Ut;s0();const L0=2461+Math.round(W.s*100),U0=Kt(L0),fe=Kt(L0+3172),Ee=(de,ge,Pe)=>new ft(W.x+W.nz*de+W.nx*(ge-1.45),Pe,W.z-W.nx*de+W.nz*(ge-1.45)),re=(de,ge,Pe,Re)=>(E(de.x,de.y,de.z,ge.x,ge.y,ge.z,Pe,Re),ge),pe=$0?.614:W.s>29?.53:W.s<28.4?.668:.441,he=Ee(0,1.275,0),ke=re(he,Ee(.018,1.275,pe*.46),.023,.015),oe=[],Te=$0?8:4;for(let de=0;de<Te;de++){const ge=de*2.4+.5,Pe=$0&&de===1,Re=$0?-.196:W.s<28.4?-.137:0,Ne=re(ke,Ee(Pe?-.455:Re+.202*Math.cos(ge),1.234+.095*Math.sin(ge),Pe?.355:pe*g(U0,.69,.89)),.011,.006);for(let wo=0;wo<($0?5:4);wo++){const Go=ge+g(U0,-1.08,1.08),To=Pe?g(U0,.261,.408):wo===0?g(U0,.26,.345):pe*g(U0,.79,1.04),Xo=Pe?-.56-wo*.114:Re+g(U0,.284,.429)*Math.cos(Go),ks=1.221+g(U0,.111,.151)*Math.sin(Go),Ja=Pe&&wo>=3?1.319:ks,N1=$0&&!Pe&&!wo?Ee(-.425+.069*de,1.061+.019*Math.sin(Go),To-.092):Ee(Xo,Ja,To);oe.push([Ne,re(Ne,N1,.004,.0015)])}}const qe=new ft;for(const[de,ge]of[[h,_0],[u,$0],[d,O0]])for(let Pe=0;Pe<ge;Pe++){const[Re,Ne]=oe[Pe%oe.length],wo=de===d;qe.lerpVectors(Re,Ne,g(fe,wo?.85:.14,1));const To=(qe.y>pe*.82&&fe()<.13?new A0(.249,.259,.069):new A0(.072,.096,.039)).multiplyScalar(g(fe,.57,1.55)),Xo=wo?.021:$0?g(fe,.066,.11):g(fe,.082,.136);M0(de,qe.x,qe.y,qe.z,g(fe,.34,2.22),Pe*2.4,g(fe,-.93,.93),Xo,To)}for(let de=0;de<j0;de++){const ge=new A0(.115,.154,.044).multiplyScalar(g(fe,.78,1.43));M0(f,he.x,.198,he.z,-g(fe,.27,.94),de*2.4,0,g(fe,.165,.238),ge)}}if(xt){xt();const _0=Kt(25392463),O0=Kt(24632539),j0=(ke,oe,Te)=>{const[qe,de]=vt(Rt,ke,oe);return new ft(qe,Te,de)},L0=new Vo(2,2,2,12,9,6).toNonIndexed(),U0=L0.getAttribute("position"),fe=new ft,Ee=new ft;for(let ke=0;ke<U0.count;ke++){fe.fromBufferAttribute(U0,ke),Ee.copy(fe).clampScalar(-.73,.73),fe.sub(Ee).setLength(.27).add(Ee);const{x:oe,y:Te,z:qe}=fe,ge=.356+(1.125-.071*oe+.029*Math.sin(6*oe+2*qe)+.015*Math.sin(13*oe-4*qe)-.356)*(.5+.5*Te),Pe=ae.smoothstep(ge,.51,.67),Re=-.872+.153*qe+Pe*(.061*qe-.055+.013*Math.sin(8*oe+5*Te)),Ne=j0(-2.074+.49*oe+.008*Math.sin(5*Te+3*qe),Re,ge);U0.setXYZ(ke,Ne.x,Ne.y,Ne.z)}L0.computeVertexNormals(),p.push(L0);const re=new gs,pe=new ft,he=new ft;for(let ke=0;ke<U0.count;ke+=3){re.setFromAttributeAndIndices(U0,ke,ke+1,ke+2).getNormal(pe);const Te=-(pe.x*Rt.cx+pe.z*Rt.cz)<-.65?530:2450,qe=Math.floor(re.getArea()*Te*Math.sqrt(P)+_0());for(let de=0;de<qe;de++){if(he.lerpVectors(re.a,re.b,_0()).lerp(re.c,1-Math.sqrt(_0())),he.y<.54)continue;const ge=se(_0,1).multiplyScalar(g(_0,.78,1.52)+.43*pe.y);ge.r*=1.45,ge.b*=.78;const Pe=g(_0,.038,.067)*ae.smoothstep(he.y,.53,.613);M0(u,he.x,he.y,he.z,g(_0,.25,2.7),_0()*6.28,_0()*6.28,Pe,ge)}}for(const ke of[-1.76,-1.974,-2.21,-2.406]){const oe=j0(ke,-.473,.369),Te=j0(ke-.03,-.527,.908);E(oe.x,oe.y,oe.z,Te.x,Te.y,Te.z,.014,.008);for(let qe=0;qe<5;qe++){const de=j0(ke+g(O0,-.114,.106),g(O0,-.639,-.412),g(O0,1.102,1.316));E(Te.x,Te.y,Te.z,de.x,de.y,de.z,.006,.002);for(let ge=0;ge<40*P;ge++)he.lerpVectors(Te,de,Math.sqrt(O0())),M0(h,he.x,he.y,he.z,g(O0,.18,2.4),ge*2.4,O0()*6.28,g(O0,.045,.083),se(O0,2).multiplyScalar(g(O0,.73,1.37)));if(qe%2===0)for(let ge=0;ge<5;ge++)he.lerpVectors(Te,de,g(O0,.91,1)),M0(d,he.x,he.y,he.z,O0()*3,ge*2.4,O0()*6.28,g(O0,.016,.026),new A0(.39,.51,.92))}}}if(gt==null||gt(),K){const _0=Kt(J?22652539:25392265),O0=new Gs(1,3),j0=O0.getAttribute("position"),L0=oe=>Math.sign(oe)*Math.pow(Math.abs(oe),.69);for(let oe=0;oe<j0.count;oe++){const Te=L0(j0.getX(oe)),qe=L0(j0.getY(oe)),de=L0(j0.getZ(oe)),ge=.013*Math.sin(10*de+4*Te)+.009*Math.cos(9*Te-3*de),Pe=(J?.248-.094*de:.435-.047*de)+ge,Re=J?-.122+de*.198:de*.368,Ne=J?-.012:.096,[wo,Go]=vt(Mo,$+Te*((J?.327:.389)+ge),O+Re);j0.setXYZ(oe,wo,Ne+(.5+.5*qe)*(Pe-Ne),Go)}O0.computeVertexNormals(),p.push(O0);const U0=new gs,fe=new ft,Ee=new ft,re=new ft,pe=new ft,he=new ft,ke=new go;for(let oe=0;oe<j0.count;oe+=3){U0.setFromAttributeAndIndices(j0,oe,oe+1,oe+2).getNormal(fe);const Te=-fe.x*Mo.ax-fe.z*Mo.az,qe=Math.floor(2350*Math.sqrt(P)*U0.getArea()*Math.max(.12,Te,.88*fe.y)+_0());for(let de=0;de<qe;de++){if(Ee.lerpVectors(U0.a,U0.b,_0()).lerp(U0.c,1-Math.sqrt(_0())),Ee.y<(J?.124:.185))continue;re.set(0,1,0),Math.abs(fe.y)>.94&&re.set(1,0,0),re.cross(fe).normalize().applyAxisAngle(fe,_0()*6.28).addScaledVector(fe,g(_0,.31,1.03)).normalize(),pe.crossVectors(re,fe).normalize().applyAxisAngle(re,g(_0,-.68,.68)),ke.makeBasis(pe,re,he.crossVectors(pe,re));const ge=se(_0,2).multiplyScalar(g(_0,1.05,1.93)+.55*Math.max(0,fe.y));ge.r*=1.38,ge.b*=.71;const[,Pe]=V0(Mo,Ee.x,Ee.z),Re=Math.min(g(_0,.048,.076),.82*(-1.53-Pe));u.add(ke.scale(he.set(1.18*Re,Re,Re)).setPosition(Ee),ge)}}}}if(Mt){const _=Kt(24632539),W=new Vo(2,2,2,22,8,6).toNonIndexed(),$=W.getAttribute("position"),O=new ft,N=new ft;for(let V=0;V<$.count;V++){O.fromBufferAttribute($,V),N.copy(O).clampScalar(-.73,.73),O.sub(N).setLength(.27).add(N);const{x:ot,y:ct,z:J}=O,K=ae.smoothstep(-ot,.53,1),st=K*(1.075-.148*ct*ct-.079*J*J),Q=.36+(1.22-.032*ot+.047*Math.sin(6*ot+1.8*J)+.026*Math.sin(14*ot-3*J)-K*(.188+.039*Math.sin(14*ot+2*J))-.36)*(.5+.5*ct),lt=ae.smoothstep(Q,.515,.695),ht=1.172+.202*J+lt*(.043*J-.036+.018*Math.sin(9*ot+4*ct)),[gt,dt]=vt(le,-5.55+1.285*ot-st,ht);$.setXYZ(V,gt,Q,dt)}W.computeVertexNormals(),p.push(W);const tt=new gs,B=new ft;for(let V=0;V<$.count;V+=3){tt.setFromAttributeAndIndices($,V,V+1,V+2).getNormal(B);const ct=-B.x*le.cx-B.z*le.cz<-.6?320:1900,J=Math.floor(ct*tt.getArea()*Math.sqrt(P)+_());for(let K=0;K<J;K++){if(O.lerpVectors(tt.a,tt.b,_()).lerp(tt.c,1-Math.sqrt(_())),O.y<.528)continue;const st=se(_,2).multiplyScalar(g(_,.63,1.31)+.26*B.y);st.b*=.76;const U=g(_,.042,.074)*ae.smoothstep(O.y,.52,.61);M0(u,O.x,O.y,O.z,g(_,.24,2.58),_()*6.28,_()*6.28,U,st)}}const Y=Kt(28002463),H=Kt(24552463);for(const V of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[ot,ct]=vt(le,V,1.56),[J,K]=vt(le,V+.026,1.48),st=.18*ae.smoothstep(-V,6.6,7.76),U=1.018-st;E(ot,.364,ct,J,U,K,.016,.009);for(let Q=0;Q<5;Q++){const[lt,ht]=vt(le,V+g(Y,-.145,.114),g(Y,1.34,1.56)),gt=g(Y,1.23,1.446)-st;E(J,U,K,lt,gt,ht,.006,.002);for(let dt=0;dt<Math.round(31*P);dt++){const xt=Math.sqrt(H());M0(h,J+xt*(lt-J),U+xt*(gt-U),K+xt*(ht-K),g(H,.2,2.41),dt*2.4,H()*6,g(H,.041,.079),se(H,2))}if(Q===1||Q===4)for(let dt=0;dt<4;dt++){const xt=V*11+Q+dt*2.0944+g(Y,-.22,.22),pt=dt===3?.006:.03,ut=g(Y,.022,.038)+(dt===3?.025:0),bt=pt*Math.cos(xt),Wt=pt*Math.sin(xt)-.014,qt=bt*le.ax+Wt*le.cx,Xt=bt*le.az+Wt*le.cz;E(lt,gt,ht,lt+qt,gt+ut,ht+Xt,.0016,.001),M0(d,lt+qt,gt+ut,ht+Xt,Math.atan2(Math.hypot(qt,Xt),ut),Math.atan2(qt,Xt),0,g(Y,.014,.019),new A0(.37,.49,.85))}}}}const At=_=>{const W=Kt(_?22652455:25392464),$=new Vo(2,2,2,_?14:30,7,6).toNonIndexed(),O=$.getAttribute("position"),N=new ft,tt=new ft,B=U=>_?.387+.475*Math.exp(-(((U+8.49)/.337)**2))+.29*Math.exp(-(((U+7.86)/.265)**2)):.438+.43*Math.exp(-(((U+6.07)/.684)**2))+.391*Math.exp(-(((U+4.61)/.505)**2))+.078*Math.sin(5*U-1.58);for(let U=0;U<O.count;U++){N.fromBufferAttribute(O,U),tt.copy(N).clampScalar(-.62,.62),N.sub(tt).setLength(.38).add(tt);const{x:Q,y:lt,z:ht}=N,gt=_?-8.185+.785*Q:-5.635+1.96*Q,dt=B(gt)+.041*Math.sin(8*gt+3*ht)+.019*Math.cos(13*gt-7*ht),xt=-.013+(.5+.5*lt)*(dt+.013),pt=-1.363+.294*ht+.048*Math.sin(4*gt+lt)+.023*Math.sin(10*gt+4*lt)-.04*lt*lt,[ut,bt]=vt(le,gt,pt);O.setXYZ(U,ut,xt,bt)}$.computeVertexNormals(),p.push($);const Y=new gs,H=new ft,V=new ft,ot=new ft,ct=new ft,J=new go;for(let U=0;U<O.count;U+=3){Y.setFromAttributeAndIndices(O,U,U+1,U+2).getNormal(H);const Q=H.x*le.cx+H.z*le.cz,lt=_?Math.abs(H.x*le.ax+H.z*le.az):0,ht=1730*Math.max(.125,Q,.86*H.y,.84*lt),gt=Math.floor(Y.getArea()*ht*Math.sqrt(P)+W());for(let dt=0;dt<gt;dt++){if(N.lerpVectors(Y.a,Y.b,W()).lerp(Y.c,1-Math.sqrt(W())),N.y<.128)continue;V.set(0,1,0),Math.abs(H.y)>.94&&V.set(1,0,0),V.cross(H).normalize().applyAxisAngle(H,W()*6.28).addScaledVector(H,g(W,.29,1.19)).normalize(),ot.crossVectors(V,H).normalize().applyAxisAngle(V,g(W,-.68,.68)),J.makeBasis(ot,V,ct.crossVectors(ot,V));const xt=g(W,.056,.092),pt=se(W,2).multiplyScalar(g(W,.85,1.57)+.43*H.y);pt.b*=.81,u.add(J.scale(ct.set(1.18*xt,xt,xt)).setPosition(N),pt)}}if(_)return;const K=Kt(24642265),st=Kt(22652464);for(const U of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[Q,lt]=vt(le,U,-1.402),[ht,gt]=vt(le,U+.023,-1.264),dt=.67*B(U);E(Q,-.012,lt,ht,dt,gt,.014,.008);for(let xt=0;xt<5;xt++){const pt=U+g(K,-.17,.16),[ut,bt]=vt(le,pt,g(K,-1.325,-1.018)),Wt=B(pt)+g(K,.02,.168);E(ht,dt,gt,ut,Wt,bt,.006,.002);for(let qt=0;qt<Math.round(24*P);qt++){const Xt=Math.sqrt(st());M0(h,ht+Xt*(ut-ht),dt+Xt*(Wt-dt),gt+Xt*(bt-gt),g(st,.18,2.24),qt*2.4,st()*6,g(st,.046,.085),se(st,2).multiplyScalar(g(st,.91,1.57)))}if(xt===1||xt===4)for(let qt=0;qt<5;qt++)M0(d,ut,Wt,bt,K()*6,qt*2.4,K()*6,g(K,.014,.025),new A0(.75,g(K,.059,.153),.034))}}};kt&&At(!1),Gt&&At(!0);const Pt=(_,W=k)=>{const $=new Mn(_.map(([ot,ct,J])=>{const[K,st]=vt(x0,ot,ct);return new ft(K,J,st)})),O=$.getLength(),N=_.length*3,tt=10,B=new Cn($,N,1,tt),Y=B.getAttribute("position"),H=B.getAttribute("normal"),V=new ft;for(let ot=0;ot<=N;ot++){const ct=ot/N;$.getPointAt(ct,V);const J=$.getUtoTmapping(ct,ct*O)*(_.length-1),K=Math.min(_.length-2,Math.floor(J)),st=ae.lerp(_[K][3],_[K+1][3],J-K);for(let U=0;U<=tt;U++){const Q=ot*(tt+1)+U,lt=st*(1+.075*Math.sin(6*Math.PI*U/tt+3*ct));Y.setXYZ(Q,V.x+lt*H.getX(Q),V.y+lt*H.getY(Q),V.z+lt*H.getZ(Q))}}return W.push(B),$},$t=[],Jt=_=>Pt(_.map(([W,$,O,N])=>{const[tt,B]=V0(x0,N0+W,f0+$);return[tt,B,O,N]}),$t);Jt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const b0=[],w0=(_,W,$,O)=>{const N=new Gs(1,1),tt=N.getAttribute("position");for(let B=0;B<tt.count;B++){const Y=tt.getX(B),H=tt.getZ(B),V=tt.getY(B),ot=O*(1+.08*Math.sin(5*Y+3*H+12*_)+.06*Math.cos(6*H-4*V));tt.setXYZ(B,N0+_+Y*ot,$+V*ot*1.25,f0+W+H*ot)}b0.push(N),p.push(N)};w0(.013,.014,1.605,.168);const y0=Kt(23422540);for(let _=0;_<7;_++){const W=_*2.4,$=Math.sin(W),O=Math.cos(W);_<3&&Jt([[0,.006,.228,.028],[$*.075,O*.075,.119,.026],[$*.125,O*.125,.067,.009]]);const N=g(y0,1.17,1.39),tt=.321+.029*Math.sin(2*W+.51)-.1*Math.max(0,$*le.cx+O*le.cz-.55),B=$*tt+.042,Y=O*tt+.064;Jt([[.014,.01,.94+_*.015,.033],[$*.16,O*.16,1.033+_*.016,.021],[B,Y,N,.008]]),w0(B,Y,N+.086,.143+.012*Math.cos(3*W))}const z0=1.432,mt=new Gs(1,5).getAttribute("position");for(let _=0;_<mt.count;_++){const W=mt.getX(_),$=mt.getY(_),O=mt.getZ(_),N=.493+.027*Math.sin(10*W+4*O)+.022*Math.cos(13*O-7*$)-.063*$,tt=Math.max(.459*$,-.28+.067*$);mt.setXYZ(_,N0+.061+W*N,z0+tt,f0+.088+O*N)}const Tt=new gs,It=new ft,Ct=new ft,d0=Math.min(1,Math.sqrt(.5/P)),C0=new ft,ue=new ft;for(let _=0;_<Math.round(650*P);_++){const W=3*Math.floor(y0()*mt.count/3);C0.fromBufferAttribute(mt,W).lerp(ue.fromBufferAttribute(mt,W+1),y0()),C0.lerp(ue.fromBufferAttribute(mt,W+2),1-Math.sqrt(y0()));const $=Math.atan2(C0.x-N0,C0.z-f0),O=Math.acos(ae.clamp((C0.y-z0)/.48,-1,1)),N=C0.clone().add(new ft(C0.x-N0,C0.y-z0,C0.z-f0).normalize().multiplyScalar(g(y0,.044,.103))),tt=.6*Math.max(0,(N.x-N0)*le.cx+(N.z-f0)*le.cz-.21);N.x-=tt*le.cx,N.z-=tt*le.cz;let B=1/0;for(const V of b0){const ot=V.getAttribute("position");for(let ct=0;ct<ot.count;ct+=3){Tt.setFromAttributeAndIndices(ot,ct,ct+1,ct+2).closestPointToPoint(N,It);const J=It.distanceToSquared(N);J<B&&(B=J,Ct.copy(It))}}N.sub(Ct).clampLength(0,.196).add(Ct),E(Ct.x,Ct.y,Ct.z,N.x,N.y,N.z,.0035,.0016,$t);const Y=y0()<.16,H=g(y0,.68,1.25);for(let V=0;V<4;V++){ue.lerpVectors(Ct,N,.37+.21*V);const ot=se(y0,2).multiplyScalar(H*(.56+V*.105));ot.r*=1.46,ot.b*=1.64,Y&&V>=2?ot.setRGB(.225,.063,.037).multiplyScalar(H):V===3&&y0()<.21&&ot.multiplyScalar(1.64),M0(h,ue.x,ue.y,ue.z,O*.46+g(y0,-.36,.35),$+(V%2?1:-1)*g(y0,.45,1.37),g(y0,-.8,.8),g(y0,.068,.106)*d0,ot)}}const Dt=Kt(2538),t0=Kt(2456),o0=Kt(24581),n0=Kt(24582),Ht=(_,W,$)=>{const O=_+g(o0,-.026,.026),N=W?-2.522+g(t0,-.01,.01):(Math.abs(O)<.62?-3.207:-3.155)+g(o0,-.009,.011),[tt,B]=vt(x0,N+.009*O,O),Y=W?g(Dt,.158,.177):g(Dt,.135,.235),H=W?Y*$:.053+.086*$;E(tt,0,B,tt,H,B,.012,.006,k);const V=W?u:h,ot=V.mats.length,ct=W?.58:.4,J=W?.89:.84;R(tt,Y,B,W?g(t0,.146,.162):.17,W?91:48,1,V,.048,void 0,Dt);const K=Math.atan2(x0.az,x0.ax);p[p.length-1].translate(-tt,-Y,-B).rotateY(K).scale(ct,W?$*.87:.34,J).rotateY(-K).translate(tt,H,B);const st=[];for(const Q of[-1,1]){const lt=new ft(tt,H*g(o0,.54,.81),B),ht=Math.min(g(o0,.131,.178),2.48-Q*O),gt=(pt,ut,bt)=>new ft(tt+pt*x0.ax+Q*ut*x0.cx,bt,B+pt*x0.az+Q*ut*x0.cz),dt=gt(W?.058+Q*.015:Q*.023,ht*.53,H*g(o0,1.02,1.35)),xt=gt(W?.046:Q*.017,ht,H*g(o0,1.14,1.52));for(const pt of[new ri(lt,dt),new ri(dt,xt)]){const{start:ut,end:bt}=pt;E(ut.x,ut.y,ut.z,bt.x,bt.y,bt.z,ut===lt?.005:.003,ut===lt?.003:.0013,k),st.push(pt)}}const U=new ft;for(let Q=ot;Q<V.mats.length;Q++){const lt=V.mats[Q],ht=Q-ot;ht%9===8?U.set(tt,H*g(n0,.76,1),B):st[ht%4].at(g(n0,.08,1),U),lt.setPosition(U);const gt=Math.min(W?1.03:1.2,U.y/.066);lt.scale(U.setScalar(gt));const dt=ae.smoothstep(lt.elements[13],H*.65,H*1.28);V.cols[Q].multiplyScalar(.57+.82*dt),V.cols[Q].r*=1.21+.55*dt}};for(let _=0;_<22;_++){const W=2.39-_*.226+g(t0,-.016,.016),$=ae.smoothstep(Math.abs(W),.54,1.64);Ht(W,!0,g(t0,.15,.34)+.42*$),Ht(W,!1,g(t0,.28,.62))}const p0=Kt(22032),g0=Kt(25381),u0=new ft;for(const[_,W,$]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[O,N]=vt(x0,g(p0,-2.955,-2.84),.36+(W-.36)*.36),[tt,B]=vt(x0,_,W);E(O,0,N,tt,$,B,.014,.003,k);for(let Y=0;Y<6;Y++){const H=.38+Y*.101,V=new ft(O+(tt-O)*H,$*H,N+(B-N)*H),ot=g(p0,-.115,.095),ct=(Y%2?-1:1)*g(p0,.085,.19),J=V.clone().add(new ft(ot*x0.ax+ct*x0.cx,g(p0,.075,.185),ot*x0.az+ct*x0.cz));E(V.x,V.y,V.z,J.x,J.y,J.z,.004,.0015,k);for(let K=0;K<Math.round(52*P);K++){u0.lerpVectors(V,J,g(g0,.17,1));const st=se(g0,2).multiplyScalar(g(g0,.53,1.14));st.b*=1.29,M0(h,u0.x,u0.y,u0.z,g(g0,.35,2.18),K*2.4+Y,g(g0,-.65,.65),g(g0,.046,.093),st)}}}{((O,N,tt,B,Y)=>{for(let H=0;H<Y*P;H++){const V=y()*N,ct=(y()<.5?-1:1)*(tt-.03-Math.pow(y(),3)*.4),J=O.ox+O.ax*V+O.cx*ct,K=O.oz+O.az*V+O.cz*ct;y()<.62?M0(b,J,B+.006,K,-Math.PI/2+g(y,-.45,.45),y()*6.3,g(y,-.3,.3),g(y,.04,.065),rs(y).multiplyScalar(g(y,.85,1.25))):M0(x,J,B+.012,K,-Math.PI/2+g(y,-.6,.6),y()*6.3,g(y,-.6,.6),g(y,.07,.11),new A0(g(y,.42,.58),g(y,.28,.38),g(y,.1,.16)))}})(xo,Ko,Je,We,64);const W=Kt(60613);((O,N,tt,B,Y,H)=>{for(let V=0;V<H;V++){const ot=g(W,N,tt),J=(V%2===0?-1:1)*(B-g(W,.28,.8)),K=Math.round(g(W,7,15));for(let st=0;st<K;st++){const U=Math.pow(W(),.7)*g(W,.16,.32),Q=W()*Math.PI*2,lt=ot+Math.cos(Q)*U*1.6,ht=Math.max(-B+.22,Math.min(B-.22,J+Math.sin(Q)*U)),gt=O.ox+O.ax*lt+O.cx*ht,dt=O.oz+O.az*lt+O.cz*ht;if(W()<.72)M0(b,gt,Y+.006+st*4e-4,dt,-Math.PI/2+g(W,-.3,.3),W()*6.3,g(W,-.25,.25),g(W,.075,.11),rs(W).multiplyScalar(g(W,1,1.3)));else{const pt=W()<.5?new A0(g(W,.5,.62),g(W,.33,.42),g(W,.1,.15)):new A0(g(W,.32,.42),g(W,.2,.26),g(W,.08,.12));M0(x,gt,Y+.02,dt,-Math.PI/2+g(W,-.7,.7),W()*6.3,g(W,-.9,.9),g(W,.11,.16),pt)}}}})(xo,1,Ko-.3,Je,We,3)}const D0=[],v0=()=>{if(!D0.length)return;const _=Kt(31702974),W=new ft,$=Math.atan2(-T0.ax,-T0.az);for(let O=0;O<Math.round(1888*P);O++){const[N,tt]=D0[O%D0.length];W.lerpVectors(N,tt,g(_,.06,1));const[B,Y]=V0(T0,W.x,W.z),H=Math.min(.79+B,-.18-B,-Y-.97),V=Math.min(g(_,.122,.202),.83*H),ot=(_()<.21?new A0(.117,.17,.072):new A0(.057,.094,.053)).multiplyScalar(g(_,.72,1.56)),ct=$+g(_,-1.3,1.3);Ws.set(g(_,.92,2.97),ct,g(_,-1.06,1.06),"YXZ"),Ks.set(V*g(_,1.46,1.87),V,V),h.add(Fs.compose(W,dn.setFromEuler(Ws),Ks),ot)}},c0=(_,W,$)=>{const O=_<0,N=Kt(O?2363:2974),tt=Kt(O?29742363:23632974),B=(ot,ct,J)=>{const[K,st]=vt(T0,ot,_*ct);return new ft(K,J,st)},Y=[],H=(ot,ct,J,K=0)=>{E(ot.x,ot.y,ot.z,ct.x,ct.y,ct.z,J,J*.72);for(let st=0;st<K;st++){const U=ot.clone().lerp(ct,(st+g(N,.27,.99))/K),[Q,lt]=V0(T0,U.x,U.z),ht=Q>.301,gt=lt*_<1.048,dt=lt*_+g(N,gt?-.185:-.121,.132),xt=!O&&U.y<2.64&&!gt?Math.max(1.159,dt):dt,pt=Q+g(N,-.087,.104),ut=ht?U.y-g(N,.05,.151):gt?Math.max(ko.gateway.top+.155-.145*(xt/.98)**2,U.y+g(N,.036,.104)+.065*Math.sin(8*lt)**4):U.y+g(N,-.108,.143),bt=B(ht?g(N,.32,.383):!O&&xt>1.19?Math.min(pt,-.03):pt,xt,ut);E(U.x,U.y,U.z,bt.x,bt.y,bt.z,.0034,.0014),Y.push([U,bt,N()<.4&&bt.y>2.25])}return ct};if(O){const ot=H(B(-.198,1.74,0),B(-.202,1.81,.52),.043),ct=H(ot,B(-.216,1.762,.937),.031),J=H(ct,B(-.213,1.32,1.32),.021),K=H(J,B(-.223,1.22,1.87),.013),st=H(K,B(-.152,1.31,2.285),.011),U=H(ct,B(-.224,1.914,1.56),.022),Q=H(U,B(-.205,1.745,2.285),.013),lt=Kt(31702363),ht=(Wt,qt,Xt)=>{const Ot=H(Wt,B(g(lt,-.509,-.431),qt,Xt),.011);for(let Ut=0;Ut<8;Ut++){const s0=Ut*2.4+lt(),W0=B(g(lt,-.611,-.376),Math.max(1.089,qt+g(lt,.184,.342)*Math.cos(s0)),Xt+g(lt,.174,.331)*Math.sin(s0)),m0=Wt.clone().lerp(Ot,g(lt,.71,1));D0.push([m0,H(m0,W0,.005)])}};ht(J,1.41,1.597),ht(K,1.306,1.911),ht(st,1.772,2.134),ht(Q,2.254,2.112),ht(U,1.858,1.711),ht(U,2.276,1.473),ht(U,2.649,1.884),ht(ct,2.115,1.034);const gt=H(ot,B(-.291,2.11,.753),.023),dt=H(gt,B(-.32,2.387,1.052),.015),xt=H(dt,B(-.244,2.566,1.665),.011);ht(dt,2.37,1.085),ht(xt,2.535,1.637),ht(Q,2.034,1.927),ht(J,1.706,1.551),H(Q,B(.05,1.376,2.37),.009,8),H(Q,B(.13,2.153,2.28),.008,7);const pt=H(st,B(.064,1.128,2.62),.01,6),ut=H(pt,B(.241,1.462,2.435),.008,6);H(ut,B(.277,1.124,2.205),.006,7),H(pt,B(-.021,1.345,2.712),.007,5);let bt=pt;for(const Wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=ko.gateway.top+.08-.145*(Wt/.98)**2;bt=H(bt,B(.187+.012*Math.sin(Wt*6),Wt,qt+.009),.009,3),Wt===.745&&H(bt,B(.383,.619,2.629),.004,3)}}else{const ot=H(B(-.191,1.43,0),B(-.192,1.356,.72),.023),ct=H(ot,B(-.193,1.536,1.53),.018),J=H(ct,B(-.22,1.295,2.231),.013),K=H(J,B(.005,1.16,2.555),.011,8);H(K,B(.091,1.167,2.353),.008,5),H(K,B(.015,1.576,2.68),.009,6);const st=H(K,B(.176,.924,2.516),.007,2),U=H(st,B(.197,.705,2.567),.006,3);H(U,B(.337,.34,2.65),.005,2),H(J,B(-.122,1.77,2.448),.008,6),H(J,B(.025,1.181,2.289),.007,6)}const V=new ft;for(let ot=0;ot<W;ot++){const[ct,J]=Y[ot%Y.length];V.lerpVectors(ct,J,g(tt,.195,1));const K=se(tt,ot%5?1:2).multiplyScalar(g(tt,.62,1.28)),[st,U]=V0(T0,V.x,V.z),Q=Math.abs(U)<1.106&&st<.329,lt=Q?g(tt,.66,1.257):g(tt,.45,2.67);M0(h,V.x,V.y,V.z,lt,ot*2.4,g(tt,-.39,.39),g(tt,.059,Q?.105:.128),K)}for(let ot=0;ot<$;ot++){const[ct,J,K]=Y[ot%Y.length],st=K&&tt()<(O?.67:.48);V.lerpVectors(ct,J,g(tt,st?.78:.68,1));const U=st?new A0(g(tt,.26,.55),g(tt,.012,.04),g(tt,.17,.38)):se(tt,1).multiplyScalar(g(tt,.44,1));M0(m,V.x,V.y,V.z,tt()*6,tt()*6,tt()*6,g(tt,.021,st?.043:.05),U)}},G0=[],Q0=[];for(const _ of o.climbers){const W=_.q[0]-_.p[0],$=_.q[1]-_.p[1],O=Math.hypot(W,$);if(O<1)continue;const N=W/O,tt=$/O,[B,Y]=zs(..._.p),H=B>29&&B<29.6&&Y<-1.7&&Y>-2.1,V=_.p[0]===-184.28&&_.p[1]===9.32&&_.q[0]===-187.71&&_.q[1]===11.38;if(_.shadeHost){const qt=No.climbers.find(j0=>j0.id==="np-bougainvillea-3"),[Xt,Ot]=qt.at,Ut=(j0,L0,U0)=>new ft(Xt+N*j0+_.n[0]*U0,L0,Ot+tt*j0+_.n[1]*U0),s0=(j0,L0,U0)=>E(j0.x,j0.y,j0.z,L0.x,L0.y,L0.z,U0,.8*U0),W0=Kt(42205),m0=Kt(42204);let F0=Ut(0,Xa-.05,.08);const $0=Ut(-.04,1.04,.41);s0(F0,$0,.039),F0=$0;const _0=qt.from,O0=19;for(let j0=0;j0<=O0;j0++){const L0=j0/O0,U0=_0+L0*(qt.height-_0-.19),fe=Ut(.102*Math.sin(9*L0),U0,.425+.028*Math.sin(19*L0));s0(F0,fe,.037-.027*L0),F0=fe;for(const Ee of[-1,1]){const re=ae.smoothstep(U0,3.69,4.15),pe=Ee<0?.52:.58,he=ae.lerp(pe,qt.spread*.5-.11,re),ke=g(W0,-.12,.18),oe=Ut(Ee*g(W0,.04,he*.57),U0+ke,.49);s0(fe,oe,.012);const Te=U0>3.7?.63:.23;for(let qe=0;qe<7;qe++){const de=Math.min(.14+re*.15,qt.height-U0-.03),ge=Ut(Ee*g(W0,.02,he),U0+g(W0,-.21,de),g(W0,.49,.8));s0(oe,ge,.005);const Pe=W0()<Te;for(let Re=0;Re<Math.ceil(14*P);Re++){const Ne=Re%4===0?fe.clone().lerp(oe,m0()):oe.clone().lerp(ge,m0());M0(h,Ne.x,Ne.y,Ne.z,m0()*6,Re*2.4,m0()*6,g(m0,.082,.152),se(m0,1)),Pe&&Re%2===0&&(Ne.lerp(ge,g(m0,.72,.97)),M0(m,Ne.x,Ne.y,Ne.z,m0()*6,Re*2.4,m0()*6,g(m0,.041,.069),rs(m0)))}}}}}const ot=_.p[0]===-165.46&&_.p[1]===31.77||_.p[0]===-169.17&&_.p[1]===34.08||_.p[0]===-173.11&&_.p[1]===35.51,ct=_.shadeHost||V||ot||B>8&&B<26.1&&Math.abs(Y)<2.3||H?Yt():void 0,[J,K]=V0(x0,..._.p),st=Math.hypot(J+3.384,K-2.459)<.05&&Math.abs(O-17.1)<.05&&Math.abs(_.top-1.95)<.01,[U,Q]=V0(Mo,..._.p),lt=Math.abs(U-1.205)<.02&&Math.abs(Q+1.261)<.02,[ht,gt]=V0(le,..._.p),dt=Math.abs(ht+8.048)<.01&&Math.abs(gt+1.904)<.01&&Math.abs(O-6)<.01,[xt,pt]=V0(h0,..._.p),ut=Math.abs(xt+15.2)<.06&&Math.abs(O-4.664)<.02,bt=(ut||Math.abs(xt+10.57)<.05&&Math.abs(O-4.5)<.01)&&pt>1.8&&pt<2.3&&_.base===void 0,Wt=Math.max(1,Math.floor(O/3.2));for(let qt=0;qt<Wt;qt++){const Xt=a()>.8&&_.base===void 0;if(Xt&&!dt&&!bt)continue;const Ut=Xt?bt?ut?2.649977:2.82019:3.48:(qt+.5)*(O/Wt)+(_.base===void 0?g(a,-.6,.6):0),s0=Xt?0:_.base===void 0?g(a,1.4,2.6):O,W0=_.p[0]+N*(_.stemAt??Ut)+_.n[0]*.12,m0=_.p[1]+tt*(_.stemAt??Ut)+_.n[1]*.12;if(n(W0,m0,.05))continue;const F0=st&&qt===0?Yt():void 0,$0=_.top===2.42&&_.base===1.65&&Math.abs(V0(T0,..._.p)[0]-.16)<.001,_0=h.mats.length,O0=m.mats.length,j0=$0?Wo([M,h.mats,h.cols,m.mats,m.cols]):void 0,L0=bt?Wo([M,h.mats,h.cols,m.mats,m.cols]):void 0,U0=0;E(W0-_.n[0]*.06,U0,m0-_.n[1]*.06,W0-_.n[0]*.04,_.top*.7,m0-_.n[1]*.04,.045,.028);const fe=dt?Wo([M,h.mats,h.cols,m.mats,m.cols]):void 0;for(let re=0;!Xt&&re<2;re++){const pe=g(a,-.5,.5);a(),E(W0-_.n[0]*.04,_.top*.45,m0-_.n[1]*.04,W0+N*pe-_.n[0]*.03,_.top-g(a,.3,.6),m0+tt*pe-_.n[1]*.03,.018,.01)}const Ee=Math.round(s0*62*P);for(let re=0;re<Ee;re++){const pe=g(a,-.5,.5)*s0,he=Math.pow(a(),.7),ke=_.top+.2-he*(_.base===void 0?Math.min(2.4,_.top*.85):_.top-_.base)*(.55+.45*Math.cos(pe*1.4));if(ke<.25)continue;const oe=.08+g(a,0,.3)*(1-he*.6)+(ke>_.top-.25?g(a,-.35,.05):0),Te=g(a,.14,.26),qe=a(),de=Math.round(g(a,14,26)),ge=rs(a);qe<.25&&ge.setRGB(g(a,.42,.55),g(a,.01,.03),g(a,.08,.14));for(let Pe=0;Pe<de+14;Pe++){const Re=g(a,-1,1)*Te,Ne=g(a,-1,.6)*Te,wo=g(a,-.4,1)*Te,Go=_.p[0]+N*(Ut+pe+Re)+_.n[0]*(oe+wo),To=ke+Ne,Xo=_.p[1]+tt*(Ut+pe+Re)+_.n[1]*(oe+wo);if(To<.15||n(Go,Xo,-.05)&&To<2)continue;const ks=lt&&V0(Mo,Go,Xo)[0]<1.99?Wo([h.mats,h.cols,m.mats,m.cols]):void 0;if(Pe<de){const Ja=ge.clone().multiplyScalar(g(a,.8,1.15));M0(m,Go,To,Xo,a()*6,a()*6,a()*6,g(a,.045,.07),Ja)}else M0(h,Go,To,Xo,a()*6,a()*6,a()*6,g(a,.08,.12),se(a,1));ks==null||ks()}}if(L0){const re=Xt?ut?910:1036:h.mats.length-_0,pe=Xt?ut?1329:1464:m.mats.length-O0;L0();const he=Kt(ut?24612455:24552800),ke=(Pe,Re,Ne)=>new ft(_.p[0]+N*Pe+_.n[0]*Ne,Re,_.p[1]+tt*Pe+_.n[1]*Ne),oe=(Pe,Re,Ne)=>E(Pe.x,Pe.y,Pe.z,Re.x,Re.y,Re.z,Ne,.56*Ne),Te=ke(Ut,-.01,.103),qe=ke(Ut,.91,.142);oe(Te,qe,.033);const de=[];for(const[Pe,Re]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const Ne=Re+(ut?.93+.42*Pe:0),wo=ke(Ut+Pe*.38,Ne*.79,.175);oe(qe,wo,.014);const Go=ke(Ut+Pe,Ne,g(he,.19,.27));oe(wo,Go,.009);for(let To=0;To<12;To++){const Xo=wo.clone().lerp(Go,.08+To/12),ks=Xo.clone().addScaledVector(new ft(N,0,tt),g(he,-.18,.18)).addScaledVector(new ft(_.n[0],0,_.n[1]),g(he,.015,.16));ks.y+=g(he,-.205,.12),oe(Xo,ks,.0035),de.push([Xo,ks])}}const ge=()=>{const Pe=new ft;for(let Re=0;Re<re+pe;Re++){const Ne=Re>=re,[wo,Go]=de[Re%de.length];Pe.lerpVectors(wo,Go,g(he,Ne?.71:.06,1));const To=Ne?rs(he).multiplyScalar(g(he,.36,.83)):se(he,1).multiplyScalar(g(he,.66,1.04));Ne&&(To.g*=.6),M0(Ne?m:h,Pe.x,Pe.y,Pe.z,he()*6.28,he()*6.28,he()*6.28,Ne?g(he,.022,.044):g(he,.082,.124),To)}};Xt?G0.push(ge):ge()}if(j0){const re=h.mats.length-_0,pe=m.mats.length-O0;j0(),c0(Math.sign(V0(T0,..._.p)[1]),re,pe)}if(fe){fe();const re=Kt(24642265),pe=Kt(25392196),he=(de,ge,Pe)=>new ft(W0+N*de+_.n[0]*(Pe-.12),ge,m0+tt*de+_.n[1]*(Pe-.12)),ke=(de,ge,Pe,Re)=>E(de.x,de.y,de.z,ge.x,ge.y,ge.z,Pe,Re),oe=he(0,_.top*.7,.08),Te=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],qe=new ft;for(const de of Te){let ge=oe;for(const[Pe,[Re,Ne]]of de.entries()){const wo=he(Re,Ne,g(re,.16,.24));ke(ge,wo,.015-.002*Pe,.013-.002*Pe);const Go=Pe===0?4:7;for(let To=0;To<Go;To++){const Xo=ge.clone().lerp(wo,(To+.5)/Go),ks=he(Re+g(re,-.165,.173),Ne+g(re,-.155,.128),g(re,.25,.46));ke(Xo,ks,.004,.0017);const Ja=re()<(Ne>1.66?.42:.14),N1=Math.round(28*P);for(let $n=0;$n<N1;$n++){qe.lerpVectors(Xo,ks,Math.sqrt(($n+pe())/N1));const dl=se(pe,pe()<.37?2:1).multiplyScalar(g(pe,.72,1.48));M0(h,qe.x,qe.y,qe.z,g(pe,.38,2.62),$n*2.4,pe()*6.28,g(pe,.058,.11),dl)}if(Ja)for(let $n=0;$n<Math.round(8*P);$n++)qe.lerpVectors(Xo,ks,g(pe,.72,1)),M0(m,qe.x,qe.y,qe.z,pe()*6,pe()*6,pe()*6,g(pe,.028,.054),new A0(g(pe,.65,.94),g(pe,.045,.137),.027))}ge=wo}}}if(!Xt){for(const re of[1.2,2,2.8]){if(dt||L0||_.base!==void 0||re>_.top-.15||re<U0+.3)continue;const pe=_.p[0]+N*Ut+_.n[0]*.035,he=_.p[1]+tt*Ut+_.n[1]*.035;S.obox(pe,he,N,tt,s0+.4,.008,re-.004,re+.004)}F0==null||F0(),G.push({x:W0,z:m0,kind:"cicada"})}}if(st){const qt=Kt(2203),Xt=Kt(22033),Ot=Math.atan2(_.n[0],_.n[1]),Ut=(s0,W0,m0,F0=!1)=>{const $0=Pt(s0.map(([O0,j0],L0)=>{const[U0,fe]=V0(x0,_.p[0]+N*O0+_.n[0]*.094,_.p[1]+tt*O0+_.n[1]*.094);return[U0,fe,j0,W0*.79**L0]})),_0=s0[0][0]>2.5;for(let O0=m0;O0<s0.length;O0++)for(let j0=0;j0<4;j0++){const L0=$0.getPoint((O0-1+(j0+.85)/4)/(s0.length-1)),U0=(j0%2?-1:1)*g(Xt,.041,.133),fe=g(Xt,.014,.06),Ee=L0.clone().add(new ft(N*U0+_.n[0]*fe,g(Xt,-.17,.08),tt*U0+_.n[1]*fe));E(L0.x,L0.y,L0.z,Ee.x,Ee.y,Ee.z,.005,.0018,k);for(let re=0;re<Math.round(17*P);re++){const{x:pe,y:he,z:ke}=L0.clone().lerp(Ee,qt());F0&&re%5===0&&M0(m,pe,he,ke,qt()*6,qt()*6,qt()*6,.051,rs(qt));const oe=re%3?2.68:.42;M0(h,pe,he,ke,oe+g(qt,-.24,.24),Ot+g(qt,-.42,.42),g(qt,-1.18,1.18),g(qt,.094,_0?.188:.158),se(qt,1).multiplyScalar(g(qt,.21,_0?.57:.76)))}}};Ut([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Ut([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Ut([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Ut([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Ut([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Ut([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Ut([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Ut([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Ut([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Ut([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Ut([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Ut([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(ct==null||ct(),V)for(const qt of[1,-1]){const Xt=qt<0,Ot=Xt?"np-bougainvillea-1":"np-bougainvillea-2",Ut=No.climbers.find(L0=>L0.id===Ot),[s0,W0]=Ut.at,m0=Kt(pn(Ot)),F0=Kt(pn(Ot+"-leaves")),$0=(L0,U0,fe)=>new ft(s0+N*qt*L0+_.n[0]*fe,U0,W0+tt*qt*L0+_.n[1]*fe),_0=(L0,U0,fe)=>E(L0.x,L0.y,L0.z,U0.x,U0.y,U0.z,fe,.78*fe);let O0=$0(0,Co-.04,.108);const j0=22;for(let L0=0;L0<j0;L0++){const U0=.58+(Ut.height-.72)*L0/(j0-1);if(U0<Co+.32)continue;const fe=U0>2.67&&U0<3.98,Ee=fe?(Xt?.024:-.114)+.018*Math.sin(L0*1.44):.095+.05*Math.sin(L0*.81),re=$0(Ee,U0,.12+.02*Math.cos(L0));if(_0(O0,re,.038-.025*L0/j0),O0=re,fe){Q0.push({joint:re,side:qt,node:$0});continue}const pe=U0>3.98,he=pe?Xt?.98:.85:.52,ke=$0(g(m0,.08,he*.67),U0+.05,pe?.35:.28);_0(re,ke,.011);const oe=U0>(Xt?3.9:3.1)||U0>1.7&&m0()<.19;for(let Te=0;Te<(pe?28:14);Te++){const qe=$0(g(m0,.03,he),U0+g(m0,-.17,pe?.23:.14),pe?g(m0,.46,.82):g(m0,.32,.67));_0(ke,qe,.004);for(let de=0;de<Math.ceil(10*P);de++){const ge=ke.clone().lerp(qe,F0());if(M0(h,ge.x,ge.y,ge.z,F0()*6,F0()*6,F0()*6,g(F0,.075,.124),se(F0,1)),oe&&de%2===0){const Pe=ke.clone().lerp(qe,g(F0,.72,1));M0(m,Pe.x,Pe.y,Pe.z,F0()*6,F0()*6,F0()*6,g(F0,.044,.061),rs(F0))}}}}}}const te=(_,W,$,O,N,tt=!1)=>{const B=_===-168.46&&W===11.7&&!vc(_,W);if(!B&&n(_,W,.3))return;const Y=Kt(Math.round(_*1009+W*1709)),H=Kt(Math.round(W*1777+_*379)),V=new ft(_+g(Y,-.14,.14),$*.49,W+g(Y,-.14,.14));tt&&(V.y=2.69);const ot=_===-193.2&&W===20.6?Co-.04:tt||B?-.02:0;E(_,ot,W,V.x,V.y,V.z,.16,.11);const ct=N?6:5;for(let J=0;J<=ct;J++){const K=J*2*Math.PI/ct+g(Y,-.25,.25),st=J===ct?0:O*g(Y,.36,.52),U=new ft(_+Math.cos(K)*st,$*(J===ct?.87:g(Y,.65,.78)),W+Math.sin(K)*st);if(tt&&J<ct){const[,Q]=V0(le,U.x,U.z),lt=ae.smoothstep(Q,-2.12,-1.34);U.y+=lt*(.285+.033*Math.sin(3.7*K)),U.x-=.11*lt*le.cx,U.z-=.11*lt*le.cz}E(V.x,V.y,V.z,U.x,U.y,U.z,.084,.043);for(let Q=0;Q<6;Q++){const lt=K+Q*2.4,ht=O*g(Y,.11,.27),gt=U.clone().add(new ft(ht*Math.cos(lt),O*g(Y,-.025,.21),ht*Math.sin(lt)));E(U.x,U.y,U.z,gt.x,gt.y,gt.z,.034,.012);const dt=O*g(Y,.14,.21),xt=tt&&J<ct?.68+.055*Math.sin(lt*3.7):.82;j(gt.x,gt.y,gt.z,dt*xt,.84);for(let pt=0;pt<18;pt++){const ut=pt*2.4+lt,bt=(pt+.5)/9-1,Wt=Math.sqrt(1-bt*bt),qt=new ft(Math.cos(ut)*Wt,bt*.84,Math.sin(ut)*Wt).multiplyScalar(dt);tt&&J<ct&&(qt.multiplyScalar(.93+.1*Math.cos(7*ut)),qt.y+=dt*.09);const Xt=gt.clone().addScaledVector(qt,.53),Ot=gt.clone().add(qt);E(gt.x,gt.y,gt.z,Ot.x,Ot.y,Ot.z,.011,.004);for(let Ut=0;Ut<Math.ceil(6+6*P);Ut++){const s0=Ot.clone().lerp(Xt,H()*.42);M0(h,s0.x,s0.y,s0.z,g(H,.55,2.25),Math.PI/2-ut+g(H,-1.35,1.35),g(H,-.75,.75),g(H,.1,.18),se(H,Q%3===0?2:0))}}}}return I.push({x:_,z:W,r:.3}),G.push({x:_,z:W,kind:"cicada"}),V},me=(_,W,$)=>{const O=_+g(a,-.4,.4),N=W+g(a,-.4,.4);E(_,0,W,O,$,N,.26,.2,A),E(O,$-.6,N,O,$+.15,N,.3,.34,A);const tt=26;for(let B=0;B<tt;B++){const Y=B%3===0,H=Y?g(a,.35,.75):g(a,-.45,.1),V=B*2.399+a()*.25;M0(i,O,$+(Y?.12:0),N,H,V,g(a,-.15,.15),(Y?.75:1)*g(a,.9,1.15),se(a,2))}I.push({x:_,z:W,r:.35})},E0=(_,W,$)=>{E(_,0,W,_,$*.3,W,.12,.1);const O=new jo(.06,.5,$-.7,10,6),N=O.getAttribute("position");for(let B=0;B<N.count;B++){const Y=N.getY(B)/($-.7)+.5,H=Math.sin(Math.min(1,(1-Y)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(N.getZ(B),N.getX(B)),ot=H*(.9+.15*Math.sin(V*5+Y*9));N.setXYZ(B,Math.cos(V)*ot,N.getY(B),Math.sin(V)*ot)}O.computeVertexNormals(),O.translate(_,.7+($-.7)/2,W),p.push(O);const tt=Math.round(1700*P);for(let B=0;B<tt;B++){const Y=a(),H=.6+Y*($-.6),V=.55*Math.sin(Math.min(1,(1-Y)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,ot=a()*Math.PI*2;M0(u,_+Math.cos(ot)*V,H,W+Math.sin(ot)*V,g(a,-1.2,0),ot+Math.PI/2,g(a,-.5,.5),g(a,.13,.18),se(a,1))}},[Vt,Qt]=vt(x0,-2.93,-.24);if(!n(Vt,Qt,.3)){const _=Kt(22031),W=V=>{const ot=Pt(V),ct=k[k.length-1],{radialSegments:J,tubularSegments:K}=ct.parameters,st=ct.getAttribute("position"),U=st.count-J-1,Q=new Fo,lt=[];for(let ht=1;ht<J-1;ht++)lt.push(0,ht+1,ht);return Q.setFromPoints(Array.from({length:J},(ht,gt)=>new ft().fromBufferAttribute(st,U+gt))),Q.setIndex(lt),Q.computeVertexNormals(),k.push(Q),{limb:ot,steps:K,tube:ct}},{tube:$}=W([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),O=$.getAttribute("position"),N=$.getAttribute("normal"),tt=$.getAttribute("uv");for(let V=0;V<O.count;V++){const ot=O.getY(V),ct=N.getX(V),J=N.getZ(V),K=ct*x0.cx+J*x0.cz,st=ct*x0.ax+J*x0.az;if(tt.setXY(V,-2+.112*st,.112*K),ot<=.01||ot>=1.95)continue;const U=(ht,gt)=>1-ae.smoothstep(Math.abs(ot-ht),0,gt),Q=.025*U(.68,.66)-.017*U(1.42,.49),lt=.021*U(.11,.21)+.009*U(.79,.17)+(.009+.021*Math.max(0,st+.35*K))*U(1.26,.24)+.012*U(1.8,.15);O.setXYZ(V,O.getX(V)+ct*lt+x0.cx*Q,ot,O.getZ(V)+J*lt+x0.cz*Q)}W([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),W([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),W([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),W([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Kt(22034),Y=new ft,H=(V,ot,ct)=>{const{limb:J,steps:K}=W([V,ot,ct]),st=[];for(let Q=0;Q<11;Q++){const lt=J.getPointAt(1-Math.floor((10-Q)/2)/K),ht=Q*2.4+_(),gt=g(_,.083,.235),dt=lt.clone().add(new ft(gt*Math.sin(ht),g(_,-.08,.2),gt*Math.cos(ht)));E(lt.x,lt.y,lt.z,dt.x,dt.y,dt.z,.009,.003,k),st.push([lt,dt])}const U=Math.round(162*P)+Math.round(59*P);for(let Q=0;Q<U;Q++){const[lt,ht]=st[Q%st.length];Y.lerpVectors(lt,ht,g(B,.56,1));const gt=Math.atan2(ht.x-lt.x,ht.z-lt.z)+2.4*Math.floor(Q/st.length),dt=ae.smoothstep(Y.y,2.58,3.32),xt=se(B,1).multiplyScalar(g(B,.24,.55)+.19*dt);xt.r*=1.1,xt.b*=1.94,M0(h,Y.x,Y.y,Y.z,g(B,.9,2.67),gt,g(B,-.72,.72),g(B,.13,.222),xt)}};H([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),H([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),H([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),H([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),H([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),H([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),H([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),H([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),H([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),H([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}te(-149.3,37,4.6,2.6,!0),te(-147.2,42.8,4.2,2.4,!0),te(-168.46,11.7,6,3.4,!1),te(-163,15.9,5.2,3,!1);{const $=25*Math.PI/180,O=(B,Y,H)=>new ft(-175.35+B*Math.cos($)+H*Math.sin($),Xa+Y,7-B*Math.sin($)+H*Math.cos($)),N=(B,Y=!1)=>{const H=B.map(([xt,pt,ut])=>O(xt,pt,ut)),V=H.length-1,ot=24,ct=[],J=[],K=new ft,st=new ft(0,1,0),U=(xt,pt,ut,bt,Wt=!1)=>{const qt=new ft(1,0,0).cross(pt).normalize(),Xt=pt.clone().cross(qt),Ot=ct.length;for(let Ut=0;Ut<ot;Ut++){const s0=2*Math.PI*Ut/ot,W0=s0+.24*bt+.09*Math.sin(3*bt);K.copy(Xt).multiplyScalar(Math.cos(s0)).addScaledVector(qt,Math.sin(s0));const m0=Math.pow(.5+.5*Math.cos(7*W0+Math.sin(3*s0)),4),F0=Math.hypot(2.65*Math.sin(.5*(s0-1.25-.42*Math.sin(bt))),4.3*(bt-V*.62)),$0=.16*(1-ae.smoothstep(F0,.05,.59)),_0=.037*Math.sin(3*W0)+.023*Math.sin(5*W0+.8),O0=Wt?ut:ut*(.935+_0-.128*m0-$0);if(ct.push(xt.clone().addScaledVector(K,O0)),!Ot)continue;const j0=Ot+Ut,L0=Ot+(Ut+1)%ot;J.push(j0-ot,j0,L0,j0-ot,L0,L0-ot)}};for(let xt=0;xt<=V*6;xt++){const pt=xt/6,ut=Math.min(V-1,Math.floor(pt)),bt=H[ut].clone().lerp(H[ut+1],pt-ut),Wt=H[ut+1].clone().sub(H[ut]).normalize();xt===V*6?Wt.copy(st):ut>0&&xt%6===0&&Wt.add(H[ut].clone().sub(H[ut-1]).normalize()).normalize();const qt=ae.lerp(B[ut][3],B[ut+1][3],pt-ut);U(bt,Wt,qt,pt)}const Q=H[V],lt=B[V][3],ht=(xt,pt)=>U(Q.clone().addScaledVector(st,xt*lt),st,pt*lt,V+xt,!0);Y?(ht(.45,.835),ht(.86,.49)):(ht(.38,.9),ht(.7,.71),ht(.77,.59),ht(.69,.49));const gt=new Fo().setFromPoints(ct);gt.setIndex(J),gt.computeVertexNormals(),M.push(gt);const dt=(xt,pt)=>{const ut=new Fo().setFromPoints(xt),bt=[];for(let Wt=1;Wt<ot-1;Wt++)bt.push(0,pt?Wt:Wt+1,pt?Wt+1:Wt);return ut.setIndex(bt),ut.computeVertexNormals(),ut};M.push(dt(ct.slice(0,ot),!0)),(Y?M:$t).push(dt(ct.slice(-ot),!1))};N([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),N([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),N([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),N([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),N([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const tt=Kt(122205);for(const[B,Y,H,V]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const ot=O(B,Y,H);for(let ct=0;ct<16;ct++){const J=ct*2.4;M0(h,ot.x+V*.68*Math.cos(J),ot.y+V*.68,ot.z+V*.68*Math.sin(J),g(tt,.2,1.4),J,0,g(tt,.07,.14),se(tt,2))}}I.push({x:-175.35,z:7,r:.3}),G.push({x:-175.35,z:7,kind:"cicada"})}const l0=te(-158.37,62.56,4,2.2,!0,!0);te(-139,47,5,3,!1),te(-166.5,79.7,4.2,2.4,!0);const ne=Yt();me(-188.4,75.6,9),ne();for(const[_,W,$]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])me(_,W,$);const H0=Yt();me(-190,12,10),E0(-187.5,22,9),E0(-187,18,8.5),H0(),te(-193.2,20.6,5.7,3.6,!1);for(const[_,W,$]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])E0(_,W,$);const Z0=(_,W,$)=>{for(let N=0;N<34;N++){const tt=N/34,B=.15+tt*1.15,Y=new A0(g(a,.1,.14),g(a,.2,.25),g(a,.15,.19));M0(f,_,.04,W,-B,N*2.399+a()*.2,0,$*(1.05-tt*.45)*g(a,.9,1.1),Y)}I.push({x:_,z:W,r:.35*$+.2})},K0=(_,W,$=1)=>{for(let O=0;O<12;O++){const N=a()*6.3,tt=g(a,.1,.6);E(_,0,W,_+Math.sin(N)*Math.sin(tt)*.5*$,Math.cos(tt)*.5*$,W+Math.cos(N)*Math.sin(tt)*.5*$,.012*$,.01*$),M0(f,_+Math.sin(N)*Math.sin(tt)*.5*$,Math.cos(tt)*.5*$,W+Math.cos(N)*Math.sin(tt)*.5*$,-tt-.2,N,g(a,-.3,.3),g(a,.5,.75)*$,se(a,0))}for(let O=0;O<4;O++){const N=_+g(a,-.25,.25),tt=g(a,.85,1.1)*$,B=W+g(a,-.25,.25);E(_,0,W,N,tt,B,.009*$,.005*$),M0(d,N,tt,B,0,a()*6,1.4,.06,new A0(.8,.28,.03))}I.push({x:_,z:W,r:.4})},ze=Yt();me(-169.9,11.6,5.4),ze();const Ie=Yt();me(-169.7,28.4,4.3),Ie(),K0(-178.87,26.5,2.4),K0(-178.15,26.19,2.1);const Se=Yt();K0(-172.2,28.4),Se(),Z0(-178,28.1,.75);const ve=Yt();Z0(-183.1,12.5,.9),ve(),Z0(-169.4,12.2,.7);const je=(_,W,$,O,N,tt,B=0,Y=0)=>{const H=Math.hypot($-_,O-W),V=($-_)/H,ot=(O-W)/H,ct=new Vo(H-B,N-.08,tt-.1);if(Y>0){const K=ct.getAttribute("position");for(let st=0;st<K.count;st++)K.getX(st)<0&&K.setX(st,K.getX(st)+Y)}ct.rotateY(-Math.atan2(ot,V)),ct.translate((_+$-B*V)/2,(N-.08)/2,(W+O-B*ot)/2),p.push(ct);const J=Math.round(H*tt*260*P);for(let K=0;K<J;K++){const st=g(a,0,H-B),U=a();let Q=g(a,-.5,.5)*tt,lt=g(a,.05,N);U<.4?lt=N+g(a,-.04,.02):Q=(U<.7?-.5:.5)*tt+g(a,-.03,.03);const ht=st<Y?Wo([u.mats,u.cols]):void 0;M0(u,_+V*st-ot*Q,lt,W+ot*st+V*Q,g(a,-1.5,1.5),a()*6.3,g(a,-1,1),.07*g(a,.8,1.2),se(a,1)),ht==null||ht()}for(let K=.3;K<H-B;K+=.6)I.push({x:_+V*K,z:W+ot*K,r:tt*.5+.05})};for(const[_,W,$]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const O=_<=.2?Yt(!0):void 0,N=_===3.1?4.75-_:0;je(...vt(le,_,1.23),...vt(le,W,1.23),$,.59,0,N);for(let tt=_+.28;tt<W;tt+=.47){const[B,Y]=vt(le,tt,1.11),H=tt<_+N?Yt(!0):void 0;R(B,$-.1,Y,.24,95,0,h,.072,{col:()=>new A0(.36,.45,.84),frac:.24,sc:d,size:.043}),H==null||H()}O==null||O()}{const _=Kt(22862540),W=new Vo(2,2,2,27,9,6).toNonIndexed(),$=W.getAttribute("position");for(let dt=0;dt<$.count;dt++){const xt=$.getX(dt),pt=$.getY(dt),ut=$.getZ(dt),bt=ae.smoothstep(pt,.35,1),Wt=1-ae.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+Wt*(.093*ut*ut+.06*bt),Xt=ae.smoothstep(qt,2.02,3.1),Ot=1.29-.15*Wt+.044*Math.sin(qt*5+ut)+.024*Math.cos(13*qt-ut)-.047*ut*ut,Ut=ae.lerp(Ot,1.46,Xt),s0=pt===-1?-.01:.24+(Ut-.24)*(.5+.5*pt),W0=ae.clamp(.235+.2*qt,.425,.835),m0=1-ae.smoothstep(s0-W0,.03,.35),F0=1.284+ut*(.235-.042*bt-.046*Wt)+.013*Math.sin(9*qt+pt),$0=ae.lerp(F0,1.23+.245*ut,Xt),_0=ae.lerp($0,.984+.009*Math.sin(13*qt),m0*Math.max(0,-ut)),[O0,j0]=vt(le,qt,_0);$.setXYZ(dt,O0,s0,j0)}W.computeVertexNormals(),p.push(W);const O=new ft,N=new ft,tt=new ft,B=new ft,Y=new ft,H=new ft,V=new ft,ot=new go,ct=new ft,J=new ft,K=Kt(25402286),st=Kt(22862541),U=new gs(O,N,tt);for(let dt=0;dt<$.count;dt+=3){O.fromBufferAttribute($,dt),N.fromBufferAttribute($,dt+1),tt.fromBufferAttribute($,dt+2),U.getNormal(B);const xt=-B.x*le.cx-B.z*le.cz,pt=-B.x*le.ax-B.z*le.az,ut=Math.max(.08,xt,pt*1.52,B.y*.55),bt=Math.floor(685*Math.sqrt(P)*U.getArea()*ut+_());for(let Wt=0;Wt<bt;Wt++){V.lerpVectors(O,N,_()).lerp(tt,1-Math.sqrt(_()));const[qt,Xt]=V0(le,V.x,V.z);if(V.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;H.set(0,1,0),Math.abs(B.y)>.94&&H.set(1,0,0),H.cross(B).normalize().applyAxisAngle(B,K()*Math.PI);const Ot=ae.smoothstep(V.y,.58,1.37),Ut=ae.smoothstep(qt,2.16,3.1),s0=ae.smoothstep(qt,.31,2.95)*(.36+.64*Ot),W0=se(K,K()<.26+.55*s0?2:1).multiplyScalar((g(K,.86,1.51)+.28*Ot)*(1+.19*s0));W0.r*=1+.28*Ot+.21*s0,W0.b*=1-.14*Ot-.17*s0;for(const m0 of[-1,1]){Y.copy(H).multiplyScalar(m0).addScaledVector(B,g(K,.27,.83)),Y.y+=g(K,-.21,.16)+.25*Ot,Y.normalize(),ct.crossVectors(Y,B).normalize().applyAxisAngle(Y,g(K,-.62,.62)),ot.makeBasis(ct,Y,J.crossVectors(ct,Y));const F0=.89*(Xt-.921);ot.scale(J.setScalar(Math.min(F0,g(K,.049-.01*Ut,.09-.025*Ut)))).setPosition(V),u.add(ot,W0.clone().multiplyScalar(g(K,.79,1.18)))}if(V.y>1.01&&Xt<1.26&&st()<.031){const m0=new A0(.35,.48,.91).multiplyScalar(g(st,.81,1.13));for(let F0=0;F0<4;F0++)M0(d,V.x,V.y,V.z,st()*6,F0*2.4,st()*6,g(st,.024,.043),m0)}}}const Q=new Vo(2,2,2,20,9,5).toNonIndexed(),lt=Q.getAttribute("position");for(let dt=0;dt<lt.count;dt++){const xt=lt.getX(dt),pt=lt.getY(dt),ut=lt.getZ(dt),bt=4.033+.941*xt,Wt=ae.smoothstep(bt,3.1,3.44),qt=ae.smoothstep(bt,3.77,4.38),Xt=qt*Math.sin(Math.PI*ae.clamp((bt-3.77)/1.31,0,1)),Ot=ut*ut*ae.smoothstep(pt,.48,1),s0=.588+(1.46+Wt*(.029+.019*Math.sin(bt*9+ut)-.043*Ot)+Xt*(.21-.109*Ot+.016*Math.cos(21*bt))-.588)*(.5+.5*pt),W0=ae.smoothstep(s0,.845,1.22),F0=1.23+(.245+Wt*(.009*Math.sin(bt*11+pt)-.046*Ot)+Xt*(.02-.08*pt*pt))*ut+Wt*(.042-.018*qt)*(1-W0),[$0,_0]=vt(le,bt,F0);lt.setXYZ(dt,$0,s0,_0)}Q.computeVertexNormals(),p.push(Q);const ht=Kt(22862544),gt=Kt(22862555);for(let dt=0;dt<lt.count;dt+=3){U.setFromAttributeAndIndices(lt,dt,dt+1,dt+2),U.getNormal(B);const xt=-B.x*le.cx-B.z*le.cz,pt=Math.max(0,xt,B.y*.36),ut=Math.floor(1990*Math.sqrt(P)*U.getArea()*pt+ht());for(let bt=0;bt<ut;bt++){V.lerpVectors(O,N,ht()).lerp(tt,1-Math.sqrt(ht()));const[Wt,qt]=V0(le,V.x,V.z);if(V.y<.865)continue;const Xt=ae.smoothstep(Wt,3.82,4.49),Ot=g(ht,.042,.067)+Xt*g(ht,.009,.032),Ut=Math.min(Ot,.88*(5.02-Wt),.88*(qt-.922));if(Ut<.029)continue;H.set(0,1,0),Math.abs(B.y)>.94&&H.set(1,0,0),H.cross(B).normalize().applyAxisAngle(B,ht()*6.28),Y.copy(H).addScaledVector(B,g(ht,.36,1.12)),Y.y+=g(ht,-.17,.56),Y.normalize(),ct.crossVectors(Y,B).normalize().applyAxisAngle(Y,g(ht,-.58,.58)),ot.makeBasis(ct,Y,J.crossVectors(ct,Y)),ot.scale(J.setScalar(Ut)).setPosition(V);const s0=ae.smoothstep(V.y,.86,1.45),W0=ae.smoothstep(Wt+.055*Math.sin(18*V.y),4.13,4.97),m0=se(ht,ht()<.81-.19*Xt?2:0);m0.r*=1.31+.19*s0-.09*Xt,m0.b*=.78-.09*s0+.12*Xt,m0.multiplyScalar((g(ht,.94,1.82)+s0*.42)*(.8+.2*s0)*(1-.35*W0)),u.add(ot,m0),xt>.55&&gt()<Xt*(.13+.32*W0)*s0&&(Y.applyAxisAngle(B,g(gt,1.45,3.17)),ct.crossVectors(Y,B).normalize(),ot.makeBasis(ct,Y,J.crossVectors(ct,Y)),ot.scale(J.setScalar(Ut*g(gt,.72,.98))).setPosition(V),u.add(ot,m0.multiplyScalar(g(gt,1.15,1.45))))}}}const Ge=Kt(31702363),Ye=new cs(new Fo,t.leaves),Oe=(_,W,$,O)=>{const N=Math.sin(17*_.x+11*_.y-6*_.z)*Math.cos(9*_.z+13*_.y),tt=ae.smoothstep(.54*$-.46*N,.31,.91),B=O?new A0(.083,.117,.068):new A0(.068,.093,.045);return W?B.lerp(O?new A0(.222,.272,.108):new A0(.184,.213,.076),.49+.34*$+.15*N):(B.lerp(O?new A0(.135,.147,.071):new A0(.099,.102,.048),tt),$<.17&&B.multiplyScalar(.66)),B.multiplyScalar(.61+.74*$+.15*N)};{const _=Ye.geo,W=[[0,0,0],[.162,.21,-.024],[.235,.416,-.045],[.135,.708,-.014],[.038,1,-.226],[-.127,.69,-.172],[-.234,.4,-.097],[-.15,.183,-.035],[0,.39,.116]];_.setAttribute("position",new Ze(W.flat(),3)),_.setAttribute("uv",new Ze(W.flatMap(([U,Q])=>[.5+2*U,Q]),2)),_.setIndex(Array.from({length:8},(U,Q)=>[8,Q,(Q+1)%8]).flat()),_.computeVertexNormals();const $=Yt();je(...vt(T0,-.3,-1.6),...vt(T0,-3.7,-1.6),.74,.68),$();const[O,N]=vt(T0,-.44,-1.79);I.push({x:O,z:N,r:.31});const tt=u.mats.length;je(...vt(T0,-.3,1.6),...vt(T0,-3.7,1.6),1.1,.68),(ni=p.pop())==null||ni.dispose();const B=new Vo(2,2,2,32,7,8).toNonIndexed(),Y=B.getAttribute("position");for(let U=0;U<Y.count;U++){const Q=Y.getX(U),lt=Y.getY(U),ht=Y.getZ(U),gt=.5+.5*lt,dt=ae.smoothstep(Q,.76,1),pt=(.292+.08*ae.smoothstep(gt,.03,.21)+.021*Math.sin(31*Q+7*ht-6*lt)*Math.cos(15*lt+9*ht))*(1-.19*gt**7),ut=(.375-.156*ae.smoothstep(gt,.07,.27))*(1-Q)/2+1.8*(1+Q)+dt*pt*Math.sqrt(Math.max(0,1-ht*ht)),bt=1.84-.047*ut-.074*ht*ht+.042*Math.sin(5*ut+ht)-.038*dt,Wt=.572+.043*Math.cos(6*ut+2*ht)+.066*dt+.02*Math.sin(17*ut+3*ht),qt=ae.lerp(Wt,bt,gt),[Xt,Ot]=vt(T0,-ut,1.775-ht*pt+.008*Math.sin(11*ut+lt));Y.setXYZ(U,Xt,qt,Ot)}B.computeVertexNormals(),p.push(B);const H=new gs,V=new ft,ot=new ft,ct=new ft,J=new ft,K=new ft(0,1,0);let st=tt;for(let U=0;U<Y.count;U+=3){if(H.a.fromBufferAttribute(Y,U),H.b.fromBufferAttribute(Y,U+1),H.c.fromBufferAttribute(Y,U+2),H.getNormal(V),V.y<-.6)continue;const Q=-(V.x*T0.cx+V.z*T0.cz),lt=-(V.x*T0.ax+V.z*T0.az),ht=Math.max(.28,Q,lt,V.y*.73),gt=Math.floor(1080*Math.sqrt(P)*ht*H.getArea()+Ge());for(let dt=0;dt<gt;dt++){if(ot.lerpVectors(H.a,H.b,Ge()).lerp(H.c,1-Math.sqrt(Ge())),ot.y<.542)continue;const[xt,pt]=V0(T0,ot.x,ot.z);if(xt>-.32)continue;const ut=Math.sin(12*xt+7*pt-9*ot.y)*Math.cos(14*ot.y+7*xt)+.46*Math.sin(25*xt+18*pt+13*ot.y),bt=Ge()<.145+.095*ut;J.copy(Math.abs(V.y)>.95?new ft(1,0,0):K).cross(V).normalize().applyAxisAngle(V,ut*2.1+g(Ge,-1.46,1.46)),ct.copy(J).addScaledVector(V,g(Ge,.45,1.35)),ct.y+=bt?.68:g(Ge,-.89,.07),ct.normalize(),J.crossVectors(ct,V).normalize().applyAxisAngle(ct,g(Ge,-.58,.58));const Wt=Math.min(.14,pt-1.26,2.32-pt),qt=Math.min(bt?g(Ge,.029,.06):g(Ge,.041,.098),Math.max(0,Wt)/1.1,(ot.y-.508)/1.1),Xt=new go().makeBasis(J,ct,J.clone().cross(ct)).scale(new ft(qt*g(Ge,.87,1.29),qt,qt*g(Ge,.75,1.33))).setPosition(ot),Ot=Oe(ot,bt,Ge(),!1),Ut=ae.smoothstep(pt,1.66,2.04)*(1-Math.max(0,V.y));Ot.multiplyScalar((.86+.27*ut+.19*(ot.y-1))*(1-.33*Ut)),st<u.mats.length?(u.mats[st]=Xt,u.cols[st++]=Ot):Ye.add(Xt,Ot)}}}const Fe=De.x1-2.2;je(De.x0+.6,De.z1-.55,Fe,De.z1-.55,.85,.7,Fe- -175.3);const we=Yt();je(De.x0+.5,De.z0+.8,De.x0+.5,De.z1-2.6,.95,.7),we();const Le=Yt();je(De.x0+1.2,De.z0+.5,De.x1-3,De.z0+.5,.8,.6),Le();const mo=(_,W,$)=>{const{point:O,rise:N,dx:tt,dz:B}=rn[_],{inset:Y,depth:H=.7,height:V=.9}=K1,ot=$-W,ct=2.31*_,J=gt=>{const dt=gt+ct;return V+.047*Math.sin(4.1*dt)+.039*Math.sin(7.6*dt+ct)+.024*Math.sin(15.1*dt)+(_>=4?.047:0)},K=(gt,dt)=>H*.41+Math.sin(Math.PI*dt)*(.072+.044*Math.sin(5.1*gt+ct)+.021*Math.cos(12*gt+3*dt))-.072*dt**6,st=new Vo(ot,1,1,Math.ceil(ot/.14),5,4),U=st.getAttribute("position");for(let gt=0;gt<U.count;gt++){const dt=U.getX(gt)+ot/2+W,xt=U.getY(gt)+.5,pt=U.getZ(gt)*2,ut=pt>0?K(dt,xt):H*.41-.039*xt**5;U.setY(gt,xt*(J(dt)-.044-.072*pt**4)),U.setZ(gt,pt*ut)}st.computeVertexNormals(),st.rotateY(-Math.atan2(B,tt));const[Q,lt]=O((W+$)/2,Y);p.push(st.translate(Q,N,lt));const ht=Kt(2206e3+_);for(let gt=0;gt<ot*650*P;gt++){const dt=g(ht,W,$),xt=ht(),pt=xt<.32,ut=pt?1:g(ht,.14,.98),bt=pt?g(ht,-1,1):xt<.86?1:-1,Wt=bt*(bt>0?K(dt,ut):H*.41-.039*ut**5),[qt,Xt]=O(dt,Y-Wt-g(ht,-.012,.049)),Ot=ut*(J(dt)-.072*bt**4)+g(ht,-.032,.021),Ut=.5+.3*Math.sin(3.8*dt+ct)+.2*Math.sin(10.9*dt+ct),s0=se(ht,ht()<.13+.52*Ut?2:1);s0.r*=1.23+.32*Ut,s0.g*=.68+.21*Ut,s0.multiplyScalar((.54+.68*ut)*(.68+.69*Ut)),M0(u,qt,N+Ot,Xt,ht()*6,gt*2.4,ht()*6,g(ht,.064,.11),s0)}};for(const[_,W]of[[ih,N2],[K1,rn]]){const $=W===rn,O=Kt($?22062204:22052204),{inset:N,depth:tt=.7,height:B=.9}=_;for(const Y of _.edges){const{solid:H,len:V,dx:ot,dz:ct,rise:J,point:K}=W[Y];for(const[st,U]of H){const Q=st+($&&Y===4?.48:st>0?.12:Y===0?.15:-.08),lt=U-($?Y===2?.48:Y===8?.84:-.08:U<V||Y===1?.12:Y===6?.15:-.08);if($){mo(Y,Q,lt);continue}const[ht,gt]=K((Q+lt)/2,N),dt=new Vo(lt-Q,B-.075,tt-.12);dt.rotateY(-Math.atan2(ct,ot)),p.push(dt.translate(ht,J+(B-.075)/2,gt));for(let xt=0;xt<(lt-Q)*650*P;xt++){const pt=g(O,Q,lt),ut=O(),bt=B+.025*Math.sin(pt*6)+.013*Math.sin(pt*11),Wt=ut<.38?bt+g(O,-.036,.02):g(O,.09,bt),qt=ut<.38?g(O,-.5,.5):ut<.82?-.46:.46,[Xt,Ot]=K(pt,N+tt*qt+g(O,-.025,.025)),Ut=se(O,O()<.22?2:1).multiplyScalar(.64+.52*Wt);M0(u,Xt,J+Wt,Ot,O()*6,xt*2.4,O()*6,g(O,.052,.092),Ut)}}}}{const _=(pt,ut,bt)=>{const[Wt,qt]=vt(T0,pt,ut);return new ft(Wt,bt,qt)},W=(pt,ut,bt)=>{const Wt=new Mn(pt),qt=6*(pt.length-1),Xt=[],Ot=[],Ut=[],s0=(ut[0]+ut[ut.length-1])*.5;for(let $0=0;$0<=qt;$0++){const _0=Wt.getPoint($0/qt),O0=Math.min(pt.length-2,Math.floor($0/6)),j0=ae.lerp(ut[O0],ut[O0+1],$0/6-O0);for(let L0=0;L0<bt;L0++){const U0=L0*2*Math.PI/bt,fe=.047*Math.sin(5*U0+$0*.113)+.034*Math.cos(9*U0-$0*.12),Ee=Math.max(0,Math.sin(2.44*$0+2*U0))**3,re=j0*(1+fe+.064*Ee-.018);if(Ut.push(-2+s0*Math.cos(U0),s0*Math.sin(U0)),Xt.push(_0.x+re*Math.cos(U0),_0.y+($0===0||$0===qt?0:.008*Math.sin(3*U0+$0)),_0.z+re*Math.sin(U0)),$0===qt)continue;const pe=$0*bt+L0,he=$0*bt+(L0+1)%bt;Ot.push(pe,pe+bt,he,he,pe+bt,he+bt)}}const W0=qt*bt,m0=W0+bt;Xt.push(...pt[0].toArray(),...pt[pt.length-1].toArray());for(let $0=0;$0<bt;$0++){const _0=($0+1)%bt;Ot.push(m0,$0,_0,m0+1,W0+_0,W0+$0)}const F0=new Fo;F0.setAttribute("position",new Ze(Xt,3)),Ut.push(-2,0,-2,0),F0.setAttribute("uv",new Ze(Ut,2)),F0.setIndex(Ot),F0.computeVertexNormals(),M.push(F0)},$=_(-6.022,1.554,2.236),O=_(-5.93,1.078,2.84),N=_(-5.75,.55,3.5),tt=_(-5.88,.046,4.39),B=_(-5.49,1.26,3.946);W([_(-7.567,1.724,-.051),_(-7.28,1.66,.6),_(-6.78,1.619,1.25),_(-6.36,1.58,1.75),$,O,N],[.202,.177,.161,.146,.142,.123,.109],20),W([O,_(-5.993,.71,3.491),tt],[.086,.072,.054],12),W([$,_(-5.711,1.624,2.903),_(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const Y=_(-7.55,1.96,1.67),H=_(-7.37,2.73,3.28),V=_(-7.95,2.06,4.07),ot=_(-7.97,1.13,3.37),ct=_(-7.82,1.97,1.56),J=_(-7.88,2.49,2.997);W([_(-7.57,1.84,-.046),_(-7.52,1.89,.71),Y,_(-7.53,2.35,2.49),H],[.156,.126,.109,.093,.074],16),W([Y,_(-7.72,2.02,2.72),V],[.088,.074,.053],12),W([_(-7.64,1.72,-.03),_(-7.79,1.61,1.03),_(-7.86,1.53,2.13),ot],[.131,.102,.081,.067],14),W([_(-7.59,1.75,.17),_(-7.77,1.84,.73),ct,_(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),W([_(-7.56,1.83,.36),_(-7.46,1.74,.92),_(-7.42,1.77,1.49)],[.132,.102,.087],10),W([_(-7.13,1.65,.791),_(-6.995,1.74,1.018),_(-6.956,1.799,1.294)],[.125,.097,.082],10),W([Y,_(-7.749,2.224,2.215),J],[.097,.085,.057],12);const K=[],st=[],U=[],Q=[.018,.039,.043,.034,.021,6e-4],lt=Q.length-1;for(let pt=0;pt<=lt;pt++){const ut=pt/lt,bt=ut*1.06,Wt=Q[pt],qt=Math.sin(bt)/1.06,Xt=(1-Math.cos(bt))/1.06;for(const Ot of[-1,0,1]){const Ut=Wt*(.46*Math.abs(Ot)+Ot*.29*ut);K.push(Ot*Wt,qt+Ut*Math.sin(bt),Xt-Ut*Math.cos(bt)),st.push(.5+Ot*.5,ut)}if(pt!==lt)for(let Ot=0;Ot<2;Ot++){const Ut=pt*3+Ot;U.push(Ut,Ut+1,Ut+4,Ut,Ut+4,Ut+3)}}const ht=new Fo;ht.setAttribute("position",new Ze(K,3)),ht.setAttribute("uv",new Ze(st,2)),ht.setIndex(U),ht.computeVertexNormals();const gt=new cs(ht,t.fronds),dt=Kt(31702974),xt=(pt,ut,bt,Wt)=>{const qt=dt()*6.28;bt=Math.ceil(bt*(1.22+.26*P));for(let Xt=0;Xt<bt;Xt++){const Ot=Xt/(bt-1),Ut=ae.smoothstep(Ot,.45,.83),s0=qt+Xt*2.39996+g(dt,-.095,.095),W0=g(dt,-.19,.19)+.079+1.96*Ot+.63*Ut,m0=.18+.82*ae.smoothstep(Ot,.06,.54)-.43*Ut,F0=Math.min(1,Wt*1.18)*g(dt,.74,1.16),_0=Ot>.94&&dt()<.17?new A0(.092,.061,.034):new A0(.14,.205,.053).lerp(new A0(.018,.029,.021),Ut);_0.multiplyScalar(g(dt,.57,1.55)*(1-.28*Ot));const O0=.022*F0;As.lerpVectors(pt,ut,.18*Ot*Ot*F0/pt.distanceTo(ut)),As.x+=Math.sin(s0)*O0,As.z+=Math.cos(s0)*O0;let j0=Wt*g(dt,.83,1.12)*(1-.25*(1-Ot)**5+.28*Ut);if(Ws.set(W0,s0,g(dt,-.28,.28),"YXZ"),dn.setFromEuler(Ws),pt!==ct&&As.y-j0<2.09&&Ut>.35){const L0=new ft;for(let U0=0;U0<=lt;U0++){L0.fromArray(K,U0*9+3).multiply(Ks.set(F0,j0,j0*m0)).applyQuaternion(dn).add(As);const[fe,Ee]=V0(T0,L0.x,L0.z);if(fe>-6.64-.75*Math.max(0,Ee-2.4)||fe<-8.58||Ee<2.05||Ee>3.23){j0=As.y-2.09;break}}}Fs.compose(As,dn,Ks.set(F0,j0,j0*m0)),gt.add(Fs,_0)}};xt(N,O,159,1.16),xt(tt,_(-5.993,.71,3.491),154,1.19),xt(B,_(-5.638,1.463,3.268),131,1.06),xt(H,_(-7.53,2.35,2.49),165,1.17),xt(V,_(-7.72,2.02,2.72),148,1.19),xt(ot,_(-7.86,1.53,2.13),146,1.079),xt(J,_(-7.749,2.224,2.215),104,.846),xt(ct,_(-7.77,1.84,.73),30,.46),c.add(gt.build("elena-gate-yucca"))}{const _=20*Math.PI/180,W=Math.cos(_),$=Math.sin(_),O=Math.round(9e3*P);for(let N=0;N<O;N++){const tt=g(a,De.x0+.9,De.x1-.3),B=g(a,De.z0+.9,De.z1-1);if(vc(tt,B))continue;const Y=new A0(g(a,.05,.1),g(a,.12,.2),g(a,.025,.045)),H=g(a,-.35,.35),V=a()*6.3,ot=g(a,-.3,.3),ct=g(a,.06,.11),J=tt+169.65,K=B-18.1;if(Math.abs(W*J-$*K)<.59+.06&&Math.abs($*J+W*K)<.42+.06)continue;const st=ae.smoothstep(Math.hypot(tt+169,B-20),1.6,3.4),[U,Q]=V0(T0,tt,B),lt=ae.smoothstep(Math.max(U+6.4,-U-10.7,Q-15.9,1.7-Q),0,1.7);M0(r,tt,0,B,H,V,ot,ct*Math.min(.36+.64*st,.13+.87*lt),Y)}}for(const _ of ii.trees.slice(1)){const[W,$]=_.point;E(W,0,$,W,_.trunk+.54,$,.065,.04),R(W,_.trunk+_.crownHeight/2,$,_.crown/2,960,1,h,.076),I.push({x:W,z:$,r:.15})}for(const _ of mn.cypresses)E0(_.at[0],_.at[1],_.height);for(const _ of Rn.planters){const W=_.id===mn.lamp.bed?Yt(!0):void 0,$=(_.o[0]+_.o[1])/2;je(...vt(Mo,_.s[0],$),...vt(Mo,_.s[1],$),_.planting.height,.34);for(let O=_.s[0]+.2;O<_.s[1];O+=.37){const[N,tt]=vt(Mo,O,$),B=_.id==="elena-south-east-bed-mouth"&&O<1.8,Y=g(e0,1.14,1.38);R(N,B?Y-.075:Y,tt,B?.159:.245,126,0,h,.068,{col:()=>new A0(.85,.15,.025),frac:.12,sc:d,size:.044})}W==null||W()}{const _=Kt(23302358),W=Kt(23302367),$=new Vo(2,2,2,32,10,4).toNonIndexed(),O=$.getAttribute("position");for(let bt=0;bt<O.count;bt++){const Wt=O.getX(bt),qt=O.getY(bt),Xt=O.getZ(bt),Ot=1-ae.smoothstep(Wt,-1,-.72),Ut=ae.smoothstep(qt,.38,1),s0=3.51+1.64*Wt+Ot*.07*Xt*Xt-.035*(1-Ot)*Ut,m0=.097+(1.28-.94*Ot+.042*Math.cos(6*s0+Xt)+.026*Math.sin(15*s0)-.042*Xt*Xt-.097)*(.5+.5*qt),F0=ae.smoothstep(m0,.16,.39),$0=.012*Math.sin(11*s0+5*qt),_0=-1.125+.072*Xt+F0*(.041-.014*Ut+$0+Xt*(.047-.021*Ut-.021*Ot)),[O0,j0]=vt(Mo,s0,_0);O.setXYZ(bt,O0,m0,j0)}$.computeVertexNormals(),p.push($);const N=new gs,tt=new ft,B=new ft;for(let bt=0;bt<O.count;bt+=3){N.setFromAttributeAndIndices(O,bt,bt+1,bt+2),N.getNormal(tt);const Wt=tt.x*Mo.cx+tt.z*Mo.cz,qt=Math.max(Wt,Math.abs(tt.x*Mo.ax+tt.z*Mo.az),tt.y,0),Xt=Math.floor(N.getArea()*qt*2130*Math.sqrt(P)+_());for(let Ot=0;Ot<Xt;Ot++){B.lerpVectors(N.a,N.b,_()).lerp(N.c,1-Math.sqrt(_()));const[,Ut]=V0(Mo,B.x,B.z),s0=Math.min(g(_,.052,.085),.87*(Ut+1.222),.87*(B.y-.153));if(s0<.036)continue;const W0=se(_,_()<.24?2:0).multiplyScalar(g(_,.86,1.53)+.32*B.y);if(M0(u,B.x,B.y,B.z,g(_,.34,2.57),_()*6.28,_()*6.28,s0,W0),B.y>1.13&&Wt>.2&&W()<.012)for(let m0=0;m0<4;m0++)M0(d,B.x,B.y,B.z,W()*6,m0*2.4,W()*6,.036,new A0(.87,.081,.018))}}const Y=Kt(23302196),H=mn.lamp,V=f.geo.getAttribute("position");for(const[bt,Wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Xt=0;Xt<46;Xt++){const[Ot,Ut]=vt(Mo,bt+g(Y,-.036,.036),Wt+g(Y,-.018,.018)),s0=g(Y,.54,1.18)*qt;Ws.set(-g(Y,.16,1.08),2.4*Xt,g(Y,-.3,.3),"YXZ"),Fs.compose(As.set(Ot,.104,Ut),dn.setFromEuler(Ws),Ks.setScalar(s0));let W0=!0;for(let m0=0;m0<V.count;m0++){B.fromBufferAttribute(V,m0).applyMatrix4(Fs);const[F0,$0]=V0(Mo,B.x,B.z),_0=.094*s0*Math.abs(V.getY(m0));if($0-_0<-1.239||$0+_0>-.856||Math.hypot(F0-H.s,$0-H.o)<.096+_0||B.y-_0<.168&&(F0-_0<.982||$0-_0<-1.218||$0+_0>-1.032)){W0=!1;break}}W0&&f.add(Fs,se(Y,2).multiplyScalar(g(Y,.71,1.85)))}const ot=Kt(2265067);for(let bt=0;bt<24;bt++){const[Wt,qt]=vt(Mo,1.143+g(ot,-.012,.012),-1.541+g(ot,-.012,.012)),Xt=g(ot,.19,1.03);M0(f,Wt,-.001,qt,-Xt,.55+g(ot,-.23,.305),g(ot,-.09,.09),g(ot,.073,.114)+.033*Xt,se(ot,2).multiplyScalar(g(ot,.82,1.68)))}const ct=(bt,Wt,qt)=>{const[Xt,Ot]=vt(Mo,bt,Wt);return new ft(Xt,qt,Ot)},J=Kt(22872330),K=new ft,st=(bt,Wt,qt,Xt)=>E(bt.x,bt.y,bt.z,Wt.x,Wt.y,Wt.z,qt,Xt),U=[1.848,-1.073,1.288];let Q=ct(1.88,-1.146,.096);for(const[bt,Wt,qt,Xt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...U,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Ot=ct(bt,Wt,qt);st(Q,Ot,.015,.011),Q=Ot;for(let Ut=0;Ut<4;Ut++){const s0=bt-Xt*(1-.45*Ut),W0=Ut===0?-.963:g(J,-1.09,-.976),m0=ct(s0,W0,qt+g(J,-.075,.156));st(Ot,m0,.007,.003);for(let F0=0;F0<Math.round(48*P);F0++)K.lerpVectors(Ot,m0,J()),M0(h,K.x,K.y,K.z,J()*3,2.4*F0,J()*6,g(J,.038,.081),se(J).multiplyScalar(g(J,.92,1.64)));if(Ut===0&&(qt<.4||qt>1.2))for(let F0=0;F0<9;F0++)K.lerpVectors(Ot,m0,g(J,.7,1)),M0(d,K.x,K.y,K.z,2.4*F0,J()*6,J()*6,g(J,.023,.043),new A0(.92,g(J,.035,.14),.012))}}const lt=Kt(22872358),ht=(bt,Wt,qt,Xt=1)=>{const Ot=new ft,Ut=new ft,s0=new ft,W0=new ft,m0=new ft,F0=new go;let $0=lt()*Math.PI;for(const[_0,O0,j0]of Wt){const L0=ct(_0,O0,j0);st(bt,L0,qt,.76*qt),qt*=.76,Ot.subVectors(L0,bt).normalize();const U0=.011/(P*bt.distanceTo(L0));for(let fe=U0*lt();fe<1;fe+=U0*g(lt,.49,1.69)){K.lerpVectors(bt,L0,fe),$0+=g(lt,.88,2.18),Ut.set(0,1,0),Math.abs(Ot.y)>.93&&Ut.set(1,0,0),Ut.cross(Ot).normalize().applyAxisAngle(Ot,$0);const Ee=Xt*g(lt,.039,.067)*(.83+Math.min(.25,55*qt));for(const re of[-1,1]){s0.copy(Ut).multiplyScalar(re).applyAxisAngle(Ot,g(lt,-.35,.35)),s0.addScaledVector(Ot,g(lt,.16,.85)),s0.y+=g(lt,-.24,.42),s0.normalize(),W0.crossVectors(s0,Ot).normalize().applyAxisAngle(s0,g(lt,-.89,.89)),F0.makeBasis(W0,s0,m0.crossVectors(W0,s0)),F0.scale(m0.setScalar(Ee*g(lt,.72,1.07))).setPosition(K);const pe=se(lt,lt()<.3?2:0).multiplyScalar(g(lt,.79,1.53));h.add(F0,pe)}}bt=L0}return bt},gt=ht(ct(...U),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),dt=ht(gt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=ht(gt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ht(dt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ht(dt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const pt=ht(ct(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ut=ht(pt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ht(pt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ht(pt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ht(ut,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ht(ut,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ht(ut,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ht(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ht(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const _ of Sc){const[W,$,O,N]=_;for(let tt=0;tt<3800*P;tt++){const B=a(),Y=a(),H=U=>(1-Y)*(W[U]+($[U]-W[U])*B)+Y*(N[U]+(O[U]-N[U])*B),V=H(0),ot=H(1),ct=g(a,-.38,.38),J=a()*6.28,K=g(a,.035,.076),st=se(a,2);Math.hypot(V+154.68,ot-61.42)<.445||M0(r,V,.098,ot,ct,J,0,K,st)}}{const _=Kt(23422539);for(let W=0;W<3;W++){const $=W*2.4;for(let O=0;O<5;O++){const N=$+g(_,-.35,.39),tt=.094+.016*O+g(_,-.007,.007),B=new Gs(1,0);B.scale(g(_,.013,.027),g(_,.007,.014),g(_,.021,.043)),B.rotateY(N+g(_,-.82,.82)),B.translate(N0+tt*Math.sin(N),.095,f0+tt*Math.cos(N)),w.push(B)}}for(let W=0;W<37;W++){const $=_()*Math.PI*2,O=g(_,.137,.257),N=N0+O*Math.sin($),tt=f0+O*Math.cos($),B=_()<.39,Y=Math.floor(g(_,3,8));for(let H=0;H<Y;H++){const V=B?new A0(.29,.19,.058):se(_,2),ot=g(_,.022,.047);Ws.set(g(_,.43,1.26),$+H*2.4,g(_,-.21,.21),"YXZ"),As.set(N+g(_,-.009,.009),.097,tt+g(_,-.009,.009)),Ks.set(ot*g(_,1.55,2.65),ot,ot),r.add(Fs.compose(As,dn.setFromEuler(Ws),Ks),V.multiplyScalar(g(_,.61,1.32)))}}}for(const _ of[-1,1]){const[W,$]=vt(ho,-1.55,_*1.34);for(let tt=0;tt<24;tt++)M0(v,W,We+.08,$,-g(e0,.14,.83),tt*2.4,0,g(e0,.65,1.42),se(e0,0));const[O,N]=vt(ho,us-1.65,_*.83);S.obox(O,N,1,0,.013,.013,2.82,3.46),R(O,2.78,N,.36,325,1,h,.075);for(let tt=0;tt<6;tt++){const B=tt*2.39;for(let Y=0;Y<11;Y++)M0(h,O+Math.cos(B)*.22,2.73-Y*.05,N+Math.sin(B)*.22,2.1,B+Y,0,.135,se(e0,0))}}me(-122.57,81.95,7.1),te(-138.07,82.45,4.3,2.2,!0),te(-142.07,86.45,5.7,3.4,!1),te(-139.07,98.45,5.5,2.6,!1);for(const[_,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])K0(_,W,2.6);je(-138.64,90.42,-134.84,98.71,1.44,.8);for(let _=0;_<32;_++){const W=_/32,$=-138.39+W*3.68,O=90.36+W*8.22;R($,g(e0,1.27,1.48),O,g(e0,.21,.32),90,1,h,.085,{col:()=>new A0(.71,.024,.04),frac:.085,sc:d,size:.057})}je(-134.96,98.59,-136.61,99.59,1.42,.66);for(let _=0;_<9;_++)R(-134.95-_*.2,1.37,98.66+_*.12,.235,80,1,h,.08,{col:()=>new A0(.71,.024,.04),frac:.09,sc:d,size:.055});je(-135.95,83.3,-125,82.1,1.15,.65),je(-124.9,82.1,-118.3,83.5,1.14,.69),je(-118.2,86.22,-117.1,93.57,1.04,.85),je(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[_,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])K0(_,W,2.38);te(-112.4,84.9,5.7,3.3,!1),me(-111.8,89.3,8.7),E0(-115.2,86.8,5.4);const oo=Kt(23612202);for(const _ of[-1,1]){const W=(B,Y,H)=>{const[V,ot]=vt(x0,Eo.a0+B,_*Y);return[V,B0+H,ot]},$=W(.58,1.18,0),O=W(.26,1.09,1.19),N=W(.205,.99,2.28);E(...$,...O,.031,.019),E(...O,...N,.019,.013);const tt=_>0?6:3;for(let B=0;B<tt;B++){const Y=.24+.77*B/(tt-1),H=_>0&&(B===2||B===4||B===5),V=W(.095,Y+.08,2.47+oo()*.055),ot=W(-.21,Y,H?2.74+oo()*.26:2.45+oo()*.12);E(...N,...V,.01,.007),E(...V,...ot,.007,.004);const ct=W(-.25,Y-.08,ot[1]-B0-.16);E(...ot,...ct,.004,.002);for(const[J,K]of[[V,ot],[ot,ct]])for(let st=0;st<29*P;st++){const U=oo(),Q=J[0]+U*(K[0]-J[0]),lt=J[1]+U*(K[1]-J[1]),ht=J[2]+U*(K[2]-J[2]);M0(h,Q,lt,ht,oo()*3,st*2.4,oo()*6,g(oo,.064,.125),se(oo,1).multiplyScalar(g(oo,.78,1.68))),H&&st%4===0&&M0(m,Q,lt,ht,oo()*6,oo()*6,oo()*6,.078,rs(oo))}}}const Qe=Kt(2361),ns=(_,W,$=.065)=>{const[O,N]=vt(x0,Eo.a1-$,_);return[O,B0+W,N]},as=ns(-.74,.65),Za=ns(-.49,1.06);E(...ns(-1.09,0,.2),...as,.026,.018),E(...as,...Za,.018,.012);for(const _ of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=ns(_*.78-.13,g(Qe,1.43,1.89)),$=ns(_,g(Qe,1.94,2.24),.1);E(...Za,...W,.008,.005),E(...W,...$,.005,.002);for(let O=0;O<42*P;O++){const N=Qe(),tt=W[0]+N*($[0]-W[0]),B=W[1]+N*($[1]-W[1]),Y=W[2]+N*($[2]-W[2]);M0(h,tt,B,Y,Qe()*3,O*2.4,Qe()*6,g(Qe,.055,.098),se(Qe,1))}}const Ys=(_,W,$,O,N,tt,B)=>{const Y=W<0||_<0,H=Y?.138:.385,V=Kt(B),ot=new Gs(1,3),ct=ot.getAttribute("position"),J=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),Y?.47:.86),K=H+N*.42;for(let Q=0;Q<ct.count;Q++){const lt=ct.getX(Q),ht=ct.getY(Q),gt=ct.getZ(Q),dt=Math.sin(8*lt+4*ht+12*gt+B),xt=W+O*J(gt),[pt,ut]=vt(h0,-_+$*J(lt)+.0101*xt,xt);ct.setXYZ(Q,pt,K+N*J(ht)*(.58+.045*dt),ut)}ot.computeVertexNormals(),p.push(ot);const st=new ft,U=new ft;for(let Q=0;Q<tt*P;Q++){const lt=3*Math.floor(V()*ct.count/3);if(st.fromBufferAttribute(ct,lt).lerp(U.fromBufferAttribute(ct,lt+1),V()),st.lerp(U.fromBufferAttribute(ct,lt+2),1-Math.sqrt(V())),st.y<(Y?.198:H+.004))continue;const ht=ae.smoothstep(st.y,K,H+N),gt=se(V,1).multiplyScalar(g(V,.65,1.28)+.46*ht);Y||gt.multiplyScalar(.68),gt.r*=1.18+.3*ht,M0(u,st.x,st.y,st.z,g(V,.25,1.82),Q*2.4,V()*6.28,g(V,.036,Y?.063:.074),gt)}};Ys(1.128,-1.347,.162,.382,.235,2950,28001),Ys(1.38,-1.128,.205,.161,.224,1820,28002);const L1=Wo([p,u.mats,u.cols]),R1=u.mats.length;Ys(1.17,1.27,.16,.22,.13,400,29671),Ys(1.46,1.55,.21,.18,.16,460,29672),Ys(1.23,1.91,.19,.22,.19,510,29673);const C1=u.mats.length-R1;L1();{const _=Kt(29672800),W=[],$=(N,tt,B)=>{const[Y,H]=vt(h0,-N,tt);return new ft(Y,B,H)};for(const[N,tt]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const B=$(N,tt,.369);for(let Y=0;Y<12;Y++){const H=_()*6.28,V=$(N+.109*Math.cos(H),tt+.119*Math.sin(H),g(_,.457,.662));E(B.x,B.y,B.z,V.x,V.y,V.z,.004,.001),W.push([B,V])}}const O=new ft;for(let N=0;N<C1;N++){const[tt,B]=W[N%W.length];O.lerpVectors(tt,B,g(_,.46,1));const Y=se(_,1).multiplyScalar(g(_,.32,.74));Y.r*=1.36,M0(u,O.x,O.y,O.z,g(_,.39,1.84),N*2.4,_()*6.28,g(_,.046,.091),Y)}}for(const[_,[W,$,O,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ys(-1.15,W,O,$,N,610,21970+_);const Ss=Kt(2197),Nn=Kt(2799),da=[],Bn=(_,W,$)=>{const[O,N]=vt(h0,_+.0101*W,W);return new ft(O,$,N)},F1=(_,W,$)=>{E(_.x,_.y,_.z,W.x,W.y,W.z,$?.005:.009,.002,$?M:da);const O=new ft,N=Math.round(($?16:24)*P);for(let tt=0;tt<N;tt++){O.lerpVectors(_,W,.09+.91*(tt+1)/N);const B=$?g(Nn,.22,1.44):g(Nn,1.32,2.68),Y=$?g(Nn,.031,.068):g(Nn,.075,.148),H=se(Nn,1).multiplyScalar(g(Nn,.54,1.26));$?H.multiply(new A0(1.74,1.11,1.44)):H.multiply(new A0(1.48,1.23,1.06)),M0($?u:h,O.x,O.y,O.z,B,2.4*tt,Nn()*6.28,Y,H)}};for(let _=0;_<28;_++){const W=-1.53+_*.112,$=Bn(1.15,W,.115),O=Bn(g(Ss,1.1,1.19),W,g(Ss,.19,.28));E($.x,$.y,$.z,O.x,O.y,O.z,.014,.009);for(let N=0;N<6;N++){const tt=Bn(g(Ss,1.01,1.3),W+g(Ss,-.096,.096),g(Ss,.34,.43)+.027*Math.cos(_*.45));F1(O,tt,!0)}}const pa=_=>Pt(_.map(([W,$,O,N])=>{const tt=Bn(W,$,O),[B,Y]=V0(x0,tt.x,tt.z);return[B,Y,O,N]}),da),hl=[pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ka=Kt(21972799);for(const[_,W]of hl.entries()){const $=_===0?11:31;for(let O=0;O<$;O++){const N=W.getPointAt((_===0?.59:.38)+(_===0?.41:.62)*O/($-1)),[tt,B]=V0(h0,N.x,N.z),Y=Bn(g(Ss,1.38,1.66),B+g(Ss,-.13,.13),N.y+g(Ss,-.33,.26));F1(N,Y,!1);const H=N.clone().lerp(Y,.64);F1(H,Bn(tt-.0101*B-.12,B+g(Ss,-.16,.16),Y.y+.14),!1);const V=2+Math.floor(4*Ka());for(let ot=0;ot<V;ot++){const ct=N.clone().lerp(Y,g(Ka,.22,.98)),J=Bn(g(Ka,1.26,1.62),B+g(Ka,-.12,.12),ct.y+g(Ka,-.23,.09));F1(ct,J,!1)}}}{const _=M1.walls.find(K=>K.id===mn.sign.wall),[W,$]=_.points,O=_e(W,[$[0]-W[0],$[1]-W[1]]),N=(K,st,U)=>{const[Q,lt]=vt(O,K,-_.thickness/2-U);return new ft(Q,st,lt)},tt=Kt(23422286),B=Kt(22862342),Y=(K,st,U,Q,lt)=>{E(K.x,K.y,K.z,st.x,st.y,st.z,U,Q);const ht=new ft;for(let gt=0;gt<Math.round(lt*P);gt++){ht.lerpVectors(K,st,tt());const dt=se(tt,1).multiplyScalar(g(tt,.85,1.72));M0(h,ht.x,ht.y,ht.z,g(tt,.44,2.62),gt*2.4,g(tt,-.8,.8),g(tt,.041,.083),dt)}},H=N(1.76,.064,.29),V=N(1.65,.52,.139),ot=N(1.71,.93,.115),ct=N(1.44,1.34,.136);Y(H,V,.026,.019,8),Y(V,ot,.019,.014,16),Y(ot,ct,.014,.009,25);const J=[[ct,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ct,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ot,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[V,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[K,st]of J){let U=K;for(const[Q,[lt,ht]]of st.entries()){const gt=N(lt,ht,g(tt,.11,.195));Y(U,gt,.009-.0014*Q,.006-.001*Q,Q===0?19:10);const dt=N(lt+.04,ht+g(tt,-.07,.054),g(tt,.2,.26));Y(gt,dt,.003,.001,12);const xt=ht>1?5:3;for(let pt=0;pt<xt;pt++){const ut=U.clone().lerp(gt,(pt+.5)/xt),[bt]=V0(O,ut.x,ut.z),Wt=N(bt+g(B,-.035,.075),Math.min(1.51,ut.y+g(B,-.108,.072)),g(B,.206,.312));Y(ut,Wt,.003,.001,29)}U=gt}}for(let K=0;K<52;K++){const st=N(g(tt,1.42,1.95),.07,g(tt,.255,.36)),U=N(g(tt,1.16,2.17),g(tt,.24,.56),g(tt,.15,.56));Y(st,U,.007,.002,23)}}{const _=Kt(228719),W=Kt(228759),$=new Gs(1,2),O=$.getAttribute("position"),N=K=>Math.sign(K)*Math.pow(Math.abs(K),.65);for(let K=0;K<O.count;K++){const st=N(O.getX(K)),U=N(O.getY(K)),Q=N(O.getZ(K)),[lt,ht]=vt(Rt,-1.014+.29*st,-.952+.052*Q),gt=.348-.045*st+.014*Math.sin(7*st+3*Q);O.setXYZ(K,lt,.052+(.5+.5*U)*(gt-.052),ht)}$.computeVertexNormals(),p.push($);for(const[K,st]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let U=0;U<9;U++){const[Q,lt]=vt(Rt,K+g(_,-.021,.021),g(_,-.974,-.935)),ht=U%3-1,[gt,dt]=vt(Rt,K+g(_,-.038,.043),-.948+ht*.047+g(_,-.013,.013)),xt=st+g(_,-.032,.023)-.022*Math.abs(ht);E(Q,0,lt,gt,xt,dt,.003,.001);for(let pt=0;pt<3;pt++)M0(h,gt,xt,dt,g(_,.46,1.37),U*1.84+pt*2.14,g(_,-.49,.49),g(_,.029,.048),se(_,2))}const tt=new gs,B=new ft,Y=new ft,H=new ft,V=new ft,ot=new ft,ct=new go,J=Kt(228764);for(let K=0;K<O.count;K+=3){tt.setFromAttributeAndIndices(O,K,K+1,K+2).getNormal(Y);const st=-Y.x*Rt.cx-Y.z*Rt.cz,U=Y.x*Rt.ax+Y.z*Rt.az,Q=Math.max(.09,st,-U,.87*Y.y),lt=Math.floor(5400*Math.sqrt(P)*tt.getArea()*Q+W());for(let ht=0;ht<lt;ht++){B.lerpVectors(tt.a,tt.b,W()).lerp(tt.c,1-Math.sqrt(W()));const gt=B.y<.177;if(gt&&(B.y<.074||st<.15))continue;const dt=gt?J:W;H.set(0,1,0),Math.abs(Y.y)>.95&&H.set(1,0,0),H.cross(Y).normalize().applyAxisAngle(Y,dt()*6.28).addScaledVector(Y,g(dt,.29,.96)).normalize(),V.crossVectors(H,Y).normalize().applyAxisAngle(H,g(dt,-.64,.64)),ct.makeBasis(V,H,ot.crossVectors(V,H));const[xt,pt]=V0(Rt,B.x,B.z),ut=Math.min(g(dt,.037,.059),.88*(xt+1.356),.88*(-.818-pt)),bt=se(dt,2).multiplyScalar(g(dt,.65,1.31)+.48*ae.smoothstep(B.y,.21,.39));bt.r*=1.23,bt.b*=.63,h.add(ct.scale(ot.setScalar(ut)).setPosition(B),bt)}}}{const _=Kt(23582367),W=Kt(21962245),$=(st,U,Q)=>{const[lt,ht]=vt(Rt,st,U);return new ft(lt,Q,ht)},O=st=>{Pt(st.map(([ht,gt,dt,xt])=>{const[pt,ut]=V0(x0,...vt(Rt,ht,gt));return[pt,ut,dt,xt]}),da);const[U,Q,lt]=st[st.length-1];return $(U,Q,lt)},N=(st,U,Q,lt)=>E(st.x,st.y,st.z,U.x,U.y,U.z,Q,lt,da);O([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const tt=O([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=O([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),Y=O([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),H=[[tt,-.862,.51,2.72],[tt,-.96,.73,2.98],[tt,-1.18,.64,3.18],[tt,-1.29,.91,2.92],[tt,-1.33,.37,3.14],[Y,-1.13,1.09,3.22],[Y,-1.39,.82,3.435],[Y,-1.63,.51,3.43],[Y,-1.71,1.1,3.16],[Y,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[tt,-1.21,.65,2.635],[Y,-1.66,.69,3.2],[B,-1.99,.59,3.3]],V=new ft;for(const[st,U,Q,lt]of H){const ht=$(U,Q,lt);N(st,ht,g(_,.009,.015),.006);for(let gt=0;gt<12;gt++){const dt=gt*2.4+g(_,-.44,.44),xt=g(_,.072,.213),pt=st.clone().lerp(ht,g(_,.26,.98)),ut=lt+g(_,-.12,.186),bt=Math.max(Math.min(ut,pt.y)<2.98?.444:.22,Q+xt*Math.cos(dt)),Wt=$(U+xt*Math.sin(dt),bt,ut);N(pt,Wt,.004,.002);const qt=ae.smoothstep(ut,2.68,3.49),Xt=Math.round(42*P);for(let Ot=0;Ot<Xt;Ot++){const Ut=Math.sqrt((Ot+W())/Xt);V.lerpVectors(pt,Wt,Ut);const s0=qt*Ut,W0=se(W,W()<.39+.61*s0?2:1).multiplyScalar(g(W,.73,1.48)+s0*1.17);W0.r*=1.05+.51*s0,M0(h,V.x,V.y,V.z,g(W,.38,2.65)-.29*s0,dt+2.4*Ot,W()*6.28,g(W,.05,.091),W0)}}}const ot=$(-1.64,.36,3.124),ct=$(-1.48,-.05,3.018),J=$(-1.454,-.247,2.862);N(Y,ot,.014,.011),N(ot,ct,.011,.009),N(ct,J,.009,.008);const K=Kt(21962248);for(const[st,U,Q,lt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ht=$(st,U,Q);N(J,ht,.007,.004);for(let gt=0;gt<7;gt++){const dt=2.4*gt,xt=J.clone().lerp(ht,g(K,.31,.98)),pt=$(st+lt*Math.cos(dt),U+.038*Math.sin(dt),Q+g(K,-.107,.073));N(xt,pt,.003,.0015);const ut=Math.round(34*P);for(let bt=0;bt<ut;bt++){V.lerpVectors(xt,pt,Math.sqrt((bt+K())/ut));const Wt=se(K,K()<.39?2:1).multiplyScalar(g(K,.73,1.48));M0(h,V.x,V.y,V.z,g(K,.87,2.73),dt+bt*2.4,K()*6.28,g(K,.043,.079),Wt)}}}}{const _=Kt(21962287),W=Kt(22872197),$=(J,K,st)=>{const[U,Q]=vt(Rt,J,-st);return new ft(U,K,Q)},O=(J,K,st,U)=>E(J.x,J.y,J.z,K.x,K.y,K.z,st,U),N=$(1.13,.31,.34),tt=$(1.19,1.39,.27),B=$(1.04,1.67,.236),Y=$(.82,2.08,.268);O(N,tt,.032,.022),O(tt,B,.022,.016),O(B,Y,.016,.011);const H=[[Y,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[Y,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[tt,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[Y,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[Y,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[J,K]of H){let st=J;for(const[U,[Q,lt]]of K.entries()){const ht=$(Q,lt,g(_,.295,.359));O(st,ht,.011-.0015*U,.009-.0014*U);const gt=lt>2.3?10:4;for(let dt=0;dt<gt;dt++){const xt=st.clone().lerp(ht,(dt+.5)/gt),pt=$(Q+g(_,-.018,.098),lt+g(_,Math.abs(Q)<.46?-.01:-.075,.132),g(_,.326,.459));O(xt,pt,.004,.0018);const ut=new ft;for(let Wt=0;Wt<Math.round(9*P);Wt++)ut.lerpVectors(xt,pt,W()),M0(h,ut.x,ut.y,ut.z,g(W,.42,2.41),Wt*2.4,W()*6.28,g(W,.048,.103),se(W,1));if(dt%4===0)continue;const bt=rs(W);for(let Wt=0;Wt<Math.round(13*P);Wt++)ut.lerpVectors(xt,pt,g(W,.42,1)),M0(m,ut.x,ut.y,ut.z,W()*6,W()*6,W()*6,g(W,.027,.059),bt.clone().multiplyScalar(g(W,.65,1.34)))}st=ht}}const V=Kt(228741),ot=Kt(219641),ct=[[Y,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[Y,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[Y,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[Y,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[Y,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[J,K]of ct){let st=J;for(const[U,Q]of K){const lt=$(U,Q,g(V,.355,.452));O(st,lt,st===J?.016:.01,.007);for(let ht=0;ht<8;ht++){const gt=st.clone().lerp(lt,(ht+.5)/8),[dt]=V0(Rt,gt.x,gt.z),xt=g(V,-.132,.205),pt=$(dt+g(V,-.094,.094),Math.max(Math.abs(dt)<.6?2.56:0,gt.y+xt),g(V,.367,.592));O(gt,pt,.004,.0015);const ut=new ft;for(let bt=0;bt<Math.round(24*P);bt++)ut.lerpVectors(gt,pt,ot()),M0(h,ut.x,ut.y,ut.z,g(ot,.32,2.7),bt*2.4,ot()*6,g(ot,.046,.091),se(ot).multiplyScalar(g(ot,.86,1.72)));if(V()<.17)for(let bt=0;bt<6;bt++)ut.lerpVectors(gt,pt,g(ot,.7,1)),M0(m,ut.x,ut.y,ut.z,ot()*6,ot()*6,ot()*6,g(ot,.026,.051),rs(ot))}st=lt}}}{const _=Kt(22872196),W=new Gs(1,7),$=W.getAttribute("position"),O=U=>Math.sign(U)*Math.pow(Math.abs(U),.58);for(let U=0;U<$.count;U++){const Q=$.getX(U),lt=$.getY(U),ht=$.getZ(U),gt=.014*Math.sin(13*Q+9*ht+8*lt),dt=O(lt),xt=.068*Math.sin(5*Q+1.7*ht)+.044*Math.cos(8*ht-3*Q),pt=.86+.545*dt+(.5+.5*dt)*xt,ut=ae.smoothstep(dt,-.96,-.08),bt=ae.smoothstep(pt,.427,.62),Wt=bt*ae.smoothstep(Q,-.14,.75),qt=1.145+.125*ut+O(Q)*(.47+.111*ut+gt-.055*dt*dt)+Wt*(.269-.062*dt+.026*Math.cos(8*ht+4*lt)),Xt=-.56-.04*ut+O(ht)*(.291+.024*ut+gt-.052*dt*dt)-bt*(.042+.029*Math.max(0,-ht))-.026*Wt,[Ot,Ut]=vt(Rt,qt,Xt);$.setXYZ(U,Ot,pt,Ut)}W.computeVertexNormals(),p.push(W);const N=new ft,tt=new ft,B=U=>{const Q=3*Math.floor(U()*$.count/3);N.fromBufferAttribute($,Q).lerp(tt.fromBufferAttribute($,Q+1),U()),N.lerp(tt.fromBufferAttribute($,Q+2),1-Math.sqrt(U()))};for(let U=0;U<Math.round(4900*P);U++){if(B(_),N.y<.522)continue;const Q=ae.smoothstep(N.y,.34,1.4),lt=se(_,2).multiplyScalar(g(_,.75,1.46)+Q*.69);M0(h,N.x,N.y,N.z,g(_,.12,2.36),U*2.4,_()*6.28,g(_,.052,.082),lt)}const Y=Kt(22872143),H=Kt(21962328);for(let U=0;U<38;U++){const Q=.783+.835*(U+Y())/38,lt=.303*ae.smoothstep(Q,1.4,1.61),ht=.815+.0635*Math.floor(U/3),gt=-.81-.079*(ht-.775),[dt,xt]=vt(Rt,ht,gt),[pt,ut]=vt(Rt,ht+.018*Math.sin(31*ht),gt-.019),bt=.453+.012*Math.sin(22*ht);U%3===0&&E(dt,.349,xt,pt,bt,ut,.009,.006);const Wt=Q+lt+g(Y,-.07,.117),[qt,Xt]=vt(Rt,Wt,g(Y,-.968,-.922)),Ot=g(Y,.524,.736),Ut=-1.04-.18*ae.smoothstep(Q,.82,1.58)+.265*ae.smoothstep(Q+lt,1.4,1.54),[s0,W0]=vt(Rt,Q+lt+g(H,-.055,.05),Ut+g(H,.008,.083)),m0=g(H,.465,.505);E(pt,bt,ut,s0,m0,W0,.004,.003),E(s0,m0,W0,qt,Ot,Xt,.003,.002);for(let F0=0;F0<Math.round(37*P);F0++){const $0=Y(),_0=se(Y,Y()<.44?2:0).multiplyScalar(g(Y,.82,1.51)),O0=$0<.43?$0/.43:(1-$0)/.57,j0=m0+O0*(($0<.43?bt:Ot)-m0);M0(u,s0+O0*(($0<.43?pt:qt)-s0),j0,W0+O0*(($0<.43?ut:Xt)-W0),g(Y,.31,2.24),F0*2.4,Y()*6,Math.min(.82*(j0-.425),g(Y,.043,.079)),_0)}}const V=Kt(25402196),ot=Kt(21962286);for(let U=0;U<340;U++){B(ot);const[Q,lt]=V0(Rt,N.x,N.z);if(N.y<.76||Q>.89||lt>-.51)continue;const[ht,gt]=vt(Rt,Math.max(.592,Q-g(ot,.08,.175)),lt-.066),dt=N.y+g(ot,-.018,.131);E(N.x,N.y,N.z,ht,dt,gt,.005,.002);for(let xt=0;xt<Math.round(15*P);xt++){const pt=ot();M0(u,N.x+(ht-N.x)*pt,N.y+(dt-N.y)*pt,N.z+(gt-N.z)*pt,g(ot,.27,2.1),xt*2.4,ot()*6,g(ot,.045,.073),se(ot,2))}if(U%2)for(let xt=0;xt<5;xt++)M0(u,ht,dt,gt,ot()*6,xt*2.4,ot()*6,g(ot,.023,.045),se(V,2))}const ct=Kt(21962327);for(let U=0;U<192;U++){B(ct);const[Q,lt]=V0(Rt,N.x,N.z);if(N.y<.55||lt>-.77&&N.y<1.25)continue;const[ht,gt]=vt(Rt,Q+g(ct,-.024,.024),Math.max(-1.023,lt-(lt<-.77?.044:.016))),dt=N.y+g(ct,.012,.061);E(N.x,N.y,N.z,ht,dt,gt,.004,.002);const xt=3+Math.floor(ct()*4),pt=lt<-.83&&Q>.89&&dt>.77&&dt<1.24&&(Q>1.58||U%2===0),ut=Math.abs(Q-.85)<.035&&dt>1.3&&dt<1.4&&lt>-.86&&lt<-.68||Math.abs(Q-1.71)<.08&&dt>1.37&&lt>-.8&&lt<-.71;for(let bt=0;bt<xt;bt++){const Wt=g(ct,.68,1.25),qt=pt?new A0(.49*Wt,.63*Wt,.99*Wt):se(V,2).multiplyScalar(Wt);ut&&qt.setRGB(.42*Wt,.56*Wt,.95*Wt),M0(pt?d:u,ht,dt,gt,g(ct,.15,2.45),bt*2.4+U,ct()*6.28,g(ct,.021,.044),qt)}}const J=Kt(22872146),K=new Rl,st=new gs;K.direction.set(Rt.cx,0,Rt.cz);for(const[U,Q]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[lt,ht]=vt(Rt,U+g(J,-.036,.051),-1.12);K.origin.set(lt,Q-.052,ht);let gt=1/0;for(let ut=0;ut<$.count;ut+=3)st.setFromAttributeAndIndices($,ut,ut+1,ut+2),K.intersectTriangle(st.a,st.b,st.c,!1,tt)&&(gt=Math.min(gt,tt.distanceTo(K.origin)));if(!Number.isFinite(gt))continue;K.at(gt,N);const[dt,xt]=vt(Rt,U,g(J,-1.026,-1.011));E(N.x,N.y,N.z,dt,Q,xt,.0038,.002);for(let ut=0;ut<8;ut++){const bt=(ut+J())*.096,Wt=se(J,2).multiplyScalar(g(J,.83,1.38));M0(u,N.x+bt*(dt-N.x),N.y+bt*(Q-N.y),N.z+bt*(xt-N.z),g(J,.33,2.18),ut*2.4,J()*6,g(J,.029,.046),Wt)}const pt=4+Math.floor(4*J());for(let ut=0;ut<pt;ut++){const bt=2.4*ut,Wt=.025*Math.sqrt(ut/pt),[qt,Xt]=vt(Rt,U+Wt*Math.cos(bt),-1.036),Ot=Q+Wt*Math.sin(bt);E(dt,Q,xt,qt,Ot,Xt,.0016,.001);const Ut=g(J,.89,1.38);M0(d,qt,Ot,Xt,g(J,.69,1.84),g(J,-.43,1.44),bt,g(J,.016,.027),new A0(.46*Ut,.61*Ut,1.04*Ut))}}}const oi=new Gs(1,4);{const _=Rt,W=Kt(21962287),$=Kt(2287591),O=oi,N=O.getAttribute("position"),tt=U=>Math.sign(U)*Math.pow(Math.abs(U),.66);for(let U=0;U<N.count;U++){const Q=N.getX(U),lt=N.getY(U),ht=N.getZ(U),gt=.018*Math.sin(7*Q+9*ht+5*lt),dt=1-.24*ae.smoothstep(lt,-.36,.91),[xt,pt]=vt(_,-1-.035*lt+tt(Q)*(.251+gt)*dt,-.43+tt(ht)*(.134+gt)*dt);N.setXYZ(U,xt,.815+tt(lt)*(.462+gt)-.044*Q+.028*ht,pt)}O.computeVertexNormals(),p.push(O);const B=O.getAttribute("normal"),Y=new ft,H=new ft,V=new ft,ot=new ft,ct=new ft,J=new ft,K=new go,st=new gs;for(let U=0;U<N.count;U+=3){st.setFromAttributeAndIndices(N,U,U+1,U+2),V.fromBufferAttribute(B,U);const Q=-V.x*_.cx-V.z*_.cz,lt=.18+.82*ae.smoothstep(Q,-.45,.68),ht=Math.floor(st.getArea()*lt*2950*Math.sqrt(P)+W());for(let gt=0;gt<ht;gt++){if(Y.lerpVectors(st.a,st.b,W()).lerp(st.c,1-Math.sqrt(W())),Y.y<.458)continue;ot.set(0,1,0),Math.abs(V.y)>.94&&ot.set(1,0,0),ot.cross(V).normalize().applyAxisAngle(V,W()*Math.PI);const dt=ae.smoothstep(Y.y+g(W,-.108,.108),.68,1.32),xt=ae.smoothstep(.55*V.y+.36*Q+g($,-.42,.42),-.25,.93),pt=se(W,2).multiplyScalar(g(W,.58,1.12)+.72*xt+.19*dt);pt.r*=1.08+.34*xt,pt.b*=.61,Y.y>1.17&&W()<.1&&pt.setRGB(.37,.13,.036);for(const ut of[-1,1]){ct.copy(ot).multiplyScalar(ut).applyAxisAngle(V,g($,-.51,.51)).addScaledVector(V,g(W,.26,1.08)),ct.y+=g(W,-.27,.31)+.54*dt,ct.normalize(),J.crossVectors(ct,V).normalize().applyAxisAngle(ct,g(W,-.78,.78)),K.makeBasis(J,ct,H.crossVectors(J,ct));const bt=g(W,.03,.051+.007*dt)*(.93+.18*xt)*ae.smoothstep(Y.y,.39,.49);K.scale(H.set(bt*g($,.68,1.05),bt,bt)).setPosition(Y),u.add(K,pt.clone().multiplyScalar(g(W,.64,1.26)))}}}}if(it){const _=it.getAttribute("position"),W=new ft,$=new ft,O=new gs,N=new ft,tt=new ft,B=new ft,Y=new go,H=Kt(246422651);for(let V=0;V<_.count;V+=3){O.setFromAttributeAndIndices(_,V,V+1,V+2).getNormal($);const ot=$.x*le.cx+$.z*le.cz,ct=$.x*le.ax+$.z*le.az,J=Math.floor(2380*Math.sqrt(P)*O.getArea()*Math.max(ct,ot,$.y,0)+H());for(let K=0;K<J;K++){W.lerpVectors(O.a,O.b,H()).lerp(O.c,1-Math.sqrt(H()));const[st,U]=V0(le,W.x,W.z);if(W.y<.164||U<-1.666||st<-3.627)continue;const Q=se(H,2).multiplyScalar(g(H,1.05,1.84)+.39*Math.max(0,$.y));Q.r*=1.23,Q.b*=.78,N.set(0,1,0),Math.abs($.y)>.94&&N.set(1,0,0),N.cross($).normalize().applyAxisAngle($,H()*6.28).addScaledVector($,g(H,.25,.98)).normalize(),tt.crossVectors(N,$).normalize().applyAxisAngle(N,g(H,-.63,.63)),Y.makeBasis(tt,N,B.crossVectors(tt,N));const lt=Math.min(g(H,.059,.094),.88*(-U-.944));u.add(Y.scale(B.set(1.18*lt,lt,lt)).setPosition(W),Q)}}}{const _=oi.getAttribute("position"),W=Kt(23272287),$=new gs,O=new ft,N=new ft,tt=new ft,B=new ft,Y=new ft,H=new go;for(let V=0;V<_.count;V+=3){if($.setFromAttributeAndIndices(_,V,V+1,V+2).getNormal(N),Math.min($.a.y,$.b.y,$.c.y)>.52)continue;const ot=Math.floor(5100*Math.sqrt(P)*$.getArea()+W());for(let ct=0;ct<ot;ct++){if(O.lerpVectors($.a,$.b,W()).lerp($.c,1-Math.sqrt(W())),O.y<.405||O.y>.52)continue;const[J,K]=V0(Rt,O.x,O.z);if(K>-.35)continue;const st=Math.min(g(W,.049,.086),.78*(O.y-.388),.8*Math.min(J+1.37,-.63-J,K+.67,-.19-K));if(st<.015)continue;const U=se(W,2).multiplyScalar(g(W,.95,1.65));U.r*=1.23,U.b*=.65,tt.set(0,1,0).cross(N).normalize().applyAxisAngle(N,W()*6.28).addScaledVector(N,g(W,.33,1.26)),tt.y+=.41,tt.normalize(),B.crossVectors(tt,N).normalize().applyAxisAngle(tt,g(W,-.61,.61)),H.makeBasis(B,tt,Y.crossVectors(B,tt)),u.add(H.scale(Y.set(st*1.12,st,st)).setPosition(O),U)}}}if(l0){const _=M1.walls.find(ct=>ct.id===mn.sign.wall),[W,$]=_.points,O=_e(W,[$[0]-W[0],$[1]-W[1]]),N=_.height+.065,tt=(ct,J,K)=>{const[st,U]=vt(O,ct,J);return new ft(st,N+K,U)},B=(ct,J,K,st)=>E(ct.x,ct.y,ct.z,J.x,J.y,J.z,K,st),Y=tt(.74,.34,.166);B(l0,Y,.047,.029);const H=Kt(23282464),V=Kt(24642540),ot=new ft;for(let ct=0;ct<8;ct++){const J=.448+.134*ct,K=.108+.111*Math.sin(ct*.44)+g(H,-.043,.041),st=tt(J,g(H,.043,.147),K);B(Y,st,.016,.007);for(let U=0;U<10;U++){const Q=U*2.4+g(H,-.52,.52),lt=g(H,-.11,.191),ht=tt(J+.118*Math.sin(Q),-.066+.137*Math.cos(Q),Math.max(.089,K+lt));B(st,ht,.004,.0018);const gt=lt>.058&&H()<.21,dt=Math.round(15*P);for(let xt=0;xt<dt;xt++){const pt=Math.sqrt((xt+V())/dt);ot.lerpVectors(st,ht,pt);const ut=se(V,2).multiplyScalar(g(V,.75,1.49)*(.74+.53*pt));ut.r*=1.48,gt&&pt>.82&&ut.setRGB(.43,.083,.035);const bt=Math.min(.84*(ot.y-N),g(V,.061,.1)*Math.sqrt(.5/P));M0(u,ot.x,ot.y,ot.z,g(V,.29,2.22),Q+2.4*xt,g(V,-.9,.9),bt,ut)}}}}{const _=Kt(29742363),W=Kt(22012972),$=(Q,lt,ht)=>{const[gt,dt]=vt(T0,Q,lt);return new ft(gt,ht,dt)},O=(Q,lt)=>Q+lt>2.45&&Q-lt<4.27||Q+lt>6.31&&Q-lt<8.11,N=new ft,tt=Math.round(6+7*P);for(const Q of bc){const lt=Q>6?.713:Q<3?.69:.644;for(const ht of[-.3,0,.3]){const gt=Q+ht,dt=O(gt,.32)?.968:1.015,xt=$(gt,dt,.316),pt=$(gt,dt,g(_,.363,.384)),ut=$(gt+g(_,-.033,.033),dt,g(_,.495,.527));E(xt.x,xt.y,xt.z,pt.x,pt.y,pt.z,.015,.012),E(pt.x,pt.y,pt.z,ut.x,ut.y,ut.z,.012,.007);const bt=g(_,.83,1.27),Wt=lt+g(_,-.018,.023)+(gt>7.59?.084:0);for(const[qt,Xt,Ot]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[Wt,.975,2]]){const Ut=qt<.48?pt:ut;for(const s0 of[-.154,-.052,.052,.154]){const W0=gt+s0+g(_,-.022,.022),m0=$(W0,Xt+g(_,-.014,.014),qt+g(_,-1,1)*(Ot?.031:.008));E(Ut.x,Ut.y,Ut.z,m0.x,m0.y,m0.z,.0045,.0017);const F0=W()*Math.PI*2;for(let $0=0;$0<tt;$0++){N.lerpVectors(Ut,m0,g(W,.59,1));const[_0,O0]=V0(T0,N.x,N.z),L0=O(_0,.17)?Xt>1.1?.498-N.y:1.111-O0:1.34-O0,U0=.89*Math.min(O0-.797,L0),fe=g(W,.095,.133)*Math.pow(.5/P,.27),Ee=se(W,2).multiplyScalar(bt*(.77+.21*Ot)*g(W,.78,1.33));Ee.r*=1.27;const re=Ot?g(W,.61,1.98)-.14*Ot:g(W,.62,1.69);M0(u,N.x,N.y,N.z,re,F0+$0*2.4,g(W,-.44,.44),Math.min(fe,U0,(N.y-.322)*(Ot?2.35:4.45)),Ee)}}}}}const B=(Q,lt,ht,gt,dt)=>{const xt=$(lt,ht,gt);return E(Q.x,Q.y,Q.z,xt.x,xt.y,xt.z,dt,dt*.72),xt},Y=Kt(31722974),H=Kt(31712363),V=(Q,lt,ht,gt,dt)=>{const xt=B(Q,lt,ht,gt,.014);for(let pt=0;pt<10;pt++){const ut=Q.clone().lerp(xt,g(Y,.44,1)),[bt,Wt]=V0(T0,ut.x,ut.z),qt=pt*2.4+g(Y,-.4,.4),Xt=B(ut,bt+Math.cos(qt)*dt,ae.clamp(Wt+Math.sin(qt)*.096,.948,O(bt,.32)?.961:1.159),ut.y+g(Y,-.09,.155),.004),Ot=Xt.y>1.41&&H()<.33,Ut=g(H,.109,.151)*(Ot?.82:1),s0=g(H,.69,1.22),W0=7+Math.round(2*P);for(let m0=0;m0<W0;m0++){const F0=qt+(m0+g(H,-.17,.17))*Math.PI*2/W0,$0=Ot?se(H,2).multiplyScalar(1.63):new A0(.039,.095,.058);$0.multiplyScalar(s0*g(H,.78,1.25));const _0=g(H,1.05,2.07)-(Ot?.54:0);M0(v,Xt.x,Xt.y,Xt.z,_0,F0,g(H,-.19,.19),Ut*g(H,.81,1),$0)}}},ot=B($(5.773,1.144,.316),5.773,1.144,.64,.047),ct=B(ot,6.045,.942,.918,.037),J=B(ct,5.893,1.104,1.18,.028),K=B(J,5.985,1.077,1.57,.022),st=B(ct,6.264,.96,1.21,.025),U=B(st,6.372,.951,1.568,.019);V(ot,5.59,1.079,.844,.134),V(ct,5.648,1.04,.939,.121),V(J,5.664,1.096,1.369,.134),V(K,5.728,1.109,1.765,.134),V(K,6.111,1.026,1.685,.143),V(U,6.243,.954,1.831,.132),V(U,6.521,.958,1.725,.135),V(st,6.495,.948,1.324,.127),V(st,6.124,1.022,1.323,.141)}v0();for(const _ of G0)_();const si=(_,W)=>Math.hypot(_-8.34,W-1.78)-.28,Nc=(_,W)=>_-6.46-.75*Math.max(0,W-2.4);(()=>{const _=Kt(3170755),W=Kt(3170756),$=(H,V,ot)=>{const[ct,J]=vt(T0,-H,V);return new ft(ct,ot,J)},O=(H,V,ot)=>(E(H.x,H.y,H.z,V.x,V.y,V.z,ot,ot*.43),V),N=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],tt=Kt(3170180),B=Kt(3169075),Y=new ft;for(const[H,V,ot]of N){const ct=V>2.2,J=O($(H,V,-.009),$(H,V,ot*.21),.008),K=_()*Math.PI*2,st=_()>.45,U=(Q,lt)=>Math.min(lt-1.185-.038*Q,Nc(Q,lt)*.8,si(Q,lt),3.36-lt,8.78-Q,ct?lt-2.09:Math.hypot(7.28-Q,Math.max(0,1.66-lt))-.255);for(let Q=0;Q<12;Q++){const lt=K+Q*2.4,ht=g(B,.145,.224),gt=H+Math.cos(lt)*ht,dt=V+Math.sin(lt)*ht;if(U(gt,dt)<.044)continue;const xt=O(J,$(.38*H+.62*gt,.38*V+.62*dt,ot*g(B,.28,.56)),.005),pt=O(xt,$(gt,dt,g(B,.016,.082)),.003),ut=Math.ceil(12*Math.sqrt(P));for(let bt=0;bt<ut;bt++){Y.lerpVectors(xt,pt,(bt+B())/ut);const[Wt,qt]=V0(T0,Y.x,Y.z),Xt=Math.min(.85*U(-Wt,qt),Y.y+.024,g(B,.072,.127));if(Xt<.023)continue;const Ot=se(B,2).multiplyScalar(g(B,.36,.73));Ot.g*=.79,M0(v,Y.x,Y.y,Y.z,g(B,.75,2.61),lt+bt*2.4,B()-.5,Xt,Ot)}}for(let Q=0;Q<10;Q++){const lt=K+Q*2.4,ht=H<7&&V<1.68&&Q%3===1,gt=g(_,.128,.215)+(ht?.058:0),dt=H+gt*Math.cos(lt),xt=Math.max(6.53,ct?dt:Math.min(ht?7.012:6.964,dt)),pt=Math.max(ct?2.17:1.221+.038*xt,V+gt*Math.sin(lt));if(si(xt,pt)<.087||Nc(xt,pt)<.095)continue;const ut=Q%3!==0,bt=ot*g(_,ut?.84:.34,ut?1.09:.71)+(ut?.031:0),Wt=O(J,$(xt,pt,bt),.0036);for(let qt=0;qt<13;qt++){Y.lerpVectors(J,Wt,g(W,.19,ut?.93:.99));const[Xt,Ot]=V0(T0,Y.x,Y.z),Ut=Math.min(U(-Xt,Ot),Y.y);if(Ut<=.018)continue;const s0=se(W,1).multiplyScalar(g(W,.81,1.54));s0.r*=1.61,s0.g*=.81,s0.b*=1.22,M0(v,Y.x,Y.y,Y.z,g(W,.51,2.13),lt+qt*2.4,g(W,-.65,.65),Math.min(.86*Ut,g(W,.082,.143)),s0)}if(W()<(ut?st?.97:.82:.45)){const qt=(st?new A0(1.35,.238,1.34):new A0(.89,.104,.91)).multiplyScalar(g(W,.78,1.04)),Xt=g(W,.024,.037);M0(d,Wt.x,Wt.y,Wt.z,g(W,.12,.66),lt,g(W,-.46,.46),Xt,qt.clone().multiplyScalar(.31));for(let Ot=0;Ot<4;Ot++){const Ut=lt+1.57*Ot,s0=Xt*.44,W0=ae.smoothstep(Math.cos(Ut+3*xt-2*pt),.12,.92),m0=qt.clone().lerp(new A0(1.92,.94,1.72),.86*W0);M0(d,Wt.x+s0*Math.sin(Ut),Wt.y+.011,Wt.z+s0*Math.cos(Ut),g(tt,.41,1.19),Ut,.25,Xt*.66,m0.multiplyScalar(g(tt,.76,1.35)))}(ht||Q%4===1)&&tt()>.29&&(Y.lerpVectors(J,Wt,g(tt,.68,.83)),M0(d,Y.x,Y.y,Y.z,g(tt,.21,.73),lt,.35,g(tt,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const _=Kt(31692207);for(const[W,$,O]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[N,tt]=vt(T0,-W,$);E(N,-.018,tt,N,.11,tt,.083,.062);for(let B=0;B<33;B++){const Y=B/32,H=Y*1.42+g(_,.12,.24),V=B*2.4,ot=T0.cx*Math.sin(V)+T0.cz*Math.cos(V),ct=-T0.ax*Math.sin(V)-T0.az*Math.cos(V),J=Math.min(ot<0?($-2.13)/-ot:1,ct<.75*Math.max(ot,0)?Nc(W,$)/(.75*Math.max(ot,0)-ct):1),K=Math.min(O*g(_,.81,1.06),J*.81);Ws.set(H,V,g(_,-.24,.24),"YXZ"),Fs.compose(As.set(N,.104-.06*Y,tt),dn.setFromEuler(Ws),Ks.set(K*1.94,K,K));const st=new A0(.126,.227,.181).lerp(new A0(.095,.12,.048),Y**3);f.add(Fs,st.multiplyScalar(g(_,.68,1.34)))}}}{const _=Kt(220654),W=Kt(220454),$=(Y,H,V)=>(E(Y.x,Y.y,Y.z,H.x,H.y,H.z,V,V*.5),H),O=new ft,N=(Y,H,V=!1,ot=1)=>{$(Y,H,.004);const ct=W()*Math.PI*2,J=Math.ceil(5*Math.sqrt(P));for(let K=0;K<J;K++){O.lerpVectors(Y,H,(K+.55)/J);for(let st=0;st<3;st++){const U=se(W,2).multiplyScalar(ot*g(W,.86,1.48));U.r*=1.18,M0(h,O.x,O.y,O.z,g(W,.51,1.83),ct+2.094*st+1.04*K,g(W,-.54,.54),g(W,.075,.138),U)}}if(V){const K=new A0(.85,.046,.068);for(let st=0;st<4;st++)O.lerpVectors(Y,H,1-.053*st),M0(d,O.x,O.y,O.z,g(W,.4,1.6),ct+2.4*st,.18,g(W,.023,.035),K.clone().multiplyScalar(g(W,.81,1.25)))}},{inset:tt,height:B=.9}=K1;for(const Y of K1.edges){const{len:H,point:V}=rn[Y],ot=H-(Y===2?.7:Y===8?1.06:.18);for(let ct=Y===4?.7:.25;ct<ot;ct+=g(_,.12,.28)){const[J,K]=V(ct,tt+g(_,-.16,.16)),st=new ft(J,Co+B-.17,K),U=Y===6?H-ct:Y===7?ct:2,Q=.27+.73*ae.smoothstep(U,.17,.98),lt=(Y===2&&ct>.52?.26:.15)*_(),ht=$(st,st.clone().add(new ft(.03,(.16+lt)*Q,.01)),.009);for(let gt=0;gt<6;gt++){const dt=gt*2.4+ct,xt=gt%2===0,pt=xt?st.clone().lerp(ht,.26+.1*gt):ht,ut=pt.clone().add(new ft(.13*Math.cos(dt),(g(_,.04,.19)+(xt?.06:0))*Q,.13*Math.sin(dt)));N(pt,ut,!1,xt?.66:.93)}}}for(const Y of No.shrubs){if(Y.kind!=="oleander")continue;const[H,V]=Y.at,ot=Y.scale,ct=new ft(H,Co-.02,V);for(let J=0;J<11;J++){const K=J*2.4,st=ot*g(_,.06,.36),U=$(ct,new ft(H+st*Math.cos(K),Co+ot*g(_,.89,1.33),V+st*Math.sin(K)),.017);j(U.x,U.y,U.z,.16*ot,1.15);for(let Q=0;Q<12;Q++){const lt=K+Q*2.4,ht=ot*g(_,.09,.27),gt=U.clone().add(new ft(ht*Math.cos(lt),ot*g(_,.05,.3),ht*Math.sin(lt)));N(U,gt,_()<.14)}}}for(const Y of[2,4]){const{point:H,len:V}=rn[Y],ot=Kt(220600+Y),ct=(J,K,st)=>{const[U,Q]=H(Y===2?V-J:J,tt+K);return new ft(U,Co+st,Q)};for(let J=0;J<15;J++){const K=J*2.4,st=.2+.046*J,U=$(ct(.62,0,st-.09),ct(.5,.14*Math.sin(K),st+.052),.008);for(let Q=0;Q<6;Q++){const lt=st+g(ot,.08,.23);N(U,ct(g(ot,.43,.55),g(ot,-.21,.21),lt))}}}}{const _=Kt(22060409),W=Kt(22060410),$=(pt,ut,bt,Wt)=>{const[qt,Xt]=rn[pt].point(ut,bt);return new ft(qt,Co+Wt,Xt)},O=(pt,ut,bt)=>(E(pt.x,pt.y,pt.z,ut.x,ut.y,ut.z,bt,bt*.65),ut),N=new A0(.75,.031,.038),tt=new A0(.51,.57,.96),B=(pt,ut,bt,Wt,qt)=>{O(pt,ut,.0045);const Xt=Math.ceil(5*Math.sqrt(P)),Ot=new ft,Ut=se(W,W()<.55?2:1).multiplyScalar(g(W,.79,1.46));Ut.r*=1.31,Ut.g*=.77;for(let s0=0;s0<Xt;s0++){Ot.lerpVectors(pt,ut,(s0+.7)/Xt);for(const W0 of[-1,1])M0(u,Ot.x,Ot.y,Ot.z,Wt+g(W,-.46,.46),bt+W0*g(W,.31,1.22),g(W,-.55,.55),g(W,.068,.099),Ut.clone().multiplyScalar(g(W,.83,1.32)));qt&&s0>=Xt-3&&M0(d,Ot.x,Ot.y,Ot.z,g(W,.64,1.66),bt+g(W,-1.3,1.3),s0*1.4,g(W,.025,.046),qt)}};for(const[pt,ut,bt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:Wt,dz:qt}=rn[pt],Xt=Math.atan2(-qt,Wt),Ot=$(pt,ut,.43,g(_,.27,.51)),Ut=O(Ot,$(pt,ut,.075,g(_,.213,.285)),.011),s0=g(_,-.074,.074),W0=O(Ut,$(pt,ut+s0,-.104,.182),.008);for(const m0 of[-1,0,1]){const F0=ut+s0+m0*g(_,.062,.126),$0=.06+bt+(m0===0?0:g(_,.015,.074));B(W0,$(pt,F0,-.15,$0),Xt+m0*.75,g(_,1.43,2.46)+(.075-bt)*4)}}const Y=No.shrubs.find(pt=>pt.id==="np-terrace-oleander-1"),[H,V]=Y.at,ot=Kt(22061125),ct=new ft(H,Co-.02,V);for(let pt=0;pt<11;pt++){const ut=pt*2.4,bt=g(ot,.1,.355),Wt=g(ot,1.31,1.87),qt=(s0,W0)=>new ft(H+s0*Math.cos(ut),Co+W0,V+s0*Math.sin(ut)),Xt=O(ct,qt(bt*.45,.79),.023),Ot=O(Xt,qt(bt,Wt-.3),.015),Ut=O(Ot,qt(bt*.91,Wt),.009);for(let s0=0;s0<12;s0++){const W0=Ot.clone().lerp(Ut,s0/11),m0=ut+s0*2.4,F0=g(ot,.1,.207),$0=W0.clone().add(new ft(F0*Math.cos(m0),g(ot,.033,.208),F0*Math.sin(m0)));B(W0,$0,Math.PI/2-m0,g(ot,.46,1.53),s0>5&&ot()<.26?N:void 0)}}const J=rn[16],K=Math.atan2(J.dz,-J.dx),st=(pt,ut,bt=.32)=>$(16,J.len+pt,bt,ut);let U=st(.37,-.02);const Q=Kt(22060438);for(let pt=1;pt<=11;pt++){const ut=1.91*(pt+g(Q,-.23,.16))/11,bt=U;U=O(bt,st(.37+.063*Math.sin(pt*1.6),ut),.026-.0014*pt);for(let Wt=0;Wt<5;Wt++){const qt=(pt*5+Wt)*2.4,Xt=g(Q,.68,1),Ot=bt.clone().lerp(U,g(Q,.08,.97)),Ut=.37+.215*Xt*Math.cos(qt),s0=.39+.133*Xt*Math.sin(qt),W0=Math.min(1.95,Ot.y-Co+g(Q,.06,.26)),m0=st(Ut,W0,s0);B(Ot,m0,K+qt,.81);for(const F0 of[-1,1]){const $0=st(Ut+F0*g(Q,.036,.084),Math.min(2.04,W0+g(Q,-.075,.174)),s0+g(Q,-.035,.047));B(m0,$0,K+qt+F0*.83,g(Q,.48,1.88),pt>3&&Q()<.44?tt:void 0)}}}for(let pt=1;pt<=9;pt++){const ut=.37-.16*pt;U=O(U,st(ut,2.025+.024*Math.sin(pt)),.011);for(let bt=0;bt<5;bt++){const Wt=st(ut+g(_,-.11,.08),g(_,1.78,2.04),g(_,.285,.47));B(U,Wt,K+g(_,-1.51,1.51),2.16,_()<.24?tt:void 0)}}const lt=Kt(22060960),ht=Kt(22060961),gt=st(.54,-.025,.59),dt=new A0(.93,.92,.92);for(const[pt,ut,bt,Wt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const qt=O(gt,st(pt,ut,bt),.012+.018*Wt);j(qt.x,qt.y,qt.z,Wt*.72,1.23);const Xt=g(lt,-.087,.085);for(let Ot=0;Ot<17;Ot++){const Ut=Ot*2.4+ut*7,s0=g(lt,-.6,1),W0=Wt*Math.sqrt(1-s0*s0)*g(lt,1.04,1.38),m0=st(pt+W0*Math.cos(Ut)+Xt*s0,ut+Wt*s0*1.38,bt+W0*Math.sin(Ut)),F0=ut>.36&&lt()<(ut>1?.64:.29);if(B(qt,m0,K+Ut,g(lt,.48,1.54),F0?lt()<.35?dt:tt:void 0),F0&&s0>-.35){const $0=m0.clone().sub(qt).normalize(),_0=ht()<.42?4:2;for(let O0=0;O0<_0;O0++){const j0=Ut+O0*2.4,L0=m0.clone().addScaledVector($0,g(ht,.024,.041));L0.x+=.021*Math.cos(j0),L0.z+=.021*Math.sin(j0),L0.y+=g(ht,-.012,.012),O(m0,L0,.0018),M0(d,L0.x,L0.y,L0.z,g(ht,.62,1.63),j0,g(ht,-.55,.55),g(ht,.028,.042),ht()<.49?dt:tt)}}}}const xt=Kt(22040670);for(const{joint:pt,side:ut,node:bt}of Q0){const Wt=pt.y>3.81,qt=pt.y<2.87,Xt=ut<0?.024:-.114,Ot=O(pt,bt(Xt,pt.y+.063,.28),.013);if(Wt||qt){const Ut=O(Ot,bt(.16,pt.y+.034,.47),.009),s0=Wt?.134:.107;j(Ut.x,Ut.y,Ut.z,s0,.92);for(let W0=0;W0<19;W0++){const m0=W0*2.4,F0=bt(.21+.162*Math.cos(m0),pt.y+g(xt,-.034,.144),.52+.172*Math.sin(m0));B(Ut,F0,m0,g(xt,.5,1.79))}}for(let Ut=0;Ut<12;Ut++){const s0=g(xt,-.052,.207),W0=Wt||qt?g(xt,.064,.42):Xt+g(xt,-.032,.022),m0=bt(W0,pt.y+s0,g(xt,.35,.62));O(Ot,m0,.005);const F0=Math.ceil(8*Math.sqrt(P)),$0=(Wt||pt.y>3.46||qt)&&xt()<(Wt?.72:.28),_0=Ut*2.4;for(let O0=0;O0<F0;O0++){const j0=Ot.clone().lerp(m0,(O0+.72)/F0);M0(u,j0.x,j0.y,j0.z,g(W,.48,1.91),_0+2.4*O0,g(W,-.63,.63),g(W,.058,.088),se(W,1)),O0%2===0&&M0(u,j0.x,j0.y,j0.z,g(W,.9,2.19),_0+2.4*O0+Math.PI,g(W,-.55,.55),g(W,.059,.087),se(W,2)),$0&&O0>=F0-3&&M0(m,j0.x,j0.y,j0.z,W()*6,_0+2.4*O0,W()*6,g(W,.04,.059),rs(W))}}}}for(const[_,W]of E1.entries()){const $=Kt(31692207+_),O=Kt(22073169+_),N=W.map(([dt,xt])=>new co(dt,xt)),tt=N.slice(1).map((dt,xt)=>dt.clone().sub(N[xt]).normalize()),B=N.map((dt,xt)=>{const pt=tt[Math.max(xt-1,0)],ut=tt[Math.min(xt,tt.length-1)],bt=1/(1+pt.dot(ut));return new co(-pt.y-ut.y,pt.x+ut.x).multiplyScalar(bt)}),Y=[{p:N[0],offset:B[0],s:0}];let H=0;for(let dt=0;dt<tt.length;dt++){const xt=N[dt].distanceTo(N[dt+1]),pt=Math.ceil(xt/.094);for(let ut=1;ut<=pt;ut++)Y.push({p:N[dt].clone().lerp(N[dt+1],ut/pt),offset:B[dt].clone().lerp(B[dt+1],ut/pt),s:H+xt*ut/pt});H+=xt}const V=Kt(31690344+_),ot=Array.from({length:Math.ceil(H/.54)+2},()=>V()),ct=Y.map(({s:dt})=>{const xt=dt/.54,pt=Math.floor(xt),ut=ae.lerp(ot[pt],ot[pt+1],ae.smoothstep(xt-pt,0,1));return{open:ut,height:.491+ut**3*(_?.104:.152)+g(V,-.014,.024),lean:g(V,-.025,.025)}}),J=Kt(31690917+_),K=Kt(31690918+_),st=(dt,xt,pt,ut)=>E(dt.x,dt.y,dt.z,xt.x,xt.y,xt.z,pt,ut,k);for(let dt=1;dt<Y.length;dt+=2+Math.floor(3*J())){const{p:xt,offset:pt,s:ut}=Y[dt],bt=pt.clone().normalize(),Wt=(W0,m0,F0)=>{const $0=ae.clamp(W0,-ut-.038,H-ut+.038);return new ft(xt.x+$0*bt.y+m0*bt.x,F0,xt.y-$0*bt.x+m0*bt.y)},qt=Wt(0,g(J,-.072,.072),.442),Xt=Wt(g(J,-.057,.057),g(J,-.082,.082),g(J,.5,.6)),Ot=g(J,.025,.041);st(qt,Xt,Ot,Ot*.84);const{open:Ut,height:s0}=ct[dt];for(let W0=0;W0<5;W0++){const m0=W0*2.4+ut+g(J,-.52,.52),F0=Math.sin(m0),$0=Math.cos(m0),_0=Wt(F0*.146,$0*.138,g(J,.558,.711)),O0=Wt(F0*.251,$0*.164,g(J,.946,1.075));st(Xt,_0,Ot*.53,.011),st(_0,O0,.011,.006);const j0=Wt(F0*.32-$0*.091,$0*.22+F0*.063,Math.max(.539,s0+g(K,-.04,.226)));st(_0,j0,.009,.004);for(let L0=0;L0<2;L0++){const U0=_0.clone().lerp(j0,g(K,.48,1)),fe=g(K,.155,.262)*(L0===0||$0>0?1:-1),Ee=F0*.287+g(K,-.19,.18),re=Wt(Ee,fe,Math.max(.515,j0.y+g(K,-.166,.123)));if(st(U0,re,.005,.002),K()<Ut*.37)continue;const pe=Math.ceil((16-5*Ut)*Math.sqrt(P));for(let he=0;he<pe;he++){const ke=U0.clone().lerp(re,g(K,.29,1)),oe=Math.min(ke.y-.468,g(K,.061,.103));M0(u,ke.x,ke.y,ke.z,g(K,.48,2.79),m0+he*2.4,K()-.5,oe,se(K,2).multiplyScalar(g(K,.18,.47)).lerp(new A0(.036,.039,.027),.41))}}}}const U=new Vo(2,2,2,Y.length-1,8,8).toNonIndexed(),Q=U.getAttribute("position");for(let dt=0;dt<Q.count;dt++){const xt=Math.round((Q.getX(dt)+1)*.5*(Y.length-1)),{p:pt,offset:ut,s:bt}=Y[xt],Wt=.5*(Q.getY(dt)+1),qt=Q.getZ(dt),Xt=Math.min(bt,H-bt),Ot=1-ae.smoothstep(Xt,0,.32),Ut=ae.smoothstep(Wt,0,.28),{height:s0,lean:W0,open:m0}=ct[xt],F0=s0+.042*qt*qt+qt*(W0+.034*m0),$0=.134+W0*(1-Wt)+Ut*(.109+.015*Math.sin(8*bt+2*qt)+.012*Math.sin(25*bt+9*Wt)-.029*Wt**7),_0=$0*Math.sqrt(Math.max(0,1-qt*qt))*Ot,O0=(_===0&&bt<H*.5?.098:.153)*(1-ae.smoothstep(Xt,0,.68)),j0=bt<H*.5?O0-_0:_0-O0,L0=bt<H*.5?tt[0]:tt[tt.length-1],U0=1.382+.031*Math.sin(3.42*bt+_)+.022*Math.cos(10*bt+qt)-.054*qt**6-.046*Ot;Q.setXYZ(dt,pt.x+L0.x*j0+ut.x*qt*$0,F0+(U0-F0)*Wt,pt.y+L0.y*j0+ut.y*qt*$0)}U.computeVertexNormals(),p.push(U);const lt=new gs,ht=new ft,gt=new ft;for(let dt=0;dt<Q.count;dt+=3){lt.setFromAttributeAndIndices(Q,dt,dt+1,dt+2),lt.getNormal(ht);const xt=-(ht.x*T0.ax+ht.z*T0.az),pt=Math.floor(lt.getArea()*(ht.y<-.6||xt<-.33?154:694)*P+$());for(let ut=0;ut<pt;ut++){gt.lerpVectors(lt.a,lt.b,$()).lerp(lt.c,1-Math.sqrt($()));const bt=.5+.3*Math.sin(4*gt.x+6*gt.z)+.2*Math.cos(10*gt.z+7*gt.x),Wt=Math.sin(14*gt.x+7*gt.z-13*gt.y),qt=$()<.067+.12*bt+.163*Math.max(0,ht.y),Xt=Oe(gt,qt,$(),!0);Xt.multiplyScalar((.27+.47*gt.y)*(.52+.86*bt)*(.92+.15*Wt));const Ot=(qt?.84:1.79)+.44*Wt+g($,-.61,.61),Ut=Math.atan2(ht.x,ht.z)+.78*Wt+g($,-.89,.89),s0=Math.min(gt.y-.47,qt?g($,.034,.066):g($,.042,.087));if(M0(xt>.43||qt?Ye:u,gt.x,gt.y,gt.z,Ot,Ut,g($,-.93,.93),s0,Xt),!_&&gt.y>1.09&&ht.y>.26&&O()<.008){const W0=gt.clone().addScaledVector(ht,.065);st(gt,W0,.003,.002);const m0=Math.atan2(ht.x,ht.z);M0(d,W0.x,W0.y,W0.z,g(O,.48,1.37),m0,0,g(O,.044,.062),new A0(.67,.013,.025))}}}}{const _=_e([-165.46,31.77],[3.83,-2.46]),W=(ot,ct,J,K)=>[...V0(x0,...vt(_,ot,-J)),ct,K],$=Pt([W(3.49,qs-.01,.289,.052),W(3.63,.91,.291,.045),W(3.71,1.31,.248,.039),W(3.96,1.77,.24,.046),W(3.86,2.11,.225,.037),W(3.73,2.48,.254,.043),W(3.38,2.68,.29,.031),W(3.11,2.77,.291,.027),W(2.86,2.79,.281,.023),W(2.72,2.96,.274,.019),W(2.23,3.04,.28,.015),W(1.9,3.18,.31,.009),W(1.47,2.95,.27,.004)]),O=Kt(31673169),N=Kt(31673170),tt=(ot,ct,J)=>E(ot.x,ot.y,ot.z,ct.x,ct.y,ct.z,J,J*.48,k),B=$.getPoint(.25),Y=Pt([[...V0(x0,B.x,B.z),B.y,.034],W(4.11,1.98,.182,.029),W(4.16,2.26,.192,.026),W(4.01,2.53,.243,.022),W(3.86,2.81,.269,.019),W(3.49,3.01,.291,.016),W(3.16,3.24,.312,.012),W(2.64,3.14,.29,.008),W(2.01,3.28,.32,.005)]),H=Kt(31672207),V=Kt(3167391);for(const[ot,ct]of[[$.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[$.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[Y.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[$.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const J=Pt([[...V0(x0,ot.x,ot.z),ot.y,.019],...ct.map(([K,st,U],Q)=>W(K,st,U,.016-.003*Q))]);for(let K=0;K<13;K++){const st=J.getPoint((K+.6)/13),[U,Q]=V0(_,st.x,st.z),[lt,ht]=vt(_,Math.max(1.31,U+g(V,-.225,.17)),Q-g(V,.01,.178)),gt=new ft(lt,st.y+g(V,-.1,.236),ht);if(tt(st,gt,.005),!(K<3||V()<.23))for(let dt=0;dt<Math.ceil(23*P);dt++){const xt=st.clone().lerp(gt,g(V,.23,1));M0(v,xt.x,xt.y,xt.z,g(V,.55,2.6),dt*2.4+K,V()-.5,g(V,.056,.108),se(V,1).multiplyScalar(g(V,.58,1.16)))}}}Pt([W(3.57,qs-.01,.329,.029),W(3.81,.91,.297,.023),W(3.92,1.24,.318,.02),W(3.9,1.58,.295,.026),[...V0(x0,B.x,B.z),B.y,.027]]);for(const[ot,ct]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[$.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[Y.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[$.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[$.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[$.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const J=ot.y>2.4,K=Pt([[...V0(x0,ot.x,ot.z),ot.y,J?.019:.008],...ct.map(([st,U],Q)=>W(st,U,U>3.3?.448:.312,.004+(J?.014:.004)*(1-(Q+1)/ct.length)))]);for(let st=0;st<ct.length*2;st++){const U=K.getPoint((st+1)/(2*ct.length)),[Q,lt]=V0(_,U.x,U.z),[ht,gt]=vt(_,Math.min(4.47,Math.max(J?1.27:3.58,Q+(st%2?1:-1)*g(H,.095,.273))),lt-g(H,.043,.109)),dt=new ft(ht,Math.min(4.02,U.y+g(H,-.084,.23)),gt);if(tt(U,dt,J?.006:.003),!J)continue;const xt=Math.ceil(14*P);for(let pt=0;pt<xt;pt++){const ut=U.clone().lerp(dt,(pt+.5)/xt);M0(u,ut.x,ut.y,ut.z,g(H,.43,2.5),st+pt*2.4,H()*6,g(H,.054,.104),se(H,1).multiplyScalar(.73)),Q<1.72&&pt>=xt-4&&M0(m,ut.x,ut.y,ut.z,H()*6,pt*2.4,H()*6,g(H,.039,.064),rs(H).multiplyScalar(.68))}}}for(const[ot,ct,J]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const K=Y.getPoint(ot),[st,U]=V0(_,K.x,K.z),Q=(ht,gt,dt)=>{const[xt,pt]=vt(_,st+ht,U-dt);return new ft(xt,Math.min(3.34,K.y+gt),pt)},lt=Q(.66*ct,.45*J,.044);tt(K,lt,.005);for(let ht=0;ht<6;ht++){const gt=Q(ct+g(H,-.11,.11),J+g(H,-.13,.09),g(H,.05,.17));tt(lt,gt,.003);for(let dt=0;dt<Math.ceil(9*P);dt++){const xt=lt.clone().lerp(gt,H());M0(h,xt.x,xt.y,xt.z,g(H,.78,2.4),dt*2.4+ht,H()*6.28,g(H,.067,.106),se(H,1))}if(ot>.84)for(let dt=0;dt<5;dt++){const xt=gt.clone().lerp(lt,g(H,0,.29));M0(m,xt.x,xt.y,xt.z,H()*6,2.4*dt,H()*6,g(H,.041,.063),new A0(.58,.038,.171).multiplyScalar(g(H,.74,1.29)))}}}for(let ot=0;ot<22;ot++){const ct=$.getPoint(.46+.54*ot/22),[J,K]=V0(_,ct.x,ct.z),st=(gt,dt,xt)=>{const[pt,ut]=vt(_,Math.min(4.24,J+gt),K-xt);return new ft(pt,Math.min(3.36,ct.y+dt),ut)},U=ot%3===0?1:-1,Q=J>3.72?.21:.45,lt=st(U*g(O,.04,.18),g(O,.055,.27),g(O,.025,.075));tt(ct,lt,.006);const ht=ot>7&&O()<.35;for(let gt=0;gt<4;gt++){const dt=st(U*g(O,.13,Q),g(O,J>3?.15:-.14,.52),g(O,.045,.171));tt(lt,dt,.003);const xt=Math.ceil(10*P);for(let pt=0;pt<xt;pt++){const ut=lt.clone().lerp(dt,(pt+.72)/xt);M0(h,ut.x,ut.y,ut.z,g(N,.45,2.57),pt*2.4+ot,N()*6.28,g(N,.064,.105),se(N,1)),ht&&pt>=xt-2&&M0(m,ut.x,ut.y,ut.z,N()*6,pt*2.4,N()*6,g(N,.033,.054),rs(N))}}}}{const _=Kt(317029740),W=(ct,J,K)=>{const[st,U]=vt(T0,ct,J);return new ft(st,K,U)},$=(ct,J,K)=>(E(ct.x,ct.y,ct.z,J.x,J.y,J.z,K,K*.57),J),O=(ct,J,K)=>{const st=_()*Math.PI*2;for(let U=0;U<5;U++){const Q=K?new A0(.145,.196,.057):new A0(.04,.086,.041);M0(v,ct.x,ct.y,ct.z,g(_,.68,2.19),st+U*2.4,g(_,-.68,.68),J*g(_,.67,1.19),Q.multiplyScalar(g(_,.68,1.43)))}},N=(ct,J,K)=>{const st=ct.clone().lerp(J,.58);st.y+=.082,$(ct,st,.009),$(st,J,.006);for(let U=0;U<9;U++){const Q=U<4?ct.clone().lerp(st,.19+.2*U):st.clone().lerp(J,(U-4)*.25),lt=U*2.4+_(),ht=Q.clone().add(new ft(K*Math.cos(lt),g(_,-.105,.146),K*Math.sin(lt)));if($(Q,ht,.003),O(ht,.125,U>6),O(ht.clone().lerp(Q,.52),.103,!1),U<3||_()<.2)continue;const gt=new A0(g(_,.42,.78),.021,g(_,.3,.62));for(let dt=0;dt<Math.ceil(6*Math.sqrt(P));dt++){const xt=ht.clone().lerp(Q,g(_,0,.46));xt.x+=g(_,-.033,.033),xt.z+=g(_,-.032,.032),M0(m,xt.x,xt.y,xt.z,g(_,.33,2.66),dt*2.4,_()*6,g(_,.029,.055),gt.clone().multiplyScalar(g(_,.66,1.34)))}}},tt=W(-.152,-1.31,2.285),B=W(.064,-1.128,2.62),Y=W(-.205,-1.745,2.285);for(const[ct,J,K]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])N(J<-1.69?Y:tt,W(ct,J,K),.139);for(const[ct,J,K]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])N(B,W(ct,J,K),.115);N(W(.005,1.16,2.555),W(-.15,1.49,2.83),.15);for(let ct=0;ct<17;ct++){const J=2.4*ct,K=W(-.38,-1.79,.013),st=$(K,W(-.44-.173*Math.cos(J),-1.79+.27*Math.sin(J),g(_,.119,.314)),.007);O(st,.112,!0),O(st.clone().lerp(K,.36),.1,!1)}const H=(ct,J,K,st,U)=>{const Q=W(ct,J,K),lt=$(Q,W(ct+.019,J-.035,K+.36*U),.023);for(let ht=0;ht<23;ht++){const gt=ht*2.4,dt=st*g(_,.36,1),xt=W(ct+dt*Math.sin(gt),J+dt*Math.cos(gt),K+U*g(_,.45,1));$(lt,xt,.006);for(let pt=0;pt<4;pt++)O(xt.clone().lerp(lt,.19*pt),.105,ht%4===0)}};H(-.49,-3.975,0,.276,.397),H(-.55,-4.53,0,.33,.534),H(-.43,-1.78,.015,.213,.295),H(1.255,1.077,.318,.138,.805),H(1.835,1.073,.318,.127,1.08),H(2.186,1.081,.318,.13,.916),N(Y,W(-.345,-2.351,2.139),.123),N(Y,W(-.426,-1.958,2.43),.154),N(B,W(.224,-.465,2.736),.099);const V=Kt(3170175),ot=(ct,J,K)=>{const st=ct.clone().lerp(J,.61);st.y+=g(V,.024,.079),$(ct,st,.009),$(st,J,.005);const U=Math.ceil(19*Math.sqrt(P));for(let Q=0;Q<U;Q++){const lt=st.clone().lerp(J,V()),ht=Math.min(lt.y-.51,g(V,.043,.082)),gt=new A0(.058,.078,.043).multiplyScalar(g(V,.27,.94));M0(Ye,lt.x,lt.y,lt.z,g(V,1.37,2.66),K+g(V,-1.25,1.25),V()-.5,ht,gt)}};for(let ct=0;ct<9;ct++){const J=-.52-.371*ct,K=1.77+g(_,-.045,.045),st=$(W(J,K,.455),W(J+.05,K-.026,.637),g(_,.021,.038));for(let U=0;U<(ct===5?1:4);U++){const Q=W(J+g(V,-.16,.1),g(V,1.368,1.465),g(V,.558,.686));ot(st,Q,Math.atan2(-T0.cx,-T0.cz))}for(let U=0;U<5;U++){const Q=W(J+g(_,-.2,.2),K+g(_,-.22,.24),g(_,.73,.88));$(st,Q,.014),U%2===0&&O(Q,.078,!1)}}for(let ct=0;ct<5;ct++){const J=1.57+ct*.099,K=W(-3.55-.107*Math.sin(ct*.79),J,.45),st=$(K,W(-3.671,J+g(_,-.074,.074),g(_,.53,.608)),.028);for(let U=0;U<4;U++){const Q=$(st,W(g(_,-3.88,-3.61),J+g(_,-.122,.122),g(_,.69,.79)),.016);U%2&&O(Q,.084,!1);const lt=(ct+_())*Math.PI/5,ht=W(-3.6-.318*Math.sin(lt),1.775-.315*Math.cos(lt),g(_,.55,.68));$(st,ht,.007),ct!==2&&U%2&&ot(st,ht,Math.atan2(-T0.ax,-T0.az));const gt=Math.ceil((ct===2?5:16)*Math.sqrt(P));for(let dt=0;dt<gt;dt++){const xt=ht.clone().lerp(st,g(_,0,.56));M0(Ye,xt.x,xt.y,xt.z,g(_,.32,2.46),dt*2.4,_()-.5,Math.min(g(_,.056,.09),xt.y-.51),se(_,1).multiplyScalar(g(_,.37,.83)))}}}}c.add(Ye.build("elena-gate-hedge"));const fl=[h.build("leaves"),u.build("hedge-leaves"),v.build("big-leaves"),m.build("bougainvillea"),d.build("flowers"),l.build("fan-palms"),i.build("feather-palms"),f.build("blades"),r.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Bt.build("elena-straps")];if(S.vertexCount){const _=new Ae(S.build(),t.ironBlack);_.castShadow=!0,_.receiveShadow=!0,c.add(_)}for(const _ of fl)_&&c.add(_);const Vn=(_,W,$)=>{if(!_.length)return;const O=Vs(_),N=new Ae(O,W);N.castShadow=!0,N.receiveShadow=!0,N.name=$,c.add(N)};return Vn(M,t.bark,"trunks"),k.length&&Vn(k,I1(new A0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),da.push(...$t),Vn(da,I1(new A0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Vn(A,t.palmBark,"palm-trunks"),Vn(T,t.foliageCore,"hedge-cores"),Vn(p,t.foliageCore,"foliage-cores"),Vn(w,t.soilMound,"soil-mounds"),{group:c,obstacles:I,emitters:G}}function Vs(t){const o=[],e=[],n=[],s=[];for(const a of t){const h=(a.index,a),u=o.length/3,v=h.getAttribute("position"),m=h.getAttribute("normal"),d=h.getAttribute("uv");for(let l=0;l<v.count;l++)o.push(v.getX(l),v.getY(l),v.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),d?n.push(d.getX(l),d.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+u);else for(let l=0;l<v.count;l++)s.push(u+l);a.dispose()}const c=new Fo;return c.setAttribute("position",new Ze(o,3)),c.setAttribute("normal",new Ze(e,3)),c.setAttribute("uv",new Ze(n,2)),c.setIndex(o.length/3>65535?new o2(s,1):new s2(s,1)),c.computeBoundingSphere(),c}let no=[],Aa=[];function ys(t,o,e,n,s=28){const c=new Yr(t.map(([a,h])=>new co(a,h)),s);return c.translate(o,e,n),c}function jr(t,o,e=0){for(const n of Ts)if(Ln(n,t,o).d<=n.hw+e)return!0;for(const n of Zo)if(hs(n,t,o,e))return!0;return t>De.x0-e&&t<De.x1+e&&o>De.z0-e&&o<De.z1+e}function _f(){const t=[];for(const e of Ts)for(const n of A5(e,e.front))t.push([is(n)]);t.push([is(Be(x0,-2.6,ds+.01,-Y0-.3,Y0+.3))]);for(const{side:e,bays:n}of Oa)for(const s of n)t.push([is(Be(x0,s-fa/2-.04,s+fa/2+.04,e*(Y0+.25),e*(Y0+Va+.12)))]);t.push([is(Be(x0,ro.a0,ro.a1,-ro.hw,ro.hw))]),t.push([is(Be(x0,Eo.a0-.01,Eo.a1+.3,-1.7-.32,Eo.hw+.32))]),t.push([is(Be(xo,-1,Ko+1.05,-Je-.3,Je+.3))]),t.push([is([[De.x0,De.z0],[De.x1,De.z0],[De.x1,De.z1],[De.x0,De.z1]])]);for(const e of Sc)t.push([is(e)]);t.push([is(x2)]),t.push([is(Be(W1,-.4,4.55,-.6,.6))]),t.push([is(Be(ho,-1.2,us+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([is(o)]),t}function is(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function $i(t,o,e){for(const n of t){if(!io(o,e,n[0]))continue;let s=!1;for(let c=1;c<n.length;c++)io(o,e,n[c])&&(s=!0);if(!s)return!0}return!1}function _o(t){return(o,e,n,s,c,a,h)=>{const u=(e+n)/2,v=(s+c)/2,m=t.p[0]+t.d[0]*u+t.n[0]*v,d=t.p[1]+t.d[1]*u+t.n[1]*v;o.obox(m,d,t.d[0],t.d[1],Math.abs(n-e),Math.abs(c-s),a,h)}}function Gf(t){const o=No.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,c=Math.cos(s),a=Math.sin(s),h=o.height+.963-.82;t.painted.obox(e,n,c,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],v=(l,i)=>new ft(e+c*l+a*i,h+.3,n-a*l+c*i),m=18;for(const l of[-.48,.48]){const i=v(l,0),f=ys(u,i.x,h,i.z,m),{position:r,normal:p,uv:w}=f.attributes,b=t.painted.vertexCount;for(let z=0;z<r.count;z++)t.painted.vertex([r.getX(z),r.getY(z),r.getZ(z)],[p.getX(z),p.getY(z),p.getZ(z)],w.getX(z),w.getY(z));const x=f.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));f.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:m},(k,A)=>{const T=2*Math.PI*A/m;return[i.x+z*Math.sin(T),i.z+z*Math.cos(T)]});t.painted.horizontal(M,h+y,S)}}const d=[v(-.48,.41),v(-.48,.5),v(.48,.5),v(.48,.41)];for(const l of d.slice(1,3))no.push(new Ea(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<d.length;l++)no.push(new Cn(new a2(d[l-1],d[l]),1,.022,8,!1))}function Df(t,o,e,n,s,c){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],h=a(e,.02),u=a(n,.02),v=a(n,c),m=a(e,c),d=s-c*.38;t.awning.quad([h[0],s,h[1]],[m[0],d,m[1]],[v[0],d,v[1]],[u[0],s,u[1]]),t.awning.quad([m[0],d,m[1]],[m[0],d-.2,m[1]],[v[0],d-.2,v[1]],[v[0],d,v[1]]);const l=_o(o);for(const i of[e+.05,n-.05])l(t.ironB,i-.01,i+.01,0,c,d-.02,d)}function Wf(t,o,e,n,s){const c=_o(o),a=s/2;js(t,c,e,.85,n+.1,n+2.15),c(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])c(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);c(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)c(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){c(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let r=.08;r<.9;r+=.12)c(t.ironB,e+f*a-.009,e+f*a+.009,r-.009,r+.009,n,n+.95)}if(Fc(o))return;const h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=n+2.55,v=h(e-a-.15,0),m=h(e+a+.15,0),d=h(e+a+.15,1.15),l=h(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[d[0],u-.42,d[1]],[m[0],u,m[1]],[v[0],u,v[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),t.soffit.quad([v[0],u-.05,v[1]],[m[0],u-.05,m[1]],[d[0],u-.46,d[1]],[l[0],u-.46,l[1]]),c(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const f of[-1,1])c(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,u-.5,u-.42),c(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,u-1.1,u-.42)}function jf(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new _1(t);return e.colorSpace=Tc,e.anisotropy=4,ce({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function vr(t,o,e,n,s=t.pane){const c=n-.51,[a,h]=vt(o,e,0);for(const u of[-.077,.077])for(const v of[-.077,.077])Me(t.ironB,o,e+u-.006,e+u+.006,v-.006,v+.006,c,c+.245);if(o===x0){no.push(ys([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,c+.202,h));for(const[d,l]of[[.252,.132],[.28,.084],[.345,.019]])no.push(new gn(l,.004,6,24).rotateX(Math.PI/2).translate(a,c+d,h));const u=Be(o,e-.074,e+.074,-.074,.074);for(let d=0;d<u.length;d++){const[l,i]=u[d],[f,r]=u[(d+1)%u.length];s.quad([l,c,i],[f,c,r],[f,c+.244,r],[l,c+.244,i])}t.ironB.horizontal(Be(o,e-.083,e+.083,-.083,.083),c+.244,!1);let v=Be(o,e-.09,e+.09,-.09,.09),m=c-.012;for(const[d,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Be(o,e-d,e+d,-d,d);for(let f=0;f<4;++f){const r=(f+1)%4;t.ironB.quad([v[f][0],m,v[f][1]],[v[r][0],m,v[r][1]],[i[r][0],c-l,i[r][1]],[i[f][0],c-l,i[f][1]])}v=i,m=c-l}t.ironB.horizontal(v,m,!1)}else Me(t.pane,o,e-.074,e+.074,-.074,.074,c,c+.245);Me(t.ironB,o,e-.09,e+.09,-.09,.09,c-.012,c+.01),no.push(ys([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,c+.245,h)),o===x0?no.push(ys([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,c-.07,h)):no.push(ys([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,c-.07,h))}function Ui(t,o,e,n,s,c,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],v=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,d=v+u[0]*(n/2),l=m+u[1]*(n/2),i=[u[0]*h,u[1]*h];t.timber.obox(d,l,i[0],i[1],n,.035,s,s+.06),t.timber.obox(d,l,i[0],i[1],n,.035,c-.06,c);for(const f of[-1,1])t.timber.obox(d+u[0]*f*(n/2-.025),l+u[1]*f*(n/2-.025),i[0],i[1],.05,.035,s,c);for(let f=s+.08;f<c-.08;f+=.055)t.timber.obox(d,l,i[0],i[1],n-.08,.026,f,f+.035)}function qo(t,o,e,n,s,c,a,h=t.timber){o(h,e,e+.05,a,a+.035,s,c),o(h,n-.05,n,a,a+.035,s,c),o(h,e,n,a,a+.035,s,s+.06),o(h,e,n,a,a+.035,c-.06,c);for(let v=s+.08;v<c-.08;v+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,v,v+.035)}function kc(t,o,e,n,s,c,a,h=!1){const u=n/2+.06,v=.016,m=h?-.005:.01;for(let d=e-u+.05;d<=e+u-.04;d+=.105)o(t.ironG,d-v/2,d+v/2,a-v,a,s-.02,c+.02);for(const d of[s+.05,(s+c)/2,c-.05])o(t.ironG,e-u,e+u,a-v*1.4,a+.004,d-.012,d+.012),o(t.ironG,e-u-.01,e-u+.01,m,a,d-.01,d+.01),o(t.ironG,e+u-.01,e+u+.01,m,a,d-.01,d+.01);if(h)for(const d of[e-u,e+u])o(t.ironG,d-.008,d+.008,a-v,a,s-.02,c+.02);else for(let d=s+.2;d<c-.1;d+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,a,d-.008,d+.008),o(t.ironG,e+u-.008,e+u+.008,.02,a,d-.008,d+.008);o(t.painted,e-u-.08,e+u+.08,0,a+.07,c+.03,c+.1),o(t.painted,e-u-.04,e+u+.04,0,a+.04,c+.1,c+.15),o(t.terra,e-u-.05,e+u+.05,0,a+.05,s-.1,s-.03)}let $a=[];function el(t,o,e,n){t({obox:(c,a,h,u,v,m,d)=>$a.push([c,a,d,n])},o-.01,o+.01,0,.002,e,e+.01)}function js(t,o,e,n,s,c){const a=n/2;el(o,e,s-.11,a+.08);const h=.17;o(t.glass,e-a,e+a,-.02,.006,s,c),o(t.painted,e-a-.12,e-a,0,h,s-.02,c+.12),o(t.painted,e+a,e+a+.12,0,h,s-.02,c+.12),o(t.painted,e-a-.12,e+a+.12,0,h,c,c+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,c+.12,c+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,c),o(t.timberDark,e-a,e+a,0,.02,s+(c-s)*.62,s+(c-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,h-.02,s-.11,s-.06)}function Lf(t,o,e,n,s){const c=n/2,a=2.12,h=s()<.7?t.timber:t.timberDark;o(h,e-c,e+c,-.04,0,0,a);const u=n>1.15?2:1,v=n/u;for(let m=0;m<u;m++){const d=e-c+m*v;for(let l=0;l<3;l++){const i=.18+l*.64;o(h,d+.09,d+v-.09,0,.022,i,i+.52)}o(t.ironB,d+v*(m===0?.85:.15)-.015,d+v*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-c-.09,e-c,-.04,.1,0,a+.09),o(t.timberDark,e+c,e+c+.09,-.04,.1,0,a+.09),o(t.timberDark,e-c-.09,e+c+.09,-.04,.1,a,a+.09),o(t.painted,e-c-.24,e-c-.09,0,.2,0,a+.24),o(t.painted,e+c+.09,e+c+.24,0,.2,0,a+.24),o(t.painted,e-c-.24,e+c+.24,0,.2,a+.09,a+.24),o(t.terra,e-c-.05,e+c+.05,0,.34,0,.11),o(t.ceramic,e+c+.32,e+c+.54,0,.015,1.55,1.72),o(t.coir,e-c+.08,e+c-.08,.36,.86,0,.018),o(t.timberDark,e-c+.06,e+c-.06,.34,.36,0,.02),o(t.painted,e-c-.4,e-c-.32,0,.025,1.18,1.28),o(t.painted,e-c-.385,e-c-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+c+.3,e+c+.58,0,.1,1,1.32),el(o,e+c+.44,1,.13),o(t.ironB,e+c+.34,e+c+.54,.1,.106,1.24,1.26))}function ol(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Lr(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function sl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Rf(t,o,e){const n=_o(o),s=(i,f,r=0)=>[o.p[0]+i*o.d[0]+r*o.n[0],f,o.p[1]+i*o.d[1]+r*o.n[1]],c=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,v=e?.84:.76,m=e?.11:.98,d=m+v+(e?.3:.18),l=(i,f,r,p=r,w=o.H)=>{t.stucco.quadUV(s(f,p),s(i,r),s(i,w),s(f,w),[o.len-f,p],[o.len-i,r],[o.len-i,w],[o.len-f,w])};l(0,o.len,-.02,-.02,c),l(0,m,c),l(m+v,d,c),l(d+v,o.len,c);for(const i of[m,d]){const f=i+v;t.stucco.quad(s(i,c,u),s(i,c),s(i,a),s(i,a,u)),t.stucco.quad(s(f,c),s(f,c,u),s(f,a,u),s(f,a)),n(t.painted,i,f,u,.018,c-.036,c),t.painted.quad(s(i,c-.036),s(i,c-.036,.018),s(f,c-.036,.018),s(f,c-.036));const r=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=i+v*x/12,y=i+v*(x+1)/12,S=r(x/12),M=r((x+1)/12);l(z,y,S,M),t.stucco.quad(s(z,S,u),s(z,S),s(y,M),s(y,M,u)),t.timberDark.quad(s(y,a-.04,u),s(z,a-.04,u),s(z,S,u),s(y,M,u))}t.glass.quad(s(f,c,u),s(i,c,u),s(i,a-.04,u),s(f,a-.04,u)),n(t.timberDark,i,f,u,-.08,a-.055,a-.024),t.timberDark.quad(s(i,a-.055,u),s(i,a-.055,-.08),s(f,a-.055,-.08),s(f,a-.055,u));for(const x of[i,f-.032])n(t.timberDark,x,x+.032,u,-.08,c,a-.055);const p=e?.385:.345,w=c+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&i===m?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?f-.033-p*y:i+.033,k=-.073+p*S,A=(D,L,C)=>s(M+D*y+C*S,L,k-D*S+C*y),[T,,I]=A(0,0,0),G=_o({p:[T,I],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),P=x?f-.033:i+.033;for(const D of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const E=.036,q=(D,L,C,F)=>{G(t.timber,D,L,-.019,.019,C,F),t.timber.quad(A(D,C,-.019),A(D,C,.019),A(L,C,.019),A(L,C,-.019))};q(0,E,w,b),q(p-E,p,w,b);const j=(w+b)/2,R=e?21:11;for(const[D,L]of[[w,w+.05],[j-.03,j+.03],[b-.05,b]])q(E,p-E,D,L);for(const D of[w+.05,j+.03])for(let L=0;L<R;L++){const C=D+.003+L*(e?.0425:.041),F=E,Z=p-E;t.timber.quad(A(Z,C,.015),A(F,C,.015),A(F,C+.032,-.014),A(Z,C+.032,-.014)),t.timberDark.quad(A(F,C,.015),A(Z,C,.015),A(Z,C+.026,-.014),A(F,C+.026,-.014)),t.timberDark.quad(A(F,C+.026,-.014),A(Z,C+.026,-.014),A(Z,C+.032,-.014),A(F,C+.032,-.014))}}}}function Cf(t,o){const e=_o(o),n=(b,x,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],x,o.p[1]+b*o.d[1]+z*o.n[1]],s=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},c=2.96,a=5.16,h=o.len-.095,u=b=>o.len-.126*b,v=(b,x,z)=>{const y=E=>[n(0,E,0),n(o.len,E,0),n(u(.945),E,.945),n(0,E,.945)],[S,M,k,A]=y(x),[T,I,G,P]=y(z);b.quad(S,A,k,M),b.quad(T,I,G,P),b.quad(k,A,P,G),b.quad(A,S,T,P),b.quad(M,k,G,I)};v(t.painted,c-.17,c-.025),v(t.terra,c-.025,c),s(t.timberDark,0,h,.77,.895,a,a+.105),s(t.painted,0,h,.79,.946,a+.105,a+.21),s(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){s(t.timber,b-.05,b+.05,.78,.88,c,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const d=(b,x)=>{s(t.timber,b,x,.803,.863,c+.845,c+.89),s(t.timber,b,x,.807,.859,c+.055,c+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,c+.09,c+.845)}};let l=0;for(const b of m)d(l,b-.05),l=b+.05;d(l,h);const i=.99,f=o.H-.09,r=a+.21,p=b=>n(b*o.len/u(i),f-.085,0),w=b=>n(b,r-.085,i);t.soffit.quad(p(0),w(0),w(u(i)),p(u(i)));for(let b=0;b<17;b++){const x=u(i)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),T=n(S*o.len/u(i),f+k,0),I=n(M*o.len/u(i),f+A,0),G=n(M,r+A,i),P=n(S,r+k,i);t.eaveClay.quad(T,I,G,P);const E=n(S,r+k-.032,i),q=n(M,r+A-.032,i);t.eaveClay.quad(q,E,P,G),t.painted.quad(w(M),w(S),E,q),!b&&!y&&t.painted.quad(w(S),p(S),T,P),b===16&&y===5&&t.painted.quad(p(M),w(M),G,I)}}}function Ff(t,o,e){const n=_o(o),s=o.len;if(s<2.4)return;const c=Math.max(1,Math.floor((s-.6)/2.7)),a=s/c,h=m2.some(({facade:v})=>[o.p,o.q].every(([m,d])=>v.some(([l,i])=>Math.hypot(m-l,d-i)<.001))),u=o.H>4.5;for(let v=0;v<c;v++){const m=a*(v+.5),d=e(),l=d<.62&&e()<.55;if(!h&&d<.62?(js(t,n,m,.8,1,2),l?(qo(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),qo(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(qo(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),qo(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&d<.8&&(js(t,n,m,.5,1.45,1.95),kc(t,n,m,.5,1.45,1.95,.1)),u&&e()<.85){const i=e()<.5;sl(o.p,o.q)||(js(t,n,m,.8,3.55,4.75),i?(qo(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),qo(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(qo(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),qo(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&ol(t,n,m+.9,.3)}s>3&&e()<.6&&Lr(t,n,s-.25,o.H)}function Nf(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const c of[-1,1])t.painted.obox(o+c*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Bf(t,o,e,n){js(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Vf(t,o,e,n,s,c){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=c.p[0]+c.d[0]*e+c.n[0]*.24,h=c.p[1]+c.d[1]*e+c.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function $f(t,o,e,n,s,c){const{at:a,y:h}=cc.lamp,u=h-.12,v=h+.27,m=_o(o),d=(M,k,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*k,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*k],[l,,i]=d(0,c,u);m(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),m(t.ironB,a-.014,a+.014,.022,c+.012,u-.109,u-.085);const f=[[.018,-.29],[c-.16,-.2],[c-.04,-.13],[c,-.16],[c-.025,-.22],[c-.076,-.2],[c-.056,-.17]].map(([M,k])=>new ft(...d(0,M,u+k)));no.push(new Cn(new Mn(f),24,.011,6,!1)),no.push(ys([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,i));const r=new be,p=(M,k)=>[d(-M,c-M,k),d(M,c-M,k),d(M,c+M,k),d(-M,c+M,k)],w=p(.079,u),b=p(.142,v),x=p(.167,v+.03),z=p(.063,v+.164);for(let M=0;M<4;M++){const k=(M+1)%4;r.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new a2(new ft(...w[M]),new ft(...b[M]));no.push(new Cn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,v,v+.03],[.066,v+.164,v+.195]])m(t.ironB,a-M,a+M,c-M,c+M,k,A);no.push(ys([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,v+.195,i));const y=new Ae(r.build(),ce({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Yo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new Ae(ys([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),s.push({x:l,y:u+.11,z:i,hanging:!1})}const Uf=Yl.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Rr({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function Of(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function nl(t,o,e,n){const s=(c,a)=>new ft(t.p[0]+t.d[0]*(o+c)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+c)+t.n[1]*n);for(const c of[-1,1]){const a=s(.049*c,0),h=new Mn([s(0,-.094),a,s(0,.094)]);no.push(new Cn(h,2,.008,6,!1))}}function Hf(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function Yf(t,o,e){const n=Co,s=n+2.035,c=.6,a=.495,h=.58,u=(d,l,i)=>[o.p[0]+d*o.d[0]+l*o.n[0],i,o.p[1]+d*o.d[1]+l*o.n[1]],v=(d,l,i,f,r)=>t.painted.quad(u(d,i,r),u(d,f,r),u(l,f,r),u(l,i,r)),m=t.timberDark.seed;for(const d of[.4,2.3]){const l=Math.min(Math.max(d,c),o.len-c);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const r=l+f*a*.5;qo(t,e,r-a*.5+.004,r+a*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,r-.242,r+.242,.058,.069,n+.87,n+.928);const p=l+f*(a+h)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,n,s+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const i=f=>s-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const r=l-a+f*a/8,p=r+a/8,w=i(r),b=i(p);t.painted.quad(u(p,.11,b),u(r,.11,w),u(r,.11,s+.075),u(p,.11,s+.075)),t.painted.quad(u(p,.11,b),u(p,0,b),u(r,0,w),u(r,.11,w))}e(t.painted,l-h,l+h,-.006,.145,s+.075,s+.115),v(l-h,l+h,.11,.145,s+.075)}t.timberDark.seed=m}const Cr=jn.find(t=>t.id==="6165501UF1366N_part5").ring,ic=Cr.slice(38,42),na=jn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Ns=(t,o)=>t[0]===o[0]&&t[1]===o[1];function Xf(t){for(let o=32;o<=36;o++)if(Ns(t.p,Cr[o])&&Ns(t.q,Cr[o+1]))return!0;return!1}function Pc(t,o,e){const n=Math.hypot(o[0]-t[0],o[1]-t[1]),s=[(o[0]-t[0])/n,(o[1]-t[1])/n];return{p:t,q:o,d:s,n:[s[1],-s[0]],len:n,H:e,kind:"pool"}}const al=3.26;function Zf(t,o){const e=al,n=e+.14,s=(p,w)=>Pc(p,w,o),[c,a,h,u]=ic;for(const p of[s(c,a),s(a,h),s(h,u)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),y1(t,p);const v=s(a,h),m=_o(v),d=(p,w)=>[a[0]+p*v.d[0]+w*v.n[0],a[1]+p*v.d[1]+w*v.n[1]],l=(p,w,b)=>{const[x,z]=d(p,w);return[x,b,z]},i=(p,w,b,x,z,y)=>p.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),f=[c,a,h,u,d(4.18,1.94),d(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let p=3;p<f.length;p++){const[w,b]=f[p],[x,z]=f[(p+1)%f.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const r=(p,w,b,x,z)=>{const y=(T,I,G,P)=>[[T-.036,G],[T+.036,G],[T+.036,P],[T-.036,P]].map(([E,q])=>[p.p[0]+E*p.d[0]+q*p.n[0],I,p.p[1]+E*p.d[1]+q*p.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);_o(p)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let T=0;T<4;T++){const I=(T+1)%4;k.quad(S[T],S[I],M[I],M[T])}};r(s(na[1],na[2]),.0625,.306,.11,.173),r(s(na[2],na[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const p of[1,2.8]){const w=n+2.04;m(t.timberDark,p-.47,p+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=p+.235*b;qo(t,m,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),m(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=p+b*.5;m(t.painted,z-.03,z+.03,0,.081,n,w+.06)}m(t.painted,p-.47,p+.47,0,.081,w,w+.06),i(t.painted,p-.47,p+.47,.027,.081,w)}cl(t,v,n,[.3,2,3.81],1.82,.18)}function cl(t,o,e,n,s,c,a){const h=_o(o),u=(S,M,k)=>[o.p[0]+S*o.d[0]+M*o.n[0],k,o.p[1]+S*o.d[1]+M*o.n[1]],v=(S,M,k,A,T,I)=>S.quad(u(M,A,I),u(M,T,I),u(k,T,I),u(k,A,I)),m=n[n.length-1],d=e+2.08,l=e+2.22,i=2.06,f=a?l+a.rise:e+2.7,r=S=>f+(l-f)*S/i,p=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,s-.053,s+.053,e,d);const b=(S,M,k,A)=>{for(const I of[p,w])h(t.timberDark,S,M,k,A,I,I+.053),v(t.timberDark,S,M,k,A,I);const T=M-S<1.25&&M-S>A-k?7:10;for(let I=1;I<T;I++){const G=A-k>M-S?(S+M)/2:S+(M-S)*I/T,P=A-k>M-S?k+(A-k)*I/T:(k+A)/2;h(t.timberDark,G-.019,G+.019,P-.019,P+.019,p+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,s-.032,s+.032);for(const S of[n[0],m])b(S-.032,S+.032,0,s-.053);const x=c+3.78,z=S=>r(S)-.08,y=(S,M,k,A,T,I,G)=>{const P=[[M,A],[k,A],[k,T],[M,T]],E=P.map(([R,D])=>u(R,D,I(D))),q=P.map(([R,D])=>u(R,D,G(D)));S===t.roof&&t.roof.quad(E[0],E[1],E[2],E[3]);const j=S===t.roof?t.painted:S;j.quad(q[0],q[3],q[2],q[1]);for(let R=0;R<4;R++){const D=(R+1)%4;j.quad(q[R],q[D],E[D],E[R])}};y(t.roof,c,x,0,i,r,z),y(t.timberDark,c,x,s-.07,s+.07,z,()=>d);for(let S=0;S<7;S++){const M=n[0]+(m-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,s-.07,z,k),y(t.timber,M-.043,M+.043,s+.07,i-.018,z,k)}for(let S=0;S<18;S++){const M=c+(S+.5)*.21,k=i+.096+.008*Math.sin(4.1*S),A=(T,I,G=0)=>{const P=Math.PI*T/8;return u(M-(.098-G)*Math.cos(P),I,r(I)-.012+(.089-G)*Math.sin(P))};if(a){const T=(i-.25)/(a.courses-1);for(let I=0;I<a.courses-1;I++){const G=I*T,P=G+T+.029+.006*Math.sin(S*3.1+I),E=(q,j,R)=>{const D=Math.PI*q/8;return u(M-(.098+.006*R)*Math.cos(D),j,r(j)-.012+(.089+.022*R)*Math.sin(D))};for(let q=0;q<8;q++){const j=E(q,P,1),R=E(q+1,P,1);t.eaveClay.quad(A(q,G),A(q+1,G),R,j),t.eaveClay.quad(j,R,A(q+1,P),A(q,P))}}}for(let T=0;T<8;T++){const I=A(T,k),G=A(T+1,k),P=A(T,k,.021),E=A(T+1,k,.021),q=i-.25;t.eaveClay.quad(A(T,q),A(T+1,q),G,I),t.eaveClay.quad(P,E,A(T+1,q,.021),A(T,q,.021)),t.eaveClay.quad(I,G,E,P),t.eaveClay.quad(A(T,q,.021),A(T+1,q,.021),A(T+1,q),A(T,q))}for(const T of[0,8]){const I=A(T,k),G=A(T,k,.021),P=A(T,i),E=A(T,i,.021);T===0?t.eaveClay.quad(P,I,G,E):t.eaveClay.quad(E,G,I,P)}}}const d1=jn.find(t=>t.id==="6265201UF1366N_part3").ring,p1=jn.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),Zn=d1.slice(19,24),rl=3.24;function il(t,o){const e=_o(o),n=t.painted,s=t.timberDark,c=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l];function a(d,l,i,f,r,p,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=d+l*S,k=r-w*S*S;return[c(M,f,k),c(M,f,k+p),c(M,i,k+p),c(M,i,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(d,l,i,f,r,p=.126,w=.071,b=.105){const x=s.seed;s.seed=13,e(s,d-l,d+l,-.008,.023,i,f),s.seed=12;const z=2*l/r;for(let y=0;y<r;y++){const S=d-l+z*y+.004,M=S+z-.008;Ac(o,e,S,M,i+.024,f-.004,.022,s);const k=i+(f-i)*.426;e(s,S,M,.056,.069,k,k+.055)}s.seed=x,u(d,l,i,f,p,w,b),e(t.eaveClay,d-l,d+l,-.003,p+.017,i,i+.026)}function u(d,l,i,f,r,p,w){for(const x of[-1,1]){const z=d+x*(l+p/2);e(n,z-p/2,z+p/2,-.01,r,i,f+.055)}const b=x=>f-w*((x-d)/l)**2;for(let x=0;x<20;x++){const z=d-l+x*l/10,y=z+l/10;n.quad(c(y,r,b(y)),c(z,r,b(z)),c(z,r,f+.055),c(y,r,f+.055)),n.quad(c(y,r,b(y)),c(y,0,b(y)),c(z,0,b(z)),c(z,r,b(z)))}a(d,l,-.01,r,f+.055,.006)}function v(d){const l=s.seed;s.seed=12;const i=.875,f=qs+.15,r=f+1.9,p=r-.28,w=1.25,b=.965;u(d,i,f,r,.218,w-i,.28),a(d,w,-.01,.218,r+.061,3.5-r-.061),e(n,d-b+.01,d+b-.01,0,.34,qs,f-.03),e(t.terra,d-b,d+b,-.005,.365,f-.03,f),t.terra.quad(c(d-b,.34,f-.03),c(d-b,.365,f-.03),c(d+b,.365,f-.03),c(d+b,.34,f-.03)),e(s,d-i,d+i,-.008,.031,f,r),e(s,d-.027,d+.027,.03,.066,f,r);for(const x of[-1,1]){const z=d+x*i/2,y=d+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,qs,f);const M=i/2-.08;e(t.glass,z-M,z+M,.029,.037,f+.21,p-.09);for(const P of[z-M,z+M])e(s,P-.013,P+.013,.031,.052,f+.21,p-.09);for(const P of[f+.21,p-.09])e(s,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,E)=>{const[q,,j]=c(d+x*P,E,0);return[q,j]},A=k(.842,.084),T=k(.653,.095),I=k(.799,.513),G=k(.747,.513);for(const[P,E]of[[A,I],[G,T]]){const q=Pc(P,E,o.H),j=_o(q);Ac(q,j,.005,q.len-.005,f+.028,p-.014,-.017,s),j(s,.005,q.len-.005,-.023,.023,f+.719,f+.781)}for(const P of[f+.18,p-.25]){const[E,q]=k(.773,.513);t.ironB.obox(E,q,o.d[0],o.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],o.d[0],o.d[1],.074,.034,P,P+.086)}}s.seed=l}function m(d,l){e(n,d-.037,d+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,d-.066,d+.066,l+.083,l+.161,2.036,2.28);for(const i of[-.073,0,.073])e(n,d+i-.012,d+i+.012,l+.076,l+.168,2.03,2.29);for(const i of[1.996,2.29])a(d,.098,l+.053,l+.195,i,.034),a(d,.057,l+.072,l+.176,i+(i<2?-.032:.034),.032)}return{course:a,opening:h,lamp:m,gateEntrance:v}}function Kf(t,o,e){const{opening:n,course:s,lamp:c,gateEntrance:a}=il(t,o),h=o.len/2;if(e===25){a(h);for(const u of[-1,1])c(h+u*1.08,.218);s(h,1.295,-.01,.26,3.5,.054),s(h,1.32,-.01,.3,3.554,.055),s(h,1.294,-.01,.273,3.609,.104),s(h,1.35,-.01,.32,3.713,.066),s(h,1.269,-.01,.247,3.779,.327),s(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),s(h,.54,-.01,.158,5.431,.28),s(h,.593,-.01,.201,5.711,.072),s(h,.489,-.01,.155,5.885,.049,.085),s(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,qs,2.6,4,.129,.151,.115);for(const u of[-1,1])c(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);s(h,.985,-.01,.129,2.661,.156),s(h,1.012,-.01,.155,2.917,.047,.139),s(h,1.052,-.01,.186,2.964,.055,.15),s(h,1.096,-.01,.231,3.019,.052,.162),s(h,.085,0,.142,4.09,1.184),s(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,qs,2.62,2);s(h,h+.036,-.016,.182,3.043,.062),s(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,o.len-.126]){const v=_o(o);v(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),v(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function Jf(t,o){const e=rl,n={rise:1.17,courses:7};for(let a=0;a<Zn.length-1;a++){const h=a===1?Math.max(o,e+2.22+n.rise+.105-.55):o,u=Pc(Zn[a],Zn[a+1],h),{p:v,q:m}=u;t.painted.quad([m[0],e,m[1]],[v[0],e,v[1]],[v[0],o,v[1]],[m[0],o,m[1]]),h>o&&_o(u)(t.stucco,-.02,u.len+.02,-.22,0,o,h),y1(t,u)}const s=Pc(Zn[1],Zn[2],o),{opening:c}=il(t,s);t.terra.horizontal([...p1,...Zn.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])c(a,.443,e,e+2.055,2,.099,.052);cl(t,s,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Fc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function Qf(t,o,e,n){const s=Co,c=2.91,a=.715,h=.935,u=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*i],v=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,s,c),t.timberDark.seed=10;for(let l=0;l<4;l++){const i=n-a+l*a/2;qo(t,e,i+.004,i+a/2-.004,s+.018,c-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=v;for(const l of[-1,1]){const i=n+l*a,f=n+l*h;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,s,3)}const m=l=>c-.1*(l/a)**2;for(let l=0;l<16;l++){const i=a*(l/8-1),f=a*((l+1)/8-1),r=m(i),p=m(f);t.painted.quad(u(f,.345,p),u(i,.345,r),u(i,.345,3),u(f,.345,3)),t.painted.quad(u(f,.345,p),u(f,0,p),u(i,0,r),u(i,.345,r))}const d=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(u(-l,0,f),u(-l,i,f),u(l,i,f),u(l,0,f))};d(1.04,.915,3,3.105),d(1.165,1.018,3.105,3.18)}function td(t,o,e,n){if(!Fc(o))return;const s=3.4,c=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,c);for(const l of[-1,1]){const i=n+l*.212;qo(t,e,i-.206,i+.206,s+.008,c-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,s+1.29,s+1.35)}const a=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>c-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),f=.85*((l+1)/13-.5),r=h(i),p=h(f);t.painted.quad(a(f,p,.17),a(i,r,.17),a(i,c,.17),a(f,c,.17)),t.painted.quad(a(f,p,.17),a(f,p,0),a(i,r,0),a(i,r,.17))}const u=(l,i,f,r)=>{e(t.painted,n-l,n+l,0,i,f,r),t.painted.quad(a(-l,f,0),a(-l,f,i),a(l,f,i),a(l,f,0))};u(.61,.25,c+.17,c+.228),u(.533,.182,c+.228,c+.352),u(.688,.32,c+.352,c+.422);const v=(l,i,f)=>[a(-l,f,0),a(l,f,0),a(l,f,i),a(-l,f,i)],m=v(.56,.226,c+.422),d=v(.406,.136,c+.623);for(let l=1;l<4;l++){const i=(l+1)%4;t.painted.quad(m[l],m[i],d[i],d[l])}t.painted.quad(d[0],d[1],d[2],d[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)nl(o,n-.91+l*.12,3.755,.91)}function ed(t,o){const e=No.awnings.find(d=>d.id==="np-awning-blue-stripes"),n=_o(o),s=o.len/2,c=o.len*75/328,a=(d,l,i)=>[o.p[0]+o.d[0]*d+o.n[0]*l,i,o.p[1]+o.d[1]*d+o.n[1]*l],h=Co,u=h+e.height+e.drop,v=u+.17,m=Math.min(o.H-.35,5.54);for(const[d,l]of[[h,u-.44],[v,m]]){n(t.timberDark,s-c,s+c,-.01,.024,d,l+.105);for(let w=0;w<4;w++){const b=s-c+w*c/2;qo(t,n,b+.005,b+c/2-.005,d,l,.022)}for(const w of[-1,1]){const b=s+w*(c+.105);n(t.painted,b-.105,b+.105,-.01,.155,d,l+.12)}const i=c+.21,f=w=>l+.095*(1-((w-s)/i)**2),r=d===v?.32:.21,p=d===v?.224:.2;for(let w=0;w<16;w++){const b=s-i+w*i/8,x=b+i/8,z=f(b),y=f(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,r,y+.15),a(b,r,z+.15),a(b,r,z+p),a(x,r,y+p)),S.quad(a(x,r,y+p),a(b,r,z+p),a(b,0,z+p),a(x,0,y+p)),S.quad(a(x,r,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,r,z+.15))}for(const w of[-1,1]){const b=s+w*i;if(d===v){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(r,l+.15,l+p)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,s-c-.26,s+c+.26,-.01,.275,v-.1,v);for(const d of[v+.06,v+.76]){n(t.ironB,s-c-.08,s+c+.08,.215,.242,d,d+.026);for(const l of[-1,1]){const i=s+l*(c+.07);n(t.ironB,i-.012,i+.012,.14,.24,d,d+.026)}}for(let d=-8;d<=8;d++){const l=s+d*c/8;n(t.ironB,l-.009,l+.009,.219,.237,v,v+.78),d%2===0&&Math.abs(d)<8&&nl(o,l,v+.39,.228)}}function od(t){const o=No.arches.find(z=>z.id==="np-alley-arch"),[e,n]=o.from,[s,c]=o.to,a=Math.hypot(s-e,c-n),h=a/2,u=o.depth/2,v=(s-e)/a,m=(c-n)/a,d=(h*h+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-d+Math.sqrt(d*d-z*z),i=(v*(-184.11-s)+m*(4.2-c))/(-m*(-184.11-s)+v*(4.2-c)),f=z=>Math.max(-u,(z-h+.002)/i),r=(z,y,S)=>[e+v*(z+h)-m*y,S,n+m*(z+h)+v*y],p=t.painted,w=z=>[r(z,f(z),l(z)),r(z,u,l(z)),r(z,u,l(z)-.04),r(z,f(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*i),b.sort((z,y)=>z-y);let x=w(-h);p.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;p.quad(x[S],x[M],y[M],y[S])}x=y}p.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([T,I])=>r(y+T,I,-.03)),A=M.map(([T,I])=>r(y+T,I,l(y+T)-.035));for(let T=0;T<4;T++){const I=(T+1)%4;p.quad(k[T],k[I],A[I],A[T])}p.quad(A[0],A[1],A[2],A[3])}}function Oi(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=No.awnings.find(w=>w.id===e),[s,c]=n.wall,a=Math.hypot(c[0]-s[0],c[1]-s[1]),h=[(c[0]-s[0])/a,(c[1]-s[1])/a],u=n.out,v=_o({p:s,d:h,n:u}),m=o?n.depth:Math.min(1.85,n.depth),d=(o?Co:1.22-.82)+n.height+n.drop,l=d-n.drop*m/n.depth,i=new be,f=(w,b,x)=>[s[0]+h[0]*w+u[0]*b,x,s[1]+h[1]*w+u[1]*b],r=f(0,m,l),p=f(a,m,l);i.quad(r,p,f(a,0,d),f(0,0,d)),i.quad(f(0,m,l-.22),f(a,m,l-.22),p,r),v(t.painted,0,a,-.018,.065,d-.055,d+.028),v(t.painted,0,a,m-.072,m+.008,l-.04,l+.02);for(const w of[.06,a-.06])v(t.ironB,w-.014,w+.014,-.01,.046,l-.04,d),v(t.ironB,w-.014,w+.014,.045,m-.06,l-.035,l-.008);return i}function Ac(t,o,e,n,s,c,a,h){for(const r of[e,n-.05])o(h,r,r+.05,a,a+.035,s,c);for(const r of[s,c-.06])o(h,e+.05,n-.05,a,a+.035,r,r+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,v=e+.046,m=n-.046,d=(r,p,w)=>[t.p[0]+r*t.d[0]+(a+p)*t.n[0],w,t.p[1]+r*t.d[1]+(a+p)*t.n[1]],l=Math.round((c-s-.12)/.055),i=(c-s-.12)/l,f=h.seed;f===12&&(h.seed=14);for(let r=0;r<l;r++){const p=s+.06+r*i,w=[[.033,p],[.011,p+i],[.002,p+i],[.024,p]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?v:m,k=u?m:v;h.quad(d(M,x,z),d(k,x,z),d(k,y,S),d(M,y,S))}}h.seed=f}function sd(t,o,e){const[n,s]=No.awnings.find(v=>v.id==="np-awning-grey").wall,c=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,h=Xa,u=h+2.21;e(t.glass,c-a,c+a,-.01,.012,h,u),e(t.timberDark,c-.028,c+.028,.008,.052,h,u),e(t.timberDark,c-a,c+a,.008,.05,h,h+.095),e(t.timberDark,c-a,c+a,.008,.05,u-.074,u),e(t.painted,c-a-.08,c+a+.08,-.008,.135,h,h+.031),e(t.painted,c-a-.08,c+a+.08,-.008,.118,u,u+.093);for(const v of[-1,1]){const m=c+v*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,u);const d=m-v*.05;e(t.timber,d-.012,d+.012,.01,.038,h+.095,u-.074),e(t.timberDark,d-.009,d+.009,.037,.048,h+.095,u-.074);const l=m+v*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),Ac(o,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const i of[h+.26,u-.26])e(t.ironB,m-.054,m+.054,.036,.086,i,i+.047)}}function nd(t,o,e,n,s){const c=a=>{const h=a.map(([i,f,r])=>{const p=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,i,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[p(f,r),p(-f,r),p(-f,-.008),p(f,-.008)]}),u=t.painted,[v,m,d,l]=h[0];u.quad(l,d,m,v);for(let i=1;i<h.length;i++){const f=h[i-1],r=h[i];for(let p=0;p<3;p++)u.quad(f[p],f[p+1],r[p+1],r[p])}u.quad(...h[h.length-1])};c([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),c([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function ad(t,o,e,n){const s=_o(o),c=o.len;if(c<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,u=Uf.some(({box:[l,i,f,r],facing:p})=>a>=l&&a<=f&&h>=i&&h<=r&&p[0]*o.n[0]+p[1]*o.n[1]>.5),v=Math.max(1,Math.floor((c-.6)/2.5)),m=c/v,d=o.H>4.5;for(let l=0;l<v;l++){const i=m*(l+.5),f=Rr(o),r=l===0&&f?3.62:3.4,p=Hf(o),w=o.kind==="pool"&&Fc(o),b=f&&l===0||p||w?Wo([...Object.values(t).map(y=>y.idx),$a,no]):void 0,x=e();if(x<.42?(js(t,s,i,.95,.85,1.95),e()<.6&&(qo(t,s,i-.46,i-.01,.86,1.94,.008),qo(t,s,i+.01,i+.46,.86,1.94,.008)),kc(t,s,i,.95,.85,1.95,.26),e()<.5&&ol(t,s,i+.85,.32)):x<.62?Lf(t,s,i,e()<.5?1:1.4,e):x<.78&&(js(t,s,i,.6,1.25,1.85),kc(t,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!u&&!p){const y=Math.min(1,m*.42);Df(t,o,i-y,i+y,2.45,1.15)}b&&(b(),w?Qf(t,o,s,i):p?Yf(t,o,s):sd(t,o,s));const z=f||p?Wo([...Object.values(t).map(y=>y.idx),$a,no]):void 0;if(d&&o.kind==="pool"&&e()<.5)u?js(t,s,i,.85,r,5.45):Wf(t,o,i,3.3,Math.min(1.9,m*.8));else if(d){const y=e();if(y<.55){js(t,s,i,.9,3.55,4.85);const S=Hi(e)*1.3+.15,M=Hi(e)*1.3+.15;Ui(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),Ui(t,o,i+.58,.46,3.55,4.85,M,1)}else y<.75?u?js(t,s,i,.85,r,5.45):Bf(t,s,i,3.3):y<.85&&(js(t,s,i,.9,3.55,4.85),qo(t,s,i-.46,i-.01,3.56,4.84,.06),qo(t,s,i+.01,i+.46,3.56,4.84,.06))}if(z==null||z(),d&&f&&l!==1){const y=l===0?c*39/355:.75,S=r+1.24;js(t,s,i,y*2,r,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const T=i+M*(A*y/2+.006),I=i+M*((A+1)*y/2-.006);Ac(o,s,Math.min(T,I),Math.max(T,I),r+.012,S-.005,.026,t.timberDark)}const k=i+M*y;s(t.timberDark,Math.min(i,k),Math.max(i,k),.056,.071,r+.58,r+.64)}else{const k=i+M*(y+.12),A=k+M*.32;s(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,r,S),qo(t,s,Math.min(k,A),Math.max(k,A),r,S,.012,t.timberDark)}l===2&&nd(t,o,i,r,S)}d&&o.kind==="pool"&&td(t,o,s,i),l%3===1&&e()<.7&&Vf(t,s,Math.min(c-.3,i+m*.5),2.25,n,o)}c>3&&e()<.75&&Lr(t,s,.25,o.H),c>7&&e()<.5&&Lr(t,s,c-.25,o.H)}function Hi(t){return t()}function y1(t,o){const e=_o(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function e1(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),c=(.55+s)*.4,a=o.H-.06,h=(f,r)=>[o.p[0]+o.d[0]*f+o.n[0]*r,o.p[1]+o.d[1]*f+o.n[1]*r],u=h(-.05,.55),v=h(o.len+.05,.55),m=h(o.len+.05,-s),d=h(-.05,-s),l=Math.hypot(.55+s,c);t.roof.quadUV([u[0],a,u[1]],[v[0],a,v[1]],[m[0],a+c,m[1]],[d[0],a+c,d[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([v[0],a-.05,v[1]],[u[0],a-.05,u[1]],[d[0],a+c-.05,d[1]],[m[0],a+c-.05,m[1]]),t.soffit.quad([u[0],a-.05,u[1]],[v[0],a-.05,v[1]],[m[0],a+c-.05,m[1]],[d[0],a+c-.05,d[1]]);const i=_o(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,r]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const w=new jo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*p-o.n[0]*.028,a+.018,r+o.d[1]*p-o.n[1]*.028),Aa.push(w)}}i(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+c),i(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+c-.02,a+c+.07),i(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+c+.07,a+c+.12);for(const f of[-.05,o.len+.05]){const r=h(f,.55),p=h(f,-s);t.stucco.quad([r[0],a-.05,r[1]],[p[0],a-.05,p[1]],[p[0],a+c-.03,p[1]],[r[0],a-.03,r[1]]),t.stucco.quad([r[0],a-.03,r[1]],[p[0],a+c-.03,p[1]],[p[0],a-.05,p[1]],[r[0],a-.05,r[1]])}}function Un(t,o,e,n,s,c,a,h,u=c){const v=new Bs;v.moveTo(-e,n),v.lineTo(-c,n),v.lineTo(-c,a),v.absellipse(0,a,c,u,Math.PI,0,!0),v.lineTo(c,n),v.lineTo(e,n),v.lineTo(e,s),v.lineTo(-e,s),v.lineTo(-e,n);const m=new Xs(v,{depth:h,bevelEnabled:!1,curveSegments:28}),[d,l]=vt(t,o,0),i=new go().makeBasis(new ft(t.az,0,-t.ax),new ft(0,1,0),new ft(t.ax,0,t.az));return i.setPosition(d,0,l),m.applyMatrix4(i),m}function Me(t,o,e,n,s,c,a,h){const[u,v]=vt(o,(e+n)/2,(s+c)/2);t.obox(u,v,o.ax,o.az,n-e,c-s,a,h)}function cd(t){const o=new be,e=new ss;e.name="architecture";const n=new be,s={stucco:new be,painted:new be,glass:new be,timber:new be,timberDark:new be,ironG:new be,ironB:new be,terra:new be,eaveClay:new be,roof:new be,lantern:new be,ceramic:new be,rubber:new be,soffit:new be,pane:new be,awning:new be,shutterG:new be,coir:new be,hose:new be},c=[],a=[],h=[],u=[],v=_e(eo.origin,eo.along),m=[];no=[],Aa=[],$a=[];const d=_f();for(const nt of y3)d.push([is(nt)]);const l=jn.filter(nt=>!nt.passage||nt.passage==="Calle Elena covered walkway").map(nt=>[is(nt.ring),...nt.holes.map(is)]);let i=[];try{i=ai.difference(ai.union(l[0],...l.slice(1)),...d)}catch(nt){console.warn("pilot: clipping failed",nt),i=l.map(it=>it)}const f=(nt,it)=>{for(const Mt of jn)if(io(nt,it,Mt.ring)){const kt=pn(Mt.id)/4294967296;return Mt.floors>=2?5.75+kt*.5:Mt.floors===1?3.15+kt*.3:2.6}return 5.9};for(const nt of i){const it=nt[0];if(Math.abs(ts(it))<1.5)continue;let Mt=0,kt=0;for(const z0 of it)Mt+=z0[0],kt+=z0[1];Mt/=it.length,kt/=it.length;let Gt=f(Mt,kt);if(!io(Mt,kt,it)){const z0=it[0],mt=it[1];Gt=f((z0[0]+mt[0])/2+.01,(z0[1]+mt[1])/2+.01)}s.stucco.seed=pn(String(Mt.toFixed(1)))%997/997;const At=Kt(pn(Mt.toFixed(1)+"/"+kt.toFixed(1)))()<.62,Pt=nt.map((z0,mt)=>{const Tt=z0.slice(0,-1),It=ts(Tt);return(mt===0?It>0:It<0)?Tt:Tt.slice().reverse()}),$t=Pt[0],Jt=$t.findIndex(z0=>Ns(z0,ic[0])),b0=Jt>=0&&[...na,ic[3]].every((z0,mt)=>Ns(z0,$t[(Jt+mt)%$t.length]));b0&&Zf(s,Gt);const w0=$t.findIndex(z0=>Ns(z0,p1[0])),y0=w0>=0&&p1.every((z0,mt)=>Ns(z0,$t[(w0+mt)%$t.length]));y0&&Jf(s,Gt);for(const z0 of Pt)for(let mt=0;mt<z0.length;mt++){const Tt=b0&&z0===$t&&(mt-Jt+z0.length)%z0.length<na.length,It=z0[mt],Ct=z0[(mt+1)%z0.length],d0=y0&&z0===$t&&(mt-w0+z0.length)%z0.length<3,C0=d0&&Ns(It,p1[1])?1:[24,25].find(Qt=>Ns(It,d1[Qt])&&Ns(Ct,d1[Qt+1])),ue=d0?rl:Tt?al:Gt,Dt=Ct[0]-It[0],t0=Ct[1]-It[1],o0=Math.hypot(Dt,t0);if(o0<.05)continue;const n0=[Dt/o0,t0/o0],Ht=[n0[1],-n0[0]],[p0,g0]=V0(Po,(It[0]+Ct[0])/2,(It[1]+Ct[1])/2),u0=d0||C0?s.painted:p0>-2&&p0<32&&Math.abs(g0)<12?n:s.stucco,D0=sl(It,Ct);D0?Rf(s,{p:It,d:n0,n:Ht,len:o0,H:Gt},D0==="loggia"):u0.quad([Ct[0],-.02,Ct[1]],[It[0],-.02,It[1]],[It[0],ue,It[1]],[Ct[0],ue,Ct[1]],0,-.02);const v0=(It[0]+Ct[0])/2+Ht[0]*.5,c0=(It[1]+Ct[1])/2+Ht[1]*.5;if(M3(v0,c0))continue;let G0="back";for(const Qt of Ts)Ln(Qt,v0,c0).d<Qt.front+.6&&(G0="lane");v0>De.x0&&v0<De.x1&&c0>De.z0&&c0<De.z1&&(G0="pool");{const Qt=c0>68?Tr:Er,l0=Qt[0]-v0,ne=Qt[1]-c0,H0=Math.hypot(l0,ne);G0==="back"&&H0<30&&(l0*Ht[0]+ne*Ht[1])/H0>.55&&o0>2.5&&(G0="pool")}const Q0=hs(Zo[0],v0,c0,.6)||hs(Zo[1],v0,c0,.8)||hs(Zo[3],v0,c0,.8);Q0&&(G0="back");const me=t3(v0,c0)||C0?Wo([...Object.values(s).map(Qt=>Qt.idx),no,Aa,a,$a]):void 0,E0={p:It,q:Ct,d:n0,n:Ht,len:o0,H:Gt,kind:G0};let Vt=.2;{const Qt=(It[0]+Ct[0])/2,l0=(It[1]+Ct[1])/2;for(;Vt<8&&io(Qt-Ht[0]*Vt,l0-Ht[1]*Vt,it);)Vt+=.2}if(G0==="back"&&!Q0&&z0===Pt[0]&&o0>2.4){const Qt=(It[0]+Ct[0])/2+Ht[0]*1.6,l0=(It[1]+Ct[1])/2+Ht[1]*1.6;let H0=Qt>r1.x0-12&&Qt<r1.x1+12&&l0>r1.z0-12&&l0<r1.z1+12&&!$i(i,Qt,l0);for(const Z0 of Zo)hs(Z0,Qt,l0,.6)&&(H0=!1);H0&&Ff(s,E0,Kt(pn("b"+It[0].toFixed(2)+","+It[1].toFixed(2))))}if(Of(E0))ed(s,E0),h.push({p:It,q:Ct,n:Ht,top:Math.min(Gt,3.2)});else if(G0==="lane"||G0==="pool"){const Qt=Kt(pn(It[0].toFixed(2)+","+It[1].toFixed(2)));ad(s,E0,Qt,a),Qt()<.35&&o0>2&&h.push({p:It,q:Ct,n:Ht,top:Math.min(Gt,3.2),shadeHost:Rr(E0)})}if(d0||C0){me==null||me(),C0&&Kf(s,E0,C0),d0||y1(s,E0);continue}Tt||z0!==Pt[0]||(Rr(E0)||Xf(E0)||Fc(E0)||Ns(It,d1[26])&&Ns(Ct,d1[27])?y1(s,E0):At||G0==="lane"||G0==="pool"?o0>.8&&e1(s,E0,Vt/2-.05):D0==="loggia"?Cf(s,E0):o0>.3&&y1(s,E0)),me==null||me()}if(At&&Math.abs(ts(it))>28&&io(Mt,kt,it)){const z0=Kt(pn("ch"+Mt.toFixed(1))),mt=Mt+(z0()-.5)*1.5,Tt=kt+(z0()-.5)*1.5;io(mt,Tt,it)&&Nf(s,mt,Tt,Gt-.1,1.7+z0()*.5)}try{const z0=b0?ic.slice(0,3).concat([...$t.slice(Jt),...$t.slice(0,Jt)].slice(na.length)):y0?Zn.concat([...$t.slice(w0),...$t.slice(0,w0)].slice(p1.length)):$t;s.painted.horizontal(z0,Gt,!0,void 0,Pt.slice(1))}catch{}}const r=x0,p=6.15,w=ds;s.painted.horizontal(Be(r,0,w,-Y0-.26,Y0+.26),en,!1),Me(s.stucco,r,0,w,-Y0-.3,Y0+.3,en,p);const{risers:b,rampLength:x,rampAcross:z}=uo.level,y=(nt,it,Mt,kt)=>{const Gt=Be(r,nt,it,Mt,kt);for(let At=0;At<4;At++){const[Pt,$t]=Gt[At],[Jt,b0]=Gt[(At+1)%4];s.terra.quad([Pt,0,$t],[Pt,B0,$t],[Jt,B0,b0],[Jt,0,b0])}s.terra.horizontal(Gt,0,!1)};y(b[2]+.04,w,-Y0,z[0]),y(uo.level.rampLength,w,z[0],Y0),y(ro.a0,ro.a1,-ro.hw,ro.hw);const S=B0/b.length;for(let nt=0;nt<2;nt++){const it=b[nt];Me(s.painted,r,it,b[nt+1],-Y0,z[0],0,(nt+1)*S-.03),Me(s.terra,r,it+.04,b[nt+1],-Y0,z[0],(nt+1)*S-.03,(nt+1)*S),Me(s.painted,r,it,it+.04,-Y0,z[0],(nt+1)*S-.03,(nt+1)*S+.004)}Me(s.painted,r,b[2],b[2]+.04,-Y0,z[0],0,B0+.004);{const nt=z[0],it=Y0,Mt=vt(r,0,nt),kt=vt(r,0,it),Gt=vt(r,x,nt),At=vt(r,x,it);s.rubber.quad([Mt[0],0,Mt[1]],[kt[0],0,kt[1]],[kt[0],.005,kt[1]],[Mt[0],.005,Mt[1]]),s.rubber.quad([Mt[0],.005,Mt[1]],[kt[0],.005,kt[1]],[At[0],B0,At[1]],[Gt[0],B0,Gt[1]]),s.painted.quad([Mt[0],0,Mt[1]],[Gt[0],0,Gt[1]],[Gt[0],B0,Gt[1]],[Mt[0],.005,Mt[1]])}const M=[],k=Y0-.05;M.push(Un(r,-.3,Y0+.3,0,p,k,1.72,.3,k*tl)),M.push(Un(r,w-.3,Y0+.3,B0-.01,p,1.15,B0+1.42,.32));const A=new Set(M),T=(nt,it)=>{const Mt=nt.map(([kt,Gt])=>vt(r,kt,Gt));s.painted.horizontal(Mt,it,!1),s.painted.horizontal(Mt,it+.08);for(let kt=0;kt<Mt.length;kt++){const[Gt,At]=Mt[kt],[Pt,$t]=Mt[(kt+1)%Mt.length];s.painted.quad([Pt,it,$t],[Gt,it,At],[Gt,it+.08,At],[Pt,it+.08,$t])}};for(const nt of[-1,1]){const it=Y0+.004,Mt=ro.hw+.004,kt=[[w-.36,1.11],[w+.08,1.11],[w+.08,Mt],[w+.016,Mt],[w+.016,1.154],[w-.296,1.154],[w-.296,it],[w-.36,it]];nt<0&&kt.reverse(),T(kt.map(([Gt,At])=>[Gt,At*nt]),B0+1.37)}T([[-.36,-Y0-.3],[-.28,-Y0-.296],[-.28,-Y0+.046],[-.36,-Y0+.05]],1.67);const I=ro;Me(s.stucco,r,I.a0,I.a1+.3,-I.hw-.3,-I.hw,0,3.4);const G=(nt,it,Mt,kt,Gt,At,Pt)=>{const $t=Gt>0?Math.min(Mt,I.a1-.205):Mt;Me(nt,r,it,$t,I.hw-Gt,I.hw-kt,At,Pt),At>0&&nt.horizontal(Be(r,it,$t,I.hw-Gt,I.hw-kt),At,!1)},P=.165;G(s.stucco,I.a0,I.a1+.3,-.3,-P,0,3.4);let E=I.a0;for(const[nt,it,Mt,kt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Gt=nt-it,At=nt+it;G(s.stucco,E,Gt,-P,0,0,3.4),G(s.terra,Gt,At,-P,0,0,B0+.04);const Pt=new Bs;Pt.moveTo(-it,Mt),Pt.quadraticCurveTo(0,Mt+2*kt,it,Mt),Pt.lineTo(it,3.4),Pt.lineTo(-it,3.4),Pt.closePath();const $t=new Xs(Pt,{depth:P,bevelEnabled:!1,curveSegments:16}),[Jt,b0]=vt(r,nt,I.hw);$t.applyMatrix4(new go().makeBasis(new ft(r.ax,0,r.az),new ft(0,1,0),new ft(r.cx,0,r.cz)).setPosition(Jt,0,b0)),M.push($t);for(let w0=0;w0<8;w0++){const y0=1.38+.084*w0;G(s.ceramic,nt-.04,nt+.04,-P,-P+.012,y0,y0+.081)}E=At}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,E,12.33,-P,0,0,3.4),G(s.stucco,12.71,I.a1+.3,-P,0,0,3.4),G(s.stucco,12.33,12.71,-P,0,0,.82),G(s.stucco,12.33,12.71,-P,0,2.46,3.4),G(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),kc(s,G,12.52,.38,.85,2.43,.095,!0);const q=s1.opening/2+s1.pierWidth/2,j=.075,R=q-s1.pierWidth/2,D=(R+j)/2,L=B0+2,C=L-B0-.06,F=C/2,Z=I.a1;for(const nt of[-q,0,q]){const it=nt===0?j:s1.pierWidth/2;Me(s.painted,r,Z-.13,Z+.13,nt-it,nt+it,B0,L),Me(s.painted,r,Z-.17,Z+.17,nt-it-.04,nt+it+.04,L-.055,L)}const et=(nt,it,Mt,kt,Gt,At)=>{const Pt=$t=>{const Jt=Math.abs($t),b0=Jt<kt?Jt/kt:1+(Jt-kt)/(Mt-kt);return Gt+At*(.74-.26*Math.cos(b0*Math.PI))};for(const $t of[!1,!0]){const Jt=new Bs,b0=$t?.36:.28;Jt.moveTo(-Mt,$t?Pt(-Mt)-.044:Gt);for(let mt=1;mt<=24;mt++){const Tt=Mt*(mt/12-1);Jt.lineTo(Tt,$t?Pt(Tt)-.044:Gt)}for(let mt=24;mt>=0;mt--){const Tt=Mt*(mt/12-1);Jt.lineTo(Tt,Pt(Tt)-($t?0:.044))}Jt.closePath();const w0=new Xs(Jt,{depth:b0,bevelEnabled:!1}),[y0,z0]=vt(r,nt-b0/2,it);w0.applyMatrix4(new go().makeBasis(new ft(-r.cx,0,-r.cz),new ft(0,1,0),new ft(r.ax,0,r.az)).setPosition(y0,0,z0)),M.push(w0)}};et(Z,0,I.hw,D,L,.16);for(const nt of[-1,1]){const it=nt*D,Mt=(R-j)/2,kt=it-.0425,Gt=it+.0425,At=L+.014;Me(s.ironB,r,Z-.151,Z-.138,kt,Gt,At,At+.08),s.ironB.horizontal(Be(r,Z-.151,Z-.138,kt,Gt),At,!1);const Pt=(b0,w0,y0,z0)=>Me(s.ironB,r,Z-w0,Z+w0,it+b0-w0,it+b0+w0,B0+y0,B0+z0);for(const b0 of[-1,1]){Pt(b0*(Mt-.02),.019,.05,C);const w0=b0*(Mt-.02)*.63;Pt(w0,.011,.05,F-.042),Pt(w0,.011,F+.042,C);const[y0,z0]=vt(r,Z,it+w0),mt=new gn(.045,.01,6,16);mt.rotateY(Math.atan2(-r.cz,r.cx)).translate(y0,B0+F,z0),no.push(mt),Pt(b0*(Mt-.02)*.31,.009,.05,C);for(const Tt of[-1,1]){const It=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ct,d0])=>{const[C0,ue]=vt(r,Z,it+b0*Ct);return new ft(C0,B0+F+Tt*d0,ue)});no.push(new Cn(new Mn(It),14,.007,5,!1))}}Pt(0,.01,.05,C);const $t=it+nt*(Mt-.02),Jt=it-nt*(Mt-.055);Me(s.ironB,r,Z-.041,Z+.029,Jt-.05,Jt+.05,B0+F-.15,B0+F+.025);for(const b0 of[.17,C-.405]){Me(s.ironB,r,Z-.031,Z+.031,$t-.049,$t+.049,B0+b0,B0+b0+.045);const[w0,y0]=vt(r,Z-.028,$t);no.push(ys([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],w0,B0+b0-.02,y0,10))}for(const b0 of[.05,C-.045])Me(s.ironB,r,Z-.034,Z+.034,it-Mt,it+Mt,B0+b0,B0+b0+.045)}const X=Eo,rt=B0+2.25;for(const nt of[-1,1]){const it=(Gt,At,Pt,$t,Jt,b0,w0)=>Me(Gt,r,At,Pt,nt>0?$t:-Jt,nt>0?Jt:-$t,b0,w0);it(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,0,rt),it(s.painted,X.a0,X.a1+.3,X.hw-.04,X.hw+.34,rt,rt+.07),it(s.painted,X.a0+.3,X.a1-.3,X.path,X.path+.1,B0,B0+.16);const Mt=vt(r,nt>0?X.a0+.4:X.a1-.4,nt*X.hw),kt=vt(r,nt>0?X.a1-.4:X.a0+.4,nt*X.hw);h.push({p:Mt,q:kt,n:[-r.cx*nt,-r.cz*nt],top:rt+.05});for(let Gt=X.a0+.6;Gt<X.a1-.4;Gt+=.6){const[At,Pt]=vt(r,Gt,nt*(X.path+X.hw)/2+nt*.05);u.push({x:At,z:Pt,nx:r.cx*nt,nz:r.cz*nt,width:X.hw-X.path-.12,lane:"garden",s:Gt})}}for(const nt of[-1,1]){const it=(Gt,At,Pt,$t,Jt,b0,w0)=>Me(Gt,r,At,Pt,nt>0?$t:-Jt,nt>0?Jt:-$t,b0,w0);it(s.stucco,I.a0,I.a1+.3,I.hw,I.hw+.3,3.4,6.14),it(s.painted,I.a0,I.a1+.32,I.hw-.025,I.hw+.32,6.14,6.22),it(s.stucco,I.a1+.1,I.a1+.3,I.hw+.3,X.hw,0,6.14),it(s.painted,I.a1+.08,I.a1+.32,I.hw+.32,X.hw,6.14,6.22),it(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,rt+.07,6.14),it(s.painted,X.a0,X.a1+.3,X.hw-.025,X.hw+.32,6.14,6.22);const Mt=I.a1-(nt>0?.98:1.38),kt=nt>0?3.63:3.82;it(s.timberDark,Mt-.44,Mt+.44,I.hw-.055,I.hw,kt,5.25);for(let Gt=0;Gt<2;Gt++){const At=Mt-.395+.405*Gt;it(s.shutterG,At,At+.385,I.hw-.071,I.hw-.055,kt+.04,5.21)}it(s.terra,Mt-.5,Mt+.5,I.hw-.2,I.hw,kt-.065,kt),s.painted.horizontal(Be(r,Mt-.5,Mt+.5,nt*I.hw,nt*(I.hw-.2)),kt-.065,!1);for(let Gt=-4;Gt<=4;Gt++)it(s.ironB,Mt+Gt*.11-.009,Mt+Gt*.11+.009,I.hw-.168,I.hw-.15,kt,kt+.88);it(s.ironB,Mt-.46,Mt+.46,I.hw-.18,I.hw-.14,kt+.88,kt+.915);for(const Gt of[Mt-.46,Mt+.44])it(s.ironB,Gt,Gt+.02,I.hw-.14,I.hw,kt+.88,kt+.915)}{const Mt=(kt,Gt,At,Pt,$t,Jt)=>Me(kt,r,27.85-Pt,27.85+Pt,-.52+Gt,-.52+At,$t,Jt);for(const kt of[-1,1]){const Gt=kt*.575;Mt(s.painted,Math.min(.99*kt,1.54*kt),Math.max(.99*kt,1.54*kt),.14,0,2.56);for(let At=-3;At<=3;At++){const Pt=Gt+At*.135;Mt(s.ironB,Pt-.013,Pt+.013,.017,.04,2.3)}for(const At of[.04,2.26])Mt(s.ironB,Gt-.415,Gt+.415,.021,At,At+.04);if(kt<0)for(let At=0;At<6;At++){const Pt=Gt-.405+At*.135;Me(s.timber,r,27.85+.028,27.85+.075,-.52+Pt,-.52+Pt+.133,0,2.3)}}Mt(s.painted,-.16,.16,.14,0,2.3),Mt(s.painted,-.99,.99,.14,2.3,2.56),et(27.85,-.52,1.27,.575,2.56,.16),Me(s.painted,r,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Me(s.stucco,r,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const at=jn.find(nt=>nt.id==="6265201UF1366N_part2");if(at){const[nt,it]=[...at.ring].sort((Tt,It)=>V0(r,...Tt)[0]-V0(r,...It)[0]).slice(0,2).sort((Tt,It)=>V0(r,...Tt)[1]-V0(r,...It)[1]),Mt=it[0]-nt[0],kt=it[1]-nt[1],Gt=Math.hypot(Mt,kt),At=Gt/2,Pt=_e([(nt[0]+it[0])/2,(nt[1]+it[1])/2],[kt,-Mt]),$t=(Tt,It,Ct,d0,C0,ue,Dt)=>Me(Tt,Pt,It,Ct,d0,C0,ue,Dt),Jt=2.17,b0=1.08,w0=4.22,y0=5.7,z0=6.06,mt=2.2;M.push(Un(Pt,0,At,0,w0,b0,Jt,.32)),$t(s.stucco,.32,mt,-At,At,Jt+b0,z0),s.soffit.horizontal(Be(Pt,.32,mt,-b0,b0),Jt+b0,!1),$t(s.painted,0,.32,-At,At,y0,z0),$t(s.painted,-.035,.32,-.083,.083,w0,y0),$t(s.painted,-.055,0,-At,At,y0,y0+.07),$t(s.painted,-.052,0,-At,At,w0-.1,w0),$t(s.ironB,-.065,0,-.054,.054,3.55,3.92),$t(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),$t(s.pane,-.342,-.158,-.092,.092,3.51,3.83),$t(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),$t(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Tt of[-.092,.092])$t(s.ironB,-.353,-.329,Tt-.012,Tt+.012,3.51,3.83);for(const Tt of[-1,1]){const It=(Ct,d0,C0,ue,Dt,t0,o0)=>$t(Ct,d0,C0,Tt>0?ue:-Dt,Tt>0?Dt:-ue,t0,o0);It(s.stucco,.32,mt,b0,At,0,Jt+b0),It(s.painted,0,.32,At-.16,At,w0,y0),It(s.timberDark,.12,.32,.083,At-.16,w0,y0);for(let Ct=0;Ct<3;Ct++){const d0=(At-.3)/3,C0=.12+Ct*d0;if(Ct===2){It(s.timberDark,.065,.12,C0,C0+d0-.035,w0+.06,y0-.065);for(let ue=0;ue<18;ue++){const Dt=w0+.092+.074*ue;It(s.timber,.043,.065,C0+.023,C0+d0-.058,Dt,Dt+.042)}}else It(s.glass,.1,.12,C0,C0+d0-.035,w0+.06,y0-.065);Ct<2&&It(s.timberDark,.085,.1,C0,C0+d0-.035,w0+.67,w0+.703)}}for(const Tt of[-1,1]){const It=Tt<0?-At+.16:.083,Ct=Tt<0?-.083:At-.16;$t(s.painted,-.075,.12,It,Ct,w0,w0+.045),s.painted.horizontal(Be(Pt,-.075,0,It,Ct),w0,!1)}for(let Tt=0;Tt<16;Tt++){const[It,Ct]=vt(Pt,-.589,(Tt-7.5)*Gt/16),d0=new gn(.074,.012,5,9,Math.PI);d0.rotateY(Math.atan2(-Pt.cz,Pt.cx)).translate(It,z0-.081,Ct),Aa.push(d0)}e1(s,{p:it,d:[-Pt.cx,-Pt.cz],n:[-Pt.ax,-Pt.az],len:Gt,H:z0},1.7)}Me(s.painted,r,X.a1-.032,X.a1+.232,-1.7,X.hw,rt,rt+.055),y(X.a0,X.a1+.3,-1.7,X.hw),Me(s.painted,r,X.a1,X.a1+.2,-1.7,X.hw,B0,rt),h.push({p:vt(r,I.a0+.2,I.hw),q:vt(r,I.a1-.2,I.hw),n:[-r.cx,-r.cz],top:3.4}),h.push({p:vt(r,I.a1-.2,-I.hw),q:vt(r,I.a0+.2,-I.hw),n:[r.cx,r.cz],top:3.4});const wt=[],_t=[],Bt=new be,Lt=new be,Zt=(nt,it,Mt,kt)=>{const[Gt,At]=vt(r,nt,it),Pt=new ft(-Math.sign(it)*r.cx,0,-Math.sign(it)*r.cz),$t=new un().setFromUnitVectors(new ft(0,1,0),Pt),Jt=ys([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);wt.push(Jt.applyQuaternion($t).translate(Gt,B0+Mt,At)),wt.push(new Ea(kt,14,10).translate(Gt+.045*Pt.x,B0+Mt,At+.045*Pt.z))};for(const{side:nt,along:it,width:Mt,height:kt,bays:Gt}of Oa){const At=(mt,Tt,It,Ct,d0,C0,ue)=>Me(mt,r,Tt,It,nt*Y0-Math.max(nt*Ct,nt*d0),nt*Y0-Math.min(nt*Ct,nt*d0),B0+C0,B0+ue),Pt=it-Mt/2,$t=it+Mt/2,Jt=6.55,b0=fa/2,w0=Gt[0]-b0,y0=Gt[1]+b0;for(const[mt,Tt]of[[0,w0],[Gt[0]+b0,Pt-.1],[$t+.1,Gt[1]-b0],[y0,Jt-.44],[Jt+.44,w]])if(nt<0&&mt===0){const It=b[1],Ct=Tt-.16,d0=-Va-.06;At(s.painted,mt,It,d0,0,-B0,2.65),At(s.painted,It,Ct,d0,-.18,-B0,2.65),At(s.painted,Ct,Tt,d0,0,-B0,2.65),At(s.painted,It,Ct,-.18,0,-B0,-.008),At(s.terra,It,Ct,-.18,0,-.008,0)}else At(s.painted,mt,Tt,-Va-.06,0,-B0,2.65);At(Bt,w0,y0,-.025,.016,-.04,Es),At(s.painted,Pt-.1,$t+.1,-.3,0,kt+.08,2.65),s.painted.horizontal(Be(r,Pt-.1,$t+.1,nt*Y0,nt*(Y0+.27)),B0+kt+.08,!1),At(s.terra,Pt-.1,$t+.1,-.26,-.025,0,Es);for(const mt of Gt){const Tt=mt-b0,It=mt+b0,Ct=Va,d0=Es;At(s.terra,Tt,It,-Ct-.04,-.025,0,d0);const C0=new Bs;C0.moveTo(-b0,2.1),C0.quadraticCurveTo(0,2.32,b0,2.1),C0.lineTo(b0,2.65),C0.lineTo(-b0,2.65),C0.closePath();const ue=new Xs(C0,{depth:Ct+.05,bevelEnabled:!1,curveSegments:18}),[Dt,t0]=vt(r,mt,nt*Y0+Math.min(nt,0)*(Ct+.05));ue.applyMatrix4(new go().makeBasis(new ft(r.ax,0,r.az),new ft(0,1,0),new ft(r.cx,0,r.cz)).setPosition(Dt,B0,t0));const o0=new Ae(ue,t.painted);o0.castShadow=o0.receiveShadow=!0,e.add(o0);const n0=nt>0&&mt===Gt[1],Ht=n0?s.timberDark:s.timber,p0=(Vt,Qt,l0,ne,H0,Z0,K0)=>At(Vt,mt+Qt,mt+l0,ne-Ct,H0-Ct,d0+Z0,d0+K0);p0(s.timberDark,-b0,b0,-.07,-.015,0,2.14),p0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);const g0=Ht.seed;for(const Vt of[-1,1])p0(s.timberDark,Vt*.438-.023,Vt*.438+.023,-.016,.036,0,2.045),Ht.seed=2,p0(Ht,Vt*.373-.036,Vt*.373+.036,.007,.026,.02,1.98),Ht.seed=g0;const u0=.337;Ht.seed=3;for(const Vt of[.02,.82,1.9])p0(Ht,-u0,u0,.007,.026,Vt,Vt+.08);for(let Vt=0;Vt<6;Vt++){const Qt=-.33+Vt*.11;Ht.seed=(n0?-1:1)*(4+Vt);for(const[l0,ne]of[[.1,.82],[.9,1.9]])p0(Ht,Qt,Qt+.106,.008,.017,l0,ne)}Ht.seed=g0;const D0=nt<0&&mt===Gt[1],v0=n0?1.52:1.36,c0=n0?no:_t,G0=(Vt,Qt,l0,ne,H0,Z0)=>{const K0=nt*(Y0+Ct-H0),ze=nt*(Y0+Ct-ne);Vt.horizontal(Be(r,mt+Qt,mt+l0,Math.min(K0,ze),Math.max(K0,ze)),B0+d0+Z0,!1)};G0(s.timberDark,-.415,.415,-.015,.008,.015),Ht.seed=3,G0(Ht,-.409,.409,.008,.026,.02);for(const Vt of[.82,1.9]){G0(Ht,-u0,u0,.017,.026,Vt),G0(Ht,-u0,-.33,.008,.017,Vt),G0(Ht,.326,u0,.008,.017,Vt);for(let Qt=1;Qt<6;Qt++){const l0=-.33+Qt*.11;G0(Ht,l0-.004,l0,.008,.017,Vt)}}if(Ht.seed=g0,n0)p0(s.ironB,-.096,.096,.016,.019,v0-.1,v0+.1),p0(s.glass,-.089,.089,.019,.021,v0-.093,v0+.093),G0(s.glass,-.089,.089,.019,.021,v0-.093),G0(s.ironB,-.096,.096,.017,.019,v0-.1),G0(s.ironB,-.004,0,.016,.017,v0-.1);else if(D0){const Vt=(l0,ne)=>[[-l0,-l0],[l0,-l0],[l0,l0],[-l0,l0]].map(([H0,Z0])=>{const[K0,ze]=vt(r,mt+H0,-Y0-Ct+ne);return[K0,B0+d0+v0+Z0,ze]});let Qt=Vt(.095,.008);for(const[l0,ne]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const H0=Vt(l0,ne);for(let Z0=0;Z0<4;Z0++){const K0=(Z0+1)%4;Ht.quad(Qt[Z0],Qt[K0],H0[K0],H0[Z0])}Qt=H0}p0(s.glass,-.057,.057,.008,.02,v0-.057,v0+.057),G0(s.glass,-.057,.057,.017,.02,v0-.057)}else p0(s.glass,-.117,.117,.017,.02,1.23,1.49),G0(s.glass,-.117,.117,.017,.02,1.23);const Q0=n0?.008:.011,te=n0?.276:.36,me=Vt=>{const Qt=Vt.getAttribute("uv");for(let l0=0;l0<Qt.count;l0++)Qt.setX(l0,-512);c0.push(Vt)};if(D0){const[Vt,Qt]=vt(r,mt,-Y0-Ct),l0=new go().makeBasis(new ft(r.ax,0,r.az),new ft(0,1,0),new ft(r.cx,0,r.cz)).setPosition(Vt,B0+d0+v0,Qt),ne=.045,H0=ne-.0068,Z0=ne+.0068,K0=[];for(let Ie=0;Ie<4;Ie++)for(const[Se,ve]of[[-Z0,-Z0],[-Z0,-.1343],[-H0,-.1343],[-H0,-Z0],[H0,-Z0],[H0,-.1343],[Z0,-.1343]])K0.push(new co(Se,ve).rotateAround(new co,Ie*Math.PI/2));const ze=new Bs(K0);ze.holes.push(new Fl().moveTo(-H0,-H0).lineTo(-H0,H0).lineTo(H0,H0).lineTo(H0,-H0).closePath()),me(new Xs(ze,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(l0));for(const Ie of[-ne,ne])for(const Se of[-.127,.127])for(const[ve,je]of[[Ie,Se],[Se,Ie]])me(new Vo(.012,.012,.02).translate(ve,je,.026).applyMatrix4(l0))}else for(const Vt of n0?[-.044,.044]:[-.11,0,.11]){const[Qt,l0]=vt(r,mt+Vt,nt*(Y0+Ct-(n0?.03:.034)));me(new jo(Q0,Q0,te,10).translate(Qt,B0+d0+v0,l0));for(const ze of n0?[v0-.126,v0+.126]:[1.19,1.53]){const[Ie,Se]=vt(r,mt+Vt,nt*(Y0+Ct-.023));no.push(new Ea(.017,10,6).translate(Ie,B0+d0+ze,Se))}const[ne,H0]=vt(r,mt,nt*(Y0+Ct-(n0?.044:.051))),Z0=new un().setFromUnitVectors(new ft(0,1,0),new ft(r.ax,0,r.az)),K0=n0?.008:.01;me(new jo(K0,K0,te,10).applyQuaternion(Z0).translate(ne,B0+d0+v0+Vt,H0))}if(n0){const Vt=new Bs;Vt.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const Qt=new Ae(new Xs(Vt,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Ya(null,new A0(.012,.019,.038),"elenaBlankTile")),[l0,ne]=vt(r,mt,Y0-.009);Qt.name="elena-blank-tile",Qt.position.set(l0,B0+2.325,ne),Qt.rotation.y=Math.atan2(-r.az,r.ax),Qt.receiveShadow=!0,e.add(Qt);const H0=(ve,je)=>{const Ge=(Oe,Fe)=>{const[we,Le]=vt(r,mt+Oe,Y0+Ct-je);return[we,B0+d0+Fe,Le]},Ye=1.976+(ve-.406);return[Ge(-ve,0),Ge(-ve,Ye),Ge(ve,Ye),Ge(ve,0)]};let Z0=H0(.406,.007);for(const[ve,je]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const Ge=H0(ve,je);for(let Ye=0;Ye<3;Ye++)Ht.quad(Z0[Ye],Ge[Ye],Ge[Ye+1],Z0[Ye+1],ve,0);Z0=Ge}p0(s.ironB,-b0,-.431,.034,.078,1.49,1.61),s.ironB.horizontal(Be(r,Tt,mt-.431,Y0+Ct-.078,Y0+Ct-.034),B0+d0+1.49,!1);const[K0,ze]=vt(r,mt-.32,Y0+Ct-.024),Ie=new un().setFromUnitVectors(new ft(0,1,0),new ft(-r.cx,0,-r.cz)),Se=ve=>ys(ve,0,0,0,14).applyQuaternion(Ie).translate(K0,B0+d0+.86,ze);no.push(Se([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),wt.push(Se([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else Zt(mt-.32,nt*(Y0+Ct-.025),d0+.86,.03);const E0=(Vt,Qt,l0)=>{const ne=nt*(Y0+Qt),H0=l0/2,Z0=Be(r,Vt-H0,Vt+H0,ne-H0,ne+H0);if(n0)for(let K0=0;K0<4;K0++){const[ze,Ie]=Z0[K0],[Se,ve]=Z0[(K0+1)%4],je=B0+d0+.004,Ge=je+.002;s.terra.quad([ze,je,Ie],[ze,Ge,Ie],[Se,Ge,ve],[Se,je,ve])}Lt.horizontal(Z0,B0+d0+.006,!0,(K0,ze)=>{const[Ie,Se]=V0(r,K0,ze);return[.5-nt*(Ie-Vt)/l0,.5+nt*(Se-ne)/l0]})};if(n0){At(s.terra,mt-.36,mt+.36,-.76,-.16,d0,d0+.004);for(let Vt=0;Vt<12;Vt++)E0(mt+(Vt-5.5)*.06,.19,.057);for(const Vt of[-1,1])for(let Qt=1;Qt<=9;Qt++)E0(mt+Vt*.33,.19+Qt*.06,.057);At(s.coir,mt-.3,mt+.3,-.76,-.22,d0+.004,d0+.019)}else{At(s.painted,mt-.37,mt+.37,-.82,-.14,d0,d0+.004);for(let Vt=0;Vt<10;Vt++)E0(mt+(Vt-4.5)*.073,.18,.07);for(const Vt of[-1,1])for(let Qt=1;Qt<=8;Qt++)E0(mt+Vt*.3285,.18+Qt*.073,.07);At(s.coir,mt-.29,mt+.29,-.81,-.22,d0+.004,d0+.019)}At(s.painted,Tt,Tt+.022,-.46,-.38,1.16,1.25)}At(s.timberDark,Pt-.1,$t+.1,-.25,-.19,Es,kt+.08);for(const mt of[Pt-.1,$t])At(s.timberDark,mt,mt+.1,-.19,-.135,Es,kt),At(s.timber,mt+.016,mt+.084,-.135,-.128,Es,kt);At(s.timberDark,Pt-.1,$t+.1,-.19,-.135,kt,kt+.08),At(s.timber,Pt-.084,$t+.084,-.135,-.128,kt,kt+.064);for(const mt of[Pt,it]){const Tt=mt+Mt/2;At(s.timberDark,mt+.004,Tt-.004,-.19,-.16,Es+.004,kt);for(const[It,Ct]of[[.12,.79],[.9,kt-.1]]){const d0=(ue,Dt)=>{const t0=mt+.06+ue,o0=Tt-.06-ue,n0=It+ue,Ht=Ct-ue,p0=(u0,D0)=>{const[v0,c0]=vt(r,u0,nt*(Y0+Dt));return[v0,B0+D0,c0]},g0=[p0(t0,n0),p0(o0,n0),p0(o0,Ht),p0(t0,Ht)];return nt===1?g0.reverse():g0};let C0=d0(0,.16);for(const[ue,Dt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const t0=d0(ue,Dt);for(let o0=0;o0<4;++o0){const n0=(o0+1)%4;(ue===.028||ue===.037?s.timber:s.timberDark).quad(C0[o0],C0[n0],t0[n0],t0[o0])}C0=t0}s.timber.quad(C0[0],C0[1],C0[2],C0[3],mt,It)}}for(const mt of[-.042,.042])for(const Tt of[.24,.85,1.81]){const[It,Ct]=vt(r,it+mt,nt*(Y0+.154));wt.push(ys([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],It,B0+Tt-.03,Ct,10))}Zt(it+nt*(Mt/2-.042),nt*(Y0+.16),.85,.021),At(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),At(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Be(r,Jt-.44,Jt+.44,nt*Y0,nt*(Y0+.17)),B0+2.08,!1);const z0=nt>0?.019:.065;if(At(s.terra,Jt-.46,Jt+.46,-.25,z0,.96,1),s.terra.horizontal(Be(r,Jt-.46,Jt+.46,nt*Y0,nt*(Y0-z0)),B0+.96,!1),At(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),nt>0){const mt=(Ct,d0,C0,ue,Dt,t0,o0)=>{At(Ct,d0,C0,ue,Dt,t0,o0),Ct.horizontal(Be(r,d0,C0,Y0-Dt,Y0-ue),B0+t0,!1)};for(const Ct of[Jt-.438,Jt+.002]){const d0=Ct+.068,C0=Ct+.368;for(const Dt of[Ct,C0])mt(s.timberDark,Dt,Dt+.068,-.17,-.11,1,2.08);for(const[Dt,t0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])mt(s.timberDark,d0,C0,-.17,-.11,Dt,t0);const ue=(Dt,t0,o0)=>{const[n0,Ht]=vt(r,Dt,Y0+o0);return[n0,B0+t0,Ht]};for(const Dt of[1.095,1.58])for(let t0=0;t0<12;t0++){const o0=Dt+.006+t0*.034,n0=[[o0,.118],[o0+.01,.118],[o0+.029,.154],[o0+.019,.154]];for(let Ht=0;Ht<4;Ht++){const[p0,g0]=n0[Ht],[u0,D0]=n0[(Ht+1)%4];s.timberDark.quad(ue(d0,p0,g0),ue(d0,u0,D0),ue(C0,u0,D0),ue(C0,p0,g0),o0,d0)}}}const Tt=6.17,It=(Ct,d0,C0,ue,Dt,t0,o0)=>mt(Ct,Tt+d0,Tt+C0,ue,Dt,t0,o0);It(s.ironB,-.178,.178,0,.003,.13,.39);for(const Ct of[-.178,.166])It(s.painted,Ct,Ct+.012,.003,.015,.13,.39);for(const Ct of[.13,.378])It(s.painted,-.166,.166,.003,.015,Ct,Ct+.012);It(s.painted,-.162,.162,.003,.009,.146,.374),It(s.painted,-.111,.111,.009,.016,.151,.369);for(const Ct of[.166,.326])It(s.painted,.153,.174,.009,.019,Ct,Ct+.032);It(s.ironB,-.147,-.132,.009,.014,.253,.267);continue}qo(s,At,Jt-.44,Jt,1,2.08,-.16,s.timberDark),qo(s,At,Jt,Jt+.44,1,2.08,-.16,s.timberDark),At(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const mt of[5.575,5.876])At(s.painted,mt,mt+.029,0,.019,.17,.45);for(const mt of[.17,.422])At(s.painted,5.604,5.876,0,.019,mt,mt+.028);for(let mt=0;mt<10;mt++){const Tt=.198+.0224*mt;At(s.painted,5.604,5.876,.004,.014,Tt,Tt+.019)}}const e0=new Ae(Vs(_t),t.ironGreen);e0.name="elena-door-grilles",e0.castShadow=e0.receiveShadow=!0,e.add(e0);const i0=new Ae(Vs(wt),t.brass);i0.name="elena-brass-knobs",e.add(i0);const R0=uo.signs[0],[h0,J0]=vt(r,Math.min(R0.along,x-R0.width/2-.05),Y0);m.push({x:h0,z:J0,y:B0+R0.up,nx:-r.cx,nz:-r.cz,text:R0.text.join(" "),w:R0.width});const X0=uo.hatch;Me(s.painted,r,X0.along-X0.width/2,X0.along+X0.width/2,Y0-.025,Y0,X0.up-X0.height/2,X0.up+X0.height/2);const Et=new be;vr(s,r,uo.lantern.along,en,Et);const[Ft,S0]=vt(r,uo.lantern.along,0),k0=new Ae(ys([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Ft,en-.386,S0,16),t.ceramicWhite);k0.name="elena-unlit-globe",e.add(k0);{const nt=vt(r,-.3,Y0+.3),it=vt(r,-.3,-Y0-.3),Mt=it[0]-nt[0],kt=it[1]-nt[1],Gt=Math.hypot(Mt,kt),At=[Mt/Gt,kt/Gt];e1(s,{p:nt,d:At,n:[At[1],-At[0]],len:Gt,H:p})}{const nt=ko.gateway,it=nt.opening[1],Mt=nt.thickness/2,kt=new Bs;kt.moveTo(-it-.16,0),kt.lineTo(-it,0);const Gt=nt.archCrown+.033;kt.lineTo(-it,Gt),kt.lineTo(it,Gt),kt.lineTo(it,0),kt.lineTo(it+.16,0),kt.lineTo(it+.16,nt.top-.13),kt.quadraticCurveTo(0,nt.top+.13,-it-.16,nt.top-.13);const At=new Xs(kt,{depth:nt.thickness,bevelEnabled:!1,curveSegments:24});At.rotateY(Math.atan2(T0.ax,T0.az));const[Pt,$t]=vt(T0,-Mt,0);At.translate(Pt,0,$t),A.add(At),M.push(At);const Jt=(Dt,t0,o0,n0)=>{const Ht=new Bs,p0=.145*(Dt/.98)**2,g0=nt.top-.005-p0-o0;Ht.moveTo(-Dt,g0),Ht.quadraticCurveTo(0,g0+2*p0,Dt,g0),Ht.lineTo(Dt,g0+n0),Ht.quadraticCurveTo(0,g0+n0+2*p0,-Dt,g0+n0);const u0=new Xs(Ht,{depth:2*t0,bevelEnabled:!1,curveSegments:24}),[D0,v0]=vt(T0,-t0,0);return u0.rotateY(Math.atan2(T0.ax,T0.az)).translate(D0,0,v0)},b0=Vs([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);A.add(b0),M.push(b0),Me(s.ironB,T0,-.141,.01,-it,it,nt.archCrown,Gt+.002),s.ironB.horizontal(Be(T0,-.141,.01,-it,it),nt.archCrown,!1);const w0=s.ironB.seed;for(const[Dt,t0,o0,n0]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ht=n0/2,p0=Ht-o0;Me(s.ironB,T0,Dt-Ht,Dt+Ht,t0-Ht,t0+Ht,-.004,.002),s.ironB.seed=-3170,Me(s.ironB,T0,Dt-p0,Dt+p0,t0-p0,t0+p0,.002,.004),s.ironB.seed=w0;for(const g0 of[-1,1]){const u0=Dt+g0*(p0-.045);Me(s.ironB,T0,u0-.018,u0+.018,t0-.006,t0+.006,.004,.005)}}Me(s.ironB,T0,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Dt of[-.39,-.164])Me(s.ironB,T0,-3.45,-3.19,Dt,Dt+.014,.002,.005);for(let Dt=0;Dt<9;Dt++){const t0=-3.45+.03*Dt;Me(s.ironB,T0,t0,t0+.02,-.376,-.164,.002,.005)}s.ironB.seed=w0;for(const Dt of nt.points){const t0=V0(T0,Dt[0],Dt[1])[1],o0=Math.sign(t0),n0=(E0,Vt,Qt,l0,ne,H0,Z0)=>Me(E0,T0,Vt,Qt,Math.min(l0*o0,ne*o0),Math.max(l0*o0,ne*o0),H0,Z0);n0(s.painted,-Mt,Mt,it+.16,Math.abs(t0),0,nt.height),n0(s.painted,-Mt-.025,Mt+.025,it+.14,Math.abs(t0),1.99,2.06);for(const E0 of[-Mt-.025,Mt])s.painted.horizontal(Be(T0,E0,E0+.025,o0*(it+.14),t0),1.99,!1);const Ht=Y2(o0),p0=vt(T0,Ht.a,Ht.c),g0=_e(p0,[Ht.da*T0.ax+Ht.dc*T0.cx,Ht.da*T0.az+Ht.dc*T0.cz]),u0=(E0,Vt,Qt,l0,ne)=>{Me(s.ironB,g0,E0,Vt,-Qt,Qt,l0,ne),s.ironB.horizontal(Be(g0,E0,Vt,-Qt,Qt),l0,!1)},D0=.72/6,v0=1.085;u0(0,.75,.014,.045,.076),u0(0,.75,.014,2.094,2.125);for(const E0 of[.015,.735])u0(E0-.014,E0+.014,.015,.073,2.097);for(const E0 of[v0-.335,v0+.335])u0(.026,.724,.009,E0-.006,E0+.006);for(let E0=1;E0<=5;E0++){const Vt=.015+D0*E0;if(E0===1||E0===5){u0(Vt-.007,Vt+.007,.0055,.074,v0-.041),u0(Vt-.007,Vt+.007,.0055,v0+.041,2.096);const[Qt,l0]=vt(g0,Vt,0);no.push(new gn(.041,.007,6,16).rotateY(-Math.atan2(g0.az,g0.ax)).translate(Qt,v0,l0))}else u0(Vt-.006,Vt+.006,.005,.074,2.096)}for(const E0 of[-1,1])for(const Vt of[-1,1]){const Qt=l0=>{const ne=l0.map(([H0,Z0])=>{const[K0,ze]=vt(g0,.375+E0*H0,0);return new ft(K0,v0+Vt*Z0,ze)});no.push(new Cn(new Mn(ne),20,.0045,5,!1))};Qt([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Qt([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const E0 of[-1,1])u0(.363,.387,.009,v0+E0*.244-.017,v0+E0*.244+.017);n0(s.ironB,-.14,-.101,it-.026,it+.002,0,nt.archCrown+.003);for(const E0 of[.23,1.54])n0(s.ironB,-.22,-.112,it-.037,it+.04,E0,E0+.07),s.ironB.horizontal(Be(T0,-.22,-.112,o0*(it-.037),o0*(it+.04)),E0,!1);const c0=o0>0?1.36:1.15;n0(s.painted,.13,8.75,c0,c0+.18,0,o0>0?2.78:1.88),n0(s.painted,.13,8.75,c0-.025,c0+.205,1.87,1.94);for(const E0 of[c0-.025,c0+.18])s.painted.horizontal(Be(T0,.13,8.75,o0*E0,o0*(E0+.025)),1.87,!1);if(o0>0){const E0=(Vt,Qt,l0)=>{const H0=Vt+1.62,Z0=(we,Le,mo,oo,Qe,ns)=>we.horizontal(Be(T0,Le,mo,oo,Qe),ns,!1);n0(s.timberDark,Vt,H0,c0-.03,c0,.62,Qt);const K0=Math.round((Qt-.65)/.049),ze=(Qt-.65)/K0;for(let we=0;we<K0;we++){const Le=.635+we*ze;n0(s.timber,Vt,H0,c0-.045,c0-.03,Le,Le+ze-.009),Z0(s.timber,Vt,H0,c0-.045,c0-.03,Le)}if(l0)for(const we of[Vt+.027,Vt+.81,H0-.027])n0(s.timberDark,we-.026,we+.026,c0-.052,c0-.045,.635,Qt);const Ie=Vt-.065,Se=H0+.065;n0(s.painted,Ie,Se,c0-.22,c0,.51,.6),n0(s.terra,Vt-.08,H0+.08,c0-.24,c0,.6,.635),Z0(s.painted,Ie,Se,c0-.22,c0,.51),Z0(s.terra,Ie,Se,c0-.24,c0-.22,.6);for(const[we,Le]of[[Vt-.08,Ie],[Se,H0+.08]])Z0(s.terra,we,Le,c0-.24,c0,.6);const ve=l0?16:12,je=l0?.008:.011,Ge=l0?s.ironB:s.ironG,Ye=Qt+.05;for(let we=0;we<=ve;we++){const Le=Vt+1.62*we/ve;n0(Ge,Le-je,Le+je,c0-.212,c0-.19,.63,Ye)}const Oe=l0?[.68,1.22,1.295,1.96,2.035,Ye-.035]:[.7,1.46,2.04],Fe=l0?.014:.028;for(const we of Oe){n0(Ge,Vt,H0,c0-.22,c0-.185,we,we+Fe),Z0(Ge,Vt,H0,c0-.22,c0-.185,we);for(const Le of[Vt,H0])n0(Ge,Le-.01,Le+.01,c0-.185,c0,we,we+Fe),Z0(Ge,Le-.01,Le+.01,c0-.185,c0,we)}};E0(2.55,2.02,!1),E0(6.4,2.61,!0);for(const Vt of bc)n0(s.painted,Vt-.4,Vt+.4,.79,c0,0,.31),n0(s.coir,Vt-.36,Vt+.36,.84,c0-.05,.31,.32)}const[G0,Q0]=vt(T0,.16,o0*1.01),[te,me]=vt(T0,.16,o0*2.38);h.push({p:[G0,Q0],q:[te,me],n:[-T0.ax,-T0.az],top:2.42,base:1.65})}{const t0=(p0,g0,u0,D0,v0,c0,G0)=>Me(p0,T0,-v0,-D0,-3.182+g0,-3.182+u0,c0,G0);t0(s.painted,-.503,.503,.146,.204,0,2.035),t0(s.ironB,-.405,.405,.201,.21,.025,1.967);const o0=s.timberDark.seed;s.timberDark.seed=15,t0(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const p0 of[-1,1]){const g0=p0*.346;t0(s.timberDark,g0-.034,g0+.034,.227,.249,.05,1.93);const u0=p0*.447;t0(s.painted,u0-.043,u0+.043,.202,.276,0,2.012)}for(const[p0,g0]of[[.05,.149],[.699,.788],[1.826,1.93]])t0(s.timberDark,-.313,.313,.228,.249,p0,g0);s.timberDark.seed=o0,t0(s.terra,-.429,.429,.188,.359,.004,.041),t0(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[n0,Ht]=vt(T0,-.278,-3.182-.327);no.push(new Ea(.031,10,8).translate(n0,.969,Ht));for(const[p0,g0,u0,D0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const v0=new Bs;v0.moveTo(-p0,u0),v0.quadraticCurveTo(0,u0+.154,p0,u0),v0.lineTo(p0,u0+D0),v0.quadraticCurveTo(0,u0+D0+.154,-p0,u0+D0),v0.closePath();const c0=new Xs(v0,{depth:g0+.164,bevelEnabled:!1,curveSegments:18}),[G0,Q0]=vt(T0,-g0,-3.182);c0.rotateY(Math.atan2(T0.ax,T0.az)).translate(G0,0,Q0),A.add(c0),M.push(c0)}t0(s.painted,-.452,.452,.152,.24,1.97,2.084)}{let Dt=function(Q0,te,me,E0,Vt,Qt,l0,ne=0,H0=0,Z0=0){const K0=(Se,ve)=>[D0(te+ve,E0===0?E0:E0+ve,Se),D0(me-ve,E0===0?E0:E0+ve,Se),D0(me-ve,Vt===1.87?Vt:Vt+Z0-ve,Se),D0(te+ve,Vt===1.87?Vt:Vt-ve,Se)],ze=K0(Qt,0),Ie=K0(l0,ne);Q0.quad(Ie[0],Ie[1],Ie[2],Ie[3],te+H0,E0);for(let Se=E0===0?1:0;Se<4;Se++){if(Se===2&&Vt===1.87)continue;const ve=(Se+1)%4;Q0.quad(ze[Se],ze[ve],Ie[ve],Ie[Se])}};const t0=ko.walls.find(Q0=>Q0.id==="elena-north-patio-east").doors[0],o0=4.4,n0=.625,Ht=t0.width/2,p0=t0.height,g0=n0+Ht+.1,u0=g0+.035,D0=(Q0,te,me)=>{const[E0,Vt]=vt(T0,o0+Q0,me-1.15);return[E0,te,Vt]};Dt(s.painted,-g0,g0,0,1.87,0,.004),Dt(s.painted,-n0+Ht,n0-Ht,0,1.87,.004,.022,.003);const v0=new un().setFromUnitVectors(new ft(0,1,0),new ft(T0.cx,0,T0.cz));for(const Q0 of[-1,1]){const te=Q0*n0,me=te-Ht,E0=te+Ht;Dt(s.ironB,me,E0,0,p0,.004,.006);const Vt=Q0<0,Qt=Vt?.018:.031,l0=me+Qt+.007,ne=E0-Qt-.007,H0=p0-Qt-.007;if(Dt(s.timberDark,me+.002,me+Qt,.004,p0-.002,.006,.018,.003),Dt(s.timberDark,E0-Qt,E0-.002,.004,p0-.002,.006,.018,.003),Dt(s.timberDark,me+Qt+.001,E0-Qt-.001,p0-Qt,p0-.002,.006,.018,.003),Vt){Dt(s.timberDark,l0,ne,.012,H0,.006,.008);const ve=(ne-l0)/10;for(let je=0;je<10;je++){const Ge=l0+je*ve;Dt(s.timber,Ge+.001,Ge+ve-.001,.014,H0-.002,.008,.012,.0025,.317*je)}}else{const ve=l0+.081,je=ne-.081,Ge=(je-ve)/7;for(const we of[l0,je+.001])Dt(s.timberDark,we,we+.08,.012,H0,.006,.015,.005);for(const[we,Le]of[[.012,.098],[.669,.782]])Dt(s.timberDark,ve,je,we,Le,.006,.016,.005);const Ye=we=>p0-.166+.047*(1-(2*we/7-1)**2),Oe=we=>{const Le=ve+we*Ge,mo=Ye(we);return[D0(Le,mo,.006),D0(Le,mo+.008,.016),D0(Le,H0,.016),D0(Le,H0,.006)]};let Fe=Oe(0);s.timberDark.quad(Fe[0],Fe[1],Fe[2],Fe[3]);for(let we=0;we<7;we++){const Le=ve+we*Ge,mo=Le+Ge,oo=Oe(we+1);for(let Qe=0;Qe<3;Qe++)s.timberDark.quad(Fe[Qe],oo[Qe],oo[Qe+1],Fe[Qe+1],Le,Fe[Qe][1]);Fe=oo,Dt(s.timberDark,Le+.001,mo-.001,.1,.667,.006,.01,.002,.23*we),Dt(s.timberDark,Le+.001,mo-.001,.784,Ye(we)-.002,.006,.01,.002,.23*we,Ye(we+1)-Ye(we))}s.timberDark.quad(Fe[3],Fe[2],Fe[1],Fe[0])}const Z0=Q0<0?me-.1:E0;if(Dt(s.painted,Z0,Z0+.1,0,1.87,.004,.019,.003),Vt)Dt(s.ironB,Z0+.011,Z0+.089,1.35,1.46,.019,.021),Dt(s.painted,Z0+.018,Z0+.082,1.357,1.453,.021,.024);else{const ve=g0+.15;Dt(s.ironB,ve-.074,ve+.074,1.536,1.684,-.001,.01,.002),Dt(s.ironB,ve-.106,ve+.106,1.304,1.416,-.001,.008,.002),Dt(s.painted,ve-.094,ve+.094,1.316,1.404,.008,.011,.001)}const[K0,ze,Ie]=D0(te+Q0*(Ht-.065),.83,.0175),Se=new jo(.026,.016,.013,12);no.push(Se.applyQuaternion(v0).translate(K0,ze,Ie))}const c0=Q0=>{const te=2.025-.035*Math.cos(2*Math.PI*Q0/u0);return[D0(Q0,1.94,.022),D0(Q0,te,.022),D0(Q0,te,-.194),D0(Q0,1.94,-.194)]};let G0=c0(-u0);s.painted.quad(G0[0],G0[1],G0[2],G0[3]);for(let Q0=1;Q0<=40;Q0++){const te=c0(u0*(Q0/20-1));for(let me=0;me<3;me++)s.painted.quad(G0[me],te[me],te[me+1],G0[me+1]);G0=te}s.painted.quad(G0[3],G0[2],G0[1],G0[0])}const y0=M1.walls.find(Dt=>Dt.id==="elena-north-corner-patio-wall");for(let Dt=0;Dt<2;Dt++){const t0=y0.points[Dt],o0=y0.points[Dt+1],n0=Math.hypot(o0[0]-t0[0],o0[1]-t0[1]),Ht=[(o0[0]-t0[0])/n0,(o0[1]-t0[1])/n0],p0=[Ht[1],-Ht[0]],g0={p:t0,d:Ht,n:p0,H:y0.height},u0=_o(g0);u0(s.stucco,Dt===1?.012:-.12,n0,-y0.thickness,0,0,y0.height),u0(s.painted,-.14,n0+.14,-y0.thickness-.03,.04,y0.height,y0.height+.065);const D0=(v0,c0=0)=>[t0[0]+v0*Ht[0]+c0*p0[0],t0[1]+v0*Ht[1]+c0*p0[1]];if(Dt)$f(s,g0,e,t,a,cc.lamp.out+y0.thickness/2);else{const{centre:v0,y:c0,tileW:G0,words:Q0,gap:te}=cc.sign,[me,E0]=D0(v0-.04);m.push({x:me,z:E0,y:c0,nx:p0[0],nz:p0[1],text:Q0.join(" "),w:Q0.join("").length*G0+2*te});const Vt=y0.doors[0],Qt=Math.hypot(Vt.at[0]-t0[0],Vt.at[1]-t0[1]);for(let l0=0;l0<10;l0++){const ne=Qt+Vt.width*(l0/10-.5);u0(s.timberDark,ne,ne+Vt.width/10-.003,0,.046,0,Vt.height)}u0(s.ironB,Qt-.07,Qt-.035,.04,.1,1.07,1.14)}for(const v0 of cc.climbers.filter(c0=>c0.segment===Dt))h.push({p:D0(v0.from),q:D0(v0.to),n:p0,top:v0.base+v0.height-.17,base:v0.base,stemAt:Dt===0?.36:void 0})}const z0=eo.doorWidth/2;Me(s.painted,v,-2.5/2,eo.wallWidth/2,-.09,.09,0,eo.wallHeight+eo.rise);const mt=s.painted.seed,Tt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Dt of eo.steps){const t0=Dt.radius??0,o0=Dt.width/2,n0=(u0,D0,v0,c0,G0,Q0,te)=>{const me=o0-t0,E0=Dt.front+t0;if(!t0||c0>=E0||D0>=-me&&v0<=me){Me(u0,v,D0,v0,c0,G0,Q0,te);return}const Vt=[vt(v,D0,G0),vt(v,v0,G0)],Qt=new Map;for(const l0 of[1,-1]){let ne=l0>0?v0:D0;if(l0*ne<=me){Vt.push(vt(v,ne,c0));continue}l0>0&&u0===s.painted&&Q0>0&&(Vt.push(vt(v,v0,E0)),ne-=.004);for(let H0=0;H0<=16;H0++){const Z0=(l0>0?H0:16-H0)*Math.PI/32,K0=l0*me+(ne-l0*me)*Math.cos(Z0),ze=Math.cos(Z0)/(ne-l0*me),Ie=Math.sin(Z0)/(c0-E0),Se=Math.hypot(ze,Ie);Qt.set(Vt.length,[(v.ax*ze+v.cx*Ie)/Se,0,(v.az*ze+v.cz*Ie)/Se]),Vt.push(vt(v,K0,E0+(c0-E0)*Math.sin(Z0)))}}u0.horizontal(Vt,te),Vt.forEach(([l0,ne],H0)=>{const Z0=(H0+1)%Vt.length,[K0,ze]=Vt[Z0],Ie=Qt.get(H0),Se=Qt.get(Z0);if(!Ie||!Se||Ie[0]*Se[0]+Ie[2]*Se[2]>.999999){u0.quad([l0,Q0,ne],[K0,Q0,ze],[K0,te,ze],[l0,te,ne]);return}const ve=Math.hypot(K0-l0,ze-ne),je=u0.vertex([l0,Q0,ne],Ie,0,0),Ge=u0.vertex([K0,Q0,ze],Se,ve,0),Ye=u0.vertex([K0,te,ze],Se,ve,te-Q0),Oe=u0.vertex([l0,te,ne],Ie,0,te-Q0);u0.tri(je,Ge,Ye),u0.tri(je,Ye,Oe)})};n0(s.painted,-Dt.width/2,Dt.width/2,Dt.front,Dt.back,0,Dt.top-.02),n0(s.painted,-Dt.width/2+.001,Dt.width/2-.001,Dt.front+.002,Dt.back-.001,Dt.top-.02,Dt.top-.003);const Ht=Math.round(Dt.width/eo.tile),p0=Dt.width/Ht,g0=(Dt.back-Dt.front)/2;for(let u0=0;u0<2;u0++){const D0=Dt.front+u0*g0;for(let v0=0;v0<Ht;v0++){const c0=v0*p0-Dt.width/2;n0(s.terra,c0,c0+p0-.004,D0,D0+g0-.004,Dt.top-.02,Dt.top)}}}s.painted.seed=mt,s.terra.seed=Tt;{const{height:Dt,ring:t0}=eo.bed,[o0,n0]=eo.steps,[Ht,p0]=V0(v,t0[0][0],t0[0][1]),{width:g0,end:u0,far:D0,near:v0,bend:c0,shoulder:G0,start:Q0}=Q2(v),te=n0.width/2,me=c0+g0/2,E0=-.18/2,Vt=g0/2-.003,Qt=(K0,ze)=>vt(v,K0,ze),l0=[Qt(te,E0),Qt(te,n0.back),Qt(te,o0.back),Qt(c0+Vt,o0.back),Qt(c0+Vt,v0+Vt),Qt(Q0,v0+Vt),Qt(G0,D0+Vt),Qt(u0,D0+Vt),Qt(u0,E0)],ne=(K0,ze,Ie)=>s.painted.quad([ze[0],Ie,ze[1]],[K0[0],Ie,K0[1]],[K0[0],Dt,K0[1]],[ze[0],Dt,ze[1]]);ne(l0[1],l0[2],n0.top-.02);for(let K0=2;K0<l0.length-1;K0++)ne(l0[K0],l0[K0+1],K0===2?o0.top-.02:-.012);const H0=Dt-.06,Z0=[Qt(me+.035,v0+g0/2+.035),Qt(me+.035,o0.back+.035),Qt(Ht+.014,o0.back+.035),Qt(Ht+.014,E0-.11),Qt(u0-.06,E0-.11),Qt(u0-.06,p0+.105)];s.painted.horizontal(l0,Dt,!0,void 0,[Z0]);for(let K0=0;K0<Z0.length;K0++)ne(Z0[K0],Z0[(K0+1)%Z0.length],H0);s.coir.horizontal(Z0,H0)}{const{ring:Dt,height:t0}=eo.eastPlanter,[,,[o0],[,n0],[Ht]]=Dt.map(([Oe,Fe])=>V0(v,Oe,Fe)),[p0,g0,u0]=eo.steps,D0=-g0.width/2,v0=-.18/2,c0=(Oe,Fe)=>vt(v,Oe,Fe),G0=Ht+.12,Q0=[c0(D0,v0),c0(D0,u0.front),c0(D0,g0.back-.004),c0(D0,p0.back),c0(-p0.width/2,p0.back),c0(o0,p0.back),c0(o0,n0+.03),c0(o0-.009,n0+.009),c0(o0-.03,n0),c0(G0,n0),c0(G0,-1.119),c0(Ht-.018,-1.119),c0(Ht-.018,v0),c0(-2.5/2,v0)],te=(Oe,Fe,we)=>{for(let Le=0;Le<we;Le++){const[mo,oo]=Oe[Le],[Qe,ns]=Oe[(Le+1)%Oe.length],as=Fe[Le]??-.012;as>=t0||s.painted.quad([mo,as,oo],[Qe,as,ns],[Qe,t0,ns],[mo,t0,oo])}};te(Q0,[u0.top,g0.top-.02,g0.top,p0.top-.02],4),te(Q0.slice(10),[],Q0.length-11);const me=Q0.slice(),E0=.022,Vt=s.painted,Qt=(Oe,Fe)=>{const[we,Le]=Q0[Oe],mo=Math.max(0,Math.min(2,Oe-6))*Math.PI/4,oo=v.ax*Math.cos(mo)-v.cx*Math.sin(mo),Qe=v.az*Math.cos(mo)-v.cz*Math.sin(mo),ns=[];for(let as=-1;as<=5;as++){const Za=Math.max(as,0)*Math.PI/10,Ys=Math.cos(Za),L1=Math.sin(Za),R1=E0*(1-Ys),C1=as<0?-.012:t0-E0*(1-L1),Ss=[we-oo*R1,Le-Qe*R1];as===5&&(me[Oe]=Ss),ns.push(Vt.vertex([Ss[0],C1,Ss[1]],Fe?[Fe[0],0,Fe[1]]:[oo*Ys,L1,Qe*Ys],Oe,C1))}return ns};let l0=Qt(5);for(let Oe=6;Oe<=9;Oe++){const Fe=Qt(Oe);for(let we=1;we<l0.length;we++)Vt.tri(l0[we-1],Fe[we-1],Fe[we]),Vt.tri(l0[we-1],Fe[we],l0[we]);l0=Fe}const ne=(Oe,Fe,we)=>{const Le=([Qe,ns],as)=>Vt.vertex([Qe,as,ns],[we[0],0,we[1]],Oe,as),mo=[Le(Q0[Fe],-.012),...Qt(Oe,we)],oo=Le(Q0[Fe],t0);Fe>Oe&&mo.reverse();for(let Qe=1;Qe<mo.length;Qe++)Vt.tri(oo,mo[Qe-1],mo[Qe])};ne(5,4,[-v.cx,-v.cz]),ne(9,10,[v.ax,v.az]);const H0=-p0.width/2+5e-4,Z0=p0.top-5e-4,K0=p0.back-.004,ze=c0(H0,n0),Ie=Q0[8],Se=c0(H0,K0),ve=c0(o0,K0),je=(Oe,[Fe,we],[Le,mo],oo,Qe)=>Oe.quad([Fe,oo,we],[Le,oo,mo],[Le,Qe,mo],[Fe,Qe,we]);s.painted.seed=s.terra.seed=-1,je(s.painted,ze,Ie,-.012,p0.top-.02),je(s.terra,ze,Ie,p0.top-.02,Z0),s.terra.horizontal([ze,Ie,Q0[7],Q0[6],ve,Se],Z0),je(s.terra,ve,c0(-p0.width/2,K0),Z0-.003,Z0),s.painted.horizontal([c0(H0+.001,K0),ve,Q0[5],c0(H0+.001,p0.back)],Z0-.003),s.painted.seed=mt,s.terra.seed=Tt;const Ge=[c0(Ht+.1,n0+.12),c0(o0,n0+.12),c0(o0,v0-.09),c0(Ht+.1,v0-.09)];s.painted.horizontal(me,t0,!0,void 0,[Ge]);const Ye=t0-.065;te(Ge,Ge.map(()=>Ye),Ge.length),s.coir.horizontal(Ge,Ye)}{const Dt=eo.rise,t0=Dt+eo.doorHeight,o0=z0-.054,n0=o0-.077,Ht=s.timberDark,p0=Ht.seed,g0=(Vt,Qt,l0)=>{const[ne,H0]=vt(v,Vt,Qt);return[ne,l0,H0]},u0=[[Dt+.009,Dt+.124],[Dt+.67,Dt+.819],[t0-.168,t0-.079]];Me(Ht,v,-z0,z0,-.098,-.086,Dt,t0);for(const[Vt,Qt]of[[u0[0][1],u0[1][0]],[u0[1][1],u0[2][0]]]){const l0=Qt-Vt,ne=B0+Es+.1;Ht.seed=-l0;for(let H0=0;H0<4;H0++){const Z0=n0*(H0*.5-1),K0=Z0+n0*.5,ze=(Se,ve)=>[H0%2?.106-Se:Se,ne+(H0<2?ve:l0-ve)],Ie=(Se,ve,je,Ge,Ye,Oe)=>Ht.quadUV(g0(Se,ve,Vt),g0(Se,ve,Qt),g0(Ge,Ye,Qt),g0(Ge,Ye,Vt),ze(je,0),ze(je,l0),ze(Oe,l0),ze(Oe,0));Ie(Z0,-.098,0,Z0+.005,-.108,.003),Ie(Z0+.005,-.108,.003,K0-.005,-.108,.103),Ie(K0-.005,-.108,.103,K0,-.098,.106)}}Ht.seed=p0;for(const Vt of[-1,1]){const Qt=(l0,ne,H0,Z0)=>Me(Ht,v,Vt>0?l0:-ne,Vt>0?ne:-l0,H0,-.097,Dt,Z0);Qt(n0,o0,-.13,t0-.079),Qt(o0+.009,z0,-.125,t0-.046),Qt(o0+.017,o0+.032,-.142,t0-.061)}Me(Ht,v,-z0,z0,-.125,-.097,t0-.046,t0),Me(Ht,v,-o0-.032,o0+.032,-.142,-.097,t0-.061,t0-.046),Ht.horizontal(Be(v,-o0-.032,o0+.032,-.142,-.098),t0-.061,!1);for(const[Vt,Qt]of u0){const l0=(ne,H0,Z0,K0)=>Ht.quadUV(g0(-n0,H0,ne),g0(-n0,K0,Z0),g0(n0,K0,Z0),g0(n0,H0,ne),[ne,0],[Z0,0],[Z0,2*n0],[ne,2*n0]);l0(Vt,-.098,Vt,-.124),l0(Vt,-.124,Vt+.007,-.13),l0(Vt+.007,-.13,Qt-.007,-.13),l0(Qt-.007,-.13,Qt,-.124),l0(Qt,-.124,Qt,-.098)}const D0=-o0+.041,v0=Dt+.81;Me(s.ironB,v,D0-.017,D0+.017,-.141,-.128,v0-.126,v0+.058),Me(s.ironB,v,D0-.009,D0+.009,-.18,-.139,v0-.009,v0+.009),Me(s.ironB,v,D0-.012,D0+.079,-.184,-.17,v0-.009,v0+.009);const[c0,G0]=vt(v,D0+.049,-.129),Q0=new ft(-v.cx,0,-v.cz),te=new un().setFromUnitVectors(new ft(0,1,0),Q0),me=ys([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);no.push(me.applyQuaternion(te).translate(c0,v0-.091,G0));for(const Vt of[-z0-eo.frame.width,z0])Me(s.painted,v,Vt,Vt+eo.frame.width,-.15,.1,0,2.36);Me(s.painted,v,-z0,z0,-.15,.1,t0,2.36),s.painted.horizontal(Be(v,-z0,z0,-.15,-.125),t0,!1);const E0=(Vt,Qt,l0,ne,H0)=>{const Z0=ze=>{const Ie=Vt*(ze/8-1),Se=.0275*(1+Math.cos(Math.PI*Ie/Vt)),ve=(je,Ge)=>{const[Ye,Oe]=vt(v,Ie,je);return[Ye,Ge+Se,Oe]};return[ve(Qt-.06,ne),ve(-Qt,ne),ve(-Qt,l0),ve(Qt-.06,l0)]};let K0=Z0(0);s.painted.quad(K0[0],K0[1],K0[2],K0[3]);for(let ze=1;ze<=16;ze++){const Ie=Z0(ze);for(let Se=H0?0:1;Se<4;Se++){const ve=(Se+1)%4;s.painted.quad(K0[Se],Ie[Se],Ie[ve],K0[ve])}K0=Ie}s.painted.quad(K0[3],K0[2],K0[1],K0[0])};E0(eo.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),E0(eo.frame.copingHalfWidth,.205,2.34,2.395,!0)}const It=M1.walls.find(Dt=>Dt.id==="cervantes-north-garden-wall-west"),[Ct,d0]=It.points,C0=_e(d0,[Ct[0]-d0[0],Ct[1]-d0[1]]),ue=Math.hypot(Ct[0]-d0[0],Ct[1]-d0[1]);Me(s.painted,C0,0,ue,-.11,.11,0,It.height+We),Me(s.painted,C0,0,ue,-.14,.14,It.height+We,It.height+We+.065);for(const Dt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:vt(C0,Dt,-.13),q:vt(C0,Dt+2.12,-.13),n:[-C0.cx,-C0.cz],top:2.75,base:1.25});for(const Dt of[-.535,-.175])Me(s.ironB,le,-1.015,-.665,Dt-.175,Dt+.175,0,.004),Me(o,le,-1.004,-.676,Dt-.164,Dt+.164,.004,.006);Jo.forEach((Dt,t0)=>{const o0=We*(t0+1)/Jo.length,[n0,Ht,p0,g0]=Be(le,Dt,Jo[t0+1]??Oo,.02,.78),u0=(D0,v0,c0=0)=>s.painted.quad([D0[0],c0,D0[1]],[v0[0],c0,v0[1]],[v0[0],o0,v0[1]],[D0[0],o0,D0[1]],0,c0);u0(Ht,n0),u0(g0,p0),u0(n0,g0,We*t0/Jo.length),t0===Jo.length-1&&u0(p0,Ht),Me(o,le,Dt-.016,Dt+.095,.01,.78,o0-.043,o0+.004)})}Af(s,t,e,m,h);const Nt=xo,P0=6.05;Me(s.stucco,Nt,Is,Ko,-Je-.3,-Je,0,P0),Me(s.stucco,Nt,Is,Ko,Je,Je+.3,0,P0),Me(s.painted,Nt,Is,Ko,-Je,Je,Ds,Ds+.25),Me(s.stucco,Nt,Is,Ko,-Je-.3,Je+.3,P0-.2,P0),s.soffit.horizontal(Be(Nt,Is,Ko,-Je,Je),Ds,!1),M.push(Un(Nt,Is-.3,Je+.3,0,P0,Je-.1,We+1.48,.3)),M.push(Un(Nt,Ko-.3,Je+.3,0,P0,1.1,We+1.73,.3));{const[nt,it]=vt(Nt,3.4,0);vr(s,Nt,3.4,Ds),c.push({x:nt,y:Ds-.39,z:it}),a.push({x:nt,y:Ds-.39,z:it,hanging:!0});const Mt=vt(Nt,Is-.3,-Je-.3),kt=vt(Nt,Is-.3,Je+.3),Gt=kt[0]-Mt[0],At=kt[1]-Mt[1],Pt=Math.hypot(Gt,At),$t=[Gt/Pt,At/Pt];e1(s,{p:Mt,d:$t,n:[-Nt.ax,-Nt.az],len:Pt,H:P0});const Jt=vt(Nt,1.68,Je-.01);m.push({x:Jt[0],y:We+1.74,z:Jt[1],nx:-Nt.cx,nz:-Nt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const b0 of[-1,1]){const w0=(y0,z0,mt,Tt,It,Ct,d0)=>Me(y0,Nt,z0,mt,b0*Je-Math.max(b0*Tt,b0*It),b0*Je-Math.min(b0*Tt,b0*It),We+Ct,We+d0);w0(s.painted,Is,7.1,0,.045,0,.14),w0(s.timberDark,2.24,3.96,0,.084,0,2.3),w0(s.painted,2.18,4.02,0,.26,0,.095),w0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const y0 of[2.33,3.11]){w0(s.timber,y0,y0+.76,.084,.11,.11,2.22);for(const[z0,mt]of[[.2,.86],[.97,2.13]])w0(s.timberDark,y0+.08,y0+.68,.11,.132,z0,mt),w0(s.timber,y0+.11,y0+.65,.132,.145,z0+.035,mt-.035)}for(const y0 of[3.02,3.16])w0(s.ironB,y0,y0+.034,.11,.19,.92,.98);w0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let y0=0;y0<18;y0++)w0(s.timber,5.16,5.88,.035,.056,1.04+.055*y0,1.08+.055*y0);w0(s.terra,5.08,5.96,0,.13,.96,1)}}{const nt=Ts.find(y0=>y0.id==="miguel-inner"),it=nt.pts[nt.pts.length-2],Mt=nt.pts[nt.pts.length-1],kt=_e(it,[Mt[0]-it[0],Mt[1]-it[1]]),Gt=Math.hypot(Mt[0]-it[0],Mt[1]-it[1]);M.push(Un(kt,Gt-.6,2.6,0,3.6,.85,We+2,.35));for(const y0 of[-1,1]){const z0=(It,Ct,d0,C0,ue,Dt,t0)=>Me(It,ho,Ct,d0,y0>0?C0:-ue,y0>0?ue:-C0,We+Dt,We+t0);z0(s.painted,-.36,us-.94,1.27,1.55,0,3.4),z0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const It of[1.14,1.85]){for(const[Ct,d0]of[[.12,.84],[.95,2.15]])z0(s.timber,It,It+.65,1.18,1.2,Ct,d0);z0(s.ironB,It+.53,It+.58,1.13,1.19,.89,.95)}z0(s.painted,1.03,2.63,1.03,1.265,0,.08);const mt=vt(ho,us-1,y0*.54),Tt=vt(ho,us-1,y0*1.7);h.push({p:mt,q:Tt,n:[-ho.ax,-ho.az],top:3.28,base:2.48})}s.soffit.horizontal(Be(ho,-.35,us,-1.27,1.27),Ds,!1),Me(s.painted,ho,-.35,us,-1.4,1.4,Ds,Ds+.24);for(const y0 of[2.55,7.35])vr(s,ho,y0,Ds);for(const y0 of[-1,1]){const z0=1.27*y0,mt=Math.min(z0,z0-y0*.05),Tt=Math.max(z0,z0-y0*.05);Me(s.timberDark,ho,6.35,7.26,mt,Tt,We,We+2.14);for(let It=0;It<3;It++)Me(s.timber,ho,6.43,7.18,mt-.02,Tt+.02,We+.16+It*.63,We+.71+It*.63)}M.push(Un(ho,us-1.18,1.55,0,4,1.05,We+1.68,.24));const At=vt(kt,Gt-.6,2.6),Pt=vt(kt,Gt-.6,-2.6),$t=Pt[0]-At[0],Jt=Pt[1]-At[1],b0=Math.hypot($t,Jt),w0=[$t/b0,Jt/b0];e1(s,{p:At,d:w0,n:[w0[1],-w0[0]],len:b0,H:3.6})}const N0=(nt,it)=>{const[Mt,kt]=V0(le,nt,it);return Mt>-.95&&Mt<4.3&&kt<0},f0=(nt,it)=>$i(i,nt,it),q0=(nt,it)=>hs(Zo[1],nt,it,.35)||hs(Zo[2],nt,it,.35)||hs(Zo[3],nt,it,.35)||hs(Zo[0],nt,it,.1);for(const nt of Ts){let it=0;for(let Mt=0;Mt+1<nt.pts.length;Mt++){const kt=nt.pts[Mt],Gt=nt.pts[Mt+1],At=Math.hypot(Gt[0]-kt[0],Gt[1]-kt[1]),Pt=[(Gt[0]-kt[0])/At,(Gt[1]-kt[1])/At];for(const $t of[-1,1]){const Jt=[-Pt[1]*$t,Pt[0]*$t],b0=.3;let w0=null,y0=null;const z0=Tt=>{if(w0===null)return;const It=w0,Ct=Tt,d0=kt[0]+Pt[0]*((It+Ct)/2)+Jt[0]*(nt.hw+.06),C0=kt[1]+Pt[1]*((It+Ct)/2)+Jt[1]*(nt.hw+.06),ue=I2(d0,C0);if(nt.id==="cervantes"&&$t>0&&(Mt===2||Mt===1&&It>At-1.3)){w0=null;return}if(nt.id==="elena-north"&&$t>0&&Math.abs(It-23.7)<.01&&Ct>It+1){const Dt=(G0,Q0,te)=>[kt[0]+Pt[0]*G0+Jt[0]*Q0,te,kt[1]+Pt[1]*G0+Jt[1]*Q0],t0=G0=>[Dt(G0,.75,0),Dt(G0,.75,.055),Dt(G0,.762,.083),Dt(G0,.79,.095),Dt(G0,.87,.095),Dt(G0,.87,0)],o0=G0=>[Dt(G0,.75,0),Dt(G0,.75,.2),Dt(G0,.87,.2),Dt(G0,.87,0)],n0=t0(It),Ht=t0(It+.12),p0=o0(It+.74),g0=o0(Ct);for(let G0=0;G0<4;G0++)s.painted.quad(n0[G0],n0[G0+1],Ht[G0+1],Ht[G0]);s.painted.quad(n0[0],n0[5],n0[4],n0[1]),s.painted.quad(n0[1],n0[4],n0[3],n0[2]),s.painted.quad(Ht[0],Ht[1],p0[1],p0[0]);for(const G0 of[1,2]){const Q0=Ht[G0],te=Ht[G0+1],me=p0[1],E0=ha(Q0,te,me),Vt=Math.hypot(te[0]-Q0[0],te[1]-Q0[1],te[2]-Q0[2]);s.painted.tri(s.painted.vertex(Q0,E0,0,0),s.painted.vertex(te,E0,Vt,0),s.painted.vertex(me,E0,0,.62))}s.painted.quad(Ht[3],Ht[4],p0[2],p0[1]),s.painted.quad(Ht[4],Ht[5],p0[3],p0[2]);for(let G0=0;G0<3;G0++)s.painted.quad(p0[G0],p0[G0+1],g0[G0+1],g0[G0]);s.painted.quad(g0[0],g0[1],g0[2],g0[3]);const u0=Dt(It,1.108,0),D0=Dt(It,1.108,.095),v0=Dt(It+.12,1.108,0),c0=Dt(It+.12,1.108,.095);s.painted.quad(n0[5],u0,D0,n0[4]),s.painted.quad(n0[4],D0,c0,Ht[4]),s.painted.quad(Ht[4],c0,v0,Ht[5]),s.painted.quad(D0,u0,v0,c0),w0=null;return}if(nt.id==="elena-north"&&$t<0&&Math.abs(It-19.5)<.01&&Ct>24.25){const Dt=(g0,u0,D0)=>[kt[0]+Pt[0]*g0+Jt[0]*u0,D0,kt[1]+Pt[1]*g0+Jt[1]*u0],t0=[[It,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Ct,.2,0]].map(([g0,u0,D0])=>[Dt(g0,.75,0),Dt(g0,.75,u0-D0),Dt(g0,.765,u0),Dt(g0,.87,u0),Dt(g0,.87,0)]);for(let g0=1;g0<t0.length;g0++){const u0=t0[g0-1],D0=t0[g0];for(let v0=0;v0<4;v0++)s.painted.quad(u0[v0],D0[v0],D0[v0+1],u0[v0+1])}const o0=t0[0],n0=t0[t0.length-1],Ht=Dt(It,.765,0),p0=Dt(Ct,.765,0);s.painted.quad(o0[4],Ht,o0[2],o0[3]),s.painted.quad(Ht,o0[0],o0[1],o0[2]),s.painted.quad(n0[0],p0,n0[2],n0[1]),s.painted.quad(p0,n0[4],n0[3],n0[2]),w0=null;return}if(nt.id==="cervantes"&&Mt===1&&$t<0&&Math.abs(Ct-12.6)<.01&&It<11.28){const Dt=(c0,G0,Q0)=>[kt[0]+Pt[0]*c0+Jt[0]*G0,Q0,kt[1]+Pt[1]*c0+Jt[1]*G0],t0=[[It,.75,.87,ue+.2],[11.28,.75,.87,ue+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([c0,G0,Q0,te])=>[Dt(c0,G0,0),Dt(c0,Q0,0),Dt(c0,G0,te),Dt(c0,Q0,te)]),[o0,n0,Ht,p0]=t0[0];s.painted.quad(n0,o0,Ht,p0);for(let c0=1;c0<t0.length;c0++){const[G0,Q0,te,me]=t0[c0-1],[E0,Vt,Qt,l0]=t0[c0];s.painted.quad(G0,E0,Qt,te),s.painted.quad(Vt,Q0,me,l0),s.painted.quad(me,te,Qt,l0)}const[g0,u0,D0,v0]=t0[t0.length-1];s.painted.quad(g0,u0,v0,D0),w0=null;return}if(nt.id==="cervantes"&&Mt===2){const Dt=(o0,n0,Ht)=>[kt[0]+Pt[0]*o0+Jt[0]*n0,Ht,kt[1]+Pt[1]*o0+Jt[1]*n0],t0=[It,...It<Oo&&Ct>Oo?[Oo]:[],Ct];for(let o0=1;o0<t0.length;o0++){const n0=t0[o0-1],Ht=t0[o0],p0=.18+We*Math.min(1,n0/Oo),g0=.18+We*Math.min(1,Ht/Oo),u0=$t>0?.75:.87,D0=1.62-u0;s.painted.quad(Dt(n0,u0,p0),Dt(n0,D0,p0),Dt(Ht,D0,g0),Dt(Ht,u0,g0)),s.painted.quad(Dt(n0,u0,0),Dt(n0,u0,p0),Dt(Ht,u0,g0),Dt(Ht,u0,0)),s.painted.quad(Dt(Ht,D0,0),Dt(Ht,D0,g0),Dt(n0,D0,p0),Dt(n0,D0,0))}w0=null;return}s.painted.obox(d0,C0,Pt[0],Pt[1],Ct-It,.12,0,ue+.2),w0=null},mt=Tt=>{if(y0===null)return;const It=y0,Ct=Tt;if(Ct-It>.5){const d0=nt.front+.13,C0=kt[0]+Pt[0]*((It+Ct)/2)+Jt[0]*d0,ue=kt[1]+Pt[1]*((It+Ct)/2)+Jt[1]*d0,Dt=Mt===2&&$t<0&&Math.abs(It-4.2)<.01&&Ct===At,t0=nt.id==="cervantes"&&(Dt||Mr(C0,ue))?Wo([s.stucco.idx,s.painted.idx]):void 0,o0=1.85;s.stucco.obox(C0,ue,Pt[0],Pt[1],Ct-It,.26,-.02,o0),s.painted.obox(C0,ue,Pt[0],Pt[1],Ct-It+.02,.32,o0,o0+.06),s.painted.obox(C0,ue,Pt[0],Pt[1],Ct-It,.2,o0+.06,o0+.12);const n0=_e([C0,ue],Pt),Ht=(Ct-It)/2,p0=Be(n0,-Ht-.01,Ht+.01,-.16,.16),g0=Be(n0,-Ht,Ht,-.13,.13);s.painted.horizontal(p0,o0,!1,void 0,[g0]),t0==null||t0();const u0=[kt[0]+Pt[0]*It+Jt[0]*nt.front,kt[1]+Pt[1]*It+Jt[1]*nt.front],D0=[kt[0]+Pt[0]*Ct+Jt[0]*nt.front,kt[1]+Pt[1]*Ct+Jt[1]*nt.front];h.push({p:u0,q:D0,n:[-Jt[0],-Jt[1]],top:o0+.1})}y0=null};for(let Tt=0;Tt<At;Tt+=b0){const It=Tt+b0/2,Ct=kt[0]+Pt[0]*It+Jt[0]*(nt.hw+.06),d0=kt[1]+Pt[1]*It+Jt[1]*(nt.hw+.06);let C0=!f0(Ct,d0)&&!q0(Ct,d0);for(const te of Ts)te!==nt&&Ln(te,Ct,d0).d<te.hw+.1&&(C0=!1);for(const te of Zo)hs(te,Ct,d0,.05)&&(C0=!1);Ct>De.x0&&Ct<De.x1&&d0>De.z0&&d0<De.z1&&(C0=!1);const ue=nt.id==="pool-link"||nt.id==="elena-north"&&It<S2+8.8,Dt=nt.id==="cervantes"&&$t>0&&Math.abs(V0(v,Ct,d0)[0])<.72,t0=nt===P2||nt===ti&&(Mt>0||It>29.6||It<($t>0?18.6:10)),o0=nt.id==="cervantes"&&$t<0&&N0(Ct,d0);(Dt||ue||t0||o0)&&(C0=!1);const n0=nt.id==="cervantes"&&Mr(Ct,d0);C0&&!n0&&w0===null&&(w0=Tt),(!C0||n0)&&z0(Tt);const Ht=kt[0]+Pt[0]*It+Jt[0]*(nt.front+.15),p0=kt[1]+Pt[1]*It+Jt[1]*(nt.front+.15);let g0=!f0(Ht,p0)&&!q0(Ht,p0)&&!jr(Ht,p0,.3);for(const te of Ts)te!==nt&&Ln(te,Ht,p0).d<te.front+.05&&(g0=!1);Math.hypot(Ht+145.08,p0-52.69)<3.3&&(g0=!1),(t0||o0||ue||nt.id==="elena-north"&&$t>0&&It>33||nt.id==="cervantes"&&$t>0&&it+It>12.5)&&(g0=!1),g0&&y0===null&&(y0=Tt),g0||mt(Tt);const u0=(nt.hw+.15+nt.front)/2,D0=kt[0]+Pt[0]*It+Jt[0]*u0,v0=kt[1]+Pt[1]*It+Jt[1]*u0,[c0,G0]=V0(le,D0,v0);!(c0>-.8&&c0<4.2&&G0<-.7&&G0>-3)&&C0&&!f0(D0,v0)&&!jr(D0,v0,.1)&&Math.round(It/b0)%2===0&&u.push({x:D0,z:v0,nx:Jt[0],nz:Jt[1],width:nt.front-nt.hw-.2,lane:nt.id,s:it+It})}z0(At),mt(At)}it+=At}}const Yt=-175.3;s.painted.obox((De.x0+Yt)/2,De.z1+.1,1,0,Yt-De.x0,.2,0,.5),If(s),Ih(s),Th(e,t);const Rt=(nt,it,Mt=!0,kt="")=>{if(!nt.vertexCount)return;const Gt=new Ae(nt.build(),it);Gt.castShadow=Mt,Gt.receiveShadow=!0,Gt.name=kt,e.add(Gt)};Rt(Bt,ce({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Rt(Et,ce({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Yo},surface:`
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
}`}),!1,"elena-pendant-glass"),Rt(n,W2(),!0,"eva-whitewash"),Gf(s),od(s),Rt(gh(s),wh(),!0,"north-pool-north-patios"),Rt(Oi(s,!0),ce({key:"np-awning-blue-stripes",params:{side:Yo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Rt(Oi(s),ce({key:"np-awning-grey",params:{side:Yo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Rt(s.stucco,t.stucco,!0,"stucco"),Rt(s.painted,t.painted,!0,"painted"),Rt(s.glass,t.glass,!1,"glass"),Rt(s.timber,t.timber,!0,"timber"),Rt(s.timberDark,t.timberDark,!0,"timberDark"),Rt(s.ironG,t.ironGreen,!0,"ironG"),Rt(s.ironB,t.ironBlack,!0,"ironB"),Rt(s.terra,t.terracotta,!0,"terra"),Rt(s.eaveClay,t.pot,!0,"eave-course"),Rt(s.roof,t.roof,!0,"roof"),Rt(s.soffit,t.painted,!1,"soffit"),Rt(s.lantern,t.lanternPane,!1,"lantern"),Rt(s.pane,t.lanternPane,!1,"lantern-panes");{const nt=new Ea(.032,12,8);for(const it of c){const Mt=new Ae(nt,t.bulb);Mt.position.set(it.x,it.y,it.z),Mt.scale.set(1,1.35,1),e.add(Mt)}}if(no.length){const nt=new Ae(Vs(no),t.ironBlack);nt.castShadow=!0,nt.receiveShadow=!0,nt.name="lantern-iron",e.add(nt)}if(Aa.length){const nt=new Ae(Vs(Aa),t.terracotta);nt.castShadow=!0,nt.receiveShadow=!0,nt.name="tile-mouths",e.add(nt)}Rt(o,t.junctionStone,!0,"elena-inserts"),Rt(Lt,jf(),!1,"elena-lion-border"),Rt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Rt(s.awning,t.awning,!0,"awnings"),Rt(s.shutterG,t.timberGreen,!0,"shutters-green"),Rt(s.coir,t.coir,!1,"doormats"),Rt(s.hose,t.hose,!0,"hose"),Rt(s.rubber,t.rubber,!1,"rubber");for(const nt of M){const it=new Ae(nt,A.has(nt)?t.painted:t.stucco);it.castShadow=!0,it.receiveShadow=!0,e.add(it)}{const[nt,it]=vt(x0,ds/2,0),[Mt,kt]=vt(xo,Ko/2,0),Gt=Pt=>Math.min(Math.hypot(Pt[0]-nt,Pt[1]-it),Math.hypot(Pt[0]-Mt,Pt[1]-kt)),At=$a.slice().sort((Pt,$t)=>Gt(Pt)-Gt($t)).slice(0,24);ye.uStains.value.forEach((Pt,$t)=>At[$t]?Pt.set(At[$t][0],At[$t][1],At[$t][2],At[$t][3]):Pt.set(0,0,0,0))}return{group:e,masses:i,lanterns:a,climbers:h,beds:u,signs:m,bulbs:c}}function rd(){return{stucco:Ai(),stuccoWarm:Ai(new A0(1,.97,.92),"stuccoWarm"),painted:j5(),glass:N5(),timber:Y1(new A0(.3,.15,.07),"timber"),timberDark:Y1(new A0(.16,.085,.045),"timberDark"),timberBench:Y1(new A0(.11,.07,.045),"timberBench"),ironGreen:_r(new A0(.035,.085,.055),"ironGreen"),ironBlack:_r(new A0(.018,.018,.02),"ironBlack"),terracotta:R5(),rubber:C5(),roof:F5(),leaves:nr("leaves",.72),bracts:nr("bracts",.6),fronds:nr("fronds",.5),bark:I1(),palmBark:I1(new A0(.24,.19,.13),"palmbark"),pot:V5(),ceramicBlue:Ya(null,new A0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ya(null,new A0(.8,.8,.76),"ceramicWhite"),coping:$5(),steel:H5(),poolTile:X5(),awning:B5(),lantern:Ii(7),lanternPane:Z5(),bulb:Ii(55),foliageCore:O5(),brass:U5(),lawnLime:ce({key:"elena-rim",surface:`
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
}`}),junctionStone:ce({key:"elena-aggregate",surface:_2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${le.ox},${le.oz});
  vec2 axis = vec2(${le.ax},${le.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Jo[0]} : (course < 2.5 ? ${Jo[1]} : ${Jo[2]});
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
}`}),lawn:ce({key:"elena-turf",uniforms:{uPoolPlan:{value:z2()}},surface:`
${M2}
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
}`}),cushion:ga(new A0(.72,.68,.6),"cushion"),lounger:ga(new A0(.75,.74,.72),"loungerframe"),lifeRing:ga(new A0(.75,.12,.06),"lifering"),lifeRingWhite:ga(new A0(.8,.8,.78),"liferingw"),soil:ga(new A0(.12,.08,.05),"soil"),timberGreen:Y1(new A0(.035,.11,.06),"timberGreen"),coir:K5(),hose:ga(new A0(.03,.22,.06),"hose"),soilMound:J5()}}function id(t,o,e){const{water:n,id:s}=o,c=new be,a=new be,h=new be;h.horizontal(n,S5);const u=n.map(([m,d],l)=>{const[i,f]=n[(l+n.length-1)%n.length],[r,p]=n[(l+1)%n.length],w=Math.hypot(p-f,r-i);return(b,x)=>[m+(p-f)*b/w,x,d-(r-i)*b/w]});let v=0;for(let m=0;m<n.length;m++){const d=(m+1)%n.length,l=u[m],i=u[d],f=v+Math.hypot(n[m][0]-n[d][0],n[m][1]-n[d][1]);a.quadUV(l(0,-.4),i(0,-.4),i(0,0),l(0,0),[v,-.4],[f,-.4],[f,0],[v,0]);const r=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<r.length;p++){const w=r[p-1],b=r[p];c.quadUV(l(...w),i(...w),i(...b),l(...b),[v,0],[f,0],[f,.03],[v,.03])}v=f}for(const[m,d,l]of[[a,e.poolTile,"mosaic"],[c,e.coping,"coping"],[h,Y5(o),"water"]]){const i=new Ae(m.build(),d);i.name=s+"-"+l,i.receiveShadow=!0,i.castShadow=l==="coping",t.add(i)}}function ld(){const t=ce({key:"north-pool-steel",uniforms:{uCourtSkyGain:ye.uSkyGain,uCourtSun:ye.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function hd(t,o,e=t.steel){const n=new ss;n.name="pool-gardens";const s=[];for(const r of o)id(n,r,t);const c=[],a=[],h=r=>r.id==="north"?a:c,u=(r,p,w=.022)=>{const b=new Mn(p.map(z=>new ft(...z))),x=new Cn(b,p.length*7,w,10,!1);return r.push(x),x},v=(r,p,w)=>{if(r===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];r.push(new Yr(b.map(([x,z])=>new co(x,z)),24).translate(p,0,w));return}r.push(new jo(.055,.07,.028,16).translate(p,.014,w))};function m(r,p,w,b){const[x,z]=b,y=w[0]-p[0],S=w[1]-p[1],M=Math.hypot(y,S);let k=[];for(const T of[-1,1]){const[I,G]=T<0?p:w,P=x+y*T/2,E=z+S*T/2;v(r,I,G);const q=u(r,[[I,0,G],[I,.59,G],[(I+P)/2,.79,(G+E)/2],[P,.56,E],[P,-.96,E]]);r===a&&T<0&&(k=q.parameters.path.getSpacedPoints(q.parameters.tubularSegments)),s.push({x:I,z:G,r:.09})}const A=r===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const T of A){let I=x,G=z;if(r===a){const P=k.findIndex(R=>R.y<=T),E=k[P-1],q=k[P],j=E.clone().lerp(q,(T-E.y)/(q.y-E.y));I=j.x+y/2,G=j.z+S/2}r.push(new Vo(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(I,T,G))}}for(const r of o)for(const p of r.ladders??[])m(h(r),...p);for(const r of o){const{steps:p}=r;if(!p)continue;const{start:[w,b],forward:[x,z]}=p;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);v(h(r),M[0],M[2]),u(h(r),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),s.push({x:M[0],z:M[2],r:.08})}}for(const[r,p]of o.flatMap(w=>w.showers??[]))v(c,r,p),u(c,[[r,0,p],[r,1.8,p],[r-.03,1.99,p],[r-.19,2.13,p],[r-.33,2.13,p],[r-.36,2.09,p]],.024),c.push(new jo(.031,.068,.046,20).translate(r-.36,2.07,p)),c.push(new jo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(r-.041,1.04,p)),s.push({x:r,z:p,r:.07});const d=[],l=[];for(const[r,p]of o.flatMap(w=>w.covers??[]))d.push(new jo(.14,.14,.008,48).translate(r,.004,p)),l.push(new jo(.012,.012,.003,12).translate(r+.08,.009,p));for(const[r,p]of o.flatMap(w=>w.drains??[])){const w=new be;w.box(r-.19,0,p-.19,r+.19,.006,p+.19),d.push(w.build()),l.push(new jo(.15,.15,.006,48).translate(r,.009,p));for(const b of[.054,.079,.104,.129])c.push(new gn(b,.004,6,48).rotateX(Math.PI/2).translate(r,.013,p));for(let b=0;b<4;b++)c.push(new Vo(.27,.005,.008).rotateY(b*Math.PI/4).translate(r,.014,p));c.push(new jo(.042,.042,.01,24).translate(r,.015,p))}for(const[r,p]of[[d,t.coping],[l,t.ironBlack]]){if(!r.length)continue;const w=new Ae(Vs(r),p);w.receiveShadow=!0,n.add(w)}const i=[],f=[];for(const r of o)for(const[p,w]of r.rings??[]){const{centre:b}=r,x=h(r),z=Math.atan2(b[0]-p,b[1]-w);v(x,p,w),x.push(new jo(.025,.031,1.23,12).translate(p,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(p,.92,w);x.push(new Vo(.042,.04,.21).rotateY(z).translate(p+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),i.push(y(new gn(.287,.064,14,56)));for(let S=0;S<4;S++)f.push(y(new gn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(y(new gn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));s.push({x:p,z:w,r:.13})}for(const[r,p]of[[c,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!r.length)continue;const w=new Ae(Vs(r),p);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:s}}function fd(t){const o=ld(),{group:e,obstacles:n}=hd(t,[D1,jc],o);dd({group:e,obstacles:n},t,o);const s=new be;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])s.box(m,.14,.402,m+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const c=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const d=.159+.038*m,l=r=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,w])=>[r,d+c*p-a*w,.4275+a*p+c*w]),i=l(-.481),f=l(.481);for(let r=0;r<4;r++){const p=(r+1)%4;s.quad(i[r],f[r],f[p],i[p])}}const h=ce({key:"north-pump",uniforms:{uApronSun:ye.uSunIntensity},surface:`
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
    #include <lights_fragment_end>`)};const v=new Ae(s.build(),h);return v.position.set(-171.28,0,19.6),v.rotation.y=ae.degToRad(40.1),v.castShadow=v.receiveShadow=!0,e.add(v),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function dd(t,o,e){const n=[],s=[],c=(i,f,r,p=0)=>new jo(i,i,r-f,16).translate(0,(f+r)/2,p);n.push(c(.085,0,.018),c(.024,.015,2.02),c(.032,1.04,1.12),c(.024,1.97,2.02,.38));const a=new gn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new jo(.026,.058,.08,20).translate(0,1.94,.38),new jo(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new jo(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),c(.011,.31,.36,.13)),s.push(c(.052,1.895,1.901,.38));const h=new ss;for(const[i,f]of[[n,e],[s,o.ironBlack]]){const r=new Ae(Vs(i),f);r.castShadow=r.receiveShadow=!0,h.add(r)}for(const i of No.showers.filter(f=>f.id.startsWith("np-shower-north-"))){const[f,r]=i.at,p=h.clone();p.name=i.id,p.position.set(f,0,r),p.rotation.y=ae.degToRad(i.turn),t.group.add(p),t.obstacles.push({x:f,z:r,r:.085})}const u=No.hatches.find(i=>i.id==="np-east-deck-hatch"),[v,m]=u.size,d=ce({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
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
}`}),l=new Ae(new Hr(v,m).rotateX(-Math.PI/2),d);l.name=u.id,l.rotation.y=ae.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function pd(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),c=document.createElement("canvas");c.width=512,c.height=s;const a=c.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let v=1;v<h;v++)a.beginPath(),a.moveTo(v/h*512,0),a.lineTo(v/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let v=0;for(const m of t.split(" ")){const d=m.length*34;a.fillStyle="#14181e",a.fillRect(v,15,d,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,v+d/2,50,d-6),v+=d+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const v=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((m,d)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(d*v+1,0,v-2,s),a.fillStyle="#fffced",a.fillText(m,(d+.5)*v,s*.54,v-5))})}const u=new _1(c);return u.colorSpace=Tc,u.anisotropy=4,u}function vn(t,o=18){return new Yr(t.map(([e,n])=>new co(e,n)),o)}function ud(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new be,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let c=[];for(const[u,v,m]of t){const d=m*Math.PI/180,l=Array.from({length:e},(i,f)=>{const r=2*Math.PI*f/e,p=Math.cos(r),w=Math.sin(r),b=p*u/1e3,x=w*u/1e3;return o.vertex([b,v/1e3,x],[p*Math.sin(d),Math.cos(d),w*Math.sin(d)],b,x)});for(let i=0;i<e;i++){const f=(i+1)%e;c.length?(o.tri(c[i],l[i],l[f]),o.tri(c[i],l[f],c[f])):o.tri(n,l[i],l[f])}c=l}for(let u=0;u<e;u++)o.tri(s,c[(u+1)%e],c[u]);const a=ce({key:"elena-lawn-cover",surface:`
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
}`}),h=new Ae(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function md(t,o){const e=(m,d,l=t.painted)=>{const i=No.furniture.find(r=>r.id===m),f=new Ae(d.build(),l);f.name=m+(l===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],Xa,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(m,d,l,i,f=!1){const r=l+i*.21;for(const p of[d-.21,d+.21]){for(const w of[r,l-i*.21])m.box(p-.015,0,w-.015,p+.015,w===r?.85:f?.62:.42,w+.015);f&&m.box(p-.02,.62,l-.23,p+.02,.66,l+.23)}m.box(d-.23,.42,l-.23,d+.23,.46,l+.23);for(let p=0;p<4;p++){const w=.515+.097*p;m.box(d-.225,w,r-.016,d+.225,w+.072,r+.016)}}const s=new be,c=new be;s.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const d of[-.84,.84])s.box(d-.02,0,m*.39-.02,d+.02,.725,m*.39+.02);for(const d of[-.55,0,.55])n(s,d,m*.75,m)}n(c,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",c);const a=new be,h=new be;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let m=0;m<4;m++){const d=m*Math.PI/2,l=Math.cos(d),i=Math.sin(d),f=(r,p,w)=>[r*l-w*i,p,r*i+w*l];h.quad(f(-u,2.33,u),f(u,2.33,u),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-u,2.24,u),f(u,2.24,u),f(u,2.33,u),f(-u,2.33,u))}e("np-patio-parasol",a);const v=ce({key:"np-patio-canvas",params:{side:Yo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,v)}function vd(t,o){const e=new be,n=new be,s=new be,[c,a]=h1.table;for(const r of[-1,1]){const p=c+r*.375,w=a+r*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(p-.023,0,x-.023,p+.023,.725,x+.023)}e.box(p-.016,.667,a-.817,p+.016,.725,a+.817),e.box(c-.352,.667,w-.016,c+.352,.725,w+.016)}e.seed=1;for(let r=0;r<8;r++){const p=c-.43+r*.108;e.box(p,.725,a-.9,p+.104,.755,a+.9)}for(const r of[-1,1])for(const p of[-.6,0,.6]){const w=c-.73*r,b=a+p;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-r*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-r*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*r];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(r,p,w){e.seed=1,e.box(r-.215,0,p-.215,r+.215,.087,p+.215),e.box(r-.201,.087,p-.201,r+.201,.103,p+.201),n.box(r-.021,.103,p-.021,r+.021,2.12,p+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],T=S*Math.PI/12,I=T+.13*k,G=A*(1-.068*Math.cos(8*T)+.035*Math.sin(3*T+2*k));return[r+G*Math.cos(I),k+(M===0?.016*Math.cos(8*T):0),p+G*Math.sin(I)]},z=S=>[r+.015*Math.cos(S*Math.PI/12),.17+b[0][0],p+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...h1.shade,!1),h(...h1.grey,!0);const[u,v]=h1.fire,m=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],d=(r,p,w)=>[u+p*Math.cos(r*Math.PI/16),w,v+p*Math.sin(r*Math.PI/16)];for(let r=-16;r<16;r++){for(let p=1;p<m.length;p++){const[w,b]=m[p-1],[x,z]=m[p],y=r>=-3&&r<3&&p>=3&&p<=4,S=y?n:s,M=y?.134:w,k=y?.134:x;S.quad(d(r,M,b),d(r,k,z),d(r+1,k,z),d(r+1,M,b)),y&&(p===3&&s.quad(d(r,M,b),d(r+1,M,b),d(r+1,w,b),d(r,w,b)),p===4&&s.quad(d(r,x,z),d(r+1,x,z),d(r+1,k,z),d(r,k,z)),r===-3&&s.quad(d(r,w,b),d(r,x,z),d(r,k,z),d(r,M,b)),r===2&&s.quad(d(r+1,M,b),d(r+1,k,z),d(r+1,x,z),d(r+1,w,b)))}n.quad(d(r,.191,.216),d(r,.191,.229),d(r+1,.191,.229),d(r+1,.191,.216))}const l=r=>Array.from({length:32},(p,w)=>{const[b,,x]=d(w,r,0);return[b,x]});n.horizontal(l(.078),.781),s.horizontal(l(.127),.165,!1);for(const r of[0,11,-11]){const[p,,w]=d(r,.17,0);n.box(p-.014,0,w-.014,p+.014,.222,w+.014)}const i=ce({key:"station-patio-furniture",params:{side:Yo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),f=(r,p,w)=>{const b=new Ae(p.build(),w);b.name=r,b.rotation.y=-Math.atan2(T0.az,T0.ax),b.position.set(T0.ox,qs,T0.oz),b.castShadow=b.receiveShadow=!0,o.add(b)};f("station-patio-dining",e,i),f("station-chiminea",s,t.pot),f("station-iron",n,t.ironBlack)}function gd(t,o,e){const[n,s]=vt(T0,-8.34,1.78),[c,a]=vt(T0,-5.98,-1.43);e.push({x:n,z:s,r:.265},{x:c,z:a,r:.12});const h=(d,l,i)=>{const f=new Ae(l,i);f.name=d,f.castShadow=f.receiveShadow=!0,o.add(f)},u=[];for(let d=0;d<24;d++){const l=d%12<2,i=l?-.016:.155,f=(d-1.5)*Math.PI/12;u.push(new Vo(l?.051:.03,.737-i,.047).translate(l?.234:.224,(.737+i)/2,0).rotateY(-Math.atan2(T0.az,T0.ax)-f))}h("elena-bin-staves",Vs(u).translate(n,0,s),t.timberBench);const v=vn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,s);h("elena-bin-rim",vn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,s),t.steel);const m=vn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(c,0,a);h("elena-bin-liner-and-light-base",Vs([v,m]),t.ironBlack),h("elena-lawn-light",vn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(c,0,a),Ya(null,new A0(.86,.735,.49),"elena-lawn-diffuser"))}function wd(t,o){const e=new ss;e.name="props";const n=[],s=[];for(const x of o.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new Hr(x.w,z),S=Ya(pd(x.text,x.w,x.darkTiles),new A0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new Ae(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const c=vn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=vn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=vn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=vn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),v=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=vn(v,32),d=m.getIndex().array,l=(v.length-1)*6,i=[],f=[];for(let x=0;x<d.length;x+=l){const z=x+l;i.push(...d.subarray(x,z-6)),f.push(...d.subarray(z-6,z))}m.setIndex(i.concat(f)),m.clearGroups(),m.addGroup(0,i.length,0),m.addGroup(i.length,f.length,1);const r=ce({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${B0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${x0.ox},${x0.oz});
      float across = dot(delta, vec2(${x0.cx},${x0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${x0.ax},${x0.az}));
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
    }`}),p=(x,z,y,S,M="none",k=!1,A=0)=>{const T=A?new Ae(m,[r,t.soil]):new Ae(k?h:S?c:a,k?t.ceramicBlue:t.pot);A&&!S&&T.scale.set(.66,.64,.66),T.position.set(x,z+(A?.012*(S?1:.7):.03),y);const I=new Ae(u,A?r:t.pot);I.position.set(x,z,y),I.scale.setScalar(S?1:.7),I.receiveShadow=!0,e.add(I),T.rotation.y=x*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const G=S?.5:k?.55:.31;n.push({x,y:z+G+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),s.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=vt(x0,8.25,x);p(z,B0,y,!0,"none",!1,x)}const w=new be,b=new be;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=vt(x0,x,z),M=(k,A,T,I,G,P,E)=>{const[q,j]=vt(x0,x+A,z+T);k.obox(q,j,x0.ax,x0.az,I,G,B0+P,B0+E)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);s.push({x:y,z:S,r:.25}),n.push({x:y,y:B0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,T]=vt(x0,x+.24*k,z);n.push({x:A,y:B0+.81+k*.23+(z>0?.12:0),z:T,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new Ae(w.build(),t.painted),new Ae(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-Je+.35,!0],[1.68,Je-.35,!0],[5.6,-Je+.3,!1]]){const[S,M]=vt(xo,x,z);p(S,We,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=vt(ho,us-1.72,x*.86);p(z,We,y,!1,"red")}p(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),p(-146,0,47.6,!1,"red");{const x=new be,[z,y]=vt(xo,5.75,Je-.28),S=xo.ax,M=xo.az;for(let A=-2;A<=2;A++)x.obox(z+xo.cx*A*.082,y+xo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+xo.cx*.17,y+xo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+xo.cx*.17,y+M*A+xo.cz*.17,S,M,.05,.05,.42,.9);const k=new Ae(x.build().translate(0,We,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),s.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return md(t,e),vd(t,e),gd(t,e,s),e.add(ud()),{group:e,balls:n,obstacles:s}}const xd=`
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
}`,bd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function yd(t){const o=new ss;o.name="motes";const e=[];for(const s of t){const c=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new Fo;h.setAttribute("position",new yr(c,3)),h.setAttribute("aSeed",new yr(a,4));const u=s.a1-s.a0,v=s.c1-s.c0,m=new Ur({vertexShader:xd,fragmentShader:bd,uniforms:{uTime:ye.uTime,uSunColor:ye.uSunColor,tShadow:{value:null},uShadowMat:{value:new go},uBoxMin:{value:new ft(0,s.y0,0)},uBoxSize:{value:new ft(u,s.y1-s.y0,v)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Nl,depthWrite:!1,transparent:!0}),d=new Bl(h,m);d.frustumCulled=!1;const[l,i]=vt(s.f,s.a0,s.c0);d.matrixAutoUpdate=!1,d.matrix.makeBasis(new ft(s.f.ax,0,s.f.az),new ft(0,1,0),new ft(s.f.cx,0,s.f.cz)),d.matrix.setPosition(l,0,i),d.renderOrder=20,o.add(d),e.push(m)}return{group:o,bind:(s,c)=>{const a=s.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=c,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Md(t,o,e){const n=new ss;n.name="world";const s=rd(),c=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=L5(oh(nh)),h=new Ae(vf(C2),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Fo,L=[[1,ds,-Y0,.12],[uo.level.rampLength,ds,.12,Y0],[ds,ro.a1,-ro.hw,ro.hw],[Eo.a0,Eo.a1+.3,-1.7,Eo.hw]],C=[],F=[];for(const[X,rt,at,wt]of L){const _t=C.length/3;for(const[Bt,Lt]of[[X,at],[rt,at],[rt,wt],[X,wt]]){const[Zt,e0]=vt(x0,Bt,Lt);C.push(Zt,B0,e0)}F.push(_t,_t+2,_t+1,_t,_t+3,_t+2)}if(D.setAttribute("position",new Ze(C,3)),D.setAttribute("normal",new Ze(C.map((X,rt)=>rt%3===1?1:0),3)),D.setAttribute("uv",new Ze(new Array(C.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let X=0;X<F.length;X+=3)[F[X+1],F[X+2]]=[F[X+2],F[X+1]];D.setIndex(F),D.computeVertexNormals()}const et=new Ae(D,a);et.receiveShadow=!0,n.add(et)}await c();const u=new be,v=(D,L,C,F,Z,et,X=et)=>{const rt=(at,wt,_t)=>{const[Bt,Lt]=vt(D,at,wt);return[Bt,_t,Lt]};u.quad(rt(L,F,et),rt(L,Z,et),rt(C,Z,X),rt(C,F,X))},m=-1.075;v(le,0,Oo,m,.02,0,We);const[d,l]=vt(le,0,m),[i,f]=vt(le,Oo,m),r=[-le.cx,0,-le.cz];u.tri(u.vertex([d,0,l],r,0,0),u.vertex([i,We,f],r,Oo,We),u.vertex([i,0,f],r,Oo,0)),Jo.forEach((D,L)=>v(le,D,Jo[L+1]??Oo,.02,.78,We*(L+1)/Jo.length)),n.add(zf(s,a)),n.add(gf(s)),n.add(mf(s,a)),n.add(bf(s,e.foliageDensity)),v(le,Oo,i2,-1.12,1.12,We);const p=(D,L=!1)=>{const C=X=>V0(le,...vt(xo,X,D))[1],F=L?Ko:(-1.12-C(0))/(C(1)-C(0)),[Z,et]=vt(xo,F,D);return[Z,We+(L?.001:0),et]};u.quad(p(-Je),p(Je),p(Je,!0),p(-Je,!0)),v(Ms,0,Ve.end,-.64,Ve.across[0],0,.5),Ve.risers.forEach((D,L)=>v(Ms,D+Yn,Ve.risers[L+1]??Ve.end,Ve.across[0],Ve.across[1],.5*(L+1)/Ve.risers.length)),n.add(Sf(s));const w=Ts.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[L,C]=w.pts[D-1],[F,Z]=w.pts[D],et=_e([L,C],[F-L,Z-C]);v(et,-.07,Math.hypot(F-L,Z-C)+.07,-1.15,1.15,We+5e-4*D)}const b=(D,L)=>{const[C,F]=vt(ho,-.35,D);if(L)return[C,We+.002,F];const et=(-1.5-V0(Po,C,F)[1])/(ho.ax*Po.cx+ho.az*Po.cz);return[C+ho.ax*et,We,F+ho.az*et]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),k2.draw(u);const x=new Ae(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const z=cd(s);z.signs.push(...S3),n.add(z.group),n.add(th(s,e.foliageDensity,!1)),await c(),o(.45,"Filling the pools");const y=fd(s);n.add(y.group);const S=wd(s,z);n.add(S.group),await c();const M=[...y.obstacles,...S.obstacles],k=(D,L)=>{if(zh(D,L))return!1;const[C,F]=V0(x0,D,L);if(yh(C,F)||C>=ro.a1-.34&&C<=Eo.a1&&Math.abs(F)<Eo.hw)return!1;const Z=C>ds-.55?1.15:Y0;let et=C>=-1.38&&C<ro.a1-.34&&Math.abs(F)<Z-.22;if(Ir(C,F,.22)&&(et=!0),C>=0&&C<ro.a1&&Math.abs(F)<Y0&&!et)return!1;for(const R0 of Ts){const h0=Ln(R0,D,L);h0.d<=R0.hw-.05&&h0.s>=R0.walk[0]&&h0.s<=R0.walk[1]&&(et=!0)}if(!et)for(const R0 of Zo)hs(R0,D,L,-.22)&&(et=!0);!et&&D<-161&&L<30&&io(D,L,$2)&&(et=!0),!et&&D>De.x0+.25&&D<De.x1&&L>De.z0+.25&&L<De.z1-.25&&(et=!0),!et&&D>-137.65&&D<-119.7&&L>85.8&&L<99.3&&(et=vc(D,L)||D>-137.58+Math.max(0,L-89.43)*.45&&D<-121&&L>86.3&&L<98);const[X,rt]=V0(W1,D,L);X>=-.56&&X<On-.22&&Math.abs(rt)<.31&&(et=!0);const[at,wt]=V0(Ms,D,L);if(at>=0&&at<Ve.end&&(wt<-.6||wt>Ve.across[1])&&Math.abs(wt)<1.4||at>2.4&&at<3.7&&Math.abs(wt)>.61&&Math.abs(wt)<1.4||(et=m3(D,L)||u5(D,L)||wi(D,L)||(b3(D,L)??et),e3(D,L)||!et&&!Ql(D,L))||D<-181&&L>9&&L<25.3&&(io(D,L,_i)||ms(D,L,_i)<.25)||L>89&&L<101&&D<-134&&D>-140&&(io(D,L,Wr)||ms(D,L,Wr)<.22))return!1;const[_t,Bt]=V0(ho,D,L);if(_t>us-1.39&&_t<us-.78&&Math.abs(Bt)>.8&&Math.abs(Bt)<1.8||_t>-.78&&_t<.1&&Math.abs(Bt)>.63&&Math.abs(Bt)<1.9)return!1;const[Lt,Zt]=V0(T0,D,L);if(dh(D,L)||bh(Lt,Zt)||Lt>-1&&Lt<.4&&Math.abs(Zt)>.51&&Math.abs(Zt)<3.9)return!1;const[e0,i0]=V0(xo,D,L);if(Math.abs(e0-Ko+.15)<.36&&Math.abs(i0)>.9&&Math.abs(i0)<Je+.3||e0>Is-.48&&e0<Is+.15&&Math.abs(i0)>1.14&&Math.abs(i0)<1.94||y5(D,L,.38)||b5(D,L,.38))return!1;for(const R0 of M)if(Math.hypot(D-R0.x,L-R0.z)<R0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=qf(s,z,e.foliageDensity,(D,L,C)=>jr(D,L,C),S.balls);n.add(A.group);const T=ah(A.group,s,e.foliageDensity);for(const D of A.obstacles)M.push(D);await c();const I=[];for(const D of z.lanterns.filter(L=>L.hanging)){const L=new Vl(16761993,1.3,6.5,2);L.position.set(D.x,D.y-.9,D.z),L.castShadow=!1,n.add(L),I.push(L)}const G=[];{const[D,L]=vt(x0,ds/2,0);G.push([D,L,x0.ax,x0.az,ds/2,Y0,en,2.4]);const[C,F]=vt(xo,(Ko+Is)/2,0),[Z,et]=vt(ho,us/2,0);G.push([Z,et,ho.ax,ho.az,us/2,1.27,Ds,1.5]),G.push([C,F,xo.ax,xo.az,(Ko-Is)/2,Je,Ds,2.2])}Na("covered passages",G.length,ye.uCoverA.value.length),G.forEach((D,L)=>{ye.uCoverA.value[L].set(D[0],D[1],D[2],D[3]),ye.uCoverB.value[L].set(D[4],D[5],D[6],D[7])});const P=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=ro.a0,L=Eo.a1,[C,F]=vt(x0,(D+L)/2,0);P.push({cx:C,cz:F,ax:x0.ax,az:x0.az,halfLen:(L-D)/2,halfWidth:ro.hw+.2,height:3.6,density:.18})}Na("shaft air boxes",P.length,po.air);const E=(D,L)=>{for(const C of G){const F=D-C[0],Z=L-C[1],et=F*C[2]+Z*C[3],X=-F*C[3]+Z*C[2];if(Math.abs(et)<C[4]&&Math.abs(X)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(et))/2)}return 0},q=(D,L)=>{for(const Z of L2.mats){const et=D-Z.x,X=L-Z.z,rt=Math.cos(Z.angle),at=Math.sin(Z.angle);if(Math.abs(rt*et+at*X)<Z.along&&Math.abs(-at*et+rt*X)<Z.across)return"pebble"}const[C,F]=V0(x0,D,L);if(Ir(C,F)&&Math.abs(F)>Y0)return"tile";if(C>0&&C<1.65&&F>.12&&F<Y0)return"rubber";for(const Z of Zo)if(hs(Z,D,L)&&Z.kind===2)return"glaze";if(wi(D,L)&&u2(D,L)[0]>=.15)return"tile";if(vc(D,L)||L>85&&D>-139)return"deck";for(const Z of Ts)if(Ln(Z,D,L).d<Z.hw&&Z.kind===2)return"glaze";return"tile"},j=yd([{f:x0,a0:.2,a1:ds,c0:-Y0+.05,c1:Y0-.05,y0:B0+.1,y1:en-.1,n:1400},{f:x0,a0:ds,a1:Eo.a1,c0:-1.7,c1:Eo.hw,y0:B0+.1,y1:3.3,n:1600}]);n.add(j.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:Tr[0],z:Tr[1],kind:"pool"},{x:Er[0],z:Er[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:z,walkable:k,groundY:I2,surfaceAt:q,coverAt:E,airs:P,lights:I,emitters:R,motes:j}}const zd=2.1,Yi=3.8,Sd=.75;class kd{constructor(o){I0(this,"x",0);I0(this,"z",0);I0(this,"yaw",0);I0(this,"pitch",0);I0(this,"eye",1.62);I0(this,"y",0);I0(this,"vx",0);I0(this,"vz",0);I0(this,"phase",0);I0(this,"crouchT",0);I0(this,"yawVel",0);I0(this,"dip",0);I0(this,"lastGround",0);I0(this,"onStep",null);I0(this,"speed",0);this.env=o}teleport(o,e,n,s,c){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=c!==void 0?c-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const c=e.crouch?Sd:e.run?Yi:zd,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),v=Math.sin(this.yaw);let m=a*e.move.y+u*e.move.x,d=h*e.move.y+v*e.move.x;const l=Math.hypot(m,d);l>1&&(m/=l,d/=l);const i=m*c,f=d*c,r=l>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*r),this.vz+=(f-this.vz)*Math.min(1,o*r);const p=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<b;M++){const k=this.vx*o/b,A=this.vz*o/b,T=this.x+k,I=this.z+A;this.env.walkable(T,I)?(this.x=T,this.z=I):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-p,this.z-w);this.speed=o>0?x/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,c=e,a=Math.min(1,this.speed/Yi),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*c*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*c*Math.min(1,this.speed/.6),v=Math.sin(n*1.6)*.004*c,m=Math.cos(this.yaw),d=Math.sin(this.yaw);o.position.set(this.x+m*u,this.y+s+h+v-this.dip*c,this.z+d*u),o.rotation.order="YXZ";const l=ae.clamp(-this.yawVel*.012,-.05,.05)*c+Math.sin(this.phase*.5)*.004*c*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*c,-this.yaw,l)}}function Xi(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);let h=0,u=0,v=0;for(let m=0;m<n;m++){const d=Math.random()*2-1;e?(h=.99765*h+d*.099,u=.963*u+d*.2965,v=.57*v+d*1.0526,a[m]=(h+u+v+d*.1848)*.18):a[m]=d}}return s}function Zi(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of e){const u=Math.floor((h+c*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return s}class Pd{constructor(o){I0(this,"ctx",null);I0(this,"master");I0(this,"dry");I0(this,"wetIn");I0(this,"wetOut");I0(this,"passageSend");I0(this,"courtSend");I0(this,"noise");I0(this,"pink");I0(this,"cicadas",[]);I0(this,"pools");I0(this,"poolGain");I0(this,"poolPanner");I0(this,"outside");I0(this,"nextSong",0);I0(this,"nextVoice",0);I0(this,"birds");I0(this,"whistle");I0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=Xi(e,3),this.pink=Xi(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const c=e.createConvolver();c.buffer=Zi(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=Zi(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(c).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,c=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=c,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,c.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),s.connect(c).connect(a).connect(this.outside)}for(const[s,c,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const v=o.createOscillator();v.frequency.value=1/c;const m=o.createGain();m.gain.value=.022,v.connect(m).connect(u.gain);const d=o.createGain();d.gain.value=420,v.connect(d).connect(h.frequency),v.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(c=>Math.hypot(c.x-s.x,c.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const c=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const v=o.createGain();v.gain.value=.5,u.connect(v).connect(h.gain),u.start();const m=o.createGain();m.gain.value=0;const d=this.panner(s.x,3.5,s.z,2.5,1.4);c.connect(a).connect(h).connect(m).connect(d),d.connect(this.dry),d.connect(this.wetIn),this.cicadas.push({g:m,p:d,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=600,c.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(c.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(c).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const c=this.birds.filter(d=>{const l=Math.hypot(o-d.x,e-d.z);return l>5&&l<17}),a=c[Math.floor(Math.random()*c.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let v=n.currentTime+.04;const m=(d,l,i,f,r)=>{const p=n.createOscillator();p.setPeriodicWave(this.whistle);const w=d*(.9+Math.random()*.2);p.frequency.setValueAtTime(l*u,v),p.frequency.exponentialRampToValueAtTime(i*u,v+w*.32),p.frequency.exponentialRampToValueAtTime(f*u,v+w*.86),p.frequency.exponentialRampToValueAtTime(f*u*.92,v+w);const b=n.createGain();b.gain.setValueAtTime(0,v);const x=r*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,v+.012),b.gain.exponentialRampToValueAtTime(x*.65,v+w*.62),b.gain.linearRampToValueAtTime(0,v+w),p.connect(b).connect(h),p.start(v),p.stop(v+w),v+=w+.008+Math.random()*.014};if(!s)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),v+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),v+=.1;const d=3+Math.floor(Math.random()*4);for(let l=0;l<d;l++){const i=3420-l*95;m(.062,i,i*1.15,i*.75,.012-l*.001)}}this.nextSong=v+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,c=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),v=s.createGain(),m=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let d=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,d=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,d=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,d=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,d=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,d=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,v.gain.setValueAtTime(0,c),v.gain.linearRampToValueAtTime(.32*m,c+.004),v.gain.exponentialRampToValueAtTime(.001,c+d),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(v),v.connect(this.dry),v.connect(this.wetIn),a.start(c,Math.random()*2,d+.02),o==="pebble")for(let l=1;l<3;l++){const i=s.createBufferSource();i.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,c+l*.025),f.gain.linearRampToValueAtTime(.12*m,c+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,c+l*.025+.04),i.connect(h),i.connect(f).connect(this.dry),i.start(c+l*.025,Math.random()*2,.05)}}update(o,e,n,s,c,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,v=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,v,.05),u.positionY.setTargetAtTime(e,v,.05),u.positionZ.setTargetAtTime(n,v,.05),u.forwardX.setTargetAtTime(Math.sin(s),v,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),v,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*c,v,.3),this.courtSend.gain.setTargetAtTime(.25*(1-c),v,.3),this.cicadas.forEach((l,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*c),v,.5)});let m=1/0,d;for(const l of this.pools){const i=Math.hypot(o-l.x,n-l.z);i<m&&(m=i,d=l)}d&&(this.poolPanner.positionX.value=d.x,this.poolPanner.positionZ.value=d.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),v,.4),this.outside.gain.setTargetAtTime(1-c*.59,v,.32),this.enabled&&v>=this.nextSong&&this.song(o,n)}}const ll=_e([-100.46,74.56],[45.08,-26.42]),Ad=(t,o)=>vt(ll,t,o),Ud=(t,o)=>V0(ll,t,o),Id={x0:-125,x1:-46,z0:38,z1:154};function za(t,o,e,n,s,c,a){const[h,u]=Ad(n,s);return{id:t,label:o,photo:"IMG_"+e,x:h,z:u,yaw:c,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const oc=[za("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),za("E2A","Eva · pool gate",2504,.045,0,239.6,-12),za("E2B","Eva · bench",2727,38.4,0,235,-20),za("E2C","Teodoro · inland",2493,0,40,329.6,-15),za("E2D","Eva · paving",2732,18.8,0,218,-45),za("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[sc,Ki]=wl.find(t=>t.id==="jorge").points,Ed=_e([sc[0],sc[1]],[Ki[0]-sc[0],Ki[1]-sc[1]]),Td=(t,o)=>vt(Ed,t,o),qd={x0:-140,x1:-15,z0:100,z1:198};function Sa(t,o,e,n,s,c,a,h){const[u,v]=Td(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:v,yaw:c,pitch:a,fov:62,note:h}}const nc=[Sa("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Sa("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Sa("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Sa("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Sa("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Sa("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],_d=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Gd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Dd={x0:-130,x1:49,z0:90,z1:245},ac=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Gd,..._d],Fr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:St(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Wd(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Fr[0]:Fr.find(e=>e.id===o)??null}const Ke=t=>document.getElementById(t);function o1(t,o){Ke("loader-bar").style.width=Math.round(t*100)+"%",Ke("loader-text").textContent=o}function Nr(t){const o=Ke("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",Ke("loader").hidden=!0}const jd=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Ld(t,o){if(hs(Zo[1],t,o)||hs(Zo[2],t,o))return"Calle Elena · covered walkway";if(hs(Zo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>De.x0&&t<De.x1&&o>De.z0&&o<De.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(io(t,o,La)||io(t,o,Ra))return"Main car park · provisional";if(t>-92&&S1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Ts){const c=Ln(s,t,o).d;c<n&&(n=c,e=s.name)}return e}async function Rd(){var z0;const t=G3(),o=ac.find(mt=>{var Tt;return mt.id===((Tt=t.cam)==null?void 0:Tt.toUpperCase())}),e=oc.find(mt=>{var Tt;return mt.id===((Tt=t.cam)==null?void 0:Tt.toUpperCase())}),n=nc.find(mt=>{var Tt;return mt.id===((Tt=t.cam)==null?void 0:Tt.toUpperCase())}),s=e?oc[0]:n?nc[0]:o?ac[0]:Ar[0];!e&&!o&&!n&&ch();{const mt=new URLSearchParams(location.search);mt.get("el")&&(Da.el=Number(mt.get("el"))),mt.get("az")&&(Da.az=Number(mt.get("az")))}Qa&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const c=Ke("view"),a=new qi(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Qa&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=qi.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new t5(c,()=>a.value)}catch(mt){Nr("WebGL 2 is required. "+mt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Nr("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,v=new $r,m=new $l(62,16/9,.05,400);v.add(m),o1(.05,"Lighting the sky");const d=new r5(u);v.add(d.dome);const l=new Ul(16777215,1);l.castShadow=!0,v.add(l,l.target),h.sun=l;const i=new Ol(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),m.add(i,i.target);let f=s.shafts??1,r=s.warm??0;const p={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=s.ev??0;let x=bi(a.value.time);const z=()=>e?Id:n?qd:o?Dd:w?p:b===1?o3:b===2?s3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:r,S=()=>{ye.uSkyWarm.value=y(),x=bi(a.value.time),l.color.copy(x.colour),l.intensity=ye.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(ye.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*f,h.flare=a.value.time==="midday"?.5:1,Ei(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,d.refreshEnvironment(v);const mt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),Tt=ye.uSunIntensity.value*Math.pow(mt,.6)*.42*(1+.9*ye.uSkyWarm.value);ye.uGroundBounce.value.setRGB(x.colour.r*.4*Tt,x.colour.g*.26*Tt,x.colour.b*.17*Tt)},M=qn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],T=()=>{const[mt,Tt]=A();h.fit(mt,Tt,t.w?1:k()),m.aspect=mt/Tt,m.fov=mt<Tt?78:62,m.updateProjectionMatrix()};T(),S(),o1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await jd();const I=e||n||o?null:rh().catch(mt=>(console.warn("Miguel banana unavailable",mt),null)),G=e?await(await Vc(async()=>{const{buildEva:mt}=await import("./index-DY4JeR2Y.js");return{buildEva:mt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(v):n?await(await Vc(async()=>{const{buildJorge:mt}=await import("./index-Daur677a.js");return{buildJorge:mt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(v):o?await(await Vc(async()=>{const{buildCoast:mt}=await import("./index-CgtXjs7E.js");return{buildCoast:mt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(v):await Md(v,(mt,Tt)=>o1(.15+.7*mt,Tt),M),P=await I;P&&((z0=G.group.getObjectByName("W1"))==null||z0.add(P)),h.setAirBoxes(G.airs),u.shadowMap.needsUpdate=!0;const E=new kd({walkable:G.walkable,groundY:G.groundY});function q(mt=!1){var C0;const Tt=!e&&!n&&!o&&(b>0?E.x>-103||E.z<-15:E.x>-95||E.z<-25),It=Tt?b===2?E.z>22&&E.x>-48?2:1:E.z>28&&E.x>-42?2:1:0,Ct=w?3:0,d0=!e&&!n&&!o&&!Tt&&E.x>-195-Ct&&E.x<-143+Ct&&E.z>1-Ct&&E.z<37+Ct;if(It!==b||d0!==w){w=d0;const ue=b>0;b=It,ue!==It>0&&ye.uSkyWarm.value!==y()?S():(Ei(l,x.dir,qn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(C0=G.sections)!=null&&C0.update(E.x,E.z,mt)&&(u.shadowMap.needsUpdate=!0)}const j=new Pd(G.emitters);j.setEnabled(a.value.sound);const R=e??n??o??_3(t.cam)??Wd(t.cam),D=(mt,Tt=!0)=>{E.teleport(mt.x,mt.z,mt.yaw,mt.pitch,mt.y),q(!0);const It=mt.time??"golden";Tt&&(h.viewEV=mt.ev??0);const Ct=mt.sunEl??NaN,d0=mt.sunAz??NaN;Tt&&(r=mt.warm??0);const C0=Tt?y():ye.uSkyWarm.value,ue=!(Object.is(Gn.el,Ct)&&Object.is(Gn.az,d0))||C0!==ye.uSkyWarm.value;if(ye.uSkyWarm.value=C0,Tt&&(f=mt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*f,Gn.el=Ct,Gn.az=d0),Tt&&(!t.time&&a.value.time!==It||ue)){t.time||(a.value.time=It),S();const t0=document.getElementById("s-time");t0&&(t0.value=It)}if(h.glareWorld=null,h.glareAmt=0,Tt&&mt.glare){E.apply(m,0,0),m.updateMatrixWorld();const o0=new ft(mt.glare[0]*2-1,mt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();h.glareWorld=m.position.clone().addScaledVector(o0,11),h.glareAmt=mt.glare[2]}const Dt=Ke("compare");Dt.src="photos-ref/"+mt.photo+".jpg"};D(R??s,!!R),E.apply(m,0,0),o1(.92,"Compiling shaders"),await u.compileAsync(v,m),o1(1,"Ready"),Ke("loader").hidden=!0;let L=t.autostart||!t.hud?"play":"title",F=!!R&&(!t.hud||t.autostart)&&!t.hud;const Z=new Set,et={move:new co,run:!1,crouch:!1,lookDX:0,lookDY:0};let X=!1,rt=!1;const at={id:-1,x:0,y:0,cx:0,cy:0},wt={id:-1,x:0,y:0};let _t=!1,Bt=0,Lt=0;const Zt=.0022,e0=Ke("hud"),i0=Ke("panel"),R0=Ke("title"),h0=mt=>{const Tt=Ke("toast");Tt.textContent=mt,Tt.classList.add("show"),clearTimeout(h0.h),h0.h=window.setTimeout(()=>Tt.classList.remove("show"),1800)},J0=mt=>{L=mt,R0.hidden=mt!=="title",e0.hidden=mt==="title"||!t.hud,i0.hidden=mt!=="pause",mt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};J0(L);const X0=()=>{L==="play"&&a.value.sound&&j.start()};window.addEventListener("click",X0),window.addEventListener("pointerdown",X0),window.addEventListener("touchend",X0,{passive:!0});const Et=()=>{if(!(Qa||!t.hud))try{const mt=c.requestPointerLock();mt&&typeof mt.catch=="function"&&mt.catch(()=>{})}catch{}};Ke("explore").addEventListener("click",()=>{F=!1,J0("play"),Et()});const Ft=()=>J0("pause");Ke("title-gear").addEventListener("click",Ft),Ke("btn-pause").addEventListener("click",Ft),Ke("panel-close").addEventListener("click",()=>J0(R0.hidden||L!=="title"?"play":"title")),Ke("btn-resume").addEventListener("click",()=>{J0("play"),Et()}),Ke("btn-restart").addEventListener("click",()=>{D(s),J0("play"),Et(),h0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!Qa&&J0("pause")}),c.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&Et()}),window.addEventListener("keydown",mt=>{var Tt,It;mt.repeat||X0(),Z.add(mt.code),mt.code==="Escape"&&(L==="pause"?(J0("play"),Et()):L==="play"&&J0("pause")),L==="play"&&(mt.code==="KeyF"&&!mt.shiftKey&&(a.set("flashlight",!a.value.flashlight),h0(a.value.flashlight?"Torch on":"Torch off")),mt.code==="KeyF"&&mt.shiftKey&&((It=(Tt=document.documentElement).requestFullscreen)==null||It.call(Tt)),mt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),h0(a.value.bounce?"Bounced light on":"Bounced light off")),mt.code==="KeyC"&&(X=!X),mt.code==="KeyP"&&Mt())}),window.addEventListener("keyup",mt=>Z.delete(mt.code)),window.addEventListener("blur",()=>Z.clear()),document.addEventListener("mousemove",mt=>{L==="play"&&(document.pointerLockElement===c?(et.lookDX+=mt.movementX*Zt,et.lookDY+=mt.movementY*Zt):_t&&(et.lookDX+=(mt.clientX-Bt)*Zt*1.4,et.lookDY+=(mt.clientY-Lt)*Zt*1.4,Bt=mt.clientX,Lt=mt.clientY))}),c.addEventListener("mousedown",mt=>{_t=!0,Bt=mt.clientX,Lt=mt.clientY}),window.addEventListener("mouseup",()=>_t=!1);const S0=Ke("stick"),k0=S0.querySelector("i");S0.addEventListener("touchstart",mt=>{const Tt=mt.changedTouches[0],It=S0.getBoundingClientRect();at.id=Tt.identifier,at.cx=It.left+It.width/2,at.cy=It.top+It.height/2,at.x=(Tt.clientX-at.cx)/(It.width/2),at.y=(Tt.clientY-at.cy)/(It.height/2),mt.preventDefault()},{passive:!1});const Nt=mt=>{for(const Tt of Array.from(mt.changedTouches))if(Tt.identifier===at.id){const It=S0.getBoundingClientRect();let Ct=(Tt.clientX-at.cx)/(It.width/2),d0=(Tt.clientY-at.cy)/(It.height/2);const C0=Math.hypot(Ct,d0);C0>1&&(Ct/=C0,d0/=C0),at.x=Ct,at.y=d0,k0.style.transform="translate("+Ct*34+"px,"+d0*34+"px)"}else Tt.identifier===wt.id&&(et.lookDX+=(Tt.clientX-wt.x)*.0048,et.lookDY+=(Tt.clientY-wt.y)*.0048,wt.x=Tt.clientX,wt.y=Tt.clientY);mt.preventDefault()},P0=mt=>{for(const Tt of Array.from(mt.changedTouches))Tt.identifier===at.id&&(at.id=-1,at.x=at.y=0,k0.style.transform=""),Tt.identifier===wt.id&&(wt.id=-1)};c.addEventListener("touchstart",mt=>{if(L!=="play")return;const Tt=mt.changedTouches[0];wt.id<0&&(wt.id=Tt.identifier,wt.x=Tt.clientX,wt.y=Tt.clientY),mt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Nt,{passive:!1}),window.addEventListener("touchend",P0),window.addEventListener("touchcancel",P0),Ke("btn-crouch").addEventListener("click",()=>X=!X),Ke("btn-run").addEventListener("click",()=>{rt=!rt,Ke("btn-run").classList.toggle("on",rt)}),Ke("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const N0=[["exposure",mt=>(mt>=0?"+":"")+mt.toFixed(1)+" EV"],["bodycam",mt=>Math.round(mt*100)+"%"],["motion",mt=>Math.round(mt*100)+"%"],["sharpness",mt=>Math.round(mt*100)+"%"]];for(const[mt,Tt]of N0){const It=Ke("s-"+mt),Ct=Ke("o-"+mt);It.value=String(a.value[mt]),Ct.textContent=Tt(Number(It.value)),It.addEventListener("input",()=>{a.set(mt,Number(It.value)),Ct.textContent=Tt(Number(It.value))})}const f0=Ke("s-quality"),q0=()=>f0.querySelectorAll("button").forEach(mt=>mt.classList.toggle("on",mt.dataset.q===a.value.quality));q0(),f0.querySelectorAll("button").forEach(mt=>mt.addEventListener("click",()=>{const Tt=mt.dataset.q;a.set("quality",Tt),h.setQuality(qn[Tt]),T(),S(),q0(),h0(qn[Tt].label)}));const Yt=Ke("s-time");Yt.value=a.value.time,Yt.addEventListener("change",()=>{a.set("time",Yt.value),S()});const Rt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[mt,Tt]of Rt){const It=Ke(mt);It.checked=!!a.value[Tt],It.addEventListener("change",()=>a.set(Tt,It.checked))}a.on((mt,Tt)=>{for(const[It,Ct]of Rt)Ct===Tt&&(Ke(It).checked=!!mt[Ct]);Tt==="sound"&&(j.setEnabled(mt.sound),mt.sound&&j.start())});const nt=Ke("photo-views");for(const mt of[...Ar,...Fr,...ac,...nc,...oc]){const Tt=document.createElement("button");Tt.innerHTML="<b>"+mt.id+"</b>"+mt.label,Tt.title=mt.note+" ("+mt.photo+")",Tt.addEventListener("click",()=>{if(oc.includes(mt)!==!!e||ac.includes(mt)!==!!o||nc.includes(mt)!==!!n){const It=new URL(location.href);It.searchParams.set("cam",mt.id),location.assign(It);return}D(mt),J0("play"),Et()}),nt.appendChild(Tt)}const it=Ke("t-compare");it.addEventListener("change",()=>Ke("compare").hidden=!it.checked);const Mt=()=>{h.render(v,m,{time:performance.now()/1e3,dt:1/60});const mt=c.toDataURL("image/jpeg",.92),Tt=document.createElement("a"),It=new Date,Ct=d0=>String(d0).padStart(2,"0");Tt.download="villacana-"+It.getFullYear()+"-"+Ct(It.getMonth()+1)+"-"+Ct(It.getDate())+"T"+Ct(It.getHours())+"-"+Ct(It.getMinutes())+"-"+Ct(It.getSeconds())+".jpg",Tt.href=mt,Tt.click(),h0("Still saved")};Ke("btn-save").addEventListener("click",Mt),window.addEventListener("resize",T);let kt=performance.now(),Gt=0,At=0,Pt=0,$t=0,Jt="",b0=0;const w0={camera:m,pipeline:h,scene:v,store:a,world:G,player:E,frames:0,fps:0,openPanel:Ft,goHero:D,updateSections:q};window.__pilot=w0;const y0=mt=>{const Tt=Math.min(.1,(mt-kt)/1e3);kt=mt;const It=mt/1e3;ye.uTime.value=It;const Ct=a.value;if(ye.uBounce.value+=((Ct.bounce?1:0)-ye.uBounce.value)*Math.min(1,Tt*6),i.intensity=Ct.flashlight?14:0,L==="play"&&!F){const d0=C0=>Z.has(C0)?1:0;et.move.set(d0("KeyD")-d0("KeyA")+at.x,d0("KeyW")+d0("ArrowUp")-d0("KeyS")-d0("ArrowDown")-at.y),et.lookDX+=(d0("ArrowRight")-d0("ArrowLeft"))*Tt*1.8,et.run=Z.has("ShiftLeft")||Z.has("ShiftRight")||rt||Math.hypot(at.x,at.y)>.95,et.crouch=X,E.update(Tt,et,Ct.motion)}else L==="title"&&(et.lookDX=Math.sin(It*.15)*6e-4,et.lookDY=0,et.move.set(0,0),E.update(Tt,et,Ct.motion));if(et.lookDX=0,et.lookDY=0,E.apply(m,F?0:Ct.motion,It),q(),d.follow(m),j.update(m.position.x,m.position.y,m.position.z,E.yaw,G.coverAt(E.x,E.z),It),L==="play"&&t.hud){const d0=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":Ld(E.x,E.z);d0!==Jt&&(Jt=d0,b0=It,Ke("place").textContent=d0),Ke("place").style.opacity=It-b0<3.5?"1":"0"}G.motes.group.visible=Ct.shafts,G.motes.bind(l,h.height/(2*Math.tan(m.fov*Math.PI/360))),h.render(v,m,{time:It,dt:Tt}),Gt++,$t++,Pt+=Tt,Pt>1&&(At=$t/Pt,$t=0,Pt=0),w0.frames=Gt,w0.fps=Math.round(At),requestAnimationFrame(y0)};E.onStep=mt=>j.step(G.surfaceAt(E.x,E.z),mt,et.crouch),requestAnimationFrame(y0)}Rd().catch(t=>Nr(String(t&&t.message?t.message:t)));export{be as M,ll as a,yd as b,Ed as c,Td as d,b2 as e,hd as f,rd as g,io as h,ms as i,Ud as l,Kt as m,Wc as p,a0 as r,V0 as t,Xe as x};
