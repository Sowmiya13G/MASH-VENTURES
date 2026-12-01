"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { RotateCcw, RotateCw, Zap } from "lucide-react";
import { BumblebeeDetailedModel } from "../BumblebeeDetailedModel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroStageContentProps {
  autoRotate: boolean;
  overclock: boolean;
  scrollYawRef: React.RefObject<number>;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}

function HeroStageContent({ autoRotate, overclock, scrollYawRef, controlsRef }: HeroStageContentProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const turntableRef = useRef<THREE.Group>(null);
  const { size } = useThree();

  // Offset right on wide desktop viewports so the hero typography remains clean and unobstructed
  const isDesktop = size.width >= 1024;
  const stageX = isDesktop ? 1.7 : 0;
  const stageY = isDesktop ? 0.08 : 0.05;
  const stageScale = isDesktop ? 0.88 : size.width >= 640 ? 0.84 : 0.78;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (outerRingRef.current) outerRingRef.current.rotation.z = t * 0.28;
    if (innerRingRef.current) innerRingRef.current.rotation.z = -t * 0.42;

    if (turntableRef.current) {
      const targetYaw = scrollYawRef.current ?? 0;
      turntableRef.current.rotation.y += (targetYaw - turntableRef.current.rotation.y) * (1 - Math.exp(-6.0 * delta));
    }
  });

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[isDesktop ? 0.95 : 0.45, 0.25, isDesktop ? 6.45 : 6.1]}
        fov={37}
      />
      <OrbitControls
        ref={controlsRef}
        target={[isDesktop ? 0.95 : 0, 0.02, 0]}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 1.95}
        autoRotate={autoRotate}
        autoRotateSpeed={1.15}
        dampingFactor={0.05}
        enableDamping={true}
      />

      {/* Procedural Studio IBL Reflections baked once for fast startup & 60-120fps */}
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[0, 6, 4]} scale={[12, 3.5, 1]} target={[stageX, 0, 0]} />
        <Lightformer form="rect" intensity={2.8} color="#c90010" position={[-6, 2, -2]} scale={[6, 6, 1]} target={[stageX, 0, 0]} />
        <Lightformer form="rect" intensity={2.3} color="#00e5ff" position={[6, 1, -2]} scale={[6, 5, 1]} target={[stageX, 0, 0]} />
        <Lightformer form="ring" intensity={1.6} color="#f59e0b" position={[0, 4, -5]} scale={4} target={[stageX, 0, 0]} />
      </Environment>

      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={2.8} color="#ffffff" />
      <directionalLight position={[-6, 4, -4]} intensity={2.6} color="#c90010" />
      <directionalLight position={[5, -2, -3]} intensity={2.1} color="#00e5ff" />
      <pointLight position={[stageX, 3.5, 3]} intensity={2.2} color="#f59e0b" />

      <group position={[stageX, stageY, 0]} scale={stageScale}>
        <group ref={turntableRef}>
          <BumblebeeDetailedModel targetHeight={3.25} floorY={-1.62} overclock={overclock} />
        </group>

        {/* Architectural Studio Pedestal */}
        <group position={[0, -1.66, 0]}>
          <mesh position={[0, -0.09, 0]}>
            <cylinderGeometry args={[1.65, 1.85, 0.16, 48]} />
            <meshStandardMaterial color="#090a0d" metalness={0.92} roughness={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
            <torusGeometry args={[1.64, 0.014, 12, 64]} />
            <meshBasicMaterial color="#c90010" />
          </mesh>
          <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
            <torusGeometry args={[2.02, 0.01, 12, 64]} />
            <meshBasicMaterial color="#00e5ff" transparent opacity={0.5} />
          </mesh>
          <mesh ref={innerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
            <torusGeometry args={[1.25, 0.01, 12, 48]} />
            <meshBasicMaterial color="#f59e0b" transparent opacity={0.45} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
            <circleGeometry args={[3.4, 36]} />
            <meshBasicMaterial color="#000000" transparent opacity={0.65} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function TransformationCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const scrollYawRef = useRef<number>(0);

  const [autoRotate, setAutoRotate] = useState(true);
  const [overclock, setOverclock] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(false);

  // GSAP Entrance & ScrollTrigger Choreography on 3D Stage
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const entrance = { yaw: -0.45 };
      gsap.to(entrance, {
        yaw: 0.15,
        duration: 2.4,
        ease: "power3.out",
        onUpdate: () => {
          scrollYawRef.current = entrance.yaw;
        },
      });

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollYawRef.current = 0.15 + self.progress * 0.85;
        },
      });
    },
    { scope: containerRef },
  );

  // Zero-Waste: Pause render loop when scrolled offscreen or tab hidden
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

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full min-h-[400px] sm:min-h-[480px] lg:min-h-svh select-none touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden"
    >
      {/* Top-right Nothing-style Telemetry Status Pill */}
      <div className="pointer-events-none absolute top-2 lg:top-24 right-4 sm:right-6 lg:right-8 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-chrome/85 backdrop-blur-md font-tech">
        <span className="h-1.5 w-1.5 rounded-full bg-mash-red animate-pulse" aria-hidden="true" />
        <span>001 // BUMBLEBEE</span>
        <span className="text-white/25">|</span>
        <span className="text-mash-red font-mono">3D LIVE</span>
      </div>

      {/* Seamless Full-Bleed Detailed 3D Transformer Canvas */}
      {isVisible && !isHidden && (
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
          <HeroStageContent
            autoRotate={autoRotate}
            overclock={overclock}
            scrollYawRef={scrollYawRef}
            controlsRef={controlsRef}
          />
        </Canvas>
      )}

      {/* Subtle Orbit Hint (Desktop) */}
      <div className="pointer-events-none hidden lg:flex absolute bottom-8 right-24 z-20 items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-chrome/70 backdrop-blur-md font-tech">
        <RotateCw size={11} className="text-mash-red" />
        <span>Drag 360° Rotate</span>
      </div>

      {/* Minimal Floating Hardware Control Pill Dock (Clear of WhatsApp FAB) */}
      <div className="absolute bottom-3 sm:bottom-6 lg:bottom-8 left-3 sm:left-1/2 sm:-translate-x-1/2 right-20 sm:right-auto z-30 flex items-center justify-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-xl shadow-2xl">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
            autoRotate ? "bg-mash-red text-white" : "bg-white/10 text-chrome/80 hover:bg-white/20"
          }`}
        >
          <RotateCw size={11} className={autoRotate ? "animate-spin" : ""} style={{ animationDuration: "5s" }} />
          <span>360° Spin</span>
        </button>

        <button
          type="button"
          onClick={() => setOverclock((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
            overclock
              ? "bg-cyber-cyan/25 text-cyber-cyan border border-cyber-cyan/50"
              : "bg-white/10 text-chrome/80 hover:bg-white/20"
          }`}
          title="Boost Reactor Optics"
        >
          <Zap size={11} className={overclock ? "text-cyber-cyan" : ""} />
          <span>Optics</span>
        </button>

        <button
          type="button"
          onClick={handleResetView}
          className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-chrome/80 transition hover:bg-white/20 hover:text-white font-tech"
          title="Reset 3D camera"
        >
          <RotateCcw size={11} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
