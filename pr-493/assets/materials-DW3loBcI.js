import{M as m,s as l}from"./three.module-NsX1_Enr.js";function u(t){const n=new Set;t.traverse(o=>{if(o instanceof m)for(const e of[o.material].flat()){if(n.has(e))continue;n.add(e);const r=e.onBeforeCompile.bind(e),c=e.customProgramCacheKey();e.customProgramCacheKey=()=>"P2:"+c,e.onBeforeCompile=(a,s)=>{r(a,s);const i=e instanceof l?`
          vec3 n = normal / dot(abs(normal), vec3(1.0));
          vec2 enc = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * sign(n.xy);
          gNormal = vec4(enc, material.roughness, 1.0);`:"gNormal = vec4(0.,0.,1.,1.);";a.fragmentShader=`layout(location = 1) out highp vec4 gNormal;
`+a.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+i)}}})}export{u as b};
