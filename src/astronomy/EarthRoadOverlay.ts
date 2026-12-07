import * as THREE from "three";

interface OverpassNode { id: number; lat: number; lon: number; tags?: Record<string, string>; }
interface OverpassWay { nodes: number[]; tags?: Record<string, string>; }
interface OverpassResponse { elements: Array<OverpassNode | OverpassWay>; }

/**
 * On-demand road vectors from OpenStreetMap, projected onto the Earth sphere.
 * Requests a small area around the visible hemisphere only; never downloads a world-wide road dump.
 */
export class EarthRoadOverlay {
  readonly group = new THREE.Group();
  private requestId = 0;
  private activeLines?: THREE.LineSegments;
  private activeLocations?: THREE.Points;

  async loadVisibleArea(earth: THREE.Mesh, camera: THREE.Camera): Promise<string> {
    const requestId = ++this.requestId;
    this.clear();
    earth.updateWorldMatrix(true, false);
    camera.updateWorldMatrix(true, false);
    const localCamera = earth.worldToLocal(camera.getWorldPosition(new THREE.Vector3()));
    localCamera.normalize();
    const lat = Math.asin(THREE.MathUtils.clamp(localCamera.y, -1, 1)) * 180 / Math.PI;
    const lon = Math.atan2(-localCamera.x, localCamera.z) * 180 / Math.PI;
    const span = 0.45;
    const south = Math.max(-85, lat - span);
    const north = Math.min(85, lat + span);
    const west = lon - span;
    const east = lon + span;
    const query = `[out:json][timeout:25];(way["highway"](${south},${west},${north},${east});node["place"~"city|town|village|hamlet|suburb"](${south},${west},${north},${east});node["tourism"](${south},${west},${north},${east});node["amenity"~"hospital|university|museum|airport|theatre"](${south},${west},${north},${east}););(._;>;);out body;`;
    try {
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: "data=" + encodeURIComponent(query)
      });
      if (!response.ok) throw new Error(`OpenStreetMap service returned HTTP ${response.status}`);
      const data = await response.json() as OverpassResponse;
      if (requestId !== this.requestId) return "Road request superseded.";
      const nodes = new Map<number, OverpassNode>();
      const ways: OverpassWay[] = [];
      const locations: OverpassNode[] = [];
      for (const element of data.elements) {
        if ("lat" in element && "lon" in element) {
          nodes.set(element.id, element);
          if (element.tags && (element.tags.place || element.tags.tourism || element.tags.amenity)) locations.push(element);
        } else if ("nodes" in element && element.tags?.highway) ways.push(element);
      }
      const positions: number[] = [];
      const radius = Number(earth.userData.radius ?? 0.66) + 0.003;
      const point = (node: OverpassNode): THREE.Vector3 => {
        const phi = node.lat * Math.PI / 180;
        const theta = node.lon * Math.PI / 180;
        return new THREE.Vector3(-radius * Math.cos(phi) * Math.sin(theta), radius * Math.sin(phi), radius * Math.cos(phi) * Math.cos(theta));
      };
      for (const way of ways) {
        for (let i = 0; i + 1 < way.nodes.length; i++) {
          const a = nodes.get(way.nodes[i]);
          const b = nodes.get(way.nodes[i + 1]);
          if (!a || !b) continue;
          positions.push(...point(a).toArray(), ...point(b).toArray());
        }
      }
      if (!positions.length && !locations.length) return "No mapped roads or tagged locations in this visible area.";
      if (positions.length) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const material = new THREE.LineBasicMaterial({ color: 0xffd77a, transparent: true, opacity: 0.88, depthWrite: false });
      this.activeLines = new THREE.LineSegments(geometry, material);
      this.activeLines.name = "OpenStreetMapRoadVectors";
      earth.add(this.activeLines);
      }
      if (locations.length) {
        const locationPositions: number[] = [];
        const radius = Number(earth.userData.radius ?? 0.66) + 0.009;
        for (const location of locations) {
          const phi = location.lat * Math.PI / 180;
          const theta = location.lon * Math.PI / 180;
          locationPositions.push(
            -radius * Math.cos(phi) * Math.sin(theta),
            radius * Math.sin(phi),
            radius * Math.cos(phi) * Math.cos(theta)
          );
        }
        const locationGeometry = new THREE.BufferGeometry();
        locationGeometry.setAttribute("position", new THREE.Float32BufferAttribute(locationPositions, 3));
        this.activeLocations = new THREE.Points(locationGeometry, new THREE.PointsMaterial({
          color: 0x65eaff, size: 0.012, sizeAttenuation: true,
          transparent: true, opacity: 0.95, depthWrite: false
        }));
        this.activeLocations.name = "OpenStreetMapRealLocationMarkers";
        earth.add(this.activeLocations);
      }
      return `Loaded ${positions.length / 6} road segments and ${locations.length} real place markers · © OpenStreetMap contributors`;
    } catch (error) {
      if (requestId !== this.requestId) return "Road request superseded.";
      console.warn("NOVA ENGINE: OSM road overlay unavailable.", error);
      return "Road overlay unavailable right now. Check connection and try again.";
    }
  }

  clear(): void {
    this.requestId++;
    if (this.activeLines) {
      this.activeLines.parent?.remove(this.activeLines);
      this.activeLines.geometry.dispose();
      (this.activeLines.material as THREE.Material).dispose();
      this.activeLines = undefined;
    }
    if (this.activeLocations) {
      this.activeLocations.parent?.remove(this.activeLocations);
      this.activeLocations.geometry.dispose();
      (this.activeLocations.material as THREE.Material).dispose();
      this.activeLocations = undefined;
    }
  }

  dispose(): void { this.clear(); }
}
