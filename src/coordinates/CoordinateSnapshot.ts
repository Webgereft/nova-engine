import * as THREE from "three";
import { CoordinateNode } from "./CoordinateNode";

export interface CoordinateSnapshot {
  name: string;
  localAU: [number, number, number];
  parentName: string | null;
}

export function snapshotNode(node: CoordinateNode): CoordinateSnapshot {
  return {
    name: node.name,
    localAU: [node.localAU.x, node.localAU.y, node.localAU.z],
    parentName: node.parent?.name ?? null
  };
}

export function applySnapshot(node: CoordinateNode, snapshot: CoordinateSnapshot): void {
  if (node.name !== snapshot.name) throw new Error("Snapshot name does not match target node.");
  const position = new THREE.Vector3(...snapshot.localAU);
  if (![position.x, position.y, position.z].every(Number.isFinite)) throw new Error("Snapshot coordinates must be finite.");
  node.setLocalPosition(position);
}

/** Snapshot a node tree in parent-before-child order. */
export function snapshotTree(root: CoordinateNode): CoordinateSnapshot[] {
  const result: CoordinateSnapshot[] = [];
  const visit = (node: CoordinateNode) => {
    result.push(snapshotNode(node));
    for (const child of node.children) visit(child);
  };
  visit(root);
  return result;
}
