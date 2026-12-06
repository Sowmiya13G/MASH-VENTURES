"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";

type FleetModelProps = {
  /** Path under /public, e.g. /models/optimus-prime.glb */
  url: string;
  /** World height the model is scaled to, so every unit stands the same size on stage. */
  targetHeight?: number;
  /** Y position the feet rest on. */
  floorY?: number;
};

/**
 * Any fleet unit's GLB, cloned (skinned meshes included), scaled to a common height and
 * stood on the floor. Keeps the model's own PBR materials. Disposes clones on unmount.
 */
export function FleetModel({ url, targetHeight = 3.6, floorY = -1.8 }: FleetModelProps) {
  const { scene } = useGLTF(url);

  const { object, scale, offset, materials } = useMemo(() => {
    const clone = cloneSkeleton(scene);
    const mats = new Set<THREE.Material>();

    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.frustumCulled = false;
      const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mesh.material = Array.isArray(mesh.material) ? list.map((m) => m.clone()) : list[0].clone();
      (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => {
        const std = m as THREE.MeshStandardMaterial;
        if ("envMapIntensity" in std) std.envMapIntensity = 2.2;
        mats.add(m);
      });
    });

    clone.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = targetHeight / Math.max(size.y, 0.001);

    return {
      object: clone,
      scale: s,
      offset: new THREE.Vector3(-center.x * s, floorY - box.min.y * s, -center.z * s),
      materials: [...mats],
    };
  }, [scene, targetHeight, floorY]);

  // Cloned materials are ours to free; shared geometry and textures stay with the cached GLTF.
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  return (
    <group position={offset}>
      <primitive object={object} scale={scale} />
    </group>
  );
}

export const MODEL_URLS: Record<string, string> = {
  "optimus-prime": "/models/optimus-prime.glb",
  megatron: "/models/megatron.glb",
  // Renamed when the model changed: /models/* is cached as immutable for a year.
  hulkbuster: "/models/hulkbuster-rigged.glb",
};
