// Read-only reconstruction of #676 using the Base kerb frame and ground functions.
// Run from the repo root after npm ci. No browser, network or source edits.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const street = read('data/street_layout.json').streets.find(x => x.id === 'patricia')
const parking = read('data/dali_cervantes.json').parking
const server = await createServer({
  configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { siteY } = await server.ssrLoadModule('/src/terrain.ts')
  const { doorSills, kerbPoint, doorSillsGroundOffset } = await server.ssrLoadModule('/src/door-sills.ts')
  const k = doorSills.footpathKerb, r = k.patriciaRamp
  const level = read('data/levels_survey.json').items.find(item => item.id === r.id)
  // Invert kerbPoint. The stored orthogonal directions are rounded, not unit length.
  const [a, b] = k.along
  assert.deepEqual(k.toward, [b, -a])
  const scale = Math.hypot(a, b)
  function local([x, z]) {
    const dx = x - k.origin[0], dz = z - k.origin[1]
    return [(a * dx + b * dz) / scale ** 2, (b * dx - a * dz) / scale ** 2]
  }
  function rampDistance(point) {
    const [s, c] = local(point)
    return scale * Math.hypot(Math.max(0, r.sFrom - s, s - r.sTo), Math.max(0, r.cFrom - c, c - r.cTo))
  }
  // Historical #558 stop, "Down from Eva" in docs/coverage/areas/dali/README.md.
  // Compare only to the straight section after the arc, per src/eva-west-frontages.ts.
  const stop = [-163.2796, 124.0839]
  const corner = read('data/eva_west_frontages.json').cornerFootpath
  const [x, z] = corner.arc.endPoint
  const dx = corner.straightEnd[0] - x, dz = corner.straightEnd[1] - z
  const t = ((stop[0] - x) * dx + (stop[1] - z) * dz) / (dx * dx + dz * dz)
  assert(t > 0 && t < 1, 'Eva stop projects outside the straight leg')
  const foot = [x + t * dx, z + t * dz]
  const lateral = Math.hypot(stop[0] - foot[0], stop[1] - foot[1])

  const [s, c] = local(street.points[0])
  const middle = (r.sFrom + r.sTo) / 2
  const centre = kerbPoint(middle, (r.cFrom + r.cTo) / 2)
  const bayStart = Math.min(...parking.bayRings[2].map(p => local(p)[0]))
  // The old band ended before this station. The new landing extends to c=4.85.
  assert(s > k.length, 'Old endpoint no longer reproduces the shortfall')
  assert(s >= r.sFrom && s <= r.sTo && c >= r.cTo && c <= 4.85, 'Patricia start falls outside the current landing')
  assert.equal(rampDistance(centre), 0, 'Ramp centre should be inside the rectangle')
  assert(rampDistance(level.at) > level.atAccuracy, 'Recheck the survey after a pin or ramp correction')
  assert(bayStart > r.sTo, 'South parking now reaches the ramp station range')

  const { high, low } = level.compare
  const ground = point => siteY(...point) + doorSills.datums.legacyPlayerSurface + doorSillsGroundOffset(...point)
  const samples = [r.sFrom + r.kerbWidth + 0.01, middle, r.sTo - r.kerbWidth - 0.01].map(station => {
    const top = ground(kerbPoint(station, r.cFrom + 0.01))
    const foot = ground(kerbPoint(station, r.cTo - 0.01))
    return { station, top, foot, drop: top - foot }
  })
  assert(samples.every(row => row.drop > 0), 'Expected parking above the path')
  console.log(JSON.stringify({
    evaStopSC: local(stop), straightFootSC: local(foot), lateralM: lateral, halfWidthM: corner.halfWidth,
    patriciaStartSC: [s, c], pastOldEndM: scale * (s - k.length),
    rampCentreXZ: centre, centreStation: middle, startMinusCentreM: scale * (s - middle),
    hatchStart: r.sFrom - r.hatchWidth, bayStart,
    surveyPinSC: local(level.at), pinToRampM: rampDistance(level.at), statedAccuracyM: level.atAccuracy,
    terrainPairSC: [local(high), local(low)], pairRiseM: siteY(...high) - siteY(...low),
    surveyRiseM: level.rise, groundSamplesM: samples,
  }, (_, v) => typeof v === 'number' ? +v.toFixed(3) : v, 2))
} finally {
  await server.close()
}
