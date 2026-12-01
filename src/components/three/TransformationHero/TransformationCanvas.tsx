"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Play, RotateCcw, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TransformationCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);
  const robotLayerRef = useRef<HTMLDivElement>(null);
  const carLayerRef = useRef<HTMLDivElement>(null);
  const scanBeamRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<number>(0);
  const manualOverrideRef = useRef<boolean>(false);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [uiProgress, setUiProgress] = useState(0);
  const [isTransforming, setIsTransforming] = useState(false);
  const [overclock, setOverclock] = useState(false);

  const applyTransformProgress = (p: number) => {
    progressRef.current = p;
    setUiProgress(p);

    if (robotLayerRef.current) {
      const clipBottom = (1 - p) * 100;
      robotLayerRef.current.style.clipPath = `inset(0% 0% ${clipBottom.toFixed(2)}% 0%)`;
      robotLayerRef.current.style.opacity = `${Math.min(1, p * 1.45 + 0.08)}`;
      robotLayerRef.current.style.transform = `scale(${(1.06 - p * 0.06).toFixed(4)})`;
    }

    if (carLayerRef.current) {
      carLayerRef.current.style.opacity = `${Math.max(0, 1 - p * 1.15)}`;
      carLayerRef.current.style.transform = `scale(${(1 + p * 0.08).toFixed(4)})`;
    }

    if (scanBeamRef.current) {
      const active = p > 0.03 && p < 0.97 ? 1 : 0;
      scanBeamRef.current.style.opacity = `${active}`;
      scanBeamRef.current.style.top = `${(p * 100).toFixed(2)}%`;
    }
  };

  const animateTo = (target: number, duration = 2.0) => {
    tweenRef.current?.kill();
    const state = { value: progressRef.current };
    setIsTransforming(true);
    tweenRef.current = gsap.to(state, {
      value: target,
      duration,
      ease: "power3.out",
      onUpdate: () => applyTransformProgress(state.value),
      onComplete: () => {
        applyTransformProgress(target);
        setIsTransforming(false);
      },
    });
  };

  // GSAP Entrance Transformation (Supercar -> Scan Reveal -> 001 Bumblebee) + ScrollTrigger Scrub
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        applyTransformProgress(1);
        return;
      }

      applyTransformProgress(0);
      const state = { value: 0 };
      setIsTransforming(true);
      tweenRef.current = gsap.to(state, {
        value: 1,
        duration: 2.2,
        delay: 0.5,
        ease: "power3.out",
        onUpdate: () => {
          if (manualOverrideRef.current) return;
          applyTransformProgress(state.value);
        },
        onComplete: () => {
          if (!manualOverrideRef.current) {
            applyTransformProgress(1);
          }
          setIsTransforming(false);
        },
      });

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (manualOverrideRef.current || self.progress < 0.06) return;
          const next = Math.max(0.55, 1 - self.progress * 0.45);
          applyTransformProgress(next);
        },
      });
    },
    { scope: containerRef },
  );

  // Subtle hardware-accelerated 3D pointer tilt (Desktop fine pointers only)
  useEffect(() => {
    const container = containerRef.current;
    const stage = stageTiltRef.current;
    if (!container || !stage) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rotYTo = gsap.quickTo(stage, "rotationY", { duration: 0.65, ease: "power3.out" });
    const rotXTo = gsap.quickTo(stage, "rotationX", { duration: 0.65, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotYTo(nx * 6);
      rotXTo(-ny * 4);
    };

    const onLeave = () => {
      rotYTo(0);
      rotXTo(0);
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      tweenRef.current?.kill();
    };
  }, []);

  const handleModeCar = () => {
    manualOverrideRef.current = true;
    animateTo(0, 1.3);
  };

  const handleModeRobot = () => {
    manualOverrideRef.current = true;
    animateTo(1, 1.3);
  };

  const handleReplay = () => {
    manualOverrideRef.current = true;
    tweenRef.current?.kill();
    applyTransformProgress(0);
    setTimeout(() => animateTo(1, 2.2), 160);
  };

  const handleSliderChange = (val: number) => {
    manualOverrideRef.current = true;
    tweenRef.current?.kill();
    setIsTransforming(false);
    applyTransformProgress(val);
  };

  const getStatusText = () => {
    if (isTransforming) {
      if (uiProgress < 0.4) return "UNCOUPLING";
      if (uiProgress < 0.78) return "TRANSFORMING";
      return "ONLINE";
    }
    if (uiProgress <= 0.1) return "ALT MODE";
    if (uiProgress >= 0.9) return "OPERATIONAL";
    return "MORPHTRACK";
  };

  return (
    <div
      ref={containerRef}
      style={{ perspective: "1200px" }}
      className="relative h-full w-full min-h-[380px] sm:min-h-[460px] lg:min-h-svh select-none overflow-hidden"
    >
      {/* Top-right Nothing-style Telemetry Status Pill */}
      <div className="pointer-events-none absolute top-2 lg:top-24 right-4 sm:right-6 lg:right-8 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-chrome/85 backdrop-blur-md font-tech">
        <span className="h-1.5 w-1.5 rounded-full bg-mash-red animate-pulse" aria-hidden="true" />
        <span>001 // BUMBLEBEE</span>
        <span className="text-white/25">|</span>
        <span className="text-mash-red font-mono">{getStatusText()}</span>
      </div>

      {/* Seamless Dark Studio Transform Stage */}
      <div
        ref={stageTiltRef}
        className="relative h-full w-full flex items-center justify-center lg:justify-end lg:pr-12 xl:pr-20 will-change-transform"
      >
        <div className="relative h-full w-full max-w-[500px] sm:max-w-[580px] lg:h-[82vh] lg:max-h-[760px] lg:w-[48vw] lg:max-w-[700px] overflow-hidden">
          {/* Dynamic Reactor Glow Backdrop */}
          <div
            className={`pointer-events-none absolute inset-12 rounded-full blur-[95px] transition-all duration-700 ${
              overclock
                ? "bg-gradient-to-tr from-cyber-cyan/35 via-cyber-gold/25 to-mash-red/30 scale-110"
                : "bg-gradient-to-tr from-mash-red/20 via-cyber-gold/15 to-cyber-cyan/15"
            }`}
            aria-hidden="true"
          />

          {/* Layer 1: Sleek Alt-Mode Supercar Studio Render */}
          <div ref={carLayerRef} className="absolute inset-0 will-change-transform">
            <Image
              src="/supercar-hero.jpg"
              alt="MASH VENTURES Unit 001 Alt-Mode Supercar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-contain object-center"
            />
          </div>

          {/* Layer 2: Sculpted 001 (Bumblebee) Humanoid Studio Render */}
          <div
            ref={robotLayerRef}
            style={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.08 }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/hero-robot.jpg"
              alt="MASH VENTURES Unit 001 (Bumblebee) Humanoid Robot"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className={`object-contain object-center transition duration-500 ${
                overclock ? "brightness-115 contrast-105 saturate-115" : ""
              }`}
            />
          </div>

          {/* Holographic Mechanical Scanline Sweeping During Transform */}
          <div
            ref={scanBeamRef}
            style={{ opacity: 0, top: "0%" }}
            className="pointer-events-none absolute inset-x-0 z-10 h-1 -translate-y-1/2 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent shadow-[0_0_24px_4px_rgba(0,210,255,0.85)]"
            aria-hidden="true"
          />

          {/* Soft Obsidian Perimeter Mask so Studio Frame Melts Into Page Background */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 76% at 50% 48%, transparent 45%, rgba(11,12,14,0.72) 82%, #0b0c0e 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Minimal Floating Hardware Control Pill Dock (Clear of WhatsApp FAB) */}
      <div className="absolute bottom-3 sm:bottom-6 lg:bottom-8 left-3 sm:left-1/2 sm:-translate-x-1/2 right-20 sm:right-auto z-30 flex items-center justify-between sm:justify-center gap-2 sm:gap-3 rounded-full border border-white/15 bg-black/75 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-1 rounded-full bg-white/5 p-0.5">
          <button
            type="button"
            onClick={handleModeCar}
            className={`rounded-full px-2.5 sm:px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
              uiProgress <= 0.1 ? "bg-white text-black" : "text-chrome/80 hover:text-white"
            }`}
          >
            Supercar
          </button>
          <button
            type="button"
            onClick={handleModeRobot}
            className={`rounded-full px-2.5 sm:px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
              uiProgress >= 0.9 ? "bg-white text-black" : "text-chrome/80 hover:text-white"
            }`}
          >
            Robot
          </button>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={uiProgress}
          onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
          className="h-1 w-14 sm:w-28 cursor-pointer appearance-none rounded-full bg-white/20 accent-mash-red"
          aria-label="Transformation scrub control"
        />

        <button
          type="button"
          onClick={handleReplay}
          className="flex items-center gap-1 rounded-full bg-mash-red px-2.5 sm:px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white transition hover:brightness-110 active:scale-95 font-tech"
          title="Replay Transformation"
        >
          {isTransforming ? <RotateCcw size={11} className="animate-spin" /> : <Play size={11} />}
          <span className="hidden sm:inline">Replay</span>
        </button>

        <button
          type="button"
          onClick={() => setOverclock(!overclock)}
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition font-tech ${
            overclock
              ? "bg-cyber-cyan/25 text-cyber-cyan border border-cyber-cyan/50"
              : "bg-white/10 text-chrome/75 hover:bg-white/20"
          }`}
          title="Boost Reactor Optics"
          aria-label="Boost Reactor Optics"
        >
          <Zap size={11} className={overclock ? "text-cyber-cyan" : ""} />
          <span className="hidden sm:inline">Optics</span>
        </button>
      </div>
    </div>
  );
}
