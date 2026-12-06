"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { BumblebeeDetailedModel } from "./BumblebeeDetailedModel";
import { FleetModel, MODEL_URLS } from "./FleetModel";

/** Slow showcase turntable with a gentle pointer-led tilt. Frame-rate independent, delta clamped. */
function Turntable({ spin, children }: { spin: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const tilt = useRef({ x: 0, y: 0 });

  useFrame((state, rawDelta) => {
    const g = ref.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const k = 1 - Math.exp(-3 * delta);
    if (spin) g.rotation.y += delta * 0.32;
    tilt.current.x += (state.pointer.y * -0.06 - tilt.current.x) * k;
    tilt.current.y += (state.pointer.x * 0.18 - tilt.current.y) * k;
    g.rotation.x = tilt.current.x;
    g.position.x = tilt.current.y * 0.6;
  });

  return (
    <group ref={ref} rotation={[0, -0.5, 0]}>
      {children}
    </group>
  );
}

/**
 * Hero background: the licensed unit 001 model turning slowly behind the headline.
 * Non-interactive (pointer events pass through to the text and buttons); the pointer is read
 * from the document so the tilt still follows the cursor. Stops rendering offscreen or in a hidden tab.
 */
export default function HeroModelBackdrop({
  distance = 9.6,
  slug = "bumblebee",
}: {
  distance?: number;
  slug?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [spin, setSpin] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>([1, 1]);
  const [source, setSource] = useState<HTMLElement | undefined>(undefined);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    queueMicrotask(() => {
      onVis();
      setSpin(!reduce.matches);
      setDpr([1, window.innerWidth < 768 ? 1 : 1.5]);
      setSource(document.body);
    });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0">
      {source && (
        <Canvas
          frameloop={onScreen && !tabHidden ? "always" : "never"}
          dpr={dpr}
          eventSource={source}
          eventPrefix="client"
          camera={{ position: [0, 0.1, distance], fov: 34 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.15;
          }}
        >
          <Environment resolution={64} frames={1}>
            <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 6, 4]} scale={[10, 3, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={2.6} color="#c90010" position={[-6, 2, -2]} scale={[6, 6, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={1.6} color="#00e5ff" position={[6, 1, -2]} scale={[6, 5, 1]} target={[0, 0, 0]} />
          </Environment>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 7, 5]} intensity={2.4} />
          <directionalLight position={[-6, 3, -4]} intensity={2.2} color="#c90010" />

          <Suspense fallback={null}>
            <Turntable spin={spin}>
              {MODEL_URLS[slug] ? (
                <FleetModel url={MODEL_URLS[slug]} targetHeight={3.6} floorY={-1.8} />
              ) : (
                <BumblebeeDetailedModel targetHeight={3.6} floorY={-1.8} trackPointer={false} />
              )}
            </Turntable>
            <ContactShadows position={[0, -1.8, 0]} opacity={0.55} scale={7} blur={2.6} far={3} frames={1} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
