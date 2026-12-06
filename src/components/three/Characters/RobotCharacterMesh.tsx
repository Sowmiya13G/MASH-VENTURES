"use client";

import { BumblebeeDetailedModel } from "../BumblebeeDetailedModel";
import { FleetModel, MODEL_URLS } from "../FleetModel";

/** Renders a unit's 3D model in the fleet viewer: Bumblebee's rig, or the shared GLB viewer for the rest. */
export function RobotCharacterMesh({ slug, overclock = false }: { slug: string; overclock?: boolean }) {
  return (
    <group name={`unit-${slug}`}>
      {MODEL_URLS[slug] ? (
        <FleetModel url={MODEL_URLS[slug]} targetHeight={3.25} floorY={-1.82} />
      ) : (
        <BumblebeeDetailedModel targetHeight={3.25} floorY={-1.82} overclock={overclock} />
      )}
    </group>
  );
}
