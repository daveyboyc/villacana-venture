// Layout of the middle pool front patios. Estimated from photos and the aerial; see `about` and each `trust`.
export default {
 "about": "Front patios and gardens round the middle pool and the stone path north of it. They lie between the house fronts and the hedges beside the stone path. Each side has a `front`: a line along the house fronts. Positions are [u, v] metres: u along that line, v out from the houses towards the pool (on the right of that line, seen from above with north up). Drawn in Afterlight only, by patios.ts. Positions are estimated, not measured, so this is not in data/ and the 3D model does not use it. Measure and review it before moving it there.",
 "checkedAt": "2026-12-25",
 "path": {
  "id": "middle-pool-north-stone-path",
  "name": "Middle pool · stone path along the north hedge",
  "confidence": "estimated",
  "points": [[-138.0, 85.3], [-134.6, 84.9], [-132.0, 84.4], [-129.0, 83.85], [-126.4, 83.5], [-123.5, 83.75], [-120.6, 84.3], [-118.3, 84.85]],
  "width": 1.6,
  "evidence": ["IMG_2341.jpg", "IMG_2505.jpg", "IMG_2679.jpg", "/map/ground.jpg"],
  "trust": "Photographed: irregular stone curving between the pool lawn and the hedge with its low white wall, joining the lanes at both gates. Line and width estimated from the aerial and the photos (about 0.5 m)."
 },
 "sides": [
  {
   "id": "middle-pool-north-front-patios",
   "name": "Middle pool · front patios of the north row",
   "confidence": "estimated",
   "front": [[-138.19, 80.85], [-127.16, 74.08]],
   "evidence": ["IMG_2193.jpg", "IMG_2194.jpg", "IMG_2341.jpg", "IMG_2505.jpg", "IMG_2679.jpg"],
   "trust": "Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",
   "level": 0.02,
   "patios": [{"paving": "terracotta", "ring": [[0.9, -0.2], [12.3, -0.2], [12.3, 3.0], [0.9, 3.0]]}],
   "lawns": [[[0.9, 3.0], [12.3, 3.0], [12.6, 0.4], [17.2, 5.8], [17.6, 11.6], [11.0, 7.3], [1.6, 3.25]]],
   "walls": [{"points": [[1.4, 4.33], [4.0, 5.5], [7.0, 6.85], [10.5, 8.42]], "height": 0.5, "thickness": 0.18}],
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
   "patios": [{"paving": "stone", "ring": [[1.0, -0.8], [11.8, -0.8], [11.8, 3.4], [9.8, 3.4], [9.5, 5.4], [1.1, 4.4], [1.0, 3.0]]}],
   "lawns": [],
   "walls": [],
   "hedges": [{"from": [7.6, 0.5], "to": [7.6, 3.0], "height": 1.2, "depth": 0.6}],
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
   "confidence": "inferred",
   "front": [[-113.25, 84.44], [-108.69, 92.14]],
   "evidence": ["/map/ground.jpg"],
   "trust": "Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",
   "level": 0.02,
   "patios": [{"paving": "terracotta", "ring": [[0.6, -0.2], [8.3, -0.2], [8.3, 2.8], [0.6, 2.8]]}],
   "lawns": [[[0.6, 2.8], [6.5, 2.8], [6.5, 6.4], [5.7, 7.0], [0.4, 4.5]]],
   "walls": [], "hedges": [], "trees": [], "furniture": []
  },
  {
   "id": "middle-pool-south-front-gardens",
   "name": "Middle pool · front gardens of the south row",
   "confidence": "inferred",
   "front": [[-116.64, 101.87], [-124.08, 106.29]],
   "evidence": ["/map/ground.jpg"],
   "trust": "Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",
   "level": 0.02,
   "patios": [{"paving": "terracotta", "ring": [[0.4, -0.2], [7.8, -0.2], [7.8, 1.7], [0.4, 1.7]]}],
   "lawns": [[[-1.6, 1.8], [7.8, 1.8], [7.4, 6.0], [-1.7, 6.5]]],
   "walls": [], "hedges": [], "trees": [], "furniture": []
  }
 ]
};
