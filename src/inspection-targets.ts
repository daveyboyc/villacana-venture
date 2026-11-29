import loira from "../data/loira_boundary.json";
import loiraNorthOutlines from "../data/loira_north_outlines.json";
import lisaShopNeOutlines from "../data/lisa_shop_ne_outlines.json";
import type { Skeleton, Vec2 } from './types';

export type InspectionTarget = { id: string; name: string; group: string; points: Vec2[] };

/** Camera bookmarks use the existing map outlines; they never place model features. */
export function inspectionTargets(skeleton: Skeleton): InspectionTarget[] {
  const targets: InspectionTarget[] = [{ id: 'whole-resort', name: 'Whole resort', group: 'Resort', points: skeleton.area }];
  for (const pool of skeleton.pools.filter(p => p.id !== 'toddler')) {
    targets.push({ id: `${pool.id}-pool`, name: `${pool.id[0].toUpperCase()}${pool.id.slice(1)} pool`, group: 'Pools', points: pool.ring });
  }
  const seafront = skeleton.seafront;
  if (seafront) targets.push(
    { id: 'seafront', name: 'Seafront · whole coast', group: 'Coast', points: [...seafront.paseo.points, ...seafront.restaurant.ring] },
    { id: 'paseo-west', name: 'West paseo · stamped paving', group: 'Coast', points: seafront.paseo.points.filter(([x]) => x < -60) },
    { id: 'paseo', name: 'Paseo · seafront promenade', group: 'Coast', points: seafront.paseo.points },
    { id: 'barraka-beach', name: 'Barraka & beach', group: 'Coast', points: [...seafront.restaurant.ring, ...seafront.restaurant.terrace] },
  );
  for (const road of skeleton.boundaryReference?.roads ?? []) {
    if (!road.id || !road.points.length) continue;
    const section = road.id === 'elena-north' || road.id === 'silvia-north' ? ' · north' : road.id === 'elena-south' || road.id === 'silvia-south' ? ' · south' : road.id === 'eva-west-footpath' ? ' · west footpath' : '';
    targets.push({ id: road.id, name: road.name + section, group: 'Lanes & roads', points: road.points });
  }
  const [referenceOpening] = loira.windows;
  const [west, east] = loira.points.slice(referenceOpening.segment);
  const length = Math.hypot(east[0] - west[0], east[1] - west[1]);
  const nearWindow = (distance: number): Vec2 => [
    west[0] + (east[0] - west[0]) * distance / length,
    west[1] + (east[1] - west[1]) * distance / length,
  ];
  targets.push({ id: 'loira-boundary', name: 'Calle Loira · resort wall', group: 'Lanes & roads',
    points: [nearWindow(referenceOpening.along - 4), nearWindow(referenceOpening.along + 4)] });
  targets.push({ id: 'loira-dali', name: 'Calle Loira · Pintor Dalí bend', group: 'Lanes & roads',
    points: loira.points.slice(0, referenceOpening.segment + 1) as Vec2[] });
  targets.push({
    id: 'loira-north-outlines',
    name: 'Calle Loira · north outlines (west of Gregorio)',
    group: 'Lanes & roads',
    points: loiraNorthOutlines.zones.flatMap((z) => z.ring as Vec2[]),
  });
  const horsesZone = loiraNorthOutlines.zones.find((z) => z.id === 'marbella-horses-compound');
  if (horsesZone) {
    targets.push({
      id: 'marbella-horses',
      name: 'Marbella Horses (Pony Club Villacana)',
      group: 'Lanes & roads',
      points: horsesZone.ring as Vec2[],
    });
  }
  const camperZone = loiraNorthOutlines.zones.find((z) => z.id === 'camper-park-compound');
  if (camperZone) {
    targets.push({
      id: 'gregorio-camper-park',
      name: 'Gregorio Beach Camper Park',
      group: 'Lanes & roads',
      points: camperZone.ring as Vec2[],
    });
  }
  targets.push({
    id: 'lisa-shop-ne-outlines',
    name: 'Lisa Shop & Macdonald Resort (NE outlines)',
    group: 'Lanes & roads',
    points: lisaShopNeOutlines.zones.flatMap((z) => z.ring as Vec2[]),
  });
  const lisaBuildings = lisaShopNeOutlines.buildings.filter((b) => b.datumGroup === 'lisa-shop');
  if (lisaBuildings.length) {
    targets.push({
      id: 'lisa-shop',
      name: 'Lisa Shop / Macdonald Reception & tennis court',
      group: 'Lanes & roads',
      points: [...lisaBuildings.flatMap((b) => b.ring as Vec2[]), ...(lisaShopNeOutlines.tennisCourt.ring as Vec2[])],
    });
  }
  // The full Calle Jorge line is too long for the fittings to read. This frames the photographed east end.
  const jorge = skeleton.streets.find((s) => s.id === 'jorge');
  if (jorge?.points && jorge.points.length >= 2) {
    const [a, b] = jorge.points;
    const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    targets.push({ id: 'jorge-detail', name: 'Calle Jorge · east detail', group: 'Lanes & roads', points: [at(0.72), at(0.98)] });
    // The flagged entrance from the Pintor Dalí car park (IMG_2696-2698).
    targets.push({ id: 'jorge-west', name: 'Calle Jorge · west entrance', group: 'Lanes & roads', points: [at(0.0), at(0.22)] });
  }
  return targets;
}
