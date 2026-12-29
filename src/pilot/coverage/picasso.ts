import type { WebGLProgramParametersWithUniforms } from "three";
import { G } from "../render/globals";
import type { BaseFamily } from "./baseLoader";

/** The diffuse sky fill westPatios.ts gives Base materials, turned warm at golden hour like X3's own plaster. */
export function skyFill(shader: WebGLProgramParametersWithUniforms) {
  shader.uniforms.uSkyWarm = G.uSkyWarm;
  shader.fragmentShader = "uniform float uSkyWarm;\n" + shader.fragmentShader.replace("#include <lights_fragment_end>",
    "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * mix(vec3(0.36,0.38,0.42), vec3(0.34,0.24,0.17), uSkyWarm);");
}

/**
 * What Base has on Calle de Picasso and X3 does not (#757, #758): the insides of the front patios, the
 * north entrance signs and the garden trees east of Calle Pintor Picasso. Heights are X3's own, so no offset.
 * The builders load on demand. If one fails, the authored scene stays as it was.
 */
export const picassoFamilies: BaseFamily[] = [
  {
    id: "picasso-patios", standardMaterials: true,
    build: async (...args) => (await import("./picassoPatios")).buildPicassoPatios(...args),
  },
  {
    id: "picasso-signs", standardMaterials: true,
    build: async (...args) => (await import("./picassoPatios")).buildPicassoSigns(...args),
  },
  {
    id: "picasso-trees", standardMaterials: true,
    build: async (...args) => (await import("./picassoTrees")).buildPicassoTrees(args[0]),
  },
];
