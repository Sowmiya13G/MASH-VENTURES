"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { Box, ImageIcon } from "lucide-react";

const HeroBumblebeeCanvas = dynamic(() => import("@/components/three/HeroBumblebeeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center bg-[#0a0a0c]/75">
      <div className="flex flex-col items-center gap-2 text-xs text-chrome/75">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-mash-red border-t-transparent motion-reduce:animate-none" />
        <span>Loading 3D rig</span>
      </div>
    </div>
  ),
});

export default function HeroVisualStage({ unitLabel }: { unitLabel: string }) {
  const [mode, setMode] = useState<"render" | "3d">("render");

  return (
    <div className="relative z-10 h-[50svh] w-full sm:h-[56svh] lg:absolute lg:inset-0 lg:h-full lg:w-full">
      {mode === "3d" ? (
        <div className="relative h-full w-full lg:ml-auto lg:w-[58%]">
          <HeroBumblebeeCanvas />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#0a0a0c] to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0c] to-transparent" />
        </div>
      ) : (
        <div className="hero-photo relative h-full w-full overflow-hidden">
          {/* Grounded spotlight render aligned to the right half so left copy sits over calm shadow */}
          <div className="relative h-full w-full lg:ml-auto lg:w-[54%]">
            <Image
              src="/event-mall.jpg"
              alt={unitLabel}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-[#0a0a0c] to-transparent lg:block"
            />
          </div>

          {/* Seamless edge melts into #0a0a0c canvas — zero rectangular cutoff */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[54%] bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/88 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/75 to-transparent"
          />
        </div>
      )}

      {/* Clean segmented stage switcher positioned clear of desktop bottom strip and WhatsApp FAB */}
      <div
        role="group"
        aria-label="Hero display mode"
        className="absolute bottom-4 right-4 z-30 flex items-center gap-1 rounded-lg border border-white/15 bg-[#111317]/90 p-1 backdrop-blur-md sm:right-8 lg:bottom-24"
      >
        <button
          type="button"
          onClick={() => setMode("render")}
          aria-pressed={mode === "render"}
          className={`flex min-h-8 items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-[background-color,color] duration-200 focus-visible:outline-offset-2 ${
            mode === "render" ? "bg-white text-[#0a0a0c]" : "text-chrome/70 hover:text-white"
          }`}
        >
          <ImageIcon size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>Photo</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("3d")}
          aria-pressed={mode === "3d"}
          className={`flex min-h-8 items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-[background-color,color] duration-200 focus-visible:outline-offset-2 ${
            mode === "3d" ? "bg-mash-red text-white" : "text-chrome/70 hover:text-white"
          }`}
        >
          <Box size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>3D 360°</span>
        </button>
      </div>
    </div>
  );
}
