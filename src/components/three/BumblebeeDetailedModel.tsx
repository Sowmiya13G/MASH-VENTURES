"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";

function damp(current: number, target: number, lambda: number, delta: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * delta));
}

export interface BumblebeeDetailedModelProps {
  /** Target world height in Three.js units so different containers align consistently */
  targetHeight?: number;
  /** Offset along Y so feet rest right at y = floorY */
  floorY?: number;
  overclock?: boolean;
  /** Optional interactive pointer head tracking */
  trackPointer?: boolean;
  /** Optional scroll-linked activation progress (0 = combat ready/standby crouch, 1 = full erect power-up) */
  deployRef?: RefObject<number>;
}

export function BumblebeeDetailedModel({
  targetHeight = 3.15,
  floorY = -1.6,
  overclock = false,
  trackPointer = true,
  deployRef,
}: BumblebeeDetailedModelProps) {
  const { scene } = useGLTF("/models/bumblebee.glb");
  const rootRef = useRef<THREE.Group>(null);
  const chestLightRef = useRef<THREE.PointLight>(null);

  const { clonedScene, normScale, centerOffset, clonedMaterials } = useMemo(() => {
    const clone = cloneSkeleton(scene);
    const mats: THREE.Material[] = [];

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh || (obj as THREE.SkinnedMesh).isSkinnedMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.frustumCulled = false;
        if (mesh.material) {
          const orig = mesh.material as THREE.MeshStandardMaterial;
          const pbr = new THREE.MeshPhysicalMaterial({
            map: orig.map ?? null,
            color: orig.color ? orig.color.clone() : new THREE.Color("#ffffff"),
            metalness: 0.62,
            roughness: 0.28,
            clearcoat: 0.72,
            clearcoatRoughness: 0.14,
            envMapIntensity: 1.75,
            side: THREE.DoubleSide,
          });
          mesh.material = pbr;
          mats.push(pbr);
        }
      }
    });

    // Normalize bounding box cleanly across all Mixamo/FBX scales
    clone.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const scale = targetHeight / Math.max(size.y, 0.001);
    const center = box.getCenter(new THREE.Vector3());

    return {
      clonedScene: clone,
      normScale: scale,
      centerOffset: {
        x: -center.x * scale,
        y: -box.min.y * scale,
        z: -center.z * scale,
      },
      clonedMaterials: mats,
    };
  }, [scene, targetHeight]);

  // Cache key Mixamo bones cleanly once per normalized scene
  const bonesRef = useRef<{
    hips?: THREE.Bone;
    spine?: THREE.Bone;
    head?: THREE.Bone;
    leftArm?: THREE.Bone;
    rightArm?: THREE.Bone;
  }>({});
  const restRotRef = useRef<Map<string, THREE.Euler>>(new Map());
  const deployCurrentRef = useRef(1);

  useEffect(() => {
    const bones: typeof bonesRef.current = {};
    const rest = new Map<string, THREE.Euler>();

    clonedScene.traverse((obj) => {
      if ((obj as THREE.Bone).isBone) {
        const b = obj as THREE.Bone;
        rest.set(b.name, b.rotation.clone());
        if (b.name.includes("Hips")) bones.hips = b;
        else if (b.name.includes("Spine2") || b.name.includes("Spine1")) bones.spine = b;
        else if (b.name.includes("Head_06") || b.name.endsWith("Head")) bones.head = b;
        else if (b.name.includes("LeftArm")) bones.leftArm = b;
        else if (b.name.includes("RightArm")) bones.rightArm = b;
      }
    });

    bonesRef.current = bones;
    restRotRef.current = rest;

    return () => {
      clonedMaterials.forEach((m) => m.dispose());
    };
  }, [clonedScene, clonedMaterials]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const { spine, head, leftArm, rightArm } = bonesRef.current;
    const rest = restRotRef.current;

    const targetDeploy = deployRef ? 1 - THREE.MathUtils.clamp(deployRef.current ?? 0, 0, 1) : 1;
    deployCurrentRef.current = damp(deployCurrentRef.current, targetDeploy, 6.5, delta);
    const d = deployCurrentRef.current;
    const standbyBend = 1 - d;

    if (head && trackPointer) {
      const base = rest.get(head.name);
      if (base) {
        const targetYaw = base.y + state.pointer.x * 0.34;
        const targetPitch = base.x + standbyBend * 0.25 - state.pointer.y * 0.2;
        head.rotation.y = damp(head.rotation.y, targetYaw, 6.0, delta);
        head.rotation.x = damp(head.rotation.x, targetPitch, 6.0, delta);
      }
    }

    if (spine) {
      const base = rest.get(spine.name);
      if (base) {
        spine.rotation.x = base.x + standbyBend * 0.18 + Math.sin(t * 1.6) * 0.02;
      }
    }

    if (leftArm && rightArm) {
      const baseL = rest.get(leftArm.name);
      const baseR = rest.get(rightArm.name);
      const sway = Math.sin(t * 1.4) * 0.025;
      if (baseL) leftArm.rotation.z = baseL.z + standbyBend * 0.22 + sway;
      if (baseR) rightArm.rotation.z = baseR.z - standbyBend * 0.22 - sway;
    }

    if (chestLightRef.current) {
      const basePower = overclock ? 5.2 : 1.6 + d * 1.4;
      const targetIntensity = basePower + Math.sin(t * 3.0) * 0.45;
      chestLightRef.current.intensity = damp(chestLightRef.current.intensity, targetIntensity, 8.0, delta);
    }
  });

  return (
    <group ref={rootRef} position={[centerOffset.x, floorY + centerOffset.y, centerOffset.z]}>
      <primitive object={clonedScene} scale={normScale} />
      {/* Subtle optics / chest core accent light that flares when deployed or boosted */}
      <pointLight
        ref={chestLightRef}
        position={[0, targetHeight * 0.68, 0.65]}
        color={overclock ? "#00e5ff" : "#f59e0b"}
        distance={3.4}
        intensity={overclock ? 5.0 : 2.0}
      />
    </group>
  );
}

useGLTF.preload("/models/bumblebee.glb");
