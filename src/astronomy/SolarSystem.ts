import * as THREE from "three";

export interface BodyDefinition {
  name: string; type: string; radius: number; orbitRadius: number;
  orbitPeriod: number; rotationPeriod: number; color: number; description: string;
}

const DEFINITIONS: BodyDefinition[] = [
  { name: "Mercury", type: "Terrestrial planet", radius: .38, orbitRadius: 8, orbitPeriod: .24, rotationPeriod: 58.6, color: 0x9b938b, description: "The smallest planet, with a heavily cratered rocky surface." },
  { name: "Venus", type: "Terrestrial planet", radius: .62, orbitRadius: 11, orbitPeriod: .62, rotationPeriod: -243, color: 0xd7ae76, description: "A dense atmosphere and an intense greenhouse effect define Venus." },
  { name: "Earth", type: "Terrestrial planet", radius: .66, orbitRadius: 15, orbitPeriod: 1, rotationPeriod: 1, color: 0x438de0, description: "Our home world, with liquid water on its surface." },
  { name: "Mars", type: "Terrestrial planet", radius: .5, orbitRadius: 19, orbitPeriod: 1.88, rotationPeriod: 1.03, color: 0xc96d4b, description: "A cold desert world with the largest volcano in the Solar System." },
  { name: "Jupiter", type: "Gas giant", radius: 1.8, orbitRadius: 27, orbitPeriod: 11.86, rotationPeriod: .41, color: 0xc9a47e, description: "The largest planet, known for its powerful storms." },
  { name: "Saturn", type: "Gas giant", radius: 1.5, orbitRadius: 35, orbitPeriod: 29.4, rotationPeriod: .45, color: 0xd8c18d, description: "A gas giant surrounded by a broad system of icy rings." },
  { name: "Uranus", type: "Ice giant", radius: 1.05, orbitRadius: 43, orbitPeriod: 84, rotationPeriod: -.72, color: 0x8acfd2, description: "An ice giant that rotates with an extreme axial tilt." },
  { name: "Neptune", type: "Ice giant", radius: 1.02, orbitRadius: 51, orbitPeriod: 164.8, rotationPeriod: .67, color: 0x416ed1, description: "A distant, cold world with very fast winds." }
];

export interface CelestialBody { definition: BodyDefinition; mesh: THREE.Mesh; pivot: THREE.Group; }

export class SolarSystem {
  readonly group = new THREE.Group();
  readonly bodies: CelestialBody[] = [];
  readonly sun: THREE.Mesh;
  private simulationDays = 0;

  constructor() {
    this.sun = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0xffc45c })
    );
    this.sun.name = "Sun";
    this.group.add(this.sun);
    this.group.add(new THREE.PointLight(0xffe1ad, 1800, 250, 1.35));
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(3.35, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xff9f43, transparent: true, opacity: .12, side: THREE.BackSide })
    );
    this.sun.add(glow);
    DEFINITIONS.forEach((definition) => this.addPlanet(definition));
  }

  private addPlanet(definition: BodyDefinition): void {
    const pivot = new THREE.Group();
    this.group.add(pivot);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(definition.radius, 32, 24),
      new THREE.MeshStandardMaterial({ color: definition.color, roughness: .78, metalness: .02 })
    );
    mesh.position.x = definition.orbitRadius;
    mesh.name = definition.name;
    pivot.add(mesh);

    if (definition.name === "Saturn") {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.9, 2.8, 64),
        new THREE.MeshStandardMaterial({ color: 0xc9b58e, side: THREE.DoubleSide, transparent: true, opacity: .78 })
      );
      ring.rotation.x = Math.PI / 2.35;
      mesh.add(ring);
    }

    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const a = i / 160 * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(a) * definition.orbitRadius, 0, Math.sin(a) * definition.orbitRadius));
    }
    this.group.add(new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: 0x34425f, transparent: true, opacity: .72 })
    ));
    this.bodies.push({ definition, mesh, pivot });
  }

  update(deltaSeconds: number, timeScale: number): void {
    this.simulationDays += deltaSeconds * timeScale * 18;
    this.sun.rotation.y += deltaSeconds * .12;
    for (const body of this.bodies) {
      const d = body.definition;
      body.pivot.rotation.y = -(this.simulationDays / (d.orbitPeriod * 365.25)) * Math.PI * 2;
      body.mesh.rotation.y += deltaSeconds * timeScale * (.65 / Math.max(.15, Math.abs(d.rotationPeriod)));
    }
  }

  reset(): void {
    this.simulationDays = 0;
    for (const body of this.bodies) { body.pivot.rotation.y = 0; body.mesh.rotation.y = 0; }
  }

  dispose(): void {
    this.group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => m.dispose());
    });
  }
}