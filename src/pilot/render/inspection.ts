import { makePass, POST_COMMON } from "./post/fullscreen";

// Reuse the production depth, normals, sun visibility and cutouts. No second
// scene to keep in sync, and no overrides on streamed or instanced meshes.
export function inspectionPass() {
  return makePass(`
    ${POST_COMMON}
    varying vec2 vUv;
    uniform sampler2D tSurface, tNormal, tDepth, tAO;
    uniform bool clay, hasAO;
    void main(){
      float depth = texture2D(tDepth,vUv).r;
      vec4 g = texture2D(tNormal,vUv);
      vec3 n = octDec(g.xy);
      vec3 color = texture2D(tSurface,vUv).rgb;
      if(clay){
        float key = max(0., dot(n,normalize(vec3(-.55,.8,.45))));
        float fill = .12 + .14 * (n.y*.5+.5);
        float ao = hasAO ? texture2D(tAO,vUv).r : 1.;
        color = vec3(1.,.975,.94) * (fill + .48*key + .13*g.a) * mix(.45,1.,ao);
      }
      if(depth >= 1.) color = vec3(.57,.65,.71);
      gl_FragColor = vec4(pow(clamp(color,0.,1.),vec3(1./2.2)),1.);
    }`, {
    tSurface: { value: null }, tNormal: { value: null }, tDepth: { value: null },
    tAO: { value: null }, clay: { value: false }, hasAO: { value: false },
  });
}
