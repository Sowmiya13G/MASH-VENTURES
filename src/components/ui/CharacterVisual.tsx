import type { Character } from "@/data/characters";
import UnitIllustration from "@/components/ui/UnitIllustration";
import FleetCardModel from "@/components/sections/FleetCardModel";

/**
 * Unit on its blueprint sheet. Units with a licensed 3D model turn live on the sheet;
 * every other unit shows its line drawing.
 */
export default function CharacterVisual({ character }: { character: Character }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 p-4 sm:p-6">
        <UnitIllustration
          unitId={character.unitId}
          figure={!character.hasImage}
          note={character.hasImage ? (character.available ? "LIVE IN 3D" : "WORKSHOP / 3D") : character.available ? "FRONT ELEVATION" : "IN DESIGN"}
          label={
            character.hasImage
              ? `Unit ${character.unitId} turning in 3D`
              : `Concept drawing of unit ${character.unitId}${character.available ? "" : ", in development"}`
          }
        />
      </div>
      {character.hasImage && <FleetCardModel slug={character.slug} />}
    </div>
  );
}
