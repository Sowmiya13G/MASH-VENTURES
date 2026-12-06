"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Product-shoot lighting shared by every robot scene.
 * Metal reflects its surroundings, so the environment carries most of the light:
 * soft key and fill panels in front, a softbox overhead, red/blue rim strips behind
 * (brand accents on the edges) and a faint floor bounce. Baked once (frames=1).
 */
export function StudioLights() {
  return (
    <>
      <Environment resolution={256} frames={1}>
        {/* key: large soft panel, front-left, slightly warm */}
        <Lightformer form="rect" intensity={3.2} color="#fff4e6" position={[-4, 2.5, 6]} scale={[5, 7, 1]} target={[0, 0.5, 0]} />
        {/* fill: narrower, front-right, cooler and dimmer so form still reads */}
        <Lightformer form="rect" intensity={1.4} color="#e8f0ff" position={[5, 1, 5]} scale={[3, 6, 1]} target={[0, 0.5, 0]} />
        {/* overhead softbox: highlights shoulders, helmets and armour tops */}
        <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[0, 7, 1]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
        {/* rim strips behind: separate the silhouette from the dark page */}
        <Lightformer form="rect" intensity={4} color="#ff2a36" position={[-5, 2, -5]} scale={[1.2, 9, 1]} target={[0, 1, 0]} />
        <Lightformer form="rect" intensity={3} color="#3fb8ff" position={[5, 2, -5]} scale={[1.2, 9, 1]} target={[0, 1, 0]} />
        {/* floor bounce: lifts the undersides of arms and chest plates */}
        <Lightformer form="rect" intensity={0.6} color="#ffffff" position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 6, 1]} />
      </Environment>

      <hemisphereLight args={["#dfe7ff", "#1a1412", 0.55]} />
      {/* real key light so non-metal parts and painted panels get shape too */}
      <directionalLight position={[-4, 6, 6]} intensity={2.2} color="#fff1e0" />
      <directionalLight position={[5, 3, 4]} intensity={0.7} color="#dce8ff" />
      {/* rim lights from behind */}
      <directionalLight position={[-5, 4, -6]} intensity={2.4} color="#ff2a36" />
      <directionalLight position={[5, 4, -6]} intensity={1.8} color="#3fb8ff" />
    </>
  );
}
