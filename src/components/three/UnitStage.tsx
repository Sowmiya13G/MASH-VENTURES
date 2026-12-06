"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { BumblebeeDetailedModel } from "./BumblebeeDetailedModel";

type StageProps = {
  /** 0 = powered up / assembled, 1 = standby crouch. Written by the section's scroll timeline. */
  assemblyRef: RefObject<number>;
  /** Extra yaw (radians) driven by scroll. */
  yawRef: RefObject<number>;
  interactive: boolean;
  autoRotate: boolean;
};

function Turntable({ yawRef, children }: { yawRef: RefObject<number>; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, rawDelta) => {
    if (!ref.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const target = yawRef.current ?? 0;
    ref.current.rotation.y += (target - ref.current.rotation.y) * (1 - Math.exp(-5 * delta));
  });
  return <group ref={ref}>{children}</group>;
}

/** Pull the camera back cleanly on narrower viewports so full Bumblebee silhouette fits. */
function CameraFit() {
  useFrame(({ camera, size }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const aspect = size.width / Math.max(size.height, 1);
    // keep head and pedestal in frame at every stage shape
    const target = aspect < 0.75 ? 8.8 : aspect < 1 ? 7.6 : aspect < 1.4 ? 6.8 : 6.2;
    camera.position.z += (target - camera.position.z) * (1 - Math.exp(-6 * delta));
  });
  return null;
}

function Pedestal() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.25;
  });
  return (
    <group position={[0, -1.64, 0]}>
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[1.35, 1.48, 0.12, 64]} />
        <meshStandardMaterial color="#0d0f13" metalness={0.9} roughness={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.34, 0.014, 8, 96]} />
        <meshBasicMaterial color="#c90010" toneMapped={false} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <torusGeometry args={[1.65, 0.008, 8, 96, Math.PI * 1.5]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function UnitStage({ assemblyRef, yawRef, interactive, autoRotate }: StageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [dpr, setDpr] = useState<[number, number]>([1, 1]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    const onVis = () => setTabHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    queueMicrotask(() => setDpr([1, window.innerWidth < 768 ? 1 : 1.5]));
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={onScreen && !tabHidden ? "always" : "never"}
        dpr={dpr}
        camera={{ position: [0.3, -0.02, 6.8], fov: 37 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.2;

          return () => {
            scene.traverse((obj) => {
              if ((obj as THREE.SkinnedMesh).isSkinnedMesh) return;
              if ((obj as THREE.Mesh).isMesh) {
                const m = obj as THREE.Mesh;
                m.geometry?.dispose();
                if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
                else m.material?.dispose();
              }
            });
            gl.dispose();
            gl.forceContextLoss();
          };
        }}
        style={{ touchAction: interactive ? "none" : "pan-y", pointerEvents: interactive ? "auto" : "none" }}
      >
        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={2.3} color="#ffffff" position={[0, 5, 3]} scale={[10, 3, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={2.6} color="#c90010" position={[-5, 1, -2]} scale={[5, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.9} color="#00e5ff" position={[5, 1, -1]} scale={[5, 5, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" intensity={1.4} color="#f59e0b" position={[0, 4, -4]} scale={4} target={[0, 0, 0]} />
        </Environment>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 7, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[-5, 3, -4]} intensity={2.4} color="#c90010" />
        <directionalLight position={[4, -2, -3]} intensity={1.8} color="#00e5ff" />

        <Turntable yawRef={yawRef}>
          <BumblebeeDetailedModel
            targetHeight={3.25}
            floorY={-1.62}
            trackPointer={interactive}
            deployRef={assemblyRef}
          />
        </Turntable>
        <Pedestal />
        <CameraFit />

        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.06}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.9}
            autoRotate={autoRotate}
            autoRotateSpeed={0.9}
          />
        )}
      </Canvas>
    </div>
  );
}
