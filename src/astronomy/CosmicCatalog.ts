import * as THREE from "three";

/** Selected named stars and nearby galaxies; positions are a visualization, not an ephemeris. */
export interface CosmicObject {
  name: string;
  type: string;
  description: string;
  distanceLy: number;
  raDeg: number;
  decDeg: number;
  color: number;
  size: number;
}

export const COSMIC_CATALOG: CosmicObject[] = [
  { name: "Sirius", type: "Star · A1V", description: "The brightest star in Earth's night sky, a nearby binary system.", distanceLy: 8.6, raDeg: 101.3, decDeg: -16.7, color: 0xc9e1ff, size: 1.8 },
  { name: "Proxima Centauri", type: "Star · M5.5V", description: "The nearest known star to the Sun, a red dwarf in the Alpha Centauri system.", distanceLy: 4.25, raDeg: 217.4, decDeg: -62.7, color: 0xff9b63, size: 1.2 },
  { name: "Alpha Centauri", type: "Star system", description: "A nearby triple-star system containing Alpha Centauri A and B and Proxima Centauri.", distanceLy: 4.37, raDeg: 219.9, decDeg: -60.8, color: 0xffe0b0, size: 1.6 },
  { name: "Barnard's Star", type: "Star · M4V", description: "A nearby red dwarf known for its large apparent proper motion.", distanceLy: 5.96, raDeg: 269.5, decDeg: 4.7, color: 0xff9868, size: 1.0 },
  { name: "Vega", type: "Star · A0V", description: "A bright nearby star in Lyra, used as a photometric reference.", distanceLy: 25, raDeg: 279.2, decDeg: 38.8, color: 0xc8ddff, size: 1.5 },
  { name: "Altair", type: "Star · A7V", description: "A rapidly rotating bright star in the constellation Aquila.", distanceLy: 16.7, raDeg: 297.7, decDeg: 8.9, color: 0xd5e5ff, size: 1.3 },
  { name: "Arcturus", type: "Star · K1.5III", description: "A bright orange giant star in Boötes.", distanceLy: 36.7, raDeg: 213.9, decDeg: 19.2, color: 0xffb36e, size: 1.5 },
  { name: "Betelgeuse", type: "Star · Red supergiant", description: "A luminous red supergiant in Orion nearing the late stages of stellar evolution.", distanceLy: 550, raDeg: 88.8, decDeg: 7.4, color: 0xff7654, size: 2.0 },
  { name: "Rigel", type: "Star · Blue supergiant", description: "A brilliant blue-white supergiant in Orion.", distanceLy: 860, raDeg: 78.6, decDeg: -8.2, color: 0x9fc8ff, size: 1.8 },
  { name: "Polaris", type: "Star system · Cepheid", description: "The current northern pole star and a classical Cepheid variable.", distanceLy: 446, raDeg: 37.9, decDeg: 89.3, color: 0xffe4bd, size: 1.5 },
  { name: "Andromeda Galaxy", type: "Galaxy · M31", description: "The nearest major spiral galaxy to the Milky Way, about 2.5 million light-years away.", distanceLy: 2500000, raDeg: 10.7, decDeg: 41.3, color: 0xc8b7ff, size: 4.5 },
  { name: "Triangulum Galaxy", type: "Galaxy · M33", description: "A spiral galaxy and member of the Local Group, roughly 2.7 million light-years away.", distanceLy: 2700000, raDeg: 23.5, decDeg: 30.7, color: 0xa5c9ff, size: 3.2 },
  { name: "Large Magellanic Cloud", type: "Dwarf galaxy", description: "A satellite galaxy of the Milky Way, around 160,000 light-years away.", distanceLy: 160000, raDeg: 80.9, decDeg: -69.8, color: 0xffc7a0, size: 3.0 },
  { name: "Small Magellanic Cloud", type: "Dwarf galaxy", description: "A nearby dwarf galaxy in the Local Group, around 200,000 light-years away.", distanceLy: 200000, raDeg: 13.2, decDeg: -72.8, color: 0xb9caff, size: 2.5 },
  { name: "Pleiades", type: "Open star cluster · M45", description: "A young open cluster of hot blue stars in Taurus.", distanceLy: 444, raDeg: 56.8, decDeg: 24.1, color: 0x9bc5ff, size: 2.3 },
  { name: "Orion Nebula", type: "Star-forming nebula · M42", description: "A nearby stellar nursery visible in the sword of Orion.", distanceLy: 1344, raDeg: 83.8, decDeg: -5.4, color: 0xffa7a0, size: 2.6 }
];

export class CosmicCatalogLayer {
  readonly group = new THREE.Group();
  readonly objects: THREE.Mesh[] = [];

  constructor() {
    this.group.name = "NOVA_COSMIC_CATALOG";
    for (const item of COSMIC_CATALOG) {
      // Log-distance compression allows deep-space objects to fit into the navigable camera range.
      const distance = 320 + Math.log10(Math.max(1, item.distanceLy)) * 105;
      const ra = THREE.MathUtils.degToRad(item.raDeg);
      const dec = THREE.MathUtils.degToRad(item.decDeg);
      const position = new THREE.Vector3(
        distance * Math.cos(dec) * Math.cos(ra),
        distance * Math.sin(dec),
        distance * Math.cos(dec) * Math.sin(ra)
      );
      const geometry = new THREE.SphereGeometry(item.size * .22, 12, 8);
      const material = new THREE.MeshBasicMaterial({ color: item.color });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = item.name;
      mesh.position.copy(position);
      mesh.userData.catalog = item;
      this.group.add(mesh);
      this.objects.push(mesh);
    }
  }

  dispose(): void {
    for (const object of this.objects) {
      object.geometry.dispose();
      (object.material as THREE.Material).dispose();
    }
  }
}
