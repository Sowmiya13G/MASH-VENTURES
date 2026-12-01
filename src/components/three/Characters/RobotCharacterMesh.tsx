"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BumblebeeDetailedModel } from "../BumblebeeDetailedModel";

interface RobotCharacterMeshProps {
  slug: string;
  overclock?: boolean;
}

function damp(current: number, target: number, lambda: number, delta: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * delta));
}

function createBeveledPlate(width: number, height: number, depth: number, chamfer = 0.04): THREE.ExtrudeGeometry {
  const w = width / 2 - chamfer;
  const h = height / 2 - chamfer;
  const shape = new THREE.Shape();
  shape.moveTo(-w, -h - chamfer);
  shape.lineTo(w, -h - chamfer);
  shape.lineTo(w + chamfer, -h);
  shape.lineTo(w + chamfer, h);
  shape.lineTo(w, h + chamfer);
  shape.lineTo(-w, h + chamfer);
  shape.lineTo(-w - chamfer, h);
  shape.lineTo(-w - chamfer, -h);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: chamfer * 0.55,
    bevelThickness: chamfer * 0.55,
  });
  geo.center();
  return geo;
}

function createChestFasciaGeo(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, -0.22);
  shape.lineTo(0.28, -0.26);
  shape.lineTo(0.36, 0.14);
  shape.lineTo(0.18, 0.28);
  shape.lineTo(-0.3, 0.24);
  shape.lineTo(-0.38, 0.02);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.035,
  });
  geo.center();
  return geo;
}

function createDoorWingGeo(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.12, -0.45);
  shape.lineTo(0.14, -0.35);
  shape.lineTo(0.24, 0.55);
  shape.lineTo(0.02, 0.72);
  shape.lineTo(-0.18, 0.42);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geo.center();
  return geo;
}

function createShinArmorGeo(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.18, -0.38);
  shape.lineTo(0.18, -0.38);
  shape.lineTo(0.24, 0.18);
  shape.lineTo(0.14, 0.38);
  shape.lineTo(-0.14, 0.38);
  shape.lineTo(-0.24, 0.18);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  geo.center();
  return geo;
}

function WheelAssembly({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  tireMat,
  rimMat,
  caliperMat,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  tireMat: THREE.Material;
  rimMat: THREE.Material;
  caliperMat: THREE.Material;
}) {
  const spokes = [0, 1, 2, 3, 4];
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Low-profile rubber tire */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={tireMat}>
        <cylinderGeometry args={[0.32, 0.32, 0.22, 28]} />
      </mesh>
      {/* Tire sidewall bevel rings */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0.11, 0, 0]} material={tireMat}>
        <torusGeometry args={[0.27, 0.035, 12, 28]} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-0.11, 0, 0]} material={tireMat}>
        <torusGeometry args={[0.27, 0.035, 12, 28]} />
      </mesh>
      {/* Alloy rim barrel & hub */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={rimMat}>
        <cylinderGeometry args={[0.22, 0.22, 0.18, 24]} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={caliperMat}>
        <cylinderGeometry args={[0.11, 0.11, 0.21, 16]} />
      </mesh>
      {/* 5-Spoke twin alloy pattern */}
      {spokes.map((idx) => (
        <mesh
          key={idx}
          rotation={[idx * ((Math.PI * 2) / 5), 0, 0]}
          material={rimMat}
        >
          <boxGeometry args={[0.23, 0.045, 0.4]} />
        </mesh>
      ))}
    </group>
  );
}

export function RobotCharacterMesh({ slug, overclock = false }: RobotCharacterMeshProps) {
  if (slug === "striker") {
    return <BumblebeeDetailedModel targetHeight={3.25} floorY={-1.82} overclock={overclock} />;
  }
  return <ProceduralRobotMesh slug={slug} overclock={overclock} />;
}

function ProceduralRobotMesh({ slug, overclock = false }: RobotCharacterMeshProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wingLeftRef = useRef<THREE.Group>(null);
  const wingRightRef = useRef<THREE.Group>(null);

  const palette = useMemo(() => {
    const palettes: Record<
      string,
      { primary: string; secondary: string; accent: string; joint: string; caliper: string }
    > = {
      striker: {
        primary: "#f59e0b",
        secondary: "#13161b",
        accent: "#00e5ff",
        joint: "#cfd6e0",
        caliper: "#c90010",
      },
      titan: {
        primary: "#1d4ed8",
        secondary: "#1e293b",
        accent: "#38bdf8",
        joint: "#e2e8f0",
        caliper: "#c90010",
      },
      colossus: {
        primary: "#c90010",
        secondary: "#0f172a",
        accent: "#f59e0b",
        joint: "#94a3b8",
        caliper: "#f59e0b",
      },
    };
    return palettes[slug] ?? palettes.striker;
  }, [slug]);

  const resources = useMemo(() => {
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: palette.primary,
      metalness: 0.78,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.85,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      color: palette.secondary,
      metalness: 0.58,
      roughness: 0.42,
      envMapIntensity: 1.1,
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: palette.joint,
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });
    const copperMat = new THREE.MeshStandardMaterial({
      color: "#b86b3d",
      metalness: 0.88,
      roughness: 0.26,
      envMapIntensity: 1.4,
    });
    const opticMat = new THREE.MeshStandardMaterial({
      color: palette.accent,
      emissive: palette.accent,
      emissiveIntensity: 2.5,
      metalness: 0.2,
      roughness: 0.1,
      toneMapped: false,
    });
    opticMat.userData = { pulseOptic: true };
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#090d12",
      metalness: 0.25,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.0,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: "#0c0d11",
      metalness: 0.08,
      roughness: 0.85,
    });
    const caliperMat = new THREE.MeshStandardMaterial({
      color: palette.caliper,
      metalness: 0.7,
      roughness: 0.3,
    });

    const chestPlateGeo = createChestFasciaGeo();
    const doorWingGeo = createDoorWingGeo();
    const shinArmorGeo = createShinArmorGeo();
    const pauldronGeo = createBeveledPlate(0.44, 0.34, 0.4, 0.045);
    const thighGeo = createBeveledPlate(0.38, 0.56, 0.36, 0.04);
    const forearmGeo = createBeveledPlate(0.28, 0.48, 0.3, 0.035);
    const pelvisGeo = createBeveledPlate(0.76, 0.22, 0.44, 0.035);

    return {
      materials: { primaryMat, carbonMat, titaniumMat, copperMat, opticMat, glassMat, tireMat, caliperMat },
      geometries: { chestPlateGeo, doorWingGeo, shinArmorGeo, pauldronGeo, thighGeo, forearmGeo, pelvisGeo },
    };
  }, [palette]);

  useEffect(() => {
    return () => {
      Object.values(resources.materials).forEach((m) => m.dispose());
      Object.values(resources.geometries).forEach((g) => g.dispose());
    };
  }, [resources]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.position.y = damp(rootRef.current.position.y, -0.14 + Math.sin(t * 1.55) * 0.04, 6.0, delta);
    }

    if (headRef.current) {
      const targetRotY = state.pointer.x * 0.42;
      const targetRotX = -state.pointer.y * 0.24;
      headRef.current.rotation.y = damp(headRef.current.rotation.y, targetRotY, 6.0, delta);
      headRef.current.rotation.x = damp(headRef.current.rotation.x, targetRotX, 6.0, delta);
    }

    if (leftArmRef.current && rightArmRef.current) {
      const targetZ = 0.1 + Math.sin(t * 1.3) * 0.03;
      leftArmRef.current.rotation.z = damp(leftArmRef.current.rotation.z, targetZ, 5.0, delta);
      rightArmRef.current.rotation.z = damp(rightArmRef.current.rotation.z, -targetZ, 5.0, delta);
    }

    if (wingLeftRef.current && wingRightRef.current) {
      const flutter = Math.sin(t * 1.3) * 0.025;
      wingLeftRef.current.rotation.z = damp(wingLeftRef.current.rotation.z, 0.46 + flutter, 5.0, delta);
      wingRightRef.current.rotation.z = damp(wingRightRef.current.rotation.z, -0.46 - flutter, 5.0, delta);
    }

    const targetIntensity = (overclock ? 4.2 : 2.5) + Math.sin(t * 3.0) * 0.45;
    if (rootRef.current) {
      rootRef.current.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mat = (obj as THREE.Mesh).material;
          if (mat instanceof THREE.MeshStandardMaterial && mat.userData?.pulseOptic) {
            mat.emissiveIntensity = damp(mat.emissiveIntensity, targetIntensity, 8.0, delta);
          }
        }
      });
    }
  });

  const { primaryMat, carbonMat, titaniumMat, copperMat, opticMat, glassMat, tireMat, caliperMat } = resources.materials;
  const { chestPlateGeo, doorWingGeo, shinArmorGeo, pauldronGeo, thighGeo, forearmGeo, pelvisGeo } =
    resources.geometries;

  return (
    <group ref={rootRef} position={[0, -0.14, 0]} scale={1.08}>
      {/* 1. CENTRAL TORSO, SPLIT SUPERCAR CHEST & SPINE */}
      <group position={[0, 0.56, 0]}>
        {/* Inner Carbon Chassis Core */}
        <mesh position={[0, 0.24, -0.02]} material={carbonMat}>
          <boxGeometry args={[0.82, 0.62, 0.52]} />
        </mesh>

        {/* Left & Right Angled Camaro-Style Chest Plates */}
        <mesh
          geometry={chestPlateGeo}
          material={primaryMat}
          position={[-0.31, 0.34, 0.24]}
          rotation={[-0.14, 0.24, 0.08]}
        />
        <mesh
          geometry={chestPlateGeo}
          material={primaryMat}
          position={[0.31, 0.34, 0.24]}
          rotation={[-0.14, -0.24, -0.08]}
          scale={[-1, 1, 1]}
        />

        {/* Racing Stripe Inserts on Chest */}
        <mesh position={[-0.28, 0.44, 0.39]} rotation={[-0.14, 0.24, 0.08]} material={carbonMat}>
          <boxGeometry args={[0.14, 0.34, 0.05]} />
        </mesh>
        <mesh position={[0.28, 0.44, 0.39]} rotation={[-0.14, -0.24, -0.08]} material={carbonMat}>
          <boxGeometry args={[0.14, 0.34, 0.05]} />
        </mesh>

        {/* Dual Halo Ring Headlights Embedded in Pectorals */}
        {[-0.46, -0.34, 0.34, 0.46].map((x, idx) => (
          <mesh
            key={x}
            position={[x, 0.36, 0.41]}
            rotation={[0, idx < 2 ? 0.22 : -0.22, 0]}
            material={opticMat}
          >
            <torusGeometry args={[0.052, 0.012, 12, 24]} />
          </mesh>
        ))}

        {/* Honeycomb Central Intake Grille */}
        <mesh position={[0, 0.31, 0.34]} material={carbonMat}>
          <boxGeometry args={[0.36, 0.2, 0.14]} />
        </mesh>
        {[-0.04, 0, 0.04].map((y) => (
          <mesh key={y} position={[0, 0.31 + y, 0.42]} material={titaniumMat}>
            <boxGeometry args={[0.3, 0.015, 0.02]} />
          </mesh>
        ))}

        {/* Central Chest Arc Reactor Core */}
        <mesh position={[0, 0.12, 0.34]} rotation={[Math.PI / 2, 0, 0]} material={titaniumMat}>
          <cylinderGeometry args={[0.17, 0.19, 0.08, 24]} />
        </mesh>
        <mesh ref={coreRef} position={[0, 0.12, 0.38]} rotation={[Math.PI / 2, 0, 0]} material={opticMat}>
          <torusGeometry args={[0.11, 0.024, 14, 32]} />
        </mesh>
        <mesh position={[0, 0.12, 0.39]} rotation={[Math.PI / 2, 0, 0]} material={opticMat}>
          <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
        </mesh>

        {/* Collar Guard & Neck Piston Assembly */}
        <mesh position={[0, 0.62, 0.05]} material={carbonMat}>
          <boxGeometry args={[0.56, 0.12, 0.36]} />
        </mesh>
        <mesh position={[0, 0.72, 0.04]} material={titaniumMat}>
          <cylinderGeometry args={[0.11, 0.13, 0.18, 16]} />
        </mesh>

        {/* Abdominal Piston Ribs & Copper Hydraulic Actuators */}
        <mesh position={[0, -0.14, 0]} material={carbonMat}>
          <boxGeometry args={[0.58, 0.44, 0.44]} />
        </mesh>
        {[-0.1, 0, 0.1].map((y) => (
          <mesh key={y} position={[0, -0.14 + y, 0.22]} material={titaniumMat}>
            <boxGeometry args={[0.42, 0.055, 0.06]} />
          </mesh>
        ))}
        {[-0.22, 0.22].map((x) => (
          <group key={x} position={[x, -0.14, 0.14]}>
            <mesh material={copperMat}>
              <cylinderGeometry args={[0.035, 0.035, 0.38, 12]} />
            </mesh>
            <mesh position={[0, -0.08, 0]} material={titaniumMat}>
              <cylinderGeometry args={[0.05, 0.05, 0.16, 12]} />
            </mesh>
          </group>
        ))}

        {/* Pelvic Armor & Hip Skirts */}
        <mesh geometry={pelvisGeo} material={primaryMat} position={[0, -0.42, 0.04]} />
        <mesh position={[0, -0.44, 0.26]} material={carbonMat}>
          <boxGeometry args={[0.26, 0.2, 0.08]} />
        </mesh>

        {/* BACK DETAILS: Exposed Titanium Spine, Copper Conduits, Door Wings & Scapula Wheels */}
        <group position={[0, 0.16, -0.32]}>
          {[0.38, 0.24, 0.1, -0.04, -0.18, -0.32].map((y) => (
            <mesh key={y} position={[0, y, 0]} material={titaniumMat}>
              <boxGeometry args={[0.18, 0.09, 0.14]} />
            </mesh>
          ))}
          {[-0.13, 0.13].map((x) => (
            <mesh key={x} position={[x, 0.04, -0.02]} material={copperMat}>
              <cylinderGeometry args={[0.025, 0.025, 0.72, 10]} />
            </mesh>
          ))}
        </group>

        {/* Back-Mounted Front Supercar Wheels on Upper Scapula */}
        <WheelAssembly
          position={[-0.36, 0.44, -0.34]}
          rotation={[0.1, 0.3, 0.18]}
          scale={0.82}
          tireMat={tireMat}
          rimMat={titaniumMat}
          caliperMat={caliperMat}
        />
        <WheelAssembly
          position={[0.36, 0.44, -0.34]}
          rotation={[0.1, -0.3, -0.18]}
          scale={0.82}
          tireMat={tireMat}
          rimMat={titaniumMat}
          caliperMat={caliperMat}
        />

        {/* Iconic Angled Door Wings Behind Shoulders */}
        <group ref={wingLeftRef} position={[-0.64, 0.64, -0.36]} rotation={[-0.25, -0.38, 0.46]}>
          <mesh geometry={doorWingGeo} material={primaryMat} />
          <mesh position={[0.02, 0.16, 0.03]} material={glassMat}>
            <boxGeometry args={[0.2, 0.44, 0.06]} />
          </mesh>
          <mesh position={[-0.08, -0.12, 0.04]} material={carbonMat}>
            <boxGeometry args={[0.08, 0.42, 0.05]} />
          </mesh>
        </group>
        <group ref={wingRightRef} position={[0.64, 0.64, -0.36]} rotation={[-0.25, 0.38, -0.46]}>
          <mesh geometry={doorWingGeo} material={primaryMat} scale={[-1, 1, 1]} />
          <mesh position={[-0.02, 0.16, 0.03]} material={glassMat}>
            <boxGeometry args={[0.2, 0.44, 0.06]} />
          </mesh>
          <mesh position={[0.08, -0.12, 0.04]} material={carbonMat}>
            <boxGeometry args={[0.08, 0.42, 0.05]} />
          </mesh>
        </group>
      </group>

      {/* 2. SCULPTED ROBOT HEAD & OPTICS */}
      <group ref={headRef} position={[0, 1.46, 0.08]}>
        {/* Cranial Helmet Shell */}
        <mesh material={primaryMat}>
          <sphereGeometry args={[0.24, 24, 24]} />
        </mesh>
        {/* Central Carbon Crest */}
        <mesh position={[0, 0.13, 0.04]} rotation={[0.2, 0, 0]} material={carbonMat}>
          <boxGeometry args={[0.16, 0.18, 0.38]} />
        </mesh>
        {/* Twin Swept Cranial Horns */}
        <mesh position={[-0.17, 0.24, -0.02]} rotation={[-0.3, 0.15, 0.52]} material={primaryMat}>
          <boxGeometry args={[0.07, 0.28, 0.11]} />
        </mesh>
        <mesh position={[0.17, 0.24, -0.02]} rotation={[-0.3, -0.15, -0.52]} material={primaryMat}>
          <boxGeometry args={[0.07, 0.28, 0.11]} />
        </mesh>
        {/* Cheek & Jaw Armor */}
        <mesh position={[-0.16, -0.05, 0.12]} rotation={[0, 0.35, 0]} material={primaryMat}>
          <boxGeometry args={[0.1, 0.18, 0.18]} />
        </mesh>
        <mesh position={[0.16, -0.05, 0.12]} rotation={[0, -0.35, 0]} material={primaryMat}>
          <boxGeometry args={[0.1, 0.18, 0.18]} />
        </mesh>
        {/* Recessed Optic Cavity + Dual Glowing Cyan Eyes */}
        <mesh position={[0, 0.02, 0.2]} material={carbonMat}>
          <boxGeometry args={[0.28, 0.09, 0.08]} />
        </mesh>
        <mesh position={[-0.075, 0.02, 0.245]} rotation={[0, 0, -0.12]} material={opticMat}>
          <boxGeometry args={[0.085, 0.036, 0.02]} />
        </mesh>
        <mesh position={[0.075, 0.02, 0.245]} rotation={[0, 0, 0.12]} material={opticMat}>
          <boxGeometry args={[0.085, 0.036, 0.02]} />
        </mesh>
        {/* Battle Mask / Titanium Mouthplate */}
        <mesh position={[0, -0.12, 0.2]} material={titaniumMat}>
          <boxGeometry args={[0.18, 0.13, 0.12]} />
        </mesh>
        {/* Ear Sensor Pods */}
        <mesh position={[-0.24, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
          <cylinderGeometry args={[0.075, 0.075, 0.06, 16]} />
        </mesh>
        <mesh position={[0.24, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
          <cylinderGeometry args={[0.075, 0.075, 0.06, 16]} />
        </mesh>
      </group>

      {/* 3. SCULPTED SHOULDERS, ARMS & GAUNTLETS */}
      {[-1, 1].map((side) => {
        const ref = side === -1 ? leftArmRef : rightArmRef;
        return (
          <group key={side} ref={ref} position={[side * 0.88, 0.94, 0.02]}>
            {/* Shoulder Joint Sphere */}
            <mesh material={titaniumMat}>
              <sphereGeometry args={[0.16, 16, 16]} />
            </mesh>
            {/* Layered Car-Fender Pauldron */}
            <mesh
              geometry={pauldronGeo}
              material={primaryMat}
              position={[side * 0.08, 0.14, 0]}
              rotation={[0, 0, -side * 0.22]}
            />
            <mesh
              position={[side * 0.1, 0.24, 0]}
              rotation={[0, 0, -side * 0.22]}
              material={carbonMat}
            >
              <boxGeometry args={[0.22, 0.08, 0.42]} />
            </mesh>
            {/* Bicep & Piston */}
            <mesh position={[side * 0.06, -0.18, 0]} material={carbonMat}>
              <cylinderGeometry args={[0.12, 0.11, 0.36, 16]} />
            </mesh>
            <mesh position={[side * 0.15, -0.18, 0.06]} material={copperMat}>
              <cylinderGeometry args={[0.025, 0.025, 0.3, 10]} />
            </mesh>
            {/* Elbow Hinge Drum */}
            <mesh position={[side * 0.06, -0.4, 0]} rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
              <cylinderGeometry args={[0.11, 0.11, 0.22, 16]} />
            </mesh>
            {/* Forearm Armor Gauntlet */}
            <mesh geometry={forearmGeo} material={primaryMat} position={[side * 0.08, -0.68, 0.06]} />
            <mesh position={[side * 0.19, -0.68, 0.08]} material={opticMat}>
              <boxGeometry args={[0.025, 0.24, 0.04]} />
            </mesh>
            {/* Articulated Mechanical Hand */}
            <group position={[side * 0.06, -1.0, 0.08]}>
              <mesh material={carbonMat}>
                <boxGeometry args={[0.16, 0.16, 0.18]} />
              </mesh>
              <mesh position={[0, -0.12, 0.02]} material={titaniumMat}>
                <boxGeometry args={[0.14, 0.1, 0.14]} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* 4. HEAVY MECHA LEGS, SHIN ARMOR & ANKLE WHEELS */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.36, -0.02, 0.02]}>
          {/* Hip Ball Joint */}
          <mesh material={titaniumMat}>
            <sphereGeometry args={[0.16, 16, 16]} />
          </mesh>
          {/* Beveled Thigh Armor + Carbon Stripe */}
          <mesh geometry={thighGeo} material={primaryMat} position={[0, -0.34, 0]} />
          <mesh position={[side * 0.18, -0.34, 0]} material={carbonMat}>
            <boxGeometry args={[0.06, 0.44, 0.24]} />
          </mesh>
          {/* Knee Actuator Drum */}
          <mesh position={[0, -0.68, 0.05]} rotation={[0, 0, Math.PI / 2]} material={titaniumMat}>
            <cylinderGeometry args={[0.14, 0.14, 0.34, 18]} />
          </mesh>
          <mesh position={[0, -0.64, 0.22]} material={primaryMat}>
            <boxGeometry args={[0.24, 0.22, 0.12]} />
          </mesh>
          {/* Flared Shin Armor + Rear Copper Shock */}
          <mesh geometry={shinArmorGeo} material={primaryMat} position={[0, -1.12, 0.04]} />
          <mesh position={[0, -1.1, 0.21]} material={carbonMat}>
            <boxGeometry args={[0.16, 0.56, 0.06]} />
          </mesh>
          <mesh position={[0, -1.04, -0.19]} material={copperMat}>
            <cylinderGeometry args={[0.045, 0.045, 0.56, 10]} />
          </mesh>
          {/* Outer Ankle Rear Supercar Wheel */}
          <WheelAssembly
            position={[side * 0.3, -1.3, -0.06]}
            scale={0.9}
            tireMat={tireMat}
            rimMat={titaniumMat}
            caliperMat={caliperMat}
          />
          {/* Heavy Foot & Articulated Toe Cleat */}
          <mesh position={[0, -1.56, 0.14]} material={carbonMat}>
            <boxGeometry args={[0.38, 0.16, 0.68]} />
          </mesh>
          <mesh position={[0, -1.53, 0.38]} material={primaryMat}>
            <boxGeometry args={[0.3, 0.13, 0.24]} />
          </mesh>
          <mesh position={[0, -1.56, -0.22]} material={titaniumMat}>
            <boxGeometry args={[0.32, 0.14, 0.16]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
