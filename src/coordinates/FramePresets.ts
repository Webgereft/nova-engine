import * as THREE from "three";
import { ReferenceFrame } from "./ReferenceFrame";

/** Simple illustrative frames; orientations are identity unless supplied by caller. */
export const FramePresets = {
  barycentric(originAU = new THREE.Vector3()): ReferenceFrame {
    return new ReferenceFrame("Barycentric", originAU);
  },
  heliocentric(originAU = new THREE.Vector3()): ReferenceFrame {
    return new ReferenceFrame("Heliocentric", originAU);
  },
  geocentric(originAU = new THREE.Vector3()): ReferenceFrame {
    return new ReferenceFrame("Geocentric", originAU);
  },
  galacticLocal(originAU = new THREE.Vector3(), orientation = new THREE.Quaternion()): ReferenceFrame {
    return new ReferenceFrame("GalacticLocal", originAU, orientation);
  }
};
