import{G as J,a as E,M as I,ad as ke,J as Pe,K as $,B as Q,F as Y,o as ee,u as Se,v as Me,w as ue,p as le,x as _e,Z as Fe,C as ae,a0 as We,aN as Ne,d as se,V as pe,al as Te,W as Ae,as as we,a_ as ge,b as Le,b1 as Ce,b2 as ze,aj as Re,r as ie,t as Ee,c as Be,a1 as Ie}from"./three.module-PHyJqQFJ.js";import{d as ve}from"./paseo-details-Pc2o71rg.js";import{bQ as Ue,g4 as Ve,bW as je}from"./barraka-boardwalk-CqraG7C1.js";import{ag as ce,o as Ge}from"./seaside-BUTfZY_n.js";import{a as Oe}from"./asset-DmZE65Zp.js";import{a as De,c as qe}from"./geom-BnLd-5pG.js";function He(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#59534c",e.fillRect(0,0,128,128);for(let r=-128;r<256;r+=9)e.strokeStyle="rgba(30,26,22,.55)",e.lineWidth=2.2,e.beginPath(),e.moveTo(r,0),e.lineTo(r+128,128),e.stroke(),e.strokeStyle="rgba(150,140,126,.35)",e.lineWidth=1.6,e.beginPath(),e.moveTo(r+128,0),e.lineTo(r,128),e.stroke();const a=new Se(i);return a.colorSpace=Me,a.wrapS=a.wrapT=ue,a.repeat.set(3,3),new ee({map:a,roughness:1,side:le})}function rt(i,e,a=!0){if(i.userData.layoutOnly)return;const r=[...i.userData.protectedRoutes??[]],z=(n,s,m)=>Ue(r,n,s,m),S=new J;S.name="barraka-frontage",S.userData.noDrape=!0,i.add(S);const h=(n,s=.9)=>new ee({color:n,roughness:s}),_=h("#7a4c2c"),D=h("#ece0c4"),F=h("#1e1d1b",.6),L=h("#b4623e"),B=h("#c9a872"),U=h("#f1ecdf",1),C=He(),k=(n,s,m,H,O,V,j,A)=>{const G=new I(new _e(s,m,H),A);return G.position.set(O,V,j),G.castShadow=G.receiveShadow=!0,n.add(G),G},u=ve.lounge,[W,c]=u.along,[g,t]=u.centre,o=new J;o.name=u.id,o.userData.evidence=u.evidence,S.add(o);const l=new J;l.name=u.rope.id,o.add(l);const v=u.rope.posts,p=v.map(([n,s])=>z(n,s,.1));v.forEach(([n,s],m)=>{p[m]&&k(l,.09,u.rope.height,.09,n,e(n,s)+u.rope.height/2,s,_)}),v.slice(1).forEach((n,s)=>{const m=v[s];if(!p[s]||!p[s+1])return;const H=u.rope.height-.06,O=[0,.25,.5,.75,1].map(j=>{const A=m[0]+(n[0]-m[0])*j,G=m[1]+(n[1]-m[1])*j;return new E(A,e(A,G)+H-Math.sin(Math.PI*j)*u.rope.sag,G)}),V=new I(new ke(new Pe(O),12,.014,5),U);V.castShadow=!0,l.add(V)});const x=(n,s)=>[g+W*n-c*s,t+c*n+W*s],w=Math.atan2(W,c),d=(n,s,m,H,O,V,j)=>{if(!z(s,m,O))return;const A=new J;A.userData.footprintRadius=O,A.name=V,A.position.set(s,e(s,m)+.05,m),A.rotation.y=H,j(A),n.add(A)},y=n=>{k(n,1.9,.34,.82,0,.26,0,C),k(n,1.9,.46,.14,0,.6,-.34,C);for(const s of[-1,1])k(n,.14,.3,.82,s*.88,.5,0,C);for(const s of[-1,0,1])k(n,.56,.14,.62,s*.6,.5,.08,D),k(n,.56,.42,.12,s*.6,.72,-.22,D).rotation.x=-.12},M=n=>{const s=new I(new Fe(1,18,12,Math.PI*.75,Math.PI*1.5,0,Math.PI*.78),C);s.scale.set(.48,.46,.46),s.position.y=.46,s.castShadow=!0,n.add(s);const m=new I(new $(.3,.3,.12,14),D);m.position.y=.3,m.castShadow=!0,n.add(m)};for(const n of[-1,1]){d(o,...x(u.sofaU,n*u.sofaSpacing/2),w,1.1,u.id+"-sofa",y);for(const s of[-1,1])d(o,...x(u.podU,n*u.sofaSpacing/2+s*.55),w-s*.3,.6,u.id+"-pod",M)}d(o,...x(u.tableU,0),w,.5,u.id+"-table",n=>k(n,.72,.36,.72,0,.2,0,F)),d(o,...x(u.tableU-.3,0),w,.5,u.id+"-parasol",n=>{const s=new I(new $(.022,.022,2.35,8),h("#8b8b86"));s.position.y=1.18,n.add(s);const m=new I(new $(.03,.2,1.1,10),D);m.position.y=1.72,m.castShadow=!0,n.add(m),n.rotation.z=.05});const[q,b]=u.menuStand,[f,P]=u.easel;if(d(o,q,b,w+Math.PI,.3,u.id+"-menu-stand",n=>{const s=new I(new $(.22,.26,.05,14),F);s.position.y=.03,n.add(s);const m=new I(new $(.025,.035,1.15,8),F);m.position.y=.6,m.castShadow=!0,n.add(m),k(n,.5,.02,.34,0,1.2,0,F).rotation.x=-.45,k(n,.44,.01,.3,0,1.213,0,D).rotation.x=-.45}),d(o,f,P,w+Math.PI,.55,u.id+"-easel-sign",n=>{for(const s of[-.35,.35]){const m=k(n,.04,1.75,.035,s,.86,.18,_);m.rotation.z=-s*.12,m.rotation.x=-.12}k(n,.04,1.7,.035,0,.84,-.3,_).rotation.x=.2,k(n,.78,.98,.02,0,1,.06,B)}),u.pots.forEach(([n,s,m],H)=>d(o,n,s,0,m+.05,u.id+"-pot",O=>{const V=new I(new $(m,m*.62,.5,16),H===2?h("#f4f1ea"):L);V.position.y=.25,V.castShadow=!0,O.add(V);const j=Xe(H===1?"spike":"round",12+H,m);j.position.y=.48,O.add(j)})),!a)return;const T=ve.crossing,[R,N]=T.along,[X,ne]=T.at,K=new J;K.name=T.id,K.userData.evidence=T.evidence,K.userData.flushRouteSurface=!0;const te=T.width/T.bars;for(let n=0;n<T.bars;n++){const s=(n+.5)*te-T.width/2,m=X-N*s,H=ne+R*s,O=Math.hypot(R,N)||1,V=R/O,j=N/O,A=T.depth/2,G=te*.96/2,oe=(de,fe)=>{const me=m+V*de-j*fe,he=H+j*de+V*fe;return[me,e(me,he)+.05,he]},Z=new Q;Z.setAttribute("position",new Y([...oe(-A,-G),...oe(A,-G),...oe(A,G),...oe(-A,G)],3)),Z.setIndex([0,2,1,0,3,2]),Z.computeVertexNormals(),Z.attributes.normal.getY(0)<0&&(Z.setIndex([0,1,2,0,2,3]),Z.computeVertexNormals());const re=new I(Z,new ee({color:n%2?"#b0433d":"#e9e6dd",roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));re.receiveShadow=!0,re.name=T.id+"-bar",K.add(re)}S.add(K)}function Xe(i,e,a){const r=je(e),z=new Ve(r),S=i==="spike"?12:28;for(let h=0;h<S;h++){const _=r()*Math.PI*2,D=i==="spike"?.55+r()*.4:.15+r()*.7,F=new E(Math.cos(_)*(1-D*.4),D,Math.sin(_)*(1-D*.4)).normalize(),L=F.clone().multiplyScalar(a*(i==="spike"?.7:.45)*(.4+r()*.7));z.leaf(i==="spike"?"narrow":"glossy",L,F,i==="spike"?[a*1.3,a*.22]:[a*.7,a*.45],i==="spike"?"#6d8b58":h%2?"#3f6a32":"#5a8a40")}return z.build("pot-plant")}const xe=`
  float wavePhase(float along, float t) {
    return 3.0*t + 0.085*along + 0.85*sin(along*0.079) + 0.34*sin(t*0.41 + along*0.16);
  }
  float waveEnvelope(float offshore) {
    return smoothstep(-0.6, 1.4, offshore) * (1.0 - smoothstep(5.0, 12.0, offshore));
  }
  float waterline(float phase, float along) {
    float reach = 0.82 + 0.19*sin(along*0.19);
    return -reach*cos(phase - 0.72) + 0.10*sin(2.0*phase);
  }
`;function Ke(i){i.transparent=!0,i.depthWrite=!1,i.vertexShader=xe+`varying vec2 shoreCoord;
`+i.vertexShader.replace("mirrorCoord = modelMatrix",`
      shoreCoord = uv;
      vec3 surface = position;
      surface.z += 0.065 * waveEnvelope(uv.y) * cos(wavePhase(uv.x, time) + 1.05*uv.y);
      mirrorCoord = modelMatrix`).replaceAll("vec4( position, 1.0 )","vec4( surface, 1.0 )"),i.fragmentShader=xe+`varying vec2 shoreCoord;
`+i.fragmentShader.replace("vec3( 1.5, 1.0, 1.5 )","vec3( 0.48, 1.0, 0.48 )").replace("vec3 diffuseLight = ",`
      vec3 swellNormal = normalize(cross(dFdx(worldPosition.xyz), dFdy(worldPosition.xyz)));
      surfaceNormal = normalize(surfaceNormal + vec3(swellNormal.x, 0.0, swellNormal.z));
      vec3 diffuseLight = `).replace("gl_FragColor = vec4( outgoingLight, alpha );",`
      if (shoreCoord.y >= ${ce.toFixed(1)}) {
        gl_FragColor = vec4(outgoingLight, alpha);
      } else {
        float along = shoreCoord.x;
        float offshore = shoreCoord.y;
        float phase = wavePhase(along, time);
        float edge = waterline(phase, along);
        float depth = offshore - edge;
        float aa = max(0.08, fwidth(depth));
        float covered = smoothstep(-aa, aa, depth);
        // Cross-shore distance tracks the sloping seabed. Keep the fade anchored
        // to that bed while the foam and advancing edge move above it.
        float path = max(0.0, offshore);
        // Light returning from the sand attenuates continuously. Ease the faint
        // remaining signal to zero before reaching the end of the seabed.
        float transmission = exp(-0.085 * path)
                           * (1.0 - smoothstep(28.0, ${ce.toFixed(1)}, path));
        float deepWater = 1.0 - transmission;

        // Short broken crests form just offshore, spread onto sand, then dissolve.
        float localPhase = phase + 1.05*offshore;
        float crest = smoothstep(0.76, 1.0, cos(localPhase));
        float group = smoothstep(-0.56, 0.68, sin(along*0.24 + time*0.55) + 0.48*sin(along*0.71 - time));
        float breaker = crest * waveEnvelope(offshore) * (1.0 - smoothstep(1.4,3.8,offshore));
        float fringe = 1.0 - smoothstep(0.06, 0.32 + aa, abs(depth - 0.15));
        float runup = smoothstep(-0.55, 0.8, cos(phase - 0.25));
        float foam = group * (0.60*breaker + 0.71*fringe*runup);
        foam *= 0.78 + 0.22*sin(3.1*along + 4.0*depth + time);

        // The last run-up leaves a thin reflective film behind the retreating edge.
        float recentEdge = min(waterline(phase - 0.65, along), waterline(phase - 1.4, along));
        float film = (1.0-covered) * smoothstep(-0.18, 0.20, offshore - recentEdge);
        vec3 shallow = mix(outgoingLight, vec3(0.12,0.36,0.36), 0.28);
        vec3 water = mix(shallow, outgoingLight, deepWater);
        float surfaceTint = mix(0.06, 0.14, pow(1.0 - theta, 3.0));
        float waterAlpha = covered * mix(surfaceTint, 1.0, deepWater);
        float filmAlpha = 0.23*film;
        float opacity = max(waterAlpha, foam) + filmAlpha;
        vec3 sheen = mix(vec3(0.095,0.080,0.064), reflectionSample, 0.22);
        vec3 waterAndFoam = mix(water, vec3(0.86,0.93,0.93), foam);
        vec3 color = (waterAndFoam*max(waterAlpha,foam) + sheen*filmAlpha) / max(opacity,0.001);
        gl_FragColor = vec4(color, min(opacity,1.0));
      }
    `)}class Ze extends I{constructor(e,a={}){super(e),this.isWater=!0;const r=this,z=a.textureWidth!==void 0?a.textureWidth:512,S=a.textureHeight!==void 0?a.textureHeight:512,h=a.clipBias!==void 0?a.clipBias:0,_=a.alpha!==void 0?a.alpha:1,D=a.time!==void 0?a.time:0,F=a.waterNormals!==void 0?a.waterNormals:null,L=a.sunDirection!==void 0?a.sunDirection:new E(.70707,.70707,0),B=new ae(a.sunColor!==void 0?a.sunColor:16777215),U=new ae(a.waterColor!==void 0?a.waterColor:8355711),C=a.eye!==void 0?a.eye:new E(0,0,0),k=a.distortionScale!==void 0?a.distortionScale:20,u=a.side!==void 0?a.side:We,W=a.fog!==void 0?a.fog:!1,c=new Ne,g=new E,t=new E,o=new E,l=new se,v=new E(0,0,-1),p=new pe,x=new E,w=new E,d=new pe,y=new se,M=new Te,q=new Ae(z,S),b={name:"MirrorShader",uniforms:we.merge([ge.fog,ge.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new se},sunColor:{value:new ae(8355711)},sunDirection:{value:new E(.70707,.70707,0)},eye:{value:new E},waterColor:{value:new ae(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},f=new Le({name:b.name,uniforms:we.clone(b.uniforms),vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,lights:!0,side:u,fog:W});f.uniforms.mirrorSampler.value=q.texture,f.uniforms.textureMatrix.value=y,f.uniforms.alpha.value=_,f.uniforms.time.value=D,f.uniforms.normalSampler.value=F,f.uniforms.sunColor.value=B,f.uniforms.waterColor.value=U,f.uniforms.sunDirection.value=L,f.uniforms.distortionScale.value=k,f.uniforms.eye.value=C,r.material=f,r.onBeforeRender=function(P,T,R){if(t.setFromMatrixPosition(r.matrixWorld),o.setFromMatrixPosition(R.matrixWorld),l.extractRotation(r.matrixWorld),g.set(0,0,1),g.applyMatrix4(l),x.subVectors(t,o),x.dot(g)>0)return;x.reflect(g).negate(),x.add(t),l.extractRotation(R.matrixWorld),v.set(0,0,-1),v.applyMatrix4(l),v.add(o),w.subVectors(t,v),w.reflect(g).negate(),w.add(t),M.position.copy(x),M.up.set(0,1,0),M.up.applyMatrix4(l),M.up.reflect(g),M.lookAt(w),M.far=R.far,M.updateMatrixWorld(),M.projectionMatrix.copy(R.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),c.setFromNormalAndCoplanarPoint(g,t),c.applyMatrix4(M.matrixWorldInverse),p.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const N=M.projectionMatrix;d.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],d.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],d.z=-1,d.w=(1+N.elements[10])/N.elements[14],p.multiplyScalar(2/p.dot(d)),N.elements[2]=p.x,N.elements[6]=p.y,N.elements[10]=p.z+1-h,N.elements[14]=p.w,C.setFromMatrixPosition(R.matrixWorld);const X=P.getRenderTarget(),ne=P.xr.enabled,K=P.shadowMap.autoUpdate;r.visible=!1,P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(q),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(T,M),r.visible=!0,P.xr.enabled=ne,P.shadowMap.autoUpdate=K,P.setRenderTarget(X);const te=R.viewport;te!==void 0&&P.state.viewport(te)}}}function ye(i,e,a,r,z=!1){const S=new Ee(e.map(([_,D])=>new Be(_,-D))),h=new I(new Ie(S).rotateX(-Math.PI/2),new ee({color:a,roughness:.85}));h.position.y=r,h.receiveShadow=!0,h.userData.noDrape=z,i.add(h)}function $e(){const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d");e.fillStyle="#b08968",e.fillRect(0,0,256,128);for(let r=0;r<256;r+=32)e.fillStyle=r%64?"#c4a27a":"#9a7352",e.fillRect(r+1,0,28,128),e.strokeStyle="#6e5340",e.lineWidth=2,e.strokeRect(r+1,0,28,128);const a=new Se(i);return a.colorSpace=Me,a.wrapS=a.wrapT=ue,a.repeat.set(.35,.35),a}function be(i,e,a,r,z=!1,S=!1){const h=new Ce(new Q().setFromPoints((z?[...e,e[0]]:e).map(([_,D])=>new E(_,r,D))),new ze({color:a}));h.userData.noDrape=S,i.add(h)}function Je(i,e){const[a,r,z,S]=i,h=Math.hypot(r[0]-a[0],r[1]-a[1])||1,_=Math.hypot(z[0]-r[0],z[1]-r[1])||1,D=Math.max(1,Math.round(h)),F=Math.max(1,Math.round(_)),L=(c,g,t)=>[c[0]+(g[0]-c[0])*t,c[1]+(g[1]-c[1])*t],B=(c,g)=>L(L(a,r,c),L(S,z,c),g),U=[],C=[],k=[],u=(c,g)=>c*(F+1)+g;for(let c=0;c<=D;c++)for(let g=0;g<=F;g++){const[t,o]=B(c/D,g/F);U.push(t,e(t,o),o),C.push(c/D,g/F)}for(let c=0;c<D;c++)for(let g=0;g<F;g++){const t=u(c,g),o=u(c+1,g),l=u(c,g+1),v=u(c+1,g+1);k.push(t,l,o,o,l,v)}const W=new Q;return W.setAttribute("position",new Y(U,3)),W.setAttribute("uv",new Y(C,2)),W.setIndex(k),W.computeVertexNormals(),W}function Qe(i,e,a,r,z,S){const h=new J;h.name="barraka-deck",h.userData.noDrape=z,i.add(h);const _=(t,o)=>r(t,o)+.16,D=S??Je(e,_),F=new I(D,new ee({map:$e(),roughness:.9,side:le}));F.name="barraka-deck",F.receiveShadow=!0,F.userData.noDrape=z,h.add(F);let L=0,B=1/0;const U=De(e);for(let t=0;t<e.length;t++){const o=e[t],l=e[(t+1)%e.length],v=(o[0]+l[0])/2,p=(o[1]+l[1])/2;let x=1/0;for(let w=0;w<a.length;w++){const d=a[w],y=a[(w+1)%a.length];x=Math.min(x,qe(v,p,d[0],d[1],y[0],y[1]).d)}x<B&&(B=x,L=t)}const C=[],k=(t,o,l,v,p,x,w,d,y,M,q,b)=>{C.push(t,o,l,v,p,x,w,d,y,t,o,l,w,d,y,M,q,b)};for(let t=0;t<e.length;t++){if(t===L)continue;const o=e[t],l=e[(t+1)%e.length],v=Math.hypot(l[0]-o[0],l[1]-o[1])||1;let p=-(l[1]-o[1])/v,x=(l[0]-o[0])/v;const w=(o[0]+l[0])/2,d=(o[1]+l[1])/2;p*(U.x-w)+x*(U.z-d)<0&&(p=-p,x=-x);const y=Math.max(1,Math.round(v));for(let M=0;M<y;M++){const q=P=>{const T=o[0]+(l[0]-o[0])*P,R=o[1]+(l[1]-o[1])*P,N=T+p*.08,X=R+x*.08;return{x:T,z:R,top:_(T,R),bot:r(T,R)-.02,ix:N,iz:X,itop:_(N,X),ibot:r(N,X)-.02}},b=q(M/y),f=q((M+1)/y);k(b.x,b.bot,b.z,f.x,f.bot,f.z,f.x,f.top,f.z,b.x,b.top,b.z),k(f.ix,f.ibot,f.iz,b.ix,b.ibot,b.iz,b.ix,b.itop,b.iz,f.ix,f.itop,f.iz),k(b.x,b.bot,b.z,b.ix,b.ibot,b.iz,f.ix,f.ibot,f.iz,f.x,f.bot,f.z)}}const u=new Q;u.setAttribute("position",new Y(C,3)),u.computeVertexNormals();const W=new I(u,new ee({color:"#9a7352",roughness:.85,side:le}));if(W.name="barraka-deck-fascia",W.castShadow=W.receiveShadow=!0,W.userData.noDrape=z,h.add(W),S)return;const c=[];for(let t=0;t<e.length;t++){const o=e[t],l=e[(t+1)%e.length],v=Math.max(1,Math.round(Math.hypot(l[0]-o[0],l[1]-o[1])));for(let p=0;p<v;p++){const x=p/v,w=o[0]+(l[0]-o[0])*x,d=o[1]+(l[1]-o[1])*x;c.push(new E(w,_(w,d)+.02,d))}}c.push(c[0].clone());const g=new Ce(new Q().setFromPoints(c),new ze({color:"#6d5a42"}));g.userData.noDrape=z,h.add(g)}function st(i,e,a=!0,r){const z=Ge(e),S=[z[0]];for(let t=1;t<z.length;t++){const[o,l]=z[t-1],[v,p]=z[t],x=Math.ceil(Math.hypot(v-o,p-l)/3);for(let w=1;w<=x;w++){const d=w/x;S.push([ie.lerp(o,v,d),ie.lerp(l,p,d)])}}const h=[],_=[],D=[],F=[-2.5,-1,0,1,2,3,4,5,6,7,8,9,10,12,ce];let L=0;for(let t=0;t<S.length;t++){const[o,l]=S[t],v=S[Math.max(0,t-1)],p=S[Math.min(S.length-1,t+1)],x=(p[1]-v[1])/(p[0]-v[0]),w=Math.hypot(1,x);t&&(L+=Math.hypot(o-v[0],l-v[1]));const d=[...F,(1500-l)/w];for(let y=0;y<d.length;y++){const M=y===d.length-1,q=(o-S[0][0])/(S.at(-1)[0]-S[0][0]),b=M?ie.lerp(-1500,1500,q):o;if(h.push(b,-(l+d[y]*w),0),_.push(L,d[y]),t&&y){const f=t*d.length+y,P=f-d.length;D.push(P-1,P,f-1,f-1,P,f)}}}const B=new Q;B.setAttribute("position",new Y(h,3)),B.setAttribute("uv",new Y(_,2)),B.setIndex(D),B.computeVertexNormals();const U=new Re().load(Oe("/textures/coast/ripple-normal.png"));U.wrapS=U.wrapT=ue;const C=new Ze(B,{textureWidth:256,textureHeight:256,waterNormals:U,waterColor:1605012,sunColor:16773590,sunDirection:new E(-60,90,40).normalize(),distortionScale:.72,fog:!!i.fog});C.rotation.x=-Math.PI/2,C.position.y=(r==null?void 0:r.seaY)??.12,C.name="Mediterranean",C.userData.noDrape=!0,C.userData.noOcclusion=!0;const k=C.material;Ke(k);const u=C.onBeforeRender.bind(C);let W=0;if(C.onBeforeRender=(...t)=>{k.uniforms.eye.value.setFromMatrixPosition(t[2].matrixWorld);const o=performance.now();o>=W&&(W=o+125,u(...t))},i.add(C),!r){ye(i,e.beach.ring,"#e1c99c",.14),be(i,e.coast,"#e2f9f5",.17);const t=e.paseo.points,o=v=>t.map(([p,x],w)=>{const d=t[Math.max(0,w-1)],y=t[Math.min(t.length-1,w+1)],M=Math.hypot(y[0]-d[0],y[1]-d[1])||1;return[p+v*(y[1]-d[1])/M*e.paseo.width/2,x-v*(y[0]-d[0])/M*e.paseo.width/2]}),l=[...o(1),...o(-1).reverse()];ye(i,l,"#ce9878",.18),be(i,l,"#f2debb",.2,!0)}if(!a)return C;const c=De(e.restaurant.ring),g=r?r.y(c.x,c.z):0;return Qe(i,e.restaurant.terrace,e.restaurant.ring,(t,o)=>r?r.y(t,o):g,!!r),C}export{st as a,rt as b,Qe as c};
