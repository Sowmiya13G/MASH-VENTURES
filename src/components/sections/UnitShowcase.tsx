"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MousePointer2, RotateCw } from "lucide-react";
import { flagship } from "@/data/characters";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import UnitIllustration from "@/components/ui/UnitIllustration";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const UnitStage = dynamic(() => import("@/components/three/UnitStage"), {
  ssr: false,
  loading: () => <StageSkeleton />,
});

function StageSkeleton() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="h-[55%] w-[22%] animate-pulse rounded-[40%_40%_12%_12%] bg-white/[0.04] motion-reduce:animate-none" />
    </div>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const grid =
  "bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:28px_28px]";

export default function UnitShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const assemblyRef = useRef(1);
  const yawRef = useRef(-0.6);

  const [webglState, setWebglState] = useState<"pending" | "gl" | "none">("pending");
  const [interactive, setInteractive] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    const supported = hasWebGL();
    queueMicrotask(() => {
      setWebglState(supported ? "gl" : "none");
      setInteractive(fine);
    });
  }, []);

  // Scroll writes the model's power-up and yaw; the stage's useFrame damps toward them.
  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;

      const write = (p: number) => {
        assemblyRef.current = 1 - p;
        yawRef.current = -0.6 + p * 0.95;
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => write(1));
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 60%",
          end: "70% bottom",
          scrub: 0.6,
          onUpdate: (self) => write(self.progress),
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        ScrollTrigger.create({
          trigger: stage,
          start: "top 90%",
          end: "center 45%",
          scrub: 0.6,
          onUpdate: (self) => write(self.progress),
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="unit"
      aria-labelledby="unit-title"
      className="relative overflow-x-clip border-t border-white/10 bg-[#08090b] lg:h-[190svh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden">
        {/* Header: above the stage on phones/tablets, laid over it on desktop */}
        <div
          className={`${container} relative z-10 pt-16 sm:pt-20 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:pt-28`}
        >
          <p data-scramble className="font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
            Unit {flagship.unitId} / Live now
          </p>
          <h2 data-reveal="lines" id="unit-title" className="h-display mt-3 max-w-md text-4xl sm:text-5xl lg:text-6xl">
            Built to hold a venue floor
          </h2>
        </div>

        {/* Stage */}
        <div className={`${container} mt-8 lg:absolute lg:inset-0 lg:mt-0 lg:max-w-none lg:px-0`}>
          <div
            ref={stageRef}
            className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c0f] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:rounded-none lg:border-0 ${grid}`}
          >
            {/* giant unit number behind the model */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
              <span
                data-parallax="14"
                data-chars
                className="h-display select-none text-[clamp(11rem,38vw,34rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.07)]"
              >
                {flagship.unitId}
              </span>
            </div>

            {webglState === "gl" ? (
              <div
                role="img"
                aria-label={`Interactive 3D model of MASH unit ${flagship.unitId}, ${flagship.displayName}`}
                className="absolute inset-0 lg:inset-x-[18%]"
              >
                <UnitStage
                  assemblyRef={assemblyRef}
                  yawRef={yawRef}
                  interactive={interactive}
                  autoRotate={autoRotate}
                />
              </div>
            ) : webglState === "pending" ? (
              <StageSkeleton />
            ) : (
              <div className="absolute inset-0 p-8">
                <UnitIllustration unitId={flagship.unitId} label={`Line drawing of unit ${flagship.unitId}`} />
              </div>
            )}

            {/* desktop scrims so overlaid copy stays readable */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-56 bg-gradient-to-b from-[#08090b] to-transparent lg:block" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-72 bg-gradient-to-t from-[#08090b] via-[#08090b]/80 to-transparent lg:block" />

            {/* curtain: wipes up to reveal the stage */}
            <div aria-hidden="true" data-wipe className="pointer-events-none absolute inset-0 z-20 origin-top scale-y-0 bg-[#08090b]" />

            {/* stage furniture */}
            <span data-scramble className="pointer-events-none absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-chrome/45 lg:hidden">
              Front elevation
            </span>
            {webglState === "gl" && (
              <div className="absolute right-4 top-4 z-10 flex items-center gap-3 lg:right-8 lg:top-28">
                {interactive && (
                  <span className="pointer-events-none hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chrome/50 lg:flex">
                    <MousePointer2 size={12} strokeWidth={1.6} aria-hidden="true" /> Drag to rotate
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  aria-pressed={autoRotate}
                  className={`flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium backdrop-blur-md transition-[background-color,border-color,color] duration-200 ${
                    autoRotate
                      ? "border-mash-red/60 bg-mash-red/85 text-white"
                      : "border-white/15 bg-[#111317]/80 text-chrome/80 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <RotateCw
                    size={12}
                    strokeWidth={1.6}
                    className={autoRotate ? "animate-spin motion-reduce:animate-none" : ""}
                    style={{ animationDuration: "5s" }}
                    aria-hidden="true"
                  />
                  Auto spin
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer: what the unit does + actions */}
        <div
          className={`${container} relative z-10 pb-16 pt-8 sm:pb-20 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-12 lg:pt-0`}
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <ol data-reveal="up" className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:max-w-3xl lg:border-0 lg:bg-transparent">
              {flagship.highlights.map((h, i) => (
                <li key={h} className="bg-[#0b0c0f] p-4 sm:p-5 lg:border-t lg:border-white/15 lg:bg-transparent lg:px-0 lg:pr-8">
                  <span className="font-mono text-[11px] text-mash-red">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 text-sm font-medium text-white sm:text-base">{h}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-3 sm:flex-row lg:pointer-events-auto">
              <span data-magnetic className="inline-flex w-full sm:w-auto">
                <Link href={`/contact?character=${flagship.slug}#book`} className={`${btnPrimary} w-full sm:w-auto`}>
                  Book unit {flagship.unitId}
                </Link>
              </span>
              <span data-magnetic className="inline-flex w-full sm:w-auto">
                <Link href={`/characters/${flagship.slug}`} className={`${btnGhost} w-full bg-[#08090b]/60 backdrop-blur-sm sm:w-auto`}>
                  Unit {flagship.unitId} details
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
