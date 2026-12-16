const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Dz61poRP.js","./asset-CrzdBAej.js","./RoundedBoxGeometry-DbvnHT0D.js","./skeleton-DFbt8Vyp.js","./materials-DqUtSQ20.js","./materials-BzIebyRf.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-B42phk_B.js","./junction_lawns-CobQDYWF.js","./index-BctZqECS.js","./jorge-lane-FRC_bjYA.js","./pool-levels-DYFndGo3.js","./index-ezkIBSbY.js","./smooth-path-D-HbEMc0.js","./paseo-details-C7CBlA_Y.js","./catalog-BeEfkAWD.js"])))=>i.map(i=>d[i]);
var d1=Object.defineProperty;var p1=(e,o,t)=>o in e?d1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var he=(e,o,t)=>p1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as En,a as Qe,g as Ao,l as v1,m as So,c as g0,d as Ba,n as _t,e as Qo,w as Rt,f as Fo,G as m1,h as ua,i as da,j as E0,k as h0,o as Ha,s as g1,_ as Os}from"./middle_pool-B42phk_B.js";import{V as Ut,C as qe,b as O,D as w1,R as Ga,H as _s,B as d0,F as vt,O as x1,S as qa,M as je,c as Ia,W as Dn,L as Jo,d as zt,e as o0,U as pa,f as b1,g as y1,N as M1,h as S1,P as k1,i as z1,j as P1,I as Oo,k as A1,l as E1,m as D1,n as T1,o as Ls,p as Tn,q as Cn,r as C1,s as G1,t as p0,G as s0,u as Ws,v as Oa,a as q1,w as Ra,x as os,Q as uo,y as Yo,z as U0,A as I1,E as R1,J as _1,K as _a,T as Jt,X as oo,Y as Gn,Z as L1,_ as ys,$ as Xo,a0 as W1,a1 as es,a2 as no,a3 as qn,a4 as F1,a5 as Ya,a6 as j1,a7 as N1,a8 as V1,a9 as U1,aa as $1,ab as B1}from"./asset-CrzdBAej.js";import{c as i0,a as Fs,d as Xa,b as Ys,e as L0,l as Ka,f as Ms}from"./junction_lawns-CobQDYWF.js";function Ss(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function T0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],h=t[s][1],u=t[r][0],l=t[r][1];h>o!=l>o&&e<(u-n)*(o-h)/(l-h)+n&&(a=!a)}return a}function In(e,o,t,a,s,r){const n=s-t,h=r-a,u=n*n+h*h;let l=u>0?((e-t)*n+(o-a)*h)/u:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(a+l*h))}function H1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,In(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function O1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function mt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Ke(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function Y(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const ss=(e,o,t)=>Math.max(o,Math.min(t,e)),Xt={axis:En.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},tt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Qe.end,stoneFrom:Qe.across[0]}},Za={along:8*tt.ramp.pitch-tt.gate,across:2*tt.ramp.pitch-(tt.ramp.crossPhase+1.5*tt.ramp.pitch)},we=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Qa,apron:Xs,lane:Ks}=Xt,Rn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Qa.along.map(we)}));
  vec2 d = p - vec2(${Qa.origin.map(we)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${we(Xt.crossing)};
  pitch = apron ? ${we(Xs.pitch)} : ${we(Ks.pitch)};
  edge = (apron ? ${we(Xs.edge)} : ${we(Ks.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${we(Xt.slot)} : ${we(Xt.crossing)}),
              w.y + (apron ? ${we(Xs.crossPhase)} : ${we(Ks.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${we(Xt.slot)}) < ${we(Xt.slotHalfBand)}
      || abs(w.x-${we(Xt.crossing)}) < ${we(Xt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ja,ramp:Y1,porch:en}=tt,X1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${we(Ja.phase)},0.);
  vec2 landing = (p + vec2(${we(Za.along)},${we(Za.across)}))
                  * (${we(Ja.pitch)}/${we(Y1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${we(en.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${we(en.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,K1=`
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
`,ro=mt(Xt.axis.origin,Xt.axis.along),y0=(e,o)=>Ke(ro,e,o),$t=(e,o)=>Y(ro,e,o),_n=30,Z1=mt(i0.foot,[i0.toward[0]-i0.foot[0],i0.toward[1]-i0.foot[1]]),La=e=>Y(Z1,_n,-e),js=y0(...La(0))[0],Eo=[[2,.85],[6.4,.95],[Xt.slot,.57],[Xt.crossing,.57],[js,.6]];function ko(e){for(let o=1;o<Eo.length;o++){const[t,a]=Eo[o-1],[s,r]=Eo[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function Q1(e,o){const[t,a]=y0(e,o);return t>=2&&t<js&&Math.abs(a)<1.15?ko(t):void 0}function J1(e,o){const[t,a]=y0(e,o);return t>=2.2&&t<js+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function va(e,o){const[t,a]=y0(e,o);return t<25.6&&Math.abs(a)<2.3}function er(e,o){const[t,a]=y0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function tr(e,o){const[t,a]=y0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function Ps(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const $0={x:-170.47,z:63.99,turn:-45,soil:.6},Ko=93.6,jo=Ko-Fs.end,Ye=-.27,No=-Fs.across[0],so=Fs.risers.map(e=>Ko-e),zo=71.7,Ns=123;function yo(e,o){return o<No?Ye*so.filter(t=>e>t).length/so.length:Ye*ss((e-jo)/Fs.end,0,1)}function or(e,o){const[t,a]=y0(e,o);if(t>=zo&&t<=Ns&&Math.abs(a)<=.95)return yo(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Ye}function sr(e,o){const[t,a]=y0(e,o);return t>=64&&t<Ns-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function Zs(e,o){const[t,a]=$t(e,o);return{x:t,z:a}}const ar=[[26,-.45,1.5],[29.7,-.45,1.5]],j0=mt(Ao.center,Ao.forward),C0=(e,o)=>Y(j0,e,o),Ln=(e,o)=>Ke(j0,e,o),{beds:nr,openings:rr,doorway:Qs,paving:ma}=v1,ga=[...ma.sections,...ar],Do=ga.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=ga[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function tn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=Ln(e,o),s=.23;if(t<-7.6||t>ga.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<Ao.opening/2-s;const r=Do.find(h=>t<=h.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const Wn=rr.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=mt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),Et=mt([...tt.origin],[...tt.along]),St=tt.end,Vo=[0,10,18,20.78,22.212226,23.61,29.5,St],Qt=e=>-.88552083*Math.max(0,(e-29.5)/(St-29.5)),z0=(e,o=0)=>Y(Et,e,o+Qt(e)),Js=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(tt.gate-tt.ramp.end)/13.2];function lt(e){const o=Math.max(1,Vo.findIndex(t=>t>=e));return Js[o-1]+(Js[o]-Js[o-1])*(e-Vo[o-1])/(Vo[o]-Vo[o-1])}function Vs(e,o){const[t,a]=Ke(Et,e,o);return[t,a-Qt(t)]}function ir(e,o){const[t,a]=Vs(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=St&&Math.abs(a)<=1)return lt(t)}function cr(e,o){const[t,a]=Vs(e,o);if(!(t<-.5||t>St||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>St-.45?.61:.77)}const lr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>Y(Et,s,r)));function hr(e,o){const[t,a]=Ke(Et,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const fr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=z0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),ur=[{s:11.45,c:-2.34,y:2.29,nx:-Et.ax,nz:-Et.az},{s:26.68,c:1.04,y:2.03,nx:-Et.cx,nz:-Et.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=Y(Et,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Uo={x0:-186,x1:-117,z0:10,z1:126},dr={x0:-250,x1:-100,z0:-20,z1:140},pr=36.4552,vr=-5.05,[mr,gr]=C0(-1.45,0),[wr,xr]=C0(12,.14),wa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...fr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Zs(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Zs(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Zs(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:mr,z:gr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:wr,z:xr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function br(e){if(!e)return null;const o=e.toUpperCase();return wa.find(t=>t.id===o)??null}const io={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},is={grain:.019,halo:.032,fringe:0,distort:.103},on={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function yr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in io?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Ro=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function cs(){const e=new w1(new Uint16Array(4),1,1,1);return e.format=Ga,e.type=_s,e.needsUpdate=!0,e}const Ie={uTime:{value:0},uSunDir:{value:new O(0,1,0)},uSunColor:{value:new qe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new qe(.8,.6,.4)},uSkyZenith:{value:new qe(.1,.2,.4)},uSkyMid:{value:new qe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new qe(1,.5,.2)},uSkyGround:{value:new qe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:cs()},uProbeB:{value:cs()},uProbeC:{value:cs()},uProbeD:{value:cs()},uProbeOrigin:{value:new O(0,0,0)},uProbeSize:{value:new O(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Ut(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Ut(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Ut(0,0,-100,1))},uGroundBounce:{value:new qe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Ut(0,0,0,0))},uSkyWarm:{value:0}},Wa=new d0;Wa.setAttribute("position",new vt([-1,-1,0,3,-1,0,-1,3,0],3));Wa.setAttribute("uv",new vt([0,0,2,0,0,2],2));const Mr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",as=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Sr=new x1(-1,1,1,-1,0,1),Fn=new qa,Fa=new je(Wa,void 0);Fa.frustumCulled=!1;Fn.add(Fa);function x0(e,o,t={}){return new Ia({vertexShader:Mr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function b0(e,o,t){Fa.material=o,e.setRenderTarget(t),e.render(Fn,Sr)}function P0(e,o,t={}){return new Dn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:_s,format:Ga,minFilter:Jo,magFilter:Jo,depthBuffer:!1,generateMipmaps:!1,...t})}const kr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${as}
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
}`,zr=`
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
}`;class Pr{constructor(o,t){he(this,"rt");he(this,"tmp");he(this,"gtao");he(this,"blur");he(this,"frame",0);this.rt=P0(o,t,{type:pa}),this.tmp=P0(o,t,{type:pa}),this.gtao=x0(kr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new o0},uProj:{value:new o0},uRes:{value:new zt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=x0(zr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new zt(1/o,1/t)},uProjInv:{value:new o0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,b0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),b0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ar=`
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
}`,Er=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Dr{constructor(o,t){he(this,"down",[]);he(this,"up",[]);he(this,"downMat");he(this,"upMat");he(this,"levels",5);this.downMat=x0(Ar,{tSrc:{value:null},uTexel:{value:new zt},uClamp:{value:40}}),this.upMat=x0(Er,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new zt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(P0(o/s,t/s)),this.up.push(P0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/h),b0(o,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,h=this.down[f].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,b0(o,this.upMat,this.up[f]),u=this.up[f].texture,l=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Tr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${as}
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
}`,Cr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${as}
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
  float e = texture2D(tExp, vec2(0.5)).r * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  // no lateral colour: chromatic fringing put red/orange edges on the lantern irons and the arch, so it is off
  vec3 col = fetch(uv, e);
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
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = texture2D(tHdr, uv).rgb * e + knee * uHalo * 9.0;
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
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
  outc *= fall;
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,Gr=`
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
}`;class qr{constructor(o,t){he(this,"merged");he(this,"ldr");he(this,"fxaa");he(this,"merge");he(this,"comp");this.merged=P0(o,t,{generateMipmaps:!0,minFilter:b1}),this.ldr=P0(o,t,{type:pa}),this.fxaa=x0(Gr,{tSrc:{value:null},uRes:{value:new zt(o,t)}}),this.merge=x0(Tr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new zt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Ut(0,0,0,0)},uGRes:{value:new zt(o,t)}}),this.comp=x0(Cr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new zt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:is.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:is.halo},uFringe:{value:is.fringe},uDistort:{value:is.distort},uAutoExp:{value:1},uSunUV:{value:new O},uSunCol:{value:new qe},uFlare:{value:1},uGlare:{value:new O},uWarm:Ie.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,h,u,l){const i=this.merge.uniforms;i.tDepth.value=h??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,b0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,b0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,b0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Ir=`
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
}`;class Rr{constructor(){he(this,"a",P0(1,1));he(this,"b",P0(1,1));he(this,"mat");he(this,"first",1);this.mat=x0(Ir,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new zt(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=n,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(a,s),this.first=0,b0(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const bt={segments:24,rectangles:8,mats:4,air:4};function To(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function mo(e){return{value:Array.from({length:e},()=>new Ut(0,0,0,0))}}function ls(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function _r(e){const o=ls(e,"section"),t=new Map;let a=0,s=0,r=0;for(const b of o.values()){t.set(b.id,ls(b.lanes,b.id+" lane")),ls(b.rectangles,b.id+" rectangle"),ls(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);a+=w.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}To("lane segments",a,bt.segments),To("rectangles",s,bt.rectangles),To("mats",r,bt.mats);const n=mo(bt.segments),h=mo(bt.segments),u=mo(bt.rectangles),l=mo(bt.rectangles),i=mo(bt.rectangles),f=mo(bt.mats),c={value:new Ut(0,0,0,0)};let v=0,p=0,d=0;for(const b of o.values()){const w=t.get(b.id);for(const g of[...w.keys()].sort()){const k=w.get(g);let P=0;for(let z=1;z<k.pts.length;z++){const[M,m]=k.pts[z-1],[A,E]=k.pts[z],W=Math.hypot(A-M,E-m);if(!(W>0&&Number.isFinite(W)&&k.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${z-1}`);n.value[v].set(M,m,A,E),h.value[v++].set(k.hw,k.front,P,k.kind),P+=W}}for(const g of b.rectangles)u.value[p].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),l.value[p].set(g.a0,g.a1,g.c0,g.c1),i.value[p++].set(g.kind,g.y,0,0);for(const g of b.mats)f.value[d].set(g.x,g.z,g.along,g.angle),c.value.setComponent(d++,g.across)}function x(b,w,g){var P,z;const k=(z=(P=t.get(b))==null?void 0:P.get(w))==null?void 0:z.pts;if(!(k!=null&&k[g])||!k[g+1])throw Error(`Missing paving axis ${b}/${w}/${g}`);return{value:new Ut(...k[g],...k[g+1])}}return{segment:x,uniforms:{uLaneA:n,uLaneB:h,uRectA:u,uRectB:l,uRectC:i,uMatA:f,uMatAcross:c}}}const Lr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${bt.air}]; uniform vec4 uAirB[${bt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${as}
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
  for (int i = 0; i < ${bt.air}; i++) {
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
  for (int i = 0; i < ${bt.air}; i++) {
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
}`;class Wr{constructor(o,t,a,s){he(this,"rt");he(this,"mat");he(this,"frame",0);he(this,"invVP",new o0);To("shaft air boxes",s.length,bt.air),this.rt=P0(o,t);const r=Array.from({length:bt.air},()=>new Ut),n=Array.from({length:bt.air},()=>new Ut);s.forEach((h,u)=>{r[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),n[u].set(h.ax,h.az,h.density,h.height)}),this.mat=x0(Lr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new o0},uCam:{value:new O},uSunDir:{value:new O},uSunColor:{value:new qe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=n,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,b0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Fr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${as}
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
}`;class jr{constructor(o,t,a){he(this,"rt");he(this,"mat");he(this,"frame",0);this.rt=P0(o,t),this.mat=x0(Fr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new o0},uProjInv:{value:new o0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,b0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Nr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Vr{constructor(o,t){he(this,"renderer");he(this,"sceneRT");he(this,"width",2);he(this,"height",2);he(this,"preset",io.balanced);he(this,"caps");he(this,"ao",null);he(this,"shafts",null);he(this,"ssr",null);he(this,"bloom");he(this,"exposure",new Rr);he(this,"comp");he(this,"debugMat",x0(Nr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));he(this,"airs",[]);he(this,"sun",null);he(this,"sunColor",new qe(1,1,1));he(this,"shaftGain",1);he(this,"flare",1);he(this,"glareWorld",null);he(this,"glareAmt",0);he(this,"glareV",new O);he(this,"hazeDensity",.03);he(this,"hazeScale",1.1);he(this,"preRender",[]);he(this,"debug",null);he(this,"fixedExposure",null);he(this,"viewEV",0);he(this,"sunUV",new O);he(this,"sunTmp",new O);he(this,"camera",null);he(this,"shaftResV",new zt(1,1));this.settings=t;const a=new y1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=M1,a.outputColorSpace=S1,a.shadowMap.enabled=!0,a.shadowMap.type=k1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ie.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(r*n)))*s;r=Math.max(2,Math.round(r*u)),n=Math.max(2,Math.round(n*u)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,f,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const r=new z1(o,t);r.type=P1,this.sceneRT=new Dn(o,t,{type:_s,format:Ga,count:2,samples:s,minFilter:Jo,magFilter:Jo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,p]=n(a.gtao==="half"?.5:1);this.ao=new Pr(v,p)}(f=this.shafts)==null||f.dispose();const[h,u]=n(a.rayScale);if(this.shafts=new Wr(h,u,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,p]=n(a.ssr==="half"?.5:1);this.ssr=new jr(v,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Dr(o,t),this.comp?this.comp.resize(o,t):this.comp=new qr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Ie.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,t,n,u),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,h,n,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,l,i,f,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,b0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new O(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),h=new O(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(a,t,r,h),u=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,h,u,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const S0=Math.PI/180;function Ur(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*S0,h=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*S0,u=(23.439-4e-7*s)*S0,l=Math.asin(Math.sin(u)*Math.sin(h)),i=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),c=((280.46061837+360.98564736629*s)%360+t)*S0-i,v=o*S0,p=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),d=Math.asin(p),x=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:d/S0,azimuth:(x/S0%360+360)%360}}function $r(e){const o=e.elevation*S0,t=e.azimuth*S0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Br(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*S0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Hr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Po={el:NaN,az:NaN},B0={el:NaN,az:NaN};function sn(e){const o=Hr[e],t=Ur(new Date(o.when),pr,vr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(B0.el)&&Number.isFinite(B0.az)&&(t.elevation=B0.el,t.azimuth=B0.az),Number.isFinite(Po.el)&&(t.elevation=Po.el),Number.isFinite(Po.az)&&(t.azimuth=Po.az);const a=$r(t),s=new O(a[0],a[1],a[2]).normalize(),r=Br(e==="golden"?Math.min(t.elevation,Ie.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new qe(r[0],r[1],r[2]);return Ie.uSunDir.value.copy(s),Ie.uSunColor.value.copy(n),Ie.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ie.uSkyHorizon.value.setRGB(...o.horizon),Ie.uSkyMid.value.setRGB(...o.mid),Ie.uSkyZenith.value.setRGB(...o.zenith),Ie.uSkyGlow.value.setRGB(...o.glow),Ie.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const Or=`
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
}`,Yr=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,an=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Or}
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
}`;function nn(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?an:an.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ia({vertexShader:Yr,fragmentShader:a,defines:t,uniforms:{uSunDir:Ie.uSunDir,uSunColor:Ie.uSunColor,uSkyHorizon:Ie.uSkyHorizon,uSkyMid:Ie.uSkyMid,uSkyGain:e?Ie.uSkyGain:{value:1},uExpTex:Ie.uExpTex,uSkyZenith:Ie.uSkyZenith,uSkyGlow:Ie.uSkyGlow,uSkyGround:Ie.uSkyGround,uSkyWarm:Ie.uSkyWarm,uDisc:{value:60}},side:T1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Xr{constructor(o){he(this,"dome");he(this,"cubeRT");he(this,"cubeCam");he(this,"capScene",new qa);he(this,"pmrem");he(this,"envRT",null);this.renderer=o;const t=new Oo(1,3);this.dome=new je(t,nn(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new je(t,nn(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new A1(128,{type:_s,generateMipmaps:!1}),this.cubeCam=new E1(.1,10,this.cubeRT),this.pmrem=new D1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class We{constructor(){he(this,"pos",[]);he(this,"nor",[]);he(this,"uv",[]);he(this,"idx",[]);he(this,"seeds",[]);he(this,"seed",0);he(this,"extra",{});he(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],l=r&&r[h]?r[h]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[h].push(l[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,h){const u=rn(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=this.vertex(o,u,r,n,h),c=this.vertex(t,u,r+l,n,h),v=this.vertex(a,u,r+l,n+i,h),p=this.vertex(s,u,r,n+i,h);this.tri(f,c,v),this.tri(f,v,p)}quadUV(o,t,a,s,r,n,h,u){const l=rn(o,t,s),i=this.vertex(o,l,r[0],r[1]),f=this.vertex(t,l,n[0],n[1]),c=this.vertex(a,l,h[0],h[1]),v=this.vertex(s,l,u[0],u[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,h,u){const l=-s,i=a,f=r/2,c=n/2,v=(g,k)=>[o+a*g+l*k,t+s*g+i*k],p=v(-f,-c),d=v(f,-c),x=v(f,c),b=v(-f,c),w=(g,k)=>this.quad([g[0],h,g[1]],[k[0],h,k[1]],[k[0],u,k[1]],[g[0],u,g[1]],0,h);w(d,p),w(x,d),w(b,x),w(p,b),this.quad([p[0],u,p[1]],[b[0],u,b[1]],[x[0],u,x[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const h=o.map(c=>new zt(c[0],c[1])),u=r.map(c=>c.map(v=>new zt(v[0],v[1]))),l=Ls.triangulateShape(h,u),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],p=n[c[1]],d=n[c[2]];(p[0]-v[0])*(d[1]-v[1])-(p[1]-v[1])*(d[0]-v[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new d0;o.setAttribute("position",new vt(this.pos,3)),o.setAttribute("normal",new vt(this.nor,3)),o.setAttribute("uv",new vt(this.uv,2)),o.setAttribute("aSeed",new vt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new vt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Tn(this.idx,1):new Cn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function rn(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2];let l=s*u-r*h,i=r*n-a*u,f=a*h-s*n;const c=Math.hypot(l,i,f)||1;return l/=c,i/=c,f/=c,[l,i,f]}const Kr=`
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
`,Zr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,cn=`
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
`;function $e(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new C1({...o,clearcoat:1}):new G1(o);return t.shadowSide=p0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Ie.uTime,a.uniforms.uWind=Ie.uWind,a.uniforms.uSunDir=Ie.uSunDir,a.uniforms.uSunColor=Ie.uSunColor,a.uniforms.uBounce=Ie.uBounce,a.uniforms.uProbeOn=Ie.uProbeOn,a.uniforms.uProbeA=Ie.uProbeA,a.uniforms.uProbeB=Ie.uProbeB,a.uniforms.uProbeC=Ie.uProbeC,a.uniforms.uProbeD=Ie.uProbeD,a.uniforms.uProbeOrigin=Ie.uProbeOrigin,a.uniforms.uProbeSize=Ie.uProbeSize,a.uniforms.uPcss=Ie.uPcss,a.uniforms.uFlash=Ie.uFlash,a.uniforms.uCoverA=Ie.uCoverA,a.uniforms.uCoverB=Ie.uCoverB,a.uniforms.uGroundBounce=Ie.uGroundBounce,a.uniforms.uSkyWarm=Ie.uSkyWarm,e.uniforms)for(const h of Object.keys(e.uniforms))a.uniforms[h]=e.uniforms[h];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Zr}
${e.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let s=a.fragmentShader;s=s.replace("#include <common>",`#include <common>
${Kr}
${e.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"";s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+cn:cn),s=s.replace("#include <opaque_fragment>",`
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
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Xe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Q0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function D(e,o,t){return o+(t-o)*e()}function Ge(e,o,t){const[a,s]=$t(e,o);return new O(a,t,s)}const qt=e=>[e.x,e.y,e.z];function pt(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),h=n.clone().cross(Math.abs(n.y)>.9?new O(1,0,0):new O(0,1,0)).normalize(),u=n.clone().cross(h),l=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,p,d]of[[o,a,-1],[t,s,1]]){const x=qt(n.clone().multiplyScalar(d)),b=e.vertex(qt(v),x,0,0),w=g=>e.vertex(qt(v.clone().addScaledVector(g,p)),x,g.dot(h)*p,g.dot(u)*p);e.tri(b,w(d>0?f:c),w(d>0?c:f))}e.quad(qt(o.clone().addScaledVector(f,a)),qt(o.clone().addScaledVector(c,a)),qt(t.clone().addScaledVector(c,s)),qt(t.clone().addScaledVector(f,s)))}}const _0=(e,o,t)=>new O(o*Math.cos(e),t,o*Math.sin(e));function ja(e,o,t,a){function s(u,l,i){t(u,l,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,p=c%2===0||o>=.75,d=.06+e()*.085,x=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,g=f+.18*e();p&&a(u.clone().lerp(l,c/10),v,d,x,b,w,g)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,l,i,f,c=0){for(let v=0;v<8;v++){const p=v*2.4+l,d=u.clone().add(_0(p,f*.58,i*(.34+e()*.31)));t(u,d,.017,.006,5);for(let x=0;x<5;x++){const b=p+x*.91-1.82,w=d.clone().add(_0(b,f*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,c)}}}function n(u,l,i,f){t(u,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),p=v.clone().add(_0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,p,.009,.004,4);for(let d=0;d<4;d++)s(p,p.clone().add(_0(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(u,l,i){t(u,l,.133,.085,9);for(const f of i)t(l,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(_0(f*2.4,.23+e()*.23,.04+e()*.2)),p=v.clone().add(_0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,p,.03,.013);for(let d=0;d<12;d++){const x=p.clone().add(_0(d*2.4,.52,e()*.83-.31));t(p,x,.014,.004,4);for(let b=0;b<6;b++)s(x,x.clone().add(_0(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:h}}const ln=new O(0,1,0),hs=(e,o,t)=>new O(o*Math.cos(e),t,o*Math.sin(e));function Qr(e,o){const t=new s0;t.name="W1-planting";let a=Xe(3090);const s=new We,r=new We,n=new We;function h(x,b,w,g,k,P,z,M=2){const m=hs(b+Math.PI/2,1,0),A=hs(b,w,k);s.seed=z;const E=m.clone().multiplyScalar(8e-4);let W=[x.clone().sub(E),x,x.clone().add(E)];for(let U=1;U<=M;U++){const j=U/M,R=x.clone().addScaledVector(A,j).addScaledVector(ln,-P*j*j),ae=g*(.035+.965*Math.sin(j*Math.PI)**.64),ie=R.clone().addScaledVector(ln,-.24*ae),Q=[ie.clone().addScaledVector(m,-ae),R,ie.clone().addScaledVector(m,ae)];for(let q=0;q<2;q++)s.quadUV(qt(W[q]),qt(Q[q]),qt(Q[q+1]),qt(W[q+1]),[q/2,(U-1)/M],[q/2,j],[(q+1)/2,j],[(q+1)/2,(U-1)/M]);W=Q}}const{climber:u,shrub:l,tree:i}=ja(()=>a(),o,(x,b,w,g,k)=>{if(pt(r,x,b,Math.max(w,.007),Math.max(g,.0035),k),k===5&&x.y<.69)for(let P=1;P<=6;P++)h(x.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(x,b,w,g,k,P,z)=>{const M=z>.7?.93:x.y>1.55?1.57:1.17;h(x,b,w*M,g*M,k,P*M,z)});for(let x=11.82;x<25.6;x+=.245+a()*.1)l(Ge(x,-1.31,.678),x,.59+.19*a(),.22);a=Xe(4094428816);for(const[x,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=Ge(x,-1.76,.67);for(let k=-2;k<=2;k++){const P=g.clone().lerp(Ge(x+k*.38,-1.68,.69+b),.62),z=Ge(x+k*.43,-1.73+a()*.14,.67+b+a()*.37);u(g,P,z,w)}}a=Xe(3092);for(let x=-3;x<=3;x++)u(Ge(28.25,-1.76,.68),Ge(28.25+x*.18,-1.8,1.46),Ge(28.25+x*.41,-1.69,1.87+.17*a()),.91);a=Xe(3685289768);for(const x of[19.13,23.93,24.33]){const b=Ge(x,-1.4,1.43+a()*.35);pt(r,Ge(x+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)h(b,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Xe(687629809);const f=Ge(7.5,-2.03,2.36);pt(n,Ge(7.26,-1.85,1.37),f,.165,.121,9);for(let x=0;x<17;x++){const b=x*2.4,w=f.clone().add(hs(b,.48,.71-x*.056));pt(r,f,w,.026,.015);for(let g=-8;g<=8;g++)h(w,b+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+a()*.31,.33+a()*.29,4)}a=Xe(2770714907);for(let x=6.57;x<8.82;x+=.31)l(Ge(x,-1.3,1.38),x,.19,.24,.81);a=Xe(724199201);const c=Ge(11.84,-1.65,1.31);pt(n,Ge(11.82,-1.54,.684),c,.14,.109,9);for(let x=0;x<19;x++){const b=x*2.4,w=.63+.15*a(),g=.95-.032*x;let k=c;for(let P=1;P<=20;P++){const z=P/20,M=c.clone().add(hs(b,w*z,g*z-.38*z*z));if(pt(r,k,M,.009,.007,3),P>=3)for(const m of[-1,1])h(M,b+m*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);k=M}}a=Xe(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Ge(x,-1.53,.68),x,(x<14?1.51:.91)+.39*a(),.35,x<13?.81:.91);a=Xe(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])l(Ge(x,-1.43,.68),x,1.39+a()*.38,.29);a=Xe(1925033327);const v=Ge(13.43,2.26,2.57);i(Ge(13.75,2.33,0),v,[Ge(13.04,2.37,3.15),Ge(13.79,2.13,2.96),Ge(13.39,1.76,3.34)]);const p=$e({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=p0;const d=new je(s.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[x,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const g=new je(b.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof je&&x.geometry.dispose();p.dispose()},t}const As=mt($t(0,0),[22.77,45.73]),co=(e,o=0)=>Y(As,e,-o);function N0(e,o){const[t,a]=Ke(As,e,o);return[t,-a]}const V0=e=>.85-.04*ss((e-2)/42,0,1),I0=[1.35,2.8],Go=I0[0]-.38,Es=e=>{const o=ss((1.56-e)/.56,0,1);return I0[0]-(I0[0]-Go)*o*o},jn=(e,o)=>lt(e)-.39*ss((o-1)/4.3,0,1);function Jr(e,o){const[t,a]=N0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=Vs(e,o);if(s>=Es(r)&&s<=I0[1]&&r>=1&&r<=5.3)return jn(s,r);if(s<=0&&Math.abs(r)<=1)return V0(t)}if(a<=1.85||y0(e,o)[0]<=2&&t<2)return V0(t)}}function ei(e,o){const[t,a]=N0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,h]=y0(e,o);return n<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,r]=Vs(e,o);return s<=.05&&Math.abs(r)<.76||s>Es(r)+.2&&s<I0[1]-.2&&r>.65&&r<5.05}const D0=.5,J0=g0.steps.end+.65;function ti(e,o){const t=[],a=([R,ae],ie)=>[R,ie,ae],s=(R,ae,ie)=>a(Y(e,R,ae),ie),r=(R,ae,ie)=>a(Y(o,R,ae),ie),n=g0.steps.width/2,h=g0.steps.risers[0],u=g0.steps.end,l=So.planter.ring,i=a(l[5],0),f=a(l[4],0),c=a(l[3],0),v=s(h,-n,0),p=s(u,-n,D0),d=s(J0,-n,D0),x=s(J0,n,D0),b=r(Qe.end,Qe.across[1],D0),w=r(Qe.end,1.05,D0),g=[-139.4,D0,99.8],k=[-141.1,0,99.8],P=s(J0+1.6,-n,0),z=(R,ae,ie,Q)=>t.push([R,ae,ie],[R,ie,Q]);z(v,p,g,i),t.push([i,g,f],[f,g,c]),t.push([c,g,w]),z(p,d,k,g),t.push([d,P,k],[k,w,g]);const M=a(z0(St,-1),lt(St)),m=34.18,A=a(z0(m,-1),lt(m)),E=a(z0(m,-1.45),0);t.push([k,M,w],[k,E,M],[M,E,A]),z(c,w,b,r(.62,Qe.across[1],0));const W=s(u,n,D0),U=s(J0,1.6,0);z(p,W,x,d),z(d,x,s(J0+1.6,n,0),P),z(W,x,U,s(h,n,0)),t.push([x,U,s(J0+1.6,n,0)]);const j=t.map(([R,ae,ie])=>{const Q=ae[0]-R[0],q=ae[2]-R[2],N=ie[0]-R[0],K=ie[2]-R[2],J=Q*K-q*N,ze=ae[1]-R[1],Te=ie[1]-R[1],Le=(q*Te-ze*K)/J,Je=(ze*N-Q*Te)/J,ht=Math.hypot(Le,1,Je),ut=[Le/ht,1/ht,Je/ht];return{a:R,b:ae,c:ie,dx:Q,dz:q,ex:N,ez:K,det:J,normal:ut}});return{height(R,ae){if(!(R<-146||R>-135||ae<87||ae>102))for(const{a:ie,b:Q,c:q,dx:N,dz:K,ex:J,ez:ze,det:Te}of j){const Le=((R-ie[0])*ze-(ae-ie[2])*J)/Te,Je=((ae-ie[2])*N-(R-ie[0])*K)/Te;if(Le>=-1e-8&&Je>=-1e-8&&Le+Je<=1+1e-8)return(1-Le-Je)*ie[1]+Le*Q[1]+Je*q[1]}},draw(R){for(const{a:ae,b:ie,c:Q,det:q,normal:N}of j){const K=J=>R.vertex(J,N,J[0],J[2]);R.tri(K(ae),K(q<0?ie:Q),K(q<0?Q:ie))}}}}const ea=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],oi=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],si=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ai=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Nn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],ni=oi;function hn(e){const[o,t,a,s]=O1(e);return(r,n,h=0)=>{if(r<o-h||r>a+h||n<t-h||n>s+h)return!1;if(T0(r,n,e))return!0;if(h>0){for(let u=0,l=e.length-1;u<e.length;l=u++)if(In(r,n,...e[l],...e[u])<h)return!0}return!1}}function Vn(e){const o=e.water,t=Ls.area(o.map(([s,r])=>new zt(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[h,u]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return h===s&&u===r||l===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:hn(a),apron:hn(e.deck)}}const Us=Vn({id:"north",centre:[-176.66,20.09],water:ni,deck:si,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),$s=Vn({id:"middle",centre:[-128.57,91.95],water:ai,deck:Nn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),ri=Us.wet,ii=$s.wet;function xa(e,o){return Us.apron(e,o)||$s.apron(e,o)}function Un(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function ci(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=Un(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let ta;const $n=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Bn(){if(ta)return ta;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=Un(o);for(const[n,h,u,l]of[[0,-189,8,Us],[1024,-141,80,$s]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-h*t,-u*t),o.lineJoin="round",!n){const i=Ba.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of Ba.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,p]of c)o.lineTo(v,p);s(f.width,"#400000")}}}ci(o,l),o.restore()}const r=new Ws(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Jo,ta=r,r}const[oa,fn]=_t.gateway.points,$o=mt(_t.lane.from,[_t.lane.to[0]-_t.lane.from[0],_t.lane.to[1]-_t.lane.from[1]]),Zo=mt(oa,[fn[0]-oa[0],fn[1]-oa[1]]),Hn=-Ke(Zo,$o.ox,$o.oz)[1]/(Zo.cx*$o.ax+Zo.cz*$o.az),At=mt(Y($o,Hn,0),[Zo.cx,Zo.cz]),kt=mt(i0.foot,[i0.toward[0]-i0.foot[0],i0.toward[1]-i0.foot[1]]),He=.6,Vt=i0.end,O0=i0.risers,{foot:sa,toward:un}=g0.steps,ns=mt(sa,[un[0]-sa[0],un[1]-sa[1]]),r0=mt(Qo.axis.origin,Qo.axis.along),Na={id:"elena-south",name:"Calle Elena (south)",pts:[Qo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},t0=mt(Qe.foot,[Qe.toward[0]-Qe.foot[0],Qe.toward[1]-Qe.foot[1]]),On=ti(ns,t0),Va=15.8,Co=[-154.45,99.4],Ds=Y(t0,Va,0),wt=mt(Co,[Ds[0]-Co[0],Ds[1]-Co[1]]),Kt=Math.hypot(Ds[0]-Co[0],Ds[1]-Co[1]),Yn={id:"eva-west",name:"Calle Eva",pts:[Na.pts[3],Qe.foot,Y(t0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Xn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Co],hw:.85,front:2.3,walk:[0,99],kind:2},u0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[_t.lane.from,_t.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Na,Xn,Yn],Me=mt(Rt.frame.origin,Rt.frame.along),Yt=Rt.frame.length,Ce=Rt.frame.halfWidth,ye=Rt.level.rise,G0=ye+2.65,k0=.087,ts=.94,po=.94,qo=Rt.doors.map(e=>{const o=Math.max(e.along,Rt.level.rampLength+po+.26+e.width/2),t=e.width/2+.26+po/2;return{...e,along:o,bays:[o-t,o+t]}});function ba(e,o,t=0){return Math.abs(o)<=Ce+ts-t&&qo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<po/2-t))}const fs=Fo.points.map(([e,o])=>Ke(Me,e,o)),xt={a0:Yt,a1:(fs[0][0]+fs[1][0])/2,hw:Math.abs(fs[0][1]-fs[1][1])/2},li={a0:-1.6},Tt={a0:xt.a1,a1:xt.a1+5,hw:1.7,path:.95},yt=mt([-170.75,68.45],[.3,.954]),n0=1.15,Nt=7.4,ct=1.45,f0=He+2.85,ya=[-176.66,20.09],Ma=[-128.57,91.95],hi=-.16,Fe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},jt=[{id:"walk-apron",f:Me,a0:li.a0,a1:.02,c0:-Ce,c1:Ce,kind:1,y:0},{id:"walkway",f:Me,a0:0,a1:Yt,c0:-Ce,c1:Ce,kind:2,y:ye},{id:"walk-court",f:Me,a0:xt.a0,a1:xt.a1,c0:-xt.hw,c1:xt.hw,kind:2,y:ye},{id:"miguel",f:yt,a0:0,a1:Nt,c0:-ct,c1:ct,kind:2,y:He},{id:"junction",f:mt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Me,a0:Tt.a0,a1:Tt.a1-.5,c0:-.95,c1:Tt.path,kind:1,y:ye},{id:"miguel-return",f:wt,a0:-.25,a1:Kt,c0:-1.27,c1:1.27,kind:2,y:He}];function fi(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Rt.level;return o>t[0]?Math.min(1,e/a)*ye:ye*s.filter(r=>e>=r).length/s.length}function ui(e,o){return e<0?0:e>=Qe.end?.5+(He-.5)*Math.min(1,(e-Qe.end)/(Va-Qe.end)):o>=Qe.across[0]&&o<=Qe.across[1]?.5*Qe.risers.filter(t=>e>=t).length/Qe.risers.length:.5*e/Qe.end}function Kn(e,o){const t=or(e,o);if(t!==void 0)return t;const a=Q1(e,o);if(a!==void 0)return a;const s=ir(e,o);if(s!==void 0)return s;const r=Jr(e,o);if(r!==void 0)return r;const[n,h]=Ke(Me,e,o);if(n>=0&&n<=Yt&&Math.abs(h)<=Ce)return fi(n,h);if(ba(n,h))return ye+k0;if(n>Yt&&n<=xt.a1&&Math.abs(h)<=xt.hw||n>xt.a1&&n<=Tt.a1+.3&&Math.abs(h)<=Tt.hw+.3)return ye;const[u,l]=Ke(ns,e,o);if(u>=0&&u<=g0.steps.end&&Math.abs(l)<=g0.steps.width/2)return D0*g0.steps.risers.filter(g=>u>=g).length/g0.steps.count;const i=On.height(e,o);if(i!==void 0)return i;const[f,c]=Ke(kt,e,o);if(f>0&&Math.abs(c)<2.2)return f>=Vt?He:c>=i0.across[0]?He*O0.filter(g=>f>=g).length/O0.length:He*f/Vt;const[v,p]=Ke(t0,e,o);if(v>=0&&v<Va+1.1&&Math.abs(p)<1.1)return ui(v,p);const[d,x]=Ke(wt,e,o);if(d>-.5&&d<=Kt&&Math.abs(x)<1.4)return He;const[b,w]=Ke(yt,e,o);return b>-1&&b<Nt+1&&Math.abs(w)<2||Y0(Xn,e,o).d<2?He:0}function Y0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],h=e.pts[r+1],u=h[0]-n[0],l=h[1]-n[1],i=Math.hypot(u,l);let f=((o-n[0])*u+(t-n[1])*l)/(i*i);f=Math.max(0,Math.min(1,f));const c=n[0]+u*f,v=n[1]+l*f,p=Math.hypot(o-c,t-v);p<a.d&&(a={d:p,s:s+f*i,side:Math.sign(u*(t-n[1])-l*(o-n[0]))}),s+=i}return a}function Ot(e,o,t,a=0){const[s,r]=Ke(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function gt(e,o,t,a,s){return[Y(e,o,a),Y(e,t,a),Y(e,t,s),Y(e,o,s)]}function di(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],h=r[1]-s[1],u=Math.hypot(n,h),l=n/u,i=h/u,f=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+f,s[1]-i*v+c],[r[0]+l*v+f,r[1]+i*v+c],[r[0]+l*v-f,r[1]+i*v-c],[s[0]-l*v-f,s[1]-i*v-c]]),a>0){const p=[];for(let d=0;d<16;d++){const x=d/16*Math.PI*2;p.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(p)}}return t}function c0(e,o,t,a){const s=o.map(([r,n,h])=>[r,a??n-t,h]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function Ts(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(c[p],c[d],v[d],v[p])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[h,u,l,i]=o[t];e.quad(h,u,l,i)}function dn(e,o){Ts(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function Sa(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((f,c)=>{const v=f[0],p=f.at(-1);p&&v[0]===p[0]&&v[1]===p[1]&&(f=f.slice(0,-1));const d=Ss(f);if(!d)throw Error("Empty wall contour");return d>0==(c===0)?f:[...f].reverse()}),h=([f,c],v)=>{const[p,d]=Y(o,f,v);return[p,c,d]},u=n.map(f=>f.map(([c,v])=>new zt(c,v))),l=Ls.triangulateShape(u[0],u.slice(1)),i=n.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const p of i)e.vertex(h(p,f<0?t:a),v,...p);for(const[p,d,x]of l)f>0?e.tri(c+p,c+d,c+x):e.tri(c+p,c+x,c+d)}for(const f of n)f.forEach((c,v)=>{const p=f[(v+1)%f.length];e.quad(h(c,t),h(p,t),h(p,a),h(c,a))})}const pi=()=>$e({key:"eva-mat",surface:`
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
}`}),vi=()=>$e({key:"eva-cover",surface:`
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
}`});function Zn(e,o,t){const a=Xe(2708),s=e($e({key:"eva-leaf",params:{side:p0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new O(0,1,0),h=m=>m.toArray();function u(m,A,E,W=E*.65){W=Math.max(W,.0035);const U=A.clone().sub(m).normalize(),j=U.clone().cross(Math.abs(U.y)>.96?new O(1,0,0):n).normalize(),R=U.clone().cross(j),ae=E>.036?8:3;let ie=m.clone().addScaledVector(j,E),Q=A.clone().addScaledVector(j,W);for(let q=1;q<=ae;q++){const N=Math.PI*2*q/ae,K=j.clone().multiplyScalar(Math.cos(N)).addScaledVector(R,Math.sin(N)),J=m.clone().addScaledVector(K,E),ze=A.clone().addScaledVector(K,W);r.quad(h(ie),h(J),h(ze),h(Q)),E>.024&&(r.quad(h(m),h(J),h(J),h(ie)),r.quad(h(A),h(Q),h(Q),h(ze))),ie=J,Q=ze}}function l(m,A,E,W,U,j=0,R=a,ae=1){if(E<.001)return;const ie=Math.cos(A),Q=Math.sin(A),q=m.clone().add(new O(ie*E,W,Q*E*ae)),N=m.clone().lerp(q,.49);N.y+=E*.21,s.seed=j+R();for(const K of[-1,1]){const J=N.clone().add(new O(Q*U*K,-U*.38,-ie*U*K*ae)),ze=m.clone().lerp(q,.81).add(new O(Q*U*K*.66,E*.08,-ie*U*K*ae*.66));s.quadUV(h(m),h(J),h(ze),h(q),[.5,0],[.5+K*.5,.48],[.5+K*.33,.81],[.5,1])}}function i(m,A,E,W=0,U=1){const j=a()*6;for(let R=0;R<E;R++){const ae=A*(.51+.6*a());l(m,j+R*2.4,ae,ae*(a()*1.9-.96),ae*(W?.43:.24),W,a,U)}}function f(m,A,E,W,U=0){const j=r.idx.length,R=s.idx.length;for(let ae=0;ae<W*(.55+t*.45);ae++){const ie=ae*2.4,Q=E*Math.sqrt(a()),q=m.clone().add(new O(Math.cos(ie)*Q,A*(.5+a()*.51),Math.sin(ie)*Q));u(m,q,.009,.003);for(let N=1;N<=3;N++)i(m.clone().lerp(q,N/3),.089+E*.13,6);U&&a()<.23&&i(q,.048,7,U)}m.x>Go-E-.12&&m.x<I0[1]+E+.12&&m.z>1&&(r.idx.length=j,s.idx.length=R)}for(const[m,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=m;E<A;E+=.14)f(new O(E,lt(E)+.05,1.31),.35+a()*.059,.137,9);for(let E=m+.51;E<A;E+=1.26+a()*.75)f(new O(E,lt(E)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[m,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=m;E<A;E+=.26)f(new O(E,m>32?.66:lt(m)+.26,m>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(m,A,E,W,U){const j=m.clone().add(new O(Math.cos(A)*E,E*(.31+a()),Math.sin(A)*E));if(m.x<22?(W===3&&(j.y+=.76*E),j.z=Math.max(-1.24,Math.min(j.y<2.98?-.99:.72,j.z))):j.z=Math.max(-3.19,Math.min(-2.28,j.z)),U>.035){const R=m.clone().lerp(j,.43);R.y-=.09*E,R.x+=.11*E*Math.sin(A),u(m,R,U,U*.83),u(R,j,U*.83,U*.64)}else u(m,j,U,U*.64);if(W)for(let R=0;R<3;R++)c(j,A+R*2.1+a(),E*.66,W-1,U*.56);else{const R=m.x<22?.315:.263;for(let ae=0;ae<4;ae++)i(m.clone().lerp(j,.25*(ae+1)),R,9)}}const v=new O(31.47,.82,-3.05),p=e(o.pot);for(let m=0;m<20;m++){const A=(E,W,U)=>[v.x+Math.cos(E*Math.PI/10)*W,U,v.z+Math.sin(E*Math.PI/10)*W];p.quad(A(m,.18,.82),A(m,.265,1.24),A(m+1,.265,1.24),A(m+1,.18,.82)),p.quad(A(m,.27,1.19),A(m,.27,1.26),A(m+1,.27,1.26),A(m+1,.27,1.19)),e(o.soil).quad(A(m,0,1.24),A(m+1,.27,1.24),A(m+1,.27,1.24),A(m,.27,1.24))}const d=new O(31.31,2.14,-2.91);u(v,d,.042);for(let m=0;m<8;m++)c(d,m*2.4,.23+.03*m,1,.018);f(new O(31.47,1.21,-3.05),.32,.21,14);const x=new O(17.34,.87,-1.31),b=new O(17.04,2.73,-1.03),w=new O(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let m=0;m<12;m++){let A=function(E,W){const[U,j]=g[E],R=W*Math.PI/6;return h(U.clone().add(new O(Math.cos(R)*j,0,Math.sin(R)*j)))};for(let E=1;E<g.length;E++)r.quad(A(E-1,m),A(E,m),A(E,m+1),A(E-1,m+1));r.quad(h(b),A(4,m+1),A(4,m+1),A(4,m))}for(const m of[-1,1]){const A=w.clone().lerp(b,m<0?.39:.68),E=A.clone().add(new O(m*.24,.32,.055)),W=E.clone().add(new O(m*.46,.43,.19));u(A,E,.069,.054),u(E,W,.057,.039),c(W,m<0?2.7:.31,.58,2,.039)}for(let m=0;m<12;m++)c(b,m*2.4,.32+a()*.2,2,.028);for(let m=0;m<6;m++)c(b,m*1.04,.73+a()*.36,3,.081);for(let m=0;m<5;m++){const A=new O(8.97+a()*.77,.83,-2.98+a()*.5),E=A.clone().add(new O(a()*.48-.24,1.1+a(),a()*.54-.27));u(A,E,.094,.063);for(let W=0;W<9;W++){const U=.5+m*.82+W*Math.PI+.24*a(),j=E.clone().add(new O(Math.cos(U)*a()*.83,.32+a()*.76,Math.sin(U)*a()*.87));u(E,j,.03,.015);const R=.29+a()*.73,ae=.53+a()*.91,ie=.213+a()*.14;s.seed=.18+a()*.77;const Q=Math.cos(U),q=Math.sin(U);for(const N of[-1,1]){let K=j,J=j.clone().add(new O(q*.005*N,0,-Q*.005*N));for(let ze=1;ze<=9;ze++){const Te=ze/9,Le=ie*Math.pow(Math.sin(Math.PI*Te),.56),Je=.24*Math.sin(Te*Math.PI),ht=j.clone().add(new O(Q*R*Te,ae*Te+Je,q*R*Te)),ut=ht.clone().add(new O(q*Le*N,-Le*(.35+.27*Math.sin(Te*11+m)),-Q*Le*N)),at=(ze-1)/9;if(ze===1||ze===9||(W+3*m+ze*2+N)%13!==0)s.quadUV(h(K),h(ht),h(ut),h(J),[.5,at],[.5,Te],[.5+.5*N,Te],[.5+.5*N,at]);else{const et=J.clone().lerp(ut,.8);s.quadUV(h(K),h(ht),h(et),h(J),[.5,at],[.5,Te],[.5+.5*N,Te],[.5+.5*N,at])}K=ht,J=ut}}}}const k=Xe(2706);function P(m){let A=m;const E=3+Math.floor(k()*5);for(let W=0;W<E;W++){const U=A.clone().add(new O(k()*.13-.065,-.108,-.027));u(A,U,.008,.006);for(let j=0;j<6;j++){const R=.086+k()*.105;l(U,j*2.4+W,R,R*(k()-.72),R*.32,0,k)}A=U}}function z(m,A,E,W,U=1){const j=(ae,ie,Q,q=0)=>i(ae,ie,Q,q,U),R=m.clone().lerp(A,.68);m.x>33&&R.set(34.25,2.98,-2.12),R.x-=.16,u(m,R,.032),u(R,A,.024);for(let ae=0;ae<6;ae++){const ie=.28+.12*ae,Q=m.clone().lerp(R,ie),q=ae%2?1:-1,N=Q.clone().add(new O((.09+a()*.21)*q,.21+a()*.19,(m.z>0?-.06:.06)*U));for(let K=1;K<=3;K++){const J=Q.clone().lerp(N,K/4),ze=J.clone().add(new O(q*(.06+.17*a()),a()*.29-.095,(m.z>0?-1:1)*.085*U));u(J,ze,.005,.002),j(ze,.165,6),W&&ae>2&&a()<.42&&j(ze,.065,6,W)}u(Q,N,.009),j(N,.177,9),j(Q,.126,6)}for(const ae of[-1,1]){let ie=A;for(let Q=1;Q<=12;Q++){const q=A.clone().addScaledVector(E,Q*ae/12);q.y+=.13*Math.sin(Q*.75)+.16*Math.sin(Q*.49+m.x)-.095*a(),u(ie,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&Q%2===0&&P(q);for(let N=0;N<6;N++){const K=q.clone().add(new O(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*U));u(q,K,.004),j(K,.194,8),j(q.clone().lerp(K,.49),.154,5),W&&a()<.71&&j(K,.099,9,W)}ie=q}}}for(const[m,A,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new O(m,lt(m),A),new O(m,lt(m)+2.06,A-.04),new O(m===16.63?1.34:m===22?1.02:1.81,0,0),E);z(new O(27.6,.94,.94),new O(27.6,2.78,.935),new O(.78,0,0),1,.165),z(new O(28.87,.86,-1.22),new O(28.68,3.68,-1.19),new O(1.49,0,0),1),z(new O(33.73,.66,-2.05),new O(34.33,3.38,-.89),new O(0,0,1.32),1),z(new O(11.27,.77,-5.43),new O(11.24,2.67,-4.58),new O(0,0,1.68),1),z(new O(24.05,.63,1.69),new O(24.09,2.74,2.16),new O(0,0,.94),1);for(let m=32.2;m<34.1;m+=.13){const A=new O(m,.68,-2.03);for(let E=0;E<13;E++)l(A,E*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let m=16.58;m<20.63;m+=.3){const A=new O(m,lt(16.3)+.295,-1.13);for(let E=0;E<9;E++)l(A,E*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const m of[18.52,20.86]){const A=new O(m,.65,4.1);u(A,A.clone().addScaledVector(n,2.54),.048);for(let E=0;E<10;E++)f(A.clone().addScaledVector(n,.236*E),.36,E>7?.12:.23,13)}const M=new O(17.86,3.17,3.82);u(new O(18,.65,3.82),M,.103,.082);for(let m=0;m<14;m++){const A=m*2.4,E=Math.cos(A),W=Math.sin(A);let U=M;for(let j=1;j<=17;j++){const R=j/17,ae=M.clone().add(new O(E*R*1.43,2.37*R-(1.1+m*.128)*R*R,W*R*1.43));u(U,ae,.013*(1-R*.8));for(const ie of[-1,1])l(ae,A+ie*1.24,.38*Math.sin(Math.PI*R)+.04,-.215*R,.032);U=ae}}for(const m of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new O(m,lt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const m of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)f(new O(m,lt(m)+.05,1.47+A*.125),.25+a()*.13,.092,7)}const mi=`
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
`,[gi,us]=Do,wi=`
  vec2 offsetMP=wp.xz-vec2(${we(j0.ox)},${we(j0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${we(j0.ax)},${we(j0.az)})),
               dot(offsetMP,vec2(${we(j0.cx)},${we(j0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${we(Ao.paving.along[0])} && mp.x<${we(Do[0].a)} &&
       mp.y>=${we(Ao.paving.across[0])} && mp.y<=${we(Ao.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Do.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${we(e)} && mp.x<${we(o)}) bounds=mix(vec2(${we(t)},${we(s)}),vec2(${we(a)},${we(r)}),(mp.x-${we(e)})/${we(o-e)});`).join("")}
    bool apron=mp.x>=${we(Qs.along[0])} && mp.x<${we(Qs.along[1])} && mp.y<${we(Qs.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${we(ma.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${we(us.a)} && mp.x<${we(us.b)})
        right=mix(${we(gi.s)},right,smoothstep(${we(us.a)},${we(us.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${we(ma.columns)}*pitch/(right-bounds.x),mp.x-${we(Do[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,xi=new Ut(Me.ox,Me.oz,Me.ax,Me.az),Qn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function pn(e=new qe(1,1,1),o="stucco"){return $e({key:o,uniforms:{uTint:{value:e},uWalkF:{value:xi},uStains:Ie.uStains},surface:Qn+`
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
}`})}function bi(){const{risers:e,stepAcross:o}=Rt.level;return $e({key:"painted",surface:Qn+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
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

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${we(Me.ax)},${we(Me.az)});
  vec2 rel = wp.xz - vec2(${we(Me.ox)},${we(Me.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${we(e[1]-e[0])};
  float rise = ${we(ye/e.length)};
  float indexStep = floor((along - ${we(e[0])}) / pitch + .5);
  float lip = along - (${we(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${we(e.length)}
      && across > ${we(o[0])} && across < ${we(o[1])}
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
  return s;
}`})}const Jn=`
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
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  float wear=fbm2(local*9.);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
`;function yi(e){return $e({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Bn()}},surface:Jn+Rn+K1+`
uniform vec4 uLaneA[${bt.segments}]; uniform vec4 uLaneB[${bt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${bt.rectangles}]; uniform vec4 uRectB[${bt.rectangles}]; uniform vec4 uRectC[${bt.rectangles}];
uniform vec4 uMatA[${bt.mats}];
${$n}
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
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${bt.segments}; i++) {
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
  for (int i = 0; i < ${bt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${we(Me.ox)},${we(Me.oz)})) < 0.01;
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
    kind=eva.x<${we(tt.ramp.end)} && eva.y>=${we(tt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${we(tt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${we(Xt.miguelInset)};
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
    float pitch = upperEva ? ${we(tt.ramp.pitch)} : 0.42;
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
      vec3 jc=junctionClay(tileP-seedOffset,pitch,jr,jh);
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
      bool ramp=w1.x<${we(Xt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${we(Xt.aggregate)} : 0.115;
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
    // IMG_2262/2355 show a single iron channel at the stair foot.
    // Keep its frame and slots on the same surface as the sloping paving.
    if(foot && abs(verge.x)<.074 && verge.y> -1.055 && verge.y<.75) {
      float rib=abs(fract(verge.y/.031)-.5);
      float slot=(1.-smoothstep(.23,.34,rib))*(1.-smoothstep(.048,.057,abs(verge.x)));
      slot=mix(.42,slot,resolved(.04));
      float rim=smoothstep(.056,.061,abs(verge.x))*(1.-smoothstep(.065,.072,abs(verge.x)));
      float seam=1.-smoothstep(.001,.004,abs(fract(verge.y/.465)-.5)*.465);
      c=vec3(.17,.102,.074)*(.68+.55*grit+.65*rim)*(1.-.94*slot)*(1.-.8*seam);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      c+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      rough=.74;
      h=-.001-.002*slot;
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
  for (int i = 0; i < ${bt.mats}; i++) {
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
  ${mi}
  ${wi}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Mi(e="terracotta"){return $e({key:e,surface:Jn+`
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
}`})}function Si(){return $e({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function ki(){return $e({key:"roof",surface:`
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
}`})}function ds(e=new qe(.28,.14,.07),o="timber"){return $e({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${we(ye+k0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ka(e,o){return $e({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function zi(){return $e({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Pi(){const e=$e({key:"awning",surface:`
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
}`});return e.side=p0,e}function aa(e="leaves",o=.55){const t=$e({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  ${e==="fronds"?`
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
}`});return t.side=p0,t}function za(e=new qe(.2,.15,.11),o="bark"){return $e({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Ai(){return $e({key:"pot",surface:`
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
}`})}function Cs(e=null,o=new qe(.78,.78,.74),t="ceramic"){return $e({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ei(){return $e({key:"coping",surface:`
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
}`})}function Di(){return $e({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Ti(){return $e({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ci(){return $e({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Gi({centre:e,depths:o,steps:t}){return $e({key:"water",uniforms:{uBasin:{value:new Ut(...e,...o)},uFlight:{value:t?new Ut(...t.start,...t.forward):new Ut},uBend:{value:new O(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function qi(){return $e({key:"pooltile",physical:!0,surface:`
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
}`})}function vn(e=6){return $e({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ii(){const e=$e({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=p0,e}function go(e,o){return $e({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ri(){return $e({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${we(Me.ox)},${we(Me.oz)});
  vec2 axis = vec2(${we(Me.ax)},${we(Me.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${we(qo.find(e=>e.side>0).bays[1])}
                          : ${we(qo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${we(Ce+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${we(ye+k0+.019)}) < .002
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
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function _i(){return $e({key:"soilmound",surface:`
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
}`})}function Li(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Ts(o(a),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,c,v,p,d,x){const b=i-c/2,w=i+c/2,g=(z,M,m,A,E,W,U)=>t(z,M,m,f+(d>0?A:-E),f+(d>0?E:-A),v+W,v+U),k=x==="gate";k||g(e.glass,b,w,0,.035,0,p);for(const z of[b-.06,w])g(a,z,z+.06,-.012,k?.11:.122,-.04,p+.065);if(g(a,b-.09,w+.09,0,.11,p,p+.085),g(e.terracotta,b-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let z=b;z<=w;z+=.106)g(s,z,z+.016,.118,.134,0,p);for(const z of[0,.19,p*.53,p-.18,p-.025])g(s,b,w,.104,.126,z,z+.024);for(const z of[b,w-.032])g(s,z,z+.032,.035,.14,0,p);g(r,i-.024,i+.024,.034,.06,0,p);return}const P=Math.ceil(c/.088);for(let z=0;z<P;z++){const M=b+z*c/P;g(z%5===1?e.timberBench:r,M,M+c/P-.003,.034,.063,.01,p)}for(const z of[b,i-.024,w-.048])g(r,z,z+.048,.06,.081,0,p);if(k){for(const z of[.01,p-.13])g(r,b,w,.064,.085,z,z+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let z=.07;z<p-.06;z+=.06)g(r,b+.04,w-.04,.061,.09,z,z+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,f,c-.22,c+.108,6.18,6.36),t(a,i,f,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Ts(o(a),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,p=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,p,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,p,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,f,.947,1.08,.41,.91),t(a,i,f,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(s,i,i+.02,f,f+.02,2.58,2.89);const h=ka(new qe(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=vi();u.name="cast-lid";const l=o(u);for(let i=0;i<48;i++){let f=function(p,d){const x=29.99+Math.cos(p)*.192;return[x,lt(x)+d,-.63+Math.sin(p)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const p of[1,-1]){const d=p>0?.004:-.01,x=[0,p,0],b=l.vertex([29.99,lt(29.99)+d,-.63],x,0,0),w=g=>l.vertex(f(g,d),x,.192*Math.cos(g),.192*Math.sin(g));l.tri(b,w(p>0?v:c),w(p>0?c:v))}l.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,Go,1.06],[I0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const p=Math.min(f,v+.54);t(a,v,p,c-.06,c+.06,.21,lt(v)+.114),t(a,v,p,c-.049,c+.049,lt(v)+.112,lt(v)+.124)}for(const i of[.45,26.08]){const f=lt(i);for(let c=0;c<57;c++)t(h,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(h,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=lt(i)+(i<4?.075:.007);t(h,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(h,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let p=-5;p<=5;p++){const d=i+p*c*.075;t(h,d-.004,d+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=lt(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let p=0;p<9;p++){const d=.18-.017*p;t(s,i-d,i+d,f-d,f+d,c+v+.086+p*.02,c+v+.106+p*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const e1=()=>$e({key:"eva-pressed-clay",surface:X1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${we(tt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${we(tt.face.porch)};
  bool tread=face==${we(tt.face.tread)};
  float approach=smoothstep(${we(tt.blendStart)},${we(tt.end)},uv.x);
  float pitch=(porch||tread)?${we(tt.porch.pitch)}:${we(tt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${we(tt.porch.halfJoint)}:mix(${we(tt.clay.halfJoint)},${we(tt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${we(tt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),t1=()=>$e({key:"eva-lime",surface:`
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
}`}),o1=()=>$e({key:"eva-earth",surface:`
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
}`});function Wi(e,o=1,t=!0){const a=new s0;a.name="W2",a.position.set(Et.ox,0,Et.oz),a.rotation.y=Math.atan2(-Et.az,Et.ax);const s=e1(),r=t1(),n=o1(),h=new Map;function u(M){return h.has(M)||h.set(M,new We),h.get(M)}function l(M,m,A,E,W,U,j){u(M).box(m,U,E,A,j,W)}function i(M,m,A,E,W,U=0,j=!1){const R=[m,...Vo.filter(ie=>ie>m&&ie<A),A];function ae(ie,Q){return[ie,lt(ie)+U,Q+(j?Qt(ie):0)]}for(let ie=1;ie<R.length;ie++){const Q=R[ie-1],q=R[ie];u(M).quadUV(ae(Q,E),ae(Q,W),ae(q,W),ae(q,E),[Q,E],[Q,W],[q,W],[q,E])}}let f=0;for(const M of tt.drains)i(s,f,M-tt.drainHalfWidth,-1,1),i(e.ironBlack,M-tt.drainHalfWidth,M+tt.drainHalfWidth,-1,1),f=M+tt.drainHalfWidth;i(s,f,St,-1,1,0,!0);const c=M=>{const[m,A]=Ke(Et,...Y(t0,tt.ramp.end,-M));return[m,.5,A]};u(s).quadUV([St,lt(St),Qt(St)-1],[St,lt(St),Qt(St)+1],c(1.05),c(-1.05),[St,-1],[St,1],[St+tt.gate-tt.ramp.end,1.05],[St+tt.gate-tt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[M,m,A]of[[0,Go,3.6],[I0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,M,m,1,A,.06);for(const[M,m,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,M,m,1,A);for(const E of[M-.11,m])l(r,E,E+.11,1.1,A,.25,lt(E)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,lt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(M,m,A,E,W=2){l(r,M,m,A,E,0,lt((M+m)/2)+W)}v(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])v(M,M+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,m]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,M,m,-1.5,-1,0,lt(M)+.29);const E=lt(M)+.29;l(n,M+.066,m-.066,-1.5+.01,-1.078,E,E+.022),l(r,M,m,-1.078,-.992,E,E+.067);for(const W of[M,m-.066])l(r,W,W+.066,-1.5,-1.078,E,E+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(M,m,A,E,W,U,j=tt.face.tread){const R=u(e.terracotta),ae=[[M,U,A],[M,U,E],[m,U,E],[m,U,A]],ie=ae.map(([q,,N])=>[q,W,N]);R.quad(ie[3],ie[2],ie[1],ie[0]);for(let q=0;q<4;q++){const N=(q+1)%4;R.quad(ie[q],ie[N],ae[N],ae[q])}const Q=u(s);Q.seed=j,Q.quadUV([M,U,A],[M,U,E],[m,U,E],[m,U,A],[M,A],[M,E],[m,E],[m,A]),Q.seed=tt.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,tt.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const d=(M,m)=>[M,lt(M)+m,Qt(M)-1],x=(M,m)=>[[30.82,m,-1.8],d(30.82,M),d(32,M),[32,m,-1.8]];c0(u(e.painted),x(0,.805),0,.32);const b=pi();b.name="porch-mat",c0(u(b),x(.015,.82),.015);for(const[M,m,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(U,j)=>[U,lt(U),j],W=U=>Qt(U)-1;u(s).quadUV(E(M,A),E(M,W(M)),E(m,W(m)),E(m,A),[M,A-Qt(M)],[M,-1],[m,-1],[m,A-Qt(m)])}function w(M,m,A,E,W,U){const j=(R,ae)=>[R,lt(R)+W,ae];c0(u(U),[j(M,E),j(M,Qt(M)-1-A),j(m,Qt(m)-1-A),j(m,E)],0,.25)}const g=34.18,k=(M,m)=>[M,lt(M)+.19,m];w(32.08,g-.08,0,-2.27,.17,r),c0(u(n),[k(32.08,-2.27),k(32.08,Qt(32.08)-1.081),k(g-.08,Qt(g-.08)-1.081),k(g-.08,-2.27)],.02);for(const M of[32,g-.08])w(M,M+.08,0,-2.27,.24,r);const P=(M,m)=>[M,lt(M)+.24,Qt(M)-1-m];c0(u(r),[P(32.08,.081),P(32.08,0),P(g-.08,0),P(g-.08,.081)],.07),w(g,St,0,-1.96,.17,r),v(34.18,St,-2.32,-1.91,2.27);const z=St-32.94;u(r).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),i(s,29.5,St,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ts(u(e.painted),Array.from({length:31},(M,m)=>{const A=24.82+m*.047,E=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,E,.98],[A,E,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])l(r,M,M+.11,.986,1.31,.32,2.69);for(const[M,m]of[[24.24,24.9],[26.13,28.42]])l(r,M,m,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),Li(e,u,l),t&&Zn(u,e,o);for(const[M,m]of h){const A=new je(m.build(),M);A.name=M===s?"W2-clay":M===r?"W2-lime":M===n?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,a.add(A)}return a}function Fi(e,o){const t=new s0;t.name="W2-planting",t.position.set(Et.ox,0,Et.oz),t.rotation.y=Math.atan2(-Et.az,Et.ax);const a=new Map;Zn(n=>(a.has(n)||a.set(n,new We),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,h])=>{const u=new je(h.build(),n);return u.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function na(e,o,t,a,s,r=s*.86){const[n,h]=Y(o,t,a);return{id:e,x:n,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:ps,across:vs}=Rt.pebbleMat,s1={id:"B0",lanes:u0,rectangles:jt,mats:[na("walkway",Me,(ps[0]+ps[1])/2,(vs[0]+vs[1])/2,(ps[1]-ps[0])/2,(vs[1]-vs[0])/2),na("inner",wt,4.85,0,.76),na("miguel",yt,4.9,0,.8)]};function ra(e){return{value:new Ut(e.ox,e.oz,e.ax,e.az)}}function ji(e){const o=_r(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:ra(t0),uSouth:ra(r0),uGateway:ra(At),uDeck:{value:new Ut(Fe.x0,Fe.x1,Fe.z0,Fe.z1)}}}function ao(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function a1(e){return ao(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const W0={cervantes:La(0),west:$t(2,0),eva:z0(0),east:z0(St),south:C0(0,0),alberto:$t(zo,0)},lo=[{id:"B0",bounds:Uo,joins:["cervantes","east","south","alberto"],surface:s1},{id:"E1",bounds:ao([W0.alberto,$t(Ns,0)],6),joins:["alberto"]},{id:"W1",bounds:ao([W0.west,W0.cervantes,$t(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ao([co(-2,-2),co(-2,10.5),co(53,-2),co(53,10.5),W0.west,W0.eva],3),joins:["west","eva"]},{id:"W2",bounds:ao([W0.eva,W0.east],4),joins:["eva","east"]},{id:"MP2",bounds:ao(Do.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[C0(e,t),C0(e,s),C0(o,a),C0(o,r)]),4),joins:["south"]}],Bo=a1(lo.map(e=>e.bounds)),Ni={x0:-245,x1:-75,z0:-35,z1:135},n1=a1([Ni,dr,ao([[Bo.x0,Bo.z0],[Bo.x1,Bo.z1]],12)]),Vi=lo.flatMap(e=>e.surface?[e.surface]:[]);function Ui(e,o,t){const a=[{id:"W1",build:()=>Qr(o,t)},{id:"W2",build:()=>Fi(o,t)}],s=new Set(lo.map(n=>n.id));if(s.size!==lo.length)throw Error("Duplicate section ID");for(const[n,[h,u]]of Object.entries(W0)){const l=lo.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>h<i.x0||h>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:h})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const u=lo.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function f(c,v,p){const d=Math.hypot(Math.max(0,u.x0-c,c-u.x1),Math.max(0,u.z0-v,v-u.z1));if(!l&&d<=26)l=h(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&d>(p?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,h,u=!1){let l=!1;for(const i of r)i.update(n,h,u)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function $i(){const e=Oa.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Oa.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Bi(e,o,t,a){const s=a??Bo,r=a??n1,n=new O((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const h=n.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(h),u.lookAt(n),u.updateMatrixWorld(!0);const l=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=a?[a]:lo.map(A=>A.bounds);let f=1/0,c=-1/0,v=1/0,p=-1/0;const d=new O;for(const A of i)for(const E of[A.x0-3,A.x1+3])for(const W of[A.z0-3,A.z1+3])for(const U of[a?-4:-.5,8])d.set(E,U,W).applyMatrix4(l),f=Math.min(f,d.x),c=Math.max(c,d.x),v=Math.min(v,d.y),p=Math.max(p,d.y);let x=1/0,b=-1/0;for(const A of[r.x0,r.x1])for(const E of[r.z0,r.z1])for(const W of[a?-4:-1,14])d.set(A,W,E).applyMatrix4(l),x=Math.min(x,-d.z),b=Math.max(b,-d.z);u.left=f,u.right=c,u.bottom=v,u.top=p,u.near=Math.max(.5,x-5),u.far=b+5,u.updateProjectionMatrix();const w=c-f,g=p-v,k=t/Math.max(w,g),P=Math.min(t,Math.max(256,Math.ceil(w*k/64)*64)),z=Math.min(t,Math.max(256,Math.ceil(g*k/64)*64));e.shadow.mapSize.set(P,z),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const M=u.far-u.near,m=Math.max(w,g)/t;return e.shadow.bias=-.05/M,e.shadow.normalBias=m*2.6,e.shadow.radius=1,Ie.uPcss.value.set(M,m,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:m}}const mn="villacana-pilot-settings-v2";class gn{constructor(o={}){he(this,"value");he(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(mn)??"{}")}catch{}this.value={...on,...t,...o},this.value.quality in io||(this.value.quality=on.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(mn,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Hi(){const{scene:e}=await new m1().loadAsync(q1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set($0.x,$0.soil-.012,$0.z),e.rotation.y=$0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof je))return;const t=o.material,a=t.name==="banana-leaf";o.material=$e({key:t.name,params:{side:p0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}const Ho=29.04,fo=mt(_t.lane.to,[_t.lane.to[0]-_t.lane.from[0],_t.lane.to[1]-_t.lane.from[1]]),r1=.0101,v0=.742,Oi=(e,o)=>Y(fo,-e+r1*o,o);function Yi(e,o){if(Math.abs(e-fo.ox)>2.1||Math.abs(o-fo.oz)>2.1)return!1;const[t,a]=Ke(fo,e,o),s=-t+r1*a;return s>.705&&s<1.43&&Math.abs(a)>.705&&Math.abs(a)<1.43}function Xi(e){const o=(t,a,s,r)=>{const n=r.map(([h,u])=>Oi(h,a*u));a<0&&n.reverse(),t.horizontal(n,s);for(let h=0;h<n.length;h++){const[u,l]=n[h],[i,f]=n[(h+1)%n.length];t.quad([u,-.012,l],[i,-.012,f],[i,s,f],[u,s,l])}};for(const t of[1,-1]){const a=t>0,s=a?5.91:1.67,r=a?7.34:1.81,n=v0,h=.886,u=h-.006;o(e.painted,t,a?.5:.208,[[n,n],[s,n],[s,h],[h,h],[h,r],[n,r]]),a?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):o(e.coir,t,.138,[[u,u],[s,u],[s,r],[u,r]])}}function Ki(e){const o=new We,t=(r,n,h,u,l,i)=>{const[f,c]=Y(fo,-(r+n)/2,(h+u)/2);o.obox(f,c,fo.ax,fo.az,n-r,u-h,l,i)};o.seed=-1,t(.768,1.205,-v0,v0,-.006,.0015),o.seed=0,t(.9,1.06,-v0,v0,.0015,.003),o.seed=1,t(.9,.914,-v0,v0,.003,.006),t(1.046,1.06,-v0,v0,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;t(.914,1.046,Math.max(-v0,n-.008),Math.min(v0,n+.008),.003,.006)}const a=$e({key:"elena-corner-drain",surface:`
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
}`}),s=new je(o.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function m0(e,o,t,a,s,r,n){e.horizontal(gt(o,a,s,r,n),t,!1)}function Zi(e){const{from:o,to:t}=_t.lane,a=mt(o,[t[0]-o[0],t[1]-o[1]]),s=(z,M,m,A,E,W,U)=>{const[j,R]=Y(a,(M+m)/2,(A+E)/2);z.obox(j,R,a.ax,a.az,m-M,E-A,W,U)},r=(z,M,m,[A,E,W,U],[j,R,ae,ie])=>{s(z,A,E,W,U,M,m),A<j&&m0(z,a,M,A,j,W,U),R<E&&m0(z,a,M,R,E,W,U),W<ae&&m0(z,a,M,j,R,W,ae),ie<U&&m0(z,a,M,j,R,ie,U)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:h,width:u}=_t.gardenWindow,l=-1.5-u/2,i=-1.5+u/2,f=n+h;s(e.timberDark,19.675,19.715,l,i,n,f);for(let z=0;z<24;z++){const M=n+z*h/24;s(e.timberDark,19.713,19.73,l+.025,i-.025,M,M+h/24-.007),z>0&&m0(e.timberDark,a,M,19.715,19.73,l+.025,i-.025)}s(e.painted,19.66,19.84,l-.045,i+.045,n-.075,n-.021),m0(e.painted,a,n-.075,19.68,19.84,l-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,l-.053,i+.053],[19.66,19.84,l-.045,i+.045]);for(let z=0;z<=6;z++){const M=l+.02+z*(u-.04)/6;s(e.ironG,19.782,19.802,M-.009,M+.009,n,f)}for(const z of[n+.05,f-.055]){s(e.ironG,19.798,19.822,l,i,z,z+.023);for(const M of[l+.02,i-.02])s(e.ironG,19.672,19.8,M-.012,M+.012,z,z+.023)}const c=Y(a,18.55,1.16),v=Y(a,19.55,.819),p=v[0]-c[0],d=v[1]-c[1],x=Math.hypot(p,d);e.painted.obox((c[0]+v[0])/2,(c[1]+v[1])/2,p/x,d/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),m0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(z,M,m,A,E)=>s(z,19.78-M,19.78+M,.954-A,.954+A,m,E);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const w=(z,M,m,A,E,W)=>{const U=(j,R,ae,ie=0)=>{const Q=j%4<2?1:-1,q=(j+1)%4<2?1:-1,[N,K]=Y(a,19.78+Q*R-q*ie,.954+q*R+Q*ie);return[N,ae,K]};for(let j=0;j<4;j++)if(z.quad(U(j,m,M),U(j+1,m,M),U(j+1,E,A),U(j,E,A)),W)for(const R of[j,j+1]){const ae=R===j?W:-W,ie=U(R,m+.002,M),Q=U(R,m+.002,M,ae),q=U(R,E+.002,A,ae),N=U(R,E+.002,A);ae>0?e.ironB.quad(ie,Q,q,N):e.ironB.quad(Q,ie,N,q)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((c[0]+v[0])/2+.15*a.cx,(c[1]+v[1])/2+.15*a.cz,p/x,d/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=Ho,k=(z,M,m,A,E,W,U)=>s(z,g+M,g+m,A,E,W,U);k(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),k(e.painted,-.565,.565,1.925,2.04,.34,1.82),k(e.painted,-.63,.63,1.57,2.02,.055,.37),m0(e.painted,a,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),k(e.terra,-.475,.475,1.805,1.95,1.365,1.404),m0(e.terra,a,1.365,g-.475,g+.475,1.805,1.925),m0(e.stucco,a,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){k(e.ironG,-.557,.557,1.606,1.629,z,z+.018);for(const M of[-.548,.548])k(e.ironG,M-.01,M+.01,1.615,1.932,z,z+.018)}const P=(z,M,m)=>{const[A,E]=Y(a,g+z,M);return[A,m,E]};for(let z=0;z<11;z++){const M=(z-5)*.109,m=z%2===1,A=(W,U)=>{const j=m?20:1,R=(ae,ie)=>{const Q=Math.PI*(4*ae/j+ie/2+.25);return P(M+.013*Math.cos(Q),1.608+.013*Math.sin(Q),W+(U-W)*ae/j)};for(let ae=0;ae<j;ae++)for(let ie=0;ie<4;ie++)e.ironG.quad(R(ae,ie),R(ae+1,ie),R(ae+1,ie+1),R(ae,ie+1))};if(!m){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const E=(W,U,j)=>{const R=Math.PI*W/8;return P(M+(.045+U)*Math.cos(R),j,1.59+(.069+U)*Math.sin(R))};for(let W=0;W<16;W++){for(const U of[1.598,1.618]){const j=U===1.618?W:W+1,R=2*W+1-j;e.ironG.quad(E(j,.008,U),E(R,.008,U),E(R,-.008,U),E(j,-.008,U))}for(const U of[-.008,.008]){const j=U<0?W:W+1,R=2*W+1-j;e.ironG.quad(E(j,U,1.618),E(R,U,1.618),E(R,U,1.598),E(j,U,1.598))}}}Xi(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Qi(e,o){const t=new We,a=(n,h,u,l,i,f)=>{const[c,v]=Y(o,Ho+n,(u+l)/2);t.obox(c,v,o.ax,o.az,h,l-u,i,f)};t.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){t.seed=0;for(const h of[n-.194,n+.194])a(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,h,h+.052);const u=Ho+n;h>1.404&&m0(t,o,h,u-.172,u+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(n>0?22:0);const u=1.456+.039*h+(h>=11?.052:0),l=(f,c,v)=>{const[p,d]=Y(o,Ho+n+f*.174,1.852+c);return[p,u+v,d]},i=(f,c,v,p)=>t.quad(l(1,f,c),l(-1,f,c),l(-1,v,p),l(1,v,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=$e({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Ho};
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
}`}),r=new je(t.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function Ji(e,o){const{from:t,to:a}=_t.lane,s=mt(t,[a[0]-t[0],a[1]-t[1]]);Qi(e,s),Ki(e);const r=(k,P,z)=>{const[M,m]=Y(s,k,P);return new O(M,z,m)},n=Xe(2461),h=new We,u=[],l=[],i=new O(0,1,0),f=(k,P,z,M)=>{const m=P.clone().sub(k).normalize(),A=new O(-s.cx,0,-s.cz).cross(m).normalize(),E=m.clone().cross(A),W=(R,ae,ie)=>{const Q=ie*Math.PI/3;return R.clone().addScaledVector(A,ae*Math.cos(Q)).addScaledVector(E,ae*Math.sin(Q)).toArray()},U=k.clone().addScaledVector(m,-z*.55),j=P.clone().addScaledVector(m,M*.55);for(let R=0;R<6;R++)h.quad(W(U,z,R),W(U,z,R+1),W(j,M,R+1),W(j,M,R))},c=(k,P)=>{f(k,P,.007,.002);for(let z=0;z<9;z++){const M=k.clone().lerp(P,.2+.1*z),m=z*2.4+n()*.5,A=new O(Math.cos(m),n()-.53,Math.sin(m)).normalize(),E=new uo().setFromUnitVectors(i,A);E.multiply(new uo().setFromAxisAngle(i,n()*Math.PI));const W=.061+.047*n();u.push(new o0().compose(M,E,new O(W,W,W))),l.push(new qe(.066,.147,.031).multiplyScalar(.58+n()*.83))}},v=(k,P,z)=>{const M=new os(k),m=6*(k.length-1),A=M.getPoints(m),E=new O(-s.cx,0,-s.cz),W=A.map((U,j)=>{const R=M.getTangent(j/m),ae=E.clone().cross(R).normalize(),ie=R.clone().cross(ae),Q=Yo.lerp(P,z,j/m)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},(q,N)=>{const K=N*Math.PI/5+.016*j,J=Q*(1+.09*Math.cos(3*K+.13*j));return U.clone().addScaledVector(ae,J*Math.cos(K)).addScaledVector(ie,J*Math.sin(K)).toArray()})});for(let U=1;U<W.length;U++){const j=W[U-1],R=W[U];for(let ae=0;ae<10;ae++)h.quad(j[ae],j[(ae+1)%10],R[(ae+1)%10],R[ae])}return A},p=r(28.33,1.875,1.015),d=v([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),p,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[v([p,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),v([d[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),v([d[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),v([d[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),v([d[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const k of x)for(let P=0;P<7;P++){const z=k[Math.round((k.length-1)*(.13+.14*P))],M=new O((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);c(z,z.clone().add(M).addScaledVector(new O(s.cx,0,s.cz),-.105))}for(let k=0;k<13;k++){const P=18.65+.1*k,z=Math.max(1.04,1.32-.341*(P-18.55)),M=r(P,z,.15),m=r(P,z,.35+n()*.09);f(M,m,.016,.011);for(let A=0;A<11;A++){const E=A*2.4+n()*.3,W=r(P+.105*Math.cos(E),z+.15*Math.sin(E),.43+n()*.21);c(M.clone().lerp(m,.35+.065*A),W)}}const b=new d0;b.setAttribute("position",new vt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new vt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const w=new Ra(b,o.leaves,u.length);u.forEach((k,P)=>{w.setMatrixAt(P,k),w.setColorAt(P,l[P])});const g=new je(h.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const k of[g,w])k.castShadow=k.receiveShadow=!0,e.add(k)}function ec(e,o){const t=Xe(2446),a=o(e.bark),s=o($e({key:"e1-garden",params:{side:p0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=ja(t,.65,(c,v,p,d,x)=>pt(a,c,v,p,d,x),(c,v,p,d,x,b,w)=>{const g=new O(-Math.sin(v),0,Math.cos(v)).multiplyScalar(d*.5),k=c.clone().add(new O(Math.cos(v)*p,x-b,Math.sin(v)*p)),P=c.clone().lerp(k,.48);P.y+=b*.26,s.seed=w,s.quad(qt(c),qt(P.clone().add(g)),qt(k),qt(P.sub(g)))}),{pollardedTree:n,floweringShrub:h,lantern:u}=Xa.furtherNorthLawn,l=Ge(n.s,n.o,Ye+1.78);pt(a,Ge(n.s,n.o,Ye),l,.21,.16,9);for(let c=0;c<7;c++){const v=Ge(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),Ye+2.25+t()*.44);pt(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Ge(h.s,h.o,Ye),h.s,h.height,h.radius,1.2);for(const c of[-1,1])r.climber(Ge(104.2+c*.83,-4.35,Ye),Ge(104.2+c*.76,-4.38,1.43),Ge(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);pt(i,Ge(u.s,u.o,Ye),Ge(u.s,u.o,u.height+Ye),.048,.033,10),pt(i,Ge(u.s,u.o,u.height+Ye),Ge(u.s,u.o,u.height+Ye+.08),.09,.2,8),pt(o(e.ceramicWhite),Ge(u.s,u.o,u.height+Ye+.08),Ge(u.s,u.o,u.height+Ye+.35),.15,.21,8),pt(i,Ge(u.s,u.o,u.height+Ye+.35),Ge(u.s,u.o,u.height+Ye+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of Xa.candelabraCacti.items){const v=Ge(c.s,c.o,.88);pt(a,Ge(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let p=0;p<22;p++){const d=p*2.4,x=(.12+.32*t())*c.spread,b=c.s+Math.cos(d)*x,w=c.o+Math.sin(d)*x*.68,g=Ge(b,w,1.5+t()*.61),k=Ge(b,w,c.height-.9*t());pt(f,v,g,.105,.086,6),pt(f,g,k,.091,.045,6);const P=Ge(b+.19*Math.cos(d),w+.19*Math.sin(d),g.y+.35);pt(f,g,P,.071,.056,6),pt(f,P,Ge(b+.19*Math.cos(d),w+.19*Math.sin(d),k.y-.26),.055,.027,6)}}return r}const tc=()=>$e({key:"e1-clay",surface:Rn+`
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
}`});function oc(e,o){const t=new s0;t.name="E1";const a=new Map;function s(p){return a.has(p)||a.set(p,new We),a.get(p)}function r(p,d,x){const[b,w]=$t(p,d);return[b,x,w]}function n(p,d,x,b,w,g,k,P=k){c0(s(p),[r(d,b,k),r(d,w,k),r(x,w,P),r(x,b,P)],0,g)}const h=s(o),u=[[zo,0],[zo+.5,-.012],[90.8,-.012],[93.1,Ye-.014],[128,Ye-.014],[130,0]];for(let p=1;p<u.length;p++){const[d,x]=u[p-1],[b,w]=u[p];h.quad(r(d,-6,0),r(d,-5,x),r(b,-5,w),r(b,-6,0)),h.quad(r(d,-5,x),r(d,2,x),r(b,2,w),r(b,-5,w)),h.quad(r(d,2,x),r(d,3,0),r(b,3,0),r(b,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=tc();n(l,zo,jo,-.95,.95,-.4,0),n(l,jo,Ko,No,.95,-.4,0,Ye);for(const[p,d]of[jo,so[1],so[0]].entries()){const x=[so[1],so[0],Ko][p],b=yo((d+x)/2,-.4);n(e.stucco,d,x,-.95,No,-.4,b-.032);const w=p===2?x:x-.085;n(l,d,w,-.95,No,b-.032,b),w<x&&n(e.junctionStone,w,x,-.95,No,b-.032,b)}n(l,Ko,96.6,-.95,.95,-.4,Ye),n(l,94.6,96.6,-2,-.95,-.4,Ye),n(l,96.6,128,-.95,.95,-.4,Ye),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ye);const i=Ys.gardenWall;n(e.stucco,...wo(i.s),-4.76,-4.54,-.4,Ye+i.heightStart,Ye+i.heightEnd),n(e.stucco,...wo(i.s),-4.23,-4.07,-.4,Ye+.15,Ye+.38),n(e.stucco,zo,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+yo(93,.6));for(const p of[83.5,90]){n(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)n(e.timber,p-.45+d*.114,p-.344+d*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const d=i.door.s-.575+p*.048,x=b=>Math.sqrt(Math.max(0,b*b-(d+.024-i.door.s)**2));n(e.painted,d,d+.048,-4.55,-4.46,Ye,Ye+1.58+x(.58)),Math.abs(d+.024-i.door.s)<.46&&n(e.timberDark,d,d+.047,-4.47,-4.44,Ye,Ye+1.49+x(.46))}const f=ec(e,s);for(const p of En.planters){const[d,x]=p.s;if(d<71||x>Ns)continue;const[b,w]=[...p.o].sort((P,z)=>P-z),g=P=>Math.max(yo(P,b),yo(P,w),yo(P,.5))+p.height,k=[d,jo,...so.slice().reverse(),x].filter(P=>P>=d&&P<=x);for(let P=1;P<k.length;P++){const z=k[P-1],M=k[P];n(e.painted,z,M,b,w,-.4,g(z),g(M));const m=Math.min(.055,(w-b)*.2);n(e.soil,z+.025,M-.025,b+m,w-m,-.38,g(z)+.006,g(M)+.006);const A=p.height>.3||p.id==="cervantes-alberto-corner-bed";A&&p.coping!=="brick"&&n(e.foliageCore,z+.008,M-.008,b+.074,w-.074,Math.min(g(z),g(M)),g(z)+.89,g(M)+.89);const E=Math.ceil((M-z)/.5);for(let W=0;W<E;W++){const U=(W+.5)/E,j=z+(M-z)*U,R=Ge(j,(b+w)/2,g(z)*(1-U)+g(M)*U);f.shrub(R,j,p.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(w-b)*.4),A?0:1.25)}}p.coping==="brick"&&n(e.terracotta,d,x,b-.015,b+.135,g(d),g(d)+.038)}const c=Ys.seatPillar;n(e.stucco,...wo(c.s),-1.8,-.95,-.4,Ye+c.seatHeight),n(e.stucco,...wo(c.s),-1.8,-1.37,Ye+c.seatHeight,Ye+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Ye+c.pillarHeight,Ye+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Ye+.54,Ye+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Ye+.57,Ye+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ye+1.15,Ye+1.36);const v=Ys.brickSteps;for(let p=0;p<v.risers;p++){const d=-.95-p*.28,x=Ye+v.totalRise*(p+1)/v.risers;n(e.painted,...wo(v.s),d-.28,d,-.4,x-.036);for(let b=0;b<6;b++){const w=v.s[0]+b*.126;n(e.terracotta,w,w+.124,d-.28,d+.015,x-.036,x)}}n(e.terracotta,...wo(v.s),-2.18,-1.79,-.4,Ye+v.totalRise);for(const[p,d]of a){const x=new je(d.build(),p);x.receiveShadow=!0,x.castShadow=p!==o,x.name="E1-"+p.name,t.add(x)}return t}function wo(e){return[e[0],e[1]]}function sc({x0:e,x1:o,z0:t,z1:a}){const s=new U0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new zt(r,n)));return s.holes.push(new I1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[h,u]=$t(r,n);return new zt(h,-u)}))),new R1(s).rotateX(-Math.PI/2)}function ac(e){const o=new s0;o.name="D2";const t=$e({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(w){return a.has(w)||a.set(w,new We),a.get(w)}function r(w,g,k=V0(w)){const[P,z]=co(w,g);return[P,k,z]}const n=[[-70,2],[-2,2],[...N0(...$t(2,-1.03))],[...N0(...$t(2,1.03))],[2,6.49],[44,6.49],[...N0(...z0(0,-1))],[...N0(...z0(0,1))],[...N0(...z0(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[g,k]=n[w-1],[P,z]=n[w];s(t).quadUV(r(g,-2.4),r(P,-2.4),r(P,z),r(g,k),[g,-2.4],[P,-2.4],[P,z],[g,k]),s(e.stucco).quad(r(g,k),r(P,z),r(P,z,0),r(g,k,0))}function h(w,g,k,P,z,M,m){const[A,E]=co((g+k)/2,(P+z)/2);s(w).obox(A,E,As.ax,As.az,k-g,z-P,M,m)}for(let w=-70;w<105;w++){const g=V0(w);h(e.painted,w,w+1,-2.46,-2.19,0,g+.12),h(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const u=Xe(2269),l=new Ra(new Oo(1,1),e.foliageCore,352),i=new _1;for(let w=0;w<16;w++){const g=-64+w*11+u()*3,k=6+u()*5;h(e.bark,g-.17,g+.17,-5.78,-5.44,0,k);for(let P=0;P<22;P++){const z=P*2.4,[M,m]=co(g+Math.min(2.4,P*.23)*Math.sin(z),-5.6+Math.min(2.4,P*.23)*Math.cos(z));i.position.set(M,k-1.6+u()*3.6,m),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),z,.33*u()),i.updateMatrix(),l.setMatrixAt(w*22+P,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(w,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(w,2),r(g,2),r(g,6.5),r(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=V0(w);if(h(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const k=P=>V0(P)-.23*ss((35.5-P)/16,0,1);c0(s(e.lawn),[r(w,6.58,g+.04),r(w+1,6.58,V0(w+1)+.04),r(w+1,9.1,k(w+1)),r(w,9.1,k(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=N0(w,g),P=6.78,z=V0(k);h(e.stucco,k-.14,k+.14,P-.14,P+.14,z-.04,z+.052);const M=(m,A,E,W)=>h(m,k-A,k+A,P-A,P+A,z+E,z+W);M(e.ironBlack,.1,0,.29),M(e.ironBlack,.049,.27,2.65),M(e.ironBlack,.17,2.65,2.72),M(e.lanternPane,.135,2.72,3.09);for(const m of[-.14,.14])for(const A of[-.14,.14])h(e.ironBlack,k+m-.013,k+m+.013,P+A-.013,P+A+.013,z+2.72,z+3.09);M(e.ironBlack,.2,3.09,3.15),M(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(A,E,W)=>{const[U,j]=$t(A,E*w);return[U,W,j]},k=w<0?-2:2,P=g(2,1.08,.87),z=g(6.4,1.1,.94),M=r(k,6.49,.89),m=r(k,2,.87);if(w>0){const A=g(6.4,2.22,.938);c0(s(e.lawn),[P,M,A,z],0,0)}else c0(s(e.lawn),[m,P,z,M],0,0)}const[f,c]=I0,v=s(e1());function p(w,g,k=jn(w,g)){const[P,z]=z0(w,g);return[P,k,z]}const d=s(e.painted),x=s(o1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const g=b[w-1],k=b[w],P=Es(g),z=Es(k);if(v.quadUV(p(P,g),p(z,k),p(c,k),p(c,g),[P,g],[z,k],[c,k],[c,g]),k<=3.6){const M=(m,A)=>p(m,A,.88-.001*m);x.quad(M(Go,g),M(Go,k),M(z,k),w===1?M(z,k):M(P,g))}for(const[M,m]of[[P-.1,z-.1],[c,c]]){const A=(E,W)=>p(E,W,.93);d.quad(A(M,g),A(m,k),A(m+.1,k),A(M+.1,g)),d.quad(p(M,g,0),p(m,k,0),A(m,k),A(M,g)),d.quad(A(M+.1,g),A(m+.1,k),p(m+.1,k,0),p(M+.1,g,0)),w===1&&d.quad(p(M,g,0),A(M,g),A(M+.1,g),p(M+.1,g,0)),w===b.length-1&&d.quad(A(m,k),p(m,k,0),p(m+.1,k,0),A(m+.1,k))}}c0(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),c0(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(f-.1,5.3,.83),p(f-.1,3.6,.83)],0,0),s(e.stucco).quad(p(f,5.3),p(f,5.3,0),p(c,5.3,0),p(c,5.3)),x.quad(p(0,3.6,.88),p(0,3.6,0),p(f-.1,3.6,0),p(f-.1,3.6,.88)),x.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,g]of a){const k=new je(g.build(),w);k.name="D2-"+w.name,k.receiveShadow=!0,k.castShadow=w!==t&&g!==v,o.add(k)}return o}function nc(e,o,t,a){const s=e.outline,r=s.length;function n(w,g){return s.map(([k,P],z)=>{const M=s[(z+r-1)%r],m=s[(z+1)%r],[A,E]=C0(k-w*Math.sign(m[1]-M[1]),P+w*Math.sign(m[0]-M[0]));return[A,g,E]})}const h=e.height,u=e.wall,l=h-.052,i=n(.012,0),f=n(.012,h-.04),c=n(0,h-.04),v=n(0,h),p=n(u,h),d=n(u,l);function x(w,g,k){for(let P=0;P<r;P++){const z=(P+1)%r;w.quad(g[P],k[P],k[z],g[z])}}x(o,i,f),x(t,f,c),x(t,c,v),x(t,v,p),x(o,p,d);function b(w,g,k){const P=g.map(z=>w.vertex(z,[0,k,0],z[0],z[2]));for(const[z,M,m]of Ls.triangulateShape(g.map(([A,,E])=>new zt(A,E)),[]))w.tri(P[z],P[k>0?m:M],P[k>0?M:m])}return b(a,d,1),b(o,i,-1),l}function rc(e,o,t,a){const{width:s,bottom:r,height:n,projection:h,bars:u,mid:l,frame:i}=e;function f(d,x,b,w,g,k,P){const z=(M,m)=>{const[A,E]=Y(i,l+M,-m);return[A,P,E]};c0(d,[z(x,g),z(x,w),z(b,w),z(b,g)],P-k)}const c=s/2,v=h,p=r+n;f(a,-c-.07,c+.07,0,v+.035,r-.055,r),f(o,-c,c,0,.038,r,p);for(const d of[-c,0,c])f(o,d-.025,d+.025,.038,.073,r,p);for(let d=r+.045;d<p-.05;d+=.088)for(const x of[-1,1]){const b=x*c/2;f(o,b-c/2+.028,b+c/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const x=-c+d*s/(u-1);f(t,x-.012,x+.012,v-.012,v+.012,r,p)}for(const d of[-1,1]){const x=d*c;f(t,x-.012,x+.012,v/2-.012,v/2+.012,r,p);for(const b of[r+.04,r+.48,p-.1])f(t,x-.016,x+.016,.065,v-.012,b,b+.03)}for(const d of[r+.04,r+.48,p-.1])f(t,-c-.025,c+.025,v+.012,v+.04,d,d+.03)}function ic(e,o){const t=new s0;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new We),a.get(i)}const r=new We,n=s("bark");function h(i,f,c,v,p,d,x){const b=new O(Math.cos(f),0,Math.sin(f)),w=new O(-b.z,0,b.x);r.seed=x;const g=(k,P)=>qt(i.clone().addScaledVector(b,c*k).addScaledVector(w,v*P).add(new O(0,p*k-d*k*k-.26*v*Math.abs(P),0)));for(const k of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,k),g(0,k*.03)),r.quad(g(.48,0),g(1,0),g(1,k*.035),g(.48,k))}for(const i of nr){const f=nc(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,p=c.along[0];p<=c.along[1]+1e-6;p+=c.spacing,v++){const d=Xe(Q0(i.id+"-"+v)),[x,b]=C0(p,c.across),w=new O(x,f-.009,b);if(c.kind==="mixed"&&v%2)for(let g=0;g<30;g++)h(w,g*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const g=ja(d,o,(P,z,M,m,A)=>pt(n,P,z,M,m,A),h),k=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);g.shrub(w,d()*6.28,c.scale*c.heightScale*(.93+.16*d()),k)}}}for(const i of Wn)rc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=$e({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=p0;function l(i,f,c){const v=new je(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,u);for(const[i,f]of a)l(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof je&&i.geometry.dispose();u.dispose()},t}const Pa=.026,i1=46,H0=i1*Pa/2;function cc(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new Ws(t);s.colorSpace=_a;const r=Cs(s,new qe(.95,.94,.89),"W1-letters"),n=[],h=[],u=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[d,x]of[[0,1],[1,1],[0,0],[1,0]])n.push(...qt(Ge(l+(.5-d)*.079,.968,2.063+(x-.5)*.167))),h.push((i+d)*116/1536,x);const p=i*4;u.push(p,p+2,p+1,p+2,p+3,p+1),l-=.085,i++}const f=new d0;f.setAttribute("position",new vt(n,3)),f.setAttribute("uv",new vt(h,2)),f.setAttribute("aSeed",new vt(new Array(n.length/3).fill(0),1)),f.setIndex(u),f.computeVertexNormals(),r.side=p0;const c=new je(f,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function lc(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(l,i,f,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const d of[-1,1])for(const x of[-1,1]){const b=Ge(l+d*v*.78,i+x*v*.78,f),w=Ge(l+d*v,i+x*v,f+c*1.35);pt(s,b,w,.01),pt(s,w,Ge(l,i,f+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const p=(d,x,b)=>qt(Ge(l+(d===0||d===3?-x:x),i+(d<2?-x:x),f+c*b));for(let d=0;d<4;d++){const x=(d+1)%4;s.quad(p(x,v*1.15,1.36),p(d,v*1.15,1.36),p(d,.018,1.86),p(x,.018,1.86))}pt(s,Ge(l,i,f+c*1.72),Ge(l,i,f+c*2.07),.035,.012)}function h(l,i,f,c,v){const p=l-f/2,d=l+f/2;o("painted",p-.055,d+.055,i-.19,i+.08,c-.19,c),o("terracotta",p-.05,d+.05,i-.205,i+.12,c,c+.032),o("painted",p-.07,d+.07,i-.18,i+.08,v,v+.085),o("painted",p-.105,d+.105,i-.21,i+.04,v+.085,v+.14);const x=Math.round(f/.109);for(let b=0;b<=x;b++){const w=p+b*f/x;o("ironGreen",w-.009,w+.009,i-.169,i-.15,c+.03,v)}for(const b of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",p-.012,d+.012,i-.178,i-.153,b,b+.021);for(const w of[p,d])o("ironGreen",w-.011,w+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:l,face:i,width:f,sill:c,head:v},p)=>{if(p)for(const x of[-1,1]){const b=l+x*f*.25;o("timberBench",b-f*.245,b+f*.245,i+.077,i+.122,c,v);for(const w of[-1,1]){const g=b+w*(f*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,c,v)}for(let w=c+.09;w<v-.05;w+=.055)o("timberDark",b-f*.25+.061,b+f*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const b of[-1,1]){const w=l+b*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,c,v)}for(let b=0;b<48;b++){const w=l-.48+b*.02;o("painted",w,w+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(b%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const b of[-1,1]){const w=l+b*(f/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,c-.14,v+.043)}const x=[[l-H0,v]];for(let b=0;b<i1;b++){const w=b*Pa-H0,g=l+((b+1)*Pa-H0),k=2.59+.122*Math.cos(5.1*w);x.push([l+w,k],[g,k]),o("painted",l+w,g,.804,1.32,k-.006,k+.065),o("coping",l+w,g,.846,.99,k-.043,k-.005)}x.push([l+H0,v]),Sa(t("stucco"),ro,.985,1.26,x);return}o("stucco",l-f/2,l+f/2,i,i+.047,c,c+.49),o("stucco",l-f/2,l+f/2,i,i+.047,v-.23,v),o("terracotta",l-f/2,l+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-f/2-.035,l+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-f/2-.05,l+f/2+.05,i-.175,i-.14,0,.756),h(l,i,f,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),h(l,i,.96,4.18,5.54);const d=l+.99;o("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),pt(s,Ge(d,i,2.56),Ge(d,i-.45,2.56),.017);for(let x=0;x<22;x++){const b=w=>Ge(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));pt(s,b(x*.237),b((x+1)*.237),.008)}for(const x of[.093,.303]){const b=w=>Ge(d,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)pt(s,b(.3*w),b(.3*(w+1)),.006)}n(d,i-.44,2.565,.225)}),cc(e,o);for(const[l,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,f-.032,f,3.52,3.6),o("stucco",l,i,f-.12,1.93,6.23,6.36),o("coping",l,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const p=l+(v+.5)*(i-l)/c;pt(t("roof"),Ge(p,f-.2,6.39),Ge(p,1.95,6.54),.083,.071,10)}}pt(t("painted"),Ge(19.63,1.046,.59),Ge(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),pt(r,Ge(19.63,1.046,l),Ge(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,f=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),pt(r,Ge(9.58,-1.88,1.05),Ge(9.58,-1.88,3.58),.057,.034,10),pt(r,Ge(9.58,-1.88,1.05),Ge(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(l,i,f,c,v,p){const d=(w,g)=>qt(Ge(w,g,ko(w)+p)),x=[d(i,c),d(i,v),d(f,v),d(f,c)];t(l).quad(x[0],x[1],x[2],x[3]);const b=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const g=x[w],k=x[(w+1)%4];t(l).quad([g[0],g[1]-b,g[2]],[k[0],k[1]-b,k[2]],k,g)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)u("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,p=i+c/2,d=l-f/2,x=l+f/2;if(u("ironBlack",d,x,v,p,.003),u(l<15?"coping":"ironGreen",d+.012,x-.012,v+.012,p-.012,.005),l>15){for(let b=v+.025;b<p-.018;b+=.016)u("ironBlack",d+.018,x-.018,b,b+.005,.0065);if(l<29)for(let b=d+.025;b<x-.018;b+=.022)u("ironBlack",b,b+.004,v+.018,p-.018,.0075);for(const b of[-.019,.019])u("ironBlack",l-.01,l+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const wn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function hc(e,o){const t=new s0;t.name="W1";const a=new Map;function s(p){return a.has(p)||a.set(p,new We),a.get(p)}const r=(p,d,x)=>{const[b,w]=p===js?La(d):$t(p,d);return[b,x,w]},n=(p,d,x,b,w,g,k)=>{if(p==="coping"){c0(s(p),[r(d,b,k),r(d,w,k),r(x,w,k),r(x,b,k)],k-g);return}const[P,z]=$t((d+x)/2,(b+w)/2);g>0&&s(p).quad(r(d,b,g),r(x,b,g),r(x,w,g),r(d,w,g)),s(p).obox(P,z,ro.ax,ro.az,x-d,w-b,g,k)};function h(p,d,x,b=!0){const w=new je(d.build(),x);w.name=p,w.receiveShadow=!0,w.castShadow=b,t.add(w)}const u=new We;for(let p=1;p<Eo.length;p++){const[d,x]=Eo[p-1],[b,w]=Eo[p],g=p===4?1.12:1.03;u.quad(r(d,-g,x),r(d,g,x),r(b,g,w),r(b,-g,w));for(const k of[-1,1]){if(k<0&&d===10.1)continue;const P=g*k,z=[r(d,P,0),r(b,P,0),r(b,P,w),r(d,P,x)];k<0&&z.reverse(),s("stucco").quad(z[0],z[1],z[2],z[3])}}const l=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,d,x,b){l.quad(r(p,d,0),r(p,x,0),r(p,x,b),r(p,d,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,x=d+.09,b=s("painted"),w=ko(2)+.023,g=ko(6.4)+.023;b.quad(r(2,d,w),r(2,x,w),r(6.4,x,g),r(6.4,d,g));for(const[k,P,z]of[[2,6.4,x],[6.4,2,d]])b.quad(r(k,z,0),r(P,z,0),r(P,z,ko(P)+.023),r(k,z,ko(k)+.023));b.quad(r(2,d,0),r(2,x,0),r(2,x,w),r(2,d,w)),b.quad(r(6.4,x,0),r(6.4,d,0),r(6.4,d,g),r(6.4,x,g))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,x,b)=>({left:$t(p,d),right:$t(p,x),base:0,top:b});dn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),dn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(p,d,x,b){const{s:w,face:g,width:k,sill:P,head:z}=wn[p],M=w-k/2,m=w+k/2,A=p===0?1.26:1.91;p===0?Sa(s("stucco"),ro,g,A,[[d,0],[x,0],[x,b],[w+H0,b],[w+H0,z],[m,z],[m,P],[M,P],[M,z],[w-H0,z],[w-H0,b],[d,b]]):Sa(s("stucco"),ro,g,A,[[d,0],[x,0],[x,b],[d,b]],[[[M,P],[m,P],[m,z],[M,z]]]),n("timberDark",M,m,g+.12,g+.18,P,z),p&&n("painted",d,x,g-.05,g,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new je(new Jt(.48,1.05,$0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set($0.x,$0.soil/2,$0.z),v.receiveShadow=!0,t.add(v),lc(t,n,s,wn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var d;p instanceof je&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)h("W1-"+p,d,e[p]);return t}const eo=.051;function fc(e){const o=new s0;o.name="Eva-steps",o.position.set(t0.ox,0,t0.oz),o.rotation.y=Math.atan2(-t0.az,t0.ax);const t=new We,a=new We,[s,r]=Qe.across;Qe.risers.forEach((u,l)=>{const i=Qe.risers[l+1]??Qe.end,f=.5*(l+1)/Qe.risers.length,c=f-eo;t.box(u,0,s,i,c,r),a.box(u,c,s,u+eo,f,r),a.quad([u+eo,c,s],[u+eo,f,s],[i,f,s],[i,c,s]),a.quad([i,c,r],[i,f,r],[u+eo,f,r],[u+eo,c,r]),a.quad([i,c,s],[i,f,s],[i,f,r],[i,c,r])});function n(u,l,i){const f=(d,x)=>t.vertex([d,x,u],[0,0,i],d,x),c=f(0,0),v=f(l,0),p=f(l,.5*l/Qe.end);t.tri(c,i>0?v:p,i>0?p:v)}n(-.64,Qe.end,-1),n(s,Qe.risers[0],1);for(const[u,l]of[[-1.05,-.64],[r,1.05]])t.quad([Qe.end,0,u],[Qe.end,0,l],[Qe.end,.5,l],[Qe.end,.5,u]);const h=$e({key:"eva-stone",surface:`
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
}`});for(const u of[new je(t.build(),e.painted),new je(a.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Gs=ua.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),uc="elena-south-lawn-west-wall",to=(e,o)=>mt(e,[o[0]-e[0],o[1]-e[1]]),ks=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function F0(e){return(o,t,a,s,r,n,h)=>{const[u,l]=Y(e,(t+a)/2,(s+r)/2);o.obox(u,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,h)}}function ia(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];F0(to(r,n))(e,-.012,ks(r,n)+.012,-t/2,t/2,0,a)}}function ca(e,o,t,a,s=!1,r=!1){const n=t/2,h=Math.min(.02,n*.68),u=o.map(([c,v])=>new zt(c,v)),l=[],i=(c,v,p=0)=>{const d=[],x=(b,w,g,k)=>d.push(e.vertex([c.x-v.y*b,w>0?w+p:0,c.y+v.x*b],[-v.y*g,k,v.x*g],b,w));x(-n,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const g=(b<0?w:5-w)*Math.PI/10;x(b*(n-h+h*Math.cos(g)),a-h+h*Math.sin(g),b*Math.cos(g),Math.sin(g))}x(n,0,1,0),l.push(d)},f=u.length;u.forEach((c,v)=>{const p=c.clone().sub(u[(v+f-1)%f]).normalize(),d=u[(v+1)%f].clone().sub(c).normalize();if(!s&&(v===0||v===f-1)){if(i(c,v===0?d:p,r&&v===0?He:0),r&&v===0){const k=Ke(kt,c.x,c.y)[0],P=d.x*kt.ax+d.y*kt.az;i(c.clone().addScaledVector(d,(Vt-k)/P),d,He)}return}const x=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(x)<.001){i(c,d);return}const b=n+.006,w=c.clone().addScaledVector(p,-b*Math.tan(Math.abs(x)/2)),g=w.clone().addScaledVector(new zt(-p.y,p.x),Math.sign(x)*b);for(let k=0;k<=10;k++){const P=x*k/10,z=w.clone().rotateAround(g,P),M=r&&v===1?He*Ke(kt,z.x,z.y)[0]/Vt:0;i(z,new zt(Math.cos(p.angle()+P),Math.sin(p.angle()+P)),M)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],p=l[c];for(let d=1;d<v.length;d++)e.tri(v[d-1],v[d],p[d]),e.tri(v[d-1],p[d],p[d-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(x=>e.pos.slice(x*3,x*3+3)),p=new O().subVectors(new O(...v[1]),new O(...v[0])).cross(new O().subVectors(new O(...v[v.length-1]),new O(...v[0]))).normalize(),d=v.map(x=>e.vertex(x,[p.x,p.y,p.z],0,x[1]));for(let x=2;x<d.length;x++)e.tri(d[0],d[x-1],d[x])}}function dc(e,o,t,a,s){const r=new We;for(const pe of Gs)r.horizontal(pe,.098);const n=new je(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const h=new We;for(const pe of ua.borders){const Pe=pe.id==="cervantes-elena-lawn-1-curb",Ue=Pe?[Gs[0][3],...pe.points]:pe.points;ca(h,Ue,.106,.145,!1,Pe)}const u=ua.regions.find(pe=>pe.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const pe of Qo.planters)ca(h,pe.ring,pe.wall,pe.height,!0);ca(h,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([pe,Pe])=>Y(kt,pe,Pe)),.14,.235,!1,!0);const i=new je(h.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(pe,Pe,Ue,dt,Ve)=>{const Dt=F0(pe),Ct=Pe-Ue/2,It=Pe+Ue/2,nt=Math.sign(Ve);for(let Oe=0;Oe<10;Oe++){const Gt=Ct+Ue*Oe/10;Dt(e.timberDark,Gt,Gt+Ue/10-.004,Ve,Ve+nt*.033,.07,dt)}for(const Oe of[Ct-.09,It])Dt(e.painted,Oe,Oe+.09,Ve,Ve+nt*.085,0,dt+.12);Dt(e.painted,Ct-.1,It+.1,Ve,Ve+nt*.12,dt,dt+.12),Dt(e.terra,Ct-.04,It+.04,Ve,Ve+nt*.2,0,.1),Dt(e.ironB,It-.17,It-.08,Ve+nt*.03,Ve+nt*.094,1,1.046)};for(const pe of da.walls.filter(Pe=>Pe.id.startsWith("elena-south-")))for(let Pe=1;Pe<pe.points.length;Pe++){const Ue=pe.points[Pe-1],dt=pe.points[Pe],Ve=to(Ue,dt),Dt=ks(Ue,dt),Ct=pe.thickness/2,It=F0(Ve);It(e.painted,0,Dt,-Ct,Ct,0,pe.height),It(e.painted,-.025,Dt+.025,-Ct-.03,Ct+.03,pe.height,pe.height+.065);for(const nt of pe.doors){const[Oe]=Ke(Ve,nt.at[0],nt.at[1]);Oe>0&&Oe<Dt&&f(Ve,Oe,nt.width,nt.height,-Ct)}for(const nt of L0.climbers.filter(Oe=>Oe.wall===pe.id&&Oe.segment===Pe-1)){const Oe=nt.side==="west"?1:-1;s.push({p:Y(Ve,nt.from,Oe*Ct),q:Y(Ve,nt.to,Oe*Ct),n:[Oe*Ve.cx,Oe*Ve.cz],top:nt.height+.24,base:nt.height*.46})}if(pe.id===uc&&Pe===1){const nt=L0.sign;nt.plaques.forEach((Oe,Gt)=>{const[l0,Zt]=Y(Ve,nt.from+nt.plaqueWidth/2+Gt*(nt.plaqueWidth+nt.gap),-Ct);a.push({x:l0,z:Zt,y:nt.y,nx:-Ve.cx,nz:-Ve.cz,text:Oe,w:nt.plaqueWidth})})}}for(const pe of L0.facade){const Pe=F0(to(pe.face[0],pe.face[1]));for(const Ue of pe.boxes)Pe(e.painted,Ue.along[0],Ue.along[1],-Ue.out[1],-Ue.out[0],Ue.y[0],Ue.y[1])}const[c,v]=Y(r0,L0.lamp.s,L0.lamp.o);for(const[pe,Pe,Ue]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,r0.ax,r0.az,pe,pe,Pe,Ue);e.lantern.obox(c,v,r0.ax,r0.az,.17,.17,2.16,2.45);for(const pe of[-.09,.09])for(const Pe of[-.09,.09]){const[Ue,dt]=Y(r0,L0.lamp.s+pe,L0.lamp.o+Pe);e.ironB.obox(Ue,dt,r0.ax,r0.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:x}=g0,[b,w]=p.points,g=to(b,w);ia(e.painted,p.points,p.thickness,p.height),ia(e.painted,p.points,p.thickness+.05,.14),f(g,p.door.along,p.door.width,p.door.height,p.thickness/2);const[k,P]=d.points,z=to(k,P),M=ks(k,P),m=F0(z),A=d.depth/2,E=d.width/2;for(const pe of[0,M])m(e.ironG,pe-E/2,pe+E/2,-.05,.05,0,d.height),m(e.ironG,pe-E,pe+E,-.08,.08,0,.18),m(e.painted,pe-E,pe+E,-A,A,d.height-.1,d.height+.04);const W=new U0;W.moveTo(-.1,0),W.quadraticCurveTo(M/2,.36,M+.1,0),W.lineTo(M+.1,.13),W.quadraticCurveTo(M/2,.49,-.1,.13),W.closePath();const U=new oo(W,{depth:.094,bevelEnabled:!1,curveSegments:24});U.rotateY(-Math.atan2(z.az,z.ax));for(const pe of[-A,0,A-.094]){const Pe=new je(U,o.painted),[Ue,dt]=Y(z,0,pe);Pe.position.set(Ue,d.height,dt),Pe.castShadow=Pe.receiveShadow=!0,t.add(Pe)}for(let pe=0;pe<=12;pe++){const Pe=pe/12,Ue=d.height+.105+.18*(1-(2*Pe-1)**2);m(e.timberDark,Pe*M-.022,Pe*M+.022,-A-.06,A+.06,Ue,Ue+.05)}const j=So.planter,R=Aa;ia(e.painted,[...R,R[0]],j.wall,j.height),e.coir.horizontal(R,j.height-.025);const ae=F0(ns);ae(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((pe,Pe)=>{const Ue=x.risers[Pe+1]??x.end,dt=D0*(Pe+1)/x.count;ae(e.painted,pe,Ue,-.41,.41,0,dt),ae(e.terra,pe+.065,Ue,-.39,.39,dt,dt+.004)});const ie=F0(t0),Q=E0.gatewayAlong,q=E0.opening/2,N=.51+E0.height;for(const pe of[-1,1]){ie(e.painted,Q-.15,Q+.15,pe*q,pe*(q+E0.pierWidth),0,N);for(let Pe=0;Pe<=9;Pe++){const Ue=Q-.95+Pe*.09;ie(e.ironG,Ue-.01,Ue+.01,pe*.816,pe*.842,.54,N-.08)}for(const Pe of[.54,.73,1.52,N-.3,N-.1])ie(e.ironG,Q-.97,Q-.12,pe*.807,pe*.85,Pe,Pe+.03)}ie(e.painted,Q-.15,Q+.15,-q-E0.pierWidth,q+E0.pierWidth,N,N+E0.headHeight),ie(e.painted,Q-.2,Q+.2,-q-.33,q+.33,N+E0.headHeight,N+E0.headHeight+.07);const K=So.gateway,[J,ze]=K.points,Te=to(J,ze),Le=F0(Te),Je=to(So.lane.from,So.lane.to),ht=-Ke(Je,...J)[1]/(Te.ax*Je.cx+Te.az*Je.cz),[ut,at]=K.opening.map(pe=>ht+pe),et=K.pier;Le(e.painted,0,ut,-.125,.125,0,K.height),Le(e.painted,at,ks(J,ze),-.125,.125,0,K.height);for(const pe of[ut-et.width,at])Le(e.painted,pe,pe+et.width,-.37/2,et.depth/2,0,et.height);Le(e.painted,ut,at,-.125,.125,K.height,et.height),Le(e.painted,ut-.46,at+.46,-.23,.23,et.height,et.height+.1);for(let pe=0;pe<14;pe++)Le(e.ironB,at-.042,at,.11+pe*.106,.126+pe*.106,.05,1.95);for(const pe of[.05,.88,1.92])Le(e.ironB,at-.046,at,.11,1.51,pe,pe+.04)}const Aa=[...So.planter.ring,...g0.cap.ring.slice(1,-1).reverse()];function pc(e){const o=Ce+.3,t=Ce+ts+.12,a=po/2+.04;for(const{side:s,bays:r}of qo){const n=(h,u,l,i,f,c,v)=>{const[p,d]=Y(Me,(u+l)/2,s*(i+f)/2);h.obox(p,d,Me.ax,Me.az,l-u,f-i,c,v),c>0&&h.horizontal(gt(Me,u,l,s*i,s*f),c,!1)};for(const h of r)n(e.stucco,h-a-.005,h+a+.005,o-.005,t+.005,G0-.005,5.8),n(e.stucco,h-a-.005,h+a+.005,t-.06,t+.005,0,G0);n(e.stucco,.003,1.02,o-.005,Ce+1.005,G0-.005,5.76),n(e.painted,-.32,.035,Ce-.115,o+.018,0,.74),n(e.painted,-.33,.048,Ce-.126,o+.028,.74,.776)}}class a0{constructor(o,t,a=!0){he(this,"mats",[]);he(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Ra(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function ms(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[h,u]of o)t.push(h,u,-Math.abs(h)*.35),a.push(h/e+.5,u),s.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const n=new d0;return n.setAttribute("position",new vt(t,3)),n.setAttribute("normal",new vt(s,3)),n.setAttribute("uv",new vt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function la(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[h,u]of t)a.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/e+.5,u);const r=[];for(let h=1;h<t.length-1;h++)r.push(0,h,h+1);const n=new d0;return n.setAttribute("position",new vt(a,3)),n.setAttribute("uv",new vt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function ha(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,f=1-Math.abs(i)*.3,c=n+i*.55;u.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const l of u)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)a.push(h,h+l,h+l+1)}const s=new d0;return s.setAttribute("position",new vt(o,3)),s.setAttribute("uv",new vt(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function vc(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<e;u++){const l=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),f=Math.cos(l),c=o*(.94+.06*Math.cos(8.4*u)),v=t.length/3,p=x=>-x*x*(.14+.04*Math.sin(4*u))*(.6+Math.abs(l)),d=4;for(let x=0;x<=d;x++){const b=x/d,w=b*c,g=[.003,.021,.018,.014,.004][x],k=i*w,P=.55+f*w,z=p(b)+Math.abs(i)*.05*b;t.push(k-f*g,P+i*g,z,k,P,z+g*.52,k+f*g,P-i*g,z-g*.15),a.push(0,b,.5,b,1,b)}for(let x=0;x<d;x++)for(let b=0;b<2;b++){const w=v+x*3+b;s.push(w,w+1,w+4,w,w+4,w+3)}}const h=new d0;return h.setAttribute("position",new vt(t,3)),h.setAttribute("uv",new vt(a,2)),h.setIndex(s),h.computeVertexNormals(),h}function mc(e=2.6,o=34){const t=[],a=[],s=[],r=l=>new O(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=r(c),p=.035*(1-c*.8);t.push(v.x-p,v.y+.01,v.z,v.x+p,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const h=new O(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,f=r(i),c=n(i);for(const v of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),d=new O(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),x=t.length/3,b=3;for(let w=0;w<=b;w++){const g=w/b,k=f.clone().addScaledVector(d,p*g).addScaledVector(h,-.22*p*g*g),P=.042*(1-g*.75);t.push(k.x-c.x*P,k.y-c.y*P,k.z-c.z*P,k.x+c.x*P,k.y+c.y*P+.004,k.z+c.z*P),a.push(0,g,1,g)}for(let w=0;w<b;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const u=new d0;return u.setAttribute("position",new vt(t,3)),u.setAttribute("uv",new vt(a,2)),u.setIndex(s),u.computeVertexNormals(),u}const Ea=new o0,qs=new uo,xn=new W1,bn=new O,Is=new O;function st(e,o,t,a,s,r,n,h,u){xn.set(s,r,n,"YXZ"),qs.setFromEuler(xn),bn.set(o,t,a),Is.set(h,h,h),Ea.compose(bn,qs,Is),e.add(Ea,u)}function Pt(e,o=0){return o===1?new qe(D(e,.04,.075),D(e,.12,.2),D(e,.03,.055)):o===2?new qe(D(e,.09,.15),D(e,.18,.27),D(e,.045,.08)):new qe(D(e,.05,.11),D(e,.15,.27),D(e,.03,.065))}function K0(e){return new qe(D(e,.55,.78),D(e,.015,.05),D(e,.2,.36))}function gc(e,o,t,a,s=[]){const r=new s0;r.name="foliage";const n=Xe(20261212),h=new a0(ms(),e.leaves),u=new a0(ms(.55),e.leaves),l=new a0(ms(.7),e.leaves),i=new a0(ha(3),e.bracts),f=new a0(ha(5),e.bracts,!1),c=new a0(vc(),e.fronds),v=new a0(mc(),e.fronds),p=new a0(la(.16),e.fronds),d=new a0(la(.05,.2),e.leaves,!1),x=[],b=[],w=new a0(ha(3),e.bracts,!1),g=new a0(ms(.5),e.bark,!1),k=new a0(la(.035,.15),e.leaves,!0),P=Xe(4242),z=new We,M=[],m=[],A=[],E=[],W=[],U=[],j=Math.max(.3,t),R=(S,y,C,I,_,F,V,H,X=M)=>{const B=Math.hypot(I-S,_-y,F-C),re=new Jt(H,V,B,7,1,!0);re.translate(0,B/2,0);const Se=new O(I-S,_-y,F-C).normalize();re.applyQuaternion(new uo().setFromUnitVectors(new O(0,1,0),Se)),re.translate(S,y,C),X.push(re)},ae=(S,y)=>.055*Math.sin(18*S.x+13*S.y+22*S.z+y),ie=(S,y,C,I,_)=>{const F=new Oo(I,I>.3?2:1),V=F.getAttribute("position");for(let H=0;H<V.count;H++){const X=new O().fromBufferAttribute(V,H),B=1+ae(X,S);V.setXYZ(H,X.x*B,X.y*B*_,X.z*B)}F.translate(S,y,C),x.push(F)},Q=(S,y,C,I,_,F,V=h,H=.09,X,B=n)=>{ie(S,y,C,I*.94,.85);const re=Math.round(_*j);for(let Se=0;Se<re;Se++){const se=B()*2-1,me=B()*Math.PI*2,be=I*(.79+.14*Math.cbrt(B())),ke=Math.sqrt(1-se*se)*Math.cos(me),Ae=Math.sqrt(1-se*se)*Math.sin(me),De=S+ke*be,_e=y+se*be*.85,Ne=C+Ae*be;if(!(_e<.02))if(X&&B()<X.frac)st(X.sc,De,_e,Ne,B()*6,B()*6,B()*6,X.size*D(B,.7,1.3),X.col());else{const Be=Math.atan2(ke,Ae);st(V,De,_e,Ne,Math.acos(Math.max(-1,Math.min(1,se)))+D(B,-.5,.5),Be+D(B,-.6,.6),D(B,-.6,.6),H*D(B,.75,1.25),Pt(B,F))}}};for(const S of s){const y=S.hall?Ps([h.mats,h.cols,x]):void 0;Q(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,h,.092,S.flower==="red"?{col:()=>new qe(.72,D(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),y==null||y()}const q=Xe(2520),N=(S,y,C,I,_,F,V,H)=>{const X=ye+(I+C)/2,[B,re]=Y(Me,S,y),Se=ye+C+.04;R(B,ye+(S===8.25?.43:.28),re,B,Se,re,.029,.019);for(const De of[-1,1]){const[_e,Ne]=Y(Me,S+_*De*.45,y+F*De*.4);R(B,Se,re,_e,X,Ne,.017,.007)}const se=new Oo(1,4),me=se.getAttribute("position"),be=De=>Math.sign(De)*Math.pow(Math.abs(De),S===8.25?.72:.51);for(let De=0;De<me.count;De++){const _e=me.getX(De),Ne=me.getY(De),Be=me.getZ(De),ot=Math.sin(_e*7+Ne*6+Be*5+S*y),Ze=S===8.25?1+.095*ot+.075*Math.cos(10*Be-5*_e+y)+.08*Ne:1+.047*ot,[rt,Mt]=Y(Me,S+be(_e)*_*Ze,y+V*Ne+be(Be)*F*Ze*(.94+.1*Ne));me.setXYZ(De,rt,X+(be(Ne)*Ze+V*Be*2)*(I-C)/2,Mt)}se.computeVertexNormals(),x.push(se);const ke=new O,Ae=new O;for(let De=0;De<H*j;De++){const _e=Math.floor(q()*me.count/3)*3;ke.fromBufferAttribute(me,_e).lerp(Ae.fromBufferAttribute(me,_e+1),q()),ke.lerp(Ae.fromBufferAttribute(me,_e+2),q()**2);const Ne=Math.atan2(ke.x-B,ke.z-re)+D(q,-.85,.85),Be=Math.PI/2-(ke.y-X)*1.8+D(q,-.7,.7),ot=Yo.smoothstep((ke.y-X)/(I-C),.11,.46),Ze=Pt(q,1).multiplyScalar(D(q,.55,1.22)+(ke.y-X)*.45);S===8.25&&Ze.multiplyScalar(.57+.23*ot),Ze.multiply(new qe(.71+1.85*ot,.77+1.21*ot,.78+.24*ot)),st(h,ke.x,ke.y,ke.z,Be,Ne,q()*6.28,D(q,.055,De%9===0?.19:.12),Ze)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500);const K=Xe(2202),[J,ze]=Y(Me,9.66,-.94),Te=ye+1.99,[Le,Je]=Y(Me,9.636,-.93);R(Le,ye+.28,Je,J,Te,ze,.055,.034);const ht=new Gn(1,1,1,9),ut=ht.getAttribute("position");for(let S=0;S<ut.count;S++){const y=Math.floor(S/2)/9;ut.setXYZ(S,ut.getX(S)*.043*(1-y**3),.26*y-1.06*y*y,.45*(1-(1-y)**2))}ht.computeVertexNormals();const at=new a0(ht,e.fronds),et=Xe(2519);for(let S=0;S<86;S++){const y=S%5===0,C=y?D(et,-1.65,-1.16):D(et,-.41,.18),I=S*2.4,_=D(et,-.42,.42),F=y?D(et,.39,.69):D(et,.7,1.14),H=-(Me.cx*Math.sin(I)+Me.cz*Math.cos(I))*(.45*Math.cos(C)-.8*Math.sin(C)),X=(xt.hw-.97)/Math.max(.01,H);st(at,J,Te,ze,C,I,_,Math.min(F,X),Pt(et,2).multiplyScalar(D(et,.32,1.02)))}for(let S=0;S<290;S++)K();for(const S of[-1,1]){const[y,C]=Y(Me,S<0?11.15:11.55,S*.94),I=ye+2.44;R(y,ye+.25,C,y,I,C,.046,.025);for(let _=0;_<8;_++){const F=_===0,V=D(K,10,12.8),H=S*D(K,.23,1),X=D(K,3.24,3.61),[B,re]=F?Y(Me,S<0?10.48:11.06,S<0?-.17:.09):Y(Me,V,H),Se=F?S<0?3.5:3.38:X;R(y,I,C,B,Se,re,.021,.006),Q(B,Se,re,D(K,.24,.43),240,2,h,.12,{col:()=>K0(K),frac:.027,sc:i,size:.054},K)}}const pe=Xe(2521);for(const S of[-1,1]){const[y,C]=Y(Me,S<0?11.15:11.55,S*.94),[I,_]=Y(Me,S<0?10.35:10.83,S*.17),F=ye+2.75;R(y,ye+2.44,C,I,F,_,.018,.009);for(let V=0;V<7;V++){const H=.22+.13*V,X=[y+(I-y)*H,F-.31*(1-H),C+(_-C)*H],B=S<0?10.5:11,[re,Se]=Y(Me,B+D(pe,-.32,.32),S*(.64-.79*H+D(pe,-.14,.14))),se=D(pe,2.82,3.13);R(...X,re,se,Se,.008,.002);for(let me=0;me<56*j;me++){const be=D(pe,.18,1);st(h,X[0]+be*(re-X[0]),X[1]+be*(se-X[1]),X[2]+be*(Se-X[2]),D(pe,.3,2.95),me*2.4,pe()*6.28,D(pe,.068,.145),Pt(pe,2).multiplyScalar(D(pe,.7,1.65)))}}}for(const S of[-1,1]){const y=Tt.a0+(S<0?1.7:1.1),[C,I]=Y(Me,y,S*(Tt.path+.14)),_=ye+.49;R(C,ye,I,C,_,I,.032,.019);for(let F=0;F<5;F++){const[V,H]=Y(Me,y+D(K,-.35,.35),S*D(K,.5,1.02)),X=_+D(K,.08,S<0?.86:.49);R(C,_,I,V,X,H,.014,.005),Q(V,X,H,D(K,.18,.32),118,2,h,.115,void 0,K)}}const Pe=Xe(3164),{from:Ue,to:dt}=_t.lane,Ve=mt(dt,[dt[0]-Ue[0],dt[1]-Ue[1]]),Dt=[[1.98,1.53,.57,.45],[2.43,1.56,1.07,.53],[2.85,1.48,.6,.48],[3.47,1.57,.98,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]];for(const[S,[y,C,I,_]]of Dt.entries()){const[F,V]=Y(Ve,-y,C),H=I+D(Pe,-.04,.04);if(R(F,0,V,F,H,V,.078,.055),S===1||S===3){const X=new L1(.055,7,-Math.PI/2);M.push(X.rotateX(-Math.PI/2).translate(F,H,V))}for(let X=0;X<19;X++){const B=(X<6?.15:.66)+Pe()*.61,re=_*D(Pe,.64,1.04);st(c,F,H,V,-B,2.4*X+S,.19*Math.sin(3*S+X),re,Pt(Pe,2))}}for(const S of[-1,1])for(const y of[1.3,2.2,4.7,5.6,6.5,7.4]){const[C,I]=Y(At,y,S*.97);for(const _ of[-.23,0,.23])for(let F=0;F<32;F++)st(p,C+_*At.ax,.313,I+_*At.az,-D(Pe,.18,1.35),2.4*F,0,D(Pe,.25,.49),Pt(Pe,2).multiplyScalar(F%4?1:2.4))}const Ct=Ka.trees[0],[It,nt]=Ct.point;R(It,0,nt,It,1.55,nt,.068,.044),Q(It,1.65,nt,.65,820,1,h,.08),W.push({x:It,z:nt,r:.14});const Oe=(S=!1)=>Ps([...[h,u,l,i,f,c,v,p,d,w,g,k].flatMap(y=>[y.mats,y.cols]),...S?[]:[W,U],x,b,M,A,E,z.idx]),Gt=o.beds;for(let S=0;S<Gt.length;S++){const y=Gt[S];if(y.width<.3)continue;const[C,I]=Ke(r0,y.x,y.z),_=C>.7&&C<2.2&&I<0&&I>-1.55,[F,V]=Ke(Me,y.x,y.z),X=y.lane==="elena-north"&&Math.abs(F+2.86)<.12&&Math.abs(V)<2.42?Oe(!0):y.lane==="cervantes"&&(_||va(y.x,y.z))?Oe():void 0,B=Gt[S-1];B&&B.lane===y.lane&&Math.hypot(B.x-y.x,B.z-y.z)<.9;const re=Math.floor(y.s/6.5)+(y.nx>0?100:0),Se=Xe(re*7919+y.lane.length*31)(),se=y.width;{const me=Math.min(.42,se*.55),be=[new qe(.85,.8,.72),new qe(.75,.22,.42),new qe(.45,.3,.75),new qe(.9,.55,.08)][Math.floor(Xe(re*31+7)()*4)];se>.8&&S%3===1&&Q(y.x,.45,y.z,Math.min(.5,se*.4),180,0,h,.08),Q(y.x,.18,y.z,me,150,0,h,.07,{col:()=>be.clone().multiplyScalar(D(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const me=y.lane==="garden"?ye:0,be=-y.nz,ke=y.nx;if(S%2===0&&se>.35){const De=new ys(1,12,6,0,Math.PI*2,0,Math.PI/2);De.scale(Math.min(.6,se*.6),.2+.06*P(),.45),De.rotateY(Math.atan2(y.nx,y.nz)),De.translate(y.x,me+.08,y.z),b.push(De);const _e=Xe(S*977+re)();if(_e<.5){const Ne=Math.min(.62,se*.5)*D(P,.85,1.15);if(Q(y.x,me+.14+Ne*.75,y.z,Ne,560,0,h,.095,P()<.35?{col:()=>new qe(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P),y.lane==="elena-north"&&y.nx<0&&Math.abs(y.s-29.25)<.1){const Be=Xe(2461),ot=new O(0,1,0);for(let Ze=0;Ze<Math.round(560*Math.sqrt(j));Ze++){const rt=D(Be,-.63,1),Mt=Be()*Math.PI*2,Lt=Math.sqrt(1-rt*rt),Wt=new O(Lt*Math.cos(Mt),rt,Lt*Math.sin(Mt)),Bt=Wt.clone().multiplyScalar(.94*Ne);Bt.multiplyScalar(.94+ae(Bt,y.x));const vo=new O(y.x+Bt.x,me+.14+Ne*.75+.85*Bt.y,y.z+Bt.z);for(let A0=0;A0<4;A0++){const R0=Mt+2.4*A0,Io=Wt.clone().add(new O(.71*Math.cos(R0),D(Be,-.28,.68),.71*Math.sin(R0))).normalize();qs.setFromUnitVectors(ot,Io).multiply(new uo().setFromAxisAngle(ot,Be()*Math.PI)),Is.setScalar(D(Be,.082,.132)),u.add(Ea.compose(vo,qs,Is),Pt(Be,1).multiplyScalar(D(Be,.72,1.62)))}}}}else if(_e<.72){const Ne=_e>.56,Be=Math.round(120*j);for(let ot=0;ot<Be;ot++){const Ze=P()*Math.PI*2,rt=Math.sqrt(P())*Math.min(.32,se*.4),Mt=y.x+Math.cos(Ze)*rt,Lt=y.z+Math.sin(Ze)*rt,Wt=D(P,.5,.9)*(1-rt*.8),Bt=new qe(D(P,.12,.2),D(P,.2,.28),D(P,.12,.18));st(k,Mt,me+.1,Lt,D(P,-.35,.35)+(rt>.2?.2:0),P()*6.3,D(P,-.3,.3),Wt,Bt),Ne&&P()<.45&&st(f,Mt+D(P,-.03,.03),me+.1+Wt*.95,Lt+D(P,-.03,.03),P()*6,P()*6,P()*6,.022,new qe(D(P,.32,.42),D(P,.2,.26),D(P,.62,.78)))}}else{for(let Be=0;Be<16;Be++){const ot=Be/16*Math.PI*2+P()*.3,Ze=Be<5?D(P,.15,.4):D(P,.6,1.15),rt=new qe(D(P,.17,.22),D(P,.26,.32),D(P,.22,.27));st(p,y.x,me+.16,y.z,-Ze,ot,0,D(P,.75,1),rt)}W.push({x:y.x,z:y.z,r:.3})}}const Ae=Math.round(D(P,2,6)*j);for(let De=0;De<Ae;De++){const _e=se/2+.16+Math.pow(P(),2)*.4,Ne=D(P,-.35,.35),Be=y.x-y.nx*_e+be*Ne,ot=y.z-y.nz*_e+ke*Ne;P()<.7?st(w,Be,me+.004,ot,-Math.PI/2+D(P,-.2,.2),P()*6.3,0,D(P,.025,.04),K0(P)):st(g,Be,me+.006,ot,-Math.PI/2+D(P,-.25,.25),P()*6.3,0,D(P,.05,.08),new qe(D(P,.45,.6),D(P,.3,.4),D(P,.12,.18)))}}if(Se<.2){const me=.75+.35*Xe(re*13)(),be=new Xo(.62,me,Math.min(se,.95)*.9);be.lookAt(new O(y.nx,0,y.nz)),be.translate(y.x,me/2,y.z),x.push(be);const ke=340;for(let Ae=0;Ae<ke*j;Ae++){const De=n(),_e=D(n,-.3,.3),Ne=Math.min(se,.95)*.45,Be=De<.35?D(n,-Ne,Ne):(De<.7?-1:1)*(Ne-.002),ot=y.x-y.nz*_e+y.nx*Be,Ze=y.z+y.nx*_e+y.nz*Be,rt=De<.35?me-.002:D(n,.05,me);st(u,ot,rt,Ze,D(n,-1.5,1.5),n()*6.3,D(n,-1,1),.065*D(n,.8,1.2),Pt(n,1))}}else if(Se<.62){if(S%2===0){const me=Math.min(.55,se*.55),be=Se<.52;Q(y.x,me*.95,y.z,me,160,0,h,.07,be?{col:()=>new qe(D(n,.3,.4),D(n,.45,.55),D(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new qe(.75,D(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Se<.8){if(S%2===0){const me=Math.round(16*j);for(let be=0;be<me;be++){const ke=n()*Math.PI*2,Ae=D(n,.3,1.1);st(l,y.x+D(n,-.2,.2),D(n,.05,.3),y.z+D(n,-.2,.2),-Ae,ke,0,D(n,.22,.38),Pt(n,0))}}}else if(Se<.88&&S%6===0&&se>.6){for(let me=0;me<3;me++){const be=me/3*Math.PI*2+n(),ke=D(n,.38,.5);Q(y.x+Math.cos(be)*.22,ke*.95+D(n,0,.25),y.z+Math.sin(be)*.22,ke,200,0,h,.075,{col:()=>new qe(.9,.86,.78),frac:.05,sc:f,size:.02})}W.push({x:y.x,z:y.z,r:.35})}else Q(y.x,.18,y.z,.3,90,0,h,.07);X==null||X()}const l0=S=>{const y=new os(S.map(([B,re,Se])=>{const[se,me]=Y(Me,B,re);return new O(se,Se,me)})),C=y.getLength(),I=S.length*3,_=10,F=new es(y,I,1,_),V=F.getAttribute("position"),H=F.getAttribute("normal"),X=new O;for(let B=0;B<=I;B++){const re=B/I;y.getPointAt(re,X);const Se=y.getUtoTmapping(re,re*C)*(S.length-1),se=Math.min(S.length-2,Math.floor(Se)),me=Yo.lerp(S[se][3],S[se+1][3],Se-se);for(let be=0;be<=_;be++){const ke=B*(_+1)+be,Ae=me*(1+.075*Math.sin(6*Math.PI*be/_+3*re));V.setXYZ(ke,X.x+Ae*H.getX(ke),X.y+Ae*H.getY(ke),X.z+Ae*H.getZ(ke))}}return m.push(F),y},Zt=Xe(2538);for(let S=0;S<22;S++){const y=2.45-S*.228,[C,I]=Y(Me,-2.49+.01*y,y),_=D(Zt,.275,.33);R(C,0,I,C,_,I,.022,.012,m),Q(C,_,I,.166,91,1,u,.061,void 0,Zt);const[F,V]=Y(Me,-3.18+.01*y,y);R(F,0,V,F,.145,V,.014,.007,m),Q(F,D(Zt,.135,.235),V,.17,48,1,h,.081,void 0,Zt)}const M0=Xe(22032),[ft,T]=Y(Me,-2.96,.36);for(let S=0;S<8;S++){const y=D(M0,-3.05,-2.82),C=.045+S*.084,[I,_]=Y(Me,y,C),F=D(M0,.68,.85)-.28*Math.abs(C-.38);R(ft,0,T,I,F,_,.017,.006,m);for(let V=0;V<3;V++){const H=.33+V*.23,[X,B]=Y(Me,y+D(M0,-.055,.078),C+D(M0,-.045,.045)),re=F*H+.105;R(ft+(I-ft)*H,F*H,T+(_-T)*H,X,re,B,.006,.002,m),Q(X,re,B,D(M0,.112,.156),52,V===2?2:1,h,.084,void 0,Zt)}}{((I,_,F,V,H)=>{for(let X=0;X<H*j;X++){const B=P()*_,Se=(P()<.5?-1:1)*(F-.03-Math.pow(P(),3)*.4),se=I.ox+I.ax*B+I.cx*Se,me=I.oz+I.az*B+I.cz*Se;P()<.62?st(w,se,V+.006,me,-Math.PI/2+D(P,-.45,.45),P()*6.3,D(P,-.3,.3),D(P,.04,.065),K0(P).multiplyScalar(D(P,.85,1.25))):st(g,se,V+.012,me,-Math.PI/2+D(P,-.6,.6),P()*6.3,D(P,-.6,.6),D(P,.07,.11),new qe(D(P,.42,.58),D(P,.28,.38),D(P,.1,.16)))}})(yt,Nt,ct,He,64);const y=Xe(60613);((I,_,F,V,H,X)=>{for(let B=0;B<X;B++){const re=D(y,_,F),se=(B%2===0?-1:1)*(V-D(y,.28,.8)),me=Math.round(D(y,7,15));for(let be=0;be<me;be++){const ke=Math.pow(y(),.7)*D(y,.16,.32),Ae=y()*Math.PI*2,De=re+Math.cos(Ae)*ke*1.6,_e=Math.max(-V+.22,Math.min(V-.22,se+Math.sin(Ae)*ke)),Ne=I.ox+I.ax*De+I.cx*_e,Be=I.oz+I.az*De+I.cz*_e;if(y()<.72)st(w,Ne,H+.006+be*4e-4,Be,-Math.PI/2+D(y,-.3,.3),y()*6.3,D(y,-.25,.25),D(y,.075,.11),K0(y).multiplyScalar(D(y,1,1.3)));else{const Ze=y()<.5?new qe(D(y,.5,.62),D(y,.33,.42),D(y,.1,.15)):new qe(D(y,.32,.42),D(y,.2,.26),D(y,.08,.12));st(g,Ne,H+.02,Be,-Math.PI/2+D(y,-.7,.7),y()*6.3,D(y,-.9,.9),D(y,.11,.16),Ze)}}}})(yt,1,Nt-.3,ct,He,3)}for(const S of o.climbers){const y=S.q[0]-S.p[0],C=S.q[1]-S.p[1],I=Math.hypot(y,C);if(I<1)continue;const _=y/I,F=C/I,[V,H]=y0(...S.p),X=V>29&&V<29.6&&H<-1.7&&H>-2.1,B=V>8&&V<26.1&&Math.abs(H)<2.3||X?Oe():void 0,[re,Se]=Ke(Me,...S.p),se=Math.hypot(re+3.384,Se-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(S.top-1.95)<.01,me=Math.max(1,Math.floor(I/3.2));for(let be=0;be<me;be++){if(n()>.8&&S.base===void 0)continue;const ke=(be+.5)*(I/me)+(S.base===void 0?D(n,-.6,.6):0),Ae=S.base===void 0?D(n,1.4,2.6):I,De=S.p[0]+_*(S.stemAt??ke)+S.n[0]*.12,_e=S.p[1]+F*(S.stemAt??ke)+S.n[1]*.12;if(a(De,_e,.05))continue;const Ne=se&&be===0?Oe():void 0,Be=0;R(De-S.n[0]*.06,Be,_e-S.n[1]*.06,De-S.n[0]*.04,S.top*.7,_e-S.n[1]*.04,.045,.028);for(let Ze=0;Ze<2;Ze++){const rt=D(n,-.5,.5);n(),R(De-S.n[0]*.04,S.top*.45,_e-S.n[1]*.04,De+_*rt-S.n[0]*.03,S.top-D(n,.3,.6),_e+F*rt-S.n[1]*.03,.018,.01)}const ot=Math.round(Ae*62*j);for(let Ze=0;Ze<ot;Ze++){const rt=D(n,-.5,.5)*Ae,Mt=Math.pow(n(),.7),Lt=S.top+.2-Mt*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(rt*1.4));if(Lt<.25)continue;const Wt=.08+D(n,0,.3)*(1-Mt*.6)+(Lt>S.top-.25?D(n,-.35,.05):0),Bt=D(n,.14,.26),vo=n(),A0=Math.round(D(n,14,26)),R0=K0(n);vo<.25&&R0.setRGB(D(n,.42,.55),D(n,.01,.03),D(n,.08,.14));for(let Io=0;Io<A0+14;Io++){const Ua=D(n,-1,1)*Bt,f1=D(n,-1,.6)*Bt,$a=D(n,-.4,1)*Bt,Bs=S.p[0]+_*(ke+rt+Ua)+S.n[0]*(Wt+$a),rs=Lt+f1,Hs=S.p[1]+F*(ke+rt+Ua)+S.n[1]*(Wt+$a);if(!(rs<.15)&&!(a(Bs,Hs,-.05)&&rs<2))if(Io<A0){const u1=R0.clone().multiplyScalar(D(n,.8,1.15));st(i,Bs,rs,Hs,n()*6,n()*6,n()*6,D(n,.045,.07),u1)}else st(h,Bs,rs,Hs,n()*6,n()*6,n()*6,D(n,.08,.12),Pt(n,1))}}for(const Ze of[1.2,2,2.8]){if(S.base!==void 0||Ze>S.top-.15||Ze<Be+.3)continue;const rt=S.p[0]+_*ke+S.n[0]*.035,Mt=S.p[1]+F*ke+S.n[1]*.035;z.obox(rt,Mt,_,F,Ae+.4,.008,Ze-.004,Ze+.004)}Ne==null||Ne(),U.push({x:De,z:_e,kind:"cicada"})}if(se){const be=Xe(2203),ke=Xe(22033),Ae=(De,_e,Ne=!1)=>{const Be=l0(De.map(([ot,Ze],rt)=>{const[Mt,Lt]=Ke(Me,S.p[0]+_*ot+S.n[0]*.094,S.p[1]+F*ot+S.n[1]*.094);return[Mt,Lt,Ze,_e*.77**rt]}));for(let ot=1;ot<De.length;ot++)if(!(De[ot][1]<.9))for(let Ze=0;Ze<4;Ze++){const rt=Be.getPoint((ot-1+(Ze+.85)/4)/(De.length-1)),Mt=(Ze%2?-1:1)*D(ke,.065,.19),Lt=D(ke,.032,.125),Wt=rt.clone().add(new O(_*Mt+S.n[0]*Lt,D(ke,-.14,.09),F*Mt+S.n[1]*Lt));R(rt.x,rt.y,rt.z,Wt.x,Wt.y,Wt.z,.004,.0015,m);for(let Bt=0;Bt<Math.round(17*j);Bt++){const{x:vo,y:A0,z:R0}=rt.clone().lerp(Wt,be());Ne&&Bt%5===0&&st(i,vo,A0,R0,be()*6,be()*6,be()*6,.063,K0(be)),st(h,vo,A0,R0,D(be,.2,2.9),be()*6.28,be()*6.28,D(be,.082,.153),Pt(be,1).multiplyScalar(D(be,.4,.95)))}}};Ae([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Ae([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Ae([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Ae([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Ae([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Ae([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Ae([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Ae([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Ae([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Ae([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Ae([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}B==null||B()}const $=(S,y,C,I,_)=>{if(a(S,y,.3))return;const F=Xe(Math.round(S*1009+y*1709)),V=Xe(Math.round(y*1777+S*379)),H=new O(S+D(F,-.14,.14),C*.49,y+D(F,-.14,.14));R(S,0,y,H.x,H.y,H.z,.16,.11);const X=_?6:5;for(let B=0;B<=X;B++){const re=B*2*Math.PI/X+D(F,-.25,.25),Se=B===X?0:I*D(F,.36,.52),se=new O(S+Math.cos(re)*Se,C*(B===X?.87:D(F,.65,.78)),y+Math.sin(re)*Se);R(H.x,H.y,H.z,se.x,se.y,se.z,.084,.043);for(let me=0;me<6;me++){const be=re+me*2.4,ke=I*D(F,.11,.27),Ae=se.clone().add(new O(ke*Math.cos(be),I*D(F,-.025,.21),ke*Math.sin(be)));R(se.x,se.y,se.z,Ae.x,Ae.y,Ae.z,.034,.012);const De=I*D(F,.14,.21);ie(Ae.x,Ae.y,Ae.z,De*.82,.84);for(let _e=0;_e<18;_e++){const Ne=_e*2.4+be,Be=(_e+.5)/9-1,ot=Math.sqrt(1-Be*Be),Ze=new O(Math.cos(Ne)*ot,Be*.84,Math.sin(Ne)*ot).multiplyScalar(De),rt=Ae.clone().addScaledVector(Ze,.53),Mt=Ae.clone().add(Ze);R(Ae.x,Ae.y,Ae.z,Mt.x,Mt.y,Mt.z,.011,.004);for(let Lt=0;Lt<Math.ceil(6+6*j);Lt++){const Wt=Mt.clone().lerp(rt,V()*.42);st(h,Wt.x,Wt.y,Wt.z,D(V,.55,2.25),Math.PI/2-Ne+D(V,-1.35,1.35),D(V,-.75,.75),D(V,.1,.18),Pt(V,me%3===0?2:0))}}}}W.push({x:S,z:y,r:.3}),U.push({x:S,z:y,kind:"cicada"})},Z=(S,y,C)=>{const I=S+D(n,-.4,.4),_=y+D(n,-.4,.4);R(S,0,y,I,C,_,.26,.2,A),R(I,C-.6,_,I,C+.15,_,.3,.34,A);const F=26;for(let V=0;V<F;V++){const H=V%3===0,X=H?D(n,.35,.75):D(n,-.45,.1),B=V*2.399+n()*.25;st(v,I,C+(H?.12:0),_,X,B,D(n,-.15,.15),(H?.75:1)*D(n,.9,1.15),Pt(n,2))}W.push({x:S,z:y,r:.35})},te=(S,y,C)=>{R(S,0,y,S,C*.3,y,.12,.1);const I=new Jt(.06,.5,C-.7,10,6),_=I.getAttribute("position");for(let V=0;V<_.count;V++){const H=_.getY(V)/(C-.7)+.5,X=Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(_.getZ(V),_.getX(V)),re=X*(.9+.15*Math.sin(B*5+H*9));_.setXYZ(V,Math.cos(B)*re,_.getY(V),Math.sin(B)*re)}I.computeVertexNormals(),I.translate(S,.7+(C-.7)/2,y),x.push(I);const F=Math.round(1700*j);for(let V=0;V<F;V++){const H=n(),X=.6+H*(C-.6),B=.55*Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,re=n()*Math.PI*2;st(u,S+Math.cos(re)*B,X,y+Math.sin(re)*B,D(n,-1.2,0),re+Math.PI/2,D(n,-.5,.5),D(n,.13,.18),Pt(n,1))}},[ce,oe]=Y(Me,-2.93,-.24);if(!a(ce,oe,.3)){const S=Xe(22031);l0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),l0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const y=Xe(22034);for(const C of[-1,1]){const I=C<0?-.88:.36,_=C<0?2.24:2.56;for(let F=0;F<5;F++){const V=D(S,-3.05,-2.42),H=C*(.32+F*.29),X=D(S,2.71,3.16),B=l0([[-2.86,I,_,.033],[(V-2.86)/2,I*.45+H*.55,_+(X-_)*.37,.021],[V,H,X,.008]]),[re,Se]=Y(Me,V,H);Q(re,X,Se,D(S,.26,.41),162,1,h,.155,void 0,y);const se=B.getPoint(.64),[me,be]=Y(Me,V+.115,H+C*.09),ke=Math.max(2.45,X-.28);R(se.x,se.y,se.z,me,ke,be,.014,.003,m),Q(me,ke,be,D(S,.124,.195),59,1,h,.14,void 0,y)}}}$(-149.3,37,4.6,2.6,!0),$(-147.2,42.8,4.2,2.4,!0),$(-168.46,11.7,6,3.4,!1),$(-163,15.9,5.2,3,!1),$(-175.35,7,4.4,3,!0),$(-157.2,61.8,4,2.2,!0),$(-139,47,5,3,!1),$(-166.5,79.7,4.2,2.4,!0);const ne=Oe();Z(-188.4,75.6,9),ne();for(const[S,y,C]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Z(S,y,C);for(const[S,y,C]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])te(S,y,C);const fe=(S,y,C)=>{for(let _=0;_<34;_++){const F=_/34,V=.15+F*1.15,H=new qe(D(n,.1,.14),D(n,.2,.25),D(n,.15,.19));st(p,S,.04,y,-V,_*2.399+n()*.2,0,C*(1.05-F*.45)*D(n,.9,1.1),H)}W.push({x:S,z:y,r:.35*C+.2})},ue=(S,y,C=1)=>{for(let I=0;I<12;I++){const _=n()*6.3,F=D(n,.1,.6);R(S,0,y,S+Math.sin(_)*Math.sin(F)*.5*C,Math.cos(F)*.5*C,y+Math.cos(_)*Math.sin(F)*.5*C,.012*C,.01*C),st(p,S+Math.sin(_)*Math.sin(F)*.5*C,Math.cos(F)*.5*C,y+Math.cos(_)*Math.sin(F)*.5*C,-F-.2,_,D(n,-.3,.3),D(n,.5,.75)*C,Pt(n,0))}for(let I=0;I<4;I++){const _=S+D(n,-.25,.25),F=D(n,.85,1.1)*C,V=y+D(n,-.25,.25);R(S,0,y,_,F,V,.009*C,.005*C),st(f,_,F,V,0,n()*6,1.4,.06,new qe(.8,.28,.03))}W.push({x:S,z:y,r:.4})};Z(-169.9,11.6,5.4),Z(-169.7,28.4,4.3),ue(-178.87,26.5,2.4),ue(-178.15,26.19,2.1),ue(-172.2,28.4),fe(-178,28.1,.75),fe(-183.1,12.5,.9),fe(-169.4,12.2,.7);const le=(S,y,C,I,_,F,V=0)=>{const H=Math.hypot(C-S,I-y),X=(C-S)/H,B=(I-y)/H,re=new Xo(H-V,_-.08,F-.1);re.rotateY(-Math.atan2(B,X)),re.translate((S+C-V*X)/2,(_-.08)/2,(y+I-V*B)/2),x.push(re);const Se=Math.round(H*F*260*j);for(let se=0;se<Se;se++){const me=D(n,0,H-V),be=n();let ke=D(n,-.5,.5)*F,Ae=D(n,.05,_);be<.4?Ae=_+D(n,-.04,.02):ke=(be<.7?-.5:.5)*F+D(n,-.03,.03),st(u,S+X*me-B*ke,Ae,y+B*me+X*ke,D(n,-1.5,1.5),n()*6.3,D(n,-1,1),.07*D(n,.8,1.2),Pt(n,1))}for(let se=.3;se<H-V;se+=.6)W.push({x:S+X*se,z:y+B*se,r:F*.5+.05})};for(const[S,y,C]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){le(...Y(kt,S,1.23),...Y(kt,y,1.23),C,.59);for(let I=S+.28;I<y;I+=.47){const[_,F]=Y(kt,I,1.11);Q(_,C-.1,F,.24,95,0,h,.072,{col:()=>new qe(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const S of[-1,1]){const y=Y(At,-.3,S*1.6),C=Y(At,-3.7,S*1.6);le(...y,...C,S>0?1.1:.74,.68)}le(Fe.x0+.6,Fe.z1-.55,Fe.x1-2.2,Fe.z1-.55,.85,.7),le(Fe.x0+.5,Fe.z0+.8,Fe.x0+.5,Fe.z1-2.6,.95,.7),le(Fe.x0+1.2,Fe.z0+.5,Fe.x1-3,Fe.z0+.5,.8,.6);{const S=Math.round(9e3*j);for(let y=0;y<S;y++){const C=D(n,Fe.x0+.9,Fe.x1-.3),I=D(n,Fe.z0+.9,Fe.z1-1);if(xa(C,I))continue;const _=new qe(D(n,.05,.1),D(n,.12,.2),D(n,.025,.045));st(d,C,0,I,D(n,-.35,.35),n()*6.3,D(n,-.3,.3),D(n,.06,.11),_)}}for(const S of Ka.trees.slice(1)){const[y,C]=S.point;R(y,0,C,y,S.trunk+.54,C,.065,.04),Q(y,S.trunk+S.crownHeight/2,C,S.crown/2,960,1,h,.076),W.push({x:y,z:C,r:.15})}for(const S of L0.cypresses)te(S.at[0],S.at[1],S.height);for(const S of Qo.planters){const y=(S.o[0]+S.o[1])/2;le(...Y(r0,S.s[0],y),...Y(r0,S.s[1],y),S.planting.height,.34);for(let C=S.s[0]+.2;C<S.s[1];C+=.37){const[I,_]=Y(r0,C,y);Q(I,D(Pe,1.14,1.38),_,.245,126,0,h,.068,{col:()=>new qe(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const S of Gs){const[y,C,I,_]=S;for(let F=0;F<3800*j;F++){const V=n(),H=n(),X=B=>(1-H)*(y[B]+(C[B]-y[B])*V)+H*(_[B]+(I[B]-_[B])*V);st(d,X(0),.098,X(1),D(n,-.38,.38),n()*6.28,0,D(n,.035,.076),Pt(n,2))}}for(const S of[-1,1]){const[y,C]=Y(wt,-1.55,S*1.34);for(let F=0;F<24;F++)st(l,y,He+.08,C,-D(Pe,.14,.83),F*2.4,0,D(Pe,.65,1.42),Pt(Pe,0));const[I,_]=Y(wt,Kt-1.65,S*.83);z.obox(I,_,1,0,.013,.013,2.82,3.46),Q(I,2.78,_,.36,325,1,h,.075);for(let F=0;F<6;F++){const V=F*2.39;for(let H=0;H<11;H++)st(h,I+Math.cos(V)*.22,2.73-H*.05,_+Math.sin(V)*.22,2.1,V+H,0,.135,Pt(Pe,0))}}Z(-122.57,81.95,7.1),$(-138.07,82.45,4.3,2.2,!0),$(-142.07,86.45,5.7,3.4,!1),$(-139.07,98.45,5.5,2.6,!1);for(const[S,y]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ue(S,y,2.6);le(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const y=S/32,C=-138.39+y*3.68,I=90.36+y*8.22;Q(C,D(Pe,1.27,1.48),I,D(Pe,.21,.32),90,1,h,.085,{col:()=>new qe(.71,.024,.04),frac:.085,sc:f,size:.057})}le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)Q(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,h,.08,{col:()=>new qe(.71,.024,.04),frac:.09,sc:f,size:.055});le(-135.95,83.3,-125,82.1,1.15,.65),le(-124.9,82.1,-118.3,83.5,1.14,.69),le(-118.2,86.22,-117.1,93.57,1.04,.85),le(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,y]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ue(S,y,2.38);$(-112.4,84.9,5.7,3.3,!1),Z(-111.8,89.3,8.7),te(-115.2,86.8,5.4);const ve=Xe(23612202);for(const S of[-1,1]){const y=(V,H,X)=>{const[B,re]=Y(Me,Tt.a0+V,S*H);return[B,ye+X,re]},C=y(.58,1.18,0),I=y(.26,1.09,1.19),_=y(.205,.99,2.28);R(...C,...I,.031,.019),R(...I,..._,.019,.013);const F=S>0?6:3;for(let V=0;V<F;V++){const H=.24+.77*V/(F-1),X=S>0&&(V===2||V===4||V===5),B=y(.095,H+.08,2.47+ve()*.055),re=y(-.21,H,X?2.74+ve()*.26:2.45+ve()*.12);R(..._,...B,.01,.007),R(...B,...re,.007,.004);const Se=y(-.25,H-.08,re[1]-ye-.16);R(...re,...Se,.004,.002);for(const[se,me]of[[B,re],[re,Se]])for(let be=0;be<29*j;be++){const ke=ve(),Ae=se[0]+ke*(me[0]-se[0]),De=se[1]+ke*(me[1]-se[1]),_e=se[2]+ke*(me[2]-se[2]);st(h,Ae,De,_e,ve()*3,be*2.4,ve()*6,D(ve,.064,.125),Pt(ve,1).multiplyScalar(D(ve,.78,1.68))),X&&be%4===0&&st(i,Ae,De,_e,ve()*6,ve()*6,ve()*6,.078,K0(ve))}}}const G=Xe(2361),L=(S,y,C=.065)=>{const[I,_]=Y(Me,Tt.a1-C,S);return[I,ye+y,_]},de=L(-.74,.65),ge=L(-.49,1.06);R(...L(-1.09,0,.2),...de,.026,.018),R(...de,...ge,.018,.012);for(const S of[-.96,-.69,-.38,-.16,.31,.72,.94]){const y=L(S*.78-.13,D(G,1.43,1.89)),C=L(S,D(G,1.94,2.24),.1);R(...ge,...y,.008,.005),R(...y,...C,.005,.002);for(let I=0;I<42*j;I++){const _=G(),F=y[0]+_*(C[0]-y[0]),V=y[1]+_*(C[1]-y[1]),H=y[2]+_*(C[2]-y[2]);st(h,F,V,H,G()*3,I*2.4,G()*6,D(G,.055,.098),Pt(G,1))}}const ee=(S,y,C,I,_,F,V)=>{const H=y<0,X=H?.138:.385,B=Xe(V),re=new Oo(1,3),Se=re.getAttribute("position"),se=Ae=>Math.sign(Ae)*Math.pow(Math.abs(Ae),H?.47:.86),me=X+_*.42;for(let Ae=0;Ae<Se.count;Ae++){const De=Se.getX(Ae),_e=Se.getY(Ae),Ne=Se.getZ(Ae),Be=Math.sin(8*De+4*_e+12*Ne+V),ot=y+I*se(Ne),[Ze,rt]=Y(Ve,-S+C*se(De)+.0101*ot,ot);Se.setXYZ(Ae,Ze,me+_*se(_e)*(.58+.045*Be),rt)}re.computeVertexNormals(),x.push(re);const be=new O,ke=new O;for(let Ae=0;Ae<F*j;Ae++){const De=3*Math.floor(B()*Se.count/3);if(be.fromBufferAttribute(Se,De).lerp(ke.fromBufferAttribute(Se,De+1),B()),be.lerp(ke.fromBufferAttribute(Se,De+2),1-Math.sqrt(B())),be.y<(H?.198:X+.004))continue;const _e=Yo.smoothstep(be.y,me,X+_),Ne=Pt(B,1).multiplyScalar(D(B,.65,1.28)+.46*_e);H||Ne.multiplyScalar(.68),Ne.r*=1.18+.3*_e,st(u,be.x,be.y,be.z,D(B,.25,1.82),Ae*2.4,B()*6.28,D(B,.036,H?.063:.074),Ne)}};ee(1.128,-1.347,.162,.382,.235,2950,28001),ee(1.38,-1.128,.205,.161,.224,1820,28002),ee(1.17,1.27,.16,.22,.13,400,29671),ee(1.46,1.55,.21,.18,.16,460,29672),ee(1.23,1.91,.19,.22,.19,510,29673);const xe=[h.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),k.build("herbs"),at.build("elena-straps")];if(z.vertexCount){const S=new je(z.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,r.add(S)}for(const S of xe)S&&r.add(S);const Ee=(S,y,C)=>{if(!S.length)return;const I=ho(S),_=new je(I,y);_.castShadow=!0,_.receiveShadow=!0,_.name=C,r.add(_)};return Ee(M,e.bark,"trunks"),m.length&&Ee(m,za(new qe(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ee(A,e.palmBark,"palm-trunks"),Ee(E,e.foliageCore,"hedge-cores"),Ee(x,e.foliageCore,"foliage-cores"),Ee(b,e.soilMound,"soil-mounds"),{group:r,obstacles:W,emitters:U}}function ho(e){const o=[],t=[],a=[],s=[];for(const n of e){const h=(n.index,n),u=o.length/3,l=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(h.index)for(let c=0;c<h.index.count;c++)s.push(h.index.getX(c)+u);else for(let c=0;c<l.count;c++)s.push(u+c);n.dispose()}const r=new d0;return r.setAttribute("position",new vt(o,3)),r.setAttribute("normal",new vt(t,3)),r.setAttribute("uv",new vt(a,2)),r.setIndex(o.length/3>65535?new Tn(s,1):new Cn(s,1)),r.computeBoundingSphere(),r}let Ft=[],Mo=[];function w0(e,o,t,a,s=28){const r=new qn(e.map(([n,h])=>new zt(n,h)),s);return r.translate(o,t,a),r}function Da(e,o,t=0){for(const a of u0)if(Y0(a,e,o).d<=a.hw+t)return!0;for(const a of jt)if(Ot(a,e,o,t))return!0;return e>Fe.x0-t&&e<Fe.x1+t&&o>Fe.z0-t&&o<Fe.z1+t}function wc(){const e=[];for(const t of u0)for(const a of di(t,t.front))e.push([Ht(a)]);e.push([Ht(gt(Me,-2.6,Yt+.01,-Ce-.3,Ce+.3))]);for(const{side:t,bays:a}of qo)for(const s of a)e.push([Ht(gt(Me,s-po/2-.04,s+po/2+.04,t*(Ce+.25),t*(Ce+ts+.12)))]);e.push([Ht(gt(Me,xt.a0,xt.a1,-xt.hw,xt.hw))]),e.push([Ht(gt(Me,Tt.a0-.01,Tt.a1+.3,-1.7-.32,Tt.hw+.32))]),e.push([Ht(gt(yt,-1,Nt+1.05,-ct-.3,ct+.3))]),e.push([Ht([[Fe.x0,Fe.z0],[Fe.x1,Fe.z0],[Fe.x1,Fe.z1],[Fe.x0,Fe.z1]])]);for(const t of Gs)e.push([Ht(t)]);e.push([Ht(Nn)]),e.push([Ht(gt(ns,-.4,4.55,-.6,.6))]),e.push([Ht(gt(wt,-1.2,Kt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([Ht(o)]),e}function Ht(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function yn(e,o,t){for(const a of e){if(!T0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)T0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function X0(e){return(o,t,a,s,r,n,h)=>{const u=(t+a)/2,l=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*l,f=e.p[1]+e.d[1]*u+e.n[1]*l;o.obox(i,f,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,h)}}function xc(e,o,t,a,s,r){const n=(v,p)=>[o.p[0]+o.d[0]*v+o.n[0]*p,o.p[1]+o.d[1]*v+o.n[1]*p],h=n(t,.02),u=n(a,.02),l=n(a,r),i=n(t,r),f=s-r*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[l[0],f,l[1]],[u[0],s,u[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=X0(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,f-.02,f)}function bc(e,o,t,a,s){const r=X0(o),n=s/2;q0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const p of[t-n+.1,t,t+n-.1])r(e.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let p=t-n+.04;p<=t+n-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(e.timber,t+p*n-.035,t+p*n+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)r(e.ironB,t+p*n-.009,t+p*n+.009,d-.009,d+.009,a,a+.95)}const h=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=a+2.55,l=h(t-n-.15,0),i=h(t+n+.15,0),f=h(t+n+.15,1.15),c=h(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],u-.42,c[1]],[f[0],u-.42,f[1]],[i[0],u,i[1]],[l[0],u,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],u-.05,l[1]],[i[0],u-.05,i[1]],[f[0],u-.46,f[1]],[c[0],u-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,u-.5,u-.42);for(const p of[-1,1])r(e.timberDark,t+p*(n+.05)-.05,t+p*(n+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,t+p*(n+.05)-.04,t+p*(n+.05)+.04,0,.08,u-1.1,u-.42)}function yc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new Ws(e);return t.colorSpace=_a,t.anisotropy=4,$e({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function fa(e,o,t,a,s=e.pane){const r=a-.51,[n,h]=Y(o,t,0);for(const u of[-.077,.077])for(const l of[-.077,.077])Re(e.ironB,o,t+u-.006,t+u+.006,l-.006,l+.006,r,r+.245);if(o===Me){Ft.push(w0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,h));for(const[f,c]of[[.252,.132],[.28,.084],[.345,.019]])Ft.push(new no(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,h));const u=gt(o,t-.074,t+.074,-.074,.074);for(let f=0;f<u.length;f++){const[c,v]=u[f],[p,d]=u[(f+1)%u.length];s.quad([c,r,v],[p,r,d],[p,r+.244,d],[c,r+.244,v])}e.ironB.horizontal(gt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=gt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[f,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=gt(o,t-f,t+f,-f,f);for(let p=0;p<4;++p){const d=(p+1)%4;e.ironB.quad([l[p][0],i,l[p][1]],[l[d][0],i,l[d][1]],[v[d][0],r-c,v[d][1]],[v[p][0],r-c,v[p][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else Re(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Re(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Ft.push(w0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,h)),o===Me?Ft.push(w0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,h)):Ft.push(w0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,h))}function Mn(e,o,t,a,s,r,n,h){const u=[o.d[0]*Math.cos(n)*h+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*h+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=l+u[0]*(a/2),c=i+u[1]*(a/2),v=[u[0]*h,u[1]*h];e.timber.obox(f,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(f,c,v[0],v[1],a,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(f+u[0]*p*(a/2-.025),c+u[1]*p*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let p=s+.08;p<r-.08;p+=.055)e.timber.obox(f,c,v[0],v[1],a-.08,.026,p,p+.035)}function e0(e,o,t,a,s,r,n,h=e.timber){o(h,t,t+.05,n,n+.035,s,r),o(h,a-.05,a,n,n+.035,s,r),o(h,t,a,n,n+.035,s,s+.06),o(h,t,a,n,n+.035,r-.06,r);for(let l=s+.08;l<r-.08;l+=.055)o(h,t+.04,a-.04,n+.005,n+.035-.004,l,l+.035)}function Rs(e,o,t,a,s,r,n,h=!1){const u=a/2+.06,l=.016,i=h?-.005:.01;for(let f=t-u+.05;f<=t+u-.04;f+=.105)o(e.ironG,f-l/2,f+l/2,n-l,n,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-u,t+u,n-l*1.4,n+.004,f-.012,f+.012),o(e.ironG,t-u-.01,t-u+.01,i,n,f-.01,f+.01),o(e.ironG,t+u-.01,t+u+.01,i,n,f-.01,f+.01);if(h)for(const f of[t-u,t+u])o(e.ironG,f-.008,f+.008,n-l,n,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,n,f-.008,f+.008),o(e.ironG,t+u-.008,t+u+.008,.02,n,f-.008,f+.008);o(e.painted,t-u-.08,t+u+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,n+.05,s-.1,s-.03)}let zs=[];function c1(e,o,t,a){e({obox:(r,n,h,u,l,i,f)=>zs.push([r,n,f,a])},o-.01,o+.01,0,.002,t,t+.01)}function q0(e,o,t,a,s,r){const n=a/2;c1(o,t,s-.11,n+.08);const h=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,h,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,h,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,h,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,h+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,h-.02,s-.11,s-.06)}function Mc(e,o,t,a,s){const r=a/2,n=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-r,t+r,-.04,0,0,n);const u=a>1.15?2:1,l=a/u;for(let i=0;i<u;i++){const f=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(h,f+.09,f+l-.09,0,.022,v,v+.52)}o(e.ironB,f+l*(i===0?.85:.15)-.015,f+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),c1(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function l1(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function Ta(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Sc(e,o,t){const a=X0(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,h=Wn.some(({facade:l})=>[o.p,o.q].every(([i,f])=>l.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),u=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),f=t(),c=f<.62&&t()<.55;!h&&f<.62?(q0(e,a,i,.8,1,2),c?(e0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),e0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(e0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),e0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(q0(e,a,i,.5,1.45,1.95),Rs(e,a,i,.5,1.45,1.95,.1)),u&&t()<.85&&(q0(e,a,i,.8,3.55,4.75),t()<.5?(e0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),e0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(e0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),e0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&l1(e,a,i+.9,.3)}s>3&&t()<.6&&Ta(e,a,s-.25,o.H)}function kc(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function zc(e,o,t,a){q0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Pc(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,h=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:h,hanging:!1})}function Ac(e,o,t,a,s,r){const{at:n,y:h}=Ms.lamp,u=h-.12,l=h+.27,i=X0(o),f=(M,m,A)=>[o.p[0]+o.d[0]*(n+M)+o.n[0]*m,A,o.p[1]+o.d[1]*(n+M)+o.n[1]*m],[c,,v]=f(0,r,u);i(e.ironB,n-.05,n+.05,0,.025,u-.32,u-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,u-.109,u-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([M,m])=>new O(...f(0,M,u+m)));Ft.push(new es(new os(p),24,.011,6,!1)),Ft.push(w0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],c,u-.104,v));const d=new We,x=(M,m)=>[f(-M,r-M,m),f(M,r-M,m),f(M,r+M,m),f(-M,r+M,m)],b=x(.079,u),w=x(.142,l),g=x(.167,l+.03),k=x(.063,l+.164);for(let M=0;M<4;M++){const m=(M+1)%4;d.quad(b[M],b[m],w[m],w[M]),e.ironB.quad(g[M],g[m],k[m],k[M]);const A=new F1(new O(...b[M]),new O(...w[M]));Ft.push(new es(A,1,.012,6,!1))}for(const[M,m,A]of[[.092,u-.026,u],[.17,l,l+.03],[.066,l+.164,l+.195]])i(e.ironB,n-M,n+M,r-M,r+M,m,A);Ft.push(w0([[.035,0],[.034,.01],[.013,.026],[0,.04]],c,l+.195,v));const P=new je(d.build(),$e({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:p0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const z=new je(w0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],c,u,v,12),a.ceramicWhite);z.name="elena-corner-unlit-globe",t.add(P,z),s.push({x:c,y:u+.11,z:v,hanging:!1})}function Ec(e,o,t,a){const s=X0(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),h=r/n,u=o.H>4.5;for(let l=0;l<n;l++){const i=h*(l+.5),f=t();if(f<.42?(q0(e,s,i,.95,.85,1.95),t()<.6&&(e0(e,s,i-.46,i-.01,.86,1.94,.008),e0(e,s,i+.01,i+.46,.86,1.94,.008)),Rs(e,s,i,.95,.85,1.95,.26),t()<.5&&l1(e,s,i+.85,.32)):f<.62?Mc(e,s,i,t()<.5?1:1.4,t):f<.78&&(q0(e,s,i,.6,1.25,1.85),Rs(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&xc(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)bc(e,o,i,3.3,Math.min(1.9,h*.8));else if(u){const c=t();if(c<.55){q0(e,s,i,.9,3.55,4.85);const v=Sn(t)*1.3+.15,p=Sn(t)*1.3+.15;Mn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),Mn(e,o,i+.58,.46,3.55,4.85,p,1)}else c<.75?zc(e,s,i,3.3):c<.85&&(q0(e,s,i,.9,3.55,4.85),e0(e,s,i-.46,i-.01,3.56,4.84,.06),e0(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Pc(e,s,Math.min(r-.3,i+h*.5),2.25,a,o)}r>3&&t()<.75&&Ta(e,s,.25,o.H),r>7&&t()<.5&&Ta(e,s,r-.25,o.H)}function Sn(e){return e()}function Dc(e,o){const t=X0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function _o(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,h=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=h(-.05,.55),l=h(o.len+.05,.55),i=h(o.len+.05,-s),f=h(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([u[0],n,u[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[u[0],n-.05,u[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([u[0],n-.05,u[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const v=X0(o);for(let p=.18;p<o.len-.1;p+=.5)v(e.timberDark,p-.04,p+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[p,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const b=new Jt(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(p+o.d[0]*x-o.n[0]*.028,n+.018,d+o.d[1]*x-o.n[1]*.028),Mo.push(b)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const p of[-.05,o.len+.05]){const d=h(p,.55),x=h(p,-s);e.stucco.quad([d[0],n-.05,d[1]],[x[0],n-.05,x[1]],[x[0],n+r-.03,x[1]],[d[0],n-.03,d[1]]),e.stucco.quad([d[0],n-.03,d[1]],[x[0],n+r-.03,x[1]],[x[0],n-.05,x[1]],[d[0],n-.05,d[1]])}}function Z0(e,o,t,a,s,r,n,h){const u=new U0;u.moveTo(-t,a),u.lineTo(-r,a),u.lineTo(-r,n),u.absarc(0,n,r,Math.PI,0,!0),u.lineTo(r,a),u.lineTo(t,a),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,a);const l=new oo(u,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=Y(e,o,0),c=new o0().makeBasis(new O(e.az,0,-e.ax),new O(0,1,0),new O(e.ax,0,e.az));return c.setPosition(i,0,f),l.applyMatrix4(c),l}function Re(e,o,t,a,s,r,n,h){const[u,l]=Y(o,(t+a)/2,(s+r)/2);e.obox(u,l,o.ax,o.az,a-t,r-s,n,h)}function Tc(e){const o=new We,t=new s0;t.name="architecture";const a=new We,s={stucco:new We,painted:new We,glass:new We,timber:new We,timberDark:new We,ironG:new We,ironB:new We,terra:new We,eaveClay:new We,roof:new We,lantern:new We,ceramic:new We,rubber:new We,soffit:new We,pane:new We,awning:new We,shutterG:new We,coir:new We,hose:new We},r=[],n=[],h=[],u=[],l=mt(h0.origin,h0.along),i=[];Ft=[],Mo=[],zs=[];const f=wc();for(const T of lr)f.push([Ht(T)]);const c=ea.filter(T=>!T.passage||T.passage==="Calle Elena covered walkway").map(T=>[Ht(T.ring),...T.holes.map(Ht)]);let v=[];try{v=Ha.difference(Ha.union(c[0],...c.slice(1)),...f)}catch(T){console.warn("pilot: clipping failed",T),v=c.map($=>$)}const p=(T,$)=>{for(const Z of ea)if(T0(T,$,Z.ring)){const te=Q0(Z.id)/4294967296;return Z.floors>=2?5.75+te*.5:Z.floors===1?3.15+te*.3:2.6}return 5.9};for(const T of v){const $=T[0];if(Math.abs(Ss($))<1.5)continue;let Z=0,te=0;for(const fe of $)Z+=fe[0],te+=fe[1];Z/=$.length,te/=$.length;let ce=p(Z,te);if(!T0(Z,te,$)){const fe=$[0],ue=$[1];ce=p((fe[0]+ue[0])/2+.01,(fe[1]+ue[1])/2+.01)}s.stucco.seed=Q0(String(Z.toFixed(1)))%997/997;const oe=Xe(Q0(Z.toFixed(1)+"/"+te.toFixed(1)))()<.62,ne=T.map((fe,ue)=>{const le=fe.slice(0,-1),ve=Ss(le);return(ue===0?ve>0:ve<0)?le:le.slice().reverse()});for(const fe of ne)for(let ue=0;ue<fe.length;ue++){const le=fe[ue],ve=fe[(ue+1)%fe.length],G=ve[0]-le[0],L=ve[1]-le[1],de=Math.hypot(G,L);if(de<.05)continue;const ge=[G/de,L/de],ee=[ge[1],-ge[0]],[xe,Ee]=Ke(Et,(le[0]+ve[0])/2,(le[1]+ve[1])/2);(xe>-2&&xe<32&&Math.abs(Ee)<12?a:s.stucco).quad([ve[0],-.02,ve[1]],[le[0],-.02,le[1]],[le[0],ce,le[1]],[ve[0],ce,ve[1]],0,-.02);const y=(le[0]+ve[0])/2+ee[0]*.5,C=(le[1]+ve[1])/2+ee[1]*.5;if(hr(y,C))continue;let I="back";for(const B of u0)Y0(B,y,C).d<B.front+.6&&(I="lane");y>Fe.x0&&y<Fe.x1&&C>Fe.z0&&C<Fe.z1&&(I="pool");{const B=C>68?Ma:ya,re=B[0]-y,Se=B[1]-C,se=Math.hypot(re,Se);I==="back"&&se<30&&(re*ee[0]+Se*ee[1])/se>.55&&de>2.5&&(I="pool")}const _=Ot(jt[0],y,C,.6)||Ot(jt[1],y,C,.8)||Ot(jt[3],y,C,.8);_&&(I="back");const V=er(y,C)?Ps([...Object.values(s).map(B=>B.idx),Ft,Mo,n,zs]):void 0,H={p:le,q:ve,d:ge,n:ee,len:de,H:ce,kind:I};let X=.2;{const B=(le[0]+ve[0])/2,re=(le[1]+ve[1])/2;for(;X<8&&T0(B-ee[0]*X,re-ee[1]*X,$);)X+=.2}if(I==="back"&&!_&&fe===ne[0]&&de>2.4){const B=(le[0]+ve[0])/2+ee[0]*1.6,re=(le[1]+ve[1])/2+ee[1]*1.6;let se=B>Uo.x0-12&&B<Uo.x1+12&&re>Uo.z0-12&&re<Uo.z1+12&&!yn(v,B,re);for(const me of jt)Ot(me,B,re,.6)&&(se=!1);se&&Sc(s,H,Xe(Q0("b"+le[0].toFixed(2)+","+le[1].toFixed(2))))}if(I==="lane"||I==="pool"){const B=Xe(Q0(le[0].toFixed(2)+","+le[1].toFixed(2)));Ec(s,H,B,n),B()<.35&&de>2&&h.push({p:le,q:ve,n:ee,top:Math.min(ce,3.2)})}ue<0||fe!==ne[0]||(oe||I==="lane"||I==="pool"?de>.8&&_o(s,H,X/2-.05):de>.3&&Dc(s,H)),V==null||V()}if(oe&&Math.abs(Ss($))>28&&T0(Z,te,$)){const fe=Xe(Q0("ch"+Z.toFixed(1))),ue=Z+(fe()-.5)*1.5,le=te+(fe()-.5)*1.5;T0(ue,le,$)&&kc(s,ue,le,ce-.1,1.7+fe()*.5)}try{s.painted.horizontal(ne[0],ce,!0,void 0,ne.slice(1))}catch{}}const d=Me,x=6.15,b=Yt;s.painted.horizontal(gt(d,0,b,-Ce-.26,Ce+.26),G0,!1),Re(s.stucco,d,0,b,-Ce-.3,Ce+.3,G0,x);const{risers:w,rampLength:g,rampAcross:k}=Rt.level,P=(T,$,Z,te)=>{const ce=gt(d,T,$,Z,te);for(let oe=0;oe<4;oe++){const[ne,fe]=ce[oe],[ue,le]=ce[(oe+1)%4];s.terra.quad([ne,0,fe],[ne,ye,fe],[ue,ye,le],[ue,0,le])}s.terra.horizontal(ce,0,!1)};P(w[2]+.04,b,-Ce,k[0]),P(Rt.level.rampLength,b,k[0],Ce),P(xt.a0,xt.a1,-xt.hw,xt.hw);const z=ye/w.length;for(let T=0;T<2;T++){const $=w[T];Re(s.painted,d,$,w[T+1],-Ce,k[0],0,(T+1)*z-.03),Re(s.terra,d,$+.04,w[T+1],-Ce,k[0],(T+1)*z-.03,(T+1)*z),Re(s.painted,d,$,$+.04,-Ce,k[0],(T+1)*z-.03,(T+1)*z+.004)}Re(s.painted,d,w[2],w[2]+.04,-Ce,k[0],0,ye+.004);{const T=k[0],$=Ce,Z=Y(d,0,T),te=Y(d,0,$),ce=Y(d,g,T),oe=Y(d,g,$);s.rubber.quad([Z[0],.005,Z[1]],[te[0],.005,te[1]],[oe[0],ye,oe[1]],[ce[0],ye,ce[1]]),s.painted.quad([Z[0],0,Z[1]],[ce[0],0,ce[1]],[ce[0],ye,ce[1]],[Z[0],.005,Z[1]])}const M=[];M.push(Z0(d,-.3,Ce+.3,0,x,Ce-.05,1.72,.3)),M.push(Z0(d,b-.3,Ce+.3,ye-.01,x,1.15,ye+1.42,.32));for(const[T,$]of[[b-.36,b-.3],[b+.02,b+.08]])for(const Z of[-1,1]){const te=Z<0?-Ce:1.15,ce=Z<0?-1.15:Ce;Re(s.painted,d,T,$,te,ce,ye+1.37,ye+1.45),s.painted.horizontal(gt(d,T,$,te,ce),ye+1.37,!1)}for(const T of[-1,1])Re(s.painted,d,b-.36,b+.08,T*1.15-.04,T*1.15+.04,ye+1.37,ye+1.45);for(const T of[-1,1])Re(s.painted,d,-.36,-.28,T*(Ce-.05),T*(Ce+.3),1.67,1.75);const m=xt;Re(s.stucco,d,m.a0,m.a1+.3,-m.hw-.3,-m.hw,0,3.4);const A=(T,$,Z,te,ce,oe,ne)=>{const fe=ce>0?Math.min(Z,m.a1-.205):Z;Re(T,d,$,fe,m.hw-ce,m.hw-te,oe,ne),oe>0&&T.horizontal(gt(d,$,fe,m.hw-ce,m.hw-te),oe,!1)},E=.165;A(s.stucco,m.a0,m.a1+.3,-.3,-E,0,3.4);let W=m.a0;for(const[T,$,Z,te]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ce=T-$,oe=T+$;A(s.stucco,W,ce,-E,0,0,3.4),A(s.terra,ce,oe,-E,0,0,ye+.04);const ne=new U0;ne.moveTo(-$,Z),ne.quadraticCurveTo(0,Z+2*te,$,Z),ne.lineTo($,3.4),ne.lineTo(-$,3.4),ne.closePath();const fe=new oo(ne,{depth:E,bevelEnabled:!1,curveSegments:16}),[ue,le]=Y(d,T,m.hw);fe.applyMatrix4(new o0().makeBasis(new O(d.ax,0,d.az),new O(0,1,0),new O(d.cx,0,d.cz)).setPosition(ue,0,le)),M.push(fe);for(let ve=0;ve<8;ve++){const G=1.38+.084*ve;A(s.ceramic,T-.04,T+.04,-E,-E+.012,G,G+.081)}W=oe}A(s.painted,11.4,12.16,0,.07,2.52,2.63),A(s.painted,11.36,12.17,0,.1,2.63,2.68),A(s.stucco,W,12.33,-E,0,0,3.4),A(s.stucco,12.71,m.a1+.3,-E,0,0,3.4),A(s.stucco,12.33,12.71,-E,0,0,.82),A(s.stucco,12.33,12.71,-E,0,2.46,3.4),A(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),Rs(s,A,12.52,.38,.85,2.43,.095,!0);const U=Fo.opening/2+Fo.pierWidth/2,j=.075,R=U-Fo.pierWidth/2,ae=(R+j)/2,ie=ye+2,Q=ie-ye-.06,q=Q/2,N=m.a1;for(const T of[-U,0,U]){const $=T===0?j:Fo.pierWidth/2;Re(s.painted,d,N-.13,N+.13,T-$,T+$,ye,ie),Re(s.painted,d,N-.17,N+.17,T-$-.04,T+$+.04,ie-.055,ie)}const K=(T,$,Z,te,ce,oe)=>{const ne=fe=>{const ue=Math.abs(fe),le=ue<te?ue/te:1+(ue-te)/(Z-te);return ce+oe*(.74-.26*Math.cos(le*Math.PI))};for(const fe of[!1,!0]){const ue=new U0,le=fe?.36:.28;ue.moveTo(-Z,fe?ne(-Z)-.044:ce);for(let de=1;de<=24;de++){const ge=Z*(de/12-1);ue.lineTo(ge,fe?ne(ge)-.044:ce)}for(let de=24;de>=0;de--){const ge=Z*(de/12-1);ue.lineTo(ge,ne(ge)-(fe?0:.044))}ue.closePath();const ve=new oo(ue,{depth:le,bevelEnabled:!1}),[G,L]=Y(d,T-le/2,$);ve.applyMatrix4(new o0().makeBasis(new O(-d.cx,0,-d.cz),new O(0,1,0),new O(d.ax,0,d.az)).setPosition(G,0,L)),M.push(ve)}};K(N,0,m.hw,ae,ie,.16);for(const T of[-1,1]){const $=T*ae,Z=(R-j)/2,te=$-.0425,ce=$+.0425,oe=ie+.014;Re(s.ironB,d,N-.151,N-.138,te,ce,oe,oe+.08),s.ironB.horizontal(gt(d,N-.151,N-.138,te,ce),oe,!1);const ne=(le,ve,G,L)=>Re(s.ironB,d,N-ve,N+ve,$+le-ve,$+le+ve,ye+G,ye+L);for(const le of[-1,1]){ne(le*(Z-.02),.019,.05,Q);const ve=le*(Z-.02)*.63;ne(ve,.011,.05,q-.042),ne(ve,.011,q+.042,Q);const[G,L]=Y(d,N,$+ve),de=new no(.045,.01,6,16);de.rotateY(Math.atan2(-d.cz,d.cx)).translate(G,ye+q,L),Ft.push(de),ne(le*(Z-.02)*.31,.009,.05,Q);for(const ge of[-1,1]){const ee=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([xe,Ee])=>{const[S,y]=Y(d,N,$+le*xe);return new O(S,ye+q+ge*Ee,y)});Ft.push(new es(new os(ee),14,.007,5,!1))}}ne(0,.01,.05,Q);const fe=$+T*(Z-.02),ue=$-T*(Z-.055);Re(s.ironB,d,N-.041,N+.029,ue-.05,ue+.05,ye+q-.15,ye+q+.025);for(const le of[.17,Q-.405]){Re(s.ironB,d,N-.031,N+.031,fe-.049,fe+.049,ye+le,ye+le+.045);const[ve,G]=Y(d,N-.028,fe);Ft.push(w0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ve,ye+le-.02,G,10))}for(const le of[.05,Q-.045])Re(s.ironB,d,N-.034,N+.034,$-Z,$+Z,ye+le,ye+le+.045)}const J=Tt,ze=ye+2.25;for(const T of[-1,1]){const $=(ce,oe,ne,fe,ue,le,ve)=>Re(ce,d,oe,ne,T>0?fe:-ue,T>0?ue:-fe,le,ve);$(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,0,ze),$(s.painted,J.a0,J.a1+.3,J.hw-.04,J.hw+.34,ze,ze+.07),$(s.painted,J.a0+.3,J.a1-.3,J.path,J.path+.1,ye,ye+.16);const Z=Y(d,T>0?J.a0+.4:J.a1-.4,T*J.hw),te=Y(d,T>0?J.a1-.4:J.a0+.4,T*J.hw);h.push({p:Z,q:te,n:[-d.cx*T,-d.cz*T],top:ze+.05});for(let ce=J.a0+.6;ce<J.a1-.4;ce+=.6){const[oe,ne]=Y(d,ce,T*(J.path+J.hw)/2+T*.05);u.push({x:oe,z:ne,nx:d.cx*T,nz:d.cz*T,width:J.hw-J.path-.12,lane:"garden",s:ce})}}for(const T of[-1,1]){const $=(ce,oe,ne,fe,ue,le,ve)=>Re(ce,d,oe,ne,T>0?fe:-ue,T>0?ue:-fe,le,ve);$(s.stucco,m.a0,m.a1+.3,m.hw,m.hw+.3,3.4,6.14),$(s.painted,m.a0,m.a1+.32,m.hw-.025,m.hw+.32,6.14,6.22),$(s.stucco,m.a1+.1,m.a1+.3,m.hw+.3,J.hw,0,6.14),$(s.painted,m.a1+.08,m.a1+.32,m.hw+.32,J.hw,6.14,6.22),$(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,ze+.07,6.14),$(s.painted,J.a0,J.a1+.3,J.hw-.025,J.hw+.32,6.14,6.22);const Z=m.a1-(T>0?.98:1.38),te=T>0?3.63:3.82;$(s.timberDark,Z-.44,Z+.44,m.hw-.055,m.hw,te,5.25);for(let ce=0;ce<2;ce++){const oe=Z-.395+.405*ce;$(s.shutterG,oe,oe+.385,m.hw-.071,m.hw-.055,te+.04,5.21)}$(s.terra,Z-.5,Z+.5,m.hw-.2,m.hw,te-.065,te),s.painted.horizontal(gt(d,Z-.5,Z+.5,T*m.hw,T*(m.hw-.2)),te-.065,!1);for(let ce=-4;ce<=4;ce++)$(s.ironB,Z+ce*.11-.009,Z+ce*.11+.009,m.hw-.168,m.hw-.15,te,te+.88);$(s.ironB,Z-.46,Z+.46,m.hw-.18,m.hw-.14,te+.88,te+.915);for(const ce of[Z-.46,Z+.44])$(s.ironB,ce,ce+.02,m.hw-.14,m.hw,te+.88,te+.915)}{const Z=(te,ce,oe,ne,fe,ue)=>Re(te,d,27.85-ne,27.85+ne,-.52+ce,-.52+oe,fe,ue);for(const te of[-1,1]){const ce=te*.575;Z(s.painted,Math.min(.99*te,1.54*te),Math.max(.99*te,1.54*te),.14,0,2.56);for(let oe=-3;oe<=3;oe++){const ne=ce+oe*.135;Z(s.ironB,ne-.013,ne+.013,.017,.04,2.3)}for(const oe of[.04,2.26])Z(s.ironB,ce-.415,ce+.415,.021,oe,oe+.04);if(te<0)for(let oe=0;oe<6;oe++){const ne=ce-.405+oe*.135;Re(s.timber,d,27.85+.028,27.85+.075,-.52+ne,-.52+ne+.133,0,2.3)}}Z(s.painted,-.16,.16,.14,0,2.3),Z(s.painted,-.99,.99,.14,2.3,2.56),K(27.85,-.52,1.27,.575,2.56,.16),Re(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Re(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Te=ea.find(T=>T.id==="6265201UF1366N_part2");if(Te){const[T,$]=[...Te.ring].sort((ge,ee)=>Ke(d,...ge)[0]-Ke(d,...ee)[0]).slice(0,2).sort((ge,ee)=>Ke(d,...ge)[1]-Ke(d,...ee)[1]),Z=$[0]-T[0],te=$[1]-T[1],ce=Math.hypot(Z,te),oe=ce/2,ne=mt([(T[0]+$[0])/2,(T[1]+$[1])/2],[te,-Z]),fe=(ge,ee,xe,Ee,S,y,C)=>Re(ge,ne,ee,xe,Ee,S,y,C),ue=2.17,le=1.08,ve=4.22,G=5.7,L=6.06,de=2.2;M.push(Z0(ne,0,oe,0,ve,le,ue,.32)),fe(s.stucco,.32,de,-oe,oe,ue+le,L),s.soffit.horizontal(gt(ne,.32,de,-le,le),ue+le,!1),fe(s.painted,0,.32,-oe,oe,G,L),fe(s.painted,-.035,.32,-.083,.083,ve,G),fe(s.painted,-.055,0,-oe,oe,G,G+.07),fe(s.painted,-.052,0,-oe,oe,ve-.1,ve),fe(s.ironB,-.065,0,-.054,.054,3.55,3.92),fe(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),fe(s.pane,-.342,-.158,-.092,.092,3.51,3.83),fe(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),fe(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ge of[-.092,.092])fe(s.ironB,-.353,-.329,ge-.012,ge+.012,3.51,3.83);for(const ge of[-1,1]){const ee=(xe,Ee,S,y,C,I,_)=>fe(xe,Ee,S,ge>0?y:-C,ge>0?C:-y,I,_);ee(s.stucco,.32,de,le,oe,0,ue+le),ee(s.painted,0,.32,oe-.16,oe,ve,G),ee(s.timberDark,.12,.32,.083,oe-.16,ve,G);for(let xe=0;xe<3;xe++){const Ee=(oe-.3)/3,S=.12+xe*Ee;if(xe===2){ee(s.timberDark,.065,.12,S,S+Ee-.035,ve+.06,G-.065);for(let y=0;y<18;y++){const C=ve+.092+.074*y;ee(s.timber,.043,.065,S+.023,S+Ee-.058,C,C+.042)}}else ee(s.glass,.1,.12,S,S+Ee-.035,ve+.06,G-.065);xe<2&&ee(s.timberDark,.085,.1,S,S+Ee-.035,ve+.67,ve+.703)}}for(const ge of[-1,1]){const ee=ge<0?-oe+.16:.083,xe=ge<0?-.083:oe-.16;fe(s.painted,-.075,.12,ee,xe,ve,ve+.045),s.painted.horizontal(gt(ne,-.075,0,ee,xe),ve,!1)}for(let ge=0;ge<16;ge++){const[ee,xe]=Y(ne,-.589,(ge-7.5)*ce/16),Ee=new no(.074,.012,5,9,Math.PI);Ee.rotateY(Math.atan2(-ne.cz,ne.cx)).translate(ee,L-.081,xe),Mo.push(Ee)}_o(s,{p:$,d:[-ne.cx,-ne.cz],n:[-ne.ax,-ne.az],len:ce,H:L},1.7)}Re(s.painted,d,J.a1-.032,J.a1+.232,-1.7,J.hw,ze,ze+.055),P(J.a0,J.a1+.3,-1.7,J.hw),Re(s.painted,d,J.a1,J.a1+.2,-1.7,J.hw,ye,ze),h.push({p:Y(d,m.a0+.2,m.hw),q:Y(d,m.a1-.2,m.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:Y(d,m.a1-.2,-m.hw),q:Y(d,m.a0+.2,-m.hw),n:[d.cx,d.cz],top:3.4});const Le=[],Je=[],ht=new We,ut=new We,at=(T,$,Z,te)=>{const[ce,oe]=Y(d,T,$),ne=new O(-Math.sign($)*d.cx,0,-Math.sign($)*d.cz),fe=new uo().setFromUnitVectors(new O(0,1,0),ne),ue=w0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Le.push(ue.applyQuaternion(fe).translate(ce,ye+Z,oe)),Le.push(new ys(te,14,10).translate(ce+.045*ne.x,ye+Z,oe+.045*ne.z))};for(const{side:T,along:$,width:Z,height:te,bays:ce}of qo){const oe=(L,de,ge,ee,xe,Ee,S)=>Re(L,d,de,ge,T*Ce-Math.max(T*ee,T*xe),T*Ce-Math.min(T*ee,T*xe),ye+Ee,ye+S),ne=$-Z/2,fe=$+Z/2,ue=6.55,le=po/2,ve=ce[0]-le,G=ce[1]+le;for(const[L,de]of[[0,ve],[ce[0]+le,ne-.1],[fe+.1,ce[1]-le],[G,ue-.44],[ue+.44,b]])oe(s.painted,L,de,-ts-.06,0,-ye,2.65);oe(ht,ve,G,-.025,.016,-.04,k0),oe(s.painted,ne-.1,fe+.1,-.3,0,te+.08,2.65),s.painted.horizontal(gt(d,ne-.1,fe+.1,T*Ce,T*(Ce+.27)),ye+te+.08,!1),oe(s.terra,ne-.1,fe+.1,-.26,-.025,0,k0);for(const L of ce){const de=L-le,ge=L+le,ee=ts,xe=k0;oe(s.terra,de,ge,-ee-.04,-.025,0,xe);const Ee=new U0;Ee.moveTo(-le,2.1),Ee.quadraticCurveTo(0,2.32,le,2.1),Ee.lineTo(le,2.65),Ee.lineTo(-le,2.65),Ee.closePath();const S=new oo(Ee,{depth:ee+.05,bevelEnabled:!1,curveSegments:18}),[y,C]=Y(d,L,T*Ce+Math.min(T,0)*(ee+.05));S.applyMatrix4(new o0().makeBasis(new O(d.ax,0,d.az),new O(0,1,0),new O(d.cx,0,d.cz)).setPosition(y,ye,C));const I=new je(S,e.painted);I.castShadow=I.receiveShadow=!0,t.add(I);const _=T>0&&L===ce[1],F=_?s.timberDark:s.timber,V=(H,X,B,re,Se,se,me)=>oe(H,L+X,L+B,re-ee,Se-ee,xe+se,xe+me);V(s.timberDark,-le,le,-.07,-.015,0,2.14),V(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const H of[-1,1])V(s.timberDark,H*.438-.023,H*.438+.023,-.016,.036,0,2.045),V(F,H*.373-.036,H*.373+.036,.007,.026,.02,1.98);for(const H of[.02,.82,1.9])V(F,-.34,.34,.007,.026,H,H+.08);for(let H=0;H<6;H++){const X=-.33+H*.11,B=F.seed;for(const[re,Se]of[[.1,.82],[.9,1.9]])_&&(F.seed=-(Se-re)),V(F,X,X+.106,.008,.017,re,Se);F.seed=B}V(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const H of[-.11,0,.11]){const[X,B]=Y(d,L+H,T*(Ce+ee-.034));Je.push(new Jt(.011,.011,.36,10).translate(X,ye+xe+1.36,B));for(const me of[1.19,1.53]){const[be,ke]=Y(d,L+H,T*(Ce+ee-.023));Ft.push(new ys(.017,10,6).translate(be,ye+xe+me,ke))}const[re,Se]=Y(d,L,T*(Ce+ee-.051)),se=new uo().setFromUnitVectors(new O(0,1,0),new O(d.ax,0,d.az));Je.push(new Jt(.01,.01,.36,10).applyQuaternion(se).translate(re,ye+xe+1.36+H,Se))}if(at(L-.32,T*(Ce+ee-.025),xe+.86,.03),_)oe(s.terra,L-.307,L+.307,-.82,-.203,xe,xe+.004);else{oe(s.painted,L-.37,L+.37,-.82,-.14,xe,xe+.004);const H=(X,B)=>{const re=T*(Ce+B);ut.horizontal(gt(d,X-.035,X+.035,re-.035,re+.035),ye+xe+.006,!0,(Se,se)=>{const[me,be]=Ke(d,Se,se);return[.5-T*(me-X)/.07,.5+T*(be-re)/.07]})};for(let X=0;X<10;X++)H(L+(X-4.5)*.073,.18);for(const X of[-1,1])for(let B=1;B<=8;B++)H(L+X*.3285,.18+B*.073)}oe(s.coir,L-.29,L+.29,-.81,-.22,xe+.004,xe+.019),oe(s.painted,de,de+.022,-.46,-.38,1.16,1.25)}oe(s.timberDark,ne-.1,fe+.1,-.25,-.19,k0,te+.08);for(const L of[ne-.1,fe])oe(s.timberDark,L,L+.1,-.19,-.135,k0,te),oe(s.timber,L+.016,L+.084,-.135,-.128,k0,te);oe(s.timberDark,ne-.1,fe+.1,-.19,-.135,te,te+.08),oe(s.timber,ne-.084,fe+.084,-.135,-.128,te,te+.064);for(const L of[ne,$]){const de=L+Z/2;oe(s.timberDark,L+.004,de-.004,-.19,-.16,k0+.004,te);for(const[ge,ee]of[[.12,.79],[.9,te-.1]]){const xe=(S,y)=>{const C=L+.06+S,I=de-.06-S,_=ge+S,F=ee-S,V=(X,B)=>{const[re,Se]=Y(d,X,T*(Ce+y));return[re,ye+B,Se]},H=[V(C,_),V(I,_),V(I,F),V(C,F)];return T===1?H.reverse():H};let Ee=xe(0,.16);for(const[S,y]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const C=xe(S,y);for(let I=0;I<4;++I){const _=(I+1)%4;(S===.028||S===.037?s.timber:s.timberDark).quad(Ee[I],Ee[_],C[_],C[I])}Ee=C}s.timber.quad(Ee[0],Ee[1],Ee[2],Ee[3],L,ge)}}for(const L of[-.042,.042])for(const de of[.24,.85,1.81]){const[ge,ee]=Y(d,$+L,T*(Ce+.154));Le.push(w0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ge,ye+de-.03,ee,10))}at($+T*(Z/2-.042),T*(Ce+.16),.85,.021),oe(s.painted,ue-.44,ue+.44,-.3,0,0,.97),oe(s.painted,ue-.44,ue+.44,-.3,0,2.08,2.65),s.painted.horizontal(gt(d,ue-.44,ue+.44,T*Ce,T*(Ce+.17)),ye+2.08,!1),oe(s.terra,ue-.46,ue+.46,-.25,.065,.96,1),s.terra.horizontal(gt(d,ue-.46,ue+.46,T*Ce,T*(Ce-.065)),ye+.96,!1),oe(s.timberDark,ue-.44,ue+.44,-.25,-.17,1,2.08),e0(s,oe,ue-.44,ue,1,2.08,-.16,s.timberDark),e0(s,oe,ue,ue+.44,1,2.08,-.16,s.timberDark),oe(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const L of[5.575,5.876])oe(s.painted,L,L+.029,0,.019,.17,.45);for(const L of[.17,.422])oe(s.painted,5.604,5.876,0,.019,L,L+.028);for(let L=0;L<10;L++){const de=.198+.0224*L;oe(s.painted,5.604,5.876,.004,.014,de,de+.019)}}const et=new je(ho(Je),e.ironGreen);et.name="elena-door-grilles",et.castShadow=et.receiveShadow=!0,t.add(et);const pe=new je(ho(Le),e.brass);pe.name="elena-brass-knobs",t.add(pe);const Pe=Rt.signs[0],[Ue,dt]=Y(d,Math.min(Pe.along,g-Pe.width/2-.05),Ce);i.push({x:Ue,z:dt,y:ye+Pe.up,nx:-d.cx,nz:-d.cz,text:Pe.text.join(" "),w:Pe.width});const Ve=Rt.hatch;Re(s.painted,d,Ve.along-Ve.width/2,Ve.along+Ve.width/2,Ce-.025,Ce,Ve.up-Ve.height/2,Ve.up+Ve.height/2);const Dt=new We;fa(s,d,Rt.lantern.along,G0,Dt);const[Ct,It]=Y(d,Rt.lantern.along,0),nt=new je(w0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Ct,G0-.386,It,16),e.ceramicWhite);nt.name="elena-unlit-globe",t.add(nt);{const T=Y(d,-.3,Ce+.3),$=Y(d,-.3,-Ce-.3),Z=$[0]-T[0],te=$[1]-T[1],ce=Math.hypot(Z,te),oe=[Z/ce,te/ce];_o(s,{p:T,d:oe,n:[oe[1],-oe[0]],len:ce,H:x})}{const T=_t.gateway,$=T.opening[1],Z=T.thickness/2,te=new U0;te.moveTo(-$-.16,0),te.lineTo(-$,0),te.lineTo(-$,T.archSpring),te.absellipse(0,T.archSpring,$,T.archCrown-T.archSpring,Math.PI,0,!0,0),te.lineTo($,0),te.lineTo($+.16,0),te.lineTo($+.16,T.top-.13),te.quadraticCurveTo(0,T.top+.13,-$-.16,T.top-.13);const ce=new oo(te,{depth:T.thickness,bevelEnabled:!1,curveSegments:24});ce.rotateY(Math.atan2(At.ax,At.az));const[oe,ne]=Y(At,-Z,0);ce.translate(oe,0,ne),M.push(ce);const fe=new U0,ue=T.top-.13;fe.moveTo(-.98,ue-.02),fe.quadraticCurveTo(0,ue+.27,.98,ue-.02),fe.lineTo(.98,ue+.065),fe.quadraticCurveTo(0,ue+.355,-.98,ue+.065);const le=new oo(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[ve,G]=Y(At,-.21,0);le.rotateY(Math.atan2(At.ax,At.az)).translate(ve,0,G),M.push(le);for(const[y,C,I]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const _=I/2;Re(s.ironB,At,y-_,y+_,C-_,C+_,0,.004),Re(s.rubber,At,y-_+.011,y+_-.011,C-_+.011,C+_-.011,.004,.007),Re(s.ironB,At,y-.016,y+.016,C-.04,C+.04,.007,.009)}for(const y of T.points){const C=Ke(At,y[0],y[1])[1],I=Math.sign(C),_=(se,me,be,ke,Ae,De,_e)=>Re(se,At,me,be,Math.min(ke*I,Ae*I),Math.max(ke*I,Ae*I),De,_e);_(s.stucco,-Z,Z,$+.15,Math.abs(C),0,T.height),_(s.painted,-Z-.025,Z+.025,$+.14,Math.abs(C),1.99,2.06);for(let se=0;se<=8;se++){const me=-.9+.091*se,be=se===0||se===8?.018:.009;_(s.ironG,me-be,me+be,$-.044,$-.016,.045,1.99)}for(const se of[.045,.26,1.01,1.78,1.96])_(s.ironG,-.92,-.15,$-.05,$,se,se+.032);for(const se of[.23,1.54])_(s.ironB,-.22,-.1,$-.06,$+.04,se,se+.07);const F=I>0?1.36:1.15;_(s.painted,.13,8.75,F,F+.18,0,I>0?2.78:1.88),_(s.painted,.13,8.75,F-.025,F+.205,1.87,1.94);const V=I>0?2.55:1.02,H=I>0?1.62:1.07;_(s.timberDark,V,V+H,F-.03,F,.62,2.02);for(let se=0;se<28;se++)_(s.timber,V,V+H,F-.045,F-.03,.63+se*.049,.67+se*.049);_(s.painted,V-.065,V+H+.065,F-.22,F,.51,.6),_(s.terra,V-.08,V+H+.08,F-.24,F,.6,.635);for(let se=0;se<=12;se++){const me=V+H*se/12;_(s.ironG,me-.011,me+.011,F-.212,F-.19,.63,2.07)}for(const se of[.7,1.46,2.04]){_(s.ironG,V,V+H,F-.22,F-.18,se,se+.028);for(const me of[V,V+H])_(s.ironG,me-.012,me+.012,F-.2,F,se,se+.028)}for(const se of[1.3,2.2,4.7,5.6,6.5,7.4])_(s.painted,se-.4,se+.4,.79,F,0,.31),_(s.coir,se-.36,se+.36,.84,F-.05,.31,.32);const[X,B]=Y(At,.16,I*1.01),[re,Se]=Y(At,.16,I*2.38);h.push({p:[X,B],q:[re,Se],n:[-At.ax,-At.az],top:2.42,base:1.65})}const L=da.walls.find(y=>y.id==="elena-north-corner-patio-wall");for(let y=0;y<2;y++){const C=L.points[y],I=L.points[y+1],_=Math.hypot(I[0]-C[0],I[1]-C[1]),F=[(I[0]-C[0])/_,(I[1]-C[1])/_],V=[F[1],-F[0]],H={p:C,d:F,n:V,H:L.height},X=X0(H);X(s.stucco,y===1?.012:-.12,_,-L.thickness,0,0,L.height),X(s.painted,-.14,_+.14,-L.thickness-.03,.04,L.height,L.height+.065);const B=(re,Se=0)=>[C[0]+re*F[0]+Se*V[0],C[1]+re*F[1]+Se*V[1]];if(y)Ac(s,H,t,e,n,Ms.lamp.out+L.thickness/2);else{const{centre:re,y:Se,tileW:se,words:me,gap:be}=Ms.sign,[ke,Ae]=B(re-.04);i.push({x:ke,z:Ae,y:Se,nx:V[0],nz:V[1],text:me.join(" "),w:me.join("").length*se+2*be});const De=L.doors[0],_e=Math.hypot(De.at[0]-C[0],De.at[1]-C[1]);for(let Ne=0;Ne<10;Ne++){const Be=_e+De.width*(Ne/10-.5);X(s.timberDark,Be,Be+De.width/10-.003,0,.046,0,De.height)}X(s.ironB,_e-.07,_e-.035,.04,.1,1.07,1.14)}for(const re of Ms.climbers.filter(Se=>Se.segment===y))h.push({p:B(re.from),q:B(re.to),n:V,top:re.base+re.height-.17,base:re.base,stemAt:y===0?.36:void 0})}const de=h0.doorWidth/2;Re(s.painted,l,-2.5/2,h0.wallWidth/2,-.09,.09,0,h0.wallHeight+h0.rise);for(const y of h0.steps){Re(s.painted,l,-y.width/2,y.width/2,y.front,y.back,0,y.top-.02);for(let C=0;C<6;C++){const I=y.width*(C/6-.5);Re(s.terra,l,I,I+y.width/6-.004,y.front,y.back-.004,y.top-.02,y.top)}}for(let y=0;y<9;y++){const C=de*(2*y/9-1);Re(s.timberDark,l,C,C+2*de/9-.003,-.115,-.086,h0.rise,h0.rise+h0.doorHeight)}for(const y of[-de-h0.frame.width,de])Re(s.painted,l,y,y+h0.frame.width,-.15,.1,0,2.36);Re(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),Re(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const ge=da.walls.find(y=>y.id==="cervantes-north-garden-wall-west"),[ee,xe]=ge.points,Ee=mt(xe,[ee[0]-xe[0],ee[1]-xe[1]]),S=Math.hypot(ee[0]-xe[0],ee[1]-xe[1]);Re(s.painted,Ee,0,S,-.11,.11,0,ge.height+He),Re(s.painted,Ee,0,S,-.14,.14,ge.height+He,ge.height+He+.065);for(const y of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:Y(Ee,y,-.13),q:Y(Ee,y+2.12,-.13),n:[-Ee.cx,-Ee.cz],top:2.75,base:1.25});for(const y of[-.535,-.175])Re(s.ironB,kt,-1.015,-.665,y-.175,y+.175,0,.004),Re(o,kt,-1.004,-.676,y-.164,y+.164,.004,.006);O0.forEach((y,C)=>{const I=He*(C+1)/O0.length;Re(s.painted,kt,y,O0[C+1]??Vt,.02,.78,0,I-.005),Re(o,kt,y-.016,y+.095,.01,.78,I-.043,I+.004)})}dc(s,e,t,i,h);const Oe=yt,Gt=6.05;Re(s.stucco,Oe,n0,Nt,-ct-.3,-ct,0,Gt),Re(s.stucco,Oe,n0,Nt,ct,ct+.3,0,Gt),Re(s.painted,Oe,n0,Nt,-ct,ct,f0,f0+.25),Re(s.stucco,Oe,n0,Nt,-ct-.3,ct+.3,Gt-.2,Gt),s.soffit.horizontal(gt(Oe,n0,Nt,-ct,ct),f0,!1),M.push(Z0(Oe,n0-.3,ct+.3,0,Gt,ct-.1,He+1.48,.3)),M.push(Z0(Oe,Nt-.3,ct+.3,0,Gt,1.1,He+1.73,.3));{const[T,$]=Y(Oe,3.4,0);fa(s,Oe,3.4,f0),r.push({x:T,y:f0-.39,z:$}),n.push({x:T,y:f0-.39,z:$,hanging:!0});const Z=Y(Oe,n0-.3,-ct-.3),te=Y(Oe,n0-.3,ct+.3),ce=te[0]-Z[0],oe=te[1]-Z[1],ne=Math.hypot(ce,oe),fe=[ce/ne,oe/ne];_o(s,{p:Z,d:fe,n:[fe[1],-fe[0]],len:ne,H:Gt});const ue=Y(Oe,1.68,ct-.01);i.push({x:ue[0],y:He+1.74,z:ue[1],nx:-Oe.cx,nz:-Oe.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const le of[-1,1]){const ve=(G,L,de,ge,ee,xe,Ee)=>Re(G,Oe,L,de,le*ct-Math.max(le*ge,le*ee),le*ct-Math.min(le*ge,le*ee),He+xe,He+Ee);ve(s.painted,n0,7.1,0,.045,0,.14),ve(s.timberDark,2.24,3.96,0,.084,0,2.3),ve(s.painted,2.18,4.02,0,.26,0,.095),ve(s.terra,2.23,3.97,.08,.24,.095,.11);for(const G of[2.33,3.11]){ve(s.timber,G,G+.76,.084,.11,.11,2.22);for(const[L,de]of[[.2,.86],[.97,2.13]])ve(s.timberDark,G+.08,G+.68,.11,.132,L,de),ve(s.timber,G+.11,G+.65,.132,.145,L+.035,de-.035)}for(const G of[3.02,3.16])ve(s.ironB,G,G+.034,.11,.19,.92,.98);ve(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let G=0;G<18;G++)ve(s.timber,5.16,5.88,.035,.056,1.04+.055*G,1.08+.055*G);ve(s.terra,5.08,5.96,0,.13,.96,1)}}{const T=u0.find(G=>G.id==="miguel-inner"),$=T.pts[T.pts.length-2],Z=T.pts[T.pts.length-1],te=mt($,[Z[0]-$[0],Z[1]-$[1]]),ce=Math.hypot(Z[0]-$[0],Z[1]-$[1]);M.push(Z0(te,ce-.6,2.6,0,3.6,.85,He+2,.35));for(const G of[-1,1]){const L=(ee,xe,Ee,S,y,C,I)=>Re(ee,wt,xe,Ee,G>0?S:-y,G>0?y:-S,He+C,He+I);L(s.painted,-.36,Kt-.94,1.27,1.55,0,3.4),L(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ee of[1.14,1.85]){for(const[xe,Ee]of[[.12,.84],[.95,2.15]])L(s.timber,ee,ee+.65,1.18,1.2,xe,Ee);L(s.ironB,ee+.53,ee+.58,1.13,1.19,.89,.95)}L(s.painted,1.03,2.63,1.03,1.265,0,.08);const de=Y(wt,Kt-1,G*.54),ge=Y(wt,Kt-1,G*1.7);h.push({p:de,q:ge,n:[-wt.ax,-wt.az],top:3.28,base:2.48})}s.soffit.horizontal(gt(wt,-.35,Kt,-1.27,1.27),f0,!1),Re(s.painted,wt,-.35,Kt,-1.4,1.4,f0,f0+.24);for(const G of[2.55,7.35])fa(s,wt,G,f0);for(const G of[-1,1]){const L=1.27*G,de=Math.min(L,L-G*.05),ge=Math.max(L,L-G*.05);Re(s.timberDark,wt,6.35,7.26,de,ge,He,He+2.14);for(let ee=0;ee<3;ee++)Re(s.timber,wt,6.43,7.18,de-.02,ge+.02,He+.16+ee*.63,He+.71+ee*.63)}M.push(Z0(wt,Kt-1.18,1.55,0,4,1.05,He+1.68,.24));const oe=Y(te,ce-.6,2.6),ne=Y(te,ce-.6,-2.6),fe=ne[0]-oe[0],ue=ne[1]-oe[1],le=Math.hypot(fe,ue),ve=[fe/le,ue/le];_o(s,{p:oe,d:ve,n:[ve[1],-ve[0]],len:le,H:3.6})}const l0=(T,$)=>{const[Z,te]=Ke(kt,T,$);return Z>-.95&&Z<4.3&&te<0},Zt=(T,$)=>yn(v,T,$),M0=(T,$)=>Ot(jt[1],T,$,.35)||Ot(jt[2],T,$,.35)||Ot(jt[3],T,$,.35)||Ot(jt[0],T,$,.1);for(const T of u0){let $=0;for(let Z=0;Z+1<T.pts.length;Z++){const te=T.pts[Z],ce=T.pts[Z+1],oe=Math.hypot(ce[0]-te[0],ce[1]-te[1]),ne=[(ce[0]-te[0])/oe,(ce[1]-te[1])/oe];for(const fe of[-1,1]){const ue=[-ne[1]*fe,ne[0]*fe],le=.3;let ve=null,G=null;const L=ge=>{if(ve===null)return;const ee=ve,xe=ge,Ee=te[0]+ne[0]*((ee+xe)/2)+ue[0]*(T.hw+.06),S=te[1]+ne[1]*((ee+xe)/2)+ue[1]*(T.hw+.06),y=Kn(Ee,S);if(T.id==="cervantes"&&fe>0&&(Z===2||Z===1&&ee>oe-1.3)){ve=null;return}if(T.id==="cervantes"&&Z===2){const C=(_,F,V)=>[te[0]+ne[0]*_+ue[0]*F,V,te[1]+ne[1]*_+ue[1]*F],I=[ee,...ee<Vt&&xe>Vt?[Vt]:[],xe];for(let _=1;_<I.length;_++){const F=I[_-1],V=I[_],H=.18+He*Math.min(1,F/Vt),X=.18+He*Math.min(1,V/Vt),B=fe>0?.75:.87,re=1.62-B;s.painted.quad(C(F,B,H),C(F,re,H),C(V,re,X),C(V,B,X)),s.painted.quad(C(F,B,0),C(F,B,H),C(V,B,X),C(V,B,0)),s.painted.quad(C(V,re,0),C(V,re,X),C(F,re,H),C(F,re,0))}ve=null;return}s.painted.obox(Ee,S,ne[0],ne[1],xe-ee,.12,0,y+.2),ve=null},de=ge=>{if(G===null)return;const ee=G,xe=ge;if(xe-ee>.5){const Ee=T.front+.13,S=te[0]+ne[0]*((ee+xe)/2)+ue[0]*Ee,y=te[1]+ne[1]*((ee+xe)/2)+ue[1]*Ee,C=T.id==="cervantes"&&va(S,y)?Ps([s.stucco.idx,s.painted.idx]):void 0,I=1.85;s.stucco.obox(S,y,ne[0],ne[1],xe-ee,.26,-.02,I),s.painted.obox(S,y,ne[0],ne[1],xe-ee+.02,.32,I,I+.06),s.painted.obox(S,y,ne[0],ne[1],xe-ee,.2,I+.06,I+.12),C==null||C();const _=[te[0]+ne[0]*ee+ue[0]*T.front,te[1]+ne[1]*ee+ue[1]*T.front],F=[te[0]+ne[0]*xe+ue[0]*T.front,te[1]+ne[1]*xe+ue[1]*T.front];h.push({p:_,q:F,n:[-ue[0],-ue[1]],top:I+.1})}G=null};for(let ge=0;ge<oe;ge+=le){const ee=ge+le/2,xe=te[0]+ne[0]*ee+ue[0]*(T.hw+.06),Ee=te[1]+ne[1]*ee+ue[1]*(T.hw+.06);let S=!Zt(xe,Ee)&&!M0(xe,Ee);for(const ke of u0)ke!==T&&Y0(ke,xe,Ee).d<ke.hw+.1&&(S=!1);for(const ke of jt)Ot(ke,xe,Ee,.05)&&(S=!1);xe>Fe.x0&&xe<Fe.x1&&Ee>Fe.z0&&Ee<Fe.z1&&(S=!1);const y=T.id==="pool-link"||T.id==="elena-north"&&ee<Hn+8.8,C=T.id==="cervantes"&&fe>0&&Math.abs(Ke(l,xe,Ee)[0])<.72,I=T===Yn||T===Na&&(Z>0||ee>29.6||ee<(fe>0?18.6:10)),_=T.id==="cervantes"&&fe<0&&l0(xe,Ee);(C||y||I||_)&&(S=!1);const F=T.id==="cervantes"&&va(xe,Ee);S&&!F&&ve===null&&(ve=ge),(!S||F)&&L(ge);const V=te[0]+ne[0]*ee+ue[0]*(T.front+.15),H=te[1]+ne[1]*ee+ue[1]*(T.front+.15);let X=!Zt(V,H)&&!M0(V,H)&&!Da(V,H,.3);for(const ke of u0)ke!==T&&Y0(ke,V,H).d<ke.front+.05&&(X=!1);Math.hypot(V+145.08,H-52.69)<3.3&&(X=!1),(I||_||y||T.id==="elena-north"&&fe>0&&ee>33||T.id==="cervantes"&&fe>0&&$+ee>12.5)&&(X=!1),X&&G===null&&(G=ge),X||de(ge);const B=(T.hw+.15+T.front)/2,re=te[0]+ne[0]*ee+ue[0]*B,Se=te[1]+ne[1]*ee+ue[1]*B,[se,me]=Ke(kt,re,Se);!(se>-.8&&se<4.2&&me<-.7&&me>-3)&&S&&!Zt(re,Se)&&!Da(re,Se,.1)&&Math.round(ee/le)%2===0&&u.push({x:re,z:Se,nx:ue[0],nz:ue[1],width:T.front-T.hw-.2,lane:T.id,s:$+ee})}L(oe),de(oe)}$+=oe}}s.painted.obox((Fe.x0+Fe.x1)/2,Fe.z1+.1,1,0,Fe.x1-Fe.x0,.2,0,.5),pc(s),Zi(s),Ji(t,e);const ft=(T,$,Z=!0,te="")=>{if(!T.vertexCount)return;const ce=new je(T.build(),$);ce.castShadow=Z,ce.receiveShadow=!0,ce.name=te,t.add(ce)};ft(ht,$e({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),ft(Dt,$e({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:p0},surface:`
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
  vec2 centre = axis*(${Rt.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),ft(a,t1(),!0,"eva-whitewash"),ft(s.stucco,e.stucco,!0,"stucco"),ft(s.painted,e.painted,!0,"painted"),ft(s.glass,e.glass,!1,"glass"),ft(s.timber,e.timber,!0,"timber"),ft(s.timberDark,e.timberDark,!0,"timberDark"),ft(s.ironG,e.ironGreen,!0,"ironG"),ft(s.ironB,e.ironBlack,!0,"ironB"),ft(s.terra,e.terracotta,!0,"terra"),ft(s.eaveClay,e.pot,!0,"eave-course"),ft(s.roof,e.roof,!0,"roof"),ft(s.soffit,e.painted,!1,"soffit"),ft(s.lantern,e.lanternPane,!1,"lantern"),ft(s.pane,e.lanternPane,!1,"lantern-panes");{const T=new ys(.032,12,8);for(const $ of r){const Z=new je(T,e.bulb);Z.position.set($.x,$.y,$.z),Z.scale.set(1,1.35,1),t.add(Z)}}if(Ft.length){const T=new je(ho(Ft),e.ironBlack);T.castShadow=!0,T.receiveShadow=!0,T.name="lantern-iron",t.add(T)}if(Mo.length){const T=new je(ho(Mo),e.terracotta);T.castShadow=!0,T.receiveShadow=!0,T.name="tile-mouths",t.add(T)}ft(o,e.junctionStone,!0,"elena-inserts"),ft(ut,yc(),!1,"elena-lion-border"),ft(s.ceramic,e.ceramicBlue,!1,"ceramic"),ft(s.awning,e.awning,!0,"awnings"),ft(s.shutterG,e.timberGreen,!0,"shutters-green"),ft(s.coir,e.coir,!1,"doormats"),ft(s.hose,e.hose,!0,"hose"),ft(s.rubber,e.rubber,!1,"rubber");for(const[T,$]of M.entries()){const Z=new je($,T<2?e.painted:e.stucco);Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)}{const[T,$]=Y(Me,Yt/2,0),[Z,te]=Y(yt,Nt/2,0),ce=ne=>Math.min(Math.hypot(ne[0]-T,ne[1]-$),Math.hypot(ne[0]-Z,ne[1]-te)),oe=zs.slice().sort((ne,fe)=>ce(ne)-ce(fe)).slice(0,24);Ie.uStains.value.forEach((ne,fe)=>oe[fe]?ne.set(oe[fe][0],oe[fe][1],oe[fe][2],oe[fe][3]):ne.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:h,beds:u,signs:i,bulbs:r}}function Cc(){return{stucco:pn(),stuccoWarm:pn(new qe(1,.97,.92),"stuccoWarm"),painted:bi(),glass:zi(),timber:ds(new qe(.3,.15,.07),"timber"),timberDark:ds(new qe(.16,.085,.045),"timberDark"),timberBench:ds(new qe(.11,.07,.045),"timberBench"),ironGreen:ka(new qe(.035,.085,.055),"ironGreen"),ironBlack:ka(new qe(.018,.018,.02),"ironBlack"),terracotta:Mi(),rubber:Si(),roof:ki(),leaves:aa("leaves",.72),bracts:aa("bracts",.6),fronds:aa("fronds",.5),bark:za(),palmBark:za(new qe(.24,.19,.13),"palmbark"),pot:Ai(),ceramicBlue:Cs(null,new qe(.55,.62,.78),"ceramicBlue"),ceramicWhite:Cs(null,new qe(.8,.8,.76),"ceramicWhite"),coping:Ei(),steel:Ci(),poolTile:qi(),awning:Pi(),lantern:vn(7),lanternPane:Ii(),bulb:vn(55),foliageCore:Ti(),brass:Di(),lawnLime:$e({key:"elena-rim",surface:`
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
}`}),junctionStone:$e({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:$e({key:"elena-turf",uniforms:{uPoolPlan:{value:Bn()}},surface:`
${$n}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:go(new qe(.72,.68,.6),"cushion"),lounger:go(new qe(.75,.74,.72),"loungerframe"),lifeRing:go(new qe(.75,.12,.06),"lifering"),lifeRingWhite:go(new qe(.8,.8,.78),"liferingw"),soil:go(new qe(.12,.08,.05),"soil"),timberGreen:ds(new qe(.035,.11,.06),"timberGreen"),coir:Ri(),hose:go(new qe(.03,.22,.06),"hose"),soilMound:_i()}}function Gc(e,o,t){const{water:a,id:s}=o,r=new We,n=new We,h=new We;h.horizontal(a,hi);const u=a.map(([i,f],c)=>{const[v,p]=a[(c+a.length-1)%a.length],[d,x]=a[(c+1)%a.length],b=Math.hypot(x-p,d-v);return(w,g)=>[i+(x-p)*w/b,g,f-(d-v)*w/b]});let l=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,c=u[i],v=u[f],p=l+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[p,-.4],[p,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<d.length;x++){const b=d[x-1],w=d[x];r.quadUV(c(...b),v(...b),v(...w),c(...w),[l,0],[p,0],[p,.03],[l,.03])}l=p}for(const[i,f,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[h,Gi(o),"water"]]){const v=new je(i.build(),f);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function qc(e,o){const t=new s0;t.name="pool-gardens";const a=[];for(const c of o)Gc(t,c,e);const s=[],r=(c,v=.022)=>{const p=new os(c.map(d=>new O(...d)));s.push(new es(p,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new Jt(.055,.07,.028,16).translate(c,.014,v))};function h(c,v,p){const[d,x]=p,b=v[0]-c[0],w=v[1]-c[1],g=Math.hypot(b,w);for(const k of[-1,1]){const[P,z]=k<0?c:v,M=d+b*k/2,m=x+w*k/2;n(P,z),r([[P,0,z],[P,.59,z],[(P+M)/2,.79,(z+m)/2],[M,.56,m],[M,-.96,m]]),a.push({x:P,z,r:.09})}for(const k of[-.12,-.44,-.76])s.push(new Xo(g,.028,.1).rotateY(-Math.atan2(w,b)).translate(d,k,x))}for(const c of o)for(const v of c.ladders??[])h(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,p],forward:[d,x]}=c;for(const b of[-.35,.35]){const w=(k,P)=>[v+k*d-b*x,P,p+k*x+b*d],g=w(-.35,0);n(g[0],g[2]),r([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:g[0],z:g[2],r:.08})}}for(const[c,v]of o.flatMap(p=>p.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Jt(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Jt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const u=[],l=[];for(const[c,v]of o.flatMap(p=>p.covers??[]))u.push(new Jt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Jt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(p=>p.drains??[])){const p=new We;p.box(c-.19,0,v-.19,c+.19,.006,v+.19),u.push(p.build()),l.push(new Jt(.15,.15,.006,48).translate(c,.009,v));for(const d of[.054,.079,.104,.129])s.push(new no(d,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let d=0;d<4;d++)s.push(new Xo(.27,.005,.008).rotateY(d*Math.PI/4).translate(c,.014,v));s.push(new Jt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[u,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const p=new je(ho(c),v);p.receiveShadow=!0,t.add(p)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[p,d]of v??[]){const x=Math.atan2(c[0]-p,c[1]-d);n(p,d),s.push(new Jt(.025,.031,1.23,12).translate(p,.615,d));const b=w=>w.translate(0,0,.104).rotateY(x).translate(p,.92,d);s.push(new Xo(.042,.04,.21).rotateY(x).translate(p+.08*Math.sin(x),1.135,d+.08*Math.cos(x))),i.push(b(new no(.287,.064,14,56)));for(let w=0;w<4;w++)f.push(b(new no(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),f.push(b(new no(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:p,z:d,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const p=new je(ho(c),v);p.castShadow=p.receiveShadow=!0,t.add(p)}return{group:t,obstacles:a}}function Ic(e){const{group:o,obstacles:t}=qc(e,[Us,$s]),a=new We,s=new We;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let h=0;h<10;h++)a.box(n-.228,.062+.04*h,.454,n+.228,.09+.04*h,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const h=new je(r.build(),n);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Rc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let u=1;u<n;u++)r.beginPath(),r.moveTo(u/n*512,0),r.lineTo(u/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let u=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(u,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,u+i/2,50,i-6),u+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const u=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(r.fillStyle="#181923",r.fillRect(i*u+1,0,u-2,a),r.fillStyle="#fffced",r.fillText(l,(i+.5)*u,a*.54,u-5))})}const h=new Ws(s);return h.colorSpace=_a,h.anisotropy=4,h}function Lo(e,o=18){return new qn(e.map(([t,a])=>new zt(t,a)),o)}function _c(e,o){const t=new s0;t.name="props";const a=[],s=[];for(const g of o.signs){const k=g.text.length<=3?.18:.22,P=new Gn(g.w,k),z=Cs(Rc(g.text,g.w),new qe(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),M=new je(P,z);M.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),M.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(M)}const r=Lo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Lo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Lo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Lo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Lo(l,32),f=i.getIndex().array,c=(l.length-1)*6,v=[],p=[];for(let g=0;g<f.length;g+=c){const k=g+c;v.push(...f.subarray(g,k-6)),p.push(...f.subarray(k-6,k))}i.setIndex(v.concat(p)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,p.length,1);const d=$e({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${ye.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Me.ox},${Me.oz}), vec2(${Me.cx},${Me.cz})));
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
    }`}),x=(g,k,P,z,M="none",m=!1,A=0)=>{const E=A?new je(i,[d,e.soil]):new je(m?h:z?r:n,m?e.ceramicBlue:e.pot);A&&!z&&E.scale.set(.66,.64,.66),E.position.set(g,k+(A?.012*(z?1:.7):.03),P);const W=new je(u,A?d:e.pot);W.position.set(g,k,P),W.scale.setScalar(z?1:.7),W.receiveShadow=!0,t.add(W),E.rotation.y=g*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const U=z?.5:m?.55:.31;a.push({x:g,y:k+U+(A&&z?.47-A*.055:z?.45:.26),z:P,r:A&&z?.46:z?.48:.28,n:z?520:180,flower:M,hall:!!A}),s.push({x:g,z:P,r:z?.38:.25})};for(const g of[-1,1]){const[k,P]=Y(Me,8.25,g);x(k,ye,P,!0,"none",!1,g)}const b=new We,w=new We;for(const[g,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,z]=Y(Me,g,k),M=(m,A,E,W,U,j,R)=>{const[ae,ie]=Y(Me,g+A,k+E);m.obox(ae,ie,Me.ax,Me.az,W,U,ye+j,ye+R)};M(b,0,0,.677,.395,0,.255),M(w,0,0,.636,.357,.255,.292);for(const m of[-1,1])M(b,m*.33,0,.04,.42,.255,.314),M(b,0,m*.19,.62,.04,.255,.314);s.push({x:P,z,r:.25}),a.push({x:P,y:ye+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let m=0;m<3;m++){const[A,E]=Y(Me,g+.24*m,k);a.push({x:A,y:ye+.81+m*.23+(k>0?.12:0),z:E,r:.34+.03*m,n:235,hall:!0})}}for(const g of[new je(b.build(),e.painted),new je(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,k,P]of[[1.78,-ct+.35,!0],[1.68,ct-.35,!0],[5.6,-ct+.3,!1]]){const[z,M]=Y(yt,g,k);x(z,He,M,P,"none",!P)}for(const g of[-1,1]){const[k,P]=Y(wt,Kt-1.72,g*.86);x(k,He,P,!1,"red")}for(const[g,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,k,!1,"red");{const g=new We,[k,P]=Y(yt,5.75,ct-.28),z=yt.ax,M=yt.az;for(let A=-2;A<=2;A++)g.obox(k+yt.cx*A*.082,P+yt.cz*A*.082,z,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])g.obox(k+yt.cx*.17,P+yt.cz*.17,z,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])g.obox(k+z*A,P+M*A,z,M,.06,.4,0,.42),g.obox(k+z*A+yt.cx*.17,P+M*A+yt.cz*.17,z,M,.05,.05,.42,.9);const m=new je(g.build().translate(0,He,0),e.timberBench);m.castShadow=!0,m.receiveShadow=!0,t.add(m),s.push({x:k+z*.5,z:P+M*.5,r:.35},{x:k-z*.5,z:P-M*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const Lc=`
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
}`,Wc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Fc(e){const o=new s0;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)n[p*4]=Math.random(),n[p*4+1]=Math.random(),n[p*4+2]=Math.random(),n[p*4+3]=Math.random();const h=new d0;h.setAttribute("position",new Ya(r,3)),h.setAttribute("aSeed",new Ya(n,4));const u=s.a1-s.a0,l=s.c1-s.c0,i=new Ia({vertexShader:Lc,fragmentShader:Wc,uniforms:{uTime:Ie.uTime,uSunColor:Ie.uSunColor,tShadow:{value:null},uShadowMat:{value:new o0},uBoxMin:{value:new O(0,s.y0,0)},uBoxSize:{value:new O(u,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:j1,depthWrite:!1,transparent:!0}),f=new N1(h,i);f.frustumCulled=!1;const[c,v]=Y(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new O(s.f.ax,0,s.f.az),new O(0,1,0),new O(s.f.cx,0,s.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=n?n.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!n}}}async function jc(e,o,t){const a=new s0;a.name="world";const s=Cc(),r=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const n=yi(ji(Vi)),h=new je(sc(n1),n);h.receiveShadow=!0,h.name="ground",a.add(h);{const q=new d0,N=[[1,Yt,-Ce,.12],[Rt.level.rampLength,Yt,.12,Ce],[Yt,xt.a1,-xt.hw,xt.hw],[Tt.a0,Tt.a1+.3,-1.7,Tt.hw]],K=[],J=[];for(const[Le,Je,ht,ut]of N){const at=K.length/3;for(const[et,pe]of[[Le,ht],[Je,ht],[Je,ut],[Le,ut]]){const[Pe,Ue]=Y(Me,et,pe);K.push(Pe,ye,Ue)}J.push(at,at+2,at+1,at,at+3,at+2)}if(q.setAttribute("position",new vt(K,3)),q.setAttribute("normal",new vt(K.map((Le,Je)=>Je%3===1?1:0),3)),q.setAttribute("uv",new vt(new Array(K.length/3*2).fill(0),2)),q.setIndex(J),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let Le=0;Le<J.length;Le+=3)[J[Le+1],J[Le+2]]=[J[Le+2],J[Le+1]];q.setIndex(J),q.computeVertexNormals()}const Te=new je(q,n);Te.receiveShadow=!0,a.add(Te)}await r();const u=new We,l=(q,N,K,J,ze,Te,Le=Te)=>{const Je=(ht,ut,at)=>{const[et,pe]=Y(q,ht,ut);return[et,at,pe]};u.quad(Je(N,J,Te),Je(N,ze,Te),Je(K,ze,Le),Je(K,J,Le))},i=-1.075;l(kt,0,Vt,i,.02,0,He);const[f,c]=Y(kt,0,i),[v,p]=Y(kt,Vt,i),d=[-kt.cx,0,-kt.cz];u.tri(u.vertex([f,0,c],d,0,0),u.vertex([v,He,p],d,Vt,He),u.vertex([v,0,p],d,Vt,0)),O0.forEach((q,N)=>l(kt,q,O0[N+1]??Vt,.02,.77,He*(N+1)/O0.length)),a.add(hc(s,n)),a.add(ac(s)),a.add(oc(s,n)),a.add(ic(s,t.foliageDensity)),l(kt,Vt,_n,-1.12,1.12,He);const x=(q,N=!1)=>{const K=Le=>Ke(kt,...Y(yt,Le,q))[1],J=N?Nt:(-1.12-K(0))/(K(1)-K(0)),[ze,Te]=Y(yt,J,q);return[ze,He+(N?.001:0),Te]};u.quad(x(-ct),x(ct),x(ct,!0),x(-ct,!0)),l(t0,0,Qe.end,-.64,Qe.across[0],0,.5),Qe.risers.forEach((q,N)=>l(t0,q+eo,Qe.risers[N+1]??Qe.end,Qe.across[0],Qe.across[1],.5*(N+1)/Qe.risers.length)),a.add(fc(s));const b=u0.find(q=>q.id==="miguel-inner");for(let q=1;q<b.pts.length;q++){const[N,K]=b.pts[q-1],[J,ze]=b.pts[q],Te=mt([N,K],[J-N,ze-K]);l(Te,-.07,Math.hypot(J-N,ze-K)+.07,-1.15,1.15,He+5e-4*q)}const w=(q,N)=>{const[K,J]=Y(wt,-.35,q);if(N)return[K,He+.002,J];const Te=(-1.5-Ke(Et,K,J)[1])/(wt.ax*Et.cx+wt.az*Et.cz);return[K+wt.ax*Te,He,J+wt.az*Te]};u.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),On.draw(u);const g=new je(u.build(),n);g.receiveShadow=!0,g.name="cervantes-upper-lane",a.add(g),o(.2,"Raising the walls");const k=Tc(s);k.signs.push(...ur),a.add(k.group),a.add(Wi(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const P=Ic(s);a.add(P.group);const z=_c(s,k);a.add(z.group),await r();const M=[...P.obstacles,...z.obstacles],m=(q,N)=>{if(Yi(q,N))return!1;const[K,J]=Ke(Me,q,N);if(K>=xt.a1-.34&&K<=Tt.a1&&Math.abs(J)<Tt.hw)return!1;const ze=K>Yt-.55?1.15:Ce;let Te=K>=-1.38&&K<xt.a1-.34&&Math.abs(J)<ze-.22;if(ba(K,J,.22)&&(Te=!0),K>=0&&K<xt.a1&&Math.abs(J)<Ce&&!Te)return!1;for(const Ve of u0){const Dt=Y0(Ve,q,N);Dt.d<=Ve.hw-.05&&Dt.s>=Ve.walk[0]&&Dt.s<=Ve.walk[1]&&(Te=!0)}if(!Te)for(const Ve of jt)Ot(Ve,q,N,-.22)&&(Te=!0);!Te&&q>Fe.x0+.25&&q<Fe.x1&&N>Fe.z0+.25&&N<Fe.z1-.25&&(Te=!0),!Te&&q>-137.65&&q<-119.7&&N>85.8&&N<99.3&&(Te=xa(q,N)||q>-137.58+Math.max(0,N-89.43)*.45&&q<-121&&N>86.3&&N<98);const[Le,Je]=Ke(ns,q,N);Le>=-.56&&Le<J0-.22&&Math.abs(Je)<.31&&(Te=!0);const[ht,ut]=Ke(t0,q,N);if(ht>=0&&ht<Qe.end&&(ut<-.6||ut>Qe.across[1])&&Math.abs(ut)<1.4||ht>2.4&&ht<3.7&&Math.abs(ut)>.61&&Math.abs(ut)<1.4||(Te=sr(q,N)||ei(q,N)||tn(q,N)||(cr(q,N)??Te),tr(q,N)||!Te&&!J1(q,N))||N>89&&N<101&&q<-134&&q>-140&&(T0(q,N,Aa)||H1(q,N,Aa)<.22))return!1;const[at,et]=Ke(wt,q,N);if(at>Kt-1.39&&at<Kt-.78&&Math.abs(et)>.8&&Math.abs(et)<1.8||at>-.78&&at<.1&&Math.abs(et)>.63&&Math.abs(et)<1.9)return!1;const[pe,Pe]=Ke(At,q,N);if(pe>-1&&pe<.4&&Math.abs(Pe)>.51&&Math.abs(Pe)<3.9)return!1;const[Ue,dt]=Ke(yt,q,N);if(Math.abs(Ue-Nt+.15)<.36&&Math.abs(dt)>.9&&Math.abs(dt)<ct+.3||Ue>n0-.48&&Ue<n0+.15&&Math.abs(dt)>1.14&&Math.abs(dt)<1.94||ii(q,N,.38)||ri(q,N,.38))return!1;for(const Ve of M)if(Math.hypot(q-Ve.x,N-Ve.z)<Ve.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=gc(s,k,t.foliageDensity,(q,N,K)=>Da(q,N,K),z.balls);a.add(A.group);const E=Ui(A.group,s,t.foliageDensity);for(const q of A.obstacles)M.push(q);await r();const W=[];for(const q of k.lanterns.filter(N=>N.hanging)){const N=new V1(16761993,1.3,6.5,2);N.position.set(q.x,q.y-.9,q.z),N.castShadow=!1,a.add(N),W.push(N)}const U=[];{const[q,N]=Y(Me,Yt/2,0);U.push([q,N,Me.ax,Me.az,Yt/2,Ce,G0,2.4]);const[K,J]=Y(yt,(Nt+n0)/2,0),[ze,Te]=Y(wt,Kt/2,0);U.push([ze,Te,wt.ax,wt.az,Kt/2,1.27,f0,1.5]),U.push([K,J,yt.ax,yt.az,(Nt-n0)/2,ct,f0,2.2])}To("covered passages",U.length,Ie.uCoverA.value.length),U.forEach((q,N)=>{Ie.uCoverA.value[N].set(q[0],q[1],q[2],q[3]),Ie.uCoverB.value[N].set(q[4],q[5],q[6],q[7])});const j=U.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=xt.a0,N=Tt.a1,[K,J]=Y(Me,(q+N)/2,0);j.push({cx:K,cz:J,ax:Me.ax,az:Me.az,halfLen:(N-q)/2,halfWidth:xt.hw+.2,height:3.6,density:.18})}To("shaft air boxes",j.length,bt.air);const R=(q,N)=>{for(const K of U){const J=q-K[0],ze=N-K[1],Te=J*K[2]+ze*K[3],Le=-J*K[3]+ze*K[2];if(Math.abs(Te)<K[4]&&Math.abs(Le)<K[5]+.1)return Math.min(1,(K[4]-Math.abs(Te))/2)}return 0},ae=(q,N)=>{for(const ze of s1.mats){const Te=q-ze.x,Le=N-ze.z,Je=Math.cos(ze.angle),ht=Math.sin(ze.angle);if(Math.abs(Je*Te+ht*Le)<ze.along&&Math.abs(-ht*Te+Je*Le)<ze.across)return"pebble"}const[K,J]=Ke(Me,q,N);if(ba(K,J)&&Math.abs(J)>Ce)return"tile";if(K>0&&K<1.65&&J>.12&&J<Ce)return"rubber";for(const ze of jt)if(Ot(ze,q,N)&&ze.kind===2)return"glaze";if(tn(q,N)&&Ln(q,N)[0]>=.15)return"tile";if(xa(q,N)||N>85&&q>-139)return"deck";for(const ze of u0)if(Y0(ze,q,N).d<ze.hw&&ze.kind===2)return"glaze";return"tile"},ie=Fc([{f:Me,a0:.2,a1:Yt,c0:-Ce+.05,c1:Ce-.05,y0:ye+.1,y1:G0-.1,n:1400},{f:Me,a0:Yt,a1:Tt.a1,c0:-1.7,c1:Tt.hw,y0:ye+.1,y1:3.3,n:1600}]);a.add(ie.group),e.add(a),o(1,"Ready");const Q=[...A.emitters,{x:Ma[0],z:Ma[1],kind:"pool"},{x:ya[0],z:ya[1],kind:"pool"}];return{group:a,sections:E,mats:s,arch:k,walkable:m,groundY:Kn,surfaceAt:ae,coverAt:R,airs:j,lights:W,emitters:Q,motes:ie}}const Nc=2.1,kn=3.8,Vc=.75;class Uc{constructor(o){he(this,"x",0);he(this,"z",0);he(this,"yaw",0);he(this,"pitch",0);he(this,"eye",1.62);he(this,"y",0);he(this,"vx",0);he(this,"vz",0);he(this,"phase",0);he(this,"crouchT",0);he(this,"yawVel",0);he(this,"dip",0);he(this,"lastGround",0);he(this,"onStep",null);he(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var z;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?Vc:t.run?kn:Nc,n=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+u*t.move.x,f=h*t.move.y+l*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*r,p=f*r,d=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*d),this.vz+=(p-this.vz)*Math.min(1,o*d);const x=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<w;M++){const m=this.vx*o/w,A=this.vz*o/w,E=this.x+m,W=this.z+A;this.env.walkable(E,W)?(this.x=E,this.z=W):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,W)?(this.z=W,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-b);this.speed=o>0?g/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const P=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((z=this.onStep)==null||z.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/kn),h=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*u,this.y+s+h+l-this.dip*r,this.z+f*u),o.rotation.order="YXZ";const c=Yo.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function zn(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let h=0,u=0,l=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;t?(h=.99765*h+f*.099,u=.963*u+f*.2965,l=.57*l+f*1.0526,n[i]=(h+u+l+f*.1848)*.18):n[i]=f}}return s}function Pn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let h=0;h<a;h++){const u=h/e.sampleRate;n[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of t){const u=Math.floor((h+r*.0031)*e.sampleRate);u<a&&(n[u]+=.6*(1-h/o))}}return s}class $c{constructor(o){he(this,"ctx",null);he(this,"master");he(this,"dry");he(this,"wetIn");he(this,"wetOut");he(this,"passageSend");he(this,"courtSend");he(this,"noise");he(this,"pink");he(this,"cicadas",[]);he(this,"pools");he(this,"poolGain");he(this,"poolPanner");he(this,"outside");he(this,"nextSong",0);he(this,"nextVoice",0);he(this,"birds");he(this,"whistle");he(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=zn(t,3),this.pink=zn(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=Pn(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=Pn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(n.gain),h.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(u.gain);const f=o.createGain();f.gain.value=420,l.connect(f).connect(h.frequency),l.start(),this.loop(this.pink,n).connect(h).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,u.connect(l).connect(h.gain),u.start();const i=o.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const h=o.createGain();h.gain.value=300,n.connect(h).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const h=this.panner(n.x,4.4,n.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(f,c,v,p,d)=>{const x=a.createOscillator();x.setPeriodicWave(this.whistle);const b=f*(.9+Math.random()*.2);x.frequency.setValueAtTime(c*u,l),x.frequency.exponentialRampToValueAtTime(v*u,l+b*.32),x.frequency.exponentialRampToValueAtTime(p*u,l+b*.86),x.frequency.exponentialRampToValueAtTime(p*u*.92,l+b);const w=a.createGain();w.gain.setValueAtTime(0,l);const g=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,l+.012),w.gain.exponentialRampToValueAtTime(g*.65,l+b*.62),w.gain.linearRampToValueAtTime(0,l+b),x.connect(w).connect(h),x.start(l),x.stop(l+b),l+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(h).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,r+c*.025),p.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(h),v.connect(p).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const h=this.ctx,u=h.listener,l=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,l,.05),u.positionY.setTargetAtTime(t,l,.05),u.positionZ.setTargetAtTime(a,l,.05),u.forwardX.setTargetAtTime(Math.sin(s),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const p=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),l,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const h1=mt([-100.46,74.56],[45.08,-26.42]),Bc=(e,o)=>Y(h1,e,o),i2=(e,o)=>Ke(h1,e,o),Hc={x0:-125,x1:-46,z0:38,z1:154};function xo(e,o,t,a,s,r,n){const[h,u]=Bc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:u,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const gs=[xo("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),xo("E2A","Eva · pool gate",2504,.045,0,239.6,-12),xo("E2B","Eva · bench",2727,38.4,0,235,-20),xo("E2C","Teodoro · inland",2493,0,40,329.6,-15),xo("E2D","Eva · paving",2732,18.8,0,218,-45),xo("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ws,An]=g1.find(e=>e.id==="jorge").points,Oc=mt([ws[0],ws[1]],[An[0]-ws[0],An[1]-ws[1]]),Yc=(e,o)=>Y(Oc,e,o),Xc={x0:-140,x1:-15,z0:100,z1:198};function bo(e,o,t,a,s,r,n,h){const[u,l]=Yc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:l,yaw:r,pitch:n,fov:62,note:h}}const xs=[bo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),bo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),bo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),bo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),bo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),bo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Kc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Zc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Qc={x0:-130,x1:49,z0:90,z1:245},bs=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Zc,...Kc],it=e=>document.getElementById(e);function Wo(e,o){it("loader-bar").style.width=Math.round(e*100)+"%",it("loader-text").textContent=o}function Ca(e){const o=it("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",it("loader").hidden=!0}const Jc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function e2(e,o){if(Ot(jt[1],e,o)||Ot(jt[2],e,o))return"Calle Elena · covered walkway";if(Ot(jt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Fe.x0&&e<Fe.x1&&o>Fe.z0&&o<Fe.z1)return"North pool";let t="",a=9;for(const s of u0){const r=Y0(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function t2(){var ve;const e=yr(),o=bs.find(G=>{var L;return G.id===((L=e.cam)==null?void 0:L.toUpperCase())}),t=gs.find(G=>{var L;return G.id===((L=e.cam)==null?void 0:L.toUpperCase())}),a=xs.find(G=>{var L;return G.id===((L=e.cam)==null?void 0:L.toUpperCase())}),s=t?gs[0]:a?xs[0]:o?bs[0]:wa[0];!t&&!o&&!a&&$i();{const G=new URLSearchParams(location.search);G.get("el")&&(Po.el=Number(G.get("el"))),G.get("az")&&(Po.az=Number(G.get("az")))}Ro&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=it("view"),n=new gn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Ro&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=gn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let h;try{h=new Vr(r,()=>n.value)}catch(G){Ca("WebGL 2 is required. "+G.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Ca("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const u=h.renderer,l=new qa,i=new U1(62,16/9,.05,400);l.add(i),Wo(.05,"Lighting the sky");const f=new Xr(u);l.add(f.dome);const c=new $1(16777215,1);c.castShadow=!0,l.add(c,c.target),h.sun=c;const v=new B1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let p=s.shafts??1;h.viewEV=s.ev??0;let d=sn(n.value.time);const x=()=>{d=sn(n.value.time),c.color.copy(d.colour),c.intensity=Ie.uSunIntensity.value,h.sunColor.copy(d.colour).multiplyScalar(Ie.uSunIntensity.value/7),h.shaftGain=(n.value.time==="golden"?3.45:1)*p,h.flare=n.value.time==="midday"?.5:1,Bi(c,d.dir,io[n.value.quality].shadowSize,t?Hc:a?Xc:o&&Qc),u.shadowMap.needsUpdate=!0,f.refreshEnvironment(l);const G=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),L=Ie.uSunIntensity.value*Math.pow(G,.6)*.42*(1+.9*Ie.uSkyWarm.value);Ie.uGroundBounce.value.setRGB(d.colour.r*.4*L,d.colour.g*.26*L,d.colour.b*.17*L)},b=io[n.value.quality];h.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[G,L]=g();h.fit(G,L,e.w?1:w()),i.aspect=G/L,i.fov=G<L?78:62,i.updateProjectionMatrix()};k(),x(),Wo(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Jc();const P=t||a||o?null:Hi().catch(G=>(console.warn("Miguel banana unavailable",G),null)),z=t?(await Os(async()=>{const{buildEva:G}=await import("./index-Dz61poRP.js");return{buildEva:G}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await Os(async()=>{const{buildJorge:G}=await import("./index-BctZqECS.js");return{buildJorge:G}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Os(async()=>{const{buildCoast:G}=await import("./index-ezkIBSbY.js");return{buildCoast:G}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await jc(l,(G,L)=>Wo(.15+.7*G,L),b),M=await P;M&&((ve=z.group.getObjectByName("W1"))==null||ve.add(M)),h.setAirBoxes(z.airs),u.shadowMap.needsUpdate=!0;const m=new Uc({walkable:z.walkable,groundY:z.groundY});function A(G=!1){var L;(L=z.sections)!=null&&L.update(m.x,m.z,G)&&(u.shadowMap.needsUpdate=!0)}const E=new $c(z.emitters);E.setEnabled(n.value.sound);const W=t??a??o??br(e.cam),U=(G,L=!0)=>{m.teleport(G.x,G.z,G.yaw,G.pitch,G.y),A(!0);const de=G.time??"golden";L&&(h.viewEV=G.ev??0);const ge=G.sunEl??NaN,ee=G.sunAz??NaN,xe=L?G.warm??0:Ie.uSkyWarm.value,Ee=!(Object.is(B0.el,ge)&&Object.is(B0.az,ee))||xe!==Ie.uSkyWarm.value;if(Ie.uSkyWarm.value=xe,L&&(p=G.shafts??1,h.shaftGain=(n.value.time==="golden"?3.45:1)*p,B0.el=ge,B0.az=ee),L&&(!e.time&&n.value.time!==de||Ee)){e.time||(n.value.time=de),x();const y=document.getElementById("s-time");y&&(y.value=de)}if(h.glareWorld=null,h.glareAmt=0,L&&G.glare){m.apply(i,0,0),i.updateMatrixWorld();const C=new O(G.glare[0]*2-1,G.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(C,11),h.glareAmt=G.glare[2]}const S=it("compare");S.src="photos-ref/"+G.photo+".jpg"};U(W??s,!!W),m.apply(i,0,0),Wo(.92,"Compiling shaders"),await u.compileAsync(l,i),Wo(1,"Ready"),it("loader").hidden=!0;let j=e.autostart||!e.hud?"play":"title",ae=!!W&&(!e.hud||e.autostart)&&!e.hud;const ie=new Set,Q={move:new zt,run:!1,crouch:!1,lookDX:0,lookDY:0};let q=!1,N=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},J={id:-1,x:0,y:0};let ze=!1,Te=0,Le=0;const Je=.0022,ht=it("hud"),ut=it("panel"),at=it("title"),et=G=>{const L=it("toast");L.textContent=G,L.classList.add("show"),clearTimeout(et.h),et.h=window.setTimeout(()=>L.classList.remove("show"),1800)},pe=G=>{j=G,at.hidden=G!=="title",ht.hidden=G==="title"||!e.hud,ut.hidden=G!=="pause",G!=="play"&&document.pointerLockElement&&document.exitPointerLock()};pe(j);const Pe=()=>{j==="play"&&n.value.sound&&E.start()};window.addEventListener("click",Pe),window.addEventListener("pointerdown",Pe),window.addEventListener("touchend",Pe,{passive:!0});const Ue=()=>{if(!(Ro||!e.hud))try{const G=r.requestPointerLock();G&&typeof G.catch=="function"&&G.catch(()=>{})}catch{}};it("explore").addEventListener("click",()=>{ae=!1,pe("play"),Ue()});const dt=()=>pe("pause");it("title-gear").addEventListener("click",dt),it("btn-pause").addEventListener("click",dt),it("panel-close").addEventListener("click",()=>pe(at.hidden||j!=="title"?"play":"title")),it("btn-resume").addEventListener("click",()=>{pe("play"),Ue()}),it("btn-restart").addEventListener("click",()=>{U(s),pe("play"),Ue(),et(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!Ro&&pe("pause")}),r.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&Ue()}),window.addEventListener("keydown",G=>{var L,de;G.repeat||Pe(),ie.add(G.code),G.code==="Escape"&&(j==="pause"?(pe("play"),Ue()):j==="play"&&pe("pause")),j==="play"&&(G.code==="KeyF"&&!G.shiftKey&&(n.set("flashlight",!n.value.flashlight),et(n.value.flashlight?"Torch on":"Torch off")),G.code==="KeyF"&&G.shiftKey&&((de=(L=document.documentElement).requestFullscreen)==null||de.call(L)),G.code==="KeyG"&&(n.set("bounce",!n.value.bounce),et(n.value.bounce?"Bounced light on":"Bounced light off")),G.code==="KeyC"&&(q=!q),G.code==="KeyP"&&T())}),window.addEventListener("keyup",G=>ie.delete(G.code)),window.addEventListener("blur",()=>ie.clear()),document.addEventListener("mousemove",G=>{j==="play"&&(document.pointerLockElement===r?(Q.lookDX+=G.movementX*Je,Q.lookDY+=G.movementY*Je):ze&&(Q.lookDX+=(G.clientX-Te)*Je*1.4,Q.lookDY+=(G.clientY-Le)*Je*1.4,Te=G.clientX,Le=G.clientY))}),r.addEventListener("mousedown",G=>{ze=!0,Te=G.clientX,Le=G.clientY}),window.addEventListener("mouseup",()=>ze=!1);const Ve=it("stick"),Dt=Ve.querySelector("i");Ve.addEventListener("touchstart",G=>{const L=G.changedTouches[0],de=Ve.getBoundingClientRect();K.id=L.identifier,K.cx=de.left+de.width/2,K.cy=de.top+de.height/2,K.x=(L.clientX-K.cx)/(de.width/2),K.y=(L.clientY-K.cy)/(de.height/2),G.preventDefault()},{passive:!1});const Ct=G=>{for(const L of Array.from(G.changedTouches))if(L.identifier===K.id){const de=Ve.getBoundingClientRect();let ge=(L.clientX-K.cx)/(de.width/2),ee=(L.clientY-K.cy)/(de.height/2);const xe=Math.hypot(ge,ee);xe>1&&(ge/=xe,ee/=xe),K.x=ge,K.y=ee,Dt.style.transform="translate("+ge*34+"px,"+ee*34+"px)"}else L.identifier===J.id&&(Q.lookDX+=(L.clientX-J.x)*.0048,Q.lookDY+=(L.clientY-J.y)*.0048,J.x=L.clientX,J.y=L.clientY);G.preventDefault()},It=G=>{for(const L of Array.from(G.changedTouches))L.identifier===K.id&&(K.id=-1,K.x=K.y=0,Dt.style.transform=""),L.identifier===J.id&&(J.id=-1)};r.addEventListener("touchstart",G=>{if(j!=="play")return;const L=G.changedTouches[0];J.id<0&&(J.id=L.identifier,J.x=L.clientX,J.y=L.clientY),G.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Ct,{passive:!1}),window.addEventListener("touchend",It),window.addEventListener("touchcancel",It),it("btn-crouch").addEventListener("click",()=>q=!q),it("btn-run").addEventListener("click",()=>{N=!N,it("btn-run").classList.toggle("on",N)}),it("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const nt=[["exposure",G=>(G>=0?"+":"")+G.toFixed(1)+" EV"],["bodycam",G=>Math.round(G*100)+"%"],["motion",G=>Math.round(G*100)+"%"],["sharpness",G=>Math.round(G*100)+"%"]];for(const[G,L]of nt){const de=it("s-"+G),ge=it("o-"+G);de.value=String(n.value[G]),ge.textContent=L(Number(de.value)),de.addEventListener("input",()=>{n.set(G,Number(de.value)),ge.textContent=L(Number(de.value))})}const Oe=it("s-quality"),Gt=()=>Oe.querySelectorAll("button").forEach(G=>G.classList.toggle("on",G.dataset.q===n.value.quality));Gt(),Oe.querySelectorAll("button").forEach(G=>G.addEventListener("click",()=>{const L=G.dataset.q;n.set("quality",L),h.setQuality(io[L]),k(),x(),Gt(),et(io[L].label)}));const l0=it("s-time");l0.value=n.value.time,l0.addEventListener("change",()=>{n.set("time",l0.value),x()});const Zt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[G,L]of Zt){const de=it(G);de.checked=!!n.value[L],de.addEventListener("change",()=>n.set(L,de.checked))}n.on((G,L)=>{for(const[de,ge]of Zt)ge===L&&(it(de).checked=!!G[ge]);L==="sound"&&(E.setEnabled(G.sound),G.sound&&E.start())});const M0=it("photo-views");for(const G of[...wa,...bs,...xs,...gs]){const L=document.createElement("button");L.innerHTML="<b>"+G.id+"</b>"+G.label,L.title=G.note+" ("+G.photo+")",L.addEventListener("click",()=>{if(gs.includes(G)!==!!t||bs.includes(G)!==!!o||xs.includes(G)!==!!a){const de=new URL(location.href);de.searchParams.set("cam",G.id),location.assign(de);return}U(G),pe("play"),Ue()}),M0.appendChild(L)}const ft=it("t-compare");ft.addEventListener("change",()=>it("compare").hidden=!ft.checked);const T=()=>{h.render(l,i,{time:performance.now()/1e3,dt:1/60});const G=r.toDataURL("image/jpeg",.92),L=document.createElement("a"),de=new Date,ge=ee=>String(ee).padStart(2,"0");L.download="villacana-"+de.getFullYear()+"-"+ge(de.getMonth()+1)+"-"+ge(de.getDate())+"T"+ge(de.getHours())+"-"+ge(de.getMinutes())+"-"+ge(de.getSeconds())+".jpg",L.href=G,L.click(),et("Still saved")};it("btn-save").addEventListener("click",T),window.addEventListener("resize",k);let $=performance.now(),Z=0,te=0,ce=0,oe=0,ne="",fe=0;const ue={camera:i,pipeline:h,scene:l,store:n,world:z,player:m,frames:0,fps:0,openPanel:dt,goHero:U};window.__pilot=ue;const le=G=>{const L=Math.min(.1,(G-$)/1e3);$=G;const de=G/1e3;Ie.uTime.value=de;const ge=n.value;if(Ie.uBounce.value+=((ge.bounce?1:0)-Ie.uBounce.value)*Math.min(1,L*6),v.intensity=ge.flashlight?14:0,j==="play"&&!ae){const ee=xe=>ie.has(xe)?1:0;Q.move.set(ee("KeyD")-ee("KeyA")+K.x,ee("KeyW")+ee("ArrowUp")-ee("KeyS")-ee("ArrowDown")-K.y),Q.lookDX+=(ee("ArrowRight")-ee("ArrowLeft"))*L*1.8,Q.run=ie.has("ShiftLeft")||ie.has("ShiftRight")||N||Math.hypot(K.x,K.y)>.95,Q.crouch=q,m.update(L,Q,ge.motion)}else j==="title"&&(Q.lookDX=Math.sin(de*.15)*6e-4,Q.lookDY=0,Q.move.set(0,0),m.update(L,Q,ge.motion));if(Q.lookDX=0,Q.lookDY=0,m.apply(i,ae?0:ge.motion,de),A(),f.follow(i),E.update(i.position.x,i.position.y,i.position.z,m.yaw,z.coverAt(m.x,m.z),de),j==="play"&&e.hud){const ee=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":e2(m.x,m.z);ee!==ne&&(ne=ee,fe=de,it("place").textContent=ee),it("place").style.opacity=de-fe<3.5?"1":"0"}z.motes.group.visible=ge.shafts,z.motes.bind(c,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(l,i,{time:de,dt:L}),Z++,oe++,ce+=L,ce>1&&(te=oe/ce,oe=0,ce=0),ue.frames=Z,ue.fps=Math.round(te),requestAnimationFrame(le)};m.onStep=G=>E.step(z.surfaceAt(m.x,m.z),G,Q.crouch),requestAnimationFrame(le)}t2().catch(e=>Ca(String(e&&e.message?e.message:e)));export{We as M,h1 as a,Fc as b,Oc as c,Yc as d,Vn as e,qc as f,Cc as g,T0 as h,H1 as i,i2 as l,Xe as m,ja as p,pt as r,Ke as t,qt as x};
