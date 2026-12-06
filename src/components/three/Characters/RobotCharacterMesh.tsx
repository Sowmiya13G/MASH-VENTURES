"use client";

import { BumblebeeDetailedModel } from "../BumblebeeDetailedModel";

/** Renders the flagship Bumblebee 3D model inside the fleet character viewer. */
export function RobotCharacterMesh({ slug, overclock = false }: { slug: string; overclock?: boolean }) {
  return (
    <group name={`unit-${slug}`}>
      <BumblebeeDetailedModel targetHeight={3.25} floorY={-1.82} overclock={overclock} />
    </group>
  );
}
