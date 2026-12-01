"use client";

import dynamic from "next/dynamic";

const TransformationCanvas = dynamic(
  () => import("./TransformationCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] sm:h-[480px] lg:h-[540px] w-full max-w-2xl flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-white/10 bg-charcoal/80 p-8 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-mash-red border-t-transparent" />
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-mash-red font-tech">
            System Boot Sequence
          </span>
          <span className="text-xs uppercase tracking-widest text-chrome/70 font-tech">
            Initializing robotic interface...
          </span>
        </div>
      </div>
    ),
  },
);

export default function HeroTransformationWrapper() {
  return <TransformationCanvas />;
}
