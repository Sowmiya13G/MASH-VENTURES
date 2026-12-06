"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { RotateCcw, RotateCw } from "lucide-react";
import { BumblebeeDetailedModel } from "./BumblebeeDetailedModel";

function Pedestal() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.25;
  });

  return (
    <group position={[0, -1.64, 0]}>
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[1.3, 1.44, 0.12, 48]} />
        <meshStandardMaterial color="#0d0f13" metalness={0.9} roughness={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.012, 8, 72]} />
        <meshBasicMaterial color="#c90010" toneMapped={false} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <torusGeometry args={[1.58, 0.007, 8, 72, Math.PI * 1.5]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function HeroBumblebeeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>([1, 1]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.05 });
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
    <div ref={containerRef} className="relative h-full w-full cursor-grab active:cursor-grabbing touch-pan-y select-none">
      <Canvas
        frameloop={onScreen && !tabHidden ? "always" : "never"}
        dpr={dpr}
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
      >
        <PerspectiveCamera makeDefault position={[0.45, 0.25, 5.8]} fov={37} />
        <OrbitControls
          ref={controlsRef}
          target={[0, 0.02, 0]}
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 1.95}
          autoRotate={autoRotate}
          autoRotateSpeed={1.1}
          enableDamping
          dampingFactor={0.05}
        />

        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[0, 6, 4]} scale={[10, 3, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={2.6} color="#c90010" position={[-6, 2, -2]} scale={[6, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={2.0} color="#00e5ff" position={[6, 1, -2]} scale={[6, 5, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" intensity={1.4} color="#f59e0b" position={[0, 4, -5]} scale={4} target={[0, 0, 0]} />
        </Environment>

        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 8, 6]} intensity={2.7} color="#ffffff" />
        <directionalLight position={[-6, 4, -4]} intensity={2.4} color="#c90010" />
        <directionalLight position={[5, -2, -3]} intensity={1.9} color="#00e5ff" />

        <BumblebeeDetailedModel targetHeight={3.25} floorY={-1.62} />
        <Pedestal />
      </Canvas>

      {/* Subtle Spin / Reset controls tucked top-right of the 3D stage */}
      <div className="pointer-events-auto absolute right-4 top-20 z-30 flex items-center gap-1.5 sm:right-6 lg:top-24">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className={`flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition ${
            autoRotate
              ? "border-mash-red/60 bg-mash-red/85 text-white"
              : "border-white/15 bg-black/65 text-chrome/80 hover:border-white/35"
          }`}
        >
          <RotateCw size={11} className={autoRotate ? "animate-spin" : ""} style={{ animationDuration: "5s" }} />
          <span>Spin</span>
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset 3D view"
          className="flex min-h-9 items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/80 backdrop-blur-md transition hover:border-white/35 hover:text-white"
        >
          <RotateCcw size={11} />
        </button>
      </div>
    </div>
  );
}
