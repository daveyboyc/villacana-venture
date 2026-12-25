import beds from "../../../../data/cervantes_lane_edges.json";
import steps from "../../../../data/middle_pool_steps.json";

// Metres, in each route's local frame. Phases are offsets to ADD before
// division by pitch. Keep the grid independent of individual mesh bounds.
export const cervantes = {
  axis: beds.axis,
  apron: { pitch: 0.4, crossPhase: 0.92, edge: 1.035 },
  lane: { pitch: 0.36, crossPhase: 0.72, edge: 0.835 },
  slot: 10.1,
  slotHalfBand: 0.082,
  crossing: 11.5,
  crossingHalfBand: 0.056,
  aggregate: 0.115,
  miguelInset: 0.84,
} as const;

export const eva = {
  origin: [-167.692, 120.859],
  along: [28.143, -17.024],
  end: 34.56219260415519,
  clay: { pitch: 0.43, halfJoint: 0.014, halfBand: 0.86, phase: -0.08 },
  porch: { pitch: 0.225, halfJoint: 0.004, insert: 0.034 },
  face: { lane: 0, porch: 1, tread: 2 },
  drains: [0.45, 26.08],
  drainHalfWidth: 0.066,
  blendStart: 32,
  gate: 3.45,
  ramp: { pitch: 0.42, halfJoint: 0.0045, crossPhase: 0.19, end: steps.end, stoneFrom: steps.across[0] },
} as const;

// EVA points back along the W2 axis. Choose whole repetitions at the gate
// so grout meets on both axes even though the tile numbering reverses.
export const landingPhase = {
  along: 8 * eva.ramp.pitch - eva.gate,
  across: 2 * eva.ramp.pitch - (eva.ramp.crossPhase + 1.5 * eva.ramp.pitch),
};

// Emit GLSL floats even for whole metres. No extra uniforms or lane slots.
export const gl = (value: number) => Number.isInteger(value) ? value.toFixed(1) : String(value);

const { axis, apron, lane } = cervantes;
export const cervantesGLSL = /* glsl */ `
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${axis.along.map(gl)}));
  vec2 d = p - vec2(${axis.origin.map(gl)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${gl(cervantes.crossing)};
  pitch = apron ? ${gl(apron.pitch)} : ${gl(lane.pitch)};
  edge = (apron ? ${gl(apron.edge)} : ${gl(lane.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${gl(cervantes.slot)} : ${gl(cervantes.crossing)}),
              w.y + (apron ? ${gl(apron.crossPhase)} : ${gl(lane.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${gl(cervantes.slot)}) < ${gl(cervantes.slotHalfBand)}
      || abs(w.x-${gl(cervantes.crossing)}) < ${gl(cervantes.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`;

const { clay, ramp, porch } = eva;
export const evaGLSL = /* glsl */ `
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${gl(clay.phase)},0.);
  vec2 landing = (p + vec2(${gl(landingPhase.along)},${gl(landingPhase.across)}))
                  * (${gl(clay.pitch)}/${gl(ramp.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${gl(porch.pitch / 2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${gl(porch.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`;

// The stair and the garden path share the same irregular world-space stone.
export const stoneGLSL = /* glsl */ `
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
`;
