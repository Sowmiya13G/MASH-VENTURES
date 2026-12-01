"use client";

import dynamic from "next/dynamic";

const TransformationCanvas = dynamic(() => import("./TransformationCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[400px] sm:min-h-[480px] lg:min-h-svh w-full items-center justify-center bg-transparent">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-mash-red border-t-transparent" />
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-chrome/70 font-tech">
          LOADING 001 // 3D BUMBLEBEE
        </span>
      </div>
    </div>
  ),
});

export default function HeroTransformationWrapper() {
  return <TransformationCanvas />;
}
