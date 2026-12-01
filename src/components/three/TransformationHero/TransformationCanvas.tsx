"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TransformationScene } from "./TransformationScene";
import { Zap, RotateCw, Shield, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TransformationCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const manualOverrideRef = useRef<boolean>(false);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [uiProgress, setUiProgress] = useState(0);
  const [isTransforming, setIsTransforming] = useState(false);
  const [overclock, setOverclock] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(false);

  const animateTo = (target: number, duration = 2.4) => {
    tweenRef.current?.kill();
    const state = { value: progressRef.current };
    setIsTransforming(true);
    tweenRef.current = gsap.to(state, {
      value: target,
      duration,
      ease: "power3.out",
      onUpdate: () => {
        progressRef.current = state.value;
        setUiProgress(state.value);
      },
      onComplete: () => {
        progressRef.current = target;
        setUiProgress(target);
        setIsTransforming(false);
      },
    });
  };

  // GSAP Entrance Sequence + ScrollTrigger Choreography
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        progressRef.current = 1;
        setUiProgress(1);
        return;
      }

      const state = { value: 0 };
      setIsTransforming(true);
      tweenRef.current = gsap.to(state, {
        value: 1,
        duration: 2.6,
        delay: 0.9,
        ease: "power3.out",
        onUpdate: () => {
          if (manualOverrideRef.current) return;
          progressRef.current = state.value;
          setUiProgress(state.value);
        },
        onComplete: () => {
          if (!manualOverrideRef.current) {
            progressRef.current = 1;
            setUiProgress(1);
          }
          setIsTransforming(false);
        },
      });

      // Scroll-linked subtle return/scrub when visitor scrolls past the hero
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (manualOverrideRef.current || self.progress < 0.05) return;
          const next = THREE.MathUtils.clamp(1 - self.progress * 0.35, 0.65, 1);
          progressRef.current = next;
          setUiProgress(next);
        },
      });
    },
    { scope: containerRef },
  );

  // Zero-Waste: Pause render loop when scrolled offscreen or tab hidden
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisibility = () => setIsHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      tweenRef.current?.kill();
    };
  }, []);

  const handleModeCar = () => {
    manualOverrideRef.current = true;
    animateTo(0, 1.4);
  };

  const handleModeRobot = () => {
    manualOverrideRef.current = true;
    animateTo(1, 1.4);
  };

  const handleReplay = () => {
    manualOverrideRef.current = true;
    tweenRef.current?.kill();
    progressRef.current = 0;
    setUiProgress(0);
    setTimeout(() => animateTo(1, 2.5), 180);
  };

  const handleSliderChange = (val: number) => {
    manualOverrideRef.current = true;
    tweenRef.current?.kill();
    setIsTransforming(false);
    progressRef.current = val;
    setUiProgress(val);
  };

  const getStatusText = () => {
    if (isTransforming) {
      if (uiProgress < 0.4) return "UNCOUPLING CHASSIS";
      if (uiProgress < 0.75) return "DEPLOYING HYDRAULICS";
      return "CALIBRATING OPTICS";
    }
    if (uiProgress <= 0.1) return "SUPERCAR // STANDBY";
    if (uiProgress >= 0.9) return "UNIT 001 // OPERATIONAL";
    return "TRANSFORMATION PHASE";
  };

  const mobileDpr = typeof window !== "undefined" && window.innerWidth < 768 ? 1.0 : 1.5;

  return (
    <div
      ref={containerRef}
      className="relative flex h-[430px] sm:h-[500px] lg:h-[550px] w-full max-w-2xl flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] via-charcoal/90 to-black/95 p-3 sm:p-5 shadow-2xl backdrop-blur-md overflow-hidden select-none touch-pan-y"
    >
      {/* Top Cybernetic Status Bar */}
      <div className="absolute top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5 sm:pb-3 text-[9px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest uppercase font-tech">
        <div className="flex items-center gap-1.5 sm:gap-2 text-chrome/80 min-w-0">
          <Shield size={13} className="text-mash-red shrink-0" />
          <span className="truncate">UNIT 001 // BUMBLEBEE</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-mash-red animate-ping" />
          <span className="text-mash-red font-mono font-bold tracking-wider text-[9px] sm:text-[11px]">
            {getStatusText()}
          </span>
        </div>
      </div>

      {/* 3D WebGL Canvas Stage */}
      <div className="relative flex-1 w-full min-h-0 pt-6 cursor-grab active:cursor-grabbing">
        {isVisible && !isHidden && (
          <Canvas
            dpr={[1, mobileDpr]}
            gl={{
              powerPreference: "high-performance",
              antialias: true,
              alpha: true,
            }}
            onCreated={({ gl, scene }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.25;

              return () => {
                scene.traverse((obj) => {
                  if ((obj as THREE.Mesh).isMesh) {
                    const m = obj as THREE.Mesh;
                    m.geometry?.dispose();
                    if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
                    else m.material?.dispose();
                  }
                });
                gl.dispose();
                gl.forceContextLoss();
              };
            }}
          >
            <TransformationScene progressRef={progressRef} overclock={overclock} />
          </Canvas>
        )}

        <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-chrome/75 backdrop-blur-md border border-white/10 flex items-center gap-1.5 font-tech">
          <RotateCw size={11} className="animate-spin text-mash-red" style={{ animationDuration: "6s" }} />
          <span>360° Drag Orbit</span>
        </div>
      </div>

      {/* Interactive Controls & Scrubbing Interface */}
      <div className="relative z-10 mt-auto w-full max-w-xl rounded-xl sm:rounded-2xl border border-white/10 bg-black/80 p-2.5 sm:p-3.5 backdrop-blur-xl shadow-lg">
        <div className="mb-2 sm:mb-3 flex flex-col gap-1 sm:gap-1.5">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-bold tracking-widest text-chrome/70 uppercase font-tech">
            <span>0% Supercar</span>
            <span className="font-mono text-mash-red">{Math.round(uiProgress * 100)}% Deployed</span>
            <span>100% Robot</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={uiProgress}
            onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-mash-red transition hover:bg-white/30"
            aria-label="Mechanical transformation progress scrubber"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pt-1 border-t border-white/10">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={handleModeCar}
              className={`rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition font-tech ${
                uiProgress <= 0.1 ? "bg-white text-black shadow-md" : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              Supercar
            </button>
            <button
              type="button"
              onClick={handleModeRobot}
              className={`rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition font-tech ${
                uiProgress >= 0.9 ? "bg-white text-black shadow-md" : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              Robot
            </button>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="flex items-center gap-1 sm:gap-1.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-mash-red to-mash-red-dark px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white shadow-[0_0_24px_rgba(201,0,16,0.5)] transition hover:brightness-110 active:scale-95 font-tech"
          >
            {isTransforming ? <RotateCcw size={12} className="animate-spin" /> : <Play size={12} />}
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={() => setOverclock(!overclock)}
            className={`flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition font-tech ${
              overclock
                ? "bg-cyber-cyan/30 text-cyber-cyan border border-cyber-cyan/50 shadow-[0_0_15px_rgba(0,210,255,0.4)]"
                : "bg-white/10 text-chrome/70 hover:bg-white/20"
            }`}
            title="Overclock core reactor and projector optics"
          >
            <Zap size={12} className={overclock ? "animate-bounce text-cyber-cyan" : ""} />
            <span>Boost</span>
          </button>
        </div>
      </div>
    </div>
  );
}
