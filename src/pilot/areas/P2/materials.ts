import { G } from "../../render/globals";
import * as THREE from "three";

const seen = new WeakSet<THREE.Material>(); // builds share cached materials: bind each only once

/** Pilot renders two colour attachments. Preserve the reference textures and
 * alpha masks while supplying view normals for the pilot's post-processing. */
export function bindCoastMaterials(group: THREE.Group) {
  group.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    for (const mat of [object.material].flat() as THREE.Material[]) {
      if (seen.has(mat)) continue;
      seen.add(mat);
      const compile = mat.onBeforeCompile.bind(mat);
      const key = mat.customProgramCacheKey();
      mat.customProgramCacheKey = () => "P2:" + key;
      mat.onBeforeCompile = (shader, renderer) => {
        compile(shader, renderer);
        shader.uniforms.uMaterialReview = G.uMaterialReview;
        const output =
          mat instanceof THREE.MeshStandardMaterial
            ? `
          vec3 n = normal / dot(abs(normal), vec3(1.0));
          vec2 enc = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * sign(n.xy);
          gNormal = vec4(enc, material.roughness, 1.0);`
            : "gNormal = vec4(0.,0.,1.,1.);";
        shader.fragmentShader =
          "#define PILOT_STANDARD\nuniform bool uMaterialReview;\nlayout(location = 1) out highp vec4 gNormal;\n" +
          shader.fragmentShader.replace(
            "#include <opaque_fragment>",
            "if (uMaterialReview) outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>\n" + output,
          );
      };
    }
  });
}
