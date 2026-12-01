"use client";

import { useRef } from "react";
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SupercarTransformerModel } from "./SupercarTransformerModel";

interface TransformationSceneProps {
  progressRef: React.RefObject<number>;
  overclock?: boolean;
}

export function TransformationScene({ progressRef, overclock = false }: TransformationSceneProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.4;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.65;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[3.6, 2.2, 5.2]} fov={38} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3.8}
        maxDistance={8.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={false}
        dampingFactor={0.05}
        enableDamping={true}
      />

      {/* Procedural Studio Reflections for Clearcoat Yellow Supercar Finish */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 6, 4]} scale={[10, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.8} color="#c90010" position={[-6, 2, -2]} scale={[6, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.2} color="#00e5ff" position={[6, 1, -2]} scale={[6, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.4} color="#f59e0b" position={[0, 4, -5]} scale={4} target={[0, 0, 0]} />
      </Environment>

      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 5]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-6, 4, -4]} intensity={3.2} color="#c90010" />
      <directionalLight position={[5, -2, -3]} intensity={2.0} color="#00e5ff" />
      <pointLight position={[0, 4, 3]} intensity={2.0} color="#f59e0b" />

      <SupercarTransformerModel progressRef={progressRef} overclock={overclock} />

      {/* Holographic Cyber Pedestal */}
      <group position={[0, -1.5, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[2.5, 2.7, 0.25, 48]} />
          <meshStandardMaterial color="#0b0d10" metalness={0.9} roughness={0.25} />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[2.48, 0.045, 16, 64]} />
          <meshBasicMaterial color="#c90010" />
        </mesh>

        <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <torusGeometry args={[2.9, 0.02, 16, 64]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.65} />
        </mesh>

        <mesh ref={innerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <torusGeometry args={[1.8, 0.02, 16, 48]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.5} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <circleGeometry args={[4.2, 32]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.7} />
        </mesh>
      </group>
    </>
  );
}
