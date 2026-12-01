"use client";

import { useState } from "react";
import Image from "next/image";
import type { Character } from "@/data/characters";
import RobotCharacterWrapper from "@/components/three/Characters/RobotCharacterWrapper";
import { Box, Image as ImageIcon } from "lucide-react";

export default function CharacterVisual({
  character,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  default3D = true,
  imageOnly = false,
}: {
  character: Character;
  priority?: boolean;
  sizes?: string;
  default3D?: boolean;
  imageOnly?: boolean;
}) {
  const [viewMode, setViewMode] = useState<"3d" | "photo">(default3D && !imageOnly ? "3d" : "photo");
  const photoSrc = character.imagePath ?? `/characters/${character.slug}.png`;

  if (character.hasImage) {
    if (imageOnly) {
      return (
        <div className="relative h-full w-full flex items-center justify-center bg-gunmetal overflow-hidden">
          <Image
            src={photoSrc}
            alt={`${character.name} robotic unit by MASH VENTURES`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        </div>
      );
    }
    return (
      <div className="relative h-full w-full">
        {/* View Mode Toggle Pill */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-full bg-black/80 p-1 border border-white/10 backdrop-blur-md shadow-md">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setViewMode("3d");
            }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
              viewMode === "3d" ? "bg-mash-red text-white shadow-sm" : "text-chrome/70 hover:text-white"
            }`}
          >
            <Box size={11} />
            <span>3D View</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setViewMode("photo");
            }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
              viewMode === "photo" ? "bg-white text-black shadow-sm" : "text-chrome/70 hover:text-white"
            }`}
          >
            <ImageIcon size={11} />
            <span>Render</span>
          </button>
        </div>

        {viewMode === "3d" ? (
          <RobotCharacterWrapper slug={character.slug} />
        ) : (
          <div className="relative h-full w-full flex items-center justify-center bg-[#0d0e11] overflow-hidden">
            <Image
              src={photoSrc}
              alt={`${character.name} robotic unit by MASH VENTURES`}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-center transition duration-500 group-hover:scale-105"
            />
          </div>
        )}
      </div>
    );
  }

  const soon = !character.available;
  return (
    <div
      role="img"
      aria-label={soon ? `${character.name} — in development` : `${character.name} robotic unit silhouette`}
      className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-gunmetal via-charcoal to-charcoal"
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="animate-pulse-glow absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-mash-red/30 blur-3xl" />
      <div className="relative mb-20 flex flex-col items-center gap-3 text-center px-4">
        <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-chrome/70 font-tech">
          UNIT {character.unitId}
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-chrome/60 font-tech">
          {soon ? "In Development" : "Standby"}
        </p>
      </div>
    </div>
  );
}
