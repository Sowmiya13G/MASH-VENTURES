"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SupercarTransformerProps {
  progressRef: React.RefObject<number>;
  overclock?: boolean;
}

function damp(current: number, target: number, lambda: number, delta: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * delta));
}

function WheelUnit({
  wheelRef,
  position,
  tireSize,
  tireMat,
  titaniumMat,
  caliperMat,
}: {
  wheelRef: React.RefObject<THREE.Group | null>;
  position: [number, number, number];
  tireSize: number;
  tireMat: THREE.Material;
  titaniumMat: THREE.Material;
  caliperMat: THREE.Material;
}) {
  const spokes = [0, 1, 2, 3, 4];
  return (
    <group ref={wheelRef} position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat}>
        <cylinderGeometry args={[tireSize, tireSize, 0.24, 28]} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
        <cylinderGeometry args={[tireSize * 0.7, tireSize * 0.7, 0.2, 24]} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={caliperMat}>
        <cylinderGeometry args={[tireSize * 0.34, tireSize * 0.34, 0.25, 16]} />
      </mesh>
      {spokes.map((idx) => (
        <mesh key={idx} rotation={[idx * ((Math.PI * 2) / 5), 0, 0]} material={titaniumMat}>
          <boxGeometry args={[0.25, 0.045, tireSize * 1.28]} />
        </mesh>
      ))}
    </group>
  );
}

export function SupercarTransformerModel({ progressRef, overclock = false }: SupercarTransformerProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const headGroup = useRef<THREE.Group>(null);
  const chestGrilleGroup = useRef<THREE.Group>(null);
  const doorWingLeft = useRef<THREE.Group>(null);
  const doorWingRight = useRef<THREE.Group>(null);
  const armLeftGroup = useRef<THREE.Group>(null);
  const armRightGroup = useRef<THREE.Group>(null);
  const legLeftGroup = useRef<THREE.Group>(null);
  const legRightGroup = useRef<THREE.Group>(null);
  const wheelFL = useRef<THREE.Group>(null);
  const wheelFR = useRef<THREE.Group>(null);
  const wheelRL = useRef<THREE.Group>(null);
  const wheelRR = useRef<THREE.Group>(null);
  const cabinRoof = useRef<THREE.Group>(null);
  const spineGroup = useRef<THREE.Group>(null);

  const animProgress = useRef(0);

  const materials = useMemo(() => {
    const muscleYellowMat = new THREE.MeshPhysicalMaterial({
      color: "#f59e0b",
      metalness: 0.78,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.85,
    });
    const matteCarbonMat = new THREE.MeshStandardMaterial({
      color: "#15171c",
      metalness: 0.62,
      roughness: 0.4,
      envMapIntensity: 1.1,
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });
    const copperHydraulicMat = new THREE.MeshStandardMaterial({
      color: "#b86b3d",
      metalness: 0.88,
      roughness: 0.26,
      envMapIntensity: 1.4,
    });
    const electricBlueGlowMat = new THREE.MeshStandardMaterial({
      color: "#00e5ff",
      emissive: "#00e5ff",
      emissiveIntensity: 2.4,
      metalness: 0.2,
      roughness: 0.1,
      toneMapped: false,
    });
    electricBlueGlowMat.userData = { pulseOptic: true };
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#090d12",
      metalness: 0.25,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.0,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: "#0d0e12",
      roughness: 0.84,
      metalness: 0.08,
    });
    const caliperMat = new THREE.MeshStandardMaterial({
      color: "#c90010",
      metalness: 0.72,
      roughness: 0.28,
    });

    return {
      muscleYellowMat,
      matteCarbonMat,
      titaniumMat,
      copperHydraulicMat,
      electricBlueGlowMat,
      glassMat,
      tireMat,
      caliperMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const targetProgress = progressRef.current ?? 0;

    animProgress.current = damp(animProgress.current, targetProgress, 5.5, delta);
    const p = animProgress.current;
    const t = state.clock.getElapsedTime();

    if (rootGroup.current) {
      const targetY = THREE.MathUtils.lerp(-0.42, 0.24, p);
      const breathing = Math.sin(t * 1.8) * 0.04 * p;
      const carRumble = p < 0.2 ? Math.sin(t * 16.0) * 0.002 * (1 - p * 5) : 0;
      rootGroup.current.position.y = damp(rootGroup.current.position.y, targetY + breathing + carRumble, 6.0, delta);
    }

    if (chestGrilleGroup.current) {
      chestGrilleGroup.current.position.z = damp(chestGrilleGroup.current.position.z, THREE.MathUtils.lerp(1.35, 0.35, p), 5.5, delta);
      chestGrilleGroup.current.position.y = damp(chestGrilleGroup.current.position.y, THREE.MathUtils.lerp(0.15, 0.95, p), 5.5, delta);
      chestGrilleGroup.current.rotation.x = damp(chestGrilleGroup.current.rotation.x, THREE.MathUtils.lerp(0, -0.16, p), 5.5, delta);
    }

    if (doorWingLeft.current && doorWingRight.current) {
      const wingX = THREE.MathUtils.lerp(0.88, 0.68, p);
      const wingY = THREE.MathUtils.lerp(0.35, 1.25, p);
      const wingZ = THREE.MathUtils.lerp(-0.1, -0.45, p);
      const wingRotY = THREE.MathUtils.lerp(0, 0.42, p);
      const wingRotZ = THREE.MathUtils.lerp(0, 0.55, p);

      doorWingLeft.current.position.x = damp(doorWingLeft.current.position.x, -wingX, 5.0, delta);
      doorWingLeft.current.position.y = damp(doorWingLeft.current.position.y, wingY, 5.0, delta);
      doorWingLeft.current.position.z = damp(doorWingLeft.current.position.z, wingZ, 5.0, delta);
      doorWingLeft.current.rotation.y = damp(doorWingLeft.current.rotation.y, -wingRotY, 5.0, delta);
      doorWingLeft.current.rotation.z = damp(doorWingLeft.current.rotation.z, -wingRotZ, 5.0, delta);

      doorWingRight.current.position.x = damp(doorWingRight.current.position.x, wingX, 5.0, delta);
      doorWingRight.current.position.y = damp(doorWingRight.current.position.y, wingY, 5.0, delta);
      doorWingRight.current.position.z = damp(doorWingRight.current.position.z, wingZ, 5.0, delta);
      doorWingRight.current.rotation.y = damp(doorWingRight.current.rotation.y, wingRotY, 5.0, delta);
      doorWingRight.current.rotation.z = damp(doorWingRight.current.rotation.z, wingRotZ, 5.0, delta);
    }

    if (headGroup.current) {
      const headY = THREE.MathUtils.lerp(0.15, 1.62, p);
      const headScale = THREE.MathUtils.lerp(0.01, 1.0, Math.min(1.0, p * 1.35));
      headGroup.current.position.y = damp(headGroup.current.position.y, headY, 6.0, delta);
      headGroup.current.scale.setScalar(damp(headGroup.current.scale.x, headScale, 6.0, delta));

      if (p > 0.4) {
        const targetRotY = state.pointer.x * 0.44 * p;
        const targetRotX = -state.pointer.y * 0.24 * p;
        headGroup.current.rotation.y = damp(headGroup.current.rotation.y, targetRotY, 6.0, delta);
        headGroup.current.rotation.x = damp(headGroup.current.rotation.x, targetRotX, 6.0, delta);
      } else {
        headGroup.current.rotation.y = damp(headGroup.current.rotation.y, 0, 8.0, delta);
        headGroup.current.rotation.x = damp(headGroup.current.rotation.x, 0, 8.0, delta);
      }
    }

    if (armLeftGroup.current && armRightGroup.current) {
      const armX = THREE.MathUtils.lerp(0.92, 1.24, p);
      const armY = THREE.MathUtils.lerp(0.32, 0.88, p);
      const armZ = THREE.MathUtils.lerp(-0.1, 0.05, p);
      const armRoll = THREE.MathUtils.lerp(0, 0.2, p);

      armLeftGroup.current.position.x = damp(armLeftGroup.current.position.x, -armX, 5.0, delta);
      armLeftGroup.current.position.y = damp(armLeftGroup.current.position.y, armY, 5.0, delta);
      armLeftGroup.current.position.z = damp(armLeftGroup.current.position.z, armZ, 5.0, delta);
      armLeftGroup.current.rotation.z = damp(armLeftGroup.current.rotation.z, armRoll, 5.0, delta);

      armRightGroup.current.position.x = damp(armRightGroup.current.position.x, armX, 5.0, delta);
      armRightGroup.current.position.y = damp(armRightGroup.current.position.y, armY, 5.0, delta);
      armRightGroup.current.position.z = damp(armRightGroup.current.position.z, armZ, 5.0, delta);
      armRightGroup.current.rotation.z = damp(armRightGroup.current.rotation.z, -armRoll, 5.0, delta);
    }

    if (legLeftGroup.current && legRightGroup.current) {
      const legY = THREE.MathUtils.lerp(-0.12, -0.86, p);
      const legSpread = THREE.MathUtils.lerp(0.52, 0.62, p);
      const legZ = THREE.MathUtils.lerp(-0.35, 0.1, p);

      legLeftGroup.current.position.y = damp(legLeftGroup.current.position.y, legY, 5.5, delta);
      legLeftGroup.current.position.x = damp(legLeftGroup.current.position.x, -legSpread, 5.5, delta);
      legLeftGroup.current.position.z = damp(legLeftGroup.current.position.z, legZ, 5.5, delta);

      legRightGroup.current.position.y = damp(legRightGroup.current.position.y, legY, 5.5, delta);
      legRightGroup.current.position.x = damp(legRightGroup.current.position.x, legSpread, 5.5, delta);
      legRightGroup.current.position.z = damp(legRightGroup.current.position.z, legZ, 5.5, delta);
    }

    if (wheelFL.current && wheelFR.current) {
      const frontWheelZ = THREE.MathUtils.lerp(1.15, -0.38, p);
      const frontWheelY = THREE.MathUtils.lerp(0.05, 1.05, p);
      const frontWheelX = THREE.MathUtils.lerp(0.86, 0.38, p);
      const frontWheelRotY = THREE.MathUtils.lerp(0, Math.PI / 2, p);

      wheelFL.current.position.z = damp(wheelFL.current.position.z, frontWheelZ, 5.2, delta);
      wheelFL.current.position.y = damp(wheelFL.current.position.y, frontWheelY, 5.2, delta);
      wheelFL.current.position.x = damp(wheelFL.current.position.x, -frontWheelX, 5.2, delta);
      wheelFL.current.rotation.y = damp(wheelFL.current.rotation.y, frontWheelRotY, 5.2, delta);

      wheelFR.current.position.z = damp(wheelFR.current.position.z, frontWheelZ, 5.2, delta);
      wheelFR.current.position.y = damp(wheelFR.current.position.y, frontWheelY, 5.2, delta);
      wheelFR.current.position.x = damp(wheelFR.current.position.x, frontWheelX, 5.2, delta);
      wheelFR.current.rotation.y = damp(wheelFR.current.rotation.y, -frontWheelRotY, 5.2, delta);
    }

    if (wheelRL.current && wheelRR.current) {
      const rearWheelZ = THREE.MathUtils.lerp(-1.18, -0.12, p);
      const rearWheelY = THREE.MathUtils.lerp(0.05, -0.82, p);
      const rearWheelX = THREE.MathUtils.lerp(0.88, 0.74, p);

      wheelRL.current.position.z = damp(wheelRL.current.position.z, rearWheelZ, 5.2, delta);
      wheelRL.current.position.y = damp(wheelRL.current.position.y, rearWheelY, 5.2, delta);
      wheelRL.current.position.x = damp(wheelRL.current.position.x, -rearWheelX, 5.2, delta);

      wheelRR.current.position.z = damp(wheelRR.current.position.z, rearWheelZ, 5.2, delta);
      wheelRR.current.position.y = damp(wheelRR.current.position.y, rearWheelY, 5.2, delta);
      wheelRR.current.position.x = damp(wheelRR.current.position.x, rearWheelX, 5.2, delta);
    }

    if (cabinRoof.current) {
      const roofScale = THREE.MathUtils.lerp(1.0, 0.65, p);
      const roofZ = THREE.MathUtils.lerp(-0.15, -0.1, p);
      cabinRoof.current.scale.setScalar(damp(cabinRoof.current.scale.x, roofScale, 5.0, delta));
      cabinRoof.current.position.z = damp(cabinRoof.current.position.z, roofZ, 5.0, delta);
    }

    if (spineGroup.current) {
      spineGroup.current.scale.setScalar(THREE.MathUtils.lerp(0.1, 1.0, p));
    }

    const pulse = (overclock ? 3.8 : 2.3) + Math.sin(t * 3.0) * 0.4;
    if (rootGroup.current) {
      rootGroup.current.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mat = (obj as THREE.Mesh).material;
          if (mat instanceof THREE.MeshStandardMaterial && mat.userData?.pulseOptic) {
            mat.emissiveIntensity = damp(mat.emissiveIntensity, pulse, 8.0, delta);
          }
        }
      });
    }
  });

  const {
    muscleYellowMat,
    matteCarbonMat,
    titaniumMat,
    copperHydraulicMat,
    electricBlueGlowMat,
    glassMat,
    tireMat,
    caliperMat,
  } = materials;

  return (
    <group ref={rootGroup}>
      {/* 1. FRONT BUMPER, HONEYCOMB GRILLE & DUAL HALO HEADLIGHTS */}
      <group ref={chestGrilleGroup} position={[0, 0.15, 1.35]}>
        <mesh material={muscleYellowMat}>
          <boxGeometry args={[1.58, 0.44, 0.65]} />
        </mesh>
        <mesh position={[0, 0, 0.32]} material={matteCarbonMat}>
          <boxGeometry args={[1.42, 0.28, 0.08]} />
        </mesh>
        {[-0.06, 0, 0.06].map((y) => (
          <mesh key={y} position={[0, y, 0.365]} material={titaniumMat}>
            <boxGeometry args={[0.9, 0.018, 0.02]} />
          </mesh>
        ))}
        <mesh position={[0, -0.22, 0.18]} material={matteCarbonMat}>
          <boxGeometry args={[1.64, 0.08, 0.54]} />
        </mesh>
        {[-0.62, -0.48, 0.48, 0.62].map((x) => (
          <mesh key={x} position={[x, 0.04, 0.355]} material={electricBlueGlowMat}>
            <torusGeometry args={[0.075, 0.018, 14, 28]} />
          </mesh>
        ))}
      </group>

      {/* 2. HOOD SCOOP & RACING STRIPES */}
      <group position={[0, 0.38, 0.6]}>
        <mesh material={muscleYellowMat}>
          <boxGeometry args={[1.52, 0.18, 1.2]} />
        </mesh>
        <mesh position={[0, 0.1, 0.05]} material={matteCarbonMat}>
          <boxGeometry args={[0.82, 0.12, 0.92]} />
        </mesh>
      </group>

      {/* 3. DOOR WINGS */}
      <group ref={doorWingLeft} position={[-0.88, 0.35, -0.1]}>
        <mesh position={[-0.05, 0.1, 0]} material={muscleYellowMat}>
          <boxGeometry args={[0.16, 0.52, 1.05]} />
        </mesh>
        <mesh position={[-0.12, 0.22, 0]} material={glassMat}>
          <boxGeometry args={[0.06, 0.3, 0.9]} />
        </mesh>
      </group>
      <group ref={doorWingRight} position={[0.88, 0.35, -0.1]}>
        <mesh position={[0.05, 0.1, 0]} material={muscleYellowMat}>
          <boxGeometry args={[0.16, 0.52, 1.05]} />
        </mesh>
        <mesh position={[0.12, 0.22, 0]} material={glassMat}>
          <boxGeometry args={[0.06, 0.3, 0.9]} />
        </mesh>
      </group>

      {/* 4. CABIN ROOF & FASTBACK GLASS */}
      <group ref={cabinRoof} position={[0, 0.65, -0.35]}>
        <mesh material={muscleYellowMat}>
          <boxGeometry args={[1.32, 0.44, 1.45]} />
        </mesh>
        <mesh position={[0, 0.15, -0.1]} material={glassMat}>
          <boxGeometry args={[1.15, 0.26, 1.1]} />
        </mesh>
      </group>

      {/* 5. SCULPTED ROBOT HEAD */}
      <group ref={headGroup} position={[0, 0.2, 0.15]}>
        <mesh material={muscleYellowMat}>
          <sphereGeometry args={[0.27, 24, 24]} />
        </mesh>
        <mesh position={[0, 0.14, 0.1]} material={matteCarbonMat}>
          <boxGeometry args={[0.2, 0.2, 0.32]} />
        </mesh>
        <mesh position={[-0.18, 0.25, -0.02]} rotation={[-0.28, 0.1, 0.5]} material={muscleYellowMat}>
          <boxGeometry args={[0.07, 0.28, 0.11]} />
        </mesh>
        <mesh position={[0.18, 0.25, -0.02]} rotation={[-0.28, -0.1, -0.5]} material={muscleYellowMat}>
          <boxGeometry args={[0.07, 0.28, 0.11]} />
        </mesh>
        <mesh position={[-0.08, 0.02, 0.26]} rotation={[0, 0, -0.1]} material={electricBlueGlowMat}>
          <boxGeometry args={[0.1, 0.036, 0.04]} />
        </mesh>
        <mesh position={[0.08, 0.02, 0.26]} rotation={[0, 0, 0.1]} material={electricBlueGlowMat}>
          <boxGeometry args={[0.1, 0.036, 0.04]} />
        </mesh>
        <mesh position={[0, -0.12, 0.22]} material={titaniumMat}>
          <boxGeometry args={[0.18, 0.12, 0.14]} />
        </mesh>
      </group>

      {/* 6. MECHANICAL SPINE & COPPER CONDUITS */}
      <group ref={spineGroup} position={[0, 0.72, -0.28]}>
        <mesh material={titaniumMat}>
          <cylinderGeometry args={[0.12, 0.16, 1.1, 16]} />
        </mesh>
        {[-0.14, 0.14, -0.22, 0.22].map((x, idx) => (
          <mesh key={x} position={[x, idx > 1 ? -0.1 : 0, idx > 1 ? 0 : 0.04]} material={copperHydraulicMat}>
            <cylinderGeometry args={[idx > 1 ? 0.025 : 0.03, idx > 1 ? 0.025 : 0.03, idx > 1 ? 0.8 : 0.95, 10]} />
          </mesh>
        ))}
      </group>

      {/* 7. ARMS & GAUNTLETS */}
      {[-1, 1].map((side) => {
        const ref = side === -1 ? armLeftGroup : armRightGroup;
        return (
          <group key={side} ref={ref} position={[side * 0.92, 0.32, -0.1]}>
            <mesh position={[0, 0.22, 0]} material={muscleYellowMat}>
              <boxGeometry args={[0.42, 0.36, 0.46]} />
            </mesh>
            <mesh position={[0, -0.1, 0]} material={titaniumMat}>
              <cylinderGeometry args={[0.11, 0.13, 0.42, 16]} />
            </mesh>
            <mesh position={[side * 0.04, -0.48, 0.06]} material={muscleYellowMat}>
              <boxGeometry args={[0.34, 0.54, 0.38]} />
            </mesh>
            <mesh position={[side * 0.04, -0.3, -0.14]} material={matteCarbonMat}>
              <boxGeometry args={[0.24, 0.18, 0.14]} />
            </mesh>
            <mesh position={[side * 0.04, -0.82, 0.1]} material={titaniumMat}>
              <boxGeometry args={[0.22, 0.2, 0.24]} />
            </mesh>
          </group>
        );
      })}

      {/* 8. LEGS, KNEE PISTONS & CALF ARMOR */}
      {[-1, 1].map((side) => {
        const ref = side === -1 ? legLeftGroup : legRightGroup;
        return (
          <group key={side} ref={ref} position={[side * 0.52, -0.12, -0.35]}>
            <mesh position={[0, -0.28, 0]} material={muscleYellowMat}>
              <boxGeometry args={[0.42, 0.58, 0.46]} />
            </mesh>
            <mesh position={[0, -0.62, 0.06]} rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
              <cylinderGeometry args={[0.14, 0.14, 0.38, 16]} />
            </mesh>
            <mesh position={[0, -1.05, 0.02]} material={muscleYellowMat}>
              <boxGeometry args={[0.46, 0.74, 0.52]} />
            </mesh>
            <mesh position={[0, -0.95, -0.22]} material={copperHydraulicMat}>
              <cylinderGeometry args={[0.05, 0.05, 0.5, 10]} />
            </mesh>
            <mesh position={[0, -1.48, 0.18]} material={matteCarbonMat}>
              <boxGeometry args={[0.48, 0.18, 0.82]} />
            </mesh>
            <mesh position={[0, -1.44, 0.42]} material={muscleYellowMat}>
              <boxGeometry args={[0.34, 0.14, 0.24]} />
            </mesh>
          </group>
        );
      })}

      {/* 9. MULTI-SPOKE WHEELS */}
      <WheelUnit wheelRef={wheelFL} position={[-0.86, 0.05, 1.15]} tireSize={0.35} tireMat={tireMat} titaniumMat={titaniumMat} caliperMat={caliperMat} />
      <WheelUnit wheelRef={wheelFR} position={[0.86, 0.05, 1.15]} tireSize={0.35} tireMat={tireMat} titaniumMat={titaniumMat} caliperMat={caliperMat} />
      <WheelUnit wheelRef={wheelRL} position={[-0.88, 0.05, -1.18]} tireSize={0.36} tireMat={tireMat} titaniumMat={titaniumMat} caliperMat={caliperMat} />
      <WheelUnit wheelRef={wheelRR} position={[0.88, 0.05, -1.18]} tireSize={0.36} tireMat={tireMat} titaniumMat={titaniumMat} caliperMat={caliperMat} />
    </group>
  );
}
