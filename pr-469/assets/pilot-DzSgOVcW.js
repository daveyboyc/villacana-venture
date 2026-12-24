const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BnRqLsHx.js","./asset-r0oZAWzA.js","./RoundedBoxGeometry-BqKS22ci.js","./middle_pool-DND80pQC.js","./materials-DzRTmVqs.js","./materials-UxG7qVTZ.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BwCd6Fel.js","./index-ClvEbe06.js","./jorge-lane-IbyMsULx.js","./pool-levels-Do6nyDiB.js","./index-B3URXgwP.js","./smooth-path-C1wkR2yf.js","./paseo-details-Bro48vMz.js","./catalog-Bga2cU80.js"])))=>i.map(i=>d[i]);
var Yc=Object.defineProperty;var Oc=(t,o,e)=>o in t?Yc(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Wt=(t,o,e)=>Oc(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Zr,a as se,c as co,w as Bn,d as Kr,s as Xc,e as Ss,g as wn,l as Zc,f as As,m as ln,h as Fo,i as ar,n as Xe,j as Ye,k as _n,G as Kc,o as ko,q as Le,r as Q1,t as Vn,u as Ua,v as rr,x as Ts,y as Jc,z as Sa,A as Ie,B as E1,C as Qo,D as cr,E as Qc,_ as ta}from"./middle_pool-DND80pQC.js";import{V as ro,C as u0,b as J,D as ti,R as Ha,H as N1,B as Go,F as we,O as ei,S as $a,M as V0,c as Ya,W as Jr,L as Xn,d as Te,e as Ue,U as ka,f as oi,g as si,N as ni,h as ai,P as ri,i as ci,j as ii,k as Q0,I as Do,l as li,m as hi,n as fi,o as di,p as t1,q as Qr,r as tc,s as ui,t as pi,u as Io,G as po,v as B1,w as ir,a as mi,x as Oa,y as e1,Q as ks,z as gs,A as vi,E as gi,J as wi,K as Xa,T as go,X as Rs,Y as ec,Z as xi,_ as z1,$ as Lo,a0 as Oo,a1 as bi,a2 as yi,a3 as Zn,a4 as Ns,a5 as oc,a6 as Mi,a7 as lr,a8 as zi,a9 as Si,aa as ki,ab as Pi,ac as Ai,ad as Ei}from"./asset-r0oZAWzA.js";import{c as eo,d as es,a as oo,b as V1,e as xn,p as Ti,f as ea,g as xs,l as hr,h as S1}from"./junction_lawns-BwCd6Fel.js";function Bo(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Ve(t,o,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const a=e[s][0],u=e[s][1],p=e[r][0],f=e[r][1];u>o!=f>o&&t<(p-a)*(o-u)/(f-u)+a&&(n=!n)}return n}function sc(t,o,e,n,s,r){const a=s-e,u=r-n,p=a*a+u*u;let f=p>0?((t-e)*a+(o-n)*u)/p:0;return f=Math.max(0,Math.min(1,f)),Math.hypot(t-(e+f*a),o-(n+f*u))}function bs(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,sc(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function Za(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const r of t)o=Math.min(o,r[0]),e=Math.min(e,r[1]),n=Math.max(n,r[0]),s=Math.max(s,r[1]);return[o,e,n,s]}function Xs(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function te(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function m0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function Z(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Oe=(t,o,e)=>Math.max(o,Math.min(e,t)),mt=(t,o,e)=>t+(o-t)*e,oa=(t,o,e)=>{const n=Oe((e-t)/(o-t),0,1);return n*n*(3-2*n)},fo={axis:Zr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ae={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:se.end,stoneFrom:se.across[0]}},fr={along:8*ae.ramp.pitch-ae.gate,across:2*ae.ramp.pitch-(ae.ramp.crossPhase+1.5*ae.ramp.pitch)},Ht=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:dr,apron:sa,lane:na}=fo,nc=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${dr.along.map(Ht)}));
  vec2 d = p - vec2(${dr.origin.map(Ht)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ht(fo.crossing)};
  pitch = apron ? ${Ht(sa.pitch)} : ${Ht(na.pitch)};
  edge = (apron ? ${Ht(sa.edge)} : ${Ht(na.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ht(fo.slot)} : ${Ht(fo.crossing)}),
              w.y + (apron ? ${Ht(sa.crossPhase)} : ${Ht(na.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ht(fo.slot)}) < ${Ht(fo.slotHalfBand)}
      || abs(w.x-${Ht(fo.crossing)}) < ${Ht(fo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ur,ramp:Ii,porch:pr}=ae,Di=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ht(ur.phase)},0.);
  vec2 landing = (p + vec2(${Ht(fr.along)},${Ht(fr.across)}))
                  * (${Ht(ur.pitch)}/${Ht(Ii.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ht(pr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ht(pr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ci=`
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
`,Bs=te(fo.axis.origin,fo.axis.along),Mo=(t,o)=>m0(Bs,t,o),be=(t,o)=>Z(Bs,t,o),ac=30,qi=te(eo.foot,[eo.toward[0]-eo.foot[0],eo.toward[1]-eo.foot[1]]),Ka=t=>Z(qi,ac,-t),U1=Mo(...Ka(0))[0],bn=[[2,.85],[6.4,.95],[fo.slot,.57],[fo.crossing,.57],[U1,.6]];function hn(t){for(let o=1;o<bn.length;o++){const[e,n]=bn[o-1],[s,r]=bn[o];if(t<=s)return n+(r-n)*Math.max(0,(t-e)/(s-e))}return .6}function _i(t,o){const[e,n]=Mo(t,o);return e>=2&&e<U1&&Math.abs(n)<1.15?hn(e):void 0}function Gi(t,o){const[e,n]=Mo(t,o);return e>=2.2&&e<U1+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Pa(t,o){const[e,n]=Mo(t,o);return e<25.6&&Math.abs(n)<2.3}function Ri(t,o){const[e,n]=Mo(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function Wi(t,o){const[e,n]=Mo(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Wo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const ys={x:-170.47,z:63.99,turn:-45,soil:.6},rc=-.54,xo=t=>t+rc,Qe={x0:-125,x1:36,z0:-86,z1:103},Li={x0:-124,x1:34,z0:-84,z1:102},[T1,Un]=co.wall.points,cc=Math.hypot(Un[0]-T1[0],Un[1]-T1[1]),ns=te(Un,[Un[0]-T1[0],Un[1]-T1[1]]);function Fe(t,o){return Z(ns,t,-o)}function Ja(t,o){const[e,n]=m0(ns,t,o);return[e,-n]}const aa=Bn.frame.origin,mr=Bn.frame.toward,Es=te(aa,[mr[0]-aa[0],mr[1]-aa[1]]);function as(t,o){return Z(Es,t,o)}function ji(t,o){return m0(Es,t,o)}const H1=t=>{const o=Kr.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},$1=Kr.mainParkingRing,Qa=H1("picasso"),I1=H1("picasso-beach-lane"),$s=H1("picasso-access"),tr=H1("bolivia"),Hn=I1[0],D1=I1[I1.length-1],fn=Math.hypot(D1[0]-Hn[0],D1[1]-Hn[1]),dn=te(Hn,[D1[0]-Hn[0],D1[1]-Hn[1]]);function n1(t,o){return Z(dn,t,-o)}function ic(t,o){const[e,n]=m0(dn,t,o);return[e,-n]}const Y1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],ss=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],C1=co.island.centre,lc=co.island.radius,vr=Math.atan2(-Es.cz,-Es.cx),gr=Math.atan2(-ns.az,-ns.ax),[ra,wr]=co.centreRow.points,Aa=te(ra,[wr[0]-ra[0],wr[1]-ra[1]]),Fi=Math.atan2(Aa.az,Aa.ax),[ca,xr]=co.southRow.points,Ni=te(ca,[xr[0]-ca[0],xr[1]-ca[1]]),hc=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=as(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:vr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=as(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:vr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[7,17,29,41,53,63].map((t,o)=>{const e=o%2===0,[n,s]=Z(Aa,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:Fi+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:gr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:gr,length:3.9,width:1.72,height:1.46,seed:.78}],Kn=es.centreRowPalms.items.map(t=>t.at),Bi=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],Vi=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],Ui=oo.parterre.corners,Ea=Ss.mouth.bollard;function rt(t,o){let e=Xc(t,o)+rc;const[n,s]=Mo(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const r=Oe((128-n)/5,0,1);e=e+(-.27-e)*r*Oe((4-Math.abs(s))/1.5,0,1)}return e}function Hi(t,o){const[e,n]=Mo(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Qe.x0&&t<=Qe.x1&&o>=Qe.z0&&o<=Qe.z1&&(Ve(t,o,$1)||Ve(t,o,Y1)||Ve(t,o,ss)||bs(t,o,$s)<=5.5||bs(t,o,Qa)<=7.5||bs(t,o,I1)<=6.5||bs(t,o,tr)<=6))}function $i(t,o){if(!Hi(t,o))return;let e=rt(t,o);const[n,s]=Ja(t,o);if(n>=-.8&&n<=27){const u=n>=2&&n<=10.2?-2.4:0,p=n>=14?2.6:1.65;s>=u&&s<=p&&(e+=.12*Oe((27-n)/2.2,0,1))}const[r,a]=ic(t,o);if(r>=0&&r<=fn&&a>=-2.95&&a<=-1.65&&(e+=.12),Ve(t,o,ss)){const[,u]=m0(Ni,t,o);u>=1.95&&(e+=.28*Oe((u-1.95)/1.35,0,1))}return e}function Yi(t,o,e=.28){for(const n of hc){const s=t-n.x,r=o-n.z,a=Math.cos(n.angle),u=Math.sin(n.angle),p=s*a+r*u,f=-s*u+r*a;if(Math.abs(p)<n.length*.5+e&&Math.abs(f)<n.width*.5+e)return!0}return!1}function Oi(t,o){if(t<Qe.x0||t>Qe.x1||o<Qe.z0||o>Qe.z1)return!1;let e=!1;const[n,s]=Mo(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&bs(t,o,$s)<=.85&&(e=!0),!e&&(Ve(t,o,$1)||Ve(t,o,Y1))&&(e=!0),!e&&Ve(t,o,ss)&&(e=!0),!e&&(bs(t,o,tr)<=2.3||bs(t,o,Qa)<=2.75)&&(e=!0);const[r,a]=ic(t,o);if(!e&&r>=-1.5&&r<=fn+1.2&&a>=-2.7&&a<=1.45&&(e=!0),!e)return!1;const[u,p]=Ja(t,o);if(u>=-cc-.25&&u<=.35&&Math.abs(p)<.45)return!1;const[f,d]=ji(t,o);if(!(f>=74.7&&f<=78.3)&&f>=.5&&f<=105.5&&Math.abs(d-3.2)<.42||Math.hypot(t-C1[0],o-C1[1])<lc+.35)return!1;for(const[h,c]of Kn)if(Math.hypot(t-h,o-c)<.85)return!1;return!(Ve(t,o,Bi)||Ve(t,o,Vi)||Ve(t,o,Ui)||Yi(t,o)||Math.hypot(t-Ea[0],o-Ea[1])<.48)}const $n=93.6,Gn=$n-V1.end,ee=-.27,Rn=-V1.across[0],Ws=V1.risers.map(t=>$n-t),un=71.7,yn=123;function rn(t,o){return o<Rn?ee*Ws.filter(e=>t>e).length/Ws.length:ee*Oe((t-Gn)/V1.end,0,1)}function Xi(t,o){const[e,n]=Mo(t,o);return e>=un&&e<=yn&&Math.abs(n)<=.95?rn(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?ee:$i(t,o)}function Zi(t,o){const[e,n]=Mo(t,o);return e>=64&&e<=yn+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||Oi(t,o)}function ia(t,o){const[e,n]=be(t,o);return{x:e,z:n}}const Ki=[[26,-.45,1.5],[29.7,-.45,1.5]],ps=te(wn.center,wn.forward),rs=(t,o)=>Z(ps,t,o),fc=(t,o)=>m0(ps,t,o),{beds:Ji,openings:Qi,doorway:la,paving:Ta}=Zc,Ia=[...Ta.sections,...Ki],Mn=Ia.slice(1).flatMap(([t,o,e],n)=>{const[s,r,a]=Ia[n];return s<t?[{a:s,b:t,l:r,r:o,t:a,s:e}]:[]});function br(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=fc(t,o),s=.23;if(e<-7.6||e>Ia.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<wn.opening/2-s;const r=Mn.find(u=>e<=u.b),a=(e-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+s&&n<r.t+(r.s-r.t)*a-s}const dc=Qi.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],r=te(o,[n,s]);return{...t,frame:r,mid:Math.hypot(n,s)*t.at}}),je=te([...ae.origin],[...ae.along]),_e=ae.end,Wn=[0,10,18,20.78,22.212226,23.61,29.5,_e],vo=t=>-.88552083*Math.max(0,(t-29.5)/(_e-29.5)),Ko=(t,o=0)=>Z(je,t,o+vo(t)),ha=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ae.gate-ae.ramp.end)/13.2];function ue(t){const o=Math.max(1,Wn.findIndex(e=>e>=t));return ha[o-1]+(ha[o]-ha[o-1])*(t-Wn[o-1])/(Wn[o]-Wn[o-1])}function O1(t,o){const[e,n]=m0(je,t,o);return[e,n-vo(e)]}function t2(t,o){const[e,n]=O1(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=_e&&Math.abs(n)<=1)return ue(e)}function e2(t,o){const[e,n]=O1(t,o);if(!(e<-.5||e>_e||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>_e-.45?.61:.77)}const o2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,r])=>Z(je,s,r)));function s2(t,o){const[e,n]=m0(je,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const n2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[r,a]=Ko(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:r,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),a2=[{s:11.45,c:-2.34,y:2.29,nx:-je.ax,nz:-je.az},{s:26.68,c:1.04,y:2.03,nx:-je.cx,nz:-je.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[r,a]=Z(je,t,o);return{x:r,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Ln={x0:-186,x1:-117,z0:10,z1:126},r2={x0:-250,x1:-100,z0:-20,z1:140},c2=36.4552,i2=-5.05,[l2,h2]=rs(-1.45,0),[f2,d2]=rs(12,.14),Da=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...n2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ia(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ia(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ia(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:l2,z:h2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:f2,z:d2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function u2(t){if(!t)return null;const o=t.toUpperCase();return Da.find(e=>e.id===o)??null}const ws={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},a1={grain:.019,halo:.032,fringe:0,distort:.103},yr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function p2(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const r=t.get(s);return r?Number(r):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in ws?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Tn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function r1(){const t=new ti(new Uint16Array(4),1,1,1);return t.format=Ha,t.type=N1,t.needsUpdate=!0,t}const G0={uTime:{value:0},uSunDir:{value:new J(0,1,0)},uSunColor:{value:new u0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new u0(.8,.6,.4)},uSkyZenith:{value:new u0(.1,.2,.4)},uSkyMid:{value:new u0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new u0(1,.5,.2)},uSkyGround:{value:new u0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:r1()},uProbeB:{value:r1()},uProbeC:{value:r1()},uProbeD:{value:r1()},uProbeOrigin:{value:new J(0,0,0)},uProbeSize:{value:new J(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ro(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ro(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ro(0,0,-100,1))},uGroundBounce:{value:new u0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ro(0,0,0,0))},uSkyWarm:{value:0}},er=new Go;er.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3));er.setAttribute("uv",new we([0,0,2,0,0,2],2));const m2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",o1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,v2=new ei(-1,1,1,-1,0,1),uc=new $a,or=new V0(er,void 0);or.frustumCulled=!1;uc.add(or);function Vo(t,o,e={}){return new Ya({vertexShader:m2,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Uo(t,o,e){or.material=o,t.setRenderTarget(e),t.render(uc,v2)}function Jo(t,o,e={}){return new Jr(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:N1,format:Ha,minFilter:Xn,magFilter:Xn,depthBuffer:!1,generateMipmaps:!1,...e})}const g2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${o1}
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
}`,w2=`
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
}`;class x2{constructor(o,e){Wt(this,"rt");Wt(this,"tmp");Wt(this,"gtao");Wt(this,"blur");Wt(this,"frame",0);this.rt=Jo(o,e,{type:ka}),this.tmp=Jo(o,e,{type:ka}),this.gtao=Vo(g2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ue},uProj:{value:new Ue},uRes:{value:new Te(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Vo(w2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Te(1/o,1/e)},uProjInv:{value:new Ue}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=s,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,Uo(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Uo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const b2=`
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
}`,y2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class M2{constructor(o,e){Wt(this,"down",[]);Wt(this,"up",[]);Wt(this,"downMat");Wt(this,"upMat");Wt(this,"levels",5);this.downMat=Vo(b2,{tSrc:{value:null},uTexel:{value:new Te},uClamp:{value:40}}),this.upMat=Vo(y2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Te},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Jo(o/s,e/s)),this.up.push(Jo(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let r=e,a=n,u=s;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/u),Uo(o,this.downMat,this.down[m]),r=this.down[m].texture,a=this.down[m].width,u=this.down[m].height;let p=this.down[this.levels-1].texture,f=this.down[this.levels-1].width,d=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/f,1/d),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Uo(o,this.upMat,this.up[m]),p=this.up[m].texture,f=this.up[m].width,d=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const z2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${o1}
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
}`,S2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${o1}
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
}`,k2=`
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
}`;class P2{constructor(o,e){Wt(this,"merged");Wt(this,"ldr");Wt(this,"fxaa");Wt(this,"merge");Wt(this,"comp");this.merged=Jo(o,e,{generateMipmaps:!0,minFilter:oi}),this.ldr=Jo(o,e,{type:ka}),this.fxaa=Vo(k2,{tSrc:{value:null},uRes:{value:new Te(o,e)}}),this.merge=Vo(z2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Te(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ro(0,0,0,0)},uGRes:{value:new Te(o,e)}}),this.comp=Vo(S2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Te(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:a1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:a1.halo},uFringe:{value:a1.fringe},uDistort:{value:a1.distort},uAutoExp:{value:1},uSunUV:{value:new J},uSunCol:{value:new u0},uFlare:{value:1},uGlare:{value:new J},uWarm:G0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,r,a,u,p,f){const d=this.merge.uniforms;d.tDepth.value=u??null,p&&(d.uNear.value=p.near,d.uFar.value=p.far),f&&d.uShaftRes.value.copy(f),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=r,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=r?1:0,d.uSSR.value=a?1:0,Uo(o,this.merge,this.merged)}finish(o,e,n,s,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=r.gbuf,a.uCourt.value=r.court,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Uo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Uo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const A2=`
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
}`;class E2{constructor(){Wt(this,"a",Jo(1,1));Wt(this,"b",Jo(1,1));Wt(this,"mat");Wt(this,"first",1);this.mat=Vo(A2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Te(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,r,a){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=a,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(n,s),this.first=0,Uo(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Pe={segments:24,rectangles:8,mats:4,air:4};function zn(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Js(t){return{value:Array.from({length:t},()=>new ro(0,0,0,0))}}function c1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function T2(t){const o=c1(t,"section"),e=new Map;let n=0,s=0,r=0;for(const x of o.values()){e.set(x.id,c1(x.lanes,x.id+" lane")),c1(x.rectangles,x.id+" rectangle"),c1(x.mats,x.id+" mat");for(const g of x.lanes){if(g.pts.length<2)throw Error(`Empty lane ${x.id}/${g.id}`);n+=g.pts.length-1}s+=x.rectangles.length,r+=x.mats.length}zn("lane segments",n,Pe.segments),zn("rectangles",s,Pe.rectangles),zn("mats",r,Pe.mats);const a=Js(Pe.segments),u=Js(Pe.segments),p=Js(Pe.rectangles),f=Js(Pe.rectangles),d=Js(Pe.rectangles),m=Js(Pe.mats),h={value:new ro(0,0,0,0)};let c=0,l=0,i=0;for(const x of o.values()){const g=e.get(x.id);for(const w of[...g.keys()].sort()){const y=g.get(w);let M=0;for(let S=1;S<y.pts.length;S++){const[z,b]=y.pts[S-1],[k,T]=y.pts[S],D=Math.hypot(k-z,T-b);if(!(D>0&&Number.isFinite(D)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${w}/${S-1}`);a.value[c].set(z,b,k,T),u.value[c++].set(y.hw,y.front,M,y.kind),M+=D}}for(const w of x.rectangles)p.value[l].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),f.value[l].set(w.a0,w.a1,w.c0,w.c1),d.value[l++].set(w.kind,w.y,0,0);for(const w of x.mats)m.value[i].set(w.x,w.z,w.along,w.angle),h.value.setComponent(i++,w.across)}function v(x,g,w){var M,S;const y=(S=(M=e.get(x))==null?void 0:M.get(g))==null?void 0:S.pts;if(!(y!=null&&y[w])||!y[w+1])throw Error(`Missing paving axis ${x}/${g}/${w}`);return{value:new ro(...y[w],...y[w+1])}}return{segment:v,uniforms:{uLaneA:a,uLaneB:u,uRectA:p,uRectB:f,uRectC:d,uMatA:m,uMatAcross:h}}}const I2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Pe.air}]; uniform vec4 uAirB[${Pe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${o1}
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
  for (int i = 0; i < ${Pe.air}; i++) {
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
  for (int i = 0; i < ${Pe.air}; i++) {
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
}`;class D2{constructor(o,e,n,s){Wt(this,"rt");Wt(this,"mat");Wt(this,"frame",0);Wt(this,"invVP",new Ue);zn("shaft air boxes",s.length,Pe.air),this.rt=Jo(o,e);const r=Array.from({length:Pe.air},()=>new ro),a=Array.from({length:Pe.air},()=>new ro);s.forEach((u,p)=>{r[p].set(u.cx,u.cz,u.halfLen,u.halfWidth),a[p].set(u.ax,u.az,u.density,u.height)}),this.mat=Vo(I2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ue},uCam:{value:new J},uSunDir:{value:new J},uSunColor:{value:new u0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,r,a){const u=s.shadow.map;if(!u)return!1;const p=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),p.tDepth.value=n,p.tShadow.value=u.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(e.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=e.near,p.uFar.value=e.far,p.uGain.value=a,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Uo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const C2=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${o1}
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
}`;class q2{constructor(o,e,n){Wt(this,"rt");Wt(this,"mat");Wt(this,"frame",0);this.rt=Jo(o,e),this.mat=Vo(C2,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ue},uProjInv:{value:new Ue},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=r,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Uo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const _2=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class G2{constructor(o,e){Wt(this,"renderer");Wt(this,"sceneRT");Wt(this,"width",2);Wt(this,"height",2);Wt(this,"preset",ws.balanced);Wt(this,"caps");Wt(this,"ao",null);Wt(this,"shafts",null);Wt(this,"ssr",null);Wt(this,"bloom");Wt(this,"exposure",new E2);Wt(this,"comp");Wt(this,"debugMat",Vo(_2,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Wt(this,"airs",[]);Wt(this,"sun",null);Wt(this,"sunColor",new u0(1,1,1));Wt(this,"shaftGain",1);Wt(this,"flare",1);Wt(this,"glareWorld",null);Wt(this,"glareAmt",0);Wt(this,"glareV",new J);Wt(this,"hazeDensity",.03);Wt(this,"hazeScale",1.1);Wt(this,"preRender",[]);Wt(this,"debug",null);Wt(this,"fixedExposure",null);Wt(this,"viewEV",0);Wt(this,"sunUV",new J);Wt(this,"sunTmp",new J);Wt(this,"camera",null);Wt(this,"shaftResV",new Te(1,1));this.settings=e;const n=new si({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=ni,n.outputColorSpace=ai,n.shadowMap.enabled=!0,n.shadowMap.type=ri,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=G0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let r=o*n,a=e*n;const u=this.preset.maxPixels,p=Math.min(1,Math.sqrt(u/(r*a)))*s;r=Math.max(2,Math.round(r*p)),a=Math.max(2,Math.round(a*p)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var f,d,m,h;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(f=this.sceneRT)==null||f.dispose();const r=new ci(o,e);r.type=ii,this.sceneRT=new Jr(o,e,{type:N1,format:Ha,count:2,samples:s,minFilter:Xn,magFilter:Xn,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((d=this.ao)==null||d.dispose(),this.ao=null,n.gtao!=="off"){const[c,l]=a(n.gtao==="half"?.5:1);this.ao=new x2(c,l)}(m=this.shafts)==null||m.dispose();const[u,p]=a(n.rayScale);if(this.shafts=new D2(u,p,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[c,l]=a(n.ssr==="half"?.5:1);this.ssr=new q2(c,l,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new M2(o,e),this.comp?this.comp.resize(o,e):this.comp=new P2(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,r=this.settings();for(const h of this.preRender)h(s,o,e);this.camera=e,G0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let f=null;this.ao&&r.ao&&(this.ao.render(s,e,a,p),f=this.ao.rt.texture);let d=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let m=null;this.ssr&&r.reflections&&(this.ssr.render(s,e,u,a,p),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,u,p,f,d,m,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),s.setRenderTarget(null)}finishFrom(o,e,n){var u;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const p=this.debugMat.uniforms;let f=o;p.uMode.value=0,this.debug==="ao"&&this.ao?(f=this.ao.rt.texture,p.uMode.value=0):this.debug==="shafts"&&this.shafts?(f=this.shafts.rt.texture,p.uMode.value=2,p.uScale.value=1):this.debug==="g"?(f=this.sceneRT.textures[1],p.uMode.value=2,p.uScale.value=1):this.debug==="depth"?(f=this.sceneRT.depthTexture,p.uMode.value=1):this.debug==="ssr"&&this.ssr?(f=this.ssr.rt.texture,p.uMode.value=2):this.debug==="bloom"?(f=this.bloom.output,p.uMode.value=2,p.uScale.value=1):this.debug==="hdr"&&(f=this.sceneRT.textures[0],p.uMode.value=2,p.uScale.value=.3),p.tSrc.value=f,Uo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const p=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),f=p.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new J(0,0,-1).applyQuaternion(this.camera.quaternion).dot(p)>0&&Math.abs(f.x)<.98&&Math.abs(f.y)<.98&&this.sunUV.set(f.x*.5+.5,f.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const p=this.glareWorld.clone().project(this.camera),f=this.glareWorld.clone().sub(this.camera.position),d=new J(0,0,-1).applyQuaternion(this.camera.quaternion);f.dot(d)>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.95&&this.glareV.set(p.x*.5+.5,p.y*.5+.5,this.glareAmt)}const r=(u=this.camera)==null?void 0:u.position,a=r&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Q0.smoothstep(Math.hypot(r.x+151.8,r.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:a,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(n,e,r,u),p=this.ao.rt.texture);let f=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,r,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let d=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,r,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,u,p,f,d,r,e,this.shaftRes()),this.comp.merged.texture}}const Zo=Math.PI/180;function R2(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*Zo,u=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Zo,p=(23.439-4e-7*s)*Zo,f=Math.asin(Math.sin(p)*Math.sin(u)),d=Math.atan2(Math.cos(p)*Math.sin(u),Math.cos(u)),h=((280.46061837+360.98564736629*s)%360+e)*Zo-d,c=o*Zo,l=Math.sin(c)*Math.sin(f)+Math.cos(c)*Math.cos(f)*Math.cos(h),i=Math.asin(l),v=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(c)-Math.tan(f)*Math.cos(c))+Math.PI;return{elevation:i/Zo,azimuth:(v/Zo%360+360)%360}}function W2(t){const o=t.elevation*Zo,e=t.azimuth*Zo;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function L2(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Zo)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const j2={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},pn={el:NaN,az:NaN},Ms={el:NaN,az:NaN};function Mr(t){const o=j2[t],e=R2(new Date(o.when),c2,i2);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Ms.el)&&Number.isFinite(Ms.az)&&(e.elevation=Ms.el,e.azimuth=Ms.az),Number.isFinite(pn.el)&&(e.elevation=pn.el),Number.isFinite(pn.az)&&(e.azimuth=pn.az);const n=W2(e),s=new J(n[0],n[1],n[2]).normalize(),r=L2(t==="golden"?Math.min(e.elevation,G0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new u0(r[0],r[1],r[2]);return G0.uSunDir.value.copy(s),G0.uSunColor.value.copy(a),G0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),G0.uSkyHorizon.value.setRGB(...o.horizon),G0.uSkyMid.value.setRGB(...o.mid),G0.uSkyZenith.value.setRGB(...o.zenith),G0.uSkyGlow.value.setRGB(...o.glow),G0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const F2=`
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
}`,N2=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,zr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${F2}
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
}`;function Sr(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?zr:zr.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ya({vertexShader:N2,fragmentShader:n,defines:e,uniforms:{uSunDir:G0.uSunDir,uSunColor:G0.uSunColor,uSkyHorizon:G0.uSkyHorizon,uSkyMid:G0.uSkyMid,uSkyGain:t?G0.uSkyGain:{value:1},uExpTex:G0.uExpTex,uSkyZenith:G0.uSkyZenith,uSkyGlow:G0.uSkyGlow,uSkyGround:G0.uSkyGround,uSkyWarm:G0.uSkyWarm,uDisc:{value:60}},side:di,depthWrite:!1,depthTest:!1,toneMapped:!1})}class B2{constructor(o){Wt(this,"dome");Wt(this,"cubeRT");Wt(this,"cubeCam");Wt(this,"capScene",new $a);Wt(this,"pmrem");Wt(this,"envRT",null);this.renderer=o;const e=new Do(1,3);this.dome=new V0(e,Sr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new V0(e,Sr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new li(128,{type:N1,generateMipmaps:!1}),this.cubeCam=new hi(.1,10,this.cubeRT),this.pmrem=new fi(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class j0{constructor(){Wt(this,"pos",[]);Wt(this,"nor",[]);Wt(this,"uv",[]);Wt(this,"idx",[]);Wt(this,"seeds",[]);Wt(this,"seed",0);Wt(this,"extra",{});Wt(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const p=this.extraSize[u],f=r&&r[u]?r[u]:new Array(p).fill(0);for(let d=0;d<p;d++)this.extra[u].push(f[d])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,r=0,a=0,u){const p=kn(o,e,s),f=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),d=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),m=this.vertex(o,p,r,a,u),h=this.vertex(e,p,r+f,a,u),c=this.vertex(n,p,r+f,a+d,u),l=this.vertex(s,p,r,a+d,u);this.tri(m,h,c),this.tri(m,c,l)}quadUV(o,e,n,s,r,a,u,p){const f=kn(o,e,s),d=this.vertex(o,f,r[0],r[1]),m=this.vertex(e,f,a[0],a[1]),h=this.vertex(n,f,u[0],u[1]),c=this.vertex(s,f,p[0],p[1]);this.tri(d,m,h),this.tri(d,h,c)}box(o,e,n,s,r,a){this.quad([o,e,a],[s,e,a],[s,r,a],[o,r,a],o,e),this.quad([s,e,n],[o,e,n],[o,r,n],[s,r,n],-s,e),this.quad([s,e,a],[s,e,n],[s,r,n],[s,r,a],a,e),this.quad([o,e,n],[o,e,a],[o,r,a],[o,r,n],-n,e),this.quad([o,r,a],[s,r,a],[s,r,n],[o,r,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,r,a,u,p){const f=-s,d=n,m=r/2,h=a/2,c=(w,y)=>[o+n*w+f*y,e+s*w+d*y],l=c(-m,-h),i=c(m,-h),v=c(m,h),x=c(-m,h),g=(w,y)=>this.quad([w[0],u,w[1]],[y[0],u,y[1]],[y[0],p,y[1]],[w[0],p,w[1]],0,u);g(i,l),g(v,i),g(x,v),g(l,x),this.quad([l[0],p,l[1]],[x[0],p,x[1]],[v[0],p,v[1]],[i[0],p,i[1]],0,0)}horizontal(o,e,n=!0,s,r=[]){const a=[...o];for(const h of r)a.push(...h);const u=o.map(h=>new Te(h[0],h[1])),p=r.map(h=>h.map(c=>new Te(c[0],c[1]))),f=t1.triangulateShape(u,p),d=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const h of a){const c=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],d,c[0],c[1])}for(const h of f){const c=a[h[0]],l=a[h[1]],i=a[h[2]];(l[0]-c[0])*(i[1]-c[1])-(l[1]-c[1])*(i[0]-c[0])<0===n?this.tri(m+h[0],m+h[1],m+h[2]):this.tri(m+h[0],m+h[2],m+h[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Go;o.setAttribute("position",new we(this.pos,3)),o.setAttribute("normal",new we(this.nor,3)),o.setAttribute("uv",new we(this.uv,2)),o.setAttribute("aSeed",new we(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new we(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Qr(this.idx,1):new tc(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function kn(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],r=o[2]-t[2],a=e[0]-t[0],u=e[1]-t[1],p=e[2]-t[2];let f=s*p-r*u,d=r*a-n*p,m=n*u-s*a;const h=Math.hypot(f,d,m)||1;return f/=h,d/=h,m/=h,[f,d,m]}const V2=`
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
`,U2=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,H2=`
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
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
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
    vec2 footPos = vec2(${eo.foot.join(",")});
    vec2 climb = normalize(vec2(${eo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${eo.foot.join(",")});
      vec2 up = normalize(vec2(${eo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${As.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${As.axis.along.join(",")}));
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
  float lawn = smoothstep(2.8,7.,station)*(1.-smoothstep(9.8,11.2,station))
    *(1.-smoothstep(1.8,3.7,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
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
`;function b0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new ui({...o,clearcoat:1}):new pi(o);return e.shadowSide=Io,e.onBeforeCompile=n=>{if(n.uniforms.uTime=G0.uTime,n.uniforms.uWind=G0.uWind,n.uniforms.uSunDir=G0.uSunDir,n.uniforms.uSunColor=G0.uSunColor,n.uniforms.uBounce=G0.uBounce,n.uniforms.uProbeOn=G0.uProbeOn,n.uniforms.uProbeA=G0.uProbeA,n.uniforms.uProbeB=G0.uProbeB,n.uniforms.uProbeC=G0.uProbeC,n.uniforms.uProbeD=G0.uProbeD,n.uniforms.uProbeOrigin=G0.uProbeOrigin,n.uniforms.uProbeSize=G0.uProbeSize,n.uniforms.uPcss=G0.uPcss,n.uniforms.uFlash=G0.uFlash,n.uniforms.uCoverA=G0.uCoverA,n.uniforms.uCoverB=G0.uCoverB,n.uniforms.uGroundBounce=G0.uGroundBounce,n.uniforms.uSkyWarm=G0.uSkyWarm,t.uniforms)for(const f of Object.keys(t.uniforms))n.uniforms[f]=t.uniforms[f];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${U2}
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
          }`));let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${V2}
${t.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const a=t.key==="stucco"||t.key==="stuccoWarm"?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+H2;s=s.replace("#include <lights_fragment_maps>",a?`#define ${a}
`+p:p),s=s.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),s=s.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},e.customProgramCacheKey=()=>t.key,e}function Jt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Cs(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function A(t,o,e){return o+(e-o)*t()}function P0(t,o,e){const[n,s]=be(t,o);return new J(n,e,s)}const ze=t=>[t.x,t.y,t.z];function bt(t,o,e,n,s=n,r=6){const a=e.clone().sub(o).normalize(),u=a.clone().cross(Math.abs(a.y)>.9?new J(1,0,0):new J(0,1,0)).normalize(),p=a.clone().cross(u),f=d=>u.clone().multiplyScalar(Math.cos(d*2*Math.PI/r)).addScaledVector(p,Math.sin(d*2*Math.PI/r));for(let d=0;d<r;d++){const m=f(d),h=f(d+1);if(r>=6&&n>=.01)for(const[c,l,i]of[[o,n,-1],[e,s,1]]){const v=ze(a.clone().multiplyScalar(i)),x=t.vertex(ze(c),v,0,0),g=w=>t.vertex(ze(c.clone().addScaledVector(w,l)),v,w.dot(u)*l,w.dot(p)*l);t.tri(x,g(i>0?m:h),g(i>0?h:m))}t.quad(ze(o.clone().addScaledVector(m,n)),ze(o.clone().addScaledVector(h,n)),ze(e.clone().addScaledVector(h,s)),ze(e.clone().addScaledVector(m,s)))}}const hs=(t,o,e)=>new J(o*Math.cos(t),e,o*Math.sin(t));function X1(t,o,e,n){function s(p,f,d){e(p,f,.005,.0015,3);const m=t()*.5;for(let h=0;h<11;h++){const c=h*2.4+f.x*.9,l=h%2===0||o>=.75,i=.06+t()*.085,v=.023+t()*.025,x=.035+t()*.086,g=.045+t()*.075,w=m+.18*t();l&&n(p.clone().lerp(f,h/10),c,i,v,x,g,w)}if(d&&t()<.34)for(let h=0;h<6;h++)n(f,h*1.047,.044,.03,.055+t()*.029,.025,d)}function r(p,f,d,m,h=0){for(let c=0;c<8;c++){const l=c*2.4+f,i=p.clone().add(hs(l,m*.58,d*(.34+t()*.31)));e(p,i,.017,.006,5);for(let v=0;v<5;v++){const x=l+v*.91-1.82,g=i.clone().add(hs(x,m*(.34+t()*.45),d*(.08+t()*.35)));s(i,g,h)}}}function a(p,f,d,m){e(p,f,.026,.017),e(f,d,.018,.009);for(let h=0;h<8;h++){const c=d.clone().lerp(f,t()**2),l=c.clone().add(hs(2.4*h,.19+t()*.24,t()*.45-.12));e(c,l,.009,.004,4);for(let i=0;i<4;i++)s(l,l.clone().add(hs(i*1.57,.12+t()*.15,t()*.43-.22)),m)}}function u(p,f,d){e(p,f,.133,.085,9);for(const m of d)e(f,m,.078,.051,9);for(let m=0;m<13;m++){const h=d[m%d.length],c=h.clone().add(hs(m*2.4,.23+t()*.23,.04+t()*.2)),l=c.clone().add(hs(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(h,c,.042,.03),e(c,l,.03,.013);for(let i=0;i<12;i++){const v=l.clone().add(hs(i*2.4,.52,t()*.83-.31));e(l,v,.014,.004,4);for(let x=0;x<6;x++)s(v,v.clone().add(hs(x,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:u}}const kr=new J(0,1,0),i1=(t,o,e)=>new J(o*Math.cos(t),e,o*Math.sin(t));function $2(t,o){const e=new po;e.name="W1-planting";let n=Jt(3090);const s=new j0,r=new j0,a=new j0;function u(v,x,g,w,y,M,S,z=2){const b=i1(x+Math.PI/2,1,0),k=i1(x,g,y);s.seed=S;const T=b.clone().multiplyScalar(8e-4);let D=[v.clone().sub(T),v,v.clone().add(T)];for(let I=1;I<=z;I++){const E=I/z,P=v.clone().addScaledVector(k,E).addScaledVector(kr,-M*E*E),C=w*(.035+.965*Math.sin(E*Math.PI)**.64),G=P.clone().addScaledVector(kr,-.24*C),L=[G.clone().addScaledVector(b,-C),P,G.clone().addScaledVector(b,C)];for(let q=0;q<2;q++)s.quadUV(ze(D[q]),ze(L[q]),ze(L[q+1]),ze(D[q+1]),[q/2,(I-1)/z],[q/2,E],[(q+1)/2,E],[(q+1)/2,(I-1)/z]);D=L}}const{climber:p,shrub:f,tree:d}=X1(()=>n(),o,(v,x,g,w,y)=>{if(bt(r,v,x,Math.max(g,.007),Math.max(w,.0035),y),y===5&&v.y<.69)for(let M=1;M<=6;M++)u(v.clone().lerp(x,M/7),M*2.4+x.z,.118,.052,.095,.064,.29)},(v,x,g,w,y,M,S)=>{const z=S>.7?.93:v.y>1.55?1.57:1.17;u(v,x,g*z,w*z,y,M*z,S)});for(let v=11.82;v<25.6;v+=.245+n()*.1)f(P0(v,-1.31,.678),v,.59+.19*n(),.22);n=Jt(4094428816);for(const[v,x,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const w=P0(v,-1.76,.67);for(let y=-2;y<=2;y++){const M=w.clone().lerp(P0(v+y*.38,-1.68,.69+x),.62),S=P0(v+y*.43,-1.73+n()*.14,.67+x+n()*.37);p(w,M,S,g)}}n=Jt(3092);for(let v=-3;v<=3;v++)p(P0(28.25,-1.76,.68),P0(28.25+v*.18,-1.8,1.46),P0(28.25+v*.41,-1.69,1.87+.17*n()),.91);n=Jt(3685289768);for(const v of[19.13,23.93,24.33]){const x=P0(v,-1.4,1.43+n()*.35);bt(r,P0(v+.09,-1.39,.67),x,.038,.023);for(let g=0;g<23;g++)u(x,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=Jt(687629809);const m=P0(7.5,-2.03,2.36);bt(a,P0(7.26,-1.85,1.37),m,.165,.121,9);for(let v=0;v<17;v++){const x=v*2.4,g=m.clone().add(i1(x,.48,.71-v*.056));bt(r,m,g,.026,.015);for(let w=-8;w<=8;w++)u(g,x+w*.123,.69-.003*w*w,.047,.75-v*.044,.25+n()*.31,.33+n()*.29,4)}n=Jt(2770714907);for(let v=6.57;v<8.82;v+=.31)f(P0(v,-1.3,1.38),v,.19,.24,.81);n=Jt(724199201);const h=P0(11.84,-1.65,1.31);bt(a,P0(11.82,-1.54,.684),h,.14,.109,9);for(let v=0;v<19;v++){const x=v*2.4,g=.63+.15*n(),w=.95-.032*v;let y=h;for(let M=1;M<=20;M++){const S=M/20,z=h.clone().add(i1(x,g*S,w*S-.38*S*S));if(bt(r,y,z,.009,.007,3),M>=3)for(const b of[-1,1])u(z,x+b*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);y=z}}n=Jt(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])f(P0(v,-1.53,.68),v,(v<14?1.51:.91)+.39*n(),.35,v<13?.81:.91);n=Jt(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])f(P0(v,-1.43,.68),v,1.39+n()*.38,.29);n=Jt(1925033327);const c=P0(13.43,2.26,2.57);d(P0(13.75,2.33,0),c,[P0(13.04,2.37,3.15),P0(13.79,2.13,2.96),P0(13.39,1.76,3.34)]);const l=b0({key:"W1-garden",translucency:!0,surface:`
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
}`});l.side=Io;const i=new V0(s.build(),l);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,e.add(i);for(const[v,x,g]of[["W1-bark",r,t.bark],["W1-palmBark",a,t.palmBark]]){const w=new V0(x.build(),g);w.name=v,w.castShadow=w.receiveShadow=!0,e.add(w)}return e.userData.dispose=()=>{e.removeFromParent();for(const v of e.children)v instanceof V0&&v.geometry.dispose();l.dispose()},e}const q1=te(be(0,0),[22.77,45.73]),Vs=(t,o=0)=>Z(q1,t,-o);function ms(t,o){const[e,n]=m0(q1,t,o);return[e,-n]}const vs=t=>.85-.04*Oe((t-2)/42,0,1),ls=[1.35,2.8],Pn=ls[0]-.38,_1=t=>{const o=Oe((1.56-t)/.56,0,1);return ls[0]-(ls[0]-Pn)*o*o},pc=(t,o)=>ue(t)-.39*Oe((o-1)/4.3,0,1);function Y2(t,o){const[e,n]=ms(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,r]=O1(t,o);if(s>=_1(r)&&s<=ls[1]&&r>=1&&r<=5.3)return pc(s,r);if(s<=0&&Math.abs(r)<=1)return vs(e)}if(n<=1.85||Mo(t,o)[0]<=2&&e<2)return vs(e)}}function O2(t,o){const[e,n]=ms(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,u]=Mo(t,o);return a<2.35&&Math.abs(u)<.77}if(e<44)return!1;const[s,r]=O1(t,o);return s<=.05&&Math.abs(r)<.76||s>_1(r)+.2&&s<ls[1]-.2&&r>.65&&r<5.05}const os=.5,qs=Fo.steps.end+.65;function X2(t,o){const e=[],n=([P,C],G)=>[P,G,C],s=(P,C,G)=>n(Z(t,P,C),G),r=(P,C,G)=>n(Z(o,P,C),G),a=Fo.steps.width/2,u=Fo.steps.risers[0],p=Fo.steps.end,f=ln.planter.ring,d=n(f[5],0),m=n(f[4],0),h=n(f[3],0),c=s(u,-a,0),l=s(p,-a,os),i=s(qs,-a,os),v=s(qs,a,os),x=r(se.end,se.across[1],os),g=r(se.end,1.05,os),w=[-139.4,os,99.8],y=[-141.1,0,99.8],M=s(qs+1.6,-a,0),S=(P,C,G,L)=>e.push([P,C,G],[P,G,L]);S(c,l,w,d),e.push([d,w,m],[m,w,h]),e.push([h,w,g]),S(l,i,y,w),e.push([i,M,y],[y,g,w]);const z=n(Ko(_e,-1),ue(_e)),b=34.18,k=n(Ko(b,-1),ue(b)),T=n(Ko(b,-1.45),0);e.push([y,z,g],[y,T,z],[z,T,k]),S(h,g,x,r(.62,se.across[1],0));const D=s(p,a,os),I=s(qs,1.6,0);S(l,D,v,i),S(i,v,s(qs+1.6,a,0),M),S(D,v,I,s(u,a,0)),e.push([v,I,s(qs+1.6,a,0)]);const E=e.map(([P,C,G])=>{const L=C[0]-P[0],q=C[2]-P[2],W=G[0]-P[0],F=G[2]-P[2],j=L*F-q*W,N=C[1]-P[1],Y=G[1]-P[1],Q=(q*Y-N*F)/j,ot=(N*W-L*Y)/j,at=Math.hypot(Q,1,ot),Ct=[Q/at,1/at,ot/at];return{a:P,b:C,c:G,dx:L,dz:q,ex:W,ez:F,det:j,normal:Ct}});return{height(P,C){if(!(P<-146||P>-135||C<87||C>102))for(const{a:G,b:L,c:q,dx:W,dz:F,ex:j,ez:N,det:Y}of E){const Q=((P-G[0])*N-(C-G[2])*j)/Y,ot=((C-G[2])*W-(P-G[0])*F)/Y;if(Q>=-1e-8&&ot>=-1e-8&&Q+ot<=1+1e-8)return(1-Q-ot)*G[1]+Q*L[1]+ot*q[1]}},draw(P){for(const{a:C,b:G,c:L,det:q,normal:W}of E){const F=j=>P.vertex(j,W,j[0],j[2]);P.tri(F(C),F(q<0?G:L),F(q<0?L:G))}}}}const k1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Z2=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],K2=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],J2=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],mc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Q2=Z2;function Pr(t){const[o,e,n,s]=Za(t);return(r,a,u=0)=>{if(r<o-u||r>n+u||a<e-u||a>s+u)return!1;if(Ve(r,a,t))return!0;if(u>0){for(let p=0,f=t.length-1;p<t.length;f=p++)if(sc(r,a,...t[f],...t[p])<u)return!0}return!1}}function vc(t){const o=t.water,e=t1.area(o.map(([s,r])=>new Te(s,r)));if(!Number.isFinite(e)||!e||o.some(([s,r],a)=>{const[u,p]=o[(a+1)%o.length],[f,d]=o[(a+2)%o.length];return u===s&&p===r||f===s&&d===r}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Pr(n),apron:Pr(t.deck)}}const Z1=vc({id:"north",centre:[-176.66,20.09],water:Q2,deck:K2,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),K1=vc({id:"middle",centre:[-128.57,91.95],water:J2,deck:mc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),tl=Z1.wet,el=K1.wet;function Ca(t,o){return Z1.apron(t,o)||K1.apron(t,o)}function gc(t){function o(n,s){t.beginPath();for(const[r,a]of n)t.lineTo(r,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function ol(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=gc(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");t.restore()}let fa;const wc=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function xc(){if(fa)return fa;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=gc(o);for(const[a,u,p,f]of[[0,-189,8,Z1],[1024,-141,80,K1]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-u*e,-p*e),o.lineJoin="round",!a){const d=ar.surfaces.find(m=>m.id==="north-pool-lawn");n(d.outline,"#004000");for(const m of ar.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const h of m.lines??[]){o.beginPath();for(const[c,l]of h)o.lineTo(c,l);s(m.width,"#400000")}}}ol(o,f),o.restore()}const r=new B1(t);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Xn,fa=r,r}const[da,Ar]=Xe.gateway.points,jn=te(Xe.lane.from,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Yn=te(da,[Ar[0]-da[0],Ar[1]-da[1]]),bc=-m0(Yn,jn.ox,jn.oz)[1]/(Yn.cx*jn.ax+Yn.cz*jn.az),We=te(Z(jn,bc,0),[Yn.cx,Yn.cz]),L0=te(eo.foot,[eo.toward[0]-eo.foot[0],eo.toward[1]-eo.foot[1]]),X0=.6,to=eo.end,ao=eo.risers,{foot:ua,toward:Er}=Fo.steps,s1=te(ua,[Er[0]-ua[0],Er[1]-ua[1]]),Re=te(As.axis.origin,As.axis.along),sr={id:"elena-south",name:"Calle Elena (south)",pts:[As.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},bo=te(se.foot,[se.toward[0]-se.foot[0],se.toward[1]-se.foot[1]]),yc=X2(s1,bo),nr=15.8,Sn=[-154.45,99.4],G1=Z(bo,nr,0),ye=te(Sn,[G1[0]-Sn[0],G1[1]-Sn[1]]),uo=Math.hypot(G1[0]-Sn[0],G1[1]-Sn[1]),Mc={id:"eva-west",name:"Calle Eva",pts:[sr.pts[3],se.foot,Z(bo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},zc={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Sn],hw:.85,front:2.3,walk:[0,99],kind:2},Eo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xe.lane.from,Xe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},sr,zc,Mc],s0=te(Ye.frame.origin,Ye.frame.along),ho=Ye.frame.length,k0=Ye.frame.halfWidth,o0=Ye.level.rise,cs=o0+2.65,jo=.087,Jn=.94,Zs=.94,An=Ye.doors.map(t=>{const o=Math.max(t.along,Ye.level.rampLength+Zs+.26+t.width/2),e=t.width/2+.26+Zs/2;return{...t,along:o,bays:[o-e,o+e]}});function qa(t,o,e=0){return Math.abs(o)<=k0+Jn-e&&An.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<Zs/2-e))}const l1=_n.points.map(([t,o])=>m0(s0,t,o)),Me={a0:ho,a1:(l1[0][0]+l1[1][0])/2,hw:Math.abs(l1[0][1]-l1[1][1])/2},sl={a0:-1.6},Be={a0:Me.a1,a1:Me.a1+5,hw:1.7,path:.95},De=te([-170.75,68.45],[.3,.954]),Ao=1.15,no=7.4,de=1.45,Co=X0+2.85,_a=[-176.66,20.09],Ga=[-128.57,91.95],nl=-.16,U0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},so=[{id:"walk-apron",f:s0,a0:sl.a0,a1:.02,c0:-k0,c1:k0,kind:1,y:0},{id:"walkway",f:s0,a0:0,a1:ho,c0:-k0,c1:k0,kind:2,y:o0},{id:"walk-court",f:s0,a0:Me.a0,a1:Me.a1,c0:-Me.hw,c1:Me.hw,kind:2,y:o0},{id:"miguel",f:De,a0:0,a1:no,c0:-de,c1:de,kind:2,y:X0},{id:"junction",f:te([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:s0,a0:Be.a0,a1:Be.a1-.5,c0:-.95,c1:Be.path,kind:1,y:o0},{id:"miguel-return",f:ye,a0:-.25,a1:uo,c0:-1.27,c1:1.27,kind:2,y:X0}];function al(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=Ye.level;return o>e[0]?Math.min(1,t/n)*o0:o0*s.filter(r=>t>=r).length/s.length}function rl(t,o){return t<0?0:t>=se.end?.5+(X0-.5)*Math.min(1,(t-se.end)/(nr-se.end)):o>=se.across[0]&&o<=se.across[1]?.5*se.risers.filter(e=>t>=e).length/se.risers.length:.5*t/se.end}function Sc(t,o){const e=Xi(t,o);if(e!==void 0)return e;const n=_i(t,o);if(n!==void 0)return n;const s=t2(t,o);if(s!==void 0)return s;const r=Y2(t,o);if(r!==void 0)return r;const[a,u]=m0(s0,t,o);if(a>=0&&a<=ho&&Math.abs(u)<=k0)return al(a,u);if(qa(a,u))return o0+jo;if(a>ho&&a<=Me.a1&&Math.abs(u)<=Me.hw||a>Me.a1&&a<=Be.a1+.3&&Math.abs(u)<=Be.hw+.3)return o0;const[p,f]=m0(s1,t,o);if(p>=0&&p<=Fo.steps.end&&Math.abs(f)<=Fo.steps.width/2)return os*Fo.steps.risers.filter(w=>p>=w).length/Fo.steps.count;const d=yc.height(t,o);if(d!==void 0)return d;const[m,h]=m0(L0,t,o);if(m>0&&Math.abs(h)<2.2)return m>=to?X0:h>=eo.across[0]?X0*ao.filter(w=>m>=w).length/ao.length:X0*m/to;const[c,l]=m0(bo,t,o);if(c>=0&&c<nr+1.1&&Math.abs(l)<1.1)return rl(c,l);const[i,v]=m0(ye,t,o);if(i>-.5&&i<=uo&&Math.abs(v)<1.4)return X0;const[x,g]=m0(De,t,o);return x>-1&&x<no+1&&Math.abs(g)<2||Ps(zc,t,o).d<2?X0:0}function Ps(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<t.pts.length;r++){const a=t.pts[r],u=t.pts[r+1],p=u[0]-a[0],f=u[1]-a[1],d=Math.hypot(p,f);let m=((o-a[0])*p+(e-a[1])*f)/(d*d);m=Math.max(0,Math.min(1,m));const h=a[0]+p*m,c=a[1]+f*m,l=Math.hypot(o-h,e-c);l<n.d&&(n={d:l,s:s+m*d,side:Math.sign(p*(e-a[1])-f*(o-a[0]))}),s+=d}return n}function lo(t,o,e,n=0){const[s,r]=m0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&r>=t.c0-n&&r<=t.c1+n}function ve(t,o,e,n,s){return[Z(t,o,n),Z(t,e,n),Z(t,e,s),Z(t,o,s)]}function cl(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],r=t.pts[n+1],a=r[0]-s[0],u=r[1]-s[1],p=Math.hypot(a,u),f=a/p,d=u/p,m=-d*o,h=f*o,c=.02;if(e.push([[s[0]-f*c+m,s[1]-d*c+h],[r[0]+f*c+m,r[1]+d*c+h],[r[0]+f*c-m,r[1]+d*c-h],[s[0]-f*c-m,s[1]-d*c-h]]),n>0){const l=[];for(let i=0;i<16;i++){const v=i/16*Math.PI*2;l.push([s[0]+Math.cos(v)*o,s[1]+Math.sin(v)*o])}e.push(l)}}return e}function Ze(t,o,e,n){const s=o.map(([r,a,u])=>[r,n??a-e,u]);if(s.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const a=(r+1)%4;t.quad(s[r],s[a],o[a],o[r])}}function En(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const h=o[m-1],c=o[m];for(let l=0;l<4;l++){const i=(l+1)%4;t.quad(h[l],h[i],c[i],c[l])}}const[n,s,r,a]=o[0];t.quad(a,r,s,n);const[u,p,f,d]=o[e];t.quad(u,p,f,d)}function Qn(t,o){En(t,o.map(({left:e,right:n,base:s,top:r})=>{if(!(r>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],r,e[1]],[n[0],r,n[1]],[n[0],s,n[1]]]}))}function Ra(t,o,e,n,s,r=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...r].map((m,h)=>{const c=m[0],l=m.at(-1);l&&c[0]===l[0]&&c[1]===l[1]&&(m=m.slice(0,-1));const i=Bo(m);if(!i)throw Error("Empty wall contour");return i>0==(h===0)?m:[...m].reverse()}),u=([m,h],c)=>{const[l,i]=Z(o,m,c);return[l,h,i]},p=a.map(m=>m.map(([h,c])=>new Te(h,c))),f=t1.triangulateShape(p[0],p.slice(1)),d=a.flat();for(const m of[-1,1]){const h=t.vertexCount,c=[o.cx*m,0,o.cz*m];for(const l of d)t.vertex(u(l,m<0?e:n),c,...l);for(const[l,i,v]of f)m>0?t.tri(h+l,h+i,h+v):t.tri(h+l,h+v,h+i)}for(const m of a)m.forEach((h,c)=>{const l=m[(c+1)%m.length];t.quad(u(h,e),u(l,e),u(l,n),u(h,n))})}const il=()=>b0({key:"eva-mat",surface:`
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
}`}),ll=()=>b0({key:"eva-cover",surface:`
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
}`});function kc(t,o,e){const n=Jt(2708),s=t(b0({key:"eva-leaf",params:{side:Io},translucency:!0,surface:`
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
}`})),r=t(o.bark),a=new J(0,1,0),u=b=>b.toArray();function p(b,k,T,D=T*.65){D=Math.max(D,.0035);const I=k.clone().sub(b).normalize(),E=I.clone().cross(Math.abs(I.y)>.96?new J(1,0,0):a).normalize(),P=I.clone().cross(E),C=T>.036?8:3;let G=b.clone().addScaledVector(E,T),L=k.clone().addScaledVector(E,D);for(let q=1;q<=C;q++){const W=Math.PI*2*q/C,F=E.clone().multiplyScalar(Math.cos(W)).addScaledVector(P,Math.sin(W)),j=b.clone().addScaledVector(F,T),N=k.clone().addScaledVector(F,D);r.quad(u(G),u(j),u(N),u(L)),T>.024&&(r.quad(u(b),u(j),u(j),u(G)),r.quad(u(k),u(L),u(L),u(N))),G=j,L=N}}function f(b,k,T,D,I,E=0,P=n,C=1){if(T<.001)return;const G=Math.cos(k),L=Math.sin(k),q=b.clone().add(new J(G*T,D,L*T*C)),W=b.clone().lerp(q,.49);W.y+=T*.21,s.seed=E+P();for(const F of[-1,1]){const j=W.clone().add(new J(L*I*F,-I*.38,-G*I*F*C)),N=b.clone().lerp(q,.81).add(new J(L*I*F*.66,T*.08,-G*I*F*C*.66));s.quadUV(u(b),u(j),u(N),u(q),[.5,0],[.5+F*.5,.48],[.5+F*.33,.81],[.5,1])}}function d(b,k,T,D=0,I=1){const E=n()*6;for(let P=0;P<T;P++){const C=k*(.51+.6*n());f(b,E+P*2.4,C,C*(n()*1.9-.96),C*(D?.43:.24),D,n,I)}}function m(b,k,T,D,I=0){const E=r.idx.length,P=s.idx.length;for(let C=0;C<D*(.55+e*.45);C++){const G=C*2.4,L=T*Math.sqrt(n()),q=b.clone().add(new J(Math.cos(G)*L,k*(.5+n()*.51),Math.sin(G)*L));p(b,q,.009,.003);for(let W=1;W<=3;W++)d(b.clone().lerp(q,W/3),.089+T*.13,6);I&&n()<.23&&d(q,.048,7,I)}b.x>Pn-T-.12&&b.x<ls[1]+T+.12&&b.z>1&&(r.idx.length=E,s.idx.length=P)}for(const[b,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=b;T<k;T+=.14)m(new J(T,ue(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=b+.51;T<k;T+=1.26+n()*.75)m(new J(T,ue(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=b;T<k;T+=.26)m(new J(T,b>32?.66:ue(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(b,k,T,D,I){const E=b.clone().add(new J(Math.cos(k)*T,T*(.31+n()),Math.sin(k)*T));if(b.x<22?(D===3&&(E.y+=.76*T),E.z=Math.max(-1.24,Math.min(E.y<2.98?-.99:.72,E.z))):E.z=Math.max(-3.19,Math.min(-2.28,E.z)),I>.035){const P=b.clone().lerp(E,.43);P.y-=.09*T,P.x+=.11*T*Math.sin(k),p(b,P,I,I*.83),p(P,E,I*.83,I*.64)}else p(b,E,I,I*.64);if(D)for(let P=0;P<3;P++)h(E,k+P*2.1+n(),T*.66,D-1,I*.56);else{const P=b.x<22?.315:.263;for(let C=0;C<4;C++)d(b.clone().lerp(E,.25*(C+1)),P,9)}}const c=new J(31.47,.82,-3.05),l=t(o.pot);for(let b=0;b<20;b++){const k=(T,D,I)=>[c.x+Math.cos(T*Math.PI/10)*D,I,c.z+Math.sin(T*Math.PI/10)*D];l.quad(k(b,.18,.82),k(b,.265,1.24),k(b+1,.265,1.24),k(b+1,.18,.82)),l.quad(k(b,.27,1.19),k(b,.27,1.26),k(b+1,.27,1.26),k(b+1,.27,1.19)),t(o.soil).quad(k(b,0,1.24),k(b+1,.27,1.24),k(b+1,.27,1.24),k(b,.27,1.24))}const i=new J(31.31,2.14,-2.91);p(c,i,.042);for(let b=0;b<8;b++)h(i,b*2.4,.23+.03*b,1,.018);m(new J(31.47,1.21,-3.05),.32,.21,14);const v=new J(17.34,.87,-1.31),x=new J(17.04,2.73,-1.03),g=new J(17.37,1.63,-1.26),w=[[v,.135],[v.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let k=function(T,D){const[I,E]=w[T],P=D*Math.PI/6;return u(I.clone().add(new J(Math.cos(P)*E,0,Math.sin(P)*E)))};for(let T=1;T<w.length;T++)r.quad(k(T-1,b),k(T,b),k(T,b+1),k(T-1,b+1));r.quad(u(x),k(4,b+1),k(4,b+1),k(4,b))}for(const b of[-1,1]){const k=g.clone().lerp(x,b<0?.39:.68),T=k.clone().add(new J(b*.24,.32,.055)),D=T.clone().add(new J(b*.46,.43,.19));p(k,T,.069,.054),p(T,D,.057,.039),h(D,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)h(x,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)h(x,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const k=new J(8.97+n()*.77,.83,-2.98+n()*.5),T=k.clone().add(new J(n()*.48-.24,1.1+n(),n()*.54-.27));p(k,T,.094,.063);for(let D=0;D<9;D++){const I=.5+b*.82+D*Math.PI+.24*n(),E=T.clone().add(new J(Math.cos(I)*n()*.83,.32+n()*.76,Math.sin(I)*n()*.87));p(T,E,.03,.015);const P=.29+n()*.73,C=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const L=Math.cos(I),q=Math.sin(I);for(const W of[-1,1]){let F=E,j=E.clone().add(new J(q*.005*W,0,-L*.005*W));for(let N=1;N<=9;N++){const Y=N/9,Q=G*Math.pow(Math.sin(Math.PI*Y),.56),ot=.24*Math.sin(Y*Math.PI),at=E.clone().add(new J(L*P*Y,C*Y+ot,q*P*Y)),Ct=at.clone().add(new J(q*Q*W,-Q*(.35+.27*Math.sin(Y*11+b)),-L*Q*W)),qt=(N-1)/9;if(N===1||N===9||(D+3*b+N*2+W)%13!==0)s.quadUV(u(F),u(at),u(Ct),u(j),[.5,qt],[.5,Y],[.5+.5*W,Y],[.5+.5*W,qt]);else{const _t=j.clone().lerp(Ct,.8);s.quadUV(u(F),u(at),u(_t),u(j),[.5,qt],[.5,Y],[.5+.5*W,Y],[.5+.5*W,qt])}F=at,j=Ct}}}}const y=Jt(2706);function M(b){let k=b;const T=3+Math.floor(y()*5);for(let D=0;D<T;D++){const I=k.clone().add(new J(y()*.13-.065,-.108,-.027));p(k,I,.008,.006);for(let E=0;E<6;E++){const P=.086+y()*.105;f(I,E*2.4+D,P,P*(y()-.72),P*.32,0,y)}k=I}}function S(b,k,T,D,I=1){const E=(C,G,L,q=0)=>d(C,G,L,q,I),P=b.clone().lerp(k,.68);b.x>33&&P.set(34.25,2.98,-2.12),P.x-=.16,p(b,P,.032),p(P,k,.024);for(let C=0;C<6;C++){const G=.28+.12*C,L=b.clone().lerp(P,G),q=C%2?1:-1,W=L.clone().add(new J((.09+n()*.21)*q,.21+n()*.19,(b.z>0?-.06:.06)*I));for(let F=1;F<=3;F++){const j=L.clone().lerp(W,F/4),N=j.clone().add(new J(q*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*I));p(j,N,.005,.002),E(N,.165,6),D&&C>2&&n()<.42&&E(N,.065,6,D)}p(L,W,.009),E(W,.177,9),E(L,.126,6)}for(const C of[-1,1]){let G=k;for(let L=1;L<=12;L++){const q=k.clone().addScaledVector(T,L*C/12);q.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+b.x)-.095*n(),p(G,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&L%2===0&&M(q);for(let W=0;W<6;W++){const F=q.clone().add(new J(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*I));p(q,F,.004),E(F,.194,8),E(q.clone().lerp(F,.49),.154,5),D&&n()<.71&&E(F,.099,9,D)}G=q}}}for(const[b,k,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new J(b,ue(b),k),new J(b,ue(b)+2.06,k-.04),new J(b===16.63?1.34:b===22?1.02:1.81,0,0),T);S(new J(27.6,.94,.94),new J(27.6,2.78,.935),new J(.78,0,0),1,.165),S(new J(28.87,.86,-1.22),new J(28.68,3.68,-1.19),new J(1.49,0,0),1),S(new J(33.73,.66,-2.05),new J(34.33,3.38,-.89),new J(0,0,1.32),1),S(new J(11.27,.77,-5.43),new J(11.24,2.67,-4.58),new J(0,0,1.68),1),S(new J(24.05,.63,1.69),new J(24.09,2.74,2.16),new J(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const k=new J(b,.68,-2.03);for(let T=0;T<13;T++)f(k,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const k=new J(b,ue(16.3)+.295,-1.13);for(let T=0;T<9;T++)f(k,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const k=new J(b,.65,4.1);p(k,k.clone().addScaledVector(a,2.54),.048);for(let T=0;T<10;T++)m(k.clone().addScaledVector(a,.236*T),.36,T>7?.12:.23,13)}const z=new J(17.86,3.17,3.82);p(new J(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const k=b*2.4,T=Math.cos(k),D=Math.sin(k);let I=z;for(let E=1;E<=17;E++){const P=E/17,C=z.clone().add(new J(T*P*1.43,2.37*P-(1.1+b*.128)*P*P,D*P*1.43));p(I,C,.013*(1-P*.8));for(const G of[-1,1])f(C,k+G*1.24,.38*Math.sin(Math.PI*P)+.04,-.215*P,.032);I=C}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new J(b,ue(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)m(new J(b,ue(b)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const hl=`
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
`,[fl,h1]=Mn,dl=`
  vec2 offsetMP=wp.xz-vec2(${Ht(ps.ox)},${Ht(ps.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ht(ps.ax)},${Ht(ps.az)})),
               dot(offsetMP,vec2(${Ht(ps.cx)},${Ht(ps.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ht(wn.paving.along[0])} && mp.x<${Ht(Mn[0].a)} &&
       mp.y>=${Ht(wn.paving.across[0])} && mp.y<=${Ht(wn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Mn.map(({a:t,b:o,l:e,r:n,t:s,s:r})=>`
    if(mp.x>=${Ht(t)} && mp.x<${Ht(o)}) bounds=mix(vec2(${Ht(e)},${Ht(s)}),vec2(${Ht(n)},${Ht(r)}),(mp.x-${Ht(t)})/${Ht(o-t)});`).join("")}
    bool apron=mp.x>=${Ht(la.along[0])} && mp.x<${Ht(la.along[1])} && mp.y<${Ht(la.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ht(Ta.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ht(h1.a)} && mp.x<${Ht(h1.b)})
        right=mix(${Ht(fl.s)},right,smoothstep(${Ht(h1.a)},${Ht(h1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ht(Ta.columns)}*pitch/(right-bounds.x),mp.x-${Ht(Mn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,ul=new ro(s0.ox,s0.oz,s0.ax,s0.az),Pc=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Tr(t=new u0(1,1,1),o="stucco"){return b0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:ul},uStains:G0.uStains},surface:Pc+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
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
}`})}const Ac=`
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
`;function pl(){const{risers:t,stepAcross:o}=Ye.level;return b0({key:"painted",surface:Pc+Ac+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ht(L0.ax)},${Ht(L0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ht(L0.ox)},${Ht(L0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ht(ao[0])} : (course < 1.5 ? ${Ht(ao[1])} : ${Ht(ao[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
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
  vec2 axis = vec2(${Ht(s0.ax)},${Ht(s0.az)});
  vec2 rel = wp.xz - vec2(${Ht(s0.ox)},${Ht(s0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Ht(t[1]-t[0])};
  float rise = ${Ht(o0/t.length)};
  float indexStep = floor((along - ${Ht(t[0])}) / pitch + .5);
  float lip = along - (${Ht(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ht(t.length)}
      && across > ${Ht(o[0])} && across < ${Ht(o[1])}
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
}`})}const Ec=`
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
`;function ml(t){return b0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:xc()}},surface:Ec+nc+Ci+`
uniform vec4 uLaneA[${Pe.segments}]; uniform vec4 uLaneB[${Pe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Pe.rectangles}]; uniform vec4 uRectB[${Pe.rectangles}]; uniform vec4 uRectC[${Pe.rectangles}];
uniform vec4 uMatA[${Pe.mats}];
${wc}
uniform vec4 uDeck;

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
  for (int i = 0; i < ${Pe.segments}; i++) {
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
  for (int i = 0; i < ${Pe.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ht(s0.ox)},${Ht(s0.oz)})) < 0.01;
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
    kind=eva.x<${Ht(ae.ramp.end)} && eva.y>=${Ht(ae.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ht(ae.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ht(fo.miguelInset)};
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
    float pitch = upperEva ? ${Ht(ae.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ht(fo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ht(fo.aggregate)} : 0.115;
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
  } else if (kind > 4.5) {
    c = brokenStone(p, g_fw, rough, h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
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
  for (int i = 0; i < ${Pe.mats}; i++) {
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
  ${hl}
  ${dl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function vl(t="terracotta"){return b0({key:t,surface:Ec+`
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
}`})}function gl(){return b0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function wl(){return b0({key:"roof",surface:`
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
}`})}function f1(t=new u0(.28,.14,.07),o="timber"){return b0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${Ht(o0+jo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Wa(t,o){return b0({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function xl(){return b0({key:"glass",physical:!0,surface:`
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
}`})}function bl(){const t=b0({key:"awning",surface:`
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
}`});return t.side=Io,t}function pa(t="leaves",o=.55){const e=b0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=Io,e}function R1(t=new u0(.2,.15,.11),o="bark"){return b0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function yl(){return b0({key:"pot",surface:`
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
}`})}function W1(t=null,o=new u0(.78,.78,.74),e="ceramic"){return b0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ml(){return b0({key:"coping",surface:`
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
}`})}function zl(){return b0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Sl(){return b0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function kl(){return b0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Pl({centre:t,depths:o,steps:e}){return b0({key:"water",uniforms:{uBasin:{value:new ro(...t,...o)},uFlight:{value:e?new ro(...e.start,...e.forward):new ro},uBend:{value:new J(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function Al(){return b0({key:"pooltile",physical:!0,surface:`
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
}`})}function Ir(t=6){return b0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function El(){const t=b0({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Io,t}function Qs(t,o){return b0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Tl(){return b0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ht(s0.ox)},${Ht(s0.oz)});
  vec2 axis = vec2(${Ht(s0.ax)},${Ht(s0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ht(An.find(t=>t.side>0).bays[1])}
                          : ${Ht(An.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Ht(k0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ht(o0+jo+.019)}) < .002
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
}`})}function Il(){return b0({key:"soilmound",surface:`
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
}`})}function Dl(t,o,e){const n=t.painted,s=t.ironBlack,r=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),En(o(n),Array.from({length:25},(d,m)=>{const h=-5.22+m*.052,c=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,c,h],[11.36,c,h],[11.36,2.69,h]]}));for(let d=0;d<12;d++){const m=-5.074+d*.079;e(r,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const d of[-5.66,-3.39]){e(n,11.65,11.78,d-.63,d+.63,4,5.92),e(r,11.63,11.66,d-.5,d+.5,4.1,5.72);for(let m=0;m<24;m++)e(r,11.592,11.633,d-.48,d+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,d-.66,d+.66,5.73,5.85)}function a(d,m,h,c,l,i,v){const x=d-h/2,g=d+h/2,w=(S,z,b,k,T,D,I)=>e(S,z,b,m+(i>0?k:-T),m+(i>0?T:-k),c+D,c+I),y=v==="gate";y||w(t.glass,x,g,0,.035,0,l);for(const S of[x-.06,g])w(n,S,S+.06,-.012,y?.11:.122,-.04,l+.065);if(w(n,x-.09,g+.09,0,.11,l,l+.085),w(t.terracotta,x-.08,g+.08,0,.14,-.04,0),v==="grille"){for(let S=x;S<=g;S+=.106)w(s,S,S+.016,.118,.134,0,l);for(const S of[0,.19,l*.53,l-.18,l-.025])w(s,x,g,.104,.126,S,S+.024);for(const S of[x,g-.032])w(s,S,S+.032,.035,.14,0,l);w(r,d-.024,d+.024,.034,.06,0,l);return}const M=Math.ceil(h/.088);for(let S=0;S<M;S++){const z=x+S*h/M;w(S%5===1?t.timberBench:r,z,z+h/M-.003,.034,.063,.01,l)}for(const S of[x,d-.024,g-.048])w(r,S,S+.048,.06,.081,0,l);if(y){for(const S of[.01,l-.13])w(r,x,g,.064,.085,S,S+.112);w(t.brass,g-.14,g-.084,.064,.108,.89,1.04),w(t.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let S=.07;S<l-.06;S+=.06)w(r,x+.04,g-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[d,m,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(d,m,h,1.58,1.55,1,"grille");for(const[d,m,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(d,m,h,4.19,1.56,1,"shutter");for(const[d,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(d,m,1.38,4.05,1.63,-1,"shutter");for(const[d,m,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,d,m,h-.22,h+.108,6.18,6.36),e(n,d,m,h-.16,h+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const d of[11.87,12.91])e(r,d,d+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const d of[29.55,31.97]){const m=d<31;e(n,m?d-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?d:32,m?29.68:d+.17,-1.86,-1.67,1.15,3.2),e(n,d-.03,d+.2,-1.9,-1.64,1.57,1.606)}En(o(n),Array.from({length:43},(d,m)=>{const h=Math.cos(Math.PI*(1-m/42)),c=30.845+1.155*h,l=3.12-.63*(1-Math.sqrt(1-h*h));return[[c,l,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,l,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const d of[27.19,27.94])e(n,d,d+.06,.875,1.035,.42,.998);for(const[d,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,d,m,.947,1.08,.41,.91),e(n,d,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const d of[31.86,32.056])for(const m of[-1.44,-1.226])e(s,d,d+.02,m,m+.02,2.58,2.89);const u=Wa(new u0(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";const p=ll();p.name="cast-lid";const f=o(p);for(let d=0;d<48;d++){let m=function(l,i){const v=29.99+Math.cos(l)*.192;return[v,ue(v)+i,-.63+Math.sin(l)*.192]};const h=d*Math.PI/24,c=(d+1)*Math.PI/24;for(const l of[1,-1]){const i=l>0?.004:-.01,v=[0,l,0],x=f.vertex([29.99,ue(29.99)+i,-.63],v,0,0),g=w=>f.vertex(m(w,i),v,.192*Math.cos(w),.192*Math.sin(w));f.tri(x,g(l>0?c:h),g(l>0?h:c))}f.quad(m(h,-.01),m(h,.004),m(c,.004),m(c,-.01))}for(const[d,m,h]of[[0,9.79,-1.06],[0,Pn,1.06],[ls[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=d;c<m;c+=.54){const l=Math.min(m,c+.54);e(n,c,l,h-.06,h+.06,.21,ue(c)+.114),e(n,c,l,h-.049,h+.049,ue(c)+.112,ue(c)+.124)}for(const d of[.45,26.08]){const m=ue(d);for(let h=0;h<57;h++)e(u,d-.055,d+.055,-1+h*.035,-.982+h*.035,m-.004,m+.007);for(const h of[d-.066,d+.055])e(u,h,h+.011,-1,1,m-.008,m+.008)}for(const[d,m,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=ue(d)+(d<4?.075:.007);e(u,d-h/2,d+h/2,m-h*.42,m+h*.42,c-.03,c),e(u,d-h*.46,d+h*.46,m-h*.38,m+h*.38,c,c+.004);for(let l=-5;l<=5;l++){const i=d+l*h*.075;e(u,i-.004,i+.004,m-h*.34,m+h*.34,c+.004,c+.006)}}for(const[d,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=ue(d),c=d===1.8?2.83:.61;if(e(t.ironGreen,d-.065,d+.065,m-.065,m+.065,h,h+c),e(t.lanternPane,d-.11,d+.11,m-.11,m+.11,h+c-.16,h+c+.042),e(s,d-.133,d+.133,m-.133,m+.133,h+c+.04,h+c+.086),c>1){for(let l=0;l<9;l++){const i=.18-.017*l;e(s,d-i,d+i,m-i,m+i,h+c+.086+l*.02,h+c+.106+l*.02)}e(t.steel,d-.16,d+.16,m-.02,m+.086,h+2.28,h+2.39)}}}const Tc=()=>b0({key:"eva-pressed-clay",surface:Di+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ht(ae.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ht(ae.face.porch)};
  bool tread=face==${Ht(ae.face.tread)};
  float approach=smoothstep(${Ht(ae.blendStart)},${Ht(ae.end)},uv.x);
  float pitch=(porch||tread)?${Ht(ae.porch.pitch)}:${Ht(ae.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ht(ae.porch.halfJoint)}:mix(${Ht(ae.clay.halfJoint)},${Ht(ae.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ht(ae.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Ic=()=>b0({key:"eva-lime",surface:`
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
}`}),Dc=()=>b0({key:"eva-earth",surface:`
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
}`});function Cl(t,o=1,e=!0){const n=new po;n.name="W2",n.position.set(je.ox,0,je.oz),n.rotation.y=Math.atan2(-je.az,je.ax);const s=Tc(),r=Ic(),a=Dc(),u=new Map;function p(z){return u.has(z)||u.set(z,new j0),u.get(z)}function f(z,b,k,T,D,I,E){p(z).box(b,I,T,k,E,D)}function d(z,b,k,T,D,I=0,E=!1){const P=[b,...Wn.filter(G=>G>b&&G<k),k];function C(G,L){return[G,ue(G)+I,L+(E?vo(G):0)]}for(let G=1;G<P.length;G++){const L=P[G-1],q=P[G];p(z).quadUV(C(L,T),C(L,D),C(q,D),C(q,T),[L,T],[L,D],[q,D],[q,T])}}let m=0;for(const z of ae.drains)d(s,m,z-ae.drainHalfWidth,-1,1),d(t.ironBlack,z-ae.drainHalfWidth,z+ae.drainHalfWidth,-1,1),m=z+ae.drainHalfWidth;d(s,m,_e,-1,1,0,!0);const h=z=>{const[b,k]=m0(je,...Z(bo,ae.ramp.end,-z));return[b,.5,k]};p(s).quadUV([_e,ue(_e),vo(_e)-1],[_e,ue(_e),vo(_e)+1],h(1.05),h(-1.05),[_e,-1],[_e,1],[_e+ae.gate-ae.ramp.end,1.05],[_e+ae.gate-ae.ramp.end,-1.05]),d(t.lawn,0,9.9,-6,-1,.07);for(const[z,b,k]of[[0,Pn,3.6],[ls[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])d(a,z,b,1,k,.06);for(const[z,b,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){d(s,z,b,1,k);for(const T of[z-.11,b])f(r,T,T+.11,1.1,k,.25,ue(T)+.115)}d(s,20.78,23.61,-1.5,-1),d(s,11.45,16.3,-1.82,-1),d(s,9.9,11.45,-5.15,-1),f(r,9.79,9.9,-6,-1,.26,ue(9.9)+.12),d(a,9.9,11.45,-6,-5.15,.06),f(r,9.9,11.45,-5.25,-5.15,.26,.918),d(s,24.24,29.5,1,1.24),f(r,24.32,28.55,1.21,3.24,.3,.67);function c(z,b,k,T,D=2){f(r,z,b,k,T,0,ue((z+b)/2)+D)}c(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])c(z,z+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),f(t.timber,6.025,6.975,3.58,3.67,.73,2.69),f(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),f(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),f(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),f(r,11.92,12.94,-3.52,-1.8,2.91,6.45),f(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),f(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){f(t.painted,z,b,-1.5,-1,0,ue(z)+.29);const T=ue(z)+.29;f(a,z+.066,b-.066,-1.5+.01,-1.078,T,T+.022),f(r,z,b,-1.078,-.992,T,T+.067);for(const D of[z,b-.066])f(r,D,D+.066,-1.5,-1.078,T,T+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),f(r,29.68,32,-3.51,-1.8,3.13,6.31);function l(z,b,k,T,D,I,E=ae.face.tread){const P=p(t.terracotta),C=[[z,I,k],[z,I,T],[b,I,T],[b,I,k]],G=C.map(([q,,W])=>[q,D,W]);P.quad(G[3],G[2],G[1],G[0]);for(let q=0;q<4;q++){const W=(q+1)%4;P.quad(G[q],G[W],C[W],C[q])}const L=p(s);L.seed=E,L.quadUV([z,I,k],[z,I,T],[b,I,T],[b,I,k],[z,k],[z,T],[b,T],[b,k]),L.seed=ae.face.lane}l(29.68,32,-3.51,-1.8,.3,.82,ae.face.porch),f(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),f(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),l(29.68,30.82,-1.57,-1.235,.68,.696),l(29.68,30.82,-1.8,-1.56,.804,.82);const i=(z,b)=>[z,ue(z)+b,vo(z)-1],v=(z,b)=>[[30.82,b,-1.8],i(30.82,z),i(32,z),[32,b,-1.8]];Ze(p(t.painted),v(0,.805),0,.32);const x=il();x.name="porch-mat",Ze(p(x),v(.015,.82),.015);for(const[z,b,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(I,E)=>[I,ue(I),E],D=I=>vo(I)-1;p(s).quadUV(T(z,k),T(z,D(z)),T(b,D(b)),T(b,k),[z,k-vo(z)],[z,-1],[b,-1],[b,k-vo(b)])}function g(z,b,k,T,D,I){const E=(P,C)=>[P,ue(P)+D,C];Ze(p(I),[E(z,T),E(z,vo(z)-1-k),E(b,vo(b)-1-k),E(b,T)],0,.25)}const w=34.18,y=(z,b)=>[z,ue(z)+.19,b];g(32.08,w-.08,0,-2.27,.17,r),Ze(p(a),[y(32.08,-2.27),y(32.08,vo(32.08)-1.081),y(w-.08,vo(w-.08)-1.081),y(w-.08,-2.27)],.02);for(const z of[32,w-.08])g(z,z+.08,0,-2.27,.24,r);const M=(z,b)=>[z,ue(z)+.24,vo(z)-1-b];Ze(p(r),[M(32.08,.081),M(32.08,0),M(w-.08,0),M(w-.08,.081)],.07),g(w,_e,0,-1.96,.17,r),c(34.18,_e,-2.32,-1.91,2.27);const S=_e-32.94;p(r).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),d(s,29.5,_e,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),f(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),En(p(t.painted),Array.from({length:31},(z,b)=>{const k=24.82+b*.047,T=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,T,.98],[k,T,1.32],[k,2.66,1.32]]}));for(const z of[24.9,26.02])f(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])f(r,z,b,1.006,1.262,2.61,2.716);f(r,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),f(r,28.65,29.84,1.04,3.42,3.01,6.26),f(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),f(t.painted,28.65,29.84,.93,1.96,.45,.71),f(t.painted,28.65,29.84,1.22,1.96,.71,.87),f(r,28.42,28.65,1.04,3.43,.42,6.26),f(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),f(r,32.04,32.94,.46,3.42,2.7,6.26),f(t.terracotta,32.04,32.94,.43,.66,.4,.57),f(r,31.91,32.04,.46,1.02,.31,6.26),f(r,32.94,33.05,.44,1.03,.31,6.26),l(28.65,29.84,.918,1.23,.71,.725),l(28.65,29.84,1.216,1.96,.87,.885),Dl(t,p,f),e&&kc(p,t,o);for(const[z,b]of u){const k=new V0(b.build(),z);k.name=z===s?"W2-clay":z===r?"W2-lime":z===a?"W2-earth":"W2-"+(Object.keys(t).find(T=>t[T]===z)??(z.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function ql(t,o){const e=new po;e.name="W2-planting",e.position.set(je.ox,0,je.oz),e.rotation.y=Math.atan2(-je.az,je.ax);const n=new Map;kc(a=>(n.has(a)||n.set(a,new j0),n.get(a)),t,o);const s=new Set(Object.values(t)),r=Array.from(n,([a,u])=>{const p=new V0(u.build(),a);return p.name="W2-"+(Object.keys(t).find(f=>t[f]===a)??"leaves"),p.castShadow=p.receiveShadow=!0,e.add(p),p});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of r)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function ma(t,o,e,n,s,r=s*.86){const[a,u]=Z(o,e,n);return{id:t,x:a,z:u,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:d1,across:u1}=Ye.pebbleMat,Cc={id:"B0",lanes:Eo,rectangles:so,mats:[ma("walkway",s0,(d1[0]+d1[1])/2,(u1[0]+u1[1])/2,(d1[1]-d1[0])/2,(u1[1]-u1[0])/2),ma("inner",ye,4.85,0,.76),ma("miguel",De,4.9,0,.8)]};function va(t){return{value:new ro(t.ox,t.oz,t.ax,t.az)}}function _l(t){const o=T2(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:va(bo),uSouth:va(Re),uGateway:va(We),uDeck:{value:new ro(U0.x0,U0.x1,U0.z0,U0.z1)}}}function Ls(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function qc(t){return Ls(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const ds={cervantes:Ka(0),west:be(2,0),eva:Ko(0),east:Ko(_e),south:rs(0,0),alberto:be(un,0)},Us=[{id:"B0",bounds:Ln,joins:["cervantes","east","south","alberto"],surface:Cc},{id:"E1",bounds:Ls([ds.alberto,be(yn,0)],6),joins:["alberto"]},{id:"W1",bounds:Ls([ds.west,ds.cervantes,be(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ls([Vs(-2,-2),Vs(-2,10.5),Vs(53,-2),Vs(53,10.5),ds.west,ds.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ls([ds.eva,ds.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ls(Mn.flatMap(({a:t,b:o,l:e,r:n,t:s,s:r})=>[rs(t,e),rs(t,s),rs(o,n),rs(o,r)]),4),joins:["south"]}],Fn=qc(Us.map(t=>t.bounds)),Gl={x0:-245,x1:-75,z0:-35,z1:135},_c=qc([Gl,r2,Ls([[Fn.x0,Fn.z0],[Fn.x1,Fn.z1]],12)]),Rl=Us.flatMap(t=>t.surface?[t.surface]:[]);function Wl(t,o,e){const n=[{id:"W1",build:()=>$2(o,e)},{id:"W2",build:()=>ql(o,e)}],s=new Set(Us.map(a=>a.id));if(s.size!==Us.length)throw Error("Duplicate section ID");for(const[a,[u,p]]of Object.entries(ds)){const f=Us.filter(d=>d.joins.includes(a));if(f.length!==2||f.some(({bounds:d})=>u<d.x0||u>d.x1||p<d.z0||p>d.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:u})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const p=Us.find(h=>h.id===a).bounds;let f;function d(){f==null||f.userData.dispose(),f=void 0}function m(h,c,l){const i=Math.hypot(Math.max(0,p.x0-h,h-p.x1),Math.max(0,p.z0-c,c-p.z1));if(!f&&i<=26)f=u(),t.add(f),f.updateWorldMatrix(!0,!0);else if(f&&i>(l?26:32))d();else return!1;return!0}return{update:m,release:d}});return{update(a,u,p=!1){let f=!1;for(const d of r)d.update(a,u,p)&&(f=!0);return f},dispose(){for(const a of r)a.release()}}}function Ll(){const t=ir.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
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
float getShadowOrig(`;ir.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Dr(t,o,e,n){const s=n??Fn,r=n??_c,a=new J((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const u=a.clone().addScaledVector(o,200);t.position.copy(u),t.updateMatrixWorld();const p=t.shadow.camera;p.position.copy(u),p.lookAt(a),p.updateMatrixWorld(!0);const f=p.matrixWorldInverse.copy(p.matrixWorld).invert(),d=n?[n]:Us.map(k=>k.bounds);let m=1/0,h=-1/0,c=1/0,l=-1/0;const i=new J;for(const k of d)for(const T of[k.x0-3,k.x1+3])for(const D of[k.z0-3,k.z1+3])for(const I of[n?-4:-.5,8])i.set(T,I,D).applyMatrix4(f),m=Math.min(m,i.x),h=Math.max(h,i.x),c=Math.min(c,i.y),l=Math.max(l,i.y);let v=1/0,x=-1/0;for(const k of[r.x0,r.x1])for(const T of[r.z0,r.z1])for(const D of[n?-4:-1,14])i.set(k,D,T).applyMatrix4(f),v=Math.min(v,-i.z),x=Math.max(x,-i.z);p.left=m,p.right=h,p.bottom=c,p.top=l,p.near=Math.max(.5,v-5),p.far=x+5,p.updateProjectionMatrix();const g=h-m,w=l-c,y=e/Math.max(g,w),M=Math.min(e,Math.max(256,Math.ceil(g*y/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(w*y/64)*64));t.shadow.mapSize.set(M,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const z=p.far-p.near,b=Math.max(g,w)/e;return t.shadow.bias=-.05/z,t.shadow.normalBias=b*2.6,t.shadow.radius=1,G0.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const Cr="villacana-pilot-settings-v2";class qr{constructor(o={}){Wt(this,"value");Wt(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Cr)??"{}")}catch{}this.value={...yr,...e,...o},this.value.quality in ws||(this.value.quality=yr.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Cr,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function jl(){const{scene:t}=await new Kc().loadAsync(mi("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(ys.x,ys.soil-.012,ys.z),t.rotation.y=ys.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof V0))return;const e=o.material,n=e.name==="banana-leaf";o.material=b0({key:e.name,params:{side:Io,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=e.emissiveMap)==null?void 0:r.dispose()}),e.dispose()}),t}const Nn=29.04,Ys=te(Xe.lane.to,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Gc=.0101,Ro=.742,Fl=(t,o)=>Z(Ys,-t+Gc*o,o);function Nl(t,o){if(Math.abs(t-Ys.ox)>2.1||Math.abs(o-Ys.oz)>2.1)return!1;const[e,n]=m0(Ys,t,o),s=-e+Gc*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Bl(t){const o=(e,n,s,r)=>{const a=r.map(([u,p])=>Fl(u,n*p));n<0&&a.reverse(),e.horizontal(a,s);for(let u=0;u<a.length;u++){const[p,f]=a[u],[d,m]=a[(u+1)%a.length];e.quad([p,-.012,f],[d,-.012,m],[d,s,m],[p,s,f])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,r=n?7.34:1.81,a=Ro,u=.886,p=u-.006;o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,u],[u,u],[u,r],[a,r]]),n?o(t.coir,e,.385,[[p,p],[s,p],[s,2.09],[1.93,2.09],[1.93,r],[p,r]]):o(t.coir,e,.138,[[p,p],[s,p],[s,r],[p,r]])}}function Vl(t){const[,o,e]=Eo.find(u=>u.id==="cervantes").pts,n=te(o,[e[0]-o[0],e[1]-o[1]]),s=(u,p,f,d,m,h,c)=>{const[l,i,v,x]=ve(n,p,f,-m,-d),g=([w,y],M)=>[w,M,y];u.quad(g(x,h),g(v,h),g(v,c),g(x,c)),u.quad(g(i,h),g(l,h),g(l,c),g(i,c)),u.horizontal([l,i,v,x],c)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Po(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Po(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=Z(n,3.45,-1.385);t.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ul(t){const o=new j0,e=(r,a,u,p,f,d)=>{const[m,h]=Z(Ys,-(r+a)/2,(u+p)/2);o.obox(m,h,Ys.ax,Ys.az,a-r,p-u,f,d)};o.seed=-1,e(.768,1.205,-Ro,Ro,-.006,.0015),o.seed=0,e(.9,1.06,-Ro,Ro,.0015,.003),o.seed=1,e(.9,.914,-Ro,Ro,.003,.006),e(1.046,1.06,-Ro,Ro,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;e(.914,1.046,Math.max(-Ro,a-.008),Math.min(Ro,a+.008),.003,.006)}const n=b0({key:"elena-corner-drain",surface:`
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
}`}),s=new V0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Po(t,o,e,n,s,r,a){t.horizontal(ve(o,n,s,r,a),e,!1)}function Hl(t){const{from:o,to:e}=Xe.lane,n=te(o,[e[0]-o[0],e[1]-o[1]]),s=(S,z,b,k,T,D,I)=>{const[E,P]=Z(n,(z+b)/2,(k+T)/2);S.obox(E,P,n.ax,n.az,b-z,T-k,D,I)},r=(S,z,b,[k,T,D,I],[E,P,C,G])=>{s(S,k,T,D,I,z,b),k<E&&Po(S,n,z,k,E,D,I),P<T&&Po(S,n,z,P,T,D,I),D<C&&Po(S,n,z,E,P,D,C),G<I&&Po(S,n,z,E,P,G,I)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:u,width:p}=Xe.gardenWindow,f=-1.5-p/2,d=-1.5+p/2,m=a+u;s(t.timberDark,19.675,19.715,f,d,a,m);for(let S=0;S<24;S++){const z=a+S*u/24;s(t.timberDark,19.713,19.73,f+.025,d-.025,z,z+u/24-.007),S>0&&Po(t.timberDark,n,z,19.715,19.73,f+.025,d-.025)}s(t.painted,19.66,19.84,f-.045,d+.045,a-.075,a-.021),Po(t.painted,n,a-.075,19.68,19.84,f-.045,d+.045),r(t.terra,a-.021,a+.005,[19.66,19.855,f-.053,d+.053],[19.66,19.84,f-.045,d+.045]);for(let S=0;S<=6;S++){const z=f+.02+S*(p-.04)/6;s(t.ironG,19.782,19.802,z-.009,z+.009,a,m)}for(const S of[a+.05,m-.055]){s(t.ironG,19.798,19.822,f,d,S,S+.023);for(const z of[f+.02,d-.02])s(t.ironG,19.672,19.8,z-.012,z+.012,S,S+.023)}const h=Z(n,18.55,1.16),c=Z(n,19.55,.819),l=c[0]-h[0],i=c[1]-h[1],v=Math.hypot(l,i);t.painted.obox((h[0]+c[0])/2,(h[1]+c[1])/2,l/v,i/v,v,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201),s(t.painted,19.95,20.431,1.043,1.43,1.679,1.741),Po(t.painted,n,1.679,19.95,20.431,1.043,1.43),s(t.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(t.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(S,z,b,k,T)=>s(S,19.78-z,19.78+z,.954-k,.954+k,b,T);x(t.ironB,.081,2.04,.081,2.066),x(t.ironB,.129,2.292,.129,2.316),x(t.ironB,.032,2.36,.032,2.431);const g=(S,z,b,k,T,D)=>{const I=(E,P,C,G=0)=>{const L=E%4<2?1:-1,q=(E+1)%4<2?1:-1,[W,F]=Z(n,19.78+L*P-q*G,.954+q*P+L*G);return[W,C,F]};for(let E=0;E<4;E++)if(S.quad(I(E,b,z),I(E+1,b,z),I(E+1,T,k),I(E,T,k)),D)for(const P of[E,E+1]){const C=P===E?D:-D,G=I(P,b+.002,z),L=I(P,b+.002,z,C),q=I(P,T+.002,k,C),W=I(P,T+.002,k);C>0?t.ironB.quad(G,L,q,W):t.ironB.quad(L,G,W,q)}};g(t.ceramic,2.065,.072,2.294,.112,.012),g(t.ironB,2.315,.121,2.369,.03,0),t.coir.obox((h[0]+c[0])/2+.15*n.cx,(h[1]+c[1])/2+.15*n.cz,l/v,i/v,v,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=Nn,y=(S,z,b,k,T,D,I)=>s(S,w+z,w+b,k,T,D,I);y(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(t.painted,-.565,.565,1.925,2.04,.34,1.82),y(t.painted,-.63,.63,1.57,2.02,.055,.37),Po(t.painted,n,.055,w-.63,w+.63,1.57,2.02),r(t.terra,.37,.405,[w-.657,w+.657,1.546,2.02],[w-.63,w+.63,1.57,2.02]),y(t.terra,-.475,.475,1.805,1.95,1.365,1.404),Po(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Po(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),r(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){y(t.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const z of[-.548,.548])y(t.ironG,z-.01,z+.01,1.615,1.932,S,S+.018)}const M=(S,z,b)=>{const[k,T]=Z(n,w+S,z);return[k,b,T]};for(let S=0;S<11;S++){const z=(S-5)*.109,b=S%2===1,k=(D,I)=>{const E=b?20:1,P=(C,G)=>{const L=Math.PI*(4*C/E+G/2+.25);return M(z+.013*Math.cos(L),1.608+.013*Math.sin(L),D+(I-D)*C/E)};for(let C=0;C<E;C++)for(let G=0;G<4;G++)t.ironG.quad(P(C,G),P(C+1,G),P(C+1,G+1),P(C,G+1))};if(!b){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const T=(D,I,E)=>{const P=Math.PI*D/8;return M(z+(.045+I)*Math.cos(P),E,1.59+(.069+I)*Math.sin(P))};for(let D=0;D<16;D++){for(const I of[1.598,1.618]){const E=I===1.618?D:D+1,P=2*D+1-E;t.ironG.quad(T(E,.008,I),T(P,.008,I),T(P,-.008,I),T(E,-.008,I))}for(const I of[-.008,.008]){const E=I<0?D:D+1,P=2*D+1-E;t.ironG.quad(T(E,I,1.618),T(P,I,1.618),T(P,I,1.598),T(E,I,1.598))}}}Bl(t),Vl(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function $l(t,o){const e=new j0,n=(a,u,p,f,d,m)=>{const[h,c]=Z(o,Nn+a,(p+f)/2);e.obox(h,c,o.ax,o.az,u,f-p,d,m)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const u of[a-.194,a+.194])n(u,.044,1.853,1.904,1.403,2.43);for(const u of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,u,u+.052);const p=Nn+a;u>1.404&&Po(e,o,u,p-.172,p+.172,1.852,1.896)}for(let u=0;u<22;u++){e.seed=1+u+(a>0?22:0);const p=1.456+.039*u+(u>=11?.052:0),f=(m,h,c)=>{const[l,i]=Z(o,Nn+a+m*.174,1.852+h);return[l,p+c,i]},d=(m,h,c,l)=>e.quad(f(1,m,h),f(-1,m,h),f(-1,c,l),f(1,c,l));d(0,0,0,.007),d(0,.007,.003,.0115),d(.003,.0115,.048,.034),d(.048,.024,0,0)}}const s=b0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Nn};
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
}`}),r=new V0(e.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function Yl(t,o){const{from:e,to:n}=Xe.lane,s=te(e,[n[0]-e[0],n[1]-e[1]]);$l(t,s),Ul(t);const r=(y,M,S)=>{const[z,b]=Z(s,y,M);return new J(z,S,b)},a=Jt(2461),u=new j0,p=[],f=[],d=new J(0,1,0),m=(y,M,S,z)=>{const b=M.clone().sub(y).normalize(),k=new J(-s.cx,0,-s.cz).cross(b).normalize(),T=b.clone().cross(k),D=(P,C,G)=>{const L=G*Math.PI/3;return P.clone().addScaledVector(k,C*Math.cos(L)).addScaledVector(T,C*Math.sin(L)).toArray()},I=y.clone().addScaledVector(b,-S*.55),E=M.clone().addScaledVector(b,z*.55);for(let P=0;P<6;P++)u.quad(D(I,S,P),D(I,S,P+1),D(E,z,P+1),D(E,z,P))},h=(y,M)=>{m(y,M,.007,.002);for(let S=0;S<9;S++){const z=y.clone().lerp(M,.2+.1*S),b=S*2.4+a()*.5,k=new J(Math.cos(b),a()-.53,Math.sin(b)).normalize(),T=new ks().setFromUnitVectors(d,k);T.multiply(new ks().setFromAxisAngle(d,a()*Math.PI));const D=.061+.047*a();p.push(new Ue().compose(z,T,new J(D,D,D))),f.push(new u0(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(y,M,S)=>{const z=new e1(y),b=6*(y.length-1),k=z.getPoints(b),T=new J(-s.cx,0,-s.cz),D=k.map((I,E)=>{const P=z.getTangent(E/b),C=T.clone().cross(P).normalize(),G=P.clone().cross(C),L=Q0.lerp(M,S,E/b)*(1+.06*Math.cos(1.2*E));return Array.from({length:10},(q,W)=>{const F=W*Math.PI/5+.016*E,j=L*(1+.09*Math.cos(3*F+.13*E));return I.clone().addScaledVector(C,j*Math.cos(F)).addScaledVector(G,j*Math.sin(F)).toArray()})});for(let I=1;I<D.length;I++){const E=D[I-1],P=D[I];for(let C=0;C<10;C++)u.quad(E[C],E[(C+1)%10],P[(C+1)%10],P[C])}return k},l=r(28.33,1.875,1.015),i=c([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),l,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),v=[c([l,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),c([i[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),c([i[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),c([i[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),c([i[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const y of v)for(let M=0;M<7;M++){const S=y[Math.round((y.length-1)*(.13+.14*M))],z=new J((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);h(S,S.clone().add(z).addScaledVector(new J(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const M=18.65+.1*y,S=Math.max(1.04,1.32-.341*(M-18.55)),z=r(M,S,.15),b=r(M,S,.35+a()*.09);m(z,b,.016,.011);for(let k=0;k<11;k++){const T=k*2.4+a()*.3,D=r(M+.105*Math.cos(T),S+.15*Math.sin(T),.43+a()*.21);h(z.clone().lerp(b,.35+.065*k),D)}}const x=new Go;x.setAttribute("position",new we([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new we([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const g=new Oa(x,o.leaves,p.length);p.forEach((y,M)=>{g.setMatrixAt(M,y),g.setColorAt(M,f[M])});const w=new V0(u.build(),o.bark);w.name="elena-grille-cane",g.name="elena-grille-leaves";for(const y of[w,g])y.castShadow=y.receiveShadow=!0,t.add(y)}const Ol=new Set(k1.map(t=>t.id)),Xl=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),c0=(t,o,e)=>[t,o,e],Y0=(t,o,e)=>new J(t,o,e);function Ho(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function _o(t,o){return Bo(t)>0===o?t:[...t].reverse()}function Zl(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],r=t[(e+2)%t.length],a=(s[0]-n[0])*(r[1]-s[1])-(s[1]-n[1])*(r[0]-s[0]);if(Math.abs(a)<1e-4)continue;const u=a>0?1:-1;if(o===0)o=u;else if(o!==u)return!1}return o!==0}function No(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,rt(e,n));return Number.isFinite(o)?o:-1}function Ut(t,o,e,n,s,r,a,u,p,f=u){if(r<=1e-4||a<=1e-4||p<=u)return;const d=-s,m=n,h=r*.5,c=a*.5,l=(M,S)=>[o+n*M+d*S,e+s*M+m*S],i=l(-h,-c),v=l(h,-c),x=l(h,c),g=l(-h,c),w=u-f,y=(M,S)=>t.quad(c0(M[0],u,M[1]),c0(S[0],u,S[1]),c0(S[0],p,S[1]),c0(M[0],p,M[1]),0,w);y(v,i),y(x,v),y(g,x),y(i,g),t.quad(c0(i[0],p,i[1]),c0(g[0],p,g[1]),c0(x[0],p,x[1]),c0(v[0],p,v[1])),t.quad(c0(v[0],u,v[1]),c0(x[0],u,x[1]),c0(g[0],u,g[1]),c0(i[0],u,i[1]))}function pe(t,o,e,n,s,r,a=s,u=r,p=Math.min(s,a),f=t,d=t){const m=e[0]-o[0],h=e[1]-o[1],c=Math.hypot(m,h);if(c<.01||r<=s||u<=a)return;const l=m/c,v=-(h/c)*n*.5,x=l*n*.5,g=[o[0]-v,o[1]-x],w=[o[0]+v,o[1]+x],y=[e[0]-v,e[1]-x],M=[e[0]+v,e[1]+x],S=s-p,z=a-p;f.quadUV(c0(y[0],a,y[1]),c0(g[0],s,g[1]),c0(g[0],r,g[1]),c0(y[0],u,y[1]),[0,z],[c,S],[c,r-p],[0,u-p]),d.quadUV(c0(w[0],s,w[1]),c0(M[0],a,M[1]),c0(M[0],u,M[1]),c0(w[0],r,w[1]),[0,S],[c,z],[c,u-p],[0,r-p]),t.quadUV(c0(g[0],s,g[1]),c0(w[0],s,w[1]),c0(w[0],r,w[1]),c0(g[0],r,g[1]),[0,S],[n,S],[n,r-p],[0,r-p]),t.quadUV(c0(M[0],a,M[1]),c0(y[0],a,y[1]),c0(y[0],u,y[1]),c0(M[0],u,M[1]),[0,z],[n,z],[n,u-p],[0,u-p]),t.quad(c0(g[0],r,g[1]),c0(w[0],r,w[1]),c0(M[0],u,M[1]),c0(y[0],u,y[1])),t.quad(c0(y[0],a,y[1]),c0(M[0],a,M[1]),c0(w[0],s,w[1]),c0(g[0],s,g[1]))}function Ge(t,o,e,n,s,r=s,a=.08){const u=e[0]-o[0],p=e[1]-o[1],f=Math.hypot(u,p);if(f<.01)return;const d=u/f,m=p/f,h=-m,c=d,l=.02,i=[o[0]-d*l,o[1]-m*l],v=[e[0]+d*l,e[1]+m*l],x=n*.5,g=n*.34,w=a*.42;En(t,[[c0(i[0]-h*x,s,i[1]-c*x),c0(i[0]-h*x,s+w,i[1]-c*x),c0(i[0]+h*x,s+w,i[1]+c*x),c0(i[0]+h*x,s,i[1]+c*x)],[c0(v[0]-h*x,r,v[1]-c*x),c0(v[0]-h*x,r+w,v[1]-c*x),c0(v[0]+h*x,r+w,v[1]+c*x),c0(v[0]+h*x,r,v[1]+c*x)]]),En(t,[[c0(i[0]-h*x,s+w,i[1]-c*x),c0(i[0]-h*g,s+a,i[1]-c*g),c0(i[0]+h*g,s+a,i[1]+c*g),c0(i[0]+h*x,s+w,i[1]+c*x)],[c0(v[0]-h*x,r+w,v[1]-c*x),c0(v[0]-h*g,r+a,v[1]-c*g),c0(v[0]+h*g,r+a,v[1]+c*g),c0(v[0]+h*x,r+w,v[1]+c*x)]])}function yo(t,o,e,n,s,r=[],a=n){const u=Ho(e);if(u.length<3||Math.abs(Bo(u))<.1||s<=n)return;const p=_o(u,!0),f=r.map(Ho).filter(m=>m.length>=3&&Math.abs(Bo(m))>.05).map(m=>_o(m,!1));o.horizontal(p,s,!0,void 0,f),t.horizontal(p,n,!1,void 0,f);const d=n-a;for(const m of[p,...f])for(let h=0;h<m.length;h++){const c=m[h],l=m[(h+1)%m.length];t.quad(c0(l[0],n,l[1]),c0(c[0],n,c[1]),c0(c[0],s,c[1]),c0(l[0],s,l[1]),0,d)}}function Kl(t,o,e,n,s=[]){const r=Ho(e);if(r.length<3||Math.abs(Bo(r))<.25)return;const a=_o(r,!0),u=s.map(Ho).filter(p=>p.length>=3&&Math.abs(Bo(p))>.1).map(p=>_o(p,!1));for(let p=0;p<a.length;p++){const f=a[p],d=a[(p+1)%a.length],m=d[0]-f[0],h=d[1]-f[1],c=Math.hypot(m,h);if(c<.1)continue;const l=h/c,i=-m/c,v=(f[0]+d[0])*.5+l*.06,x=(f[1]+d[1])*.5+i*.06;Ut(o,v,x,m/c,h/c,c+.16,.24,n-.06,n+.14)}if(u.length===0&&Zl(a)){const[p,f]=Xs(a),d=n+.12,m=n+.72,h=a.map(([l,i])=>[mt(l,p,.34),mt(i,f,.34)]),c=a.map(([l,i])=>{const v=l-p,x=i-f,g=Math.hypot(v,x)||1;return[l+v/g*.14,i+x/g*.14]});for(let l=0;l<a.length;l++){const i=(l+1)%a.length;t.quad(c0(c[i][0],d,c[i][1]),c0(c[l][0],d,c[l][1]),c0(h[l][0],m,h[l][1]),c0(h[i][0],m,h[i][1]))}t.horizontal(h,m,!0)}else yo(t,t,a,n+.02,n+.24,u)}function _r(t,o,e,n,s,r,a,u,p,f,d,m=!0){const h=o(t.base.glass),c=o(t.base.timberDark),l=o(t.plaster);Ut(h,e+a*.02,n+u*.02,s,r,f,.04,p+.04,p+d-.04),Ut(c,e+a*.032,n+u*.032,s,r,f+.06,.05,p,p+.05),Ut(c,e+a*.032,n+u*.032,s,r,f+.06,.05,p+d-.05,p+d);for(const i of[-.5,0,.5])Ut(c,e+s*(i*f)+a*.035,n+r*(i*f)+u*.035,s,r,.045,.05,p+.04,p+d-.04);if(Ut(l,e+a*.055,n+u*.055,s,r,f+.14,.11,p-.05,p+.01),m){const i=f*.44;for(const v of[-1,1]){const x=v*(f*.5+i*.5+.03);Ut(c,e+s*x+a*.04,n+r*x+u*.04,s,r,i,.04,p+.02,p+d-.02)}}}function To(t,o,e,n,s,r,a,u,p,f,d,m,h=.035){Ut(e(t),n+u*(h*.5),s+p*(h*.5),r,a,d+.05,h,f-m*.5-.025,f+m*.5+.025),Ut(e(o),n+u*(h+.012),s+p*(h+.012),r,a,d,.024,f-m*.5,f+m*.5)}function Jl(t,o,e,n,s,r,a,u,p,f,d){const m=o(t.plaster),h=o(t.base.glass),c=o(t.base.timberDark),l=o(t.base.ironGreen),i=f*.5,v=p+d-i,x=10;for(let w=0;w<x;w++){const y=-i+f*w/x,M=-i+f*(w+1)/x,S=(y+M)*.5,z=Math.sqrt(Math.max(0,i*i-S*S)),b=M-y+.004;Ut(h,e+s*S+a*.02,n+r*S+u*.02,s,r,b,.04,p+.03,v+z);const k=i+.07,T=Math.sqrt(Math.max(0,k*k-S*S));Ut(m,e+s*S+a*.04,n+r*S+u*.04,s,r,b+.01,.06,v+z,v+T)}Ut(m,e+a*.06,n+u*.06,s,r,f+.2,.12,p-.07,p+.02);for(const w of[-1,1])Ut(c,e+s*(w*(i+.02))+a*.03,n+r*(w*(i+.02))+u*.03,s,r,.05,.05,p,v);const g=.065;for(const w of[-.72,-.36,0,.36,.72]){const y=w*i,M=v+Math.sqrt(Math.max(0,i*i-y*y))-.02;bt(l,Y0(e+s*y+a*g,p+.01,n+r*y+u*g),Y0(e+s*y+a*g,M,n+r*y+u*g),.012,.012,6)}for(const w of[p+.35,v])bt(l,Y0(e-s*i+a*g,w,n-r*i+u*g),Y0(e+s*i+a*g,w,n+r*i+u*g),.012,.012,6)}function Ql(t,o){const e=o(t.plaster),n=o(t.base.ironBlack),s=o(t.base.steel),[r,a]=co.wall.points,u=xo(co.wall.top),p=.26,f=Math.max(1,Math.round(cc/12));for(let l=0;l<f;l++){const i=l/f,v=(l+1)/f,x=[mt(r[0],a[0],i),mt(r[1],a[1],i)],g=[mt(r[0],a[0],v),mt(r[1],a[1],v)],w=rt(x[0],x[1]),y=rt(g[0],g[1]),M=Math.min(w,y);pe(e,x,g,p,w-.3,u,y-.3,u,M),Ge(e,x,g,p+.08,u,u,.09)}const d=ns.ax,m=ns.az,h=-ns.cx,c=-ns.cz;for(const l of[-2.5,-3.25,-4,-4.75,-5.5]){const[i,v]=Fe(l,p*.5),g=rt(i,v)+.16,w=.24;Ut(e,i+h*.01,v+c*.01,d,m,w+.07,.03,g-.035,g+w+.035),Ut(n,i+h*.022,v+c*.022,d,m,w,.024,g,g+w);for(const y of[.33,.67])Ut(s,i+h*.034,v+c*.034,d,m,w-.02,.014,g+w*y-.01,g+w*y+.01)}}function t3(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=co.gatehouse.ring,[r,a]=Xs(s),u=rt(r,a),p=No(s),f=u+co.gatehouse.height;yo(e,e,s,p-.3,f,[],u);const d=_o(Ho(s),!0);for(let m=0;m<d.length;m++){const h=d[m],c=d[(m+1)%d.length],l=c[0]-h[0],i=c[1]-h[1],v=Math.hypot(l,i),x=i/v,g=-l/v;Ut(n,(h[0]+c[0])*.5+x*.05,(h[1]+c[1])*.5+g*.05,l/v,i/v,v+.16,.16,f-.14,f-.03),Ge(e,h,c,.3,f,f,.1)}for(const m of ko.windows){const h=s[m.face[0]],c=s[m.face[1]],l=c[0]-h[0],i=c[1]-h[1],v=Math.hypot(l,i),x=l/v,g=i/v;let w=i/v,y=-l/v;const M=mt(h[0],c[0],m.along),S=mt(h[1],c[1],m.along);(M-r)*w+(S-a)*y<0&&(w=-w,y=-y),Jl(t,o,M,S,x,g,w,y,u+m.sill,m.width,m.height)}{const m=ko.plaque,h=s[m.face[0]],c=s[m.face[1]],l=c[0]-h[0],i=c[1]-h[1],v=Math.hypot(l,i),x=l/v,g=i/v;let w=i/v,y=-l/v;const M=mt(h[0],c[0],m.along),S=mt(h[1],c[1],m.along);(M-r)*w+(S-a)*y<0&&(w=-w,y=-y),To(t.base.ceramicWhite,t.base.ceramicBlue,o,M,S,x,g,w,y,u+m.y,m.width,m.height)}for(const m of ko.wings){const h=m.from,c=m.to,l=rt(h[0],h[1]),i=rt(c[0],c[1]);pe(e,h,c,m.thickness,l-.3,l+m.heights[0],i-.3,i+m.heights[1],Math.min(l,i)),Ge(e,h,c,m.thickness+.06,l+m.heights[0],i+m.heights[1],.07)}{const[m,h]=ko.plinth.at,[c,l]=ko.plinth.face,i=Math.hypot(c,l)||1,v=c/i,x=l/i,g=-x,w=v,y=rt(m,h),M=ko.plinth.width,S=ko.plinth.height,z=ko.plinth.depth;Ut(e,m,h,g,w,M,z,y-.3,y+S,y),Ut(e,m,h,g,w,M+.08,z+.08,y+S,y+S+.06,y),To(t.base.ironBlack,t.base.ceramicWhite,o,m+v*(z*.5),h+x*(z*.5),g,w,v,x,y+S-.22,1.1,.22,.025)}{const m=ko.pillar,[h,c]=m.at,[l,i]=m.face,v=Math.hypot(l,i)||1,x=l/v,g=i/v,w=-g,y=x,M=rt(h,c)+.22,S=m.size,z=m.height;Ut(e,h,c,w,y,S,S,M-.5,M+z,M),Ut(e,h,c,w,y,S+.08,S+.08,M+z,M+z+.06,M);const b=h+x*(S*.5),k=c+g*(S*.5);To(t.base.ironBlack,t.base.ceramicWhite,o,b,k,w,y,x,g,M+z*.68,S*.72,.24,.02),To(t.base.ceramicWhite,t.disabledBlue,o,b,k,w,y,x,g,M+z*.48,S*.66,.14,.02)}{const m=[[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25]];for(let D=0;D+1<m.length;D++){const I=m[D],E=m[D+1],P=rt(I[0],I[1]),C=rt(E[0],E[1]),G=P+1.85,L=C+1.85;pe(e,I,E,.26,P-.3,G,C-.3,L,Math.min(P,C)),Ge(e,I,E,.32,G,L,.07)}const h=ko.juanGrisMouth,[c,l]=h.plaque.face,i=-l,v=c,[x,g]=h.plaque.at,w=rt(x,g);To(t.base.ironBlack,t.base.ceramicWhite,o,x+c*.13,g+l*.13,i,v,c,l,w+h.plaque.y,h.plaque.width,h.plaque.height,.025);const[y,M]=h.planter.at,S=rt(y,M);Ut(e,y,M,i,v,h.planter.width,h.planter.depth,S-.25,S+h.planter.height,S),Ut(o(t.base.soil),y,M,i,v,h.planter.width-.14,h.planter.depth-.14,S+h.planter.height-.04,S+h.planter.height+.02);const[z,b]=h.cctv.at,k=rt(z,b),T=o(t.base.steel);bt(T,Y0(z,k-.2,b),Y0(z,k+h.cctv.poleHeight+.6,b),.025,.022,8),Ut(o(t.base.painted),z+c*.1,b+l*.1,i,v,.14,.16,k+h.cctv.poleHeight+.48,k+h.cctv.poleHeight+.6)}}function e3(t,o){const e=o(t.plaster),n=o(t.binDado),s=o(t.concrete),r=o(t.base.timberGreen),a=o(t.base.ironGreen),u=o(t.base.ironBlack),p=o(t.base.steel),f=o(t.base.lifeRing),d=o(t.base.glass),m=o(t.base.painted),h=Le.binYard,c=h.front[0],l=h.front[1],i=h.northEnd[1],v=h.southEnd[1],x=h.roadFace[0],g=h.roadFace[1],w=rt((c[0]+l[0])*.5,(c[1]+l[1])*.5),y=w+2.65,M=h.thickness;yo(s,s,[c,l,i,x,g],w-.3,w+.02,[],w);{const[b,k]=Fe(-11,-1.6),[T,D]=Fe(-3,-1.6);pe(u,[b,k],[T,D],.12,w-.02,w+.03)}const z=(b,k,T)=>{const D=Math.hypot(k[0]-b[0],k[1]-b[1])||1;return[b[0]+(k[0]-b[0])*T/D,b[1]+(k[1]-b[1])*T/D]};{const b=Math.hypot(l[0]-c[0],l[1]-c[1]),k=(l[0]-c[0])/b,T=(l[1]-c[1])/b,D=T,I=-k,E=h.doorway.at-h.doorway.width*.5,P=h.doorway.at+h.doorway.width*.5,C=w+h.doorway.height,G=z(c,l,E),L=z(c,l,P);pe(e,c,G,M,w-.3,y,w-.3,y,w,e,n),pe(e,L,l,M,w-.3,y,w-.3,y,w,e,n),pe(e,G,L,M,C,y,C,y,w,e,n),Ge(e,c,l,M+.06,y,y,.07);const q=z(c,l,h.doorway.at);Ut(u,q[0],q[1],k,T,h.doorway.width,.08,w-.05,C);for(const F of[-1,1]){const j=F*(h.doorway.width*.25);Ut(r,q[0]+k*j+D*.03,q[1]+T*j+I*.03,k,T,h.doorway.width*.48,.05,w+.02,C-.02),Ut(p,q[0]+k*(F*.08)+D*.065,q[1]+T*(F*.08)+I*.065,k,T,.025,.035,w+.95,w+1.15)}const W=(F,j)=>{const[N,Y]=z(c,l,F);return[N+D*(M*.5),Y+I*(M*.5),w+j]};{const[F,j,N]=W(5.5,1.93);To(t.base.ironBlack,t.base.ceramicWhite,o,F,j,k,T,D,I,N,.71,.95)}{const[F,j,N]=W(7.6,1.69);To(t.disabledBlue,t.base.ceramicWhite,o,F,j,k,T,D,I,N,.48,.48)}{const[F,j,N]=W(8.9,1.28);Ut(f,F+D*.09,j+I*.09,k,T,.37,.18,N-.38,N+.38),Ut(d,F+D*.185,j+I*.185,k,T,.16,.02,N+.04,N+.24);const[Y,Q,ot]=W(8.95,2.06);To(t.base.ceramicWhite,t.base.lifeRing,o,Y,Q,k,T,D,I,ot,.24,.32)}{const[F,j,N]=W(3.24,1.97);Ut(m,F+D*.06,j+I*.06,k,T,.3,.12,N-.23,N+.23),Ut(f,F+D*.115,j+I*.115,k,T,.2,.02,N-.15,N+.15)}{const[F,j]=z(c,l,9.1);Ut(e,F+D*(M*.5+.25),j+I*(M*.5+.25),k,T,1,.5,w-.25,w+.45,w),Ut(o(t.base.soil),F+D*(M*.5+.25),j+I*(M*.5+.25),k,T,.86,.36,w+.41,w+.46)}}{const b=Math.min(rt(l[0],l[1]),rt(i[0],i[1]));pe(e,l,i,M,b-.3,y,b-.3,y,w,e,n),Ge(e,l,i,M+.06,y,y,.07)}{const b=rt(c[0],c[1]),k=rt(v[0],v[1]);pe(e,c,v,M,b-.3,y,k-.3,y,w,n,e),Ge(e,c,v,M+.06,y,y,.07)}{const b=x[0]-i[0],k=x[1]-i[1],T=Math.hypot(b,k),D=b/T,I=k/T,E=-I,P=D,C=[i[0]+E*.16,i[1]+P*.16],G=[x[0]+E*.16,x[1]+P*.16];pe(n,C,G,.06,w-.05,Math.min(y,xo(co.wall.top)),w-.05,Math.min(y,xo(co.wall.top)),w,n,n);const[L,q]=Fe(-.75,-.2);To(t.base.ironBlack,t.base.ceramicWhite,o,L,q,D,I,E,P,w+1.45,.7,.68)}{const b=Math.hypot(g[0]-x[0],g[1]-x[1]),k=(g[0]-x[0])/b,T=(g[1]-x[1])/b,D=T,I=-k,E=Math.min(rt(x[0],x[1]),rt(g[0],g[1])),P=h.streetDoor,C=Math.max(.02,P.at-P.width*.5),G=Math.min(b-.02,P.at+P.width*.5),L=z(x,g,C),q=z(x,g,G),W=E+P.height;C>.05&&pe(e,x,L,M,E-.3,y,E-.3,y,w,e,n),b-G>.05&&pe(e,q,g,M,E-.3,y,E-.3,y,w,e,n),pe(e,L,q,M,W,y,W,y,w,e,n),Ge(e,x,g,M+.06,y,y,.07);const F=z(x,g,P.at);Ut(u,F[0],F[1],k,T,P.width,.08,E-.05,W),Ut(r,F[0]+D*(M*.5+.04),F[1]+I*(M*.5+.04),k,T,P.width+.1,.06,E+.02,W+.02);for(let Q=-3;Q<=3;Q++){const ot=Q*(P.width/7);Ut(a,F[0]+k*ot+D*(M*.5+.075),F[1]+T*ot+I*(M*.5+.075),k,T,.03,.018,E+.04,W)}const j=[x[0]-k*1.65+D*(M*.5+.09),x[1]-T*1.65+I*(M*.5+.09)],N=[g[0]-k*.35+D*(M*.5+.09),g[1]-T*.35+I*(M*.5+.09)];pe(u,j,N,.14,W+.02,W+.14);for(const Q of[-.52,.52])Ut(p,F[0]+k*Q+D*(M*.5+.08),F[1]+T*Q+I*(M*.5+.08),k,T,.09,.08,W-.04,W+.09);const Y=z(x,g,1.9);Ut(m,Y[0]+D*(M*.5+.04),Y[1]+I*(M*.5+.04),k,T,.14,.08,E+1.15,E+1.38),Ut(u,Y[0]+D*(M*.5+.07),Y[1]+I*(M*.5+.07),k,T,.16,.14,E+2.38,E+2.52)}{const b=c,k=[-41.6,30.35],T=rt(b[0],b[1]),D=rt(k[0],k[1]),I=2.05,E=1.55;pe(e,b,k,.24,T-.3,T+I,D-.3,D+E,Math.min(T,D)),Ge(e,b,k,.3,T+I,D+E,.07);const P=k[0]-b[0],C=k[1]-b[1],G=Math.hypot(P,C),L=P/G,q=C/G,W=-q,F=L,j=o(t.base.pot),N=o(t.base.soil),Y=o(t.leaf);Y.seed=.65;for(let Q=0;Q<5;Q++){const ot=.14+Q*.18,at=mt(b[0],k[0],ot)+W*.2,Ct=mt(b[1],k[1],ot)+F*.2,_t=rt(at,Ct)+1.05+Q%2*.26;Ut(j,at,Ct,L,q,.2,.16,_t-.16,_t-.04),Ut(j,at,Ct,L,q,.26,.2,_t-.04,_t+.06),Ut(N,at,Ct,L,q,.21,.15,_t+.04,_t+.08),Ut(Y,at+W*.02,Ct+F*.02,L,q,.24,.18,_t+.07,_t+.24)}}}function o3(t,o){const e=o(t.plaster),n=o(t.base.roof),s=o(t.maroonMetal),r=o(t.base.ironBlack),a=o(t.base.ironGreen),u=o(t.greyBin),p=o(t.base.steel),f=o(t.base.timberDark),d=o(t.base.timberBench),m=o(t.base.painted),h=Le.recess.points,c=xo(Le.recess.top);for(let l=0;l+1<h.length;l++){const i=h[l],v=h[l+1],x=rt(i[0],i[1]),g=rt(v[0],v[1]);pe(e,i,v,Le.recess.thickness,x-.3,c,g-.3,c,Math.min(x,g)),Ge(e,i,v,Le.recess.thickness+.06,c,c,.07)}{const l=h[0],i=h[1],v=i[0]-l[0],x=i[1]-l[1],g=Math.hypot(v,x),w=v/g,y=x/g,M=y,S=-w,z=[l[0]+w*.65+M*.34,l[1]+y*.65+S*.34],b=[i[0]-w*.75+M*.34,i[1]-y*.75+S*.34],k=rt(z[0],z[1])+.12,T=rt(b[0],b[1])+.12,D=.44;pe(e,z,b,.42,k-.3,k+D,T-.3,T+D,Math.min(k,T)),Ge(e,z,b,.5,k+D,T+D,.07);for(const I of[.16,.22]){const E=l[0]+w*.155+M*I,P=l[1]+y*.155+S*I;bt(m,Y0(E,k-.1,P),Y0(E,c-.04,P),.02,.02,8)}}{const l=Le.buildings[0],i=l.ring,v=xo(l.top),x=No(i),[g,w]=Xs(i),y=rt(g,w)+.12;yo(e,e,i,x-.3,v,[],y);const M=_o(Ho(i),!0),S=M.map(([ot,at])=>{const Ct=ot-g,qt=at-w,_t=Math.hypot(Ct,qt)||1;return[ot+Ct/_t*.18,at+qt/_t*.18]}),z=M.map(([ot,at])=>[mt(ot,g,.32),mt(at,w,.32)]);yo(n,n,S,v-.06,v+.05);for(let ot=0;ot<S.length;ot++){const at=(ot+1)%S.length;n.quad(c0(S[at][0],v+.05,S[at][1]),c0(S[ot][0],v+.05,S[ot][1]),c0(z[ot][0],v+.24,z[ot][1]),c0(z[at][0],v+.24,z[at][1]))}n.horizontal(z,v+.24,!0);const b=i[3],k=i[2],T=k[0]-b[0],D=k[1]-b[1],I=Math.hypot(T,D),E=T/I,P=D/I,C=P,G=-E,L=Math.min(rt(b[0],b[1]),rt(k[0],k[1]))+.12,q=(ot,at,Ct,qt)=>{const _t=b[0]+E*ot,t0=b[1]+P*ot,p0=Math.min(L+Ct,v-.16);Ut(r,_t+C*.02,t0+G*.02,E,P,at+.08,.05,L,p0+.04,L),Ut(s,_t+C*.036,t0+G*.036,E,P,at,.04,L+.02,p0,L),qt&&Ut(r,_t+C*.058,t0+G*.058,E,P,.03,.02,L+.02,p0),To(t.base.ironBlack,t.yellowBin,o,_t+E*(at*.26)+C*.055,t0+P*(at*.26)+G*.055,E,P,C,G,(L+p0)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const W=i[0],F=i[1],j=1.15,N=8,Y=[.06,.35,.65,.94],Q=[];for(const ot of Y){const at=[mt(b[0],k[0],ot),mt(b[1],k[1],ot)],Ct=[mt(W[0],F[0],ot),mt(W[1],F[1],ot)],qt=[];for(let _t=0;_t<=N;_t++){const t0=_t/N,p0=v+.1+Math.sin(t0*Math.PI)*j;qt.push(Y0(mt(at[0],Ct[0],t0),p0,mt(at[1],Ct[1],t0)))}Q.push(qt);for(let _t=0;_t<N;_t++)bt(a,qt[_t],qt[_t+1],.018,.018,6)}for(let ot=1;ot<N;ot++)for(let at=0;at+1<Q.length;at++)bt(a,Q[at][ot],Q[at+1][ot],.01,.01,5)}{const[l,i]=Le.serviceGate.points,v=Math.min(rt(l[0],l[1]),rt(i[0],i[1]))+.12,x=v+Le.serviceGate.height,g=i[0]-l[0],w=i[1]-l[1],y=Math.hypot(g,w),M=g/y,S=w/y,z=S,b=-M,k=(l[0]+i[0])*.5,T=(l[1]+i[1])*.5;Ut(u,k,T,M,S,y,.08,v-.2,x),Ut(r,k+z*.045,T+b*.045,M,S,.035,.025,v,x),Ut(p,k+z*.045,T+b*.045,M,S,y+.06,.03,x-.05,x+.02)}{const l=Le.buildings[1],i=l.ring,v=xo(l.top),x=No(i),[g,w]=Xs(i),y=rt(g,w)+.12;yo(e,e,i,x-.3,v,[],y);const M=_o(Ho(i),!0);for(let L=0;L<M.length;L++)Ge(e,M[L],M[(L+1)%M.length],.24,v,v,.06);const S=i[3],z=i[2],b=z[0]-S[0],k=z[1]-S[1],T=Math.hypot(b,k),D=b/T,I=k/T,E=I,P=-D,C=(S[0]+z[0])*.5,G=(S[1]+z[1])*.5;Ut(r,C+E*.02,G+P*.02,D,I,.86,.04,y+.4,v-.25),Ut(u,C+E*.036,G+P*.036,D,I,.78,.03,y+.44,v-.29)}{const[l,i]=Le.slattedGate.points,v=rt(l[0],l[1]),x=rt(i[0],i[1]),g=Le.slattedGate.height,w=i[0]-l[0],y=i[1]-l[1],M=Math.hypot(w,y),S=w/M,z=y/M,b=z,k=-S;pe(f,l,i,.08,v-.3,v+g,x-.3,x+g);const T=4;for(let I=0;I<=T;I++){const E=I/T,P=mt(l[0],i[0],E),C=mt(l[1],i[1],E),G=mt(v,x,E);Ut(r,P,C,S,z,.09,.14,G-.3,G+g+.04)}const D=15;for(let I=0;I<D;I++){const E=.12+I/D*(g-.2),P=[l[0]+b*.055,l[1]+k*.055],C=[i[0]+b*.055,i[1]+k*.055];pe(d,P,C,.03,v+E,v+E+.09,x+E,x+E+.09)}}}function s3(t,o){const e=o(t.plaster),n=o(t.base.stuccoWarm),s=o(t.base.roof),r=o(t.base.terracotta),a=o(t.sandstone),u=o(t.concrete),p=o(t.base.ironBlack),f=o(t.base.steel),d=o(t.base.glass),m=o(t.base.timberDark),h=Ua.buildings,c=w=>h.find(y=>y.id===w),l=Le.hotelWing.ring,i=xo(Le.hotelWing.top),v=No(l);yo(e,s,l,v-.35,i,[],v);{const w=l[2],y=l[1],M=y[0]-w[0],S=y[1]-w[1],z=Math.hypot(M,S),b=M/z,k=S/z,T=-k,D=b;Ut(r,(w[0]+y[0])*.5+T*.08,(w[1]+y[1])*.5+D*.08,b,k,z+.2,.24,i-.14,i+.08);{const E=[w[0]+b*6+T*.14,w[1]+k*6+D*.14],P=[w[0]+b*27+T*.14,w[1]+k*27+D*.14],C=rt(E[0],E[1]),G=rt(P[0],P[1]);pe(a,E,P,.26,C-.3,C+.72,G-.3,G+.72,Math.min(C,G)),Ge(u,E,P,.32,C+.72,G+.72,.05)}const I=Q1.features.find(E=>E.id==="picasso-stone-plinth");if(I){const[E,P]=I.points,C=rt(E[0],E[1]),G=rt(P[0],P[1]);pe(a,E,P,.24,C-.3,C+I.height,G-.3,G+I.height,Math.min(C,G)),Ge(u,E,P,.3,C+I.height,G+I.height,.05)}{const E=Q1.ramp.ring,P=No(E),C=P+Q1.ramp.rise,G=E[0],L=E[1],q=E[3],W=4;for(let N=0;N<W;N++){const Y=N/W,Q=(N+1)/W,ot=mt(P+.16,C,Q),at=[mt(G[0],L[0],Y),mt(G[1],L[1],Y)],Ct=[mt(G[0],L[0],Q),mt(G[1],L[1],Q)],qt=[mt(q[0],E[2][0],Q),mt(q[1],E[2][1],Q)],_t=[mt(q[0],E[2][0],Y),mt(q[1],E[2][1],Y)];Ze(u,[c0(at[0],ot,at[1]),c0(_t[0],ot,_t[1]),c0(qt[0],ot,qt[1]),c0(Ct[0],ot,Ct[1])],0,P-.25)}const F=Y0(G[0],P+.96,G[1]),j=Y0(L[0],C+.96,L[1]);bt(p,F,j,.02,.02,8),bt(p,Y0(G[0],P+.52,G[1]),Y0(L[0],C+.52,L[1]),.014,.014,6);for(let N=0;N<=3;N++){const Y=N/3,Q=mt(G[0],L[0],Y),ot=mt(G[1],L[1],Y),at=mt(P,C,Y);bt(p,Y0(Q,at-.1,ot),Y0(Q,at+.96,ot),.018,.018,6)}}for(const E of[9.5,13.5,17.5,21.5,25.5]){const P=w[0]+b*E,C=w[1]+k*E,G=i-1.18,L=1.24,q=1.18;Ut(p,P+T*.025,C+D*.025,b,k,L,.05,G-q*.5,G+q*.5);for(let W=0;W<=4;W++){const F=mt(-L*.5,L*.5,W/4);Ut(e,P+b*F+T*.055,C+k*F+D*.055,b,k,.075,.07,G-q*.5-.04,G+q*.5+.04);const j=mt(-q*.5,q*.5,W/4);Ut(e,P+T*.055,C+D*.055,b,k,L+.08,.07,G+j-.038,G+j+.038)}}}const x=c("6465301UF1366N_part2");if(x){const w=x.ring,y=No(w),M=xo(3.15);yo(e,e,w,y-.35,M,[],y);const S=_o(Ho(w),!0),[z,b]=Xs(S),k=S.map(([I,E])=>{const P=I-z,C=E-b,G=Math.hypot(P,C)||1;return[I+P/G*.34,E+C/G*.34]});yo(e,u,k,M-.18,M+.06);const T=w[7],D=w[0];bt(f,Y0(T[0],M+.95,T[1]),Y0(D[0],M+.95,D[1]),.02,.02,6);for(let I=0;I<=5;I++){const E=I/5,P=mt(T[0],D[0],E),C=mt(T[1],D[1],E);bt(f,Y0(P,M,C),Y0(P,M+.95,C),.016,.016,6)}}const g=c("6465301UF1366N_part4");if(g){const w=g.ring,y=No(w),M=xo(12.8);yo(n,u,w,y-.4,M,[],y);const S=_o(Ho(w),!0);for(let F=0;F<S.length;F++){const j=S[F],N=S[(F+1)%S.length];pe(e,j,N,.32,M-.05,M+.55),Ge(r,j,N,.4,M+.55,M+.55,.08)}const z=[-20.86,10.89],b=[11.55,48.76],k=b[0]-z[0],T=b[1]-z[1],D=Math.hypot(k,T),I=k/D,E=T/D,P=-E,C=I,G=[xo(4.1),xo(6.95),xo(9.8)],L=1.45,q=11,W=(D-2)/q;for(const F of G){const j=(z[0]+b[0])*.5+P*(L*.5),N=(z[1]+b[1])*.5+C*(L*.5);Ut(e,j,N,I,E,D-.4,L,F-.22,F);const Y=F+.08,Q=F+1.02,ot=z[0]+I*.35+P*(L-.06),at=z[1]+E*.35+C*(L-.06),Ct=b[0]-I*.35+P*(L-.06),qt=b[1]-E*.35+C*(L-.06);bt(p,Y0(ot,Q,at),Y0(Ct,Q,qt),.024,.024,6),bt(p,Y0(ot,Y,at),Y0(Ct,Y,qt),.018,.018,6);const _t=Math.floor((D-.7)/.36);for(let t0=0;t0<=_t;t0++){const p0=t0/_t,q0=mt(ot,Ct,p0),J0=mt(at,qt,p0),W0=t0%11===0?.022:.011;bt(p,Y0(q0,F,J0),Y0(q0,Q,J0),W0,W0,4)}for(let t0=0;t0<=q;t0++){const p0=1+t0*W,q0=z[0]+I*p0+P*(L*.48),J0=z[1]+E*p0+C*(L*.48);if(Ut(e,q0,J0,I,E,.18,L*.92,F,F+2.65),t0<q){const W0=1+(t0+.5)*W,$t=z[0]+I*W0,y0=z[1]+E*W0,_0=W*.68;Ut(d,$t+P*.03,y0+C*.03,I,E,_0,.05,F+.02,F+2.22),Ut(m,$t+P*.05,y0+C*.05,I,E,_0+.08,.06,F+2.2,F+2.28);for(const re of[-.5,0,.5])Ut(m,$t+I*(re*_0)+P*.052,y0+E*(re*_0)+C*.052,I,E,.06,.06,F+.02,F+2.22)}}}Ut(e,(z[0]+b[0])*.5+P*(L*.52),(z[1]+b[1])*.5+C*(L*.52),I,E,D-.2,L+.1,M-.24,M)}}function n3(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=o(t.base.ironBlack),r=o(t.base.steel),a=o(t.base.painted),u=o(t.base.timberDark),p=o(t.base.awning);{const[f,d]=Ss.tower.centre,m=Ss.tower.turn*Math.PI/180,h=Math.cos(m),c=Math.sin(m),l=xo(Ss.tower.top),i=rt(f,d),v=i-.35,x=2.7*.5,g=2.15*.5,w=(P,C,G)=>[f+P*h-C*c,G,d+P*c+C*h],y=[[-1,-1],[1,-1],[1,1],[-1,1]],M=y.map(([P,C])=>w(P*x,C*x,v)),S=y.map(([P,C])=>w(P*g,C*g,l));for(let P=0;P<4;P++){const C=(P+1)%4;e.quadUV(M[C],M[P],S[P],S[C],[0,v-i],[2.7,v-i],[2.42,l-i],[.28,l-i])}e.quad(S[0],S[3],S[2],S[1]),e.quad(M[0],M[1],M[2],M[3]),Ut(e,f,d,h,c,2.28,2.28,l-.16,l+.06);const z=l-1.55,b=l-.35,k=((z+b)*.5-v)/(l-v),T=mt(x,g,k),D=[{nx:c,nz:-h,tx:h,tz:c},{nx:h,nz:c,tx:-c,tz:h},{nx:-c,nz:h,tx:-h,tz:-c},{nx:-h,nz:-c,tx:c,tz:-h}];for(const P of D)for(const C of[-.36,0,.36]){const G=f+P.nx*(T+.012)+P.tx*C,L=d+P.nz*(T+.012)+P.tz*C;Ut(e,G-P.nx*.008,L-P.nz*.008,P.tx,P.tz,.18,.04,z-.03,b+.03),Ut(s,G+P.nx*.01,L+P.nz*.01,P.tx,P.tz,.12,.035,z,b)}const I=l+2.85;Ut(r,f,d,h,c,.24,.24,l+.04,l+.12),bt(r,Y0(f,l+.06,d),Y0(f,I,d),.032,.018,8);const E=(P,C,G,L,q)=>{const W=-G,F=C;bt(r,Y0(f-C*L*.4,P,d-G*L*.4),Y0(f+C*L*.6,P,d+G*L*.6),.014,.012,6);for(let j=0;j<q;j++){const N=j/(q-1),Y=f+C*mt(-L*.38,L*.56,N),Q=d+G*mt(-L*.38,L*.56,N),ot=mt(.44,.19,N);bt(r,Y0(Y-W*ot,P,Q-F*ot),Y0(Y+W*ot,P,Q+F*ot),.009,.009,5)}};E(l+1.88,h,c,1.35,6),E(l+2.58,-c,h,1.05,5)}{const f=Vn.ninetyMiles,d=f.ring,m=xo(f.top),h=No(d);yo(e,e,d,h-.35,m,[],h);const c=_o(Ho(d),!0);for(let P=0;P<c.length;P++){const C=c[P],G=c[(P+1)%c.length];Ge(e,C,G,.28,m,m,.08)}const l=d[0],i=d[1],v=i[0]-l[0],x=i[1]-l[1],g=Math.hypot(v,x),w=v/g,y=x/g,[M,S]=Xs(d);let z=x/g,b=-v/g;((l[0]+i[0])*.5-M)*z+((l[1]+i[1])*.5-S)*b<0&&(z=-z,b=-b);const k=Vn.sign,T=l[0]+w*k.along,D=l[1]+y*k.along;To(t.base.painted,t.base.ironBlack,o,T,D,w,y,z,b,m-k.below-k.height*.5,k.width,k.height,.04);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],E=[2.45,2.2,2];for(let P=0;P+1<I.length;P++){const C=I[P],G=I[P+1],L=rt(C[0],C[1]),q=rt(G[0],G[1]),W=E[P];pe(e,C,G,.26,L-.3,L+W,q-.3,q+W,Math.min(L,q)),Ge(e,C,G,.32,L+W,q+W,.07);const F=G[0]-C[0],j=G[1]-C[1],N=Math.hypot(F,j),Y=F/N,Q=j/N,ot=Q,at=-Y,Ct=(C[0]+G[0])*.5,qt=(C[1]+G[1])*.5,_t=(L+q)*.5;if(P===0){Ut(s,Ct+ot*.13,qt+at*.13,Y,Q,1.35,.05,_t,_t+2.05),Ut(a,Ct+ot*.15,qt+at*.15,Y,Q,1.25,.04,_t+.02,_t+2);const t0=[Ct-Y*1.4+ot*.14,qt-Q*1.4+at*.14],p0=[Ct+Y*1.4+ot*.14,qt+Q*1.4+at*.14],q0=[p0[0]+ot*.95,p0[1]+at*.95],J0=[t0[0]+ot*.95,t0[1]+at*.95];Ze(p,[c0(t0[0],_t+2.35,t0[1]),c0(p0[0],_t+2.35,p0[1]),c0(q0[0],_t+2,q0[1]),c0(J0[0],_t+2,J0[1])],.06)}else P===1&&(Ut(s,Ct+ot*.13,qt+at*.13,Y,Q,1.05,.05,_t,_t+1.9),Ut(u,Ct+ot*.15,qt+at*.15,Y,Q,.96,.04,_t+.02,_t+1.86))}}{const f=Vn.gardenWall,d=f.points;for(let m=0;m+1<d.length;m++){const h=d[m],c=d[m+1],l=rt(h[0],h[1]),i=rt(c[0],c[1]);pe(e,h,c,f.thickness,l-.3,l+f.height,i-.3,i+f.height,Math.min(l,i)),Ge(e,h,c,f.thickness+.06,l+f.height,i+f.height,.07)}for(const m of[d[0],d[d.length-1]]){const h=rt(m[0],m[1]);Ut(e,m[0],m[1],1,0,.34,.34,h-.3,h+f.height+.12,h),Ut(n,m[0],m[1],1,0,.4,.4,h+f.height+.12,h+f.height+.18)}}}function a3(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=o(t.concrete),r=o(t.sandstone),a=o(t.base.ironGreen),u=o(t.base.ironBlack),p=o(t.base.painted);{const f=Ss.eastTerrace,d=f.ring,m=[d[2],d[1],d[0]];for(let G=0;G+1<m.length;G++){const L=m[G],q=m[G+1],W=Math.hypot(q[0]-L[0],q[1]-L[1]),F=Math.max(1,Math.round(W/5));for(let j=0;j<F;j++){const N=[mt(L[0],q[0],j/F),mt(L[1],q[1],j/F)],Y=[mt(L[0],q[0],(j+1)/F),mt(L[1],q[1],(j+1)/F)],Q=rt(N[0],N[1]),ot=rt(Y[0],Y[1]);pe(e,N,Y,f.wallThickness,Q-.3,Q+f.wallHeight,ot-.3,ot+f.wallHeight,Math.min(Q,ot)),Ge(n,N,Y,f.wallThickness+.08,Q+f.wallHeight,ot+f.wallHeight,.07)}}const h=No(d);yo(s,s,d,h-.3,h+.14);const c=Ua.buildings.find(G=>G.id==="6465801UF1366N_part3"),l=d[3],i=d[4],x=(rt(l[0],l[1])+rt(i[0],i[1]))*.5+3.6;if(c){const G=No(c.ring);yo(e,e,c.ring,G-.35,x,[],G)}const g=i[0]-l[0],w=i[1]-l[1],y=Math.hypot(g,w),M=g/y,S=w/y,z=-S,b=M,k=1.8,T=.2,D=[l[0]-M*.2,l[1]-S*.2],I=[i[0]+M*.2,i[1]+S*.2],E=[I[0]+z*k,I[1]+b*k],P=[D[0]+z*k,D[1]+b*k];Ze(e,[c0(D[0],x,D[1]),c0(P[0],x,P[1]),c0(E[0],x,E[1]),c0(I[0],x,I[1])],T);const C=x-T;for(let G=.9;G<=y-.5;G+=2.6){const L=[l[0]+M*G-z*.08,l[1]+S*G-b*.08],q=[l[0]+M*G+z*(k-.14),l[1]+S*G+b*(k-.14)];pe(e,L,q,.22,C-.34,C+.02,C-.22,C+.02)}}{const f=rr.points,d=1.95,m=rr.thickness;for(let h=0;h+1<f.length;h++){const c=f[h],l=f[h+1],i=l[0]-c[0],v=l[1]-c[1],x=Math.hypot(i,v),g=i/x,w=v/x,y=w,M=-g,S=Math.max(2,Math.round(x/4.4));for(let z=0;z<S;z++){const b=[mt(c[0],l[0],z/S),mt(c[1],l[1],z/S)],k=[mt(c[0],l[0],(z+1)/S),mt(c[1],l[1],(z+1)/S)],D=rt((b[0]+k[0])*.5,(b[1]+k[1])*.5)+d,I=Math.min(rt(b[0],b[1]),rt(k[0],k[1]));pe(e,b,k,m,I-.3,D,I-.3,D,I),Ge(e,b,k,m+.06,D,D,.07);const E=rt(b[0],b[1]);Ut(e,b[0]+y*.1,b[1]+M*.1,g,w,.38,m+.22,E-.3,D+.08,E),Ut(e,b[0]+y*.1,b[1]+M*.1,g,w,.44,m+.28,D+.08,D+.14)}if(h===f.length-2){const z=rt(l[0],l[1]);Ut(e,l[0]+y*.08,l[1]+M*.08,g,w,.4,m+.2,z-.3,z+d+.1,z)}if(h===1){const z=[mt(c[0],l[0],.42),mt(c[1],l[1],.42)],b=rt(z[0],z[1])+.12,k=1.48,T=1.76;Ut(u,z[0]+y*(m*.5+.01),z[1]+M*(m*.5+.01),g,w,k+.08,.04,b-.04,b+T+.04);for(const D of[-1,1]){Ut(p,z[0]+g*(D*k*.25)+y*(m*.5+.025),z[1]+w*(D*k*.25)+M*(m*.5+.025),g,w,k*.47,.04,b,b+T);for(const I of[.35,1.4])Ut(u,z[0]+g*(D*k*.4)+y*(m*.5+.05),z[1]+w*(D*k*.4)+M*(m*.5+.05),g,w,.22,.016,b+I,b+I+.035)}}}}{const f=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],d=.9,m=1.42;for(let h=0;h+1<f.length;h++){const c=f[h],l=f[h+1],i=rt(c[0],c[1]),v=rt(l[0],l[1]),x=Math.min(i,v);pe(r,c,l,.32,i-.35,i+d,v-.35,v+d,x),Ge(s,c,l,.38,i+d,v+d,.06);const g=Math.hypot(l[0]-c[0],l[1]-c[1]),w=i+d+.06+m,y=v+d+.06+m,M=i+d+.14,S=v+d+.14;bt(a,Y0(c[0],w,c[1]),Y0(l[0],y,l[1]),.022,.022,6),bt(a,Y0(c[0],M,c[1]),Y0(l[0],S,l[1]),.018,.018,6);const z=Math.max(1,Math.round(g/2.2));for(let k=0;k<=z;k++){const T=k/z,D=mt(c[0],l[0],T),I=mt(c[1],l[1],T),E=mt(i+d+.04,v+d+.04,T),P=mt(w+.04,y+.04,T);Ut(a,D,I,1,0,.055,.055,E,P)}const b=Math.max(2,Math.floor(g/.15));for(let k=1;k<b;k++){const T=k/b,D=mt(c[0],l[0],T),I=mt(c[1],l[1],T),E=mt(M,S,T),P=mt(w,y,T);bt(a,Y0(D,E,I),Y0(D,P,I),.01,.01,4)}}}}function r3(t,o){const e=o(t.plaster),n=o(t.base.stuccoWarm),s=o(t.base.roof),r=o(t.base.terracotta),a=o(t.concrete),u=o(t.base.glass),p=o(t.base.timberDark),f=o(t.base.timber),d=o(t.azulejo),m=Ua.buildings;for(const h of m){if(!h.floors||h.floors<=0||!h.ring||h.ring.length<3||Ol.has(h.id)||Xl.has(h.id))continue;const c=Ho(h.ring);if(c.length<3||Math.abs(Bo(c))<1)continue;const[l,i,v,x]=Za(c),[g,w]=Xs(c);if(g<-118||v<-118||l>44||x<-85||i>106)continue;const y=No(c),M=rt(g,w),S=h.floors>=5,z=h.id==="6364501UF1366S_part5",b=h.id==="6365201UF1366N_part2",k=S?Oe(h.floors,5,11)*3.05:h.floors===1?3.25:6.15,T=M+k;if(yo(S?n:e,S?a:z?e:s,c,y-.45,T,h.holes??[],y),S){const I=_o(c,!0);for(let E=0;E<I.length;E++){const P=I[E],C=I[(E+1)%I.length];pe(e,P,C,.34,T-.05,T+.7);const G=C[0]-P[0],L=C[1]-P[1],q=Math.hypot(G,L);if(q<4)continue;const W=G/q,F=L/q,j=L/q,N=-G/q,Y=Math.min(h.floors,10);for(let Q=1;Q<Y;Q++){const ot=M+Q*3.05;Ut(e,(P[0]+C[0])*.5+j*.25,(P[1]+C[1])*.5+N*.25,W,F,q-.8,.5,ot-.14,ot+.08);for(let at=2;at<q-1.8;at+=3.8)Ut(u,P[0]+W*at+j*.03,P[1]+F*at+N*.03,W,F,2.1,.05,ot+.15,ot+2.15)}}}else{const I=_o(c,!0);if(z)for(let E=0;E<I.length;E++){const P=I[E],C=I[(E+1)%I.length];pe(e,P,C,.28,T-.05,T+.32),Ge(e,P,C,.34,T+.32,T+.32,.07)}else Kl(s,r,c,T,h.holes??[]);for(let E=0;E<I.length;E++){if(z&&(E===4||E===19)||b&&(E===0||E===6))continue;const P=I[E],C=I[(E+1)%I.length],G=C[0]-P[0],L=C[1]-P[1],q=Math.hypot(G,L);if(q<3.6)continue;const W=(P[0]+C[0])*.5,F=(P[1]+C[1])*.5;if(W<-122||W>34||F<-75||F>92)continue;const j=G/q,N=L/q,Y=L/q,Q=-G/q,ot=rt(W,F),at=Math.min(3,Math.max(1,Math.floor((q-1.2)/3.4)));for(let Ct=0;Ct<at;Ct++){const qt=(Ct+.5)/at,_t=mt(P[0],C[0],qt),t0=mt(P[1],C[1],qt),p0=rt(_t,t0);_r(t,o,_t,t0,j,N,Y,Q,p0+1.05,1.05,1.2,!0),h.floors>=2&&_r(t,o,_t,t0,j,N,Y,Q,p0+3.95,1.05,1.2,!0)}q>5&&E===0&&To(t.base.timberDark,t.base.ceramicWhite,o,P[0]+j*.75,P[1]+N*.75,j,N,Y,Q,ot+1.55,.24,.18,.025)}if(b){const E=xn.southGableWall,[P,C]=E.wallStart,[G,L]=E.wallEnd,q=G-P,W=L-C,F=Math.hypot(q,W)||1,j=q/F,N=W/F,Y=W/F,Q=-q/F,ot=o(t.base.ironBlack),at=o(t.base.painted),Ct=o(t.base.steel),qt=E.window,_t=mt(P,G,qt.t),t0=mt(C,L,qt.t),p0=rt(_t,t0),q0=qt.width*.5,J0=p0+qt.sillHeight,W0=p0+qt.springHeight,$t=qt.archTopHeight-qt.springHeight,y0=10;for(let Ft=0;Ft<y0;Ft++){const T0=-q0+qt.width*Ft/y0,O0=-q0+qt.width*(Ft+1)/y0,Yt=(T0+O0)*.5,Ot=O0-T0+.004,l0=Yt/q0,$=W0+$t*Math.sqrt(Math.max(0,1-l0*l0));Ut(u,_t+j*Yt+Y*.015,t0+N*Yt+Q*.015,j,N,Ot,.03,J0+.01,$);const X=q0+.07,nt=Yt/X,ut=W0+($t+.08)*Math.sqrt(Math.max(0,1-nt*nt));Ut(e,_t+j*Yt+Y*.025,t0+N*Yt+Q*.025,j,N,Ot+.012,.05,$,ut)}Ut(e,_t+Y*.045,t0+Q*.045,j,N,qt.width+.14,.09,J0-.05,J0+.01);const _0=qt.grilleDepth,re=W0+.04;for(let Ft=0;Ft<qt.verticalBars;Ft++){const T0=mt(-q0,q0,Ft/(qt.verticalBars-1)),O0=_t+j*T0+Y*_0,Yt=t0+N*T0+Q*_0;bt(ot,Y0(O0,J0+.01,Yt),Y0(O0,re,Yt),.01,.01,6)}for(let Ft=0;Ft<qt.horizontalBars;Ft++){const T0=mt(J0+.06,re-.06,Ft/(qt.horizontalBars-1));bt(ot,Y0(_t-j*(q0+.015)+Y*_0,T0,t0-N*(q0+.015)+Q*_0),Y0(_t+j*(q0+.015)+Y*_0,T0,t0+N*(q0+.015)+Q*_0),.011,.011,6)}for(const Ft of[-1,1])for(const T0 of[J0+.12,re-.1]){const O0=_t+j*(Ft*q0),Yt=t0+N*(Ft*q0);bt(ot,Y0(O0,T0,Yt),Y0(O0+Y*_0,T0,Yt+Q*_0),.009,.009,5)}{const Ft=mt(P,G,.91),T0=mt(C,L,.91),O0=rt(Ft,T0),Yt=O0+.44,Ot=O0+1.04;Ut(at,Ft+Y*.011,T0+Q*.011,j,N,.44,.022,Yt-.01,Ot+.01),Ut(ot,Ft+Y*.014,T0+Q*.014,j,N,.38,.024,Yt+.025,Ot-.025),Ut(at,Ft+Y*.018,T0+Q*.018,j,N,.35,.028,Yt+.038,Ot-.038),Ut(Ct,Ft-j*.12+Y*.033,T0-N*.12+Q*.033,j,N,.03,.01,(Yt+Ot)*.5-.028,(Yt+Ot)*.5+.028)}{const Ft=E.downpipe,T0=mt(P,G,Ft.t)+Y*Ft.offsetFromWall,O0=mt(C,L,Ft.t)+Q*Ft.offsetFromWall,Yt=rt(T0,O0);bt(at,Y0(T0,Yt+Ft.bottomHeight,O0),Y0(T0,Yt+Ft.topHeight,O0),Ft.radius,Ft.radius,10),bt(at,Y0(T0,Yt+Ft.topHeight-.1,O0),Y0(T0,Yt+Ft.topHeight+.02,O0),Ft.radius*1.15,Ft.radius*1.55,10);for(const Ot of[.14,.52,.88]){const l0=Yt+mt(Ft.bottomHeight,Ft.topHeight,Ot);bt(at,Y0(T0,l0-.015,O0),Y0(T0,l0+.015,O0),Ft.radius*1.18,Ft.radius*1.18,10)}}}}}{const h=[-62.95,53.61],c=[-49.77,45.71],l=c[0]-h[0],i=c[1]-h[1],v=Math.hypot(l,i),x=l/v,g=i/v,w=g,y=-x,M=mt(h[0],c[0],.74),S=mt(h[1],c[1],.74),z=rt(M,S),b=2.6,k=.65,T=z+2.05,D=1;for(const E of[-1,1]){const P=M+x*(E*(D+.24))+w*(k*.5),C=S+g*(E*(D+.24))+y*(k*.5);Ut(e,P,C,x,g,.48,k,z-.3,z+3.15,z)}const I=10;for(let E=0;E<I;E++){const P=mt(-D,D,E/I),C=mt(-D,D,(E+1)/I),G=(P+C)*.5,L=T+Math.sqrt(Math.max(0,D*D-G*G));Ut(e,M+x*G+w*(k*.5),S+g*G+y*(k*.5),x,g,C-P+.02,k,L,z+3.15,z)}{const E=[M-x*(b*.58)-w*.05,S-g*(b*.58)-y*.05],P=[M+x*(b*.58)-w*.05,S+g*(b*.58)-y*.05],C=[P[0]+w*(k+.28),P[1]+y*(k+.28)],G=[E[0]+w*(k+.28),E[1]+y*(k+.28)];Ze(s,[c0(E[0],z+3.38,E[1]),c0(P[0],z+3.38,P[1]),c0(C[0],z+3.06,C[1]),c0(G[0],z+3.06,G[1])],.1)}Ut(u,M+w*.06,S+y*.06,x,g,1.72,.05,z+.04,z+2.38),Ut(p,M+w*.09,S+y*.09,x,g,.07,.06,z+.04,z+2.38),Ut(p,M+w*.09,S+y*.09,x,g,1.8,.06,z+2.36,z+2.44);for(const E of[-1,1])Ut(p,M+x*(E*.88)+w*.09,S+g*(E*.88)+y*.09,x,g,.07,.06,z+.04,z+2.38);To(t.base.timberDark,t.base.ceramicWhite,o,M+w*k,S+y*k,x,g,w,y,z+2.95,1.95,.32,.035)}{const h=Ts.frame.origin,c=Ts.frame.toward,l=te(h,[c[0]-h[0],c[1]-h[1]]),i=(b,k)=>Z(l,b,-k),v=l.ax,x=l.az,g=.62,w=1.05,y=Ts.wall.thickness,M=Ts.wall.pierWidth,S=(b,k)=>{const[T,D]=i(b,k),I=rt(T,D);Ut(e,T,D,v,x,M,M,I-.28,I+w,I),Ut(e,T,D,v,x,M+.06,M+.06,I+w,I+w+.05)},z=(b,k,T,D,I,E)=>{const P=i(b,k),C=i(T,D);if(Math.hypot(C[0]-P[0],C[1]-P[1])<.15)return;const G=rt(P[0],P[1]),L=rt(C[0],C[1]);pe(e,P,C,E,G-.28,G+I,L-.28,L+I,Math.min(G,L)),Ge(e,P,C,E+.05,G+I,L+I,.05)};for(const b of Ts.patios){const k=b.kind==="verge",T=k?Ts.wall.vergeHeight:g,D=k?Ts.wall.vergeThickness:y,I="gate"in b&&Array.isArray(b.gate)?b.gate:null;if(I){const[E,P]=I;E-b.s0>.35&&z(b.s0,b.oFront,E-M*.4,b.oFront,T,D),b.s1-P>.35&&z(P+M*.4,b.oFront,b.s1,b.oFront,T,D),S(E,b.oFront),S(P,b.oFront);const C=i(E+M*.45,b.oFront),G=i(P-M*.45,b.oFront),L=Math.min(rt(C[0],C[1]),rt(G[0],G[1]));if(Math.hypot(G[0]-C[0],G[1]-C[1])>.3){pe(p,C,G,.045,L+.22,L+.29),pe(p,C,G,.045,L+.78,L+.85);const W=7;for(let F=0;F<W;F++){const j=(F+.5)/W,N=mt(C[0],G[0],j),Y=mt(C[1],G[1],j);Ut(f,N,Y,v,x,.065,.032,L+.06,L+.96)}}}else z(b.s0,b.oFront,b.s1,b.oFront,T,D);if(k||(S(b.s0,b.oFront),S(b.s1,b.oFront)),b.northWall&&z(b.s0,b.oFront,b.s0,b.oBack,g+.25,y),b.southWall&&z(b.s1,b.oFront,b.s1,b.oBack,g+.25,y),b.bench&&I){const E=I[0]>(b.s0+b.s1)*.5?b.s0+1.35:b.s1-1.35,[P,C]=i(E,b.oFront-.55),G=rt(P,C);Ut(e,P,C,v,x,1.15,.42,G-.22,G+.46,G),Ut(d,P,C,v,x,1.18,.44,G+.46,G+.5)}}}}function c3(t,o){Ql(t,o),t3(t,o),e3(t,o),o3(t,o),s3(t,o),n3(t,o),a3(t,o),r3(t,o)}const Rc=()=>b0({key:"e1-clay",surface:nc+`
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
}`});function tn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Wc(t,o,e,n,s,r,a,u,p){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,r,a,u,p):t.quadUV(o,s,n,e,r,p,u,a)}function mn(t,o,e,n,s,r,a,u,p,f){const d=kn(o,e,s);d[0]*f[0]+d[1]*f[1]+d[2]*f[2]>=0?t.quadUV(o,e,n,s,r,a,u,p):t.quadUV(o,s,n,e,r,p,u,a)}function ke(t,o,e,n){const[s,r,a,u]=o,f=(r[2]-s[2])*(u[0]-s[0])-(r[0]-s[0])*(u[2]-s[2])>=0?[s,r,a,u]:[s,u,a,r],d=Math.min(f[0][1],f[1][1],f[2][1],f[3][1]),m=n!==void 0?Math.min(n,d-.02):void 0;Ze(t,f,Math.max(.02,e),m)}function Lc(t,o,e,n,s,r,a){const u=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(u)<1e-8)return;const[p,f,d,m,h,c]=u>0?[o,e,n,s,r,a]:[o,n,e,s,a,r],l=kn(p,f,d),i=t.vertex(p,l,m[0],m[1]),v=t.vertex(f,l,h[0],h[1]),x=t.vertex(d,l,c[0],c[1]);t.tri(i,v,x)}function p1(t,o,e,n){if(t.length<3)return[];const s=[],r=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const u=t[a],p=t[(a+t.length-1)%t.length],f=r(u),d=r(p);if(f!==d){const m=u[o]-p[o],h=Math.abs(m)>1e-12?(e-p[o])/m:0,c=o===0?1:0,l=[0,0];l[o]=e,l[c]=p[c]+h*(u[c]-p[c]),s.push(l)}f&&s.push(u)}return s}function Je(t,o,e,n,s=[],r=(a,u)=>[a,u]){const a=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],u=a(o);if(u.length<3)return;const p=s.map(a).filter(i=>i.length>=3),f=[...u,...p.flat()],d=t1.triangulateShape(u.map(([i,v])=>new Te(i,v)),p.map(i=>i.map(([v,x])=>new Te(v,x)))),[m,h]=Za(u),c=Math.floor(m/e)*e,l=Math.floor(h/e)*e;for(const[i,v,x]of d){const g=[f[i],f[v],f[x]],w=Math.min(g[0][0],g[1][0],g[2][0]),y=Math.max(g[0][0],g[1][0],g[2][0]),M=Math.min(g[0][1],g[1][1],g[2][1]),S=Math.max(g[0][1],g[1][1],g[2][1]),z=Math.floor((w-c)/e),b=Math.floor((y-c)/e),k=Math.floor((M-l)/e),T=Math.floor((S-l)/e);for(let D=z;D<=b;D++){const I=c+D*e,E=I+e;let P=p1(g,0,I,!0);if(P=p1(P,0,E,!1),!(P.length<3))for(let C=k;C<=T;C++){const G=l+C*e,L=G+e;let q=p1(P,1,G,!0);if(q=p1(q,1,L,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],F=r(q[0][0],q[0][1]);for(let j=1;j+1<q.length;j++){const N=q[j],Y=q[j+1],Q=[N[0],n(N[0],N[1]),N[1]],ot=[Y[0],n(Y[0],Y[1]),Y[1]];Lc(t,W,Q,ot,F,r(N[0],N[1]),r(Y[0],Y[1]))}}}}}function qe(t,o,e,n,s,r,a,u,p,f){const d=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(r-s)/u));for(let h=0;h<d;h++){const c=mt(e,n,h/d),l=mt(e,n,(h+1)/d);for(let i=0;i<m;i++){const v=mt(s,r,i/m),x=mt(s,r,(i+1)/m),[g,w]=Z(o,c,v),[y,M]=Z(o,c,x),[S,z]=Z(o,l,x),[b,k]=Z(o,l,v),T=[g,p(g,w),w],D=[y,p(y,M),M],I=[S,p(S,z),z],E=[b,p(b,k),k],P=f?f(c,v,g,w):[c,v],C=f?f(c,x,y,M):[c,x],G=f?f(l,x,S,z):[l,x],L=f?f(l,v,b,k):[l,v];Wc(t,T,D,I,E,P,C,G,L)}}}function L1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let r=0;for(let a=0;a<s;a++){const u=t[a],p=t[(a+1)%t.length],f=Math.hypot(p[0]-u[0],p[1]-u[1]);if(f<1e-5)continue;const d=Math.max(1,Math.ceil(f/o));for(let m=0;m<d;m++){const h=m/d;n.push({p:[mt(u[0],p[0],h),mt(u[1],p[1],h)],s:r+f*h})}r+=f}return!e&&t.length>0&&n.push({p:t[t.length-1],s:r}),n}function J1(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const r=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],u=t[o?(s+1)%e:Math.min(e-1,s+1)];let p=a[0]-r[0],f=a[1]-r[1];const d=Math.hypot(p,f);d>1e-6&&(p/=d,f/=d);let m=u[0]-a[0],h=u[1]-a[1];const c=Math.hypot(m,h);c>1e-6&&(m/=c,h/=c);let l=d>1e-6&&c>1e-6?p+m:c>1e-6?m:p,i=d>1e-6&&c>1e-6?f+h:c>1e-6?h:f;const v=Math.hypot(l,i)||1;l/=v,i/=v;const x=-i,g=l;let w=1;if(d>1e-6&&c>1e-6){const y=-f,M=p,S=x*y+g*M;w=S>.35?Oe(1/S,1,1.4):1.4}n.push({nx:x,nz:g,scale:w})}return n}function Gr(t,o,e,n,s,r,a,u=0,p){const f=L1(o,s,!1);if(f.length<2)return;const d=J1(f.map(c=>c.p),!1),m=[];for(let c=0;c<=r;c++)m.push(mt(-e,n,c/r));const h=f.map((c,l)=>{const i=d[l];return m.map(v=>{const x=c.p[0]+i.nx*v*i.scale,g=c.p[1]+i.nz*v*i.scale;return[x,a(x,g),g]})});for(let c=0;c+1<h.length;c++){const l=f[c].s,i=f[c+1].s;for(let v=0;v<r;v++){const x=m[v],g=m[v+1];Wc(t,h[c][v],h[c][v+1],h[c+1][v+1],h[c+1][v],[l,x],[l,g],[i,g],[i,x])}if(u>0){const v=p??t,x=h[c][0],g=h[c+1][0],w=d[c],y=[-w.nx,0,-w.nz];mn(v,[x[0],x[1]-u,x[2]],[g[0],g[1]-u,g[2]],g,x,[l,0],[i,0],[i,u],[l,u],y);const M=h[c][r],S=h[c+1][r],z=[w.nx,0,w.nz];mn(v,[M[0],M[1]-u,M[2]],[S[0],S[1]-u,S[2]],S,M,[l,0],[i,0],[i,u],[l,u],z)}}}function jc(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:r,base:a,top:u})=>{const p=Math.max(u,a+.04);return[[s[0],a,s[1]],[s[0],p,s[1]],[r[0],p,r[1]],[r[0],a,r[1]]]});for(let s=0;s<e;s++){const r=n[s],a=n[(s+1)%e];for(let u=0;u<4;u++){const p=(u+1)%4;t.quad(r[u],r[p],a[p],a[u])}}}function zo(t,o,e,n,s,r,a,u=.85){const p=L1(o,u,a);if(p.length<(a?3:2))return;const f=p.map(c=>c.p),d=J1(f,a),m=e*.5,h=f.map((c,l)=>{const i=d[l],v=i.nx*m*i.scale,x=i.nz*m*i.scale,g=[c[0]-v,c[1]-x],w=[c[0]+v,c[1]+x],y=r(g[0],g[1]),M=r(w[0],w[1]),S=Math.min(y,M)-s,z=Math.max(Math.max(y,M)+n,S+.04);return{left:g,right:w,base:S,top:z}});a?jc(t,h):Qn(t,h)}function Rr(t,o,e,n,s,r){for(let a=0;a<r;a++){const u=a/r*Math.PI*2,p=(a+1)/r*Math.PI*2,f=Math.cos(u),d=Math.sin(u),m=Math.cos(p),h=Math.sin(p);for(let c=0;c+1<s.length;c++){const[l,i]=s[c],[v,x]=s[c+1];if(Math.hypot(v-l,x-i)<1e-5)continue;const g=[o+l*f,e+i,n+l*d],w=[o+v*f,e+x,n+v*d],y=[o+v*m,e+x,n+v*h],M=[o+l*m,e+i,n+l*h];if(l<1e-5&&v>1e-5){const S=kn(g,y,w),z=t.vertex(g,S,0,i),b=t.vertex(y,S,p*v,x),k=t.vertex(w,S,u*v,x);t.tri(z,b,k)}else if(v<1e-5&&l>1e-5){const S=kn(g,w,M),z=t.vertex(g,S,u*l,i),b=t.vertex(w,S,0,x),k=t.vertex(M,S,p*l,i);t.tri(z,b,k)}else t.quadUV(g,w,y,M,[u*l,i],[u*v,x],[p*v,x],[p*l,i])}}}function Wr(t,o,e,n,s,r){const a=[0,1,0],u=t.vertex([o,e,n],a,o,n),p=t.vertexCount;for(let f=0;f<r;f++){const d=f/r*Math.PI*2,m=o+Math.cos(d)*s,h=n+Math.sin(d)*s;t.vertex([m,e,h],a,m,h)}for(let f=0;f<r;f++){const d=(f+1)%r;t.tri(u,p+d,p+f)}}function Xo(t){const o=Jc.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ga(t,o){const e=Bo(t)<0,n=J1(t,!0),s=e?-1:1;return t.map((r,a)=>[r[0]+n[a].nx*o*s*n[a].scale,r[1]+n[a].nz*o*s*n[a].scale])}function i3(t){const[o,e]=as(t,0),n=Es.cx,s=Es.cz;for(let r=0;r+1<$s.length;r++){const[a,u]=$s[r],[p,f]=$s[r+1],d=p-a,m=f-u,h=n*m-s*d;if(Math.abs(h)<1e-9)continue;const c=((a-o)*m-(u-e)*d)/h,l=((a-o)*s-(u-e)*n)/h;if(l>=-1e-4&&l<=1+1e-4)return c}return 8}function l3(t,o,e){const n=Rc(),s=Kn.every(([r,a])=>Number.isFinite(r)&&Number.isFinite(a))?Kn:es.centreRowPalms.items.map(r=>r.at);{const r=o(n),a=o(t.base.junctionStone),u=o(t.base.ironBlack),p=o(t.concrete),f=o(t.base.lawn),d=o(t.plaster),m=y=>y<=134?.95:mt(.95,1.95,oa(134,140.5,y)),h=y=>mt(0,.006,oa(123,124.2,y)),c=(y,M,S=0)=>{const[z,b]=be(y,M);return[z,rt(z,b)+S,b]},l=123,i=140.5,v=35;for(let y=0;y<v;y++){const M=mt(l,i,y/v),S=mt(l,i,(y+1)/v),z=m(M),b=m(S),k=h(M),T=h(S);tn(r,c(M,-z,k),c(M,0,k),c(S,0,T),c(S,-b,T)),tn(r,c(M,0,k),c(M,z,k),c(S,b,T),c(S,0,T));const D=c(M,-z,k),I=c(S,-b,T),E=c(M,z,k),P=c(S,b,T);r.quad([I[0],I[1]-.16,I[2]],[D[0],D[1]-.16,D[2]],D,I),r.quad([E[0],E[1]-.16,E[2]],[P[0],P[1]-.16,P[2]],P,E)}{const y=m(i),M=h(i),S=c(i,-y,M),z=c(i,y,M);r.quad([z[0],z[1]-.08,z[2]],[S[0],S[1]-.08,S[2]],S,z)}const x=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4}];for(const y of x)for(let M=0;M<y.segs;M++){const S=mt(y.o0,y.o1,M/y.segs),z=mt(y.o0,y.o1,(M+1)/y.segs);ke(a,[c(y.s0,S,.011),c(y.s0,z,.011),c(y.s1,z,.011),c(y.s1,S,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const y of g){const M=y.ls*.5,S=y.lo*.5;ke(u,[c(y.s-M,y.o-S,.012),c(y.s-M,y.o+S,.012),c(y.s+M,y.o+S,.012),c(y.s+M,y.o-S,.012)],.03);const z=M-.035,b=S-.035,k=y.kind==="concrete"?p:u,T=y.kind==="concrete"?.015:.014;ke(k,[c(y.s-z,y.o-b,T),c(y.s-z,y.o+b,T),c(y.s+z,y.o+b,T),c(y.s+z,y.o-b,T)],.025)}const w=(y,M,S,z,b,k)=>{for(let T=0;T<b;T++){const D=mt(y,M,T/b),I=mt(y,M,(T+1)/b);for(let E=0;E<k;E++){const P=mt(S,z,E/k),C=mt(S,z,(E+1)/k);tn(f,c(D,P,.004),c(D,C,.004),c(I,C,.004),c(I,P,.004))}}};w(123,125.95,-4.85,-.95,4,4),w(125.95,134.48,-11.45,-.95,10,10);{const y=[];for(let S=0;S<=12;S++)y.push(be(134.41,mt(-1.02,-11.45,S/12)));zo(d,y,.14,.09,.14,rt,!1,.9)}for(const y of[-1,1]){const M=[];for(let S=0;S<=4;S++){const z=mt(136.8,139.9,S/4);M.push(be(z,y*(m(z)+.07)))}zo(d,M,.16,.14,.15,rt,!1,.8)}}{const r=o(n),a=o(t.base.painted),u=o(t.base.junctionStone),p=o(t.base.lawn),f=o(t.plaster);Gr(r,$s,.95,.95,1,2,(x,g)=>rt(x,g)+.003,.15,f);for(const x of Ti.flights){const g=x.foot,w=x.toward,y=te(g,[w[0]-g[0],w[1]-g[1]]),M=x.id==="picasso-path-cervantes-steps",S=M?-.65:0,z=M?[-.55,.45,1.45]:x.risers,[b,k]=Z(y,S,0),[T,D]=Z(y,x.end,0),I=rt(b,k),E=rt(T,D),P=Math.max(.05,E-I),C=Math.min(I,E)-.25,G=-.95,L=x.across[1],q=(Q,ot,at)=>{const[Ct,qt]=Z(y,Q,ot);return[Ct,at,qt]};if(z[0]>S+.02){const Q=I+.006;ke(r,[q(S,G,Q),q(S,L,Q),q(z[0],L,Q),q(z[0],G,Q)],.032,Q-.032),ke(a,[q(S,G,Q-.032),q(S,L,Q-.032),q(z[0],L,Q-.032),q(z[0],G,Q-.032)],.1,C)}z.forEach((Q,ot)=>{const at=ot+1<z.length?z[ot+1]:x.end,[Ct,qt]=Z(y,at,(G+L)*.5),_t=I+P*(ot+1)/z.length+.008,t0=ot+1===z.length?E+.008:Math.max(_t,rt(Ct,qt)+.008),p0=t0-.032;ke(a,[q(Q,G,p0),q(Q,L,p0),q(at,L,p0),q(at,G,p0)],.1,C);const q0=Math.min(Q+.085,at);ke(u,[q(Q,G,t0),q(Q,L,t0),q(q0,L,t0),q(q0,G,t0)],.032,p0),at>q0+.005&&ke(r,[q(q0,G,t0),q(q0,L,t0),q(at,L,t0),q(at,G,t0)],.032,p0)});const W=L,F=.95,j=8,N=Math.max(.1,x.end-S),Y=Q=>{const ot=Oe((Q-S)/N,0,1),[at,Ct]=Z(y,Q,(W+F)*.5),qt=mt(I,E,ot);return ot<=.001||ot>=.999?qt+.006:Math.max(qt,rt(at,Ct))+.008};for(let Q=0;Q<j;Q++){const ot=mt(S,x.end,Q/j),at=mt(S,x.end,(Q+1)/j),Ct=Y(ot),qt=Y(at);ke(r,[q(ot,W,Ct),q(ot,F,Ct),q(at,F,qt),q(at,W,qt)],.038),ke(a,[q(ot,W,Ct-.038),q(ot,F,Ct-.038),q(at,F,qt-.038),q(at,W,qt-.038)],.1,C);for(const[_t,t0]of[[-1.03,-.95],[.95,1.03]])ke(f,[q(ot,_t,Ct+.03),q(ot,t0,Ct+.03),q(at,t0,qt+.03),q(at,_t,qt+.03)],.12,C)}}const{offset:d,thickness:m,coping:h,below:c}=Bn.wall,l=Bn.lawnBelowPath;for(const[x,g]of Bn.spans){const w=Math.max(2,Math.ceil((g-x)/1)),y=Array.from({length:w+1},(M,S)=>{const z=mt(x,g,S/w),b=i3(z),k=as(z,b),T=as(z,d),D=as(z,d+m),I=as(z,Math.max(d+m+.3,b-.95)),E=rt(k[0],k[1])-l,P=rt(T[0],T[1]),C=Math.min(P,E)-c,G=Math.max(E,P+.08)+h;return{outer:T,inner:D,edge:I,lawnY:E,footY:C,wallTopY:G}});Qn(f,y.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<y.length;M++){const S=y[M],z=y[M+1],b=[(S.inner[0]+S.edge[0])*.5,(S.inner[1]+S.edge[1])*.5],k=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5];tn(p,[S.inner[0],S.lawnY,S.inner[1]],[b[0],S.lawnY,b[1]],[k[0],z.lawnY,k[1]],[z.inner[0],z.lawnY,z.inner[1]]),tn(p,[b[0],S.lawnY,b[1]],[S.edge[0],S.lawnY,S.edge[1]],[z.edge[0],z.lawnY,z.edge[1]],[k[0],z.lawnY,k[1]])}for(const M of[y[0],y[y.length-1]]){const S=L1([M.inner,M.edge],1,!1).map(b=>b.p),z=J1(S,!1);Qn(f,S.map((b,k)=>{const T=z[k].nx*.09,D=z[k].nz*.09,I=Math.min(rt(b[0],b[1]),M.lawnY)-c;return{left:[b[0]-T,b[1]-D],right:[b[0]+T,b[1]+D],base:I,top:Math.max(M.lawnY+h,I+.08)}}))}}const i=Xo("picasso-west-lawn-strip");Je(p,i,1.5,(x,g)=>rt(x,g)+.04),zo(f,i,.12,.06,.12,rt,!0,1);const v=Xo("picasso-west-brick-path");Je(o(t.base.terracotta),v,1.5,(x,g)=>rt(x,g)+.012)}{const r=o(t.asphalt),a=o(t.asphaltStripe),u=o(t.disabledBlue),p=o(t.concrete),f=o(t.plaster),d=o(t.base.soil),m=o(t.base.lawn),h=o(t.base.terracotta);Je(r,$1,2.5,(D,I)=>rt(D,I)),Je(r,Y1,2.5,(D,I)=>rt(D,I)-.002);const c=(D,I)=>rt(D,I)+.008,l=.11;for(const[D,I]of[[2,74],[79,97.5]]){qe(a,Es,D,I,2.95-l*.5,2.95+l*.5,1.5,.2,c);const E=Math.round((I-D)/2.5);for(let P=0;P<=E;P++){const C=P===E?I:D+P*2.5;qe(a,Es,C-l*.5,C+l*.5,2.95-4.8,2.95,.2,1.2,c)}}const[i,v]=co.centreRow.points,x=Math.hypot(v[0]-i[0],v[1]-i[1]),g=te(i,[v[0]-i[0],v[1]-i[1]]),w=s.map(([D,I])=>m0(g,D,I)[0]),y=(D,I)=>w.some(E=>Math.abs(D-E)<I),M=Math.ceil(x/1);for(let D=0;D<M;D++){const I=mt(0,x,D/M),E=mt(0,x,(D+1)/M);y((I+E)*.5,.65)||qe(a,g,I,E,-.06,.06,1,.2,c)}const S=Math.floor(x/2.5);for(let D=0;D<=S;D++){const I=Math.min(x,D*2.5);y(I,.85)||(qe(a,g,I-l*.5,I+l*.5,-4.8,0,.2,1.2,c),qe(a,g,I-l*.5,I+l*.5,0,4.8,.2,1.2,c))}const[z,b]=co.southRow.points,k=te(z,[b[0]-z[0],b[1]-z[1]]),T=[0,3.2,6.4,8.9,11.4,14];qe(a,k,0,14,2.2-l*.5,2.2+l*.5,1,.2,c);for(const D of T)qe(a,k,D-l*.5,D+l*.5,-2.5,2.2,.2,1.2,c);for(const[D,I]of[[0,3.2],[3.2,6.4]]){const E=(D+I)*.5,P=-.25,C=.68;qe(u,k,E-C,E+C,P-C,P+C,.7,.7,c);const G=(q,W)=>rt(q,W)+.011,L=.09;qe(a,k,E-C-L,E+C+L,P-C-L,P-C,.8,.1,G),qe(a,k,E-C-L,E+C+L,P+C,P+C+L,.8,.1,G),qe(a,k,E-C-L,E-C,P-C,P+C,.1,.8,G),qe(a,k,E+C,E+C+L,P-C,P+C,.1,.8,G),qe(a,k,E-.14,E-.06,P-.34,P+.12,.1,.3,G),qe(a,k,E-.14,E+.26,P+.04,P+.12,.3,.1,G),qe(a,k,E+.18,E+.26,P+.04,P+.32,.1,.2,G),qe(a,k,E-.3,E+.04,P+.22,P+.3,.2,.1,G),qe(a,k,E-.3,E-.22,P-.02,P+.3,.1,.2,G)}{const C=N=>-.32*Math.sin(Oe((N-1.5)/7,0,1)*Math.PI),G=N=>{const[Y,Q]=Z(k,N,1.95),ot=rt(Y,Q)+.008,at=2.38+C(N),Ct=Math.max(at+.92,3.28),[qt,_t]=Z(k,N,at),[t0,p0]=Z(k,N,Ct),q0=Math.max(rt(qt,_t)+.28,rt(t0,p0)+.16);return{yFoot:ot,yTop:q0}},L=G(2.452),q=G(3.948),W=Math.min(L.yFoot,q.yFoot)-.14,F=(N,Y,Q,ot)=>{const[at,Ct]=Z(k,N,Y);return[at,mt(ot.yFoot,ot.yTop,Q),Ct]},j=4;for(let N=0;N<j;N++){const Y=N/j,Q=(N+1)/j,ot=mt(1.95,3.25,Y),at=mt(1.95,3.25,Q);ke(p,[F(2.452,ot,Y,L),F(2.452,at,Q,L),F(3.948,at,Q,q),F(3.948,ot,Y,q)],.14,W)}}{const[D,I]=Le.binYard.front,E=te(D,[I[0]-D[0],I[1]-D[1]]);qe(a,E,5.2,7.3,-2.35,-2.25,1,.1,c),qe(a,E,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const I=lc,P=I-.24,[C,G]=C1,L=Array.from({length:36},(j,N)=>{const Y=N/36*Math.PI*2,Q=Math.cos(Y),ot=Math.sin(Y),at=[C+Q*I,G+ot*I],Ct=[C+Q*P,G+ot*P],qt=rt(at[0],at[1]),_t=rt(Ct[0],Ct[1]);return{left:at,right:Ct,base:Math.min(qt,_t)-.12,top:Math.max(qt,_t)+.18}});jc(f,L);const q=3,W=(j,N)=>{const Y=N/36*Math.PI*2,Q=C+Math.cos(Y)*j,ot=G+Math.sin(Y)*j;return[Q,rt(Q,ot)+.14,ot]},F=[C,rt(C,G)+.14,G];for(let j=0;j<36;j++){const N=(j+1)%36,Y=(P+.02)/q,Q=W(Y,j),ot=W(Y,N);Lc(d,F,ot,Q,[C,G],[ot[0],ot[2]],[Q[0],Q[2]]);for(let at=1;at<q;at++){const Ct=(P+.02)*at/q,qt=(P+.02)*(at+1)/q;tn(d,W(Ct,j),W(qt,j),W(qt,N),W(Ct,N))}}}for(const[D,I]of s){const E={ox:D,oz:I,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},P=.44,C=[Z(E,-P,-P),Z(E,P,-P),Z(E,P,P),Z(E,-P,P)];zo(f,C,.12,.16,.1,rt,!0,.5);const G=.4,L=rt(D,I)+.13,q=(W,F)=>{const[j,N]=Z(E,W,F);return[j,L,N]};ke(d,[q(-G,-G),q(-G,G),q(G,G),q(G,-G)],.14)}{const D=Xo("picasso-gatehouse-island"),I=Xo("picasso-gatehouse-lawn");Je(h,D,1.5,(P,C)=>rt(P,C)+.15),zo(f,D,.18,.165,.12,rt,!0,.8),Je(m,I,1.2,(P,C)=>rt(P,C)+.195),zo(f,I,.14,.215,.08,rt,!0,.8);const E=Xo("picasso-entry-planter");Je(d,E,1,(P,C)=>rt(P,C)+.22),zo(f,E,.18,.25,.12,rt,!0,.7)}}{const r=o(t.azulejo),a=o(t.base.terracotta),u=o(t.plaster),p=o(t.base.soil),f=o(t.gravel),d=o(t.base.coping),m=o(t.base.poolTile),[h,c]=co.southRow.points,l=te(h,[c[0]-h[0],c[1]-h[1]]),i=[-l.cx,0,-l.cz],v=-1.2,x=2.45,g=3.95,w=13.4,y=C=>{const G=Oe((C-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},M=C=>{const G=2.38+y(C),L=G+.44,q=Math.max(L+.48,3.28),[W,F]=Z(l,C,G),[j,N]=Z(l,C,L),[Y,Q]=Z(l,C,q),ot=rt(W,F),at=Math.max(ot+.28,rt(Y,Q)+.16),Ct=(ot+at)*.5;return{c1:G,c2:L,c3:q,x1:W,z1:F,x2:j,z2:N,x3:Y,z3:Q,y0:ot,y1:Ct,y2:at}},S=[[v,x,8],[g,w,20]];for(const[C,G,L]of S){for(let q=0;q<L;q++){const W=mt(C,G,q/L),F=mt(C,G,(q+1)/L),j=M(W),N=M(F);mn(r,[j.x1,j.y0-.02,j.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[j.x1,j.y1-.025,j.z1],[W,0],[F,0],[F,.154],[W,.154],i);const[Y,Q]=Z(l,W,j.c1-.02),[ot,at]=Z(l,F,N.c1-.02);ke(a,[[Y,j.y1,Q],[j.x2,j.y1,j.z2],[N.x2,N.y1,N.z2],[ot,N.y1,at]],.032),mn(r,[j.x2,j.y1,j.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[j.x2,j.y2-.025,j.z2],[W,0],[F,0],[F,.154],[W,.154],i);const[Ct,qt]=Z(l,W,j.c2-.02),[_t,t0]=Z(l,F,N.c2-.02);ke(a,[[Ct,j.y2,qt],[j.x3,j.y2,j.z3],[N.x3,N.y2,N.z3],[_t,N.y2,t0]],.035)}for(const[q,W]of[[C,C+.06],[G-.06,G]]){const F=M(q),j=M(W),N=Math.min(F.y0,j.y0)-.14,Y=(Q,ot,at)=>{const[Ct,qt]=Z(l,Q,ot);return[Ct,at,qt]};ke(u,[Y(q,F.c1+.004,F.y1-.025),Y(q,F.c2+.004,F.y1-.025),Y(W,j.c2+.004,j.y1-.025),Y(W,j.c1+.004,j.y1-.025)],.12,N),ke(u,[Y(q,F.c2+.004,F.y2-.025),Y(q,F.c3,F.y2-.025),Y(W,j.c3,j.y2-.025),Y(W,j.c2+.004,j.y2-.025)],.14,N)}}const z=oo.parterre.corners,b=Xo("picasso-formal-garden-courtyard"),[k]=m0(l,ss[0][0],ss[0][1]),[T]=m0(l,ss[1][0],ss[1][1]),D=[Z(l,k,3.25),Z(l,T,3.25),b[1],b[0],b[10],b[9],ss[3],ss[4]];Je(a,D,1.8,(C,G)=>{const[L,q]=m0(l,C,G),W=rt(C,G);if(L>=v-.5&&L<=w+.5&&q<5.65){const F=M(Oe(L,v,w)),j=Math.max(.02,F.y2-rt(F.x3,F.z3));return W+mt(j,.02,oa(3.25,5.65,q))}return W+.02}),Je(a,b,1.8,(C,G)=>rt(C,G)+.02,[z]);const E=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];zo(u,E,.2,.24,.12,rt,!0,.7),Je(p,ga(E,.08),1,(C,G)=>rt(C,G)+.18);const P=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];zo(u,P,.2,.24,.12,rt,!0,.7),Je(p,ga(P,.08),1,(C,G)=>rt(C,G)+.18),zo(u,z,oo.parterre.kerb.width,oo.parterre.kerb.height,.14,rt,!0,.9),Je(f,ga(z,oo.parterre.kerb.width*.45),1.5,(C,G)=>rt(C,G)+.04);{const{centre:C,outerRadius:G,rimHeight:L,tierHeight:q}=oo.parterre.fountain,[W,F]=C,j=rt(W,F)+.04,N=G-.2,Y=[[G+.04,-.1],[G,L-.06],[G+.05,L-.05],[G+.05,L],[N-.02,L],[N-.02,L-.06],[N,L-.06],[N,.08]];Rr(d,W,j,F,Y,32),Wr(m,W,j+L-.08,F,N-.01,32),Rr(d,W,j,F,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),Wr(m,W,j+.92,F,.56,24)}}{const r=o(t.asphalt),a=o(t.concrete),u=o(t.laneConcrete),p=o(t.base.junctionStone),f=o(t.base.ironBlack),d=o(t.base.terracotta),m=[tr[0],...Qa];Gr(r,m,3.2,3.2,1.5,2,rt,.15),qe(r,ns,0,24,-12,-3,2,2.25,(i,v)=>rt(i,v)-.005,(i,v,x,g)=>[x,g]),Je(r,Xo("picasso-hotel-apron"),2,(i,v)=>rt(i,v)-.004),Je(r,Xo("picasso-beach-road-forecourt"),2,(i,v)=>rt(i,v)-.004);const h=Xo("picasso-service-pavement");Je(a,h,1.2,(i,v)=>rt(i,v)+.12);const c=[h[0],h[14],h[13],h[12]];zo(p,c,.14,.125,.1,rt,!1,.8);{const i=(v,x,g)=>{const[w,y]=Fe(v,x);return[w,rt(w,y)+g,y]};ke(a,[i(24.2,-1.5,.12),i(24.2,3.6,.12),i(27,3.8,.02),i(27,-1.2,.02)],.14),zo(p,[Fe(24.2,3.6),Fe(27,3.8)],.14,.08,.1,rt,!1,.8)}{const i=Le.binStoreDetails.street.ramp,v=.13,x=v+i.width,g=4,w=(y,M,S)=>{const[z,b]=Fe(y,M);return[z,rt(z,b)+S,b]};for(let y=0;y<g;y++){const M=mt(i.to,i.from,y/g),S=mt(i.to,i.from,(y+1)/g),z=mt(.01,i.rise,y/g),b=mt(.01,i.rise,(y+1)/g);ke(a,[w(M,x,z),w(M,v,z),w(S,v,b),w(S,x,b)],.14)}ke(a,[w(0,x,i.rise),w(0,v,i.rise),w(1.55,v,i.rise),w(1.55,x,i.rise)],.14)}Je(a,Xo("picasso-beach-lane-concrete"),1.6,(i,v)=>rt(i,v)-.008),qe(u,dn,0,fn,-1.7,1.7,1,.85,(i,v)=>rt(i,v)+.004,(i,v)=>[i,-v]);{const i=fn-.8,v=Math.ceil(i/1),x=(g,w,y)=>{const[M,S]=n1(g,w);return[M,rt(M,S)+y,S]};for(let g=0;g<v;g++){const w=mt(0,i,g/v),y=mt(0,i,(g+1)/v);ke(a,[x(w,-1.65,.12),x(w,-2.95,.12),x(y,-2.95,.12),x(y,-1.65,.12)],.18)}zo(p,[n1(0,-1.65),n1(i,-1.65)],.14,.125,.1,rt,!1,1)}const l=(i,v,x,g,w)=>{const y=x*.5,M=g*.5,S=v-y,z=v+y,b=i-M,k=i+M,T=(E,P,C)=>{const[G,L]=n1(E,P);return[G,rt(G,L)+C,L]},D=.04;ke(f,[T(b,z,.012),T(b,S,.012),T(b+D,S,.012),T(b+D,z,.012)],.04),ke(f,[T(k-D,z,.012),T(k-D,S,.012),T(k,S,.012),T(k,z,.012)],.04),ke(f,[T(b,S+D,.012),T(b,S,.012),T(k,S,.012),T(k,S+D,.012)],.04),ke(f,[T(b,z,.012),T(b,z-D,.012),T(k,z-D,.012),T(k,z,.012)],.04);const I=.018;for(let E=0;E<w;E++){const P=mt(S+D+.04,z-D-.04,(E+.5)/w);ke(f,[T(b+D,P+I,.016),T(b+D,P-I,.016),T(k-D,P-I,.016),T(k-D,P+I,.016)],.035)}};l(16,0,3.3,.38,16);{const[i,v]=Ss.mouth.grate.centre,[x,g]=m0(dn,i,v);l(x,-g,Ss.mouth.grate.length,Ss.mouth.grate.width,20)}qe(d,dn,34.5,fn,-5.5,6.5,.65,1.5,(i,v)=>rt(i,v)-.002,(i,v,x,g)=>[x,g]),qe(d,dn,fn,40,-5.5,6.5,1,1.5,(i,v)=>rt(i,v)+.004,(i,v,x,g)=>[x,g])}{const r=o(e),a=(i,v)=>rt(i,v)-.08,u=be(123,-6),p=be(123,3),f=[u,[-118,-34.5],[Qe.x0,Qe.z0],[Qe.x1,Qe.z0],[Qe.x1,Qe.z1],[-84,Qe.z1],[-84,34],p];Je(r,f,3,a);const d=(i,v,x)=>{const g=L1(i,v,!1),w=(y,M,S,z,b,k,T,D,I)=>{const E=Math.max(b,T),P=Math.max(k,D),C=Math.min(b,T)-.04,G=Math.min(k,D)-.04,q=b+k>=T+D?I:[-I[0],0,-I[2]];mn(r,[y[0],C,y[1]],[M[0],G,M[1]],[M[0],P,M[1]],[y[0],E,y[1]],[S,C],[z,G],[z,P],[S,E],q)};for(let y=0;y+1<g.length;y++){const M=g[y].p,S=g[y+1].p,z=g[y].s,b=g[y+1].s,k=S[0]-M[0],T=S[1]-M[1],D=Math.hypot(k,T);if(D<1e-5)continue;const I=[-T/D,0,k/D],E=a(M[0],M[1]),P=a(S[0],S[1]),C=x(M[0],M[1]),G=x(S[0],S[1]),L=E-C,q=P-G;if(L*q<-1e-6){const W=-L/(q-L),F=[mt(M[0],S[0],W),mt(M[1],S[1],W)],j=mt(z,b,W),N=mt(E,P,W);w(M,F,z,j,E,N,C,N,I),w(F,S,j,b,N,P,N,G,I)}else w(M,S,z,b,E,P,C,G,I)}};d([[-118,-34.5],u],1,()=>0),d([p,[-84,34],[-84,Qe.z1]],1,()=>0);const m=-.27-.014,h=[-6,-5,-4,-3,-2,-1,0,1,2,3],c=h.map(i=>be(123,i)),l=i=>i<=-5?mt(0,m,Oe(i+6,0,1)):i>=2?mt(m,0,Oe(i-2,0,1)):m;for(let i=0;i+1<h.length;i++){const v=h[i],x=h[i+1],g=c[i],w=c[i+1],y=w[0]-g[0],M=w[1]-g[1],S=Math.hypot(y,M);if(S<1e-5)continue;const z=[-M/S,0,y/S],b=a(g[0],g[1]),k=a(w[0],w[1]),T=l(v),D=l(x),I=b-T,E=k-D,P=(C,G,L,q,W,F,j,N)=>{const Y=Math.max(W,j),Q=Math.max(F,N),ot=Math.min(W,j)-.04,at=Math.min(F,N)-.04,Ct=W+F>=j+N?z:[-z[0],0,-z[2]];mn(r,[C[0],ot,C[1]],[G[0],at,G[1]],[G[0],Q,G[1]],[C[0],Y,C[1]],[L,ot],[q,at],[q,Q],[L,Y],Ct)};if(I*E<-1e-6){const C=-I/(E-I),G=[mt(g[0],w[0],C),mt(g[1],w[1],C)],L=mt(v,x,C),q=mt(b,k,C);P(g,G,v,L,b,q,T,q),P(G,w,L,x,q,k,q,D)}else P(g,w,v,x,b,k,T,D)}}}function h3(t){const o=b0({key:"x3-asphalt",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 180.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.165, 0.168, 0.174);
  vec3 bleached = vec3(0.295, 0.288, 0.275);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.76 + 0.42 * grit + 0.10 * med;
  // Subtle dry fallen leaf specks near edges (IMG_3124/3125)
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.28, 0.17, 0.08), leafSpot * 0.35);
  s.rough = 0.90 - 0.06 * wear;
  s.height = 0.0022 * grit + 0.001 * med;
  return s;
}`}),e=b0({key:"x3-stripe",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.76, 0.74, 0.70);
  vec3 under = vec3(0.24, 0.24, 0.23);
  s.albedo = mix(under, paint, smoothstep(0.20, 0.55, wear)) * (0.82 + 0.26 * grit);
  s.rough = 0.86;
  s.height = 0.0018 * grit;
  return s;
}`}),n=b0({key:"x3-blue-paint",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.11, 0.26, 0.46), vec3(0.18, 0.38, 0.62), wear) * (0.85 + 0.24 * grit);
  s.rough = 0.82;
  s.height = 0.0015 * grit;
  return s;
}`}),s=b0({key:"x3-concrete",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.36, 0.34, 0.31), vec3(0.49, 0.46, 0.42), stain);
  slab *= 0.82 + 0.28 * grit;
  s.albedo = mix(slab, vec3(0.20, 0.19, 0.17), joint * 0.65);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.002 + 0.0012 * grit;
  return s;
}`}),r=b0({key:"x3-lane-concrete",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.42, 0.39, 0.35), vec3(0.52, 0.49, 0.44), stain);
  vec3 darkC = mix(vec3(0.21, 0.21, 0.20), vec3(0.29, 0.28, 0.27), stain);
  s.albedo = mix(lightC, darkC, trench * 0.82) * (0.82 + 0.28 * grit);
  s.rough = 0.89;
  s.height = 0.0018 * grit;
  return s;
}`}),a=b0({key:"x3-azulejo",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.82, 0.80, 0.76);
  vec3 cobalt = vec3(0.05, 0.14, 0.36);
  s.albedo = mix(white, cobalt, tri * border);
  s.rough = 0.28;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),u=b0({key:"x3-gravel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.42, 0.37, 0.30), vec3(0.58, 0.52, 0.43), patchN) * (0.72 + 0.44 * p1 + 0.14 * p2);
  s.rough = 0.95;
  s.height = 0.004 * p1 + 0.002 * p2;
  return s;
}`}),p=b0({key:"x3-bin-dado",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.6);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.84, 0.82, 0.77) * (0.92 + 0.12 * grain);
  vec3 low = vec3(0.37, 0.38, 0.39) * (0.90 + 0.15 * grain);
  s.albedo = mix(top, low, dado);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0018 * grain;
  return s;
}`}),f=b0({key:"x3-plaster",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.42);
  float fine = vnoise(wp * 8.5);
  vec3 warm = mix(vec3(0.79, 0.76, 0.69), vec3(0.88, 0.85, 0.79), broad);
  float foot = smoothstep(0.0, 0.32, uv.y);
  warm *= mix(0.68, 1.0, foot) * (0.94 + 0.10 * fine);
  s.albedo = warm;
  s.rough = 0.86;
  s.height = 0.0022 * fine + 0.0012 * broad;
  return s;
}`}),d=b0({key:"x3-sandstone",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.44, 0.33, 0.18), vec3(0.64, 0.51, 0.30), id) * (0.80 + 0.32 * grain);
  s.albedo = mix(rock, vec3(0.32, 0.29, 0.24), mortar);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.006 + 0.002 * grain;
  return s;
}`}),m=b0({key:"x3-red-stripe",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.72, 0.08, 0.06), vec3(0.86, 0.85, 0.82), band);
  s.rough = 0.36;
  s.clear = 0.25;
  return s;
}`}),h=b0({key:"x3-blue-bollard",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.04, 0.28, 0.62), vec3(0.84, 0.85, 0.86), whiteBand);
  s.rough = 0.38;
  s.clear = 0.25;
  return s;
}`}),c=b0({key:"x3-car-paint",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.80, 0.79, 0.76)
         : k < 0.48 ? vec3(0.54, 0.56, 0.59)
         : k < 0.68 ? vec3(0.14, 0.15, 0.17)
         : k < 0.84 ? vec3(0.36, 0.07, 0.09)
                    : vec3(0.08, 0.15, 0.28);
  s.albedo = c;
  s.metal = 0.28;
  s.rough = 0.26;
  s.clear = 0.75;
  s.ccRough = 0.10;
  return s;
}`}),l=b0({key:"x3-car-glass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.04, 0.06, 0.08);
  s.rough = 0.08;
  s.metal = 0.12;
  s.clear = 0.9;
  s.ccRough = 0.05;
  return s;
}`}),i=b0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.05, 0.055) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),v=b0({key:"x3-yellow-bin",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.84, 0.64, 0.04) * (0.84 + 0.24 * scuff);
  s.rough = 0.52;
  return s;
}`}),x=b0({key:"x3-green-igloo",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.07, 0.34, 0.16) * (0.86 + 0.22 * scuff);
  s.rough = 0.44;
  s.clear = 0.2;
  return s;
}`}),g=b0({key:"x3-grey-bin",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.24, 0.26, 0.28) * (0.84 + 0.26 * scuff);
  s.rough = 0.62;
  return s;
}`}),w=b0({key:"x3-maroon-metal",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.26, 0.08, 0.07) * (0.76 + 0.30 * slat);
  s.metal = 0.35;
  s.rough = 0.54;
  s.height = slat * 0.004;
  return s;
}`}),y=b0({key:"x3-foliage",params:{side:Io},translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.38, 0.27, 0.07), vec3(0.58, 0.42, 0.11), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.62, 0.05, 0.24), vec3(0.80, 0.11, 0.34), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.032, 0.085, 0.022), vec3(0.16, 0.29, 0.048), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.84 + 0.28 * n;
  s.trans = 0.30;
  s.rough = 0.66;
  return s;
}`});return{base:t,asphalt:o,asphaltStripe:e,disabledBlue:n,concrete:s,laneConcrete:r,azulejo:a,gravel:u,binDado:p,plaster:f,sandstone:d,redStripe:m,blueBollard:h,carPaint:c,carGlass:l,tyre:i,yellowBin:v,greenIgloo:x,greyBin:g,maroonMetal:w,leaf:y}}const ct=(t,o,e)=>new J(t,o,e);function f3(t,o,e){let n=e[0],s=1/0;for(let r=0;r+1<e.length;r++){const[a,u]=e[r],[p,f]=e[r+1],d=p-a,m=f-u,h=d*d+m*m,c=h>1e-9?Math.max(0,Math.min(1,((t-a)*d+(o-u)*m)/h)):0,l=a+d*c,i=u+m*c,v=(t-l)*(t-l)+(o-i)*(o-i);v<s&&(s=v,n=[l,i])}return n}function Lr(t,o){const[e,n]=f3(t,o,$s);return rt(e,n)-.03}function ne(t,o,e,n,s,r,a,u,p,f,d){const m=-s,h=n,c=(l,i,v)=>[o+n*l+m*v,i,e+s*l+h*v];t.quad(c(r,f,p),c(a,f,p),c(a,d,p),c(r,d,p)),t.quad(c(a,f,u),c(r,f,u),c(r,d,u),c(a,d,u)),t.quad(c(a,f,p),c(a,f,u),c(a,d,u),c(a,d,p)),t.quad(c(r,f,u),c(r,f,p),c(r,d,p),c(r,d,u)),t.quad(c(r,d,p),c(a,d,p),c(a,d,u),c(r,d,u)),t.quad(c(r,f,u),c(a,f,u),c(a,f,p),c(r,f,p))}function Ne(t,o,e){const[n,s,r,a]=o,[u,p,f,d]=e;t.quad(a,r,f,d),t.quad(s,n,u,p),t.quad(r,s,p,f),t.quad(n,a,d,u),t.quad(d,f,p,u),t.quad(n,s,r,a)}function Ks(t,o,e,n,s,r,a,u){const p=new J(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),f=o.clone().add(new J(Math.cos(e)*n,r-a,Math.sin(e)*n)),d=o.clone().lerp(f,.48);d.y+=a*.28,t.seed=u,t.quad(ze(o),ze(d.clone().add(p)),ze(f),ze(d.sub(p)))}function Os(t,o,e,n,s,r,a,u,p,f,d){const m=n.clone().addScaledVector(s,r);bt(t,n,m,.011,.004,4);for(let h=0;h<p;h++){const c=.25+.75*h/Math.max(1,p-1),l=n.clone().lerp(m,c),i=h*2.39996+e()*.55,v=a*A(e,.78,1.22),x=u*A(e,.8,1.2),g=v*A(e,.22,.65),w=v*A(e,.16,.44);Ks(o,l,i,v,x,g,w,A(e,f,d))}}function fs(t,o,e,n,s,r,a,u=18,p){const f=p??rt(s,r),d=n()*Math.PI*2,m=A(n,.18,.52),h=11;let c=ct(s,f-.18,r);for(let v=1;v<=h;v++){const x=v/h,g=Math.sin(x*Math.PI*.78)*m,w=ct(s+Math.cos(d)*g,f-.18+(a+.18)*x,r+Math.sin(d)*g),y=mt(.29,.145,(v-1)/h)*(v===1?1.12:1),M=mt(.29,.145,x)*(1+.05*(v%2*2-1));bt(t,c,w,y,M,7),c=w}const l=c.clone().add(ct(0,.34,0));bt(t,c.clone().add(ct(0,-.18,0)),l,.21,.16,7);for(let v=0;v<6;v++){const x=v/6*Math.PI*2+n()*.3,g=c.clone().add(ct(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),w=c.clone().add(ct(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));bt(t,g,w,.036,.012,4)}const i=c.clone().add(ct(0,.18,0));for(let v=0;v<u;v++){const x=v<5?0:v<12?1:2,g=v*2.39996+n()*.28,w=Math.cos(g),y=Math.sin(g),M=-y,S=w,z=(x===0?1.85:x===1?2.55:2.35)*A(n,.88,1.14),b=x===0?1.35:x===1?.72:.12,k=x===0?-.15:x===1?-.85:-1.55,T=5;let D=i.clone();for(let I=1;I<=T;I++){const E=I/T,P=Math.sin(E*Math.PI*.85)*b+E*E*k,C=i.clone().add(ct(w*z*E,P,y*z*E));bt(o,D,C,mt(.028,.008,(I-1)/T),mt(.028,.005,E),4);const G=I===1?1:2;for(let L=0;L<G;L++){const q=(L+.5)/G,W=(I-1+q)/T;if(W<.16)continue;const F=D.clone().lerp(C,q),j=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),N=(.36+.44*j)*A(n,.88,1.12),Y=.055+.03*j,Q=A(n,.55,.88);for(const ot of[-1,1]){const at=ct(M*ot*.76+w*.48,.24-.55*W,S*ot*.76+y*.48).normalize(),Ct=F.clone().addScaledVector(at,N*.52);Ct.y+=.05;const qt=F.clone().addScaledVector(at,N);qt.y-=N*.36;const _t=ct(w*Y*.5,.02,y*Y*.5);e.seed=Q,e.quad(ze(F),ze(Ct.clone().add(_t)),ze(qt),ze(Ct.clone().sub(_t)))}}D=C}}}function m1(t,o,e,n,s,r,a,u=0){const p=rt(s,r)+u,f=1.05*a,d=ct(s,p-.16-u,r),m=ct(s+A(n,-.06,.06),p+f,r+A(n,-.06,.06));bt(t,d,m,.19*a,.15*a,7);const h=13;for(let c=0;c<h;c++){const l=c*2.39996+n()*.25,i=c<4?.88:c<9?.52:.16,v=(.72+n()*.28)*a,x=Math.cos(l),g=Math.sin(l),w=m.clone().add(ct(x*v*Math.cos(i),Math.sin(i)*v,g*v*Math.cos(i)));bt(o,m,w,.022*a,.014*a,4);const y=(.62+n()*.16)*a;for(let M=-3;M<=3;M++){const S=l+M*.26,z=y*(1-Math.abs(M)*.07),b=(.24-Math.abs(M)*.04)*a,k=(.28+Math.abs(M)*.05)*a;Ks(e,w,S,z,.095*a,b,k,A(n,.42,.78))}}}function d3(t,o,e,n,s,r,a=.16){const u=rt(n,s),p=u+a,f=ct(n,p+.68,s);bt(t,ct(n,u-.15,s),f,.19,.135,8);const d=ct(n,p+r,s);bt(o,f.clone().add(ct(0,-.06,0)),d,.115,.062,6);for(let m=0;m<18;m++){const h=m*2.39996+A(e,-.18,.18),c=m/18,l=ct(n+Math.cos(h)*.05,p+.56+c*.55,s+Math.sin(h)*.05),i=.28+A(e,.14,.62),v=n+Math.cos(h)*i,x=s+Math.sin(h)*i,g=ct(v,l.y+A(e,.16,.34),x),w=p+r*A(e,.62,.98),y=ct(v+Math.cos(h)*.05,w,x+Math.sin(h)*.05);if(bt(o,l,g,.088,.072,6),bt(o,g,y,.074,.042,6),m%2===0){const M=g.clone().lerp(y,.38),S=M.x+Math.cos(h+.35)*.22,z=M.z+Math.sin(h+.35)*.22,b=ct(S,M.y+.16,z),k=ct(S,w-A(e,.12,.36),z);bt(o,M,b,.058,.048,6),bt(o,b,k,.05,.03,6)}}}function v1(t,o,e,n,s,r,a=0){const u=rt(n,s),p=ct(n,u+a+.42*r,s);bt(t,ct(n,u-.14,s),p,.085*r,.065*r,6);for(let f=0;f<20;f++){const d=f/20,m=f*2.39996+e()*.2,h=(.58+.26*(1-Math.abs(d-.5)))*r,c=(.58*d-.06)*r,l=.07*r,i=p.clone().add(ct(0,(d-.5)*.14*r,0));Ks(o,i,m,h,.075*r,c,l,A(e,.32,.65))}}function wa(t,o,e,n,s,r,a=0){const u=rt(n,s)+a,p=ct(n,u-.14,s),f=13;for(let d=0;d<f;d++){const m=d/f*Math.PI*2+A(e,-.18,.18),h=A(e,.25,.78)*r,c=A(e,.85,1.48)*r,l=ct(n+Math.cos(m)*h,u+c,s+Math.sin(m)*h);bt(t,p,l,.022*r,.012*r,4),Ks(o,l,m,.56*r*A(e,.85,1.15),.22*r*A(e,.85,1.15),.22*r,.34*r,A(e,.42,.72))}}function Is(t,o,e,n,s,r,a,u,p=0,f=.14,d=.38,m=rt){const h=u?s.length:s.length-1,c=r*.76,l=a*.9;for(let i=0;i<h;i++){const v=s[i],x=s[(i+1)%s.length],g=x[0]-v[0],w=x[1]-v[1],y=Math.hypot(g,w);if(y<.05)continue;const M=g/y,z=-(w/y),b=M,k=Math.max(1,Math.ceil(y/1.2));for(let I=0;I<k;I++){const E=I/k,P=(I+1)/k,C=v[0]+g*E,G=v[1]+w*E,L=v[0]+g*P,q=v[1]+w*P,W=m(C,G),F=m(L,q),j=c*.5,N=[[C-z*j,W-.12,G-b*j],[L-z*j,F-.12,q-b*j],[L+z*j,F-.12,q+b*j],[C+z*j,W-.12,G+b*j]],Y=[[C-z*j*.94,W+p+l,G-b*j*.94],[L-z*j*.94,F+p+l,q-b*j*.94],[L+z*j*.94,F+p+l,q+b*j*.94],[C+z*j*.94,W+p+l,G+b*j*.94]];Ne(t,N,Y)}const D=Math.max(1,Math.round(y/.42));for(let I=0;I<D;I++){const E=(I+.5)/D,P=v[0]+g*E+(n()-.5)*.06,C=v[1]+w*E+(n()-.5)*.06,G=m(P,C),L=G+p,q=ct(P,G-.12,C),W=ct(P,L+a*A(n,.78,.88),C);bt(o,q,W,.018,.008,4),Os(o,e,n,W.clone(),ct((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,f,d);for(const F of[-1,1]){const j=L+a*A(n,.36,.72),N=ct(P,j,C),Y=ct(z*F,A(n,.08,.45),b*F).normalize();Os(o,e,n,N,Y,r*.44,.21,.11,4,f,d)}}}}function en(t,o,e,n,s,r,a,u,p,f=.24,d=5,m){const h=m??rt(n,s),c=r*A(e,.34,.42),l=ct(n,h-.18,s),i=ct(n+A(e,-.14,.14),h+c*.55,s+A(e,-.14,.14)),v=ct(n+A(e,-.22,.22),h+c,s+A(e,-.22,.22));bt(t,l,i,f*1.15,f*.92,8),bt(t,i,v,f*.92,f*.74,8);for(let x=0;x<d;x++){const g=x/d*Math.PI*2+A(e,-.35,.35),w=a*A(e,.35,.56),y=(r-c)*A(e,.44,.65),M=v.clone().add(ct(Math.cos(g)*w,y,Math.sin(g)*w));bt(t,v,M,f*.52,f*.32,7);for(let S=0;S<3;S++){const z=g+(S-1)*.65+A(e,-.22,.22),b=a*A(e,.32,.55),k=(r-c)*A(e,.18,.46),T=M.clone().add(ct(Math.cos(z)*b,k,Math.sin(z)*b));bt(t,M,T,f*.28,f*.11,5);for(let D=0;D<4;D++){const I=z+(D-1.5)*.85+e()*.3,E=ct(Math.cos(I),A(e,-.15,.58),Math.sin(I)).normalize(),P=M.clone().lerp(T,.55+.45*(D/3));Os(t,o,e,P,E,A(e,.65,1.15),A(e,.42,.68),A(e,.24,.38),7,u,p)}}}}function on(t,o,e,n){for(let s=0;s+1<o.length;s++)bt(t,o[s],o[s+1],e[s],e[s+1],n)}function In(t,o,e,n,s,r,a){const u=n.clone().normalize(),p=e.clone(),f=e.clone().addScaledVector(u,.11),d=e.clone().addScaledVector(u,.24),m=e.clone().addScaledVector(u,.34),h=e.clone().addScaledVector(u,.4);bt(t,p,f,s,r*.94,10),bt(t,f,d,r*.94,r*1.06,10),bt(t,d,m,r*1.06,r*.82,10),bt(t,m,h,r*.82,r*.36,10);for(let c=0;c<4;c++){const l=c/4*Math.PI*2+A(o,-.3,.3),i=d.clone().add(ct(Math.cos(l)*r*.35,-.02,Math.sin(l)*r*.35)),v=i.clone().add(ct(Math.cos(l)*r*.58,A(o,.02,.08),Math.sin(l)*r*.58)),x=v.clone().add(ct(Math.cos(l)*r*.22,.04,Math.sin(l)*r*.22));bt(t,i,v,r*.46,r*.42,8),bt(t,v,x,r*.42,r*.18,8)}for(let c=0;c<a;c++){const l=c/a*Math.PI*2+A(o,-.35,.35),i=r*A(o,.28,.65),v=m.clone().add(ct(Math.cos(l)*i,A(o,-.04,.03),Math.sin(l)*i)),x=A(o,.2,.36),g=A(o,.06,.15),w=v.clone().add(ct(Math.cos(l)*g*.72,x*.52,Math.sin(l)*g*.72)),y=w.clone().add(ct(Math.cos(l)*g*.28,x*.48,Math.sin(l)*g*.28)),M=A(o,.026,.036);bt(t,v,w,M,M*.66,8),bt(t,w,y,M*.66,M*.34,6)}}function u3(t,o,e,n){const s=rt(e,n),r=(l,i,v)=>ct(e+l,s+i,n+v),a=[r(0,-.18,0),r(.015,.18,-.01),r(.045,.68,-.028),r(.055,1.24,-.018),r(.018,1.76,.016),r(-.022,2.16,.028)];on(t,a,[.295,.232,.204,.196,.208,.236],12);for(let l=0;l<5;l++){const i=l/5*Math.PI*2+A(o,-.22,.22),v=r(Math.cos(i)*.24,-.16,Math.sin(i)*.24),x=r(Math.cos(i)*.17,.12,Math.sin(i)*.17),g=r(Math.cos(i)*.09,.44,Math.sin(i)*.09);bt(t,v,x,.105,.082,8),bt(t,x,g,.082,.036,8)}const p=a[a.length-1];bt(t,p.clone().add(ct(0,-.14,0)),p.clone().add(ct(0,.16,0)),.228,.21,12),bt(t,r(-.1,1.88,.06),r(-.24,1.98,.11),.078,.054,8),bt(t,r(-.24,1.98,.11),r(-.28,2.02,.12),.054,.026,8);const f=[p.clone().add(ct(.04,-.02,-.02)),r(.22,2.66,-.14),r(.39,3.18,-.26),r(.46,3.66,-.33),r(.45,4.02,-.34)];on(t,f,[.155,.138,.122,.114,.122],10),In(t,o,f[4],ct(.06,1,-.05),.122,.175,5);const d=[p.clone().add(ct(-.04,-.02,.02)),r(-.24,2.62,.14),r(-.38,3.16,.25),r(-.44,3.64,.3),r(-.41,3.96,.29)];on(t,d,[.15,.132,.118,.11,.118],10),In(t,o,d[4],ct(-.08,1,.06),.118,.17,5);const m=[d[1].clone(),r(-.56,2.78,.34),r(-.79,3.06,.47),r(-.84,3.44,.49)];on(t,m,[.115,.098,.09,.096],10),In(t,o,m[3],ct(-.18,.98,.12),.096,.145,4);const h=[f[2].clone(),r(.62,3.36,-.18),r(.77,3.64,-.1)];on(t,h,[.108,.092,.098],10),In(t,o,h[2],ct(.28,.95,.14),.098,.148,4);const c=[p.clone().add(ct(-.02,.02,-.04)),r(-.08,2.74,-.34),r(-.14,3.28,-.56),r(-.12,3.7,-.62)];on(t,c,[.128,.11,.098,.104],10),In(t,o,c[3],ct(-.04,.98,-.18),.104,.15,4)}function p3(t,o,e,n,s,r){const a=rt(n,s),u=12;let p=ct(n,a-.18,s);for(let d=1;d<=u;d++){const m=d/u,h=ct(n,a-.18+(r+.18)*m,s);bt(t,p,h,mt(.27,.035,(d-1)/u),mt(.27,.035,m),8),p=h}const f=11;for(let d=0;d<f;d++){const m=d/(f-1),h=a+mt(3.2,r-.35,m),c=mt(3.05,.46,Math.pow(m,.92)),l=d<7?6:5,i=d*.58;for(let v=0;v<l;v++){const x=i+v/l*Math.PI*2+A(e,-.1,.1),g=Math.cos(x),w=Math.sin(x),y=ct(n,h,s),M=ct(n+g*c*.62,h-c*.06,s+w*c*.62),S=ct(n+g*c,h+c*.12,s+w*c);bt(t,y,M,mt(.055,.022,m),mt(.036,.014,m),5),bt(t,M,S,mt(.036,.014,m),.008,4);const z=Math.max(3,Math.round(c*2.2));for(let b=1;b<=z;b++){const k=b/z,T=k<.62?y.clone().lerp(M,k/.62):M.clone().lerp(S,(k-.62)/.38),D=x+(b%2===0?.68:-.68),I=ct(Math.cos(D),.32,Math.sin(D)).normalize();Os(t,o,e,T,I,mt(.38,.16,m),mt(.32,.18,m),.11,5,.06,.24)}}}}function m3(t,o,e,n,s,r,a){const u=rt(n,s),p=A(e,-.05,.05),f=A(e,-.05,.05),d=[0,.22,.46,.68,.84,.93],m=[.64,.72,.64,.48,.26,.07];let h=ct(n,u-.18,s);for(let i=1;i<d.length;i++){const v=d[i],x=ct(n+p*v,u+r*v,s+f*v);bt(t,h,x,a*m[i-1],a*m[i],7),h=x}const c=9;for(let i=0;i<c;i++){const v=.1+i/(c-1)*.84,x=u+r*v,g=n+p*v,w=s+f*v,y=Math.sin(Math.min(1,v*1.04)*Math.PI)*.64+(1-v)*.48,M=a*Math.max(.16,y),S=i<6?6:5;for(let z=0;z<S;z++){const b=i*1.18+z/S*Math.PI*2+A(e,-.22,.22),k=ct(g+Math.cos(b)*M*.52,x,w+Math.sin(b)*M*.52);for(let T=0;T<3;T++){const D=b+(T-1)*.42+A(e,-.15,.15),I=mt(.54,.34,v)*A(e,.84,1.18),E=mt(.24,.16,v)*A(e,.85,1.15),P=I*A(e,.58,.92),C=I*A(e,.08,.22);Ks(o,k,D,I,E,P,C,A(e,.08,.34))}}}const l=ct(n+p*.92,u+r*.9,s+f*.92);for(let i=0;i<8;i++){const v=i*2.39996+e()*.35,x=l.clone().add(ct(Math.cos(v)*.06,A(e,-.06,.14),Math.sin(v)*.06)),g=A(e,.34,.52);Ks(o,x,v,g,A(e,.15,.22),g*A(e,.78,1.05),g*.12,A(e,.1,.34))}}function jr(t,o,e,n,s,r=0){const a=o(t.base.ironGreen),u=o(t.base.steel),p=o(t.base.ceramicWhite),f=rt(e,n)+r;bt(a,ct(e,f-.18-r,n),ct(e,f+.04,n),.075,.075,8),ne(a,e,n,1,0,-.14,.14,-.14,.14,f-.02,f+.035);for(const l of[-.1,.1])for(const i of[-.1,.1])bt(u,ct(e+l,f+.03,n+i),ct(e+l,f+.055,n+i),.012,.012,6);const d=f+s-.56;bt(a,ct(e,f+.035,n),ct(e,f+.52,n),.095,.068,10),bt(a,ct(e,f+.52,n),ct(e,d,n),.056,.038,10),bt(a,ct(e,f+.49,n),ct(e,f+.55,n),.088,.078,10);const m=d+.09,h=m+.28,c=h+.19;bt(a,ct(e,d,n),ct(e,m,n),.065,.14,6),bt(p,ct(e,m,n),ct(e,h,n),.135,.195,6);for(let l=0;l<6;l++){const i=l/6*Math.PI*2;bt(a,ct(e+Math.cos(i)*.142,m,n+Math.sin(i)*.142),ct(e+Math.cos(i)*.202,h,n+Math.sin(i)*.202),.011,.011,4)}bt(a,ct(e,h,n),ct(e,c,n),.25,.025,6),bt(a,ct(e,c,n),ct(e,c+.08,n),.024,.008,6)}function Fr(t,o,e,n,s=.87){const r=o(t.redStripe),a=o(t.base.lifeRing),u=o(t.base.ironBlack),p=rt(e,n);bt(u,ct(e,p-.14,n),ct(e,p+.04,n),.092,.085,10),bt(r,ct(e,p+.02,n),ct(e,p+s-.04,n),.075,.075,10),bt(a,ct(e,p+s-.04,n),ct(e,p+s,n),.075,.042,10)}function Nr(t,o,e,n,s=0){const r=o(t.base.painted),a=o(t.base.lifeRing),u=o(t.redStripe),p=o(t.base.ironBlack),f=o(t.base.steel),d=n[0]-e[0],m=n[1]-e[1],h=Math.hypot(d,m)||1,c=d/h,l=m/h,i=rt(e[0],e[1]),v=rt(n[0],n[1]);ne(p,e[0],e[1],c,l,-.21,.21,-.19,.19,i-.12,i+.08),ne(r,e[0],e[1],c,l,-.19,.19,-.17,.17,i+.08,i+1.04),ne(a,e[0],e[1],c,l,-.2,.2,-.18,.18,i+1.04,i+1.12),bt(f,ct(e[0]-l*.17,i+.95,e[1]+c*.17),ct(e[0]-l*.25,i+.95,e[1]+c*.25),.075,.068,8);const x=-l,g=c,w=.21,y=ct(e[0]+x*w+c*.05,i+.95,e[1]+g*w+l*.05),M=ct(n[0]+x*w-c*.02,v+.95,n[1]+g*w-l*.02),S=y.distanceTo(M);if(s>0){const T=e[0]+x*w,D=i+.95,I=e[1]+g*w,E=s*Math.PI/180,P=Math.cos(E),C=Math.sin(E),G=(L,q,W)=>[T+c*(L*P-q*C)+x*W,D+L*C+q*P,I+l*(L*P-q*C)+g*W];Ne(u,[G(-.04,-.045,-.024),G(S,-.045,-.024),G(S,-.045,.024),G(-.04,-.045,.024)],[G(-.04,.045,-.024),G(S,.045,-.024),G(S,.045,.024),G(-.04,.045,.024)])}else{const T=(y.x+M.x)*.5,D=(y.z+M.z)*.5,I=(y.y+M.y)*.5;ne(u,T,D,c,l,-S*.5,S*.5,-.024,.024,I-.045,I+.045)}const z=n[0]+x*w,b=n[1]+g*w,k=rt(z,b);ne(f,z,b,c,l,-.11,.11,-.11,.11,k-.1,k+.025),ne(a,z,b,c,l,-.04,.04,-.04,.04,k+.025,k+.91),bt(a,ct(z,k+.9,b),ct(z+x*.075,k+1.03,b+g*.075),.018,.014,6),bt(a,ct(z,k+.9,b),ct(z-x*.075,k+1.03,b-g*.075),.018,.014,6),ne(p,z,b,c,l,-.09,-.04,-.04,.04,k+.52,k+.64)}function v3(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),r=o(t.tyre),a=o(t.base.steel),u=o(t.base.ironBlack),p=o(t.base.ceramicWhite),f=o(t.base.lifeRing),d=e.length,m=e.width,h=e.height,c=Math.cos(e.angle),l=Math.sin(e.angle),i=-l,v=c,x=d*.31,g=rt(e.x-c*x,e.z-l*x),w=rt(e.x+c*x,e.z+l*x),y=N=>mt(g,w,N/(2*x)+.5),M=(N,Y,Q)=>[e.x+c*N+i*Q,y(N)+Y,e.z+l*N+v*Q],S=(N,Y,Q,ot,at)=>[M(N,at,Q),M(Y,at,Q),M(Y,at,ot),M(N,at,ot)],z=h>1.53,b=h<=1.47,k=z?.33:.3,T=.2,D=m*.5,I=d*.5,E=z?.88:.78,P=z?.78:.67;for(const N of[-1,1]){const Y=N*x,Q=y(Y)+k;for(const ot of[-1,1]){const at=ot*(D-T*.54),Ct=ct(e.x+c*Y+i*(at-ot*T*.5),Q,e.z+l*Y+v*(at-ot*T*.5)),qt=ct(e.x+c*Y+i*(at+ot*T*.5),Q,e.z+l*Y+v*(at+ot*T*.5));bt(r,Ct,qt,k,k,10);const _t=ct(e.x+c*Y+i*(at+ot*(T*.5-.01)),Q,e.z+l*Y+v*(at+ot*(T*.5-.01))),t0=ct(e.x+c*Y+i*(at+ot*(T*.5+.016)),Q,e.z+l*Y+v*(at+ot*(T*.5+.016)));bt(a,_t,t0,k*.62,k*.54,8)}}Ne(u,S(-I+.08,I-.08,-D+.12,D-.12,.19),S(-I+.06,I-.06,-D+.08,D-.08,.34));for(const N of[-1,1]){const Y=N*x;Ne(u,S(Y-k*1.12,Y+k*1.12,-D+.04,D-.04,.24),S(Y-k*1.02,Y+k*1.02,-D+.05,D-.05,k*2+.06))}n.seed=e.seed;const C=I*.44;Ne(n,S(C,I,-D+.05,D-.05,.24),S(C,I-.08,-D+.09,D-.09,P));const G=b||z?-I+.12:-I*.66;Ne(n,S(G,C,-D,D,.24),S(G,C,-D+.04,D-.04,E)),Ne(n,S(-I,G,-D+.04,D-.04,.25),S(-I+.06,G,-D+.08,D-.08,b||z?E:E-.05));const L=I*.12,q=z?-I+.24:b?-I+.3:-I*.52,W=z?-I+.08:b?-I+.1:-I*.68,F=D*.77,j=D-.06;Ne(s,S(W,C-.02,-j,j,E-.02),S(q,L,-F,F,h-.055)),Ne(n,S(q-.03,L+.03,-F-.02,F+.02,h-.06),S(q+.06,L-.04,-F+.06,F-.06,h));for(const N of[-1,1]){const Y=N*(j+.008),Q=N*(F+.006);bt(n,ct(...M(C-.02,E-.01,Y)),ct(...M(L,h-.05,Q)),.036,.032,5);const ot=mt(q,L,.52);bt(u,ct(...M(ot,E-.01,Y)),ct(...M(ot,h-.05,Q)),.034,.03,5),bt(n,ct(...M(W+.03,E-.01,Y)),ct(...M(q+.02,h-.05,Q)),.048,.042,5);const at=C-.14,Ct=ct(...M(at,E+.03,N*(D-.03))),qt=ct(...M(at-.03,E+.06,N*(D+.13)));bt(u,Ct,qt,.018,.016,4),Ne(n,S(at-.09,at+.03,N*(D+.05),N*(D+.17),E+.02),S(at-.08,at+.02,N*(D+.06),N*(D+.16),E+.12))}Ne(u,S(I-.05,I+.006,-.34,.34,.39),S(I-.06,I-.005,-.32,.32,.55));for(const N of[-1,1]){const Y=N<0?-D+.12:D-.42,Q=N<0?-D+.42:D-.12;Ne(p,S(I-.07,I+.004,Y,Q,.48),S(I-.09,I-.015,Y,Q,.62)),Ne(f,S(-I-.006,-I+.06,Y,Q,.54),S(-I+.006,-I+.07,Y,Q,.69))}Ne(p,S(I-.02,I+.012,-.25,.25,.29),S(I-.02,I+.01,-.25,.25,.4)),Ne(p,S(-I-.012,-I+.02,-.25,.25,.34),S(-I-.01,-I+.02,-.25,.25,.45))}function g1(t,o,e,n,s,r,a,u,p,f,d){const m=e(t),h=e(o.base.ironBlack),c=e(o.tyre),l=-a,i=r,v=d??rt(n,s),x=u*.5,g=p*.5;for(const y of[-1,1])for(const M of[-1,1]){const S=n+r*y*(x-.16)+l*M*(g-.16),z=s+a*y*(x-.16)+i*M*(g-.16);bt(c,ct(S-r*.03,v+.1,z-a*.03),ct(S+r*.03,v+.1,z+a*.03),.1,.1,8)}const w=(y,M,S)=>[n+r*y+l*S,v+M,s+a*y+i*S];Ne(m,[w(-x+.07,.18,-g+.07),w(x-.07,.18,-g+.07),w(x-.07,.18,g-.07),w(-x+.07,.18,g-.07)],[w(-x+.02,f-.16,-g+.02),w(x-.02,f-.16,-g+.02),w(x-.02,f-.16,g-.02),w(-x+.02,f-.16,g-.02)]),ne(m,n,s,r,a,-x-.02,x+.02,-g-.02,g+.02,v+f-.16,v+f-.08),Ne(m,[w(-x,f-.08,-g),w(x,f-.08,-g),w(x,f-.08,g),w(-x,f-.08,g)],[w(-x+.1,f,-g+.08),w(x-.1,f,-g+.08),w(x-.1,f,g-.08),w(-x+.1,f,g-.08)]);for(const y of[-1,1])bt(h,ct(n+r*y*(x-.02),v+f*.56,s+a*y*(x-.02)),ct(n+r*y*(x+.07),v+f*.56,s+a*y*(x+.07)),.032,.028,6);ne(h,n,s,r,a,-x*.6,x*.6,g+.01,g+.05,v+f-.14,v+f-.1)}function g3(t,o,e,n,s,r){const a=o(t.greenIgloo),u=o(t.base.ironBlack),p=o(t.base.steel),f=rt(e,n);bt(u,ct(e,f-.08,n),ct(e,f+.1,n),.74,.72,12);const d=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let l=0;l+1<d.length;l++)bt(a,ct(e,f+d[l][0],n),ct(e,f+d[l+1][0],n),d[l][1],d[l+1][1],12);bt(p,ct(e,f+1.63,n),ct(e,f+1.78,n),.06,.04,8);const m=Math.hypot(s,r)||1,h=s/m,c=r/m;bt(u,ct(e+h*.56,f+1.16,n+c*.56),ct(e+h*.69,f+1.2,n+c*.69),.14,.13,10)}function w3(t,o,e,n,s,r){const a=o(t.base.timberBench),u=o(t.base.ironBlack),p=rt(e,n),f=Math.hypot(s,r)||1,d=s/f,h=r/f,c=-d,l=1.55;for(let i=0;i<4;i++){const v=-.15+i*.105;ne(a,e,n,h,c,-l*.5,l*.5,v-.044,v+.044,p+.425,p+.458)}for(let i=0;i<3;i++){const v=-.22-i*.025,x=p+.54+i*.115;ne(a,e,n,h,c,-l*.5,l*.5,v-.016,v+.016,x,x+.088)}for(const i of[-l*.5+.14,l*.5-.14])ne(u,e,n,h,c,i-.024,i+.024,.15,.2,p-.08,p+.44),ne(u,e,n,h,c,i-.024,i+.024,-.25,-.2,p-.08,p+.86),ne(u,e,n,h,c,i-.02,i+.02,-.22,.19,p+.39,p+.43),ne(u,e,n,h,c,i-.022,i+.022,-.22,.18,p+.61,p+.645),ne(u,e,n,h,c,i-.018,i+.018,.14,.18,p+.43,p+.62)}function x3(t,o,e,n,s,r){const a=o(t.base.steel),u=o(t.base.ceramicWhite),p=o(t.base.ironBlack),f=o(t.carGlass),d=rt(e,n),m=Math.hypot(s,r)||1,h=s/m,c=r/m,l=c,i=-h,v=3.25;bt(a,ct(e,d-.15,n),ct(e,d+v,n),.042,.036,10);const x=d+.84,g=d+2.28;ne(a,e,n,l,i,-.37,.37,.04,.072,x-.02,g+.02),ne(u,e,n,l,i,-.34,.34,.072,.08,x,g),ne(u,e,n,l,i,-.34,.34,.032,.04,x,g),ne(p,e,n,l,i,-.055,.055,.02,.14,d+2.7,d+2.79);const w=d+v;bt(p,ct(e,w-.02,n),ct(e+h*.42,w+.13,n+c*.42),.034,.028,6);const y=e+h*.44,M=n+c*.44,S=w+.14,z=(b,k,T)=>[y+l*b+h*T,S+k+T*.3,M+i*b+c*T];Ne(p,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),Ne(f,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),Ne(u,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function b3(t,o,e,n,s,r){const a=o(t.base.steel),u=o(t.disabledBlue),p=o(t.base.ceramicWhite),f=rt(e,n),d=Math.hypot(s,r)||1,m=s/d,c=r/d,l=-m,i=2.15;bt(a,ct(e,f-.14,n),ct(e,f+i,n),.032,.03,8);const v=f+i-.48,x=f+i;ne(a,e,n,c,l,-.24,.24,.025,.042,v,x),ne(u,e,n,c,l,-.23,.23,.042,.05,v+.01,x-.01);const g=.05,w=.055;ne(p,e,n,c,l,-.215,.215,g,w,x-.036,x-.018),ne(p,e,n,c,l,-.215,.215,g,w,v+.018,v+.036),ne(p,e,n,c,l,-.215,-.197,g,w,v+.036,x-.036),ne(p,e,n,c,l,.197,.215,g,w,v+.036,x-.036);const y=(v+x)*.5;ne(p,e,n,c,l,-.045,.005,g,w,y+.095,y+.145),ne(p,e,n,c,l,-.035,0,g,w,y-.015,y+.085),ne(p,e,n,c,l,-.035,.08,g,w,y-.025,y+.008),ne(p,e,n,c,l,.06,.095,g,w,y-.115,y-.015),ne(p,e,n,c,l,-.115,.035,g,w,y-.13,y-.105),ne(p,e,n,c,l,-.12,-.095,g,w,y-.11,y-.02)}function y3(t,o){var f;const e=Jt(39601),n=o(t.base.bark),s=o(t.base.palmBark),r=o(t.base.timberGreen),a=o(t.base.foliageCore),u=o(t.leaf),p=X1(e,.55,(d,m,h,c,l)=>bt(n,d,m,h,c,l),(d,m,h,c,l,i,v)=>Ks(u,d,m,h,c,l,i,v));{const[d,m]=C1,h=.16,c=[],l=36;for(let x=0;x<l;x++){const g=x/l*Math.PI*2;c.push([d+Math.cos(g)*4.45,m+Math.sin(g)*4.45])}Is(a,n,u,e,c,.85,.78,!0,h,.15,.38);const i=es.island.tallPalm;fs(s,r,u,e,i.x,i.z,i.height,18);const v=es.island.euphorbia;d3(n,r,e,v.x,v.z,v.height,h);for(const x of es.island.plants){const[g,w]=x.at;m1(s,r,u,e,g,w,x.scale,h)}for(const[x,g,w]of[[d+1.55,m-1.25,.95],[d-1.35,m+1.85,.85],[d+2,m+.15,.8]])v1(n,u,e,x,g,w,h)}{const d=es.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<Kn.length;M++){const[S,z]=Kn[M],b=(f=d[M])==null?void 0:f.at,k=Number.isFinite(S)?S:b?b[0]:-80,T=Number.isFinite(z)?z:b?b[1]:-30;fs(s,r,u,e,k,T,m[M%m.length],16)}const h=xn.junctionLawn,[c,l]=be(h.pollardedTree.s,h.pollardedTree.o);u3(n,e,c,l);const[i,v]=be(h.featheryTree.s,h.featheryTree.o);en(n,u,e,i,v,6.4,2.8,.34,.72,.2,5);const[x,g]=be(h.birdOfParadise.s,h.birdOfParadise.o);wa(r,u,e,x,g,.85);const[w,y]=xn.junctionLantern.at;jr(t,o,w,y,xn.junctionLantern.height,.1);for(const M of es.westStripTrees.items){const[S,z]=M.at,b=Lr(S,z);M.kind==="palm"?fs(s,r,u,e,S,z,9.4*M.scale,16,b):en(n,u,e,S,z,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,b)}for(const[M,S]of[[10,24],[32,46],[54,68],[82,95]])Is(a,n,u,e,[as(M,3.65),as(S,3.65)],.55,.65,!1,0,.16,.38,Lr)}{const d=o(t.plaster),m=o(t.base.timberDark),h=o(t.base.ironBlack),c=-42.75,l=-41.25,i=6.95,v=(b,k)=>{const T=Math.abs(k-b),D=Math.max(1,Math.ceil(T/4));for(let P=0;P<D;P++){const C=mt(b,k,P/D),G=mt(b,k,(P+1)/D),L=Fe(C,i-.55),q=Fe(C,i+.55),W=Fe(G,i-.55),F=Fe(G,i+.55),j=rt(L[0],L[1]),N=rt(W[0],W[1]),Y=4.1+.35*Math.sin(C*.17),Q=4.1+.35*Math.sin(G*.17);Ne(a,[[L[0],j-.18,L[1]],[W[0],N-.18,W[1]],[F[0],N-.18,F[1]],[q[0],j-.18,q[1]]],[[L[0],j+Y,L[1]],[W[0],N+Q,W[1]],[F[0],N+Q,F[1]],[q[0],j+Y,q[1]]])}const E=Math.max(1,Math.round(T/1.85));for(let P=0;P<E;P++){const C=mt(b+.7,k-.7,E>1?P/(E-1):.5),[G,L]=Fe(C,i+A(e,-.18,.18)),q=A(e,4.5,6);m3(a,u,e,G,L,q,A(e,.72,.94))}};v(-98,c-.25),v(l+.25,-6);{const b=Fe(c,i),k=Fe(l,i),T=k[0]-b[0],D=k[1]-b[1],I=Math.hypot(T,D)||1,E=T/I,P=D/I,C=Fe((c+l)*.5,i),G=rt(C[0],C[1]);for(const q of[c-.18,l+.18]){const[W,F]=Fe(q,i-.1),j=rt(W,F);ne(d,W,F,E,P,-.18,.18,-.2,.2,j-.16,j+2.28),ne(d,W,F,E,P,-.22,.22,-.24,.24,j+2.28,j+2.36)}const L=9;for(let q=0;q<L;q++){const W=mt(-I*.48,I*.48,q/L),F=mt(-I*.48,I*.48,(q+.86)/L);ne(m,C[0],C[1],E,P,W,F,-.028,.028,G+.05,G+2.02)}ne(m,C[0],C[1],E,P,-I*.49,I*.49,-.045,.045,G+.35,G+.47),ne(m,C[0],C[1],E,P,-I*.49,I*.49,-.045,.045,G+1.56,G+1.68),ne(h,C[0],C[1],E,P,I*.34,I*.46,-.06,.06,G+1.02,G+1.12)}const x=[[-36,7.1,11.4,4.6],[-42.7,-4.6,10.8,4.3],[-51.9,-20.1,10.4,4.1],[-2.2,48.2,12.2,4.9],[1.8,49,11.2,4.4]];for(const[b,k,T,D]of x)en(n,u,e,b,k,T,D,1.55,1.98,.32,6);for(const b of es.eastRoadTrees.items.slice(0,4)){const[k,T]=b.at;en(n,u,e,k,T,9.2*b.scale,3.1*b.scale,.22,.52,.24,5)}const[g,w]=[-100.4,-70.6];fs(s,r,u,e,g,w,11.2,18,rt(g,w)+.195);const[y,M]=Fe(2.6,-5.6),[S,z]=Fe(8.2,-4.4);fs(s,r,u,e,y,M,11.8,18),fs(s,r,u,e,S,z,10.6,16)}{const d=oo.parterre.corners,[m,h,c,l]=d,i=(m[0]+h[0]+c[0]+l[0])/4,v=(m[1]+h[1]+c[1]+l[1])/4,x=h[0]-m[0],g=h[1]-m[1],w=Math.hypot(x,g)||1,y=x/w,M=g/w,S=l[0]-m[0],z=l[1]-m[1],b=Math.hypot(S,z)||1,k=S/b,T=z/b,D=w*.5,I=b*.5,E=(X,nt)=>[i+y*X+k*nt,v+M*X+T*nt],P=oo.parterre.hedge.inset,C=D-P,G=I-P;Is(a,n,u,e,[E(-C,-G),E(C,-G),E(C,G),E(-C,G)],.55,.65,!0,.04,.14,.36);const[L,q]=oo.parterre.fountain.centre,W=[];for(let X=0;X<24;X++){const nt=X/24*Math.PI*2;W.push([L+Math.cos(nt)*oo.parterre.innerRingRadius,q+Math.sin(nt)*oo.parterre.innerRingRadius])}Is(a,n,u,e,W,.36,.48,!0,.04,.14,.36);for(const X of[-1,1])for(const nt of[-1,1]){const ut=[E(X*(C-1.15),nt*(G-1.25)),E(X*.9,nt*(G-1.25)),E(X*.9,nt*3.8),E(X*(C-1.15),nt*1.6)];Is(a,n,u,e,ut,.32,.44,!0,.04,.14,.38);const[Mt,wt]=E(X*(C-2),nt*(G-2.3));p.shrub(ct(Mt,rt(Mt,wt)-.1,wt),X*2+nt,.52,.55,1.68)}const[F,j]=oo.parterre.nwCorner.topiaryAt,N=rt(F,j);bt(n,ct(F,N-.14,j),ct(F,N+.55,j),.13,.1,8),bt(a,ct(F,N+.42,j),ct(F,N+1.38,j),.56,.54,12);for(let X=0;X<18;X++){const nt=X/18*Math.PI*2,ut=N+.48+X%3*.32;Os(n,u,e,ct(F,ut,j),ct(Math.cos(nt),.25,Math.sin(nt)).normalize(),.52,.22,.12,4,.12,.34)}const[Y,Q]=oo.parterre.nwCorner.yuccaAt;v1(n,u,e,Y,Q,.72);const ot=.18;Is(a,n,u,e,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,ot,.14,.38);for(const X of es.southEnd.plants){const[nt,ut]=X.at;X.kind==="norfolk_pine"?p3(n,u,e,nt,ut,13.5):X.kind==="fan_palm"?m1(s,r,u,e,nt,ut,X.scale,ot):X.kind==="bird_of_paradise"?wa(r,u,e,nt,ut,X.scale,ot):fs(s,r,u,e,nt,ut,9.2*X.scale,16,rt(nt,ut)+ot)}v1(n,u,e,-52.6,34.8,.85,.08),v1(n,u,e,-47.2,32.4,.78,ot);const at=oo.courtyard;en(n,u,e,at.shadeTree.at[0],at.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),fs(s,r,u,e,at.officePalm.at[0],at.officePalm.at[1],10.6,16);for(const X of at.southPalms)m1(s,r,u,e,X.at[0],X.at[1],X.scale);const[Ct,qt]=Le.binYard.front,_t=qt[0]-Ct[0],t0=qt[1]-Ct[1],p0=Math.hypot(_t,t0)||1,q0=_t/p0,J0=t0/p0,W0=-.8547,$t=.5191,y0=(X,nt)=>[Ct[0]+q0*X+W0*nt,Ct[1]+J0*X+$t*nt],_0=rt((Ct[0]+qt[0])*.5,(Ct[1]+qt[1])*.5),re=_0+2.72;for(const[X,nt]of[[3.75,.34],[10.4,-.32]]){const[ut,Mt]=y0(X,nt),[wt,Et]=y0(X+.15,nt*.6),[kt,It]=y0(X+.3,.02),Lt=ct(ut,rt(ut,Mt)-.16,Mt),Nt=ct(wt,_0+1.35,Et),r0=ct(kt,re+.12,It);bt(n,Lt,Nt,.09,.068,7),bt(n,Nt,r0,.068,.052,6)}const Ft=y0(.4,.02),T0=y0(13.8,.02);bt(n,ct(Ft[0],re+.14,Ft[1]),ct(T0[0],re+.14,T0[1]),.048,.036,6);const O0=22;for(let X=0;X<O0;X++){const nt=mt(.5,13.7,X/(O0-1)),[ut,Mt]=y0(nt,.08),wt=.72+.28*Math.sin(X*1.3);ne(a,ut,Mt,q0,J0,-.38,.38,-.34,.34,re-.12,re+wt*.76);const Et=ct(ut,re+.15,Mt);for(let kt=0;kt<3;kt++){const It=ct(W0*A(e,-.45,.55)+q0*A(e,-.4,.4),A(e,.45,.92),$t*A(e,-.45,.55)+J0*A(e,-.4,.4)).normalize(),Lt=kt===0||e()<.55;Os(n,u,e,Et,It,wt*A(e,.65,1.05),.26,.16,6,Lt?1.05:.14,Lt?1.45:.38)}for(const kt of[1,-1]){const It=kt>0?A(e,.32,.64):A(e,.28,.52),Lt=ct(ut+W0*kt*.22,re+.06,Mt+$t*kt*.22),Nt=ct(W0*kt*.42,-.88,$t*kt*.42).normalize(),r0=e()<.65;Os(n,u,e,Lt,Nt,It,.24,.15,6,r0?1.08:.16,r0?1.44:.36)}}const Yt=Le.binStoreDetails.front.shrub;Is(a,n,u,e,[y0(Yt.from,.48),y0(Yt.to,.48)],Yt.depth,Yt.height,!1,0,.12,.34);const Ot=Le.binStoreDetails.front.planter,[l0,$]=y0(Ot.t,.375);p.shrub(ct(l0,_0+.42,$),9.1,Ot.plantHeight,.42,1.24)}{const[d,m]=co.barriers;Nr(t,o,d.pivot,d.restPost,0),d.bollard&&Fr(t,o,d.bollard[0],d.bollard[1],.87),Nr(t,o,m.pivot,m.restPost,68);const[h,c]=ko.lantern.at;jr(t,o,h,c,3.55,.05);{const Yt=ko.juanGrisMouth.planter,[Ot,l0]=Yt.at,$=rt(Ot,l0);p.climber(ct(Ot,$+Yt.height-.12,l0),ct(Ot-.15,$+1.05,l0-.1),ct(Ot-.4,$+1.75,l0-.18),1.26)}const l=.195,i=.22;for(const Yt of ko.planting){const[Ot,l0]=Yt.at;Yt.kind==="bird_of_paradise"?wa(r,u,e,Ot,l0,Yt.scale,l):Yt.kind==="cycad"?m1(s,r,u,e,Ot,l0,Yt.scale*.65,l):Yt.kind==="feathery_tree"?en(n,u,e,Ot,l0,5.4*Yt.scale,2.3*Yt.scale,.32,.68,.17,4,rt(Ot,l0)+l):Yt.kind==="bougainvillea"&&p.shrub(ct(Ot,rt(Ot,l0)+i-.04,l0),Ot,1.2*Yt.scale,.85*Yt.scale,1.28)}for(const Yt of hc)v3(t,o,Yt);const[v,x]=co.southRow.points,g=te(v,[x[0]-v[0],x[1]-v[1]]),[w,y]=Z(g,6.35,2.05);b3(t,o,w,y,-g.cx,-g.cz);const[M,S]=Z(g,1.45,2.05);Fr(t,o,M,S,.87);const[z,b]=oo.parterre.nwCorner.benchAt;w3(t,o,z,b,-.85,.52);const[k,T]=oo.parterre.nwCorner.signAt;x3(t,o,k,T,-.52,-.85);const[D,I]=Le.binYard.front,E=I[0]-D[0],P=I[1]-D[1],C=Math.hypot(E,P)||1,G=E/C,L=P/C,q=Le.frame.east,W=rt((D[0]+I[0])*.5,(D[1]+I[1])*.5)+.02,F=Le.binStoreDetails.containers,[j,N,Y]=F.size;for(let Yt=0;Yt<F.count;Yt++){const Ot=mt(F.from,F.to,Yt/Math.max(1,F.count-1)),l0=D[0]+G*Ot+q[0]*F.inward,$=D[1]+L*Ot+q[1]*F.inward;g1(t.yellowBin,t,o,l0,$,G,L,j,N,Y,W)}{const Yt=o(t.base.ironBlack),Ot=o(t.base.ceramicWhite),l0=Le.binStoreDetails.inside.lantern,$=-11.5+l0.fromNorthWall,[X,nt]=Fe($,-.14),[ut,Mt]=Fe($,-.14-l0.out),wt=Math.min(W+l0.y,W+2.35);ne(Yt,X,nt,G,L,-.05,.05,-.02,.02,wt-.34,wt+.08),bt(Yt,ct(X,wt,nt),ct(ut,wt,Mt),.018,.016,6),bt(Yt,ct(X,wt-.3,nt),ct(mt(X,ut,.72),wt,mt(nt,Mt,.72)),.013,.012,5),bt(Yt,ct(ut,wt,Mt),ct(ut,wt+.08,Mt),.04,.1,6),bt(Ot,ct(ut,wt+.08,Mt),ct(ut,wt+.32,Mt),.1,.15,6),bt(Yt,ct(ut,wt+.32,Mt),ct(ut,wt+.48,Mt),.19,.02,6)}const Q=[-34.24,9.81],ot=[-5.33,43.75],at=Math.hypot(ot[0]-Q[0],ot[1]-Q[1])||1,Ct=(ot[0]-Q[0])/at,qt=(ot[1]-Q[1])/at,_t=-qt,t0=Ct,p0=(Yt,Ot)=>[Q[0]+Ct*Yt+_t*Ot,Q[1]+qt*Yt+t0*Ot];for(const Yt of[17.4,19.3]){const[Ot,l0]=p0(Yt,1.05);g3(t,o,Ot,l0,_t,t0)}const[q0,J0]=p0(21.4,1);g1(t.disabledBlue,t,o,q0,J0,Ct,qt,1.32,1.04,1.44);const[W0,$t]=p0(23.1,1);g1(t.yellowBin,t,o,W0,$t,Ct,qt,1.32,1.04,1.44);const[y0,_0,re]=Vn.containers.size,Ft=Math.atan2(49.6-48.9,-6.6- -8),T0=Math.cos(Ft),O0=Math.sin(Ft);for(const[Yt,Ot]of Vn.containers.centres)g1(t.greyBin,t,o,Yt,Ot,T0,O0,y0,_0,re);{const[Yt,Ot]=Ea,l0=rt(Yt,Ot),$=o(t.blueBollard),X=o(t.base.ironBlack);bt(X,ct(Yt,l0-.14,Ot),ct(Yt,l0+.04,Ot),.155,.148,14),bt($,ct(Yt,l0+.02,Ot),ct(Yt,l0+.72,Ot),.14,.14,14),bt($,ct(Yt,l0+.72,Ot),ct(Yt,l0+.78,Ot),.14,.095,14)}}}function M3(t,o){const e=new po;e.name="X3";const n=h3(t),s=new Map;function r(a){let u=s.get(a);return u||(u=new j0,s.set(a,u)),u}l3(n,r,o),c3(n,r),y3(n,r);for(const[a,u]of s){if(u.vertexCount===0)continue;const p=new V0(u.build(),a);p.receiveShadow=!0,p.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel,p.name="X3-"+(a.name||"mesh"),e.add(p)}return e}function z3(t,o){const e=Jt(2446),n=o(t.bark),s=o(b0({key:"e1-garden",params:{side:Io},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=X1(e,.65,(h,c,l,i,v)=>bt(n,h,c,l,i,v),(h,c,l,i,v,x,g)=>{const w=new J(-Math.sin(c),0,Math.cos(c)).multiplyScalar(i*.5),y=h.clone().add(new J(Math.cos(c)*l,v-x,Math.sin(c)*l)),M=h.clone().lerp(y,.48);M.y+=x*.26,s.seed=g,s.quad(ze(h),ze(M.clone().add(w)),ze(y),ze(M.sub(w)))}),{pollardedTree:a,floweringShrub:u,lantern:p}=xn.furtherNorthLawn,f=P0(a.s,a.o,ee+1.78);bt(n,P0(a.s,a.o,ee),f,.21,.16,9);for(let h=0;h<7;h++){const c=P0(a.s+.48*Math.cos(h*2.4),a.o+.46*Math.sin(h*2.4),ee+2.25+e()*.44);bt(n,f,c,.11,.064,8),r.shrub(c,h,.42,.21)}r.shrub(P0(u.s,u.o,ee),u.s,u.height,u.radius,1.2);for(const h of[-1,1])r.climber(P0(104.2+h*.83,-4.35,ee),P0(104.2+h*.76,-4.38,1.43),P0(104.2+h*1.63,-4.39,1.83),1.25);const d=o(t.ironGreen);bt(d,P0(p.s,p.o,ee),P0(p.s,p.o,p.height+ee),.048,.033,10),bt(d,P0(p.s,p.o,p.height+ee),P0(p.s,p.o,p.height+ee+.08),.09,.2,8),bt(o(t.ceramicWhite),P0(p.s,p.o,p.height+ee+.08),P0(p.s,p.o,p.height+ee+.35),.15,.21,8),bt(d,P0(p.s,p.o,p.height+ee+.35),P0(p.s,p.o,p.height+ee+.55),.26,.017,8);const m=o(t.timberGreen);for(const h of xn.candelabraCacti.items){const c=P0(h.s,h.o,.88);bt(n,P0(h.s,h.o,-.36),c,h.trunkRadius,h.trunkRadius*.68,9);for(let l=0;l<22;l++){const i=l*2.4,v=(.12+.32*e())*h.spread,x=h.s+Math.cos(i)*v,g=h.o+Math.sin(i)*v*.68,w=P0(x,g,1.5+e()*.61),y=P0(x,g,h.height-.9*e());bt(m,c,w,.105,.086,6),bt(m,w,y,.091,.045,6);const M=P0(x+.19*Math.cos(i),g+.19*Math.sin(i),w.y+.35);bt(m,w,M,.071,.056,6),bt(m,M,P0(x+.19*Math.cos(i),g+.19*Math.sin(i),y.y-.26),.055,.027,6)}}return r}function S3(t,o){const e=new po;e.name="E1";const n=new Map;function s(l){return n.has(l)||n.set(l,new j0),n.get(l)}function r(l,i,v){const[x,g]=be(l,i);return[x,v,g]}function a(l,i,v,x,g,w,y,M=y){Ze(s(l),[r(i,x,y),r(i,g,y),r(v,g,M),r(v,x,M)],0,w)}const u=s(o),p=[[un,0],[un+.5,-.012],[90.8,-.012],[93.1,ee-.014],[yn,ee-.014]];for(let l=1;l<p.length;l++){const[i,v]=p[l-1],[x,g]=p[l];u.quad(r(i,-6,0),r(i,-5,v),r(x,-5,g),r(x,-6,0)),u.quad(r(i,-5,v),r(i,2,v),r(x,2,g),r(x,-5,g)),u.quad(r(i,2,v),r(i,3,0),r(x,3,0),r(x,2,g))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const f=Rc();a(f,un,Gn,-.95,.95,-.4,0),a(f,Gn,$n,Rn,.95,-.4,0,ee);for(const[l,i]of[Gn,Ws[1],Ws[0]].entries()){const v=[Ws[1],Ws[0],$n][l],x=rn((i+v)/2,-.4);a(t.stucco,i,v,-.95,Rn,-.4,x-.032);const g=l===2?v:v-.085;a(f,i,g,-.95,Rn,x-.032,x),g<v&&a(t.junctionStone,g,v,-.95,Rn,x-.032,x)}a(f,$n,96.6,-.95,.95,-.4,ee),a(f,94.6,96.6,-2,-.95,-.4,ee),a(f,96.6,yn,-.95,.95,-.4,ee),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,ee);const d=ea.gardenWall;a(t.stucco,...sn(d.s),-4.76,-4.54,-.4,ee+d.heightStart,ee+d.heightEnd),a(t.stucco,...sn(d.s),-4.23,-4.07,-.4,ee+.15,ee+.38),a(t.stucco,un,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+rn(93,.6));for(const l of[83.5,90]){a(t.timberDark,l-.47,l+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)a(t.timber,l-.45+i*.114,l-.344+i*.114,1.18,1.21,.02,1.86)}for(let l=0;l<24;l++){const i=d.door.s-.575+l*.048,v=x=>Math.sqrt(Math.max(0,x*x-(i+.024-d.door.s)**2));a(t.painted,i,i+.048,-4.55,-4.46,ee,ee+1.58+v(.58)),Math.abs(i+.024-d.door.s)<.46&&a(t.timberDark,i,i+.047,-4.47,-4.44,ee,ee+1.49+v(.46))}const m=z3(t,s);for(const l of Zr.planters){const[i,v]=l.s;if(i<71||v>yn)continue;const[x,g]=[...l.o].sort((M,S)=>M-S),w=M=>Math.max(rn(M,x),rn(M,g),rn(M,.5))+l.height,y=[i,Gn,...Ws.slice().reverse(),v].filter(M=>M>=i&&M<=v);for(let M=1;M<y.length;M++){const S=y[M-1],z=y[M];a(t.painted,S,z,x,g,-.4,w(S),w(z));const b=Math.min(.055,(g-x)*.2);a(t.soil,S+.025,z-.025,x+b,g-b,-.38,w(S)+.006,w(z)+.006);const k=l.height>.3||l.id==="cervantes-alberto-corner-bed";k&&l.coping!=="brick"&&a(t.foliageCore,S+.008,z-.008,x+.074,g-.074,Math.min(w(S),w(z)),w(S)+.89,w(z)+.89);const T=Math.ceil((z-S)/.5);for(let D=0;D<T;D++){const I=(D+.5)/T,E=S+(z-S)*I,P=P0(E,(x+g)/2,w(S)*(1-I)+w(z)*I);m.shrub(P,E,l.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(g-x)*.4),k?0:1.25)}}l.coping==="brick"&&a(t.terracotta,i,v,x-.015,x+.135,w(i),w(i)+.038)}const h=ea.seatPillar;a(t.stucco,...sn(h.s),-1.8,-.95,-.4,ee+h.seatHeight),a(t.stucco,...sn(h.s),-1.8,-1.37,ee+h.seatHeight,ee+h.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,ee+h.pillarHeight,ee+h.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,ee+.54,ee+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,ee+.57,ee+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,ee+1.15,ee+1.36);const c=ea.brickSteps;for(let l=0;l<c.risers;l++){const i=-.95-l*.28,v=ee+c.totalRise*(l+1)/c.risers;a(t.painted,...sn(c.s),i-.28,i,-.4,v-.036);for(let x=0;x<6;x++){const g=c.s[0]+x*.126;a(t.terracotta,g,g+.124,i-.28,i+.015,v-.036,v)}}a(t.terracotta,...sn(c.s),-2.18,-1.79,-.4,ee+c.totalRise);for(const[l,i]of n){const v=new V0(i.build(),l);v.receiveShadow=!0,v.castShadow=l!==o,v.name="E1-"+l.name,e.add(v)}return e.add(M3(t,o)),e}function sn(t){return[t[0],t[1]]}function k3({x0:t,x1:o,z0:e,z1:n}){const s=new gs([[t,-n],[t,-e],[o,-e],[o,-n]].map(([v,x])=>new Te(v,x))),[r,a]=be(71.7,-6),[u,p]=be(123,-6),[f,d]=be(123,3),[m,h]=be(71.7,3),c=o-.5,l=e+.5,i=Math.min(n-.5,Qe.z1);return s.holes.push(new vi([[r,-a],[u,-p],[-118,-l],[c,-l],[c,-i],[-84,-i],[-84,-34],[f,-d],[m,-h]].map(([v,x])=>new Te(v,x)))),new gi(s).rotateX(-Math.PI/2)}function P3(t){const o=new po;o.name="D2";const e=b0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new j0),n.get(g)}function r(g,w,y=vs(g)){const[M,S]=Vs(g,w);return[M,y,S]}const a=[[-70,2],[-2,2],[...ms(...be(2,-1.03))],[...ms(...be(2,1.03))],[2,6.49],[44,6.49],[...ms(...Ko(0,-1))],[...ms(...Ko(0,1))],[...ms(...Ko(0,3.6))],[51,2],[105,2]];for(let g=1;g<a.length;g++){const[w,y]=a[g-1],[M,S]=a[g];s(e).quadUV(r(w,-2.4),r(M,-2.4),r(M,S),r(w,y),[w,-2.4],[M,-2.4],[M,S],[w,y]),s(t.stucco).quad(r(w,y),r(M,S),r(M,S,0),r(w,y,0))}function u(g,w,y,M,S,z,b){const[k,T]=Vs((w+y)/2,(M+S)/2);s(g).obox(k,T,q1.ax,q1.az,y-w,S-M,z,b)}for(let g=-70;g<105;g++){const w=vs(g);u(t.painted,g,g+1,-2.46,-2.19,0,w+.12),u(t.stucco,g,g+1,-2.65,-2.4,w+.1,w+.42),u(t.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),w+.4,w+1.96+.05*Math.sin(g))}const p=Jt(2269),f=new Oa(new Do(1,1),t.foliageCore,352),d=new wi;for(let g=0;g<16;g++){const w=-64+g*11+p()*3,y=6+p()*5;u(t.bark,w-.17,w+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const S=M*2.4,[z,b]=Vs(w+Math.min(2.4,M*.23)*Math.sin(S),-5.6+Math.min(2.4,M*.23)*Math.cos(S));d.position.set(z,y-1.6+p()*3.6,b),d.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),d.rotation.set(.22*p(),S,.33*p()),d.updateMatrix(),f.setMatrixAt(g*22+M,d.matrix)}}f.name="D2-west-screen",f.castShadow=f.receiveShadow=!0,o.add(f);for(const[g,w]of[[-160,-24],[50,180]])s(t.lawn).quad(r(g,-35,-.12),r(w,-35,-.12),r(w,48,-.12),r(g,48,-.12));for(const[g,w]of[[-70,-2],[51,105]])s(t.lawn).quad(r(g,2),r(w,2),r(w,6.5),r(g,6.5));for(const g of[-69,103])u(t.lawn,g-1,g+1,2,14,0,.78),u(t.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const w=vs(g);if(u(t.painted,g,g+1,6.46,6.58,0,w+.1),g>=3&&g<40){const y=M=>vs(M)-.23*Oe((35.5-M)/16,0,1);Ze(s(t.lawn),[r(g,6.58,w+.04),r(g+1,6.58,vs(g+1)+.04),r(g+1,9.1,y(g+1)),r(g,9.1,y(g))],0,0)}}for(const[g,w]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=ms(g,w),M=6.78,S=vs(y);u(t.stucco,y-.14,y+.14,M-.14,M+.14,S-.04,S+.052);const z=(b,k,T,D)=>u(b,y-k,y+k,M-k,M+k,S+T,S+D);z(t.ironBlack,.1,0,.29),z(t.ironBlack,.049,.27,2.65),z(t.ironBlack,.17,2.65,2.72),z(t.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const k of[-.14,.14])u(t.ironBlack,y+b-.013,y+b+.013,M+k-.013,M+k+.013,S+2.72,S+3.09);z(t.ironBlack,.2,3.09,3.15),z(t.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const w=(k,T,D)=>{const[I,E]=be(k,T*g);return[I,D,E]},y=g<0?-2:2,M=w(2,1.08,.87),S=w(6.4,1.1,.94),z=r(y,6.49,.89),b=r(y,2,.87);if(g>0){const k=w(6.4,2.22,.938);Ze(s(t.lawn),[M,z,k,S],0,0)}else Ze(s(t.lawn),[b,M,S,z],0,0)}const[m,h]=ls,c=s(Tc());function l(g,w,y=pc(g,w)){const[M,S]=Ko(g,w);return[M,y,S]}const i=s(t.painted),v=s(Dc()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<x.length;g++){const w=x[g-1],y=x[g],M=_1(w),S=_1(y);if(c.quadUV(l(M,w),l(S,y),l(h,y),l(h,w),[M,w],[S,y],[h,y],[h,w]),y<=3.6){const z=(b,k)=>l(b,k,.88-.001*b);v.quad(z(Pn,w),z(Pn,y),z(S,y),g===1?z(S,y):z(M,w))}for(const[z,b]of[[M-.1,S-.1],[h,h]]){const k=(T,D)=>l(T,D,.93);i.quad(k(z,w),k(b,y),k(b+.1,y),k(z+.1,w)),i.quad(l(z,w,0),l(b,y,0),k(b,y),k(z,w)),i.quad(k(z+.1,w),k(b+.1,y),l(b+.1,y,0),l(z+.1,w,0)),g===1&&i.quad(l(z,w,0),k(z,w),k(z+.1,w),l(z+.1,w,0)),g===x.length-1&&i.quad(k(b,y),l(b,y,0),l(b+.1,y,0),k(b+.1,y))}}Ze(s(t.lawn),[l(0,5.3,.41),l(0,10,.41),l(2.9,10,.41),l(2.9,5.3,.41)],0,0),Ze(s(t.lawn),[l(0,3.6,.83),l(0,5.3,.83),l(m-.1,5.3,.83),l(m-.1,3.6,.83)],0,0),s(t.stucco).quad(l(m,5.3),l(m,5.3,0),l(h,5.3,0),l(h,5.3)),v.quad(l(0,3.6,.88),l(0,3.6,0),l(m-.1,3.6,0),l(m-.1,3.6,.88)),v.quad(l(0,1,0),l(0,3.6,0),l(0,3.6,.88),l(0,1,.88));for(const[g,w]of n){const y=new V0(w.build(),g);y.name="D2-"+g.name,y.receiveShadow=!0,y.castShadow=g!==e&&w!==c,o.add(y)}return o}function A3(t,o,e,n){const s=t.outline,r=s.length;function a(g,w){return s.map(([y,M],S)=>{const z=s[(S+r-1)%r],b=s[(S+1)%r],[k,T]=rs(y-g*Math.sign(b[1]-z[1]),M+g*Math.sign(b[0]-z[0]));return[k,w,T]})}const u=t.height,p=t.wall,f=u-.052,d=a(.012,0),m=a(.012,u-.04),h=a(0,u-.04),c=a(0,u),l=a(p,u),i=a(p,f);function v(g,w,y){for(let M=0;M<r;M++){const S=(M+1)%r;g.quad(w[M],y[M],y[S],w[S])}}v(o,d,m),v(e,m,h),v(e,h,c),v(e,c,l),v(o,l,i);function x(g,w,y){const M=w.map(S=>g.vertex(S,[0,y,0],S[0],S[2]));for(const[S,z,b]of t1.triangulateShape(w.map(([k,,T])=>new Te(k,T)),[]))g.tri(M[S],M[y>0?b:z],M[y>0?z:b])}return x(n,i,1),x(o,d,-1),f}function E3(t,o,e,n){const{width:s,bottom:r,height:a,projection:u,bars:p,mid:f,frame:d}=t;function m(i,v,x,g,w,y,M){const S=(z,b)=>{const[k,T]=Z(d,f+z,-b);return[k,M,T]};Ze(i,[S(v,w),S(v,g),S(x,g),S(x,w)],M-y)}const h=s/2,c=u,l=r+a;m(n,-h-.07,h+.07,0,c+.035,r-.055,r),m(o,-h,h,0,.038,r,l);for(const i of[-h,0,h])m(o,i-.025,i+.025,.038,.073,r,l);for(let i=r+.045;i<l-.05;i+=.088)for(const v of[-1,1]){const x=v*h/2;m(o,x-h/2+.028,x+h/2-.028,.038,.06,i,i+.078)}for(let i=0;i<p;i++){const v=-h+i*s/(p-1);m(e,v-.012,v+.012,c-.012,c+.012,r,l)}for(const i of[-1,1]){const v=i*h;m(e,v-.012,v+.012,c/2-.012,c/2+.012,r,l);for(const x of[r+.04,r+.48,l-.1])m(e,v-.016,v+.016,.065,c-.012,x,x+.03)}for(const i of[r+.04,r+.48,l-.1])m(e,-h-.025,h+.025,c+.012,c+.04,i,i+.03)}function T3(t,o){const e=new po;e.name="MP2";const n=new Map;function s(d){return n.has(d)||n.set(d,new j0),n.get(d)}const r=new j0,a=s("bark");function u(d,m,h,c,l,i,v){const x=new J(Math.cos(m),0,Math.sin(m)),g=new J(-x.z,0,x.x);r.seed=v;const w=(y,M)=>ze(d.clone().addScaledVector(x,h*y).addScaledVector(g,c*M).add(new J(0,l*y-i*y*y-.26*c*Math.abs(M),0)));for(const y of[-1,1])r.quad(w(0,0),w(.48,0),w(.48,y),w(0,y*.03)),r.quad(w(.48,0),w(1,0),w(1,y*.035),w(.48,y))}for(const d of Ji){const m=A3(d,s("stucco"),s("coping"),s("soilMound")),h=d.planting;for(let c=0,l=h.along[0];l<=h.along[1]+1e-6;l+=h.spacing,c++){const i=Jt(Cs(d.id+"-"+c)),[v,x]=rs(l,h.across),g=new J(v,m-.009,x);if(h.kind==="mixed"&&c%2)for(let w=0;w<30;w++)u(g,w*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const w=X1(i,o,(M,S,z,b,k)=>bt(a,M,S,z,b,k),u),y=h.scale*(d.id==="south-lane-right-far-bed"&&c===0?.42:.68);w.shrub(g,i()*6.28,h.scale*h.heightScale*(.93+.16*i()),y)}}}for(const d of dc)E3(d,s("timberDark"),s("ironBlack"),s("terracotta"));const p=b0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=Io;function f(d,m,h){const c=new V0(m.build(),h);c.name="MP2-"+d,c.castShadow=c.receiveShadow=!0,e.add(c)}f("leaves",r,p);for(const[d,m]of n)f(d,m,t[d]);return e.userData.dispose=()=>{e.removeFromParent();for(const d of e.children)d instanceof V0&&d.geometry.dispose();p.dispose()},e}const La=.026,Fc=46,zs=Fc*La/2;function I3(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new B1(e);s.colorSpace=Xa;const r=W1(s,new u0(.95,.94,.89),"W1-letters"),a=[],u=[],p=[];let f=13.21,d=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){f-=.09;continue}n.fillText(c,(d+.5)*116,149,88),o("ironBlack",f-.04,f+.04,.97,.991,1.976,2.15);for(const[i,v]of[[0,1],[1,1],[0,0],[1,0]])a.push(...ze(P0(f+(.5-i)*.079,.968,2.063+(v-.5)*.167))),u.push((d+i)*116/1536,v);const l=d*4;p.push(l,l+2,l+1,l+2,l+3,l+1),f-=.085,d++}const m=new Go;m.setAttribute("position",new we(a,3)),m.setAttribute("uv",new we(u,2)),m.setAttribute("aSeed",new we(new Array(a.length/3).fill(0),1)),m.setIndex(p),m.computeVertexNormals(),r.side=Io;const h=new V0(m,r);h.name="W1-sign",h.receiveShadow=!0,t.add(h)}function D3(t,o,e,n){const s=e("ironBlack"),r=e("ironGreen");function a(f,d,m,h){const c=h/2;o("lanternPane",f-c*.82,f+c*.82,d-c*.82,d+c*.82,m,m+h*1.32);for(const i of[-1,1])for(const v of[-1,1]){const x=P0(f+i*c*.78,d+v*c*.78,m),g=P0(f+i*c,d+v*c,m+h*1.35);bt(s,x,g,.01),bt(s,g,P0(f,d,m+h*1.87),.018)}o("ironBlack",f-c*.86,f+c*.86,d-c*.86,d+c*.86,m-.014,m+.014),o("ironBlack",f-c*1.15,f+c*1.15,d-c*1.15,d+c*1.15,m+h*1.31,m+h*1.36);const l=(i,v,x)=>ze(P0(f+(i===0||i===3?-v:v),d+(i<2?-v:v),m+h*x));for(let i=0;i<4;i++){const v=(i+1)%4;s.quad(l(v,c*1.15,1.36),l(i,c*1.15,1.36),l(i,.018,1.86),l(v,.018,1.86))}bt(s,P0(f,d,m+h*1.72),P0(f,d,m+h*2.07),.035,.012)}function u(f,d,m,h,c){const l=f-m/2,i=f+m/2;o("painted",l-.055,i+.055,d-.19,d+.08,h-.19,h),o("terracotta",l-.05,i+.05,d-.205,d+.12,h,h+.032),o("painted",l-.07,i+.07,d-.18,d+.08,c,c+.085),o("painted",l-.105,i+.105,d-.21,d+.04,c+.085,c+.14);const v=Math.round(m/.109);for(let x=0;x<=v;x++){const g=l+x*m/v;o("ironGreen",g-.009,g+.009,d-.169,d-.15,h+.03,c)}for(const x of[h+.08,h+.48,h+.56,c-.55,c-.47,c-.04]){o("ironGreen",l-.012,i+.012,d-.178,d-.153,x,x+.021);for(const g of[l,i])o("ironGreen",g-.011,g+.011,d-.16,d+.06,x,x+.021)}}n.forEach(({s:f,face:d,width:m,sill:h,head:c},l)=>{if(l)for(const v of[-1,1]){const x=f+v*m*.25;o("timberBench",x-m*.245,x+m*.245,d+.077,d+.122,h,c);for(const g of[-1,1]){const w=x+g*(m*.25-.032);o("timberDark",w-.029,w+.029,d+.047,d+.079,h,c)}for(let g=h+.09;g<c-.05;g+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,d+.064,d+.08,g,g+.043)}if(!l){o("timberBench",f-.405,f+.405,d+.092,d+.122,h,c),o("timber",f-.322,f+.322,d+.07,d+.092,h+.092,c-.1),o("timberBench",f-.295,f+.295,d+.062,d+.07,h+.123,c-.128);for(const x of[-1,1]){const g=f+x*.37;o("timberDark",g-.036,g+.036,d+.035,d+.1,h,c)}for(let x=0;x<48;x++){const g=f-.48+x*.02;o("painted",g,g+.02,d-.064,d+.014,h-.15-.045*Math.sin(Math.PI*(x%12)/12),h)}o("terracotta",f-.5,f+.5,d-.052,d+.119,h-.044,h+.011);for(const x of[-1,1]){const g=f+x*(m/2+.055);o("painted",g-.055,g+.055,d-.047,d+.02,h-.14,c+.043)}const v=[[f-zs,c]];for(let x=0;x<Fc;x++){const g=x*La-zs,w=f+((x+1)*La-zs),y=2.59+.122*Math.cos(5.1*g);v.push([f+g,y],[w,y]),o("painted",f+g,w,.804,1.32,y-.006,y+.065),o("coping",f+g,w,.846,.99,y-.043,y-.005)}v.push([f+zs,c]),Ra(e("stucco"),Bs,.985,1.26,v);return}o("stucco",f-m/2,f+m/2,d,d+.047,h,h+.49),o("stucco",f-m/2,f+m/2,d,d+.047,c-.23,c),o("terracotta",f-m/2,f+m/2,d-.02,d+.06,h+.49,h+.515),o("stucco",f-m/2-.035,f+m/2+.035,d-.148,d+.005,0,h-.19),o("painted",f-m/2-.05,f+m/2+.05,d-.175,d-.14,0,.756),u(f,d,m,h,c),o("timberDark",f-.48,f+.48,d-.011,d+.025,4.18,5.54),u(f,d,.96,4.18,5.54);const i=f+.99;o("ironBlack",i-.05,i+.05,d-.045,d+.02,2.42,2.86),bt(s,P0(i,d,2.56),P0(i,d-.45,2.56),.017);for(let v=0;v<22;v++){const x=g=>P0(i,d-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));bt(s,x(v*.237),x((v+1)*.237),.008)}for(const v of[.093,.303]){const x=g=>P0(i,d-v+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)bt(s,x(.3*g),x(.3*(g+1)),.006)}a(i,d-.44,2.565,.225)}),I3(t,o);for(const[f,d,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",f,d,m-.032,m,3.52,3.6),o("stucco",f,d,m-.12,1.93,6.23,6.36),o("coping",f,d,m-.19,m-.12,6.29,6.36);const h=Math.ceil((d-f)/.166);for(let c=0;c<h;c++){const l=f+(c+.5)*(d-f)/h;bt(e("roof"),P0(l,m-.2,6.39),P0(l,1.95,6.54),.083,.071,10)}}bt(e("painted"),P0(19.63,1.046,.59),P0(19.63,1.046,6.28),.044);for(const f of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,f,f+.029),bt(r,P0(19.63,1.046,f),P0(19.63,1.046,f+.029),.05,.05,10);for(let f=0;f<30;f++){const d=-1.93+f*.031,m=2.02+.14*Math.sin(f*Math.PI/30);o("stucco",8.84,9.16,d,d+.031,1.97,m),o("painted",8.8,9.2,d,d+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),bt(r,P0(9.58,-1.88,1.05),P0(9.58,-1.88,3.58),.057,.034,10),bt(r,P0(9.58,-1.88,1.05),P0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let f=0;f<=30;f++){const d=-.905+f*.0314;o("steel",10.046,10.152,d,d+.006,.577,.581)}for(let f=0;f<3;f++)for(let d=0;d<2;d++)o("ironBlack",10.11+f*.06,10.14+f*.06,-1.26+.11*d,-1.17+.11*d,.578,.581);function p(f,d,m,h,c,l){const i=(g,w)=>ze(P0(g,w,hn(g)+l)),v=[i(d,h),i(d,c),i(m,c),i(m,h)];e(f).quad(v[0],v[1],v[2],v[3]);const x=l<=.005?l+.001:l-.0049;for(let g=0;g<4;g++){const w=v[g],y=v[(g+1)%4];e(f).quad([w[0],w[1]-x,w[2]],[y[0],y[1]-x,y[2]],y,w)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let f=0;f<19;f++)p("terracotta",8.535+.018*f,8.539+.018*f,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[f,d,m,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=d-h/2,l=d+h/2,i=f-m/2,v=f+m/2;if(p("ironBlack",i,v,c,l,.003),p(f<15?"coping":"ironGreen",i+.012,v-.012,c+.012,l-.012,.005),f>15){for(let x=c+.025;x<l-.018;x+=.016)p("ironBlack",i+.018,v-.018,x,x+.005,.0065);if(f<29)for(let x=i+.025;x<v-.018;x+=.022)p("ironBlack",x,x+.004,c+.018,l-.018,.0075);for(const x of[-.019,.019])p("ironBlack",f-.01,f+.01,d+x-.015,d+x+.015,.009)}else p("ironBlack",f-.013,f+.013,d-.011,d+.011,.007)}}const Br=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function C3(t,o){const e=new po;e.name="W1";const n=new Map;function s(l){return n.has(l)||n.set(l,new j0),n.get(l)}const r=(l,i,v)=>{const[x,g]=l===U1?Ka(i):be(l,i);return[x,v,g]},a=(l,i,v,x,g,w,y)=>{if(l==="coping"){Ze(s(l),[r(i,x,y),r(i,g,y),r(v,g,y),r(v,x,y)],y-w);return}const[M,S]=be((i+v)/2,(x+g)/2);w>0&&s(l).quad(r(i,x,w),r(v,x,w),r(v,g,w),r(i,g,w)),s(l).obox(M,S,Bs.ax,Bs.az,v-i,g-x,w,y)};function u(l,i,v,x=!0){const g=new V0(i.build(),v);g.name=l,g.receiveShadow=!0,g.castShadow=x,e.add(g)}const p=new j0;for(let l=1;l<bn.length;l++){const[i,v]=bn[l-1],[x,g]=bn[l],w=l===4?1.12:1.03;p.quad(r(i,-w,v),r(i,w,v),r(x,w,g),r(x,-w,g));for(const y of[-1,1]){if(y<0&&i===10.1)continue;const M=w*y,S=[r(i,M,0),r(x,M,0),r(x,M,g),r(i,M,v)];y<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const f=s("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),f.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function d(l,i,v,x){f.quad(r(l,i,0),r(l,v,0),r(l,v,x),r(l,i,x))}d(2,-1.03,1.03,.85),d(11.5,-1.12,-1.5,.57),d(11.5,1.03,1.12,.57),u("W1-paving",p,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const l of[-1,1]){const i=l<0?-1.08:.99,v=i+.09,x=s("painted"),g=hn(2)+.023,w=hn(6.4)+.023;x.quad(r(2,i,g),r(2,v,g),r(6.4,v,w),r(6.4,i,w));for(const[y,M,S]of[[2,6.4,v],[6.4,2,i]])x.quad(r(y,S,0),r(M,S,0),r(M,S,hn(M)+.023),r(y,S,hn(y)+.023));x.quad(r(2,i,0),r(2,v,0),r(2,v,g),r(2,i,g)),x.quad(r(6.4,v,0),r(6.4,i,0),r(6.4,i,w),r(6.4,v,w))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(l,i,v,x)=>({left:be(l,i),right:be(l,v),base:0,top:x});Qn(s("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Qn(s("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(l,i,v,x){const{s:g,face:w,width:y,sill:M,head:S}=Br[l],z=g-y/2,b=g+y/2,k=l===0?1.26:1.91;l===0?Ra(s("stucco"),Bs,w,k,[[i,0],[v,0],[v,x],[g+zs,x],[g+zs,S],[b,S],[b,M],[z,M],[z,S],[g-zs,S],[g-zs,x],[i,x]]):Ra(s("stucco"),Bs,w,k,[[i,0],[v,0],[v,x],[i,x]],[[[z,M],[b,M],[b,S],[z,S]]]),a("timberDark",z,b,w+.12,w+.18,M,S),l&&a("painted",i,v,w-.05,w,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new V0(new go(.48,1.05,ys.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(ys.x,ys.soil/2,ys.z),c.receiveShadow=!0,e.add(c),D3(e,a,s,Br),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(l=>{var i;l instanceof V0&&(l.geometry.dispose(),(l.name.startsWith("banana-")||l.name==="W1-sign")&&((i=l.material.map)==null||i.dispose(),l.material.dispose()))})};for(const[l,i]of n)u("W1-"+l,i,t[l]);return e}const _s=.051;function q3(t){const o=new po;o.name="Eva-steps",o.position.set(bo.ox,0,bo.oz),o.rotation.y=Math.atan2(-bo.az,bo.ax);const e=new j0,n=new j0,[s,r]=se.across;se.risers.forEach((p,f)=>{const d=se.risers[f+1]??se.end,m=.5*(f+1)/se.risers.length,h=m-_s;e.box(p,0,s,d,h,r),n.box(p,h,s,p+_s,m,r),n.quad([p+_s,h,s],[p+_s,m,s],[d,m,s],[d,h,s]),n.quad([d,h,r],[d,m,r],[p+_s,m,r],[p+_s,h,r]),n.quad([d,h,s],[d,m,s],[d,m,r],[d,h,r])});function a(p,f,d){const m=(i,v)=>e.vertex([i,v,p],[0,0,d],i,v),h=m(0,0),c=m(f,0),l=m(f,.5*f/se.end);e.tri(h,d>0?c:l,d>0?l:c)}a(-.64,se.end,-1),a(s,se.risers[0],1);for(const[p,f]of[[-1.05,-.64],[r,1.05]])e.quad([se.end,0,p],[se.end,0,f],[se.end,.5,f],[se.end,.5,p]);const u=b0({key:"eva-stone",surface:`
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
}`});for(const p of[new V0(e.build(),t.painted),new V0(n.build(),u)])p.name=p.material===u?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const j1=Sa.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),_3="elena-south-lawn-west-wall",Gs=(t,o)=>te(t,[o[0]-t[0],o[1]-t[1]]),P1=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function us(t){return(o,e,n,s,r,a,u)=>{const[p,f]=Z(t,(e+n)/2,(s+r)/2);o.obox(p,f,t.ax,t.az,Math.abs(n-e),Math.abs(r-s),a,u)}}function xa(t,o,e,n){for(let s=1;s<o.length;s++){const r=o[s-1],a=o[s];us(Gs(r,a))(t,-.012,P1(r,a)+.012,-e/2,e/2,0,n)}}function ba(t,o,e,n,s=!1,r=!1,a){const u=e/2,p=Math.min(.02,u*.68),f=o.map(([c,l])=>new Te(c,l)),d=[],m=(c,l,i=0)=>{const v=[];a!==void 0&&(i=Math.max(i,a-n));const x=(g,w,y,M)=>v.push(t.vertex([c.x-l.y*g,w>0?w+i:0,c.y+l.x*g],[-l.y*y,M,l.x*y],g,w));x(-u,0,-1,0);for(const g of[-1,1])for(let w=0;w<=5;w++){const y=(g<0?w:5-w)*Math.PI/10;x(g*(u-p+p*Math.cos(y)),n-p+p*Math.sin(y),g*Math.cos(y),Math.sin(y))}x(u,0,1,0),d.push(v)},h=f.length;f.forEach((c,l)=>{const i=c.clone().sub(f[(l+h-1)%h]).normalize(),v=f[(l+1)%h].clone().sub(c).normalize();if(!s&&(l===0||l===h-1)){if(m(c,l===0?v:i,r&&l===0?X0:0),r&&l===0){const M=m0(L0,c.x,c.y)[0],S=v.x*L0.ax+v.y*L0.az;m(c.clone().addScaledVector(v,(to-M)/S),v,X0)}return}const x=Math.atan2(i.cross(v),i.dot(v));if(Math.abs(x)<.001){m(c,v);return}const g=u+.006,w=c.clone().addScaledVector(i,-g*Math.tan(Math.abs(x)/2)),y=w.clone().addScaledVector(new Te(-i.y,i.x),Math.sign(x)*g);for(let M=0;M<=10;M++){const S=x*M/10,z=w.clone().rotateAround(y,S),b=r&&l===1?X0*m0(L0,z.x,z.y)[0]/to:0;m(z,new Te(Math.cos(i.angle()+S),Math.sin(i.angle()+S)),b)}}),s&&d.push(d[0]);for(let c=1;c<d.length;c++){const l=d[c-1],i=d[c];for(let v=1;v<l.length;v++)t.tri(l[v-1],l[v],i[v]),t.tri(l[v-1],i[v],i[v-1])}if(!s)for(const c of[d[0].slice().reverse(),d[d.length-1]]){const l=c.map(x=>t.pos.slice(x*3,x*3+3)),i=new J().subVectors(new J(...l[1]),new J(...l[0])).cross(new J().subVectors(new J(...l[l.length-1]),new J(...l[0]))).normalize(),v=l.map(x=>t.vertex(x,[i.x,i.y,i.z],0,x[1]));for(let x=2;x<v.length;x++)t.tri(v[0],v[x-1],v[x])}}function G3(t){const{s:o,o:e}=xs.lamp,n=(r,a)=>Z(Re,o+r,e+a),s=(r,a,u=16,p=[0,0])=>{const f=a.map(([m,h])=>Array.from({length:u},(c,l)=>{const i=.081+(m-2.802)*.045/.333,v=(l+.5)*2*Math.PI/u,x=u===4?Math.SQRT2:1,[g,w]=n(h*x*Math.cos(v)+p[0]*i,h*x*Math.sin(v)+p[1]*i);return[g,m,w]})),d=(m,h)=>r.horizontal(f[m].map(([c,,l])=>[c,l]),a[m][0],h);d(0,!1);for(let m=1;m<f.length;m++)for(let h=0;h<u;h++){const c=(h+1)%u;r.quad(f[m-1][h],f[m][h],f[m][c],f[m-1][c])}d(f.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function R3(t,o,e,n,s){const r=new j0;for(const $t of j1)r.horizontal($t,.098);const a=new V0(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const u=new j0;for(const $t of Sa.borders){const y0=$t.id==="cervantes-elena-lawn-1-curb",_0=y0?[j1[0][3],...$t.points]:$t.points;ba(u,_0,.106,.145,!1,y0)}const p=Sa.regions.find($t=>$t.id==="cervantes-lawn-door-path");t.terra.horizontal(p.ring,.006);for(const $t of As.planters)ba(u,$t.ring,$t.wall,$t.height,!0);const f=te(Ie.origin,Ie.along),d=Ie.steps[0],[m,h]=m0(L0,...Z(f,d.width/2+.07,d.back)),c=.235,l=(Ie.bed.height-c)*to/X0;ba(u,[[5.02,.85],[l,.85],[m,.85],[m,h]].map(([$t,y0])=>Z(L0,$t,y0)),.14,c,!1,!0,Ie.bed.height);const v=new V0(u.build(),o.lawnLime);v.name="elena-lawn-lime",v.receiveShadow=v.castShadow=!0,e.add(v);const x=($t,y0,_0,re,Ft)=>{const T0=us($t),O0=y0-_0/2,Yt=y0+_0/2,Ot=Math.sign(Ft);for(let l0=0;l0<10;l0++){const $=O0+_0*l0/10;T0(t.timberDark,$,$+_0/10-.004,Ft,Ft+Ot*.033,.07,re)}for(const l0 of[O0-.09,Yt])T0(t.painted,l0,l0+.09,Ft,Ft+Ot*.085,0,re+.12);T0(t.painted,O0-.1,Yt+.1,Ft,Ft+Ot*.12,re,re+.12),T0(t.terra,O0-.04,Yt+.04,Ft,Ft+Ot*.2,0,.1),T0(t.ironB,Yt-.17,Yt-.08,Ft+Ot*.03,Ft+Ot*.094,1,1.046)};for(const $t of E1.walls.filter(y0=>y0.id.startsWith("elena-south-")))for(let y0=1;y0<$t.points.length;y0++){const _0=$t.points[y0-1],re=$t.points[y0],Ft=Gs(_0,re),T0=P1(_0,re),O0=$t.thickness/2,Yt=us(Ft),Ot=$t.id==="elena-south-mouth-patio-wall"&&y0===1,l0=Ot?.765:0,$=Ot?.142:0;if(Ot&&Yt(t.painted,0,T0,-O0,O0,0,$),Yt(t.painted,l0,T0,-O0,O0,$,$t.height),Yt(t.painted,l0-.025,T0+.025,-O0-.03,O0+.03,$t.height,$t.height+.065),Ot){const X=O0+.03;t.painted.horizontal([Z(Ft,l0-.025,-X),Z(Ft,T0+.025,-X),Z(Ft,T0+.025,X),Z(Ft,l0-.025,X)],$t.height,!1)}for(const X of $t.doors){const[nt]=m0(Ft,X.at[0],X.at[1]);nt>0&&nt<T0&&x(Ft,nt,X.width,X.height,-O0)}for(const X of xs.climbers.filter(nt=>nt.wall===$t.id&&nt.segment===y0-1)){const nt=X.side==="west"?1:-1;s.push({p:Z(Ft,X.from,nt*O0),q:Z(Ft,X.to,nt*O0),n:[nt*Ft.cx,nt*Ft.cz],top:X.height+.24,base:X.height*.46})}if($t.id===_3&&y0===1){const X=xs.sign;[...X.plaques].reverse().forEach((nt,ut)=>{const[Mt,wt]=Z(Ft,X.from+X.plaqueWidth/2+ut*(X.plaqueWidth+X.gap),-O0);n.push({x:Mt,z:wt,y:X.y,nx:-Ft.cx,nz:-Ft.cz,text:nt,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const $t of xs.facade){const y0=us(Gs($t.face[0],$t.face[1]));for(const _0 of $t.boxes)y0(t.painted,_0.along[0],_0.along[1],-_0.out[1],-_0.out[0],_0.y[0],_0.y[1])}const g=As.planters.find($t=>$t.id==="elena-south-east-bed-mouth");t.coir.horizontal(g.ring,.108),G3(t);const{wall:w,pergola:y,steps:M}=Fo,[S,z]=w.points,b=Gs(S,z);xa(t.painted,w.points,w.thickness,w.height),xa(t.painted,w.points,w.thickness+.05,.14),x(b,w.door.along,w.door.width,w.door.height,w.thickness/2);const[k,T]=y.points,D=Gs(k,T),I=P1(k,T),E=us(D),P=y.depth/2,C=y.width/2;for(const $t of[0,I])E(t.ironG,$t-C/2,$t+C/2,-.05,.05,0,y.height),E(t.ironG,$t-C,$t+C,-.08,.08,0,.18),E(t.painted,$t-C,$t+C,-P,P,y.height-.1,y.height+.04);const G=new gs;G.moveTo(-.1,0),G.quadraticCurveTo(I/2,.36,I+.1,0),G.lineTo(I+.1,.13),G.quadraticCurveTo(I/2,.49,-.1,.13),G.closePath();const L=new Rs(G,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(D.az,D.ax));for(const $t of[-P,0,P-.094]){const y0=new V0(L,o.painted),[_0,re]=Z(D,0,$t);y0.position.set(_0,y.height,re),y0.castShadow=y0.receiveShadow=!0,e.add(y0)}for(let $t=0;$t<=12;$t++){const y0=$t/12,_0=y.height+.105+.18*(1-(2*y0-1)**2);E(t.timberDark,y0*I-.022,y0*I+.022,-P-.06,P+.06,_0,_0+.05)}const q=ln.planter,W=ja;xa(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const F=us(s1);F(t.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach(($t,y0)=>{const _0=M.risers[y0+1]??M.end,re=os*(y0+1)/M.count;F(t.painted,$t,_0,-.41,.41,0,re),F(t.terra,$t+.065,_0,-.39,.39,re,re+.004)});const j=us(bo),N=Qo.gatewayAlong,Y=Qo.opening/2,Q=.51+Qo.height;for(const $t of[-1,1]){j(t.painted,N-.15,N+.15,$t*Y,$t*(Y+Qo.pierWidth),0,Q);for(let y0=0;y0<=9;y0++){const _0=N-.95+y0*.09;j(t.ironG,_0-.01,_0+.01,$t*.816,$t*.842,.54,Q-.08)}for(const y0 of[.54,.73,1.52,Q-.3,Q-.1])j(t.ironG,N-.97,N-.12,$t*.807,$t*.85,y0,y0+.03)}j(t.painted,N-.15,N+.15,-Y-Qo.pierWidth,Y+Qo.pierWidth,Q,Q+Qo.headHeight),j(t.painted,N-.2,N+.2,-Y-.33,Y+.33,Q+Qo.headHeight,Q+Qo.headHeight+.07);const ot=ln.gateway,[at,Ct]=ot.points,qt=Gs(at,Ct),_t=us(qt),t0=Gs(ln.lane.from,ln.lane.to),p0=-m0(t0,...at)[1]/(qt.ax*t0.cx+qt.az*t0.cz),[q0,J0]=ot.opening.map($t=>p0+$t),W0=ot.pier;_t(t.painted,0,q0,-.125,.125,0,ot.height),_t(t.painted,J0,P1(at,Ct),-.125,.125,0,ot.height);for(const $t of[q0-W0.width,J0])_t(t.painted,$t,$t+W0.width,-.37/2,W0.depth/2,0,W0.height);_t(t.painted,q0,J0,-.125,.125,ot.height,W0.height),_t(t.painted,q0-.46,J0+.46,-.23,.23,W0.height,W0.height+.1);for(let $t=0;$t<14;$t++)_t(t.ironB,J0-.042,J0,.11+$t*.106,.126+$t*.106,.05,1.95);for(const $t of[.05,.88,1.92])_t(t.ironB,J0-.046,J0,.11,1.51,$t,$t+.04)}const ja=[...ln.planter.ring,...Fo.cap.ring.slice(1,-1).reverse()];function W3(t){const o=k0+.3,e=k0+Jn+.12,n=Zs/2+.04;for(const{side:s,bays:r}of An){const a=(u,p,f,d,m,h,c)=>{const[l,i]=Z(s0,(p+f)/2,s*(d+m)/2);u.obox(l,i,s0.ax,s0.az,f-p,m-d,h,c),h>0&&u.horizontal(ve(s0,p,f,s*d,s*m),h,!1)};for(const u of r)a(t.stucco,u-n-.005,u+n+.005,o-.005,e+.005,cs-.005,5.8),a(t.stucco,u-n-.005,u+n+.005,e-.06,e+.005,0,cs);a(t.stucco,.003,1.02,o-.005,k0+1.005,cs-.005,5.76),a(t.painted,-.32,.035,k0-.115,o+.018,0,.74),a(t.painted,-.33,.048,k0-.126,o+.028,.74,.776)}}class So{constructor(o,e,n=!0){Wt(this,"mats",[]);Wt(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Oa(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function w1(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[u,p]of o)e.push(u,p,-Math.abs(u)*.35),n.push(u/t+.5,p),s.push(0,0,1);const r=[];for(let u=1;u<o.length-1;u++)r.push(0,u,u+1);const a=new Go;return a.setAttribute("position",new we(e,3)),a.setAttribute("normal",new we(s,3)),a.setAttribute("uv",new we(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function ya(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[u,p]of e)n.push(u,p,-Math.abs(u)*o-p*p*.12),s.push(u/t+.5,p);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const a=new Go;return a.setAttribute("position",new we(n,3)),a.setAttribute("uv",new we(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ma(t=3){const o=[],e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,u=o.length/3,p=[[0,0,0]];for(let f=0;f<=6;f++){const d=(f/6-.5)*1.6,m=1-Math.abs(d)*.3,h=a+d*.55;p.push([Math.cos(h)*m,Math.sin(h)*m,.25+Math.abs(d)*.1])}for(const f of p)o.push(f[0],f[2],f[1]),e.push(.5+f[0]*.5,.5+f[1]*.5);for(let f=1;f<p.length-1;f++)n.push(u,u+f,u+f+1)}const s=new Go;return s.setAttribute("position",new we(o,3)),s.setAttribute("uv",new we(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function L3(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let p=0;p<t;p++){const f=(p/(t-1)-.5)*Math.PI*1.25,d=Math.sin(f),m=Math.cos(f),h=o*(.94+.06*Math.cos(8.4*p)),c=e.length/3,l=v=>-v*v*(.14+.04*Math.sin(4*p))*(.6+Math.abs(f)),i=4;for(let v=0;v<=i;v++){const x=v/i,g=x*h,w=[.003,.021,.018,.014,.004][v],y=d*g,M=.55+m*g,S=l(x)+Math.abs(d)*.05*x;e.push(y-m*w,M+d*w,S,y,M,S+w*.52,y+m*w,M-d*w,S-w*.15),n.push(0,x,.5,x,1,x)}for(let v=0;v<i;v++)for(let x=0;x<2;x++){const g=c+v*3+x;s.push(g,g+1,g+4,g,g+4,g+3)}}const u=new Go;return u.setAttribute("position",new we(e,3)),u.setAttribute("uv",new we(n,2)),u.setIndex(s),u.computeVertexNormals(),u}function j3(t=2.6,o=34){const e=[],n=[],s=[],r=f=>new J(0,t*(.42*Math.sin(f*Math.PI*.62)-.3*f*f),-f*t),a=f=>r(Math.min(1,f+.01)).sub(r(Math.max(0,f-.01))).normalize();{const d=e.length/3;for(let m=0;m<=14;m++){const h=m/14,c=r(h),l=.035*(1-h*.8);e.push(c.x-l,c.y+.01,c.z,c.x+l,c.y+.01,c.z),n.push(.45,h,.55,h)}for(let m=0;m<14;m++){const h=d+m*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const u=new J(0,1,0);for(let f=0;f<o;f++){const d=.1+f/o*.88,m=r(d),h=a(d);for(const c of[-1,1]){const l=(.7*Math.sin(Math.min(1,d*1.05+.08)*Math.PI)+.14)*(.9+.2*((f*7+(c>0?3:0))%5)/5),i=new J(c*.78,.3-d*.35,0).addScaledVector(h,.5).normalize(),v=e.length/3,x=3;for(let g=0;g<=x;g++){const w=g/x,y=m.clone().addScaledVector(i,l*w).addScaledVector(u,-.22*l*w*w),M=.042*(1-w*.75);e.push(y.x-h.x*M,y.y-h.y*M,y.z-h.z*M,y.x+h.x*M,y.y+h.y*M+.004,y.z+h.z*M),n.push(0,w,1,w)}for(let g=0;g<x;g++){const w=v+g*2;s.push(w,w+1,w+3,w,w+3,w+2)}}}const p=new Go;return p.setAttribute("position",new we(e,3)),p.setAttribute("uv",new we(n,2)),p.setIndex(s),p.computeVertexNormals(),p}const js=new Ue,vn=new ks,gn=new bi,On=new J,Fs=new J;function x0(t,o,e,n,s,r,a,u,p){gn.set(s,r,a,"YXZ"),vn.setFromEuler(gn),On.set(o,e,n),Fs.set(u,u,u),js.compose(On,vn,Fs),t.add(js,p)}function B0(t,o=0){return o===1?new u0(A(t,.04,.075),A(t,.12,.2),A(t,.03,.055)):o===2?new u0(A(t,.09,.15),A(t,.18,.27),A(t,.045,.08)):new u0(A(t,.05,.11),A(t,.15,.27),A(t,.03,.065))}function ts(t){return new u0(A(t,.55,.78),A(t,.015,.05),A(t,.2,.36))}function F3(t,o,e,n,s=[]){const r=new po;r.name="foliage";const a=Jt(20261212),u=new So(w1(),t.leaves),p=new So(w1(.55),t.leaves),f=new So(w1(.7),t.leaves),d=new So(Ma(3),t.bracts),m=new So(Ma(5),t.bracts,!1),h=new So(L3(),t.fronds),c=new So(j3(),t.fronds),l=new So(ya(.16),t.fronds),i=new So(ya(.05,.2),t.leaves,!1),v=[],x=[],g=new So(Ma(3),t.bracts,!1),w=new So(w1(.5),t.bark,!1),y=new So(ya(.035,.15),t.leaves,!0),M=Jt(4242),S=new j0,z=[],b=[],k=[],T=[],D=[],I=[],E=Math.max(.3,e),P=(_,R,V,U,B,K,H,O,it=z)=>{const et=Math.hypot(U-_,B-R,K-V),gt=new go(O,H,et,7,1,!0);gt.translate(0,et/2,0);const Dt=new J(U-_,B-R,K-V).normalize();gt.applyQuaternion(new ks().setFromUnitVectors(new J(0,1,0),Dt)),gt.translate(_,R,V),it.push(gt)},C=(_,R)=>.055*Math.sin(18*_.x+13*_.y+22*_.z+R),G=(_,R,V,U,B)=>{const K=new Do(U,U>.3?2:1),H=K.getAttribute("position");for(let O=0;O<H.count;O++){const it=new J().fromBufferAttribute(H,O),et=1+C(it,_);H.setXYZ(O,it.x*et,it.y*et*B,it.z*et)}K.translate(_,R,V),v.push(K)},L=(_,R,V,U,B,K,H=u,O=.09,it,et=a)=>{G(_,R,V,U*.94,.85);const gt=Math.round(B*E);for(let Dt=0;Dt<gt;Dt++){const St=et()*2-1,dt=et()*Math.PI*2,st=U*(.79+.14*Math.cbrt(et())),ht=Math.sqrt(1-St*St)*Math.cos(dt),xt=Math.sqrt(1-St*St)*Math.sin(dt),ft=_+ht*st,lt=R+St*st*.85,yt=V+xt*st;if(!(lt<.02))if(it&&et()<it.frac)x0(it.sc,ft,lt,yt,et()*6,et()*6,et()*6,it.size*A(et,.7,1.3),it.col());else{const At=Math.atan2(ht,xt);x0(H,ft,lt,yt,Math.acos(Math.max(-1,Math.min(1,St)))+A(et,-.5,.5),At+A(et,-.6,.6),A(et,-.6,.6),O*A(et,.75,1.25),B0(et,K))}}};for(const _ of s){const R=_.hall?Wo([u.mats,u.cols,v]):void 0;L(_.x,_.y,_.z,_.r,Math.round(_.n*1.6),1,u,.092,_.flower==="red"?{col:()=>new u0(.72,A(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),R==null||R()}const q=Jt(2520),W=(_,R,V,U,B,K,H,O)=>{const it=o0+(U+V)/2,[et,gt]=Z(s0,_,R),Dt=o0+V+.04;P(et,o0+(_===8.25?.43:.28),gt,et,Dt,gt,.029,.019);for(const ft of[-1,1]){const[lt,yt]=Z(s0,_+B*ft*.45,R+K*ft*.4);P(et,Dt,gt,lt,it,yt,.017,.007)}const St=new Do(1,4),dt=St.getAttribute("position"),st=ft=>Math.sign(ft)*Math.pow(Math.abs(ft),_===8.25?.72:.51);for(let ft=0;ft<dt.count;ft++){const lt=dt.getX(ft),yt=dt.getY(ft),At=dt.getZ(ft),Kt=Math.sin(lt*7+yt*6+At*5+_*R),Gt=_===8.25?1+.095*Kt+.075*Math.cos(10*At-5*lt+R)+.08*yt:1+.047*Kt,[Vt,Pt]=Z(s0,_+st(lt)*B*Gt,R+H*yt+st(At)*K*Gt*(.94+.1*yt));dt.setXYZ(ft,Vt,it+(st(yt)*Gt+H*At*2)*(U-V)/2,Pt)}St.computeVertexNormals(),v.push(St);const ht=new J,xt=new J;for(let ft=0;ft<O*E;ft++){const lt=Math.floor(q()*dt.count/3)*3;ht.fromBufferAttribute(dt,lt).lerp(xt.fromBufferAttribute(dt,lt+1),q()),ht.lerp(xt.fromBufferAttribute(dt,lt+2),q()**2);const yt=Math.atan2(ht.x-et,ht.z-gt)+A(q,-.85,.85),At=Math.PI/2-(ht.y-it)*1.8+A(q,-.7,.7),Kt=Q0.smoothstep((ht.y-it)/(U-V),.11,.46),Gt=B0(q,1).multiplyScalar(A(q,.55,1.22)+(ht.y-it)*.45);_===8.25&&Gt.multiplyScalar(.57+.23*Kt),Gt.multiply(new u0(.71+1.85*Kt,.77+1.21*Kt,.78+.24*Kt)),x0(u,ht.x,ht.y,ht.z,At,yt,q()*6.28,A(q,.055,ft%9===0?.19:.12),Gt)}};W(8.25,-1,.49,1.36,.41,.42,-.065,1450),W(8.25,1,.47,1.16,.42,.47,.087,1450),W(9.55,-.91,.34,1.22,.72,.31,-.02,1300),W(10.08,.92,.35,1.37,.73,.37,.02,1550),W(11.15,-.93,.35,1.36,.73,.3,.015,1300),W(11.55,.94,.35,1.48,.68,.36,-.03,1500);const F=Jt(2202),[j,N]=Z(s0,9.66,-.94),Y=o0+1.99,[Q,ot]=Z(s0,9.636,-.93);P(Q,o0+.28,ot,j,Y,N,.055,.034);const at=new ec(1,1,1,9),Ct=at.getAttribute("position");for(let _=0;_<Ct.count;_++){const R=Math.floor(_/2)/9;Ct.setXYZ(_,Ct.getX(_)*.043*(1-R**3),.26*R-1.06*R*R,.45*(1-(1-R)**2))}at.computeVertexNormals();const qt=new So(at,t.fronds),_t=Jt(2519);for(let _=0;_<86;_++){const R=_%5===0,V=R?A(_t,-1.65,-1.16):A(_t,-.41,.18),U=_*2.4,B=A(_t,-.42,.42),K=R?A(_t,.39,.69):A(_t,.7,1.14),O=-(s0.cx*Math.sin(U)+s0.cz*Math.cos(U))*(.45*Math.cos(V)-.8*Math.sin(V)),it=(Me.hw-.97)/Math.max(.01,O);x0(qt,j,Y,N,V,U,B,Math.min(K,it),B0(_t,2).multiplyScalar(A(_t,.32,1.02)))}for(let _=0;_<290;_++)F();for(const _ of[-1,1]){const[R,V]=Z(s0,_<0?11.15:11.55,_*.94),U=o0+2.44;P(R,o0+.25,V,R,U,V,.046,.025);for(let B=0;B<8;B++){const K=B===0,H=A(F,10,12.8),O=_*A(F,.23,1),it=A(F,3.24,3.61),[et,gt]=K?Z(s0,_<0?10.48:11.06,_<0?-.17:.09):Z(s0,H,O),Dt=K?_<0?3.5:3.38:it;P(R,U,V,et,Dt,gt,.021,.006),L(et,Dt,gt,A(F,.24,.43),240,2,u,.12,{col:()=>ts(F),frac:.027,sc:d,size:.054},F)}}const t0=Jt(2521);for(const _ of[-1,1]){const[R,V]=Z(s0,_<0?11.15:11.55,_*.94),[U,B]=Z(s0,_<0?10.35:10.83,_*.17),K=o0+2.75;P(R,o0+2.44,V,U,K,B,.018,.009);for(let H=0;H<7;H++){const O=.22+.13*H,it=[R+(U-R)*O,K-.31*(1-O),V+(B-V)*O],et=_<0?10.5:11,[gt,Dt]=Z(s0,et+A(t0,-.32,.32),_*(.64-.79*O+A(t0,-.14,.14))),St=A(t0,2.82,3.13);P(...it,gt,St,Dt,.008,.002);for(let dt=0;dt<56*E;dt++){const st=A(t0,.18,1);x0(u,it[0]+st*(gt-it[0]),it[1]+st*(St-it[1]),it[2]+st*(Dt-it[2]),A(t0,.3,2.95),dt*2.4,t0()*6.28,A(t0,.068,.145),B0(t0,2).multiplyScalar(A(t0,.7,1.65)))}}}for(const _ of[-1,1]){const R=Be.a0+(_<0?1.7:1.1),[V,U]=Z(s0,R,_*(Be.path+.14)),B=o0+.49;P(V,o0,U,V,B,U,.032,.019);for(let K=0;K<5;K++){const[H,O]=Z(s0,R+A(F,-.35,.35),_*A(F,.5,1.02)),it=B+A(F,.08,_<0?.86:.49);P(V,B,U,H,it,O,.014,.005),L(H,it,O,A(F,.18,.32),118,2,u,.115,void 0,F)}}const p0=Jt(3164),{from:q0,to:J0}=Xe.lane,W0=te(J0,[J0[0]-q0[0],J0[1]-q0[1]]),$t=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],y0=[];for(const[_,[R,V,U,B]]of $t.entries()){const[K,H]=Z(W0,-R,V),O=U+A(p0,-.04,.04);P(K,0,H,K,O,H,.078,.055);const it=_===1||_===3;if(it){y0.push(new J(K,O,H));const et=new xi(.055,7,-Math.PI/2);z.push(et.rotateX(-Math.PI/2).translate(K,O,H))}for(let et=0;et<19;et++){const gt=(et<6?.15:.66)+p0()*.61,Dt=B*A(p0,.64,1.04),St=B0(p0,2);it&&St.multiplyScalar(et<6?.71:.52),x0(h,K,O,H,-gt,2.4*et+_,.19*Math.sin(3*_+et),Dt,St)}}const _0=Jt(28002967);for(const{x:_,y:R,z:V}of y0){const U=_0()*Math.PI*2;for(let B=0;B<24;B++){const K=B/23,H=1.07+1.43*K+A(_0,-.18,.18),O=U+2.4*B+A(_0,-.24,.24),it=A(_0,-.5,.5),et=A(_0,.33,.435),gt=B0(_0,2).multiplyScalar(A(_0,.37,.65));gt.r*=1+.37*K,x0(h,_,R,V,-H,O,it,et,gt)}}for(const _ of[-1,1])for(const R of[1.3,2.2,4.7,5.6,6.5,7.4]){const[V,U]=Z(We,R,_*.97);for(const B of[-.23,0,.23])for(let K=0;K<32;K++)x0(l,V+B*We.ax,.313,U+B*We.az,-A(p0,.18,1.35),2.4*K,0,A(p0,.25,.49),B0(p0,2).multiplyScalar(K%4?1:2.4))}const re=hr.trees[0],[Ft,T0]=re.point,O0=Wo([u.mats,u.cols,v]);L(Ft,1.65,T0,.65,820,1,u,.08),O0(),D.push({x:Ft,z:T0,r:.14});const Yt=(_=!1)=>Wo([...[u,p,f,d,m,h,c,l,i,g,w,y].flatMap(R=>[R.mats,R.cols]),..._?[]:[D,I],v,x,z,k,T,S.idx]),Ot=te(Ie.origin,Ie.along),l0=o.beds;let $=!1,X=!1;for(let _=0;_<l0.length;_++){const R=l0[_];if(R.width<.3)continue;const[V,U]=m0(Re,R.x,R.z),B=V>.7&&V<2.2&&U<0&&U>-1.55,[K,H]=m0(s0,R.x,R.z),O=R.lane==="elena-north"&&Math.abs(K+2.86)<.12&&Math.abs(H)<2.42,[it,et]=m0(Ot,R.x,R.z),gt=R.lane==="cervantes"&&Math.abs(it-.72)<.1&&Math.abs(et+.6)<.1,Dt=R.lane==="cervantes"&&Math.abs(it+1.08)<.1&&Math.abs(et+.6)<.1,St=Math.abs(U+1.643)<.04,dt=R.lane==="cervantes"&&Math.abs(V-1.44)<.04&&(St||Math.abs(U+2.243)<.04),[st,ht]=m0(L0,R.x,R.z),xt=R.lane==="cervantes"&&st>-6.71&&st<-4.59&&Math.abs(ht-1.397)<.01;xt&&($=!0);const ft=R.lane==="cervantes"&&st>-7.31&&st<-3.98&&Math.abs(ht+1.403)<.01;ft&&(X=!0);const lt=xt||ft?Wo([v,u.mats,u.cols,f.mats,f.cols,m.mats,m.cols,l.mats,l.cols]):dt?Wo([v,u.mats,u.cols,m.mats,m.cols]):gt||Dt?Wo([v,x,u.mats,u.cols,m.mats,m.cols]):O?Yt(!0):R.lane==="cervantes"&&(B||Pa(R.x,R.z))?Yt():void 0,At=R.lane==="cervantes"&&Math.abs(et+.6)<.1&&it>-1.8&&it<-1.4?Wo([v,x,u.mats,u.cols,m.mats,m.cols]):void 0,Kt=l0[_-1];Kt&&Kt.lane===R.lane&&Math.hypot(Kt.x-R.x,Kt.z-R.z)<.9;const Gt=Math.floor(R.s/6.5)+(R.nx>0?100:0),Vt=Jt(Gt*7919+R.lane.length*31)(),Pt=R.width;{const zt=Math.min(.42,Pt*.55),jt=[new u0(.85,.8,.72),new u0(.75,.22,.42),new u0(.45,.3,.75),new u0(.9,.55,.08)][Math.floor(Jt(Gt*31+7)()*4)];Pt>.8&&_%3===1&&L(R.x,.45,R.z,Math.min(.5,Pt*.4),180,0,u,.08),L(R.x,.18,R.z,zt,150,0,u,.07,{col:()=>jt.clone().multiplyScalar(A(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const zt=R.lane==="garden"?o0:0,jt=-R.nz,i0=R.nx;if(_%2===0&&Pt>.35){const I0=new z1(1,12,6,0,Math.PI*2,0,Math.PI/2);I0.scale(Math.min(.6,Pt*.6),.2+.06*M(),.45),I0.rotateY(Math.atan2(R.nx,R.nz)),I0.translate(R.x,zt+.08,R.z),x.push(I0);const d0=Jt(_*977+Gt)();if(d0<.5){const F0=Math.min(.62,Pt*.5)*A(M,.85,1.15);if(L(R.x,zt+.14+F0*.75,R.z,F0,560,0,u,.095,M()<.35?{col:()=>new u0(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,M),R.lane==="elena-north"&&R.nx<0&&Math.abs(R.s-29.25)<.1){const g0=Jt(2461),N0=new J(0,1,0);for(let K0=0;K0<Math.round(560*Math.sqrt(E));K0++){const $0=A(g0,-.63,1),oe=g0()*Math.PI*2,ce=Math.sqrt(1-$0*$0),he=new J(ce*Math.cos(oe),$0,ce*Math.sin(oe)),ie=he.clone().multiplyScalar(.94*F0);ie.multiplyScalar(.94+C(ie,R.x));const me=new J(R.x+ie.x,zt+.14+F0*.75+.85*ie.y,R.z+ie.z);for(let Ke=0;Ke<4;Ke++){const mo=oe+2.4*Ke,Yo=he.clone().add(new J(.71*Math.cos(mo),A(g0,-.28,.68),.71*Math.sin(mo))).normalize();vn.setFromUnitVectors(N0,Yo).multiply(new ks().setFromAxisAngle(N0,g0()*Math.PI)),Fs.setScalar(A(g0,.082,.132)),p.add(js.compose(me,vn,Fs),B0(g0,1).multiplyScalar(A(g0,.72,1.62)))}}}}else if(d0<.72){const F0=d0>.56,g0=Math.round(120*E);for(let N0=0;N0<g0;N0++){const K0=M()*Math.PI*2,$0=Math.sqrt(M())*Math.min(.32,Pt*.4),oe=R.x+Math.cos(K0)*$0,ce=R.z+Math.sin(K0)*$0,he=A(M,.5,.9)*(1-$0*.8),ie=new u0(A(M,.12,.2),A(M,.2,.28),A(M,.12,.18));x0(y,oe,zt+.1,ce,A(M,-.35,.35)+($0>.2?.2:0),M()*6.3,A(M,-.3,.3),he,ie),F0&&M()<.45&&x0(m,oe+A(M,-.03,.03),zt+.1+he*.95,ce+A(M,-.03,.03),M()*6,M()*6,M()*6,.022,new u0(A(M,.32,.42),A(M,.2,.26),A(M,.62,.78)))}}else{for(let g0=0;g0<16;g0++){const N0=g0/16*Math.PI*2+M()*.3,K0=g0<5?A(M,.15,.4):A(M,.6,1.15),$0=new u0(A(M,.17,.22),A(M,.26,.32),A(M,.22,.27));x0(l,R.x,zt+.16,R.z,-K0,N0,0,A(M,.75,1),$0)}D.push({x:R.x,z:R.z,r:.3})}}const v0=Math.round(A(M,2,6)*E);for(let I0=0;I0<v0;I0++){const d0=Pt/2+.16+Math.pow(M(),2)*.4,F0=A(M,-.35,.35),g0=R.x-R.nx*d0+jt*F0,N0=R.z-R.nz*d0+i0*F0;M()<.7?x0(g,g0,zt+.004,N0,-Math.PI/2+A(M,-.2,.2),M()*6.3,0,A(M,.025,.04),ts(M)):x0(w,g0,zt+.006,N0,-Math.PI/2+A(M,-.25,.25),M()*6.3,0,A(M,.05,.08),new u0(A(M,.45,.6),A(M,.3,.4),A(M,.12,.18)))}}if(Vt<.2){const zt=.75+.35*Jt(Gt*13)(),jt=new Lo(.62,zt,Math.min(Pt,.95)*.9);jt.lookAt(new J(R.nx,0,R.nz)),jt.translate(R.x,zt/2,R.z),v.push(jt);const i0=340;for(let v0=0;v0<i0*E;v0++){const I0=a(),d0=A(a,-.3,.3),F0=Math.min(Pt,.95)*.45,g0=I0<.35?A(a,-F0,F0):(I0<.7?-1:1)*(F0-.002),N0=R.x-R.nz*d0+R.nx*g0,K0=R.z+R.nx*d0+R.nz*g0,$0=I0<.35?zt-.002:A(a,.05,zt);x0(p,N0,$0,K0,A(a,-1.5,1.5),a()*6.3,A(a,-1,1),.065*A(a,.8,1.2),B0(a,1))}}else if(Vt<.62){if(_%2===0){const zt=Math.min(.55,Pt*.55),jt=Vt<.52;L(R.x,zt*.95,R.z,zt,160,0,u,.07,jt?{col:()=>new u0(A(a,.3,.4),A(a,.45,.55),A(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new u0(.75,A(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(Vt<.8){if(_%2===0){const zt=Math.round(16*E);for(let jt=0;jt<zt;jt++){const i0=a()*Math.PI*2,v0=A(a,.3,1.1);x0(f,R.x+A(a,-.2,.2),A(a,.05,.3),R.z+A(a,-.2,.2),-v0,i0,0,A(a,.22,.38),B0(a,0))}}}else if(Vt<.88&&_%6===0&&Pt>.6){for(let zt=0;zt<3;zt++){const jt=zt/3*Math.PI*2+a(),i0=A(a,.38,.5);L(R.x+Math.cos(jt)*.22,i0*.95+A(a,0,.25),R.z+Math.sin(jt)*.22,i0,200,0,u,.075,{col:()=>new u0(.9,.86,.78),frac:.05,sc:m,size:.02})}D.push({x:R.x,z:R.z,r:.35})}else L(R.x,.18,R.z,.3,90,0,u,.07);if(At){At();const zt=Jt(25392463),jt=Jt(24632539),i0=($0,oe,ce)=>{const[he,ie]=Z(Ot,$0,oe);return new J(he,ce,ie)},v0=new Lo(2,2,2,12,9,6).toNonIndexed(),I0=v0.getAttribute("position"),d0=new J,F0=new J;for(let $0=0;$0<I0.count;$0++){d0.fromBufferAttribute(I0,$0),F0.copy(d0).clampScalar(-.73,.73),d0.sub(F0).setLength(.27).add(F0);const{x:oe,y:ce,z:he}=d0,me=.356+(1.125-.071*oe+.029*Math.sin(6*oe+2*he)+.015*Math.sin(13*oe-4*he)-.356)*(.5+.5*ce),Ke=Q0.smoothstep(me,.51,.67),mo=-.872+.153*he+Ke*(.061*he-.055+.013*Math.sin(8*oe+5*ce)),Yo=i0(-2.074+.49*oe+.008*Math.sin(5*ce+3*he),mo,me);I0.setXYZ($0,Yo.x,Yo.y,Yo.z)}v0.computeVertexNormals(),v.push(v0);const g0=new Oo,N0=new J,K0=new J;for(let $0=0;$0<I0.count;$0+=3){g0.setFromAttributeAndIndices(I0,$0,$0+1,$0+2).getNormal(N0);const ce=-(N0.x*Ot.cx+N0.z*Ot.cz)<-.65?530:2450,he=Math.floor(g0.getArea()*ce*Math.sqrt(E)+zt());for(let ie=0;ie<he;ie++){if(K0.lerpVectors(g0.a,g0.b,zt()).lerp(g0.c,1-Math.sqrt(zt())),K0.y<.54)continue;const me=B0(zt,1).multiplyScalar(A(zt,.78,1.52)+.43*N0.y);me.r*=1.45,me.b*=.78;const Ke=A(zt,.038,.067)*Q0.smoothstep(K0.y,.53,.613);x0(p,K0.x,K0.y,K0.z,A(zt,.25,2.7),zt()*6.28,zt()*6.28,Ke,me)}}for(const $0 of[-1.76,-1.974,-2.21,-2.406]){const oe=i0($0,-.473,.369),ce=i0($0-.03,-.527,.908);P(oe.x,oe.y,oe.z,ce.x,ce.y,ce.z,.014,.008);for(let he=0;he<5;he++){const ie=i0($0+A(jt,-.114,.106),A(jt,-.639,-.412),A(jt,1.102,1.316));P(ce.x,ce.y,ce.z,ie.x,ie.y,ie.z,.006,.002);for(let me=0;me<40*E;me++)K0.lerpVectors(ce,ie,Math.sqrt(jt())),x0(u,K0.x,K0.y,K0.z,A(jt,.18,2.4),me*2.4,jt()*6.28,A(jt,.045,.083),B0(jt,2).multiplyScalar(A(jt,.73,1.37)));if(he%2===0)for(let me=0;me<5;me++)K0.lerpVectors(ce,ie,A(jt,.91,1)),x0(m,K0.x,K0.y,K0.z,jt()*3,me*2.4,jt()*6.28,A(jt,.016,.026),new u0(.39,.51,.92))}}}if(lt==null||lt(),dt){const zt=Jt(St?22652539:25392265),jt=new Do(1,3),i0=jt.getAttribute("position"),v0=oe=>Math.sign(oe)*Math.pow(Math.abs(oe),.69);for(let oe=0;oe<i0.count;oe++){const ce=v0(i0.getX(oe)),he=v0(i0.getY(oe)),ie=v0(i0.getZ(oe)),me=.013*Math.sin(10*ie+4*ce)+.009*Math.cos(9*ce-3*ie),Ke=(St?.248-.094*ie:.435-.047*ie)+me,mo=St?-.122+ie*.198:ie*.368,Yo=St?-.012:.096,[Hc,$c]=Z(Re,V+ce*((St?.327:.389)+me),U+mo);i0.setXYZ(oe,Hc,Yo+(.5+.5*he)*(Ke-Yo),$c)}jt.computeVertexNormals(),v.push(jt);const I0=new Oo,d0=new J,F0=new J,g0=new J,N0=new J,K0=new J,$0=new Ue;for(let oe=0;oe<i0.count;oe+=3){I0.setFromAttributeAndIndices(i0,oe,oe+1,oe+2).getNormal(d0);const ce=-d0.x*Re.ax-d0.z*Re.az,he=Math.floor(2350*Math.sqrt(E)*I0.getArea()*Math.max(.12,ce,.88*d0.y)+zt());for(let ie=0;ie<he;ie++){if(F0.lerpVectors(I0.a,I0.b,zt()).lerp(I0.c,1-Math.sqrt(zt())),F0.y<(St?.124:.185))continue;g0.set(0,1,0),Math.abs(d0.y)>.94&&g0.set(1,0,0),g0.cross(d0).normalize().applyAxisAngle(d0,zt()*6.28).addScaledVector(d0,A(zt,.31,1.03)).normalize(),N0.crossVectors(g0,d0).normalize().applyAxisAngle(g0,A(zt,-.68,.68)),$0.makeBasis(N0,g0,K0.crossVectors(N0,g0));const me=B0(zt,2).multiplyScalar(A(zt,1.05,1.93)+.55*Math.max(0,d0.y));me.r*=1.38,me.b*=.71;const[,Ke]=m0(Re,F0.x,F0.z),mo=Math.min(A(zt,.048,.076),.82*(-1.53-Ke));p.add($0.scale(K0.set(1.18*mo,mo,mo)).setPosition(F0),me)}}}}if($){const _=Jt(24632539),R=new Lo(2,2,2,22,8,6).toNonIndexed(),V=R.getAttribute("position"),U=new J,B=new J;for(let et=0;et<V.count;et++){U.fromBufferAttribute(V,et),B.copy(U).clampScalar(-.73,.73),U.sub(B).setLength(.27).add(B);const{x:gt,y:Dt,z:St}=U,st=.36+(1.22-.032*gt+.047*Math.sin(6*gt+1.8*St)+.026*Math.sin(14*gt-3*St)-.36)*(.5+.5*Dt),ht=Q0.smoothstep(st,.515,.695),xt=1.172+.202*St+ht*(.043*St-.036+.018*Math.sin(9*gt+4*Dt)),[ft,lt]=Z(L0,-5.55+1.285*gt,xt);V.setXYZ(et,ft,st,lt)}R.computeVertexNormals(),v.push(R);const K=new Oo,H=new J;for(let et=0;et<V.count;et+=3){K.setFromAttributeAndIndices(V,et,et+1,et+2).getNormal(H);const Dt=-H.x*L0.cx-H.z*L0.cz<-.6?320:1900,St=Math.floor(Dt*K.getArea()*Math.sqrt(E)+_());for(let dt=0;dt<St;dt++){if(U.lerpVectors(K.a,K.b,_()).lerp(K.c,1-Math.sqrt(_())),U.y<.528)continue;const st=B0(_,2).multiplyScalar(A(_,.63,1.31)+.26*H.y);st.b*=.76;const ht=A(_,.042,.074)*Q0.smoothstep(U.y,.52,.61);x0(p,U.x,U.y,U.z,A(_,.24,2.58),_()*6.28,_()*6.28,ht,st)}}const O=Jt(28002463),it=Jt(24552463);for(const et of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[gt,Dt]=Z(L0,et,1.56),[St,dt]=Z(L0,et+.026,1.48);P(gt,.364,Dt,St,1.018,dt,.016,.009);for(let st=0;st<5;st++){const[ht,xt]=Z(L0,et+A(O,-.145,.114),A(O,1.34,1.56)),ft=A(O,1.23,1.446);P(St,1.018,dt,ht,ft,xt,.006,.002);for(let lt=0;lt<Math.round(31*E);lt++){const yt=Math.sqrt(it());x0(u,St+yt*(ht-St),1.018+yt*(ft-1.018),dt+yt*(xt-dt),A(it,.2,2.41),lt*2.4,it()*6,A(it,.041,.079),B0(it,2))}if(st===1||st===4)for(let lt=0;lt<4;lt++)x0(m,ht,ft,xt,O()*6,lt*2.4,O()*6,A(O,.014,.024),new u0(.37,.49,.85))}}}if(X){const _=Jt(24642265),R=Jt(25392464),V=new Lo(2,2,2,30,7,6).toNonIndexed(),U=V.getAttribute("position"),B=new J,K=new J,H=st=>.438+.43*Math.exp(-(((st+6.07)/.684)**2))+.391*Math.exp(-(((st+4.61)/.505)**2))+.078*Math.sin(5*st-1.58);for(let st=0;st<U.count;st++){B.fromBufferAttribute(U,st),K.copy(B).clampScalar(-.62,.62),B.sub(K).setLength(.38).add(K);const{x:ht,y:xt,z:ft}=B,lt=-5.635+1.96*ht,yt=H(lt)+.041*Math.sin(8*lt+3*ft)+.019*Math.cos(13*lt-7*ft),At=-.013+(.5+.5*xt)*(yt+.013),Kt=-1.363+.294*ft+.048*Math.sin(4*lt+xt)+.023*Math.sin(10*lt+4*xt)-.04*xt*xt,[Gt,Vt]=Z(L0,lt,Kt);U.setXYZ(st,Gt,At,Vt)}V.computeVertexNormals(),v.push(V);const O=new Oo,it=new J,et=new J,gt=new J,Dt=new J,St=new Ue;for(let st=0;st<U.count;st+=3){O.setFromAttributeAndIndices(U,st,st+1,st+2).getNormal(it);const ht=it.x*L0.cx+it.z*L0.cz,xt=1730*Math.max(.125,ht,.86*it.y),ft=Math.floor(O.getArea()*xt*Math.sqrt(E)+R());for(let lt=0;lt<ft;lt++){if(B.lerpVectors(O.a,O.b,R()).lerp(O.c,1-Math.sqrt(R())),B.y<.128)continue;et.set(0,1,0),Math.abs(it.y)>.94&&et.set(1,0,0),et.cross(it).normalize().applyAxisAngle(it,R()*6.28).addScaledVector(it,A(R,.29,1.19)).normalize(),gt.crossVectors(et,it).normalize().applyAxisAngle(et,A(R,-.68,.68)),St.makeBasis(gt,et,Dt.crossVectors(gt,et));const yt=A(R,.056,.092),At=B0(R,2).multiplyScalar(A(R,.85,1.57)+.43*it.y);At.b*=.81,p.add(St.scale(Dt.set(1.18*yt,yt,yt)).setPosition(B),At)}}const dt=Jt(22652464);for(const st of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[ht,xt]=Z(L0,st,-1.402),[ft,lt]=Z(L0,st+.023,-1.264),yt=.67*H(st);P(ht,-.012,xt,ft,yt,lt,.014,.008);for(let At=0;At<5;At++){const Kt=st+A(_,-.17,.16),[Gt,Vt]=Z(L0,Kt,A(_,-1.325,-1.018)),Pt=H(Kt)+A(_,.02,.168);P(ft,yt,lt,Gt,Pt,Vt,.006,.002);for(let zt=0;zt<Math.round(24*E);zt++){const jt=Math.sqrt(dt());x0(u,ft+jt*(Gt-ft),yt+jt*(Pt-yt),lt+jt*(Vt-lt),A(dt,.18,2.24),zt*2.4,dt()*6,A(dt,.046,.085),B0(dt,2).multiplyScalar(A(dt,.91,1.57)))}if(At===1||At===4)for(let zt=0;zt<5;zt++)x0(m,Gt,Pt,Vt,_()*6,zt*2.4,_()*6,A(_,.014,.025),new u0(.75,A(_,.059,.153),.034))}}}const nt=(_,R=b)=>{const V=new e1(_.map(([gt,Dt,St])=>{const[dt,st]=Z(s0,gt,Dt);return new J(dt,St,st)})),U=V.getLength(),B=_.length*3,K=10,H=new Zn(V,B,1,K),O=H.getAttribute("position"),it=H.getAttribute("normal"),et=new J;for(let gt=0;gt<=B;gt++){const Dt=gt/B;V.getPointAt(Dt,et);const St=V.getUtoTmapping(Dt,Dt*U)*(_.length-1),dt=Math.min(_.length-2,Math.floor(St)),st=Q0.lerp(_[dt][3],_[dt+1][3],St-dt);for(let ht=0;ht<=K;ht++){const xt=gt*(K+1)+ht,ft=st*(1+.075*Math.sin(6*Math.PI*ht/K+3*Dt));O.setXYZ(xt,et.x+ft*it.getX(xt),et.y+ft*it.getY(xt),et.z+ft*it.getZ(xt))}}return R.push(H),V},ut=[],Mt=_=>nt(_.map(([R,V,U,B])=>{const[K,H]=m0(s0,Ft+R,T0+V);return[K,H,U,B]}),ut);Mt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const wt=[],Et=(_,R,V,U)=>{const B=new Do(1,1),K=B.getAttribute("position");for(let H=0;H<K.count;H++){const O=K.getX(H),it=K.getZ(H),et=K.getY(H),gt=U*(1+.08*Math.sin(5*O+3*it+12*_)+.06*Math.cos(6*it-4*et));K.setXYZ(H,Ft+_+O*gt,V+et*gt*1.25,T0+R+it*gt)}wt.push(B),v.push(B)};Et(.013,.014,1.83,.175);const kt=Jt(23422540);for(let _=0;_<7;_++){const R=_*2.4,V=Math.sin(R),U=Math.cos(R);_<3&&Mt([[0,.006,.228,.028],[V*.075,U*.075,.119,.026],[V*.125,U*.125,.067,.009]]);const B=A(kt,1.42,1.68);Mt([[.014,.01,1.01+_*.018,.033],[V*.148,U*.148,1.18+_*.024,.021],[V*.32,U*.32,B,.008]]),Et(V*.302,U*.302,B+.106,.127+.01*Math.cos(3*R))}const It=new Do(1,5).getAttribute("position");for(let _=0;_<It.count;_++){const R=It.getX(_),V=It.getY(_),U=It.getZ(_),B=.475+.024*Math.sin(10*R+4*U)+.017*Math.cos(13*U-7*V)+.03*V;It.setXYZ(_,Ft+R*B,1.71+V*B*.91,T0+U*B)}const Lt=new Oo,Nt=new J,r0=new J,Zt=Math.min(1,Math.sqrt(.5/E)),tt=new J,vt=new J;for(let _=0;_<Math.round(650*E);_++){const R=3*Math.floor(kt()*It.count/3);tt.fromBufferAttribute(It,R).lerp(vt.fromBufferAttribute(It,R+1),kt()),tt.lerp(vt.fromBufferAttribute(It,R+2),1-Math.sqrt(kt()));const V=Math.atan2(tt.x-Ft,tt.z-T0),U=Math.acos(Q0.clamp((tt.y-1.71)/.48,-1,1)),B=tt.clone().add(new J(tt.x-Ft,tt.y-1.71,tt.z-T0).normalize().multiplyScalar(A(kt,.044,.103)));let K=1/0;for(const H of wt){const O=H.getAttribute("position");for(let it=0;it<O.count;it+=3){Lt.setFromAttributeAndIndices(O,it,it+1,it+2).closestPointToPoint(B,Nt);const et=Nt.distanceToSquared(B);et<K&&(K=et,r0.copy(Nt))}}B.sub(r0).clampLength(0,.142).add(r0),P(r0.x,r0.y,r0.z,B.x,B.y,B.z,.0035,.0016,ut);for(let H=0;H<4;H++){vt.lerpVectors(r0,B,(H+1)/4);const O=B0(kt,2).multiplyScalar(A(kt,.61,1.44));O.r*=1.38,x0(u,vt.x,vt.y,vt.z,U*.4+A(kt,-1.02,1.02),V+A(kt,-1.1,1.1),kt()*6.28,A(kt,.056,.091)*Zt,O)}}const pt=Jt(2538);for(let _=0;_<22;_++){const R=2.45-_*.228,[V,U]=Z(s0,-2.49+.01*R,R),B=A(pt,.275,.33);P(V,0,U,V,B,U,.022,.012,b),L(V,B,U,.166,91,1,p,.061,void 0,pt);const[K,H]=Z(s0,-3.18+.01*R,R);P(K,0,H,K,.145,H,.014,.007,b),L(K,A(pt,.135,.235),H,.17,48,1,u,.081,void 0,pt)}const Rt=Jt(22032),[e0,M0]=Z(s0,-2.96,.36);for(let _=0;_<8;_++){const R=A(Rt,-3.05,-2.82),V=.045+_*.084,[U,B]=Z(s0,R,V),K=A(Rt,.68,.85)-.28*Math.abs(V-.38);P(e0,0,M0,U,K,B,.017,.006,b);for(let H=0;H<3;H++){const O=.33+H*.23,[it,et]=Z(s0,R+A(Rt,-.055,.078),V+A(Rt,-.045,.045)),gt=K*O+.105;P(e0+(U-e0)*O,K*O,M0+(B-M0)*O,it,gt,et,.006,.002,b),L(it,gt,et,A(Rt,.112,.156),52,H===2?2:1,u,.084,void 0,pt)}}{((U,B,K,H,O)=>{for(let it=0;it<O*E;it++){const et=M()*B,Dt=(M()<.5?-1:1)*(K-.03-Math.pow(M(),3)*.4),St=U.ox+U.ax*et+U.cx*Dt,dt=U.oz+U.az*et+U.cz*Dt;M()<.62?x0(g,St,H+.006,dt,-Math.PI/2+A(M,-.45,.45),M()*6.3,A(M,-.3,.3),A(M,.04,.065),ts(M).multiplyScalar(A(M,.85,1.25))):x0(w,St,H+.012,dt,-Math.PI/2+A(M,-.6,.6),M()*6.3,A(M,-.6,.6),A(M,.07,.11),new u0(A(M,.42,.58),A(M,.28,.38),A(M,.1,.16)))}})(De,no,de,X0,64);const R=Jt(60613);((U,B,K,H,O,it)=>{for(let et=0;et<it;et++){const gt=A(R,B,K),St=(et%2===0?-1:1)*(H-A(R,.28,.8)),dt=Math.round(A(R,7,15));for(let st=0;st<dt;st++){const ht=Math.pow(R(),.7)*A(R,.16,.32),xt=R()*Math.PI*2,ft=gt+Math.cos(xt)*ht*1.6,lt=Math.max(-H+.22,Math.min(H-.22,St+Math.sin(xt)*ht)),yt=U.ox+U.ax*ft+U.cx*lt,At=U.oz+U.az*ft+U.cz*lt;if(R()<.72)x0(g,yt,O+.006+st*4e-4,At,-Math.PI/2+A(R,-.3,.3),R()*6.3,A(R,-.25,.25),A(R,.075,.11),ts(R).multiplyScalar(A(R,1,1.3)));else{const Gt=R()<.5?new u0(A(R,.5,.62),A(R,.33,.42),A(R,.1,.15)):new u0(A(R,.32,.42),A(R,.2,.26),A(R,.08,.12));x0(w,yt,O+.02,At,-Math.PI/2+A(R,-.7,.7),R()*6.3,A(R,-.9,.9),A(R,.11,.16),Gt)}}}})(De,1,no-.3,de,X0,3)}for(const _ of o.climbers){const R=_.q[0]-_.p[0],V=_.q[1]-_.p[1],U=Math.hypot(R,V);if(U<1)continue;const B=R/U,K=V/U,[H,O]=Mo(..._.p),it=H>29&&H<29.6&&O<-1.7&&O>-2.1,et=H>8&&H<26.1&&Math.abs(O)<2.3||it?Yt():void 0,[gt,Dt]=m0(s0,..._.p),St=Math.hypot(gt+3.384,Dt-2.459)<.05&&Math.abs(U-17.1)<.05&&Math.abs(_.top-1.95)<.01,[dt,st]=m0(Re,..._.p),ht=Math.abs(dt-1.205)<.02&&Math.abs(st+1.261)<.02,xt=Math.max(1,Math.floor(U/3.2));for(let ft=0;ft<xt;ft++){if(a()>.8&&_.base===void 0)continue;const lt=(ft+.5)*(U/xt)+(_.base===void 0?A(a,-.6,.6):0),yt=_.base===void 0?A(a,1.4,2.6):U,At=_.p[0]+B*(_.stemAt??lt)+_.n[0]*.12,Kt=_.p[1]+K*(_.stemAt??lt)+_.n[1]*.12;if(n(At,Kt,.05))continue;const Gt=St&&ft===0?Yt():void 0,Vt=0;P(At-_.n[0]*.06,Vt,Kt-_.n[1]*.06,At-_.n[0]*.04,_.top*.7,Kt-_.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const jt=A(a,-.5,.5);a(),P(At-_.n[0]*.04,_.top*.45,Kt-_.n[1]*.04,At+B*jt-_.n[0]*.03,_.top-A(a,.3,.6),Kt+K*jt-_.n[1]*.03,.018,.01)}const Pt=Math.round(yt*62*E);for(let zt=0;zt<Pt;zt++){const jt=A(a,-.5,.5)*yt,i0=Math.pow(a(),.7),v0=_.top+.2-i0*(_.base===void 0?Math.min(2.4,_.top*.85):_.top-_.base)*(.55+.45*Math.cos(jt*1.4));if(v0<.25)continue;const I0=.08+A(a,0,.3)*(1-i0*.6)+(v0>_.top-.25?A(a,-.35,.05):0),d0=A(a,.14,.26),F0=a(),g0=Math.round(A(a,14,26)),N0=ts(a);F0<.25&&N0.setRGB(A(a,.42,.55),A(a,.01,.03),A(a,.08,.14));for(let K0=0;K0<g0+14;K0++){const $0=A(a,-1,1)*d0,oe=A(a,-1,.6)*d0,ce=A(a,-.4,1)*d0,he=_.p[0]+B*(lt+jt+$0)+_.n[0]*(I0+ce),ie=v0+oe,me=_.p[1]+K*(lt+jt+$0)+_.n[1]*(I0+ce);if(ie<.15||n(he,me,-.05)&&ie<2)continue;const Ke=ht&&m0(Re,he,me)[0]<1.99?Wo([u.mats,u.cols,d.mats,d.cols]):void 0;if(K0<g0){const mo=N0.clone().multiplyScalar(A(a,.8,1.15));x0(d,he,ie,me,a()*6,a()*6,a()*6,A(a,.045,.07),mo)}else x0(u,he,ie,me,a()*6,a()*6,a()*6,A(a,.08,.12),B0(a,1));Ke==null||Ke()}}for(const zt of[1.2,2,2.8]){if(_.base!==void 0||zt>_.top-.15||zt<Vt+.3)continue;const jt=_.p[0]+B*lt+_.n[0]*.035,i0=_.p[1]+K*lt+_.n[1]*.035;S.obox(jt,i0,B,K,yt+.4,.008,zt-.004,zt+.004)}Gt==null||Gt(),I.push({x:At,z:Kt,kind:"cicada"})}if(St){const ft=Jt(2203),lt=Jt(22033),yt=(At,Kt,Gt=!1)=>{const Vt=nt(At.map(([Pt,zt],jt)=>{const[i0,v0]=m0(s0,_.p[0]+B*Pt+_.n[0]*.094,_.p[1]+K*Pt+_.n[1]*.094);return[i0,v0,zt,Kt*.77**jt]}));for(let Pt=1;Pt<At.length;Pt++)if(!(At[Pt][1]<.9))for(let zt=0;zt<4;zt++){const jt=Vt.getPoint((Pt-1+(zt+.85)/4)/(At.length-1)),i0=(zt%2?-1:1)*A(lt,.065,.19),v0=A(lt,.032,.125),I0=jt.clone().add(new J(B*i0+_.n[0]*v0,A(lt,-.14,.09),K*i0+_.n[1]*v0));P(jt.x,jt.y,jt.z,I0.x,I0.y,I0.z,.004,.0015,b);for(let d0=0;d0<Math.round(17*E);d0++){const{x:F0,y:g0,z:N0}=jt.clone().lerp(I0,ft());Gt&&d0%5===0&&x0(d,F0,g0,N0,ft()*6,ft()*6,ft()*6,.063,ts(ft)),x0(u,F0,g0,N0,A(ft,.2,2.9),ft()*6.28,ft()*6.28,A(ft,.082,.153),B0(ft,1).multiplyScalar(A(ft,.4,.95)))}}};yt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),yt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),yt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),yt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),yt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),yt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),yt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),yt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),yt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),yt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),yt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}et==null||et()}const R0=(_,R,V,U,B)=>{if(n(_,R,.3))return;const K=Jt(Math.round(_*1009+R*1709)),H=Jt(Math.round(R*1777+_*379)),O=new J(_+A(K,-.14,.14),V*.49,R+A(K,-.14,.14));P(_,0,R,O.x,O.y,O.z,.16,.11);const it=B?6:5;for(let et=0;et<=it;et++){const gt=et*2*Math.PI/it+A(K,-.25,.25),Dt=et===it?0:U*A(K,.36,.52),St=new J(_+Math.cos(gt)*Dt,V*(et===it?.87:A(K,.65,.78)),R+Math.sin(gt)*Dt);P(O.x,O.y,O.z,St.x,St.y,St.z,.084,.043);for(let dt=0;dt<6;dt++){const st=gt+dt*2.4,ht=U*A(K,.11,.27),xt=St.clone().add(new J(ht*Math.cos(st),U*A(K,-.025,.21),ht*Math.sin(st)));P(St.x,St.y,St.z,xt.x,xt.y,xt.z,.034,.012);const ft=U*A(K,.14,.21);G(xt.x,xt.y,xt.z,ft*.82,.84);for(let lt=0;lt<18;lt++){const yt=lt*2.4+st,At=(lt+.5)/9-1,Kt=Math.sqrt(1-At*At),Gt=new J(Math.cos(yt)*Kt,At*.84,Math.sin(yt)*Kt).multiplyScalar(ft),Vt=xt.clone().addScaledVector(Gt,.53),Pt=xt.clone().add(Gt);P(xt.x,xt.y,xt.z,Pt.x,Pt.y,Pt.z,.011,.004);for(let zt=0;zt<Math.ceil(6+6*E);zt++){const jt=Pt.clone().lerp(Vt,H()*.42);x0(u,jt.x,jt.y,jt.z,A(H,.55,2.25),Math.PI/2-yt+A(H,-1.35,1.35),A(H,-.75,.75),A(H,.1,.18),B0(H,dt%3===0?2:0))}}}}D.push({x:_,z:R,r:.3}),I.push({x:_,z:R,kind:"cicada"})},D0=(_,R,V)=>{const U=_+A(a,-.4,.4),B=R+A(a,-.4,.4);P(_,0,R,U,V,B,.26,.2,k),P(U,V-.6,B,U,V+.15,B,.3,.34,k);const K=26;for(let H=0;H<K;H++){const O=H%3===0,it=O?A(a,.35,.75):A(a,-.45,.1),et=H*2.399+a()*.25;x0(c,U,V+(O?.12:0),B,it,et,A(a,-.15,.15),(O?.75:1)*A(a,.9,1.15),B0(a,2))}D.push({x:_,z:R,r:.35})},Tt=(_,R,V)=>{P(_,0,R,_,V*.3,R,.12,.1);const U=new go(.06,.5,V-.7,10,6),B=U.getAttribute("position");for(let H=0;H<B.count;H++){const O=B.getY(H)/(V-.7)+.5,it=Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*.5+.04,et=Math.atan2(B.getZ(H),B.getX(H)),gt=it*(.9+.15*Math.sin(et*5+O*9));B.setXYZ(H,Math.cos(et)*gt,B.getY(H),Math.sin(et)*gt)}U.computeVertexNormals(),U.translate(_,.7+(V-.7)/2,R),v.push(U);const K=Math.round(1700*E);for(let H=0;H<K;H++){const O=a(),it=.6+O*(V-.6),et=.55*Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,gt=a()*Math.PI*2;x0(p,_+Math.cos(gt)*et,it,R+Math.sin(gt)*et,A(a,-1.2,0),gt+Math.PI/2,A(a,-.5,.5),A(a,.13,.18),B0(a,1))}},[Bt,n0]=Z(s0,-2.93,-.24);if(!n(Bt,n0,.3)){const _=Jt(22031);nt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),nt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const R=Jt(22034);for(const V of[-1,1]){const U=V<0?-.88:.36,B=V<0?2.24:2.56;for(let K=0;K<5;K++){const H=A(_,-3.05,-2.42),O=V*(.32+K*.29),it=A(_,2.71,3.16),et=nt([[-2.86,U,B,.033],[(H-2.86)/2,U*.45+O*.55,B+(it-B)*.37,.021],[H,O,it,.008]]),[gt,Dt]=Z(s0,H,O);L(gt,it,Dt,A(_,.26,.41),162,1,u,.155,void 0,R);const St=et.getPoint(.64),[dt,st]=Z(s0,H+.115,O+V*.09),ht=Math.max(2.45,it-.28);P(St.x,St.y,St.z,dt,ht,st,.014,.003,b),L(dt,ht,st,A(_,.124,.195),59,1,u,.14,void 0,R)}}}R0(-149.3,37,4.6,2.6,!0),R0(-147.2,42.8,4.2,2.4,!0),R0(-168.46,11.7,6,3.4,!1),R0(-163,15.9,5.2,3,!1),R0(-175.35,7,4.4,3,!0),R0(-158.37,62.56,4,2.2,!0),R0(-139,47,5,3,!1),R0(-166.5,79.7,4.2,2.4,!0);const Qt=Yt();D0(-188.4,75.6,9),Qt();for(const[_,R,V]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])D0(_,R,V);for(const[_,R,V]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Tt(_,R,V);const Xt=(_,R,V)=>{for(let B=0;B<34;B++){const K=B/34,H=.15+K*1.15,O=new u0(A(a,.1,.14),A(a,.2,.25),A(a,.15,.19));x0(l,_,.04,R,-H,B*2.399+a()*.2,0,V*(1.05-K*.45)*A(a,.9,1.1),O)}D.push({x:_,z:R,r:.35*V+.2})},h0=(_,R,V=1)=>{for(let U=0;U<12;U++){const B=a()*6.3,K=A(a,.1,.6);P(_,0,R,_+Math.sin(B)*Math.sin(K)*.5*V,Math.cos(K)*.5*V,R+Math.cos(B)*Math.sin(K)*.5*V,.012*V,.01*V),x0(l,_+Math.sin(B)*Math.sin(K)*.5*V,Math.cos(K)*.5*V,R+Math.cos(B)*Math.sin(K)*.5*V,-K-.2,B,A(a,-.3,.3),A(a,.5,.75)*V,B0(a,0))}for(let U=0;U<4;U++){const B=_+A(a,-.25,.25),K=A(a,.85,1.1)*V,H=R+A(a,-.25,.25);P(_,0,R,B,K,H,.009*V,.005*V),x0(m,B,K,H,0,a()*6,1.4,.06,new u0(.8,.28,.03))}D.push({x:_,z:R,r:.4})};D0(-169.9,11.6,5.4),D0(-169.7,28.4,4.3),h0(-178.87,26.5,2.4),h0(-178.15,26.19,2.1),h0(-172.2,28.4),Xt(-178,28.1,.75),Xt(-183.1,12.5,.9),Xt(-169.4,12.2,.7);const f0=(_,R,V,U,B,K,H=0,O=0)=>{const it=Math.hypot(V-_,U-R),et=(V-_)/it,gt=(U-R)/it,Dt=new Lo(it-H,B-.08,K-.1);if(O>0){const dt=Dt.getAttribute("position");for(let st=0;st<dt.count;st++)dt.getX(st)<0&&dt.setX(st,dt.getX(st)+O)}Dt.rotateY(-Math.atan2(gt,et)),Dt.translate((_+V-H*et)/2,(B-.08)/2,(R+U-H*gt)/2),v.push(Dt);const St=Math.round(it*K*260*E);for(let dt=0;dt<St;dt++){const st=A(a,0,it-H),ht=a();let xt=A(a,-.5,.5)*K,ft=A(a,.05,B);ht<.4?ft=B+A(a,-.04,.02):xt=(ht<.7?-.5:.5)*K+A(a,-.03,.03);const lt=st<O?Wo([p.mats,p.cols]):void 0;x0(p,_+et*st-gt*xt,ft,R+gt*st+et*xt,A(a,-1.5,1.5),a()*6.3,A(a,-1,1),.07*A(a,.8,1.2),B0(a,1)),lt==null||lt()}for(let dt=.3;dt<it-H;dt+=.6)D.push({x:_+et*dt,z:R+gt*dt,r:K*.5+.05})};for(const[_,R,V]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const U=_<=.2?Yt(!0):void 0,B=_===3.1?4.75-_:0;f0(...Z(L0,_,1.23),...Z(L0,R,1.23),V,.59,0,B);for(let K=_+.28;K<R;K+=.47){const[H,O]=Z(L0,K,1.11),it=K<_+B?Yt(!0):void 0;L(H,V-.1,O,.24,95,0,u,.072,{col:()=>new u0(.36,.45,.84),frac:.24,sc:m,size:.043}),it==null||it()}U==null||U()}{const _=Jt(22862540),R=new Lo(2,2,2,27,9,6).toNonIndexed(),V=R.getAttribute("position");for(let At=0;At<V.count;At++){const Kt=V.getX(At),Gt=V.getY(At),Vt=V.getZ(At),Pt=Q0.smoothstep(Gt,.35,1),zt=1-Q0.smoothstep(Kt,-1,-.74),jt=1.63+1.49*Kt+zt*(.093*Vt*Vt+.06*Pt),i0=Q0.smoothstep(jt,2.02,3.1),v0=1.29-.15*zt+.044*Math.sin(jt*5+Vt)+.024*Math.cos(13*jt-Vt)-.047*Vt*Vt,I0=Q0.lerp(v0,1.46,i0),d0=Gt===-1?-.01:.24+(I0-.24)*(.5+.5*Gt),F0=Q0.clamp(.235+.2*jt,.425,.835),g0=1-Q0.smoothstep(d0-F0,.03,.35),N0=1.284+Vt*(.235-.042*Pt-.046*zt)+.013*Math.sin(9*jt+Gt),K0=Q0.lerp(N0,1.23+.245*Vt,i0),$0=Q0.lerp(K0,.984+.009*Math.sin(13*jt),g0*Math.max(0,-Vt)),[oe,ce]=Z(L0,jt,$0);V.setXYZ(At,oe,d0,ce)}R.computeVertexNormals(),v.push(R);const U=new J,B=new J,K=new J,H=new J,O=new J,it=new J,et=new J,gt=new Ue,Dt=new J,St=new J,dt=Jt(25402286),st=Jt(22862541),ht=new Oo(U,B,K);for(let At=0;At<V.count;At+=3){U.fromBufferAttribute(V,At),B.fromBufferAttribute(V,At+1),K.fromBufferAttribute(V,At+2),ht.getNormal(H);const Kt=-H.x*L0.cx-H.z*L0.cz,Gt=-H.x*L0.ax-H.z*L0.az,Vt=Math.max(.08,Kt,Gt*1.52,H.y*.55),Pt=Math.floor(685*Math.sqrt(E)*ht.getArea()*Vt+_());for(let zt=0;zt<Pt;zt++){et.lerpVectors(U,B,_()).lerp(K,1-Math.sqrt(_()));const[jt,i0]=m0(L0,et.x,et.z);if(et.y<Math.min(.87,Math.max(.45,.26+.2*jt)))continue;it.set(0,1,0),Math.abs(H.y)>.94&&it.set(1,0,0),it.cross(H).normalize().applyAxisAngle(H,dt()*Math.PI);const v0=Q0.smoothstep(et.y,.58,1.37),I0=Q0.smoothstep(jt,2.16,3.1),d0=Q0.smoothstep(jt,.31,2.95)*(.36+.64*v0),F0=B0(dt,dt()<.26+.55*d0?2:1).multiplyScalar((A(dt,.86,1.51)+.28*v0)*(1+.19*d0));F0.r*=1+.28*v0+.21*d0,F0.b*=1-.14*v0-.17*d0;for(const g0 of[-1,1]){O.copy(it).multiplyScalar(g0).addScaledVector(H,A(dt,.27,.83)),O.y+=A(dt,-.21,.16)+.25*v0,O.normalize(),Dt.crossVectors(O,H).normalize().applyAxisAngle(O,A(dt,-.62,.62)),gt.makeBasis(Dt,O,St.crossVectors(Dt,O));const N0=.89*(i0-.921);gt.scale(St.setScalar(Math.min(N0,A(dt,.049-.01*I0,.09-.025*I0)))).setPosition(et),p.add(gt,F0.clone().multiplyScalar(A(dt,.79,1.18)))}if(et.y>1.01&&i0<1.26&&st()<.031){const g0=new u0(.35,.48,.91).multiplyScalar(A(st,.81,1.13));for(let N0=0;N0<4;N0++)x0(m,et.x,et.y,et.z,st()*6,N0*2.4,st()*6,A(st,.024,.043),g0)}}}const xt=new Lo(2,2,2,20,9,5).toNonIndexed(),ft=xt.getAttribute("position");for(let At=0;At<ft.count;At++){const Kt=ft.getX(At),Gt=ft.getY(At),Vt=ft.getZ(At),Pt=4.033+.941*Kt,zt=Q0.smoothstep(Pt,3.1,3.44),jt=Q0.smoothstep(Pt,3.77,4.38),i0=jt*Math.sin(Math.PI*Q0.clamp((Pt-3.77)/1.31,0,1)),v0=Vt*Vt*Q0.smoothstep(Gt,.48,1),d0=.588+(1.46+zt*(.029+.019*Math.sin(Pt*9+Vt)-.043*v0)+i0*(.21-.109*v0+.016*Math.cos(21*Pt))-.588)*(.5+.5*Gt),F0=Q0.smoothstep(d0,.845,1.22),N0=1.23+(.245+zt*(.009*Math.sin(Pt*11+Gt)-.046*v0)+i0*(.02-.08*Gt*Gt))*Vt+zt*(.042-.018*jt)*(1-F0),[K0,$0]=Z(L0,Pt,N0);ft.setXYZ(At,K0,d0,$0)}xt.computeVertexNormals(),v.push(xt);const lt=Jt(22862544),yt=Jt(22862555);for(let At=0;At<ft.count;At+=3){ht.setFromAttributeAndIndices(ft,At,At+1,At+2),ht.getNormal(H);const Kt=-H.x*L0.cx-H.z*L0.cz,Gt=Math.max(0,Kt,H.y*.36),Vt=Math.floor(1990*Math.sqrt(E)*ht.getArea()*Gt+lt());for(let Pt=0;Pt<Vt;Pt++){et.lerpVectors(U,B,lt()).lerp(K,1-Math.sqrt(lt()));const[zt,jt]=m0(L0,et.x,et.z);if(et.y<.865)continue;const i0=Q0.smoothstep(zt,3.82,4.49),v0=A(lt,.042,.067)+i0*A(lt,.009,.032),I0=Math.min(v0,.88*(5.02-zt),.88*(jt-.922));if(I0<.029)continue;it.set(0,1,0),Math.abs(H.y)>.94&&it.set(1,0,0),it.cross(H).normalize().applyAxisAngle(H,lt()*6.28),O.copy(it).addScaledVector(H,A(lt,.36,1.12)),O.y+=A(lt,-.17,.56),O.normalize(),Dt.crossVectors(O,H).normalize().applyAxisAngle(O,A(lt,-.58,.58)),gt.makeBasis(Dt,O,St.crossVectors(Dt,O)),gt.scale(St.setScalar(I0)).setPosition(et);const d0=Q0.smoothstep(et.y,.86,1.45),F0=Q0.smoothstep(zt+.055*Math.sin(18*et.y),4.13,4.97),g0=B0(lt,lt()<.81-.19*i0?2:0);g0.r*=1.31+.19*d0-.09*i0,g0.b*=.78-.09*d0+.12*i0,g0.multiplyScalar((A(lt,.94,1.82)+d0*.42)*(.8+.2*d0)*(1-.35*F0)),p.add(gt,g0),Kt>.55&&yt()<i0*(.13+.32*F0)*d0&&(O.applyAxisAngle(H,A(yt,1.45,3.17)),Dt.crossVectors(O,H).normalize(),gt.makeBasis(Dt,O,St.crossVectors(Dt,O)),gt.scale(St.setScalar(I0*A(yt,.72,.98))).setPosition(et),p.add(gt,g0.multiplyScalar(A(yt,1.15,1.45))))}}}for(const _ of[-1,1]){const R=Z(We,-.3,_*1.6),V=Z(We,-3.7,_*1.6);f0(...R,...V,_>0?1.1:.74,.68)}f0(U0.x0+.6,U0.z1-.55,U0.x1-2.2,U0.z1-.55,.85,.7),f0(U0.x0+.5,U0.z0+.8,U0.x0+.5,U0.z1-2.6,.95,.7),f0(U0.x0+1.2,U0.z0+.5,U0.x1-3,U0.z0+.5,.8,.6);{const _=Math.round(9e3*E);for(let R=0;R<_;R++){const V=A(a,U0.x0+.9,U0.x1-.3),U=A(a,U0.z0+.9,U0.z1-1);if(Ca(V,U))continue;const B=new u0(A(a,.05,.1),A(a,.12,.2),A(a,.025,.045));x0(i,V,0,U,A(a,-.35,.35),a()*6.3,A(a,-.3,.3),A(a,.06,.11),B)}}for(const _ of hr.trees.slice(1)){const[R,V]=_.point;P(R,0,V,R,_.trunk+.54,V,.065,.04),L(R,_.trunk+_.crownHeight/2,V,_.crown/2,960,1,u,.076),D.push({x:R,z:V,r:.15})}for(const _ of xs.cypresses)Tt(_.at[0],_.at[1],_.height);for(const _ of As.planters){const R=_.id===xs.lamp.bed?Yt(!0):void 0,V=(_.o[0]+_.o[1])/2;f0(...Z(Re,_.s[0],V),...Z(Re,_.s[1],V),_.planting.height,.34);for(let U=_.s[0]+.2;U<_.s[1];U+=.37){const[B,K]=Z(Re,U,V),H=_.id==="elena-south-east-bed-mouth"&&U<1.8,O=A(p0,1.14,1.38);L(B,H?O-.075:O,K,H?.159:.245,126,0,u,.068,{col:()=>new u0(.85,.15,.025),frac:.12,sc:m,size:.044})}R==null||R()}{const _=Jt(23302358),R=Jt(23302367),V=new Lo(2,2,2,32,10,4).toNonIndexed(),U=V.getAttribute("position");for(let Pt=0;Pt<U.count;Pt++){const zt=U.getX(Pt),jt=U.getY(Pt),i0=U.getZ(Pt),v0=1-Q0.smoothstep(zt,-1,-.72),I0=Q0.smoothstep(jt,.38,1),d0=3.51+1.64*zt+v0*.07*i0*i0-.035*(1-v0)*I0,g0=.097+(1.28-.94*v0+.042*Math.cos(6*d0+i0)+.026*Math.sin(15*d0)-.042*i0*i0-.097)*(.5+.5*jt),N0=Q0.smoothstep(g0,.16,.39),K0=.012*Math.sin(11*d0+5*jt),$0=-1.125+.072*i0+N0*(.041-.014*I0+K0+i0*(.047-.021*I0-.021*v0)),[oe,ce]=Z(Re,d0,$0);U.setXYZ(Pt,oe,g0,ce)}V.computeVertexNormals(),v.push(V);const B=new Oo,K=new J,H=new J;for(let Pt=0;Pt<U.count;Pt+=3){B.setFromAttributeAndIndices(U,Pt,Pt+1,Pt+2),B.getNormal(K);const zt=K.x*Re.cx+K.z*Re.cz,jt=Math.max(zt,Math.abs(K.x*Re.ax+K.z*Re.az),K.y,0),i0=Math.floor(B.getArea()*jt*2130*Math.sqrt(E)+_());for(let v0=0;v0<i0;v0++){H.lerpVectors(B.a,B.b,_()).lerp(B.c,1-Math.sqrt(_()));const[,I0]=m0(Re,H.x,H.z),d0=Math.min(A(_,.052,.085),.87*(I0+1.222),.87*(H.y-.153));if(d0<.036)continue;const F0=B0(_,_()<.24?2:0).multiplyScalar(A(_,.86,1.53)+.32*H.y);if(x0(p,H.x,H.y,H.z,A(_,.34,2.57),_()*6.28,_()*6.28,d0,F0),H.y>1.13&&zt>.2&&R()<.012)for(let g0=0;g0<4;g0++)x0(m,H.x,H.y,H.z,R()*6,g0*2.4,R()*6,.036,new u0(.87,.081,.018))}}const O=Jt(23302196),it=xs.lamp,et=l.geo.getAttribute("position");for(const[Pt,zt,jt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let i0=0;i0<46;i0++){const[v0,I0]=Z(Re,Pt+A(O,-.036,.036),zt+A(O,-.018,.018)),d0=A(O,.54,1.18)*jt;gn.set(-A(O,.16,1.08),2.4*i0,A(O,-.3,.3),"YXZ"),js.compose(On.set(v0,.104,I0),vn.setFromEuler(gn),Fs.setScalar(d0));let F0=!0;for(let g0=0;g0<et.count;g0++){H.fromBufferAttribute(et,g0).applyMatrix4(js);const[N0,K0]=m0(Re,H.x,H.z),$0=.094*d0*Math.abs(et.getY(g0));if(K0-$0<-1.239||K0+$0>-.856||Math.hypot(N0-it.s,K0-it.o)<.096+$0||H.y-$0<.168&&(N0-$0<.982||K0-$0<-1.218||K0+$0>-1.032)){F0=!1;break}}F0&&l.add(js,B0(O,2).multiplyScalar(A(O,.71,1.85)))}const gt=Jt(2265067);for(let Pt=0;Pt<24;Pt++){const[zt,jt]=Z(Re,1.143+A(gt,-.012,.012),-1.541+A(gt,-.012,.012)),i0=A(gt,.19,1.03);x0(l,zt,-.001,jt,-i0,.55+A(gt,-.23,.305),A(gt,-.09,.09),A(gt,.073,.114)+.033*i0,B0(gt,2).multiplyScalar(A(gt,.82,1.68)))}const Dt=(Pt,zt,jt)=>{const[i0,v0]=Z(Re,Pt,zt);return new J(i0,jt,v0)},St=Jt(22872330),dt=new J,st=(Pt,zt,jt,i0)=>P(Pt.x,Pt.y,Pt.z,zt.x,zt.y,zt.z,jt,i0),ht=[1.848,-1.073,1.288];let xt=Dt(1.88,-1.146,.096);for(const[Pt,zt,jt,i0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...ht,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const v0=Dt(Pt,zt,jt);st(xt,v0,.015,.011),xt=v0;for(let I0=0;I0<4;I0++){const d0=Pt-i0*(1-.45*I0),F0=I0===0?-.963:A(St,-1.09,-.976),g0=Dt(d0,F0,jt+A(St,-.075,.156));st(v0,g0,.007,.003);for(let N0=0;N0<Math.round(48*E);N0++)dt.lerpVectors(v0,g0,St()),x0(u,dt.x,dt.y,dt.z,St()*3,2.4*N0,St()*6,A(St,.038,.081),B0(St).multiplyScalar(A(St,.92,1.64)));if(I0===0&&(jt<.4||jt>1.2))for(let N0=0;N0<9;N0++)dt.lerpVectors(v0,g0,A(St,.7,1)),x0(m,dt.x,dt.y,dt.z,2.4*N0,St()*6,St()*6,A(St,.023,.043),new u0(.92,A(St,.035,.14),.012))}}const ft=Jt(22872358),lt=(Pt,zt,jt,i0=1)=>{const v0=new J,I0=new J,d0=new J,F0=new J,g0=new J,N0=new Ue;let K0=ft()*Math.PI;for(const[$0,oe,ce]of zt){const he=Dt($0,oe,ce);st(Pt,he,jt,.76*jt),jt*=.76,v0.subVectors(he,Pt).normalize();const ie=.011/(E*Pt.distanceTo(he));for(let me=ie*ft();me<1;me+=ie*A(ft,.49,1.69)){dt.lerpVectors(Pt,he,me),K0+=A(ft,.88,2.18),I0.set(0,1,0),Math.abs(v0.y)>.93&&I0.set(1,0,0),I0.cross(v0).normalize().applyAxisAngle(v0,K0);const Ke=i0*A(ft,.039,.067)*(.83+Math.min(.25,55*jt));for(const mo of[-1,1]){d0.copy(I0).multiplyScalar(mo).applyAxisAngle(v0,A(ft,-.35,.35)),d0.addScaledVector(v0,A(ft,.16,.85)),d0.y+=A(ft,-.24,.42),d0.normalize(),F0.crossVectors(d0,v0).normalize().applyAxisAngle(d0,A(ft,-.89,.89)),N0.makeBasis(F0,d0,g0.crossVectors(F0,d0)),N0.scale(g0.setScalar(Ke*A(ft,.72,1.07))).setPosition(dt);const Yo=B0(ft,ft()<.3?2:0).multiplyScalar(A(ft,.79,1.53));u.add(N0,Yo)}}Pt=he}return Pt},yt=lt(Dt(...ht),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),At=lt(yt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Kt=lt(yt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);lt(At,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),lt(At,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Gt=lt(Dt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Vt=lt(Gt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);lt(Gt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),lt(Gt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),lt(Vt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),lt(Vt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),lt(Vt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),lt(Kt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),lt(Kt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const _ of j1){const[R,V,U,B]=_;for(let K=0;K<3800*E;K++){const H=a(),O=a(),it=ht=>(1-O)*(R[ht]+(V[ht]-R[ht])*H)+O*(B[ht]+(U[ht]-B[ht])*H),et=it(0),gt=it(1),Dt=A(a,-.38,.38),St=a()*6.28,dt=A(a,.035,.076),st=B0(a,2);Math.hypot(et+154.68,gt-61.42)<.445||x0(i,et,.098,gt,Dt,St,0,dt,st)}}{const _=Jt(23422539);for(let R=0;R<3;R++){const V=R*2.4;for(let U=0;U<5;U++){const B=V+A(_,-.35,.39),K=.094+.016*U+A(_,-.007,.007),H=new Do(1,0);H.scale(A(_,.013,.027),A(_,.007,.014),A(_,.021,.043)),H.rotateY(B+A(_,-.82,.82)),H.translate(Ft+K*Math.sin(B),.095,T0+K*Math.cos(B)),x.push(H)}}for(let R=0;R<37;R++){const V=_()*Math.PI*2,U=A(_,.137,.257),B=Ft+U*Math.sin(V),K=T0+U*Math.cos(V),H=_()<.39,O=Math.floor(A(_,3,8));for(let it=0;it<O;it++){const et=H?new u0(.29,.19,.058):B0(_,2),gt=A(_,.022,.047);gn.set(A(_,.43,1.26),V+it*2.4,A(_,-.21,.21),"YXZ"),On.set(B+A(_,-.009,.009),.097,K+A(_,-.009,.009)),Fs.set(gt*A(_,1.55,2.65),gt,gt),i.add(js.compose(On,vn.setFromEuler(gn),Fs),et.multiplyScalar(A(_,.61,1.32)))}}}for(const _ of[-1,1]){const[R,V]=Z(ye,-1.55,_*1.34);for(let K=0;K<24;K++)x0(f,R,X0+.08,V,-A(p0,.14,.83),K*2.4,0,A(p0,.65,1.42),B0(p0,0));const[U,B]=Z(ye,uo-1.65,_*.83);S.obox(U,B,1,0,.013,.013,2.82,3.46),L(U,2.78,B,.36,325,1,u,.075);for(let K=0;K<6;K++){const H=K*2.39;for(let O=0;O<11;O++)x0(u,U+Math.cos(H)*.22,2.73-O*.05,B+Math.sin(H)*.22,2.1,H+O,0,.135,B0(p0,0))}}D0(-122.57,81.95,7.1),R0(-138.07,82.45,4.3,2.2,!0),R0(-142.07,86.45,5.7,3.4,!1),R0(-139.07,98.45,5.5,2.6,!1);for(const[_,R]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])h0(_,R,2.6);f0(-138.64,90.42,-134.84,98.71,1.44,.8);for(let _=0;_<32;_++){const R=_/32,V=-138.39+R*3.68,U=90.36+R*8.22;L(V,A(p0,1.27,1.48),U,A(p0,.21,.32),90,1,u,.085,{col:()=>new u0(.71,.024,.04),frac:.085,sc:m,size:.057})}f0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let _=0;_<9;_++)L(-134.95-_*.2,1.37,98.66+_*.12,.235,80,1,u,.08,{col:()=>new u0(.71,.024,.04),frac:.09,sc:m,size:.055});f0(-135.95,83.3,-125,82.1,1.15,.65),f0(-124.9,82.1,-118.3,83.5,1.14,.69),f0(-118.2,86.22,-117.1,93.57,1.04,.85),f0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[_,R]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])h0(_,R,2.38);R0(-112.4,84.9,5.7,3.3,!1),D0(-111.8,89.3,8.7),Tt(-115.2,86.8,5.4);const a0=Jt(23612202);for(const _ of[-1,1]){const R=(H,O,it)=>{const[et,gt]=Z(s0,Be.a0+H,_*O);return[et,o0+it,gt]},V=R(.58,1.18,0),U=R(.26,1.09,1.19),B=R(.205,.99,2.28);P(...V,...U,.031,.019),P(...U,...B,.019,.013);const K=_>0?6:3;for(let H=0;H<K;H++){const O=.24+.77*H/(K-1),it=_>0&&(H===2||H===4||H===5),et=R(.095,O+.08,2.47+a0()*.055),gt=R(-.21,O,it?2.74+a0()*.26:2.45+a0()*.12);P(...B,...et,.01,.007),P(...et,...gt,.007,.004);const Dt=R(-.25,O-.08,gt[1]-o0-.16);P(...gt,...Dt,.004,.002);for(const[St,dt]of[[et,gt],[gt,Dt]])for(let st=0;st<29*E;st++){const ht=a0(),xt=St[0]+ht*(dt[0]-St[0]),ft=St[1]+ht*(dt[1]-St[1]),lt=St[2]+ht*(dt[2]-St[2]);x0(u,xt,ft,lt,a0()*3,st*2.4,a0()*6,A(a0,.064,.125),B0(a0,1).multiplyScalar(A(a0,.78,1.68))),it&&st%4===0&&x0(d,xt,ft,lt,a0()*6,a0()*6,a0()*6,.078,ts(a0))}}}const A0=Jt(2361),z0=(_,R,V=.065)=>{const[U,B]=Z(s0,Be.a1-V,_);return[U,o0+R,B]},E0=z0(-.74,.65),w0=z0(-.49,1.06);P(...z0(-1.09,0,.2),...E0,.026,.018),P(...E0,...w0,.018,.012);for(const _ of[-.96,-.69,-.38,-.16,.31,.72,.94]){const R=z0(_*.78-.13,A(A0,1.43,1.89)),V=z0(_,A(A0,1.94,2.24),.1);P(...w0,...R,.008,.005),P(...R,...V,.005,.002);for(let U=0;U<42*E;U++){const B=A0(),K=R[0]+B*(V[0]-R[0]),H=R[1]+B*(V[1]-R[1]),O=R[2]+B*(V[2]-R[2]);x0(u,K,H,O,A0()*3,U*2.4,A0()*6,A(A0,.055,.098),B0(A0,1))}}const H0=(_,R,V,U,B,K,H)=>{const O=R<0||_<0,it=O?.138:.385,et=Jt(H),gt=new Do(1,3),Dt=gt.getAttribute("position"),St=xt=>Math.sign(xt)*Math.pow(Math.abs(xt),O?.47:.86),dt=it+B*.42;for(let xt=0;xt<Dt.count;xt++){const ft=Dt.getX(xt),lt=Dt.getY(xt),yt=Dt.getZ(xt),At=Math.sin(8*ft+4*lt+12*yt+H),Kt=R+U*St(yt),[Gt,Vt]=Z(W0,-_+V*St(ft)+.0101*Kt,Kt);Dt.setXYZ(xt,Gt,dt+B*St(lt)*(.58+.045*At),Vt)}gt.computeVertexNormals(),v.push(gt);const st=new J,ht=new J;for(let xt=0;xt<K*E;xt++){const ft=3*Math.floor(et()*Dt.count/3);if(st.fromBufferAttribute(Dt,ft).lerp(ht.fromBufferAttribute(Dt,ft+1),et()),st.lerp(ht.fromBufferAttribute(Dt,ft+2),1-Math.sqrt(et())),st.y<(O?.198:it+.004))continue;const lt=Q0.smoothstep(st.y,dt,it+B),yt=B0(et,1).multiplyScalar(A(et,.65,1.28)+.46*lt);O||yt.multiplyScalar(.68),yt.r*=1.18+.3*lt,x0(p,st.x,st.y,st.z,A(et,.25,1.82),xt*2.4,et()*6.28,A(et,.036,O?.063:.074),yt)}};H0(1.128,-1.347,.162,.382,.235,2950,28001),H0(1.38,-1.128,.205,.161,.224,1820,28002),H0(1.17,1.27,.16,.22,.13,400,29671),H0(1.46,1.55,.21,.18,.16,460,29672),H0(1.23,1.91,.19,.22,.19,510,29673);for(const[_,[R,V,U,B]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())H0(-1.15,R,U,V,B,610,21970+_);const xe=Jt(2197),Ae=Jt(2799),Se=[],S0=(_,R,V)=>{const[U,B]=Z(W0,_+.0101*R,R);return new J(U,V,B)},Z0=(_,R,V)=>{P(_.x,_.y,_.z,R.x,R.y,R.z,V?.005:.009,.002,V?z:Se);const U=new J,B=Math.round((V?16:24)*E);for(let K=0;K<B;K++){U.lerpVectors(_,R,.09+.91*(K+1)/B);const H=V?A(Ae,.22,1.44):A(Ae,1.32,2.68),O=V?A(Ae,.031,.068):A(Ae,.075,.148),it=B0(Ae,1).multiplyScalar(A(Ae,.54,1.26));V?it.multiply(new u0(1.74,1.11,1.44)):it.multiply(new u0(1.48,1.23,1.06)),x0(V?p:u,U.x,U.y,U.z,H,2.4*K,Ae()*6.28,O,it)}};for(let _=0;_<28;_++){const R=-1.53+_*.112,V=S0(1.15,R,.115),U=S0(A(xe,1.1,1.19),R,A(xe,.19,.28));P(V.x,V.y,V.z,U.x,U.y,U.z,.014,.009);for(let B=0;B<6;B++){const K=S0(A(xe,1.01,1.3),R+A(xe,-.096,.096),A(xe,.34,.43)+.027*Math.cos(_*.45));Z0(U,K,!0)}}const le=_=>nt(_.map(([R,V,U,B])=>{const K=S0(R,V,U),[H,O]=m0(s0,K.x,K.z);return[H,O,U,B]}),Se),Ee=[le([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),le([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];le([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),le([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),le([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),le([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ce=Jt(21972799);for(const[_,R]of Ee.entries()){const V=_===0?11:31;for(let U=0;U<V;U++){const B=R.getPointAt((_===0?.59:.38)+(_===0?.41:.62)*U/(V-1)),[K,H]=m0(W0,B.x,B.z),O=S0(A(xe,1.38,1.66),H+A(xe,-.13,.13),B.y+A(xe,-.33,.26));Z0(B,O,!1);const it=B.clone().lerp(O,.64);Z0(it,S0(K-.0101*H-.12,H+A(xe,-.16,.16),O.y+.14),!1);const et=2+Math.floor(4*Ce());for(let gt=0;gt<et;gt++){const Dt=B.clone().lerp(O,A(Ce,.22,.98)),St=S0(A(Ce,1.26,1.62),H+A(Ce,-.12,.12),Dt.y+A(Ce,-.23,.09));Z0(Dt,St,!1)}}}{const _=E1.walls.find(dt=>dt.id===xs.sign.wall),[R,V]=_.points,U=te(R,[V[0]-R[0],V[1]-R[1]]),B=(dt,st,ht)=>{const[xt,ft]=Z(U,dt,-_.thickness/2-ht);return new J(xt,st,ft)},K=Jt(23422286),H=Jt(22862342),O=(dt,st,ht,xt,ft)=>{P(dt.x,dt.y,dt.z,st.x,st.y,st.z,ht,xt);const lt=new J;for(let yt=0;yt<Math.round(ft*E);yt++){lt.lerpVectors(dt,st,K());const At=B0(K,1).multiplyScalar(A(K,.85,1.72));x0(u,lt.x,lt.y,lt.z,A(K,.44,2.62),yt*2.4,A(K,-.8,.8),A(K,.041,.083),At)}},it=B(1.76,.064,.29),et=B(1.65,.52,.139),gt=B(1.71,.93,.115),Dt=B(1.44,1.34,.136);O(it,et,.026,.019,8),O(et,gt,.019,.014,16),O(gt,Dt,.014,.009,25);const St=[[Dt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Dt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[gt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[et,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[dt,st]of St){let ht=dt;for(const[xt,[ft,lt]]of st.entries()){const yt=B(ft,lt,A(K,.11,.195));O(ht,yt,.009-.0014*xt,.006-.001*xt,xt===0?19:10);const At=B(ft+.04,lt+A(K,-.07,.054),A(K,.2,.26));O(yt,At,.003,.001,12);const Kt=lt>1?5:3;for(let Gt=0;Gt<Kt;Gt++){const Vt=ht.clone().lerp(yt,(Gt+.5)/Kt),[Pt]=m0(U,Vt.x,Vt.z),zt=B(Pt+A(H,-.035,.075),Math.min(1.51,Vt.y+A(H,-.108,.072)),A(H,.206,.312));O(Vt,zt,.003,.001,29)}ht=yt}}for(let dt=0;dt<52;dt++){const st=B(A(K,1.42,1.95),.07,A(K,.255,.36)),ht=B(A(K,1.16,2.17),A(K,.24,.56),A(K,.15,.56));O(st,ht,.007,.002,23)}}{const _=Jt(228719),R=Jt(228759),V=new Do(1,2),U=V.getAttribute("position"),B=dt=>Math.sign(dt)*Math.pow(Math.abs(dt),.65);for(let dt=0;dt<U.count;dt++){const st=B(U.getX(dt)),ht=B(U.getY(dt)),xt=B(U.getZ(dt)),[ft,lt]=Z(Ot,-1.014+.29*st,-.952+.052*xt),yt=.348-.045*st+.014*Math.sin(7*st+3*xt);U.setXYZ(dt,ft,.052+(.5+.5*ht)*(yt-.052),lt)}V.computeVertexNormals(),v.push(V);for(const[dt,st]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let ht=0;ht<9;ht++){const[xt,ft]=Z(Ot,dt+A(_,-.021,.021),A(_,-.974,-.935)),lt=ht%3-1,[yt,At]=Z(Ot,dt+A(_,-.038,.043),-.948+lt*.047+A(_,-.013,.013)),Kt=st+A(_,-.032,.023)-.022*Math.abs(lt);P(xt,0,ft,yt,Kt,At,.003,.001);for(let Gt=0;Gt<3;Gt++)x0(u,yt,Kt,At,A(_,.46,1.37),ht*1.84+Gt*2.14,A(_,-.49,.49),A(_,.029,.048),B0(_,2))}const K=new Oo,H=new J,O=new J,it=new J,et=new J,gt=new J,Dt=new Ue,St=Jt(228764);for(let dt=0;dt<U.count;dt+=3){K.setFromAttributeAndIndices(U,dt,dt+1,dt+2).getNormal(O);const st=-O.x*Ot.cx-O.z*Ot.cz,ht=O.x*Ot.ax+O.z*Ot.az,xt=Math.max(.09,st,-ht,.87*O.y),ft=Math.floor(5400*Math.sqrt(E)*K.getArea()*xt+R());for(let lt=0;lt<ft;lt++){H.lerpVectors(K.a,K.b,R()).lerp(K.c,1-Math.sqrt(R()));const yt=H.y<.177;if(yt&&(H.y<.074||st<.15))continue;const At=yt?St:R;it.set(0,1,0),Math.abs(O.y)>.95&&it.set(1,0,0),it.cross(O).normalize().applyAxisAngle(O,At()*6.28).addScaledVector(O,A(At,.29,.96)).normalize(),et.crossVectors(it,O).normalize().applyAxisAngle(it,A(At,-.64,.64)),Dt.makeBasis(et,it,gt.crossVectors(et,it));const[Kt,Gt]=m0(Ot,H.x,H.z),Vt=Math.min(A(At,.037,.059),.88*(Kt+1.356),.88*(-.818-Gt)),Pt=B0(At,2).multiplyScalar(A(At,.65,1.31)+.48*Q0.smoothstep(H.y,.21,.39));Pt.r*=1.23,Pt.b*=.63,u.add(Dt.scale(gt.setScalar(Vt)).setPosition(H),Pt)}}}{const _=Jt(23582367),R=Jt(21962245),V=(st,ht,xt)=>{const[ft,lt]=Z(Ot,st,ht);return new J(ft,xt,lt)},U=st=>{nt(st.map(([lt,yt,At,Kt])=>{const[Gt,Vt]=m0(s0,...Z(Ot,lt,yt));return[Gt,Vt,At,Kt]}),Se);const[ht,xt,ft]=st[st.length-1];return V(ht,xt,ft)},B=(st,ht,xt,ft)=>P(st.x,st.y,st.z,ht.x,ht.y,ht.z,xt,ft,Se);U([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const K=U([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),H=U([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),O=U([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),it=[[K,-.862,.51,2.72],[K,-.96,.73,2.98],[K,-1.18,.64,3.18],[K,-1.29,.91,2.92],[K,-1.33,.37,3.14],[O,-1.13,1.09,3.22],[O,-1.39,.82,3.435],[O,-1.63,.51,3.43],[O,-1.71,1.1,3.16],[O,-1.89,.81,3.448],[H,-1.66,.56,2.81],[H,-1.93,.42,3.15],[H,-2.18,.59,3.01],[H,-2.12,.88,3.31],[H,-2.02,1.09,2.94],[H,-1.99,.56,2.76],[K,-1.21,.65,2.635],[O,-1.66,.69,3.2],[H,-1.99,.59,3.3]],et=new J;for(const[st,ht,xt,ft]of it){const lt=V(ht,xt,ft);B(st,lt,A(_,.009,.015),.006);for(let yt=0;yt<12;yt++){const At=yt*2.4+A(_,-.44,.44),Kt=A(_,.072,.213),Gt=st.clone().lerp(lt,A(_,.26,.98)),Vt=ft+A(_,-.12,.186),Pt=Math.max(Math.min(Vt,Gt.y)<2.98?.444:.22,xt+Kt*Math.cos(At)),zt=V(ht+Kt*Math.sin(At),Pt,Vt);B(Gt,zt,.004,.002);const jt=Q0.smoothstep(Vt,2.68,3.49),i0=Math.round(42*E);for(let v0=0;v0<i0;v0++){const I0=Math.sqrt((v0+R())/i0);et.lerpVectors(Gt,zt,I0);const d0=jt*I0,F0=B0(R,R()<.39+.61*d0?2:1).multiplyScalar(A(R,.73,1.48)+d0*1.17);F0.r*=1.05+.51*d0,x0(u,et.x,et.y,et.z,A(R,.38,2.65)-.29*d0,At+2.4*v0,R()*6.28,A(R,.05,.091),F0)}}}const gt=V(-1.64,.36,3.124),Dt=V(-1.48,-.05,3.018),St=V(-1.454,-.247,2.862);B(O,gt,.014,.011),B(gt,Dt,.011,.009),B(Dt,St,.009,.008);const dt=Jt(21962248);for(const[st,ht,xt,ft]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const lt=V(st,ht,xt);B(St,lt,.007,.004);for(let yt=0;yt<7;yt++){const At=2.4*yt,Kt=St.clone().lerp(lt,A(dt,.31,.98)),Gt=V(st+ft*Math.cos(At),ht+.038*Math.sin(At),xt+A(dt,-.107,.073));B(Kt,Gt,.003,.0015);const Vt=Math.round(34*E);for(let Pt=0;Pt<Vt;Pt++){et.lerpVectors(Kt,Gt,Math.sqrt((Pt+dt())/Vt));const zt=B0(dt,dt()<.39?2:1).multiplyScalar(A(dt,.73,1.48));x0(u,et.x,et.y,et.z,A(dt,.87,2.73),At+Pt*2.4,dt()*6.28,A(dt,.043,.079),zt)}}}}{const _=Jt(21962287),R=Jt(22872197),V=(St,dt,st)=>{const[ht,xt]=Z(Ot,St,-st);return new J(ht,dt,xt)},U=(St,dt,st,ht)=>P(St.x,St.y,St.z,dt.x,dt.y,dt.z,st,ht),B=V(1.13,.31,.34),K=V(1.19,1.39,.27),H=V(1.04,1.67,.236),O=V(.82,2.08,.268);U(B,K,.032,.022),U(K,H,.022,.016),U(H,O,.016,.011);const it=[[O,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[O,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[H,[[.81,1.92],[.69,1.86],[.65,1.61]]],[K,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[O,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[O,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[H,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[St,dt]of it){let st=St;for(const[ht,[xt,ft]]of dt.entries()){const lt=V(xt,ft,A(_,.295,.359));U(st,lt,.011-.0015*ht,.009-.0014*ht);const yt=ft>2.3?10:4;for(let At=0;At<yt;At++){const Kt=st.clone().lerp(lt,(At+.5)/yt),Gt=V(xt+A(_,-.018,.098),ft+A(_,Math.abs(xt)<.46?-.01:-.075,.132),A(_,.326,.459));U(Kt,Gt,.004,.0018);const Vt=new J;for(let zt=0;zt<Math.round(9*E);zt++)Vt.lerpVectors(Kt,Gt,R()),x0(u,Vt.x,Vt.y,Vt.z,A(R,.42,2.41),zt*2.4,R()*6.28,A(R,.048,.103),B0(R,1));if(At%4===0)continue;const Pt=ts(R);for(let zt=0;zt<Math.round(13*E);zt++)Vt.lerpVectors(Kt,Gt,A(R,.42,1)),x0(d,Vt.x,Vt.y,Vt.z,R()*6,R()*6,R()*6,A(R,.027,.059),Pt.clone().multiplyScalar(A(R,.65,1.34)))}st=lt}}const et=Jt(228741),gt=Jt(219641),Dt=[[O,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[O,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[H,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[H,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[O,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[O,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[O,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[St,dt]of Dt){let st=St;for(const[ht,xt]of dt){const ft=V(ht,xt,A(et,.355,.452));U(st,ft,st===St?.016:.01,.007);for(let lt=0;lt<8;lt++){const yt=st.clone().lerp(ft,(lt+.5)/8),[At]=m0(Ot,yt.x,yt.z),Kt=A(et,-.132,.205),Gt=V(At+A(et,-.094,.094),Math.max(Math.abs(At)<.6?2.56:0,yt.y+Kt),A(et,.367,.592));U(yt,Gt,.004,.0015);const Vt=new J;for(let Pt=0;Pt<Math.round(24*E);Pt++)Vt.lerpVectors(yt,Gt,gt()),x0(u,Vt.x,Vt.y,Vt.z,A(gt,.32,2.7),Pt*2.4,gt()*6,A(gt,.046,.091),B0(gt).multiplyScalar(A(gt,.86,1.72)));if(et()<.17)for(let Pt=0;Pt<6;Pt++)Vt.lerpVectors(yt,Gt,A(gt,.7,1)),x0(d,Vt.x,Vt.y,Vt.z,gt()*6,gt()*6,gt()*6,A(gt,.026,.051),ts(gt))}st=ft}}}{const _=Jt(22872196),R=new Do(1,7),V=R.getAttribute("position"),U=st=>Math.sign(st)*Math.pow(Math.abs(st),.58);for(let st=0;st<V.count;st++){const ht=V.getX(st),xt=V.getY(st),ft=V.getZ(st),lt=.014*Math.sin(13*ht+9*ft+8*xt),yt=U(xt),At=.068*Math.sin(5*ht+1.7*ft)+.044*Math.cos(8*ft-3*ht),Kt=.86+.545*yt+(.5+.5*yt)*At,Gt=Q0.smoothstep(yt,-.96,-.08),Vt=Q0.smoothstep(Kt,.427,.62),Pt=Vt*Q0.smoothstep(ht,-.14,.75),zt=1.145+.125*Gt+U(ht)*(.47+.111*Gt+lt-.055*yt*yt)+Pt*(.269-.062*yt+.026*Math.cos(8*ft+4*xt)),jt=-.56-.04*Gt+U(ft)*(.291+.024*Gt+lt-.052*yt*yt)-Vt*(.042+.029*Math.max(0,-ft))-.026*Pt,[i0,v0]=Z(Ot,zt,jt);V.setXYZ(st,i0,Kt,v0)}R.computeVertexNormals(),v.push(R);const B=new J,K=new J,H=st=>{const ht=3*Math.floor(st()*V.count/3);B.fromBufferAttribute(V,ht).lerp(K.fromBufferAttribute(V,ht+1),st()),B.lerp(K.fromBufferAttribute(V,ht+2),1-Math.sqrt(st()))};for(let st=0;st<Math.round(4900*E);st++){if(H(_),B.y<.522)continue;const ht=Q0.smoothstep(B.y,.34,1.4),xt=B0(_,2).multiplyScalar(A(_,.75,1.46)+ht*.69);x0(u,B.x,B.y,B.z,A(_,.12,2.36),st*2.4,_()*6.28,A(_,.052,.082),xt)}const O=Jt(22872143);for(let st=0;st<38;st++){const ht=.783+.835*(st+O())/38,xt=.303*Q0.smoothstep(ht,1.4,1.61),[ft,lt]=Z(Ot,ht,A(O,-.909,-.849)),[yt,At]=Z(Ot,ht+xt+A(O,-.07,.117),A(O,-.995,-.944)),Kt=A(O,.524,.736),Gt=.471;P(ft,.349,lt,ft,Gt,lt,.006,.004),P(ft,Gt,lt,yt,Kt,At,.004,.002);for(let Vt=0;Vt<Math.round(37*E);Vt++){const Pt=O(),zt=B0(O,O()<.44?2:0).multiplyScalar(A(O,.82,1.51));x0(p,ft+Pt*(yt-ft),Gt+Pt*(Kt-Gt),lt+Pt*(At-lt),A(O,.31,2.24),Vt*2.4,O()*6,Math.min(.82*(Gt+Pt*(Kt-Gt)-.425),A(O,.043,.079)),zt)}}const it=Jt(25402196),et=Jt(21962286);for(let st=0;st<340;st++){H(et);const[ht,xt]=m0(Ot,B.x,B.z);if(B.y<.76||ht>.89||xt>-.51)continue;const[ft,lt]=Z(Ot,Math.max(.592,ht-A(et,.08,.175)),xt-.066),yt=B.y+A(et,-.018,.131);P(B.x,B.y,B.z,ft,yt,lt,.005,.002);for(let At=0;At<Math.round(15*E);At++){const Kt=et();x0(p,B.x+(ft-B.x)*Kt,B.y+(yt-B.y)*Kt,B.z+(lt-B.z)*Kt,A(et,.27,2.1),At*2.4,et()*6,A(et,.045,.073),B0(et,2))}if(st%2)for(let At=0;At<5;At++)x0(p,ft,yt,lt,et()*6,At*2.4,et()*6,A(et,.023,.045),B0(it,2))}const gt=Jt(21962327);for(let st=0;st<192;st++){H(gt);const[ht,xt]=m0(Ot,B.x,B.z);if(B.y<.55||xt>-.77&&B.y<1.25)continue;const[ft,lt]=Z(Ot,ht+A(gt,-.024,.024),Math.max(-1.023,xt-(xt<-.77?.044:.016))),yt=B.y+A(gt,.012,.061);P(B.x,B.y,B.z,ft,yt,lt,.004,.002);const At=3+Math.floor(gt()*4),Kt=xt<-.83&&ht>.89&&yt>.77&&yt<1.24&&(ht>1.58||st%2===0),Gt=Math.abs(ht-.85)<.035&&yt>1.3&&yt<1.4&&xt>-.86&&xt<-.68||Math.abs(ht-1.71)<.08&&yt>1.37&&xt>-.8&&xt<-.71;for(let Vt=0;Vt<At;Vt++){const Pt=A(gt,.68,1.25),zt=Kt?new u0(.49*Pt,.63*Pt,.99*Pt):B0(it,2).multiplyScalar(Pt);Gt&&zt.setRGB(.42*Pt,.56*Pt,.95*Pt),x0(Kt?m:p,ft,yt,lt,A(gt,.15,2.45),Vt*2.4+st,gt()*6.28,A(gt,.021,.044),zt)}}const Dt=Jt(22872146),St=new yi,dt=new Oo;St.direction.set(Ot.cx,0,Ot.cz);for(const[st,ht]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[xt,ft]=Z(Ot,st+A(Dt,-.036,.051),-1.12);St.origin.set(xt,ht-.052,ft);let lt=1/0;for(let Gt=0;Gt<V.count;Gt+=3)dt.setFromAttributeAndIndices(V,Gt,Gt+1,Gt+2),St.intersectTriangle(dt.a,dt.b,dt.c,!1,K)&&(lt=Math.min(lt,K.distanceTo(St.origin)));if(!Number.isFinite(lt))continue;St.at(lt,B);const[yt,At]=Z(Ot,st,A(Dt,-1.026,-1.011));P(B.x,B.y,B.z,yt,ht,At,.0038,.002);for(let Gt=0;Gt<8;Gt++){const Vt=(Gt+Dt())*.096,Pt=B0(Dt,2).multiplyScalar(A(Dt,.83,1.38));x0(p,B.x+Vt*(yt-B.x),B.y+Vt*(ht-B.y),B.z+Vt*(At-B.z),A(Dt,.33,2.18),Gt*2.4,Dt()*6,A(Dt,.029,.046),Pt)}const Kt=4+Math.floor(4*Dt());for(let Gt=0;Gt<Kt;Gt++){const Vt=2.4*Gt,Pt=.025*Math.sqrt(Gt/Kt),[zt,jt]=Z(Ot,st+Pt*Math.cos(Vt),-1.036),i0=ht+Pt*Math.sin(Vt);P(yt,ht,At,zt,i0,jt,.0016,.001);const v0=A(Dt,.89,1.38);x0(m,zt,i0,jt,A(Dt,.69,1.84),A(Dt,-.43,1.44),Vt,A(Dt,.016,.027),new u0(.46*v0,.61*v0,1.04*v0))}}}{const _=Ot,R=Jt(21962287),V=Jt(2287591),U=new Do(1,4),B=U.getAttribute("position"),K=ht=>Math.sign(ht)*Math.pow(Math.abs(ht),.66);for(let ht=0;ht<B.count;ht++){const xt=B.getX(ht),ft=B.getY(ht),lt=B.getZ(ht),yt=.018*Math.sin(7*xt+9*lt+5*ft),At=1-.24*Q0.smoothstep(ft,-.36,.91),[Kt,Gt]=Z(_,-1-.035*ft+K(xt)*(.251+yt)*At,-.43+K(lt)*(.134+yt)*At);B.setXYZ(ht,Kt,.815+K(ft)*(.462+yt)-.044*xt+.028*lt,Gt)}U.computeVertexNormals(),v.push(U);const H=U.getAttribute("normal"),O=new J,it=new J,et=new J,gt=new J,Dt=new J,St=new J,dt=new Ue,st=new Oo;for(let ht=0;ht<B.count;ht+=3){st.setFromAttributeAndIndices(B,ht,ht+1,ht+2),et.fromBufferAttribute(H,ht);const xt=-et.x*_.cx-et.z*_.cz,ft=.18+.82*Q0.smoothstep(xt,-.45,.68),lt=Math.floor(st.getArea()*ft*2950*Math.sqrt(E)+R());for(let yt=0;yt<lt;yt++){if(O.lerpVectors(st.a,st.b,R()).lerp(st.c,1-Math.sqrt(R())),O.y<.458)continue;gt.set(0,1,0),Math.abs(et.y)>.94&&gt.set(1,0,0),gt.cross(et).normalize().applyAxisAngle(et,R()*Math.PI);const At=Q0.smoothstep(O.y+A(R,-.108,.108),.68,1.32),Kt=Q0.smoothstep(.55*et.y+.36*xt+A(V,-.42,.42),-.25,.93),Gt=B0(R,2).multiplyScalar(A(R,.58,1.12)+.72*Kt+.19*At);Gt.r*=1.08+.34*Kt,Gt.b*=.61,O.y>1.17&&R()<.1&&Gt.setRGB(.37,.13,.036);for(const Vt of[-1,1]){Dt.copy(gt).multiplyScalar(Vt).applyAxisAngle(et,A(V,-.51,.51)).addScaledVector(et,A(R,.26,1.08)),Dt.y+=A(R,-.27,.31)+.54*At,Dt.normalize(),St.crossVectors(Dt,et).normalize().applyAxisAngle(Dt,A(R,-.78,.78)),dt.makeBasis(St,Dt,it.crossVectors(St,Dt));const Pt=A(R,.03,.051+.007*At)*(.93+.18*Kt)*Q0.smoothstep(O.y,.39,.49);dt.scale(it.set(Pt*A(V,.68,1.05),Pt,Pt)).setPosition(O),p.add(dt,Gt.clone().multiplyScalar(A(R,.64,1.26)))}}}}const He=[u.build("leaves"),p.build("hedge-leaves"),f.build("big-leaves"),d.build("bougainvillea"),m.build("flowers"),h.build("fan-palms"),c.build("feather-palms"),l.build("blades"),i.build("lawn-tufts"),g.build("fallen-petals"),w.build("dry-leaves"),y.build("herbs"),qt.build("elena-straps")];if(S.vertexCount){const _=new V0(S.build(),t.ironBlack);_.castShadow=!0,_.receiveShadow=!0,r.add(_)}for(const _ of He)_&&r.add(_);const ge=(_,R,V)=>{if(!_.length)return;const U=Hs(_),B=new V0(U,R);B.castShadow=!0,B.receiveShadow=!0,B.name=V,r.add(B)};return ge(z,t.bark,"trunks"),b.length&&ge(b,R1(new u0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Se.push(...ut),ge(Se,R1(new u0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ge(k,t.palmBark,"palm-trunks"),ge(T,t.foliageCore,"hedge-cores"),ge(v,t.foliageCore,"foliage-cores"),ge(x,t.soilMound,"soil-mounds"),{group:r,obstacles:D,emitters:I}}function Hs(t){const o=[],e=[],n=[],s=[];for(const a of t){const u=(a.index,a),p=o.length/3,f=u.getAttribute("position"),d=u.getAttribute("normal"),m=u.getAttribute("uv");for(let h=0;h<f.count;h++)o.push(f.getX(h),f.getY(h),f.getZ(h)),d?e.push(d.getX(h),d.getY(h),d.getZ(h)):e.push(0,1,0),m?n.push(m.getX(h),m.getY(h)):n.push(0,0);if(u.index)for(let h=0;h<u.index.count;h++)s.push(u.index.getX(h)+p);else for(let h=0;h<f.count;h++)s.push(p+h);a.dispose()}const r=new Go;return r.setAttribute("position",new we(o,3)),r.setAttribute("normal",new we(e,3)),r.setAttribute("uv",new we(n,2)),r.setIndex(o.length/3>65535?new Qr(s,1):new tc(s,1)),r.computeBoundingSphere(),r}let $e=[],cn=[];function qo(t,o,e,n,s=28){const r=new oc(t.map(([a,u])=>new Te(a,u)),s);return r.translate(o,e,n),r}function Fa(t,o,e=0){for(const n of Eo)if(Ps(n,t,o).d<=n.hw+e)return!0;for(const n of so)if(lo(n,t,o,e))return!0;return t>U0.x0-e&&t<U0.x1+e&&o>U0.z0-e&&o<U0.z1+e}function N3(){const t=[];for(const e of Eo)for(const n of cl(e,e.front))t.push([io(n)]);t.push([io(ve(s0,-2.6,ho+.01,-k0-.3,k0+.3))]);for(const{side:e,bays:n}of An)for(const s of n)t.push([io(ve(s0,s-Zs/2-.04,s+Zs/2+.04,e*(k0+.25),e*(k0+Jn+.12)))]);t.push([io(ve(s0,Me.a0,Me.a1,-Me.hw,Me.hw))]),t.push([io(ve(s0,Be.a0-.01,Be.a1+.3,-1.7-.32,Be.hw+.32))]),t.push([io(ve(De,-1,no+1.05,-de-.3,de+.3))]),t.push([io([[U0.x0,U0.z0],[U0.x1,U0.z0],[U0.x1,U0.z1],[U0.x0,U0.z1]])]);for(const e of j1)t.push([io(e)]);t.push([io(mc)]),t.push([io(ve(s1,-.4,4.55,-.6,.6))]),t.push([io(ve(ye,-1.2,uo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([io(o)]),t}function io(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function Vr(t,o,e){for(const n of t){if(!Ve(o,e,n[0]))continue;let s=!1;for(let r=1;r<n.length;r++)Ve(o,e,n[r])&&(s=!0);if(!s)return!0}return!1}function $o(t){return(o,e,n,s,r,a,u)=>{const p=(e+n)/2,f=(s+r)/2,d=t.p[0]+t.d[0]*p+t.n[0]*f,m=t.p[1]+t.d[1]*p+t.n[1]*f;o.obox(d,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(r-s),a,u)}}function B3(t,o,e,n,s,r){const a=(c,l)=>[o.p[0]+o.d[0]*c+o.n[0]*l,o.p[1]+o.d[1]*c+o.n[1]*l],u=a(e,.02),p=a(n,.02),f=a(n,r),d=a(e,r),m=s-r*.38;t.awning.quad([u[0],s,u[1]],[d[0],m,d[1]],[f[0],m,f[1]],[p[0],s,p[1]]),t.awning.quad([d[0],m,d[1]],[d[0],m-.2,d[1]],[f[0],m-.2,f[1]],[f[0],m,f[1]]);const h=$o(o);for(const c of[e+.05,n-.05])h(t.ironB,c-.01,c+.01,0,r,m-.02,m)}function V3(t,o,e,n,s){const r=$o(o),a=s/2;is(t,r,e,.85,n+.1,n+2.15),r(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const l of[e-a+.1,e,e+a-.1])r(t.timberDark,l-.05,l+.05,0,.85,n-.3,n-.12);r(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let l=e-a+.04;l<=e+a-.03;l+=.12)r(t.ironB,l-.009,l+.009,.9,.92,n,n+.95);for(const l of[-1,1]){r(t.timber,e+l*a-.035,e+l*a+.035,0,.95,n+.95,n+1);for(let i=.08;i<.9;i+=.12)r(t.ironB,e+l*a-.009,e+l*a+.009,i-.009,i+.009,n,n+.95)}const u=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],p=n+2.55,f=u(e-a-.15,0),d=u(e+a+.15,0),m=u(e+a+.15,1.15),h=u(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([h[0],p-.42,h[1]],[m[0],p-.42,m[1]],[d[0],p,d[1]],[f[0],p,f[1]],[0,0],[s+.3,0],[s+.3,c],[0,c]),t.soffit.quad([f[0],p-.05,f[1]],[d[0],p-.05,d[1]],[m[0],p-.46,m[1]],[h[0],p-.46,h[1]]),r(t.terra,e-a-.15,e+a+.15,1.08,1.15,p-.5,p-.42);for(const l of[-1,1])r(t.timberDark,e+l*(a+.05)-.05,e+l*(a+.05)+.05,0,1.05,p-.5,p-.42),r(t.timberDark,e+l*(a+.05)-.04,e+l*(a+.05)+.04,0,.08,p-1.1,p-.42)}function U3(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new B1(t);return e.colorSpace=Xa,e.anisotropy=4,b0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function za(t,o,e,n,s=t.pane){const r=n-.51,[a,u]=Z(o,e,0);for(const p of[-.077,.077])for(const f of[-.077,.077])C0(t.ironB,o,e+p-.006,e+p+.006,f-.006,f+.006,r,r+.245);if(o===s0){$e.push(qo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,u));for(const[m,h]of[[.252,.132],[.28,.084],[.345,.019]])$e.push(new Ns(h,.004,6,24).rotateX(Math.PI/2).translate(a,r+m,u));const p=ve(o,e-.074,e+.074,-.074,.074);for(let m=0;m<p.length;m++){const[h,c]=p[m],[l,i]=p[(m+1)%p.length];s.quad([h,r,c],[l,r,i],[l,r+.244,i],[h,r+.244,c])}t.ironB.horizontal(ve(o,e-.083,e+.083,-.083,.083),r+.244,!1);let f=ve(o,e-.09,e+.09,-.09,.09),d=r-.012;for(const[m,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=ve(o,e-m,e+m,-m,m);for(let l=0;l<4;++l){const i=(l+1)%4;t.ironB.quad([f[l][0],d,f[l][1]],[f[i][0],d,f[i][1]],[c[i][0],r-h,c[i][1]],[c[l][0],r-h,c[l][1]])}f=c,d=r-h}t.ironB.horizontal(f,d,!1)}else C0(t.pane,o,e-.074,e+.074,-.074,.074,r,r+.245);C0(t.ironB,o,e-.09,e+.09,-.09,.09,r-.012,r+.01),$e.push(qo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,u)),o===s0?$e.push(qo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,u)):$e.push(qo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,u))}function Ur(t,o,e,n,s,r,a,u){const p=[o.d[0]*Math.cos(a)*u+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*u+o.n[1]*Math.sin(a)],f=o.p[0]+o.d[0]*e+o.n[0]*.03,d=o.p[1]+o.d[1]*e+o.n[1]*.03,m=f+p[0]*(n/2),h=d+p[1]*(n/2),c=[p[0]*u,p[1]*u];t.timber.obox(m,h,c[0],c[1],n,.035,s,s+.06),t.timber.obox(m,h,c[0],c[1],n,.035,r-.06,r);for(const l of[-1,1])t.timber.obox(m+p[0]*l*(n/2-.025),h+p[1]*l*(n/2-.025),c[0],c[1],.05,.035,s,r);for(let l=s+.08;l<r-.08;l+=.055)t.timber.obox(m,h,c[0],c[1],n-.08,.026,l,l+.035)}function wo(t,o,e,n,s,r,a,u=t.timber){o(u,e,e+.05,a,a+.035,s,r),o(u,n-.05,n,a,a+.035,s,r),o(u,e,n,a,a+.035,s,s+.06),o(u,e,n,a,a+.035,r-.06,r);for(let f=s+.08;f<r-.08;f+=.055)o(u,e+.04,n-.04,a+.005,a+.035-.004,f,f+.035)}function F1(t,o,e,n,s,r,a,u=!1){const p=n/2+.06,f=.016,d=u?-.005:.01;for(let m=e-p+.05;m<=e+p-.04;m+=.105)o(t.ironG,m-f/2,m+f/2,a-f,a,s-.02,r+.02);for(const m of[s+.05,(s+r)/2,r-.05])o(t.ironG,e-p,e+p,a-f*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-p-.01,e-p+.01,d,a,m-.01,m+.01),o(t.ironG,e+p-.01,e+p+.01,d,a,m-.01,m+.01);if(u)for(const m of[e-p,e+p])o(t.ironG,m-.008,m+.008,a-f,a,s-.02,r+.02);else for(let m=s+.2;m<r-.1;m+=.3)o(t.ironG,e-p-.008,e-p+.008,.02,a,m-.008,m+.008),o(t.ironG,e+p-.008,e+p+.008,.02,a,m-.008,m+.008);o(t.painted,e-p-.08,e+p+.08,0,a+.07,r+.03,r+.1),o(t.painted,e-p-.04,e+p+.04,0,a+.04,r+.1,r+.15),o(t.terra,e-p-.05,e+p+.05,0,a+.05,s-.1,s-.03)}let A1=[];function Nc(t,o,e,n){t({obox:(r,a,u,p,f,d,m)=>A1.push([r,a,m,n])},o-.01,o+.01,0,.002,e,e+.01)}function is(t,o,e,n,s,r){const a=n/2;Nc(o,e,s-.11,a+.08);const u=.17;o(t.glass,e-a,e+a,-.02,.006,s,r),o(t.painted,e-a-.12,e-a,0,u,s-.02,r+.12),o(t.painted,e+a,e+a+.12,0,u,s-.02,r+.12),o(t.painted,e-a-.12,e+a+.12,0,u,r,r+.12),o(t.painted,e-a-.17,e+a+.17,0,u-.03,r+.12,r+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,r),o(t.timberDark,e-a,e+a,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,u+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,u-.02,s-.11,s-.06)}function H3(t,o,e,n,s){const r=n/2,a=2.12,u=s()<.7?t.timber:t.timberDark;o(u,e-r,e+r,-.04,0,0,a);const p=n>1.15?2:1,f=n/p;for(let d=0;d<p;d++){const m=e-r+d*f;for(let h=0;h<3;h++){const c=.18+h*.64;o(u,m+.09,m+f-.09,0,.022,c,c+.52)}o(t.ironB,m+f*(d===0?.85:.15)-.015,m+f*(d===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-r-.09,e-r,-.04,.1,0,a+.09),o(t.timberDark,e+r,e+r+.09,-.04,.1,0,a+.09),o(t.timberDark,e-r-.09,e+r+.09,-.04,.1,a,a+.09),o(t.painted,e-r-.24,e-r-.09,0,.2,0,a+.24),o(t.painted,e+r+.09,e+r+.24,0,.2,0,a+.24),o(t.painted,e-r-.24,e+r+.24,0,.2,a+.09,a+.24),o(t.terra,e-r-.05,e+r+.05,0,.34,0,.11),o(t.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),o(t.coir,e-r+.08,e+r-.08,.36,.86,0,.018),o(t.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),o(t.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),o(t.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),Nc(o,e+r+.44,1,.13),o(t.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function Bc(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Na(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Vc(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function $3(t,o,e){const n=$o(o),s=(c,l,i=0)=>[o.p[0]+c*o.d[0]+i*o.n[0],l,o.p[1]+c*o.d[1]+i*o.n[1]],r=e?3.01:3.45,a=e?5.035:4.62,u=.1,p=-.17,f=e?.84:.76,d=e?.11:.98,m=d+f+(e?.3:.18),h=(c,l,i,v=i,x=o.H)=>{t.stucco.quadUV(s(l,v),s(c,i),s(c,x),s(l,x),[o.len-l,v],[o.len-c,i],[o.len-c,x],[o.len-l,x])};h(0,o.len,-.02,-.02,r),h(0,d,r),h(d+f,m,r),h(m+f,o.len,r);for(const c of[d,m]){const l=c+f;t.stucco.quad(s(c,r,p),s(c,r),s(c,a),s(c,a,p)),t.stucco.quad(s(l,r),s(l,r,p),s(l,a,p),s(l,a)),n(t.painted,c,l,p,.018,r-.036,r),t.painted.quad(s(c,r-.036),s(c,r-.036,.018),s(l,r-.036,.018),s(l,r-.036));const i=w=>a+4*u*w*(1-w);for(let w=0;w<12;w++){const y=c+f*w/12,M=c+f*(w+1)/12,S=i(w/12),z=i((w+1)/12);h(y,M,S,z),t.stucco.quad(s(y,S,p),s(y,S),s(M,z),s(M,z,p)),t.timberDark.quad(s(M,a-.04,p),s(y,a-.04,p),s(y,S,p),s(M,z,p))}t.glass.quad(s(l,r,p),s(c,r,p),s(c,a-.04,p),s(l,a-.04,p)),n(t.timberDark,c,l,p,-.08,a-.055,a-.024),t.timberDark.quad(s(c,a-.055,p),s(c,a-.055,-.08),s(l,a-.055,-.08),s(l,a-.055,p));for(const w of[c,l-.032])n(t.timberDark,w,w+.032,p,-.08,r,a-.055);const v=e?.385:.345,x=r+.014,g=a-.059;for(const w of[!1,!0]){const y=!e&&w&&c===d?80*Math.PI/180:0,M=Math.cos(y),S=Math.sin(y),z=w?l-.033-v*M:c+.033,b=-.073+v*S,k=(q,W,F)=>s(z+q*M+F*S,W,b-q*S+F*M),[T,,D]=k(0,0,0),I=$o({p:[T,D],d:[o.d[0]*M-o.n[0]*S,o.d[1]*M-o.n[1]*S],n:[o.n[0]*M+o.d[0]*S,o.n[1]*M+o.d[1]*S]}),E=w?l-.033:c+.033;for(const q of[x+.12,g-.17])n(t.ironB,E-.011,E+.011,-.092,-.052,q,q+.05);const P=.036,C=(q,W,F,j)=>{I(t.timber,q,W,-.019,.019,F,j),t.timber.quad(k(q,F,-.019),k(q,F,.019),k(W,F,.019),k(W,F,-.019))};C(0,P,x,g),C(v-P,v,x,g);const G=(x+g)/2,L=e?21:11;for(const[q,W]of[[x,x+.05],[G-.03,G+.03],[g-.05,g]])C(P,v-P,q,W);for(const q of[x+.05,G+.03])for(let W=0;W<L;W++){const F=q+.003+W*(e?.0425:.041),j=P,N=v-P;t.timber.quad(k(N,F,.015),k(j,F,.015),k(j,F+.032,-.014),k(N,F+.032,-.014)),t.timberDark.quad(k(j,F,.015),k(N,F,.015),k(N,F+.026,-.014),k(j,F+.026,-.014)),t.timberDark.quad(k(j,F+.026,-.014),k(N,F+.026,-.014),k(N,F+.032,-.014),k(j,F+.032,-.014))}}}}function Y3(t,o){const e=$o(o),n=(g,w,y)=>[o.p[0]+g*o.d[0]+y*o.n[0],w,o.p[1]+g*o.d[1]+y*o.n[1]],s=(g,w,y,M,S,z,b)=>{e(g,w,y,M,S,z,b),g.quad(n(w,z,M),n(w,z,S),n(y,z,S),n(y,z,M))},r=2.96,a=5.16,u=o.len-.095,p=g=>o.len-.126*g,f=(g,w,y)=>{const M=P=>[n(0,P,0),n(o.len,P,0),n(p(.945),P,.945),n(0,P,.945)],[S,z,b,k]=M(w),[T,D,I,E]=M(y);g.quad(S,k,b,z),g.quad(T,D,I,E),g.quad(b,k,E,I),g.quad(k,S,T,E),g.quad(z,b,I,D)};f(t.painted,r-.17,r-.025),f(t.terra,r-.025,r),s(t.timberDark,0,u,.77,.895,a,a+.105),s(t.painted,0,u,.79,.946,a+.105,a+.21),s(t.painted,0,u,.93,.967,a+.116,a+.139);const d=[.19,1.31,2.52,u-.19];for(const g of d){s(t.timber,g-.05,g+.05,.78,.88,r,a-.068);for(const[w,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,g-y,g+y,.763,.895,a+w,a+Math.min(0,w+.025))}const m=(g,w)=>{s(t.timber,g,w,.803,.863,r+.845,r+.89),s(t.timber,g,w,.807,.859,r+.055,r+.09);const y=Math.ceil((w-g)/.115);for(let M=1;M<y;M++){const S=g+(w-g)*M/y;e(t.timberDark,S-.012,S+.012,.818,.848,r+.09,r+.845)}};let h=0;for(const g of d)m(h,g-.05),h=g+.05;m(h,u);const c=.99,l=o.H-.09,i=a+.21,v=g=>n(g*o.len/p(c),l-.085,0),x=g=>n(g,i-.085,c);t.soffit.quad(v(0),x(0),x(p(c)),v(p(c)));for(let g=0;g<17;g++){const w=p(c)/17,y=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const S=(g+M/6)*w,z=(g+(M+1)/6)*w,b=y(M),k=y(M+1),T=n(S*o.len/p(c),l+b,0),D=n(z*o.len/p(c),l+k,0),I=n(z,i+k,c),E=n(S,i+b,c);t.eaveClay.quad(T,D,I,E);const P=n(S,i+b-.032,c),C=n(z,i+k-.032,c);t.eaveClay.quad(C,P,E,I),t.painted.quad(x(z),x(S),P,C),!g&&!M&&t.painted.quad(x(S),v(S),T,E),g===16&&M===5&&t.painted.quad(v(z),x(z),I,D)}}}function O3(t,o,e){const n=$o(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),a=s/r,u=dc.some(({facade:f})=>[o.p,o.q].every(([d,m])=>f.some(([h,c])=>Math.hypot(d-h,m-c)<.001))),p=o.H>4.5;for(let f=0;f<r;f++){const d=a*(f+.5),m=e(),h=m<.62&&e()<.55;if(!u&&m<.62?(is(t,n,d,.8,1,2),h?(wo(t,n,d-.41,d-.01,1.01,1.99,.03,t.shutterG),wo(t,n,d+.01,d+.41,1.01,1.99,.03,t.shutterG)):(wo(t,n,d-.98,d-.56,1.01,1.99,0,t.shutterG),wo(t,n,d+.56,d+.98,1.01,1.99,0,t.shutterG))):!u&&m<.8&&(is(t,n,d,.5,1.45,1.95),F1(t,n,d,.5,1.45,1.95,.1)),p&&e()<.85){const c=e()<.5;Vc(o.p,o.q)||(is(t,n,d,.8,3.55,4.75),c?(wo(t,n,d-.98,d-.56,3.56,4.74,0,t.shutterG),wo(t,n,d+.56,d+.98,3.56,4.74,0,t.shutterG)):(wo(t,n,d-.41,d-.01,3.56,4.74,.03,t.timber),wo(t,n,d+.01,d+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Bc(t,n,d+.9,.3)}s>3&&e()<.6&&Na(t,n,s-.25,o.H)}function X3(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const r of[-1,1])t.painted.obox(o+r*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Z3(t,o,e,n){is(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function K3(t,o,e,n,s,r){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;s.push({x:a,y:n+.14,z:u,hanging:!1})}function J3(t,o,e,n,s,r){const{at:a,y:u}=S1.lamp,p=u-.12,f=u+.27,d=$o(o),m=(z,b,k)=>[o.p[0]+o.d[0]*(a+z)+o.n[0]*b,k,o.p[1]+o.d[1]*(a+z)+o.n[1]*b],[h,,c]=m(0,r,p);d(t.ironB,a-.05,a+.05,0,.025,p-.32,p-.035),d(t.ironB,a-.014,a+.014,.022,r+.012,p-.109,p-.085);const l=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([z,b])=>new J(...m(0,z,p+b)));$e.push(new Zn(new e1(l),24,.011,6,!1)),$e.push(qo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,p-.104,c));const i=new j0,v=(z,b)=>[m(-z,r-z,b),m(z,r-z,b),m(z,r+z,b),m(-z,r+z,b)],x=v(.079,p),g=v(.142,f),w=v(.167,f+.03),y=v(.063,f+.164);for(let z=0;z<4;z++){const b=(z+1)%4;i.quad(x[z],x[b],g[b],g[z]),t.ironB.quad(w[z],w[b],y[b],y[z]);const k=new Mi(new J(...x[z]),new J(...g[z]));$e.push(new Zn(k,1,.012,6,!1))}for(const[z,b,k]of[[.092,p-.026,p],[.17,f,f+.03],[.066,f+.164,f+.195]])d(t.ironB,a-z,a+z,r-z,r+z,b,k);$e.push(qo([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,f+.195,c));const M=new V0(i.build(),b0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const S=new V0(qo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,p,c,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(M,S),s.push({x:h,y:p+.11,z:c,hanging:!1})}function Q3(t,o,e,n){const s=$o(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),u=r/a,p=o.H>4.5;for(let f=0;f<a;f++){const d=u*(f+.5),m=e();if(m<.42?(is(t,s,d,.95,.85,1.95),e()<.6&&(wo(t,s,d-.46,d-.01,.86,1.94,.008),wo(t,s,d+.01,d+.46,.86,1.94,.008)),F1(t,s,d,.95,.85,1.95,.26),e()<.5&&Bc(t,s,d+.85,.32)):m<.62?H3(t,s,d,e()<.5?1:1.4,e):m<.78&&(is(t,s,d,.6,1.25,1.85),F1(t,s,d,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&e()<.6&&B3(t,o,d-Math.min(1,u*.42),d+Math.min(1,u*.42),2.45,1.15),p&&o.kind==="pool"&&e()<.5)V3(t,o,d,3.3,Math.min(1.9,u*.8));else if(p){const h=e();if(h<.55){is(t,s,d,.9,3.55,4.85);const c=Hr(e)*1.3+.15,l=Hr(e)*1.3+.15;Ur(t,o,d-.58,.46,3.55,4.85,Math.PI-c,1),Ur(t,o,d+.58,.46,3.55,4.85,l,1)}else h<.75?Z3(t,s,d,3.3):h<.85&&(is(t,s,d,.9,3.55,4.85),wo(t,s,d-.46,d-.01,3.56,4.84,.06),wo(t,s,d+.01,d+.46,3.56,4.84,.06))}f%3===1&&e()<.7&&K3(t,s,Math.min(r-.3,d+u*.5),2.25,n,o)}r>3&&e()<.75&&Na(t,s,.25,o.H),r>7&&e()<.5&&Na(t,s,r-.25,o.H)}function Hr(t){return t()}function t5(t,o){const e=$o(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Dn(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),r=(.55+s)*.4,a=o.H-.06,u=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],p=u(-.05,.55),f=u(o.len+.05,.55),d=u(o.len+.05,-s),m=u(-.05,-s),h=Math.hypot(.55+s,r);t.roof.quadUV([p[0],a,p[1]],[f[0],a,f[1]],[d[0],a+r,d[1]],[m[0],a+r,m[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),t.soffit.quad([f[0],a-.05,f[1]],[p[0],a-.05,p[1]],[m[0],a+r-.05,m[1]],[d[0],a+r-.05,d[1]]),t.soffit.quad([p[0],a-.05,p[1]],[f[0],a-.05,f[1]],[d[0],a+r-.05,d[1]],[m[0],a+r-.05,m[1]]);const c=$o(o);for(let l=.18;l<o.len-.1;l+=.5)c(t.timberDark,l-.04,l+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[l,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let v=.1;v<0;v+=.21){const x=new go(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(l+o.d[0]*v-o.n[0]*.028,a+.018,i+o.d[1]*v-o.n[1]*.028),cn.push(x)}}c(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+r),c(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+r-.02,a+r+.07),c(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+r+.07,a+r+.12);for(const l of[-.05,o.len+.05]){const i=u(l,.55),v=u(l,-s);t.stucco.quad([i[0],a-.05,i[1]],[v[0],a-.05,v[1]],[v[0],a+r-.03,v[1]],[i[0],a-.03,i[1]]),t.stucco.quad([i[0],a-.03,i[1]],[v[0],a+r-.03,v[1]],[v[0],a-.05,v[1]],[i[0],a-.05,i[1]])}}function Ds(t,o,e,n,s,r,a,u){const p=new gs;p.moveTo(-e,n),p.lineTo(-r,n),p.lineTo(-r,a),p.absarc(0,a,r,Math.PI,0,!0),p.lineTo(r,n),p.lineTo(e,n),p.lineTo(e,s),p.lineTo(-e,s),p.lineTo(-e,n);const f=new Rs(p,{depth:u,bevelEnabled:!1,curveSegments:28}),[d,m]=Z(t,o,0),h=new Ue().makeBasis(new J(t.az,0,-t.ax),new J(0,1,0),new J(t.ax,0,t.az));return h.setPosition(d,0,m),f.applyMatrix4(h),f}function C0(t,o,e,n,s,r,a,u){const[p,f]=Z(o,(e+n)/2,(s+r)/2);t.obox(p,f,o.ax,o.az,n-e,r-s,a,u)}function e5(t){const o=new j0,e=new po;e.name="architecture";const n=new j0,s={stucco:new j0,painted:new j0,glass:new j0,timber:new j0,timberDark:new j0,ironG:new j0,ironB:new j0,terra:new j0,eaveClay:new j0,roof:new j0,lantern:new j0,ceramic:new j0,rubber:new j0,soffit:new j0,pane:new j0,awning:new j0,shutterG:new j0,coir:new j0,hose:new j0},r=[],a=[],u=[],p=[],f=te(Ie.origin,Ie.along),d=[];$e=[],cn=[],A1=[];const m=N3();for(const $ of o2)m.push([io($)]);const h=k1.filter($=>!$.passage||$.passage==="Calle Elena covered walkway").map($=>[io($.ring),...$.holes.map(io)]);let c=[];try{c=cr.difference(cr.union(h[0],...h.slice(1)),...m)}catch($){console.warn("pilot: clipping failed",$),c=h.map(X=>X)}const l=($,X)=>{for(const nt of k1)if(Ve($,X,nt.ring)){const ut=Cs(nt.id)/4294967296;return nt.floors>=2?5.75+ut*.5:nt.floors===1?3.15+ut*.3:2.6}return 5.9};for(const $ of c){const X=$[0];if(Math.abs(Bo(X))<1.5)continue;let nt=0,ut=0;for(const kt of X)nt+=kt[0],ut+=kt[1];nt/=X.length,ut/=X.length;let Mt=l(nt,ut);if(!Ve(nt,ut,X)){const kt=X[0],It=X[1];Mt=l((kt[0]+It[0])/2+.01,(kt[1]+It[1])/2+.01)}s.stucco.seed=Cs(String(nt.toFixed(1)))%997/997;const wt=Jt(Cs(nt.toFixed(1)+"/"+ut.toFixed(1)))()<.62,Et=$.map((kt,It)=>{const Lt=kt.slice(0,-1),Nt=Bo(Lt);return(It===0?Nt>0:Nt<0)?Lt:Lt.slice().reverse()});for(const kt of Et)for(let It=0;It<kt.length;It++){const Lt=kt[It],Nt=kt[(It+1)%kt.length],r0=Nt[0]-Lt[0],Zt=Nt[1]-Lt[1],tt=Math.hypot(r0,Zt);if(tt<.05)continue;const vt=[r0/tt,Zt/tt],pt=[vt[1],-vt[0]],[Rt,e0]=m0(je,(Lt[0]+Nt[0])/2,(Lt[1]+Nt[1])/2),M0=Rt>-2&&Rt<32&&Math.abs(e0)<12?n:s.stucco,R0=Vc(Lt,Nt);R0?$3(s,{p:Lt,d:vt,n:pt,len:tt,H:Mt},R0==="loggia"):M0.quad([Nt[0],-.02,Nt[1]],[Lt[0],-.02,Lt[1]],[Lt[0],Mt,Lt[1]],[Nt[0],Mt,Nt[1]],0,-.02);const D0=(Lt[0]+Nt[0])/2+pt[0]*.5,Tt=(Lt[1]+Nt[1])/2+pt[1]*.5;if(s2(D0,Tt))continue;let Bt="back";for(const a0 of Eo)Ps(a0,D0,Tt).d<a0.front+.6&&(Bt="lane");D0>U0.x0&&D0<U0.x1&&Tt>U0.z0&&Tt<U0.z1&&(Bt="pool");{const a0=Tt>68?Ga:_a,A0=a0[0]-D0,z0=a0[1]-Tt,E0=Math.hypot(A0,z0);Bt==="back"&&E0<30&&(A0*pt[0]+z0*pt[1])/E0>.55&&tt>2.5&&(Bt="pool")}const n0=lo(so[0],D0,Tt,.6)||lo(so[1],D0,Tt,.8)||lo(so[3],D0,Tt,.8);n0&&(Bt="back");const Xt=Ri(D0,Tt)?Wo([...Object.values(s).map(a0=>a0.idx),$e,cn,a,A1]):void 0,h0={p:Lt,q:Nt,d:vt,n:pt,len:tt,H:Mt,kind:Bt};let f0=.2;{const a0=(Lt[0]+Nt[0])/2,A0=(Lt[1]+Nt[1])/2;for(;f0<8&&Ve(a0-pt[0]*f0,A0-pt[1]*f0,X);)f0+=.2}if(Bt==="back"&&!n0&&kt===Et[0]&&tt>2.4){const a0=(Lt[0]+Nt[0])/2+pt[0]*1.6,A0=(Lt[1]+Nt[1])/2+pt[1]*1.6;let E0=a0>Ln.x0-12&&a0<Ln.x1+12&&A0>Ln.z0-12&&A0<Ln.z1+12&&!Vr(c,a0,A0);for(const w0 of so)lo(w0,a0,A0,.6)&&(E0=!1);E0&&O3(s,h0,Jt(Cs("b"+Lt[0].toFixed(2)+","+Lt[1].toFixed(2))))}if(Bt==="lane"||Bt==="pool"){const a0=Jt(Cs(Lt[0].toFixed(2)+","+Lt[1].toFixed(2)));Q3(s,h0,a0,a),a0()<.35&&tt>2&&u.push({p:Lt,q:Nt,n:pt,top:Math.min(Mt,3.2)})}It<0||kt!==Et[0]||(wt||Bt==="lane"||Bt==="pool"?tt>.8&&Dn(s,h0,f0/2-.05):R0==="loggia"?Y3(s,h0):tt>.3&&t5(s,h0)),Xt==null||Xt()}if(wt&&Math.abs(Bo(X))>28&&Ve(nt,ut,X)){const kt=Jt(Cs("ch"+nt.toFixed(1))),It=nt+(kt()-.5)*1.5,Lt=ut+(kt()-.5)*1.5;Ve(It,Lt,X)&&X3(s,It,Lt,Mt-.1,1.7+kt()*.5)}try{s.painted.horizontal(Et[0],Mt,!0,void 0,Et.slice(1))}catch{}}const i=s0,v=6.15,x=ho;s.painted.horizontal(ve(i,0,x,-k0-.26,k0+.26),cs,!1),C0(s.stucco,i,0,x,-k0-.3,k0+.3,cs,v);const{risers:g,rampLength:w,rampAcross:y}=Ye.level,M=($,X,nt,ut)=>{const Mt=ve(i,$,X,nt,ut);for(let wt=0;wt<4;wt++){const[Et,kt]=Mt[wt],[It,Lt]=Mt[(wt+1)%4];s.terra.quad([Et,0,kt],[Et,o0,kt],[It,o0,Lt],[It,0,Lt])}s.terra.horizontal(Mt,0,!1)};M(g[2]+.04,x,-k0,y[0]),M(Ye.level.rampLength,x,y[0],k0),M(Me.a0,Me.a1,-Me.hw,Me.hw);const S=o0/g.length;for(let $=0;$<2;$++){const X=g[$];C0(s.painted,i,X,g[$+1],-k0,y[0],0,($+1)*S-.03),C0(s.terra,i,X+.04,g[$+1],-k0,y[0],($+1)*S-.03,($+1)*S),C0(s.painted,i,X,X+.04,-k0,y[0],($+1)*S-.03,($+1)*S+.004)}C0(s.painted,i,g[2],g[2]+.04,-k0,y[0],0,o0+.004);{const $=y[0],X=k0,nt=Z(i,0,$),ut=Z(i,0,X),Mt=Z(i,w,$),wt=Z(i,w,X);s.rubber.quad([nt[0],.005,nt[1]],[ut[0],.005,ut[1]],[wt[0],o0,wt[1]],[Mt[0],o0,Mt[1]]),s.painted.quad([nt[0],0,nt[1]],[Mt[0],0,Mt[1]],[Mt[0],o0,Mt[1]],[nt[0],.005,nt[1]])}const z=[];z.push(Ds(i,-.3,k0+.3,0,v,k0-.05,1.72,.3)),z.push(Ds(i,x-.3,k0+.3,o0-.01,v,1.15,o0+1.42,.32));for(const[$,X]of[[x-.36,x-.3],[x+.02,x+.08]])for(const nt of[-1,1]){const ut=nt<0?-k0:1.15,Mt=nt<0?-1.15:k0;C0(s.painted,i,$,X,ut,Mt,o0+1.37,o0+1.45),s.painted.horizontal(ve(i,$,X,ut,Mt),o0+1.37,!1)}for(const $ of[-1,1])C0(s.painted,i,x-.36,x+.08,$*1.15-.04,$*1.15+.04,o0+1.37,o0+1.45);for(const $ of[-1,1])C0(s.painted,i,-.36,-.28,$*(k0-.05),$*(k0+.3),1.67,1.75);const b=Me;C0(s.stucco,i,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const k=($,X,nt,ut,Mt,wt,Et)=>{const kt=Mt>0?Math.min(nt,b.a1-.205):nt;C0($,i,X,kt,b.hw-Mt,b.hw-ut,wt,Et),wt>0&&$.horizontal(ve(i,X,kt,b.hw-Mt,b.hw-ut),wt,!1)},T=.165;k(s.stucco,b.a0,b.a1+.3,-.3,-T,0,3.4);let D=b.a0;for(const[$,X,nt,ut]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Mt=$-X,wt=$+X;k(s.stucco,D,Mt,-T,0,0,3.4),k(s.terra,Mt,wt,-T,0,0,o0+.04);const Et=new gs;Et.moveTo(-X,nt),Et.quadraticCurveTo(0,nt+2*ut,X,nt),Et.lineTo(X,3.4),Et.lineTo(-X,3.4),Et.closePath();const kt=new Rs(Et,{depth:T,bevelEnabled:!1,curveSegments:16}),[It,Lt]=Z(i,$,b.hw);kt.applyMatrix4(new Ue().makeBasis(new J(i.ax,0,i.az),new J(0,1,0),new J(i.cx,0,i.cz)).setPosition(It,0,Lt)),z.push(kt);for(let Nt=0;Nt<8;Nt++){const r0=1.38+.084*Nt;k(s.ceramic,$-.04,$+.04,-T,-T+.012,r0,r0+.081)}D=wt}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,D,12.33,-T,0,0,3.4),k(s.stucco,12.71,b.a1+.3,-T,0,0,3.4),k(s.stucco,12.33,12.71,-T,0,0,.82),k(s.stucco,12.33,12.71,-T,0,2.46,3.4),k(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),F1(s,k,12.52,.38,.85,2.43,.095,!0);const I=_n.opening/2+_n.pierWidth/2,E=.075,P=I-_n.pierWidth/2,C=(P+E)/2,G=o0+2,L=G-o0-.06,q=L/2,W=b.a1;for(const $ of[-I,0,I]){const X=$===0?E:_n.pierWidth/2;C0(s.painted,i,W-.13,W+.13,$-X,$+X,o0,G),C0(s.painted,i,W-.17,W+.17,$-X-.04,$+X+.04,G-.055,G)}const F=($,X,nt,ut,Mt,wt)=>{const Et=kt=>{const It=Math.abs(kt),Lt=It<ut?It/ut:1+(It-ut)/(nt-ut);return Mt+wt*(.74-.26*Math.cos(Lt*Math.PI))};for(const kt of[!1,!0]){const It=new gs,Lt=kt?.36:.28;It.moveTo(-nt,kt?Et(-nt)-.044:Mt);for(let tt=1;tt<=24;tt++){const vt=nt*(tt/12-1);It.lineTo(vt,kt?Et(vt)-.044:Mt)}for(let tt=24;tt>=0;tt--){const vt=nt*(tt/12-1);It.lineTo(vt,Et(vt)-(kt?0:.044))}It.closePath();const Nt=new Rs(It,{depth:Lt,bevelEnabled:!1}),[r0,Zt]=Z(i,$-Lt/2,X);Nt.applyMatrix4(new Ue().makeBasis(new J(-i.cx,0,-i.cz),new J(0,1,0),new J(i.ax,0,i.az)).setPosition(r0,0,Zt)),z.push(Nt)}};F(W,0,b.hw,C,G,.16);for(const $ of[-1,1]){const X=$*C,nt=(P-E)/2,ut=X-.0425,Mt=X+.0425,wt=G+.014;C0(s.ironB,i,W-.151,W-.138,ut,Mt,wt,wt+.08),s.ironB.horizontal(ve(i,W-.151,W-.138,ut,Mt),wt,!1);const Et=(Lt,Nt,r0,Zt)=>C0(s.ironB,i,W-Nt,W+Nt,X+Lt-Nt,X+Lt+Nt,o0+r0,o0+Zt);for(const Lt of[-1,1]){Et(Lt*(nt-.02),.019,.05,L);const Nt=Lt*(nt-.02)*.63;Et(Nt,.011,.05,q-.042),Et(Nt,.011,q+.042,L);const[r0,Zt]=Z(i,W,X+Nt),tt=new Ns(.045,.01,6,16);tt.rotateY(Math.atan2(-i.cz,i.cx)).translate(r0,o0+q,Zt),$e.push(tt),Et(Lt*(nt-.02)*.31,.009,.05,L);for(const vt of[-1,1]){const pt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Rt,e0])=>{const[M0,R0]=Z(i,W,X+Lt*Rt);return new J(M0,o0+q+vt*e0,R0)});$e.push(new Zn(new e1(pt),14,.007,5,!1))}}Et(0,.01,.05,L);const kt=X+$*(nt-.02),It=X-$*(nt-.055);C0(s.ironB,i,W-.041,W+.029,It-.05,It+.05,o0+q-.15,o0+q+.025);for(const Lt of[.17,L-.405]){C0(s.ironB,i,W-.031,W+.031,kt-.049,kt+.049,o0+Lt,o0+Lt+.045);const[Nt,r0]=Z(i,W-.028,kt);$e.push(qo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Nt,o0+Lt-.02,r0,10))}for(const Lt of[.05,L-.045])C0(s.ironB,i,W-.034,W+.034,X-nt,X+nt,o0+Lt,o0+Lt+.045)}const j=Be,N=o0+2.25;for(const $ of[-1,1]){const X=(Mt,wt,Et,kt,It,Lt,Nt)=>C0(Mt,i,wt,Et,$>0?kt:-It,$>0?It:-kt,Lt,Nt);X(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,0,N),X(s.painted,j.a0,j.a1+.3,j.hw-.04,j.hw+.34,N,N+.07),X(s.painted,j.a0+.3,j.a1-.3,j.path,j.path+.1,o0,o0+.16);const nt=Z(i,$>0?j.a0+.4:j.a1-.4,$*j.hw),ut=Z(i,$>0?j.a1-.4:j.a0+.4,$*j.hw);u.push({p:nt,q:ut,n:[-i.cx*$,-i.cz*$],top:N+.05});for(let Mt=j.a0+.6;Mt<j.a1-.4;Mt+=.6){const[wt,Et]=Z(i,Mt,$*(j.path+j.hw)/2+$*.05);p.push({x:wt,z:Et,nx:i.cx*$,nz:i.cz*$,width:j.hw-j.path-.12,lane:"garden",s:Mt})}}for(const $ of[-1,1]){const X=(Mt,wt,Et,kt,It,Lt,Nt)=>C0(Mt,i,wt,Et,$>0?kt:-It,$>0?It:-kt,Lt,Nt);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,j.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,j.hw,6.14,6.22),X(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,N+.07,6.14),X(s.painted,j.a0,j.a1+.3,j.hw-.025,j.hw+.32,6.14,6.22);const nt=b.a1-($>0?.98:1.38),ut=$>0?3.63:3.82;X(s.timberDark,nt-.44,nt+.44,b.hw-.055,b.hw,ut,5.25);for(let Mt=0;Mt<2;Mt++){const wt=nt-.395+.405*Mt;X(s.shutterG,wt,wt+.385,b.hw-.071,b.hw-.055,ut+.04,5.21)}X(s.terra,nt-.5,nt+.5,b.hw-.2,b.hw,ut-.065,ut),s.painted.horizontal(ve(i,nt-.5,nt+.5,$*b.hw,$*(b.hw-.2)),ut-.065,!1);for(let Mt=-4;Mt<=4;Mt++)X(s.ironB,nt+Mt*.11-.009,nt+Mt*.11+.009,b.hw-.168,b.hw-.15,ut,ut+.88);X(s.ironB,nt-.46,nt+.46,b.hw-.18,b.hw-.14,ut+.88,ut+.915);for(const Mt of[nt-.46,nt+.44])X(s.ironB,Mt,Mt+.02,b.hw-.14,b.hw,ut+.88,ut+.915)}{const nt=(ut,Mt,wt,Et,kt,It)=>C0(ut,i,27.85-Et,27.85+Et,-.52+Mt,-.52+wt,kt,It);for(const ut of[-1,1]){const Mt=ut*.575;nt(s.painted,Math.min(.99*ut,1.54*ut),Math.max(.99*ut,1.54*ut),.14,0,2.56);for(let wt=-3;wt<=3;wt++){const Et=Mt+wt*.135;nt(s.ironB,Et-.013,Et+.013,.017,.04,2.3)}for(const wt of[.04,2.26])nt(s.ironB,Mt-.415,Mt+.415,.021,wt,wt+.04);if(ut<0)for(let wt=0;wt<6;wt++){const Et=Mt-.405+wt*.135;C0(s.timber,i,27.85+.028,27.85+.075,-.52+Et,-.52+Et+.133,0,2.3)}}nt(s.painted,-.16,.16,.14,0,2.3),nt(s.painted,-.99,.99,.14,2.3,2.56),F(27.85,-.52,1.27,.575,2.56,.16),C0(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),C0(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Y=k1.find($=>$.id==="6265201UF1366N_part2");if(Y){const[$,X]=[...Y.ring].sort((vt,pt)=>m0(i,...vt)[0]-m0(i,...pt)[0]).slice(0,2).sort((vt,pt)=>m0(i,...vt)[1]-m0(i,...pt)[1]),nt=X[0]-$[0],ut=X[1]-$[1],Mt=Math.hypot(nt,ut),wt=Mt/2,Et=te([($[0]+X[0])/2,($[1]+X[1])/2],[ut,-nt]),kt=(vt,pt,Rt,e0,M0,R0,D0)=>C0(vt,Et,pt,Rt,e0,M0,R0,D0),It=2.17,Lt=1.08,Nt=4.22,r0=5.7,Zt=6.06,tt=2.2;z.push(Ds(Et,0,wt,0,Nt,Lt,It,.32)),kt(s.stucco,.32,tt,-wt,wt,It+Lt,Zt),s.soffit.horizontal(ve(Et,.32,tt,-Lt,Lt),It+Lt,!1),kt(s.painted,0,.32,-wt,wt,r0,Zt),kt(s.painted,-.035,.32,-.083,.083,Nt,r0),kt(s.painted,-.055,0,-wt,wt,r0,r0+.07),kt(s.painted,-.052,0,-wt,wt,Nt-.1,Nt),kt(s.ironB,-.065,0,-.054,.054,3.55,3.92),kt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),kt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),kt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),kt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const vt of[-.092,.092])kt(s.ironB,-.353,-.329,vt-.012,vt+.012,3.51,3.83);for(const vt of[-1,1]){const pt=(Rt,e0,M0,R0,D0,Tt,Bt)=>kt(Rt,e0,M0,vt>0?R0:-D0,vt>0?D0:-R0,Tt,Bt);pt(s.stucco,.32,tt,Lt,wt,0,It+Lt),pt(s.painted,0,.32,wt-.16,wt,Nt,r0),pt(s.timberDark,.12,.32,.083,wt-.16,Nt,r0);for(let Rt=0;Rt<3;Rt++){const e0=(wt-.3)/3,M0=.12+Rt*e0;if(Rt===2){pt(s.timberDark,.065,.12,M0,M0+e0-.035,Nt+.06,r0-.065);for(let R0=0;R0<18;R0++){const D0=Nt+.092+.074*R0;pt(s.timber,.043,.065,M0+.023,M0+e0-.058,D0,D0+.042)}}else pt(s.glass,.1,.12,M0,M0+e0-.035,Nt+.06,r0-.065);Rt<2&&pt(s.timberDark,.085,.1,M0,M0+e0-.035,Nt+.67,Nt+.703)}}for(const vt of[-1,1]){const pt=vt<0?-wt+.16:.083,Rt=vt<0?-.083:wt-.16;kt(s.painted,-.075,.12,pt,Rt,Nt,Nt+.045),s.painted.horizontal(ve(Et,-.075,0,pt,Rt),Nt,!1)}for(let vt=0;vt<16;vt++){const[pt,Rt]=Z(Et,-.589,(vt-7.5)*Mt/16),e0=new Ns(.074,.012,5,9,Math.PI);e0.rotateY(Math.atan2(-Et.cz,Et.cx)).translate(pt,Zt-.081,Rt),cn.push(e0)}Dn(s,{p:X,d:[-Et.cx,-Et.cz],n:[-Et.ax,-Et.az],len:Mt,H:Zt},1.7)}C0(s.painted,i,j.a1-.032,j.a1+.232,-1.7,j.hw,N,N+.055),M(j.a0,j.a1+.3,-1.7,j.hw),C0(s.painted,i,j.a1,j.a1+.2,-1.7,j.hw,o0,N),u.push({p:Z(i,b.a0+.2,b.hw),q:Z(i,b.a1-.2,b.hw),n:[-i.cx,-i.cz],top:3.4}),u.push({p:Z(i,b.a1-.2,-b.hw),q:Z(i,b.a0+.2,-b.hw),n:[i.cx,i.cz],top:3.4});const Q=[],ot=[],at=new j0,Ct=new j0,qt=($,X,nt,ut)=>{const[Mt,wt]=Z(i,$,X),Et=new J(-Math.sign(X)*i.cx,0,-Math.sign(X)*i.cz),kt=new ks().setFromUnitVectors(new J(0,1,0),Et),It=qo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Q.push(It.applyQuaternion(kt).translate(Mt,o0+nt,wt)),Q.push(new z1(ut,14,10).translate(Mt+.045*Et.x,o0+nt,wt+.045*Et.z))};for(const{side:$,along:X,width:nt,height:ut,bays:Mt}of An){const wt=(Zt,tt,vt,pt,Rt,e0,M0)=>C0(Zt,i,tt,vt,$*k0-Math.max($*pt,$*Rt),$*k0-Math.min($*pt,$*Rt),o0+e0,o0+M0),Et=X-nt/2,kt=X+nt/2,It=6.55,Lt=Zs/2,Nt=Mt[0]-Lt,r0=Mt[1]+Lt;for(const[Zt,tt]of[[0,Nt],[Mt[0]+Lt,Et-.1],[kt+.1,Mt[1]-Lt],[r0,It-.44],[It+.44,x]])wt(s.painted,Zt,tt,-Jn-.06,0,-o0,2.65);wt(at,Nt,r0,-.025,.016,-.04,jo),wt(s.painted,Et-.1,kt+.1,-.3,0,ut+.08,2.65),s.painted.horizontal(ve(i,Et-.1,kt+.1,$*k0,$*(k0+.27)),o0+ut+.08,!1),wt(s.terra,Et-.1,kt+.1,-.26,-.025,0,jo);for(const Zt of Mt){const tt=Zt-Lt,vt=Zt+Lt,pt=Jn,Rt=jo;wt(s.terra,tt,vt,-pt-.04,-.025,0,Rt);const e0=new gs;e0.moveTo(-Lt,2.1),e0.quadraticCurveTo(0,2.32,Lt,2.1),e0.lineTo(Lt,2.65),e0.lineTo(-Lt,2.65),e0.closePath();const M0=new Rs(e0,{depth:pt+.05,bevelEnabled:!1,curveSegments:18}),[R0,D0]=Z(i,Zt,$*k0+Math.min($,0)*(pt+.05));M0.applyMatrix4(new Ue().makeBasis(new J(i.ax,0,i.az),new J(0,1,0),new J(i.cx,0,i.cz)).setPosition(R0,o0,D0));const Tt=new V0(M0,t.painted);Tt.castShadow=Tt.receiveShadow=!0,e.add(Tt);const Bt=$>0&&Zt===Mt[1],n0=Bt?s.timberDark:s.timber,Qt=(Xt,h0,f0,a0,A0,z0,E0)=>wt(Xt,Zt+h0,Zt+f0,a0-pt,A0-pt,Rt+z0,Rt+E0);Qt(s.timberDark,-Lt,Lt,-.07,-.015,0,2.14),Qt(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Xt of[-1,1])Qt(s.timberDark,Xt*.438-.023,Xt*.438+.023,-.016,.036,0,2.045),Qt(n0,Xt*.373-.036,Xt*.373+.036,.007,.026,.02,1.98);for(const Xt of[.02,.82,1.9])Qt(n0,-.34,.34,.007,.026,Xt,Xt+.08);for(let Xt=0;Xt<6;Xt++){const h0=-.33+Xt*.11,f0=n0.seed;for(const[a0,A0]of[[.1,.82],[.9,1.9]])Bt&&(n0.seed=-(A0-a0)),Qt(n0,h0,h0+.106,.008,.017,a0,A0);n0.seed=f0}Qt(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Xt of[-.11,0,.11]){const[h0,f0]=Z(i,Zt+Xt,$*(k0+pt-.034));ot.push(new go(.011,.011,.36,10).translate(h0,o0+Rt+1.36,f0));for(const E0 of[1.19,1.53]){const[w0,H0]=Z(i,Zt+Xt,$*(k0+pt-.023));$e.push(new z1(.017,10,6).translate(w0,o0+Rt+E0,H0))}const[a0,A0]=Z(i,Zt,$*(k0+pt-.051)),z0=new ks().setFromUnitVectors(new J(0,1,0),new J(i.ax,0,i.az));ot.push(new go(.01,.01,.36,10).applyQuaternion(z0).translate(a0,o0+Rt+1.36+Xt,A0))}if(qt(Zt-.32,$*(k0+pt-.025),Rt+.86,.03),Bt)wt(s.terra,Zt-.307,Zt+.307,-.82,-.203,Rt,Rt+.004);else{wt(s.painted,Zt-.37,Zt+.37,-.82,-.14,Rt,Rt+.004);const Xt=(h0,f0)=>{const a0=$*(k0+f0);Ct.horizontal(ve(i,h0-.035,h0+.035,a0-.035,a0+.035),o0+Rt+.006,!0,(A0,z0)=>{const[E0,w0]=m0(i,A0,z0);return[.5-$*(E0-h0)/.07,.5+$*(w0-a0)/.07]})};for(let h0=0;h0<10;h0++)Xt(Zt+(h0-4.5)*.073,.18);for(const h0 of[-1,1])for(let f0=1;f0<=8;f0++)Xt(Zt+h0*.3285,.18+f0*.073)}wt(s.coir,Zt-.29,Zt+.29,-.81,-.22,Rt+.004,Rt+.019),wt(s.painted,tt,tt+.022,-.46,-.38,1.16,1.25)}wt(s.timberDark,Et-.1,kt+.1,-.25,-.19,jo,ut+.08);for(const Zt of[Et-.1,kt])wt(s.timberDark,Zt,Zt+.1,-.19,-.135,jo,ut),wt(s.timber,Zt+.016,Zt+.084,-.135,-.128,jo,ut);wt(s.timberDark,Et-.1,kt+.1,-.19,-.135,ut,ut+.08),wt(s.timber,Et-.084,kt+.084,-.135,-.128,ut,ut+.064);for(const Zt of[Et,X]){const tt=Zt+nt/2;wt(s.timberDark,Zt+.004,tt-.004,-.19,-.16,jo+.004,ut);for(const[vt,pt]of[[.12,.79],[.9,ut-.1]]){const Rt=(M0,R0)=>{const D0=Zt+.06+M0,Tt=tt-.06-M0,Bt=vt+M0,n0=pt-M0,Qt=(h0,f0)=>{const[a0,A0]=Z(i,h0,$*(k0+R0));return[a0,o0+f0,A0]},Xt=[Qt(D0,Bt),Qt(Tt,Bt),Qt(Tt,n0),Qt(D0,n0)];return $===1?Xt.reverse():Xt};let e0=Rt(0,.16);for(const[M0,R0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const D0=Rt(M0,R0);for(let Tt=0;Tt<4;++Tt){const Bt=(Tt+1)%4;(M0===.028||M0===.037?s.timber:s.timberDark).quad(e0[Tt],e0[Bt],D0[Bt],D0[Tt])}e0=D0}s.timber.quad(e0[0],e0[1],e0[2],e0[3],Zt,vt)}}for(const Zt of[-.042,.042])for(const tt of[.24,.85,1.81]){const[vt,pt]=Z(i,X+Zt,$*(k0+.154));Q.push(qo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],vt,o0+tt-.03,pt,10))}qt(X+$*(nt/2-.042),$*(k0+.16),.85,.021),wt(s.painted,It-.44,It+.44,-.3,0,0,.97),wt(s.painted,It-.44,It+.44,-.3,0,2.08,2.65),s.painted.horizontal(ve(i,It-.44,It+.44,$*k0,$*(k0+.17)),o0+2.08,!1),wt(s.terra,It-.46,It+.46,-.25,.065,.96,1),s.terra.horizontal(ve(i,It-.46,It+.46,$*k0,$*(k0-.065)),o0+.96,!1),wt(s.timberDark,It-.44,It+.44,-.25,-.17,1,2.08),wo(s,wt,It-.44,It,1,2.08,-.16,s.timberDark),wo(s,wt,It,It+.44,1,2.08,-.16,s.timberDark),wt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Zt of[5.575,5.876])wt(s.painted,Zt,Zt+.029,0,.019,.17,.45);for(const Zt of[.17,.422])wt(s.painted,5.604,5.876,0,.019,Zt,Zt+.028);for(let Zt=0;Zt<10;Zt++){const tt=.198+.0224*Zt;wt(s.painted,5.604,5.876,.004,.014,tt,tt+.019)}}const _t=new V0(Hs(ot),t.ironGreen);_t.name="elena-door-grilles",_t.castShadow=_t.receiveShadow=!0,e.add(_t);const t0=new V0(Hs(Q),t.brass);t0.name="elena-brass-knobs",e.add(t0);const p0=Ye.signs[0],[q0,J0]=Z(i,Math.min(p0.along,w-p0.width/2-.05),k0);d.push({x:q0,z:J0,y:o0+p0.up,nx:-i.cx,nz:-i.cz,text:p0.text.join(" "),w:p0.width});const W0=Ye.hatch;C0(s.painted,i,W0.along-W0.width/2,W0.along+W0.width/2,k0-.025,k0,W0.up-W0.height/2,W0.up+W0.height/2);const $t=new j0;za(s,i,Ye.lantern.along,cs,$t);const[y0,_0]=Z(i,Ye.lantern.along,0),re=new V0(qo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],y0,cs-.386,_0,16),t.ceramicWhite);re.name="elena-unlit-globe",e.add(re);{const $=Z(i,-.3,k0+.3),X=Z(i,-.3,-k0-.3),nt=X[0]-$[0],ut=X[1]-$[1],Mt=Math.hypot(nt,ut),wt=[nt/Mt,ut/Mt];Dn(s,{p:$,d:wt,n:[wt[1],-wt[0]],len:Mt,H:v})}{const $=Xe.gateway,X=$.opening[1],nt=$.thickness/2,ut=new gs;ut.moveTo(-X-.16,0),ut.lineTo(-X,0),ut.lineTo(-X,$.archSpring),ut.absellipse(0,$.archSpring,X,$.archCrown-$.archSpring,Math.PI,0,!0,0),ut.lineTo(X,0),ut.lineTo(X+.16,0),ut.lineTo(X+.16,$.top-.13),ut.quadraticCurveTo(0,$.top+.13,-X-.16,$.top-.13);const Mt=new Rs(ut,{depth:$.thickness,bevelEnabled:!1,curveSegments:24});Mt.rotateY(Math.atan2(We.ax,We.az));const[wt,Et]=Z(We,-nt,0);Mt.translate(wt,0,Et),z.push(Mt);const kt=new gs,It=$.top-.13;kt.moveTo(-.98,It-.02),kt.quadraticCurveTo(0,It+.27,.98,It-.02),kt.lineTo(.98,It+.065),kt.quadraticCurveTo(0,It+.355,-.98,It+.065);const Lt=new Rs(kt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Nt,r0]=Z(We,-.21,0);Lt.rotateY(Math.atan2(We.ax,We.az)).translate(Nt,0,r0),z.push(Lt);for(const[Tt,Bt,n0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Qt=n0/2;C0(s.ironB,We,Tt-Qt,Tt+Qt,Bt-Qt,Bt+Qt,0,.004),C0(s.rubber,We,Tt-Qt+.011,Tt+Qt-.011,Bt-Qt+.011,Bt+Qt-.011,.004,.007),C0(s.ironB,We,Tt-.016,Tt+.016,Bt-.04,Bt+.04,.007,.009)}for(const Tt of $.points){const Bt=m0(We,Tt[0],Tt[1])[1],n0=Math.sign(Bt),Qt=(w0,H0,xe,Ae,Se,S0,Z0)=>C0(w0,We,H0,xe,Math.min(Ae*n0,Se*n0),Math.max(Ae*n0,Se*n0),S0,Z0);Qt(s.stucco,-nt,nt,X+.15,Math.abs(Bt),0,$.height),Qt(s.painted,-nt-.025,nt+.025,X+.14,Math.abs(Bt),1.99,2.06);for(let w0=0;w0<=8;w0++){const H0=-.9+.091*w0,xe=w0===0||w0===8?.018:.009;Qt(s.ironG,H0-xe,H0+xe,X-.044,X-.016,.045,1.99)}for(const w0 of[.045,.26,1.01,1.78,1.96])Qt(s.ironG,-.92,-.15,X-.05,X,w0,w0+.032);for(const w0 of[.23,1.54])Qt(s.ironB,-.22,-.1,X-.06,X+.04,w0,w0+.07);const Xt=n0>0?1.36:1.15;Qt(s.painted,.13,8.75,Xt,Xt+.18,0,n0>0?2.78:1.88),Qt(s.painted,.13,8.75,Xt-.025,Xt+.205,1.87,1.94);const h0=n0>0?2.55:1.02,f0=n0>0?1.62:1.07;Qt(s.timberDark,h0,h0+f0,Xt-.03,Xt,.62,2.02);for(let w0=0;w0<28;w0++)Qt(s.timber,h0,h0+f0,Xt-.045,Xt-.03,.63+w0*.049,.67+w0*.049);Qt(s.painted,h0-.065,h0+f0+.065,Xt-.22,Xt,.51,.6),Qt(s.terra,h0-.08,h0+f0+.08,Xt-.24,Xt,.6,.635);for(let w0=0;w0<=12;w0++){const H0=h0+f0*w0/12;Qt(s.ironG,H0-.011,H0+.011,Xt-.212,Xt-.19,.63,2.07)}for(const w0 of[.7,1.46,2.04]){Qt(s.ironG,h0,h0+f0,Xt-.22,Xt-.18,w0,w0+.028);for(const H0 of[h0,h0+f0])Qt(s.ironG,H0-.012,H0+.012,Xt-.2,Xt,w0,w0+.028)}for(const w0 of[1.3,2.2,4.7,5.6,6.5,7.4])Qt(s.painted,w0-.4,w0+.4,.79,Xt,0,.31),Qt(s.coir,w0-.36,w0+.36,.84,Xt-.05,.31,.32);const[a0,A0]=Z(We,.16,n0*1.01),[z0,E0]=Z(We,.16,n0*2.38);u.push({p:[a0,A0],q:[z0,E0],n:[-We.ax,-We.az],top:2.42,base:1.65})}const Zt=E1.walls.find(Tt=>Tt.id==="elena-north-corner-patio-wall");for(let Tt=0;Tt<2;Tt++){const Bt=Zt.points[Tt],n0=Zt.points[Tt+1],Qt=Math.hypot(n0[0]-Bt[0],n0[1]-Bt[1]),Xt=[(n0[0]-Bt[0])/Qt,(n0[1]-Bt[1])/Qt],h0=[Xt[1],-Xt[0]],f0={p:Bt,d:Xt,n:h0,H:Zt.height},a0=$o(f0);a0(s.stucco,Tt===1?.012:-.12,Qt,-Zt.thickness,0,0,Zt.height),a0(s.painted,-.14,Qt+.14,-Zt.thickness-.03,.04,Zt.height,Zt.height+.065);const A0=(z0,E0=0)=>[Bt[0]+z0*Xt[0]+E0*h0[0],Bt[1]+z0*Xt[1]+E0*h0[1]];if(Tt)J3(s,f0,e,t,a,S1.lamp.out+Zt.thickness/2);else{const{centre:z0,y:E0,tileW:w0,words:H0,gap:xe}=S1.sign,[Ae,Se]=A0(z0-.04);d.push({x:Ae,z:Se,y:E0,nx:h0[0],nz:h0[1],text:H0.join(" "),w:H0.join("").length*w0+2*xe});const S0=Zt.doors[0],Z0=Math.hypot(S0.at[0]-Bt[0],S0.at[1]-Bt[1]);for(let le=0;le<10;le++){const Ee=Z0+S0.width*(le/10-.5);a0(s.timberDark,Ee,Ee+S0.width/10-.003,0,.046,0,S0.height)}a0(s.ironB,Z0-.07,Z0-.035,.04,.1,1.07,1.14)}for(const z0 of S1.climbers.filter(E0=>E0.segment===Tt))u.push({p:A0(z0.from),q:A0(z0.to),n:h0,top:z0.base+z0.height-.17,base:z0.base,stemAt:Tt===0?.36:void 0})}const tt=Ie.doorWidth/2;C0(s.painted,f,-2.5/2,Ie.wallWidth/2,-.09,.09,0,Ie.wallHeight+Ie.rise);const vt=s.painted.seed,pt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Tt of Ie.steps){C0(s.painted,f,-Tt.width/2,Tt.width/2,Tt.front,Tt.back,0,Tt.top-.02),C0(s.painted,f,-Tt.width/2+.001,Tt.width/2-.001,Tt.front+.002,Tt.back-.001,Tt.top-.02,Tt.top-.003);for(let Bt=0;Bt<6;Bt++){const n0=Tt.width*(Bt/6-.5);C0(s.terra,f,n0,n0+Tt.width/6-.004,Tt.front,Tt.back-.004,Tt.top-.02,Tt.top)}}s.painted.seed=vt,s.terra.seed=pt;{const{height:Tt,ring:Bt}=Ie.bed,[n0,Qt]=Ie.steps,[Xt,h0]=m0(f,Bt[0][0],Bt[0][1]),[f0,a0]=m0(f,...Z(L0,0,.92)),A0=Qt.width/2,z0=n0.width/2+.14,E0=-.18/2,w0=(S0,Z0)=>Z(f,S0,Z0),H0=[w0(A0,E0),w0(A0,Qt.back),w0(A0,n0.back),w0(z0-.003,n0.back),w0(z0-.003,a0-.003),w0(f0,a0-.003),w0(f0,E0)],xe=(S0,Z0,le)=>s.painted.quad([Z0[0],le,Z0[1]],[S0[0],le,S0[1]],[S0[0],Tt,S0[1]],[Z0[0],Tt,Z0[1]]);xe(H0[1],H0[2],Qt.top-.02);for(let S0=2;S0<H0.length-1;S0++)xe(H0[S0],H0[S0+1],S0===2?n0.top-.02:-.012);const Ae=Tt-.06,Se=[w0(z0+.035,h0+.105),w0(z0+.035,n0.back+.035),w0(Xt+.014,n0.back+.035),w0(Xt+.014,E0-.11),w0(f0-.06,E0-.11),w0(f0-.06,h0+.105)];s.painted.horizontal(H0,Tt,!0,void 0,[Se]);for(let S0=0;S0<Se.length;S0++)xe(Se[S0],Se[(S0+1)%Se.length],Ae);s.coir.horizontal(Se,Ae)}{const{ring:Tt,height:Bt}=Ie.eastPlanter,[,,[n0],[,Qt],[Xt]]=Tt.map(([S0,Z0])=>m0(f,S0,Z0)),[h0,f0,a0]=Ie.steps,A0=-f0.width/2,z0=-.18/2,E0=(S0,Z0)=>Z(f,S0,Z0),w0=Xt+.12,H0=[E0(A0,z0),E0(A0,a0.front),E0(A0,f0.back-.004),E0(A0,h0.back),E0(-h0.width/2,h0.back),E0(n0,h0.back),E0(n0,Qt+.03),E0(n0-.009,Qt+.009),E0(n0-.03,Qt),E0(w0,Qt),E0(w0,-1.119),E0(Xt-.018,-1.119),E0(Xt-.018,z0),E0(-2.5/2,z0)],xe=(S0,Z0,le)=>{for(let Ee=0;Ee<le;Ee++){const[Ce,He]=S0[Ee],[ge,_]=S0[(Ee+1)%S0.length],R=Z0[Ee]??-.012;R>=Bt||s.painted.quad([Ce,R,He],[ge,R,_],[ge,Bt,_],[Ce,Bt,He])}};xe(H0,[a0.top,f0.top-.02,f0.top,h0.top-.02],H0.length-1);const Ae=[E0(Xt+.1,Qt+.12),E0(n0,Qt+.12),E0(n0,z0-.09),E0(Xt+.1,z0-.09)];s.painted.horizontal(H0,Bt,!0,void 0,[Ae]);const Se=Bt-.065;xe(Ae,Ae.map(()=>Se),Ae.length),s.coir.horizontal(Ae,Se)}{const Tt=Ie.rise,Bt=Tt+Ie.doorHeight,n0=tt-.054,Qt=n0-.077,Xt=s.timberDark,h0=Xt.seed,f0=(S0,Z0,le)=>{const[Ee,Ce]=Z(f,S0,Z0);return[Ee,le,Ce]},a0=[[Tt+.009,Tt+.124],[Tt+.67,Tt+.819],[Bt-.168,Bt-.079]];C0(Xt,f,-tt,tt,-.098,-.086,Tt,Bt);for(const[S0,Z0]of[[a0[0][1],a0[1][0]],[a0[1][1],a0[2][0]]]){const le=Z0-S0,Ee=o0+jo+.1;Xt.seed=-le;for(let Ce=0;Ce<4;Ce++){const He=Qt*(Ce*.5-1),ge=He+Qt*.5,_=(V,U)=>[Ce%2?.106-V:V,Ee+(Ce<2?U:le-U)],R=(V,U,B,K,H,O)=>Xt.quadUV(f0(V,U,S0),f0(V,U,Z0),f0(K,H,Z0),f0(K,H,S0),_(B,0),_(B,le),_(O,le),_(O,0));R(He,-.098,0,He+.005,-.108,.003),R(He+.005,-.108,.003,ge-.005,-.108,.103),R(ge-.005,-.108,.103,ge,-.098,.106)}}Xt.seed=h0;for(const S0 of[-1,1]){const Z0=(le,Ee,Ce,He)=>C0(Xt,f,S0>0?le:-Ee,S0>0?Ee:-le,Ce,-.097,Tt,He);Z0(Qt,n0,-.13,Bt-.079),Z0(n0+.009,tt,-.125,Bt-.046),Z0(n0+.017,n0+.032,-.142,Bt-.061)}C0(Xt,f,-tt,tt,-.125,-.097,Bt-.046,Bt),C0(Xt,f,-n0-.032,n0+.032,-.142,-.097,Bt-.061,Bt-.046),Xt.horizontal(ve(f,-n0-.032,n0+.032,-.142,-.098),Bt-.061,!1);for(const[S0,Z0]of a0){const le=(Ee,Ce,He,ge)=>Xt.quadUV(f0(-Qt,Ce,Ee),f0(-Qt,ge,He),f0(Qt,ge,He),f0(Qt,Ce,Ee),[Ee,0],[He,0],[He,2*Qt],[Ee,2*Qt]);le(S0,-.098,S0,-.124),le(S0,-.124,S0+.007,-.13),le(S0+.007,-.13,Z0-.007,-.13),le(Z0-.007,-.13,Z0,-.124),le(Z0,-.124,Z0,-.098)}const A0=-n0+.041,z0=Tt+.81;C0(s.ironB,f,A0-.017,A0+.017,-.141,-.128,z0-.126,z0+.058),C0(s.ironB,f,A0-.009,A0+.009,-.18,-.139,z0-.009,z0+.009),C0(s.ironB,f,A0-.012,A0+.079,-.184,-.17,z0-.009,z0+.009);const[E0,w0]=Z(f,A0+.049,-.129),H0=new J(-f.cx,0,-f.cz),xe=new ks().setFromUnitVectors(new J(0,1,0),H0),Ae=qo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);$e.push(Ae.applyQuaternion(xe).translate(E0,z0-.091,w0));for(const S0 of[-tt-Ie.frame.width,tt])C0(s.painted,f,S0,S0+Ie.frame.width,-.15,.1,0,2.36);C0(s.painted,f,-tt,tt,-.15,.1,Bt,2.36),s.painted.horizontal(ve(f,-tt,tt,-.15,-.125),Bt,!1);const Se=(S0,Z0,le,Ee,Ce)=>{const He=_=>{const R=S0*(_/8-1),V=.0275*(1+Math.cos(Math.PI*R/S0)),U=(B,K)=>{const[H,O]=Z(f,R,B);return[H,K+V,O]};return[U(Z0-.06,Ee),U(-Z0,Ee),U(-Z0,le),U(Z0-.06,le)]};let ge=He(0);s.painted.quad(ge[0],ge[1],ge[2],ge[3]);for(let _=1;_<=16;_++){const R=He(_);for(let V=Ce?0:1;V<4;V++){const U=(V+1)%4;s.painted.quad(ge[V],R[V],R[U],ge[U])}ge=R}s.painted.quad(ge[3],ge[2],ge[1],ge[0])};Se(Ie.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Se(Ie.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Rt=E1.walls.find(Tt=>Tt.id==="cervantes-north-garden-wall-west"),[e0,M0]=Rt.points,R0=te(M0,[e0[0]-M0[0],e0[1]-M0[1]]),D0=Math.hypot(e0[0]-M0[0],e0[1]-M0[1]);C0(s.painted,R0,0,D0,-.11,.11,0,Rt.height+X0),C0(s.painted,R0,0,D0,-.14,.14,Rt.height+X0,Rt.height+X0+.065);for(const Tt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:Z(R0,Tt,-.13),q:Z(R0,Tt+2.12,-.13),n:[-R0.cx,-R0.cz],top:2.75,base:1.25});for(const Tt of[-.535,-.175])C0(s.ironB,L0,-1.015,-.665,Tt-.175,Tt+.175,0,.004),C0(o,L0,-1.004,-.676,Tt-.164,Tt+.164,.004,.006);ao.forEach((Tt,Bt)=>{const n0=X0*(Bt+1)/ao.length,[Qt,Xt,h0,f0]=ve(L0,Tt,ao[Bt+1]??to,.02,.78),a0=(A0,z0,E0=0)=>s.painted.quad([A0[0],E0,A0[1]],[z0[0],E0,z0[1]],[z0[0],n0,z0[1]],[A0[0],n0,A0[1]],0,E0);a0(Xt,Qt),a0(f0,h0),a0(Qt,f0,X0*Bt/ao.length),Bt===ao.length-1&&a0(h0,Xt),C0(o,L0,Tt-.016,Tt+.095,.01,.78,n0-.043,n0+.004)})}R3(s,t,e,d,u);const Ft=De,T0=6.05;C0(s.stucco,Ft,Ao,no,-de-.3,-de,0,T0),C0(s.stucco,Ft,Ao,no,de,de+.3,0,T0),C0(s.painted,Ft,Ao,no,-de,de,Co,Co+.25),C0(s.stucco,Ft,Ao,no,-de-.3,de+.3,T0-.2,T0),s.soffit.horizontal(ve(Ft,Ao,no,-de,de),Co,!1),z.push(Ds(Ft,Ao-.3,de+.3,0,T0,de-.1,X0+1.48,.3)),z.push(Ds(Ft,no-.3,de+.3,0,T0,1.1,X0+1.73,.3));{const[$,X]=Z(Ft,3.4,0);za(s,Ft,3.4,Co),r.push({x:$,y:Co-.39,z:X}),a.push({x:$,y:Co-.39,z:X,hanging:!0});const nt=Z(Ft,Ao-.3,-de-.3),ut=Z(Ft,Ao-.3,de+.3),Mt=ut[0]-nt[0],wt=ut[1]-nt[1],Et=Math.hypot(Mt,wt),kt=[Mt/Et,wt/Et];Dn(s,{p:nt,d:kt,n:[-Ft.ax,-Ft.az],len:Et,H:T0});const It=Z(Ft,1.68,de-.01);d.push({x:It[0],y:X0+1.74,z:It[1],nx:-Ft.cx,nz:-Ft.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Lt of[-1,1]){const Nt=(r0,Zt,tt,vt,pt,Rt,e0)=>C0(r0,Ft,Zt,tt,Lt*de-Math.max(Lt*vt,Lt*pt),Lt*de-Math.min(Lt*vt,Lt*pt),X0+Rt,X0+e0);Nt(s.painted,Ao,7.1,0,.045,0,.14),Nt(s.timberDark,2.24,3.96,0,.084,0,2.3),Nt(s.painted,2.18,4.02,0,.26,0,.095),Nt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const r0 of[2.33,3.11]){Nt(s.timber,r0,r0+.76,.084,.11,.11,2.22);for(const[Zt,tt]of[[.2,.86],[.97,2.13]])Nt(s.timberDark,r0+.08,r0+.68,.11,.132,Zt,tt),Nt(s.timber,r0+.11,r0+.65,.132,.145,Zt+.035,tt-.035)}for(const r0 of[3.02,3.16])Nt(s.ironB,r0,r0+.034,.11,.19,.92,.98);Nt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let r0=0;r0<18;r0++)Nt(s.timber,5.16,5.88,.035,.056,1.04+.055*r0,1.08+.055*r0);Nt(s.terra,5.08,5.96,0,.13,.96,1)}}{const $=Eo.find(r0=>r0.id==="miguel-inner"),X=$.pts[$.pts.length-2],nt=$.pts[$.pts.length-1],ut=te(X,[nt[0]-X[0],nt[1]-X[1]]),Mt=Math.hypot(nt[0]-X[0],nt[1]-X[1]);z.push(Ds(ut,Mt-.6,2.6,0,3.6,.85,X0+2,.35));for(const r0 of[-1,1]){const Zt=(pt,Rt,e0,M0,R0,D0,Tt)=>C0(pt,ye,Rt,e0,r0>0?M0:-R0,r0>0?R0:-M0,X0+D0,X0+Tt);Zt(s.painted,-.36,uo-.94,1.27,1.55,0,3.4),Zt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const pt of[1.14,1.85]){for(const[Rt,e0]of[[.12,.84],[.95,2.15]])Zt(s.timber,pt,pt+.65,1.18,1.2,Rt,e0);Zt(s.ironB,pt+.53,pt+.58,1.13,1.19,.89,.95)}Zt(s.painted,1.03,2.63,1.03,1.265,0,.08);const tt=Z(ye,uo-1,r0*.54),vt=Z(ye,uo-1,r0*1.7);u.push({p:tt,q:vt,n:[-ye.ax,-ye.az],top:3.28,base:2.48})}s.soffit.horizontal(ve(ye,-.35,uo,-1.27,1.27),Co,!1),C0(s.painted,ye,-.35,uo,-1.4,1.4,Co,Co+.24);for(const r0 of[2.55,7.35])za(s,ye,r0,Co);for(const r0 of[-1,1]){const Zt=1.27*r0,tt=Math.min(Zt,Zt-r0*.05),vt=Math.max(Zt,Zt-r0*.05);C0(s.timberDark,ye,6.35,7.26,tt,vt,X0,X0+2.14);for(let pt=0;pt<3;pt++)C0(s.timber,ye,6.43,7.18,tt-.02,vt+.02,X0+.16+pt*.63,X0+.71+pt*.63)}z.push(Ds(ye,uo-1.18,1.55,0,4,1.05,X0+1.68,.24));const wt=Z(ut,Mt-.6,2.6),Et=Z(ut,Mt-.6,-2.6),kt=Et[0]-wt[0],It=Et[1]-wt[1],Lt=Math.hypot(kt,It),Nt=[kt/Lt,It/Lt];Dn(s,{p:wt,d:Nt,n:[Nt[1],-Nt[0]],len:Lt,H:3.6})}const O0=($,X)=>{const[nt,ut]=m0(L0,$,X);return nt>-.95&&nt<4.3&&ut<0},Yt=($,X)=>Vr(c,$,X),Ot=($,X)=>lo(so[1],$,X,.35)||lo(so[2],$,X,.35)||lo(so[3],$,X,.35)||lo(so[0],$,X,.1);for(const $ of Eo){let X=0;for(let nt=0;nt+1<$.pts.length;nt++){const ut=$.pts[nt],Mt=$.pts[nt+1],wt=Math.hypot(Mt[0]-ut[0],Mt[1]-ut[1]),Et=[(Mt[0]-ut[0])/wt,(Mt[1]-ut[1])/wt];for(const kt of[-1,1]){const It=[-Et[1]*kt,Et[0]*kt],Lt=.3;let Nt=null,r0=null;const Zt=vt=>{if(Nt===null)return;const pt=Nt,Rt=vt,e0=ut[0]+Et[0]*((pt+Rt)/2)+It[0]*($.hw+.06),M0=ut[1]+Et[1]*((pt+Rt)/2)+It[1]*($.hw+.06),R0=Sc(e0,M0);if($.id==="cervantes"&&kt>0&&(nt===2||nt===1&&pt>wt-1.3)){Nt=null;return}if($.id==="cervantes"&&nt===1&&kt<0&&Math.abs(Rt-12.6)<.01&&pt<11.28){const D0=(z0,E0,w0)=>[ut[0]+Et[0]*z0+It[0]*E0,w0,ut[1]+Et[1]*z0+It[1]*E0],Tt=[[pt,.75,.87,R0+.2],[11.28,.75,.87,R0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([z0,E0,w0,H0])=>[D0(z0,E0,0),D0(z0,w0,0),D0(z0,E0,H0),D0(z0,w0,H0)]),[Bt,n0,Qt,Xt]=Tt[0];s.painted.quad(n0,Bt,Qt,Xt);for(let z0=1;z0<Tt.length;z0++){const[E0,w0,H0,xe]=Tt[z0-1],[Ae,Se,S0,Z0]=Tt[z0];s.painted.quad(E0,Ae,S0,H0),s.painted.quad(Se,w0,xe,Z0),s.painted.quad(xe,H0,S0,Z0)}const[h0,f0,a0,A0]=Tt[Tt.length-1];s.painted.quad(h0,f0,A0,a0),Nt=null;return}if($.id==="cervantes"&&nt===2){const D0=(Bt,n0,Qt)=>[ut[0]+Et[0]*Bt+It[0]*n0,Qt,ut[1]+Et[1]*Bt+It[1]*n0],Tt=[pt,...pt<to&&Rt>to?[to]:[],Rt];for(let Bt=1;Bt<Tt.length;Bt++){const n0=Tt[Bt-1],Qt=Tt[Bt],Xt=.18+X0*Math.min(1,n0/to),h0=.18+X0*Math.min(1,Qt/to),f0=kt>0?.75:.87,a0=1.62-f0;s.painted.quad(D0(n0,f0,Xt),D0(n0,a0,Xt),D0(Qt,a0,h0),D0(Qt,f0,h0)),s.painted.quad(D0(n0,f0,0),D0(n0,f0,Xt),D0(Qt,f0,h0),D0(Qt,f0,0)),s.painted.quad(D0(Qt,a0,0),D0(Qt,a0,h0),D0(n0,a0,Xt),D0(n0,a0,0))}Nt=null;return}s.painted.obox(e0,M0,Et[0],Et[1],Rt-pt,.12,0,R0+.2),Nt=null},tt=vt=>{if(r0===null)return;const pt=r0,Rt=vt;if(Rt-pt>.5){const e0=$.front+.13,M0=ut[0]+Et[0]*((pt+Rt)/2)+It[0]*e0,R0=ut[1]+Et[1]*((pt+Rt)/2)+It[1]*e0,D0=nt===2&&kt<0&&Math.abs(pt-4.2)<.01&&Rt===wt,Tt=$.id==="cervantes"&&(D0||Pa(M0,R0))?Wo([s.stucco.idx,s.painted.idx]):void 0,Bt=1.85;s.stucco.obox(M0,R0,Et[0],Et[1],Rt-pt,.26,-.02,Bt),s.painted.obox(M0,R0,Et[0],Et[1],Rt-pt+.02,.32,Bt,Bt+.06),s.painted.obox(M0,R0,Et[0],Et[1],Rt-pt,.2,Bt+.06,Bt+.12),Tt==null||Tt();const n0=[ut[0]+Et[0]*pt+It[0]*$.front,ut[1]+Et[1]*pt+It[1]*$.front],Qt=[ut[0]+Et[0]*Rt+It[0]*$.front,ut[1]+Et[1]*Rt+It[1]*$.front];u.push({p:n0,q:Qt,n:[-It[0],-It[1]],top:Bt+.1})}r0=null};for(let vt=0;vt<wt;vt+=Lt){const pt=vt+Lt/2,Rt=ut[0]+Et[0]*pt+It[0]*($.hw+.06),e0=ut[1]+Et[1]*pt+It[1]*($.hw+.06);let M0=!Yt(Rt,e0)&&!Ot(Rt,e0);for(const H0 of Eo)H0!==$&&Ps(H0,Rt,e0).d<H0.hw+.1&&(M0=!1);for(const H0 of so)lo(H0,Rt,e0,.05)&&(M0=!1);Rt>U0.x0&&Rt<U0.x1&&e0>U0.z0&&e0<U0.z1&&(M0=!1);const R0=$.id==="pool-link"||$.id==="elena-north"&&pt<bc+8.8,D0=$.id==="cervantes"&&kt>0&&Math.abs(m0(f,Rt,e0)[0])<.72,Tt=$===Mc||$===sr&&(nt>0||pt>29.6||pt<(kt>0?18.6:10)),Bt=$.id==="cervantes"&&kt<0&&O0(Rt,e0);(D0||R0||Tt||Bt)&&(M0=!1);const n0=$.id==="cervantes"&&Pa(Rt,e0);M0&&!n0&&Nt===null&&(Nt=vt),(!M0||n0)&&Zt(vt);const Qt=ut[0]+Et[0]*pt+It[0]*($.front+.15),Xt=ut[1]+Et[1]*pt+It[1]*($.front+.15);let h0=!Yt(Qt,Xt)&&!Ot(Qt,Xt)&&!Fa(Qt,Xt,.3);for(const H0 of Eo)H0!==$&&Ps(H0,Qt,Xt).d<H0.front+.05&&(h0=!1);Math.hypot(Qt+145.08,Xt-52.69)<3.3&&(h0=!1),(Tt||Bt||R0||$.id==="elena-north"&&kt>0&&pt>33||$.id==="cervantes"&&kt>0&&X+pt>12.5)&&(h0=!1),h0&&r0===null&&(r0=vt),h0||tt(vt);const f0=($.hw+.15+$.front)/2,a0=ut[0]+Et[0]*pt+It[0]*f0,A0=ut[1]+Et[1]*pt+It[1]*f0,[z0,E0]=m0(L0,a0,A0);!(z0>-.8&&z0<4.2&&E0<-.7&&E0>-3)&&M0&&!Yt(a0,A0)&&!Fa(a0,A0,.1)&&Math.round(pt/Lt)%2===0&&p.push({x:a0,z:A0,nx:It[0],nz:It[1],width:$.front-$.hw-.2,lane:$.id,s:X+pt})}Zt(wt),tt(wt)}X+=wt}}s.painted.obox((U0.x0+U0.x1)/2,U0.z1+.1,1,0,U0.x1-U0.x0,.2,0,.5),W3(s),Hl(s),Yl(e,t);const l0=($,X,nt=!0,ut="")=>{if(!$.vertexCount)return;const Mt=new V0($.build(),X);Mt.castShadow=nt,Mt.receiveShadow=!0,Mt.name=ut,e.add(Mt)};l0(at,b0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),l0($t,b0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Io},surface:`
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
  vec2 centre = axis*(${Ye.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),l0(n,Ic(),!0,"eva-whitewash"),l0(s.stucco,t.stucco,!0,"stucco"),l0(s.painted,t.painted,!0,"painted"),l0(s.glass,t.glass,!1,"glass"),l0(s.timber,t.timber,!0,"timber"),l0(s.timberDark,t.timberDark,!0,"timberDark"),l0(s.ironG,t.ironGreen,!0,"ironG"),l0(s.ironB,t.ironBlack,!0,"ironB"),l0(s.terra,t.terracotta,!0,"terra"),l0(s.eaveClay,t.pot,!0,"eave-course"),l0(s.roof,t.roof,!0,"roof"),l0(s.soffit,t.painted,!1,"soffit"),l0(s.lantern,t.lanternPane,!1,"lantern"),l0(s.pane,t.lanternPane,!1,"lantern-panes");{const $=new z1(.032,12,8);for(const X of r){const nt=new V0($,t.bulb);nt.position.set(X.x,X.y,X.z),nt.scale.set(1,1.35,1),e.add(nt)}}if($e.length){const $=new V0(Hs($e),t.ironBlack);$.castShadow=!0,$.receiveShadow=!0,$.name="lantern-iron",e.add($)}if(cn.length){const $=new V0(Hs(cn),t.terracotta);$.castShadow=!0,$.receiveShadow=!0,$.name="tile-mouths",e.add($)}l0(o,t.junctionStone,!0,"elena-inserts"),l0(Ct,U3(),!1,"elena-lion-border"),l0(s.ceramic,t.ceramicBlue,!1,"ceramic"),l0(s.awning,t.awning,!0,"awnings"),l0(s.shutterG,t.timberGreen,!0,"shutters-green"),l0(s.coir,t.coir,!1,"doormats"),l0(s.hose,t.hose,!0,"hose"),l0(s.rubber,t.rubber,!1,"rubber");for(const[$,X]of z.entries()){const nt=new V0(X,$<2?t.painted:t.stucco);nt.castShadow=!0,nt.receiveShadow=!0,e.add(nt)}{const[$,X]=Z(s0,ho/2,0),[nt,ut]=Z(De,no/2,0),Mt=Et=>Math.min(Math.hypot(Et[0]-$,Et[1]-X),Math.hypot(Et[0]-nt,Et[1]-ut)),wt=A1.slice().sort((Et,kt)=>Mt(Et)-Mt(kt)).slice(0,24);G0.uStains.value.forEach((Et,kt)=>wt[kt]?Et.set(wt[kt][0],wt[kt][1],wt[kt][2],wt[kt][3]):Et.set(0,0,0,0))}return{group:e,masses:c,lanterns:a,climbers:u,beds:p,signs:d,bulbs:r}}function o5(){return{stucco:Tr(),stuccoWarm:Tr(new u0(1,.97,.92),"stuccoWarm"),painted:pl(),glass:xl(),timber:f1(new u0(.3,.15,.07),"timber"),timberDark:f1(new u0(.16,.085,.045),"timberDark"),timberBench:f1(new u0(.11,.07,.045),"timberBench"),ironGreen:Wa(new u0(.035,.085,.055),"ironGreen"),ironBlack:Wa(new u0(.018,.018,.02),"ironBlack"),terracotta:vl(),rubber:gl(),roof:wl(),leaves:pa("leaves",.72),bracts:pa("bracts",.6),fronds:pa("fronds",.5),bark:R1(),palmBark:R1(new u0(.24,.19,.13),"palmbark"),pot:yl(),ceramicBlue:W1(null,new u0(.55,.62,.78),"ceramicBlue"),ceramicWhite:W1(null,new u0(.8,.8,.76),"ceramicWhite"),coping:Ml(),steel:kl(),poolTile:Al(),awning:bl(),lantern:Ir(7),lanternPane:El(),bulb:Ir(55),foliageCore:Sl(),brass:zl(),lawnLime:b0({key:"elena-rim",surface:`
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
}`}),junctionStone:b0({key:"elena-aggregate",surface:Ac+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${L0.ox},${L0.oz});
  vec2 axis = vec2(${L0.ax},${L0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${ao[0]} : (course < 2.5 ? ${ao[1]} : ${ao[2]});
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
}`}),lawn:b0({key:"elena-turf",uniforms:{uPoolPlan:{value:xc()}},surface:`
${wc}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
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
}`}),cushion:Qs(new u0(.72,.68,.6),"cushion"),lounger:Qs(new u0(.75,.74,.72),"loungerframe"),lifeRing:Qs(new u0(.75,.12,.06),"lifering"),lifeRingWhite:Qs(new u0(.8,.8,.78),"liferingw"),soil:Qs(new u0(.12,.08,.05),"soil"),timberGreen:f1(new u0(.035,.11,.06),"timberGreen"),coir:Tl(),hose:Qs(new u0(.03,.22,.06),"hose"),soilMound:Il()}}function s5(t,o,e){const{water:n,id:s}=o,r=new j0,a=new j0,u=new j0;u.horizontal(n,nl);const p=n.map(([d,m],h)=>{const[c,l]=n[(h+n.length-1)%n.length],[i,v]=n[(h+1)%n.length],x=Math.hypot(v-l,i-c);return(g,w)=>[d+(v-l)*g/x,w,m-(i-c)*g/x]});let f=0;for(let d=0;d<n.length;d++){const m=(d+1)%n.length,h=p[d],c=p[m],l=f+Math.hypot(n[d][0]-n[m][0],n[d][1]-n[m][1]);a.quadUV(h(0,-.4),c(0,-.4),c(0,0),h(0,0),[f,-.4],[l,-.4],[l,0],[f,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<i.length;v++){const x=i[v-1],g=i[v];r.quadUV(h(...x),c(...x),c(...g),h(...g),[f,0],[l,0],[l,.03],[f,.03])}f=l}for(const[d,m,h]of[[a,e.poolTile,"mosaic"],[r,e.coping,"coping"],[u,Pl(o),"water"]]){const c=new V0(d.build(),m);c.name=s+"-"+h,c.receiveShadow=!0,c.castShadow=h==="coping",t.add(c)}}function n5(t,o){const e=new po;e.name="pool-gardens";const n=[];for(const h of o)s5(e,h,t);const s=[],r=(h,c=.022)=>{const l=new e1(h.map(i=>new J(...i)));s.push(new Zn(l,h.length*7,c,10,!1))},a=(h,c)=>{s.push(new go(.055,.07,.028,16).translate(h,.014,c))};function u(h,c,l){const[i,v]=l,x=c[0]-h[0],g=c[1]-h[1],w=Math.hypot(x,g);for(const y of[-1,1]){const[M,S]=y<0?h:c,z=i+x*y/2,b=v+g*y/2;a(M,S),r([[M,0,S],[M,.59,S],[(M+z)/2,.79,(S+b)/2],[z,.56,b],[z,-.96,b]]),n.push({x:M,z:S,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Lo(w,.028,.1).rotateY(-Math.atan2(g,x)).translate(i,y,v))}for(const h of o)for(const c of h.ladders??[])u(...c);for(const{steps:h}of o){if(!h)continue;const{start:[c,l],forward:[i,v]}=h;for(const x of[-.35,.35]){const g=(y,M)=>[c+y*i-x*v,M,l+y*v+x*i],w=g(-.35,0);a(w[0],w[2]),r([w,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:w[0],z:w[2],r:.08})}}for(const[h,c]of o.flatMap(l=>l.showers??[]))a(h,c),r([[h,0,c],[h,1.8,c],[h-.03,1.99,c],[h-.19,2.13,c],[h-.33,2.13,c],[h-.36,2.09,c]],.024),s.push(new go(.031,.068,.046,20).translate(h-.36,2.07,c)),s.push(new go(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,c)),n.push({x:h,z:c,r:.07});const p=[],f=[];for(const[h,c]of o.flatMap(l=>l.covers??[]))p.push(new go(.14,.14,.008,48).translate(h,.004,c)),f.push(new go(.012,.012,.003,12).translate(h+.08,.009,c));for(const[h,c]of o.flatMap(l=>l.drains??[])){const l=new j0;l.box(h-.19,0,c-.19,h+.19,.006,c+.19),p.push(l.build()),f.push(new go(.15,.15,.006,48).translate(h,.009,c));for(const i of[.054,.079,.104,.129])s.push(new Ns(i,.004,6,48).rotateX(Math.PI/2).translate(h,.013,c));for(let i=0;i<4;i++)s.push(new Lo(.27,.005,.008).rotateY(i*Math.PI/4).translate(h,.014,c));s.push(new go(.042,.042,.01,24).translate(h,.015,c))}for(const[h,c]of[[p,t.coping],[f,t.ironBlack]]){if(!h.length)continue;const l=new V0(Hs(h),c);l.receiveShadow=!0,e.add(l)}const d=[],m=[];for(const{centre:h,rings:c}of o)for(const[l,i]of c??[]){const v=Math.atan2(h[0]-l,h[1]-i);a(l,i),s.push(new go(.025,.031,1.23,12).translate(l,.615,i));const x=g=>g.translate(0,0,.104).rotateY(v).translate(l,.92,i);s.push(new Lo(.042,.04,.21).rotateY(v).translate(l+.08*Math.sin(v),1.135,i+.08*Math.cos(v))),d.push(x(new Ns(.287,.064,14,56)));for(let g=0;g<4;g++)m.push(x(new Ns(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),m.push(x(new Ns(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:l,z:i,r:.13})}for(const[h,c]of[[s,t.steel],[d,t.lifeRing],[m,t.lifeRingWhite]]){if(!h.length)continue;const l=new V0(Hs(h),c);l.castShadow=l.receiveShadow=!0,e.add(l)}return{group:e,obstacles:n}}function a5(t){const{group:o,obstacles:e}=n5(t,[Z1,K1]),n=new j0,s=new j0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;s.box(a-.235,.048,.45,a+.235,.477,.454);for(let u=0;u<10;u++)n.box(a-.228,.062+.04*u,.454,a+.228,.09+.04*u,.472);s.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,t.painted],[s,t.ironBlack]]){const u=new V0(r.build(),a);u.position.set(-171.28,0,19.6),u.rotation.y=40.1*Math.PI/180,u.castShadow=u.receiveShadow=!0,o.add(u)}return e.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:e}}function r5(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const u=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let f=1;f<u;f++)a.beginPath(),a.moveTo(f/u*512,0),a.lineTo(f/u*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let f=0;for(const d of t.split(" ")){const m=d.length*34;a.fillStyle="#14181e",a.fillRect(f,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(d,f+m/2,50,m-6),f+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const f=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((d,m)=>{d!==" "&&(a.fillStyle="#181923",a.fillRect(m*f+1,0,f-2,s),a.fillStyle="#fffced",a.fillText(d,(m+.5)*f,s*.54,f-5))})}const p=new B1(r);return p.colorSpace=Xa,p.anisotropy=4,p}function Cn(t,o=18){return new oc(t.map(([e,n])=>new Te(e,n)),o)}function c5(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new j0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[p,f,d]of t){const m=d*Math.PI/180,h=Array.from({length:e},(c,l)=>{const i=2*Math.PI*l/e,v=Math.cos(i),x=Math.sin(i),g=v*p/1e3,w=x*p/1e3;return o.vertex([g,f/1e3,w],[v*Math.sin(m),Math.cos(m),x*Math.sin(m)],g,w)});for(let c=0;c<e;c++){const l=(c+1)%e;r.length?(o.tri(r[c],h[c],h[l]),o.tri(r[c],h[l],r[l])):o.tri(n,h[c],h[l])}r=h}for(let p=0;p<e;p++)o.tri(s,r[(p+1)%e],r[p]);const a=b0({key:"elena-lawn-cover",surface:`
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
}`}),u=new V0(o.build(),a);return u.name="elena-lawn-cover",u.position.set(-154.68,.098,61.42),u.receiveShadow=!0,u}function i5(t,o){const e=new po;e.name="props";const n=[],s=[];for(const w of o.signs){const y=w.h??(w.text.length<=3?.18:.22),M=new ec(w.w,y),S=W1(r5(w.text,w.w,w.darkTiles),new u0(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),z=new V0(M,S);z.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),z.lookAt(w.x+w.nx,w.y,w.z+w.nz),e.add(z)}const r=Cn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Cn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=Cn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Cn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),f=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],d=Cn(f,32),m=d.getIndex().array,h=(f.length-1)*6,c=[],l=[];for(let w=0;w<m.length;w+=h){const y=w+h;c.push(...m.subarray(w,y-6)),l.push(...m.subarray(y-6,y))}d.setIndex(c.concat(l)),d.clearGroups(),d.addGroup(0,c.length,0),d.addGroup(c.length,l.length,1);const i=b0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${o0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${s0.ox},${s0.oz}), vec2(${s0.cx},${s0.cz})));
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
    }`}),v=(w,y,M,S,z="none",b=!1,k=0)=>{const T=k?new V0(d,[i,t.soil]):new V0(b?u:S?r:a,b?t.ceramicBlue:t.pot);k&&!S&&T.scale.set(.66,.64,.66),T.position.set(w,y+(k?.012*(S?1:.7):.03),M);const D=new V0(p,k?i:t.pot);D.position.set(w,y,M),D.scale.setScalar(S?1:.7),D.receiveShadow=!0,e.add(D),T.rotation.y=w*3.1,T.castShadow=!0,T.receiveShadow=!0,e.add(T);const I=S?.5:b?.55:.31;n.push({x:w,y:y+I+(k&&S?.47-k*.055:S?.45:.26),z:M,r:k&&S?.46:S?.48:.28,n:S?520:180,flower:z,hall:!!k}),s.push({x:w,z:M,r:S?.38:.25})};for(const w of[-1,1]){const[y,M]=Z(s0,8.25,w);v(y,o0,M,!0,"none",!1,w)}const x=new j0,g=new j0;for(const[w,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,S]=Z(s0,w,y),z=(b,k,T,D,I,E,P)=>{const[C,G]=Z(s0,w+k,y+T);b.obox(C,G,s0.ax,s0.az,D,I,o0+E,o0+P)};z(x,0,0,.677,.395,0,.255),z(g,0,0,.636,.357,.255,.292);for(const b of[-1,1])z(x,b*.33,0,.04,.42,.255,.314),z(x,0,b*.19,.62,.04,.255,.314);s.push({x:M,z:S,r:.25}),n.push({x:M,y:o0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[k,T]=Z(s0,w+.24*b,y);n.push({x:k,y:o0+.81+b*.23+(y>0?.12:0),z:T,r:.34+.03*b,n:235,hall:!0})}}for(const w of[new V0(x.build(),t.painted),new V0(g.build(),t.soil)])w.castShadow=w.receiveShadow=!0,w.name="elena-hedge-bed",e.add(w);for(const[w,y,M]of[[1.78,-de+.35,!0],[1.68,de-.35,!0],[5.6,-de+.3,!1]]){const[S,z]=Z(De,w,y);v(S,X0,z,M,"none",!M)}for(const w of[-1,1]){const[y,M]=Z(ye,uo-1.72,w*.86);v(y,X0,M,!1,"red")}for(const[w,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])v(w,0,y,!1,"red");{const w=new j0,[y,M]=Z(De,5.75,de-.28),S=De.ax,z=De.az;for(let k=-2;k<=2;k++)w.obox(y+De.cx*k*.082,M+De.cz*k*.082,S,z,1.5,.074,.42,.46);for(const k of[.55,.67,.79])w.obox(y+De.cx*.17,M+De.cz*.17,S,z,1.5,.045,k,k+.105);for(const k of[-.65,.65])w.obox(y+S*k,M+z*k,S,z,.06,.4,0,.42),w.obox(y+S*k+De.cx*.17,M+z*k+De.cz*.17,S,z,.05,.05,.42,.9);const b=new V0(w.build().translate(0,X0,0),t.timberBench);b.castShadow=!0,b.receiveShadow=!0,e.add(b),s.push({x:y+S*.5,z:M+z*.5,r:.35},{x:y-S*.5,z:M-z*.5,r:.35})}return e.add(c5()),{group:e,balls:n,obstacles:s}}const l5=`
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
}`,h5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function f5(t){const o=new po;o.name="motes";const e=[];for(const s of t){const r=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let l=0;l<s.n;l++)a[l*4]=Math.random(),a[l*4+1]=Math.random(),a[l*4+2]=Math.random(),a[l*4+3]=Math.random();const u=new Go;u.setAttribute("position",new lr(r,3)),u.setAttribute("aSeed",new lr(a,4));const p=s.a1-s.a0,f=s.c1-s.c0,d=new Ya({vertexShader:l5,fragmentShader:h5,uniforms:{uTime:G0.uTime,uSunColor:G0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ue},uBoxMin:{value:new J(0,s.y0,0)},uBoxSize:{value:new J(p,s.y1-s.y0,f)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:zi,depthWrite:!1,transparent:!0}),m=new Si(u,d);m.frustumCulled=!1;const[h,c]=Z(s.f,s.a0,s.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new J(s.f.ax,0,s.f.az),new J(0,1,0),new J(s.f.cx,0,s.f.cz)),m.matrix.setPosition(h,0,c),m.renderOrder=20,o.add(m),e.push(d)}return{group:o,bind:(s,r)=>{const a=s.shadow.map;for(const u of e)u.uniforms.tShadow.value=a?a.texture:null,u.uniforms.uShadowMat.value.copy(s.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,u.visible=!!a}}}async function d5(t,o,e){const n=new po;n.name="world";const s=o5(),r=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=ml(_l(Rl)),u=new V0(k3(_c),a);u.receiveShadow=!0,u.name="ground",n.add(u);{const q=new Go,W=[[1,ho,-k0,.12],[Ye.level.rampLength,ho,.12,k0],[ho,Me.a1,-Me.hw,Me.hw],[Be.a0,Be.a1+.3,-1.7,Be.hw]],F=[],j=[];for(const[Q,ot,at,Ct]of W){const qt=F.length/3;for(const[_t,t0]of[[Q,at],[ot,at],[ot,Ct],[Q,Ct]]){const[p0,q0]=Z(s0,_t,t0);F.push(p0,o0,q0)}j.push(qt,qt+2,qt+1,qt,qt+3,qt+2)}if(q.setAttribute("position",new we(F,3)),q.setAttribute("normal",new we(F.map((Q,ot)=>ot%3===1?1:0),3)),q.setAttribute("uv",new we(new Array(F.length/3*2).fill(0),2)),q.setIndex(j),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let Q=0;Q<j.length;Q+=3)[j[Q+1],j[Q+2]]=[j[Q+2],j[Q+1]];q.setIndex(j),q.computeVertexNormals()}const Y=new V0(q,a);Y.receiveShadow=!0,n.add(Y)}await r();const p=new j0,f=(q,W,F,j,N,Y,Q=Y)=>{const ot=(at,Ct,qt)=>{const[_t,t0]=Z(q,at,Ct);return[_t,qt,t0]};p.quad(ot(W,j,Y),ot(W,N,Y),ot(F,N,Q),ot(F,j,Q))},d=-1.075;f(L0,0,to,d,.02,0,X0);const[m,h]=Z(L0,0,d),[c,l]=Z(L0,to,d),i=[-L0.cx,0,-L0.cz];p.tri(p.vertex([m,0,h],i,0,0),p.vertex([c,X0,l],i,to,X0),p.vertex([c,0,l],i,to,0)),ao.forEach((q,W)=>f(L0,q,ao[W+1]??to,.02,.78,X0*(W+1)/ao.length)),n.add(C3(s,a)),n.add(P3(s)),n.add(S3(s,a)),n.add(T3(s,e.foliageDensity)),f(L0,to,ac,-1.12,1.12,X0);const v=(q,W=!1)=>{const F=Q=>m0(L0,...Z(De,Q,q))[1],j=W?no:(-1.12-F(0))/(F(1)-F(0)),[N,Y]=Z(De,j,q);return[N,X0+(W?.001:0),Y]};p.quad(v(-de),v(de),v(de,!0),v(-de,!0)),f(bo,0,se.end,-.64,se.across[0],0,.5),se.risers.forEach((q,W)=>f(bo,q+_s,se.risers[W+1]??se.end,se.across[0],se.across[1],.5*(W+1)/se.risers.length)),n.add(q3(s));const x=Eo.find(q=>q.id==="miguel-inner");for(let q=1;q<x.pts.length;q++){const[W,F]=x.pts[q-1],[j,N]=x.pts[q],Y=te([W,F],[j-W,N-F]);f(Y,-.07,Math.hypot(j-W,N-F)+.07,-1.15,1.15,X0+5e-4*q)}const g=(q,W)=>{const[F,j]=Z(ye,-.35,q);if(W)return[F,X0+.002,j];const Y=(-1.5-m0(je,F,j)[1])/(ye.ax*je.cx+ye.az*je.cz);return[F+ye.ax*Y,X0,j+ye.az*Y]};p.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),yc.draw(p);const w=new V0(p.build(),a);w.receiveShadow=!0,w.name="cervantes-upper-lane",n.add(w),o(.2,"Raising the walls");const y=e5(s);y.signs.push(...a2),n.add(y.group),n.add(Cl(s,e.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const M=a5(s);n.add(M.group);const S=i5(s,y);n.add(S.group),await r();const z=[...M.obstacles,...S.obstacles],b=(q,W)=>{if(Nl(q,W))return!1;const[F,j]=m0(s0,q,W);if(F>=Me.a1-.34&&F<=Be.a1&&Math.abs(j)<Be.hw)return!1;const N=F>ho-.55?1.15:k0;let Y=F>=-1.38&&F<Me.a1-.34&&Math.abs(j)<N-.22;if(qa(F,j,.22)&&(Y=!0),F>=0&&F<Me.a1&&Math.abs(j)<k0&&!Y)return!1;for(const W0 of Eo){const $t=Ps(W0,q,W);$t.d<=W0.hw-.05&&$t.s>=W0.walk[0]&&$t.s<=W0.walk[1]&&(Y=!0)}if(!Y)for(const W0 of so)lo(W0,q,W,-.22)&&(Y=!0);!Y&&q>U0.x0+.25&&q<U0.x1&&W>U0.z0+.25&&W<U0.z1-.25&&(Y=!0),!Y&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(Y=Ca(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98);const[Q,ot]=m0(s1,q,W);Q>=-.56&&Q<qs-.22&&Math.abs(ot)<.31&&(Y=!0);const[at,Ct]=m0(bo,q,W);if(at>=0&&at<se.end&&(Ct<-.6||Ct>se.across[1])&&Math.abs(Ct)<1.4||at>2.4&&at<3.7&&Math.abs(Ct)>.61&&Math.abs(Ct)<1.4||(Y=Zi(q,W)||O2(q,W)||br(q,W)||(e2(q,W)??Y),Wi(q,W)||!Y&&!Gi(q,W))||W>89&&W<101&&q<-134&&q>-140&&(Ve(q,W,ja)||bs(q,W,ja)<.22))return!1;const[qt,_t]=m0(ye,q,W);if(qt>uo-1.39&&qt<uo-.78&&Math.abs(_t)>.8&&Math.abs(_t)<1.8||qt>-.78&&qt<.1&&Math.abs(_t)>.63&&Math.abs(_t)<1.9)return!1;const[t0,p0]=m0(We,q,W);if(t0>-1&&t0<.4&&Math.abs(p0)>.51&&Math.abs(p0)<3.9)return!1;const[q0,J0]=m0(De,q,W);if(Math.abs(q0-no+.15)<.36&&Math.abs(J0)>.9&&Math.abs(J0)<de+.3||q0>Ao-.48&&q0<Ao+.15&&Math.abs(J0)>1.14&&Math.abs(J0)<1.94||el(q,W,.38)||tl(q,W,.38))return!1;for(const W0 of z)if(Math.hypot(q-W0.x,W-W0.z)<W0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=F3(s,y,e.foliageDensity,(q,W,F)=>Fa(q,W,F),S.balls);n.add(k.group);const T=Wl(k.group,s,e.foliageDensity);for(const q of k.obstacles)z.push(q);await r();const D=[];for(const q of y.lanterns.filter(W=>W.hanging)){const W=new ki(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),D.push(W)}const I=[];{const[q,W]=Z(s0,ho/2,0);I.push([q,W,s0.ax,s0.az,ho/2,k0,cs,2.4]);const[F,j]=Z(De,(no+Ao)/2,0),[N,Y]=Z(ye,uo/2,0);I.push([N,Y,ye.ax,ye.az,uo/2,1.27,Co,1.5]),I.push([F,j,De.ax,De.az,(no-Ao)/2,de,Co,2.2])}zn("covered passages",I.length,G0.uCoverA.value.length),I.forEach((q,W)=>{G0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),G0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const E=I.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Me.a0,W=Be.a1,[F,j]=Z(s0,(q+W)/2,0);E.push({cx:F,cz:j,ax:s0.ax,az:s0.az,halfLen:(W-q)/2,halfWidth:Me.hw+.2,height:3.6,density:.18})}zn("shaft air boxes",E.length,Pe.air);const P=(q,W)=>{for(const F of I){const j=q-F[0],N=W-F[1],Y=j*F[2]+N*F[3],Q=-j*F[3]+N*F[2];if(Math.abs(Y)<F[4]&&Math.abs(Q)<F[5]+.1)return Math.min(1,(F[4]-Math.abs(Y))/2)}return 0},C=(q,W)=>{for(const N of Cc.mats){const Y=q-N.x,Q=W-N.z,ot=Math.cos(N.angle),at=Math.sin(N.angle);if(Math.abs(ot*Y+at*Q)<N.along&&Math.abs(-at*Y+ot*Q)<N.across)return"pebble"}const[F,j]=m0(s0,q,W);if(qa(F,j)&&Math.abs(j)>k0)return"tile";if(F>0&&F<1.65&&j>.12&&j<k0)return"rubber";for(const N of so)if(lo(N,q,W)&&N.kind===2)return"glaze";if(br(q,W)&&fc(q,W)[0]>=.15)return"tile";if(Ca(q,W)||W>85&&q>-139)return"deck";for(const N of Eo)if(Ps(N,q,W).d<N.hw&&N.kind===2)return"glaze";return"tile"},G=f5([{f:s0,a0:.2,a1:ho,c0:-k0+.05,c1:k0-.05,y0:o0+.1,y1:cs-.1,n:1400},{f:s0,a0:ho,a1:Be.a1,c0:-1.7,c1:Be.hw,y0:o0+.1,y1:3.3,n:1600}]);n.add(G.group),t.add(n),o(1,"Ready");const L=[...k.emitters,{x:Ga[0],z:Ga[1],kind:"pool"},{x:_a[0],z:_a[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:y,walkable:b,groundY:Sc,surfaceAt:C,coverAt:P,airs:E,lights:D,emitters:L,motes:G}}const u5=2.1,$r=3.8,p5=.75;class m5{constructor(o){Wt(this,"x",0);Wt(this,"z",0);Wt(this,"yaw",0);Wt(this,"pitch",0);Wt(this,"eye",1.62);Wt(this,"y",0);Wt(this,"vx",0);Wt(this,"vz",0);Wt(this,"phase",0);Wt(this,"crouchT",0);Wt(this,"yawVel",0);Wt(this,"dip",0);Wt(this,"lastGround",0);Wt(this,"onStep",null);Wt(this,"speed",0);this.env=o}teleport(o,e,n,s,r){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=e.crouch?p5:e.run?$r:u5,a=Math.sin(this.yaw),u=-Math.cos(this.yaw),p=Math.cos(this.yaw),f=Math.sin(this.yaw);let d=a*e.move.y+p*e.move.x,m=u*e.move.y+f*e.move.x;const h=Math.hypot(d,m);h>1&&(d/=h,m/=h);const c=d*r,l=m*r,i=h>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*i),this.vz+=(l-this.vz)*Math.min(1,o*i);const v=this.x,x=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<g;z++){const b=this.vx*o/g,k=this.vz*o/g,T=this.x+b,D=this.z+k;this.env.walkable(T,D)?(this.x=T,this.z=D):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const w=Math.hypot(this.x-v,this.z-x);this.speed=o>0?w/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=w*(e.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,r=e,a=Math.min(1,this.speed/$r),u=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),f=Math.sin(n*1.6)*.004*r,d=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+d*p,this.y+s+u+f-this.dip*r,this.z+m*p),o.rotation.order="YXZ";const h=Q0.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,h)}}function Yr(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let u=0,p=0,f=0;for(let d=0;d<n;d++){const m=Math.random()*2-1;e?(u=.99765*u+m*.099,p=.963*p+m*.2965,f=.57*f+m*1.0526,a[d]=(u+p+f+m*.1848)*.18):a[d]=m}}return s}function Or(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);for(let u=0;u<n;u++){const p=u/t.sampleRate;a[u]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const u of e){const p=Math.floor((u+r*.0031)*t.sampleRate);p<n&&(a[p]+=.6*(1-u/o))}}return s}class v5{constructor(o){Wt(this,"ctx",null);Wt(this,"master");Wt(this,"dry");Wt(this,"wetIn");Wt(this,"wetOut");Wt(this,"passageSend");Wt(this,"courtSend");Wt(this,"noise");Wt(this,"pink");Wt(this,"cicadas",[]);Wt(this,"pools");Wt(this,"poolGain");Wt(this,"poolPanner");Wt(this,"outside");Wt(this,"nextSong",0);Wt(this,"nextVoice",0);Wt(this,"birds");Wt(this,"whistle");Wt(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=Yr(e,3),this.pink=Yr(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=Or(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=Or(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const p=o.createGain();p.gain.value=.009,u.connect(p).connect(a.gain),u.start(),s.connect(r).connect(a).connect(this.outside)}for(const[s,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const p=o.createGain();p.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/r;const d=o.createGain();d.gain.value=.022,f.connect(d).connect(p.gain);const m=o.createGain();m.gain.value=420,f.connect(m).connect(u.frequency),f.start(),this.loop(this.pink,a).connect(u).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const u=o.createGain();u.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const f=o.createGain();f.gain.value=.5,p.connect(f).connect(u.gain),p.start();const d=o.createGain();d.gain.value=0;const m=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(a).connect(u).connect(d).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:d,p:m,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const u=o.createGain();u.gain.value=300,a.connect(u).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(m=>{const h=Math.hypot(o-m.x,e-m.z);return h>5&&h<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const u=this.panner(a.x,4.4,a.z,8,.65);u.connect(this.outside);const p=.91+Math.random()*.18;let f=n.currentTime+.04;const d=(m,h,c,l,i)=>{const v=n.createOscillator();v.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);v.frequency.setValueAtTime(h*p,f),v.frequency.exponentialRampToValueAtTime(c*p,f+x*.32),v.frequency.exponentialRampToValueAtTime(l*p,f+x*.86),v.frequency.exponentialRampToValueAtTime(l*p*.92,f+x);const g=n.createGain();g.gain.setValueAtTime(0,f);const w=i*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(w,f+.012),g.gain.exponentialRampToValueAtTime(w*.65,f+x*.62),g.gain.linearRampToValueAtTime(0,f+x),v.connect(g).connect(u),v.start(f),v.stop(f+x),f+=x+.008+Math.random()*.014};if(!s)d(.19,1740,2310,2100,.021),d(.1,2040,1790,1590,.016),f+=.08+Math.random()*.12,d(.13,1470,1690,2590,.019),Math.random()<.7&&d(.15,2610,2490,1780,.014);else{d(.095,2980,3550,2460,.012),f+=.1;const m=3+Math.floor(Math.random()*4);for(let h=0;h<m;h++){const c=3420-h*95;d(.062,c,c*1.15,c*.75,.012-h*.001)}}this.nextSong=f+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const u=s.createBiquadFilter(),p=s.createBiquadFilter(),f=s.createGain(),d=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,m=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,m=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,m=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,m=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,m=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(.32*d,r+.004),f.gain.exponentialRampToValueAtTime(.001,r+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(u).connect(p).connect(f),f.connect(this.dry),f.connect(this.wetIn),a.start(r,Math.random()*2,m+.02),o==="pebble")for(let h=1;h<3;h++){const c=s.createBufferSource();c.buffer=this.noise;const l=s.createGain();l.gain.setValueAtTime(0,r+h*.025),l.gain.linearRampToValueAtTime(.12*d,r+h*.025+.003),l.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),c.connect(u),c.connect(l).connect(this.dry),c.start(r+h*.025,Math.random()*2,.05)}}update(o,e,n,s,r,a){if(!this.ctx)return;const u=this.ctx,p=u.listener,f=u.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,f,.05),p.positionY.setTargetAtTime(e,f,.05),p.positionZ.setTargetAtTime(n,f,.05),p.forwardX.setTargetAtTime(Math.sin(s),f,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),f,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,f,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),f,.3),this.cicadas.forEach((h,c)=>{const l=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));h.g.gain.setTargetAtTime(.019*l*l*(1-.6*r),f,.5)});let d=1/0,m;for(const h of this.pools){const c=Math.hypot(o-h.x,n-h.z);c<d&&(d=c,m=h)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-d/14),f,.4),this.outside.gain.setTargetAtTime(1-r*.59,f,.32),this.enabled&&f>=this.nextSong&&this.song(o,n)}}const Uc=te([-100.46,74.56],[45.08,-26.42]),g5=(t,o)=>Z(Uc,t,o),_5=(t,o)=>m0(Uc,t,o),w5={x0:-125,x1:-46,z0:38,z1:154};function nn(t,o,e,n,s,r,a){const[u,p]=g5(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:p,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const x1=[nn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),nn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),nn("E2B","Eva · bench",2727,38.4,0,235,-20),nn("E2C","Teodoro · inland",2493,0,40,329.6,-15),nn("E2D","Eva · paving",2732,18.8,0,218,-45),nn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[b1,Xr]=Qc.find(t=>t.id==="jorge").points,x5=te([b1[0],b1[1]],[Xr[0]-b1[0],Xr[1]-b1[1]]),b5=(t,o)=>Z(x5,t,o),y5={x0:-140,x1:-15,z0:100,z1:198};function an(t,o,e,n,s,r,a,u){const[p,f]=b5(n,s);return{id:t,label:o,photo:"IMG_"+e,x:p,z:f,yaw:r,pitch:a,fov:62,note:u}}const y1=[an("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),an("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),an("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),an("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),an("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),an("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],M5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),z5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],S5={x0:-130,x1:49,z0:90,z1:245},M1=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...z5,...M5],Ba=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:29,z:97.6,yaw:314,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:rt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function k5(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Ba[0]:Ba.find(e=>e.id===o)??null}const fe=t=>document.getElementById(t);function qn(t,o){fe("loader-bar").style.width=Math.round(t*100)+"%",fe("loader-text").textContent=o}function Va(t){const o=fe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",fe("loader").hidden=!0}const P5=()=>new Promise(t=>requestAnimationFrame(()=>t()));function A5(t,o){if(lo(so[1],t,o)||lo(so[2],t,o))return"Calle Elena · covered walkway";if(lo(so[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>U0.x0&&t<U0.x1&&o>U0.z0&&o<U0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(Ve(t,o,$1)||Ve(t,o,Y1))return"Main car park · provisional";if(t>-92&&Ja(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Eo){const r=Ps(s,t,o).d;r<n&&(n=r,e=s.name)}return e}async function E5(){var Zt;const t=p2(),o=M1.find(tt=>{var vt;return tt.id===((vt=t.cam)==null?void 0:vt.toUpperCase())}),e=x1.find(tt=>{var vt;return tt.id===((vt=t.cam)==null?void 0:vt.toUpperCase())}),n=y1.find(tt=>{var vt;return tt.id===((vt=t.cam)==null?void 0:vt.toUpperCase())}),s=e?x1[0]:n?y1[0]:o?M1[0]:Da[0];!e&&!o&&!n&&Ll();{const tt=new URLSearchParams(location.search);tt.get("el")&&(pn.el=Number(tt.get("el"))),tt.get("az")&&(pn.az=Number(tt.get("az")))}Tn&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=fe("view"),a=new qr(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Tn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=qr.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let u;try{u=new G2(r,()=>a.value)}catch(tt){Va("WebGL 2 is required. "+tt.message);return}if(!u.caps.webgl2||!u.caps.halfFloat){Va("This browser lacks WebGL 2 with half-float render targets.");return}u.debug=t.debug;const p=u.renderer,f=new $a,d=new Pi(62,16/9,.05,400);f.add(d),qn(.05,"Lighting the sky");const m=new B2(p);f.add(m.dome);const h=new Ai(16777215,1);h.castShadow=!0,f.add(h,h.target),u.sun=h;const c=new Ei(16773596,0,22,.42,.55,1.6);c.position.set(.12,-.18,0),c.target.position.set(0,-.3,-4),d.add(c,c.target);let l=s.shafts??1,i=!1;u.viewEV=s.ev??0;let v=Mr(a.value.time);const x=()=>e?w5:n?y5:o?S5:i?Li:void 0,g=()=>{v=Mr(a.value.time),h.color.copy(v.colour),h.intensity=G0.uSunIntensity.value,u.sunColor.copy(v.colour).multiplyScalar(G0.uSunIntensity.value/7),u.shaftGain=(a.value.time==="golden"?3.45:1)*l,u.flare=a.value.time==="midday"?.5:1,Dr(h,v.dir,ws[a.value.quality].shadowSize,x()),p.shadowMap.needsUpdate=!0,m.refreshEnvironment(f);const tt=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),vt=G0.uSunIntensity.value*Math.pow(tt,.6)*.42*(1+.9*G0.uSkyWarm.value);G0.uGroundBounce.value.setRGB(v.colour.r*.4*vt,v.colour.g*.26*vt,v.colour.b*.17*vt)},w=ws[a.value.quality];u.setQuality(w);const y=()=>Math.min(window.devicePixelRatio||1,2),M=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],S=()=>{const[tt,vt]=M();u.fit(tt,vt,t.w?1:y()),d.aspect=tt/vt,d.fov=tt<vt?78:62,d.updateProjectionMatrix()};S(),g(),qn(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await P5();const z=e||n||o?null:jl().catch(tt=>(console.warn("Miguel banana unavailable",tt),null)),b=e?(await ta(async()=>{const{buildEva:tt}=await import("./index-BnRqLsHx.js");return{buildEva:tt}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).buildEva(f):n?(await ta(async()=>{const{buildJorge:tt}=await import("./index-ClvEbe06.js");return{buildJorge:tt}},__vite__mapDeps([8,1,3,9,4,10,5,6,7]),import.meta.url)).buildJorge(f):o?await(await ta(async()=>{const{buildCoast:tt}=await import("./index-B3URXgwP.js");return{buildCoast:tt}},__vite__mapDeps([11,1,12,3,4,10,13,14,5,6,7]),import.meta.url)).buildCoast(f):await d5(f,(tt,vt)=>qn(.15+.7*tt,vt),w),k=await z;k&&((Zt=b.group.getObjectByName("W1"))==null||Zt.add(k)),u.setAirBoxes(b.airs),p.shadowMap.needsUpdate=!0;const T=new m5({walkable:b.walkable,groundY:b.groundY});function D(tt=!1){var pt;const vt=!e&&!n&&!o&&(i?T.x>-103||T.z<-15:T.x>-95||T.z<-25);vt!==i&&(i=vt,Dr(h,v.dir,ws[a.value.quality].shadowSize,x()),p.shadowMap.needsUpdate=!0),(pt=b.sections)!=null&&pt.update(T.x,T.z,tt)&&(p.shadowMap.needsUpdate=!0)}const I=new v5(b.emitters);I.setEnabled(a.value.sound);const E=e??n??o??u2(t.cam)??k5(t.cam),P=(tt,vt=!0)=>{T.teleport(tt.x,tt.z,tt.yaw,tt.pitch,tt.y),D(!0);const pt=tt.time??"golden";vt&&(u.viewEV=tt.ev??0);const Rt=tt.sunEl??NaN,e0=tt.sunAz??NaN,M0=vt?tt.warm??0:G0.uSkyWarm.value,R0=!(Object.is(Ms.el,Rt)&&Object.is(Ms.az,e0))||M0!==G0.uSkyWarm.value;if(G0.uSkyWarm.value=M0,vt&&(l=tt.shafts??1,u.shaftGain=(a.value.time==="golden"?3.45:1)*l,Ms.el=Rt,Ms.az=e0),vt&&(!t.time&&a.value.time!==pt||R0)){t.time||(a.value.time=pt),g();const Tt=document.getElementById("s-time");Tt&&(Tt.value=pt)}if(u.glareWorld=null,u.glareAmt=0,vt&&tt.glare){T.apply(d,0,0),d.updateMatrixWorld();const Bt=new J(tt.glare[0]*2-1,tt.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();u.glareWorld=d.position.clone().addScaledVector(Bt,11),u.glareAmt=tt.glare[2]}const D0=fe("compare");D0.src="photos-ref/"+tt.photo+".jpg"};P(E??s,!!E),T.apply(d,0,0),qn(.92,"Compiling shaders"),await p.compileAsync(f,d),qn(1,"Ready"),fe("loader").hidden=!0;let C=t.autostart||!t.hud?"play":"title",L=!!E&&(!t.hud||t.autostart)&&!t.hud;const q=new Set,W={move:new Te,run:!1,crouch:!1,lookDX:0,lookDY:0};let F=!1,j=!1;const N={id:-1,x:0,y:0,cx:0,cy:0},Y={id:-1,x:0,y:0};let Q=!1,ot=0,at=0;const Ct=.0022,qt=fe("hud"),_t=fe("panel"),t0=fe("title"),p0=tt=>{const vt=fe("toast");vt.textContent=tt,vt.classList.add("show"),clearTimeout(p0.h),p0.h=window.setTimeout(()=>vt.classList.remove("show"),1800)},q0=tt=>{C=tt,t0.hidden=tt!=="title",qt.hidden=tt==="title"||!t.hud,_t.hidden=tt!=="pause",tt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};q0(C);const J0=()=>{C==="play"&&a.value.sound&&I.start()};window.addEventListener("click",J0),window.addEventListener("pointerdown",J0),window.addEventListener("touchend",J0,{passive:!0});const W0=()=>{if(!(Tn||!t.hud))try{const tt=r.requestPointerLock();tt&&typeof tt.catch=="function"&&tt.catch(()=>{})}catch{}};fe("explore").addEventListener("click",()=>{L=!1,q0("play"),W0()});const $t=()=>q0("pause");fe("title-gear").addEventListener("click",$t),fe("btn-pause").addEventListener("click",$t),fe("panel-close").addEventListener("click",()=>q0(t0.hidden||C!=="title"?"play":"title")),fe("btn-resume").addEventListener("click",()=>{q0("play"),W0()}),fe("btn-restart").addEventListener("click",()=>{P(s),q0("play"),W0(),p0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Tn&&q0("pause")}),r.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&W0()}),window.addEventListener("keydown",tt=>{var vt,pt;tt.repeat||J0(),q.add(tt.code),tt.code==="Escape"&&(C==="pause"?(q0("play"),W0()):C==="play"&&q0("pause")),C==="play"&&(tt.code==="KeyF"&&!tt.shiftKey&&(a.set("flashlight",!a.value.flashlight),p0(a.value.flashlight?"Torch on":"Torch off")),tt.code==="KeyF"&&tt.shiftKey&&((pt=(vt=document.documentElement).requestFullscreen)==null||pt.call(vt)),tt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),p0(a.value.bounce?"Bounced light on":"Bounced light off")),tt.code==="KeyC"&&(F=!F),tt.code==="KeyP"&&nt())}),window.addEventListener("keyup",tt=>q.delete(tt.code)),window.addEventListener("blur",()=>q.clear()),document.addEventListener("mousemove",tt=>{C==="play"&&(document.pointerLockElement===r?(W.lookDX+=tt.movementX*Ct,W.lookDY+=tt.movementY*Ct):Q&&(W.lookDX+=(tt.clientX-ot)*Ct*1.4,W.lookDY+=(tt.clientY-at)*Ct*1.4,ot=tt.clientX,at=tt.clientY))}),r.addEventListener("mousedown",tt=>{Q=!0,ot=tt.clientX,at=tt.clientY}),window.addEventListener("mouseup",()=>Q=!1);const y0=fe("stick"),_0=y0.querySelector("i");y0.addEventListener("touchstart",tt=>{const vt=tt.changedTouches[0],pt=y0.getBoundingClientRect();N.id=vt.identifier,N.cx=pt.left+pt.width/2,N.cy=pt.top+pt.height/2,N.x=(vt.clientX-N.cx)/(pt.width/2),N.y=(vt.clientY-N.cy)/(pt.height/2),tt.preventDefault()},{passive:!1});const re=tt=>{for(const vt of Array.from(tt.changedTouches))if(vt.identifier===N.id){const pt=y0.getBoundingClientRect();let Rt=(vt.clientX-N.cx)/(pt.width/2),e0=(vt.clientY-N.cy)/(pt.height/2);const M0=Math.hypot(Rt,e0);M0>1&&(Rt/=M0,e0/=M0),N.x=Rt,N.y=e0,_0.style.transform="translate("+Rt*34+"px,"+e0*34+"px)"}else vt.identifier===Y.id&&(W.lookDX+=(vt.clientX-Y.x)*.0048,W.lookDY+=(vt.clientY-Y.y)*.0048,Y.x=vt.clientX,Y.y=vt.clientY);tt.preventDefault()},Ft=tt=>{for(const vt of Array.from(tt.changedTouches))vt.identifier===N.id&&(N.id=-1,N.x=N.y=0,_0.style.transform=""),vt.identifier===Y.id&&(Y.id=-1)};r.addEventListener("touchstart",tt=>{if(C!=="play")return;const vt=tt.changedTouches[0];Y.id<0&&(Y.id=vt.identifier,Y.x=vt.clientX,Y.y=vt.clientY),tt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",re,{passive:!1}),window.addEventListener("touchend",Ft),window.addEventListener("touchcancel",Ft),fe("btn-crouch").addEventListener("click",()=>F=!F),fe("btn-run").addEventListener("click",()=>{j=!j,fe("btn-run").classList.toggle("on",j)}),fe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const T0=[["exposure",tt=>(tt>=0?"+":"")+tt.toFixed(1)+" EV"],["bodycam",tt=>Math.round(tt*100)+"%"],["motion",tt=>Math.round(tt*100)+"%"],["sharpness",tt=>Math.round(tt*100)+"%"]];for(const[tt,vt]of T0){const pt=fe("s-"+tt),Rt=fe("o-"+tt);pt.value=String(a.value[tt]),Rt.textContent=vt(Number(pt.value)),pt.addEventListener("input",()=>{a.set(tt,Number(pt.value)),Rt.textContent=vt(Number(pt.value))})}const O0=fe("s-quality"),Yt=()=>O0.querySelectorAll("button").forEach(tt=>tt.classList.toggle("on",tt.dataset.q===a.value.quality));Yt(),O0.querySelectorAll("button").forEach(tt=>tt.addEventListener("click",()=>{const vt=tt.dataset.q;a.set("quality",vt),u.setQuality(ws[vt]),S(),g(),Yt(),p0(ws[vt].label)}));const Ot=fe("s-time");Ot.value=a.value.time,Ot.addEventListener("change",()=>{a.set("time",Ot.value),g()});const l0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[tt,vt]of l0){const pt=fe(tt);pt.checked=!!a.value[vt],pt.addEventListener("change",()=>a.set(vt,pt.checked))}a.on((tt,vt)=>{for(const[pt,Rt]of l0)Rt===vt&&(fe(pt).checked=!!tt[Rt]);vt==="sound"&&(I.setEnabled(tt.sound),tt.sound&&I.start())});const $=fe("photo-views");for(const tt of[...Da,...Ba,...M1,...y1,...x1]){const vt=document.createElement("button");vt.innerHTML="<b>"+tt.id+"</b>"+tt.label,vt.title=tt.note+" ("+tt.photo+")",vt.addEventListener("click",()=>{if(x1.includes(tt)!==!!e||M1.includes(tt)!==!!o||y1.includes(tt)!==!!n){const pt=new URL(location.href);pt.searchParams.set("cam",tt.id),location.assign(pt);return}P(tt),q0("play"),W0()}),$.appendChild(vt)}const X=fe("t-compare");X.addEventListener("change",()=>fe("compare").hidden=!X.checked);const nt=()=>{u.render(f,d,{time:performance.now()/1e3,dt:1/60});const tt=r.toDataURL("image/jpeg",.92),vt=document.createElement("a"),pt=new Date,Rt=e0=>String(e0).padStart(2,"0");vt.download="villacana-"+pt.getFullYear()+"-"+Rt(pt.getMonth()+1)+"-"+Rt(pt.getDate())+"T"+Rt(pt.getHours())+"-"+Rt(pt.getMinutes())+"-"+Rt(pt.getSeconds())+".jpg",vt.href=tt,vt.click(),p0("Still saved")};fe("btn-save").addEventListener("click",nt),window.addEventListener("resize",S);let ut=performance.now(),Mt=0,wt=0,Et=0,kt=0,It="",Lt=0;const Nt={camera:d,pipeline:u,scene:f,store:a,world:b,player:T,frames:0,fps:0,openPanel:$t,goHero:P};window.__pilot=Nt;const r0=tt=>{const vt=Math.min(.1,(tt-ut)/1e3);ut=tt;const pt=tt/1e3;G0.uTime.value=pt;const Rt=a.value;if(G0.uBounce.value+=((Rt.bounce?1:0)-G0.uBounce.value)*Math.min(1,vt*6),c.intensity=Rt.flashlight?14:0,C==="play"&&!L){const e0=M0=>q.has(M0)?1:0;W.move.set(e0("KeyD")-e0("KeyA")+N.x,e0("KeyW")+e0("ArrowUp")-e0("KeyS")-e0("ArrowDown")-N.y),W.lookDX+=(e0("ArrowRight")-e0("ArrowLeft"))*vt*1.8,W.run=q.has("ShiftLeft")||q.has("ShiftRight")||j||Math.hypot(N.x,N.y)>.95,W.crouch=F,T.update(vt,W,Rt.motion)}else C==="title"&&(W.lookDX=Math.sin(pt*.15)*6e-4,W.lookDY=0,W.move.set(0,0),T.update(vt,W,Rt.motion));if(W.lookDX=0,W.lookDY=0,T.apply(d,L?0:Rt.motion,pt),D(),m.follow(d),I.update(d.position.x,d.position.y,d.position.z,T.yaw,b.coverAt(T.x,T.z),pt),C==="play"&&t.hud){const e0=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":A5(T.x,T.z);e0!==It&&(It=e0,Lt=pt,fe("place").textContent=e0),fe("place").style.opacity=pt-Lt<3.5?"1":"0"}b.motes.group.visible=Rt.shafts,b.motes.bind(h,u.height/(2*Math.tan(d.fov*Math.PI/360))),u.render(f,d,{time:pt,dt:vt}),Mt++,kt++,Et+=vt,Et>1&&(wt=kt/Et,kt=0,Et=0),Nt.frames=Mt,Nt.fps=Math.round(wt),requestAnimationFrame(r0)};T.onStep=tt=>I.step(b.surfaceAt(T.x,T.z),tt,W.crouch),requestAnimationFrame(r0)}E5().catch(t=>Va(String(t&&t.message?t.message:t)));export{j0 as M,Uc as a,f5 as b,x5 as c,b5 as d,vc as e,n5 as f,o5 as g,Ve as h,bs as i,_5 as l,Jt as m,X1 as p,bt as r,m0 as t,ze as x};
