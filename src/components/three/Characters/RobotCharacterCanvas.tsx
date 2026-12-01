"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { RobotCharacterMesh } from "./RobotCharacterMesh";
import { RotateCcw, RotateCw, Zap } from "lucide-react";

interface RobotCharacterCanvasProps {
  slug: string;
}

export default function RobotCharacterCanvas({ slug }: RobotCharacterCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [overclock, setOverclock] = useState(false);

  // Pause rendering when scrolled out of viewport or tab is hidden
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisibility = () => setIsHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const handleResetView = () => {
    controlsRef.current?.reset();
  };

  const mobileDpr = typeof window !== "undefined" && window.innerWidth < 768 ? 1.0 : 1.5;
  const active = isVisible && !isHidden;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none touch-pan-y cursor-grab active:cursor-grabbing bg-gradient-to-b from-white/[0.04] via-charcoal to-black rounded-2xl overflow-hidden"
    >
      {active && (
        <Canvas
          dpr={[1, mobileDpr]}
          gl={{
            powerPreference: "high-performance",
            antialias: true,
            alpha: true,
          }}
          onCreated={({ gl, scene }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.25;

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
          <PerspectiveCamera makeDefault position={[0.9, 0.45, 5.2]} fov={39} />
          <OrbitControls
            ref={controlsRef}
            target={[0, -0.05, 0]}
            enablePan={false}
            enableZoom={true}
            minDistance={3.0}
            maxDistance={7.8}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 1.95}
            autoRotate={autoRotate}
            autoRotateSpeed={1.2}
            dampingFactor={0.05}
            enableDamping={true}
          />

          {/* Procedural Studio IBL Reflections baked once for metallic clearcoat */}
          <Environment resolution={64} frames={1}>
            <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 5, 4]} scale={[8, 3, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={2.6} color="#c90010" position={[-5, 2, -2]} scale={[5, 6, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={2.0} color="#00e5ff" position={[5, 1, -2]} scale={[5, 5, 1]} target={[0, 0, 0]} />
            <Lightformer form="ring" intensity={1.4} color="#f59e0b" position={[0, 4, -4]} scale={4} target={[0, 0, 0]} />
          </Environment>

          <ambientLight intensity={0.85} />
          <directionalLight position={[5, 7, 5]} intensity={2.5} color="#ffffff" />
          <directionalLight position={[-5, 4, -4]} intensity={2.8} color="#c90010" />
          <directionalLight position={[4, -2, -3]} intensity={1.8} color="#00e5ff" />

          <RobotCharacterMesh slug={slug} overclock={overclock} />

          {/* Holographic Cyber Pedestal */}
          <group position={[0, -1.9, 0]}>
            <mesh position={[0, -0.1, 0]}>
              <cylinderGeometry args={[1.65, 1.85, 0.16, 40]} />
              <meshStandardMaterial color="#0b0d11" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
              <torusGeometry args={[1.7, 0.03, 14, 48]} />
              <meshBasicMaterial color="#c90010" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <torusGeometry args={[2.02, 0.014, 14, 48]} />
              <meshBasicMaterial color="#00e5ff" transparent opacity={0.6} />
            </mesh>
          </group>
        </Canvas>
      )}

      {/* Minimal 3D Inspection Controls */}
      <div className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setAutoRotate((v) => !v);
            }}
            aria-label={autoRotate ? "Pause auto-rotation" : "Enable auto-rotation"}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border transition font-tech ${
              autoRotate
                ? "border-mash-red/60 bg-mash-red/20 text-white"
                : "border-white/15 bg-black/75 text-chrome/70 hover:text-white"
            }`}
          >
            <RotateCw size={11} className={autoRotate ? "animate-spin text-mash-red" : ""} style={{ animationDuration: "5s" }} />
            <span>{autoRotate ? "360° Spin" : "Paused"}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setOverclock((v) => !v);
            }}
            aria-label="Toggle optic boost"
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border transition font-tech ${
              overclock
                ? "border-cyber-cyan/60 bg-cyber-cyan/20 text-cyber-cyan"
                : "border-white/15 bg-black/75 text-chrome/70 hover:text-white"
            }`}
          >
            <Zap size={11} />
            <span>Optics</span>
          </button>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleResetView();
          }}
          aria-label="Reset camera angle"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-chrome/70 backdrop-blur-md transition hover:text-white font-tech"
        >
          <RotateCcw size={10} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
