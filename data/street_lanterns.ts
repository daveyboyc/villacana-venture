/** One inventory for Afterlight. Keep native Base coordinates live, including
 * estimates. Only the four previously pilot-only stations are literals. */
import east from "./cervantes_east_details.json";
import dali from "./dali_street.json";
import jorge from "./jorge_lane.json";
import junction from "./elena_junction_details.json";
import eva from "./eva_lane.json";
import lawn from "./eva_walled_lawn.json";
import frontage from "./eva_west_frontages.json";
import picasso from "./picasso_entrance_details.json";
import parking from "./dali_car_park_details.json";
import paseo from "./paseo_details.json";

export const streetLanterns = {
  // calle-elena-12 also cites IMG_2196. One physical lamp in the traced bed.
  south: { ...junction.lamp, evidence: ["IMG_2196.jpg", "IMG_2330.jpg", "IMG_2358.jpg", "IMG_2367.jpg"] },
  west: { id: "cervantes-west-pad", s: 9.58, o: -1.88, evidence: ["IMG_3086.jpg", "IMG_2471.jpg"] },
  further: { ...east.furtherNorthLawn.lantern, evidence: east.furtherNorthLawn.evidence },
  corner: east.junctionLantern,
  entrance: { ...picasso.lantern, evidence: ["IMG_3131.jpg"] },
  evaWest: eva.runs.find(run => run.id === "eva-lane-west")!.lamps,
  camera: frontage.lanternCctv,
  // Retain D2’s three existing turf pads behind the kerb (IMG_2269).
  // Base supplies the station. The lateral offset is still an estimate.
  daliPad: { r: 6.78, top: 0.052, half: 0.14 },
  dali: dali.lanterns.points.map((at, i) => ({
    id: dali.lanterns.id + "-" + i, at, height: dali.lanterns.height, evidence: dali.lanterns.evidence,
  })),
  evaLawn: { id: lawn.id + "-lantern", at: lawn.evaLawn.lamp, evidence: lawn.evaLawn.evidence },
  // Existing E2 placements, local to the Eva/Teodoro junction. No extrapolation.
  evaEast: [
    { id: "eva-bench-west", s: 15.7, d: 1.02, evidence: ["IMG_2727.jpg", "IMG_2732.jpg"] },
    { id: "eva-bench-east", s: 32.95, d: 1.04, evidence: ["IMG_2727.jpg", "IMG_2732.jpg"] },
    { id: "teodoro-garden", s: 1.4, d: 60, evidence: [] }, // inferred, needs a reverse along Teodoro
  ],
  // Both scenes use Jorge’s native lane and Guillermo frames.
  jorge: [
    { id: "jorge-plinth", at: jorge.lamp.at, evidence: ["IMG_2597.jpg"] },
    { id: "jorge-west", ...jorge.west.lamp, evidence: jorge.west.evidence },
    ...jorge.lamps.along.map((along, i) => ({
      id: "jorge-hedge-" + i, along, offset: jorge.lamps.offset, side: jorge.lamps.side, evidence: ["IMG_2234.jpg"],
    })),
  ],
  guillermo: jorge.guillermoWest.lamps.map(([s, d], i) => ({
    id: "guillermo-west-" + i, s, d, evidence: jorge.guillermoWest.evidence,
  })),
  modern: { features: paseo.features, seaward: parking.seawardEnd.seawardLamp },
};
