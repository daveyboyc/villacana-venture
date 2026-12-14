import type { HeroCam } from "../../area";

export const coastBounds = { x0: -130, x1: 34, z0: 90, z1: 245 };
export const coastViews: HeroCam[] = [
  { id: "P2", label: "Dalí · inside", photo: "IMG_2297", x: -120.7, z: 230, yaw: 229, pitch: -6, fov: 62, note: "Closed pedestrian gate and mesh return" },
  { id: "P2A", label: "Dalí · apron", photo: "IMG_2297", x: -125.6, z: 234.7, yaw: 42, pitch: -10, fov: 65, note: "Reverse of the parking view, outside the gate" },
  { id: "P2B", label: "Paseo · east", photo: "IMG_2350", x: -110.38, z: 231.98, yaw: 48, pitch: -7, fov: 60, note: "Sandstone wall and timber edge toward Guillermo" },
  { id: "P2C", label: "Paseo · west", photo: "IMG_2352", x: -85.83 + 1, z: 213.65, yaw: 231, pitch: -8, fov: 62, note: "Return to the Dalí apron" },
  { id: "P2D", label: "Guillermo · paseo", photo: "IMG_2766", x: -3.4, z: 135, yaw: 314, pitch: -8, fov: 68, note: "Private gate and flush crossing" },
  { id: "P2E", label: "Guillermo · lawn", photo: "IMG_2602", x: -7.3, z: 131.3, yaw: 133, pitch: -8, fov: 62, note: "Reverse view from inside the closed gate" },
  { id: "P2F", label: "Picasso · mouth", photo: "IMG_2613", x: 28.1, z: 96.9, yaw: 314, pitch: -21, fov: 62, note: "Grate at the lane handoff" },
];
