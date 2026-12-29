// Layout of the middle pool front patios. The north row's paving, lawn, path, wall and hedge come from the 3D model (northGarden.ts). Estimated from photos and the aerial; see `about` and each `trust`.
export default {
 "about": "Front patios and gardens round the middle pool and the stone path north of it. They lie between the house fronts and the hedges beside the stone path. Each side has a `front`: a line along the house fronts. Positions are [u, v] metres: u along that line, v out from the houses towards the pool (on the right of that line, seen from above with north up). Drawn in Afterlight only, by patios.ts. Positions are estimated, not measured, so this is not in data/ and the 3D model does not use it. Measure and review it before moving it there.",
 "checkedAt": "2026-12-25",
 "sides": [
  {
   "id": "middle-pool-north-front-patios",
   "name": "Middle pool · front patios of the north row",
   "confidence": "estimated",
   "front": [[-138.19, 80.85], [-127.16, 74.08]],
   "evidence": ["IMG_2193.jpg", "IMG_2194.jpg", "IMG_2341.jpg", "IMG_2505.jpg", "IMG_2679.jpg"],
   "trust": "Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",
   "level": 0.02,
   "patios": [],
   "lawns": [],
   "walls": [],
   "hedges": [{"from": [0.5, 0.5], "to": [0.5, 2.6], "height": 1.3, "depth": 0.6}, {"from": [6.1, 0.5], "to": [6.1, 3.0], "height": 1.5, "depth": 0.75}],
   "trees": [{"at": [6.6, 4.9], "height": 6.2, "crown": 3.4, "lean": [0.05, -0.15]}, {"at": [8.6, 5.7], "height": 6.6, "crown": 3.6, "lean": [-0.1, 0.5]}],
   "furniture": [
    {"kind": "table", "at": [3.3, 1.55], "turn": 0.1, "chairs": 4, "wood": true},
    {"kind": "parasol", "at": [3.3, 1.55], "color": "white"},
    {"kind": "parasol", "at": [5.2, 0.7], "color": "white", "closed": true},
    {"kind": "table", "at": [8.9, 1.6], "turn": -0.15, "chairs": 4, "wood": true},
    {"kind": "parasol", "at": [8.9, 1.6], "color": "dark"},
    {"kind": "recliner", "at": [10.9, 4.3], "turn": 1.2}
   ]
  },
  {
   "id": "middle-pool-west-front-patios",
   "name": "Middle pool · front patios of the west row",
   "confidence": "estimated",
   "front": [[-139.37, 101.67], [-146.12, 90.6]],
   "evidence": ["IMG_2245.jpg", "IMG_2246.jpg", "IMG_2247.jpg", "IMG_2505.jpg", "IMG_2679.jpg", "IMG_2680.jpg"],
   "trust": "Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",
   "level": 0.515,
   "patios": [{"paving": "stone", "ring": [[1.0, -0.8], [12.95, -0.8], [12.95, 0.0], [17.4, 0.0], [17.4, 2.3], [11.8, 2.3], [11.8, 3.4], [9.8, 3.4], [9.5, 5.4], [1.1, 4.4], [1.0, 3.0]]}],
   "lawns": [],
   "walls": [],
   "hedges": [{"from": [7.6, 0.5], "to": [7.6, 3.0], "height": 1.2, "depth": 0.6}, {"from": [12.2, 2.75], "to": [17.2, 2.75], "height": 0.75, "depth": 0.7}],
   "trees": [],
   "furniture": [
    {"kind": "table", "at": [5.4, 2.4], "turn": 0.2, "chairs": 4, "wood": true},
    {"kind": "parasol", "at": [5.4, 2.4], "color": "cream"},
    {"kind": "parasol", "at": [8.7, 1.2], "color": "white", "closed": true},
    {"kind": "recliner", "at": [2.0, 3.2], "turn": 1.35},
    {"kind": "recliner", "at": [3.5, 3.5], "turn": 1.75}
   ]
  },
  {
   "id": "middle-pool-east-front-patio",
   "name": "Middle pool · front patio beside the east gate",
   "confidence": "estimated",
   "front": [[-113.25, 84.44], [-108.69, 92.14]],
   "evidence": ["IMG_2193.jpg", "IMG_2194.jpg", "IMG_2195.jpg", "/map/ground.jpg"],
   "trust": "Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, a white meter box with a tiled top on the pool side of the hedge (IMG_2195), and a slatted bin at the hedge's gate end (IMG_2678). An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Two hedges with the stone path between them lead to the gate (IMG_2678, aerial). A clipped hedge stands tight to the kerb on each side of the gate's tiles, and the pool-side hedge turns along the stone as far as the bin (IMG_2678, by eye, about 0.5 m). Estimated: their exact places (about 0.5 m, from the aerial moved onto the pool deck). The pollarded tree stands on the pool side of the path, where its trunk hides the stone in the December 2020 upstairs view (about 1.5 m). Inferred: the paving edges and the table under the canopy.",
   "level": 0.02,
   "patios": [{"paving": "terracotta", "ring": [[0.3, -0.4], [8.6, -0.4], [8.6, 2.9], [0.3, 2.9]]}],
   "lawns": [[[0.3, 2.9], [8.6, 2.9], [8.6, 4.2], [6.5, 6.2], [5.7, 7.0], [0.4, 4.5]]],
   "walls": [],
   "hedges": [{"from": [-0.61, 4.0], "to": [1.72, 5.26], "height": 1.32, "depth": 0.6}, {"from": [1.72, 5.26], "to": [4.24, 5.71], "height": 1.32, "depth": 0.6}, {"from": [-1.73, 5.6], "to": [3.35, 8.2], "height": 1.12, "depth": 0.6}],
   "gateHedges": [{"from": [-1.68, 5.51], "to": [-2.64, 6.11], "height": 1.12, "depth": 0.6}, {"from": [-0.99, 3.93], "to": [-0.98, 0.75], "height": 1.32, "depth": 0.6}, {"from": [-3.15, 3.92], "to": [-3.14, 0.74], "height": 1.08, "depth": 0.6}],
   "trees": [{"at": [0.6, 2.35], "height": 6.4, "crown": 3.3, "lean": [-0.55, 0.1]}, {"at": [6.22, 9.73], "height": 4.6, "crown": 2.6, "lean": [0, 0], "pollard": true}],
   "furniture": [
    {"kind": "table", "at": [7.2, 1.5], "turn": 0.1, "chairs": 4, "wood": true},
    {"kind": "parasol", "at": [7.2, 1.5], "color": "orange"},
    {"kind": "meter-box", "at": [-1.2, 6.55], "turn": 0.5},
    {"kind": "bin", "at": [-2.89, 6.37]}
   ]
  },
  {
   "id": "middle-pool-south-front-gardens",
   "name": "Middle pool · front patios of the south row",
   "confidence": "photographed",
   "front": [[-124.08, 106.29], [-105.42, 95.2]],
   "evidence": ["reference/photos/02-pool-from-upper-floor-2020-12.png", "IMG_2193.jpg", "IMG_2194.jpg"],
   "trust": "Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. The path line from the south gate to its bend is measured on that view and on the aerial moved onto the pool deck, which agree to about 0.35 m; from the bend to the east gate it follows the aerial alone, between the two hedges. The stone from the south-west ramp to the south gate follows the lawn edge in the upstairs view; its middle is hidden there by the strelitzia. The strip from the pool deck by the shower to the bend is in IMG_2193, IMG_2194 and IMG_2711, placed on the aerial. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020. The stone, kerb, hedge and drain grille on the pool side of the south gate are in IMG_2192 and IMG_2334, where the tiles start only at the gate. Estimated (1 to 2 m): the gate line, drawn here at the house fronts.",
   "level": 0.02,
   "mirror": true,
   "patios": [
    {"paving": "stone", "ring": [[1.5, -0.2], [3.8, -0.2], [3.75, 2.5], [2.5, 2.75], [1.5, 2.3]]},
    {"paving": "terracotta", "ring": [[4.8, -0.2], [8.6, -0.2], [8.5, 2.4], [4.8, 2.4]]},
    {"paving": "stone", "ring": [[9.6, -0.2], [13.4, -0.2], [13.1, 2.4], [12.6, 2.9], [10.0, 2.75]]},
    {"paving": "terracotta", "ring": [[14.5, -0.2], [21.4, -0.2], [21.4, 3.2], [14.6, 3.2]]}
   ],
   "lawns": [[[-0.4, -0.2], [21.4, -0.2], [21.4, 4.4], [15.2, 4.8], [11.0, 4.55], [6.0, 4.5], [-0.4, 4.4]], [[-1.4, 5.4], [3.4, 5.4], [7.5, 5.2], [7.5, 6.4], [3.6, 7.4], [-1.4, 7.6]], [[9.5, 4.3], [21.4, 4.3], [17.6, 6.2], [14.8, 10.0], [12.4, 8.6], [10.5, 5.6]]],
   "path": [[-127.5, 102.05], [-125.4, 100.55], [-124.0, 99.68], [-122.6, 98.92], [-121.2, 98.15], [-119.8, 97.35], [-118.4, 96.5], [-117.3, 95.55], [-116.65, 94.4], [-116.6, 93.2], [-117.05, 91.9], [-117.55, 90.5], [-117.8, 88.8], [-117.95, 87.0], [-118.1, 85.0]],
   "pathWidth": 1.05,
   "links": [
    {"line": [[-133.9, 100.0], [-132.6, 100.95], [-131.0, 101.75], [-129.4, 102.1], [-128.0, 102.3], [-127.0, 103.6]], "width": 1.5},
    {"line": [[-126.75, 104.1], [-127.85, 102.4]], "width": 1.46},
    {"line": [[-122.6, 92.35], [-120.3, 92.3], [-118.4, 92.35], [-116.95, 92.9]], "width": 0.95}
   ],
   "walls": [],
   "hedges": [{"from": [0.35, 3.3], "to": [2.0, 3.55], "height": 1.2, "depth": 1.4}],
   "gateHedges": [{"from": [0.02, 3.3], "to": [0.02, 0.4], "height": 1.15, "depth": 0.6}],
   "gateStone": [[-0.3, 3.8], [-0.3, 0.1], [-2.45, 0.1], [-2.45, 2.85], [-2.8, 3], [-2.8, 3.25], [-1.7, 3.3], [-1.2, 3.8]],
   "kerbs": [{"line": [[-0.34, 3.3], [-0.34, 0.1]], "width": 0.12, "height": 0.07}],
   "shrubs": [
    {"at": [4.3, 0.75], "radius": 0.52, "height": 1.75},
    {"at": [9.1, 1.2], "radius": 0.5, "height": 1.6},
    {"at": [11.3, 0.4], "radius": 0.36, "height": 1.35},
    {"at": [0.7, 0.55], "radius": 0.42, "height": 1.7}
   ],
   "trees": [{"at": [9.08, 2.25], "height": 3.0, "crown": 1.5, "lean": [0, 0], "pollard": true}],
   "furniture": [
    {"kind": "mat", "at": [2.7, 0.75], "turn": 0.12},
    {"kind": "covered", "at": [6.75, 1.4], "size": [1.15, 0.8, 0.95], "color": "green"},
    {"kind": "covered", "at": [10.35, 1.35], "size": [1.25, 0.95, 0.76], "color": "grey"},
    {"kind": "light", "at": [3.0, 3.35]},
    {"kind": "light", "at": [9.9, 3.8]},
    {"kind": "drain", "at": [-0.9, 1.6]}
   ]
  }
 ]
};
