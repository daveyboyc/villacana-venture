const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BoPt2eWP.js","./asset-C8Fw6T6N.js","./RoundedBoxGeometry-CEVXS7b3.js","./middle_pool-B4aRX86G.js","./silvia-paving-73H_Nyys.js","./materials-BBAzixG_.js","./facade-kit-CYWSLryp.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-u8JDEbCo.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-g5Ha9hqn.js","./index-gWMc03-5.js","./smooth-path-Crw0MbQk.js","./paseo-details-CMoemEjS.js","./catalog-B0prekrB.js"])))=>i.map(i=>d[i]);
var Dl=Object.defineProperty;var Wl=(t,s,e)=>s in t?Dl(t,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[s]=e;var j0=(t,s,e)=>Wl(t,typeof s!="symbol"?s+"":s,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as u2,a as Ue,c as ds,w as b1,d as m2,s as Ll,e as Mn,g as Na,l as jl,f as Cn,h as Yo,t as Wc,m as Da,i as Ys,j as Sr,n as To,k as xo,o as l1,q as no,G as Rl,r as As,u as ko,v as Xr,x as Xc,y as y1,z as kr,A as pn,B as v2,C as Pr,D as E1,E as rn,F as xi,H as Fl,_ as Kc}from"./middle_pool-B4aRX86G.js";import{V as ls,C as z0,b as lt,D as Cl,R as Kr,H as Lc,B as Ro,F as Ke,O as Nl,S as Zr,M as _e,c as Jr,W as g2,L as I1,d as lo,e as go,U as Ar,A as Bl,f as Vl,g as $l,N as Ul,h as Ol,P as Hl,i as Yl,j as Xl,I as Gs,k as Kl,l as Zl,m as Jl,n as Ql,o as j1,p as w2,q as x2,r as t3,s as b2,t as os,G as ps,u as R1,v as ie,w as bi,a as e3,x as Sn,y as Qr,Q as on,z as jc,E as Os,J as o3,K as s3,T as Bo,X as Js,Y as n3,Z as ti,_ as Er,$ as Wa,a0 as Zo,a1 as Ss,a2 as y2,a3,a4 as c3,a5 as r3,a6 as yi,a7 as Nn,a8 as xn,a9 as i3,aa as ei,ab as M2,ac as l3,ad as h3,ae as f3,af as d3,ag as p3,ah as u3}from"./asset-C8Fw6T6N.js";import{c as Do,d as un,a as vs,b as Rc,e as la,p as m3,f as Zc,g as gn,l as Mi,h as v3,i as pc}from"./junction_lawns-BLEYaCGo.js";function hs(t){let s=0;for(let e=0;e<t.length;e++){const n=t[e],c=t[(e+1)%t.length];s+=n[0]*c[1]-c[0]*n[1]}return s/2}function fo(t,s,e){let n=!1;for(let c=0,o=e.length-1;c<e.length;o=c++){const a=e[c][0],h=e[c][1],u=e[o][0],g=e[o][1];h>s!=g>s&&t<(u-a)*(s-h)/(g-h)+a&&(n=!n)}return n}function oi(t,s,e,n,c,o){const a=c-e,h=o-n,u=a*a+h*h;let g=u>0?((t-e)*a+(s-n)*h)/u:0;return g=Math.max(0,Math.min(1,g)),Math.hypot(t-(e+g*a),s-(n+g*h))}function Ms(t,s,e){let n=1/0;for(let c=0;c+1<e.length;c++)n=Math.min(n,oi(t,s,e[c][0],e[c][1],e[c+1][0],e[c+1][1]));return n}function si(t){let s=1/0,e=1/0,n=-1/0,c=-1/0;for(const o of t)s=Math.min(s,o[0]),e=Math.min(e,o[1]),n=Math.max(n,o[0]),c=Math.max(c,o[1]);return[s,e,n,c]}function pa(t){let s=0,e=0;for(const n of t)s+=n[0],e+=n[1];return[s/t.length,e/t.length]}function We(t,s){const e=Math.hypot(s[0],s[1]),n=s[0]/e,c=s[1]/e;return{ox:t[0],oz:t[1],ax:n,az:c,cx:-c,cz:n}}function O0(t,s,e){const n=s-t.ox,c=e-t.oz;return[n*t.ax+c*t.az,n*t.cx+c*t.cz]}function ft(t,s,e){return[t.ox+t.ax*s+t.cx*e,t.oz+t.az*s+t.cz*e]}const Io=(t,s,e)=>Math.max(s,Math.min(e,t)),gt=(t,s,e)=>t+(s-t)*e,ln=(t,s,e)=>{const n=Io((e-t)/(s-t),0,1);return n*n*(3-2*n)},bs={axis:u2.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Xe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ue.end,stoneFrom:Ue.across[0]}},zi={along:8*Xe.ramp.pitch-Xe.gate,across:2*Xe.ramp.pitch-(Xe.ramp.crossPhase+1.5*Xe.ramp.pitch)},p0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Si,apron:Jc,lane:Qc}=bs,z2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Si.along.map(p0)}));
  vec2 d = p - vec2(${Si.origin.map(p0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${p0(bs.crossing)};
  pitch = apron ? ${p0(Jc.pitch)} : ${p0(Qc.pitch)};
  edge = (apron ? ${p0(Jc.edge)} : ${p0(Qc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${p0(bs.slot)} : ${p0(bs.crossing)}),
              w.y + (apron ? ${p0(Jc.crossPhase)} : ${p0(Qc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${p0(bs.slot)}) < ${p0(bs.slotHalfBand)}
      || abs(w.x-${p0(bs.crossing)}) < ${p0(bs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ki,ramp:g3,porch:Pi}=Xe,w3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${p0(ki.phase)},0.);
  vec2 landing = (p + vec2(${p0(zi.along)},${p0(zi.across)}))
                  * (${p0(ki.pitch)}/${p0(g3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${p0(Pi.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${p0(Pi.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,S2=`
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
`,sa=We(bs.axis.origin,bs.axis.along),qs=(t,s)=>O0(sa,t,s),He=(t,s)=>ft(sa,t,s),k2=30,x3=We(Do.foot,[Do.toward[0]-Do.foot[0],Do.toward[1]-Do.foot[1]]),ni=t=>ft(x3,k2,-t),Fc=qs(...ni(0))[0],Ba=[[2,.85],[6.4,.95],[bs.slot,.57],[bs.crossing,.57],[Fc,.6]];function La(t){for(let s=1;s<Ba.length;s++){const[e,n]=Ba[s-1],[c,o]=Ba[s];if(t<=c)return n+(o-n)*Math.max(0,(t-e)/(c-e))}return .6}function b3(t,s){const[e,n]=qs(t,s);return e>=2&&e<Fc&&Math.abs(n)<1.15?La(e):void 0}function y3(t,s){const[e,n]=qs(t,s);return e>=2.2&&e<Fc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Ir(t,s){const[e,n]=qs(t,s);return e<25.6&&Math.abs(n)<2.3}function M3(t,s){const[e,n]=qs(t,s);return e>14&&e<25.7&&n>0&&n<2.25}function z3(t,s){const[e,n]=qs(t,s);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function No(t){const s=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=s[n]})}const Dn={x:-170.47,z:63.99,turn:-45,soil:.6},P2=-.54,Es=t=>t+P2,Jo={x0:-125,x1:36,z0:-86,z1:103},S3={x0:-124,x1:-14,z0:-84,z1:52},k3={x0:-56,x1:36,z0:4,z1:104},[vc,M1]=ds.wall.points,A2=Math.hypot(M1[0]-vc[0],M1[1]-vc[1]),zs=We(M1,[M1[0]-vc[0],M1[1]-vc[1]]);function bo(t,s){return ft(zs,t,-s)}function T1(t,s){const[e,n]=O0(zs,t,s);return[e,-n]}const tr=b1.frame.origin,Ai=b1.frame.toward,Bn=We(tr,[Ai[0]-tr[0],Ai[1]-tr[1]]);function bn(t,s){return ft(Bn,t,s)}function P3(t,s){return O0(Bn,t,s)}const Cc=t=>{const s=m2.streets.find(e=>e.id===t);if(!s)throw new Error("Missing street in street_layout.json: "+t);return s.points},Va=m2.mainParkingRing,gc=Cc("picasso"),q1=Cc("picasso-beach-lane"),jn=Cc("picasso-access"),wc=Cc("bolivia"),z1=q1[0],xc=q1[q1.length-1],ja=Math.hypot(xc[0]-z1[0],xc[1]-z1[1]),Ra=We(z1,[xc[0]-z1[0],xc[1]-z1[1]]);function Qs(t,s){return ft(Ra,t,-s)}function E2(t,s){const[e,n]=O0(Ra,t,s);return[e,-n]}const $a=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],tn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],bc=ds.island.centre,I2=ds.island.radius,Ei=Math.atan2(-Bn.cz,-Bn.cx),Ii=Math.atan2(-zs.az,-zs.ax),[er,Ti]=ds.centreRow.points,Tr=We(er,[Ti[0]-er[0],Ti[1]-er[1]]),A3=Math.atan2(Tr.az,Tr.ax),[or,qi]=ds.southRow.points,E3=We(or,[qi[0]-or[0],qi[1]-or[1]]),T2=[...[8,16,26,36,48,58,68].map((t,s)=>{const[e,n]=bn(t,.35);return{id:`west-n-${s}`,x:e,z:n,angle:Ei,length:4.15,width:1.76,height:1.44+s%3*.08,seed:.12+s*.13}}),...[83,91].map((t,s)=>{const[e,n]=bn(t,.35);return{id:`west-s-${s}`,x:e,z:n,angle:Ei,length:4.2,width:1.78,height:1.5,seed:.31+s*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,s)=>{const e=s%2===0,[n,c]=ft(Tr,t,e?-2.4:2.4);return{id:`centre-${s}`,x:n,z:c,angle:A3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+s%2*.12,seed:.08+s*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ii,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ii,length:3.9,width:1.72,height:1.46,seed:.78}],_1=un.centreRowPalms.items.map(t=>t.at),I3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],T3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],q3=vs.parterre.corners,qr=Mn.mouth.bollard;function zt(t,s){let e=Ll(t,s)+P2;const[n,c]=qs(t,s);if(n>=122&&n<=130&&Math.abs(c)<=4){const o=Io((128-n)/5,0,1);e=e+(-.27-e)*o*Io((4-Math.abs(c))/1.5,0,1)}return e}function _3(t,s){const[e,n]=qs(t,s);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Jo.x0&&t<=Jo.x1&&s>=Jo.z0&&s<=Jo.z1&&(fo(t,s,Va)||fo(t,s,$a)||fo(t,s,tn)||Ms(t,s,jn)<=5.5||Ms(t,s,gc)<=7.5||Ms(t,s,q1)<=6.5||Ms(t,s,wc)<=6))}function G3(t,s){if(!_3(t,s))return;let e=zt(t,s);const[n,c]=T1(t,s);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;c>=h&&c<=u&&(e+=.12*Io((27-n)/2.2,0,1))}const[o,a]=E2(t,s);if(o>=0&&o<=ja&&a>=-2.95&&a<=-1.65&&(e+=.12),fo(t,s,tn)){const[,h]=O0(E3,t,s);if(h>=1.95&&h<=3.25)e+=.28*Io((h-1.95)/1.3,0,1);else if(h>3.25){const u=Io((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function D3(t,s,e=.28){for(const n of T2){const c=t-n.x,o=s-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=c*a+o*h,g=-c*h+o*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(g)<n.width*.5+e)return!0}return!1}function W3(t,s){if(t<Jo.x0||t>Jo.x1||s<Jo.z0||s>Jo.z1)return!1;let e=!1;const[n,c]=qs(t,s);n>=122.3&&n<=141.5&&Math.abs(c)<(n<134?.68:1.55)&&(e=!0),!e&&Ms(t,s,jn)<=.85&&(e=!0),!e&&(fo(t,s,Va)||fo(t,s,$a))&&(e=!0),!e&&fo(t,s,tn)&&(e=!0),!e&&(Ms(t,s,wc)<=2.3||Ms(t,s,gc)<=2.75)&&(e=!0);const[o,a]=E2(t,s);if(!e&&o>=-1.5&&o<=ja+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=T1(t,s);if(h>=-A2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[g,m]=P3(t,s);if(!(g>=74.7&&g<=78.3)&&g>=.5&&g<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-bc[0],s-bc[1])<I2+.35)return!1;for(const[l,r]of _1)if(Math.hypot(t-l,s-r)<.85)return!1;if(fo(t,s,I3)||fo(t,s,T3)||fo(t,s,q3)||D3(t,s))return!1;for(const[l,r]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-l,f=s-r,i=d*zs.ax+f*zs.az,w=-d*zs.az+f*zs.ax;if(Math.abs(i)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-qr[0],s-qr[1])<.48)}const S1=93.6,h1=S1-Rc.end,Be=-.27,f1=-Rc.across[0],ea=Rc.risers.map(t=>S1-t),Fa=71.7,Ua=123;function qa(t,s){return s<f1?Be*ea.filter(e=>t>e).length/ea.length:Be*Io((t-h1)/Rc.end,0,1)}function L3(t,s){const[e,n]=qs(t,s);return e>=Fa&&e<=Ua&&Math.abs(n)<=.95?qa(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Be:G3(t,s)}function j3(t,s){const[e,n]=qs(t,s);return e>=64&&e<=Ua+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||W3(t,s)}function sr(t,s){const[e,n]=He(t,s);return{x:e,z:n}}const R3=[[26,-.45,1.5],[29.7,-.45,1.5]],Tn=We(Na.center,Na.forward),yn=(t,s)=>ft(Tn,t,s),q2=(t,s)=>O0(Tn,t,s),{beds:F3,openings:C3,doorway:nr,paving:_r}=jl,Gr=[..._r.sections,...R3],Oa=Gr.slice(1).flatMap(([t,s,e],n)=>{const[c,o,a]=Gr[n];return c<t?[{a:c,b:t,l:o,r:s,t:a,s:e}]:[]});function _i(t,s){if(s<96||s>131||t<-132||t>-110)return!1;const[e,n]=q2(t,s),c=.23;if(e<-7.6||e>Gr.at(-1)[0]-c)return!1;if(e<.35)return Math.abs(n)<Na.opening/2-c;const o=Oa.find(h=>e<=h.b),a=(e-o.a)/(o.b-o.a);return n>o.l+(o.r-o.l)*a+c&&n<o.t+(o.s-o.t)*a-c}const _2=C3.map(t=>{const[s,e]=t.facade,n=e[0]-s[0],c=e[1]-s[1],o=We(s,[n,c]);return{...t,frame:o,mid:Math.hypot(n,c)*t.at}}),qo=We([...Xe.origin],[...Xe.along]),So=Xe.end,d1=[0,10,18,20.78,22.212226,23.61,29.5,So],ks=t=>-.88552083*Math.max(0,(t-29.5)/(So-29.5)),sn=(t,s=0)=>ft(qo,t,s+ks(t)),ar=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Xe.gate-Xe.ramp.end)/13.2];function so(t){const s=Math.max(1,d1.findIndex(e=>e>=t));return ar[s-1]+(ar[s]-ar[s-1])*(t-d1[s-1])/(d1[s]-d1[s-1])}function Nc(t,s){const[e,n]=O0(qo,t,s);return[e,n-ks(e)]}function N3(t,s){const[e,n]=Nc(t,s);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=So&&Math.abs(n)<=1)return so(e)}function B3(t,s){const[e,n]=Nc(t,s);if(!(e<-.5||e>So||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>So-.45?.61:.77)}const V3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,s,e,n])=>[[t,e],[s,e],[s,n],[t,n]].map(([c,o])=>ft(qo,c,o)));function $3(t,s){const[e,n]=O0(qo,t,s);return e>11&&e<34.6&&n>-4.2&&n<5.4}const U3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,s,e,n,c])=>{const[o,a]=sn(Number(s));return{id:"W2-"+t,label:String(c),photo:"IMG_"+t,x:o,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),O3=[{s:11.45,c:-2.34,y:2.29,nx:-qo.ax,nz:-qo.az},{s:26.68,c:1.04,y:2.03,nx:-qo.cx,nz:-qo.cz}].map(({s:t,c:s,y:e,nx:n,nz:c})=>{const[o,a]=ft(qo,t,s);return{x:o,y:e,z:a,nx:n,nz:c,w:.69,text:"CALLE EVA"}}),p1={x0:-186,x1:-117,z0:10,z1:126},H3={x0:-250,x1:-100,z0:-20,z1:140},Y3=36.4552,X3=-5.05,[K3,Z3]=yn(-1.45,0),[J3,Q3]=yn(12,.14),Dr=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...U3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...sr(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...sr(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...sr(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:K3,z:Z3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:J3,z:Q3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function t5(t){if(!t)return null;const s=t.toUpperCase();return Dr.find(e=>e.id===s)??null}const Gn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},X1={grain:.019,halo:.032,fringe:0,distort:.103},Gi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function e5(){const t=new URLSearchParams(location.search),s=t.get("q"),e=t.get("t"),n=c=>{const o=t.get(c);return o?Number(o):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:s&&s in Gn?s:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const a1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function K1(){const t=new Cl(new Uint16Array(4),1,1,1);return t.format=Kr,t.type=Lc,t.needsUpdate=!0,t}const Te={uTime:{value:0},uSunDir:{value:new lt(0,1,0)},uSunColor:{value:new z0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new z0(.8,.6,.4)},uSkyZenith:{value:new z0(.1,.2,.4)},uSkyMid:{value:new z0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new z0(1,.5,.2)},uSkyGround:{value:new z0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:K1()},uProbeB:{value:K1()},uProbeC:{value:K1()},uProbeD:{value:K1()},uProbeOrigin:{value:new lt(0,0,0)},uProbeSize:{value:new lt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ls(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ls(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ls(0,0,-100,1))},uGroundBounce:{value:new z0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ls(0,0,0,0))},uSkyWarm:{value:0}},ai=new Ro;ai.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));ai.setAttribute("uv",new Ke([0,0,2,0,0,2],2));const o5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",F1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,s5=new Nl(-1,1,1,-1,0,1),G2=new Zr,ci=new _e(ai,void 0);ci.frustumCulled=!1;G2.add(ci);function Ks(t,s,e={}){return new Jr({vertexShader:o5,fragmentShader:t,uniforms:s,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Zs(t,s,e){ci.material=s,t.setRenderTarget(e),t.render(G2,s5)}function an(t,s,e={}){return new g2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(s)),{type:Lc,format:Kr,minFilter:I1,magFilter:I1,depthBuffer:!1,generateMipmaps:!1,...e})}const n5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${F1}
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
}`,a5=`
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
}`;class c5{constructor(s,e){j0(this,"rt");j0(this,"tmp");j0(this,"gtao");j0(this,"blur");j0(this,"frame",0);this.rt=an(s,e,{type:Ar}),this.tmp=an(s,e,{type:Ar}),this.gtao=Ks(n5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new go},uProj:{value:new go},uRes:{value:new lo(s,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ks(a5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new lo(1/s,1/e)},uProjInv:{value:new go}})}resize(s,e){this.rt.setSize(s,e),this.tmp.setSize(s,e),this.gtao.uniforms.uRes.value.set(s,e),this.blur.uniforms.uTexel.value.set(1/s,1/e)}render(s,e,n,c){const o=this.gtao.uniforms;o.tDepth.value=n,o.tG.value=c,o.uProjInv.value.copy(e.projectionMatrixInverse),o.uProj.value.copy(e.projectionMatrix),o.uFrame.value=this.frame++%16,Zs(s,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Zs(s,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const r5=`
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
}`,i5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class l5{constructor(s,e){j0(this,"down",[]);j0(this,"up",[]);j0(this,"downMat");j0(this,"upMat");j0(this,"levels",5);this.downMat=Ks(r5,{tSrc:{value:null},uTexel:{value:new lo},uClamp:{value:40}}),this.upMat=Ks(i5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new lo},uMix:{value:.9}}),this.build(s,e)}build(s,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const c=Math.pow(2,n+1);this.down.push(an(s/c,e/c)),this.up.push(an(s/c,e/c))}}resize(s,e){this.build(s,e)}get output(){return this.up[0].texture}render(s,e,n,c){let o=e,a=n,h=c;for(let p=0;p<this.levels;p++)this.downMat.uniforms.tSrc.value=o,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Zs(s,this.downMat,this.down[p]),o=this.down[p].texture,a=this.down[p].width,h=this.down[p].height;let u=this.down[this.levels-1].texture,g=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let p=this.levels-1;p>=0;p--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[p].texture,this.upMat.uniforms.uTexel.value.set(1/g,1/m),this.upMat.uniforms.uMix.value=p===this.levels-1?0:.85,Zs(s,this.upMat,this.up[p]),u=this.up[p].texture,g=this.up[p].width,m=this.up[p].height}dispose(){for(const s of[...this.down,...this.up])s.dispose()}}const h5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${F1}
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
}`,f5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${F1}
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
}`,d5=`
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
}`;class p5{constructor(s,e){j0(this,"merged");j0(this,"ldr");j0(this,"fxaa");j0(this,"merge");j0(this,"comp");this.merged=an(s,e,{generateMipmaps:!0,minFilter:Vl}),this.ldr=an(s,e,{type:Ar}),this.fxaa=Ks(d5,{tSrc:{value:null},uRes:{value:new lo(s,e)}}),this.merge=Ks(h5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new go},uShaftRes:{value:new lo(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ls(0,0,0,0)},uGRes:{value:new lo(s,e)}}),this.comp=Ks(f5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new lo(s,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:X1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:X1.halo},uFringe:{value:X1.fringe},uDistort:{value:X1.distort},uAutoExp:{value:1},uSunUV:{value:new lt},uSunCol:{value:new z0},uFlare:{value:1},uGlare:{value:new lt},uWarm:Te.uSkyWarm})}resize(s,e){this.merged.setSize(s,e),this.ldr.setSize(s,e),this.comp.uniforms.uRes.value.set(s,e),this.fxaa.uniforms.uRes.value.set(s,e),this.merge.uniforms.uGRes.value.set(s,e)}setHaze(s,e,n,c){this.merge.uniforms.uHazeCol.value.set(s,e,n,c)}mergeInputs(s,e,n,c,o,a,h,u,g,m=!1){const p=this.merge.uniforms;p.tDepth.value=h??null,p.uLocalDaylight.value=!!(m&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof Bl)&&!s.xr.isPresenting),u&&p.uLocalDaylight.value&&p.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(p.uNear.value=u.near,p.uFar.value=u.far),g&&p.uShaftRes.value.copy(g),p.tColor.value=e,p.tG.value=n,p.tAO.value=c,p.tShaft.value=o,p.tSSR.value=a,p.uAO.value=c?1:0,p.uShaft.value=o?1:0,p.uSSR.value=a?1:0,Zs(s,this.merge,this.merged)}finish(s,e,n,c,o){const a=this.comp.uniforms;a.uSunUV.value.copy(o.sunUV),a.uSunCol.value.copy(o.sunCol),a.uFlare.value=o.flare,o.glare?a.uGlare.value.copy(o.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=c,a.tG.value=o.gbuf,a.uCourt.value=o.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=o.ev,a.uBodycam.value=o.bodycam,a.uSharp.value=o.sharp,a.uGrain.value=o.grain,a.uTime.value=o.time,a.uTone.value=o.tone,a.uAutoExp.value=o.auto?1:0,Zs(s,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Zs(s,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const u5=`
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
}`;class m5{constructor(){j0(this,"a",an(1,1));j0(this,"b",an(1,1));j0(this,"mat");j0(this,"first",1);this.mat=Ks(u5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new lo(1,1)}})}get texture(){return this.a.texture}render(s,e,n,c,o,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(o,.1),h.uFirst.value=this.first,h.uSize.value.set(n,c),this.first=0,Zs(s,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const wo={segments:24,rectangles:8,mats:4,air:4};function Ha(t,s,e){if(s>e)throw new RangeError(`Pilot ${t}: ${s} entries exceed capacity ${e}`)}function ba(t){return{value:Array.from({length:t},()=>new ls(0,0,0,0))}}function Z1(t,s){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${s} ID: ${n.id}`);e.set(n.id,n)}return e}function v5(t){const s=Z1(t,"section"),e=new Map;let n=0,c=0,o=0;for(const w of s.values()){e.set(w.id,Z1(w.lanes,w.id+" lane")),Z1(w.rectangles,w.id+" rectangle"),Z1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}c+=w.rectangles.length,o+=w.mats.length}Ha("lane segments",n,wo.segments),Ha("rectangles",c,wo.rectangles),Ha("mats",o,wo.mats);const a=ba(wo.segments),h=ba(wo.segments),u=ba(wo.rectangles),g=ba(wo.rectangles),m=ba(wo.rectangles),p=ba(wo.mats),l={value:new ls(0,0,0,0)};let r=0,d=0,f=0;for(const w of s.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,I]=z.pts[S],q=Math.hypot(A-M,I-k);if(!(q>0&&Number.isFinite(q)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[r].set(M,k,A,I),h.value[r++].set(z.hw,z.front,y,z.kind),y+=q}}for(const x of w.rectangles)u.value[d].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),g.value[d].set(x.a0,x.a1,x.c0,x.c1),m.value[d++].set(x.kind,x.y,0,0);for(const x of w.mats)p.value[f].set(x.x,x.z,x.along,x.angle),l.value.setComponent(f++,x.across)}function i(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new ls(...z[x],...z[x+1])}}return{segment:i,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:g,uRectC:m,uMatA:p,uMatAcross:l}}}const g5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${wo.air}]; uniform vec4 uAirB[${wo.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${F1}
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
  for (int i = 0; i < ${wo.air}; i++) {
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
  for (int i = 0; i < ${wo.air}; i++) {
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
}`;class w5{constructor(s,e,n,c){j0(this,"rt");j0(this,"mat");j0(this,"frame",0);j0(this,"invVP",new go);Ha("shaft air boxes",c.length,wo.air),this.rt=an(s,e);const o=Array.from({length:wo.air},()=>new ls),a=Array.from({length:wo.air},()=>new ls);c.forEach((h,u)=>{o[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Ks(g5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new go},uCam:{value:new lt},uSunDir:{value:new lt},uSunColor:{value:new z0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:o},uAirB:{value:a}},{STEPS:String(n)})}setSteps(s){this.mat.defines.STEPS=String(s),this.mat.needsUpdate=!0}resize(s,e){this.rt.setSize(s,e)}render(s,e,n,c,o,a){const h=c.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(c.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(c.position).sub(c.target.position).normalize(),u.uSunColor.value.copy(o),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(c.shadow.bias)*1.5+2e-4,Zs(s,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const x5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${F1}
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
}`;class b5{constructor(s,e,n){j0(this,"rt");j0(this,"mat");j0(this,"frame",0);this.rt=an(s,e),this.mat=Ks(x5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new go},uProjInv:{value:new go},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(s,e){this.rt.setSize(s,e)}render(s,e,n,c,o){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=c,a.tG.value=o,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Zs(s,this.mat,this.rt)}dispose(){this.rt.dispose()}}const y5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class M5{constructor(s,e){j0(this,"renderer");j0(this,"sceneRT");j0(this,"width",2);j0(this,"height",2);j0(this,"preset",Gn.balanced);j0(this,"caps");j0(this,"ao",null);j0(this,"shafts",null);j0(this,"ssr",null);j0(this,"bloom");j0(this,"exposure",new m5);j0(this,"comp");j0(this,"debugMat",Ks(y5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));j0(this,"airs",[]);j0(this,"sun",null);j0(this,"sunColor",new z0(1,1,1));j0(this,"shaftGain",1);j0(this,"flare",1);j0(this,"glareWorld",null);j0(this,"glareAmt",0);j0(this,"glareV",new lt);j0(this,"hazeDensity",.03);j0(this,"hazeScale",1.1);j0(this,"preRender",[]);j0(this,"debug",null);j0(this,"fixedExposure",null);j0(this,"viewEV",0);j0(this,"sunUV",new lt);j0(this,"sunTmp",new lt);j0(this,"camera",null);j0(this,"shaftResV",new lo(1,1));this.settings=e;const n=new $l({canvas:s,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Ul,n.outputColorSpace=Ol,n.shadowMap.enabled=!0,n.shadowMap.type=Hl,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const c=n.getContext(),o=typeof WebGL2RenderingContext<"u"&&c instanceof WebGL2RenderingContext;this.caps={webgl2:o,halfFloat:!!c.getExtension("EXT_color_buffer_half_float")||!!c.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:o?c.getParameter(c.MAX_SAMPLES):0}}setMergeHaze(){const s=Te.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,s>0?this.hazeDensity*s:0)}courtEnabled(s){return s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null}setQuality(s){this.preset=s,this.build()}fit(s,e,n,c=1){let o=s*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(o*a)))*c;o=Math.max(2,Math.round(o*u)),a=Math.max(2,Math.round(a*u)),!(o===this.width&&a===this.height&&this.sceneRT)&&(this.width=o,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this.build())}build(){var g,m,p,l;const s=this.width,e=this.height,n=this.preset,c=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=c,(g=this.sceneRT)==null||g.dispose();const o=new Yl(s,e);o.type=Xl,this.sceneRT=new g2(s,e,{type:Lc,format:Kr,count:2,samples:c,minFilter:I1,magFilter:I1,depthBuffer:!0,depthTexture:o,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=r=>[Math.max(2,Math.round(s*r)),Math.max(2,Math.round(e*r))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[r,d]=a(n.gtao==="half"?.5:1);this.ao=new c5(r,d)}(p=this.shafts)==null||p.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new w5(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[r,d]=a(n.ssr==="half"?.5:1);this.ssr=new b5(r,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(s,e):this.bloom=new l5(s,e),this.comp?this.comp.resize(s,e):this.comp=new p5(s,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(s){this.airs=s,this.sceneRT&&this.build()}render(s,e,n){const c=this.renderer,o=this.settings();for(const l of this.preRender)l(c,s,e);this.camera=e,Te.uExpTex.value=this.exposure.texture,c.setRenderTarget(this.sceneRT),c.setClearColor(0,1),c.clear(!0,!0,!0),c.render(s,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let g=null;this.ao&&o.ao&&(this.ao.render(c,e,a,u),g=this.ao.rt.texture);let m=null;this.shafts&&o.shafts&&this.sun&&this.shafts.render(c,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let p=null;this.ssr&&o.reflections&&(this.ssr.render(c,e,h,a,u),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(c,h,u,g,m,p,a,e,this.shaftRes(),this.courtEnabled(o)),this.finishFrom(this.comp.merged.texture,n,o),c.setRenderTarget(null)}finishFrom(s,e,n){const c=this.renderer;if(this.bloom.render(c,s,this.width,this.height),this.exposure.render(c,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const o=this.debugMat.uniforms;let a=s;o.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,o.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,o.uMode.value=2,o.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],o.uMode.value=2,o.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,o.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,o.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,o.uMode.value=2,o.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],o.uMode.value=2,o.uScale.value=.3),o.tSrc.value=a,Zs(c,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const o=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=o.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new lt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(o)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const o=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new lt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(o.x)<.95&&Math.abs(o.y)<.95&&this.glareV.set(o.x*.5+.5,o.y*.5+.5,this.glareAmt)}this.comp.finish(c,s,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(s,e){const n=this.renderer,c=this.settings();for(const p of this.preRender)p(n,s,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(s,e);const o=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&c.ao&&(this.ao.render(n,e,o,h),u=this.ao.rt.texture);let g=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(n,e,o,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let m=null;return this.ssr&&c.reflections&&(this.ssr.render(n,e,a,o,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,g,m,o,e,this.shaftRes(),this.courtEnabled(c)),this.comp.merged.texture}}const en=Math.PI/180;function z5(t,s,e){const c=t.getTime()/864e5+24405875e-1-2451545,o=(280.46+.9856474*c)%360,a=(357.528+.9856003*c)%360*en,h=(o+1.915*Math.sin(a)+.02*Math.sin(2*a))*en,u=(23.439-4e-7*c)*en,g=Math.asin(Math.sin(u)*Math.sin(h)),m=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*c)%360+e)*en-m,r=s*en,d=Math.sin(r)*Math.sin(g)+Math.cos(r)*Math.cos(g)*Math.cos(l),f=Math.asin(d),i=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(r)-Math.tan(g)*Math.cos(r))+Math.PI;return{elevation:f/en,azimuth:(i/en%360+360)%360}}function S5(t){const s=t.elevation*en,e=t.azimuth*en;return[Math.sin(e)*Math.cos(s),Math.sin(s),-Math.cos(e)*Math.cos(s)]}function k5(t){const s=Math.max(t,1.5),e=1/(Math.sin(s*en)+.15*Math.pow(s+3.885,-1.253)),c=[.115,.17,.27].map(a=>Math.exp(-a*e)),o=Math.max(...c);return[c[0]/o,c[1]/o,c[2]/o]}const P5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ca={el:NaN,az:NaN},Wn={el:NaN,az:NaN};function Di(t){const s=P5[t],e=z5(new Date(s.when),Y3,X3);s.el!==void 0&&s.az!==void 0&&(e.elevation=s.el,e.azimuth=s.az),t==="golden"&&Number.isFinite(Wn.el)&&Number.isFinite(Wn.az)&&(e.elevation=Wn.el,e.azimuth=Wn.az),Number.isFinite(Ca.el)&&(e.elevation=Ca.el),Number.isFinite(Ca.az)&&(e.azimuth=Ca.az);const n=S5(e),c=new lt(n[0],n[1],n[2]).normalize(),o=k5(t==="golden"?Math.min(e.elevation,Te.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new z0(o[0],o[1],o[2]);return Te.uSunDir.value.copy(c),Te.uSunColor.value.copy(a),Te.uSunIntensity.value=s.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Te.uSkyHorizon.value.setRGB(...s.horizon),Te.uSkyMid.value.setRGB(...s.mid),Te.uSkyZenith.value.setRGB(...s.zenith),Te.uSkyGlow.value.setRGB(...s.glow),Te.uSkyGround.value.setRGB(...s.ground),{preset:t,sun:e,dir:c,colour:a}}const A5=`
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
}`,E5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Wi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${A5}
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
}`;function Li(t,s){const e={};t?e.MRT="1":e.ENVCOOL="1",s&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Wi:Wi.replace("layout(location = 1) out highp vec4 gNormal;","");return new Jr({vertexShader:E5,fragmentShader:n,defines:e,uniforms:{uSunDir:Te.uSunDir,uSunColor:Te.uSunColor,uSkyHorizon:Te.uSkyHorizon,uSkyMid:Te.uSkyMid,uSkyGain:t?Te.uSkyGain:{value:1},uExpTex:Te.uExpTex,uSkyZenith:Te.uSkyZenith,uSkyGlow:Te.uSkyGlow,uSkyGround:Te.uSkyGround,uSkyWarm:Te.uSkyWarm,uDisc:{value:60}},side:Ql,depthWrite:!1,depthTest:!1,toneMapped:!1})}class I5{constructor(s){j0(this,"dome");j0(this,"cubeRT");j0(this,"cubeCam");j0(this,"capScene",new Zr);j0(this,"pmrem");j0(this,"envRT",null);this.renderer=s;const e=new Gs(1,3);this.dome=new _e(e,Li(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new _e(e,Li(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Kl(128,{type:Lc,generateMipmaps:!1}),this.cubeCam=new Zl(.1,10,this.cubeRT),this.pmrem=new Jl(s)}refreshEnvironment(s){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,s.environment=e.texture}follow(s){this.dome.position.copy(s.position),this.dome.scale.setScalar(100)}}class Ie{constructor(){j0(this,"pos",[]);j0(this,"nor",[]);j0(this,"uv",[]);j0(this,"idx",[]);j0(this,"seeds",[]);j0(this,"seed",0);j0(this,"extra",{});j0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(s,e){this.extra[s]||(this.extra[s]=new Array(this.vertexCount*e).fill(0),this.extraSize[s]=e)}vertex(s,e,n,c,o){const a=this.vertexCount;this.pos.push(s[0],s[1],s[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,c),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],g=o&&o[h]?o[h]:new Array(u).fill(0);for(let m=0;m<u;m++)this.extra[h].push(g[m])}return a}tri(s,e,n){this.idx.push(s,e,n)}quad(s,e,n,c,o=0,a=0,h){const u=ua(s,e,c),g=Math.hypot(e[0]-s[0],e[1]-s[1],e[2]-s[2]),m=Math.hypot(c[0]-s[0],c[1]-s[1],c[2]-s[2]),p=this.vertex(s,u,o,a,h),l=this.vertex(e,u,o+g,a,h),r=this.vertex(n,u,o+g,a+m,h),d=this.vertex(c,u,o,a+m,h);this.tri(p,l,r),this.tri(p,r,d)}quadUV(s,e,n,c,o,a,h,u){const g=ua(s,e,c),m=this.vertex(s,g,o[0],o[1]),p=this.vertex(e,g,a[0],a[1]),l=this.vertex(n,g,h[0],h[1]),r=this.vertex(c,g,u[0],u[1]);this.tri(m,p,l),this.tri(m,l,r)}box(s,e,n,c,o,a){this.quad([s,e,a],[c,e,a],[c,o,a],[s,o,a],s,e),this.quad([c,e,n],[s,e,n],[s,o,n],[c,o,n],-c,e),this.quad([c,e,a],[c,e,n],[c,o,n],[c,o,a],a,e),this.quad([s,e,n],[s,e,a],[s,o,a],[s,o,n],-n,e),this.quad([s,o,a],[c,o,a],[c,o,n],[s,o,n],s,-a),this.quad([s,e,n],[c,e,n],[c,e,a],[s,e,a],s,n)}obox(s,e,n,c,o,a,h,u){const g=-c,m=n,p=o/2,l=a/2,r=(x,z)=>[s+n*x+g*z,e+c*x+m*z],d=r(-p,-l),f=r(p,-l),i=r(p,l),w=r(-p,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(f,d),b(i,f),b(w,i),b(d,w),this.quad([d[0],u,d[1]],[w[0],u,w[1]],[i[0],u,i[1]],[f[0],u,f[1]],0,0)}horizontal(s,e,n=!0,c,o=[]){const a=[...s];for(const l of o)a.push(...l);const h=s.map(l=>new lo(l[0],l[1])),u=o.map(l=>l.map(r=>new lo(r[0],r[1]))),g=j1.triangulateShape(h,u),m=n?[0,1,0]:[0,-1,0],p=this.vertexCount;for(const l of a){const r=c?c(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,r[0],r[1])}for(const l of g){const r=a[l[0]],d=a[l[1]],f=a[l[2]];(d[0]-r[0])*(f[1]-r[1])-(d[1]-r[1])*(f[0]-r[0])<0===n?this.tri(p+l[0],p+l[1],p+l[2]):this.tri(p+l[0],p+l[2],p+l[1])}}merge(s){const e=this.vertexCount;this.pos.push(...s.pos),this.nor.push(...s.nor),this.uv.push(...s.uv),this.seeds.push(...s.seeds);for(const n of s.idx)this.idx.push(n+e)}build(){const s=new Ro;s.setAttribute("position",new Ke(this.pos,3)),s.setAttribute("normal",new Ke(this.nor,3)),s.setAttribute("uv",new Ke(this.uv,2)),s.setAttribute("aSeed",new Ke(this.seeds,1));for(const e of Object.keys(this.extra))s.setAttribute(e,new Ke(this.extra[e],this.extraSize[e]));return s.setIndex(this.vertexCount>65535?new w2(this.idx,1):new x2(this.idx,1)),s.computeBoundingSphere(),s.computeBoundingBox(),s}}function ua(t,s,e){const n=s[0]-t[0],c=s[1]-t[1],o=s[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let g=c*u-o*h,m=o*a-n*u,p=n*h-c*a;const l=Math.hypot(g,m,p)||1;return g/=l,m/=l,p/=l,[g,m,p]}const T5=`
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
`,q5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function D2(t){const s=t?"np-awning-blue-stripes":"np-awning-grey",e=Yo.awnings.find(l=>l.id===s),n=Wc.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[c,o]=t?[...e.wall].reverse():e.wall,a=o[0]-c[0],h=o[1]-c[1],u=Math.hypot(a,h),g=n+e.height+e.drop,m=t?e.depth:Math.min(1.85,e.depth),p=g-e.drop*m/e.depth;return{start:`vec2(${c.map(p0).join(",")})`,along:`vec2(${p0(a/u)},${p0(h/u)})`,width:p0(u),top:p0(g),reach:p0(m),lip:p0(p)}}const ya=D2(!0),Ma=D2(!1),_5=`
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
  vec2 start = west ? ${ya.start} : ${Ma.start};
  vec2 along = west ? ${ya.along} : ${Ma.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ya.width} : ${Ma.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ya.top} : ${Ma.top};
  float lip = west ? ${ya.lip} : ${Ma.lip};
  float reach = west ? ${ya.reach} : ${Ma.reach};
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
`,G5=`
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
    vec2 footPos = vec2(${Do.foot.join(",")});
    vec2 climb = normalize(vec2(${Do.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Cn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Cn.axis.along.join(",")}));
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
`;function fe(t){const s={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new t3({...s,clearcoat:1}):new b2(s);return e.shadowSide=os,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Te.uTime,n.uniforms.uWind=Te.uWind,n.uniforms.uSunDir=Te.uSunDir,n.uniforms.uSunColor=Te.uSunColor,n.uniforms.uBounce=Te.uBounce,n.uniforms.uProbeOn=Te.uProbeOn,n.uniforms.uProbeA=Te.uProbeA,n.uniforms.uProbeB=Te.uProbeB,n.uniforms.uProbeC=Te.uProbeC,n.uniforms.uProbeD=Te.uProbeD,n.uniforms.uProbeOrigin=Te.uProbeOrigin,n.uniforms.uProbeSize=Te.uProbeSize,n.uniforms.uPcss=Te.uPcss,n.uniforms.uFlash=Te.uFlash,n.uniforms.uCoverA=Te.uCoverA,n.uniforms.uCoverB=Te.uCoverB,n.uniforms.uGroundBounce=Te.uGroundBounce,n.uniforms.uSkyWarm=Te.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${q5}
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
          }`));const c=t.key==="stucco"||t.key==="stuccoWarm",o=c||t.key==="painted"||t.key==="timberDark"?_5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${T5}
${o}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":c?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",g=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+G5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Kt(t){let s=t>>>0;return()=>{s=s+1831565813>>>0;let e=s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vn(t){let s=2166136261;for(let e=0;e<t.length;e++)s^=t.charCodeAt(e),s=Math.imul(s,16777619);return s>>>0}function v(t,s,e){return s+(e-s)*t()}function Pe(t,s,e){const[n,c]=He(t,s);return new lt(n,e,c)}const Je=t=>[t.x,t.y,t.z];function l0(t,s,e,n,c=n,o=6){const a=e.clone().sub(s).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new lt(1,0,0):new lt(0,1,0)).normalize(),u=a.clone().cross(h),g=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/o)).addScaledVector(u,Math.sin(m*2*Math.PI/o));for(let m=0;m<o;m++){const p=g(m),l=g(m+1);if(o>=6&&n>=.01)for(const[r,d,f]of[[s,n,-1],[e,c,1]]){const i=Je(a.clone().multiplyScalar(f)),w=t.vertex(Je(r),i,0,0),b=x=>t.vertex(Je(r.clone().addScaledVector(x,d)),i,x.dot(h)*d,x.dot(u)*d);t.tri(w,b(f>0?p:l),b(f>0?l:p))}t.quad(Je(s.clone().addScaledVector(p,n)),Je(s.clone().addScaledVector(l,n)),Je(e.clone().addScaledVector(l,c)),Je(e.clone().addScaledVector(p,c)))}}const Pn=(t,s,e)=>new lt(s*Math.cos(t),e,s*Math.sin(t));function Bc(t,s,e,n){function c(u,g,m){e(u,g,.005,.0015,3);const p=t()*.5;for(let l=0;l<11;l++){const r=l*2.4+g.x*.9,d=l%2===0||s>=.75,f=.06+t()*.085,i=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=p+.18*t();d&&n(u.clone().lerp(g,l/10),r,f,i,w,b,x)}if(m&&t()<.34)for(let l=0;l<6;l++)n(g,l*1.047,.044,.03,.055+t()*.029,.025,m)}function o(u,g,m,p,l=0){for(let r=0;r<8;r++){const d=r*2.4+g,f=u.clone().add(Pn(d,p*.58,m*(.34+t()*.31)));e(u,f,.017,.006,5);for(let i=0;i<5;i++){const w=d+i*.91-1.82,b=f.clone().add(Pn(w,p*(.34+t()*.45),m*(.08+t()*.35)));c(f,b,l)}}}function a(u,g,m,p){e(u,g,.026,.017),e(g,m,.018,.009);for(let l=0;l<8;l++){const r=m.clone().lerp(g,t()**2),d=r.clone().add(Pn(2.4*l,.19+t()*.24,t()*.45-.12));e(r,d,.009,.004,4);for(let f=0;f<4;f++)c(d,d.clone().add(Pn(f*1.57,.12+t()*.15,t()*.43-.22)),p)}}function h(u,g,m){e(u,g,.133,.085,9);for(const p of m)e(g,p,.078,.051,9);for(let p=0;p<13;p++){const l=m[p%m.length],r=l.clone().add(Pn(p*2.4,.23+t()*.23,.04+t()*.2)),d=r.clone().add(Pn(p*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,r,.042,.03),e(r,d,.03,.013);for(let f=0;f<12;f++){const i=d.clone().add(Pn(f*2.4,.52,t()*.83-.31));e(d,i,.014,.004,4);for(let w=0;w<6;w++)c(i,i.clone().add(Pn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:o,tree:h}}const ji=new lt(0,1,0),J1=(t,s,e)=>new lt(s*Math.cos(t),e,s*Math.sin(t));function D5(t,s){const e=new ps;e.name="W1-planting";let n=Kt(3090);const c=new Ie,o=new Ie,a=new Ie;function h(i,w,b,x,z,y,S,M=2){const k=J1(w+Math.PI/2,1,0),A=J1(w,b,z);c.seed=S;const I=k.clone().multiplyScalar(8e-4);let q=[i.clone().sub(I),i,i.clone().add(I)];for(let _=1;_<=M;_++){const P=_/M,G=i.clone().addScaledVector(A,P).addScaledVector(ji,-y*P*P),E=x*(.035+.965*Math.sin(P*Math.PI)**.64),L=G.clone().addScaledVector(ji,-.24*E),R=[L.clone().addScaledVector(k,-E),G,L.clone().addScaledVector(k,E)];for(let W=0;W<2;W++)c.quadUV(Je(q[W]),Je(R[W]),Je(R[W+1]),Je(q[W+1]),[W/2,(_-1)/M],[W/2,P],[(W+1)/2,P],[(W+1)/2,(_-1)/M]);q=R}}const{climber:u,shrub:g,tree:m}=Bc(()=>n(),s,(i,w,b,x,z)=>{if(l0(o,i,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&i.y<.69)for(let y=1;y<=6;y++)h(i.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(i,w,b,x,z,y,S)=>{const M=S>.7?.93:i.y>1.55?1.57:1.17;h(i,w,b*M,x*M,z,y*M,S)});for(let i=11.82;i<25.6;i+=.245+n()*.1)g(Pe(i,-1.31,.678),i,.59+.19*n(),.22);n=Kt(4094428816);for(const[i,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Pe(i,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(Pe(i+z*.38,-1.68,.69+w),.62),S=Pe(i+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Kt(3092);for(let i=-3;i<=3;i++)u(Pe(28.25,-1.76,.68),Pe(28.25+i*.18,-1.8,1.46),Pe(28.25+i*.41,-1.69,1.87+.17*n()),.91);n=Kt(3685289768);for(const i of[19.13,23.93,24.33]){const w=Pe(i,-1.4,1.43+n()*.35);l0(o,Pe(i+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Kt(687629809);const p=Pe(7.5,-2.03,2.36);l0(a,Pe(7.26,-1.85,1.37),p,.165,.121,9);for(let i=0;i<17;i++){const w=i*2.4,b=p.clone().add(J1(w,.48,.71-i*.056));l0(o,p,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-i*.044,.25+n()*.31,.33+n()*.29,4)}n=Kt(2770714907);for(let i=6.57;i<8.82;i+=.31)g(Pe(i,-1.3,1.38),i,.19,.24,.81);n=Kt(724199201);const l=Pe(11.84,-1.65,1.31);l0(a,Pe(11.82,-1.54,.684),l,.14,.109,9);for(let i=0;i<19;i++){const w=i*2.4,b=.63+.15*n(),x=.95-.032*i;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(J1(w,b*S,x*S-.38*S*S));if(l0(o,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Kt(1164211280);for(const i of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(Pe(i,-1.53,.68),i,(i<14?1.51:.91)+.39*n(),.35,i<13?.81:.91);n=Kt(3090);for(const i of[12.03,12.57,13.07,13.62,14.07])g(Pe(i,-1.43,.68),i,1.39+n()*.38,.29);n=Kt(1925033327);const r=Pe(13.43,2.26,2.57);m(Pe(13.75,2.33,0),r,[Pe(13.04,2.37,3.15),Pe(13.79,2.13,2.96),Pe(13.39,1.76,3.34)]);const d=fe({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=os;const f=new _e(c.build(),d);f.name="W1-garden",f.castShadow=f.receiveShadow=!0,e.add(f);for(const[i,w,b]of[["W1-bark",o,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new _e(w.build(),b);x.name=i,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const i of e.children)i instanceof _e&&i.geometry.dispose();d.dispose()},e}const yc=We(He(0,0),[22.77,45.73]),na=(t,s=0)=>ft(yc,t,-s);function qn(t,s){const[e,n]=O0(yc,t,s);return[e,-n]}const _n=t=>.85-.04*Io((t-2)/42,0,1),kn=[1.35,2.8],Za=kn[0]-.38,Mc=t=>{const s=Io((1.56-t)/.56,0,1);return kn[0]-(kn[0]-Za)*s*s},W2=(t,s)=>so(t)-.39*Io((s-1)/4.3,0,1);function W5(t,s){const[e,n]=qn(t,s);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[c,o]=Nc(t,s);if(c>=Mc(o)&&c<=kn[1]&&o>=1&&o<=5.3)return W2(c,o);if(c<=0&&Math.abs(o)<=1)return _n(e)}if(n<=1.85||qs(t,s)[0]<=2&&e<2)return _n(e)}}function L5(t,s){const[e,n]=qn(t,s);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=qs(t,s);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[c,o]=Nc(t,s);return c<=.05&&Math.abs(o)<.76||c>Mc(o)+.2&&c<kn[1]-.2&&o>.65&&o<5.05}const mn=.5,Kn=Ys.steps.end+.65;function j5(t,s){const e=[],n=([G,E],L)=>[G,L,E],c=(G,E,L)=>n(ft(t,G,E),L),o=(G,E,L)=>n(ft(s,G,E),L),a=Ys.steps.width/2,h=Ys.steps.risers[0],u=Ys.steps.end,g=Da.planter.ring,m=n(g[5],0),p=n(g[4],0),l=n(g[3],0),r=c(h,-a,0),d=c(u,-a,mn),f=c(Kn,-a,mn),i=c(Kn,a,mn),w=o(Ue.end,Ue.across[1],mn),b=o(Ue.end,1.05,mn),x=[-139.4,mn,99.8],z=[-141.1,0,99.8],y=c(Kn+1.6,-a,0),S=(G,E,L,R)=>e.push([G,E,L],[G,L,R]);S(r,d,x,m),e.push([m,x,p],[p,x,l]),e.push([l,x,b]),S(d,f,z,x),e.push([f,y,z],[z,b,x]);const M=n(sn(So,-1),so(So)),k=34.18,A=n(sn(k,-1),so(k)),I=n(sn(k,-1.45),0);e.push([z,M,b],[z,I,M],[M,I,A]),S(l,b,w,o(.62,Ue.across[1],0));const q=c(u,a,mn),_=c(Kn,1.6,0);S(d,q,i,f),S(f,i,c(Kn+1.6,a,0),y),S(q,i,_,c(h,a,0)),e.push([i,_,c(Kn+1.6,a,0)]);const P=e.map(([G,E,L])=>{const R=E[0]-G[0],W=E[2]-G[2],j=L[0]-G[0],F=L[2]-G[2],C=R*F-W*j,Q=E[1]-G[1],et=L[1]-G[1],rt=(W*et-Q*F)/C,Z=(Q*j-R*et)/C,ct=Math.hypot(rt,1,Z),mt=[rt/ct,1/ct,Z/ct];return{a:G,b:E,c:L,dx:R,dz:W,ex:j,ez:F,det:C,normal:mt}});return{height(G,E){if(!(G<-146||G>-135||E<87||E>102))for(const{a:L,b:R,c:W,dx:j,dz:F,ex:C,ez:Q,det:et}of P){const rt=((G-L[0])*Q-(E-L[2])*C)/et,Z=((E-L[2])*j-(G-L[0])*F)/et;if(rt>=-1e-8&&Z>=-1e-8&&rt+Z<=1+1e-8)return(1-rt-Z)*L[1]+rt*R[1]+Z*W[1]}},draw(G){for(const{a:E,b:L,c:R,det:W,normal:j}of P){const F=C=>G.vertex(C,j,C[0],C[2]);G.tri(F(E),F(W<0?L:R),F(W<0?R:L))}}}}const Rn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],R5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],F5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],C5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],L2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],N5=R5;function Ri(t){const[s,e,n,c]=si(t);return(o,a,h=0)=>{if(o<s-h||o>n+h||a<e-h||a>c+h)return!1;if(fo(o,a,t))return!0;if(h>0){for(let u=0,g=t.length-1;u<t.length;g=u++)if(oi(o,a,...t[g],...t[u])<h)return!0}return!1}}function j2(t){const s=t.water,e=j1.area(s.map(([c,o])=>new lo(c,o)));if(!Number.isFinite(e)||!e||s.some(([c,o],a)=>{const[h,u]=s[(a+1)%s.length],[g,m]=s[(a+2)%s.length];return h===c&&u===o||g===c&&m===o}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...s].reverse():s;return{...t,water:n,wet:Ri(n),apron:Ri(t.deck)}}const C1=j2({id:"north",centre:[-176.66,20.09],water:N5,deck:F5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Vc=j2({id:"middle",centre:[-128.57,91.95],water:C5,deck:L2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),B5=C1.wet,V5=Vc.wet;function zc(t,s){return C1.apron(t,s)||Vc.apron(t,s)}function R2(t){function s(n,c){t.beginPath();for(const[o,a]of n)t.lineTo(o,a);t.closePath(),t.fillStyle=c,t.fill()}function e(n,c){t.strokeStyle=c,t.lineWidth=n,t.stroke()}return{draw:s,edge:e}}function $5(t,{deck:s,water:e}){t.save();const{draw:n,edge:c}=R2(t);n(s,"#00ff00"),c(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),c(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let o=0;o<8;o++)c(.72+o*.03,"#00000e");t.restore()}let cr;const F2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function C2(){if(cr)return cr;const t=document.createElement("canvas");t.width=2048,t.height=1024;const s=t.getContext("2d");s.fillStyle="black",s.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:c}=R2(s);for(const[a,h,u,g]of[[0,-189,8,C1],[1024,-141,80,Vc]]){if(s.save(),s.beginPath(),s.rect(a,0,1024,1024),s.clip(),s.setTransform(e,0,0,e,a-h*e,-u*e),s.lineJoin="round",!a){const m=Sr.surfaces.find(p=>p.id==="north-pool-lawn");n(m.outline,"#004000");for(const p of Sr.surfaces)if(p.finish==="crazy-paving"){p.outline&&n(p.outline,"#400000");for(const l of p.lines??[]){s.beginPath();for(const[r,d]of l)s.lineTo(r,d);c(p.width,"#400000")}}}$5(s,g),s.restore()}const o=new R1(t);return o.flipY=!1,o.generateMipmaps=!1,o.minFilter=I1,cr=o,o}const[rr,Fi]=To.gateway.points,u1=We(To.lane.from,[To.lane.to[0]-To.lane.from[0],To.lane.to[1]-To.lane.from[1]]),k1=We(rr,[Fi[0]-rr[0],Fi[1]-rr[1]]),N2=-O0(k1,u1.ox,u1.oz)[1]/(k1.cx*u1.ax+k1.cz*u1.az),_0=We(ft(u1,N2,0),[k1.cx,k1.cz]),ge=We(Do.foot,[Do.toward[0]-Do.foot[0],Do.toward[1]-Do.foot[1]]),Ne=.6,ts=Do.end,is=Do.risers,{foot:ir,toward:Ci}=Ys.steps,N1=We(ir,[Ci[0]-ir[0],Ci[1]-ir[1]]),Ao=We(Cn.axis.origin,Cn.axis.along),ri={id:"elena-south",name:"Calle Elena (south)",pts:[Cn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Ts=We(Ue.foot,[Ue.toward[0]-Ue.foot[0],Ue.toward[1]-Ue.foot[1]]),B2=j5(N1,Ts),ii=15.8,Ya=[-154.45,99.4],Sc=ft(Ts,ii,0),uo=We(Ya,[Sc[0]-Ya[0],Sc[1]-Ya[1]]),ys=Math.hypot(Sc[0]-Ya[0],Sc[1]-Ya[1]),V2={id:"eva-west",name:"Calle Eva",pts:[ri.pts[3],Ue.foot,ft(Ts,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},$2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ya],hw:.85,front:2.3,walk:[0,99],kind:2},Ls=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[To.lane.from,To.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ri,$2,V2],T0=We(xo.frame.origin,xo.frame.along),xs=xo.frame.length,se=xo.frame.halfWidth,U0=xo.level.rise,nn=U0+2.65,Ws=.087,Xa=.94,ma=.94,Ja=xo.doors.map(t=>{const s=Math.max(t.along,xo.level.rampLength+ma+.26+t.width/2),e=t.width/2+.26+ma/2;return{...t,along:s,bays:[s-e,s+e]}});function Wr(t,s,e=0){return Math.abs(s)<=se+Xa-e&&Ja.some(n=>n.side*s>0&&n.bays.some(c=>Math.abs(c-t)<ma/2-e))}const Q1=l1.points.map(([t,s])=>O0(T0,t,s)),ho={a0:xs,a1:(Q1[0][0]+Q1[1][0])/2,hw:Math.abs(Q1[0][1]-Q1[1][1])/2},U5={a0:-1.6},Wo={a0:ho.a1,a1:ho.a1+5,hw:1.7,path:.95},Mo=We([-170.75,68.45],[.3,.954]),Ds=1.15,rs=7.4,oo=1.45,Fs=Ne+2.85,Lr=[-176.66,20.09],jr=[-128.57,91.95],O5=-.16,Re={x0:-185,x1:-168.3,z0:10.6,z1:29.4},cs=[{id:"walk-apron",f:T0,a0:U5.a0,a1:.02,c0:-se,c1:se,kind:1,y:0},{id:"walkway",f:T0,a0:0,a1:xs,c0:-se,c1:se,kind:2,y:U0},{id:"walk-court",f:T0,a0:ho.a0,a1:ho.a1,c0:-ho.hw,c1:ho.hw,kind:2,y:U0},{id:"miguel",f:Mo,a0:0,a1:rs,c0:-oo,c1:oo,kind:2,y:Ne},{id:"junction",f:We([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:T0,a0:Wo.a0,a1:Wo.a1-.5,c0:-.95,c1:Wo.path,kind:1,y:U0},{id:"miguel-return",f:uo,a0:-.25,a1:ys,c0:-1.27,c1:1.27,kind:2,y:Ne}];function H5(t,s){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:c}=xo.level;return s>e[0]?Math.min(1,t/n)*U0:U0*c.filter(o=>t>=o).length/c.length}function Y5(t,s){return t<0?0:t>=Ue.end?.5+(Ne-.5)*Math.min(1,(t-Ue.end)/(ii-Ue.end)):s>=Ue.across[0]&&s<=Ue.across[1]?.5*Ue.risers.filter(e=>t>=e).length/Ue.risers.length:.5*t/Ue.end}function U2(t,s){const e=L3(t,s);if(e!==void 0)return e;const n=b3(t,s);if(n!==void 0)return n;const c=N3(t,s);if(c!==void 0)return c;const o=W5(t,s);if(o!==void 0)return o;const[a,h]=O0(T0,t,s);if(a>=0&&a<=xs&&Math.abs(h)<=se)return H5(a,h);if(Wr(a,h))return U0+Ws;if(a>xs&&a<=ho.a1&&Math.abs(h)<=ho.hw||a>ho.a1&&a<=Wo.a1+.3&&Math.abs(h)<=Wo.hw+.3)return U0;const[u,g]=O0(N1,t,s);if(u>=0&&u<=Ys.steps.end&&Math.abs(g)<=Ys.steps.width/2)return mn*Ys.steps.risers.filter(x=>u>=x).length/Ys.steps.count;const m=B2.height(t,s);if(m!==void 0)return m;const[p,l]=O0(ge,t,s);if(p>0&&Math.abs(l)<2.2)return p>=ts?Ne:l>=Do.across[0]?Ne*is.filter(x=>p>=x).length/is.length:Ne*p/ts;const[r,d]=O0(Ts,t,s);if(r>=0&&r<ii+1.1&&Math.abs(d)<1.1)return Y5(r,d);const[f,i]=O0(uo,t,s);if(f>-.5&&f<=ys&&Math.abs(i)<1.4)return Ne;const[w,b]=O0(Mo,t,s);return w>-1&&w<rs+1&&Math.abs(b)<2||Fn($2,t,s).d<2?Ne:0}function Fn(t,s,e){let n={d:1/0,s:0,side:0},c=0;for(let o=0;o+1<t.pts.length;o++){const a=t.pts[o],h=t.pts[o+1],u=h[0]-a[0],g=h[1]-a[1],m=Math.hypot(u,g);let p=((s-a[0])*u+(e-a[1])*g)/(m*m);p=Math.max(0,Math.min(1,p));const l=a[0]+u*p,r=a[1]+g*p,d=Math.hypot(s-l,e-r);d<n.d&&(n={d,s:c+p*m,side:Math.sign(u*(e-a[1])-g*(s-a[0]))}),c+=m}return n}function gs(t,s,e,n=0){const[c,o]=O0(t.f,s,e);return c>=t.a0-n&&c<=t.a1+n&&o>=t.c0-n&&o<=t.c1+n}function $e(t,s,e,n,c){return[ft(t,s,n),ft(t,e,n),ft(t,e,c),ft(t,s,c)]}function X5(t,s){const e=[];for(let n=0;n+1<t.pts.length;n++){const c=t.pts[n],o=t.pts[n+1],a=o[0]-c[0],h=o[1]-c[1],u=Math.hypot(a,h),g=a/u,m=h/u,p=-m*s,l=g*s,r=.02;if(e.push([[c[0]-g*r+p,c[1]-m*r+l],[o[0]+g*r+p,o[1]+m*r+l],[o[0]+g*r-p,o[1]+m*r-l],[c[0]-g*r-p,c[1]-m*r-l]]),n>0){const d=[];for(let f=0;f<16;f++){const i=f/16*Math.PI*2;d.push([c[0]+Math.cos(i)*s,c[1]+Math.sin(i)*s])}e.push(d)}}return e}function es(t,s,e,n){const c=s.map(([o,a,h])=>[o,n??a-e,h]);if(c.some((o,a)=>!(o[1]<s[a][1])))throw Error("Slab needs positive thickness");t.quad(...s),t.quad(c[3],c[2],c[1],c[0]);for(let o=0;o<4;o++){const a=(o+1)%4;t.quad(c[o],c[a],s[a],s[o])}}function Qa(t,s){if(s.length<2)throw Error("Sweep needs at least two sections");const e=s.length-1;for(let p=1;p<=e;p++){const l=s[p-1],r=s[p];for(let d=0;d<4;d++){const f=(d+1)%4;t.quad(l[d],l[f],r[f],r[d])}}const[n,c,o,a]=s[0];t.quad(a,o,c,n);const[h,u,g,m]=s[e];t.quad(h,u,g,m)}function G1(t,s){Qa(t,s.map(({left:e,right:n,base:c,top:o})=>{if(!(o>c)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],c,e[1]],[e[0],o,e[1]],[n[0],o,n[1]],[n[0],c,n[1]]]}))}function Rr(t,s,e,n,c,o=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[c,...o].map((p,l)=>{const r=p[0],d=p.at(-1);d&&r[0]===d[0]&&r[1]===d[1]&&(p=p.slice(0,-1));const f=hs(p);if(!f)throw Error("Empty wall contour");return f>0==(l===0)?p:[...p].reverse()}),h=([p,l],r)=>{const[d,f]=ft(s,p,r);return[d,l,f]},u=a.map(p=>p.map(([l,r])=>new lo(l,r))),g=j1.triangulateShape(u[0],u.slice(1)),m=a.flat();for(const p of[-1,1]){const l=t.vertexCount,r=[s.cx*p,0,s.cz*p];for(const d of m)t.vertex(h(d,p<0?e:n),r,...d);for(const[d,f,i]of g)p>0?t.tri(l+d,l+f,l+i):t.tri(l+d,l+i,l+f)}for(const p of a)p.forEach((l,r)=>{const d=p[(r+1)%p.length];t.quad(h(l,e),h(d,e),h(d,n),h(l,n))})}const K5=()=>fe({key:"eva-mat",surface:`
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
}`}),Z5=()=>fe({key:"eva-cover",surface:`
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
}`});function O2(t,s,e){const n=Kt(2708),c=t(fe({key:"eva-leaf",params:{side:os},translucency:!0,surface:`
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
}`})),o=t(s.bark),a=new lt(0,1,0),h=k=>k.toArray();function u(k,A,I,q=I*.65){q=Math.max(q,.0035);const _=A.clone().sub(k).normalize(),P=_.clone().cross(Math.abs(_.y)>.96?new lt(1,0,0):a).normalize(),G=_.clone().cross(P),E=I>.036?8:3;let L=k.clone().addScaledVector(P,I),R=A.clone().addScaledVector(P,q);for(let W=1;W<=E;W++){const j=Math.PI*2*W/E,F=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),C=k.clone().addScaledVector(F,I),Q=A.clone().addScaledVector(F,q);o.quad(h(L),h(C),h(Q),h(R)),I>.024&&(o.quad(h(k),h(C),h(C),h(L)),o.quad(h(A),h(R),h(R),h(Q))),L=C,R=Q}}function g(k,A,I,q,_,P=0,G=n,E=1){if(I<.001)return;const L=Math.cos(A),R=Math.sin(A),W=k.clone().add(new lt(L*I,q,R*I*E)),j=k.clone().lerp(W,.49);j.y+=I*.21,c.seed=P+G();for(const F of[-1,1]){const C=j.clone().add(new lt(R*_*F,-_*.38,-L*_*F*E)),Q=k.clone().lerp(W,.81).add(new lt(R*_*F*.66,I*.08,-L*_*F*E*.66));c.quadUV(h(k),h(C),h(Q),h(W),[.5,0],[.5+F*.5,.48],[.5+F*.33,.81],[.5,1])}}function m(k,A,I,q=0,_=1){const P=n()*6;for(let G=0;G<I;G++){const E=A*(.51+.6*n());g(k,P+G*2.4,E,E*(n()*1.9-.96),E*(q?.43:.24),q,n,_)}}function p(k,A,I,q,_=0){const P=o.idx.length,G=c.idx.length;for(let E=0;E<q*(.55+e*.45);E++){const L=E*2.4,R=I*Math.sqrt(n()),W=k.clone().add(new lt(Math.cos(L)*R,A*(.5+n()*.51),Math.sin(L)*R));u(k,W,.009,.003);for(let j=1;j<=3;j++)m(k.clone().lerp(W,j/3),.089+I*.13,6);_&&n()<.23&&m(W,.048,7,_)}k.x>Za-I-.12&&k.x<kn[1]+I+.12&&k.z>1&&(o.idx.length=P,c.idx.length=G)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=k;I<A;I+=.14)p(new lt(I,so(I)+.05,1.31),.35+n()*.059,.137,9);for(let I=k+.51;I<A;I+=1.26+n()*.75)p(new lt(I,so(I)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=k;I<A;I+=.26)p(new lt(I,k>32?.66:so(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,I,q,_){const P=k.clone().add(new lt(Math.cos(A)*I,I*(.31+n()),Math.sin(A)*I));if(k.x<22?(q===3&&(P.y+=.76*I),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),_>.035){const G=k.clone().lerp(P,.43);G.y-=.09*I,G.x+=.11*I*Math.sin(A),u(k,G,_,_*.83),u(G,P,_*.83,_*.64)}else u(k,P,_,_*.64);if(q)for(let G=0;G<3;G++)l(P,A+G*2.1+n(),I*.66,q-1,_*.56);else{const G=k.x<22?.315:.263;for(let E=0;E<4;E++)m(k.clone().lerp(P,.25*(E+1)),G,9)}}const r=new lt(31.47,.82,-3.05),d=t(s.pot);for(let k=0;k<20;k++){const A=(I,q,_)=>[r.x+Math.cos(I*Math.PI/10)*q,_,r.z+Math.sin(I*Math.PI/10)*q];d.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),d.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(s.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const f=new lt(31.31,2.14,-2.91);u(r,f,.042);for(let k=0;k<8;k++)l(f,k*2.4,.23+.03*k,1,.018);p(new lt(31.47,1.21,-3.05),.32,.21,14);const i=new lt(17.34,.87,-1.31),w=new lt(17.04,2.73,-1.03),b=new lt(17.37,1.63,-1.26),x=[[i,.135],[i.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(I,q){const[_,P]=x[I],G=q*Math.PI/6;return h(_.clone().add(new lt(Math.cos(G)*P,0,Math.sin(G)*P)))};for(let I=1;I<x.length;I++)o.quad(A(I-1,k),A(I,k),A(I,k+1),A(I-1,k+1));o.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),I=A.clone().add(new lt(k*.24,.32,.055)),q=I.clone().add(new lt(k*.46,.43,.19));u(A,I,.069,.054),u(I,q,.057,.039),l(q,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new lt(8.97+n()*.77,.83,-2.98+n()*.5),I=A.clone().add(new lt(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,I,.094,.063);for(let q=0;q<9;q++){const _=.5+k*.82+q*Math.PI+.24*n(),P=I.clone().add(new lt(Math.cos(_)*n()*.83,.32+n()*.76,Math.sin(_)*n()*.87));u(I,P,.03,.015);const G=.29+n()*.73,E=.53+n()*.91,L=.213+n()*.14;c.seed=.18+n()*.77;const R=Math.cos(_),W=Math.sin(_);for(const j of[-1,1]){let F=P,C=P.clone().add(new lt(W*.005*j,0,-R*.005*j));for(let Q=1;Q<=9;Q++){const et=Q/9,rt=L*Math.pow(Math.sin(Math.PI*et),.56),Z=.24*Math.sin(et*Math.PI),ct=P.clone().add(new lt(R*G*et,E*et+Z,W*G*et)),mt=ct.clone().add(new lt(W*rt*j,-rt*(.35+.27*Math.sin(et*11+k)),-R*rt*j)),Wt=(Q-1)/9;if(Q===1||Q===9||(q+3*k+Q*2+j)%13!==0)c.quadUV(h(F),h(ct),h(mt),h(C),[.5,Wt],[.5,et],[.5+.5*j,et],[.5+.5*j,Wt]);else{const $t=C.clone().lerp(mt,.8);c.quadUV(h(F),h(ct),h($t),h(C),[.5,Wt],[.5,et],[.5+.5*j,et],[.5+.5*j,Wt])}F=ct,C=mt}}}}const z=Kt(2706);function y(k){let A=k;const I=3+Math.floor(z()*5);for(let q=0;q<I;q++){const _=A.clone().add(new lt(z()*.13-.065,-.108,-.027));u(A,_,.008,.006);for(let P=0;P<6;P++){const G=.086+z()*.105;g(_,P*2.4+q,G,G*(z()-.72),G*.32,0,z)}A=_}}function S(k,A,I,q,_=1){const P=(E,L,R,W=0)=>m(E,L,R,W,_),G=k.clone().lerp(A,.68);k.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,u(k,G,.032),u(G,A,.024);for(let E=0;E<6;E++){const L=.28+.12*E,R=k.clone().lerp(G,L),W=E%2?1:-1,j=R.clone().add(new lt((.09+n()*.21)*W,.21+n()*.19,(k.z>0?-.06:.06)*_));for(let F=1;F<=3;F++){const C=R.clone().lerp(j,F/4),Q=C.clone().add(new lt(W*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*_));u(C,Q,.005,.002),P(Q,.165,6),q&&E>2&&n()<.42&&P(Q,.065,6,q)}u(R,j,.009),P(j,.177,9),P(R,.126,6)}for(const E of[-1,1]){let L=A;for(let R=1;R<=12;R++){const W=A.clone().addScaledVector(I,R*E/12);W.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(L,W,.014),W.z>3&&W.x>7.45&&W.x<14.2&&R%2===0&&y(W);for(let j=0;j<6;j++){const F=W.clone().add(new lt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*_));u(W,F,.004),P(F,.194,8),P(W.clone().lerp(F,.49),.154,5),q&&n()<.71&&P(F,.099,9,q)}L=W}}}for(const[k,A,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new lt(k,so(k),A),new lt(k,so(k)+2.06,A-.04),new lt(k===16.63?1.34:k===22?1.02:1.81,0,0),I);S(new lt(27.6,.94,.94),new lt(27.6,2.78,.935),new lt(.78,0,0),1,.165),S(new lt(28.87,.86,-1.22),new lt(28.68,3.68,-1.19),new lt(1.49,0,0),1),S(new lt(33.73,.66,-2.05),new lt(34.33,3.38,-.89),new lt(0,0,1.32),1),S(new lt(11.27,.77,-5.43),new lt(11.24,2.67,-4.58),new lt(0,0,1.68),1),S(new lt(24.05,.63,1.69),new lt(24.09,2.74,2.16),new lt(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new lt(k,.68,-2.03);for(let I=0;I<13;I++)g(A,I*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new lt(k,so(16.3)+.295,-1.13);for(let I=0;I<9;I++)g(A,I*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new lt(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let I=0;I<10;I++)p(A.clone().addScaledVector(a,.236*I),.36,I>7?.12:.23,13)}const M=new lt(17.86,3.17,3.82);u(new lt(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,I=Math.cos(A),q=Math.sin(A);let _=M;for(let P=1;P<=17;P++){const G=P/17,E=M.clone().add(new lt(I*G*1.43,2.37*G-(1.1+k*.128)*G*G,q*G*1.43));u(_,E,.013*(1-G*.8));for(const L of[-1,1])g(E,A+L*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);_=E}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])p(new lt(k,so(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)p(new lt(k,so(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const J5=`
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
`,[Q5,tc]=Oa,th=`
  vec2 offsetMP=wp.xz-vec2(${p0(Tn.ox)},${p0(Tn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${p0(Tn.ax)},${p0(Tn.az)})),
               dot(offsetMP,vec2(${p0(Tn.cx)},${p0(Tn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${p0(Na.paving.along[0])} && mp.x<${p0(Oa[0].a)} &&
       mp.y>=${p0(Na.paving.across[0])} && mp.y<=${p0(Na.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Oa.map(({a:t,b:s,l:e,r:n,t:c,s:o})=>`
    if(mp.x>=${p0(t)} && mp.x<${p0(s)}) bounds=mix(vec2(${p0(e)},${p0(c)}),vec2(${p0(n)},${p0(o)}),(mp.x-${p0(t)})/${p0(s-t)});`).join("")}
    bool apron=mp.x>=${p0(nr.along[0])} && mp.x<${p0(nr.along[1])} && mp.y<${p0(nr.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${p0(_r.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${p0(tc.a)} && mp.x<${p0(tc.b)})
        right=mix(${p0(Q5.s)},right,smoothstep(${p0(tc.a)},${p0(tc.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${p0(_r.columns)}*pitch/(right-bounds.x),mp.x-${p0(Oa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function lr(t){return t.slice(1).reduce((s,[e,n],c)=>{const[o,a]=t[c];return`(${s} + ${p0(+(e-o).toFixed(4))} * westRamp(${p0(a)},${p0(n)},p.y))`},p0(t[0][0]))}const P1=Wc.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),H2=Sr.surfaces.find(t=>t.id==="north-pool-lawn-path"),eh=H2.lines[0].slice(7,17),hr=P1.slice(1).map(([t,s],e)=>{const n=t-P1[e][0],c=s-P1[e][1],o=Math.hypot(n,c);return[-c/o,n/o]}),oh=P1.map(([t,s],e)=>{const[n,c]=hr[Math.max(0,e-1)],[o,a]=hr[Math.min(e,hr.length-1)],h=H2.width/(1+n*o+c*a);return[t+h*(n+o),s+h*(c+a)]}),sh=new ls(T0.ox,T0.oz,T0.ax,T0.az),Y2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ni(t=new z0(1,1,1),s="stucco"){return fe({key:s,uniforms:{uTint:{value:t},uWalkF:{value:sh},uStains:Te.uStains},surface:Y2+`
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
}`})}const X2=`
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
`;function nh(){const{risers:t,stepAcross:s}=xo.level;return fe({key:"painted",surface:Y2+X2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${p0(ge.ax)},${p0(ge.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${p0(ge.ox)},${p0(ge.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${p0(is[0])} : (course < 1.5 ? ${p0(is[1])} : ${p0(is[2])});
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

  vec2 axis = vec2(${p0(T0.ax)},${p0(T0.az)});
  vec2 rel = wp.xz - vec2(${p0(T0.ox)},${p0(T0.oz)});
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
  float pitch = ${p0(t[1]-t[0])};
  float rise = ${p0(U0/t.length)};
  float indexStep = floor((along - ${p0(t[0])}) / pitch + .5);
  float lip = along - (${p0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${p0(t.length)}
      && across > ${p0(s[0])} && across < ${p0(s[1])}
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
}`})}const K2=`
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
    vec2 lo = vec2(${p0(xo.pebbleMat.along[0])},${p0(xo.pebbleMat.across[0])});
    vec2 hi = vec2(${p0(xo.pebbleMat.along[1])},${p0(xo.pebbleMat.across[1])});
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
      if (cell.x >= floor(${p0(xo.frame.length)}/.06)) {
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
`;function ah(t){const s=Yo.hatches.find(o=>o.id==="np-east-deck-hatch"),n=C1.ladders.flatMap(([o,a])=>[o,a]).map(o=>`vec2(${o.map(p0).join(",")})`).join(","),c=ie.degToRad(s.turn);return fe({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:C2()}},surface:K2+z2+S2+`
uniform vec4 uLaneA[${wo.segments}]; uniform vec4 uLaneB[${wo.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${wo.rectangles}]; uniform vec4 uRectB[${wo.rectangles}]; uniform vec4 uRectC[${wo.rectangles}];
uniform vec4 uMatA[${wo.mats}];
${F2}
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
  for (int i = 0; i < ${wo.segments}; i++) {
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
  for (int i = 0; i < ${wo.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${p0(T0.ox)},${p0(T0.oz)})) < 0.01;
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
    float wallX = ${lr(P1)};
    float pathX = ${lr(eh)};
    float vergeX = ${lr(oh)};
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
    kind=eva.x<${p0(Xe.ramp.end)} && eva.y>=${p0(Xe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${p0(Xe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${p0(bs.miguelInset)};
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
    float pitch = upperEva ? ${p0(Xe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${p0(bs.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${p0(bs.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${s.at.map(p0).join(",")});
      vec2 cs = vec2(${p0(Math.cos(c))},${p0(Math.sin(c))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${s.size.map(p0).join(",")});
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
  for (int i = 0; i < ${wo.mats}; i++) {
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
  ${J5}
  ${th}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function ch(t="terracotta"){const s=no.steps.map(({front:e,back:n,width:c,top:o})=>`vec4(${[e,n,c,o].map(p0).join(",")})`);return fe({key:t,surface:K2+`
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
    vec2 d = wp.xz-vec2(${no.origin.map(p0).join(",")});
    vec2 along = vec2(${no.along.map(p0).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${p0(no.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${s[0]} : (course<2.5 ? ${s[1]} : ${s[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${p0(no.tile)}+.5);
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
}`})}function rh(){return fe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${p0(T0.ox)},${p0(T0.oz)});
  vec2 axis = vec2(${p0(T0.ax)},${p0(T0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${p0(xo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${p0(xo.level.rampLength)},${p0(se-xo.level.rampAcross[0])});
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
}`})}function ih(){return fe({key:"roof",surface:`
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
}`})}function ec(t=new z0(.28,.14,.07),s="timber"){return fe({key:s,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${p0(U0+Ws)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${p0(U0+Ws)};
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
    float bottom = ${p0(U0+Ws)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Fr(t,s){return fe({key:s,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  ${s==="ironBlack"?`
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
}`})}function lh(){return fe({key:"glass",physical:!0,surface:`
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
}`})}function hh(){const t=fe({key:"awning",surface:`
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
}`});return t.side=os,t}function fr(t="leaves",s=.55){const e=fe({key:t,translucency:!0,uniforms:{uLeafRough:{value:s}},vertexBegin:`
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
}`});return e.side=os,e}function D1(t=new z0(.2,.15,.11),s="bark"){return fe({key:s,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  ${s==="bark"?`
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
  ${s==="elena-east-bark"?`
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
  ${s==="elena-fork-bark"?`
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
  ${s==="cervantes-trained-bark"?`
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
}`})}function fh(){return fe({key:"pot",surface:`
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
}`})}function t1(t=null,s=new z0(.78,.78,.74),e="ceramic"){return fe({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:s}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function dh(){return fe({key:"coping",surface:`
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
}`})}function ph(){return fe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function uh(){return fe({key:"foliagecore",surface:`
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
    vec2 g=mat2(${_0.ax},${_0.cx},${_0.az},${_0.cz})*
           (wp.xz-vec2(${_0.ox},${_0.oz}));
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
}`})}function mh(){return fe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function vh({centre:t,depths:s,steps:e}){return fe({key:"water",uniforms:{uBasin:{value:new ls(...t,...s)},uFlight:{value:e?new ls(...e.start,...e.forward):new ls},uBend:{value:new lt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function gh(){return fe({key:"pooltile",physical:!0,surface:`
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
}`})}function Bi(t=6){return fe({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function wh(){const t=fe({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=os,t}function za(t,s){return fe({key:s,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function xh(){return fe({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${p0(T0.ox)},${p0(T0.oz)});
  vec2 axis = vec2(${p0(T0.ax)},${p0(T0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${p0(Ja.find(t=>t.side>0).bays[1])}
                          : ${p0(Ja.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${p0(se+.49)} : ${p0(se+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${p0(U0+Ws+.019)}) < .002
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
}`})}function bh(){return fe({key:"soilmound",surface:`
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
}`})}function yh(t,s,e){const n=t.painted,c=t.ironBlack,o=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(c,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Qa(s(n),Array.from({length:25},(m,p)=>{const l=-5.22+p*.052,r=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,r,l],[11.36,r,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const p=-5.074+m*.079;e(o,11.51,11.55,p,p+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(o,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let p=0;p<24;p++)e(o,11.592,11.633,m-.48,m+.48,4.11+p*.066,4.161+p*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,p,l,r,d,f,i){const w=m-l/2,b=m+l/2,x=(S,M,k,A,I,q,_)=>e(S,M,k,p+(f>0?A:-I),p+(f>0?I:-A),r+q,r+_),z=i==="gate";z||x(t.glass,w,b,0,.035,0,d);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,d+.065);if(x(n,w-.09,b+.09,0,.11,d,d+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),i==="grille"){for(let S=w;S<=b;S+=.106)x(c,S,S+.016,.118,.134,0,d);for(const S of[0,.19,d*.53,d-.18,d-.025])x(c,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(c,S,S+.032,.035,.14,0,d);x(o,m-.024,m+.024,.034,.06,0,d);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:o,M,M+l/y-.003,.034,.063,.01,d)}for(const S of[w,m-.024,b-.048])x(o,S,S+.048,.06,.081,0,d);if(z){for(const S of[.01,d-.13])x(o,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<d-.06;S+=.06)x(o,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,p,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,p,l,1.58,1.55,1,"grille");for(const[m,p,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,p,l,4.19,1.56,1,"shutter");for(const[m,p]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,p,1.38,4.05,1.63,-1,"shutter");for(const[m,p,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,m,p,l-.22,l+.108,6.18,6.36),e(n,m,p,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(o,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const p=m<31;e(n,p?m-.03:32,p?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,p?m:32,p?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Qa(s(n),Array.from({length:43},(m,p)=>{const l=Math.cos(Math.PI*(1-p/42)),r=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[r,d,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,p]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,p,.947,1.08,.41,.91),e(n,m,p,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(c,31.95,32.02,-1.88,-1.21,2.95,3.006),e(c,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(c,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const p of[-1.44,-1.226])e(c,m,m+.02,p,p+.02,2.58,2.89);const h=Fr(new z0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=Z5();u.name="cast-lid";const g=s(u);for(let m=0;m<48;m++){let p=function(d,f){const i=29.99+Math.cos(d)*.192;return[i,so(i)+f,-.63+Math.sin(d)*.192]};const l=m*Math.PI/24,r=(m+1)*Math.PI/24;for(const d of[1,-1]){const f=d>0?.004:-.01,i=[0,d,0],w=g.vertex([29.99,so(29.99)+f,-.63],i,0,0),b=x=>g.vertex(p(x,f),i,.192*Math.cos(x),.192*Math.sin(x));g.tri(w,b(d>0?r:l),b(d>0?l:r))}g.quad(p(l,-.01),p(l,.004),p(r,.004),p(r,-.01))}for(const[m,p,l]of[[0,9.79,-1.06],[0,Za,1.06],[kn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=m;r<p;r+=.54){const d=Math.min(p,r+.54);e(n,r,d,l-.06,l+.06,.21,so(r)+.114),e(n,r,d,l-.049,l+.049,so(r)+.112,so(r)+.124)}for(const m of[.45,26.08]){const p=so(m);for(let l=0;l<57;l++)e(h,m-.055,m+.055,-1+l*.035,-.982+l*.035,p-.004,p+.007);for(const l of[m-.066,m+.055])e(h,l,l+.011,-1,1,p-.008,p+.008)}for(const[m,p,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=so(m)+(m<4?.075:.007);e(h,m-l/2,m+l/2,p-l*.42,p+l*.42,r-.03,r),e(h,m-l*.46,m+l*.46,p-l*.38,p+l*.38,r,r+.004);for(let d=-5;d<=5;d++){const f=m+d*l*.075;e(h,f-.004,f+.004,p-l*.34,p+l*.34,r+.004,r+.006)}}for(const[m,p]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=so(m),r=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,p-.065,p+.065,l,l+r),e(t.lanternPane,m-.11,m+.11,p-.11,p+.11,l+r-.16,l+r+.042),e(c,m-.133,m+.133,p-.133,p+.133,l+r+.04,l+r+.086),r>1){for(let d=0;d<9;d++){const f=.18-.017*d;e(c,m-f,m+f,p-f,p+f,l+r+.086+d*.02,l+r+.106+d*.02)}e(t.steel,m-.16,m+.16,p-.02,p+.086,l+2.28,l+2.39)}}}const Z2=()=>fe({key:"eva-pressed-clay",surface:w3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${p0(Xe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${p0(Xe.face.porch)};
  bool tread=face==${p0(Xe.face.tread)};
  float approach=smoothstep(${p0(Xe.blendStart)},${p0(Xe.end)},uv.x);
  float pitch=(porch||tread)?${p0(Xe.porch.pitch)}:${p0(Xe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${p0(Xe.porch.halfJoint)}:mix(${p0(Xe.clay.halfJoint)},${p0(Xe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${p0(Xe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),J2=()=>fe({key:"eva-lime",surface:`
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
}`}),Q2=()=>fe({key:"eva-earth",surface:`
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
}`});function Mh(t,s=1,e=!0){const n=new ps;n.name="W2",n.position.set(qo.ox,0,qo.oz),n.rotation.y=Math.atan2(-qo.az,qo.ax);const c=Z2(),o=J2(),a=Q2(),h=new Map;function u(M){return h.has(M)||h.set(M,new Ie),h.get(M)}function g(M,k,A,I,q,_,P){u(M).box(k,_,I,A,P,q)}function m(M,k,A,I,q,_=0,P=!1){const G=[k,...d1.filter(L=>L>k&&L<A),A];function E(L,R){return[L,so(L)+_,R+(P?ks(L):0)]}for(let L=1;L<G.length;L++){const R=G[L-1],W=G[L];u(M).quadUV(E(R,I),E(R,q),E(W,q),E(W,I),[R,I],[R,q],[W,q],[W,I])}}let p=0;for(const M of Xe.drains)m(c,p,M-Xe.drainHalfWidth,-1,1),m(t.ironBlack,M-Xe.drainHalfWidth,M+Xe.drainHalfWidth,-1,1),p=M+Xe.drainHalfWidth;m(c,p,So,-1,1,0,!0);const l=M=>{const[k,A]=O0(qo,...ft(Ts,Xe.ramp.end,-M));return[k,.5,A]};u(c).quadUV([So,so(So),ks(So)-1],[So,so(So),ks(So)+1],l(1.05),l(-1.05),[So,-1],[So,1],[So+Xe.gate-Xe.ramp.end,1.05],[So+Xe.gate-Xe.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Za,3.6],[kn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(c,M,k,1,A);for(const I of[M-.11,k])g(o,I,I+.11,1.1,A,.25,so(I)+.115)}m(c,20.78,23.61,-1.5,-1),m(c,11.45,16.3,-1.82,-1),m(c,9.9,11.45,-5.15,-1),g(o,9.79,9.9,-6,-1,.26,so(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),g(o,9.9,11.45,-5.25,-5.15,.26,.918),m(c,24.24,29.5,1,1.24),g(o,24.32,28.55,1.21,3.24,.3,.67);function r(M,k,A,I,q=2){g(o,M,k,A,I,0,so((M+k)/2)+q)}r(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])r(M,M+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),g(t.timber,6.025,6.975,3.58,3.67,.73,2.69),g(t.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),g(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),g(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),g(o,11.92,12.94,-3.52,-1.8,2.91,6.45),g(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),g(o,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){g(t.painted,M,k,-1.5,-1,0,so(M)+.29);const I=so(M)+.29;g(a,M+.066,k-.066,-1.5+.01,-1.078,I,I+.022),g(o,M,k,-1.078,-.992,I,I+.067);for(const q of[M,k-.066])g(o,q,q+.066,-1.5,-1.078,I,I+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),g(o,29.68,32,-3.51,-1.8,3.13,6.31);function d(M,k,A,I,q,_,P=Xe.face.tread){const G=u(t.terracotta),E=[[M,_,A],[M,_,I],[k,_,I],[k,_,A]],L=E.map(([W,,j])=>[W,q,j]);G.quad(L[3],L[2],L[1],L[0]);for(let W=0;W<4;W++){const j=(W+1)%4;G.quad(L[W],L[j],E[j],E[W])}const R=u(c);R.seed=P,R.quadUV([M,_,A],[M,_,I],[k,_,I],[k,_,A],[M,A],[M,I],[k,I],[k,A]),R.seed=Xe.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,Xe.face.porch),g(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),g(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const f=(M,k)=>[M,so(M)+k,ks(M)-1],i=(M,k)=>[[30.82,k,-1.8],f(30.82,M),f(32,M),[32,k,-1.8]];es(u(t.painted),i(0,.805),0,.32);const w=K5();w.name="porch-mat",es(u(w),i(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(_,P)=>[_,so(_),P],q=_=>ks(_)-1;u(c).quadUV(I(M,A),I(M,q(M)),I(k,q(k)),I(k,A),[M,A-ks(M)],[M,-1],[k,-1],[k,A-ks(k)])}function b(M,k,A,I,q,_){const P=(G,E)=>[G,so(G)+q,E];es(u(_),[P(M,I),P(M,ks(M)-1-A),P(k,ks(k)-1-A),P(k,I)],0,.25)}const x=34.18,z=(M,k)=>[M,so(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,o),es(u(a),[z(32.08,-2.27),z(32.08,ks(32.08)-1.081),z(x-.08,ks(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,o);const y=(M,k)=>[M,so(M)+.24,ks(M)-1-k];es(u(o),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,So,0,-1.96,.17,o),r(34.18,So,-2.32,-1.91,2.27);const S=So-32.94;u(o).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(c,29.5,So,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),g(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Qa(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,I=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,I,.98],[A,I,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])g(o,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])g(o,M,k,1.006,1.262,2.61,2.716);g(o,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),g(o,28.65,29.84,1.04,3.42,3.01,6.26),g(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),g(t.painted,28.65,29.84,.93,1.96,.45,.71),g(t.painted,28.65,29.84,1.22,1.96,.71,.87),g(o,28.42,28.65,1.04,3.43,.42,6.26),g(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),g(o,32.04,32.94,.46,3.42,2.7,6.26),g(t.terracotta,32.04,32.94,.43,.66,.4,.57),g(o,31.91,32.04,.46,1.02,.31,6.26),g(o,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),yh(t,u,g),e&&O2(u,t,s);for(const[M,k]of h){const A=new _e(k.build(),M);A.name=M===c?"W2-clay":M===o?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(I=>t[I]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function zh(t,s){const e=new ps;e.name="W2-planting",e.position.set(qo.ox,0,qo.oz),e.rotation.y=Math.atan2(-qo.az,qo.ax);const n=new Map;O2(a=>(n.has(a)||n.set(a,new Ie),n.get(a)),t,s);const c=new Set(Object.values(t)),o=Array.from(n,([a,h])=>{const u=new _e(h.build(),a);return u.name="W2-"+(Object.keys(t).find(g=>t[g]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of o)a.geometry.dispose(),c.has(a.material)||a.material.dispose()},e}function dr(t,s,e,n,c,o=c*.86){const[a,h]=ft(s,e,n);return{id:t,x:a,z:h,angle:Math.atan2(s.az,s.ax),along:c,across:o}}const{along:oc,across:sc}=xo.pebbleMat,tl={id:"B0",lanes:Ls,rectangles:cs,mats:[dr("walkway",T0,(oc[0]+oc[1])/2,(sc[0]+sc[1])/2,(oc[1]-oc[0])/2,(sc[1]-sc[0])/2),dr("inner",uo,4.85,0,.76),dr("miguel",Mo,4.9,0,.8)]};function pr(t){return{value:new ls(t.ox,t.oz,t.ax,t.az)}}function Sh(t){const s=v5(t);return{...s.uniforms,uElenaGrid:s.segment("B0","elena-north",0),uCervantesRise:s.segment("B0","cervantes",2),uEva:pr(Ts),uSouth:pr(Ao),uGateway:pr(_0),uDeck:{value:new ls(Re.x0,Re.x1,Re.z0,Re.z1)}}}function oa(t,s){const e=t.map(c=>c[0]),n=t.map(c=>c[1]);return{x0:Math.min(...e)-s,x1:Math.max(...e)+s,z0:Math.min(...n)-s,z1:Math.max(...n)+s}}function el(t){return oa(t.flatMap(({x0:s,x1:e,z0:n,z1:c})=>[[s,n],[e,c]]),0)}const En={cervantes:ni(0),west:He(2,0),eva:sn(0),east:sn(So),south:yn(0,0),alberto:He(Fa,0)},aa=[{id:"B0",bounds:p1,joins:["cervantes","east","south","alberto"],surface:tl},{id:"E1",bounds:oa([En.alberto,He(Ua,0)],6),joins:["alberto"]},{id:"W1",bounds:oa([En.west,En.cervantes,He(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:oa([na(-2,-2),na(-2,10.5),na(53,-2),na(53,10.5),En.west,En.eva],3),joins:["west","eva"]},{id:"W2",bounds:oa([En.eva,En.east],4),joins:["eva","east"]},{id:"MP2",bounds:oa(Oa.flatMap(({a:t,b:s,l:e,r:n,t:c,s:o})=>[yn(t,e),yn(t,c),yn(s,n),yn(s,o)]),4),joins:["south"]}],m1=el(aa.map(t=>t.bounds)),kh={x0:-245,x1:-75,z0:-35,z1:135},ol=el([kh,H3,oa([[m1.x0,m1.z0],[m1.x1,m1.z1]],12)]),Ph=aa.flatMap(t=>t.surface?[t.surface]:[]);function Ah(t,s,e){const n=[{id:"W1",build:()=>D5(s,e)},{id:"W2",build:()=>zh(s,e)}],c=new Set(aa.map(a=>a.id));if(c.size!==aa.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(En)){const g=aa.filter(m=>m.joins.includes(a));if(g.length!==2||g.some(({bounds:m})=>h<m.x0||h>m.x1||u<m.z0||u>m.z1))throw Error("Unpaired or uncovered join "+a)}const o=n.map(({id:a,build:h})=>{if(!c.delete(a))throw Error("Unknown or duplicate garden "+a);const u=aa.find(l=>l.id===a).bounds;let g;function m(){g==null||g.userData.dispose(),g=void 0}function p(l,r,d){const f=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-r,r-u.z1));if(!g&&f<=26)g=h(),t.add(g),g.updateWorldMatrix(!0,!0);else if(g&&f>(d?26:32))m();else return!1;return!0}return{update:p,release:m}});return{update(a,h,u=!1){let g=!1;for(const m of o)m.update(a,h,u)&&(g=!0);return g},dispose(){for(const a of o)a.release()}}}function Eh(){const t=bi.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const s=`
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
float BASE_SHADOW_LOOKUP(`;bi.shadowmap_pars_fragment=t.replace("float getShadow(",s)}function Vi(t,s,e,n){const c=n??m1,o=n??ol,a=new lt((c.x0+c.x1)/2,2,(c.z0+c.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(s,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const g=u.matrixWorldInverse.copy(u.matrixWorld).invert(),m=n?[n]:aa.map(A=>A.bounds);let p=1/0,l=-1/0,r=1/0,d=-1/0;const f=new lt;for(const A of m)for(const I of[A.x0-3,A.x1+3])for(const q of[A.z0-3,A.z1+3])for(const _ of[n?-4:-.5,8])f.set(I,_,q).applyMatrix4(g),p=Math.min(p,f.x),l=Math.max(l,f.x),r=Math.min(r,f.y),d=Math.max(d,f.y);let i=1/0,w=-1/0;for(const A of[o.x0,o.x1])for(const I of[o.z0,o.z1])for(const q of[n?-4:-1,14])f.set(A,q,I).applyMatrix4(g),i=Math.min(i,-f.z),w=Math.max(w,-f.z);u.left=p,u.right=l,u.bottom=r,u.top=d,u.near=Math.max(.5,i-5),u.far=w+5,u.updateProjectionMatrix();const b=l-p,x=d-r,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,Te.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const $i="villacana-pilot-settings-v2";class Ui{constructor(s={}){j0(this,"value");j0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem($i)??"{}")}catch{}this.value={...Gi,...e,...s},this.value.quality in Gn||(this.value.quality=Gi.quality)}set(s,e){if(this.value[s]!==e){this.value[s]=e;try{localStorage.setItem($i,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,s)}}on(s){this.listeners.push(s)}static defaultQuality(s){return s?"performance":"balanced"}}async function Ih(){const{scene:t}=await new Rl().loadAsync(e3("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Dn.x,Dn.soil-.012,Dn.z),t.rotation.y=Dn.turn*Math.PI/180,t.traverse(s=>{var c;if(!(s instanceof _e))return;const e=s.material,n=e.name==="banana-leaf";s.material=fe({key:e.name,params:{side:os,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),s.castShadow=s.receiveShadow=!0,(c=e.normalMap)==null||c.dispose(),s.material.addEventListener("dispose",()=>{var o;return(o=e.emissiveMap)==null?void 0:o.dispose()}),e.dispose()}),t}const $c=Wc.terraces.find(t=>t.id==="north-pool-north-patios"),B1=Wc.terraces.find(t=>t.id==="north-pool-west-terrace"),Ho=B1.rise,Oi=B1.outline,nc=B1.planting,e1=$c.rise,Th=$c.planting;function sl({outline:t,openings:s,rise:e,edges:n}){return n.map(({kind:c},o)=>{const a=t[o],h=t[(o+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),g=(h[0]-a[0])/u,m=(h[1]-a[1])/u,p=(d,f=0)=>[a[0]+g*d+m*f,a[1]+m*d-g*f],l=s.find(d=>d.edge===o),r=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:c,point:p,dx:g,dz:m,len:u,solid:r,cut:l,rise:e}})}const nl=sl($c),dn=sl(B1);function qh(t,s){const e=[],{thickness:n,coping:c}=B1.face;for(const{point:o,kind:a,dx:h,dz:u,len:g,cut:m,rise:p}of dn){const l=(q,_,P,G,E,L,R)=>{const[W,j]=o((_+P)/2,(G+E)/2);q.obox(W,j,h,u,P-_,E-G,L,R)};if(!m){if(e.push(o(0)),a==="house")continue;l(t.stucco,-.04,g+.04,0,n,-.06,p-.005),a==="face"&&l(t.painted,-.04,g+.04,-c.overhang,n,p-.005,p+c.height);continue}const{stair:r,width:d}=m,f=p/r.risers,i=(r.risers-1)*r.tread;e.push(o(0),o(0,i),o(d,i),o(d));for(const q of[-n,d])l(t.stucco,q,q+n,0,i,-.06,p-.005),l(t.painted,q,q+n,0,i,p-.005,p+c.height);const w=(q,_,P)=>{const[G,E]=o(q,_);return[G,P,E]};for(let q=0;q<r.risers;q++){const _=q*r.tread,P=q*f,G=q===r.risers-1;l(t.terra,0,d,_,G?_+.04:i,P,P+f-(G?.004:0));const E=Math.round(d/(f*.8));s.quadUV(w(0,_-.002,P),w(d,_-.002,P),w(d,_-.002,P+f),w(0,_-.002,P+f),[0,0],[E,0],[E,1],[0,1])}const b=d-.08,x=.12,z=i+.35,y=q=>f+.9+(p-f)*(q-x)/(z-x);for(const q of[x,i/2,z]){const _=f*Math.min(r.risers,1+Math.floor(q/r.tread));l(t.ironB,b-.02,b+.02,q-.02,q+.02,_-.004,y(q)),l(t.ironB,b-.049,b+.049,q-.05,q+.05,_-.003,_+.012),l(t.ironB,b-.031,b+.031,q-.031,q+.031,_+.011,_+.037),l(t.ironB,b-.025,b+.025,q-.025,q+.025,y(q)-.067,y(q)-.036)}const S=t.ironB,M=.0225,k=q=>[w(b-M,q,y(q)-M),w(b+M,q,y(q)-M),w(b+M,q,y(q)+M),w(b-M,q,y(q)+M)],A=k(x-M),I=k(z+M);S.quad(...A),S.quad(I[3],I[2],I[1],I[0]);for(let q=0;q<4;q++){const _=(q+1)%4;S.quad(A[q],I[q],I[_],A[_])}}s.horizontal(e,Ho),Nh(t,Ho,s)}const js=.45,al=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],v1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},ca=([t,s])=>ft(_0,t,s),W1=al.map(t=>t.map(ca)),[_h,Gh]=al;function cl(t,s,e,n){const c=s[0]-t[0],o=s[1]-t[1],a=Math.hypot(c,o);return{line:(u,g=0)=>Array.from({length:13},(m,p)=>{const l=p/12,r=(2-u)*e+n*4*l*(1-l)-g;return ca([t[0]+c*l-o*r/a,t[1]+o*l+c*r/a])})}}const kc=cl([-3.86,2.6],[-4.78,3.27],.32,.048),Pc=cl([-5.12,9.67],[-5.05,10.52],.3,.013),Zn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(ca),...kc.line(2),..._h.map(ca),...Pc.line(2),...Gh.map(ca),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(ca)];function Dh(t,s){return t<-177||t>-160||s<21||s>37?!1:fo(t,s,Zn)||W1.some(e=>Ms(t,s,e)<.47)||Wh.some(e=>fo(t,s,e)||Ms(t,s,e)<.2)}const Wh=[kc,Pc].map(t=>{const s=[...t.line(0),...t.line(2).reverse()];return[...s,s[0]]});function Lh(t,s){const e=t.slice(1).map(([o,a],h)=>Math.atan2(a-t[h][1],o-t[h][0])),n=[],c=(o,a,h=s)=>{n.push([t[o][0]+h*Math.cos(a),t[o][1]+h*Math.sin(a)])};for(const o of[1,-1]){const a=o===1?0:t.length-1,h=e[o===1?0:e.length-1];for(let u=0;u<=16;u++)c(a,h+o*Math.PI/2+Math.PI*(1-u/16));for(let u=a+o;u>0&&u<t.length-1;u+=o){const g=e[u-1],m=e[u];c(u,(g+m)/2+o*Math.PI/2,s/Math.cos((m-g)/2))}}return n}const jh=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],rl=jh.map(ca);function Rh(t,s){const e=([m,p],l)=>[m,l,p],n=t.painted.seed,c=s.seed;t.painted.seed=s.seed=3170,s.horizontal(Zn,js),s.horizontal(rl,.009);const o=(m,p)=>{t.painted.quad(e(p,-.02),e(p,js),e(m,js),e(m,-.02))},a=kc.line(2),h=Pc.line(2),[u,g]=W1;o(Zn[0],Zn[1]),o(Zn[1],Zn[2]),o(Zn[2],a[0]),o(a[a.length-1],u[0]),o(u[u.length-1],h[0]),o(h[h.length-1],g[0]);for(const m of W1){const p=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=p.map(([r])=>Lh(m,r));for(let r=1;r<l.length;r++){const d=l[r-1],f=l[r],i=p[r-1][1],w=p[r][1];for(let b=0;b<d.length;b++){const x=(b+1)%d.length;t.painted.quad(e(d[b],i),e(d[x],i),e(f[x],w),e(f[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const m of[kc,Pc])for(let p=0;p<3;p++){const l=js*(p+1)/3,r=m.line(p),d=m.line(p,.014),f=m.line(p+1,.014);p<2&&s.horizontal([...r,...f.slice().reverse()],l),t.painted.seed=3171;for(let i=1;i<r.length;i++){const w=d[i],b=d[i-1],x=r[i],z=r[i-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),s.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),s.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,p<2)for(const i of[0,r.length-1]){const[w,b]=i===0?[r[i],f[i]]:[f[i],r[i]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,s.seed=c}function Fh(t){const s=new Ie,e=[],{thickness:n,coping:c}=$c.face,o=e1;for(const{kind:a,point:h,dx:u,dz:g,solid:m,cut:p}of nl){const l=(x,z,y,S,M,k,A)=>{const[I,q]=h((z+y)/2,(S+M)/2);x.obox(I,q,u,g,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of m){const y=x===0?x-.02:x,S=p&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,o-.005),a==="face"&&l(t.painted,y,S,-c.overhang,n,o-.005,o+c.height)}if(!p)continue;const{at:r,width:d,stair:f}=p,i=r+d,w=f.tread,b=o/f.risers;e.push(h(r),h(r,w),h(i,w),h(i)),l(t.stucco,r,i,0,w,-.06,b-.004),l(t.stucco,r,i,w,w+.04,b-.006,o-.004),s.horizontal([h(r),h(r,w),h(i,w),h(i)],b);for(const x of[0,w]){const z=x===0?b:o;l(t.painted,r,i,x-.004,x+.052,z-.018,z+.006)}for(const x of[r-n,i])l(t.stucco,x,x+n,n-.002,w,-.06,o-.005),l(t.painted,x,x+n,n,w,o-.005,o+c.height)}return s.horizontal(e,o),qh(t,s),Rh(t,s),s}const il=[0,.2,.7,.7],ll=[.86,.2,1,.9],hl=[0,0,.7,.7];function ur(t,s,e){const{at:n,turn:c=0}=Yo.furniture.find(r=>r.id===t),o=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=c*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[g,m,p,l]=s;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${g},${m}),vec2(${p/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([r,d])=>`contact*=footprint(q-vec2(${r},${d}),vec2(${o}),.015,.455);`).join(`
`)}
    }
  }`}function mr(t,s){const{at:e,turn:n=0}=Yo.furniture.find(h=>h.id===t),c=n*Math.PI/180,o=Math.cos(c),a=Math.sin(c);return`{
    vec2 q=mat2(${o},${a},${-a},${o})*(wp.xz-vec2(${e.join(",")}));
    ${s}
  }`}function Ch(){const{table:t,shade:s,grey:e,fire:n}=v1;return fe({key:"north-patio-stone",surface:S2+`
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
      vec2 g=mat2(${_0.ax},${_0.cx},${_0.az},${_0.cz})*
             (wp.xz-vec2(${_0.ox},${_0.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${W1.map(c=>c.slice(1).map((o,a)=>`{
        vec2 a=vec2(${c[a].join(",")}), d=vec2(${o.join(",")})-a;
        vec2 q=wp.xz-a;
        toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-.27);
      }`).join(`
`)).join(`
`)}
      s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    }
  } else s.albedo = brokenStone(stone, stonePixel, s.rough, s.height);
  // Project the chair feet in the same GATE frame as the furniture.
  if(wn.y>.99 && abs(wp.y-${js.toFixed(3)})<.001 && wp.z>20.) {
    vec2 g = mat2(${_0.ax},${_0.cx},${_0.az},${_0.cz})*
             (wp.xz-vec2(${_0.ox},${_0.oz}));
    float contact=footprint(g-vec2(${t.join(",")}),vec2(.375,.84),.023,.755);
    vec2 seat=abs(g-vec2(${t.join(",")}))-vec2(.73,0.);
    contact*=footprint(seat,vec2(.2,.23),.0125,.45);
    contact*=footprint(seat-vec2(0.,.60),vec2(.2,.23),.0125,.45);
    float mast=min(length(max(abs(g-vec2(${s.join(",")}))-.215,vec2(0.))),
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
  if(wn.y>.99 && abs(wp.y-${e1.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${mr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${mr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${mr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Ho.toFixed(3)})<.001) {
    float contact=1.;
    ${ur("nw-terrace-table",il,[[0,-.42]])}
    ${ur("nw-terrace-dining",ll,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${ur("nw-terrace-bistro",hl,[[-.62,0],[.62,0]])}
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
}`})}function Nh(t,s,e){const n=t.painted;function c(d){const{at:f,turn:i=0}=Yo.furniture.find(M=>M.id===d),w=i*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,I,q,_){const P=f[0]+b*M+x*k,G=f[1]-x*M+b*k;if(n.obox(P,G,b,-x,A,I,s+q,s+_),q>0){const E=(L,R)=>[P+(L*b*A+R*x*I)/2,s+q,G+(R*b*I-L*x*A)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function y(M,k,A,I){for(const P of[-1,1]){for(const G of[-1,1])z(M+P*(A/2-.048),k+G*(I/2-.048),.041,.041,0,.728);z(M,k+P*(I/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,I-.112,.667,.725)}const q=8,_=(A-.06)/q;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,I,.725,.755),z(M,k+P*(I/2-.015),A-.06,.03,.725,.755);for(let P=0;P<q;P++)z(M+(P-3.5)*_,k,_-.004,I-.06,.726,.754)}function S(M,k,A,I=!1){const q=(_,P,G,E,L,R)=>I?z(M+P*A,k+_,E,G,L,R):z(M+_,k+P*A,G,E,L,R);for(const _ of[-1,1])q(_*.205,-.2,.03,.03,0,.42),q(_*.205,.2,.03,.03,0,.865);q(0,0,.46,.46,.42,.455);for(let _=0;_<5;_++){const P=.485+_*.08;q(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const o=c("nw-terrace-table");o.table(...il),o.chair(0,-.42,-1);const[a,h]=Yo.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,s,s+.075),n.obox(a,h,1,0,.042,.042,s+.075,s+2.54),n.obox(a,h,1,0,.076,.076,s+2.51,s+2.56);const u=(d,f,i)=>{const w=d*Math.PI/8;return[a+i*Math.cos(w),s+f,h+i*Math.sin(w)]},g=d=>u(d,d%2?1.17:1.08,d%2?.117:.169),m=d=>u(d,2.2,d%2?.054:.08),p=d=>u(d,2.52,.032);for(let d=0;d<16;d++)e.quad(g(d),g(d+1),u(d+1,1.26,.02),u(d,1.26,.02)),e.quad(g(d),m(d),m(d+1),g(d+1)),e.quad(m(d),p(d),p(d+1),m(d+1));const l=c("nw-terrace-dining");l.table(...ll);for(const d of[-1,1])for(const f of[-.25,.25])l.chair(.86+f,.2+d*.75,d);const r=c("nw-terrace-bistro");r.table(...hl);for(const d of[-1,1])r.chair(.62*d,0,d,!0)}const g1=29.04,Ac=[1.3,2.2,4.7,5.6,6.5,7.4];function fl(t){const s=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(To.gateway.opening[1]-.022),c=Math.cos(s),o=-t*Math.sin(s);return{a:e-.75*c,c:n-.75*o,da:c,dc:o}}function Bh(t,s){if(t<-3.6&&Math.hypot(t+3.6,s-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||s<-1.56||s>1.57)return!1;const e=(n,c,o,a)=>{const h=Math.max(n-t,0,t-c),u=Math.max(o-s,0,s-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c,da:o,dc:a}=fl(s<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*o+(s-c)*a));return Math.hypot(t-n-h*o,s-c-h*a)<.216}if(s<0)return e(.13,8.75,-1.33,-1.125);for(const n of Ac)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function Vh(t,s){const e=Math.abs(s);if(t<-.56||t>.25||e<se-.326||e>se+.53)return!1;const n=(o,a,h,u)=>{const g=Math.max(o-t,0,t-a),m=Math.max(h-e,0,e-u);return g*g+m*m<.2*.2},c=se+.3;return s<0?n(-.33,.048,se-.126,c+.028)||n(-.36,-.28,se-.05,c):n(-.317,.043,se-.123,c+.026)||n(-.329,-.317,1.622,c+.026)||n(-.332,.036,se-.097,c+.022)||n(-.344,-.332,1.622,c+.022)}const ha=We(To.lane.to,[To.lane.to[0]-To.lane.from[0],To.lane.to[1]-To.lane.from[1]]),dl=.0101,$s=.742,$h=(t,s)=>ft(ha,-t+dl*s,s);function Uh(t,s){if(Math.abs(t-ha.ox)>2.1||Math.abs(s-ha.oz)>2.1)return!1;const[e,n]=O0(ha,t,s),c=-e+dl*n;return Math.abs(n)>=1.43||Math.abs(c)>=1.43?!1:c<-.705||c>.705&&Math.abs(n)>.705}function Oh(t){const c=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],o=m=>{const p=m+.175,l=-.544+m,r=[ft(_0,l,1.775-p)];for(let d=0;d<=40;d++){const f=d*Math.PI/40;r.push(ft(_0,-3.6-p*Math.sin(f),1.775-p*Math.cos(f)))}return r.push(ft(_0,l,1.775+p)),r},a=t.painted,h=a.seed;a.seed=3170;const u=c.map(([m])=>o(m));a.horizontal(u[0],c[0][1],!1);const g=(m,p)=>{const[l,r]=u[m][p];return[l,c[m][1],r]};for(let m=0;m<u[0].length;m++){const p=(m+1)%u[0].length;for(let l=1;l<c.length;l++)a.quad(g(l-1,m),g(l-1,p),g(l,p),g(l,m))}a.seed=h,t.coir.horizontal(u[u.length-1],c[c.length-1][1])}function Hh(t){const s=(e,n,c,o)=>{const a=o.map(([h,u])=>$h(h,n*u));n<0&&a.reverse(),e.horizontal(a,c);for(let h=0;h<a.length;h++){const[u,g]=a[h],[m,p]=a[(h+1)%a.length];e.quad([u,-.012,g],[m,-.012,p],[m,c,p],[u,c,g])}};for(const e of[1,-1]){const n=e>0,c=n?5.91:1.67,o=n?7.34:1.81,a=$s,h=.886,u=h-.006,g=t.painted.seed;t.painted.seed=n?2800:2197,s(t.painted,e,n?.5:.208,[[a,a],[c,a],[c,h],[h,h],[h,o],[a,o]]),t.painted.seed=g,n?s(t.coir,e,.385,[[u,u],[c,u],[c,2.09],[1.93,2.09],[1.93,o],[u,o]]):s(t.coir,e,.138,[[u,u],[c,u],[c,o],[u,o]])}}function Yh(t){const[,s,e]=Ls.find(h=>h.id==="cervantes").pts,n=We(s,[e[0]-s[0],e[1]-s[1]]),c=(h,u,g,m,p,l,r)=>{const[d,f,i,w]=$e(n,u,g,-p,-m),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(i,l),b(i,r),b(w,r)),h.quad(b(f,l),b(d,l),b(d,r),b(f,r)),h.horizontal([d,f,i,w],r)};c(t.stucco,.9,6,1.9,2.16,-.02,1.85),c(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Co(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Co(t.painted,n,1.85,.91,5.99,-2.19,-2.16),c(t.painted,.9,6,1.93,2.13,1.91,1.97),c(t.painted,1.8,5.1,.75,.87,0,.2);const[o,a]=ft(n,3.45,-1.385);t.coir.obox(o,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Xh(t){const s=new Ie,e=(o,a,h,u,g,m)=>{const[p,l]=ft(ha,-(o+a)/2,(h+u)/2);s.obox(p,l,ha.ax,ha.az,a-o,u-h,g,m)};s.seed=-1,e(.768,1.205,-$s,$s,-.006,.0015),s.seed=0,e(.9,1.06,-$s,$s,.0015,.003),s.seed=1,e(.9,.914,-$s,$s,.003,.006),e(1.046,1.06,-$s,$s,.003,.006);for(let o=0;o<=49;o++){const a=(o-24.5)*.03;e(.914,1.046,Math.max(-$s,a-.008),Math.min($s,a+.008),.003,.006)}const n=fe({key:"elena-corner-drain",surface:`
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
}`}),c=new _e(s.build(),n);c.name="elena-corner-drain",c.receiveShadow=!0,t.add(c)}function Co(t,s,e,n,c,o,a){t.horizontal($e(s,n,c,o,a),e,!1)}function Kh(t){const{from:s,to:e}=To.lane,n=We(s,[e[0]-s[0],e[1]-s[1]]),c=(z,y,S,M,k,A,I)=>{const[q,_]=ft(n,(y+S)/2,(M+k)/2);z.obox(q,_,n.ax,n.az,S-y,k-M,A,I)},o=(z,y,S,[M,k,A,I],[q,_,P,G])=>{c(z,M,k,A,I,y,S),M<q&&Co(z,n,y,M,q,A,I),_<k&&Co(z,n,y,_,k,A,I),A<P&&Co(z,n,y,q,_,A,P),G<I&&Co(z,n,y,q,_,G,I)};c(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),o(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=To.gardenWindow,g=-1.5-u/2,m=-1.5+u/2,p=a+h;c(t.timberDark,19.675,19.715,g,m,a,p);for(let z=0;z<24;z++){const y=a+z*h/24;c(t.timberDark,19.713,19.73,g+.025,m-.025,y,y+h/24-.007),z>0&&Co(t.timberDark,n,y,19.715,19.73,g+.025,m-.025)}c(t.painted,19.66,19.84,g-.045,m+.045,a-.075,a-.021),Co(t.painted,n,a-.075,19.68,19.84,g-.045,m+.045),o(t.terra,a-.021,a+.005,[19.66,19.855,g-.053,m+.053],[19.66,19.84,g-.045,m+.045]);for(let z=0;z<=6;z++){const y=g+.02+z*(u-.04)/6;c(t.ironG,19.782,19.802,y-.009,y+.009,a,p)}for(const z of[a+.05,p-.055]){c(t.ironG,19.798,19.822,g,m,z,z+.023);for(const y of[g+.02,m-.02])c(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=ft(n,18.55,1.16),r=ft(n,19.55,.819),d=r[0]-l[0],f=r[1]-l[1],i=Math.hypot(d,f);t.painted.obox((l[0]+r[0])/2,(l[1]+r[1])/2,d/i,f/i,i,.119,0,.202),c(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(E,L,R)=>{const[W,j]=ft(n,19.952+E,L);return[W,R,j]},k=(E,L,R,W,j,F)=>{c(S,19.952+E,19.952+L,R,W,j,F),Co(S,n,j,19.952+E,19.952+L,R,W)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(E,L,R)=>{for(let W=0;W<L.length;W++){const j=(W+1)%L.length;E.quad(L[W],L[j],R[j],R[W])}},I=new Sn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([E,L])=>new lt(0,L,E))),q=E=>{const L=I.getPoint(E),R=I.getTangent(E),W=(j,F)=>M(j,L.z-F*R.y,L.y+F*R.z);return[W(-.006,-.005),W(.006,-.005),W(.006,.005),W(-.006,.005)]};let _=q(0);S.quad(_[3],_[2],_[1],_[0]);for(let E=1;E<=54;E++){const L=q(E/54);A(S,_,L),_=L}S.quad(_[0],_[1],_[2],_[3]);const P=(E,L,R=0,W=.954)=>[M(R+E,W+E,L),M(R+E,W-E,L),M(R-E,W-E,L),M(R-E,W+E,L)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const E of[-1,1])for(const L of[-1,1])A(S,P(.007,2.069,.062*E,.954+.062*L),P(.007,2.305,.106*E,.954+.106*L));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const G=E=>{const L=([W,j])=>Array.from({length:10},(F,C)=>{const Q=C*Math.PI/5;return M(W*Math.cos(Q),.954-W*Math.sin(Q),j)});let R=L(E[0]);for(const W of E.slice(1)){const j=L(W);A(S,R,j),R=j}S.horizontal(R.map(([W,,j])=>[W,j]),R[0][1])};G([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),G([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+r[0])/2+.15*n.cx,(l[1]+r[1])/2+.15*n.cz,d/i,f/i,i,.18,0,.174),c(t.coir,19.51,19.994,.864,1.34,0,.175),c(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),o(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=g1,b=(z,y,S,M,k,A,I)=>c(z,w+y,w+S,M,k,A,I);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Co(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Co(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Co(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Co(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),o(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Co(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Co(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Co(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),o(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Co(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Co(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=ft(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(I,q)=>{const _=S?20:1,P=(G,E)=>{const L=Math.PI*(4*G/_+E/2+.25);return x(y+.013*Math.cos(L),1.608+.013*Math.sin(L),I+(q-I)*G/_)};for(let G=0;G<_;G++)for(let E=0;E<4;E++)t.ironG.quad(P(G,E),P(G+1,E),P(G+1,E+1),P(G,E+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal($e(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(I,q,_)=>{const P=Math.PI*I/8;return x(y+(.045+q)*Math.cos(P),_,1.59+(.069+q)*Math.sin(P))};for(let I=0;I<16;I++){for(const q of[1.598,1.618]){const _=q===1.618?I:I+1,P=2*I+1-_;t.ironG.quad(A(_,.008,q),A(P,.008,q),A(P,-.008,q),A(_,-.008,q))}for(const q of[-.008,.008]){const _=q<0?I:I+1,P=2*I+1-_;t.ironG.quad(A(_,q,1.618),A(P,q,1.618),A(P,q,1.598),A(_,q,1.598))}}}Oh(t),Hh(t),Yh(t),c(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),c(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),c(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),c(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),c(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),c(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Zh(t,s){const e=new Ie,n=(a,h,u,g,m,p)=>{const[l,r]=ft(s,g1+a,(u+g)/2);e.obox(l,r,s.ax,s.az,h,g-u,m,p)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=g1+a;h>1.404&&Co(e,s,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const g=1.4595+.486*h+.0287*u,m=(l,r,d)=>{const[f,i]=ft(s,g1+a+l*.174,1.859+r);return[f,g+d,i]},p=(l,r,d,f)=>e.quad(m(1,l,r),m(-1,l,r),m(-1,d,f),m(1,d,f));p(0,0,0,.005),p(0,.005,.0025,.0075),p(.0025,.0075,.041,.025),p(.041,.0175,0,0)}}const c=fe({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${s.ax},${s.az});
  vec2 p = wp.xz - vec2(${s.ox},${s.oz});
  float u = dot(p,lane) - ${g1};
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
}`}),o=new _e(e.build(),c);o.name="elena-grille-shutter",o.castShadow=o.receiveShadow=!0,t.add(o)}function Jh(t,s){const{from:e,to:n}=To.lane,c=We(e,[n[0]-e[0],n[1]-e[1]]);Zh(t,c),Xh(t);const o=(y,S,M)=>{const[k,A]=ft(c,y,S);return new lt(k,M,A)},a=Kt(2461),h=new Ie,u=[],g=[],m=new lt(0,1,0),p=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),I=new lt(-c.cx,0,-c.cz).cross(A).normalize(),q=A.clone().cross(I),_=(E,L,R)=>{const W=R*Math.PI/3;return E.clone().addScaledVector(I,L*Math.cos(W)).addScaledVector(q,L*Math.sin(W)).toArray()},P=y.clone().addScaledVector(A,-M*.55),G=S.clone().addScaledVector(A,k*.55);for(let E=0;E<6;E++)h.quad(_(P,M,E),_(P,M,E+1),_(G,k,E+1),_(G,k,E))},l=(y,S,M=!1)=>{p(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),I=k*2.4+a()*.5,q=new lt(Math.cos(I),a()-(M?.87:.53),Math.sin(I)).normalize(),_=new on().setFromUnitVectors(m,q);_.multiply(new on().setFromAxisAngle(m,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new go().compose(A,_,new lt(P,P,P))),g.push((M?new z0(.046,.064,.031):new z0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},r=(y,S,M)=>{const k=new Sn(y),A=6*(y.length-1),I=k.getPoints(A),q=new lt(-c.cx,0,-c.cz),_=I.map((P,G)=>{const E=k.getTangent(G/A),L=q.clone().cross(E).normalize(),R=E.clone().cross(L),W=ie.lerp(S,M,G/A)*(1+.06*Math.cos(1.2*G));return Array.from({length:10},(j,F)=>{const C=F*Math.PI/5+.016*G,Q=W*(1+.09*Math.cos(3*C+.13*G));return P.clone().addScaledVector(L,Q*Math.cos(C)).addScaledVector(R,Q*Math.sin(C)).toArray()})});for(let P=1;P<_.length;P++){const G=_[P-1],E=_[P];for(let L=0;L<10;L++)h.quad(G[L],G[(L+1)%10],E[(L+1)%10],E[L])}for(const P of[0,A]){const G=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),E=h.vertex(I[P].toArray(),G,0,0),L=_[P].map(R=>h.vertex(R,G,R[0],R[2]));for(let R=0;R<10;R++){const W=(R+1)%10;h.tri(E,L[P?R:W],L[P?W:R])}}return I},d=o(28.264,1.861,.961),f=r([o(28.205,1.83,-.012),o(28.173,1.865,.445),o(28.249,1.84,.755),d,o(28.398,1.84,1.176),o(28.47,1.79,1.36),o(28.46,1.81,1.58),o(28.41,1.84,1.74),o(28.34,1.87,1.88)],.064,.026),i=[r([d,o(28.168,1.86,1.034),o(28.13,1.87,1.163),o(27.96,1.85,1.22),o(27.648,1.82,1.407)],.044,.019),r([f[24],o(28.413,1.78,1.239),o(28.352,1.73,1.368)],.022,.006),r([f[48],o(28.23,1.86,1.93),o(28.028,1.85,2.04),o(27.94,1.82,2.18),o(27.71,1.81,2.42)],.029,.012),r([f[43],o(28.43,1.78,1.96),o(28.39,1.76,2.11),o(28.32,1.79,2.32)],.019,.005),r([f[17],o(28.253,1.78,1.04),o(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=O0(c,M.x,M.z);l(y,o(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of i)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new lt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new lt(c.cx,0,c.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=o(S,M,.15),A=o(S,M,.35+a()*.09);p(k,A,.016,.011);for(let I=0;I<11;I++){const q=I*2.4+a()*.3,_=o(S+.105*Math.cos(q),M+.15*Math.sin(q),.43+a()*.21);l(k.clone().lerp(A,.35+.065*I),_)}}for(const y of[f[13],f[16],f[36],f[47],i[0][16],i[0][21],i[0][24],i[1][12],i[2][14],i[2][22],i[3][14],i[4][10]])for(const S of[-.085,.093])w(y,new lt(.17*(a()-.5),.24*a()-.113,S));const b=new Ro;b.setAttribute("position",new Ke([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Ke([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Qr(b,s.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,g[S])});const z=new _e(h.build(),D1(new z0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const Qh=new Set(Rn.map(t=>t.id)),tf=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),he=(t,s,e)=>[t,s,e],me=(t,s,e)=>new lt(t,s,e);function ef(){const t=fe({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Rs(t){const s=[];for(const e of t){const n=s[s.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&s.push([e[0],e[1]])}for(;s.length>1;){const e=s[0],n=s[s.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)s.pop();else break}return s}function Bs(t,s){return hs(t)>0===s?t:[...t].reverse()}function of(t){if(t.length<3||t.length>10)return!1;let s=0;for(let e=0;e<t.length;e++){const n=t[e],c=t[(e+1)%t.length],o=t[(e+2)%t.length],a=(c[0]-n[0])*(o[1]-c[1])-(c[1]-n[1])*(o[0]-c[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(s===0)s=h;else if(s!==h)return!1}return s!==0}function Xs(t){let s=1/0;for(const[e,n]of t)s=Math.min(s,zt(e,n));return Number.isFinite(s)?s:-1}function Lt(t,s,e,n,c,o,a,h,u,g=h){if(o<=1e-4||a<=1e-4||u<=h)return;const m=-c,p=n,l=o*.5,r=a*.5,d=(y,S)=>[s+n*y+m*S,e+c*y+p*S],f=d(-l,-r),i=d(l,-r),w=d(l,r),b=d(-l,r),x=h-g,z=(y,S)=>t.quad(he(y[0],h,y[1]),he(S[0],h,S[1]),he(S[0],u,S[1]),he(y[0],u,y[1]),0,x);z(i,f),z(w,i),z(b,w),z(f,b),t.quad(he(f[0],u,f[1]),he(b[0],u,b[1]),he(w[0],u,w[1]),he(i[0],u,i[1])),t.quad(he(i[0],h,i[1]),he(w[0],h,w[1]),he(b[0],h,b[1]),he(f[0],h,f[1]))}function Oe(t,s,e,n,c,o,a=c,h=o,u=Math.min(c,a),g=t,m=t){const p=e[0]-s[0],l=e[1]-s[1],r=Math.hypot(p,l);if(r<.01||o<=c||h<=a)return;const d=p/r,i=-(l/r)*n*.5,w=d*n*.5,b=[s[0]-i,s[1]-w],x=[s[0]+i,s[1]+w],z=[e[0]-i,e[1]-w],y=[e[0]+i,e[1]+w],S=c-u,M=a-u;g.quadUV(he(z[0],a,z[1]),he(b[0],c,b[1]),he(b[0],o,b[1]),he(z[0],h,z[1]),[0,M],[r,S],[r,o-u],[0,h-u]),m.quadUV(he(x[0],c,x[1]),he(y[0],a,y[1]),he(y[0],h,y[1]),he(x[0],o,x[1]),[0,S],[r,M],[r,h-u],[0,o-u]),t.quadUV(he(b[0],c,b[1]),he(x[0],c,x[1]),he(x[0],o,x[1]),he(b[0],o,b[1]),[0,S],[n,S],[n,o-u],[0,o-u]),t.quadUV(he(y[0],a,y[1]),he(z[0],a,z[1]),he(z[0],h,z[1]),he(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(he(b[0],o,b[1]),he(x[0],o,x[1]),he(y[0],h,y[1]),he(z[0],h,z[1])),t.quad(he(z[0],a,z[1]),he(y[0],a,y[1]),he(x[0],c,x[1]),he(b[0],c,b[1]))}function co(t,s,e,n,c,o=c,a=.08){const h=e[0]-s[0],u=e[1]-s[1],g=Math.hypot(h,u);if(g<.01)return;const m=h/g,p=u/g,l=-p,r=m,d=.02,f=[s[0]-m*d,s[1]-p*d],i=[e[0]+m*d,e[1]+p*d],w=n*.5,b=n*.34,x=a*.42;Qa(t,[[he(f[0]-l*w,c,f[1]-r*w),he(f[0]-l*w,c+x,f[1]-r*w),he(f[0]+l*w,c+x,f[1]+r*w),he(f[0]+l*w,c,f[1]+r*w)],[he(i[0]-l*w,o,i[1]-r*w),he(i[0]-l*w,o+x,i[1]-r*w),he(i[0]+l*w,o+x,i[1]+r*w),he(i[0]+l*w,o,i[1]+r*w)]]),Qa(t,[[he(f[0]-l*w,c+x,f[1]-r*w),he(f[0]-l*b,c+a,f[1]-r*b),he(f[0]+l*b,c+a,f[1]+r*b),he(f[0]+l*w,c+x,f[1]+r*w)],[he(i[0]-l*w,o+x,i[1]-r*w),he(i[0]-l*b,o+a,i[1]-r*b),he(i[0]+l*b,o+a,i[1]+r*b),he(i[0]+l*w,o+x,i[1]+r*w)]])}function fs(t,s,e,n,c,o=[],a=n){const h=Rs(e),u=hs(h);if(h.length<3||Math.abs(u)<.1||c<=n)return;const g=u>0?h:[...h].reverse(),m=o.map(Rs).filter(r=>r.length>=3&&Math.abs(hs(r))>.05).map(r=>hs(r)<0?r:[...r].reverse());s.horizontal(g,c,!0,void 0,m),t.horizontal(g,n,!1,void 0,m);const p=n-a,l=(r,d)=>{const i=hs(r)>0===d?r:[...r].reverse();for(let w=0;w<i.length;w++){const b=i[w],x=i[(w+1)%i.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(he(x[0],n,x[1]),he(b[0],n,b[1]),he(b[0],c,b[1]),he(x[0],c,x[1]),0,p)}};l(g,!0);for(const r of m)l(r,!1)}function sf(t,s,e,n,c=[]){const o=Rs(e);if(o.length<3||Math.abs(hs(o))<.25)return;const a=Bs(o,!0),h=c.map(Rs).filter(u=>u.length>=3&&Math.abs(hs(u))>.1).map(u=>Bs(u,!1));for(let u=0;u<a.length;u++){const g=a[u],m=a[(u+1)%a.length],p=m[0]-g[0],l=m[1]-g[1],r=Math.hypot(p,l);if(r<.1)continue;const d=l/r,f=-p/r,i=(g[0]+m[0])*.5+d*.06,w=(g[1]+m[1])*.5+f*.06;Lt(s,i,w,p/r,l/r,r+.16,.24,n-.06,n+.14)}if(h.length===0&&of(a)){const[u,g]=pa(a),m=n+.12,p=n+.72,l=a.map(([d,f])=>[gt(d,u,.34),gt(f,g,.34)]),r=a.map(([d,f])=>{const i=d-u,w=f-g,b=Math.hypot(i,w)||1;return[d+i/b*.14,f+w/b*.14]});for(let d=0;d<a.length;d++){const f=(d+1)%a.length;t.quad(he(r[f][0],m,r[f][1]),he(r[d][0],m,r[d][1]),he(l[d][0],p,l[d][1]),he(l[f][0],p,l[f][1]))}t.horizontal(l,p,!0)}else fs(t,t,a,n+.02,n+.24,h)}function Hi(t,s,e,n,c,o,a,h,u,g,m,p=!0){const l=s(t.base.glass),r=s(t.base.timberDark),d=s(t.plaster);Lt(l,e+a*.02,n+h*.02,c,o,g,.04,u+.04,u+m-.04),Lt(r,e+a*.032,n+h*.032,c,o,g+.06,.05,u,u+.05),Lt(r,e+a*.032,n+h*.032,c,o,g+.06,.05,u+m-.05,u+m);for(const f of[-.5,0,.5])Lt(r,e+c*(f*g)+a*.035,n+o*(f*g)+h*.035,c,o,.045,.05,u+.04,u+m-.04);if(Lt(d,e+a*.055,n+h*.055,c,o,g+.14,.11,u-.05,u+.01),p){const f=g*.44;for(const i of[-1,1]){const w=i*(g*.5+f*.5+.03);Lt(r,e+c*w+a*.04,n+o*w+h*.04,c,o,f,.04,u+.02,u+m-.02)}}}function fa(t,s,e,n,c,o,a,h,u,g,m,p,l=.035){Lt(e(t),n+h*(l*.5),c+u*(l*.5),o,a,m+.05,l,g-p*.5-.025,g+p*.5+.025),Lt(e(s),n+h*(l+.012),c+u*(l+.012),o,a,m,.024,g-p*.5,g+p*.5)}function Eo(t,s,e,n,c,o,a=c,h=o){const u=e[0]-s[0],g=e[1]-s[1],m=Math.hypot(u,g);if(m<.16)return;const p=o-.08,l=h-.08;if(p<=c+.05||l<=a+.05)return;const r=Math.min(.06,m*.15),d=u/m,f=g/m,i=[s[0]+d*r,s[1]+f*r],w=[e[0]-d*r,e[1]-f*r],b=Math.max(.02,n-.22);Oe(t,i,w,b,c,p,a,l)}function Yi(t,s){const e=Rs(t),n=Math.abs(hs(e));if(e.length<3||n<1)return null;const c=Bs(e,!0),o=c.length,a=[];for(let u=0;u<o;u++){const g=c[(u-1+o)%o],m=c[u],p=c[(u+1)%o],l=m[0]-g[0],r=m[1]-g[1],d=Math.hypot(l,r),f=p[0]-m[0],i=p[1]-m[1],w=Math.hypot(f,i);if(d<1e-4||w<1e-4)return null;const b=-r/d,x=l/d,z=-i/w,y=f/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([m[0]+b*s,m[1]+x*s]);else{const A=S/k,I=M/k,q=A*b+I*x,_=Io(s/Math.max(.35,q),s*.5,s*2.4);a.push([m[0]+A*_,m[1]+I*_])}}if(hs(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!fo(u[0],u[1],c))return null;return a}function da(t,s,e,n,c=.14){const o=n-.08;if(o<=e+.1)return;const a=Yi(s,c)??Yi(s,c*.65);if(a){fs(t,t,a,e,o);return}const h=Bs(Rs(s),!0);for(let u=0;u<h.length;u++){const g=h[u],m=h[(u+1)%h.length],p=m[0]-g[0],l=m[1]-g[1],r=Math.hypot(p,l);if(r<.6)continue;const d=-l/r,f=p/r,i=p/r,w=l/r,b=[g[0]+i*.2+d*c,g[1]+w*.2+f*c],x=[m[0]-i*.2+d*c,m[1]-w*.2+f*c];fo((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&Oe(t,b,x,.04,e,o)}}function nf(t,s,e,n,c,o,a,h){const u=Math.hypot(n,c)||1,g=n/u,p=c/u,l=-g,r=a*.5,d=h*.5,f=he(s-p*r,o-d,e-l*r),i=he(s+p*r,o-d,e+l*r),w=he(s+p*r,o+d,e+l*r),b=he(s-p*r,o+d,e-l*r);t.quadUV(f,i,w,b,[0,0],[1,0],[1,1],[0,1])}function zn(t,s,e,n,c,o,a,h,u,g,m=.024,p,l=.025){const r=Math.hypot(o,a)||1,d=o/r,f=a/r,i=f,w=-d;if(p){const b=Math.max(.014,m-.004);Lt(s(p),n+d*(b*.5+.002),c+f*(b*.5+.002),i,w,u+l*2,b,h-g*.5-l,h+g*.5+l)}nf(s(t.sign(e)),n+d*m,c+f*m,d,f,h,u,g)}function af(t,s,e,n,c,o,a){const h=Math.hypot(c,o)||1,u=c/h,g=o/h,m=-g,p=u,l=s(t.base.ironBlack),r=s(t.base.timberDark),d=1.65;for(const f of[-.72,.72]){const i=e+m*f,w=n+p*f;Lt(l,i+u*.2,w+g*.2,m,p,.055,.06,a-.06,a+.44),Lt(l,i-u*.22,w-g*.22,m,p,.055,.06,a-.06,a+.44),Lt(l,i-u*.01,w-g*.01,m,p,.05,.48,a+.41,a+.46),Lt(l,i+u*.02,w+g*.02,m,p,.045,.42,a+.61,a+.65),Lt(l,i+u*.2,w+g*.2,m,p,.045,.045,a+.44,a+.63),l0(l,me(i-u*.22,a+.42,w-g*.22),me(i-u*.31,a+.86,w-g*.31),.022,.018,6)}Lt(l,e,n,m,p,d-.16,.04,a+.38,a+.42);for(const f of[.18,.06,-.06,-.18])Lt(r,e+u*f,n+g*f,m,p,d,.085,a+.44,a+.475);for(const[f,i]of[[-.24,.56],[-.27,.69],[-.3,.82]])Lt(r,e+u*f,n+g*f,m,p,d,.045,a+i-.04,a+i+.04)}function Xi(t,s,e,n,c,o,a=1.36,h=1.02,u=1.32){const g=s(t.greyBin),m=s(t.base.ironBlack),p=s(t.base.steel),l=zt(e,n),r=-o,d=c,f=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+c*b+r*x,y=n+o*b+d*x;Lt(m,z,y,c,o,.18,.08,l-.01,l+f*2)}const i=l+f*1.8,w=l+u-.14;Lt(g,e,n,c,o,a,h,i,w,l),Lt(g,e,n,c,o,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])Lt(g,e+c*b,n+o*b,c,o,.06,h+.05,i+.08,w-.08,l);Lt(m,e,n,c,o,a+.04,h+.04,w+.02,w+.12),Lt(m,e,n,c,o,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])Lt(p,e+c*(b*(a*.5+.05)),n+o*(b*(a*.5+.05)),c,o,.08,.08,w-.24,w-.16)}function cf(t,s,e,n,c,o,a,h,u,g,m){const p=s(t.plaster),l=s(t.base.glass),r=s(t.base.timberDark),d=s(t.base.ironGreen),f=g*.5,i=u+m-f,w=10;for(let x=0;x<w;x++){const z=-f+g*x/w,y=-f+g*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,f*f-S*S)),k=y-z+.004;Lt(l,e+c*S+a*.02,n+o*S+h*.02,c,o,k,.04,u+.03,i+M);const A=f+.07,I=Math.sqrt(Math.max(0,A*A-S*S));Lt(p,e+c*S+a*.04,n+o*S+h*.04,c,o,k+.01,.06,i+M,i+I)}Lt(p,e+a*.06,n+h*.06,c,o,g+.2,.12,u-.07,u+.02);for(const x of[-1,1])Lt(r,e+c*(x*(f+.02))+a*.03,n+o*(x*(f+.02))+h*.03,c,o,.05,.05,u,i);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*f,y=i+Math.sqrt(Math.max(0,f*f-z*z))-.02;l0(d,me(e+c*z+a*b,u+.01,n+o*z+h*b),me(e+c*z+a*b,y,n+o*z+h*b),.012,.012,6)}for(const x of[u+.35,i])l0(d,me(e-c*f+a*b,x,n-o*f+h*b),me(e+c*f+a*b,x,n+o*f+h*b),.012,.012,6)}function _a(t,s,e,n,c,o,a,h,u,g,m,p=.22){const l=s(t.plaster),r=s(t.base.glass),d=s(t.base.ironBlack),f=s(t.base.timberDark),i=g*.5,w=Math.min(i,m*p),b=u+m-w,x=10;for(let z=0;z<x;z++){const y=-i+g*z/x,S=-i+g*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/i,I=b+w*Math.sqrt(Math.max(0,1-A*A));Lt(d,e+c*M+a*.018,n+o*M+h*.018,c,o,k,.036,u+.02,I),Lt(r,e+c*M+a*.032,n+o*M+h*.032,c,o,k,.022,u+.05,I-.03);const q=i+.08,_=M/q,P=b+(w+.08)*Math.sqrt(Math.max(0,1-_*_));Lt(l,e+c*M+a*.048,n+o*M+h*.048,c,o,k+.012,.08,I,P)}for(const z of[-1,1])Lt(l,e+c*(z*(i+.045))+a*.042,n+o*(z*(i+.045))+h*.042,c,o,.09,.075,u,b+.02),Lt(f,e+c*(z*(i-.02))+a*.038,n+o*(z*(i-.02))+h*.038,c,o,.036,.035,u+.03,b);Lt(f,e+a*.04,n+h*.04,c,o,.036,.035,u+.03,u+m-.04),Lt(l,e+a*.06,n+h*.06,c,o,g+.2,.12,u-.055,u+.015),Lt(d,e+a*.04,n+h*.04,c,o,g+.14,.04,u-.075,u-.055)}function rf(t,s,e){const n=s(t.plaster),c=s(t.base.ironBlack),o=s(t.base.steel),[a,h]=ds.wall.points,u=Es(ds.wall.top),g=.26,m=Math.max(1,Math.round(A2/12));for(let f=0;f<m;f++){const i=f/m,w=(f+1)/m,b=[gt(a[0],h[0],i),gt(a[1],h[1],i)],x=[gt(a[0],h[0],w),gt(a[1],h[1],w)],z=zt(b[0],b[1]),y=zt(x[0],x[1]),S=Math.min(z,y);Oe(e,b,x,g,z-.3,u,y-.3,u,S),co(e,b,x,g+.08,u,u,.09),Eo(n,b,x,g,z-.3,u,y-.3,u)}const p=zs.ax,l=zs.az,r=-zs.cx,d=-zs.cz;for(const f of[-2.5,-3.25,-4,-4.75,-5.5]){const[i,w]=bo(f,g*.5),x=zt(i,w)+.16,z=.24;Lt(e,i+r*.01,w+d*.01,p,l,z+.07,.03,x-.035,x+z+.035),Lt(c,i+r*.022,w+d*.022,p,l,z,.024,x,x+z);for(const y of[.33,.67])Lt(o,i+r*.034,w+d*.034,p,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function lf(t,s,e){const n=s(t.plaster),c=s(t.base.terracotta),o=ds.gatehouse.ring,[a,h]=pa(o),u=zt(a,h),g=Xs(o),m=u+ds.gatehouse.height;fs(e,e,o,g-.3,m,[],u),da(n,o,g-.3,m,.14);const p=Bs(Rs(o),!0);for(let l=0;l<p.length;l++){const r=p[l],d=p[(l+1)%p.length],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=i/w,x=-f/w;Lt(c,(r[0]+d[0])*.5+b*.05,(r[1]+d[1])*.5+x*.05,f/w,i/w,w+.16,.16,m-.14,m-.03),co(e,r,d,.3,m,m,.1)}for(const l of As.windows){const r=o[l.face[0]],d=o[l.face[1]],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=f/w,x=i/w;let z=i/w,y=-f/w;const S=gt(r[0],d[0],l.along),M=gt(r[1],d[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),cf(t,s,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=As.plaque,r=o[l.face[0]],d=o[l.face[1]],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=f/w,x=i/w;let z=i/w,y=-f/w;const S=gt(r[0],d[0],l.along),M=gt(r[1],d[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),fa(t.base.ceramicWhite,t.base.ceramicBlue,s,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of As.wings){const r=l.from,d=l.to,f=zt(r[0],r[1]),i=zt(d[0],d[1]);Oe(e,r,d,l.thickness,f-.3,f+l.heights[0],i-.3,i+l.heights[1],Math.min(f,i)),co(e,r,d,l.thickness+.06,f+l.heights[0],i+l.heights[1],.07),Eo(n,r,d,l.thickness,f-.3,f+l.heights[0],i-.3,i+l.heights[1])}{const[l,r]=As.plinth.at,[d,f]=As.plinth.face,i=Math.hypot(d,f)||1,w=d/i,b=f/i,x=-b,z=w,y=zt(l,r),S=As.plinth.width,M=As.plinth.height,k=As.plinth.depth;Lt(e,l,r,x,z,S,k,y-.3,y+M,y),Lt(n,l,r,x,z,S-.16,k-.16,y-.3,y+M-.06,y),Lt(e,l,r,x,z,S+.08,k+.08,y+M,y+M+.06,y),zn(t,s,"picasso",l+w*(k*.5),r+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=As.pillar,[r,d]=[-111.8,-64.1],[f,i]=l.face,w=Math.hypot(f,i)||1,b=f/w,x=i/w,z=-x,y=b,S=zt(r,d)+.22,M=.38,k=1.55;Lt(n,r,d,z,y,M,M,S-.5,S+k,S),Lt(n,r,d,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=r+b*(M*.5),I=d+x*(M*.5);fa(t.base.ironBlack,t.base.ceramicWhite,s,A,I,z,y,b,x,S+k*.68,M*.72,.22,.018),fa(t.base.ceramicWhite,t.disabledBlue,s,A,I,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let _=0;_+1<l.length;_++){const P=l[_],G=l[_+1],E=zt(P[0],P[1]),L=zt(G[0],G[1]),R=E+2.05,W=L+2.05;Oe(e,P,G,.26,E-.35,R,L-.35,W,Math.min(E,L)),co(e,P,G,.32,R,W,.07),Eo(n,P,G,.26,E-.35,R,L-.35,W)}const r=As.juanGrisMouth,[d,f]=r.plaque.face,i=-f,w=d,[b,x]=r.plaque.at,z=zt(b,x);zn(t,s,"juangris",b+d*.13,x+f*.13,d,f,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=r.planter.at,M=zt(y,S);Lt(e,y,S,i,w,r.planter.width,r.planter.depth,M-.25,M+r.planter.height,M),Lt(s(t.base.soil),y,S,i,w,r.planter.width-.14,r.planter.depth-.14,M+r.planter.height-.04,M+r.planter.height+.02);const[k,A]=r.cctv.at,I=zt(k,A),q=s(t.base.steel);l0(q,me(k,I-.2,A),me(k,I+r.cctv.poleHeight+.6,A),.025,.022,8),Lt(s(t.base.painted),k+d*.1,A+f*.1,i,w,.14,.16,I+r.cctv.poleHeight+.48,I+r.cctv.poleHeight+.6)}{const l=s(t.base.ironBlack),r=s(t.base.glass),d=[-108.34,-73.47],f=.918,i=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(ct,mt)=>[d[0]+f*ct+w*mt,d[1]+i*ct+b*mt],S=y(4,4.4),M=y(30.5,4.4),k=zt(S[0],S[1]),A=zt(M[0],M[1]);Oe(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),co(e,S,M,.32,k+1.25,A+1.25,.06),Eo(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const I=y(17.5,11.05),q=zt(I[0],I[1]),_=24,P=8.5,G=7.4;Lt(e,I[0],I[1],f,i,_,P,q-1,q+G,q),Lt(n,I[0],I[1],f,i,_-.32,P-.32,q-1,q+G-.1,q);const E=y(17.5-_*.5,6.8),L=y(17.5+_*.5,6.8),R=y(17.5-_*.5,15.3),W=y(17.5+_*.5,15.3),j=q+G+.42;for(const[ct,mt]of[[E,L],[L,W],[W,R],[R,E]])Oe(e,ct,mt,.3,q+G-.05,j),co(e,ct,mt,.38,j,j,.07);const F=y(25.2,11.4),C=G+1.35;Lt(e,F[0],F[1],f,i,7.2,7.6,q+G-.2,q+C,q),Lt(e,F[0],F[1],f,i,7.46,7.86,q+C,q+C+.08,q);const Q=y(22.6,6.8),et=zt(Q[0],Q[1]);Lt(l,Q[0]+x*.03,Q[1]+z*.03,f,i,2.35,.08,et-.05,et+2.55),Lt(e,Q[0]+x*.08,Q[1]+z*.08,f,i,2.65,.14,et+2.55,et+2.75),Lt(l,Q[0]+x*.03,Q[1]+z*.03,f,i,1.85,.08,et+3.45,et+5.75),Lt(r,Q[0]+x*.05,Q[1]+z*.05,f,i,1.68,.04,et+3.5,et+5.68),Lt(e,Q[0]+x*.34,Q[1]+z*.34,f,i,2.25,.68,et+3.28,et+3.45);const rt=[Q[0]-f*1.05+x*.62,Q[1]-i*1.05+z*.62],Z=[Q[0]+f*1.05+x*.62,Q[1]+i*1.05+z*.62];l0(l,me(rt[0],et+4.42,rt[1]),me(Z[0],et+4.42,Z[1]),.022,.022,6);for(let ct=0;ct<=6;ct++){const mt=ct/6,Wt=gt(rt[0],Z[0],mt),$t=gt(rt[1],Z[1],mt);l0(l,me(Wt,et+3.45,$t),me(Wt,et+4.42,$t),.012,.012,5)}for(const ct of[10.5,16.5]){const mt=y(ct,6.8);_a(t,s,mt[0],mt[1],f,i,x,z,q+4.15,1.25,1.35,.16)}}}function hf(t,s,e){const n=s(t.plaster),c=s(t.binDado),o=s(t.concrete),a=s(t.base.timberGreen),h=s(t.base.ironGreen),u=s(t.base.ironBlack),g=s(t.base.steel),m=s(t.base.lifeRing),p=s(t.base.glass),l=s(t.base.painted),r=ko.binYard,d=r.front[0],f=r.front[1],i=r.northEnd[1],w=r.southEnd[1],b=r.roadFace[0],x=r.roadFace[1],z=zt((d[0]+f[0])*.5,(d[1]+f[1])*.5),y=z+2.65,S=r.thickness;fs(o,o,[d,f,i,b,x],z-.3,z+.02,[],z);{const[A,I]=bo(-11,-1.6),[q,_]=bo(-3,-1.6);Oe(u,[A,I],[q,_],.12,z-.02,z+.03)}const k=(A,I,q)=>{const _=Math.hypot(I[0]-A[0],I[1]-A[1])||1;return[A[0]+(I[0]-A[0])*q/_,A[1]+(I[1]-A[1])*q/_]};{const A=Math.hypot(f[0]-d[0],f[1]-d[1]),I=(f[0]-d[0])/A,q=(f[1]-d[1])/A,_=q,P=-I,G=r.doorway.at-r.doorway.width*.5,E=r.doorway.at+r.doorway.width*.5,L=z+r.doorway.height,R=k(d,f,G),W=k(d,f,E);Oe(e,d,R,S,z-.3,y,z-.3,y,z,e,c),Oe(e,W,f,S,z-.3,y,z-.3,y,z,e,c),Oe(e,R,W,S,L,y,L,y,z,e,c),co(e,d,f,S+.06,y,y,.07),Eo(n,d,R,S,z-.3,y),Eo(n,W,f,S,z-.3,y),Eo(n,R,W,S,L,y);const j=k(d,f,r.doorway.at);Lt(u,j[0],j[1],I,q,r.doorway.width,.08,z-.05,L);for(const C of[-1,1]){const Q=C*(r.doorway.width*.25);Lt(a,j[0]+I*Q+_*.03,j[1]+q*Q+P*.03,I,q,r.doorway.width*.48,.05,z+.02,L-.02),Lt(g,j[0]+I*(C*.08)+_*.065,j[1]+q*(C*.08)+P*.065,I,q,.025,.035,z+.95,z+1.15)}const F=(C,Q)=>{const[et,rt]=k(d,f,C);return[et+_*(S*.5),rt+P*(S*.5),z+Q]};{const[C,Q,et]=F(5.5,1.93);zn(t,s,"rubbish",C,Q,_,P,et,.72,.92,.026,t.base.steel,.018)}{const[C,Q,et]=F(7.6,1.69);zn(t,s,"moto-p",C,Q,_,P,et,.54,.54,.022,t.base.ceramicWhite,.008)}{const[C,Q,et]=F(8.9,1.28);Lt(m,C+_*.09,Q+P*.09,I,q,.37,.18,et-.38,et+.38),Lt(p,C+_*.185,Q+P*.185,I,q,.16,.02,et+.04,et+.24);const[rt,Z,ct]=F(8.95,2.06);zn(t,s,"extintor",rt,Z,_,P,ct,.26,.34,.022,t.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[Q,et]=k(d,f,C),rt=zt(Q,et),Z=.76,ct=.16,mt=Q+_*(S*.5),Wt=et+P*(S*.5);Lt(u,mt+_*.009,Wt+P*.009,I,q,Z,.02,rt+.005,rt+ct),Lt(e,mt+_*.02,Wt+P*.02,I,q,Z+.16,.032,rt+ct,rt+ct+.04);for(const $t of[-1,1])Lt(e,mt+I*($t*(Z*.5+.045))+_*.02,Wt+q*($t*(Z*.5+.045))+P*.02,I,q,.09,.032,rt-.02,rt+ct+.04)}{const[C,Q,et]=F(3.24,1.97);Lt(l,C+_*.06,Q+P*.06,I,q,.3,.12,et-.23,et+.23),Lt(m,C+_*.115,Q+P*.115,I,q,.2,.02,et-.15,et+.15)}{const[C,Q]=k(d,f,9.1);Lt(e,C+_*(S*.5+.25),Q+P*(S*.5+.25),I,q,1,.5,z-.25,z+.45,z),Lt(s(t.base.soil),C+_*(S*.5+.25),Q+P*(S*.5+.25),I,q,.86,.36,z+.41,z+.46)}}{const A=Math.min(zt(f[0],f[1]),zt(i[0],i[1]));Oe(e,f,i,S,A-.3,y,A-.3,y,z,e,c),co(e,f,i,S+.06,y,y,.07),Eo(n,f,i,S,A-.3,y)}{const A=zt(d[0],d[1]),I=zt(w[0],w[1]);Oe(e,d,w,S,A-.3,y,I-.3,y,z,c,e),co(e,d,w,S+.06,y,y,.07),Eo(n,d,w,S,A-.3,y,I-.3,y)}{const A=b[0]-i[0],I=b[1]-i[1],q=Math.hypot(A,I),_=A/q,P=I/q,G=-P,E=_,L=[i[0]+G*.16,i[1]+E*.16],R=[b[0]+G*.16,b[1]+E*.16];Oe(c,L,R,.06,z-.05,Math.min(y,Es(ds.wall.top)),z-.05,Math.min(y,Es(ds.wall.top)),z,c,c);const[W,j]=bo(-.75,-.2);fa(t.base.ironBlack,t.base.ceramicWhite,s,W,j,_,P,G,E,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),I=(x[0]-b[0])/A,q=(x[1]-b[1])/A,_=q,P=-I,G=Math.min(zt(b[0],b[1]),zt(x[0],x[1])),E=r.streetDoor,L=Math.max(.02,E.at-E.width*.5),R=Math.min(A-.02,E.at+E.width*.5),W=k(b,x,L),j=k(b,x,R),F=G+E.height;L>.05&&(Oe(e,b,W,S,G-.3,y,G-.3,y,z,e,c),Eo(n,b,W,S,G-.3,y)),A-R>.05&&(Oe(e,j,x,S,G-.3,y,G-.3,y,z,e,c),Eo(n,j,x,S,G-.3,y)),Oe(e,W,j,S,F,y,F,y,z,e,c),co(e,b,x,S+.06,y,y,.07),Eo(n,W,j,S,F,y);const C=k(b,x,E.at);Lt(u,C[0],C[1],I,q,E.width,.08,G-.05,F),Lt(a,C[0]+_*(S*.5+.04),C[1]+P*(S*.5+.04),I,q,E.width+.1,.06,G+.02,F+.02);for(let Z=-3;Z<=3;Z++){const ct=Z*(E.width/7);Lt(h,C[0]+I*ct+_*(S*.5+.075),C[1]+q*ct+P*(S*.5+.075),I,q,.03,.018,G+.04,F)}const Q=[b[0]-I*1.65+_*(S*.5+.09),b[1]-q*1.65+P*(S*.5+.09)],et=[x[0]-I*.35+_*(S*.5+.09),x[1]-q*.35+P*(S*.5+.09)];Oe(u,Q,et,.14,F+.02,F+.14);for(const Z of[-.52,.52])Lt(g,C[0]+I*Z+_*(S*.5+.08),C[1]+q*Z+P*(S*.5+.08),I,q,.09,.08,F-.04,F+.09);const rt=k(b,x,1.9);Lt(l,rt[0]+_*(S*.5+.04),rt[1]+P*(S*.5+.04),I,q,.14,.08,G+1.15,G+1.38),Lt(u,rt[0]+_*(S*.5+.07),rt[1]+P*(S*.5+.07),I,q,.16,.14,G+2.38,G+2.52)}{const A=d,I=[-41.6,30.35],q=zt(A[0],A[1]),_=zt(I[0],I[1]),P=2.05,G=1.55;Oe(e,A,I,.24,q-.3,q+P,_-.3,_+G,Math.min(q,_)),co(e,A,I,.3,q+P,_+G,.07),Eo(n,A,I,.24,q-.3,q+P,_-.3,_+G);const E=I[0]-A[0],L=I[1]-A[1],R=Math.hypot(E,L),W=E/R,j=L/R,F=-j,C=W,Q=s(t.base.pot),et=s(t.base.soil),rt=s(t.leaf);rt.seed=.65;for(let Z=0;Z<5;Z++){const ct=.14+Z*.18,mt=gt(A[0],I[0],ct)+F*.2,Wt=gt(A[1],I[1],ct)+C*.2,Ft=zt(mt,Wt)+1.05+Z%2*.26;Lt(Q,mt,Wt,W,j,.2,.16,Ft-.16,Ft-.04),Lt(Q,mt,Wt,W,j,.26,.2,Ft-.04,Ft+.06),Lt(et,mt,Wt,W,j,.21,.15,Ft+.04,Ft+.08),Lt(rt,mt+F*.02,Wt+C*.02,W,j,.24,.18,Ft+.07,Ft+.24)}}}function ff(t,s,e){const n=s(t.plaster),c=s(t.base.roof),o=s(t.maroonMetal),a=s(t.base.ironBlack),h=s(t.base.ironGreen),u=s(t.greyBin),g=s(t.base.steel),m=s(t.base.timberDark),p=s(t.base.timberBench),l=s(t.base.painted),r=ko.recess.points,d=Es(ko.recess.top);for(let f=0;f+1<r.length;f++){const i=r[f],w=r[f+1],b=zt(i[0],i[1]),x=zt(w[0],w[1]);Oe(e,i,w,ko.recess.thickness,b-.3,d,x-.3,d,Math.min(b,x)),co(e,i,w,ko.recess.thickness+.06,d,d,.07),Eo(n,i,w,ko.recess.thickness,b-.3,d,x-.3,d)}{const f=r[0],i=r[1],w=i[0]-f[0],b=i[1]-f[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[f[0]+z*.65+S*.34,f[1]+y*.65+M*.34],A=[i[0]-z*.75+S*.34,i[1]-y*.75+M*.34],I=zt(k[0],k[1])+.12,q=zt(A[0],A[1])+.12,_=.44;Oe(e,k,A,.42,I-.3,I+_,q-.3,q+_,Math.min(I,q)),co(e,k,A,.5,I+_,q+_,.07),Eo(n,k,A,.42,I-.3,I+_,q-.3,q+_);for(const P of[.16,.22]){const G=f[0]+z*.155+S*P,E=f[1]+y*.155+M*P;l0(l,me(G,I-.1,E),me(G,d-.04,E),.02,.02,8)}}{const f=ko.buildings[0],i=f.ring,w=Es(f.top),b=Xs(i),[x,z]=pa(i),y=zt(x,z)+.12;fs(n,n,i,b-.3,w,[],y);const S=Bs(Rs(i),!0),M=S.map(([ct,mt])=>{const Wt=ct-x,$t=mt-z,Ft=Math.hypot(Wt,$t)||1;return[ct+Wt/Ft*.18,mt+$t/Ft*.18]}),k=S.map(([ct,mt])=>[gt(ct,x,.32),gt(mt,z,.32)]);fs(c,c,M,w-.06,w+.05);for(let ct=0;ct<M.length;ct++){const mt=(ct+1)%M.length;c.quad(he(M[mt][0],w+.05,M[mt][1]),he(M[ct][0],w+.05,M[ct][1]),he(k[ct][0],w+.24,k[ct][1]),he(k[mt][0],w+.24,k[mt][1]))}c.horizontal(k,w+.24,!0);const A=i[3],I=i[2],q=I[0]-A[0],_=I[1]-A[1],P=Math.hypot(q,_),G=q/P,E=_/P,L=E,R=-G,W=Math.min(zt(A[0],A[1]),zt(I[0],I[1]))+.12,j=(ct,mt,Wt,$t)=>{const Ft=A[0]+G*ct,Qt=A[1]+E*ct,f0=Math.min(W+Wt,w-.16);Lt(a,Ft+L*.02,Qt+R*.02,G,E,mt+.08,.05,W,f0+.04,W),Lt(o,Ft+L*.036,Qt+R*.036,G,E,mt,.04,W+.02,f0,W),$t&&Lt(a,Ft+L*.058,Qt+R*.058,G,E,.03,.02,W+.02,f0),fa(t.base.ironBlack,t.yellowBin,s,Ft+G*(mt*.26)+L*.055,Qt+E*(mt*.26)+R*.055,G,E,L,R,(W+f0)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const F=i[0],C=i[1],Q=1.15,et=8,rt=[.06,.35,.65,.94],Z=[];for(const ct of rt){const mt=[gt(A[0],I[0],ct),gt(A[1],I[1],ct)],Wt=[gt(F[0],C[0],ct),gt(F[1],C[1],ct)],$t=[];for(let Ft=0;Ft<=et;Ft++){const Qt=Ft/et,f0=w+.1+Math.sin(Qt*Math.PI)*Q;$t.push(me(gt(mt[0],Wt[0],Qt),f0,gt(mt[1],Wt[1],Qt)))}Z.push($t);for(let Ft=0;Ft<et;Ft++)l0(h,$t[Ft],$t[Ft+1],.018,.018,6)}for(let ct=1;ct<et;ct++)for(let mt=0;mt+1<Z.length;mt++)l0(h,Z[mt][ct],Z[mt+1][ct],.01,.01,5)}{const[f,i]=ko.serviceGate.points,w=Math.min(zt(f[0],f[1]),zt(i[0],i[1]))+.12,b=w+ko.serviceGate.height,x=i[0]-f[0],z=i[1]-f[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,I=(f[0]+i[0])*.5,q=(f[1]+i[1])*.5;Lt(u,I,q,S,M,y,.08,w-.2,b),Lt(a,I+k*.045,q+A*.045,S,M,.035,.025,w,b),Lt(g,I+k*.045,q+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const f=ko.buildings[1],i=f.ring,w=Es(f.top),b=Xs(i),[x,z]=pa(i),y=zt(x,z)+.12;fs(n,n,i,b-.3,w,[],y);const S=Bs(Rs(i),!0);for(let W=0;W<S.length;W++)co(n,S[W],S[(W+1)%S.length],.24,w,w,.06);const M=i[3],k=i[2],A=k[0]-M[0],I=k[1]-M[1],q=Math.hypot(A,I),_=A/q,P=I/q,G=P,E=-_,L=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;Lt(a,L+G*.02,R+E*.02,_,P,.86,.04,y+.4,w-.25),Lt(u,L+G*.036,R+E*.036,_,P,.78,.03,y+.44,w-.29)}{const[f,i]=ko.slattedGate.points,w=zt(f[0],f[1]),b=zt(i[0],i[1]),x=ko.slattedGate.height,z=i[0]-f[0],y=i[1]-f[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,I=-M;Oe(m,f,i,.08,w-.3,w+x,b-.3,b+x);const q=4;for(let P=0;P<=q;P++){const G=P/q,E=gt(f[0],i[0],G),L=gt(f[1],i[1],G),R=gt(w,b,G);Lt(a,E,L,M,k,.09,.14,R-.3,R+x+.04)}const _=15;for(let P=0;P<_;P++){const G=.12+P/_*(x-.2),E=[f[0]+A*.055,f[1]+I*.055],L=[i[0]+A*.055,i[1]+I*.055];Oe(p,E,L,.03,w+G,w+G+.09,b+G,b+G+.09)}}}function df(t,s,e){const n=s(t.plaster),c=s(t.base.roof),o=s(t.base.terracotta),a=s(t.sandstone),h=s(t.concrete),u=s(t.base.ironBlack),g=s(t.base.ironGreen),m=s(t.base.steel),p=s(t.base.glass),l=s(t.base.timberDark),r=s(t.breezeBlock),d=Xr.buildings,f=y=>d.find(S=>S.id===y),i=ko.hotelWing.ring,w=Es(ko.hotelWing.top),b=Xs(i);fs(e,c,i,b-.35,w,[],b),da(n,i,b-.35,w,.14);{const y=i[2],S=i[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),I=M/A,q=k/A,_=-q,P=I;Lt(o,(y[0]+S[0])*.5+_*.08,(y[1]+S[1])*.5+P*.08,I,q,A+.2,.24,w-.14,w+.08);{const R=[y[0]+I*6+_*.14,y[1]+q*6+P*.14],W=[y[0]+I*27+_*.14,y[1]+q*27+P*.14],j=zt(R[0],R[1]),F=zt(W[0],W[1]);Oe(a,R,W,.26,j-.3,j+.72,F-.3,F+.72,Math.min(j,F)),co(h,R,W,.32,j+.72,F+.72,.05)}const G=Xc.features.find(R=>R.id==="picasso-stone-plinth");if(G){const[R,W]=G.points,j=zt(R[0],R[1]),F=zt(W[0],W[1]);Oe(a,R,W,.24,j-.3,j+G.height,F-.3,F+G.height,Math.min(j,F)),co(h,R,W,.3,j+G.height,F+G.height,.05)}{const R=Xc.ramp.ring,W=Xs(R),j=W+Xc.ramp.rise,F=R[0],C=R[1],Q=R[3],et=4;for(let ct=0;ct<et;ct++){const mt=ct/et,Wt=(ct+1)/et,$t=gt(W+.16,j,Wt),Ft=[gt(F[0],C[0],mt),gt(F[1],C[1],mt)],Qt=[gt(F[0],C[0],Wt),gt(F[1],C[1],Wt)],f0=[gt(Q[0],R[2][0],Wt),gt(Q[1],R[2][1],Wt)],i0=[gt(Q[0],R[2][0],mt),gt(Q[1],R[2][1],mt)];es(h,[he(Ft[0],$t,Ft[1]),he(i0[0],$t,i0[1]),he(f0[0],$t,f0[1]),he(Qt[0],$t,Qt[1])],0,W-.25)}const rt=me(F[0],W+.96,F[1]),Z=me(C[0],j+.96,C[1]);l0(u,rt,Z,.02,.02,8),l0(u,me(F[0],W+.52,F[1]),me(C[0],j+.52,C[1]),.014,.014,6);for(let ct=0;ct<=3;ct++){const mt=ct/3,Wt=gt(F[0],C[0],mt),$t=gt(F[1],C[1],mt),Ft=gt(W,j,mt);l0(u,me(Wt,Ft-.1,$t),me(Wt,Ft+.96,$t),.018,.018,6)}}const E=P,L=-_;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const W=y[0]+I*R,j=y[1]+q*R,F=w-1.06,C=1.65,Q=1.1,et=C*.5,rt=Q*.5;Lt(e,W+_*.032,j+P*.032,I,q,C+.14,.06,F+rt,F+rt+.055),Lt(e,W+_*.032,j+P*.032,I,q,C+.14,.06,F-rt-.055,F-rt);for(const mt of[-1,1])Lt(e,W+I*(mt*(et+.035))+_*.032,j+q*(mt*(et+.035))+P*.032,I,q,.07,.06,F-rt,F+rt);const Z=W+_*.024,ct=j+P*.024;r.quadUV(he(Z-E*et,F-rt,ct-L*et),he(Z+E*et,F-rt,ct+L*et),he(Z+E*et,F+rt,ct+L*et),he(Z-E*et,F+rt,ct-L*et),[0,0],[C,0],[C,Q],[0,Q])}{const j=zt(-18.6,36.2),F=5.25;Lt(h,-18.6,36.2,I,q,.34,.34,j-.2,j+.18),l0(g,me(-18.6,j+.14,36.2),me(-18.6,j+1.4,36.2),.07,.056,8),l0(m,me(-18.6,j+1.38,36.2),me(-18.6,j+F,36.2),.054,.038,8);const C=me(-18.6+_*.85,j+F+.24,36.2+P*.85);l0(m,me(-18.6,j+F-.06,36.2),C,.024,.018,6),Lt(u,C.x+_*.14,C.z+P*.14,I,q,.22,.36,C.y-.04,C.y+.06),Lt(s(t.base.ceramicWhite),C.x+_*.14,C.z+P*.14,I,q,.16,.26,C.y-.06,C.y-.035)}}const x=f("6465301UF1366N_part2");if(x){const y=x.ring,S=Xs(y),M=Es(3.15);fs(e,e,y,S-.35,M,[],S),da(n,y,S-.35,M,.14);const k=Bs(Rs(y),!0),[A,I]=pa(k),q=k.map(([G,E])=>{const L=G-A,R=E-I,W=Math.hypot(L,R)||1;return[G+L/W*.34,E+R/W*.34]});fs(e,h,q,M-.18,M+.06);const _=y[7],P=y[0];l0(m,me(_[0],M+.95,_[1]),me(P[0],M+.95,P[1]),.02,.02,6);for(let G=0;G<=5;G++){const E=G/5,L=gt(_[0],P[0],E),R=gt(_[1],P[1],E);l0(m,me(L,M,R),me(L,M+.95,R),.016,.016,6)}if(k.length>=4){const G=k[2],E=k[3],L=E[0]-G[0],R=E[1]-G[1],W=Math.hypot(L,R)||1,j=L/W,F=R/W,C=R/W,Q=-L/W;{const et=gt(G[0],E[0],.35),rt=gt(G[1],E[1],.35),Z=zt(et,rt),ct=1.56,mt=2.08;Lt(u,et+C*.018,rt+Q*.018,j,F,ct+.08,.036,Z-.05,Z+mt+.04),Lt(m,et+C*.032,rt+Q*.032,j,F,ct,.032,Z+.01,Z+mt-.01);const Wt=11;for(let $t=0;$t<Wt;$t++){const Ft=gt(-ct*.46,ct*.46,$t/(Wt-1));Lt($t%2===0?s(t.base.painted):m,et+j*Ft+C*.052,rt+F*Ft+Q*.052,j,F,.045,.016,Z+.03,Z+mt-.03)}Lt(u,et+C*.058,rt+Q*.058,j,F,.024,.016,Z+.02,Z+mt-.02),Lt(u,et+j*.08+C*.068,rt+F*.08+Q*.068,j,F,.035,.03,Z+.96,Z+1.12)}{const et=gt(G[0],E[0],.78),rt=gt(G[1],E[1],.78),Z=zt(et,rt),ct=.72,mt=.86,Wt=Z+.52;Lt(u,et+C*.018,rt+Q*.018,j,F,ct+.05,.034,Wt-.025,Wt+mt+.025);for(let $t=0;$t<9;$t++){const Ft=gt(Wt+.05,Wt+mt-.05,$t/8);Lt(m,et+C*.038,rt+Q*.038,j,F,ct-.02,.022,Ft-.018,Ft+.018)}}}{const G=zs.ax,E=zs.az;Xi(t,s,-10.1,49.2,G,E,1.38,1.04,1.34),Xi(t,s,-9.1,50.6,G,E,1.38,1.04,1.34)}}const z=f("6465301UF1366N_part4");if(z){const y=z.ring,S=Xs(y),M=Es(12.8);fs(e,h,y,S-.4,M,[],S),da(n,y,S-.4,M,.16);const k=Bs(Rs(y),!0);for(let L=0;L<k.length;L++){const R=k[L],W=k[(L+1)%k.length];Oe(e,R,W,.32,M-.05,M+.55),co(o,R,W,.4,M+.55,M+.55,.08)}const A=(L,R,W,j,F,C)=>{const Q=R[0]-L[0],et=R[1]-L[1],rt=Math.hypot(Q,et),Z=Q/rt,ct=et/rt,mt=[Es(4.1),Es(6.95),Es(9.8)],Wt=(rt-1.6)/F;for(const Qt of mt){const f0=(L[0]+R[0])*.5+W*(C*.5),i0=(L[1]+R[1])*.5+j*(C*.5);Lt(e,f0,i0,Z,ct,rt-.25,C,Qt-.24,Qt),Lt(h,f0,i0,Z,ct,rt-.4,C-.08,Qt-.27,Qt-.235);const H0=Qt+.09,v0=Qt+1.04,ee=L[0]+Z*.3+W*(C-.06),de=L[1]+ct*.3+j*(C-.06),Et=R[0]-Z*.3+W*(C-.06),Vt=R[1]-ct*.3+j*(C-.06);l0(m,me(ee,v0,de),me(Et,v0,Vt),.024,.024,6),l0(m,me(ee,H0,de),me(Et,H0,Vt),.016,.016,6);const q0=Math.floor((rt-.6)/.28);for(let G0=0;G0<=q0;G0++){const Ut=G0/q0,y0=gt(ee,Et,Ut),Y0=gt(de,Vt,Ut),b0=G0%12===0?.02:.01;l0(m,me(y0,Qt,Y0),me(y0,v0,Y0),b0,b0,4)}for(let G0=0;G0<=F;G0++){const Ut=.8+G0*Wt,y0=L[0]+Z*Ut+W*(C*.48),Y0=L[1]+ct*Ut+j*(C*.48);if(Lt(e,y0,Y0,Z,ct,.2,C*.94,Qt,Qt+2.68),Lt(n,y0,Y0,Z,ct,.05,C*.75,Qt+.06,Qt+2.55),G0<F){const b0=.8+(G0+.5)*Wt,E0=L[0]+Z*b0,d0=L[1]+ct*b0,a0=Wt*.74;Lt(h,E0+W*.018,d0+j*.018,Z,ct,Wt-.22,.035,Qt,Qt+2.64),Lt(u,E0+W*.032,d0+j*.032,Z,ct,a0+.04,.04,Qt+.01,Qt+2.24),Lt(p,E0+W*.056,d0+j*.056,Z,ct,a0-.04,.025,Qt+.04,Qt+2.19),Lt(l,E0+W*.072,d0+j*.072,Z,ct,a0+.06,.055,Qt+2.18,Qt+2.25),Lt(l,E0+W*.072,d0+j*.072,Z,ct,a0+.06,.055,Qt,Qt+.05);for(const Ot of[-.5,-.16,.16,.5])Lt(l,E0+Z*(Ot*a0)+W*.074,d0+ct*(Ot*a0)+j*.074,Z,ct,.052,.055,Qt+.04,Qt+2.2)}}}const $t=(L[0]+R[0])*.5+W*(C*.52),Ft=(L[1]+R[1])*.5+j*(C*.52);Lt(e,$t,Ft,Z,ct,rt-.15,C+.12,M-.26,M),Lt(h,$t,Ft,Z,ct,rt-.3,C,M-.29,M-.255)},I=[-20.86,10.89],q=[11.55,48.76],_=Math.hypot(q[0]-I[0],q[1]-I[1]);A(I,q,-37.87/_,(q[0]-I[0])/_,11,1.65);const P=[-20,10.16],G=[-9.34,1.2],E=Math.hypot(G[0]-P[0],G[1]-P[1]);A(P,G,(G[1]-P[1])/E,-10.66/E,3,1.35)}}function pf(t,s,e){const n=s(t.plaster),c=s(t.base.terracotta),o=s(t.base.ironBlack),a=s(t.base.steel),h=s(t.base.painted),u=s(t.base.timberDark),g=s(t.base.awning);{const[m,p]=Mn.tower.centre,l=Mn.tower.turn*Math.PI/180,r=Math.cos(l),d=Math.sin(l),f=Es(Mn.tower.top),i=zt(m,p),w=i-.55,b=2.7*.5,x=2.15*.5,z=(E,L,R)=>[m+E*r-L*d,R,p+E*d+L*r],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([E,L])=>z(E*b,L*b,w)),M=y.map(([E,L])=>z(E*x,L*x,f));for(let E=0;E<4;E++){const L=(E+1)%4;e.quadUV(S[L],S[E],M[E],M[L],[0,w-i],[2.7,w-i],[2.42,f-i],[.28,f-i])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),Lt(n,m,p,r,d,1.85,1.85,w,f-.12,i),Lt(e,m,p,r,d,2.3,2.3,f-.16,f+.06);const k=f-1.56,A=f-.34,I=((k+A)*.5-w)/(f-w),q=gt(b,x,I),_=[{nx:d,nz:-r,tx:r,tz:d},{nx:r,nz:d,tx:-d,tz:r},{nx:-d,nz:r,tx:-r,tz:-d},{nx:-r,nz:-d,tx:d,tz:-r}];for(const E of _)for(const L of[-.36,0,.36]){const R=m+E.nx*(q+.012)+E.tx*L,W=p+E.nz*(q+.012)+E.tz*L;Lt(o,R+E.nx*.008,W+E.nz*.008,E.tx,E.tz,.13,.036,k,A);for(const j of[-1,1])Lt(e,R+E.tx*(j*.088)+E.nx*.032,W+E.tz*(j*.088)+E.nz*.032,E.tx,E.tz,.048,.075,k-.04,A+.04);Lt(e,R+E.nx*.034,W+E.nz*.034,E.tx,E.tz,.224,.078,A,A+.05),Lt(e,R+E.nx*.034,W+E.nz*.034,E.tx,E.tz,.224,.078,k-.05,k)}const P=f+2.85;Lt(a,m,p,r,d,.24,.24,f+.04,f+.12),l0(a,me(m,f+.06,p),me(m,P,p),.032,.018,8);const G=(E,L,R,W,j)=>{const F=-R,C=L;l0(a,me(m-L*W*.4,E,p-R*W*.4),me(m+L*W*.6,E,p+R*W*.6),.014,.012,6);for(let Q=0;Q<j;Q++){const et=Q/(j-1),rt=m+L*gt(-W*.38,W*.56,et),Z=p+R*gt(-W*.38,W*.56,et),ct=gt(.44,.19,et);l0(a,me(rt-F*ct,E,Z-C*ct),me(rt+F*ct,E,Z+C*ct),.009,.009,5)}};G(f+1.88,r,d,1.35,6),G(f+2.58,-d,r,1.05,5)}{const m=y1.ninetyMiles,p=m.ring,l=Es(m.top),r=Xs(p);fs(e,e,p,r-.55,l,[],r),da(n,p,r-.55,l,.14);const d=Bs(Rs(p),!0);for(let E=0;E<d.length;E++){const L=d[E],R=d[(E+1)%d.length];co(e,L,R,.28,l,l,.08)}const f=p[0],i=p[1],w=i[0]-f[0],b=i[1]-f[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=pa(p);let k=b/x,A=-w/x;((f[0]+i[0])*.5-S)*k+((f[1]+i[1])*.5-M)*A<0&&(k=-k,A=-A);const I=y1.sign,q=f[0]+z*I.along,_=f[1]+y*I.along;zn(t,s,"90miles",q,_,k,A,l-I.below-I.height*.5,I.width,I.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let E=0;E+1<P.length;E++){const L=P[E],R=P[E+1],W=zt(L[0],L[1]),j=zt(R[0],R[1]),F=G[E];Oe(e,L,R,.26,W-.55,W+F,j-.55,j+F,Math.min(W,j)),co(e,L,R,.32,W+F,j+F,.07),Eo(n,L,R,.26,W-.55,W+F,j-.55,j+F);const C=R[0]-L[0],Q=R[1]-L[1],et=Math.hypot(C,Q),rt=C/et,Z=Q/et,ct=Z,mt=-rt,Wt=(L[0]+R[0])*.5,$t=(L[1]+R[1])*.5,Ft=(W+j)*.5;if(E===0){Lt(o,Wt+ct*.132,$t+mt*.132,rt,Z,1.42,.045,Ft-.08,Ft+2.1);for(const de of[-1,1])Lt(h,Wt+rt*(de*.33)+ct*.15,$t+Z*(de*.33)+mt*.15,rt,Z,.62,.036,Ft-.02,Ft+2.04);Lt(e,Wt+ct*.165,$t+mt*.165,rt,Z,1.56,.075,Ft+2.1,Ft+2.2);const Qt=1.45,f0=.98,i0=[Wt-rt*Qt+ct*.14,$t-Z*Qt+mt*.14],H0=[Wt+rt*Qt+ct*.14,$t+Z*Qt+mt*.14],v0=[H0[0]+ct*f0,H0[1]+mt*f0],ee=[i0[0]+ct*f0,i0[1]+mt*f0];es(g,[he(i0[0],Ft+2.38,i0[1]),he(H0[0],Ft+2.38,H0[1]),he(v0[0],Ft+2.04,v0[1]),he(ee[0],Ft+2.04,ee[1])],.055),Oe(g,ee,v0,.035,Ft+1.88,Ft+2.04),l0(o,me(ee[0],Ft+2,ee[1]),me(v0[0],Ft+2,v0[1]),.018,.018,6);for(const[de,Et]of[[i0,ee],[H0,v0]])l0(o,me(de[0],Ft+2.06,de[1]),me(Et[0],Ft+2,Et[1]),.014,.014,6),l0(o,me(de[0],Ft+1.72,de[1]),me(Et[0],Ft+2,Et[1]),.012,.012,6)}else E===1&&(Lt(o,Wt+ct*.132,$t+mt*.132,rt,Z,1.08,.05,Ft-.08,Ft+1.92),Lt(u,Wt+ct*.15,$t+mt*.15,rt,Z,.98,.04,Ft-.02,Ft+1.88))}}{const m=y1.gardenWall,p=m.points;for(let l=0;l+1<p.length;l++){const r=p[l],d=p[l+1],f=zt(r[0],r[1]),i=zt(d[0],d[1]);Oe(e,r,d,m.thickness,f-.45,f+m.height,i-.45,i+m.height,Math.min(f,i)),co(e,r,d,m.thickness+.06,f+m.height,i+m.height,.07),Eo(n,r,d,m.thickness,f-.45,f+m.height,i-.45,i+m.height)}for(const l of[p[0],p[p.length-1]]){const r=zt(l[0],l[1]);Lt(e,l[0],l[1],1,0,.34,.34,r-.45,r+m.height+.12,r),Lt(c,l[0],l[1],1,0,.4,.4,r+m.height+.12,r+m.height+.18)}}}function uf(t,s,e){const n=s(t.plaster),c=s(t.base.terracotta),o=s(t.concrete),a=s(t.sandstone),h=s(t.base.ironGreen),u=s(t.base.ironBlack),g=s(t.base.painted);{const p=Mn.eastTerrace,l=p.ring,r=[l[2],l[1],l[0]];for(let W=0;W+1<r.length;W++){const j=r[W],F=r[W+1],C=Math.hypot(F[0]-j[0],F[1]-j[1]),Q=Math.max(1,Math.round(C/5));for(let et=0;et<Q;et++){const rt=[gt(j[0],F[0],et/Q),gt(j[1],F[1],et/Q)],Z=[gt(j[0],F[0],(et+1)/Q),gt(j[1],F[1],(et+1)/Q)],ct=zt(rt[0],rt[1]),mt=zt(Z[0],Z[1]);Oe(e,rt,Z,p.wallThickness,ct-.35,ct+p.wallHeight,mt-.35,mt+p.wallHeight,Math.min(ct,mt)),co(c,rt,Z,p.wallThickness+.08,ct+p.wallHeight,mt+p.wallHeight,.07),Eo(n,rt,Z,p.wallThickness,ct-.35,ct+p.wallHeight,mt-.35,mt+p.wallHeight)}}const d=Xs(l);fs(o,o,l,d-.3,d+.14);const f=Xr.buildings.find(W=>W.id==="6465801UF1366N_part3"),i=l[3],w=l[4],x=(zt(i[0],i[1])+zt(w[0],w[1]))*.5+3.6;if(f){const W=Xs(f.ring);fs(e,e,f.ring,W-.35,x,[],W),da(n,f.ring,W-.35,x,.14)}const z=w[0]-i[0],y=w[1]-i[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,I=M,q=1.8,_=.2,P=[i[0]-M*.2,i[1]-k*.2],G=[w[0]+M*.2,w[1]+k*.2],E=[G[0]+A*q,G[1]+I*q],L=[P[0]+A*q,P[1]+I*q];es(n,[he(P[0],x,P[1]),he(L[0],x,L[1]),he(E[0],x,E[1]),he(G[0],x,G[1])],_);const R=x-_;for(let W=.9;W<=S-.5;W+=2.6){const j=[i[0]+M*W-A*.08,i[1]+k*W-I*.08],F=[i[0]+M*W+A*(q-.14),i[1]+k*W+I*(q-.14)];Oe(n,j,F,.22,R-.34,R+.02,R-.22,R+.02)}}const m=Qs(34.65,-2.78);{const p=kr.points,l=[p[0],p[1],m],r=kr.thickness,d=(f,i,w,b,x,z,y)=>{const S=zt(f[0],f[1])+.12,M=f[0]+b*(r*.5),k=f[1]+x*(r*.5);Lt(u,M+b*.012,k+x*.012,i,w,z+.08,.03,S-.04,S+y+.04),Lt(e,M+b*.04,k+x*.04,i,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){Lt(e,M+i*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,i,w,.09,.07,S-.04,S+y+.06);const I=M+i*(A*z*.25)+b*.025,q=k+w*(A*z*.25)+x*.025;Lt(g,I,q,i,w,z*.47,.035,S,S+y);for(const[_,P]of[[.14,y*.44],[y*.52,y-.14]])Lt(u,I+b*.018,q+x*.018,i,w,z*.34,.012,S+_,S+P),Lt(g,I+b*.022,q+x*.022,i,w,z*.3,.014,S+_+.025,S+P-.025)}Lt(u,M+b*.044,k+x*.044,i,w,.018,.012,S,S+y)};for(let f=0;f+1<l.length;f++){const i=l[f],w=l[f+1],b=w[0]-i[0],x=w[1]-i[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let I=0;I<A;I++){const q=[gt(i[0],w[0],I/A),gt(i[1],w[1],I/A)],_=[gt(i[0],w[0],(I+1)/A),gt(i[1],w[1],(I+1)/A)],P=zt((q[0]+_[0])*.5,(q[1]+_[1])*.5),G=f===1&&I===A-1?2.38:f===1?2.22:2.12,E=P+G,L=Math.min(zt(q[0],q[1]),zt(_[0],_[1]));Oe(e,q,_,r,L-.45,E,L-.45,E,L),co(e,q,_,r+.08,E,E,.08),Eo(n,q,_,r,L-.45,E);const R=zt(q[0],q[1]);Lt(e,q[0]+M*.09,q[1]+k*.09,y,S,.38,r+.2,R-.45,E+.1,R),Lt(e,q[0]+M*.09,q[1]+k*.09,y,S,.44,r+.26,E+.1,E+.16)}if(f===l.length-2){const I=zt(w[0],w[1]),q=2.46;Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,r+.24,I-.45,I+q,I),Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,r+.3,I+q,I+q+.08,I);const _=[w[0]-M*4.2,w[1]-k*4.2],P=zt(_[0],_[1]);Oe(e,w,_,.28,I-.45,I+2.25,P-.45,P+2.25,Math.min(I,P)),co(e,w,_,.34,I+2.25,P+2.25,.07),Eo(n,w,_,.28,I-.45,I+2.25,P-.45,P+2.25)}f===1&&(d([gt(i[0],w[0],.72),gt(i[1],w[1],.72)],y,S,M,k,1.62,1.98),d([gt(i[0],w[0],.28),gt(i[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const p=Qs(35.65,-2.92),l=[m,p,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,d=1.38;for(let f=0;f+1<l.length;f++){const i=l[f],w=l[f+1],b=zt(i[0],i[1]),x=zt(w[0],w[1]),z=Math.min(b,x);Oe(a,i,w,.34,b-.4,b+r,x-.4,x+r,z),co(o,i,w,.4,b+r,x+r,.06);const y=Math.hypot(w[0]-i[0],w[1]-i[1]),S=b+r+.06+d,M=x+r+.06+d,k=b+r+.14,A=x+r+.14;l0(h,me(i[0],S,i[1]),me(w[0],M,w[1]),.022,.022,6),l0(h,me(i[0],k,i[1]),me(w[0],A,w[1]),.018,.018,6);const I=Math.max(1,Math.round(y/2.2));for(let _=0;_<=I;_++){const P=_/I,G=gt(i[0],w[0],P),E=gt(i[1],w[1],P),L=gt(b+r+.04,x+r+.04,P),R=gt(S+.04,M+.04,P);Lt(h,G,E,1,0,.055,.055,L,R)}const q=Math.max(2,Math.floor(y/.15));for(let _=1;_<q;_++){const P=_/q,G=gt(i[0],w[0],P),E=gt(i[1],w[1],P),L=gt(k,A,P),R=gt(S,M,P);l0(h,me(G,L,E),me(G,R,E),.01,.01,4)}}}}function mf(t,s,e){const n=s(t.plaster),c=s(t.base.roof),o=s(t.base.terracotta),a=s(t.concrete),h=s(t.greyBin),u=s(t.base.glass),g=s(t.base.timberDark),m=s(t.base.timber),p=s(t.azulejo),l=s(t.base.ironBlack),r=s(t.base.ironGreen),d=s(t.base.steel),f=s(t.base.lawn),i=Xr.buildings;for(const w of i){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Qh.has(w.id)||tf.has(w.id))continue;const b=Rs(w.ring);if(b.length<3||Math.abs(hs(b))<1)continue;const[x,z,y,S]=si(b),[M,k]=pa(b),A=M>=-118&&y>=-118,I=M>=-136&&k<=-25;if(!A&&!I||x>44||S<-85||z>106)continue;const q=Xs(b),_=zt(M,k),P=w.floors>=5,G=w.id==="6364501UF1366S_part5",E=w.id==="6365201UF1366N_part2",L=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",W=P?Io(w.floors,5,11)*3.05:L?3.45:w.floors===1?3.25:6.15,j=_+W,F=G||L||R,C=L||R||G||E||P,Q=C?e:n;if(fs(Q,P?a:F?Q:c,b,q-.45,j,w.holes??[],q),C&&da(n,b,q-.45,j,.14),P){const et=Bs(b,!0);for(let rt=0;rt<et.length;rt++){const Z=et[rt],ct=et[(rt+1)%et.length];Oe(e,Z,ct,.34,j-.05,j+.7),co(e,Z,ct,.4,j+.7,j+.7,.07);const mt=ct[0]-Z[0],Wt=ct[1]-Z[1],$t=Math.hypot(mt,Wt);if($t<4.5)continue;const Ft=mt/$t,Qt=Wt/$t,f0=Wt/$t,i0=-mt/$t,H0=Math.min(w.floors,10),v0=1.25,ee=Math.max(2,Math.floor(($t-1.2)/3.8)),de=($t-1.2)/ee;for(let Et=1;Et<H0;Et++){const Vt=_+Et*3.05;Lt(e,(Z[0]+ct[0])*.5+f0*(v0*.5),(Z[1]+ct[1])*.5+i0*(v0*.5),Ft,Qt,$t-.5,v0,Vt-.2,Vt+.04),Lt(a,(Z[0]+ct[0])*.5+f0*(v0*.5),(Z[1]+ct[1])*.5+i0*(v0*.5),Ft,Qt,$t-.65,v0-.08,Vt-.23,Vt-.195);const q0=Z[0]+Ft*.45+f0*(v0-.06),G0=Z[1]+Qt*.45+i0*(v0-.06),Ut=ct[0]-Ft*.45+f0*(v0-.06),y0=ct[1]-Qt*.45+i0*(v0-.06);l0(d,me(q0,Vt+1.04,G0),me(Ut,Vt+1.04,y0),.022,.022,5),l0(d,me(q0,Vt+.12,G0),me(Ut,Vt+.12,y0),.015,.015,5);const Y0=Math.max(4,Math.floor(($t-.9)/.55));for(let b0=0;b0<=Y0;b0++){const E0=b0/Y0,d0=gt(q0,Ut,E0),a0=gt(G0,y0,E0);l0(d,me(d0,Vt+.04,a0),me(d0,Vt+1.04,a0),.011,.011,4)}for(let b0=0;b0<=ee;b0++){const E0=.6+b0*de;if(Lt(e,Z[0]+Ft*E0+f0*(v0*.48),Z[1]+Qt*E0+i0*(v0*.48),Ft,Qt,.18,v0*.92,Vt+.04,Vt+2.86),b0<ee){const d0=.6+(b0+.5)*de,a0=Z[0]+Ft*d0,Ot=Z[1]+Qt*d0,Zt=de*.72;Lt(a,a0+f0*.016,Ot+i0*.016,Ft,Qt,de-.2,.032,Vt+.04,Vt+2.8),Lt(l,a0+f0*.03,Ot+i0*.03,Ft,Qt,Zt,.036,Vt+.06,Vt+2.26),Lt(u,a0+f0*.052,Ot+i0*.052,Ft,Qt,Zt-.08,.024,Vt+.1,Vt+2.22),Lt(g,a0+f0*.066,Ot+i0*.066,Ft,Qt,Zt+.04,.045,Vt+2.2,Vt+2.27);for(const it of[-.5,0,.5])Lt(g,a0+Ft*(it*Zt)+f0*.066,Ot+Qt*(it*Zt)+i0*.066,Ft,Qt,.05,.045,Vt+.08,Vt+2.22)}}}}}else{const et=Bs(b,!0);if(F)for(let rt=0;rt<et.length;rt++){const Z=et[rt],ct=et[(rt+1)%et.length];Oe(e,Z,ct,.28,j-.05,j+.34),co(e,Z,ct,.34,j+.34,j+.34,.07)}else sf(c,o,b,j,w.holes??[]);for(let rt=0;rt<et.length;rt++){if(G&&(rt===4||rt===8||rt===19)||E&&(rt===0||rt===6)||L||R)continue;const Z=et[rt],ct=et[(rt+1)%et.length],mt=ct[0]-Z[0],Wt=ct[1]-Z[1],$t=Math.hypot(mt,Wt);if($t<3.6)continue;const Ft=(Z[0]+ct[0])*.5,Qt=(Z[1]+ct[1])*.5;if(Ft<-122||Ft>34||Qt<-75||Qt>92)continue;const f0=mt/$t,i0=Wt/$t,H0=Wt/$t,v0=-mt/$t,ee=zt(Ft,Qt),de=Math.min(3,Math.max(1,Math.floor(($t-1.2)/3.4)));for(let Et=0;Et<de;Et++){const Vt=(Et+.5)/de,q0=gt(Z[0],ct[0],Vt),G0=gt(Z[1],ct[1],Vt),Ut=zt(q0,G0);Hi(t,s,q0,G0,f0,i0,H0,v0,Ut+1.05,1.05,1.2,!0),w.floors>=2&&Hi(t,s,q0,G0,f0,i0,H0,v0,Ut+3.95,1.05,1.2,!0)}$t>5&&rt===0&&fa(t.base.timberDark,t.base.ceramicWhite,s,Z[0]+f0*.75,Z[1]+i0*.75,f0,i0,H0,v0,ee+1.55,.24,.18,.025)}if(L){const rt=et[0],Z=et[1],ct=Z[0]-rt[0],mt=Z[1]-rt[1],Wt=Math.hypot(ct,mt)||1,$t=ct/Wt,Ft=mt/Wt,Qt=mt/Wt,f0=-ct/Wt;{const i0=gt(rt[0],Z[0],.84),H0=gt(rt[1],Z[1],.84),v0=zt(i0,H0),ee=1.02,de=2.08;Lt(l,i0+Qt*.02,H0+f0*.02,$t,Ft,ee+.08,.04,v0-.05,v0+de+.04),Lt(m,i0+Qt*.036,H0+f0*.036,$t,Ft,ee,.04,v0,v0+de);for(const Et of[-.46,0,.46])Lt(g,i0+$t*(Et*ee)+Qt*.056,H0+Ft*(Et*ee)+f0*.056,$t,Ft,.045,.018,v0+.02,v0+de-.02);Lt(d,i0-$t*.36+Qt*.068,H0-Ft*.36+f0*.068,$t,Ft,.03,.035,v0+.98,v0+1.12),fa(t.base.ironBlack,t.base.ceramicWhite,s,i0-$t*.72,H0-Ft*.72,$t,Ft,Qt,f0,v0+1.56,.22,.16,.02),Lt(l,i0-$t*.72+Qt*.08,H0-Ft*.72+f0*.08,$t,Ft,.14,.14,v0+1.78,v0+2.04)}{const i0=gt(rt[0],Z[0],.48),H0=gt(rt[1],Z[1],.48);_a(t,s,i0,H0,$t,Ft,Qt,f0,zt(i0,H0)+1.02,1.56,1.16,.16);const v0=gt(rt[0],Z[0],.16),ee=gt(rt[1],Z[1],.16);_a(t,s,v0,ee,$t,Ft,Qt,f0,zt(v0,ee)+1.04,.9,1.08,.24)}{const i0=gt(rt[0],Z[0],.52)-Qt*1.4,H0=gt(rt[1],Z[1],.52)-f0*1.4,v0=2.45;Lt(e,i0,H0,$t,Ft,3.6,3.2,j-.1,j+v0,_),Lt(n,i0,H0,$t,Ft,3.3,2.9,j-.1,j+v0-.08,_),Lt(e,i0,H0,$t,Ft,3.74,3.34,j+v0,j+v0+.07,_),_a(t,s,i0+Qt*1.6,H0+f0*1.6,$t,Ft,Qt,f0,j+.72,.78,1.02,.32)}if(et.length>=8){const i0=et[7],H0=et[0],v0=H0[0]-i0[0],ee=H0[1]-i0[1],de=Math.hypot(v0,ee)||1,Et=v0/de,Vt=ee/de,q0=ee/de,G0=-v0/de,Ut=(i0[0]+H0[0])*.5,y0=(i0[1]+H0[1])*.5;_a(t,s,Ut,y0,Et,Vt,q0,G0,zt(Ut,y0)+1.05,1.15,1.12,.22)}}if(R)for(let rt=0;rt<et.length;rt++){const Z=et[rt],ct=et[(rt+1)%et.length],mt=ct[0]-Z[0],Wt=ct[1]-Z[1],$t=Math.hypot(mt,Wt);if($t<3)continue;const Ft=mt/$t,Qt=Wt/$t,f0=Wt/$t,i0=-mt/$t;if(f0<.25&&i0>-.25)continue;const H0=(Z[0]+ct[0])*.5,v0=(Z[1]+ct[1])*.5,ee=zt(H0,v0);_a(t,s,H0,v0,Ft,Qt,f0,i0,ee+3.85,1.05,1.18,.24)}if(E){const rt=la.southGableWall,[Z,ct]=rt.wallStart,[mt,Wt]=rt.wallEnd,$t=mt-Z,Ft=Wt-ct,Qt=Math.hypot($t,Ft)||1,f0=$t/Qt,i0=Ft/Qt,H0=Ft/Qt,v0=-$t/Qt,ee=-H0,de=-v0,Et=s(t.base.painted),Vt=rt.window,q0=gt(Z,mt,Vt.t),G0=gt(ct,Wt,Vt.t),Ut=zt(q0,G0),y0=Vt.width*.5,Y0=Ut+Vt.sillHeight,b0=Ut+Vt.springHeight,E0=Vt.archTopHeight-Vt.springHeight,d0=10;for(let Zt=0;Zt<d0;Zt++){const it=-y0+Vt.width*Zt/d0,wt=-y0+Vt.width*(Zt+1)/d0,St=(it+wt)*.5,At=wt-it+.004,Dt=St/y0,It=b0+E0*Math.sqrt(Math.max(0,1-Dt*Dt));Lt(u,q0+f0*St+H0*.015,G0+i0*St+v0*.015,f0,i0,At,.03,Y0+.01,It);const Ct=y0+.07,s0=St/Ct,h0=b0+(E0+.08)*Math.sqrt(Math.max(0,1-s0*s0));Lt(e,q0+f0*St+H0*.025,G0+i0*St+v0*.025,f0,i0,At+.012,.05,It,h0)}Lt(e,q0+H0*.045,G0+v0*.045,f0,i0,Vt.width+.14,.09,Y0-.05,Y0+.01);const a0=Vt.grilleDepth,Ot=b0+.04;for(let Zt=0;Zt<Vt.verticalBars;Zt++){const it=gt(-y0,y0,Zt/(Vt.verticalBars-1)),wt=q0+f0*it+H0*a0,St=G0+i0*it+v0*a0;l0(l,me(wt,Y0+.01,St),me(wt,Ot,St),.01,.01,6)}for(let Zt=0;Zt<Vt.horizontalBars;Zt++){const it=gt(Y0+.06,Ot-.06,Zt/(Vt.horizontalBars-1));l0(l,me(q0-f0*(y0+.015)+H0*a0,it,G0-i0*(y0+.015)+v0*a0),me(q0+f0*(y0+.015)+H0*a0,it,G0+i0*(y0+.015)+v0*a0),.011,.011,6)}for(const Zt of[-1,1])for(const it of[Y0+.12,Ot-.1]){const wt=q0+f0*(Zt*y0),St=G0+i0*(Zt*y0);l0(l,me(wt,it,St),me(wt+H0*a0,it,St+v0*a0),.009,.009,5)}{const Zt=gt(Z,mt,.91),it=gt(ct,Wt,.91),wt=zt(Zt,it),St=wt+.44,At=wt+1.04;Lt(Et,Zt+H0*.011,it+v0*.011,f0,i0,.44,.022,St-.01,At+.01),Lt(l,Zt+H0*.014,it+v0*.014,f0,i0,.38,.024,St+.025,At-.025),Lt(Et,Zt+H0*.018,it+v0*.018,f0,i0,.35,.028,St+.038,At-.038),Lt(d,Zt-f0*.12+H0*.033,it-i0*.12+v0*.033,f0,i0,.03,.01,(St+At)*.5-.028,(St+At)*.5+.028)}{const Zt=rt.downpipe,it=gt(Z,mt,Zt.t)+H0*Zt.offsetFromWall,wt=gt(ct,Wt,Zt.t)+v0*Zt.offsetFromWall,St=zt(it,wt);l0(Et,me(it,St+Zt.bottomHeight,wt),me(it,St+Zt.topHeight,wt),Zt.radius,Zt.radius,10),l0(Et,me(it,St+Zt.topHeight-.1,wt),me(it,St+Zt.topHeight+.02,wt),Zt.radius*1.15,Zt.radius*1.55,10);for(const At of[.14,.52,.88]){const Dt=St+gt(Zt.bottomHeight,Zt.topHeight,At);l0(Et,me(it,Dt-.015,wt),me(it,Dt+.015,wt),Zt.radius*1.18,Zt.radius*1.18,10)}}for(let it=0;it<6;it++){const wt=[gt(Z,mt,it/6)+H0*.015,gt(ct,Wt,it/6)+v0*.015],St=[gt(Z,mt,(it+1)/6)+H0*.015,gt(ct,Wt,(it+1)/6)+v0*.015],At=zt(wt[0],wt[1]),Dt=zt(St[0],St[1]);Oe(h,wt,St,.03,At-.06,At+.14,Dt-.06,Dt+.14,Math.min(At,Dt))}{const Zt=[Z+ee*.14,ct+de*.14],it=[mt+ee*.14,Wt+de*.14];co(e,Zt,it,.34,j+.06,j+.06,.14);const wt=Math.floor((Qt-.6)/.22);for(let St=0;St<=wt;St++){const At=.04+.92*(St/Math.max(1,wt)),Dt=gt(Z,mt,At),It=gt(ct,Wt,At);l0(o,me(Dt+ee*.24,j+.14,It+de*.24),me(Dt+ee*.95,j+.34,It+de*.95),.085,.08,6)}}{const Zt=gt(Z,mt,.56)+ee*1.15,it=gt(ct,Wt,.56)+de*1.15,wt=j-.05,St=j+1.08;Lt(e,Zt,it,f0,i0,1.18,.64,wt,St,_),Lt(n,Zt,it,f0,i0,.9,.36,wt,St-.08,_),Lt(e,Zt,it,f0,i0,1.24,.7,St-.08,St+.04,_);const At=St+.04,Dt=At+.36,It=.44,Ct=.52;Lt(l,Zt,it,f0,i0,It*.62,Ct*.78,At,At+.22);const s0=6;for(let h0=0;h0<s0;h0++){const B0=h0/s0,S0=(h0+1)/s0,yt=(B0+S0)*.5,qt=It*(1-yt*.85),Bt=gt(At,Dt,B0),m0=gt(At,Dt,S0)+.015;for(const Nt of[-1,1]){const t0=Nt*(qt*.5);Lt(o,Zt+f0*t0,it+i0*t0,f0,i0,.075,Ct,Bt,m0)}}l0(o,me(Zt-ee*(Ct*.52),Dt+.02,it-de*(Ct*.52)),me(Zt+ee*(Ct*.52),Dt+.02,it+de*(Ct*.52)),.055,.055,6)}{const Zt=He(136.15,-1.9),it=He(139.55,-1.9),wt=He(136.15,-4.1),St=He(139.55,-4.1),At=.44,Dt=zt(Zt[0],Zt[1]),It=zt(it[0],it[1]),Ct=zt(wt[0],wt[1]);Oe(e,Zt,it,.28,Dt-.35,Dt+At,It-.35,It+At,Math.min(Dt,It)),co(e,Zt,it,.34,Dt+At,It+At,.055),Eo(n,Zt,it,.28,Dt-.35,Dt+At,It-.35,It+At),Oe(e,Zt,wt,.28,Dt-.35,Dt+At,Ct-.35,Ct+At,Math.min(Dt,Ct)),co(e,Zt,wt,.34,Dt+At,Ct+At,.055),Eo(n,Zt,wt,.28,Dt-.35,Dt+At,Ct-.35,Ct+At);const s0=Math.min(Dt,It,Ct)+At-.04;fs(f,f,[Zt,it,St,wt],s0-.35,s0);const[h0,B0]=la.junctionLantern.at,S0=zt(h0,B0);Lt(e,h0,B0,f0,i0,.54,.54,S0-.3,S0+At+.02,S0),Lt(r,h0,B0,f0,i0,.28,.28,S0+At+.01,S0+At+.06);for(const yt of[-.1,.1])for(const qt of[-.1,.1]){const Bt=h0+f0*yt-i0*qt,m0=B0+i0*yt+f0*qt;l0(d,me(Bt,S0+At+.05,m0),me(Bt,S0+At+.085,m0),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,I=gt(w[0],b[0],.72),q=gt(w[1],b[1],.72),_=zt(I,q),P=2.6,G=.55,E=_+2.05,L=.98;for(const v0 of[-1,1]){const ee=I+S*(v0*(L+.24))+k*(G*.5),de=q+M*(v0*(L+.24))+A*(G*.5);Lt(e,ee,de,S,M,.48,G,_-.3,_+3.2,_)}const R=10;for(let v0=0;v0<R;v0++){const ee=gt(-L,L,v0/R),de=gt(-L,L,(v0+1)/R),Et=(ee+de)*.5,Vt=E+Math.sqrt(Math.max(0,L*L-Et*Et));Lt(e,I+S*Et+k*(G*.5),q+M*Et+A*(G*.5),S,M,de-ee+.02,G,Vt,_+3.2,_)}Lt(e,I+k*(G*.52),q+A*(G*.52),S,M,P+.14,G+.1,_+3.18,_+3.3,_),Lt(u,I+k*.06,q+A*.06,S,M,1.72,.05,_+.04,_+2.38),Lt(g,I+k*.09,q+A*.09,S,M,.07,.06,_+.04,_+2.38),Lt(g,I+k*.09,q+A*.09,S,M,1.8,.06,_+2.36,_+2.44);for(const v0 of[-1,1])Lt(g,I+S*(v0*.88)+k*.09,q+M*(v0*.88)+A*.09,S,M,.07,.06,_+.04,_+2.38);zn(t,s,"comunidad",I+k*G,q+A*G,k,A,_+2.94,2.3,.56,.026,t.base.timberDark,.02);const W=gt(w[0],b[0],.48),j=gt(w[1],b[1],.48),F=zt(W,j);zn(t,s,"oficinas-board",W,j,k,A,F+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[v0,ee,de,Et]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Vt=gt(w[0],b[0],v0),q0=gt(w[1],b[1],v0),G0=zt(Vt,q0);Lt(u,Vt+k*.03,q0+A*.03,S,M,ee-.14,.04,G0+de+.06,G0+Et-.06),Lt(g,Vt+k*.05,q0+A*.05,S,M,ee,.06,G0+Et-.08,G0+Et),Lt(g,Vt+k*.05,q0+A*.05,S,M,ee,.06,G0+de,G0+de+.08);for(const Ut of[-1,1])Lt(g,Vt+S*(Ut*(ee*.5-.04))+k*.05,q0+M*(Ut*(ee*.5-.04))+A*.05,S,M,.08,.06,G0+de,G0+Et);Lt(e,Vt+k*.16,q0+A*.16,S,M,ee+.36,.26,G0+Et+.04,G0+Et+.16,G0)}const C=[-49.37,46.04],Q=[-45.29,43.53],et=Q[0]-C[0],rt=Q[1]-C[1],Z=Math.hypot(et,rt),ct=et/Z,mt=rt/Z,Wt=mt,$t=-ct,Ft=gt(C[0],Q[0],.5),Qt=gt(C[1],Q[1],.5),f0=zt(Ft,Qt);Lt(u,Ft+Wt*.04,Qt+$t*.04,ct,mt,1.45,.05,f0+.05,f0+2.25),Lt(g,Ft+Wt*.06,Qt+$t*.06,ct,mt,1.55,.06,f0+2.22,f0+2.3),Lt(g,Ft+Wt*.06,Qt+$t*.06,ct,mt,.07,.06,f0+.05,f0+2.25),zn(t,s,"comunidad",Ft,Qt,Wt,$t,f0+2.86,2.45,.56,.03,t.base.timberDark,.02);const i0=-47.6,H0=35.8;af(t,s,i0,H0,-.45,-.89,zt(i0,H0)+.04)}{const w=pn.frame.origin,b=pn.frame.toward,x=We(w,[b[0]-w[0],b[1]-w[1]]),z=(P,G)=>ft(x,P,-G),y=x.ax,S=x.az,M=.62,k=1.05,A=pn.wall.thickness,I=pn.wall.pierWidth,q=(P,G)=>{const[E,L]=z(P,G),R=zt(E,L);Lt(n,E,L,y,S,I,I,R-.28,R+k,R),Lt(n,E,L,y,S,I+.06,I+.06,R+k,R+k+.05)},_=(P,G,E,L,R,W)=>{const j=z(P,G),F=z(E,L);if(Math.hypot(F[0]-j[0],F[1]-j[1])<.15)return;const C=zt(j[0],j[1]),Q=zt(F[0],F[1]);Oe(n,j,F,W,C-.28,C+R,Q-.28,Q+R,Math.min(C,Q)),co(n,j,F,W+.05,C+R,Q+R,.05)};for(const P of pn.patios){const G=P.kind==="verge",E=G?pn.wall.vergeHeight:M,L=G?pn.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[W,j]=R;W-P.s0>.35&&_(P.s0,P.oFront,W-I*.4,P.oFront,E,L),P.s1-j>.35&&_(j+I*.4,P.oFront,P.s1,P.oFront,E,L),q(W,P.oFront),q(j,P.oFront);const F=z(W+I*.45,P.oFront),C=z(j-I*.45,P.oFront),Q=Math.min(zt(F[0],F[1]),zt(C[0],C[1]));if(Math.hypot(C[0]-F[0],C[1]-F[1])>.3){Oe(g,F,C,.045,Q+.22,Q+.29),Oe(g,F,C,.045,Q+.78,Q+.85);const rt=7;for(let Z=0;Z<rt;Z++){const ct=(Z+.5)/rt,mt=gt(F[0],C[0],ct),Wt=gt(F[1],C[1],ct);Lt(m,mt,Wt,y,S,.065,.032,Q+.06,Q+.96)}}}else _(P.s0,P.oFront,P.s1,P.oFront,E,L);if(G||(q(P.s0,P.oFront),q(P.s1,P.oFront)),P.northWall&&_(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&_(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const W=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[j,F]=z(W,P.oFront-.55),C=zt(j,F);Lt(n,j,F,y,S,1.15,.42,C-.22,C+.46,C),Lt(p,j,F,y,S,1.18,.44,C+.46,C+.5)}}}}function vf(t,s){const e=s(ef());rf(t,s,e),lf(t,s,e),hf(t,s,e),ff(t,s,e),df(t,s,e),pf(t,s,e),uf(t,s,e),mf(t,s,e)}const pl=()=>fe({key:"e1-clay",surface:z2+`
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
}`});function An(t,s,e,n,c){(e[2]-s[2])*(c[0]-s[0])-(e[0]-s[0])*(c[2]-s[2])>=0?t.quad(s,e,n,c):t.quad(s,c,n,e)}function Ec(t,s,e,n,c,o,a,h,u){(e[2]-s[2])*(c[0]-s[0])-(e[0]-s[0])*(c[2]-s[2])>=0?t.quadUV(s,e,n,c,o,a,h,u):t.quadUV(s,c,n,e,o,u,h,a)}function ra(t,s,e,n,c,o,a,h,u,g){const m=ua(s,e,c);m[0]*g[0]+m[1]*g[1]+m[2]*g[2]>=0?t.quadUV(s,e,n,c,o,a,h,u):t.quadUV(s,c,n,e,o,u,h,a)}function po(t,s,e,n){const[c,o,a,h]=s,g=(o[2]-c[2])*(h[0]-c[0])-(o[0]-c[0])*(h[2]-c[2])>=0?[c,o,a,h]:[c,h,a,o],m=Math.min(g[0][1],g[1][1],g[2][1],g[3][1]),p=n!==void 0?Math.min(n,m-.02):void 0;es(t,g,Math.max(.02,e),p)}function Cr(t,s,e,n,c,o,a){const h=(e[2]-s[2])*(n[0]-s[0])-(e[0]-s[0])*(n[2]-s[2]);if(Math.abs(h)<1e-8)return;const[u,g,m,p,l,r]=h>0?[s,e,n,c,o,a]:[s,n,e,c,a,o],d=ua(u,g,m),f=t.vertex(u,d,p[0],p[1]),i=t.vertex(g,d,l[0],l[1]),w=t.vertex(m,d,r[0],r[1]);t.tri(f,i,w)}function ac(t,s,e,n){if(t.length<3)return[];const c=[],o=a=>n?a[s]>=e-1e-9:a[s]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],g=o(h),m=o(u);if(g!==m){const p=h[s]-u[s],l=Math.abs(p)>1e-12?(e-u[s])/p:0,r=s===0?1:0,d=[0,0];d[s]=e,d[r]=u[r]+l*(h[r]-u[r]),c.push(d)}g&&c.push(h)}return c}function Uo(t,s,e,n,c=[],o=(a,h)=>[a,h]){const a=f=>f.length>1&&f[0][0]===f[f.length-1][0]&&f[0][1]===f[f.length-1][1]?f.slice(0,-1):[...f],h=a(s);if(h.length<3)return;const u=c.map(a).filter(f=>f.length>=3),g=[...h,...u.flat()],m=j1.triangulateShape(h.map(([f,i])=>new lo(f,i)),u.map(f=>f.map(([i,w])=>new lo(i,w)))),[p,l]=si(h),r=Math.floor(p/e)*e,d=Math.floor(l/e)*e;for(const[f,i,w]of m){const b=[g[f],g[i],g[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-r)/e),k=Math.floor((z-r)/e),A=Math.floor((y-d)/e),I=Math.floor((S-d)/e);for(let q=M;q<=k;q++){const _=r+q*e,P=_+e;let G=ac(b,0,_,!0);if(G=ac(G,0,P,!1),!(G.length<3))for(let E=A;E<=I;E++){const L=d+E*e,R=L+e;let W=ac(G,1,L,!0);if(W=ac(W,1,R,!1),W.length<3)continue;const j=[W[0][0],n(W[0][0],W[0][1]),W[0][1]],F=o(W[0][0],W[0][1]);for(let C=1;C+1<W.length;C++){const Q=W[C],et=W[C+1],rt=[Q[0],n(Q[0],Q[1]),Q[1]],Z=[et[0],n(et[0],et[1]),et[1]];Cr(t,j,rt,Z,F,o(Q[0],Q[1]),o(et[0],et[1]))}}}}}function Oo(t,s,e,n,c,o,a,h,u,g){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),p=Math.max(1,Math.ceil(Math.abs(o-c)/h));for(let l=0;l<m;l++){const r=gt(e,n,l/m),d=gt(e,n,(l+1)/m);for(let f=0;f<p;f++){const i=gt(c,o,f/p),w=gt(c,o,(f+1)/p),[b,x]=ft(s,r,i),[z,y]=ft(s,r,w),[S,M]=ft(s,d,w),[k,A]=ft(s,d,i),I=[b,u(b,x),x],q=[z,u(z,y),y],_=[S,u(S,M),M],P=[k,u(k,A),A],G=g?g(r,i,b,x):[r,i],E=g?g(r,w,z,y):[r,w],L=g?g(d,w,S,M):[d,w],R=g?g(d,i,k,A):[d,i];Ec(t,I,q,_,P,G,E,L,R)}}}function L1(t,s,e=!1){const n=[],c=e?t.length:t.length-1;let o=0;for(let a=0;a<c;a++){const h=t[a],u=t[(a+1)%t.length],g=Math.hypot(u[0]-h[0],u[1]-h[1]);if(g<1e-5)continue;const m=Math.max(1,Math.ceil(g/s));for(let p=0;p<m;p++){const l=p/m;n.push({p:[gt(h[0],u[0],l),gt(h[1],u[1],l)],s:o+g*l})}o+=g}return!e&&t.length>0&&n.push({p:t[t.length-1],s:o}),n}function Uc(t,s){const e=t.length,n=[];for(let c=0;c<e;c++){const o=t[s?(c-1+e)%e:Math.max(0,c-1)],a=t[c],h=t[s?(c+1)%e:Math.min(e-1,c+1)];let u=a[0]-o[0],g=a[1]-o[1];const m=Math.hypot(u,g);m>1e-6&&(u/=m,g/=m);let p=h[0]-a[0],l=h[1]-a[1];const r=Math.hypot(p,l);r>1e-6&&(p/=r,l/=r);let d=m>1e-6&&r>1e-6?u+p:r>1e-6?p:u,f=m>1e-6&&r>1e-6?g+l:r>1e-6?l:g;const i=Math.hypot(d,f)||1;d/=i,f/=i;const w=-f,b=d;let x=1;if(m>1e-6&&r>1e-6){const z=-g,y=u,S=w*z+b*y;x=S>.35?Io(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function Ki(t,s,e,n,c,o,a,h=0,u){const g=L1(s,c,!1);if(g.length<2)return;const m=Uc(g.map(r=>r.p),!1),p=[];for(let r=0;r<=o;r++)p.push(gt(-e,n,r/o));const l=g.map((r,d)=>{const f=m[d];return p.map(i=>{const w=r.p[0]+f.nx*i*f.scale,b=r.p[1]+f.nz*i*f.scale;return[w,a(w,b),b]})});for(let r=0;r+1<l.length;r++){const d=g[r].s,f=g[r+1].s;for(let i=0;i<o;i++){const w=p[i],b=p[i+1];Ec(t,l[r][i],l[r][i+1],l[r+1][i+1],l[r+1][i],[d,w],[d,b],[f,b],[f,w])}if(h>0){const i=u??t,w=l[r][0],b=l[r+1][0],x=m[r],z=[-x.nx,0,-x.nz];ra(i,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[d,0],[f,0],[f,h],[d,h],z);const y=l[r][o],S=l[r+1][o],M=[x.nx,0,x.nz];ra(i,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[d,0],[f,0],[f,h],[d,h],M)}}}function ul(t,s){const e=s.length;if(e<3)return;const n=s.map(({left:c,right:o,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[c[0],a,c[1]],[c[0],u,c[1]],[o[0],u,o[1]],[o[0],a,o[1]]]});for(let c=0;c<e;c++){const o=n[c],a=n[(c+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(o[h],o[u],a[u],a[h])}}}function _s(t,s,e,n,c,o,a,h=.85){const u=L1(s,h,a);if(u.length<(a?3:2))return;const g=u.map(r=>r.p),m=Uc(g,a),p=e*.5,l=g.map((r,d)=>{const f=m[d],i=f.nx*p*f.scale,w=f.nz*p*f.scale,b=[r[0]-i,r[1]-w],x=[r[0]+i,r[1]+w],z=o(b[0],b[1]),y=o(x[0],x[1]),S=Math.min(z,y)-c,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?ul(t,l):G1(t,l)}function Zi(t,s,e,n,c,o){for(let a=0;a<o;a++){const h=a/o*Math.PI*2,u=(a+1)/o*Math.PI*2,g=Math.cos(h),m=Math.sin(h),p=Math.cos(u),l=Math.sin(u);for(let r=0;r+1<c.length;r++){const[d,f]=c[r],[i,w]=c[r+1];if(Math.hypot(i-d,w-f)<1e-5)continue;const b=[s+d*g,e+f,n+d*m],x=[s+i*g,e+w,n+i*m],z=[s+i*p,e+w,n+i*l],y=[s+d*p,e+f,n+d*l];if(d<1e-5&&i>1e-5){const S=ua(b,z,x),M=t.vertex(b,S,0,f),k=t.vertex(z,S,u*i,w),A=t.vertex(x,S,h*i,w);t.tri(M,k,A)}else if(i<1e-5&&d>1e-5){const S=ua(b,x,y),M=t.vertex(b,S,h*d,f),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*d,f);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*d,f],[h*i,w],[u*i,w],[u*d,f])}}}function Ji(t,s,e,n,c,o){const a=[0,1,0],h=t.vertex([s,e,n],a,s,n),u=t.vertexCount;for(let g=0;g<o;g++){const m=g/o*Math.PI*2,p=s+Math.cos(m)*c,l=n+Math.sin(m)*c;t.vertex([p,e,l],a,p,l)}for(let g=0;g<o;g++){const m=(g+1)%o;t.tri(h,u+m,u+g)}}function Ko(t){const s=v2.surfaces.find(e=>e.id===t);if(!s)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return s.outline}function vr(t,s){const e=hs(t)<0,n=Uc(t,!0),c=e?-1:1;return t.map((o,a)=>[o[0]+n[a].nx*s*c*n[a].scale,o[1]+n[a].nz*s*c*n[a].scale])}function Vs(t,s,e,n,c){const o=s.length>1&&s[0][0]===s[s.length-1][0]&&s[0][1]===s[s.length-1][1]?s.slice(0,-1):s;if(o.length<3)return;const a=hs(o)<0,h=L1(o,e,!0),u=h.length;for(let g=0;g<u;g++){const m=h[g].p,p=h[(g+1)%u].p,l=p[0]-m[0],r=p[1]-m[1],d=Math.hypot(l,r);if(d<1e-5)continue;const f=a?1:-1,i=[-r/d*f,0,l/d*f],w=n(m[0],m[1]),b=n(p[0],p[1]),x=h[g].s,z=g+1<u?h[g+1].s:x+d;ra(t,[m[0],w-c,m[1]],[p[0],b-c,p[1]],[p[0],b,p[1]],[m[0],w,m[1]],[x,0],[z,0],[z,c],[x,c],i)}}function gf(t,s,e){if(fo(t,s,e))return 0;let n=1/0;const c=e.length;for(let o=0;o<c;o++){const a=e[o],h=e[(o+1)%c];n=Math.min(n,oi(t,s,a[0],a[1],h[0],h[1]))}return n}function wf(t){const[s,e]=bn(t,0),n=Bn.cx,c=Bn.cz;for(let o=0;o+1<jn.length;o++){const[a,h]=jn[o],[u,g]=jn[o+1],m=u-a,p=g-h,l=n*p-c*m;if(Math.abs(l)<1e-9)continue;const r=((a-s)*p-(h-e)*m)/l,d=((a-s)*c-(h-e)*n)/l;if(d>=-1e-4&&d<=1+1e-4)return r}return 8}function xf(t,s,e){const n=pl(),c=_1.every(([o,a])=>Number.isFinite(o)&&Number.isFinite(a))?_1:un.centreRowPalms.items.map(o=>o.at);{const o=s(n),a=s(t.base.junctionStone),h=s(t.base.ironBlack),u=s(t.concrete),g=s(t.base.lawn),m=x=>x<=134.58?-.95:x<=135.8?gt(-.95,-2.18,ln(134.58,135.8,x)):x<=140.1?-2.18:gt(-2.18,-2.02,ln(140.1,140.5,x)),p=x=>x<=134?.95:x<=135.8?gt(.95,2.02,ln(134,135.8,x)):x<=140.1?2.02:gt(2.02,1.9,ln(140.1,140.5,x)),l=x=>gt(0,.006,ln(123,124.2,x)),r=(x,z,y=0)=>{const[S,M]=He(x,z);return[S,zt(S,M)+y,M]},d=[],f=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)d.push(gt(x,z,M/S))};f(123,134,.5),f(134,134.58,.3),f(134.58,135.8,.3),f(135.8,140.1,.45),f(140.1,140.5,.25),d.push(140.5);for(let x=0;x+1<d.length;x++){const z=d[x],y=d[x+1],S=m(z),M=p(z),k=m(y),A=p(y),I=l(z),q=l(y),_=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let W=0;W<4;W++)An(o,r(z,_[W],I),r(z,_[W+1],I),r(y,P[W+1],q),r(y,P[W],q));const G=r(z,S,I),E=r(y,k,q),L=r(z,M,I),R=r(y,A,q);o.quad([E[0],E[1]-.45,E[2]],[G[0],G[1]-.45,G[2]],G,E),o.quad([L[0],L[1]-.45,L[2]],[R[0],R[1]-.45,R[2]],R,L)}{const z=l(140.5),y=r(140.5,m(140.5),z),S=r(140.5,p(140.5),z);o.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const i=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of i)for(let z=0;z<x.segs;z++){const y=gt(x.o0,x.o1,z/x.segs),S=gt(x.o0,x.o1,(z+1)/x.segs);po(a,[r(x.s0,y,.011),r(x.s0,S,.011),r(x.s1,S,.011),r(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;po(h,[r(x.s-z,x.o-y,.012),r(x.s-z,x.o+y,.012),r(x.s+z,x.o+y,.012),r(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;po(k,[r(x.s-S,x.o-M,A),r(x.s-S,x.o+M,A),r(x.s+S,x.o+M,A),r(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const I=gt(x,z,A/M),q=gt(x,z,(A+1)/M);for(let _=0;_<k;_++){const P=gt(y,S,_/k),G=gt(y,S,(_+1)/k);An(g,r(I,P,.004),r(I,G,.004),r(q,G,.004),r(q,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const o=s(n),a=s(t.base.painted),h=s(t.base.junctionStone),u=s(t.base.lawn),g=s(t.plaster);Ki(o,jn,.95,.95,1,2,(b,x)=>zt(b,x)+.003,.45,g);for(const b of m3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=We(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=ft(y,S,0),[I,q]=ft(y,b.end,0),_=zt(k,A),P=zt(I,q),G=Math.max(.05,P-_),E=Math.min(_,P)-.25,L=-.95,R=b.across[1],W=(rt,Z,ct)=>{const[mt,Wt]=ft(y,rt,Z);return[mt,ct,Wt]};if(M[0]>S+.02){const rt=_+.006;po(o,[W(S,L,rt),W(S,R,rt),W(M[0],R,rt),W(M[0],L,rt)],.032,rt-.032),po(a,[W(S,L,rt-.032),W(S,R,rt-.032),W(M[0],R,rt-.032),W(M[0],L,rt-.032)],.1,E)}M.forEach((rt,Z)=>{const ct=Z+1<M.length?M[Z+1]:b.end,[mt,Wt]=ft(y,ct,(L+R)*.5),$t=_+G*(Z+1)/M.length+.008,Ft=Z+1===M.length?P+.008:Math.max($t,zt(mt,Wt)+.008),Qt=Ft-.032;po(a,[W(rt,L,Qt),W(rt,R,Qt),W(ct,R,Qt),W(ct,L,Qt)],.1,E);const f0=Math.min(rt+.085,ct);po(h,[W(rt,L,Ft),W(rt,R,Ft),W(f0,R,Ft),W(f0,L,Ft)],.032,Qt),ct>f0+.005&&po(o,[W(f0,L,Ft),W(f0,R,Ft),W(ct,R,Ft),W(ct,L,Ft)],.032,Qt)});const j=R,F=.95,C=8,Q=Math.max(.1,b.end-S),et=rt=>{const Z=Io((rt-S)/Q,0,1),[ct,mt]=ft(y,rt,(j+F)*.5),Wt=gt(_,P,Z);return Z<=.001||Z>=.999?Wt+.006:Math.max(Wt,zt(ct,mt))+.008};for(let rt=0;rt<C;rt++){const Z=gt(S,b.end,rt/C),ct=gt(S,b.end,(rt+1)/C),mt=et(Z),Wt=et(ct);po(o,[W(Z,j,mt),W(Z,F,mt),W(ct,F,Wt),W(ct,j,Wt)],.038),po(a,[W(Z,j,mt-.038),W(Z,F,mt-.038),W(ct,F,Wt-.038),W(ct,j,Wt-.038)],.1,E)}}const{offset:m,thickness:p,coping:l,below:r}=b1.wall,d=b1.lawnBelowPath;for(const[b,x]of b1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=gt(b,x,M/z),A=wf(k),I=bn(k,A),q=bn(k,m),_=bn(k,m+p),P=bn(k,Math.max(m+p+.3,A-.95)),G=zt(I[0],I[1])-d,E=zt(q[0],q[1]),L=Math.min(E,G)-r,R=Math.max(G,E+.08)+l;return{outer:q,inner:_,edge:P,lawnY:G,footY:L,wallTopY:R}});G1(g,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],I=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];An(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[I[0],k.lawnY,I[1]],[k.inner[0],k.lawnY,k.inner[1]]),An(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[I[0],k.lawnY,I[1]])}for(const S of[y[0],y[y.length-1]]){const M=L1([S.inner,S.edge],1,!1).map(A=>A.p),k=Uc(M,!1);G1(g,M.map((A,I)=>{const q=k[I].nx*.09,_=k[I].nz*.09,P=Math.min(zt(A[0],A[1]),S.lawnY)-r;return{left:[A[0]-q,A[1]-_],right:[A[0]+q,A[1]+_],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const f=Ko("picasso-west-lawn-strip");Uo(u,f,1.5,(b,x)=>zt(b,x)+.04),_s(g,f,.12,.06,.45,zt,!0,1);const i=Ko("picasso-west-brick-path"),w=s(t.base.terracotta);Uo(w,i,1.5,(b,x)=>zt(b,x)+.012),Vs(w,i,1.5,(b,x)=>zt(b,x)+.012,.45);{const b=[i[1],i[2],i[3]],x=s(t.concrete),z=s(t.base.pot);_s(x,b,.18,.018,.22,zt,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],I=b[k+1],q=Math.hypot(I[0]-A[0],I[1]-A[1]);if(q<.05)continue;const _=We(A,[I[0]-A[0],I[1]-A[1]]),P=Math.max(1,Math.floor(q/S));for(let G=0;G<P;G++){const E=(G+.5)*(q/P)-M*.5,L=E+M,R=(W,j)=>{const[F,C]=ft(_,W,j);return[F,zt(F,C)+.03,C]};po(z,[R(E,-y),R(E,y),R(L,y),R(L,-y)],.06)}}}}{const o=s(t.asphalt),a=s(t.asphaltStripe),h=s(t.disabledBlue),u=s(t.concrete),g=s(t.plaster),m=s(t.base.soil),p=s(t.base.lawn),l=s(t.base.terracotta);Uo(o,Va,2,(q,_)=>zt(q,_)),Vs(o,Va,2,(q,_)=>zt(q,_),.45),Uo(o,$a,2,(q,_)=>zt(q,_)-.002),Vs(o,$a,2,(q,_)=>zt(q,_)-.002,.45);const r=(q,_)=>zt(q,_)+.016,d=.11;for(const[q,_]of[[2,74],[79,97.5]]){Oo(a,Bn,q,_,2.95-d*.5,2.95+d*.5,1.2,.2,r);const P=Math.round((_-q)/2.5);for(let G=0;G<=P;G++){const E=G===P?_:q+G*2.5;Oo(a,Bn,E-d*.5,E+d*.5,2.95-4.8,2.95,.2,1.2,r)}}const[f,i]=ds.centreRow.points,w=Math.hypot(i[0]-f[0],i[1]-f[1]),b=We(f,[i[0]-f[0],i[1]-f[1]]),x=c.map(([q,_])=>O0(b,q,_)[0]),z=(q,_)=>x.some(P=>Math.abs(q-P)<_),y=Math.ceil(w/1);for(let q=0;q<y;q++){const _=gt(0,w,q/y),P=gt(0,w,(q+1)/y);z((_+P)*.5,.65)||Oo(a,b,_,P,-.06,.06,1,.2,r)}const S=Math.floor(w/2.5);for(let q=0;q<=S;q++){const _=Math.min(w,q*2.5);z(_,.85)||(Oo(a,b,_-d*.5,_+d*.5,-4.8,0,.2,1.2,r),Oo(a,b,_-d*.5,_+d*.5,0,4.8,.2,1.2,r))}const[M,k]=ds.southRow.points,A=We(M,[k[0]-M[0],k[1]-M[1]]),I=[0,3.2,6.4,8.9,11.4,14];Oo(a,A,0,14,2.2-d*.5,2.2+d*.5,1,.2,r);for(const q of I)Oo(a,A,q-d*.5,q+d*.5,-2.5,2.2,.2,1.2,r);for(const[q,_]of[[0,3.2],[3.2,6.4]]){const P=(q+_)*.5,G=-.25,E=.68;Oo(h,A,P-E,P+E,G-E,G+E,E,E,r);const L=(F,C)=>zt(F,C)+.02,R=.09;Oo(a,A,P-E-R,P+E+R,G-E-R,G-E,E,.1,L),Oo(a,A,P-E-R,P+E+R,G+E,G+E+R,E,.1,L),Oo(a,A,P-E-R,P-E,G-E,G+E,.1,E,L),Oo(a,A,P+E,P+E+R,G-E,G+E,.1,E,L);const W=(F,C)=>{const[Q,et]=ft(A,P-F,G+C);return[Q,L(Q,et),et]},j=(F,C,Q,et)=>{An(a,W(F,Q),W(C,Q),W(C,et),W(F,et))};{const rt=W(-.1,.34);for(let Z=0;Z<8;Z++){const ct=Z/8*Math.PI*2,mt=(Z+1)/8*Math.PI*2,Wt=W(-.1+Math.cos(ct)*.075,.34+Math.sin(ct)*.075),$t=W(-.1+Math.cos(mt)*.075,.34+Math.sin(mt)*.075);Cr(a,rt,Wt,$t,[rt[0],rt[2]],[Wt[0],Wt[2]],[$t[0],$t[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),An(a,W(.14,-.02),W(.22,-.02),W(.34,-.34),W(.26,-.34)),j(.26,.4,-.34,-.265);{const rt=115*Math.PI/180,Z=348*Math.PI/180,ct=12;for(let mt=0;mt<ct;mt++){const Wt=gt(rt,Z,mt/ct),$t=gt(rt,Z,(mt+1)/ct),Ft=Math.cos(Wt),Qt=Math.sin(Wt),f0=Math.cos($t),i0=Math.sin($t);An(a,W(-.1+Ft*.14,-.17+Qt*.14),W(-.1+Ft*.22,-.17+Qt*.22),W(-.1+f0*.22,-.17+i0*.22),W(-.1+f0*.14,-.17+i0*.14))}}}{const E=Q=>-.32*Math.sin(Io((Q-1.5)/7,0,1)*Math.PI),L=Q=>{const[et,rt]=ft(A,Q,1.95),Z=zt(et,rt)+.008,ct=2.38+E(Q),mt=Math.max(ct+.92,3.28),[Wt,$t]=ft(A,Q,ct),[Ft,Qt]=ft(A,Q,mt),f0=Math.max(zt(Wt,$t)+.28,zt(Ft,Qt)+.16);return{yFoot:Z,yTop:f0}},R=L(2.452),W=L(3.948),j=Math.min(R.yFoot,W.yFoot)-.14,F=(Q,et,rt,Z)=>{const[ct,mt]=ft(A,Q,et);return[ct,gt(Z.yFoot,Z.yTop,rt),mt]},C=4;for(let Q=0;Q<C;Q++){const et=Q/C,rt=(Q+1)/C,Z=gt(1.95,3.25,et),ct=gt(1.95,3.25,rt);po(u,[F(2.452,Z,et,R),F(2.452,ct,rt,R),F(3.948,ct,rt,W),F(3.948,Z,et,W)],.14,j)}}{const[q,_]=ko.binYard.front,P=We(q,[_[0]-q[0],_[1]-q[1]]);Oo(a,P,5.2,7.3,-2.35,-2.25,1,.1,r),Oo(a,P,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const _=I2,G=_-.24,[E,L]=bc,R=Array.from({length:36},(C,Q)=>{const et=Q/36*Math.PI*2,rt=Math.cos(et),Z=Math.sin(et),ct=[E+rt*_,L+Z*_],mt=[E+rt*G,L+Z*G],Wt=zt(ct[0],ct[1]),$t=zt(mt[0],mt[1]);return{left:ct,right:mt,base:Math.min(Wt,$t)-.12,top:Math.max(Wt,$t)+.18}});ul(g,R);const W=3,j=(C,Q)=>{const et=Q/36*Math.PI*2,rt=E+Math.cos(et)*C,Z=L+Math.sin(et)*C;return[rt,zt(rt,Z)+.14,Z]},F=[E,zt(E,L)+.14,L];for(let C=0;C<36;C++){const Q=(C+1)%36,et=(G+.02)/W,rt=j(et,C),Z=j(et,Q);Cr(m,F,Z,rt,[E,L],[Z[0],Z[2]],[rt[0],rt[2]]);for(let ct=1;ct<W;ct++){const mt=(G+.02)*ct/W,Wt=(G+.02)*(ct+1)/W;An(m,j(mt,C),j(Wt,C),j(Wt,Q),j(mt,Q))}}}for(const[q,_]of c){const P={ox:q,oz:_,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},G=.44,E=[ft(P,-G,-G),ft(P,G,-G),ft(P,G,G),ft(P,-G,G)];_s(g,E,.12,.16,.1,zt,!0,.5);const L=.4,R=zt(q,_)+.13,W=(j,F)=>{const[C,Q]=ft(P,j,F);return[C,R,Q]};po(m,[W(-L,-L),W(-L,L),W(L,L),W(L,-L)],.14)}{const q=Ko("picasso-gatehouse-island"),_=Ko("picasso-gatehouse-lawn");Uo(l,q,1.5,(G,E)=>zt(G,E)+.15),_s(g,q,.18,.165,.12,zt,!0,.8),Uo(p,_,1.2,(G,E)=>zt(G,E)+.195),_s(g,_,.14,.215,.08,zt,!0,.8);const P=Ko("picasso-entry-planter");Uo(m,P,1,(G,E)=>zt(G,E)+.22),_s(g,P,.18,.25,.12,zt,!0,.7)}}{const o=s(t.azulejo),a=s(t.base.terracotta),h=s(t.plaster),u=s(t.base.soil),g=s(t.gravel),m=s(t.base.coping),p=s(t.base.poolTile),[l,r]=ds.southRow.points,d=We(l,[r[0]-l[0],r[1]-l[1]]),f=[-d.cx,0,-d.cz],i=-1.2,w=2.45,b=3.95,x=13.4,z=E=>{const L=Io((E-1.5)/7,0,1);return-.32*Math.sin(L*Math.PI)},y=E=>{const L=2.38+z(E),R=L+.44,W=Math.max(R+.48,3.28),[j,F]=ft(d,E,L),[C,Q]=ft(d,E,R),[et,rt]=ft(d,E,W),Z=zt(j,F),ct=Math.max(Z+.28,zt(et,rt)+.16),mt=(Z+ct)*.5;return{c1:L,c2:R,c3:W,x1:j,z1:F,x2:C,z2:Q,x3:et,z3:rt,y0:Z,y1:mt,y2:ct}},S=[[i,w,8],[b,x,20]];for(const[E,L,R]of S){for(let W=0;W<R;W++){const j=gt(E,L,W/R),F=gt(E,L,(W+1)/R),C=y(j),Q=y(F);ra(o,[C.x1,C.y0-.02,C.z1],[Q.x1,Q.y0-.02,Q.z1],[Q.x1,Q.y1-.025,Q.z1],[C.x1,C.y1-.025,C.z1],[j,0],[F,0],[F,.154],[j,.154],f);const[et,rt]=ft(d,j,C.c1-.02),[Z,ct]=ft(d,F,Q.c1-.02);po(a,[[et,C.y1,rt],[C.x2,C.y1,C.z2],[Q.x2,Q.y1,Q.z2],[Z,Q.y1,ct]],.032),ra(o,[C.x2,C.y1,C.z2],[Q.x2,Q.y1,Q.z2],[Q.x2,Q.y2-.025,Q.z2],[C.x2,C.y2-.025,C.z2],[j,0],[F,0],[F,.154],[j,.154],f);const[mt,Wt]=ft(d,j,C.c2-.02),[$t,Ft]=ft(d,F,Q.c2-.02);po(a,[[mt,C.y2,Wt],[C.x3,C.y2,C.z3],[Q.x3,Q.y2,Q.z3],[$t,Q.y2,Ft]],.035)}for(const[W,j]of[[E,E+.06],[L-.06,L]]){const F=y(W),C=y(j),Q=Math.min(F.y0,C.y0)-.14,et=(rt,Z,ct)=>{const[mt,Wt]=ft(d,rt,Z);return[mt,ct,Wt]};po(h,[et(W,F.c1+.004,F.y1-.025),et(W,F.c2+.004,F.y1-.025),et(j,C.c2+.004,C.y1-.025),et(j,C.c1+.004,C.y1-.025)],.12,Q),po(h,[et(W,F.c2+.004,F.y2-.025),et(W,F.c3,F.y2-.025),et(j,C.c3,C.y2-.025),et(j,C.c2+.004,C.y2-.025)],.14,Q)}}const M=vs.parterre.corners,k=Ko("picasso-formal-garden-courtyard"),[A]=O0(d,tn[0][0],tn[0][1]),[I]=O0(d,tn[1][0],tn[1][1]),q=[ft(d,A,3.25),ft(d,I,3.25),k[1],k[0],k[10],k[9],tn[3],tn[4]],_=(E,L)=>{const[R,W]=O0(d,E,L),j=zt(E,L);if(R>=i-.5&&R<=x+.5&&W<5.65){const F=y(Io(R,i,x)),C=Math.max(.02,F.y2-zt(F.x3,F.z3));return j+gt(C,.02,ln(3.25,5.65,W))}return j+.02};Uo(a,q,1.8,_),Vs(a,q,1.8,_,.45),Uo(a,k,1.8,(E,L)=>zt(E,L)+.02,[M]),Vs(a,k,1.8,(E,L)=>zt(E,L)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];_s(h,P,.2,.24,.12,zt,!0,.7),Uo(u,vr(P,.08),1,(E,L)=>zt(E,L)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];_s(h,G,.2,.24,.12,zt,!0,.7),Uo(u,vr(G,.08),1,(E,L)=>zt(E,L)+.18),_s(h,M,vs.parterre.kerb.width,vs.parterre.kerb.height,.14,zt,!0,.9),Uo(g,vr(M,vs.parterre.kerb.width*.45),1.5,(E,L)=>zt(E,L)+.04);{const{centre:E,outerRadius:L,rimHeight:R,tierHeight:W}=vs.parterre.fountain,[j,F]=E,C=zt(j,F)+.04,Q=L-.2,et=[[L+.04,-.1],[L,R-.06],[L+.05,R-.05],[L+.05,R],[Q-.02,R],[Q-.02,R-.06],[Q,R-.06],[Q,.08]];Zi(m,j,C,F,et,32),Ji(p,j,C+R-.08,F,Q-.01,32),Zi(m,j,C,F,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,W],[0,W]],24),Ji(p,j,C+.92,F,.56,24)}}{const o=s(t.asphalt),a=s(t.concrete),h=s(t.laneConcrete),u=s(t.base.junctionStone),g=s(t.base.ironBlack),m=s(t.castIronGrate),p=s(t.base.terracotta),l=[wc[0],...gc];Ki(o,l,3.2,3.2,1.5,4,zt,.45),Oo(o,zs,0,24,-12,-3,2,2.25,(x,z)=>zt(x,z)-.005,(x,z,y,S)=>[y,S]);const r=Ko("picasso-hotel-apron");Uo(o,r,2,(x,z)=>zt(x,z)-.004),Vs(o,r,2,(x,z)=>zt(x,z)-.004,.45);const d=Ko("picasso-beach-road-forecourt");Uo(o,d,2,(x,z)=>zt(x,z)-.004),Vs(o,d,2,(x,z)=>zt(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=T1(y,S),[k,A]=bo(Io(M,24,68),7.2);return Math.min(zt(y,S),zt(k,A)+.08)-.007};Uo(o,x,1.5,z),Vs(o,x,1.5,z,.55)}const f=Ko("picasso-service-pavement");Uo(a,f,1.2,(x,z)=>zt(x,z)+.12),Vs(a,f,1.2,(x,z)=>zt(x,z)+.12,.48);const i=[f[0],f[14],f[13],f[12]];_s(u,i,.14,.125,.45,zt,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,I,q]=x[M],[_,P,G,E]=x[M+1],L=Math.max(2,Math.ceil((_-k)/1.4));for(let R=0;R<L;R++){const W=R/L,j=(R+1)/L,F=gt(k,_,W),C=gt(k,_,j),Q=gt(A,P,W),et=gt(A,P,j),rt=gt(I,G,W),Z=gt(I,G,j),ct=zt(...bo(F,Q))+gt(q,E,W),mt=zt(...bo(C,et))+gt(q,E,j),[Wt,$t]=bo(F,Q),[Ft,Qt]=bo(C,et),[f0,i0]=bo(F,rt),[H0,v0]=bo(C,Z);M===0&&R===0&&z.push([Wt,$t]),z.push([Ft,Qt]),po(a,[[f0,ct,i0],[Wt,ct,$t],[Ft,mt,Qt],[H0,mt,v0]],.52)}}_s(u,z,.14,.09,.48,zt,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],I=Math.hypot(A[0]-k[0],A[1]-k[1]);if(I<.05)continue;const q=We(k,[A[0]-k[0],A[1]-k[1]]),_=Math.max(2,Math.ceil(I/1.4));for(let P=0;P<_;P++){const G=gt(0,I,P/_),E=gt(0,I,(P+1)/_),[L,R]=ft(q,G,-.78),[W,j]=ft(q,E,-.78),[F,C]=ft(q,G,.3),[Q,et]=ft(q,E,.3),rt=zt(L,R)+.06,Z=zt(W,j)+.06;P===0&&S.push([L,R]),S.push([W,j]),po(a,[[F,rt,C],[L,rt,R],[W,Z,j],[Q,Z,et]],.52)}}_s(u,S,.14,.07,.48,zt,!1,.8)}{const x=ko.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,I)=>{const[q,_]=bo(k,A);return[q,zt(q,_)+I,_]};for(let k=0;k<S;k++){const A=gt(x.to,x.from,k/S),I=gt(x.to,x.from,(k+1)/S),q=gt(.01,x.rise,k/S),_=gt(.01,x.rise,(k+1)/S);po(a,[M(A,y,q),M(A,z,q),M(I,z,_),M(I,y,_)],.14)}po(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Ko("picasso-beach-lane-concrete");Uo(a,w,1.6,(x,z)=>zt(x,z)-.008),Vs(a,w,1.6,(x,z)=>zt(x,z)-.008,.45),Oo(h,Ra,0,ja,-1.7,1.7,1,.85,(x,z)=>zt(x,z)+.004,(x,z)=>[x,-z]);{const x=ja-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,I]=Qs(S,M);return[A,zt(A,I)+k,I]};for(let S=0;S<z;S++){const M=gt(0,x,S/z),k=gt(0,x,(S+1)/z);po(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}_s(u,[Qs(0,-1.65),Qs(x,-1.65)],.14,.125,.45,zt,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,I=z+M,q=x-k,_=x+k,P=(F,C,Q)=>{const[et,rt]=Qs(F,C);return[et,zt(et,rt)+Q,rt]},G=.035,E=Math.max(4,Math.round(y/.5));po(g,[P(q,I,.008),P(q,A,.008),P(_,A,.008),P(_,I,.008)],.045),po(g,[P(q,I,.015),P(q,A,.015),P(q+G,A,.015),P(q+G,I,.015)],.04),po(g,[P(_-G,I,.015),P(_-G,A,.015),P(_,A,.015),P(_,I,.015)],.04),po(g,[P(q,A+G,.015),P(q,A,.015),P(_,A,.015),P(_,A+G,.015)],.04),po(g,[P(q,I,.015),P(q,I-G,.015),P(_,I-G,.015),P(_,I,.015)],.04);const L=A+G,R=I-G,W=q+G,j=_-G;for(let F=0;F<E;F++){const C=gt(L,R,F/E),Q=gt(L,R,(F+1)/E),et=F/E*y,rt=(F+1)/E*y;Ec(m,P(W,C,.016),P(W,Q,.016),P(j,Q,.016),P(j,C,.016),[et,0],[rt,0],[rt,.5],[et,.5])}};b(16,0,3.3,.38);{const[x,z]=Mn.mouth.grate.centre,[y,S]=O0(Ra,x,z);b(y,-S,Mn.mouth.grate.length,Mn.mouth.grate.width)}Oo(p,Ra,34.95,ja,-5.5,6.5,.55,.85,(x,z)=>zt(x,z)-.02,(x,z,y,S)=>[y,S]),Oo(p,Ra,ja,40,-5.5,6.5,.85,.85,(x,z)=>zt(x,z)+.003,(x,z,y,S)=>[y,S]),Vs(p,[Qs(34.95,5.5),Qs(34.95,-6.5),Qs(40,-6.5),Qs(40,5.5)],1.5,(x,z)=>zt(x,z)-.02,.45)}{const o=s(e),a=[wc[0],...gc],h=[He(123,0),He(140.5,0)],u=Ko("picasso-service-pavement"),g=[Va,$a,tn,Ko("picasso-formal-garden-courtyard"),u,Ko("picasso-hotel-apron"),Ko("picasso-beach-road-forecourt"),Ko("picasso-beach-lane-concrete"),Ko("picasso-west-lawn-strip"),Ko("picasso-west-brick-path")],m=(z,y)=>{let S=Math.min(Math.max(0,Ms(z,y,a)-3.2),Math.max(0,Ms(z,y,jn)-1),Math.max(0,Ms(z,y,q1)-3),Math.max(0,Ms(z,y,h)-2.2));if(S>0){for(const L of g)if(S=Math.min(S,gf(z,y,L)),S===0)break}const M=ln(-112,-118,z)*ln(-32,-38,y),k=gt(.1,.12,M);let A=S<=4?.35:gt(.35,k,ln(4,8,S)),I=zt(z,y);const[q,_]=T1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,G=q>=20&&q<=78&&_>=-4&&_<=8;if((P||G)&&(A=Math.max(A,.45),G||_<=9.5)){const[L,R]=bo(Io(q,20,74),7.5);I=Math.min(I,zt(L,R))}let E=I-A;return y>=100&&z>=10?E=Math.min(E,-2.65):y>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},p=He(123,-6),l=He(123,3),r=Math.max(-75,He(123,0)[0]+18),d=[p,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Jo.z0],[Jo.x1,Jo.z0],[Jo.x1,Jo.z1],[-84,Jo.z1],[-84,34],l];Uo(o,d,2,m,[u]);const f=(z,y,S)=>{const M=L1(z,y,!1),k=(A,I,q,_,P,G,E,L,R)=>{const W=Math.max(P,E),j=Math.max(G,L),F=Math.min(P,E)-.04,C=Math.min(G,L)-.04,et=P+G>=E+L?R:[-R[0],0,-R[2]];ra(o,[A[0],F,A[1]],[I[0],C,I[1]],[I[0],j,I[1]],[A[0],W,A[1]],[q,F],[_,C],[_,j],[q,W],et)};for(let A=0;A+1<M.length;A++){const I=M[A].p,q=M[A+1].p,_=M[A].s,P=M[A+1].s,G=q[0]-I[0],E=q[1]-I[1],L=Math.hypot(G,E);if(L<1e-5)continue;const R=[-E/L,0,G/L],W=m(I[0],I[1]),j=m(q[0],q[1]),F=S(I[0],I[1]),C=S(q[0],q[1]),Q=W-F,et=j-C;if(Q*et<-1e-6){const rt=-Q/(et-Q),Z=[gt(I[0],q[0],rt),gt(I[1],q[1],rt)],ct=gt(_,P,rt),mt=gt(W,j,rt);k(I,Z,_,ct,W,mt,F,mt,R),k(Z,q,ct,P,mt,j,mt,C,R)}else k(I,q,_,P,W,j,F,C,R)}};f([[-145,-35],[-118,-35],p],1,()=>0),f([l,[-84,34],[-84,Jo.z1],[r,Jo.z1]],1,()=>0);const i=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>He(123,z)),x=z=>z<=-5?gt(0,i,Io(z+6,0,1)):z>=2?gt(i,0,Io(z-2,0,1)):i;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],I=k[1]-M[1],q=Math.hypot(A,I);if(q<1e-5)continue;const _=[-I/q,0,A/q],P=m(M[0],M[1]),G=m(k[0],k[1]),E=x(y),L=x(S),R=P-E,W=G-L,j=(F,C,Q,et,rt,Z,ct,mt)=>{const Wt=Math.max(rt,ct),$t=Math.max(Z,mt),Ft=Math.min(rt,ct)-.04,Qt=Math.min(Z,mt)-.04,f0=rt+Z>=ct+mt?_:[-_[0],0,-_[2]];ra(o,[F[0],Ft,F[1]],[C[0],Qt,C[1]],[C[0],$t,C[1]],[F[0],Wt,F[1]],[Q,Ft],[et,Qt],[et,$t],[Q,Wt],f0)};if(R*W<-1e-6){const F=-R/(W-R),C=[gt(M[0],k[0],F),gt(M[1],k[1],F)],Q=gt(y,S,F),et=gt(P,G,F);j(M,C,y,Q,P,et,E,et),j(C,k,Q,S,et,G,et,L)}else j(M,k,y,S,P,G,E,L)}}{const o=s(t.sea),a=-120,h=220,u=106,g=330,m=-2.6,p=1.2,l=12,r=8;for(let d=0;d<l;d++){const f=gt(a,h,d/l),i=gt(a,h,(d+1)/l);for(let w=0;w<r;w++){const b=gt(u,g,w/r),x=gt(u,g,(w+1)/r),z=gt(m,p,w/r),y=gt(m,p,(w+1)/r);Ec(o,[f,z,b],[i,z,b],[i,y,x],[f,y,x],[f,b],[i,b],[i,x],[f,x])}}}}const Go=`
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
`;function bf(t){if(typeof document>"u")return new b2({color:14540253,roughness:.55});const s=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";s.width=e?512:256,s.height=e?128:256;const n=s.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,s.width,s.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,s.width-12,s.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const o=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(o,s.width/2,s.height/2+2,s.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<s.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,s.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const c=new R1(s);return c.colorSpace=jc,c.anisotropy=4,fe({key:"x3-sign",params:{map:c},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function yf(t){const s=new Map,e=I=>{let q=s.get(I);return q||(q=bf(I),s.set(I,q)),q},n=fe({key:"x3-asphalt",surface:Go+`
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
}`}),c=fe({key:"x3-stripe",surface:Go+`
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
}`}),o=fe({key:"x3-blue-paint",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=fe({key:"x3-concrete",surface:Go+`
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
}`}),h=fe({key:"x3-lane-concrete",surface:Go+`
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
}`}),u=fe({key:"x3-azulejo",surface:Go+`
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
}`}),g=fe({key:"x3-gravel",surface:Go+`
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
}`}),m=fe({key:"x3-bin-dado",surface:Go+`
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
}`}),p=fe({key:"x3-plaster",surface:Go+`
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
}`}),l=fe({key:"x3-sandstone",surface:Go+`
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
}`}),r=fe({key:"x3-red-stripe",surface:Go+`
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
}`}),d=fe({key:"x3-blue-bollard",surface:Go+`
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
}`}),f=fe({key:"x3-car-paint",surface:Go+`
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
}`}),i=fe({key:"x3-car-glass",surface:Go+`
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
}`}),b=fe({key:"x3-yellow-bin",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=fe({key:"x3-green-igloo",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=fe({key:"x3-grey-bin",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=fe({key:"x3-maroon-metal",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=fe({key:"x3-foliage",params:{side:os},translucency:!0,surface:Go+`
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
}`}),k=fe({key:"x3-breeze-block",surface:Go+`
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
}`}),A=fe({key:"x3-cast-grate",surface:Go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:c,disabledBlue:o,concrete:a,laneConcrete:h,azulejo:u,gravel:g,binDado:m,plaster:p,sandstone:l,redStripe:r,blueBollard:d,carPaint:f,carGlass:i,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const Mt=(t,s,e)=>new lt(t,s,e);function Mf(t,s,e){let n=e[0],c=1/0;for(let o=0;o+1<e.length;o++){const[a,h]=e[o],[u,g]=e[o+1],m=u-a,p=g-h,l=m*m+p*p,r=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(s-h)*p)/l)):0,d=a+m*r,f=h+p*r,i=(t-d)*(t-d)+(s-f)*(s-f);i<c&&(c=i,n=[d,f])}return n}function gr(t,s){const[e,n]=Mf(t,s,jn);return zt(e,n)-.03}function io(t,s,e,n,c,o,a,h,u,g,m){const p=-c,l=n,r=(d,f,i)=>[s+n*d+p*i,f,e+c*d+l*i];t.quad(r(o,g,u),r(a,g,u),r(a,m,u),r(o,m,u)),t.quad(r(a,g,h),r(o,g,h),r(o,m,h),r(a,m,h)),t.quad(r(a,g,u),r(a,g,h),r(a,m,h),r(a,m,u)),t.quad(r(o,g,h),r(o,g,u),r(o,m,u),r(o,m,h)),t.quad(r(o,m,u),r(a,m,u),r(a,m,h),r(o,m,h)),t.quad(r(o,g,h),r(a,g,h),r(a,g,u),r(o,g,u))}function ws(t,s,e){const[n,c,o,a]=s,[h,u,g,m]=e;t.quad(a,o,g,m),t.quad(c,n,h,u),t.quad(o,c,u,g),t.quad(n,a,m,h),t.quad(m,g,u,h),t.quad(n,c,o,a)}function Oc(t,s,e,n,c,o,a,h){const u=new lt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(c*.5),g=s.clone().add(new lt(Math.cos(e)*n,o-a,Math.sin(e)*n)),m=s.clone().lerp(g,.48);m.y+=a*.28,t.seed=h,t.quad(Je(s),Je(m.clone().add(u)),Je(g),Je(m.sub(u)))}function vo(t,s,e,n,c,o,a,h){const u=e.clone().normalize(),g=Math.abs(u.y)>.92?Mt(1,0,0):Mt(0,1,0),m=u.clone().cross(g).normalize(),p=m.clone().cross(u).normalize(),l=Math.cos(o),r=Math.sin(o),d=m.clone().multiplyScalar(l).addScaledVector(p,r).multiplyScalar(c*.5),f=p.clone().multiplyScalar(l).addScaledVector(m,-r),i=s.clone().addScaledVector(u,n),w=s.clone().addScaledVector(u,n*.48).addScaledVector(f,a);t.seed=h,t.quad(Je(s),Je(w.clone().add(d)),Je(i),Je(w.clone().sub(d)))}function Ic(t,s,e,n,c,o,a,h,u,g,m){const p=n.clone().addScaledVector(c,o);l0(t,n,p,.011,.004,4);for(let l=0;l<u;l++){const r=.25+.75*l/Math.max(1,u-1),d=n.clone().lerp(p,r),f=l*2.39996+e()*.55,i=a*v(e,.78,1.22),w=h*v(e,.8,1.2),b=i*v(e,.22,.65),x=i*v(e,.16,.44);Oc(s,d,f,i,w,b,x,v(e,g,m))}}function hn(t,s,e,n,c,o,a,h=18,u){const g=u??zt(c,o),m=n()*Math.PI*2,p=v(n,.18,.52),l=11;let r=Mt(c,g-.18,o);for(let i=1;i<=l;i++){const w=i/l,b=Math.sin(w*Math.PI*.78)*p,x=Mt(c+Math.cos(m)*b,g-.18+(a+.18)*w,o+Math.sin(m)*b),z=gt(.29,.145,(i-1)/l)*(i===1?1.12:1),y=gt(.29,.145,w)*(1+.05*(i%2*2-1));l0(t,r,x,z,y,7),r=x}const d=r.clone().add(Mt(0,.34,0));l0(t,r.clone().add(Mt(0,-.18,0)),d,.21,.16,7);for(let i=0;i<6;i++){const w=i/6*Math.PI*2+n()*.3,b=r.clone().add(Mt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=r.clone().add(Mt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));l0(t,b,x,.036,.012,4)}const f=r.clone().add(Mt(0,.18,0));for(let i=0;i<h;i++){const w=i<5?0:i<12?1:2,b=i*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*v(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,I=5;let q=f.clone();for(let _=1;_<=I;_++){const P=_/I,G=Math.sin(P*Math.PI*.85)*k+P*P*A,E=f.clone().add(Mt(x*M*P,G,z*M*P));l0(s,q,E,gt(.028,.008,(_-1)/I),gt(.028,.005,P),4);const L=_===1?1:2;for(let R=0;R<L;R++){const W=(R+.5)/L,j=(_-1+W)/I;if(j<.16)continue;const F=q.clone().lerp(E,W),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),Q=(.36+.44*C)*v(n,.88,1.12),et=.055+.03*C,rt=v(n,.55,.88);for(const Z of[-1,1]){const ct=Mt(y*Z*.76+x*.48,.24-.55*j,S*Z*.76+z*.48).normalize(),mt=F.clone().addScaledVector(ct,Q*.52);mt.y+=.05;const Wt=F.clone().addScaledVector(ct,Q);Wt.y-=Q*.36;const $t=Mt(x*et*.5,.02,z*et*.5);e.seed=rt,e.quad(Je(F),Je(mt.clone().add($t)),Je(Wt),Je(mt.clone().sub($t)))}}q=E}}}function Sa(t,s,e,n,c,o,a,h=0){const u=zt(c,o)+h,g=1.05*a,m=Mt(c,u-.16-h,o),p=Mt(c+v(n,-.06,.06),u+g,o+v(n,-.06,.06));l0(t,m,p,.19*a,.15*a,7);const l=13;for(let r=0;r<l;r++){const d=r*2.39996+n()*.25,f=r<4?.88:r<9?.52:.16,i=(.72+n()*.28)*a,w=Math.cos(d),b=Math.sin(d),x=p.clone().add(Mt(w*i*Math.cos(f),Math.sin(f)*i,b*i*Math.cos(f)));l0(s,p,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=d+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;Oc(e,x,S,M,.095*a,k,A,v(n,.42,.78))}}}function zf(t,s,e,n,c,o,a=.16){const h=zt(n,c),u=h+a,g=Mt(n,u+.68,c);l0(t,Mt(n,h-.15,c),g,.19,.135,8);const m=Mt(n,u+o,c);l0(s,g.clone().add(Mt(0,-.06,0)),m,.115,.062,6);for(let p=0;p<18;p++){const l=p*2.39996+v(e,-.18,.18),r=p/18,d=Mt(n+Math.cos(l)*.05,u+.56+r*.55,c+Math.sin(l)*.05),f=.28+v(e,.14,.62),i=n+Math.cos(l)*f,w=c+Math.sin(l)*f,b=Mt(i,d.y+v(e,.16,.34),w),x=u+o*v(e,.62,.98),z=Mt(i+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(l0(s,d,b,.088,.072,6),l0(s,b,z,.074,.042,6),p%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=Mt(S,y.y+.16,M),A=Mt(S,x-v(e,.12,.36),M);l0(s,y,k,.058,.048,6),l0(s,k,A,.05,.03,6)}}}function wr(t,s,e,n,c,o,a=0){const h=zt(n,c),u=Mt(n,h+a+.42*o,c);l0(t,Mt(n,h-.14,c),u,.085*o,.065*o,6);for(let g=0;g<20;g++){const m=g/20,p=g*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*o,r=(.58*m-.06)*o,d=.07*o,f=u.clone().add(Mt(0,(m-.5)*.14*o,0));Oc(s,f,p,l,.075*o,r,d,v(e,.32,.65))}}function Tc(t,s,e,n,c,o=20,a=1,h=1){const u=c.length;if(u<2)return;const g=[];for(let l=0;l<u;l++){const r=c[Math.max(0,l-1)],d=c[Math.min(u-1,l+1)],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i)||1;g.push([i/w,-f/w])}const m=o+1,p=t.vertexCount;for(let l=0;l<u;l++){const[r,d]=c[l],[f,i]=g[l],w=h>1e-6?Math.max(0,Math.min(1,d/h)):0;for(let b=0;b<=o;b++){const x=b/o*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/o*a;t.vertex([s+z*r,e+d,n+y*r],r<1e-5?[0,i>=0?1:-1,0]:[z*f,i,y*f],S,w)}}for(let l=0;l+1<u;l++)for(let r=0;r<o;r++){const d=p+l*m+r,f=p+l*m+r+1,i=p+(l+1)*m+r,w=p+(l+1)*m+r+1;t.tri(f,d,i),t.tri(f,i,w)}}function ka(t,s,e,n,c,o,a,h=10,u=6){const g=h+1,m=t.vertexCount;for(let p=0;p<=u;p++){const l=-Math.PI*.5+p/u*Math.PI,r=Math.cos(l),d=Math.sin(l);for(let f=0;f<=h;f++){const i=f/h*Math.PI*2,w=Math.cos(i),b=Math.sin(i),x=w*r,z=d,y=b*r;t.vertex([s+x*c,e+z*o,n+y*a],[x,z,y],f/h,p/u)}}for(let p=0;p<u;p++)for(let l=0;l<h;l++){const r=m+p*g+l,d=m+p*g+l+1,f=m+(p+1)*g+l,i=m+(p+1)*g+l+1;t.tri(d,r,f),t.tri(d,f,i)}}function Sf(t,s,e=2){let n=t.map(c=>[c[0],c[1]]);for(let c=0;c<e&&!(n.length<3);c++){const o=[];s||o.push(n[0]);const a=s?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],g=n[(h+1)%n.length];o.push([u[0]*.75+g[0]*.25,u[1]*.75+g[1]*.25]),o.push([u[0]*.25+g[0]*.75,u[1]*.25+g[1]*.75])}s||o.push(n[n.length-1]),n=o}return n}function Pa(t,s,e,n,c,o,a,h=0,u=.12,g=.38,m=2,p=zt){const l=m>0?Sf(n,a,m):[...n],r=l.length;if(r<(a?3:2))return;const f=c*.82*.5,i=o*.93,w=Math.min(.1,i*.2),b=Math.min(.075,f*.28),x=[];for(let M=0;M<r;M++){const k=l[a?(M-1+r)%r:Math.max(0,M-1)],A=l[M],I=l[a?(M+1)%r:Math.min(r-1,M+1)];let q=A[0]-k[0],_=A[1]-k[1];const P=Math.hypot(q,_);P>1e-6&&(q/=P,_/=P);let G=I[0]-A[0],E=I[1]-A[1];const L=Math.hypot(G,E);L>1e-6&&(G/=L,E/=L);let R=P>1e-6&&L>1e-6?q+G:L>1e-6?G:q,W=P>1e-6&&L>1e-6?_+E:L>1e-6?E:_;const j=Math.hypot(R,W)||1;R/=j,W/=j;const F=-W,C=R;let Q=1;if(P>1e-6&&L>1e-6){const et=F*-_+C*q;Q=et>.4?Math.min(1.35,1/et):1.35}x.push({rx:F,rz:C,scale:Q})}const z=l.map(([M,k])=>p(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?r:r-1;for(let M=0;M<S;M++){const k=(M+1)%r,A=z[M]-.14,I=z[k]-.14,q=z[M]+h+i,_=z[k]+h+i,P=q-w,G=_-w;t.quad(y(M,f,A),y(k,f,I),y(k,f*.96,G),y(M,f*.96,P)),t.quad(y(M,f*.96,P),y(k,f*.96,G),y(k,f-b,_),y(M,f-b,q)),t.quad(y(k,-f,I),y(M,-f,A),y(M,-f*.96,P),y(k,-f*.96,G)),t.quad(y(k,-f*.96,G),y(M,-f*.96,P),y(M,-(f-b),q),y(k,-(f-b),_)),t.quad(y(M,-(f-b),q),y(M,f-b,q),y(k,f-b,_),y(k,-(f-b),_)),t.quad(y(M,f,A),y(M,-f,A),y(k,-f,I),y(k,f,I))}if(!a){const M=z[0]-.14,k=z[0]+h+i;t.quad(y(0,-f,M),y(0,f,M),y(0,f-b,k),y(0,-(f-b),k));const A=r-1,I=z[A]-.14,q=z[A]+h+i;t.quad(y(A,f,I),y(A,-f,I),y(A,-(f-b),q),y(A,f-b,q))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%r],I=A[0]-k[0],q=A[1]-k[1],_=Math.hypot(I,q);if(_<.04)continue;const P=I/_,G=q/_,E=-G,L=P,R=Math.max(1,Math.round(_/.19));for(let W=0;W<R;W++){const j=(W+.5+v(e,-.22,.22))/R,F=k[0]+I*j,C=k[1]+q*j,Q=p(F,C)+h,et=o>.9?4:3;for(const rt of[-1,1])for(let Z=0;Z<et;Z++){const ct=(Z+.5+v(e,-.2,.2))/et,mt=Q+o*(.08+.84*ct),Wt=rt*f*(Z===et-1?.88:.98),$t=Mt(F+E*Wt,mt,C+L*Wt),Ft=Mt(E*rt*v(e,.45,.95)+P*v(e,-.75,.75),v(e,-.22,.62),L*rt*v(e,.45,.95)+G*v(e,-.75,.75));vo(s,$t,Ft,v(e,.12,.19),v(e,.08,.13),v(e,-1.1,1.1),.02,v(e,u,g))}for(const rt of[-.6,0,.6]){const Z=rt*f+v(e,-.04,.04),ct=Mt(F+E*Z,Q+o*v(e,.88,.97),C+L*Z),mt=Mt(E*v(e,-.65,.65)+P*v(e,-.75,.75),v(e,.28,.8),L*v(e,-.65,.65)+G*v(e,-.75,.75));vo(s,ct,mt,v(e,.13,.2),v(e,.09,.14),v(e,-1.2,1.2),.022,v(e,u,g))}}}}function Aa(t,s,e,n,c,o,a=0){const h=zt(n,c)+a,u=Mt(n,h-.14,c),g=16;for(let m=0;m<g;m++){const p=m<6?0:m<12?1:2,l=m*2.39996+v(e,-.22,.22),r=(p===0?.22:p===1?.52:.76)*o*v(e,.82,1.18),d=(p===0?1.42:p===1?1.12:.78)*o*v(e,.86,1.14),f=Math.cos(l),i=Math.sin(l),w=Mt(n+f*r,h+d,c+i*r);l0(t,u,w,.026*o,.015*o,5);const b=(p===0?.78:p===1?.88:.74)*o*v(e,.88,1.14),x=(.28+.08*(1-p*.2))*o*v(e,.88,1.14),z=Mt(f*.82,p===0?.72:p===1?.42:.16,i*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=Mt(f*.94,p===0?.24:p===1?-.14:-.36,i*.94).normalize(),M=v(e,.44,.82);vo(s,w,z,b*.62,x,v(e,-.35,.35),.045*o,M),vo(s,y,S,b*.58,x*.86,v(e,-.45,.45),.035*o,M+.04)}}function cc(t,s,e,n,c,o,a,h,u=0,g=.14,m=.38,p=zt){const l=h?c.length:c.length-1,r=o*.76,d=a*.9;for(let f=0;f<l;f++){const i=c[f],w=c[(f+1)%c.length],b=w[0]-i[0],x=w[1]-i[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let _=0;_<A;_++){const P=_/A,G=(_+1)/A,E=i[0]+b*P,L=i[1]+x*P,R=i[0]+b*G,W=i[1]+x*G,j=p(E,L),F=p(R,W),C=r*.5,Q=[[E-M*C,j-.12,L-k*C],[R-M*C,F-.12,W-k*C],[R+M*C,F-.12,W+k*C],[E+M*C,j-.12,L+k*C]],et=[[E-M*C*.94,j+u+d,L-k*C*.94],[R-M*C*.94,F+u+d,W-k*C*.94],[R+M*C*.94,F+u+d,W+k*C*.94],[E+M*C*.94,j+u+d,L+k*C*.94]];ws(t,Q,et)}const q=Math.max(1,Math.round(z/.42));for(let _=0;_<q;_++){const P=(_+.5)/q,G=i[0]+b*P+(n()-.5)*.06,E=i[1]+x*P+(n()-.5)*.06,L=p(G,E),R=L+u,W=Mt(G,L-.12,E),j=Mt(G,R+a*v(n,.78,.88),E);l0(s,W,j,.018,.008,4),Ic(s,e,n,j.clone(),Mt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,g,m);for(const F of[-1,1]){const C=R+a*v(n,.36,.72),Q=Mt(G,C,E),et=Mt(M*F,v(n,.08,.45),k*F).normalize();Ic(s,e,n,Q,et,o*.44,.21,.11,4,g,m)}}}}function Qi(t,s,e,n,c,o,a,h,u=36,g=0,m=.14,p=.4){const r=a*.84*.5,d=h*.94,f=Math.min(.11,d*.18),i=Math.min(.085,r*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const G=P/u*Math.PI*2,E=Math.cos(G),L=Math.sin(G);w.push(E),b.push(L),x.push(zt(n+E*o,c+L*o))}const z=(P,G,E)=>[n+w[P]*G,E,c+b[P]*G],y=o+r,S=o+r*.98,M=o+r-i,k=Math.max(.2,o-r),A=Math.max(.2,o-r*.98),I=Math.max(.2,o-r+i);for(let P=0;P<u;P++){const G=(P+1)%u,E=x[P]-.12,L=x[G]-.12,R=x[P]+g+d,W=x[G]+g+d,j=R-f,F=W-f;t.quad(z(G,y,L),z(P,y,E),z(P,S,j),z(G,S,F)),t.quad(z(G,S,F),z(P,S,j),z(P,M,R),z(G,M,W)),t.quad(z(P,k,E),z(G,k,L),z(G,A,F),z(P,A,j)),t.quad(z(P,A,j),z(G,A,F),z(G,I,W),z(P,I,R)),t.quad(z(P,I,R),z(G,I,W),z(G,M,W),z(P,M,R)),t.quad(z(G,k,L),z(P,k,E),z(P,y,E),z(G,y,L))}const q=2*Math.PI*o,_=Math.max(u*2,Math.round(q/.21));for(let P=0;P<_;P++){const G=(P+v(e,-.25,.25))/_*Math.PI*2,E=Math.cos(G),L=Math.sin(G),R=-L,W=E,j=zt(n+E*o,c+L*o)+g;for(let F=0;F<3;F++){const C=(F+.5+v(e,-.18,.18))/3,Q=j+h*(.14+.78*C),et=o+r*(F===2?.88:.96),rt=Mt(n+E*et,Q,c+L*et);for(let Z=0;Z<2;Z++){const ct=v(e,-.85,.85),mt=Mt(E*v(e,.45,.95)+R*ct,v(e,-.25,.65),L*v(e,.45,.95)+W*ct);vo(s,rt,mt,v(e,.16,.24),v(e,.11,.16),v(e,-1.1,1.1),v(e,.015,.035),v(e,m,p))}}for(let F=0;F<2;F++){const C=j+h*(.34+.42*F+v(e,-.06,.06)),Q=Math.max(.2,o-r*.94),et=Mt(n+E*Q,C,c+L*Q),rt=v(e,-.75,.75),Z=Mt(-E*v(e,.45,.9)+R*rt,v(e,-.15,.55),-L*v(e,.45,.9)+W*rt);vo(s,et,Z,v(e,.16,.23),v(e,.11,.16),v(e,-1,1),.025,v(e,m,p))}for(const F of[-r*.62,0,r*.62]){const C=o+F+v(e,-.05,.05),Q=Mt(n+E*C,j+h*v(e,.88,.96),c+L*C),et=Mt(E*v(e,-.65,.65)+R*v(e,-.75,.75),v(e,.28,.78),L*v(e,-.65,.65)+W*v(e,-.75,.75));vo(s,Q,et,v(e,.17,.25),v(e,.12,.17),v(e,-1.2,1.2),.025,v(e,m,p))}}}function fn(t,s,e,n,c,o,a,h,u,g=.24,m=5,p){const l=p??zt(n,c),r=o*v(e,.34,.42),d=Mt(n,l-.18,c),f=Mt(n+v(e,-.14,.14),l+r*.55,c+v(e,-.14,.14)),i=Mt(n+v(e,-.22,.22),l+r,c+v(e,-.22,.22));l0(t,d,f,g*1.15,g*.92,8),l0(t,f,i,g*.92,g*.74,8);for(let w=0;w<m;w++){const b=w/m*Math.PI*2+v(e,-.35,.35),x=a*v(e,.35,.56),z=(o-r)*v(e,.44,.65),y=i.clone().add(Mt(Math.cos(b)*x,z,Math.sin(b)*x));l0(t,i,y,g*.52,g*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+v(e,-.22,.22),k=a*v(e,.32,.55),A=(o-r)*v(e,.18,.46),I=y.clone().add(Mt(Math.cos(M)*k,A,Math.sin(M)*k));l0(t,y,I,g*.28,g*.11,5);for(let q=0;q<4;q++){const _=M+(q-1.5)*.85+e()*.3,P=Mt(Math.cos(_),v(e,-.15,.58),Math.sin(_)).normalize(),G=y.clone().lerp(I,.55+.45*(q/3));Ic(t,s,e,G,P,v(e,.65,1.15),v(e,.42,.68),v(e,.24,.38),7,h,u)}}}}function kf(t,s,e,n,c,o,a,h=.34){const u=zt(n,c),g=o*v(e,.33,.39),m=Mt(n,u-.22,c),p=Mt(n+v(e,-.12,.12),u+g*.54,c+v(e,-.12,.12)),l=Mt(n+v(e,-.18,.18),u+g,c+v(e,-.18,.18));l0(t,m,p,h*1.18,h*.94,8),l0(t,p,l,h*.94,h*.78,8);const r=(i,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=v(e,-.45,.72),S=w*v(e,.08,.68),M=Math.cos(y),k=Mt(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=i.clone().addScaledVector(k,S),I=k.clone().add(Mt(v(e,-.35,.35),v(e,-.25,.42),v(e,-.35,.35))),q=v(e,.45,.75),_=q*v(e,.68,.86);vo(s,A,I,q,_,v(e,-1.25,1.25),q*v(e,.08,.18),v(e,1.55,1.98))}},d=7;for(let i=0;i<d;i++){const w=i/d*Math.PI*2+v(e,-.24,.24),b=i%3===0,x=a*v(e,b?.3:.42,b?.5:.64),z=(o-g)*v(e,b?.48:.28,b?.68:.52),y=l.clone().add(Mt(Math.cos(w)*x,z,Math.sin(w)*x));l0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+v(e,-.18,.18),k=a*v(e,.32,.56),A=(o-g)*v(e,b?.16:.04,b?.44:.34),I=y.clone().add(Mt(Math.cos(M)*k,A,Math.sin(M)*k));I.y=Math.max(u+4.35,I.y),l0(t,y,I,h*.28,h*.11,5);const q=y.clone().lerp(I,.58);r(q,.95,10);for(let _=0;_<3;_++){const P=M+(_-1)*.72+v(e,-.22,.22),G=v(e,.85,1.45),E=v(e,-.18,.78),L=y.clone().lerp(I,.7+.3*(_/2)),R=L.clone().add(Mt(Math.cos(P)*G,E,Math.sin(P)*G));R.y=Math.max(u+4.15,R.y),l0(t,L,R,.036,.012,4),r(R,1.05,14)}}}const f=u+o*.76;for(let i=0;i<18;i++){const w=i*2.39996+e()*.4,b=a*v(e,.14,.72),x=f+(1-b/(a*.85)*.55)*o*.19+v(e,-.4,.45);r(Mt(n+Math.cos(w)*b,x,c+Math.sin(w)*b),1.15,10)}}function Qo(t,s,e,n,c=3,o=0,a=0){if(s.length<2)return;const h=[],u=[],g=s.length;for(let M=0;M+1<g;M++){const k=s[Math.max(0,M-1)],A=s[M],I=s[M+1],q=s[Math.min(g-1,M+2)],_=e[Math.max(0,M-1)],P=e[M],G=e[M+1],E=e[Math.min(g-1,M+2)],L=M===g-2?c+1:c;for(let R=0;R<L;R++){const W=R/c,j=W*W,F=j*W,C=(Q,et,rt,Z)=>.5*(2*et+(-Q+rt)*W+(2*Q-5*et+4*rt-Z)*j+(-Q+3*et-3*rt+Z)*F);h.push(Mt(C(k.x,A.x,I.x,q.x),C(k.y,A.y,I.y,q.y),C(k.z,A.z,I.z,q.z))),u.push(Math.max(.004,C(_,P,G,E)))}}const m=h.length,p=n+1,l=[];for(let M=0;M<m;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(m-1,M+1)];l.push(A.clone().sub(k).normalize())}const r=[],d=[],f=l[0],i=Math.abs(f.y)>.92?Mt(1,0,0):Mt(0,1,0);let w=f.clone().cross(i).normalize();for(let M=0;M<m;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?Mt(1,0,0):Mt(0,1,0)).normalize();const I=k.clone().cross(w).normalize();r.push(w.clone()),d.push(I)}const b=[],x=[],z=[0];for(let M=1;M<m;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<m;M++){const k=M/Math.max(1,m-1),A=M===0?u[1]-u[0]:M===m-1?u[m-1]-u[m-2]:(u[M+1]-u[M-1])*.5,I=M===0?Math.max(1e-4,z[1]-z[0]):M===m-1?Math.max(1e-4,z[m-1]-z[m-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),q=A/I,_=[],P=[];for(let G=0;G<=n;G++){const E=G/n*Math.PI*2,L=Math.cos(E),R=Math.sin(E),W=r[M].clone().multiplyScalar(L).addScaledVector(d[M],R),j=o>0?1+o*(.62*Math.sin(E*5+a+k*4.2)+.38*Math.cos(E*3-a*1.3+k*6.5)):1,F=u[M]*j,C=h[M].clone().addScaledVector(W,F),Q=W.clone().addScaledVector(l[M],-q).normalize();_.push(Je(C)),P.push(Je(Q))}b.push(_),x.push(P)}const y=t.vertexCount;for(let M=0;M<m;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<m;M++)for(let k=0;k<n;k++){const A=y+M*p+k,I=y+M*p+k+1,q=y+(M+1)*p+k,_=y+(M+1)*p+k+1;t.tri(A,I,_),t.tri(A,_,q)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),I=Je(A),q=h[M].clone().addScaledVector(A,k?u[M]*.25:0),_=t.vertex(Je(q),I,0,0),P=t.vertexCount;for(let G=0;G<n;G++)t.vertex(b[M][G],I,0,0);for(let G=0;G<n;G++){const E=(G+1)%n;k?t.tri(_,P+G,P+E):t.tri(_,P+E,P+G)}};S(0,!1),S(m-1,!0)}function c1(t,s,e,n,c,o,a){const h=n.clone().normalize(),u=e.clone(),g=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),p=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Qo(t,[u,g,m,p,l],[c,o*.96,o*1.12,o*.88,o*.34],14,2,.1,s()*Math.PI*2);for(let r=0;r<5;r++){const d=r/5*Math.PI*2+v(s,-.28,.28),f=m.clone().add(Mt(Math.cos(d)*o*.32,-.03,Math.sin(d)*o*.32)),i=f.clone().add(Mt(Math.cos(d)*o*.56,v(s,.02,.09),Math.sin(d)*o*.56)),w=i.clone().add(Mt(Math.cos(d)*o*.22,.05,Math.sin(d)*o*.22));Qo(t,[f,i,w],[o*.46,o*.4,o*.14],10,2,.08,r)}for(let r=0;r<a;r++){const d=r/a*Math.PI*2+v(s,-.32,.32),f=o*v(s,.22,.68),i=p.clone().add(Mt(Math.cos(d)*f,v(s,-.05,.04),Math.sin(d)*f)),w=v(s,.22,.42),b=v(s,.06,.18),x=i.clone().add(Mt(Math.cos(d)*b*.68,w*.52,Math.sin(d)*b*.68)),z=x.clone().add(Mt(Math.cos(d+v(s,-.3,.3))*b*.36,w*.48,Math.sin(d+v(s,-.3,.3))*b*.36)),y=v(s,.02,.03);if(Qo(t,[i,x,z],[y,y*.58,.007],8,2),r%2===0){const S=d+(r%4===0?.65:-.65),M=v(s,.14,.24),k=x.clone().add(Mt(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Qo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function Pf(t,s,e,n){const c=zt(e,n),o=(d,f,i)=>Mt(e+d,c+f,n+i),a=[o(0,-.2,0),o(.014,.16,-.01),o(.044,.66,-.026),o(.056,1.24,-.016),o(.02,1.76,.016),o(-.02,2.18,.028)];Qo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const f=d/5*Math.PI*2+v(s,-.22,.22),i=o(Math.cos(f)*.26,-.18,Math.sin(f)*.26),w=o(Math.cos(f)*.18,.12,Math.sin(f)*.18),b=o(Math.cos(f)*.09,.48,Math.sin(f)*.09);Qo(t,[i,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Qo(t,[o(-.08,1.84,.05),o(-.22,1.96,.1),o(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const g=[u.clone().add(Mt(.04,-.04,-.02)),o(.24,2.66,-.15),o(.42,3.2,-.27),o(.48,3.68,-.34),o(.46,4.04,-.34)];Qo(t,g,[.158,.136,.122,.114,.124],12,3,.05,.9),c1(t,s,g[4],Mt(.06,1,-.05),.124,.182,8);const m=[g[2].clone(),o(.64,3.38,-.18),o(.79,3.68,-.09)];Qo(t,m,[.106,.092,.1],12,2,.06,2.1),c1(t,s,m[2],Mt(.26,.95,.14),.1,.154,7);const p=[u.clone().add(Mt(-.04,-.04,.02)),o(-.24,2.62,.14),o(-.38,3.16,.25),o(-.44,3.64,.3),o(-.4,3.98,.29)];Qo(t,p,[.152,.132,.118,.11,.12],12,3,.05,1.7),c1(t,s,p[4],Mt(-.08,1,.06),.12,.176,8);const l=[u.clone().add(Mt(-.1,.08,.06)),o(-.46,2.64,.28),o(-.76,3,.45),o(-.84,3.44,.49)];Qo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),c1(t,s,l[3],Mt(-.18,.98,.12),.1,.152,7);const r=[u.clone().add(Mt(-.02,0,-.04)),o(-.08,2.74,-.34),o(-.14,3.28,-.56),o(-.12,3.72,-.62)];Qo(t,r,[.132,.112,.1,.108],12,3,.05,3.6),c1(t,s,r[3],Mt(-.04,.98,-.18),.108,.156,7)}function Af(t,s,e,n,c,o,a){const h=zt(c,o),u=[Mt(c,h-.2,o),Mt(c,h+a*.35,o),Mt(c,h+a*.72,o),Mt(c,h+a,o)];Qo(t,u,[.3,.22,.12,.028],12,3);const g=19;for(let p=0;p<g;p++){const l=p/(g-1),r=h+gt(2.4,a-.18,l),d=gt(3.45,.38,Math.pow(l,.9)),f=p<7?8:p<14?7:6,i=p*.68;for(let w=0;w<6;w++){const b=i+w/6*Math.PI*2+v(n,-.18,.18),x=Mt(c+Math.cos(b)*.14,r-.04,o+Math.sin(b)*.14),z=Mt(Math.cos(b)*.85,.52,Math.sin(b)*.85);vo(e,x,z,gt(.64,.28,l),gt(.24,.13,l),v(n,-.45,.45),.035,v(n,.08,.24))}for(let w=0;w<f;w++){const b=i+w/f*Math.PI*2+v(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=Mt(c,r,o),k=Mt(c+x*d*.56,r-d*.06,o+z*d*.56),A=Mt(c+x*d,r+d*.19,o+z*d);l0(t,M,k,gt(.052,.02,l),gt(.032,.012,l),5),l0(s,M.clone().lerp(k,.18),k.clone().add(Mt(0,.03,0)),gt(.14,.06,l),gt(.11,.045,l),6),l0(s,k.clone().add(Mt(0,.03,0)),A.clone().add(Mt(0,.04,0)),gt(.11,.045,l),gt(.042,.018,l),6);const I=Math.max(5,Math.round(d*4.2));for(let q=1;q<=I;q++){const _=q/I,P=_<.56?M.clone().lerp(k,_/.56):k.clone().lerp(A,(_-.56)/.44),G=gt(1,.58,_*.72)*gt(1,.48,l);for(const E of[-1,1]){const L=Mt(x*.64+y*E*.74,v(n,.24,.58),z*.64+S*E*.74);vo(e,P,L,v(n,.34,.48)*G,v(n,.14,.2)*G,v(n,-.55,.55),.03,v(n,.08,.3));const R=Mt(x*.42+y*E*.46,v(n,.72,1.08),z*.42+S*E*.46);vo(e,P.clone().add(Mt(0,.03,0)),R,v(n,.24,.36)*G,v(n,.11,.16)*G,v(n,-.7,.7),.025,v(n,.1,.34))}}for(let q=0;q<4;q++){const _=Mt(x*.78+y*(q-1.5)*.36,v(n,.55,.98),z*.78+S*(q-1.5)*.36);vo(e,A,_,gt(.38,.2,l),gt(.15,.09,l),v(n,-.45,.45),.025,v(n,.1,.32))}}}const m=Mt(c,h+a-.22,o);l0(s,m,m.clone().add(Mt(0,.65,0)),.075,.014,6);for(let p=0;p<10;p++){const l=p*2.39996+n()*.22,r=m.clone().add(Mt(Math.cos(l)*.05,p*.06,Math.sin(l)*.05)),d=Mt(Math.cos(l)*.32,1,Math.sin(l)*.32);vo(e,r,d,v(n,.26,.38),v(n,.1,.15),v(n,-.45,.45),.02,v(n,.08,.28))}}function Ef(t,s,e,n,c,o,a,h,u){const g=zt(n,c),m=v(e,-.07,.07),p=v(e,-.07,.07),l=e()*Math.PI*2,r=10,d=[0,.16,.38,.58,.75,.87,.94],f=[.94,.98,.94,.82,.64,.38,.18],i=[];for(let M=0;M<d.length;M++){const k=d[M],A=M===0?g-.22:g+o*k,I=n+m*k,q=c+p*k,_=a*f[M],P=[];for(let G=0;G<r;G++){const E=G/r*Math.PI*2+l*.25,L=1+.08*Math.sin(E*2+l+k*3.1)+.05*Math.cos(E*3-l*1.4+k*4.5),R=_*L;P.push([I+Math.cos(E)*R,A,q+Math.sin(E)*R])}i.push(P)}for(let M=0;M+1<i.length;M++){const k=i[M],A=i[M+1];for(let I=0;I<r;I++){const q=(I+1)%r;t.quad(k[q],k[I],A[I],A[q])}}const w=[n+m*.97,g+o*.97,c+p*.97],b=i[i.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<r;M++){const k=(M+1)%r,A=t.vertex(b[k],x,0,0),I=t.vertex(b[M],x,0,0);t.tri(z,A,I)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=g+o*k,I=n+m*k,q=c+p*k,_=k<.36?gt(.95,.98,k/.36):gt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*_,G=8;for(let E=0;E<G;E++){const L=l+M*.48+E/G*Math.PI*2+v(e,-.18,.18),R=Math.cos(L),W=Math.sin(L),F=R*h+W*u>-.15?4:1,C=Mt(I+R*P*.9,A,q+W*P*.9),Q=-W,et=R;for(let rt=0;rt<F;rt++){const Z=C.clone().add(Mt(Q*v(e,-.16,.16)+R*v(e,-.04,.05),v(e,-.2,.22),et*v(e,-.16,.16)+W*v(e,-.04,.05))),ct=Mt(R*v(e,.36,.72)+Q*v(e,-.34,.34),v(e,.65,1.08),W*v(e,.36,.72)+et*v(e,-.34,.34)),mt=gt(.37,.23,k)*v(e,.84,1.18),Wt=mt*v(e,.44,.58);vo(s,Z,ct,mt,Wt,v(e,-.75,.75),mt*.09,v(e,.1,.46))}}}const S=Mt(n+m*.94,g+o*.92,c+p*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*v(e,.06,.24),I=S.clone().add(Mt(Math.cos(k)*A,v(e,-.14,.16),Math.sin(k)*A)),q=Mt(Math.cos(k)*v(e,.28,.55),v(e,.75,1.05),Math.sin(k)*v(e,.28,.55)),_=v(e,.23,.33);vo(s,I,q,_,_*v(e,.46,.6),v(e,-.8,.8),_*.09,v(e,.12,.44))}}function t2(t,s,e,n,c,o=0){const a=s(t.base.ironGreen),h=s(t.base.steel),u=s(t.base.ceramicWhite),g=zt(e,n)+o;l0(a,Mt(e,g-.18-o,n),Mt(e,g+.04,n),.075,.075,8),io(a,e,n,1,0,-.14,.14,-.14,.14,g-.02,g+.035);for(const d of[-.1,.1])for(const f of[-.1,.1])l0(h,Mt(e+d,g+.03,n+f),Mt(e+d,g+.055,n+f),.012,.012,6);const m=g+c-.56;l0(a,Mt(e,g+.035,n),Mt(e,g+.52,n),.095,.068,10),l0(a,Mt(e,g+.52,n),Mt(e,m,n),.056,.038,10),l0(a,Mt(e,g+.49,n),Mt(e,g+.55,n),.088,.078,10);const p=m+.09,l=p+.28,r=l+.19;l0(a,Mt(e,m,n),Mt(e,p,n),.065,.14,6),l0(u,Mt(e,p,n),Mt(e,l,n),.135,.195,6);for(let d=0;d<6;d++){const f=d/6*Math.PI*2;l0(a,Mt(e+Math.cos(f)*.142,p,n+Math.sin(f)*.142),Mt(e+Math.cos(f)*.202,l,n+Math.sin(f)*.202),.011,.011,4)}l0(a,Mt(e,l,n),Mt(e,r,n),.25,.025,6),l0(a,Mt(e,r,n),Mt(e,r+.08,n),.024,.008,6)}function e2(t,s,e,n,c=.87){const o=s(t.redStripe),a=s(t.base.ironBlack),h=zt(e,n);Tc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;Tc(o,e,h,n,[[u,.01],[u,c*.34],[u,c*.69],[u,c-.042],[u*.94,c-.022],[u*.72,c-.007],[u*.36,c],[0,c+.004]],20,1,c)}function o2(t,s,e,n,c=0){const o=s(t.base.painted),a=s(t.base.lifeRing),h=s(t.redStripe),u=s(t.base.ironBlack),g=s(t.base.steel),m=n[0]-e[0],p=n[1]-e[1],l=Math.hypot(m,p)||1,r=m/l,d=p/l,f=zt(e[0],e[1]),i=zt(n[0],n[1]);io(u,e[0],e[1],r,d,-.21,.21,-.19,.19,f-.12,f+.08),io(o,e[0],e[1],r,d,-.19,.19,-.17,.17,f+.08,f+1.04),io(a,e[0],e[1],r,d,-.2,.2,-.18,.18,f+1.04,f+1.12),l0(g,Mt(e[0]-d*.17,f+.95,e[1]+r*.17),Mt(e[0]-d*.25,f+.95,e[1]+r*.25),.075,.068,12);const w=-d,b=r,x=.21,z=Mt(e[0]+w*x+r*.05,f+.95,e[1]+b*x+d*.05),y=Mt(n[0]+w*x-r*.02,i+.95,n[1]+b*x-d*.02),S=z.distanceTo(y),M=e[0]+w*x,k=f+.95,A=e[1]+b*x,I=c*Math.PI/180,q=Math.cos(I),_=Math.sin(I),P=c>0?0:(i-f)/Math.max(.1,S),G=(Wt,$t,Ft)=>[M+r*(Wt*q-$t*_)+w*Ft,k+Wt*_+$t*q+Wt*P,A+d*(Wt*q-$t*_)+b*Ft],E=2,L=2+S+.04,R=G(-.04,-.045,-.024),W=G(S,-.045,-.024),j=G(S,-.045,.024),F=G(-.04,-.045,.024),C=G(-.04,.045,-.024),Q=G(S,.045,-.024),et=G(S,.045,.024),rt=G(-.04,.045,.024);h.quadUV(F,j,et,rt,[E,0],[L,0],[L,.09],[E,.09]),h.quadUV(W,R,C,Q,[L,0],[E,0],[E,.09],[L,.09]),h.quadUV(rt,et,Q,C,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(R,W,j,F,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(j,W,Q,et,[L,0],[L+.05,0],[L+.05,.09],[L,.09]),h.quadUV(R,F,rt,C,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const Z=n[0]+w*x,ct=n[1]+b*x,mt=zt(Z,ct);io(g,Z,ct,r,d,-.11,.11,-.11,.11,mt-.1,mt+.025),io(a,Z,ct,r,d,-.04,.04,-.04,.04,mt+.025,mt+.91),l0(a,Mt(Z,mt+.9,ct),Mt(Z+w*.075,mt+1.03,ct+b*.075),.018,.014,6),l0(a,Mt(Z,mt+.9,ct),Mt(Z-w*.075,mt+1.03,ct-b*.075),.018,.014,6),io(u,Z,ct,r,d,-.09,-.04,-.04,.04,mt+.52,mt+.64)}function If(t,s,e){const n=s(t.carPaint),c=s(t.carGlass),o=s(t.tyre),a=s(t.base.steel),h=s(t.base.ironBlack),u=s(t.base.ceramicWhite),g=s(t.base.lifeRing),m=e.length,p=e.width,l=e.height,r=Math.cos(e.angle),d=Math.sin(e.angle),f=-d,i=r,w=m*.31,b=zt(e.x-r*w,e.z-d*w),x=zt(e.x+r*w,e.z+d*w),z=Et=>gt(b,x,Et/(2*w)+.5),y=(Et,Vt,q0)=>[e.x+r*Et+f*q0,z(Et)+Vt,e.z+d*Et+i*q0],S=(Et,Vt,q0,G0,Ut)=>[y(Et,Ut,q0),y(Vt,Ut,q0),y(Vt,Ut,G0),y(Et,Ut,G0)],M=(Et,Vt,q0=!0)=>{const G0=Vt.length,Ut=Vt[0].length,y0=Array.from({length:G0},()=>Array.from({length:Ut},()=>[0,0,0])),Y0=(d0,a0,Ot)=>{const Zt=Vt[d0+1][a0],it=Vt[d0][a0],wt=Vt[d0+1][Ot],St=it[0]-Zt[0],At=it[1]-Zt[1],Dt=it[2]-Zt[2],It=wt[0]-Zt[0],Ct=wt[1]-Zt[1],s0=wt[2]-Zt[2],h0=At*s0-Dt*Ct,B0=Dt*It-St*s0,S0=St*Ct-At*It;for(const[yt,qt]of[[d0+1,a0],[d0,a0],[d0,Ot],[d0+1,Ot]])y0[yt][qt][0]+=h0,y0[yt][qt][1]+=B0,y0[yt][qt][2]+=S0};for(let d0=0;d0+1<G0;d0++)for(let a0=0;a0+1<Ut;a0++)Y0(d0,a0,a0+1);const b0=Et.vertexCount;for(let d0=0;d0<G0;d0++)for(let a0=0;a0<Ut;a0++){const Ot=y0[d0][a0],Zt=Math.hypot(Ot[0],Ot[1],Ot[2])||1;Et.vertex(Vt[d0][a0],[Ot[0]/Zt,Ot[1]/Zt,Ot[2]/Zt],d0/Math.max(1,G0-1),a0/Math.max(1,Ut-1))}for(let d0=0;d0+1<G0;d0++)for(let a0=0;a0+1<Ut;a0++){const Ot=b0+(d0+1)*Ut+a0,Zt=b0+d0*Ut+a0,it=b0+d0*Ut+(a0+1),wt=b0+(d0+1)*Ut+(a0+1);Et.tri(Ot,Zt,it),Et.tri(Ot,it,wt)}if(q0)for(let d0=0;d0+1<G0;d0++)Et.quad(Vt[d0+1][Ut-1],Vt[d0][Ut-1],Vt[d0][0],Vt[d0+1][0]);const E0=(d0,a0)=>{let Ot=0,Zt=0,it=0;for(const It of d0)Ot+=It[0],Zt+=It[1],it+=It[2];const wt=[Ot/Ut,Zt/Ut,it/Ut],St=a0?[r,0,d]:[-r,0,-d],At=Et.vertex(wt,St,0,0),Dt=Et.vertexCount;for(let It=0;It<Ut;It++){const Ct=a0?G0-1:0,s0=y0[Ct][It],h0=Math.hypot(s0[0],s0[1],s0[2])||1;let B0=St[0]*.65+s0[0]/h0*.35,S0=St[1]*.65+s0[1]/h0*.35,yt=St[2]*.65+s0[2]/h0*.35;const qt=Math.hypot(B0,S0,yt)||1;Et.vertex(d0[It],[B0/qt,S0/qt,yt/qt],0,0)}for(let It=0;It<Ut;It++){const Ct=(It+1)%Ut;a0?Et.tri(At,Dt+It,Dt+Ct):Et.tri(At,Dt+Ct,Dt+It)}};E0(Vt[0],!1),E0(Vt[G0-1],!0)},k=(Et,Vt,q0,G0,Ut,y0,Y0,b0,E0,d0,a0,Ot,Zt)=>[y(Et,Vt,-q0),y(Et,G0,-Ut),y(Et,y0,-Y0),y(Et,b0,-E0),y(Et,d0,-a0),y(Et,Ot,-Zt),y(Et,Ot,Zt),y(Et,d0,a0),y(Et,b0,E0),y(Et,y0,Y0),y(Et,G0,Ut),y(Et,Vt,q0)],A=l>1.53,I=l<=1.47,q=A?.325:.295,_=.2,P=p*.5,G=m*.5,E=A?.24:.2,L=A?.92:.83,R=A?.86:.76,W=A?.66:.57,j=A?.92:I?.86:.81;for(const Et of[-1,1]){const Vt=Et*w,q0=z(Vt)+q;for(const G0 of[-1,1]){const Ut=G0*(P-.018),y0=Ut-G0*_,Y0=Mt(e.x+r*Vt+f*y0,q0,e.z+d*Vt+i*y0),b0=Mt(e.x+r*Vt+f*Ut,q0,e.z+d*Vt+i*Ut);l0(o,Y0,b0,q,q,18);const E0=Ut+G0*.016,d0=y0-G0*.035;l0(h,Mt(e.x+r*Vt+f*d0,q0+.022,e.z+d*Vt+i*d0),Mt(e.x+r*Vt+f*E0,q0+.022,e.z+d*Vt+i*E0),q*1.13,q*1.09,16);const a0=Mt(e.x+r*Vt+f*(Ut-G0*.006),q0,e.z+d*Vt+i*(Ut-G0*.006)),Ot=Mt(e.x+r*Vt+f*(Ut+G0*.015),q0,e.z+d*Vt+i*(Ut+G0*.015));l0(a,a0,Ot,q*.68,q*.6,16);const Zt=Mt(e.x+r*Vt+f*(Ut+G0*.022),q0,e.z+d*Vt+i*(Ut+G0*.022));l0(h,Ot,Zt,q*.22,q*.16,10)}}ws(h,S(-G+.14,G-.14,-P+.16,P-.16,E-.04),S(-G+.1,G-.1,-P+.1,P-.1,E+.08)),n.seed=e.seed;const F=G*.43,C=I||A?-G+.28:-G*.64,Q=gt(F,G-.22,.38),et=gt(F,G-.16,.74),rt=[k(-G,E+.1,P*.64,E+.17,P*.76,.52,P*.81,j-.16,P*.78,j-.06,P*.7,j-.03,P*.48),k(-G+.13,E+.03,P*.82,E+.09,P*.93,.55,P*.97,j-.09,P*.94,j-.01,P*.86,j+.02,P*.66),k(C,E,P*.89,E+.06,P*.97,.56,P,L-.08,P*.98,L,P*.91,L+.03,P*.72),k(gt(C,F,.34),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.98,L,P*.91,L+.025,P*.74),k(gt(C,F,.72),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.97,L-.01,P*.9,L+.02,P*.72),k(F,E,P*.89,E+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(Q,E+.01,P*.88,E+.07,P*.96,.51,P*.98,gt(R,W,.3)-.05,P*.93,gt(R,W,.28),P*.84,gt(R,W,.24)+.048,P*.56),k(et,E+.02,P*.84,E+.08,P*.92,.47,P*.94,gt(R,W,.74)-.04,P*.88,gt(R,W,.74)+.01,P*.78,gt(R,W,.72)+.045,P*.5),k(G-.13,E+.04,P*.76,E+.1,P*.86,.44,P*.89,W-.02,P*.82,W+.025,P*.72,W+.04,P*.44),k(G,E+.09,P*.58,E+.15,P*.69,.41,P*.74,W-.07,P*.68,W-.03,P*.58,W-.015,P*.34)];M(n,rt,!0);const Z=G*.06,ct=A?-G+.34:I?-G+.42:-G*.44,mt=gt(ct,Z,.52),Wt=A?-G+.14:I?-G+.16:-G*.64,$t=F-.01,Ft=P*.88,Qt=P*.69,f0=P*.5,i0=l-.06,H0=(Et,Vt,q0,G0,Ut,y0,Y0)=>[y(Et,Vt,-Ut),y(Et,q0,-y0),y(Et,G0,-Y0),y(Et,G0,Y0),y(Et,q0,y0),y(Et,Vt,Ut)],v0=gt(L,i0,.54),ee=gt(Ft,Qt,.46)+.025;M(c,[H0(Wt,L-.02,L+.04,L+.08,Ft*.82,Ft*.78,Ft*.7),H0(gt(Wt,ct,.65),L-.02,gt(L,i0,.48),gt(L,i0,.82),Ft*.94,ee*.94,Qt*.96),H0(ct+.06,L-.02,v0,i0-.008,Ft,ee,Qt),H0(mt,L-.02,v0+.01,i0+.006,Ft,ee+.01,Qt+.008),H0(Z-.04,L-.02,v0,i0-.01,Ft*.98,ee*.98,Qt*.98),H0(gt(Z,$t,.58),L-.02,gt(L,i0,.36),gt(L,i0,.56),Ft*.94,Ft*.86,Qt*.95),H0($t,L-.02,L+.03,L+.06,Ft*.84,Ft*.78,Ft*.68)],!1);const de=(Et,Vt,q0,G0,Ut)=>[y(Et,Vt-.018,-G0),y(Et,Vt,-G0*.94),y(Et,gt(Vt,q0,.68),-gt(G0,Ut,.55)),y(Et,q0,-Ut),y(Et,q0,Ut),y(Et,gt(Vt,q0,.68),gt(G0,Ut,.55)),y(Et,Vt,G0*.94),y(Et,Vt-.018,G0)];M(n,[de(ct-.04,i0-.018,l-.038,Qt*.98,f0*.92),de(ct+.18,i0+.002,l-.006,Qt+.014,f0+.02),de(mt,i0+.012,l+.008,Qt+.018,f0+.025),de(Z-.16,i0+.004,l-.008,Qt+.012,f0+.015),de(Z+.04,i0-.02,l-.044,Qt*.97,f0*.9)],!0);for(const Et of[-1,1]){const Vt=Et*(Ft+.008),q0=Et*(Qt+.008);l0(n,Mt(...y($t,L-.01,Vt)),Mt(...y(Z,i0,q0)),.036,.028,8);const G0=gt(ct,Z,.5);l0(h,Mt(...y(G0,L-.01,Vt)),Mt(...y(G0,i0,q0)),.032,.028,8),l0(n,Mt(...y(Wt+.05,L-.01,Vt)),Mt(...y(ct+.04,i0,q0)),.056,.044,8);const Ut=F-.16,y0=Mt(...y(Ut,L+.01,Et*(P*.91))),Y0=Mt(...y(Ut-.03,L+.048,Et*(P+.1)));l0(h,y0,Y0,.016,.014,6);const b0=Math.min(Et*(P+.03),Et*(P+.14)),E0=Math.max(Et*(P+.03),Et*(P+.14)),d0=Math.min(Et*(P+.045),Et*(P+.125)),a0=Math.max(Et*(P+.045),Et*(P+.125));ws(n,S(Ut-.08,Ut+.02,b0,E0,L+.018),S(Ut-.06,Ut+.01,d0,a0,L+.095))}ws(h,S(G-.09,G-.002,-.44,.44,E+.08),S(G-.1,G+.004,-.4,.4,E+.18)),ws(h,S(G-.09,G+.005,-.33,.33,W-.155),S(G-.11,G-.008,-.3,.3,W-.055));for(const Et of[-1,1]){const Vt=Et*.33,q0=Et*(P*.77),G0=Et*(P*.95),Ut=Math.min(Vt,q0),y0=Math.max(Vt,q0),Y0=W-.135,b0=W-.048;ws(h,S(G-.11,G+.002,Ut,y0,Y0-.014),S(G-.13,G-.012,Ut,y0,b0+.014));const E0=Et>0?[y(G+.008,Y0,Vt),y(G-.045,Y0+.01,q0)]:[y(G-.045,Y0+.01,q0),y(G+.008,Y0,Vt)],d0=Et>0?[y(G-.012,b0,Vt),y(G-.07,b0+.015,q0)]:[y(G-.07,b0+.015,q0),y(G-.012,b0,Vt)];u.quad(E0[1],E0[0],d0[0],d0[1]);const a0=y(G-.045,Y0+.01,q0),Ot=y(G-.23,Y0+.042,G0),Zt=y(G-.07,b0+.015,q0),it=y(G-.26,b0+.048,G0);Et>0?u.quad(Ot,a0,Zt,it):u.quad(a0,Ot,it,Zt);const wt=Et*(P*.81),St=Et*(P*.965),At=j-.21,Dt=j-.09,It=Math.min(Vt,wt),Ct=Math.max(Vt,wt);ws(h,S(-G-.006,-G+.08,It,Ct,At-.012),S(-G+.006,-G+.095,It,Ct,Dt+.012));const s0=y(-G-.01,At,Vt),h0=y(-G+.042,At+.01,wt),B0=y(-G+.01,Dt,Vt),S0=y(-G+.064,Dt+.01,wt);Et>0?g.quad(s0,h0,S0,B0):g.quad(h0,s0,B0,S0);const yt=y(-G+.23,At+.025,St),qt=y(-G+.24,Dt+.025,St);Et>0?g.quad(h0,yt,qt,S0):g.quad(yt,h0,S0,qt)}ws(h,S(-G-.002,-G+.09,-P*.6,P*.6,E+.08),S(-G+.008,-G+.1,-P*.64,P*.64,E+.17)),ws(u,S(G-.025,G+.01,-.23,.23,E+.16),S(G-.03,G+.008,-.23,.23,E+.255)),ws(u,S(-G-.01,-G+.025,-.23,.23,E+.2),S(-G-.008,-G+.03,-.23,.23,E+.295))}function rc(t,s,e,n,c,o,a,h,u,g,m){const p=e(t),l=e(s.base.ironBlack),r=e(s.tyre),d=-a,f=o,i=m??zt(n,c),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+o*z*(w-.16)+d*y*(b-.16),M=c+a*z*(w-.16)+f*y*(b-.16);l0(r,Mt(S-o*.03,i+.1,M-a*.03),Mt(S+o*.03,i+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+o*z+d*S,i+y,c+a*z+f*S];ws(p,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,g-.16,-b+.02),x(w-.02,g-.16,-b+.02),x(w-.02,g-.16,b-.02),x(-w+.02,g-.16,b-.02)]),io(p,n,c,o,a,-w-.02,w+.02,-b-.02,b+.02,i+g-.16,i+g-.08),ws(p,[x(-w,g-.08,-b),x(w,g-.08,-b),x(w,g-.08,b),x(-w,g-.08,b)],[x(-w+.1,g,-b+.08),x(w-.1,g,-b+.08),x(w-.1,g,b-.08),x(-w+.1,g,b-.08)]);for(const z of[-1,1])l0(l,Mt(n+o*z*(w-.02),i+g*.56,c+a*z*(w-.02)),Mt(n+o*z*(w+.07),i+g*.56,c+a*z*(w+.07)),.032,.028,6);io(l,n,c,o,a,-w*.6,w*.6,b+.01,b+.05,i+g-.14,i+g-.1)}function Tf(t,s,e,n,c,o){const a=s(t.greenIgloo),h=s(t.base.ironBlack),u=s(t.base.steel),g=zt(e,n);l0(h,Mt(e,g-.08,n),Mt(e,g+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<m.length;d++)l0(a,Mt(e,g+m[d][0],n),Mt(e,g+m[d+1][0],n),m[d][1],m[d+1][1],12);l0(u,Mt(e,g+1.63,n),Mt(e,g+1.78,n),.06,.04,8);const p=Math.hypot(c,o)||1,l=c/p,r=o/p;l0(h,Mt(e+l*.56,g+1.16,n+r*.56),Mt(e+l*.69,g+1.2,n+r*.69),.14,.13,10)}function qf(t,s,e,n,c,o){const a=s(t.base.timberBench),h=s(t.base.ironBlack),u=zt(e,n),g=Math.hypot(c,o)||1,m=c/g,l=o/g,r=-m,d=1.55;for(let f=0;f<4;f++){const i=-.15+f*.105;io(a,e,n,l,r,-d*.5,d*.5,i-.044,i+.044,u+.425,u+.458)}for(let f=0;f<3;f++){const i=-.22-f*.025,w=u+.54+f*.115;io(a,e,n,l,r,-d*.5,d*.5,i-.016,i+.016,w,w+.088)}for(const f of[-d*.5+.14,d*.5-.14])io(h,e,n,l,r,f-.024,f+.024,.15,.2,u-.08,u+.44),io(h,e,n,l,r,f-.024,f+.024,-.25,-.2,u-.08,u+.86),io(h,e,n,l,r,f-.02,f+.02,-.22,.19,u+.39,u+.43),io(h,e,n,l,r,f-.022,f+.022,-.22,.18,u+.61,u+.645),io(h,e,n,l,r,f-.018,f+.018,.14,.18,u+.43,u+.62)}function _f(t,s,e,n,c,o){const a=s(t.base.steel),h=s(t.base.ceramicWhite),u=s(t.base.ironBlack),g=s(t.carGlass),m=zt(e,n),p=Math.hypot(c,o)||1,l=c/p,r=o/p,d=r,f=-l,i=3.25;l0(a,Mt(e,m-.15,n),Mt(e,m+i,n),.042,.036,10);const w=m+.84,b=m+2.28;io(a,e,n,d,f,-.37,.37,.04,.072,w-.02,b+.02),io(h,e,n,d,f,-.34,.34,.072,.08,w,b),io(h,e,n,d,f,-.34,.34,.032,.04,w,b),io(u,e,n,d,f,-.055,.055,.02,.14,m+2.7,m+2.79);const x=m+i;l0(u,Mt(e,x-.02,n),Mt(e+l*.42,x+.13,n+r*.42),.034,.028,6);const z=e+l*.44,y=n+r*.44,S=x+.14,M=(k,A,I)=>[z+d*k+l*I,S+A+I*.3,y+f*k+r*I];ws(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),ws(g,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),ws(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function Gf(t,s,e,n,c,o){const a=s(t.base.steel),h=s(t.disabledBlue),u=s(t.sign("wheelchair")),g=zt(e,n),m=Math.hypot(c,o)||1,p=c/m,l=o/m,r=l,d=-p,f=2.15;l0(a,Mt(e,g-.14,n),Mt(e,g+f,n),.032,.03,12);const i=.25,w=g+f-.5,b=g+f;io(a,e,n,r,d,-i,i,.024,.042,w,b),io(h,e,n,r,d,-.242,i-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+r*y+p*M,S,n+d*y+l*M],z=i-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Df(t,s){var g;const e=Kt(39601),n=s(t.base.bark),c=s(t.base.palmBark),o=s(t.base.timberGreen),a=s(t.base.foliageCore),h=s(t.leaf),u=Bc(e,.55,(m,p,l,r,d)=>l0(n,m,p,l,r,d),(m,p,l,r,d,f,i)=>Oc(h,m,p,l,r,d,f,i));{const[m,p]=bc,l=.16;Qi(a,h,e,m,p,4.45,.85,.78,36,l,.14,.4);const r=un.island.tallPalm;hn(c,o,h,e,r.x,r.z,r.height,18);const d=un.island.euphorbia;zf(n,o,e,d.x,d.z,d.height,l);for(const f of un.island.plants){const[i,w]=f.at;Sa(c,o,h,e,i,w,f.scale,l)}for(const[f,i,w]of[[m+1.55,p-1.25,.95],[m-1.35,p+1.85,.85],[m+2,p+.15,.8]])wr(n,h,e,f,i,w,l)}{const m=un.centreRowPalms.items,p=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<_1.length;S++){const[M,k]=_1[S],A=(g=m[S])==null?void 0:g.at,I=Number.isFinite(M)?M:A?A[0]:-80,q=Number.isFinite(k)?k:A?A[1]:-30;hn(c,o,h,e,I,q,p[S%p.length],16)}Pa(a,h,e,[He(123,-1.35),He(126.2,-1.35),He(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Pa(a,h,e,[He(129,-1.35),He(129,-3.1),He(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=la.junctionLawn,[r,d]=He(l.pollardedTree.s,l.pollardedTree.o);Pf(n,e,r,d);{const[S,M]=He(129.6,-6.4),k=zt(S,M),A=(G,E,L)=>Mt(S+G,k+E,M+L);Qo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=A(.02,1.85,-.06),q=[.2,1.85,3.45,5.05];for(const G of q){const E=v(e,.95,1.35),L=I.clone().add(Mt(Math.cos(G)*E*.55,v(e,.45,.72),Math.sin(G)*E*.55)),R=I.clone().add(Mt(Math.cos(G)*E,v(e,.95,1.32),Math.sin(G)*E));Qo(n,[I,L,R],[.095,.062,.028],8,2),ka(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let W=0;W<18;W++){const j=W*2.39996+e()*.4,F=v(e,-.25,.85),C=Math.cos(F),Q=Mt(Math.cos(j)*C,Math.sin(F),Math.sin(j)*C),et=R.clone().addScaledVector(Q,v(e,.12,.58)),rt=v(e,.24,.36);vo(h,et,Q,rt,rt*.58,v(e,-1,1),.03,v(e,.38,.78))}}ka(a,S,k+3.2,M,.92,.42,.92,10,6);for(let G=0;G<26;G++){const E=G*2.39996+e()*.35,L=v(e,.15,1.45),R=Mt(S+Math.cos(E)*L,k+v(e,2.85,3.68),M+Math.sin(E)*L),W=Mt(Math.cos(E)*.75,v(e,.1,.85),Math.sin(E)*.75),j=v(e,.24,.38);vo(h,R,W,j,j*.56,v(e,-1.1,1.1),.03,v(e,.4,.8))}const[_,P]=He(129.1,-7.2);Aa(o,h,e,_,P,.52)}const[f,i]=He(l.featheryTree.s,l.featheryTree.o);fn(n,h,e,f,i,4.6,2.1,.34,.74,.18,5);const[w,b]=He(l.birdOfParadise.s,l.birdOfParadise.o);Aa(o,h,e,w,b,.8);const[x,z]=la.junctionLantern.at,y=Math.max(.14,gr(x,z)+.055-zt(x,z));t2(t,s,x,z,la.junctionLantern.height,y);for(const S of un.westStripTrees.items){const[M,k]=S.at,A=gr(M,k);S.kind==="palm"?hn(c,o,h,e,M,k,9.4*S.scale,16,A):fn(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])cc(a,n,h,e,[bn(S,3.65),bn(M,3.65)],.55,.65,!1,0,.16,.38,gr)}{const m=s(t.plaster),p=s(t.base.timberDark),l=s(t.base.ironBlack),r=-42.75,d=-41.25,f=7.75,[i,w]=bo(0,0),[b,x]=bo(0,-1),z=Math.hypot(b-i,x-w)||1,y=(b-i)/z,S=(x-w)/z,M=(E,L)=>{const R=Math.abs(L-E),W=[],j=Math.max(2,Math.round(R/4));for(let rt=0;rt<=j;rt++)W.push(bo(gt(E,L,rt/j),f));Pa(a,h,e,W,1.04,3.65,!1,0,.1,.42,0);const F=E+.4,C=L-.4;if(C<=F)return;const et=Math.max(2,Math.round((C-F)/1.18)+1);for(let rt=0;rt<et;rt++){const Z=et>1?rt/(et-1):.5,ct=gt(F,C,Z),mt=rt===0||rt===et-1,Wt=mt?.04:v(e,0,.16),[$t,Ft]=bo(ct,f+Wt),Qt=5.1+.55*Math.sin(ct*.14+.5)+.32*Math.cos(ct*.33)+v(e,-.28,.34),f0=Math.max(4.35,Math.min(6.1,Qt)),i0=mt?.6:v(e,.6,.7);Ef(a,h,e,$t,Ft,f0,i0,y,S)}};M(-98,r-.38),M(d+.38,-11.2);{const E=bo(r,f),L=bo(d,f),R=L[0]-E[0],W=L[1]-E[1],j=Math.hypot(R,W)||1,F=R/j,C=W/j,Q=bo((r+d)*.5,f),et=zt(Q[0],Q[1]);for(const Z of[r-.18,d+.18]){const[ct,mt]=bo(Z,f-.1),Wt=zt(ct,mt);io(m,ct,mt,F,C,-.18,.18,-.2,.2,Wt-.16,Wt+2.28),io(m,ct,mt,F,C,-.22,.22,-.24,.24,Wt+2.28,Wt+2.36)}const rt=9;for(let Z=0;Z<rt;Z++){const ct=gt(-j*.48,j*.48,Z/rt),mt=gt(-j*.48,j*.48,(Z+.86)/rt);io(p,Q[0],Q[1],F,C,ct,mt,-.028,.028,et+.05,et+2.02)}io(p,Q[0],Q[1],F,C,-j*.49,j*.49,-.045,.045,et+.35,et+.47),io(p,Q[0],Q[1],F,C,-j*.49,j*.49,-.045,.045,et+1.56,et+1.68),io(l,Q[0],Q[1],F,C,j*.34,j*.46,-.06,.06,et+1.02,et+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,L,R,W]of k)kf(n,h,e,E,L,R,W,.34);for(const E of un.eastRoadTrees.items.slice(0,4)){const[L,R]=E.at;fn(n,h,e,L,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[A,I]=[-100.4,-70.6];hn(c,o,h,e,A,I,11.2,18,zt(A,I)+.195);const[q,_]=bo(2.6,-5.6),[P,G]=bo(8.2,-4.4);hn(c,o,h,e,q,_,11.8,18),hn(c,o,h,e,P,G,10.6,16)}{const m=vs.parterre.corners,[p,l,r,d]=m,f=(p[0]+l[0]+r[0]+d[0])/4,i=(p[1]+l[1]+r[1]+d[1])/4,w=l[0]-p[0],b=l[1]-p[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=d[0]-p[0],M=d[1]-p[1],k=Math.hypot(S,M)||1,A=S/k,I=M/k,q=x*.5,_=k*.5,P=(b0,E0)=>[f+z*b0+A*E0,i+y*b0+I*E0],G=vs.parterre.hedge.inset,E=q-G,L=_-G;cc(a,n,h,e,[P(-E,-L),P(E,-L),P(E,L),P(-E,L)],.55,.65,!0,.04,.14,.36);const[R,W]=vs.parterre.fountain.centre;Qi(a,h,e,R,W,vs.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const b0 of[-1,1])for(const E0 of[-1,1]){const d0=[P(b0*(E-1.15),E0*(L-1.25)),P(b0*.9,E0*(L-1.25)),P(b0*.9,E0*3.8),P(b0*(E-1.15),E0*1.6)];cc(a,n,h,e,d0,.32,.44,!0,.04,.14,.38);const[a0,Ot]=P(b0*(E-2),E0*(L-2.3));u.shrub(Mt(a0,zt(a0,Ot)-.1,Ot),b0*2+E0,.52,.55,1.68)}const[j,F]=vs.parterre.nwCorner.topiaryAt,C=zt(j,F);l0(n,Mt(j,C-.14,F),Mt(j,C+.55,F),.13,.1,8),l0(a,Mt(j,C+.42,F),Mt(j,C+1.38,F),.56,.54,12);for(let b0=0;b0<18;b0++){const E0=b0/18*Math.PI*2,d0=C+.48+b0%3*.32;Ic(n,h,e,Mt(j,d0,F),Mt(Math.cos(E0),.25,Math.sin(E0)).normalize(),.52,.22,.12,4,.12,.34)}const[Q,et]=vs.parterre.nwCorner.yuccaAt;wr(n,h,e,Q,et,.72);const rt=.18;Pa(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,rt,.12,.38,2),Pa(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,rt,.12,.38,2);for(const b0 of un.southEnd.plants){const[E0,d0]=b0.at;b0.kind==="norfolk_pine"?Af(n,a,h,e,E0,d0,13.5):b0.kind==="fan_palm"?Sa(c,o,h,e,E0,d0,b0.scale,rt):b0.kind==="bird_of_paradise"?Aa(o,h,e,E0,d0,b0.scale*1.12,rt):hn(c,o,h,e,E0,d0,9.2*b0.scale,16,zt(E0,d0)+rt)}Aa(o,h,e,-47.4,32.2,1.18,rt),Aa(o,h,e,-48.6,33.3,1.05,rt),Sa(c,o,h,e,-49.7,33.6,.88,rt),Sa(c,o,h,e,-55.4,34.6,.86,rt),wr(n,h,e,-47,32.5,.78,rt);const mt=vs.courtyard;fn(n,h,e,mt.shadeTree.at[0],mt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),hn(c,o,h,e,mt.officePalm.at[0],mt.officePalm.at[1],10.6,16);for(const b0 of mt.southPalms)Sa(c,o,h,e,b0.at[0],b0.at[1],b0.scale);const[Wt,$t]=ko.binYard.front,Ft=$t[0]-Wt[0],Qt=$t[1]-Wt[1],f0=Math.hypot(Ft,Qt)||1,i0=Ft/f0,H0=Qt/f0,v0=-.8547,ee=.5191,de=(b0,E0)=>[Wt[0]+i0*b0+v0*E0,Wt[1]+H0*b0+ee*E0],Et=zt((Wt[0]+$t[0])*.5,(Wt[1]+$t[1])*.5),Vt=Et+2.72;for(const[b0,E0]of[[3.75,.34],[10.4,-.32]]){const[d0,a0]=de(b0,E0),[Ot,Zt]=de(b0+.15,E0*.6),[it,wt]=de(b0+.3,.02),St=Mt(d0,zt(d0,a0)-.16,a0),At=Mt(Ot,Et+1.35,Zt),Dt=Mt(it,Vt+.12,wt);Qo(n,[St,At,Dt],[.09,.068,.05],10,2)}{const[E0,d0]=de(.25,.04);let a0=Mt(E0,Vt+.12,d0);for(let Ot=1;Ot<=12;Ot++){const Zt=gt(.25,13.85,Ot/12),[it,wt]=de(Zt,.05+.08*Math.sin(Zt*1.1)),St=Mt(it,Vt+.12+.07*Math.cos(Zt*1.4),wt);l0(n,a0,St,.042,.034,6),a0=St}}const q0=36;for(let b0=0;b0<q0;b0++){const E0=b0/(q0-1),d0=gt(.28,13.82,E0),[a0,Ot]=de(d0,.1+.07*Math.sin(d0*1.35)),Zt=Math.exp(-Math.pow((d0-4.8)/2.6,2))*.14,it=.8+.15*Math.sin(d0*.85+.3)+.1*Math.cos(d0*1.95-.6)+Zt+v(e,-.05,.05),wt=Math.max(.62,Math.min(1.12,it)),St=v(e,.44,.62);ka(a,a0+v0*.06,Vt+wt*.36,Ot+ee*.06,.34,wt*.42,.34,8,5);for(let Dt=0;Dt<32;Dt++){const It=Dt*2.39996+e()*.45,Ct=v(e,-.12,.96),s0=Math.cos(Ct),h0=Mt(Math.cos(It)*s0,Math.sin(Ct),Math.sin(It)*s0),B0=v(e,-.34,.34),S0=v(e,-.32,St*.82),yt=v(e,.02,wt*.92),qt=Mt(a0+i0*B0+v0*S0,Vt+yt,Ot+H0*B0+ee*S0),Bt=Dt%6===0,m0=Bt?v(e,.12,.17):v(e,.14,.2);vo(h,qt,h0,m0,m0*v(e,.62,.78),v(e,-1.3,1.3),m0*.13,Bt?v(e,1.06,1.44):v(e,.22,.62))}const At=.44+.08*Math.sin(d0*1.4+.9)+v(e,-.05,.06);for(let Dt=0;Dt<16;Dt++){const It=(Dt+v(e,.05,.95))/16,Ct=-It*At,s0=gt(.4,.16,It)+v(e,-.05,.07),h0=v(e,-.26,.26),B0=Mt(a0+i0*h0+v0*s0,Vt+.14+Ct,Ot+H0*h0+ee*s0),S0=Mt(v0*v(e,.32,.78)+i0*v(e,-.45,.45),v(e,-.96,-.22),ee*v(e,.32,.78)+H0*v(e,-.45,.45)),yt=Dt%6===1,qt=yt?v(e,.11,.16):v(e,.13,.19);vo(h,B0,S0,qt,qt*v(e,.6,.76),v(e,-1.1,1.1),qt*.13,yt?v(e,1.06,1.44):v(e,.22,.6))}for(let Dt=0;Dt<7;Dt++){const It=(Dt+.5)/7,Ct=Mt(a0-v0*v(e,.18,.36)+i0*v(e,-.22,.22),Vt+.14-It*.36,Ot-ee*v(e,.18,.36)+H0*v(e,-.22,.22)),s0=Mt(-v0*.55+i0*v(e,-.35,.35),v(e,-.75,.15),-ee*.55+H0*v(e,-.35,.35)),h0=Dt===0,B0=v(e,.13,.19);vo(h,Ct,s0,B0,B0*.68,v(e,-1,1),B0*.12,h0?v(e,1.08,1.42):v(e,.24,.56))}}const G0=ko.binStoreDetails.front.shrub;cc(a,n,h,e,[de(G0.from,.48),de(G0.to,.48)],G0.depth,G0.height,!1,0,.12,.34);const Ut=ko.binStoreDetails.front.planter,[y0,Y0]=de(Ut.t,.375);u.shrub(Mt(y0,Et+.42,Y0),9.1,Ut.plantHeight,.42,1.24)}{const[m,p]=ds.barriers;o2(t,s,m.pivot,m.restPost,0),m.bollard&&e2(t,s,m.bollard[0],m.bollard[1],.87),o2(t,s,p.pivot,p.restPost,68);const[l,r]=As.lantern.at;t2(t,s,l,r,3.55,.05);{const Ut=pn.frame.origin,y0=pn.frame.toward,Y0=We(Ut,[y0[0]-Ut[0],y0[1]-Ut[1]]),b0=(E0,d0)=>ft(Y0,E0,1.25);Pa(a,h,e,[b0(.85),b0(3.55),b0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Ut=As.juanGrisMouth.planter,[y0,Y0]=Ut.at,b0=zt(y0,Y0);u.climber(Mt(y0,b0+Ut.height-.12,Y0),Mt(y0-.15,b0+1.05,Y0-.1),Mt(y0-.42,b0+1.78,Y0-.2),1.26);for(let E0=0;E0<26;E0++){const d0=E0/26,a0=Mt(y0-d0*.48+v(e,-.18,.18),b0+Ut.height+.16+d0*1.18,Y0-d0*.22+v(e,-.12,.18)),Ot=Mt(v(e,-.6,.6),v(e,-.35,.75),v(e,.2,.9)),Zt=E0%4===0,it=Zt?v(e,.11,.16):v(e,.12,.18);vo(h,a0,Ot,it,it*.68,v(e,-1.1,1.1),.02,Zt?v(e,1.06,1.44):v(e,.24,.58))}}{fn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Ut=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[y0,Y0]=As.juanGrisMouth.plaque.face;for(let E0=0;E0+1<Ut.length;E0++){const d0=Ut[E0],a0=Ut[E0+1],Ot=4;for(let Zt=0;Zt<Ot;Zt++){const it=(Zt+.5)/Ot,wt=gt(d0[0],a0[0],it)-y0*.14,St=gt(d0[1],a0[1],it)-Y0*.14,At=zt(wt,St)+1.96;ka(a,wt,At+.18,St,.28,.22,.28,7,4);for(let Dt=0;Dt<19;Dt++){const It=Dt%4===0,Ct=Mt(wt+v(e,-.35,.35)+y0*v(e,-.22,.28),At+v(e,-.22,.52),St+v(e,-.35,.35)+Y0*v(e,-.22,.28)),s0=Mt(y0*v(e,-.2,.85)+v(e,-.4,.4),v(e,-.45,.85),Y0*v(e,-.2,.85)+v(e,-.4,.4)),h0=It?v(e,.12,.17):v(e,.13,.2);vo(h,Ct,s0,h0,h0*.7,v(e,-1.2,1.2),h0*.12,It?v(e,1.06,1.44):v(e,.22,.6))}}}const b0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[E0,d0,a0]of b0)hn(c,o,h,e,E0,d0,a0,16);fn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),fn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,f=.22;for(const Ut of As.planting){const[y0,Y0]=Ut.at;Ut.kind==="bird_of_paradise"?Aa(o,h,e,y0,Y0,Ut.scale,d):Ut.kind==="cycad"?Sa(c,o,h,e,y0,Y0,Ut.scale*.65,d):Ut.kind==="feathery_tree"?fn(n,h,e,y0,Y0,5.4*Ut.scale,2.3*Ut.scale,.32,.68,.17,4,zt(y0,Y0)+d):Ut.kind==="bougainvillea"&&u.shrub(Mt(y0,zt(y0,Y0)+f-.04,Y0),y0,1.2*Ut.scale,.85*Ut.scale,1.28)}{const Ut=v2.surfaces.find(E0=>E0.id==="picasso-entry-planter"),y0=(Ut==null?void 0:Ut.outline)??[],Y0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],b0=s(t.base.bark);for(const[E0,d0,a0]of Y0){const Ot=zt(E0,d0)+f;ka(b0,E0,Ot+.02,d0,a0*.92,.075,a0*.92,8,4),ka(a,E0,Ot+a0*.32,d0,a0*.72,a0*.42,a0*.72,8,5);for(let Zt=0;Zt<22;Zt++){const it=Zt*2.39996+e()*.5,wt=a0*v(e,.1,.95),St=Ot+v(e,.05,a0*.88),At=Mt(E0+Math.cos(it)*wt,St,d0+Math.sin(it)*wt),Dt=Mt(Math.cos(it)*v(e,.35,.95),v(e,.25,.95),Math.sin(it)*v(e,.35,.95)),It=Zt%5===0,Ct=It?v(e,.09,.14):v(e,.11,.18);vo(h,At,Dt,Ct,Ct*.72,v(e,-1.1,1.1),.02,It?v(e,1.08,1.44):v(e,.16,.56))}}for(const[E0,d0]of y0){const a0=gt(E0,-112,.28),Ot=gt(d0,-64.3,.28);if(Math.hypot(a0- -111.8,Ot- -64.1)<.42)continue;const Zt=zt(a0,Ot)+f;for(let it=0;it<8;it++){const wt=it*2.39996+e()*.4,St=Mt(a0+Math.cos(wt)*.14,Zt+v(e,.04,.18),Ot+Math.sin(wt)*.14),At=Mt(Math.cos(wt)*.7,v(e,.3,.9),Math.sin(wt)*.7),Dt=v(e,.1,.16);vo(h,St,At,Dt,Dt*.7,v(e,-1,1),.018,it===0?v(e,1.1,1.42):v(e,.18,.54))}}}for(const Ut of T2)If(t,s,Ut);const[i,w]=ds.southRow.points,b=We(i,[w[0]-i[0],w[1]-i[1]]),[x,z]=ft(b,6.35,2.05);Gf(t,s,x,z,-b.cx,-b.cz);const[y,S]=ft(b,-1.55,1.85);e2(t,s,y,S,.87);const[M,k]=vs.parterre.nwCorner.benchAt;qf(t,s,M,k,-.85,.52);const[A,I]=vs.parterre.nwCorner.signAt;_f(t,s,A,I,-.52,-.85);const[q,_]=ko.binYard.front,P=_[0]-q[0],G=_[1]-q[1],E=Math.hypot(P,G)||1,L=P/E,R=G/E,W=ko.frame.east,j=zt((q[0]+_[0])*.5,(q[1]+_[1])*.5)+.02,F=ko.binStoreDetails.containers,[C,Q,et]=F.size;for(let Ut=0;Ut<F.count;Ut++){const y0=gt(F.from,F.to,Ut/Math.max(1,F.count-1)),Y0=q[0]+L*y0+W[0]*F.inward,b0=q[1]+R*y0+W[1]*F.inward;rc(t.yellowBin,t,s,Y0,b0,L,R,C,Q,et,j)}{const Ut=s(t.base.ironBlack),y0=s(t.base.ceramicWhite),Y0=ko.binStoreDetails.inside.lantern,b0=-11.5+Y0.fromNorthWall,[E0,d0]=bo(b0,-.14),[a0,Ot]=bo(b0,-.14-Y0.out),Zt=Math.min(j+Y0.y,j+2.35);io(Ut,E0,d0,L,R,-.05,.05,-.02,.02,Zt-.34,Zt+.08),l0(Ut,Mt(E0,Zt,d0),Mt(a0,Zt,Ot),.018,.016,6),l0(Ut,Mt(E0,Zt-.3,d0),Mt(gt(E0,a0,.72),Zt,gt(d0,Ot,.72)),.013,.012,5),l0(Ut,Mt(a0,Zt,Ot),Mt(a0,Zt+.08,Ot),.04,.1,6),l0(y0,Mt(a0,Zt+.08,Ot),Mt(a0,Zt+.32,Ot),.1,.15,6),l0(Ut,Mt(a0,Zt+.32,Ot),Mt(a0,Zt+.48,Ot),.19,.02,6)}const rt=[-34.24,9.81],Z=[-5.33,43.75],ct=Math.hypot(Z[0]-rt[0],Z[1]-rt[1])||1,mt=(Z[0]-rt[0])/ct,Wt=(Z[1]-rt[1])/ct,$t=-Wt,Ft=mt,Qt=(Ut,y0)=>[rt[0]+mt*Ut+$t*y0,rt[1]+Wt*Ut+Ft*y0];for(const Ut of[17.4,19.3]){const[y0,Y0]=Qt(Ut,1.05);Tf(t,s,y0,Y0,$t,Ft)}const[f0,i0]=Qt(21.4,1);rc(t.disabledBlue,t,s,f0,i0,mt,Wt,1.32,1.04,1.44);const[H0,v0]=Qt(23.1,1);rc(t.yellowBin,t,s,H0,v0,mt,Wt,1.32,1.04,1.44);const[ee,de,Et]=y1.containers.size,Vt=Math.atan2(49.6-48.9,-6.6- -8),q0=Math.cos(Vt),G0=Math.sin(Vt);for(const[Ut,y0]of y1.containers.centres)rc(t.greyBin,t,s,Ut,y0,q0,G0,ee,de,Et);{const[Ut,y0]=qr,Y0=zt(Ut,y0),b0=s(t.blueBollard),E0=s(t.base.ironBlack);Tc(E0,Ut,Y0,y0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const d0=.78,a0=.136;Tc(b0,Ut,Y0,y0,[[a0,.015],[a0,d0*.36],[a0,d0*.52],[a0,d0*.64],[a0,d0*.8],[a0,d0-.048],[a0*.94,d0-.024],[a0*.72,d0-.008],[a0*.36,d0],[0,d0+.004]],20,1,d0);const Ot=Mn.eastTerrace.ring,Zt=Ot[3],it=Ot[4],wt=it[0]-Zt[0],St=it[1]-Zt[1],At=Math.hypot(wt,St)||1,Dt=wt/At,It=St/At,Ct=-It,s0=Dt,h0=(zt(Zt[0],Zt[1])+zt(it[0],it[1]))*.5,B0=h0+3.6,S0=[.81,.84,.87,.9,.93,.955,.98];for(let e0=0;e0<S0.length;e0++){const Jt=S0[e0],Yt=Zt[0]+wt*Jt+Ct*1.45,u0=Zt[1]+St*Jt+s0*1.45,P0=Mt(Yt,B0+v(e,.05,.28),u0),w0=v(e,.85,1.55),F0=v(e,.25,.82),M0=v(e,-.4,.4),c0=Mt(Yt+Ct*w0*.52+Dt*M0*.5,P0.y-F0*.32,u0+s0*w0*.52+It*M0*.5),C0=Mt(Yt+Ct*w0+Dt*M0,Math.max(h0+2.65,P0.y-F0),u0+s0*w0+It*M0);Qo(n,[P0,c0,C0],[.016,.01,.005],6,2);for(let K0=0;K0<18;K0++){const pe=.16+.84*(K0/17),Se=pe<.5?P0.clone().lerp(c0,pe*2):c0.clone().lerp(C0,(pe-.5)*2),V0=K0%2===0?1:-1,Ht=Mt(Ct*v(e,.45,.9)+Dt*V0*v(e,.25,.72),v(e,-.75,.15),s0*v(e,.45,.9)+It*V0*v(e,.25,.72)),o0=v(e,.12,.19);vo(h,Se,Ht,o0,o0*v(e,.24,.34),v(e,-.9,.9),.014,v(e,.34,.68))}}{const e0=Zt[0]+wt*.68-Ct*2.8,Jt=Zt[1]+St*.68-s0*2.8;fn(n,h,e,e0,Jt,7.6,2.5,.1,.34,.24,5)}const yt=kr.points,qt=yt[1],Bt=yt[2],m0=Bt[0]-qt[0],Nt=Bt[1]-qt[1],t0=Math.hypot(m0,Nt)||1,L0=m0/t0,ce=Nt/t0,Me=ce,_t=-L0,n0=1.95;for(let e0=0;e0<12;e0++){const Jt=gt(.42,.94,e0/11),Yt=qt[0]+m0*Jt-Me*.48,u0=qt[1]+Nt*Jt-_t*.48,w0=zt(Yt,u0)+n0,F0=v(e,.32,.86),M0=Mt(Yt+Me*.26,w0+F0*.55,u0+_t*.26);l0(n,Mt(Yt,w0-.5,u0),M0,.022,.01,5);for(let c0=0;c0<14;c0++){const C0=c0*2.39996+e()*.5,K0=Mt(Yt+L0*v(e,-.35,.35)+Me*v(e,-.05,.42),w0+v(e,-.04,F0),u0+ce*v(e,-.35,.35)+_t*v(e,-.05,.42)),pe=Mt(Me*v(e,.2,.85)+L0*Math.cos(C0)*.55,v(e,.15,.95),_t*v(e,.2,.85)+ce*Math.cos(C0)*.55),Se=c0===0&&e0%2===0,V0=v(e,.11,.18);vo(h,K0,pe,V0,V0*v(e,.42,.64),v(e,-1,1),.018,Se?v(e,1.08,1.42):v(e,.18,.58))}}}}}function Wf(t,s){const e=new ps;e.name="X3";const n=yf(t),c=new Map;function o(a){let h=c.get(a);return h||(h=new Ie,c.set(a,h)),h}xf(n,o,s),vf(n,o),Df(n,o);for(const[a,h]of c){if(h.vertexCount===0)continue;const u=new _e(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==s&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function Lf(t,s){const e=Kt(2446),n=s(t.bark),c=s(fe({key:"e1-garden",params:{side:os},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),o=Bc(e,.65,(l,r,d,f,i)=>l0(n,l,r,d,f,i),(l,r,d,f,i,w,b)=>{const x=new lt(-Math.sin(r),0,Math.cos(r)).multiplyScalar(f*.5),z=l.clone().add(new lt(Math.cos(r)*d,i-w,Math.sin(r)*d)),y=l.clone().lerp(z,.48);y.y+=w*.26,c.seed=b,c.quad(Je(l),Je(y.clone().add(x)),Je(z),Je(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=la.furtherNorthLawn,g=Pe(a.s,a.o,Be+1.78);l0(n,Pe(a.s,a.o,Be),g,.21,.16,9);for(let l=0;l<7;l++){const r=Pe(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Be+2.25+e()*.44);l0(n,g,r,.11,.064,8),o.shrub(r,l,.42,.21)}o.shrub(Pe(h.s,h.o,Be),h.s,h.height,h.radius,1.2);for(const l of[-1,1])o.climber(Pe(104.2+l*.83,-4.35,Be),Pe(104.2+l*.76,-4.38,1.43),Pe(104.2+l*1.63,-4.39,1.83),1.25);const m=s(t.ironGreen);l0(m,Pe(u.s,u.o,Be),Pe(u.s,u.o,u.height+Be),.048,.033,10),l0(m,Pe(u.s,u.o,u.height+Be),Pe(u.s,u.o,u.height+Be+.08),.09,.2,8),l0(s(t.ceramicWhite),Pe(u.s,u.o,u.height+Be+.08),Pe(u.s,u.o,u.height+Be+.35),.15,.21,8),l0(m,Pe(u.s,u.o,u.height+Be+.35),Pe(u.s,u.o,u.height+Be+.55),.26,.017,8);const p=s(t.timberGreen);for(const l of la.candelabraCacti.items){const r=Pe(l.s,l.o,.88);l0(n,Pe(l.s,l.o,-.36),r,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const f=d*2.4,i=(.12+.32*e())*l.spread,w=l.s+Math.cos(f)*i,b=l.o+Math.sin(f)*i*.68,x=Pe(w,b,1.5+e()*.61),z=Pe(w,b,l.height-.9*e());l0(p,r,x,.105,.086,6),l0(p,x,z,.091,.045,6);const y=Pe(w+.19*Math.cos(f),b+.19*Math.sin(f),x.y+.35);l0(p,x,y,.071,.056,6),l0(p,y,Pe(w+.19*Math.cos(f),b+.19*Math.sin(f),z.y-.26),.055,.027,6)}}return o}function jf(t,s){const e=new ps;e.name="E1";const n=new Map;function c(d){return n.has(d)||n.set(d,new Ie),n.get(d)}function o(d,f,i){const[w,b]=He(d,f);return[w,i,b]}function a(d,f,i,w,b,x,z,y=z){es(c(d),[o(f,w,z),o(f,b,z),o(i,b,y),o(i,w,y)],0,x)}const h=c(s),u=[[Fa,0],[Fa+.5,-.012],[90.8,-.012],[93.1,Be-.014],[Ua,Be-.014]];for(let d=1;d<u.length;d++){const[f,i]=u[d-1],[w,b]=u[d];h.quad(o(f,-6,0),o(f,-5,i),o(w,-5,b),o(w,-6,0)),h.quad(o(f,-5,i),o(f,2,i),o(w,2,b),o(w,-5,b)),h.quad(o(f,2,i),o(f,3,0),o(w,3,0),o(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const g=pl();a(g,Fa,h1,-.95,.95,-.4,0),a(g,h1,S1,f1,.95,-.4,0,Be);for(const[d,f]of[h1,ea[1],ea[0]].entries()){const i=[ea[1],ea[0],S1][d],w=qa((f+i)/2,-.4);a(t.stucco,f,i,-.95,f1,-.4,w-.032);const b=d===2?i:i-.085;a(g,f,b,-.95,f1,w-.032,w),b<i&&a(t.junctionStone,b,i,-.95,f1,w-.032,w)}a(g,S1,96.6,-.95,.95,-.4,Be),a(g,94.6,96.6,-2,-.95,-.4,Be),a(g,96.6,Ua,-.95,.95,-.4,Be),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Be);const m=Zc.gardenWall;a(t.stucco,...Ea(m.s),-4.76,-4.54,-.4,Be+m.heightStart,Be+m.heightEnd),a(t.stucco,...Ea(m.s),-4.23,-4.07,-.4,Be+.15,Be+.38),a(t.stucco,Fa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+qa(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let f=0;f<8;f++)a(t.timber,d-.45+f*.114,d-.344+f*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const f=m.door.s-.575+d*.048,i=w=>Math.sqrt(Math.max(0,w*w-(f+.024-m.door.s)**2));a(t.painted,f,f+.048,-4.55,-4.46,Be,Be+1.58+i(.58)),Math.abs(f+.024-m.door.s)<.46&&a(t.timberDark,f,f+.047,-4.47,-4.44,Be,Be+1.49+i(.46))}const p=Lf(t,c);for(const d of u2.planters){const[f,i]=d.s;if(f<71||i>Ua)continue;const[w,b]=[...d.o].sort((y,S)=>y-S),x=y=>Math.max(qa(y,w),qa(y,b),qa(y,.5))+d.height,z=[f,h1,...ea.slice().reverse(),i].filter(y=>y>=f&&y<=i);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=d.height>.3||d.id==="cervantes-alberto-corner-bed";A&&d.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const I=Math.ceil((M-S)/.5);for(let q=0;q<I;q++){const _=(q+.5)/I,P=S+(M-S)*_,G=Pe(P,(w+b)/2,x(S)*(1-_)+x(M)*_);p.shrub(G,P,d.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}d.coping==="brick"&&a(t.terracotta,f,i,w-.015,w+.135,x(f),x(f)+.038)}const l=Zc.seatPillar;a(t.stucco,...Ea(l.s),-1.8,-.95,-.4,Be+l.seatHeight),a(t.stucco,...Ea(l.s),-1.8,-1.37,Be+l.seatHeight,Be+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Be+l.pillarHeight,Be+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Be+.54,Be+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Be+.57,Be+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Be+1.15,Be+1.36);const r=Zc.brickSteps;for(let d=0;d<r.risers;d++){const f=-.95-d*.28,i=Be+r.totalRise*(d+1)/r.risers;a(t.painted,...Ea(r.s),f-.28,f,-.4,i-.036);for(let w=0;w<6;w++){const b=r.s[0]+w*.126;a(t.terracotta,b,b+.124,f-.28,f+.015,i-.036,i)}}a(t.terracotta,...Ea(r.s),-2.18,-1.79,-.4,Be+r.totalRise);for(const[d,f]of n){const i=new _e(f.build(),d);i.receiveShadow=!0,i.castShadow=d!==s,i.name="E1-"+d.name,e.add(i)}return e.add(Wf(t,s)),e}function Ea(t){return[t[0],t[1]]}function Rf({x0:t,x1:s,z0:e,z1:n}){const[c,o]=He(71.7,-6),[a,h]=He(123,-6),[u,g]=He(123,3),[m,p]=He(71.7,3),l=Math.min(n,Jo.z1),r=new Os([[t,-n],[t,-e],[-118,-e],[a,-h],[c,-o],[m,-p],[u,-g],[-84,-34],[-84,-l],[s,-l],[s,-n]].map(([d,f])=>new lo(d,f)));return new o3(r).rotateX(-Math.PI/2)}function Ff(t){const s=new ps;s.name="D2";const e=fe({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function c(b){return n.has(b)||n.set(b,new Ie),n.get(b)}function o(b,x,z=_n(b)){const[y,S]=na(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...qn(...He(2,-1.03))],[...qn(...He(2,1.03))],[2,6.49],[44,6.49],[...qn(...sn(0,-1))],[...qn(...sn(0,1))],[...qn(...sn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];c(e).quadUV(o(x,-2.4),o(y,-2.4),o(y,S),o(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),c(t.stucco).quad(o(x,z),o(y,S),o(y,S,0),o(x,z,0))}function h(b,x,z,y,S,M,k){const[A,I]=na((x+z)/2,(y+S)/2);c(b).obox(A,I,yc.ax,yc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=_n(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Kt(2269),g=new Qr(new Gs(1,1),t.foliageCore,352),m=new s3;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=na(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));m.position.set(M,z-1.6+u()*3.6,k),m.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),m.rotation.set(.22*u(),S,.33*u()),m.updateMatrix(),g.setMatrixAt(b*22+y,m.matrix)}}g.name="D2-west-screen",g.castShadow=g.receiveShadow=!0,s.add(g);for(const[b,x]of[[-160,-24],[50,180]])c(t.lawn).quad(o(b,-35,-.12),o(x,-35,-.12),o(x,48,-.12),o(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])c(t.lawn).quad(o(b,2),o(x,2),o(x,6.5),o(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=_n(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>_n(y)-.23*Io((35.5-y)/16,0,1);es(c(t.lawn),[o(b,6.58,x+.04),o(b+1,6.58,_n(b+1)+.04),o(b+1,9.1,z(b+1)),o(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=qn(b,x),y=6.78,S=_n(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,I,q)=>h(k,z-A,z+A,y-A,y+A,S+I,S+q);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,I,q)=>{const[_,P]=He(A,I*b);return[_,q,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=o(z,6.49,.89),k=o(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);es(c(t.lawn),[y,M,A,S],0,0)}else es(c(t.lawn),[k,y,S,M],0,0)}const[p,l]=kn,r=c(Z2());function d(b,x,z=W2(b,x)){const[y,S]=sn(b,x);return[y,z,S]}const f=c(t.painted),i=c(Q2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=Mc(x),S=Mc(z);if(r.quadUV(d(y,x),d(S,z),d(l,z),d(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>d(k,A,.88-.001*k);i.quad(M(Za,x),M(Za,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(I,q)=>d(I,q,.93);f.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),f.quad(d(M,x,0),d(k,z,0),A(k,z),A(M,x)),f.quad(A(M+.1,x),A(k+.1,z),d(k+.1,z,0),d(M+.1,x,0)),b===1&&f.quad(d(M,x,0),A(M,x),A(M+.1,x),d(M+.1,x,0)),b===w.length-1&&f.quad(A(k,z),d(k,z,0),d(k+.1,z,0),A(k+.1,z))}}es(c(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),es(c(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(p-.1,5.3,.83),d(p-.1,3.6,.83)],0,0),c(t.stucco).quad(d(p,5.3),d(p,5.3,0),d(l,5.3,0),d(l,5.3)),i.quad(d(0,3.6,.88),d(0,3.6,0),d(p-.1,3.6,0),d(p-.1,3.6,.88)),i.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[b,x]of n){const z=new _e(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==r,s.add(z)}return s}function Cf(t,s,e,n){const c=t.outline,o=c.length;function a(b,x){return c.map(([z,y],S)=>{const M=c[(S+o-1)%o],k=c[(S+1)%o],[A,I]=yn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,I]})}const h=t.height,u=t.wall,g=h-.052,m=a(.012,0),p=a(.012,h-.04),l=a(0,h-.04),r=a(0,h),d=a(u,h),f=a(u,g);function i(b,x,z){for(let y=0;y<o;y++){const S=(y+1)%o;b.quad(x[y],z[y],z[S],x[S])}}i(s,m,p),i(e,p,l),i(e,l,r),i(e,r,d),i(s,d,f);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of j1.triangulateShape(x.map(([A,,I])=>new lo(A,I)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,f,1),w(s,m,-1),g}function Nf(t,s,e,n){const{width:c,bottom:o,height:a,projection:h,bars:u,mid:g,frame:m}=t;function p(f,i,w,b,x,z,y){const S=(M,k)=>{const[A,I]=ft(m,g+M,-k);return[A,y,I]};es(f,[S(i,x),S(i,b),S(w,b),S(w,x)],y-z)}const l=c/2,r=h,d=o+a;p(n,-l-.07,l+.07,0,r+.035,o-.055,o),p(s,-l,l,0,.038,o,d);for(const f of[-l,0,l])p(s,f-.025,f+.025,.038,.073,o,d);for(let f=o+.045;f<d-.05;f+=.088)for(const i of[-1,1]){const w=i*l/2;p(s,w-l/2+.028,w+l/2-.028,.038,.06,f,f+.078)}for(let f=0;f<u;f++){const i=-l+f*c/(u-1);p(e,i-.012,i+.012,r-.012,r+.012,o,d)}for(const f of[-1,1]){const i=f*l;p(e,i-.012,i+.012,r/2-.012,r/2+.012,o,d);for(const w of[o+.04,o+.48,d-.1])p(e,i-.016,i+.016,.065,r-.012,w,w+.03)}for(const f of[o+.04,o+.48,d-.1])p(e,-l-.025,l+.025,r+.012,r+.04,f,f+.03)}function Bf(t,s){const e=new ps;e.name="MP2";const n=new Map;function c(m){return n.has(m)||n.set(m,new Ie),n.get(m)}const o=new Ie,a=c("bark");function h(m,p,l,r,d,f,i){const w=new lt(Math.cos(p),0,Math.sin(p)),b=new lt(-w.z,0,w.x);o.seed=i;const x=(z,y)=>Je(m.clone().addScaledVector(w,l*z).addScaledVector(b,r*y).add(new lt(0,d*z-f*z*z-.26*r*Math.abs(y),0)));for(const z of[-1,1])o.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),o.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const m of F3){const p=Cf(m,c("stucco"),c("coping"),c("soilMound")),l=m.planting;for(let r=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,r++){const f=Kt(vn(m.id+"-"+r)),[i,w]=yn(d,l.across),b=new lt(i,p-.009,w);if(l.kind==="mixed"&&r%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*f(),.012+.015*f(),.34+.37*f(),.075+.22*f(),.35+.35*f());else{const x=Bc(f,s,(y,S,M,k,A)=>l0(a,y,S,M,k,A),h),z=l.scale*(m.id==="south-lane-right-far-bed"&&r===0?.42:.68);x.shrub(b,f()*6.28,l.scale*l.heightScale*(.93+.16*f()),z)}}}for(const m of _2)Nf(m,c("timberDark"),c("ironBlack"),c("terracotta"));const u=fe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=os;function g(m,p,l){const r=new _e(p.build(),l);r.name="MP2-"+m,r.castShadow=r.receiveShadow=!0,e.add(r)}g("leaves",o,u);for(const[m,p]of n)g(m,p,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof _e&&m.geometry.dispose();u.dispose()},e}const Nr=.026,ml=46,Ln=ml*Nr/2;function Vf(t,s){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const c=new R1(e);c.colorSpace=jc;const o=t1(c,new z0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let g=13.21,m=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){g-=.09;continue}n.fillText(r,(m+.5)*116,149,88),s("ironBlack",g-.04,g+.04,.97,.991,1.976,2.15);for(const[f,i]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Je(Pe(g+(.5-f)*.079,.968,2.063+(i-.5)*.167))),h.push((m+f)*116/1536,i);const d=m*4;u.push(d,d+2,d+1,d+2,d+3,d+1),g-=.085,m++}const p=new Ro;p.setAttribute("position",new Ke(a,3)),p.setAttribute("uv",new Ke(h,2)),p.setAttribute("aSeed",new Ke(new Array(a.length/3).fill(0),1)),p.setIndex(u),p.computeVertexNormals(),o.side=os;const l=new _e(p,o);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function $f(t,s,e,n){const c=e("ironBlack"),o=e("ironGreen");function a(g,m,p,l){const r=l/2;s("lanternPane",g-r*.82,g+r*.82,m-r*.82,m+r*.82,p,p+l*1.32);for(const f of[-1,1])for(const i of[-1,1]){const w=Pe(g+f*r*.78,m+i*r*.78,p),b=Pe(g+f*r,m+i*r,p+l*1.35);l0(c,w,b,.01),l0(c,b,Pe(g,m,p+l*1.87),.018)}s("ironBlack",g-r*.86,g+r*.86,m-r*.86,m+r*.86,p-.014,p+.014),s("ironBlack",g-r*1.15,g+r*1.15,m-r*1.15,m+r*1.15,p+l*1.31,p+l*1.36);const d=(f,i,w)=>Je(Pe(g+(f===0||f===3?-i:i),m+(f<2?-i:i),p+l*w));for(let f=0;f<4;f++){const i=(f+1)%4;c.quad(d(i,r*1.15,1.36),d(f,r*1.15,1.36),d(f,.018,1.86),d(i,.018,1.86))}l0(c,Pe(g,m,p+l*1.72),Pe(g,m,p+l*2.07),.035,.012)}function h(g,m,p,l,r){const d=g-p/2,f=g+p/2;s("painted",d-.055,f+.055,m-.19,m+.08,l-.19,l),s("terracotta",d-.05,f+.05,m-.205,m+.12,l,l+.032),s("painted",d-.07,f+.07,m-.18,m+.08,r,r+.085),s("painted",d-.105,f+.105,m-.21,m+.04,r+.085,r+.14);const i=Math.round(p/.109);for(let w=0;w<=i;w++){const b=d+w*p/i;s("ironGreen",b-.009,b+.009,m-.169,m-.15,l+.03,r)}for(const w of[l+.08,l+.48,l+.56,r-.55,r-.47,r-.04]){s("ironGreen",d-.012,f+.012,m-.178,m-.153,w,w+.021);for(const b of[d,f])s("ironGreen",b-.011,b+.011,m-.16,m+.06,w,w+.021)}}n.forEach(({s:g,face:m,width:p,sill:l,head:r},d)=>{if(d)for(const i of[-1,1]){const w=g+i*p*.25;s("timberBench",w-p*.245,w+p*.245,m+.077,m+.122,l,r);for(const b of[-1,1]){const x=w+b*(p*.25-.032);s("timberDark",x-.029,x+.029,m+.047,m+.079,l,r)}for(let b=l+.09;b<r-.05;b+=.055)s("timberDark",w-p*.25+.061,w+p*.25-.061,m+.064,m+.08,b,b+.043)}if(!d){s("timberBench",g-.405,g+.405,m+.092,m+.122,l,r),s("timber",g-.322,g+.322,m+.07,m+.092,l+.092,r-.1),s("timberBench",g-.295,g+.295,m+.062,m+.07,l+.123,r-.128);for(const w of[-1,1]){const b=g+w*.37;s("timberDark",b-.036,b+.036,m+.035,m+.1,l,r)}for(let w=0;w<48;w++){const b=g-.48+w*.02;s("painted",b,b+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}s("terracotta",g-.5,g+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const b=g+w*(p/2+.055);s("painted",b-.055,b+.055,m-.047,m+.02,l-.14,r+.043)}const i=[[g-Ln,r]];for(let w=0;w<ml;w++){const b=w*Nr-Ln,x=g+((w+1)*Nr-Ln),z=2.59+.122*Math.cos(5.1*b);i.push([g+b,z],[x,z]),s("painted",g+b,x,.804,1.32,z-.006,z+.065),s("coping",g+b,x,.846,.99,z-.043,z-.005)}i.push([g+Ln,r]),Rr(e("stucco"),sa,.985,1.26,i);return}s("stucco",g-p/2,g+p/2,m,m+.047,l,l+.49),s("stucco",g-p/2,g+p/2,m,m+.047,r-.23,r),s("terracotta",g-p/2,g+p/2,m-.02,m+.06,l+.49,l+.515),s("stucco",g-p/2-.035,g+p/2+.035,m-.148,m+.005,0,l-.19),s("painted",g-p/2-.05,g+p/2+.05,m-.175,m-.14,0,.756),h(g,m,p,l,r),s("timberDark",g-.48,g+.48,m-.011,m+.025,4.18,5.54),h(g,m,.96,4.18,5.54);const f=g+.99;s("ironBlack",f-.05,f+.05,m-.045,m+.02,2.42,2.86),l0(c,Pe(f,m,2.56),Pe(f,m-.45,2.56),.017);for(let i=0;i<22;i++){const w=b=>Pe(f,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));l0(c,w(i*.237),w((i+1)*.237),.008)}for(const i of[.093,.303]){const w=b=>Pe(f,m-i+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)l0(c,w(.3*b),w(.3*(b+1)),.006)}a(f,m-.44,2.565,.225)}),Vf(t,s);for(const[g,m,p]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){s("painted",g,m,p-.032,p,3.52,3.6),s("stucco",g,m,p-.12,1.93,6.23,6.36),s("coping",g,m,p-.19,p-.12,6.29,6.36);const l=Math.ceil((m-g)/.166);for(let r=0;r<l;r++){const d=g+(r+.5)*(m-g)/l;l0(e("roof"),Pe(d,p-.2,6.39),Pe(d,1.95,6.54),.083,.071,10)}}l0(e("painted"),Pe(19.63,1.046,.59),Pe(19.63,1.046,6.28),.044);for(const g of[.84,3.48,5.92])s("ironGreen",19.6,19.66,1.05,1.15,g,g+.029),l0(o,Pe(19.63,1.046,g),Pe(19.63,1.046,g+.029),.05,.05,10);for(let g=0;g<30;g++){const m=-1.93+g*.031,p=2.02+.14*Math.sin(g*Math.PI/30);s("stucco",8.84,9.16,m,m+.031,1.97,p),s("painted",8.8,9.2,m,m+.031,p-.01,p+.042)}s("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),s("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),s("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),s("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),l0(o,Pe(9.58,-1.88,1.05),Pe(9.58,-1.88,3.58),.057,.034,10),l0(o,Pe(9.58,-1.88,1.05),Pe(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let g=0;g<=30;g++){const m=-.905+g*.0314;s("steel",10.046,10.152,m,m+.006,.577,.581)}for(let g=0;g<3;g++)for(let m=0;m<2;m++)s("ironBlack",10.11+g*.06,10.14+g*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function u(g,m,p,l,r,d){const f=(b,x)=>Je(Pe(b,x,La(b)+d)),i=[f(m,l),f(m,r),f(p,r),f(p,l)];e(g).quad(i[0],i[1],i[2],i[3]);const w=d<=.005?d+.001:d-.0049;for(let b=0;b<4;b++){const x=i[b],z=i[(b+1)%4];e(g).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let g=0;g<19;g++)u("terracotta",8.535+.018*g,8.539+.018*g,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[g,m,p,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=m-l/2,d=m+l/2,f=g-p/2,i=g+p/2;if(u("ironBlack",f,i,r,d,.003),u(g<15?"coping":"ironGreen",f+.012,i-.012,r+.012,d-.012,.005),g>15){for(let w=r+.025;w<d-.018;w+=.016)u("ironBlack",f+.018,i-.018,w,w+.005,.0065);if(g<29)for(let w=f+.025;w<i-.018;w+=.022)u("ironBlack",w,w+.004,r+.018,d-.018,.0075);for(const w of[-.019,.019])u("ironBlack",g-.01,g+.01,m+w-.015,m+w+.015,.009)}else u("ironBlack",g-.013,g+.013,m-.011,m+.011,.007)}}const s2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Uf(t,s){const e=new ps;e.name="W1";const n=new Map;function c(d){return n.has(d)||n.set(d,new Ie),n.get(d)}const o=(d,f,i)=>{const[w,b]=d===Fc?ni(f):He(d,f);return[w,i,b]},a=(d,f,i,w,b,x,z)=>{if(d==="coping"){es(c(d),[o(f,w,z),o(f,b,z),o(i,b,z),o(i,w,z)],z-x);return}const[y,S]=He((f+i)/2,(w+b)/2);x>0&&c(d).quad(o(f,w,x),o(i,w,x),o(i,b,x),o(f,b,x)),c(d).obox(y,S,sa.ax,sa.az,i-f,b-w,x,z)};function h(d,f,i,w=!0){const b=new _e(f.build(),i);b.name=d,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new Ie;for(let d=1;d<Ba.length;d++){const[f,i]=Ba[d-1],[w,b]=Ba[d],x=d===4?1.12:1.03;u.quad(o(f,-x,i),o(f,x,i),o(w,x,b),o(w,-x,b));for(const z of[-1,1]){if(z<0&&f===10.1)continue;const y=x*z,S=[o(f,y,0),o(w,y,0),o(w,y,b),o(f,y,i)];z<0&&S.reverse(),c("stucco").quad(S[0],S[1],S[2],S[3])}}const g=c("stucco");u.quad(o(10.1,-1.5,.57),o(10.1,-1.03,.57),o(11.5,-1.03,.57),o(11.5,-1.5,.57)),g.quad(o(11.5,-1.5,0),o(10.1,-1.5,0),o(10.1,-1.5,.57),o(11.5,-1.5,.57));function m(d,f,i,w){g.quad(o(d,f,0),o(d,i,0),o(d,i,w),o(d,f,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",u,s,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const f=d<0?-1.08:.99,i=f+.09,w=c("painted"),b=La(2)+.023,x=La(6.4)+.023;w.quad(o(2,f,b),o(2,i,b),o(6.4,i,x),o(6.4,f,x));for(const[z,y,S]of[[2,6.4,i],[6.4,2,f]])w.quad(o(z,S,0),o(y,S,0),o(y,S,La(y)+.023),o(z,S,La(z)+.023));w.quad(o(2,f,0),o(2,i,0),o(2,i,b),o(2,f,b)),w.quad(o(6.4,i,0),o(6.4,f,0),o(6.4,f,x),o(6.4,i,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const p=(d,f,i,w)=>({left:He(d,f),right:He(d,i),base:0,top:w});G1(c("painted"),[p(11.5,-.99,-.91,.707),p(24.95,-.99,-.91,.707),p(25.78,-.878,-.758,.8)]),G1(c("soil"),[p(11.5,-1.9,-.94,.69),p(24.95,-1.9,-.94,.69),p(25.78,-1.9,-.82,.69),p(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,f,i,w){const{s:b,face:x,width:z,sill:y,head:S}=s2[d],M=b-z/2,k=b+z/2,A=d===0?1.26:1.91;d===0?Rr(c("stucco"),sa,x,A,[[f,0],[i,0],[i,w],[b+Ln,w],[b+Ln,S],[k,S],[k,y],[M,y],[M,S],[b-Ln,S],[b-Ln,w],[f,w]]):Rr(c("stucco"),sa,x,A,[[f,0],[i,0],[i,w],[f,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),d&&a("painted",f,i,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new _e(new Bo(.48,1.05,Dn.soil,20),t.soilMound);r.name="W1-Musa-bed",r.position.set(Dn.x,Dn.soil/2,Dn.z),r.receiveShadow=!0,e.add(r),$f(e,a,c,s2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var f;d instanceof _e&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((f=d.material.map)==null||f.dispose(),d.material.dispose()))})};for(const[d,f]of n)h("W1-"+d,f,t[d]);return e}const Jn=.051;function Of(t){const s=new ps;s.name="Eva-steps",s.position.set(Ts.ox,0,Ts.oz),s.rotation.y=Math.atan2(-Ts.az,Ts.ax);const e=new Ie,n=new Ie,[c,o]=Ue.across;Ue.risers.forEach((u,g)=>{const m=Ue.risers[g+1]??Ue.end,p=.5*(g+1)/Ue.risers.length,l=p-Jn;e.box(u,0,c,m,l,o),n.box(u,l,c,u+Jn,p,o),n.quad([u+Jn,l,c],[u+Jn,p,c],[m,p,c],[m,l,c]),n.quad([m,l,o],[m,p,o],[u+Jn,p,o],[u+Jn,l,o]),n.quad([m,l,c],[m,p,c],[m,p,o],[m,l,o])});function a(u,g,m){const p=(f,i)=>e.vertex([f,i,u],[0,0,m],f,i),l=p(0,0),r=p(g,0),d=p(g,.5*g/Ue.end);e.tri(l,m>0?r:d,m>0?d:r)}a(-.64,Ue.end,-1),a(c,Ue.risers[0],1);for(const[u,g]of[[-1.05,-.64],[o,1.05]])e.quad([Ue.end,0,u],[Ue.end,0,g],[Ue.end,.5,g],[Ue.end,.5,u]);const h=fe({key:"eva-stone",surface:`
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
}`});for(const u of[new _e(e.build(),t.painted),new _e(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,s.add(u);return s}const qc=Pr.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Hf="elena-south-lawn-west-wall",Qn=(t,s)=>We(t,[s[0]-t[0],s[1]-t[1]]),uc=(t,s)=>Math.hypot(s[0]-t[0],s[1]-t[1]);function In(t){return(s,e,n,c,o,a,h)=>{const[u,g]=ft(t,(e+n)/2,(c+o)/2);s.obox(u,g,t.ax,t.az,Math.abs(n-e),Math.abs(o-c),a,h)}}function xr(t,s,e,n){for(let c=1;c<s.length;c++){const o=s[c-1],a=s[c];In(Qn(o,a))(t,-.012,uc(o,a)+.012,-e/2,e/2,0,n)}}function br(t,s,e,n,c=!1,o=!1,a){const h=e/2,u=Math.min(.02,h*.68),g=s.map(([r,d])=>new lo(r,d)),m=[],p=(r,d,f=0)=>{const i=[];a!==void 0&&(f=Math.max(f,a-n));const w=(b,x,z,y)=>i.push(t.vertex([r.x-d.y*b,x>0?x+f:0,r.y+d.x*b],[-d.y*z,y,d.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),m.push(i)},l=g.length;g.forEach((r,d)=>{const f=r.clone().sub(g[(d+l-1)%l]).normalize(),i=g[(d+1)%l].clone().sub(r).normalize();if(!c&&(d===0||d===l-1)){if(p(r,d===0?i:f,o&&d===0?Ne:0),o&&d===0){const y=O0(ge,r.x,r.y)[0],S=i.x*ge.ax+i.y*ge.az;p(r.clone().addScaledVector(i,(ts-y)/S),i,Ne)}return}const w=Math.atan2(f.cross(i),f.dot(i));if(Math.abs(w)<.001){p(r,i);return}const b=h+.006,x=r.clone().addScaledVector(f,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new lo(-f.y,f.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=o&&d===1?Ne*O0(ge,M.x,M.y)[0]/ts:0;p(M,new lo(Math.cos(f.angle()+S),Math.sin(f.angle()+S)),k)}}),c&&m.push(m[0]);for(let r=1;r<m.length;r++){const d=m[r-1],f=m[r];for(let i=1;i<d.length;i++)t.tri(d[i-1],d[i],f[i]),t.tri(d[i-1],f[i],f[i-1])}if(!c)for(const r of[m[0].slice().reverse(),m[m.length-1]]){const d=r.map(w=>t.pos.slice(w*3,w*3+3)),f=new lt().subVectors(new lt(...d[1]),new lt(...d[0])).cross(new lt().subVectors(new lt(...d[d.length-1]),new lt(...d[0]))).normalize(),i=d.map(w=>t.vertex(w,[f.x,f.y,f.z],0,w[1]));for(let w=2;w<i.length;w++)t.tri(i[0],i[w-1],i[w])}}function vl(t){const s=no.steps[0],e=.14,[n,c]=O0(t,...ft(ge,0,.85)),o=s.width/2+e/2,a=s.front+e/2;return{width:e,end:n,far:c,near:a,bend:o,shoulder:n-e,start:o+.15}}function Yf(t){const{s,o:e}=gn.lamp,n=(o,a)=>ft(Ao,s+o,e+a),c=(o,a,h=16,u=[0,0])=>{const g=a.map(([p,l])=>Array.from({length:h},(r,d)=>{const f=.081+(p-2.802)*.045/.333,i=(d+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(i)+u[0]*f,l*w*Math.sin(i)+u[1]*f);return[b,p,x]})),m=(p,l)=>o.horizontal(g[p].map(([r,,d])=>[r,d]),a[p][0],l);m(0,!1);for(let p=1;p<g.length;p++)for(let l=0;l<h;l++){const r=(l+1)%h;o.quad(g[p-1][l],g[p][l],g[p][r],g[p-1][r])}m(g.length-1,!0)};c(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),c(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),c(t.glass,[[2.802,.081],[3.135,.126]],4);for(const o of[-1,1])for(const a of[-1,1])c(t.ironB,[[2.797,.008],[3.14,.009]],4,[o,a]);c(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),c(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Xf(t,s,e,n,c){const o=new Ie;for(const Et of qc)o.horizontal(Et,.098);const a=new _e(o.build(),s.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Ie;for(const Et of Pr.borders){const Vt=Et.id==="cervantes-elena-lawn-1-curb",q0=Vt?[qc[0][3],...Et.points]:Et.points;br(h,q0,.106,.145,!1,Vt)}const u=Pr.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const Et of Cn.planters)br(h,Et.ring,Et.wall,Et.height,!0);const g=We(no.origin,no.along),{width:m,far:p,near:l,bend:r,shoulder:d,start:f}=vl(g),i=.235,w=(no.bed.height-i)*ts/Ne,b=[ft(ge,5.02,.85),ft(ge,w,.85),ft(g,d,p),ft(g,f,l),ft(g,r,l),ft(g,r,no.steps[0].back)];br(h,b,m,i,!1,!0,no.bed.height);const x=new _e(h.build(),s.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(Et,Vt,q0,G0,Ut)=>{const y0=In(Et),Y0=Vt-q0/2,b0=Vt+q0/2,E0=Math.sign(Ut);for(let d0=0;d0<10;d0++){const a0=Y0+q0*d0/10;y0(t.timberDark,a0,a0+q0/10-.004,Ut,Ut+E0*.033,.07,G0)}for(const d0 of[Y0-.09,b0])y0(t.painted,d0,d0+.09,Ut,Ut+E0*.085,0,G0+.12);y0(t.painted,Y0-.1,b0+.1,Ut,Ut+E0*.12,G0,G0+.12),y0(t.terra,Y0-.04,b0+.04,Ut,Ut+E0*.2,0,.1),y0(t.ironB,b0-.17,b0-.08,Ut+E0*.03,Ut+E0*.094,1,1.046)};for(const Et of E1.walls.filter(Vt=>Vt.id.startsWith("elena-south-")))for(let Vt=1;Vt<Et.points.length;Vt++){const q0=Et.points[Vt-1],G0=Et.points[Vt],Ut=Qn(q0,G0),y0=uc(q0,G0),Y0=Et.thickness/2,b0=In(Ut),E0=Et.id==="elena-south-mouth-patio-wall"&&Vt===1,d0=E0?.765:0,a0=E0?.142:0;if(E0&&b0(t.painted,0,y0,-Y0,Y0,0,a0),b0(t.painted,d0,y0,-Y0,Y0,a0,Et.height),b0(t.painted,d0-.025,y0+.025,-Y0-.03,Y0+.03,Et.height,Et.height+.065),E0){const Ot=Y0+.03;t.painted.horizontal([ft(Ut,d0-.025,-Ot),ft(Ut,y0+.025,-Ot),ft(Ut,y0+.025,Ot),ft(Ut,d0-.025,Ot)],Et.height,!1)}for(const Ot of Et.doors){const[Zt]=O0(Ut,Ot.at[0],Ot.at[1]);Zt>0&&Zt<y0&&z(Ut,Zt,Ot.width,Ot.height,-Y0)}for(const Ot of gn.climbers.filter(Zt=>Zt.wall===Et.id&&Zt.segment===Vt-1)){const Zt=Ot.side==="west"?1:-1;c.push({p:ft(Ut,Ot.from,Zt*Y0),q:ft(Ut,Ot.to,Zt*Y0),n:[Zt*Ut.cx,Zt*Ut.cz],top:Ot.height+.24,base:Ot.height*.46})}if(Et.id===Hf&&Vt===1){const Ot=gn.sign;[...Ot.plaques].reverse().forEach((Zt,it)=>{const[wt,St]=ft(Ut,Ot.from+Ot.plaqueWidth/2+it*(Ot.plaqueWidth+Ot.gap),-Y0);n.push({x:wt,z:St,y:Ot.y,nx:-Ut.cx,nz:-Ut.cz,text:Zt,w:Ot.plaqueWidth,h:Ot.plaqueHeight,darkTiles:!0})})}}for(const Et of gn.facade){const Vt=In(Qn(Et.face[0],Et.face[1]));for(const q0 of Et.boxes)Vt(t.painted,q0.along[0],q0.along[1],-q0.out[1],-q0.out[0],q0.y[0],q0.y[1])}const y=Cn.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),Yf(t);const{wall:S,pergola:M,steps:k}=Ys,[A,I]=S.points,q=Qn(A,I);xr(t.painted,S.points,S.thickness,S.height),xr(t.painted,S.points,S.thickness+.05,.14),z(q,S.door.along,S.door.width,S.door.height,S.thickness/2);const[_,P]=M.points,G=Qn(_,P),E=uc(_,P),L=In(G),R=M.depth/2,W=M.width/2;for(const Et of[0,E])L(t.ironG,Et-W/2,Et+W/2,-.05,.05,0,M.height),L(t.ironG,Et-W,Et+W,-.08,.08,0,.18),L(t.painted,Et-W,Et+W,-R,R,M.height-.1,M.height+.04);const j=new Os;j.moveTo(-.1,0),j.quadraticCurveTo(E/2,.36,E+.1,0),j.lineTo(E+.1,.13),j.quadraticCurveTo(E/2,.49,-.1,.13),j.closePath();const F=new Js(j,{depth:.094,bevelEnabled:!1,curveSegments:24});F.rotateY(-Math.atan2(G.az,G.ax));for(const Et of[-R,0,R-.094]){const Vt=new _e(F,s.painted),[q0,G0]=ft(G,0,Et);Vt.position.set(q0,M.height,G0),Vt.castShadow=Vt.receiveShadow=!0,e.add(Vt)}for(let Et=0;Et<=12;Et++){const Vt=Et/12,q0=M.height+.105+.18*(1-(2*Vt-1)**2);L(t.timberDark,Vt*E-.022,Vt*E+.022,-R-.06,R+.06,q0,q0+.05)}const C=Da.planter,Q=Br;xr(t.painted,[...Q,Q[0]],C.wall,C.height),t.coir.horizontal(Q,C.height-.025);const et=In(N1);et(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,Vt)=>{const q0=k.risers[Vt+1]??k.end,G0=mn*(Vt+1)/k.count;et(t.painted,Et,q0,-.41,.41,0,G0),et(t.terra,Et+.065,q0,-.39,.39,G0,G0+.004)});const rt=In(Ts),Z=rn.gatewayAlong,ct=rn.opening/2,mt=.51+rn.height;for(const Et of[-1,1]){rt(t.painted,Z-.15,Z+.15,Et*ct,Et*(ct+rn.pierWidth),0,mt);for(let Vt=0;Vt<=9;Vt++){const q0=Z-.95+Vt*.09;rt(t.ironG,q0-.01,q0+.01,Et*.816,Et*.842,.54,mt-.08)}for(const Vt of[.54,.73,1.52,mt-.3,mt-.1])rt(t.ironG,Z-.97,Z-.12,Et*.807,Et*.85,Vt,Vt+.03)}rt(t.painted,Z-.15,Z+.15,-ct-rn.pierWidth,ct+rn.pierWidth,mt,mt+rn.headHeight),rt(t.painted,Z-.2,Z+.2,-ct-.33,ct+.33,mt+rn.headHeight,mt+rn.headHeight+.07);const Wt=Da.gateway,[$t,Ft]=Wt.points,Qt=Qn($t,Ft),f0=In(Qt),i0=Qn(Da.lane.from,Da.lane.to),H0=-O0(i0,...$t)[1]/(Qt.ax*i0.cx+Qt.az*i0.cz),[v0,ee]=Wt.opening.map(Et=>H0+Et),de=Wt.pier;f0(t.painted,0,v0,-.125,.125,0,Wt.height),f0(t.painted,ee,uc($t,Ft),-.125,.125,0,Wt.height);for(const Et of[v0-de.width,ee])f0(t.painted,Et,Et+de.width,-.37/2,de.depth/2,0,de.height);f0(t.painted,v0,ee,-.125,.125,Wt.height,de.height),f0(t.painted,v0-.46,ee+.46,-.23,.23,de.height,de.height+.1);for(let Et=0;Et<14;Et++)f0(t.ironB,ee-.042,ee,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])f0(t.ironB,ee-.046,ee,.11,1.51,Et,Et+.04)}const Br=[...Da.planter.ring,...Ys.cap.ring.slice(1,-1).reverse()],gl=(nn-.12-1.72)/(se-.05);function Kf(t){const s=se+.3,e=se+Xa+.12,n=ma/2+.04;for(const{side:c,bays:o}of Ja){const a=(h,u,g,m,p,l,r)=>{const[d,f]=ft(T0,(u+g)/2,c*(m+p)/2);h.obox(d,f,T0.ax,T0.az,g-u,p-m,l,r),l>0&&h.horizontal($e(T0,u,g,c*m,c*p),l,!1)};for(const h of o)a(t.stucco,h-n-.005,h+n+.005,s-.005,e+.005,nn-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,nn);if(a(t.stucco,.003,1.02,s-.005,se+1.005,nn-.005,5.76),c>0){const h=(p,l,r,d,f)=>{const i=z=>[ft(T0,p-z,r-z),ft(T0,l+z,r-z),ft(T0,l+z,d+z),ft(T0,p-.012-z,d+z),ft(T0,p-.012-z,1.622),ft(T0,p-z,1.622)];let[w,b]=f[0],x=i(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of f.slice(1)){const S=i(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,I]=x[M],[q,_]=x[k],[P,G]=S[k],[E,L]=S[M];t.painted.quad([q,w,_],[A,w,I],[E,z,L],[P,z,G])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,se-.115,s+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,se-.086,s+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=p=>{const l=Math.max(0,p)*Math.PI/56,r=Math.max(0,p-6)/10,d=-.308+.033*r,f=.018-.033*r,i=se-.07+.033*r,w=se+.076;return[[d,i],[f,i],[f,w],[d-.019,w],[d-.019,1.648],[d,1.648]].map(([b,x])=>{const[z,y]=ft(T0,b,x*Math.cos(l));return[z,p<0?.91:1.72+x*gl*Math.sin(l),y]})};let g=u(-1);const m=(p,l)=>{const[r,d,f,i,w,b]=p;l?(t.painted.quad(r,d,f,b),t.painted.quad(b,f,i,w)):(t.painted.quad(b,f,d,r),t.painted.quad(w,i,f,b))};m(g,!0);for(let p=0;p<=16;p++){const l=u(p);for(let r=0;r<l.length;r++){const d=(r+1)%l.length;t.painted.quad(g[d],g[r],l[r],l[d])}g=l}m(g,!1);continue}a(t.painted,-.32,.035,se-.115,s+.018,0,.74),a(t.painted,-.33,.048,se-.126,s+.028,.74,.776)}}class yo{constructor(s,e,n=!0){j0(this,"mats",[]);j0(this,"cols",[]);this.geo=s,this.mat=e,this.cast=n}add(s,e){this.mats.push(s.clone()),this.cols.push(e.clone())}build(s){if(!this.mats.length)return null;const e=new Qr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=s,e.computeBoundingSphere(),e}leafBatches(s,e,n){const c=[];if(e){const o=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,u=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let g=o.get(u);g||o.set(u,g=[]),g.push(a)}for(const a of o.values()){const h=this.geo.clone();h.setAttribute("aSeed",new c3(Float32Array.from(a,m=>m+1),1));const u=new yo(h,this.mat,this.cast);for(const m of a)u.mats.push(this.mats[m]),u.cols.push(this.cols[m]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const g=u.build(s);n&&Zf(g,n),c.push(g)}}else{const o=this.build(s);o&&c.push(o)}return c}}const n2=new go,a2=new n3;function Zf(t,s){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...s]);const c=()=>e.setDrawRange(0,n);c(),t.onBeforeShadow=c,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const o=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new lt;t.onBeforeRender=(u,g,m)=>{if(n2.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),a2.setFromProjectionMatrix(n2),!a2.intersectsBox(o)){t.count=0;return}const p=t.boundingSphere;h.setFromMatrixPosition(m.matrixWorld),h.distanceToSquared(p.center)>(p.radius+4.5)**2?e.setDrawRange(n,s.length):c()}}function ic(t=.42){const s=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],c=[];for(const[h,u]of s)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),c.push(0,0,1);const o=[];for(let h=1;h<s.length-1;h++)o.push(0,h,h+1);const a=new Ro;return a.setAttribute("position",new Ke(e,3)),a.setAttribute("normal",new Ke(c,3)),a.setAttribute("uv",new Ke(n,2)),a.setIndex(o),a.computeVertexNormals(),a}function yr(t=.16,s=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],c=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*s-u*u*.12),c.push(h/t+.5,u);const o=[];for(let h=1;h<e.length-1;h++)o.push(0,h,h+1);const a=new Ro;return a.setAttribute("position",new Ke(n,3)),a.setAttribute("uv",new Ke(c,2)),a.setIndex(o),a.computeVertexNormals(),a}function Jf(){const t=[],s=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[o,[a,h,u]]of n.entries())for(let g=0;g<=6;g++){const m=g/3-1,p=h*m+a*.19,l=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),r=u+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(p)*l,r,Math.sin(p)*l),s.push(g/6,a),o&&g){const d=o*7+g;e.push(d-8,d-7,d,d-8,d,d-1)}}const c=new Ro;return c.setAttribute("position",new Ke(t,3)),c.setAttribute("uv",new Ke(s,2)),c.setIndex(e),c.computeVertexNormals(),c}function Mr(t=3){const s=[],e=[],n=[];for(let o=0;o<t;o++){const a=o/t*Math.PI*2,h=s.length/3,u=[[0,0,0]];for(let g=0;g<=6;g++){const m=(g/6-.5)*1.6,p=1-Math.abs(m)*.3,l=a+m*.55;u.push([Math.cos(l)*p,Math.sin(l)*p,.25+Math.abs(m)*.1])}for(const g of u)s.push(g[0],g[2],g[1]),e.push(.5+g[0]*.5,.5+g[1]*.5);for(let g=1;g<u.length-1;g++)n.push(h,h+g,h+g+1)}const c=new Ro;return c.setAttribute("position",new Ke(s,3)),c.setAttribute("uv",new Ke(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function Qf(t=22,s=.75){const e=[],n=[],c=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),c.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const g=(u/(t-1)-.5)*Math.PI*.892,m=Math.sin(g),p=Math.cos(g),l=s*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(m)),r=e.length/3,d=i=>-i*i*(.14+.04*Math.sin(4*u))*(.6+Math.abs(g)),f=4;for(let i=0;i<=f;i++){const w=i/f,b=w*l,x=[.002,.011,.025,.026,.002][i],z=m*b,y=.55+p*b,S=d(w)+Math.abs(m)*.05*w;e.push(z-p*x,y+m*x,S,z,y,S+x*.52,z+p*x,y-m*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let i=0;i<f;i++)for(let w=0;w<2;w++){const b=r+i*3+w;c.push(b,b+1,b+4,b,b+4,b+3)}}const h=new Ro;return h.setAttribute("position",new Ke(e,3)),h.setAttribute("uv",new Ke(n,2)),h.setIndex(c),h.computeVertexNormals(),h}function td(t=2.6,s=34){const e=[],n=[],c=[],o=g=>new lt(0,t*(.42*Math.sin(g*Math.PI*.62)-.3*g*g),-g*t),a=g=>o(Math.min(1,g+.01)).sub(o(Math.max(0,g-.01))).normalize();{const m=e.length/3;for(let p=0;p<=14;p++){const l=p/14,r=o(l),d=.035*(1-l*.8);e.push(r.x-d,r.y+.01,r.z,r.x+d,r.y+.01,r.z),n.push(.45,l,.55,l)}for(let p=0;p<14;p++){const l=m+p*2;c.push(l,l+1,l+3,l,l+3,l+2)}}const h=new lt(0,1,0);for(let g=0;g<s;g++){const m=.1+g/s*.88,p=o(m),l=a(m);for(const r of[-1,1]){const d=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((g*7+(r>0?3:0))%5)/5),f=new lt(r*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),i=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=p.clone().addScaledVector(f,d*x).addScaledVector(h,-.22*d*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=i+b*2;c.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new Ro;return u.setAttribute("position",new Ke(e,3)),u.setAttribute("uv",new Ke(n,2)),u.setIndex(c),u.computeVertexNormals(),u}const zo=new go,Cs=new on,Ps=new y2,as=new lt,Lo=new lt;function I0(t,s,e,n,c,o,a,h,u){Ps.set(c,o,a,"YXZ"),Cs.setFromEuler(Ps),as.set(s,e,n),Lo.set(h,h,h),zo.compose(as,Cs,Lo),t.add(zo,u)}function le(t,s=0){return s===1?new z0(v(t,.04,.075),v(t,.12,.2),v(t,.03,.055)):s===2?new z0(v(t,.09,.15),v(t,.18,.27),v(t,.045,.08)):new z0(v(t,.05,.11),v(t,.15,.27),v(t,.03,.065))}function us(t){return new z0(v(t,.55,.78),v(t,.015,.05),v(t,.2,.36))}function ed(t,s,e,n,c=[]){var wi;const o=new ps;o.name="foliage";const a=Kt(20261212),h=new yo(ic(),t.leaves),u=new yo(ic(.55),t.leaves),g=new yo(ic(.7),t.leaves),m=new yo(Mr(3),t.bracts),p=new yo(Mr(5),t.bracts,!1),l=new yo(Qf(),t.fronds),r=new yo(td(),t.fronds),d=new yo(yr(.16),t.fronds),f=new yo(yr(.05,.2),t.leaves,!1),i=[],w=[],b=new yo(Mr(3),t.bracts,!1),x=new yo(ic(.5),t.bark,!1),z=new yo(yr(.035,.15),t.leaves,!0),y=Kt(4242),S=new Ie,M=[],k=[],A=[],I=[],q=[],_=[],P=Math.max(.3,e),G=P===.5;if(G)for(const T of[t.fronds,t.bark,t.coir])T.defines={...T.defines,GATE_PLANT_AO:1};const E=(T,D,$,H,V,J,N,B,U=M)=>{const Y=Math.hypot(H-T,V-D,J-$),st=new Bo(B,N,Y,7,1,!0);st.translate(0,Y/2,0);const at=new lt(H-T,V-D,J-$).normalize();st.applyQuaternion(new on().setFromUnitVectors(new lt(0,1,0),at)),st.translate(T,D,$),U.push(st)},L=(T,D)=>.055*Math.sin(18*T.x+13*T.y+22*T.z+D),R=(T,D,$,H,V)=>{const J=new Gs(H,H>.3?2:1),N=J.getAttribute("position");for(let B=0;B<N.count;B++){const U=new lt().fromBufferAttribute(N,B),Y=1+L(U,T);N.setXYZ(B,U.x*Y,U.y*Y*V,U.z*Y)}J.translate(T,D,$),i.push(J)},W=(T,D,$,H,V,J,N=h,B=.09,U,Y=a)=>{R(T,D,$,H*.94,.85);const st=Math.round(V*P);for(let at=0;at<st;at++){const K=Y()*2-1,X=Y()*Math.PI*2,ot=H*(.79+.14*Math.cbrt(Y())),O=Math.sqrt(1-K*K)*Math.cos(X),tt=Math.sqrt(1-K*K)*Math.sin(X),nt=T+O*ot,ht=D+K*ot*.85,ut=$+tt*ot;if(!(ht<.02))if(U&&Y()<U.frac)I0(U.sc,nt,ht,ut,Y()*6,Y()*6,Y()*6,U.size*v(Y,.7,1.3),U.col());else{const dt=Math.atan2(O,tt);I0(N,nt,ht,ut,Math.acos(Math.max(-1,Math.min(1,K)))+v(Y,-.5,.5),dt+v(Y,-.6,.6),v(Y,-.6,.6),B*v(Y,.75,1.25),le(Y,J))}}};for(const T of c){const D=T.hall||T.retired?No([h.mats,h.cols,p.mats,p.cols,i]):void 0;W(T.x,T.y,T.z,T.r,Math.round(T.n*1.6),1,h,.092,T.flower==="red"?{col:()=>new z0(.72,v(a,.01,.05),.03),frac:.14,sc:p,size:.032}:void 0),D==null||D()}const j=Kt(2520),F=T=>{const D=T<0,$=Kt(D?25202519:26902520),H=(K,X,ot)=>{const[O,tt]=ft(T0,8.25+K,T+X);return new lt(O,U0+ot,tt)},V=(K,X,ot)=>(E(K.x,K.y,K.z,X.x,X.y,X.z,ot,ot*.58),X),J=[],N=D?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[K,X,ot]of N){const O=H(.31*K,.34*X,.425),tt=V(O,H(.59*K,.59*X,.52+(ot-.72)*.355),v($,.014,.024)),nt=V(tt,H(K,X,ot),.011);for(let ht=0;ht<7;ht++){const ut=ht*2.4+$(),dt=v($,-.11,.12),bt=tt.clone().lerp(nt,v($,.1,.72)),pt=H(K+.096*Math.cos(ut),X+.135*Math.sin(ut),Math.max(.709,ot+dt));J.push([bt,V(bt,pt,.0045)])}}const B=new lt,U=H(0,0,0);let Y=J[0],st=0,at=0;for(let K=0;K<1450*P;K++){const X=J[Math.floor(j()*J.length)],ot=j(),O=j(),tt=v(j,-1.22,1.22),nt=K%9,ht=nt<4;nt===0&&(Y=X,st=.48+.48*ot,at=Math.atan2(Y[1].x-U.x,Y[1].z-U.z)+tt);const[ut,dt]=ht?Y:X;B.lerpVectors(ut,dt,ht?st+.038*(O-.5):.15+.85*(.83*ot+.17*O));const bt=ht?at+nt*1.72+.32*tt:Math.atan2(B.x-U.x,B.z-U.z)+tt,pt=ie.smoothstep(B.y-U0,D?.89:.84,D?1.32:1.142),vt=ht?v(j,1.17,1.97)-.67*pt+.092*nt:v(j,.58,2.68)-.32*pt,xt=le(j,1).multiplyScalar(v(j,.34,.69)+pt*.15);ht&&xt.multiplyScalar(.93+.27*pt),xt.r*=1.36+.49*pt,xt.b*=.91;const kt=(.575-Math.hypot(B.x-U.x,B.z-U.z))/1.094;I0(h,B.x,B.y,B.z,vt,bt,v(j,-1.19,1.19),Math.min(ht?v(j,.117,.179):v(j,.155,.193),kt,(B.y-U0-.503)/1.094),xt)}};F(-1),F(1);const C=(T,D,$,H,V,J,N,B)=>{const U=U0+(H+$)/2,[Y,st]=ft(T0,T,D),at=U0+$+.04;E(Y,U0+.28,st,Y,at,st,.029,.019);for(const nt of[-1,1]){const[ht,ut]=ft(T0,T+V*nt*.45,D+J*nt*.4);E(Y,at,st,ht,U,ut,.017,.007)}const K=new Gs(1,4),X=K.getAttribute("position"),ot=nt=>Math.sign(nt)*Math.pow(Math.abs(nt),.51);for(let nt=0;nt<X.count;nt++){const ht=X.getX(nt),ut=X.getY(nt),dt=X.getZ(nt),pt=1+.047*Math.sin(ht*7+ut*6+dt*5+T*D),[vt,xt]=ft(T0,T+ot(ht)*V*pt,D+N*ut+ot(dt)*J*pt*(.94+.1*ut));X.setXYZ(nt,vt,U+(ot(ut)*pt+N*dt*2)*(H-$)/2,xt)}K.computeVertexNormals(),i.push(K);const O=new lt,tt=new lt;for(let nt=0;nt<B*P;nt++){const ht=Math.floor(j()*X.count/3)*3;O.fromBufferAttribute(X,ht).lerp(tt.fromBufferAttribute(X,ht+1),j()),O.lerp(tt.fromBufferAttribute(X,ht+2),j()**2);const ut=Math.atan2(O.x-Y,O.z-st)+v(j,-.85,.85),dt=Math.PI/2-(O.y-U)*1.8+v(j,-.7,.7),bt=ie.smoothstep((O.y-U)/(H-$),.11,.46),pt=le(j,1).multiplyScalar(v(j,.55,1.22)+(O.y-U)*.45);pt.multiply(new z0(.71+1.85*bt,.77+1.21*bt,.78+.24*bt)),I0(h,O.x,O.y,O.z,dt,ut,j()*6.28,v(j,.055,nt%9===0?.19:.12),pt)}};C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Q=Kt(2202),[et,rt]=ft(T0,9.66,-.94),Z=U0+1.99,[ct,mt]=ft(T0,9.636,-.93);E(ct,U0+.28,mt,et,Z,rt,.055,.034);const Wt=new ti(1,1,1,9),$t=Wt.getAttribute("position");for(let T=0;T<$t.count;T++){const D=Math.floor(T/2)/9;$t.setXYZ(T,$t.getX(T)*.043*(1-D**3),.26*D-1.06*D*D,.45*(1-(1-D)**2))}Wt.computeVertexNormals();const Ft=new yo(Wt,t.fronds),Qt=Kt(2519);for(let T=0;T<86;T++){const D=T%5===0,$=D?v(Qt,-1.65,-1.16):v(Qt,-.41,.18),H=T*2.4,V=v(Qt,-.42,.42),J=D?v(Qt,.39,.69):v(Qt,.7,1.14),B=-(T0.cx*Math.sin(H)+T0.cz*Math.cos(H))*(.45*Math.cos($)-.8*Math.sin($)),U=(ho.hw-.97)/Math.max(.01,B);I0(Ft,et,Z,rt,$,H,V,Math.min(J,U),le(Qt,2).multiplyScalar(v(Qt,.32,1.02)))}for(let T=0;T<290;T++)Q();for(const T of[-1,1]){const[D,$]=ft(T0,T<0?11.15:11.55,T*.94),H=U0+2.44;E(D,U0+.25,$,D,H,$,.046,.025);for(let V=0;V<8;V++){const J=V===0,N=v(Q,10,12.8),B=T*v(Q,.23,1),U=v(Q,3.24,3.61),[Y,st]=J?ft(T0,T<0?10.48:11.06,T<0?-.17:.09):ft(T0,N,B),at=J?T<0?3.5:3.38:U;E(D,H,$,Y,at,st,.021,.006),W(Y,at,st,v(Q,.24,.43),240,2,h,.12,{col:()=>us(Q),frac:.027,sc:m,size:.054},Q)}}const f0=Kt(2521);for(const T of[-1,1]){const[D,$]=ft(T0,T<0?11.15:11.55,T*.94),[H,V]=ft(T0,T<0?10.35:10.83,T*.17),J=U0+2.75;E(D,U0+2.44,$,H,J,V,.018,.009);for(let N=0;N<7;N++){const B=.22+.13*N,U=[D+(H-D)*B,J-.31*(1-B),$+(V-$)*B],Y=T<0?10.5:11,[st,at]=ft(T0,Y+v(f0,-.32,.32),T*(.64-.79*B+v(f0,-.14,.14))),K=v(f0,2.82,3.13);E(...U,st,K,at,.008,.002);for(let X=0;X<56*P;X++){const ot=v(f0,.18,1);I0(h,U[0]+ot*(st-U[0]),U[1]+ot*(K-U[1]),U[2]+ot*(at-U[2]),v(f0,.3,2.95),X*2.4,f0()*6.28,v(f0,.068,.145),le(f0,2).multiplyScalar(v(f0,.7,1.65)))}}}for(const T of[-1,1]){const D=Wo.a0+(T<0?1.7:1.1),[$,H]=ft(T0,D,T*(Wo.path+.14)),V=U0+.49;E($,U0,H,$,V,H,.032,.019);for(let J=0;J<5;J++){const[N,B]=ft(T0,D+v(Q,-.35,.35),T*v(Q,.5,1.02)),U=V+v(Q,.08,T<0?.86:.49);E($,V,H,N,U,B,.014,.005),W(N,U,B,v(Q,.18,.32),118,2,h,.115,void 0,Q)}}const i0=Kt(3164),{from:H0,to:v0}=To.lane,ee=We(v0,[v0[0]-H0[0],v0[1]-H0[1]]),de=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],Et=(T,D,$)=>{const[H,V]=ft(ee,-T,D);E(H,.359,V,H,$,V,.056,.039);const J=new r3(.039,7,-Math.PI/2);return M.push(J.rotateX(-Math.PI/2).translate(H,$,V)),new lt(H,$,V)},Vt=[];for(const[T,[D,$,H,V]]of de.entries()){const J=Et(D,$,H+v(i0,-.04,.04)),{x:N,y:B,z:U}=J,Y=T===1||T===3;Y&&Vt.push(J);for(let st=0;st<19;st++){const at=.08+.081*st+v(i0,-.12,.12),K=V*v(i0,.74,1.03)*(Y?1-.195*Math.sin(at)**2:1),X=le(i0,2).multiplyScalar((Y?.535:.445)-st*.011);X.r*=1.28,X.b*=1.21,!(!Y&&st>=13)&&I0(l,N,B,U,-at,2.4*st+T,.53*Math.sin(3*T+st),K,X)}}const q0=Kt(28002967),G0=(T,D,$,H,V)=>{const J=q0()*Math.PI*2;for(let N=0;N<D;N++){const B=N/(D-1),U=$+H*B+v(q0,-.13,.13),Y=J+2.4*N+v(q0,-.24,.24),st=v(q0,-.64,.64),at=V*v(q0,.78,1),K=le(q0,2).multiplyScalar(v(q0,.218,.381));K.r*=1.17+.43*B,K.b*=1.22,I0(l,T.x,T.y,T.z,-U,Y,st,at,K)}};for(const T of Vt)G0(T,15,1.53,1.12,.471);G0(Et(1.424,1.454,.836),16,.27,1.93,.442),G0(Et(1.476,1.876,.923),16,.15,2.04,.475),G0(Et(1.421,2.329,.769),16,.2,1.77,.397);const Ut=2*Ac.length*3*32;for(let T=0;T<Ut*5;T++)i0();const y0=new Float32Array(d.geo.getAttribute("position").count);d.geo.setAttribute("aSeed",new Er(y0.fill(Ut),1));const Y0=Mi.trees[0],[b0,E0]=Y0.point,d0=No([h.mats,h.cols,i]);W(b0,1.65,E0,.65,820,1,h,.08),d0(),q.push({x:b0,z:E0,r:.14});const a0=(T=!1)=>No([...[h,u,g,m,p,l,r,d,f,b,x,z].flatMap(D=>[D.mats,D.cols]),...T?[]:[q,_],i,w,M,A,I,S.idx]),Ot=We(no.origin,no.along),Zt=s.beds;let it,wt=!1,St=!1,At=!1;for(let T=0;T<Zt.length;T++){const D=Zt[T];if(D.width<.3)continue;const[$,H]=O0(Ao,D.x,D.z),V=$>.7&&$<2.2&&H<0&&H>-1.55,[J,N]=O0(T0,D.x,D.z),B=D.lane==="elena-north"&&Math.abs(J+2.86)<.12&&Math.abs(N)<2.42,[U,Y]=O0(Ot,D.x,D.z),st=D.lane==="cervantes"&&Math.abs(U-.72)<.1&&Math.abs(Y+.6)<.1,at=D.lane==="cervantes"&&Math.abs(U+1.08)<.1&&Math.abs(Y+.6)<.1,K=Math.abs(H+1.643)<.04,X=D.lane==="cervantes"&&Math.abs($-1.44)<.04&&(K||Math.abs(H+2.243)<.04),[ot,O]=O0(ge,D.x,D.z),tt=D.lane==="cervantes"&&ot>-7.91&&ot<-4.59&&Math.abs(O-1.397)<.01;tt&&(wt=!0);const nt=D.lane==="cervantes"&&ot>-7.31&&ot<-3.98&&Math.abs(O+1.403)<.01;nt&&(St=!0);const ht=D.lane==="cervantes"&&ot>-8.51&&ot<-7.85&&Math.abs(O+1.404)<.01;ht&&(At=!0);const ut=tt||nt||ht?No([i,h.mats,h.cols,g.mats,g.cols,p.mats,p.cols,d.mats,d.cols,z.mats,z.cols]):X?No([i,h.mats,h.cols,p.mats,p.cols]):st||at?No([i,w,h.mats,h.cols,p.mats,p.cols]):B?a0(!0):D.lane==="cervantes"&&(V||Ir(D.x,D.z))?a0():void 0,bt=D.lane==="cervantes"&&Math.abs(Y+.6)<.1&&U>-1.8&&U<-1.4?No([i,w,h.mats,h.cols,p.mats,p.cols]):void 0,pt=Zt[T-1];pt&&pt.lane===D.lane&&Math.hypot(pt.x-D.x,pt.z-D.z)<.9;const vt=Math.floor(D.s/6.5)+(D.nx>0?100:0),xt=Kt(vt*7919+D.lane.length*31)(),kt=D.width,Tt=D.lane==="elena-north"&&D.nx<0&&D.s>28&&D.s<30,jt=h.mats.length,Gt=p.mats.length,Pt=d.mats.length,Rt=Tt?No([i,h.mats,h.cols,p.mats,p.cols,d.mats,d.cols]):void 0,r0=D.lane==="elena-north"&&D.nx<0&&D.s>33.2&&D.s<37.3?No([i,h.mats,h.cols]):void 0;let Xt=0,k0=0,Q0=0;{const g0=Math.min(.42,kt*.55),D0=[new z0(.85,.8,.72),new z0(.75,.22,.42),new z0(.45,.3,.75),new z0(.9,.55,.08)][Math.floor(Kt(vt*31+7)()*4)];kt>.8&&T%3===1&&W(D.x,.45,D.z,Math.min(.5,kt*.4),180,0,h,.08);const W0=D.lane==="elena-north"&&Math.abs(J)<.05&&Math.abs(N+1.92)<.025,[R0,A0]=W0?ft(T0,-.12,-2.46):[D.x,D.z];W(R0,.18,A0,g0,150,0,h,.07,{col:()=>D0.clone().multiplyScalar(v(a,.8,1.1)),frac:.16,sc:p,size:.026}),D.lane==="cervantes"&&Math.abs(ot+3.399)<.01&&Math.abs(O+1.402)<.01&&(it=i[i.length-1])}{const g0=D.lane==="garden"?U0:0,D0=-D.nz,W0=D.nx;if(T%2===0&&kt>.35){const A0=new Wa(1,12,6,0,Math.PI*2,0,Math.PI/2);A0.scale(Math.min(.6,kt*.6),.2+.06*y(),.45),A0.rotateY(Math.atan2(D.nx,D.nz)),A0.translate(D.x,g0+.08,D.z),w.push(A0);const X0=Kt(T*977+vt)();if(X0<.5){const we=Math.min(.62,kt*.5)*v(y,.85,1.15);W(D.x,g0+.14+we*.75,D.z,we,560,0,h,.095,y()<.35?{col:()=>new z0(.9,.86,.8),frac:.06,sc:p,size:.02}:void 0,y),Tt&&Math.abs(D.s-29.25)<.1&&(Q0=4*Math.round(560*Math.sqrt(P)))}else if(X0<.72){Xt=p.mats.length;const we=X0>.56,te=Math.round(120*P);for(let J0=0;J0<te;J0++){const N0=y()*Math.PI*2,ae=Math.sqrt(y())*Math.min(.32,kt*.4),$0=D.x+Math.cos(N0)*ae,ve=D.z+Math.sin(N0)*ae,xe=v(y,.5,.9)*(1-ae*.8),ne=new z0(v(y,.12,.2),v(y,.2,.28),v(y,.12,.18));I0(z,$0,g0+.1,ve,v(y,-.35,.35)+(ae>.2?.2:0),y()*6.3,v(y,-.3,.3),xe,ne),we&&y()<.45&&I0(p,$0+v(y,-.03,.03),g0+.1+xe*.95,ve+v(y,-.03,.03),y()*6,y()*6,y()*6,.022,new z0(v(y,.32,.42),v(y,.2,.26),v(y,.62,.78)))}k0=p.mats.length}else{for(let te=0;te<16;te++){const J0=te/16*Math.PI*2+y()*.3,N0=te<5?v(y,.15,.4):v(y,.6,1.15),ae=new z0(v(y,.17,.22),v(y,.26,.32),v(y,.22,.27));I0(d,D.x,g0+.16,D.z,-N0,J0,0,v(y,.75,1),ae)}q.push({x:D.x,z:D.z,r:.3})}}const R0=Math.round(v(y,2,6)*P);for(let A0=0;A0<R0;A0++){const X0=kt/2+.16+Math.pow(y(),2)*.4,we=v(y,-.35,.35),te=D.x-D.nx*X0+D0*we,J0=D.z-D.nz*X0+W0*we;y()<.7?I0(b,te,g0+.004,J0,-Math.PI/2+v(y,-.2,.2),y()*6.3,0,v(y,.025,.04),us(y)):I0(x,te,g0+.006,J0,-Math.PI/2+v(y,-.25,.25),y()*6.3,0,v(y,.05,.08),new z0(v(y,.45,.6),v(y,.3,.4),v(y,.12,.18)))}}if(xt<.2){const g0=.75+.35*Kt(vt*13)(),D0=new Zo(.62,g0,Math.min(kt,.95)*.9);D0.lookAt(new lt(D.nx,0,D.nz)),D0.translate(D.x,g0/2,D.z),i.push(D0);const W0=340;for(let R0=0;R0<W0*P;R0++){const A0=a(),X0=v(a,-.3,.3),we=Math.min(kt,.95)*.45,te=A0<.35?v(a,-we,we):(A0<.7?-1:1)*(we-.002),J0=D.x-D.nz*X0+D.nx*te,N0=D.z+D.nx*X0+D.nz*te,ae=A0<.35?g0-.002:v(a,.05,g0);I0(u,J0,ae,N0,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.065*v(a,.8,1.2),le(a,1))}}else if(xt<.62){if(T%2===0){const g0=Math.min(.55,kt*.55),D0=xt<.52;W(D.x,g0*.95,D.z,g0,160,0,h,.07,D0?{col:()=>new z0(v(a,.3,.4),v(a,.45,.55),v(a,.75,.9)),frac:.22,sc:p,size:.018}:{col:()=>new z0(.75,v(a,.02,.06),.04),frac:.08,sc:p,size:.025})}}else if(xt<.8){if(T%2===0){const g0=Math.round(16*P);for(let D0=0;D0<g0;D0++){const W0=a()*Math.PI*2,R0=v(a,.3,1.1);I0(g,D.x+v(a,-.2,.2),v(a,.05,.3),D.z+v(a,-.2,.2),-R0,W0,0,v(a,.22,.38),le(a,0))}}}else if(xt<.88&&T%6===0&&kt>.6){for(let g0=0;g0<3;g0++){const D0=g0/3*Math.PI*2+a(),W0=v(a,.38,.5);W(D.x+Math.cos(D0)*.22,W0*.95+v(a,0,.25),D.z+Math.sin(D0)*.22,W0,200,0,h,.075,{col:()=>new z0(.9,.86,.78),frac:.05,sc:p,size:.02})}q.push({x:D.x,z:D.z,r:.35})}else W(D.x,.18,D.z,.3,90,0,h,.07);if(r0){const g0=h.mats.length-jt;r0();const D0=24552800+Math.round(D.s*100),W0=Kt(D0),R0=Kt(D0+1),A0=($0,ve,xe)=>new lt(D.x+D.nz*$0+D.nx*(ve-1.45),xe,D.z-D.nx*$0+D.nz*(ve-1.45)),X0=($0,ve,xe,ne)=>(E($0.x,$0.y,$0.z,ve.x,ve.y,ve.z,xe,ne),ve),we=X0(A0(v(W0,-.13,.13),1.27,.361),A0(-.01,1.25,v(W0,.43,.483)),.013,.009),te=[],J0=D.s>35&&D.s<35.5?.62:.376;for(let $0=0;$0<6;$0++){const ve=J0*(($0+W0())/3-1),xe=v(W0,1.072,1.33),ne=X0(we,A0(.59*ve,xe,v(W0,.474,.612)),.008,.005);for(let be=0;be<3;be++){const ke=v(W0,1.071,1.21)+.116*be,Ce=.719+.074*Math.sin(4*(D.s+ve))+.038*be-($0%3===0&&!be?.147:0),Fe=A0(ve+v(W0,-.106,.106),ke,Ce+v(W0,-.08,.074));te.push([ne,X0(ne,Fe,.005,.0018)])}}const N0=new lt,ae=$0=>{const[ve,xe]=te[$0%te.length];N0.lerpVectors(ve,xe,v(R0,.13,1));const ne=le(R0,N0.y>.715?2:1).multiplyScalar(v(R0,.24,.48));return ne.r*=1.43,ne};for(let $0=0;$0<g0;$0++){const ve=ae($0);I0(h,N0.x,N0.y,N0.z,v(R0,.48,2.48),$0*2.4,v(R0,-.87,.87),v(R0,.093,.159),ve)}for(let $0=Gt;$0<p.mats.length;$0++)$0>=Xt&&$0<k0||(p.cols[$0]=ae($0-Gt),p.mats[$0].setPosition(N0))}if(Rt){const g0=h.mats.length-jt,D0=p.mats.length-Gt,W0=d.mats.length-Pt;Rt();const R0=2461+Math.round(D.s*100),A0=Kt(R0),X0=Kt(R0+3172),we=(ne,be,ke)=>new lt(D.x+D.nz*ne+D.nx*(be-1.45),ke,D.z-D.nx*ne+D.nz*(be-1.45)),te=(ne,be,ke,Ce)=>(E(ne.x,ne.y,ne.z,be.x,be.y,be.z,ke,Ce),be),J0=Q0?.614:D.s>29?.53:D.s<28.4?.668:.441,N0=we(0,1.275,0),ae=te(N0,we(.018,1.275,J0*.46),.023,.015),$0=[],ve=Q0?8:4;for(let ne=0;ne<ve;ne++){const be=ne*2.4+.5,ke=Q0&&ne===1,Ce=Q0?-.196:D.s<28.4?-.137:0,Fe=te(ae,we(ke?-.455:Ce+.202*Math.cos(be),1.234+.095*Math.sin(be),ke?.355:J0*v(A0,.69,.89)),.011,.006);for(let to=0;to<(Q0?5:4);to++){const _o=be+v(A0,-1.08,1.08),Po=ke?v(A0,.261,.408):to===0?v(A0,.26,.345):J0*v(A0,.79,1.04),$o=ke?-.56-to*.114:Ce+v(A0,.284,.429)*Math.cos(_o),ns=1.221+v(A0,.111,.151)*Math.sin(_o),Hn=ke&&to>=3?1.319:ns,Y1=Q0&&!ke&&!to?we(-.425+.069*ne,1.061+.019*Math.sin(_o),Po-.092):we($o,Hn,Po);$0.push([Fe,te(Fe,Y1,.004,.0015)])}}const xe=new lt;for(const[ne,be]of[[h,g0],[u,Q0],[p,D0]])for(let ke=0;ke<be;ke++){const[Ce,Fe]=$0[ke%$0.length],to=ne===p;xe.lerpVectors(Ce,Fe,v(X0,to?.85:.14,1));const Po=(xe.y>J0*.82&&X0()<.13?new z0(.249,.259,.069):new z0(.072,.096,.039)).multiplyScalar(v(X0,.57,1.55)),$o=to?.021:Q0?v(X0,.066,.11):v(X0,.082,.136);I0(ne,xe.x,xe.y,xe.z,v(X0,.34,2.22),ke*2.4,v(X0,-.93,.93),$o,Po)}for(let ne=0;ne<W0;ne++){const be=new z0(.115,.154,.044).multiplyScalar(v(X0,.78,1.43));I0(d,N0.x,.198,N0.z,-v(X0,.27,.94),ne*2.4,0,v(X0,.165,.238),be)}}if(bt){bt();const g0=Kt(25392463),D0=Kt(24632539),W0=(ae,$0,ve)=>{const[xe,ne]=ft(Ot,ae,$0);return new lt(xe,ve,ne)},R0=new Zo(2,2,2,12,9,6).toNonIndexed(),A0=R0.getAttribute("position"),X0=new lt,we=new lt;for(let ae=0;ae<A0.count;ae++){X0.fromBufferAttribute(A0,ae),we.copy(X0).clampScalar(-.73,.73),X0.sub(we).setLength(.27).add(we);const{x:$0,y:ve,z:xe}=X0,be=.356+(1.125-.071*$0+.029*Math.sin(6*$0+2*xe)+.015*Math.sin(13*$0-4*xe)-.356)*(.5+.5*ve),ke=ie.smoothstep(be,.51,.67),Ce=-.872+.153*xe+ke*(.061*xe-.055+.013*Math.sin(8*$0+5*ve)),Fe=W0(-2.074+.49*$0+.008*Math.sin(5*ve+3*xe),Ce,be);A0.setXYZ(ae,Fe.x,Fe.y,Fe.z)}R0.computeVertexNormals(),i.push(R0);const te=new Ss,J0=new lt,N0=new lt;for(let ae=0;ae<A0.count;ae+=3){te.setFromAttributeAndIndices(A0,ae,ae+1,ae+2).getNormal(J0);const ve=-(J0.x*Ot.cx+J0.z*Ot.cz)<-.65?530:2450,xe=Math.floor(te.getArea()*ve*Math.sqrt(P)+g0());for(let ne=0;ne<xe;ne++){if(N0.lerpVectors(te.a,te.b,g0()).lerp(te.c,1-Math.sqrt(g0())),N0.y<.54)continue;const be=le(g0,1).multiplyScalar(v(g0,.78,1.52)+.43*J0.y);be.r*=1.45,be.b*=.78;const ke=v(g0,.038,.067)*ie.smoothstep(N0.y,.53,.613);I0(u,N0.x,N0.y,N0.z,v(g0,.25,2.7),g0()*6.28,g0()*6.28,ke,be)}}for(const ae of[-1.76,-1.974,-2.21,-2.406]){const $0=W0(ae,-.473,.369),ve=W0(ae-.03,-.527,.908);E($0.x,$0.y,$0.z,ve.x,ve.y,ve.z,.014,.008);for(let xe=0;xe<5;xe++){const ne=W0(ae+v(D0,-.114,.106),v(D0,-.639,-.412),v(D0,1.102,1.316));E(ve.x,ve.y,ve.z,ne.x,ne.y,ne.z,.006,.002);for(let be=0;be<40*P;be++)N0.lerpVectors(ve,ne,Math.sqrt(D0())),I0(h,N0.x,N0.y,N0.z,v(D0,.18,2.4),be*2.4,D0()*6.28,v(D0,.045,.083),le(D0,2).multiplyScalar(v(D0,.73,1.37)));if(xe%2===0)for(let be=0;be<5;be++)N0.lerpVectors(ve,ne,v(D0,.91,1)),I0(p,N0.x,N0.y,N0.z,D0()*3,be*2.4,D0()*6.28,v(D0,.016,.026),new z0(.39,.51,.92))}}}if(ut==null||ut(),X){const g0=Kt(K?22652539:25392265),D0=new Gs(1,3),W0=D0.getAttribute("position"),R0=$0=>Math.sign($0)*Math.pow(Math.abs($0),.69);for(let $0=0;$0<W0.count;$0++){const ve=R0(W0.getX($0)),xe=R0(W0.getY($0)),ne=R0(W0.getZ($0)),be=.013*Math.sin(10*ne+4*ve)+.009*Math.cos(9*ve-3*ne),ke=(K?.248-.094*ne:.435-.047*ne)+be,Ce=K?-.122+ne*.198:ne*.368,Fe=K?-.012:.096,[to,_o]=ft(Ao,$+ve*((K?.327:.389)+be),H+Ce);W0.setXYZ($0,to,Fe+(.5+.5*xe)*(ke-Fe),_o)}D0.computeVertexNormals(),i.push(D0);const A0=new Ss,X0=new lt,we=new lt,te=new lt,J0=new lt,N0=new lt,ae=new go;for(let $0=0;$0<W0.count;$0+=3){A0.setFromAttributeAndIndices(W0,$0,$0+1,$0+2).getNormal(X0);const ve=-X0.x*Ao.ax-X0.z*Ao.az,xe=Math.floor(2350*Math.sqrt(P)*A0.getArea()*Math.max(.12,ve,.88*X0.y)+g0());for(let ne=0;ne<xe;ne++){if(we.lerpVectors(A0.a,A0.b,g0()).lerp(A0.c,1-Math.sqrt(g0())),we.y<(K?.124:.185))continue;te.set(0,1,0),Math.abs(X0.y)>.94&&te.set(1,0,0),te.cross(X0).normalize().applyAxisAngle(X0,g0()*6.28).addScaledVector(X0,v(g0,.31,1.03)).normalize(),J0.crossVectors(te,X0).normalize().applyAxisAngle(te,v(g0,-.68,.68)),ae.makeBasis(J0,te,N0.crossVectors(J0,te));const be=le(g0,2).multiplyScalar(v(g0,1.05,1.93)+.55*Math.max(0,X0.y));be.r*=1.38,be.b*=.71;const[,ke]=O0(Ao,we.x,we.z),Ce=Math.min(v(g0,.048,.076),.82*(-1.53-ke));u.add(ae.scale(N0.set(1.18*Ce,Ce,Ce)).setPosition(we),be)}}}}if(wt){const T=Kt(24632539),D=new Zo(2,2,2,22,8,6).toNonIndexed(),$=D.getAttribute("position"),H=new lt,V=new lt;for(let Y=0;Y<$.count;Y++){H.fromBufferAttribute($,Y),V.copy(H).clampScalar(-.73,.73),H.sub(V).setLength(.27).add(V);const{x:st,y:at,z:K}=H,X=ie.smoothstep(-st,.53,1),ot=X*(1.075-.148*at*at-.079*K*K),tt=.36+(1.22-.032*st+.047*Math.sin(6*st+1.8*K)+.026*Math.sin(14*st-3*K)-X*(.188+.039*Math.sin(14*st+2*K))-.36)*(.5+.5*at),nt=ie.smoothstep(tt,.515,.695),ht=1.172+.202*K+nt*(.043*K-.036+.018*Math.sin(9*st+4*at)),[ut,dt]=ft(ge,-5.55+1.285*st-ot,ht);$.setXYZ(Y,ut,tt,dt)}D.computeVertexNormals(),i.push(D);const J=new Ss,N=new lt;for(let Y=0;Y<$.count;Y+=3){J.setFromAttributeAndIndices($,Y,Y+1,Y+2).getNormal(N);const at=-N.x*ge.cx-N.z*ge.cz<-.6?320:1900,K=Math.floor(at*J.getArea()*Math.sqrt(P)+T());for(let X=0;X<K;X++){if(H.lerpVectors(J.a,J.b,T()).lerp(J.c,1-Math.sqrt(T())),H.y<.528)continue;const ot=le(T,2).multiplyScalar(v(T,.63,1.31)+.26*N.y);ot.b*=.76;const O=v(T,.042,.074)*ie.smoothstep(H.y,.52,.61);I0(u,H.x,H.y,H.z,v(T,.24,2.58),T()*6.28,T()*6.28,O,ot)}}const B=Kt(28002463),U=Kt(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[st,at]=ft(ge,Y,1.56),[K,X]=ft(ge,Y+.026,1.48),ot=.18*ie.smoothstep(-Y,6.6,7.76),O=1.018-ot;E(st,.364,at,K,O,X,.016,.009);for(let tt=0;tt<5;tt++){const[nt,ht]=ft(ge,Y+v(B,-.145,.114),v(B,1.34,1.56)),ut=v(B,1.23,1.446)-ot;E(K,O,X,nt,ut,ht,.006,.002);for(let dt=0;dt<Math.round(31*P);dt++){const bt=Math.sqrt(U());I0(h,K+bt*(nt-K),O+bt*(ut-O),X+bt*(ht-X),v(U,.2,2.41),dt*2.4,U()*6,v(U,.041,.079),le(U,2))}if(tt===1||tt===4)for(let dt=0;dt<4;dt++){const bt=Y*11+tt+dt*2.0944+v(B,-.22,.22),pt=dt===3?.006:.03,vt=v(B,.022,.038)+(dt===3?.025:0),xt=pt*Math.cos(bt),kt=pt*Math.sin(bt)-.014,Tt=xt*ge.ax+kt*ge.cx,jt=xt*ge.az+kt*ge.cz;E(nt,ut,ht,nt+Tt,ut+vt,ht+jt,.0016,.001),I0(p,nt+Tt,ut+vt,ht+jt,Math.atan2(Math.hypot(Tt,jt),vt),Math.atan2(Tt,jt),0,v(B,.014,.019),new z0(.37,.49,.85))}}}}const Dt=T=>{const D=Kt(T?22652455:25392464),$=new Zo(2,2,2,T?14:30,7,6).toNonIndexed(),H=$.getAttribute("position"),V=new lt,J=new lt,N=O=>T?.387+.475*Math.exp(-(((O+8.49)/.337)**2))+.29*Math.exp(-(((O+7.86)/.265)**2)):.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<H.count;O++){V.fromBufferAttribute(H,O),J.copy(V).clampScalar(-.62,.62),V.sub(J).setLength(.38).add(J);const{x:tt,y:nt,z:ht}=V,ut=T?-8.185+.785*tt:-5.635+1.96*tt,dt=N(ut)+.041*Math.sin(8*ut+3*ht)+.019*Math.cos(13*ut-7*ht),bt=-.013+(.5+.5*nt)*(dt+.013),pt=-1.363+.294*ht+.048*Math.sin(4*ut+nt)+.023*Math.sin(10*ut+4*nt)-.04*nt*nt,[vt,xt]=ft(ge,ut,pt);H.setXYZ(O,vt,bt,xt)}$.computeVertexNormals(),i.push($);const B=new Ss,U=new lt,Y=new lt,st=new lt,at=new lt,K=new go;for(let O=0;O<H.count;O+=3){B.setFromAttributeAndIndices(H,O,O+1,O+2).getNormal(U);const tt=U.x*ge.cx+U.z*ge.cz,nt=T?Math.abs(U.x*ge.ax+U.z*ge.az):0,ht=1730*Math.max(.125,tt,.86*U.y,.84*nt),ut=Math.floor(B.getArea()*ht*Math.sqrt(P)+D());for(let dt=0;dt<ut;dt++){if(V.lerpVectors(B.a,B.b,D()).lerp(B.c,1-Math.sqrt(D())),V.y<.128)continue;Y.set(0,1,0),Math.abs(U.y)>.94&&Y.set(1,0,0),Y.cross(U).normalize().applyAxisAngle(U,D()*6.28).addScaledVector(U,v(D,.29,1.19)).normalize(),st.crossVectors(Y,U).normalize().applyAxisAngle(Y,v(D,-.68,.68)),K.makeBasis(st,Y,at.crossVectors(st,Y));const bt=v(D,.056,.092),pt=le(D,2).multiplyScalar(v(D,.85,1.57)+.43*U.y);pt.b*=.81,u.add(K.scale(at.set(1.18*bt,bt,bt)).setPosition(V),pt)}}if(T)return;const X=Kt(24642265),ot=Kt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,nt]=ft(ge,O,-1.402),[ht,ut]=ft(ge,O+.023,-1.264),dt=.67*N(O);E(tt,-.012,nt,ht,dt,ut,.014,.008);for(let bt=0;bt<5;bt++){const pt=O+v(X,-.17,.16),[vt,xt]=ft(ge,pt,v(X,-1.325,-1.018)),kt=N(pt)+v(X,.02,.168);E(ht,dt,ut,vt,kt,xt,.006,.002);for(let Tt=0;Tt<Math.round(24*P);Tt++){const jt=Math.sqrt(ot());I0(h,ht+jt*(vt-ht),dt+jt*(kt-dt),ut+jt*(xt-ut),v(ot,.18,2.24),Tt*2.4,ot()*6,v(ot,.046,.085),le(ot,2).multiplyScalar(v(ot,.91,1.57)))}if(bt===1||bt===4)for(let Tt=0;Tt<5;Tt++)I0(p,vt,kt,xt,X()*6,Tt*2.4,X()*6,v(X,.014,.025),new z0(.75,v(X,.059,.153),.034))}}};St&&Dt(!1),At&&Dt(!0);const It=(T,D=k)=>{const $=new Sn(T.map(([st,at,K])=>{const[X,ot]=ft(T0,st,at);return new lt(X,K,ot)})),H=$.getLength(),V=T.length*3,J=10,N=new Nn($,V,1,J),B=N.getAttribute("position"),U=N.getAttribute("normal"),Y=new lt;for(let st=0;st<=V;st++){const at=st/V;$.getPointAt(at,Y);const K=$.getUtoTmapping(at,at*H)*(T.length-1),X=Math.min(T.length-2,Math.floor(K)),ot=ie.lerp(T[X][3],T[X+1][3],K-X);for(let O=0;O<=J;O++){const tt=st*(J+1)+O,nt=ot*(1+.075*Math.sin(6*Math.PI*O/J+3*at));B.setXYZ(tt,Y.x+nt*U.getX(tt),Y.y+nt*U.getY(tt),Y.z+nt*U.getZ(tt))}}return D.push(N),$},Ct=[],s0=T=>It(T.map(([D,$,H,V])=>{const[J,N]=O0(T0,b0+D,E0+$);return[J,N,H,V]}),Ct);s0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const h0=[],B0=(T,D,$,H)=>{const V=new Gs(1,1),J=V.getAttribute("position");for(let N=0;N<J.count;N++){const B=J.getX(N),U=J.getZ(N),Y=J.getY(N),st=H*(1+.08*Math.sin(5*B+3*U+12*T)+.06*Math.cos(6*U-4*Y));J.setXYZ(N,b0+T+B*st,$+Y*st*1.25,E0+D+U*st)}h0.push(V),i.push(V)};B0(.013,.014,1.605,.168);const S0=Kt(23422540);for(let T=0;T<7;T++){const D=T*2.4,$=Math.sin(D),H=Math.cos(D);T<3&&s0([[0,.006,.228,.028],[$*.075,H*.075,.119,.026],[$*.125,H*.125,.067,.009]]);const V=v(S0,1.17,1.39),J=.321+.029*Math.sin(2*D+.51)-.1*Math.max(0,$*ge.cx+H*ge.cz-.55),N=$*J+.042,B=H*J+.064;s0([[.014,.01,.94+T*.015,.033],[$*.16,H*.16,1.033+T*.016,.021],[N,B,V,.008]]),B0(N,B,V+.086,.143+.012*Math.cos(3*D))}const yt=1.432,qt=new Gs(1,5).getAttribute("position");for(let T=0;T<qt.count;T++){const D=qt.getX(T),$=qt.getY(T),H=qt.getZ(T),V=.493+.027*Math.sin(10*D+4*H)+.022*Math.cos(13*H-7*$)-.063*$,J=Math.max(.459*$,-.28+.067*$);qt.setXYZ(T,b0+.061+D*V,yt+J,E0+.088+H*V)}const Bt=new Ss,m0=new lt,Nt=new lt,t0=Math.min(1,Math.sqrt(.5/P)),L0=new lt,ce=new lt;for(let T=0;T<Math.round(650*P);T++){const D=3*Math.floor(S0()*qt.count/3);L0.fromBufferAttribute(qt,D).lerp(ce.fromBufferAttribute(qt,D+1),S0()),L0.lerp(ce.fromBufferAttribute(qt,D+2),1-Math.sqrt(S0()));const $=Math.atan2(L0.x-b0,L0.z-E0),H=Math.acos(ie.clamp((L0.y-yt)/.48,-1,1)),V=L0.clone().add(new lt(L0.x-b0,L0.y-yt,L0.z-E0).normalize().multiplyScalar(v(S0,.044,.103))),J=.6*Math.max(0,(V.x-b0)*ge.cx+(V.z-E0)*ge.cz-.21);V.x-=J*ge.cx,V.z-=J*ge.cz;let N=1/0;for(const Y of h0){const st=Y.getAttribute("position");for(let at=0;at<st.count;at+=3){Bt.setFromAttributeAndIndices(st,at,at+1,at+2).closestPointToPoint(V,m0);const K=m0.distanceToSquared(V);K<N&&(N=K,Nt.copy(m0))}}V.sub(Nt).clampLength(0,.196).add(Nt),E(Nt.x,Nt.y,Nt.z,V.x,V.y,V.z,.0035,.0016,Ct);const B=S0()<.16,U=v(S0,.68,1.25);for(let Y=0;Y<4;Y++){ce.lerpVectors(Nt,V,.37+.21*Y);const st=le(S0,2).multiplyScalar(U*(.56+Y*.105));st.r*=1.46,st.b*=1.64,B&&Y>=2?st.setRGB(.225,.063,.037).multiplyScalar(U):Y===3&&S0()<.21&&st.multiplyScalar(1.64),I0(h,ce.x,ce.y,ce.z,H*.46+v(S0,-.36,.35),$+(Y%2?1:-1)*v(S0,.45,1.37),v(S0,-.8,.8),v(S0,.068,.106)*t0,st)}}const Me=Kt(2538),_t=Kt(2456),n0=Kt(24581),e0=Kt(24582),Jt=(T,D,$)=>{const H=T+v(n0,-.026,.026),V=D?-2.522+v(_t,-.01,.01):(Math.abs(H)<.62?-3.207:-3.155)+v(n0,-.009,.011),[J,N]=ft(T0,V+.009*H,H),B=D?v(Me,.158,.177):v(Me,.135,.235),U=D?B*$:.053+.086*$;E(J,0,N,J,U,N,.012,.006,k);const Y=D?u:h,st=Y.mats.length,at=D?.58:.4,K=D?.89:.84;W(J,B,N,D?v(_t,.146,.162):.17,D?91:48,1,Y,.048,void 0,Me);const X=Math.atan2(T0.az,T0.ax);i[i.length-1].translate(-J,-B,-N).rotateY(X).scale(at,D?$*.87:.34,K).rotateY(-X).translate(J,U,N);const ot=[];for(const tt of[-1,1]){const nt=new lt(J,U*v(n0,.54,.81),N),ht=Math.min(v(n0,.131,.178),2.48-tt*H),ut=(pt,vt,xt)=>new lt(J+pt*T0.ax+tt*vt*T0.cx,xt,N+pt*T0.az+tt*vt*T0.cz),dt=ut(D?.058+tt*.015:tt*.023,ht*.53,U*v(n0,1.02,1.35)),bt=ut(D?.046:tt*.017,ht,U*v(n0,1.14,1.52));for(const pt of[new yi(nt,dt),new yi(dt,bt)]){const{start:vt,end:xt}=pt;E(vt.x,vt.y,vt.z,xt.x,xt.y,xt.z,vt===nt?.005:.003,vt===nt?.003:.0013,k),ot.push(pt)}}const O=new lt;for(let tt=st;tt<Y.mats.length;tt++){const nt=Y.mats[tt],ht=tt-st;ht%9===8?O.set(J,U*v(e0,.76,1),N):ot[ht%4].at(v(e0,.08,1),O),nt.setPosition(O);const ut=Math.min(D?1.03:1.2,O.y/.066);nt.scale(O.setScalar(ut));const dt=ie.smoothstep(nt.elements[13],U*.65,U*1.28);Y.cols[tt].multiplyScalar(.57+.82*dt),Y.cols[tt].r*=1.21+.55*dt}};for(let T=0;T<22;T++){const D=2.39-T*.226+v(_t,-.016,.016),$=ie.smoothstep(Math.abs(D),.54,1.64);Jt(D,!0,v(_t,.15,.34)+.42*$),Jt(D,!1,v(_t,.28,.62))}const Yt=Kt(22032),u0=Kt(25381),P0=new lt;for(const[T,D,$]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[H,V]=ft(T0,v(Yt,-2.955,-2.84),.36+(D-.36)*.36),[J,N]=ft(T0,T,D);E(H,0,V,J,$,N,.014,.003,k);for(let B=0;B<6;B++){const U=.38+B*.101,Y=new lt(H+(J-H)*U,$*U,V+(N-V)*U),st=v(Yt,-.115,.095),at=(B%2?-1:1)*v(Yt,.085,.19),K=Y.clone().add(new lt(st*T0.ax+at*T0.cx,v(Yt,.075,.185),st*T0.az+at*T0.cz));E(Y.x,Y.y,Y.z,K.x,K.y,K.z,.004,.0015,k);for(let X=0;X<Math.round(52*P);X++){P0.lerpVectors(Y,K,v(u0,.17,1));const ot=le(u0,2).multiplyScalar(v(u0,.53,1.14));ot.b*=1.29,I0(h,P0.x,P0.y,P0.z,v(u0,.35,2.18),X*2.4+B,v(u0,-.65,.65),v(u0,.046,.093),ot)}}}{((H,V,J,N,B)=>{for(let U=0;U<B*P;U++){const Y=y()*V,at=(y()<.5?-1:1)*(J-.03-Math.pow(y(),3)*.4),K=H.ox+H.ax*Y+H.cx*at,X=H.oz+H.az*Y+H.cz*at;y()<.62?I0(b,K,N+.006,X,-Math.PI/2+v(y,-.45,.45),y()*6.3,v(y,-.3,.3),v(y,.04,.065),us(y).multiplyScalar(v(y,.85,1.25))):I0(x,K,N+.012,X,-Math.PI/2+v(y,-.6,.6),y()*6.3,v(y,-.6,.6),v(y,.07,.11),new z0(v(y,.42,.58),v(y,.28,.38),v(y,.1,.16)))}})(Mo,rs,oo,Ne,64);const D=Kt(60613);((H,V,J,N,B,U)=>{for(let Y=0;Y<U;Y++){const st=v(D,V,J),K=(Y%2===0?-1:1)*(N-v(D,.28,.8)),X=Math.round(v(D,7,15));for(let ot=0;ot<X;ot++){const O=Math.pow(D(),.7)*v(D,.16,.32),tt=D()*Math.PI*2,nt=st+Math.cos(tt)*O*1.6,ht=Math.max(-N+.22,Math.min(N-.22,K+Math.sin(tt)*O)),ut=H.ox+H.ax*nt+H.cx*ht,dt=H.oz+H.az*nt+H.cz*ht;if(D()<.72)I0(b,ut,B+.006+ot*4e-4,dt,-Math.PI/2+v(D,-.3,.3),D()*6.3,v(D,-.25,.25),v(D,.075,.11),us(D).multiplyScalar(v(D,1,1.3)));else{const pt=D()<.5?new z0(v(D,.5,.62),v(D,.33,.42),v(D,.1,.15)):new z0(v(D,.32,.42),v(D,.2,.26),v(D,.08,.12));I0(x,ut,B+.02,dt,-Math.PI/2+v(D,-.7,.7),D()*6.3,v(D,-.9,.9),v(D,.11,.16),pt)}}}})(Mo,1,rs-.3,oo,Ne,3)}const w0=[],F0=()=>{if(!w0.length)return;const T=Kt(31702974),D=new lt,$=Math.atan2(-_0.ax,-_0.az);for(let H=0;H<Math.round(1888*P);H++){const[V,J]=w0[H%w0.length];D.lerpVectors(V,J,v(T,.06,1));const[N,B]=O0(_0,D.x,D.z),U=Math.min(.79+N,-.18-N,-B-.97),Y=Math.min(v(T,.122,.202),.83*U),st=(T()<.21?new z0(.117,.17,.072):new z0(.057,.094,.053)).multiplyScalar(v(T,.72,1.56)),at=$+v(T,-1.3,1.3);Ps.set(v(T,.92,2.97),at,v(T,-1.06,1.06),"YXZ"),Lo.set(Y*v(T,1.46,1.87),Y,Y),h.add(zo.compose(D,Cs.setFromEuler(Ps),Lo),st)}},M0=(T,D,$)=>{const H=T<0,V=Kt(H?2363:2974),J=Kt(H?29742363:23632974),N=(st,at,K)=>{const[X,ot]=ft(_0,st,T*at);return new lt(X,K,ot)},B=[],U=(st,at,K,X=0)=>{E(st.x,st.y,st.z,at.x,at.y,at.z,K,K*.72);for(let ot=0;ot<X;ot++){const O=st.clone().lerp(at,(ot+v(V,.27,.99))/X),[tt,nt]=O0(_0,O.x,O.z),ht=tt>.301,ut=nt*T<1.048,dt=nt*T+v(V,ut?-.185:-.121,.132),bt=!H&&O.y<2.64&&!ut?Math.max(1.159,dt):dt,pt=tt+v(V,-.087,.104),vt=ht?O.y-v(V,.05,.151):ut?Math.max(To.gateway.top+.155-.145*(bt/.98)**2,O.y+v(V,.036,.104)+.065*Math.sin(8*nt)**4):O.y+v(V,-.108,.143),xt=N(ht?v(V,.32,.383):!H&&bt>1.19?Math.min(pt,-.03):pt,bt,vt);E(O.x,O.y,O.z,xt.x,xt.y,xt.z,.0034,.0014),B.push([O,xt,V()<.4&&xt.y>2.25])}return at};if(H){const st=U(N(-.198,1.74,0),N(-.202,1.81,.52),.043),at=U(st,N(-.216,1.762,.937),.031),K=U(at,N(-.213,1.32,1.32),.021),X=U(K,N(-.223,1.22,1.87),.013),ot=U(X,N(-.152,1.31,2.285),.011),O=U(at,N(-.224,1.914,1.56),.022),tt=U(O,N(-.205,1.745,2.285),.013),nt=Kt(31702363),ht=(kt,Tt,jt)=>{const Gt=U(kt,N(v(nt,-.509,-.431),Tt,jt),.011);for(let Pt=0;Pt<8;Pt++){const Rt=Pt*2.4+nt(),r0=N(v(nt,-.611,-.376),Math.max(1.089,Tt+v(nt,.184,.342)*Math.cos(Rt)),jt+v(nt,.174,.331)*Math.sin(Rt)),Xt=kt.clone().lerp(Gt,v(nt,.71,1));w0.push([Xt,U(Xt,r0,.005)])}};ht(K,1.41,1.597),ht(X,1.306,1.911),ht(ot,1.772,2.134),ht(tt,2.254,2.112),ht(O,1.858,1.711),ht(O,2.276,1.473),ht(O,2.649,1.884),ht(at,2.115,1.034);const ut=U(st,N(-.291,2.11,.753),.023),dt=U(ut,N(-.32,2.387,1.052),.015),bt=U(dt,N(-.244,2.566,1.665),.011);ht(dt,2.37,1.085),ht(bt,2.535,1.637),ht(tt,2.034,1.927),ht(K,1.706,1.551),U(tt,N(.05,1.376,2.37),.009,8),U(tt,N(.13,2.153,2.28),.008,7);const pt=U(ot,N(.064,1.128,2.62),.01,6),vt=U(pt,N(.241,1.462,2.435),.008,6);U(vt,N(.277,1.124,2.205),.006,7),U(pt,N(-.021,1.345,2.712),.007,5);let xt=pt;for(const kt of[.932,.745,.556,.367,.178,-.011,-.2]){const Tt=To.gateway.top+.08-.145*(kt/.98)**2;xt=U(xt,N(.187+.012*Math.sin(kt*6),kt,Tt+.009),.009,3),kt===.745&&U(xt,N(.383,.619,2.629),.004,3)}}else{const st=U(N(-.191,1.43,0),N(-.192,1.356,.72),.023),at=U(st,N(-.193,1.536,1.53),.018),K=U(at,N(-.22,1.295,2.231),.013),X=U(K,N(.005,1.16,2.555),.011,8);U(X,N(.091,1.167,2.353),.008,5),U(X,N(.015,1.576,2.68),.009,6);const ot=U(X,N(.176,.924,2.516),.007,2),O=U(ot,N(.197,.705,2.567),.006,3);U(O,N(.337,.34,2.65),.005,2),U(K,N(-.122,1.77,2.448),.008,6),U(K,N(.025,1.181,2.289),.007,6)}const Y=new lt;for(let st=0;st<D;st++){const[at,K]=B[st%B.length];Y.lerpVectors(at,K,v(J,.195,1));const X=le(J,st%5?1:2).multiplyScalar(v(J,.62,1.28)),[ot,O]=O0(_0,Y.x,Y.z),tt=Math.abs(O)<1.106&&ot<.329,nt=tt?v(J,.66,1.257):v(J,.45,2.67);I0(h,Y.x,Y.y,Y.z,nt,st*2.4,v(J,-.39,.39),v(J,.059,tt?.105:.128),X)}for(let st=0;st<$;st++){const[at,K,X]=B[st%B.length],ot=X&&J()<(H?.67:.48);Y.lerpVectors(at,K,v(J,ot?.78:.68,1));const O=ot?new z0(v(J,.26,.55),v(J,.012,.04),v(J,.17,.38)):le(J,1).multiplyScalar(v(J,.44,1));I0(m,Y.x,Y.y,Y.z,J()*6,J()*6,J()*6,v(J,.021,ot?.043:.05),O)}},c0=[],C0=[];for(const T of s.climbers){const D=T.q[0]-T.p[0],$=T.q[1]-T.p[1],H=Math.hypot(D,$);if(H<1)continue;const V=D/H,J=$/H,[N,B]=qs(...T.p),U=N>29&&N<29.6&&B<-1.7&&B>-2.1,Y=T.p[0]===-184.28&&T.p[1]===9.32&&T.q[0]===-187.71&&T.q[1]===11.38;if(T.shadeHost){const Tt=Yo.climbers.find(W0=>W0.id==="np-bougainvillea-3"),[jt,Gt]=Tt.at,Pt=(W0,R0,A0)=>new lt(jt+V*W0+T.n[0]*A0,R0,Gt+J*W0+T.n[1]*A0),Rt=(W0,R0,A0)=>E(W0.x,W0.y,W0.z,R0.x,R0.y,R0.z,A0,.8*A0),r0=Kt(42205),Xt=Kt(42204);let k0=Pt(0,e1-.05,.08);const Q0=Pt(-.04,1.04,.41);Rt(k0,Q0,.039),k0=Q0;const g0=Tt.from,D0=19;for(let W0=0;W0<=D0;W0++){const R0=W0/D0,A0=g0+R0*(Tt.height-g0-.19),X0=Pt(.102*Math.sin(9*R0),A0,.425+.028*Math.sin(19*R0));Rt(k0,X0,.037-.027*R0),k0=X0;for(const we of[-1,1]){const te=ie.smoothstep(A0,3.69,4.15),J0=we<0?.52:.58,N0=ie.lerp(J0,Tt.spread*.5-.11,te),ae=v(r0,-.12,.18),$0=Pt(we*v(r0,.04,N0*.57),A0+ae,.49);Rt(X0,$0,.012);const ve=A0>3.7?.63:.23;for(let xe=0;xe<7;xe++){const ne=Math.min(.14+te*.15,Tt.height-A0-.03),be=Pt(we*v(r0,.02,N0),A0+v(r0,-.21,ne),v(r0,.49,.8));Rt($0,be,.005);const ke=r0()<ve;for(let Ce=0;Ce<Math.ceil(14*P);Ce++){const Fe=Ce%4===0?X0.clone().lerp($0,Xt()):$0.clone().lerp(be,Xt());I0(h,Fe.x,Fe.y,Fe.z,Xt()*6,Ce*2.4,Xt()*6,v(Xt,.082,.152),le(Xt,1)),ke&&Ce%2===0&&(Fe.lerp(be,v(Xt,.72,.97)),I0(m,Fe.x,Fe.y,Fe.z,Xt()*6,Ce*2.4,Xt()*6,v(Xt,.041,.069),us(Xt)))}}}}}const st=T.p[0]===-165.46&&T.p[1]===31.77||T.p[0]===-169.17&&T.p[1]===34.08||T.p[0]===-173.11&&T.p[1]===35.51,at=T.shadeHost||Y||st||N>8&&N<26.1&&Math.abs(B)<2.3||U?a0():void 0,[K,X]=O0(T0,...T.p),ot=Math.hypot(K+3.384,X-2.459)<.05&&Math.abs(H-17.1)<.05&&Math.abs(T.top-1.95)<.01,[O,tt]=O0(Ao,...T.p),nt=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,[ht,ut]=O0(ge,...T.p),dt=Math.abs(ht+8.048)<.01&&Math.abs(ut+1.904)<.01&&Math.abs(H-6)<.01,[bt,pt]=O0(ee,...T.p),vt=Math.abs(bt+15.2)<.06&&Math.abs(H-4.664)<.02,xt=(vt||Math.abs(bt+10.57)<.05&&Math.abs(H-4.5)<.01)&&pt>1.8&&pt<2.3&&T.base===void 0,kt=Math.max(1,Math.floor(H/3.2));for(let Tt=0;Tt<kt;Tt++){const jt=a()>.8&&T.base===void 0;if(jt&&!dt&&!xt)continue;const Pt=jt?xt?vt?2.649977:2.82019:3.48:(Tt+.5)*(H/kt)+(T.base===void 0?v(a,-.6,.6):0),Rt=jt?0:T.base===void 0?v(a,1.4,2.6):H,r0=T.p[0]+V*(T.stemAt??Pt)+T.n[0]*.12,Xt=T.p[1]+J*(T.stemAt??Pt)+T.n[1]*.12;if(n(r0,Xt,.05))continue;const k0=ot&&Tt===0?a0():void 0,Q0=T.top===2.42&&T.base===1.65&&Math.abs(O0(_0,...T.p)[0]-.16)<.001,g0=h.mats.length,D0=m.mats.length,W0=Q0?No([M,h.mats,h.cols,m.mats,m.cols]):void 0,R0=xt?No([M,h.mats,h.cols,m.mats,m.cols]):void 0,A0=0;E(r0-T.n[0]*.06,A0,Xt-T.n[1]*.06,r0-T.n[0]*.04,T.top*.7,Xt-T.n[1]*.04,.045,.028);const X0=dt?No([M,h.mats,h.cols,m.mats,m.cols]):void 0;for(let te=0;!jt&&te<2;te++){const J0=v(a,-.5,.5);a(),E(r0-T.n[0]*.04,T.top*.45,Xt-T.n[1]*.04,r0+V*J0-T.n[0]*.03,T.top-v(a,.3,.6),Xt+J*J0-T.n[1]*.03,.018,.01)}const we=Math.round(Rt*62*P);for(let te=0;te<we;te++){const J0=v(a,-.5,.5)*Rt,N0=Math.pow(a(),.7),ae=T.top+.2-N0*(T.base===void 0?Math.min(2.4,T.top*.85):T.top-T.base)*(.55+.45*Math.cos(J0*1.4));if(ae<.25)continue;const $0=.08+v(a,0,.3)*(1-N0*.6)+(ae>T.top-.25?v(a,-.35,.05):0),ve=v(a,.14,.26),xe=a(),ne=Math.round(v(a,14,26)),be=us(a);xe<.25&&be.setRGB(v(a,.42,.55),v(a,.01,.03),v(a,.08,.14));for(let ke=0;ke<ne+14;ke++){const Ce=v(a,-1,1)*ve,Fe=v(a,-1,.6)*ve,to=v(a,-.4,1)*ve,_o=T.p[0]+V*(Pt+J0+Ce)+T.n[0]*($0+to),Po=ae+Fe,$o=T.p[1]+J*(Pt+J0+Ce)+T.n[1]*($0+to);if(Po<.15||n(_o,$o,-.05)&&Po<2)continue;const ns=nt&&O0(Ao,_o,$o)[0]<1.99?No([h.mats,h.cols,m.mats,m.cols]):void 0;if(ke<ne){const Hn=be.clone().multiplyScalar(v(a,.8,1.15));I0(m,_o,Po,$o,a()*6,a()*6,a()*6,v(a,.045,.07),Hn)}else I0(h,_o,Po,$o,a()*6,a()*6,a()*6,v(a,.08,.12),le(a,1));ns==null||ns()}}if(R0){const te=jt?vt?910:1036:h.mats.length-g0,J0=jt?vt?1329:1464:m.mats.length-D0;R0();const N0=Kt(vt?24612455:24552800),ae=(ke,Ce,Fe)=>new lt(T.p[0]+V*ke+T.n[0]*Fe,Ce,T.p[1]+J*ke+T.n[1]*Fe),$0=(ke,Ce,Fe)=>E(ke.x,ke.y,ke.z,Ce.x,Ce.y,Ce.z,Fe,.56*Fe),ve=ae(Pt,-.01,.103),xe=ae(Pt,.91,.142);$0(ve,xe,.033);const ne=[];for(const[ke,Ce]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const Fe=Ce+(vt?.93+.42*ke:0),to=ae(Pt+ke*.38,Fe*.79,.175);$0(xe,to,.014);const _o=ae(Pt+ke,Fe,v(N0,.19,.27));$0(to,_o,.009);for(let Po=0;Po<12;Po++){const $o=to.clone().lerp(_o,.08+Po/12),ns=$o.clone().addScaledVector(new lt(V,0,J),v(N0,-.18,.18)).addScaledVector(new lt(T.n[0],0,T.n[1]),v(N0,.015,.16));ns.y+=v(N0,-.205,.12),$0($o,ns,.0035),ne.push([$o,ns])}}const be=()=>{const ke=new lt;for(let Ce=0;Ce<te+J0;Ce++){const Fe=Ce>=te,[to,_o]=ne[Ce%ne.length];ke.lerpVectors(to,_o,v(N0,Fe?.71:.06,1));const Po=Fe?us(N0).multiplyScalar(v(N0,.36,.83)):le(N0,1).multiplyScalar(v(N0,.66,1.04));Fe&&(Po.g*=.6),I0(Fe?m:h,ke.x,ke.y,ke.z,N0()*6.28,N0()*6.28,N0()*6.28,Fe?v(N0,.022,.044):v(N0,.082,.124),Po)}};jt?c0.push(be):be()}if(W0){const te=h.mats.length-g0,J0=m.mats.length-D0;W0(),M0(Math.sign(O0(_0,...T.p)[1]),te,J0)}if(X0){X0();const te=Kt(24642265),J0=Kt(25392196),N0=(ne,be,ke)=>new lt(r0+V*ne+T.n[0]*(ke-.12),be,Xt+J*ne+T.n[1]*(ke-.12)),ae=(ne,be,ke,Ce)=>E(ne.x,ne.y,ne.z,be.x,be.y,be.z,ke,Ce),$0=N0(0,T.top*.7,.08),ve=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],xe=new lt;for(const ne of ve){let be=$0;for(const[ke,[Ce,Fe]]of ne.entries()){const to=N0(Ce,Fe,v(te,.16,.24));ae(be,to,.015-.002*ke,.013-.002*ke);const _o=ke===0?4:7;for(let Po=0;Po<_o;Po++){const $o=be.clone().lerp(to,(Po+.5)/_o),ns=N0(Ce+v(te,-.165,.173),Fe+v(te,-.155,.128),v(te,.25,.46));ae($o,ns,.004,.0017);const Hn=te()<(Fe>1.66?.42:.14),Y1=Math.round(28*P);for(let Yn=0;Yn<Y1;Yn++){xe.lerpVectors($o,ns,Math.sqrt((Yn+J0())/Y1));const Gl=le(J0,J0()<.37?2:1).multiplyScalar(v(J0,.72,1.48));I0(h,xe.x,xe.y,xe.z,v(J0,.38,2.62),Yn*2.4,J0()*6.28,v(J0,.058,.11),Gl)}if(Hn)for(let Yn=0;Yn<Math.round(8*P);Yn++)xe.lerpVectors($o,ns,v(J0,.72,1)),I0(m,xe.x,xe.y,xe.z,J0()*6,J0()*6,J0()*6,v(J0,.028,.054),new z0(v(J0,.65,.94),v(J0,.045,.137),.027))}be=to}}}if(!jt){for(const te of[1.2,2,2.8]){if(dt||R0||T.base!==void 0||te>T.top-.15||te<A0+.3)continue;const J0=T.p[0]+V*Pt+T.n[0]*.035,N0=T.p[1]+J*Pt+T.n[1]*.035;S.obox(J0,N0,V,J,Rt+.4,.008,te-.004,te+.004)}k0==null||k0(),_.push({x:r0,z:Xt,kind:"cicada"})}}if(ot){const Tt=Kt(2203),jt=Kt(22033),Gt=Math.atan2(T.n[0],T.n[1]),Pt=(Rt,r0,Xt,k0=!1)=>{const Q0=It(Rt.map(([D0,W0],R0)=>{const[A0,X0]=O0(T0,T.p[0]+V*D0+T.n[0]*.094,T.p[1]+J*D0+T.n[1]*.094);return[A0,X0,W0,r0*.79**R0]})),g0=Rt[0][0]>2.5;for(let D0=Xt;D0<Rt.length;D0++)for(let W0=0;W0<4;W0++){const R0=Q0.getPoint((D0-1+(W0+.85)/4)/(Rt.length-1)),A0=(W0%2?-1:1)*v(jt,.041,.133),X0=v(jt,.014,.06),we=R0.clone().add(new lt(V*A0+T.n[0]*X0,v(jt,-.17,.08),J*A0+T.n[1]*X0));E(R0.x,R0.y,R0.z,we.x,we.y,we.z,.005,.0018,k);for(let te=0;te<Math.round(17*P);te++){const{x:J0,y:N0,z:ae}=R0.clone().lerp(we,Tt());k0&&te%5===0&&I0(m,J0,N0,ae,Tt()*6,Tt()*6,Tt()*6,.051,us(Tt));const $0=te%3?2.68:.42;I0(h,J0,N0,ae,$0+v(Tt,-.24,.24),Gt+v(Tt,-.42,.42),v(Tt,-1.18,1.18),v(Tt,.094,g0?.188:.158),le(Tt,1).multiplyScalar(v(Tt,.21,g0?.57:.76)))}}};Pt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Pt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Pt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Pt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Pt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Pt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Pt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Pt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Pt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Pt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Pt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Pt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(at==null||at(),Y)for(const Tt of[1,-1]){const jt=Tt<0,Gt=jt?"np-bougainvillea-1":"np-bougainvillea-2",Pt=Yo.climbers.find(R0=>R0.id===Gt),[Rt,r0]=Pt.at,Xt=Kt(vn(Gt)),k0=Kt(vn(Gt+"-leaves")),Q0=(R0,A0,X0)=>new lt(Rt+V*Tt*R0+T.n[0]*X0,A0,r0+J*Tt*R0+T.n[1]*X0),g0=(R0,A0,X0)=>E(R0.x,R0.y,R0.z,A0.x,A0.y,A0.z,X0,.78*X0);let D0=Q0(0,Ho-.04,.108);const W0=22;for(let R0=0;R0<W0;R0++){const A0=.58+(Pt.height-.72)*R0/(W0-1);if(A0<Ho+.32)continue;const X0=A0>2.67&&A0<3.98,we=X0?(jt?.024:-.114)+.018*Math.sin(R0*1.44):.095+.05*Math.sin(R0*.81),te=Q0(we,A0,.12+.02*Math.cos(R0));if(g0(D0,te,.038-.025*R0/W0),D0=te,X0){C0.push({joint:te,side:Tt,node:Q0});continue}const J0=A0>3.98,N0=J0?jt?.98:.85:.52,ae=Q0(v(Xt,.08,N0*.67),A0+.05,J0?.35:.28);g0(te,ae,.011);const $0=A0>(jt?3.9:3.1)||A0>1.7&&Xt()<.19;for(let ve=0;ve<(J0?28:14);ve++){const xe=Q0(v(Xt,.03,N0),A0+v(Xt,-.17,J0?.23:.14),J0?v(Xt,.46,.82):v(Xt,.32,.67));g0(ae,xe,.004);for(let ne=0;ne<Math.ceil(10*P);ne++){const be=ae.clone().lerp(xe,k0());if(I0(h,be.x,be.y,be.z,k0()*6,k0()*6,k0()*6,v(k0,.075,.124),le(k0,1)),$0&&ne%2===0){const ke=ae.clone().lerp(xe,v(k0,.72,1));I0(m,ke.x,ke.y,ke.z,k0()*6,k0()*6,k0()*6,v(k0,.044,.061),us(k0))}}}}}}const K0=(T,D,$,H,V,J=!1)=>{const N=T===-168.46&&D===11.7&&!zc(T,D);if(!N&&n(T,D,.3))return;const B=Kt(Math.round(T*1009+D*1709)),U=Kt(Math.round(D*1777+T*379)),Y=new lt(T+v(B,-.14,.14),$*.49,D+v(B,-.14,.14));J&&(Y.y=2.69);const st=T===-193.2&&D===20.6?Ho-.04:J||N?-.02:0;E(T,st,D,Y.x,Y.y,Y.z,.16,.11);const at=V?6:5;for(let K=0;K<=at;K++){const X=K*2*Math.PI/at+v(B,-.25,.25),ot=K===at?0:H*v(B,.36,.52),O=new lt(T+Math.cos(X)*ot,$*(K===at?.87:v(B,.65,.78)),D+Math.sin(X)*ot);if(J&&K<at){const[,tt]=O0(ge,O.x,O.z),nt=ie.smoothstep(tt,-2.12,-1.34);O.y+=nt*(.285+.033*Math.sin(3.7*X)),O.x-=.11*nt*ge.cx,O.z-=.11*nt*ge.cz}E(Y.x,Y.y,Y.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const nt=X+tt*2.4,ht=H*v(B,.11,.27),ut=O.clone().add(new lt(ht*Math.cos(nt),H*v(B,-.025,.21),ht*Math.sin(nt)));E(O.x,O.y,O.z,ut.x,ut.y,ut.z,.034,.012);const dt=H*v(B,.14,.21),bt=J&&K<at?.68+.055*Math.sin(nt*3.7):.82;R(ut.x,ut.y,ut.z,dt*bt,.84);for(let pt=0;pt<18;pt++){const vt=pt*2.4+nt,xt=(pt+.5)/9-1,kt=Math.sqrt(1-xt*xt),Tt=new lt(Math.cos(vt)*kt,xt*.84,Math.sin(vt)*kt).multiplyScalar(dt);J&&K<at&&(Tt.multiplyScalar(.93+.1*Math.cos(7*vt)),Tt.y+=dt*.09);const jt=ut.clone().addScaledVector(Tt,.53),Gt=ut.clone().add(Tt);E(ut.x,ut.y,ut.z,Gt.x,Gt.y,Gt.z,.011,.004);for(let Pt=0;Pt<Math.ceil(6+6*P);Pt++){const Rt=Gt.clone().lerp(jt,U()*.42);I0(h,Rt.x,Rt.y,Rt.z,v(U,.55,2.25),Math.PI/2-vt+v(U,-1.35,1.35),v(U,-.75,.75),v(U,.1,.18),le(U,tt%3===0?2:0))}}}}return q.push({x:T,z:D,r:.3}),_.push({x:T,z:D,kind:"cicada"}),Y},pe=(T,D,$)=>{const H=T+v(a,-.4,.4),V=D+v(a,-.4,.4);E(T,0,D,H,$,V,.26,.2,A),E(H,$-.6,V,H,$+.15,V,.3,.34,A);const J=26;for(let N=0;N<J;N++){const B=N%3===0,U=B?v(a,.35,.75):v(a,-.45,.1),Y=N*2.399+a()*.25;I0(r,H,$+(B?.12:0),V,U,Y,v(a,-.15,.15),(B?.75:1)*v(a,.9,1.15),le(a,2))}q.push({x:T,z:D,r:.35})},Se=(T,D,$)=>{E(T,0,D,T,$*.3,D,.12,.1);const H=new Bo(.06,.5,$-.7,10,6),V=H.getAttribute("position");for(let N=0;N<V.count;N++){const B=V.getY(N)/($-.7)+.5,U=Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(V.getZ(N),V.getX(N)),st=U*(.9+.15*Math.sin(Y*5+B*9));V.setXYZ(N,Math.cos(Y)*st,V.getY(N),Math.sin(Y)*st)}H.computeVertexNormals(),H.translate(T,.7+($-.7)/2,D),i.push(H);const J=Math.round(1700*P);for(let N=0;N<J;N++){const B=a(),U=.6+B*($-.6),Y=.55*Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,st=a()*Math.PI*2;I0(u,T+Math.cos(st)*Y,U,D+Math.sin(st)*Y,v(a,-1.2,0),st+Math.PI/2,v(a,-.5,.5),v(a,.13,.18),le(a,1))}},[V0,Ht]=ft(T0,-2.93,-.24);if(!n(V0,Ht,.3)){const T=Kt(22031),D=Y=>{const st=It(Y),at=k[k.length-1],{radialSegments:K,tubularSegments:X}=at.parameters,ot=at.getAttribute("position"),O=ot.count-K-1,tt=new Ro,nt=[];for(let ht=1;ht<K-1;ht++)nt.push(0,ht+1,ht);return tt.setFromPoints(Array.from({length:K},(ht,ut)=>new lt().fromBufferAttribute(ot,O+ut))),tt.setIndex(nt),tt.computeVertexNormals(),k.push(tt),{limb:st,steps:X,tube:at}},{tube:$}=D([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),H=$.getAttribute("position"),V=$.getAttribute("normal"),J=$.getAttribute("uv");for(let Y=0;Y<H.count;Y++){const st=H.getY(Y),at=V.getX(Y),K=V.getZ(Y),X=at*T0.cx+K*T0.cz,ot=at*T0.ax+K*T0.az;if(J.setXY(Y,-2+.112*ot,.112*X),st<=.01||st>=1.95)continue;const O=(ht,ut)=>1-ie.smoothstep(Math.abs(st-ht),0,ut),tt=.025*O(.68,.66)-.017*O(1.42,.49),nt=.021*O(.11,.21)+.009*O(.79,.17)+(.009+.021*Math.max(0,ot+.35*X))*O(1.26,.24)+.012*O(1.8,.15);H.setXYZ(Y,H.getX(Y)+at*nt+T0.cx*tt,st,H.getZ(Y)+K*nt+T0.cz*tt)}D([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),D([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),D([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),D([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const N=Kt(22034),B=new lt,U=(Y,st,at)=>{const{limb:K,steps:X}=D([Y,st,at]),ot=[];for(let tt=0;tt<11;tt++){const nt=K.getPointAt(1-Math.floor((10-tt)/2)/X),ht=tt*2.4+T(),ut=v(T,.083,.235),dt=nt.clone().add(new lt(ut*Math.sin(ht),v(T,-.08,.2),ut*Math.cos(ht)));E(nt.x,nt.y,nt.z,dt.x,dt.y,dt.z,.009,.003,k),ot.push([nt,dt])}const O=Math.round(162*P)+Math.round(59*P);for(let tt=0;tt<O;tt++){const[nt,ht]=ot[tt%ot.length];B.lerpVectors(nt,ht,v(N,.56,1));const ut=Math.atan2(ht.x-nt.x,ht.z-nt.z)+2.4*Math.floor(tt/ot.length),dt=ie.smoothstep(B.y,2.58,3.32),bt=le(N,1).multiplyScalar(v(N,.24,.55)+.19*dt);bt.r*=1.1,bt.b*=1.94,I0(h,B.x,B.y,B.z,v(N,.9,2.67),ut,v(N,-.72,.72),v(N,.13,.222),bt)}};U([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),U([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),U([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),U([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),U([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),U([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),U([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),U([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),U([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),U([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}K0(-149.3,37,4.6,2.6,!0),K0(-147.2,42.8,4.2,2.4,!0),K0(-168.46,11.7,6,3.4,!1),K0(-163,15.9,5.2,3,!1);{const $=25*Math.PI/180,H=(N,B,U)=>new lt(-175.35+N*Math.cos($)+U*Math.sin($),e1+B,7-N*Math.sin($)+U*Math.cos($)),V=(N,B=!1)=>{const U=N.map(([bt,pt,vt])=>H(bt,pt,vt)),Y=U.length-1,st=24,at=[],K=[],X=new lt,ot=new lt(0,1,0),O=(bt,pt,vt,xt,kt=!1)=>{const Tt=new lt(1,0,0).cross(pt).normalize(),jt=pt.clone().cross(Tt),Gt=at.length;for(let Pt=0;Pt<st;Pt++){const Rt=2*Math.PI*Pt/st,r0=Rt+.24*xt+.09*Math.sin(3*xt);X.copy(jt).multiplyScalar(Math.cos(Rt)).addScaledVector(Tt,Math.sin(Rt));const Xt=Math.pow(.5+.5*Math.cos(7*r0+Math.sin(3*Rt)),4),k0=Math.hypot(2.65*Math.sin(.5*(Rt-1.25-.42*Math.sin(xt))),4.3*(xt-Y*.62)),Q0=.16*(1-ie.smoothstep(k0,.05,.59)),g0=.037*Math.sin(3*r0)+.023*Math.sin(5*r0+.8),D0=kt?vt:vt*(.935+g0-.128*Xt-Q0);if(at.push(bt.clone().addScaledVector(X,D0)),!Gt)continue;const W0=Gt+Pt,R0=Gt+(Pt+1)%st;K.push(W0-st,W0,R0,W0-st,R0,R0-st)}};for(let bt=0;bt<=Y*6;bt++){const pt=bt/6,vt=Math.min(Y-1,Math.floor(pt)),xt=U[vt].clone().lerp(U[vt+1],pt-vt),kt=U[vt+1].clone().sub(U[vt]).normalize();bt===Y*6?kt.copy(ot):vt>0&&bt%6===0&&kt.add(U[vt].clone().sub(U[vt-1]).normalize()).normalize();const Tt=ie.lerp(N[vt][3],N[vt+1][3],pt-vt);O(xt,kt,Tt,pt)}const tt=U[Y],nt=N[Y][3],ht=(bt,pt)=>O(tt.clone().addScaledVector(ot,bt*nt),ot,pt*nt,Y+bt,!0);B?(ht(.45,.835),ht(.86,.49)):(ht(.38,.9),ht(.7,.71),ht(.77,.59),ht(.69,.49));const ut=new Ro().setFromPoints(at);ut.setIndex(K),ut.computeVertexNormals(),M.push(ut);const dt=(bt,pt)=>{const vt=new Ro().setFromPoints(bt),xt=[];for(let kt=1;kt<st-1;kt++)xt.push(0,pt?kt:kt+1,pt?kt+1:kt);return vt.setIndex(xt),vt.computeVertexNormals(),vt};M.push(dt(at.slice(0,st),!0)),(B?M:Ct).push(dt(at.slice(-st),!1))};V([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),V([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),V([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),V([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),V([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const J=Kt(122205);for(const[N,B,U,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const st=H(N,B,U);for(let at=0;at<16;at++){const K=at*2.4;I0(h,st.x+Y*.68*Math.cos(K),st.y+Y*.68,st.z+Y*.68*Math.sin(K),v(J,.2,1.4),K,0,v(J,.07,.14),le(J,2))}}q.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}const o0=K0(-158.37,62.56,4,2.2,!0,!0);K0(-139,47,5,3,!1),K0(-166.5,79.7,4.2,2.4,!0);const x0=a0();pe(-188.4,75.6,9),x0();for(const[T,D,$]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])pe(T,D,$);const ue=a0();pe(-190,12,10),Se(-187.5,22,9),Se(-187,18,8.5),ue(),K0(-193.2,20.6,5.7,3.6,!1);for(const[T,D,$]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Se(T,D,$);const Z0=(T,D,$)=>{for(let V=0;V<34;V++){const J=V/34,N=.15+J*1.15,B=new z0(v(a,.1,.14),v(a,.2,.25),v(a,.15,.19));I0(d,T,.04,D,-N,V*2.399+a()*.2,0,$*(1.05-J*.45)*v(a,.9,1.1),B)}q.push({x:T,z:D,r:.35*$+.2})},oe=new Ro;{const T=[],D=[],$=[],H=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],V=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const J of[-1,1]){let N=-1;for(let B=0;B<H.length;B++){const U=H[B],Y=J<0?B===4||B===8:B===6||B===9;for(const st of Y?[-1,1]:[0]){const at=T.length/3;for(const K of[0,.48,1]){const X=J*K,ot=X*V[B],O=U*(1-U),tt=U+O*K*.18+st*K*K*.014,nt=.39*U*U*U+O*(.23*K*K+.07*X*Math.sin(19*U))+.014*st*K*K+.007*(1-K)*U;T.push(ot,tt,nt),D.push(2.5+.5*X,U)}if(N>=0&&st!==1)for(let K=0;K<2;K++){const X=N+K,ot=at+K;J>0?$.push(X,X+1,ot,ot,X+1,ot+1):$.push(X,ot,X+1,ot,ot+1,X+1)}N=at}}}oe.setAttribute("position",new Ke(T,3)),oe.setAttribute("uv",new Ke(D,2)),oe.setIndex($),oe.computeVertexNormals(),oe.computeBoundingSphere(),oe.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const re=new yo(oe,t.leaves),Ae=(T,D,$=1,H=!1)=>{for(let V=0;V<12;V++){const J=a()*6.3,N=v(a,.1,.6);if(H){const B=v(a,-.3,.3),U=v(a,.5,.75)*$,Y=le(a,0),st=V/11,at=.29*N+.42*st,K=(.73-.45*st+.19*B)*$*(T===-178.87?1:.77),X=Math.sin(at)*K,ot=T+Math.sin(J)*X,O=Math.cos(at)*K,tt=D+Math.cos(J)*X;if(E(T,0,D,ot,O,tt,.012*$,.005*$),I0(d,T,.01,D,at+.11,J,0,K*.75,Y.clone().lerp(new z0(.18,.13,.045),st).multiplyScalar(.68)),V===7||V===10)continue;Ps.set(at+.65*st*st,J+1.5*B,B,"YXZ"),Lo.set(.49+.16*st,.69-.33*st,.19+.58*st).multiplyScalar(U);const nt=new z0(.37,.43,.23).lerp(new z0(.51,.45,.16),st);re.add(zo.compose(as.set(ot,O,tt),Cs.setFromEuler(Ps),Lo),Y.lerp(nt,.81).multiplyScalar(.87+B));continue}E(T,0,D,T+Math.sin(J)*Math.sin(N)*.5*$,Math.cos(N)*.5*$,D+Math.cos(J)*Math.sin(N)*.5*$,.012*$,.01*$),I0(d,T+Math.sin(J)*Math.sin(N)*.5*$,Math.cos(N)*.5*$,D+Math.cos(J)*Math.sin(N)*.5*$,-N-.2,J,v(a,-.3,.3),v(a,.5,.75)*$,le(a,0))}for(let V=0;V<4;V++){const J=T+v(a,-.25,.25),N=v(a,.85,1.1)*$,B=D+v(a,-.25,.25);E(T,0,D,J,N,B,.009*$,.005*$),I0(p,J,N,B,0,a()*6,1.4,.06,new z0(.8,.28,.03))}q.push({x:T,z:D,r:.4})},Ge=a0();pe(-169.9,11.6,5.4),Ge();const qe=a0();pe(-169.7,28.4,4.3),qe(),Ae(-178.87,26.5,2.4,!0),Ae(-178.15,26.19,2.1,!0);const ye=a0();Ae(-172.2,28.4),ye(),Z0(-178,28.1,.75);const Ze=a0();Z0(-183.1,12.5,.9),Ze(),Z0(-169.4,12.2,.7);const Le=(T,D,$,H,V,J,N=0,B=0)=>{const U=Math.hypot($-T,H-D),Y=($-T)/U,st=(H-D)/U,at=new Zo(U-N,V-.08,J-.1);if(B>0){const X=at.getAttribute("position");for(let ot=0;ot<X.count;ot++)X.getX(ot)<0&&X.setX(ot,X.getX(ot)+B)}at.rotateY(-Math.atan2(st,Y)),at.translate((T+$-N*Y)/2,(V-.08)/2,(D+H-N*st)/2),i.push(at);const K=Math.round(U*J*260*P);for(let X=0;X<K;X++){const ot=v(a,0,U-N),O=a();let tt=v(a,-.5,.5)*J,nt=v(a,.05,V);O<.4?nt=V+v(a,-.04,.02):tt=(O<.7?-.5:.5)*J+v(a,-.03,.03);const ht=ot<B?No([u.mats,u.cols]):void 0;I0(u,T+Y*ot-st*tt,nt,D+st*ot+Y*tt,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.07*v(a,.8,1.2),le(a,1)),ht==null||ht()}for(let X=.3;X<U-N;X+=.6)q.push({x:T+Y*X,z:D+st*X,r:J*.5+.05})};for(const[T,D,$]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const H=T<=.2?a0(!0):void 0,V=T===3.1?4.75-T:0;Le(...ft(ge,T,1.23),...ft(ge,D,1.23),$,.59,0,V);for(let J=T+.28;J<D;J+=.47){const[N,B]=ft(ge,J,1.11),U=J<T+V?a0(!0):void 0;W(N,$-.1,B,.24,95,0,h,.072,{col:()=>new z0(.36,.45,.84),frac:.24,sc:p,size:.043}),U==null||U()}H==null||H()}{const T=Kt(22862540),D=new Zo(2,2,2,27,9,6).toNonIndexed(),$=D.getAttribute("position");for(let dt=0;dt<$.count;dt++){const bt=$.getX(dt),pt=$.getY(dt),vt=$.getZ(dt),xt=ie.smoothstep(pt,.35,1),kt=1-ie.smoothstep(bt,-1,-.74),Tt=1.63+1.49*bt+kt*(.093*vt*vt+.06*xt),jt=ie.smoothstep(Tt,2.02,3.1),Gt=1.29-.15*kt+.044*Math.sin(Tt*5+vt)+.024*Math.cos(13*Tt-vt)-.047*vt*vt,Pt=ie.lerp(Gt,1.46,jt),Rt=pt===-1?-.01:.24+(Pt-.24)*(.5+.5*pt),r0=ie.clamp(.235+.2*Tt,.425,.835),Xt=1-ie.smoothstep(Rt-r0,.03,.35),k0=1.284+vt*(.235-.042*xt-.046*kt)+.013*Math.sin(9*Tt+pt),Q0=ie.lerp(k0,1.23+.245*vt,jt),g0=ie.lerp(Q0,.984+.009*Math.sin(13*Tt),Xt*Math.max(0,-vt)),[D0,W0]=ft(ge,Tt,g0);$.setXYZ(dt,D0,Rt,W0)}D.computeVertexNormals(),i.push(D);const H=new lt,V=new lt,J=new lt,N=new lt,B=new lt,U=new lt,Y=new lt,st=new go,at=new lt,K=new lt,X=Kt(25402286),ot=Kt(22862541),O=new Ss(H,V,J);for(let dt=0;dt<$.count;dt+=3){H.fromBufferAttribute($,dt),V.fromBufferAttribute($,dt+1),J.fromBufferAttribute($,dt+2),O.getNormal(N);const bt=-N.x*ge.cx-N.z*ge.cz,pt=-N.x*ge.ax-N.z*ge.az,vt=Math.max(.08,bt,pt*1.52,N.y*.55),xt=Math.floor(685*Math.sqrt(P)*O.getArea()*vt+T());for(let kt=0;kt<xt;kt++){Y.lerpVectors(H,V,T()).lerp(J,1-Math.sqrt(T()));const[Tt,jt]=O0(ge,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*Tt)))continue;U.set(0,1,0),Math.abs(N.y)>.94&&U.set(1,0,0),U.cross(N).normalize().applyAxisAngle(N,X()*Math.PI);const Gt=ie.smoothstep(Y.y,.58,1.37),Pt=ie.smoothstep(Tt,2.16,3.1),Rt=ie.smoothstep(Tt,.31,2.95)*(.36+.64*Gt),r0=le(X,X()<.26+.55*Rt?2:1).multiplyScalar((v(X,.86,1.51)+.28*Gt)*(1+.19*Rt));r0.r*=1+.28*Gt+.21*Rt,r0.b*=1-.14*Gt-.17*Rt;for(const Xt of[-1,1]){B.copy(U).multiplyScalar(Xt).addScaledVector(N,v(X,.27,.83)),B.y+=v(X,-.21,.16)+.25*Gt,B.normalize(),at.crossVectors(B,N).normalize().applyAxisAngle(B,v(X,-.62,.62)),st.makeBasis(at,B,K.crossVectors(at,B));const k0=.89*(jt-.921);st.scale(K.setScalar(Math.min(k0,v(X,.049-.01*Pt,.09-.025*Pt)))).setPosition(Y),u.add(st,r0.clone().multiplyScalar(v(X,.79,1.18)))}if(Y.y>1.01&&jt<1.26&&ot()<.031){const Xt=new z0(.35,.48,.91).multiplyScalar(v(ot,.81,1.13));for(let k0=0;k0<4;k0++)I0(p,Y.x,Y.y,Y.z,ot()*6,k0*2.4,ot()*6,v(ot,.024,.043),Xt)}}}const tt=new Zo(2,2,2,20,9,5).toNonIndexed(),nt=tt.getAttribute("position");for(let dt=0;dt<nt.count;dt++){const bt=nt.getX(dt),pt=nt.getY(dt),vt=nt.getZ(dt),xt=4.033+.941*bt,kt=ie.smoothstep(xt,3.1,3.44),Tt=ie.smoothstep(xt,3.77,4.38),jt=Tt*Math.sin(Math.PI*ie.clamp((xt-3.77)/1.31,0,1)),Gt=vt*vt*ie.smoothstep(pt,.48,1),Rt=.588+(1.46+kt*(.029+.019*Math.sin(xt*9+vt)-.043*Gt)+jt*(.21-.109*Gt+.016*Math.cos(21*xt))-.588)*(.5+.5*pt),r0=ie.smoothstep(Rt,.845,1.22),k0=1.23+(.245+kt*(.009*Math.sin(xt*11+pt)-.046*Gt)+jt*(.02-.08*pt*pt))*vt+kt*(.042-.018*Tt)*(1-r0),[Q0,g0]=ft(ge,xt,k0);nt.setXYZ(dt,Q0,Rt,g0)}tt.computeVertexNormals(),i.push(tt);const ht=Kt(22862544),ut=Kt(22862555);for(let dt=0;dt<nt.count;dt+=3){O.setFromAttributeAndIndices(nt,dt,dt+1,dt+2),O.getNormal(N);const bt=-N.x*ge.cx-N.z*ge.cz,pt=Math.max(0,bt,N.y*.36),vt=Math.floor(1990*Math.sqrt(P)*O.getArea()*pt+ht());for(let xt=0;xt<vt;xt++){Y.lerpVectors(H,V,ht()).lerp(J,1-Math.sqrt(ht()));const[kt,Tt]=O0(ge,Y.x,Y.z);if(Y.y<.865)continue;const jt=ie.smoothstep(kt,3.82,4.49),Gt=v(ht,.042,.067)+jt*v(ht,.009,.032),Pt=Math.min(Gt,.88*(5.02-kt),.88*(Tt-.922));if(Pt<.029)continue;U.set(0,1,0),Math.abs(N.y)>.94&&U.set(1,0,0),U.cross(N).normalize().applyAxisAngle(N,ht()*6.28),B.copy(U).addScaledVector(N,v(ht,.36,1.12)),B.y+=v(ht,-.17,.56),B.normalize(),at.crossVectors(B,N).normalize().applyAxisAngle(B,v(ht,-.58,.58)),st.makeBasis(at,B,K.crossVectors(at,B)),st.scale(K.setScalar(Pt)).setPosition(Y);const Rt=ie.smoothstep(Y.y,.86,1.45),r0=ie.smoothstep(kt+.055*Math.sin(18*Y.y),4.13,4.97),Xt=le(ht,ht()<.81-.19*jt?2:0);Xt.r*=1.31+.19*Rt-.09*jt,Xt.b*=.78-.09*Rt+.12*jt,Xt.multiplyScalar((v(ht,.94,1.82)+Rt*.42)*(.8+.2*Rt)*(1-.35*r0)),u.add(st,Xt),bt>.55&&ut()<jt*(.13+.32*r0)*Rt&&(B.applyAxisAngle(N,v(ut,1.45,3.17)),at.crossVectors(B,N).normalize(),st.makeBasis(at,B,K.crossVectors(at,B)),st.scale(K.setScalar(Pt*v(ut,.72,.98))).setPosition(Y),u.add(st,Xt.multiplyScalar(v(ut,1.15,1.45))))}}}const Ve=Kt(31702363),Ye=[],De=new yo(new Ro,t.leaves),ze=new yo(De.geo,t.leaves),je=(T,D,$,H)=>{const V=Math.sin(17*T.x+11*T.y-6*T.z)*Math.cos(9*T.z+13*T.y),J=ie.smoothstep(.54*$-.46*V,.31,.91),N=H?new z0(.083,.117,.068):new z0(.068,.093,.045);return D?N.lerp(H?new z0(.222,.272,.108):new z0(.184,.213,.076),.49+.34*$+.15*V):(N.lerp(H?new z0(.135,.147,.071):new z0(.099,.102,.048),J),$<.17&&N.multiplyScalar(.66)),N.multiplyScalar(.61+.74*$+.15*V)},mo=T=>ie.smoothstep(Math.sin(13*T.x-8*T.z+9*T.y)*Math.cos(12*T.y+7*T.z)+.41*Math.cos(24*T.z-15*T.x-17*T.y)+.24*Math.sin(38*T.y+27*T.x),.24,1.06),ao=Kt(317016),Qe=Kt(316716),Vo=Kt(317018),ss=new yo(De.geo,t.leaves),o1=(T,D,$,H,V=1)=>{const J=(at,K,X,ot)=>{E(at.x,at.y,at.z,K.x,K.y,K.z,X,ot,k);const O=k[k.length-1].getAttribute("uv");for(let tt=0;tt<O.count;tt++)O.setX(tt,O.getX(tt)+2)},N=new lt(0,1,0).projectOnPlane(D).normalize().applyAxisAngle(D,v(H,-1.42,1.42)),B=T.clone().addScaledVector(N,V*v(H,.023,.057)).addScaledVector(D,V*v(H,.026,.043)),U=V*v(ao,.48,1.06),Y=T.clone().lerp(B,v(ao,.29,.73)).addScaledVector(D,V*v(ao,-.007,.012));J(T,Y,.0048*U,.0037*U),J(Y,B,.0037*U,.0029*U);const st=H()<.5?-1:1;for(const at of[st,-st]){const K=N.clone().applyAxisAngle(D,at*v(H,.25,1.2)),X=B.clone().addScaledVector(K,V*v(H,.022,.052)).addScaledVector(D,V*v(H,.001,.014)),ot=at===st?B:Y.clone().lerp(B,v(ao,0,1));J(ot,X,.00275*U,.0011*U);const O=K.applyAxisAngle(D,at*v(H,-.68,.92)).addScaledVector(D,v(H,.18,.66)).normalize(),tt=new lt().crossVectors(O,D).normalize().applyAxisAngle(O,v(H,-.61,.61)),nt=V*v(H,.032,.064);if(zo.makeBasis(tt,O,tt.clone().cross(O)).scale(Lo.set(nt*v(H,.78,1.19),nt,nt)).setPosition(X),ze.add(zo,je(X,H()<.31,H(),$)),ao()<.74){const ht=ot.clone().lerp(X,v(ao,.14,.74)),ut=O.clone().applyAxisAngle(D,at*v(ao,.92,2.46)),dt=ht.clone().addScaledVector(ut,V*v(ao,.004,.016));J(ht,dt,.00155*U,84e-5*U),tt.crossVectors(ut,D).normalize().applyAxisAngle(ut,v(ao,-1,1));const bt=V*v(ao,.026,.056);zo.makeBasis(tt,ut,tt.clone().cross(ut)).scale(Lo.set(bt*v(ao,.79,1.35),bt,bt)).setPosition(dt),ze.add(zo,je(dt,ao()<.23,ao(),$).multiplyScalar(.83))}}};{const T=De.geo,D=[0,0,0],$=[-.008,.361,.061],H=[.009,.696,.013],V=[.023,1,-.174],J=[D,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],V],N=[D,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],V],B=[],U=[],Y=[];for(const xt of[J,N]){const kt=B.length/3;for(const Gt of[...xt,$,H]){const Pt=Gt===D||Gt===$||Gt===H||Gt===V;B.push(...Gt),U.push(Pt?2.5:xt===J?2:3,Gt[1])}const Tt=kt+xt.length;for(const[Gt,Pt,Rt]of[[Tt,kt,kt+3],[Tt,kt+3,kt+7],[Tt,kt+7,Tt+1],[Tt+1,kt+7,kt+10]])xt===J?Ye.push(Gt,Rt,Pt):Ye.push(Gt,Pt,Rt);const jt=(Gt,Pt,Rt)=>{xt===J?Y.push(Gt,Rt,Pt):Y.push(Gt,Pt,Rt)};for(let Gt=kt;Gt<Tt-1;Gt++){const Pt=xt[Gt-kt][1]<.5;jt(Pt?Tt:Tt+1,Gt,Gt+1),Pt&&xt[Gt-kt+1][1]>=.5&&jt(Tt,Gt+1,Tt+1)}}T.setAttribute("position",new Ke(B,3)),T.setAttribute("uv",new Ke(U,2)),T.setIndex(Y),T.computeVertexNormals();const st=a0();Le(...ft(_0,-.3,-1.6),...ft(_0,-3.7,-1.6),.74,.68),st();const[at,K]=ft(_0,-.44,-1.79);q.push({x:at,z:K,r:.31});const X=u.mats.length;Le(...ft(_0,-.3,1.6),...ft(_0,-3.7,1.6),1.1,.68),(wi=i.pop())==null||wi.dispose();const ot=new Zo(2,2,2,32,7,8).toNonIndexed(),O=ot.getAttribute("position");for(let xt=0;xt<O.count;xt++){const kt=O.getX(xt),Tt=O.getY(xt),jt=O.getZ(xt),Gt=.5+.5*Tt,Pt=ie.smoothstep(kt,.76,1),r0=(.292+.08*ie.smoothstep(Gt,.03,.21)+.021*Math.sin(31*kt+7*jt-6*Tt)*Math.cos(15*Tt+9*jt))*(1-.19*Gt**7),Xt=(.375-.156*ie.smoothstep(Gt,.07,.27))*(1-kt)/2+1.8*(1+kt)+Pt*r0*Math.sqrt(Math.max(0,1-jt*jt)),k0=1.84-.047*Xt-.074*jt*jt+.042*Math.sin(5*Xt+jt)-.038*Pt,Q0=.572+.043*Math.cos(6*Xt+2*jt)+.066*Pt+.02*Math.sin(17*Xt+3*jt),g0=ie.lerp(Q0,k0,Gt),[D0,W0]=ft(_0,-Xt,1.775-jt*r0+.008*Math.sin(11*Xt+Tt));O.setXYZ(xt,D0,g0,W0)}ot.computeVertexNormals(),i.push(ot);const tt=new Ss,nt=new lt,ht=new lt,ut=new lt,dt=new lt,bt=new lt(0,1,0),pt=Kt(3170024);let vt=X;for(let xt=0;xt<O.count;xt+=3){if(tt.a.fromBufferAttribute(O,xt),tt.b.fromBufferAttribute(O,xt+1),tt.c.fromBufferAttribute(O,xt+2),tt.getNormal(nt),nt.y<-.6)continue;const kt=-(nt.x*_0.cx+nt.z*_0.cz),Tt=-(nt.x*_0.ax+nt.z*_0.az),jt=Math.max(.28,kt,Tt,nt.y*.73),Gt=Math.floor(1080*Math.sqrt(P)*jt*tt.getArea()+Ve());for(let Pt=0;Pt<Gt;Pt++){if(ht.lerpVectors(tt.a,tt.b,Ve()).lerp(tt.c,1-Math.sqrt(Ve())),ht.y<.542)continue;const[Rt,r0]=O0(_0,ht.x,ht.z);if(Rt>-.32)continue;const Xt=Math.sin(12*Rt+7*r0-9*ht.y)*Math.cos(14*ht.y+7*Rt)+.46*Math.sin(25*Rt+18*r0+13*ht.y),k0=Ve()<.145+.095*Xt;dt.copy(Math.abs(nt.y)>.95?new lt(1,0,0):bt).cross(nt).normalize().applyAxisAngle(nt,Xt*2.1+v(Ve,-1.46,1.46)),ut.copy(dt).addScaledVector(nt,v(Ve,.45,1.35)),ut.y+=k0?.68:v(Ve,-.89,.07),ut.normalize(),dt.crossVectors(ut,nt).normalize().applyAxisAngle(ut,v(Ve,-.58,.58));const Q0=Math.min(.14,r0-1.26,2.32-r0),g0=mo(ht),D0=Math.min((k0?v(Ve,.023,.061):v(Ve,.038,.1))*(1-.48*g0),Math.max(0,Q0)/1.1,(ht.y-.508)/1.1),W0=new go().makeBasis(dt,ut,dt.clone().cross(ut)).scale(new lt(D0*v(Ve,.71,1.32),D0,D0*v(Ve,.59,1.36))).setPosition(ht),R0=je(ht,k0,Ve(),!1),A0=ie.smoothstep(r0,1.66,2.04)*(1-Math.max(0,nt.y));if(R0.multiplyScalar((.86+.27*Xt+.19*(ht.y-1))*(1-.33*A0)*(1-.42*g0)),kt>.52&&ht.y>.65&&ht.y<1.58&&Vo()<.48+.38*g0){const X0=ut.clone().projectOnPlane(nt).normalize(),we=Math.min(.068,Q0*.85);for(let te=0;te<2;te++){X0.applyAxisAngle(nt,v(Vo,1.76,3.52));const J0=X0.clone().addScaledVector(nt,v(Vo,.14,.42)).normalize(),N0=J0.clone().cross(nt).normalize().applyAxisAngle(J0,v(Vo,-.66,.66)),ae=we*v(Vo,.54,1);zo.makeBasis(N0,J0,N0.clone().cross(J0)).scale(Lo.set(ae*v(Vo,.56,.97),ae,ae*.65)).setPosition(ht),ss.add(zo,je(ht,!1,Vo(),!1).multiplyScalar(v(Vo,.31,.73)))}}vt<u.mats.length?(ze.add(W0,R0),u.mats[vt]=W0.scale(Lo.set(.54,.46,.54)).setPosition(ht.clone().addScaledVector(nt,-.013)),u.cols[vt++]=R0.multiplyScalar(.36)):De.add(W0,R0),(kt>.66||Tt>.66)&&ht.y>.71&&ht.y<1.48&&Rt<-.54&&r0>1.34&&r0<2.15&&pt()<.027+.16*g0&&o1(ht,nt,!1,pt,Math.min(1,(r0-1.26)/.2,(2.32-r0)/.2))}}}const va=Re.x1-2.2;Le(Re.x0+.6,Re.z1-.55,va,Re.z1-.55,.85,.7,va- -175.3);const V1=a0();Le(Re.x0+.5,Re.z0+.8,Re.x0+.5,Re.z1-2.6,.95,.7),V1();const $1=a0();Le(Re.x0+1.2,Re.z0+.5,Re.x1-3,Re.z0+.5,.8,.6),$1();const U1=(T,D,$)=>{const{point:H,rise:V,dx:J,dz:N}=dn[T],{inset:B,depth:U=.7,height:Y=.9}=nc,st=$-D,at=2.31*T,K=ut=>{const dt=ut+at;return Y+.047*Math.sin(4.1*dt)+.039*Math.sin(7.6*dt+at)+.024*Math.sin(15.1*dt)+(T>=4?.047:0)},X=(ut,dt)=>U*.41+Math.sin(Math.PI*dt)*(.072+.044*Math.sin(5.1*ut+at)+.021*Math.cos(12*ut+3*dt))-.072*dt**6,ot=new Zo(st,1,1,Math.ceil(st/.14),5,4),O=ot.getAttribute("position");for(let ut=0;ut<O.count;ut++){const dt=O.getX(ut)+st/2+D,bt=O.getY(ut)+.5,pt=O.getZ(ut)*2,vt=pt>0?X(dt,bt):U*.41-.039*bt**5;O.setY(ut,bt*(K(dt)-.044-.072*pt**4)),O.setZ(ut,pt*vt)}ot.computeVertexNormals(),ot.rotateY(-Math.atan2(N,J));const[tt,nt]=H((D+$)/2,B);i.push(ot.translate(tt,V,nt));const ht=Kt(2206e3+T);for(let ut=0;ut<st*650*P;ut++){const dt=v(ht,D,$),bt=ht(),pt=bt<.32,vt=pt?1:v(ht,.14,.98),xt=pt?v(ht,-1,1):bt<.86?1:-1,kt=xt*(xt>0?X(dt,vt):U*.41-.039*vt**5),[Tt,jt]=H(dt,B-kt-v(ht,-.012,.049)),Gt=vt*(K(dt)-.072*xt**4)+v(ht,-.032,.021),Pt=.5+.3*Math.sin(3.8*dt+at)+.2*Math.sin(10.9*dt+at),Rt=le(ht,ht()<.13+.52*Pt?2:1);Rt.r*=1.23+.32*Pt,Rt.g*=.68+.21*Pt,Rt.multiplyScalar((.54+.68*vt)*(.68+.69*Pt)),I0(u,Tt,V+Gt,jt,ht()*6,ut*2.4,ht()*6,v(ht,.064,.11),Rt)}};for(const[T,D]of[[Th,nl],[nc,dn]]){const $=D===dn,H=Kt($?22062204:22052204),{inset:V,depth:J=.7,height:N=.9}=T;for(const B of T.edges){const{solid:U,len:Y,dx:st,dz:at,rise:K,point:X}=D[B];for(const[ot,O]of U){const tt=ot+($&&B===4?.48:ot>0?.12:B===0?.15:-.08),nt=O-($?B===2?.48:B===8?.84:-.08:O<Y||B===1?.12:B===6?.15:-.08);if($){U1(B,tt,nt);continue}const[ht,ut]=X((tt+nt)/2,V),dt=new Zo(nt-tt,N-.075,J-.12);dt.rotateY(-Math.atan2(at,st)),i.push(dt.translate(ht,K+(N-.075)/2,ut));for(let bt=0;bt<(nt-tt)*650*P;bt++){const pt=v(H,tt,nt),vt=H(),xt=N+.025*Math.sin(pt*6)+.013*Math.sin(pt*11),kt=vt<.38?xt+v(H,-.036,.02):v(H,.09,xt),Tt=vt<.38?v(H,-.5,.5):vt<.82?-.46:.46,[jt,Gt]=X(pt,V+J*Tt+v(H,-.025,.025)),Pt=le(H,H()<.22?2:1).multiplyScalar(.64+.52*kt);I0(u,jt,K+kt,Gt,H()*6,bt*2.4,H()*6,v(H,.052,.092),Pt)}}}}{const T=(kt,Tt,jt)=>{const[Gt,Pt]=ft(_0,kt,Tt);return new lt(Gt,jt,Pt)},D=(kt,Tt,jt)=>{const Gt=new Sn(kt),Pt=Math.max(48,3*jt),Rt=[{p:kt[0],radius:Tt[0]}];for(let A0=1;A0<kt.length;A0++){const X0=Math.max(1,Math.ceil(kt[A0].distanceTo(kt[A0-1])/.076));for(let we=1;we<=X0;we++)Rt.push({p:Gt.getPoint((A0-1+we/X0)/(kt.length-1)),radius:ie.lerp(Tt[A0-1],Tt[A0],we/X0)})}const r0=Rt.length-1,Xt=[],k0=[],Q0=[],g0=(Tt[0]+Tt[Tt.length-1])*.5;for(let A0=0;A0<=r0;A0++){const{p:X0,radius:we}=Rt[A0],te=A0===0||A0===r0?0:Math.max(0,Math.min(.008,.22*(X0.y-Rt[A0-1].p.y),.22*(Rt[A0+1].p.y-X0.y)));for(let J0=0;J0<Pt;J0++){const N0=J0*2*Math.PI/Pt,ae=X0.y+te*Math.sin(3*N0+A0*.5),$0=.047*Math.sin(5*N0+ae*1.1)+.034*Math.cos(9*N0-ae*1.2),ve=Math.max(0,Math.sin(16*ae+2*N0))**3,xe=12*N0+1.24*Math.sin(4*N0+ae*1.61)+.63*Math.cos(7*N0-ae*2.4),ne=ie.smoothstep(Math.cos(xe),-.22,.95),be=Math.sin(6*N0+31*ae+1.25*Math.sin(9*N0-ae*4.3)),ke=Math.min(.011,.082*we)*ne*(.8+.2*Math.sin(5*N0+3*ae)),Ce=we*(1+$0+.064*ve-.018)-ke-.0035*Math.max(0,be)**4;if(Q0.push(-2+g0*Math.cos(N0),g0*Math.sin(N0)),Xt.push(X0.x+Ce*Math.cos(N0),ae,X0.z+Ce*Math.sin(N0)),A0===r0)continue;const Fe=A0*Pt+J0,to=A0*Pt+(J0+1)%Pt;k0.push(Fe,Fe+Pt,to,to,Fe+Pt,to+Pt)}}const D0=r0*Pt,W0=D0+Pt;Xt.push(...kt[0].toArray(),...kt[kt.length-1].toArray());for(let A0=0;A0<Pt;A0++){const X0=(A0+1)%Pt;k0.push(W0,A0,X0,W0+1,D0+X0,D0+A0)}const R0=new Ro;R0.setAttribute("position",new Ke(Xt,3)),Q0.push(-2,0,-2,0),R0.setAttribute("uv",new Ke(Q0,2)),R0.setIndex(k0),R0.computeVertexNormals(),M.push(R0)},$=T(-6.022,1.554,2.236),H=T(-5.93,1.078,2.84),V=T(-5.75,.55,3.5),J=T(-5.88,.046,4.39),N=T(-5.49,1.26,3.946);D([T(-7.567,1.724,-.051),T(-7.28,1.66,.6),T(-6.78,1.619,1.25),T(-6.36,1.58,1.75),$,H,V],[.202,.177,.161,.146,.142,.123,.109],20),D([H,T(-5.993,.71,3.491),J],[.086,.072,.054],12),D([$,T(-5.711,1.624,2.903),T(-5.638,1.463,3.268),N],[.107,.092,.074,.056],12);const B=T(-7.55,1.96,1.67),U=T(-7.37,2.73,3.28),Y=T(-7.95,2.06,4.07),st=T(-7.97,1.13,3.37),at=T(-7.82,1.97,1.56),K=T(-7.88,2.49,2.997);D([T(-7.57,1.84,-.046),T(-7.52,1.89,.71),B,T(-7.53,2.35,2.49),U],[.156,.126,.109,.093,.074],16),D([B,T(-7.72,2.02,2.72),Y],[.088,.074,.053],12),D([T(-7.64,1.72,-.03),T(-7.79,1.61,1.03),T(-7.86,1.53,2.13),st],[.131,.102,.081,.067],14),D([T(-7.59,1.75,.17),T(-7.77,1.84,.73),at,T(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),D([T(-7.56,1.83,.36),T(-7.46,1.74,.92),T(-7.42,1.77,1.49)],[.132,.102,.087],10),D([T(-7.13,1.65,.791),T(-6.995,1.74,1.018),T(-6.956,1.799,1.294)],[.125,.097,.082],10),D([B,T(-7.749,2.224,2.215),K],[.097,.085,.057],12);const X=[],ot=[],O=[],tt=[.016,.031,.038,.03,.014,5e-4],nt=tt.length-1,ht=(nt+1)*3;for(let kt=0;kt<=nt;kt++){const Tt=kt/nt,jt=Tt*1.06,Gt=tt[kt],Pt=Math.sin(jt)/1.06,Rt=(1-Math.cos(jt))/1.06,r0=.56*Math.sin(5.65*Tt-.84)-.11*Math.sin(11.8*Tt);for(const g0 of[-1,0,1]){const D0=Gt*((.84-.61*Tt)*Math.abs(g0)+g0*r0),W0=Gt*(1-.22*Math.max(0,g0*r0)+.085*g0*Math.sin(9.5*Tt));X.push(g0*W0,Pt+D0*Math.sin(jt),Rt-D0*Math.cos(jt)),ot.push(2.5+g0*.5,Tt)}if(kt===nt)continue;const Xt=kt*3,k0=Xt+2,Q0=ht+kt;O.push(Xt,Xt+1,Xt+4,Xt,Xt+4,Xt+3,Q0,k0,k0+3,Q0,k0+3,Q0+1)}for(let kt=0;kt<=nt;kt++){const Tt=kt*9+3;X.push(X[Tt],X[Tt+1],X[Tt+2]),ot.push(2.5,kt/nt)}const ut=new Ro;ut.setAttribute("position",new Ke(X,3)),ut.setAttribute("uv",new Ke(ot,2)),ut.setIndex(O),ut.computeVertexNormals();const dt=new yo(ut,t.fronds),bt=Kt(31702974),pt=Kt(31690317),vt=Math.max(.8,P),xt=(kt,Tt,jt,Gt)=>{const Pt=bt()*6.28;jt=Math.ceil(jt*(1.22+.26*vt));for(let Rt=0;Rt<jt;Rt++){const r0=Rt/(jt-1),Xt=ie.smoothstep(r0,.45,.83),k0=Pt+Rt*2.39996+v(bt,-.095,.095),Q0=v(bt,-.19,.19)+.079+1.96*r0+.63*Xt,g0=.18+.82*ie.smoothstep(r0,.06,.54)-.43*Xt,D0=Math.min(1,Gt*1.18)*v(bt,.74,1.16),W0=ie.smoothstep(r0+v(pt,-.119,.119),.3,.96),A0=r0>.94&&bt()<.17?new z0(.092,.061,.034):new z0(.14,.205,.053).lerp(new z0(.03,.045,.026),W0);A0.multiplyScalar(v(bt,.57,1.55)*(1-.28*r0));const X0=.022*D0;as.lerpVectors(kt,Tt,.18*r0*r0*D0/kt.distanceTo(Tt)),as.x+=Math.sin(k0)*X0,as.z+=Math.cos(k0)*X0;let we=Gt*v(bt,.83,1.12)*(1-.25*(1-r0)**5+.28*Xt);if(Ps.set(Q0,k0,v(bt,-.28,.28),"YXZ"),Cs.setFromEuler(Ps),kt!==at&&as.y-we<2.09&&Xt>.35){const te=new lt;for(let J0=0;J0<=nt;J0++){te.fromArray(X,J0*9+3).multiply(Lo.set(D0,we,we*g0)).applyQuaternion(Cs).add(as);const[N0,ae]=O0(_0,te.x,te.z);if(N0>-6.64-.75*Math.max(0,ae-2.4)||N0<-8.58||ae<2.05||ae>3.23){we=as.y-2.09;break}}}zo.compose(as,Cs,Lo.set(D0,we,we*g0)),dt.add(zo,A0)}};xt(V,H,159,1.16),xt(J,T(-5.993,.71,3.491),154,1.19),xt(N,T(-5.638,1.463,3.268),131,1.06),xt(U,T(-7.53,2.35,2.49),165,1.17),xt(Y,T(-7.72,2.02,2.72),148,1.19),xt(st,T(-7.86,1.53,2.13),146,1.079),xt(K,T(-7.749,2.224,2.215),104,.846),xt(at,T(-7.77,1.84,.73),30,.46),o.add(dt.build("elena-gate-yucca"))}{const T=20*Math.PI/180,D=Math.cos(T),$=Math.sin(T),H=Math.round(9e3*P);for(let V=0;V<H;V++){const J=v(a,Re.x0+.9,Re.x1-.3),N=v(a,Re.z0+.9,Re.z1-1);if(zc(J,N))continue;const B=new z0(v(a,.05,.1),v(a,.12,.2),v(a,.025,.045)),U=v(a,-.35,.35),Y=a()*6.3,st=v(a,-.3,.3),at=v(a,.06,.11),K=J+169.65,X=N-18.1;if(Math.abs(D*K-$*X)<.59+.06&&Math.abs($*K+D*X)<.42+.06)continue;const ot=ie.smoothstep(Math.hypot(J+169,N-20),1.6,3.4),[O,tt]=O0(_0,J,N),nt=ie.smoothstep(Math.max(O+6.4,-O-10.7,tt-15.9,1.7-tt),0,1.7);I0(f,J,0,N,U,Y,st,at*Math.min(.36+.64*ot,.13+.87*nt),B)}}for(const T of Mi.trees.slice(1)){const[D,$]=T.point;E(D,0,$,D,T.trunk+.54,$,.065,.04),W(D,T.trunk+T.crownHeight/2,$,T.crown/2,960,1,h,.076),q.push({x:D,z:$,r:.15})}for(const T of gn.cypresses)Se(T.at[0],T.at[1],T.height);for(const T of Cn.planters){const D=T.id===gn.lamp.bed?a0(!0):void 0,$=(T.o[0]+T.o[1])/2;Le(...ft(Ao,T.s[0],$),...ft(Ao,T.s[1],$),T.planting.height,.34);for(let H=T.s[0]+.2;H<T.s[1];H+=.37){const[V,J]=ft(Ao,H,$),N=T.id==="elena-south-east-bed-mouth"&&H<1.8,B=v(i0,1.14,1.38);W(V,N?B-.075:B,J,N?.159:.245,126,0,h,.068,{col:()=>new z0(.85,.15,.025),frac:.12,sc:p,size:.044})}D==null||D()}{const T=Kt(23302358),D=Kt(23302367),$=new Zo(2,2,2,32,10,4).toNonIndexed(),H=$.getAttribute("position");for(let xt=0;xt<H.count;xt++){const kt=H.getX(xt),Tt=H.getY(xt),jt=H.getZ(xt),Gt=1-ie.smoothstep(kt,-1,-.72),Pt=ie.smoothstep(Tt,.38,1),Rt=3.51+1.64*kt+Gt*.07*jt*jt-.035*(1-Gt)*Pt,Xt=.097+(1.28-.94*Gt+.042*Math.cos(6*Rt+jt)+.026*Math.sin(15*Rt)-.042*jt*jt-.097)*(.5+.5*Tt),k0=ie.smoothstep(Xt,.16,.39),Q0=.012*Math.sin(11*Rt+5*Tt),g0=-1.125+.072*jt+k0*(.041-.014*Pt+Q0+jt*(.047-.021*Pt-.021*Gt)),[D0,W0]=ft(Ao,Rt,g0);H.setXYZ(xt,D0,Xt,W0)}$.computeVertexNormals(),i.push($);const V=new Ss,J=new lt,N=new lt;for(let xt=0;xt<H.count;xt+=3){V.setFromAttributeAndIndices(H,xt,xt+1,xt+2),V.getNormal(J);const kt=J.x*Ao.cx+J.z*Ao.cz,Tt=Math.max(kt,Math.abs(J.x*Ao.ax+J.z*Ao.az),J.y,0),jt=Math.floor(V.getArea()*Tt*2130*Math.sqrt(P)+T());for(let Gt=0;Gt<jt;Gt++){N.lerpVectors(V.a,V.b,T()).lerp(V.c,1-Math.sqrt(T()));const[,Pt]=O0(Ao,N.x,N.z),Rt=Math.min(v(T,.052,.085),.87*(Pt+1.222),.87*(N.y-.153));if(Rt<.036)continue;const r0=le(T,T()<.24?2:0).multiplyScalar(v(T,.86,1.53)+.32*N.y);if(I0(u,N.x,N.y,N.z,v(T,.34,2.57),T()*6.28,T()*6.28,Rt,r0),N.y>1.13&&kt>.2&&D()<.012)for(let Xt=0;Xt<4;Xt++)I0(p,N.x,N.y,N.z,D()*6,Xt*2.4,D()*6,.036,new z0(.87,.081,.018))}}const B=Kt(23302196),U=gn.lamp,Y=d.geo.getAttribute("position");for(const[xt,kt,Tt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let jt=0;jt<46;jt++){const[Gt,Pt]=ft(Ao,xt+v(B,-.036,.036),kt+v(B,-.018,.018)),Rt=v(B,.54,1.18)*Tt;Ps.set(-v(B,.16,1.08),2.4*jt,v(B,-.3,.3),"YXZ"),zo.compose(as.set(Gt,.104,Pt),Cs.setFromEuler(Ps),Lo.setScalar(Rt));let r0=!0;for(let Xt=0;Xt<Y.count;Xt++){N.fromBufferAttribute(Y,Xt).applyMatrix4(zo);const[k0,Q0]=O0(Ao,N.x,N.z),g0=.094*Rt*Math.abs(Y.getY(Xt));if(Q0-g0<-1.239||Q0+g0>-.856||Math.hypot(k0-U.s,Q0-U.o)<.096+g0||N.y-g0<.168&&(k0-g0<.982||Q0-g0<-1.218||Q0+g0>-1.032)){r0=!1;break}}r0&&d.add(zo,le(B,2).multiplyScalar(v(B,.71,1.85)))}const st=Kt(2265067);for(let xt=0;xt<24;xt++){const[kt,Tt]=ft(Ao,1.143+v(st,-.012,.012),-1.541+v(st,-.012,.012)),jt=v(st,.19,1.03);I0(d,kt,-.001,Tt,-jt,.55+v(st,-.23,.305),v(st,-.09,.09),v(st,.073,.114)+.033*jt,le(st,2).multiplyScalar(v(st,.82,1.68)))}const at=(xt,kt,Tt)=>{const[jt,Gt]=ft(Ao,xt,kt);return new lt(jt,Tt,Gt)},K=Kt(22872330),X=new lt,ot=(xt,kt,Tt,jt)=>E(xt.x,xt.y,xt.z,kt.x,kt.y,kt.z,Tt,jt),O=[1.848,-1.073,1.288];let tt=at(1.88,-1.146,.096);for(const[xt,kt,Tt,jt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...O,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Gt=at(xt,kt,Tt);ot(tt,Gt,.015,.011),tt=Gt;for(let Pt=0;Pt<4;Pt++){const Rt=xt-jt*(1-.45*Pt),r0=Pt===0?-.963:v(K,-1.09,-.976),Xt=at(Rt,r0,Tt+v(K,-.075,.156));ot(Gt,Xt,.007,.003);for(let k0=0;k0<Math.round(48*P);k0++)X.lerpVectors(Gt,Xt,K()),I0(h,X.x,X.y,X.z,K()*3,2.4*k0,K()*6,v(K,.038,.081),le(K).multiplyScalar(v(K,.92,1.64)));if(Pt===0&&(Tt<.4||Tt>1.2))for(let k0=0;k0<9;k0++)X.lerpVectors(Gt,Xt,v(K,.7,1)),I0(p,X.x,X.y,X.z,2.4*k0,K()*6,K()*6,v(K,.023,.043),new z0(.92,v(K,.035,.14),.012))}}const nt=Kt(22872358),ht=(xt,kt,Tt,jt=1)=>{const Gt=new lt,Pt=new lt,Rt=new lt,r0=new lt,Xt=new lt,k0=new go;let Q0=nt()*Math.PI;for(const[g0,D0,W0]of kt){const R0=at(g0,D0,W0);ot(xt,R0,Tt,.76*Tt),Tt*=.76,Gt.subVectors(R0,xt).normalize();const A0=.011/(P*xt.distanceTo(R0));for(let X0=A0*nt();X0<1;X0+=A0*v(nt,.49,1.69)){X.lerpVectors(xt,R0,X0),Q0+=v(nt,.88,2.18),Pt.set(0,1,0),Math.abs(Gt.y)>.93&&Pt.set(1,0,0),Pt.cross(Gt).normalize().applyAxisAngle(Gt,Q0);const we=jt*v(nt,.039,.067)*(.83+Math.min(.25,55*Tt));for(const te of[-1,1]){Rt.copy(Pt).multiplyScalar(te).applyAxisAngle(Gt,v(nt,-.35,.35)),Rt.addScaledVector(Gt,v(nt,.16,.85)),Rt.y+=v(nt,-.24,.42),Rt.normalize(),r0.crossVectors(Rt,Gt).normalize().applyAxisAngle(Rt,v(nt,-.89,.89)),k0.makeBasis(r0,Rt,Xt.crossVectors(r0,Rt)),k0.scale(Xt.setScalar(we*v(nt,.72,1.07))).setPosition(X);const J0=le(nt,nt()<.3?2:0).multiplyScalar(v(nt,.79,1.53));h.add(k0,J0)}}xt=R0}return xt},ut=ht(at(...O),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),dt=ht(ut,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),bt=ht(ut,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ht(dt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ht(dt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const pt=ht(at(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),vt=ht(pt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ht(pt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ht(pt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ht(vt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ht(vt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ht(vt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ht(bt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ht(bt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const T of qc){const[D,$,H,V]=T;for(let J=0;J<3800*P;J++){const N=a(),B=a(),U=O=>(1-B)*(D[O]+($[O]-D[O])*N)+B*(V[O]+(H[O]-V[O])*N),Y=U(0),st=U(1),at=v(a,-.38,.38),K=a()*6.28,X=v(a,.035,.076),ot=le(a,2);Math.hypot(Y+154.68,st-61.42)<.445||I0(f,Y,.098,st,at,K,0,X,ot)}}{const T=Kt(23422539);for(let D=0;D<3;D++){const $=D*2.4;for(let H=0;H<5;H++){const V=$+v(T,-.35,.39),J=.094+.016*H+v(T,-.007,.007),N=new Gs(1,0);N.scale(v(T,.013,.027),v(T,.007,.014),v(T,.021,.043)),N.rotateY(V+v(T,-.82,.82)),N.translate(b0+J*Math.sin(V),.095,E0+J*Math.cos(V)),w.push(N)}}for(let D=0;D<37;D++){const $=T()*Math.PI*2,H=v(T,.137,.257),V=b0+H*Math.sin($),J=E0+H*Math.cos($),N=T()<.39,B=Math.floor(v(T,3,8));for(let U=0;U<B;U++){const Y=N?new z0(.29,.19,.058):le(T,2),st=v(T,.022,.047);Ps.set(v(T,.43,1.26),$+U*2.4,v(T,-.21,.21),"YXZ"),as.set(V+v(T,-.009,.009),.097,J+v(T,-.009,.009)),Lo.set(st*v(T,1.55,2.65),st,st),f.add(zo.compose(as,Cs.setFromEuler(Ps),Lo),Y.multiplyScalar(v(T,.61,1.32)))}}}for(const T of[-1,1]){const[D,$]=ft(uo,-1.55,T*1.34);for(let J=0;J<24;J++)I0(g,D,Ne+.08,$,-v(i0,.14,.83),J*2.4,0,v(i0,.65,1.42),le(i0,0));const[H,V]=ft(uo,ys-1.65,T*.83);S.obox(H,V,1,0,.013,.013,2.82,3.46),W(H,2.78,V,.36,325,1,h,.075);for(let J=0;J<6;J++){const N=J*2.39;for(let B=0;B<11;B++)I0(h,H+Math.cos(N)*.22,2.73-B*.05,V+Math.sin(N)*.22,2.1,N+B,0,.135,le(i0,0))}}pe(-122.57,81.95,7.1),K0(-138.07,82.45,4.3,2.2,!0),K0(-142.07,86.45,5.7,3.4,!1),K0(-139.07,98.45,5.5,2.6,!1);for(const[T,D]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Ae(T,D,2.6);Le(-138.64,90.42,-134.84,98.71,1.44,.8);for(let T=0;T<32;T++){const D=T/32,$=-138.39+D*3.68,H=90.36+D*8.22;W($,v(i0,1.27,1.48),H,v(i0,.21,.32),90,1,h,.085,{col:()=>new z0(.71,.024,.04),frac:.085,sc:p,size:.057})}Le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let T=0;T<9;T++)W(-134.95-T*.2,1.37,98.66+T*.12,.235,80,1,h,.08,{col:()=>new z0(.71,.024,.04),frac:.09,sc:p,size:.055});Le(-135.95,83.3,-125,82.1,1.15,.65),Le(-124.9,82.1,-118.3,83.5,1.14,.69),Le(-118.2,86.22,-117.1,93.57,1.04,.85),Le(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[T,D]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Ae(T,D,2.38);K0(-112.4,84.9,5.7,3.3,!1),pe(-111.8,89.3,8.7),Se(-115.2,86.8,5.4);const Xo=Kt(23612202);for(const T of[-1,1]){const D=(N,B,U)=>{const[Y,st]=ft(T0,Wo.a0+N,T*B);return[Y,U0+U,st]},$=D(.58,1.18,0),H=D(.26,1.09,1.19),V=D(.205,.99,2.28);E(...$,...H,.031,.019),E(...H,...V,.019,.013);const J=T>0?6:3;for(let N=0;N<J;N++){const B=.24+.77*N/(J-1),U=T>0&&(N===2||N===4||N===5),Y=D(.095,B+.08,2.47+Xo()*.055),st=D(-.21,B,U?2.74+Xo()*.26:2.45+Xo()*.12);E(...V,...Y,.01,.007),E(...Y,...st,.007,.004);const at=D(-.25,B-.08,st[1]-U0-.16);E(...st,...at,.004,.002);for(const[K,X]of[[Y,st],[st,at]])for(let ot=0;ot<29*P;ot++){const O=Xo(),tt=K[0]+O*(X[0]-K[0]),nt=K[1]+O*(X[1]-K[1]),ht=K[2]+O*(X[2]-K[2]);I0(h,tt,nt,ht,Xo()*3,ot*2.4,Xo()*6,v(Xo,.064,.125),le(Xo,1).multiplyScalar(v(Xo,.78,1.68))),U&&ot%4===0&&I0(m,tt,nt,ht,Xo()*6,Xo()*6,Xo()*6,.078,us(Xo))}}}const Vn=Kt(2361),s1=(T,D,$=.065)=>{const[H,V]=ft(T0,Wo.a1-$,T);return[H,U0+D,V]},li=s1(-.74,.65),hi=s1(-.49,1.06);E(...s1(-1.09,0,.2),...li,.026,.018),E(...li,...hi,.018,.012);for(const T of[-.96,-.69,-.38,-.16,.31,.72,.94]){const D=s1(T*.78-.13,v(Vn,1.43,1.89)),$=s1(T,v(Vn,1.94,2.24),.1);E(...hi,...D,.008,.005),E(...D,...$,.005,.002);for(let H=0;H<42*P;H++){const V=Vn(),J=D[0]+V*($[0]-D[0]),N=D[1]+V*($[1]-D[1]),B=D[2]+V*($[2]-D[2]);I0(h,J,N,B,Vn()*3,H*2.4,Vn()*6,v(Vn,.055,.098),le(Vn,1))}}const ga=(T,D,$,H,V,J,N)=>{const B=D<0||T<0,U=B?.138:.385,Y=Kt(N),st=new Gs(1,3),at=st.getAttribute("position"),K=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),B?.47:.86),X=U+V*.42;for(let tt=0;tt<at.count;tt++){const nt=at.getX(tt),ht=at.getY(tt),ut=at.getZ(tt),dt=Math.sin(8*nt+4*ht+12*ut+N),bt=D+H*K(ut),[pt,vt]=ft(ee,-T+$*K(nt)+.0101*bt,bt);at.setXYZ(tt,pt,X+V*K(ht)*(.58+.045*dt),vt)}st.computeVertexNormals(),i.push(st);const ot=new lt,O=new lt;for(let tt=0;tt<J*P;tt++){const nt=3*Math.floor(Y()*at.count/3);if(ot.fromBufferAttribute(at,nt).lerp(O.fromBufferAttribute(at,nt+1),Y()),ot.lerp(O.fromBufferAttribute(at,nt+2),1-Math.sqrt(Y())),ot.y<(B?.198:U+.004))continue;const ht=ie.smoothstep(ot.y,X,U+V),ut=le(Y,1).multiplyScalar(v(Y,.65,1.28)+.46*ht);B||ut.multiplyScalar(.68),ut.r*=1.18+.3*ht,I0(u,ot.x,ot.y,ot.z,v(Y,.25,1.82),tt*2.4,Y()*6.28,v(Y,.036,B?.063:.074),ut)}};ga(1.128,-1.347,.162,.382,.235,2950,28001),ga(1.38,-1.128,.205,.161,.224,1820,28002);const Al=No([i,u.mats,u.cols]),El=u.mats.length;ga(1.17,1.27,.16,.22,.13,400,29671),ga(1.46,1.55,.21,.18,.16,460,29672),ga(1.23,1.91,.19,.22,.19,510,29673);const Il=u.mats.length-El;Al();{const T=Kt(29672800),D=[],$=(V,J,N)=>{const[B,U]=ft(ee,-V,J);return new lt(B,N,U)};for(const[V,J]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const N=$(V,J,.369);for(let B=0;B<12;B++){const U=T()*6.28,Y=$(V+.109*Math.cos(U),J+.119*Math.sin(U),v(T,.457,.662));E(N.x,N.y,N.z,Y.x,Y.y,Y.z,.004,.001),D.push([N,Y])}}const H=new lt;for(let V=0;V<Il;V++){const[J,N]=D[V%D.length];H.lerpVectors(J,N,v(T,.46,1));const B=le(T,1).multiplyScalar(v(T,.32,.74));B.r*=1.36,I0(u,H.x,H.y,H.z,v(T,.39,1.84),V*2.4,T()*6.28,v(T,.046,.091),B)}}for(const[T,[D,$,H,V]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ga(-1.15,D,H,$,V,610,21970+T);const cn=Kt(2197),$n=Kt(2799),wa=[],Un=(T,D,$)=>{const[H,V]=ft(ee,T+.0101*D,D);return new lt(H,$,V)},O1=(T,D,$)=>{E(T.x,T.y,T.z,D.x,D.y,D.z,$?.005:.009,.002,$?M:wa);const H=new lt,V=Math.round(($?16:24)*P);for(let J=0;J<V;J++){H.lerpVectors(T,D,.09+.91*(J+1)/V);const N=$?v($n,.22,1.44):v($n,1.32,2.68),B=$?v($n,.031,.068):v($n,.075,.148),U=le($n,1).multiplyScalar(v($n,.54,1.26));$?U.multiply(new z0(1.74,1.11,1.44)):U.multiply(new z0(1.48,1.23,1.06)),I0($?u:h,H.x,H.y,H.z,N,2.4*J,$n()*6.28,B,U)}};for(let T=0;T<28;T++){const D=-1.53+T*.112,$=Un(1.15,D,.115),H=Un(v(cn,1.1,1.19),D,v(cn,.19,.28));E($.x,$.y,$.z,H.x,H.y,H.z,.014,.009);for(let V=0;V<6;V++){const J=Un(v(cn,1.01,1.3),D+v(cn,-.096,.096),v(cn,.34,.43)+.027*Math.cos(T*.45));O1(H,J,!0)}}const xa=T=>It(T.map(([D,$,H,V])=>{const J=Un(D,$,H),[N,B]=O0(T0,J.x,J.z);return[N,B,H,V]}),wa),Tl=[xa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),xa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];xa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),xa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),xa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),xa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const n1=Kt(21972799);for(const[T,D]of Tl.entries()){const $=T===0?11:31;for(let H=0;H<$;H++){const V=D.getPointAt((T===0?.59:.38)+(T===0?.41:.62)*H/($-1)),[J,N]=O0(ee,V.x,V.z),B=Un(v(cn,1.38,1.66),N+v(cn,-.13,.13),V.y+v(cn,-.33,.26));O1(V,B,!1);const U=V.clone().lerp(B,.64);O1(U,Un(J-.0101*N-.12,N+v(cn,-.16,.16),B.y+.14),!1);const Y=2+Math.floor(4*n1());for(let st=0;st<Y;st++){const at=V.clone().lerp(B,v(n1,.22,.98)),K=Un(v(n1,1.26,1.62),N+v(n1,-.12,.12),at.y+v(n1,-.23,.09));O1(at,K,!1)}}}{const T=E1.walls.find(X=>X.id===gn.sign.wall),[D,$]=T.points,H=We(D,[$[0]-D[0],$[1]-D[1]]),V=(X,ot,O)=>{const[tt,nt]=ft(H,X,-T.thickness/2-O);return new lt(tt,ot,nt)},J=Kt(23422286),N=Kt(22862342),B=(X,ot,O,tt,nt)=>{E(X.x,X.y,X.z,ot.x,ot.y,ot.z,O,tt);const ht=new lt;for(let ut=0;ut<Math.round(nt*P);ut++){ht.lerpVectors(X,ot,J());const dt=le(J,1).multiplyScalar(v(J,.85,1.72));I0(h,ht.x,ht.y,ht.z,v(J,.44,2.62),ut*2.4,v(J,-.8,.8),v(J,.041,.083),dt)}},U=V(1.76,.064,.29),Y=V(1.65,.52,.139),st=V(1.71,.93,.115),at=V(1.44,1.34,.136);B(U,Y,.026,.019,8),B(Y,st,.019,.014,16),B(st,at,.014,.009,25);const K=[[at,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[at,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[st,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[X,ot]of K){let O=X;for(const[tt,[nt,ht]]of ot.entries()){const ut=V(nt,ht,v(J,.11,.195));B(O,ut,.009-.0014*tt,.006-.001*tt,tt===0?19:10);const dt=V(nt+.04,ht+v(J,-.07,.054),v(J,.2,.26));B(ut,dt,.003,.001,12);const bt=ht>1?5:3;for(let pt=0;pt<bt;pt++){const vt=O.clone().lerp(ut,(pt+.5)/bt),[xt]=O0(H,vt.x,vt.z),kt=V(xt+v(N,-.035,.075),Math.min(1.51,vt.y+v(N,-.108,.072)),v(N,.206,.312));B(vt,kt,.003,.001,29)}O=ut}}for(let X=0;X<52;X++){const ot=V(v(J,1.42,1.95),.07,v(J,.255,.36)),O=V(v(J,1.16,2.17),v(J,.24,.56),v(J,.15,.56));B(ot,O,.007,.002,23)}}{const T=Kt(228719),D=Kt(228759),$=new Gs(1,2),H=$.getAttribute("position"),V=X=>Math.sign(X)*Math.pow(Math.abs(X),.65);for(let X=0;X<H.count;X++){const ot=V(H.getX(X)),O=V(H.getY(X)),tt=V(H.getZ(X)),[nt,ht]=ft(Ot,-1.014+.29*ot,-.952+.052*tt),ut=.348-.045*ot+.014*Math.sin(7*ot+3*tt);H.setXYZ(X,nt,.052+(.5+.5*O)*(ut-.052),ht)}$.computeVertexNormals(),i.push($);for(const[X,ot]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let O=0;O<9;O++){const[tt,nt]=ft(Ot,X+v(T,-.021,.021),v(T,-.974,-.935)),ht=O%3-1,[ut,dt]=ft(Ot,X+v(T,-.038,.043),-.948+ht*.047+v(T,-.013,.013)),bt=ot+v(T,-.032,.023)-.022*Math.abs(ht);E(tt,0,nt,ut,bt,dt,.003,.001);for(let pt=0;pt<3;pt++)I0(h,ut,bt,dt,v(T,.46,1.37),O*1.84+pt*2.14,v(T,-.49,.49),v(T,.029,.048),le(T,2))}const J=new Ss,N=new lt,B=new lt,U=new lt,Y=new lt,st=new lt,at=new go,K=Kt(228764);for(let X=0;X<H.count;X+=3){J.setFromAttributeAndIndices(H,X,X+1,X+2).getNormal(B);const ot=-B.x*Ot.cx-B.z*Ot.cz,O=B.x*Ot.ax+B.z*Ot.az,tt=Math.max(.09,ot,-O,.87*B.y),nt=Math.floor(5400*Math.sqrt(P)*J.getArea()*tt+D());for(let ht=0;ht<nt;ht++){N.lerpVectors(J.a,J.b,D()).lerp(J.c,1-Math.sqrt(D()));const ut=N.y<.177;if(ut&&(N.y<.074||ot<.15))continue;const dt=ut?K:D;U.set(0,1,0),Math.abs(B.y)>.95&&U.set(1,0,0),U.cross(B).normalize().applyAxisAngle(B,dt()*6.28).addScaledVector(B,v(dt,.29,.96)).normalize(),Y.crossVectors(U,B).normalize().applyAxisAngle(U,v(dt,-.64,.64)),at.makeBasis(Y,U,st.crossVectors(Y,U));const[bt,pt]=O0(Ot,N.x,N.z),vt=Math.min(v(dt,.037,.059),.88*(bt+1.356),.88*(-.818-pt)),xt=le(dt,2).multiplyScalar(v(dt,.65,1.31)+.48*ie.smoothstep(N.y,.21,.39));xt.r*=1.23,xt.b*=.63,h.add(at.scale(st.setScalar(vt)).setPosition(N),xt)}}}{const T=Kt(23582367),D=Kt(21962245),$=(ot,O,tt)=>{const[nt,ht]=ft(Ot,ot,O);return new lt(nt,tt,ht)},H=ot=>{It(ot.map(([ht,ut,dt,bt])=>{const[pt,vt]=O0(T0,...ft(Ot,ht,ut));return[pt,vt,dt,bt]}),wa);const[O,tt,nt]=ot[ot.length-1];return $(O,tt,nt)},V=(ot,O,tt,nt)=>E(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,nt,wa);H([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const J=H([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),N=H([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),B=H([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),U=[[J,-.862,.51,2.72],[J,-.96,.73,2.98],[J,-1.18,.64,3.18],[J,-1.29,.91,2.92],[J,-1.33,.37,3.14],[B,-1.13,1.09,3.22],[B,-1.39,.82,3.435],[B,-1.63,.51,3.43],[B,-1.71,1.1,3.16],[B,-1.89,.81,3.448],[N,-1.66,.56,2.81],[N,-1.93,.42,3.15],[N,-2.18,.59,3.01],[N,-2.12,.88,3.31],[N,-2.02,1.09,2.94],[N,-1.99,.56,2.76],[J,-1.21,.65,2.635],[B,-1.66,.69,3.2],[N,-1.99,.59,3.3]],Y=new lt;for(const[ot,O,tt,nt]of U){const ht=$(O,tt,nt);V(ot,ht,v(T,.009,.015),.006);for(let ut=0;ut<12;ut++){const dt=ut*2.4+v(T,-.44,.44),bt=v(T,.072,.213),pt=ot.clone().lerp(ht,v(T,.26,.98)),vt=nt+v(T,-.12,.186),xt=Math.max(Math.min(vt,pt.y)<2.98?.444:.22,tt+bt*Math.cos(dt)),kt=$(O+bt*Math.sin(dt),xt,vt);V(pt,kt,.004,.002);const Tt=ie.smoothstep(vt,2.68,3.49),jt=Math.round(42*P);for(let Gt=0;Gt<jt;Gt++){const Pt=Math.sqrt((Gt+D())/jt);Y.lerpVectors(pt,kt,Pt);const Rt=Tt*Pt,r0=le(D,D()<.39+.61*Rt?2:1).multiplyScalar(v(D,.73,1.48)+Rt*1.17);r0.r*=1.05+.51*Rt,I0(h,Y.x,Y.y,Y.z,v(D,.38,2.65)-.29*Rt,dt+2.4*Gt,D()*6.28,v(D,.05,.091),r0)}}}const st=$(-1.64,.36,3.124),at=$(-1.48,-.05,3.018),K=$(-1.454,-.247,2.862);V(B,st,.014,.011),V(st,at,.011,.009),V(at,K,.009,.008);const X=Kt(21962248);for(const[ot,O,tt,nt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ht=$(ot,O,tt);V(K,ht,.007,.004);for(let ut=0;ut<7;ut++){const dt=2.4*ut,bt=K.clone().lerp(ht,v(X,.31,.98)),pt=$(ot+nt*Math.cos(dt),O+.038*Math.sin(dt),tt+v(X,-.107,.073));V(bt,pt,.003,.0015);const vt=Math.round(34*P);for(let xt=0;xt<vt;xt++){Y.lerpVectors(bt,pt,Math.sqrt((xt+X())/vt));const kt=le(X,X()<.39?2:1).multiplyScalar(v(X,.73,1.48));I0(h,Y.x,Y.y,Y.z,v(X,.87,2.73),dt+xt*2.4,X()*6.28,v(X,.043,.079),kt)}}}}{const T=Kt(21962287),D=Kt(22872197),$=(K,X,ot)=>{const[O,tt]=ft(Ot,K,-ot);return new lt(O,X,tt)},H=(K,X,ot,O)=>E(K.x,K.y,K.z,X.x,X.y,X.z,ot,O),V=$(1.13,.31,.34),J=$(1.19,1.39,.27),N=$(1.04,1.67,.236),B=$(.82,2.08,.268);H(V,J,.032,.022),H(J,N,.022,.016),H(N,B,.016,.011);const U=[[B,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[B,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[N,[[.81,1.92],[.69,1.86],[.65,1.61]]],[J,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[B,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[B,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[N,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[K,X]of U){let ot=K;for(const[O,[tt,nt]]of X.entries()){const ht=$(tt,nt,v(T,.295,.359));H(ot,ht,.011-.0015*O,.009-.0014*O);const ut=nt>2.3?10:4;for(let dt=0;dt<ut;dt++){const bt=ot.clone().lerp(ht,(dt+.5)/ut),pt=$(tt+v(T,-.018,.098),nt+v(T,Math.abs(tt)<.46?-.01:-.075,.132),v(T,.326,.459));H(bt,pt,.004,.0018);const vt=new lt;for(let kt=0;kt<Math.round(9*P);kt++)vt.lerpVectors(bt,pt,D()),I0(h,vt.x,vt.y,vt.z,v(D,.42,2.41),kt*2.4,D()*6.28,v(D,.048,.103),le(D,1));if(dt%4===0)continue;const xt=us(D);for(let kt=0;kt<Math.round(13*P);kt++)vt.lerpVectors(bt,pt,v(D,.42,1)),I0(m,vt.x,vt.y,vt.z,D()*6,D()*6,D()*6,v(D,.027,.059),xt.clone().multiplyScalar(v(D,.65,1.34)))}ot=ht}}const Y=Kt(228741),st=Kt(219641),at=[[B,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[B,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[N,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[N,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[B,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[B,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[B,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[K,X]of at){let ot=K;for(const[O,tt]of X){const nt=$(O,tt,v(Y,.355,.452));H(ot,nt,ot===K?.016:.01,.007);for(let ht=0;ht<8;ht++){const ut=ot.clone().lerp(nt,(ht+.5)/8),[dt]=O0(Ot,ut.x,ut.z),bt=v(Y,-.132,.205),pt=$(dt+v(Y,-.094,.094),Math.max(Math.abs(dt)<.6?2.56:0,ut.y+bt),v(Y,.367,.592));H(ut,pt,.004,.0015);const vt=new lt;for(let xt=0;xt<Math.round(24*P);xt++)vt.lerpVectors(ut,pt,st()),I0(h,vt.x,vt.y,vt.z,v(st,.32,2.7),xt*2.4,st()*6,v(st,.046,.091),le(st).multiplyScalar(v(st,.86,1.72)));if(Y()<.17)for(let xt=0;xt<6;xt++)vt.lerpVectors(ut,pt,v(st,.7,1)),I0(m,vt.x,vt.y,vt.z,st()*6,st()*6,st()*6,v(st,.026,.051),us(st))}ot=nt}}}{const T=Kt(22872196),D=new Gs(1,7),$=D.getAttribute("position"),H=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<$.count;O++){const tt=$.getX(O),nt=$.getY(O),ht=$.getZ(O),ut=.014*Math.sin(13*tt+9*ht+8*nt),dt=H(nt),bt=.068*Math.sin(5*tt+1.7*ht)+.044*Math.cos(8*ht-3*tt),pt=.86+.545*dt+(.5+.5*dt)*bt,vt=ie.smoothstep(dt,-.96,-.08),xt=ie.smoothstep(pt,.427,.62),kt=xt*ie.smoothstep(tt,-.14,.75),Tt=1.145+.125*vt+H(tt)*(.47+.111*vt+ut-.055*dt*dt)+kt*(.269-.062*dt+.026*Math.cos(8*ht+4*nt)),jt=-.56-.04*vt+H(ht)*(.291+.024*vt+ut-.052*dt*dt)-xt*(.042+.029*Math.max(0,-ht))-.026*kt,[Gt,Pt]=ft(Ot,Tt,jt);$.setXYZ(O,Gt,pt,Pt)}D.computeVertexNormals(),i.push(D);const V=new lt,J=new lt,N=O=>{const tt=3*Math.floor(O()*$.count/3);V.fromBufferAttribute($,tt).lerp(J.fromBufferAttribute($,tt+1),O()),V.lerp(J.fromBufferAttribute($,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*P);O++){if(N(T),V.y<.522)continue;const tt=ie.smoothstep(V.y,.34,1.4),nt=le(T,2).multiplyScalar(v(T,.75,1.46)+tt*.69);I0(h,V.x,V.y,V.z,v(T,.12,2.36),O*2.4,T()*6.28,v(T,.052,.082),nt)}const B=Kt(22872143),U=Kt(21962328);for(let O=0;O<38;O++){const tt=.783+.835*(O+B())/38,nt=.303*ie.smoothstep(tt,1.4,1.61),ht=.815+.0635*Math.floor(O/3),ut=-.81-.079*(ht-.775),[dt,bt]=ft(Ot,ht,ut),[pt,vt]=ft(Ot,ht+.018*Math.sin(31*ht),ut-.019),xt=.453+.012*Math.sin(22*ht);O%3===0&&E(dt,.349,bt,pt,xt,vt,.009,.006);const kt=tt+nt+v(B,-.07,.117),[Tt,jt]=ft(Ot,kt,v(B,-.968,-.922)),Gt=v(B,.524,.736),Pt=-1.04-.18*ie.smoothstep(tt,.82,1.58)+.265*ie.smoothstep(tt+nt,1.4,1.54),[Rt,r0]=ft(Ot,tt+nt+v(U,-.055,.05),Pt+v(U,.008,.083)),Xt=v(U,.465,.505);E(pt,xt,vt,Rt,Xt,r0,.004,.003),E(Rt,Xt,r0,Tt,Gt,jt,.003,.002);for(let k0=0;k0<Math.round(37*P);k0++){const Q0=B(),g0=le(B,B()<.44?2:0).multiplyScalar(v(B,.82,1.51)),D0=Q0<.43?Q0/.43:(1-Q0)/.57,W0=Xt+D0*((Q0<.43?xt:Gt)-Xt);I0(u,Rt+D0*((Q0<.43?pt:Tt)-Rt),W0,r0+D0*((Q0<.43?vt:jt)-r0),v(B,.31,2.24),k0*2.4,B()*6,Math.min(.82*(W0-.425),v(B,.043,.079)),g0)}}const Y=Kt(25402196),st=Kt(21962286);for(let O=0;O<340;O++){N(st);const[tt,nt]=O0(Ot,V.x,V.z);if(V.y<.76||tt>.89||nt>-.51)continue;const[ht,ut]=ft(Ot,Math.max(.592,tt-v(st,.08,.175)),nt-.066),dt=V.y+v(st,-.018,.131);E(V.x,V.y,V.z,ht,dt,ut,.005,.002);for(let bt=0;bt<Math.round(15*P);bt++){const pt=st();I0(u,V.x+(ht-V.x)*pt,V.y+(dt-V.y)*pt,V.z+(ut-V.z)*pt,v(st,.27,2.1),bt*2.4,st()*6,v(st,.045,.073),le(st,2))}if(O%2)for(let bt=0;bt<5;bt++)I0(u,ht,dt,ut,st()*6,bt*2.4,st()*6,v(st,.023,.045),le(Y,2))}const at=Kt(21962327);for(let O=0;O<192;O++){N(at);const[tt,nt]=O0(Ot,V.x,V.z);if(V.y<.55||nt>-.77&&V.y<1.25)continue;const[ht,ut]=ft(Ot,tt+v(at,-.024,.024),Math.max(-1.023,nt-(nt<-.77?.044:.016))),dt=V.y+v(at,.012,.061);E(V.x,V.y,V.z,ht,dt,ut,.004,.002);const bt=3+Math.floor(at()*4),pt=nt<-.83&&tt>.89&&dt>.77&&dt<1.24&&(tt>1.58||O%2===0),vt=Math.abs(tt-.85)<.035&&dt>1.3&&dt<1.4&&nt>-.86&&nt<-.68||Math.abs(tt-1.71)<.08&&dt>1.37&&nt>-.8&&nt<-.71;for(let xt=0;xt<bt;xt++){const kt=v(at,.68,1.25),Tt=pt?new z0(.49*kt,.63*kt,.99*kt):le(Y,2).multiplyScalar(kt);vt&&Tt.setRGB(.42*kt,.56*kt,.95*kt),I0(pt?p:u,ht,dt,ut,v(at,.15,2.45),xt*2.4+O,at()*6.28,v(at,.021,.044),Tt)}}const K=Kt(22872146),X=new a3,ot=new Ss;X.direction.set(Ot.cx,0,Ot.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[nt,ht]=ft(Ot,O+v(K,-.036,.051),-1.12);X.origin.set(nt,tt-.052,ht);let ut=1/0;for(let vt=0;vt<$.count;vt+=3)ot.setFromAttributeAndIndices($,vt,vt+1,vt+2),X.intersectTriangle(ot.a,ot.b,ot.c,!1,J)&&(ut=Math.min(ut,J.distanceTo(X.origin)));if(!Number.isFinite(ut))continue;X.at(ut,V);const[dt,bt]=ft(Ot,O,v(K,-1.026,-1.011));E(V.x,V.y,V.z,dt,tt,bt,.0038,.002);for(let vt=0;vt<8;vt++){const xt=(vt+K())*.096,kt=le(K,2).multiplyScalar(v(K,.83,1.38));I0(u,V.x+xt*(dt-V.x),V.y+xt*(tt-V.y),V.z+xt*(bt-V.z),v(K,.33,2.18),vt*2.4,K()*6,v(K,.029,.046),kt)}const pt=4+Math.floor(4*K());for(let vt=0;vt<pt;vt++){const xt=2.4*vt,kt=.025*Math.sqrt(vt/pt),[Tt,jt]=ft(Ot,O+kt*Math.cos(xt),-1.036),Gt=tt+kt*Math.sin(xt);E(dt,tt,bt,Tt,Gt,jt,.0016,.001);const Pt=v(K,.89,1.38);I0(p,Tt,Gt,jt,v(K,.69,1.84),v(K,-.43,1.44),xt,v(K,.016,.027),new z0(.46*Pt,.61*Pt,1.04*Pt))}}}const fi=new Gs(1,4);{const T=Ot,D=Kt(21962287),$=Kt(2287591),H=fi,V=H.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.66);for(let O=0;O<V.count;O++){const tt=V.getX(O),nt=V.getY(O),ht=V.getZ(O),ut=.018*Math.sin(7*tt+9*ht+5*nt),dt=1-.24*ie.smoothstep(nt,-.36,.91),[bt,pt]=ft(T,-1-.035*nt+J(tt)*(.251+ut)*dt,-.43+J(ht)*(.134+ut)*dt);V.setXYZ(O,bt,.815+J(nt)*(.462+ut)-.044*tt+.028*ht,pt)}H.computeVertexNormals(),i.push(H);const N=H.getAttribute("normal"),B=new lt,U=new lt,Y=new lt,st=new lt,at=new lt,K=new lt,X=new go,ot=new Ss;for(let O=0;O<V.count;O+=3){ot.setFromAttributeAndIndices(V,O,O+1,O+2),Y.fromBufferAttribute(N,O);const tt=-Y.x*T.cx-Y.z*T.cz,nt=.18+.82*ie.smoothstep(tt,-.45,.68),ht=Math.floor(ot.getArea()*nt*2950*Math.sqrt(P)+D());for(let ut=0;ut<ht;ut++){if(B.lerpVectors(ot.a,ot.b,D()).lerp(ot.c,1-Math.sqrt(D())),B.y<.458)continue;st.set(0,1,0),Math.abs(Y.y)>.94&&st.set(1,0,0),st.cross(Y).normalize().applyAxisAngle(Y,D()*Math.PI);const dt=ie.smoothstep(B.y+v(D,-.108,.108),.68,1.32),bt=ie.smoothstep(.55*Y.y+.36*tt+v($,-.42,.42),-.25,.93),pt=le(D,2).multiplyScalar(v(D,.58,1.12)+.72*bt+.19*dt);pt.r*=1.08+.34*bt,pt.b*=.61,B.y>1.17&&D()<.1&&pt.setRGB(.37,.13,.036);for(const vt of[-1,1]){at.copy(st).multiplyScalar(vt).applyAxisAngle(Y,v($,-.51,.51)).addScaledVector(Y,v(D,.26,1.08)),at.y+=v(D,-.27,.31)+.54*dt,at.normalize(),K.crossVectors(at,Y).normalize().applyAxisAngle(at,v(D,-.78,.78)),X.makeBasis(K,at,U.crossVectors(K,at));const xt=v(D,.03,.051+.007*dt)*(.93+.18*bt)*ie.smoothstep(B.y,.39,.49);X.scale(U.set(xt*v($,.68,1.05),xt,xt)).setPosition(B),u.add(X,pt.clone().multiplyScalar(v(D,.64,1.26)))}}}}if(it){const T=it.getAttribute("position"),D=new lt,$=new lt,H=new Ss,V=new lt,J=new lt,N=new lt,B=new go,U=Kt(246422651);for(let Y=0;Y<T.count;Y+=3){H.setFromAttributeAndIndices(T,Y,Y+1,Y+2).getNormal($);const st=$.x*ge.cx+$.z*ge.cz,at=$.x*ge.ax+$.z*ge.az,K=Math.floor(2380*Math.sqrt(P)*H.getArea()*Math.max(at,st,$.y,0)+U());for(let X=0;X<K;X++){D.lerpVectors(H.a,H.b,U()).lerp(H.c,1-Math.sqrt(U()));const[ot,O]=O0(ge,D.x,D.z);if(D.y<.164||O<-1.666||ot<-3.627)continue;const tt=le(U,2).multiplyScalar(v(U,1.05,1.84)+.39*Math.max(0,$.y));tt.r*=1.23,tt.b*=.78,V.set(0,1,0),Math.abs($.y)>.94&&V.set(1,0,0),V.cross($).normalize().applyAxisAngle($,U()*6.28).addScaledVector($,v(U,.25,.98)).normalize(),J.crossVectors(V,$).normalize().applyAxisAngle(V,v(U,-.63,.63)),B.makeBasis(J,V,N.crossVectors(J,V));const nt=Math.min(v(U,.059,.094),.88*(-O-.944));u.add(B.scale(N.set(1.18*nt,nt,nt)).setPosition(D),tt)}}}{const T=fi.getAttribute("position"),D=Kt(23272287),$=new Ss,H=new lt,V=new lt,J=new lt,N=new lt,B=new lt,U=new go;for(let Y=0;Y<T.count;Y+=3){if($.setFromAttributeAndIndices(T,Y,Y+1,Y+2).getNormal(V),Math.min($.a.y,$.b.y,$.c.y)>.52)continue;const st=Math.floor(5100*Math.sqrt(P)*$.getArea()+D());for(let at=0;at<st;at++){if(H.lerpVectors($.a,$.b,D()).lerp($.c,1-Math.sqrt(D())),H.y<.405||H.y>.52)continue;const[K,X]=O0(Ot,H.x,H.z);if(X>-.35)continue;const ot=Math.min(v(D,.049,.086),.78*(H.y-.388),.8*Math.min(K+1.37,-.63-K,X+.67,-.19-X));if(ot<.015)continue;const O=le(D,2).multiplyScalar(v(D,.95,1.65));O.r*=1.23,O.b*=.65,J.set(0,1,0).cross(V).normalize().applyAxisAngle(V,D()*6.28).addScaledVector(V,v(D,.33,1.26)),J.y+=.41,J.normalize(),N.crossVectors(J,V).normalize().applyAxisAngle(J,v(D,-.61,.61)),U.makeBasis(N,J,B.crossVectors(N,J)),u.add(U.scale(B.set(ot*1.12,ot,ot)).setPosition(H),O)}}}if(o0){const T=E1.walls.find(at=>at.id===gn.sign.wall),[D,$]=T.points,H=We(D,[$[0]-D[0],$[1]-D[1]]),V=T.height+.065,J=(at,K,X)=>{const[ot,O]=ft(H,at,K);return new lt(ot,V+X,O)},N=(at,K,X,ot)=>E(at.x,at.y,at.z,K.x,K.y,K.z,X,ot),B=J(.74,.34,.166);N(o0,B,.047,.029);const U=Kt(23282464),Y=Kt(24642540),st=new lt;for(let at=0;at<8;at++){const K=.448+.134*at,X=.108+.111*Math.sin(at*.44)+v(U,-.043,.041),ot=J(K,v(U,.043,.147),X);N(B,ot,.016,.007);for(let O=0;O<10;O++){const tt=O*2.4+v(U,-.52,.52),nt=v(U,-.11,.191),ht=J(K+.118*Math.sin(tt),-.066+.137*Math.cos(tt),Math.max(.089,X+nt));N(ot,ht,.004,.0018);const ut=nt>.058&&U()<.21,dt=Math.round(15*P);for(let bt=0;bt<dt;bt++){const pt=Math.sqrt((bt+Y())/dt);st.lerpVectors(ot,ht,pt);const vt=le(Y,2).multiplyScalar(v(Y,.75,1.49)*(.74+.53*pt));vt.r*=1.48,ut&&pt>.82&&vt.setRGB(.43,.083,.035);const xt=Math.min(.84*(st.y-V),v(Y,.061,.1)*Math.sqrt(.5/P));I0(u,st.x,st.y,st.z,v(Y,.29,2.22),tt+2.4*bt,v(Y,-.9,.9),xt,vt)}}}}{const T=Kt(29742363),D=Kt(22012972),$=(tt,nt,ht)=>{const[ut,dt]=ft(_0,tt,nt);return new lt(ut,ht,dt)},H=(tt,nt)=>tt+nt>2.45&&tt-nt<4.27||tt+nt>6.31&&tt-nt<8.11,V=new lt,J=Math.round(6+7*P);for(const tt of Ac){const nt=tt>6?.713:tt<3?.69:.644;for(const ht of[-.3,0,.3]){const ut=tt+ht,dt=H(ut,.32)?.968:1.015,bt=$(ut,dt,.316),pt=$(ut,dt,v(T,.363,.384)),vt=$(ut+v(T,-.033,.033),dt,v(T,.495,.527));E(bt.x,bt.y,bt.z,pt.x,pt.y,pt.z,.015,.012),E(pt.x,pt.y,pt.z,vt.x,vt.y,vt.z,.012,.007);const xt=v(T,.83,1.27),kt=nt+v(T,-.018,.023)+(ut>7.59?.084:0);for(const[Tt,jt,Gt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[kt,.975,2]]){const Pt=Tt<.48?pt:vt;for(const Rt of[-.154,-.052,.052,.154]){const r0=ut+Rt+v(T,-.022,.022),Xt=$(r0,jt+v(T,-.014,.014),Tt+v(T,-1,1)*(Gt?.031:.008));E(Pt.x,Pt.y,Pt.z,Xt.x,Xt.y,Xt.z,.0045,.0017);const k0=D()*Math.PI*2;for(let Q0=0;Q0<J;Q0++){V.lerpVectors(Pt,Xt,v(D,.59,1));const[g0,D0]=O0(_0,V.x,V.z),R0=H(g0,.17)?jt>1.1?.498-V.y:1.111-D0:1.34-D0,A0=.89*Math.min(D0-.797,R0),X0=v(D,.095,.133)*Math.pow(.5/P,.27),we=le(D,2).multiplyScalar(xt*(.77+.21*Gt)*v(D,.78,1.33));we.r*=1.27;const te=Gt?v(D,.61,1.98)-.14*Gt:v(D,.62,1.69);I0(u,V.x,V.y,V.z,te,k0+Q0*2.4,v(D,-.44,.44),Math.min(X0,A0,(V.y-.322)*(Gt?2.35:4.45)),we)}}}}}const N=(tt,nt,ht,ut,dt)=>{const bt=$(nt,ht,ut);return E(tt.x,tt.y,tt.z,bt.x,bt.y,bt.z,dt,dt*.72),bt},B=Kt(31722974),U=Kt(31712363),Y=(tt,nt,ht,ut,dt)=>{const bt=N(tt,nt,ht,ut,.014);for(let pt=0;pt<10;pt++){const vt=tt.clone().lerp(bt,v(B,.44,1)),[xt,kt]=O0(_0,vt.x,vt.z),Tt=pt*2.4+v(B,-.4,.4),jt=N(vt,xt+Math.cos(Tt)*dt,ie.clamp(kt+Math.sin(Tt)*.096,.948,H(xt,.32)?.961:1.159),vt.y+v(B,-.09,.155),.004),Gt=jt.y>1.41&&U()<.33,Pt=v(U,.109,.151)*(Gt?.82:1),Rt=v(U,.69,1.22),r0=7+Math.round(2*P);for(let Xt=0;Xt<r0;Xt++){const k0=Tt+(Xt+v(U,-.17,.17))*Math.PI*2/r0,Q0=Gt?le(U,2).multiplyScalar(1.63):new z0(.039,.095,.058);Q0.multiplyScalar(Rt*v(U,.78,1.25));const g0=v(U,1.05,2.07)-(Gt?.54:0);I0(g,jt.x,jt.y,jt.z,g0,k0,v(U,-.19,.19),Pt*v(U,.81,1),Q0)}}},st=N($(5.773,1.144,.316),5.773,1.144,.64,.047),at=N(st,6.045,.942,.918,.037),K=N(at,5.893,1.104,1.18,.028),X=N(K,5.985,1.077,1.57,.022),ot=N(at,6.264,.96,1.21,.025),O=N(ot,6.372,.951,1.568,.019);Y(st,5.59,1.079,.844,.134),Y(at,5.648,1.04,.939,.121),Y(K,5.664,1.096,1.369,.134),Y(X,5.728,1.109,1.765,.134),Y(X,6.111,1.026,1.685,.143),Y(O,6.243,.954,1.831,.132),Y(O,6.521,.958,1.725,.135),Y(ot,6.495,.948,1.324,.127),Y(ot,6.124,1.022,1.323,.141)}F0();for(const T of c0)T();const di=(T,D)=>Math.hypot(T-8.34,D-1.78)-.28,Yc=(T,D)=>T-6.46-.75*Math.max(0,D-2.4);(()=>{const T=Kt(3170755),D=Kt(3170756),$=(U,Y,st)=>{const[at,K]=ft(_0,-U,Y);return new lt(at,st,K)},H=(U,Y,st)=>(E(U.x,U.y,U.z,Y.x,Y.y,Y.z,st,st*.43),Y),V=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],J=Kt(3170180),N=Kt(3169075),B=new lt;for(const[U,Y,st]of V){const at=Y>2.2,K=H($(U,Y,-.009),$(U,Y,st*.21),.008),X=T()*Math.PI*2,ot=T()>.45,O=(tt,nt)=>Math.min(nt-1.185-.038*tt,Yc(tt,nt)*.8,di(tt,nt),3.36-nt,8.78-tt,at?nt-2.09:Math.hypot(7.28-tt,Math.max(0,1.66-nt))-.255);for(let tt=0;tt<12;tt++){const nt=X+tt*2.4,ht=v(N,.145,.224),ut=U+Math.cos(nt)*ht,dt=Y+Math.sin(nt)*ht;if(O(ut,dt)<.044)continue;const bt=H(K,$(.38*U+.62*ut,.38*Y+.62*dt,st*v(N,.28,.56)),.005),pt=H(bt,$(ut,dt,v(N,.016,.082)),.003),vt=Math.ceil(12*Math.sqrt(P));for(let xt=0;xt<vt;xt++){B.lerpVectors(bt,pt,(xt+N())/vt);const[kt,Tt]=O0(_0,B.x,B.z),jt=Math.min(.85*O(-kt,Tt),B.y+.024,v(N,.072,.127));if(jt<.023)continue;const Gt=le(N,2).multiplyScalar(v(N,.36,.73));Gt.g*=.79,I0(g,B.x,B.y,B.z,v(N,.75,2.61),nt+xt*2.4,N()-.5,jt,Gt)}}for(let tt=0;tt<10;tt++){const nt=X+tt*2.4,ht=U<7&&Y<1.68&&tt%3===1,ut=v(T,.128,.215)+(ht?.058:0),dt=U+ut*Math.cos(nt),bt=Math.max(6.53,at?dt:Math.min(ht?7.012:6.964,dt)),pt=Math.max(at?2.17:1.221+.038*bt,Y+ut*Math.sin(nt));if(di(bt,pt)<.087||Yc(bt,pt)<.095)continue;const vt=tt%3!==0,xt=st*v(T,vt?.84:.34,vt?1.09:.71)+(vt?.031:0),kt=H(K,$(bt,pt,xt),.0036);for(let Tt=0;Tt<13;Tt++){B.lerpVectors(K,kt,v(D,.19,vt?.93:.99));const[jt,Gt]=O0(_0,B.x,B.z),Pt=Math.min(O(-jt,Gt),B.y);if(Pt<=.018)continue;const Rt=le(D,1).multiplyScalar(v(D,.81,1.54));Rt.r*=1.61,Rt.g*=.81,Rt.b*=1.22,I0(g,B.x,B.y,B.z,v(D,.51,2.13),nt+Tt*2.4,v(D,-.65,.65),Math.min(.86*Pt,v(D,.082,.143)),Rt)}if(D()<(vt?ot?.97:.82:.45)){const Tt=(ot?new z0(1.35,.238,1.34):new z0(.89,.104,.91)).multiplyScalar(v(D,.78,1.04)),jt=v(D,.024,.037);I0(p,kt.x,kt.y,kt.z,v(D,.12,.66),nt,v(D,-.46,.46),jt,Tt.clone().multiplyScalar(.31));for(let Gt=0;Gt<4;Gt++){const Pt=nt+1.57*Gt,Rt=jt*.44,r0=ie.smoothstep(Math.cos(Pt+3*bt-2*pt),.12,.92),Xt=Tt.clone().lerp(new z0(1.92,.94,1.72),.86*r0);I0(p,kt.x+Rt*Math.sin(Pt),kt.y+.011,kt.z+Rt*Math.cos(Pt),v(J,.41,1.19),Pt,.25,jt*.66,Xt.multiplyScalar(v(J,.76,1.35)))}(ht||tt%4===1)&&J()>.29&&(B.lerpVectors(K,kt,v(J,.68,.83)),I0(p,B.x,B.y,B.z,v(J,.21,.73),nt,.35,v(J,.022,.034),Tt.clone().multiplyScalar(.68)))}}}})();{const T=Kt(31692207);for(const[D,$,H]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[V,J]=ft(_0,-D,$);E(V,-.018,J,V,.11,J,.083,.062);for(let N=0;N<33;N++){const B=N/32,U=B*1.42+v(T,.12,.24),Y=N*2.4,st=_0.cx*Math.sin(Y)+_0.cz*Math.cos(Y),at=-_0.ax*Math.sin(Y)-_0.az*Math.cos(Y),K=Math.min(st<0?($-2.13)/-st:1,at<.75*Math.max(st,0)?Yc(D,$)/(.75*Math.max(st,0)-at):1),X=Math.min(H*v(T,.81,1.06),K*.81);Ps.set(U,Y,v(T,-.24,.24),"YXZ"),zo.compose(as.set(V,.104-.06*B,J),Cs.setFromEuler(Ps),Lo.set(X*1.94,X,X));const ot=new z0(.126,.227,.181).lerp(new z0(.095,.12,.048),B**3);d.add(zo,ot.multiplyScalar(v(T,.68,1.34)))}}}{const T=Kt(220654),D=Kt(220454),$=(B,U,Y)=>(E(B.x,B.y,B.z,U.x,U.y,U.z,Y,Y*.5),U),H=new lt,V=(B,U,Y=!1,st=1)=>{$(B,U,.004);const at=D()*Math.PI*2,K=Math.ceil(5*Math.sqrt(P));for(let X=0;X<K;X++){H.lerpVectors(B,U,(X+.55)/K);for(let ot=0;ot<3;ot++){const O=le(D,2).multiplyScalar(st*v(D,.86,1.48));O.r*=1.18,I0(h,H.x,H.y,H.z,v(D,.51,1.83),at+2.094*ot+1.04*X,v(D,-.54,.54),v(D,.075,.138),O)}}if(Y){const X=new z0(.85,.046,.068);for(let ot=0;ot<4;ot++)H.lerpVectors(B,U,1-.053*ot),I0(p,H.x,H.y,H.z,v(D,.4,1.6),at+2.4*ot,.18,v(D,.023,.035),X.clone().multiplyScalar(v(D,.81,1.25)))}},{inset:J,height:N=.9}=nc;for(const B of nc.edges){const{len:U,point:Y}=dn[B],st=U-(B===2?.7:B===8?1.06:.18);for(let at=B===4?.7:.25;at<st;at+=v(T,.12,.28)){const[K,X]=Y(at,J+v(T,-.16,.16)),ot=new lt(K,Ho+N-.17,X),O=B===6?U-at:B===7?at:2,tt=.27+.73*ie.smoothstep(O,.17,.98),nt=(B===2&&at>.52?.26:.15)*T(),ht=$(ot,ot.clone().add(new lt(.03,(.16+nt)*tt,.01)),.009);for(let ut=0;ut<6;ut++){const dt=ut*2.4+at,bt=ut%2===0,pt=bt?ot.clone().lerp(ht,.26+.1*ut):ht,vt=pt.clone().add(new lt(.13*Math.cos(dt),(v(T,.04,.19)+(bt?.06:0))*tt,.13*Math.sin(dt)));V(pt,vt,!1,bt?.66:.93)}}}for(const B of Yo.shrubs){if(B.kind!=="oleander")continue;const[U,Y]=B.at,st=B.scale,at=new lt(U,Ho-.02,Y);for(let K=0;K<11;K++){const X=K*2.4,ot=st*v(T,.06,.36),O=$(at,new lt(U+ot*Math.cos(X),Ho+st*v(T,.89,1.33),Y+ot*Math.sin(X)),.017);R(O.x,O.y,O.z,.16*st,1.15);for(let tt=0;tt<12;tt++){const nt=X+tt*2.4,ht=st*v(T,.09,.27),ut=O.clone().add(new lt(ht*Math.cos(nt),st*v(T,.05,.3),ht*Math.sin(nt)));V(O,ut,T()<.14)}}}for(const B of[2,4]){const{point:U,len:Y}=dn[B],st=Kt(220600+B),at=(K,X,ot)=>{const[O,tt]=U(B===2?Y-K:K,J+X);return new lt(O,Ho+ot,tt)};for(let K=0;K<15;K++){const X=K*2.4,ot=.2+.046*K,O=$(at(.62,0,ot-.09),at(.5,.14*Math.sin(X),ot+.052),.008);for(let tt=0;tt<6;tt++){const nt=ot+v(st,.08,.23);V(O,at(v(st,.43,.55),v(st,-.21,.21),nt))}}}}{const T=Kt(22060409),D=Kt(22060410),$=(pt,vt,xt,kt)=>{const[Tt,jt]=dn[pt].point(vt,xt);return new lt(Tt,Ho+kt,jt)},H=(pt,vt,xt)=>(E(pt.x,pt.y,pt.z,vt.x,vt.y,vt.z,xt,xt*.65),vt),V=new z0(.75,.031,.038),J=new z0(.51,.57,.96),N=(pt,vt,xt,kt,Tt)=>{H(pt,vt,.0045);const jt=Math.ceil(5*Math.sqrt(P)),Gt=new lt,Pt=le(D,D()<.55?2:1).multiplyScalar(v(D,.79,1.46));Pt.r*=1.31,Pt.g*=.77;for(let Rt=0;Rt<jt;Rt++){Gt.lerpVectors(pt,vt,(Rt+.7)/jt);for(const r0 of[-1,1])I0(u,Gt.x,Gt.y,Gt.z,kt+v(D,-.46,.46),xt+r0*v(D,.31,1.22),v(D,-.55,.55),v(D,.068,.099),Pt.clone().multiplyScalar(v(D,.83,1.32)));Tt&&Rt>=jt-3&&I0(p,Gt.x,Gt.y,Gt.z,v(D,.64,1.66),xt+v(D,-1.3,1.3),Rt*1.4,v(D,.025,.046),Tt)}};for(const[pt,vt,xt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:kt,dz:Tt}=dn[pt],jt=Math.atan2(-Tt,kt),Gt=$(pt,vt,.43,v(T,.27,.51)),Pt=H(Gt,$(pt,vt,.075,v(T,.213,.285)),.011),Rt=v(T,-.074,.074),r0=H(Pt,$(pt,vt+Rt,-.104,.182),.008);for(const Xt of[-1,0,1]){const k0=vt+Rt+Xt*v(T,.062,.126),Q0=.06+xt+(Xt===0?0:v(T,.015,.074));N(r0,$(pt,k0,-.15,Q0),jt+Xt*.75,v(T,1.43,2.46)+(.075-xt)*4)}}const B=Yo.shrubs.find(pt=>pt.id==="np-terrace-oleander-1"),[U,Y]=B.at,st=Kt(22061125),at=new lt(U,Ho-.02,Y);for(let pt=0;pt<11;pt++){const vt=pt*2.4,xt=v(st,.1,.355),kt=v(st,1.31,1.87),Tt=(Rt,r0)=>new lt(U+Rt*Math.cos(vt),Ho+r0,Y+Rt*Math.sin(vt)),jt=H(at,Tt(xt*.45,.79),.023),Gt=H(jt,Tt(xt,kt-.3),.015),Pt=H(Gt,Tt(xt*.91,kt),.009);for(let Rt=0;Rt<12;Rt++){const r0=Gt.clone().lerp(Pt,Rt/11),Xt=vt+Rt*2.4,k0=v(st,.1,.207),Q0=r0.clone().add(new lt(k0*Math.cos(Xt),v(st,.033,.208),k0*Math.sin(Xt)));N(r0,Q0,Math.PI/2-Xt,v(st,.46,1.53),Rt>5&&st()<.26?V:void 0)}}const K=dn[16],X=Math.atan2(K.dz,-K.dx),ot=(pt,vt,xt=.32)=>$(16,K.len+pt,xt,vt);let O=ot(.37,-.02);const tt=Kt(22060438);for(let pt=1;pt<=11;pt++){const vt=1.91*(pt+v(tt,-.23,.16))/11,xt=O;O=H(xt,ot(.37+.063*Math.sin(pt*1.6),vt),.026-.0014*pt);for(let kt=0;kt<5;kt++){const Tt=(pt*5+kt)*2.4,jt=v(tt,.68,1),Gt=xt.clone().lerp(O,v(tt,.08,.97)),Pt=.37+.215*jt*Math.cos(Tt),Rt=.39+.133*jt*Math.sin(Tt),r0=Math.min(1.95,Gt.y-Ho+v(tt,.06,.26)),Xt=ot(Pt,r0,Rt);N(Gt,Xt,X+Tt,.81);for(const k0 of[-1,1]){const Q0=ot(Pt+k0*v(tt,.036,.084),Math.min(2.04,r0+v(tt,-.075,.174)),Rt+v(tt,-.035,.047));N(Xt,Q0,X+Tt+k0*.83,v(tt,.48,1.88),pt>3&&tt()<.44?J:void 0)}}}for(let pt=1;pt<=9;pt++){const vt=.37-.16*pt;O=H(O,ot(vt,2.025+.024*Math.sin(pt)),.011);for(let xt=0;xt<5;xt++){const kt=ot(vt+v(T,-.11,.08),v(T,1.78,2.04),v(T,.285,.47));N(O,kt,X+v(T,-1.51,1.51),2.16,T()<.24?J:void 0)}}const nt=Kt(22060960),ht=Kt(22060961),ut=ot(.54,-.025,.59),dt=new z0(.93,.92,.92);for(const[pt,vt,xt,kt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Tt=H(ut,ot(pt,vt,xt),.012+.018*kt);R(Tt.x,Tt.y,Tt.z,kt*.72,1.23);const jt=v(nt,-.087,.085);for(let Gt=0;Gt<17;Gt++){const Pt=Gt*2.4+vt*7,Rt=v(nt,-.6,1),r0=kt*Math.sqrt(1-Rt*Rt)*v(nt,1.04,1.38),Xt=ot(pt+r0*Math.cos(Pt)+jt*Rt,vt+kt*Rt*1.38,xt+r0*Math.sin(Pt)),k0=vt>.36&&nt()<(vt>1?.64:.29);if(N(Tt,Xt,X+Pt,v(nt,.48,1.54),k0?nt()<.35?dt:J:void 0),k0&&Rt>-.35){const Q0=Xt.clone().sub(Tt).normalize(),g0=ht()<.42?4:2;for(let D0=0;D0<g0;D0++){const W0=Pt+D0*2.4,R0=Xt.clone().addScaledVector(Q0,v(ht,.024,.041));R0.x+=.021*Math.cos(W0),R0.z+=.021*Math.sin(W0),R0.y+=v(ht,-.012,.012),H(Xt,R0,.0018),I0(p,R0.x,R0.y,R0.z,v(ht,.62,1.63),W0,v(ht,-.55,.55),v(ht,.028,.042),ht()<.49?dt:J)}}}}const bt=Kt(22040670);for(const{joint:pt,side:vt,node:xt}of C0){const kt=pt.y>3.81,Tt=pt.y<2.87,jt=vt<0?.024:-.114,Gt=H(pt,xt(jt,pt.y+.063,.28),.013);if(kt||Tt){const Pt=H(Gt,xt(.16,pt.y+.034,.47),.009),Rt=kt?.134:.107;R(Pt.x,Pt.y,Pt.z,Rt,.92);for(let r0=0;r0<19;r0++){const Xt=r0*2.4,k0=xt(.21+.162*Math.cos(Xt),pt.y+v(bt,-.034,.144),.52+.172*Math.sin(Xt));N(Pt,k0,Xt,v(bt,.5,1.79))}}for(let Pt=0;Pt<12;Pt++){const Rt=v(bt,-.052,.207),r0=kt||Tt?v(bt,.064,.42):jt+v(bt,-.032,.022),Xt=xt(r0,pt.y+Rt,v(bt,.35,.62));H(Gt,Xt,.005);const k0=Math.ceil(8*Math.sqrt(P)),Q0=(kt||pt.y>3.46||Tt)&&bt()<(kt?.72:.28),g0=Pt*2.4;for(let D0=0;D0<k0;D0++){const W0=Gt.clone().lerp(Xt,(D0+.72)/k0);I0(u,W0.x,W0.y,W0.z,v(D,.48,1.91),g0+2.4*D0,v(D,-.63,.63),v(D,.058,.088),le(D,1)),D0%2===0&&I0(u,W0.x,W0.y,W0.z,v(D,.9,2.19),g0+2.4*D0+Math.PI,v(D,-.55,.55),v(D,.059,.087),le(D,2)),Q0&&D0>=k0-3&&I0(m,W0.x,W0.y,W0.z,D()*6,g0+2.4*D0,D()*6,v(D,.04,.059),us(D))}}}}const pi=new yo(De.geo,t.leaves),ui=new yo(De.geo,t.leaves),mi=new yo(Jf(),t.bracts,!1),H1=new yo(new Gs(1),t.bracts,!1),ql=(T,D,$,H)=>{const V=new on().setFromEuler(new y2(D,$,0,"YXZ")),J=T.x*11+T.z*7,N=(B,U,Y,st,at,K,X,ot,O)=>{as.set(U,Y,st).multiplyScalar(H).applyQuaternion(V).add(T),Cs.setFromAxisAngle(Lo.set(0,1,0),at).premultiply(V),B.add(zo.compose(as,Cs,Lo.set(K,X,ot).multiplyScalar(H)),O)};N(p,0,.11,0,J,.29,.2,.29,new z0(.187,.004,.018));for(let B=0;B<5;B++){const U=J+B*Math.PI*2/5,Y=Math.sin(3*U);N(mi,0,0,0,U,.953+.047*Y,.95+.21*Math.cos(U),.98+.063*Y,new z0(.8,.017,.032).multiplyScalar(.93+.21*Y))}N(H1,0,.016,0,0,.143,.097,.143,new z0(.18,.003,.012)),N(H1,0,.397,0,0,.046,.47,.046,new z0(.97,.12,.043));for(let B=0;B<12;B++){const U=J+B*2.4;N(H1,.053*Math.sin(U),.52+B*.021,.053*Math.cos(U),U,.042,.049,.055,B>9?new z0(1.26,.13,.034):new z0(1.42,.77,.088))}};for(const[T,D]of W1.entries()){const $=G?.8:P,H=Kt(31692017+T),V=Pt=>.29+.71*ie.smoothstep(Pt,.55,1.13),J=Kt(31692207+T),N=Kt(22073169+T),B=Kt(31691701+T),U=Kt(3169123+T),Y=new lt,st=new lt,at=new lt,K=D.map(([Pt,Rt])=>new lo(Pt,Rt)),X=K.slice(1).map((Pt,Rt)=>Pt.clone().sub(K[Rt]).normalize()),ot=K.map((Pt,Rt)=>{const r0=X[Math.max(Rt-1,0)],Xt=X[Math.min(Rt,X.length-1)],k0=1/(1+r0.dot(Xt));return new lo(-r0.y-Xt.y,r0.x+Xt.x).multiplyScalar(k0)}),O=[{p:K[0],offset:ot[0],s:0}];let tt=0;for(let Pt=0;Pt<X.length;Pt++){const Rt=K[Pt].distanceTo(K[Pt+1]),r0=Math.ceil(Rt/.094);for(let Xt=1;Xt<=r0;Xt++)O.push({p:K[Pt].clone().lerp(K[Pt+1],Xt/r0),offset:ot[Pt].clone().lerp(ot[Pt+1],Xt/r0),s:tt+Rt*Xt/r0});tt+=Rt}const nt=Kt(31690344+T),ht=Array.from({length:Math.ceil(tt/.54)+2},()=>nt()),ut=O.map(({s:Pt})=>{const Rt=Pt/.54,r0=Math.floor(Rt),Xt=ie.lerp(ht[r0],ht[r0+1],ie.smoothstep(Rt-r0,0,1));return{open:Xt,height:.491+Xt**3*(T?.104:.152)+v(nt,-.014,.024),lean:v(nt,-.025,.025)}}),dt=Kt(31690917+T),bt=Kt(31690918+T),pt=(Pt,Rt,r0,Xt)=>E(Pt.x,Pt.y,Pt.z,Rt.x,Rt.y,Rt.z,r0,Xt,k);for(let Pt=1;Pt<O.length;Pt+=2+Math.floor(3*dt())){const{p:Rt,offset:r0,s:Xt}=O[Pt],k0=r0.clone().normalize(),Q0=(X0,we,te)=>{const J0=ie.clamp(X0,-Xt-.038,tt-Xt+.038);return new lt(Rt.x+J0*k0.y+we*k0.x,te,Rt.y-J0*k0.x+we*k0.y)},g0=Q0(0,v(dt,-.072,.072),.442),D0=Q0(v(dt,-.057,.057),v(dt,-.082,.082),v(dt,.5,.6)),W0=v(dt,.025,.041);pt(g0,D0,W0,W0*.84);const{open:R0,height:A0}=ut[Pt];for(let X0=0;X0<5;X0++){const we=X0*2.4+Xt+v(dt,-.52,.52),te=Math.sin(we),J0=Math.cos(we),N0=Q0(te*.146,J0*.138,v(dt,.558,.711)),ae=Q0(te*.251,J0*.164,v(dt,.946,1.075));pt(D0,N0,W0*.53,.011),pt(N0,ae,.011,.006);const $0=Q0(te*.32-J0*.091,J0*.22+te*.063,Math.max(.539,A0+v(bt,-.04,.226)));pt(N0,$0,.009,.004);for(let ve=0;ve<2;ve++){const xe=N0.clone().lerp($0,v(bt,.48,1)),ne=v(bt,.155,.262)*(ve===0||J0>0?1:-1),be=te*.287+v(bt,-.19,.18),ke=Q0(be,ne,Math.max(.515,$0.y+v(bt,-.166,.123)));if(pt(xe,ke,.005,.002),bt()<R0*.37)continue;const Ce=Math.ceil((16-5*R0)*Math.sqrt($));for(let Fe=0;Fe<Ce;Fe++){const to=xe.clone().lerp(ke,v(bt,.29,1)),_o=Math.min(to.y-.468,v(bt,.061,.103)),Po=v(bt,.48,2.79),$o=bt()-.5,ns=le(bt,2).multiplyScalar(v(bt,.18,.47)).lerp(new z0(.036,.039,.027),.41);if(G){const Hn=-(k0.x*_0.ax+k0.y*_0.az)*ne;if(H()>(Hn>.02?1:.61))continue;ns.multiplyScalar(V(to.y))}I0(u,to.x,to.y,to.z,Po,we+Fe*2.4,$o,_o,ns)}}}}const vt=new Zo(2,2,2,O.length-1,8,8).toNonIndexed(),xt=vt.getAttribute("position"),kt=new Float32Array(xt.count);for(let Pt=0;Pt<xt.count;Pt++){const Rt=Math.round((xt.getX(Pt)+1)*.5*(O.length-1)),{p:r0,offset:Xt,s:k0}=O[Rt],Q0=.5*(xt.getY(Pt)+1),g0=xt.getZ(Pt),D0=Math.min(k0,tt-k0);kt[Pt]=D0;const W0=1-ie.smoothstep(D0,0,.32),R0=ie.smoothstep(Q0,0,.28),{height:A0,lean:X0,open:we}=ut[Rt],te=A0+.042*g0*g0+g0*(X0+.034*we),J0=.134+X0*(1-Q0)+R0*(.109+.015*Math.sin(8*k0+2*g0)+.012*Math.sin(25*k0+9*Q0)-.029*Q0**7),N0=J0*Math.sqrt(Math.max(0,1-g0*g0))*W0,ae=(T===0&&k0<tt*.5?.098:.153)*(1-ie.smoothstep(D0,0,.68)),$0=k0<tt*.5?ae-N0:N0-ae,ve=k0<tt*.5?X[0]:X[X.length-1],xe=1.382+.031*Math.sin(3.42*k0+T)+.022*Math.cos(10*k0+g0)-.054*g0**6-.046*W0;xt.setXYZ(Pt,r0.x+ve.x*$0+Xt.x*g0*J0,te+(xe-te)*Q0,r0.y+ve.y*$0+Xt.y*g0*J0)}vt.computeVertexNormals(),i.push(vt);const Tt=new Ss,jt=new lt,Gt=new lt;for(let Pt=0;Pt<xt.count;Pt+=3){Tt.setFromAttributeAndIndices(xt,Pt,Pt+1,Pt+2),Tt.getNormal(jt);const Rt=-(jt.x*_0.ax+jt.z*_0.az),r0=Rt>.63&&Math.abs(jt.y)<.69&&Math.min(kt[Pt],kt[Pt+1],kt[Pt+2])>.28,Xt=Math.floor(Tt.getArea()*(jt.y<-.6||Rt<-.33?154:694)*$+J());for(let k0=0;k0<Xt;k0++){Gt.lerpVectors(Tt.a,Tt.b,J()).lerp(Tt.c,1-Math.sqrt(J()));const Q0=.5+.3*Math.sin(4*Gt.x+6*Gt.z)+.2*Math.cos(10*Gt.z+7*Gt.x),g0=Math.sin(14*Gt.x+7*Gt.z-13*Gt.y),D0=J()<.067+.12*Q0+.163*Math.max(0,jt.y),W0=je(Gt,D0,J(),!0),R0=r0?mo(Gt):0;W0.multiplyScalar((.27+.47*Gt.y)*(.52+.86*Q0)*(.92+.15*g0)*(1-.44*R0));const A0=r0?Math.cos(8*Gt.x-10*Gt.z+5*Gt.y)*Math.sin(14*Gt.y+6*Gt.z):0,X0=(D0?.84:1.79)+.44*g0+v(J,-.61,.61)+A0*.45,we=Math.atan2(jt.x,jt.z)+.78*g0+v(J,-.89,.89),te=Math.min(Gt.y-.47,(D0?v(J,.028,.066):v(J,.039,.087))*(1-.39*R0)),J0=v(J,-.93,.93);if(G&&W0.multiplyScalar(V(Gt.y)),(!G||D0||Rt>.43||jt.y>.46||H()<.36)&&I0(Rt>.43||D0?De:u,Gt.x,Gt.y,Gt.z,X0,we,J0,te,W0),r0&&Gt.y>.604&&Gt.y<1.34){Gt.y>.68&&Gt.y<1.23&&U()<.048+.19*R0&&o1(Gt,jt,!0,U);const N0=B()<.5?-1:1,ae=B()<.41?2:1;for(let $0=0;$0<ae;$0++){const ve=N0*($0?-1:1)*v(B,1.08,2.77);Y.set(0,1,0).projectOnPlane(jt).normalize().applyAxisAngle(jt,ve).addScaledVector(jt,v(B,.44,.91)).normalize(),st.crossVectors(Y,jt).normalize().applyAxisAngle(Y,v(B,-.52,.52)),at.crossVectors(st,Y);const xe=v(B,.044,.093)*(1-.47*R0)*(1+.21*A0);zo.makeBasis(st,Y,at).scale(Lo.set(xe*v(B,.76,1.34),xe,xe*(1+.38*g0))).setPosition(Gt);const ne=je(Gt,B()<.11,B(),!0);if(G){if($0&&xe<.079)continue;ne.multiplyScalar(V(Gt.y))}pi.add(zo,ne.multiplyScalar((.38+.4*Gt.y)*(.61+.67*Q0)*(1-.37*R0)))}}if(r0&&Gt.y>.68&&Gt.y<.87&&Qe()<.12+.23*A0){const N0=new lt(jt.x*.47,-1,jt.z*.47).addScaledVector(new lt(jt.z,0,-jt.x),v(Qe,-.69,.69)).normalize(),ae=Gt.clone().addScaledVector(N0,v(Qe,.068,.139));pt(Gt,ae,.0033,.0012);for(let $0=0;$0<6;$0++){const ve=Gt.clone().lerp(ae,($0+1)/6),xe=N0.clone().applyAxisAngle(jt,($0%2?1:-1)*v(Qe,.24,1.36)),ne=xe.clone().cross(jt).normalize().applyAxisAngle(xe,v(Qe,-.67,.67)),be=Math.min(v(Qe,.042,.086),(ve.y-.478)*.88);zo.makeBasis(ne,xe,ne.clone().cross(xe)).scale(Lo.set(be*v(Qe,.84,1.18),be,be)).setPosition(ve),ss.add(zo,je(ve,!1,Qe(),!0).multiplyScalar(G?.78*V(ve.y):.78))}}if(!T&&Gt.y>1.09&&jt.y>.26&&N()<.008){const N0=Gt.clone().addScaledVector(jt,.065),ae=Math.atan2(jt.x,jt.z),$0=new lt(Math.cos(ae),0,-Math.sin(ae)),ve=Gt.clone().lerp(N0,.48).addScaledVector($0,.009);pt(Gt,ve,.005,.004),pt(ve,N0,.004,.003);for(const xe of[-1,1]){const ne=ve.clone().addScaledVector($0,.023*xe).addScaledVector(jt,.011);pt(ve,ne,.0027,.0014),I0(ui,ne.x,ne.y,ne.z,1.29,ae+xe*1.24,.18*xe,.043,new z0(.092,.137,.046))}ql(N0,v(N,.48,1.37),ae,v(N,.044,.062))}}}}{const T=We([-165.46,31.77],[3.83,-2.46]),D=(st,at,K,X)=>[...O0(T0,...ft(T,st,-K)),at,X],$=It([D(3.49,js-.01,.289,.052),D(3.63,.91,.291,.045),D(3.71,1.31,.248,.039),D(3.96,1.77,.24,.046),D(3.86,2.11,.225,.037),D(3.73,2.48,.254,.043),D(3.38,2.68,.29,.031),D(3.11,2.77,.291,.027),D(2.86,2.79,.281,.023),D(2.72,2.96,.274,.019),D(2.23,3.04,.28,.015),D(1.9,3.18,.31,.009),D(1.47,2.95,.27,.004)]),H=Kt(31673169),V=Kt(31673170),J=(st,at,K)=>E(st.x,st.y,st.z,at.x,at.y,at.z,K,K*.48,k),N=$.getPoint(.25),B=It([[...O0(T0,N.x,N.z),N.y,.034],D(4.11,1.98,.182,.029),D(4.16,2.26,.192,.026),D(4.01,2.53,.243,.022),D(3.86,2.81,.269,.019),D(3.49,3.01,.291,.016),D(3.16,3.24,.312,.012),D(2.64,3.14,.29,.008),D(2.01,3.28,.32,.005)]),U=Kt(31672207),Y=Kt(3167391);for(const[st,at]of[[$.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[$.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[B.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[$.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const K=It([[...O0(T0,st.x,st.z),st.y,.019],...at.map(([X,ot,O],tt)=>D(X,ot,O,.016-.003*tt))]);for(let X=0;X<13;X++){const ot=K.getPoint((X+.6)/13),[O,tt]=O0(T,ot.x,ot.z),[nt,ht]=ft(T,Math.max(1.31,O+v(Y,-.225,.17)),tt-v(Y,.01,.178)),ut=new lt(nt,ot.y+v(Y,-.1,.236),ht);if(J(ot,ut,.005),!(X<3||Y()<.23))for(let dt=0;dt<Math.ceil(23*P);dt++){const bt=ot.clone().lerp(ut,v(Y,.23,1));I0(g,bt.x,bt.y,bt.z,v(Y,.55,2.6),dt*2.4+X,Y()-.5,v(Y,.056,.108),le(Y,1).multiplyScalar(v(Y,.58,1.16)))}}}It([D(3.57,js-.01,.329,.029),D(3.81,.91,.297,.023),D(3.92,1.24,.318,.02),D(3.9,1.58,.295,.026),[...O0(T0,N.x,N.z),N.y,.027]]);for(const[st,at]of[[N,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[N,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[$.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[B.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[$.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[$.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[$.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const K=st.y>2.4,X=It([[...O0(T0,st.x,st.z),st.y,K?.019:.008],...at.map(([ot,O],tt)=>D(ot,O,O>3.3?.448:.312,.004+(K?.014:.004)*(1-(tt+1)/at.length)))]);for(let ot=0;ot<at.length*2;ot++){const O=X.getPoint((ot+1)/(2*at.length)),[tt,nt]=O0(T,O.x,O.z),[ht,ut]=ft(T,Math.min(4.47,Math.max(K?1.27:3.58,tt+(ot%2?1:-1)*v(U,.095,.273))),nt-v(U,.043,.109)),dt=new lt(ht,Math.min(4.02,O.y+v(U,-.084,.23)),ut);if(J(O,dt,K?.006:.003),!K)continue;const bt=Math.ceil(14*P);for(let pt=0;pt<bt;pt++){const vt=O.clone().lerp(dt,(pt+.5)/bt);I0(u,vt.x,vt.y,vt.z,v(U,.43,2.5),ot+pt*2.4,U()*6,v(U,.054,.104),le(U,1).multiplyScalar(.73)),tt<1.72&&pt>=bt-4&&I0(m,vt.x,vt.y,vt.z,U()*6,pt*2.4,U()*6,v(U,.039,.064),us(U).multiplyScalar(.68))}}}for(const[st,at,K]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const X=B.getPoint(st),[ot,O]=O0(T,X.x,X.z),tt=(ht,ut,dt)=>{const[bt,pt]=ft(T,ot+ht,O-dt);return new lt(bt,Math.min(3.34,X.y+ut),pt)},nt=tt(.66*at,.45*K,.044);J(X,nt,.005);for(let ht=0;ht<6;ht++){const ut=tt(at+v(U,-.11,.11),K+v(U,-.13,.09),v(U,.05,.17));J(nt,ut,.003);for(let dt=0;dt<Math.ceil(9*P);dt++){const bt=nt.clone().lerp(ut,U());I0(h,bt.x,bt.y,bt.z,v(U,.78,2.4),dt*2.4+ht,U()*6.28,v(U,.067,.106),le(U,1))}if(st>.84)for(let dt=0;dt<5;dt++){const bt=ut.clone().lerp(nt,v(U,0,.29));I0(m,bt.x,bt.y,bt.z,U()*6,2.4*dt,U()*6,v(U,.041,.063),new z0(.58,.038,.171).multiplyScalar(v(U,.74,1.29)))}}}for(let st=0;st<22;st++){const at=$.getPoint(.46+.54*st/22),[K,X]=O0(T,at.x,at.z),ot=(ut,dt,bt)=>{const[pt,vt]=ft(T,Math.min(4.24,K+ut),X-bt);return new lt(pt,Math.min(3.36,at.y+dt),vt)},O=st%3===0?1:-1,tt=K>3.72?.21:.45,nt=ot(O*v(H,.04,.18),v(H,.055,.27),v(H,.025,.075));J(at,nt,.006);const ht=st>7&&H()<.35;for(let ut=0;ut<4;ut++){const dt=ot(O*v(H,.13,tt),v(H,K>3?.15:-.14,.52),v(H,.045,.171));J(nt,dt,.003);const bt=Math.ceil(10*P);for(let pt=0;pt<bt;pt++){const vt=nt.clone().lerp(dt,(pt+.72)/bt);I0(h,vt.x,vt.y,vt.z,v(V,.45,2.57),pt*2.4+st,V()*6.28,v(V,.064,.105),le(V,1)),ht&&pt>=bt-2&&I0(m,vt.x,vt.y,vt.z,V()*6,pt*2.4,V()*6,v(V,.033,.054),us(V))}}}}{const T=Kt(317029740),D=(at,K,X)=>{const[ot,O]=ft(_0,at,K);return new lt(ot,X,O)},$=(at,K,X)=>(E(at.x,at.y,at.z,K.x,K.y,K.z,X,X*.57),K),H=(at,K,X)=>{const ot=T()*Math.PI*2;for(let O=0;O<5;O++){const tt=X?new z0(.145,.196,.057):new z0(.04,.086,.041);I0(g,at.x,at.y,at.z,v(T,.68,2.19),ot+O*2.4,v(T,-.68,.68),K*v(T,.67,1.19),tt.multiplyScalar(v(T,.68,1.43)))}},V=(at,K,X)=>{const ot=at.clone().lerp(K,.58);ot.y+=.082,$(at,ot,.009),$(ot,K,.006);for(let O=0;O<9;O++){const tt=O<4?at.clone().lerp(ot,.19+.2*O):ot.clone().lerp(K,(O-4)*.25),nt=O*2.4+T(),ht=tt.clone().add(new lt(X*Math.cos(nt),v(T,-.105,.146),X*Math.sin(nt)));if($(tt,ht,.003),H(ht,.125,O>6),H(ht.clone().lerp(tt,.52),.103,!1),O<3||T()<.2)continue;const ut=new z0(v(T,.42,.78),.021,v(T,.3,.62));for(let dt=0;dt<Math.ceil(6*Math.sqrt(P));dt++){const bt=ht.clone().lerp(tt,v(T,0,.46));bt.x+=v(T,-.033,.033),bt.z+=v(T,-.032,.032),I0(m,bt.x,bt.y,bt.z,v(T,.33,2.66),dt*2.4,T()*6,v(T,.029,.055),ut.clone().multiplyScalar(v(T,.66,1.34)))}}},J=D(-.152,-1.31,2.285),N=D(.064,-1.128,2.62),B=D(-.205,-1.745,2.285);for(const[at,K,X]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])V(K<-1.69?B:J,D(at,K,X),.139);for(const[at,K,X]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])V(N,D(at,K,X),.115);V(D(.005,1.16,2.555),D(-.15,1.49,2.83),.15);for(let at=0;at<17;at++){const K=2.4*at,X=D(-.38,-1.79,.013),ot=$(X,D(-.44-.173*Math.cos(K),-1.79+.27*Math.sin(K),v(T,.119,.314)),.007);H(ot,.112,!0),H(ot.clone().lerp(X,.36),.1,!1)}const U=(at,K,X,ot,O)=>{const tt=D(at,K,X),nt=$(tt,D(at+.019,K-.035,X+.36*O),.023);for(let ht=0;ht<23;ht++){const ut=ht*2.4,dt=ot*v(T,.36,1),bt=D(at+dt*Math.sin(ut),K+dt*Math.cos(ut),X+O*v(T,.45,1));$(nt,bt,.006);for(let pt=0;pt<4;pt++)H(bt.clone().lerp(nt,.19*pt),.105,ht%4===0)}};U(-.49,-3.975,0,.276,.397),U(-.55,-4.53,0,.33,.534),U(-.43,-1.78,.015,.213,.295),U(1.255,1.077,.318,.138,.805),U(1.835,1.073,.318,.127,1.08),U(2.186,1.081,.318,.13,.916),V(B,D(-.345,-2.351,2.139),.123),V(B,D(-.426,-1.958,2.43),.154),V(N,D(.224,-.465,2.736),.099);const Y=Kt(3170175),st=(at,K,X)=>{const ot=at.clone().lerp(K,.61);ot.y+=v(Y,.024,.079),$(at,ot,.009),$(ot,K,.005);const O=Math.ceil(19*Math.sqrt(P));for(let tt=0;tt<O;tt++){const nt=ot.clone().lerp(K,Y()),ht=Math.min(nt.y-.51,v(Y,.043,.082)),ut=new z0(.058,.078,.043).multiplyScalar(v(Y,.27,.94));I0(De,nt.x,nt.y,nt.z,v(Y,1.37,2.66),X+v(Y,-1.25,1.25),Y()-.5,ht,ut)}};for(let at=0;at<9;at++){const K=-.52-.371*at,X=1.77+v(T,-.045,.045),ot=$(D(K,X,.455),D(K+.05,X-.026,.637),v(T,.021,.038));for(let O=0;O<(at===5?1:4);O++){const tt=D(K+v(Y,-.16,.1),v(Y,1.368,1.465),v(Y,.558,.686));st(ot,tt,Math.atan2(-_0.cx,-_0.cz))}for(let O=0;O<5;O++){const tt=D(K+v(T,-.2,.2),X+v(T,-.22,.24),v(T,.73,.88));$(ot,tt,.014),O%2===0&&H(tt,.078,!1)}}for(let at=0;at<5;at++){const K=1.57+at*.099,X=D(-3.55-.107*Math.sin(at*.79),K,.45),ot=$(X,D(-3.671,K+v(T,-.074,.074),v(T,.53,.608)),.028);for(let O=0;O<4;O++){const tt=$(ot,D(v(T,-3.88,-3.61),K+v(T,-.122,.122),v(T,.69,.79)),.016);O%2&&H(tt,.084,!1);const nt=(at+T())*Math.PI/5,ht=D(-3.6-.318*Math.sin(nt),1.775-.315*Math.cos(nt),v(T,.55,.68));$(ot,ht,.007),at!==2&&O%2&&st(ot,ht,Math.atan2(-_0.ax,-_0.az));const ut=Math.ceil((at===2?5:16)*Math.sqrt(P));for(let dt=0;dt<ut;dt++){const bt=ht.clone().lerp(ot,v(T,0,.56));I0(De,bt.x,bt.y,bt.z,v(T,.32,2.46),dt*2.4,T()-.5,Math.min(v(T,.056,.09),bt.y-.51),le(T,1).multiplyScalar(v(T,.37,.83)))}}}}for(const T of[pi,ui,ze,ss])for(let D=0;D<T.mats.length;D++)De.mats.push(T.mats[D]),De.cols.push(T.cols[D]);const vi=[0,2,3,0,3,4,0,4,5,0,5,6],gi=T=>{const D=[];for(let $=0;$<8*T;$+=8)D.push($,$+1,$+3,$,$+3,$+5,$,$+5,$+7);return D};o.add(...De.leafBatches("elena-gate-hedge",G?2:0,Ye)),o.add(re.build("pool-strelitzia"));const _l=[mi.build("patio-hibiscus-petals"),H1.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",G?20:0,vi),...u.leafBatches("hedge-leaves",G?16:0,vi),g.build("big-leaves"),...m.leafBatches("bougainvillea",G?20:0,gi(3)),...p.leafBatches("flowers",G?24:0,gi(5)),l.build("fan-palms"),r.build("feather-palms"),d.build("blades"),f.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Ft.build("elena-straps")];if(S.vertexCount){const T=new _e(S.build(),t.ironBlack);T.castShadow=!0,T.receiveShadow=!0,o.add(T)}for(const T of _l)T&&o.add(T);const On=(T,D,$)=>{if(!T.length)return;const H=Hs(T),V=new _e(H,D);V.castShadow=!0,V.receiveShadow=!0,V.name=$,o.add(V)};return On(M,t.bark,"trunks"),k.length&&On(k,D1(new z0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),wa.push(...Ct),On(wa,D1(new z0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),On(A,t.palmBark,"palm-trunks"),On(I,t.foliageCore,"hedge-cores"),On(i,t.foliageCore,"foliage-cores"),On(w,t.soilMound,"soil-mounds"),{group:o,obstacles:q,emitters:_}}function Hs(t){const s=[],e=[],n=[],c=[];for(const a of t){const h=(a.index,a),u=s.length/3,g=h.getAttribute("position"),m=h.getAttribute("normal"),p=h.getAttribute("uv");for(let l=0;l<g.count;l++)s.push(g.getX(l),g.getY(l),g.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),p?n.push(p.getX(l),p.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)c.push(h.index.getX(l)+u);else for(let l=0;l<g.count;l++)c.push(u+l);a.dispose()}const o=new Ro;return o.setAttribute("position",new Ke(s,3)),o.setAttribute("normal",new Ke(e,3)),o.setAttribute("uv",new Ke(n,2)),o.setIndex(s.length/3>65535?new w2(c,1):new x2(c,1)),o.computeBoundingSphere(),o}let ro=[],Ga=[];function Is(t,s,e,n,c=28){const o=new ei(t.map(([a,h])=>new lo(a,h)),c);return o.translate(s,e,n),o}function Vr(t,s,e=0){for(const n of Ls)if(Fn(n,t,s).d<=n.hw+e)return!0;for(const n of cs)if(gs(n,t,s,e))return!0;return t>Re.x0-e&&t<Re.x1+e&&s>Re.z0-e&&s<Re.z1+e}function od(){const t=[];for(const e of Ls)for(const n of X5(e,e.front))t.push([ms(n)]);t.push([ms($e(T0,-2.6,xs+.01,-se-.3,se+.3))]);for(const{side:e,bays:n}of Ja)for(const c of n)t.push([ms($e(T0,c-ma/2-.04,c+ma/2+.04,e*(se+.25),e*(se+Xa+.12)))]);t.push([ms($e(T0,ho.a0,ho.a1,-ho.hw,ho.hw))]),t.push([ms($e(T0,Wo.a0-.01,Wo.a1+.3,-1.7-.32,Wo.hw+.32))]),t.push([ms($e(Mo,-1,rs+1.05,-oo-.3,oo+.3))]),t.push([ms([[Re.x0,Re.z0],[Re.x1,Re.z0],[Re.x1,Re.z1],[Re.x0,Re.z1]])]);for(const e of qc)t.push([ms(e)]);t.push([ms(L2)]),t.push([ms($e(N1,-.4,4.55,-.6,.6))]),t.push([ms($e(uo,-1.2,ys+1.3,-1.65,1.65))]);const s=[];for(let e=0;e<20;e++)s.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([ms(s)]),t}function ms(t){const s=t.map(c=>[c[0],c[1]]),e=s[0],n=s[s.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&s.push([e[0],e[1]]),s}function c2(t,s,e){for(const n of t){if(!fo(s,e,n[0]))continue;let c=!1;for(let o=1;o<n.length;o++)fo(s,e,n[o])&&(c=!0);if(!c)return!0}return!1}function Fo(t){return(s,e,n,c,o,a,h)=>{const u=(e+n)/2,g=(c+o)/2,m=t.p[0]+t.d[0]*u+t.n[0]*g,p=t.p[1]+t.d[1]*u+t.n[1]*g;s.obox(m,p,t.d[0],t.d[1],Math.abs(n-e),Math.abs(o-c),a,h)}}function sd(t){const s=Yo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=s.at,c=s.turn*Math.PI/180,o=Math.cos(c),a=Math.sin(c),h=s.height+.963-.82;t.painted.obox(e,n,o,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],g=(l,r)=>new lt(e+o*l+a*r,h+.3,n-a*l+o*r),m=18;for(const l of[-.48,.48]){const r=g(l,0),d=Is(u,r.x,h,r.z,m),{position:f,normal:i,uv:w}=d.attributes,b=t.painted.vertexCount;for(let z=0;z<f.count;z++)t.painted.vertex([f.getX(z),f.getY(z),f.getZ(z)],[i.getX(z),i.getY(z),i.getZ(z)],w.getX(z),w.getY(z));const x=d.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));d.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:m},(k,A)=>{const I=2*Math.PI*A/m;return[r.x+z*Math.sin(I),r.z+z*Math.cos(I)]});t.painted.horizontal(M,h+y,S)}}const p=[g(-.48,.41),g(-.48,.5),g(.48,.5),g(.48,.41)];for(const l of p.slice(1,3))ro.push(new Wa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<p.length;l++)ro.push(new Nn(new M2(p[l-1],p[l]),1,.022,8,!1))}function nd(t,s,e,n,c,o){const a=(r,d)=>[s.p[0]+s.d[0]*r+s.n[0]*d,s.p[1]+s.d[1]*r+s.n[1]*d],h=a(e,.02),u=a(n,.02),g=a(n,o),m=a(e,o),p=c-o*.38;t.awning.quad([h[0],c,h[1]],[m[0],p,m[1]],[g[0],p,g[1]],[u[0],c,u[1]]),t.awning.quad([m[0],p,m[1]],[m[0],p-.2,m[1]],[g[0],p-.2,g[1]],[g[0],p,g[1]]);const l=Fo(s);for(const r of[e+.05,n-.05])l(t.ironB,r-.01,r+.01,0,o,p-.02,p)}function ad(t,s,e,n,c){const o=Fo(s),a=c/2;Ns(t,o,e,.85,n+.1,n+2.15),o(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const d of[e-a+.1,e,e+a-.1])o(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);o(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)o(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){o(t.timber,e+d*a-.035,e+d*a+.035,0,.95,n+.95,n+1);for(let f=.08;f<.9;f+=.12)o(t.ironB,e+d*a-.009,e+d*a+.009,f-.009,f+.009,n,n+.95)}if(Hc(s))return;const h=(d,f)=>[s.p[0]+s.d[0]*d+s.n[0]*f,s.p[1]+s.d[1]*d+s.n[1]*f],u=n+2.55,g=h(e-a-.15,0),m=h(e+a+.15,0),p=h(e+a+.15,1.15),l=h(e-a-.15,1.15),r=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[p[0],u-.42,p[1]],[m[0],u,m[1]],[g[0],u,g[1]],[0,0],[c+.3,0],[c+.3,r],[0,r]),t.soffit.quad([g[0],u-.05,g[1]],[m[0],u-.05,m[1]],[p[0],u-.46,p[1]],[l[0],u-.46,l[1]]),o(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const d of[-1,1])o(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,u-.5,u-.42),o(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,u-1.1,u-.42)}function cd(){const t=document.createElement("canvas");t.width=t.height=128;const s=t.getContext("2d");s.fillStyle="#eee0c3",s.fillRect(0,0,128,128),s.fillStyle=s.strokeStyle="#142354",s.lineJoin=s.lineCap="round",s.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),s.lineWidth=7,s.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),s.lineWidth=4,s.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),s.fillStyle="#ecdfbd",s.fillRect(77,34,4,3),s.translate(64,64);for(let n=0;n<4;n++)s.rotate(Math.PI/2),s.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new R1(t);return e.colorSpace=jc,e.anisotropy=4,fe({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function zr(t,s,e,n,c=t.pane){const o=n-.51,[a,h]=ft(s,e,0);for(const u of[-.077,.077])for(const g of[-.077,.077])Ee(t.ironB,s,e+u-.006,e+u+.006,g-.006,g+.006,o,o+.245);if(s===T0){ro.push(Is([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,o+.202,h));for(const[p,l]of[[.252,.132],[.28,.084],[.345,.019]])ro.push(new xn(l,.004,6,24).rotateX(Math.PI/2).translate(a,o+p,h));const u=$e(s,e-.074,e+.074,-.074,.074);for(let p=0;p<u.length;p++){const[l,r]=u[p],[d,f]=u[(p+1)%u.length];c.quad([l,o,r],[d,o,f],[d,o+.244,f],[l,o+.244,r])}t.ironB.horizontal($e(s,e-.083,e+.083,-.083,.083),o+.244,!1);let g=$e(s,e-.09,e+.09,-.09,.09),m=o-.012;for(const[p,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=$e(s,e-p,e+p,-p,p);for(let d=0;d<4;++d){const f=(d+1)%4;t.ironB.quad([g[d][0],m,g[d][1]],[g[f][0],m,g[f][1]],[r[f][0],o-l,r[f][1]],[r[d][0],o-l,r[d][1]])}g=r,m=o-l}t.ironB.horizontal(g,m,!1)}else Ee(t.pane,s,e-.074,e+.074,-.074,.074,o,o+.245);Ee(t.ironB,s,e-.09,e+.09,-.09,.09,o-.012,o+.01),ro.push(Is([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,o+.245,h)),s===T0?ro.push(Is([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,o-.07,h)):ro.push(Is([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,o-.07,h))}function r2(t,s,e,n,c,o,a,h){const u=[s.d[0]*Math.cos(a)*h+s.n[0]*Math.sin(a),s.d[1]*Math.cos(a)*h+s.n[1]*Math.sin(a)],g=s.p[0]+s.d[0]*e+s.n[0]*.03,m=s.p[1]+s.d[1]*e+s.n[1]*.03,p=g+u[0]*(n/2),l=m+u[1]*(n/2),r=[u[0]*h,u[1]*h];t.timber.obox(p,l,r[0],r[1],n,.035,c,c+.06),t.timber.obox(p,l,r[0],r[1],n,.035,o-.06,o);for(const d of[-1,1])t.timber.obox(p+u[0]*d*(n/2-.025),l+u[1]*d*(n/2-.025),r[0],r[1],.05,.035,c,o);for(let d=c+.08;d<o-.08;d+=.055)t.timber.obox(p,l,r[0],r[1],n-.08,.026,d,d+.035)}function jo(t,s,e,n,c,o,a,h=t.timber){s(h,e,e+.05,a,a+.035,c,o),s(h,n-.05,n,a,a+.035,c,o),s(h,e,n,a,a+.035,c,c+.06),s(h,e,n,a,a+.035,o-.06,o);for(let g=c+.08;g<o-.08;g+=.055)s(h,e+.04,n-.04,a+.005,a+.035-.004,g,g+.035)}function _c(t,s,e,n,c,o,a,h=!1){const u=n/2+.06,g=.016,m=h?-.005:.01;for(let p=e-u+.05;p<=e+u-.04;p+=.105)s(t.ironG,p-g/2,p+g/2,a-g,a,c-.02,o+.02);for(const p of[c+.05,(c+o)/2,o-.05])s(t.ironG,e-u,e+u,a-g*1.4,a+.004,p-.012,p+.012),s(t.ironG,e-u-.01,e-u+.01,m,a,p-.01,p+.01),s(t.ironG,e+u-.01,e+u+.01,m,a,p-.01,p+.01);if(h)for(const p of[e-u,e+u])s(t.ironG,p-.008,p+.008,a-g,a,c-.02,o+.02);else for(let p=c+.2;p<o-.1;p+=.3)s(t.ironG,e-u-.008,e-u+.008,.02,a,p-.008,p+.008),s(t.ironG,e+u-.008,e+u+.008,.02,a,p-.008,p+.008);s(t.painted,e-u-.08,e+u+.08,0,a+.07,o+.03,o+.1),s(t.painted,e-u-.04,e+u+.04,0,a+.04,o+.1,o+.15),s(t.terra,e-u-.05,e+u+.05,0,a+.05,c-.1,c-.03)}let Ka=[];function wl(t,s,e,n){t({obox:(o,a,h,u,g,m,p)=>Ka.push([o,a,p,n])},s-.01,s+.01,0,.002,e,e+.01)}function Ns(t,s,e,n,c,o){const a=n/2;wl(s,e,c-.11,a+.08);const h=.17;s(t.glass,e-a,e+a,-.02,.006,c,o),s(t.painted,e-a-.12,e-a,0,h,c-.02,o+.12),s(t.painted,e+a,e+a+.12,0,h,c-.02,o+.12),s(t.painted,e-a-.12,e+a+.12,0,h,o,o+.12),s(t.painted,e-a-.17,e+a+.17,0,h-.03,o+.12,o+.17),s(t.timberDark,e-.02,e+.02,0,.02,c,o),s(t.timberDark,e-a,e+a,0,.02,c+(o-c)*.62,c+(o-c)*.62+.04),s(t.terra,e-a-.14,e+a+.14,0,h+.07,c-.06,c),s(t.painted,e-a-.1,e+a+.1,0,h-.02,c-.11,c-.06)}function rd(t,s,e,n,c){const o=n/2,a=2.12,h=c()<.7?t.timber:t.timberDark;s(h,e-o,e+o,-.04,0,0,a);const u=n>1.15?2:1,g=n/u;for(let m=0;m<u;m++){const p=e-o+m*g;for(let l=0;l<3;l++){const r=.18+l*.64;s(h,p+.09,p+g-.09,0,.022,r,r+.52)}s(t.ironB,p+g*(m===0?.85:.15)-.015,p+g*(m===0?.85:.15)+.015,0,.06,1,1.06)}s(t.timberDark,e-o-.09,e-o,-.04,.1,0,a+.09),s(t.timberDark,e+o,e+o+.09,-.04,.1,0,a+.09),s(t.timberDark,e-o-.09,e+o+.09,-.04,.1,a,a+.09),s(t.painted,e-o-.24,e-o-.09,0,.2,0,a+.24),s(t.painted,e+o+.09,e+o+.24,0,.2,0,a+.24),s(t.painted,e-o-.24,e+o+.24,0,.2,a+.09,a+.24),s(t.terra,e-o-.05,e+o+.05,0,.34,0,.11),s(t.ceramic,e+o+.32,e+o+.54,0,.015,1.55,1.72),s(t.coir,e-o+.08,e+o-.08,.36,.86,0,.018),s(t.timberDark,e-o+.06,e+o-.06,.34,.36,0,.02),s(t.painted,e-o-.4,e-o-.32,0,.025,1.18,1.28),s(t.painted,e-o-.385,e-o-.335,0,.012,1.28,2.2),c()<.55&&(s(t.ironG,e+o+.3,e+o+.58,0,.1,1,1.32),wl(s,e+o+.44,1,.13),s(t.ironB,e+o+.34,e+o+.54,.1,.106,1.24,1.26))}function xl(t,s,e,n){s(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let c=-2;c<=2;c++)s(t.ironB,e-.1,e+.1,0,.035,n+c*.028-.006,n+c*.028+.006)}function $r(t,s,e,n){s(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let c=.6;c<n-.3;c+=1.2)s(t.ironB,e-.06,e+.06,0,.05,c,c+.03);s(t.painted,e-.05,e+.12,.04,.16,0,.14),s(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),s(t.painted,e+.16,e+.42,0,.09,.55,.88)}function bl(t,s){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(s[0]+161.82,s[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(s[0]+157.84,s[1]-53.13)<.001)return"casements"}function id(t,s,e){const n=Fo(s),c=(r,d,f=0)=>[s.p[0]+r*s.d[0]+f*s.n[0],d,s.p[1]+r*s.d[1]+f*s.n[1]],o=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,g=e?.84:.76,m=e?.11:.98,p=m+g+(e?.3:.18),l=(r,d,f,i=f,w=s.H)=>{t.stucco.quadUV(c(d,i),c(r,f),c(r,w),c(d,w),[s.len-d,i],[s.len-r,f],[s.len-r,w],[s.len-d,w])};l(0,s.len,-.02,-.02,o),l(0,m,o),l(m+g,p,o),l(p+g,s.len,o);for(const r of[m,p]){const d=r+g;t.stucco.quad(c(r,o,u),c(r,o),c(r,a),c(r,a,u)),t.stucco.quad(c(d,o),c(d,o,u),c(d,a,u),c(d,a)),n(t.painted,r,d,u,.018,o-.036,o),t.painted.quad(c(r,o-.036),c(r,o-.036,.018),c(d,o-.036,.018),c(d,o-.036));const f=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=r+g*x/12,y=r+g*(x+1)/12,S=f(x/12),M=f((x+1)/12);l(z,y,S,M),t.stucco.quad(c(z,S,u),c(z,S),c(y,M),c(y,M,u)),t.timberDark.quad(c(y,a-.04,u),c(z,a-.04,u),c(z,S,u),c(y,M,u))}t.glass.quad(c(d,o,u),c(r,o,u),c(r,a-.04,u),c(d,a-.04,u)),n(t.timberDark,r,d,u,-.08,a-.055,a-.024),t.timberDark.quad(c(r,a-.055,u),c(r,a-.055,-.08),c(d,a-.055,-.08),c(d,a-.055,u));for(const x of[r,d-.032])n(t.timberDark,x,x+.032,u,-.08,o,a-.055);const i=e?.385:.345,w=o+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&r===m?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?d-.033-i*y:r+.033,k=-.073+i*S,A=(W,j,F)=>c(M+W*y+F*S,j,k-W*S+F*y),[I,,q]=A(0,0,0),_=Fo({p:[I,q],d:[s.d[0]*y-s.n[0]*S,s.d[1]*y-s.n[1]*S],n:[s.n[0]*y+s.d[0]*S,s.n[1]*y+s.d[1]*S]}),P=x?d-.033:r+.033;for(const W of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,W,W+.05);const G=.036,E=(W,j,F,C)=>{_(t.timber,W,j,-.019,.019,F,C),t.timber.quad(A(W,F,-.019),A(W,F,.019),A(j,F,.019),A(j,F,-.019))};E(0,G,w,b),E(i-G,i,w,b);const L=(w+b)/2,R=e?21:11;for(const[W,j]of[[w,w+.05],[L-.03,L+.03],[b-.05,b]])E(G,i-G,W,j);for(const W of[w+.05,L+.03])for(let j=0;j<R;j++){const F=W+.003+j*(e?.0425:.041),C=G,Q=i-G;t.timber.quad(A(Q,F,.015),A(C,F,.015),A(C,F+.032,-.014),A(Q,F+.032,-.014)),t.timberDark.quad(A(C,F,.015),A(Q,F,.015),A(Q,F+.026,-.014),A(C,F+.026,-.014)),t.timberDark.quad(A(C,F+.026,-.014),A(Q,F+.026,-.014),A(Q,F+.032,-.014),A(C,F+.032,-.014))}}}}function ld(t,s){const e=Fo(s),n=(b,x,z)=>[s.p[0]+b*s.d[0]+z*s.n[0],x,s.p[1]+b*s.d[1]+z*s.n[1]],c=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},o=2.96,a=5.16,h=s.len-.095,u=b=>s.len-.126*b,g=(b,x,z)=>{const y=G=>[n(0,G,0),n(s.len,G,0),n(u(.945),G,.945),n(0,G,.945)],[S,M,k,A]=y(x),[I,q,_,P]=y(z);b.quad(S,A,k,M),b.quad(I,q,_,P),b.quad(k,A,P,_),b.quad(A,S,I,P),b.quad(M,k,_,q)};g(t.painted,o-.17,o-.025),g(t.terra,o-.025,o),c(t.timberDark,0,h,.77,.895,a,a+.105),c(t.painted,0,h,.79,.946,a+.105,a+.21),c(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){c(t.timber,b-.05,b+.05,.78,.88,o,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])c(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const p=(b,x)=>{c(t.timber,b,x,.803,.863,o+.845,o+.89),c(t.timber,b,x,.807,.859,o+.055,o+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,o+.09,o+.845)}};let l=0;for(const b of m)p(l,b-.05),l=b+.05;p(l,h);const r=.99,d=s.H-.09,f=a+.21,i=b=>n(b*s.len/u(r),d-.085,0),w=b=>n(b,f-.085,r);t.soffit.quad(i(0),w(0),w(u(r)),i(u(r)));for(let b=0;b<17;b++){const x=u(r)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),I=n(S*s.len/u(r),d+k,0),q=n(M*s.len/u(r),d+A,0),_=n(M,f+A,r),P=n(S,f+k,r);t.eaveClay.quad(I,q,_,P);const G=n(S,f+k-.032,r),E=n(M,f+A-.032,r);t.eaveClay.quad(E,G,P,_),t.painted.quad(w(M),w(S),G,E),!b&&!y&&t.painted.quad(w(S),i(S),I,P),b===16&&y===5&&t.painted.quad(i(M),w(M),_,q)}}}function hd(t,s,e){const n=Fo(s),c=s.len;if(c<2.4)return;const o=Math.max(1,Math.floor((c-.6)/2.7)),a=c/o,h=_2.some(({facade:g})=>[s.p,s.q].every(([m,p])=>g.some(([l,r])=>Math.hypot(m-l,p-r)<.001))),u=s.H>4.5;for(let g=0;g<o;g++){const m=a*(g+.5),p=e(),l=p<.62&&e()<.55;if(!h&&p<.62?(Ns(t,n,m,.8,1,2),l?(jo(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),jo(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(jo(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),jo(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&p<.8&&(Ns(t,n,m,.5,1.45,1.95),_c(t,n,m,.5,1.45,1.95,.1)),u&&e()<.85){const r=e()<.5;bl(s.p,s.q)||(Ns(t,n,m,.8,3.55,4.75),r?(jo(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),jo(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(jo(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),jo(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&xl(t,n,m+.9,.3)}c>3&&e()<.6&&$r(t,n,c-.25,s.H)}function fd(t,s,e,n,c){t.stucco.obox(s,e,1,0,.6,.48,n,n+c),t.painted.obox(s,e,1,0,.7,.58,n+c,n+c+.06);for(const o of[-1,1])t.painted.obox(s+o*.24,e,1,0,.1,.4,n+c+.06,n+c+.3);t.terra.obox(s,e,1,0,.8,.66,n+c+.3,n+c+.36),t.roof.obox(s,e,1,0,.74,.6,n+c+.36,n+c+.44)}function dd(t,s,e,n){Ns(t,s,e,.85,n+.1,n+2.15),s(t.painted,e-.85,e+.85,0,.55,n-.1,n),s(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let c=e-.82;c<=e+.83;c+=.11)s(t.ironB,c-.007,c+.007,.515,.53,n,n+.93);s(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),s(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function pd(t,s,e,n,c,o){s(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),s(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),s(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),s(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),s(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),s(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=o.p[0]+o.d[0]*e+o.n[0]*.24,h=o.p[1]+o.d[1]*e+o.n[1]*.24;c.push({x:a,y:n+.14,z:h,hanging:!1})}function ud(t,s,e,n,c,o){const{at:a,y:h}=pc.lamp,u=h-.12,g=h+.27,m=Fo(s),p=(M,k,A)=>[s.p[0]+s.d[0]*(a+M)+s.n[0]*k,A,s.p[1]+s.d[1]*(a+M)+s.n[1]*k],[l,,r]=p(0,o,u);m(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),m(t.ironB,a-.014,a+.014,.022,o+.012,u-.109,u-.085);const d=[[.018,-.29],[o-.16,-.2],[o-.04,-.13],[o,-.16],[o-.025,-.22],[o-.076,-.2],[o-.056,-.17]].map(([M,k])=>new lt(...p(0,M,u+k)));ro.push(new Nn(new Sn(d),24,.011,6,!1)),ro.push(Is([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,r));const f=new Ie,i=(M,k)=>[p(-M,o-M,k),p(M,o-M,k),p(M,o+M,k),p(-M,o+M,k)],w=i(.079,u),b=i(.142,g),x=i(.167,g+.03),z=i(.063,g+.164);for(let M=0;M<4;M++){const k=(M+1)%4;f.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new M2(new lt(...w[M]),new lt(...b[M]));ro.push(new Nn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,g,g+.03],[.066,g+.164,g+.195]])m(t.ironB,a-M,a+M,o-M,o+M,k,A);ro.push(Is([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,g+.195,r));const y=new _e(f.build(),fe({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:os},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new _e(Is([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,r,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),c.push({x:l,y:u+.11,z:r,hanging:!1})}const md=v3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ur({p:t,q:s}){return t[0]===-174.06&&t[1]===3.53&&s[0]===-181.78&&s[1]===8.14}function vd(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function yl(t,s,e,n){const c=(o,a)=>new lt(t.p[0]+t.d[0]*(s+o)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(s+o)+t.n[1]*n);for(const o of[-1,1]){const a=c(.049*o,0),h=new Sn([c(0,-.094),a,c(0,.094)]);ro.push(new Nn(h,2,.008,6,!1))}}function gd(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function wd(t,s,e){const n=Ho,c=n+2.035,o=.6,a=.495,h=.58,u=(p,l,r)=>[s.p[0]+p*s.d[0]+l*s.n[0],r,s.p[1]+p*s.d[1]+l*s.n[1]],g=(p,l,r,d,f)=>t.painted.quad(u(p,r,f),u(p,d,f),u(l,d,f),u(l,r,f)),m=t.timberDark.seed;for(const p of[.4,2.3]){const l=Math.min(Math.max(p,o),s.len-o);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,c),t.timberDark.seed=10;for(const d of[-1,1]){const f=l+d*a*.5;jo(t,e,f-a*.5+.004,f+a*.5-.004,n+.024,c-.018,.026,t.timberDark),e(t.timberDark,f-.242,f+.242,.058,.069,n+.87,n+.928);const i=l+d*(a+h)*.5;e(t.painted,i-.0425,i+.0425,-.006,.11,n,c+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const r=d=>c-.105*((d-l)/a)**2;for(let d=0;d<16;d++){const f=l-a+d*a/8,i=f+a/8,w=r(f),b=r(i);t.painted.quad(u(i,.11,b),u(f,.11,w),u(f,.11,c+.075),u(i,.11,c+.075)),t.painted.quad(u(i,.11,b),u(i,0,b),u(f,0,w),u(f,.11,w))}e(t.painted,l-h,l+h,-.006,.145,c+.075,c+.115),g(l-h,l+h,.11,.145,c+.075)}t.timberDark.seed=m}const Or=Rn.find(t=>t.id==="6165501UF1366N_part5").ring,mc=Or.slice(38,42),ia=Rn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Us=(t,s)=>t[0]===s[0]&&t[1]===s[1];function xd(t){for(let s=32;s<=36;s++)if(Us(t.p,Or[s])&&Us(t.q,Or[s+1]))return!0;return!1}function Gc(t,s,e){const n=Math.hypot(s[0]-t[0],s[1]-t[1]),c=[(s[0]-t[0])/n,(s[1]-t[1])/n];return{p:t,q:s,d:c,n:[c[1],-c[0]],len:n,H:e,kind:"pool"}}const Ml=3.26;function bd(t,s){const e=Ml,n=e+.14,c=(i,w)=>Gc(i,w,s),[o,a,h,u]=mc;for(const i of[c(o,a),c(a,h),c(h,u)])t.stucco.quad([i.q[0],e,i.q[1]],[i.p[0],e,i.p[1]],[i.p[0],s,i.p[1]],[i.q[0],s,i.q[1]]),A1(t,i);const g=c(a,h),m=Fo(g),p=(i,w)=>[a[0]+i*g.d[0]+w*g.n[0],a[1]+i*g.d[1]+w*g.n[1]],l=(i,w,b)=>{const[x,z]=p(i,w);return[x,b,z]},r=(i,w,b,x,z,y)=>i.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),d=[o,a,h,u,p(4.18,1.94),p(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let i=3;i<d.length;i++){const[w,b]=d[i],[x,z]=d[(i+1)%d.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const f=(i,w,b,x,z)=>{const y=(I,q,_,P)=>[[I-.036,_],[I+.036,_],[I+.036,P],[I-.036,P]].map(([G,E])=>[i.p[0]+G*i.d[0]+E*i.n[0],q,i.p[1]+G*i.d[1]+E*i.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);Fo(i)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let I=0;I<4;I++){const q=(I+1)%4;k.quad(S[I],S[q],M[q],M[I])}};f(c(ia[1],ia[2]),.0625,.306,.11,.173),f(c(ia[2],ia[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),r(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const i of[1,2.8]){const w=n+2.04;m(t.timberDark,i-.47,i+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=i+.235*b;jo(t,m,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),m(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=i+b*.5;m(t.painted,z-.03,z+.03,0,.081,n,w+.06)}m(t.painted,i-.47,i+.47,0,.081,w,w+.06),r(t.painted,i-.47,i+.47,.027,.081,w)}zl(t,g,n,[.3,2,3.81],1.82,.18)}function zl(t,s,e,n,c,o,a){const h=Fo(s),u=(S,M,k)=>[s.p[0]+S*s.d[0]+M*s.n[0],k,s.p[1]+S*s.d[1]+M*s.n[1]],g=(S,M,k,A,I,q)=>S.quad(u(M,A,q),u(M,I,q),u(k,I,q),u(k,A,q)),m=n[n.length-1],p=e+2.08,l=e+2.22,r=2.06,d=a?l+a.rise:e+2.7,f=S=>d+(l-d)*S/r,i=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,c-.053,c+.053,e,p);const b=(S,M,k,A)=>{for(const q of[i,w])h(t.timberDark,S,M,k,A,q,q+.053),g(t.timberDark,S,M,k,A,q);const I=M-S<1.25&&M-S>A-k?7:10;for(let q=1;q<I;q++){const _=A-k>M-S?(S+M)/2:S+(M-S)*q/I,P=A-k>M-S?k+(A-k)*q/I:(k+A)/2;h(t.timberDark,_-.019,_+.019,P-.019,P+.019,i+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,c-.032,c+.032);for(const S of[n[0],m])b(S-.032,S+.032,0,c-.053);const x=o+3.78,z=S=>f(S)-.08,y=(S,M,k,A,I,q,_)=>{const P=[[M,A],[k,A],[k,I],[M,I]],G=P.map(([R,W])=>u(R,W,q(W))),E=P.map(([R,W])=>u(R,W,_(W)));S===t.roof&&t.roof.quad(G[0],G[1],G[2],G[3]);const L=S===t.roof?t.painted:S;L.quad(E[0],E[3],E[2],E[1]);for(let R=0;R<4;R++){const W=(R+1)%4;L.quad(E[R],E[W],G[W],G[R])}};y(t.roof,o,x,0,r,f,z),y(t.timberDark,o,x,c-.07,c+.07,z,()=>p);for(let S=0;S<7;S++){const M=n[0]+(m-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,c-.07,z,k),y(t.timber,M-.043,M+.043,c+.07,r-.018,z,k)}for(let S=0;S<18;S++){const M=o+(S+.5)*.21,k=r+.096+.008*Math.sin(4.1*S),A=(I,q,_=0)=>{const P=Math.PI*I/8;return u(M-(.098-_)*Math.cos(P),q,f(q)-.012+(.089-_)*Math.sin(P))};if(a){const I=(r-.25)/(a.courses-1);for(let q=0;q<a.courses-1;q++){const _=q*I,P=_+I+.029+.006*Math.sin(S*3.1+q),G=(E,L,R)=>{const W=Math.PI*E/8;return u(M-(.098+.006*R)*Math.cos(W),L,f(L)-.012+(.089+.022*R)*Math.sin(W))};for(let E=0;E<8;E++){const L=G(E,P,1),R=G(E+1,P,1);t.eaveClay.quad(A(E,_),A(E+1,_),R,L),t.eaveClay.quad(L,R,A(E+1,P),A(E,P))}}}for(let I=0;I<8;I++){const q=A(I,k),_=A(I+1,k),P=A(I,k,.021),G=A(I+1,k,.021),E=r-.25;t.eaveClay.quad(A(I,E),A(I+1,E),_,q),t.eaveClay.quad(P,G,A(I+1,E,.021),A(I,E,.021)),t.eaveClay.quad(q,_,G,P),t.eaveClay.quad(A(I,E,.021),A(I+1,E,.021),A(I+1,E),A(I,E))}for(const I of[0,8]){const q=A(I,k),_=A(I,k,.021),P=A(I,r),G=A(I,r,.021);I===0?t.eaveClay.quad(P,q,_,G):t.eaveClay.quad(G,_,q,P)}}}const w1=Rn.find(t=>t.id==="6265201UF1366N_part3").ring,x1=Rn.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),ta=w1.slice(19,24),Sl=3.24;function kl(t,s){const e=Fo(s),n=t.painted,c=t.timberDark,o=(p,l,r)=>[s.p[0]+s.d[0]*p+s.n[0]*l,r,s.p[1]+s.d[1]*p+s.n[1]*l];function a(p,l,r,d,f,i,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=p+l*S,k=f-w*S*S;return[o(M,d,k),o(M,d,k+i),o(M,r,k+i),o(M,r,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(p,l,r,d,f,i=.126,w=.071,b=.105){const x=c.seed;c.seed=13,e(c,p-l,p+l,-.008,.023,r,d),c.seed=12;const z=2*l/f;for(let y=0;y<f;y++){const S=p-l+z*y+.004,M=S+z-.008;Dc(s,e,S,M,r+.024,d-.004,.022,c);const k=r+(d-r)*.426;e(c,S,M,.056,.069,k,k+.055)}c.seed=x,u(p,l,r,d,i,w,b),e(t.eaveClay,p-l,p+l,-.003,i+.017,r,r+.026)}function u(p,l,r,d,f,i,w){for(const x of[-1,1]){const z=p+x*(l+i/2);e(n,z-i/2,z+i/2,-.01,f,r,d+.055)}const b=x=>d-w*((x-p)/l)**2;for(let x=0;x<20;x++){const z=p-l+x*l/10,y=z+l/10;n.quad(o(y,f,b(y)),o(z,f,b(z)),o(z,f,d+.055),o(y,f,d+.055)),n.quad(o(y,f,b(y)),o(y,0,b(y)),o(z,0,b(z)),o(z,f,b(z)))}a(p,l,-.01,f,d+.055,.006)}function g(p){const l=c.seed;c.seed=12;const r=.875,d=js+.15,f=d+1.9,i=f-.28,w=1.25,b=.965;u(p,r,d,f,.218,w-r,.28),a(p,w,-.01,.218,f+.061,3.5-f-.061),e(n,p-b+.01,p+b-.01,0,.34,js,d-.03),e(t.terra,p-b,p+b,-.005,.365,d-.03,d),t.terra.quad(o(p-b,.34,d-.03),o(p-b,.365,d-.03),o(p+b,.365,d-.03),o(p+b,.34,d-.03)),e(c,p-r,p+r,-.008,.031,d,f),e(c,p-.027,p+.027,.03,.066,d,f);for(const x of[-1,1]){const z=p+x*r/2,y=p+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,js,d);const M=r/2-.08;e(t.glass,z-M,z+M,.029,.037,d+.21,i-.09);for(const P of[z-M,z+M])e(c,P-.013,P+.013,.031,.052,d+.21,i-.09);for(const P of[d+.21,i-.09])e(c,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,G)=>{const[E,,L]=o(p+x*P,G,0);return[E,L]},A=k(.842,.084),I=k(.653,.095),q=k(.799,.513),_=k(.747,.513);for(const[P,G]of[[A,q],[_,I]]){const E=Gc(P,G,s.H),L=Fo(E);Dc(E,L,.005,E.len-.005,d+.028,i-.014,-.017,c),L(c,.005,E.len-.005,-.023,.023,d+.719,d+.781)}for(const P of[d+.18,i-.25]){const[G,E]=k(.773,.513);t.ironB.obox(G,E,s.d[0],s.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],s.d[0],s.d[1],.074,.034,P,P+.086)}}c.seed=l}function m(p,l){e(n,p-.037,p+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,p-.066,p+.066,l+.083,l+.161,2.036,2.28);for(const r of[-.073,0,.073])e(n,p+r-.012,p+r+.012,l+.076,l+.168,2.03,2.29);for(const r of[1.996,2.29])a(p,.098,l+.053,l+.195,r,.034),a(p,.057,l+.072,l+.176,r+(r<2?-.032:.034),.032)}return{course:a,opening:h,lamp:m,gateEntrance:g}}function yd(t,s,e){const{opening:n,course:c,lamp:o,gateEntrance:a}=kl(t,s),h=s.len/2;if(e===25){a(h);for(const u of[-1,1])o(h+u*1.08,.218);c(h,1.295,-.01,.26,3.5,.054),c(h,1.32,-.01,.3,3.554,.055),c(h,1.294,-.01,.273,3.609,.104),c(h,1.35,-.01,.32,3.713,.066),c(h,1.269,-.01,.247,3.779,.327),c(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),c(h,.54,-.01,.158,5.431,.28),c(h,.593,-.01,.201,5.711,.072),c(h,.489,-.01,.155,5.885,.049,.085),c(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,js,2.6,4,.129,.151,.115);for(const u of[-1,1])o(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);c(h,.985,-.01,.129,2.661,.156),c(h,1.012,-.01,.155,2.917,.047,.139),c(h,1.052,-.01,.186,2.964,.055,.15),c(h,1.096,-.01,.231,3.019,.052,.162),c(h,.085,0,.142,4.09,1.184),c(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,js,2.62,2);c(h,h+.036,-.016,.182,3.043,.062),c(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,s.len-.126]){const g=Fo(s);g(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),g(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function Md(t,s){const e=Sl,n={rise:1.17,courses:7};for(let a=0;a<ta.length-1;a++){const h=a===1?Math.max(s,e+2.22+n.rise+.105-.55):s,u=Gc(ta[a],ta[a+1],h),{p:g,q:m}=u;t.painted.quad([m[0],e,m[1]],[g[0],e,g[1]],[g[0],s,g[1]],[m[0],s,m[1]]),h>s&&Fo(u)(t.stucco,-.02,u.len+.02,-.22,0,s,h),A1(t,u)}const c=Gc(ta[1],ta[2],s),{opening:o}=kl(t,c);t.terra.horizontal([...x1,...ta.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])o(a,.443,e,e+2.055,2,.099,.052);zl(t,c,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Hc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function zd(t,s,e,n){const c=Ho,o=2.91,a=.715,h=.935,u=(l,r,d)=>[s.p[0]+s.d[0]*(n+l)+s.n[0]*r,d,s.p[1]+s.d[1]*(n+l)+s.n[1]*r],g=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,c,o),t.timberDark.seed=10;for(let l=0;l<4;l++){const r=n-a+l*a/2;jo(t,e,r+.004,r+a/2-.004,c+.018,o-.004,.026,t.timberDark),e(t.timberDark,r+.004,r+a/2-.004,.059,.069,c+.86,c+.917)}t.timberDark.seed=g;for(const l of[-1,1]){const r=n+l*a,d=n+l*h;e(t.painted,Math.min(r,d),Math.max(r,d),-.006,.345,c,3)}const m=l=>o-.1*(l/a)**2;for(let l=0;l<16;l++){const r=a*(l/8-1),d=a*((l+1)/8-1),f=m(r),i=m(d);t.painted.quad(u(d,.345,i),u(r,.345,f),u(r,.345,3),u(d,.345,3)),t.painted.quad(u(d,.345,i),u(d,0,i),u(r,0,f),u(r,.345,f))}const p=(l,r,d,f)=>{e(t.painted,n-l,n+l,0,r,d,f),t.painted.quad(u(-l,0,d),u(-l,r,d),u(l,r,d),u(l,0,d))};p(1.04,.915,3,3.105),p(1.165,1.018,3.105,3.18)}function Sd(t,s,e,n){if(!Hc(s))return;const c=3.4,o=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,c,o);for(const l of[-1,1]){const r=n+l*.212;jo(t,e,r-.206,r+.206,c+.008,o-.006,.038,t.timberDark),e(t.timberDark,r-.204,r+.204,.071,.081,c+1.29,c+1.35)}const a=(l,r,d)=>[s.p[0]+s.d[0]*(n+l)+s.n[0]*d,r,s.p[1]+s.d[1]*(n+l)+s.n[1]*d],h=l=>o-.092*(l/.425)**2;for(let l=0;l<13;l++){const r=.85*(l/13-.5),d=.85*((l+1)/13-.5),f=h(r),i=h(d);t.painted.quad(a(d,i,.17),a(r,f,.17),a(r,o,.17),a(d,o,.17)),t.painted.quad(a(d,i,.17),a(d,i,0),a(r,f,0),a(r,f,.17))}const u=(l,r,d,f)=>{e(t.painted,n-l,n+l,0,r,d,f),t.painted.quad(a(-l,d,0),a(-l,d,r),a(l,d,r),a(l,d,0))};u(.61,.25,o+.17,o+.228),u(.533,.182,o+.228,o+.352),u(.688,.32,o+.352,o+.422);const g=(l,r,d)=>[a(-l,d,0),a(l,d,0),a(l,d,r),a(-l,d,r)],m=g(.56,.226,o+.422),p=g(.406,.136,o+.623);for(let l=1;l<4;l++){const r=(l+1)%4;t.painted.quad(m[l],m[r],p[r],p[l])}t.painted.quad(p[0],p[1],p[2],p[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)yl(s,n-.91+l*.12,3.755,.91)}function kd(t,s){const e=Yo.awnings.find(p=>p.id==="np-awning-blue-stripes"),n=Fo(s),c=s.len/2,o=s.len*75/328,a=(p,l,r)=>[s.p[0]+s.d[0]*p+s.n[0]*l,r,s.p[1]+s.d[1]*p+s.n[1]*l],h=Ho,u=h+e.height+e.drop,g=u+.17,m=Math.min(s.H-.35,5.54);for(const[p,l]of[[h,u-.44],[g,m]]){n(t.timberDark,c-o,c+o,-.01,.024,p,l+.105);for(let w=0;w<4;w++){const b=c-o+w*o/2;jo(t,n,b+.005,b+o/2-.005,p,l,.022)}for(const w of[-1,1]){const b=c+w*(o+.105);n(t.painted,b-.105,b+.105,-.01,.155,p,l+.12)}const r=o+.21,d=w=>l+.095*(1-((w-c)/r)**2),f=p===g?.32:.21,i=p===g?.224:.2;for(let w=0;w<16;w++){const b=c-r+w*r/8,x=b+r/8,z=d(b),y=d(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,f,y+.15),a(b,f,z+.15),a(b,f,z+i),a(x,f,y+i)),S.quad(a(x,f,y+i),a(b,f,z+i),a(b,0,z+i),a(x,0,y+i)),S.quad(a(x,f,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,f,z+.15))}for(const w of[-1,1]){const b=c+w*r;if(p===g){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(f,l+.15,l+i)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,c-o-.26,c+o+.26,-.01,.275,g-.1,g);for(const p of[g+.06,g+.76]){n(t.ironB,c-o-.08,c+o+.08,.215,.242,p,p+.026);for(const l of[-1,1]){const r=c+l*(o+.07);n(t.ironB,r-.012,r+.012,.14,.24,p,p+.026)}}for(let p=-8;p<=8;p++){const l=c+p*o/8;n(t.ironB,l-.009,l+.009,.219,.237,g,g+.78),p%2===0&&Math.abs(p)<8&&yl(s,l,g+.39,.228)}}function Pd(t){const s=Yo.arches.find(z=>z.id==="np-alley-arch"),[e,n]=s.from,[c,o]=s.to,a=Math.hypot(c-e,o-n),h=a/2,u=s.depth/2,g=(c-e)/a,m=(o-n)/a,p=(h*h+s.rise*s.rise)/(2*s.rise),l=z=>s.height+s.rise-p+Math.sqrt(p*p-z*z),r=(g*(-184.11-c)+m*(4.2-o))/(-m*(-184.11-c)+g*(4.2-o)),d=z=>Math.max(-u,(z-h+.002)/r),f=(z,y,S)=>[e+g*(z+h)-m*y,S,n+m*(z+h)+g*y],i=t.painted,w=z=>[f(z,d(z),l(z)),f(z,u,l(z)),f(z,u,l(z)-.04),f(z,d(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*r),b.sort((z,y)=>z-y);let x=w(-h);i.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;i.quad(x[S],x[M],y[M],y[S])}x=y}i.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([I,q])=>f(y+I,q,-.03)),A=M.map(([I,q])=>f(y+I,q,l(y+I)-.035));for(let I=0;I<4;I++){const q=(I+1)%4;i.quad(k[I],k[q],A[q],A[I])}i.quad(A[0],A[1],A[2],A[3])}}function i2(t,s=!1){const e=s?"np-awning-blue-stripes":"np-awning-grey",n=Yo.awnings.find(w=>w.id===e),[c,o]=n.wall,a=Math.hypot(o[0]-c[0],o[1]-c[1]),h=[(o[0]-c[0])/a,(o[1]-c[1])/a],u=n.out,g=Fo({p:c,d:h,n:u}),m=s?n.depth:Math.min(1.85,n.depth),p=(s?Ho:1.22-.82)+n.height+n.drop,l=p-n.drop*m/n.depth,r=new Ie,d=(w,b,x)=>[c[0]+h[0]*w+u[0]*b,x,c[1]+h[1]*w+u[1]*b],f=d(0,m,l),i=d(a,m,l);r.quad(f,i,d(a,0,p),d(0,0,p)),r.quad(d(0,m,l-.22),d(a,m,l-.22),i,f),g(t.painted,0,a,-.018,.065,p-.055,p+.028),g(t.painted,0,a,m-.072,m+.008,l-.04,l+.02);for(const w of[.06,a-.06])g(t.ironB,w-.014,w+.014,-.01,.046,l-.04,p),g(t.ironB,w-.014,w+.014,.045,m-.06,l-.035,l-.008);return r}function Dc(t,s,e,n,c,o,a,h){for(const f of[e,n-.05])s(h,f,f+.05,a,a+.035,c,o);for(const f of[c,o-.06])s(h,e+.05,n-.05,a,a+.035,f,f+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,g=e+.046,m=n-.046,p=(f,i,w)=>[t.p[0]+f*t.d[0]+(a+i)*t.n[0],w,t.p[1]+f*t.d[1]+(a+i)*t.n[1]],l=Math.round((o-c-.12)/.055),r=(o-c-.12)/l,d=h.seed;d===12&&(h.seed=14);for(let f=0;f<l;f++){const i=c+.06+f*r,w=[[.033,i],[.011,i+r],[.002,i+r],[.024,i]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?g:m,k=u?m:g;h.quad(p(M,x,z),p(k,x,z),p(k,y,S),p(M,y,S))}}h.seed=d}function Ad(t,s,e){const[n,c]=Yo.awnings.find(g=>g.id==="np-awning-grey").wall,o=((n[0]+c[0])*.5-s.p[0])*s.d[0]+((n[1]+c[1])*.5-s.p[1])*s.d[1],a=Math.hypot(n[0]-c[0],n[1]-c[1])*.3,h=e1,u=h+2.21;e(t.glass,o-a,o+a,-.01,.012,h,u),e(t.timberDark,o-.028,o+.028,.008,.052,h,u),e(t.timberDark,o-a,o+a,.008,.05,h,h+.095),e(t.timberDark,o-a,o+a,.008,.05,u-.074,u),e(t.painted,o-a-.08,o+a+.08,-.008,.135,h,h+.031),e(t.painted,o-a-.08,o+a+.08,-.008,.118,u,u+.093);for(const g of[-1,1]){const m=o+g*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,u);const p=m-g*.05;e(t.timber,p-.012,p+.012,.01,.038,h+.095,u-.074),e(t.timberDark,p-.009,p+.009,.037,.048,h+.095,u-.074);const l=m+g*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),Dc(s,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const r of[h+.26,u-.26])e(t.ironB,m-.054,m+.054,.036,.086,r,r+.047)}}function Ed(t,s,e,n,c){const o=a=>{const h=a.map(([r,d,f])=>{const i=(w,b)=>[s.p[0]+s.d[0]*(e+w)+s.n[0]*b,r,s.p[1]+s.d[1]*(e+w)+s.n[1]*b];return[i(d,f),i(-d,f),i(-d,-.008),i(d,-.008)]}),u=t.painted,[g,m,p,l]=h[0];u.quad(l,p,m,g);for(let r=1;r<h.length;r++){const d=h[r-1],f=h[r];for(let i=0;i<3;i++)u.quad(d[i],d[i+1],f[i+1],f[i])}u.quad(...h[h.length-1])};o([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),o([[c+.17,.59,.108],[c+.29,.59,.108],[c+.34,.71,.285],[c+.39,.71,.285],[c+.42,.6,.165],[c+.6,.43,.085]])}function Id(t,s,e,n){const c=Fo(s),o=s.len;if(o<1.4)return;const a=(s.p[0]+s.q[0])/2,h=(s.p[1]+s.q[1])/2,u=md.some(({box:[l,r,d,f],facing:i})=>a>=l&&a<=d&&h>=r&&h<=f&&i[0]*s.n[0]+i[1]*s.n[1]>.5),g=Math.max(1,Math.floor((o-.6)/2.5)),m=o/g,p=s.H>4.5;for(let l=0;l<g;l++){const r=m*(l+.5),d=Ur(s),f=l===0&&d?3.62:3.4,i=gd(s),w=s.kind==="pool"&&Hc(s),b=d&&l===0||i||w?No([...Object.values(t).map(y=>y.idx),Ka,ro]):void 0,x=e();if(x<.42?(Ns(t,c,r,.95,.85,1.95),e()<.6&&(jo(t,c,r-.46,r-.01,.86,1.94,.008),jo(t,c,r+.01,r+.46,.86,1.94,.008)),_c(t,c,r,.95,.85,1.95,.26),e()<.5&&xl(t,c,r+.85,.32)):x<.62?rd(t,c,r,e()<.5?1:1.4,e):x<.78&&(Ns(t,c,r,.6,1.25,1.85),_c(t,c,r,.6,1.25,1.85,.12)),s.kind==="pool"&&x<.78&&e()<.6&&!u&&!i){const y=Math.min(1,m*.42);nd(t,s,r-y,r+y,2.45,1.15)}b&&(b(),w?zd(t,s,c,r):i?wd(t,s,c):Ad(t,s,c));const z=d||i?No([...Object.values(t).map(y=>y.idx),Ka,ro]):void 0;if(p&&s.kind==="pool"&&e()<.5)u?Ns(t,c,r,.85,f,5.45):ad(t,s,r,3.3,Math.min(1.9,m*.8));else if(p){const y=e();if(y<.55){Ns(t,c,r,.9,3.55,4.85);const S=l2(e)*1.3+.15,M=l2(e)*1.3+.15;r2(t,s,r-.58,.46,3.55,4.85,Math.PI-S,1),r2(t,s,r+.58,.46,3.55,4.85,M,1)}else y<.75?u?Ns(t,c,r,.85,f,5.45):dd(t,c,r,3.3):y<.85&&(Ns(t,c,r,.9,3.55,4.85),jo(t,c,r-.46,r-.01,3.56,4.84,.06),jo(t,c,r+.01,r+.46,3.56,4.84,.06))}if(z==null||z(),p&&d&&l!==1){const y=l===0?o*39/355:.75,S=f+1.24;Ns(t,c,r,y*2,f,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const I=r+M*(A*y/2+.006),q=r+M*((A+1)*y/2-.006);Dc(s,c,Math.min(I,q),Math.max(I,q),f+.012,S-.005,.026,t.timberDark)}const k=r+M*y;c(t.timberDark,Math.min(r,k),Math.max(r,k),.056,.071,f+.58,f+.64)}else{const k=r+M*(y+.12),A=k+M*.32;c(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,f,S),jo(t,c,Math.min(k,A),Math.max(k,A),f,S,.012,t.timberDark)}l===2&&Ed(t,s,r,f,S)}p&&s.kind==="pool"&&Sd(t,s,c,r),l%3===1&&e()<.7&&pd(t,c,Math.min(o-.3,r+m*.5),2.25,n,s)}o>3&&e()<.75&&$r(t,c,.25,s.H),o>7&&e()<.5&&$r(t,c,o-.25,s.H)}function l2(t){return t()}function A1(t,s){const e=Fo(s);e(t.stucco,-.02,s.len+.02,-.22,0,s.H,s.H+.55),e(t.painted,-.04,s.len+.04,-.25,.04,s.H+.55,s.H+.62)}function r1(t,s,e=1){const c=Math.max(.7,Math.min(2.2,e)),o=(.55+c)*.4,a=s.H-.06,h=(d,f)=>[s.p[0]+s.d[0]*d+s.n[0]*f,s.p[1]+s.d[1]*d+s.n[1]*f],u=h(-.05,.55),g=h(s.len+.05,.55),m=h(s.len+.05,-c),p=h(-.05,-c),l=Math.hypot(.55+c,o);t.roof.quadUV([u[0],a,u[1]],[g[0],a,g[1]],[m[0],a+o,m[1]],[p[0],a+o,p[1]],[0,0],[s.len+.1,0],[s.len+.1,l],[0,l]),t.soffit.quad([g[0],a-.05,g[1]],[u[0],a-.05,u[1]],[p[0],a+o-.05,p[1]],[m[0],a+o-.05,m[1]]),t.soffit.quad([u[0],a-.05,u[1]],[g[0],a-.05,g[1]],[m[0],a+o-.05,m[1]],[p[0],a+o-.05,p[1]]);const r=Fo(s);for(let d=.18;d<s.len-.1;d+=.5)r(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);r(t.timberDark,-.05,s.len+.05,.55-.08,.55-.02,a-.12,a-.02),r(t.eaveClay,-.05,s.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,f]=[s.p[0]+s.n[0]*.5800000000000001,s.p[1]+s.n[1]*.5800000000000001];for(let i=.1;i<0;i+=.21){const w=new Bo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(s.n[0],s.n[1])),w.translate(d+s.d[0]*i-s.n[0]*.028,a+.018,f+s.d[1]*i-s.n[1]*.028),Ga.push(w)}}r(t.stucco,-.05,s.len+.05,-c-.14,-c+.02,s.H-.1,a+o),r(t.terra,-.06,s.len+.06,-c-.12,-c+.1,a+o-.02,a+o+.07),r(t.terra,-.06,s.len+.06,-c-.08,-c+.06,a+o+.07,a+o+.12);for(const d of[-.05,s.len+.05]){const f=h(d,.55),i=h(d,-c);t.stucco.quad([f[0],a-.05,f[1]],[i[0],a-.05,i[1]],[i[0],a+o-.03,i[1]],[f[0],a-.03,f[1]]),t.stucco.quad([f[0],a-.03,f[1]],[i[0],a+o-.03,i[1]],[i[0],a-.05,i[1]],[f[0],a-.05,f[1]])}}function Xn(t,s,e,n,c,o,a,h,u=o){const g=new Os;g.moveTo(-e,n),g.lineTo(-o,n),g.lineTo(-o,a),g.absellipse(0,a,o,u,Math.PI,0,!0),g.lineTo(o,n),g.lineTo(e,n),g.lineTo(e,c),g.lineTo(-e,c),g.lineTo(-e,n);const m=new Js(g,{depth:h,bevelEnabled:!1,curveSegments:28}),[p,l]=ft(t,s,0),r=new go().makeBasis(new lt(t.az,0,-t.ax),new lt(0,1,0),new lt(t.ax,0,t.az));return r.setPosition(p,0,l),m.applyMatrix4(r),m}function Ee(t,s,e,n,c,o,a,h){const[u,g]=ft(s,(e+n)/2,(c+o)/2);t.obox(u,g,s.ax,s.az,n-e,o-c,a,h)}function Td(t){const e=new Ie,n=new ps;n.name="architecture";const c=new Ie,o={stucco:new Ie,painted:new Ie,glass:new Ie,timber:new Ie,timberDark:new Ie,ironG:new Ie,ironB:new Ie,terra:new Ie,eaveClay:new Ie,roof:new Ie,lantern:new Ie,ceramic:new Ie,rubber:new Ie,soffit:new Ie,pane:new Ie,awning:new Ie,shutterG:new Ie,coir:new Ie,hose:new Ie},a=[],h=[],u=[],g=[],m=We(no.origin,no.along),p=[];ro=[],Ga=[],Ka=[];const l=od();for(const it of V3)l.push([ms(it)]);const r=Rn.filter(it=>!it.passage||it.passage==="Calle Elena covered walkway").map(it=>[ms(it.ring),...it.holes.map(ms)]);let d=[];try{d=xi.difference(xi.union(r[0],...r.slice(1)),...l)}catch(it){console.warn("pilot: clipping failed",it),d=r.map(wt=>wt)}const f=(it,wt)=>{for(const St of Rn)if(fo(it,wt,St.ring)){const At=vn(St.id)/4294967296;return St.floors>=2?5.75+At*.5:St.floors===1?3.15+At*.3:2.6}return 5.9};for(const it of d){const wt=it[0];if(Math.abs(hs(wt))<1.5)continue;let St=0,At=0;for(const qt of wt)St+=qt[0],At+=qt[1];St/=wt.length,At/=wt.length;let Dt=f(St,At);if(!fo(St,At,wt)){const qt=wt[0],Bt=wt[1];Dt=f((qt[0]+Bt[0])/2+.01,(qt[1]+Bt[1])/2+.01)}o.stucco.seed=vn(String(St.toFixed(1)))%997/997;const It=Kt(vn(St.toFixed(1)+"/"+At.toFixed(1)))()<.62,Ct=it.map((qt,Bt)=>{const m0=qt.slice(0,-1),Nt=hs(m0);return(Bt===0?Nt>0:Nt<0)?m0:m0.slice().reverse()}),s0=Ct[0],h0=s0.findIndex(qt=>Us(qt,mc[0])),B0=h0>=0&&[...ia,mc[3]].every((qt,Bt)=>Us(qt,s0[(h0+Bt)%s0.length]));B0&&bd(o,Dt);const S0=s0.findIndex(qt=>Us(qt,x1[0])),yt=S0>=0&&x1.every((qt,Bt)=>Us(qt,s0[(S0+Bt)%s0.length]));yt&&Md(o,Dt);for(const qt of Ct)for(let Bt=0;Bt<qt.length;Bt++){const m0=B0&&qt===s0&&(Bt-h0+qt.length)%qt.length<ia.length,Nt=qt[Bt],t0=qt[(Bt+1)%qt.length],L0=yt&&qt===s0&&(Bt-S0+qt.length)%qt.length<3,ce=L0&&Us(Nt,x1[1])?1:[24,25].find(o0=>Us(Nt,w1[o0])&&Us(t0,w1[o0+1])),Me=L0?Sl:m0?Ml:Dt,_t=t0[0]-Nt[0],n0=t0[1]-Nt[1],e0=Math.hypot(_t,n0);if(e0<.05)continue;const Jt=[_t/e0,n0/e0],Yt=[Jt[1],-Jt[0]],[u0,P0]=O0(qo,(Nt[0]+t0[0])/2,(Nt[1]+t0[1])/2),w0=L0||ce?o.painted:u0>-2&&u0<32&&Math.abs(P0)<12?c:o.stucco,F0=bl(Nt,t0);F0?id(o,{p:Nt,d:Jt,n:Yt,len:e0,H:Dt},F0==="loggia"):w0.quad([t0[0],-.02,t0[1]],[Nt[0],-.02,Nt[1]],[Nt[0],Me,Nt[1]],[t0[0],Me,t0[1]],0,-.02);const M0=(Nt[0]+t0[0])/2+Yt[0]*.5,c0=(Nt[1]+t0[1])/2+Yt[1]*.5;if($3(M0,c0))continue;let C0="back";for(const o0 of Ls)Fn(o0,M0,c0).d<o0.front+.6&&(C0="lane");M0>Re.x0&&M0<Re.x1&&c0>Re.z0&&c0<Re.z1&&(C0="pool");{const o0=c0>68?jr:Lr,x0=o0[0]-M0,ue=o0[1]-c0,Z0=Math.hypot(x0,ue);C0==="back"&&Z0<30&&(x0*Yt[0]+ue*Yt[1])/Z0>.55&&e0>2.5&&(C0="pool")}const K0=gs(cs[0],M0,c0,.6)||gs(cs[1],M0,c0,.8)||gs(cs[3],M0,c0,.8);K0&&(C0="back");const Se=M3(M0,c0)||ce?No([...Object.values(o).map(o0=>o0.idx),ro,Ga,h,Ka]):void 0,V0={p:Nt,q:t0,d:Jt,n:Yt,len:e0,H:Dt,kind:C0};let Ht=.2;{const o0=(Nt[0]+t0[0])/2,x0=(Nt[1]+t0[1])/2;for(;Ht<8&&fo(o0-Yt[0]*Ht,x0-Yt[1]*Ht,wt);)Ht+=.2}if(C0==="back"&&!K0&&qt===Ct[0]&&e0>2.4){const o0=(Nt[0]+t0[0])/2+Yt[0]*1.6,x0=(Nt[1]+t0[1])/2+Yt[1]*1.6;let Z0=o0>p1.x0-12&&o0<p1.x1+12&&x0>p1.z0-12&&x0<p1.z1+12&&!c2(d,o0,x0);for(const oe of cs)gs(oe,o0,x0,.6)&&(Z0=!1);Z0&&hd(o,V0,Kt(vn("b"+Nt[0].toFixed(2)+","+Nt[1].toFixed(2))))}if(vd(V0))kd(o,V0),u.push({p:Nt,q:t0,n:Yt,top:Math.min(Dt,3.2)});else if(C0==="lane"||C0==="pool"){const o0=Kt(vn(Nt[0].toFixed(2)+","+Nt[1].toFixed(2)));Id(o,V0,o0,h),o0()<.35&&e0>2&&u.push({p:Nt,q:t0,n:Yt,top:Math.min(Dt,3.2),shadeHost:Ur(V0)})}if(L0||ce){Se==null||Se(),ce&&yd(o,V0,ce),L0||A1(o,V0);continue}m0||qt!==Ct[0]||(Ur(V0)||xd(V0)||Hc(V0)||Us(Nt,w1[26])&&Us(t0,w1[27])?A1(o,V0):It||C0==="lane"||C0==="pool"?e0>.8&&r1(o,V0,Ht/2-.05):F0==="loggia"?ld(o,V0):e0>.3&&A1(o,V0)),Se==null||Se()}if(It&&Math.abs(hs(wt))>28&&fo(St,At,wt)){const qt=Kt(vn("ch"+St.toFixed(1))),Bt=St+(qt()-.5)*1.5,m0=At+(qt()-.5)*1.5;fo(Bt,m0,wt)&&fd(o,Bt,m0,Dt-.1,1.7+qt()*.5)}try{const qt=B0?mc.slice(0,3).concat([...s0.slice(h0),...s0.slice(0,h0)].slice(ia.length)):yt?ta.concat([...s0.slice(S0),...s0.slice(0,S0)].slice(x1.length)):s0;o.painted.horizontal(qt,Dt,!0,void 0,Ct.slice(1))}catch{}}const i=T0,w=6.15,b=xs;o.painted.horizontal($e(i,0,b,-se-.26,se+.26),nn,!1),Ee(o.stucco,i,0,b,-se-.3,se+.3,nn,w);const{risers:x,rampLength:z,rampAcross:y}=xo.level,S=(it,wt,St,At)=>{const Dt=$e(i,it,wt,St,At);for(let It=0;It<4;It++){const[Ct,s0]=Dt[It],[h0,B0]=Dt[(It+1)%4];o.terra.quad([Ct,0,s0],[Ct,U0,s0],[h0,U0,B0],[h0,0,B0])}o.terra.horizontal(Dt,0,!1)};S(x[2]+.04,b,-se,y[0]),S(xo.level.rampLength,b,y[0],se),S(ho.a0,ho.a1,-ho.hw,ho.hw);const M=U0/x.length;for(let it=0;it<2;it++){const wt=x[it];Ee(o.painted,i,wt,x[it+1],-se,y[0],0,(it+1)*M-.03),Ee(o.terra,i,wt+.04,x[it+1],-se,y[0],(it+1)*M-.03,(it+1)*M),Ee(o.painted,i,wt,wt+.04,-se,y[0],(it+1)*M-.03,(it+1)*M+.004)}Ee(o.painted,i,x[2],x[2]+.04,-se,y[0],0,U0+.004);{const it=y[0],wt=se,St=ft(i,0,it),At=ft(i,0,wt),Dt=ft(i,z,it),It=ft(i,z,wt);o.rubber.quad([St[0],0,St[1]],[At[0],0,At[1]],[At[0],.005,At[1]],[St[0],.005,St[1]]),o.rubber.quad([St[0],.005,St[1]],[At[0],.005,At[1]],[It[0],U0,It[1]],[Dt[0],U0,Dt[1]]),o.painted.quad([St[0],0,St[1]],[Dt[0],0,Dt[1]],[Dt[0],U0,Dt[1]],[St[0],.005,St[1]])}const k=[],A=se-.05;k.push(Xn(i,-.3,se+.3,0,w,A,1.72,.3,A*gl)),k.push(Xn(i,b-.3,se+.3,U0-.01,w,1.15,U0+1.42,.32));const I=new Set(k),q=(it,wt)=>{const St=it.map(([At,Dt])=>ft(i,At,Dt));o.painted.horizontal(St,wt,!1),o.painted.horizontal(St,wt+.08);for(let At=0;At<St.length;At++){const[Dt,It]=St[At],[Ct,s0]=St[(At+1)%St.length];o.painted.quad([Ct,wt,s0],[Dt,wt,It],[Dt,wt+.08,It],[Ct,wt+.08,s0])}};for(const it of[-1,1]){const wt=se+.004,St=ho.hw+.004,At=[[b-.36,1.11],[b+.08,1.11],[b+.08,St],[b+.016,St],[b+.016,1.154],[b-.296,1.154],[b-.296,wt],[b-.36,wt]];it<0&&At.reverse(),q(At.map(([Dt,It])=>[Dt,It*it]),U0+1.37)}q([[-.36,-se-.3],[-.28,-se-.296],[-.28,-se+.046],[-.36,-se+.05]],1.67);const _=ho;Ee(o.stucco,i,_.a0,_.a1+.3,-_.hw-.3,-_.hw,0,3.4);const P=(it,wt,St,At,Dt,It,Ct)=>{const s0=Dt>0?Math.min(St,_.a1-.205):St;Ee(it,i,wt,s0,_.hw-Dt,_.hw-At,It,Ct),It>0&&it.horizontal($e(i,wt,s0,_.hw-Dt,_.hw-At),It,!1)},G=.165;P(o.stucco,_.a0,_.a1+.3,-.3,-G,0,3.4);let E=_.a0;for(const[it,wt,St,At]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Dt=it-wt,It=it+wt;P(o.stucco,E,Dt,-G,0,0,3.4),P(o.terra,Dt,It,-G,0,0,U0+.04);const Ct=new Os;Ct.moveTo(-wt,St),Ct.quadraticCurveTo(0,St+2*At,wt,St),Ct.lineTo(wt,3.4),Ct.lineTo(-wt,3.4),Ct.closePath();const s0=new Js(Ct,{depth:G,bevelEnabled:!1,curveSegments:16}),[h0,B0]=ft(i,it,_.hw);s0.applyMatrix4(new go().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(h0,0,B0)),k.push(s0);for(let S0=0;S0<8;S0++){const yt=1.38+.084*S0;P(o.ceramic,it-.04,it+.04,-G,-G+.012,yt,yt+.081)}E=It}P(o.painted,11.4,12.16,0,.07,2.52,2.63),P(o.painted,11.36,12.17,0,.1,2.63,2.68),P(o.stucco,E,12.33,-G,0,0,3.4),P(o.stucco,12.71,_.a1+.3,-G,0,0,3.4),P(o.stucco,12.33,12.71,-G,0,0,.82),P(o.stucco,12.33,12.71,-G,0,2.46,3.4),P(o.timberDark,12.33,12.71,-G,-.12,.82,2.46),_c(o,P,12.52,.38,.85,2.43,.095,!0);const L=l1.opening/2+l1.pierWidth/2,R=.075,W=L-l1.pierWidth/2,j=(W+R)/2,F=U0+2,C=F-U0-.06,Q=C/2,et=_.a1;for(const it of[-L,0,L]){const wt=it===0?R:l1.pierWidth/2;Ee(o.painted,i,et-.13,et+.13,it-wt,it+wt,U0,F),Ee(o.painted,i,et-.17,et+.17,it-wt-.04,it+wt+.04,F-.055,F)}const rt=(it,wt,St,At,Dt,It)=>{const Ct=s0=>{const h0=Math.abs(s0),B0=h0<At?h0/At:1+(h0-At)/(St-At);return Dt+It*(.74-.26*Math.cos(B0*Math.PI))};for(const s0 of[!1,!0]){const h0=new Os,B0=s0?.36:.28;h0.moveTo(-St,s0?Ct(-St)-.044:Dt);for(let Bt=1;Bt<=24;Bt++){const m0=St*(Bt/12-1);h0.lineTo(m0,s0?Ct(m0)-.044:Dt)}for(let Bt=24;Bt>=0;Bt--){const m0=St*(Bt/12-1);h0.lineTo(m0,Ct(m0)-(s0?0:.044))}h0.closePath();const S0=new Js(h0,{depth:B0,bevelEnabled:!1}),[yt,qt]=ft(i,it-B0/2,wt);S0.applyMatrix4(new go().makeBasis(new lt(-i.cx,0,-i.cz),new lt(0,1,0),new lt(i.ax,0,i.az)).setPosition(yt,0,qt)),k.push(S0)}};rt(et,0,_.hw,j,F,.16);for(const it of[-1,1]){const wt=it*j,St=(W-R)/2,At=wt-.0425,Dt=wt+.0425,It=F+.014;Ee(o.ironB,i,et-.151,et-.138,At,Dt,It,It+.08),o.ironB.horizontal($e(i,et-.151,et-.138,At,Dt),It,!1);const Ct=(B0,S0,yt,qt)=>Ee(o.ironB,i,et-S0,et+S0,wt+B0-S0,wt+B0+S0,U0+yt,U0+qt);for(const B0 of[-1,1]){Ct(B0*(St-.02),.019,.05,C);const S0=B0*(St-.02)*.63;Ct(S0,.011,.05,Q-.042),Ct(S0,.011,Q+.042,C);const[yt,qt]=ft(i,et,wt+S0),Bt=new xn(.045,.01,6,16);Bt.rotateY(Math.atan2(-i.cz,i.cx)).translate(yt,U0+Q,qt),ro.push(Bt),Ct(B0*(St-.02)*.31,.009,.05,C);for(const m0 of[-1,1]){const Nt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([t0,L0])=>{const[ce,Me]=ft(i,et,wt+B0*t0);return new lt(ce,U0+Q+m0*L0,Me)});ro.push(new Nn(new Sn(Nt),14,.007,5,!1))}}Ct(0,.01,.05,C);const s0=wt+it*(St-.02),h0=wt-it*(St-.055);Ee(o.ironB,i,et-.041,et+.029,h0-.05,h0+.05,U0+Q-.15,U0+Q+.025);for(const B0 of[.17,C-.405]){Ee(o.ironB,i,et-.031,et+.031,s0-.049,s0+.049,U0+B0,U0+B0+.045);const[S0,yt]=ft(i,et-.028,s0);ro.push(Is([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],S0,U0+B0-.02,yt,10))}for(const B0 of[.05,C-.045])Ee(o.ironB,i,et-.034,et+.034,wt-St,wt+St,U0+B0,U0+B0+.045)}const Z=Wo,ct=U0+2.25;for(const it of[-1,1]){const wt=(Dt,It,Ct,s0,h0,B0,S0)=>Ee(Dt,i,It,Ct,it>0?s0:-h0,it>0?h0:-s0,B0,S0);wt(o.stucco,Z.a0,Z.a1+.3,Z.hw,Z.hw+.3,0,ct),wt(o.painted,Z.a0,Z.a1+.3,Z.hw-.04,Z.hw+.34,ct,ct+.07),wt(o.painted,Z.a0+.3,Z.a1-.3,Z.path,Z.path+.1,U0,U0+.16);const St=ft(i,it>0?Z.a0+.4:Z.a1-.4,it*Z.hw),At=ft(i,it>0?Z.a1-.4:Z.a0+.4,it*Z.hw);u.push({p:St,q:At,n:[-i.cx*it,-i.cz*it],top:ct+.05});for(let Dt=Z.a0+.6;Dt<Z.a1-.4;Dt+=.6){const[It,Ct]=ft(i,Dt,it*(Z.path+Z.hw)/2+it*.05);g.push({x:It,z:Ct,nx:i.cx*it,nz:i.cz*it,width:Z.hw-Z.path-.12,lane:"garden",s:Dt})}}for(const it of[-1,1]){const wt=(Dt,It,Ct,s0,h0,B0,S0)=>Ee(Dt,i,It,Ct,it>0?s0:-h0,it>0?h0:-s0,B0,S0);wt(o.stucco,_.a0,_.a1+.3,_.hw,_.hw+.3,3.4,6.14),wt(o.painted,_.a0,_.a1+.32,_.hw-.025,_.hw+.32,6.14,6.22),wt(o.stucco,_.a1+.1,_.a1+.3,_.hw+.3,Z.hw,0,6.14),wt(o.painted,_.a1+.08,_.a1+.32,_.hw+.32,Z.hw,6.14,6.22),wt(o.stucco,Z.a0,Z.a1+.3,Z.hw,Z.hw+.3,ct+.07,6.14),wt(o.painted,Z.a0,Z.a1+.3,Z.hw-.025,Z.hw+.32,6.14,6.22);const St=_.a1-(it>0?.98:1.38),At=it>0?3.63:3.82;wt(o.timberDark,St-.44,St+.44,_.hw-.055,_.hw,At,5.25);for(let Dt=0;Dt<2;Dt++){const It=St-.395+.405*Dt;wt(o.shutterG,It,It+.385,_.hw-.071,_.hw-.055,At+.04,5.21)}wt(o.terra,St-.5,St+.5,_.hw-.2,_.hw,At-.065,At),o.painted.horizontal($e(i,St-.5,St+.5,it*_.hw,it*(_.hw-.2)),At-.065,!1);for(let Dt=-4;Dt<=4;Dt++)wt(o.ironB,St+Dt*.11-.009,St+Dt*.11+.009,_.hw-.168,_.hw-.15,At,At+.88);wt(o.ironB,St-.46,St+.46,_.hw-.18,_.hw-.14,At+.88,At+.915);for(const Dt of[St-.46,St+.44])wt(o.ironB,Dt,Dt+.02,_.hw-.14,_.hw,At+.88,At+.915)}{const St=(At,Dt,It,Ct,s0,h0)=>Ee(At,i,27.85-Ct,27.85+Ct,-.52+Dt,-.52+It,s0,h0);for(const At of[-1,1]){const Dt=At*.575;St(o.painted,Math.min(.99*At,1.54*At),Math.max(.99*At,1.54*At),.14,0,2.56);for(let It=-3;It<=3;It++){const Ct=Dt+It*.135;St(o.ironB,Ct-.013,Ct+.013,.017,.04,2.3)}for(const It of[.04,2.26])St(o.ironB,Dt-.415,Dt+.415,.021,It,It+.04);if(At<0)for(let It=0;It<6;It++){const Ct=Dt-.405+It*.135;Ee(o.timber,i,27.85+.028,27.85+.075,-.52+Ct,-.52+Ct+.133,0,2.3)}}St(o.painted,-.16,.16,.14,0,2.3),St(o.painted,-.99,.99,.14,2.3,2.56),rt(27.85,-.52,1.27,.575,2.56,.16),Ee(o.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ee(o.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const mt=Rn.find(it=>it.id==="6265201UF1366N_part2");if(mt){const[it,wt]=[...mt.ring].sort((m0,Nt)=>O0(i,...m0)[0]-O0(i,...Nt)[0]).slice(0,2).sort((m0,Nt)=>O0(i,...m0)[1]-O0(i,...Nt)[1]),St=wt[0]-it[0],At=wt[1]-it[1],Dt=Math.hypot(St,At),It=Dt/2,Ct=We([(it[0]+wt[0])/2,(it[1]+wt[1])/2],[At,-St]),s0=(m0,Nt,t0,L0,ce,Me,_t)=>Ee(m0,Ct,Nt,t0,L0,ce,Me,_t),h0=2.17,B0=1.08,S0=4.22,yt=5.7,qt=6.06,Bt=2.2;k.push(Xn(Ct,0,It,0,S0,B0,h0,.32)),s0(o.stucco,.32,Bt,-It,It,h0+B0,qt),o.soffit.horizontal($e(Ct,.32,Bt,-B0,B0),h0+B0,!1),s0(o.painted,0,.32,-It,It,yt,qt),s0(o.painted,-.035,.32,-.083,.083,S0,yt),s0(o.painted,-.055,0,-It,It,yt,yt+.07),s0(o.painted,-.052,0,-It,It,S0-.1,S0),s0(o.ironB,-.065,0,-.054,.054,3.55,3.92),s0(o.ironB,-.265,-.065,-.02,.02,3.83,3.87),s0(o.pane,-.342,-.158,-.092,.092,3.51,3.83),s0(o.ironB,-.38,-.12,-.13,.13,3.83,3.89),s0(o.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const m0 of[-.092,.092])s0(o.ironB,-.353,-.329,m0-.012,m0+.012,3.51,3.83);for(const m0 of[-1,1]){const Nt=(t0,L0,ce,Me,_t,n0,e0)=>s0(t0,L0,ce,m0>0?Me:-_t,m0>0?_t:-Me,n0,e0);Nt(o.stucco,.32,Bt,B0,It,0,h0+B0),Nt(o.painted,0,.32,It-.16,It,S0,yt),Nt(o.timberDark,.12,.32,.083,It-.16,S0,yt);for(let t0=0;t0<3;t0++){const L0=(It-.3)/3,ce=.12+t0*L0;if(t0===2){Nt(o.timberDark,.065,.12,ce,ce+L0-.035,S0+.06,yt-.065);for(let Me=0;Me<18;Me++){const _t=S0+.092+.074*Me;Nt(o.timber,.043,.065,ce+.023,ce+L0-.058,_t,_t+.042)}}else Nt(o.glass,.1,.12,ce,ce+L0-.035,S0+.06,yt-.065);t0<2&&Nt(o.timberDark,.085,.1,ce,ce+L0-.035,S0+.67,S0+.703)}}for(const m0 of[-1,1]){const Nt=m0<0?-It+.16:.083,t0=m0<0?-.083:It-.16;s0(o.painted,-.075,.12,Nt,t0,S0,S0+.045),o.painted.horizontal($e(Ct,-.075,0,Nt,t0),S0,!1)}for(let m0=0;m0<16;m0++){const[Nt,t0]=ft(Ct,-.589,(m0-7.5)*Dt/16),L0=new xn(.074,.012,5,9,Math.PI);L0.rotateY(Math.atan2(-Ct.cz,Ct.cx)).translate(Nt,qt-.081,t0),Ga.push(L0)}r1(o,{p:wt,d:[-Ct.cx,-Ct.cz],n:[-Ct.ax,-Ct.az],len:Dt,H:qt},1.7)}Ee(o.painted,i,Z.a1-.032,Z.a1+.232,-1.7,Z.hw,ct,ct+.055),S(Z.a0,Z.a1+.3,-1.7,Z.hw),Ee(o.painted,i,Z.a1,Z.a1+.2,-1.7,Z.hw,U0,ct),u.push({p:ft(i,_.a0+.2,_.hw),q:ft(i,_.a1-.2,_.hw),n:[-i.cx,-i.cz],top:3.4}),u.push({p:ft(i,_.a1-.2,-_.hw),q:ft(i,_.a0+.2,-_.hw),n:[i.cx,i.cz],top:3.4});const Wt=[],$t=[],Ft=new Ie,Qt=new Ie,f0=(it,wt,St,At)=>{const[Dt,It]=ft(i,it,wt),Ct=new lt(-Math.sign(wt)*i.cx,0,-Math.sign(wt)*i.cz),s0=new on().setFromUnitVectors(new lt(0,1,0),Ct),h0=Is([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Wt.push(h0.applyQuaternion(s0).translate(Dt,U0+St,It)),Wt.push(new Wa(At,14,10).translate(Dt+.045*Ct.x,U0+St,It+.045*Ct.z))};for(const{side:it,along:wt,width:St,height:At,bays:Dt}of Ja){const It=(Bt,m0,Nt,t0,L0,ce,Me)=>Ee(Bt,i,m0,Nt,it*se-Math.max(it*t0,it*L0),it*se-Math.min(it*t0,it*L0),U0+ce,U0+Me),Ct=wt-St/2,s0=wt+St/2,h0=6.55,B0=ma/2,S0=Dt[0]-B0,yt=Dt[1]+B0;for(const[Bt,m0]of[[0,S0],[Dt[0]+B0,Ct-.1],[s0+.1,Dt[1]-B0],[yt,h0-.44],[h0+.44,b]])if(it<0&&Bt===0){const Nt=x[1],t0=m0-.16,L0=-Xa-.06;It(o.painted,Bt,Nt,L0,0,-U0,2.65),It(o.painted,Nt,t0,L0,-.18,-U0,2.65),It(o.painted,t0,m0,L0,0,-U0,2.65),It(o.painted,Nt,t0,-.18,0,-U0,-.008),It(o.terra,Nt,t0,-.18,0,-.008,0)}else It(o.painted,Bt,m0,-Xa-.06,0,-U0,2.65);It(Ft,S0,yt,-.025,.016,-.04,Ws),It(o.painted,Ct-.1,s0+.1,-.3,0,At+.08,2.65),o.painted.horizontal($e(i,Ct-.1,s0+.1,it*se,it*(se+.27)),U0+At+.08,!1),It(o.terra,Ct-.1,s0+.1,-.26,-.025,0,Ws);for(const Bt of Dt){const m0=Bt-B0,Nt=Bt+B0,t0=Xa,L0=Ws;It(o.terra,m0,Nt,-t0-.04,-.025,0,L0);const ce=new Os;ce.moveTo(-B0,2.1),ce.quadraticCurveTo(0,2.32,B0,2.1),ce.lineTo(B0,2.65),ce.lineTo(-B0,2.65),ce.closePath();const Me=new Js(ce,{depth:t0+.05,bevelEnabled:!1,curveSegments:18}),[_t,n0]=ft(i,Bt,it*se+Math.min(it,0)*(t0+.05));Me.applyMatrix4(new go().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(_t,U0,n0));const e0=new _e(Me,t.painted);e0.castShadow=e0.receiveShadow=!0,n.add(e0);const Jt=it>0&&Bt===Dt[1],Yt=Jt?o.timberDark:o.timber,u0=(Ht,o0,x0,ue,Z0,oe,re)=>It(Ht,Bt+o0,Bt+x0,ue-t0,Z0-t0,L0+oe,L0+re);u0(o.timberDark,-B0,B0,-.07,-.015,0,2.14),u0(o.timberDark,-.415,.415,-.016,.008,.015,1.99);const P0=Yt.seed;for(const Ht of[-1,1])u0(o.timberDark,Ht*.438-.023,Ht*.438+.023,-.016,.036,0,2.045),Yt.seed=2,u0(Yt,Ht*.373-.036,Ht*.373+.036,.007,.026,.02,1.98),Yt.seed=P0;const w0=.337;Yt.seed=3;for(const Ht of[.02,.82,1.9])u0(Yt,-w0,w0,.007,.026,Ht,Ht+.08);for(let Ht=0;Ht<6;Ht++){const o0=-.33+Ht*.11;Yt.seed=(Jt?-1:1)*(4+Ht);for(const[x0,ue]of[[.1,.82],[.9,1.9]])u0(Yt,o0,o0+.106,.008,.017,x0,ue)}Yt.seed=P0;const F0=it<0&&Bt===Dt[1],M0=Jt?1.52:1.36,c0=Jt?ro:$t,C0=(Ht,o0,x0,ue,Z0,oe)=>{const re=it*(se+t0-Z0),Ae=it*(se+t0-ue);Ht.horizontal($e(i,Bt+o0,Bt+x0,Math.min(re,Ae),Math.max(re,Ae)),U0+L0+oe,!1)};C0(o.timberDark,-.415,.415,-.015,.008,.015),Yt.seed=3,C0(Yt,-.409,.409,.008,.026,.02);for(const Ht of[.82,1.9]){C0(Yt,-w0,w0,.017,.026,Ht),C0(Yt,-w0,-.33,.008,.017,Ht),C0(Yt,.326,w0,.008,.017,Ht);for(let o0=1;o0<6;o0++){const x0=-.33+o0*.11;C0(Yt,x0-.004,x0,.008,.017,Ht)}}if(Yt.seed=P0,Jt)u0(o.ironB,-.096,.096,.016,.019,M0-.1,M0+.1),u0(o.glass,-.089,.089,.019,.021,M0-.093,M0+.093),C0(o.glass,-.089,.089,.019,.021,M0-.093),C0(o.ironB,-.096,.096,.017,.019,M0-.1),C0(o.ironB,-.004,0,.016,.017,M0-.1);else if(F0){const Ht=(x0,ue)=>[[-x0,-x0],[x0,-x0],[x0,x0],[-x0,x0]].map(([Z0,oe])=>{const[re,Ae]=ft(i,Bt+Z0,-se-t0+ue);return[re,U0+L0+M0+oe,Ae]});let o0=Ht(.095,.008);for(const[x0,ue]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const Z0=Ht(x0,ue);for(let oe=0;oe<4;oe++){const re=(oe+1)%4;Yt.quad(o0[oe],o0[re],Z0[re],Z0[oe])}o0=Z0}u0(o.glass,-.057,.057,.008,.02,M0-.057,M0+.057),C0(o.glass,-.057,.057,.017,.02,M0-.057)}else u0(o.glass,-.117,.117,.017,.02,1.23,1.49),C0(o.glass,-.117,.117,.017,.02,1.23);const K0=Jt?.008:.011,pe=Jt?.276:.36,Se=Ht=>{const o0=Ht.getAttribute("uv");for(let x0=0;x0<o0.count;x0++)o0.setX(x0,-512);c0.push(Ht)};if(F0){const[Ht,o0]=ft(i,Bt,-se-t0),x0=new go().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(Ht,U0+L0+M0,o0),ue=.045,Z0=ue-.0068,oe=ue+.0068,re=[];for(let Ge=0;Ge<4;Ge++)for(const[qe,ye]of[[-oe,-oe],[-oe,-.1343],[-Z0,-.1343],[-Z0,-oe],[Z0,-oe],[Z0,-.1343],[oe,-.1343]])re.push(new lo(qe,ye).rotateAround(new lo,Ge*Math.PI/2));const Ae=new Os(re);Ae.holes.push(new i3().moveTo(-Z0,-Z0).lineTo(-Z0,Z0).lineTo(Z0,Z0).lineTo(Z0,-Z0).closePath()),Se(new Js(Ae,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(x0));for(const Ge of[-ue,ue])for(const qe of[-.127,.127])for(const[ye,Ze]of[[Ge,qe],[qe,Ge]])Se(new Zo(.012,.012,.02).translate(ye,Ze,.026).applyMatrix4(x0))}else for(const Ht of Jt?[-.044,.044]:[-.11,0,.11]){const[o0,x0]=ft(i,Bt+Ht,it*(se+t0-(Jt?.03:.034)));Se(new Bo(K0,K0,pe,10).translate(o0,U0+L0+M0,x0));for(const Ae of Jt?[M0-.126,M0+.126]:[1.19,1.53]){const[Ge,qe]=ft(i,Bt+Ht,it*(se+t0-.023));ro.push(new Wa(.017,10,6).translate(Ge,U0+L0+Ae,qe))}const[ue,Z0]=ft(i,Bt,it*(se+t0-(Jt?.044:.051))),oe=new on().setFromUnitVectors(new lt(0,1,0),new lt(i.ax,0,i.az)),re=Jt?.008:.01;Se(new Bo(re,re,pe,10).applyQuaternion(oe).translate(ue,U0+L0+M0+Ht,Z0))}if(Jt){const Ht=new Os;Ht.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const o0=new _e(new Js(Ht,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),t1(null,new z0(.012,.019,.038),"elenaBlankTile")),[x0,ue]=ft(i,Bt,se-.009);o0.name="elena-blank-tile",o0.position.set(x0,U0+2.325,ue),o0.rotation.y=Math.atan2(-i.az,i.ax),o0.receiveShadow=!0,n.add(o0);const Z0=(ye,Ze)=>{const Le=(Ye,De)=>{const[ze,je]=ft(i,Bt+Ye,se+t0-Ze);return[ze,U0+L0+De,je]},Ve=1.976+(ye-.406);return[Le(-ye,0),Le(-ye,Ve),Le(ye,Ve),Le(ye,0)]};let oe=Z0(.406,.007);for(const[ye,Ze]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const Le=Z0(ye,Ze);for(let Ve=0;Ve<3;Ve++)Yt.quad(oe[Ve],Le[Ve],Le[Ve+1],oe[Ve+1],ye,0);oe=Le}u0(o.ironB,-B0,-.431,.034,.078,1.49,1.61),o.ironB.horizontal($e(i,m0,Bt-.431,se+t0-.078,se+t0-.034),U0+L0+1.49,!1);const[re,Ae]=ft(i,Bt-.32,se+t0-.024),Ge=new on().setFromUnitVectors(new lt(0,1,0),new lt(-i.cx,0,-i.cz)),qe=ye=>Is(ye,0,0,0,14).applyQuaternion(Ge).translate(re,U0+L0+.86,Ae);ro.push(qe([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),Wt.push(qe([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else f0(Bt-.32,it*(se+t0-.025),L0+.86,.03);const V0=(Ht,o0,x0)=>{const ue=it*(se+o0),Z0=x0/2,oe=$e(i,Ht-Z0,Ht+Z0,ue-Z0,ue+Z0);if(Jt)for(let re=0;re<4;re++){const[Ae,Ge]=oe[re],[qe,ye]=oe[(re+1)%4],Ze=U0+L0+.004,Le=Ze+.002;o.terra.quad([Ae,Ze,Ge],[Ae,Le,Ge],[qe,Le,ye],[qe,Ze,ye])}Qt.horizontal(oe,U0+L0+.006,!0,(re,Ae)=>{const[Ge,qe]=O0(i,re,Ae);return[.5-it*(Ge-Ht)/x0,.5+it*(qe-ue)/x0]})};if(Jt){It(o.terra,Bt-.36,Bt+.36,-.76,-.16,L0,L0+.004);for(let Ht=0;Ht<12;Ht++)V0(Bt+(Ht-5.5)*.06,.19,.057);for(const Ht of[-1,1])for(let o0=1;o0<=9;o0++)V0(Bt+Ht*.33,.19+o0*.06,.057);It(o.coir,Bt-.3,Bt+.3,-.76,-.22,L0+.004,L0+.019)}else{It(o.painted,Bt-.37,Bt+.37,-.82,-.14,L0,L0+.004);for(let Ht=0;Ht<10;Ht++)V0(Bt+(Ht-4.5)*.073,.18,.07);for(const Ht of[-1,1])for(let o0=1;o0<=8;o0++)V0(Bt+Ht*.3285,.18+o0*.073,.07);It(o.coir,Bt-.29,Bt+.29,-.81,-.22,L0+.004,L0+.019)}It(o.painted,m0,m0+.022,-.46,-.38,1.16,1.25)}It(o.timberDark,Ct-.1,s0+.1,-.25,-.19,Ws,At+.08);for(const Bt of[Ct-.1,s0])It(o.timberDark,Bt,Bt+.1,-.19,-.135,Ws,At),It(o.timber,Bt+.016,Bt+.084,-.135,-.128,Ws,At);It(o.timberDark,Ct-.1,s0+.1,-.19,-.135,At,At+.08),It(o.timber,Ct-.084,s0+.084,-.135,-.128,At,At+.064);for(const Bt of[Ct,wt]){const m0=Bt+St/2;It(o.timberDark,Bt+.004,m0-.004,-.19,-.16,Ws+.004,At);for(const[Nt,t0]of[[.12,.79],[.9,At-.1]]){const L0=(Me,_t)=>{const n0=Bt+.06+Me,e0=m0-.06-Me,Jt=Nt+Me,Yt=t0-Me,u0=(w0,F0)=>{const[M0,c0]=ft(i,w0,it*(se+_t));return[M0,U0+F0,c0]},P0=[u0(n0,Jt),u0(e0,Jt),u0(e0,Yt),u0(n0,Yt)];return it===1?P0.reverse():P0};let ce=L0(0,.16);for(const[Me,_t]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const n0=L0(Me,_t);for(let e0=0;e0<4;++e0){const Jt=(e0+1)%4;(Me===.028||Me===.037?o.timber:o.timberDark).quad(ce[e0],ce[Jt],n0[Jt],n0[e0])}ce=n0}o.timber.quad(ce[0],ce[1],ce[2],ce[3],Bt,Nt)}}for(const Bt of[-.042,.042])for(const m0 of[.24,.85,1.81]){const[Nt,t0]=ft(i,wt+Bt,it*(se+.154));Wt.push(Is([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Nt,U0+m0-.03,t0,10))}f0(wt+it*(St/2-.042),it*(se+.16),.85,.021),It(o.painted,h0-.44,h0+.44,-.3,0,0,.97),It(o.painted,h0-.44,h0+.44,-.3,0,2.08,2.65),o.painted.horizontal($e(i,h0-.44,h0+.44,it*se,it*(se+.17)),U0+2.08,!1);const qt=it>0?.019:.065;if(It(o.terra,h0-.46,h0+.46,-.25,qt,.96,1),o.terra.horizontal($e(i,h0-.46,h0+.46,it*se,it*(se-qt)),U0+.96,!1),It(o.timberDark,h0-.44,h0+.44,-.25,-.17,1,2.08),it>0){const Bt=(t0,L0,ce,Me,_t,n0,e0)=>{It(t0,L0,ce,Me,_t,n0,e0),t0.horizontal($e(i,L0,ce,se-_t,se-Me),U0+n0,!1)};for(const t0 of[h0-.438,h0+.002]){const L0=t0+.068,ce=t0+.368;for(const _t of[t0,ce])Bt(o.timberDark,_t,_t+.068,-.17,-.11,1,2.08);for(const[_t,n0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])Bt(o.timberDark,L0,ce,-.17,-.11,_t,n0);const Me=(_t,n0,e0)=>{const[Jt,Yt]=ft(i,_t,se+e0);return[Jt,U0+n0,Yt]};for(const _t of[1.095,1.58])for(let n0=0;n0<12;n0++){const e0=_t+.006+n0*.034,Jt=[[e0,.118],[e0+.01,.118],[e0+.029,.154],[e0+.019,.154]];for(let Yt=0;Yt<4;Yt++){const[u0,P0]=Jt[Yt],[w0,F0]=Jt[(Yt+1)%4];o.timberDark.quad(Me(L0,u0,P0),Me(L0,w0,F0),Me(ce,w0,F0),Me(ce,u0,P0),e0,L0)}}}const m0=6.17,Nt=(t0,L0,ce,Me,_t,n0,e0)=>Bt(t0,m0+L0,m0+ce,Me,_t,n0,e0);Nt(o.ironB,-.178,.178,0,.003,.13,.39);for(const t0 of[-.178,.166])Nt(o.painted,t0,t0+.012,.003,.015,.13,.39);for(const t0 of[.13,.378])Nt(o.painted,-.166,.166,.003,.015,t0,t0+.012);Nt(o.painted,-.162,.162,.003,.009,.146,.374),Nt(o.painted,-.111,.111,.009,.016,.151,.369);for(const t0 of[.166,.326])Nt(o.painted,.153,.174,.009,.019,t0,t0+.032);Nt(o.ironB,-.147,-.132,.009,.014,.253,.267);continue}jo(o,It,h0-.44,h0,1,2.08,-.16,o.timberDark),jo(o,It,h0,h0+.44,1,2.08,-.16,o.timberDark),It(o.ironB,5.6,5.88,.001,.004,.196,.426);for(const Bt of[5.575,5.876])It(o.painted,Bt,Bt+.029,0,.019,.17,.45);for(const Bt of[.17,.422])It(o.painted,5.604,5.876,0,.019,Bt,Bt+.028);for(let Bt=0;Bt<10;Bt++){const m0=.198+.0224*Bt;It(o.painted,5.604,5.876,.004,.014,m0,m0+.019)}}const i0=new _e(Hs($t),t.ironGreen);i0.name="elena-door-grilles",i0.castShadow=i0.receiveShadow=!0,n.add(i0);const H0=new _e(Hs(Wt),t.brass);H0.name="elena-brass-knobs",n.add(H0);const v0=xo.signs[0],[ee,de]=ft(i,Math.min(v0.along,z-v0.width/2-.05),se);p.push({x:ee,z:de,y:U0+v0.up,nx:-i.cx,nz:-i.cz,text:v0.text.join(" "),w:v0.width});const Et=xo.hatch;Ee(o.painted,i,Et.along-Et.width/2,Et.along+Et.width/2,se-.025,se,Et.up-Et.height/2,Et.up+Et.height/2);const Vt=new Ie;zr(o,i,xo.lantern.along,nn,Vt);const[q0,G0]=ft(i,xo.lantern.along,0),Ut=new _e(Is([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],q0,nn-.386,G0,16),t.ceramicWhite);Ut.name="elena-unlit-globe",n.add(Ut);{const it=ft(i,-.3,se+.3),wt=ft(i,-.3,-se-.3),St=wt[0]-it[0],At=wt[1]-it[1],Dt=Math.hypot(St,At),It=[St/Dt,At/Dt];r1(o,{p:it,d:It,n:[It[1],-It[0]],len:Dt,H:w})}{const it=To.gateway,wt=it.opening[1],St=it.thickness/2,At=new Os;At.moveTo(-wt-.16,0),At.lineTo(-wt,0);const Dt=it.archCrown+.033;At.lineTo(-wt,Dt),At.lineTo(wt,Dt),At.lineTo(wt,0),At.lineTo(wt+.16,0),At.lineTo(wt+.16,it.top-.13),At.quadraticCurveTo(0,it.top+.13,-wt-.16,it.top-.13);const It=new Js(At,{depth:it.thickness,bevelEnabled:!1,curveSegments:24});It.rotateY(Math.atan2(_0.ax,_0.az));const[Ct,s0]=ft(_0,-St,0);It.translate(Ct,0,s0),I.add(It),k.push(It);const h0=(_t,n0,e0,Jt)=>{const Yt=new Os,u0=.145*(_t/.98)**2,P0=it.top-.005-u0-e0;Yt.moveTo(-_t,P0),Yt.quadraticCurveTo(0,P0+2*u0,_t,P0),Yt.lineTo(_t,P0+Jt),Yt.quadraticCurveTo(0,P0+Jt+2*u0,-_t,P0+Jt);const w0=new Js(Yt,{depth:2*n0,bevelEnabled:!1,curveSegments:24}),[F0,M0]=ft(_0,-n0,0);return w0.rotateY(Math.atan2(_0.ax,_0.az)).translate(F0,0,M0)},B0=Hs([h0(.98,.21,0,.085),h0(.94,.178,.059,.063)]);I.add(B0),k.push(B0),Ee(o.ironB,_0,-.141,.01,-wt,wt,it.archCrown,Dt+.002),o.ironB.horizontal($e(_0,-.141,.01,-wt,wt),it.archCrown,!1);const S0=o.ironB.seed;for(const[_t,n0,e0,Jt]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Yt=Jt/2,u0=Yt-e0;Ee(o.ironB,_0,_t-Yt,_t+Yt,n0-Yt,n0+Yt,-.004,.002),o.ironB.seed=-3170,Ee(o.ironB,_0,_t-u0,_t+u0,n0-u0,n0+u0,.002,.004),o.ironB.seed=S0;for(const P0 of[-1,1]){const w0=_t+P0*(u0-.045);Ee(o.ironB,_0,w0-.018,w0+.018,n0-.006,n0+.006,.004,.005)}}Ee(o.ironB,_0,-3.45,-3.19,-.39,-.15,-.004,.002),o.ironB.seed=-3171;for(const _t of[-.39,-.164])Ee(o.ironB,_0,-3.45,-3.19,_t,_t+.014,.002,.005);for(let _t=0;_t<9;_t++){const n0=-3.45+.03*_t;Ee(o.ironB,_0,n0,n0+.02,-.376,-.164,.002,.005)}o.ironB.seed=S0;{const _t=wt+.146,n0=St+.005;Ee(o.ceramic,_0,St-.001,n0,_t-.11,_t+.11,1.575,1.935);const e0=(Jt,Yt,u0)=>{const[P0,w0]=ft(_0,n0+.002,_t+.081),[F0,M0]=ft(_0,n0+.002,_t+.081-Yt);o.glass.quad([P0,Jt,w0],[F0,Jt,M0],[F0,Jt+u0,M0],[P0,Jt+u0,w0])};e0(1.892,.157,.014);for(const[Jt,Yt]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])e0(Jt,Yt,.009),e0(Jt-.019,Yt*.81,.008);e0(1.611,.169,.009)}for(const _t of it.points){const n0=O0(_0,_t[0],_t[1])[1],e0=Math.sign(n0),Jt=(V0,Ht,o0,x0,ue,Z0,oe)=>Ee(V0,_0,Ht,o0,Math.min(x0*e0,ue*e0),Math.max(x0*e0,ue*e0),Z0,oe);Jt(o.painted,-St,St,wt+.16,Math.abs(n0),0,it.height),Jt(o.painted,-St-.025,St+.025,wt+.14,Math.abs(n0),1.99,2.06);for(const V0 of[-St-.025,St])o.painted.horizontal($e(_0,V0,V0+.025,e0*(wt+.14),n0),1.99,!1);const Yt=fl(e0),u0=ft(_0,Yt.a,Yt.c),P0=We(u0,[Yt.da*_0.ax+Yt.dc*_0.cx,Yt.da*_0.az+Yt.dc*_0.cz]),w0=(V0,Ht,o0,x0,ue)=>{Ee(o.ironB,P0,V0,Ht,-o0,o0,x0,ue),o.ironB.horizontal($e(P0,V0,Ht,-o0,o0),x0,!1)},F0=.72/6,M0=1.085;w0(0,.75,.014,.045,.076),w0(0,.75,.014,2.094,2.125);for(const V0 of[.015,.735])w0(V0-.014,V0+.014,.015,.073,2.097);for(const V0 of[M0-.335,M0+.335])w0(.026,.724,.009,V0-.006,V0+.006);for(let V0=1;V0<=5;V0++){const Ht=.015+F0*V0;if(V0===1||V0===5){w0(Ht-.007,Ht+.007,.0055,.074,M0-.041),w0(Ht-.007,Ht+.007,.0055,M0+.041,2.096);const[o0,x0]=ft(P0,Ht,0);ro.push(new xn(.041,.007,6,16).rotateY(-Math.atan2(P0.az,P0.ax)).translate(o0,M0,x0))}else w0(Ht-.006,Ht+.006,.005,.074,2.096)}for(const V0 of[-1,1])for(const Ht of[-1,1]){const o0=x0=>{const ue=x0.map(([Z0,oe])=>{const[re,Ae]=ft(P0,.375+V0*Z0,0);return new lt(re,M0+Ht*oe,Ae)});ro.push(new Nn(new Sn(ue),20,.0045,5,!1))};o0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),o0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const V0 of[-1,1])w0(.363,.387,.009,M0+V0*.244-.017,M0+V0*.244+.017);Jt(o.ironB,-.14,-.101,wt-.026,wt+.002,0,it.archCrown+.003);for(const V0 of[.23,1.54])Jt(o.ironB,-.22,-.112,wt-.037,wt+.04,V0,V0+.07),o.ironB.horizontal($e(_0,-.22,-.112,e0*(wt-.037),e0*(wt+.04)),V0,!1);const c0=e0>0?1.36:1.15;Jt(o.painted,.13,8.75,c0,c0+.18,0,e0>0?2.78:1.88),Jt(o.painted,.13,8.75,c0-.025,c0+.205,1.87,1.94);for(const V0 of[c0-.025,c0+.18])o.painted.horizontal($e(_0,.13,8.75,e0*V0,e0*(V0+.025)),1.87,!1);if(e0>0){const V0=(Ht,o0,x0)=>{const Z0=Ht+1.62,oe=(ze,je,mo,ao,Qe,Vo)=>ze.horizontal($e(_0,je,mo,ao,Qe),Vo,!1);Jt(o.timberDark,Ht,Z0,c0-.03,c0,.62,o0);const re=Math.round((o0-.65)/.049),Ae=(o0-.65)/re;for(let ze=0;ze<re;ze++){const je=.635+ze*Ae;Jt(o.timber,Ht,Z0,c0-.045,c0-.03,je,je+Ae-.009),oe(o.timber,Ht,Z0,c0-.045,c0-.03,je)}if(x0)for(const ze of[Ht+.027,Ht+.81,Z0-.027])Jt(o.timberDark,ze-.026,ze+.026,c0-.052,c0-.045,.635,o0);const Ge=Ht-.065,qe=Z0+.065;Jt(o.painted,Ge,qe,c0-.22,c0,.51,.6),Jt(o.terra,Ht-.08,Z0+.08,c0-.24,c0,.6,.635),oe(o.painted,Ge,qe,c0-.22,c0,.51),oe(o.terra,Ge,qe,c0-.24,c0-.22,.6);for(const[ze,je]of[[Ht-.08,Ge],[qe,Z0+.08]])oe(o.terra,ze,je,c0-.24,c0,.6);const ye=x0?16:12,Ze=x0?.008:.011,Le=x0?o.ironB:o.ironG,Ve=o0+.05;for(let ze=0;ze<=ye;ze++){const je=Ht+1.62*ze/ye;Jt(Le,je-Ze,je+Ze,c0-.212,c0-.19,.63,Ve)}const Ye=x0?[.68,1.22,1.295,1.96,2.035,Ve-.035]:[.7,1.46,2.04],De=x0?.014:.028;for(const ze of Ye){Jt(Le,Ht,Z0,c0-.22,c0-.185,ze,ze+De),oe(Le,Ht,Z0,c0-.22,c0-.185,ze);for(const je of[Ht,Z0])Jt(Le,je-.01,je+.01,c0-.185,c0,ze,ze+De),oe(Le,je-.01,je+.01,c0-.185,c0,ze)}};V0(2.55,2.02,!1),V0(6.4,2.61,!0);for(const Ht of Ac)Jt(o.painted,Ht-.4,Ht+.4,.79,c0,0,.31),Jt(o.coir,Ht-.36,Ht+.36,.84,c0-.05,.31,.32)}const[C0,K0]=ft(_0,.16,e0*1.01),[pe,Se]=ft(_0,.16,e0*2.38);u.push({p:[C0,K0],q:[pe,Se],n:[-_0.ax,-_0.az],top:2.42,base:1.65})}{const n0=(u0,P0,w0,F0,M0,c0,C0)=>Ee(u0,_0,-M0,-F0,-3.182+P0,-3.182+w0,c0,C0);n0(o.painted,-.503,.503,.146,.204,0,2.035),n0(o.ironB,-.405,.405,.201,.21,.025,1.967);const e0=o.timberDark.seed;o.timberDark.seed=15,n0(o.timberDark,-.381,.381,.208,.231,.05,1.928);for(const u0 of[-1,1]){const P0=u0*.346;n0(o.timberDark,P0-.034,P0+.034,.227,.249,.05,1.93);const w0=u0*.447;n0(o.painted,w0-.043,w0+.043,.202,.276,0,2.012)}for(const[u0,P0]of[[.05,.149],[.699,.788],[1.826,1.93]])n0(o.timberDark,-.313,.313,.228,.249,u0,P0);o.timberDark.seed=e0,n0(o.terra,-.429,.429,.188,.359,.004,.041),n0(o.ironB,-.344,-.309,.244,.257,.883,1.014);const[Jt,Yt]=ft(_0,-.278,-3.182-.327);ro.push(new Wa(.031,10,8).translate(Jt,.969,Yt));for(const[u0,P0,w0,F0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const M0=new Os;M0.moveTo(-u0,w0),M0.quadraticCurveTo(0,w0+.154,u0,w0),M0.lineTo(u0,w0+F0),M0.quadraticCurveTo(0,w0+F0+.154,-u0,w0+F0),M0.closePath();const c0=new Js(M0,{depth:P0+.164,bevelEnabled:!1,curveSegments:18}),[C0,K0]=ft(_0,-P0,-3.182);c0.rotateY(Math.atan2(_0.ax,_0.az)).translate(C0,0,K0),I.add(c0),k.push(c0)}n0(o.painted,-.452,.452,.152,.24,1.97,2.084)}{let _t=function(K0,pe,Se,V0,Ht,o0,x0,ue=0,Z0=0,oe=0){const re=(qe,ye)=>[F0(pe+ye,V0===0?V0:V0+ye,qe),F0(Se-ye,V0===0?V0:V0+ye,qe),F0(Se-ye,Ht===1.87?Ht:Ht+oe-ye,qe),F0(pe+ye,Ht===1.87?Ht:Ht-ye,qe)],Ae=re(o0,0),Ge=re(x0,ue);K0.quad(Ge[0],Ge[1],Ge[2],Ge[3],pe+Z0,V0);for(let qe=V0===0?1:0;qe<4;qe++){if(qe===2&&Ht===1.87)continue;const ye=(qe+1)%4;K0.quad(Ae[qe],Ae[ye],Ge[ye],Ge[qe])}};const n0=To.walls.find(K0=>K0.id==="elena-north-patio-east").doors[0],e0=4.4,Jt=.625,Yt=n0.width/2,u0=n0.height,P0=Jt+Yt+.1,w0=P0+.035,F0=(K0,pe,Se)=>{const[V0,Ht]=ft(_0,e0+K0,Se-1.15);return[V0,pe,Ht]};_t(o.painted,-P0,P0,0,1.87,0,.004),_t(o.painted,-Jt+Yt,Jt-Yt,0,1.87,.004,.022,.003);const M0=new on().setFromUnitVectors(new lt(0,1,0),new lt(_0.cx,0,_0.cz));for(const K0 of[-1,1]){const pe=K0*Jt,Se=pe-Yt,V0=pe+Yt;_t(o.ironB,Se,V0,0,u0,.004,.006);const Ht=K0<0,o0=Ht?.018:.031,x0=Se+o0+.007,ue=V0-o0-.007,Z0=u0-o0-.007;if(_t(o.timberDark,Se+.002,Se+o0,.004,u0-.002,.006,.018,.003),_t(o.timberDark,V0-o0,V0-.002,.004,u0-.002,.006,.018,.003),_t(o.timberDark,Se+o0+.001,V0-o0-.001,u0-o0,u0-.002,.006,.018,.003),Ht){_t(o.timberDark,x0,ue,.012,Z0,.006,.008);const ye=(ue-x0)/10;for(let Ze=0;Ze<10;Ze++){const Le=x0+Ze*ye;_t(o.timber,Le+.001,Le+ye-.001,.014,Z0-.002,.008,.012,.0025,.317*Ze)}}else{const ye=x0+.081,Ze=ue-.081,Le=(Ze-ye)/7;for(const ze of[x0,Ze+.001])_t(o.timberDark,ze,ze+.08,.012,Z0,.006,.015,.005);for(const[ze,je]of[[.012,.098],[.669,.782]])_t(o.timberDark,ye,Ze,ze,je,.006,.016,.005);const Ve=ze=>u0-.166+.047*(1-(2*ze/7-1)**2),Ye=ze=>{const je=ye+ze*Le,mo=Ve(ze);return[F0(je,mo,.006),F0(je,mo+.008,.016),F0(je,Z0,.016),F0(je,Z0,.006)]};let De=Ye(0);o.timberDark.quad(De[0],De[1],De[2],De[3]);for(let ze=0;ze<7;ze++){const je=ye+ze*Le,mo=je+Le,ao=Ye(ze+1);for(let Qe=0;Qe<3;Qe++)o.timberDark.quad(De[Qe],ao[Qe],ao[Qe+1],De[Qe+1],je,De[Qe][1]);De=ao,_t(o.timberDark,je+.001,mo-.001,.1,.667,.006,.01,.002,.23*ze),_t(o.timberDark,je+.001,mo-.001,.784,Ve(ze)-.002,.006,.01,.002,.23*ze,Ve(ze+1)-Ve(ze))}o.timberDark.quad(De[3],De[2],De[1],De[0])}const oe=K0<0?Se-.1:V0;if(_t(o.painted,oe,oe+.1,0,1.87,.004,.019,.003),Ht)_t(o.ironB,oe+.011,oe+.089,1.35,1.46,.019,.021),_t(o.painted,oe+.018,oe+.082,1.357,1.453,.021,.024);else{const ye=P0+.15;_t(o.ironB,ye-.074,ye+.074,1.536,1.684,-.001,.01,.002),_t(o.ironB,ye-.106,ye+.106,1.304,1.416,-.001,.008,.002),_t(o.painted,ye-.094,ye+.094,1.316,1.404,.008,.011,.001)}const[re,Ae,Ge]=F0(pe+K0*(Yt-.065),.83,.0175),qe=new Bo(.026,.016,.013,12);ro.push(qe.applyQuaternion(M0).translate(re,Ae,Ge))}const c0=K0=>{const pe=2.025-.035*Math.cos(2*Math.PI*K0/w0);return[F0(K0,1.94,.022),F0(K0,pe,.022),F0(K0,pe,-.194),F0(K0,1.94,-.194)]};let C0=c0(-w0);o.painted.quad(C0[0],C0[1],C0[2],C0[3]);for(let K0=1;K0<=40;K0++){const pe=c0(w0*(K0/20-1));for(let Se=0;Se<3;Se++)o.painted.quad(C0[Se],pe[Se],pe[Se+1],C0[Se+1]);C0=pe}o.painted.quad(C0[3],C0[2],C0[1],C0[0])}const yt=E1.walls.find(_t=>_t.id==="elena-north-corner-patio-wall");for(let _t=0;_t<2;_t++){const n0=yt.points[_t],e0=yt.points[_t+1],Jt=Math.hypot(e0[0]-n0[0],e0[1]-n0[1]),Yt=[(e0[0]-n0[0])/Jt,(e0[1]-n0[1])/Jt],u0=[Yt[1],-Yt[0]],P0={p:n0,d:Yt,n:u0,H:yt.height},w0=Fo(P0);w0(o.stucco,_t===1?.012:-.12,Jt,-yt.thickness,0,0,yt.height),w0(o.painted,-.14,Jt+.14,-yt.thickness-.03,.04,yt.height,yt.height+.065);const F0=(M0,c0=0)=>[n0[0]+M0*Yt[0]+c0*u0[0],n0[1]+M0*Yt[1]+c0*u0[1]];if(_t)ud(o,P0,n,t,h,pc.lamp.out+yt.thickness/2);else{const{centre:M0,y:c0,tileW:C0,words:K0,gap:pe}=pc.sign,[Se,V0]=F0(M0-.04);p.push({x:Se,z:V0,y:c0,nx:u0[0],nz:u0[1],text:K0.join(" "),w:K0.join("").length*C0+2*pe});const Ht=yt.doors[0],o0=Math.hypot(Ht.at[0]-n0[0],Ht.at[1]-n0[1]);for(let x0=0;x0<10;x0++){const ue=o0+Ht.width*(x0/10-.5);w0(o.timberDark,ue,ue+Ht.width/10-.003,0,.046,0,Ht.height)}w0(o.ironB,o0-.07,o0-.035,.04,.1,1.07,1.14)}for(const M0 of pc.climbers.filter(c0=>c0.segment===_t))u.push({p:F0(M0.from),q:F0(M0.to),n:u0,top:M0.base+M0.height-.17,base:M0.base,stemAt:_t===0?.36:void 0})}const qt=no.doorWidth/2;Ee(o.painted,m,-2.5/2,no.wallWidth/2,-.09,.09,0,no.wallHeight+no.rise);const Bt=o.painted.seed,m0=o.terra.seed;o.painted.seed=o.terra.seed=-1;for(const _t of no.steps){const n0=_t.radius??0,e0=_t.width/2,Jt=(w0,F0,M0,c0,C0,K0,pe)=>{const Se=e0-n0,V0=_t.front+n0;if(!n0||c0>=V0||F0>=-Se&&M0<=Se){Ee(w0,m,F0,M0,c0,C0,K0,pe);return}const Ht=[ft(m,F0,C0),ft(m,M0,C0)],o0=new Map;for(const x0 of[1,-1]){let ue=x0>0?M0:F0;if(x0*ue<=Se){Ht.push(ft(m,ue,c0));continue}x0>0&&w0===o.painted&&K0>0&&(Ht.push(ft(m,M0,V0)),ue-=.004);for(let Z0=0;Z0<=16;Z0++){const oe=(x0>0?Z0:16-Z0)*Math.PI/32,re=x0*Se+(ue-x0*Se)*Math.cos(oe),Ae=Math.cos(oe)/(ue-x0*Se),Ge=Math.sin(oe)/(c0-V0),qe=Math.hypot(Ae,Ge);o0.set(Ht.length,[(m.ax*Ae+m.cx*Ge)/qe,0,(m.az*Ae+m.cz*Ge)/qe]),Ht.push(ft(m,re,V0+(c0-V0)*Math.sin(oe)))}}w0.horizontal(Ht,pe),Ht.forEach(([x0,ue],Z0)=>{const oe=(Z0+1)%Ht.length,[re,Ae]=Ht[oe],Ge=o0.get(Z0),qe=o0.get(oe);if(!Ge||!qe||Ge[0]*qe[0]+Ge[2]*qe[2]>.999999){w0.quad([x0,K0,ue],[re,K0,Ae],[re,pe,Ae],[x0,pe,ue]);return}const ye=Math.hypot(re-x0,Ae-ue),Ze=w0.vertex([x0,K0,ue],Ge,0,0),Le=w0.vertex([re,K0,Ae],qe,ye,0),Ve=w0.vertex([re,pe,Ae],qe,ye,pe-K0),Ye=w0.vertex([x0,pe,ue],Ge,0,pe-K0);w0.tri(Ze,Le,Ve),w0.tri(Ze,Ve,Ye)})};Jt(o.painted,-_t.width/2,_t.width/2,_t.front,_t.back,0,_t.top-.02),Jt(o.painted,-_t.width/2+.001,_t.width/2-.001,_t.front+.002,_t.back-.001,_t.top-.02,_t.top-.003);const Yt=Math.round(_t.width/no.tile),u0=_t.width/Yt,P0=(_t.back-_t.front)/2;for(let w0=0;w0<2;w0++){const F0=_t.front+w0*P0;for(let M0=0;M0<Yt;M0++){const c0=M0*u0-_t.width/2;Jt(o.terra,c0,c0+u0-.004,F0,F0+P0-.004,_t.top-.02,_t.top)}}}o.painted.seed=Bt,o.terra.seed=m0;{const{height:_t,ring:n0}=no.bed,[e0,Jt]=no.steps,[Yt,u0]=O0(m,n0[0][0],n0[0][1]),{width:P0,end:w0,far:F0,near:M0,bend:c0,shoulder:C0,start:K0}=vl(m),pe=Jt.width/2,Se=c0+P0/2,V0=-.18/2,Ht=P0/2-.003,o0=(re,Ae)=>ft(m,re,Ae),x0=[o0(pe,V0),o0(pe,Jt.back),o0(pe,e0.back),o0(c0+Ht,e0.back),o0(c0+Ht,M0+Ht),o0(K0,M0+Ht),o0(C0,F0+Ht),o0(w0,F0+Ht),o0(w0,V0)],ue=(re,Ae,Ge)=>o.painted.quad([Ae[0],Ge,Ae[1]],[re[0],Ge,re[1]],[re[0],_t,re[1]],[Ae[0],_t,Ae[1]]);ue(x0[1],x0[2],Jt.top-.02);for(let re=2;re<x0.length-1;re++)ue(x0[re],x0[re+1],re===2?e0.top-.02:-.012);const Z0=_t-.06,oe=[o0(Se+.035,M0+P0/2+.035),o0(Se+.035,e0.back+.035),o0(Yt+.014,e0.back+.035),o0(Yt+.014,V0-.11),o0(w0-.06,V0-.11),o0(w0-.06,u0+.105)];o.painted.horizontal(x0,_t,!0,void 0,[oe]);for(let re=0;re<oe.length;re++)ue(oe[re],oe[(re+1)%oe.length],Z0);o.coir.horizontal(oe,Z0)}{const{ring:_t,height:n0}=no.eastPlanter,[,,[e0],[,Jt],[Yt]]=_t.map(([Ye,De])=>O0(m,Ye,De)),[u0,P0,w0]=no.steps,F0=-P0.width/2,M0=-.18/2,c0=(Ye,De)=>ft(m,Ye,De),C0=Yt+.12,K0=[c0(F0,M0),c0(F0,w0.front),c0(F0,P0.back-.004),c0(F0,u0.back),c0(-u0.width/2,u0.back),c0(e0,u0.back),c0(e0,Jt+.03),c0(e0-.009,Jt+.009),c0(e0-.03,Jt),c0(C0,Jt),c0(C0,-1.119),c0(Yt-.018,-1.119),c0(Yt-.018,M0),c0(-2.5/2,M0)],pe=(Ye,De,ze)=>{for(let je=0;je<ze;je++){const[mo,ao]=Ye[je],[Qe,Vo]=Ye[(je+1)%Ye.length],ss=De[je]??-.012;ss>=n0||o.painted.quad([mo,ss,ao],[Qe,ss,Vo],[Qe,n0,Vo],[mo,n0,ao])}};pe(K0,[w0.top,P0.top-.02,P0.top,u0.top-.02],4),pe(K0.slice(10),[],K0.length-11);const Se=K0.slice(),V0=.022,Ht=o.painted,o0=(Ye,De)=>{const[ze,je]=K0[Ye],mo=Math.max(0,Math.min(2,Ye-6))*Math.PI/4,ao=m.ax*Math.cos(mo)-m.cx*Math.sin(mo),Qe=m.az*Math.cos(mo)-m.cz*Math.sin(mo),Vo=[];for(let ss=-1;ss<=5;ss++){const o1=Math.max(ss,0)*Math.PI/10,va=Math.cos(o1),V1=Math.sin(o1),$1=V0*(1-va),U1=ss<0?-.012:n0-V0*(1-V1),Xo=[ze-ao*$1,je-Qe*$1];ss===5&&(Se[Ye]=Xo),Vo.push(Ht.vertex([Xo[0],U1,Xo[1]],De?[De[0],0,De[1]]:[ao*va,V1,Qe*va],Ye,U1))}return Vo};let x0=o0(5);for(let Ye=6;Ye<=9;Ye++){const De=o0(Ye);for(let ze=1;ze<x0.length;ze++)Ht.tri(x0[ze-1],De[ze-1],De[ze]),Ht.tri(x0[ze-1],De[ze],x0[ze]);x0=De}const ue=(Ye,De,ze)=>{const je=([Qe,Vo],ss)=>Ht.vertex([Qe,ss,Vo],[ze[0],0,ze[1]],Ye,ss),mo=[je(K0[De],-.012),...o0(Ye,ze)],ao=je(K0[De],n0);De>Ye&&mo.reverse();for(let Qe=1;Qe<mo.length;Qe++)Ht.tri(ao,mo[Qe-1],mo[Qe])};ue(5,4,[-m.cx,-m.cz]),ue(9,10,[m.ax,m.az]);const Z0=-u0.width/2+5e-4,oe=u0.top-5e-4,re=u0.back-.004,Ae=c0(Z0,Jt),Ge=K0[8],qe=c0(Z0,re),ye=c0(e0,re),Ze=(Ye,[De,ze],[je,mo],ao,Qe)=>Ye.quad([De,ao,ze],[je,ao,mo],[je,Qe,mo],[De,Qe,ze]);o.painted.seed=o.terra.seed=-1,Ze(o.painted,Ae,Ge,-.012,u0.top-.02),Ze(o.terra,Ae,Ge,u0.top-.02,oe),o.terra.horizontal([Ae,Ge,K0[7],K0[6],ye,qe],oe),Ze(o.terra,ye,c0(-u0.width/2,re),oe-.003,oe),o.painted.horizontal([c0(Z0+.001,re),ye,K0[5],c0(Z0+.001,u0.back)],oe-.003),o.painted.seed=Bt,o.terra.seed=m0;const Le=[c0(Yt+.1,Jt+.12),c0(e0,Jt+.12),c0(e0,M0-.09),c0(Yt+.1,M0-.09)];o.painted.horizontal(Se,n0,!0,void 0,[Le]);const Ve=n0-.065;pe(Le,Le.map(()=>Ve),Le.length),o.coir.horizontal(Le,Ve)}{const _t=no.rise,n0=_t+no.doorHeight,e0=qt-.054,Jt=e0-.077,Yt=o.timberDark,u0=Yt.seed,P0=(Ht,o0,x0)=>{const[ue,Z0]=ft(m,Ht,o0);return[ue,x0,Z0]},w0=[[_t+.009,_t+.124],[_t+.67,_t+.819],[n0-.168,n0-.079]];Ee(Yt,m,-qt,qt,-.098,-.086,_t,n0);for(const[Ht,o0]of[[w0[0][1],w0[1][0]],[w0[1][1],w0[2][0]]]){const x0=o0-Ht,ue=U0+Ws+.1;Yt.seed=-x0;for(let Z0=0;Z0<4;Z0++){const oe=Jt*(Z0*.5-1),re=oe+Jt*.5,Ae=(qe,ye)=>[Z0%2?.106-qe:qe,ue+(Z0<2?ye:x0-ye)],Ge=(qe,ye,Ze,Le,Ve,Ye)=>Yt.quadUV(P0(qe,ye,Ht),P0(qe,ye,o0),P0(Le,Ve,o0),P0(Le,Ve,Ht),Ae(Ze,0),Ae(Ze,x0),Ae(Ye,x0),Ae(Ye,0));Ge(oe,-.098,0,oe+.005,-.108,.003),Ge(oe+.005,-.108,.003,re-.005,-.108,.103),Ge(re-.005,-.108,.103,re,-.098,.106)}}Yt.seed=u0;for(const Ht of[-1,1]){const o0=(x0,ue,Z0,oe)=>Ee(Yt,m,Ht>0?x0:-ue,Ht>0?ue:-x0,Z0,-.097,_t,oe);o0(Jt,e0,-.13,n0-.079),o0(e0+.009,qt,-.125,n0-.046),o0(e0+.017,e0+.032,-.142,n0-.061)}Ee(Yt,m,-qt,qt,-.125,-.097,n0-.046,n0),Ee(Yt,m,-e0-.032,e0+.032,-.142,-.097,n0-.061,n0-.046),Yt.horizontal($e(m,-e0-.032,e0+.032,-.142,-.098),n0-.061,!1);for(const[Ht,o0]of w0){const x0=(ue,Z0,oe,re)=>Yt.quadUV(P0(-Jt,Z0,ue),P0(-Jt,re,oe),P0(Jt,re,oe),P0(Jt,Z0,ue),[ue,0],[oe,0],[oe,2*Jt],[ue,2*Jt]);x0(Ht,-.098,Ht,-.124),x0(Ht,-.124,Ht+.007,-.13),x0(Ht+.007,-.13,o0-.007,-.13),x0(o0-.007,-.13,o0,-.124),x0(o0,-.124,o0,-.098)}const F0=-e0+.041,M0=_t+.81;Ee(o.ironB,m,F0-.017,F0+.017,-.141,-.128,M0-.126,M0+.058),Ee(o.ironB,m,F0-.009,F0+.009,-.18,-.139,M0-.009,M0+.009),Ee(o.ironB,m,F0-.012,F0+.079,-.184,-.17,M0-.009,M0+.009);const[c0,C0]=ft(m,F0+.049,-.129),K0=new lt(-m.cx,0,-m.cz),pe=new on().setFromUnitVectors(new lt(0,1,0),K0),Se=Is([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);ro.push(Se.applyQuaternion(pe).translate(c0,M0-.091,C0));for(const Ht of[-qt-no.frame.width,qt])Ee(o.painted,m,Ht,Ht+no.frame.width,-.15,.1,0,2.36);Ee(o.painted,m,-qt,qt,-.15,.1,n0,2.36),o.painted.horizontal($e(m,-qt,qt,-.15,-.125),n0,!1);const V0=(Ht,o0,x0,ue,Z0)=>{const oe=Ae=>{const Ge=Ht*(Ae/8-1),qe=.0275*(1+Math.cos(Math.PI*Ge/Ht)),ye=(Ze,Le)=>{const[Ve,Ye]=ft(m,Ge,Ze);return[Ve,Le+qe,Ye]};return[ye(o0-.06,ue),ye(-o0,ue),ye(-o0,x0),ye(o0-.06,x0)]};let re=oe(0);o.painted.quad(re[0],re[1],re[2],re[3]);for(let Ae=1;Ae<=16;Ae++){const Ge=oe(Ae);for(let qe=Z0?0:1;qe<4;qe++){const ye=(qe+1)%4;o.painted.quad(re[qe],Ge[qe],Ge[ye],re[ye])}re=Ge}o.painted.quad(re[3],re[2],re[1],re[0])};V0(no.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),V0(no.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Nt=E1.walls.find(_t=>_t.id==="cervantes-north-garden-wall-west"),[t0,L0]=Nt.points,ce=We(L0,[t0[0]-L0[0],t0[1]-L0[1]]),Me=Math.hypot(t0[0]-L0[0],t0[1]-L0[1]);Ee(o.painted,ce,0,Me,-.11,.11,0,Nt.height+Ne),Ee(o.painted,ce,0,Me,-.14,.14,Nt.height+Ne,Nt.height+Ne+.065);for(const _t of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ft(ce,_t,-.13),q:ft(ce,_t+2.12,-.13),n:[-ce.cx,-ce.cz],top:2.75,base:1.25});for(const _t of[-.535,-.175])Ee(o.ironB,ge,-1.015,-.665,_t-.175,_t+.175,0,.004),Ee(e,ge,-1.004,-.676,_t-.164,_t+.164,.004,.006);is.forEach((_t,n0)=>{const e0=Ne*(n0+1)/is.length,[Jt,Yt,u0,P0]=$e(ge,_t,is[n0+1]??ts,.02,.78),w0=(F0,M0,c0=0)=>o.painted.quad([F0[0],c0,F0[1]],[M0[0],c0,M0[1]],[M0[0],e0,M0[1]],[F0[0],e0,F0[1]],0,c0);w0(Yt,Jt),w0(P0,u0),w0(Jt,P0,Ne*n0/is.length),n0===is.length-1&&w0(u0,Yt),Ee(e,ge,_t-.016,_t+.095,.01,.78,e0-.043,e0+.004)})}Xf(o,t,n,p,u);const y0=Mo,Y0=6.05;Ee(o.stucco,y0,Ds,rs,-oo-.3,-oo,0,Y0),Ee(o.stucco,y0,Ds,rs,oo,oo+.3,0,Y0),Ee(o.painted,y0,Ds,rs,-oo,oo,Fs,Fs+.25),Ee(o.stucco,y0,Ds,rs,-oo-.3,oo+.3,Y0-.2,Y0),o.soffit.horizontal($e(y0,Ds,rs,-oo,oo),Fs,!1),k.push(Xn(y0,Ds-.3,oo+.3,0,Y0,oo-.1,Ne+1.48,.3)),k.push(Xn(y0,rs-.3,oo+.3,0,Y0,1.1,Ne+1.73,.3));{const[it,wt]=ft(y0,3.4,0);zr(o,y0,3.4,Fs),a.push({x:it,y:Fs-.39,z:wt}),h.push({x:it,y:Fs-.39,z:wt,hanging:!0});const St=ft(y0,Ds-.3,-oo-.3),At=ft(y0,Ds-.3,oo+.3),Dt=At[0]-St[0],It=At[1]-St[1],Ct=Math.hypot(Dt,It),s0=[Dt/Ct,It/Ct];r1(o,{p:St,d:s0,n:[-y0.ax,-y0.az],len:Ct,H:Y0});const h0=ft(y0,1.68,oo-.01);p.push({x:h0[0],y:Ne+1.74,z:h0[1],nx:-y0.cx,nz:-y0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const B0 of[-1,1]){const S0=(yt,qt,Bt,m0,Nt,t0,L0)=>Ee(yt,y0,qt,Bt,B0*oo-Math.max(B0*m0,B0*Nt),B0*oo-Math.min(B0*m0,B0*Nt),Ne+t0,Ne+L0);S0(o.painted,Ds,7.1,0,.045,0,.14),S0(o.timberDark,2.24,3.96,0,.084,0,2.3),S0(o.painted,2.18,4.02,0,.26,0,.095),S0(o.terra,2.23,3.97,.08,.24,.095,.11);for(const yt of[2.33,3.11]){S0(o.timber,yt,yt+.76,.084,.11,.11,2.22);for(const[qt,Bt]of[[.2,.86],[.97,2.13]])S0(o.timberDark,yt+.08,yt+.68,.11,.132,qt,Bt),S0(o.timber,yt+.11,yt+.65,.132,.145,qt+.035,Bt-.035)}for(const yt of[3.02,3.16])S0(o.ironB,yt,yt+.034,.11,.19,.92,.98);S0(o.timberDark,5.13,5.91,0,.035,1,2.08);for(let yt=0;yt<18;yt++)S0(o.timber,5.16,5.88,.035,.056,1.04+.055*yt,1.08+.055*yt);S0(o.terra,5.08,5.96,0,.13,.96,1)}}{const it=Ls.find(yt=>yt.id==="miguel-inner"),wt=it.pts[it.pts.length-2],St=it.pts[it.pts.length-1],At=We(wt,[St[0]-wt[0],St[1]-wt[1]]),Dt=Math.hypot(St[0]-wt[0],St[1]-wt[1]);k.push(Xn(At,Dt-.6,2.6,0,3.6,.85,Ne+2,.35));for(const yt of[-1,1]){const qt=(Nt,t0,L0,ce,Me,_t,n0)=>Ee(Nt,uo,t0,L0,yt>0?ce:-Me,yt>0?Me:-ce,Ne+_t,Ne+n0);qt(o.painted,-.36,ys-.94,1.27,1.55,0,3.4),qt(o.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Nt of[1.14,1.85]){for(const[t0,L0]of[[.12,.84],[.95,2.15]])qt(o.timber,Nt,Nt+.65,1.18,1.2,t0,L0);qt(o.ironB,Nt+.53,Nt+.58,1.13,1.19,.89,.95)}qt(o.painted,1.03,2.63,1.03,1.265,0,.08);const Bt=ft(uo,ys-1,yt*.54),m0=ft(uo,ys-1,yt*1.7);u.push({p:Bt,q:m0,n:[-uo.ax,-uo.az],top:3.28,base:2.48})}o.soffit.horizontal($e(uo,-.35,ys,-1.27,1.27),Fs,!1),Ee(o.painted,uo,-.35,ys,-1.4,1.4,Fs,Fs+.24);for(const yt of[2.55,7.35])zr(o,uo,yt,Fs);for(const yt of[-1,1]){const qt=1.27*yt,Bt=Math.min(qt,qt-yt*.05),m0=Math.max(qt,qt-yt*.05);Ee(o.timberDark,uo,6.35,7.26,Bt,m0,Ne,Ne+2.14);for(let Nt=0;Nt<3;Nt++)Ee(o.timber,uo,6.43,7.18,Bt-.02,m0+.02,Ne+.16+Nt*.63,Ne+.71+Nt*.63)}k.push(Xn(uo,ys-1.18,1.55,0,4,1.05,Ne+1.68,.24));const It=ft(At,Dt-.6,2.6),Ct=ft(At,Dt-.6,-2.6),s0=Ct[0]-It[0],h0=Ct[1]-It[1],B0=Math.hypot(s0,h0),S0=[s0/B0,h0/B0];r1(o,{p:It,d:S0,n:[S0[1],-S0[0]],len:B0,H:3.6})}const b0=(it,wt)=>{const[St,At]=O0(ge,it,wt);return St>-.95&&St<4.3&&At<0},E0=(it,wt)=>c2(d,it,wt),d0=(it,wt)=>gs(cs[1],it,wt,.35)||gs(cs[2],it,wt,.35)||gs(cs[3],it,wt,.35)||gs(cs[0],it,wt,.1);for(const it of Ls){let wt=0;for(let St=0;St+1<it.pts.length;St++){const At=it.pts[St],Dt=it.pts[St+1],It=Math.hypot(Dt[0]-At[0],Dt[1]-At[1]),Ct=[(Dt[0]-At[0])/It,(Dt[1]-At[1])/It];for(const s0 of[-1,1]){const h0=[-Ct[1]*s0,Ct[0]*s0],B0=.3;let S0=null,yt=null;const qt=m0=>{if(S0===null)return;const Nt=S0,t0=m0,L0=At[0]+Ct[0]*((Nt+t0)/2)+h0[0]*(it.hw+.06),ce=At[1]+Ct[1]*((Nt+t0)/2)+h0[1]*(it.hw+.06),Me=U2(L0,ce);if(it.id==="cervantes"&&s0>0&&(St===2||St===1&&Nt>It-1.3)){S0=null;return}if(it.id==="elena-north"&&s0>0&&Math.abs(Nt-23.7)<.01&&t0>Nt+1){const _t=(C0,K0,pe)=>[At[0]+Ct[0]*C0+h0[0]*K0,pe,At[1]+Ct[1]*C0+h0[1]*K0],n0=C0=>[_t(C0,.75,0),_t(C0,.75,.055),_t(C0,.762,.083),_t(C0,.79,.095),_t(C0,.87,.095),_t(C0,.87,0)],e0=C0=>[_t(C0,.75,0),_t(C0,.75,.2),_t(C0,.87,.2),_t(C0,.87,0)],Jt=n0(Nt),Yt=n0(Nt+.12),u0=e0(Nt+.74),P0=e0(t0);for(let C0=0;C0<4;C0++)o.painted.quad(Jt[C0],Jt[C0+1],Yt[C0+1],Yt[C0]);o.painted.quad(Jt[0],Jt[5],Jt[4],Jt[1]),o.painted.quad(Jt[1],Jt[4],Jt[3],Jt[2]),o.painted.quad(Yt[0],Yt[1],u0[1],u0[0]);for(const C0 of[1,2]){const K0=Yt[C0],pe=Yt[C0+1],Se=u0[1],V0=ua(K0,pe,Se),Ht=Math.hypot(pe[0]-K0[0],pe[1]-K0[1],pe[2]-K0[2]);o.painted.tri(o.painted.vertex(K0,V0,0,0),o.painted.vertex(pe,V0,Ht,0),o.painted.vertex(Se,V0,0,.62))}o.painted.quad(Yt[3],Yt[4],u0[2],u0[1]),o.painted.quad(Yt[4],Yt[5],u0[3],u0[2]);for(let C0=0;C0<3;C0++)o.painted.quad(u0[C0],u0[C0+1],P0[C0+1],P0[C0]);o.painted.quad(P0[0],P0[1],P0[2],P0[3]);const w0=_t(Nt,1.108,0),F0=_t(Nt,1.108,.095),M0=_t(Nt+.12,1.108,0),c0=_t(Nt+.12,1.108,.095);o.painted.quad(Jt[5],w0,F0,Jt[4]),o.painted.quad(Jt[4],F0,c0,Yt[4]),o.painted.quad(Yt[4],c0,M0,Yt[5]),o.painted.quad(F0,w0,M0,c0),S0=null;return}if(it.id==="elena-north"&&s0<0&&Math.abs(Nt-19.5)<.01&&t0>24.25){const _t=(P0,w0,F0)=>[At[0]+Ct[0]*P0+h0[0]*w0,F0,At[1]+Ct[1]*P0+h0[1]*w0],n0=[[Nt,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[t0,.2,0]].map(([P0,w0,F0])=>[_t(P0,.75,0),_t(P0,.75,w0-F0),_t(P0,.765,w0),_t(P0,.87,w0),_t(P0,.87,0)]);for(let P0=1;P0<n0.length;P0++){const w0=n0[P0-1],F0=n0[P0];for(let M0=0;M0<4;M0++)o.painted.quad(w0[M0],F0[M0],F0[M0+1],w0[M0+1])}const e0=n0[0],Jt=n0[n0.length-1],Yt=_t(Nt,.765,0),u0=_t(t0,.765,0);o.painted.quad(e0[4],Yt,e0[2],e0[3]),o.painted.quad(Yt,e0[0],e0[1],e0[2]),o.painted.quad(Jt[0],u0,Jt[2],Jt[1]),o.painted.quad(u0,Jt[4],Jt[3],Jt[2]),S0=null;return}if(it.id==="cervantes"&&St===1&&s0<0&&Math.abs(t0-12.6)<.01&&Nt<11.28){const _t=(c0,C0,K0)=>[At[0]+Ct[0]*c0+h0[0]*C0,K0,At[1]+Ct[1]*c0+h0[1]*C0],n0=[[Nt,.75,.87,Me+.2],[11.28,.75,.87,Me+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([c0,C0,K0,pe])=>[_t(c0,C0,0),_t(c0,K0,0),_t(c0,C0,pe),_t(c0,K0,pe)]),[e0,Jt,Yt,u0]=n0[0];o.painted.quad(Jt,e0,Yt,u0);for(let c0=1;c0<n0.length;c0++){const[C0,K0,pe,Se]=n0[c0-1],[V0,Ht,o0,x0]=n0[c0];o.painted.quad(C0,V0,o0,pe),o.painted.quad(Ht,K0,Se,x0),o.painted.quad(Se,pe,o0,x0)}const[P0,w0,F0,M0]=n0[n0.length-1];o.painted.quad(P0,w0,M0,F0),S0=null;return}if(it.id==="cervantes"&&St===2){const _t=(e0,Jt,Yt)=>[At[0]+Ct[0]*e0+h0[0]*Jt,Yt,At[1]+Ct[1]*e0+h0[1]*Jt],n0=[Nt,...Nt<ts&&t0>ts?[ts]:[],t0];for(let e0=1;e0<n0.length;e0++){const Jt=n0[e0-1],Yt=n0[e0],u0=.18+Ne*Math.min(1,Jt/ts),P0=.18+Ne*Math.min(1,Yt/ts),w0=s0>0?.75:.87,F0=1.62-w0;o.painted.quad(_t(Jt,w0,u0),_t(Jt,F0,u0),_t(Yt,F0,P0),_t(Yt,w0,P0)),o.painted.quad(_t(Jt,w0,0),_t(Jt,w0,u0),_t(Yt,w0,P0),_t(Yt,w0,0)),o.painted.quad(_t(Yt,F0,0),_t(Yt,F0,P0),_t(Jt,F0,u0),_t(Jt,F0,0))}S0=null;return}o.painted.obox(L0,ce,Ct[0],Ct[1],t0-Nt,.12,0,Me+.2),S0=null},Bt=m0=>{if(yt===null)return;const Nt=yt,t0=m0;if(t0-Nt>.5){const L0=it.front+.13,ce=At[0]+Ct[0]*((Nt+t0)/2)+h0[0]*L0,Me=At[1]+Ct[1]*((Nt+t0)/2)+h0[1]*L0,_t=St===2&&s0<0&&Math.abs(Nt-4.2)<.01&&t0===It,n0=it.id==="cervantes"&&(_t||Ir(ce,Me))?No([o.stucco.idx,o.painted.idx]):void 0,e0=1.85;o.stucco.obox(ce,Me,Ct[0],Ct[1],t0-Nt,.26,-.02,e0),o.painted.obox(ce,Me,Ct[0],Ct[1],t0-Nt+.02,.32,e0,e0+.06),o.painted.obox(ce,Me,Ct[0],Ct[1],t0-Nt,.2,e0+.06,e0+.12);const Jt=We([ce,Me],Ct),Yt=(t0-Nt)/2,u0=$e(Jt,-Yt-.01,Yt+.01,-.16,.16),P0=$e(Jt,-Yt,Yt,-.13,.13);o.painted.horizontal(u0,e0,!1,void 0,[P0]),n0==null||n0();const w0=[At[0]+Ct[0]*Nt+h0[0]*it.front,At[1]+Ct[1]*Nt+h0[1]*it.front],F0=[At[0]+Ct[0]*t0+h0[0]*it.front,At[1]+Ct[1]*t0+h0[1]*it.front];u.push({p:w0,q:F0,n:[-h0[0],-h0[1]],top:e0+.1})}yt=null};for(let m0=0;m0<It;m0+=B0){const Nt=m0+B0/2,t0=At[0]+Ct[0]*Nt+h0[0]*(it.hw+.06),L0=At[1]+Ct[1]*Nt+h0[1]*(it.hw+.06);let ce=!E0(t0,L0)&&!d0(t0,L0);for(const pe of Ls)pe!==it&&Fn(pe,t0,L0).d<pe.hw+.1&&(ce=!1);for(const pe of cs)gs(pe,t0,L0,.05)&&(ce=!1);t0>Re.x0&&t0<Re.x1&&L0>Re.z0&&L0<Re.z1&&(ce=!1);const Me=it.id==="pool-link"||it.id==="elena-north"&&Nt<N2+8.8,_t=it.id==="cervantes"&&s0>0&&Math.abs(O0(m,t0,L0)[0])<.72,n0=it===V2||it===ri&&(St>0||Nt>29.6||Nt<(s0>0?18.6:10)),e0=it.id==="cervantes"&&s0<0&&b0(t0,L0);(_t||Me||n0||e0)&&(ce=!1);const Jt=it.id==="cervantes"&&Ir(t0,L0);ce&&!Jt&&S0===null&&(S0=m0),(!ce||Jt)&&qt(m0);const Yt=At[0]+Ct[0]*Nt+h0[0]*(it.front+.15),u0=At[1]+Ct[1]*Nt+h0[1]*(it.front+.15);let P0=!E0(Yt,u0)&&!d0(Yt,u0)&&!Vr(Yt,u0,.3);for(const pe of Ls)pe!==it&&Fn(pe,Yt,u0).d<pe.front+.05&&(P0=!1);Math.hypot(Yt+145.08,u0-52.69)<3.3&&(P0=!1),(n0||e0||Me||it.id==="elena-north"&&s0>0&&Nt>33||it.id==="cervantes"&&s0>0&&wt+Nt>12.5)&&(P0=!1),P0&&yt===null&&(yt=m0),P0||Bt(m0);const w0=(it.hw+.15+it.front)/2,F0=At[0]+Ct[0]*Nt+h0[0]*w0,M0=At[1]+Ct[1]*Nt+h0[1]*w0,[c0,C0]=O0(ge,F0,M0);!(c0>-.8&&c0<4.2&&C0<-.7&&C0>-3)&&ce&&!E0(F0,M0)&&!Vr(F0,M0,.1)&&Math.round(Nt/B0)%2===0&&g.push({x:F0,z:M0,nx:h0[0],nz:h0[1],width:it.front-it.hw-.2,lane:it.id,s:wt+Nt})}qt(It),Bt(It)}wt+=It}}const a0=-175.3;o.painted.obox((Re.x0+a0)/2,Re.z1+.1,1,0,a0-Re.x0,.2,0,.5),Kf(o),Kh(o),Jh(n,t);const Ot=(it,wt,St=!0,At="")=>{if(!it.vertexCount)return;const Dt=new _e(it.build(),wt);Dt.castShadow=St,Dt.receiveShadow=!0,Dt.name=At,n.add(Dt)};Ot(Ft,fe({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ot(Vt,fe({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:os},surface:`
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
  vec2 centre = axis*(${xo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ot(c,J2(),!0,"eva-whitewash"),sd(o),Pd(o);const Zt=Fh(o);Zt.seed=3170;for(const[it,wt,St]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const At=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Zt.horizontal(At.map(([Dt,It])=>ft(_0,-it-It*St,-3.182+Dt*wt)),.005)}Ot(Zt,Ch(),!0,"north-pool-north-patios"),Ot(i2(o,!0),fe({key:"np-awning-blue-stripes",params:{side:os},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Ot(i2(o),fe({key:"np-awning-grey",params:{side:os},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Ot(o.stucco,t.stucco,!0,"stucco"),Ot(o.painted,t.painted,!0,"painted"),Ot(o.glass,t.glass,!1,"glass"),Ot(o.timber,t.timber,!0,"timber"),Ot(o.timberDark,t.timberDark,!0,"timberDark"),Ot(o.ironG,t.ironGreen,!0,"ironG"),Ot(o.ironB,t.ironBlack,!0,"ironB"),Ot(o.terra,t.terracotta,!0,"terra"),Ot(o.eaveClay,t.pot,!0,"eave-course"),Ot(o.roof,t.roof,!0,"roof"),Ot(o.soffit,t.painted,!1,"soffit"),Ot(o.lantern,t.lanternPane,!1,"lantern"),Ot(o.pane,t.lanternPane,!1,"lantern-panes");{const it=new Wa(.032,12,8);for(const wt of a){const St=new _e(it,t.bulb);St.position.set(wt.x,wt.y,wt.z),St.scale.set(1,1.35,1),n.add(St)}}if(ro.length){const it=new _e(Hs(ro),t.ironBlack);it.castShadow=!0,it.receiveShadow=!0,it.name="lantern-iron",n.add(it)}if(Ga.length){const it=new _e(Hs(Ga),t.terracotta);it.castShadow=!0,it.receiveShadow=!0,it.name="tile-mouths",n.add(it)}Ot(e,t.junctionStone,!0,"elena-inserts"),Ot(Qt,cd(),!1,"elena-lion-border"),Ot(o.ceramic,t.ceramicBlue,!1,"ceramic"),Ot(o.awning,t.awning,!0,"awnings"),Ot(o.shutterG,t.timberGreen,!0,"shutters-green"),Ot(o.coir,t.coir,!1,"doormats"),Ot(o.hose,t.hose,!0,"hose"),Ot(o.rubber,t.rubber,!1,"rubber");for(const it of k){const wt=new _e(it,I.has(it)?t.painted:t.stucco);wt.castShadow=!0,wt.receiveShadow=!0,n.add(wt)}{const[it,wt]=ft(T0,xs/2,0),[St,At]=ft(Mo,rs/2,0),Dt=Ct=>Math.min(Math.hypot(Ct[0]-it,Ct[1]-wt),Math.hypot(Ct[0]-St,Ct[1]-At)),It=Ka.slice().sort((Ct,s0)=>Dt(Ct)-Dt(s0)).slice(0,24);Te.uStains.value.forEach((Ct,s0)=>It[s0]?Ct.set(It[s0][0],It[s0][1],It[s0][2],It[s0][3]):Ct.set(0,0,0,0))}return{group:n,masses:d,lanterns:h,climbers:u,beds:g,signs:p,bulbs:a}}function qd(){return{stucco:Ni(),stuccoWarm:Ni(new z0(1,.97,.92),"stuccoWarm"),painted:nh(),glass:lh(),timber:ec(new z0(.3,.15,.07),"timber"),timberDark:ec(new z0(.16,.085,.045),"timberDark"),timberBench:ec(new z0(.11,.07,.045),"timberBench"),ironGreen:Fr(new z0(.035,.085,.055),"ironGreen"),ironBlack:Fr(new z0(.018,.018,.02),"ironBlack"),terracotta:ch(),rubber:rh(),roof:ih(),leaves:fr("leaves",.72),bracts:fr("bracts",.6),fronds:fr("fronds",.5),bark:D1(),palmBark:D1(new z0(.24,.19,.13),"palmbark"),pot:fh(),ceramicBlue:t1(null,new z0(.55,.62,.78),"ceramicBlue"),ceramicWhite:t1(null,new z0(.8,.8,.76),"ceramicWhite"),coping:dh(),steel:mh(),poolTile:gh(),awning:hh(),lantern:Bi(7),lanternPane:wh(),bulb:Bi(55),foliageCore:uh(),brass:ph(),lawnLime:fe({key:"elena-rim",surface:`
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
}`}),junctionStone:fe({key:"elena-aggregate",surface:X2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ge.ox},${ge.oz});
  vec2 axis = vec2(${ge.ax},${ge.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${is[0]} : (course < 2.5 ? ${is[1]} : ${is[2]});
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
}`}),lawn:fe({key:"elena-turf",uniforms:{uPoolPlan:{value:C2()}},surface:`
${F2}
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
}`}),cushion:za(new z0(.72,.68,.6),"cushion"),lounger:za(new z0(.75,.74,.72),"loungerframe"),lifeRing:za(new z0(.75,.12,.06),"lifering"),lifeRingWhite:za(new z0(.8,.8,.78),"liferingw"),soil:za(new z0(.12,.08,.05),"soil"),timberGreen:ec(new z0(.035,.11,.06),"timberGreen"),coir:xh(),hose:za(new z0(.03,.22,.06),"hose"),soilMound:bh()}}function _d(t,s,e){const{water:n,id:c}=s,o=new Ie,a=new Ie,h=new Ie;h.horizontal(n,O5);const u=n.map(([m,p],l)=>{const[r,d]=n[(l+n.length-1)%n.length],[f,i]=n[(l+1)%n.length],w=Math.hypot(i-d,f-r);return(b,x)=>[m+(i-d)*b/w,x,p-(f-r)*b/w]});let g=0;for(let m=0;m<n.length;m++){const p=(m+1)%n.length,l=u[m],r=u[p],d=g+Math.hypot(n[m][0]-n[p][0],n[m][1]-n[p][1]);a.quadUV(l(0,-.4),r(0,-.4),r(0,0),l(0,0),[g,-.4],[d,-.4],[d,0],[g,0]);const f=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let i=1;i<f.length;i++){const w=f[i-1],b=f[i];o.quadUV(l(...w),r(...w),r(...b),l(...b),[g,0],[d,0],[d,.03],[g,.03])}g=d}for(const[m,p,l]of[[a,e.poolTile,"mosaic"],[o,e.coping,"coping"],[h,vh(s),"water"]]){const r=new _e(m.build(),p);r.name=c+"-"+l,r.receiveShadow=!0,r.castShadow=l==="coping",t.add(r)}}function Gd(){const t=fe({key:"north-pool-steel",uniforms:{uCourtSkyGain:Te.uSkyGain,uCourtSun:Te.uSunIntensity},surface:`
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
}`}),s=t.onBeforeCompile;return t.onBeforeCompile=function(e,n){s.call(this,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`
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
#include <lights_fragment_end>`)},t}function Dd(t,s,e=t.steel){const n=new ps;n.name="pool-gardens";const c=[];for(const f of s)_d(n,f,t);const o=[],a=[],h=f=>f.id==="north"?a:o,u=(f,i,w=.022)=>{const b=new Sn(i.map(z=>new lt(...z))),x=new Nn(b,i.length*7,w,10,!1);return f.push(x),x},g=(f,i,w)=>{if(f===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];f.push(new ei(b.map(([x,z])=>new lo(x,z)),24).translate(i,0,w));return}f.push(new Bo(.055,.07,.028,16).translate(i,.014,w))};function m(f,i,w,b){const[x,z]=b,y=w[0]-i[0],S=w[1]-i[1],M=Math.hypot(y,S);let k=[];for(const I of[-1,1]){const[q,_]=I<0?i:w,P=x+y*I/2,G=z+S*I/2;g(f,q,_);const E=u(f,[[q,0,_],[q,.59,_],[(q+P)/2,.79,(_+G)/2],[P,.56,G],[P,-.96,G]]);f===a&&I<0&&(k=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),c.push({x:q,z:_,r:.09})}const A=f===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const I of A){let q=x,_=z;if(f===a){const P=k.findIndex(R=>R.y<=I),G=k[P-1],E=k[P],L=G.clone().lerp(E,(I-G.y)/(E.y-G.y));q=L.x+y/2,_=L.z+S/2}f.push(new Zo(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(q,I,_))}}for(const f of s)for(const i of f.ladders??[])m(h(f),...i);for(const f of s){const{steps:i}=f;if(!i)continue;const{start:[w,b],forward:[x,z]}=i;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);g(h(f),M[0],M[2]),u(h(f),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),c.push({x:M[0],z:M[2],r:.08})}}for(const[f,i]of s.flatMap(w=>w.showers??[]))g(o,f,i),u(o,[[f,0,i],[f,1.8,i],[f-.03,1.99,i],[f-.19,2.13,i],[f-.33,2.13,i],[f-.36,2.09,i]],.024),o.push(new Bo(.031,.068,.046,20).translate(f-.36,2.07,i)),o.push(new Bo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,i)),c.push({x:f,z:i,r:.07});const p=[],l=[];for(const[f,i]of s.flatMap(w=>w.covers??[]))p.push(new Bo(.14,.14,.008,48).translate(f,.004,i)),l.push(new Bo(.012,.012,.003,12).translate(f+.08,.009,i));for(const[f,i]of s.flatMap(w=>w.drains??[])){const w=new Ie;w.box(f-.19,0,i-.19,f+.19,.006,i+.19),p.push(w.build()),l.push(new Bo(.15,.15,.006,48).translate(f,.009,i));for(const b of[.054,.079,.104,.129])o.push(new xn(b,.004,6,48).rotateX(Math.PI/2).translate(f,.013,i));for(let b=0;b<4;b++)o.push(new Zo(.27,.005,.008).rotateY(b*Math.PI/4).translate(f,.014,i));o.push(new Bo(.042,.042,.01,24).translate(f,.015,i))}for(const[f,i]of[[p,t.coping],[l,t.ironBlack]]){if(!f.length)continue;const w=new _e(Hs(f),i);w.receiveShadow=!0,n.add(w)}const r=[],d=[];for(const f of s)for(const[i,w]of f.rings??[]){const{centre:b}=f,x=h(f),z=Math.atan2(b[0]-i,b[1]-w);g(x,i,w),x.push(new Bo(.025,.031,1.23,12).translate(i,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(i,.92,w);x.push(new Zo(.042,.04,.21).rotateY(z).translate(i+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),r.push(y(new xn(.287,.064,14,56)));for(let S=0;S<4;S++)d.push(y(new xn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),d.push(y(new xn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));c.push({x:i,z:w,r:.13})}for(const[f,i]of[[o,t.steel],[a,e],[r,t.lifeRing],[d,t.lifeRingWhite]]){if(!f.length)continue;const w=new _e(Hs(f),i);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:c}}function Wd(t){const s=Gd(),{group:e,obstacles:n}=Dd(t,[C1,Vc],s);Ld({group:e,obstacles:n},t,s);const c=new Ie;c.box(-.535,0,-.435,.535,.046,.435),c.box(-.55,.046,-.45,.55,.51,.402),c.box(-.55,.046,.402,.55,.14,.45),c.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])c.box(m,.14,.402,m+.07,.482,.45);c.box(-.575,.51,-.475,.575,.555,.475),c.box(-.56,.555,-.46,.56,.57,.46);const o=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const p=.159+.038*m,l=f=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([i,w])=>[f,p+o*i-a*w,.4275+a*i+o*w]),r=l(-.481),d=l(.481);for(let f=0;f<4;f++){const i=(f+1)%4;c.quad(r[f],d[f],d[i],r[i])}}const h=fe({key:"north-pump",uniforms:{uApronSun:Te.uSunIntensity},surface:`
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
}`}),u=h.onBeforeCompile;h.onBeforeCompile=function(m,p){u.call(this,m,p),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const g=new _e(c.build(),h);return g.position.set(-171.28,0,19.6),g.rotation.y=ie.degToRad(40.1),g.castShadow=g.receiveShadow=!0,e.add(g),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function Ld(t,s,e){const n=[],c=[],o=(r,d,f,i=0)=>new Bo(r,r,f-d,16).translate(0,(d+f)/2,i);n.push(o(.085,0,.018),o(.024,.015,2.02),o(.032,1.04,1.12),o(.024,1.97,2.02,.38));const a=new xn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new Bo(.026,.058,.08,20).translate(0,1.94,.38),new Bo(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new Bo(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),o(.011,.31,.36,.13)),c.push(o(.052,1.895,1.901,.38));const h=new ps;for(const[r,d]of[[n,e],[c,s.ironBlack]]){const f=new _e(Hs(r),d);f.castShadow=f.receiveShadow=!0,h.add(f)}for(const r of Yo.showers.filter(d=>d.id.startsWith("np-shower-north-"))){const[d,f]=r.at,i=h.clone();i.name=r.id,i.position.set(d,0,f),i.rotation.y=ie.degToRad(r.turn),t.group.add(i),t.obstacles.push({x:d,z:f,r:.085})}const u=Yo.hatches.find(r=>r.id==="np-east-deck-hatch"),[g,m]=u.size,p=fe({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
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
}`}),l=new _e(new ti(g,m).rotateX(-Math.PI/2),p);l.name=u.id,l.rotation.y=ie.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function jd(t,s,e=!1){const c=Math.max(96,Math.round(512/s*.22)),o=document.createElement("canvas");o.width=512,o.height=c;const a=o.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,c);const h=Math.max(1,Math.round(s/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let g=1;g<h;g++)a.beginPath(),a.moveTo(g/h*512,0),a.lineTo(g/h*512,c),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=c*.06,a.strokeRect(c*.07,c*.07,512-c*.14,c-c*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(c*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,c*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,c);let g=0;for(const m of t.split(" ")){const p=m.length*34;a.fillStyle="#14181e",a.fillRect(g,15,p,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,g+p/2,50,p-6),g+=p+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const g=512/t.length;a.clearRect(0,0,512,c),a.font="bold "+Math.round(c*.81)+"px Georgia, serif",[...t].forEach((m,p)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(p*g+1,0,g-2,c),a.fillStyle="#fffced",a.fillText(m,(p+.5)*g,c*.54,g-5))})}const u=new R1(o);return u.colorSpace=jc,u.anisotropy=4,u}function wn(t,s=18){return new ei(t.map(([e,n])=>new lo(e,n)),s)}function Rd(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],s=new Ie,e=64,n=s.vertex([0,-.008,0],[0,-1,0],0,0),c=s.vertex([0,.009,0],[0,1,0],0,0);let o=[];for(const[u,g,m]of t){const p=m*Math.PI/180,l=Array.from({length:e},(r,d)=>{const f=2*Math.PI*d/e,i=Math.cos(f),w=Math.sin(f),b=i*u/1e3,x=w*u/1e3;return s.vertex([b,g/1e3,x],[i*Math.sin(p),Math.cos(p),w*Math.sin(p)],b,x)});for(let r=0;r<e;r++){const d=(r+1)%e;o.length?(s.tri(o[r],l[r],l[d]),s.tri(o[r],l[d],o[d])):s.tri(n,l[r],l[d])}o=l}for(let u=0;u<e;u++)s.tri(c,o[(u+1)%e],o[u]);const a=fe({key:"elena-lawn-cover",surface:`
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
}`}),h=new _e(s.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Fd(t,s){const e=(m,p,l=t.painted)=>{const r=Yo.furniture.find(f=>f.id===m),d=new _e(p.build(),l);d.name=m+(l===t.painted?"":"-canopy"),d.rotation.y=(r.turn??0)*Math.PI/180,d.position.set(r.at[0],e1,r.at[1]),d.castShadow=d.receiveShadow=!0,s.add(d)};function n(m,p,l,r,d=!1){const f=l+r*.21;for(const i of[p-.21,p+.21]){for(const w of[f,l-r*.21])m.box(i-.015,0,w-.015,i+.015,w===f?.85:d?.62:.42,w+.015);d&&m.box(i-.02,.62,l-.23,i+.02,.66,l+.23)}m.box(p-.23,.42,l-.23,p+.23,.46,l+.23);for(let i=0;i<4;i++){const w=.515+.097*i;m.box(p-.225,w,f-.016,p+.225,w+.072,f+.016)}}const c=new Ie,o=new Ie;c.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const p of[-.84,.84])c.box(p-.02,0,m*.39-.02,p+.02,.725,m*.39+.02);for(const p of[-.55,0,.55])n(c,p,m*.75,m)}n(o,0,0,1,!0),e("np-patio-dining-a",c),e("np-patio-armchair",o);const a=new Ie,h=new Ie;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let m=0;m<4;m++){const p=m*Math.PI/2,l=Math.cos(p),r=Math.sin(p),d=(f,i,w)=>[f*l-w*r,i,f*r+w*l];h.quad(d(-u,2.33,u),d(u,2.33,u),d(.03,2.77,.03),d(-.03,2.77,.03)),h.quad(d(-u,2.24,u),d(u,2.24,u),d(u,2.33,u),d(-u,2.33,u))}e("np-patio-parasol",a);const g=fe({key:"np-patio-canvas",params:{side:os},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,g)}function Cd(t,s){const e=new Ie,n=new Ie,c=new Ie,[o,a]=v1.table;for(const f of[-1,1]){const i=o+f*.375,w=a+f*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(i-.023,0,x-.023,i+.023,.725,x+.023)}e.box(i-.016,.667,a-.817,i+.016,.725,a+.817),e.box(o-.352,.667,w-.016,o+.352,.725,w+.016)}e.seed=1;for(let f=0;f<8;f++){const i=o-.43+f*.108;e.box(i,.725,a-.9,i+.104,.755,a+.9)}for(const f of[-1,1])for(const i of[-.6,0,.6]){const w=o-.73*f,b=a+i;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-f*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-f*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*f];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(f,i,w){e.seed=1,e.box(f-.215,0,i-.215,f+.215,.087,i+.215),e.box(f-.201,.087,i-.201,f+.201,.103,i+.201),n.box(f-.021,.103,i-.021,f+.021,2.12,i+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],I=S*Math.PI/12,q=I+.13*k,_=A*(1-.068*Math.cos(8*I)+.035*Math.sin(3*I+2*k));return[f+_*Math.cos(q),k+(M===0?.016*Math.cos(8*I):0),i+_*Math.sin(q)]},z=S=>[f+.015*Math.cos(S*Math.PI/12),.17+b[0][0],i+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...v1.shade,!1),h(...v1.grey,!0);const[u,g]=v1.fire,m=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],p=(f,i,w)=>[u+i*Math.cos(f*Math.PI/16),w,g+i*Math.sin(f*Math.PI/16)];for(let f=-16;f<16;f++){for(let i=1;i<m.length;i++){const[w,b]=m[i-1],[x,z]=m[i],y=f>=-3&&f<3&&i>=3&&i<=4,S=y?n:c,M=y?.134:w,k=y?.134:x;S.quad(p(f,M,b),p(f,k,z),p(f+1,k,z),p(f+1,M,b)),y&&(i===3&&c.quad(p(f,M,b),p(f+1,M,b),p(f+1,w,b),p(f,w,b)),i===4&&c.quad(p(f,x,z),p(f+1,x,z),p(f+1,k,z),p(f,k,z)),f===-3&&c.quad(p(f,w,b),p(f,x,z),p(f,k,z),p(f,M,b)),f===2&&c.quad(p(f+1,M,b),p(f+1,k,z),p(f+1,x,z),p(f+1,w,b)))}n.quad(p(f,.191,.216),p(f,.191,.229),p(f+1,.191,.229),p(f+1,.191,.216))}const l=f=>Array.from({length:32},(i,w)=>{const[b,,x]=p(w,f,0);return[b,x]});n.horizontal(l(.078),.781),c.horizontal(l(.127),.165,!1);for(const f of[0,11,-11]){const[i,,w]=p(f,.17,0);n.box(i-.014,0,w-.014,i+.014,.222,w+.014)}const r=fe({key:"station-patio-furniture",params:{side:os},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),d=(f,i,w)=>{const b=new _e(i.build(),w);b.name=f,b.rotation.y=-Math.atan2(_0.az,_0.ax),b.position.set(_0.ox,js,_0.oz),b.castShadow=b.receiveShadow=!0,s.add(b)};d("station-patio-dining",e,r),d("station-chiminea",c,t.pot),d("station-iron",n,t.ironBlack)}function Nd(t,s,e){const[n,c]=ft(_0,-8.34,1.78),[o,a]=ft(_0,-5.98,-1.43);e.push({x:n,z:c,r:.265},{x:o,z:a,r:.12});const h=(p,l,r)=>{const d=new _e(l,r);d.name=p,d.castShadow=d.receiveShadow=!0,s.add(d)},u=[];for(let p=0;p<24;p++){const l=p%12<2,r=l?-.016:.155,d=(p-1.5)*Math.PI/12;u.push(new Zo(l?.051:.03,.737-r,.047).translate(l?.234:.224,(.737+r)/2,0).rotateY(-Math.atan2(_0.az,_0.ax)-d))}h("elena-bin-staves",Hs(u).translate(n,0,c),t.timberBench);const g=wn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,c);h("elena-bin-rim",wn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,c),t.steel);const m=wn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(o,0,a);h("elena-bin-liner-and-light-base",Hs([g,m]),t.ironBlack),h("elena-lawn-light",wn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(o,0,a),t1(null,new z0(.86,.735,.49),"elena-lawn-diffuser"))}function Bd(t,s){const e=new ps;e.name="props";const n=[],c=[];for(const x of s.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new ti(x.w,z),S=t1(jd(x.text,x.w,x.darkTiles),new z0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new _e(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const o=wn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=wn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=wn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=wn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),g=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=wn(g,32),p=m.getIndex().array,l=(g.length-1)*6,r=[],d=[];for(let x=0;x<p.length;x+=l){const z=x+l;r.push(...p.subarray(x,z-6)),d.push(...p.subarray(z-6,z))}m.setIndex(r.concat(d)),m.clearGroups(),m.addGroup(0,r.length,0),m.addGroup(r.length,d.length,1);const f=fe({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${U0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${T0.ox},${T0.oz});
      float across = dot(delta, vec2(${T0.cx},${T0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${T0.ax},${T0.az}));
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
    }`}),i=(x,z,y,S,M="none",k=!1,A=0)=>{const I=A?new _e(m,[f,t.soil]):new _e(k?h:S?o:a,k?t.ceramicBlue:t.pot);A&&!S&&I.scale.set(.66,.64,.66),I.position.set(x,z+(A?.012*(S?1:.7):.03),y);const q=new _e(u,A?f:t.pot);q.position.set(x,z,y),q.scale.setScalar(S?1:.7),q.receiveShadow=!0,e.add(q),I.rotation.y=x*3.1,I.castShadow=!0,I.receiveShadow=!0,e.add(I);const _=S?.5:k?.55:.31;n.push({x,y:z+_+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),c.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=ft(T0,8.25,x);i(z,U0,y,!0,"none",!1,x)}const w=new Ie,b=new Ie;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=ft(T0,x,z),M=(k,A,I,q,_,P,G)=>{const[E,L]=ft(T0,x+A,z+I);k.obox(E,L,T0.ax,T0.az,q,_,U0+P,U0+G)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);c.push({x:y,z:S,r:.25}),n.push({x:y,y:U0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,I]=ft(T0,x+.24*k,z);n.push({x:A,y:U0+.81+k*.23+(z>0?.12:0),z:I,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new _e(w.build(),t.painted),new _e(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-oo+.35,!0],[1.68,oo-.35,!0],[5.6,-oo+.3,!1]]){const[S,M]=ft(Mo,x,z);i(S,Ne,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=ft(uo,ys-1.72,x*.86);i(z,Ne,y,!1,"red")}i(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),i(-146,0,47.6,!1,"red");{const x=new Ie,[z,y]=ft(Mo,5.75,oo-.28),S=Mo.ax,M=Mo.az;for(let A=-2;A<=2;A++)x.obox(z+Mo.cx*A*.082,y+Mo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+Mo.cx*.17,y+Mo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+Mo.cx*.17,y+M*A+Mo.cz*.17,S,M,.05,.05,.42,.9);const k=new _e(x.build().translate(0,Ne,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),c.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return Fd(t,e),Cd(t,e),Nd(t,e,c),e.add(Rd()),{group:e,balls:n,obstacles:c}}const Vd=`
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
}`,$d=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ud(t){const s=new ps;s.name="motes";const e=[];for(const c of t){const o=new Float32Array(c.n*3),a=new Float32Array(c.n*4);for(let d=0;d<c.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const h=new Ro;h.setAttribute("position",new Er(o,3)),h.setAttribute("aSeed",new Er(a,4));const u=c.a1-c.a0,g=c.c1-c.c0,m=new Jr({vertexShader:Vd,fragmentShader:$d,uniforms:{uTime:Te.uTime,uSunColor:Te.uSunColor,tShadow:{value:null},uShadowMat:{value:new go},uBoxMin:{value:new lt(0,c.y0,0)},uBoxSize:{value:new lt(u,c.y1-c.y0,g)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:l3,depthWrite:!1,transparent:!0}),p=new h3(h,m);p.frustumCulled=!1;const[l,r]=ft(c.f,c.a0,c.c0);p.matrixAutoUpdate=!1,p.matrix.makeBasis(new lt(c.f.ax,0,c.f.az),new lt(0,1,0),new lt(c.f.cx,0,c.f.cz)),p.matrix.setPosition(l,0,r),p.renderOrder=20,s.add(p),e.push(m)}return{group:s,bind:(c,o)=>{const a=c.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(c.shadow.matrix),h.uniforms.uPx.value=o,h.uniforms.uBias.value=Math.abs(c.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Od(t,s,e){const n=new ps;n.name="world";const c=qd(),o=()=>new Promise(W=>setTimeout(W,0));s(.05,"Laying the terracotta");const a=ah(Sh(Ph)),h=new _e(Rf(ol),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const W=new Ro,j=[[1,xs,-se,.12],[xo.level.rampLength,xs,.12,se],[xs,ho.a1,-ho.hw,ho.hw],[Wo.a0,Wo.a1+.3,-1.7,Wo.hw]],F=[],C=[];for(const[rt,Z,ct,mt]of j){const Wt=F.length/3;for(const[$t,Ft]of[[rt,ct],[Z,ct],[Z,mt],[rt,mt]]){const[Qt,f0]=ft(T0,$t,Ft);F.push(Qt,U0,f0)}C.push(Wt,Wt+2,Wt+1,Wt,Wt+3,Wt+2)}if(W.setAttribute("position",new Ke(F,3)),W.setAttribute("normal",new Ke(F.map((rt,Z)=>Z%3===1?1:0),3)),W.setAttribute("uv",new Ke(new Array(F.length/3*2).fill(0),2)),W.setIndex(C),W.computeVertexNormals(),W.getAttribute("normal").getY(0)<0){for(let rt=0;rt<C.length;rt+=3)[C[rt+1],C[rt+2]]=[C[rt+2],C[rt+1]];W.setIndex(C),W.computeVertexNormals()}const et=new _e(W,a);et.receiveShadow=!0,n.add(et)}await o();const u=new Ie,g=(W,j,F,C,Q,et,rt=et)=>{const Z=(ct,mt,Wt)=>{const[$t,Ft]=ft(W,ct,mt);return[$t,Wt,Ft]};u.quad(Z(j,C,et),Z(j,Q,et),Z(F,Q,rt),Z(F,C,rt))},m=-1.075;g(ge,0,ts,m,.02,0,Ne);const[p,l]=ft(ge,0,m),[r,d]=ft(ge,ts,m),f=[-ge.cx,0,-ge.cz];u.tri(u.vertex([p,0,l],f,0,0),u.vertex([r,Ne,d],f,ts,Ne),u.vertex([r,0,d],f,ts,0)),is.forEach((W,j)=>g(ge,W,is[j+1]??ts,.02,.78,Ne*(j+1)/is.length)),n.add(Uf(c,a)),n.add(Ff(c)),n.add(jf(c,a)),n.add(Bf(c,e.foliageDensity)),g(ge,ts,k2,-1.12,1.12,Ne);const i=(W,j=!1)=>{const F=rt=>O0(ge,...ft(Mo,rt,W))[1],C=j?rs:(-1.12-F(0))/(F(1)-F(0)),[Q,et]=ft(Mo,C,W);return[Q,Ne+(j?.001:0),et]};u.quad(i(-oo),i(oo),i(oo,!0),i(-oo,!0)),g(Ts,0,Ue.end,-.64,Ue.across[0],0,.5),Ue.risers.forEach((W,j)=>g(Ts,W+Jn,Ue.risers[j+1]??Ue.end,Ue.across[0],Ue.across[1],.5*(j+1)/Ue.risers.length)),n.add(Of(c));const w=Ls.find(W=>W.id==="miguel-inner");for(let W=1;W<w.pts.length;W++){const[j,F]=w.pts[W-1],[C,Q]=w.pts[W],et=We([j,F],[C-j,Q-F]);g(et,-.07,Math.hypot(C-j,Q-F)+.07,-1.15,1.15,Ne+5e-4*W)}const b=(W,j)=>{const[F,C]=ft(uo,-.35,W);if(j)return[F,Ne+.002,C];const et=(-1.5-O0(qo,F,C)[1])/(uo.ax*qo.cx+uo.az*qo.cz);return[F+uo.ax*et,Ne,C+uo.az*et]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),B2.draw(u);const x=new _e(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),s(.2,"Raising the walls");const z=Td(c);z.signs.push(...O3),n.add(z.group),n.add(Mh(c,e.foliageDensity,!1)),await o(),s(.45,"Filling the pools");const y=Wd(c);n.add(y.group);const S=Bd(c,z);n.add(S.group),await o();const M=[...y.obstacles,...S.obstacles],k=(W,j)=>{if(Uh(W,j))return!1;const[F,C]=O0(T0,W,j);if(Vh(F,C)||F>=ho.a1-.34&&F<=Wo.a1&&Math.abs(C)<Wo.hw)return!1;const Q=F>xs-.55?1.15:se;let et=F>=-1.38&&F<ho.a1-.34&&Math.abs(C)<Q-.22;if(Wr(F,C,.22)&&(et=!0),F>=0&&F<ho.a1&&Math.abs(C)<se&&!et)return!1;for(const H0 of Ls){const v0=Fn(H0,W,j);v0.d<=H0.hw-.05&&v0.s>=H0.walk[0]&&v0.s<=H0.walk[1]&&(et=!0)}if(!et)for(const H0 of cs)gs(H0,W,j,-.22)&&(et=!0);!et&&W<-161&&j<30&&fo(W,j,rl)&&(et=!0),!et&&W>Re.x0+.25&&W<Re.x1&&j>Re.z0+.25&&j<Re.z1-.25&&(et=!0),!et&&W>-137.65&&W<-119.7&&j>85.8&&j<99.3&&(et=zc(W,j)||W>-137.58+Math.max(0,j-89.43)*.45&&W<-121&&j>86.3&&j<98);const[rt,Z]=O0(N1,W,j);rt>=-.56&&rt<Kn-.22&&Math.abs(Z)<.31&&(et=!0);const[ct,mt]=O0(Ts,W,j);if(ct>=0&&ct<Ue.end&&(mt<-.6||mt>Ue.across[1])&&Math.abs(mt)<1.4||ct>2.4&&ct<3.7&&Math.abs(mt)>.61&&Math.abs(mt)<1.4||(et=j3(W,j)||L5(W,j)||_i(W,j)||(B3(W,j)??et),z3(W,j)||!et&&!y3(W,j))||W<-181&&j>9&&j<25.3&&(fo(W,j,Oi)||Ms(W,j,Oi)<.25)||j>89&&j<101&&W<-134&&W>-140&&(fo(W,j,Br)||Ms(W,j,Br)<.22))return!1;const[Wt,$t]=O0(uo,W,j);if(Wt>ys-1.39&&Wt<ys-.78&&Math.abs($t)>.8&&Math.abs($t)<1.8||Wt>-.78&&Wt<.1&&Math.abs($t)>.63&&Math.abs($t)<1.9)return!1;const[Ft,Qt]=O0(_0,W,j);if(Dh(W,j)||Bh(Ft,Qt)||Ft>-1&&Ft<.4&&Math.abs(Qt)>.51&&Math.abs(Qt)<3.9)return!1;const[f0,i0]=O0(Mo,W,j);if(Math.abs(f0-rs+.15)<.36&&Math.abs(i0)>.9&&Math.abs(i0)<oo+.3||f0>Ds-.48&&f0<Ds+.15&&Math.abs(i0)>1.14&&Math.abs(i0)<1.94||V5(W,j,.38)||B5(W,j,.38))return!1;for(const H0 of M)if(Math.hypot(W-H0.x,j-H0.z)<H0.r+.2)return!1;return!0};s(.6,"Training the bougainvillea");const A=ed(c,z,e.foliageDensity,(W,j,F)=>Vr(W,j,F),S.balls);n.add(A.group);const I=Ah(A.group,c,e.foliageDensity);for(const W of A.obstacles)M.push(W);await o();const q=[];for(const W of z.lanterns.filter(j=>j.hanging)){const j=new f3(16761993,1.3,6.5,2);j.position.set(W.x,W.y-.9,W.z),j.castShadow=!1,n.add(j),q.push(j)}const _=[];{const[W,j]=ft(T0,xs/2,0);_.push([W,j,T0.ax,T0.az,xs/2,se,nn,2.4]);const[F,C]=ft(Mo,(rs+Ds)/2,0),[Q,et]=ft(uo,ys/2,0);_.push([Q,et,uo.ax,uo.az,ys/2,1.27,Fs,1.5]),_.push([F,C,Mo.ax,Mo.az,(rs-Ds)/2,oo,Fs,2.2])}Ha("covered passages",_.length,Te.uCoverA.value.length),_.forEach((W,j)=>{Te.uCoverA.value[j].set(W[0],W[1],W[2],W[3]),Te.uCoverB.value[j].set(W[4],W[5],W[6],W[7])});const P=_.map(W=>({cx:W[0],cz:W[1],ax:W[2],az:W[3],halfLen:W[4]+1.2,halfWidth:W[5]+.2,height:W[6]+.2,density:.2}));{const W=ho.a0,j=Wo.a1,[F,C]=ft(T0,(W+j)/2,0);P.push({cx:F,cz:C,ax:T0.ax,az:T0.az,halfLen:(j-W)/2,halfWidth:ho.hw+.2,height:3.6,density:.18})}Ha("shaft air boxes",P.length,wo.air);const G=(W,j)=>{for(const F of _){const C=W-F[0],Q=j-F[1],et=C*F[2]+Q*F[3],rt=-C*F[3]+Q*F[2];if(Math.abs(et)<F[4]&&Math.abs(rt)<F[5]+.1)return Math.min(1,(F[4]-Math.abs(et))/2)}return 0},E=(W,j)=>{for(const Q of tl.mats){const et=W-Q.x,rt=j-Q.z,Z=Math.cos(Q.angle),ct=Math.sin(Q.angle);if(Math.abs(Z*et+ct*rt)<Q.along&&Math.abs(-ct*et+Z*rt)<Q.across)return"pebble"}const[F,C]=O0(T0,W,j);if(Wr(F,C)&&Math.abs(C)>se)return"tile";if(F>0&&F<1.65&&C>.12&&C<se)return"rubber";for(const Q of cs)if(gs(Q,W,j)&&Q.kind===2)return"glaze";if(_i(W,j)&&q2(W,j)[0]>=.15)return"tile";if(zc(W,j)||j>85&&W>-139)return"deck";for(const Q of Ls)if(Fn(Q,W,j).d<Q.hw&&Q.kind===2)return"glaze";return"tile"},L=Ud([{f:T0,a0:.2,a1:xs,c0:-se+.05,c1:se-.05,y0:U0+.1,y1:nn-.1,n:1400},{f:T0,a0:xs,a1:Wo.a1,c0:-1.7,c1:Wo.hw,y0:U0+.1,y1:3.3,n:1600}]);n.add(L.group),t.add(n),s(1,"Ready");const R=[...A.emitters,{x:jr[0],z:jr[1],kind:"pool"},{x:Lr[0],z:Lr[1],kind:"pool"}];return{group:n,sections:I,mats:c,arch:z,walkable:k,groundY:U2,surfaceAt:E,coverAt:G,airs:P,lights:q,emitters:R,motes:L}}const Hd=2.1,h2=3.8,Yd=.75;class Xd{constructor(s){j0(this,"x",0);j0(this,"z",0);j0(this,"yaw",0);j0(this,"pitch",0);j0(this,"eye",1.62);j0(this,"y",0);j0(this,"vx",0);j0(this,"vz",0);j0(this,"phase",0);j0(this,"crouchT",0);j0(this,"yawVel",0);j0(this,"dip",0);j0(this,"lastGround",0);j0(this,"onStep",null);j0(this,"speed",0);this.env=s}teleport(s,e,n,c,o){this.x=s,this.z=e,this.yaw=n*Math.PI/180,this.pitch=c*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(s,e),this.y=o!==void 0?o-this.eye:this.lastGround}update(s,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(s,.001)*.15;const c=e.crouch?1:0;this.crouchT+=(c-this.crouchT)*Math.min(1,s*8);const o=e.crouch?Yd:e.run?h2:Hd,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),g=Math.sin(this.yaw);let m=a*e.move.y+u*e.move.x,p=h*e.move.y+g*e.move.x;const l=Math.hypot(m,p);l>1&&(m/=l,p/=l);const r=m*o,d=p*o,f=l>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,s*f),this.vz+=(d-this.vz)*Math.min(1,s*f);const i=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*s/.08));for(let M=0;M<b;M++){const k=this.vx*s/b,A=this.vz*s/b,I=this.x+k,q=this.z+A;this.env.walkable(I,q)?(this.x=I,this.z=q):this.env.walkable(I,this.z)?(this.x=I,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-i,this.z-w);this.speed=s>0?x/s:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,s*10),this.dip*=Math.exp(-s*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(s,e,n){const c=this.eye-(this.eye-1.05)*this.crouchT,o=e,a=Math.min(1,this.speed/h2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*o*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*o*Math.min(1,this.speed/.6),g=Math.sin(n*1.6)*.004*o,m=Math.cos(this.yaw),p=Math.sin(this.yaw);s.position.set(this.x+m*u,this.y+c+h+g-this.dip*o,this.z+p*u),s.rotation.order="YXZ";const l=ie.clamp(-this.yawVel*.012,-.05,.05)*o+Math.sin(this.phase*.5)*.004*o*a;s.rotation.set(this.pitch+Math.sin(n*.9)*.002*o,-this.yaw,l)}}function f2(t,s,e=!1){const n=Math.floor(t.sampleRate*s),c=t.createBuffer(2,n,t.sampleRate);for(let o=0;o<2;o++){const a=c.getChannelData(o);let h=0,u=0,g=0;for(let m=0;m<n;m++){const p=Math.random()*2-1;e?(h=.99765*h+p*.099,u=.963*u+p*.2965,g=.57*g+p*1.0526,a[m]=(h+u+g+p*.1848)*.18):a[m]=p}}return c}function d2(t,s,e){const n=Math.floor(t.sampleRate*s),c=t.createBuffer(2,n,t.sampleRate);for(let o=0;o<2;o++){const a=c.getChannelData(o);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/s,3)*.5}for(const h of e){const u=Math.floor((h+o*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/s))}}return c}class Kd{constructor(s){j0(this,"ctx",null);j0(this,"master");j0(this,"dry");j0(this,"wetIn");j0(this,"wetOut");j0(this,"passageSend");j0(this,"courtSend");j0(this,"noise");j0(this,"pink");j0(this,"cicadas",[]);j0(this,"pools");j0(this,"poolGain");j0(this,"poolPanner");j0(this,"outside");j0(this,"nextSong",0);j0(this,"nextVoice",0);j0(this,"birds");j0(this,"whistle");j0(this,"enabled",!0);this.pools=s.filter(e=>e.kind==="pool"),this.birds=s.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const s=window.AudioContext||window.webkitAudioContext;if(!s)return;const e=new s;this.ctx=e,e.resume(),this.noise=f2(e,3),this.pink=f2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const c=e.createDynamicsCompressor();c.threshold.value=-18,c.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(c).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const o=e.createConvolver();o.buffer=d2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=d2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(o).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(s){s&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=s,this.ctx&&this.master.gain.setTargetAtTime(s?.9:0,this.ctx.currentTime,.1)}loop(s,e=1){const n=this.ctx.createBufferSource();return n.buffer=s,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*s.duration),n}panner(s,e,n,c=3,o=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=c,a.rolloffFactor=o,a.positionX.value=s,a.positionY.value=e,a.positionZ.value=n,a}beds(){const s=this.ctx;{const c=this.loop(this.pink,1),o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=1400,o.Q.value=.4;const a=s.createGain();a.gain.value=.016;const h=s.createOscillator();h.frequency.value=.07;const u=s.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),c.connect(o).connect(a).connect(this.outside)}for(const[c,o,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=s.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=s.createGain();u.gain.value=.037;const g=s.createOscillator();g.frequency.value=1/o;const m=s.createGain();m.gain.value=.022,g.connect(m).connect(u.gain);const p=s.createGain();p.gain.value=420,g.connect(p).connect(h.frequency),g.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(c,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const c of e)n.every(o=>Math.hypot(o.x-c.x,o.z-c.z)>12)&&n.push(c);for(const c of n.slice(0,7)){const o=this.loop(this.noise,1),a=s.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=s.createGain();h.gain.value=0;const u=s.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const g=s.createGain();g.gain.value=.5,u.connect(g).connect(h.gain),u.start();const m=s.createGain();m.gain.value=0;const p=this.panner(c.x,3.5,c.z,2.5,1.4);o.connect(a).connect(h).connect(m).connect(p),p.connect(this.dry),p.connect(this.wetIn),this.cicadas.push({g:m,p,x:c.x,z:c.z})}{const c=this.loop(this.noise,.5),o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=600,o.Q.value=3,this.poolGain=s.createGain(),this.poolGain.gain.value=0;const a=s.createOscillator();a.frequency.value=.6;const h=s.createGain();h.gain.value=300,a.connect(h).connect(o.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),c.connect(o).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=s.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=s.currentTime+.65}song(s,e){const n=this.ctx,c=this.nextVoice;this.nextVoice=1-c;const o=this.birds.filter(p=>{const l=Math.hypot(s-p.x,e-p.z);return l>5&&l<17}),a=o[Math.floor(Math.random()*o.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let g=n.currentTime+.04;const m=(p,l,r,d,f)=>{const i=n.createOscillator();i.setPeriodicWave(this.whistle);const w=p*(.9+Math.random()*.2);i.frequency.setValueAtTime(l*u,g),i.frequency.exponentialRampToValueAtTime(r*u,g+w*.32),i.frequency.exponentialRampToValueAtTime(d*u,g+w*.86),i.frequency.exponentialRampToValueAtTime(d*u*.92,g+w);const b=n.createGain();b.gain.setValueAtTime(0,g);const x=f*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,g+.012),b.gain.exponentialRampToValueAtTime(x*.65,g+w*.62),b.gain.linearRampToValueAtTime(0,g+w),i.connect(b).connect(h),i.start(g),i.stop(g+w),g+=w+.008+Math.random()*.014};if(!c)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),g+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),g+=.1;const p=3+Math.floor(Math.random()*4);for(let l=0;l<p;l++){const r=3420-l*95;m(.062,r,r*1.15,r*.75,.012-l*.001)}}this.nextSong=g+2.2+Math.random()*4.8}step(s,e,n){if(!this.ctx||!this.enabled)return;const c=this.ctx,o=c.currentTime,a=c.createBufferSource();a.buffer=this.noise;const h=c.createBiquadFilter(),u=c.createBiquadFilter(),g=c.createGain(),m=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let p=.06;switch(s){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,p=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,p=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,p=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,p=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,p=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,g.gain.setValueAtTime(0,o),g.gain.linearRampToValueAtTime(.32*m,o+.004),g.gain.exponentialRampToValueAtTime(.001,o+p),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(g),g.connect(this.dry),g.connect(this.wetIn),a.start(o,Math.random()*2,p+.02),s==="pebble")for(let l=1;l<3;l++){const r=c.createBufferSource();r.buffer=this.noise;const d=c.createGain();d.gain.setValueAtTime(0,o+l*.025),d.gain.linearRampToValueAtTime(.12*m,o+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,o+l*.025+.04),r.connect(h),r.connect(d).connect(this.dry),r.start(o+l*.025,Math.random()*2,.05)}}update(s,e,n,c,o,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,g=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(s,g,.05),u.positionY.setTargetAtTime(e,g,.05),u.positionZ.setTargetAtTime(n,g,.05),u.forwardX.setTargetAtTime(Math.sin(c),g,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(c),g,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*o,g,.3),this.courtSend.gain.setTargetAtTime(.25*(1-o),g,.3),this.cicadas.forEach((l,r)=>{const d=Math.max(0,Math.sin(a*(.09+r*.013)+r*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*o),g,.5)});let m=1/0,p;for(const l of this.pools){const r=Math.hypot(s-l.x,n-l.z);r<m&&(m=r,p=l)}p&&(this.poolPanner.positionX.value=p.x,this.poolPanner.positionZ.value=p.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),g,.4),this.outside.gain.setTargetAtTime(1-o*.59,g,.32),this.enabled&&g>=this.nextSong&&this.song(s,n)}}const Pl=We([-100.46,74.56],[45.08,-26.42]),Zd=(t,s)=>ft(Pl,t,s),m4=(t,s)=>O0(Pl,t,s),Jd={x0:-125,x1:-46,z0:38,z1:154};function Ia(t,s,e,n,c,o,a){const[h,u]=Zd(n,c);return{id:t,label:s,photo:"IMG_"+e,x:h,z:u,yaw:o,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const lc=[Ia("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ia("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ia("E2B","Eva · bench",2727,38.4,0,235,-20),Ia("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ia("E2D","Eva · paving",2732,18.8,0,218,-45),Ia("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[hc,p2]=Fl.find(t=>t.id==="jorge").points,Qd=We([hc[0],hc[1]],[p2[0]-hc[0],p2[1]-hc[1]]),t4=(t,s)=>ft(Qd,t,s),e4={x0:-140,x1:-15,z0:100,z1:198};function Ta(t,s,e,n,c,o,a,h){const[u,g]=t4(n,c);return{id:t,label:s,photo:"IMG_"+e,x:u,z:g,yaw:o,pitch:a,fov:62,note:h}}const fc=[Ta("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ta("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ta("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ta("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ta("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ta("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],o4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),s4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],n4={x0:-130,x1:49,z0:90,z1:245},dc=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...s4,...o4],Hr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:zt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function a4(t){if(!t)return null;const s=t.toUpperCase();return s==="X3"?Hr[0]:Hr.find(e=>e.id===s)??null}const eo=t=>document.getElementById(t);function i1(t,s){eo("loader-bar").style.width=Math.round(t*100)+"%",eo("loader-text").textContent=s}function Yr(t){const s=eo("fatal");s.hidden=!1,s.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",eo("loader").hidden=!0}const c4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function r4(t,s){if(gs(cs[1],t,s)||gs(cs[2],t,s))return"Calle Elena · covered walkway";if(gs(cs[3],t,s))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&s>85.2)return"Middle pool";if(t>Re.x0&&t<Re.x1&&s>Re.z0&&s<Re.z1)return"North pool";if(t>2&&s>68)return"Picasso beach lane · provisional";if(fo(t,s,Va)||fo(t,s,$a))return"Main car park · provisional";if(t>-92&&T1(t,s)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&s>-65&&s<52)return"Calle de Picasso · provisional";let e="",n=9;for(const c of Ls){const o=Fn(c,t,s).d;o<n&&(n=o,e=c.name)}return e}async function i4(){var S0;const t=e5(),s=dc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),e=lc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),n=fc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),c=e?lc[0]:n?fc[0]:s?dc[0]:Dr[0];!e&&!s&&!n&&Eh();{const yt=new URLSearchParams(location.search);yt.get("el")&&(Ca.el=Number(yt.get("el"))),yt.get("az")&&(Ca.az=Number(yt.get("az")))}a1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const o=eo("view"),a=new Ui(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:a1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Ui.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new M5(o,()=>a.value)}catch(yt){Yr("WebGL 2 is required. "+yt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Yr("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,g=new Zr,m=new d3(62,16/9,.05,400);g.add(m),i1(.05,"Lighting the sky");const p=new I5(u);g.add(p.dome);const l=new p3(16777215,1);l.castShadow=!0,g.add(l,l.target),h.sun=l;const r=new u3(16773596,0,22,.42,.55,1.6);r.position.set(.12,-.18,0),r.target.position.set(0,-.3,-4),m.add(r,r.target);let d=c.shafts??1,f=c.warm??0;const i={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=c.ev??0;let x=Di(a.value.time);const z=()=>e?Jd:n?e4:s?n4:w?i:b===1?S3:b===2?k3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:f,S=()=>{Te.uSkyWarm.value=y(),x=Di(a.value.time),l.color.copy(x.colour),l.intensity=Te.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(Te.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*d,h.flare=a.value.time==="midday"?.5:1,Vi(l,x.dir,Gn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,p.refreshEnvironment(g);const yt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),qt=Te.uSunIntensity.value*Math.pow(yt,.6)*.42*(1+.9*Te.uSkyWarm.value);Te.uGroundBounce.value.setRGB(x.colour.r*.4*qt,x.colour.g*.26*qt,x.colour.b*.17*qt)},M=Gn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],I=()=>{const[yt,qt]=A();h.fit(yt,qt,t.w?1:k()),m.aspect=yt/qt,m.fov=yt<qt?78:62,m.updateProjectionMatrix()};I(),S(),i1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":s?"Building the Paseo":"Building Calle Elena"),await c4();const q=e||n||s?null:Ih().catch(yt=>(console.warn("Miguel banana unavailable",yt),null)),_=e?await(await Kc(async()=>{const{buildEva:yt}=await import("./index-BoPt2eWP.js");return{buildEva:yt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(g):n?await(await Kc(async()=>{const{buildJorge:yt}=await import("./index-g5Ha9hqn.js");return{buildJorge:yt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(g):s?await(await Kc(async()=>{const{buildCoast:yt}=await import("./index-gWMc03-5.js");return{buildCoast:yt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(g):await Od(g,(yt,qt)=>i1(.15+.7*yt,qt),M),P=await q;P&&((S0=_.group.getObjectByName("W1"))==null||S0.add(P)),h.setAirBoxes(_.airs),u.shadowMap.needsUpdate=!0;const G=new Xd({walkable:_.walkable,groundY:_.groundY});function E(yt=!1){var t0;const qt=!e&&!n&&!s&&(b>0?G.x>-103||G.z<-15:G.x>-95||G.z<-25),Bt=qt?b===2?G.z>22&&G.x>-48?2:1:G.z>28&&G.x>-42?2:1:0,m0=w?3:0,Nt=!e&&!n&&!s&&!qt&&G.x>-195-m0&&G.x<-143+m0&&G.z>1-m0&&G.z<37+m0;if(Bt!==b||Nt!==w){w=Nt;const L0=b>0;b=Bt,L0!==Bt>0&&Te.uSkyWarm.value!==y()?S():(Vi(l,x.dir,Gn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(t0=_.sections)!=null&&t0.update(G.x,G.z,yt)&&(u.shadowMap.needsUpdate=!0)}const L=new Kd(_.emitters);L.setEnabled(a.value.sound);const R=e??n??s??t5(t.cam)??a4(t.cam),W=(yt,qt=!0)=>{G.teleport(yt.x,yt.z,yt.yaw,yt.pitch,yt.y),E(!0);const Bt=yt.time??"golden";qt&&(h.viewEV=yt.ev??0);const m0=yt.sunEl??NaN,Nt=yt.sunAz??NaN;qt&&(f=yt.warm??0);const t0=qt?y():Te.uSkyWarm.value,L0=!(Object.is(Wn.el,m0)&&Object.is(Wn.az,Nt))||t0!==Te.uSkyWarm.value;if(Te.uSkyWarm.value=t0,qt&&(d=yt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*d,Wn.el=m0,Wn.az=Nt),qt&&(!t.time&&a.value.time!==Bt||L0)){t.time||(a.value.time=Bt),S();const Me=document.getElementById("s-time");Me&&(Me.value=Bt)}if(h.glareWorld=null,h.glareAmt=0,qt&&yt.glare){G.apply(m,0,0),m.updateMatrixWorld();const _t=new lt(yt.glare[0]*2-1,yt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();h.glareWorld=m.position.clone().addScaledVector(_t,11),h.glareAmt=yt.glare[2]}const ce=eo("compare");ce.src="photos-ref/"+yt.photo+".jpg"};W(R??c,!!R),G.apply(m,0,0),i1(.92,"Compiling shaders"),await u.compileAsync(g,m),i1(1,"Ready"),eo("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",C=!!R&&(!t.hud||t.autostart)&&!t.hud;const Q=new Set,et={move:new lo,run:!1,crouch:!1,lookDX:0,lookDY:0};let rt=!1,Z=!1;const ct={id:-1,x:0,y:0,cx:0,cy:0},mt={id:-1,x:0,y:0};let Wt=!1,$t=0,Ft=0;const Qt=.0022,f0=eo("hud"),i0=eo("panel"),H0=eo("title"),v0=yt=>{const qt=eo("toast");qt.textContent=yt,qt.classList.add("show"),clearTimeout(v0.h),v0.h=window.setTimeout(()=>qt.classList.remove("show"),1800)},ee=yt=>{j=yt,H0.hidden=yt!=="title",f0.hidden=yt==="title"||!t.hud,i0.hidden=yt!=="pause",yt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ee(j);const de=()=>{j==="play"&&a.value.sound&&L.start()};window.addEventListener("click",de),window.addEventListener("pointerdown",de),window.addEventListener("touchend",de,{passive:!0});const Et=()=>{if(!(a1||!t.hud))try{const yt=o.requestPointerLock();yt&&typeof yt.catch=="function"&&yt.catch(()=>{})}catch{}};eo("explore").addEventListener("click",()=>{C=!1,ee("play"),Et()});const Vt=()=>ee("pause");eo("title-gear").addEventListener("click",Vt),eo("btn-pause").addEventListener("click",Vt),eo("panel-close").addEventListener("click",()=>ee(H0.hidden||j!=="title"?"play":"title")),eo("btn-resume").addEventListener("click",()=>{ee("play"),Et()}),eo("btn-restart").addEventListener("click",()=>{W(c),ee("play"),Et(),v0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":s?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!a1&&ee("pause")}),o.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&Et()}),window.addEventListener("keydown",yt=>{var qt,Bt;yt.repeat||de(),Q.add(yt.code),yt.code==="Escape"&&(j==="pause"?(ee("play"),Et()):j==="play"&&ee("pause")),j==="play"&&(yt.code==="KeyF"&&!yt.shiftKey&&(a.set("flashlight",!a.value.flashlight),v0(a.value.flashlight?"Torch on":"Torch off")),yt.code==="KeyF"&&yt.shiftKey&&((Bt=(qt=document.documentElement).requestFullscreen)==null||Bt.call(qt)),yt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),v0(a.value.bounce?"Bounced light on":"Bounced light off")),yt.code==="KeyC"&&(rt=!rt),yt.code==="KeyP"&&it())}),window.addEventListener("keyup",yt=>Q.delete(yt.code)),window.addEventListener("blur",()=>Q.clear()),document.addEventListener("mousemove",yt=>{j==="play"&&(document.pointerLockElement===o?(et.lookDX+=yt.movementX*Qt,et.lookDY+=yt.movementY*Qt):Wt&&(et.lookDX+=(yt.clientX-$t)*Qt*1.4,et.lookDY+=(yt.clientY-Ft)*Qt*1.4,$t=yt.clientX,Ft=yt.clientY))}),o.addEventListener("mousedown",yt=>{Wt=!0,$t=yt.clientX,Ft=yt.clientY}),window.addEventListener("mouseup",()=>Wt=!1);const q0=eo("stick"),G0=q0.querySelector("i");q0.addEventListener("touchstart",yt=>{const qt=yt.changedTouches[0],Bt=q0.getBoundingClientRect();ct.id=qt.identifier,ct.cx=Bt.left+Bt.width/2,ct.cy=Bt.top+Bt.height/2,ct.x=(qt.clientX-ct.cx)/(Bt.width/2),ct.y=(qt.clientY-ct.cy)/(Bt.height/2),yt.preventDefault()},{passive:!1});const Ut=yt=>{for(const qt of Array.from(yt.changedTouches))if(qt.identifier===ct.id){const Bt=q0.getBoundingClientRect();let m0=(qt.clientX-ct.cx)/(Bt.width/2),Nt=(qt.clientY-ct.cy)/(Bt.height/2);const t0=Math.hypot(m0,Nt);t0>1&&(m0/=t0,Nt/=t0),ct.x=m0,ct.y=Nt,G0.style.transform="translate("+m0*34+"px,"+Nt*34+"px)"}else qt.identifier===mt.id&&(et.lookDX+=(qt.clientX-mt.x)*.0048,et.lookDY+=(qt.clientY-mt.y)*.0048,mt.x=qt.clientX,mt.y=qt.clientY);yt.preventDefault()},y0=yt=>{for(const qt of Array.from(yt.changedTouches))qt.identifier===ct.id&&(ct.id=-1,ct.x=ct.y=0,G0.style.transform=""),qt.identifier===mt.id&&(mt.id=-1)};o.addEventListener("touchstart",yt=>{if(j!=="play")return;const qt=yt.changedTouches[0];mt.id<0&&(mt.id=qt.identifier,mt.x=qt.clientX,mt.y=qt.clientY),yt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Ut,{passive:!1}),window.addEventListener("touchend",y0),window.addEventListener("touchcancel",y0),eo("btn-crouch").addEventListener("click",()=>rt=!rt),eo("btn-run").addEventListener("click",()=>{Z=!Z,eo("btn-run").classList.toggle("on",Z)}),eo("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Y0=[["exposure",yt=>(yt>=0?"+":"")+yt.toFixed(1)+" EV"],["bodycam",yt=>Math.round(yt*100)+"%"],["motion",yt=>Math.round(yt*100)+"%"],["sharpness",yt=>Math.round(yt*100)+"%"]];for(const[yt,qt]of Y0){const Bt=eo("s-"+yt),m0=eo("o-"+yt);Bt.value=String(a.value[yt]),m0.textContent=qt(Number(Bt.value)),Bt.addEventListener("input",()=>{a.set(yt,Number(Bt.value)),m0.textContent=qt(Number(Bt.value))})}const b0=eo("s-quality"),E0=()=>b0.querySelectorAll("button").forEach(yt=>yt.classList.toggle("on",yt.dataset.q===a.value.quality));E0(),b0.querySelectorAll("button").forEach(yt=>yt.addEventListener("click",()=>{const qt=yt.dataset.q;a.set("quality",qt),h.setQuality(Gn[qt]),I(),S(),E0(),v0(Gn[qt].label)}));const d0=eo("s-time");d0.value=a.value.time,d0.addEventListener("change",()=>{a.set("time",d0.value),S()});const a0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[yt,qt]of a0){const Bt=eo(yt);Bt.checked=!!a.value[qt],Bt.addEventListener("change",()=>a.set(qt,Bt.checked))}a.on((yt,qt)=>{for(const[Bt,m0]of a0)m0===qt&&(eo(Bt).checked=!!yt[m0]);qt==="sound"&&(L.setEnabled(yt.sound),yt.sound&&L.start())});const Ot=eo("photo-views");for(const yt of[...Dr,...Hr,...dc,...fc,...lc]){const qt=document.createElement("button");qt.innerHTML="<b>"+yt.id+"</b>"+yt.label,qt.title=yt.note+" ("+yt.photo+")",qt.addEventListener("click",()=>{if(lc.includes(yt)!==!!e||dc.includes(yt)!==!!s||fc.includes(yt)!==!!n){const Bt=new URL(location.href);Bt.searchParams.set("cam",yt.id),location.assign(Bt);return}W(yt),ee("play"),Et()}),Ot.appendChild(qt)}const Zt=eo("t-compare");Zt.addEventListener("change",()=>eo("compare").hidden=!Zt.checked);const it=()=>{h.render(g,m,{time:performance.now()/1e3,dt:1/60});const yt=o.toDataURL("image/jpeg",.92),qt=document.createElement("a"),Bt=new Date,m0=Nt=>String(Nt).padStart(2,"0");qt.download="villacana-"+Bt.getFullYear()+"-"+m0(Bt.getMonth()+1)+"-"+m0(Bt.getDate())+"T"+m0(Bt.getHours())+"-"+m0(Bt.getMinutes())+"-"+m0(Bt.getSeconds())+".jpg",qt.href=yt,qt.click(),v0("Still saved")};eo("btn-save").addEventListener("click",it),window.addEventListener("resize",I);let wt=performance.now(),St=0,At=0,Dt=0,It=0,Ct="",s0=0;const h0={camera:m,pipeline:h,scene:g,store:a,world:_,player:G,frames:0,fps:0,openPanel:Vt,goHero:W,updateSections:E};window.__pilot=h0;const B0=yt=>{const qt=Math.min(.1,(yt-wt)/1e3);wt=yt;const Bt=yt/1e3;Te.uTime.value=Bt;const m0=a.value;if(Te.uBounce.value+=((m0.bounce?1:0)-Te.uBounce.value)*Math.min(1,qt*6),r.intensity=m0.flashlight?14:0,j==="play"&&!C){const Nt=t0=>Q.has(t0)?1:0;et.move.set(Nt("KeyD")-Nt("KeyA")+ct.x,Nt("KeyW")+Nt("ArrowUp")-Nt("KeyS")-Nt("ArrowDown")-ct.y),et.lookDX+=(Nt("ArrowRight")-Nt("ArrowLeft"))*qt*1.8,et.run=Q.has("ShiftLeft")||Q.has("ShiftRight")||Z||Math.hypot(ct.x,ct.y)>.95,et.crouch=rt,G.update(qt,et,m0.motion)}else j==="title"&&(et.lookDX=Math.sin(Bt*.15)*6e-4,et.lookDY=0,et.move.set(0,0),G.update(qt,et,m0.motion));if(et.lookDX=0,et.lookDY=0,G.apply(m,C?0:m0.motion,Bt),E(),p.follow(m),L.update(m.position.x,m.position.y,m.position.z,G.yaw,_.coverAt(G.x,G.z),Bt),j==="play"&&t.hud){const Nt=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":s?"Paseo · provisional":r4(G.x,G.z);Nt!==Ct&&(Ct=Nt,s0=Bt,eo("place").textContent=Nt),eo("place").style.opacity=Bt-s0<3.5?"1":"0"}_.motes.group.visible=m0.shafts,_.motes.bind(l,h.height/(2*Math.tan(m.fov*Math.PI/360))),h.render(g,m,{time:Bt,dt:qt}),St++,It++,Dt+=qt,Dt>1&&(At=It/Dt,It=0,Dt=0),h0.frames=St,h0.fps=Math.round(At),requestAnimationFrame(B0)};G.onStep=yt=>L.step(_.surfaceAt(G.x,G.z),yt,et.crouch),requestAnimationFrame(B0)}i4().catch(t=>Yr(String(t&&t.message?t.message:t)));export{Ie as M,Pl as a,Ud as b,Qd as c,t4 as d,j2 as e,Dd as f,qd as g,fo as h,Ms as i,m4 as l,Kt as m,Bc as p,l0 as r,O0 as t,Je as x};
